/* ============================================================================
 * @dqf/music-lattice (src/music_lattice.js) — Brick 6A
 * Zero-Float Z[sqrt(2)] Harmonic Lattice, Audible Galois Otonal/Utonal Dual,
 * 14-Step Shift-Square Cents Codec, 256-Slot L01 Plucked String & Bounded S20
 * Pell-(19601, 13860) Stereo int24 Synthesizer, AMMANN_239 Rhombic Polyrhythm,
 * 7,801-Stem Rosetta Musical Motif Transducer, and L01 4-Movement Orbital Song
 * Compiler (dqf.music_lattice + dqf.orbital_song).
 * Zero-Closure Factory (Worker-safe, Strict Base _ + Interface | SISO Seams).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfMusicLatticeModule(root) {
  "use strict";

  function install_music_lattice(DQF) {
    var SAMPLE_RATE = 48000;
    var INT24_MAX = 8388607;
    var CEIL_SQ53 = 94906265;
    // Exact Pell unit (19601, 13860): 19601^2 - 2 * 13860^2 == +1 (suppresses Galois conjugate mode)
    var PELL_SQ2_NUM = 19601;
    var PELL_SQ2_DEN = 13860;

    function cleanZero(x) { return x === 0 ? 0 : x; }

    function floorShr1(n) {
      var v = Math.trunc(n);
      return cleanZero((v & 1) === 0 ? Math.trunc(v / 2) : Math.trunc((v - 1) / 2));
    }

    function toNum53(v) {
      if (typeof v === "number") return cleanZero(Math.trunc(v));
      return cleanZero(parseInt(String(v), 10) || 0);
    }

    // Worker-safe self-contained quarter-wave integer sine LUT (Q10 = 1024)
    var HELIX_SIN_Q64 = new Int32Array([
         0,   25,   50,   75,  100,  125,  150,  175,
       200,  224,  249,  273,  297,  321,  345,  369,
       392,  415,  438,  460,  483,  505,  526,  548,
       569,  590,  610,  630,  650,  669,  688,  706,
       724,  742,  759,  775,  792,  807,  822,  837,
       851,  865,  878,  891,  903,  915,  926,  936,
       946,  955,  964,  972,  980,  987,  993,  999,
      1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024
    ]);

    function sin256(step) {
      var idx = ((Math.trunc(step) % 256) + 256) & 255;
      var q = idx >>> 6, r = idx & 63;
      if (q === 0) return HELIX_SIN_Q64[r];
      if (q === 1) return HELIX_SIN_Q64[64 - r];
      if (q === 2) return -HELIX_SIN_Q64[r];
      return -HELIX_SIN_Q64[64 - r];
    }

    function cos256(step) { return sin256(Math.trunc(step) + 64); }

    // High-resolution 16384-step circle sine (256 LUT steps x 64 linear sub-steps)
    function sin16384(phase14) {
      var p = phase14 & 16383;
      var idx = p >>> 6;
      var frac = p & 63;
      var s0 = sin256(idx);
      var s1 = sin256(idx + 1);
      return s0 + Math.trunc(((s1 - s0) * frac) / 64);
    }

    function project3D(xQ, yQ, zQ, yaw256, pitch256, cx, cy) {
      var cyaw = cos256(yaw256), syaw = sin256(yaw256);
      var cp = cos256(pitch256), sp = sin256(pitch256);
      var rx = Math.trunc((xQ * cyaw - yQ * syaw) / 1024);
      var ry = Math.trunc((xQ * syaw + yQ * cyaw) / 1024);
      var rz = Math.trunc((ry * sp + zQ * cp) / 1024);
      return [cx + rx, cy - rz];
    }

    function gcdInt(aIn, bIn) {
      var a = Math.abs(Math.trunc(aIn)), b = Math.abs(Math.trunc(bIn));
      while (b !== 0) { var t = a % b; a = b; b = t; }
      return a || 1;
    }

    function foldOctaveRatio(numIn, denIn) {
      var num = Math.abs(Math.trunc(numIn)), den = Math.abs(Math.trunc(denIn));
      if (num === 0 || den === 0) return [0, 1];
      while (num < den) num *= 2;
      while (num >= 2 * den) den *= 2;
      var g = gcdInt(num, den);
      return [Math.trunc(num / g), Math.trunc(den / g)];
    }

    // 14-step binary shift-square integer log2 -> tenths of a cent [0..12000] (zero Math.log)
    function centsTenthsFromRatio(numIn, denIn) {
      var f = foldOctaveRatio(numIn, denIn);
      if (f[0] === 0 || f[0] === f[1]) return 0;
      var x = Math.trunc((f[0] * 65536) / f[1]);
      var bits = 0;
      for (var i = 0; i < 14; i++) {
        x = Math.trunc((x * x) / 65536);
        bits *= 2;
        if (x >= 131072) {
          x = Math.trunc(x / 2);
          bits += 1;
        }
      }
      return Math.trunc((bits * 12000 + 8192) / 16384);
    }

    function ratioFromCentsTenths(ctIn) {
      var ct = ((Math.trunc(ctIn) % 12000) + 12000) % 12000;
      var lo = 10000, hi = 20000;
      for (var i = 0; i < 15; i++) {
        var mid = Math.trunc((lo + hi) / 2);
        if (centsTenthsFromRatio(mid, 10000) < ct) lo = mid;
        else hi = mid;
      }
      return [Math.trunc((lo + hi) / 2), 10000];
    }

    function fmtTenths(valTenths, suffix) {
      var v = Math.trunc(valTenths);
      var sg = v < 0 ? "-" : "";
      var av = Math.abs(v);
      return sg + Math.trunc(av / 10) + "." + (av % 10) + (suffix || "");
    }

    var CANONICAL_18 = [
      { name: "Unison (Pell ε)",       pair: [1, 1],   ratio: [1, 1],   chiral: "unit" },
      { name: "Diatonic Semitone",     pair: [16, 15], ratio: [16, 15], chiral: "tens" },
      { name: "Minor Whole Tone",      pair: [10, 9],  ratio: [10, 9],  chiral: "pin" },
      { name: "Major Whole Tone (~)",  pair: [9, 8],   ratio: [9, 8],   chiral: "pin" },
      { name: "Septimal 3rd (S09)",    pair: [7, 6],   ratio: [7, 6],   chiral: "pin" },
      { name: "Just Minor 3rd (L)",    pair: [6, 5],   ratio: [6, 5],   chiral: "left" },
      { name: "Just Major 3rd (R)",    pair: [5, 4],   ratio: [5, 4],   chiral: "right" },
      { name: "Perfect Fourth (*1)",   pair: [4, 3],   ratio: [4, 3],   chiral: "unit" },
      { name: "Undecimal 4th (q=71)",  pair: [11, 8],  ratio: [11, 8],  chiral: "pin" },
      { name: "Counter-Anchor &,",     pair: [24, 17], ratio: [24, 17], chiral: "tri" },
      { name: "Lead-Arbor 8'",         pair: [17, 12], ratio: [17, 12], chiral: "tri" },
      { name: "Perfect Fifth (*0)",    pair: [3, 2],   ratio: [3, 2],   chiral: "unit" },
      { name: "Just Minor 6th (R)",    pair: [8, 5],   ratio: [8, 5],   chiral: "right" },
      { name: "Just Major 6th (L)",    pair: [5, 3],   ratio: [5, 3],   chiral: "left" },
      { name: "Harmonic 7th (q=41)",   pair: [7, 4],   ratio: [7, 4],   chiral: "pin" },
      { name: "Minor 7th (T1)",        pair: [16, 9],  ratio: [16, 9],  chiral: "pin" },
      { name: "Leading Tone @*7",      pair: [15, 8],  ratio: [15, 8],  chiral: "tens" },
      { name: "Binary Octave",         pair: [2, 1],   ratio: [2, 1],   chiral: "unit" }
    ];

    var KEYSTONES_8 = [
      { idx: 0, wire: "0x10", q: 7,  track: [3, 1],  ratio: [3, 2],  title: "3rd Harmonic Fifth" },
      { idx: 1, wire: "0x11", q: 17, track: [5, 2],  ratio: [5, 4],  title: "5th Harmonic Major 3rd" },
      { idx: 2, wire: "0x12", q: 23, track: [5, 1],  ratio: [5, 2],  title: "Compound 5th Tenth" },
      { idx: 3, wire: "0x13", q: 31, track: [7, 3],  ratio: [7, 6],  title: "Septimal Subminor 3rd (S09)" },
      { idx: 4, wire: "0x14", q: 41, track: [7, 2],  ratio: [7, 4],  title: "7th Harmonic Barbershop 7th" },
      { idx: 5, wire: "0x15", q: 47, track: [7, 1],  ratio: [9, 8],  title: "9th Harmonic Tone *(1,1)" },
      { idx: 6, wire: "0x16", q: 71, track: [11, 5], ratio: [11, 8], title: "11th Harmonic Alphorn Fa" },
      { idx: 7, wire: "0x17", q: 73, track: [9, 2],  ratio: [9, 4],  title: "9th Harmonic Major 9th" }
    ];

    var COIN_MULTIPLIERS = [
      { k: 1,  ratio: [1, 1], label: "Unison" },
      { k: 2,  ratio: [2, 1], label: "Octave" },
      { k: 3,  ratio: [3, 2], label: "Fifth" },
      { k: 5,  ratio: [5, 4], label: "Maj 3rd" },
      { k: 6,  ratio: [3, 2], label: "6->3:2" },
      { k: 7,  ratio: [7, 4], label: "Harm 7th" },
      { k: 15, ratio: [5, 3], label: "Maj 6th" },
      { k: 21, ratio: [7, 3], label: "Sept 10th" },
      { k: 35, ratio: [7, 5], label: "Sept Tri" }
    ];

    var ROSETTA_15 = {
      1:  { op: 1,  sym: "_", name: "base",      kind: "noun", gen: [2, -1],  ratio: [1, 1],  role: "Substrate Floor / Chamber" },
      2:  { op: 2,  sym: "#", name: "lattice",   kind: "noun", gen: [3, 2],   ratio: [3, 2],  role: "Baseline Cycle / Equilibrium" },
      3:  { op: 3,  sym: "@", name: "anchor",    kind: "noun", gen: [17, 12], ratio: [5, 4],  role: "Stateful Agent / Custodian" },
      4:  { op: 4,  sym: "/", name: "wedge",     kind: "noun", gen: [4, 3],   ratio: [4, 3],  role: "45 deg Oblique Valve / Lever" },
      5:  { op: 5,  sym: "^", name: "incline",   kind: "noun", gen: [6, 4],   ratio: [5, 3],  role: "Stepped Load / Pressure Climb" },
      6:  { op: 6,  sym: "~", name: "spectrum",  kind: "noun", gen: [9, 8],   ratio: [9, 8],  role: "Wave Stream / Crosstalk Shear" },
      7:  { op: 7,  sym: ">", name: "gradient",  kind: "noun", gen: [15, 8],  ratio: [15, 8], role: "Forward Route / Vector Path" },
      8:  { op: 8,  sym: "!", name: "breaker",   kind: "noun", gen: [8, 6],   ratio: [7, 4],  role: "135 deg Tick-3 Safety Breaker" },
      9:  { op: 9,  sym: "|", name: "interface", kind: "noun", gen: [12, 8],  ratio: [16, 9], role: "0 deg Threshold Gate / Ceiling" },
      10: { op: 10, sym: "$", name: "becklin",   kind: "noun", gen: [-4, 3],  ratio: [6, 5],  role: "Passive Relief / Heat Sink" },
      11: { op: 11, sym: "=", name: "MESH",      kind: "verb", gen: [3, 2],   ratio: [3, 2],  role: "1:1 Phase-Lock / Align / Sync" },
      12: { op: 12, sym: "+", name: "TORQUE",    kind: "verb", gen: [6, 4],   ratio: [4, 3],  role: "90 deg Orthogonal Climb / Steer" },
      13: { op: 13, sym: "%", name: "LEVER",     kind: "verb", gen: [3, -2],  ratio: [5, 4],  role: "1716 bps Pilot Actuate / Open" },
      14: { op: 14, sym: "?", name: "DAMPER",    kind: "verb", gen: [-4, 3],  ratio: [9, 8],  role: "2426 bps Cushion Hold / Brace" },
      15: { op: 15, sym: "-", name: "DIVERGE",   kind: "verb", gen: [-7, 5],  ratio: [6, 5],  role: "180 deg Bleed / Bar / Sever" }
    };

    var SYM_TO_OP15 = {
      "_": 1, "#": 2, "@": 3, "/": 4, "^": 5, "~": 6, ">": 7, "!": 8, "|": 9, "$": 10,
      "=": 11, "+": 12, "%": 13, "?": 14, "-": 15
    };

    var ROS_DUAL_LEX = {
      "vault": [1, 0], "chamber": [1, 0], "room": [1, 0], "range": [1, 0], "floor": [1, 0], "channel": [1, 13], "station": [1, 14], "corridor": [1, 0],
      "clock": [2, 11], "lattice": [2, 0], "rule": [2, 0], "schedule": [2, 12], "cadence": [2, 0], "equilibrium": [2, 0], "harmony": [2, 0],
      "partner": [3, 11], "partners": [3, 0], "lives": [3, 0], "custodian": [3, 0], "guard": [3, 14], "guards": [3, 14], "node": [3, 0], "nodes": [3, 0], "token": [3, 0], "anchor": [3, 14], "resolve": [3, 11],
      "valve": [4, 0], "lever": [4, 13], "bypass": [4, 13], "clamp": [4, 15], "probe": [4, 13], "wedge": [4, 13], "advantage": [4, 0],
      "pressure": [5, 12], "surge": [5, 12], "shear": [5, 15], "strain": [5, 12], "load": [5, 12], "menace": [5, 0], "resistance": [5, 0],
      "stream": [6, 13], "streams": [6, 0], "wave": [6, 0], "signal": [6, 13], "payload": [6, 0], "telemetry": [6, 0], "crosstalk": [6, 0],
      "route": [7, 13], "path": [7, 0], "track": [7, 14], "horizon": [7, 0], "vector": [7, 0], "vectors": [7, 0], "link": [7, 11],
      "window": [8, 0], "deadline": [8, 0], "margin": [8, 0], "latch": [8, 13], "snap": [8, 15], "stroke": [8, 13],
      "wall": [9, 0], "walls": [9, 0], "gate": [9, 0], "gateway": [9, 0], "threshold": [9, 0], "ceiling": [9, 0], "junction": [9, 0], "when": [9, 0], "before": [9, 0], "if": [9, 0],
      "heat": [10, 12], "drain": [10, 15], "void": [10, 15], "rest": [10, 14], "silence": [10, 15], "sink": [10, 15], "entanglement": [10, 0],
      "lock": [8, 11], "align": [0, 11], "sync": [0, 11], "synchronize": [0, 11], "couple": [3, 11], "unite": [0, 11], "mesh": [2, 11],
      "advance": [5, 12], "climb": [5, 12], "climbs": [0, 12], "steer": [0, 12], "pivot": [4, 12], "build": [0, 12], "write": [0, 12], "escalate": [0, 12],
      "open": [0, 13], "work": [3, 13], "works": [0, 13], "working": [0, 13], "unlatch": [0, 13], "slip": [4, 13], "actuate": [0, 13], "drive": [7, 13], "unlock": [0, 13],
      "hold": [3, 14], "holds": [0, 14], "keep": [0, 14], "preserve": [0, 14], "verify": [0, 14], "validate": [0, 14], "inspect": [0, 14], "brace": [4, 14], "braces": [0, 14], "shield": [9, 14],
      "bar": [9, 15], "bleed": [0, 15], "vent": [10, 15], "shed": [0, 15], "sever": [0, 15], "cut": [0, 15], "block": [9, 15], "drop": [10, 15], "traps": [0, 15], "force": [5, 12], "acts": [0, 13]
    };

    var ROS_DETS = {
      "the": 1, "a": 1, "an": 1, "this": 1, "that": 1, "these": 1, "those": 1, "shared": 1, "frontal": 1, "excess": 1, "oblique": 1,
      "sealed": 1, "lone": 1, "incoming": 1, "rival": 1, "charged": 1, "hostile": 1, "swift": 1, "terminal": 1, "durable": 1, "mutual": 1, "final": 1, "baseline": 1, "rising": 1, "two": 1
    };
    var ROS_MODALS = { "to": 1, "will": 1, "must": 1, "can": 1, "shall": 1, "may": 1, "should": 1, "would": 1, "could": 1, "do": 1, "does": 1 };

    var ROS_PASSAGES = {
      vault: "Inside a sealed vault, two partners lock shared streams into harmony while working to bar frontal walls. Midway along the route, rising shear and a deadline window force an advance; at the final junction, mutual resolve works a lever to align durable rest.",
      valve: "When chamber pressure climbs toward the ceiling gate, open the bypass valve to bleed excess heat back to baseline equilibrium.",
      standoff: "At the threshold gate, a lone guard braces against incoming load and holds rival vectors across a charged margin.",
      sever: "Before hostile surge traps the corridor, a swift stroke acts to sever the link and cut entanglement at the terminal margin."
    };

    function resolveFallbackStem(w) {
      if (ROS_DUAL_LEX[w]) return ROS_DUAL_LEX[w];
      if (w === "writing") return ROS_DUAL_LEX.write;
      if (w.length > 4 && w.slice(-3) === "ing") {
        return ROS_DUAL_LEX[w.slice(0, -3)] || ROS_DUAL_LEX[w.slice(0, -3) + "e"] || null;
      }
      if (w.length > 3 && w.slice(-1) === "s") {
        return ROS_DUAL_LEX[w.slice(0, -1)] || null;
      }
      return null;
    }

    // Audible Galois Conjugation:
    //   Same-sign (a*b > 0, Otonal Right-Chiral) -> |a| : |b| (e.g. (3,2)->3:2, (5,4)->5:4)
    //   Opposite-sign (a*b < 0, Utonal Left-Chiral Dual) -> |b| : |a| (e.g. (3,-2)->4:3, (5,-4)->8:5)
    function pairToRatioInfo(aIn, bIn) {
      var a = Math.trunc(aIn), b = Math.trunc(bIn);
      if (a === 0 && b === 0) return { isRest: true, utonal: false, num: 0, den: 1, centsTenths: 0, label: "#@(0,0) Rest" };
      if (b !== 0 && ((a > 0 && b > 0) || (a < 0 && b < 0)) && Math.abs(a) === 2 * Math.abs(b)) {
        return { isRest: false, utonal: false, num: 2, den: 1, centsTenths: 12000, label: "2 : 1" };
      }
      if (a === 0) return { isRest: false, utonal: false, num: PELL_SQ2_NUM, den: PELL_SQ2_DEN, centsTenths: 6000, label: "√2 : 1" };
      if (b === 0) return { isRest: false, utonal: false, num: 1, den: 1, centsTenths: 0, label: "1 : 1" };
      var isUtonal = ((a > 0 && b < 0) || (a < 0 && b > 0));
      var rawNum = isUtonal ? Math.abs(b) : Math.abs(a);
      var rawDen = isUtonal ? Math.abs(a) : Math.abs(b);
      var f = foldOctaveRatio(rawNum, rawDen);
      return {
        isRest: false,
        utonal: isUtonal,
        num: f[0],
        den: f[1],
        centsTenths: centsTenthsFromRatio(f[0], f[1]),
        label: f[0] + " : " + f[1] + (isUtonal ? " (U)" : "")
      };
    }

    // Shared Home-Key Scale Anchoring + Asymmetric Upper-b9 & <89c Detune-Repelling Chord-Tone Gravity
    // (used across .wav, .mid, 4-Bar Riff Audition & Riff Highway; preserves 9:8 add9, 7:4 b7, 5:3 Dorian 6th & 1-pulse passing tones)
    function resolveMelodicRatioWithGravity(evRatio, chStage, relPulseIn, durPIn, forceParallel) {
      var evR = Array.isArray(evRatio) ? evRatio : [1, 1];
      var chS = chStage || { rootNum: 1, rootDen: 1 };
      var rNum = chS.rootNum || 1, rDen = chS.rootDen || 1;
      var ints = Array.isArray(chS.intervals) && chS.intervals.length >= 2
        ? chS.intervals
        : [[1, 1], chS.minor ? [6, 5] : [5, 4], [3, 2]];
      if (forceParallel) {
        var parFold = foldOctaveRatio(evR[0] * rNum, evR[1] * rDen);
        var parCents = centsTenthsFromRatio(parFold[0], parFold[1]);
        for (var pi = 0; pi < ints.length; pi++) {
          var pCt = foldOctaveRatio(rNum * ints[pi][0], rDen * ints[pi][1]);
          var pCtCents = centsTenthsFromRatio(pCt[0], pCt[1]);
          var pRaw = Math.abs(parCents - pCtCents);
          var pDist = Math.min(pRaw, 12000 - pRaw);
          if (pDist >= 160 && pDist <= 1380) {
            return foldOctaveRatio(rNum, rDen);
          }
        }
        return parFold;
      }
      var relPulse = Math.trunc(relPulseIn || 0);
      var durP = Math.trunc(durPIn || 1);
      var homeFold = foldOctaveRatio(evR[0], evR[1]);
      var homeCents = centsTenthsFromRatio(homeFold[0], homeFold[1]);
      var bestTone = null;
      var bestDist = 99999;
      var hasMicroDetune = false;
      var hasAvoidRub = false;
      var hasChordTritone = false;
      for (var ti = 0; ti < ints.length; ti++) {
        var ctFold = foldOctaveRatio(rNum * ints[ti][0], rDen * ints[ti][1]);
        var ctCents = centsTenthsFromRatio(ctFold[0], ctFold[1]);
        var above = (homeCents - ctCents + 12000) % 12000;
        var circD = above <= 6000 ? above : (12000 - above);
        // 1. Symmetric critical-band & semitone cross-relation guard (16..138c on BOTH sides of any active chord tone,
        //    preventing both +70.7c Maj/Min 3rd clashes and -111.7c 15:8/16:15 semitone rubs like 3:2 under bVI 8:5!)
        if (circD >= 160 && circD <= 1380) {
          hasMicroDetune = true;
          hasAvoidRub = true;
        }
        // 2. Tritone rub against an active chord tone (5620..6380 tenths = +-38c around 600c)
        if (circD >= 5620 && circD <= 6380) {
          hasChordTritone = true;
        }
        if (circD < bestDist) {
          bestDist = circD;
          bestTone = ctFold;
        }
      }
      if (bestTone) {
        var isDownbeat = (relPulse === 0);
        var isRawTritone = (
          (homeFold[0] === 17 && homeFold[1] === 12) ||
          (homeFold[0] === 24 && homeFold[1] === 17) ||
          (homeFold[0] === 7 && homeFold[1] === 5)
        );
        if (
          bestDist <= 420 ||
          hasMicroDetune ||
          hasAvoidRub ||
          (hasChordTritone && (durP >= 2 || isDownbeat)) ||
          (isDownbeat && bestDist <= 1450) ||
          (isRawTritone && durP >= 2 && bestDist > 300)
        ) {
          return bestTone;
        }
      }
      return homeFold;
    }

    // Shared Scale- & Chord-Consonant Dual-Lead Harmony Resolver (prevents 70.7c 6:5-over-5:4 & out-of-key 48:25 / 81:80 harmony clashes across .wav & .mid)
    function resolveHarmonyRatioWithGravity(foldedLeadR, rawHarmRatio, chStage) {
      if (!rawHarmRatio || !Array.isArray(foldedLeadR)) return null;
      var leadCents = centsTenthsFromRatio(foldedLeadR[0], foldedLeadR[1]);
      var chS = chStage || { rootNum: 1, rootDen: 1 };
      var rNum = chS.rootNum || 1, rDen = chS.rootDen || 1;
      var ints = Array.isArray(chS.intervals) && chS.intervals.length >= 2
        ? chS.intervals
        : [[1, 1], chS.minor ? [6, 5] : [5, 4], [3, 2]];
      var cands = [rawHarmRatio, [5, 4], [6, 5], [4, 3], [3, 2]];
      for (var ci = 0; ci < cands.length; ci++) {
        var cR = cands[ci];
        if (!cR || !cR[0] || !cR[1]) continue;
        var rawTarget = foldOctaveRatio(foldedLeadR[0] * cR[0], foldedLeadR[1] * cR[1]);
        var snapped = resolveMelodicRatioWithGravity(rawTarget, chS, 0, 2, false);
        var hCents = centsTenthsFromRatio(snapped[0], snapped[1]);
        var dLeadRaw = Math.abs(hCents - leadCents);
        var dLead = Math.min(dLeadRaw, 12000 - dLeadRaw);
        if (dLead < 2450 || (dLead >= 5550 && dLead <= 6450)) continue;
        var chordClash = false;
        for (var ti = 0; ti < ints.length; ti++) {
          var ctF = foldOctaveRatio(rNum * ints[ti][0], rDen * ints[ti][1]);
          var ctC = centsTenthsFromRatio(ctF[0], ctF[1]);
          var dChRaw = Math.abs(hCents - ctC);
          var dCh = Math.min(dChRaw, 12000 - dChRaw);
          if ((dCh >= 160 && dCh <= 1380) || (dCh >= 5620 && dCh <= 6380)) {
            chordClash = true;
            break;
          }
        }
        if (!chordClash) {
          var hfOut = foldOctaveRatio(snapped[0] * foldedLeadR[1], snapped[1] * foldedLeadR[0]);
          return (hfOut[0] === 1 && hfOut[1] === 1) ? [2, 1] : hfOut;
        }
      }
      return null;
    }

    function gatePulseWeight(op, useLrad) {
      if (!useLrad) return 1;
      if (op === 0) return 1;
      if (op === 7) return 3;
      return 2;
    }

    function projectDc8PellQ10(dcPair, scaleNum) {
      var sc = Math.trunc(scaleNum || 44);
      var d0 = toNum53(dcPair[0]);
      var d1 = toNum53(dcPair[1]);
      var num = d0 * PELL_SQ2_DEN + d1 * PELL_SQ2_NUM;
      return Math.trunc((num * sc) / PELL_SQ2_DEN);
    }

    // ---- 0. Brick Registration: dqf.dsp_filter (Clamped Q10 SVF, Q18 DC Blocker, Q14 Env & Soft-Knee int24 Limiter) ----
    var dspFilterBrick = DQF.defineBrick({
      id: "dqf.dsp_filter",
      requires: [],
      legacyAlias: "dspFilter",
      doc: {
        summary: "Zero-float integer 2-pole State-Variable Filter (clamped fQ10 in [8..420]), Q18 DC blocker, Q14 exponential envelope stepper & soft-knee int24 master bus limiter.",
        in: "{ sig, fQ10, qQ10, envMul14, state } or stereo Int32Array mix buffers [mixL, mixR, gainBps]",
        out: "{ state, receipt, low, band, high, ac, env14 } reversible DSP frame or soft-knee limited int24 master peak",
        guards: [
          "Clamp Chamberlin SVF fQ10 in [8..420] and qQ10 in [256..900] for unconditional 48 kHz stability.",
          "Keep stepDcBlockQ18 #@(0,0)-grounded (0 -> [0, 0]) and stage Q10 shifts pairwise (CLASS-01)."
        ]
      },
      datum: function () { return { bp: 0, lp: 0, dcAcc: 0, env14: 16384 }; },
      create: function () {
        function clampInt(v, lo, hi) {
          var n = Math.trunc(v);
          return n < lo ? lo : (n > hi ? hi : n);
        }

        // Stability-guarded 2-pole Chamberlin SVF (fQ10 clamped in [8..420], qQ10 in [256..900])
        function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
          var sig = Math.trunc(sigIn || 0);
          var fQ10 = clampInt(fQ10In || 128, 8, 420);
          var qQ10 = clampInt(qQ10In || 380, 256, 900);
          var bp0 = Math.trunc(stObj.bp || 0);
          var lp0 = Math.trunc(stObj.lp || 0);
          var hp = sig - lp0 - ((qQ10 * bp0) >> 10);
          var bp1 = clampInt(bp0 + ((fQ10 * hp) >> 10), -4096, 4096);
          var lp1 = clampInt(lp0 + ((fQ10 * bp1) >> 10), -4096, 4096);
          stObj.hp = cleanZero(hp);
          stObj.bp = cleanZero(bp1);
          stObj.lp = cleanZero(lp1);
          return stObj;
        }

        // Zero-drift Q18 leaky-integrator DC blocker (#@(0,0) grounded: 0 -> [0, 0])
        function stepDcBlockQ18(sigIn, accIn) {
          var sig = Math.trunc(sigIn || 0);
          var acc = Math.trunc(accIn || 0);
          var qDc = Math.trunc(acc / 256);
          var nextAcc = acc + (sig - qDc);
          return [cleanZero(sig - qDc), cleanZero(nextAcc)];
        }

        function stepEnvQ14(env14In, mul14In) {
          return cleanZero((Math.trunc(env14In) * Math.trunc(mul14In)) >> 14);
        }

        // Rational soft-knee tape bus limiter (compresses transients > 5,200,000 without crushing mix loudness)
        function finalizeMasterBusInt24(mixL, mixR, gainBps) {
          var len = mixL.length;
          var gBps = clampInt(gainBps || 7800, 500, 9900);
          var knee = 5200000;
          var peak = 0;
          for (var i = 0; i < len; i++) {
            var vL = mixL[i], vR = mixR[i];
            var aL = Math.abs(vL), aR = Math.abs(vR);
            if (aL > knee) {
              var exL = aL - knee;
              var compL = knee + Math.trunc((exL * 3100000) / (3100000 + exL));
              vL = vL < 0 ? -compL : compL;
              mixL[i] = vL;
              aL = compL;
            }
            if (aR > knee) {
              var exR = aR - knee;
              var compR = knee + Math.trunc((exR * 3100000) / (3100000 + exR));
              vR = vR < 0 ? -compR : compR;
              mixR[i] = vR;
              aR = compR;
            }
            if (aL > peak) peak = aL;
            if (aR > peak) peak = aR;
          }
          var targetPeak = Math.trunc((INT24_MAX * gBps) / 10000);
          if (peak > 0) {
            for (var n = 0; n < len; n++) {
              mixL[n] = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((mixL[n] * targetPeak) / peak)));
              mixR[n] = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((mixR[n] * targetPeak) / peak)));
            }
            peak = targetPeak;
          }
          return cleanZero(peak);
        }

        function stepFilterFwd(pkt) {
          var p = pkt || {};
          var prev = p.state || { bp: 0, lp: 0, dcAcc: 0, env14: 16384 };
          var prevBp = cleanZero(Math.trunc(prev.bp || 0));
          var prevLp = cleanZero(Math.trunc(prev.lp || 0));
          var prevDc = cleanZero(Math.trunc(prev.dcAcc || 0));
          var prevEnv = cleanZero(Math.trunc(prev.env14 === undefined ? 16384 : prev.env14));
          var svf = { bp: prevBp, lp: prevLp, hp: 0 };
          stepSvfQ10(p.sig || 0, svf, p.fQ10 || 180, p.qQ10 || 360);
          var dcRes = stepDcBlockQ18(svf.lp, prevDc);
          var nextEnv = stepEnvQ14(prevEnv, p.envMul14 === undefined ? 16368 : p.envMul14);
          var nextState = { bp: svf.bp, lp: svf.lp, dcAcc: dcRes[1], env14: nextEnv };
          // CLASS-21: Emit compact transition delta residuals (0 at #@(0,0) rest; zero full-state snapshot cloning)
          var receipt = {
            dBp: cleanZero(nextState.bp - prevBp),
            dLp: cleanZero(nextState.lp - prevLp),
            dDc: cleanZero(nextState.dcAcc - prevDc),
            dEnv: cleanZero(nextState.env14 - prevEnv)
          };
          return {
            state: nextState,
            receipt: receipt,
            low: svf.lp,
            band: svf.bp,
            high: svf.hp,
            ac: dcRes[0],
            env14: nextEnv
          };
        }

        function stepFilterRev(bundle) {
          var rc = (bundle && bundle.receipt) ? bundle.receipt : null;
          var st = (bundle && bundle.state) ? bundle.state : null;
          if (st && rc && rc.dBp !== undefined) {
            return {
              bp: cleanZero(Math.trunc(st.bp || 0) - Math.trunc(rc.dBp || 0)),
              lp: cleanZero(Math.trunc(st.lp || 0) - Math.trunc(rc.dLp || 0)),
              dcAcc: cleanZero(Math.trunc(st.dcAcc || 0) - Math.trunc(rc.dDc || 0)),
              env14: cleanZero(Math.trunc(st.env14 === undefined ? 16384 : st.env14) - Math.trunc(rc.dEnv || 0))
            };
          }
          if (rc && rc.bp !== undefined) {
            return { bp: cleanZero(rc.bp), lp: cleanZero(rc.lp), dcAcc: cleanZero(rc.dcAcc), env14: cleanZero(rc.env14) };
          }
          return { bp: 0, lp: 0, dcAcc: 0, env14: 16384 };
        }

        return {
          stepFwd: stepFilterFwd,
          stepRev: stepFilterRev,
          ops: {
            stepSvfQ10: stepSvfQ10,
            stepDcBlockQ18: stepDcBlockQ18,
            stepEnvQ14: stepEnvQ14,
            finalizeMasterBusInt24: finalizeMasterBusInt24
          },
          verify: function () {
            // 1. #@(0,0) datum silence & state-coupled delta stepRev rollback (CLASS-21)
            var zOut = stepFilterFwd({ sig: 0, fQ10: 240, qQ10: 320, envMul14: 16384, state: { bp: 0, lp: 0, dcAcc: 0, env14: 16384 } });
            if (zOut.low !== 0 || zOut.band !== 0 || zOut.high !== 0 || zOut.ac !== 0) return false;
            if (zOut.receipt.dBp !== 0 || zOut.receipt.dLp !== 0 || zOut.receipt.dDc !== 0 || zOut.receipt.dEnv !== 0 || zOut.receipt.bp !== undefined) return false;
            var cur = { bp: 0, lp: 0, dcAcc: 0, env14: 16384 };
            var filterFrames = [];
            for (var fi = 0; fi < 8; fi++) {
              var fr = stepFilterFwd({ sig: (fi & 1) ? -680 : 512, fQ10: 340, qQ10: 320, envMul14: 16320, state: cur });
              filterFrames.push(fr);
              cur = fr.state;
            }
            for (var ri = filterFrames.length - 1; ri >= 0; ri--) {
              cur = stepFilterRev({ state: cur, receipt: filterFrames[ri].receipt });
            }
            if (cur.bp !== 0 || cur.lp !== 0 || cur.dcAcc !== 0 || cur.env14 !== 16384) return false;
            // 2. Boundary stability at fQ10 = 420, qQ10 = 256 over 2,048 steps
            var st = { bp: 0, lp: 0, hp: 0 };
            for (var i = 0; i < 2048; i++) {
              stepSvfQ10(((i & 15) < 8) ? 900 : -900, st, 999, 100); // verifies [8..420] & [256..900] safety clamps
              if (Math.abs(st.bp) > 4096 || Math.abs(st.lp) > 4096) return false;
            }
            // 3. Q18 DC blocker eliminates constant +400 DC offset
            var dcAcc = 0, acOut = 400;
            for (var d = 0; d < 2048; d++) {
              var pair = stepDcBlockQ18(400, dcAcc);
              acOut = pair[0];
              dcAcc = pair[1];
            }
            if (Math.abs(acOut) > 4) return false;
            // 4. Soft-knee master bus limiter tames 9,500,000 hot transient with 0 clipping
            var tL = new Int32Array([0, 2400000, -9500000, 6100000]);
            var tR = new Int32Array([0, -2400000, 9100000, -5800000]);
            var pk = finalizeMasterBusInt24(tL, tR, 7800);
            if (tL[0] !== 0 || tR[0] !== 0 || pk <= 0 || pk > INT24_MAX) return false;
            for (var k = 0; k < 4; k++) {
              if (Math.abs(tL[k]) >= INT24_MAX || Math.abs(tR[k]) >= INT24_MAX) return false;
            }
            return true;
          }
        };
      }
    }, install_music_lattice);

    // ---- 0A-Shared. Lean Zero-Closure Guitar Saturation, Big-Muff V4 Scoop & 4-Pole 4x12 Cab Primitives ----
    // Shared across dqf.distortion_cartridge and renderVoicesInt24 so zero nonlinear/cabinet math is duplicated.
    // 1. 1978 Op-Amp Big Muff V4 (Smashing Pumpkins "Quiet" / "Cherub Rock"): 3 cascaded op-amp + dual-silicon feedback rails (#@(0,0) exact)
    function shapeOpAmpMuff3StageQ10(xIn, driveQ10) {
      var x = Math.trunc(xIn || 0);
      if (x === 0) return 0;
      var g1 = Math.max(1900, Math.trunc((driveQ10 || 12000) / 2));
      var u1 = Math.trunc((x * g1) / 1024);
      var s1 = Math.trunc((u1 * 1540) / (500 + Math.abs(u1)));
      var asym2 = Math.trunc((s1 * Math.abs(s1)) / 8192);
      var u2 = Math.trunc((s1 * 2950) / 1024) + asym2;
      var s2 = Math.trunc((u2 * 1580) / (450 + Math.abs(u2)));
      var u3 = Math.trunc((s2 * 2450) / 1024);
      var s3 = Math.trunc((u3 * 1500) / (470 + Math.abs(u3)));
      return cleanZero(Math.max(-1460, Math.min(1460, s3)));
    }

    // 2. Raw Seattle Grunge Asymmetric Silicon-Diode Shunt Clipper (DS-1 / ProCo Rat: tighter + rail vs wider - rail -> even+odd snarl, 0 -> 0 exact)
    function shapeSeattleGrungeAsymQ10(xIn, driveQ10) {
      var x = Math.trunc(xIn || 0);
      if (x === 0) return 0;
      var u = Math.trunc((x * Math.max(2400, driveQ10 || 9600)) / 1024);
      var s1 = u >= 0
        ? Math.trunc((u * 1560) / (430 + u))
        : Math.trunc((u * 1720) / (670 - u));
      var u2 = Math.trunc((s1 * 1880) / 1024);
      var s2 = Math.trunc((u2 * 1520) / (560 + Math.abs(u2)));
      return cleanZero(Math.max(-1460, Math.min(1460, s2)));
    }

    // 3. Passive Dual-RC Big Muff V4 Tone Stack (~490 Hz chest slab + ~1680 Hz chainsaw bite -> ~1 kHz scoop + JCM800 midFocus presence, unity-trimmed)
    function stepBigMuffToneStackQ10(acIn, stObj, isRight, midFocusIn) {
      var mf = Math.max(0, Math.min(3, Math.trunc(midFocusIn === undefined ? 1 : midFocusIn)));
      var lowW = mf === 0 ? 740 : (mf === 1 ? 690 : (mf === 2 ? 620 : 560));
      var hiW  = mf === 0 ? 700 : (mf === 1 ? 740 : (mf === 2 ? 780 : 810));
      var midRestore = 40 + mf * 115;
      if (!isRight) {
        stObj.muffLpL += ((acIn - stObj.muffLpL) * 62) >> 10;
        stObj.muffHpLpL += ((acIn - stObj.muffHpLpL) * 204) >> 10;
        var hpL = acIn - stObj.muffHpLpL;
        return Math.trunc((stObj.muffLpL * lowW + hpL * hiW + acIn * midRestore) / 1024);
      }
      stObj.muffLpR += ((acIn - stObj.muffLpR) * 62) >> 10;
      stObj.muffHpLpR += ((acIn - stObj.muffHpLpR) * 204) >> 10;
      var hpR = acIn - stObj.muffHpLpR;
      return Math.trunc((stObj.muffLpR * lowW + hpR * hiW + acIn * midRestore) / 1024);
    }

    // 4. Cathode-Bypassed 12AX7 Stage 1 (V1) & 39k Cold-Clipper Stage 2 (V2A — JCM800 / Soldano C^1-Matched 8:5 Zero-Crossing Triodes):
    // Notice 1360/850 == 1120/700 == 1520/950 == 880/550 == 8/5 exact: 0 crossover kink at small signals, woody 2:1 even-harmonic cold cutoff on hard swings!
    function shapeWarmTriodeV1Q10(uIn) {
      var u = Math.trunc(uIn || 0);
      if (u === 0) return 0;
      var y = u >= 0
        ? Math.trunc((u * 1360) / (850 + u))
        : Math.trunc((u * 1120) / (700 - u));
      return cleanZero(y);
    }

    function shapeColdClipper39kQ10(uIn) {
      var u = Math.trunc(uIn || 0);
      if (u === 0) return 0;
      var y = u >= 0
        ? Math.trunc((u * 1520) / (950 + u))
        : Math.trunc((u * 880) / (550 - u));
      return cleanZero(y);
    }

    // 5. Symmetric Long-Tail Pair + Push-Pull EL34/6L6 Power Stage With Proportional B+ Rail Sag (constant 1420:880 small-signal gain, sagging rail ceiling):
    function stepPushPullPowerAmpQ10(acIn, ppDriveQ10, bPlusQ10) {
      var x = Math.trunc(acIn || 0);
      if (x === 0) return 0;
      var rail = Math.max(680, Math.min(1024, Math.trunc(bPlusQ10 || 1024)));
      var u = Math.trunc((x * Math.max(1024, ppDriveQ10 || 1220)) / 1024);
      var ceilQ10 = (1420 * rail) >> 10;
      var kneeQ10 = Math.max(256, (880 * rail) >> 10);
      return cleanZero(Math.trunc((u * ceilQ10) / (kneeQ10 + Math.abs(u))));
    }

    // ---- 0B. Brick Registration: dqf.distortion_cartridge (13-Bit 2x-Oversampled L01-Decimated High-Gain Lead Distortion & DX1 Seal) ----
    var DIST_DRIVE_GEARS_8 = [1200, 1650, 2280, 3150, 4300, 5750, 7650, 10100];
    var DIST_OUT_TRIM_8 = [960, 930, 895, 860, 825, 790, 755, 720];
    var DIST_MID_FQ10_4 = [0, 72, 102, 138];
    var DIST_WG_DAMP_4 = [9948, 9962, 9972, 9980];
    var DISTORTION_PRESETS_6 = [
      { id: "chebyshev_sing", title: "JCM800 39k Cold-Clipper Singing Lead", topology: 2, driveIdx: 5, midFocus: 1, cabBody: 2, sustainComp: 2 },
      { id: "silver_tube",    title: "(-1,1) Class-A Tube + EL34 B+ Sag",    topology: 1, driveIdx: 3, midFocus: 1, cabBody: 2, sustainComp: 1 },
      { id: "pell_oct_fuzz",  title: "Pell Asymmetric Tube Octave Push",     topology: 3, driveIdx: 5, midFocus: 1, cabBody: 2, sustainComp: 1 },
      { id: "siamese_lead",   title: "Siamese Op-Amp Big-Muff Wall",         topology: 4, driveIdx: 7, midFocus: 1, cabBody: 1, sustainComp: 3 },
      { id: "tight_modern",   title: "Seattle DS-1 / Rat Grunge Snarl",      topology: 5, driveIdx: 6, midFocus: 3, cabBody: 1, sustainComp: 2 },
      { id: "bypass_native",  title: "Bypass (Genre / Synth Native)",        topology: 0, driveIdx: 2, midFocus: 0, cabBody: 1, sustainComp: 0 }
    ];

    var distortionCartridgeBrick = DQF.defineBrick({
      id: "dqf.distortion_cartridge",
      requires: ["dqf.dsp_filter"],
      legacyAlias: "distortionCartridge",
      doc: {
        summary: "Bijective 13-bit zero-float 2x-oversampled L01-decimated distortion cartridge (Silver Tube, Chebyshev T2+T3, Pell Octave Fuzz, Siamese Wall & Modern Lead) with 32-bit DX1 Chiral16 1-bit self-healing patch code.",
        in: "{ topology: 0..5, driveIdx: 0..7, midFocus: 0..3, cabBody: 0..3, sustainComp: 0..3 }",
        out: "13-bit integer cartridge code (4096..8191) & 48 kHz Q10 stereo nonlinear waveshaper",
        patch: {
          prefix: "DX1",
          base: 4096,
          span: 4096,
          fields: [
            ["topology", 3],
            ["driveIdx", 3],
            ["midFocus", 2],
            ["cabBody", 2],
            ["sustainComp", 2]
          ]
        },
        guards: [
          "Bijective 3,072-state domain (topology 0..5 x drive 0..7 x mid 0..3 x cab 0..3 x sustain 0..3).",
          "Zero-closure Worker-safe factory; output bounded strictly within [-1800, 1800] Q10."
        ]
      },
      uiSpec: {
        socketKind: "pcm_insert_int24",
        controls: [
          { key: "topology", label: "Amp Topology", bits: 3, min: 0, max: 5, def: 2, options: ["0: Clean Direct", "1: Silver Class-A", "2: 39k Cold-Clipper Stack", "3: Octave Bite", "4: Siamese Big Wall", "5: Modern Tight Lead"] },
          { key: "driveIdx", label: "Preamp Gain", bits: 3, min: 0, max: 7, def: 5 },
          { key: "midFocus", label: "Mid Voicing", bits: 2, min: 0, max: 3, def: 2, options: ["0: Scooped V", "1: Warm Low-Mid", "2: Focused Rock Mid", "3: Solo Bark"] },
          { key: "cabBody", label: "4x12 Cabinet IR", bits: 2, min: 0, max: 3, def: 3, options: ["0: Direct Combo", "1: Tight Modern 4x12", "2: Greenback R-121", "3: V30 SM57 + Ribbon"] },
          { key: "sustainComp", label: "Tube B+ Sag", bits: 2, min: 0, max: 3, def: 2, options: ["0: Stiff Solid", "1: Subtle Class-AB", "2: EL34 Bloom", "3: Singing Sustain"] }
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var dspOps = ports["dqf.dsp_filter"].ops;

        function encodeDist13(spec) {
          if (typeof spec === "number" && spec >= 4096 && spec < 8192 && (spec & 7) <= 5) {
            return cleanZero(Math.trunc(spec));
          }
          var s = spec || {};
          var topo = Math.max(0, Math.min(5, Math.trunc(s.topology !== undefined ? s.topology : 2)));
          var drive = Math.max(0, Math.min(7, Math.trunc(s.driveIdx !== undefined ? s.driveIdx : 5)));
          var mid = Math.max(0, Math.min(3, Math.trunc(s.midFocus !== undefined ? s.midFocus : 2)));
          var cab = Math.max(0, Math.min(3, Math.trunc(s.cabBody !== undefined ? s.cabBody : 3)));
          var comp = Math.max(0, Math.min(3, Math.trunc(s.sustainComp !== undefined ? s.sustainComp : 2)));
          return cleanZero(4096 | topo | (drive << 3) | (mid << 6) | (cab << 8) | (comp << 10));
        }

        function decodeDist13(codeIn) {
          var w = Math.trunc(codeIn || 0);
          if (w < 4096 || w >= 8192 || (w & 7) > 5) {
            throw new RangeError("dqf.distortion_cartridge: invalid 13-bit descriptor " + w);
          }
          return {
            code: w,
            topology: w & 7,
            driveIdx: (w >>> 3) & 7,
            midFocus: (w >>> 6) & 3,
            cabBody: (w >>> 8) & 3,
            sustainComp: (w >>> 10) & 3
          };
        }

        function crc16Dx1(b0, b1) {
          var crc = 65535;
          var arr = [b0 & 255, b1 & 255];
          for (var i = 0; i < 2; i++) {
            crc ^= (arr[i] << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 32897) & 65535;
        }

        function packPatchHex(codeOrSpec) {
          var w = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeDist13(codeOrSpec);
          decodeDist13(w);
          var b0 = (w >>> 8) & 255;
          var b1 = w & 255;
          var tag = crc16Dx1(b0, b1);
          var bytes = [b0, b1, (tag >>> 8) & 255, tag & 255];
          var out = "DX1";
          for (var i = 0; i < 4; i++) out += bytes[i].toString(16).toUpperCase().padStart(2, "0");
          return out;
        }

        function unpackAndHealPatchHex(hexStr) {
          var clean = String(hexStr || "").trim().replace(/^DX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) throw new Error("dqf.distortion_cartridge: expected 8 hex digits after DX1.");
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
          function valid(b) {
            var wChk = (b[0] << 8) | b[1];
            if (wChk < 4096 || wChk >= 8192 || (wChk & 7) > 5) return false;
            return crc16Dx1(b[0], b[1]) === ((b[2] << 8) | b[3]);
          }
          var healedBit = -1;
          if (!valid(buf)) {
            for (var bit = 0; bit < 32; bit++) {
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              if (valid(buf)) { healedBit = bit; break; }
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            }
            if (healedBit < 0) throw new Error("dqf.distortion_cartridge: unrecoverable >1-bit DX1 fault.");
          }
          var wOk = (buf[0] << 8) | buf[1];
          var decDx = decodeDist13(wOk);
          return { ok: true, valid: 1, healed: healedBit >= 0, code: wOk, spec: decDx, decoded: decDx, healedBit: healedBit, flippedBit: healedBit, hex: packPatchHex(wOk) };
        }

        // Zero-datum (0 -> 0 exact) Stage-2 integer Q10 nonlinear waveshapers (39k Cold Clipper, Chebyshev+Cold-Clipper Lead, Pell Octave, Big Muff V4 & DS-1/Rat)
        function shapeStage2PreampQ10(uIn, topo) {
          var u = Math.trunc(uIn || 0);
          if (u === 0 || topo === 0) return u;
          if (topo === 1) {
            // Class-A Warm Triode + mild 39k Cold-Clipper 2nd-harmonic woodiness (C^1 8:5 zero-crossing)
            var w1 = shapeWarmTriodeV1Q10(u);
            var cc1 = shapeColdClipper39kQ10(u);
            return Math.max(-1450, Math.min(1450, Math.trunc((w1 * 640 + cc1 * 384) / 1024)));
          }
          if (topo === 2) {
            // JCM800 / Soldano Cascaded 39k Cold-Clipper V2A + Monotonic Hot-Anode 12AX7 V2B (0 Chebyshev wavefolding reed honk!)
            var cc2 = shapeColdClipper39kQ10(u);
            var uAnode = Math.trunc((cc2 * 1380) / 1024);
            var v2b = uAnode >= 0
              ? Math.trunc((uAnode * 1480) / (780 + uAnode))
              : Math.trunc((uAnode * 1260) / (680 - uAnode));
            return Math.max(-1460, Math.min(1460, Math.trunc((cc2 * 440 + v2b * 624) / 1024)));
          }
          // Topology 3: Subtle Germanium Half-Wave Asymmetric Octave Bite over 39k Cold-Clipper Tube Core (retires full-wave kazoo/sax rectifier)
          var zp = Math.trunc((u * 1024) / (820 + Math.abs(u)));
          var halfOct = zp >= 0 ? zp : -(zp >> 2);
          var core = shapeColdClipper39kQ10(u);
          return Math.max(-1520, Math.min(1520, Math.trunc((halfOct * 300 + core * 820) / 1024)));
        }

        function shapeNonlinearQ10(xIn, topo, driveQ10) {
          var x = Math.trunc(xIn || 0);
          if (x === 0 || topo === 0) return x;
          if (topo === 4) return shapeOpAmpMuff3StageQ10(x, driveQ10);
          if (topo === 5) return shapeSeattleGrungeAsymQ10(x, driveQ10);
          var v1Drv = Math.max(860, Math.trunc((driveQ10 * 390) / 1024));
          var v1Out = shapeWarmTriodeV1Q10(Math.trunc((x * v1Drv) / 1024));
          var v2Gain = 1220 + Math.trunc(driveQ10 / 9);
          var u2 = Math.trunc((v1Out * v2Gain) / 1024);
          return shapeStage2PreampQ10(u2, topo);
        }

        function stepOversampledTubeSampleQ10(sampleIn, isRight, stRig, topo, drvQ10, negBias) {
          if (topo === 4 || topo === 5) {
            var baseP = negBias !== 0 ? shapeNonlinearQ10(negBias, topo, drvQ10) : 0;
            return shapeNonlinearQ10(sampleIn + negBias, topo, drvQ10) - baseP;
          }
          // Stage 1: Warm Cathode-Bypassed 12AX7 (V1) -> 68k Grid-Stopper + Anode-Bypass Miller LPF (~2.05 kHz @ 96 kHz, 0 intermod buzz-saw!) -> Stage 2: 39k Cold Clipper (V2A)
          var v1Drv = topo === 1
            ? Math.max(800, Math.trunc((drvQ10 * 375) / 1024))
            : Math.max(960, Math.trunc((drvQ10 * 405) / 1024));
          var v1Out = shapeWarmTriodeV1Q10(Math.trunc((sampleIn * v1Drv) / 1024));
          var gsOut = 0;
          if (!isRight) {
            stRig.gsLpL += ((v1Out - stRig.gsLpL) * 128) >> 10;
            gsOut = stRig.gsLpL;
          } else {
            stRig.gsLpR += ((v1Out - stRig.gsLpR) * 128) >> 10;
            gsOut = stRig.gsLpR;
          }
          var v2Gain = (topo === 1 ? 1080 : 1240) + Math.trunc(drvQ10 / 9);
          var u2 = Math.trunc((gsOut * v2Gain) / 1024);
          var baseT = negBias !== 0 ? shapeStage2PreampQ10(negBias, topo) : 0;
          return shapeStage2PreampQ10(u2 + negBias, topo) - baseT;
        }

        // 128-tap (2667 us @ 48000 Hz) Q14 4x12 Closed-Back Speaker Cabinet IRs (harvested via tools/harvest_guitar_essence.py; 0 5-bit staircase fizz!)
        var CAB_FIR128_TIGHT_MODERN_Q14 = new Int16Array([
          488,1150,1687,1966,1975,1768,1418,1000,577,197,-107,-318,-432,-565,-662,-676,
          -600,-454,-270,-79,93,228,317,358,356,321,263,196,129,73,33,12,
          11,27,56,91,128,161,118,39,-33,-79,-97,-91,-69,-38,-5,25,
          50,67,76,77,70,57,41,22,3,30,75,111,128,124,103,71,
          35,-1,-34,-60,-79,-90,-93,-91,-84,-74,-62,-51,-41,-32,-27,-23,
          -22,-22,-22,-23,-24,-23,-21,-18,-14,-9,-4,2,8,12,17,20,
          22,23,24,24,23,22,21,20,18,17,16,16,15,14,12,11,
          8,6,3,1,-1,-3,-4,-5,-6,-6,-6,-6,-5,-4,-2,0
        ]);
        var CAB_FIR128_V30_SM57_Q14 = new Int16Array([
          351,867,1335,1640,1747,1677,1470,1175,838,499,188,-72,-267,-390,-443,-517,
          -578,-590,-540,-437,-298,-144,5,133,231,294,320,314,281,229,167,103,
          43,-5,-39,-57,-58,-44,-19,15,51,88,120,145,162,169,110,16,
          -77,-148,-189,-201,-190,-161,-120,-74,-28,14,49,75,91,96,92,80,
          62,72,96,116,124,118,100,76,48,20,-5,-25,-41,-50,-54,-54,
          -50,-44,-37,-29,-23,-17,-13,-11,-11,-13,-15,-18,-22,-25,-27,-29,
          -29,-28,-26,-23,-20,-16,-12,-8,-5,-2,0,2,3,3,3,2,
          1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
        ]);
        var CAB_FIR128_GREENBACK_R121_Q14 = new Int16Array([
          221,579,949,1246,1429,1496,1461,1347,1178,978,765,554,355,179,29,-91,
          -179,-236,-310,-387,-443,-465,-450,-401,-327,-236,-138,-40,51,131,196,245,
          276,292,292,279,255,223,186,147,108,71,38,10,-11,-25,-32,-33,
          -29,-19,-7,8,25,40,16,-34,-90,-135,-164,-176,-174,-160,-139,-115,
          -89,-64,-42,-22,-6,6,15,20,22,41,70,98,119,128,127,117,
          101,80,58,36,15,-3,-18,-30,-38,-42,-44,-43,-39,-33,-26,-18,
          -10,-3,5,11,16,20,23,24,24,23,21,19,16,13,10,7,
          3,1,0,0,-1,-1,-1,0,0,0,0,1,0,0,0,0
        ]);
        var CAB_FIR128_CLEAN_ALNICO_Q14 = new Int16Array([
          1483,2225,2239,1874,1380,891,459,105,-167,-359,-477,-750,-852,-796,-647,-458,
          -262,-78,79,204,290,337,349,328,283,220,149,77,11,-43,-82,91,
          184,196,171,138,111,92,82,77,75,75,76,76,75,74,72,69,
          67,64,196,260,260,227,182,138,99,68,43,26,15,10,10,14,
          21,29,38,46,53,58,61,61,59,55,50,43,37,30,24,19,
          15,12,10,9,9,10,10,11,12,12,12,12,10,9,7,4,
          2,0,-3,-5,-6,-8,-9,-10,-10,-11,-11,-11,-11,-11,-12,-12,
          -11,-11,-10,-10,-9,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,0
        ]);

        function convolveCabFir128Stereo(inL, inR, ringL256, ringR256, ptrIn, tapsL, tapsR) {
          var p = (ptrIn - 1) & 127;
          ringL256[p] = inL;
          ringL256[p + 128] = inL;
          var accL = 0;
          for (var k = 0; k < 128; k += 8) {
            var rk = p + k;
            accL += ringL256[rk] * tapsL[k] +
                    ringL256[rk + 1] * tapsL[k + 1] +
                    ringL256[rk + 2] * tapsL[k + 2] +
                    ringL256[rk + 3] * tapsL[k + 3] +
                    ringL256[rk + 4] * tapsL[k + 4] +
                    ringL256[rk + 5] * tapsL[k + 5] +
                    ringL256[rk + 6] * tapsL[k + 6] +
                    ringL256[rk + 7] * tapsL[k + 7];
          }
          var yL = Math.trunc(accL / 10752);
          var yR = yL;
          ringR256[p] = inR;
          ringR256[p + 128] = inR;
          if (inR !== inL || tapsR !== tapsL) {
            var accR = 0;
            for (var m = 0; m < 128; m += 8) {
              var rm = p + m;
              accR += ringR256[rm] * tapsR[m] +
                      ringR256[rm + 1] * tapsR[m + 1] +
                      ringR256[rm + 2] * tapsR[m + 2] +
                      ringR256[rm + 3] * tapsR[m + 3] +
                      ringR256[rm + 4] * tapsR[m + 4] +
                      ringR256[rm + 5] * tapsR[m + 5] +
                      ringR256[rm + 6] * tapsR[m + 6] +
                      ringR256[rm + 7] * tapsR[m + 7];
            }
            yR = Math.trunc(accR / 10752);
          }
          return [yL, yR, p];
        }

        function createRigState() {
          return {
            preLpL: 0, preLpR: 0,
            gsLpL: 0, gsLpR: 0,
            bPlusQ16: 65536, bPlusQ10: 1024,
            midSvfL: { bp: 0, lp: 0, hp: 0 }, midSvfR: { bp: 0, lp: 0, hp: 0 },
            env10: 0, gridBias10: 0, prevInL: 0, prevInR: 0,
            prevY0L: 0, prevY1L: 0, prevY0R: 0, prevY1R: 0,
            dcAccL: 0, dcAccR: 0,
            muffLpL: 0, muffHpLpL: 0, muffLpR: 0, muffHpLpR: 0,
            thBpL: 0, thLpL: 0, thBpR: 0, thLpR: 0,
            prBpL: 0, prLpL: 0, prBpR: 0, prLpR: 0,
            cone1L: 0, cone2L: 0, cone3L: 0, cone4L: 0,
            cone1R: 0, cone2R: 0, cone3R: 0, cone4R: 0,
            cabRingL: new Int32Array(256), cabRingR: new Int32Array(256), cabPtr: 0
          };
        }

        function stepStereoQ10(stRig, inL, inR, cfgIn) {
          var cfg = cfgIn || { topology: 2, driveIdx: 5, midFocus: 2, cabBody: 3, sustainComp: 2 };
          if (cfg.topology === 0) return [cleanZero(Math.trunc(inL)), cleanZero(Math.trunc(inR))];
          var xL = Math.trunc(inL || 0), xR = Math.trunc(inR || 0);
          var isMuffWall = (cfg.topology === 4);
          var isGrungeRat = (cfg.topology === 5);
          // Real JCM800 / Class-A 0.68uF cathode-bypass shelf (~115 Hz >> 6): preserves 140..280 Hz mahogany fundamental chest (0 650 Hz nasal kazoo thinning!)
          stRig.preLpL += (xL - stRig.preLpL) >> (isGrungeRat ? 5 : 6);
          stRig.preLpR += (xR - stRig.preLpR) >> (isGrungeRat ? 5 : 6);
          var tightCut = isGrungeRat ? 740 : (isMuffWall ? 340 : (cfg.midFocus >= 2 ? 430 : 280));
          var fL = xL - ((stRig.preLpL * tightCut) >> 10);
          var fR = xR - ((stRig.preLpR * tightCut) >> 10);
          if (cfg.midFocus > 0 && !isMuffWall) {
            var mfQ10 = isGrungeRat ? (96 + cfg.midFocus * 22) : DIST_MID_FQ10_4[cfg.midFocus];
            var mfDampQ10 = isGrungeRat ? 640 : 780;
            dspOps.stepSvfQ10(fL, stRig.midSvfL, mfQ10, mfDampQ10);
            dspOps.stepSvfQ10(fR, stRig.midSvfR, mfQ10 + 6, mfDampQ10);
            var mBoost = (isGrungeRat ? 175 : 85) + cfg.midFocus * 52;
            fL += (stRig.midSvfL.bp * mBoost) >> 10;
            fR += (stRig.midSvfR.bp * mBoost) >> 10;
          }
          var pkIn = Math.max(Math.abs(fL), Math.abs(fR));
          if (pkIn > stRig.env10) stRig.env10 += (pkIn - stRig.env10) >> 4;
          else stRig.env10 -= stRig.env10 >> 9;
          // Tube Grid-Current Charge (~0.2 ms >> 3 on pick spikes > 420 Q10) + Coupling-Cap Bleed (~35 ms >> 10 to exact 0)
          var overGrid = Math.max(0, pkIn - 420);
          if (overGrid > stRig.gridBias10) {
            stRig.gridBias10 += (overGrid - stRig.gridBias10) >> 3;
          } else if (stRig.gridBias10 > 0) {
            stRig.gridBias10 -= (stRig.gridBias10 + 1023) >> 10;
          }
          if (cfg.sustainComp > 0 && pkIn > 8) {
            var compScale = cfg.driveIdx >= 5 ? 115 : 105;
            var liftQ10 = 1024 + Math.trunc((cfg.sustainComp * compScale * (1024 - Math.min(960, stRig.env10))) / 1024);
            fL = Math.trunc((fL * liftQ10) / 1024);
            fR = Math.trunc((fR * liftQ10) / 1024);
          }
          // Interstage coupling-cap treble pre-emphasis + negative grid-current coupling-cap shift toward cold cutoff (#@(0,0) exact)
          var gL = fL + ((fL - stRig.preLpL) >> 3);
          var gR = fR + ((fR - stRig.preLpR) >> 3);
          var negBias = -((stRig.gridBias10 * 310) >> 10);
          // 2x Linear Oversampling (96 kHz) -> V1 + 3.6 kHz Grid-Stopper + V2 39k Cold Clipper -> L01 [5858, 2426, 1005, 711] Decimation
          var drvQ10 = DIST_DRIVE_GEARS_8[cfg.driveIdx] || 2700;
          var m0L = (stRig.prevInL + gL) >> 1, m1L = gL;
          var m0R = (stRig.prevInR + gR) >> 1, m1R = gR;
          stRig.prevInL = gL; stRig.prevInR = gR;
          var y0L = stepOversampledTubeSampleQ10(m0L, false, stRig, cfg.topology, drvQ10, negBias);
          var y1L = stepOversampledTubeSampleQ10(m1L, false, stRig, cfg.topology, drvQ10, negBias);
          var y0R = stepOversampledTubeSampleQ10(m0R, true, stRig, cfg.topology, drvQ10, negBias);
          var y1R = stepOversampledTubeSampleQ10(m1R, true, stRig, cfg.topology, drvQ10, negBias);
          var decL = Math.trunc((5858 * y1L + 2426 * y0L + 1005 * stRig.prevY1L + 711 * stRig.prevY0L) / 10000);
          var decR = Math.trunc((5858 * y1R + 2426 * y0R + 1005 * stRig.prevY1R + 711 * stRig.prevY0R) / 10000);
          stRig.prevY0L = y0L; stRig.prevY1L = y1L;
          stRig.prevY0R = y0R; stRig.prevY1R = y1R;

          var dcL = dspOps.stepDcBlockQ18(decL, stRig.dcAccL);
          var dcR = dspOps.stepDcBlockQ18(decR, stRig.dcAccR);
          stRig.dcAccL = dcL[1]; stRig.dcAccR = dcR[1];
          var acL = dcL[0], acR = dcR[0];
          if (isMuffWall) {
            acL = stepBigMuffToneStackQ10(acL, stRig, false, cfg.midFocus);
            acR = stepBigMuffToneStackQ10(acR, stRig, true, cfg.midFocus);
          }

          // Push-Pull EL34/6L6 Power Stage + Stateful High-Voltage B+ Supply Rail Sag (~11 ms sag / ~98 ms filter-cap bloom) + NFB Release
          var pwrDraw = Math.max(Math.abs(acL), Math.abs(acR));
          var wantBPlus10 = 1024;
          if (cfg.sustainComp > 0 && pwrDraw > 280) {
            wantBPlus10 = Math.max(714, 1024 - Math.trunc(((pwrDraw - 280) * (102 * cfg.sustainComp)) / 1024));
          }
          var wantBPlus16 = wantBPlus10 << 6;
          if (wantBPlus16 < stRig.bPlusQ16) {
            stRig.bPlusQ16 = Math.max(45696, stRig.bPlusQ16 - Math.max(1, (stRig.bPlusQ16 - wantBPlus16) >> 9));
          } else if (stRig.bPlusQ16 < 65536) {
            stRig.bPlusQ16 = Math.min(65536, stRig.bPlusQ16 + Math.max(1, (wantBPlus16 - stRig.bPlusQ16) >> 11));
          }
          stRig.bPlusQ10 = stRig.bPlusQ16 >> 6;
          var ppDrive = (isMuffWall || isGrungeRat) ? (1080 + cfg.driveIdx * 28) : (1120 + cfg.driveIdx * 52);
          acL = stepPushPullPowerAmpQ10(acL, ppDrive, stRig.bPlusQ10);
          acR = stepPushPullPowerAmpQ10(acR, ppDrive, stRig.bPlusQ10);
          var pwrKnee = Math.max(256, (880 * stRig.bPlusQ10) >> 10);
          var pwrPeak = Math.max(Math.abs(acL), Math.abs(acR));
          var nfbRelease10 = Math.min(1024, Math.trunc((pwrPeak * 1024) / (pwrKnee + pwrPeak)));

          var thHiL = acL - stRig.thLpL - ((420 * stRig.thBpL) >> 10);
          stRig.thBpL += (16 * thHiL) >> 10; stRig.thLpL += (16 * stRig.thBpL) >> 10;
          var thHiR = acR - stRig.thLpR - ((420 * stRig.thBpR) >> 10);
          stRig.thBpR += (16 * thHiR) >> 10; stRig.thLpR += (16 * stRig.thBpR) >> 10;
          var prFreq = isGrungeRat ? 210 : 265;
          var prHiL = acL - stRig.prLpL - ((660 * stRig.prBpL) >> 10);
          stRig.prBpL += (prFreq * prHiL) >> 10; stRig.prLpL += (prFreq * stRig.prBpL) >> 10;
          var prHiR = acR - stRig.prLpR - ((660 * stRig.prBpR) >> 10);
          stRig.prBpR += (prFreq * prHiR) >> 10; stRig.prLpR += (prFreq * stRig.prBpR) >> 10;
          var cabCut = cfg.cabBody === 0 ? 480 : (isMuffWall ? 425 : 395);
          // CLASS-32 Single-Owner Cabinet Presence Guard:
          // CAB_FIR128_* already embeds the real mic'd Celestion 2.2 kHz presence peak & 4x12 baffle resonance.
          // Bypass synthetic 2.1 kHz prBpL whenever cabBody >= 1 so two 2.15 kHz peaks never stack into a +10.5 dB kazoo honk!
          var useLegacyCabEq = (cfg.cabBody === 0);
          var basePrGain = useLegacyCabEq ? (isGrungeRat ? 370 : (isMuffWall ? 235 : 225)) : 0;
          var baseThGain = useLegacyCabEq ? (isMuffWall ? 440 : 365) : (isMuffWall ? 165 : 130);
          var prGain = basePrGain > 0 ? (basePrGain + ((((basePrGain * nfbRelease10) >> 10) * 280) >> 10)) : 0;
          var thGainD = baseThGain + ((((baseThGain * nfbRelease10) >> 10) * 240) >> 10);
          var cabInL = acL + ((stRig.thBpL * thGainD + stRig.prBpL * prGain) >> 10);
          var cabInR = acR + ((stRig.thBpR * thGainD + stRig.prBpR * prGain) >> 10);
          var outL = 0, outR = 0;
          if (cfg.cabBody >= 1) {
            // Mid/Side 128-Tap Q14 Speaker Cabinet Convolution (Open-Back American Alnico Clean Combo on Class-A cleans; V30 / Greenback / Tight 4x12 on driven tones):
            var isCleanAlnicoCab = (cfg.topology === 1 && cfg.driveIdx <= 2);
            var cabTapsL = isCleanAlnicoCab
              ? CAB_FIR128_CLEAN_ALNICO_Q14
              : (cfg.cabBody === 1
                  ? CAB_FIR128_TIGHT_MODERN_Q14
                  : (cfg.cabBody === 2 ? CAB_FIR128_V30_SM57_Q14 : CAB_FIR128_GREENBACK_R121_Q14));
            var midCabIn = (cabInL + cabInR) >> 1;
            var sideCabIn = (cabInL - cabInR) >> 1;
            var firCab = convolveCabFir128Stereo(midCabIn, midCabIn, stRig.cabRingL, stRig.cabRingR, stRig.cabPtr, cabTapsL, cabTapsL);
            stRig.cabPtr = firCab[2];
            stRig.cone1R += ((sideCabIn - stRig.cone1R) * 410) >> 10;
            stRig.cone2R += ((stRig.cone1R - stRig.cone2R) * 370) >> 10;
            var sideCabOut = (stRig.cone2R * 940) >> 10;
            var postTrimFir = (isMuffWall || isGrungeRat) ? (isMuffWall ? 910 : 890) : 960;
            outL = Math.trunc(((firCab[0] + sideCabOut) * postTrimFir) / 1024);
            outR = Math.trunc(((firCab[0] - sideCabOut) * postTrimFir) / 1024);
          } else {
            stRig.cone1L += ((cabInL - stRig.cone1L) * cabCut) >> 10;
            stRig.cone2L += ((stRig.cone1L - stRig.cone2L) * cabCut) >> 10;
            stRig.cone1R += ((cabInR - stRig.cone1R) * cabCut) >> 10;
            stRig.cone2R += ((stRig.cone1R - stRig.cone2R) * cabCut) >> 10;
            stRig.cone3L += ((stRig.cone2L - stRig.cone3L) * 490) >> 10;
            stRig.cone3R += ((stRig.cone2R - stRig.cone3R) * 490) >> 10;
            outL = stRig.cone3L;
            outR = stRig.cone3R;
          }
          var outTrim = DIST_OUT_TRIM_8[cfg.driveIdx] || 760;
          var scL = Math.trunc((outL * outTrim) / 1024);
          var scR = Math.trunc((outR * outTrim) / 1024);
          // Smooth master preamp ceiling (< 1160 Q10) guarantees 0 int24 clipping even at 9200 bps 4-voice chord sweeps
          var ceilL = Math.abs(scL) > 960 ? Math.trunc((scL * 1140) / (300 + Math.abs(scL))) : scL;
          var ceilR = Math.abs(scR) > 960 ? Math.trunc((scR * 1140) / (300 + Math.abs(scR))) : scR;
          return [
            cleanZero(Math.max(-1150, Math.min(1150, ceilL))),
            cleanZero(Math.max(-1150, Math.min(1150, ceilR)))
          ];
        }

        function getPresetById(id) {
          for (var i = 0; i < DISTORTION_PRESETS_6.length; i++) {
            if (DISTORTION_PRESETS_6[i].id === id) return DISTORTION_PRESETS_6[i];
          }
          return DISTORTION_PRESETS_6[0];
        }

        return {
          encode: encodeDist13,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeDist13(codeOrHex);
          },
          ops: {
            DISTORTION_PRESETS_6: DISTORTION_PRESETS_6,
            DIST_WG_DAMP_4: DIST_WG_DAMP_4,
            CAB_FIR128_TIGHT_MODERN_Q14: CAB_FIR128_TIGHT_MODERN_Q14,
            CAB_FIR128_V30_SM57_Q14: CAB_FIR128_V30_SM57_Q14,
            CAB_FIR128_GREENBACK_R121_Q14: CAB_FIR128_GREENBACK_R121_Q14,
            CAB_FIR128_CLEAN_ALNICO_Q14: CAB_FIR128_CLEAN_ALNICO_Q14,
            convolveCabFir128Stereo: convolveCabFir128Stereo,
            getPresetById: getPresetById,
            encodeDist13: encodeDist13,
            decodeDist13: decodeDist13,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            shapeNonlinearQ10: shapeNonlinearQ10,
            createRigState: createRigState,
            stepStereoQ10: stepStereoQ10
          },
          verify: function () {
            var count = 0;
            for (var t = 0; t <= 5; t++) {
              for (var d = 0; d < 8; d++) {
                for (var m = 0; m < 4; m++) {
                  for (var c = 0; c < 4; c++) {
                    for (var s = 0; s < 4; s++) {
                      var code = encodeDist13({ topology: t, driveIdx: d, midFocus: m, cabBody: c, sustainComp: s });
                      var dec = decodeDist13(code);
                      if (dec.topology !== t || dec.driveIdx !== d || dec.midFocus !== m || dec.cabBody !== c || dec.sustainComp !== s) return false;
                      count++;
                    }
                  }
                }
              }
            }
            if (count !== 3072) return false;
            var patch = packPatchHex(DISTORTION_PRESETS_6[0]);
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) raw[bi] = parseInt(patch.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw);
              mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var corrupt = "DX1";
              for (var h = 0; h < 4; h++) corrupt += mut[h].toString(16).toUpperCase().padStart(2, "0");
              var healed = unpackAndHealPatchHex(corrupt);
              if (healed.healedBit !== bit || healed.hex !== patch) return false;
            }
            for (var tp = 1; tp <= 5; tp++) {
              var gearChecks = [1, 5, 7];
              for (var gi = 0; gi < gearChecks.length; gi++) {
                var rig = createRigState();
                var cfgT = { topology: tp, driveIdx: gearChecks[gi], midFocus: 2, cabBody: 3, sustainComp: 2 };
                var zPair = stepStereoQ10(rig, 0, 0, cfgT);
                if (zPair[0] !== 0 || zPair[1] !== 0 || rig.gridBias10 !== 0 || rig.bPlusQ10 !== 1024) return false;
                for (var n = 0; n < 256; n++) {
                  var ex = ((n & 15) < 8) ? 720 : -720;
                  var outP = stepStereoQ10(rig, ex, -ex, cfgT);
                  if (!Number.isInteger(outP[0]) || !Number.isInteger(outP[1]) || Math.abs(outP[0]) > 1800 || Math.abs(outP[1]) > 1800) return false;
                }
                if (gearChecks[gi] >= 5 && (rig.gridBias10 <= 0 || rig.bPlusQ10 >= 1024)) return false;
                if (gearChecks[gi] >= 5) {
                  var saggedRail = rig.bPlusQ10;
                  for (var bl = 0; bl < 3072; bl++) {
                    stepStereoQ10(rig, 0, 0, cfgT);
                  }
                  if (rig.gridBias10 !== 0 || rig.bPlusQ10 <= saggedRail) return false;
                }
              }
            }
            // Verify 39k Cold-Clipper C^1 8:5 zero-crossing linearity + 2nd-harmonic rail asymmetry + 128-tap Q14 Cabinet FIR Nyquist fizz rejection
            if (shapeColdClipper39kQ10(0) !== 0) return false;
            if (Math.abs(shapeColdClipper39kQ10(16) + shapeColdClipper39kQ10(-16)) > 1) return false;
            if (shapeColdClipper39kQ10(1600) <= Math.abs(shapeColdClipper39kQ10(-1600)) + 200) return false;
            if (CAB_FIR128_TIGHT_MODERN_Q14.length !== 128 || CAB_FIR128_V30_SM57_Q14.length !== 128 || CAB_FIR128_GREENBACK_R121_Q14.length !== 128 || CAB_FIR128_CLEAN_ALNICO_Q14.length !== 128) return false;
            var nyqV30 = 0;
            for (var nk = 0; nk < 128; nk++) nyqV30 += ((nk & 1) === 0 ? CAB_FIR128_V30_SM57_Q14[nk] : -CAB_FIR128_V30_SM57_Q14[nk]);
            if (Math.abs(nyqV30) > 256) return false;
            return true;
          }
        };
      }
    }, install_music_lattice);

    // ---- 0C. Brick Registration: dqf.fx_rack (12-Bit 90-Deg Chorus, Ducked Z[sqrt(2)] Delay & 256-Sample Lookahead Limiter) ----
    var FX_DELAY_RATIOS_8 = [
      [0, 1],
      [17, 48],
      [3, 4],
      [1, 1],
      [17, 12],
      [3, 2],
      [7, 4],
      [2, 1]
    ];
    var FX_PRESETS_6 = [
      { id: "studio_pocket", title: "Studio Pocket (Dim Chorus Keys + 3:2 Ducked Delay + Punch Limiter)", chorusMode: 1, delaySubdiv: 5, delayMix: 1, limiterMode: 2, routing: 1 },
      { id: "silver_solo", title: "17:12 Silver Solo (Tri-Chorus + Silver Cross-Echo + Punch Limiter)", chorusMode: 2, delaySubdiv: 4, delayMix: 2, limiterMode: 2, routing: 1 },
      { id: "lush_cathedral", title: "Lush Suitcase Cathedral (Swirl Chorus + 7:4 Wide Echo + Glue)", chorusMode: 3, delaySubdiv: 6, delayMix: 3, limiterMode: 2, routing: 2 },
      { id: "tight_slap_arena", title: "24:17 Rock Slap & Arena Wall (Subtle Chorus + Slap + Wall Limiter)", chorusMode: 1, delaySubdiv: 1, delayMix: 1, limiterMode: 3, routing: 0 },
      { id: "transparent_master", title: "Transparent Master Only (Dry Bus + 256-Sample Lookahead Ceiling)", chorusMode: 0, delaySubdiv: 0, delayMix: 0, limiterMode: 1, routing: 0 },
      { id: "bypass_fx", title: "Bypass All FX (Legacy v2.7 Peak Normalization)", chorusMode: 0, delaySubdiv: 0, delayMix: 0, limiterMode: 0, routing: 0 }
    ];

    var fxRackBrick = DQF.defineBrick({
      id: "dqf.fx_rack",
      requires: ["dqf.dsp_filter"],
      legacyAlias: "fxRack",
      doc: {
        summary: "Bijective 12-bit (2048-state) zero-float Studio FX Rack: 90-deg Quadrature Dimension Chorus, Band-Passed & Chord-Quenched Z[sqrt(2)] Stereo Delay, 256-Sample 32x16 Block-Slope Brickwall Limiter & 32-bit FX1 Chiral16 patch healer.",
        in: "{ chorusMode: 0..3, delaySubdiv: 0..7, delayMix: 0..3, limiterMode: 0..3, routing: 0..3 }",
        out: "14-bit descriptor (8192..10239), self-healing FX1 hex seal & 48 kHz int24 stereo DSP processors",
        patch: {
          prefix: "FX1",
          base: 8192,
          span: 2048,
          fields: [
            ["chorusMode", 2],
            ["delaySubdiv", 3],
            ["delayMix", 2],
            ["limiterMode", 2],
            ["routing", 2]
          ]
        },
        guards: [
          "Preserve 512-slot (32x16) block-slope lookahead (LOOK = 256, HOLD = 680) so sub-bass crests never flat-top (CLASS-04).",
          "Use Math.trunc(... / 1024) rather than 32-bit >> 10 on full-scale int24 (up to 8,388,607) delay/room accumulators (CLASS-01)."
        ]
      },
      uiSpec: {
        socketKind: "pcm_insert_int24",
        controls: [
          { key: "chorusMode", label: "Clean Chorus", bits: 2, min: 0, max: 3, def: 1, options: ["0: Off", "1: Studio Dimension", "2: Wide 90-deg Quad", "3: Lush Dream"] },
          { key: "delaySubdiv", label: "Z[sqrt(2)] Delay", bits: 3, min: 0, max: 7, def: 5 },
          { key: "delayMix", label: "Delay Wet", bits: 2, min: 0, max: 3, def: 1 },
          { key: "limiterMode", label: "256-Smp Limiter", bits: 2, min: 0, max: 3, def: 2 },
          { key: "routing", label: "Bus Routing", bits: 2, min: 0, max: 3, def: 1 }
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var dspOps = ports["dqf.dsp_filter"].ops;

        function encodeFx12(spec) {
          if (typeof spec === "number" && spec >= 8192 && spec < 10240) {
            return cleanZero(Math.trunc(spec));
          }
          var s = spec || {};
          var ch = Math.max(0, Math.min(3, Math.trunc(s.chorusMode !== undefined ? s.chorusMode : 1)));
          var ds = Math.max(0, Math.min(7, Math.trunc(s.delaySubdiv !== undefined ? s.delaySubdiv : 5)));
          var dm = Math.max(0, Math.min(3, Math.trunc(s.delayMix !== undefined ? s.delayMix : 1)));
          var lm = Math.max(0, Math.min(3, Math.trunc(s.limiterMode !== undefined ? s.limiterMode : 2)));
          var rt = Math.max(0, Math.min(3, Math.trunc(s.routing !== undefined ? s.routing : 1)));
          return cleanZero(8192 | ch | (ds << 2) | (dm << 5) | (lm << 7) | (rt << 9));
        }

        function decodeFx12(codeIn) {
          var w = Math.trunc(codeIn || 0);
          if (w < 8192 || w >= 10240) {
            throw new RangeError("dqf.fx_rack: invalid descriptor " + w);
          }
          return {
            code: w,
            chorusMode: w & 3,
            delaySubdiv: (w >>> 2) & 7,
            delayMix: (w >>> 5) & 3,
            limiterMode: (w >>> 7) & 3,
            routing: (w >>> 9) & 3
          };
        }

        function crc16Fx1(b0, b1) {
          var crc = 65535;
          var arr = [b0 & 255, b1 & 255];
          for (var i = 0; i < 2; i++) {
            crc ^= (arr[i] << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 32897) & 65535;
        }

        function packPatchHex(codeOrSpec) {
          var w = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeFx12(codeOrSpec);
          decodeFx12(w);
          var b0 = (w >>> 8) & 255;
          var b1 = w & 255;
          var tag = crc16Fx1(b0, b1);
          var bytes = [b0, b1, (tag >>> 8) & 255, tag & 255];
          var out = "FX1";
          for (var i = 0; i < 4; i++) out += bytes[i].toString(16).toUpperCase().padStart(2, "0");
          return out;
        }

        function unpackAndHealPatchHex(hexStr) {
          var clean = String(hexStr || "").trim().replace(/^FX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) throw new Error("dqf.fx_rack: expected 8 hex digits after FX1.");
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
          function valid(b) {
            var wChk = (b[0] << 8) | b[1];
            if (wChk < 8192 || wChk >= 10240) return false;
            return crc16Fx1(b[0], b[1]) === ((b[2] << 8) | b[3]);
          }
          var healedBit = -1;
          if (!valid(buf)) {
            for (var bit = 0; bit < 32; bit++) {
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              if (valid(buf)) { healedBit = bit; break; }
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            }
            if (healedBit < 0) throw new Error("dqf.fx_rack: unrecoverable >1-bit FX1 fault.");
          }
          var wOk = (buf[0] << 8) | buf[1];
          var decFx = decodeFx12(wOk);
          return { ok: true, valid: 1, healed: healedBit >= 0, code: wOk, spec: decFx, decoded: decFx, healedBit: healedBit, flippedBit: healedBit, hex: packPatchHex(wOk) };
        }

        function processChorusStereoInt24(bufL, bufR, chorusModeIn, optBypassMap) {
          var mode = Math.max(0, Math.min(3, Math.trunc(chorusModeIn || 0)));
          var n = bufL ? bufL.length : 0;
          if (mode === 0 || n === 0) return false;
          var hasBypass = Boolean(optBypassMap && optBypassMap.length > 0);
          var ringL = new Int32Array(2048);
          var ringR = new Int32Array(2048);
          var wPtr = 0;
          var lfoPh24 = 0;
          var lfoInc = mode === 1 ? 288 : (mode === 2 ? 336 : 392);
          var depthQ6 = mode === 1 ? (16 * 64) : (mode === 2 ? (26 * 64) : (38 * 64));
          var wetQ10 = mode === 1 ? 268 : (mode === 2 ? 384 : 480);
          var lpWetL = 0, lpWetR = 0;
          var lpCut = mode === 3 ? 360 : 460;
          var baseLQ6 = 544 * 64;
          var baseRQ6 = 624 * 64;
          var choEnv10 = (hasBypass && optBypassMap[0]) ? 0 : 1024;
          for (var i = 0; i < n; i++) {
            var inL = bufL[i] || 0;
            var inR = bufR[i] || 0;
            ringL[wPtr] = inL;
            ringR[wPtr] = inR;
            var bypassHere = hasBypass && Boolean(optBypassMap[Math.min(optBypassMap.length - 1, i >>> 6)]);
            if (bypassHere) {
              if (choEnv10 > 0) choEnv10 = Math.max(0, choEnv10 - 1);
            } else if (choEnv10 < 1024 && (i & 1) === 0) {
              choEnv10++;
            }
            if (choEnv10 === 0) {
              wPtr = (wPtr + 1) & 2047;
              lfoPh24 = (lfoPh24 + lfoInc) & 16777215;
              continue;
            }
            var p14 = (lfoPh24 >>> 10) & 16383;
            var sSin = sin16384(p14);
            var sCos = sin16384((p14 + 4096) & 16383);
            var modLQ6 = (sSin * depthQ6) >> 10;
            var modRQ6 = (sCos * depthQ6) >> 10;
            var offL1 = baseLQ6 + modLQ6;
            var dL1 = offL1 >> 6, fL1 = offL1 & 63;
            var a0L = ringL[(wPtr - dL1 + 2048) & 2047];
            var a1L = ringL[(wPtr - dL1 - 1 + 2048) & 2047];
            var tapL = a0L + Math.trunc(((a1L - a0L) * fL1) / 64);
            var offR1 = baseRQ6 + modRQ6;
            var dR1 = offR1 >> 6, fR1 = offR1 & 63;
            var a0R = ringR[(wPtr - dR1 + 2048) & 2047];
            var a1R = ringR[(wPtr - dR1 - 1 + 2048) & 2047];
            var tapR = a0R + Math.trunc(((a1R - a0R) * fR1) / 64);
            if (mode >= 2) {
              var offL2 = baseRQ6 - modLQ6;
              var dL2 = offL2 >> 6, fL2 = offL2 & 63;
              var b0L = ringL[(wPtr - dL2 + 2048) & 2047];
              var b1L = ringL[(wPtr - dL2 - 1 + 2048) & 2047];
              var tapL2 = b0L + Math.trunc(((b1L - b0L) * fL2) / 64);
              var offR2 = baseLQ6 - modRQ6;
              var dR2 = offR2 >> 6, fR2 = offR2 & 63;
              var b0R = ringR[(wPtr - dR2 + 2048) & 2047];
              var b1R = ringR[(wPtr - dR2 - 1 + 2048) & 2047];
              var tapR2 = b0R + Math.trunc(((b1R - b0R) * fR2) / 64);
              tapL = (tapL + tapL2) >> 1;
              tapR = (tapR + tapR2) >> 1;
            }
            lpWetL += Math.trunc(((tapL - lpWetL) * lpCut) / 1024);
            lpWetR += Math.trunc(((tapR - lpWetR) * lpCut) / 1024);
            var dimL = lpWetL - (lpWetR >> 2);
            var dimR = lpWetR - (lpWetL >> 2);
            var effWet = (wetQ10 * choEnv10) >> 10;
            var effDry = 1024 - (effWet >> 2);
            bufL[i] = Math.trunc((inL * effDry + dimL * effWet) / 1024);
            bufR[i] = Math.trunc((inR * effDry + dimR * effWet) / 1024);
            wPtr = (wPtr + 1) & 2047;
            lfoPh24 = (lfoPh24 + lfoInc) & 16777215;
          }
          return true;
        }

        // Zero-Float 4/6-Stage Cascaded Bilinear Allpass Phaser (Warm Analog Baseline + Sparse JI Chord-Consonance Gate)
        // H_s(z) = (-a + z^-1) / (1 - a*z^-1) with slow LFO sweeping aQ14 in [12400..15780] and 0% wet on dissonant/chug spans!
        function processPhaserStereoInt24(bufL, bufR, phaserModeIn, optGateMap) {
          var mode = Math.max(0, Math.min(3, Math.trunc(phaserModeIn || 0)));
          var n = bufL ? bufL.length : 0;
          if (mode === 0 || n === 0) return false;
          var hasGate = Boolean(optGateMap && optGateMap.length > 0);
          var stages = mode === 1 ? 4 : 6;
          var lfoInc = mode === 1 ? 76 : (mode === 2 ? 112 : 196);
          var fbQ10  = mode === 1 ? 135 : (mode === 2 ? 195 : 170);
          var wetQ10 = mode === 1 ? 204 : (mode === 2 ? 252 : 276);
          var stXL = new Int32Array(6), stYL = new Int32Array(6);
          var stXR = new Int32Array(6), stYR = new Int32Array(6);
          var fbL = 0, fbR = 0, dcFbL = 0, dcFbR = 0;
          var lfoPh24 = 0, aLQ14 = 14800, aRQ14 = 13600;
          var gateEnv10 = hasGate ? (optGateMap[0] ? 1024 : 0) : 1024;
          for (var i = 0; i < n; i++) {
            var wantOpen = hasGate ? Boolean(optGateMap[Math.min(optGateMap.length - 1, i >>> 6)]) : true;
            if (wantOpen) {
              if (gateEnv10 < 1024 && (i & 1) === 0) gateEnv10++;
            } else if (gateEnv10 > 0) {
              gateEnv10 = Math.max(0, gateEnv10 - 2);
            }
            if ((i & 15) === 0) {
              var p14 = (lfoPh24 >>> 10) & 16383;
              var uL10 = (sin16384(p14) + 1024) >> 1;
              var uR10 = (sin16384((p14 + 4096) & 16383) + 1024) >> 1;
              var sqL10 = (uL10 * uL10) >> 10;
              var sqR10 = (uR10 * uR10) >> 10;
              aLQ14 = 15780 - Math.trunc((sqL10 * 3380) / 1024);
              aRQ14 = 15780 - Math.trunc((sqR10 * 3380) / 1024);
            }
            var inL = bufL[i] || 0;
            var inR = bufR[i] || 0;
            var effFb10 = (fbQ10 * gateEnv10) >> 10;
            var xL = Math.max(-14000000, Math.min(14000000, inL + Math.trunc((fbL * effFb10) / 1024)));
            var xR = Math.max(-14000000, Math.min(14000000, inR + Math.trunc((fbR * effFb10) / 1024)));
            for (var s = 0; s < stages; s++) {
              var yL = Math.trunc(((stYL[s] - xL) * aLQ14) / 16384) + stXL[s];
              stXL[s] = xL; stYL[s] = yL; xL = yL;
              var yR = Math.trunc(((stYR[s] - xR) * aRQ14) / 16384) + stXR[s];
              stXR[s] = xR; stYR[s] = yR; xR = yR;
            }
            var dcL = dspOps.stepDcBlockQ18(xL, dcFbL);
            var dcR = dspOps.stepDcBlockQ18(xR, dcFbR);
            dcFbL = dcL[1]; dcFbR = dcR[1];
            fbL = dcL[0];   fbR = dcR[0];
            if (gateEnv10 > 0) {
              var effWet = (wetQ10 * gateEnv10) >> 10;
              var effDry = 1024 - Math.trunc((effWet * 380) / 1024);
              bufL[i] = Math.trunc((inL * effDry + fbL * effWet) / 1024);
              bufR[i] = Math.trunc((inR * effDry + fbR * effWet) / 1024);
            }
            lfoPh24 = (lfoPh24 + lfoInc) & 16777215;
          }
          return true;
        }

        function circCentsDist(a, b) {
          var d = Math.abs(Math.trunc(a) - Math.trunc(b)) % 12000;
          return d > 6000 ? (12000 - d) : d;
        }

        // Pure JI consonance windows in folded [0..6000] tenths-of-cents:
        //   Unison/Octave (<= 360), 3rds & 6ths (2620..4260), Perfect 4th & 5th (4680..5320).
        //   Rejects all Semitones/Maj7ths (1117), Maj2nds/Min7ths (1824..2039), and Tritones (5513..6000).
        function isConsonantIntervalTenths(d) {
          return (d <= 360) || (d >= 2620 && d <= 4260) || (d >= 4680 && d <= 5320);
        }

        function chordStageToCentsArray(chStage) {
          var cs = chStage || { rootNum: 1, rootDen: 1, minor: false };
          var rNum = cs.rootNum || 1, rDen = cs.rootDen || 1;
          var ivs = (Array.isArray(cs.intervals) && cs.intervals.length > 0)
            ? cs.intervals
            : (cs.minor ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]]);
          var out = new Int32Array(ivs.length);
          for (var k = 0; k < ivs.length; k++) {
            out[k] = centsTenthsFromRatio(rNum * ivs[k][0], rDen * ivs[k][1]);
          }
          return out;
        }

        function buildDelayHarmonicMap(totalSamplesIn, noteSpansIn, chordSpansIn) {
          var tot = Math.max(1, Math.trunc(totalSamplesIn || 1));
          var fShift = 8; // 256 samples = 5.33 ms per frame @ 48 kHz
          var nFrames = (tot >>> fShift) + 2;
          var leadCents = new Int16Array(nFrames);
          var leadHarmCents = new Int16Array(nFrames);
          var feedAllow = new Uint8Array(nFrames);
          var chordIdx = new Int16Array(nFrames);
          for (var f = 0; f < nFrames; f++) {
            leadCents[f] = -1;
            leadHarmCents[f] = -1;
          }
          var chordTonesList = [new Int32Array([0, 3863, 7020])];
          if (Array.isArray(chordSpansIn)) {
            for (var ci = 0; ci < chordSpansIn.length; ci++) {
              var cs = chordSpansIn[ci];
              if (!cs) continue;
              var cSlot = chordTonesList.length;
              chordTonesList.push(chordStageToCentsArray(cs.chordStage));
              var cf0 = Math.max(0, Math.trunc(cs.startSample || 0) >>> fShift);
              var cf1 = Math.min(nFrames - 1, Math.max(cf0, Math.trunc((cs.endSample || 0) - 1) >>> fShift));
              for (var cf = cf0; cf <= cf1; cf++) chordIdx[cf] = cSlot;
            }
          }
          if (Array.isArray(noteSpansIn)) {
            for (var ni = 0; ni < noteSpansIn.length; ni++) {
              var ns = noteSpansIn[ni];
              if (!ns) continue;
              var nf0 = Math.max(0, Math.trunc(ns.startSample || 0) >>> fShift);
              var nf1 = Math.min(nFrames - 1, Math.max(nf0, Math.trunc((ns.endSample || 0) - 1) >>> fShift));
              var pVal = ns.chugLock ? -2 : (((Math.trunc(ns.centsTenths || 0) % 12000) + 12000) % 12000);
              var allowFeedBit = (!ns.chugLock && !ns.skipFeed) ? 1 : 0;
              var hVal = (ns.harmCentsTenths !== undefined && ns.harmCentsTenths >= 0 && !ns.chugLock)
                ? (((Math.trunc(ns.harmCentsTenths) % 12000) + 12000) % 12000)
                : -1;
              for (var nf = nf0; nf <= nf1; nf++) {
                leadCents[nf] = pVal;
                feedAllow[nf] = allowFeedBit;
                if (hVal >= 0) leadHarmCents[nf] = hVal;
              }
            }
          }
          return {
            frameShift: fShift,
            leadCents: leadCents,
            leadHarmCents: leadHarmCents,
            feedAllow: feedAllow,
            chordIdx: chordIdx,
            chordTonesList: chordTonesList
          };
        }

        function evalEchoConsonanceGate10(echoPitch, curLead, curLeadHarm, curChordTones) {
          if (echoPitch < 0 || curLead === -2) return 0;
          var isChordMember = false;
          if (curChordTones) {
            for (var m = 0; m < curChordTones.length; m++) {
              if (circCentsDist(echoPitch, curChordTones[m]) <= 220) { isChordMember = true; break; }
            }
            if (!isChordMember) {
              for (var t = 0; t < curChordTones.length; t++) {
                var dc = circCentsDist(echoPitch, curChordTones[t]);
                if ((dc >= 550 && dc <= 1550) || dc >= 5550) return 0;
              }
            }
          }
          if (curLead < 0) return isChordMember ? 1024 : 760; // Breathing melodic rest/gap -> full chord-tone bounce!
          var dLead = circCentsDist(echoPitch, curLead);
          if ((dLead >= 550 && dLead <= 1550) || dLead >= 5550) return 0;
          if (curLeadHarm >= 0) {
            var dHarm = circCentsDist(echoPitch, curLeadHarm);
            if ((dHarm >= 550 && dHarm <= 1550) || dHarm >= 5550) return 0;
          }
          return dLead <= 360 ? 520 : 700; // Consonant unison/harmony overlap tucked smoothly behind dry lead
        }

        function processDelayStereoInt24(bufL, bufR, subdivIdxIn, mixIdxIn, pulseSamplesIn, optChordChangeSamples, optHarmonicMap) {
          var subdiv = Math.max(0, Math.min(7, Math.trunc(subdivIdxIn || 0)));
          var n = bufL ? bufL.length : 0;
          if (subdiv === 0 || n === 0) return false;
          var mixIdx = Math.max(0, Math.min(3, Math.trunc(mixIdxIn === undefined ? 1 : mixIdxIn)));
          var pulseS = Math.max(1200, Math.trunc(pulseSamplesIn || 12000));
          var rat = FX_DELAY_RATIOS_8[subdiv] || [3, 2];
          var dlyL = Math.max(960, Math.min(96000, Math.trunc((pulseS * rat[0]) / rat[1])));
          var dlyR = Math.max(983, Math.min(96023, dlyL + 23));
          var ringL = new Int32Array(dlyL);
          var ringR = new Int32Array(dlyR);
          var hMap = (optHarmonicMap && optHarmonicMap.leadCents && optHarmonicMap.chordTonesList) ? optHarmonicMap : null;
          var pitchRingL = hMap ? new Int16Array(dlyL) : null;
          var pitchRingR = hMap ? new Int16Array(dlyR) : null;
          if (pitchRingL) {
            for (var piL = 0; piL < dlyL; piL++) pitchRingL[piL] = -1;
            for (var piR = 0; piR < dlyR; piR++) pitchRingR[piR] = -1;
          }
          var ptrL = 0, ptrR = 0;
          var fbBps = mixIdx === 0 ? 2100 : (mixIdx === 1 ? 3100 : (mixIdx === 2 ? 4200 : 5300));
          var wetBps = mixIdx === 0 ? 1500 : (mixIdx === 1 ? 2250 : (mixIdx === 2 ? 3200 : 4300));
          var cutQ10 = mixIdx === 0 ? 310 : (mixIdx === 1 ? 265 : (mixIdx === 2 ? 235 : 205));
          var chList = (optChordChangeSamples && optChordChangeSamples.length > 0) ? optChordChangeSamples : null;
          var chLen = chList ? chList.length : 0;
          var chPtr = 0;
          var lpL = 0, lpR = 0, hpLpL = 0, hpLpR = 0, dcAccL = 0, dcAccR = 0, envIn = 0;
          var feedGate10 = hMap ? 0 : 1024, targetFeed10 = 1024;
          var wetGateL10 = hMap ? 0 : 1024, targetWetL10 = 1024;
          var wetGateR10 = hMap ? 0 : 1024, targetWetR10 = 1024;
          var curLeadNow = -1, curLeadHarmNow = -1, lastActivePitch = -1;
          var curChordNow = hMap ? hMap.chordTonesList[0] : null;
          var fMaxIdx = hMap ? (hMap.leadCents.length - 1) : 0;
          var fShift = hMap ? hMap.frameShift : 8;

          for (var i = 0; i < n; i++) {
            var dryL = bufL[i] || 0;
            var dryR = bufR[i] || 0;
            var magIn = Math.max(Math.abs(dryL), Math.abs(dryR));
            if (magIn > envIn) envIn += Math.trunc((magIn - envIn) / 16);
            else envIn -= Math.trunc(envIn / 8192);
            var rawEchoR = ringL[ptrL];
            var rawEchoL = ringR[ptrR];
            var echoPitchForR = pitchRingL ? pitchRingL[ptrL] : -1;
            var echoPitchForL = pitchRingR ? pitchRingR[ptrR] : -1;
            lpR += Math.trunc(((rawEchoR - lpR) * cutQ10) / 1024);
            lpL += Math.trunc(((rawEchoL - lpL) * cutQ10) / 1024);
            // In-loop ~320 Hz tape bass-cut high-pass strips low-mid fundamental mud from echoes
            hpLpR += Math.trunc(((lpR - hpLpR) * 42) / 1024);
            hpLpL += Math.trunc(((lpL - hpLpL) * 42) / 1024);
            var bandEchoR = lpR - hpLpR;
            var bandEchoL = lpL - hpLpL;
            var dcOutR = dspOps.stepDcBlockQ18(bandEchoR, dcAccR);
            var dcOutL = dspOps.stepDcBlockQ18(bandEchoL, dcAccL);
            dcAccR = dcOutR[1];
            dcAccL = dcOutL[1];
            var cleanEchoR = dcOutR[0];
            var cleanEchoL = dcOutL[0];

            if (hMap) {
              if ((i & 31) === 0) {
                var fIdx = i >>> fShift;
                if (fIdx > fMaxIdx) fIdx = fMaxIdx;
                curLeadNow = hMap.leadCents[fIdx];
                curLeadHarmNow = hMap.leadHarmCents[fIdx];
                curChordNow = hMap.chordTonesList[hMap.chordIdx[fIdx]];
                var allowNow = (!hMap.feedAllow || hMap.feedAllow[fIdx] === 1);
                if (curLeadNow >= 0 && allowNow) lastActivePitch = curLeadNow;
                else if (curLeadNow === -2 || envIn < 24000) lastActivePitch = -1;
                targetFeed10 = (curLeadNow === -2 || (curLeadNow >= 0 && !allowNow)) ? 0 : (curLeadNow < 0 ? 0 : 1024);
              }
              targetWetR10 = evalEchoConsonanceGate10(echoPitchForR, curLeadNow, curLeadHarmNow, curChordNow);
              targetWetL10 = evalEchoConsonanceGate10(echoPitchForL, curLeadNow, curLeadHarmNow, curChordNow);
              if (feedGate10 < targetFeed10) feedGate10 = Math.min(targetFeed10, feedGate10 + 8);
              else if (feedGate10 > targetFeed10) feedGate10 = Math.max(targetFeed10, feedGate10 - 6);
              if (wetGateR10 < targetWetR10) wetGateR10 = Math.min(targetWetR10, wetGateR10 + 8);
              else if (wetGateR10 > targetWetR10) wetGateR10 = Math.max(targetWetR10, wetGateR10 - 5);
              if (wetGateL10 < targetWetL10) wetGateL10 = Math.min(targetWetL10, wetGateL10 + 8);
              else if (wetGateL10 > targetWetL10) wetGateL10 = Math.max(targetWetL10, wetGateL10 - 5);
            }

            var effWetBps = wetBps;
            var inFeedScale10 = 1024;
            if (envIn > 140000) {
              effWetBps = Math.max(Math.trunc((wetBps * 24) / 100), Math.trunc((wetBps * 420000) / (280000 + envIn)));
              inFeedScale10 = Math.max(540, Math.trunc((1024 * 650000) / (500000 + envIn)));
            }

            // Chord-boundary harmonic quench (~34 ms window clears old-chord repeats & tucks stale wet output)
            var effFbBps = fbBps;
            if (chList) {
              while (chPtr + 1 < chLen && i > chList[chPtr] + 1400) chPtr++;
              var chSamp = chList[chPtr];
              if (i >= chSamp - 256 && i <= chSamp + 1400) {
                effFbBps = Math.trunc((fbBps * 35) / 100);
                if (!hMap) effWetBps = Math.trunc((effWetBps * 45) / 100);
              }
            }

            var effInScale10 = Math.trunc((inFeedScale10 * feedGate10) / 1024);
            var monoSeed = Math.trunc((Math.trunc((dryL * 640 + dryR * 384) / 1024) * effInScale10) / 1024);
            var rSeed = Math.trunc((Math.trunc((dryR * 300) / 1024) * effInScale10) / 1024);
            var effFbL = Math.trunc((effFbBps * wetGateL10) / 1024);
            var effFbR = Math.trunc((effFbBps * wetGateR10) / 1024);
            var recircL = Math.trunc((cleanEchoL * effFbL) / 10000);
            var recircR = Math.trunc((Math.trunc((cleanEchoR * effFbR) / 10000) * 88) / 100);

            if (pitchRingL) {
              if (Math.abs(monoSeed) >= Math.abs(recircL) && Math.abs(monoSeed) > 8000 && lastActivePitch >= 0) {
                pitchRingL[ptrL] = lastActivePitch;
              } else if (Math.abs(recircL) > 6000 && echoPitchForL >= 0 && wetGateL10 > 96) {
                pitchRingL[ptrL] = echoPitchForL;
              } else {
                pitchRingL[ptrL] = -1;
              }
              if (Math.abs(rSeed) >= Math.abs(recircR) && Math.abs(rSeed) > 8000 && lastActivePitch >= 0) {
                pitchRingR[ptrR] = lastActivePitch;
              } else if (Math.abs(recircR) > 6000 && echoPitchForR >= 0 && wetGateR10 > 96) {
                pitchRingR[ptrR] = echoPitchForR;
              } else {
                pitchRingR[ptrR] = -1;
              }
            }

            ringL[ptrL] = Math.max(-16000000, Math.min(16000000, monoSeed + recircL));
            ringR[ptrR] = Math.max(-16000000, Math.min(16000000, rSeed + recircR));
            ptrL++; if (ptrL === dlyL) ptrL = 0;
            ptrR++; if (ptrR === dlyR) ptrR = 0;
            var wetOutL = Math.trunc((effWetBps * wetGateL10) / 1024);
            var wetOutR = Math.trunc((effWetBps * wetGateR10) / 1024);
            bufL[i] = dryL + Math.trunc((cleanEchoL * wetOutL) / 10000);
            bufR[i] = dryR + Math.trunc((cleanEchoR * wetOutR) / 10000);
          }
          return true;
        }

        function measureBlockPeak92(mixL, mixR) {
          var n = mixL.length;
          var rawPeak = 0;
          var blocks = [];
          for (var b0 = 0; b0 < n; b0 += 1024) {
            var bEnd = Math.min(n, b0 + 1024);
            var bp = 0;
            for (var i = b0; i < bEnd; i++) {
              var m = Math.max(Math.abs(mixL[i]), Math.abs(mixR[i]));
              if (m > bp) bp = m;
            }
            if (bp > rawPeak) rawPeak = bp;
            if (bp > 65536) blocks.push(bp);
          }
          if (!blocks.length) return [rawPeak, Math.max(1, rawPeak)];
          blocks.sort(function (a, b) { return a - b; });
          var idx92 = Math.min(blocks.length - 1, Math.trunc(((blocks.length - 1) * 92) / 100));
          return [rawPeak, Math.max(1, blocks[idx92])];
        }

        function gain14ToGrTenthsDb(minGain14) {
          var g = Math.max(1024, Math.min(16384, Math.trunc(minGain14 || 16384)));
          if (g >= 16384) return 0;
          var x = Math.trunc((16384 * 65536) / g);
          var bits = 0;
          while (x >= 131072) {
            x = Math.trunc(x / 2);
            bits += 16384;
          }
          var fracBits = 0;
          for (var i = 0; i < 14; i++) {
            x = Math.trunc((x * x) / 65536);
            fracBits *= 2;
            if (x >= 131072) {
              x = Math.trunc(x / 2);
              fracBits += 1;
            }
          }
          return cleanZero(Math.trunc(((bits + fracBits) * 60 + 8192) / 16384));
        }

        function limitMasterBusInt24(mixL, mixR, gainBps, limiterModeIn) {
          var mode = Math.max(0, Math.min(3, Math.trunc(limiterModeIn === undefined ? 2 : limiterModeIn)));
          var n = mixL ? mixL.length : 0;
          if (n === 0) return { peak: 0, minGain14: 16384, grTenthsDb: 0 };
          if (mode === 0) {
            var legPeak = dspOps.finalizeMasterBusInt24(mixL, mixR, gainBps);
            return { peak: legPeak, minGain14: 16384, grTenthsDb: 0 };
          }
          var gBps = Math.max(500, Math.min(9900, Math.trunc(gainBps || 7800)));
          var targetPeak = Math.trunc((INT24_MAX * gBps) / 10000);
          var pkInfo = measureBlockPeak92(mixL, mixR);
          var rawPeak = pkInfo[0], bodyPeak = pkInfo[1];
          if (rawPeak === 0) return { peak: 0, minGain14: 16384, grTenthsDb: 0 };
          var bodyMul = mode === 1 ? 1040 : (mode === 2 ? 1140 : 1280);
          var maxGrMul = mode === 1 ? 1450 : (mode === 2 ? 1720 : 2050);
          var crestPermil = Math.trunc((rawPeak * 1000) / Math.max(1, bodyPeak));
          var effBodyMul = crestPermil < 1350
            ? (1000 + Math.trunc(((bodyMul - 1000) * Math.max(0, crestPermil - 1050)) / 300))
            : bodyMul;
          var wantGain14 = Math.trunc((Math.trunc((targetPeak * effBodyMul) / 1000) * 16384) / bodyPeak);
          var capGain14 = Math.trunc((Math.trunc((targetPeak * maxGrMul) / 1000) * 16384) / rawPeak);
          var floorGain14 = Math.max(1, Math.trunc((targetPeak * 16384) / rawPeak));
          var preGain14 = Math.min(262144, Math.max(floorGain14, Math.min(wantGain14, capGain14)));
          var HOLD_SAMPLES = 680; // Bridges down to 35 Hz sub-bass half-cycles without inter-cycle harmonic buzz
          var LOOK = 256;         // 32x16 block-slope lookahead guarantees gain14 <= oldReq on imminent bass crests before taller spikes
          var dlyL = new Int32Array(512);
          var dlyR = new Int32Array(512);
          var ringReq = new Int32Array(512);
          var bMin = new Int32Array(32);
          for (var k = 0; k < 512; k++) ringReq[k] = 16384;
          for (var b = 0; b < 32; b++) bMin[b] = 16384;
          var gain14 = 16384;
          var holdLeft = 0;
          var minGainSeen = 16384;
          var outPeak = 0;
          var totalSteps = n + LOOK;
          for (var t = 0; t < totalSteps; t++) {
            var xL = 0, xR = 0, req14 = 16384;
            if (t < n) {
              xL = Math.trunc((mixL[t] * preGain14) / 16384);
              xR = Math.trunc((mixR[t] * preGain14) / 16384);
              var mag = Math.max(Math.abs(xL), Math.abs(xR));
              req14 = mag > targetPeak ? Math.max(256, Math.trunc((targetPeak * 16384) / mag)) : 16384;
            }
            var wIdx = t & 511;
            dlyL[wIdx] = xL;
            dlyR[wIdx] = xR;
            ringReq[wIdx] = req14;
            var bIn = (t >>> 4) & 31;
            if ((t & 15) === 0 || req14 < bMin[bIn]) bMin[bIn] = req14;

            var outIdx = t - LOOK;
            var s0 = outIdx > 0 ? outIdx : 0;
            var frontEnd = Math.min(t, s0 | 15);
            var winMin14 = 16384;
            var maxStepDn = 0;

            for (var f = s0; f <= frontEnd; f++) {
              var rf = ringReq[f & 511];
              if (rf < winMin14) winMin14 = rf;
              if (rf < gain14) {
                var remF = Math.max(1, f - outIdx + 1);
                var stF = Math.trunc((gain14 - rf + remF - 1) / remF);
                if (stF > maxStepDn) maxStepDn = stF;
              }
            }
            for (var blk = frontEnd + 1; blk <= t; blk += 16) {
              var rb = bMin[(blk >>> 4) & 31];
              if (rb < winMin14) winMin14 = rb;
              if (rb < gain14) {
                var remB = Math.max(1, blk - outIdx + 1);
                var stB = Math.trunc((gain14 - rb + remB - 1) / remB);
                if (stB > maxStepDn) maxStepDn = stB;
              }
            }

            if (maxStepDn > 0) {
              gain14 = Math.max(winMin14, gain14 - maxStepDn);
              holdLeft = HOLD_SAMPLES;
            } else if (winMin14 <= gain14 + 32 && gain14 < 16384) {
              holdLeft = HOLD_SAMPLES;
            } else if (holdLeft > 0) {
              holdLeft--;
            } else if (gain14 < 16384) {
              var relShift = mode === 3 ? 11 : 12;
              var stepUp = Math.max(1, (16384 - gain14) >> relShift);
              gain14 = Math.min(winMin14, Math.min(16384, gain14 + stepUp));
            }

            if (outIdx >= 0) {
              var rIdx = outIdx & 511;
              var oldReq = ringReq[rIdx];
              var eff14 = gain14 <= oldReq ? gain14 : oldReq;
              if (eff14 < minGainSeen) minGainSeen = eff14;
              var yL = Math.max(-targetPeak, Math.min(targetPeak, Math.trunc((dlyL[rIdx] * eff14) / 16384)));
              var yR = Math.max(-targetPeak, Math.min(targetPeak, Math.trunc((dlyR[rIdx] * eff14) / 16384)));
              mixL[outIdx] = yL;
              mixR[outIdx] = yR;
              var ym = Math.max(Math.abs(yL), Math.abs(yR));
              if (ym > outPeak) outPeak = ym;
            }
          }
          return { peak: cleanZero(outPeak), minGain14: cleanZero(minGainSeen), grTenthsDb: gain14ToGrTenthsDb(minGainSeen) };
        }

        // Pure-FIR 4-Prime Early-Reflection Studio Room ([1153, 1399, 1697, 1993] = 24..41 ms @ 48 kHz)
        // Uses an 8 KB (2048-slot) dry circular ring (0 IIR comb ringing) + ~220 Hz sub-cut (0% kick/SVT-bass mud)!
        function processRoomStereoInt24(bufL, bufR, wetBpsIn) {
          var wet = Math.max(0, Math.min(4000, Math.trunc(wetBpsIn === undefined ? 1450 : wetBpsIn)));
          var n = bufL ? bufL.length : 0;
          if (wet === 0 || n === 0) return false;
          var ringL = new Int32Array(2048);
          var ringR = new Int32Array(2048);
          var wPtr = 0;
          var hpLpL = 0, hpLpR = 0;
          var dampL = 0, dampR = 0;
          for (var i = 0; i < n; i++) {
            var dL = bufL[i] || 0;
            var dR = bufR[i] || 0;
            hpLpL += Math.trunc(((dL - hpLpL) * 29) / 1024);
            hpLpR += Math.trunc(((dR - hpLpR) * 29) / 1024);
            ringL[wPtr] = dL - hpLpL;
            ringR[wPtr] = dR - hpLpR;
            var t1L = ringL[(wPtr - 1153 + 2048) & 2047];
            var t2R = ringR[(wPtr - 1697 + 2048) & 2047];
            var t3L = ringL[(wPtr - 1993 + 2048) & 2047];
            var t4R = ringR[(wPtr - 1399 + 2048) & 2047];
            var erL = Math.trunc((t1L * 5858 + t2R * 2426 - t3L * 1005 - t4R * 711) / 10000);
            var erR = Math.trunc((t4R * 5858 + t3L * 2426 - t1L * 1005 - t2R * 711) / 10000);
            dampL = Math.trunc((dampL * 680 + erL * 344) / 1024);
            dampR = Math.trunc((dampR * 680 + erR * 344) / 1024);
            bufL[i] = dL + Math.trunc((dampL * wet) / 10000);
            bufR[i] = dR + Math.trunc((dampR * wet) / 10000);
            wPtr = (wPtr + 1) & 2047;
          }
          return true;
        }

        // Harvested Commercial Rock Console 5-Zone Contour EQ + 2-Inch Studer Tape Flux & Head-Gap Glue (CLASS-26):
        //   - Preserves centered Sub (<180 Hz) punch at 1.00x (~4250 bps)
        //   - Scoops boxy Low-Mid mud (180..740 Hz) to 680/1024 (-3.5 dB -> ~2610 bps commercial rock target)
        //   - Lifts Upper-Mid Guitar/Snare bite (740..3100 Hz) to 1310/1024 (+2.1 dB -> ~1950 bps)
        //   - Lifts Band-Limited Condenser/B20 Air (3100..9500 Hz) to 1620/1024 (+4.0 dB -> ~1200 bps)
        //   - Attenuates >9500 Hz Ultrasonic Nyquist steps (460/1024 + 760/1024 playback head pole) & smooths tape flux over 16..256 samples.
        function processStudioConsoleEqAndTapeInt24(mixL, mixR, consoleModeIn) {
          var mode = Math.max(0, Math.min(3, Math.trunc(consoleModeIn === undefined ? 0 : consoleModeIn)));
          var n = mixL ? mixL.length : 0;
          if (mode === 0 || n === 0) return false;
          var pkInfo = measureBlockPeak92(mixL, mixR);
          if (pkInfo[0] === 0) return false;
          var lowMidW = mode === 1 ? 780 : (mode === 2 ? 680 : 640);
          var upMidW  = mode === 1 ? 1190 : (mode === 2 ? 1310 : 1360);
          var airW    = mode === 1 ? 1380 : (mode === 2 ? 1620 : 1720);
          var ultraW  = mode === 1 ? 620 : 460;
          var lp1L = 0, lp2L = 0, lp3L = 0, lp4L = 0, prevTpL = 0, dcLpL = 0;
          var lp1R = 0, lp2R = 0, lp3R = 0, lp4R = 0, prevTpR = 0, dcLpR = 0;
          var bodyRef = Math.max(250000, pkInfo[1]);
          var tapeKnee = Math.max(600000, Math.trunc((bodyRef * (mode === 1 ? 2200 : (mode === 2 ? 1650 : 1350))) / 1000));
          var tapeNumScale = tapeKnee + Math.trunc((bodyRef * 940) / 1000);
          var tapeEnv = 0;
          for (var i = 0; i < n; i++) {
            var xL = mixL[i] || 0;
            var xR = mixR[i] || 0;
            lp1L += Math.trunc(((xL - lp1L) * 24) / 1024);
            lp2L += Math.trunc(((xL - lp2L) * 96) / 1024);
            lp3L += Math.trunc(((xL - lp3L) * 365) / 1024);
            lp4L += Math.trunc(((xL - lp4L) * 680) / 1024);
            lp1R += Math.trunc(((xR - lp1R) * 24) / 1024);
            lp2R += Math.trunc(((xR - lp2R) * 96) / 1024);
            lp3R += Math.trunc(((xR - lp3R) * 365) / 1024);
            lp4R += Math.trunc(((xR - lp4R) * 680) / 1024);
            var lmL = lp2L - lp1L, umL = lp3L - lp2L, arL = lp4L - lp3L, usL = xL - lp4L;
            var lmR = lp2R - lp1R, umR = lp3R - lp2R, arR = lp4R - lp3R, usR = xR - lp4R;
            var eqL = lp1L + Math.trunc((lmL * lowMidW + umL * upMidW + arL * airW + usL * ultraW) / 1024);
            var eqR = lp1R + Math.trunc((lmR * lowMidW + umR * upMidW + arR * airW + usR * ultraW) / 1024);
            var magEq = Math.max(Math.abs(eqL), Math.abs(eqR));
            if (magEq > tapeEnv) {
              tapeEnv += Math.max(1, Math.trunc((magEq - tapeEnv) / 16));
            } else if (tapeEnv > 0) {
              tapeEnv -= Math.max(1, Math.trunc(tapeEnv / 256));
              if (tapeEnv < 0) tapeEnv = 0;
            }
            var tapeGain14 = Math.min(26624, Math.max(2048, Math.trunc((tapeNumScale * 16384) / (tapeKnee + tapeEnv))));
            var tpL = Math.trunc((eqL * tapeGain14) / 16384);
            var tpR = Math.trunc((eqR * tapeGain14) / 16384);
            // Exact 2-inch playback head-gap z = -1 Nyquist null + 7.5 Hz transformer-coupled AC output DC blocker
            var hdOutL = Math.trunc((tpL + prevTpL) / 2);
            var hdOutR = Math.trunc((tpR + prevTpR) / 2);
            prevTpL = tpL;
            prevTpR = tpR;
            dcLpL += Math.trunc((hdOutL - dcLpL) / 1024);
            dcLpR += Math.trunc((hdOutR - dcLpR) / 1024);
            mixL[i] = hdOutL - dcLpL;
            mixR[i] = hdOutR - dcLpR;
          }
          return true;
        }

        // Zero-Float SSL G-Bus VCA Master Glue Compressor (>135 Hz Sidechain HPF, 18 ms Attack / 112 ms Release)
        // Lets drum transients crack through uncompressed while gluing Lead Guitar, Power-Chord Wall, Bass & Snare into one pocket!
        function processBusCompressorStereoInt24(mixL, mixR, compModeIn) {
          var mode = Math.max(0, Math.min(3, Math.trunc(compModeIn === undefined ? 0 : compModeIn)));
          var n = mixL ? mixL.length : 0;
          if (mode === 0 || n === 0) return { minGain14: 16384, grTenthsDb: 0 };
          var pkInfo = measureBlockPeak92(mixL, mixR);
          var rawPeak = pkInfo[0], bodyPeak = pkInfo[1];
          if (rawPeak === 0) return { minGain14: 16384, grTenthsDb: 0 };
          var slopePermil  = mode === 1 ? 500  : (mode === 2 ? 750  : 833);
          var threshPermil = mode === 1 ? 450  : (mode === 2 ? 380  : 310);
          var atkDiv       = mode === 1 ? 1024 : (mode === 2 ? 864  : 576);
          var relDiv       = mode === 1 ? 6144 : (mode === 2 ? 5376 : 3840);
          var makeupPermil = mode === 1 ? 1080 : (mode === 2 ? 1140 : 1200);
          var thresh = Math.max(120000, Math.trunc((bodyPeak * threshPermil) / 1000));
          var scLpL = 0, scLpR = 0, envDet = 0, gain14 = 16384, minGainSeen = 16384;
          for (var i = 0; i < n; i++) {
            var inL = mixL[i] || 0;
            var inR = mixR[i] || 0;
            scLpL += Math.trunc(((inL - scLpL) * 18) / 1024);
            scLpR += Math.trunc(((inR - scLpR) * 18) / 1024);
            var det = Math.max(Math.abs(inL - scLpL), Math.abs(inR - scLpR));
            if (det > envDet) {
              envDet += Math.max(1, Math.trunc((det - envDet) / atkDiv));
            } else if (envDet > 0) {
              envDet -= Math.max(1, Math.trunc(envDet / relDiv));
              if (envDet < 0) envDet = 0;
            }
            var wantGain14 = 16384;
            if (envDet > thresh) {
              var over = envDet - thresh;
              var targetOut = thresh + Math.trunc((over * (1000 - slopePermil)) / 1000);
              wantGain14 = Math.max(5400, Math.min(16384, Math.trunc((targetOut * 16384) / envDet)));
            }
            if (wantGain14 !== gain14) {
              var dG = wantGain14 - gain14;
              var stepG = Math.trunc(dG / 64);
              if (stepG === 0) stepG = dG > 0 ? 1 : -1;
              gain14 += stepG;
            }
            if (gain14 < minGainSeen) minGainSeen = gain14;
            var effGain14 = Math.trunc((gain14 * makeupPermil) / 1000);
            mixL[i] = Math.trunc((inL * effGain14) / 16384);
            mixR[i] = Math.trunc((inR * effGain14) / 16384);
          }
          return { minGain14: cleanZero(minGainSeen), grTenthsDb: gain14ToGrTenthsDb(minGainSeen) };
        }

        function applyInsertChainInt24(pcmL, pcmR, fxCodeIn, pulseSamplesIn, gainBpsIn, optPhaserMode, optCompMode) {
          var cfg = decodeFx12(fxCodeIn || 8869);
          var phMode = Math.max(0, Math.min(3, Math.trunc(optPhaserMode || 0)));
          var outL = pcmL, outR = pcmR;
          if (cfg.delaySubdiv > 0) {
            var extraS = Math.min(48000, Math.max(12000, Math.trunc((pulseSamplesIn || 11000) * 2)));
            outL = new Int32Array(pcmL.length + extraS);
            outR = new Int32Array(pcmR.length + extraS);
            outL.set(pcmL, 0);
            outR.set(pcmR, 0);
          }
          if (phMode > 0) processPhaserStereoInt24(outL, outR, phMode);
          if (cfg.chorusMode > 0) processChorusStereoInt24(outL, outR, cfg.chorusMode);
          if (cfg.delaySubdiv > 0) processDelayStereoInt24(outL, outR, cfg.delaySubdiv, cfg.delayMix, pulseSamplesIn || 11000);
          if (cfg.limiterMode > 0) processRoomStereoInt24(outL, outR, 1200);
          if (optCompMode && optCompMode > 0) processBusCompressorStereoInt24(outL, outR, optCompMode);
          var lim = limitMasterBusInt24(outL, outR, gainBpsIn || 7800, cfg.limiterMode);
          return { pcmL: outL, pcmR: outR, peak: lim.peak, grTenthsDb: lim.grTenthsDb };
        }

        // Stateful Live Console Micro-Slab Bus State & Stepper (Item 3.4: 2400/4800-sample slabs with 0 boundary clicks, 256-Sample 32x16 lookahead & Q14 gain ramps!)
        function createLiveBusState(optRefBodyPeak) {
          var limReq = new Int32Array(512);
          var limBMin = new Int32Array(32);
          for (var k = 0; k < 512; k++) limReq[k] = 16384;
          for (var b = 0; b < 32; b++) limBMin[b] = 16384;
          return {
            refBodyPeak: Math.max(400000, Math.trunc(optRefBodyPeak || 2600000)),
            roomRingL: new Int32Array(2048),
            roomRingR: new Int32Array(2048),
            roomPtr: 0,
            roomHpLpL: 0, roomHpLpR: 0,
            roomDampL: 0, roomDampR: 0,
            prevRoomWet: -1,
            lp1L: 0, lp2L: 0, lp3L: 0, lp4L: 0, prevTpL: 0, dcLpL: 0,
            lp1R: 0, lp2R: 0, lp3R: 0, lp4R: 0, prevTpR: 0, dcLpR: 0,
            tapeEnv: 0,
            scLpL: 0, scLpR: 0, envDet: 0, compGain14: 16384,
            limDlyL: new Int32Array(512),
            limDlyR: new Int32Array(512),
            limReq: limReq,
            limBMin: limBMin,
            limStep: 0,
            limGain14: 16384,
            limHold: 0,
            stemGain14: new Int32Array([16384, 16384, 16384, 16384, 16384, 16384, 16384, 16384])
          };
        }

        // Steps a pre-room stereo slab + post-room bass slab through stateful Room -> Console EQ & Tape -> SSL Bus Glue -> 256-Sample 32x16 Block-Slope Lookahead Ceiling
        function stepBusSlabInt24(busSt, preRoomL, preRoomR, bassSlabL, bassSlabR, liveOpts) {
          var st = busSt || createLiveBusState();
          var n = preRoomL ? preRoomL.length : 0;
          var outL = new Int32Array(n);
          var outR = new Int32Array(n);
          if (n === 0) return { pcmL: outL, pcmR: outR, peak: 0, grTenthsDb: 0 };
          var o = liveOpts || {};
          var targRoomWet = Math.max(0, Math.min(4000, Math.trunc(o.roomWetBps === undefined ? 1450 : o.roomWetBps)));
          var prevRoomWet = st.prevRoomWet < 0 ? targRoomWet : st.prevRoomWet;
          st.prevRoomWet = targRoomWet;
          var mode = Math.max(0, Math.min(3, Math.trunc(o.busCompMode === undefined ? 2 : o.busCompMode)));
          var limMode = Math.max(0, Math.min(3, Math.trunc(o.limiterMode === undefined ? 2 : o.limiterMode)));
          var gBps = Math.max(1000, Math.min(9800, Math.trunc(o.gainBps || 7800)));
          var targetPeak = Math.trunc((INT24_MAX * gBps) / 10000);
          var bodyRef = st.refBodyPeak;
          var lowMidW = mode === 1 ? 780 : (mode === 2 ? 680 : 640);
          var upMidW  = mode === 1 ? 1190 : (mode === 2 ? 1310 : 1360);
          var airW    = mode === 1 ? 1380 : (mode === 2 ? 1620 : 1720);
          var ultraW  = mode === 1 ? 620 : 460;
          var tapeKnee = Math.max(600000, Math.trunc((bodyRef * (mode === 1 ? 2200 : (mode === 2 ? 1650 : 1350))) / 1000));
          var tapeNumScale = tapeKnee + Math.trunc((bodyRef * 940) / 1000);
          var slopePermil  = mode === 1 ? 500  : (mode === 2 ? 750  : 833);
          var threshPermil = mode === 1 ? 450  : (mode === 2 ? 380  : 310);
          var atkDiv       = mode === 1 ? 1024 : (mode === 2 ? 864  : 576);
          var relDiv       = mode === 1 ? 6144 : (mode === 2 ? 5376 : 3840);
          var makeupPermil = mode === 1 ? 1080 : (mode === 2 ? 1140 : 1200);
          var thresh = Math.max(120000, Math.trunc((bodyRef * threshPermil) / 1000));
          var rampLen = Math.min(n, 384);
          var minComp14 = 16384;
          var minLim14 = 16384;
          var outPeak = 0;

          for (var i = 0; i < n; i++) {
            var dL = preRoomL[i] || 0;
            var dR = (preRoomR && preRoomR.length === n) ? (preRoomR[i] || 0) : dL;
            var curWet = (i < rampLen && prevRoomWet !== targRoomWet)
              ? (prevRoomWet + Math.trunc(((targRoomWet - prevRoomWet) * i) / rampLen))
              : targRoomWet;
            // 1. Stateful 2048-slot Studio Room FIR
            st.roomHpLpL += Math.trunc(((dL - st.roomHpLpL) * 29) / 1024);
            st.roomHpLpR += Math.trunc(((dR - st.roomHpLpR) * 29) / 1024);
            var wPtr = st.roomPtr;
            st.roomRingL[wPtr] = dL - st.roomHpLpL;
            st.roomRingR[wPtr] = dR - st.roomHpLpR;
            var t1L = st.roomRingL[(wPtr - 1153 + 2048) & 2047];
            var t2R = st.roomRingR[(wPtr - 1697 + 2048) & 2047];
            var t3L = st.roomRingL[(wPtr - 1993 + 2048) & 2047];
            var t4R = st.roomRingR[(wPtr - 1399 + 2048) & 2047];
            var erL = Math.trunc((t1L * 5858 + t2R * 2426 - t3L * 1005 - t4R * 711) / 10000);
            var erR = Math.trunc((t4R * 5858 + t3L * 2426 - t1L * 1005 - t2R * 711) / 10000);
            st.roomDampL = Math.trunc((st.roomDampL * 680 + erL * 344) / 1024);
            st.roomDampR = Math.trunc((st.roomDampR * 680 + erR * 344) / 1024);
            st.roomPtr = (wPtr + 1) & 2047;
            var xL = dL + (curWet > 0 ? Math.trunc((st.roomDampL * curWet) / 10000) : 0) + (bassSlabL ? (bassSlabL[i] || 0) : 0);
            var xR = dR + (curWet > 0 ? Math.trunc((st.roomDampR * curWet) / 10000) : 0) + (bassSlabR ? (bassSlabR[i] || 0) : 0);

            // 2. Stateful 5-Zone Console EQ + 2-Inch Tape Head-Gap + SSL G-Bus VCA Glue
            if (mode > 0) {
              st.lp1L += Math.trunc(((xL - st.lp1L) * 24) / 1024);
              st.lp2L += Math.trunc(((xL - st.lp2L) * 96) / 1024);
              st.lp3L += Math.trunc(((xL - st.lp3L) * 365) / 1024);
              st.lp4L += Math.trunc(((xL - st.lp4L) * 680) / 1024);
              st.lp1R += Math.trunc(((xR - st.lp1R) * 24) / 1024);
              st.lp2R += Math.trunc(((xR - st.lp2R) * 96) / 1024);
              st.lp3R += Math.trunc(((xR - st.lp3R) * 365) / 1024);
              st.lp4R += Math.trunc(((xR - st.lp4R) * 680) / 1024);
              var eqL = st.lp1L + Math.trunc(((st.lp2L - st.lp1L) * lowMidW + (st.lp3L - st.lp2L) * upMidW + (st.lp4L - st.lp3L) * airW + (xL - st.lp4L) * ultraW) / 1024);
              var eqR = st.lp1R + Math.trunc(((st.lp2R - st.lp1R) * lowMidW + (st.lp3R - st.lp2R) * upMidW + (st.lp4R - st.lp3R) * airW + (xR - st.lp4R) * ultraW) / 1024);
              var magEq = Math.max(Math.abs(eqL), Math.abs(eqR));
              if (magEq > st.tapeEnv) st.tapeEnv += Math.max(1, Math.trunc((magEq - st.tapeEnv) / 16));
              else if (st.tapeEnv > 0) st.tapeEnv = Math.max(0, st.tapeEnv - Math.max(1, Math.trunc(st.tapeEnv / 256)));
              var tapeGain14 = Math.min(26624, Math.max(2048, Math.trunc((tapeNumScale * 16384) / (tapeKnee + st.tapeEnv))));
              var tpL = Math.trunc((eqL * tapeGain14) / 16384);
              var tpR = Math.trunc((eqR * tapeGain14) / 16384);
              var hdOutL = Math.trunc((tpL + st.prevTpL) / 2);
              var hdOutR = Math.trunc((tpR + st.prevTpR) / 2);
              st.prevTpL = tpL; st.prevTpR = tpR;
              st.dcLpL += Math.trunc((hdOutL - st.dcLpL) / 1024);
              st.dcLpR += Math.trunc((hdOutR - st.dcLpR) / 1024);
              xL = hdOutL - st.dcLpL;
              xR = hdOutR - st.dcLpR;

              st.scLpL += Math.trunc(((xL - st.scLpL) * 18) / 1024);
              st.scLpR += Math.trunc(((xR - st.scLpR) * 18) / 1024);
              var det = Math.max(Math.abs(xL - st.scLpL), Math.abs(xR - st.scLpR));
              if (det > st.envDet) st.envDet += Math.max(1, Math.trunc((det - st.envDet) / atkDiv));
              else if (st.envDet > 0) st.envDet = Math.max(0, st.envDet - Math.max(1, Math.trunc(st.envDet / relDiv)));
              var wantComp14 = 16384;
              if (st.envDet > thresh) {
                var over = st.envDet - thresh;
                var targetOut = thresh + Math.trunc((over * (1000 - slopePermil)) / 1000);
                wantComp14 = Math.max(5400, Math.min(16384, Math.trunc((targetOut * 16384) / st.envDet)));
              }
              if (wantComp14 !== st.compGain14) {
                var dG = wantComp14 - st.compGain14;
                var stepG = Math.trunc(dG / 64);
                if (stepG === 0) stepG = dG > 0 ? 1 : -1;
                st.compGain14 += stepG;
              }
              if (st.compGain14 < minComp14) minComp14 = st.compGain14;
              var effComp14 = Math.trunc((st.compGain14 * makeupPermil) / 1000);
              xL = Math.trunc((xL * effComp14) / 16384);
              xR = Math.trunc((xR * effComp14) / 16384);
            }

            // 3. Stateful 256-Sample (32x16 Block-Slope, CLASS-04) Lookahead Brickwall Safety Ceiling (0 inter-slab discontinuity!)
            if (limMode === 0) {
              var y0L = Math.max(-INT24_MAX, Math.min(INT24_MAX, xL));
              var y0R = Math.max(-INT24_MAX, Math.min(INT24_MAX, xR));
              outL[i] = y0L; outR[i] = y0R;
              var m0 = Math.max(Math.abs(y0L), Math.abs(y0R));
              if (m0 > outPeak) outPeak = m0;
            } else {
              var tStep = st.limStep;
              var magL = Math.max(Math.abs(xL), Math.abs(xR));
              var req14 = magL > targetPeak ? Math.max(256, Math.trunc((targetPeak * 16384) / magL)) : 16384;
              var wIdx = tStep & 511;
              var outIdx = tStep - 256;
              var rIdx = outIdx & 511;
              var outSmpL = outIdx >= 0 ? st.limDlyL[rIdx] : 0;
              var outSmpR = outIdx >= 0 ? st.limDlyR[rIdx] : 0;
              var oldReq = outIdx >= 0 ? st.limReq[rIdx] : 16384;
              st.limDlyL[wIdx] = xL;
              st.limDlyR[wIdx] = xR;
              st.limReq[wIdx] = req14;
              var bIn = (tStep >>> 4) & 31;
              if ((tStep & 15) === 0 || req14 < st.limBMin[bIn]) st.limBMin[bIn] = req14;
              st.limStep = tStep + 1;

              var s0 = outIdx > 0 ? outIdx : 0;
              var frontEnd = Math.min(tStep, s0 | 15);
              var winMin14 = 16384;
              var maxStepDn = 0;
              for (var f = s0; f <= frontEnd; f++) {
                var rf = st.limReq[f & 511];
                if (rf < winMin14) winMin14 = rf;
                if (rf < st.limGain14) {
                  var remF = Math.max(1, f - outIdx + 1);
                  var stF = Math.trunc((st.limGain14 - rf + remF - 1) / remF);
                  if (stF > maxStepDn) maxStepDn = stF;
                }
              }
              for (var blk = frontEnd + 1; blk <= tStep; blk += 16) {
                var rb = st.limBMin[(blk >>> 4) & 31];
                if (rb < winMin14) winMin14 = rb;
                if (rb < st.limGain14) {
                  var remB = Math.max(1, blk - outIdx + 1);
                  var stB = Math.trunc((st.limGain14 - rb + remB - 1) / remB);
                  if (stB > maxStepDn) maxStepDn = stB;
                }
              }
              if (maxStepDn > 0) {
                st.limGain14 = Math.max(winMin14, st.limGain14 - maxStepDn);
                st.limHold = 680;
              } else if (winMin14 <= st.limGain14 + 32 && st.limGain14 < 16384) {
                st.limHold = 680;
              } else if (st.limHold > 0) {
                st.limHold--;
              } else if (st.limGain14 < 16384) {
                var stepUpL = Math.max(1, (16384 - st.limGain14) >> 11);
                st.limGain14 = Math.min(winMin14, Math.min(16384, st.limGain14 + stepUpL));
              }
              if (outIdx >= 0) {
                var effLim14 = st.limGain14 <= oldReq ? st.limGain14 : oldReq;
                if (effLim14 < minLim14) minLim14 = effLim14;
                var yL = Math.max(-targetPeak, Math.min(targetPeak, Math.trunc((outSmpL * effLim14) / 16384)));
                var yR = Math.max(-targetPeak, Math.min(targetPeak, Math.trunc((outSmpR * effLim14) / 16384)));
                outL[i] = yL;
                outR[i] = yR;
                var ym = Math.max(Math.abs(yL), Math.abs(yR));
                if (ym > outPeak) outPeak = ym;
              }
            }
          }
          var totGr = Math.min(120, gain14ToGrTenthsDb(minComp14) + gain14ToGrTenthsDb(minLim14));
          return { pcmL: outL, pcmR: outR, peak: cleanZero(outPeak), grTenthsDb: cleanZero(totGr) };
        }

        function getPresetById(id) {
          for (var i = 0; i < FX_PRESETS_6.length; i++) {
            if (FX_PRESETS_6[i].id === id) return FX_PRESETS_6[i];
          }
          return FX_PRESETS_6[0];
        }

        return {
          encode: encodeFx12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeFx12(codeOrHex);
          },
          ops: {
            FX_PRESETS_6: FX_PRESETS_6,
            FX_DELAY_RATIOS_8: FX_DELAY_RATIOS_8,
            getPresetById: getPresetById,
            encodeFx12: encodeFx12,
            decodeFx12: decodeFx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            isConsonantIntervalTenths: isConsonantIntervalTenths,
            buildDelayHarmonicMap: buildDelayHarmonicMap,
            processPhaserStereoInt24: processPhaserStereoInt24,
            processChorusStereoInt24: processChorusStereoInt24,
            processDelayStereoInt24: processDelayStereoInt24,
            processRoomStereoInt24: processRoomStereoInt24,
            processStudioConsoleEqAndTapeInt24: processStudioConsoleEqAndTapeInt24,
            processBusCompressorStereoInt24: processBusCompressorStereoInt24,
            limitMasterBusInt24: limitMasterBusInt24,
            applyInsertChainInt24: applyInsertChainInt24,
            createLiveBusState: createLiveBusState,
            stepBusSlabInt24: stepBusSlabInt24
          },
          verify: function () {
            var count = 0;
            for (var ch = 0; ch < 4; ch++) {
              for (var ds = 0; ds < 8; ds++) {
                for (var dm = 0; dm < 4; dm++) {
                  for (var lm = 0; lm < 4; lm++) {
                    for (var rt = 0; rt < 4; rt++) {
                      var c = encodeFx12({ chorusMode: ch, delaySubdiv: ds, delayMix: dm, limiterMode: lm, routing: rt });
                      var d = decodeFx12(c);
                      if (d.chorusMode !== ch || d.delaySubdiv !== ds || d.delayMix !== dm || d.limiterMode !== lm || d.routing !== rt) return false;
                      count++;
                    }
                  }
                }
              }
            }
            if (count !== 2048) return false;
            var fxHex = packPatchHex(FX_PRESETS_6[0]);
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) raw[bi] = parseInt(fxHex.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw);
              mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var bad = "FX1";
              for (var h = 0; h < 4; h++) bad += mut[h].toString(16).toUpperCase().padStart(2, "0");
              var healed = unpackAndHealPatchHex(bad);
              if (healed.healedBit !== bit || healed.hex !== fxHex) return false;
            }
            var zL = new Int32Array(256), zR = new Int32Array(256);
            processPhaserStereoInt24(zL, zR, 2);
            processChorusStereoInt24(zL, zR, 2);
            processDelayStereoInt24(zL, zR, 5, 2, 1200);
            processRoomStereoInt24(zL, zR, 1450);
            if (processStudioConsoleEqAndTapeInt24(zL, zR, 2) !== false) return false;
            var zComp = processBusCompressorStereoInt24(zL, zR, 2);
            if (zComp.minGain14 !== 16384 || zComp.grTenthsDb !== 0) return false;
            var zLim = limitMasterBusInt24(zL, zR, 7800, 2);
            if (zLim.peak !== 0) return false;
            for (var zi = 0; zi < 256; zi++) { if (zL[zi] !== 0 || zR[zi] !== 0) return false; }
            // CLASS-26 Guard: Band-limited condenser air + 2-inch tape head-gap & flux follower prevents >6.2M single-sample Nyquist steps
            var nyqL = new Int32Array(2048), nyqR = new Int32Array(2048);
            for (var ni = 0; ni < 2048; ni++) {
              var bodySig = (sin16384((ni * 68) & 16383) * 1800) + (sin16384((ni * 410) & 16383) * 1200);
              var nyqBurst = (ni >= 512 && ni < 640) ? (((ni & 1) === 0 ? 1 : -1) * 5800000) : 0;
              nyqL[ni] = bodySig + nyqBurst;
              nyqR[ni] = bodySig - nyqBurst;
            }
            processStudioConsoleEqAndTapeInt24(nyqL, nyqR, 2);
            limitMasterBusInt24(nyqL, nyqR, 7800, 2);
            var maxConStep = 0;
            var maxNyqInterior = 0;
            for (var ns = 1; ns < 2048; ns++) {
              var dCon = Math.max(Math.abs(nyqL[ns] - nyqL[ns - 1]), Math.abs(nyqR[ns] - nyqR[ns - 1]));
              if (dCon > maxConStep) maxConStep = dCon;
              if (ns >= 518 && ns < 634 && dCon > maxNyqInterior) maxNyqInterior = dCon;
            }
            if (maxConStep > 6600000 || maxNyqInterior > 2200000) return false;
            var phTestL = new Int32Array(2048), phTestR = new Int32Array(2048);
            for (var phi = 0; phi < 2048; phi++) {
              var phIn = (sin16384((phi * 210) & 16383) + sin16384((phi * 630) & 16383)) * 1800;
              phTestL[phi] = phIn; phTestR[phi] = phIn;
            }
            processPhaserStereoInt24(phTestL, phTestR, 2);
            var phDiff = 0, phPeak = 0;
            for (var phk = 0; phk < 2048; phk++) {
              phDiff += Math.abs(phTestL[phk] - phTestR[phk]);
              var phMag = Math.max(Math.abs(phTestL[phk]), Math.abs(phTestR[phk]));
              if (phMag > phPeak) phPeak = phMag;
            }
            if (phDiff <= 0 || phPeak <= 1000000 || phPeak >= INT24_MAX) return false;
            var rmL = new Int32Array(2200), rmR = new Int32Array(2200);
            rmL[10] = 4000000;
            processRoomStereoInt24(rmL, rmR, 1500);
            if (rmL[1163] === 0 || rmR[1163] === 0 || rmR[2003] === 0) return false;
            var spL = new Int32Array(4096), spR = new Int32Array(4096);
            for (var si = 0; si < 4096; si++) {
              var wave = sin16384((si * 310) & 16383) * 3200;
              var transient = (si >= 900 && si < 1020) ? (sin16384((si * 710) & 16383) * 11000) : 0;
              spL[si] = wave + transient;
              spR[si] = wave - transient;
            }
            processChorusStereoInt24(spL, spR, 2);
            processDelayStereoInt24(spL, spR, 4, 1, 1200);
            var compChk = processBusCompressorStereoInt24(spL, spR, 2);
            if (compChk.minGain14 >= 16384 || compChk.grTenthsDb <= 0) return false;
            var targetCeil = Math.trunc((INT24_MAX * 7800) / 10000);
            var resLim = limitMasterBusInt24(spL, spR, 7800, 2);
            if (resLim.peak <= 0 || resLim.peak > targetCeil || resLim.minGain14 >= 16384) return false;
            for (var chk = 0; chk < 4096; chk++) {
              if (Math.abs(spL[chk]) > targetCeil || Math.abs(spR[chk]) > targetCeil) return false;
            }
            // Two-Peak Anti-Clipping Test: 73 Hz sub-bass at 135% targetCeil (crest at s2=1479) + 210% spike +180 samples later (s2=1659)
            var buf2L = new Int32Array(4096);
            var buf2R = new Int32Array(4096);
            var subAmp = Math.trunc((targetCeil * 135) / 100);
            var spikeAmp = Math.trunc((targetCeil * 210) / 100);
            for (var s2 = 0; s2 < 4096; s2++) {
              var ph73 = Math.trunc((s2 * 73 * 16384) / SAMPLE_RATE) & 16383;
              var v73 = Math.trunc((sin16384(ph73) * subAmp) / 1024);
              if (s2 === 1659) v73 = spikeAmp;
              buf2L[s2] = v73;
              buf2R[s2] = v73;
            }
            var res2 = limitMasterBusInt24(buf2L, buf2R, 7800, 2);
            if (res2.peak <= 0 || res2.peak > targetCeil || res2.minGain14 >= 16384) return false;
            var pinnedRun = 0, maxPinnedRun = 0;
            for (var c2 = 0; c2 < 4096; c2++) {
              if (Math.abs(buf2L[c2]) > targetCeil || Math.abs(buf2R[c2]) > targetCeil) return false;
              if (Math.abs(buf2L[c2]) === targetCeil) {
                pinnedRun++;
                if (pinnedRun > maxPinnedRun) maxPinnedRun = pinnedRun;
              } else {
                pinnedRun = 0;
              }
            }
            if (maxPinnedRun > 2) return false;
            // Item 3.4 Live Stateful Micro-Slab Parity Check: two 2400-sample slabs === one 4800-sample pass bit-for-bit (0-LSB seam diff!)
            var slFullL = new Int32Array(4800), slFullR = new Int32Array(4800);
            var slBasFullL = new Int32Array(4800), slBasFullR = new Int32Array(4800);
            for (var msI = 0; msI < 4800; msI++) {
              slFullL[msI] = sin16384((msI * 230) & 16383) * 1700;
              slFullR[msI] = sin16384((msI * 340) & 16383) * 1650;
              slBasFullL[msI] = sin16384((msI * 54) & 16383) * 1400;
              slBasFullR[msI] = slBasFullL[msI];
            }
            var liveOptsChk = { roomWetBps: 1450, busCompMode: 2, limiterMode: 2, gainBps: 7800 };
            var bsOne = createLiveBusState(2400000);
            var onePass = stepBusSlabInt24(bsOne, slFullL, slFullR, slBasFullL, slBasFullR, liveOptsChk);
            var bsTwo = createLiveBusState(2400000);
            var pA = stepBusSlabInt24(bsTwo, slFullL.subarray(0, 2400), slFullR.subarray(0, 2400), slBasFullL.subarray(0, 2400), slBasFullR.subarray(0, 2400), liveOptsChk);
            var pB = stepBusSlabInt24(bsTwo, slFullL.subarray(2400, 4800), slFullR.subarray(2400, 4800), slBasFullL.subarray(2400, 4800), slBasFullR.subarray(2400, 4800), liveOptsChk);
            for (var msK = 0; msK < 2400; msK++) {
              if (pA.pcmL[msK] !== onePass.pcmL[msK] || pA.pcmR[msK] !== onePass.pcmR[msK]) return false;
              if (pB.pcmL[msK] !== onePass.pcmL[2400 + msK] || pB.pcmR[msK] !== onePass.pcmR[2400 + msK]) return false;
            }
            // Chord-Boundary Delay Quench Check: echoes across a chord boundary must attenuate relative to unquenched pass
            var q1L = new Int32Array(7200), q1R = new Int32Array(7200);
            var q2L = new Int32Array(7200), q2R = new Int32Array(7200);
            for (var qi = 100; qi < 600; qi++) {
              var qSig = sin16384((qi * 220) & 16383) * 2400;
              q1L[qi] = qSig; q1R[qi] = qSig;
              q2L[qi] = qSig; q2R[qi] = qSig;
            }
            processDelayStereoInt24(q1L, q1R, 3, 2, 1400);
            processDelayStereoInt24(q2L, q2R, 3, 2, 1400, [1600]);
            var tailUnq = 0, tailQuench = 0;
            for (var qt = 2800; qt < 7200; qt++) {
              tailUnq += Math.abs(q1L[qt]) + Math.abs(q1R[qt]);
              tailQuench += Math.abs(q2L[qt]) + Math.abs(q2R[qt]);
            }
            if (tailQuench >= tailUnq || tailQuench === 0) return false;
            // Symbolic Consonance Delay Gate Check: rest bounce must sing, while 16:15 semitone clash & palm-chug lock must cut >92%!
            var cRestL = new Int32Array(4800), cRestR = new Int32Array(4800);
            var cClashL = new Int32Array(4800), cClashR = new Int32Array(4800);
            var cChugL = new Int32Array(4800), cChugR = new Int32Array(4800);
            for (var ci2 = 100; ci2 < 900; ci2++) {
              var sNote1 = sin16384((ci2 * 240) & 16383) * 2600;
              cRestL[ci2] = sNote1; cRestR[ci2] = sNote1;
              cClashL[ci2] = sNote1; cClashR[ci2] = sNote1;
              cChugL[ci2] = sNote1; cChugR[ci2] = sNote1;
            }
            var majChordSpan = [{ startSample: 0, endSample: 4800, chordStage: { rootNum: 1, rootDen: 1, intervals: [[1, 1], [5, 4], [3, 2]] } }];
            // 1) Rest at t=1400..2600 after 5:4 (3863) lead note -> full consonant bounce
            var mapRest = buildDelayHarmonicMap(4800, [{ startSample: 0, endSample: 1024, centsTenths: 3863, chugLock: false }], majChordSpan);
            // 2) Active 4:3 (4980) lead note at t=1280..2800 (1117 tenths = 16:15 semitone clash vs 5:4!) -> cut!
            var mapClash = buildDelayHarmonicMap(4800, [
              { startSample: 0, endSample: 1024, centsTenths: 3863, chugLock: false },
              { startSample: 1280, endSample: 2800, centsTenths: 4980, chugLock: false }
            ], majChordSpan);
            // 3) Palm-mute / power-chord chugLock -> 0 delay feed
            var mapChug = buildDelayHarmonicMap(4800, [{ startSample: 0, endSample: 1024, centsTenths: 3863, chugLock: true }], majChordSpan);
            processDelayStereoInt24(cRestL, cRestR, 3, 2, 1400, null, mapRest);
            processDelayStereoInt24(cClashL, cClashR, 3, 2, 1400, null, mapClash);
            processDelayStereoInt24(cChugL, cChugR, 3, 2, 1400, null, mapChug);
            var eRest = 0, eClash = 0, eChug = 0;
            for (var ct = 1480; ct < 2450; ct++) {
              eRest += Math.abs(cRestL[ct]) + Math.abs(cRestR[ct]);
              eClash += Math.abs(cClashL[ct]) + Math.abs(cClashR[ct]);
              eChug += Math.abs(cChugL[ct]) + Math.abs(cChugR[ct]);
            }
            if (eRest <= 0 || eClash * 12 >= eRest || eChug !== 0) return false;
            // Dominant-7th Echo Consonance Check: all 4 chord members [0, 3863, 7020, 9688] must bounce freely during rests (0 V7 self-muting)
            var dom7Chord = [0, 3863, 7020, 9688];
            for (var d7i = 0; d7i < dom7Chord.length; d7i++) {
              if (evalEchoConsonanceGate10(dom7Chord[d7i], -1, -1, dom7Chord) !== 1024) return false;
            }
            if (evalEchoConsonanceGate10(1117, -1, -1, dom7Chord) !== 0) return false;
            return true;
          }
        };
      }
    }, install_music_lattice);

    // ---- 0C. Brick Registration: dqf.cymbal_cartridge (12-Bit B20 Bronze Physical-Modal Crash & CY1 Self-Healing Patch) ----
    var cymbalCartridgeBrick = DQF.defineBrick({
      id: "dqf.cymbal_cartridge",
      requires: ["dqf.prng_weyl", "dqf.dsp_filter", "dqf.fourier_synth"],
      legacyAlias: "cymbalCartridge",
      doc: {
        summary: "Zero-float 4-branch Hadamard waveguide plate (FDN-4) + Chladni B20 bronze crash cymbal cartridge with time-darkening air absorption & 1-bit self-healing CY1 patch hex.",
        in: "12-bit cymbal code (12288..16383) or { alloyDiameter, bloomSwell, decayIdx, shimmerCut, turbulence, bellEdge }",
        out: "48 kHz signed 24-bit stereo B20 crash PCM { pcmL, pcmR, peak } & 32-bit Chiral16 CY1 patch code",
        patch: {
          prefix: "CY1",
          base: 12288,
          span: 4096,
          fields: [
            ["alloyDiameter", 3],
            ["bloomSwell", 2],
            ["decayIdx", 2],
            ["shimmerCut", 2],
            ["turbulence", 2],
            ["bellEdge", 1]
          ]
        },
        guards: [
          "Use Q20 (1,048,576) accumulators for long >250 ms cymbal envelopes so 2350 ms tails never floor-truncate (CLASS-02).",
          "Keep dry low/mid bow+cup mix <= 760 bps (wash-dominant 10,000-bps unity sum) so pure sines never ring like a pitched gong.",
          "Preserve pcmL[0] === 0, bloom swell (20..50 ms > 0..5 ms), crest >= 4x mean500, tail zero-crossings >= 220, and lateHF < earlyHF."
        ]
      },
      uiSpec: {
        socketKind: "audio_fx_shaper",
        controls: [
          { key: "alloyDiameter", label: "B20 Diameter", bits: 3, min: 0, max: 7, def: 1 },
          { key: "bloomSwell", label: "Plate Bloom", bits: 2, min: 0, max: 3, def: 1 },
          { key: "decayIdx", label: "Bronze Sustain", bits: 2, min: 0, max: 3, def: 1 },
          { key: "shimmerCut", label: "Air Shimmer", bits: 2, min: 0, max: 3, def: 1 },
          { key: "turbulence", label: "FDN-4 Wash", bits: 2, min: 0, max: 3, def: 1 },
          { key: "bellEdge", label: "Bell / Edge", bits: 1, min: 0, max: 1, def: 0 }
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;
        var dspOps = ports["dqf.dsp_filter"].ops;
        var fsOps = ports["dqf.fourier_synth"].ops;

        var ALLOY_SPECS_8 = [
          { id: 0, label: "14in Fast Studio Thin Crash",         pitchScale: 1180, durMs: 980 },
          { id: 1, label: "16in Seattle B20 Medium-Thin Crash",  pitchScale: 1024, durMs: 1380 },
          { id: 2, label: "18in Arena B20 Rock Crash",           pitchScale: 890,  durMs: 1780 },
          { id: 3, label: "20in Dark Hand-Hammered Crash-Ride",  pitchScale: 780,  durMs: 2150 },
          { id: 4, label: "18in Trash China / Swish Pang",       pitchScale: 940,  durMs: 1460 },
          { id: 5, label: "10in Quick B20 Splash",               pitchScale: 1440, durMs: 640 },
          { id: 6, label: "19in Siamese Swell / Orchestra Crash",pitchScale: 830,  durMs: 2350 },
          { id: 7, label: "16in Tight Choked Stack / FX Crash",  pitchScale: 1100, durMs: 520 }
        ];

        var CYMBAL_PRESETS_6 = [
          { id: "seattle_b20_16",   title: "16in Seattle B20 Medium-Thin", alloyDiameter: 1, bloomSwell: 1, decayIdx: 1, shimmerCut: 1, turbulence: 1, bellEdge: 0 },
          { id: "arena_rock_18",    title: "18in Arena B20 Rock Crash",    alloyDiameter: 2, bloomSwell: 1, decayIdx: 2, shimmerCut: 2, turbulence: 2, bellEdge: 1 },
          { id: "dark_hammer_20",   title: "20in Dark Hand-Hammered",      alloyDiameter: 3, bloomSwell: 2, decayIdx: 2, shimmerCut: 0, turbulence: 1, bellEdge: 0 },
          { id: "trash_china_18",   title: "18in Trash China / Pang",      alloyDiameter: 4, bloomSwell: 0, decayIdx: 1, shimmerCut: 3, turbulence: 3, bellEdge: 1 },
          { id: "fast_splash_10",   title: "10in Quick B20 Splash",        alloyDiameter: 5, bloomSwell: 0, decayIdx: 0, shimmerCut: 2, turbulence: 1, bellEdge: 0 },
          { id: "siamese_swell_19", title: "19in Siamese Orchestra Swell", alloyDiameter: 6, bloomSwell: 3, decayIdx: 3, shimmerCut: 1, turbulence: 2, bellEdge: 0 }
        ];

        var BOW_HZ_4 = [193, 283, 419, 571];
        var MID_HZ_4 = [1327, 1879, 2543, 3313];
        var HI_HZ_4  = [3671, 4933, 6577, 8713];
        var FDN_BASE_PRIMES_4 = [157, 241, 367, 509];
        var BLOOM_RISE_TAU_4 = [384, 1056, 2112, 3744];
        var DECAY_PCT_4 = [70, 100, 130, 160];

        function clampInt(v, lo, hi) {
          var n = Math.trunc(v);
          return n < lo ? lo : (n > hi ? hi : n);
        }

        function encodeCymbal12(spec) {
          if (typeof spec === "number" && spec >= 12288 && spec < 16384) {
            return Math.trunc(spec);
          }
          var s = spec || {};
          var alloy   = clampInt(s.alloyDiameter !== undefined ? s.alloyDiameter : 1, 0, 7);
          var bloom   = clampInt(s.bloomSwell !== undefined ? s.bloomSwell : 1, 0, 3);
          var decay   = clampInt(s.decayIdx !== undefined ? s.decayIdx : 1, 0, 3);
          var shimmer = clampInt(s.shimmerCut !== undefined ? s.shimmerCut : 1, 0, 3);
          var turb    = clampInt(s.turbulence !== undefined ? s.turbulence : 1, 0, 3);
          var bell    = clampInt(s.bellEdge !== undefined ? s.bellEdge : 0, 0, 1);
          return 12288 | alloy | (bloom << 3) | (decay << 5) | (shimmer << 7) | (turb << 9) | (bell << 11);
        }

        function decodeCymbal12(code) {
          var w = Math.trunc(code);
          if (w < 12288 || w >= 16384) {
            throw new RangeError("dqf.cymbal_cartridge: invalid 12-bit CY1 code " + code + " (expected 12288..16383).");
          }
          return {
            code: w,
            alloyDiameter: w & 7,
            bloomSwell: (w >>> 3) & 3,
            decayIdx: (w >>> 5) & 3,
            shimmerCut: (w >>> 7) & 3,
            turbulence: (w >>> 9) & 3,
            bellEdge: (w >>> 11) & 1
          };
        }

        function crc16Cy1(b0, b1) {
          var crc = 65535;
          var arr = [b0 & 255, b1 & 255];
          for (var i = 0; i < 2; i++) {
            crc ^= (arr[i] << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 32897) & 65535;
        }

        function packPatchHex(codeOrSpec) {
          var w = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeCymbal12(codeOrSpec);
          decodeCymbal12(w);
          var b0 = (w >>> 8) & 255;
          var b1 = w & 255;
          var tag = crc16Cy1(b0, b1);
          var bytes = [b0, b1, (tag >>> 8) & 255, tag & 255];
          var out = "CY1";
          for (var i = 0; i < 4; i++) out += bytes[i].toString(16).toUpperCase().padStart(2, "0");
          return out;
        }

        function unpackAndHealPatchHex(hexStr) {
          var clean = String(hexStr || "").trim().replace(/^CY1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) throw new Error("dqf.cymbal_cartridge: expected 8 hex digits after CY1.");
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
          function valid(b) {
            var wChk = (b[0] << 8) | b[1];
            if (wChk < 12288 || wChk >= 16384) return false;
            return crc16Cy1(b[0], b[1]) === ((b[2] << 8) | b[3]);
          }
          var healedBit = -1;
          if (!valid(buf)) {
            for (var bit = 0; bit < 32; bit++) {
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              if (valid(buf)) { healedBit = bit; break; }
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            }
            if (healedBit < 0) throw new Error("dqf.cymbal_cartridge: unrecoverable >1-bit CY1 fault.");
          }
          var wOk = (buf[0] << 8) | buf[1];
          var decCy = decodeCymbal12(wOk);
          return { ok: true, valid: 1, healed: healedBit >= 0, code: wOk, spec: decCy, decoded: decCy, healedBit: healedBit, flippedBit: healedBit, hex: packPatchHex(wOk) };
        }

        function getPresetById(id) {
          for (var i = 0; i < CYMBAL_PRESETS_6.length; i++) {
            if (CYMBAL_PRESETS_6[i].id === id) return CYMBAL_PRESETS_6[i];
          }
          return CYMBAL_PRESETS_6[0];
        }

        function deriveAccentCode12(baseCodeIn) {
          var baseW = (typeof baseCodeIn === "number" && baseCodeIn >= 12288 && baseCodeIn < 16384)
            ? Math.trunc(baseCodeIn)
            : encodeCymbal12(CYMBAL_PRESETS_6[0]);
          var d = decodeCymbal12(baseW);
          var nextAlloy = d.alloyDiameter === 1 ? 2 : (d.alloyDiameter === 2 ? 1 : ((d.alloyDiameter + 1) & 7));
          return encodeCymbal12({
            alloyDiameter: nextAlloy,
            bloomSwell: d.bloomSwell,
            decayIdx: Math.min(3, d.decayIdx + 1),
            shimmerCut: Math.min(3, d.shimmerCut + 1),
            turbulence: Math.min(3, d.turbulence + 1),
            bellEdge: d.bellEdge ^ 1
          });
        }

        function renderCrashInt24(codeOrSpec, gainBpsIn, optRideWash) {
          var code = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeCymbal12(codeOrSpec);
          var cfg = decodeCymbal12(code >= 12288 && code < 16384 ? code : encodeCymbal12(CYMBAL_PRESETS_6[0]));
          var isRideWash = Boolean(optRideWash);
          var gBps = clampInt(gainBpsIn || 7800, 500, 9600);
          var alloyMeta = ALLOY_SPECS_8[cfg.alloyDiameter] || ALLOY_SPECS_8[1];
          var pitchScale = alloyMeta.pitchScale;
          var rawDurMs = Math.trunc((alloyMeta.durMs * DECAY_PCT_4[cfg.decayIdx]) / 100);
          var durMs = isRideWash ? clampInt(Math.trunc((rawDurMs * 58) / 100), 620, 880) : clampInt(rawDurMs, 420, 2600);
          var nSamples = Math.trunc((SAMPLE_RATE * durMs) / 1000);
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);

          var inc24 = new Int32Array(12);
          var ph24 = new Int32Array(12);
          for (var m = 0; m < 12; m++) {
            var baseHz = m < 4 ? BOW_HZ_4[m] : (m < 8 ? MID_HZ_4[m - 4] : HI_HZ_4[m - 8]);
            var effHz = clampInt(Math.trunc((baseHz * pitchScale) / 1024), 120, 19400);
            inc24[m] = Math.trunc((effHz * 16777216) / SAMPLE_RATE);
            ph24[m] = ((prngOps.weyl2378(4161, m) * 6) & 16383) << 10;
          }

          // Q20 high-resolution physical envelopes (isRideWash pre-warms plate shimmer so chorus crash-riding swells continuously!)
          var envStick14 = isRideWash ? 11200 : 16384;
          var stickMul14 = 16260;
          var envFlexRise20 = isRideWash ? 320000 : 1048576;
          var flexRiseTau = 280;
          var isChina = (cfg.alloyDiameter === 4);
          var isStack = (cfg.alloyDiameter === 7);
          var envBowDry20 = 1048576;
          var bowDryTau = Math.max(960, Math.trunc((nSamples * 3) / 100));
          var envBowMod20 = 1048576;
          var bowModTau = Math.max(3200, Math.trunc((nSamples * 18) / 100));
          var envCup20 = 1048576;
          var cupTau = Math.max(1200, Math.trunc((nSamples * (cfg.bellEdge === 1 ? 6 : 4)) / 100));
          var envHiModal20 = 1048576;
          var hiModalTau = Math.max(1350, Math.trunc((nSamples * 4) / 100));
          var envSlow20 = 1048576;
          var slowTau = Math.max(6800, Math.trunc((nSamples * 34) / 100));
          var envRise20 = isRideWash ? 380000 : 1048576;
          var riseTau = isRideWash ? 640 : (BLOOM_RISE_TAU_4[cfg.bloomSwell] || 1056);

          if (isStack) {
            bowDryTau = Math.max(640, Math.trunc(bowDryTau / 2));
            bowModTau = Math.max(1800, Math.trunc(bowModTau / 2));
            cupTau = Math.max(760, Math.trunc(cupTau / 2));
            hiModalTau = Math.max(820, Math.trunc(hiModalTau / 2));
            slowTau = Math.max(3200, Math.trunc(slowTau / 2));
          }
          var midGain10 = (cfg.bellEdge === 1 || isChina) ? 840 : 540;
          var turbDepth = 24 + cfg.turbulence * 18 + (isChina ? 20 : 0);
          var airSvfFreq = 295 + cfg.shimmerCut * 24;
          var airSvfQ = 790 - cfg.shimmerCut * 22;
          var hiShelfMix10 = 360 + cfg.shimmerCut * 90;
          var outCutQ10 = 510 + cfg.shimmerCut * 46;
          var midBusW = cfg.bellEdge === 1 ? 340 : 180;
          var edgeBusW = 10000 - 780 - 110 - midBusW;

          // 4-Branch Coprime Modulated Hadamard Waveguide Plate (FDN-4, LEN=1024) — low comb Q + modulated taps = 0 pipe ring!
          var fdn0 = new Int32Array(1024), fdn1 = new Int32Array(1024);
          var fdn2 = new Int32Array(1024), fdn3 = new Int32Array(1024);
          var tap0 = clampInt(Math.trunc((FDN_BASE_PRIMES_4[0] * 1024) / pitchScale), 88, 920);
          var tap1 = clampInt(Math.trunc((FDN_BASE_PRIMES_4[1] * 1024) / pitchScale), 97, 928);
          var tap2 = clampInt(Math.trunc((FDN_BASE_PRIMES_4[2] * 1024) / pitchScale), 109, 936);
          var tap3 = clampInt(Math.trunc((FDN_BASE_PRIMES_4[3] * 1024) / pitchScale), 127, 948);
          var fPtr = 0;
          var lfoPhA = 1365, lfoPhB = 5461;
          var dPrev0 = 0, dPrev1 = 0, dPrev2 = 0, dPrev3 = 0;
          var apPrev0 = 0, apPrev1 = 0, apPrev2 = 0, apPrev3 = 0;
          var lp0 = 0, lp1 = 0, lp2 = 0, lp3 = 0;
          var fb14 = isStack ? 8800 : clampInt(10300 + cfg.decayIdx * 360 + (cfg.alloyDiameter === 6 ? 240 : 0), 8600, 11800);
          var prevPlate = 0;

          // 2-stage prime-length Schroeder allpass diffusers (L: 149 & 389; R: 257 & 521, smooth feedback g = 520 / 1024)
          var apL1 = new Int32Array(149), apL2 = new Int32Array(389);
          var apR1 = new Int32Array(257), apR2 = new Int32Array(521);
          var pL1 = 0, pL2 = 0, pR1 = 0, pR2 = 0;
          var bpExciteSvf = { hp: 0, bp: 0, lp: 0 };
          var hiExciteSvf = { hp: 0, bp: 0, lp: 0 };
          var midBodySvf = { hp: 0, bp: 0, lp: 0 };
          var svfL = { hp: 0, bp: 0, lp: 0 };
          var svfR = { hp: 0, bp: 0, lp: 0 };
          var lowMudL = 0, lowMudR = 0;
          var outLp1L = 0, outLp2L = 0, outLp1R = 0, outLp2R = 0;
          var dcAccL = 0, dcAccR = 0;
          var rng = (1513922103 ^ (code * 2654435761)) >>> 0;
          var prevWhite = 0;
          var targetCeil = Math.trunc((INT24_MAX * gBps) / 10000);
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var atk10 = i < 24 ? Math.trunc((i * 1024) / 24) : 1024;
            var envSlow14 = envSlow20 >> 6;
            var envRise14 = envRise20 >> 6;
            var bloom10 = Math.max(0, (envSlow14 - envRise14) >> 4);
            var flexOnset10 = Math.max(0, (1048576 - envFlexRise20) >> 10);
            var envBowDry10 = ((envBowDry20 >> 10) * flexOnset10) >> 10;
            var envBowMod10 = ((envBowMod20 >> 10) * flexOnset10) >> 10;
            var cupEnv10 = ((envCup20 >> 10) * flexOnset10) >> 10;
            var hiModalEnv10 = envHiModal20 >> 10;
            var stickEnv10 = envStick14 >> 4;
            var endFade10 = Math.min(1024, Math.trunc(((nSamples - i) * 1024) / 384));

            rng = prngPort.stepFwd(rng);
            var mixed = prngOps.mixU32(rng);
            var whiteQ10 = (mixed & 2047) - 1024;
            var hpQ10 = clampInt(whiteQ10 - prevWhite, -1024, 1024);
            prevWhite = whiteQ10;
            // Wide-band silky B20 bronze excitation (high Chamberlin qQ10 = 760..800 prevents narrow whistling noise formants!)
            dspOps.stepSvfQ10(whiteQ10, midBodySvf, 165, 780);
            dspOps.stepSvfQ10(whiteQ10, bpExciteSvf, 275, 770);
            dspOps.stepSvfQ10(hpQ10, hiExciteSvf, 385, 760);
            var bpNoise = bpExciteSvf.bp;
            var bronzeNoiseL = ((midBodySvf.bp * 310 + bpNoise * 470 + hiExciteSvf.bp * 440 + hpQ10 * 140) >> 10);
            var bronzeNoiseR = ((hiExciteSvf.bp * 460 - bpNoise * 430 + midBodySvf.bp * 290 - hpQ10 * 140) >> 10);

            // 1. Self-Dispersed Sub-Rim / Bow Flex Modulators ([193, 283, 419, 571] Hz — chaotic PM prevents steady gong pitch!)
            var bowJitter24 = (bpNoise << 9) + (prevPlate << 8);
            ph24[0] = (ph24[0] + inc24[0] + bowJitter24) & 16777215;
            ph24[1] = (ph24[1] + inc24[1] - bowJitter24) & 16777215;
            ph24[2] = (ph24[2] + inc24[2] + (bowJitter24 >> 1)) & 16777215;
            ph24[3] = (ph24[3] + inc24[3] - (bowJitter24 >> 1)) & 16777215;
            var bowRaw = (
              sin16384((ph24[0] >>> 10) & 16383) * 310 +
              sin16384((ph24[1] >>> 10) & 16383) * 275 +
              sin16384((ph24[2] >>> 10) & 16383) * 235 +
              sin16384((ph24[3] >>> 10) & 16383) * 204
            ) >> 10;
            var bowDryQ10 = (bowRaw * envBowDry10) >> 10;
            var bowModQ10 = (bowRaw * envBowMod10) >> 10;

            // 2. Dispersed Bell / Cup Modes ([1327, 1879, 2543, 3313] Hz — Bessel-null PM + short strike-cup decay)
            var midFm24 = (bowRaw * turbDepth * 52) + (bpNoise << 10);
            ph24[4] = (ph24[4] + inc24[4] + midFm24) & 16777215;
            var s4 = sin16384((ph24[4] >>> 10) & 16383);
            ph24[5] = (ph24[5] + inc24[5] - midFm24) & 16777215;
            var s5 = sin16384(((ph24[5] >>> 10) + (s4 << 1)) & 16383);
            ph24[6] = (ph24[6] + inc24[6] + (midFm24 >> 1)) & 16777215;
            var s6 = sin16384(((ph24[6] >>> 10) - (s5 << 1)) & 16383);
            ph24[7] = (ph24[7] + inc24[7] - (midFm24 >> 1)) & 16777215;
            var s7 = sin16384(((ph24[7] >>> 10) + (s6 << 1)) & 16383);
            var midRaw = (s4 * 300 + s5 * 270 + s6 * 240 + s7 * 214) >> 10;
            var midQ10 = (((midRaw * cupEnv10) >> 10) * midGain10) >> 10;

            var plateMod = bowModQ10 + ((midRaw * cupEnv10) >> 10);
            if (isChina) {
              var xc = clampInt(plateMod, -1536, 1536);
              var x2 = (xc * xc) >> 10;
              var t2 = (x2 << 1) - 512;
              var t3 = (((x2 << 2) - 3072) * xc) >> 11;
              plateMod = ((plateMod * 620) >> 10) + ((t2 * 220 + t3 * 340) >> 10);
            }

            // 3. 24-Bit N = 16,384 24-Mode Chladni B20 Bronze IFFT Plate Modes (replaces harsh 4-oscillator Q10 FM ring-modulator!)
            var cymModal = fsOps.getDrumModalWaves16384(2);
            var cymMask = cymModal.tableSize - 1;
            var cymPosQ10 = Math.trunc((i * pitchScale) + ((plateMod * turbDepth) >> 3));
            var cymIdxL = (cymPosQ10 >>> 10) & cymMask;
            var cymFrac = cymPosQ10 & 1023;
            var chL24 = fsOps.readHermiteWaveInt24(cymModal.waveL, cymMask, cymIdxL, cymFrac);
            var chR24 = fsOps.readHermiteWaveInt24(cymModal.waveR, cymMask, (cymIdxL + 137) & cymMask, cymFrac);
            var hiModalL = Math.trunc((Math.trunc(chL24 / 2048) * hiModalEnv10) / 1024);
            var hiModalR = Math.trunc((Math.trunc(chR24 / 2048) * hiModalEnv10) / 1024);
            var ringBurst = Math.trunc((Math.trunc(((hiModalL - hiModalR) * ((hiModalEnv10 * 540 + 320) >> 10)) / 1024) * 520) / 1024);

            var plateAbs = Math.abs(plateMod);
            var crestGate10 = 310 + ((plateAbs * (520 + cfg.turbulence * 150)) >> 10) + (((plateAbs * plateAbs) >> 11) * (1 + cfg.turbulence));
            var washMod10 = (720 + ((plateAbs * 520) >> 10));
            var airBurstL = (((bronzeNoiseL * washMod10) >> 10) * 840 + hiModalL * 360 + ringBurst * 260) >> 10;
            var airBurstR = (((bronzeNoiseR * washMod10) >> 10) * 820 + hiModalR * 360 - ringBurst * 260) >> 10;
            var edgeInL = (((airBurstL * bloom10) >> 10) * crestGate10) >> 9;
            var edgeInR = (((airBurstR * bloom10) >> 10) * crestGate10) >> 9;

            // 4. Modulated 4-Branch Hadamard Waveguide Plate (FDN-4): coprime LFO tap drift smears all comb teeth (0 metallic pipe ring!)
            lfoPhA = (lfoPhA + 3) & 16383;
            lfoPhB = (lfoPhB + 5) & 16383;
            var tapModA = (sin16384(lfoPhA) * 6) >> 10;
            var tapModB = (sin16384(lfoPhB) * 6) >> 10;
            var d0 = fdn0[(fPtr - (tap0 + tapModA)) & 1023];
            var d1 = fdn1[(fPtr - (tap1 - tapModB)) & 1023];
            var d2 = fdn2[(fPtr - (tap2 + tapModB)) & 1023];
            var d3 = fdn3[(fPtr - (tap3 - tapModA)) & 1023];
            var disp0 = (((apPrev0 - d0) * 420) >> 10) + dPrev0; dPrev0 = d0; apPrev0 = clampInt(disp0, -16384, 16384);
            var disp1 = (((apPrev1 - d1) * 420) >> 10) + dPrev1; dPrev1 = d1; apPrev1 = clampInt(disp1, -16384, 16384);
            var disp2 = (((apPrev2 - d2) * 420) >> 10) + dPrev2; dPrev2 = d2; apPrev2 = clampInt(disp2, -16384, 16384);
            var disp3 = (((apPrev3 - d3) * 420) >> 10) + dPrev3; dPrev3 = d3; apPrev3 = clampInt(disp3, -16384, 16384);

            var slowQ10 = envSlow14 >> 4;
            var loopCutQ10 = (260 + cfg.shimmerCut * 40) + (((200 + cfg.shimmerCut * 26) * slowQ10) >> 10);
            lp0 += ((apPrev0 - lp0) * loopCutQ10) >> 10;
            lp1 += ((apPrev1 - lp1) * loopCutQ10) >> 10;
            lp2 += ((apPrev2 - lp2) * loopCutQ10) >> 10;
            lp3 += ((apPrev3 - lp3) * loopCutQ10) >> 10;

            var s01 = lp0 + lp1, d01 = lp0 - lp1;
            var s23 = lp2 + lp3, d23 = lp2 - lp3;
            var h0 = (s01 + s23) >> 1;
            var h1 = (d01 + d23) >> 1;
            var h2 = (s01 - s23) >> 1;
            var h3 = (d01 - d23) >> 1;
            var exL = edgeInL >> 1;
            var exR = edgeInR >> 1;
            fdn0[fPtr] = clampInt(((h0 * fb14) >> 14) + exL, -16384, 16384);
            fdn1[fPtr] = clampInt(((h1 * fb14) >> 14) - exR, -16384, 16384);
            fdn2[fPtr] = clampInt(((h2 * fb14) >> 14) + exR, -16384, 16384);
            fdn3[fPtr] = clampInt(((h3 * fb14) >> 14) - exL, -16384, 16384);
            fPtr = (fPtr + 1) & 1023;
            prevPlate = (lp0 + lp1) >> 2;

            var fdnOutL = ((lp0 + lp2 - (lp1 >> 1)) >> 1) + ((edgeInL * 640) >> 10);
            var fdnOutR = ((lp1 + lp3 - (lp0 >> 1)) >> 1) + ((edgeInR * 640) >> 10);

            // 5. 2-Stage Prime Schroeder Allpass Diffusers + Silky Wide-Band B20 Air Shelf + 340 Hz Mud Cut + 2-Pole Anti-Fizz Roll-Off
            var dL1 = apL1[pL1];
            var vL1 = clampInt(fdnOutL + ((dL1 * 520) >> 10), -16384, 16384);
            apL1[pL1] = vL1;
            var uL1 = dL1 - ((vL1 * 520) >> 10);
            pL1++; if (pL1 === 149) pL1 = 0;

            var dL2 = apL2[pL2];
            var vL2 = clampInt(uL1 + ((dL2 * 520) >> 10), -16384, 16384);
            apL2[pL2] = vL2;
            var diffL = dL2 - ((vL2 * 520) >> 10);
            pL2++; if (pL2 === 389) pL2 = 0;

            var dR1 = apR1[pR1];
            var vR1 = clampInt(fdnOutR + ((dR1 * 520) >> 10), -16384, 16384);
            apR1[pR1] = vR1;
            var uR1 = dR1 - ((vR1 * 520) >> 10);
            pR1++; if (pR1 === 257) pR1 = 0;

            var dR2 = apR2[pR2];
            var vR2 = clampInt(uR1 + ((dR2 * 520) >> 10), -16384, 16384);
            apR2[pR2] = vR2;
            var diffR = dR2 - ((vR2 * 520) >> 10);
            pR2++; if (pR2 === 521) pR2 = 0;

            dspOps.stepSvfQ10(diffL, svfL, airSvfFreq, airSvfQ);
            dspOps.stepSvfQ10(diffR, svfR, airSvfFreq, airSvfQ);
            var formL = diffL + ((svfL.bp * 130 + svfL.hp * hiShelfMix10) >> 10);
            var formR = diffR + ((svfR.bp * 130 + svfR.hp * hiShelfMix10) >> 10);
            lowMudL += ((formL - lowMudL) * 46) >> 10;
            lowMudR += ((formR - lowMudR) * 46) >> 10;
            formL -= lowMudL;
            formR -= lowMudR;
            // Time-darkening output 2-pole anti-fizz low-pass (cuts >9500 Hz Nyquist static & darkens late tail smoothly)
            var dynOutCut = clampInt(outCutQ10 - (((1024 - slowQ10) * 190) >> 10), 290, 780);
            outLp1L += ((formL - outLp1L) * dynOutCut) >> 10;
            outLp2L += ((outLp1L - outLp2L) * dynOutCut) >> 10;
            outLp1R += ((formR - outLp1R) * dynOutCut) >> 10;
            outLp2R += ((outLp1R - outLp2R) * dynOutCut) >> 10;
            var edgeDiffL = outLp2L;
            var edgeDiffR = outLp2R;
            var stickQ10 = ((bpNoise * 580 + hpQ10 * 280) >> 10);
            stickQ10 = (stickQ10 * stickEnv10) >> 11;

            // Smooth Wash-Dominant 10,000-bps Unity Sum ([8930, 780, 180, 110] or [8770, 780, 340, 110] when bellEdge === 1)
            var sumLQ10 = Math.trunc((edgeDiffL * edgeBusW + stickQ10 * 780 + midQ10 * midBusW + bowDryQ10 * 110) / 10000);
            var sumRQ10 = Math.trunc((edgeDiffR * edgeBusW + stickQ10 * 780 + midQ10 * midBusW - bowDryQ10 * 110) / 10000);
            var dcL = dspOps.stepDcBlockQ18(sumLQ10, dcAccL);
            var dcR = dspOps.stepDcBlockQ18(sumRQ10, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];
            var acL = (((dcL[0] * atk10) >> 10) * endFade10) >> 10;
            var acR = (((dcR[0] * atk10) >> 10) * endFade10) >> 10;

            var absL = Math.abs(acL);
            if (absL > 1800) {
              var exLimL = absL - 1800;
              var cL = 1800 + Math.trunc((exLimL * 1400) / (1400 + exLimL));
              acL = acL < 0 ? -cL : cL;
            }
            var absR = Math.abs(acR);
            if (absR > 1800) {
              var exLimR = absR - 1800;
              var cR = 1800 + Math.trunc((exLimR * 1400) / (1400 + exLimR));
              acR = acR < 0 ? -cR : cR;
            }

            var outL = clampInt(Math.trunc((acL * targetCeil) / 2850), -targetCeil, targetCeil);
            var outR = clampInt(Math.trunc((acR * targetCeil) / 2850), -targetCeil, targetCeil);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;

            envStick14 = (envStick14 * stickMul14) >> 14;
            if (envFlexRise20 > 0) envFlexRise20 -= Math.max(1, Math.trunc(envFlexRise20 / flexRiseTau));
            if (envRise20 > 0) envRise20 -= Math.max(1, Math.trunc(envRise20 / riseTau));
            if (envBowDry20 > 0) envBowDry20 -= Math.max(1, Math.trunc(envBowDry20 / bowDryTau));
            if (envBowMod20 > 0) envBowMod20 -= Math.max(1, Math.trunc(envBowMod20 / bowModTau));
            if (envCup20 > 0) envCup20 -= Math.max(1, Math.trunc(envCup20 / cupTau));
            if (envHiModal20 > 0) envHiModal20 -= Math.max(1, Math.trunc(envHiModal20 / hiModalTau));
            if (envSlow20 > 0) envSlow20 -= Math.max(1, Math.trunc(envSlow20 / slowTau));
          }

          // Normalize softly into [42%..96%] of targetCeil if gentle preset sat below 2.4M while preserving crest ratio 100%!
          var minFloorPeak = Math.min(targetCeil, 2400000);
          if (peak > 0 && peak < minFloorPeak) {
            var boostNum = Math.min(targetCeil, 4800000);
            var newPeak = 0;
            for (var n = 0; n < nSamples; n++) {
              pcmL[n] = clampInt(Math.trunc((pcmL[n] * boostNum) / peak), -targetCeil, targetCeil);
              pcmR[n] = clampInt(Math.trunc((pcmR[n] * boostNum) / peak), -targetCeil, targetCeil);
              var mn = Math.max(Math.abs(pcmL[n]), Math.abs(pcmR[n]));
              if (mn > newPeak) newPeak = mn;
            }
            peak = newPeak;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: cleanZero(peak) };
        }

        // Harvested Yarn-Mallet B20 Stereo Cymbal Crescendo Swell (u_17uae5n6i6-cymbal-roll-618556: 806 ms rise, 1280 ms active, 4581 bps stereo width)
        function renderCymbalRollInt24(codeOrSpec, gainBpsIn, optDurMs) {
          var cfg = typeof codeOrSpec === "number"
            ? decodeCymbal12(codeOrSpec)
            : (codeOrSpec && typeof codeOrSpec === "object" ? decodeCymbal12(encodeCymbal12(codeOrSpec)) : decodeCymbal12(encodeCymbal12(CYMBAL_PRESETS_6[0])));
          var alloy = ALLOY_SPECS_8[cfg.alloyDiameter] || ALLOY_SPECS_8[1];
          var gainBps = clampInt(gainBpsIn === undefined ? 8200 : Math.trunc(gainBpsIn), 500, 10000);
          var targetCeil = Math.min(8180000, Math.max(1200000, Math.trunc((INT24_MAX * gainBps) / 10000)));
          var durMs = clampInt(optDurMs === undefined ? 1280 : Math.trunc(optDurMs), 480, 2400);
          var nSamples = Math.max(4096, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var crestIdx = Math.trunc((nSamples * 630) / 1000);
          var strokePeriod = 3264; // ~15 Hz alternating Left/Right yarn-mallet tremolando
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);

          var ROLL_HZ_8 = [397, 541, 1193, 2213, 2640, 3600, 4704, 5472];
          var inc24 = new Int32Array(8);
          var ph24 = new Int32Array(8);
          for (var m = 0; m < 8; m++) {
            var hz = clampInt(Math.trunc((ROLL_HZ_8[m] * alloy.pitchScale) / 1024), 220, 16800);
            inc24[m] = Math.max(16, Math.trunc((hz * 16777216) / SAMPLE_RATE));
            ph24[m] = (prngOps.weyl2378(5119, m + 1) * 6151) & 16777215;
          }

          var ap1L = new Int32Array(179), ap2L = new Int32Array(419);
          var ap1R = new Int32Array(263), ap2R = new Int32Array(547);
          var p1L = 0, p2L = 0, p1R = 0, p2R = 0;
          var rng = (1891125337 ^ (cfg.code * 40503)) >>> 0;
          var prevN = 0, lpL = 0, lpR = 0, dcL = 0, dcR = 0;
          var swellEnv20 = 0;
          var strokeEnv14 = 0;
          var strokeHand = 0;
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            if (i <= crestIdx && (i % strokePeriod) === 0) {
              strokeHand = strokeHand ^ 1;
              var prog10 = Math.trunc((i * 1024) / Math.max(1, crestIdx));
              var quad10 = 140 + Math.trunc((prog10 * prog10 * 884) / 1048576);
              strokeEnv14 = Math.min(16384, (quad10 << 4));
              swellEnv20 = Math.min(1048576, swellEnv20 + (quad10 * 245));
            }
            if (i > crestIdx) {
              swellEnv20 = Math.max(0, swellEnv20 - Math.max(1, Math.trunc(swellEnv20 / 12200)));
            } else {
              swellEnv20 = Math.min(1048576, swellEnv20 + Math.trunc((strokeEnv14 * 9) / 64));
              strokeEnv14 = (strokeEnv14 * 16362) >> 14;
            }

            rng = prngOps.mixU32((rng + 2654435769) >>> 0);
            var wQ10 = (rng & 2047) - 1024;
            var hpQ10 = clampInt(wQ10 - prevN, -1024, 1024);
            prevN = wQ10;

            var bowSum = 0;
            for (var b = 0; b < 4; b++) {
              ph24[b] = (ph24[b] + inc24[b]) & 16777215;
              bowSum += sin16384((ph24[b] >>> 10) & 16383);
            }
            var bowQ10 = bowSum >> 2;
            var fmShift = ((bowQ10 * 7) + (hpQ10 * 5)) << 7;
            var hiL = 0, hiR = 0;
            for (var h = 4; h < 8; h++) {
              ph24[h] = (ph24[h] + inc24[h] + ((h & 1) === 0 ? fmShift : -fmShift)) & 16777215;
              var shV = sin16384((ph24[h] >>> 10) & 16383);
              if ((h & 1) === 0) { hiL += shV; hiR -= (shV >> 1); }
              else { hiR += shV; hiL += (shV >> 1); }
            }
            var swell10 = swellEnv20 >> 10;
            var mallet10 = strokeEnv14 >> 4;
            var airMod10 = 420 + ((Math.abs(bowQ10) * 520) >> 10);
            var washAir = (((hpQ10 * airMod10) >> 10) * swell10) >> 10;
            var plateL = ((((hiL >> 1) + bowQ10) * swell10) >> 10) + washAir;
            var plateR = ((((hiR >> 1) + bowQ10) * swell10) >> 10) - washAir;
            // Yarn-mallet felt thump pans wider to alternating Left / Right cymbal edges (4581 bps stereo width!)
            var panMalL = strokeHand === 0 ? 1140 : 720;
            var panMalR = strokeHand === 1 ? 1140 : 720;
            var malBody = (bowQ10 * mallet10) >> 10;
            var inL = ((((plateL * 780) >> 10) + ((malBody * 340) >> 10)) * panMalL) >> 10;
            var inR = ((((plateR * 780) >> 10) + ((malBody * 340) >> 10)) * panMalR) >> 10;

            var d1L = ap1L[p1L];
            var v1L = clampInt(inL + ((d1L * 580) >> 10), -16384, 16384);
            ap1L[p1L] = v1L;
            p1L++; if (p1L >= 179) p1L = 0;
            var y1L = d1L - ((v1L * 580) >> 10);

            var d2L = ap2L[p2L];
            var v2L = clampInt(y1L + ((d2L * 540) >> 10), -16384, 16384);
            ap2L[p2L] = v2L;
            p2L++; if (p2L >= 419) p2L = 0;
            var y2L = d2L - ((v2L * 540) >> 10);

            var d1R = ap1R[p1R];
            var v1R = clampInt(inR + ((d1R * 580) >> 10), -16384, 16384);
            ap1R[p1R] = v1R;
            p1R++; if (p1R >= 263) p1R = 0;
            var y1R = d1R - ((v1R * 580) >> 10);

            var d2R = ap2R[p2R];
            var v2R = clampInt(y1R + ((d2R * 540) >> 10), -16384, 16384);
            ap2R[p2R] = v2R;
            p2R++; if (p2R >= 547) p2R = 0;
            var y2R = d2R - ((v2R * 540) >> 10);

            lpL += ((y2L - lpL) * 520) >> 10;
            lpR += ((y2R - lpR) * 520) >> 10;
            var dcOutL = dspOps.stepDcBlockQ18(lpL, dcL);
            var dcOutR = dspOps.stepDcBlockQ18(lpR, dcR);
            dcL = dcOutL[1];
            dcR = dcOutR[1];

            var atk10 = i < 48 ? Math.trunc((i * 1024) / 48) : 1024;
            var end10 = i > nSamples - 384 ? Math.trunc(((nSamples - i) * 1024) / 384) : 1024;
            var win10 = (atk10 * end10) >> 10;
            var sL10 = (dcOutL[0] * win10) >> 10;
            var sR10 = (dcOutR[0] * win10) >> 10;
            var softL = Math.trunc((sL10 * 1460) / (1024 + (Math.abs(sL10) >> 1)));
            var softR = Math.trunc((sR10 * 1460) / (1024 + (Math.abs(sR10) >> 1)));
            var outL = clampInt(Math.trunc((softL * targetCeil) / 1460), -targetCeil, targetCeil);
            var outR = clampInt(Math.trunc((softR * targetCeil) / 1460), -targetCeil, targetCeil);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: cleanZero(peak) };
        }

        return {
          encode: encodeCymbal12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeCymbal12(codeOrHex);
          },
          ops: {
            ALLOY_SPECS_8: ALLOY_SPECS_8,
            CYMBAL_PRESETS_6: CYMBAL_PRESETS_6,
            getPresetById: getPresetById,
            encodeCymbal12: encodeCymbal12,
            decodeCymbal12: decodeCymbal12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            deriveAccentCode12: deriveAccentCode12,
            renderCrashInt24: renderCrashInt24,
            renderCymbalRollInt24: renderCymbalRollInt24
          },
          verify: function () {
            var total = 0;
            for (var al = 0; al < 8; al++) {
              for (var bl = 0; bl < 4; bl++) {
                for (var dc = 0; dc < 4; dc++) {
                  for (var sh = 0; sh < 4; sh++) {
                    for (var tb = 0; tb < 4; tb++) {
                      for (var be = 0; be < 2; be++) {
                        var c = encodeCymbal12({
                          alloyDiameter: al,
                          bloomSwell: bl,
                          decayIdx: dc,
                          shimmerCut: sh,
                          turbulence: tb,
                          bellEdge: be
                        });
                        if (c < 12288 || c >= 16384) return false;
                        var u = decodeCymbal12(c);
                        if (u.alloyDiameter !== al || u.bloomSwell !== bl || u.decayIdx !== dc || u.shimmerCut !== sh || u.turbulence !== tb || u.bellEdge !== be) {
                          return false;
                        }
                        total++;
                      }
                    }
                  }
                }
              }
            }
            if (total !== 4096) return false;

            var cyHex = packPatchHex(CYMBAL_PRESETS_6[0]);
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) raw[bi] = parseInt(cyHex.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw);
              mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var bad = "CY1";
              for (var h = 0; h < 4; h++) bad += mut[h].toString(16).toUpperCase().padStart(2, "0");
              var healed = unpackAndHealPatchHex(bad);
              if (healed.healedBit !== bit || healed.hex !== cyHex) return false;
            }

            var rollRes = renderCymbalRollInt24(CYMBAL_PRESETS_6[0], 8200, 960);
            var rollAlt = renderCymbalRollInt24(CYMBAL_PRESETS_6[3], 8200, 960);
            if (decodeCymbal12(12969).code !== 12969) return false;
            if (rollRes.pcmL[0] !== 0 || rollRes.pcmR[0] !== 0 || rollRes.peak <= 1200000 || rollRes.peak >= INT24_MAX) return false;
            if (rollRes.pcmL[4096] === rollAlt.pcmL[4096] && rollRes.pcmR[4096] === rollAlt.pcmR[4096]) return false;
            var rollEarly = 0, rollCrest = 0, rollStereoDiff = 0;
            for (var ri = 960; ri < 5760; ri++) rollEarly += Math.abs(rollRes.pcmL[ri]);
            for (var rc = 22000; rc < 26800 && rc < rollRes.pcmL.length; rc++) {
              rollCrest += Math.abs(rollRes.pcmL[rc]);
              rollStereoDiff += Math.abs(rollRes.pcmL[rc] - rollRes.pcmR[rc]);
            }
            if (rollCrest <= rollEarly * 2 || rollStereoDiff <= 0) return false;

            var testIds = ["seattle_b20_16", "trash_china_18"];
            for (var ti = 0; ti < testIds.length; ti++) {
              var pr = getPresetById(testIds[ti]);
              var res = renderCrashInt24(pr, 8400);
              if (res.pcmL[0] !== 0 || res.pcmR[0] !== 0) return false;
              if (res.peak <= 2000000 || res.peak >= INT24_MAX) return false;
              var sumOnset = 0;
              for (var i0 = 0; i0 < 240; i0++) sumOnset += Math.abs(res.pcmL[i0]);
              var meanOnset = Math.trunc(sumOnset / 240);
              var sumBloom = 0;
              for (var ib = 960; ib < 2400; ib++) sumBloom += Math.abs(res.pcmL[ib]);
              var meanBloom = Math.trunc(sumBloom / 1440);
              if (meanBloom <= meanOnset) return false;
              var win500 = Math.min(24000, res.pcmL.length);
              var sum500 = 0, diffSum = 0;
              for (var k = 0; k < win500; k++) {
                sum500 += Math.max(Math.abs(res.pcmL[k]), Math.abs(res.pcmR[k]));
                diffSum += Math.abs(res.pcmL[k] - res.pcmR[k]);
              }
              var mean500 = Math.max(1, Math.trunc(sum500 / win500));
              if (res.peak < 4 * mean500) return false;
              if (diffSum <= 0) return false;
              // Anti-Gong Tail Density & Time-Darkening High-Frequency Decay Check (300..500 ms tail >= 220 zero-crossings)
              var zcTail = 0;
              for (var z = 14401; z < Math.min(24000, res.pcmL.length); z++) {
                if ((res.pcmL[z] >= 0 && res.pcmL[z - 1] < 0) || (res.pcmL[z] < 0 && res.pcmL[z - 1] >= 0)) {
                  zcTail++;
                }
              }
              if (zcTail < 220) return false;
              var earlyDiff = 0, earlyAbs = 0;
              for (var eh = 961; eh < 3360; eh++) {
                earlyDiff += Math.abs(res.pcmL[eh] - res.pcmL[eh - 1]);
                earlyAbs += Math.abs(res.pcmL[eh]);
              }
              var lateDiff = 0, lateAbs = 0;
              var lateEnd = Math.min(28800, res.pcmL.length);
              for (var lh = 19201; lh < lateEnd; lh++) {
                lateDiff += Math.abs(res.pcmL[lh] - res.pcmL[lh - 1]);
                lateAbs += Math.abs(res.pcmL[lh]);
              }
              var earlyHfPermil = Math.trunc((earlyDiff * 1000) / Math.max(1, earlyAbs));
              var lateHfPermil = Math.trunc((lateDiff * 1000) / Math.max(1, lateAbs));
              if (earlyHfPermil >= 1450 || lateHfPermil >= earlyHfPermil) return false;
              // Anti-Ringing Periodic Autocorrelation Check across 200..8000 Hz lags (tau = 6..240 samples in 180..420 ms tail)
              var acStart = Math.min(8640, Math.max(0, res.pcmL.length - 4600));
              var acLen = Math.min(3600, res.pcmL.length - acStart - 245);
              if (acLen > 1000) {
                var e0 = 0;
                for (var an = 0; an < acLen; an++) {
                  var sv0 = res.pcmL[acStart + an] >> 10;
                  e0 += sv0 * sv0;
                }
                if (e0 > 0) {
                  for (var lag = 6; lag <= 240; lag += 3) {
                    var cov = 0;
                    for (var al2 = 0; al2 < acLen; al2++) {
                      cov += (res.pcmL[acStart + al2] >> 10) * (res.pcmL[acStart + al2 + lag] >> 10);
                    }
                    if (Math.trunc((Math.abs(cov) * 1000) / e0) > 420) return false;
                  }
                }
              }
            }
            return true;
          }
        };
      }
    }, install_music_lattice);

    // ---- 1. Brick Registration: dqf.music_lattice ----
    var musicLatticeBrick = DQF.defineBrick({
      id: "dqf.music_lattice",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper", "dqf.dsp_filter", "dqf.distortion_cartridge", "dqf.cymbal_cartridge", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.ref_amp"],
      optional: ["dqf.kinematic_lexicon", "wire.radix5_48", "dqf.tone_forge"],
      legacyAlias: "music",
      doc: {
        summary: "Micro-Orbit zero-float harmonic lattice, 14-step integer cents, S20 plucked waveguide & AMMANN_239 rhombic drum.",
        in: "[a, b] pitch coordinate or 7,801-stem Rosetta passage",
        out: "Otonal/Utonal ratio + centsTenths, 48 kHz int24 stereo PCM, and zero-letter ZLQ-12 motif packet",
        guards: [
          "Single canonical resolveMelodicRatioWithGravity shared across .wav, .mid, Riff Audition & Riff Highway.",
          "Phase-modulate METAL_INC_6 hi-hat/ride clusters and stage all Q10 multiplications pairwise (CLASS-01)."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var l02Port = ports["dqf.l02_tape"];
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;
        var s20Ops = ports["dqf.s20_damper"].ops;
        var dspOps = ports["dqf.dsp_filter"].ops;
        var distOps = ports["dqf.distortion_cartridge"].ops;
        var cymOps = ports["dqf.cymbal_cartridge"].ops;
        var gwOps = ports["dqf.guitar_waveguide"].ops;
        var fsOps = ports["dqf.fourier_synth"].ops;
        var raOps = ports["dqf.ref_amp"].ops;

        function encodeOrbit53(aIn, bIn) {
          var a = Math.trunc(aIn), b = Math.trunc(bIn);
          z2Ops.guardSq53(a, b);
          var cur = [a, b];
          var ops = [];
          var states = [];
          var crcV2 = 0, dSnap = 0, lspin = 0, guard = 0;
          while ((cur[0] !== 0 || cur[1] !== 0) && guard < 1024) {
            var before = [cur[0], cur[1]];
            var st = l02Port.stepFwd(before);
            var opCode = toNum53(st.op);
            ops.push(opCode);
            if (opCode === 0) crcV2++;
            else if (opCode >= 1 && opCode <= 4) {
              dSnap++;
              if (opCode >= 3) lspin++;
            }
            states.push({ step: guard + 1, op: opCode, pair: before });
            cur = [toNum53(st.next[0]), toNum53(st.next[1])];
            guard++;
          }
          ops.push(7);
          states.push({ step: guard + 1, op: 7, pair: [0, 0] });
          return {
            ops: ops,
            states: states,
            crcV2: crcV2,
            dSnap: dSnap,
            lRad: crcV2 + 2 * dSnap,
            lspin: lspin,
            reachedZero: (cur[0] === 0 && cur[1] === 0),
            formatted: l02Port.ops.format(ops)
          };
        }

        function createPianoWaveguide256() {
          var tbl = new Int32Array(256);
          for (var m = 0; m < 256; m++) {
            var p = m * 64;
            // 1/7 felt-hammer strike profile: rich 1st..6th partials, 7th strike-node suppressed, 0 PRNG jitter
            var harm = Math.trunc((
              sin16384(p) * 560 +
              sin16384((p * 2) & 16383) * 290 +
              sin16384((p * 3) & 16383) * 175 +
              sin16384((p * 4) & 16383) * 104 +
              sin16384((p * 5) & 16383) * 58 +
              sin16384((p * 6) & 16383) * 32
            ) / 1024);
            tbl[m] = Math.max(-1024, Math.min(1024, harm));
          }
          return tbl;
        }

        // Physical Karplus-Strong Triangular Steel-String Pluck + Magnetic Pickup Aperture Comb (Strat L/4, Pos-4 Dual-Coil, PAF Dual-Bobbin)
        function createPickupWaveguide256(voiceIdx, pickupModeIn, optPickAngle, optPickPosDelta) {
          var pickupMode = Math.max(0, Math.min(2, Math.trunc(pickupModeIn === undefined ? 1 : pickupModeIn)));
          var isUpstroke = Math.trunc(optPickAngle || 0) === 1;
          var pickDelta = Math.max(-3, Math.min(3, Math.trunc(optPickPosDelta || 0))) * 3;
          var basePickPos = pickupMode === 1 ? 42 : (pickupMode === 2 ? 36 : 30);
          var pickPos = Math.max(16, Math.min(78, basePickPos + (isUpstroke ? 6 : 0) + ((voiceIdx & 3) * 2) + pickDelta));
          var tri = new Int32Array(256);
          for (var m = 0; m < 256; m++) {
            if (m <= pickPos) {
              tri[m] = -1024 + Math.trunc((m * 2048) / pickPos);
            } else {
              tri[m] = 1024 - Math.trunc(((m - pickPos) * 2048) / (256 - pickPos));
            }
          }
          // 1 mm Tortex plectrum bevel (symmetric 3/5-tap rounding prevents Nyquist foldover while preserving H1..H18 steel zing)
          var disp = new Int32Array(256);
          for (var b = 0; b < 256; b++) {
            var bm2 = tri[(b + 254) & 255], bm1 = tri[(b + 255) & 255], b0 = tri[b], bp1 = tri[(b + 1) & 255], bp2 = tri[(b + 2) & 255];
            disp[b] = isUpstroke
              ? Math.trunc((bm2 + bm1 * 3 + b0 * 4 + bp1 * 3 + bp2) / 12)
              : ((bm1 + b0 * 2 + bp1) >> 2);
          }

          var tbl = new Int32Array(256);
          var rawBuf = new Int32Array(256);
          var sumDC = 0;
          for (var n = 0; n < 256; n++) {
            var edgeVel = 0;
            var bodyFlux = disp[n] - disp[(n + 128) & 255]; // Antipodal fundamental string flux anchor
            if (pickupMode === 1) {
              // Neck Strat Single-Coil (L/4 = 64/256 Z[sqrt(2)] 45-deg node): H4 == H8 == 0 null, hollow woody bell + crisp steel snap
              var cNeck = disp[n] - disp[(n + 192) & 255];
              edgeVel = Math.trunc((cNeck * 680 + bodyFlux * 344) / 1024);
            } else if (pickupMode === 2) {
              // Pos-4 Neck (64) + Middle (42) Parallel Dual-Coil "Quack": authentic H3/H4 comb cancellation & glassy H5..H16 chime
              var cN = disp[n] - disp[(n + 192) & 255];
              var cM = disp[n] - disp[(n + 214) & 255];
              edgeVel = Math.trunc((((cN + cM) >> 1) * 760 + bodyFlux * 264) / 1024);
            } else {
              // Bridge PAF Dual-Bobbin Humbucker (span 34, dual 16-sample bobbin aperture integration): fat H1..H10 punch, smooth H14+ cancel
              var bA = disp[n] - disp[(n + 222) & 255];
              var bB = disp[(n + 240) & 255] - disp[(n + 206) & 255];
              edgeVel = Math.trunc((((bA + bB) >> 1) * 640 + bodyFlux * 384) / 1024);
            }
            // Alnico-V pole-piece quadratic reluctance stretch + subtle nickel-winding micro-grain
            var scaled = Math.trunc((edgeVel * 620) / 1024);
            var asym = scaled + Math.trunc((scaled * scaled) / 3584);
            var windJit = Math.trunc((prngOps.weyl2378(257 + voiceIdx * 73, n) - 1189) / 32);
            var wSample = asym + windJit;
            rawBuf[n] = wSample;
            sumDC += wSample;
          }
          var meanDC = Math.trunc(sumDC / 256);
          var maxAbs = 1;
          for (var c = 0; c < 256; c++) {
            rawBuf[c] -= meanDC;
            var aVal = Math.abs(rawBuf[c]);
            if (aVal > maxAbs) maxAbs = aVal;
          }
          for (var k = 0; k < 256; k++) {
            tbl[k] = Math.max(-1024, Math.min(1024, Math.trunc((rawBuf[k] * 940) / maxAbs)));
          }
          return tbl;
        }

        // Zero-phase symmetric steel-bridge Karplus reflection + Lax-Wendroff Euler-Bernoulli stiffness phase dispersion:
        // Uses zero-centered Math.trunc division + per-cycle 0-DC ring balance (|dcSum| < 256) + biharmonic (-u_xxxx) L2 stability (|H(theta)| <= 1, 0.00-cent H1 lock)!
        function stepSteelGuitarCycle(srcTbl, dstTbl, dampBps, brightAlpha10, optStiffQ10) {
          var damp = Math.trunc(dampBps || 9958);
          var alpha = Math.max(24, Math.min(360, Math.trunc(brightAlpha10 || 128)));
          var stiff = Math.max(0, Math.min(72, Math.trunc(optStiffQ10 === undefined ? 28 : optStiffQ10)));
          var stiffQ = stiff > 0 ? Math.max(2, (stiff * stiff) >> 6) : 0;
          var sumOut = 0;
          for (var m = 0; m < 256; m++) {
            var um2 = srcTbl[(m + 254) & 255];
            var um1 = srcTbl[(m + 255) & 255];
            var u0 = srcTbl[m];
            var up1 = srcTbl[(m + 1) & 255];
            var up2 = srcTbl[(m + 2) & 255];
            var disp = u0 + Math.trunc(((um1 + up1 - (u0 << 1)) * alpha) / 2048);
            if (stiff > 0) {
              var d3 = (up2 - (up1 << 1) + (um1 << 1) - um2);
              var d4 = (up2 - (up1 << 2) + 6 * u0 - (um1 << 2) + um2);
              disp += Math.trunc((d3 * stiff - d4 * stiffQ) / 1024);
            }
            var y = Math.trunc((disp * damp) / 10000);
            dstTbl[m] = y;
            sumOut += y;
          }
          var meanShift = Math.trunc(sumOut / 256);
          if (meanShift !== 0) {
            for (var z = 0; z < 256; z++) dstTbl[z] -= meanShift;
          }
        }

        // Exact zero-float 4-string electric bass spectrum (E1=412 tenths .. G2=980 tenths):
        // H1 fundamental dominant across all 4 strings, 1/5-scale H5 pluck-node notch, zero-mean centered table
        function createBassWaveguide256(freqTenthsIn) {
          var fT = Math.max(320, Math.min(2400, Math.trunc(freqTenthsIn || 734)));
          var tiltQ10 = Math.max(0, Math.min(1024, Math.trunc(((fT - 412) * 1024) / 568)));
          var h1 = 680 - Math.trunc((140 * tiltQ10) / 1024);
          var h2 = 310 + Math.trunc((130 * tiltQ10) / 1024);
          var h3 = 180 + Math.trunc((90 * tiltQ10) / 1024);
          var h4 = 95 + Math.trunc((35 * tiltQ10) / 1024);
          var h5 = 36;
          var tbl = new Int32Array(256);
          var rawBuf = new Int32Array(256);
          var sumDC = 0;
          for (var m = 0; m < 256; m++) {
            var p = m * 64;
            var sig = Math.trunc((
              sin16384(p) * h1 +
              sin16384((p * 2) & 16383) * h2 +
              sin16384((p * 3) & 16383) * h3 +
              sin16384((p * 4) & 16383) * h4 +
              sin16384((p * 5) & 16383) * h5
            ) / 1448);
            rawBuf[m] = sig;
            sumDC += sig;
          }
          var meanDC = Math.trunc(sumDC / 256);
          for (var k = 0; k < 256; k++) {
            tbl[k] = Math.max(-1024, Math.min(1024, rawBuf[k] - meanDC));
          }
          return tbl;
        }

        // Rosenberg Glottal Vocal-Fold Pulse Table (vocal-chords-morphagene-reel-26171): warm -12 dB/oct H1..H8 human choir excitation
        function createVocalGlottal256() {
          var tbl = new Int32Array(256);
          var rawBuf = new Int32Array(256);
          var sumDC = 0;
          for (var m = 0; m < 256; m++) {
            var p = m * 64;
            var sig = Math.trunc((
              sin16384(p) * 520 +
              sin16384((p * 2) & 16383) * 390 +
              sin16384((p * 3) & 16383) * 270 +
              sin16384((p * 4) & 16383) * 185 +
              sin16384((p * 5) & 16383) * 128 +
              sin16384((p * 6) & 16383) * 86 +
              sin16384((p * 7) & 16383) * 56 +
              sin16384((p * 8) & 16383) * 36
            ) / 1280);
            rawBuf[m] = sig;
            sumDC += sig;
          }
          var meanDC = Math.trunc(sumDC / 256);
          for (var k = 0; k < 256; k++) {
            tbl[k] = Math.max(-1024, Math.min(1024, rawBuf[k] - meanDC));
          }
          return tbl;
        }

        // Right-Thumb Artificial Pinch-Harmonic Waveguide (iron-in-the-rain-2-574111 0:14): suppresses H1 fundamental, screams on H3/H4/H5!
        function createPinchHarmonicWaveguide256(voiceIdx) {
          var tbl = new Int32Array(256);
          var rawBuf = new Int32Array(256);
          var sumDC = 0;
          for (var m = 0; m < 256; m++) {
            var p = m * 64;
            var sig = Math.trunc((
              sin16384(p) * 72 +
              sin16384((p * 2) & 16383) * 210 +
              sin16384((p * 3) & 16383) * 580 +
              sin16384((p * 4) & 16383) * 440 +
              sin16384((p * 5) & 16383) * 250 +
              sin16384((p * 6) & 16383) * 130
            ) / 1180);
            var jit = Math.trunc((prngOps.weyl2378(311 + voiceIdx * 59, m) - 1189) / 28);
            var w = sig + jit;
            rawBuf[m] = w;
            sumDC += w;
          }
          var meanDC = Math.trunc(sumDC / 256);
          for (var k = 0; k < 256; k++) {
            tbl[k] = Math.max(-1024, Math.min(1024, rawBuf[k] - meanDC));
          }
          return tbl;
        }

        function resolveAutoPickupMode(distCfg, waveMode) {
          if (distCfg) {
            // Warm Class-A clean/blues (topology 1) uses Strat Neck L/4; JCM800, Big-Muff & DS-1 leads use Bridge PAF Humbucker (0 hollow reed honk!)
            if (distCfg.topology === 1 && distCfg.driveIdx <= 3) return 1;
            return 0;
          }
          if (waveMode === "chorus") return 2; // Pos-4 Quack
          if (waveMode === "tube") return 1; // Strat Neck L/4
          return 0; // Bridge Humbucker for Fuzz / Wall-Fuzz / Palm
        }

        // Precomputed 256-slot Dispersed-Phase 1/n Steel-Wire Modal Pluck Tables (O(dLen) startup -> CLASS-29 < 3.5s, 0 NES pulse corners!):
        function renderStudioInstrumentInt24(freqTenthsArr, durationMs, mode, gainBps, panBias, optArtic) {
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durationMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nV = freqTenthsArr ? freqTenthsArr.length : 0;
          if (nV === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };
          var artic = optArtic || {};
          if (mode === "dqf_dist" || mode === "tube" || mode === "fuzz" || mode === "wall_fuzz" || mode === "palm" || mode === "chorus" || mode === "wah") {
            // Unified 24-Bit Ideal-Ideal Analytical Fourier Guitar + Dedicated 4x12 Mic Staging (FS101008D03 -> RA1 24-bit EL34 + 128-tap Wasm Cab):
            // Every guitar track uses the EXACT SAME Pure Ideal Guitar wave and differs strictly by amp gain & microphone placement!
            var isPalmGtr = Boolean(mode === "palm" || artic.palmMute);
            var isLegatoGtr = Boolean(!isPalmGtr && artic.legatoSlur);
            var hasExplicitDist = (artic.distCode !== undefined && artic.distCode > 0);
            var distCfgGtr = (mode === "dqf_dist" || hasExplicitDist)
              ? distOps.decodeDist13(artic.distCode || distOps.encodeDist13(distOps.DISTORTION_PRESETS_6[0]))
              : null;
            var isCleanGtr = Boolean(!isPalmGtr && (mode === "chorus" || (distCfgGtr && distCfgGtr.topology === 1 && distCfgGtr.driveIdx <= 2)));
            var effDriveIdx = distCfgGtr
              ? distCfgGtr.driveIdx
              : (isCleanGtr ? 1 : (mode === "tube" ? 3 : (mode === "wall_fuzz" ? 6 : 5)));
            var isLeadMicGtr = Boolean(artic.isLeadMic || (!isCleanGtr && !isPalmGtr && nV === 1));
            return raOps.renderIdealGuitarMikedInt24(freqTenthsArr, durationMs, {
              palmMute: isPalmGtr,
              legatoSlur: isLegatoGtr,
              isClean: isCleanGtr,
              isLeadMic: isLeadMicGtr,
              driveIdx: effDriveIdx,
              panBias: panBias,
              gainBps: gainBps,
              velQ10: Math.max(380, Math.min(1024, Math.trunc(artic.velQ10 || 900))),
              slideFromTenths: artic.slideFromTenths > 0 ? Math.trunc(artic.slideFromTenths) : 0,
              rollSamples: artic.rollSamples,
              fretMute: Boolean(artic.fretMute),
              fsCode12: artic.fsCode12,
              vfCode12: artic.vfCode12
            });
          }
          var isPiano = (mode === "piano_grand");
          var isRhodes = (mode === "ep_rhodes");
          var isChoir = (mode === "vocal_choir");
          var isCart = (mode === "dqf_dist");
          var isPalmCart = Boolean(isCart && artic.palmMute);
          var isLegatoSlur = Boolean(isCart && !isPalmCart && artic.legatoSlur);
          var isPinch = Boolean(isCart && !isPalmCart && artic.pinchHarmonic);
          var distCfg = isCart ? distOps.decodeDist13(artic.distCode || distOps.encodeDist13(distOps.DISTORTION_PRESETS_6[0])) : null;
          var distRig = isCart ? distOps.createRigState() : null;
          var cartPickup = (artic.pickupMode !== undefined && artic.pickupMode >= 0)
            ? Math.trunc(artic.pickupMode)
            : resolveAutoPickupMode(distCfg, mode);
          var slideFromT = (isCart && artic.slideFromTenths > 0) ? Math.trunc(artic.slideFromTenths) : 0;
          var isObliqueBend = Boolean(isCart && artic.obliqueBend && nV >= 2 && slideFromT > 0);
          var slideSamples = slideFromT > 0
            ? Math.min(Math.trunc((nSamples * (isObliqueBend ? 3 : 1)) / (isObliqueBend ? 5 : 3)), Math.trunc((SAMPLE_RATE * (isObliqueBend ? 112 : 52)) / 1000))
            : 0;
          var pickAngle = Math.trunc(artic.pickAngle || 0);
          var maxGuitarRakeStep = nV > 1 ? Math.max(0, Math.trunc(Math.trunc(nSamples / 4) / (nV - 1))) : 0;
          var isCleanClassAChord = Boolean(isCart && distCfg && distCfg.topology === 1 && distCfg.driveIdx <= 2 && nV >= 3);
          var defaultCartRake = (nV > 1 && slideSamples === 0)
            ? Math.min(maxGuitarRakeStep, isCleanClassAChord ? 240 : ((distCfg && distCfg.driveIdx >= 4) ? 340 : 560))
            : 0;
          var rollStep = (isPiano || isRhodes)
            ? (artic.rollSamples !== undefined ? Math.trunc(artic.rollSamples) : (nV > 1 ? 320 : 0))
            : (isCart ? (artic.rollSamples !== undefined ? Math.trunc(artic.rollSamples) : defaultCartRake) : 0);
          var velQ10 = Math.max(380, Math.min(1024, Math.trunc(artic.velQ10 || 900)));
          var fretMute = Boolean(isCart && artic.fretMute);
          var pickCombShift = isCart ? Math.max(-3, Math.min(3, Math.trunc(artic.pickCombShift || 0))) : 0;
          var residualCarry10 = isLegatoSlur ? 184 : ((isCart && artic.residualCarry) ? 123 : 0); // 18% warm string carry on hammer-on/pull-off slurs, 12% on sparse outros
          var phC = new Int32Array(nV), phL = new Int32Array(nV), phR = new Int32Array(nV);
          var incC = new Int32Array(nV), incL = new Int32Array(nV), incR = new Int32Array(nV);
          var incStart = slideSamples > 0 ? new Int32Array(nV) : null;
          var onset = new Int32Array(nV);
          var hamEnv14 = new Int32Array(nV), fastEnv14 = new Int32Array(nV), slowEnv14 = new Int32Array(nV);
          var strEnv20 = new Int32Array(nV), strEnvH20 = new Int32Array(nV);
          var chirpEnv14 = new Int32Array(nV);
          var strDampBps = new Int32Array(nV), strBright10 = new Int32Array(nV), strStiff10 = new Int32Array(nV);
          var wgA = [], wgB = [], wgFlip = new Uint8Array(nV);
          var ksRingV = isCart ? [] : null, ksRingH = isCart ? [] : null;
          var ksMaskArr = isCart ? new Int32Array(nV) : null;
          var ksPtrV = isCart ? new Int32Array(nV) : null, ksPtrH = isCart ? new Int32Array(nV) : null;
          var ksPeriodQ10 = isCart ? new Int32Array(nV) : null, ksStartPeriodQ10 = (isCart && slideSamples > 0) ? new Int32Array(nV) : null;
          var ksFracApV = isCart ? new Int32Array(nV) : null, ksFracApH = isCart ? new Int32Array(nV) : null;
          var ksLpV = isCart ? new Int32Array(nV) : null, ksLpH = isCart ? new Int32Array(nV) : null;
          var ksApInV = isCart ? new Int32Array(nV) : null, ksApOutV = isCart ? new Int32Array(nV) : null;
          var ksApInH = isCart ? new Int32Array(nV) : null, ksApOutH = isCart ? new Int32Array(nV) : null;
          var ksGain14V = isCart ? new Int32Array(nV) : null, ksGain14H = isCart ? new Int32Array(nV) : null;
          var ksDamp10 = isCart ? new Int32Array(nV) : null, ksStiff10 = isCart ? new Int32Array(nV) : null;
          var ksPickTapRatio10 = isCart ? new Int32Array(nV) : null;
          var ksPluckDrive14 = isCart ? new Int32Array(nV) : null, ksNoiseLp = isCart ? new Int32Array(nV) : null;
          var ksAttackCrest14 = isCart ? new Int32Array(nV) : null;
          var ksSympPh24 = isCart ? new Int32Array(nV) : null, ksSympInc24 = isCart ? new Int32Array(nV) : null, ksSympEnv14 = isCart ? new Int32Array(nV) : null;
          var useDualTake = Boolean(isCart && nV <= 2 && nSamples >= 3600);
          var doubleTrackDelaySmp = (isCart && nV === 1 && !isPalmCart) ? 216 : 96; // 4.5 ms human studio double-track pocket between Take L and Take R!
          var takeRDelayRing = useDualTake ? new Int32Array(256) : null;
          var takeRDelayPtr = 0;
          var wgDamp = isPiano ? 9974 : (isCart && distCfg ? (distOps.DIST_WG_DAMP_4[distCfg.sustainComp] || 9962) : 9954);
          var baseTbl = isPiano ? createPianoWaveguide256() : (isChoir ? createVocalGlottal256() : null);
          var isMuffDouble = Boolean(isCart && distCfg && distCfg.topology === 4);
          for (var v = 0; v < nV; v++) {
            var fTenthsV = Math.max(300, Math.trunc(freqTenthsArr[v] || 2200));
            var step = Math.trunc((fTenthsV * 16777216) / (SAMPLE_RATE * 10));
            incC[v] = step;
            incL[v] = isCart ? (step + Math.max(1, step >> 9)) : (step - Math.max(1, step >> 11));
            incR[v] = step + Math.max(1, step >> (isMuffDouble ? 9 : 10));
            if (incStart) {
              var sT = v === 0
                ? slideFromT
                : (isObliqueBend ? fTenthsV : Math.max(80, Math.trunc((fTenthsV * slideFromT) / Math.max(1, freqTenthsArr[0]))));
              incStart[v] = Math.trunc((sT * 16777216) / (SAMPLE_RATE * 10));
              if (ksStartPeriodQ10) {
                ksStartPeriodQ10[v] = Math.max(12288, Math.min(2000 * 1024, Math.trunc((SAMPLE_RATE * 10 * 1024) / Math.max(250, sT))));
              }
            }
            phL[v] = ((v + 1) * 2097152) & 16777215;
            phR[v] = ((v + 2) * 3145728) & 16777215;
            onset[v] = ((isCart && pickAngle < 0) ? (nV - 1 - v) : v) * rollStep;
            hamEnv14[v] = 16384;
            fastEnv14[v] = 16384;
            slowEnv14[v] = 16384;
            strEnv20[v] = 1048576;
            strEnvH20[v] = 819200;
            chirpEnv14[v] = isLegatoSlur ? 6400 : 16384;
            var compSustain = (distCfg && distCfg.sustainComp !== undefined) ? distCfg.sustainComp : 2;
            var isCleanTopology = Boolean(distCfg && distCfg.topology === 1 && distCfg.driveIdx <= 2);
            var cleanRingBonus = isCleanTopology ? 20 : 0;
            strDampBps[v] = Math.min(isCleanTopology ? 9984 : 9972, 9932 + compSustain * 6 + cleanRingBonus + Math.min(20, Math.trunc(fTenthsV / 320)));
            strBright10[v] = Math.max(30, 114 - Math.min(76, Math.trunc(fTenthsV / 95)));
            strStiff10[v] = Math.max(20, Math.min(72, 26 + Math.trunc(fTenthsV / 120)));
            if (isPiano || isChoir) {
              wgA.push(Int32Array.from(baseTbl));
              wgB.push(new Int32Array(256));
            } else if (isCart) {
              // CLASS-32 True Pitch-Period Dispersive Modal-Plucked Karplus-Strong Guitar String (0 piecewise-triangle -> NES 12.5% pulse derivative!):
              var perQ10 = Math.max(12288, Math.min(2000 * 1024, Math.trunc((SAMPLE_RATE * 10 * 1024) / fTenthsV)));
              var dLen = Math.max(12, Math.min(1980, perQ10 >> 10));
              var maxStartD = ksStartPeriodQ10 ? (ksStartPeriodQ10[v] >> 10) : dLen;
              var needRing = Math.max(dLen, maxStartD) + 16;
              var ringPow2 = 64;
              while (ringPow2 < needRing && ringPow2 < 2048) ringPow2 <<= 1;
              var ringMaskHere = ringPow2 - 1;
              ksMaskArr[v] = ringMaskHere;
              ksPeriodQ10[v] = perQ10;
              // Real plucked electric guitar decay: crisp initial attack + warm singing body (clean chords ring longer for CLASS-27 let-ring beds!)
              var tauStrSamples = isPalmCart
                ? (9200 + compSustain * 2200)
                : (isCleanTopology ? (125000 + compSustain * 30000) : (64000 + compSustain * 22000));
              ksGain14V[v] = 16384 - Math.max(1, Math.trunc((dLen * 16384) / tauStrSamples));
              ksGain14H[v] = 16384 - Math.max(1, Math.trunc((dLen * 16384) / Math.trunc((tauStrSamples * 135) / 100)));
              // Wooden bridge-saddle HF absorption (CLASS-32): crisp metallic pick snap at 0..35 ms that darkens 3.5..9 kHz buzz -20 dB into warm woody H1..H4 sustain by 90 ms!
              // Plain unwrapped steel strings (>= 245 Hz, nV === 1) receive extra Neck-PAF tone-pot warmth + 1/4-L 4th-harmonic kazoo null so high leads sing like a creamy tube humbucker!
              var isHighSingleLead = Boolean(nV === 1 && !isPalmCart && !isPinch && fTenthsV >= 2450);
              var pickHardness = Math.trunc(((velQ10 - 380) * 14) / 644);
              var baseBridgeDamp = isPalmCart ? 425 : (isPinch ? 92 : (isLegatoSlur ? 310 : (isCleanTopology ? 188 : (isHighSingleLead ? 355 : 238))));
              ksDamp10[v] = Math.max(84, Math.min(isPalmCart ? 490 : 465, baseBridgeDamp + Math.trunc(dLen / 5) - pickHardness * 3));
              // Steel-core allpass stiffness dispersion coefficient (Q10 negative allpass stretches upper partials organically)
              ksStiff10[v] = -Math.max(165, Math.min(435, 185 + Math.trunc(32000 / Math.max(24, dLen))));
              // Physical magnetic pickup aperture tap ratio along string length L (Neck PAF 1/4 L = 256 nulls harsh 4th harmonic on >=245 Hz single-note leads; Bridge PAF ~1/7 L on low riffs!)
              var baseTap10 = isPinch ? 512 : (isPalmCart ? 128 : (isHighSingleLead ? 256 : (cartPickup === 1 ? 256 : (cartPickup === 2 ? 204 : 146))));
              ksPickTapRatio10[v] = Math.max(92, Math.min(512, baseTap10 + pickCombShift * 18 + (pickAngle === 1 ? 14 : 0)));
              ksPluckDrive14[v] = isLegatoSlur ? 5400 : 16384;
              ksAttackCrest14[v] = isLegatoSlur ? 6800 : 16384;
              // Sympathetic palm-damped lower-wound-string brush (~68 ms sub-fifth / sub-octave chunk into 12AX7 tube grid -> real wood/metal guitar intermod crunch!)
              var sympTenths = fTenthsV >= 2200 ? Math.trunc(fTenthsV / 2) : Math.trunc((fTenthsV * 2) / 3);
              ksSympInc24[v] = Math.trunc((Math.max(360, sympTenths) * 16777216) / (SAMPLE_RATE * 10));
              ksSympPh24[v] = ((v + 1) * 4194304) & 16777215;
              ksSympEnv14[v] = (nV === 1 && !isCleanTopology && !isLegatoSlur) ? 16384 : 0;
              var ringV = new Int32Array(ringPow2);
              var ringH = useDualTake ? new Int32Array(ringPow2) : null;
              // O(dLen) resampling of precomputed Dispersed-Phase 1/n Steel-Wire Modal Pluck Table + wound-wire micro-texture (13x faster note init for CLASS-29!):
              var seedState = (2166136261 ^ Math.imul(fTenthsV + v * 977, 16777619) ^ Math.imul((cartPickup + 1) * 131, 2246822519)) >>> 0;
              var lpN1 = 0, lpN2 = 0, sumInitV = 0, sumInitH = 0;
              var wireTexGain = isPalmCart ? 230 : (isLegatoSlur ? 80 : 175);
              var phaseShift256 = ((fTenthsV * 7 + v * 53 + (cartPickup + 1) * 29) & 255);
              for (var sIdx = 0; sIdx < dLen; sIdx++) {
                var qPos = Math.trunc((sIdx * 16384) / dLen);
                var idx0 = ((qPos >> 6) + phaseShift256) & 255;
                var frac6 = qPos & 63;
                var accModV = 0, accModH = 0;
                if (isPinch) {
                  accModV = Math.trunc((sin16384((qPos * 3) & 16383) * 560 + sin16384((qPos * 4) & 16383) * 390) / 1024);
                  accModH = accModV;
                } else {
                  var m0V = STEEL_MODAL_V256[idx0], m1V = STEEL_MODAL_V256[(idx0 + 1) & 255];
                  accModV = m0V + (((m1V - m0V) * frac6) >> 6);
                  if (useDualTake) {
                    var m0H = STEEL_MODAL_H256[idx0], m1H = STEEL_MODAL_H256[(idx0 + 1) & 255];
                    accModH = m0H + (((m1H - m0H) * frac6) >> 6);
                  }
                }
                seedState = prngPort.stepFwd(seedState);
                var nRaw = ((prngOps.mixU32(seedState) & 2047) - 1024);
                lpN1 += ((nRaw - lpN1) * 340) >> 10;
                lpN2 += ((lpN1 - lpN2) * 340) >> 10;
                var excV = accModV + Math.trunc((lpN2 * wireTexGain) / 1024);
                ringV[sIdx] = excV;
                sumInitV += excV;
                if (useDualTake) {
                  var excH = accModH + Math.trunc((lpN1 * wireTexGain) / 1024);
                  ringH[sIdx] = excH;
                  sumInitH += excH;
                }
              }
              if (isLegatoSlur) {
                var firstSlV = ringV[0], prevSlV = ringV[dLen - 1];
                for (var slI = 0; slI < dLen; slI++) {
                  var nxtSlV = (slI + 1 < dLen) ? ringV[slI + 1] : firstSlV;
                  var curSlV = ringV[slI];
                  ringV[slI] = (prevSlV + (curSlV << 1) + nxtSlV) >> 2;
                  prevSlV = curSlV;
                }
              }
              var meanInitV = Math.trunc(sumInitV / dLen);
              var meanInitH = useDualTake ? Math.trunc(sumInitH / dLen) : 0;
              for (var zIdx = 0; zIdx < dLen; zIdx++) {
                ringV[zIdx] -= meanInitV;
                if (useDualTake) ringH[zIdx] -= meanInitH;
              }
              ksRingV.push(ringV);
              ksRingH.push(ringH);
              ksPtrV[v] = dLen & ringMaskHere;
              ksPtrH[v] = dLen & ringMaskHere;
            }
          }
          var atkSamples = isChoir
            ? Math.max(24, Math.min(Math.trunc(nSamples / 3), Math.trunc((SAMPLE_RATE * 92) / 1000)))
            : (isCart
              ? (isLegatoSlur ? Math.max(24, Math.trunc((SAMPLE_RATE * 46) / 10000)) : Math.max(12, Math.trunc((SAMPLE_RATE * 16) / 10000)))
              : Math.max(12, Math.trunc((SAMPLE_RATE * (isPiano ? 3 : 4)) / 1000)));
          var tailFade = fretMute
            ? Math.max(240, Math.trunc((SAMPLE_RATE * 24) / 1000))
            : Math.max(128, Math.trunc((SAMPLE_RATE * (isChoir ? 42 : 20)) / 1000));
          var normDiv = nV <= 1 ? 1024 : (nV === 2 ? 1448 : (nV === 3 ? 1774 : 2048));
          var hammerSvfL = { bp: 0, lp: 0, hp: 0 }, hammerSvfR = { bp: 0, lp: 0, hp: 0 };
          var choirF1L = { bp: 0, lp: 0, hp: 0 }, choirF2L = { bp: 0, lp: 0, hp: 0 }, choirF3L = { bp: 0, lp: 0, hp: 0 };
          var choirF1R = { bp: 0, lp: 0, hp: 0 }, choirF2R = { bp: 0, lp: 0, hp: 0 }, choirF3R = { bp: 0, lp: 0, hp: 0 };
          var breathEnv14 = 16384;
          // Passive magnetic pickup LC coil resonance (~2.15 kHz PAF Humbucker vs ~2.85 kHz Alnico Strat Single-Coil) + alder/mahogany body resonance
          // CLASS-31 Guard: Scale body/LC resonant peaks down when feeding high-gain tube stages (driveIdx >= 3) so 3 narrow SVF peaks never stack into a synth formant!
          var pickupLcSvfL = { bp: 0, lp: 0, hp: 0 }, pickupLcSvfR = { bp: 0, lp: 0, hp: 0 };
          var cableLpL = 0, cableLpR = 0;
          var bodyWoodSvf = { bp: 0, lp: 0, hp: 0 };
          var isDrivenCart = Boolean(isCart && distCfg && distCfg.driveIdx >= 3);
          var f0LeadTenths = Math.trunc(freqTenthsArr[0] || 2200);
          var isCreamyNeckLead = Boolean(isDrivenCart && nV === 1 && !isPalmCart && !isPinch && f0LeadTenths >= 2450);
          var cableCutQ10 = isPalmCart ? 460 : (isCreamyNeckLead ? 330 : 660);
          var bodyWoodGain = isPalmCart ? 235 : (isCreamyNeckLead ? 155 : (isDrivenCart ? 95 : 175));
          // CLASS-32 Anti-Cocked-Wah Pickup Filter: real passive PAF/Alnico coil resonance sits at 3.2..3.6 kHz (fQ10=392..418) on low crunch riffs,
          // and rolls down smoothly like a Les Paul Woman-Tone Neck PAF (~2.2 kHz soft warmth, low peak) on high >=245 Hz single-note leads so plain strings never buzz like a kazoo!
          var lcFreqQ10 = isCreamyNeckLead ? 285 : (cartPickup === 0 ? 392 : (cartPickup === 2 ? 418 : 406));
          var lcDampQ10 = isCreamyNeckLead ? 780 : (cartPickup === 0 ? (isDrivenCart ? 690 : 580) : (isDrivenCart ? 640 : 530));
          var lcPeakGain = isCreamyNeckLead ? 48 : (isDrivenCart ? (cartPickup === 0 ? 96 : 112) : (cartPickup === 0 ? 185 : 210));
          var cabHaasRing = new Int32Array(16), cabHaasPtr = 0, ribbonLpR = 0;
          var rhodesDcAccL = 0, rhodesDcAccR = 0;
          var firRing = new Int8Array(8), firPtr = 0, dcA = 0, dcB = 0;
          var rngPick = 2271560481, pickSnap14 = isLegatoSlur ? 4400 : 16384, woodSnap14 = isLegatoSlur ? 6200 : 16384, woodPh = 0, pickPrev = 0, pickBp = 0;
          var panL = panBias < 0 ? 1024 : (panBias > 0 ? 780 : 960);
          var panR = panBias > 0 ? 1024 : (panBias < 0 ? 780 : 960);
          var allowVib = Boolean(artic.allowVibrato);
          var autoSustainedFingerVib = Boolean(isCart && !allowVib && !isPinch && !fretMute && nV === 1 && nSamples >= Math.trunc((SAMPLE_RATE * 380) / 1000));
          var vibDelay = Math.trunc((SAMPLE_RATE * (allowVib ? 235 : 275)) / 1000);
          var vibRamp = Math.max(1, Math.trunc((SAMPLE_RATE * 185) / 1000));
          var postPunchEnv14 = 16384;
          var peak = 0;
          for (var i = 0; i < nSamples; i++) {
            var sumL = 0, sumR = 0, maxHam14 = 0, maxStrTail10 = 0;
            var slidePermil = 1000;
            if (slideSamples > 0 && i < slideSamples) {
              var remSl = slideSamples - i;
              var remPct = Math.trunc((remSl * 100) / slideSamples);
              slidePermil = 1000 - Math.trunc((remPct * remPct * remPct) / 1000);
            }
            var vibPpm = 0;
            if (isChoir) {
              var cVibDelay = Math.trunc((SAMPLE_RATE * 85) / 1000);
              if (i > cVibDelay) {
                var cAge = i - cVibDelay;
                var cScale10 = cAge < vibRamp ? Math.trunc((cAge * 1024) / vibRamp) : 1024;
                vibPpm = (sin256(Math.trunc((cAge * 1340) / SAMPLE_RATE) & 255) * cScale10) >> 10;
              }
            } else if (isCart && (allowVib || isPinch || autoSustainedFingerVib) && (nV === 1 || isPinch) && i > (isPinch ? Math.trunc((SAMPLE_RATE * 65) / 1000) : vibDelay)) {
              var vibAge = i - (isPinch ? Math.trunc((SAMPLE_RATE * 65) / 1000) : vibDelay);
              var vibScale10 = vibAge < vibRamp ? Math.trunc((vibAge * 1024) / vibRamp) : 1024;
              var vibRate = isPinch ? 1480 : (autoSustainedFingerVib ? 1160 : 1240);
              var rawVib = (sin256(Math.trunc((vibAge * vibRate) / SAMPLE_RATE) & 255) * vibScale10) >> 10;
              // Subtle delayed human finger vibrato (~10c) on held notes >=380ms; 0 vibrato on fast 8th/16th riffs!
              var vibDepth = isPinch ? 1450 : (allowVib ? 680 : 370);
              vibPpm = Math.trunc((rawVib * vibDepth) / 1024);
            }
            for (var k = 0; k < nV; k++) {
              var localI = i - onset[k];
              if (localI < 0) continue;
              if (isCart && localI === 0 && k > 0 && rollStep > 0) {
                // Re-excite plectrum transient as pick crosses each string (softer wrist-brush transient on clean Class-A chords so strings ring!)
                pickSnap14 = Math.max(pickSnap14, isCleanClassAChord ? 4200 : 8800);
                postPunchEnv14 = Math.max(postPunchEnv14, 11200);
              }
              var vAtk10 = localI < atkSamples ? Math.trunc((localI * 1024) / atkSamples) : 1024;
              var h14 = hamEnv14[k];
              if (h14 > maxHam14) maxHam14 = h14;
              var cInc = incC[k];
              if (incStart && slidePermil < 1000) {
                cInc = incStart[k] + Math.trunc(((incC[k] - incStart[k]) * slidePermil) / 1000);
              }
              // 14 ms plectrum string-tension pitch chirp (+10c -> 0c): physical steel wire stretched by pick release
              if (isCart && chirpEnv14[k] > 64 && slideSamples === 0) {
                var chirpScale = ((chirpEnv14[k] >> 4) * velQ10) >> 10;
                cInc += Math.trunc((cInc * chirpScale) / 152000);
                chirpEnv14[k] = (chirpEnv14[k] * 16215) >> 14;
              }
              var lInc = isCart
                ? (cInc + Math.max(1, cInc >> 9))
                : (cInc - Math.max(1, cInc >> (isChoir ? 9 : 11)));
              var rInc = cInc + Math.max(1, cInc >> (isChoir ? 8 : (isMuffDouble ? 9 : 10)));
              if (vibPpm !== 0) {
                var dInc = Math.trunc((cInc * vibPpm) / 122880);
                cInc += dInc; lInc += dInc; rInc += dInc;
              }
              var pC = (phC[k] >>> 10) & 16383;
              var pL = (phL[k] >>> 10) & 16383;
              var pR = (phR[k] >>> 10) & 16383;
              var vSigL = 0, vSigR = 0;
              if (isPiano) {
                var tbl = wgFlip[k] === 0 ? wgA[k] : wgB[k];
                var iC = pC >>> 6, fC = pC & 63;
                var sC = tbl[iC] + Math.trunc(((tbl[(iC + 1) & 255] - tbl[iC]) * fC) / 64);
                var iL = pL >>> 6, fL = pL & 63;
                var sL = tbl[iL] + Math.trunc(((tbl[(iL + 1) & 255] - tbl[iL]) * fL) / 64);
                var iR = pR >>> 6, fR = pR & 63;
                var sR = tbl[iR] + Math.trunc(((tbl[(iR + 1) & 255] - tbl[iR]) * fR) / 64);
                var knock = (sin16384((pC * 4) & 16383) * (h14 >> 4)) >> 11;
                var pEnv10 = ((fastEnv14[k] >> 4) * 380 + (slowEnv14[k] >> 4) * 644) >> 10;
                var rawPL = ((sC * 540 + sL * 364 + sR * 120) >> 10) + knock;
                var rawPR = ((sC * 540 + sR * 364 + sL * 120) >> 10) + knock;
                vSigL = (((rawPL * pEnv10) >> 10) * vAtk10) >> 10;
                vSigR = (((rawPR * pEnv10) >> 10) * vAtk10) >> 10;
                hamEnv14[k] = (h14 * 16180) >> 14;
                fastEnv14[k] = (fastEnv14[k] * 16372) >> 14;
                slowEnv14[k] = (slowEnv14[k] * 16382) >> 14;
              } else if (isRhodes) {
                var reed = (sin16384(pC) * 760 + sin16384((pC * 2) & 16383) * 264) >> 10;
                var tine = (((sin16384((pC * 4) & 16383) * 300 + sin16384((pC * 6) & 16383) * 190) >> 10) * (h14 >> 4)) >> 10;
                var rEnv10 = ((fastEnv14[k] >> 4) * 280 + (slowEnv14[k] >> 4) * 744) >> 10;
                var rRaw = ((((reed + tine) * rEnv10) >> 10) * vAtk10) >> 10;
                var rWarm = Math.trunc(((rRaw + 60) * 1360) / (920 + Math.abs(rRaw + 60))) - 83;
                vSigL = rWarm;
                vSigR = rWarm;
                hamEnv14[k] = (h14 * 16260) >> 14;
                fastEnv14[k] = (fastEnv14[k] * 16375) >> 14;
                slowEnv14[k] = (slowEnv14[k] * 16382) >> 14;
              } else if (isChoir) {
                var tblV = wgA[k];
                var ivC = pC >>> 6, fvC = pC & 63;
                var svC = tblV[ivC] + Math.trunc(((tblV[(ivC + 1) & 255] - tblV[ivC]) * fvC) / 64);
                var ivL = pL >>> 6, fvL = pL & 63;
                var svL = tblV[ivL] + Math.trunc(((tblV[(ivL + 1) & 255] - tblV[ivL]) * fvL) / 64);
                var ivR = pR >>> 6, fvR = pR & 63;
                var svR = tblV[ivR] + Math.trunc(((tblV[(ivR + 1) & 255] - tblV[ivR]) * fvR) / 64);
                var glotL = (svC * 440 + svL * 440 + svR * 144) >> 10;
                var glotR = (svC * 440 + svR * 440 + svL * 144) >> 10;
                vSigL = (glotL * vAtk10) >> 10;
                vSigR = (glotR * vAtk10) >> 10;
              } else {
                // Step True Pitch-Period Dispersive Dual-Take (Take L + Double-Tracked Take R) Karplus-Strong Steel Guitar Delay Lines:
                var ringVk = ksRingV[k], ringHk = ksRingH[k];
                var rMaskK = ksMaskArr[k];
                var wPtrV = ksPtrV[k] & rMaskK;
                var curPerQ10 = ksPeriodQ10[k];
                if (ksStartPeriodQ10 && slidePermil < 1000) {
                  curPerQ10 = ksStartPeriodQ10[k] + Math.trunc(((ksPeriodQ10[k] - ksStartPeriodQ10[k]) * slidePermil) / 1000);
                }
                if (chirpEnv14[k] > 64 && slideSamples === 0) {
                  var chScale = ((chirpEnv14[k] >> 4) * velQ10) >> 10;
                  curPerQ10 -= Math.trunc((curPerQ10 * chScale) / 138000);
                }
                if (vibPpm !== 0) {
                  curPerQ10 -= Math.trunc((curPerQ10 * vibPpm) / 122880);
                }
                // Nonlinear steel-wire tension modulation (large string excursion stretches steel core -> organic harmonic shimmer, 0 static clarinet reed!):
                var prevDispV = Math.abs(ksLpV[k]);
                if (prevDispV > 48) {
                  curPerQ10 -= Math.min(curPerQ10 >> 7, (prevDispV * (curPerQ10 >> 10)) >> 11);
                }
                curPerQ10 = Math.max(8192, Math.min(2000 * 1024, curPerQ10));
                // Exact 1st-Order Thiran Allpass Fractional Delay (deltaQ10 in [512..1535] -> |aQ10| <= 341, |H(e^jw)| === 1.000 from 0..24 kHz!)
                var dIntV = Math.max(6, (curPerQ10 - 512) >> 10);
                var deltaVQ10 = curPerQ10 - (dIntV << 10);
                var thCoeffV10 = Math.trunc(((1024 - deltaVQ10) * 1024) / (1024 + deltaVQ10));
                var x0V = ringVk[(wPtrV - dIntV) & rMaskK];
                var x1V = ringVk[(wPtrV - dIntV - 1) & rMaskK];
                var delV = x1V + Math.trunc((thCoeffV10 * (x0V - ksFracApV[k])) / 1024);
                ksFracApV[k] = delV;

                // 9 ms live plectrum-release friction & fret-wire graze into string delay loop
                var pluckInject = 0;
                if (ksPluckDrive14[k] > 64) {
                  rngPick = prngPort.stepFwd(rngPick);
                  var pNoise = ((prngOps.mixU32(rngPick) & 2047) - 1024);
                  ksNoiseLp[k] += ((pNoise - ksNoiseLp[k]) * (isPalmCart ? 290 : 420)) >> 10;
                  pluckInject = Math.trunc(((ksNoiseLp[k] * (ksPluckDrive14[k] >> 4)) * (isPalmCart ? 220 : (isLegatoSlur ? 110 : 280))) / (1024 * 1024));
                  ksPluckDrive14[k] = (ksPluckDrive14[k] * (isPalmCart ? 15100 : 15560)) >> 14;
                }

                // Wooden bridge-saddle HF absorption + nickel fret-crown asymmetric soft graze on initial pluck + steel-core stiffness allpass dispersion
                var dAlpha = ksDamp10[k];
                var brLpV = dAlpha <= 0 ? delV : (delV + Math.trunc(((ksLpV[k] - delV) * dAlpha) / 1024));
                if (brLpV < -360 && !isCleanTopology) {
                  // Nickel fret-plane boundary graze on downward string excursion adds organic metallic guitar growl during initial attack!
                  brLpV = -360 + Math.trunc(((brLpV + 360) * 620) / (620 - (brLpV + 360)));
                }
                ksLpV[k] = brLpV;
                var stCoeff = ksStiff10[k];
                var apV = ksApInV[k] + Math.trunc(((brLpV - ksApOutV[k]) * stCoeff) / 1024);
                ksApInV[k] = brLpV;
                ksApOutV[k] = apV;
                var nextV = Math.max(-2400, Math.min(2400, Math.trunc((apV * ksGain14V[k]) / 16384) + pluckInject));
                ringVk[wPtrV] = nextV;
                ksPtrV[k] = (wPtrV + 1) & rMaskK;

                var tapLag = Math.max(2, Math.trunc((dIntV * ksPickTapRatio10[k]) / 1024));
                var coilFluxV = (ringVk[wPtrV] + (ringVk[(wPtrV - 1) & rMaskK] << 1) + ringVk[(wPtrV - 2) & rMaskK]) >> 2;
                var tapV1 = (ringVk[(wPtrV - tapLag) & rMaskK] + ringVk[(wPtrV - tapLag - 1) & rMaskK]) >> 1;
                var pickupSigV = 0;
                if (cartPickup === 0) {
                  var bobSpan = Math.max(1, tapLag >> 2);
                  var tapV2 = ringVk[(wPtrV - tapLag - bobSpan) & rMaskK];
                  var combHumbuck = coilFluxV - ((tapV1 * 320 + tapV2 * 240) >> 10);
                  pickupSigV = Math.trunc((brLpV * 710 + combHumbuck * 370) / 1024);
                } else if (cartPickup === 2) {
                  var tapMid = ringVk[(wPtrV - Math.max(2, (tapLag * 3) >> 2)) & rMaskK];
                  var combQuack = coilFluxV - (((tapV1 + tapMid) * 290) >> 10);
                  pickupSigV = Math.trunc((brLpV * 680 + combQuack * 400) / 1024);
                } else {
                  var combNeck = coilFluxV - ((tapV1 * 520) >> 10);
                  pickupSigV = Math.trunc((brLpV * 750 + combNeck * 330) / 1024);
                }

                // Orthogonal Horizontal String Polarization H (+4.8 cents nut/bridge compliance split, induced simultaneously into pickup coil so 12AX7 clips V+H intermodulation!)
                var pickupSigH = pickupSigV;
                if (useDualTake && ringHk) {
                  var wPtrH = ksPtrH[k] & rMaskK;
                  var perHQ10 = Math.max(8192, curPerQ10 - Math.max(46, Math.trunc(curPerQ10 / 340)));
                  var dIntH = Math.max(6, (perHQ10 - 512) >> 10);
                  var deltaHQ10 = perHQ10 - (dIntH << 10);
                  var thCoeffH10 = Math.trunc(((1024 - deltaHQ10) * 1024) / (1024 + deltaHQ10));
                  var x0H = ringHk[(wPtrH - dIntH) & rMaskK];
                  var x1H = ringHk[(wPtrH - dIntH - 1) & rMaskK];
                  var delH = x1H + Math.trunc((thCoeffH10 * (x0H - ksFracApH[k])) / 1024);
                  ksFracApH[k] = delH;
                  var dAlphaH = Math.max(64, (dAlpha * 7) >> 3);
                  var brLpH = delH + Math.trunc(((ksLpH[k] - delH) * dAlphaH) / 1024);
                  if (brLpH < -380 && !isCleanTopology) {
                    brLpH = -380 + Math.trunc(((brLpH + 380) * 620) / (620 - (brLpH + 380)));
                  }
                  ksLpH[k] = brLpH;
                  var apH = ksApInH[k] + Math.trunc(((brLpH - ksApOutH[k]) * stCoeff) / 1024);
                  ksApInH[k] = brLpH;
                  ksApOutH[k] = apH;
                  var nextH = Math.max(-2400, Math.min(2400, Math.trunc((apH * ksGain14H[k]) / 16384) + Math.trunc(pluckInject / 2)));
                  ringHk[wPtrH] = nextH;
                  ksPtrH[k] = (wPtrH + 1) & rMaskK;
                  var tapLagH = Math.max(2, Math.trunc((dIntH * Math.min(512, ksPickTapRatio10[k] + 28)) / 1024));
                  var tapH1 = ringHk[(wPtrH - tapLagH) & rMaskK];
                  pickupSigH = Math.trunc((brLpH * 720 + (nextH - ((tapH1 * 480) >> 10)) * 360) / 1024);
                }

                // Bridge-coupled palm-damped wound-string resonance (~230 ms decay with 1st+2nd harmonic -> continuous woody tube intermodulation, 0 static periodic sawtooth!)
                var sympChunk = 0;
                if (ksSympEnv14[k] > 64) {
                  ksSympPh24[k] = (ksSympPh24[k] + ksSympInc24[k]) & 16777215;
                  var pSymp14 = (ksSympPh24[k] >>> 10) & 16383;
                  var sympWave = (sin16384(pSymp14) * 720 + sin16384((pSymp14 << 1) & 16383) * 304) >> 10;
                  sympChunk = Math.trunc((sympWave * (ksSympEnv14[k] >> 4) * (isPalmCart ? 275 : 155)) / (1024 * 1024));
                  ksSympEnv14[k] = (ksSympEnv14[k] * (isPalmCart ? 16305 : 16360)) >> 14;
                }

                // Pre-Amp Plucked-String Envelope (CLASS-32: +62% 50 ms pick-release crest & natural body decay BEFORE hitting 12AX7 grid!)
                var isCleanRing = Boolean(distCfg && distCfg.topology === 1 && distCfg.driveIdx <= 2);
                var strTauSamples = isCleanRing
                  ? (74000 + (distCfg.sustainComp || 2) * 18000)
                  : (22000 + ((distCfg && distCfg.sustainComp !== undefined ? distCfg.sustainComp : 2) * 8500));
                var strTauHSamples = Math.trunc((strTauSamples * 140) / 100);
                strEnv20[k] = Math.max(0, strEnv20[k] - Math.max(1, Math.trunc(strEnv20[k] / strTauSamples)));
                strEnvH20[k] = Math.max(0, strEnvH20[k] - Math.max(1, Math.trunc(strEnvH20[k] / strTauHSamples)));
                if (ksAttackCrest14[k] > 32) {
                  ksAttackCrest14[k] = (ksAttackCrest14[k] * (isPalmCart ? 16180 : 16316)) >> 14;
                }
                var envV10 = strEnv20[k] >> 10;
                var envH10 = strEnvH20[k] >> 10;
                var sustainTail10 = ((envV10 * 640) + (envH10 * 384)) >> 10;
                if (sustainTail10 > maxStrTail10) maxStrTail10 = sustainTail10;

                var preJackEnv10 = isCleanRing
                  ? (820 + ((sustainTail10 * 240) >> 10))
                  : (260 + ((sustainTail10 * 720) >> 10) + (((ksAttackCrest14[k] >> 4) * (isPalmCart ? 540 : 480)) >> 10));
                var effAtk10 = residualCarry10 > 0 ? Math.max(residualCarry10, vAtk10) : vAtk10;
                var velScale10 = 440 + ((velQ10 * 640) >> 10);
                if (useDualTake && takeRDelayRing) {
                  // Intra-Grid Dual-Polarization Coupling: BOTH Left and Right 12AX7 tube grids receive V+H+sympChunk simultaneously (Take R pocket-delayed 4.5 ms)!
                  var rawTakeL = Math.trunc((((pickupSigV * 680 + pickupSigH * 364) >> 10) + sympChunk) * velScale10 / 1024);
                  var rawTakeRNow = Math.trunc((((pickupSigH * 680 + pickupSigV * 364) >> 10) + ((sympChunk * 3) >> 2)) * velScale10 / 1024);
                  var sigLPre = (Math.trunc((rawTakeL * preJackEnv10) / 1024) * effAtk10) >> 10;
                  var sigRPre = (Math.trunc((rawTakeRNow * preJackEnv10) / 1024) * effAtk10) >> 10;
                  if (k === 0) {
                    var delayedR = takeRDelayRing[(takeRDelayPtr + 256 - doubleTrackDelaySmp) & 255];
                    takeRDelayRing[takeRDelayPtr] = sigRPre;
                    takeRDelayPtr = (takeRDelayPtr + 1) & 255;
                    vSigL = sigLPre;
                    vSigR = localI >= doubleTrackDelaySmp ? delayedR : ((sigRPre * residualCarry10) >> 10);
                  } else {
                    vSigL = sigLPre;
                    vSigR = sigRPre;
                  }
                } else {
                  var rawChord = Math.trunc((pickupSigV * velScale10) / 1024);
                  var chordWire = (Math.trunc((rawChord * preJackEnv10) / 1024) * effAtk10) >> 10;
                  vSigL = chordWire;
                  vSigR = chordWire;
                }
              }
              sumL += vSigL;
              sumR += vSigR;
              var nxtC = phC[k] + cInc;
              if (isPiano && nxtC >= 16777216) {
                if (wgFlip[k] === 0) { stepWaveguideIntoL01(wgA[k], wgB[k], wgDamp); wgFlip[k] = 1; }
                else { stepWaveguideIntoL01(wgB[k], wgA[k], wgDamp); wgFlip[k] = 0; }
              }
              phC[k] = nxtC & 16777215;
              phL[k] = (phL[k] + lInc) & 16777215;
              phR[k] = (phR[k] + rInc) & 16777215;
            }
            var avgL = Math.trunc((sumL * 1024) / normDiv);
            var avgR = Math.trunc((sumR * 1024) / normDiv);
            if (isPiano) {
              var fCutQ10 = 118 + Math.trunc((((maxHam14 >> 4) * 230 * velQ10) >> 10) / 1024);
              dspOps.stepSvfQ10(avgL, hammerSvfL, fCutQ10, 420);
              dspOps.stepSvfQ10(avgR, hammerSvfR, fCutQ10 + 4, 420);
              avgL = hammerSvfL.lp;
              avgR = hammerSvfR.lp;
              var mono20 = Math.max(-20, Math.min(20, Math.trunc((avgL + avgR) / 88)));
              var old20 = firRing[firPtr];
              firRing[firPtr] = mono20;
              firPtr = (firPtr + 1) & 7;
              var na = 4 * dcB - 2 * dcA + 3 * mono20 - 860928 * old20;
              var nb = 2 * dcA - 2 * dcB - 2 * mono20 + 608768 * old20;
              dcA = na; dcB = nb;
              var sbQ10 = projectDc8PellQ10([dcA, dcB], 44);
              avgL = (((avgL * 640 + sbQ10 * 384) >> 10) * velQ10) >> 10;
              avgR = (((avgR * 640 + sbQ10 * 384) >> 10) * velQ10) >> 10;
            } else if (isRhodes) {
              // Q18 DC re-centering removes dynamic -60 Q10 bias shift from asymmetric +60/-83 suitcase tube preamp under loud chords
              var rDcL = dspOps.stepDcBlockQ18(avgL, rhodesDcAccL);
              var rDcR = dspOps.stepDcBlockQ18(avgR, rhodesDcAccR);
              rhodesDcAccL = rDcL[1];
              rhodesDcAccR = rDcR[1];
              var trem = sin256(Math.trunc((i * 1024) / SAMPLE_RATE) & 255);
              var gL = 880 + ((trem * 144) >> 10);
              var gR = 880 - ((trem * 144) >> 10);
              avgL = (((rDcL[0] * gL) >> 10) * velQ10) >> 10;
              avgR = (((rDcR[0] * gR) >> 10) * velQ10) >> 10;
            } else if (isChoir) {
              // SATB Human Vocal Choir Formant Morph ("Haaa -> Oooo" across F1=730->450 Hz, F2=1140->840 Hz, F3=2600->2350 Hz + soft "Hhh" breath!)
              var morphQ10 = Math.min(1024, Math.trunc((i * 1024) / Math.max(1, nSamples)));
              var f1Cut = 100 - ((38 * morphQ10) >> 10);
              var f2Cut = 156 - ((42 * morphQ10) >> 10);
              var f3Cut = 338 - ((32 * morphQ10) >> 10);
              var breathL = 0, breathR = 0;
              if (breathEnv14 > 64) {
                rngPick = prngPort.stepFwd(rngPick);
                var bMix = prngOps.mixU32(rngPick);
                var bAir = (((bMix & 1023) - 512) * (breathEnv14 >> 4)) >> 10;
                var bAtk = i < 32 ? Math.trunc((i * 1024) / 32) : 1024;
                breathL = (((bAir * 130) >> 10) * bAtk) >> 10;
                breathR = (((-bAir * 130) >> 10) * bAtk) >> 10;
                breathEnv14 = (breathEnv14 * 16270) >> 14;
              }
              var vInL = avgL + breathL;
              var vInR = avgR + breathR;
              dspOps.stepSvfQ10(vInL, choirF1L, f1Cut, 290);
              dspOps.stepSvfQ10(vInL, choirF2L, f2Cut, 320);
              dspOps.stepSvfQ10(vInL, choirF3L, f3Cut, 360);
              dspOps.stepSvfQ10(vInR, choirF1R, f1Cut + 3, 290);
              dspOps.stepSvfQ10(vInR, choirF2R, f2Cut - 4, 320);
              dspOps.stepSvfQ10(vInR, choirF3R, f3Cut + 5, 360);
              var vowL = ((choirF1L.bp * 620 + choirF2L.bp * 440 + choirF3L.bp * 240 + choirF1L.lp * 220) >> 10);
              var vowR = ((choirF1R.bp * 620 + choirF2R.bp * 440 + choirF3R.bp * 240 + choirF1R.lp * 220) >> 10);
              avgL = ((Math.trunc((vowL * 1320) / (920 + Math.abs(vowL))) * velQ10) >> 10);
              avgR = ((Math.trunc((vowR * 1320) / (920 + Math.abs(vowR))) * velQ10) >> 10);
            } else if (isCart && distRig && distCfg) {
              // Mono-coherent Tortex plectrum chirp (~1.9 kHz, 2.5 ms) + 255 Hz mahogany/alder neck-joint wood thunk (9 ms)
              var pickAtk10 = i < 16 ? Math.trunc((i * 1024) / 16) : 1024;
              var monoTransient = 0;
              if (pickSnap14 > 64) {
                rngPick = prngPort.stepFwd(rngPick);
                var mixedPick = prngOps.mixU32(rngPick);
                var rawPick = (((mixedPick & 1023) - 512) * (pickSnap14 >> 4)) >> 10;
                var pickDiff = rawPick - pickPrev;
                pickPrev = rawPick;
                pickBp += ((pickDiff - pickBp) * 235) >> 10;
                var scrapeGain = (((isCleanClassAChord ? 102 : (pickAngle === 1 ? 120 : 170)) * velQ10) >> 10);
                monoTransient += (((pickBp * scrapeGain) >> 10) * pickAtk10) >> 10;
                pickSnap14 = (pickSnap14 * 15380) >> 14;
              }
              if (woodSnap14 > 64) {
                woodPh = (woodPh + Math.trunc((258 * 16384) / SAMPLE_RATE)) & 16383;
                var woodSin = sin16384(woodPh);
                var woodHit = (((woodSin * (woodSnap14 >> 4)) >> 10) * ((195 * velQ10) >> 10)) >> 10;
                monoTransient += (woodHit * pickAtk10) >> 10;
                woodSnap14 = (woodSnap14 * 16090) >> 14;
              }
              // Guitar wooden body warmth (~420 Hz mahogany/alder) + 6.5 kHz passive guitar-cable capacitance + subtle 3.2..3.6 kHz Alnico coil bite (0 2 kHz cocked-wah lowpass!)
              dspOps.stepSvfQ10(avgL, bodyWoodSvf, 56, 620);
              var bodyWarmL = avgL + ((bodyWoodSvf.bp * bodyWoodGain) >> 10) + monoTransient;
              var bodyWarmR = avgR + ((bodyWoodSvf.bp * bodyWoodGain) >> 10) + monoTransient;
              cableLpL += ((bodyWarmL - cableLpL) * cableCutQ10) >> 10;
              dspOps.stepSvfQ10(cableLpL, pickupLcSvfL, lcFreqQ10, lcDampQ10);
              avgL = cableLpL + ((pickupLcSvfL.bp * lcPeakGain) >> 10);
              if (useDualTake || isMuffDouble) {
                cableLpR += ((bodyWarmR - cableLpR) * cableCutQ10) >> 10;
                dspOps.stepSvfQ10(cableLpR, pickupLcSvfR, Math.min(420, lcFreqQ10 + 6), lcDampQ10);
                avgR = cableLpR + ((pickupLcSvfR.bp * lcPeakGain) >> 10);
              } else {
                avgR = avgL;
              }
              // Post-amp acoustic speaker-dustcap Tortex pick snap (~3.5 ms) so high-gain tube compression never erases physical plectrum transient!
              var postClipPick = (!isCleanClassAChord && !isLegatoSlur && pickSnap14 > 256)
                ? (((pickBp * ((isPalmCart ? 95 : 135) * velQ10 >> 10)) >> 10) * pickAtk10) >> 10
                : 0;
              var shaped = distOps.stepStereoQ10(distRig, avgL, avgR, distCfg);
              if (useDualTake || isMuffDouble || distCfg.topology === 0) {
                avgL = shaped[0] + postClipPick;
                avgR = shaped[1] + postClipPick;
              } else {
                // Dual-Mic 4x12 Cabinet Stereo Image: Left = V30 SM57 Close On-Axis, Right = 13-sample (271 us) R121 Ribbon Air-Haas offset!
                var delayedCabR = cabHaasRing[(cabHaasPtr + 16 - 13) & 15];
                cabHaasRing[cabHaasPtr] = shaped[1];
                cabHaasPtr = (cabHaasPtr + 1) & 15;
                if (distCfg.cabBody >= 1) {
                  avgL = shaped[0];
                  avgR = delayedCabR;
                } else {
                  ribbonLpR += ((delayedCabR - ribbonLpR) * 620) >> 10;
                  avgL = shaped[0];
                  avgR = ribbonLpR;
                }
              }
              // Post-cabinet speaker-cone plectrum punch (~42 ms) + natural plucked-string energy contour on driven amps (CLASS-32: 0 rectangular NES sustain brick, while preserving 100% unity clean_bed ring CLASS-27!)
              var punchBoost10 = ((postPunchEnv14 >> 4) * (isCleanClassAChord ? 130 : (isPalmCart ? 280 : 320))) >> 10;
              if (postPunchEnv14 > 32) postPunchEnv14 = (postPunchEnv14 * 16210) >> 14;
              var postContour10 = isDrivenCart
                ? Math.min(1260, (isPalmCart ? 180 : 280) + ((maxStrTail10 * 744) >> 10) + punchBoost10)
                : Math.min(1140, 1024 + punchBoost10);
              avgL = (avgL * postContour10) >> 10;
              avgR = (avgR * postContour10) >> 10;
            }
            var remTail = nSamples - i;
            var linEnd10 = (remTail < tailFade) ? Math.trunc((remTail * 1024) / tailFade) : 1024;
            var endEnv10 = (fretMute && linEnd10 < 1024) ? Math.trunc((linEnd10 * (linEnd10 + 1024)) / 2048) : linEnd10;
            var rawL24 = Math.trunc((Math.trunc((avgL * endEnv10 * 7600) / 1024) * gainBps) / 10000);
            var rawR24 = Math.trunc((Math.trunc((avgR * endEnv10 * 7600) / 1024) * gainBps) / 10000);
            var outSL = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawL24 * panL) / 1024)));
            var outSR = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawR24 * panR) / 1024)));
            pcmL[i] = outSL;
            pcmR[i] = outSR;
            var mag = Math.max(Math.abs(outSL), Math.abs(outSR));
            if (mag > peak) peak = mag;
          }
          if (mode === "dqf_dist" && artic && typeof artic.tfCode12 === "number" && artic.tfCode12 >= 86016 && artic.tfCode12 < 90112) {
            var tfBlend = ((Math.trunc(artic.tfCode12) - 86016) >>> 10) & 3;
            if (tfBlend > 0) {
              var tfPort = ports.optional("dqf.tone_forge");
              if (tfPort && tfPort.ops && typeof tfPort.ops.applyToneMatchStereoInt24 === "function") {
                var tmRes = tfPort.ops.applyToneMatchStereoInt24(pcmL, pcmR, artic.tfCode12);
                if (tmRes && tmRes.applied && tmRes.peak > 0) {
                  peak = tmRes.peak;
                }
              }
            }
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        function createPluckedWaveguide256(voiceIdx) {
          var tbl = new Int32Array(256);
          for (var m = 0; m < 256; m++) {
            var p = m * 64;
            var harm = Math.trunc((
              sin16384(p) * 480 +
              sin16384((p * 2) & 16383) * 250 +
              sin16384((p * 3) & 16383) * 160 +
              sin16384((p * 4) & 16383) * 105 +
              sin16384((p * 5) & 16383) * 70 +
              sin16384((p * 6) & 16383) * 46 +
              sin16384((p * 7) & 16383) * 30
            ) / 1024);
            var pickJit = Math.trunc((prngOps.weyl2378(257 + voiceIdx * 73, m) - 1189) / 14);
            tbl[m] = Math.max(-1024, Math.min(1024, harm + pickJit));
          }
          return tbl;
        }

        function stepWaveguideIntoL01(srcTbl, dstTbl, dampBps) {
          var damp = Math.trunc(dampBps || 9920);
          for (var m = 0; m < 256; m++) {
            var u0  = srcTbl[m];
            var um1 = srcTbl[(m + 255) & 255];
            var up1 = srcTbl[(m + 1) & 255];
            var um2 = srcTbl[(m + 254) & 255];
            var disp = Math.trunc((5858 * u0 + 2426 * um1 + 1005 * up1 + 711 * um2) / 10000);
            dstTbl[m] = Math.trunc((disp * damp) / 10000);
          }
        }

        function stepWaveguideCycleL01(tblIn) {
          var nxt = new Int32Array(256);
          stepWaveguideIntoL01(tblIn, nxt, 9920);
          return nxt;
        }

        // O(1) Sliding-Window S20 Guitar/Synth Engine + 2-Stage Pre-EQ/Muff/Tube Amp + Stereo 4x12 Cab + Picked SVT Bass + Wah:
        // (-2, 2)^8 * (3, -2) == (860928, -608768) in Z[sqrt(2)] (0 heap allocs/sample, 0 drift)
        function renderVoicesInt24(freqTenthsArr, durationMs, waveMode, gainBps, panBias, optArtic) {
          if (waveMode === "bass_svt") {
            return raOps.renderIdealBassSvtInt24(freqTenthsArr, durationMs, {
              gainBps: gainBps,
              velQ10: optArtic && optArtic.velQ10,
              articMode: optArtic && optArtic.bassArticMode,
              vfCode12: optArtic && optArtic.bassVfCode12
            });
          }
          if (
            waveMode === "piano_grand" || waveMode === "ep_rhodes" || waveMode === "vocal_choir" ||
            waveMode === "dqf_dist" || waveMode === "tube" || waveMode === "fuzz" ||
            waveMode === "wall_fuzz" || waveMode === "palm" || waveMode === "chorus" ||
            waveMode === "wah"
          ) {
            return renderStudioInstrumentInt24(freqTenthsArr, durationMs, waveMode, gainBps, panBias, optArtic);
          }
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durationMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nV = freqTenthsArr ? freqTenthsArr.length : 0;
          if (nV === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var artic = optArtic || null;
          var slideFromT = (artic && artic.slideFromTenths > 0) ? Math.trunc(artic.slideFromTenths) : 0;
          var isObliqueBendV = Boolean(artic && artic.obliqueBend && nV >= 2 && slideFromT > 0);
          var slideSamples = slideFromT > 0
            ? Math.min(Math.trunc((nSamples * (isObliqueBendV ? 3 : 1)) / (isObliqueBendV ? 5 : 3)), Math.trunc((SAMPLE_RATE * (isObliqueBendV ? 112 : 52)) / 1000))
            : 0;

          var isPalm = (waveMode === "palm");
          var isBass = (waveMode === "bass_svt");
          var isWah = (waveMode === "wah");
          var isFuzz = (waveMode === "fuzz");
          var isWallFuzz = (waveMode === "wall_fuzz");
          var isTube = (waveMode === "tube");
          var isHighGain = (isFuzz || isWallFuzz || isPalm || isWah);
          var isWg = (waveMode === "s20" || isHighGain || waveMode === "chorus" || isTube || isBass);
          var isStereoDetune = (waveMode === "chorus" || waveMode === "detune_saw" || isWallFuzz || isPalm);
          var wgDamp = isPalm ? 9680 : (isBass ? 9870 : (isHighGain ? 9948 : 9920));

          var phases = new Int32Array(nV);
          var phases2 = isStereoDetune ? new Int32Array(nV) : null;
          var phases3 = isWallFuzz ? new Int32Array(nV) : null;
          var inc = new Int32Array(nV);
          var incStart = slideSamples > 0 ? new Int32Array(nV) : null;
          var inc2 = isStereoDetune ? new Int32Array(nV) : null;
          var inc3 = isWallFuzz ? new Int32Array(nV) : null;
          var wgA = [], wgB = [], wgFlip = new Uint8Array(nV);
          var wgAR = (isWallFuzz || isPalm) ? [] : null;
          var wgBR = (isWallFuzz || isPalm) ? [] : null;
          var wgFlipR = (isWallFuzz || isPalm) ? new Uint8Array(nV) : null;
          var wgAC = isWallFuzz ? [] : null;
          var wgBC = isWallFuzz ? [] : null;
          var wgFlipC = isWallFuzz ? new Uint8Array(nV) : null;

          for (var v = 0; v < nV; v++) {
            var stepInc = Math.trunc((freqTenthsArr[v] * 16777216) / (SAMPLE_RATE * 10));
            inc[v] = stepInc;
            if (incStart) {
              var sTenths = v === 0
                ? slideFromT
                : (isObliqueBendV ? freqTenthsArr[v] : Math.max(80, Math.trunc((freqTenthsArr[v] * slideFromT) / Math.max(1, freqTenthsArr[0]))));
              incStart[v] = Math.trunc((sTenths * 16777216) / (SAMPLE_RATE * 10));
            }
            if (isStereoDetune) {
              // Siamese Tri-Track Wall (~+-5 cents via 341) vs tight Palm-Mute (~3 cents via 513) vs Chorus shimmer (~7 cents via 257)
              var fDiv = isWallFuzz ? 341 : (isPalm ? 513 : 257);
              inc2[v] = stepInc + Math.max(1, Math.trunc(stepInc / fDiv));
              phases2[v] = ((v + 1) * 3145728) & 16777215;
              if (isWallFuzz) {
                inc3[v] = Math.max(1, stepInc - Math.max(1, Math.trunc(stepInc / 341)));
                phases3[v] = ((v + 2) * 5242880) & 16777215;
              }
            }
            if (isWg) {
              var gPick = (artic && artic.pickupMode !== undefined && artic.pickupMode >= 0)
                ? Math.trunc(artic.pickupMode)
                : resolveAutoPickupMode(null, waveMode);
              if (isBass) {
                wgA.push(createBassWaveguide256(freqTenthsArr[v]));
              } else if (waveMode === "s20") {
                wgA.push(createPluckedWaveguide256(v));
              } else {
                wgA.push(createPickupWaveguide256(v, gPick));
              }
              wgB.push(new Int32Array(256));
              if (isWallFuzz || isPalm) {
                wgAR.push(createPickupWaveguide256(v + 5, gPick));
                wgBR.push(new Int32Array(256));
                if (isWallFuzz) {
                  wgAC.push(createPickupWaveguide256(v + 11, gPick));
                  wgBC.push(new Int32Array(256));
                }
              }
            }
          }

          var atk = Math.max(16, Math.trunc((SAMPLE_RATE * (isPalm ? 2 : (isBass ? 4 : 6))) / 1000));
          var relStart = Math.trunc((nSamples * 76) / 100);
          var tailFade = Math.max(96, Math.trunc((SAMPLE_RATE * 16) / 1000));
          var velQ10 = (artic && artic.velQ10 !== undefined) ? Math.max(256, Math.min(1024, Math.trunc(artic.velQ10))) : 960;
          var palmDecayMul = 16356 + Math.min(18, Math.max(0, (velQ10 - 780) >> 4));
          var palmEnv14 = 16384;
          var bassEnv20 = 1048576;
          var wgEnv20 = 1048576;
          var wgPunch14 = 16384;
          var wgTauSamples = isHighGain ? 28000 : 42000;
          var wgRakeStep = (isWg && !isBass && nV > 1 && slideSamples === 0)
            ? Math.min(340, Math.max(0, Math.trunc(Math.trunc(nSamples / 5) / (nV - 1))))
            : 0;
          var bassPickLp = 0;
          var pickSnap14 = 16384;
          var wahEnv14 = 16384;
          // Quadrature Pell chord gain (1448/1024 ~= sqrt(2)) prevents 6 dB chord gain starvation into preamp
          var normDiv = nV <= 1 ? 1024 : (nV === 2 ? 1448 : (nV === 3 ? 1774 : 2048));
          var preLpL = 0, preLpR = 0, preLpC = 0, dcAccL = 0, dcAccR = 0, dcAccC = 0;
          var tubeBPlusQ16 = 65536;
          var muffState = { muffLpL: 0, muffHpLpL: 0, muffLpR: 0, muffHpLpR: 0 };
          var wahSvfL = { bp: 0, lp: 0, hp: 0 }, wahSvfR = { bp: 0, lp: 0, hp: 0 };
          var thBpL = 0, thLpL = 0, thBpR = 0, thLpR = 0;
          var prBpL = 0, prLpL = 0, prBpR = 0, prLpR = 0;
          var cone1L = 0, cone2L = 0, cone3L = 0, cone4L = 0;
          var cone1R = 0, cone2R = 0, cone3R = 0, cone4R = 0;
          var hgCabRingL = isHighGain ? new Int32Array(256) : null;
          var hgCabRingR = isHighGain ? new Int32Array(256) : null;
          var hgCabPtr = 0;
          var firRing = new Int8Array(8);
          var firPtr = 0, dcA = 0, dcB = 0;
          var rngPick = 2271560481;
          var peak = 0;
          var panL = panBias < 0 ? 1024 : (panBias > 0 ? 780 : 960);
          var panR = panBias > 0 ? 1024 : (panBias < 0 ? 780 : 960);
          var allowVoiceVib = Boolean(artic && artic.allowVibrato);
          var vibDelay = Math.trunc((SAMPLE_RATE * 300) / 1000);
          var vibRampV = Math.max(1, Math.trunc((SAMPLE_RATE * 180) / 1000));

          for (var i = 0; i < nSamples; i++) {
            var envQ10 = 1024;
            if (i < atk) {
              envQ10 = Math.trunc((i * 1024) / atk);
            } else if (isPalm) {
              palmEnv14 = (palmEnv14 * palmDecayMul) >> 14;
              envQ10 = palmEnv14 >> 4;
              if (nSamples - i < tailFade) envQ10 = Math.trunc((envQ10 * (nSamples - i)) / tailFade);
            } else if (isBass) {
              if (bassEnv20 > 450560) bassEnv20 -= (bassEnv20 - 450560) >> 12;
              bassEnv20 -= bassEnv20 >> 16;
              envQ10 = bassEnv20 >> 10;
              if (nSamples - i < tailFade) envQ10 = Math.trunc((envQ10 * (nSamples - i)) / tailFade);
            } else if (isWg) {
              wgEnv20 = Math.max(0, wgEnv20 - Math.max(1, Math.trunc(wgEnv20 / wgTauSamples)));
              var wgBase10 = 330 + (((wgEnv20 >> 10) * 694) >> 10) + (((wgPunch14 >> 4) * 185) >> 10);
              if (wgPunch14 > 32) wgPunch14 = (wgPunch14 * 16170) >> 14;
              envQ10 = Math.min(1120, wgBase10);
              if (nSamples - i < tailFade) envQ10 = Math.trunc((envQ10 * (nSamples - i)) / tailFade);
            } else if (waveMode === "fir8") {
              var remP = nSamples - i;
              var linP = Math.trunc((remP * 1024) / Math.max(1, nSamples - atk));
              envQ10 = Math.trunc((linP * linP) / 1024);
            } else if (i > relStart) {
              envQ10 = Math.trunc(((nSamples - i) * 1024) / Math.max(1, nSamples - relStart));
            }

            var pickQ10 = 0;
            if ((isHighGain || isTube || isBass) && pickSnap14 > 64) {
              rngPick = prngPort.stepFwd(rngPick);
              var mixedPickV = prngOps.mixU32(rngPick);
              pickQ10 = (((mixedPickV & 1023) - 512) * (pickSnap14 >> 4)) >> 10;
              var snapMulV = isBass ? 15600 : (isTube ? 15880 : 16260);
              pickSnap14 = (pickSnap14 * snapMulV) >> 14;
            }
            var effPickQ10 = pickQ10;
            if (isBass) {
              bassPickLp += (pickQ10 - bassPickLp) >> 2;
              effPickQ10 = bassPickLp;
            }

            // Cubic integer neck-slide ease-out (0..1000) + subtle tail HELIX_SIN_Q64 finger vibrato on solo notes
            var slidePermil = 1000;
            if (slideSamples > 0 && i < slideSamples) {
              var remSl = slideSamples - i;
              var remPct = Math.trunc((remSl * 100) / slideSamples);
              slidePermil = 1000 - Math.trunc((remPct * remPct * remPct) / 1000);
            }
            var vibPpm = 0;
            if (allowVoiceVib && !isPalm && !isBass && nV === 1 && i > vibDelay) {
              var vibAgeV = i - vibDelay;
              var vibScaleV = vibAgeV < vibRampV ? Math.trunc((vibAgeV * 1024) / vibRampV) : 1024;
              var vibStep = Math.trunc((vibAgeV * 1280) / SAMPLE_RATE) & 255;
              vibPpm = (sin256(vibStep) * vibScaleV) >> 10;
            }

            var sumL = 0, sumR = 0, sumC = 0;
            var activeWgVoices = 0;
            var wgDriveEnv10 = 260 + (((wgEnv20 >> 10) * 764) >> 10);
            for (var k = 0; k < nV; k++) {
              if (wgRakeStep > 0 && i < k * wgRakeStep) continue;
              if (wgRakeStep > 0 && i === k * wgRakeStep && k > 0) {
                pickSnap14 = Math.max(pickSnap14, 7200);
              }
              activeWgVoices++;
              var curInc = inc[k];
              if (incStart && slidePermil < 1000) {
                curInc = incStart[k] + Math.trunc(((inc[k] - incStart[k]) * slidePermil) / 1000);
              }
              if (vibPpm !== 0) {
                curInc += Math.trunc((curInc * vibPpm) / 131072);
              }
              var ph24 = phases[k];
              var p14 = (ph24 >>> 10) & 16383;
              var sigL = 0, sigR = 0, sigC = 0;

              if (isWg) {
                var curTbl = wgFlip[k] === 0 ? wgA[k] : wgB[k];
                var idxW = p14 >>> 6, fracW = p14 & 63;
                var y0 = curTbl[idxW], y1 = curTbl[(idxW + 1) & 255];
                sigL = y0 + Math.trunc(((y1 - y0) * fracW) / 64);
                if (waveMode === "chorus") {
                  var p14b = (phases2[k] >>> 10) & 16383;
                  var idxB = p14b >>> 6, fracB = p14b & 63;
                  var b0 = curTbl[idxB], b1 = curTbl[(idxB + 1) & 255];
                  var detuned = b0 + Math.trunc(((b1 - b0) * fracB) / 64);
                  sigR = Math.trunc((sigL * 360 + detuned * 664) / 1024);
                  sigL = Math.trunc((sigL * 664 + detuned * 360) / 1024);
                  phases2[k] = (phases2[k] + inc2[k]) & 16777215;
                } else if (isWallFuzz || isPalm) {
                  var curTblR = wgFlipR[k] === 0 ? wgAR[k] : wgBR[k];
                  var p14w = (phases2[k] >>> 10) & 16383;
                  var idxWR = p14w >>> 6, fracWR = p14w & 63;
                  var r0 = curTblR[idxWR], r1 = curTblR[(idxWR + 1) & 255];
                  var rawR2 = r0 + Math.trunc(((r1 - r0) * fracWR) / 64);
                  var biteWeight10 = (165 * (wgEnv20 >> 10)) >> 10;
                  var wgWeight10 = 1024 - biteWeight10;
                  var biteL = sin16384((p14 * 2) & 16383);
                  var biteR = sin16384((p14w * 2) & 16383);
                  if (isWallFuzz) {
                    // Center take uses phases[k]; Left (-5c) uses phases3[k]; Right (+5c) uses phases2[k]
                    sigC = Math.trunc((((sigL * wgWeight10 + biteL * biteWeight10) >> 10) * wgDriveEnv10) / 1024);
                    var curTblL3 = wgFlipC[k] === 0 ? wgAC[k] : wgBC[k];
                    var p14l3 = (phases3[k] >>> 10) & 16383;
                    var idxWL3 = p14l3 >>> 6, fracWL3 = p14l3 & 63;
                    var l0 = curTblL3[idxWL3], l1 = curTblL3[(idxWL3 + 1) & 255];
                    var rawL3 = l0 + Math.trunc(((l1 - l0) * fracWL3) / 64);
                    var biteL3 = sin16384((p14l3 * 2) & 16383);
                    sigL = Math.trunc((((rawL3 * wgWeight10 + biteL3 * biteWeight10) >> 10) * wgDriveEnv10) / 1024);
                    sigR = Math.trunc((((rawR2 * wgWeight10 + biteR * biteWeight10) >> 10) * wgDriveEnv10) / 1024);
                    var curInc3 = inc3[k];
                    if (incStart && slidePermil < 1000) {
                      curInc3 = Math.max(1, curInc - Math.max(1, Math.trunc(curInc / 341)));
                    }
                    var nxtPh3 = phases3[k] + curInc3;
                    if (nxtPh3 >= 16777216) {
                      if (wgFlipC[k] === 0) { stepWaveguideIntoL01(wgAC[k], wgBC[k], wgDamp); wgFlipC[k] = 1; }
                      else { stepWaveguideIntoL01(wgBC[k], wgAC[k], wgDamp); wgFlipC[k] = 0; }
                    }
                    phases3[k] = nxtPh3 & 16777215;
                  } else {
                    sigL = Math.trunc((((sigL * wgWeight10 + biteL * biteWeight10) >> 10) * wgDriveEnv10) / 1024);
                    sigR = Math.trunc((((rawR2 * wgWeight10 + biteR * biteWeight10) >> 10) * wgDriveEnv10) / 1024);
                  }
                  var curInc2 = inc2[k];
                  if (incStart && slidePermil < 1000) {
                    curInc2 = curInc + Math.max(1, Math.trunc(curInc / (isWallFuzz ? 341 : 513)));
                  }
                  var nxtPh2 = phases2[k] + curInc2;
                  if (nxtPh2 >= 16777216) {
                    if (wgFlipR[k] === 0) { stepWaveguideIntoL01(wgAR[k], wgBR[k], wgDamp); wgFlipR[k] = 1; }
                    else { stepWaveguideIntoL01(wgBR[k], wgAR[k], wgDamp); wgFlipR[k] = 0; }
                  }
                  phases2[k] = nxtPh2 & 16777215;
                } else if (isBass) {
                  sigR = sigL;
                } else {
                  if (isFuzz || isWah) {
                    var biteF10 = (155 * (wgEnv20 >> 10)) >> 10;
                    var bite = sin16384((p14 * 2) & 16383);
                    sigL = Math.trunc((((sigL * (1024 - biteF10) + bite * biteF10) >> 10) * wgDriveEnv10) / 1024);
                  } else if (isTube) {
                    sigL = (sigL * wgDriveEnv10) >> 10;
                  }
                  sigR = sigL;
                }
              } else if (waveMode === "pulse25") {
                // Centered 7-harmonic 25%-duty cosine pulse: signs (+, +, +, 0, -, -, -, 0), H4 == H8 == 0 nulls, flat 3:1 NES plateau
                var c1 = sin16384((p14 + 4096) & 16383);
                var c2 = sin16384(((p14 * 2) + 4096) & 16383);
                var c3 = sin16384(((p14 * 3) + 4096) & 16383);
                var c5 = sin16384(((p14 * 5) + 4096) & 16383);
                var c6 = sin16384(((p14 * 6) + 4096) & 16383);
                var c7 = sin16384(((p14 * 7) + 4096) & 16383);
                sigL = Math.trunc((c1 * 504 + c2 * 356 + c3 * 168 - c5 * 101 - c6 * 119 - c7 * 72) / 1024);
                sigR = sigL;
              } else if (waveMode === "detune_saw") {
                var hs1 = Math.trunc((
                  sin16384(p14) * 520 + sin16384((p14 * 2) & 16383) * 250 +
                  sin16384((p14 * 3) & 16383) * 140 + sin16384((p14 * 4) & 16383) * 114
                ) / 1024);
                var p14s = (phases2[k] >>> 10) & 16383;
                var hs2 = Math.trunc((
                  sin16384(p14s) * 520 + sin16384((p14s * 2) & 16383) * 250 +
                  sin16384((p14s * 3) & 16383) * 140 + sin16384((p14s * 4) & 16383) * 114
                ) / 1024);
                sigL = Math.trunc((hs1 * 680 + hs2 * 344) / 1024);
                sigR = Math.trunc((hs1 * 344 + hs2 * 680) / 1024);
                phases2[k] = (phases2[k] + inc2[k]) & 16777215;
              } else {
                var h1 = sin16384(p14);
                sigL = h1;
                if (waveMode === "saw") {
                  sigL = Math.trunc((
                    h1 * 540 + sin16384((p14 * 2) & 16383) * 240 +
                    sin16384((p14 * 3) & 16383) * 130 + sin16384((p14 * 4) & 16383) * 70 +
                    sin16384((p14 * 5) & 16383) * 44
                  ) / 1024);
                } else if (waveMode === "fir8") {
                  var sawQ10 = ((p14 >>> 3) & 2047) - 1024;
                  sigL = Math.trunc((h1 * 560 + Math.trunc((sawQ10 * envQ10) / 1024) * 464) / 1024);
                } else if (waveMode === "perc_crest") {
                  sigL = sin16384((p14 + Math.trunc((envQ10 * 900) / 1024)) & 16383);
                } else if (waveMode === "perc_ret") {
                  var tri = (((p14 >>> 2) & 2047) - 1024);
                  sigL = Math.trunc((tri * 500 + sin16384((p14 * 3) & 16383) * 524) / 1024);
                }
                sigR = sigL;
              }

              sumL += sigL;
              sumR += sigR;
              if (isWallFuzz) sumC += sigC;
              var nxtPh = ph24 + curInc;
              if (isWg && nxtPh >= 16777216) {
                if (wgFlip[k] === 0) { stepWaveguideIntoL01(wgA[k], wgB[k], wgDamp); wgFlip[k] = 1; }
                else { stepWaveguideIntoL01(wgB[k], wgA[k], wgDamp); wgFlip[k] = 0; }
              }
              phases[k] = nxtPh & 16777215;
            }

            var avgL = isHighGain ? (Math.trunc((sumL * 1024) / normDiv) + ((pickQ10 * 320) >> 10))
              : (isTube ? Math.trunc((sumL * 1024) / normDiv) : Math.trunc(sumL / nV));
            var avgR = isHighGain ? (Math.trunc((sumR * 1024) / normDiv) - ((pickQ10 * 280) >> 10))
              : (isTube ? Math.trunc((sumR * 1024) / normDiv) : Math.trunc(sumR / nV));
            var avgC = isWallFuzz ? (Math.trunc((sumC * 1024) / normDiv) + ((pickQ10 * 140) >> 10)) : 0;

            if (isWah) {
              // Clamped [56..396] Zero-Float Crybaby / Talk-Box Wah Pedal before fuzz preamp
              var wahLfo = sin256(Math.trunc((i * 880) / SAMPLE_RATE) & 255);
              var wahFreqQ10 = 68 + Math.trunc(((wahEnv14 >> 4) * 230) / 1024) + Math.trunc(((wahLfo + 1024) * 44) / 1024);
              dspOps.stepSvfQ10(avgL, wahSvfL, wahFreqQ10, 280);
              dspOps.stepSvfQ10(avgR, wahSvfR, wahFreqQ10 + 12, 280);
              avgL = Math.trunc((avgL * 260 + wahSvfL.bp * 960) / 1024);
              avgR = Math.trunc((avgR * 260 + wahSvfR.bp * 960) / 1024);
              wahEnv14 = (wahEnv14 * 16379) >> 14;
            }

            if (isHighGain) {
              var acL = 0, acR = 0;
              if (isWallFuzz) {
                // Siamese Dream ("Quiet") Multi-Tracked Op-Amp Big Muff V4 Wall:
                // Clip Left (-5c), Center (0c), and Right (+5c) guitar takes INDEPENDENTLY before summing!
                preLpL += (avgL - preLpL) >> 6;
                preLpR += (avgR - preLpR) >> 6;
                preLpC += (avgC - preLpC) >> 6;
                var mInL = avgL - ((preLpL * 380) >> 10);
                var mInR = avgR - ((preLpR * 380) >> 10);
                var mInC = avgC - ((preLpC * 380) >> 10);
                var mSatL = shapeOpAmpMuff3StageQ10(mInL, 16800);
                var mSatR = shapeOpAmpMuff3StageQ10(mInR, 16800);
                var mSatC = shapeOpAmpMuff3StageQ10(mInC, 15200);
                var dcML = dspOps.stepDcBlockQ18(mSatL, dcAccL);
                var dcMR = dspOps.stepDcBlockQ18(mSatR, dcAccR);
                var dcMC = dspOps.stepDcBlockQ18(mSatC, dcAccC);
                dcAccL = dcML[1]; dcAccR = dcMR[1]; dcAccC = dcMC[1];
                var wallMixL = Math.trunc((dcML[0] * 780 + dcMC[0] * 380) / 1024);
                var wallMixR = Math.trunc((dcMR[0] * 780 + dcMC[0] * 380) / 1024);
                acL = stepBigMuffToneStackQ10(wallMixL, muffState, false, 1);
                acR = stepBigMuffToneStackQ10(wallMixR, muffState, true, 1);
              } else if (isFuzz) {
                // Raw Seattle Grunge (DS-1 / ProCo Rat): ~165 Hz tight pre-cut + asymmetric silicon shunt snarl!
                preLpL += (avgL - preLpL) >> 5;
                preLpR += (avgR - preLpR) >> 5;
                var gInL = avgL - ((preLpL * 850) >> 10);
                var gInR = avgR - ((preLpR * 850) >> 10);
                var gSatL = shapeSeattleGrungeAsymQ10(gInL, 10800);
                var gSatR = shapeSeattleGrungeAsymQ10(gInR, 10800);
                var dcGL = dspOps.stepDcBlockQ18(gSatL, dcAccL);
                var dcGR = dspOps.stepDcBlockQ18(gSatR, dcAccR);
                dcAccL = dcGL[1]; dcAccR = dcGR[1];
                acL = dcGL[0]; acR = dcGR[0];
              } else if (isPalm) {
                // High-Gain Distorted Palm-Mute Chug (Tight ~185 Hz Pre-EQ Cut + Velocity-Escalating Asymmetric Tube/Silicon Saturation)
                preLpL += (avgL - preLpL) >> 5;
                preLpR += (avgR - preLpR) >> 5;
                var pInL = avgL - ((preLpL * 820) >> 10);
                var pInR = avgR - ((preLpR * 820) >> 10);
                var palmDrive = 7400 + Math.max(0, (velQ10 - 680) * 14);
                var pSatL = shapeSeattleGrungeAsymQ10(pInL, palmDrive);
                var pSatR = shapeSeattleGrungeAsymQ10(pInR, palmDrive);
                var dcPLm = dspOps.stepDcBlockQ18(pSatL, dcAccL);
                var dcPRm = dspOps.stepDcBlockQ18(pSatR, dcAccR);
                dcAccL = dcPLm[1]; dcAccR = dcPRm[1];
                acL = dcPLm[0]; acR = dcPRm[0];
              } else {
                // Crybaby Wah Preamp
                preLpL += (avgL - preLpL) >> 6;
                preLpR += (avgR - preLpR) >> 6;
                var tightL = avgL - ((preLpL * 740) >> 10);
                var tightR = avgR - ((preLpR * 740) >> 10);
                var drive1 = 1980;
                var u1L = Math.trunc((tightL * drive1) / 1024) + 64;
                var u1R = Math.trunc((tightR * drive1) / 1024) + 64;
                var st1L = Math.trunc((u1L * 1664) / (768 + Math.abs(u1L))) - 128;
                var st1R = Math.trunc((u1R * 1664) / (768 + Math.abs(u1R))) - 128;
                var st2L = Math.trunc((st1L * 1760) / (768 + Math.abs(st1L)));
                var st2R = Math.trunc((st1R * 1760) / (768 + Math.abs(st1R)));
                var dcPL = dspOps.stepDcBlockQ18(st2L, dcAccL);
                var dcPR = dspOps.stepDcBlockQ18(st2R, dcAccR);
                dcAccL = dcPL[1]; dcAccR = dcPR[1];
                acL = dcPL[0]; acR = dcPR[0];
              }

              // Stereo 4x12 Closed-Back Celestion Cabinet (112 Hz Thump + Upper-Mid Bark + 4-Pole 4.2 kHz Fizz Roll-Off)
              var thHiL = acL - thLpL - ((420 * thBpL) >> 10);
              thBpL += (15 * thHiL) >> 10; thLpL += (15 * thBpL) >> 10;
              var thHiR = acR - thLpR - ((420 * thBpR) >> 10);
              thBpR += (15 * thHiR) >> 10; thLpR += (15 * thBpR) >> 10;

              var prF = (isFuzz || isPalm) ? 215 : 295;
              var prHiL = acL - prLpL - ((560 * prBpL) >> 10);
              prBpL += (prF * prHiL) >> 10; prLpL += (prF * prBpL) >> 10;
              var prHiR = acR - prLpR - ((560 * prBpR) >> 10);
              prBpR += (prF * prHiR) >> 10; prLpR += (prF * prBpR) >> 10;

              // CLASS-32 Single-Owner Cabinet Presence: CAB_FIR128_* already carries the real Celestion 2.2 kHz cone peak;
              // bypass synthetic prBpL on isWallFuzz/isFuzz/isPalm so two 2.15 kHz peaks never stack into a kazoo formant!
              var useFirCabHere = Boolean(isWallFuzz || isFuzz || isPalm);
              var thGain = useFirCabHere ? (isPalm ? 260 : 185) : 410;
              var prGainV = useFirCabHere ? 0 : 340;
              var cabInL = acL + ((thBpL * thGain + prBpL * prGainV) >> 10);
              var cabInR = acR + ((thBpR * thGain + prBpR * prGainV) >> 10);
              var cAlpha = isWallFuzz ? 430 : 420;
              if (isWallFuzz || isFuzz || isPalm) {
                // 128-tap Q14 4x12 Celestion V30 / Greenback Speaker Cabinet Convolution on rhythm walls & palm chugs!
                var hgTapsL = isPalm
                  ? distOps.CAB_FIR128_TIGHT_MODERN_Q14
                  : distOps.CAB_FIR128_V30_SM57_Q14;
                var hgTapsR = isWallFuzz
                  ? distOps.CAB_FIR128_GREENBACK_R121_Q14
                  : hgTapsL;
                var hgCab = distOps.convolveCabFir128Stereo(cabInL, cabInR, hgCabRingL, hgCabRingR, hgCabPtr, hgTapsL, hgTapsR);
                hgCabPtr = hgCab[2];
                var wTrim = isWallFuzz ? 790 : (isPalm ? 810 : 760);
                var wRawL = Math.trunc((hgCab[0] * wTrim) / 1024);
                var wRawR = Math.trunc((hgCab[1] * wTrim) / 1024);
                avgL = Math.abs(wRawL) > 940 ? Math.trunc((wRawL * 1130) / (300 + Math.abs(wRawL))) : wRawL;
                avgR = Math.abs(wRawR) > 940 ? Math.trunc((wRawR * 1130) / (300 + Math.abs(wRawR))) : wRawR;
              } else {
                cone1L += ((cabInL - cone1L) * cAlpha) >> 10;
                cone2L += ((cone1L - cone2L) * cAlpha) >> 10;
                cone1R += ((cabInR - cone1R) * cAlpha) >> 10;
                cone2R += ((cone1R - cone2R) * cAlpha) >> 10;
                avgL = Math.trunc((cone2L * 820) / 1024);
                avgR = Math.trunc((cone2R * 820) / 1024);
              }
            } else if (isTube) {
              // Class-A / Plexi 39k Cold-Clipper Crunch + Push-Pull EL34 B+ Sag + 110 Hz Cab Thump + 2-Pole Warm Celestion Cone
              preLpL += (avgL - preLpL) >> 5;
              preLpR += (avgR - preLpR) >> 5;
              var tInL = avgL - ((preLpL * 420) >> 10) + ((effPickQ10 * 115) >> 10);
              var tInR = avgR - ((preLpR * 420) >> 10) - ((effPickQ10 * 95) >> 10);
              var ccTL = shapeColdClipper39kQ10(Math.trunc((tInL * 1580) / 1024));
              var ccTR = shapeColdClipper39kQ10(Math.trunc((tInR * 1580) / 1024));
              var dcTL = dspOps.stepDcBlockQ18(ccTL, dcAccL);
              var dcTR = dspOps.stepDcBlockQ18(ccTR, dcAccR);
              dcAccL = dcTL[1]; dcAccR = dcTR[1];
              var pwrDrawT = Math.max(Math.abs(dcTL[0]), Math.abs(dcTR[0]));
              var wantRailT16 = (pwrDrawT > 260 ? Math.max(750, 1024 - Math.trunc(((pwrDrawT - 260) * 190) / 1024)) : 1024) << 6;
              if (wantRailT16 < tubeBPlusQ16) {
                tubeBPlusQ16 = Math.max(48000, tubeBPlusQ16 - Math.max(1, (tubeBPlusQ16 - wantRailT16) >> 9));
              } else if (tubeBPlusQ16 < 65536) {
                tubeBPlusQ16 = Math.min(65536, tubeBPlusQ16 + Math.max(1, (wantRailT16 - tubeBPlusQ16) >> 11));
              }
              var ppTL = stepPushPullPowerAmpQ10(dcTL[0], 1160, tubeBPlusQ16 >> 6);
              var ppTR = stepPushPullPowerAmpQ10(dcTR[0], 1160, tubeBPlusQ16 >> 6);
              var thHiTL = ppTL - thLpL - ((440 * thBpL) >> 10);
              thBpL += (15 * thHiTL) >> 10; thLpL += (15 * thBpL) >> 10;
              var thHiTR = ppTR - thLpR - ((440 * thBpR) >> 10);
              thBpR += (15 * thHiTR) >> 10; thLpR += (15 * thBpR) >> 10;
              var cabTL = ppTL + ((thBpL * 320) >> 10);
              var cabTR = ppTR + ((thBpR * 320) >> 10);
              cone1L += ((cabTL - cone1L) * 440) >> 10;
              cone2L += ((cone1L - cone2L) * 460) >> 10;
              cone1R += ((cabTR - cone1R) * 440) >> 10;
              cone2R += ((cone1R - cone2R) * 460) >> 10;
              var tRawL = Math.trunc((cone2L * 840) / 1024);
              var tRawR = Math.trunc((cone2R * 840) / 1024);
              avgL = Math.abs(tRawL) > 940 ? Math.trunc((tRawL * 1130) / (300 + Math.abs(tRawL))) : tRawL;
              avgR = Math.abs(tRawR) > 940 ? Math.trunc((tRawR * 1130) / (300 + Math.abs(tRawR))) : tRawR;
            } else if (isBass) {
              var inBL = avgL + ((effPickQ10 * 96) >> 10);
              var inBR = avgR + ((effPickQ10 * 96) >> 10);
              var satL = Math.trunc((inBL * 1320) / (1024 + Math.abs(inBL)));
              var satR = Math.trunc((inBR * 1320) / (1024 + Math.abs(inBR)));
              cone1L += ((satL - cone1L) * 185) >> 10;
              cone1R += ((satR - cone1R) * 185) >> 10;
              cone2L += ((cone1L - cone2L) * 185) >> 10;
              cone2R += ((cone1R - cone2R) * 185) >> 10;
              var dcBL = dspOps.stepDcBlockQ18(cone2L, dcAccL);
              var dcBR = dspOps.stepDcBlockQ18(cone2R, dcAccR);
              dcAccL = dcBL[1]; dcAccR = dcBR[1];
              avgL = Math.trunc((dcBL[0] * 1060) / 1024);
              avgR = Math.trunc((dcBR[0] * 1060) / 1024);
            } else if (isWg || waveMode === "fir8") {
              var mono20 = Math.max(-20, Math.min(20, Math.trunc((avgL + avgR) / 88)));
              var old20 = firRing[firPtr];
              firRing[firPtr] = mono20;
              firPtr = (firPtr + 1) & 7;
              var na = 4 * dcB - 2 * dcA + 3 * mono20 - 860928 * old20;
              var nb = 2 * dcA - 2 * dcB - 2 * mono20 + 608768 * old20;
              dcA = na;
              dcB = nb;
              var bodyQ10 = projectDc8PellQ10([dcA, dcB], 44);
              if (waveMode === "fir8") {
                avgL = bodyQ10;
                avgR = bodyQ10;
              } else {
                avgL = Math.trunc((avgL * 640 + bodyQ10 * 384) / 1024);
                avgR = Math.trunc((avgR * 640 + bodyQ10 * 384) / 1024);
              }
            }

            var vOutL = velQ10 === 960 ? avgL : Math.trunc((avgL * velQ10) / 960);
            var vOutR = velQ10 === 960 ? avgR : Math.trunc((avgR * velQ10) / 960);
            var rawL = Math.trunc((Math.trunc((vOutL * envQ10 * 7600) / 1024) * gainBps) / 10000);
            var rawR = Math.trunc((Math.trunc((vOutR * envQ10 * 7600) / 1024) * gainBps) / 10000);
            var sL = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawL * panL) / 1024)));
            var sR = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawR * panR) / 1024)));
            pcmL[i] = sL;
            pcmR[i] = sR;
            var mag = Math.max(Math.abs(sL), Math.abs(sR));
            if (mag > peak) peak = mag;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        // Deterministic Zero-Float Studio Drum Kit + Batch-4 Harvested Hats/Rides/TR-707-909/Mallet-Swell & 4 Genre Snare Profiles
        // High-band coprime B20 ride/electronic increments: [3185, 4257, 5505, 6976, 8522, 10304] Hz at 48 kHz
        var METAL_INC_6 = [1087, 1453, 1879, 2381, 2909, 3517];
        // Batch-4 Harvested 14in Acoustic Hi-Hat / Snake Sizzle cluster ([4368, 5760, 6648, 7320, 8160, 9144] Hz -> 16384-table increments)
        var HAT_INC_6 = [1491, 1966, 2269, 2499, 2785, 3121];
        var SNARE_PROFILES_4 = [
          {
            id: 0,
            key: "seattle_arena_live",
            title: "0 - Seattle / Arena Deep Wood (380 ms Live Room)",
            durMs: 380,
            ghostMs: 114,
            baseHz: 172,
            snapHz: 58,
            besselHz: 348,
            rimHzA: 518,
            rimHzB: 658,
            rimGain: 185,
            shellMul: 16378,
            wireTau: 4650,
            svfCut: 296,
            wireGain: 550,
            monoPcm: false
          },
          {
            id: 1,
            key: "crisp_maple_crack",
            title: "1 - Crisp Maple & Brass Rim Crack (305 ms Studio)",
            durMs: 305,
            ghostMs: 106,
            baseHz: 216,
            snapHz: 54,
            besselHz: 354,
            rimHzA: 542,
            rimHzB: 658,
            rimGain: 272,
            shellMul: 16377,
            wireTau: 3050,
            svfCut: 342,
            wireGain: 525,
            monoPcm: false
          },
          {
            id: 2,
            key: "tr707_pcm_tight",
            title: "2 - Vintage TR-707 80s Tight PCM (148 ms Mono)",
            durMs: 148,
            ghostMs: 92,
            baseHz: 154,
            snapHz: 42,
            besselHz: 218,
            rimHzA: 282,
            rimHzB: 466,
            rimGain: 130,
            shellMul: 16375,
            wireTau: 1620,
            svfCut: 368,
            wireGain: 485,
            monoPcm: true
          },
          {
            id: 3,
            key: "tight_piccolo_funk",
            title: "3 - Tight Dry Piccolo & Funk Pocket (182 ms)",
            durMs: 182,
            ghostMs: 98,
            baseHz: 194,
            snapHz: 62,
            besselHz: 338,
            rimHzA: 546,
            rimHzB: 682,
            rimGain: 225,
            shellMul: 16376,
            wireTau: 1920,
            svfCut: 376,
            wireGain: 500,
            monoPcm: false
          },
          {
            id: 4,
            key: "sizzle_thick_room",
            title: "4 - Sizzle-Thick Big Chest Room (480 ms Arena Slap)",
            durMs: 480,
            ghostMs: 118,
            baseHz: 162,
            snapHz: 64,
            besselHz: 324,
            rimHzA: 498,
            rimHzB: 642,
            rimGain: 215,
            shellMul: 16380,
            wireTau: 6150,
            svfCut: 282,
            wireGain: 565,
            monoPcm: false
          }
        ];

        function resolveGenreSnareStyle(genreId, genreCfg, optBpm) {
          var gid = String(genreId || "");
          var bpmVal = Math.trunc(optBpm || 120);
          if (gid === "synth_outrun" || gid === "chip_arcade") return 2;
          if (genreCfg && (genreCfg.ampProfile === 4 || genreCfg.ampProfile === 5 || genreCfg.drumGroove === 5)) return 2;
          if (gid === "modal_funk_jazz" || (genreCfg && (genreCfg.voicingMode === 4 || genreCfg.drumGroove === 4))) return 3;
          if (bpmVal >= 215) return 3;
          if (gid === "alt_indie90s" || gid === "chicago_blues" || gid === "dqf_orbital_ji") return 1;
          if (genreCfg && (genreCfg.voicingMode === 3 || genreCfg.drumGroove === 2 || genreCfg.ampProfile === 0 || genreCfg.ampProfile === 3)) return 1;
          return 0;
        }

        function synthDrumVoiceInt24(kind, gainBps, optCymbalCode, optSnareStyle) {
          var gBps = Math.trunc(gainBps || 7800);
          var baseCyCode = (typeof optCymbalCode === "number" && optCymbalCode >= 12288 && optCymbalCode < 16384)
            ? Math.trunc(optCymbalCode)
            : 12969;
          if (kind === "crash" || kind === "crash_accent" || kind === "crash_ride") {
            var effCyCode = kind === "crash_accent" ? cymOps.deriveAccentCode12(baseCyCode) : baseCyCode;
            return cymOps.renderCrashInt24(effCyCode, gBps, kind === "crash_ride");
          }
          if (kind === "cymbal_roll") {
            return cymOps.renderCymbalRollInt24(baseCyCode, gBps, 1280);
          }
          var sIdx = (typeof optSnareStyle === "number" && optSnareStyle >= 0 && optSnareStyle <= 4)
            ? Math.trunc(optSnareStyle)
            : 0;
          var snProf = SNARE_PROFILES_4[sIdx] || SNARE_PROFILES_4[0];
          // Two-stroke Drummer Snare Flam: 54% left-hand grace stroke at t=0 + 100% right-hand primary crack at +15 ms (720 samples @ 48 kHz)!
          if (kind === "snare_flam") {
            var graceSn = synthDrumVoiceInt24("snare", Math.trunc((gBps * 62) / 100), baseCyCode, sIdx === 0 ? 4 : sIdx);
            var mainSn = synthDrumVoiceInt24("snare", gBps, baseCyCode, sIdx === 0 ? 4 : sIdx);
            var flamOff = 720;
            var flLen = Math.max(graceSn.pcmL.length, mainSn.pcmL.length + flamOff);
            var flL = new Int32Array(flLen);
            var flR = new Int32Array(flLen);
            var flPeak = 0;
            for (var fi = 0; fi < flLen; fi++) {
              var gL = fi < graceSn.pcmL.length ? Math.trunc((graceSn.pcmL[fi] * 980) / 1024) : 0;
              var gR = fi < graceSn.pcmR.length ? Math.trunc((graceSn.pcmR[fi] * 780) / 1024) : 0;
              var mi = fi - flamOff;
              var mL = (mi >= 0 && mi < mainSn.pcmL.length) ? Math.trunc((mainSn.pcmL[mi] * 940) / 1024) : 0;
              var mR = (mi >= 0 && mi < mainSn.pcmR.length) ? mainSn.pcmR[mi] : 0;
              var sFL = Math.max(-INT24_MAX, Math.min(INT24_MAX, gL + mL));
              var sFR = Math.max(-INT24_MAX, Math.min(INT24_MAX, gR + mR));
              flL[fi] = fi === 0 ? 0 : sFL;
              flR[fi] = fi === 0 ? 0 : sFR;
              var fm = Math.max(Math.abs(flL[fi]), Math.abs(flR[fi]));
              if (fm > flPeak) flPeak = fm;
            }
            return { pcmL: flL, pcmR: flR, peak: flPeak };
          }
          var isBigRoomTom = (kind === "tom_room_hi" || kind === "tom_room_mid" || kind === "tom_room_lo");
          var durMs = kind === "crash_elec" ? 920
            : (kind === "ride_shoulder" ? 920
            : (kind === "ride" ? 780
            : (kind === "hat_sizzle" ? 740
            : (kind === "ride_bell" ? 680
            : (kind === "tom_room_lo" ? 640
            : (kind === "tom_room_mid" ? 580
            : (kind === "tom_room_hi" ? 520
            : (kind === "ride_elec" ? 500
            : (kind === "hat_open_close" ? 420
            : (kind === "hat_o" ? 390
            : (kind === "snare_off" ? 360
            : (kind === "snare" ? snProf.durMs
            : (kind === "hat_15_warm" ? 240
            : (kind === "kick_metal" ? 195
            : (kind === "hat_bark" ? 175
            : (kind === "kick" ? 155
            : (kind === "kick_r" ? 132
            : (kind === "hat_c" ? 76
            : (kind === "hat_pedal" ? 72
            : (kind === "hat_c_tip" ? 56
            : (kind === "ghost" ? snProf.ghostMs : 235)))))))))))))))))))));
          var nSamples = Math.trunc((SAMPLE_RATE * durMs) / 1000);
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var rng = 1513922103;
          var ph24 = 0, ph2_24 = 0, ph3_24 = 0, ph4_24 = 0, prevNoise = 0, prevHp = 0, bpState = 0, lpState = 0, beaterLp = 0;
          var cymLp1L = 0, cymLp2L = 0, cymLp1R = 0, cymLp2R = 0, cymLowL = 0, cymLowR = 0, cymLow2L = 0, cymLow2R = 0, ridePingEnv = 16384, peak = 0;
          var mPh = new Int32Array(6);
          var cymHaasRing = new Int32Array(32);
          var snareHaasRing = new Int32Array(32);
          var pcmHoldNoise = 0;

          // 3-Stage Q14 + Q20 Long-Tail (CLASS-02) Envelopes:
          // envSnap (~3-5 ms beater/stick crack), envShell (38-57 ms acoustic drumhead / ride bow), envWire20 & envCym20 (Q20 zero-truncation tails)
          var envSnap = 16384, envShell = 16384, envTail = 16384, envWire20 = 1048576;
          var envCym20 = 1048576;
          var envTom20 = 1048576;
          var tomTau = kind === "tom_room_lo" ? 12400 : (kind === "tom_room_mid" ? 9800 : 7600);
          var envCymRise20 = (kind === "hat_sizzle" || kind === "hat_o" || kind === "hat_open_close" || kind === "ride_shoulder") ? 820000 : 0;
          var cymTau = kind === "crash_elec" ? 18240
            : (kind === "ride_shoulder" ? 19600
            : (kind === "ride" ? 13600
            : (kind === "hat_sizzle" ? 12800
            : (kind === "ride_bell" ? 11200
            : (kind === "hat_open_close" ? 9200
            : (kind === "ride_elec" ? 8640
            : (kind === "hat_15_warm" ? 5600
            : (kind === "hat_bark" ? 4800 : 6400))))))));
          var cymRiseTau = kind === "ride_shoulder" ? 2600 : (kind === "hat_sizzle" ? 760 : 420);
          var snapMul = (kind === "kick" || kind === "kick_r" || kind === "kick_metal") ? (kind === "kick_metal" ? 16120 : 16180) : (kind === "hat_c_tip" ? 16260 : (sIdx === 3 ? 16295 : 16325));
          var shellMul = kind === "kick_metal" ? 16358 : (kind === "kick" ? 16363 : (kind === "kick_r" ? 16356 : ((kind === "ride" || kind === "ride_shoulder" || kind === "ride_bell") ? 16240 : ((kind === "snare" || kind === "snare_off" || kind === "ghost") ? snProf.shellMul : 16360))));
          var tailMul = (kind === "hat_c" || kind === "hat_c_tip" || kind === "hat_pedal") ? (kind === "hat_pedal" ? 16210 : 16296)
            : ((kind === "tom_hi" || kind === "tom_mid" || kind === "tom_lo" || isBigRoomTom) ? 16368 : 16326);
          var svfCut = (kind === "snare" || kind === "snare_off" || kind === "ghost") ? snProf.svfCut : 340;
          var isMonoElecCym = (kind === "ride_elec" || kind === "crash_elec");
          var isAnyHat = (kind === "hat_c" || kind === "hat_c_tip" || kind === "hat_o" || kind === "hat_sizzle" || kind === "hat_bark" || kind === "hat_pedal" || kind === "hat_open_close" || kind === "hat_15_warm");
          var isAnyRide = (kind === "ride" || kind === "ride_shoulder" || kind === "ride_bell");

          // Stereo headphone staging: Hats right-leaning, Ride left-leaning, TR-707/909 Mono PCM centered (1024/1024), 3 Toms L -> C -> R
          var panL = isMonoElecCym ? 1024
            : (isAnyHat ? 820
            : (kind === "ride_shoulder" ? 1024
            : (isAnyRide ? 1010
            : (kind === "kick_r" ? 952
            : ((kind === "tom_hi" || kind === "tom_room_hi") ? 1024 : (kind === "tom_room_lo" ? 690 : (kind === "tom_lo" ? 660 : 980)))))));
          var panR = isMonoElecCym ? 1024
            : (isAnyHat ? 1024
            : (kind === "ride_shoulder" ? 940
            : (isAnyRide ? 830
            : (kind === "kick_r" ? 1008
            : ((kind === "tom_lo" || kind === "tom_room_lo") ? 1024 : (kind === "tom_room_hi" ? 690 : (kind === "tom_hi" ? 660 : 980)))))));

          // Native 24-Bit Splice-Calibrated IFFT Modal + Phi_s-Conserving Drum & B20 Cymbal Synthesizer (0 Q10 10-bit quantization grit!):
          var besselShellModal = (kind === "snare" || kind === "snare_off" || kind === "ghost" || kind === "tom_hi" || kind === "tom_mid" || kind === "tom_lo" || isBigRoomTom)
            ? fsOps.getDrumModalWaves16384(0)
            : null;
          var bronzePlateModal = (isAnyHat || isAnyRide || isMonoElecCym)
            ? fsOps.getDrumModalWaves16384(isAnyHat ? 1 : 2)
            : null;
          var remDrum = new Int32Array(12);
          var prevWhite24 = 0, prevHp24 = 0, bp24 = 0, lp24 = 0, beaterLp24 = 0;
          var cymLp1L24 = 0, cymLp2L24 = 0, cymLp1R24 = 0, cymLp2R24 = 0;
          var cymLowL24 = 0, cymLowR24 = 0, cymLow2L24 = 0, cymLow2R24 = 0;
          var pcmHold24 = 0;

          function sin24FromPh24(p24) {
            var idx14 = (p24 >>> 10) & 16383;
            var sub10 = p24 & 1023;
            var y0 = sin16384(idx14);
            var y1 = sin16384((idx14 + 1) & 16383);
            return y0 * 2048 + Math.trunc(((y1 - y0) * 2048 * sub10) / 1024);
          }

          for (var i = 0; i < nSamples; i++) {
            rng = prngPort.stepFwd(rng);
            var mixedNoise = prngOps.mixU32(rng);
            var white24 = ((mixedNoise & 8191) - 4096) * 512; // +-2,097,152 smooth 24-bit excitation
            var hp24 = Math.max(-2097152, Math.min(2097152, white24 - prevWhite24));
            prevWhite24 = white24;
            var air24 = Math.max(-2097152, Math.min(2097152, hp24 - prevHp24));
            prevHp24 = hp24;

            // 24-bit Phi_s-conserving 2-pole SVF bandpass (~2150..2850 Hz snare-wire snap) + ~700 Hz felt-beater low-pass
            var highSvf24 = white24 - lp24 - fsOps.phiCarryDivInto(380 * bp24, 1024, remDrum, 0);
            bp24 = Math.max(-3145728, Math.min(3145728, bp24 + fsOps.phiCarryDivInto(svfCut * highSvf24, 1024, remDrum, 1)));
            lp24 = Math.max(-3145728, Math.min(3145728, lp24 + fsOps.phiCarryDivInto(svfCut * bp24, 1024, remDrum, 2)));
            beaterLp24 += fsOps.phiCarryDivInto(110 * (lp24 - beaterLp24), 1024, remDrum, 3);

            var eSnap14 = envSnap;
            var eShell14 = envShell;
            var eTail14 = envTail;
            var eWire14 = envWire20 >>> 6;
            var endFade10 = Math.min(1024, Math.trunc(((nSamples - i) * 1024) / 192));
            var sigL24 = 0, sigR24 = 0;

            if (kind === "kick" || kind === "kick_r" || kind === "kick_metal") {
              // 1. 24-Bit Splice-Calibrated Studio Kick (468 Hz wooden beater knock -> 50..56 Hz sub chest fundamental, maxStep <= 450,000):
              var kAtk10 = i < 44 ? Math.trunc((i * 1024) / 44) : 1024;
              var baseKHz = kind === "kick_metal" ? 50 : (kind === "kick_r" ? 56 : 54);
              var snapKHz = kind === "kick_metal" ? 156 : (kind === "kick_r" ? 140 : 130);
              var fHz = baseKHz + Math.trunc((snapKHz * eSnap14) / 16384) + Math.trunc((28 * eShell14) / 16384);
              var kInc24 = Math.trunc((fHz * 16777216) / SAMPLE_RATE);
              ph24 = (ph24 + kInc24) & 16777215;
              var clickHz = kind === "kick_metal" ? 520 : 468;
              ph2_24 = (ph2_24 + Math.trunc((clickHz * 16777216) / SAMPLE_RATE)) & 16777215;
              var rawSin24 = sin24FromPh24(ph24);
              var punchDrive = 2097152 + Math.trunc((320000 * eSnap14) / 16384);
              var punchBody24 = Math.trunc((rawSin24 * punchDrive) / (2097152 + Math.trunc((Math.abs(rawSin24) * eSnap14) / 98304)));
              var woodKnock24 = Math.trunc((sin24FromPh24(ph2_24) * eSnap14) / 16384);
              var leatherClick24 = kind === "kick_metal"
                ? Math.trunc((Math.trunc((bp24 * 340) / 1024) * eSnap14) / 16384)
                : Math.trunc((Math.trunc((beaterLp24 * 260) / 1024) * eSnap14) / 16384);
              var knockW = kind === "kick_metal" ? 235 : 165;
              var body24 = Math.trunc((Math.trunc((punchBody24 * eShell14) / 16384) * (kind === "kick_metal" ? 820 : 770)) / 1024);
              var rawKick24 = Math.trunc(((body24 + Math.trunc((woodKnock24 * knockW) / 1024) + Math.trunc((leatherClick24 * 170) / 1024)) * kAtk10) / 1024);
              sigL24 = Math.trunc((rawKick24 * 4600000) / (1650000 + Math.abs(rawKick24)));
              sigR24 = sigL24;
            } else if (kind === "snare" || kind === "snare_off" || kind === "ghost") {
              // 2. 24-Bit 5-Profile Bessel IFFT Shell + Phi_s Dual-Wire Snare Engine (Splice 1301 Hz early shell+rim crack!)
              var atkSmp = sIdx === 3 ? 8 : (sIdx === 2 ? 6 : 12);
              var sAtk10 = i < atkSmp ? Math.trunc((i * 1024) / atkSmp) : 1024;
              var sHz = snProf.baseHz + Math.trunc((snProf.snapHz * eSnap14) / 16384) + (sIdx === 0 ? Math.trunc((14 * eShell14) / 16384) : (sIdx === 4 ? Math.trunc((16 * eShell14) / 16384) : 0));
              ph24 = (ph24 + Math.trunc((sHz * 16777216) / SAMPLE_RATE)) & 16777215;
              ph2_24 = (ph2_24 + Math.trunc((snProf.besselHz * 16777216) / SAMPLE_RATE)) & 16777215;
              ph3_24 = (ph3_24 + Math.trunc((snProf.rimHzA * 16777216) / SAMPLE_RATE)) & 16777215;
              ph4_24 = (ph4_24 + Math.trunc((snProf.rimHzB * 16777216) / SAMPLE_RATE)) & 16777215;
              var shMask = besselShellModal.tableSize - 1;
              var shPosQ10 = Math.trunc((i * sHz * 1024) / 188);
              var iSh = (shPosQ10 >>> 10) & shMask;
              var fSh = shPosQ10 & 1023;
              var modalShell24 = fsOps.readHermiteWaveInt24(besselShellModal.waveL, shMask, iSh, fSh);
              var wFund = sIdx === 4 ? 710 : (sIdx === 2 ? 580 : 660);
              var wBess = sIdx === 4 ? 210 : (sIdx === 2 ? 360 : 230);
              var shell24 = Math.trunc((sin24FromPh24(ph24) * wFund + sin24FromPh24(ph2_24) * wBess + modalShell24 * 180) / 1024);
              var rimEnv14 = Math.trunc((eSnap14 * (sIdx === 1 ? 690 : 580) + eShell14 * (sIdx === 2 ? 80 : 190)) / 1024);
              var rimWave24 = sIdx === 2
                ? sin24FromPh24(ph3_24)
                : Math.trunc((sin24FromPh24(ph3_24) * 580 + sin24FromPh24(ph4_24) * 444) / 1024);
              var rimHoop24 = Math.trunc((rimWave24 * rimEnv14) / 16384);
              var effRimGain = kind === "ghost" ? Math.trunc(snProf.rimGain / 3) : snProf.rimGain;
              var shellHit24 = Math.trunc((shell24 * eShell14) / 16384) + Math.trunc((rimHoop24 * effRimGain) / 1024);
              var wireBodyL24 = 0;
              if (kind === "snare_off") {
                wireBodyL24 = Math.trunc((beaterLp24 * 220) / 1024);
              } else if (snProf.monoPcm) {
                if ((i & 1) === 0) {
                  pcmHold24 = Math.trunc((bp24 * 390 + hp24 * 340 + air24 * 220) / 1024);
                }
                wireBodyL24 = pcmHold24;
              } else if (kind === "ghost") {
                wireBodyL24 = Math.trunc((beaterLp24 * 360 + bp24 * 664) / 1024);
              } else if (sIdx === 4) {
                wireBodyL24 = Math.trunc((beaterLp24 * 330 + bp24 * 540 + hp24 * 170 + air24 * 80) / 1024);
              } else if (sIdx === 0) {
                wireBodyL24 = Math.trunc((bp24 * 540 + hp24 * 250 + air24 * 120) / 1024);
              } else {
                wireBodyL24 = Math.trunc((bp24 * 510 + hp24 * 240 + air24 * 165) / 1024);
              }
              var wireMod10 = snProf.monoPcm ? 920 : (600 + Math.trunc((Math.abs(shell24) * 424) / 2097152));
              var wiresL24 = kind === "snare_off"
                ? wireBodyL24
                : Math.trunc((Math.trunc((wireBodyL24 * wireMod10) / 1024) * eWire14) / 16384);
              snareHaasRing[i & 31] = wiresL24;
              var wiresR24 = wiresL24;
              if (!snProf.monoPcm && kind !== "ghost" && kind !== "snare_off") {
                var airDiff24 = Math.trunc((Math.trunc((air24 * eWire14) / 16384) * 240) / 1024);
                if (sIdx === 4) {
                  wiresR24 = Math.trunc((snareHaasRing[(i - 17) & 31] * 640 + snareHaasRing[(i - 31) & 31] * 320) / 1024) - airDiff24;
                } else if (sIdx === 0) {
                  wiresR24 = Math.trunc((snareHaasRing[(i - 13) & 31] * 680 + snareHaasRing[(i - 29) & 31] * 240) / 1024) - airDiff24;
                } else {
                  wiresR24 = Math.trunc((snareHaasRing[(i - 11) & 31] * 860) / 1024) - airDiff24;
                }
              }
              var stickCrack24 = kind === "ghost"
                ? Math.trunc((Math.trunc((beaterLp24 * 460 + bp24 * 564) / 1024) * eSnap14) / 16384)
                : Math.trunc((Math.trunc((bp24 * 660 + air24 * 290) / 1024) * eSnap14) / 16384);
              var wGain = kind === "snare_off" ? 110 : (kind === "ghost" ? 250 : snProf.wireGain);
              var shWeight = kind === "snare_off" ? 920 : (kind === "ghost" ? 830 : (sIdx === 4 ? 850 : (sIdx === 2 ? 810 : 775)));
              var ckWeight = kind === "ghost" ? 280 : (sIdx === 1 ? 420 : 385);
              var mixSL24 = Math.trunc((Math.trunc((shellHit24 * shWeight + wiresL24 * wGain + stickCrack24 * ckWeight) / 1024) * sAtk10) / 1024);
              var mixSR24 = snProf.monoPcm
                ? mixSL24
                : Math.trunc((Math.trunc((shellHit24 * shWeight + wiresR24 * wGain + stickCrack24 * (ckWeight - 10)) / 1024) * sAtk10) / 1024);
              if (kind === "ghost") {
                mixSL24 = Math.trunc((mixSL24 * 490) / 1024);
                mixSR24 = Math.trunc((mixSR24 * 490) / 1024);
              }
              sigL24 = Math.trunc((mixSL24 * 5600000) / (1900000 + Math.abs(mixSL24)));
              sigR24 = Math.trunc((mixSR24 * 5600000) / (1900000 + Math.abs(mixSR24)));
            } else if (kind === "ride_elec" || kind === "crash_elec") {
              // 3. 24-Bit Mono Electronic Cymbal (dead-mono preserved, Chladni IFFT bronze core + PCM hold)
              var eAtk10 = i < 10 ? Math.trunc((i * 1024) / 10) : 1024;
              var eCym14 = envCym20 >>> 6;
              ph24 = (ph24 + Math.trunc((504 * 16777216) / SAMPLE_RATE)) & 16777215;
              var rim504_24 = Math.trunc((sin24FromPh24(ph24) * eShell14) / 16384);
              var eMask = bronzePlateModal.tableSize - 1;
              var chElec24 = bronzePlateModal.waveL[i & eMask];
              if ((i & 1) === 0) {
                pcmHold24 = kind === "crash_elec"
                  ? Math.trunc((hp24 * 380 + air24 * 280 + chElec24 * 480 + bp24 * 160) / 1024)
                  : Math.trunc((hp24 * 290 + air24 * 340 + chElec24 * 560) / 1024);
              }
              ph2_24 = (ph2_24 + Math.trunc((4368 * 16777216) / SAMPLE_RATE)) & 16777215;
              var pingElec24 = kind === "ride_elec"
                ? Math.trunc((Math.trunc((sin24FromPh24(ph2_24) * eSnap14) / 16384) * 320) / 1024)
                : Math.trunc((Math.trunc((hp24 * eSnap14) / 16384) * 260) / 1024);
              var bodyElec24 = Math.trunc((Math.trunc((pcmHold24 * eCym14) / 16384) * (kind === "crash_elec" ? 840 : 760)) / 1024);
              var rawElec24 = bodyElec24 + pingElec24 + Math.trunc((rim504_24 * (kind === "crash_elec" ? 180 : 105)) / 1024);
              cymLowL24 += fsOps.phiCarryDivInto((rawElec24 - cymLowL24) * (kind === "crash_elec" ? 130 : 240), 1024, remDrum, 4);
              var hpElec24 = Math.trunc(((rawElec24 - cymLowL24) * eAtk10) / 1024);
              sigL24 = Math.trunc((hpElec24 * 5200000) / (1750000 + Math.abs(hpElec24)));
              sigR24 = sigL24;
            } else if (isAnyHat || isAnyRide) {
              // 4. 24-Bit Splice-Calibrated Chladni B20 Cast-Bronze Hi-Hats (avgZcHz ~ 9559 Hz) & 3-Zone Rides (0 6-oscillator FM clang!):
              var isHat = isAnyHat;
              var isTipHat = (kind === "hat_c_tip");
              var isWarm15 = (kind === "hat_15_warm");
              var cAtk10 = i < 12 ? Math.trunc((i * 1024) / 12) : 1024;
              var brMask = bronzePlateModal.tableSize - 1;
              var pitchRate10 = isWarm15 ? 890 : (isAnyRide ? (kind === "ride_shoulder" ? 910 : 960) : (isTipHat ? 1140 : 1036));
              var posQ10 = i * pitchRate10 + Math.trunc(air24 / 8192);
              var idxB = (posQ10 >>> 10) & brMask;
              var fracB = posQ10 & 1023;
              var metalHiL24 = fsOps.readHermiteWaveInt24(bronzePlateModal.waveL, brMask, idxB, fracB);
              var metalHiR24 = fsOps.readHermiteWaveInt24(bronzePlateModal.waveR, brMask, (idxB + 97) & brMask, fracB);

              var bronzeWashL24 = (kind === "hat_sizzle" || kind === "hat_bark")
                ? Math.trunc((bp24 * (kind === "hat_bark" ? 260 : 130) + hp24 * 370 + air24 * 290 + metalHiL24 * 580) / 1024)
                : (isHat
                  ? Math.trunc((hp24 * 400 + air24 * 350 + metalHiL24 * 560) / 1024)
                  : Math.trunc((bp24 * (kind === "ride_shoulder" ? 310 : 185) + hp24 * 310 + air24 * 170 + metalHiL24 * 610) / 1024));
              var bronzeWashR24 = (kind === "hat_sizzle" || kind === "hat_bark")
                ? Math.trunc((bp24 * (kind === "hat_bark" ? 245 : 120) + hp24 * 355 + air24 * 275 + metalHiR24 * 595) / 1024)
                : (isHat
                  ? Math.trunc((hp24 * 385 + air24 * 335 + metalHiR24 * 575) / 1024)
                  : Math.trunc((bp24 * (kind === "ride_shoulder" ? 295 : 170) + hp24 * 295 - air24 * 150 + metalHiR24 * 615) / 1024));
              cymHaasRing[i & 31] = bronzeWashR24;
              var haasTap = (kind === "hat_open_close" || kind === "ride_shoulder") ? 29 : (kind === "hat_o" ? 17 : (kind === "hat_sizzle" ? 13 : 19));
              var haasWashR24 = cymHaasRing[(i - haasTap) & 31];
              var eLongCym14 = Math.max(0, (envCym20 - envCymRise20) >>> 6);
              var rawCymL24 = 0, rawCymR24 = 0;

              if (isAnyRide) {
                var bellF1 = kind === "ride_bell" ? 1520 : 1460;
                ph24 = (ph24 + Math.trunc((bellF1 * 16777216) / SAMPLE_RATE) + Math.trunc(metalHiL24 / 1024)) & 16777215;
                var eRidePing14 = ridePingEnv;
                ridePingEnv = (ridePingEnv * (kind === "ride_bell" ? 16290 : 16230)) >> 14;
                var cupTick24 = Math.trunc((sin24FromPh24(ph24) * eRidePing14) / 16384);
                var washL24 = Math.trunc((bronzeWashL24 * eLongCym14) / 16384);
                var washR24 = Math.trunc((haasWashR24 * eLongCym14) / 16384);
                var tipClick24 = Math.trunc((Math.trunc((hp24 * 580 + air24 * 444) / 1024) * eSnap14) / 16384);
                if (kind === "ride_shoulder") {
                  rawCymL24 = Math.trunc((cupTick24 * 105 + washL24 * 895 + tipClick24 * 235) / 1024);
                  rawCymR24 = Math.trunc((cupTick24 * 90 + washR24 * 915 + tipClick24 * 215) / 1024);
                } else if (kind === "ride_bell") {
                  rawCymL24 = Math.trunc((cupTick24 * 295 + washL24 * 635 + tipClick24 * 355) / 1024);
                  rawCymR24 = Math.trunc((cupTick24 * 270 + washR24 * 665 + tipClick24 * 335) / 1024);
                } else {
                  rawCymL24 = Math.trunc((cupTick24 * 145 + washL24 * 790 + tipClick24 * 305) / 1024);
                  rawCymR24 = Math.trunc((cupTick24 * 130 + washR24 * 825 + tipClick24 * 285) / 1024);
                }
              } else if (kind === "hat_open_close") {
                var clutchIdx = 12000;
                var choke10 = 1024;
                var chick14 = 0;
                if (i >= clutchIdx) {
                  var dt = i - clutchIdx;
                  choke10 = Math.max(96, 1024 - Math.trunc((dt * 860) / 2640));
                  if (dt < 520) chick14 = Math.trunc(((520 - dt) * 10880) / 520);
                }
                ph2_24 = (ph2_24 + Math.trunc((97 * 16777216) / SAMPLE_RATE)) & 16777215;
                var ocMod10 = 870 + Math.trunc((sin16384((ph2_24 >>> 10) & 16383) * 154) / 1024);
                var ocTip24 = Math.trunc((Math.trunc((hp24 * 540 + air24 * 484) / 1024) * Math.max(eSnap14, chick14)) / 16384);
                var ocEnv14 = Math.trunc((eLongCym14 * choke10) / 1024);
                rawCymL24 = Math.trunc((Math.trunc((bronzeWashL24 * ocMod10) / 1024) * ocEnv14) / 16384) + Math.trunc((ocTip24 * 410) / 1024);
                rawCymR24 = Math.trunc((Math.trunc((-haasWashR24 * (1740 - ocMod10)) / 1024) * ocEnv14) / 16384) + Math.trunc((ocTip24 * 430) / 1024);
              } else if (kind === "hat_pedal") {
                ph2_24 = (ph2_24 + Math.trunc((146 * 16777216) / SAMPLE_RATE)) & 16777215;
                var cupThump24 = Math.trunc((sin24FromPh24(ph2_24) * eSnap14) / 16384);
                var chickAir24 = Math.trunc((Math.trunc((bp24 * 360 + hp24 * 480 + air24 * 320) / 1024) * eTail14) / 16384);
                rawCymL24 = Math.trunc((Math.trunc((bronzeWashL24 * eTail14) / 16384) * 620 + chickAir24 * 460 + cupThump24 * 220) / 1024);
                rawCymR24 = Math.trunc((Math.trunc((bronzeWashR24 * eTail14) / 16384) * 650 + chickAir24 * 480 + cupThump24 * 200) / 1024);
              } else if (kind === "hat_bark" || kind === "hat_15_warm") {
                ph2_24 = (ph2_24 + Math.trunc(((isWarm15 ? 79 : 113) * 16777216) / SAMPLE_RATE)) & 16777215;
                var bkMod10 = 860 + Math.trunc((sin16384((ph2_24 >>> 10) & 16383) * 164) / 1024);
                var bkTip24 = Math.trunc((Math.trunc((bp24 * 260 + hp24 * 480 + air24 * 390) / 1024) * eSnap14) / 16384);
                var eBark14 = envCym20 >>> 6;
                rawCymL24 = Math.trunc((Math.trunc((bronzeWashL24 * bkMod10) / 1024) * eBark14) / 16384) + Math.trunc((bkTip24 * 420) / 1024);
                rawCymR24 = Math.trunc((Math.trunc((haasWashR24 * (1720 - bkMod10)) / 1024) * eBark14) / 16384) + Math.trunc((bkTip24 * 440) / 1024);
              } else if (kind === "hat_sizzle") {
                ph2_24 = (ph2_24 + Math.trunc((83 * 16777216) / SAMPLE_RATE)) & 16777215;
                ph3_24 = (ph3_24 + Math.trunc((131 * 16777216) / SAMPLE_RATE)) & 16777215;
                var snakeModL10 = 820 + Math.trunc((sin16384((ph2_24 >>> 10) & 16383) * 140 + sin16384((ph3_24 >>> 10) & 16383) * 96) / 1024);
                var snakeModR10 = 820 - Math.trunc((sin16384((ph2_24 >>> 10) & 16383) * 110 - sin16384((ph3_24 >>> 10) & 16383) * 116) / 1024);
                var tipSiz24 = Math.trunc((Math.trunc((hp24 * 500 + air24 * 524) / 1024) * eSnap14) / 16384);
                rawCymL24 = Math.trunc((Math.trunc((bronzeWashL24 * snakeModL10) / 1024) * eLongCym14) / 16384) + Math.trunc((tipSiz24 * 310) / 1024);
                rawCymR24 = Math.trunc((Math.trunc((haasWashR24 * snakeModR10) / 1024) * eLongCym14) / 16384) + Math.trunc((tipSiz24 * 330) / 1024);
              } else if (kind === "hat_o") {
                ph2_24 = (ph2_24 + Math.trunc((97 * 16777216) / SAMPLE_RATE)) & 16777215;
                var plateMod10 = 870 + Math.trunc((sin16384((ph2_24 >>> 10) & 16383) * 154) / 1024);
                var tipAirO24 = Math.trunc((Math.trunc((hp24 * 540 + air24 * 484) / 1024) * eSnap14) / 16384);
                rawCymL24 = Math.trunc((Math.trunc((bronzeWashL24 * plateMod10) / 1024) * eLongCym14) / 16384) + Math.trunc((tipAirO24 * 380) / 1024);
                rawCymR24 = Math.trunc((Math.trunc((haasWashR24 * (1740 - plateMod10)) / 1024) * eLongCym14) / 16384) + Math.trunc((tipAirO24 * 400) / 1024);
              } else {
                var tipAirC24 = Math.trunc((Math.trunc((hp24 * (isTipHat ? 430 : 510) + air24 * (isTipHat ? 594 : 514)) / 1024) * eSnap14) / 16384);
                var bodyW = isTipHat ? 720 : 880;
                var tipW = isTipHat ? 520 : 440;
                rawCymL24 = Math.trunc((Math.trunc((bronzeWashL24 * eTail14) / 16384) * bodyW) / 1024) + Math.trunc((tipAirC24 * tipW) / 1024);
                rawCymR24 = Math.trunc((Math.trunc((bronzeWashR24 * eTail14) / 16384) * (bodyW + 30)) / 1024) + Math.trunc((tipAirC24 * (tipW + 20)) / 1024);
              }
              var lpCutCym = isTipHat ? 850 : (isWarm15 ? 730 : (isHat ? 790 : (kind === "ride_shoulder" ? 650 : 700)));
              cymLp1L24 += fsOps.phiCarryDivInto((rawCymL24 - cymLp1L24) * lpCutCym, 1024, remDrum, 4);
              cymLp2L24 += fsOps.phiCarryDivInto((cymLp1L24 - cymLp2L24) * lpCutCym, 1024, remDrum, 5);
              cymLp1R24 += fsOps.phiCarryDivInto((rawCymR24 - cymLp1R24) * lpCutCym, 1024, remDrum, 6);
              cymLp2R24 += fsOps.phiCarryDivInto((cymLp1R24 - cymLp2R24) * lpCutCym, 1024, remDrum, 7);
              var hpAlpha = isTipHat ? 446 : (kind === "hat_pedal" ? 210 : ((kind === "hat_bark" || isWarm15) ? 260 : (kind === "hat_sizzle" ? 310 : (isHat ? 402 : (kind === "ride_shoulder" ? 225 : 250)))));
              cymLowL24 += fsOps.phiCarryDivInto((cymLp2L24 - cymLowL24) * hpAlpha, 1024, remDrum, 8);
              cymLowR24 += fsOps.phiCarryDivInto((cymLp2R24 - cymLowR24) * hpAlpha, 1024, remDrum, 9);
              var hiStage1L24 = cymLp2L24 - cymLowL24;
              var hiStage1R24 = cymLp2R24 - cymLowR24;
              if (isHat || isAnyRide) {
                var hpAlpha2 = kind === "hat_sizzle" ? 290 : (isAnyRide ? 210 : hpAlpha);
                cymLow2L24 += Math.trunc(((hiStage1L24 - cymLow2L24) * hpAlpha2) / 1024);
                cymLow2R24 += Math.trunc(((hiStage1R24 - cymLow2R24) * hpAlpha2) / 1024);
                hiStage1L24 -= cymLow2L24;
                hiStage1R24 -= cymLow2R24;
              }
              var smCymL24 = Math.trunc((hiStage1L24 * cAtk10) / 1024);
              var smCymR24 = Math.trunc((hiStage1R24 * cAtk10) / 1024);
              sigL24 = Math.trunc((smCymL24 * 5400000) / (1650000 + Math.abs(smCymL24)));
              sigR24 = Math.trunc((smCymR24 * 5400000) / (1650000 + Math.abs(smCymR24)));
            } else {
              // 5. 24-Bit Bessel IFFT 2-Head Toms + Q20 Deep Pitch-Drop Big-Room Toms (Splice 361 Hz early stick+head!)
              var tAtk10 = i < 16 ? Math.trunc((i * 1024) / 16) : 1024;
              var tBase = (kind === "tom_hi" || kind === "tom_room_hi") ? 156 : ((kind === "tom_mid" || kind === "tom_room_mid") ? 117 : (isBigRoomTom ? 86 : 88));
              var bendSnap = isBigRoomTom ? 96 : 68;
              var bendShell = isBigRoomTom ? 38 : 22;
              var tHz = tBase + Math.trunc((bendSnap * eSnap14) / 16384) + Math.trunc((bendShell * eShell14) / 16384);
              var tBesselHz = Math.trunc((tHz * 19) / 12);
              ph24 = (ph24 + Math.trunc((tHz * 16777216) / SAMPLE_RATE)) & 16777215;
              ph2_24 = (ph2_24 + Math.trunc((tBesselHz * 16777216) / SAMPLE_RATE)) & 16777215;
              ph3_24 = (ph3_24 + Math.trunc((tHz * 2 * 16777216) / SAMPLE_RATE)) & 16777215;
              var eTomBody14 = isBigRoomTom ? (envTom20 >>> 6) : eTail14;
              var tmMask = besselShellModal.tableSize - 1;
              var tmPosQ10 = Math.trunc((i * tHz * 1024) / 188);
              var modalTom24 = fsOps.readHermiteWaveInt24(besselShellModal.waveL, tmMask, (tmPosQ10 >>> 10) & tmMask, tmPosQ10 & 1023);
              var tomFund24 = Math.trunc((sin24FromPh24(ph24) * eTomBody14) / 16384);
              var tomBessEnv14 = isBigRoomTom ? Math.trunc((eShell14 * 580 + eTomBody14 * 444) / 1024) : eShell14;
              var tomBessel24 = Math.trunc((Math.trunc((sin24FromPh24(ph2_24) * 720 + modalTom24 * 304) / 1024) * tomBessEnv14) / 16384);
              var tomReso24 = Math.trunc((sin24FromPh24(ph3_24) * Math.trunc((eSnap14 * 520 + eShell14 * 240) / 1024)) / 16384);
              var stickT24 = Math.trunc((Math.trunc((bp24 * 540 + beaterLp24 * 484) / 1024) * eSnap14) / 16384);
              var rawTomL24 = Math.trunc((Math.trunc((tomFund24 * (isBigRoomTom ? 810 : 730) + tomBessel24 * (isBigRoomTom ? 230 : 220) + tomReso24 * (isBigRoomTom ? 160 : 150) + stickT24 * 370) / 1024) * tAtk10) / 1024);
              if (isBigRoomTom) {
                snareHaasRing[i & 31] = rawTomL24;
              } else {
                snareHaasRing[i & 15] = rawTomL24;
              }
              var rawTomR24 = isBigRoomTom
                ? (Math.trunc((rawTomL24 * 710) / 1024) + Math.trunc((snareHaasRing[(i - 19) & 31] * 210 + snareHaasRing[(i - 29) & 31] * 140) / 1024))
                : (Math.trunc((rawTomL24 * 820) / 1024) + Math.trunc((snareHaasRing[(i - 13) & 15] * 204) / 1024));
              sigL24 = Math.trunc((rawTomL24 * 5400000) / (1850000 + Math.abs(rawTomL24)));
              sigR24 = Math.trunc((rawTomR24 * 5400000) / (1850000 + Math.abs(rawTomR24)));
            }

            if (i === 0) {
              sigL24 = 0;
              sigR24 = 0;
            }
            var fadedL24 = Math.trunc((sigL24 * endFade10) / 1024);
            var fadedR24 = Math.trunc((sigR24 * endFade10) / 1024);
            var rawL24 = fsOps.phiCarryDivInto(fadedL24 * gBps, 10000, remDrum, 10);
            var rawR24 = fsOps.phiCarryDivInto(fadedR24 * gBps, 10000, remDrum, 11);
            var sL = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawL24 * panL) / 1024)));
            var sR = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((rawR24 * panR) / 1024)));
            pcmL[i] = sL;
            pcmR[i] = sR;
            var mag = Math.max(Math.abs(sL), Math.abs(sR));
            if (mag > peak) peak = mag;
            envSnap = (envSnap * snapMul) >> 14;
            envShell = (envShell * shellMul) >> 14;
            var curTailMul = kind === "hat_c_tip"
              ? (16366 - Math.min(104, Math.trunc(i / 10)))
              : (kind === "hat_c" ? (16374 - Math.min(86, Math.trunc(i / 14))) : tailMul);
            envTail = (envTail * curTailMul) >> 14;
            if (envCym20 > 0) {
              envCym20 = Math.max(0, envCym20 - Math.max(1, Math.trunc(envCym20 / cymTau)));
            }
            if (envTom20 > 0 && isBigRoomTom) {
              envTom20 = Math.max(0, envTom20 - Math.max(1, Math.trunc(envTom20 / tomTau)));
            }
            if (envCymRise20 > 0) {
              envCymRise20 = Math.max(0, envCymRise20 - Math.max(1, Math.trunc(envCymRise20 / cymRiseTau)));
            }
            if (envWire20 > 0) {
              var wireTauNow = kind === "ghost" ? Math.max(720, Math.trunc(snProf.wireTau / 2)) : snProf.wireTau;
              envWire20 = Math.max(0, envWire20 - Math.max(1, Math.trunc(envWire20 / wireTauNow)));
            }
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        function buildRhombicClave(preset, strideIn, useTick3) {
          var stride = Math.max(1, Math.trunc(strideIn || 3));
          var word;
          if (preset === "iter1") word = prngOps.buildAmmannWord(1);
          else if (preset === "iter2") word = prngOps.buildAmmannWord(2);
          else if (preset === "iter3") word = prngOps.buildAmmannWord(3);
          else if (preset === "s30") word = prngOps.buildAmmannWord(4).slice(0, 29);
          else if (preset === "full239" || preset === "word239") {
            word = [];
            for (var fi = 0; fi < prngOps.AMMANN_239.length; fi++) word.push(prngOps.AMMANN_239[fi]);
          } else if (preset === "weyl239") {
            word = [];
            for (var wk = 0; wk < 239; wk++) {
              var wVal = ((985 * wk) + 408) % 2378;
              word.push(wVal < 1682 ? 1 : 0);
            }
          } else word = prngOps.AMMANN_239.slice(0, 32);

          var len = word.length;
          var crest = [], ret = [], fill = [];
          var consec = 0, crestHits = 0, retHits = 0, pinches = [];

          for (var i = 0; i < len; i++) {
            var cHit = word[i];
            if (cHit) { consec++; crestHits++; } else consec = 0;
            var rHit = ((len - 1 - i) % stride === 0) ? 1 : 0;
            var fHit = (useTick3 && consec >= 3) ? 1 : 0;
            if (fHit) rHit = 1;
            if (rHit) retHits++;
            if (cHit && rHit) pinches.push(i + 1);
            crest.push(cHit);
            ret.push(rHit);
            fill.push(fHit);
          }
          return {
            len: len,
            crest: crest,
            ret: ret,
            fill135: fill,
            crestHits: crestHits,
            retHits: retHits,
            pinches: pinches
          };
        }

        function synthClaveStepInt24(claveObj, stepIdx, tonicHz, gainBps) {
          var len = claveObj && claveObj.crest ? claveObj.crest.length : 0;
          if (!len) return { pcmL: new Int32Array(0), pcmR: new Int32Array(0), peak: 0, label: "Empty", ratio: "1:1", centsTenths: 0 };
          var i = ((Math.trunc(stepIdx) % len) + len) % len;
          var c = claveObj.crest[i], r = claveObj.ret[i], f = claveObj.fill135[i];
          var tonicT = Math.trunc(tonicHz || 264) * 10;
          var gBps = Math.trunc(gainBps || 7800);

          if (c && r) {
            var bell = [Math.trunc(tonicT / 2), Math.trunc((tonicT * 3) / 2), Math.trunc((tonicT * 7) / 4)];
            var bPcm = renderVoicesInt24(bell, 240, "s20", gBps, 0);
            return { pcmL: bPcm.pcmL, pcmR: bPcm.pcmR, peak: bPcm.peak, label: "Moiré Pinch Chime 8'∩&, (Step " + (i + 1) + ")", ratio: "3:2 + 7:4", centsTenths: 9688, hit: true };
          }
          if (c) {
            var crestF = [Math.trunc(tonicT / 2), tonicT];
            var cPcm = renderVoicesInt24(crestF, 150, "perc_crest", gBps, -1);
            return { pcmL: cPcm.pcmL, pcmR: cPcm.pcmR, peak: cPcm.peak, label: "Axial Crest 8' Hit (Step " + (i + 1) + ")", ratio: "1:1", centsTenths: 0, hit: true };
          }
          if (r) {
            var retF = f ? [Math.trunc((tonicT * 15) / 8), Math.trunc((tonicT * 4) / 3)] : [Math.trunc((tonicT * 4) / 3)];
            var rPcm = renderVoicesInt24(retF, 150, "perc_ret", gBps, 1);
            return { pcmL: rPcm.pcmL, pcmR: rPcm.pcmR, peak: rPcm.peak, label: (f ? "Tick-3 135° Breaker ! " : "Orthogonal Return &, ") + "(Step " + (i + 1) + ")", ratio: f ? "15:8" : "4:3", centsTenths: 4980, hit: true };
          }
          return { pcmL: new Int32Array(2400), pcmR: new Int32Array(2400), peak: 0, label: "Rest", ratio: "1:1", centsTenths: 0, hit: false };
        }

        // 7,801-Stem Master Lexicon + 3-Token Homograph Musical Motif Transducer & ZLQ-12 Score Codec
        function transduceTextToMotif(rawPassage) {
          var raw = String(rawPassage || "").trim();
          var words = raw ? raw.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/) : [];
          var lexPort = ports.optional("dqf.kinematic_lexicon");
          var list = [];
          var hasT3 = false, hasT1 = false, hasT0 = false;
          var prevKind = "";
          var inNp = false;
          var clauseHasVerb = false;

          for (var i = 0; i < words.length; i++) {
            var w = words[i];
            if (!w) continue;
            if (w === "sever" || w === "cut" || w === "stroke" || w === "rupture" || w === "shatter") hasT3 = true;
            if (w === "harmony" || w === "align" || w === "sync" || w === "synchronize" || w === "unite") hasT1 = true;
            if (w === "equilibrium" || w === "bleed" || w === "drain" || w === "subside") hasT0 = true;
            if (ROS_DETS[w] === 1) { inNp = true; continue; }
            if (ROS_MODALS[w] === 1) { inNp = false; continue; }

            var prev = i > 0 ? words[i - 1] : "";
            var next = i + 1 < words.length ? words[i + 1] : "";
            var opId = 0;
            var subRoleId = 0;
            var tokLabel = w;

            // 1. Check exact Music Lab homograph overrides first for canonical test-vector fidelity,
            //    then consult the full 7,801-stem @dqf/kinematic-lexicon (including phrasals & compounds)!
            var entry = resolveFallbackStem(w);
            var nextEntry = next ? resolveFallbackStem(next) : null;
            var nextStartsArg = (ROS_DETS[next] === 1) || Boolean(nextEntry && nextEntry[0] > 0);
            if (!nextStartsArg && lexPort && lexPort.ops && next) {
              var nxtStem = lexPort.ops.resolveStem(next);
              if (nxtStem && nxtStem.code >= 0) nextStartsArg = true;
            }

            if (entry) {
              var nOp = entry[0], vOp = entry[1];
              var useVerb = (nOp === 0) || (vOp > 0 && (
                ROS_MODALS[prev] === 1 ||
                (!ROS_DETS[prev] && i === 0 && nextStartsArg) ||
                (!ROS_DETS[prev] && prevKind === "noun" && (nextStartsArg || next === "against" || next === "toward" || next === "into" || next === "at"))
              ));
              if (!(nOp === 0 && ROS_DETS[prev] === 1)) {
                opId = useVerb ? vOp : nOp;
              }
            } else if (lexPort && lexPort.ops) {
              var cls = lexPort.ops.classifyInContext(prev, w, next, {
                atClauseStart: (i === 0),
                inNounPhrase: inNp,
                subjectSeen: (prevKind === "noun"),
                clauseHasVerb: clauseHasVerb,
                nextStartsArg: nextStartsArg
              });
              if (cls && cls.matched && cls.op >= 1 && cls.op <= 15) {
                opId = cls.op;
                subRoleId = cls.subRole || 0;
                if (cls.consumedNext && next) {
                  tokLabel = w + " " + next;
                  i++;
                }
              }
            }

            if (opId && ROSETTA_15[opId]) {
              var meta = ROSETTA_15[opId];
              prevKind = meta.kind;
              if (meta.kind === "verb") { clauseHasVerb = true; inNp = false; }
              else { inNp = false; }
              list.push({
                idx: list.length,
                op: opId,
                subRole: subRoleId,
                text: tokLabel,
                sym: meta.sym,
                opName: meta.name,
                kind: meta.kind,
                roleDesc: meta.role,
                gen: [meta.gen[0], meta.gen[1]],
                ratio: [meta.ratio[0], meta.ratio[1]]
              });
            }
          }

          var cadSteps = [
            { op: 2, text: "T2_cad1", sym: "#", opName: "HALF_CAD_1", kind: "verb", roleDesc: "T2 Half-Cadence Subdominant", gen: [4, 3], ratio: [4, 3] },
            { op: 3, text: "T2_cad2", sym: "@", opName: "HALF_CAD_2", kind: "verb", roleDesc: "T2 Charged Tritone Suspension", gen: [17, 12], ratio: [17, 12] }
          ];
          var terminalId = "T2";
          var badgeTxt = "[T2 Half-Cadence Suspension @(17,12)]";

          if (hasT3) {
            terminalId = "T3";
            badgeTxt = "[T3 Terminal Rupture (15,8)→(6,5)]";
            cadSteps = [
              { op: 8,  text: "T3_cad1", sym: "!", opName: "RUPTURE_1", kind: "verb", roleDesc: "T3 Leading-Tone Snap", gen: [15, 8], ratio: [15, 8] },
              { op: 15, text: "T3_cad2", sym: "-", opName: "RUPTURE_2", kind: "verb", roleDesc: "T3 Left-Chiral Minor Collapse", gen: [-7, 5], ratio: [6, 5] }
            ];
          } else if (hasT1) {
            terminalId = "T1";
            badgeTxt = "[T1 Authentic Octave Lock @(2,1)]";
            cadSteps = [
              { op: 9,  text: "T1_cad1", sym: "|", opName: "AUTH_CAD_1", kind: "verb", roleDesc: "T1 Dominant Seventh Prep", gen: [16, 9], ratio: [16, 9] },
              { op: 11, text: "T1_cad2", sym: "=", opName: "AUTH_CAD_2", kind: "verb", roleDesc: "T1 Perfect Fifth Dominant", gen: [3, 2], ratio: [3, 2] },
              { op: 2,  text: "T1_cad3", sym: "#", opName: "AUTH_CAD_3", kind: "verb", roleDesc: "T1 Octave Tonic Unification", gen: [2, 1], ratio: [2, 1] }
            ];
          } else if (hasT0) {
            terminalId = "T0";
            badgeTxt = "[T0 Plagal Baseline Reset #0]";
            cadSteps = [
              { op: 2, text: "T0_cad1", sym: "#", opName: "PLAGAL_IV", kind: "verb", roleDesc: "T0 Subdominant Fourth Cushion", gen: [4, 3], ratio: [4, 3] },
              { op: 2, text: "T0_cad2", sym: "#", opName: "PLAGAL_I",  kind: "verb", roleDesc: "T0 Baseline Datum Unison #0", gen: [1, 1], ratio: [1, 1] }
            ];
          }

          for (var c = 0; c < cadSteps.length; c++) {
            var cs = cadSteps[c];
            cs.idx = list.length;
            list.push(cs);
          }

          // Pure Zero-Letter ZLQ-12 Harmonic Score Packet (0 [A-Za-z], <= 3 ':'/line, verbatim '\')
          var zLines = [];
          var chunk = [];
          for (var z = 0; z < list.length; z++) {
            var item = list[z];
            chunk.push(item.sym + "(" + item.ratio[0] + "," + item.ratio[1] + ")");
            if (chunk.length === 6 || z === list.length - 1) {
              var g1 = chunk.slice(0, 3).join(" -> ");
              var g2 = chunk.slice(3).join(" -> ");
              var body = g2 ? (g1 + " : " + g2) : g1;
              var tail = (z === list.length - 1) ? " : -> # @ (0,0) . ]" : " -> \\ $ (0,0) ]";
              zLines.push("[ " + body + tail);
              chunk = [];
            }
          }
          var z12Packet = zLines.join("\n");
          var letters = (z12Packet.match(/[A-Za-z]/g) || []).length;
          var maxHops = 0;
          for (var ln = 0; ln < zLines.length; ln++) {
            var h = (zLines[ln].match(/:/g) || []).length;
            if (h > maxHops) maxHops = h;
          }

          return {
            tokens: list,
            terminal: terminalId,
            terminalBadge: badgeTxt,
            z12Packet: z12Packet,
            z12Valid: (letters === 0 && maxHops <= 3),
            maxColons: maxHops
          };
        }

        // Bijective Zero-Letter ZLQ-12 Motif Packet Decoder: recovers playable motif tokens directly from ZLQ-12!
        function parseZ12MotifPacket(z12Text) {
          var src = String(z12Text || "");
          var rx = /([_#@\/^~>!|$=+%?-])\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g;
          var tokens = [];
          var m;
          while ((m = rx.exec(src)) !== null) {
            var sym = m[1];
            var r0 = parseInt(m[2], 10);
            var r1 = parseInt(m[3], 10);
            if (r0 === 0 && r1 === 0) continue; // skip terminal (0,0) datum markers
            var opId = SYM_TO_OP15[sym] || 2;
            var meta = ROSETTA_15[opId];
            tokens.push({
              idx: tokens.length,
              op: opId,
              text: meta.name,
              sym: sym,
              opName: meta.name,
              kind: meta.kind,
              roleDesc: meta.role,
              gen: [meta.gen[0], meta.gen[1]],
              ratio: [r0, r1]
            });
          }
          return tokens;
        }

        // 1D Temporal Quasicrystal L:S Tile Duration Resolver (Isochronous 1:1, Silver 5:2, Pell 7:3, Demi-Clave 3:2)
        function resolveQuasicrystalStepMs(baseStepMsIn, isLongTile, ratioId) {
          var baseMs = Math.max(16, Math.trunc(baseStepMsIn || 120));
          var rId = String(ratioId || "1:1");
          var lNum = 1, sNum = 1;
          if (rId === "5:2") { lNum = 5; sNum = 2; }
          else if (rId === "7:3") { lNum = 7; sNum = 3; }
          else if (rId === "3:2") { lNum = 3; sNum = 2; }
          else return baseMs;
          var w = isLongTile ? lNum : sNum;
          return Math.max(14, Math.trunc((2 * baseMs * w) / (lNum + sNum)));
        }

        // 3-Voice Iso-L_rad (4,4) Converging Microtonal Canon: 3 asymmetric preimage orbits converge onto #@(0,0) on exact Pulse 13
        function renderIsoLradCanonInt24(tonicHzIn, pulseMsIn, waveModeIn, gainBpsIn, optSeeds3) {
          var tonicHz = Math.max(55, Math.trunc(tonicHzIn || 147));
          var tonicT = tonicHz * 10;
          var pulseMs = Math.max(40, Math.trunc(pulseMsIn || 170));
          var wMode = waveModeIn || "s20";
          var gBps = Math.trunc(gainBpsIn || 7800);
          var c44 = l02Port.ops.expandPreimages(4, 4);
          var bw = c44.basalWindow;
          var seeds = (Array.isArray(optSeeds3) && optSeeds3.length === 3)
            ? optSeeds3
            : [bw[2] || [12, 2], bw[14] || [23, 5], bw[26] || [34, 6]];
          var orbits = [
            encodeOrbit53(seeds[0][0], seeds[0][1]),
            encodeOrbit53(seeds[1][0], seeds[1][1]),
            encodeOrbit53(seeds[2][0], seeds[2][1])
          ];
          var convergePulse = orbits[0].lRad; // exact 12 pulses before P7 #@(0,0)
          var totalPulses = convergePulse + 4;
          var pulseSamples = Math.trunc((SAMPLE_RATE * pulseMs) / 1000);
          var totalSamples = totalPulses * pulseSamples + Math.trunc((SAMPLE_RATE * 500) / 1000);
          var mixL = new Int32Array(totalSamples);
          var mixR = new Int32Array(totalSamples);
          var pans = [-1, 0, 1];
          var octaves = [1, 1, 2];

          for (var v = 0; v < 3; v++) {
            var states = orbits[v].states;
            var curP = 0;
            for (var sIdx = 0; sIdx < states.length; sIdx++) {
              var st = states[sIdx];
              var isGround = (st.pair[0] === 0 && st.pair[1] === 0);
              var pw = isGround ? 4 : gatePulseWeight(st.op, true);
              var durMs = pw * pulseMs + (isGround ? 240 : 65);
              var freqs;
              if (isGround) {
                freqs = v === 0 ? [Math.trunc(tonicT / 2), tonicT]
                  : (v === 1 ? [tonicT, Math.trunc((tonicT * 3) / 2)] : [Math.trunc((tonicT * 5) / 4), tonicT * 2]);
              } else {
                var info = pairToRatioInfo(st.pair[0], st.pair[1]);
                var fT = Math.trunc((tonicT * info.num * octaves[v]) / info.den);
                while (fT > tonicT * 4) fT = Math.trunc(fT / 2);
                freqs = [fT];
              }
              var seg = renderVoicesInt24(freqs, durMs, isGround ? "s20" : wMode, 8200, pans[v]);
              var startS = curP * pulseSamples;
              var maxK = Math.min(seg.pcmL.length, totalSamples - startS);
              for (var k = 0; k < maxK; k++) {
                mixL[startS + k] += Math.trunc((seg.pcmL[k] * 56) / 100);
                mixR[startS + k] += Math.trunc((seg.pcmR[k] * 56) / 100);
              }
              curP += pw;
            }
          }
          var peak = dspOps.finalizeMasterBusInt24(mixL, mixR, gBps);
          return {
            pcmL: mixL,
            pcmR: mixR,
            peak: peak,
            seeds: seeds,
            convergePulse: convergePulse,
            totalPulses: totalPulses
          };
        }

        var musicOps = {
          SAMPLE_RATE: SAMPLE_RATE,
          INT24_MAX: INT24_MAX,
          CEIL_SQ53: CEIL_SQ53,
          PELL_SQ2_NUM: PELL_SQ2_NUM,
          PELL_SQ2_DEN: PELL_SQ2_DEN,
          sin256: sin256,
          cos256: cos256,
          sin16384: sin16384,
          project3D: project3D,
          foldOctaveRatio: foldOctaveRatio,
          centsTenthsFromRatio: centsTenthsFromRatio,
          ratioFromCentsTenths: ratioFromCentsTenths,
          fmtTenths: fmtTenths,
          pairToRatioInfo: pairToRatioInfo,
          resolveMelodicRatioWithGravity: resolveMelodicRatioWithGravity,
          resolveHarmonyRatioWithGravity: resolveHarmonyRatioWithGravity,
          gatePulseWeight: gatePulseWeight,
          projectDc8PellQ10: projectDc8PellQ10,
          encodeOrbit53: encodeOrbit53,
          createPluckedWaveguide256: createPluckedWaveguide256,
          createPickupWaveguide256: createPickupWaveguide256,
          createBassWaveguide256: createBassWaveguide256,
          stepWaveguideIntoL01: stepWaveguideIntoL01,
          stepWaveguideCycleL01: stepWaveguideCycleL01,
          renderVoicesInt24: renderVoicesInt24,
          SNARE_PROFILES_4: SNARE_PROFILES_4,
          resolveGenreSnareStyle: resolveGenreSnareStyle,
          synthDrumVoiceInt24: synthDrumVoiceInt24,
          buildRhombicClave: buildRhombicClave,
          synthClaveStepInt24: synthClaveStepInt24,
          resolveQuasicrystalStepMs: resolveQuasicrystalStepMs,
          renderIsoLradCanonInt24: renderIsoLradCanonInt24,
          transduceTextToMotif: transduceTextToMotif,
          parseZ12MotifPacket: parseZ12MotifPacket,
          CANONICAL_18: CANONICAL_18,
          KEYSTONES_8: KEYSTONES_8,
          COIN_MULTIPLIERS: COIN_MULTIPLIERS,
          ROSETTA_15: ROSETTA_15,
          ROS_PASSAGES: ROS_PASSAGES
        };

        return {
          encode: function (pair) { return pairToRatioInfo(pair[0], pair[1]).centsTenths; },
          decode: ratioFromCentsTenths,
          ops: musicOps,
          verify: function () {
            if (Math.abs(centsTenthsFromRatio(3, 2) - 7020) > 2) return false;
            if (Math.abs(centsTenthsFromRatio(5, 4) - 3863) > 2) return false;
            var o5 = pairToRatioInfo(3, 2), u4 = pairToRatioInfo(3, -2);
            if (o5.num !== 3 || o5.den !== 2 || u4.num !== 4 || u4.den !== 3 || !u4.utonal) return false;
            var oM3 = pairToRatioInfo(5, 4), uM6 = pairToRatioInfo(5, -4);
            if (oM3.num !== 5 || oM3.den !== 4 || uM6.num !== 8 || uM6.den !== 5) return false;
            if (pairToRatioInfo(-2, -1).centsTenths !== 12000 || pairToRatioInfo(4, 2).centsTenths !== 12000) return false;
            var altWorst = s20Ops.dqf8TickDcZ2([20, -20, 20, -20, 20, -20, 20, -20]);
            if (Math.abs(projectDc8PellQ10(altWorst, 44)) >= 100) return false;
            // Verify O(1) sliding-window S20 recurrence matches dqf8TickDcZ2 bit-for-bit
            var ringChk = new Int8Array(8), ptrChk = 0, swA = 0, swB = 0;
            var histChk = [0, 0, 0, 0, 0, 0, 0, 0];
            for (var tChk = 0; tChk < 24; tChk++) {
              var aChk = ((tChk * 17 + 7) % 41) - 20;
              var oldChk = ringChk[ptrChk];
              ringChk[ptrChk] = aChk;
              ptrChk = (ptrChk + 1) & 7;
              var nSwA = 4 * swB - 2 * swA + 3 * aChk - 860928 * oldChk;
              var nSwB = 2 * swA - 2 * swB - 2 * aChk + 608768 * oldChk;
              swA = nSwA; swB = nSwB;
              histChk.shift();
              histChk.push(aChk);
              var ref8 = s20Ops.dqf8TickDcZ2(histChk);
              if (swA !== ref8[0] || swB !== ref8[1]) return false;
            }
            // Verify all 14 studio + Batch-4 drum voices have 0 clipped samples at song-bus gain (8600 bps) and clean onset
            var drumKinds14 = ["kick", "snare", "ghost", "hat_c", "hat_c_tip", "hat_o", "hat_sizzle", "ride", "ride_elec", "crash", "crash_elec", "cymbal_roll", "tom_hi", "tom_lo"];
            for (var dk = 0; dk < drumKinds14.length; dk++) {
              var dkName = drumKinds14[dk];
              var dChk = synthDrumVoiceInt24(dkName, 8600);
              if (!dChk.pcmL.length || dChk.peak <= 900000 || dChk.peak >= INT24_MAX) return false;
              if (dkName === "kick") {
                if (dChk.pcmL[0] !== 0) return false;
                var maxKickStep = 0;
                for (var ksi = 1; ksi < dChk.pcmL.length; ksi++) {
                  var kd = Math.abs(dChk.pcmL[ksi] - dChk.pcmL[ksi - 1]);
                  if (kd > maxKickStep) maxKickStep = kd;
                }
                if (maxKickStep > 450000) return false;
              } else if (dkName === "hat_c" || dkName === "hat_c_tip") {
                // Verify >3800 Hz acoustic hi-hat high-pass (high zero-crossing sizzle density & zero boxy low-mid honk)
                var hatZc = 0;
                for (var hzi = 64; hzi < 1600 && hzi < dChk.pcmL.length; hzi++) {
                  if ((dChk.pcmL[hzi] >= 0) !== (dChk.pcmL[hzi - 1] >= 0)) hatZc++;
                }
                if (hatZc < 260) return false;
              } else if (dkName === "ride_elec" || dkName === "crash_elec") {
                if (dChk.pcmL[0] !== 0 || dChk.pcmL[640] !== dChk.pcmR[640]) return false;
              } else if (dkName === "hat_sizzle") {
                if (dChk.pcmL[0] !== 0 || dChk.pcmL.length < 32000) return false;
              }
            }
            // Verify all 4 harvested genre snare profiles + permanent Snare Drumhead Body vs Hi-Hat Fizz Separation Guard (10..45 ms window)
            var snLens = [];
            for (var spI = 0; spI < 4; spI++) {
              var snOut = synthDrumVoiceInt24("snare", 8600, undefined, spI);
              if (!snOut.pcmL.length || snOut.pcmL[0] !== 0 || snOut.pcmR[0] !== 0 || snOut.peak <= 1500000 || snOut.peak >= INT24_MAX) return false;
              snLens.push(snOut.pcmL.length);
              if (spI === 2 && snOut.pcmL[320] !== snOut.pcmR[320]) return false;
              if (spI === 0 && snOut.pcmL[480] === snOut.pcmR[480]) return false;
              var snLp = 0, shBodyE = 0, shFizzE = 0;
              var snWinEnd = Math.min(2160, snOut.pcmL.length);
              for (var sbi = 0; sbi < snWinEnd; sbi++) {
                var sx = snOut.pcmL[sbi];
                snLp += ((sx - snLp) * 110) >> 10;
                if (sbi >= 480) {
                  shBodyE += Math.abs(snLp);
                  shFizzE += Math.abs(sx - snLp);
                }
              }
              if (shBodyE * 100 < shFizzE * 45) return false;
            }
            if (!(snLens[0] > snLens[1] && snLens[1] > snLens[3] && snLens[3] > snLens[2])) return false;
            if (resolveGenreSnareStyle("grunge_seattle", null, 118) !== 0 || resolveGenreSnareStyle("alt_indie90s", null, 126) !== 1 || resolveGenreSnareStyle("synth_outrun", null, 122) !== 2 || resolveGenreSnareStyle("modal_funk_jazz", null, 116) !== 3) return false;
            // Verify piano_grand, ep_rhodes, dqf_dist (all 3 pickups), 4-string bass_svt and wah voices within int24 bounds
            for (var pmChk = 0; pmChk <= 2; pmChk++) {
              var pkTbl = createPickupWaveguide256(0, pmChk);
              if (pkTbl.length !== 256) return false;
              var pkSum = 0, earlySlope = 0, initEnergy = 0;
              for (var pki = 0; pki < 256; pki++) {
                pkSum += pkTbl[pki];
                earlySlope += Math.abs(pkTbl[(pki + 1) & 255] - pkTbl[pki]);
                initEnergy += Math.abs(pkTbl[pki]);
              }
              if (Math.abs(pkSum) > 512) return false;
              var wCur = Int32Array.from(pkTbl), wNxt = new Int32Array(256);
              for (var cyc = 0; cyc < 120; cyc++) {
                stepSteelGuitarCycle(wCur, wNxt, 9958, 128, 36);
                var tmpW = wCur; wCur = wNxt; wNxt = tmpW;
              }
              var lateSlope = 0, lateEnergy = 0, lateDcSum = 0;
              for (var pkj = 0; pkj < 256; pkj++) {
                lateSlope += Math.abs(wCur[(pkj + 1) & 255] - wCur[pkj]);
                lateEnergy += Math.abs(wCur[pkj]);
                lateDcSum += wCur[pkj];
              }
              if (earlySlope <= lateSlope || lateEnergy <= 0 || lateEnergy >= initEnergy || Math.abs(lateDcSum) >= 256) return false;
            }
            var bassLow = createBassWaveguide256(412), bassHigh = createBassWaveguide256(980);
            if (bassLow.length !== 256 || bassHigh.length !== 256) return false;
            var pnoChk = renderVoicesInt24([1470, 1837, 2205], 120, "piano_grand", 8200, -1);
            var pnoLoud4 = renderVoicesInt24([1320, 1650, 1980, 2640], 120, "piano_grand", 8500, -1, { velQ10: 1024 });
            if (pnoLoud4.peak <= 0 || pnoLoud4.peak >= INT24_MAX) return false;
            for (var pli = 1; pli < pnoLoud4.pcmL.length; pli++) {
              if (Math.abs(pnoLoud4.pcmL[pli] - pnoLoud4.pcmL[pli - 1]) > 2500000) return false;
            }
            var rhoChk = renderVoicesInt24([1320, 1650, 1980, 2640], 160, "ep_rhodes", 8500, 0, { velQ10: 1024 });
            var rhoDcSum = 0;
            for (var rdi = 2400; rdi < rhoChk.pcmL.length; rdi++) rhoDcSum += rhoChk.pcmL[rdi];
            if (Math.abs(Math.trunc(rhoDcSum / Math.max(1, rhoChk.pcmL.length - 2400))) > 280000) return false;
            var tubeChord4 = renderVoicesInt24([1470, 1837, 2205, 2940], 120, "tube", 9200, 0);
            if (tubeChord4.peak <= 0 || tubeChord4.peak >= INT24_MAX) return false;
            var dstChk = renderVoicesInt24([2940], 120, "dqf_dist", 8500, 1, { pickupMode: 1 });
            var moltenCode = distOps.encodeDist13({ topology: 4, driveIdx: 7, midFocus: 2, cabBody: 3, sustainComp: 3 });
            var dstHiChk = renderVoicesInt24([2940], 120, "dqf_dist", 8500, 1, { distCode: moltenCode, pickupMode: 0 });
            if (pnoChk.peak <= 0 || pnoChk.peak >= INT24_MAX || rhoChk.peak <= 0 || rhoChk.peak >= INT24_MAX || dstChk.peak <= 0 || dstChk.peak >= INT24_MAX || dstHiChk.peak <= 0 || dstHiChk.peak >= INT24_MAX) return false;
            var svtChk = renderVoicesInt24([550], 120, "bass_svt", 8200, 0);
            var wahChk = renderVoicesInt24([2940], 120, "wah", 8200, 0, { slideFromTenths: 2640 });
            if (svtChk.peak <= 0 || svtChk.peak >= INT24_MAX || wahChk.peak <= 0 || wahChk.peak >= INT24_MAX) return false;
            var canonChk = renderIsoLradCanonInt24(147, 90, "s20", 7800);
            if (canonChk.convergePulse !== 12 || canonChk.peak <= 0 || canonChk.peak > INT24_MAX) return false;
            if (resolveQuasicrystalStepMs(140, true, "5:2") + resolveQuasicrystalStepMs(140, false, "5:2") !== 280) return false;
            var motif = transduceTextToMotif("inspect the clamp before valves clamp the bypass valve");
            if (!motif.z12Valid || motif.tokens.length < 5) return false;
            if (motif.tokens[1].kind !== "noun" || motif.tokens[1].sym !== "/") return false;
            var backToks = parseZ12MotifPacket(motif.z12Packet);
            if (backToks.length !== motif.tokens.length) return false;
            var rt = ratioFromCentsTenths(4980);
            return Math.abs(centsTenthsFromRatio(rt[0], rt[1]) - 4980) <= 3;
          }
        };
      }
    }, install_music_lattice);

    // ---- 1A-2. Brick Registration: dqf.gravity_cartridge (16-Bit GX1 Dual-Well Potential Field & DQF Transition Engine) ----
    var GRAVITY_WELLS_8 = [
      { id: 0, key: "neutral",       title: "0 - Neutral L02 (Raw Orbit)" },
      { id: 1, key: "anthem_hook",   title: "1 - Anthem Hook (3rd/5th + Sustain)" },
      { id: 2, key: "pedal_drone",   title: "2 - Pedal Drone (1:1 / 3:2 Anchor)" },
      { id: 3, key: "dream_add9",    title: "3 - Dream Add9 / Sus (9:8 & 5:3)" },
      { id: 4, key: "phrygian_dark", title: "4 - Phrygian Tension (16:15 & #11)" },
      { id: 5, key: "pell_arch",     title: "5 - Climbing Pell Arch (*(1,1) Lift)" },
      { id: 6, key: "sync_push",     title: "6 - Syncopated Push (1p Early Lean)" },
      { id: 7, key: "sparse_breath", title: "7 - Sparse Breathing (Open Space)" }
    ];

    var GRAVITY_PRESETS_8 = [
      {
        id: "seattle_quiet_loud",
        title: "Seattle Quiet/Loud (Verse Drone | Chorus Hook + Stop-Time)",
        spec: { wellA: 2, pullA: 2, wellB: 1, pullB: 3, topology: 3, balance: 0, transitionMode: 0 }
      },
      {
        id: "siamese_dream_swell",
        title: "Siamese Dream Swell (Add9 || Pell Arch + Psi_d Rev Cymbal)",
        spec: { wellA: 3, pullA: 3, wellB: 5, pullB: 2, topology: 1, balance: 0, transitionMode: 1 }
      },
      {
        id: "ammann_hemiola_shear",
        title: "Polyrhythm Shear (Drone || Phrygian + AMMANN 3:2 Stabs)",
        spec: { wellA: 2, pullA: 3, wellB: 4, pullB: 2, topology: 1, balance: 2, transitionMode: 2 }
      },
      {
        id: "cascade_push_hook",
        title: "Series Push -> Hook (Sync Push -> Anthem + L01 Accel Slide)",
        spec: { wellA: 6, pullA: 2, wellB: 1, pullB: 3, topology: 2, balance: 0, transitionMode: 3 }
      },
      {
        id: "sludge_phrygian_well",
        title: "Dark Sludge Cascade (Phrygian -> Drone + AMMANN 3:2 Stabs)",
        spec: { wellA: 4, pullA: 3, wellB: 2, pullB: 2, topology: 2, balance: 0, transitionMode: 2 }
      },
      {
        id: "unplugged_ballad_air",
        title: "Unplugged Air (Sparse Verse | Add9 Chorus + Psi_d Rev Swell)",
        spec: { wellA: 7, pullA: 3, wellB: 3, pullB: 2, topology: 3, balance: 1, transitionMode: 1 }
      },
      {
        id: "outrun_riser_arch",
        title: "Horizon Riser (Sync Push || Pell Arch + L01 Geometric Roll)",
        spec: { wellA: 6, pullA: 2, wellB: 5, pullB: 3, topology: 1, balance: 1, transitionMode: 3 }
      },
      {
        id: "neutral_raw_l02",
        title: "Bypass / Neutral Raw L02 (#@(0,0) Zero Extra Gravity)",
        spec: { wellA: 0, pullA: 0, wellB: 0, pullB: 0, topology: 0, balance: 0, transitionMode: 0 }
      }
    ];

    var gravityCartridgeBrick = DQF.defineBrick({
      id: "dqf.gravity_cartridge",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_lattice"],
      legacyAlias: "gravityCartridge",
      doc: {
        summary: "Bijective 16-bit Dual-Well Potential-Field Attractor (Single / Parallel / Series / Verse-Chorus Split) & 4-Mode DQF Transition Cartridge with 32-bit 1-bit self-healing GX1 hex codes.",
        in: "{ wellA, pullA, wellB, pullB, topology, balance, transitionMode }",
        out: "16-bit integer gravity descriptor (0..65535) + GX1 Chiral16/CRC16 self-healing patch hex",
        patch: {
          prefix: "GX1",
          base: 131072,
          span: 65536,
          fields: [
            ["wellA", 3],
            ["pullA", 2],
            ["wellB", 3],
            ["pullB", 2],
            ["topology", 2],
            ["balance", 2],
            ["transitionMode", 2]
          ]
        },
        guards: [
          "Keep gravity strictly non-dictating (kineticScore >= 1400 at pull=0 so distinct L02 seeds retain distinct melodic trajectories).",
          "Enforce CLASS-12 avoid-rub penalty (-4000 on +45..+138c upper-b9 and 16..89c micro-detune collisions) across all 65536 GX1 states."
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        controls: [
          { key: "wellA", label: "Gravity Well A", bits: 3, min: 0, max: 7, def: 0 },
          { key: "pullA", label: "Well A Pull", bits: 2, min: 0, max: 3, def: 1 },
          { key: "wellB", label: "Gravity Well B", bits: 3, min: 0, max: 7, def: 2 },
          { key: "pullB", label: "Well B Pull", bits: 2, min: 0, max: 3, def: 1 },
          { key: "topology", label: "Well Topology", bits: 2, min: 0, max: 3, def: 0 },
          { key: "balance", label: "A/B Split", bits: 2, min: 0, max: 3, def: 0 },
          { key: "transitionMode", label: "Section Stitch", bits: 2, min: 0, max: 3, def: 0 }
        ]
      },
      datum: function () {
        return { wellA: 0, pullA: 0, wellB: 0, pullB: 0, topology: 0, balance: 0, transitionMode: 0 };
      },
      create: function (ports) {
        var prngOps = ports["dqf.prng_weyl"].ops;
        var mOps = ports["dqf.music_lattice"].ops;
        var PULL_Q10_4 = [256, 512, 768, 1024];
        var BAL_WEIGHTS_4 = [
          [5858, 4142], // 0: Exact L01 Z[sqrt(2)] Silver Split (2 - sqrt(2) : sqrt(2) - 1)
          [5000, 5000], // 1: Symmetric 50:50 Superposition
          [7500, 2500], // 2: Well A Dominant (75:25)
          [2500, 7500]  // 3: Well B Dominant (25:75)
        ];

        var GX1_BASE = 131072;
        var GX1_LIMIT = 196608;

        function fromPayload16(u16) {
          return cleanZero(GX1_BASE + (Math.trunc(u16 || 0) & 65535));
        }

        function encodeGravity16(specIn) {
          if (typeof specIn === "number") {
            var cNum = Math.trunc(specIn);
            if (cNum < GX1_BASE || cNum >= GX1_LIMIT) {
              throw new RangeError("dqf.gravity_cartridge.encode: out-of-keyway GX1 code " + specIn + " (expected 131072..196607)");
            }
            return cleanZero(cNum);
          }
          var s = specIn || {};
          var wA = Math.max(0, Math.min(7, Math.trunc(s.wellA || 0)));
          var pA = Math.max(0, Math.min(3, Math.trunc(s.pullA || 0)));
          var wB = Math.max(0, Math.min(7, Math.trunc(s.wellB || 0)));
          var pB = Math.max(0, Math.min(3, Math.trunc(s.pullB || 0)));
          var tp = Math.max(0, Math.min(3, Math.trunc(s.topology || 0)));
          var bl = Math.max(0, Math.min(3, Math.trunc(s.balance || 0)));
          var tr = Math.max(0, Math.min(3, Math.trunc(s.transitionMode || 0)));
          return cleanZero(GX1_BASE + ((wA | (pA << 3) | (wB << 5) | (pB << 8) | (tp << 10) | (bl << 12) | (tr << 14)) & 65535));
        }

        function decodeGravity16(codeIn) {
          var w = codeIn === undefined ? GX1_BASE : Math.trunc(codeIn);
          if (codeIn !== undefined && (typeof codeIn !== "number" || !Number.isFinite(codeIn) || w < GX1_BASE || w >= GX1_LIMIT)) {
            throw new RangeError("dqf.gravity_cartridge.decode: expected 131072..196607, got " + codeIn);
          }
          var p16 = (w - GX1_BASE) & 65535;
          return {
            code: w,
            wellA: p16 & 7,
            pullA: (p16 >>> 3) & 3,
            wellB: (p16 >>> 5) & 7,
            pullB: (p16 >>> 8) & 3,
            topology: (p16 >>> 10) & 3,
            balance: (p16 >>> 12) & 3,
            transitionMode: (p16 >>> 14) & 3
          };
        }

        function crc16Gx(code16) {
          var crc = 65535;
          var b0 = (code16 >>> 8) & 255;
          var b1 = code16 & 255;
          var arr = [b0, b1];
          for (var i = 0; i < 2; i++) {
            crc ^= (arr[i] << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 19785) & 65535;
        }

        function packPatchHex(codeOrSpec) {
          var c = typeof codeOrSpec === "number" ? encodeGravity16(codeOrSpec) : encodeGravity16(codeOrSpec || {});
          var p16 = (c - GX1_BASE) & 65535;
          var tag = crc16Gx(p16);
          var raw = [
            (p16 >>> 8) & 255,
            p16 & 255,
            (tag >>> 8) & 255,
            tag & 255
          ];
          var out = "GX1";
          for (var i = 0; i < 4; i++) out += raw[i].toString(16).toUpperCase().padStart(2, "0");
          return out;
        }

        function unpackAndHealPatchHex(hexIn) {
          var s = String(hexIn || "").trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
          if (s.slice(0, 3) === "GX1") s = s.slice(3);
          if (s.length !== 8 || /[^0-9A-F]/.test(s)) {
            throw new Error("Invalid GX1 gravity patch hex (expected GX1 + 8 hex digits).");
          }
          var bytes = new Uint8Array(4);
          for (var i = 0; i < 4; i++) bytes[i] = parseInt(s.slice(i * 2, i * 2 + 2), 16);
          var c0 = ((bytes[0] << 8) | bytes[1]) & 65535;
          var t0 = ((bytes[2] << 8) | bytes[3]) & 65535;
          if (crc16Gx(c0) === t0) {
            var k0 = GX1_BASE + c0;
            var decG0 = decodeGravity16(k0);
            return { ok: true, valid: 1, healed: false, code: k0, spec: decG0, decoded: decG0, healedBit: -1, flippedBit: -1, hex: packPatchHex(k0) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(bytes);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var cm = ((mut[0] << 8) | mut[1]) & 65535;
            var tm = ((mut[2] << 8) | mut[3]) & 65535;
            if (crc16Gx(cm) === tm) {
              var km = GX1_BASE + cm;
              var decGm = decodeGravity16(km);
              return { ok: true, valid: 1, healed: true, code: km, spec: decGm, decoded: decGm, healedBit: bit, flippedBit: bit, hex: packPatchHex(km) };
            }
          }
          throw new Error("Unrecoverable multi-bit corruption in GX1 gravity patch.");
        }

        function getPresetById(id) {
          for (var i = 0; i < GRAVITY_PRESETS_8.length; i++) {
            if (GRAVITY_PRESETS_8[i].id === id) return GRAVITY_PRESETS_8[i];
          }
          return GRAVITY_PRESETS_8[0];
        }

        // Coprime AMMANN_239 3-over-2 Metric Cross-Shear Accent Masks across 6, 7, 8, 10, 12 pulse meters
        function getAmmannHemiolaMask(barLenIn) {
          var bl = Math.max(4, Math.min(16, Math.trunc(barLenIn || 8)));
          if (bl === 12) return [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0];
          if (bl === 10) return [1, 0, 0, 1, 0, 0, 1, 0, 1, 0];
          if (bl === 7)  return [1, 0, 0, 1, 0, 1, 0];
          if (bl === 6)  return [1, 0, 1, 0, 1, 0];
          var mask = [];
          for (var i = 0; i < bl; i++) {
            mask.push((i === 0 || i === 3 || i === 6 || (bl > 8 && (i % 3) === 0)) ? 1 : 0);
          }
          return mask;
        }

        function resolveActiveField(codeOrSpec, sectionKind, isLoudSec) {
          var d = typeof codeOrSpec === "number"
            ? decodeGravity16(codeOrSpec >= GX1_BASE && codeOrSpec < GX1_LIMIT ? Math.trunc(codeOrSpec) : GX1_BASE)
            : decodeGravity16(encodeGravity16(codeOrSpec));
          var pA10 = d.wellA === 0 ? 0 : PULL_Q10_4[d.pullA];
          var pB10 = d.wellB === 0 ? 0 : PULL_Q10_4[d.pullB];
          var bw = BAL_WEIGHTS_4[d.balance] || BAL_WEIGHTS_4[0];
          var sk = String(sectionKind || "");
          var loudNow = Boolean(isLoudSec || sk === "chorus1" || sk === "chorus2" || sk === "chorus3" || sk === "climax");
          if (d.topology === 0) {
            return {
              mode: pA10 === 0 ? "neutral" : "single",
              wellA: d.wellA, pullA10: pA10,
              wellB: 0, pullB10: 0,
              wA: 10000, wB: 0,
              transitionMode: d.transitionMode
            };
          }
          if (d.topology === 3) {
            var useB = loudNow;
            var actW = useB ? d.wellB : d.wellA;
            var actP = useB ? pB10 : pA10;
            return {
              mode: actP === 0 ? "neutral" : "split",
              wellA: actW, pullA10: actP,
              wellB: 0, pullB10: 0,
              wA: 10000, wB: 0,
              isSplitChorus: useB,
              transitionMode: d.transitionMode
            };
          }
          return {
            mode: d.topology === 2 ? "series" : "parallel",
            wellA: d.wellA, pullA10: pA10,
            wellB: d.wellB, pullB10: pB10,
            wA: bw[0], wB: bw[1],
            transitionMode: d.transitionMode
          };
        }

        function applySinglePocketBias(hitArr, wellType, pull10, barInCycle, barLen, isFillBar, seedA, seedB) {
          if (wellType === 0 || pull10 <= 0 || isFillBar) return;
          var seedTag = (Math.abs(seedA || 7) * 37 + Math.abs(seedB || 5) * 17 + barInCycle * 41) & 1023;
          if (wellType === 1) {
            // Anthem Hook: ground Beat 1 and merge rapid 1-pulse chatter into 2..3-pulse vocal sustains
            hitArr[0] = 1;
            if (barLen >= 6 && pull10 >= 512) hitArr[1] = 0;
            var midB = barLen >> 1;
            if (barLen >= 8 && pull10 >= 768 && hitArr[midB] === 1 && hitArr[midB + 1] === 1) {
              hitArr[midB + 1] = 0;
            }
          } else if (wellType === 2) {
            // Pedal Drone: anchor Beat 1 + steady midpoint drone pulse
            hitArr[0] = 1;
            if (barLen >= 6 && pull10 >= 512) hitArr[barLen >> 1] = 1;
          } else if (wellType === 3) {
            // Dream Add9 / Sus: hold floating Beat-1 and mid-bar chord-color sustains
            hitArr[0] = 1;
            if (barLen >= 7 && pull10 >= 512) {
              hitArr[1] = 0;
              if (pull10 >= 768 && barLen >= 8) hitArr[2] = 0;
            }
          } else if (wellType === 6) {
            // Syncopated Push: pull mid-bar and barline hits 1 pulse early (anticipation lean!)
            var midP = barLen >> 1;
            if (barLen >= 6 && midP >= 2 && hitArr[midP] === 1 && pull10 >= 512) {
              hitArr[midP - 1] = 1;
              if (pull10 >= 768) hitArr[midP] = 0;
            }
            if (barLen >= 6) {
              hitArr[barLen - 1] = 1;
              if (pull10 >= 512 && barLen >= 7) hitArr[barLen - 2] = 0;
            }
          } else if (wellType === 7) {
            // Sparse Breathing Ballad: open rest pockets while keeping >= 2 notes per bar
            var activeCnt = 0;
            for (var c = 0; c < barLen; c++) if (hitArr[c]) activeCnt++;
            for (var t = barLen - 1; t >= 1 && activeCnt > 2; t--) {
              var wGate = Math.trunc((prngOps.weyl2378(313 + seedTag, t) * 1024) / 2378);
              if (hitArr[t] === 1 && t !== (barLen >> 1) && wGate < pull10) {
                hitArr[t] = 0;
                activeCnt--;
              }
            }
            hitArr[0] = 1;
          }
        }

        function biasRhythmPocket(hitArrIn, fieldIn, barInCycle, barLen, isFillBar, seedA, seedB) {
          var out = hitArrIn.slice();
          var f = fieldIn || { mode: "neutral", transitionMode: 0 };
          if (isFillBar && f.transitionMode === 2) {
            return getAmmannHemiolaMask(barLen);
          }
          if (f.mode === "neutral") return out;
          if (f.mode === "series") {
            // Series Stage 1: Well A exclusively sculpts the rhythmic time pocket & trajectory!
            applySinglePocketBias(out, f.wellA, f.pullA10, barInCycle, barLen, isFillBar, seedA, seedB);
            return out;
          }
          if (f.mode === "parallel") {
            var effPA = Math.trunc((f.pullA10 * f.wA) / 10000);
            var effPB = Math.trunc((f.pullB10 * f.wB) / 10000);
            if (effPA >= effPB) {
              applySinglePocketBias(out, f.wellB, effPB, barInCycle, barLen, isFillBar, seedA, seedB);
              applySinglePocketBias(out, f.wellA, effPA, barInCycle, barLen, isFillBar, seedA, seedB);
            } else {
              applySinglePocketBias(out, f.wellA, effPA, barInCycle, barLen, isFillBar, seedA, seedB);
              applySinglePocketBias(out, f.wellB, effPB, barInCycle, barLen, isFillBar, seedA, seedB);
            }
            return out;
          }
          applySinglePocketBias(out, f.wellA, f.pullA10, barInCycle, barLen, isFillBar, seedA, seedB);
          return out;
        }

        function circCentsDist(a, b) {
          var d = Math.abs(a - b);
          return d < (12000 - d) ? d : (12000 - d);
        }

        function evalSingleWellPotential10(wellType, candDeg, nDeg, prevDeg, relPulse, barLen, barInCycle, degCents, relToRootCents, isChordTone) {
          if (wellType === 0) return 0;
          var isStrong = (relPulse === 0 || relPulse === (barLen >> 1));
          if (wellType === 1) {
            // Anthem Hook: pull strong beats toward chord 3rd (3156/3863) & 5th (7020) and open upper register on Bar 2
            var d3 = Math.min(circCentsDist(relToRootCents, 3863), circCentsDist(relToRootCents, 3156));
            var d5 = circCentsDist(relToRootCents, 7020);
            var score1 = isChordTone ? 440 : -120;
            if (d3 < 240 || d5 < 240) score1 += isStrong ? 520 : 280;
            if (barInCycle === 2 && candDeg >= Math.trunc(nDeg / 2)) score1 += 240;
            return Math.max(-600, Math.min(1024, score1));
          }
          if (wellType === 2) {
            // Pedal Drone: pull strongly toward home 1:1 (0c) & 3:2 (7020c) common tones + zero-step inertia
            var homeRootD = circCentsDist(degCents, 0);
            var homeFifthD = circCentsDist(degCents, 7020);
            var score2 = 0;
            if (homeRootD < 180) score2 += 760;
            else if (homeFifthD < 180) score2 += 680;
            if (candDeg === prevDeg) score2 += 260;
            return Math.max(-600, Math.min(1024, score2));
          }
          if (wellType === 3) {
            // Dream Add9 / Sus: repel plain chord root on sustains; pull toward 9:8 (2039), 5:3 (8844), 5:4 (3863), 15:8 (10883)
            var dAdd9 = Math.min(circCentsDist(relToRootCents, 2039), circCentsDist(degCents, 2039));
            var dSixth = Math.min(circCentsDist(relToRootCents, 8844), circCentsDist(degCents, 8844));
            var dMaj3 = circCentsDist(relToRootCents, 3863);
            var dMaj7 = circCentsDist(relToRootCents, 10883);
            var score3 = 0;
            if (circCentsDist(relToRootCents, 0) < 120) score3 -= 380;
            if (dAdd9 < 260) score3 += 920;
            else if (dSixth < 260) score3 += 820;
            else if (dMaj3 < 240 || dMaj7 < 240) score3 += 560;
            return Math.max(-600, Math.min(1024, score3));
          }
          if (wellType === 4) {
            // Phrygian / Dark Tension: pull off-beats toward b2 (1117), tritone (5825..6100), b6 (8137); snap Bar-4 end to 1:1/3:2
            if (barInCycle === 3 && relPulse >= barLen - 2) {
              return (circCentsDist(degCents, 0) < 180 || circCentsDist(degCents, 7020) < 180) ? 940 : -200;
            }
            var db2 = circCentsDist(degCents, 1117);
            var dTri = circCentsDist(degCents, 5950);
            var db6 = circCentsDist(degCents, 8137);
            if (!isStrong && (db2 < 320 || dTri < 360 || db6 < 280)) return 920;
            if (isStrong && isChordTone) return 480;
            return 0;
          }
          if (wellType === 5) {
            // Climbing Pell Arch: smooth upward 4-bar horizon slope across scale degrees
            var totSlots = Math.max(1, 4 * barLen - 1);
            var curSlot = Math.min(totSlots, (barInCycle & 3) * barLen + relPulse);
            var targetDeg = Math.trunc((curSlot * Math.max(0, nDeg - 1) + (totSlots >> 1)) / totSlots);
            var score5 = 900 - Math.abs(candDeg - targetDeg) * 310;
            if (isStrong && isChordTone) score5 += 120;
            return Math.max(-600, Math.min(1024, score5));
          }
          if (wellType === 6) {
            // Syncopated Push: reward kinetic interval bounces (>= 2 scale degrees) on off-beats & chord-tone locks on pushes
            var leap = Math.abs(candDeg - prevDeg);
            var score6 = 0;
            if ((relPulse & 1) === 1 && leap >= 2) score6 += 660;
            if (relPulse === barLen - 1 && isChordTone) score6 += 520;
            return Math.max(-600, Math.min(1024, score6));
          }
          if (wellType === 7) {
            // Sparse Breathing: gentle descending sigh contour settling softly onto 3rd or root
            var score7 = 0;
            if (candDeg <= prevDeg) score7 += 480 - (prevDeg - candDeg) * 90;
            else score7 -= 180;
            if (isChordTone) score7 += 340;
            return Math.max(-600, Math.min(1024, score7));
          }
          return 0;
        }

        function pullScaleDegreeStep(degs, proposedDegIn, prevDegIn, relPulse, barLen, barInCycle, optChStage, fieldIn) {
          var nDeg = Array.isArray(degs) ? degs.length : 0;
          if (nDeg <= 1) return 0;
          var propDeg = Math.max(0, Math.min(nDeg - 1, Math.trunc(proposedDegIn || 0)));
          var prevDeg = Math.max(0, Math.min(nDeg - 1, Math.trunc(prevDegIn === undefined ? propDeg : prevDegIn)));
          var f = fieldIn || { mode: "neutral" };
          if (f.mode === "neutral") return propDeg;

          var ch = optChStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
          var rootFold = mOps.foldOctaveRatio(ch.rootNum || 1, ch.rootDen || 1);
          var rootCents = mOps.centsTenthsFromRatio(rootFold[0], rootFold[1]);
          var ivs = (Array.isArray(ch.intervals) && ch.intervals.length > 0)
            ? ch.intervals
            : [[1, 1], ch.minor ? [6, 5] : [5, 4], [3, 2]];
          var chordCents = [];
          for (var ci = 0; ci < ivs.length; ci++) {
            var cf = mOps.foldOctaveRatio((ch.rootNum || 1) * ivs[ci][0], (ch.rootDen || 1) * ivs[ci][1]);
            chordCents.push(mOps.centsTenthsFromRatio(cf[0], cf[1]));
          }

          function scoreCandidateAround(refDeg, modeTag) {
            var bestD = refDeg;
            var bestScore = -999999;
            for (var d = 0; d < nDeg; d++) {
              var rawStep = Math.abs(d - refDeg);
              var circStep = rawStep < (nDeg - rawStep) ? rawStep : (nDeg - rawStep);
              // Kinetic inertia keeps the L02 seed driving the melody (at pull=0, refDeg always wins by +420/step)
              var kin = 1400 - circStep * 420;
              var dc = degs[d].centsTenths;
              var relRoot = (dc - rootCents + 12000) % 12000;
              var isCt = false;
              var rubPenalty = 0;
              for (var k = 0; k < chordCents.length; k++) {
                var cDist = circCentsDist(dc, chordCents[k]);
                var above = (dc - chordCents[k] + 12000) % 12000;
                if (cDist <= 150) isCt = true;
                if ((cDist >= 160 && cDist <= 890) || (above >= 450 && above <= 1380)) {
                  rubPenalty = 4000;
                }
              }
              var pot = 0;
              if (modeTag === "stageA") {
                var vA = evalSingleWellPotential10(f.wellA, d, nDeg, prevDeg, relPulse, barLen, barInCycle, dc, relRoot, isCt);
                pot = (f.pullA10 * vA) >> 10;
              } else if (modeTag === "stageB") {
                var vB = evalSingleWellPotential10(f.wellB, d, nDeg, prevDeg, relPulse, barLen, barInCycle, dc, relRoot, isCt);
                pot = (f.pullB10 * vB) >> 10;
              } else if (modeTag === "parallel") {
                var pVA = (f.pullA10 * evalSingleWellPotential10(f.wellA, d, nDeg, prevDeg, relPulse, barLen, barInCycle, dc, relRoot, isCt)) >> 10;
                var pVB = (f.pullB10 * evalSingleWellPotential10(f.wellB, d, nDeg, prevDeg, relPulse, barLen, barInCycle, dc, relRoot, isCt)) >> 10;
                pot = Math.trunc((f.wA * pVA + f.wB * pVB) / 10000);
              }
              var tot = kin + pot - rubPenalty;
              if (tot > bestScore) {
                bestScore = tot;
                bestD = d;
              }
            }
            return bestD;
          }

          if (f.mode === "series") {
            var midDeg = f.pullA10 > 0 ? scoreCandidateAround(propDeg, "stageA") : propDeg;
            return f.pullB10 > 0 ? scoreCandidateAround(midDeg, "stageB") : midDeg;
          }
          if (f.mode === "parallel") {
            return scoreCandidateAround(propDeg, "parallel");
          }
          return scoreCandidateAround(propDeg, "stageA");
        }

        return {
          encode: encodeGravity16,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeGravity16(codeOrHex);
          },
          ops: {
            GRAVITY_WELLS_8: GRAVITY_WELLS_8,
            GRAVITY_PRESETS_8: GRAVITY_PRESETS_8,
            getPresetById: getPresetById,
            encodeGravity16: encodeGravity16,
            decodeGravity16: decodeGravity16,
            fromPayload16: fromPayload16,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getAmmannHemiolaMask: getAmmannHemiolaMask,
            resolveActiveField: resolveActiveField,
            biasRhythmPocket: biasRhythmPocket,
            pullScaleDegreeStep: pullScaleDegreeStep
          },
          verify: function () {
            // 1. Exhaustive 65,536-state 16-bit bijection check in keyed window [131072..196607]
            for (var code = GX1_BASE; code < GX1_LIMIT; code++) {
              var dec = decodeGravity16(code);
              if (encodeGravity16(dec) !== code) return false;
            }
            // 2. Exhaustive 32/32 single-bit Chiral16/CRC16 GX1 patch self-healing check
            var sampleCode = encodeGravity16(GRAVITY_PRESETS_8[1].spec);
            var gxHex = packPatchHex(sampleCode);
            var rawB = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) rawB[bi] = parseInt(gxHex.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(rawB);
              mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var bad = "GX1";
              for (var hi = 0; hi < 4; hi++) bad += mut[hi].toString(16).toUpperCase().padStart(2, "0");
              var healed = unpackAndHealPatchHex(bad);
              if (healed.healedBit !== bit || healed.code !== sampleCode || healed.hex !== gxHex) return false;
            }
            // 3. Verify non-dictating pull & non-commutative Series (A -> B != B -> A) vs symmetric 50:50 Parallel
            var mockDegs = [
              { ratio: [1, 1], centsTenths: 0 },
              { ratio: [9, 8], centsTenths: 2039 },
              { ratio: [5, 4], centsTenths: 3863 },
              { ratio: [4, 3], centsTenths: 4980 },
              { ratio: [3, 2], centsTenths: 7020 },
              { ratio: [5, 3], centsTenths: 8844 },
              { ratio: [15, 8], centsTenths: 10883 }
            ];
            var chMaj = { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
            var fNeut = resolveActiveField(0, "verse1", false);
            if (pullScaleDegreeStep(mockDegs, 1, 0, 1, 8, 0, chMaj, fNeut) !== 1) return false;
            if (pullScaleDegreeStep(mockDegs, 5, 0, 1, 8, 0, chMaj, fNeut) !== 5) return false;
            // Dream Add9 well pulls root proposal (0) toward 9:8 (idx 1) while avoiding 4:3 (idx 3) rub over Major 5:4
            var fDream = resolveActiveField({ wellA: 3, pullA: 3, wellB: 0, pullB: 0, topology: 0, balance: 0, transitionMode: 0 }, "chorus1", true);
            var pulledDream = pullScaleDegreeStep(mockDegs, 0, 0, 0, 8, 0, chMaj, fDream);
            if (pulledDream === 0 || pulledDream === 3) return false;
            // 50:50 Parallel symmetry: (A || B) == (B || A)
            var pAB = resolveActiveField({ wellA: 2, pullA: 3, wellB: 3, pullB: 3, topology: 1, balance: 1, transitionMode: 0 }, "verse1", false);
            var pBA = resolveActiveField({ wellA: 3, pullA: 3, wellB: 2, pullB: 3, topology: 1, balance: 1, transitionMode: 0 }, "verse1", false);
            for (var pd = 0; pd < mockDegs.length; pd++) {
              if (pullScaleDegreeStep(mockDegs, pd, 0, 1, 8, 0, chMaj, pAB) !== pullScaleDegreeStep(mockDegs, pd, 0, 1, 8, 0, chMaj, pBA)) {
                return false;
              }
            }
            // Series pocket non-commutativity: Push(6) -> Hook(1) vs Hook(1) -> Push(6)
            var sPushFirst = resolveActiveField({ wellA: 6, pullA: 3, wellB: 1, pullB: 3, topology: 2, balance: 0, transitionMode: 0 }, "verse1", false);
            var sHookFirst = resolveActiveField({ wellA: 1, pullA: 3, wellB: 6, pullB: 3, topology: 2, balance: 0, transitionMode: 0 }, "verse1", false);
            var basePock = [1, 1, 0, 0, 1, 0, 1, 0];
            var pockA = biasRhythmPocket(basePock, sPushFirst, 0, 8, false, 7, 5);
            var pockB = biasRhythmPocket(basePock, sHookFirst, 0, 8, false, 7, 5);
            if (pockA.join(",") === pockB.join(",")) return false;
            return getAmmannHemiolaMask(8).join(",") === "1,0,0,1,0,0,1,0";
          }
        };
      }
    }, install_music_lattice);

    // ---- 1B. Brick Registration: dqf.genre_cartridge (29-Bit Genre, 18-Bit Scale Sieve & 3+1 Stencil Riff Engine) ----
    var SCALE_LIBRARY_9 = [
      { id: "grunge_blues6",      mask18: 36001,  title: "90s Grunge / Blues-6 (1, b3, 4, b5, 5, b7)" },
      { id: "minor_pent5",        mask18: 34977,  title: "Minor Pentatonic (1, b3, 4, 5, b7 • Utonal Dual)" },
      { id: "aic_phrygian",       mask18: 40099,  title: "Dark Phrygian Sludge (1, b2, b3, 4, b5, 5, b6, b7)" },
      { id: "major_pent5",        mask18: 10313,  title: "Major Pentatonic (1, 2, 3, 5, 6 • Otonal Bright)" },
      { id: "aeolian7",           mask18: 39081,  title: "Natural Minor / Aeolian (7-Note)" },
      { id: "dorian7",            mask18: 43177,  title: "Dorian Groove (1, 2, b3, 4, 5, 6, b7)" },
      { id: "delta_blues7",       mask18: 19697,  title: "7-Limit Delta Blues (7:6, 5:4 Curl, 7:4)" },
      { id: "ionian_maj7",        mask18: 75977,  title: "Just Major / Ionian (7-Note)" },
      { id: "raw_lattice18",      mask18: 262143, title: "Unfiltered 18-Interval Z[sqrt(2)] Lattice" },
      { id: "keystone_overtone7", mask18: 18777,  title: "8-Keystone Overtone Drum (1, 9:8, 7:6, 5:4, 11:8, 3:2, 7:4)" },
      { id: "pell_silver_axis",   mask18: 20105,  title: "Pell √2 Dual-Axis Mirror (1, 9:8, 4:3, 24:17, 17:12, 3:2, 7:4)" }
    ];

    var GENRE_LIBRARY_9 = [
      {
        id: "grunge_seattle", title: "90s Grunge: Seattle Quiet/Loud (Drop-D)",
        tonicHz: 147, defaultBpm: 118, progId: "grunge_teen_spirit", scaleId: "grunge_blues6", scaleMask18: 36001,
        voicingMode: 2, ampProfile: 1, drumGroove: 0, flairLevel: 2, defaultPocket8: 181
      },
      {
        id: "grunge_sludge", title: "90s Grunge: Dark Phrygian Sludge (Drop-D)",
        tonicHz: 147, defaultBpm: 98, progId: "grunge_sludge_aic", scaleId: "aic_phrygian", scaleMask18: 40099,
        voicingMode: 1, ampProfile: 2, drumGroove: 1, flairLevel: 2, defaultPocket8: 153
      },
      {
        id: "grunge_odd7", title: "90s Grunge: 7/8 Aksak Riff (Drop-D)",
        tonicHz: 147, defaultBpm: 132, progId: "grunge_black_hole", scaleId: "minor_pent5", scaleMask18: 34977,
        voicingMode: 1, ampProfile: 2, drumGroove: 3, flairLevel: 2, defaultPocket8: 109
      },
      {
        id: "alt_indie90s", title: "90s Alt-Rock / Indie Octave Hook (E3)",
        tonicHz: 165, defaultBpm: 126, progId: "grunge_heart_box", scaleId: "major_pent5", scaleMask18: 10313,
        voicingMode: 2, ampProfile: 1, drumGroove: 0, flairLevel: 2, defaultPocket8: 182
      },
      {
        id: "chicago_blues", title: "7-Limit Electric Blues Shuffle (E3)",
        tonicHz: 165, defaultBpm: 112, progId: "septimal_blues", scaleId: "delta_blues7", scaleMask18: 19697,
        voicingMode: 3, ampProfile: 3, drumGroove: 2, flairLevel: 2, defaultPocket8: 213
      },
      {
        id: "modal_funk_jazz", title: "Modal Dorian & Quartal Groove (A3)",
        tonicHz: 220, defaultBpm: 116, progId: "soul_turnaround", scaleId: "dorian7", scaleMask18: 43177,
        voicingMode: 4, ampProfile: 3, drumGroove: 4, flairLevel: 2, defaultPocket8: 173
      },
      {
        id: "chip_arcade", title: "8-Bit NES / Chiptune Hero (C4)",
        tonicHz: 264, defaultBpm: 150, progId: "aeolian_anthem", scaleId: "minor_pent5", scaleMask18: 34977,
        voicingMode: 0, ampProfile: 4, drumGroove: 0, flairLevel: 3, defaultPocket8: 219
      },
      {
        id: "synth_outrun", title: "80s Dark Synthwave / Outrun (A3)",
        tonicHz: 220, defaultBpm: 122, progId: "synth_outrun_prog", scaleId: "aeolian7", scaleMask18: 39081,
        voicingMode: 0, ampProfile: 5, drumGroove: 5, flairLevel: 2, defaultPocket8: 235
      },
      {
        id: "dqf_orbital_ji", title: "Classic DQF Microtonal Orbital JI (C4)",
        tonicHz: 264, defaultBpm: 138, progId: "aeolian_anthem", scaleId: "raw_lattice18", scaleMask18: 262143,
        voicingMode: 0, ampProfile: 0, drumGroove: 3, flairLevel: 1, defaultPocket8: 181
      },
      {
        id: "pumpkins_dream", title: "Smashing Pumpkins: Siamese Dream Wall (Eb3)",
        tonicHz: 156, defaultBpm: 128, progId: "pumpkins_cherub", scaleId: "dorian7", scaleMask18: 43177,
        voicingMode: 5, ampProfile: 6, drumGroove: 0, flairLevel: 2, defaultPocket8: 182
      },
      {
        id: "apc_duplex12", title: "A Perfect Circle: 12/8 Ping-Pong Duplex (C#3)",
        tonicHz: 139, defaultBpm: 136, progId: "apc_judith", scaleId: "aeolian7", scaleMask18: 39081,
        voicingMode: 5, ampProfile: 7, drumGroove: 6, flairLevel: 2, defaultPocket8: 153
      },
      {
        id: "staind_baritone", title: "Staind / 90s Unplugged: Pedal-Drone Baritone (A2)",
        tonicHz: 110, defaultBpm: 104, progId: "staind_awhile", scaleId: "aic_phrygian", scaleMask18: 40099,
        voicingMode: 6, ampProfile: 1, drumGroove: 7, flairLevel: 2, defaultPocket8: 169
      },
      {
        id: "dqf_silver_pell", title: "DQF Original: Silver-Pell Quadrature Odyssey (D3)",
        tonicHz: 147, defaultBpm: 122, progId: "apc_judith", scaleId: "dorian7", scaleMask18: 43209,
        voicingMode: 5, ampProfile: 1, drumGroove: 4, flairLevel: 3, defaultPocket8: 173
      }
    ];

    var genreCartridgeBrick = DQF.defineBrick({
      id: "dqf.genre_cartridge",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.s20_damper", "dqf.music_lattice", "dqf.gravity_cartridge"],
      legacyAlias: "genreCartridge",
      doc: {
        summary: "Bijective 29-bit Int32 genre, 18-bit scale sieve, amp/voicing profile, 3+1 stencil & L02 L_rad / Iso-L_rad riff groove compiler.",
        in: "{ scaleMask18, voicingMode, ampProfile, drumGroove, flairLevel }",
        out: "29-bit signed Int32 cartridge descriptor (1..536870911)",
        guards: ["Always force tonic bit 0 (mask18 | 1) in 18-bit scale masks and keep 29-bit descriptor strictly positive <= 536870911."]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var l02Ops = ports["dqf.l02_tape"].ops;
        var s20Ops = ports["dqf.s20_damper"].ops;
        var mOps = ports["dqf.music_lattice"].ops;
        var gravOps = ports["dqf.gravity_cartridge"].ops;

        function encodeCartridge29(spec) {
          var s = spec || {};
          var mask18 = ((Math.trunc(s.scaleMask18 || 36001) & 262143) | 1);
          var vMode = Math.max(0, Math.min(7, Math.trunc(s.voicingMode || 0)));
          var aProf = Math.max(0, Math.min(7, Math.trunc(s.ampProfile || 0)));
          var dGrv  = Math.max(0, Math.min(7, Math.trunc(s.drumGroove || 0)));
          var flair = Math.max(0, Math.min(3, Math.trunc(s.flairLevel !== undefined ? s.flairLevel : 2)));
          return cleanZero((mask18 | (vMode << 18) | (aProf << 21) | (dGrv << 24) | (flair << 27)) | 0);
        }

        function decodeCartridge29(codeIn) {
          var w = Math.max(1, Math.trunc(codeIn || 36001));
          return {
            code: w,
            scaleMask18: (w & 262143) | 1,
            voicingMode: (w >>> 18) & 7,
            ampProfile: (w >>> 21) & 7,
            drumGroove: (w >>> 24) & 7,
            flairLevel: (w >>> 27) & 3
          };
        }

        function extractScaleDegrees(mask18In) {
          var mask = (Math.trunc(mask18In || 36001) & 262143) | 1;
          var degs = [];
          for (var i = 0; i < 17; i++) {
            if (((mask >>> i) & 1) !== 0) {
              var c = mOps.CANONICAL_18[i];
              degs.push({
                latIdx: i,
                name: c.name,
                pair: [c.pair[0], c.pair[1]],
                ratio: [c.ratio[0], c.ratio[1]],
                centsTenths: mOps.centsTenthsFromRatio(c.ratio[0], c.ratio[1])
              });
            }
          }
          return degs;
        }

        function quantizePairToScale(pair, mask18In) {
          var mask = (Math.trunc(mask18In || 36001) & 262143) | 1;
          var raw = mOps.pairToRatioInfo(pair[0], pair[1]);
          if (raw.isRest || mask === 262143) return { num: raw.num, den: raw.den, centsTenths: raw.centsTenths, degIdx: 0 };
          var degs = extractScaleDegrees(mask);
          var best = degs[0], bestIdx = 0, bestDiff = 99999;
          for (var i = 0; i < degs.length; i++) {
            var df = Math.abs(degs[i].centsTenths - raw.centsTenths);
            if (df < bestDiff) { bestDiff = df; best = degs[i]; bestIdx = i; }
          }
          return { num: best.ratio[0], den: best.ratio[1], centsTenths: best.centsTenths, degIdx: bestIdx };
        }

        // Finds a distinct twin (a2, b2) preimage sharing the exact same L_rad = crcV2 + 2*dSnap with complementary P0/P1..4 onset syncopation
        function findIsoLradTwinSeed(seedPair) {
          var a0 = Math.trunc((seedPair && seedPair[0]) || 24);
          var b0 = Math.trunc((seedPair && seedPair[1]) || 17);
          if (a0 === 0 && b0 === 0) { a0 = 24; b0 = 17; }
          var orb = mOps.encodeOrbit53(a0, b0);
          var cT = Math.max(1, Math.min(5, orb.crcV2 || 2));
          var dT = Math.max(1, Math.min(4, orb.dSnap || 2));
          var census = l02Ops.expandPreimages(cT, dT);
          var pool = (census.basalWindow && census.basalWindow.length >= 2)
            ? census.basalWindow
            : (census.orderedCone || [[12, 2], [23, 5]]);
          if (!pool.length) return [b0 || 5, a0 || 7];
          var leadFirstIsSwap = (orb.ops && orb.ops.length > 0 && orb.ops[0] === 0);
          var absA = Math.abs(a0), absB = Math.abs(b0);
          var fallback = null;
          var startIdx = (absA * 7 + absB * 3) % pool.length;
          for (var i = 0; i < pool.length; i++) {
            var cand = pool[(startIdx + i) % pool.length];
            if (cand[0] === absA && cand[1] === absB) continue;
            if (!fallback) fallback = cand;
            var cOrb = mOps.encodeOrbit53(cand[0], cand[1]);
            var candFirstSwap = (cOrb.ops && cOrb.ops.length > 0 && cOrb.ops[0] === 0);
            if (candFirstSwap !== leadFirstIsSwap) {
              return [a0 < 0 ? -cand[0] : cand[0], b0 < 0 ? -cand[1] : cand[1]];
            }
          }
          var pick = fallback || pool[0];
          return [a0 < 0 ? -pick[0] : pick[0], b0 < 0 ? -pick[1] : pick[1]];
        }

        // Slices an (a, b) L02 contraction orbit into whole-bar L_rad gate steps (P0 = 1p wire-swap, P1..P4 = 2p parity snap, P7 = #@(0,0) lock)
        function buildOrbitGateMaskForBar(seedPair, activePulsesIn, fullBarLenIn, reverseExpansion) {
          var activePulses = Math.max(2, Math.min(16, Math.trunc(activePulsesIn || 8)));
          var fullBarLen = Math.max(activePulses, Math.min(16, Math.trunc(fullBarLenIn || activePulses)));
          var sa = Math.trunc((seedPair && seedPair[0]) || 24);
          var sb = Math.trunc((seedPair && seedPair[1]) || 17);
          if (sa === 0 && sb === 0) { sa = 24; sb = 17; }
          var orb = mOps.encodeOrbit53(sa, sb);
          var rawSt = (orb && Array.isArray(orb.states) && orb.states.length > 0)
            ? orb.states
            : [{ pair: [3, 2], op: 1 }, { pair: [0, 0], op: 7 }];
          var nonZero = [];
          for (var i = 0; i < rawSt.length; i++) {
            var st = rawSt[i];
            if (st.pair[0] === 0 && st.pair[1] === 0) continue;
            nonZero.push({
              pair: [st.pair[0], st.pair[1]],
              op: st.op,
              pw: mOps.gatePulseWeight(st.op, true),
              isDatumZero: false
            });
          }
          if (!nonZero.length) {
            nonZero.push({ pair: [3, 2], op: 1, pw: 2, isDatumZero: false });
          }
          // Build terminal contraction cycle ending at P7 #@(0,0) so every bar physically contracts toward home!
          var cycle = [];
          var accBack = 2; // Reserve 2p for terminal P7 #@(0,0) lock
          for (var r = nonZero.length - 1; r >= 0 && accBack < activePulses + 2; r--) {
            cycle.unshift(nonZero[r]);
            accBack += nonZero[r].pw;
          }
          cycle.push({ pair: [0, 0], op: 7, pw: 2, isDatumZero: true });
          if (reverseExpansion) {
            var revC = [];
            for (var rv = cycle.length - 1; rv >= 0; rv--) revC.push(cycle[rv]);
            cycle = revC;
          }

          var hitMask = [];
          for (var z = 0; z < fullBarLen; z++) hitMask.push(0);
          var accentMask16 = 0;
          var p0ChugMask16 = 0;
          var steps = [];
          var tCur = 0;
          var idxC = 0;
          while (tCur < activePulses && idxC < 32) {
            var item = cycle[idxC % cycle.length];
            idxC++;
            var rem = activePulses - tCur;
            var dur = Math.max(1, Math.min(item.isDatumZero && rem === 3 ? 3 : item.pw, rem));
            hitMask[tCur] = 1;
            if (item.op === 0 && dur === 1) {
              p0ChugMask16 |= (1 << tCur);
            } else {
              accentMask16 |= (1 << tCur);
            }
            steps.push({
              relPulse: tCur,
              durPulses: dur,
              op: item.op,
              pair: [item.pair[0], item.pair[1]],
              isDatumZero: item.isDatumZero
            });
            tCur += dur;
          }
          return {
            hitMask: hitMask,
            accentMask16: cleanZero(accentMask16),
            p0ChugMask16: cleanZero(p0ChugMask16),
            steps: steps,
            lRad: orb.lRad
          };
        }

        // Builds 1 bar (6, 7, 8, 10, or 12 pulses) of a 4-Bar Composed Phrase Cycle:
        // Supports Classic S20 8-step pockets ("stencil_pocket") AND Tab 3 L02 L_rad Contraction / Iso-L_rad Dual-Preimage Grooves!
        function buildRiffBarNotes(seedPair, code29, barInCycle, sectionKind, optPocketMask8, optNextRootRatio, optBarLen, optGravityCode16, optChStage, optGrooveMode) {
          var cfg = decodeCartridge29(code29);
          var degs = extractScaleDegrees(cfg.scaleMask18);
          var nDeg = Math.max(1, degs.length);
          var barLen = (optBarLen && optBarLen >= 5 && optBarLen <= 16)
            ? Math.trunc(optBarLen)
            : (cfg.drumGroove === 6 ? 12 : (cfg.drumGroove === 3 ? 7 : 8));
          var baseA = Math.trunc((seedPair && seedPair[0]) || 7);
          var baseB = Math.trunc((seedPair && seedPair[1]) || 5);
          var gravCode16 = (typeof optGravityCode16 === "number" && optGravityCode16 > 131072 && optGravityCode16 < 196608)
            ? Math.trunc(optGravityCode16)
            : 0;
          var grooveMode = String(optGrooveMode || "stencil_pocket");
          var useL02Groove = (grooveMode === "l02_hybrid" || grooveMode === "iso_lrad_counter" || grooveMode === "l02_raw_walk");
          // Bar 2 climbs via *(1,1) Pell arch; Bar 1 mirrors via Galois/subdominant offset so 4 bars never repeat a 3-note lock!
          var effSeed = barInCycle === 2
            ? [baseA + 2 * baseB, baseA + baseB]
            : (barInCycle === 1 ? [baseA, -baseB] : [baseA, baseB]);
          var syr = mOps.encodeOrbit53(effSeed[0] || 7, effSeed[1] || 5);
          var POCKETS_12 = [
            [1, 0, 1, 1, 0, 1, 1, 0],
            [1, 1, 0, 1, 0, 1, 1, 0],
            [1, 0, 0, 1, 1, 0, 1, 0],
            [1, 0, 1, 0, 1, 1, 0, 1],
            [1, 0, 0, 1, 0, 0, 1, 0], // 3+3+2 Tresillo rock pocket
            [1, 0, 0, 1, 0, 1, 0, 0], // 3+2+3 Syncopated breathing riff
            [1, 0, 1, 0, 0, 1, 1, 0], // Cross-beat Beat-3 anticipation push
            [1, 0, 0, 1, 1, 0, 0, 1], // Grunge syncopated drag + barline pickup
            [1, 1, 0, 0, 1, 0, 1, 0], // Post-grunge double-hit hook + space
            [1, 0, 1, 1, 0, 0, 1, 0], // Conversational call with open air
            [1, 0, 1, 0, 1, 0, 0, 1], // Indie palm-mute off-beat push
            [1, 0, 0, 1, 0, 0, 1, 1]  // Heavy Drop-D stomp + 2-note launch
          ];
          var hitArr;
          var pMask = Math.trunc(optPocketMask8 || 0) & 255;
          if (barLen === 12) {
            hitArr = [1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1];
            if (pMask > 0) {
              for (var b12 = 0; b12 < 8; b12++) hitArr[b12] = (pMask >>> b12) & 1;
            }
          } else if (barLen === 10) {
            // 5/4 Asymmetric Quintuple (3 + 3 + 2 + 2)
            hitArr = [1, 0, 1, 1, 0, 1, 1, 0, 1, 0];
            if (pMask > 0) {
              for (var b10 = 0; b10 < 10; b10++) {
                if (b10 === 0 || b10 === 3 || b10 === 6) hitArr[b10] = 1;
                else hitArr[b10] = (pMask >>> (b10 & 7)) & 1;
              }
            }
          } else if (barLen === 6) {
            // 3/4 Waltz & 6/8 Compound Triple (6 pulses)
            hitArr = [1, 0, 1, 1, 0, 1];
            if (pMask > 0) {
              for (var b6 = 0; b6 < 6; b6++) {
                hitArr[b6] = (b6 === 0 || b6 === 3) ? 1 : ((pMask >>> b6) & 1);
              }
            }
          } else if (pMask > 0) {
            hitArr = [];
            for (var b = 0; b < barLen; b++) hitArr.push((pMask >>> (b & 7)) & 1);
          } else if (barLen === 7) {
            hitArr = [1, 0, 1, 1, 0, 1, 1];
          } else {
            var pIdx12 = (baseA === 7 && baseB === 5)
              ? ((Math.abs(baseA) + Math.abs(baseB)) & 3)
              : ((Math.abs(baseA) * 3 + Math.abs(baseB) * 5 + barInCycle) % POCKETS_12.length);
            hitArr = POCKETS_12[pIdx12].slice();
          }

          var watchdog = s20Ops.phaseWatchdog135(barInCycle, 0, 0, 0);
          var isFillBar = Boolean(watchdog.tripped); // Bar 4 (barInCycle === 3 == 135 deg Tick-3!)
          var isChorusSec = (sectionKind === "chorus1" || sectionKind === "chorus2" || sectionKind === "chorus3" || sectionKind === "climax");
          var isVerseSec = (sectionKind === "verse1" || sectionKind === "verse2");
          var gravField = gravCode16 > 0 ? gravOps.resolveActiveField(gravCode16, sectionKind, isChorusSec) : null;
          var activeTransMode = gravField ? gravField.transitionMode : 0;
          if (isFillBar && activeTransMode === 2) {
            // AMMANN_239 3-over-2 Metric Cross-Shear Fill: full-band unison rhythmic stabs!
            hitArr = gravOps.getAmmannHemiolaMask(barLen);
          } else if (isFillBar && cfg.flairLevel >= 1) {
            // Syncopated 4-Variant Turnaround Tail (retires flat 1-1-1-1 8th-note chatter while keeping >= 4 bar notes!)
            var TURN_TAILS_4 = [
              [1, 0, 1, 1],
              [1, 1, 0, 1],
              [0, 1, 1, 1],
              [1, 1, 1, 0]
            ];
            var tailPat = TURN_TAILS_4[(Math.abs(baseA) + Math.abs(baseB)) & 3];
            var fStart = Math.max(0, barLen - Math.min(4, barLen - 2));
            hitArr[0] = 1;
            if (barLen >= 6 && hitArr[2] === 0 && hitArr[3] === 0) hitArr[2] = 1;
            for (var f = fStart; f < barLen; f++) {
              hitArr[f] = tailPat[(f - fStart) & 3];
            }
            var cntFillHits = 0;
            for (var cfh = 0; cfh < barLen; cfh++) { if (hitArr[cfh]) cntFillHits++; }
            for (var padF = barLen - 1; padF >= 0 && cntFillHits < 4; padF--) {
              if (!hitArr[padF]) { hitArr[padF] = 1; cntFillHits++; }
            }
          } else if (barInCycle === 1 && barLen >= 6) {
            // Bar 1 (Breathing Answer): rest final 1..2 pulses so delay/room tails, piano answers & snare ghosts breathe!
            hitArr[barLen - 1] = 0;
            if (barLen >= 7) hitArr[barLen - 2] = 0;
            if (hitArr[0] === 0) hitArr[0] = 1;
          } else if (isVerseSec && barInCycle === 0 && barLen >= 7) {
            // Verse Call Phrase Breath: rest final pulse so verses feel conversational with distinct phrase endings
            hitArr[barLen - 1] = 0;
          } else if (isChorusSec && !isFillBar && barLen >= 6) {
            // Anthemic Chorus Hook Contour: anchor Beat 1 + merge rapid adjacent 1-pulse chatter into singable 2..3-pulse vocal sustains,
            // plus fire a 1-pulse pre-barline anticipation on barInCycle === 0 or 2 leading into the next Chorus chord!
            hitArr[0] = 1;
            if (barLen >= 8) {
              hitArr[1] = 0; // Let Beat-1 Chorus hook note soar for >= 2 pulses!
              if (hitArr[4] === 1 && hitArr[5] === 1 && hitArr[6] === 1) hitArr[5] = 0;
            }
            if ((barInCycle === 0 || barInCycle === 2) && barLen >= 7) {
              hitArr[barLen - 2] = 0;
              hitArr[barLen - 1] = 1; // Clean 1-pulse anticipation pickup across the barline!
            }
          }
          if (gravField && (!isFillBar || activeTransMode === 2)) {
            hitArr = gravOps.biasRhythmPocket(hitArr, gravField, barInCycle, barLen, isFillBar, baseA, baseB);
          }

          // Locate last active hit index in this bar + directional turnaround target degree
          var lastHitT = 0;
          for (var lh = 0; lh < barLen; lh++) { if (hitArr[lh]) lastHitT = lh; }
          var openTensionDeg = nDeg > 1 ? 1 : 0;
          var bestFifthDiff = 99999;
          for (var d5 = 0; d5 < nDeg; d5++) {
            var df5 = Math.abs(degs[d5].centsTenths - 7020);
            if (df5 < bestFifthDiff) { bestFifthDiff = df5; openTensionDeg = d5; }
          }
          var chorusHookStartDeg = nDeg >= 3 ? Math.min(nDeg - 1, 2) : openTensionDeg;
          var turnaroundDeg = nDeg > 1 ? (nDeg - 1) : 0;
          if (Array.isArray(optNextRootRatio) && optNextRootRatio.length === 2 && optNextRootRatio[1] > 0) {
            var nxtFold = mOps.foldOctaveRatio(optNextRootRatio[0], optNextRootRatio[1]);
            var nxtCents = mOps.centsTenthsFromRatio(nxtFold[0], nxtFold[1]);
            var bestTurnDiff = 99999;
            for (var dt = 0; dt < nDeg; dt++) {
              var rawDist = Math.abs(degs[dt].centsTenths - nxtCents);
              var circDist = Math.min(rawDist, 12000 - rawDist);
              // Prefer leading/passing step ~100..260 cents (semitone/whole-tone) away from next bar's target root!
              var score = Math.abs(circDist - 1800);
              if (circDist > 400 && score < bestTurnDiff) {
                bestTurnDiff = score;
                turnaroundDeg = dt;
              }
            }
          }

          // Q12 Sub-Pulse Dotted-Note Shaping (12 integer units = 1 eighth-note pulse; 0 floats, 0 BPM distortion!):
          //   36 + 12 = Dotted-Quarter + 8th  |  18 + 6 = Dotted-8th + 16th ("1 - - a")  |  9 + 3 = Dotted-16th + 32nd Snap
          function applyDottedQ12MicroTiming(noteList, bLen, bCycle, fillFlag, gCfg) {
            var outN = [];
            for (var i = 0; i < noteList.length; i++) {
              var n = noteList[i];
              var initOff12 = n.off12 !== undefined ? Math.trunc(n.off12) : (n.subHalf ? 6 : 0);
              var initDur12 = n.dur12 !== undefined ? Math.trunc(n.dur12) : Math.max(3, n.durPulses * 12 - initOff12);
              n.off12 = initOff12;
              n.dur12 = initDur12;
              outN.push(n);
            }
            if (fillFlag || gCfg.flairLevel < 1 || bLen < 6) return outN;
            var dottedMask = 0;
            for (var k = 0; k + 1 < outN.length; k++) {
              var a = outN[k];
              var b = outN[k + 1];
              // True Coupled Dotted-8th + 16th Pair (18 + 6 Q12 units = 24 units = 1 full quarter beat, 0 gap / 0 overlap!):
              if (
                a.off12 === 0 &&
                a.durPulses === 1 &&
                b.relPulse === a.relPulse + 1 &&
                b.durPulses === 1 &&
                !b.palm &&
                !b.anticipateNext
              ) {
                var wantDot8 = Boolean(
                  b.off12 === 6 ||
                  (a.relPulse === 0 && ((bCycle + Math.abs(baseA)) & 1) === 0) ||
                  (a.relPulse === 4 && ((bCycle + Math.abs(baseB)) & 1) === 1) ||
                  (a.relPulse === 2 && bCycle === 2)
                );
                if (wantDot8) {
                  var useSnap32 = Boolean(gCfg.flairLevel >= 2 && bCycle === 2 && a.relPulse === 2 && !a.palm);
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
                  dottedMask |= (1 << a.relPulse);
                  k++; // Advance past coupled pair so two adjacent pairs never collide
                }
              }
            }
            outN._dottedMask = dottedMask;
            return outN;
          }

          var notes = [];
          if (useL02Groove && !(isFillBar && activeTransMode === 2)) {
            // Tab 3 L02 L_rad Gate Groove (P0 = 1p wire-swap, P1..P4 = 2p parity snap, P7 = #@(0,0) lock; Bar 1 = Psi_d time-reversal!)
            var isRevPsi = (barInCycle === 1);
            var activeP = (isRevPsi && barLen >= 7 && !isFillBar) ? (barLen - 1) : barLen;
            var leadGate = buildOrbitGateMaskForBar(effSeed, activeP, barLen, isRevPsi);
            var twinSeed = (grooveMode === "iso_lrad_counter") ? findIsoLradTwinSeed(effSeed) : [effSeed[0], effSeed[1]];
            var rhyGate = (grooveMode === "iso_lrad_counter")
              ? buildOrbitGateMaskForBar(twinSeed, barLen, barLen, !isRevPsi)
              : leadGate;
            var hasSusWellL02 = Boolean(
              gravField && (
                (gravField.pullA10 > 0 && (gravField.wellA === 1 || gravField.wellA === 3 || gravField.wellA === 7)) ||
                (gravField.pullB10 > 0 && (gravField.wellB === 1 || gravField.wellB === 3 || gravField.wellB === 7))
              )
            );
            var hasPushWellL02 = Boolean(
              gravField && (
                (gravField.pullA10 >= 512 && gravField.wellA === 6) ||
                (gravField.pullB10 >= 512 && gravField.wellB === 6 && gravField.mode === "parallel")
              )
            );
            var prevL02Deg = isChorusSec ? chorusHookStartDeg : 0;
            for (var gsI = 0; gsI < leadGate.steps.length; gsI++) {
              var gs = leadGate.steps[gsI];
              var isLastGs = (gsI === leadGate.steps.length - 1);
              var propL02Deg = 0;
              if (isFillBar && isLastGs) {
                propL02Deg = (activeTransMode === 1 && nDeg > 2) ? (nDeg - 1) : turnaroundDeg;
              } else if (gs.isDatumZero) {
                propL02Deg = (barInCycle === 0 && grooveMode !== "l02_raw_walk" && nDeg > 2)
                  ? openTensionDeg
                  : (isChorusSec && gs.relPulse === 0 ? chorusHookStartDeg : 0);
              } else {
                propL02Deg = quantizePairToScale(gs.pair, cfg.scaleMask18).degIdx;
                if (grooveMode !== "l02_raw_walk" && gsI > 0 && propL02Deg === prevL02Deg && nDeg > 2) {
                  var nudge = (gs.op === 0 || gs.op === 1 || gs.op === 3) ? 1 : -1;
                  propL02Deg = ((propL02Deg + nudge) % nDeg + nDeg) % nDeg;
                }
              }
              if (gravField && gravField.mode !== "neutral" && !(isFillBar && isLastGs && activeTransMode === 1) && !(grooveMode === "l02_raw_walk" && gs.isDatumZero)) {
                propL02Deg = gravOps.pullScaleDegreeStep(degs, propL02Deg, prevL02Deg, gs.relPulse, barLen, barInCycle, optChStage, gravField);
              }
              prevL02Deg = propL02Deg;
              var chosenL02 = degs[propL02Deg];
              var isRockChugL02 = (cfg.ampProfile === 1 || cfg.ampProfile === 2 || cfg.ampProfile === 6);
              var isPalmL02 = Boolean(
                !isFillBar &&
                grooveMode !== "l02_raw_walk" &&
                !isChorusSec &&
                !hasSusWellL02 &&
                isRockChugL02 &&
                gs.op === 0 &&
                gs.durPulses === 1 &&
                gs.relPulse > 0 &&
                (gs.relPulse & 1) === 1
              );
              if (isPalmL02) chosenL02 = degs[0];
              var isAccelLaunchL02 = Boolean(isFillBar && activeTransMode === 3 && isLastGs);
              var octL02 = 1;
              if (!isPalmL02) {
                if (isAccelLaunchL02 && sectionKind !== "intro") octL02 = 2;
                else if (barInCycle === 2 && gs.op >= 1 && gs.op <= 4 && gsI === 1 && sectionKind !== "intro") octL02 = 2;
                else if (cfg.ampProfile === 4 && gs.op >= 1 && gs.op <= 4 && (barInCycle === 2 || isChorusSec)) octL02 = 2;
              }
              var harmL02 = null;
              if (!isPalmL02 && cfg.flairLevel >= 2 && (sectionKind === "chorus2" || (cfg.voicingMode === 1 && sectionKind === "chorus1" && gs.durPulses >= 2))) {
                var hDegL02 = degs[(propL02Deg + 2) % nDeg] || chosenL02;
                var hfL02 = mOps.foldOctaveRatio(hDegL02.ratio[0] * chosenL02.ratio[1], hDegL02.ratio[1] * chosenL02.ratio[0]);
                harmL02 = (hfL02[0] === 1 && hfL02[1] === 1) ? [2, 1] : hfL02;
              }
              var roleL02 = isAccelLaunchL02
                ? "l01_accel_slide"
                : (isFillBar && gs.relPulse >= barLen - 4
                    ? "tick3_fill"
                    : (isPalmL02 ? "gate1_chug" : (octL02 > 1 ? "pell_arch_peak" : (gs.isDatumZero ? "p7_datum_lock" : (gs.op === 0 ? "p0_swap_1p" : "p_snap_2p")))));
              notes.push({
                relPulse: gs.relPulse,
                durPulses: gs.durPulses,
                ratio: [chosenL02.ratio[0], chosenL02.ratio[1]],
                octaveMul: octL02,
                role: roleL02,
                gate: gs.op === 0 ? 1 : (gs.isDatumZero ? 0 : 2),
                l02Op: gs.op,
                palm: isPalmL02,
                transitionSlide: isAccelLaunchL02,
                anticipateNext: Boolean(!isFillBar && (hasPushWellL02 || (isChorusSec && (barInCycle === 0 || barInCycle === 2))) && (gs.relPulse + gs.durPulses >= barLen) && gs.durPulses === 1),
                graceFromRatio: isAccelLaunchL02
                  ? [degs[Math.max(0, propL02Deg - 1)].ratio[0], degs[Math.max(0, propL02Deg - 1)].ratio[1]]
                  : ((!isFillBar && cfg.flairLevel >= 1 && gs.op >= 1 && gs.op <= 4 && gs.durPulses >= 2 && propL02Deg > 0 && gsI === 0)
                      ? [degs[propL02Deg - 1].ratio[0], degs[propL02Deg - 1].ratio[1]]
                      : null),
                harmonyRatio: harmL02
              });
            }
            applyDottedQ12MicroTiming(notes, barLen, barInCycle, isFillBar, cfg);
            return {
              barLen: barLen,
              isFillBar: isFillBar,
              transitionMode: activeTransMode,
              grooveMode: grooveMode,
              twinSeed: twinSeed,
              l02AccentMask: rhyGate.accentMask16,
              l02ChugMask: rhyGate.p0ChugMask16,
              dottedBounceMask: Math.trunc(notes._dottedMask || 0),
              hitMask: leadGate.hitMask,
              notes: notes
            };
          }
          // Continuous 4-bar phrase arch: Verses open grounded on tonic/mid degrees; Choruses lift onto the 3rd/5th hook register!
          var startDegByBar = isChorusSec
            ? [
                chorusHookStartDeg,
                Math.min(nDeg - 1, Math.max(1, openTensionDeg)),
                Math.min(nDeg - 1, Math.max(chorusHookStartDeg, nDeg - 2)),
                Math.min(nDeg - 1, Math.max(1, chorusHookStartDeg - 1))
              ]
            : [
                0,
                Math.min(nDeg - 1, Math.max(1, Math.trunc(nDeg / 2))),
                Math.min(nDeg - 1, Math.max(1, Math.min(nDeg - 2, openTensionDeg + 1))),
                Math.min(nDeg - 1, Math.max(0, openTensionDeg))
              ];
          var curDeg = startDegByBar[barInCycle & 3] || 0;
          var prevChosenDeg = curDeg;
          var hitOrdinal = 0;
          for (var t = 0; t < barLen; t++) {
            var l2 = hitArr[(t - 2 + barLen) % barLen];
            var l1 = hitArr[(t - 1 + barLen) % barLen];
            var r1 = hitArr[(t + 1) % barLen];
            var r2 = hitArr[(t + 2) % barLen];
            var st16 = s20Ops.classifyStencil16(l2, l1, r1, r2);

            if (hitArr[t] === 0) {
              // Verse-2 Watson-Crick complementary high-octave shimmer in open rests
              if (sectionKind === "verse2" && cfg.flairLevel >= 2 && (t === 1 || t === 4)) {
                var wcSub = s20Ops.WC_COMP[st16.subtype] || 44;
                var wcDeg = degs[(t + (wcSub & 3)) % nDeg];
                notes.push({
                  relPulse: t, durPulses: 1, ratio: [wcDeg.ratio[0], wcDeg.ratio[1]],
                  octaveMul: 2, role: "wc_octave", gate: st16.gate, palm: false,
                  graceFromRatio: null, harmonyRatio: null
                });
              }
              continue;
            }

            var opLen = Math.max(1, syr.ops.length - 1);
            var op = syr.ops[(t + barInCycle) % opLen];
            var stPair = (syr.states && syr.states[(hitOrdinal + barInCycle) % Math.max(1, syr.states.length - 1)])
              ? syr.states[(hitOrdinal + barInCycle) % Math.max(1, syr.states.length - 1)].pair
              : effSeed;
            var qStateDeg = quantizePairToScale(stPair, cfg.scaleMask18).degIdx;

            if (hitOrdinal === 0) {
              curDeg = startDegByBar[barInCycle & 3] || 0;
            } else if (isFillBar && cfg.flairLevel >= 1 && t >= barLen - 4) {
              if (t === lastHitT) {
                curDeg = (activeTransMode === 1 && nDeg > 2) ? (nDeg - 1) : turnaroundDeg;
              } else {
                var remSteps = lastHitT - t;
                curDeg = ((turnaroundDeg + (baseB >= 0 ? remSteps : -remSteps)) % nDeg + nDeg) % nDeg;
              }
            } else if (barInCycle === 0 && t === lastHitT && nDeg > 2) {
              // Bar 0 Call ends on open 3:2 / 9:8 tension degree rather than closing prematurely on tonic
              curDeg = openTensionDeg;
            } else {
              var stepDelta = op === 0 ? 1 : (op === 1 ? 2 : (op === 2 ? -2 : (op === 3 ? 1 : -1)));
              if ((hitOrdinal & 1) === 1 && qStateDeg !== curDeg) {
                curDeg = qStateDeg;
              } else {
                curDeg = ((curDeg + stepDelta) % nDeg + nDeg) % nDeg;
              }
            }
            if (gravField && gravField.mode !== "neutral" && !(isFillBar && t === lastHitT && activeTransMode === 1)) {
              curDeg = gravOps.pullScaleDegreeStep(degs, curDeg, prevChosenDeg, t, barLen, barInCycle, optChStage, gravField);
            }
            prevChosenDeg = curDeg;
            hitOrdinal++;

            var chosen = degs[curDeg];
            var nextGap = 1;
            while (nextGap < 3 && (t + nextGap) < barLen && hitArr[t + nextGap] === 0) nextGap++;
            var hasSustainWell = Boolean(
              gravField && (
                (gravField.pullA10 > 0 && (gravField.wellA === 1 || gravField.wellA === 3 || gravField.wellA === 7)) ||
                (gravField.pullB10 > 0 && (gravField.wellB === 1 || gravField.wellB === 3 || gravField.wellB === 7))
              )
            );
            var hasPushWell = Boolean(
              gravField && (
                (gravField.pullA10 >= 512 && gravField.wellA === 6) ||
                (gravField.pullB10 >= 512 && gravField.wellB === 6 && gravField.mode === "parallel")
              )
            );
            // Unclamp 3-pulse Dotted-Quarter holds (nextGap === 3 -> 36 Q12 units!) across verses, intros & choruses!
            var durP = (isFillBar && activeTransMode === 2)
              ? Math.min(2, nextGap)
              : ((!isFillBar && nextGap > 1) ? nextGap : 1);
            var octMul = 1;
            var isPalm = false;
            var isAccelSlideLaunch = Boolean(isFillBar && activeTransMode === 3 && t === lastHitT);
            var roleTag = (isFillBar && activeTransMode === 2)
              ? "ammann_shear"
              : (isAccelSlideLaunch ? "l01_accel_slide" : ((isFillBar && t >= barLen - 4) ? "tick3_fill" : (barInCycle === 2 ? "pell_arch" : (isChorusSec ? "chorus_hook" : "riff_anchor"))));

            if (!isFillBar && cfg.flairLevel >= 1) {
              var isRockChugGenre = (cfg.ampProfile === 1 || cfg.ampProfile === 2 || cfg.ampProfile === 6);
              if (!isChorusSec && !hasSustainWell && (st16.gate === 1 || ((t & 1) === 1 && r1 === 1 && durP === 1)) && t > 0 && barInCycle !== 2 && isRockChugGenre) {
                isPalm = true;
                chosen = degs[0];
                durP = 1;
                roleTag = "gate1_chug";
              } else if (barInCycle === 2 && hitOrdinal === 2 && sectionKind !== "intro") {
                octMul = 2;
                roleTag = "pell_arch_peak";
              } else if (st16.gate === 2 && (barInCycle === 2 || sectionKind === "chorus2" || sectionKind === "bridge" || cfg.ampProfile === 4)) {
                octMul = 2;
                roleTag = "gate2_octave";
              } else if (st16.gate === 4 && cfg.flairLevel >= 3) {
                octMul = 2;
                roleTag = "gate4_pinch";
              }
            } else if (isAccelSlideLaunch && sectionKind !== "intro") {
              octMul = 2;
            }

            var harmRat = null;
            if (!isPalm && cfg.flairLevel >= 2 && (sectionKind === "chorus2" || (cfg.voicingMode === 1 && sectionKind === "chorus1" && durP >= 2))) {
              // Diatonic +2 scale-degree third ratio (subsequently validated against active chord via resolveHarmonyRatioWithGravity)
              var hDeg = degs[(curDeg + 2) % nDeg] || chosen;
              var hfRel = mOps.foldOctaveRatio(hDeg.ratio[0] * chosen.ratio[1], hDeg.ratio[1] * chosen.ratio[0]);
              harmRat = (hfRel[0] === 1 && hfRel[1] === 1) ? [2, 1] : hfRel;
            }

            var useSubHalf16 = Boolean(
              !isFillBar &&
              !isPalm &&
              cfg.flairLevel >= 1 &&
              durP === 1 &&
              t > 0 &&
              t < barLen - 1 &&
              r1 === 1 &&
              l1 === 0 &&
              ((t + barInCycle + Math.abs(baseA)) & 3) === 1
            );

            notes.push({
              relPulse: t,
              durPulses: durP,
              subHalf: useSubHalf16 ? 1 : 0,
              ratio: [chosen.ratio[0], chosen.ratio[1]],
              octaveMul: octMul,
              role: roleTag,
              gate: st16.gate,
              palm: isPalm,
              transitionSlide: isAccelSlideLaunch,
              anticipateNext: Boolean(!isFillBar && (hasPushWell || (isChorusSec && (barInCycle === 0 || barInCycle === 2)) || barInCycle === 1) && t === barLen - 1),
              graceFromRatio: isAccelSlideLaunch
                ? [degs[Math.max(0, curDeg - 1)].ratio[0], degs[Math.max(0, curDeg - 1)].ratio[1]]
                : ((!isFillBar && cfg.flairLevel >= 1 && st16.gate === 3 && curDeg > 0)
                    ? [degs[curDeg - 1].ratio[0], degs[curDeg - 1].ratio[1]]
                    : null),
              harmonyRatio: harmRat
            });
          }
          applyDottedQ12MicroTiming(notes, barLen, barInCycle, isFillBar, cfg);
          return {
            barLen: barLen,
            isFillBar: isFillBar,
            transitionMode: activeTransMode,
            dottedBounceMask: Math.trunc(notes._dottedMask || 0),
            hitMask: hitArr,
            notes: notes
          };
        }

        function getGenreById(id) {
          for (var i = 0; i < GENRE_LIBRARY_9.length; i++) {
            if (GENRE_LIBRARY_9[i].id === id) return GENRE_LIBRARY_9[i];
          }
          return GENRE_LIBRARY_9[0];
        }

        function getScaleById(id) {
          for (var i = 0; i < SCALE_LIBRARY_9.length; i++) {
            if (SCALE_LIBRARY_9[i].id === id) return SCALE_LIBRARY_9[i];
          }
          return SCALE_LIBRARY_9[0];
        }

        return {
          encode: encodeCartridge29,
          decode: decodeCartridge29,
          ops: {
            SCALE_LIBRARY_9: SCALE_LIBRARY_9,
            GENRE_LIBRARY_9: GENRE_LIBRARY_9,
            GENRE_LIBRARY_7: GENRE_LIBRARY_9,
            getGenreById: getGenreById,
            getScaleById: getScaleById,
            encodeCartridge29: encodeCartridge29,
            decodeCartridge29: decodeCartridge29,
            extractScaleDegrees: extractScaleDegrees,
            quantizePairToScale: quantizePairToScale,
            findIsoLradTwinSeed: findIsoLradTwinSeed,
            buildOrbitGateMaskForBar: buildOrbitGateMaskForBar,
            buildRiffBarNotes: buildRiffBarNotes
          },
          verify: function () {
            for (var i = 0; i < GENRE_LIBRARY_9.length; i++) {
              var g = GENRE_LIBRARY_9[i];
              var code = encodeCartridge29(g);
              var dec = decodeCartridge29(code);
              if (code <= 0 || dec.scaleMask18 !== g.scaleMask18 || dec.voicingMode !== g.voicingMode ||
                  dec.ampProfile !== g.ampProfile || dec.drumGroove !== g.drumGroove || dec.flairLevel !== g.flairLevel) {
                return false;
              }
            }
            var q = quantizePairToScale([24, 17], 36001);
            if (q.num !== 17 || q.den !== 12) return false;
            var gCode0 = encodeCartridge29(GENRE_LIBRARY_9[0]);
            var uniqRats = Object.create(null), uniqCnt = 0;
            for (var bc = 0; bc < 4; bc++) {
              var bTest = buildRiffBarNotes([7, 5], gCode0, bc, "verse1", 181, [4, 3]);
              if (bc === 1 && (bTest.hitMask[bTest.barLen - 1] !== 0 || bTest.hitMask[bTest.barLen - 2] !== 0)) return false;
              for (var ni = 0; ni < bTest.notes.length; ni++) {
                var rk = bTest.notes[ni].ratio[0] + ":" + bTest.notes[ni].ratio[1];
                if (!uniqRats[rk]) { uniqRats[rk] = 1; uniqCnt++; }
              }
            }
            if (uniqCnt < 4) return false;
            var bar4 = buildRiffBarNotes([7, 5], gCode0, 3, "chorus2", 181, [1, 1]);
            // Verify L02 L_rad Contraction & Iso-L_rad Dual-Preimage Counter-Groove conservation & twin preimage parity
            var twin24 = findIsoLradTwinSeed([24, 17]);
            var fwdGateChk = buildOrbitGateMaskForBar(twin24, 8, 8, false);
            var revGateChk = buildOrbitGateMaskForBar(twin24, 8, 8, true);
            var l02Bar = buildRiffBarNotes([24, 17], gCode0, 0, "verse1", 181, [4, 3], 8, 0, null, "iso_lrad_counter");
            if (l02Bar.l02AccentMask !== revGateChk.accentMask16 || !revGateChk.steps[0].isDatumZero || fwdGateChk.steps[0].isDatumZero) return false;
            var l02Rev = buildRiffBarNotes([24, 17], gCode0, 1, "verse1", 181, [4, 3], 8, 0, null, "l02_hybrid");
            if (!l02Bar.notes.length || !l02Rev.notes.length || l02Bar.l02AccentMask <= 0 || !Array.isArray(twin24)) return false;
            for (var li = 0; li < l02Bar.notes.length; li++) {
              if (l02Bar.notes[li].relPulse + l02Bar.notes[li].durPulses > 8) return false;
            }
            return bar4.isFillBar === true && bar4.notes.length >= 4;
          }
        };
      }
    }, install_music_lattice);

    // ---- 2. Brick Registration: dqf.chord_progression (Meso-Orbit: Single (A,B) Pair <-> Functional Chord Progression) ----
    var PROGRESSION_LIBRARY_8 = [
      { id: "aeolian_anthem",     seed: [-3, 10],   title: "Aeolian Anthem (vi → IV → V7 → i)",            style: "Anthem / Pop-Minor" },
      { id: "pell_classical",     seed: [17, 12],   title: "Pell Classical (#IV° → IV → V7 → I)",          style: "Classical / Pell" },
      { id: "soul_turnaround",    seed: [-4, 9],    title: "Soul Turnaround (ii → bVII → IV → V7 → i)",    style: "Soul / Jazz-Modal" },
      { id: "modal_plagal",       seed: [-10, -3],  title: "Modal Plagal Borrow (VI → bIII → iv → I)",     style: "Cinematic Major" },
      { id: "mixolydian_drive",   seed: [9, -2],    title: "Mixolydian Drive (bVII → IV → V7 → i)",        style: "Rock / Celtic" },
      { id: "andalusian_epic",    seed: [-12, 30],  title: "Andalusian Sci-Fi (iii → bvi → IV → V7 → i)",  style: "Sci-Fi / Flamenco" },
      { id: "septimal_blues",     seed: [4, 7],     title: "Septimal Blues (II7 → bVII7 → v → I)",         style: "7-Limit Barbershop" },
      { id: "counter_grand",      seed: [24, 17],   title: "Counter-Anchor (V/V → #IV° → IV → V7 → I)",    style: "Extended Cadence" },
      { id: "grunge_teen_spirit", seed: [-27, -17], title: "Seattle Chiral Planing (bVI → bIII → IV → i)", style: "90s Grunge Planing" },
      { id: "grunge_heart_box",   seed: [15, -6],   title: "Heart-Shaped Drag (bVI → i → IV → i)",         style: "90s Brooding Grunge" },
      { id: "grunge_sludge_aic",  seed: [-47, -22], title: "Dirt Phrygian Half-Step (bII5 → V5 → IV5 → i5)", style: "Drop-D Sludge" },
      { id: "grunge_black_hole",  seed: [5, -12],   title: "Tritone Sun Planing (bIII → III → bVI → #IV° → i)", style: "90s Psych Grunge" },
      { id: "synth_outrun_prog",  seed: [-50, -28], title: "Outrun Night Drive (bVII → ii → bVI → i)",     style: "80s Dark Synthwave" },
      { id: "pumpkins_cherub",    seed: [-56, -50], title: "Siamese Dream Wall (II → bVII → bVI → i)",     style: "Pumpkins Sus2/#11" },
      { id: "apc_judith",         seed: [-45, -25], title: "Mer de Noms 12/8 (bVII → bVI → III → i)",      style: "APC Compound Duplex" },
      { id: "staind_awhile",      seed: [-71, -15], title: "Pedal-Drone Ballad (bIII → iv → II → bVII → i)", style: "Staind / Unplugged" },
      { id: "alt_slash_walkdown", seed: [-19, 14],  title: "Slash-Bass Walkdown (I → V/7 → vi7 → IVadd9)", style: "90s Alt Slash Walk" },
      { id: "incubus_dorian_m7",  seed: [-31, 21],  title: "Dorian Pocket 7ths (i7 → iv7 → bVIIsus2 → I)", style: "Incubus / STP Groove" },
      { id: "cornell_mediant",    seed: [29, -18],  title: "Chromatic Mediant Sigh (i → III → IV → iv → i)", style: "Cornell / Soundgarden" },
      { id: "chamber_cello_elegy",seed: [-23, 17],  title: "Chamber Cello Elegy (vi7 → II7 → IVadd9 → I)", style: "Chamber Rock / Quartet" }
    ];

    var ROMAN_DEGREE_MAP = {
      "1:1M": "I",    "1:1m": "i",
      "16:15M": "bII","16:15m": "bii",
      "10:9M": "II",  "10:9m": "ii",
      "9:8M": "II",   "9:8m": "ii",
      "8:7M": "II7",  "8:7m": "ii7",
      "7:6M": "bIII7","7:6m": "biii7",
      "6:5M": "bIII", "6:5m": "biii",
      "5:4M": "III",  "5:4m": "iii",
      "4:3M": "IV",   "4:3m": "iv",
      "11:8M": "IV+", "11:8m": "iv+",
      "7:5M": "#IV°", "7:5m": "#iv°",
      "17:12M": "#IV°","17:12m": "#iv°",
      "24:17M": "V/V","24:17m": "v/V",
      "10:7M": "bV",  "10:7m": "bv",
      "3:2M": "V",    "3:2m": "v",
      "8:5M": "bVI",  "8:5m": "bvi",
      "5:3M": "VI",   "5:3m": "vi",
      "12:7M": "VI7", "12:7m": "vi7",
      "7:4M": "bVII7","7:4m": "bvii7",
      "16:9M": "bVII","16:9m": "bvii",
      "9:5M": "bVII", "9:5m": "bvii",
      "15:8M": "vii°","15:8m": "vii°"
    };

    function getProgressionPresetById(id) {
      for (var i = 0; i < PROGRESSION_LIBRARY_8.length; i++) {
        if (PROGRESSION_LIBRARY_8[i].id === id) return PROGRESSION_LIBRARY_8[i];
      }
      return PROGRESSION_LIBRARY_8[0];
    }

    var chordProgressionBrick = DQF.defineBrick({
      id: "dqf.chord_progression",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.dsp_filter", "dqf.music_lattice"],
      legacyAlias: "progression",
      doc: {
        summary: "Meso-Orbit single-coordinate Z[sqrt(2)] L02 Major/Minor/Dom7 progression codec & parsimonious voice-leader.",
        in: "[A_c, B_c] progression coordinate in Z[sqrt(2)] or 16-bit CX1 4-chord Roman descriptor",
        out: "L02 functional chord tape (4:5:6 Major, 10:12:15 Minor, 4:5:6:7 V7, I vs i) & [tonic, 2*tonic) voice-led PCM",
        patch: {
          prefix: "CX1",
          base: 196608,
          span: 65536,
          fields: [
            ["c0", 4],
            ["c1", 4],
            ["c2", 4],
            ["c3", 4]
          ]
        },
        guards: ["Verify exact L02 unwinding empirically in Node whenever adding new progression seed coordinates."]
      },
      uiSpec: {
        socketKind: "music_shaper",
        controls: [
          { key: "c0", label: "Bar 1 Roman", bits: 4, min: 0, max: 15, def: 13 },
          { key: "c1", label: "Bar 2 Roman", bits: 4, min: 0, max: 15, def: 5 },
          { key: "c2", label: "Bar 3 Roman", bits: 4, min: 0, max: 15, def: 9 },
          { key: "c3", label: "Bar 4 Roman", bits: 4, min: 0, max: 15, def: 0 }
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var l02Port = ports["dqf.l02_tape"];
        var dspOps = ports["dqf.dsp_filter"].ops;
        var mOps = ports["dqf.music_lattice"].ops;

        function classifyChordIntervals(rootNum, rootDen, isMinor, isPreResolutionV, optVoicingMode) {
          var vMode = Math.trunc(optVoicingMode || 0);
          if (vMode === 1) {
            return { quality: "pow5", suffix: "5", intervals: [[1, 1], [3, 2], [2, 1]] };
          }
          if (vMode === 2) {
            var isTri2 = (rootNum === 17 && rootDen === 12) || (rootNum === 7 && rootDen === 5);
            if (isTri2) return { quality: "pow5", suffix: "5", intervals: [[1, 1], [3, 2], [2, 1]] };
            return { quality: "planed", suffix: "", intervals: [[1, 1], [5, 4], [3, 2]] };
          }
          if (vMode === 3) {
            return { quality: "dom7", suffix: "7", intervals: [[1, 1], [5, 4], [3, 2], [7, 4]] };
          }
          if (vMode === 4) {
            return { quality: "quartal", suffix: "sus4", intervals: [[1, 1], [4, 3], [3, 2], [16, 9]] };
          }
          if (vMode === 5) {
            // Difference-tone-clean Siamese Dream / Mer de Noms sus2 (1-2-5-8) & lush bVI/IV add9 (1-2-3-5, 0 [17:12 + 3:2] 99c tritone cluster!)
            var isWarmAdd9 = (rootNum === 8 && rootDen === 5) || (rootNum === 4 && rootDen === 3);
            return {
              quality: "sus2",
              suffix: isWarmAdd9 ? "add9" : "sus2",
              intervals: isWarmAdd9 ? [[1, 1], [9, 8], [5, 4], [3, 2]] : [[1, 1], [9, 8], [3, 2], [2, 1]]
            };
          }
          if (vMode === 6) {
            return { quality: "pedal", suffix: "add9", intervals: [[1, 1], [3, 2], [9, 8]] };
          }
          var isTritone = (rootNum === 17 && rootDen === 12) || (rootNum === 7 && rootDen === 5) || (rootNum === 24 && rootDen === 17) || (rootNum === 15 && rootDen === 8);
          if (isTritone) {
            return { quality: "dim", suffix: "°", intervals: [[1, 1], [6, 5], [7, 5]] };
          }
          var isSeptimalDom = (!isMinor && ((rootNum === 3 && rootDen === 2 && isPreResolutionV) || (rootNum === 7 && rootDen === 4) || (rootNum === 8 && rootDen === 7)));
          if (isSeptimalDom) {
            return { quality: "dom7", suffix: "7", intervals: [[1, 1], [5, 4], [3, 2], [7, 4]] };
          }
          if (isMinor) {
            return { quality: "min", suffix: "m", intervals: [[1, 1], [6, 5], [3, 2]] };
          }
          return { quality: "maj", suffix: "", intervals: [[1, 1], [5, 4], [3, 2]] };
        }

        // Fold each chord voice into [tonicT, 2*tonicT) for baseline close position (2-arg),
        // or search 3^n octave displacements when optPrevVoices is supplied for minimum-movement parsimonious voice-leading.
        function buildVoiceLedChordTenths(chordStage, tonicHzIn, optPrevVoices) {
          var tonicT = Math.max(400, Math.trunc(tonicHzIn || 264) * 10);
          var halfT = Math.trunc(tonicT / 2);
          var twoT = tonicT * 2;
          var rNum = chordStage.rootNum || 1;
          var rDen = chordStage.rootDen || 1;
          var bNum = chordStage.bassRootNum || rNum;
          var bDen = chordStage.bassRootDen || rDen;

          var bassT = Math.trunc((tonicT * bNum) / (2 * bDen));
          while (bassT < halfT) bassT *= 2;
          while (bassT >= tonicT) bassT = Math.trunc(bassT / 2);

          var ivs = chordStage.intervals || [[1, 1], [5, 4], [3, 2]];
          var voices = [];
          for (var i = 0; i < ivs.length; i++) {
            var f = Math.trunc((tonicT * rNum * ivs[i][0]) / (rDen * ivs[i][1]));
            while (f < tonicT) f *= 2;
            while (f >= twoT) f = Math.trunc(f / 2);
            voices.push(f);
          }
          voices.sort(function (x, y) { return x - y; });
          if (!Array.isArray(optPrevVoices) || optPrevVoices.length === 0) {
            return { bassTenths: bassT, voiceTenths: voices };
          }

          var minF = Math.trunc((tonicT * 5) / 8);
          var maxF = Math.trunc((tonicT * 11) / 4);
          var minGap = Math.trunc(tonicT / 11);
          var maxSpan = Math.trunc((tonicT * 7) / 4);
          var centerT = Math.trunc((tonicT * 3) / 2);
          var nV = voices.length;
          var totalCombos = 1;
          for (var p = 0; p < nV; p++) totalCombos *= 3;

          var bestVoices = voices;
          var bestCost = 2147483647;
          for (var mask = 0; mask < totalCombos; mask++) {
            var tmp = mask;
            var cand = [];
            var inRange = true;
            for (var vi = 0; vi < nV; vi++) {
              var dig = tmp % 3;
              tmp = Math.trunc(tmp / 3);
              var fv = dig === 0 ? Math.trunc(voices[vi] / 2) : (dig === 1 ? voices[vi] : voices[vi] * 2);
              if (fv < minF || fv > maxF) { inRange = false; break; }
              cand.push(fv);
            }
            if (!inRange) continue;
            cand.sort(function (a, b) { return a - b; });
            if (cand[nV - 1] - cand[0] > maxSpan) continue;
            var spacingOk = true;
            var sumV = cand[0];
            for (var g = 1; g < nV; g++) {
              if (cand[g] - cand[g - 1] < minGap) { spacingOk = false; break; }
              sumV += cand[g];
            }
            if (!spacingOk) continue;
            var cost = 0;
            for (var k = 0; k < nV; k++) {
              var refV = optPrevVoices[Math.min(k, optPrevVoices.length - 1)];
              cost += Math.abs(cand[k] - refV);
            }
            var meanV = Math.trunc(sumV / nV);
            cost += Math.trunc(Math.abs(meanV - centerT) / 4);
            if (cost < bestCost) {
              bestCost = cost;
              bestVoices = cand;
            }
          }
          return { bassTenths: bassT, voiceTenths: bestVoices };
        }

        function voiceLeadSequence(chords, tonicHzIn) {
          var list = Array.isArray(chords) ? chords : [];
          var out = [];
          var prev = null;
          for (var i = 0; i < list.length; i++) {
            var vl = buildVoiceLedChordTenths(list[i], tonicHzIn, prev);
            out.push(vl);
            prev = vl.voiceTenths;
          }
          return out;
        }

        var TONAL_5LIM_ROOTS_12 = [
          [1, 1], [16, 15], [9, 8], [6, 5], [5, 4], [4, 3],
          [17, 12], [3, 2], [8, 5], [5, 3], [16, 9], [15, 8]
        ];
        var ALLOWED_TONAL_ROOT_KEYS = {
          "1:1": 1, "16:15": 1, "10:9": 1, "9:8": 1, "6:5": 1, "5:4": 1, "4:3": 1,
          "7:5": 1, "17:12": 1, "24:17": 1, "3:2": 1, "8:5": 1, "5:3": 1, "16:9": 1, "9:5": 1, "15:8": 1
        };
        var ROMAN_PALETTE_16 = [
          { idx: 0,  roman: "i",    rootNum: 1,  rootDen: 1,  minor: true },
          { idx: 1,  roman: "I",    rootNum: 1,  rootDen: 1,  minor: false },
          { idx: 2,  roman: "bII",  rootNum: 16, rootDen: 15, minor: false },
          { idx: 3,  roman: "ii",   rootNum: 9,  rootDen: 8,  minor: true },
          { idx: 4,  roman: "II",   rootNum: 9,  rootDen: 8,  minor: false },
          { idx: 5,  roman: "bIII", rootNum: 6,  rootDen: 5,  minor: false },
          { idx: 6,  roman: "iii",  rootNum: 5,  rootDen: 4,  minor: true },
          { idx: 7,  roman: "III",  rootNum: 5,  rootDen: 4,  minor: false },
          { idx: 8,  roman: "iv",   rootNum: 4,  rootDen: 3,  minor: true },
          { idx: 9,  roman: "IV",   rootNum: 4,  rootDen: 3,  minor: false },
          { idx: 10, roman: "#IV°", rootNum: 17, rootDen: 12, minor: true },
          { idx: 11, roman: "v",    rootNum: 3,  rootDen: 2,  minor: true },
          { idx: 12, roman: "V7",   rootNum: 3,  rootDen: 2,  minor: false, forceDom7: true },
          { idx: 13, roman: "bVI",  rootNum: 8,  rootDen: 5,  minor: false },
          { idx: 14, roman: "vi",   rootNum: 5,  rootDen: 3,  minor: true },
          { idx: 15, roman: "bVII", rootNum: 16, rootDen: 9,  minor: false }
        ];

        var CX1_BASE = 196608;
        var CX1_LIMIT = 262144;

        function fromCxPayload16(u16) {
          return cleanZero(CX1_BASE + (Math.trunc(u16 || 0) & 65535));
        }

        function encodeCustomProg16(indicesIn) {
          if (typeof indicesIn === "number") {
            var cNum = Math.trunc(indicesIn);
            if (cNum < CX1_BASE || cNum >= CX1_LIMIT) {
              throw new RangeError("dqf.chord_progression: out-of-keyway CX1 code " + indicesIn + " (expected 196608..262143)");
            }
            return cleanZero(cNum);
          }
          var arr = Array.isArray(indicesIn)
            ? indicesIn
            : (indicesIn && typeof indicesIn === "object"
                ? (Array.isArray(indicesIn.indices) ? indicesIn.indices : [indicesIn.c0, indicesIn.c1, indicesIn.c2, indicesIn.c3])
                : [13, 5, 9, 0]);
          var c0 = Math.max(0, Math.min(15, Math.trunc(arr[0] !== undefined ? arr[0] : 13)));
          var c1 = Math.max(0, Math.min(15, Math.trunc(arr[1] !== undefined ? arr[1] : 5)));
          var c2 = Math.max(0, Math.min(15, Math.trunc(arr[2] !== undefined ? arr[2] : 9)));
          var c3 = Math.max(0, Math.min(15, Math.trunc(arr[3] !== undefined ? arr[3] : 0)));
          return cleanZero(CX1_BASE + (c0 | (c1 << 4) | (c2 << 8) | (c3 << 12)));
        }

        function decodeCustomProg16(codeIn) {
          var w = Math.trunc(codeIn === undefined ? -1 : codeIn);
          if (typeof codeIn !== "number" || !Number.isFinite(codeIn) || w < CX1_BASE || w >= CX1_LIMIT) {
            throw new RangeError("dqf.chord_progression: out-of-keyway CX1 code " + codeIn + " (expected 196608..262143)");
          }
          var p16 = (w - CX1_BASE) & 65535;
          return [p16 & 15, (p16 >>> 4) & 15, (p16 >>> 8) & 15, (p16 >>> 12) & 15];
        }

        function crc16Cx1(b0, b1) {
          var crc = 65535;
          var arr = [b0 & 255, b1 & 255];
          for (var i = 0; i < 2; i++) {
            crc ^= (arr[i] << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 21930) & 65535;
        }

        function packProgPatchHex(codeOrArr) {
          var w = typeof codeOrArr === "number" ? Math.trunc(codeOrArr) : encodeCustomProg16(codeOrArr);
          decodeCustomProg16(w);
          var p16 = (w - CX1_BASE) & 65535;
          var b0 = (p16 >>> 8) & 255, b1 = p16 & 255;
          var tag = crc16Cx1(b0, b1);
          var bytes = [b0, b1, (tag >>> 8) & 255, tag & 255];
          var out = "CX1";
          for (var i = 0; i < 4; i++) out += bytes[i].toString(16).toUpperCase().padStart(2, "0");
          return out;
        }

        function unpackAndHealProgPatchHex(hexStr) {
          var clean = String(hexStr || "").trim().replace(/^CX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) throw new Error("dqf.chord_progression: expected 8 hex digits after CX1.");
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
          function valid(b) {
            return crc16Cx1(b[0], b[1]) === ((b[2] << 8) | b[3]);
          }
          var healedBit = -1;
          if (!valid(buf)) {
            for (var bit = 0; bit < 32; bit++) {
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              if (valid(buf)) { healedBit = bit; break; }
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            }
            if (healedBit < 0) throw new Error("dqf.chord_progression: unrecoverable >1-bit CX1 fault.");
          }
          var wOk = CX1_BASE + (((buf[0] << 8) | buf[1]) & 65535);
          var idx4 = decodeCustomProg16(wOk);
          var cxSpec = { code: wOk, c0: idx4[0], c1: idx4[1], c2: idx4[2], c3: idx4[3], indices: idx4 };
          return { ok: true, valid: 1, healed: healedBit >= 0, code: wOk, indices: idx4, spec: cxSpec, decoded: cxSpec, healedBit: healedBit, flippedBit: healedBit, hex: packProgPatchHex(wOk) };
        }

        function findNearestRomanPaletteIdx(chordObj) {
          if (!chordObj) return 0;
          var targetC = mOps.centsTenthsFromRatio(chordObj.rootNum || 1, chordObj.rootDen || 1);
          var wantMin = Boolean(chordObj.minor);
          var wantDom7 = (chordObj.quality === "dom7");
          var bestIdx = 0, bestScore = 999999;
          for (var i = 0; i < ROMAN_PALETTE_16.length; i++) {
            var p = ROMAN_PALETTE_16[i];
            var pC = mOps.centsTenthsFromRatio(p.rootNum, p.rootDen);
            var rawD = Math.abs(pC - targetC);
            var circD = Math.min(rawD, 12000 - rawD);
            var penalty = (Boolean(p.minor) !== wantMin ? 140 : 0) + (Boolean(p.forceDom7) !== wantDom7 ? 60 : 0);
            if (circD + penalty < bestScore) {
              bestScore = circD + penalty;
              bestIdx = i;
            }
          }
          return bestIdx;
        }

        function compileCustomRomanProgression(codeOrIndices, optVoicingMode) {
          var vMode = Math.trunc(optVoicingMode || 0);
          var idxs = typeof codeOrIndices === "number" ? decodeCustomProg16(codeOrIndices) : decodeCustomProg16(encodeCustomProg16(codeOrIndices));
          var code16 = encodeCustomProg16(idxs);
          var chords = [];
          for (var i = 0; i < 4; i++) {
            var p = ROMAN_PALETTE_16[idxs[i]] || ROMAN_PALETTE_16[0];
            var cls = classifyChordIntervals(p.rootNum, p.rootDen, p.minor, Boolean(p.forceDom7), vMode);
            if (p.forceDom7 && vMode === 0) {
              cls = { quality: "dom7", suffix: "7", intervals: [[1, 1], [5, 4], [3, 2], [7, 4]] };
            }
            var roman = p.roman;
            if (vMode === 1) roman = p.roman.replace(/°|7/g, "") + "5";
            else if (vMode === 3) roman = p.roman.replace(/7$/g, "") + "7";
            else if (vMode === 4) roman = p.roman.replace(/7$/g, "") + "sus4";
            var qTag = cls.quality === "pow5" ? "5" : (cls.quality === "planed" ? "M*" : (cls.quality === "quartal" ? "Q4" : (cls.quality === "sus2" ? "sus2" : (cls.quality === "pedal" ? "drn" : (p.minor ? "m" : (cls.quality === "dom7" ? "7" : (cls.quality === "dim" ? "°" : "M")))))));
            chords.push({
              idx: i + 1,
              paletteIdx: p.idx,
              pair: [p.rootNum, p.minor ? -p.rootDen : p.rootDen],
              op: i === 3 ? 7 : (i & 3),
              roman: roman,
              quality: cls.quality,
              rootNum: p.rootNum,
              rootDen: p.rootDen,
              minor: (vMode === 1 || vMode === 2) ? false : p.minor,
              pulses: 4,
              intervals: cls.intervals,
              centsTenths: mOps.centsTenthsFromRatio(p.rootNum, p.rootDen),
              label: roman + " [" + p.rootNum + ":" + p.rootDen + qTag + "]"
            });
          }
          return {
            seed: [-27, -17],
            customCode16: code16,
            cx1Hex: packProgPatchHex(code16),
            l02Ops: [0, 2, 1, 7],
            crcV2: 1,
            dSnap: 2,
            lRad: 5,
            chords: chords,
            summary: chords.map(function (ch) { return ch.roman; }).join(" → ")
          };
        }

        function compileChordProgression(pairIn, optVoicingMode) {
          var vMode = Math.trunc(optVoicingMode || 0);
          var a = Math.trunc(pairIn && pairIn[0] !== undefined ? pairIn[0] : -3);
          var b = Math.trunc(pairIn && pairIn[1] !== undefined ? pairIn[1] : 10);
          if (a === 0 && b === 0) { a = -3; b = 10; }
          var allowSeptimalRoots = (vMode === 3 || (a === 4 && b === 7));
          var syr = mOps.encodeOrbit53(a, b);
          var rawStages = [];
          var seenIdxByKey = Object.create(null);

          for (var i = 0; i < syr.states.length; i++) {
            var st = syr.states[i];
            var pa = st.pair[0], pb = st.pair[1];
            if ((pa === 0 && pb === 0) || (Math.abs(pa) === 1 && pb === 0) || (pa === 0 && Math.abs(pb) === 1)) {
              continue;
            }
            var r = mOps.pairToRatioInfo(pa, pb);
            if (r.isRest) continue;
            var rNum = (r.num === 2 && r.den === 1) ? 1 : r.num;
            var rDen = (r.num === 2 && r.den === 1) ? 1 : r.den;
            var rootKeyChk = rNum + ":" + rDen;
            var isAllowedSept = allowSeptimalRoots && (rootKeyChk === "8:7" || rootKeyChk === "7:4" || rootKeyChk === "7:6");
            // Eliminate accidental 11-limit / 13-limit / off-grid quarter-tone L02 chord roots (11:8 = 551c, 13:8 = 841c, 12:7 = 933c)
            if (!ALLOWED_TONAL_ROOT_KEYS[rootKeyChk] && !isAllowedSept) {
              var snapC = r.centsTenths;
              var bestR = TONAL_5LIM_ROOTS_12[0];
              var bestDiff = 99999;
              for (var ci = 0; ci < TONAL_5LIM_ROOTS_12.length; ci++) {
                var candR = TONAL_5LIM_ROOTS_12[ci];
                var cCt = mOps.centsTenthsFromRatio(candR[0], candR[1]);
                var rawDf = Math.abs(cCt - snapC);
                var df = Math.min(rawDf, 12000 - rawDf);
                if (df < bestDiff) { bestDiff = df; bestR = candR; }
              }
              rNum = bestR[0];
              rDen = bestR[1];
            }
            var pw = mOps.gatePulseWeight(st.op, true);
            var key = rNum + ":" + rDen + (r.utonal ? "m" : "M");
            if (seenIdxByKey[key] !== undefined) {
              rawStages[seenIdxByKey[key]].pulses = Math.min(8, rawStages[seenIdxByKey[key]].pulses + 1);
            } else {
              seenIdxByKey[key] = rawStages.length;
              rawStages.push({
                pair: [pa, pb],
                op: st.op,
                rootNum: rNum,
                rootDen: rDen,
                minor: r.utonal,
                key: key,
                pulses: Math.max(4, pw * 2)
              });
            }
          }

          if (rawStages.length === 0) {
            rawStages.push({ pair: [1, 1], op: 1, rootNum: 1, rootDen: 1, minor: (a * b < 0), key: (a * b < 0) ? "1:1m" : "1:1M", pulses: 4 });
          }
          var lastSt = rawStages[rawStages.length - 1];
          if (lastSt.rootNum !== 1 || lastSt.rootDen !== 1) {
            var homeMinor = rawStages[0].minor;
            rawStages.push({
              pair: homeMinor ? [1, -1] : [1, 1],
              op: 7,
              rootNum: 1,
              rootDen: 1,
              minor: homeMinor,
              key: homeMinor ? "1:1m" : "1:1M",
              pulses: 4
            });
          }
          // Cap progression length to 6 distinct harmonic pillars so cycles stay cohesive & memorable
          if (rawStages.length > 6) {
            var head = rawStages.slice(0, 3);
            var tail = rawStages.slice(rawStages.length - 3);
            rawStages = head.concat(tail);
          }

          var chords = [];
          for (var c = 0; c < rawStages.length; c++) {
            var rs = rawStages[c];
            var nextIsTonic = (c + 1 < rawStages.length && rawStages[c + 1].rootNum === 1 && rawStages[c + 1].rootDen === 1);
            var cls = classifyChordIntervals(rs.rootNum, rs.rootDen, rs.minor, nextIsTonic, vMode);
            var lookupKey = (vMode === 2) ? (rs.rootNum + ":" + rs.rootDen + "M") : rs.key;
            var baseRoman = ROMAN_DEGREE_MAP[lookupKey] || ROMAN_DEGREE_MAP[rs.key] || (rs.rootNum + ":" + rs.rootDen + (rs.minor ? "m" : ""));
            var roman = baseRoman;
            if (vMode === 1) {
              roman = baseRoman.replace(/°|7/g, "") + "5";
            } else if (vMode === 3) {
              roman = baseRoman.replace(/7$/g, "") + "7";
            } else if (vMode === 4) {
              roman = baseRoman + "sus4";
            } else if (cls.quality === "dom7" && baseRoman === "V") {
              roman = "V7";
            }
            var qTag = cls.quality === "pow5" ? "5" : (cls.quality === "planed" ? "M*" : (cls.quality === "quartal" ? "Q4" : (cls.quality === "sus2" ? "sus2" : (cls.quality === "pedal" ? "drn" : (rs.minor ? "m" : (cls.quality === "dom7" ? "7" : (cls.quality === "dim" ? "°" : "M")))))));
            chords.push({
              idx: c + 1,
              pair: rs.pair,
              op: rs.op,
              roman: roman,
              quality: cls.quality,
              rootNum: rs.rootNum,
              rootDen: rs.rootDen,
              minor: (vMode === 1 || vMode === 2) ? false : rs.minor,
              pulses: rs.pulses,
              intervals: cls.intervals,
              centsTenths: mOps.centsTenthsFromRatio(rs.rootNum, rs.rootDen),
              label: roman + " [" + rs.rootNum + ":" + rs.rootDen + qTag + "]"
            });
          }

          var summary = chords.map(function (ch) { return ch.roman; }).join(" → ");
          return {
            seed: [a, b],
            l02Ops: syr.ops.slice(),
            crcV2: syr.crcV2,
            dSnap: syr.dSnap,
            lRad: syr.lRad,
            chords: chords,
            summary: summary
          };
        }

        function decodeChordProgression(progObj) {
          if (!progObj || !Array.isArray(progObj.l02Ops)) {
            throw new Error("dqf.chord_progression.decode requires compiled progression with l02Ops.");
          }
          var dec = l02Port.decode(progObj.l02Ops);
          return [toNum53(dec[0]), toNum53(dec[1])];
        }

        function renderChordProgressionInt24(progObj, opts) {
          var o = opts || {};
          var tonicHz = Math.trunc(o.tonicHz || 264);
          var bpm = Math.max(72, Math.trunc(o.bpm || 124));
          var gBps = Math.trunc(o.gainBps || 7800);
          var wMode = o.waveMode || "s20";
          var pulseMs = Math.max(95, Math.trunc(30000 / bpm));
          var pulseSamples = Math.trunc((SAMPLE_RATE * pulseMs) / 1000);

          var totalPulses = 0;
          for (var i = 0; i < progObj.chords.length; i++) totalPulses += progObj.chords[i].pulses;
          var tailSamples = Math.trunc((SAMPLE_RATE * 550) / 1000);
          var totalSamples = totalPulses * pulseSamples + tailSamples;
          var mixL = new Int32Array(totalSamples);
          var mixR = new Int32Array(totalSamples);

          function mixSeg(seg, startSample, gainPct) {
            var maxK = Math.min(seg.pcmL.length, totalSamples - startSample);
            for (var k = 0; k < maxK; k++) {
              mixL[startSample + k] += Math.trunc((seg.pcmL[k] * gainPct) / 100);
              mixR[startSample + k] += Math.trunc((seg.pcmR[k] * gainPct) / 100);
            }
          }

          var curP = 0;
          var prevV = null;
          for (var c = 0; c < progObj.chords.length; c++) {
            var ch = progObj.chords[c];
            var vl = buildVoiceLedChordTenths(ch, tonicHz, prevV);
            prevV = vl.voiceTenths;
            var startS = curP * pulseSamples;
            var durMs = ch.pulses * pulseMs + 220;

            // 1. Sub-bass root pedal
            var bassSeg = mOps.renderVoicesInt24([vl.bassTenths, vl.bassTenths * 2], durMs, "sine", 8200, 0);
            mixSeg(bassSeg, startS, 46);

            // 2. Warm voice-led block chord pad (uses 3-string Grand Piano or Rhodes when active)
            var isKeyProg = (wMode === "piano_grand" || wMode === "ep_rhodes");
            var padSeg = mOps.renderVoicesInt24(vl.voiceTenths, durMs, isKeyProg ? wMode : "sine", 8000, isKeyProg ? -1 : 0);
            mixSeg(padSeg, startS, isKeyProg ? 52 : 42);

            // 3. Gently staggered harp arpeggio across voice-led chord tones
            for (var v = 0; v < vl.voiceTenths.length; v++) {
              var arpOffset = startS + Math.trunc((v * pulseSamples) / 2);
              if (arpOffset < totalSamples) {
                var pan = (v & 1) === 0 ? -1 : 1;
                var arpSeg = mOps.renderVoicesInt24([vl.voiceTenths[v]], Math.max(320, durMs - v * 70), wMode, 8400, pan);
                mixSeg(arpSeg, arpOffset, 54);
              }
            }
            curP += ch.pulses;
          }

          var peak = dspOps.finalizeMasterBusInt24(mixL, mixR, gBps);
          return { pcmL: mixL, pcmR: mixR, peak: peak, totalPulses: totalPulses, pulseMs: pulseMs };
        }

        // Context-Aware Harmonic Color, Suspension & 1st-Inversion Slash-Bass Enricher (CLASS-23 difference-tone safe!)
        function enrichSectionChordStage(chIn, nxtIn, localBarIdx, secBars, secKind, isLoud, optVoicingMode, optSeedU32) {
          if (!chIn) return chIn;
          var vMode = Math.trunc(optVoicingMode || 0);
          var seed = optSeedU32 === undefined ? 0 : (Math.trunc(optSeedU32) >>> 0);
          if (seed === 0) return chIn;
          var sec = String(secKind || "verse1");
          var rNum = chIn.rootNum || 1;
          var rDen = chIn.rootDen || 1;
          var isMin = Boolean(chIn.minor);
          var baseIvs = Array.isArray(chIn.intervals) ? chIn.intervals.slice() : [[1, 1], isMin ? [6, 5] : [5, 4], [3, 2]];
          var mix = ((seed ^ ((localBarIdx + 1) * 2654435761)) >>> 0);
          var newIvs = baseIvs;
          var colorSuffix = "";
          var bassNum = rNum;
          var bassDen = rDen;
          var slashTag = "";

          // 1. First-Inversion Slash-Bass Walkdowns (bass sits on exact 3rd of active triad so 0 dissonance with chord!)
          if (nxtIn && (nxtIn.rootNum !== rNum || nxtIn.rootDen !== rDen) && sec !== "outro") {
            // V (3:2) -> vi (5:3) or i (1:1): V/7 puts leading-tone 15:8 in the bass!
            if (!isMin && rNum === 3 && rDen === 2 && ((nxtIn.rootNum === 5 && nxtIn.rootDen === 3) || (nxtIn.rootNum === 1 && nxtIn.rootDen === 1)) && (mix & 1) === 0) {
              bassNum = 15; bassDen = 8; slashTag = "/7";
            } else if (!isMin && rNum === 1 && rDen === 1 && ((nxtIn.rootNum === 9 && nxtIn.rootDen === 8) || (nxtIn.rootNum === 4 && nxtIn.rootDen === 3)) && ((mix >>> 1) & 1) === 1) {
              // I (1:1) -> ii (9:8) or IV (4:3): I/3 puts 5:4 in the bass!
              bassNum = 5; bassDen = 4; slashTag = "/3";
            } else if (!isMin && rNum === 4 && rDen === 3 && nxtIn.rootNum === 3 && nxtIn.rootDen === 2 && ((mix >>> 2) & 1) === 1) {
              // IV (4:3) -> V (3:2): IV/6 puts 5:3 in the bass!
              bassNum = 5; bassDen = 3; slashTag = "/6";
            }
          }

          // 2. Rich Color & Suspension Voicings (Clean/Acoustic/Organ/Cello/Piano voices get 4-note add9/sus2/sus4/m7/6 voicings!)
          if (vMode !== 3 && chIn.quality !== "dim" && chIn.quality !== "dom7") {
            var flavor = (mix >>> 4) & 3;
            if (!isLoud && (sec === "intro" || sec === "verse1" || sec === "verse2" || sec === "breakdown" || sec === "outro")) {
              if (isMin) {
                if (flavor === 0 || sec === "bridge") {
                  // Soulful Dorian/Aeolian m7 (1 - b3 - 5 - b7)
                  newIvs = [[1, 1], [6, 5], [3, 2], [9, 5]];
                  colorSuffix = "7";
                } else if (flavor === 1) {
                  // Brooding 90s Grunge/Unplugged minor add9 (9:4 sits an octave+2nd up: 15:8 vs 6:5, zero semitone cluster!)
                  newIvs = [[1, 1], [6, 5], [3, 2], [9, 4]];
                  colorSuffix = "(add9)";
                }
              } else {
                if ((rNum === 8 && rDen === 5) || (rNum === 4 && rDen === 3)) {
                  // Lush bVIadd9 / IVadd9 or maj6
                  newIvs = flavor === 2 ? [[1, 1], [5, 4], [3, 2], [5, 3]] : [[1, 1], [5, 4], [3, 2], [9, 4]];
                  colorSuffix = flavor === 2 ? "6" : "add9";
                } else if (flavor === 0 && slashTag === "") {
                  // Open shimmering sus2 (1 - 2 - 5 - 8)
                  newIvs = [[1, 1], [9, 8], [3, 2], [2, 1]];
                  colorSuffix = "sus2";
                } else if (flavor === 1 && localBarIdx === secBars - 1 && rNum === 3 && rDen === 2 && slashTag === "") {
                  // Turnaround Vsus4 tension
                  newIvs = [[1, 1], [4, 3], [3, 2], [16, 9]];
                  colorSuffix = "7sus4";
                }
              }
            } else if (sec === "prechorus" || sec === "bridge" || sec === "chorus2" || sec === "chorus3" || sec === "climax") {
              if (!isMin && ((rNum === 8 && rDen === 5) || (rNum === 4 && rDen === 3) || (rNum === 16 && rDen === 9))) {
                newIvs = [[1, 1], [5, 4], [3, 2], [9, 4]];
                colorSuffix = "add9";
              } else if (isMin && (sec === "bridge" || flavor === 0)) {
                newIvs = [[1, 1], [6, 5], [3, 2], [9, 5]];
                colorSuffix = "7";
              }
            }
          }

          if (newIvs === baseIvs && slashTag === "") return chIn;
          var outCh = {};
          var cKeys = Object.keys(chIn);
          for (var k = 0; k < cKeys.length; k++) outCh[cKeys[k]] = chIn[cKeys[k]];
          outCh.intervals = newIvs;
          outCh.bassRootNum = bassNum;
          outCh.bassRootDen = bassDen;
          var baseRom = String(chIn.roman || "i").replace(/5$/, "");
          outCh.roman = baseRom + colorSuffix + slashTag;
          outCh.label = outCh.roman + " [" + rNum + ":" + rDen + "]";
          return outCh;
        }

        var progOps = {
          PROGRESSION_LIBRARY_8: PROGRESSION_LIBRARY_8,
          ROMAN_PALETTE_16: ROMAN_PALETTE_16,
          getProgressionPresetById: getProgressionPresetById,
          encodeCustomProg16: encodeCustomProg16,
          decodeCustomProg16: decodeCustomProg16,
          fromPayload16: fromCxPayload16,
          packPatchHex: packProgPatchHex,
          unpackAndHealPatchHex: unpackAndHealProgPatchHex,
          packProgPatchHex: packProgPatchHex,
          unpackAndHealProgPatchHex: unpackAndHealProgPatchHex,
          findNearestRomanPaletteIdx: findNearestRomanPaletteIdx,
          compileCustomRomanProgression: compileCustomRomanProgression,
          compileChordProgression: compileChordProgression,
          enrichSectionChordStage: enrichSectionChordStage,
          decodeChordProgression: decodeChordProgression,
          buildVoiceLedChordTenths: buildVoiceLedChordTenths,
          voiceLeadSequence: voiceLeadSequence,
          renderChordProgressionInt24: renderChordProgressionInt24
        };

        return {
          encode: function (pairOrCxSpec) {
            if (typeof pairOrCxSpec === "number") return encodeCustomProg16(pairOrCxSpec);
            if (Array.isArray(pairOrCxSpec)) {
              return pairOrCxSpec.length === 4 ? encodeCustomProg16(pairOrCxSpec) : compileChordProgression(pairOrCxSpec);
            }
            if (pairOrCxSpec && typeof pairOrCxSpec === "object" && (pairOrCxSpec.c0 !== undefined || Array.isArray(pairOrCxSpec.indices))) {
              return encodeCustomProg16(pairOrCxSpec);
            }
            return compileChordProgression(pairOrCxSpec);
          },
          decode: function (progOrCx) {
            if (typeof progOrCx === "number") {
              var idxN = decodeCustomProg16(progOrCx);
              return { code: Math.trunc(progOrCx), c0: idxN[0], c1: idxN[1], c2: idxN[2], c3: idxN[3], indices: idxN };
            }
            if (typeof progOrCx === "string" && /^CX1[0-9A-Fa-f]{8}$/i.test(progOrCx.trim())) {
              return unpackAndHealProgPatchHex(progOrCx).spec;
            }
            return decodeChordProgression(progOrCx);
          },
          ops: progOps,
          verify: function () {
            var p1 = compileChordProgression([-3, 10]);
            var back1 = decodeChordProgression(p1);
            if (back1[0] !== -3 || back1[1] !== 10 || p1.chords.length < 3) return false;
            if (p1.chords[0].roman !== "vi" || p1.chords[1].roman !== "IV" || p1.chords[2].roman !== "V7") return false;
            var p2 = compileChordProgression([17, 12]);
            var back2 = decodeChordProgression(p2);
            if (back2[0] !== 17 || back2[1] !== 12 || p2.chords[p2.chords.length - 1].roman !== "I") return false;
            // Verify CX1 16-bit Roman progression bijection & 32/32 1-bit Chiral16/CRC16 self-heal
            var cxCode = encodeCustomProg16([13, 5, 9, 0]);
            var cxDec = decodeCustomProg16(cxCode);
            if (cxDec[0] !== 13 || cxDec[1] !== 5 || cxDec[2] !== 9 || cxDec[3] !== 0) return false;
            var cxHex = packProgPatchHex(cxCode);
            var cxRaw = new Uint8Array(4);
            for (var cbi = 0; cbi < 4; cbi++) cxRaw[cbi] = parseInt(cxHex.slice(3 + cbi * 2, 5 + cbi * 2), 16);
            for (var cbit = 0; cbit < 32; cbit++) {
              var cmut = new Uint8Array(cxRaw);
              cmut[cbit >>> 3] ^= (1 << (7 - (cbit & 7)));
              var ccor = "CX1";
              for (var chx = 0; chx < 4; chx++) ccor += cmut[chx].toString(16).toUpperCase().padStart(2, "0");
              var cheal = unpackAndHealProgPatchHex(ccor);
              if (cheal.healedBit !== cbit || cheal.code !== cxCode) return false;
            }
            var cxProg = compileCustomRomanProgression(cxCode, 0);
            if (cxProg.chords.length !== 4 || cxProg.chords[0].roman !== "bVI" || cxProg.chords[3].roman !== "i") return false;
            var vl = buildVoiceLedChordTenths(p1.chords[0], 264);
            var seq = voiceLeadSequence(p1.chords, 264);
            return vl.voiceTenths.length >= 3 && vl.voiceTenths[0] >= 2640 && vl.voiceTenths[2] < 5280 && seq.length === p1.chords.length;
          }
        };
      }
    }, install_music_lattice);

    // ---- 3. Brick Registration: dqf.orbital_song (3-Tier Recursive Song ⊃ Progression ⊃ Transposed Phrase Studio) ----
    var SONG_LIBRARY_6 = [
      {
        id: "pell_aksak",
        num: "01",
        title: "01 • Pell Aksak Anthem",
        bpm: 138,
        progSeed: [-3, 10],
        progLabel: "vi → IV → V → i",
        clavePreset: "iter2",
        stride: 3,
        terminal: "T1",
        desc: "Aeolian (-3,10) [vi→IV→V→i] × Motif (7,5) transposed across chords over E(5,7) Aksak",
        seeds: [[7, 5], [17, 12], [24, 17], [15, 7], [3, 2]]
      },
      {
        id: "galois_mirror",
        num: "02",
        title: "02 • Galois Chiral Mirror",
        bpm: 120,
        progSeed: [-10, -3],
        progLabel: "VI → bIII → iv → I",
        clavePreset: "iter3",
        stride: 2,
        terminal: "T3",
        desc: "Modal Plagal (-10,-3) [VI→bIII→iv→I] × Galois Otonal/Utonal motif call & response",
        seeds: [[5, 4], [5, -4], [15, 8], [15, -8], [9, 8], [3, -1]]
      },
      {
        id: "keystone_cathedral",
        num: "03",
        title: "03 • Keystone Cathedral Suite",
        bpm: 112,
        progSeed: [17, 12],
        progLabel: "#IV° → IV → V7 → I",
        clavePreset: "win32",
        stride: 5,
        terminal: "T1",
        desc: "Classical Pell (17,12) [#IV°→IV→V7→I] × Split-Prime Keystone arpeggios & voice-led pads",
        seeds: [[3, 1], [5, 2], [7, 3], [7, 2], [11, 5], [9, 2]]
      },
      {
        id: "bdna_cascade",
        num: "04",
        title: "04 • Mixolydian Helix Drive",
        bpm: 148,
        progSeed: [9, -2],
        progLabel: "bVII → IV → V → i",
        clavePreset: "s30",
        stride: 3,
        terminal: "T1",
        desc: "Mixolydian (9,-2) [bVII→IV→V→i] × B-DNA (34,24) P0 octave-mirror lead over S30 [29]",
        seeds: [[34, 24], [48, 34], [16, 9], [31, 15], [12, 8]]
      },
      {
        id: "fermat_suspense",
        num: "05",
        title: "05 • Soul Turnaround & Comma",
        bpm: 110,
        progSeed: [-4, 9],
        progLabel: "ii → bVII → IV → V → i",
        clavePreset: "iter2",
        stride: 5,
        terminal: "T2",
        desc: "Turnaround (-4,9) [ii→bVII→IV→V→i] × Fermat S08 (17,4) N=+257 melodic hooks",
        seeds: [[17, 4], [81, 64], [24, -17], [9, 8], [24, 17]]
      },
      {
        id: "mersenne_finale",
        num: "06",
        title: "06 • Septimal Blues Finale",
        bpm: 156,
        progSeed: [4, 7],
        progLabel: "II7 → bVII7 → v → I",
        clavePreset: "iter3",
        stride: 3,
        terminal: "T0",
        desc: "7-Limit Barbershop (4,7) [II7→bVII7→v→I] × S09 superhighway (15,7)→(7,3) sprint",
        seeds: [[31, 15], [15, 7], [-7, 5], [7, 3], [4, 3]]
      },
      {
        id: "grunge_seattle_anthem",
        num: "07",
        title: "07 • Seattle Quiet/Loud Planing",
        bpm: 118,
        genreId: "grunge_seattle",
        progSeed: [-27, -17],
        progLabel: "bVI → bIII → IV → I",
        clavePreset: "win32",
        stride: 2,
        terminal: "T3",
        desc: "Drop-D Fermat-257 Chorused Verse → >4142 bps Big-Muff Fuzz Power Chorus + 3+1 Tick-3 Fills",
        seeds: [[7, 5], [17, 12], [6, -5], [3, -2], [9, -8]]
      },
      {
        id: "grunge_sludge_grind",
        num: "08",
        title: "08 • Dirt Phrygian Half-Step",
        bpm: 98,
        genreId: "grunge_sludge",
        progSeed: [-47, -22],
        progLabel: "bII5 → V5 → IV5 → i5",
        clavePreset: "iter2",
        stride: 3,
        terminal: "T3",
        desc: "Drop-D Phrygian b2 (16:15) + Tritone (17:12) palm-mute stomp & dual-voice 4th chorus harmony",
        seeds: [[16, 15], [17, 12], [6, -5], [7, 5], [4, 3]]
      },
      {
        id: "chip_starlight",
        num: "09",
        title: "09 • 8-Bit Starlight Boss Run",
        bpm: 150,
        genreId: "chip_arcade",
        progSeed: [-3, 10],
        progLabel: "vi → IV → V7 → i",
        clavePreset: "win32",
        stride: 2,
        terminal: "T1",
        desc: "25%-duty pulse25 hero hook with Gate-2 *(2,0) octave arpeggios & xorshift32 noise drums",
        seeds: [[7, 5], [5, -3], [3, 2], [9, -8], [4, 3]]
      },
      {
        id: "synth_midnight_run",
        num: "10",
        title: "10 • Outrun Midnight Drive",
        bpm: 122,
        genreId: "synth_outrun",
        progSeed: [-50, -28],
        progLabel: "bVII → ii → bVI → i",
        clavePreset: "win32",
        stride: 2,
        terminal: "T2",
        desc: "Fermat-257 stereo detuned saw lead over pumping 1:1→2:1 octave bass & four-on-the-floor snare",
        seeds: [[16, 9], [8, 5], [6, 5], [3, 2], [4, 3]]
      },
      {
        id: "pumpkins_siamese_wall",
        num: "11",
        title: "11 • Siamese Dream Octave Wall",
        bpm: 128,
        genreId: "pumpkins_dream",
        progSeed: [-56, -50],
        progLabel: "II → bVII → bVI → i",
        clavePreset: "win32",
        stride: 2,
        terminal: "T1",
        desc: "Eb3 Fermat-513 double-tracked stereo Big-Muff wall, sus2/#11 chords & 1:2 sliding octave hooks",
        seeds: [[9, 8], [17, 12], [3, 2], [7, 5], [4, 3]]
      },
      {
        id: "apc_mer_duplex",
        num: "12",
        title: "12 • Mer de Noms 12/8 Duplex",
        bpm: 136,
        genreId: "apc_duplex12",
        progSeed: [-45, -25],
        progLabel: "bVII → bVI → III → i",
        clavePreset: "iter3",
        stride: 3,
        terminal: "T2",
        desc: "C#3 12/8 compound meter: strandL 3:2 ping-pong delay arpeggios over strandR baritone fuzz",
        seeds: [[9, 8], [6, 5], [16, 15], [3, 2], [8, 5]]
      },
      {
        id: "staind_pedal_ballad",
        num: "13",
        title: "13 • Baritone Pedal Unplugged",
        bpm: 104,
        genreId: "staind_baritone",
        progSeed: [-71, -15],
        progLabel: "bIII → iv → II → bVII → i",
        clavePreset: "win32",
        stride: 2,
        terminal: "T3",
        desc: "A2 baritone w/ locked (1,1)+(3,2) open-string pedal drones -> heavy arena chorus crash",
        seeds: [[16, 15], [6, -5], [9, 8], [3, 2], [4, 3]]
      },
      {
        id: "piano_chebyshev_ballad",
        num: "14",
        title: "14 • Grand Piano & Chebyshev Lead",
        bpm: 116,
        genreId: "alt_indie90s",
        rigMode: "piano_lead",
        distPreset: "chebyshev_sing",
        fxPreset: "studio_pocket",
        progSeed: [-10, -3],
        progLabel: "VI → bIII → iv → I",
        clavePreset: "win32",
        stride: 2,
        terminal: "T1",
        desc: "3-string JI Grand Piano comping + right-hand octave verses -> 2x L01 Chebyshev T2+T3 singing chorus lead",
        seeds: [[9, 8], [5, 4], [3, 2], [15, 8], [4, 3]]
      },
      {
        id: "rhodes_pell_blues",
        num: "15",
        title: "15 • Chicago Tube Blues & Picked SVT",
        bpm: 112,
        genreId: "chicago_blues",
        rigMode: "genre_native",
        distPreset: "silver_tube",
        fxPreset: "studio_pocket",
        progSeed: [4, 7],
        progLabel: "II7 → bVII7 → v → I",
        clavePreset: "iter3",
        stride: 3,
        terminal: "T2",
        desc: "Warm Class-A EL34 blues guitar comping + picked SVT bass -> dynamic neck-pickup tube solo",
        seeds: [[7, 6], [5, 4], [3, 2], [7, 4], [4, 3]]
      },
      {
        id: "silver_chorus_echo",
        num: "16",
        title: "16 • Tri-Chorus & 17:12 Silver Echo",
        bpm: 120,
        genreId: "modal_funk_jazz",
        rigMode: "rhodes_lead",
        distPreset: "chebyshev_sing",
        fxPreset: "silver_solo",
        progSeed: [-4, 9],
        progLabel: "ii → bVII → IV → V7 → i",
        clavePreset: "iter3",
        stride: 3,
        terminal: "T1",
        desc: "90-deg Quadrature Dimension Chorus keys + 17:12 Silver-Ratio ducked delay lead into 256-sample punch limiter",
        seeds: [[9, 8], [5, 4], [3, 2], [16, 9], [4, 3]]
      },
      {
        id: "dqf_silver_pell_odyssey",
        num: "17",
        title: "17 • DQF Silver-Pell Quadrature Odyssey",
        bpm: 122,
        genreId: "dqf_silver_pell",
        rigMode: "genre_native",
        distPreset: "chebyshev_sing",
        fxPreset: "silver_solo",
        progSeed: [-27, -17],
        progLabel: "i → bVI → IV → bVII (Silver 17:12)",
        clavePreset: "iter3",
        stride: 3,
        terminal: "T1",
        desc: "Original DQF signature style: Sitka Dreadnought + Chamber Cello verse, Word_239 E(5,17) pocket, JI 5:4/6:5 HX1 twin-lead & 128-tap V30 chorus wall",
        seeds: [[17, 12], [9, 8], [6, 5], [3, 2], [24, 17]]
      }
    ];

    function getSongMetaById(id) {
      for (var i = 0; i < SONG_LIBRARY_6.length; i++) {
        if (SONG_LIBRARY_6[i].id === id) return SONG_LIBRARY_6[i];
      }
      return SONG_LIBRARY_6[0];
    }

    // ---- 2B. Brick Registration: dqf.song_producer (12-Bit PX1 Staged Track Gravity, Psi_d Reverse Stitch & S20 4142 bps QA) ----
    var PRODUCER_PRESETS_6 = [
      {
        id: "full_band_producer",
        title: "3-Pass Full Band Producer + Dynamic Fill Arc + 4142 bps QA",
        spec: { passCount: 2, drumBassGravity: 0, rhythmGravity: 0, leadGravityRole: 0, fillStitchMode: 0, qaStrictness: 1 }
      },
      {
        id: "call_response_air",
        title: "Deep Lead <-> Keys Call & Response + 3600 bps Open Air",
        spec: { passCount: 3, drumBassGravity: 0, rhythmGravity: 0, leadGravityRole: 1, fillStitchMode: 0, qaStrictness: 2 }
      },
      {
        id: "tight_riff_machine",
        title: "Drum+Bass+Guitar Unison Riff Lock + Arena 3:2 / Accel Fills",
        spec: { passCount: 2, drumBassGravity: 0, rhythmGravity: 1, leadGravityRole: 2, fillStitchMode: 3, qaStrictness: 1 }
      },
      {
        id: "psi_reverse_cinematic",
        title: "Psi_d StepRev Walking Bass + Open Wall + Reverse Swells",
        spec: { passCount: 2, drumBassGravity: 3, rhythmGravity: 2, leadGravityRole: 1, fillStitchMode: 2, qaStrictness: 2 }
      },
      {
        id: "funk_push_pocket",
        title: "Syncopated Funk Bass Push + Off-Beat Upstrokes + Call/Resp",
        spec: { passCount: 3, drumBassGravity: 1, rhythmGravity: 3, leadGravityRole: 0, fillStitchMode: 0, qaStrictness: 1 }
      },
      {
        id: "raw_1pass_bypass",
        title: "1-Pass Raw Streaming Draft (A/B Bypass Producer & QA)",
        spec: { passCount: 0, drumBassGravity: 0, rhythmGravity: 0, leadGravityRole: 0, fillStitchMode: 1, qaStrictness: 0 }
      }
    ];

    var songProducerBrick = DQF.defineBrick({
      id: "dqf.song_producer",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.s20_damper", "dqf.music_lattice", "dqf.gravity_cartridge", "dqf.genre_cartridge"],
      legacyAlias: "songProducer",
      doc: {
        summary: "Bijective 12-bit (16384..20479) Staged Multi-Track Song Producer (Drum+Bass -> Rhythm -> Lead), L02 stepRev (Psi_d) Backward Destination Stitch & Pre-Release S20 4142 bps / CLASS-12 QA Auto-Fixer with 32-bit 1-bit self-healing PX1 hex codes.",
        in: "{ passCount, drumBassGravity, rhythmGravity, leadGravityRole, fillStitchMode, qaStrictness }",
        out: "12-bit domain-tagged integer descriptor (16384..20479) + PX1 Chiral16/CRC16 patch hex + produced multi-track SongPlan with QA receipt",
        patch: {
          prefix: "PX1",
          base: 16384,
          span: 4096,
          fields: [
            ["passCount", 2],
            ["drumBassGravity", 2],
            ["rhythmGravity", 2],
            ["leadGravityRole", 2],
            ["fillStitchMode", 2],
            ["qaStrictness", 2]
          ]
        },
        guards: [
          "Preserve exact L01 section pulse sums (sum(mvtBoundaries) === targetPulses) and zero [A-Za-z] letters in ZLQ-12 packets across all 4096 PX1 states.",
          "Enforce S20 4142 bps rhythmic density ceiling and CLASS-12 zero-detune consonance before release when passCount >= 2."
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        controls: [
          { key: "passCount", label: "Producer Passes", bits: 2, min: 0, max: 3, def: 2 },
          { key: "drumBassGravity", label: "Drum+Bass Lock", bits: 2, min: 0, max: 3, def: 0 },
          { key: "rhythmGravity", label: "Rhythm Pocket", bits: 2, min: 0, max: 3, def: 0 },
          { key: "leadGravityRole", label: "Lead Role", bits: 2, min: 0, max: 3, def: 0 },
          { key: "fillStitchMode", label: "Psi_d Stitch", bits: 2, min: 0, max: 3, def: 0 },
          { key: "qaStrictness", label: "S20 QA Guard", bits: 2, min: 0, max: 3, def: 1 }
        ]
      },
      datum: function () {
        return { passCount: 2, drumBassGravity: 0, rhythmGravity: 0, leadGravityRole: 0, fillStitchMode: 0, qaStrictness: 1 };
      },
      create: function (ports) {
        var l02Ops = ports["dqf.l02_tape"].ops;
        var mOps = ports["dqf.music_lattice"].ops;
        var genreOps = ports["dqf.genre_cartridge"].ops;

        function encodeProducer12(specIn) {
          if (typeof specIn === "number" && specIn >= 16384 && specIn < 20480) {
            return cleanZero(Math.trunc(specIn));
          }
          var s = specIn || {};
          var pc = Math.max(0, Math.min(3, Math.trunc(s.passCount === undefined ? 2 : s.passCount)));
          var db = Math.max(0, Math.min(3, Math.trunc(s.drumBassGravity || 0)));
          var rg = Math.max(0, Math.min(3, Math.trunc(s.rhythmGravity || 0)));
          var lg = Math.max(0, Math.min(3, Math.trunc(s.leadGravityRole || 0)));
          var fs = Math.max(0, Math.min(3, Math.trunc(s.fillStitchMode || 0)));
          var qa = Math.max(0, Math.min(3, Math.trunc(s.qaStrictness === undefined ? 1 : s.qaStrictness)));
          return cleanZero(16384 | pc | (db << 2) | (rg << 4) | (lg << 6) | (fs << 8) | (qa << 10));
        }

        function decodeProducer12(codeIn) {
          var w = Math.trunc(codeIn || 0);
          if (w < 16384 || w >= 20480) {
            throw new RangeError("dqf.song_producer.decode: expected 16384..20479, got " + codeIn);
          }
          var v = w & 4095;
          return {
            code: w,
            passCount: v & 3,
            drumBassGravity: (v >>> 2) & 3,
            rhythmGravity: (v >>> 4) & 3,
            leadGravityRole: (v >>> 6) & 3,
            fillStitchMode: (v >>> 8) & 3,
            qaStrictness: (v >>> 10) & 3
          };
        }

        function crc16Px(code16) {
          var crc = 65535;
          var arr = [(code16 >>> 8) & 255, code16 & 255];
          for (var i = 0; i < 2; i++) {
            crc ^= (arr[i] << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 27961) & 65535;
        }

        function packPatchHex(codeOrSpec) {
          var c = encodeProducer12(codeOrSpec);
          var tag = crc16Px(c);
          var raw = [(c >>> 8) & 255, c & 255, (tag >>> 8) & 255, tag & 255];
          var out = "PX1";
          for (var i = 0; i < 4; i++) out += raw[i].toString(16).toUpperCase().padStart(2, "0");
          return out;
        }

        function unpackAndHealPatchHex(hexIn) {
          var s = String(hexIn || "").trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
          if (s.slice(0, 3) === "PX1") s = s.slice(3);
          if (s.length !== 8 || /[^0-9A-F]/.test(s)) {
            throw new Error("Invalid PX1 producer patch hex (expected PX1 + 8 hex digits).");
          }
          var bytes = new Uint8Array(4);
          for (var i = 0; i < 4; i++) bytes[i] = parseInt(s.slice(i * 2, i * 2 + 2), 16);
          var c0 = ((bytes[0] << 8) | bytes[1]) & 65535;
          var t0 = ((bytes[2] << 8) | bytes[3]) & 65535;
          if (c0 >= 16384 && c0 < 20480 && crc16Px(c0) === t0) {
            var decP0 = decodeProducer12(c0);
            return { ok: true, valid: 1, healed: false, code: c0, spec: decP0, decoded: decP0, healedBit: -1, flippedBit: -1, hex: packPatchHex(c0) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(bytes);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var cm = ((mut[0] << 8) | mut[1]) & 65535;
            var tm = ((mut[2] << 8) | mut[3]) & 65535;
            if (cm >= 16384 && cm < 20480 && crc16Px(cm) === tm) {
              var decPm = decodeProducer12(cm);
              return { ok: true, valid: 1, healed: true, code: cm, spec: decPm, decoded: decPm, healedBit: bit, flippedBit: bit, hex: packPatchHex(cm) };
            }
          }
          throw new Error("Unrecoverable multi-bit corruption in PX1 producer patch.");
        }

        function getPresetById(id) {
          for (var i = 0; i < PRODUCER_PRESETS_6.length; i++) {
            if (PRODUCER_PRESETS_6[i].id === id) return PRODUCER_PRESETS_6[i];
          }
          return PRODUCER_PRESETS_6[0];
        }

        function circDist12000(a, b) {
          var d = Math.abs(a - b);
          return d < (12000 - d) ? d : (12000 - d);
        }

        function toNumPlain(v) {
          return typeof v === "number" ? Math.trunc(v) : (parseInt(String(v), 10) || 0);
        }

        function chordHasRubWithRatio(chStage, ratioPair) {
          var ch = chStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
          var ivs = (Array.isArray(ch.intervals) && ch.intervals.length > 0)
            ? ch.intervals
            : [[1, 1], ch.minor ? [6, 5] : [5, 4], [3, 2]];
          var foldN = mOps.foldOctaveRatio(ratioPair[0], ratioPair[1]);
          var nc = mOps.centsTenthsFromRatio(foldN[0], foldN[1]);
          for (var i = 0; i < ivs.length; i++) {
            var cf = mOps.foldOctaveRatio((ch.rootNum || 1) * ivs[i][0], (ch.rootDen || 1) * ivs[i][1]);
            var cc = mOps.centsTenthsFromRatio(cf[0], cf[1]);
            var cd = circDist12000(nc, cc);
            var above = (nc - cc + 12000) % 12000;
            if ((cd >= 160 && cd <= 890) || (above >= 450 && above <= 1380)) return true;
          }
          return false;
        }

        function measureBarLoadBps(ph, barNotes, mainPad) {
          var bLen = Math.max(4, Math.trunc(ph.pulses || 8));
          var activeMask = (ph.stemMask4 === undefined) ? 15 : (ph.stemMask4 & 15);
          var leadHits = 0;
          var shortLeadHits = 0;
          for (var i = 0; i < barNotes.length; i++) {
            leadHits++;
            if ((barNotes[i].durPulses || 1) === 1) shortLeadHits++;
          }
          var rhyHits = 0;
          var accM = mainPad ? Math.trunc(mainPad.l02AccentMask || 0) : 0;
          var chgM = mainPad ? Math.trunc(mainPad.l02ChugMask || 0) : 0;
          if ((activeMask & 2) !== 0) {
            if (mainPad && mainPad.rhythmCompRole === "open_wall") {
              rhyHits = 2;
            } else if (accM > 0 || chgM > 0) {
              var unionM = accM | chgM;
              for (var b = 0; b < bLen; b++) if (((unionM >>> b) & 1) === 1) rhyHits++;
            } else {
              rhyHits = ph.loud ? Math.max(2, Math.trunc(bLen / 2)) : Math.max(2, Math.trunc(bLen / 3));
            }
          }
          var bassHits = ((activeMask & 4) !== 0)
            ? ((accM > 0) ? Math.max(2, rhyHits) : Math.max(2, Math.trunc((bLen * 2) / 3)))
            : 0;
          var drumHits = ((activeMask & 8) !== 0) ? Math.max(2, Math.trunc((bLen * 3) / 4)) : 0;
          // Weight rapid 1-pulse chatter higher than sustained 2..3-pulse notes so true mix mud triggers > 4142 bps
          var rawUnits = shortLeadHits * 2 + (leadHits - shortLeadHits) + rhyHits + Math.trunc(bassHits / 2) + Math.trunc(drumHits / 2);
          return cleanZero(Math.min(10000, Math.trunc((rawUnits * 10000) / (bLen * 4))));
        }

        // Executes the 3-Pass Staged Song Producer (Drum+Bass -> Rhythm -> Lead -> Psi_d Reverse Stitch -> S20 4142 bps Release QA)
        function produceSongPlan(planObj, producerCodeIn, optGenreCode29) {
          if (!planObj || !Array.isArray(planObj.phrases) || !Array.isArray(planObj.events)) return planObj;
          var pCode = encodeProducer12(producerCodeIn === undefined ? 16898 : producerCodeIn);
          var cfg = decodeProducer12(pCode);
          var phrases = planObj.phrases;
          var events = planObj.events;
          var gCode29 = Math.trunc(optGenreCode29 !== undefined ? optGenreCode29 : (planObj.genreCode29 || 0));
          var gCfg = gCode29 > 0 ? genreOps.decodeCartridge29(gCode29) : null;
          var degs = gCfg ? genreOps.extractScaleDegrees(gCfg.scaleMask18) : [{ ratio: [1, 1], centsTenths: 0 }, { ratio: [9, 8], centsTenths: 2039 }, { ratio: [5, 4], centsTenths: 3863 }, { ratio: [3, 2], centsTenths: 7020 }];
          var nDeg = Math.max(1, degs.length);

          var notesByPh = [];
          var padsByPh = [];
          for (var pInit = 0; pInit < phrases.length; pInit++) {
            notesByPh.push([]);
            padsByPh.push([]);
          }
          for (var eIdx = 0; eIdx < events.length; eIdx++) {
            var ev0 = events[eIdx];
            var pIdx0 = Math.trunc(ev0.phraseIdx || 0);
            if (pIdx0 >= 0 && pIdx0 < phrases.length) {
              if (ev0.kind === "riff_note") notesByPh[pIdx0].push(ev0);
              else if (ev0.kind === "chord_pad") padsByPh[pIdx0].push(ev0);
            }
          }

          if (cfg.passCount === 0 || !planObj.useCyclicRiff) {
            var rawMaxLoad = 0;
            for (var rp = 0; rp < phrases.length; rp++) {
              var ld0 = measureBarLoadBps(phrases[rp], notesByPh[rp], padsByPh[rp][0] || null);
              if (ld0 > rawMaxLoad) rawMaxLoad = ld0;
            }
            planObj.producerCode12 = pCode;
            planObj.producerQa = {
              producerCode12: pCode,
              passes: 1,
              reverseAnchors: 0,
              pocketLocks: 0,
              fillUpgrades: 0,
              callResponseRests: 0,
              mudThinned: 0,
              registerLifts: 0,
              cliffSmoothed: 0,
              clashRepairs: 0,
              peakLoadBps: rawMaxLoad,
              totalFixes: 0,
              summary: "1-Pass Raw Draft • Peak " + rawMaxLoad + " bps (QA Bypass)"
            };
            return planObj;
          }

          var reverseAnchors = 0;
          var pocketLocks = 0;
          var fillUpgrades = 0;
          var callResponseRests = 0;
          var mudThinned = 0;
          var registerLifts = 0;
          var cliffSmoothed = 0;
          var clashRepairs = 0;
          var removedEvents = 0;

          // ==== PASS 1: STAGED TRACK FOUNDATION (Stage 1 Drum+Bass -> Stage 2 Rhythm -> Stage 3 Lead Conversation) ====
          for (var p1 = 0; p1 < phrases.length; p1++) {
            var ph1 = phrases[p1];
            var bLen1 = Math.max(4, Math.trunc(ph1.pulses || 8));
            var mainPad1 = padsByPh[p1][0] || null;
            var notes1 = notesByPh[p1];
            var fullMask1 = (1 << bLen1) - 1;
            var midSlot1 = bLen1 >> 1;

            // Stage 1: Drum 505 + SVT Bass PocketGrid Gravity
            var baseAcc = Math.trunc(ph1.l02AccentMask || 0) & fullMask1;
            var baseChg = Math.trunc(ph1.l02ChugMask || 0) & fullMask1;
            if (baseAcc === 0) baseAcc = 1 | (1 << midSlot1);
            if (cfg.drumBassGravity === 0) {
              baseAcc |= 1;
              pocketLocks++;
            } else if (cfg.drumBassGravity === 1) {
              // Syncopated Funk/Push: pull mid-bar & bar-end bass/kick accents 1 pulse early
              var pushMid = Math.max(1, midSlot1 - 1);
              var pushEnd = Math.max(2, bLen1 - 1);
              baseAcc = (baseAcc & (~(1 << midSlot1))) | 1 | (1 << pushMid) | (1 << pushEnd);
              pocketLocks++;
            } else if (cfg.drumBassGravity === 2 && !ph1.isFillBar) {
              // Half-Time Heavy Stomp: wide sub-bass anchors on 0 and midpoint, clear busy chug chatter in verses
              baseAcc = 1 | (1 << midSlot1);
              if (!ph1.loud) baseChg = 0;
              pocketLocks++;
            } else if (cfg.drumBassGravity === 3) {
              if (mainPad1) mainPad1.psiBassWalk = true;
              pocketLocks++;
            }
            ph1.l02AccentMask = cleanZero(baseAcc & fullMask1);
            ph1.l02ChugMask = cleanZero(baseChg & (~ph1.l02AccentMask) & fullMask1);
            if (mainPad1) {
              mainPad1.l02AccentMask = ph1.l02AccentMask;
              mainPad1.l02ChugMask = ph1.l02ChugMask;
            }

            // Stage 2: Rhythm Guitar / Keys Comping Bed Gravity
            var ansMask1 = (~ph1.l02AccentMask) & fullMask1;
            var compRole1 = "pocket_answer";
            if (cfg.rhythmGravity === 1) {
              compRole1 = "unison_lock";
            } else if (cfg.rhythmGravity === 2) {
              compRole1 = "open_wall";
              ph1.l02ChugMask = 0;
              if (mainPad1) mainPad1.l02ChugMask = 0;
            } else if (cfg.rhythmGravity === 3) {
              compRole1 = "upstroke_off";
            }
            if (mainPad1) {
              mainPad1.rhythmCompRole = compRole1;
              mainPad1.rhythmAnswerMask = cleanZero(ansMask1);
            }

            // Stage 3: Lead & Vocal Hook Call-and-Response Over Foundation
            var isLyricBar = (notes1.length > 0 && Boolean(notes1[0].lyricProsody));
            if (!isLyricBar && notes1.length > 0) {
              var wantCallResp = (cfg.passCount >= 2 || cfg.leadGravityRole === 0 || cfg.leadGravityRole === 1);
              if (wantCallResp && !ph1.loud && !ph1.isFillBar && notes1.length >= (cfg.passCount === 3 ? 3 : 4)) {
                // Carve 1..2 breathing windows in Verse bars where Rhythm/Arpeggio answers so distorted Verse riffs sing rather than chatter!
                var hasRhyBedHere = (((ph1.stemMask4 === undefined ? 15 : ph1.stemMask4) & 2) !== 0);
                var maxVerseDrops = (hasRhyBedHere && notes1.length >= 5) ? 2 : 1;
                for (var vd = 0; vd < maxVerseDrops; vd++) {
                  var candDrop = -1;
                  for (var ni = notes1.length - 1; ni >= 1; ni--) {
                    var rn = notes1[ni];
                    var rp = Math.trunc(rn.relPulse || 0);
                    if ((rn.durPulses || 1) === 1 && rp >= midSlot1 && !rn.anticipateNext && (((ansMask1 >>> rp) & 1) === 1 || rp >= bLen1 - 3)) {
                      candDrop = ni;
                      break;
                    }
                  }
                  if (candDrop < 1) break;
                  var prevN = notes1[candDrop - 1];
                  var dropN = notes1[candDrop];
                  if (prevN && !prevN.palm && (prevN.relPulse + prevN.durPulses === dropN.relPulse)) {
                    prevN.durPulses = Math.min(3, prevN.durPulses + 1);
                  }
                  dropN._removedByProducer = true;
                  notes1.splice(candDrop, 1);
                  removedEvents++;
                  callResponseRests++;
                }
              }
              if ((cfg.leadGravityRole === 1 || cfg.qaStrictness === 3) && ph1.loud && String(ph1.secKind || "").indexOf("chorus") === 0 && !ph1.isFillBar) {
                // Chorus Hook Anchor: ensure Beat-1 Chorus hook rings >= 2 pulses on a soaring chord tone
                var firstN = notes1[0];
                if (firstN && Math.trunc(firstN.relPulse || 0) === 0 && !firstN.palm) {
                  if (notes1.length >= 2 && Math.trunc(notes1[1].relPulse || 0) === 1 && (notes1[1].durPulses || 1) === 1) {
                    notes1[1]._removedByProducer = true;
                    notes1.splice(1, 1);
                    removedEvents++;
                  }
                  if ((firstN.durPulses || 1) < 2 && bLen1 >= 4 && (notes1.length < 2 || Math.trunc(notes1[1].relPulse || 99) >= 2)) {
                    firstN.durPulses = 2;
                  }
                }
              } else if (cfg.leadGravityRole === 2 && !ph1.loud && !ph1.isFillBar) {
                // Tight Riff Unison: align single-pulse off-grid riff hits onto Stage-1 Drum+Bass accent anchors
                for (var ui = 1; ui < notes1.length; ui++) {
                  var un = notes1[ui];
                  var urp = Math.trunc(un.relPulse || 0);
                  if (urp > 0 && urp + 1 < bLen1 && ((ph1.l02AccentMask >>> urp) & 1) === 0 && ((ph1.l02AccentMask >>> (urp - 1)) & 1) === 1) {
                    var prevEnd = notes1[ui - 1].relPulse + (notes1[ui - 1].durPulses || 1);
                    if (prevEnd <= urp - 1) {
                      un.relPulse = urp - 1;
                      un.pulse = ph1.startPulse + un.relPulse;
                      pocketLocks++;
                    }
                  }
                }
              }
            }
          }

          // ==== PASS 2: PSI_D (L02 stepRev) BACKWARD DESTINATION STITCH & DYNAMIC TRANSITION ARC ====
          for (var p2 = phrases.length - 2; p2 >= 0; p2--) {
            var ph2 = phrases[p2];
            var nxtPh2 = phrases[p2 + 1];
            var mainPad2 = padsByPh[p2][0] || null;
            var notes2 = notesByPh[p2];
            var nxtNotes2 = notesByPh[p2 + 1];
            var isSecBoundary = Boolean(ph2.isSectionEndBar || ph2.secKind !== nxtPh2.secKind);
            if (!isSecBoundary) continue;

            // 2A. Dynamic Section Transition Escalation across Song Arc (8-Mode Fill Engine)
            if (cfg.fillStitchMode !== 1 && !planObj.fillExplicit) {
              var nxtKind = String(nxtPh2.secKind || "");
              var chosenTr = ph2.transitionMode || 0;
              if (cfg.fillStitchMode === 0) {
                if (nxtKind === "chorus1") chosenTr = 0; // Crisp 4142 bps Stop-Time Vacuum + Snare 505 Flam into Chorus 1!
                else if (nxtKind === "prechorus") chosenTr = 4; // 8th Snare + Floor-Tom + Climbing String-Chug Build!
                else if (nxtKind === "chorus2") chosenTr = ((p2 & 1) === 0) ? 5 : 1; // Karplus Pick-Scrape Choke or Psi_d Reverse B20 Swell!
                else if (nxtKind === "verse1" || nxtKind === "verse2") chosenTr = 6; // Linear Grohl/Bonham Triplet Crossover!
                else if (nxtKind === "bridge" || nxtKind === "breakdown") chosenTr = 2; // AMMANN_239 3:2 Metric Shear Unison Stabs!
                else if (nxtKind === "chorus3" || nxtKind === "climax") chosenTr = 7; // Cabinet-Feedback H2/H3 Overtone Bloom!
                else if (nxtKind === "outro") chosenTr = 3; // L01 Geometric Accelerando + Neck Slide!
              } else if (cfg.fillStitchMode === 2) {
                chosenTr = (nxtKind === "chorus1") ? 0 : ((nxtKind === "chorus3" || nxtKind === "climax") ? 7 : 1);
              } else if (cfg.fillStitchMode === 3) {
                chosenTr = (nxtKind === "chorus1") ? 0 : ((nxtKind === "prechorus") ? 4 : (((p2 & 1) === 0) ? 2 : 3));
              }
              if (chosenTr !== ph2.transitionMode) {
                ph2.transitionMode = chosenTr;
                if (mainPad2) mainPad2.transitionMode = chosenTr;
                fillUpgrades++;
              }
              // Reconcile stopTimeDrop cleanly across 0 (2p Vacuum), 5 (1p Scrape Choke), and 1..4/6..7 (Momentum/Swell)
              var bLen2 = Math.max(4, Math.trunc(ph2.pulses || 8));
              var hasAnticPad = padsByPh[p2].length > 1;
              if ((chosenTr === 0 || chosenTr === 5) && nxtPh2.loud && nxtKind.indexOf("chorus") === 0 && bLen2 >= 4) {
                var wantDrop = chosenTr === 5 ? 1 : 2;
                ph2.stopTimeDrop = wantDrop;
                if (mainPad2) {
                  mainPad2.stopTimeDrop = wantDrop;
                  mainPad2.durPulses = Math.max(2, bLen2 - wantDrop);
                }
                for (var vd = notes2.length - 1; vd >= 0; vd--) {
                  var vn = notes2[vd];
                  if (vn.lyricProsody) continue;
                  if (vn.relPulse >= bLen2 - wantDrop) {
                    vn._removedByProducer = true;
                    notes2.splice(vd, 1);
                    removedEvents++;
                  } else if (vn.relPulse + vn.durPulses > bLen2 - wantDrop) {
                    vn.durPulses = Math.max(1, (bLen2 - wantDrop) - vn.relPulse);
                  }
                }
              } else if (chosenTr !== 0 && chosenTr !== 5 && ph2.stopTimeDrop > 0) {
                ph2.stopTimeDrop = 0;
                if (mainPad2) {
                  mainPad2.stopTimeDrop = hasAnticPad ? 1 : 0;
                  mainPad2.durPulses = Math.max(2, bLen2 - (hasAnticPad ? 1 : 0));
                }
              }
              if (ph2.isFillBar) {
                var FILL_TAGS_8 = ["Tick-3 Fill !", "Psi_d Swell !", "AMMANN 3:2 !", "L01 Accel !", "Chug Build !", "Pick-Scrape !", "Linear 3x !", "Fdbk Bloom !"];
                ph2.dir = FILL_TAGS_8[chosenTr & 7] || "Tick-3 Fill !";
              }
            }

            // 2B. L02 stepRev (Psi_d) Backward Melodic Launchpad into Next Section's Exact Beat-1 Landing Pitch!
            if (notes2.length > 0 && !(notes2[0] && notes2[0].lyricProsody)) {
              var lastLead2 = notes2[notes2.length - 1];
              if (lastLead2 && !lastLead2.palm) {
                var nxtCh = nxtPh2.chordStage || { rootNum: 1, rootDen: 1 };
                var targetRatio = (nxtNotes2.length > 0 && nxtNotes2[0].ratio)
                  ? nxtNotes2[0].ratio
                  : [nxtCh.rootNum || 1, nxtCh.rootDen || 1];
                var revOp = ((p2 & 3) + 1); // P1..P4 parity expansion backward from destination via Psi_d decodeFull!
                var tOps = l02Ops.encodeFull(targetRatio[0] || 1, targetRatio[1] || 1, false).ops;
                var revRes = l02Ops.decodeFull([revOp].concat(tOps));
                var revA = toNumPlain(revRes.a) || 3;
                var revB = toNumPlain(revRes.b) || 2;
                var revDegIdx = gCfg ? genreOps.quantizePairToScale([revA, revB], gCfg.scaleMask18).degIdx : 0;
                var targetFold = mOps.foldOctaveRatio(targetRatio[0] || 1, targetRatio[1] || 1);
                var targetCents = mOps.centsTenthsFromRatio(targetFold[0], targetFold[1]);
                var bestLaunch = degs[revDegIdx] || degs[0];
                var bestLaunchScore = -99999;
                for (var dl = 0; dl < nDeg; dl++) {
                  var candD = degs[dl];
                  if (chordHasRubWithRatio(ph2.chordStage, candD.ratio)) continue;
                  var distToTarget = circDist12000(candD.centsTenths, targetCents);
                  var distToRev = Math.abs(dl - revDegIdx) * 180;
                  // Favor leading/approach tone ~110..280 cents away from next section's Beat-1 note, seeded by Psi_d stepRev!
                  var sc = 2400 - Math.abs(distToTarget - 1900) - distToRev;
                  if (distToTarget < 120) sc -= 500; // Don't spoil next section's landing note prematurely
                  if (sc > bestLaunchScore) {
                    bestLaunchScore = sc;
                    bestLaunch = candD;
                  }
                }
                lastLead2.ratio = [bestLaunch.ratio[0], bestLaunch.ratio[1]];
                if (ph2.transitionMode === 3 && ph2.secKind !== "intro") {
                  lastLead2.transitionSlide = true;
                  lastLead2.octaveMul = 2;
                  lastLead2.graceFromRatio = [degs[0].ratio[0], degs[0].ratio[1]];
                }
                reverseAnchors++;
              }
            }
          }

          // ==== PASS 3: PRE-RELEASE S20 4142 bps DENSITY, REGISTER MASKING & CLASS-12 QA AUTO-FIXER ====
          var maxBarLoadBps = 0;
          var loadCeiling = cfg.qaStrictness >= 2 ? 3600 : 4142;

          if (cfg.passCount >= 2) {
            for (var p3 = 0; p3 < phrases.length; p3++) {
              var ph3 = phrases[p3];
              var mainPad3 = padsByPh[p3][0] || null;
              var notes3 = notesByPh[p3];
              var isLyric3 = (notes3.length > 0 && Boolean(notes3[0].lyricProsody));
              var loadHere = measureBarLoadBps(ph3, notes3, mainPad3);

              // QA Check 1: S20 Preload De-Mud (thin excessive 1-pulse chatter into 2-pulse sustains when > 4142 / 3600 bps)
              if (cfg.qaStrictness >= 1 && !ph3.isFillBar && !isLyric3 && loadHere > loadCeiling && notes3.length >= 4) {
                for (var mIdx = notes3.length - 1; mIdx >= 1 && loadHere > loadCeiling && notes3.length > 2; mIdx--) {
                  var nCur = notes3[mIdx];
                  var nPrv = notes3[mIdx - 1];
                  if ((nCur.durPulses || 1) === 1 && (nPrv.durPulses || 1) === 1 && !nPrv.palm && (nPrv.relPulse + 1 === nCur.relPulse)) {
                    nPrv.durPulses = 2;
                    nCur._removedByProducer = true;
                    notes3.splice(mIdx, 1);
                    removedEvents++;
                    mudThinned++;
                    loadHere = measureBarLoadBps(ph3, notes3, mainPad3);
                  }
                }
              }
              if (loadHere > maxBarLoadBps) maxBarLoadBps = loadHere;

              // QA Check 2: Full-Band Register Anti-Masking (lift buried low-register Chorus climax hooks above rhythm wall)
              var mask4Here = (ph3.stemMask4 === undefined) ? 15 : (ph3.stemMask4 & 15);
              if (cfg.qaStrictness >= 2 && ph3.loud && mask4Here === 15 && !isLyric3 && notes3.length > 0) {
                var hasUpper = false;
                var bestHookNote = null;
                for (var ri = 0; ri < notes3.length; ri++) {
                  var rNote = notes3[ri];
                  var rc = mOps.centsTenthsFromRatio(rNote.ratio[0], rNote.ratio[1]) + ((rNote.octaveMul || 1) > 1 ? 12000 : 0);
                  if (rc >= 3600) hasUpper = true;
                  if (!rNote.palm && (!bestHookNote || (rNote.durPulses || 1) > (bestHookNote.durPulses || 1))) {
                    bestHookNote = rNote;
                  }
                }
                if (!hasUpper && bestHookNote) {
                  bestHookNote.octaveMul = 2;
                  registerLifts++;
                }
              }
            }

            // QA Check 3 & 4: Seam Cliff-Jump Smoother + Final Hard CLASS-12 Consonance & Stop-Time Seal
            var prevMelodicNote = null;
            for (var p4 = 0; p4 < phrases.length; p4++) {
              var ph4 = phrases[p4];
              var notes4 = notesByPh[p4];
              for (var qi = 0; qi < notes4.length; qi++) {
                var qEv = notes4[qi];
                if (qEv._removedByProducer) continue;
                var qCh = qEv.chordStage || ph4.chordStage || { rootNum: 1, rootDen: 1 };

                // Hard CLASS-12 Pitch & Harmony Verification
                var resolvedR = mOps.resolveMelodicRatioWithGravity(qEv.ratio, qCh, Math.trunc(qEv.relPulse || 0), qEv.durPulses || 1, Boolean(qEv.palm));
                if (!qEv.palm && chordHasRubWithRatio(qCh, resolvedR)) {
                  qEv.ratio = [qCh.rootNum || 1, qCh.rootDen || 1];
                  resolvedR = mOps.foldOctaveRatio(qEv.ratio[0], qEv.ratio[1]);
                  clashRepairs++;
                }
                if (qEv.harmonyRatio) {
                  var hValid = mOps.resolveHarmonyRatioWithGravity(resolvedR, qEv.harmonyRatio, qCh);
                  if (!hValid) {
                    qEv.harmonyRatio = null;
                    clashRepairs++;
                  }
                }

                // Accidental 1-pulse >14-semitone cliff-jump smoother across barlines
                if (!qEv.palm && !qEv.lyricProsody) {
                  var curAbsC = mOps.centsTenthsFromRatio(resolvedR[0], resolvedR[1]) + ((qEv.octaveMul || 1) > 1 ? 12000 : 0);
                  if (prevMelodicNote && cfg.qaStrictness >= 1) {
                    var roleStr = String(qEv.role || "");
                    var intentionalOct = (roleStr.indexOf("octave") >= 0 || roleStr.indexOf("peak") >= 0 || roleStr.indexOf("slide") >= 0 || roleStr.indexOf("pinch") >= 0);
                    if (!intentionalOct && (qEv.durPulses || 1) === 1 && (qEv.octaveMul || 1) > 1 && (curAbsC - prevMelodicNote.absCents) > 13500) {
                      qEv.octaveMul = 1;
                      curAbsC -= 12000;
                      cliffSmoothed++;
                    }
                  }
                  prevMelodicNote = { absCents: curAbsC };
                }
              }
            }
          } else {
            for (var mp = 0; mp < phrases.length; mp++) {
              var mLd = measureBarLoadBps(phrases[mp], notesByPh[mp], padsByPh[mp][0] || null);
              if (mLd > maxBarLoadBps) maxBarLoadBps = mLd;
            }
          }

          if (removedEvents > 0) {
            var kept = [];
            for (var ke = 0; ke < events.length; ke++) {
              if (!events[ke]._removedByProducer) kept.push(events[ke]);
            }
            planObj.events = kept;
          }

          var activePasses = cfg.passCount === 1 ? 2 : 3;
          var totalFixes = reverseAnchors + fillUpgrades + callResponseRests + mudThinned + registerLifts + cliffSmoothed + clashRepairs;
          planObj.producerCode12 = pCode;
          planObj.producerQa = {
            producerCode12: pCode,
            passes: activePasses,
            reverseAnchors: cleanZero(reverseAnchors),
            pocketLocks: cleanZero(pocketLocks),
            fillUpgrades: cleanZero(fillUpgrades),
            callResponseRests: cleanZero(callResponseRests),
            mudThinned: cleanZero(mudThinned),
            registerLifts: cleanZero(registerLifts),
            cliffSmoothed: cleanZero(cliffSmoothed),
            clashRepairs: cleanZero(clashRepairs),
            peakLoadBps: cleanZero(maxBarLoadBps),
            totalFixes: cleanZero(totalFixes),
            summary: activePasses + "-Pass Phi<->Psi • " + reverseAnchors + " Psi_d Anchors • " + fillUpgrades + " Arc Fills • Peak " + maxBarLoadBps + " bps • " + (mudThinned + callResponseRests + registerLifts + cliffSmoothed + clashRepairs) + " QA Polishes"
          };
          return planObj;
        }

        return {
          encode: encodeProducer12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeProducer12(codeOrHex);
          },
          ops: {
            PRODUCER_PRESETS_6: PRODUCER_PRESETS_6,
            getPresetById: getPresetById,
            encodeProducer12: encodeProducer12,
            decodeProducer12: decodeProducer12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            measureBarLoadBps: measureBarLoadBps,
            produceSongPlan: produceSongPlan
          },
          verify: function () {
            // 1. Exhaustive 4,096-state bijection check across 16384..20479
            for (var c = 16384; c < 20480; c++) {
              var d = decodeProducer12(c);
              if (encodeProducer12(d) !== c) return false;
            }
            // 2. Exhaustive 32/32 single-bit Chiral16/CRC16 PX1 patch self-healing check
            var pSample = encodeProducer12(PRODUCER_PRESETS_6[0].spec);
            var pxHex = packPatchHex(pSample);
            var rawB = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) rawB[bi] = parseInt(pxHex.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(rawB);
              mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var bad = "PX1";
              for (var hi = 0; hi < 4; hi++) bad += mut[hi].toString(16).toUpperCase().padStart(2, "0");
              var healed = unpackAndHealPatchHex(bad);
              if (healed.healedBit !== bit || healed.code !== pSample || healed.hex !== pxHex) return false;
            }
            // 3. Exercise full 3-pass staged pipeline (Pass 1 Foundation -> Pass 2 Psi_d decodeFull Stitch -> Pass 3 S20 4142 bps QA)
            var mockG = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[0]);
            var mockPlan = {
              useCyclicRiff: true,
              genreCode29: mockG,
              phrases: [
                { idx: 1, secKind: "verse1", loud: false, pulses: 8, startPulse: 0, isFillBar: true, isSectionEndBar: true, transitionMode: 0, stopTimeDrop: 0, stemMask4: 15, l02AccentMask: 9, l02ChugMask: 4, chordStage: { rootNum: 8, rootDen: 5, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] }, dir: "Tick-3 Fill !" },
                { idx: 2, secKind: "chorus1", loud: true, pulses: 8, startPulse: 8, isFillBar: false, isSectionEndBar: false, transitionMode: 0, stopTimeDrop: 0, stemMask4: 15, l02AccentMask: 17, l02ChugMask: 0, chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] }, dir: "Phi_s L_rad" }
              ],
              events: [
                { kind: "riff_note", phraseIdx: 0, pulse: 0, relPulse: 0, durPulses: 2, ratio: [1, 1], octaveMul: 1, palm: false, chordStage: { rootNum: 8, rootDen: 5, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } },
                { kind: "riff_note", phraseIdx: 0, pulse: 4, relPulse: 4, durPulses: 2, ratio: [3, 2], octaveMul: 1, palm: false, chordStage: { rootNum: 8, rootDen: 5, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } },
                { kind: "chord_pad", phraseIdx: 0, pulse: 0, durPulses: 8, isFillBar: true, isSectionEndBar: true, stopTimeDrop: 0, chordStage: { rootNum: 8, rootDen: 5, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } },
                { kind: "riff_note", phraseIdx: 1, pulse: 8, relPulse: 0, durPulses: 2, ratio: [3, 2], octaveMul: 1, palm: false, chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } },
                { kind: "chord_pad", phraseIdx: 1, pulse: 8, durPulses: 8, isFillBar: false, isSectionEndBar: false, stopTimeDrop: 0, chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } }
              ]
            };
            produceSongPlan(mockPlan, pSample, mockG);
            return Boolean(mockPlan.producerQa && mockPlan.producerQa.passes === 3 && mockPlan.producerQa.reverseAnchors >= 1 && mockPlan.phrases[0].stopTimeDrop === 2);
          }
        };
      }
    }, install_music_lattice);

    var orbitalSongBrick = DQF.defineBrick({
      id: "dqf.orbital_song",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper", "dqf.dsp_filter", "dqf.distortion_cartridge", "dqf.fx_rack", "dqf.cymbal_cartridge", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.ref_amp", "dqf.guitar_arranger", "dqf.gravity_baseline", "dqf.part_generators", "dqf.channel_interest", "dqf.interest_scanner", "dqf.orbital_band_field", "dqf.macro_song_form", "dqf.music_lattice", "dqf.gravity_cartridge", "dqf.chord_progression", "dqf.genre_cartridge", "dqf.song_producer"],
      optional: ["dqf.writers_room", "dqf.full_band_kit", "dqf.vocal_harmonics", "dqf.acoustic_unplugged", "dqf.chamber_rock_palette", "dqf.harmony_solo", "dqf.lead_vocal", "dqf.guitar_tab", "dqf.tone_forge"],
      legacyAlias: "orbitalSong",
      doc: {
        summary: "Macro-Orbit whole-bar-quantized 14-archetype song form & 8-bus orbital JI song compiler.",
        in: "{ songIds, songForm, progSeed, genreCode29, gravityCode16, producerCode12, arrangerCode12, baselineCode12, riffSeed, pocketMask8, durationSec, bridgeMode, useLrad }",
        out: "whole-bar-quantized 14-form motif/riff plan with let-ring verse arps, 8-bar chug risers, double-kick triplets, chorus B20 shimmer, interest scanner, zero-letter ZLQ-12 score & 8-bus 48 kHz stereo int24 mix",
        specRef: "PROC-AUDIO-STUDIO",
        wiring: {
          buses: [
            { ch: 1, bit: 1, id: "lead", label: "Lead Gtr 1", ports: ["dqf.writers_room", "dqf.guitar_waveguide", "dqf.distortion_cartridge", "dqf.fx_rack"], role: "Pitch-locked GW1 steel-string waveguide top-line riff & hook" },
            { ch: 2, bit: 2, id: "chords", label: "Rhythm Gtr L", ports: ["dqf.guitar_arranger", "dqf.guitar_waveguide", "dqf.acoustic_unplugged", "dqf.distortion_cartridge"], role: "Clean Alnico 128-tap FIR let-ring arps, Sitka strums & Left power wall" },
            { ch: 3, bit: 4, id: "bass", label: "SVT Bass", ports: ["dqf.chamber_rock_palette", "dqf.music_lattice"], role: "Sub-bass foundation (50..250 Hz) + picked midrange clank" },
            { ch: 4, bit: 8, id: "drum", label: "Drums & B20", ports: ["dqf.cymbal_cartridge", "dqf.gravity_baseline", "dqf.full_band_kit"], role: "9-piece kit, twin-pedal triplets & Chladni B20 bronze crashes" },
            { ch: 5, bit: 16, id: "gtr2", label: "Gtr 2 R & Keys", ports: ["dqf.full_band_kit", "dqf.chamber_rock_palette"], role: "Galois conjugate (a,-b) Right wall, Hammond B3 & Chamber Cello" },
            { ch: 6, bit: 32, id: "harm", label: "Harmony & Solo", ports: ["dqf.harmony_solo", "dqf.distortion_cartridge"], role: "Diatonic 5:4/6:5/4:3 twin-lead harmony & L02 Bridge solo" },
            { ch: 7, bit: 64, id: "leadvox", label: "Lead Vocal", ports: ["dqf.lead_vocal"], role: "Rosetta 15-op prosody formant lead vocal (F1..F3 + 2950 Hz cut)" },
            { ch: 8, bit: 128, id: "backupvox", label: "Backup Choir", ports: ["dqf.vocal_harmonics"], role: "3-part JI vowel pads, phrase-end answers & stadium gang shouts" }
          ],
          chains: [
            {
              id: "driven_guitar_lead",
              label: "Driven Electric Guitar Lead Chain",
              domain: "pcm_int24_48khz",
              forbidRoles: ["lfo_chorus"],
              stages: [
                { id: "karplus_wg256", role: "waveguide_exciter", port: "dqf.guitar_waveguide", notes: "3-tap symmetric linear-phase wooden bridge + Thiran pitch-locked steel string (CLASS-33 <=2.5c)" },
                { id: "wood_thunk_258", role: "narrow_bp", port: "dqf.dsp_filter", attenuated: 1, notes: "258 Hz body resonance attenuated pre-clipper" },
                { id: "pickup_lc_peak", role: "narrow_bp", port: "dqf.dsp_filter", attenuated: 1, notes: "Alnico LC coil peak (<= 11/100) attenuated before high-gain clip" },
                { id: "preamp_mid_svf", role: "narrow_bp", port: "dqf.distortion_cartridge", attenuated: 1, notes: "Mid-focus SVF damped before triode clipper (CLASS-31)" },
                { id: "cold_clipper_39k", role: "high_gain_clip", port: "dqf.distortion_cartridge", exclusive: 1, notes: "C1-matched 8:5 triode clipper + EL34 B+ rail sag" },
                { id: "cab_fir128", role: "cabinet_ir", port: "dqf.distortion_cartridge", exclusive: 1, notes: "Single-owner 128-tap Q14 Celestion V30/Greenback FIR (ribbonLp bypassed when cabBody>=1)" },
                { id: "tf1_tone_match128", role: "tone_match_eq", port: "dqf.tone_forge", optionalPort: 1, notes: "Optional 128-tap Q14 zero-echo Tone-Match EQ tilt (bypassed when matchBlend===0)" },
                { id: "stereo_delay_z2", role: "echo_delay", port: "dqf.fx_rack", notes: "Consonance-gated Z[sqrt(2)] stereo delay (LFO chorus forbidden on tube leads)" }
              ]
            },
            {
              id: "clean_verse_bed",
              label: "Touch-Sensitive Clean / Sitka Verse Bed",
              domain: "pcm_int24_48khz",
              forbidRoles: [],
              stages: [
                { id: "arp_strum_rake", role: "waveguide_exciter", port: "dqf.guitar_arranger", notes: "Let-ring octave-lifted arpeggio or 6-string strum rake" },
                { id: "sitka_fir128", role: "cabinet_ir", port: "dqf.acoustic_unplugged", optionalPort: 1, exclusive: 1, notes: "128-tap Sitka dreadnought body FIR or Class-A edge-of-breakup amp" },
                { id: "clean_lfo_chorus", role: "lfo_chorus", port: "dqf.fx_rack", notes: "Q64 helix chorus active strictly on clean/unplugged voices" }
              ]
            },
            {
              id: "overdub_vocal_tract",
              label: "Prosody Glottal & Choir Formant Tract",
              domain: "pcm_int24_48khz",
              forbidRoles: ["high_gain_clip"],
              stages: [
                { id: "rosenberg_glottal", role: "glottal_source", port: "dqf.lead_vocal", optionalPort: 1, notes: "Weyl consonant burst + Rosenberg glottal pulse + 2-bar breath intake" },
                { id: "svf_formants_f1_f3", role: "formant_bank", port: "dqf.dsp_filter", notes: "3-pole Chamberlin SVF vowel tract + 2950 Hz singer presence" },
                { id: "choir_haas_spread", role: "stereo_spread", port: "dqf.vocal_harmonics", optionalPort: 1, notes: "4:5:6 / 10:12:15 JI choir cushion gated by S20 BarOccupancyGrid" }
              ]
            },
            {
              id: "master_8bus_console",
              label: "8-Bus Console EQ, Bus Glue & Lookahead Mastering Chain",
              domain: "pcm_int24_48khz",
              forbidRoles: [],
              stages: [
                { id: "stem_sum_8bus", role: "bus_summing", port: "dqf.orbital_song", notes: "4 continuous core stems + 4 sparse overdub slabs + LV1 midrange pocket carve" },
                { id: "room_er_network", role: "early_reflections", port: "dqf.fx_rack", exclusive: 1, notes: "Early-reflection studio room air" },
                { id: "rock_console_eq5", role: "console_eq", port: "dqf.dsp_filter", exclusive: 1, notes: "5-zone rock console EQ + 2-inch tape head-gap Nyquist null" },
                { id: "ssl_bus_comp", role: "bus_comp", port: "dqf.fx_rack", exclusive: 1, notes: "Kick-ducked stereo bus glue compressor" },
                { id: "dc_block_out", role: "dc_output_block", port: "dqf.dsp_filter", exclusive: 1, notes: "Zero-DC integer highpass output guard" },
                { id: "lookahead_lim_256", role: "master_limiter", port: "dqf.fx_rack", exclusive: 1, notes: "256-sample lookahead + 32x16 block-slope + 680-sample sub-bass hold (CLASS-04)" }
              ]
            }
          ],
          stateOwners: [
            { key: "dry8StemPreBusBuffers", owner: "worker", port: "dqf.orbital_song", syncSeam: "renderSongPlanInt24 -> workerStemCache (CLASS-21 dry pre-bus stem diffing)" },
            { key: "barOccupancyGridS20", owner: "worker", port: "dqf.s20_damper", syncSeam: "Pass-1 Ch 1..5 -> read-only Pass-2 HX1/LV1/LX1 4142 bps arbiter" }
          ],
          patchPorts: []
        },
        guards: [
          "Conserve exact L01 section pulse budget: sum(mvtBoundaries) === plan.targetPulses and totalPulses === targetPulses + 4.",
          "Keep ZLQ-12 score packet 100% free of [A-Za-z] letters and serialize cleanly into buildMinimalWorkerSource(['dqf.orbital_song']).",
          "Enforce doc.wiring CLASS-31 single-owner cab_fir128, attenuated pre-clipper narrow_bp<=2, and zero lfo_chorus on driven_guitar_lead."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var l02Port = ports["dqf.l02_tape"];
        var prngOps = ports["dqf.prng_weyl"].ops;
        var dspOps = ports["dqf.dsp_filter"].ops;
        var distOps = ports["dqf.distortion_cartridge"].ops;
        var cymOps = ports["dqf.cymbal_cartridge"].ops;
        var gwOps = ports["dqf.guitar_waveguide"].ops;
        var raOps = ports["dqf.ref_amp"].ops;
        var arrOps = ports["dqf.guitar_arranger"].ops;
        var bxOps = ports["dqf.gravity_baseline"].ops;
        var genOps = ports["dqf.part_generators"].ops;
        var ixOps = ports["dqf.channel_interest"].ops;
        var interestOps = ports["dqf.interest_scanner"].ops;
        var bandOps = ports["dqf.orbital_band_field"].ops;
        var macroOps = ports["dqf.macro_song_form"].ops;
        var mOps = ports["dqf.music_lattice"].ops;
        var gravOps = ports["dqf.gravity_cartridge"].ops;
        var progOps = ports["dqf.chord_progression"].ops;
        var genreOps = ports["dqf.genre_cartridge"].ops;
        var prodOps = ports["dqf.song_producer"].ops;
        var fxOps = ports["dqf.fx_rack"].ops;
        var optSongPorts = ports.optional;

        function getWritersRoomOps() {
          var wp = optSongPorts ? optSongPorts("dqf.writers_room") : null;
          return wp ? wp.ops : null;
        }

        function getFullBandKitOps() {
          var kp = optSongPorts ? optSongPorts("dqf.full_band_kit") : null;
          return kp ? kp.ops : null;
        }

        function getVocalHarmonicsOps() {
          var lp = optSongPorts ? optSongPorts("dqf.vocal_harmonics") : null;
          return lp ? lp.ops : null;
        }

        function getAcousticUnpluggedOps() {
          var yp = optSongPorts ? optSongPorts("dqf.acoustic_unplugged") : null;
          return yp ? yp.ops : null;
        }

        function getChamberPaletteOps() {
          var zp = optSongPorts ? optSongPorts("dqf.chamber_rock_palette") : null;
          return zp ? zp.ops : null;
        }

        function getHarmonySoloOps() {
          var hp = optSongPorts ? optSongPorts("dqf.harmony_solo") : null;
          return hp ? hp.ops : null;
        }

        function getLeadVocalOps() {
          var lvp = optSongPorts ? optSongPorts("dqf.lead_vocal") : null;
          return lvp ? lvp.ops : null;
        }

        function clampMusicalSeedZ2(pairIn) {
          var a = Math.trunc(pairIn[0]), b = Math.trunc(pairIn[1]);
          if (a === 0 && b === 0) return [3, 2];
          var guard = 0;
          while ((Math.abs(a) > 160 || Math.abs(b) > 120) && guard < 8) {
            if ((a & 1) === 0 && a !== 0) {
              var halfA = floorShr1(a);
              a = b; b = halfA;
            } else {
              var nextP = (a * b >= 0) ? z2Ops.mul([a, b], [3, -2]) : z2Ops.mul([a, b], [3, 2]);
              if (Math.abs(nextP[0]) >= Math.abs(a) && Math.abs(nextP[1]) >= Math.abs(b)) {
                a = floorShr1(a) || 3;
                b = floorShr1(b) || 2;
              } else {
                a = nextP[0]; b = nextP[1];
              }
            }
            guard++;
          }
          if (a === 0 && b === 0) return [3, 2];
          return [a, b];
        }

        function applyMovementAlgebraZ2(baseSeed, mvtIdx, phraseIdx, bridgeMode) {
          var s = [baseSeed[0], baseSeed[1]];
          if (bridgeMode === "galois_flip") {
            if ((phraseIdx & 1) === 1) s = z2Ops.conj(s);
          } else if (bridgeMode === "pell_climb") {
            if ((phraseIdx % 3) === 1) s = clampMusicalSeedZ2(z2Ops.mul(s, [1, 1]));
            else if ((phraseIdx % 3) === 2) s = clampMusicalSeedZ2(z2Ops.mul(s, [3, -2]));
          } else if (bridgeMode === "rho_invert") {
            if ((phraseIdx & 1) === 1) s = clampMusicalSeedZ2(z2Ops.mul(s, [0, 1]));
          } else {
            if (mvtIdx === 0 && (phraseIdx % 4) === 3) {
              s = clampMusicalSeedZ2(z2Ops.mul(s, [0, 1]));
            } else if (mvtIdx === 1) {
              s = (s[0] * s[1] > 0) ? z2Ops.conj(s) : s;
              if ((phraseIdx & 1) === 1) s = clampMusicalSeedZ2(z2Ops.mul(s, [0, 1]));
            } else if (mvtIdx === 2) {
              s = clampMusicalSeedZ2(z2Ops.mul([Math.abs(s[0]) || 3, Math.abs(s[1]) || 2], [1, 1]));
            } else if (mvtIdx === 3) {
              var s09Pool = [[15, 7], [7, 3], [-7, 5], [3, 2]];
              s = s09Pool[phraseIdx % s09Pool.length];
            }
          }
          return clampMusicalSeedZ2(s);
        }

        // Recursive Section-Level Operator on the Meso-Orbit Chord Progression Seed itself!
        function transformSectionProgSeedZ2(baseProgSeed, mvtIdx, bridgeMode) {
          var p = [baseProgSeed[0], baseProgSeed[1]];
          if (mvtIdx === 0 || mvtIdx === 3) return clampMusicalSeedZ2(p);
          if (mvtIdx === 1) {
            if (bridgeMode === "rho_invert") return clampMusicalSeedZ2(z2Ops.mul(p, [0, 1]));
            if (bridgeMode === "pell_climb") return clampMusicalSeedZ2(z2Ops.mul(p, [3, -2]));
            var cj = z2Ops.conj(p);
            // If conjugation gives identical ratio, pivot by *(0,1) subdominant mirror so Chorus always shifts harmony!
            if (cj[1] === 0) cj = z2Ops.mul(p, [0, 1]);
            return clampMusicalSeedZ2(cj);
          }
          // Movement III (Bridge / Polar Peak): *(1,1) Pell tension step folded cleanly into [-48..48]
          var climbed = clampMusicalSeedZ2(z2Ops.mul(p, [1, 1]));
          if (Math.abs(climbed[0]) > 48 || Math.abs(climbed[1]) > 36) {
            climbed = [floorShr1(climbed[0]) || 17, floorShr1(climbed[1]) || 12];
          }
          return clampMusicalSeedZ2(climbed);
        }

        // 14 Real-World Macro-Form Archetypes & Algebraic Harmonic-Rhythm Engine (delegated to dqf.macro_song_form)
        var SONG_FORMS_14 = macroOps.MACRO_FORMS_14;
        var SONG_FORMS_8 = SONG_FORMS_14;
        var getSongFormById = macroOps.getMacroFormById;
        var resolveAutoSongForm = macroOps.resolveAutoMacroForm;
        var buildFormSectionsInBars = macroOps.buildMacroFormSectionsInBars;

        function buildBluesPalette3(voicingMode, baseChords) {
          var isDom7 = (voicingMode === 3);
          var isPower = (voicingMode === 1 || voicingMode === 2);
          var isMin = Boolean(!isDom7 && baseChords && baseChords[0] && baseChords[0].minor);
          var intsI = isDom7 ? [[1, 1], [5, 4], [3, 2], [7, 4]] : (isPower ? [[1, 1], [3, 2], [2, 1]] : (isMin ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]]));
          var intsV = [[1, 1], [5, 4], [3, 2], [7, 4]];
          var qual = isDom7 ? "dom7" : (isPower ? "power5" : (isMin ? "minor" : "major"));
          return [
            { rootNum: 1, rootDen: 1, centsTenths: 0,    minor: isMin, quality: qual,   roman: isDom7 ? "I7" : (isMin ? "i" : "I"),   label: (isDom7 ? "I7" : (isMin ? "i" : "I")) + " (1:1)",   intervals: intsI },
            { rootNum: 4, rootDen: 3, centsTenths: 4980, minor: isMin, quality: qual,   roman: isDom7 ? "IV7" : (isMin ? "iv" : "IV"), label: (isDom7 ? "IV7" : (isMin ? "iv" : "IV")) + " (4:3)", intervals: intsI },
            { rootNum: 3, rootDen: 2, centsTenths: 7020, minor: false, quality: "dom7", roman: "V7",                                   label: "V7 (3:2)",                                          intervals: isPower ? intsI : intsV }
          ];
        }

        function compileOrbitalSongPlan(specIn) {
          var spec = specIn || {};
          var ids = (Array.isArray(spec.songIds) && spec.songIds.length > 0) ? spec.songIds : ["pell_aksak"];
          var durSec = Math.max(4, Math.min(360, Math.trunc(spec.durationSec || 30)));
          var bridgeMode = spec.bridgeMode || "l01_unity";
          var useLrad = spec.useLrad !== false;
          var customProgSeed = (Array.isArray(spec.progSeed) && spec.progSeed.length === 2) ? spec.progSeed : null;
          var hasCustomProg16 = (typeof spec.customProgCode16 === "number" && spec.customProgCode16 >= 196608 && spec.customProgCode16 < 262144);
          var customProgIndices4 = hasCustomProg16 ? progOps.decodeCustomProg16(spec.customProgCode16) : null;
          var hasVerseProg16 = (typeof spec.verseProgCode16 === "number" && spec.verseProgCode16 >= 196608 && spec.verseProgCode16 < 262144);
          var verseProgIndices4 = hasVerseProg16 ? progOps.decodeCustomProg16(spec.verseProgCode16) : null;
          var genreCode29 = spec.genreCode29 ? Math.trunc(spec.genreCode29) : 0;
          var gravityCode16 = (typeof spec.gravityCode16 === "number" && spec.gravityCode16 >= 131072 && spec.gravityCode16 < 196608)
            ? Math.trunc(spec.gravityCode16)
            : 131072;
          var gxTransMode = gravOps.decodeGravity16(gravityCode16).transitionMode;
          var arrangerCode12 = (typeof spec.arrangerCode12 === "number" && spec.arrangerCode12 >= 20480 && spec.arrangerCode12 < 24576)
            ? Math.trunc(spec.arrangerCode12)
            : arrOps.encodeAx12({
                verseArpMode: spec.verseArpMode !== undefined ? spec.verseArpMode : 0,
                phraseArc8Mode: spec.phraseArc8Mode !== undefined ? spec.phraseArc8Mode : 0,
                fillEngineMode: (typeof spec.fillEngineMode === "number" && spec.fillEngineMode >= 0) ? spec.fillEngineMode : gxTransMode,
                chugBuildLevel: spec.chugBuildLevel !== undefined ? spec.chugBuildLevel : 2,
                flareStyle: spec.flareStyle !== undefined ? spec.flareStyle : 0
              });
          var arrCfg = arrOps.decodeAx12(arrangerCode12);
          var fillExplicit = (typeof spec.fillEngineMode === "number" && spec.fillEngineMode >= 0 && spec.fillEngineMode <= 7);
          var fillAutoArc = (spec.fillEngineMode === "auto" || spec.fillEngineMode === -1);
          var planTransMode = fillExplicit ? Math.trunc(spec.fillEngineMode) : gxTransMode;
          var genreCfg = genreCode29 > 0 ? genreOps.decodeCartridge29(genreCode29) : null;
          var useCyclicRiff = Boolean(genreCfg && (genreCfg.scaleMask18 !== 262143 || genreCfg.voicingMode > 0 || genreCfg.ampProfile > 0));
          var customRiffSeed = (Array.isArray(spec.riffSeed) && spec.riffSeed.length === 2) ? spec.riffSeed : null;
          var pocketMask8 = spec.pocketMask8 ? (Math.trunc(spec.pocketMask8) & 255) : 0;
          var grooveMode = String(spec.grooveMode || "stencil_pocket");
          var producerCode12 = (typeof spec.producerCode12 === "number" && spec.producerCode12 >= 16384 && spec.producerCode12 < 20480)
            ? Math.trunc(spec.producerCode12)
            : prodOps.encodeProducer12(prodOps.PRODUCER_PRESETS_6[0].spec);
          var lyricTokens = (Array.isArray(spec.lyricTokens) && spec.lyricTokens.length >= 2) ? spec.lyricTokens : null;

          // 15-Opcode Grammatical Rosetta Prosody -> Musical Bar Contour (Nouns 1..10 = sustained chord-tone anchors; Verbs 11..15 = kinetic motion)
          function buildLyricBarNotes(toks, cursorIn, code29In, barLenIn, isLoudSec) {
            var cfgL = code29In > 0 ? genreOps.decodeCartridge29(code29In) : { scaleMask18: 36001, voicingMode: 0 };
            var degsL = genreOps.extractScaleDegrees(cfgL.scaleMask18);
            var nDegL = Math.max(1, degsL.length);
            var notesL = [];
            var cur = cursorIn % toks.length;
            var tPos = 0;
            var prevDeg = 0;
            while (tPos < barLenIn) {
              var tk = toks[cur % toks.length];
              cur++;
              var opId = Math.trunc(tk.op || 2);
              var isVerb = (tk.kind === "verb" || opId >= 11);
              var qDeg = tk.gen ? genreOps.quantizePairToScale(tk.gen, cfgL.scaleMask18).degIdx : 0;
              var degIdx = qDeg;
              var durP = 2;
              var octM = 1;
              var harmR = null;
              if (!isVerb) {
                // Nouns (1..10): sustained 2-pulse anchor on scale/chord degree (! = +8va pop)
                degIdx = qDeg;
                durP = (barLenIn - tPos >= 2) ? 2 : 1;
                if (opId === 8 && isLoudSec) octM = 2;
              } else if (opId < 11) {
                // Synthetic T0..T3 terminal cadence targets (kind: "verb" with op < 11)
                if (tk.ratio && tk.ratio[0] === 2 && tk.ratio[1] === 1) {
                  degIdx = 0;
                  octM = 2;
                } else {
                  degIdx = qDeg;
                }
                durP = Math.min(3, barLenIn - tPos);
              } else if (opId === 12) {
                // + TORQUE: kinetic upward leap (+2 scale degrees)
                degIdx = (prevDeg + 2) % nDegL;
                durP = 1;
                if (isLoudSec && degIdx === 0) octM = 2;
              } else if (opId === 13) {
                // % LEVER: 1716 bps pilot step to distinct scale degree (or +1 step when already seated)
                degIdx = (qDeg !== prevDeg) ? qDeg : ((prevDeg + 1) % nDegL);
                durP = 1;
                octM = (isLoudSec && degIdx === 0) ? 2 : 1;
              } else if (opId === 15) {
                // - DIVERGE: expressive downward sigh (-1 scale degree)
                degIdx = ((prevDeg - 1) % nDegL + nDegL) % nDegL;
                durP = (barLenIn - tPos >= 2) ? 2 : 1;
              } else if (opId === 11) {
                // = MESH: locks fifth/unison with optional 3:2 vocal harmony
                degIdx = prevDeg;
                durP = (barLenIn - tPos >= 2) ? 2 : 1;
                if (isLoudSec) harmR = [3, 2];
              } else if (opId === 14) {
                // ? DAMPER: 3-pulse tied suspension across the beat
                degIdx = qDeg;
                durP = Math.min(3, barLenIn - tPos);
              } else {
                degIdx = 0;
                durP = (barLenIn - tPos >= 2) ? 2 : 1;
              }
              prevDeg = degIdx;
              var chosenD = degsL[degIdx] || degsL[0];
              notesL.push({
                relPulse: tPos,
                durPulses: durP,
                ratio: [chosenD.ratio[0], chosenD.ratio[1]],
                octaveMul: octM,
                role: isVerb ? "lyric_verb" : "lyric_noun",
                gate: isVerb ? 2 : 0,
                palm: false,
                lyricProsody: true,
                graceFromRatio: null,
                harmonyRatio: harmR
              });
              tPos += durP;
              // Leave a 1-pulse vocal breath at the end of every 2nd bar when space allows
              if (tPos === barLenIn - 1 && (cur & 1) === 0) break;
            }
            return { notes: notesL, nextCursor: cur };
          }

          var songs = [];
          var sumBpm = 0;
          for (var i = 0; i < ids.length; i++) {
            var sm = getSongMetaById(ids[i]);
            songs.push(sm);
            sumBpm += sm.bpm;
          }
          var rawBpm = (spec.bpmOverride && spec.bpmOverride > 0)
            ? Math.trunc(spec.bpmOverride)
            : Math.trunc(sumBpm / songs.length);
          var bpm = Math.max(40, Math.min(800, rawBpm));
          var pulseMs = Math.max(36, Math.trunc(30000 / bpm));
          var rawPulses = Math.max(28, Math.trunc((durSec * 1000) / pulseMs));
          var reqTimeSig = String(spec.timeSig || "auto");
          var effTimeSig = reqTimeSig;
          if (!effTimeSig || effTimeSig === "auto") {
            effTimeSig = (useCyclicRiff && genreCfg)
              ? (genreCfg.drumGroove === 6 ? "12_8" : (genreCfg.drumGroove === 3 ? "7_8" : "4_4"))
              : "4_4";
          }
          var barLen = effTimeSig === "12_8" ? 12
            : (effTimeSig === "5_4" ? 10
            : (effTimeSig === "7_8" ? 7
            : ((effTimeSig === "3_4" || effTimeSig === "6_8") ? 6 : 8)));
          var timeSigLabel = effTimeSig === "12_8" ? "12/8"
            : (effTimeSig === "5_4" ? "5/4"
            : (effTimeSig === "7_8" ? "7/8"
            : (effTimeSig === "6_8" ? "6/8"
            : (effTimeSig === "3_4" ? "3/4" : "4/4"))));
          var totalBars = useCyclicRiff ? Math.max(4, Math.trunc((rawPulses + (barLen >> 1)) / barLen)) : Math.max(4, Math.trunc(rawPulses / barLen));
          var targetPulses = useCyclicRiff ? (totalBars * barLen) : rawPulses;
          var mvtBudgets = z2Ops.splitUnity4Tap(targetPulses);
          var mSum = mvtBudgets[0] + mvtBudgets[1] + mvtBudgets[2] + mvtBudgets[3];
          if (mSum !== targetPulses) mvtBudgets[0] += (targetPulses - mSum);

          var genSeedU32 = spec.generatorSeedU32 === undefined ? 0 : (Math.trunc(spec.generatorSeedU32) >>> 0);
          var drumPocketVariant = genSeedU32 > 0 ? (prngOps.mixU32((genSeedU32 ^ 1103515245) >>> 0) & 3) : 0;
          var requestedForm = String(spec.songForm || "auto");
          var activeFormId = useCyclicRiff
            ? ((requestedForm && requestedForm !== "auto") ? getSongFormById(requestedForm).id : resolveAutoSongForm(spec.genreId || (songs[0] && songs[0].genreId) || "", genreCfg, genSeedU32))
            : "classic_l02";
          var activeFormMeta = useCyclicRiff ? getSongFormById(activeFormId) : { id: "classic_l02", shortTitle: "4-Sec L02", title: "Classic 4-Movement L02" };

          var phrases = [];
          var events = [];
          var sectionProgressions = [];
          var curPulse = 0;
          var mvtBoundaries = [];
          var hrModesUsed = [];
          var hasExplicitIx12 = (typeof spec.ixCode12 === "number" && spec.ixCode12 >= ixOps.IX1_BASE && spec.ixCode12 < ixOps.IX1_BASE + ixOps.IX1_SPAN);
          var ixProfile = ixOps.resolveEffectiveInterestProfile(
            hasExplicitIx12 ? Math.trunc(spec.ixCode12) : ixOps.encodeIx12(ixOps.IX_PRESETS_6[0].spec),
            spec.tasteState || null
          );
          var writersRoomCode12 = (typeof spec.writersRoomCode12 === "number" && spec.writersRoomCode12 >= 36864 && spec.writersRoomCode12 < 40960)
            ? Math.trunc(spec.writersRoomCode12)
            : 0;
          var writersPlan = null;
          var wrOps = (useCyclicRiff && writersRoomCode12 > 0) ? getWritersRoomOps() : null;
          if (wrOps && typeof wrOps.runWritersRoomTournament === "function") {
            writersPlan = wrOps.runWritersRoomTournament({
              seedU32: spec.writersSeedU32 !== undefined ? spec.writersSeedU32 : (genSeedU32 || 2654435769),
              mutationSaltU32: ixProfile.mutationSaltU32 || 0,
              hookBonusBps: ixProfile.writersHookBonusBps || 0,
              pocketBonusBps: ixProfile.writersPocketBonusBps || 0,
              contrastBonusBps: ixProfile.writersContrastBonusBps || 0,
              writersRoomCode12: writersRoomCode12,
              genreCode29: genreCode29,
              gravityCode16: gravityCode16,
              barLen: barLen,
              baseRiffSeed: customRiffSeed || (songs[0] && songs[0].seeds && songs[0].seeds[0]) || [7, 5],
              pocketMask8: pocketMask8 || 181,
              lockedChorusSeed: Array.isArray(spec.lockedChorusSeed) ? spec.lockedChorusSeed : null,
              lockedVerseSeed: Array.isArray(spec.lockedVerseSeed) ? spec.lockedVerseSeed : null
            });
            if (writersPlan && writersPlan.active) {
              pocketMask8 = writersPlan.pocketMask8;
              if (!spec.progLockedByUser && !hasCustomProg16 && writersPlan.melodyProgIndices4) {
                customProgIndices4 = writersPlan.melodyProgIndices4;
              }
              if (!spec.progLockedByUser && !hasVerseProg16 && writersPlan.verseProgIndices4) {
                verseProgIndices4 = writersPlan.verseProgIndices4;
              }
            }
          }

          if (useCyclicRiff) {
            var cycSecs = buildFormSectionsInBars(activeFormId, totalBars, barLen, genSeedU32);
            var lyricCursor = 0;
            var seenVerse1Section = false;
            var chorusHookMotifBars = [null, null];
            var BLUES_GRID_12 = [0, 1, 0, 0, 1, 1, 0, 0, 2, 1, 0, 2];
            var BLUES_GRID_8  = [0, 1, 0, 0, 1, 2, 0, 2];
            var BLUES_GRID_4  = [0, 1, 2, 0];
            var BLUES_GRID_2  = [2, 0];

            for (var sc = 0; sc < cycSecs.length; sc++) {
              var sec = cycSecs[sc];
              var secBars = Math.max(1, sec.bars || Math.trunc(sec.pulses / barLen));
              var secMask4 = (sec.stemMask4 === undefined) ? 15 : (sec.stemMask4 & 15);
              var secMask8 = (sec.stemMask8 !== undefined)
                ? (sec.stemMask8 & 255)
                : (typeof macroOps.deriveSectionStemMask8 === "function"
                    ? macroOps.deriveSectionStemMask8(sec.kind, sec.loud, secMask4)
                    : (secMask4 | 240));
              var nextSecMeta = (sc + 1 < cycSecs.length) ? cycSecs[sc + 1] : null;
              var leadsIntoLoudChorus = Boolean(!sec.loud && nextSecMeta && nextSecMeta.loud && (String(nextSecMeta.kind || "").indexOf("chorus") === 0 || nextSecMeta.kind === "climax"));
              var secStart = curPulse;
              var secEndTarget = secStart + secBars * barLen;
              var activeSongSec = songs[sc % songs.length];
              var baseProgSec = customProgSeed || activeSongSec.progSeed || [-27, -17];
              var harmPlan = macroOps.resolveSectionHarmonyPlan(baseProgSec, sec.kind, sec.loud, activeFormId, secBars, bridgeMode, genSeedU32);
              var secProgSeedC = harmPlan.progSeed;
              if (hrModesUsed.indexOf(harmPlan.harmonicRhythmMode) < 0) hrModesUsed.push(harmPlan.harmonicRhythmMode);
              var compProgC = null;
              if (verseProgIndices4 && !sec.loud && sec.kind !== "bridge" && sec.kind !== "prechorus") {
                compProgC = progOps.compileCustomRomanProgression(verseProgIndices4, genreCfg.voicingMode);
              } else if (customProgIndices4) {
                var secIdx4 = (sec.kind === "bridge")
                  ? [customProgIndices4[2], customProgIndices4[3], customProgIndices4[1], customProgIndices4[0]]
                  : (sec.kind === "prechorus"
                      ? [customProgIndices4[1], customProgIndices4[2], customProgIndices4[0], customProgIndices4[3]]
                      : (!verseProgIndices4 && sec.loud && sec.kind.indexOf("chorus") === 0 && genSeedU32 > 0
                          ? [customProgIndices4[1], customProgIndices4[3], customProgIndices4[0], customProgIndices4[2]]
                          : customProgIndices4));
                compProgC = progOps.compileCustomRomanProgression(secIdx4, genreCfg.voicingMode);
              } else {
                compProgC = progOps.compileChordProgression(secProgSeedC, genreCfg.voicingMode);
              }
              var secChords = (sec.kind === "outro" && compProgC.chords.length > 2)
                ? compProgC.chords.slice(compProgC.chords.length - 2)
                : ((sec.kind === "postchorus" && compProgC.chords.length > 2)
                    ? [compProgC.chords[0], compProgC.chords[compProgC.chords.length - 1]]
                    : compProgC.chords);
              var bluesPalette = (activeFormId === "blues_12bar") ? buildBluesPalette3(genreCfg.voicingMode, compProgC.chords) : null;
              if (bluesPalette) {
                var bGrid = secBars >= 12 ? BLUES_GRID_12 : (secBars === 8 ? BLUES_GRID_8 : (secBars === 2 ? BLUES_GRID_2 : BLUES_GRID_4));
                secChords = [];
                for (var bg = 0; bg < secBars; bg++) {
                  secChords.push(bluesPalette[bGrid[bg % bGrid.length]]);
                }
              }

              var summaryChords = bluesPalette
                ? (secBars === 2 ? [bluesPalette[2], bluesPalette[0]] : [bluesPalette[0], bluesPalette[1], bluesPalette[2], bluesPalette[0]])
                : secChords;
              sectionProgressions.push({
                mvt: sec.mvt,
                secIdx: sec.secIdx,
                kind: sec.kind,
                loud: sec.loud,
                bars: secBars,
                stemMask4: secMask4,
                stemMask8: secMask8,
                mvtLabel: sec.label,
                progSeed: secProgSeedC,
                summary: summaryChords.map(function (c) { return c.roman; }).join(" → "),
                chords: secChords
              });

              var anchorRiff = customRiffSeed || activeSongSec.seeds[0] || [7, 5];
              var bridgeRiff = activeSongSec.seeds[1] || z2Ops.mul(anchorRiff, [1, 1]);
              var localBarIdx = 0;

              while (curPulse < secEndTarget) {
                var effAllowSplitTurn = ixProfile.chordToneLevel === 0
                  ? false
                  : (ixProfile.chordToneLevel >= 3 ? true : harmPlan.allowSplitTurnaround);
                var barChordPlan = macroOps.pickSectionBarChordPair(
                  secChords,
                  localBarIdx,
                  secBars,
                  harmPlan.harmonicRhythmMode,
                  effAllowSplitTurn,
                  barLen
                );
                var chObj = barChordPlan.primary;
                var splitChObj = barChordPlan.split;
                var nxtChObj = barChordPlan.next;
                var enrichSeed = (ixProfile.chordToneLevel > 0 && (genSeedU32 > 0 || durSec >= 45))
                  ? ((genSeedU32 || ((Math.abs(baseProgSec[0]) * 2654435761 + Math.abs(baseProgSec[1]) * 40503 + sc * 7919) >>> 0)) >>> 0)
                  : 0;
                if (enrichSeed > 0) {
                  chObj = progOps.enrichSectionChordStage(chObj, splitChObj || nxtChObj, localBarIdx, secBars, sec.kind, sec.loud, genreCfg.voicingMode, enrichSeed);
                  if (splitChObj) {
                    splitChObj = progOps.enrichSectionChordStage(splitChObj, nxtChObj, localBarIdx + 1, secBars, sec.kind, sec.loud, genreCfg.voicingMode, enrichSeed ^ 40503);
                  } else if (!sec.loud && chObj && String(chObj.roman || "").indexOf("sus4") >= 0 && barLen >= 6) {
                    // Automatic half-bar sus4 -> Major 3rd inner-voice resolution!
                    splitChObj = {
                      idx: chObj.idx, pair: chObj.pair, op: chObj.op,
                      roman: String(chObj.roman).replace(/7?sus4/, ""),
                      quality: "maj", rootNum: chObj.rootNum, rootDen: chObj.rootDen,
                      bassRootNum: chObj.bassRootNum || chObj.rootNum, bassRootDen: chObj.bassRootDen || chObj.rootDen,
                      minor: false, pulses: 4, intervals: [[1, 1], [5, 4], [3, 2]],
                      centsTenths: chObj.centsTenths, label: chObj.label
                    };
                  }
                }
                var secRoleSeed = anchorRiff;
                if (writersPlan && writersPlan.active) {
                  if (sec.kind === "bridge") secRoleSeed = writersPlan.bridgeSeed;
                  else if (sec.kind === "prechorus") secRoleSeed = writersPlan.prechorusSeed;
                  else if (sec.loud || sec.kind.indexOf("chorus") === 0 || sec.kind === "climax") secRoleSeed = writersPlan.chorusSeed;
                  else secRoleSeed = writersPlan.verseSeed;
                }
                var barSeed = (sec.kind === "bridge" || (sec.kind === "climax" && !(writersPlan && writersPlan.active)))
                  ? clampMusicalSeedZ2(writersPlan && writersPlan.active ? writersPlan.bridgeSeed : bridgeRiff)
                  : ((sec.kind === "postchorus" && !sec.loud) ? clampMusicalSeedZ2(z2Ops.conj(secRoleSeed)) : clampMusicalSeedZ2(secRoleSeed));
                // Section-Aligned 4-Bar Cycle: every section opens on Bar 0 (Call) and fires its 135-deg Tick-3 Turnaround Fill on its final bar!
                var barInCycle = (secBars >= 2 && localBarIdx === secBars - 1)
                  ? 3
                  : ((secBars === 2 && localBarIdx === 0) ? 0 : (localBarIdx & 3));
                var barIn8 = (secBars >= 4 && localBarIdx === secBars - 1) ? 7 : (localBarIdx & 7);
                var riffSecKind = (sec.kind === "chorus3" || sec.kind === "climax")
                  ? "chorus2"
                  : (sec.kind === "postchorus"
                      ? (sec.loud ? "chorus1" : "verse2")
                      : (sec.kind === "prechorus"
                          ? "verse2"
                          : (sec.kind === "breakdown" ? "intro" : (sec.kind === "intro" && sec.loud ? "chorus1" : sec.kind))));
                var riffBar = genreOps.buildRiffBarNotes(barSeed, genreCode29, barInCycle, riffSecKind, pocketMask8, [nxtChObj.rootNum, nxtChObj.rootDen], barLen, gravityCode16, chObj, grooveMode);
                var availP = barLen;
                // Resolve section fill mode across 8-Mode Fill Engine (0..7)
                var isLastBarOfSec = (localBarIdx === secBars - 1);
                var isLastBarBeforeLoud = Boolean(isLastBarOfSec && nextSecMeta && nextSecMeta.loud);
                var isLastBarBeforeChorus = Boolean(leadsIntoLoudChorus && isLastBarOfSec && availP >= 3);
                if (ixProfile.fillLevel === 0 && !isLastBarOfSec) {
                  riffBar.isFillBar = false;
                }
                var barTransMode = fillAutoArc
                  ? arrOps.resolveSectionFillMode8(-1, sc, cycSecs.length, isLastBarBeforeLoud || ixProfile.fillLevel >= 3, gxTransMode)
                  : planTransMode;
                var stopTimeDrop = (ixProfile.arrangementLevel >= 1 && isLastBarBeforeChorus && (barTransMode === 0 || barTransMode === 5 || ixProfile.arrangementLevel >= 3))
                  ? (barTransMode === 5 ? 1 : (availP >= 4 ? 2 : 1))
                  : 0;
                var isQuietIntroSec = (sec.kind === "intro" && !sec.loud);
                var effChugBuild = ixProfile.fillLevel === 0 ? 0 : Math.min(3, Math.max(0, arrCfg.chugBuildLevel + (ixProfile.fillLevel === 3 ? 1 : 0)));
                var arcPlan = (!lyricTokens && !isQuietIntroSec)
                  ? arrOps.apply8BarGuitarPhraseArc({
                      barNotes: riffBar.notes,
                      barIn8: barIn8,
                      barLen: availP,
                      phraseArc8Mode: ixProfile.melodyHookLevel === 0 ? 3 : arrCfg.phraseArc8Mode,
                      chugBuildLevel: effChugBuild,
                      flareStyle: arrCfg.flareStyle,
                      isSectionEndBar: isLastBarOfSec,
                      leadsIntoLoud: isLastBarBeforeLoud,
                      chordStage: chObj,
                      nextChordStage: nxtChObj
                    })
                  : { barRole: "basic_a", notes: riffBar.notes, chugRiserSteps: [] };
                var activeBarNotes = arcPlan.notes;

                // Chorus Hook Motif Memory (Call -> Variation -> Climax Payoff across Chorus 1 -> Chorus 2 -> Chorus 3!)
                var isChorusSecHere = (sec.kind === "chorus1" || sec.kind === "chorus2" || sec.kind === "chorus3" || sec.kind === "climax");
                var isHookAnchorSlot = (isChorusSecHere && !isLastBarOfSec && ((localBarIdx & 3) === 0 || (localBarIdx & 3) === 1));
                if (!lyricTokens && ixProfile.arrangementLevel >= 2 && isHookAnchorSlot) {
                  var hookSlot = localBarIdx & 1;
                  if (sec.kind === "chorus1" && !chorusHookMotifBars[hookSlot] && activeBarNotes.length > 0) {
                    var snapHook = [];
                    for (var hi = 0; hi < activeBarNotes.length; hi++) {
                      var hn = activeBarNotes[hi];
                      snapHook.push({
                        relPulse: hn.relPulse,
                        durPulses: hn.durPulses,
                        off12: hn.off12,
                        dur12: hn.dur12,
                        ratio: [hn.ratio[0], hn.ratio[1]],
                        octaveMul: hn.octaveMul || 1,
                        role: hn.role || "hook_mem",
                        gate: hn.gate || 2,
                        palm: Boolean(hn.palm),
                        graceFromRatio: hn.graceFromRatio ? [hn.graceFromRatio[0], hn.graceFromRatio[1]] : null,
                        harmonyRatio: hn.harmonyRatio ? [hn.harmonyRatio[0], hn.harmonyRatio[1]] : null
                      });
                    }
                    chorusHookMotifBars[hookSlot] = snapHook;
                  } else if ((sec.kind === "chorus2" || sec.kind === "chorus3" || sec.kind === "climax") && chorusHookMotifBars[hookSlot]) {
                    var recalled = [];
                    var savedH = chorusHookMotifBars[hookSlot];
                    for (var rhi = 0; rhi < savedH.length; rhi++) {
                      var sh = savedH[rhi];
                      var liftOct = ((sec.kind === "chorus3" || sec.kind === "climax") && ixProfile.arrangementLevel >= 3 && rhi === 0 && !sh.palm)
                        ? Math.min(2, (sh.octaveMul || 1) * 2)
                        : (sh.octaveMul || 1);
                      var addTwinHarm = (ixProfile.melodyHookLevel >= 2 && rhi === 0 && !sh.palm && !sh.harmonyRatio) ? [3, 2] : (sh.harmonyRatio ? [sh.harmonyRatio[0], sh.harmonyRatio[1]] : null);
                      recalled.push({
                        relPulse: sh.relPulse,
                        durPulses: sh.durPulses,
                        off12: sh.off12,
                        dur12: sh.dur12,
                        ratio: [sh.ratio[0], sh.ratio[1]],
                        octaveMul: liftOct,
                        role: "chorus_hook_recall",
                        gate: sh.gate,
                        palm: sh.palm,
                        graceFromRatio: sh.graceFromRatio ? [sh.graceFromRatio[0], sh.graceFromRatio[1]] : null,
                        harmonyRatio: addTwinHarm
                      });
                    }
                    activeBarNotes = recalled;
                  }
                }
                if (lyricTokens) {
                  var lyrBar = buildLyricBarNotes(lyricTokens, lyricCursor, genreCode29, availP - stopTimeDrop, sec.loud);
                  activeBarNotes = lyrBar.notes;
                  lyricCursor = lyrBar.nextCursor;
                }
                var pStartC = curPulse;
                var phIdxC = phrases.length;
                var halfSplitP = (splitChObj && !stopTimeDrop && availP >= 6) ? (availP >> 1) : 0;
                var effEndCh = halfSplitP > 0 ? splitChObj : chObj;
                var chordChangesNextBar = (nxtChObj.rootNum !== effEndCh.rootNum || nxtChObj.rootDen !== effEndCh.rootDen || Boolean(nxtChObj.minor) !== Boolean(effEndCh.minor));
                var hasBarAnticipation = false;

                var barDottedMask = ixProfile.rhythmLevel === 0 ? 0 : Math.trunc(riffBar.dottedBounceMask || 0);
                if (ixProfile.rhythmLevel >= 3 && !riffBar.isFillBar && !stopTimeDrop && bpm <= 185 && availP >= 8 && (localBarIdx & 1) === 0) {
                  barDottedMask |= 4;
                }
                var isVerseSecHere = (!sec.loud && (sec.kind === "verse1" || sec.kind === "verse2"));
                var verseBar4 = localBarIdx & 3;
                var verseMicroGainPct = (isVerseSecHere && ixProfile.arrangementLevel >= 1)
                  ? (verseBar4 === 0 ? 96 : (verseBar4 === 1 ? 103 : (verseBar4 === 2 ? 92 : 109)))
                  : 100;
                var barVerseArpMode = arrCfg.verseArpMode;
                if (isVerseSecHere && barVerseArpMode === 0 && ixProfile.chordToneLevel >= 2 && effTimeSig === "4_4") {
                  if (verseBar4 === 1 || (ixProfile.chordToneLevel === 3 && verseBar4 === 3)) {
                    barVerseArpMode = 4;
                  }
                }
                var verse2Evolved = Boolean(sec.kind === "verse2" && seenVerse1Section && ixProfile.arrangementLevel >= 2);
                if (sec.kind === "verse1") seenVerse1Section = true;
                // CLASS-31 Verse Melodic Breathing Guard: coalesce dense 5..8-hit machine-gun 1/8-note single-note Verse runs into singing 2-pulse plucked phrases!
                if (isVerseSecHere && !lyricTokens && activeBarNotes.length >= 5) {
                  var breathedVerseNotes = [];
                  for (var vni = 0; vni < activeBarNotes.length; vni++) {
                    var curVn = activeBarNotes[vni];
                    var nxtVn = (vni + 1 < activeBarNotes.length) ? activeBarNotes[vni + 1] : null;
                    if (
                      curVn && nxtVn &&
                      !curVn.palm && !nxtVn.palm &&
                      (curVn.durPulses || 1) === 1 && (nxtVn.durPulses || 1) === 1 &&
                      (curVn.relPulse & 1) === 0 && nxtVn.relPulse === curVn.relPulse + 1
                    ) {
                      var heldVn = Object.create(null);
                      var vks = Object.keys(curVn);
                      for (var vki = 0; vki < vks.length; vki++) heldVn[vks[vki]] = curVn[vks[vki]];
                      heldVn.durPulses = 2;
                      heldVn.dur12 = 24;
                      heldVn.off12 = 0;
                      breathedVerseNotes.push(heldVn);
                      vni++;
                    } else {
                      breathedVerseNotes.push(curVn);
                    }
                  }
                  activeBarNotes = breathedVerseNotes;
                }
                for (var ni = 0; ni < activeBarNotes.length; ni++) {
                  var rn = activeBarNotes[ni];
                  if (rn.relPulse >= availP - stopTimeDrop) break;
                  var maxNoteDur = availP - stopTimeDrop - rn.relPulse;
                  if (halfSplitP > 0 && rn.relPulse < halfSplitP && rn.relPulse + rn.durPulses > halfSplitP) {
                    maxNoteDur = halfSplitP - rn.relPulse; // Truncate cleanly at half-bar split chord change!
                  }
                  var noteDurP = Math.max(1, Math.min(rn.durPulses, maxNoteDur));
                  var isAnticHere = Boolean(rn.anticipateNext && !stopTimeDrop && chordChangesNextBar && availP >= 4 && rn.relPulse === availP - 1);
                  if (isAnticHere) hasBarAnticipation = true;
                  var rawOff12 = (!isAnticHere && rn.off12 !== undefined) ? Math.max(0, Math.min(9, Math.trunc(rn.off12))) : ((!isAnticHere && rn.subHalf) ? 6 : 0);
                  var maxAvail12 = maxNoteDur * 12 - rawOff12;
                  if (maxAvail12 < 3) { rawOff12 = 0; maxAvail12 = maxNoteDur * 12; }
                  var rawDur12 = (!isAnticHere && rn.dur12 !== undefined)
                    ? Math.max(3, Math.min(maxAvail12, Math.trunc(rn.dur12)))
                    : Math.max(3, noteDurP * 12 - rawOff12);
                  if (rawDur12 === 18) barDottedMask |= (1 << rn.relPulse);
                  var activeBarCh = (halfSplitP > 0 && rn.relPulse >= halfSplitP) ? splitChObj : chObj;
                  var noteChStage = isAnticHere ? nxtChObj : activeBarCh;
                  var noteHarmRatio = rn.harmonyRatio;
                  if (ixProfile.melodyHookLevel === 0) noteHarmRatio = null;
                  events.push({
                    kind: "riff_note",
                    mvt: sec.mvt,
                    secKind: sec.kind,
                    loud: sec.loud,
                    stemMask4: secMask4,
                    stemMask8: secMask8,
                    phraseIdx: phIdxC,
                    pulse: pStartC + rn.relPulse,
                    relPulse: rn.relPulse,
                    durPulses: noteDurP,
                    off12: ixProfile.rhythmLevel === 0 ? 0 : rawOff12,
                    dur12: ixProfile.rhythmLevel === 0 ? (noteDurP * 12) : rawDur12,
                    subHalf: (ixProfile.rhythmLevel > 0 && rawOff12 >= 6) ? 1 : 0,
                    ratio: rn.ratio,
                    octaveMul: rn.octaveMul || 1,
                    role: rn.role,
                    gate: rn.gate,
                    palm: Boolean(rn.palm),
                    lyricProsody: Boolean(rn.lyricProsody),
                    transitionSlide: Boolean(rn.transitionSlide),
                    obliquePedalBend: Boolean(rn.obliquePedalBend),
                    pinchHarmonic: Boolean(rn.pinchHarmonic),
                    graceFromRatio: rn.graceFromRatio,
                    harmonyRatio: noteHarmRatio,
                    pair: barSeed,
                    chordStage: noteChStage,
                    nextChordStage: nxtChObj,
                    terminal: activeSongSec.terminal || "T1"
                  });
                }

                if (!lyricTokens && sec.kind === "verse1" && !sec.loud && (secMask4 & 1) === 0 && (secMask4 & 2) !== 0 &&
                    ixProfile.arrangementLevel >= 2 && ixProfile.chordToneLevel >= 2 && verseBar4 === 1 && (availP - stopTimeDrop) >= 6) {
                  var g2AnsPulse = availP - 2;
                  var g2AnsCh = (halfSplitP > 0 && g2AnsPulse >= halfSplitP) ? splitChObj : chObj;
                  var g2RootRatio = mOps.foldOctaveRatio(g2AnsCh.rootNum || 1, g2AnsCh.rootDen || 1);
                  events.push({
                    kind: "riff_note",
                    mvt: sec.mvt,
                    secKind: sec.kind,
                    loud: false,
                    stemMask4: 15,
                    stemMask8: 31,
                    overdubChannel: 5,
                    g2VerseAnswer: true,
                    phraseIdx: phIdxC,
                    pulse: pStartC + g2AnsPulse,
                    relPulse: g2AnsPulse,
                    durPulses: 2,
                    off12: 0,
                    dur12: 24,
                    subHalf: 0,
                    ratio: g2RootRatio,
                    octaveMul: 2,
                    role: "verse_g2_dyad_answer",
                    gate: 2,
                    palm: false,
                    lyricProsody: false,
                    pair: barSeed,
                    chordStage: g2AnsCh,
                    nextChordStage: nxtChObj,
                    terminal: activeSongSec.terminal || "T1"
                  });
                }

                var mainPadDurP = halfSplitP > 0
                  ? halfSplitP
                  : Math.max(2, availP - stopTimeDrop - (hasBarAnticipation ? 1 : 0));
                events.push({
                  kind: "chord_pad",
                  mvt: sec.mvt,
                  secKind: sec.kind,
                  loud: sec.loud,
                  stemMask4: secMask4,
                  stemMask8: secMask8,
                  isFillBar: halfSplitP > 0 ? false : riffBar.isFillBar,
                  isSectionEndBar: halfSplitP > 0 ? false : isLastBarOfSec,
                  leadsIntoLoud: halfSplitP > 0 ? false : isLastBarBeforeLoud,
                  transitionMode: barTransMode,
                  barIn8: barIn8,
                  guitarBarRole: arcPlan.barRole,
                  chugRiserSteps: halfSplitP > 0 ? [] : arcPlan.chugRiserSteps,
                  verseArpMode: barVerseArpMode,
                  verseMicroGainPct: verseMicroGainPct,
                  verse2Evolved: verse2Evolved,
                  psiBassWalk: Boolean((verse2Evolved || verseBar4 === 3) && ixProfile.rhythmLevel >= 2),
                  grooveMode: riffBar.grooveMode || grooveMode,
                  l02AccentMask: Math.trunc(riffBar.l02AccentMask || 0),
                  l02ChugMask: Math.trunc(riffBar.l02ChugMask || 0),
                  dottedBounceMask: barDottedMask,
                  stopTimeDrop: halfSplitP > 0 ? 0 : (stopTimeDrop || (hasBarAnticipation ? 1 : 0)),
                  chordChangesNextBar: halfSplitP > 0 ? true : chordChangesNextBar,
                  phraseIdx: phIdxC,
                  pulse: pStartC,
                  durPulses: mainPadDurP,
                  chordStage: chObj,
                  nextChordStage: halfSplitP > 0 ? splitChObj : nxtChObj
                });
                if (halfSplitP > 0) {
                  var secondHalfDurP = Math.max(1, availP - halfSplitP - (hasBarAnticipation ? 1 : 0));
                  events.push({
                    kind: "chord_pad",
                    mvt: sec.mvt,
                    secKind: sec.kind,
                    loud: sec.loud,
                    stemMask4: secMask4,
                    stemMask8: secMask8,
                    isFillBar: riffBar.isFillBar,
                    isSectionEndBar: isLastBarOfSec,
                    leadsIntoLoud: isLastBarBeforeLoud,
                    transitionMode: barTransMode,
                    barIn8: barIn8,
                    guitarBarRole: arcPlan.barRole,
                    chugRiserSteps: [],
                    verseArpMode: barVerseArpMode,
                    verseMicroGainPct: verseMicroGainPct,
                    verse2Evolved: verse2Evolved,
                    psiBassWalk: Boolean((verse2Evolved || verseBar4 === 3) && ixProfile.rhythmLevel >= 2),
                    grooveMode: riffBar.grooveMode || grooveMode,
                    l02AccentMask: Math.trunc(riffBar.l02AccentMask >>> halfSplitP),
                    l02ChugMask: Math.trunc(riffBar.l02ChugMask >>> halfSplitP),
                    dottedBounceMask: Math.trunc(barDottedMask >>> halfSplitP),
                    stopTimeDrop: hasBarAnticipation ? 1 : 0,
                    chordChangesNextBar: chordChangesNextBar,
                    phraseIdx: phIdxC,
                    pulse: pStartC + halfSplitP,
                    durPulses: secondHalfDurP,
                    chordStage: splitChObj,
                    nextChordStage: nxtChObj
                  });
                }
                if (hasBarAnticipation) {
                  // Synchronized 1-Pulse Band Push: chord & bass push onto nxtChObj together with lead (0 old-chord cross-relation!)
                  events.push({
                    kind: "chord_pad",
                    mvt: sec.mvt,
                    secKind: sec.kind,
                    loud: sec.loud,
                    stemMask4: secMask4,
                    stemMask8: secMask8,
                    isFillBar: false,
                    stopTimeDrop: 0,
                    phraseIdx: phIdxC,
                    pulse: pStartC + availP - 1,
                    durPulses: 1,
                    chordStage: nxtChObj,
                    nextChordStage: nxtChObj
                  });
                }

                var FILL_DIR_TAGS_8 = ["Tick-3 Fill !", "Psi_d Swell !", "AMMANN 3:2 !", "L01 Accel !", "Chug Build !", "Pick-Scrape !", "Linear 3x !", "Fdbk Bloom !"];
                var orbInfo = mOps.encodeOrbit53(barSeed[0], barSeed[1]);
                phrases.push({
                  idx: phIdxC + 1,
                  mvt: sec.mvt,
                  secKind: sec.kind,
                  loud: sec.loud,
                  stemMask4: secMask4,
                  stemMask8: secMask8,
                  isFillBar: riffBar.isFillBar,
                  isSectionEndBar: isLastBarOfSec,
                  leadsIntoLoud: isLastBarBeforeLoud,
                  transitionMode: barTransMode,
                  barIn8: barIn8,
                  guitarBarRole: arcPlan.barRole,
                  grooveMode: riffBar.grooveMode || grooveMode,
                  l02AccentMask: Math.trunc(riffBar.l02AccentMask || 0),
                  l02ChugMask: Math.trunc(riffBar.l02ChugMask || 0),
                  twinSeed: riffBar.twinSeed || null,
                  stopTimeDrop: stopTimeDrop,
                  mvtLabel: sec.label,
                  seed: barSeed,
                  dir: riffBar.isFillBar
                    ? (FILL_DIR_TAGS_8[barTransMode & 7] || "Tick-3 Fill !")
                    : (arcPlan.barRole === "flare_ap"
                        ? "A' Flare *"
                        : (arcPlan.barRole === "tie_b1"
                            ? "Bar-4 Tie ->"
                            : (grooveMode === "iso_lrad_counter"
                                ? (barInCycle === 1 ? "Iso-L_rad Ψ ↑" : "Iso-L_rad Φ ∥")
                                : ((grooveMode === "l02_hybrid" || grooveMode === "l02_raw_walk")
                                    ? (barInCycle === 1 ? "Ψ_d L_rad ↑" : "Φ_s L_rad ↓")
                                    : (barInCycle === 1 ? "Ψ_d Ans ↑" : "Φ_s Riff ↓"))))),
                  crcV2: orbInfo.crcV2,
                  dSnap: orbInfo.dSnap,
                  lRad: orbInfo.lRad,
                  startPulse: pStartC,
                  pulses: availP,
                  chordRoman: chObj.roman,
                  chordLabel: chObj.label,
                  chordStage: chObj,
                  bassLabel: chObj.roman + " (" + chObj.rootNum + ":" + chObj.rootDen + ")",
                  tapeStr: orbInfo.formatted,
                  songMeta: activeSongSec
                });

                curPulse += availP;
                localBarIdx++;
              }

              mvtBoundaries.push({
                mvt: sec.mvt,
                secIdx: sec.secIdx,
                kind: sec.kind,
                loud: sec.loud,
                bars: secBars,
                stemMask4: secMask4,
                stemMask8: secMask8,
                color: sec.color,
                label: sec.label,
                progSummary: sectionProgressions[sc].summary,
                startPulse: secStart,
                endPulse: curPulse
              });
            }
          } else {
            var mvtNames = [
              "I. (2,-1)\\ Verse",
              "II. (-4,3)? Chorus",
              "III. (10,-7)? Bridge",
              "IV. (-7,5)% Coda"
            ];

            // Conserve 4-movement L01 budgets with >= 4 pulses/movement when targetPulses >= 16
            if (targetPulses >= 16) {
              var mCurSum = 0;
              for (var mi = 0; mi < 4; mi++) {
                if (mvtBudgets[mi] < 4) mvtBudgets[mi] = 4;
                mCurSum += mvtBudgets[mi];
              }
              while (mCurSum > targetPulses) {
                var mBest = -1, mMax = 4;
                for (var mj = 0; mj < 4; mj++) {
                  if (mvtBudgets[mj] > mMax) { mMax = mvtBudgets[mj]; mBest = mj; }
                }
                if (mBest < 0) break;
                mvtBudgets[mBest] -= 1;
                mCurSum -= 1;
              }
              while (mCurSum < targetPulses) {
                mvtBudgets[0] += 1;
                mCurSum += 1;
              }
            }

            for (var mvt = 0; mvt < 4; mvt++) {
              var budget = Math.max(1, mvtBudgets[mvt]);
              var mvtStart = curPulse;
              var mvtEndTarget = mvtStart + budget;
              var localPhraseIdx = 0;

              var activeSongForMvt = songs[mvt % songs.length];
              var baseProg = customProgSeed || activeSongForMvt.progSeed || [-3, 10];
              var secProgSeed = transformSectionProgSeedZ2(baseProg, mvt, bridgeMode);
              var compiledProg = progOps.compileChordProgression(secProgSeed, 0);
              var mvtChords = (mvt === 3 && compiledProg.chords.length > 3)
                ? compiledProg.chords.slice(compiledProg.chords.length - 3)
                : compiledProg.chords;
              sectionProgressions.push({
                mvt: mvt,
                mvtLabel: mvtNames[mvt],
                progSeed: secProgSeed,
                summary: mvtChords.map(function (c) { return c.roman; }).join(" → "),
                chords: mvtChords
              });

              var primaryMotif = customRiffSeed || activeSongForMvt.seeds[0] || [7, 5];
              var answerMotif  = activeSongForMvt.seeds[1] || [5, 4];

              while (curPulse < mvtEndTarget) {
                var chordObj = mvtChords[localPhraseIdx % mvtChords.length];
                var nextChordObj = mvtChords[(localPhraseIdx + 1) % mvtChords.length];
                var baseMotif = ((localPhraseIdx & 1) === 0) ? primaryMotif : answerMotif;
                var seedPair = applyMovementAlgebraZ2(baseMotif, mvt, localPhraseIdx, bridgeMode);
                var syr = mOps.encodeOrbit53(seedPair[0], seedPair[1]);

                var reverseDir = (mvt === 2) ? true : ((localPhraseIdx & 1) === 1);
                var orderedStates = [];
                if (reverseDir) {
                  for (var rs = syr.states.length - 1; rs >= 0; rs--) orderedStates.push(syr.states[rs]);
                } else {
                  for (var fs = 0; fs < syr.states.length; fs++) orderedStates.push(syr.states[fs]);
                }

                var pStart = curPulse;
                var phraseIdxNum = phrases.length;

                for (var stI = 0; stI < orderedStates.length; stI++) {
                  if (curPulse >= mvtEndTarget) break;
                  var stObj = orderedStates[stI];
                  var pw = Math.min(mOps.gatePulseWeight(stObj.op, useLrad), mvtEndTarget - curPulse);
                  var isLastInPhrase = (stI === orderedStates.length - 1) || (curPulse + pw >= mvtEndTarget);
                  events.push({
                    kind: "lead",
                    mvt: mvt,
                    phraseIdx: phraseIdxNum,
                    pulse: curPulse,
                    durPulses: pw,
                    op: stObj.op,
                    pair: [stObj.pair[0], stObj.pair[1]],
                    chordStage: chordObj,
                    nextChordStage: nextChordObj,
                    bassRatio: [chordObj.rootNum, chordObj.rootDen * 2],
                    isPhraseHead: (stI === 0),
                    isPhraseTail: isLastInPhrase,
                    terminal: activeSongForMvt.terminal
                  });
                  curPulse += pw;
                }

                var phrasePulses = curPulse - pStart;
                events.push({
                  kind: "chord_pad",
                  mvt: mvt,
                  phraseIdx: phraseIdxNum,
                  pulse: pStart,
                  durPulses: Math.max(2, phrasePulses),
                  chordStage: chordObj,
                  nextChordStage: nextChordObj
                });

                phrases.push({
                  idx: phraseIdxNum + 1,
                  mvt: mvt,
                  mvtLabel: mvtNames[mvt],
                  seed: seedPair,
                  dir: reverseDir ? "Ψ_d ↑" : "Φ_s ↓",
                  crcV2: syr.crcV2,
                  dSnap: syr.dSnap,
                  lRad: syr.lRad,
                  startPulse: pStart,
                  pulses: phrasePulses,
                  chordRoman: chordObj.roman,
                  chordLabel: chordObj.label,
                  chordStage: chordObj,
                  bassLabel: chordObj.roman + " (" + chordObj.rootNum + ":" + chordObj.rootDen + ")",
                  tapeStr: syr.formatted,
                  songMeta: activeSongForMvt
                });
                localPhraseIdx++;
              }
              mvtBoundaries.push({
                mvt: mvt,
                label: mvtNames[mvt],
                progSummary: sectionProgressions[mvt].summary,
                startPulse: mvtStart,
                endPulse: curPulse
              });
            }
          }

          var homeProgFinal = progOps.compileChordProgression(
            customProgSeed || songs[songs.length - 1].progSeed || [-3, 10],
            genreCfg ? genreCfg.voicingMode : 0
          );
          var finalTonicStage = homeProgFinal.chords[homeProgFinal.chords.length - 1];
          var lastTerm = songs[songs.length - 1].terminal || "T1";
          events.push({
            kind: "finale",
            mvt: 3,
            loud: Boolean(useCyclicRiff),
            phraseIdx: Math.max(0, phrases.length - 1),
            pulse: curPulse,
            durPulses: 4,
            op: 7,
            pair: [0, 0],
            chordStage: finalTonicStage,
            bassRatio: [1, 2],
            isPhraseHead: true,
            terminal: lastTerm
          });
          var totalPulsesActual = curPulse + 4;

          // Zero-Letter ZLQ-12 Recursive Song Score Tape (0 [A-Za-z], <= 3 ':'/line, verbatim '\' preserved!)
          var homeSeed = customProgSeed || songs[0].progSeed || [-3, 10];
          var zLines = [
            "[ _ (" + phrases.length + "," + totalPulsesActual + ") * (" + bpm + "," + genreCode29 + ") : (2,-1)\\ == (" + mvtBudgets[0] + "," + mvtBudgets[1] + ") & (-7,5)% == (" + mvtBudgets[2] + "," + mvtBudgets[3] + ") => # @ (" + homeSeed[0] + "," + homeSeed[1] + ") ]"
          ];
          var pChunk = [];
          for (var pi = 0; pi < phrases.length; pi++) {
            var ph = phrases[pi];
            var dSym = ph.isFillBar ? "!" : (ph.dir.indexOf("↑") >= 0 ? "^" : ">");
            pChunk.push(dSym + "(" + ph.seed[0] + "," + ph.seed[1] + ")");
            if (pChunk.length === 6 || pi === phrases.length - 1) {
              var g1 = pChunk.slice(0, 3).join(" -> ");
              var g2 = pChunk.slice(3).join(" -> ");
              var body = g2 ? (g1 + " : " + g2) : g1;
              zLines.push("[ " + body + (pi === phrases.length - 1 ? " : -> # @ (0,0) . ]" : " -> \\ $ (0,0) ]"));
              pChunk = [];
            }
          }

          var leadSong = songs[0];
          var titleStr = songs.length === 1
            ? leadSong.title
            : ("Chained Suite (" + songs.map(function (s) { return s.num; }).join(" → ") + ")");

          var compiledPlan = {
            title: titleStr,
            songs: songs,
            bpm: bpm,
            pulseMs: pulseMs,
            barLen: barLen,
            timeSig: effTimeSig,
            timeSigLabel: timeSigLabel,
            totalBars: totalBars,
            songForm: activeFormId,
            songFormTitle: activeFormMeta.shortTitle,
            generatorSeedU32: genSeedU32,
            drumPocketVariant: drumPocketVariant,
            harmonicRhythmSummary: hrModesUsed.length > 0 ? hrModesUsed.join("+") : "driving_1bar",
            targetPulses: targetPulses,
            totalPulses: totalPulsesActual,
            genreCode29: genreCode29,
            gravityCode16: gravityCode16,
            producerCode12: producerCode12,
            arrangerCode12: arrangerCode12,
            writersRoomCode12: writersRoomCode12,
            writersRoom: writersPlan,
            ixCode12: ixProfile.effectiveCode,
            ixHex: ixProfile.effectiveHex,
            ixProfile: ixProfile,
            verseArpMode: arrCfg.verseArpMode,
            phraseArc8Mode: arrCfg.phraseArc8Mode,
            fillExplicit: fillExplicit,
            genreId: String(spec.genreId || (songs[0] && songs[0].genreId) || ""),
            transitionMode: planTransMode,
            grooveMode: grooveMode,
            useCyclicRiff: useCyclicRiff,
            mvtBudgets: mvtBudgets,
            mvtBoundaries: mvtBoundaries,
            sectionProgressions: sectionProgressions,
            homeProgSummary: sectionProgressions[0] ? sectionProgressions[0].summary : "vi → IV → V → i",
            phrases: phrases,
            events: events,
            z12Packet: zLines.join("\n")
          };
          var baselineCode12 = (typeof spec.baselineCode12 === "number" && spec.baselineCode12 >= 24576 && spec.baselineCode12 < 28672)
            ? Math.trunc(spec.baselineCode12)
            : bxOps.encodeBx12(bxOps.BASELINE_PRESETS_6[0].spec);
          var bxDecPlan = bxOps.decodeBx12(baselineCode12);
          var producedPlan = prodOps.produceSongPlan(compiledPlan, producerCode12, genreCode29);
          var stabilizedPlan = interestOps.stabilizeSongInterest(
            producedPlan,
            baselineCode12,
            (spec.generatorSeedU32 || 2654435769) ^ (ixProfile.mutationSaltU32 || 0),
            hasExplicitIx12 || (spec.tasteState && spec.tasteState.voteCount > 0) ? ixProfile.effectiveCode : undefined
          );
          if (useCyclicRiff && Array.isArray(stabilizedPlan.phrases) && stabilizedPlan.phrases.length > 0) {
            var orbitSeed = customRiffSeed || (songs[0] && songs[0].seeds && songs[0].seeds[0]) || [17, 12];
            // Ensure full-length preset songs (>= 45 s) ALSO get varied Intro/Outro archetypes rather than 100% unison_ritard_stabs!
            var effOrbitSeedU32 = genSeedU32 > 0
              ? genSeedU32
              : (durSec >= 45 ? (((Math.abs(orbitSeed[0]) * 2246822519 + Math.abs(orbitSeed[1]) * 3266489917 + totalBars * 40503) >>> 0) || 2654435769) : 0);
            var bandOrbit = bandOps.compileSongTensionOrbit(stabilizedPlan.phrases, orbitSeed, stabilizedPlan.genreId, bxDecPlan.chorusCymbalEnergy, effOrbitSeedU32, stabilizedPlan.songForm);
            stabilizedPlan.bandOrbit = bandOrbit;
            var outroArchPlan = "unison_ritard_stabs";
            var introArchPlan = "lone_motif_flam_slam";
            var finalOutroBarIdx = -1;
            var finalOutroStage = "none";
            var finalOutroPulses = null;
            for (var boi = 0; boi < bandOrbit.length; boi++) {
              var bo = bandOrbit[boi];
              var phTarget = stabilizedPlan.phrases[boi];
              if (!bo || !phTarget) continue;
              if (bo.outroArchetype) outroArchPlan = bo.outroArchetype;
              if (bo.introArchetype) introArchPlan = bo.introArchetype;
              phTarget.timeSig = effTimeSig;
              phTarget.lRadOrbit = bo.lRad;
              phTarget.preloadOrbitBps = bo.preloadBps;
              phTarget.guitar2Mode = bo.guitar2Mode;
              phTarget.crashRideMode = bo.crashRideMode;
              phTarget.introArchetype = bo.introArchetype || introArchPlan;
              phTarget.introStage = bo.introStage || "none";
              if (phTarget.secKind === "intro" && bo.introStemMask4 > 0) {
                phTarget.stemMask4 = bo.introStemMask4;
                phTarget.stemMask8 = bo.introStemMask8 > 0
                  ? bo.introStemMask8
                  : ((bo.introStemMask4 & 15) | ((bo.introStemMask4 & 2) ? 16 : 0));
                if (bo.introStage === "lone_motif_flam_slam" || bo.introStage === "cello_noir_swell" || bo.introStage === "clean_palm_pluck_pickup") {
                  phTarget.loud = false;
                } else if (bo.introStage === "octave_dyad_halftime_drop") {
                  phTarget.loud = (bo.introStemMask4 === 15);
                }
              }
              phTarget.outroArchetype = bo.outroArchetype || outroArchPlan;
              phTarget.outroStage = bo.outroStage;
              phTarget.outroStabPulses = bo.outroStabPulses;
              phTarget.bypassKeysLfoChorus = bo.bypassKeysLfoChorus;
              phTarget.phaserSectionEligible = bo.phaserSectionEligible;
              if (bo.outroStage === "quiet_clean_deconstruct" || bo.outroStage === "chamber_cello_fade" || bo.outroStage === "organ_tube_letring" || bo.outroStage === "bass_groove_stripdown" || bo.outroStage === "pedal_drone_fade") {
                phTarget.loud = false;
                if (bo.outroStage === "chamber_cello_fade") { phTarget.stemMask4 = 3; phTarget.stemMask8 = 19; }
                else if (bo.outroStage === "bass_groove_stripdown") { phTarget.stemMask4 = 12; phTarget.stemMask8 = 12; }
              }
              if (phTarget.secKind === "outro") {
                finalOutroBarIdx = boi;
                finalOutroStage = bo.outroStage;
                if (bo.outroStage === "unison_ritard_stabs") {
                  finalOutroPulses = bo.outroStabPulses || bandOps.getOutroUnisonStabPulses(phTarget.pulses, effTimeSig);
                  phTarget.outroStabPulses = finalOutroPulses;
                } else if (bo.outroStage === "descending_cadence_walk") {
                  finalOutroPulses = bo.outroStabPulses || bandOps.getOutroWalkdownPulses(phTarget.pulses, effTimeSig);
                  phTarget.outroStabPulses = finalOutroPulses;
                } else if (bo.outroStage === "riff_breakdown_choke") {
                  finalOutroPulses = bo.outroStabPulses;
                }
              }
            }
            stabilizedPlan.outroArchetype = outroArchPlan;
            stabilizedPlan.introArchetype = introArchPlan;
            for (var evi = 0; evi < stabilizedPlan.events.length; evi++) {
              var evP = stabilizedPlan.events[evi];
              if (evP.kind === "finale") {
                evP.outroArchetype = outroArchPlan;
              } else if (evP.phraseIdx !== undefined && stabilizedPlan.phrases[evP.phraseIdx] && bandOrbit[evP.phraseIdx]) {
                var phSync = stabilizedPlan.phrases[evP.phraseIdx];
                var boEv = bandOrbit[evP.phraseIdx];
                if (!evP.g2VerseAnswer) {
                  evP.stemMask4 = phSync.stemMask4;
                  evP.stemMask8 = phSync.stemMask8 !== undefined ? phSync.stemMask8 : ((phSync.stemMask4 & 15) | 240);
                }
                evP.loud = phSync.loud;
                if (evP.kind === "chord_pad") {
                  evP.guitar2Mode = boEv.guitar2Mode;
                  evP.introStage = phSync.introStage || "none";
                  evP.outroArchetype = boEv.outroArchetype || outroArchPlan;
                  evP.outroStage = boEv.outroStage;
                  evP.outroStabPulses = phSync.outroStabPulses;
                  evP.bypassKeysLfoChorus = boEv.bypassKeysLfoChorus;
                } else if (evP.kind === "riff_note" && phSync.introStage === "octave_dyad_halftime_drop" && !phSync.loud) {
                  evP.octaveMul = 2;
                  evP.palm = false;
                }
              }
            }
            // Final Outro Bar Lead Shaping across all 6 Band Outro Archetypes (-> #@(0,0))!
            if (finalOutroBarIdx >= 0 && !lyricTokens) {
              var finPh = stabilizedPlan.phrases[finalOutroBarIdx];
              var keptEvents = [];
              for (var ke = 0; ke < stabilizedPlan.events.length; ke++) {
                var candEv = stabilizedPlan.events[ke];
                if (candEv.kind === "riff_note" && candEv.phraseIdx === finalOutroBarIdx) continue;
                if (candEv.kind === "riff_note" && stabilizedPlan.phrases[candEv.phraseIdx] && (stabilizedPlan.phrases[candEv.phraseIdx].outroStage === "quiet_clean_deconstruct" || stabilizedPlan.phrases[candEv.phraseIdx].outroStage === "chamber_cello_fade" || stabilizedPlan.phrases[candEv.phraseIdx].outroStage === "organ_tube_letring")) {
                  candEv.loud = false;
                  candEv.palm = false;
                }
                keptEvents.push(candEv);
              }
              var finMask8 = finPh.stemMask8 !== undefined ? (finPh.stemMask8 & 255) : ((finPh.stemMask4 & 15) | 240);
              if (finalOutroStage === "unison_ritard_stabs" && Array.isArray(finalOutroPulses)) {
                var stabRatios = [[1, 1], [3, 2], [1, 1], [1, 1]];
                for (var usi = 0; usi < finalOutroPulses.length; usi++) {
                  var usp = finalOutroPulses[usi];
                  if (usp >= finPh.pulses) continue;
                  var nxtUsp = (usi + 1 < finalOutroPulses.length) ? finalOutroPulses[usi + 1] : finPh.pulses;
                  keptEvents.push({
                    kind: "riff_note", mvt: finPh.mvt, secKind: "outro", loud: true,
                    stemMask4: finPh.stemMask4, stemMask8: finMask8, phraseIdx: finalOutroBarIdx,
                    pulse: finPh.startPulse + usp, relPulse: usp,
                    durPulses: Math.max(1, Math.min(2, nxtUsp - usp)),
                    ratio: stabRatios[usi % stabRatios.length],
                    octaveMul: 1,
                    role: "outro_unison_stab", gate: 2, palm: false,
                    pair: finPh.seed, chordStage: finPh.chordStage, nextChordStage: finPh.chordStage, terminal: "T1"
                  });
                }
              } else if (finalOutroStage === "riff_breakdown_choke") {
                var chkOut = bandOps.getOutroChugChokePulses(finPh.pulses);
                for (var chi = 0; chi < chkOut.chugs.length; chi++) {
                  var chP = chkOut.chugs[chi];
                  if (chP >= finPh.pulses) continue;
                  keptEvents.push({
                    kind: "riff_note", mvt: finPh.mvt, secKind: "outro", loud: true,
                    stemMask4: finPh.stemMask4, stemMask8: finMask8, phraseIdx: finalOutroBarIdx,
                    pulse: finPh.startPulse + chP, relPulse: chP, durPulses: 1,
                    ratio: [1, 1], octaveMul: 1, role: "outro_chug_choke", gate: 1, palm: true,
                    chugRiserStep: 4 + chi,
                    pair: finPh.seed, chordStage: finPh.chordStage, nextChordStage: finPh.chordStage, terminal: "T1"
                  });
                }
                if (chkOut.chokePulse < finPh.pulses) {
                  keptEvents.push({
                    kind: "riff_note", mvt: finPh.mvt, secKind: "outro", loud: true,
                    stemMask4: finPh.stemMask4, stemMask8: finMask8, phraseIdx: finalOutroBarIdx,
                    pulse: finPh.startPulse + chkOut.chokePulse, relPulse: chkOut.chokePulse, durPulses: 1,
                    ratio: [3, 2], octaveMul: 1, role: "outro_choke_slam", gate: 2, palm: false,
                    pair: finPh.seed, chordStage: finPh.chordStage, nextChordStage: finPh.chordStage, terminal: "T1"
                  });
                }
              } else if (finalOutroStage === "descending_cadence_walk" && Array.isArray(finalOutroPulses)) {
                var isMinFin = Boolean(finPh.chordStage && finPh.chordStage.minor);
                var walkRatios = [isMinFin ? [8, 5] : [3, 2], [4, 3], [9, 8], [1, 1]];
                for (var wki = 0; wki < finalOutroPulses.length; wki++) {
                  var wkp = finalOutroPulses[wki];
                  if (wkp >= finPh.pulses) continue;
                  var nxtWkp = (wki + 1 < finalOutroPulses.length) ? finalOutroPulses[wki + 1] : finPh.pulses;
                  keptEvents.push({
                    kind: "riff_note", mvt: finPh.mvt, secKind: "outro", loud: true,
                    stemMask4: finPh.stemMask4, stemMask8: finMask8, phraseIdx: finalOutroBarIdx,
                    pulse: finPh.startPulse + wkp, relPulse: wkp,
                    durPulses: Math.max(1, Math.min(2, nxtWkp - wkp)),
                    ratio: walkRatios[Math.min(walkRatios.length - 1, wki)],
                    octaveMul: 1, role: "outro_cadence_walk", gate: 2, palm: false,
                    pair: finPh.seed, chordStage: finPh.chordStage, nextChordStage: finPh.chordStage, terminal: "T1"
                  });
                }
              } else if (finalOutroStage === "quiet_clean_deconstruct" || finalOutroStage === "chamber_cello_fade" || finalOutroStage === "organ_tube_letring") {
                var halfOutP = Math.max(2, Math.trunc(finPh.pulses / 2));
                keptEvents.push({
                  kind: "riff_note", mvt: finPh.mvt, secKind: "outro", loud: false,
                  stemMask4: finPh.stemMask4, stemMask8: finMask8, phraseIdx: finalOutroBarIdx,
                  pulse: finPh.startPulse, relPulse: 0, durPulses: halfOutP,
                  ratio: [3, 2], octaveMul: 2, role: "outro_clean_bell", gate: 1, palm: false,
                  pair: finPh.seed, chordStage: finPh.chordStage, nextChordStage: finPh.chordStage, terminal: "T1"
                });
                if (halfOutP < finPh.pulses) {
                  keptEvents.push({
                    kind: "riff_note", mvt: finPh.mvt, secKind: "outro", loud: false,
                    stemMask4: finPh.stemMask4, stemMask8: finMask8, phraseIdx: finalOutroBarIdx,
                    pulse: finPh.startPulse + halfOutP, relPulse: halfOutP, durPulses: finPh.pulses - halfOutP,
                    ratio: [1, 1], octaveMul: 2, role: "outro_clean_bell", gate: 1, palm: false,
                    pair: finPh.seed, chordStage: finPh.chordStage, nextChordStage: finPh.chordStage, terminal: "T1"
                  });
                }
              } else if (finalOutroStage === "pedal_drone_fade") {
                keptEvents.push({
                  kind: "riff_note", mvt: finPh.mvt, secKind: "outro", loud: false,
                  stemMask4: finPh.stemMask4, stemMask8: finMask8, phraseIdx: finalOutroBarIdx,
                  pulse: finPh.startPulse, relPulse: 0, durPulses: finPh.pulses,
                  ratio: [1, 1], octaveMul: 2, role: "outro_drone_bloom", gate: 2, palm: false,
                  pair: finPh.seed, chordStage: finPh.chordStage, nextChordStage: finPh.chordStage, terminal: "T1"
                });
              } else if (finalOutroStage === "double_time_drum_flurry") {
                var blitzRatios = [[1, 1], [9, 8], (finPh.chordStage && finPh.chordStage.minor) ? [6, 5] : [5, 4], [3, 2]];
                for (var bzi = 0; bzi < finPh.pulses; bzi += 2) {
                  var bzStep = Math.min(blitzRatios.length - 1, bzi >> 1);
                  keptEvents.push({
                    kind: "riff_note", mvt: finPh.mvt, secKind: "outro", loud: true,
                    stemMask4: finPh.stemMask4, stemMask8: finMask8, phraseIdx: finalOutroBarIdx,
                    pulse: finPh.startPulse + bzi, relPulse: bzi, durPulses: Math.min(2, finPh.pulses - bzi),
                    ratio: blitzRatios[bzStep], octaveMul: bzStep === blitzRatios.length - 1 ? 2 : 1,
                    role: "outro_flurry_climb", gate: 2, palm: false,
                    pair: finPh.seed, chordStage: finPh.chordStage, nextChordStage: finPh.chordStage, terminal: "T1"
                  });
                }
              }
              keptEvents.sort(function (a, b) {
                if (a.pulse !== b.pulse) return a.pulse - b.pulse;
                return a.kind === "chord_pad" ? -1 : (b.kind === "chord_pad" ? 1 : 0);
              });
              stabilizedPlan.events = keptEvents;
            }
            var hxPlanOps = getHarmonySoloOps();
            var hxSpecCode = (typeof spec.hxCode12 === "number" && spec.hxCode12 >= 65536 && spec.hxCode12 < 69632)
              ? Math.trunc(spec.hxCode12)
              : 0;
            if (hxPlanOps && hxSpecCode >= 65536) {
              var harmBiasVal = (spec.tasteState && spec.tasteState.partBias && typeof spec.tasteState.partBias.harm === "number")
                ? Math.trunc(spec.tasteState.partBias.harm)
                : 0;
              hxPlanOps.planHarmonySoloLayer(stabilizedPlan, hxSpecCode, {
                melodyHookLevel: ixProfile.melodyHookLevel,
                harmBias: harmBiasVal
              });
            }
            var lvPlanOps = getLeadVocalOps();
            var lvSpecCode = (typeof spec.lvCode12 === "number" && spec.lvCode12 >= 69632 && spec.lvCode12 < 73728)
              ? Math.trunc(spec.lvCode12)
              : 0;
            if (lvPlanOps && lvSpecCode >= 69632) {
              var voxBiasVal = (spec.tasteState && spec.tasteState.partBias && typeof spec.tasteState.partBias.vocals === "number")
                ? Math.trunc(spec.tasteState.partBias.vocals)
                : 0;
              var lvPlanned = lvPlanOps.planLeadVocalLayer(stabilizedPlan, lvSpecCode, { voxBias: voxBiasVal });
              if (lvPlanned && lvPlanned.active) {
                for (var lvpI = 0; lvpI < stabilizedPlan.phrases.length; lvpI++) {
                  stabilizedPlan.phrases[lvpI].lvActiveInBar = Boolean(lvPlanned.activeBarMask && lvPlanned.activeBarMask[lvpI]);
                  stabilizedPlan.phrases[lvpI].lvBreathingTail = Boolean(lvPlanned.breathingTailMask && lvPlanned.breathingTailMask[lvpI]);
                }
                for (var lveI = 0; lveI < stabilizedPlan.events.length; lveI++) {
                  var evLv = stabilizedPlan.events[lveI];
                  if (evLv && evLv.kind === "chord_pad" && evLv.phraseIdx !== undefined) {
                    var pLv = Math.trunc(evLv.phraseIdx);
                    evLv.lvActiveInBar = Boolean(lvPlanned.activeBarMask && lvPlanned.activeBarMask[pLv]);
                    evLv.lvBreathingTail = Boolean(lvPlanned.breathingTailMask && lvPlanned.breathingTailMask[pLv]);
                  }
                }
              }
            }
          }
          return stabilizedPlan;
        }

        function decodeSongPhraseSeeds(planOrZ12) {
          if (typeof planOrZ12 === "string") {
            var outZ = [];
            var rx = /([\^>!])\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g;
            var m;
            while ((m = rx.exec(planOrZ12)) !== null) {
              outZ.push([parseInt(m[2], 10), parseInt(m[3], 10)]);
            }
            return outZ;
          }
          if (!planOrZ12 || !Array.isArray(planOrZ12.phrases)) return [];
          var out = [];
          for (var i = 0; i < planOrZ12.phrases.length; i++) {
            out.push([planOrZ12.phrases[i].seed[0], planOrZ12.phrases[i].seed[1]]);
          }
          return out;
        }

        function buildClaveWordForSong(presetName) {
          if (presetName === "iter1") return prngOps.buildAmmannWord(1);
          if (presetName === "iter2") return prngOps.buildAmmannWord(2);
          if (presetName === "iter3") return prngOps.buildAmmannWord(3);
          if (presetName === "s30")   return prngOps.buildAmmannWord(4).slice(0, 29);
          return prngOps.AMMANN_239.slice(0, 32);
        }

        // Chord-Consonance Sub-Bass Guard: prevents <148c semitone/neutral-3rd rubs (e.g. 5:4 bass under 6:5 minor chord) & non-chordal tritones
        function guardBassPitchTenths(candBassTIn, rootBassTIn, chStIn) {
          var rootT = Math.max(180, Math.trunc(rootBassTIn || 735));
          var candT = Math.max(180, Math.trunc(candBassTIn || rootT));
          if (candT === rootT) return candT;
          var ch = chStIn || { rootNum: 1, rootDen: 1, minor: false };
          var ivs = (Array.isArray(ch.intervals) && ch.intervals.length > 0)
            ? ch.intervals
            : (ch.minor ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]]);
          function checkCandidateOk(testT) {
            var fRel = mOps.foldOctaveRatio(testT, rootT);
            var cCents = mOps.centsTenthsFromRatio(fRel[0], fRel[1]);
            var minDist = 12000;
            var hasRub = false;
            var dRoot = Math.min(cCents, 12000 - cCents);
            for (var k = 0; k < ivs.length; k++) {
              var ivF = mOps.foldOctaveRatio(ivs[k][0], ivs[k][1]);
              var ivC = mOps.centsTenthsFromRatio(ivF[0], ivF[1]);
              var d = Math.abs(cCents - ivC);
              if (d > 6000) d = 12000 - d;
              if (d < minDist) minDist = d;
              if (d >= 140 && d <= 1480) hasRub = true;
            }
            if (minDist < 140) return true; // Exact active chord tone!
            if (hasRub) return false;
            if (dRoot >= 5550 && dRoot <= 6450) return false; // Non-chordal tritone mud in sub-bass
            return true;
          }
          if (checkCandidateOk(candT)) return candT;
          var fifthCand = Math.trunc((rootT * 3) / 2);
          if (checkCandidateOk(fifthCand)) return fifthCand;
          return rootT;
        }

        function mixOverdubSlabsInto(dstL, dstR, totalS, slabs, chanMixPct) {
          if (!dstL || !dstR || !Array.isArray(slabs) || !slabs.length || chanMixPct <= 0) return;
          for (var i = 0; i < slabs.length; i++) {
            var sl = slabs[i];
            var seg = sl.seg;
            if (!seg || !seg.pcmL || !seg.pcmR) continue;
            var s0 = sl.startSample;
            if (s0 < 0 || s0 >= totalS) continue;
            var effPct = Math.max(sl.minPct, Math.min(sl.maxPct, Math.trunc((sl.basePct * chanMixPct * sl.scale) / 10000)));
            var maxK = Math.min(seg.pcmL.length, totalS - s0);
            if (sl.haas18) {
              for (var hk = 0; hk < maxK; hk++) {
                dstL[s0 + hk] += Math.trunc((seg.pcmL[hk] * effPct) / 100);
                var rIdx = s0 + hk + 18;
                if (rIdx < totalS) dstR[rIdx] += Math.trunc((seg.pcmR[hk] * effPct) / 100);
              }
            } else {
              for (var k = 0; k < maxK; k++) {
                dstL[s0 + k] += Math.trunc((seg.pcmL[k] * effPct) / 100);
                dstR[s0 + k] += Math.trunc((seg.pcmR[k] * effPct) / 100);
              }
            }
          }
        }

        function renderSongPlanInt24(plan, opts) {
          var t0 = Date.now();
          var o = opts || {};
          var playLead = o.lead !== false;
          var playChords = o.chords !== false;
          var playBass = o.bass !== false;
          var playDrum = o.drum !== false;
          var playGtr2 = o.gtr2 !== false;
          var playHarm = o.harm !== false;
          var playLeadVox = o.leadvox !== false;
          var playBackupVox = o.backupvox !== false;
          var tonicHz = Math.trunc(o.tonicHz || 264);
          var tonicT = tonicHz * 10;
          var wMode = o.waveMode || "s20";
          var gBps = Math.trunc(o.gainBps || 7800);

          var genreCfg = plan.genreCode29 > 0 ? genreOps.decodeCartridge29(plan.genreCode29) : null;
          var useGenreDsp = Boolean(plan.useCyclicRiff && genreCfg);
          var rigMode = o.rigMode || "genre_native";
          var pianoComp = o.pianoComp || "auto";
          var pickupModeOpt = (o.pickupMode !== undefined && o.pickupMode >= 0) ? Math.trunc(o.pickupMode) : -1;
          var leadArtic = o.leadArtic || "head_on";
          var allowLeadVib = (leadArtic !== "head_on");
          var leadMixPct = Math.max(0, Math.min(180, Math.trunc(o.leadMixPct !== undefined ? o.leadMixPct : 100)));
          var keysMixPct = Math.max(0, Math.min(180, Math.trunc(o.keysMixPct !== undefined ? o.keysMixPct : 100)));
          var bassMixPct = Math.max(0, Math.min(180, Math.trunc(o.bassMixPct !== undefined ? o.bassMixPct : 100)));
          var drumMixPct = Math.max(0, Math.min(180, Math.trunc(o.drumMixPct !== undefined ? o.drumMixPct : 100)));
          var gtr2MixPct = Math.max(0, Math.min(180, Math.trunc(o.gtr2MixPct !== undefined ? o.gtr2MixPct : 100)));
          var harmMixPct = Math.max(0, Math.min(180, Math.trunc(o.harmMixPct !== undefined ? o.harmMixPct : 100)));
          var leadVoxMixPct = Math.max(0, Math.min(180, Math.trunc(o.leadVoxMixPct !== undefined ? o.leadVoxMixPct : 100)));
          var backupVoxMixPct = Math.max(0, Math.min(180, Math.trunc(o.backupVoxMixPct !== undefined ? o.backupVoxMixPct : 100)));
          var soloLiftOn = (o.soloLift !== false);
          if (leadMixPct === 0) playLead = false;
          if (keysMixPct === 0) playChords = false;
          if (bassMixPct === 0) playBass = false;
          if (drumMixPct === 0) playDrum = false;
          if (gtr2MixPct === 0) playGtr2 = false;
          if (harmMixPct === 0) playHarm = false;
          if (leadVoxMixPct === 0) playLeadVox = false;
          if (backupVoxMixPct === 0) playBackupVox = false;
          var core4BusCnt = (playLead ? 1 : 0) + (playChords ? 1 : 0) + (playBass ? 1 : 0) + (playDrum ? 1 : 0);
          var explicit8Opts = (o.gtr2 !== undefined || o.harm !== undefined || o.leadvox !== undefined || o.backupvox !== undefined);
          if (!explicit8Opts && core4BusCnt <= 1) {
            playGtr2 = playChords;
            playHarm = playLead;
            playLeadVox = playLead;
            playBackupVox = playChords;
          }
          var activeBusCount = (playLead ? 1 : 0) + (playChords ? 1 : 0) + (playBass ? 1 : 0) + (playDrum ? 1 : 0) +
            (playGtr2 ? 1 : 0) + (playHarm ? 1 : 0) + (playLeadVox ? 1 : 0) + (playBackupVox ? 1 : 0);
          var soloActive = Boolean(o.soloActive || activeBusCount === 1 || (!explicit8Opts && core4BusCnt === 1));
          var onlyStem = String(o._onlyStem || "");
          var rawPreBus = Boolean(o._rawPreBus);
          var collectOverdubSlabsOnly = (rawPreBus && onlyStem === "overdubs");
          var emitChords = playChords && (!onlyStem || onlyStem === "chords");
          var emitLead = playLead && (!onlyStem || onlyStem === "lead");
          var emitDrum = playDrum && (!onlyStem || onlyStem === "drums");
          var emitBass = playBass && (!onlyStem || onlyStem === "bass");
          var emitGtr2 = collectOverdubSlabsOnly || (playGtr2 && (!onlyStem || onlyStem === "gtr2"));
          var emitHarm = collectOverdubSlabsOnly || (playHarm && (!onlyStem || onlyStem === "harm"));
          var emitLeadVox = collectOverdubSlabsOnly || (playLeadVox && (!onlyStem || onlyStem === "leadvox"));
          var emitBackupVox = collectOverdubSlabsOnly || (playBackupVox && (!onlyStem || onlyStem === "backupvox"));
          var rigLocked = Boolean(o.rigLocked);
          var gwCode12 = (typeof o.gwCode12 === "number" && o.gwCode12 >= 77824 && o.gwCode12 < 81920)
            ? Math.trunc(o.gwCode12)
            : ((typeof plan.gwCode12 === "number" && plan.gwCode12 >= 77824 && plan.gwCode12 < 81920) ? Math.trunc(plan.gwCode12) : 0);
          var tfCode12 = (typeof o.tfCode12 === "number" && o.tfCode12 >= 86016 && o.tfCode12 < 90112)
            ? Math.trunc(o.tfCode12)
            : ((typeof plan.tfCode12 === "number" && plan.tfCode12 >= 86016 && plan.tfCode12 < 90112) ? Math.trunc(plan.tfCode12) : 0);
          var fsCode12 = (typeof o.fsCode12 === "number" && o.fsCode12 >= 94208 && o.fsCode12 < 98304)
            ? Math.trunc(o.fsCode12)
            : 0;
          var vfCode12 = (typeof o.vfCode12 === "number" && o.vfCode12 >= 98304 && o.vfCode12 < 102400)
            ? Math.trunc(o.vfCode12)
            : 0;
          var bassVfCode12 = (typeof o.bassVfCode12 === "number" && o.bassVfCode12 >= 98304 && o.bassVfCode12 < 102400)
            ? Math.trunc(o.bassVfCode12)
            : 0;
          var distCode = Math.trunc(o.distCode || 7082);
          var fxCode = Math.trunc(o.fxCode || 9013);
          var cymbalCode = (typeof o.cymbalCode === "number" && o.cymbalCode >= 12288 && o.cymbalCode < 16384)
            ? Math.trunc(o.cymbalCode)
            : 12969;
          var activeSnareStyle = (typeof o.snareStyle === "number" && o.snareStyle >= 0 && o.snareStyle <= 4)
            ? Math.trunc(o.snareStyle)
            : mOps.resolveGenreSnareStyle(plan.genreId, genreCfg, plan.bpm);
          var kxOps = getFullBandKitOps();
          var kxCode12 = (typeof o.kxCode12 === "number" && o.kxCode12 >= 49152 && o.kxCode12 < 53248)
            ? Math.trunc(o.kxCode12)
            : ((typeof plan.kxCode12 === "number" && plan.kxCode12 >= 49152 && plan.kxCode12 < 53248) ? Math.trunc(plan.kxCode12) : 0);
          var kxCfg = (kxOps && kxCode12 >= 49152) ? kxOps.decodeKx12(kxCode12) : null;
          var kxActive = Boolean(kxCfg && (kxCfg.guitarWallMode > 0 || kxCfg.snareFlamRoom > 0 || kxCfg.hatArticMode > 0 || kxCfg.rideWashMode > 0 || kxCfg.tomKickWeight > 0 || kxCfg.roomGlueLevel > 0));
          var lxOps = getVocalHarmonicsOps();
          var lxCode12 = (typeof o.lxCode12 === "number" && o.lxCode12 >= 32768 && o.lxCode12 < 36864)
            ? Math.trunc(o.lxCode12)
            : ((typeof plan.lxCode12 === "number" && plan.lxCode12 >= 32768 && plan.lxCode12 < 36864) ? Math.trunc(plan.lxCode12) : 0);
          var lxCfg = (lxOps && lxCode12 >= 32768) ? lxOps.decodeLx12(lxCode12) : null;
          var lxActive = Boolean(lxCfg && lxCfg.vocalRole > 0);
          var lxSegCache = lxActive ? Object.create(null) : null;
          var yxOps = getAcousticUnpluggedOps();
          var yxCode12 = (typeof o.yxCode12 === "number" && o.yxCode12 >= 53248 && o.yxCode12 < 57344)
            ? Math.trunc(o.yxCode12)
            : ((typeof plan.yxCode12 === "number" && plan.yxCode12 >= 53248 && plan.yxCode12 < 57344) ? Math.trunc(plan.yxCode12) : 0);
          var yxCfg = (yxOps && yxCode12 >= 53248) ? yxOps.decodeYx12(yxCode12) : null;
          var yxActive = Boolean(yxCfg && (yxCfg.unpluggedRole > 0 || yxCfg.noirKeysBlend > 0 || yxCfg.heavyContrastMode >= 2));
          var yxSegCache = yxActive ? Object.create(null) : null;
          var zxOps = getChamberPaletteOps();
          var zxCode12 = (typeof o.zxCode12 === "number" && o.zxCode12 >= 57344 && o.zxCode12 < 61440)
            ? Math.trunc(o.zxCode12)
            : ((typeof plan.zxCode12 === "number" && plan.zxCode12 >= 57344 && plan.zxCode12 < 61440) ? Math.trunc(plan.zxCode12) : 0);
          var zxCfg = (zxOps && zxCode12 >= 57344) ? zxOps.decodeZx12(zxCode12) : null;
          var zxActive = Boolean(zxCfg && (zxCfg.celloMode > 0 || zxCfg.hammondMode > 0 || zxCfg.bassArticMode > 0 || zxCfg.pluckTextureMode > 0));
          var zxSegCache = zxActive ? Object.create(null) : null;
          var lvOps = getLeadVocalOps();
          var lvCode12 = (typeof o.lvCode12 === "number" && o.lvCode12 >= 69632 && o.lvCode12 < 73728)
            ? Math.trunc(o.lvCode12)
            : ((typeof plan.lvCode12 === "number" && plan.lvCode12 >= 69632 && plan.lvCode12 < 73728) ? Math.trunc(plan.lvCode12) : 0);
          var lvCfg = (lvOps && lvCode12 >= 69632) ? lvOps.decodeLv12(lvCode12) : null;
          var lvActive = Boolean(lvCfg && lvCfg.leadRole > 0);
          var lvSegCache = lvActive ? Object.create(null) : null;
          var wantVocalGuitarCarve = Boolean(lvActive && playLeadVox && plan.leadVocalPlan && plan.leadVocalPlan.active);
          var effGravityCode16 = (typeof o.gravityCode16 === "number" && o.gravityCode16 >= 131072 && o.gravityCode16 < 196608)
            ? Math.trunc(o.gravityCode16)
            : ((typeof plan.gravityCode16 === "number" && plan.gravityCode16 >= 131072 && plan.gravityCode16 < 196608) ? Math.trunc(plan.gravityCode16) : 131072);
          var activeTransModeRender = gravOps.decodeGravity16(effGravityCode16).transitionMode;
          var fxCfg = fxOps.decodeFx12(fxCode >= 8192 && fxCode < 10240 ? fxCode : 9013);
          var phaserMode = Math.max(0, Math.min(3, Math.trunc(o.phaserMode || 0)));
          var busCompMode = Math.max(0, Math.min(3, Math.trunc(o.busCompMode !== undefined ? o.busCompMode : (fxCfg.limiterMode > 0 ? 2 : 0))));
          var powerWallMode = String(o.powerWallMode || "auto");
          var planTimeSig = String(plan.timeSig || "4_4");
          var alwaysDistLead = Boolean(o.alwaysDistLead);
          var pocketMask8Opt = Math.trunc(o.pocketMask8 || 181) & 255;
          var useKeyboardRhythm = (rigMode === "piano_lead" || rigMode === "rhodes_lead" || rigMode === "choir_lead" || rigMode === "dual_piano");
          var rhythmKeyWave = (rigMode === "rhodes_lead") ? "ep_rhodes" : (rigMode === "choir_lead" ? "vocal_choir" : "piano_grand");
          var hasActiveDistCart = (distCode >= 4096 && distCode < 8192 && (distCode & 7) > 0);
          var mainDistCfg = hasActiveDistCart ? distOps.decodeDist13(distCode) : null;
          // Channel-1 Silver Class-A Tube Clean / Edge-Breakup with optical sustain bloom strictly for polyphonic clean_bed chords & let-ring arpeggios!
          var verseDistCode = mainDistCfg
            ? distOps.encodeDist13({
                topology: 1,
                driveIdx: Math.max(1, Math.min(2, mainDistCfg.driveIdx)),
                midFocus: mainDistCfg.midFocus,
                cabBody: mainDistCfg.cabBody,
                sustainComp: Math.max(2, mainDistCfg.sustainComp)
              })
            : distCode;
          // Touch-Sensitive Class-A Edge-of-Breakup / Warm Alnico Tube Crunch for single-note Verse riffs & Intro motifs:
          // CLASS-31 Guard: Avoid driveIdx >= 4 hard-clipped square sustain over delicate clean_bed arpeggios while keeping warm tube bite (CLASS-25)!
          var verseLeadDistCode = mainDistCfg
            ? distOps.encodeDist13({
                topology: 1,
                driveIdx: Math.max(2, Math.min(3, mainDistCfg.driveIdx - 2)),
                midFocus: Math.min(2, mainDistCfg.midFocus),
                cabBody: mainDistCfg.cabBody,
                sustainComp: 1
              })
            : distCode;
          // Unified Guitar Rig Policy: never fall back to legacy Q10 pulse25/detune_saw synth modes on random genre rolls!
          var isNativeSynthGenre = false;

          function scaleLeadGain(basePct, isSoloSec) {
            var lifted = (soloLiftOn && isSoloSec) ? Math.trunc((basePct * 115) / 100) : basePct;
            return Math.max(6, Math.min(94, Math.trunc((lifted * leadMixPct * 90) / 10000)));
          }

          var usePedalDrone = Boolean(o.pedalDrone || (genreCfg && genreCfg.voicingMode === 6));
          var useApcNativeDelay = Boolean(fxCfg.delaySubdiv === 0 && useGenreDsp && genreCfg.ampProfile === 7);
          var effLeadDelaySubdiv = fxCfg.delaySubdiv > 0 ? fxCfg.delaySubdiv : (useApcNativeDelay ? 5 : 0);
          var effLeadDelayMix = fxCfg.delaySubdiv > 0 ? fxCfg.delayMix : 1;
          var pulseSamples = Math.trunc((SAMPLE_RATE * plan.pulseMs) / 1000);
          var extraDelayTail = effLeadDelaySubdiv > 0 ? Math.min(SAMPLE_RATE * 2, Math.max(24000, pulseSamples * 3)) : 0;
          var tailMsDynamic = plan.pulseMs >= 100 ? 2450 : Math.max(680, plan.pulseMs * 12);
          var tailSamples = Math.trunc((SAMPLE_RATE * tailMsDynamic) / 1000) + extraDelayTail;
          var totalSamples = plan.totalPulses * pulseSamples + tailSamples;
          var mixL = collectOverdubSlabsOnly ? null : new Int32Array(totalSamples);
          var mixR = collectOverdubSlabsOnly ? null : new Int32Array(totalSamples);
          var gtr2Slabs = [];
          var harmSlabs = [];
          var leadVoxSlabs = [];
          var backupVoxSlabs = [];
          // Single reusable stereo stem scratch buffer saves 115 MB on 5-minute (300 s) mobile Worker renders!
          var useSplitKeysBus = Boolean(!collectOverdubSlabsOnly && emitChords && (wantVocalGuitarCarve || (((fxCfg.chorusMode > 0 || phaserMode > 0) && (fxCfg.routing === 1 || fxCfg.routing === 2)) || (fxCfg.delaySubdiv > 0 && fxCfg.routing === 2))));
          var useSplitLeadBus = Boolean(!collectOverdubSlabsOnly && emitLead && fxCfg.routing !== 3 && (phaserMode > 0 || fxCfg.chorusMode > 0 || effLeadDelaySubdiv > 0));
          var needTwoStemPasses = Boolean(useSplitKeysBus && useSplitLeadBus);
          var stemL = (useSplitKeysBus || useSplitLeadBus) ? new Int32Array(totalSamples) : null;
          var stemR = (useSplitKeysBus || useSplitLeadBus) ? new Int32Array(totalSamples) : null;
          var keysDstL = useSplitKeysBus ? stemL : mixL;
          var keysDstR = useSplitKeysBus ? stemR : mixR;
          var leadDstL = useSplitLeadBus ? stemL : mixL;
          var leadDstR = useSplitLeadBus ? stemR : mixR;
          var leadDelayNotes = [];
          var keysDelayNotes = [];
          var cache = Object.create(null);
          var drumCache = Object.create(null);

          function getCachedVoice(freqs, durMs, mode, pan, optSlideFromT, optVelQ10, optAllowVib, optDistCode, optPickAngle, optFretMute, optObliqueBend, optPinchHarmonic, optPickCombShift, optResidualCarry, optPalmMute, optLegatoSlur) {
            var slideT = Math.trunc(optSlideFromT || 0);
            var velQ = Math.trunc(optVelQ10 || 900);
            var vibBit = optAllowVib ? 1 : 0;
            var pAng = Math.trunc(optPickAngle || 0);
            var fMuteBit = optFretMute ? 1 : 0;
            var obqBit = optObliqueBend ? 1 : 0;
            var pnhBit = optPinchHarmonic ? 1 : 0;
            var pComb = Math.max(-2, Math.min(2, Math.trunc(optPickCombShift || 0)));
            var resBit = optResidualCarry ? 1 : 0;
            var palmBit = optPalmMute ? 1 : 0;
            var slurBit = optLegatoSlur ? 1 : 0;
            var effDist = Math.trunc(optDistCode || distCode);
            var vfTag = (fsCode12 || vfCode12 || bassVfCode12) ? ("|" + fsCode12 + "|" + vfCode12 + "|" + bassVfCode12) : "";
            var dTag = (mode === "dqf_dist") ? (effDist + "|" + gwCode12 + "|" + tfCode12 + vfTag) : ("0" + vfTag);
            var key = freqs.join(",") + "|" + durMs + "|" + mode + "|" + pan + "|" + slideT + "|" + velQ + "|" + dTag + "|" + pickupModeOpt + "|" + vibBit + "|" + pAng + "|" + fMuteBit + "|" + obqBit + "|" + pnhBit + "|" + pComb + "|" + resBit + "|" + palmBit + "|" + slurBit;
            if (!cache[key]) {
              cache[key] = mOps.renderVoicesInt24(freqs, durMs, mode, 8500, pan, {
                slideFromTenths: slideT,
                velQ10: velQ,
                distCode: effDist,
                gwCode12: gwCode12 > 0 ? gwCode12 : undefined,
                tfCode12: tfCode12 > 0 ? tfCode12 : undefined,
                fsCode12: fsCode12 > 0 ? fsCode12 : undefined,
                vfCode12: vfCode12 > 0 ? vfCode12 : undefined,
                bassVfCode12: bassVfCode12 > 0 ? bassVfCode12 : undefined,
                pickupMode: pickupModeOpt,
                allowVibrato: Boolean(optAllowVib),
                pickAngle: pAng,
                fretMute: Boolean(optFretMute),
                obliqueBend: Boolean(optObliqueBend),
                pinchHarmonic: Boolean(optPinchHarmonic),
                pickCombShift: pComb,
                residualCarry: Boolean(optResidualCarry),
                palmMute: Boolean(optPalmMute),
                legatoSlur: Boolean(optLegatoSlur)
              });
            }
            return cache[key];
          }

          var rightWallDistCode = mainDistCfg
            ? distOps.encodeDist13({
                topology: mainDistCfg.topology,
                driveIdx: mainDistCfg.driveIdx,
                midFocus: (mainDistCfg.midFocus + 1) & 3,
                cabBody: Math.max(0, mainDistCfg.cabBody - 1),
                sustainComp: mainDistCfg.sustainComp
              })
            : distCode;

          function getCachedDrum(kind, optSnareOverride) {
            var snUse = (optSnareOverride !== undefined && optSnareOverride >= 0) ? optSnareOverride : activeSnareStyle;
            var dKey = (kind === "crash" || kind === "crash_accent" || kind === "crash_ride" || kind === "cymbal_roll")
              ? (kind + ":" + cymbalCode)
              : ((kind === "snare" || kind === "snare_flam" || kind === "snare_off" || kind === "ghost") ? (kind + ":sn" + snUse) : kind);
            if (!drumCache[dKey]) {
              drumCache[dKey] = mOps.synthDrumVoiceInt24(kind, 8600, cymbalCode, snUse);
            }
            return drumCache[dKey];
          }

          // Psi_d Bennett Time-Reversed B20 Bronze Vacuum Swell (sucks plate shimmer smoothly into Beat-1 forward Crash!)
          function getCachedReverseCrashSwell(swellPulses) {
            var swP = Math.max(1, Math.min(4, Math.trunc(swellPulses || 2)));
            var swKey = "rev_swell:" + cymbalCode + ":" + swP + ":" + pulseSamples;
            if (!drumCache[swKey]) {
              var fwdC = getCachedDrum("crash");
              var swLen = Math.max(2400, Math.min(fwdC.pcmL.length - 64, swP * pulseSamples));
              var rL = new Int32Array(swLen);
              var rR = new Int32Array(swLen);
              for (var k = 0; k < swLen; k++) {
                var srcIdx = swLen - 1 - k;
                var lin10 = Math.trunc((k * 1024) / swLen);
                var env10 = (lin10 * lin10) >> 10;
                if (k < 48) env10 = Math.trunc((env10 * k) / 48);
                if (k > swLen - 48) env10 = Math.trunc((env10 * (swLen - 1 - k)) / 48);
                rL[k] = Math.trunc((fwdC.pcmR[srcIdx] * env10) / 1024);
                rR[k] = Math.trunc((fwdC.pcmL[srcIdx] * env10) / 1024);
              }
              drumCache[swKey] = { pcmL: rL, pcmR: rR, peak: fwdC.peak };
            }
            return drumCache[swKey];
          }

          function resolveSectionAmpWave(isLoud, isPalm) {
            if (isPalm) return "palm";
            if (!hasActiveDistCart && wMode && wMode !== "s20") return wMode;
            if (!useGenreDsp) return wMode;
            var ap = genreCfg.ampProfile;
            if (ap === 1) return isLoud ? "fuzz" : "chorus";
            if (ap === 2) return "fuzz";
            if (ap === 3) return isLoud ? "tube" : "chorus";
            if (ap === 4) return isLoud ? "fuzz" : "chorus";
            if (ap === 5) return isLoud ? "wall_fuzz" : "chorus";
            if (ap === 6) return isLoud ? "wall_fuzz" : "chorus";
            if (ap === 7) return "chorus"; // APC strandL stays atmospheric chorus + 3:2 ping-pong delay!
            return wMode;
          }

          var cymbalTrimPct = Math.max(40, Math.min(180, Math.trunc(o.cymbalTrimPct || 100)));
          var pingPongEvents = null;
          var bassQueue = [];
          var kickStarts = [];
          var openHatEndSample = -1;
          var lastOpenHatStart = -1;
          var lastOpenHatGainPct = 0;
          var lastOpenHatKind = "hat_o";

          function cymGain(basePct) {
            return Math.max(8, Math.min(96, Math.trunc((basePct * cymbalTrimPct) / 100)));
          }

          function mixIntoBus(dstL, dstR, seg, startSample, gainPct) {
            if (!dstL || !dstR) return;
            var maxK = Math.min(seg.pcmL.length, totalSamples - startSample);
            for (var k = 0; k < maxK; k++) {
              dstL[startSample + k] += Math.trunc((seg.pcmL[k] * gainPct) / 100);
              dstR[startSample + k] += Math.trunc((seg.pcmR[k] * gainPct) / 100);
            }
          }

          function mixSegment(seg, startSample, gainPct) {
            mixIntoBus(mixL, mixR, seg, startSample, gainPct);
          }

          function mixBassSegment(seg, startSample, gainPct) {
            bassQueue.push({
              seg: seg,
              startSample: startSample,
              effPct: Math.max(4, Math.min(145, Math.trunc((gainPct * bassMixPct * 112) / 10000)))
            });
          }

          // Direct stereo guitar mix (0 fake 18-sample Haas comb-filtering when Guitar 1 L + Guitar 2 R are true double-tracked!)
          function mixGuitarDirectSegment(seg, startSample, gainPct) {
            var effG = Math.max(4, Math.min(115, Math.trunc((gainPct * keysMixPct * 88) / 10000)));
            mixIntoBus(keysDstL, keysDstR, seg, startSample, effG);
          }

          // Sparse Overdub Event-Slab Collectors for Channels 5..8 (0 dense Int32Array(totalSamples) buffers allocated!)
          function pushGtr2Slab(seg, startSample, basePct, optLeadScale90) {
            gtr2Slabs.push({
              seg: seg,
              startSample: startSample,
              basePct: basePct,
              scale: optLeadScale90 ? 90 : 88,
              minPct: optLeadScale90 ? 6 : 4,
              maxPct: optLeadScale90 ? 94 : 115,
              haas18: false
            });
          }

          function pushHarmSlab(seg, startSample, basePct, isSoloSec, optHaas18) {
            var liftedH = (soloLiftOn && isSoloSec) ? Math.trunc((basePct * 115) / 100) : basePct;
            harmSlabs.push({
              seg: seg,
              startSample: startSample,
              basePct: liftedH,
              scale: 90,
              minPct: 6,
              maxPct: 108,
              haas18: Boolean(optHaas18)
            });
          }

          function pushLeadVoxSlab(seg, startSample, basePct) {
            leadVoxSlabs.push({
              seg: seg,
              startSample: startSample,
              basePct: basePct,
              scale: 92,
              minPct: 4,
              maxPct: 125,
              haas18: false
            });
          }

          function pushBackupVoxSlab(seg, startSample, basePct, optHaas18) {
            backupVoxSlabs.push({
              seg: seg,
              startSample: startSample,
              basePct: basePct,
              scale: 88,
              minPct: 4,
              maxPct: 115,
              haas18: Boolean(optHaas18)
            });
          }

          // 18-sample (375 us @ 48 kHz) True Haas Inter-Aural Stereo Width on rhythm keys/chords around center pocket
          function mixKeysSegment(seg, startSample, gainPct) {
            if (!keysDstL || !keysDstR) return;
            var effK = Math.max(4, Math.min(115, Math.trunc((gainPct * keysMixPct * 88) / 10000)));
            var maxKL = Math.min(seg.pcmL.length, totalSamples - startSample);
            for (var k = 0; k < maxKL; k++) {
              keysDstL[startSample + k] += Math.trunc((seg.pcmL[k] * effK) / 100);
              var rIdx = startSample + k + 18;
              if (rIdx < totalSamples) {
                keysDstR[rIdx] += Math.trunc((seg.pcmR[k] * effK) / 100);
              }
            }
          }

          function mixLeadSegment(seg, startSample, gainPct) {
            mixIntoBus(leadDstL, leadDstR, seg, startSample, gainPct);
            if (pingPongEvents) {
              pingPongEvents.push({ seg: seg, startSample: startSample, gainPct: gainPct });
            }
          }

          var kxDrumPh = null;
          var kxDrumRelB = 0;
          var kxDrumElec = false;

          var humanPocketSeed = ((plan.generatorSeedU32 || 2654435769) >>> 0);

          function mixDrumWithChoke(kindIn, startSampleIn, gainPctIn) {
            var kind = kindIn;
            var startSample = startSampleIn;
            var gainPct = gainPctIn;
            if (!kxDrumElec && startSample > 0 && plan.bpm <= 220) {
              // Deterministic Weyl Studio Drummer Pocket Humanization:
              // Kick anchors the grid (+0..1 ms), Snare backbeat sits +3.5..7.0 ms laid-back in the pocket, Hats/Ghosts breathe +/-2.5 ms & +/-4% stick dynamics!
              var pktMix = prngOps.mixU32(((humanPocketSeed ^ Math.imul(startSample, 40503)) + 2654435769) >>> 0);
              if (kind === "snare" || kind === "snare_flam" || kind === "snare_off") {
                startSample = Math.min(totalSamples - 1, startSample + 168 + (pktMix % 169));
              } else if (kind === "kick" || kind === "kick_r" || kind === "kick_metal") {
                startSample = Math.min(totalSamples - 1, startSample + (pktMix & 31));
              } else {
                var wristJit = ((pktMix >>> 5) % 241) - 96;
                startSample = Math.max(0, Math.min(totalSamples - 1, startSample + wristJit));
                var stickBreathing = 96 + ((pktMix >>> 14) % 9);
                gainPct = Math.max(4, Math.trunc((gainPct * stickBreathing) / 100));
              }
            }
            var snOverride = -1;
            if (!kxDrumElec && (kind === "tom_hi" || kind === "tom_mid" || kind === "tom_lo") && (!kxCfg || kxCfg.tomKickWeight > 0)) {
              // Promote legacy short Q14 toms to harvested Q20 deep pitch-drop Big-Room Toms across acoustic song renders!
              kind = kind === "tom_hi" ? "tom_room_hi" : (kind === "tom_mid" ? "tom_room_mid" : "tom_room_lo");
            }
            if (kxActive && kxDrumPh && !kxDrumElec) {
              var isLoudKx = Boolean(kxDrumPh.loud);
              var phIdxKx = Math.max(0, Math.trunc(kxDrumPh.idx || 1) - 1);
              if (kind === "kick" && (kxCfg.tomKickWeight === 1 || kxCfg.tomKickWeight === 3) && isLoudKx) {
                kind = "kick_metal";
              } else if (kind === "snare") {
                if (kxCfg.snareFlamRoom === 3 && !isLoudKx && kxDrumPh.secKind === "breakdown") {
                  kind = "snare_off";
                } else if (
                  kxCfg.snareFlamRoom >= 1 &&
                  ((kxDrumPh.isSectionEndBar && kxDrumRelB >= Math.max(2, kxDrumPh.pulses - 2)) ||
                   (isLoudKx && (kxDrumPh.barIn8 === 0 || (phIdxKx & 3) === 3) && kxDrumRelB >= Math.max(4, kxDrumPh.pulses - 2)))
                ) {
                  kind = "snare_flam";
                } else if (kxCfg.snareFlamRoom >= 2 && isLoudKx && activeSnareStyle === 0) {
                  snOverride = 4;
                }
              } else if (kind === "hat_o" && kxCfg.hatArticMode >= 2) {
                kind = (kxCfg.hatArticMode === 3 && (phIdxKx & 1) === 0) ? "hat_open_close" : "hat_bark";
              } else if (kind === "hat_c" && kxCfg.hatArticMode === 3 && !isLoudKx && kxDrumRelB === 0) {
                kind = "hat_15_warm";
              }
            }
            if (kind === "kick" || kind === "kick_r" || kind === "kick_metal") kickStarts.push(startSample);
            var isCym = (
              kind === "hat_c" || kind === "hat_c_tip" || kind === "hat_o" || kind === "hat_sizzle" ||
              kind === "hat_bark" || kind === "hat_pedal" || kind === "hat_open_close" || kind === "hat_15_warm" ||
              kind === "ride" || kind === "ride_shoulder" || kind === "ride_bell" || kind === "ride_elec" ||
              kind === "crash" || kind === "crash_accent" || kind === "crash_ride" || kind === "crash_elec" || kind === "cymbal_roll"
            );
            var rawPct = isCym ? cymGain(gainPct) : gainPct;
            var drumCalib = isCym ? 124 : 142;
            var effPct = Math.max(4, Math.min(168, Math.trunc((rawPct * drumMixPct * drumCalib) / 10000)));
            var seg = getCachedDrum(kind, snOverride);
            if ((kind === "hat_c" || kind === "hat_c_tip" || kind === "hat_pedal") && openHatEndSample > startSample && lastOpenHatStart >= 0) {
              // L01 reversible open/sizzle/bark-hat pedal choke: subtract ringing open hat tail with 0% guitar/bass ducking!
              var hatOSeg = getCachedDrum(lastOpenHatKind);
              var chokeLim = Math.min(totalSamples, openHatEndSample);
              for (var c = startSample + 48; c < chokeLim; c++) {
                var ohIdx = c - lastOpenHatStart;
                if (ohIdx >= 0 && ohIdx < hatOSeg.pcmL.length) {
                  mixL[c] -= Math.trunc((hatOSeg.pcmL[ohIdx] * lastOpenHatGainPct * 78) / 10000);
                  mixR[c] -= Math.trunc((hatOSeg.pcmR[ohIdx] * lastOpenHatGainPct * 78) / 10000);
                }
              }
              openHatEndSample = startSample + 48;
            }
            mixSegment(seg, startSample, effPct);
            if (kind === "hat_o" || kind === "hat_sizzle" || kind === "hat_bark" || kind === "hat_15_warm") {
              lastOpenHatStart = startSample;
              lastOpenHatGainPct = effPct;
              lastOpenHatKind = kind;
              openHatEndSample = Math.min(totalSamples, startSample + seg.pcmL.length);
            }
          }

          var padTailMs = Math.min(160, Math.max(24, Math.trunc((plan.pulseMs * 90) / 100)));
          var bassTailMs = Math.min(16, Math.max(6, Math.trunc((plan.pulseMs * 16) / 100)));
          // Per-bus monophonic string-mute lookahead in Q12 integer units (12 units = 1 eighth pulse):
          // isolates Ch 1, Ch 5, Ch 6 (HX1), and Ch 7 (LV1) so overdub licks never prematurely fret-mute Ch 1 notes!
          var nextLeadQ12At = new Int32Array(plan.events.length);
          var prevConnectedLead = new Uint8Array(plan.events.length);
          var curGroupByBus = new Int32Array(9);
          var nextAfterByBus = new Int32Array(9);
          var lastEndByBus = new Int32Array(9);
          for (var gb = 0; gb < 9; gb++) {
            curGroupByBus[gb] = 2147483647;
            nextAfterByBus[gb] = 2147483647;
            lastEndByBus[gb] = -999;
          }
          for (var fwdI = 0; fwdI < plan.events.length; fwdI++) {
            var evF = plan.events[fwdI];
            if (evF.kind === "riff_note" && !evF.palm) {
              var busF = evF.overdubChannel
                ? Math.max(1, Math.min(8, Math.trunc(evF.overdubChannel)))
                : (evF.role === "verse_g2_dyad_answer" ? 5 : 1);
              var stQ12F = evF.pulse * 12 + Math.trunc(evF.off12 || 0);
              var durQ12F = evF.dur12 !== undefined ? Math.trunc(evF.dur12) : ((evF.durPulses || 1) * 12);
              if (stQ12F <= lastEndByBus[busF] && stQ12F >= lastEndByBus[busF] - 6) {
                prevConnectedLead[fwdI] = 1;
              }
              lastEndByBus[busF] = stQ12F + durQ12F;
            }
          }
          for (var scanI = plan.events.length - 1; scanI >= 0; scanI--) {
            var evS = plan.events[scanI];
            if (evS.kind === "riff_note" || evS.kind === "lead") {
              var busSlot = evS.overdubChannel
                ? Math.max(1, Math.min(8, Math.trunc(evS.overdubChannel)))
                : (evS.role === "verse_g2_dyad_answer" ? 5 : 1);
              var evStartQ12 = evS.pulse * 12 + Math.trunc(evS.off12 || 0);
              if (evStartQ12 < curGroupByBus[busSlot]) {
                nextAfterByBus[busSlot] = curGroupByBus[busSlot];
                curGroupByBus[busSlot] = evStartQ12;
              }
              nextLeadQ12At[scanI] = nextAfterByBus[busSlot];
            }
          }
          function isMeterPowerAccent(kp, durP) {
            if (kp === 0) return true;
            if (planTimeSig === "6_8") return kp === 3;
            if (planTimeSig === "3_4") return kp === 2 || kp === 4;
            if (planTimeSig === "7_8") return kp === 3 || kp === 5;
            if (planTimeSig === "5_4") return kp === 3 || kp === 6 || kp === 8;
            if (planTimeSig === "12_8") return kp === 3 || kp === 6 || kp === 9;
            return kp === 3 || (durP >= 8 && kp === 6);
          }

          // Renders Open 1-5-8 Power-Chord Walls (Sustained vs Comped) & Tight 1-5 Palm-Muted 8th Chugs (Left -> Ch 2, KX1 Right Wall -> Ch 5)
          function renderPowerAndChugLayer(ev, startS, vlPad, allowLeftCh2, allowRightCh5, ch2ActiveInMix) {
            if (!allowLeftCh2 && !allowRightCh5 && !ch2ActiveInMix) return false;
            if (!useGenreDsp || isNativeSynthGenre || rigMode === "dual_piano" || powerWallMode === "keys_only") return false;
            var isLoudSec = Boolean(ev.loud);
            var secK = String(ev.secKind || "");
            if ((secK === "intro" || secK === "breakdown") && (powerWallMode === "wall_sustain" || powerWallMode === "power_comp")) {
              return false;
            }
            var isRockHeavy = (genreCfg.ampProfile === 1 || genreCfg.ampProfile === 2 || genreCfg.ampProfile === 6 || genreCfg.ampProfile === 7 || hasActiveDistCart);
            var subStyle = "none";
            if (powerWallMode === "wall_sustain") {
              subStyle = (isLoudSec || alwaysDistLead) ? "wall_sustain" : (isRockHeavy && secK === "prechorus" ? "chug_only" : "none");
            } else if (powerWallMode === "power_comp") {
              subStyle = (isLoudSec || alwaysDistLead) ? "power_comp" : (secK === "prechorus" ? "power_comp" : "none");
            } else if (powerWallMode === "chug_wall") {
              subStyle = (isLoudSec || alwaysDistLead) ? "comp_chug" : "chug_only";
            } else {
              // "auto": Dynamic song arc (CLASS-27):
              //   - Verse 1 & Verse 2 keep a warm ringing clean_bed strum/arpeggio foundation underneath any single-note melody!
              //   - Pre-Chorus opens Beat-1/3 ringing power chords with driving off-beat palm chugs ("comp_chug") into Chorus!
              //   - Chorus 1 plays comped power+chugs -> Chorus 2/3/Climax full sustained wall!
              if (isLoudSec) {
                subStyle = (secK === "chorus2" || secK === "chorus3" || secK === "climax" || secK === "outro" || genreCfg.ampProfile === 6)
                  ? "wall_sustain"
                  : "comp_chug";
              } else if (isRockHeavy && secK === "prechorus" && !useKeyboardRhythm) {
                subStyle = "comp_chug";
              } else if (!useKeyboardRhythm) {
                subStyle = "clean_bed";
              }
            }
            if (subStyle === "none") return false;
            if (ev.rhythmCompRole === "open_wall" && (isLoudSec || alwaysDistLead)) {
              subStyle = "wall_sustain";
            } else if (ev.rhythmCompRole === "upstroke_off" && subStyle !== "clean_bed") {
              subStyle = "power_comp";
            }
            var hasKxRightWall = Boolean(
              allowRightCh5 &&
              kxActive &&
              kxCfg.guitarWallMode >= 1 &&
              (subStyle === "wall_sustain" || subStyle === "power_comp" || subStyle === "comp_chug") &&
              (!ev.outroStage || ev.outroStage === "none" || ev.outroStage === "halftime_crash_tag") &&
              !(Array.isArray(ev.chugRiserSteps) && ev.chugRiserSteps.length > 0 && plan.bpm <= 260 && !ev.stopTimeDrop) &&
              !(ev.isFillBar && !ev.stopTimeDrop && (ev.transitionMode !== undefined ? ev.transitionMode : activeTransModeRender) === 2) &&
              !(Math.trunc(ev.l02AccentMask || 0) > 0 && plan.bpm <= 260 && subStyle !== "wall_sustain")
            );
            if (!allowLeftCh2 && !hasKxRightWall) {
              return Boolean(ch2ActiveInMix);
            }

            var gtrRootT = vlPad.bassTenths;
            if (playBass && gtrRootT < 1050) gtrRootT *= 2;
            while (gtrRootT > 2600) gtrRootT = Math.trunc(gtrRootT / 2);
            var openWave = (genreCfg.ampProfile === 6 || genreCfg.ampProfile === 7 || (mainDistCfg && mainDistCfg.topology === 4))
              ? "wall_fuzz"
              : (genreCfg.ampProfile === 3 ? "tube" : "fuzz");
            var powVoices = [gtrRootT, Math.trunc((gtrRootT * 3) / 2), gtrRootT * 2];
            if (usePedalDrone && ev.chordStage) {
              // Filter out 1:1 or 3:2 open pedal-drone strings whenever an active chord tone sits 16..140c away (e.g. bVI 8:5 vs 3:2 = 112c rub)
              var drCh = ev.chordStage;
              var drIvs = drCh.intervals || [[1, 1], [5, 4], [3, 2]];
              var allowFifthDrone = true, allowRootDrone = true;
              for (var pdi = 0; pdi < drIvs.length; pdi++) {
                var pdF = mOps.foldOctaveRatio((drCh.rootNum || 1) * drIvs[pdi][0], (drCh.rootDen || 1) * drIvs[pdi][1]);
                var pdC = mOps.centsTenthsFromRatio(pdF[0], pdF[1]);
                var dRoot = Math.min(pdC, 12000 - pdC);
                var dFifthRaw = Math.abs(pdC - 7020);
                var dFifth = Math.min(dFifthRaw, 12000 - dFifthRaw);
                if (dRoot >= 160 && dRoot <= 1400) allowRootDrone = false;
                if (dFifth >= 160 && dFifth <= 1400) allowFifthDrone = false;
              }
              powVoices = [gtrRootT, vlPad.voiceTenths[0]];
              if (allowFifthDrone) powVoices.push(Math.trunc((tonicT * 3) / 2));
              if (allowRootDrone) powVoices.push(tonicT * 2);
            }
            var chugDyad = [gtrRootT, Math.trunc((gtrRootT * 3) / 2)];
            var chugRoot = [gtrRootT];
            var keyTrim = Math.trunc(((useKeyboardRhythm ? 86 : 100) * (ev.verseMicroGainPct || 100)) / 100);
            var effWallTail = (ev.stopTimeDrop || ev.chordChangesNextBar) ? 0 : padTailMs;
            var evOutroSt = String(ev.outroStage || "none");
            if (evOutroSt === "quiet_clean_deconstruct" || evOutroSt === "chamber_cello_fade" || evOutroSt === "bass_groove_stripdown") {
              subStyle = "clean_bed";
            } else if (evOutroSt === "unison_ritard_stabs") {
              var uStabs = (Array.isArray(ev.outroStabPulses) && ev.outroStabPulses.length > 0)
                ? ev.outroStabPulses
                : bandOps.getOutroUnisonStabPulses(ev.durPulses, planTimeSig);
              for (var ust = 0; ust < uStabs.length; ust++) {
                var uP = uStabs[ust];
                if (uP >= ev.durPulses) continue;
                var uNextP = (ust + 1 < uStabs.length) ? uStabs[ust + 1] : ev.durPulses;
                var uHold = Math.max(1, Math.min(2, uNextP - uP));
                var uOff = Math.min(totalSamples - 1, startS + uP * pulseSamples + 23);
                if (uOff >= totalSamples) break;
                mixKeysSegment(getCachedVoice(powVoices, uHold * plan.pulseMs + 36, openWave, (ust & 1) === 0 ? -1 : 1, 0, 990), uOff, Math.trunc((49 * keyTrim) / 100));
              }
              keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
              return true;
            } else if (evOutroSt === "riff_breakdown_choke" || evOutroSt === "syncopated_chug_tag") {
              var chkBar = bandOps.getOutroChugChokePulses(ev.durPulses);
              var bChugDur = Math.max(46, Math.min(138, Math.trunc((plan.pulseMs * 76) / 100)));
              for (var bci = 0; bci < chkBar.chugs.length; bci++) {
                var bcP = chkBar.chugs[bci];
                if (bcP >= ev.durPulses) continue;
                var bcOff = Math.min(totalSamples - 1, startS + bcP * pulseSamples + 23);
                if (bcOff >= totalSamples) break;
                var bcVel = Math.min(1020, 920 + bci * 24);
                mixKeysSegment(getCachedVoice(chugDyad, bChugDur, "palm", (bci & 1) === 0 ? -1 : 1, 0, bcVel), bcOff, Math.trunc((42 * keyTrim) / 100));
              }
              if (chkBar.chokePulse < ev.durPulses) {
                var ckOff = Math.min(totalSamples - 1, startS + chkBar.chokePulse * pulseSamples + 23);
                if (ckOff < totalSamples) {
                  var ckDur = evOutroSt === "riff_breakdown_choke" ? Math.max(54, Math.trunc((plan.pulseMs * 82) / 100)) : (plan.pulseMs + 24);
                  mixKeysSegment(getCachedVoice(powVoices, ckDur, openWave, 0, 0, 1020), ckOff, Math.trunc((51 * keyTrim) / 100));
                }
              }
              keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
              return true;
            } else if (evOutroSt === "descending_cadence_walk") {
              var wStabs = (Array.isArray(ev.outroStabPulses) && ev.outroStabPulses.length > 0)
                ? ev.outroStabPulses
                : bandOps.getOutroWalkdownPulses(ev.durPulses, planTimeSig);
              var wStepRatios = [(ev.chordStage && ev.chordStage.minor) ? [8, 5] : [3, 2], [4, 3], [9, 8], [1, 1]];
              var baseTonicGtr = tonicT;
              while (baseTonicGtr < 1050) baseTonicGtr *= 2;
              while (baseTonicGtr > 2200) baseTonicGtr = Math.trunc(baseTonicGtr / 2);
              for (var wsi = 0; wsi < wStabs.length; wsi++) {
                var wP = wStabs[wsi];
                if (wP >= ev.durPulses) continue;
                var wNextP = (wsi + 1 < wStabs.length) ? wStabs[wsi + 1] : ev.durPulses;
                var wHold = Math.max(1, Math.min(2, wNextP - wP));
                var wRatio = wStepRatios[Math.min(wStepRatios.length - 1, wsi)];
                var stepRoot = Math.trunc((baseTonicGtr * wRatio[0]) / wRatio[1]);
                var stepPow = [stepRoot, Math.trunc((stepRoot * 3) / 2), stepRoot * 2];
                var wOff = Math.min(totalSamples - 1, startS + wP * pulseSamples + 23);
                if (wOff >= totalSamples) break;
                mixKeysSegment(getCachedVoice(stepPow, wHold * plan.pulseMs + 32, openWave, (wsi & 1) === 0 ? -1 : 1, 0, 970), wOff, Math.trunc((47 * keyTrim) / 100));
              }
              keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
              return true;
            } else if (evOutroSt === "pedal_drone_fade" || evOutroSt === "organ_tube_letring") {
              var droneDur = ev.durPulses * plan.pulseMs + effWallTail + 140;
              var drnBarWave = (hasActiveDistCart && rigMode === "genre_native") ? "dqf_dist" : "tube";
              mixKeysSegment(getCachedVoice(evOutroSt === "organ_tube_letring" ? vlPad.voiceTenths : powVoices, droneDur, drnBarWave, -1, 0, 840, false, verseDistCode), Math.min(totalSamples - 1, startS + 29), Math.trunc((35 * keyTrim) / 100));
              keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: false });
              return true;
            } else if (evOutroSt === "double_time_drum_flurry" || evOutroSt === "double_time_blitz") {
              var flChugDur = Math.max(46, Math.min(144, Math.trunc((plan.pulseMs * 84) / 100)));
              for (var flp = 0; flp < ev.durPulses; flp++) {
                var flOff = Math.min(totalSamples - 1, startS + flp * pulseSamples + 23);
                if (flOff >= totalSamples) break;
                var flOpen = (evOutroSt === "double_time_drum_flurry" && flp >= Math.trunc(ev.durPulses / 2)) || (flp & 1) === 0;
                var flVoices = flOpen ? powVoices : chugDyad;
                var flWave = flOpen ? openWave : "palm";
                var flVel = Math.min(1024, 900 + flp * 16);
                mixKeysSegment(getCachedVoice(flVoices, flOpen ? (plan.pulseMs + 22) : flChugDur, flWave, (flp & 1) === 0 ? -1 : 1, 0, flVel), flOff, Math.trunc(((flOpen ? 46 : 41) * keyTrim) / 100));
              }
              keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
              return true;
            }

            if (subStyle === "clean_bed") {
              var effArpSetting = (o.verseArpMode !== undefined && o.verseArpMode > 0)
                ? Math.trunc(o.verseArpMode)
                : (ev.verseArpMode !== undefined ? Math.trunc(ev.verseArpMode) : (plan.verseArpMode || 0));
              var arpEvs = arrOps.buildLetRingArpEvents({
                vlPad: vlPad,
                durPulses: ev.durPulses,
                pulseMs: plan.pulseMs,
                padTailMs: effWallTail,
                tonicTenths: tonicT,
                verseArpMode: effArpSetting,
                genreId: plan.genreId,
                usePedalDrone: usePedalDrone,
                timeSig: planTimeSig,
                barIn8: ev.barIn8 || 0,
                bpm: plan.bpm,
                chordChangesNextBar: Boolean(ev.chordChangesNextBar),
                generatorSeedU32: plan.generatorSeedU32 || 0
              });
              var baseCleanWave = (hasActiveDistCart && rigMode === "genre_native") ? "dqf_dist" : "chorus";
              var barMaskNow = (soloActive || ev.stemMask4 === undefined) ? 15 : (ev.stemMask4 & 15);
              var hasActiveLeadInBar = Boolean(playLead && ((barMaskNow & 1) !== 0));
              // Verse 2 Evolution: reinforce Beat 1 & mid-bar downbeat with a warm DC-centered Class-A root-5th anchor UNDER the ringing clean_bed chords!
              if (isRockHeavy && (secK === "verse2" || ev.verse2Evolved) && !ev.stopTimeDrop && ev.durPulses >= 4) {
                var v2HoldMs = Math.min(ev.durPulses, 2) * plan.pulseMs + 42;
                var v2MidP = Math.trunc(ev.durPulses / 2);
                mixKeysSegment(getCachedVoice(chugDyad, v2HoldMs, baseCleanWave, -1, 0, 860, false, verseDistCode), Math.min(totalSamples - 1, startS + 25), Math.trunc((21 * keyTrim) / 100));
                if (v2MidP >= 3 && (startS + v2MidP * pulseSamples + 25) < totalSamples) {
                  mixKeysSegment(getCachedVoice(chugDyad, v2HoldMs, baseCleanWave, -1, 0, 830, false, verseDistCode), startS + v2MidP * pulseSamples + 25, Math.trunc((19 * keyTrim) / 100));
                }
              }
              if (arpEvs.length > 0) {
                // Keep clean_bed intros/verses 100% pure picked/strummed guitar strings ringing underneath any right-panned single-note melody:
                for (var ai = 0; ai < arpEvs.length; ai++) {
                  var ae = arpEvs[ai];
                  var aeOffS = ae.off12 ? Math.trunc((pulseSamples * ae.off12) / 12) : 0;
                  var aOff = Math.min(totalSamples - 1, startS + ae.relPulse * pulseSamples + aeOffS + 23);
                  if (aOff >= totalSamples) break;
                  var strWave = ae.damped ? "palm" : baseCleanWave;
                  var aeVoices = (Array.isArray(ae.voicesTenths) && ae.voicesTenths.length > 0) ? ae.voicesTenths : [ae.freqTenths];
                  // Seat full chord strums & bass notes on Left/Center when Right-channel Lead melody is active so both guitars sit wide & clear!
                  var effCleanPan = hasActiveLeadInBar
                    ? (ae.strumChord ? ((ae.relPulse & 1) === 0 ? -1 : 0) : (ae.stringIdx <= 1 ? -1 : ae.pan))
                    : ae.pan;
                  var strSeg = getCachedVoice(
                    aeVoices,
                    ae.durMs,
                    strWave,
                    effCleanPan,
                    0,
                    ae.velQ10,
                    false,
                    verseDistCode,
                    ae.isUpstroke ? 1 : -1,
                    ae.damped
                  );
                  var cleanGainBoost = hasActiveLeadInBar ? 118 : 112;
                  mixKeysSegment(strSeg, aOff, Math.trunc((ae.gainPct * cleanGainBoost * keyTrim) / 10000));
                }
                return true;
              }
              var cleanVoices = usePedalDrone ? powVoices : vlPad.voiceTenths.slice();
              mixKeysSegment(getCachedVoice(cleanVoices, ev.durPulses * plan.pulseMs + effWallTail, baseCleanWave, -1, 0, 880, false, verseDistCode), Math.min(totalSamples - 1, startS + 29), Math.trunc((36 * keyTrim) / 100));
              return true;
            }
            var evTransM = ev.transitionMode !== undefined ? ev.transitionMode : activeTransModeRender;
            if (ev.isSectionEndBar && evTransM === 5 && ev.durPulses >= 3) {
              // Fill Mode 5: Karplus Wound-String Bridge Pick-Scrape Chirp across second half of bar before 1p Choke!
              var scrStartP = Math.max(1, Math.trunc(ev.durPulses / 2));
              var scrDurMs = Math.max(180, (ev.durPulses - scrStartP) * plan.pulseMs);
              var scrKey = "pick_scrape:" + scrDurMs;
              if (!cache[scrKey]) cache[scrKey] = arrOps.synthPickScrapeInt24(scrDurMs, 7400);
              var scrOff = Math.min(totalSamples - 1, startS + scrStartP * pulseSamples);
              mixKeysSegment(cache[scrKey], scrOff, Math.trunc((46 * keyTrim) / 100));
            } else if (ev.isSectionEndBar && evTransM === 7 && ev.durPulses >= 3) {
              // Fill Mode 7: Controlled 4x12 Cabinet-Feedback H2/H3 Harmonic Bloom into Beat-1 Slam!
              var blmStartP = Math.max(1, Math.trunc(ev.durPulses / 2));
              var blmDurMs = Math.max(220, (ev.durPulses - blmStartP) * plan.pulseMs + 36);
              var blmKey = "fdbk_bloom:" + gtrRootT + ":" + blmDurMs;
              if (!cache[blmKey]) cache[blmKey] = arrOps.synthFeedbackBloomInt24(gtrRootT, blmDurMs, 7200);
              var blmOff = Math.min(totalSamples - 1, startS + blmStartP * pulseSamples);
              mixKeysSegment(cache[blmKey], blmOff, Math.trunc((44 * keyTrim) / 100));
            }
            if (Array.isArray(ev.chugRiserSteps) && ev.chugRiserSteps.length > 0 && plan.bpm <= 260 && !ev.stopTimeDrop) {
              // Bar-8 / Pre-Section Progressive Ascending High-Gain Distorted String-Chug Riser!
              var riserChugDur = Math.max(48, Math.min(154, Math.trunc((plan.pulseMs * 80) / 100)));
              var riserHalfOpenDur = Math.max(60, Math.min(196, Math.trunc((plan.pulseMs * 92) / 100)));
              var highDyad = [gtrRootT * 2, Math.trunc((gtrRootT * 3) / 2)];
              var octDyad  = [gtrRootT * 2, gtrRootT * 3];
              for (var rci = 0; rci < ev.chugRiserSteps.length && rci < ev.durPulses; rci++) {
                var rStep = ev.chugRiserSteps[rci];
                var rOff = Math.min(totalSamples - 1, startS + rStep.relPulse * pulseSamples + 23);
                if (rOff >= totalSamples) break;
                var rVoices = rStep.stageIdx === 0 ? chugRoot : (rStep.stageIdx <= 3 ? chugDyad : (rStep.stageIdx <= 5 ? highDyad : (rStep.stageIdx === 6 ? octDyad : powVoices)));
                var rWave = rStep.waveStage === "open_launch" ? openWave : (rStep.waveStage === "half_open" ? "fuzz" : "palm");
                var rDur = rStep.waveStage === "open_launch" ? (plan.pulseMs + 32) : (rStep.waveStage === "half_open" ? riserHalfOpenDur : riserChugDur);
                var rVel = Math.min(1024, 825 + rStep.stageIdx * 28);
                var rBaseG = rStep.waveStage === "open_launch" ? 48 : (rStep.waveStage === "half_open" ? 44 : 38);
                var rGain = Math.min(56, Math.trunc((rBaseG * rStep.gainBoostPct * keyTrim) / 10000));
                mixKeysSegment(getCachedVoice(rVoices, rDur, rWave, (rci & 1) === 0 ? -1 : 1, 0, rVel), rOff, rGain);
              }
              keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
              return true;
            }
            if (ev.isFillBar && !ev.stopTimeDrop && evTransM === 2) {
              // AMMANN_239 3:2 Metric Cross-Shear Unison Band Stabs: Guitar locks tight 2-pulse open power stabs to hemiola accents!
              var hemMaskG = gravOps.getAmmannHemiolaMask(ev.durPulses);
              for (var hp = 0; hp < ev.durPulses; hp++) {
                if (!hemMaskG[hp]) continue;
                var hOff = Math.min(totalSamples - 1, startS + hp * pulseSamples + 23);
                if (hOff >= totalSamples) break;
                var hHold = (hp + 1 < ev.durPulses && !hemMaskG[hp + 1]) ? 2 : 1;
                var hDur = Math.min(ev.durPulses - hp, hHold) * plan.pulseMs + 18;
                mixKeysSegment(getCachedVoice(powVoices, hDur, openWave, (hp & 1) === 0 ? -1 : 1), hOff, Math.trunc((49 * keyTrim) / 100));
              }
              keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
              return true;
            }
            if (subStyle === "wall_sustain") {
              var wallDur = ev.durPulses * plan.pulseMs + effWallTail;
              var wallGain = Math.trunc((46 * keyTrim) / 100);
              if (kxActive && kxCfg.guitarWallMode >= 1) {
                // True Stereo L/R Double-Tracked Guitar Wall (~7595 bps width): independent Left Downstroke (Ch 2) + Right Upstroke (Ch 5, +11 ms pocket offset)
                var pairGainL = Math.trunc((37 * keyTrim) / 100);
                var pairGainR = Math.trunc((35 * keyTrim) / 100);
                if (kxCfg.guitarWallMode >= 2 && ((ev.barIn8 || 0) === 0 || (ev.barIn8 || 0) === 4) && powVoices.length >= 3) {
                  // Staggered 15 ms string-to-string chord-rake roll entrance across low-to-high strings!
                  var rakeSt = 720;
                  for (var rvi = 0; rvi < powVoices.length; rvi++) {
                    var strDur = Math.max(120, wallDur - rvi * 15);
                    var offL = Math.min(totalSamples - 1, startS + 19 + rvi * rakeSt);
                    var offR = Math.min(totalSamples - 1, startS + 547 + rvi * (rakeSt + 64));
                    if (allowLeftCh2) mixGuitarDirectSegment(getCachedVoice([powVoices[rvi]], strDur, openWave, -1, 0, 960, false, distCode, -1), offL, Math.trunc((pairGainL * 68) / 100));
                    if (allowRightCh5) pushGtr2Slab(getCachedVoice([powVoices[rvi]], strDur, openWave, 1, 0, 935, false, rightWallDistCode, 1), offR, Math.trunc((pairGainR * 68) / 100));
                  }
                } else {
                  if (allowLeftCh2) mixGuitarDirectSegment(getCachedVoice(powVoices, wallDur, openWave, -1, 0, 965, false, distCode, -1), Math.min(totalSamples - 1, startS + 19), pairGainL);
                  if (allowRightCh5) pushGtr2Slab(getCachedVoice(powVoices, wallDur, openWave, 1, 0, 940, false, rightWallDistCode, 1), Math.min(totalSamples - 1, startS + 547), pairGainR);
                }
              } else if (allowLeftCh2) {
                mixKeysSegment(getCachedVoice(powVoices, wallDur, openWave, -1), Math.min(totalSamples - 1, startS + 29), wallGain);
              }
              if (allowLeftCh2) keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
              return true;
            }

            var fastChugBpm = plan.bpm > 260;
            var chugDur = Math.max(44, Math.min(142, Math.trunc((plan.pulseMs * 76) / 100)));
            var isBuildChugBar = Boolean(ev.leadsIntoLoud || secK === "prechorus" || ev.isSectionEndBar);
            var l02AccM = Math.trunc(ev.l02AccentMask || 0);
            var l02ChgM = Math.trunc(ev.l02ChugMask || 0);
            if (l02AccM > 0 && !fastChugBpm) {
              // L02 L_rad / Iso-L_rad Gate Coupling (CLASS-27): P1..P4/P7 parity snaps ring open 2p+ 1-5-8 power chords;
              // fill open non-snap pulses when l02ChgM === 0 (l02_hybrid) so Pre-Chorus/Chorus rhythm never drops 6/8 of the bar!
              var barBitMask = (1 << Math.min(16, ev.durPulses)) - 1;
              var effL02Chg = l02ChgM > 0 ? l02ChgM : ((~l02AccM) & barBitMask);
              for (var lp = 0; lp < ev.durPulses; lp++) {
                var lOff = Math.min(totalSamples - 1, startS + lp * pulseSamples + 23);
                if (lOff >= totalSamples) break;
                var isSnapHere = ((l02AccM >>> lp) & 1) === 1;
                var isChugHere = ((effL02Chg >>> lp) & 1) === 1;
                var lBuildVel = isBuildChugBar
                  ? Math.min(1020, 860 + Math.trunc((lp * 155) / Math.max(1, ev.durPulses - 1)))
                  : (isSnapHere ? 940 : 875);
                if (isSnapHere && subStyle !== "chug_only") {
                  var snapHold = (lp + 1 < ev.durPulses && ((l02AccM >>> (lp + 1)) & 1) === 0) ? 2 : 1;
                  var snapDur = Math.min(ev.durPulses - lp, snapHold) * plan.pulseMs + 32;
                  mixKeysSegment(getCachedVoice(powVoices, snapDur, openWave, (lp & 2) === 0 ? -1 : 1, 0, Math.max(940, lBuildVel)), lOff, Math.trunc((47 * keyTrim) / 100));
                  if (snapHold === 2) lp++; // Let the 2-pulse open power chord ring out cleanly before palm chugs resume!
                } else if (isChugHere || (isSnapHere && subStyle === "chug_only")) {
                  var launchTail = Boolean(!ev.stopTimeDrop && ev.leadsIntoLoud && lp >= ev.durPulses - 2);
                  var gChugV = (isSnapHere || isBuildChugBar) ? chugDyad : chugRoot;
                  var gChugWave = launchTail ? "fuzz" : "palm";
                  var gChugDur = launchTail ? Math.max(60, Math.trunc((plan.pulseMs * 92) / 100)) : chugDur;
                  mixKeysSegment(getCachedVoice(gChugV, gChugDur, gChugWave, (lp & 1) === 0 ? -1 : 1, 0, lBuildVel), lOff, Math.trunc(((launchTail ? 43 : (isSnapHere ? 39 : 32)) * keyTrim) / 100));
                }
              }
              keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
              return true;
            }
            for (var cp = 0; cp < ev.durPulses; cp++) {
              if (fastChugBpm && (cp & 1) === 1) continue;
              var cOff = Math.min(totalSamples - 1, startS + cp * pulseSamples + 23);
              if (cOff >= totalSamples) break;
              var isAccHit = isMeterPowerAccent(cp, ev.durPulses);
              var cBuildVel = isBuildChugBar
                ? Math.min(1020, 855 + Math.trunc((cp * 160) / Math.max(1, ev.durPulses - 1)))
                : (isAccHit ? 945 : 875);
              if (subStyle === "power_comp") {
                var pBitC = (pocketMask8Opt >>> (cp & 7)) & 1;
                var hitPowerHere = ev.rhythmCompRole === "upstroke_off"
                  ? ((cp & 1) === 1)
                  : (isAccHit || (pBitC === 1 && (cp & 1) === 0));
                if (hitPowerHere) {
                  var stabPulses = (ev.rhythmCompRole !== "upstroke_off" && cp + 1 < ev.durPulses && !isMeterPowerAccent(cp + 1, ev.durPulses)) ? 2 : 1;
                  var stabDur = Math.min(ev.durPulses - cp, stabPulses) * plan.pulseMs + 36;
                  var stabGain = Math.trunc(((isAccHit ? 47 : 39) * keyTrim) / 100);
                  if (kxActive && kxCfg.guitarWallMode >= 1) {
                    var dtStabL = Math.trunc(((isAccHit ? 37 : 31) * keyTrim) / 100);
                    var dtStabR = Math.trunc(((isAccHit ? 35 : 29) * keyTrim) / 100);
                    if (allowLeftCh2) mixGuitarDirectSegment(getCachedVoice(powVoices, stabDur, openWave, -1, 0, 945, false, distCode, -1), cOff, dtStabL);
                    if (allowRightCh5) pushGtr2Slab(getCachedVoice(powVoices, stabDur, openWave, 1, 0, 920, false, rightWallDistCode, 1), Math.min(totalSamples - 1, cOff + 432), dtStabR);
                  } else if (allowLeftCh2) {
                    mixKeysSegment(getCachedVoice(powVoices, stabDur, openWave, (cp & 2) === 0 ? -1 : 1, 0, 935, false, distCode, (cp & 1) === 1 ? -1 : 1), cOff, stabGain);
                  }
                } else if (allowLeftCh2 && !fastChugBpm && (cp & 1) === 1) {
                  // Percussive fret-hand dead-string "chk-ka" chuck on off-beat comp gaps (guitarsoundcheck-17433 / minute2-35326)!
                  if (!cache.fret_chuck_elec) cache.fret_chuck_elec = arrOps.synthFretChuckInt24(true, 7200);
                  var chuckGain = (kxActive && kxCfg.guitarWallMode === 3) ? 29 : 24;
                  mixKeysSegment(cache.fret_chuck_elec, cOff, Math.trunc((chuckGain * keyTrim) / 100));
                }
              } else if (subStyle === "comp_chug") {
                if (isAccHit) {
                  var openHold = (cp === 0 && ev.durPulses >= 6) ? 2 : 1;
                  var openDur = Math.min(ev.durPulses - cp, openHold) * plan.pulseMs + 28;
                  if (kxActive && kxCfg.guitarWallMode >= 1) {
                    if (allowLeftCh2) mixGuitarDirectSegment(getCachedVoice(powVoices, openDur, openWave, -1, 0, 965, false, distCode, -1), cOff, Math.trunc((36 * keyTrim) / 100));
                    if (allowRightCh5) pushGtr2Slab(getCachedVoice(powVoices, openDur, openWave, 1, 0, 940, false, rightWallDistCode, 1), Math.min(totalSamples - 1, cOff + 432), Math.trunc((35 * keyTrim) / 100));
                  } else if (allowLeftCh2) {
                    mixKeysSegment(getCachedVoice(powVoices, openDur, openWave, -1, 0, 960), cOff, Math.trunc((46 * keyTrim) / 100));
                  }
                  if (openHold === 2) cp++; // Let Beat-1 open power chord ring 2 pulses before distorted palm chugs!
                } else if (allowLeftCh2) {
                  var cVoices = ((cp & 1) === 0 || isBuildChugBar) ? chugDyad : chugRoot;
                  mixKeysSegment(getCachedVoice(cVoices, chugDur, "palm", (cp & 1) === 0 ? -1 : 1, 0, cBuildVel), cOff, Math.trunc((39 * keyTrim) / 100));
                }
              } else if (allowLeftCh2) {
                // "chug_only": tight distorted palm-muted 8th-note verse / pre-chorus chug engine (progressively opening into Loud Chorus)!
                var isPreLoudLaunch = Boolean(!ev.stopTimeDrop && ev.leadsIntoLoud && cp >= ev.durPulses - 2);
                var mVoices = (isAccHit || (isBuildChugBar && cp >= Math.trunc(ev.durPulses / 2))) ? chugDyad : chugRoot;
                var mWave = isPreLoudLaunch ? "fuzz" : "palm";
                var mDur = isPreLoudLaunch ? Math.max(60, Math.trunc((plan.pulseMs * 92) / 100)) : chugDur;
                var mBaseG = isPreLoudLaunch ? 44 : (isAccHit ? 38 : (isBuildChugBar ? 31 + Math.trunc((cp * 8) / Math.max(1, ev.durPulses)) : 30));
                var mGain = Math.trunc((mBaseG * keyTrim) / 100);
                mixKeysSegment(getCachedVoice(mVoices, mDur, mWave, isAccHit ? -1 : ((cp & 1) === 0 ? -1 : 1), 0, cBuildVel), cOff, mGain);
              }
            }
            keysDelayNotes.push({ startSample: startS, endSample: startS + ev.durPulses * pulseSamples, centsTenths: 0, chugLock: true });
            return true;
          }

          var prevPadVoices = null;
          for (var i = 0; i < plan.events.length; i++) {
            var ev = plan.events[i];
            var startS = ev.pulse * pulseSamples;
            if (startS >= totalSamples) continue;

            // Track 1, 2, 5 & 8: Voice-Led Chord Backing / Power Walls + Chugs + Driving Bass + Sparse Overdub Slabs (with stemMask8 layering)
            if (ev.kind === "chord_pad") {
              if (!emitChords && !emitBass && !emitGtr2 && !emitBackupVox) continue;
              var chSt = ev.chordStage;
              if (!chSt) continue;
              var padMask8 = soloActive
                ? 255
                : (ev.stemMask8 !== undefined ? (ev.stemMask8 & 255) : (((ev.stemMask4 === undefined ? 15 : ev.stemMask4) & 15) | 240));
              var secChordsOn = emitChords && ((padMask8 & 2) !== 0);
              var ch2ActiveInMix = playChords && ((padMask8 & 2) !== 0);
              var secBassOn = emitBass && ((padMask8 & 4) !== 0);
              var secGtr2On = emitGtr2 && ((padMask8 & 16) !== 0);
              var secBackupVoxOn = emitBackupVox && ((padMask8 & 128) !== 0);
              var vlPad = progOps.buildVoiceLedChordTenths(chSt, tonicHz, prevPadVoices);
              prevPadVoices = vlPad.voiceTenths;
              // Crisp dead-silent 2-pulse Pre-Chorus Vacuum when ev.stopTimeDrop > 0 and 0 cross-chord overhang when chordChangesNextBar!
              var padDurMs = ev.durPulses * plan.pulseMs + ((ev.stopTimeDrop || ev.chordChangesNextBar) ? 0 : padTailMs);

              if (secChordsOn || secGtr2On || secBackupVoxOn) {
                var yxBarIdx = Math.max(0, Math.trunc(ev.phraseIdx !== undefined ? ev.phraseIdx : (ev.idx || 0)));
                var yxSeedHere = ((plan.generatorSeedU32 || 2654435769) >>> 0);
                var yxCue = (yxActive && !ev.stopTimeDrop && !isNativeSynthGenre && (secChordsOn || secGtr2On || ch2ActiveInMix))
                  ? yxOps.planBarUnpluggedCue(yxCode12, {
                      barIdx: yxBarIdx,
                      secKind: ev.secKind,
                      loud: Boolean(ev.loud),
                      isSectionEnd: Boolean(ev.isSectionEndBar),
                      pulses: Math.max(4, Math.trunc(ev.durPulses || plan.barLen || 8))
                    }, yxSeedHere)
                  : null;
                var yxReplacedRhythm = Boolean(yxCue && yxCue.active && yxCue.replaceElectricRhythm && !ev.verse2Evolved && !useKeyboardRhythm);
                var layeredPowerGtr = yxReplacedRhythm ? false : renderPowerAndChugLayer(ev, startS, vlPad, secChordsOn, secGtr2On, ch2ActiveInMix);
                if (yxCue && yxCue.active) {
                  yxCue.pulseMs = plan.pulseMs;
                  if (secChordsOn && yxCue.useAcoustic && yxCue.acousticGainPct > 0) {
                    var acPitches = [vlPad.bassTenths].concat(vlPad.voiceTenths);
                    var acKey = "AC|" + acPitches.join(",") + "|" + padDurMs + "|" + plan.pulseMs + "|" + yxCode12 + "|" + yxCue.strumPatternMask + "|" + yxCue.chugPatternMask;
                    var acSeg = yxSegCache[acKey];
                    if (!acSeg) {
                      acSeg = yxOps.renderAcousticCueInt24(acPitches, padDurMs, yxCode12, yxCue, gBps, yxSeedHere ^ ((yxCue.rakeJitterIdx + 1) * 40503));
                      yxSegCache[acKey] = acSeg;
                    }
                    mixGuitarDirectSegment(acSeg, Math.min(totalSamples - 1, startS + 9), yxCue.acousticGainPct);
                  }
                  if (secGtr2On && yxCue.useFeltPiano && yxCue.pianoGainPct > 0 && !useKeyboardRhythm) {
                    var fpKey = "FP|" + vlPad.voiceTenths.join(",") + "|" + padDurMs + "|" + yxCode12;
                    var fpSeg = yxSegCache[fpKey];
                    if (!fpSeg) {
                      fpSeg = yxOps.renderFeltNoirPianoInt24(vlPad.voiceTenths, padDurMs, yxCode12, gBps, yxSeedHere ^ 135792468);
                      yxSegCache[fpKey] = fpSeg;
                    }
                    pushGtr2Slab(fpSeg, Math.min(totalSamples - 1, startS + 27), yxCue.pianoGainPct);
                  }
                  if (yxCue.useMoshpitChug && yxCue.moshGainPct > 0) {
                    if (secChordsOn) {
                      var mpRoot = vlPad.bassTenths < 1050 ? vlPad.bassTenths * 2 : vlPad.bassTenths;
                      var mpDyad = [mpRoot, Math.trunc((mpRoot * 3) / 2)];
                      var mpStepDur = Math.max(48, Math.min(148, Math.trunc((plan.pulseMs * 78) / 100)));
                      var mpPulses = Math.max(2, Math.trunc(ev.durPulses || 8));
                      for (var mpi = 0; mpi < mpPulses; mpi++) {
                        var mpOff = Math.min(totalSamples - 1, startS + mpi * pulseSamples + 5);
                        if (mpOff >= totalSamples) break;
                        mixGuitarDirectSegment(getCachedVoice(mpDyad, mpStepDur, "dqf_dist", (mpi & 1) === 0 ? -1 : 1, 0, 940, false, distCode, 0, false, false, false, 0, false, true, false), mpOff, Math.trunc((yxCue.moshGainPct * 74) / 100));
                      }
                    }
                    if (ch2ActiveInMix) layeredPowerGtr = true;
                  }
                }
                if (secBackupVoxOn && lxActive && !ev.stopTimeDrop) {
                  var lxSeedHere = ((plan.generatorSeedU32 || 2654435769) >>> 0);
                  var lxLvActive = Boolean(lvActive && playLeadVox && ev.lvActiveInBar);
                  var lxLvBreath = Boolean(lvActive && playLeadVox && ev.lvBreathingTail);
                  var lxCue = lxOps.planBarVocalCue(lxCode12, {
                    barIdx: Math.max(0, Math.trunc(ev.phraseIdx !== undefined ? ev.phraseIdx : (ev.idx || 0))),
                    secKind: ev.secKind,
                    loud: Boolean(ev.loud),
                    isSectionEntry: Boolean(ev.isSectionEntryBar),
                    isSectionEnd: Boolean(ev.isSectionEndBar),
                    pulses: Math.max(4, Math.trunc(ev.durPulses || plan.barLen || 8)),
                    lvActiveInBar: lxLvActive,
                    lvBreathingTail: lxLvBreath
                  }, lxSeedHere);
                  if (lxCue && lxCue.active && lxCue.gainPct > 0) {
                    lxCue.pulseMs = plan.pulseMs;
                    var lxKey = vlPad.voiceTenths.join(",") + "|" + padDurMs + "|" + plan.pulseMs + "|" + lxCode12 + "|" + lxCue.effectiveTimbre + "|" + lxCue.pulseMask + "|" + (lxCue.gangShout ? 1 : 0) + "|" + (lxCue.callResponseEcho ? 1 : 0) + "|" + lxCue.onsetScatterIdx;
                    var lxSeg = lxSegCache[lxKey];
                    if (!lxSeg) {
                      lxSeg = lxOps.renderVocalCueInt24(vlPad.voiceTenths, padDurMs, lxCode12, lxCue, gBps, lxSeedHere ^ ((lxCue.onsetScatterIdx + 1) * 40503));
                      lxSegCache[lxKey] = lxSeg;
                    }
                    var lxEffGain = layeredPowerGtr ? Math.max(8, Math.trunc((lxCue.gainPct * 86) / 100)) : lxCue.gainPct;
                    pushBackupVoxSlab(lxSeg, Math.min(totalSamples - 1, startS + 23), lxEffGain, false);
                  }
                }
                if (secGtr2On && zxActive && !ev.stopTimeDrop && !isNativeSynthGenre) {
                  var zxBarIdx = Math.max(0, Math.trunc(ev.phraseIdx !== undefined ? ev.phraseIdx : (ev.idx || 0)));
                  var zxSeedHere = ((plan.generatorSeedU32 || 2654435769) >>> 0);
                  var zxCue = zxOps.planBarChamberCue(zxCode12, {
                    barIdx: zxBarIdx,
                    secKind: ev.secKind,
                    loud: Boolean(ev.loud),
                    pulses: Math.max(4, Math.trunc(ev.durPulses || plan.barLen || 8)),
                    introStage: ev.introStage || "none",
                    outroStage: ev.outroStage || "none"
                  }, zxSeedHere);
                  if (zxCue && zxCue.active) {
                    if (zxCue.useCello && zxCue.celloGainPct > 0) {
                      var celKey = "CL|" + vlPad.voiceTenths.join(",") + "|" + padDurMs + "|" + zxCode12 + "|" + (zxCue.celloPizz ? 1 : 0);
                      var celSeg = zxSegCache[celKey];
                      if (!celSeg) {
                        celSeg = zxOps.renderChamberCelloInt24(vlPad.voiceTenths, padDurMs, zxCode12, zxCue.celloPizz, gBps, zxSeedHere ^ 192837465);
                        zxSegCache[celKey] = celSeg;
                      }
                      var celGain = layeredPowerGtr ? Math.max(12, Math.trunc((zxCue.celloGainPct * 84) / 100)) : zxCue.celloGainPct;
                      pushGtr2Slab(celSeg, Math.min(totalSamples - 1, startS + 35), celGain);
                    }
                    if (zxCue.useHammond && zxCue.hammondGainPct > 0 && !useKeyboardRhythm) {
                      var b3Key = "B3|" + vlPad.voiceTenths.join(",") + "|" + padDurMs + "|" + zxCode12 + "|" + (zxCue.leslieFast ? 1 : 0);
                      var b3Seg = zxSegCache[b3Key];
                      if (!b3Seg) {
                        b3Seg = zxOps.renderHammondLeslieInt24(vlPad.voiceTenths, padDurMs, zxCode12, zxCue.leslieFast, gBps, zxSeedHere ^ 918273645);
                        zxSegCache[b3Key] = b3Seg;
                      }
                      var b3Gain = layeredPowerGtr ? Math.max(12, Math.trunc((zxCue.hammondGainPct * 82) / 100)) : zxCue.hammondGainPct;
                      pushGtr2Slab(b3Seg, Math.min(totalSamples - 1, startS + 15), b3Gain);
                    }
                    if (zxCue.usePluck && zxCue.pluckGainPct > 0 && !useKeyboardRhythm) {
                      var plkPulses = Math.max(2, Math.trunc(ev.durPulses || 8));
                      var plkNoteDur = Math.max(64, Math.trunc((plan.pulseMs * 88) / 100));
                      var plkGain = layeredPowerGtr ? Math.max(8, Math.trunc((zxCue.pluckGainPct * 52) / 100)) : zxCue.pluckGainPct;
                      for (var pki = 0; pki < plkPulses; pki++) {
                        if (((zxCue.pluckMask >>> pki) & 1) === 0) continue;
                        var pkOff = Math.min(totalSamples - 1, startS + pki * pulseSamples + 11);
                        if (pkOff >= totalSamples) break;
                        pushGtr2Slab(getCachedVoice(vlPad.voiceTenths, plkNoteDur, "dqf_dist", 1, 0, 860, false, verseDistCode), pkOff, plkGain);
                      }
                    }
                  }
                }
                if (useKeyboardRhythm && rhythmKeyWave === "vocal_choir") {
                  // Full-bar sustained SATB Human Vocal Choir Formant Pad when Studio Rig === "choir_lead" -> Ch 8 Backup Choir!
                  if (secBackupVoxOn) {
                    var choirGain = Math.trunc(((ev.loud ? 42 : 35) * (layeredPowerGtr ? 72 : 100)) / 100);
                    pushBackupVoxSlab(getCachedVoice(vlPad.voiceTenths, padDurMs, "vocal_choir", 0, 0, 900), Math.min(totalSamples - 1, startS + 19), choirGain, true);
                  }
                } else if (secChordsOn && useKeyboardRhythm) {
                  var pnoTuck = layeredPowerGtr ? 76 : 100;
                  var compStyle = pianoComp;
                  if (compStyle === "auto") {
                    compStyle = (ev.secKind === "intro" || ev.secKind === "breakdown") ? "arp_pedal" : (ev.loud ? "driving_rock" : "pocket_answer");
                  }
                  var arpRing = [
                    vlPad.bassTenths,
                    vlPad.voiceTenths[0],
                    vlPad.voiceTenths[1] || vlPad.voiceTenths[0],
                    vlPad.voiceTenths[2] || vlPad.voiceTenths[0],
                    vlPad.voiceTenths[1] || vlPad.voiceTenths[0],
                    vlPad.voiceTenths[0]
                  ];
                  var fastBpm = plan.bpm > 260;
                  for (var kp = 0; kp < ev.durPulses; kp++) {
                    if (fastBpm && (kp & 1) === 1) continue;
                    var kSamp = startS + kp * pulseSamples;
                    if (kSamp >= totalSamples) break;
                    if (compStyle === "arp_pedal") {
                      var aNote = arpRing[kp % arpRing.length];
                      var aDur = Math.min(920, Math.trunc((plan.pulseMs * 260) / 100));
                      mixKeysSegment(getCachedVoice([aNote], aDur, rhythmKeyWave, (kp % 3 === 0) ? -1 : 0, 0, 800), kSamp, Math.trunc(((ev.loud ? 46 : 40) * pnoTuck) / 100));
                    } else if (compStyle === "pocket_answer") {
                      var pBit = ev.l02AccentMask > 0 ? (((ev.l02AccentMask >>> kp) & 1) ^ 1) : ((pocketMask8Opt >>> (kp & 7)) & 1);
                      if (kp === 0) {
                        var b1Dur = Math.min(1150, Math.max(plan.pulseMs * 3, 380));
                        mixKeysSegment(getCachedVoice([vlPad.bassTenths].concat(vlPad.voiceTenths), b1Dur, rhythmKeyWave, -1, 0, 900), kSamp, Math.trunc((45 * pnoTuck) / 100));
                      } else if (pBit === 0 || isMeterPowerAccent(kp, ev.durPulses)) {
                        var ansDur = Math.max(180, Math.trunc((plan.pulseMs * 165) / 100));
                        mixKeysSegment(getCachedVoice(vlPad.voiceTenths, ansDur, rhythmKeyWave, -1, 0, 760), kSamp, Math.trunc((34 * pnoTuck) / 100));
                      }
                    } else {
                      var isAcc = isMeterPowerAccent(kp, ev.durPulses);
                      if ((kp & 1) === 0 || isAcc) {
                        var rkDur = Math.max(195, Math.trunc((plan.pulseMs * (isAcc ? 210 : 135)) / 100));
                        var rkVoices = isAcc ? [vlPad.bassTenths].concat(vlPad.voiceTenths) : vlPad.voiceTenths;
                        mixKeysSegment(getCachedVoice(rkVoices, rkDur, rhythmKeyWave, -1, 0, isAcc ? 960 : 810), kSamp, Math.trunc(((isAcc ? 48 : 36) * pnoTuck) / 100));
                      }
                    }
                  }
                } else if (secChordsOn && useGenreDsp && isNativeSynthGenre) {
                  var isLoudSyn = Boolean(ev.loud);
                  if (ev.secKind !== "intro" && ev.secKind !== "breakdown") {
                    var synWave = isLoudSyn ? (genreCfg.ampProfile === 5 ? "detune_saw" : "pulse25") : "pulse25";
                    mixKeysSegment(getCachedVoice(vlPad.voiceTenths.slice(), padDurMs, synWave, -1), Math.min(totalSamples - 1, startS + 29), isLoudSyn ? 42 : 30);
                  }
                } else if (secChordsOn && !useGenreDsp) {
                  var padGain = (ev.mvt === 1 || ev.mvt === 2) ? 40 : 32;
                  var padSeg = getCachedVoice(vlPad.voiceTenths, padDurMs, "chorus", -1);
                  mixKeysSegment(padSeg, Math.min(totalSamples - 1, startS + 29), padGain);
                  if (ev.mvt === 1 || ev.mvt === 2) {
                    for (var av = 0; av < vlPad.voiceTenths.length; av++) {
                      var arpOff = startS + av * pulseSamples;
                      if (arpOff < totalSamples && av < ev.durPulses) {
                        var arpTone = (ev.mvt === 2) ? vlPad.voiceTenths[av] * 2 : vlPad.voiceTenths[av];
                        var arpSeg = getCachedVoice([arpTone], plan.pulseMs * 2 + 90, "s20", (av & 1) === 0 ? -1 : 1);
                        mixKeysSegment(arpSeg, arpOff, 30);
                      }
                    }
                  }
                }
              }

              if (secBassOn) {
                if (useGenreDsp) {
                  // Driving 8th-note picked SVT rock/blues or pumping octave synthwave bass locking to chord root (with Chord-Consonance & Outro Stage Lock!)
                  var bassMode = genreCfg.ampProfile === 5 ? "saw" : "bass_svt";
                  var bOutroSt = String(ev.outroStage || "none");
                  if (bOutroSt === "unison_ritard_stabs" || bOutroSt === "descending_cadence_walk") {
                    var bStabs = (Array.isArray(ev.outroStabPulses) && ev.outroStabPulses.length > 0)
                      ? ev.outroStabPulses
                      : (bOutroSt === "descending_cadence_walk"
                          ? bandOps.getOutroWalkdownPulses(ev.durPulses, planTimeSig)
                          : bandOps.getOutroUnisonStabPulses(ev.durPulses, planTimeSig));
                    var bWalkR = [(chSt.minor ? [8, 5] : [3, 2]), [4, 3], [9, 8], [1, 1]];
                    for (var bsi = 0; bsi < bStabs.length; bsi++) {
                      var bsP = bStabs[bsi];
                      if (bsP >= ev.durPulses) continue;
                      var bsNext = (bsi + 1 < bStabs.length) ? bStabs[bsi + 1] : ev.durPulses;
                      var bsHold = Math.max(1, Math.min(2, bsNext - bsP));
                      var bsOff = Math.min(totalSamples - 1, startS + bsP * pulseSamples + 17);
                      if (bsOff >= totalSamples) break;
                      var bsRaw = vlPad.bassTenths;
                      if (bOutroSt === "descending_cadence_walk") {
                        var bwPair = bWalkR[Math.min(bWalkR.length - 1, bsi)];
                        bsRaw = Math.trunc((tonicT * bwPair[0]) / (2 * bwPair[1]));
                      }
                      while (bsRaw > 1180) bsRaw = Math.trunc(bsRaw / 2);
                      while (bsRaw < 360) bsRaw *= 2;
                      var bsVoices = bassMode === "bass_svt" ? [bsRaw] : [bsRaw, bsRaw * 2];
                      mixBassSegment(getCachedVoice(bsVoices, bsHold * plan.pulseMs + 12, bassMode, 0), bsOff, bassMode === "bass_svt" ? 52 : 44);
                    }
                  } else if (bOutroSt === "riff_breakdown_choke" || bOutroSt === "syncopated_chug_tag") {
                    var bChk = bandOps.getOutroChugChokePulses(ev.durPulses);
                    var bRootC = vlPad.bassTenths;
                    while (bRootC > 1180) bRootC = Math.trunc(bRootC / 2);
                    while (bRootC < 360) bRootC *= 2;
                    var bVoicesC = bassMode === "bass_svt" ? [bRootC] : [bRootC, bRootC * 2];
                    for (var bck = 0; bck < bChk.chugs.length; bck++) {
                      var bcp = bChk.chugs[bck];
                      if (bcp >= ev.durPulses) continue;
                      var bckOff = Math.min(totalSamples - 1, startS + bcp * pulseSamples + 17);
                      if (bckOff >= totalSamples) break;
                      mixBassSegment(getCachedVoice(bVoicesC, Math.max(44, plan.pulseMs - 10), bassMode, 0), bckOff, bassMode === "bass_svt" ? 50 : 42);
                    }
                    if (bChk.chokePulse < ev.durPulses) {
                      var fckOff = Math.min(totalSamples - 1, startS + bChk.chokePulse * pulseSamples + 17);
                      if (fckOff < totalSamples) {
                        var fckDur = bOutroSt === "riff_breakdown_choke" ? Math.max(48, Math.trunc((plan.pulseMs * 80) / 100)) : plan.pulseMs;
                        mixBassSegment(getCachedVoice(bVoicesC, fckDur, bassMode, 0), fckOff, bassMode === "bass_svt" ? 54 : 45);
                      }
                    }
                  } else if (bOutroSt === "quiet_clean_deconstruct" || bOutroSt === "chamber_cello_fade" || bOutroSt === "organ_tube_letring" || bOutroSt === "pedal_drone_fade") {
                    var bPedal = vlPad.bassTenths;
                    while (bPedal > 1180) bPedal = Math.trunc(bPedal / 2);
                    while (bPedal < 360) bPedal *= 2;
                    var bPedVoices = bassMode === "bass_svt" ? [bPedal] : [bPedal, bPedal * 2];
                    if (bOutroSt === "pedal_drone_fade" || bOutroSt === "organ_tube_letring") {
                      mixBassSegment(getCachedVoice(bPedVoices, ev.durPulses * plan.pulseMs + 90, bassMode, 0), Math.min(totalSamples - 1, startS + 17), 38);
                    } else if (bOutroSt !== "chamber_cello_fade") {
                      var halfBP = Math.max(2, Math.trunc(ev.durPulses / 2));
                      mixBassSegment(getCachedVoice(bPedVoices, halfBP * plan.pulseMs, bassMode, 0), Math.min(totalSamples - 1, startS + 17), 36);
                      if (halfBP < ev.durPulses && startS + halfBP * pulseSamples + 17 < totalSamples) {
                        mixBassSegment(getCachedVoice(bPedVoices, (ev.durPulses - halfBP) * plan.pulseMs, bassMode, 0), startS + halfBP * pulseSamples + 17, 34);
                      }
                    }
                  } else {
                    var evTransB = ev.transitionMode !== undefined ? ev.transitionMode : activeTransModeRender;
                    var hemMaskB = (ev.isFillBar && !ev.stopTimeDrop && evTransB === 2) ? gravOps.getAmmannHemiolaMask(ev.durPulses) : null;
                    var bL02Acc = (!hemMaskB && ev.l02AccentMask > 0) ? Math.trunc(ev.l02AccentMask) : 0;
                    var bL02Chg = (!hemMaskB && ev.l02AccentMask > 0) ? Math.trunc(ev.l02ChugMask || 0) : 0;
                    var bDotMask = (!hemMaskB && plan.bpm <= 195 && pulseSamples >= 2800) ? Math.trunc(ev.dottedBounceMask || 0) : 0;
                    for (var bp = 0; bp < ev.durPulses; bp++) {
                      if (hemMaskB && !hemMaskB[bp]) continue;
                      var isDotLeadB = Boolean(((bDotMask >>> bp) & 1) === 1 && bp + 1 < ev.durPulses);
                      var isDotPickupB = Boolean(bp > 0 && ((bDotMask >>> (bp - 1)) & 1) === 1);
                      if (!isDotLeadB && !isDotPickupB && bL02Acc > 0 && (((bL02Acc | bL02Chg) >>> bp) & 1) === 0 && bp !== ev.durPulses - 1) continue;
                      var bSubOffS = isDotPickupB ? (pulseSamples >> 1) : 0;
                      var bOff = Math.min(totalSamples - 1, startS + bp * pulseSamples + bSubOffS + 17);
                      if (bOff >= totalSamples) break;
                      var bFreq = vlPad.bassTenths;
                      var isChordChangeNext = Boolean(
                        ev.nextChordStage &&
                        (ev.nextChordStage.rootNum !== chSt.rootNum || ev.nextChordStage.rootDen !== chSt.rootDen)
                      );
                      if (genreCfg.ampProfile === 5 && (bp & 1) === 1 && !hemMaskB) {
                        bFreq = vlPad.bassTenths * 2; // Synthwave 1:1 -> 2:1 pumping octave bass!
                      } else if (ev.isFillBar && !ev.stopTimeDrop && evTransB === 1 && ev.durPulses >= 4 && bp >= ev.durPulses - 2 && ev.nextChordStage) {
                        // Psi_d Antiparallel Chiral Wedge (5'->3' / 3'<-5'): SVT Bass steps DOWNWARD (4:3 -> 9:8 -> target) vetted against active chord!
                        var wTargetT = Math.trunc((tonicT * ev.nextChordStage.rootNum) / (2 * ev.nextChordStage.rootDen));
                        while (wTargetT < Math.trunc(tonicT / 2)) wTargetT *= 2;
                        while (wTargetT >= tonicT) wTargetT = Math.trunc(wTargetT / 2);
                        var rawWedge = (bp === ev.durPulses - 2) ? Math.trunc((wTargetT * 4) / 3) : Math.trunc((wTargetT * 9) / 8);
                        bFreq = guardBassPitchTenths(rawWedge, vlPad.bassTenths, chSt);
                      } else if (ev.isFillBar && !ev.stopTimeDrop && evTransB === 3 && bp === ev.durPulses - 1) {
                        // L01 Geometric Accelerando Bass Octave Launch into section downbeat!
                        bFreq = vlPad.bassTenths * 2;
                      } else if (!ev.stopTimeDrop && ev.psiBassWalk && ev.durPulses >= 4 && bp >= Math.trunc(ev.durPulses / 2) && ev.nextChordStage) {
                        // Stage-1 Psi_d StepRev Walking SVT Bass: chord-quality-matched 3rd (6:5 minor / 5:4 major) + consonance-guarded approach!
                        var walkT = Math.trunc((tonicT * ev.nextChordStage.rootNum) / (2 * ev.nextChordStage.rootDen));
                        while (walkT < Math.trunc(tonicT / 2)) walkT *= 2;
                        while (walkT >= tonicT) walkT = Math.trunc(walkT / 2);
                        var remWalk = ev.durPulses - 1 - bp;
                        var thirdWalkT = chSt.minor ? Math.trunc((vlPad.bassTenths * 6) / 5) : Math.trunc((vlPad.bassTenths * 5) / 4);
                        var rawWalk = remWalk === 0
                          ? (walkT > vlPad.bassTenths ? Math.trunc((walkT * 8) / 9) : Math.trunc((walkT * 9) / 8))
                          : (remWalk === 1 ? thirdWalkT : Math.trunc((vlPad.bassTenths * 3) / 2));
                        bFreq = guardBassPitchTenths(rawWalk, vlPad.bassTenths, chSt);
                      } else if (!ev.stopTimeDrop && isChordChangeNext && ev.durPulses >= 4 && bp === ev.durPulses - 1) {
                        // Directional Just SVT Bass Walkup: step smoothly toward upcoming chord's root, guarded against semitone rubs with active chord!
                        var nxtBassT = Math.trunc((tonicT * ev.nextChordStage.rootNum) / (2 * ev.nextChordStage.rootDen));
                        while (nxtBassT < Math.trunc(tonicT / 2)) nxtBassT *= 2;
                        while (nxtBassT >= tonicT) nxtBassT = Math.trunc(nxtBassT / 2);
                        var candTurn = nxtBassT;
                        if ((ev.phraseIdx & 3) !== 1) {
                          if (nxtBassT > vlPad.bassTenths) {
                            var upStep = Math.trunc((nxtBassT * 8) / 9);
                            candTurn = upStep > vlPad.bassTenths ? upStep : Math.trunc((nxtBassT * 15) / 16);
                          } else {
                            var dnStep = Math.trunc((nxtBassT * 9) / 8);
                            candTurn = dnStep < vlPad.bassTenths ? dnStep : Math.trunc((vlPad.bassTenths * 3) / 2);
                          }
                        }
                        bFreq = guardBassPitchTenths(candTurn, vlPad.bassTenths, chSt);
                      } else if (!ev.stopTimeDrop && !hemMaskB && bp === ev.durPulses - 1 && ev.durPulses >= 6) {
                        bFreq = guardBassPitchTenths(Math.trunc((vlPad.bassTenths * 3) / 2), vlPad.bassTenths, chSt);
                      }
                      var bassVoices = [bFreq, bFreq * 2];
                      if (bassMode === "bass_svt") {
                        var bassRootT = bFreq;
                        while (bassRootT > 1180) bassRootT = Math.trunc(bassRootT / 2);
                        while (bassRootT < 360) bassRootT *= 2;
                        bassVoices = [bassRootT];
                      }
                      var bHold12 = 12;
                      if (isDotLeadB) {
                        bHold12 = 18; // Dotted-8th bass hold (3 sixteenths)!
                      } else if (isDotPickupB) {
                        bHold12 = 6;  // Coupled 16th bass bounce ("a" of beat)!
                      } else if (hemMaskB) {
                        bHold12 = ((bp + 1 < ev.durPulses && !hemMaskB[bp + 1]) ? 24 : 12);
                      } else if (bL02Acc > 0 && ((bL02Acc >>> bp) & 1) === 1) {
                        var bGap = 1;
                        while (bGap < 3 && (bp + bGap) < ev.durPulses - 1 && (((bL02Acc | bL02Chg) >>> (bp + bGap)) & 1) === 0) bGap++;
                        bHold12 = bGap * 12; // Holds 24 (quarter) or 36 (Dotted-Quarter!) smoothly across open L02 gaps
                      }
                      var bSpanMs = Math.trunc((bHold12 * plan.pulseMs) / 12);
                      var effBassDur = (ev.stopTimeDrop && bp === ev.durPulses - 1)
                        ? Math.max(36, bSpanMs - 8)
                        : (bSpanMs + (hemMaskB || isDotPickupB ? 8 : bassTailMs));
                      var zxBassArtic = (zxActive && zxCfg && zxCfg.bassArticMode > 0 && bassMode === "bass_svt")
                        ? (zxCfg.bassArticMode === 1 ? (ev.loud ? 2 : 1) : zxCfg.bassArticMode)
                        : 0;
                      var bSegG;
                      if (zxBassArtic > 0) {
                        var zbKey = "ZB24|" + bassVoices[0] + "|" + effBassDur + "|" + zxBassArtic + (bassVfCode12 ? ("|" + bassVfCode12) : "");
                        bSegG = zxSegCache[zbKey];
                        if (!bSegG) {
                          bSegG = raOps.renderIdealBassSvtInt24([bassVoices[0]], effBassDur, {
                            gainBps: 8500,
                            articMode: zxBassArtic,
                            vfCode12: bassVfCode12 > 0 ? bassVfCode12 : undefined
                          });
                          zxSegCache[zbKey] = bSegG;
                        }
                      } else {
                        bSegG = getCachedVoice(bassVoices, effBassDur, bassMode, 0);
                      }
                      mixBassSegment(bSegG, bOff, ev.loud ? (bassMode === "bass_svt" ? 50 : 42) : (bassMode === "bass_svt" ? 42 : 36));
                    }
                  }
                } else {
                  // Classic Orbital L02 Songs (01..06): 4-String E1..G2 Pitch-Tilted Picked SVT Bass + Consonance-Guarded Walking 5th Pickups!
                  for (var obp = 0; obp < ev.durPulses; obp += 2) {
                    var obOff = Math.min(totalSamples - 1, startS + obp * pulseSamples + 17);
                    if (obOff >= totalSamples) break;
                    var isWalkStep = (ev.durPulses >= 4 && obp >= ev.durPulses - 2 && ev.nextChordStage);
                    var obFreq = isWalkStep ? guardBassPitchTenths(Math.trunc((vlPad.bassTenths * 3) / 2), vlPad.bassTenths, chSt) : vlPad.bassTenths;
                    while (obFreq > 1180) obFreq = Math.trunc(obFreq / 2);
                    while (obFreq < 360) obFreq *= 2;
                    var obDur = Math.min(2, ev.durPulses - obp) * plan.pulseMs + bassTailMs;
                    var obSeg = getCachedVoice([obFreq], obDur, "bass_svt", 0);
                    mixBassSegment(obSeg, obOff, isWalkStep ? 40 : ((ev.mvt === 1 || ev.mvt === 2) ? 48 : 42));
                  }
                }
              }
              continue;
            }

            if (ev.kind === "finale") {
              var finArch = String(ev.outroArchetype || plan.outroArchetype || "unison_ritard_stabs");
              var finStage = ev.chordStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
              var vlFin = progOps.buildVoiceLedChordTenths(finStage, tonicHz);
              var finVoices = [vlFin.bassTenths].concat(vlFin.voiceTenths, [tonicT * 2]);
              if (ev.terminal === "T0") finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 4) / 3), tonicT * 2];
              else if (ev.terminal === "T2") finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 17) / 12), Math.trunc((tonicT * 3) / 2)];
              else if (ev.terminal === "T3" && !finStage.minor) finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 6) / 5), Math.trunc((tonicT * 3) / 2)];
              var emitFinChord = !onlyStem
                ? (playChords || playLead)
                : (onlyStem === "chords" ? playChords : (onlyStem === "lead" ? (!playChords && playLead) : false));
              if (finArch === "riff_breakdown_choke") {
                // Tight dry hard-choked tonic cutoff punch (0 long crash or chord wash!)
                if (emitFinChord) {
                  var chkFinWave = useKeyboardRhythm ? rhythmKeyWave : "palm";
                  mixKeysSegment(getCachedVoice([tonicT, Math.trunc((tonicT * 3) / 2)], Math.min(185, Math.max(80, plan.pulseMs)), chkFinWave, 0, 0, 1024), startS, 58);
                }
                if (emitBass) {
                  var bFinChk = vlFin.bassTenths;
                  while (bFinChk > 1180) bFinChk = Math.trunc(bFinChk / 2);
                  while (bFinChk < 360) bFinChk *= 2;
                  mixBassSegment(getCachedVoice([bFinChk], Math.min(170, Math.max(76, plan.pulseMs)), "bass_svt", 0), startS + 17, 54);
                }
                if (emitDrum) {
                  mixDrumWithChoke("kick", startS, 70);
                  mixDrumWithChoke("snare", startS, 74);
                }
              } else if (finArch === "quiet_clean_deconstruct" || finArch === "chamber_cello_fade" || finArch === "bass_groove_stripdown") {
                // Delicate open let-ring clean guitar / chamber cello / picked-bass harmonic lock (0 loud crash slam!)
                if (emitGtr2 && zxActive && zxCfg && zxCfg.celloMode > 0 && finArch === "chamber_cello_fade") {
                  var finCello = zxOps.renderChamberCelloInt24(vlFin.voiceTenths, ev.durPulses * plan.pulseMs + 920, zxCode12, false, gBps, 2654435769);
                  pushGtr2Slab(finCello, startS, 36);
                }
                if (emitFinChord && finArch !== "bass_groove_stripdown") {
                  var clnFinWave = useKeyboardRhythm ? rhythmKeyWave : (hasActiveDistCart && rigMode === "genre_native" ? "dqf_dist" : "s20");
                  mixKeysSegment(getCachedVoice(vlFin.voiceTenths.concat([tonicT * 2]), ev.durPulses * plan.pulseMs + 680, clnFinWave, 0, 0, 760, false, verseDistCode), startS, finArch === "chamber_cello_fade" ? 28 : 38);
                }
                if (emitBass && finArch !== "chamber_cello_fade") {
                  var bFinCln = vlFin.bassTenths;
                  while (bFinCln > 1180) bFinCln = Math.trunc(bFinCln / 2);
                  while (bFinCln < 360) bFinCln *= 2;
                  mixBassSegment(getCachedVoice([bFinCln], ev.durPulses * plan.pulseMs + 240, "bass_svt", 0), startS + 17, finArch === "bass_groove_stripdown" ? 40 : 34);
                }
                if (emitDrum && finArch !== "chamber_cello_fade") {
                  mixDrumWithChoke("hat_15_warm", startS, 32);
                }
              } else if (finArch === "pedal_drone_fade" || finArch === "organ_tube_letring") {
                // Atmospheric warm Class-A tube + optional Chorale Hammond B3 let-ring sustain + 14in open-close hi-hat decay
                if (emitGtr2 && zxActive && zxCfg && zxCfg.hammondMode > 0 && finArch === "organ_tube_letring" && !useKeyboardRhythm) {
                  var finB3 = zxOps.renderHammondLeslieInt24(vlFin.voiceTenths, ev.durPulses * plan.pulseMs + 860, zxCode12, false, gBps, 2654435769);
                  pushGtr2Slab(finB3, startS, 28);
                }
                if (emitFinChord) {
                  var drnFinWave = useKeyboardRhythm ? rhythmKeyWave : (hasActiveDistCart && rigMode === "genre_native" ? "dqf_dist" : "tube");
                  mixKeysSegment(getCachedVoice(finArch === "organ_tube_letring" ? vlFin.voiceTenths.concat([tonicT * 2]) : finVoices, ev.durPulses * plan.pulseMs + 720, drnFinWave, 0, 0, 800, false, verseDistCode), startS, 38);
                }
                if (emitBass) {
                  var bFinDrn = vlFin.bassTenths;
                  while (bFinDrn > 1180) bFinDrn = Math.trunc(bFinDrn / 2);
                  while (bFinDrn < 360) bFinDrn *= 2;
                  mixBassSegment(getCachedVoice([bFinDrn], ev.durPulses * plan.pulseMs + 320, "bass_svt", 0), startS + 17, 36);
                }
                if (emitDrum) {
                  mixDrumWithChoke("hat_open_close", startS, 34);
                }
              } else {
                if (emitFinChord) {
                  var finWave = useKeyboardRhythm ? rhythmKeyWave : (useGenreDsp ? resolveSectionAmpWave(true, false) : "s20");
                  var finSeg = getCachedVoice(finVoices, ev.durPulses * plan.pulseMs + 480, finWave, 0, 0, 960);
                  mixKeysSegment(finSeg, startS, 64);
                }
                if (emitBass && useGenreDsp) {
                  var bFinFull = vlFin.bassTenths;
                  while (bFinFull > 1180) bFinFull = Math.trunc(bFinFull / 2);
                  while (bFinFull < 360) bFinFull *= 2;
                  mixBassSegment(getCachedVoice([bFinFull], ev.durPulses * plan.pulseMs + 260, "bass_svt", 0), startS + 17, 50);
                }
                if (emitDrum) {
                  mixDrumWithChoke("crash_accent", startS, 68);
                  mixDrumWithChoke("kick", startS, 62);
                  if (finArch === "double_time_drum_flurry" && startS + 1104 < totalSamples) {
                    mixDrumWithChoke("crash", startS + 1104, 48);
                  }
                }
              }
              continue;
            }

            if (needTwoStemPasses || (!emitLead && !emitGtr2 && !emitHarm && !emitLeadVox)) continue;
            renderLeadTrackEvent(ev, startS, i);
          }

          function renderLeadTrackEvent(ev, startS, evIdx) {
            // Track 3A: Scale-Quantized 4-Bar Riff, Guitar 2 Answer (Ch 5), HX1 Harmony/Solo/Chimes (Ch 6) & LV1 Lead Vocal (Ch 7)
            if (ev.kind === "lv_vocal_note") {
              var voxMask8 = soloActive
                ? 255
                : (ev.stemMask8 !== undefined ? (ev.stemMask8 & 255) : 255);
              if (!emitLeadVox || !lvActive || !lvOps || ((voxMask8 & 64) === 0)) return;
              var lvSeedHere = ((plan.generatorSeedU32 || 2654435769) >>> 0);
              var lvRat = Array.isArray(ev.ratio) ? ev.ratio : [1, 1];
              var lvKey = [
                lvRat[0], lvRat[1], ev.durPulses || 1, plan.pulseMs, lvCode12,
                ev.vowelIdx || 0, ev.nextVowelIdx || 0, ev.consKind || 0,
                ev.scoopOn ? 1 : 0, ev.intakeBreath ? 1 : 0, tonicHz, gBps
              ].join("|");
              var lvSeg = lvSegCache[lvKey];
              if (!lvSeg) {
                lvSeg = lvOps.renderLeadVocalSyllableInt24(ev, plan.pulseMs, lvCode12, tonicHz, gBps, lvSeedHere);
                lvSegCache[lvKey] = lvSeg;
              }
              pushLeadVoxSlab(lvSeg, startS, Math.max(16, Math.min(68, Math.trunc(ev.lvGainPct || 38))));
              return;
            }
            if (ev.kind === "hx_ear_candy") {
              var candyMask8 = soloActive
                ? 255
                : (ev.stemMask8 !== undefined ? (ev.stemMask8 & 255) : 255);
              if (!emitHarm || ((candyMask8 & 32) === 0)) return;
              var candyDurMs = Math.max(180, (ev.durPulses || 2) * plan.pulseMs - (ev.chordChangesNextBar ? 18 : 0));
              var vlCandy = progOps.buildVoiceLedChordTenths(ev.chordStage || { rootNum: 1, rootDen: 1, minor: false }, tonicHz);
              var cRootT = vlCandy.bassTenths < 1050 ? vlCandy.bassTenths * 2 : vlCandy.bassTenths;
              var candyGain = Math.max(12, Math.min(36, Math.trunc(ev.hxGainPct || 22)));
              var candyPan = ev.hxPanSign !== undefined ? Math.trunc(ev.hxPanSign) : -1;
              var candyWave = (hasActiveDistCart && rigMode !== "dual_piano" && !isNativeSynthGenre) ? "dqf_dist" : "s20";
              if (ev.candyKind === "bell_harm") {
                var bellF = ev.allowFifthNode ? Math.trunc((cRootT * 3) / 2) * 2 : cRootT * 2;
                while (bellF > 8800) bellF = Math.trunc(bellF / 2);
                pushHarmSlab(getCachedVoice([bellF], candyDurMs, candyWave, candyPan, 0, 760, false, verseDistCode), startS, candyGain, false, false);
              } else {
                var swVoices = ev.allowFifthNode ? [cRootT, Math.trunc((cRootT * 3) / 2), cRootT * 2] : [cRootT, cRootT * 2];
                pushHarmSlab(getCachedVoice(swVoices, candyDurMs, candyWave, candyPan, 0, 740, false, verseDistCode), startS, candyGain, false, false);
              }
              return;
            }
            var allowQ12Sub = Boolean(plan.bpm <= 210 && pulseSamples >= 2400);
            var evOff12Here = (allowQ12Sub && ev.off12 !== undefined) ? Math.trunc(ev.off12) : ((allowQ12Sub && ev.subHalf) ? 6 : 0);
            var evDur12Here = (allowQ12Sub && ev.dur12 !== undefined) ? Math.trunc(ev.dur12) : ((ev.durPulses || 1) * 12);
            var evEndQ12 = ev.pulse * 12 + evOff12Here + evDur12Here;
            var hasImmediateNextLead = (evIdx !== undefined && nextLeadQ12At[evIdx] <= evEndQ12);
            if (ev.kind === "riff_note") {
              var evMask8 = soloActive
                ? 255
                : (ev.stemMask8 !== undefined ? (ev.stemMask8 & 255) : (((ev.stemMask4 === undefined ? 15 : ev.stemMask4) & 15) | 240));
              var isG2Note = Boolean(ev.role === "verse_g2_dyad_answer" || ev.overdubChannel === 5);
              var isHarmNote = Boolean(ev.overdubChannel === 6);
              var isLeadVoxNote = Boolean(ev.overdubChannel === 7);
              var wantPrimaryNote = isLeadVoxNote
                ? (emitLeadVox && ((evMask8 & 64) !== 0))
                : (isHarmNote
                    ? (emitHarm && ((evMask8 & 32) !== 0))
                    : (isG2Note
                        ? (emitGtr2 && ((evMask8 & 16) !== 0))
                        : (emitLead && ((evMask8 & 1) !== 0))));
              var hasHarmTwinInSong = Boolean(!isG2Note && !isHarmNote && !isLeadVoxNote && ev.harmonyRatio && playHarm && ((evMask8 & 32) !== 0));
              var wantHarmTwin = Boolean(hasHarmTwinInSong && emitHarm);
              if (!wantPrimaryNote && !wantHarmTwin) return;
              var effStartS = evOff12Here > 0 ? Math.min(totalSamples - 1, startS + Math.trunc((pulseSamples * evOff12Here) / 12)) : startS;
              var spanMsQ12 = Math.max(32, Math.trunc((evDur12Here * plan.pulseMs) / 12));
              var chR = ev.chordStage || { rootNum: 1, rootDen: 1 };
              // Only palm-muted root chugs transpose blindly in parallel; all melodic notes run through home-key scale + chord-tone gravity!
              var useParallelPower = Boolean(ev.palm);
              var foldedR = mOps.resolveMelodicRatioWithGravity(ev.ratio, chR, Math.trunc(ev.relPulse || 0), ev.durPulses || 1, useParallelPower);
              var riffF = Math.trunc((tonicT * foldedR[0]) / foldedR[1]) * (ev.octaveMul || 1);
              if (!ev.palm && riffF < tonicT) riffF *= 2;

              var isLoudRiff = Boolean(ev.loud) || alwaysDistLead;
              var isSoloRiffSec = (ev.secKind === "bridge" || ev.secKind === "climax");
              var isVerseG2Answer = (ev.role === "verse_g2_dyad_answer");
              var isGentleOutroBell = (ev.role === "outro_clean_bell" || ev.role === "outro_drone_bloom" || isVerseG2Answer);
              // CLASS-32 Unified Physical Guitar Rig: route palm-muted chugs through the SAME dqf_dist Karplus-Strong guitar + tube amp (palmMute: true) so palm mutes chug warmly instead of swapping to plastic woodblock clicks!
              var useCartLead = Boolean(rigMode !== "dual_piano" && hasActiveDistCart && !isNativeSynthGenre);
              var isPreChorusLead = (ev.secKind === "prechorus");
              var activeLeadDist = isGentleOutroBell
                ? verseDistCode
                : ((isLoudRiff || ev.palm)
                    ? distCode
                    : (isPreChorusLead && mainDistCfg
                        ? distOps.encodeDist13({
                            topology: Math.max(2, mainDistCfg.topology),
                            driveIdx: Math.max(3, mainDistCfg.driveIdx - 1),
                            midFocus: mainDistCfg.midFocus,
                            cabBody: mainDistCfg.cabBody,
                            sustainComp: Math.max(1, mainDistCfg.sustainComp - 1)
                          })
                        : verseLeadDistCode));
              var noteWave = rigMode === "dual_piano" ? "piano_grand"
                : (useCartLead ? "dqf_dist" : resolveSectionAmpWave(Boolean(ev.loud) || !isGentleOutroBell, Boolean(ev.palm)));
              // Seat electric guitar in its true 6-string C3=132 Hz base register (half of C4=264 Hz keyboard tonicT):
              // Normal riffs (octaveMul=1) sit on wound A2/D3/G3 strings (132..255 Hz); octave lifts & Bridge Solos climb smoothly one octave to singing G3/B3 strings (220..440 Hz, never 2x double-jumping to 520..900 Hz)!
              var alreadyOctLifted = (ev.octaveMul || 1) >= 2;
              if (noteWave === "dqf_dist" && !isHarmNote && !isGentleOutroBell && !ev.palm) {
                riffF = Math.trunc(riffF / 2);
                if (isSoloRiffSec && !alreadyOctLifted && riffF < Math.trunc((tonicT * 9) / 10)) {
                  riffF *= 2;
                }
                if (riffF < Math.trunc(tonicT / 2)) riffF *= 2;
              } else if (noteWave === "piano_grand" && !ev.palm && !alreadyOctLifted && riffF < Math.trunc((tonicT * 3) / 2)) {
                riffF *= 2;
              }
              var maxLeadCeilT = isSoloRiffSec ? Math.min(4550, Math.trunc((tonicT * 9) / 5)) : (alreadyOctLifted || isHarmNote ? Math.min(3650, Math.trunc((tonicT * 7) / 5)) : Math.min(3100, Math.trunc((tonicT * 6) / 5)));
              while (!ev.palm && !isGentleOutroBell && riffF > maxLeadCeilT && riffF > Math.trunc(tonicT / 2)) {
                riffF = Math.trunc(riffF / 2);
              }
              while (riffF > tonicT * 4) riffF = Math.trunc(riffF / 2);
              var relPulseHere = Math.trunc(ev.relPulse || 0);
              var isUpstrokePick = (relPulseHere & 1) === 1 ? 1 : 0;
              var humanPickVel = isUpstrokePick
                ? (isLoudRiff ? 840 : 795)
                : (relPulseHere === 0 ? (isLoudRiff ? 975 : 930) : (isLoudRiff ? 930 : 885));
              if (ev.palm) {
                var riserSt = (ev.chugRiserStep !== undefined && ev.chugRiserStep >= 0) ? Math.trunc(ev.chugRiserStep) : -1;
                if (riserSt >= 0) {
                  humanPickVel = Math.min(1024, 860 + riserSt * 24);
                } else if (ev.secKind === "prechorus" || isLoudRiff) {
                  humanPickVel = Math.min(1015, 890 + relPulseHere * 16);
                } else {
                  humanPickVel = Math.max(humanPickVel, 885);
                }
              }

              var humanArticActive = (plan.bpm <= 260);
              var pickWeylHash = prngOps.mixU32((((plan.generatorSeedU32 || 2654435769) >>> 0) ^ Math.imul((relPulseHere + ((ev.phraseIdx & 1) * 16)) + 1, 2246822519)) >>> 0);
              var pickPosVar = humanArticActive ? ((pickWeylHash % 3) - 1) : 0;
              var isConnectedFollow = Boolean(humanArticActive && evIdx !== undefined && prevConnectedLead[evIdx] === 1 && !ev.palm && noteWave === "dqf_dist");
              var useLegatoSlur = Boolean(isConnectedFollow && (isUpstrokePick === 1 || (evDur12Here <= 12 && ((pickWeylHash >>> 3) & 1) === 1)));
              // CLASS-33 Pitch Discipline: NEVER auto-inject random [8, 9] (-204c) whole-tone slides on 1/3 of notes when leadArtic === "head_on"!
              // Slides ONLY fire on explicit producer/arranger transitionSlide cues or when the user selects "legato_slide" / "rare_bend".
              var effGraceRatio = ev.graceFromRatio || null;
              if (humanArticActive && !effGraceRatio && (leadArtic === "legato_slide" || (leadArtic === "rare_bend" && isSoloRiffSec)) && noteWave === "dqf_dist" && !ev.palm && !isG2Note && !isHarmNote && !isLeadVoxNote && (ev.durPulses || 1) >= 3 && ((pickWeylHash >>> 5) % 4) === 0) {
                effGraceRatio = [foldedR[0] * 8, foldedR[1] * 9];
              }
              var allowSlideHere = Boolean(
                effGraceRatio &&
                ((ev.durPulses || 1) * plan.pulseMs) > 130 &&
                (Boolean(ev.transitionSlide) || leadArtic === "legato_slide" || (leadArtic === "rare_bend" && isSoloRiffSec && (ev.durPulses || 1) >= 2))
              );
              // Left-hand fretting-finger string mute: trim 6 ms before re-picked notes (and -8 ms before chord changes) so notes never bleed dissonantly!
              var nxtChR = ev.nextChordStage || chR;
              var barChordChanges = Boolean(
                ev.chordChangesNextBar ||
                nxtChR.rootNum !== chR.rootNum ||
                nxtChR.rootDen !== chR.rootDen ||
                Boolean(nxtChR.minor) !== Boolean(chR.minor)
              );
              var barPulsesHere = (plan.phrases && ev.phraseIdx !== undefined && plan.phrases[ev.phraseIdx])
                ? plan.phrases[ev.phraseIdx].pulses
                : (plan.barLen || 8);
              var endsAtChordChange = Boolean(barChordChanges && (relPulseHere * 12 + evOff12Here + evDur12Here >= barPulsesHere * 12));
              var isSparseOutroLead = Boolean(ev.secKind === "outro" && !ev.palm && !hasImmediateNextLead);
              var isOutroUnisonStab = (ev.role === "outro_unison_stab");
              var isBridgeSoloVoice = (ev.role === "hx_bridge_solo");
              var useFretMute = Boolean(noteWave === "dqf_dist" && hasImmediateNextLead && !allowSlideHere && !isOutroUnisonStab && !isBridgeSoloVoice);
              var outroLetRingBonus = (isSparseOutroLead && !endsAtChordChange)
                ? Math.min(340, Math.max(170, plan.pulseMs))
                : ((isBridgeSoloVoice && !endsAtChordChange) ? Math.min(240, Math.max(65, Math.trunc((plan.pulseMs * 88) / 100))) : 0);
              // Smooth 24 ms natural amp-cabinet finger-transition overlap (spanMsQ12 + 22) prevents chopped MIDI-gate vacuum holes between melody notes!
              var noteDurMs = Math.max(42, ev.palm
                ? (spanMsQ12 + (endsAtChordChange ? 8 : Math.min(36, Math.max(16, Math.trunc(plan.pulseMs / 3)))))
                : (useFretMute
                    ? (endsAtChordChange ? Math.max(44, spanMsQ12 + 4) : (spanMsQ12 + 22))
                    : (endsAtChordChange
                        ? Math.max(48, spanMsQ12 + 6)
                        : (spanMsQ12 + outroLetRingBonus + (hasImmediateNextLead ? 24 : Math.min(135, Math.max(36, Math.trunc((plan.pulseMs * 64) / 100))))))));
              var useResidualCarry = Boolean(isSparseOutroLead || useLegatoSlur);
              var panRiff = isHarmNote
                ? (ev.hxPanSign !== undefined ? Math.trunc(ev.hxPanSign) : -1)
                : (useKeyboardRhythm ? 1 : (ev.role === "wc_octave" ? 1 : (ev.role === "gate2_octave" ? -1 : 1)));
              var baseRiffGain = isHarmNote && ev.hxGainPct !== undefined
                ? Math.trunc(ev.hxGainPct)
                : (ev.ch1TuckGainPct !== undefined
                    ? Math.trunc(ev.ch1TuckGainPct)
                    : (ev.palm
                        ? ((ev.chugRiserStep !== undefined && ev.chugRiserStep >= 0) ? (30 + Math.min(7, ev.chugRiserStep)) : (ev.secKind === "prechorus" || isLoudRiff ? 32 : 30))
                        : (isVerseG2Answer ? 23 : (ev.role === "outro_clean_bell" || ev.role === "outro_drone_bloom" ? 24 : (isLoudRiff ? 33 : 29)))));
              var liftedBaseGain = (soloLiftOn && isSoloRiffSec) ? Math.trunc((baseRiffGain * 115) / 100) : baseRiffGain;
              var leadGainHere = scaleLeadGain(baseRiffGain, isSoloRiffSec);
              var effNoteVib = Boolean(allowLeadVib || ev.hxVibrato);
              var effHarmHaas = Boolean(ev.hxHaasWide);
              function emitPrimaryRiffVoice(vSeg) {
                if (!wantPrimaryNote) return;
                if (isLeadVoxNote) pushLeadVoxSlab(vSeg, effStartS, liftedBaseGain);
                else if (isHarmNote) pushHarmSlab(vSeg, effStartS, baseRiffGain, isSoloRiffSec, effHarmHaas);
                else if (isG2Note) pushGtr2Slab(vSeg, effStartS, liftedBaseGain, true);
                else mixLeadSegment(vSeg, effStartS, leadGainHere);
              }

              var activeVoiceCount = 1;
              var graceF = 0;
              if (allowSlideHere) {
                // effGraceRatio is in home-key coordinates: resolve via chord-tone gravity (NEVER double-multiply by chR.root!)
                var gfFold = mOps.resolveMelodicRatioWithGravity(effGraceRatio, chR, relPulseHere, 1, false);
                if (gfFold[0] === foldedR[0] && gfFold[1] === foldedR[1]) {
                  gfFold = mOps.foldOctaveRatio(foldedR[0] * 8, foldedR[1] * 9);
                }
                var gfCents = centsTenthsFromRatio(gfFold[0], gfFold[1]);
                var gfIvs = Array.isArray(chR.intervals) && chR.intervals.length > 0
                  ? chR.intervals
                  : [[1, 1], chR.minor ? [6, 5] : [5, 4], [3, 2]];
                var gfClashes = false;
                for (var gfi = 0; gfi < gfIvs.length; gfi++) {
                  var gCt = mOps.foldOctaveRatio((chR.rootNum || 1) * gfIvs[gfi][0], (chR.rootDen || 1) * gfIvs[gfi][1]);
                  var gCc = centsTenthsFromRatio(gCt[0], gCt[1]);
                  var gDf = Math.min(Math.abs(gfCents - gCc), 12000 - Math.abs(gfCents - gCc));
                  if (gDf >= 160 && gDf <= 1380) { gfClashes = true; break; }
                }
                if (!gfClashes) {
                  graceF = Math.trunc((tonicT * gfFold[0]) / gfFold[1]) * (ev.octaveMul || 1);
                  if (!ev.palm && graceF < tonicT) graceF *= 2;
                  if (noteWave === "dqf_dist" && !isHarmNote && !isGentleOutroBell && !ev.palm) {
                    graceF = Math.trunc(graceF / 2);
                    if (isSoloRiffSec && !alreadyOctLifted && graceF < Math.trunc((tonicT * 9) / 10)) graceF *= 2;
                    if (graceF < Math.trunc(tonicT / 2)) graceF *= 2;
                  } else if (noteWave === "piano_grand" && !ev.palm && graceF < Math.trunc((tonicT * 3) / 2)) {
                    graceF *= 2;
                  }
                  while (!ev.palm && !isGentleOutroBell && graceF > maxLeadCeilT && graceF > Math.trunc(tonicT / 2)) graceF = Math.trunc(graceF / 2);
                  while (graceF > tonicT * 4) graceF = Math.trunc(graceF / 2);
                  graceF = Math.max(Math.trunc((riffF * 7) / 8), Math.min(Math.trunc((riffF * 9) / 8), graceF));
                }
              }
              if (allowSlideHere && graceF > 0 && graceF !== riffF) {
                var slideWave = noteWave;
                if (ev.obliquePedalBend && !ev.palm) {
                  // Polyphonic Country/Blues/Rock Oblique Pedal Bend (lower voice bends graceF -> riffF while upper 3:2 string holds steady!)
                  var pedalTopF = Math.min(14080, Math.trunc((riffF * 3) / 2));
                  activeVoiceCount = 2;
                  if (wantPrimaryNote) emitPrimaryRiffVoice(getCachedVoice([riffF, pedalTopF], noteDurMs, slideWave, panRiff, graceF, humanPickVel, effNoteVib, activeLeadDist, isUpstrokePick, false, true, false, pickPosVar, useResidualCarry, false, false));
                } else {
                  if (wantPrimaryNote) emitPrimaryRiffVoice(getCachedVoice([riffF], noteDurMs, slideWave, panRiff, graceF, humanPickVel, effNoteVib, activeLeadDist, isUpstrokePick, false, false, false, pickPosVar, useResidualCarry, false, useLegatoSlur));
                }
              } else {
                var rVoices = [riffF];
                var phHere = (plan.phrases && ev.phraseIdx !== undefined) ? plan.phrases[ev.phraseIdx] : null;
                var isOctaveIntroHook = Boolean(phHere && phHere.introStage === "octave_dyad_halftime_drop" && !ev.palm);
                if (isOutroUnisonStab && !useKeyboardRhythm) {
                  var stabRootF = riffF;
                  while (stabRootF > tonicT * 2 && stabRootF > 1400) stabRootF = Math.trunc(stabRootF / 2);
                  if (stabRootF < tonicT) stabRootF *= 2;
                  rVoices = [stabRootF, Math.trunc((stabRootF * 3) / 2)];
                } else if (isVerseG2Answer && !useKeyboardRhythm) {
                  rVoices = [riffF, Math.min(14080, Math.trunc((riffF * 3) / 2))];
                } else if (noteWave === "piano_grand" && rigMode === "dual_piano") {
                  rVoices = [Math.trunc(riffF / 2), riffF];
                } else if (!isHarmNote && !useKeyboardRhythm && useGenreDsp && !hasHarmTwinInSong && (isOctaveIntroHook || (ev.role === "gate2_octave" && (genreCfg.voicingMode === 1 || genreCfg.voicingMode === 2 || genreCfg.voicingMode === 5)))) {
                  rVoices = [riffF, riffF * 2]; // Classic 90s / Siamese Dream 1:2 octave-dyad hook anchored on wound-string riffF!
                } else if (!isHarmNote && !isG2Note && !isLeadVoxNote && !isSoloRiffSec && isLoudRiff && !useKeyboardRhythm && useGenreDsp && !hasHarmTwinInSong && noteWave === "dqf_dist" && ev.gate === 2 && relPulseHere === 0 && (ev.durPulses || 1) >= 2) {
                  rVoices = [riffF, Math.trunc((riffF * 3) / 2)]; // Loud Chorus/Intro Bar-1 Downbeat 1:1 + 3:2 Power-Chord Guitar Anchor!
                }
                activeVoiceCount = rVoices.length;
                var kxPreChorusPinch = Boolean(kxActive && kxCfg.guitarWallMode === 3 && ev.isSectionEndBar && ev.leadsIntoLoud && !hasImmediateNextLead);
                var usePinchSqueal = Boolean((ev.pinchHarmonic || kxPreChorusPinch) && (isLoudRiff || alwaysDistLead || kxPreChorusPinch) && activeVoiceCount === 1 && !ev.palm && noteWave === "dqf_dist");
                var palmVoicesHere = (ev.palm && noteWave === "dqf_dist") ? [riffF, Math.trunc((riffF * 3) / 2)] : rVoices;
                if (wantPrimaryNote) emitPrimaryRiffVoice(getCachedVoice(palmVoicesHere, noteDurMs, noteWave, useApcNativeDelay ? -1 : panRiff, 0, humanPickVel, (effNoteVib || usePinchSqueal) && !ev.palm, activeLeadDist, isUpstrokePick, useFretMute, false, usePinchSqueal, pickPosVar, useResidualCarry, Boolean(ev.palm), Boolean(useLegatoSlur && !ev.palm && activeVoiceCount === 1)));
              }

              // Studio Lead Space vs Tight Chug Lock: keep palm-muted chugs & polyphonic power walls dry, while letting sustained single-note leads & phrase throws breathe through consonant studio delay!
              var isChugLocked = Boolean(
                ev.palm ||
                activeVoiceCount > 2 ||
                noteWave === "wall_fuzz"
              );
              var durPNow = ev.durPulses || 1;
              var isSparseThrow = Boolean(!hasImmediateNextLead || durPNow >= 2);
              var resolvedHarmRel = ev.harmonyRatio ? mOps.resolveHarmonyRatioWithGravity(foldedR, ev.harmonyRatio, chR) : null;
              var leadCentsHere = centsTenthsFromRatio(foldedR[0], foldedR[1]);
              var harmCentsHere = resolvedHarmRel
                ? centsTenthsFromRatio(foldedR[0] * resolvedHarmRel[0], foldedR[1] * resolvedHarmRel[1])
                : -1;
              if (wantPrimaryNote && !isG2Note && !isHarmNote && !isLeadVoxNote) {
                leadDelayNotes.push({
                  startSample: startS,
                  endSample: startS + durPNow * pulseSamples,
                  centsTenths: leadCentsHere,
                  harmCentsTenths: harmCentsHere,
                  chugLock: isChugLocked,
                  skipFeed: !isSparseThrow
                });
              }

              if (wantHarmTwin && resolvedHarmRel) {
                var harmF = Math.trunc((riffF * resolvedHarmRel[0]) / resolvedHarmRel[1]);
                var maxHarmCeilT = isSoloRiffSec ? Math.min(13600, tonicT * 4) : Math.min(11400, tonicT * 3);
                while (harmF > maxHarmCeilT && harmF > tonicT) {
                  harmF = Math.trunc(harmF / 2);
                }
                if (kxActive && kxCfg.guitarWallMode >= 2 && harmF > Math.trunc((tonicT * 9) / 4) && ev.hxPanSign === undefined) {
                  harmF = Math.trunc(harmF / 2); // Seat harmony in focused center-mid pocket below Ch 1 lead!
                }
                var harmPan = ev.hxPanSign !== undefined ? Math.trunc(ev.hxPanSign) : ((kxActive && kxCfg.guitarWallMode >= 2) ? -1 : -1);
                var harmGainBase = ev.hxGainPct !== undefined ? Math.trunc(ev.hxGainPct) : ((kxActive && kxCfg.guitarWallMode >= 2) ? 16 : 15);
                // CLASS-32 Twin-Guitarist Double-Track Separation: +11 ms (528-sample) human pocket micro-offset + opposite pick-zone comb & rightWall amp voicing so Ch 6 sounds like a 2nd guitarist, never a fused Casio chord!
                var harmStartS = Math.min(totalSamples - 1, effStartS + 528);
                var harmDistUse = (noteWave === "dqf_dist" && isLoudRiff) ? rightWallDistCode : activeLeadDist;
                var harmCombVar = pickPosVar === 0 ? 1 : -pickPosVar;
                pushHarmSlab(getCachedVoice([harmF], Math.max(36, noteDurMs - 11), noteWave, harmPan, 0, 825, effNoteVib, harmDistUse, isUpstrokePick ^ 1, useFretMute, false, false, harmCombVar, false), harmStartS, harmGainBase, isSoloRiffSec, effHarmHaas);
              }
              return;
            }

            // Track 3B: Classic Orbital L02 Melodic Motif Lead (Unified on Dual-Channel Alnico + Tube Cartridge & -38% Balanced Mix)
            if (emitLead) {
              var ch = ev.chordStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
              var vlLead = progOps.buildVoiceLedChordTenths(ch, tonicHz);
              var isLoudOrb = (ev.mvt === 1 || ev.mvt === 2 || alwaysDistLead);
              var isSoloOrb = (ev.mvt === 2);
              var orbDistCode = isLoudOrb ? distCode : verseDistCode;
              var orbLeadWave = rigMode === "dual_piano" ? "piano_grand"
                : (hasActiveDistCart ? "dqf_dist" : wMode);
              var orbDriveHere = (orbLeadWave === "dqf_dist" && orbDistCode >= 4096 && orbDistCode < 8192)
                ? ((orbDistCode >>> 3) & 7)
                : 0;
              var orbDistLock = Boolean(isLoudOrb || orbLeadWave === "fuzz" || orbLeadWave === "wall_fuzz" || (orbLeadWave === "dqf_dist" && orbDriveHere >= 3));
              if (ev.pair[0] === 0 && ev.pair[1] === 0) {
                var p7Voices = playChords ? [vlLead.voiceTenths[0], vlLead.voiceTenths[vlLead.voiceTenths.length - 1]] : vlLead.voiceTenths;
                var p7Seg = getCachedVoice(p7Voices, ev.durPulses * plan.pulseMs + 190, orbLeadWave, 0, 0, 880, allowLeadVib, orbDistCode);
                mixLeadSegment(p7Seg, startS, scaleLeadGain(30, isSoloOrb));
                leadDelayNotes.push({
                  startSample: startS,
                  endSample: startS + (ev.durPulses || 1) * pulseSamples,
                  centsTenths: centsTenthsFromRatio(ch.rootNum, ch.rootDen),
                  harmCentsTenths: -1,
                  chugLock: true
                });
              } else {
                var rInfo = mOps.pairToRatioInfo(ev.pair[0], ev.pair[1]);
                var transNum = rInfo.num * ch.rootNum;
                var transDen = rInfo.den * ch.rootDen;
                var folded = mOps.foldOctaveRatio(transNum, transDen);
                var leadF = Math.trunc((tonicT * folded[0]) / folded[1]);
                if ((orbLeadWave === "piano_grand" || (orbLeadWave === "dqf_dist" && isSoloOrb)) && leadF < tonicT * 2) leadF *= 2;
                else if (ev.mvt === 2 || (ev.op >= 1 && ev.op <= 4 && leadF < Math.trunc((tonicT * 5) / 4))) {
                  leadF = leadF * 2;
                }
                while (leadF > tonicT * 4) leadF = Math.trunc(leadF / 2);
                var panDir = ev.op === 0 ? -1 : 1;
                var orbTailMs = hasImmediateNextLead ? 12 : 110;
                var lSeg = getCachedVoice([leadF], ev.durPulses * plan.pulseMs + orbTailMs, orbLeadWave, panDir, 0, 920, allowLeadVib, orbDistCode);
                mixLeadSegment(lSeg, startS, scaleLeadGain(ev.op === 0 ? 26 : (isLoudOrb ? 32 : 28), isSoloOrb));
                var orbSparseThrow = Boolean(!hasImmediateNextLead || (ev.durPulses || 1) >= 2);
                leadDelayNotes.push({
                  startSample: startS,
                  endSample: startS + (ev.durPulses || 1) * pulseSamples,
                  centsTenths: centsTenthsFromRatio(folded[0], folded[1]),
                  harmCentsTenths: -1,
                  chugLock: orbDistLock,
                  skipFeed: !orbSparseThrow
                });
              }
            }
          }

          var chordChangeSamples = [];
          var chordDelaySpans = [];
          var nFxBlocks = Math.max(1, Math.trunc((totalSamples + 63) / 64));
          var keysChorusBypassMap = fxCfg.chorusMode > 0 ? new Uint8Array(nFxBlocks) : null;
          if (Array.isArray(plan.phrases)) {
            for (var cpi = 0; cpi < plan.phrases.length; cpi++) {
              var curPh = plan.phrases[cpi];
              if (curPh && curPh.chordStage) {
                chordDelaySpans.push({
                  startSample: curPh.startPulse * pulseSamples,
                  endSample: (curPh.startPulse + curPh.pulses) * pulseSamples,
                  chordStage: curPh.chordStage
                });
              }
              if (keysChorusBypassMap && curPh && curPh.bypassKeysLfoChorus) {
                var cb0 = Math.max(0, Math.trunc((curPh.startPulse * pulseSamples) / 64));
                var cb1 = Math.min(nFxBlocks, Math.trunc(((curPh.startPulse + curPh.pulses) * pulseSamples + 63) / 64));
                for (var cbi = cb0; cbi < cb1; cbi++) keysChorusBypassMap[cbi] = 1;
              }
              if (cpi > 0) {
                var prvPh = plan.phrases[cpi - 1];
                var curCs = (curPh && curPh.chordStage) || null;
                var prvCs = (prvPh && prvPh.chordStage) || null;
                if (curCs && prvCs && (curCs.rootNum !== prvCs.rootNum || curCs.rootDen !== prvCs.rootDen || Boolean(curCs.minor) !== Boolean(prvCs.minor))) {
                  chordChangeSamples.push(curPh.startPulse * pulseSamples);
                }
              }
            }
          }

          if (useSplitKeysBus && stemL && stemR) {
            if (phaserMode > 0 && fxCfg.routing === 2) {
              var keysPhaserGate = bandOps.buildPhaserConsonanceGateMap(totalSamples, keysDelayNotes, chordDelaySpans, plan.bandOrbit, plan.phrases, pulseSamples);
              fxOps.processPhaserStereoInt24(stemL, stemR, phaserMode, keysPhaserGate);
            }
            if (fxCfg.chorusMode > 0) fxOps.processChorusStereoInt24(stemL, stemR, fxCfg.chorusMode, keysChorusBypassMap);
            if (fxCfg.delaySubdiv > 0 && fxCfg.routing === 2) {
              var keysHarmMap = fxOps.buildDelayHarmonicMap(totalSamples, keysDelayNotes, chordDelaySpans);
              fxOps.processDelayStereoInt24(stemL, stemR, fxCfg.delaySubdiv, Math.max(0, fxCfg.delayMix - 1), pulseSamples, chordChangeSamples, keysHarmMap);
            }
            // Console EQ Carve (CLASS-26 / LV1): apply gentle -2 dB (812/1024) 1.1..2.9 kHz formant pocket dip on Ch 2 rhythm guitars during active vocal bars!
            if (wantVocalGuitarCarve && lvOps && Array.isArray(plan.phrases)) {
              var carveQ10Val = lvCfg ? lvCfg.carveQ10 : 812;
              for (var vpi = 0; vpi < plan.phrases.length; vpi++) {
                var vPh = plan.phrases[vpi];
                if (vPh && vPh.lvActiveInBar) {
                  lvOps.applyVocalPocketCarveToRangeInt24(
                    stemL,
                    stemR,
                    vPh.startPulse * pulseSamples,
                    (vPh.startPulse + vPh.pulses) * pulseSamples,
                    carveQ10Val
                  );
                }
              }
            }
            for (var ki = 0; ki < totalSamples; ki++) {
              mixL[ki] += stemL[ki];
              mixR[ki] += stemR[ki];
            }
            if (needTwoStemPasses) {
              stemL.fill(0);
              stemR.fill(0);
              leadDelayNotes = [];
            }
          }

          if (needTwoStemPasses) {
            for (var liEv = 0; liEv < plan.events.length; liEv++) {
              var evL = plan.events[liEv];
              if (evL.kind === "chord_pad" || evL.kind === "finale") continue;
              var startSL = evL.pulse * pulseSamples;
              if (startSL >= totalSamples) continue;
              renderLeadTrackEvent(evL, startSL, liEv);
            }
          }

          if (useSplitLeadBus && stemL && stemR) {
            if (phaserMode > 0) {
              var leadPhaserGate = bandOps.buildPhaserConsonanceGateMap(totalSamples, leadDelayNotes, chordDelaySpans, plan.bandOrbit, plan.phrases, pulseSamples);
              fxOps.processPhaserStereoInt24(stemL, stemR, phaserMode, leadPhaserGate);
            }
            // CLASS-31 Guard: Keep tube/distorted guitar leads 100% free of synthetic 80s LFO chorus swirl (even in routing === 2; reserve lead chorus for Piano/Synth or APC atmospheric delay)!
            var isTubeOrDistGuitarLead = Boolean(rigMode !== "dual_piano" && !isNativeSynthGenre && mainDistCfg && mainDistCfg.topology > 0);
            if (fxCfg.chorusMode > 0 && (!isTubeOrDistGuitarLead || useApcNativeDelay)) {
              fxOps.processChorusStereoInt24(stemL, stemR, fxCfg.chorusMode);
            }
            if (effLeadDelaySubdiv > 0) {
              var leadHarmMap = fxOps.buildDelayHarmonicMap(totalSamples, leadDelayNotes, chordDelaySpans);
              fxOps.processDelayStereoInt24(stemL, stemR, effLeadDelaySubdiv, effLeadDelayMix, pulseSamples, chordChangeSamples, leadHarmMap);
            }
            // Mic'd 4x12 Cabinet Early-Reflection Room Seat (7% wet) places lead guitar physically back inside the drum/rhythm stage
            if (fxCfg.limiterMode > 0) {
              fxOps.processRoomStereoInt24(stemL, stemR, 680);
            }
            for (var li = 0; li < totalSamples; li++) {
              mixL[li] += stemL[li];
              mixR[li] += stemR[li];
            }
          }
          stemL = null;
          stemR = null;

          // Track 4: Section-Dynamic 9-Piece Studio Drum Kit (B20 Bronze Cymbals, Speed-Aware 16ths..800 BPM, Choke & L-C-R Toms)
          if (emitDrum) {
            var halfPulseS = pulseSamples >> 1;
            var allow16thHat = (plan.bpm <= 220 && halfPulseS >= 1800);
            var isHyperBpm = (plan.bpm > 460);
            var customGrid = (o.customBeatGrid && Array.isArray(o.customBeatGrid.kick) && o.customBeatGrid.steps > 0) ? o.customBeatGrid : null;
            if (customGrid) {
              var gSteps = customGrid.steps;
              // 16-step Beatmaker grids run at 16th-note resolution (2 steps per 8th-note song pulse: Snare 4 & 12 -> Beats 2 & 4!)
              var subPerPulse = gSteps >= 12 ? 2 : 1;
              for (var cp = 0; cp < plan.totalPulses - 4; cp++) {
                for (var cSub = 0; cSub < subPerPulse; cSub++) {
                  if (cSub === 1 && isHyperBpm) continue;
                  var csIdx = (cp * subPerPulse + cSub) % gSteps;
                  var cSamp = cp * pulseSamples + (cSub === 1 ? halfPulseS : 0);
                  if (cSamp >= totalSamples) continue;
                  var customHasCrash = (customGrid.tom[csIdx] === 4);
                  if (customGrid.kick[csIdx]) mixDrumWithChoke("kick", cSamp, cSub === 1 ? 58 : 68);
                  if (customGrid.snare[csIdx] === 2) mixDrumWithChoke("ghost", cSamp, 42);
                  else if (customGrid.snare[csIdx]) mixDrumWithChoke("snare", cSamp, 68);
                  if (!customHasCrash) {
                    var cHatV = customGrid.hat[csIdx];
                    if (cHatV === 4) mixDrumWithChoke("hat_sizzle", cSamp, 50);
                    else if (cHatV === 2) mixDrumWithChoke("hat_o", cSamp, 52);
                    else if (cHatV === 3) mixDrumWithChoke("ride", cSamp, 54);
                    else if (cHatV && (!isHyperBpm || (cp & 1) === 0)) {
                      mixDrumWithChoke((cSub === 1 || (csIdx & 1) === 1) ? "hat_c_tip" : "hat_c", cSamp, cSub === 1 ? 34 : 46);
                    }
                  }
                  if (customGrid.tom[csIdx] === 1) mixDrumWithChoke("tom_hi", cSamp, 62);
                  else if (customGrid.tom[csIdx] === 2) mixDrumWithChoke("tom_mid", cSamp, 62);
                  else if (customGrid.tom[csIdx] === 3) mixDrumWithChoke("tom_lo", cSamp, 64);
                  else if (customHasCrash) mixDrumWithChoke("crash", cSamp, 66);
                }
              }
            } else if (useGenreDsp) {
              var grv = genreCfg.drumGroove;
              var isElecKit = Boolean(grv === 5 || genreCfg.ampProfile === 4 || genreCfg.ampProfile === 5);
              // Retired legacy eerie ride cymbal in acoustic song grooves in favor of harvested 15in Warm Loose / Half-Open Bark Hi-Hats!
              var rideVoice = isElecKit ? "ride_elec" : "hat_15_warm";
              var aksakWord = grv === 3 ? prngOps.buildAmmannWord(2) : (grv === 4 ? prngOps.buildAmmannWord(3) : null);
              var phCursor = 0;
              for (var dp = 0; dp < plan.totalPulses - 4; dp++) {
                while (phCursor + 1 < plan.phrases.length && dp >= plan.phrases[phCursor + 1].startPulse) {
                  phCursor++;
                }
                var actPh = plan.phrases[phCursor] || plan.phrases[0];
                var dMask4 = (soloActive || actPh.stemMask4 === undefined) ? 15 : (actPh.stemMask4 & 15);
                if ((dMask4 & 8) === 0) continue;
                var relB = dp - actPh.startPulse;
                var dSample = dp * pulseSamples;
                var isIntroSec = (actPh.secKind === "intro" || actPh.secKind === "breakdown");
                var isLoudD = Boolean(actPh.loud);
                var useRideSec = (actPh.secKind === "bridge" || actPh.secKind === "chorus2" || actPh.secKind === "chorus3" || actPh.secKind === "climax" || actPh.secKind === "breakdown");
                var dScale = isLoudD ? 100 : (isIntroSec ? 76 : 88);
                kxDrumPh = actPh;
                kxDrumRelB = relB;
                kxDrumElec = isElecKit;
                if (kxActive && kxCfg.hatArticMode >= 1 && !isElecKit && !isHyperBpm && !actPh.isFillBar && !actPh.stopTimeDrop && (useRideSec || isIntroSec) && (relB === 2 || relB === 6)) {
                  mixDrumWithChoke("hat_pedal", dSample, Math.trunc((26 * dScale) / 100));
                }

                // Splashy B20 / TR-707-909 Crash cymbal on loud section entries & Pre-Chorus lift (with ML-25 Dual-Crash +23 ms Haas & Mid-Chorus Shimmer!)
                var isSecEntry = (dp === actPh.startPulse && (actPh.idx === 1 || !plan.phrases[actPh.idx - 2] || plan.phrases[actPh.idx - 2].secKind !== actPh.secKind));
                var hasCrashHere = Boolean(isSecEntry && (isLoudD || actPh.secKind === "prechorus"));
                if (hasCrashHere) {
                  var useAccentCrash = (actPh.secKind === "chorus2" || actPh.secKind === "chorus3" || actPh.secKind === "bridge" || actPh.secKind === "climax");
                  var entryCrashKind = isElecKit ? "crash_elec" : (useAccentCrash ? "crash_accent" : "crash");
                  mixDrumWithChoke(entryCrashKind, dSample, isLoudD ? 58 : 44);
                  if (!isElecKit && actPh.dualEntryCrash && dSample + 1104 < totalSamples) {
                    mixDrumWithChoke(useAccentCrash ? "crash" : "crash_accent", dSample + 1104, 42);
                  }
                }
                if (Array.isArray(actPh.extraCymbalHits)) {
                  for (var eci = 0; eci < actPh.extraCymbalHits.length; eci++) {
                    var ech = actPh.extraCymbalHits[eci];
                    if (ech.relPulse === relB && !hasCrashHere) {
                      hasCrashHere = true;
                      mixDrumWithChoke(ech.kind || "crash_accent", dSample, Math.trunc((ech.velPct * dScale) / 100));
                    }
                  }
                }
                if (actPh.chorusSizzleMode === "ride_and_open_shimmer") {
                  useRideSec = true;
                }
                // ML-25 Twin-Pedal Double-Kick Triplet (subDenom===3: 0, 1/3, 2/3) & 16th Gallop Sub-Hits!
                var hasZeroSubDoubleKick = false;
                if (!actPh.isFillBar && !actPh.stopTimeDrop && !isHyperBpm && Array.isArray(actPh.doubleKickHits)) {
                  for (var dkh = 0; dkh < actPh.doubleKickHits.length; dkh++) {
                    var dkObj = actPh.doubleKickHits[dkh];
                    if (dkObj.relPulse !== relB) continue;
                    var subDen = Math.max(1, Math.trunc(dkObj.subDenom || 1));
                    var subNum = Math.max(0, Math.trunc(dkObj.subNumer || 0));
                    if (subNum === 0) hasZeroSubDoubleKick = true;
                    var dkSamp = dSample + Math.trunc((pulseSamples * subNum) / subDen);
                    if (dkSamp < totalSamples) {
                      mixDrumWithChoke(dkObj.rightFoot ? "kick_r" : "kick", dkSamp, Math.trunc((dkObj.velPct * dScale) / 100));
                    }
                  }
                }
                // Harvested Tribal 2-Head Tom + Ghost-Snare Jungle Pocket (skin-banger / groove-gladiator / percussion-prophet)!
                if (!actPh.isFillBar && !actPh.stopTimeDrop && !isHyperBpm && Array.isArray(actPh.tribalTomHits)) {
                  for (var tth = 0; tth < actPh.tribalTomHits.length; tth++) {
                    var ttObj = actPh.tribalTomHits[tth];
                    if (ttObj.relPulse !== relB) continue;
                    var tSubDen = Math.max(1, Math.trunc(ttObj.subDenom || 1));
                    var tSubNum = Math.max(0, Math.trunc(ttObj.subNumer || 0));
                    var ttSamp = dSample + Math.trunc((pulseSamples * tSubNum) / tSubDen);
                    if (ttSamp < totalSamples) {
                      mixDrumWithChoke(ttObj.kind || "tom_lo", ttSamp, Math.trunc((ttObj.velPct * dScale) / 100));
                    }
                  }
                }

                // Synthwave / Electronic build_drop Snare-Riser Roll on final bar of prechorus (mask 11) before Drop slam!
                var isBuildRiserEnd = Boolean(
                  plan.songForm === "build_drop" &&
                  actPh.secKind === "prechorus" &&
                  (actPh.stemMask4 & 15) === 11 &&
                  (!plan.phrases[actPh.idx] || plan.phrases[actPh.idx].secKind !== "prechorus")
                );
                if (isBuildRiserEnd) {
                  var riserVel = Math.min(78, 42 + relB * 5);
                  mixDrumWithChoke("snare", dSample, riserVel);
                  if (!isHyperBpm && relB >= Math.trunc(actPh.pulses / 2) && dSample + halfPulseS < totalSamples) {
                    mixDrumWithChoke("ghost", dSample + halfPulseS, Math.max(32, riserVel - 12));
                  }
                  continue;
                }

                var phTransM = actPh.transitionMode !== undefined ? actPh.transitionMode : activeTransModeRender;
                // Pre-Chorus 1..2-Pulse Stop-Time Vacuum: Mode 5 chokes dead-silent on its final pulse; Mode 0 fires dry Snare 505 pickup flam!
                if (actPh.stopTimeDrop && relB >= actPh.pulses - actPh.stopTimeDrop) {
                  if (phTransM === 5) continue;
                  var isFinalVacPulse = (relB === actPh.pulses - 1);
                  mixDrumWithChoke(isFinalVacPulse ? "snare" : "ghost", dSample, isFinalVacPulse ? 72 : 46);
                  continue;
                }

                // 6-Archetype Band Outro Drums (Unison Stabs, Chug Choke, Clean Deconstruct, Double-Time Tom Flurry, Descending Walk, Drone Fade)!
                if (actPh.outroStage === "unison_ritard_stabs" || actPh.outroStage === "descending_cadence_walk") {
                  var dStabs = (Array.isArray(actPh.outroStabPulses) && actPh.outroStabPulses.length > 0)
                    ? actPh.outroStabPulses
                    : (actPh.outroStage === "descending_cadence_walk"
                        ? bandOps.getOutroWalkdownPulses(actPh.pulses, planTimeSig)
                        : bandOps.getOutroUnisonStabPulses(actPh.pulses, planTimeSig));
                  for (var dsi = 0; dsi < dStabs.length; dsi++) {
                    if (dStabs[dsi] === relB) {
                      mixDrumWithChoke("kick", dSample, 66);
                      if (actPh.outroStage === "unison_ritard_stabs" || (dsi & 1) === 1) {
                        mixDrumWithChoke("snare", dSample, 74);
                      }
                      var walkTom = dsi === 0 ? "tom_hi" : (dsi === 1 ? "tom_mid" : "tom_lo");
                      mixDrumWithChoke(actPh.outroStage === "descending_cadence_walk" ? walkTom : "tom_lo", dSample, 62);
                      if (!hasCrashHere) mixDrumWithChoke("crash_ride", dSample, 54);
                      break;
                    }
                  }
                  continue;
                }
                if (actPh.outroStage === "riff_breakdown_choke" || actPh.outroStage === "syncopated_chug_tag") {
                  var dChk = bandOps.getOutroChugChokePulses(actPh.pulses);
                  for (var dci = 0; dci < dChk.chugs.length; dci++) {
                    if (dChk.chugs[dci] === relB) {
                      mixDrumWithChoke("kick", dSample, 68);
                      mixDrumWithChoke("hat_c", dSample, 46);
                      break;
                    }
                  }
                  if (relB === dChk.chokePulse) {
                    mixDrumWithChoke("kick", dSample, 72);
                    mixDrumWithChoke("snare", dSample, 78);
                    if (actPh.outroStage === "syncopated_chug_tag" && !hasCrashHere) {
                      mixDrumWithChoke("hat_o", dSample, 50);
                    }
                  }
                  continue;
                }
                if (actPh.introStage === "lone_motif_flam_slam" && (dMask4 & 8) !== 0) {
                  // Staged Lone-Motif Intro: subtle steady quarter-note closed/warm hat timekeeping anchor -> final 2-pulse snare flam slam into Verse 1!
                  if (actPh.isSectionEndBar && relB === Math.max(0, actPh.pulses - 2)) {
                    mixDrumWithChoke(isElecKit ? "hat_o" : "hat_open_close", dSample, 48);
                  } else if (actPh.isSectionEndBar && relB === actPh.pulses - 1) {
                    mixDrumWithChoke("kick", dSample, 58);
                    mixDrumWithChoke(isElecKit ? "snare" : "snare_flam", dSample, 70);
                  } else if ((relB & 1) === 0) {
                    mixDrumWithChoke(isElecKit ? "hat_c" : "hat_15_warm", dSample, relB === 0 ? 32 : 26);
                  }
                  continue;
                }
                if ((actPh.introStage === "clean_strum_hat_pocket" || actPh.introStage === "octave_dyad_halftime_drop") && !actPh.loud && (dMask4 & 8) !== 0) {
                  // Crisp Beat-1 Kick + steady quarter-note Warm 15in Hi-Hat count-in pulse so clean strums & syncopated octave hooks lock to Beat 1!
                  if (relB === 0) mixDrumWithChoke("kick", dSample, 42);
                  if (actPh.isSectionEndBar && relB === actPh.pulses - 1) {
                    mixDrumWithChoke("kick", dSample, 54);
                    mixDrumWithChoke(isElecKit ? "snare" : "snare_flam", dSample, 66);
                  } else if ((relB & 1) === 0) {
                    mixDrumWithChoke(isElecKit ? "hat_c" : "hat_15_warm", dSample, relB === 0 ? 36 : 28);
                  }
                  continue;
                }
                if (actPh.introStage === "clean_palm_pluck_pickup" && !actPh.isSectionEndBar) {
                  // Heartbeat Kick + Warm 15in Hat pulse under clean syncopated palm-mute pluck intro!
                  if (relB === 0 || relB === Math.trunc(actPh.pulses / 2)) {
                    mixDrumWithChoke("kick", dSample, 48);
                    mixDrumWithChoke("hat_15_warm", dSample, 36);
                  }
                  continue;
                }
                if (actPh.outroStage === "quiet_clean_deconstruct" || actPh.outroStage === "chamber_cello_fade") {
                  if (actPh.outroStage === "chamber_cello_fade") continue;
                  if (relB === 0) {
                    mixDrumWithChoke("kick", dSample, 38);
                    if (!hasCrashHere) mixDrumWithChoke(rideVoice, dSample, 36);
                  } else if (relB === Math.trunc(actPh.pulses / 2)) {
                    mixDrumWithChoke("ghost", dSample, 30);
                    mixDrumWithChoke(rideVoice, dSample, 32);
                  }
                  continue;
                }
                if (actPh.outroStage === "bass_groove_stripdown") {
                  // Picked Bass + Warm 15in Hi-Hat + Ghost-Snare Studio Pocket Strip-Down Outro!
                  if (relB === 0 || relB === Math.max(2, Math.trunc(actPh.pulses / 2) + 1)) {
                    mixDrumWithChoke("kick", dSample, 46);
                  }
                  if (relB === Math.trunc(actPh.pulses / 2)) {
                    mixDrumWithChoke("ghost", dSample, 40);
                  }
                  if ((relB & 1) === 0) {
                    mixDrumWithChoke("hat_15_warm", dSample, 36);
                  }
                  continue;
                }
                if (actPh.outroStage === "pedal_drone_fade" || actPh.outroStage === "organ_tube_letring") {
                  if (relB === 0) {
                    mixDrumWithChoke("kick", dSample, 44);
                    if (actPh.outroStage === "pedal_drone_fade") mixDrumWithChoke("tom_lo", dSample, 42);
                    if (!isElecKit && !hasCrashHere) mixDrumWithChoke("hat_open_close", dSample, 36);
                  } else if (actPh.outroStage === "pedal_drone_fade" && relB === Math.trunc(actPh.pulses / 2)) {
                    mixDrumWithChoke("tom_lo", dSample, 34);
                  }
                  continue;
                }
                if (actPh.outroStage === "double_time_drum_flurry") {
                  if (actPh.isSectionEndBar && relB >= Math.max(2, actPh.pulses - 4)) {
                    // Final bar of Flurry Outro: spacious 8th-note descending Big-Room Tom cascade into Beat-1 finale crash (0 64-hit 16th tom carpet!)
                    var flStep = relB - Math.max(2, actPh.pulses - 4);
                    var flVoice = flStep === 0 ? "tom_hi" : (flStep === 1 ? "tom_mid" : (flStep === 2 ? "tom_lo" : (isElecKit ? "snare" : "snare_flam")));
                    var flVelD = Math.min(76, 58 + flStep * 5);
                    mixDrumWithChoke("kick", dSample, Math.min(68, 54 + flStep * 4));
                    mixDrumWithChoke(flVoice, dSample, flVelD);
                    if (flStep === 3 && !isHyperBpm && halfPulseS >= 4200 && dSample + halfPulseS < totalSamples) {
                      mixDrumWithChoke("snare", dSample + halfPulseS, Math.max(48, flVelD - 6));
                    }
                  } else {
                    // Driving arena crash-ride rock groove across Bars 1..(N-1) of Flurry Outro
                    if ((relB & 1) === 0 || relB === 3) mixDrumWithChoke("kick", dSample, 62);
                    if (relB === 2 || relB === 6) mixDrumWithChoke("snare", dSample, 72);
                    if (!hasCrashHere) mixDrumWithChoke("crash_ride", dSample, (relB & 1) === 0 ? 52 : 44);
                  }
                  continue;
                }
                if (actPh.outroStage === "double_time_blitz") {
                  mixDrumWithChoke((relB & 1) === 0 ? "kick" : "snare", dSample, (relB & 1) === 0 ? 66 : 72);
                  if (!hasCrashHere) mixDrumWithChoke("crash_ride", dSample, 52);
                  continue;
                }
                if (actPh.outroStage === "halftime_crash_tag") {
                  var halfBeatP = Math.max(2, actPh.pulses >> 1);
                  var syncKickP = Math.min(actPh.pulses - 1, halfBeatP + 1);
                  if (relB === 0 || (!isHyperBpm && relB === syncKickP)) {
                    mixDrumWithChoke("kick", dSample, 64);
                  }
                  if (relB === halfBeatP) {
                    mixDrumWithChoke("snare", dSample, 74);
                  }
                  if (!hasCrashHere && (relB & 1) === 0) {
                    mixDrumWithChoke("crash_ride", dSample, 52);
                  }
                  continue;
                }

                // Human-drummer physical spacing guards (CLASS-24):
                //   1. Reserve multi-beat section-transition tom/drum fills strictly for real section boundaries (actPh.isSectionEndBar).
                //   2. Enforce >= 116 ms (5600 samples @ 48 kHz, <= 128 BPM) between consecutive Q20 Big-Room Tom hits and >= 88 ms (4200 samples) on 16th snare ruffs.
                var allowTom16th = Boolean(!isHyperBpm && halfPulseS >= 5600);
                var allowSnare16th = Boolean(!isHyperBpm && halfPulseS >= 4200);
                var isSecEndFill = Boolean(actPh.isFillBar && actPh.isSectionEndBar);

                // Mode 1 (Harvested 14in Open-Close Foot-Choke Hat + 15 ms Snare Flam Launch -> Beat-1 Crash; retired eerie cymbal_roll & rev_swell!):
                if ((phTransM === 1 || (isIntroSec && actPh.leadsIntoLoud)) && actPh.isSectionEndBar && actPh.pulses >= 4 && relB === actPh.pulses - 2) {
                  mixDrumWithChoke(isElecKit ? "hat_o" : "hat_open_close", dSample, actPh.leadsIntoLoud ? 48 : 40);
                  if (actPh.leadsIntoLoud && dSample + pulseSamples < totalSamples) {
                    mixDrumWithChoke(isElecKit ? "snare" : "snare_flam", dSample + pulseSamples, 68);
                  }
                }

                // Mode 2 (AMMANN_239 3:2 Metric Cross-Shear Fill): full-band Kick + Snare + Floor-Tom unison stabs on section-end hemiola pulses!
                if (isSecEndFill && phTransM === 2) {
                  var hemMaskD = gravOps.getAmmannHemiolaMask(actPh.pulses);
                  if (hemMaskD[relB]) {
                    var isLastHem = (relB >= actPh.pulses - 3);
                    mixDrumWithChoke("kick", dSample, Math.trunc((64 * dScale) / 100));
                    mixDrumWithChoke("snare", dSample, Math.trunc(((isLastHem ? 74 : 66) * dScale) / 100));
                    mixDrumWithChoke(isLastHem ? "tom_lo" : "tom_mid", dSample, Math.trunc((58 * dScale) / 100));
                    if (isLastHem && !hasCrashHere) mixDrumWithChoke("hat_o", dSample, Math.trunc((46 * dScale) / 100));
                  }
                  continue;
                }

                // Mode 3 (L01 Geometric Accelerando [Quarter -> 8ths -> Crisp 16th Snare Pickup]): retired 32nd-note qtrPulseS machine-gun burst!
                if (isSecEndFill && phTransM === 3 && relB >= Math.max(2, actPh.pulses - 4)) {
                  var remL01 = actPh.pulses - relB; // 4, 3, 2, 1
                  if (remL01 === 4) {
                    mixDrumWithChoke("tom_hi", dSample, Math.trunc((56 * dScale) / 100));
                  } else if (remL01 === 3) {
                    mixDrumWithChoke("tom_mid", dSample, Math.trunc((60 * dScale) / 100));
                  } else if (remL01 === 2) {
                    mixDrumWithChoke("tom_lo", dSample, Math.trunc((64 * dScale) / 100));
                    if (allowSnare16th && dSample + halfPulseS < totalSamples) {
                      mixDrumWithChoke("ghost", dSample + halfPulseS, Math.trunc((48 * dScale) / 100));
                    }
                  } else {
                    mixDrumWithChoke("kick", dSample, Math.trunc((62 * dScale) / 100));
                    mixDrumWithChoke(isElecKit ? "snare" : "snare_flam", dSample, Math.trunc((72 * dScale) / 100));
                    if (allowSnare16th && dSample + halfPulseS < totalSamples) {
                      mixDrumWithChoke("snare", dSample + halfPulseS, Math.trunc((64 * dScale) / 100));
                    }
                  }
                  continue;
                }

                // Mode 4 (8th-Note Snare + Floor-Tom + Climbing String-Chug Build): unison snare+floor-tom section-end crescendo!
                if (isSecEndFill && phTransM === 4 && relB >= Math.max(2, Math.trunc(actPh.pulses / 2))) {
                  var bStart4 = Math.max(2, Math.trunc(actPh.pulses / 2));
                  var bSpan4 = Math.max(1, actPh.pulses - bStart4);
                  var bProg4 = relB - bStart4;
                  var bVel4 = Math.trunc(((48 + Math.trunc((bProg4 * 26) / bSpan4)) * dScale) / 100);
                  mixDrumWithChoke("kick", dSample, Math.max(38, bVel4 - 6));
                  mixDrumWithChoke("snare", dSample, bVel4);
                  mixDrumWithChoke("tom_lo", dSample, Math.max(36, bVel4 - 4));
                  if (relB === actPh.pulses - 1 && !hasCrashHere) {
                    mixDrumWithChoke("hat_o", dSample, Math.trunc((46 * dScale) / 100));
                  }
                  if (allowSnare16th && relB === actPh.pulses - 1 && dSample + halfPulseS < totalSamples) {
                    mixDrumWithChoke("ghost", dSample + halfPulseS, Math.max(32, bVel4 - 10));
                  }
                  continue;
                }

                // Mode 5 (Karplus Bridge Pick-Scrape + Wide 28ms Stereo Snare/Floor-Tom Flam + 1p Choke):
                if (isSecEndFill && phTransM === 5 && relB >= Math.max(2, actPh.pulses - 3)) {
                  var flamTargetP = actPh.stopTimeDrop > 0 ? (actPh.pulses - actPh.stopTimeDrop - 1) : (actPh.pulses - 1);
                  if (relB === flamTargetP) {
                    mixDrumWithChoke("kick", dSample, Math.trunc((66 * dScale) / 100));
                    mixDrumWithChoke("snare", dSample, Math.trunc((74 * dScale) / 100));
                    var flamOffS = Math.min(totalSamples - 1, dSample + 1344); // 28 ms @ 48 kHz wide stereo flam!
                    if (flamOffS < totalSamples) {
                      mixDrumWithChoke("tom_lo", flamOffS, Math.trunc((70 * dScale) / 100));
                    }
                  } else if (relB < flamTargetP) {
                    mixDrumWithChoke("tom_mid", dSample, Math.trunc((56 * dScale) / 100));
                  }
                  continue;
                }

                // Mode 6 (True Quarter-Beat Grohl / Bonham 8th-Note Triplets Across Beats 3 & 4: 6 Spacious Hand-Hand-Foot Hits, 0 24th-Note Machine-Gun!):
                if (isSecEndFill && phTransM === 6 && relB >= Math.max(0, actPh.pulses - 4)) {
                  var startP6 = Math.max(0, actPh.pulses - 4);
                  var relFill6 = relB - startP6;
                  var tripStepS = Math.trunc((pulseSamples * 2) / 3); // 3 hits per 2 eighth-pulses = authentic 8th-note triplets!
                  if (!isHyperBpm && tripStepS >= 5200) {
                    // Fire 3-hit quarter-beat triplet group on relFill6 === 0 (Beat 3) and relFill6 === 2 (Beat 4)
                    if (relFill6 === 0 || relFill6 === 2) {
                      var TRIP_6 = ["tom_hi", "tom_mid", "kick", "snare", "tom_lo", isElecKit ? "snare" : "snare_flam"];
                      var TVEL_6 = [60, 58, 66, 68, 66, 74];
                      var base6 = relFill6 === 0 ? 0 : 3;
                      for (var ti6 = 0; ti6 < 3; ti6++) {
                        var tSamp6 = dSample + ti6 * tripStepS;
                        if (tSamp6 < totalSamples) {
                          mixDrumWithChoke(TRIP_6[base6 + ti6], tSamp6, Math.trunc((TVEL_6[base6 + ti6] * dScale) / 100));
                        }
                      }
                    }
                  } else {
                    // Fast-tempo (>165 BPM) fallback: spacious authoritative 8th-note linear Hand-Foot cascade!
                    var fastV6 = relFill6 === 0 ? "tom_hi" : (relFill6 === 1 ? "kick" : (relFill6 === 2 ? "tom_lo" : (isElecKit ? "snare" : "snare_flam")));
                    mixDrumWithChoke(fastV6, dSample, Math.trunc(((relFill6 === 3 ? 72 : 62) * dScale) / 100));
                  }
                  continue;
                }

                // Mode 7 (Controlled Cabinet-Feedback Harmonic Bloom): spacious Floor-Tom + Half-Open Bark Hat heartbeat under H2/H3 feedback!
                if (isSecEndFill && phTransM === 7 && relB >= Math.max(2, actPh.pulses - 4)) {
                  var rem7 = actPh.pulses - relB;
                  if (rem7 === 4 || rem7 === 2) {
                    mixDrumWithChoke("kick", dSample, Math.trunc((58 * dScale) / 100));
                    mixDrumWithChoke("tom_lo", dSample, Math.trunc((56 * dScale) / 100));
                    if (!hasCrashHere) mixDrumWithChoke("hat_bark", dSample, Math.trunc((46 * dScale) / 100));
                  } else if (rem7 === 1) {
                    mixDrumWithChoke(isElecKit ? "snare" : "snare_flam", dSample, Math.trunc((72 * dScale) / 100));
                  } else if (!hasCrashHere) {
                    mixDrumWithChoke("hat_15_warm", dSample, Math.trunc((42 * dScale) / 100));
                  }
                  continue;
                }

                // Mid-Section 4th-Bar Subtle 1-Pulse Pocket Pickup (keeps Beat 1-3 drum groove intact mid-Verse/mid-Chorus!):
                if (actPh.isFillBar && !actPh.isSectionEndBar && genreCfg.flairLevel >= 1 && relB === actPh.pulses - 1) {
                  var midPickVar = ((Math.trunc(actPh.idx || 1) + (plan.drumPocketVariant || 0)) & 3);
                  if (midPickVar === 0) {
                    mixDrumWithChoke(isElecKit ? "hat_o" : "hat_open_close", dSample, Math.trunc((44 * dScale) / 100));
                    if (allowSnare16th && dSample + halfPulseS < totalSamples) {
                      mixDrumWithChoke("ghost", dSample + halfPulseS, Math.trunc((38 * dScale) / 100));
                    }
                  } else if (midPickVar === 1 && isLoudD) {
                    mixDrumWithChoke("tom_lo", dSample, Math.trunc((56 * dScale) / 100));
                  } else if (midPickVar === 2) {
                    mixDrumWithChoke("snare", dSample, Math.trunc((60 * dScale) / 100));
                  } else {
                    mixDrumWithChoke("kick", dSample, Math.trunc((54 * dScale) / 100));
                    if (!isElecKit && !hasCrashHere) mixDrumWithChoke("hat_bark", dSample, Math.trunc((40 * dScale) / 100));
                  }
                  continue;
                }

                // Tick-3 (135 deg) Section-End Turnaround Drum Fill: 4 Varied Studio Tom/Flam/Bark Cascades (pacing-guarded via allowTom16th!)
                if (isSecEndFill && genreCfg.flairLevel >= 1 && relB >= Math.max(2, actPh.pulses - 4)) {
                  var fillStep = relB - Math.max(2, actPh.pulses - 4);
                  var fillVar = ((Math.trunc(actPh.idx || 1) + (plan.drumPocketVariant || 0)) & 3);
                  if (fillVar === 0) {
                    // Variant 0: Snare + optional slow-tempo ghost ruff -> Mid-Tom -> Floor-Tom + Snare Flam Launch!
                    if (fillStep === 0) {
                      mixDrumWithChoke("snare", dSample, Math.trunc((64 * dScale) / 100));
                      if (allowSnare16th && dSample + halfPulseS < totalSamples) {
                        mixDrumWithChoke("ghost", dSample + halfPulseS, Math.trunc((44 * dScale) / 100));
                      }
                    } else if (fillStep === 2) {
                      mixDrumWithChoke("tom_mid", dSample, Math.trunc((62 * dScale) / 100));
                      if (allowTom16th && dSample + halfPulseS < totalSamples) {
                        mixDrumWithChoke("tom_lo", dSample + halfPulseS, Math.trunc((58 * dScale) / 100));
                      }
                    } else if (fillStep === 3) {
                      mixDrumWithChoke("kick", dSample, Math.trunc((60 * dScale) / 100));
                      mixDrumWithChoke(isElecKit ? "snare" : "snare_flam", dSample, Math.trunc((70 * dScale) / 100));
                    }
                  } else if (fillVar === 1) {
                    // Variant 1: Syncopated Hi-Tom -> Kick gap -> Mid+Floor Tom Flam!
                    if (fillStep === 0) mixDrumWithChoke("tom_hi", dSample, Math.trunc((60 * dScale) / 100));
                    else if (fillStep === 1) mixDrumWithChoke("kick", dSample, Math.trunc((56 * dScale) / 100));
                    else if (fillStep === 2) mixDrumWithChoke("tom_mid", dSample, Math.trunc((64 * dScale) / 100));
                    else {
                      mixDrumWithChoke("tom_lo", dSample, Math.trunc((68 * dScale) / 100));
                      if (!isElecKit && !hasCrashHere) mixDrumWithChoke("hat_bark", dSample, Math.trunc((44 * dScale) / 100));
                    }
                  } else if (fillVar === 2) {
                    // Variant 2: Linear Hand-Foot Pocket Fill (Ghost -> Snare -> Kick+OpenClose -> Snare Flam)
                    if (fillStep === 0) mixDrumWithChoke("ghost", dSample, Math.trunc((44 * dScale) / 100));
                    else if (fillStep === 1) mixDrumWithChoke("snare", dSample, Math.trunc((66 * dScale) / 100));
                    else if (fillStep === 2) {
                      mixDrumWithChoke("kick", dSample, Math.trunc((58 * dScale) / 100));
                      if (!isElecKit && !hasCrashHere) mixDrumWithChoke("hat_open_close", dSample, Math.trunc((42 * dScale) / 100));
                    } else {
                      mixDrumWithChoke(isElecKit ? "snare" : "snare_flam", dSample, Math.trunc((70 * dScale) / 100));
                    }
                  } else {
                    // Variant 3: Spacious 8th-Note Descending Big-Room Tom Cascade into Snare Flam
                    var fillKind3 = fillStep === 0 ? "tom_hi" : (fillStep === 1 ? "tom_mid" : (fillStep === 2 ? "tom_lo" : (isElecKit ? "snare" : "snare_flam")));
                    mixDrumWithChoke(fillKind3, dSample, Math.trunc((65 * dScale) / 100));
                    if (fillStep === 3) {
                      mixDrumWithChoke("kick", dSample, Math.trunc((58 * dScale) / 100));
                    } else if (fillStep === 2 && allowSnare16th && dSample + halfPulseS < totalSamples) {
                      mixDrumWithChoke("ghost", dSample + halfPulseS, Math.trunc((46 * dScale) / 100));
                    }
                  }
                  continue;
                }

                // L02 L_rad & Iso-L_rad Drum Pocket Coupling: Kick 505 reinforces P1..P4/P7 parity snaps; Ghost Snare whispers on off-beat P0 wire-swaps!
                if (!isHyperBpm && actPh.l02AccentMask > 0 && relB > 0) {
                  var isBackbeatSlot = (planTimeSig === "4_4" && (relB === 2 || relB === 6)) || (planTimeSig === "12_8" && (relB === 3 || relB === 9)) || (planTimeSig === "6_8" && relB === 3);
                  if (((actPh.l02AccentMask >>> relB) & 1) === 1 && (!isBackbeatSlot || isLoudD)) {
                    mixDrumWithChoke("kick", dSample, Math.trunc((54 * dScale) / 100));
                  } else if (!isIntroSec && !isBackbeatSlot && ((actPh.l02ChugMask >>> relB) & 1) === 1 && (relB & 1) === 1) {
                    mixDrumWithChoke("ghost", dSample, Math.trunc((33 * dScale) / 100));
                  }
                }

                var slot8 = relB & 7;
                var cymAllowHere = !hasCrashHere && (!isHyperBpm || (slot8 & 1) === 0);
                var phCrashRide = String(actPh.crashRideMode || "none");
                var useCrashRideHere = Boolean(
                  isLoudD &&
                  !hasCrashHere &&
                  (phCrashRide === "eighth_roar" ? !isHyperBpm : (phCrashRide === "quarter_wash" && (relB & 1) === 0))
                );
                var closedHatSlot = (relB & 1) === 1 ? "hat_c_tip" : "hat_c";
                function resolveChorusCymbal(defaultCym) {
                  return useCrashRideHere ? (isElecKit ? "crash_elec" : "crash_ride") : defaultCym;
                }
                if (planTimeSig === "3_4") {
                  // 3/4 Heavy Waltz / Triple Meter (6 pulses = 3 quarter beats: Kick on 0 & loud 3, True Snare backbeat on 2 & 4)
                  var s34 = relB % 6;
                  if (s34 === 0 || (isLoudD && s34 === 3)) mixDrumWithChoke("kick", dSample, Math.trunc((60 * dScale) / 100));
                  if (s34 === 2 || (isLoudD && s34 === 4)) {
                    mixDrumWithChoke("snare", dSample, Math.trunc((66 * dScale) / 100));
                  } else if (s34 === 4) {
                    mixDrumWithChoke("ghost", dSample, Math.trunc((44 * dScale) / 100));
                  }
                  if (!hasCrashHere && (!isHyperBpm || (s34 & 1) === 0) && (isLoudD || (s34 & 1) === 0)) {
                    mixDrumWithChoke(isLoudD && s34 === 5 ? "hat_sizzle" : (useRideSec ? rideVoice : closedHatSlot), dSample, Math.trunc((46 * dScale) / 100));
                  }
                } else if (planTimeSig === "6_8") {
                  // 6/8 Slow Compound Anthem (6 pulses = 3+3 dotted quarters: Kick on 0 + pickup 5, Big Arena Snare on 3, rolling 8th hats/ride)
                  var s68 = relB % 6;
                  if (s68 === 0 || (isLoudD && (s68 === 2 || s68 === 5))) mixDrumWithChoke("kick", dSample, Math.trunc((60 * dScale) / 100));
                  if (s68 === 3) mixDrumWithChoke("snare", dSample, Math.trunc((72 * dScale) / 100));
                  else if (!isHyperBpm && !isLoudD && s68 === 5) mixDrumWithChoke("ghost", dSample, 34);
                  if (!hasCrashHere && (!isHyperBpm || s68 === 0 || s68 === 3)) {
                    mixDrumWithChoke(isLoudD && s68 === 5 ? "hat_sizzle" : (useRideSec ? rideVoice : closedHatSlot), dSample, Math.trunc(((s68 === 0 || s68 === 3 ? 50 : 38) * dScale) / 100));
                  }
                } else if (planTimeSig === "5_4") {
                  // 5/4 Asymmetric Quintuple (10 pulses = 3+3+2+2: Kick on 0, 3, 6; Snare on 4, 8; Ghost on 2, 9)
                  var s54 = relB % 10;
                  if (s54 === 0 || s54 === 3 || s54 === 6) mixDrumWithChoke("kick", dSample, Math.trunc((58 * dScale) / 100));
                  if (s54 === 4 || s54 === 8) mixDrumWithChoke("snare", dSample, Math.trunc((68 * dScale) / 100));
                  else if (!isHyperBpm && (s54 === 2 || s54 === 9)) mixDrumWithChoke("ghost", dSample, 35);
                  if (!hasCrashHere && (!isHyperBpm || (s54 & 1) === 0)) {
                    mixDrumWithChoke(isLoudD && s54 === 9 ? "hat_o" : (useRideSec ? rideVoice : closedHatSlot), dSample, Math.trunc((46 * dScale) / 100));
                  }
                } else if (grv === 6 || planTimeSig === "12_8") {
                  // APC 12/8 Compound Precision Kit (20in B20 Ride Bell verses, syncopated baritone kicks, ghost snares)
                  var s12 = relB % 12;
                  if (s12 === 0 || s12 === 5 || (isLoudD && s12 === 7)) mixDrumWithChoke("kick", dSample, Math.trunc((58 * dScale) / 100));
                  if (s12 === 3 || s12 === 9) mixDrumWithChoke("snare", dSample, Math.trunc((68 * dScale) / 100));
                  else if ((s12 === 2 || s12 === 11) && !isHyperBpm) mixDrumWithChoke("ghost", dSample, 36);
                  if (!hasCrashHere && ((s12 % 3) === 0 || s12 === 2 || s12 === 8) && (!isHyperBpm || (s12 % 3) === 0)) {
                    mixDrumWithChoke(isLoudD ? (s12 === 9 ? "hat_sizzle" : (useRideSec ? rideVoice : closedHatSlot)) : rideVoice, dSample, Math.trunc((50 * dScale) / 100));
                  }
                } else if (grv === 3 || planTimeSig === "7_8") {
                  // 7/8 Spoonman Aksak Rock Kit (2+2+3)
                  var s7 = relB % 7;
                  if (s7 === 0 || s7 === 3) mixDrumWithChoke("kick", dSample, Math.trunc((58 * dScale) / 100));
                  if (s7 === 2 || s7 === 5) mixDrumWithChoke("snare", dSample, Math.trunc((66 * dScale) / 100));
                  if (!hasCrashHere && (!isHyperBpm || s7 === 0 || s7 === 2 || s7 === 4)) {
                    mixDrumWithChoke(isLoudD && s7 === 6 ? "hat_o" : (useRideSec && s7 !== 6 ? rideVoice : closedHatSlot), dSample, Math.trunc((46 * dScale) / 100));
                  }
                } else if (grv === 7) {
                  // Staind / 90s Unplugged -> Post-Grunge Arena Boom (True half-time Snare on Beat 3 in quiet verses, full 2 & 4 in loud choruses!)
                  if (isLoudD) {
                    if (slot8 === 0 || slot8 === 3 || slot8 === 5) mixDrumWithChoke("kick", dSample, 60);
                    if (slot8 === 2 || slot8 === 6) mixDrumWithChoke("snare", dSample, 70);
                    if (cymAllowHere) {
                      mixDrumWithChoke(useRideSec && (slot8 & 1) === 0 ? rideVoice : ((slot8 & 1) === 1 ? "hat_sizzle" : closedHatSlot), dSample, 50);
                    }
                  } else {
                    if (slot8 === 0 || slot8 === 5) mixDrumWithChoke("kick", dSample, 48);
                    if (slot8 === 4) mixDrumWithChoke("snare", dSample, Math.trunc((58 * dScale) / 100));
                    else if (!isHyperBpm && slot8 === 7) mixDrumWithChoke("ghost", dSample, 34);
                    if (!hasCrashHere && (slot8 & 1) === 0) mixDrumWithChoke(actPh.secKind === "breakdown" ? rideVoice : closedHatSlot, dSample, 36);
                    else if (allow16thHat && slot8 === 7 && dSample + halfPulseS < totalSamples) {
                      mixDrumWithChoke("hat_c_tip", dSample + halfPulseS, 24);
                    }
                  }
                } else if (grv === 1) {
                  // Heavy Half-Time Sludge Stomp (Kick on 0, 3, 5; Massive Snare on 4; Snake Sizzle Open Hats / Crash-Ride)
                  if (slot8 === 0 || slot8 === 3 || (isLoudD && slot8 === 5)) mixDrumWithChoke("kick", dSample, Math.trunc((60 * dScale) / 100));
                  if (slot8 === 4) mixDrumWithChoke("snare", dSample, Math.trunc((72 * dScale) / 100));
                  if (!hasCrashHere && (slot8 & 1) === 0) {
                    mixDrumWithChoke(resolveChorusCymbal(useRideSec ? rideVoice : (isLoudD ? "hat_sizzle" : closedHatSlot)), dSample, Math.trunc((50 * dScale) / 100));
                  } else if (!hasCrashHere && isLoudD && slot8 === 7 && !isHyperBpm) {
                    mixDrumWithChoke(useCrashRideHere ? "crash_ride" : "hat_c_tip", dSample, 44);
                  }
                } else if (grv === 2) {
                  // Blues Shuffle (Swung delayed off-beats + ghost snare + 20in B20 Ride on Chorus 2 / Bridge)
                  var swingOff = (slot8 & 1) === 1 ? Math.trunc(pulseSamples / 4) : 0;
                  var swSample = Math.min(totalSamples - 1, dSample + swingOff);
                  if (slot8 === 0 || slot8 === 4) mixDrumWithChoke("kick", dSample, Math.trunc((56 * dScale) / 100));
                  if (slot8 === 2 || slot8 === 6) mixDrumWithChoke("snare", dSample, Math.trunc((64 * dScale) / 100));
                  else if (slot8 === 5 && !isHyperBpm) mixDrumWithChoke("ghost", swSample, 34);
                  if (cymAllowHere) {
                    mixDrumWithChoke(useRideSec ? rideVoice : (slot8 === 7 && isLoudD ? "hat_sizzle" : closedHatSlot), swSample, Math.trunc((46 * dScale) / 100));
                  }
                } else if (grv === 4 && aksakWord) {
                  // Dorian Funk E(5,17) Clave Pocket + Ghost Snare + Crisp Shoulder/Tip 16th Hats
                  if (slot8 === 0 || slot8 === 3 || slot8 === 6) mixDrumWithChoke("kick", dSample, Math.trunc((56 * dScale) / 100));
                  if (slot8 === 2 || slot8 === 6) mixDrumWithChoke("snare", dSample, Math.trunc((62 * dScale) / 100));
                  else if (aksakWord[dp % aksakWord.length] && !isHyperBpm) mixDrumWithChoke("ghost", dSample, 34);
                  if (cymAllowHere) {
                    mixDrumWithChoke(slot8 === 7 ? "hat_o" : (useRideSec ? rideVoice : closedHatSlot), dSample, 46);
                  }
                  if (allow16thHat && (slot8 === 1 || slot8 === 4 || slot8 === 5) && dSample + halfPulseS < totalSamples) {
                    mixDrumWithChoke("hat_c_tip", dSample + halfPulseS, 24);
                  }
                } else if (grv === 5) {
                  // 80s Synthwave Four-on-the-Floor + Off-beat Open Hat Bark + Electronic Ride on Bridge/Chorus2
                  if ((slot8 & 1) === 0) mixDrumWithChoke("kick", dSample, Math.trunc((58 * dScale) / 100));
                  if (slot8 === 2 || slot8 === 6) mixDrumWithChoke("snare", dSample, Math.trunc((66 * dScale) / 100));
                  if (cymAllowHere) {
                    mixDrumWithChoke((slot8 & 1) === 1 ? "hat_o" : (useRideSec ? rideVoice : closedHatSlot), dSample, 46);
                  }
                } else {
                  // 0: Seed-Varied 90s/2000s Rock/Grunge Backbeat (4 pocket variants + marching Pre-Chorus snare ramp + L02 riff-lock!)
                  var dVar0 = Math.trunc(plan.drumPocketVariant || 0) & 3;
                  var isMarchingPre = Boolean(actPh.secKind === "prechorus" && actPh.isSectionEndBar && actPh.leadsIntoLoud && !isHyperBpm);
                  var wantKick0 = false;
                  if (dVar0 === 1) {
                    // Variant 1 (STP / Incubus Syncopated Push): 0, 3, 7 in verses; 0, 3, 5, 7 in loud hooks
                    wantKick0 = (slot8 === 0 || slot8 === 3 || slot8 === 7 || (isLoudD && slot8 === 5));
                  } else if (dVar0 === 2 && actPh.l02AccentMask > 0) {
                    // Variant 2 (Chevelle / Linkin Park Riff-Lock): Kick locks step-for-step to L02 riff accents (outside snare backbeats 2 & 6)!
                    wantKick0 = (slot8 === 0 || ((slot8 !== 2 && slot8 !== 6) && (((actPh.l02AccentMask >>> relB) & 1) === 1)));
                  } else if (dVar0 === 3) {
                    // Variant 3 (Post-Grunge Arena Drive): Four-quarter / syncopated 8th push (0, 3, 4, loud 5)
                    wantKick0 = (slot8 === 0 || slot8 === 3 || (isLoudD ? (slot8 === 4 || slot8 === 5) : (slot8 === 4 && (actPh.idx & 1) === 1)));
                  } else {
                    wantKick0 = (slot8 === 0 || slot8 === 3 || (isLoudD && slot8 === 5));
                  }
                  if (!hasZeroSubDoubleKick && wantKick0) {
                    mixDrumWithChoke("kick", dSample, Math.trunc((58 * dScale) / 100));
                  }
                  if (isMarchingPre && relB >= Math.max(2, actPh.pulses >> 1)) {
                    mixDrumWithChoke("snare", dSample, Math.min(76, 48 + relB * 4));
                    mixDrumWithChoke("tom_lo", dSample, Math.min(68, 42 + relB * 3));
                  } else if (slot8 === 2 || slot8 === 6) {
                    mixDrumWithChoke("snare", dSample, Math.trunc((68 * dScale) / 100));
                  } else if (!isHyperBpm && (genreCfg.ampProfile === 6 || !isLoudD || dVar0 === 1) && (slot8 === 5 || slot8 === 7 || (dVar0 === 1 && slot8 === 1))) {
                    mixDrumWithChoke("ghost", dSample, 34);
                  }
                  if (cymAllowHere) {
                    var sloshyChorus = Boolean(isLoudD && actPh.chorusSizzleMode === "sloshy_open_hats");
                    var cym0 = useCrashRideHere ? (isElecKit ? "crash_elec" : "crash_ride")
                      : ((sloshyChorus && (slot8 & 1) === 0) ? (isElecKit ? "hat_o" : "hat_sizzle")
                      : ((isLoudD && (slot8 === 3 || slot8 === 7)) ? (slot8 === 7 && !isElecKit ? "hat_sizzle" : "hat_o")
                      : (useRideSec ? rideVoice : ((!isLoudD && slot8 === 7 && !isIntroSec) ? "hat_o" : closedHatSlot))));
                    var cym0Heavy = (cym0 === "crash_ride" || cym0 === "crash_elec" || cym0 === "hat_o" || cym0 === "hat_sizzle" || cym0 === "ride" || cym0 === "ride_elec");
                    mixDrumWithChoke(cym0, dSample, Math.trunc(((cym0Heavy ? 50 : 44) * dScale) / 100));
                  }
                  if (allow16thHat && !isLoudD && (slot8 === 1 || slot8 === 5) && dSample + halfPulseS < totalSamples) {
                    mixDrumWithChoke("hat_c_tip", dSample + halfPulseS, 23);
                  }
                }
              }
              kxDrumPh = null;
            } else {
              // Classic Orbital L02 Songs (01..06): Ammann Quasicrystal Drum 505 Kit (Kick 505 + Furry-Sine Snare + B20 Bronze + Moire Chime)!
              var consecCrest = 0;
              var introQuietEnd = Math.min(8, Math.trunc(plan.mvtBudgets[0] / 4));
              var phOrbCursor = 0;
              for (var p = 0; p < plan.totalPulses - 4; p++) {
                while (phOrbCursor + 1 < plan.phrases.length && p >= plan.phrases[phOrbCursor + 1].startPulse) {
                  phOrbCursor++;
                }
                var activePhrase = plan.phrases[phOrbCursor] || plan.phrases[0];
                var sMeta = activePhrase.songMeta || SONG_LIBRARY_6[0];
                var word = buildClaveWordForSong(sMeta.clavePreset);
                var wLen = word.length;
                var slot = p % wLen;
                var cHit = word[slot];
                if (cHit) consecCrest++; else consecCrest = 0;
                var rHit = ((wLen - 1 - slot) % sMeta.stride === 0) ? 1 : 0;
                var fHit = (consecCrest >= 3) ? 1 : 0;
                if (fHit) rHit = 1;

                var inIntro = (p < introQuietEnd);
                var isOrbBackbeat = ((p & 3) === 2);
                if (inIntro && !isOrbBackbeat) rHit = 0;
                var drumScale = (activePhrase.mvt === 1 || activePhrase.mvt === 2) ? 100 : (inIntro ? 72 : 86);

                var pSample = p * pulseSamples;
                var hasOrbCrash = Boolean(
                  p === activePhrase.startPulse &&
                  (activePhrase.mvt === 1 || activePhrase.mvt === 2) &&
                  (activePhrase.idx === 1 || !plan.phrases[activePhrase.idx - 2] || plan.phrases[activePhrase.idx - 2].mvt !== activePhrase.mvt)
                );
                if (hasOrbCrash) {
                  mixDrumWithChoke("crash", pSample, 58);
                }
                if (isOrbBackbeat) {
                  mixDrumWithChoke("snare", pSample, Math.trunc((66 * drumScale) / 100));
                  if (!hasOrbCrash && (!isHyperBpm || (p & 1) === 0)) {
                    mixDrumWithChoke(activePhrase.mvt === 2 ? "hat_15_warm" : "hat_c", pSample, Math.trunc((38 * drumScale) / 100));
                  }
                } else if (cHit && rHit) {
                  mixDrumWithChoke("kick", pSample, Math.trunc((64 * drumScale) / 100));
                  if (!hasOrbCrash) mixDrumWithChoke("hat_bark", pSample, Math.trunc((46 * drumScale) / 100));
                } else if (cHit) {
                  mixDrumWithChoke("kick", pSample, Math.trunc((60 * drumScale) / 100));
                  if (!hasOrbCrash && (!isHyperBpm || (p & 1) === 0)) {
                    mixDrumWithChoke(activePhrase.mvt === 2 ? "hat_15_warm" : ((p & 1) === 1 ? "hat_c_tip" : "hat_c"), pSample, Math.trunc((38 * drumScale) / 100));
                  }
                } else if (rHit) {
                  if (fHit) {
                    var tomKind = (slot % 3) === 0 ? "tom_hi" : ((slot % 3) === 1 ? "tom_mid" : "tom_lo");
                    mixDrumWithChoke(tomKind, pSample, Math.trunc((58 * drumScale) / 100));
                    if (!hasOrbCrash) mixDrumWithChoke("hat_sizzle", pSample, Math.trunc((44 * drumScale) / 100));
                  } else {
                    mixDrumWithChoke((slot & 1) === 0 ? "snare" : "ghost", pSample, Math.trunc(((slot & 1) === 0 ? 64 : 36) * drumScale / 100));
                    if (!hasOrbCrash && (!isHyperBpm || (p & 1) === 0)) {
                      mixDrumWithChoke((p & 1) === 1 ? "hat_c_tip" : "hat_c", pSample, Math.trunc((36 * drumScale) / 100));
                    }
                  }
                }
              }
            }
          }

          if (collectOverdubSlabsOnly) {
            return {
              gtr2Slabs: gtr2Slabs,
              harmSlabs: harmSlabs,
              leadVoxSlabs: leadVoxSlabs,
              backupVoxSlabs: backupVoxSlabs,
              totalSamples: totalSamples
            };
          }

          if (emitGtr2 && gtr2Slabs.length > 0) mixOverdubSlabsInto(mixL, mixR, totalSamples, gtr2Slabs, gtr2MixPct);
          if (emitHarm && harmSlabs.length > 0) mixOverdubSlabsInto(mixL, mixR, totalSamples, harmSlabs, harmMixPct);
          if (emitLeadVox && leadVoxSlabs.length > 0) mixOverdubSlabsInto(mixL, mixR, totalSamples, leadVoxSlabs, leadVoxMixPct);
          if (emitBackupVox && backupVoxSlabs.length > 0) mixOverdubSlabsInto(mixL, mixR, totalSamples, backupVoxSlabs, backupVoxMixPct);

          if (rawPreBus && onlyStem !== "bass") {
            return {
              pcmL: mixL,
              pcmR: mixR,
              kickStarts: kickStarts,
              totalSamples: totalSamples
            };
          }

          if (!rawPreBus && fxCfg.routing === 3) {
            if (phaserMode > 0) {
              var masterPhaserGate = bandOps.buildPhaserConsonanceGateMap(totalSamples, leadDelayNotes.concat(keysDelayNotes), chordDelaySpans, plan.bandOrbit, plan.phrases, pulseSamples);
              fxOps.processPhaserStereoInt24(mixL, mixR, phaserMode, masterPhaserGate);
            }
            if (fxCfg.chorusMode > 0) fxOps.processChorusStereoInt24(mixL, mixR, fxCfg.chorusMode, keysChorusBypassMap);
            if (fxCfg.delaySubdiv > 0) {
              var masterHarmMap = fxOps.buildDelayHarmonicMap(totalSamples, leadDelayNotes.concat(keysDelayNotes), chordDelaySpans);
              fxOps.processDelayStereoInt24(mixL, mixR, fxCfg.delaySubdiv, Math.max(0, fxCfg.delayMix - 1), pulseSamples, chordChangeSamples, masterHarmMap);
            }
          }

          // 1. 4-Prime Coprime Early-Reflection Studio Room ([1153, 1399, 1697, 1993] = 24..41 ms, >220 Hz high-passed)
          // Runs BEFORE 4-String SVT Bass is summed so sub-bass stays 100% dry & mono-centered!
          var defaultRoomWet = (kxActive && fxCfg.limiterMode > 0)
            ? (fxCfg.routing === 0 ? Math.min(1450, kxCfg.roomWetBps) : kxCfg.roomWetBps)
            : (fxCfg.limiterMode > 0 ? (fxCfg.routing === 0 ? 950 : 1450) : 0);
          var roomWet = o.roomWetBps !== undefined ? Math.trunc(o.roomWetBps) : defaultRoomWet;
          if (!rawPreBus && roomWet > 0) {
            fxOps.processRoomStereoInt24(mixL, mixR, roomWet);
          }

          if (rawPreBus && onlyStem === "bass") {
            kickStarts = Array.isArray(o._kickStartsOverride) ? o._kickStartsOverride.slice() : [];
          }

          // 2. Monophonic 4-String Bass Choke + Zero-Alloc Kick-to-Bass 44% Pocket Sidechain Ducker (0 overlapping bass notes!)
          if (bassQueue.length > 0) {
            bassQueue.sort(function (a, b) { return a.startSample - b.startSample; });
            var monoBassQueue = [];
            for (var mb = 0; mb < bassQueue.length; mb++) {
              var candB = bassQueue[mb];
              if (monoBassQueue.length > 0 && Math.abs(candB.startSample - monoBassQueue[monoBassQueue.length - 1].startSample) < 96) {
                // Keep higher-priority/louder pick attack if two bass events land on the same pulse
                if (candB.effPct > monoBassQueue[monoBassQueue.length - 1].effPct) {
                  monoBassQueue[monoBassQueue.length - 1] = candB;
                }
                continue;
              }
              monoBassQueue.push(candB);
            }
            var useKickDuck = (o.kickDuck !== false && kickStarts.length > 0);
            if (useKickDuck) {
              kickStarts.sort(function (a, b) { return a - b; });
            }
            var DUCK_ATK = 96;         // 2 ms click-free pre-kick ramp: 1024 -> 576
            var DUCK_REL = 2304;       // 48 ms pocket recovery: 576 -> 1024
            var BASS_CHOKE_FADE = 96;  // 2 ms fret-hand string mute before next bass note (strict monophony!)
            var kPtr = 0;
            var nKicks = kickStarts.length;
            for (var bqi = 0; bqi < monoBassQueue.length; bqi++) {
              var bItem = monoBassQueue[bqi];
              var bSegQ = bItem.seg;
              var bS0 = bItem.startSample;
              var bPct = bItem.effPct;
              var nextBassStart = (bqi + 1 < monoBassQueue.length) ? monoBassQueue[bqi + 1].startSample : totalSamples;
              var availSamples = Math.max(0, Math.min(totalSamples - bS0, nextBassStart - bS0));
              var isChokedByNext = (bSegQ.pcmL.length > availSamples);
              var maxBK = Math.min(bSegQ.pcmL.length, availSamples);
              while (useKickDuck && kPtr + 1 < nKicks && kickStarts[kPtr + 1] <= bS0) kPtr++;
              var localK = kPtr;
              for (var bk = 0; bk < maxBK; bk++) {
                var absS = bS0 + bk;
                var duck10 = 1024;
                if (useKickDuck) {
                  while (localK + 1 < nKicks && kickStarts[localK + 1] <= absS) localK++;
                  var age = absS - kickStarts[localK];
                  if (age >= 0 && age < DUCK_REL) {
                    duck10 = 576 + Math.trunc((age * 448) / DUCK_REL);
                  }
                  var nextKickS = (age < 0) ? kickStarts[localK] : ((localK + 1 < nKicks) ? kickStarts[localK + 1] : -1);
                  if (nextKickS >= 0) {
                    var pre = nextKickS - absS;
                    if (pre > 0 && pre <= DUCK_ATK) {
                      var preDuck10 = 576 + Math.trunc((pre * 448) / DUCK_ATK);
                      if (preDuck10 < duck10) duck10 = preDuck10;
                    }
                  }
                }
                var bValL = Math.trunc((bSegQ.pcmL[bk] * bPct) / 100);
                var bValR = Math.trunc((bSegQ.pcmR[bk] * bPct) / 100);
                if (isChokedByNext && maxBK - bk <= BASS_CHOKE_FADE) {
                  var chokeRem = maxBK - bk;
                  bValL = Math.trunc((bValL * chokeRem) / BASS_CHOKE_FADE);
                  bValR = Math.trunc((bValR * chokeRem) / BASS_CHOKE_FADE);
                }
                if (duck10 < 1024) {
                  bValL = (bValL * duck10) >> 10;
                  bValR = (bValR * duck10) >> 10;
                }
                mixL[absS] += bValL;
                mixR[absS] += bValR;
              }
            }
          }

          if (rawPreBus && onlyStem === "bass") {
            return {
              pcmL: mixL,
              pcmR: mixR,
              kickStarts: kickStarts,
              totalSamples: totalSamples
            };
          }

          // 3. Harvested 4-Band Studio Rock Console EQ + 2-Inch Tape Soft-Knee Glue + SSL G-Bus VCA Master Compressor
          if (busCompMode > 0) {
            fxOps.processStudioConsoleEqAndTapeInt24(mixL, mixR, busCompMode);
          }
          var compRes = busCompMode > 0
            ? fxOps.processBusCompressorStereoInt24(mixL, mixR, busCompMode)
            : { minGain14: 16384, grTenthsDb: 0 };
          var limRes = fxOps.limitMasterBusInt24(mixL, mixR, gBps, fxCfg.limiterMode);

          return {
            pcmL: mixL,
            pcmR: mixR,
            peak: limRes.peak,
            grTenthsDb: Math.min(120, (compRes.grTenthsDb || 0) + (limRes.grTenthsDb || 0)),
            compGrTenthsDb: compRes.grTenthsDb || 0,
            elapsedMs: Date.now() - t0,
            durationSec: Math.trunc((totalSamples + 24000) / SAMPLE_RATE)
          };
        }

        function render4BarPreviewInt24(specIn, renderOptsIn) {
          var s = specIn || {};
          var bpmEst = Math.max(40, Math.min(800, Math.trunc(s.bpmOverride || 118)));
          var ts = String(s.timeSig || "4_4");
          var bLen = ts === "12_8" ? 12 : (ts === "5_4" ? 10 : (ts === "7_8" ? 7 : ((ts === "3_4" || ts === "6_8") ? 6 : 8)));
          var pulseMsEst = Math.max(36, Math.trunc(30000 / bpmEst));
          var dur4Sec = Math.max(10, Math.min(28, Math.trunc((4 * bLen * pulseMsEst + 1400) / 1000)));
          var previewSpec = Object.create(null);
          var keys = Object.keys(s);
          for (var i = 0; i < keys.length; i++) previewSpec[keys[i]] = s[keys[i]];
          previewSpec.durationSec = dur4Sec;
          previewSpec.songForm = "quiet_loud";
          var plan = compileOrbitalSongPlan(previewSpec);
          var audio = renderSongPlanInt24(plan, renderOptsIn || {});
          return {
            plan: plan,
            pcmL: audio.pcmL,
            pcmR: audio.pcmR,
            peak: audio.peak,
            totalPulses: plan.totalPulses,
            grTenthsDb: Math.min(120, (audio.compGrTenthsDb || 0) + (audio.grTenthsDb || 0)),
            elapsedMs: audio.elapsedMs
          };
        }

        function createStemCache() {
          return {
            planKey: "",
            totalSamples: 0,
            chordsKey: "",
            leadKey: "",
            drumsKey: "",
            bassKey: "",
            overdubsKey: "",
            kickSig: "",
            kickStarts: [],
            chordsL: null, chordsR: null,
            leadL: null, leadR: null,
            drumsL: null, drumsR: null,
            bassL: null, bassR: null,
            gtr2Slabs: [],
            harmSlabs: [],
            leadVoxSlabs: [],
            backupVoxSlabs: [],
            preRoomL: null, preRoomR: null
          };
        }

        function hashPlanEventsU32(plan) {
          var h = 2166136261;
          var zStr = String(plan.z12Packet || "");
          for (var z = 0; z < zStr.length; z++) {
            h = Math.imul(h ^ zStr.charCodeAt(z), 16777619) >>> 0;
          }
          var evs = Array.isArray(plan.events) ? plan.events : [];
          for (var i = 0; i < evs.length; i++) {
            var ev = evs[i];
            h = Math.imul(h ^ Math.trunc(ev.pulse || 0), 16777619) >>> 0;
            h = Math.imul(h ^ Math.trunc(ev.durPulses || 0), 16777619) >>> 0;
            if (ev.ratio) {
              h = Math.imul(h ^ Math.trunc(ev.ratio[0] || 0), 16777619) >>> 0;
              h = Math.imul(h ^ Math.trunc(ev.ratio[1] || 0), 16777619) >>> 0;
            }
            if (ev.chordStage) {
              h = Math.imul(h ^ Math.trunc(ev.chordStage.rootNum || 0), 16777619) >>> 0;
              h = Math.imul(h ^ Math.trunc(ev.chordStage.rootDen || 0), 16777619) >>> 0;
            }
            var m8Hash = ev.stemMask8 !== undefined ? (ev.stemMask8 & 255) : (((ev.stemMask4 === undefined ? 15 : ev.stemMask4) & 15) | 240);
            h = Math.imul(h ^ ((ev.octaveMul || 1) + (ev.palm ? 16 : 0) + (m8Hash << 5) + ((ev.overdubChannel || 0) << 14)), 16777619) >>> 0;
          }
          return h >>> 0;
        }

        // Bit-Exact 8-Bus Subtractive Pre-Bus + Sparse-Slab Console (CLASS-21: 4 dense core stems + 4 zero-buffer sparse overdub slab buses)
        function renderSongPlanWithStemCacheInt24(plan, opts, cacheObj) {
          var t0 = Date.now();
          var o = opts || {};
          if (!cacheObj || typeof cacheObj !== "object" || !plan) {
            return renderSongPlanInt24(plan, o);
          }
          var fxCode = Math.trunc(o.fxCode || 9013);
          var fxCfg = fxOps.decodeFx12(fxCode >= 8192 && fxCode < 10240 ? fxCode : 9013);
          var genreCfg = plan.genreCode29 > 0 ? genreOps.decodeCartridge29(plan.genreCode29) : null;
          var useGenreDsp = Boolean(plan.useCyclicRiff && genreCfg);
          var useApcNativeDelay = Boolean(fxCfg.delaySubdiv === 0 && useGenreDsp && genreCfg.ampProfile === 7);
          var effLeadDelaySubdiv = fxCfg.delaySubdiv > 0 ? fxCfg.delaySubdiv : (useApcNativeDelay ? 5 : 0);
          var pulseSamples = Math.trunc((SAMPLE_RATE * plan.pulseMs) / 1000);
          var extraDelayTail = effLeadDelaySubdiv > 0 ? Math.min(SAMPLE_RATE * 2, Math.max(24000, pulseSamples * 3)) : 0;
          var tailMsDynamic = plan.pulseMs >= 100 ? 2450 : Math.max(680, plan.pulseMs * 12);
          var tailSamples = Math.trunc((SAMPLE_RATE * tailMsDynamic) / 1000) + extraDelayTail;
          var totalSamples = plan.totalPulses * pulseSamples + tailSamples;
          var MAX_STEM_CACHE_SAMPLES = 7200000;
          if (fxCfg.routing === 3 || totalSamples <= 0 || totalSamples > MAX_STEM_CACHE_SAMPLES) {
            return renderSongPlanInt24(plan, o);
          }

          var leadMixPct = Math.max(0, Math.min(180, Math.trunc(o.leadMixPct !== undefined ? o.leadMixPct : 100)));
          var keysMixPct = Math.max(0, Math.min(180, Math.trunc(o.keysMixPct !== undefined ? o.keysMixPct : 100)));
          var bassMixPct = Math.max(0, Math.min(180, Math.trunc(o.bassMixPct !== undefined ? o.bassMixPct : 100)));
          var drumMixPct = Math.max(0, Math.min(180, Math.trunc(o.drumMixPct !== undefined ? o.drumMixPct : 100)));
          var gtr2MixPct = Math.max(0, Math.min(180, Math.trunc(o.gtr2MixPct !== undefined ? o.gtr2MixPct : 100)));
          var harmMixPct = Math.max(0, Math.min(180, Math.trunc(o.harmMixPct !== undefined ? o.harmMixPct : 100)));
          var leadVoxMixPct = Math.max(0, Math.min(180, Math.trunc(o.leadVoxMixPct !== undefined ? o.leadVoxMixPct : 100)));
          var backupVoxMixPct = Math.max(0, Math.min(180, Math.trunc(o.backupVoxMixPct !== undefined ? o.backupVoxMixPct : 100)));
          var playLead = (o.lead !== false) && (leadMixPct > 0);
          var playChords = (o.chords !== false) && (keysMixPct > 0);
          var playBass = (o.bass !== false) && (bassMixPct > 0);
          var playDrum = (o.drum !== false) && (drumMixPct > 0);
          var playGtr2 = (o.gtr2 !== false) && (gtr2MixPct > 0);
          var playHarm = (o.harm !== false) && (harmMixPct > 0);
          var playLeadVox = (o.leadvox !== false) && (leadVoxMixPct > 0);
          var playBackupVox = (o.backupvox !== false) && (backupVoxMixPct > 0);
          var core4CacheCnt = (playLead ? 1 : 0) + (playChords ? 1 : 0) + (playBass ? 1 : 0) + (playDrum ? 1 : 0);
          var explicit8Cache = (o.gtr2 !== undefined || o.harm !== undefined || o.leadvox !== undefined || o.backupvox !== undefined);
          if (!explicit8Cache && core4CacheCnt <= 1) {
            playGtr2 = playChords;
            playHarm = playLead;
            playLeadVox = playLead;
            playBackupVox = playChords;
          }
          var activeCacheBusCnt = (playLead ? 1 : 0) + (playChords ? 1 : 0) + (playBass ? 1 : 0) + (playDrum ? 1 : 0) +
            (playGtr2 ? 1 : 0) + (playHarm ? 1 : 0) + (playLeadVox ? 1 : 0) + (playBackupVox ? 1 : 0);
          var soloActive = Boolean(o.soloActive || activeCacheBusCnt === 1 || (!explicit8Cache && core4CacheCnt === 1));
          var tonicHz = Math.trunc(o.tonicHz || 264);
          var wMode = o.waveMode || "s20";
          var rigMode = o.rigMode || "genre_native";
          var rigLocked = Boolean(o.rigLocked);
          var pianoComp = o.pianoComp || "auto";
          var pickupModeOpt = (o.pickupMode !== undefined && o.pickupMode >= 0) ? Math.trunc(o.pickupMode) : -1;
          var leadArtic = o.leadArtic || "head_on";
          var soloLiftOn = (o.soloLift !== false);
          var gwCode12 = (typeof o.gwCode12 === "number" && o.gwCode12 >= 77824 && o.gwCode12 < 81920)
            ? Math.trunc(o.gwCode12)
            : ((typeof plan.gwCode12 === "number" && plan.gwCode12 >= 77824 && plan.gwCode12 < 81920) ? Math.trunc(plan.gwCode12) : 0);
          var tfCode12 = (typeof o.tfCode12 === "number" && o.tfCode12 >= 86016 && o.tfCode12 < 90112)
            ? Math.trunc(o.tfCode12)
            : ((typeof plan.tfCode12 === "number" && plan.tfCode12 >= 86016 && plan.tfCode12 < 90112) ? Math.trunc(plan.tfCode12) : 0);
          var fsCode12 = (typeof o.fsCode12 === "number" && o.fsCode12 >= 94208 && o.fsCode12 < 98304)
            ? Math.trunc(o.fsCode12)
            : 0;
          var vfCode12 = (typeof o.vfCode12 === "number" && o.vfCode12 >= 98304 && o.vfCode12 < 102400)
            ? Math.trunc(o.vfCode12)
            : 0;
          var bassVfCode12 = (typeof o.bassVfCode12 === "number" && o.bassVfCode12 >= 98304 && o.bassVfCode12 < 102400)
            ? Math.trunc(o.bassVfCode12)
            : 0;
          var distCode = Math.trunc(o.distCode || 7082);
          var cymbalCode = (typeof o.cymbalCode === "number" && o.cymbalCode >= 12288 && o.cymbalCode < 16384) ? Math.trunc(o.cymbalCode) : 12969;
          var activeSnareStyle = (typeof o.snareStyle === "number" && o.snareStyle >= 0 && o.snareStyle <= 4)
            ? Math.trunc(o.snareStyle)
            : mOps.resolveGenreSnareStyle(plan.genreId, genreCfg, plan.bpm);
          var kxOpsCache = getFullBandKitOps();
          var kxCodeCache = (typeof o.kxCode12 === "number" && o.kxCode12 >= 49152 && o.kxCode12 < 53248)
            ? Math.trunc(o.kxCode12)
            : ((typeof plan.kxCode12 === "number" && plan.kxCode12 >= 49152 && plan.kxCode12 < 53248) ? Math.trunc(plan.kxCode12) : 0);
          var kxCfgCache = (kxOpsCache && kxCodeCache >= 49152) ? kxOpsCache.decodeKx12(kxCodeCache) : null;
          var lxCodeCache = (typeof o.lxCode12 === "number" && o.lxCode12 >= 32768 && o.lxCode12 < 36864)
            ? Math.trunc(o.lxCode12)
            : ((typeof plan.lxCode12 === "number" && plan.lxCode12 >= 32768 && plan.lxCode12 < 36864) ? Math.trunc(plan.lxCode12) : 0);
          var yxCodeCache = (typeof o.yxCode12 === "number" && o.yxCode12 >= 53248 && o.yxCode12 < 57344)
            ? Math.trunc(o.yxCode12)
            : ((typeof plan.yxCode12 === "number" && plan.yxCode12 >= 53248 && plan.yxCode12 < 57344) ? Math.trunc(plan.yxCode12) : 0);
          var zxCodeCache = (typeof o.zxCode12 === "number" && o.zxCode12 >= 57344 && o.zxCode12 < 61440)
            ? Math.trunc(o.zxCode12)
            : ((typeof plan.zxCode12 === "number" && plan.zxCode12 >= 57344 && plan.zxCode12 < 61440) ? Math.trunc(plan.zxCode12) : 0);
          var hxCodeCache = (typeof o.hxCode12 === "number" && o.hxCode12 >= 65536 && o.hxCode12 < 69632)
            ? Math.trunc(o.hxCode12)
            : ((typeof plan.hxCode12 === "number" && plan.hxCode12 >= 65536 && plan.hxCode12 < 69632) ? Math.trunc(plan.hxCode12) : 0);
          var lvCodeCache = (typeof o.lvCode12 === "number" && o.lvCode12 >= 69632 && o.lvCode12 < 73728)
            ? Math.trunc(o.lvCode12)
            : ((typeof plan.lvCode12 === "number" && plan.lvCode12 >= 69632 && plan.lvCode12 < 73728) ? Math.trunc(plan.lvCode12) : 0);
          var lvCarveActiveCache = Boolean(playLeadVox && lvCodeCache >= 69632 && ((lvCodeCache - 69632) & 3) > 0 && plan.leadVocalPlan && plan.leadVocalPlan.active);
          var effGravityCode16 = (typeof o.gravityCode16 === "number" && o.gravityCode16 >= 131072 && o.gravityCode16 < 196608)
            ? Math.trunc(o.gravityCode16)
            : ((typeof plan.gravityCode16 === "number" && plan.gravityCode16 >= 131072 && plan.gravityCode16 < 196608) ? Math.trunc(plan.gravityCode16) : 131072);
          var phaserMode = Math.max(0, Math.min(3, Math.trunc(o.phaserMode || 0)));
          var powerWallMode = String(o.powerWallMode || "auto");
          var alwaysDistLead = Boolean(o.alwaysDistLead);
          var pocketMask8Opt = Math.trunc(o.pocketMask8 || 181) & 255;
          var usePedalDrone = Boolean(o.pedalDrone || (genreCfg && genreCfg.voicingMode === 6));
          var cymbalTrimPct = Math.max(40, Math.min(180, Math.trunc(o.cymbalTrimPct || 100)));
          var customGridSig = (o.customBeatGrid && Array.isArray(o.customBeatGrid.kick))
            ? (o.customBeatGrid.steps + ":" + o.customBeatGrid.kick.join("") + ":" + o.customBeatGrid.snare.join("") + ":" + o.customBeatGrid.hat.join("") + ":" + o.customBeatGrid.tom.join(""))
            : "auto";

          var planKey = [
            totalSamples, plan.totalPulses, plan.pulseMs, plan.bpm, String(plan.timeSig || "4_4"),
            String(plan.genreId || ""), Math.trunc(plan.genreCode29 || 0), effGravityCode16,
            Math.trunc(plan.arrangerCode12 || 0), Math.trunc(plan.baselineCode12 || 0),
            Math.trunc(plan.producerCode12 || 0), (plan.generatorSeedU32 || 0) >>> 0,
            Math.trunc(plan.drumPocketVariant || 0), tonicHz,
            playLead ? 1 : 0, playChords ? 1 : 0, playBass ? 1 : 0, playDrum ? 1 : 0, soloActive ? 1 : 0,
            hashPlanEventsU32(plan)
          ].join("|");

          var gwCodeCache = Math.trunc(o.gwCode12 || plan.gwCode12 || 0);
          var tfCodeCache = Math.trunc(o.tfCode12 || plan.tfCode12 || 0);
          var fsCodeCache = Math.trunc(o.fsCode12 || 0);
          var vfCodeCache = Math.trunc(o.vfCode12 || 0);
          var bassVfCache = Math.trunc(o.bassVfCode12 || 0);
          var chordsKey = playChords
            ? [keysMixPct, rigMode, rigLocked ? 1 : 0, pianoComp, wMode, distCode, gwCodeCache, tfCodeCache, fsCodeCache, vfCodeCache, pickupModeOpt, powerWallMode, usePedalDrone ? 1 : 0, o.verseArpMode === undefined ? "p" : Math.trunc(o.verseArpMode), pocketMask8Opt, alwaysDistLead ? 1 : 0, fxCfg.chorusMode, fxCfg.delaySubdiv, fxCfg.delayMix, fxCfg.routing, phaserMode, kxCodeCache, lxCodeCache, yxCodeCache, zxCodeCache, lvCarveActiveCache ? lvCodeCache : 0].join("|")
            : "OFF";
          var leadKey = playLead
            ? [leadMixPct, soloLiftOn ? 1 : 0, rigMode, rigLocked ? 1 : 0, wMode, distCode, gwCodeCache, tfCodeCache, fsCodeCache, vfCodeCache, pickupModeOpt, leadArtic, alwaysDistLead ? 1 : 0, fxCfg.chorusMode, fxCfg.delaySubdiv, fxCfg.delayMix, fxCfg.limiterMode, fxCfg.routing, phaserMode, kxCodeCache].join("|")
            : "OFF";
          var drumsKey = playDrum
            ? [drumMixPct, cymbalCode, activeSnareStyle, cymbalTrimPct, customGridSig, kxCodeCache].join("|")
            : "OFF";
          var bassKey = playBass
            ? [bassMixPct, wMode, pocketMask8Opt, o.kickDuck !== false ? 1 : 0, zxCodeCache, bassVfCache].join("|")
            : "OFF";
          var gBpsCache = Math.trunc(o.gainBps || 7800);
          var wantAnyOverdub = Boolean(playGtr2 || playHarm || playLeadVox || playBackupVox);
          var overdubsKey = wantAnyOverdub
            ? [rigMode, rigLocked ? 1 : 0, wMode, distCode, gwCodeCache, tfCodeCache, fsCodeCache, vfCodeCache, pickupModeOpt, leadArtic, soloLiftOn ? 1 : 0, powerWallMode, usePedalDrone ? 1 : 0, pocketMask8Opt, alwaysDistLead ? 1 : 0, kxCodeCache, lxCodeCache, yxCodeCache, zxCodeCache, hxCodeCache, lvCodeCache, gBpsCache, playBass ? 1 : 0, soloActive ? 1 : 0].join("|")
            : "OFF";

          function cloneOptsWith(extra) {
            var c = Object.create(null);
            var ks = Object.keys(o);
            for (var k = 0; k < ks.length; k++) c[ks[k]] = o[ks[k]];
            var eks = Object.keys(extra);
            for (var e = 0; e < eks.length; e++) c[eks[e]] = extra[eks[e]];
            return c;
          }

          var rebuiltStems = 0;
          var rebuiltOverdubSlabs = 0;
          var warmPlan = (cacheObj.planKey === planKey && cacheObj.totalSamples === totalSamples && cacheObj.preRoomL && cacheObj.preRoomL.length === totalSamples);

          if (!warmPlan) {
            var chRes0 = playChords ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "chords", _rawPreBus: true, soloActive: soloActive })) : { pcmL: new Int32Array(totalSamples), pcmR: new Int32Array(totalSamples) };
            var ldRes0 = playLead ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "lead", _rawPreBus: true, soloActive: soloActive })) : { pcmL: new Int32Array(totalSamples), pcmR: new Int32Array(totalSamples) };
            var drRes0 = playDrum ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "drums", _rawPreBus: true, soloActive: soloActive })) : { pcmL: new Int32Array(totalSamples), pcmR: new Int32Array(totalSamples), kickStarts: [] };
            var kStarts0 = drRes0.kickStarts || [];
            var bsRes0 = playBass ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "bass", _rawPreBus: true, soloActive: soloActive, _kickStartsOverride: kStarts0 })) : { pcmL: new Int32Array(totalSamples), pcmR: new Int32Array(totalSamples) };
            var odRes0 = wantAnyOverdub ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "overdubs", _rawPreBus: true, soloActive: soloActive })) : { gtr2Slabs: [], harmSlabs: [], leadVoxSlabs: [], backupVoxSlabs: [] };
            var preL = new Int32Array(totalSamples);
            var preR = new Int32Array(totalSamples);
            for (var s0 = 0; s0 < totalSamples; s0++) {
              preL[s0] = chRes0.pcmL[s0] + ldRes0.pcmL[s0] + drRes0.pcmL[s0];
              preR[s0] = chRes0.pcmR[s0] + ldRes0.pcmR[s0] + drRes0.pcmR[s0];
            }
            cacheObj.planKey = planKey;
            cacheObj.totalSamples = totalSamples;
            cacheObj.chordsKey = chordsKey;
            cacheObj.leadKey = leadKey;
            cacheObj.drumsKey = drumsKey;
            cacheObj.bassKey = bassKey;
            cacheObj.overdubsKey = overdubsKey;
            cacheObj.kickStarts = kStarts0.slice();
            cacheObj.kickSig = kStarts0.join(",");
            cacheObj.chordsL = chRes0.pcmL; cacheObj.chordsR = chRes0.pcmR;
            cacheObj.leadL = ldRes0.pcmL; cacheObj.leadR = ldRes0.pcmR;
            cacheObj.drumsL = drRes0.pcmL; cacheObj.drumsR = drRes0.pcmR;
            cacheObj.bassL = bsRes0.pcmL; cacheObj.bassR = bsRes0.pcmR;
            cacheObj.gtr2Slabs = odRes0.gtr2Slabs || [];
            cacheObj.harmSlabs = odRes0.harmSlabs || [];
            cacheObj.leadVoxSlabs = odRes0.leadVoxSlabs || [];
            cacheObj.backupVoxSlabs = odRes0.backupVoxSlabs || [];
            cacheObj.preRoomL = preL; cacheObj.preRoomR = preR;
            rebuiltStems = 4;
            rebuiltOverdubSlabs = wantAnyOverdub ? 1 : 0;
          } else {
            var preWL = cacheObj.preRoomL;
            var preWR = cacheObj.preRoomR;
            if (cacheObj.chordsKey !== chordsKey) {
              var chNew = playChords ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "chords", _rawPreBus: true, soloActive: soloActive })) : { pcmL: new Int32Array(totalSamples), pcmR: new Int32Array(totalSamples) };
              var chOldL = cacheObj.chordsL, chOldR = cacheObj.chordsR;
              for (var ci = 0; ci < totalSamples; ci++) {
                preWL[ci] = preWL[ci] - chOldL[ci] + chNew.pcmL[ci];
                preWR[ci] = preWR[ci] - chOldR[ci] + chNew.pcmR[ci];
              }
              cacheObj.chordsL = chNew.pcmL; cacheObj.chordsR = chNew.pcmR;
              cacheObj.chordsKey = chordsKey;
              rebuiltStems++;
            }
            if (cacheObj.leadKey !== leadKey) {
              var ldNew = playLead ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "lead", _rawPreBus: true, soloActive: soloActive })) : { pcmL: new Int32Array(totalSamples), pcmR: new Int32Array(totalSamples) };
              var ldOldL = cacheObj.leadL, ldOldR = cacheObj.leadR;
              for (var ldi = 0; ldi < totalSamples; ldi++) {
                preWL[ldi] = preWL[ldi] - ldOldL[ldi] + ldNew.pcmL[ldi];
                preWR[ldi] = preWR[ldi] - ldOldR[ldi] + ldNew.pcmR[ldi];
              }
              cacheObj.leadL = ldNew.pcmL; cacheObj.leadR = ldNew.pcmR;
              cacheObj.leadKey = leadKey;
              rebuiltStems++;
            }
            var kicksChanged = false;
            if (cacheObj.drumsKey !== drumsKey) {
              var drNew = playDrum ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "drums", _rawPreBus: true, soloActive: soloActive })) : { pcmL: new Int32Array(totalSamples), pcmR: new Int32Array(totalSamples), kickStarts: [] };
              var drOldL = cacheObj.drumsL, drOldR = cacheObj.drumsR;
              for (var dri = 0; dri < totalSamples; dri++) {
                preWL[dri] = preWL[dri] - drOldL[dri] + drNew.pcmL[dri];
                preWR[dri] = preWR[dri] - drOldR[dri] + drNew.pcmR[dri];
              }
              var nextKS = (drNew.kickStarts || []).slice();
              var nextKSig = nextKS.join(",");
              kicksChanged = (nextKSig !== cacheObj.kickSig);
              cacheObj.kickStarts = nextKS;
              cacheObj.kickSig = nextKSig;
              cacheObj.drumsL = drNew.pcmL; cacheObj.drumsR = drNew.pcmR;
              cacheObj.drumsKey = drumsKey;
              rebuiltStems++;
            }
            if (cacheObj.bassKey !== bassKey || kicksChanged) {
              var bsNew = playBass ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "bass", _rawPreBus: true, soloActive: soloActive, _kickStartsOverride: cacheObj.kickStarts })) : { pcmL: new Int32Array(totalSamples), pcmR: new Int32Array(totalSamples) };
              cacheObj.bassL = bsNew.pcmL; cacheObj.bassR = bsNew.pcmR;
              cacheObj.bassKey = bassKey;
              rebuiltStems++;
            }
            if (cacheObj.overdubsKey !== overdubsKey) {
              var odNew = wantAnyOverdub ? renderSongPlanInt24(plan, cloneOptsWith({ _onlyStem: "overdubs", _rawPreBus: true, soloActive: soloActive })) : { gtr2Slabs: [], harmSlabs: [], leadVoxSlabs: [], backupVoxSlabs: [] };
              cacheObj.gtr2Slabs = odNew.gtr2Slabs || [];
              cacheObj.harmSlabs = odNew.harmSlabs || [];
              cacheObj.leadVoxSlabs = odNew.leadVoxSlabs || [];
              cacheObj.backupVoxSlabs = odNew.backupVoxSlabs || [];
              cacheObj.overdubsKey = overdubsKey;
              rebuiltOverdubSlabs = 1;
            }
          }

          var outL = new Int32Array(cacheObj.preRoomL);
          var outR = new Int32Array(cacheObj.preRoomR);
          if (playGtr2 && cacheObj.gtr2Slabs && cacheObj.gtr2Slabs.length > 0) mixOverdubSlabsInto(outL, outR, totalSamples, cacheObj.gtr2Slabs, gtr2MixPct);
          if (playHarm && cacheObj.harmSlabs && cacheObj.harmSlabs.length > 0) mixOverdubSlabsInto(outL, outR, totalSamples, cacheObj.harmSlabs, harmMixPct);
          if (playLeadVox && cacheObj.leadVoxSlabs && cacheObj.leadVoxSlabs.length > 0) mixOverdubSlabsInto(outL, outR, totalSamples, cacheObj.leadVoxSlabs, leadVoxMixPct);
          if (playBackupVox && cacheObj.backupVoxSlabs && cacheObj.backupVoxSlabs.length > 0) mixOverdubSlabsInto(outL, outR, totalSamples, cacheObj.backupVoxSlabs, backupVoxMixPct);
          var defaultCacheRoom = (kxCfgCache && fxCfg.limiterMode > 0)
            ? (fxCfg.routing === 0 ? Math.min(1450, kxCfgCache.roomWetBps) : kxCfgCache.roomWetBps)
            : (fxCfg.limiterMode > 0 ? (fxCfg.routing === 0 ? 950 : 1450) : 0);
          var roomWet = o.roomWetBps !== undefined ? Math.trunc(o.roomWetBps) : defaultCacheRoom;
          if (roomWet > 0) {
            fxOps.processRoomStereoInt24(outL, outR, roomWet);
          }
          var bL = cacheObj.bassL, bR = cacheObj.bassR;
          for (var bi = 0; bi < totalSamples; bi++) {
            outL[bi] += bL[bi];
            outR[bi] += bR[bi];
          }
          var busCompMode = Math.max(0, Math.min(3, Math.trunc(o.busCompMode !== undefined ? o.busCompMode : (fxCfg.limiterMode > 0 ? 2 : 0))));
          var gBps = Math.trunc(o.gainBps || 7800);
          if (busCompMode > 0) {
            fxOps.processStudioConsoleEqAndTapeInt24(outL, outR, busCompMode);
          }
          var compRes = busCompMode > 0
            ? fxOps.processBusCompressorStereoInt24(outL, outR, busCompMode)
            : { minGain14: 16384, grTenthsDb: 0 };
          var limRes = fxOps.limitMasterBusInt24(outL, outR, gBps, fxCfg.limiterMode);
          return {
            pcmL: outL,
            pcmR: outR,
            peak: limRes.peak,
            grTenthsDb: Math.min(120, (compRes.grTenthsDb || 0) + (limRes.grTenthsDb || 0)),
            compGrTenthsDb: compRes.grTenthsDb || 0,
            elapsedMs: Date.now() - t0,
            durationSec: Math.trunc((totalSamples + 24000) / SAMPLE_RATE),
            cacheHit: warmPlan,
            stemsRebuilt: rebuiltStems,
            overdubSlabsRebuilt: rebuiltOverdubSlabs,
            stemsReused: Math.max(0, 4 - rebuiltStems)
          };
        }

        // Item 3.4: Mixes a [startSample .. startSample + frameCount) micro-slab directly from cached 8-stem buffers + sparse overdub slabs with 384-sample Q14 fader ramps!
        function mixOverdubSlabsWindowInto(dstL, dstR, winStart, winFrames, slabsArr, prevGain14, targGain14, rampLen) {
          if (!Array.isArray(slabsArr) || slabsArr.length === 0 || (prevGain14 === 0 && targGain14 === 0)) return;
          var winEnd = winStart + winFrames;
          for (var si = 0; si < slabsArr.length; si++) {
            var sl = slabsArr[si];
            if (!sl || !sl.pcmL) continue;
            var s0 = Math.trunc(sl.startSample || 0);
            var n = sl.pcmL.length;
            var s1 = s0 + n;
            if (s1 <= winStart || s0 >= winEnd) continue;
            var ov0 = s0 > winStart ? s0 : winStart;
            var ov1 = s1 < winEnd ? s1 : winEnd;
            var sL = sl.pcmL, sR = sl.pcmR || sl.pcmL;
            for (var pos = ov0; pos < ov1; pos++) {
              var wIdx = pos - winStart;
              var g14 = (wIdx < rampLen && prevGain14 !== targGain14)
                ? (prevGain14 + Math.trunc(((targGain14 - prevGain14) * wIdx) / rampLen))
                : targGain14;
              if (g14 <= 0) continue;
              var rIdx = pos - s0;
              dstL[wIdx] += Math.trunc((sL[rIdx] * g14) / 16384);
              dstR[wIdx] += Math.trunc((sR[rIdx] * g14) / 16384);
            }
          }
        }

        // Compact 1024-bin waveform peak thumbnail (4 KB instead of 69 MB!) so Worker live-deck boot omits duplicate unityRender PCM transfer
        function buildWaveformThumb1024(pcmL, pcmR) {
          var bins = 1024;
          var out = new Int32Array(bins);
          var n = pcmL ? pcmL.length : 0;
          if (n <= 0) return out;
          for (var b = 0; b < bins; b++) {
            var s0 = Math.trunc((b * n) / bins);
            var s1 = Math.max(s0 + 1, Math.trunc(((b + 1) * n) / bins));
            var step = Math.max(1, Math.trunc((s1 - s0) / 32));
            var pk = 0;
            for (var i = s0; i < s1; i += step) {
              var mL = Math.abs(pcmL[i] || 0);
              var mR = pcmR ? Math.abs(pcmR[i] || 0) : mL;
              var m = mL >= mR ? mL : mR;
              if (m > pk) pk = m;
            }
            out[b] = pk;
          }
          return out;
        }

        // Symbolic pure-integer reference body peak estimator for >180 s rolling 8-bar ring streaming (preserves quiet/loud dynamics without full-song pre-render!)
        function estimateSongRefBodyPeak(planIn, optsIn) {
          var p = planIn || {};
          var o = optsIn || {};
          var gainBps = Math.max(800, Math.min(9800, Math.trunc(o.gainBps || 7800)));
          var targetCeil = Math.trunc((INT24_MAX * gainBps) / 10000);
          var phrases = Array.isArray(p.phrases) ? p.phrases : [];
          var loudCnt = 0;
          for (var i = 0; i < phrases.length; i++) {
            if (phrases[i] && phrases[i].loud) loudCnt++;
          }
          var loudPermil = phrases.length > 0 ? Math.trunc((loudCnt * 1000) / phrases.length) : 500;
          var dCode = Math.trunc(o.distCode || 7082);
          var driveIdx = (dCode >= 4096 && dCode < 8192) ? ((dCode >>> 3) & 7) : 5;
          var bodyPermil = 390 + Math.trunc((loudPermil * 50) / 1000) + driveIdx * 6;
          return Math.max(600000, Math.trunc((targetCeil * bodyPermil) / 1000));
        }

        // Slices a compiled SongPlan to [startBar, endBar) + 1 tail bar so >180 s songs stream live 8-bus solo/mute/faders in < 15 MB RAM!
        function renderLiveBarWindowDeck(fullPlan, optsIn, startBarIn, endBarIn, optRefBodyPeak) {
          var p = fullPlan || {};
          var phrases = Array.isArray(p.phrases) ? p.phrases : [];
          var nBars = phrases.length;
          if (nBars === 0) return null;
          var b0 = Math.max(0, Math.min(nBars - 1, Math.trunc(startBarIn || 0)));
          var b1 = Math.max(b0 + 1, Math.min(nBars, Math.trunc(endBarIn === undefined ? (b0 + 8) : endBarIn)));
          var startPulse = Math.trunc(phrases[b0].startPulse || 0);
          var lastPh = phrases[b1 - 1];
          var endPulse = Math.trunc((lastPh.startPulse || 0) + (lastPh.pulses || p.barLen || 8));
          var spanPulses = Math.max(p.barLen || 8, endPulse - startPulse);
          var pulseSamples = Math.max(120, Math.trunc((SAMPLE_RATE * Math.max(10, Math.trunc(p.pulseMs || 240))) / 1000));
          var windowStartSample = startPulse * pulseSamples;
          var windowCoreFrames = spanPulses * pulseSamples;

          var subPhrases = [];
          for (var bi = b0; bi < b1; bi++) {
            var srcPh = phrases[bi];
            var cp = Object.create(null);
            var pks = Object.keys(srcPh);
            for (var pk = 0; pk < pks.length; pk++) cp[pks[pk]] = srcPh[pks[pk]];
            cp.idx = (bi - b0) + 1;
            cp.startPulse = Math.max(0, Math.trunc(srcPh.startPulse || 0) - startPulse);
            subPhrases.push(cp);
          }
          var subOrbit = [];
          if (Array.isArray(p.bandOrbit)) {
            for (var oi = b0; oi < b1 && oi < p.bandOrbit.length; oi++) subOrbit.push(p.bandOrbit[oi]);
          }
          var subEvents = [];
          var evs = Array.isArray(p.events) ? p.events : [];
          for (var ei = 0; ei < evs.length; ei++) {
            var ev = evs[ei];
            if (!ev) continue;
            var evP = Math.trunc(ev.pulse || 0);
            if (evP < startPulse || evP >= endPulse) continue;
            var ce = Object.create(null);
            var eks = Object.keys(ev);
            for (var ek = 0; ek < eks.length; ek++) ce[eks[ek]] = ev[eks[ek]];
            ce.pulse = evP - startPulse;
            if (ce.phraseIdx !== undefined) ce.phraseIdx = Math.max(0, Math.trunc(ce.phraseIdx) - b0);
            subEvents.push(ce);
          }
          var subPlan = Object.create(null);
          var plKeys = Object.keys(p);
          for (var k = 0; k < plKeys.length; k++) subPlan[plKeys[k]] = p[plKeys[k]];
          subPlan.phrases = subPhrases;
          subPlan.bandOrbit = subOrbit;
          subPlan.events = subEvents;
          subPlan.targetPulses = spanPulses;
          subPlan.totalPulses = spanPulses + (b1 >= nBars ? 4 : 2);

          var winCache = createStemCache();
          var baseO = Object.create(null);
          var srcOpts = optsIn || {};
          var oks = Object.keys(srcOpts);
          for (var m = 0; m < oks.length; m++) baseO[oks[m]] = srcOpts[oks[m]];
          baseO.lead = true; baseO.chords = true; baseO.bass = true; baseO.drum = true;
          baseO.gtr2 = true; baseO.harm = true; baseO.leadvox = true; baseO.backupvox = true;
          baseO.soloActive = false;
          baseO.leadMixPct = 100; baseO.keysMixPct = 100; baseO.bassMixPct = 100; baseO.drumMixPct = 100;
          baseO.gtr2MixPct = 100; baseO.harmMixPct = 100; baseO.leadVoxMixPct = 100; baseO.backupVoxMixPct = 100;

          var winRes = renderSongPlanWithStemCacheInt24(subPlan, baseO, winCache);
          winCache.unityDeckReady = true;
          winCache.refBodyPeak = optRefBodyPeak || estimateSongRefBodyPeak(p, srcOpts);
          winCache.windowStartBar = b0;
          winCache.windowEndBar = b1;
          winCache.windowStartSample = windowStartSample;
          winCache.windowCoreFrames = windowCoreFrames;
          return {
            cache: winCache,
            startBar: b0,
            endBar: b1,
            windowStartSample: windowStartSample,
            windowCoreFrames: windowCoreFrames,
            totalFrames: winCache.totalSamples,
            waveThumb: buildWaveformThumb1024(winRes.pcmL, winRes.pcmR)
          };
        }

        function prepareLive8StemDeck(plan, optsIn, cacheIn) {
          var cacheObj = cacheIn || createStemCache();
          var baseOpts = Object.create(null);
          var srcO = optsIn || {};
          var keys = Object.keys(srcO);
          for (var i = 0; i < keys.length; i++) baseOpts[keys[i]] = srcO[keys[i]];
          // Synthesize all 8 dry channels at canonical 100% unity into cacheObj so any fader/mute/solo/section-loop tweaks live with 0 re-synthesis!
          baseOpts.lead = true;
          baseOpts.chords = true;
          baseOpts.bass = true;
          baseOpts.drum = true;
          baseOpts.gtr2 = true;
          baseOpts.harm = true;
          baseOpts.leadvox = true;
          baseOpts.backupvox = true;
          baseOpts.soloActive = false;
          baseOpts.leadMixPct = 100;
          baseOpts.keysMixPct = 100;
          baseOpts.bassMixPct = 100;
          baseOpts.drumMixPct = 100;
          baseOpts.gtr2MixPct = 100;
          baseOpts.harmMixPct = 100;
          baseOpts.leadVoxMixPct = 100;
          baseOpts.backupVoxMixPct = 100;
          var fullRes = renderSongPlanWithStemCacheInt24(plan, baseOpts, cacheObj);
          cacheObj.unityDeckReady = true;
          cacheObj.refBodyPeak = Math.max(600000, Math.trunc((fullRes.peak * 42) / 100));
          return {
            cache: cacheObj,
            unityRender: fullRes,
            waveThumb1024: buildWaveformThumb1024(fullRes.pcmL, fullRes.pcmR)
          };
        }

        function computeTargetStemGains14(liveMixOpts) {
          var m = liveMixOpts || {};
          var solo = String(m.soloStem || "");
          var on = [
            solo ? (solo === "lead") : (m.lead !== false),
            solo ? (solo === "chords") : (m.chords !== false),
            solo ? (solo === "bass") : (m.bass !== false),
            solo ? (solo === "drum") : (m.drum !== false),
            solo ? (solo === "gtr2") : (m.gtr2 !== false),
            solo ? (solo === "harm") : (m.harm !== false),
            solo ? (solo === "leadvox") : (m.leadvox !== false),
            solo ? (solo === "backupvox") : (m.backupvox !== false)
          ];
          var pcts = [
            Math.max(0, Math.min(200, Math.trunc(m.leadMixPct === undefined ? 100 : m.leadMixPct))),
            Math.max(0, Math.min(200, Math.trunc(m.keysMixPct === undefined ? 100 : m.keysMixPct))),
            Math.max(0, Math.min(200, Math.trunc(m.bassMixPct === undefined ? 100 : m.bassMixPct))),
            Math.max(0, Math.min(200, Math.trunc(m.drumMixPct === undefined ? 100 : m.drumMixPct))),
            Math.max(0, Math.min(200, Math.trunc(m.gtr2MixPct === undefined ? 100 : m.gtr2MixPct))),
            Math.max(0, Math.min(200, Math.trunc(m.harmMixPct === undefined ? 100 : m.harmMixPct))),
            Math.max(0, Math.min(200, Math.trunc(m.leadVoxMixPct === undefined ? 100 : m.leadVoxMixPct))),
            Math.max(0, Math.min(200, Math.trunc(m.backupVoxMixPct === undefined ? 100 : m.backupVoxMixPct)))
          ];
          var out = new Int32Array(8);
          for (var i = 0; i < 8; i++) {
            out[i] = on[i] ? Math.trunc((pcts[i] * 16384) / 100) : 0;
          }
          return out;
        }

        function stepLive8StemSlabInt24(cacheObj, busStateIn, startSampleIn, frameCountIn, liveMixOpts) {
          var busSt = busStateIn || fxOps.createLiveBusState(cacheObj && cacheObj.refBodyPeak);
          var totalS = (cacheObj && cacheObj.totalSamples) ? cacheObj.totalSamples : 0;
          var startS = Math.max(0, Math.min(totalS, Math.trunc(startSampleIn || 0)));
          var nFrames = Math.max(0, Math.min(totalS - startS, Math.trunc(frameCountIn || 4800)));
          if (nFrames === 0 || !cacheObj || !cacheObj.leadL) {
            return { pcmL: new Int32Array(0), pcmR: new Int32Array(0), peak: 0, grTenthsDb: 0, frames: 0 };
          }
          var targ14 = computeTargetStemGains14(liveMixOpts);
          var prev14 = busSt.stemGain14 || targ14;
          var rampLen = Math.min(nFrames, 384);
          var preL = new Int32Array(nFrames);
          var preR = new Int32Array(nFrames);
          var basL = new Int32Array(nFrames);
          var basR = new Int32Array(nFrames);
          var ldL = cacheObj.leadL, ldR = cacheObj.leadR;
          var chL = cacheObj.chordsL, chR = cacheObj.chordsR;
          var bsL = cacheObj.bassL, bsR = cacheObj.bassR;
          var drL = cacheObj.drumsL, drR = cacheObj.drumsR;
          var p0 = prev14[0], t0 = targ14[0];
          var p1 = prev14[1], t1 = targ14[1];
          var p2 = prev14[2], t2 = targ14[2];
          var p3 = prev14[3], t3 = targ14[3];

          for (var i = 0; i < nFrames; i++) {
            var idx = startS + i;
            var g0 = (i < rampLen && p0 !== t0) ? (p0 + Math.trunc(((t0 - p0) * i) / rampLen)) : t0;
            var g1 = (i < rampLen && p1 !== t1) ? (p1 + Math.trunc(((t1 - p1) * i) / rampLen)) : t1;
            var g2 = (i < rampLen && p2 !== t2) ? (p2 + Math.trunc(((t2 - p2) * i) / rampLen)) : t2;
            var g3 = (i < rampLen && p3 !== t3) ? (p3 + Math.trunc(((t3 - p3) * i) / rampLen)) : t3;
            var sPreL = 0, sPreR = 0;
            if (g0 > 0) { sPreL += Math.trunc((ldL[idx] * g0) / 16384); sPreR += Math.trunc((ldR[idx] * g0) / 16384); }
            if (g1 > 0) { sPreL += Math.trunc((chL[idx] * g1) / 16384); sPreR += Math.trunc((chR[idx] * g1) / 16384); }
            if (g3 > 0) { sPreL += Math.trunc((drL[idx] * g3) / 16384); sPreR += Math.trunc((drR[idx] * g3) / 16384); }
            preL[i] = sPreL;
            preR[i] = sPreR;
            if (g2 > 0) {
              basL[i] = Math.trunc((bsL[idx] * g2) / 16384);
              basR[i] = Math.trunc((bsR[idx] * g2) / 16384);
            }
          }
          mixOverdubSlabsWindowInto(preL, preR, startS, nFrames, cacheObj.gtr2Slabs, prev14[4], targ14[4], rampLen);
          mixOverdubSlabsWindowInto(preL, preR, startS, nFrames, cacheObj.harmSlabs, prev14[5], targ14[5], rampLen);
          mixOverdubSlabsWindowInto(preL, preR, startS, nFrames, cacheObj.leadVoxSlabs, prev14[6], targ14[6], rampLen);
          mixOverdubSlabsWindowInto(preL, preR, startS, nFrames, cacheObj.backupVoxSlabs, prev14[7], targ14[7], rampLen);
          for (var c = 0; c < 8; c++) busSt.stemGain14[c] = targ14[c];

          var fxCfgLive = fxOps.decodeFx12((liveMixOpts && liveMixOpts.fxCode) || 9013);
          var stepped = fxOps.stepBusSlabInt24(busSt, preL, preR, basL, basR, {
            roomWetBps: (liveMixOpts && liveMixOpts.roomWetBps !== undefined) ? liveMixOpts.roomWetBps : 1450,
            busCompMode: (liveMixOpts && liveMixOpts.busCompMode !== undefined) ? liveMixOpts.busCompMode : 2,
            limiterMode: fxCfgLive.limiterMode,
            gainBps: (liveMixOpts && liveMixOpts.gainBps) || 7800
          });
          return {
            pcmL: stepped.pcmL,
            pcmR: stepped.pcmR,
            peak: stepped.peak,
            grTenthsDb: stepped.grTenthsDb,
            frames: nFrames
          };
        }

        // Item 3.4: Extracts phase-locked full-length 48 kHz 24-bit stereo DAW stems (exact totalSamples alignment from sample 0!)
        function extract8StemsInt24(plan, optsIn, optCacheIn, optMaxFrames) {
          var deck = (optCacheIn && optCacheIn.unityDeckReady && optCacheIn.totalSamples > 0)
            ? { cache: optCacheIn }
            : prepareLive8StemDeck(plan, optsIn || {}, optCacheIn || createStemCache());
          var c = deck.cache;
          var totalS = (optMaxFrames && optMaxFrames > 0)
            ? Math.min(c.totalSamples, Math.trunc(optMaxFrames))
            : c.totalSamples;
          var o = optsIn || {};
          var gBps = Math.max(1000, Math.min(9800, Math.trunc(o.gainBps || 7800)));
          var ceilPeak = Math.trunc((INT24_MAX * gBps) / 10000);

          function buildDenseStemRecord(id, filename, srcL, srcR, pctIn) {
            var pct = Math.max(0, Math.min(200, Math.trunc(pctIn === undefined ? 100 : pctIn)));
            var outL = new Int32Array(totalS);
            var outR = new Int32Array(totalS);
            var pk = 0;
            for (var i = 0; i < totalS; i++) {
              var vL = Math.max(-ceilPeak, Math.min(ceilPeak, Math.trunc(((srcL[i] || 0) * pct) / 100)));
              var vR = Math.max(-ceilPeak, Math.min(ceilPeak, Math.trunc(((srcR[i] || 0) * pct) / 100)));
              outL[i] = vL; outR[i] = vR;
              var m = Math.max(Math.abs(vL), Math.abs(vR));
              if (m > pk) pk = m;
            }
            return { id: id, filename: filename, active: pk > 0, frames: totalS, peak: pk, pcmL: outL, pcmR: outR };
          }

          function buildSparseStemRecord(id, filename, slabsArr, pctIn) {
            var pct = Math.max(0, Math.min(200, Math.trunc(pctIn === undefined ? 100 : pctIn)));
            if (!Array.isArray(slabsArr) || slabsArr.length === 0 || pct === 0) {
              return { id: id, filename: filename, active: false, frames: totalS, peak: 0, pcmL: new Int32Array(0), pcmR: new Int32Array(0) };
            }
            var outL = new Int32Array(totalS);
            var outR = new Int32Array(totalS);
            mixOverdubSlabsInto(outL, outR, totalS, slabsArr, pct);
            var pk = 0;
            for (var i = 0; i < totalS; i++) {
              var vL = Math.max(-ceilPeak, Math.min(ceilPeak, outL[i]));
              var vR = Math.max(-ceilPeak, Math.min(ceilPeak, outR[i]));
              outL[i] = vL; outR[i] = vR;
              var m = Math.max(Math.abs(vL), Math.abs(vR));
              if (m > pk) pk = m;
            }
            return { id: id, filename: filename, active: pk > 0, frames: totalS, peak: pk, pcmL: pk > 0 ? outL : new Int32Array(0), pcmR: pk > 0 ? outR : new Int32Array(0) };
          }

          return [
            buildDenseStemRecord("lead", "01_lead_gtr.wav", c.leadL, c.leadR, o.leadMixPct),
            buildDenseStemRecord("chords", "02_rhy_gtr_left.wav", c.chordsL, c.chordsR, o.keysMixPct),
            buildDenseStemRecord("bass", "03_svt_bass.wav", c.bassL, c.bassR, o.bassMixPct),
            buildDenseStemRecord("drum", "04_drums_b20.wav", c.drumsL, c.drumsR, o.drumMixPct),
            buildSparseStemRecord("gtr2", "05_gtr2_keys.wav", c.gtr2Slabs, o.gtr2MixPct),
            buildSparseStemRecord("harm", "06_harmony_solo.wav", c.harmSlabs, o.harmMixPct),
            buildSparseStemRecord("leadvox", "07_lead_vocal.wav", c.leadVoxSlabs, o.leadVoxMixPct),
            buildSparseStemRecord("backupvox", "08_backup_choir_lx1.wav", c.backupVoxSlabs, o.backupVoxMixPct)
          ];
        }

        // Reversible Z[sqrt(2)] + L02 Rosetta Noun/Verb Motif-to-Seed Bridge (replaces lossy % 29 / % 19 modulo hashing)
        function foldMotifTokensToSeeds(tokensIn, optBaseRiff, optBaseProg) {
          var toks = Array.isArray(tokensIn) ? tokensIn : [];
          var rA = cleanZero(Math.trunc((optBaseRiff && optBaseRiff[0]) !== undefined ? optBaseRiff[0] : 7));
          var rB = cleanZero(Math.trunc((optBaseRiff && optBaseRiff[1]) !== undefined ? optBaseRiff[1] : 5));
          var pA = cleanZero(Math.trunc((optBaseProg && optBaseProg[0]) !== undefined ? optBaseProg[0] : -27));
          var pB = cleanZero(Math.trunc((optBaseProg && optBaseProg[1]) !== undefined ? optBaseProg[1] : -17));
          var steps = [];

          for (var i = 0; i < toks.length; i++) {
            var tk = toks[i] || {};
            var g = Array.isArray(tk.gen) ? tk.gen : [3, 2];
            var gA = Math.trunc(g[0] === undefined ? 3 : g[0]);
            var gB = Math.trunc(g[1] === undefined ? 2 : g[1]);
            if (tk.kind === "verb") {
              rA = cleanZero(rA + gA);
              rB = cleanZero(rB + gB);
              steps.push({ kind: "add_riff", dA: gA, dB: gB });
              var rg = 0;
              while ((Math.abs(rA) > 64 || Math.abs(rB) > 45) && !(rA === 0 && rB === 0) && rg < 6) {
                var fwR = l02Port.stepFwd([rA, rB]);
                steps.push({ kind: "l02_riff", op: fwR.op });
                rA = cleanZero(Math.trunc(fwR.next[0]));
                rB = cleanZero(Math.trunc(fwR.next[1]));
                rg++;
              }
            } else {
              pA = cleanZero(pA + gA);
              pB = cleanZero(pB - gB);
              steps.push({ kind: "add_prog", dA: gA, dB: -gB });
              var pg = 0;
              while ((Math.abs(pA) > 72 || Math.abs(pB) > 52) && !(pA === 0 && pB === 0) && pg < 6) {
                var fwP = l02Port.stepFwd([pA, pB]);
                steps.push({ kind: "l02_prog", op: fwP.op });
                pA = cleanZero(Math.trunc(fwP.next[0]));
                pB = cleanZero(Math.trunc(fwP.next[1]));
                pg++;
              }
            }
          }
          if (rA === 0 && rB === 0) {
            rA = 7; rB = 5;
            steps.push({ kind: "add_riff", dA: 7, dB: 5 });
          } else if (Math.abs(rA) === Math.abs(rB)) {
            var dTie = rA >= 0 ? 2 : -2;
            rA = cleanZero(rA + dTie);
            steps.push({ kind: "add_riff", dA: dTie, dB: 0 });
          }
          if (pA === 0 && pB === 0) {
            pA = -27; pB = -17;
            steps.push({ kind: "add_prog", dA: -27, dB: -17 });
          }
          return {
            riffSeed: [rA, rB],
            progSeed: [pA, pB],
            receipt: { steps: steps }
          };
        }

        function unfoldMotifSeedReceipt(foldedRes) {
          var f = foldedRes || {};
          var rA = cleanZero(Math.trunc((f.riffSeed && f.riffSeed[0]) || 0));
          var rB = cleanZero(Math.trunc((f.riffSeed && f.riffSeed[1]) || 0));
          var pA = cleanZero(Math.trunc((f.progSeed && f.progSeed[0]) || 0));
          var pB = cleanZero(Math.trunc((f.progSeed && f.progSeed[1]) || 0));
          var steps = (f.receipt && Array.isArray(f.receipt.steps)) ? f.receipt.steps : [];
          for (var i = steps.length - 1; i >= 0; i--) {
            var stp = steps[i];
            if (stp.kind === "add_riff") {
              rA = cleanZero(rA - Math.trunc(stp.dA || 0));
              rB = cleanZero(rB - Math.trunc(stp.dB || 0));
            } else if (stp.kind === "add_prog") {
              pA = cleanZero(pA - Math.trunc(stp.dA || 0));
              pB = cleanZero(pB - Math.trunc(stp.dB || 0));
            } else if (stp.kind === "l02_riff") {
              var rvR = l02Port.stepRev(stp.op, [rA, rB]);
              rA = cleanZero(Math.trunc(rvR.prev[0]));
              rB = cleanZero(Math.trunc(rvR.prev[1]));
            } else if (stp.kind === "l02_prog") {
              var rvP = l02Port.stepRev(stp.op, [pA, pB]);
              pA = cleanZero(Math.trunc(rvP.prev[0]));
              pB = cleanZero(Math.trunc(rvP.prev[1]));
            }
          }
          return { baseRiff: [rA, rB], baseProg: [pA, pB] };
        }

        var songOps = {
          SONG_LIBRARY_6: SONG_LIBRARY_6,
          SONG_FORMS_8: SONG_FORMS_8,
          SONG_FORMS_14: SONG_FORMS_14,
          getSongMetaById: getSongMetaById,
          getSongFormById: getSongFormById,
          resolveAutoSongForm: resolveAutoSongForm,
          buildFormSectionsInBars: buildFormSectionsInBars,
          clampMusicalSeedZ2: clampMusicalSeedZ2,
          applyMovementAlgebraZ2: applyMovementAlgebraZ2,
          compileOrbitalSongPlan: compileOrbitalSongPlan,
          decodeSongPhraseSeeds: decodeSongPhraseSeeds,
          guardBassPitchTenths: guardBassPitchTenths,
          renderSongPlanInt24: renderSongPlanInt24,
          createStemCache: createStemCache,
          renderSongPlanWithStemCacheInt24: renderSongPlanWithStemCacheInt24,
          prepareLive8StemDeck: prepareLive8StemDeck,
          buildWaveformThumb1024: buildWaveformThumb1024,
          estimateSongRefBodyPeak: estimateSongRefBodyPeak,
          renderLiveBarWindowDeck: renderLiveBarWindowDeck,
          stepLive8StemSlabInt24: stepLive8StemSlabInt24,
          extract8StemsInt24: extract8StemsInt24,
          foldMotifTokensToSeeds: foldMotifTokensToSeeds,
          unfoldMotifSeedReceipt: unfoldMotifSeedReceipt,
          render4BarPreviewInt24: render4BarPreviewInt24
        };

        return {
          encode: compileOrbitalSongPlan,
          decode: decodeSongPhraseSeeds,
          ops: songOps,
          verify: function () {
            var plan = compileOrbitalSongPlan({ songIds: ["pell_aksak", "galois_mirror"], durationSec: 15, bridgeMode: "l01_unity", useLrad: true });
            var bSum = plan.mvtBudgets[0] + plan.mvtBudgets[1] + plan.mvtBudgets[2] + plan.mvtBudgets[3];
            if (bSum !== plan.targetPulses || plan.phrases.length < 4) return false;
            var seedsFromObj = decodeSongPhraseSeeds(plan);
            var seedsFromZ12 = decodeSongPhraseSeeds(plan.z12Packet);
            if (seedsFromObj.length !== plan.phrases.length || seedsFromZ12.length !== plan.phrases.length) return false;
            for (var i = 0; i < seedsFromObj.length; i++) {
              if (seedsFromObj[i][0] !== seedsFromZ12[i][0] || seedsFromObj[i][1] !== seedsFromZ12[i][1]) return false;
            }
            // Verify verbatim backslash fidelity in ZLQ-12 ((2,-1)\ and \ $ (0,0)) and 0 [A-Za-z]!
            if (plan.z12Packet.indexOf("(2,-1)\\") < 0 || plan.z12Packet.indexOf("\\ $ (0,0)") < 0) return false;
            var hasAlpha = /[A-Za-z]/.test(plan.z12Packet);
            if (hasAlpha || plan.events.length <= plan.phrases.length) return false;

            // Verify whole-bar-quantized 8-archetype song forms across 4/4 (barLen=8), 12/8 (barLen=12) & 7/8 (barLen=7)
            var gCode = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[0]);
            var g12Code = genreOps.encodeCartridge29({ scaleMask18: 36001, voicingMode: 1, ampProfile: 7, drumGroove: 6, flairLevel: 2 });
            var g7Code = genreOps.encodeCartridge29({ scaleMask18: 36001, voicingMode: 1, ampProfile: 6, drumGroove: 3, flairLevel: 2 });
            var formCases = [
              { dur: 15,  bpm: 40,  code: gCode,   bLen: 8 },
              { dur: 30,  bpm: 118, code: gCode,   bLen: 8 },
              { dur: 180, bpm: 136, code: g12Code, bLen: 12 },
              { dur: 180, bpm: 132, code: g7Code,  bLen: 7 }
            ];
            for (var fi = 0; fi < SONG_FORMS_8.length; fi++) {
              var fId = SONG_FORMS_8[fi].id;
              for (var ci = 0; ci < formCases.length; ci++) {
                var fc = formCases[ci];
                var fp = compileOrbitalSongPlan({
                  songIds: ["grunge_seattle_anthem"],
                  songForm: fId,
                  genreCode29: fc.code,
                  wxCode12: 36864,
                  durationSec: fc.dur,
                  bpmOverride: fc.bpm
                });
                var fSum = 0;
                for (var bi = 0; bi < fp.mvtBoundaries.length; bi++) {
                  var sp = fp.mvtBoundaries[bi].endPulse - fp.mvtBoundaries[bi].startPulse;
                  if (sp < fc.bLen || (sp % fc.bLen) !== 0) return false;
                  fSum += sp;
                }
                if (fSum !== fp.targetPulses || /[A-Za-z]/.test(fp.z12Packet)) return false;
              }
            }

            // Verify 12-Bar Blues at 60s / 112 BPM emits authentic 12-bar (96-pulse) I-IV-V chorus sections
            var bluesCode = genreOps.encodeCartridge29(genreOps.getGenreById("chicago_blues"));
            var bluesPlan = compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], songForm: "blues_12bar", genreCode29: bluesCode, durationSec: 60, bpmOverride: 112 });
            var has12BarChorus = false;
            for (var bl = 0; bl < bluesPlan.mvtBoundaries.length; bl++) {
              if (bluesPlan.mvtBoundaries[bl].endPulse - bluesPlan.mvtBoundaries[bl].startPulse === 96) has12BarChorus = true;
            }
            if (!has12BarChorus) return false;

            // Verify Sub-Bass Consonance Guard blocks 5:4 major-3rd rub under 6:5 minor chord and 8:5 bVI rub against 3:2 fifth
            var minCh = { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] };
            var badMaj3 = guardBassPitchTenths(918, 735, minCh);
            var badB6 = guardBassPitchTenths(1176, 735, minCh);
            var goodMin3 = guardBassPitchTenths(882, 735, minCh);
            if (badMaj3 === 918 || badB6 === 1176 || goodMin3 !== 882) return false;

            // Verify multi-meter time signatures (3/4, 6/8, 7/8, 5/4, 12/8) conserve L01 bar-quantized pulse budgets & 0 letters
            var meterCases = [
              { ts: "3_4",  bLen: 6 },
              { ts: "6_8",  bLen: 6 },
              { ts: "7_8",  bLen: 7 },
              { ts: "5_4",  bLen: 10 },
              { ts: "12_8", bLen: 12 }
            ];
            for (var mc = 0; mc < meterCases.length; mc++) {
              var mp = compileOrbitalSongPlan({
                songIds: ["grunge_seattle_anthem"],
                genreCode29: gCode,
                wxCode12: 36864,
                timeSig: meterCases[mc].ts,
                durationSec: 30,
                bpmOverride: 124
              });
              if (mp.barLen !== meterCases[mc].bLen || /[A-Za-z]/.test(mp.z12Packet)) return false;
              var mSumChk = 0;
              for (var mb = 0; mb < mp.mvtBoundaries.length; mb++) {
                var mSpan = mp.mvtBoundaries[mb].endPulse - mp.mvtBoundaries[mb].startPulse;
                if (mSpan < meterCases[mc].bLen || (mSpan % meterCases[mc].bLen) !== 0) return false;
                mSumChk += mSpan;
              }
              if (mSumChk !== mp.targetPulses) return false;
            }

            var longPlan = compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreCode29: gCode, wxCode12: 36864, durationSec: 300, bpmOverride: 800 });
            var longSum = 0;
            for (var lb = 0; lb < longPlan.mvtBoundaries.length; lb++) {
              var lsp = longPlan.mvtBoundaries[lb].endPulse - longPlan.mvtBoundaries[lb].startPulse;
              if ((lsp % 8) !== 0) return false;
              longSum += lsp;
            }
            if (longSum !== longPlan.targetPulses || longPlan.bpm !== 800 || longPlan.pulseMs !== 37 || /[A-Za-z]/.test(longPlan.z12Packet)) return false;

            // CLASS-12 Guard: 0 <89c simultaneous lead/harmony-vs-chord detunes, 0 <140c internal chord clusters, and 0 11:8/13:8 quarter-tone roots
            var cxTestPlan = compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreCode29: gCode, customProgCode16: progOps.encodeCustomProg16([13, 5, 9, 0]), durationSec: 30 });
            if (!cxTestPlan || cxTestPlan.phrases.length < 4 || cxTestPlan.phrases[0].chordRoman.indexOf("bVI") < 0) return false;
            var checkGenres = [genreOps.GENRE_LIBRARY_9[0], genreOps.getGenreById("pumpkins_dream"), genreOps.getGenreById("apc_duplex12")];
            for (var cgi = 0; cgi < checkGenres.length; cgi++) {
              var cgCode = genreOps.encodeCartridge29(checkGenres[cgi]);
              var cgPlan = compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreId: checkGenres[cgi].id, genreCode29: cgCode, wxCode12: 36864, durationSec: 30 });
              if (!Array.isArray(cgPlan.bandOrbit) || cgPlan.bandOrbit.length !== cgPlan.phrases.length) return false;
              var hasUnisonOutro = false;
              for (var bo = 0; bo < cgPlan.bandOrbit.length; bo++) {
                if (cgPlan.bandOrbit[bo].outroStage === "unison_ritard_stabs") hasUnisonOutro = true;
              }
              if (!hasUnisonOutro) return false;
              for (var ce = 0; ce < cgPlan.events.length; ce++) {
                var cev = cgPlan.events[ce];
                if (cev.kind === "chord_pad" && cev.chordStage) {
                  var rkStr = cev.chordStage.rootNum + ":" + cev.chordStage.rootDen;
                  if (rkStr === "11:8" || rkStr === "13:8" || rkStr === "12:7" || rkStr === "10:7") return false;
                  var civs = cev.chordStage.intervals || [];
                  var ccList = [];
                  for (var cvi = 0; cvi < civs.length; cvi++) {
                    var cf0 = mOps.foldOctaveRatio(cev.chordStage.rootNum * civs[cvi][0], cev.chordStage.rootDen * civs[cvi][1]);
                    ccList.push(mOps.centsTenthsFromRatio(cf0[0], cf0[1]));
                  }
                  for (var ca = 0; ca < ccList.length; ca++) {
                    for (var cb = ca + 1; cb < ccList.length; cb++) {
                      var cd = Math.min(Math.abs(ccList[ca] - ccList[cb]), 12000 - Math.abs(ccList[ca] - ccList[cb]));
                      if (cd >= 160 && cd <= 1400) return false;
                    }
                  }
                } else if (cev.kind === "riff_note" && cev.chordStage) {
                  var rCh = cev.chordStage;
                  var rIvs = rCh.intervals || [[1, 1], [5, 4], [3, 2]];
                  var rFold = mOps.resolveMelodicRatioWithGravity(cev.ratio, rCh, cev.relPulse || 0, cev.durPulses || 1, Boolean(cev.palm));
                  var rCents = mOps.centsTenthsFromRatio(rFold[0], rFold[1]);
                  var hRelChk = cev.harmonyRatio ? mOps.resolveHarmonyRatioWithGravity(rFold, cev.harmonyRatio, rCh) : null;
                  var hCentsChk = hRelChk ? mOps.centsTenthsFromRatio(rFold[0] * hRelChk[0], rFold[1] * hRelChk[1]) : -1;
                  for (var ri = 0; ri < rIvs.length; ri++) {
                    var rcf = mOps.foldOctaveRatio(rCh.rootNum * rIvs[ri][0], rCh.rootDen * rIvs[ri][1]);
                    var rcc = mOps.centsTenthsFromRatio(rcf[0], rcf[1]);
                    var dl = Math.min(Math.abs(rCents - rcc), 12000 - Math.abs(rCents - rcc));
                    if (dl >= 160 && dl <= 890) return false;
                    if (hCentsChk >= 0) {
                      var dh = Math.min(Math.abs(hCentsChk - rcc), 12000 - Math.abs(hCentsChk - rcc));
                      if (dh >= 160 && dh <= 1380) return false;
                    }
                  }
                }
              }
            }
            // CLASS-24 + CLASS-32 Guard: verify plucked dqf_dist guitar lead decays naturally (>= 45% drop, 0 rectangular NES sustain brick),
            // darkens upper harmonics over time via wooden bridge-saddle absorption (0 frozen sawtooth VCO), and separates dual-take stereo preamps!
            var leadDecayProbe = mOps.renderVoicesInt24([2940], 1400, "dqf_dist", 7800, 0, { distCode: distOps.encodeDist13(distOps.DISTORTION_PRESETS_6[0]), velQ10: 920 });
            var earlyAbsSum = 0, lateAbsSum = 0, earlyDiffSum = 0, midAbsSum = 0, midDiffSum = 0;
            for (var ds = 480; ds < 3600; ds++) {
              earlyAbsSum += Math.abs(leadDecayProbe.pcmL[ds]);
              earlyDiffSum += Math.abs(leadDecayProbe.pcmL[ds] - leadDecayProbe.pcmL[ds - 1]);
            }
            for (var ms2 = 16000; ms2 < 24000; ms2++) {
              midAbsSum += Math.abs(leadDecayProbe.pcmL[ms2]);
              midDiffSum += Math.abs(leadDecayProbe.pcmL[ms2] - leadDecayProbe.pcmL[ms2 - 1]);
            }
            for (var dl2 = 52000; dl2 < 61600; dl2++) lateAbsSum += Math.abs(leadDecayProbe.pcmL[dl2]);
            if (earlyAbsSum <= 0 || midAbsSum <= 0 || lateAbsSum * 100 >= earlyAbsSum * 55) return false;
            var earlyBrightnessBps = Math.trunc((earlyDiffSum * 10000) / earlyAbsSum);
            var midBrightnessBps = Math.trunc((midDiffSum * 10000) / midAbsSum);
            if (midBrightnessBps >= earlyBrightnessBps || leadDecayProbe.pcmL[3600] === leadDecayProbe.pcmR[3600]) return false;
            // CLASS-25 Guard: verify quiet Intro bars carry 0 accidental 8-step chugRiserSteps velocity/pitch ramps & Verses always carry active Rhythm Chords!
            var introGridPlan = compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreCode29: gCode, wxCode12: 36864, durationSec: 45, generatorSeedU32: 1513922103 });
            for (var igi = 0; igi < introGridPlan.events.length; igi++) {
              var igEv = introGridPlan.events[igi];
              if (igEv.kind === "chord_pad") {
                if (igEv.secKind === "intro" && !igEv.loud && Array.isArray(igEv.chugRiserSteps) && igEv.chugRiserSteps.length > 0) return false;
                if ((igEv.secKind === "verse1" || igEv.secKind === "verse2") && !igEv.loud && ((igEv.stemMask4 === undefined ? 15 : igEv.stemMask4) & 2) === 0) return false;
              }
            }
            // CLASS-27 Guard: Verse 2 & Pre-Chorus backing rhythm chords MUST ring out underneath single-note Lead melodies (never collapse to <50k percussive clicks)!
            var v2RingPlan = compileOrbitalSongPlan({
              songIds: ["grunge_seattle_anthem"],
              genreId: "grunge_seattle",
              genreCode29: gCode,
              wxCode12: 36864,
              songForm: "quiet_loud",
              durationSec: 4,
              bpmOverride: 800
            });
            var v2ChOnly = renderSongPlanInt24(v2RingPlan, { tonicHz: 147, distCode: 6762, fxCode: 9013, lead: false, chords: true, bass: false, drum: false, _rawPreBus: true, _onlyStem: "chords" });
            var v2PSmp = Math.trunc((SAMPLE_RATE * v2RingPlan.pulseMs) / 1000);
            var checkedV2Bar = false;
            for (var v2i = 0; v2i < v2RingPlan.phrases.length; v2i++) {
              var v2Ph = v2RingPlan.phrases[v2i];
              if (v2Ph && v2Ph.secKind === "verse2" && !v2Ph.isFillBar && !v2Ph.stopTimeDrop) {
                var vs0 = v2Ph.startPulse * v2PSmp;
                var vs1 = Math.min(v2ChOnly.pcmL.length, (v2Ph.startPulse + v2Ph.pulses) * v2PSmp);
                var lateSum = 0, lateCnt = 0;
                for (var vs = vs0; vs < vs1; vs++) {
                  var inPulse = (vs - vs0) % v2PSmp;
                  if (inPulse > Math.trunc((v2PSmp * 55) / 100) && inPulse < Math.trunc((v2PSmp * 92) / 100)) {
                    lateSum += Math.max(Math.abs(v2ChOnly.pcmL[vs]), Math.abs(v2ChOnly.pcmR[vs]));
                    lateCnt++;
                  }
                }
                if (lateCnt > 0 && Math.trunc(lateSum / lateCnt) < 220000) return false;
                checkedV2Bar = true;
                break;
              }
            }
            if (!checkedV2Bar) return false;
            // Rule 8 + CLASS-21 + CLASS-29 Guard: 8-Bus Sparse-Slab Console (KX1 + LX1 + YX1 + ZX1 + HX1 + LV1 active at 4s @ 600 BPM, <= 5500 ms synchronous .verify() budget!)
            if (getVocalHarmonicsOps() && getFullBandKitOps() && getAcousticUnpluggedOps()) {
              var hxVerifyOps = getHarmonySoloOps();
              var hxVerifyCode = hxVerifyOps ? hxVerifyOps.encodeHx12(hxVerifyOps.HX_PRESETS_6[0].spec) : 0;
              var lvVerifyOps = getLeadVocalOps();
              var lvVerifyCode = lvVerifyOps ? lvVerifyOps.encodeLv12(lvVerifyOps.LV_PRESETS_6[1].spec) : 0;
              var bus8Plan = compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreId: "grunge_seattle", genreCode29: gCode, wxCode12: 36864, hxCode12: hxVerifyCode, lvCode12: lvVerifyCode, durationSec: 4, bpmOverride: 800 });
              var bus8Opts = { kxCode12: 52219, lxCode12: 35395, yxCode12: 54545, zxCode12: 59573, hxCode12: hxVerifyCode, lvCode12: lvVerifyCode, tonicHz: 147, gainBps: 7800, gtr2MixPct: 115, harmMixPct: 95, leadVoxMixPct: 100, backupVoxMixPct: 110 };
              var bus8Direct = renderSongPlanInt24(bus8Plan, bus8Opts);
              var bus8Cache = createStemCache();
              var bus8Cached = renderSongPlanWithStemCacheInt24(bus8Plan, bus8Opts, bus8Cache);
              if (!bus8Direct || bus8Direct.peak <= 0 || !Array.isArray(bus8Cache.gtr2Slabs) || bus8Cache.gtr2Slabs.length < 1 || !Array.isArray(bus8Cache.backupVoxSlabs) || bus8Cache.backupVoxSlabs.length < 1) return false;
              if (hxVerifyOps && (!Array.isArray(bus8Cache.harmSlabs) || bus8Cache.harmSlabs.length < 1 || !bus8Plan.occupancyGrid)) return false;
              if (lvVerifyOps && (!Array.isArray(bus8Cache.leadVoxSlabs) || bus8Cache.leadVoxSlabs.length < 1 || !bus8Plan.leadVocalPlan || !bus8Plan.leadVocalPlan.active)) return false;
              if (bus8Direct.pcmL.length !== bus8Cached.pcmL.length) return false;
              for (var b8s = 0; b8s < bus8Direct.pcmL.length; b8s += 37) {
                if (bus8Direct.pcmL[b8s] !== bus8Cached.pcmL[b8s] || bus8Direct.pcmR[b8s] !== bus8Cached.pcmR[b8s]) return false;
              }
              // Verify trimming Ch 8 Backup Choir reuses 8/8 cached stems without rebuilding dense buffers, and Ch 8 Solo isolates vocal choir cleanly!
              var bus8Trimmed = renderSongPlanWithStemCacheInt24(bus8Plan, { kxCode12: 52219, lxCode12: 35395, yxCode12: 54545, zxCode12: 59573, hxCode12: hxVerifyCode, lvCode12: lvVerifyCode, tonicHz: 147, gainBps: 7800, gtr2MixPct: 115, harmMixPct: 95, leadVoxMixPct: 100, backupVoxMixPct: 75 }, bus8Cache);
              if (!bus8Trimmed.cacheHit || bus8Trimmed.stemsRebuilt !== 0 || bus8Trimmed.overdubSlabsRebuilt !== 0 || bus8Trimmed.peak <= 0) return false;
              // Item 3.4 Guard: Verify live 8-stem micro-slab stepper + phase-locked 8-stem DAW export (reusing warm bus8Cache before voxSolo mutes Ch 1..4!)
              bus8Cache.unityDeckReady = true;
              bus8Cache.refBodyPeak = 2400000;
              var liveBusChk = fxOps.createLiveBusState(2400000);
              var slLive1 = stepLive8StemSlabInt24(bus8Cache, liveBusChk, 0, 2400, { leadMixPct: 100, keysMixPct: 100, bassMixPct: 100, drumMixPct: 100, gtr2MixPct: 100, harmMixPct: 100, leadVoxMixPct: 100, backupVoxMixPct: 100, roomWetBps: 1450, busCompMode: 2, gainBps: 7800 });
              var slLive2 = stepLive8StemSlabInt24(bus8Cache, liveBusChk, 2400, 2400, { soloStem: "bass", bassMixPct: 125, roomWetBps: 950, busCompMode: 2, gainBps: 7800 });
              if (slLive1.frames !== 2400 || slLive2.frames !== 2400 || slLive1.peak >= INT24_MAX || slLive2.peak >= INT24_MAX) return false;
              var stems8 = extract8StemsInt24(bus8Plan, bus8Opts, bus8Cache, 24000);
              if (!Array.isArray(stems8) || stems8.length !== 8 || stems8[0].frames !== 24000 || stems8[3].frames !== 24000 || !stems8[1].active || !stems8[3].active) return false;
              var voxSolo = renderSongPlanWithStemCacheInt24(bus8Plan, { kxCode12: 52219, lxCode12: 35395, yxCode12: 54545, zxCode12: 59573, hxCode12: hxVerifyCode, lvCode12: lvVerifyCode, tonicHz: 147, gainBps: 7800, lead: false, chords: false, bass: false, drum: false, gtr2: false, harm: false, leadvox: false, backupvox: true, soloActive: true }, bus8Cache);
              if (!voxSolo || voxSolo.peak <= 0 || voxSolo.overdubSlabsRebuilt !== 1) return false;
            }
            return true;
          }
        };
      }
    }, install_music_lattice);

    // ---- 4. Brick Registration: dqf.midi_ji (Zero-Float 14-Bit Pitch-Bend Microtonal SMF Codec) ----
    var midiJiBrick = DQF.defineBrick({
      id: "dqf.midi_ji",
      requires: ["dqf.music_lattice", "dqf.chord_progression", "dqf.genre_cartridge", "dqf.guitar_arranger", "dqf.orbital_band_field"],
      legacyAlias: "midiJi",
      doc: {
        summary: "Zero-float 14-bit Pitch-Bend Microtonal Just Intonation Format-0 / Format-1 Multi-Track Standard MIDI File (.mid) SISO codec.",
        in: "{ bpm, ppq, format, timeSigNum, timeSigDen, notes: [{ startTick, durTicks, freqTenths, vel, track }] }",
        out: "Uint8Array Format-0 or Format-1 Multi-Track Standard MIDI File with 15 shared MPE/JI pitch-bend channels & RPN +-2 semitone bend",
        guards: ["Route riff_note pitches through mOps.resolveMelodicRatioWithGravity and verse arpeggios through dqf.guitar_arranger so .mid matches .wav 100% (Gate 4D)."]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var mOps = ports["dqf.music_lattice"].ops;
        var pOps = ports["dqf.chord_progression"].ops;
        var gOps = ports["dqf.genre_cartridge"].ops;
        var arrOps = ports["dqf.guitar_arranger"].ops;
        var bandOps = ports["dqf.orbital_band_field"].ops;
        var JI_CHANNELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15];

        function freqTenthsToMidiBend(freqTenthsIn) {
          var f = Math.max(80, Math.trunc(freqTenthsIn || 2640));
          var num = f, den = 4400, oct = 0;
          while (num < den) { num *= 2; oct -= 1; }
          while (num >= 2 * den) { den *= 2; oct += 1; }
          var inOct = mOps.centsTenthsFromRatio(num, den);
          var absTenths = 69000 + oct * 12000 + inOct;
          var midiNote = Math.max(0, Math.min(127, Math.trunc((absTenths + (absTenths >= 0 ? 500 : -500)) / 1000)));
          var remTenths = absTenths - midiNote * 1000;
          var bendDelta = Math.trunc((remTenths * 8192 + (remTenths >= 0 ? 1000 : -1000)) / 2000);
          var bend14 = Math.max(0, Math.min(16383, 8192 + bendDelta));
          return { midiNote: midiNote, bend14: bend14, centsTenths: absTenths, remTenths: remTenths };
        }

        function midiBendToFreqTenths(midiNoteIn, bend14In) {
          var note = Math.max(0, Math.min(127, Math.trunc(midiNoteIn)));
          var b14 = Math.max(0, Math.min(16383, Math.trunc(bend14In === undefined ? 8192 : bend14In)));
          var diff = b14 - 8192;
          var remTenths = Math.trunc((diff * 2000 + (diff >= 0 ? 4096 : -4096)) / 8192);
          var rel = note * 1000 + remTenths - 69000;
          var oct = Math.trunc(rel / 12000);
          var modC = rel - oct * 12000;
          if (modC < 0) { modC += 12000; oct -= 1; }
          var rat = mOps.ratioFromCentsTenths(modC);
          var num = 4400 * rat[0];
          var den = rat[1];
          if (oct > 0) { for (var u = 0; u < oct; u++) num *= 2; }
          else if (oct < 0) { for (var d = 0; d < -oct; d++) den *= 2; }
          return Math.trunc((num + Math.trunc(den / 2)) / den);
        }

        function pushVlq(arr, valIn) {
          var v = Math.max(0, Math.trunc(valIn));
          var stack = [v & 127];
          v = Math.trunc(v / 128);
          while (v > 0) {
            stack.push((v & 127) | 128);
            v = Math.trunc(v / 128);
          }
          for (var i = stack.length - 1; i >= 0; i--) arr.push(stack[i]);
        }

        function readVlq(u8, pos) {
          var val = 0, p = pos;
          while (p < u8.length) {
            var b = u8[p++];
            val = val * 128 + (b & 127);
            if ((b & 128) === 0) break;
          }
          return [val, p];
        }

        var TRACK_META_8 = [
          { id: 1, name: "1. Lead Guitar 1", program: 30 },
          { id: 2, name: "2. Rhythm Guitar L", program: 27 },
          { id: 3, name: "3. SVT Rock Bass", program: 34 },
          { id: 4, name: "4. Studio Drums", program: 0 },
          { id: 5, name: "5. Guitar 2 R & Keys", program: 29 },
          { id: 6, name: "6. Harmony & Solo", program: 30 },
          { id: 7, name: "7. Lead Vocal", program: 54 },
          { id: 8, name: "8. Backup Choir (LX1)", program: 52 }
        ];

        function pushAsciiTrackNameMeta(trkArr, nameStr) {
          var s = String(nameStr || "DQF Track");
          var bytes = [];
          for (var i = 0; i < s.length && bytes.length < 64; i++) {
            var cc = s.charCodeAt(i);
            bytes.push((cc >= 32 && cc <= 126) ? cc : 95);
          }
          trkArr.push(0, 255, 3);
          pushVlq(trkArr, bytes.length);
          for (var k = 0; k < bytes.length; k++) trkArr.push(bytes[k]);
        }

        function serializeMidiTrackEvents(evsIn, optPrefixBytes) {
          var evs = evsIn.slice().sort(function (a, b) {
            if (a.tick !== b.tick) return a.tick - b.tick;
            return a.prio - b.prio;
          });
          var trk = optPrefixBytes ? optPrefixBytes.slice() : [];
          var curTick = 0;
          for (var e = 0; e < evs.length; e++) {
            var delta = evs[e].tick - curTick;
            curTick = evs[e].tick;
            var bs = evs[e].bytes;
            if (bs.length === 6 && (bs[0] & 240) === 224) {
              pushVlq(trk, delta);
              trk.push(bs[0], bs[1], bs[2]);
              pushVlq(trk, 0);
              trk.push(bs[3], bs[4], bs[5]);
            } else if (bs.length === 12 && (bs[0] & 240) === 176) {
              for (var cOff = 0; cOff < 12; cOff += 3) {
                pushVlq(trk, cOff === 0 ? delta : 0);
                trk.push(bs[cOff], bs[cOff + 1], bs[cOff + 2]);
              }
            } else {
              pushVlq(trk, delta);
              for (var k = 0; k < bs.length; k++) trk.push(bs[k]);
            }
          }
          trk.push(0, 255, 47, 0);
          return trk;
        }

        function encodeMidiJi(specIn) {
          var spec = specIn || {};
          var bpm = Math.max(40, Math.min(800, Math.trunc(spec.bpm || 124)));
          var ppq = Math.max(48, Math.trunc(spec.ppq || 240));
          var usPerBeat = Math.trunc((60000000 + Math.trunc(bpm / 2)) / bpm);
          var rawNotes = Array.isArray(spec.notes) ? spec.notes : [];
          var gmProg = spec.program !== undefined ? Math.max(0, Math.min(127, Math.trunc(spec.program))) : -1;

          var hasTaggedTracks = false;
          for (var ti = 0; ti < rawNotes.length; ti++) {
            if (rawNotes[ti] && rawNotes[ti].track >= 1) { hasTaggedTracks = true; break; }
          }
          var wantFormat1 = (spec.format === 1) || (spec.format !== 0 && hasTaggedTracks);

          var laneFreeAt = new Int32Array(JI_CHANNELS.length);
          var rr = 0;
          var sortedNotes = rawNotes.slice().sort(function (a, b) {
            return (a.startTick || 0) - (b.startTick || 0);
          });

          if (!wantFormat1) {
            var evs = [];
            for (var ci = 0; ci < JI_CHANNELS.length; ci++) {
              var ch0 = JI_CHANNELS[ci];
              if (gmProg >= 0) evs.push({ tick: 0, prio: 0, bytes: [192 | ch0, gmProg] });
              evs.push({ tick: 0, prio: 0, bytes: [176 | ch0, 101, 0, 176 | ch0, 100, 0, 176 | ch0, 6, 2, 176 | ch0, 38, 0] });
            }
            for (var i = 0; i < sortedNotes.length; i++) {
              var n = sortedNotes[i];
              var stTick = Math.max(0, Math.trunc(n.startTick || 0));
              var dur = Math.max(12, Math.trunc(n.durTicks || ppq));
              var vel = Math.max(1, Math.min(127, Math.trunc(n.vel || 92)));
              if (n.isDrum) {
                var dNote = Math.max(35, Math.min(81, Math.trunc(n.drumNote || 38)));
                evs.push({ tick: stTick, prio: 2, bytes: [144 | 9, dNote, vel] });
                evs.push({ tick: stTick + dur, prio: 1, bytes: [128 | 9, dNote, 0] });
                continue;
              }
              var mb = (n.midiNote !== undefined && n.bend14 !== undefined)
                ? { midiNote: Math.trunc(n.midiNote), bend14: Math.trunc(n.bend14) }
                : freqTenthsToMidiBend(n.freqTenths);

              var chosenIdx = -1;
              for (var scan = 0; scan < JI_CHANNELS.length; scan++) {
                var candIdx = (rr + scan) % JI_CHANNELS.length;
                if (laneFreeAt[candIdx] <= stTick) { chosenIdx = candIdx; break; }
              }
              if (chosenIdx < 0) chosenIdx = rr % JI_CHANNELS.length;
              rr = (chosenIdx + 1) % JI_CHANNELS.length;
              laneFreeAt[chosenIdx] = stTick + dur;
              var ch = JI_CHANNELS[chosenIdx];
              var lsb = mb.bend14 & 127;
              var msb = (mb.bend14 >>> 7) & 127;
              evs.push({ tick: stTick, prio: 2, bytes: [224 | ch, lsb, msb, 144 | ch, mb.midiNote, vel] });
              evs.push({ tick: stTick + dur, prio: 1, bytes: [128 | ch, mb.midiNote, 0] });
            }
            var trk0Prefix = [0, 255, 81, 3, (usPerBeat >>> 16) & 255, (usPerBeat >>> 8) & 255, usPerBeat & 255];
            var trk = serializeMidiTrackEvents(evs, trk0Prefix);
            var tLen = trk.length;
            var out = new Uint8Array(22 + tLen);
            var hdr = [
              77, 84, 104, 100, 0, 0, 0, 6, 0, 0, 0, 1, (ppq >>> 8) & 255, ppq & 255,
              77, 84, 114, 107, (tLen >>> 24) & 255, (tLen >>> 16) & 255, (tLen >>> 8) & 255, tLen & 255
            ];
            for (var h = 0; h < 22; h++) out[h] = hdr[h];
            for (var m = 0; m < tLen; m++) out[22 + m] = trk[m];
            return out;
          }

          // Format-1 Multi-Track SMF: Track 0 Conductor (Tempo + TimeSig) + Named Stem MTrks sharing the global 15-ch JI Pitch-Bend Allocator!
          var trackBuckets = Object.create(null);
          var trackOrder = [];
          function ensureBucket(trkId) {
            if (!trackBuckets[trkId]) {
              trackBuckets[trkId] = [];
              trackOrder.push(trkId);
            }
            return trackBuckets[trkId];
          }
          var lastChannelProg = new Int32Array(16);
          for (var cpI = 0; cpI < 16; cpI++) lastChannelProg[cpI] = -1;

          for (var fnI = 0; fnI < sortedNotes.length; fnI++) {
            var fn = sortedNotes[fnI];
            var stTickF = Math.max(0, Math.trunc(fn.startTick || 0));
            var durF = Math.max(12, Math.trunc(fn.durTicks || ppq));
            var velF = Math.max(1, Math.min(127, Math.trunc(fn.vel || 92)));
            var trkSlot = Math.max(1, Math.min(16, Math.trunc(fn.track || (fn.isDrum ? 4 : 1))));
            var bucket = ensureBucket(trkSlot);
            if (fn.isDrum) {
              var dNoteF = Math.max(35, Math.min(81, Math.trunc(fn.drumNote || 38)));
              bucket.push({ tick: stTickF, prio: 2, bytes: [144 | 9, dNoteF, velF] });
              bucket.push({ tick: stTickF + durF, prio: 1, bytes: [128 | 9, dNoteF, 0] });
              continue;
            }
            var mbF = (fn.midiNote !== undefined && fn.bend14 !== undefined)
              ? { midiNote: Math.trunc(fn.midiNote), bend14: Math.trunc(fn.bend14) }
              : freqTenthsToMidiBend(fn.freqTenths);
            var chosenF = -1;
            for (var scF = 0; scF < JI_CHANNELS.length; scF++) {
              var candF = (rr + scF) % JI_CHANNELS.length;
              if (laneFreeAt[candF] <= stTickF) { chosenF = candF; break; }
            }
            if (chosenF < 0) chosenF = rr % JI_CHANNELS.length;
            rr = (chosenF + 1) % JI_CHANNELS.length;
            laneFreeAt[chosenF] = stTickF + durF;
            var chF = JI_CHANNELS[chosenF];
            var metaDef = TRACK_META_8[trkSlot - 1] || TRACK_META_8[0];
            var noteProg = fn.program !== undefined
              ? Math.max(0, Math.min(127, Math.trunc(fn.program)))
              : (trkSlot === 1 && gmProg >= 0 ? gmProg : metaDef.program);
            if (lastChannelProg[chF] !== noteProg) {
              lastChannelProg[chF] = noteProg;
              bucket.push({ tick: stTickF, prio: 0, bytes: [192 | chF, noteProg] });
            }
            var lsbF = mbF.bend14 & 127;
            var msbF = (mbF.bend14 >>> 7) & 127;
            bucket.push({ tick: stTickF, prio: 2, bytes: [224 | chF, lsbF, msbF, 144 | chF, mbF.midiNote, velF] });
            bucket.push({ tick: stTickF + durF, prio: 1, bytes: [128 | chF, mbF.midiNote, 0] });
          }

          trackOrder.sort(function (a, b) { return a - b; });
          if (trackOrder.length === 0) {
            ensureBucket(1);
          }

          var tsNum = Math.max(1, Math.min(32, Math.trunc(spec.timeSigNum || 4)));
          var tsDen = Math.max(2, Math.min(16, Math.trunc(spec.timeSigDen || 4)));
          var tsDenPow = tsDen === 16 ? 4 : (tsDen === 8 ? 3 : (tsDen === 2 ? 1 : 2));
          var condTrk = [];
          pushAsciiTrackNameMeta(condTrk, spec.title || "DQF Orbital Song Conductor");
          condTrk.push(0, 255, 81, 3, (usPerBeat >>> 16) & 255, (usPerBeat >>> 8) & 255, usPerBeat & 255);
          condTrk.push(0, 255, 88, 4, tsNum & 255, tsDenPow & 255, 24, 8);
          condTrk.push(0, 255, 47, 0);

          var mtrks = [condTrk];
          var rpnSeeded = false;
          for (var toI = 0; toI < trackOrder.length; toI++) {
            var tId = trackOrder[toI];
            var bEvs = trackBuckets[tId];
            var tMeta = TRACK_META_8[tId - 1] || { id: tId, name: "Track " + tId, program: gmProg >= 0 ? gmProg : 30 };
            var pref = [];
            pushAsciiTrackNameMeta(pref, tMeta.name);
            if (!rpnSeeded && tId !== 4) {
              rpnSeeded = true;
              for (var rci = 0; rci < JI_CHANNELS.length; rci++) {
                var rCh = JI_CHANNELS[rci];
                bEvs.push({ tick: 0, prio: 0, bytes: [176 | rCh, 101, 0, 176 | rCh, 100, 0, 176 | rCh, 6, 2, 176 | rCh, 38, 0] });
              }
            }
            mtrks.push(serializeMidiTrackEvents(bEvs, pref));
          }

          var totalBytes = 14;
          for (var mbI = 0; mbI < mtrks.length; mbI++) totalBytes += 8 + mtrks[mbI].length;
          var outF1 = new Uint8Array(totalBytes);
          var nTrks = mtrks.length;
          var hdrF1 = [
            77, 84, 104, 100, 0, 0, 0, 6,
            0, 1,
            (nTrks >>> 8) & 255, nTrks & 255,
            (ppq >>> 8) & 255, ppq & 255
          ];
          for (var hf = 0; hf < 14; hf++) outF1[hf] = hdrF1[hf];
          var wCursor = 14;
          for (var tkW = 0; tkW < mtrks.length; tkW++) {
            var tb = mtrks[tkW];
            var tbL = tb.length;
            outF1[wCursor++] = 77;
            outF1[wCursor++] = 84;
            outF1[wCursor++] = 114;
            outF1[wCursor++] = 107;
            outF1[wCursor++] = (tbL >>> 24) & 255;
            outF1[wCursor++] = (tbL >>> 16) & 255;
            outF1[wCursor++] = (tbL >>> 8) & 255;
            outF1[wCursor++] = tbL & 255;
            for (var biW = 0; biW < tbL; biW++) outF1[wCursor++] = tb[biW];
          }
          return outF1;
        }

        function decodeMidiJi(u8In) {
          var u8 = u8In instanceof Uint8Array ? u8In : new Uint8Array(u8In);
          if (u8.length < 18 || u8[0] !== 77 || u8[1] !== 84 || u8[2] !== 104 || u8[3] !== 100) {
            throw new Error("dqf.midi_ji: Invalid MThd header.");
          }
          var hdrLen = Math.max(6, ((u8[4] << 24) | (u8[5] << 16) | (u8[6] << 8) | u8[7]) >>> 0);
          var formatType = (u8[8] << 8) | u8[9];
          var numTracksHdr = Math.max(1, (u8[10] << 8) | u8[11]);
          var rawDiv = (u8[12] << 8) | u8[13];
          var ppq = (rawDiv & 32768) !== 0
            ? Math.max(24, (256 - (rawDiv >>> 8)) * Math.max(1, rawDiv & 255))
            : Math.max(1, rawDiv);
          var bpm = 124;
          var hasBpm = false;
          var timeSigNum = 4;
          var timeSigDen = 4;
          var hasTimeSig = false;
          var trackNames = [];
          var notes = [];
          var chunkPos = 8 + hdrLen;
          var parsedTracks = 0;

          while (chunkPos + 8 <= u8.length) {
            var c0 = u8[chunkPos], c1 = u8[chunkPos + 1], c2 = u8[chunkPos + 2], c3 = u8[chunkPos + 3];
            var tLen = ((u8[chunkPos + 4] << 24) | (u8[chunkPos + 5] << 16) | (u8[chunkPos + 6] << 8) | u8[chunkPos + 7]) >>> 0;
            var trackStart = chunkPos + 8;
            var endPos = Math.min(u8.length, trackStart + tLen);
            chunkPos = trackStart + tLen;
            if (c0 !== 77 || c1 !== 84 || c2 !== 114 || c3 !== 107) continue;

            var trkIdx = parsedTracks++;
            var pos = trackStart;
            var curTick = 0;
            var runningStatus = 0;
            var chBend = new Int32Array(16);
            var chProgram = new Int32Array(16);
            for (var c = 0; c < 16; c++) {
              chBend[c] = 8192;
              chProgram[c] = 0;
            }
            var active = Object.create(null);

            while (pos < endPos) {
              var vRes = readVlq(u8, pos);
              curTick += vRes[0];
              pos = vRes[1];
              if (pos >= endPos) break;
              var b0 = u8[pos];
              if (b0 === 255) {
                pos++;
                runningStatus = 0;
                if (pos >= endPos) break;
                var metaType = u8[pos++];
                var mLenRes = readVlq(u8, pos);
                var mLen = mLenRes[0];
                pos = mLenRes[1];
                if (metaType === 3 && mLen > 0 && pos + mLen <= endPos) {
                  var tnChars = [];
                  for (var tni = 0; tni < mLen; tni++) {
                    var tc = u8[pos + tni];
                    if (tc >= 32 && tc <= 126) tnChars.push(String.fromCharCode(tc));
                  }
                  trackNames.push(tnChars.join(""));
                } else if (metaType === 81 && mLen === 3 && pos + 3 <= endPos) {
                  var us = (u8[pos] << 16) | (u8[pos + 1] << 8) | u8[pos + 2];
                  if (us > 0 && (!hasBpm || curTick === 0)) {
                    bpm = Math.max(40, Math.min(800, Math.trunc((60000000 + Math.trunc(us / 2)) / us)));
                    hasBpm = true;
                  }
                } else if (metaType === 88 && mLen >= 2 && pos + 2 <= endPos && !hasTimeSig) {
                  var rawNum = u8[pos];
                  var rawDenPow = Math.min(5, u8[pos + 1]);
                  if (rawNum >= 1 && rawNum <= 32) {
                    timeSigNum = rawNum;
                    timeSigDen = 1 << rawDenPow;
                    hasTimeSig = true;
                  }
                }
                pos += mLen;
                continue;
              }
              if (b0 === 240 || b0 === 247) {
                pos++;
                runningStatus = 0;
                var sxRes = readVlq(u8, pos);
                pos = sxRes[1] + sxRes[0];
                continue;
              }
              var status = 0;
              if ((b0 & 128) !== 0) {
                status = u8[pos++];
                runningStatus = status;
              } else if (runningStatus !== 0) {
                status = runningStatus;
              } else {
                pos++;
                continue;
              }
              var hi = status & 240;
              var chId = status & 15;
              if (hi === 224) {
                if (pos + 2 > endPos) break;
                var lsb = u8[pos++], msb = u8[pos++];
                chBend[chId] = ((msb & 127) << 7) | (lsb & 127);
              } else if (hi === 144 || hi === 128) {
                if (pos + 2 > endPos) break;
                var noteNum = u8[pos++] & 127, vel = u8[pos++] & 127;
                var key = chId + ":" + noteNum;
                if (hi === 144 && vel > 0) {
                  if (active[key]) {
                    var prevObj = active[key];
                    notes.push({
                      startTick: prevObj.startTick,
                      durTicks: Math.max(1, curTick - prevObj.startTick),
                      midiNote: prevObj.midiNote,
                      bend14: prevObj.bend14,
                      vel: prevObj.vel,
                      channel: prevObj.channel,
                      program: prevObj.program,
                      track: trkIdx,
                      isDrum: prevObj.channel === 9,
                      drumNote: prevObj.channel === 9 ? prevObj.midiNote : 0,
                      freqTenths: prevObj.channel === 9 ? 0 : midiBendToFreqTenths(prevObj.midiNote, prevObj.bend14)
                    });
                  }
                  active[key] = { startTick: curTick, midiNote: noteNum, vel: vel, channel: chId, bend14: chBend[chId], program: chProgram[chId] };
                } else if (active[key]) {
                  var stObj = active[key];
                  delete active[key];
                  notes.push({
                    startTick: stObj.startTick,
                    durTicks: Math.max(1, curTick - stObj.startTick),
                    midiNote: stObj.midiNote,
                    bend14: stObj.bend14,
                    vel: stObj.vel,
                    channel: stObj.channel,
                    program: stObj.program,
                    track: trkIdx,
                    isDrum: stObj.channel === 9,
                    drumNote: stObj.channel === 9 ? stObj.midiNote : 0,
                    freqTenths: stObj.channel === 9 ? 0 : midiBendToFreqTenths(stObj.midiNote, stObj.bend14)
                  });
                }
              } else if (hi === 192) {
                if (pos + 1 > endPos) break;
                chProgram[chId] = u8[pos++] & 127;
              } else if (hi === 208) {
                pos += 1;
              } else if (hi === 160 || hi === 176) {
                pos += 2;
              } else {
                pos += 1;
              }
            }

            var remKeys = Object.keys(active);
            for (var rk = 0; rk < remKeys.length; rk++) {
              var remObj = active[remKeys[rk]];
              notes.push({
                startTick: remObj.startTick,
                durTicks: Math.max(1, curTick - remObj.startTick),
                midiNote: remObj.midiNote,
                bend14: remObj.bend14,
                vel: remObj.vel,
                channel: remObj.channel,
                program: remObj.program,
                track: trkIdx,
                isDrum: remObj.channel === 9,
                drumNote: remObj.channel === 9 ? remObj.midiNote : 0,
                freqTenths: remObj.channel === 9 ? 0 : midiBendToFreqTenths(remObj.midiNote, remObj.bend14)
              });
            }
          }

          notes.sort(function (a, b) {
            if (a.startTick !== b.startTick) return a.startTick - b.startTick;
            return a.midiNote - b.midiNote;
          });
          return {
            bpm: bpm,
            ppq: ppq,
            format: formatType,
            trackCount: Math.max(parsedTracks, numTracksHdr),
            timeSigNum: timeSigNum,
            timeSigDen: timeSigDen,
            trackNames: trackNames,
            notes: notes
          };
        }

        function midiSpecFromSongPlan(plan, tonicHz, opts) {
          var o = opts || {};
          var playLeadM = (o.lead !== false);
          var playChordsM = (o.chords !== false);
          var playBassM = (o.bass !== false);
          var playDrumM = (o.drum !== false);
          var playGtr2M = (o.gtr2 !== false);
          var playHarmM = (o.harm !== false);
          var playLeadVoxM = (o.leadvox !== false);
          var playBackupVoxM = (o.backupvox !== false);
          var core4CntM = (playLeadM ? 1 : 0) + (playChordsM ? 1 : 0) + (playBassM ? 1 : 0) + (playDrumM ? 1 : 0);
          var explicit8M = (o.gtr2 !== undefined || o.harm !== undefined || o.leadvox !== undefined || o.backupvox !== undefined);
          if (!explicit8M && core4CntM <= 1) {
            playGtr2M = playChordsM;
            playHarmM = playLeadM;
            playLeadVoxM = playLeadM;
            playBackupVoxM = playChordsM;
          }
          var actCntM = (playLeadM ? 1 : 0) + (playChordsM ? 1 : 0) + (playBassM ? 1 : 0) + (playDrumM ? 1 : 0) +
            (playGtr2M ? 1 : 0) + (playHarmM ? 1 : 0) + (playLeadVoxM ? 1 : 0) + (playBackupVoxM ? 1 : 0);
          var soloActiveM = Boolean(o.soloActive || actCntM === 1 || (!explicit8M && core4CntM === 1));
          var lxCodeM = (typeof o.lxCode12 === "number" && o.lxCode12 >= 32768 && o.lxCode12 < 36864)
            ? Math.trunc(o.lxCode12)
            : ((typeof plan.lxCode12 === "number" && plan.lxCode12 >= 32768 && plan.lxCode12 < 36864) ? Math.trunc(plan.lxCode12) : 0);
          var lxActiveM = (lxCodeM >= 32768 && (lxCodeM & 3) > 0);
          var kxCodeM = (typeof o.kxCode12 === "number" && o.kxCode12 >= 49152 && o.kxCode12 < 53248)
            ? Math.trunc(o.kxCode12)
            : ((typeof plan.kxCode12 === "number" && plan.kxCode12 >= 49152 && plan.kxCode12 < 53248) ? Math.trunc(plan.kxCode12) : 0);
          var kxWallM = (kxCodeM >= 49152 && (kxCodeM & 3) >= 1);
          var tonicT = Math.trunc(tonicHz || 264) * 10;
          var ppq = 240;
          var pulseTicks = 120;
          var notes = [];
          var prevPadV = null;
          for (var i = 0; i < plan.events.length; i++) {
            var ev = plan.events[i];
            var evMask8 = soloActiveM
              ? 255
              : (ev.stemMask8 !== undefined ? (ev.stemMask8 & 255) : (((ev.stemMask4 === undefined ? 15 : ev.stemMask4) & 15) | 240));
            var evOff12M = Math.trunc(ev.off12 || 0);
            var evDur12M = ev.dur12 !== undefined ? Math.trunc(ev.dur12) : (ev.durPulses * 12);
            var stT = ev.pulse * pulseTicks + evOff12M * 10;
            var durT = Math.max(18, evDur12M * 10 - 6); // 10 ticks/Q12 unit @ 240 PPQ (180+60 Dotted-8th+16th, 360+120 Dotted-Qtr+8th!)
            if (ev.kind === "chord_pad" && ev.chordStage) {
              var vl = pOps.buildVoiceLedChordTenths(ev.chordStage, tonicHz, prevPadV);
              prevPadV = vl.voiceTenths;
              var isChoirRigM = (o.rigMode === "choir_lead");
              if (playChordsM && !isChoirRigM && ((evMask8 & 2) !== 0)) {
                var useKbdMidi = (o.rigMode === "piano_lead" || o.rigMode === "rhodes_lead" || o.rigMode === "dual_piano");
                var midiArpEvs = (plan.useCyclicRiff && !ev.loud && !useKbdMidi)
                  ? arrOps.buildLetRingArpEvents({
                      vlPad: vl,
                      durPulses: ev.durPulses,
                      pulseMs: plan.pulseMs || 240,
                      padTailMs: 0,
                      tonicTenths: tonicT,
                      verseArpMode: o.verseArpMode !== undefined ? o.verseArpMode : (ev.verseArpMode !== undefined ? ev.verseArpMode : (plan.verseArpMode || 0)),
                      genreId: plan.genreId,
                      usePedalDrone: Boolean(o.pedalDrone),
                      timeSig: plan.timeSig,
                      barIn8: ev.barIn8 || 0,
                      bpm: plan.bpm,
                      chordChangesNextBar: Boolean(ev.chordChangesNextBar),
                      generatorSeedU32: plan.generatorSeedU32 || 0
                    })
                  : [];
                if (midiArpEvs.length > 0) {
                  for (var ma = 0; ma < midiArpEvs.length; ma++) {
                    var mae = midiArpEvs[ma];
                    var mStartT = stT + mae.relPulse * pulseTicks + Math.trunc(mae.off12 || 0) * 10;
                    var mHold12 = mae.hold12 !== undefined ? Math.trunc(mae.hold12) : (mae.holdPulses * 12);
                    var mDurT = Math.max(18, mHold12 * 10 - 6);
                    var mVel = Math.max(48, Math.min(96, Math.trunc((mae.velQ10 * 92) / 1024)));
                    var mVoices = (Array.isArray(mae.voicesTenths) && mae.voicesTenths.length > 0) ? mae.voicesTenths : [mae.freqTenths];
                    for (var mvi = 0; mvi < mVoices.length; mvi++) {
                      notes.push({ startTick: mStartT, durTicks: mDurT, freqTenths: mVoices[mvi], vel: mVel, track: 2 });
                    }
                  }
                } else {
                  for (var v = 0; v < vl.voiceTenths.length; v++) {
                    notes.push({ startTick: stT, durTicks: durT, freqTenths: vl.voiceTenths[v], vel: ev.loud ? 78 : 66, track: 2 });
                  }
                }
              }
              if (playGtr2M && kxWallM && ev.loud && ((evMask8 & 16) !== 0)) {
                var g2RootM = vl.bassTenths < 1050 ? vl.bassTenths * 2 : vl.bassTenths;
                notes.push({ startTick: stT + 10, durTicks: Math.max(18, durT - 10), freqTenths: g2RootM, vel: 76, track: 5 });
                notes.push({ startTick: stT + 10, durTicks: Math.max(18, durT - 10), freqTenths: Math.trunc((g2RootM * 3) / 2), vel: 74, track: 5 });
              }
              if (playBackupVoxM && ((evMask8 & 128) !== 0) && (isChoirRigM || (lxActiveM && ev.loud))) {
                for (var bvi = 0; bvi < vl.voiceTenths.length; bvi++) {
                  notes.push({ startTick: stT, durTicks: durT, freqTenths: vl.voiceTenths[bvi], vel: ev.loud ? 74 : 62, track: 8 });
                }
              }
              if (playBassM && ((evMask8 & 4) !== 0)) {
                var bDotM = plan.useCyclicRiff ? Math.trunc(ev.dottedBounceMask || 0) : 0;
                if (bDotM > 0 && ev.durPulses >= 4) {
                  for (var mbp = 0; mbp < ev.durPulses; mbp++) {
                    var isDotLeadM = Boolean(((bDotM >>> mbp) & 1) === 1 && mbp + 1 < ev.durPulses);
                    var isDotPickM = Boolean(mbp > 0 && ((bDotM >>> (mbp - 1)) & 1) === 1);
                    var bTickOffM = isDotPickM ? 60 : 0;
                    var bHold12M = isDotLeadM ? 18 : (isDotPickM ? 6 : 12);
                    notes.push({
                      startTick: stT + mbp * pulseTicks + bTickOffM,
                      durTicks: Math.max(18, bHold12M * 10 - 6),
                      freqTenths: vl.bassTenths,
                      vel: isDotPickM ? 84 : 92,
                      track: 3
                    });
                  }
                } else {
                  notes.push({ startTick: stT, durTicks: durT, freqTenths: vl.bassTenths, vel: 90, track: 3 });
                }
              }
            } else if (ev.kind === "riff_note") {
              var isG2Midi = Boolean(ev.role === "verse_g2_dyad_answer" || ev.overdubChannel === 5);
              var isHarmMidi = Boolean(ev.overdubChannel === 6);
              var isVoxMidi = Boolean(ev.overdubChannel === 7);
              var allowRiffM = isVoxMidi
                ? (playLeadVoxM && ((evMask8 & 64) !== 0))
                : (isHarmMidi
                    ? (playHarmM && ((evMask8 & 32) !== 0))
                    : (isG2Midi
                        ? (playGtr2M && ((evMask8 & 16) !== 0))
                        : (playLeadM && ((evMask8 & 1) !== 0))));
              var allowHarmTwinM = Boolean(!isG2Midi && !isHarmMidi && !isVoxMidi && ev.harmonyRatio && playHarmM && ((evMask8 & 32) !== 0));
              if (allowRiffM || allowHarmTwinM) {
                var chR = ev.chordStage || { rootNum: 1, rootDen: 1 };
                var useParM = Boolean(ev.palm);
                var foldR = mOps.resolveMelodicRatioWithGravity(ev.ratio, chR, Math.trunc(ev.relPulse || 0), ev.durPulses || 1, useParM);
                var rFreq = Math.trunc((tonicT * foldR[0]) / foldR[1]) * (ev.octaveMul || 1);
                if (!ev.palm && rFreq < tonicT) rFreq *= 2;
                while (rFreq > tonicT * 4) rFreq = Math.trunc(rFreq / 2);
                if (allowRiffM) {
                  var riffTrk = isVoxMidi ? 7 : (isHarmMidi ? 6 : (isG2Midi ? 5 : 1));
                  notes.push({ startTick: stT, durTicks: durT, freqTenths: rFreq, vel: ev.palm ? 84 : (isG2Midi ? 80 : 102), track: riffTrk });
                }
                if (allowHarmTwinM) {
                  var midiHarmRel = mOps.resolveHarmonyRatioWithGravity(foldR, ev.harmonyRatio, chR);
                  if (midiHarmRel) {
                    notes.push({ startTick: stT, durTicks: durT, freqTenths: Math.trunc((rFreq * midiHarmRel[0]) / midiHarmRel[1]), vel: 82, track: 6 });
                  }
                }
              }
            } else if (ev.kind === "lv_vocal_note" && playLeadVoxM && ((evMask8 & 64) !== 0)) {
              var lvRatM = Array.isArray(ev.ratio) ? ev.ratio : [1, 1];
              var voxFM = Math.max(320, Math.trunc((tonicT * Math.max(1, Math.trunc(lvRatM[0] || 1))) / Math.max(1, Math.trunc(lvRatM[1] || 1))));
              while (voxFM < 1850) voxFM *= 2;
              while (voxFM > 6200) voxFM = Math.trunc(voxFM / 2);
              notes.push({ startTick: stT, durTicks: durT, freqTenths: voxFM, vel: ev.loud ? 98 : 88, track: 7 });
            } else if (ev.kind === "hx_ear_candy" && playHarmM && ((evMask8 & 32) !== 0)) {
              var vlCandyM = pOps.buildVoiceLedChordTenths(ev.chordStage || { rootNum: 1, rootDen: 1, minor: false }, tonicHz);
              var cRootM = vlCandyM.bassTenths < 1050 ? vlCandyM.bassTenths * 2 : vlCandyM.bassTenths;
              if (ev.candyKind === "bell_harm") {
                var bellFM = ev.allowFifthNode ? Math.trunc((cRootM * 3) / 2) * 2 : cRootM * 2;
                while (bellFM > 11800) bellFM = Math.trunc(bellFM / 2);
                notes.push({ startTick: stT, durTicks: durT, freqTenths: bellFM, vel: 72, track: 6 });
              } else {
                notes.push({ startTick: stT, durTicks: durT, freqTenths: cRootM, vel: 68, track: 6 });
                if (ev.allowFifthNode) notes.push({ startTick: stT, durTicks: durT, freqTenths: Math.trunc((cRootM * 3) / 2), vel: 64, track: 6 });
                notes.push({ startTick: stT, durTicks: durT, freqTenths: cRootM * 2, vel: 66, track: 6 });
              }
            } else if (ev.kind === "lead" && playLeadM) {
              var ch = ev.chordStage || { rootNum: 1, rootDen: 1 };
              if (ev.pair[0] !== 0 || ev.pair[1] !== 0) {
                var rInfo = mOps.pairToRatioInfo(ev.pair[0], ev.pair[1]);
                var folded = mOps.foldOctaveRatio(rInfo.num * ch.rootNum, rInfo.den * ch.rootDen);
                var leadF = Math.trunc((tonicT * folded[0]) / folded[1]);
                if (ev.mvt === 2 || (ev.op >= 1 && ev.op <= 4 && leadF < Math.trunc((tonicT * 5) / 4))) leadF *= 2;
                while (leadF > tonicT * 3) leadF = Math.trunc(leadF / 2);
                notes.push({ startTick: stT, durTicks: durT, freqTenths: leadF, vel: 98, track: 1 });
              }
            } else if (ev.kind === "finale" && (playChordsM || playLeadM)) {
              var finTrk = playChordsM ? 2 : 1;
              notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: tonicT, vel: 96, track: finTrk });
              notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: Math.trunc((tonicT * 3) / 2), vel: 90, track: finTrk });
              notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: tonicT * 2, vel: 96, track: finTrk });
            }
          }
          if (playDrumM) {
            var phCurM = 0;
            var tsM = String(plan.timeSig || "4_4");
            var grvM = (plan.genreCfg && typeof plan.genreCfg.drumGroove === "number") ? plan.genreCfg.drumGroove : 0;
            for (var dp = 0; dp < plan.totalPulses - 4; dp++) {
              while (phCurM + 1 < plan.phrases.length && dp >= plan.phrases[phCurM + 1].startPulse) phCurM++;
              var actPhM = plan.phrases[phCurM] || plan.phrases[0];
              var dMaskM = (soloActiveM || !actPhM || actPhM.stemMask4 === undefined) ? 15 : (actPhM.stemMask4 & 15);
              if ((dMaskM & 8) === 0) continue;
              var dTick = dp * pulseTicks;
              var relM = dp - (actPhM ? actPhM.startPulse : 0);
              var isLoudM = Boolean(actPhM && actPhM.loud);
              if (actPhM && (actPhM.outroStage === "unison_ritard_stabs" || actPhM.outroStage === "descending_cadence_walk")) {
                var mStabs = Array.isArray(actPhM.outroStabPulses) ? actPhM.outroStabPulses : [0, 3];
                for (var msi = 0; msi < mStabs.length; msi++) {
                  if (mStabs[msi] === relM) {
                    notes.push({ startTick: dTick, durTicks: 90, isDrum: true, drumNote: 36, vel: 104 });
                    notes.push({ startTick: dTick, durTicks: 90, isDrum: true, drumNote: 38, vel: 108 });
                    notes.push({ startTick: dTick, durTicks: 90, isDrum: true, drumNote: 41, vel: 96 });
                    notes.push({ startTick: dTick, durTicks: 180, isDrum: true, drumNote: 57, vel: 102 });
                    break;
                  }
                }
                continue;
              }
              if (actPhM && (actPhM.outroStage === "riff_breakdown_choke" || actPhM.outroStage === "syncopated_chug_tag")) {
                var mChk = bandOps.getOutroChugChokePulses(actPhM.pulses || 8);
                for (var mck = 0; mck < mChk.chugs.length; mck++) {
                  if (mChk.chugs[mck] === relM) {
                    notes.push({ startTick: dTick, durTicks: 60, isDrum: true, drumNote: 36, vel: 102 });
                    notes.push({ startTick: dTick, durTicks: 45, isDrum: true, drumNote: 42, vel: 82 });
                    break;
                  }
                }
                if (relM === mChk.chokePulse) {
                  notes.push({ startTick: dTick, durTicks: 75, isDrum: true, drumNote: 36, vel: 112 });
                  notes.push({ startTick: dTick, durTicks: 75, isDrum: true, drumNote: 38, vel: 114 });
                }
                continue;
              }
              if (actPhM && actPhM.outroStage === "quiet_clean_deconstruct") {
                if (relM === 0) {
                  notes.push({ startTick: dTick, durTicks: 90, isDrum: true, drumNote: 36, vel: 62 });
                  notes.push({ startTick: dTick, durTicks: 120, isDrum: true, drumNote: 51, vel: 58 });
                }
                continue;
              }
              if (actPhM && actPhM.outroStage === "double_time_drum_flurry") {
                if (actPhM.isSectionEndBar && relM >= Math.max(2, (actPhM.pulses || 8) - 4)) {
                  var mStepF = relM - Math.max(2, (actPhM.pulses || 8) - 4);
                  var mTom = mStepF === 0 ? 48 : (mStepF === 1 ? 45 : (mStepF === 2 ? 41 : 38));
                  notes.push({ startTick: dTick, durTicks: 75, isDrum: true, drumNote: 36, vel: 98 });
                  notes.push({ startTick: dTick, durTicks: 75, isDrum: true, drumNote: mTom, vel: 104 });
                } else {
                  if ((relM & 1) === 0 || relM === 3) notes.push({ startTick: dTick, durTicks: 60, isDrum: true, drumNote: 36, vel: 96 });
                  if (relM === 2 || relM === 6) notes.push({ startTick: dTick, durTicks: 60, isDrum: true, drumNote: 38, vel: 106 });
                  notes.push({ startTick: dTick, durTicks: 90, isDrum: true, drumNote: 49, vel: 88 });
                }
                continue;
              }
              var isSecEntryM = Boolean(actPhM && dp === actPhM.startPulse && (actPhM.idx === 1 || !plan.phrases[actPhM.idx - 2] || plan.phrases[actPhM.idx - 2].secKind !== actPhM.secKind));
              if (actPhM && !actPhM.isFillBar && !actPhM.stopTimeDrop) {
                if (Array.isArray(actPhM.doubleKickHits)) {
                  for (var mdk = 0; mdk < actPhM.doubleKickHits.length; mdk++) {
                    var dkM = actPhM.doubleKickHits[mdk];
                    if (dkM.relPulse !== relM) continue;
                    var dkSubT = Math.trunc((pulseTicks * Math.max(0, Math.trunc(dkM.subNumer || 0))) / Math.max(1, Math.trunc(dkM.subDenom || 1)));
                    if (dkSubT > 0) {
                      notes.push({ startTick: dTick + dkSubT, durTicks: 32, isDrum: true, drumNote: 36, vel: Math.min(110, Math.max(54, Math.trunc((dkM.velPct * 110) / 70))) });
                    }
                  }
                }
                if (Array.isArray(actPhM.tribalTomHits)) {
                  for (var mtt = 0; mtt < actPhM.tribalTomHits.length; mtt++) {
                    var ttM = actPhM.tribalTomHits[mtt];
                    if (ttM.relPulse !== relM) continue;
                    var ttSubT = Math.trunc((pulseTicks * Math.max(0, Math.trunc(ttM.subNumer || 0))) / Math.max(1, Math.trunc(ttM.subDenom || 1)));
                    var gmNote = ttM.kind === "kick" ? 36 : (ttM.kind === "ghost" ? 38 : (ttM.kind === "tom_hi" ? 48 : (ttM.kind === "tom_mid" ? 45 : 41)));
                    notes.push({ startTick: dTick + ttSubT, durTicks: 30, isDrum: true, drumNote: gmNote, vel: ttM.kind === "ghost" ? 46 : 86 });
                  }
                }
              }
              var hasCrashM = Boolean(isSecEntryM && (isLoudM || (actPhM && actPhM.secKind === "prechorus")));
              var isKickM = false, isSnareM = false;
              if (!plan.useCyclicRiff) {
                isKickM = ((dp & 3) === 0);
                isSnareM = ((dp & 3) === 2);
              } else if (tsM === "6_8") {
                var m68 = relM % 6; isKickM = (m68 === 0 || (isLoudM && m68 === 5)); isSnareM = (m68 === 3);
              } else if (tsM === "3_4") {
                var m34 = relM % 6; isKickM = (m34 === 0); isSnareM = (m34 === 2 || (isLoudM && m34 === 4));
              } else if (tsM === "7_8" || grvM === 3) {
                var m78 = relM % 7; isKickM = (m78 === 0 || m78 === 3); isSnareM = (m78 === 2 || m78 === 5);
              } else if (tsM === "5_4") {
                var m54 = relM % 10; isKickM = (m54 === 0 || m54 === 3 || m54 === 6); isSnareM = (m54 === 4 || m54 === 8);
              } else if (tsM === "12_8" || grvM === 6) {
                var m12 = relM % 12; isKickM = (m12 === 0 || m12 === 5); isSnareM = (m12 === 3 || m12 === 9);
              } else if (grvM === 1 || (grvM === 7 && !isLoudM)) {
                var slotH = relM & 7; isKickM = (slotH === 0 || (grvM === 1 ? slotH === 3 : slotH === 5)); isSnareM = (slotH === 4);
              } else {
                var slot8 = relM & 7;
                isKickM = grvM === 5 ? ((slot8 & 1) === 0) : (slot8 === 0 || slot8 === 3 || (isLoudM && slot8 === 5));
                isSnareM = (slot8 === 2 || slot8 === 6);
              }
              if (isKickM) notes.push({ startTick: dTick, durTicks: 60, isDrum: true, drumNote: 36, vel: 96 });
              if (isSnareM) notes.push({ startTick: dTick, durTicks: 60, isDrum: true, drumNote: 38, vel: 98 });
              if (hasCrashM) {
                notes.push({ startTick: dTick, durTicks: 180, isDrum: true, drumNote: 49, vel: 98 });
              } else {
                var useRideM = Boolean(actPhM && (actPhM.secKind === "bridge" || actPhM.secKind === "chorus2" || actPhM.secKind === "chorus3" || actPhM.secKind === "climax" || actPhM.secKind === "breakdown"));
                var useCrashRideM = Boolean(isLoudM && actPhM && (actPhM.crashRideMode === "eighth_roar" || (actPhM.crashRideMode === "quarter_wash" && (relM & 1) === 0)));
                var useOpenHatM = Boolean((isLoudM && ((relM & 7) === 7 || (actPhM && actPhM.chorusSizzleMode === "sloshy_open_hats" && (relM & 1) === 0))) || (grvM === 5 && (relM & 1) === 1));
                var cymNoteM = useCrashRideM ? 57 : (useOpenHatM ? 46 : (useRideM ? 51 : 42));
                notes.push({ startTick: dTick, durTicks: useOpenHatM || useCrashRideM ? 110 : 45, isDrum: true, drumNote: cymNoteM, vel: (relM & 1) === 0 ? 78 : 64 });
              }
            }
          }
          var rigM = o.rigMode || "genre_native";
          var gmProgram = rigM === "choir_lead" ? 52 : (rigM === "rhodes_lead" ? 4 : ((rigM === "piano_lead" || rigM === "dual_piano") ? 0 : 30));
          var tsRawM = String(plan.timeSig || "4_4");
          var tsNumOut = tsRawM === "12_8" ? 12 : (tsRawM === "7_8" ? 7 : (tsRawM === "6_8" ? 6 : (tsRawM === "5_4" ? 5 : (tsRawM === "3_4" ? 3 : 4))));
          var tsDenOut = (tsRawM === "12_8" || tsRawM === "7_8" || tsRawM === "6_8") ? 8 : 4;
          for (var dnI = 0; dnI < notes.length; dnI++) {
            if (notes[dnI].isDrum && !notes[dnI].track) notes[dnI].track = 4;
          }
          return {
            bpm: plan.bpm,
            ppq: ppq,
            format: o.format === 0 ? 0 : 1,
            timeSigNum: tsNumOut,
            timeSigDen: tsDenOut,
            title: String(plan.title || "DQF Orbital Song"),
            program: gmProgram,
            notes: notes
          };
        }

        return {
          encode: encodeMidiJi,
          decode: decodeMidiJi,
          ops: {
            freqTenthsToMidiBend: freqTenthsToMidiBend,
            midiBendToFreqTenths: midiBendToFreqTenths,
            encodeMidiJi: encodeMidiJi,
            decodeMidiJi: decodeMidiJi,
            fromSongPlan: midiSpecFromSongPlan
          },
          verify: function () {
            var sample = {
              bpm: 120,
              ppq: 240,
              notes: [
                { startTick: 0,   durTicks: 240, freqTenths: 2640, vel: 90 },
                { startTick: 0,   durTicks: 240, freqTenths: 3300, vel: 86 },
                { startTick: 0,   durTicks: 240, freqTenths: 3960, vel: 88 },
                { startTick: 240, durTicks: 240, freqTenths: 4620, vel: 94 }
              ]
            };
            var bytes = encodeMidiJi(sample);
            var dec = decodeMidiJi(bytes);
            if (dec.bpm !== 120 || dec.ppq !== 240 || dec.notes.length !== 4) return false;
            var exp = [2640, 3300, 3960, 4620];
            for (var i = 0; i < 4; i++) {
              if (Math.abs(dec.notes[i].freqTenths - exp[i]) > 2) return false;
            }
            // Verify Format-1 multi-track + MIDI Running Status + 7/8 TimeSig + GM Program Change decoding
            var f1Midi = new Uint8Array([
              77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, 2, 0, 120,
              // Track 0: Meta tempo 120 BPM (500000 = 0x07A120) + 7/8 TimeSig (0x58 0x04 07 03 24 08) + End
              77, 84, 114, 107, 0, 0, 0, 19,
              0, 255, 81, 3, 7, 161, 32,
              0, 255, 88, 4, 7, 3, 24, 8,
              0, 255, 47, 0,
              // Track 1: Program 30 (Dist Guitar), NoteOn 62@100, Running-Status NoteOn 69@96, delta 120 Running-Status NoteOn vel=0 x2, End
              77, 84, 114, 107, 0, 0, 0, 19,
              0, 192, 30,
              0, 144, 62, 100,
              0, 69, 96,
              120, 62, 0,
              0, 69, 0,
              0, 255, 47, 0
            ]);
            var decF1 = decodeMidiJi(f1Midi);
            if (decF1.format !== 1 || decF1.trackCount !== 2 || decF1.timeSigNum !== 7 || decF1.timeSigDen !== 8) return false;
            if (decF1.notes.length !== 2 || decF1.notes[0].program !== 30 || decF1.notes[1].midiNote !== 69) return false;
            // Verify Format-1 Multi-Track encodeMidiJi + global 15-channel JI pitch-bend allocation across simultaneous tracks
            var multiSample = {
              bpm: 136,
              ppq: 240,
              format: 1,
              timeSigNum: 12,
              timeSigDen: 8,
              title: "DQF 8-Bus Multi-Track Test",
              notes: [
                { startTick: 0, durTicks: 240, freqTenths: 2940, vel: 100, track: 1 },
                { startTick: 0, durTicks: 240, freqTenths: 1470, vel: 78,  track: 2 },
                { startTick: 0, durTicks: 240, freqTenths: 735,  vel: 92,  track: 3 },
                { startTick: 0, durTicks: 120, isDrum: true, drumNote: 36, vel: 100, track: 4 },
                { startTick: 0, durTicks: 240, freqTenths: 2205, vel: 76,  track: 5 },
                { startTick: 0, durTicks: 240, freqTenths: 3675, vel: 84,  track: 6 },
                { startTick: 0, durTicks: 240, freqTenths: 3528, vel: 74,  track: 8 }
              ]
            };
            var multiBytes = encodeMidiJi(multiSample);
            var decMulti = decodeMidiJi(multiBytes);
            if (decMulti.format !== 1 || decMulti.trackCount !== 8 || decMulti.timeSigNum !== 12 || decMulti.timeSigDen !== 8) return false;
            if (decMulti.notes.length !== 7 || !Array.isArray(decMulti.trackNames) || decMulti.trackNames.length !== 8) return false;
            var usedMelCh = Object.create(null);
            for (var mcI = 0; mcI < decMulti.notes.length; mcI++) {
              var mn = decMulti.notes[mcI];
              if (mn.isDrum) {
                if (mn.channel !== 9) return false;
              } else {
                if (usedMelCh[mn.channel]) return false; // Zero simultaneous pitch-bend collisions across tracks!
                usedMelCh[mn.channel] = 1;
              }
            }
            // Verify midiSpecFromSongPlan across all 5 outroStage drum branches (CLASS-19 port-binding guard for bandOps)
            var outroStages5 = ["riff_breakdown_choke", "syncopated_chug_tag", "unison_ritard_stabs", "quiet_clean_deconstruct", "double_time_drum_flurry"];
            var outroPhrases = [];
            for (var osI = 0; osI < outroStages5.length; osI++) {
              outroPhrases.push({
                idx: osI + 1,
                secKind: "outro",
                loud: true,
                pulses: 8,
                startPulse: osI * 8,
                isSectionEndBar: true,
                outroStage: outroStages5[osI],
                stemMask8: 255,
                chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] }
              });
            }
            var outroSpec = midiSpecFromSongPlan({
              bpm: 120,
              pulseMs: 125,
              totalPulses: 40,
              timeSig: "4_4",
              useCyclicRiff: true,
              title: "Outro Drum Branch Guard",
              phrases: outroPhrases,
              events: []
            }, { tonicHz: 147, drum: true });
            if (!outroSpec || !Array.isArray(outroSpec.notes) || outroSpec.notes.length < 10) return false;
            return true;
          }
        };
      }
    }, install_music_lattice);

    // ---- 5. Brick Registration: dqf.riff_album (Self-Healing RFC-4180 Riff-Bank & Playlist CSV Codec) ----
    var riffAlbumBrick = DQF.defineBrick({
      id: "dqf.riff_album",
      requires: ["dqf.genre_cartridge"],
      optional: ["wire.radix5_48"],
      legacyAlias: "riffAlbum",
      doc: {
        summary: "Self-healing RFC-4180 Riff-Bank & Album Playlist CSV SISO codec sealing every song row with a 1-bit self-healing Chiral16 / 0xR5 tag.",
        in: "Array of { title, genreCode29, riffSeed: [a,b], progSeed: [a,b], pocketMask8, bpm } ditty tracks",
        out: "RFC-4180 CSV string with per-row 64-bit Chiral16 self-healing seal (heals any 1-bit row corruption on decode)",
        guards: ["Use \\x22 in csvEscapeField regexes (CLASS-03) so browser stripJsCommentsAndStrings quote parity never inverts."]
      },
      datum: function () { return []; },
      create: function (ports) {
        var genreOps = ports["dqf.genre_cartridge"].ops;

        function crc16ChiralRow(bytes) {
          var crc = 65535;
          for (var i = 0; i < bytes.length; i++) {
            crc ^= ((bytes[i] & 255) << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 32897) & 65535;
        }

        function clampS8(n) {
          var v = Math.trunc(n || 0);
          return v < -127 ? -127 : (v > 127 ? 127 : v);
        }

        function packRowBytes10(trk) {
          var code29 = (Math.trunc(trk.genreCode29 || 0) & 536870911) >>> 0;
          var rA = clampS8(trk.riffSeed ? trk.riffSeed[0] : 7) & 255;
          var rB = clampS8(trk.riffSeed ? trk.riffSeed[1] : 5) & 255;
          var pA = clampS8(trk.progSeed ? trk.progSeed[0] : -27) & 255;
          var pB = clampS8(trk.progSeed ? trk.progSeed[1] : -17) & 255;
          var pMask = Math.trunc(trk.pocketMask8 === undefined ? 181 : trk.pocketMask8) & 255;
          var bpmOff = Math.max(0, Math.min(2047, Math.trunc((trk.bpm || 118) - 40)));
          var pay = new Uint8Array(10);
          pay[0] = ((code29 >>> 24) & 31) | (((bpmOff >>> 8) & 7) << 5);
          pay[1] = (code29 >>> 16) & 255;
          pay[2] = (code29 >>> 8) & 255;
          pay[3] = code29 & 255;
          pay[4] = rA;
          pay[5] = rB;
          pay[6] = pA;
          pay[7] = pB;
          pay[8] = pMask;
          pay[9] = bpmOff & 255;
          var tag = crc16ChiralRow(pay);
          var out = new Uint8Array(12);
          out.set(pay, 0);
          out[10] = (tag >>> 8) & 255;
          out[11] = tag & 255;
          var hex = "RA1";
          for (var i = 0; i < 12; i++) hex += out[i].toString(16).toUpperCase().padStart(2, "0");
          return hex;
        }

        function signS8(u8) {
          var v = u8 & 255;
          return v >= 128 ? (v - 256) : v;
        }

        function unpackAndHealRowHex(hexIn) {
          var clean = String(hexIn || "").trim().replace(/^RA1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 24) throw new Error("dqf.riff_album: expected 24 hex digits after RA1.");
          var buf = new Uint8Array(12);
          for (var i = 0; i < 12; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
          function valid(b) {
            return crc16ChiralRow(b.subarray(0, 10)) === (((b[10] << 8) | b[11]) & 65535);
          }
          var healedBit = -1;
          if (!valid(buf)) {
            for (var bit = 0; bit < 96; bit++) {
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              if (valid(buf)) { healedBit = bit; break; }
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            }
            if (healedBit < 0) throw new Error("dqf.riff_album: unrecoverable >1-bit row fault.");
          }
          var code29 = (((buf[0] << 24) | (buf[1] << 16) | (buf[2] << 8) | buf[3]) >>> 0) & 536870911;
          var bpmHi = (buf[0] >>> 5) & 7;
          return {
            genreCode29: code29,
            riffSeed: [cleanZero(signS8(buf[4])), cleanZero(signS8(buf[5]))],
            progSeed: [cleanZero(signS8(buf[6])), cleanZero(signS8(buf[7]))],
            pocketMask8: buf[8] & 255,
            bpm: 40 + ((bpmHi << 8) | (buf[9] & 255)),
            healedBit: healedBit
          };
        }

        function csvEscapeField(val) {
          var s = String(val === undefined || val === null ? "" : val);
          if (/[\x22,\r\n]/.test(s)) return '"' + s.replace(/\x22/g, '""') + '"';
          return s;
        }

        function parseCsvLine(line) {
          var cols = [];
          var cur = "";
          var inQuotes = false;
          for (var i = 0; i < line.length; i++) {
            var ch = line.charAt(i);
            if (inQuotes) {
              if (ch === '"') {
                if (i + 1 < line.length && line.charAt(i + 1) === '"') { cur += '"'; i++; }
                else inQuotes = false;
              } else cur += ch;
            } else {
              if (ch === '"') inQuotes = true;
              else if (ch === ",") { cols.push(cur); cur = ""; }
              else cur += ch;
            }
          }
          cols.push(cur);
          return cols;
        }

        function encodeAlbumCsv(tracksIn) {
          var list = Array.isArray(tracksIn) ? tracksIn : [];
          var r5Port = ports.optional("wire.radix5_48");
          var lines = ["track_num,title,bpm,riff_a,riff_b,prog_a,prog_b,pocket_mask8,genre_hex,r5_riff_wire,seal_ra1"];
          for (var i = 0; i < list.length; i++) {
            var t = list[i] || {};
            var rA = clampS8(t.riffSeed ? t.riffSeed[0] : 7);
            var rB = clampS8(t.riffSeed ? t.riffSeed[1] : 5);
            var pA = clampS8(t.progSeed ? t.progSeed[0] : -27);
            var pB = clampS8(t.progSeed ? t.progSeed[1] : -17);
            var code29 = (Math.trunc(t.genreCode29 || 0) & 536870911) >>> 0;
            var pMask = Math.trunc(t.pocketMask8 === undefined ? 181 : t.pocketMask8) & 255;
            var bpm = Math.max(40, Math.min(800, Math.trunc(t.bpm || 118)));
            var r5Hex = r5Port ? r5Port.encode([rA, rB]) : "";
            var seal = packRowBytes10({ genreCode29: code29, riffSeed: [rA, rB], progSeed: [pA, pB], pocketMask8: pMask, bpm: bpm });
            lines.push([
              i + 1,
              csvEscapeField(t.title || ("Track " + (i + 1))),
              bpm, rA, rB, pA, pB, pMask,
              "0x" + code29.toString(16).toUpperCase(),
              r5Hex,
              seal
            ].join(","));
          }
          return lines.join("\n");
        }

        function decodeAlbumCsv(csvText) {
          var rawLines = String(csvText || "").replace(/\r\n/g, "\n").split("\n");
          var out = [];
          for (var i = 0; i < rawLines.length; i++) {
            var ln = rawLines[i].trim();
            if (!ln || (i === 0 && ln.indexOf("seal_ra1") >= 0)) continue;
            var cols = parseCsvLine(ln);
            if (cols.length < 11) continue;
            var healed = unpackAndHealRowHex(cols[10]);
            out.push({
              title: cols[1] || ("Track " + (out.length + 1)),
              bpm: healed.bpm,
              riffSeed: healed.riffSeed,
              progSeed: healed.progSeed,
              pocketMask8: healed.pocketMask8,
              genreCode29: healed.genreCode29,
              healedBit: healed.healedBit
            });
          }
          return out;
        }

        return {
          encode: encodeAlbumCsv,
          decode: decodeAlbumCsv,
          ops: {
            packRowSeal: packRowBytes10,
            unpackAndHealRowSeal: unpackAndHealRowHex,
            encodeAlbumCsv: encodeAlbumCsv,
            decodeAlbumCsv: decodeAlbumCsv
          },
          verify: function () {
            var g0 = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[0]);
            var g1 = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[4]);
            var album = [
              { title: "Seattle Rain, Pt. 1", bpm: 118, genreCode29: g0, riffSeed: [7, 5], progSeed: [-27, -17], pocketMask8: 181 },
              { title: "Siamese Octave \"Wall\"", bpm: 800, genreCode29: g1, riffSeed: [9, 8], progSeed: [-56, -50], pocketMask8: 182 }
            ];
            var csv = encodeAlbumCsv(album);
            // Corrupt 1 bit inside Track 2's RA1 seal and verify automatic 0-RTT self-healing (including 11-bit 800 BPM)!
            var lines = csv.split("\n");
            var cols2 = parseCsvLine(lines[2]);
            var seal2 = cols2[10];
            var flippedByte = (parseInt(seal2.slice(5, 7), 16) ^ 4).toString(16).toUpperCase().padStart(2, "0");
            cols2[10] = seal2.slice(0, 5) + flippedByte + seal2.slice(7);
            lines[2] = cols2.map(csvEscapeField).join(",");
            var dec = decodeAlbumCsv(lines.join("\n"));
            if (dec.length !== 2 || dec[0].healedBit !== -1 || dec[1].healedBit < 0) return false;
            if (dec[1].title !== 'Siamese Octave "Wall"' || dec[1].bpm !== 800 || dec[1].progSeed[0] !== -56) return false;
            return dec[0].genreCode29 === g0 && dec[1].genreCode29 === g1;
          }
        };
      }
    }, install_music_lattice);

    return dspFilterBrick && distortionCartridgeBrick && fxRackBrick && cymbalCartridgeBrick && musicLatticeBrick && gravityCartridgeBrick && genreCartridgeBrick && chordProgressionBrick && songProducerBrick && orbitalSongBrick && midiJiBrick && riffAlbumBrick && DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_lattice);
  }
  if (root.DQF) root.DQF.install_music_lattice = install_music_lattice;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_lattice: install_music_lattice };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
