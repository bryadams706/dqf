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
      0, 25, 50, 75, 100, 125, 150, 175,
      200, 224, 249, 273, 297, 321, 345, 369,
      392, 415, 438, 461, 483, 505, 527, 549,
      570, 591, 612, 632, 652, 672, 691, 710,
      724, 741, 759, 776, 792, 808, 824, 839,
      854, 868, 882, 895, 908, 920, 932, 943,
      954, 964, 973, 982, 990, 998, 1005, 1008,
      1013, 1017, 1020, 1022, 1023, 1024, 1024, 1024, 1024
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
      if (a === 2 && b === 1) return { isRest: false, utonal: false, num: 2, den: 1, centsTenths: 12000, label: "2 : 1" };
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

    // ---- 1. Brick Registration: dqf.music_lattice ----
    var musicLatticeBrick = DQF.defineBrick({
      id: "dqf.music_lattice",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper"],
      optional: ["dqf.kinematic_lexicon", "wire.radix5_48"],
      legacyAlias: "music",
      doc: {
        summary: "Micro-Orbit zero-float harmonic lattice, 14-step integer cents, S20 plucked waveguide & AMMANN_239 rhombic drum.",
        in: "[a, b] pitch coordinate or 7,801-stem Rosetta passage",
        out: "Otonal/Utonal ratio + centsTenths, 48 kHz int24 stereo PCM, and zero-letter ZLQ-12 motif packet"
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var l02Port = ports["dqf.l02_tape"];
        var prngOps = ports["dqf.prng_weyl"].ops;
        var s20Ops = ports["dqf.s20_damper"].ops;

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

        function stepWaveguideCycleL01(tblIn) {
          var nxt = new Int32Array(256);
          for (var m = 0; m < 256; m++) {
            var u0  = tblIn[m];
            var um1 = tblIn[(m + 255) & 255];
            var up1 = tblIn[(m + 1) & 255];
            var um2 = tblIn[(m + 254) & 255];
            var disp = Math.trunc((5858 * u0 + 2426 * um1 + 1005 * up1 + 711 * um2) / 10000);
            nxt[m] = Math.trunc((disp * 9920) / 10000);
          }
          return nxt;
        }

        function renderVoicesInt24(freqTenthsArr, durationMs, waveMode, gainBps, panBias) {
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durationMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nV = freqTenthsArr ? freqTenthsArr.length : 0;
          if (nV === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var phases = new Int32Array(nV);
          var inc = new Int32Array(nV);
          var wgTables = [];
          for (var v = 0; v < nV; v++) {
            inc[v] = Math.trunc((freqTenthsArr[v] * 16777216) / (SAMPLE_RATE * 10));
            if (waveMode === "s20") wgTables.push(createPluckedWaveguide256(v));
          }

          var atk = Math.max(32, Math.trunc((SAMPLE_RATE * 6) / 1000));
          var relStart = Math.trunc((nSamples * 76) / 100);
          var tailFade = Math.max(96, Math.trunc((SAMPLE_RATE * 18) / 1000));
          var firBuf = [0, 0, 0, 0, 0, 0, 0, 0];
          var firPtr = 0;
          var peak = 0;
          var panL = panBias < 0 ? 1024 : (panBias > 0 ? 780 : 960);
          var panR = panBias > 0 ? 1024 : (panBias < 0 ? 780 : 960);

          for (var i = 0; i < nSamples; i++) {
            var envQ10 = 1024;
            if (i < atk) {
              envQ10 = Math.trunc((i * 1024) / atk);
            } else if (waveMode === "s20") {
              if (nSamples - i < tailFade) {
                envQ10 = Math.trunc(((nSamples - i) * 1024) / tailFade);
              }
            } else if (waveMode === "fir8") {
              var remP = nSamples - i;
              var linP = Math.trunc((remP * 1024) / Math.max(1, nSamples - atk));
              envQ10 = Math.trunc((linP * linP) / 1024);
            } else if (i > relStart) {
              envQ10 = Math.trunc(((nSamples - i) * 1024) / Math.max(1, nSamples - relStart));
            }

            var sumQ10 = 0;
            for (var k = 0; k < nV; k++) {
              var ph24 = phases[k];
              var p14 = (ph24 >>> 10) & 16383;
              var sig = 0;

              if (waveMode === "s20") {
                var idxW = p14 >>> 6;
                var fracW = p14 & 63;
                var tbl = wgTables[k];
                var y0 = tbl[idxW];
                var y1 = tbl[(idxW + 1) & 255];
                sig = y0 + Math.trunc(((y1 - y0) * fracW) / 64);
              } else {
                var h1 = sin16384(p14);
                sig = h1;
                if (waveMode === "saw") {
                  var h2 = sin16384((p14 * 2) & 16383);
                  var h3 = sin16384((p14 * 3) & 16383);
                  var h4 = sin16384((p14 * 4) & 16383);
                  var h5 = sin16384((p14 * 5) & 16383);
                  sig = Math.trunc((h1 * 540 + h2 * 240 + h3 * 130 + h4 * 70 + h5 * 44) / 1024);
                } else if (waveMode === "fir8") {
                  var sawQ10 = ((p14 >>> 3) & 2047) - 1024;
                  var bright = Math.trunc((sawQ10 * envQ10) / 1024);
                  sig = Math.trunc((h1 * 560 + bright * 464) / 1024);
                } else if (waveMode === "perc_crest") {
                  sig = sin16384((p14 + Math.trunc((envQ10 * 900) / 1024)) & 16383);
                } else if (waveMode === "perc_ret") {
                  var tri = (((p14 >>> 2) & 2047) - 1024);
                  var h3p = sin16384((p14 * 3) & 16383);
                  sig = Math.trunc((tri * 500 + h3p * 524) / 1024);
                }
              }

              sumQ10 += sig;
              var nxtPh = ph24 + inc[k];
              if (waveMode === "s20" && nxtPh >= 16777216) {
                wgTables[k] = stepWaveguideCycleL01(wgTables[k]);
              }
              phases[k] = nxtPh & 16777215;
            }

            var avgQ10 = Math.trunc(sumQ10 / nV);
            if (waveMode === "s20" || waveMode === "fir8") {
              var f20 = Math.max(-20, Math.min(20, Math.trunc(avgQ10 / 44)));
              firBuf[firPtr & 7] = f20;
              firPtr++;
              var win = [
                firBuf[firPtr & 7],       firBuf[(firPtr + 1) & 7],
                firBuf[(firPtr + 2) & 7], firBuf[(firPtr + 3) & 7],
                firBuf[(firPtr + 4) & 7], firBuf[(firPtr + 5) & 7],
                firBuf[(firPtr + 6) & 7], firBuf[(firPtr + 7) & 7]
              ];
              var dc8 = s20Ops.dqf8TickDcZ2(win);
              var bodyQ10 = projectDc8PellQ10(dc8, 44);
              avgQ10 = waveMode === "s20"
                ? Math.trunc((avgQ10 * 640 + bodyQ10 * 384) / 1024)
                : bodyQ10;
            }

            var raw24 = Math.trunc((avgQ10 * envQ10 * 7600) / 1024);
            raw24 = Math.trunc((raw24 * gainBps) / 10000);
            if (raw24 > INT24_MAX) raw24 = INT24_MAX;
            if (raw24 < -INT24_MAX) raw24 = -INT24_MAX;

            var sL = Math.trunc((raw24 * panL) / 1024);
            var sR = Math.trunc((raw24 * panR) / 1024);
            pcmL[i] = sL;
            pcmR[i] = sR;
            var mag = Math.abs(raw24);
            if (mag > peak) peak = mag;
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
          else word = prngOps.AMMANN_239.slice(0, 32);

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
          gatePulseWeight: gatePulseWeight,
          projectDc8PellQ10: projectDc8PellQ10,
          encodeOrbit53: encodeOrbit53,
          createPluckedWaveguide256: createPluckedWaveguide256,
          stepWaveguideCycleL01: stepWaveguideCycleL01,
          renderVoicesInt24: renderVoicesInt24,
          buildRhombicClave: buildRhombicClave,
          synthClaveStepInt24: synthClaveStepInt24,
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
            var altWorst = s20Ops.dqf8TickDcZ2([20, -20, 20, -20, 20, -20, 20, -20]);
            if (Math.abs(projectDc8PellQ10(altWorst, 44)) >= 100) return false;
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

    // ---- 2. Brick Registration: dqf.chord_progression (Meso-Orbit: Single (A,B) Pair <-> Functional Chord Progression) ----
    var PROGRESSION_LIBRARY_8 = [
      { id: "aeolian_anthem",  seed: [-3, 10],  title: "Aeolian Anthem (vi → IV → V → i)",          style: "Anthem / Pop-Minor" },
      { id: "pell_classical",  seed: [17, 12],  title: "Pell Classical (#IV° → IV → V7 → I)",       style: "Classical / Pell" },
      { id: "soul_turnaround", seed: [-4, 9],   title: "Soul Turnaround (ii → bVII → IV → V → i)",  style: "Soul / Jazz-Modal" },
      { id: "modal_plagal",    seed: [-10, -3], title: "Modal Plagal Borrow (VI → bIII → iv → I)",  style: "Cinematic Major" },
      { id: "mixolydian_drive",seed: [9, -2],   title: "Mixolydian Drive (bVII → IV → V → i)",      style: "Rock / Celtic" },
      { id: "andalusian_epic", seed: [-12, 30], title: "Andalusian Sci-Fi (iii → bVI → IV → V → i)",style: "Sci-Fi / Flamenco" },
      { id: "septimal_blues",  seed: [4, 7],    title: "Septimal Blues (II7 → bVII7 → v → I)",      style: "7-Limit Barbershop" },
      { id: "counter_grand",   seed: [24, 17],  title: "Counter-Anchor (V/V → #IV° → IV → V7 → I)", style: "Extended Cadence" }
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
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.music_lattice"],
      legacyAlias: "progression",
      doc: {
        summary: "Meso-Orbit single-coordinate Z[sqrt(2)] L02 Major/Minor/Dom7 progression codec & parsimonious voice-leader.",
        in: "[A_c, B_c] progression coordinate in Z[sqrt(2)]",
        out: "L02 functional chord tape (4:5:6 Major, 10:12:15 Minor, 4:5:6:7 V7, I vs i) & [tonic, 2*tonic) voice-led PCM"
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var l02Port = ports["dqf.l02_tape"];
        var mOps = ports["dqf.music_lattice"].ops;

        function classifyChordIntervals(rootNum, rootDen, isMinor, isPreResolutionV) {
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

          var bassT = Math.trunc((tonicT * rNum) / (2 * rDen));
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

        function compileChordProgression(pairIn) {
          var a = Math.trunc(pairIn && pairIn[0] !== undefined ? pairIn[0] : -3);
          var b = Math.trunc(pairIn && pairIn[1] !== undefined ? pairIn[1] : 10);
          if (a === 0 && b === 0) { a = -3; b = 10; }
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
            // Clamp ultra-high microtonal numerators (>24) onto nearest canonical harmonic ratios
            if (rNum > 24 || rDen > 18) {
              var snapC = r.centsTenths;
              var best = mOps.CANONICAL_18[0];
              var bestDiff = 99999;
              for (var ci = 0; ci < mOps.CANONICAL_18.length - 1; ci++) {
                var cIt = mOps.CANONICAL_18[ci];
                var cCt = mOps.centsTenthsFromRatio(cIt.ratio[0], cIt.ratio[1]);
                var df = Math.abs(cCt - snapC);
                if (df < bestDiff) { bestDiff = df; best = cIt; }
              }
              rNum = best.ratio[0];
              rDen = best.ratio[1];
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
            var cls = classifyChordIntervals(rs.rootNum, rs.rootDen, rs.minor, nextIsTonic);
            var baseRoman = ROMAN_DEGREE_MAP[rs.key] || (rs.rootNum + ":" + rs.rootDen + (rs.minor ? "m" : ""));
            var roman = (cls.quality === "dom7" && baseRoman === "V") ? "V7" : baseRoman;
            chords.push({
              idx: c + 1,
              pair: rs.pair,
              op: rs.op,
              roman: roman,
              quality: cls.quality,
              rootNum: rs.rootNum,
              rootDen: rs.rootDen,
              minor: rs.minor,
              pulses: rs.pulses,
              intervals: cls.intervals,
              centsTenths: mOps.centsTenthsFromRatio(rs.rootNum, rs.rootDen),
              label: roman + " [" + rs.rootNum + ":" + rs.rootDen + (rs.minor ? "m" : (cls.quality === "dom7" ? "7" : (cls.quality === "dim" ? "°" : "M"))) + "]"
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

            // 2. Warm voice-led block chord pad
            var padSeg = mOps.renderVoicesInt24(vl.voiceTenths, durMs, "sine", 8000, 0);
            mixSeg(padSeg, startS, 42);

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

          var peak = 0;
          for (var m = 0; m < totalSamples; m++) {
            var al = Math.abs(mixL[m]), ar = Math.abs(mixR[m]);
            if (al > peak) peak = al;
            if (ar > peak) peak = ar;
          }
          var targetPeak = Math.trunc((INT24_MAX * gBps) / 10000);
          if (peak > 0) {
            for (var n = 0; n < totalSamples; n++) {
              mixL[n] = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((mixL[n] * targetPeak) / peak)));
              mixR[n] = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((mixR[n] * targetPeak) / peak)));
            }
            peak = targetPeak;
          }
          return { pcmL: mixL, pcmR: mixR, peak: peak, totalPulses: totalPulses, pulseMs: pulseMs };
        }

        var progOps = {
          PROGRESSION_LIBRARY_8: PROGRESSION_LIBRARY_8,
          getProgressionPresetById: getProgressionPresetById,
          compileChordProgression: compileChordProgression,
          decodeChordProgression: decodeChordProgression,
          buildVoiceLedChordTenths: buildVoiceLedChordTenths,
          voiceLeadSequence: voiceLeadSequence,
          renderChordProgressionInt24: renderChordProgressionInt24
        };

        return {
          encode: compileChordProgression,
          decode: decodeChordProgression,
          ops: progOps,
          verify: function () {
            var p1 = compileChordProgression([-3, 10]);
            var back1 = decodeChordProgression(p1);
            if (back1[0] !== -3 || back1[1] !== 10 || p1.chords.length < 3) return false;
            if (p1.chords[0].roman !== "vi" || p1.chords[1].roman !== "IV" || p1.chords[2].roman !== "V7") return false;
            var p2 = compileChordProgression([17, 12]);
            var back2 = decodeChordProgression(p2);
            if (back2[0] !== 17 || back2[1] !== 12 || p2.chords[p2.chords.length - 1].roman !== "I") return false;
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
      }
    ];

    function getSongMetaById(id) {
      for (var i = 0; i < SONG_LIBRARY_6.length; i++) {
        if (SONG_LIBRARY_6[i].id === id) return SONG_LIBRARY_6[i];
      }
      return SONG_LIBRARY_6[0];
    }

    var orbitalSongBrick = DQF.defineBrick({
      id: "dqf.orbital_song",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper", "dqf.music_lattice", "dqf.chord_progression"],
      legacyAlias: "orbitalSong",
      doc: {
        summary: "Macro-Orbit 4-section recursive song compiler (Verse -> Conj Chorus + Harp -> *(1,1) Bridge -> Home Coda).",
        in: "{ songIds, progSeed, durationSec, bridgeMode, useLrad } orbital song spec",
        out: "4-section chord-transposed motif plan, zero-letter ZLQ-12 score & 4-track 48 kHz stereo int24 mix"
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var prngOps = ports["dqf.prng_weyl"].ops;
        var mOps = ports["dqf.music_lattice"].ops;
        var progOps = ports["dqf.chord_progression"].ops;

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

        function compileOrbitalSongPlan(specIn) {
          var spec = specIn || {};
          var ids = (Array.isArray(spec.songIds) && spec.songIds.length > 0) ? spec.songIds : ["pell_aksak"];
          var durSec = Math.max(10, Math.min(90, Math.trunc(spec.durationSec || 30)));
          var bridgeMode = spec.bridgeMode || "l01_unity";
          var useLrad = spec.useLrad !== false;
          var customProgSeed = (Array.isArray(spec.progSeed) && spec.progSeed.length === 2) ? spec.progSeed : null;

          var songs = [];
          var sumBpm = 0;
          for (var i = 0; i < ids.length; i++) {
            var sm = getSongMetaById(ids[i]);
            songs.push(sm);
            sumBpm += sm.bpm;
          }
          var bpm = (spec.bpmOverride && spec.bpmOverride > 0)
            ? Math.trunc(spec.bpmOverride)
            : Math.trunc(sumBpm / songs.length);
          var pulseMs = Math.max(85, Math.trunc(30000 / bpm));
          var targetPulses = Math.max(24, Math.trunc((durSec * 1000) / pulseMs));
          var mvtBudgets = z2Ops.splitUnity4Tap(targetPulses);
          var mSum = mvtBudgets[0] + mvtBudgets[1] + mvtBudgets[2] + mvtBudgets[3];
          if (mSum !== targetPulses) mvtBudgets[0] += (targetPulses - mSum);

          var mvtNames = [
            "I. (2,-1)\\ Verse",
            "II. (-4,3)? Chorus",
            "III. (10,-7)? Bridge",
            "IV. (-7,5)% Coda"
          ];

          var phrases = [];
          var events = [];
          var sectionProgressions = [];
          var curPulse = 0;
          var mvtBoundaries = [];

          for (var mvt = 0; mvt < 4; mvt++) {
            var budget = Math.max(4, mvtBudgets[mvt]);
            var mvtStart = curPulse;
            var mvtEndTarget = mvtStart + budget;
            var localPhraseIdx = 0;

            var activeSongForMvt = songs[mvt % songs.length];
            var baseProg = customProgSeed || activeSongForMvt.progSeed || [-3, 10];
            var secProgSeed = transformSectionProgSeedZ2(baseProg, mvt, bridgeMode);
            var compiledProg = progOps.compileChordProgression(secProgSeed);
            // In Movement IV (Coda), focus on the final cadential turnaround (last 3 chords -> Tonic I/i)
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

            // Thematic Motif Repetition: pick 2 recurring motif seeds from the song so the melody is memorable!
            var primaryMotif = activeSongForMvt.seeds[0] || [7, 5];
            var answerMotif  = activeSongForMvt.seeds[1] || [5, 4];

            while (curPulse < mvtEndTarget) {
              var chordObj = mvtChords[localPhraseIdx % mvtChords.length];
              var nextChordObj = mvtChords[(localPhraseIdx + 1) % mvtChords.length];
              var baseMotif = ((localPhraseIdx & 1) === 0) ? primaryMotif : answerMotif;
              var seedPair = applyMovementAlgebraZ2(baseMotif, mvt, localPhraseIdx, bridgeMode);
              var syr = mOps.encodeOrbit53(seedPair[0], seedPair[1]);

              // Call-and-response phrasing: odd chords descend Phi_s, even chords answer Psi_d!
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
                if (curPulse >= mvtEndTarget && stI > 0 && mvt < 3) break;
                var stObj = orderedStates[stI];
                var pw = mOps.gatePulseWeight(stObj.op, useLrad);
                if (curPulse + pw > mvtEndTarget + 2 && mvt < 3) pw = Math.max(1, mvtEndTarget - curPulse);
                var isLastInPhrase = (stI === orderedStates.length - 1) || (curPulse + pw >= mvtEndTarget && mvt < 3);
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

          var homeProgFinal = progOps.compileChordProgression(customProgSeed || songs[songs.length - 1].progSeed || [-3, 10]);
          var finalTonicStage = homeProgFinal.chords[homeProgFinal.chords.length - 1];
          var lastTerm = songs[songs.length - 1].terminal || "T1";
          events.push({
            kind: "finale",
            mvt: 3,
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
            "[ _ (" + phrases.length + "," + totalPulsesActual + ") * (" + bpm + ",0) : (2,-1)\\ == (" + mvtBudgets[0] + "," + mvtBudgets[1] + ") & (-7,5)% == (" + mvtBudgets[2] + "," + mvtBudgets[3] + ") => # @ (" + homeSeed[0] + "," + homeSeed[1] + ") ]"
          ];
          var pChunk = [];
          for (var pi = 0; pi < phrases.length; pi++) {
            var ph = phrases[pi];
            var dSym = ph.dir.indexOf("↑") >= 0 ? "^" : ">";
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

          return {
            title: titleStr,
            songs: songs,
            bpm: bpm,
            pulseMs: pulseMs,
            targetPulses: targetPulses,
            totalPulses: totalPulsesActual,
            mvtBudgets: mvtBudgets,
            mvtBoundaries: mvtBoundaries,
            sectionProgressions: sectionProgressions,
            homeProgSummary: sectionProgressions[0] ? sectionProgressions[0].summary : "vi → IV → V → i",
            phrases: phrases,
            events: events,
            z12Packet: zLines.join("\n")
          };
        }

        function decodeSongPhraseSeeds(planOrZ12) {
          if (typeof planOrZ12 === "string") {
            var outZ = [];
            var rx = /([\^>])\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g;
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

        function renderSongPlanInt24(plan, opts) {
          var t0 = Date.now();
          var o = opts || {};
          var playLead = o.lead !== false;
          var playChords = o.chords !== false;
          var playBass = o.bass !== false;
          var playDrum = o.drum !== false;
          var tonicHz = Math.trunc(o.tonicHz || 264);
          var tonicT = tonicHz * 10;
          var wMode = o.waveMode || "s20";
          var gBps = Math.trunc(o.gainBps || 7800);

          var pulseSamples = Math.trunc((SAMPLE_RATE * plan.pulseMs) / 1000);
          var tailSamples = Math.trunc((SAMPLE_RATE * 950) / 1000);
          var totalSamples = plan.totalPulses * pulseSamples + tailSamples;
          var mixL = new Int32Array(totalSamples);
          var mixR = new Int32Array(totalSamples);
          var cache = Object.create(null);

          function getCachedVoice(freqs, durMs, mode, pan) {
            var key = freqs.join(",") + "|" + durMs + "|" + mode + "|" + pan;
            if (!cache[key]) {
              cache[key] = mOps.renderVoicesInt24(freqs, durMs, mode, 8500, pan);
            }
            return cache[key];
          }

          function mixSegment(seg, startSample, gainPct) {
            var maxK = Math.min(seg.pcmL.length, totalSamples - startSample);
            for (var k = 0; k < maxK; k++) {
              mixL[startSample + k] += Math.trunc((seg.pcmL[k] * gainPct) / 100);
              mixR[startSample + k] += Math.trunc((seg.pcmR[k] * gainPct) / 100);
            }
          }

          var prevPadVoices = null;
          for (var i = 0; i < plan.events.length; i++) {
            var ev = plan.events[i];
            var startS = ev.pulse * pulseSamples;
            if (startS >= totalSamples) continue;

            // Track 1: Voice-Led Just Intonation Chord Pad + Section-Aware Harp Arpeggio
            if (ev.kind === "chord_pad") {
              var chSt = ev.chordStage;
              if (!chSt) continue;
              var vlPad = progOps.buildVoiceLedChordTenths(chSt, tonicHz, prevPadVoices);
              prevPadVoices = vlPad.voiceTenths;
              var padDurMs = ev.durPulses * plan.pulseMs + 160;
              if (playChords) {
                var padGain = (ev.mvt === 1 || ev.mvt === 2) ? 38 : 30;
                var padSeg = getCachedVoice(vlPad.voiceTenths, padDurMs, "sine", 0);
                mixSegment(padSeg, startS, padGain);
                // Add shimmering harp arpeggio in Chorus (Mvt II) and Bridge (Mvt III)
                if (ev.mvt === 1 || ev.mvt === 2) {
                  for (var av = 0; av < vlPad.voiceTenths.length; av++) {
                    var arpOff = startS + av * pulseSamples;
                    if (arpOff < totalSamples && av < ev.durPulses) {
                      var arpTone = (ev.mvt === 2) ? vlPad.voiceTenths[av] * 2 : vlPad.voiceTenths[av];
                      var arpSeg = getCachedVoice([arpTone], plan.pulseMs * 2 + 90, "s20", (av & 1) === 0 ? -1 : 1);
                      mixSegment(arpSeg, arpOff, 32);
                    }
                  }
                }
              }
              if (playBass) {
                // Fundamental 1:2 sub-bass root on chord downbeat + walking fifth/approach pickup before next chord
                var rootDur = Math.max(2, Math.min(4, ev.durPulses)) * plan.pulseMs + 120;
                var bassSeg = getCachedVoice([vlPad.bassTenths, vlPad.bassTenths * 2], rootDur, "sine", 0);
                mixSegment(bassSeg, startS, 46);
                if (ev.durPulses >= 4 && ev.nextChordStage) {
                  var walkPulse = ev.pulse + ev.durPulses - 2;
                  var walkStart = walkPulse * pulseSamples;
                  if (walkStart < totalSamples) {
                    var fifthT = Math.trunc((vlPad.bassTenths * 3) / 2);
                    while (fifthT >= tonicT) fifthT = Math.trunc(fifthT / 2);
                    var walkSeg = getCachedVoice([fifthT, fifthT * 2], plan.pulseMs * 2 + 80, "sine", 0);
                    mixSegment(walkSeg, walkStart, 34);
                  }
                }
              }
              continue;
            }

            if (ev.kind === "finale") {
              var finStage = ev.chordStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
              var vlFin = progOps.buildVoiceLedChordTenths(finStage, tonicHz);
              var finVoices = [vlFin.bassTenths].concat(vlFin.voiceTenths, [tonicT * 2]);
              if (ev.terminal === "T0") finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 4) / 3), tonicT * 2];
              else if (ev.terminal === "T2") finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 17) / 12), Math.trunc((tonicT * 3) / 2)];
              else if (ev.terminal === "T3" && !finStage.minor) finVoices = [Math.trunc(tonicT / 2), tonicT, Math.trunc((tonicT * 6) / 5), Math.trunc((tonicT * 3) / 2)];
              var finSeg = getCachedVoice(finVoices, ev.durPulses * plan.pulseMs + 480, "s20", 0);
              mixSegment(finSeg, startS, 74);
              continue;
            }

            // Track 3: Chord-Transposed Melodic Motif Lead
            if (playLead) {
              var ch = ev.chordStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
              var vlLead = progOps.buildVoiceLedChordTenths(ch, tonicHz);
              if (ev.pair[0] === 0 && ev.pair[1] === 0) {
                // P7 resolves directly onto the active chord's voice-led triad!
                var p7Voices = playChords ? [vlLead.voiceTenths[0], vlLead.voiceTenths[vlLead.voiceTenths.length - 1]] : vlLead.voiceTenths;
                var p7Seg = getCachedVoice(p7Voices, ev.durPulses * plan.pulseMs + 190, wMode, 0);
                mixSegment(p7Seg, startS, 62);
              } else {
                var rInfo = mOps.pairToRatioInfo(ev.pair[0], ev.pair[1]);
                // Transpose motif interval onto active Chord Root (ch.rootNum : ch.rootDen)!
                var transNum = rInfo.num * ch.rootNum;
                var transDen = rInfo.den * ch.rootDen;
                var folded = mOps.foldOctaveRatio(transNum, transDen);
                var leadF = Math.trunc((tonicT * folded[0]) / folded[1]);
                // Place melody cleanly in the singing register above the chord pad
                if (ev.mvt === 2 || (ev.op >= 1 && ev.op <= 4 && leadF < Math.trunc((tonicT * 5) / 4))) {
                  leadF = leadF * 2;
                }
                while (leadF > tonicT * 3) leadF = Math.trunc(leadF / 2);
                var panDir = ev.op === 0 ? -1 : 1;
                var lSeg = getCachedVoice([leadF], ev.durPulses * plan.pulseMs + 95, wMode, panDir);
                mixSegment(lSeg, startS, ev.op === 0 ? 54 : 66);
              }
            }
          }

          // Track 4: Section-Dynamic AMMANN_239 Rhombic Groove
          if (playDrum) {
            var consecCrest = 0;
            var introQuietEnd = Math.min(8, Math.trunc(plan.mvtBudgets[0] / 4));
            for (var p = 0; p < plan.totalPulses - 4; p++) {
              var activePhrase = plan.phrases[0];
              for (var pi = 0; pi < plan.phrases.length; pi++) {
                if (p >= plan.phrases[pi].startPulse) activePhrase = plan.phrases[pi];
                else break;
              }
              var sMeta = activePhrase.songMeta || SONG_LIBRARY_6[0];
              var word = buildClaveWordForSong(sMeta.clavePreset);
              var wLen = word.length;
              var slot = p % wLen;
              var cHit = word[slot];
              if (cHit) consecCrest++; else consecCrest = 0;
              var rHit = ((wLen - 1 - slot) % sMeta.stride === 0) ? 1 : 0;
              var fHit = (consecCrest >= 3) ? 1 : 0;
              if (fHit) rHit = 1;

              // Opening 8 pulses of Verse A1: gentle Crest pulse only before full band drops in!
              var inIntro = (p < introQuietEnd);
              if (inIntro) rHit = 0;
              var drumScale = (activePhrase.mvt === 1 || activePhrase.mvt === 2) ? 100 : (inIntro ? 65 : 85);

              var pSample = p * pulseSamples;
              if (cHit && rHit) {
                var chNow = activePhrase.chordStage || { rootNum: 1, rootDen: 1 };
                var chRootT = Math.trunc((tonicT * chNow.rootNum) / chNow.rootDen);
                while (chRootT >= tonicT * 2) chRootT = Math.trunc(chRootT / 2);
                var bellF = [Math.trunc(chRootT / 2), Math.trunc((chRootT * 3) / 2), Math.trunc((chRootT * 7) / 4)];
                var bellSeg = getCachedVoice(bellF, 220, "s20", 0);
                mixSegment(bellSeg, pSample, Math.trunc((40 * drumScale) / 100));
              } else if (cHit) {
                var crSeg = getCachedVoice([Math.trunc(tonicT / 2), tonicT], 135, "perc_crest", -1);
                mixSegment(crSeg, pSample, Math.trunc((36 * drumScale) / 100));
              } else if (rHit) {
                var rtF = fHit ? [Math.trunc((tonicT * 15) / 8), Math.trunc((tonicT * 4) / 3)] : [Math.trunc((tonicT * 4) / 3)];
                var rtSeg = getCachedVoice(rtF, 135, "perc_ret", 1);
                mixSegment(rtSeg, pSample, Math.trunc(((fHit ? 40 : 32) * drumScale) / 100));
              }
            }
          }

          var peak = 0;
          for (var m = 0; m < totalSamples; m++) {
            var al = Math.abs(mixL[m]), ar = Math.abs(mixR[m]);
            if (al > peak) peak = al;
            if (ar > peak) peak = ar;
          }
          var targetPeak = Math.trunc((INT24_MAX * gBps) / 10000);
          if (peak > 0) {
            for (var n = 0; n < totalSamples; n++) {
              mixL[n] = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((mixL[n] * targetPeak) / peak)));
              mixR[n] = Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((mixR[n] * targetPeak) / peak)));
            }
            peak = targetPeak;
          }

          return {
            pcmL: mixL,
            pcmR: mixR,
            peak: peak,
            elapsedMs: Date.now() - t0,
            durationSec: Math.trunc((totalSamples + 24000) / SAMPLE_RATE)
          };
        }

        var songOps = {
          SONG_LIBRARY_6: SONG_LIBRARY_6,
          getSongMetaById: getSongMetaById,
          clampMusicalSeedZ2: clampMusicalSeedZ2,
          applyMovementAlgebraZ2: applyMovementAlgebraZ2,
          compileOrbitalSongPlan: compileOrbitalSongPlan,
          decodeSongPhraseSeeds: decodeSongPhraseSeeds,
          renderSongPlanInt24: renderSongPlanInt24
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
            return !hasAlpha && plan.events.length > plan.phrases.length;
          }
        };
      }
    }, install_music_lattice);

    // ---- 4. Brick Registration: dqf.midi_ji (Zero-Float 14-Bit Pitch-Bend Microtonal SMF Codec) ----
    var midiJiBrick = DQF.defineBrick({
      id: "dqf.midi_ji",
      requires: ["dqf.music_lattice", "dqf.chord_progression"],
      legacyAlias: "midiJi",
      doc: {
        summary: "Zero-float 14-bit Pitch-Bend Microtonal Just Intonation Standard MIDI File (.mid) SISO codec.",
        in: "{ bpm, ppq, notes: [{ startTick, durTicks, freqTenths, vel }] }",
        out: "Uint8Array Format-0 Standard MIDI File with 15 rotating MPE/JI channels & RPN +-2 semitone bend"
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var mOps = ports["dqf.music_lattice"].ops;
        var pOps = ports["dqf.chord_progression"].ops;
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

        function encodeMidiJi(specIn) {
          var spec = specIn || {};
          var bpm = Math.max(40, Math.min(300, Math.trunc(spec.bpm || 124)));
          var ppq = Math.max(48, Math.trunc(spec.ppq || 240));
          var usPerBeat = Math.trunc((60000000 + Math.trunc(bpm / 2)) / bpm);
          var rawNotes = Array.isArray(spec.notes) ? spec.notes : [];

          var evs = [];
          for (var ci = 0; ci < JI_CHANNELS.length; ci++) {
            var ch0 = JI_CHANNELS[ci];
            evs.push({ tick: 0, prio: 0, bytes: [176 | ch0, 101, 0, 176 | ch0, 100, 0, 176 | ch0, 6, 2, 176 | ch0, 38, 0] });
          }

          var laneFreeAt = new Int32Array(JI_CHANNELS.length);
          var rr = 0;
          var sortedNotes = rawNotes.slice().sort(function (a, b) {
            return (a.startTick || 0) - (b.startTick || 0);
          });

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

          evs.sort(function (a, b) {
            if (a.tick !== b.tick) return a.tick - b.tick;
            return a.prio - b.prio;
          });

          var trk = [];
          trk.push(0, 255, 81, 3, (usPerBeat >>> 16) & 255, (usPerBeat >>> 8) & 255, usPerBeat & 255);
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

        function decodeMidiJi(u8In) {
          var u8 = u8In instanceof Uint8Array ? u8In : new Uint8Array(u8In);
          if (u8.length < 22 || u8[0] !== 77 || u8[1] !== 84 || u8[2] !== 104 || u8[3] !== 100) {
            throw new Error("dqf.midi_ji: Invalid MThd header.");
          }
          var ppq = (u8[12] << 8) | u8[13];
          var tLen = ((u8[18] << 24) | (u8[19] << 16) | (u8[20] << 8) | u8[21]) >>> 0;
          var pos = 22;
          var endPos = Math.min(u8.length, 22 + tLen);
          var curTick = 0;
          var bpm = 124;
          var chBend = new Int32Array(16);
          for (var c = 0; c < 16; c++) chBend[c] = 8192;
          var active = Object.create(null);
          var notes = [];

          while (pos < endPos) {
            var vRes = readVlq(u8, pos);
            curTick += vRes[0];
            pos = vRes[1];
            if (pos >= endPos) break;
            var status = u8[pos++];
            if (status === 255) {
              var metaType = u8[pos++];
              var mLenRes = readVlq(u8, pos);
              var mLen = mLenRes[0];
              pos = mLenRes[1];
              if (metaType === 81 && mLen === 3) {
                var us = (u8[pos] << 16) | (u8[pos + 1] << 8) | u8[pos + 2];
                if (us > 0) bpm = Math.trunc((60000000 + Math.trunc(us / 2)) / us);
              }
              pos += mLen;
              continue;
            }
            var hi = status & 240;
            var chId = status & 15;
            if (hi === 224) {
              var lsb = u8[pos++], msb = u8[pos++];
              chBend[chId] = ((msb & 127) << 7) | (lsb & 127);
            } else if (hi === 144 || hi === 128) {
              var noteNum = u8[pos++], vel = u8[pos++];
              var key = chId + ":" + noteNum;
              if (hi === 144 && vel > 0) {
                active[key] = { startTick: curTick, midiNote: noteNum, vel: vel, channel: chId, bend14: chBend[chId] };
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
                  isDrum: stObj.channel === 9,
                  freqTenths: stObj.channel === 9 ? 0 : midiBendToFreqTenths(stObj.midiNote, stObj.bend14)
                });
              }
            } else if (hi === 176) {
              pos += 2;
            } else if (hi === 192 || hi === 208) {
              pos += 1;
            } else {
              pos += 2;
            }
          }
          notes.sort(function (a, b) {
            if (a.startTick !== b.startTick) return a.startTick - b.startTick;
            return a.midiNote - b.midiNote;
          });
          return { bpm: bpm, ppq: ppq, notes: notes };
        }

        function midiSpecFromSongPlan(plan, tonicHz, opts) {
          var o = opts || {};
          var tonicT = Math.trunc(tonicHz || 264) * 10;
          var ppq = 240;
          var pulseTicks = 120;
          var notes = [];
          var prevPadV = null;
          for (var i = 0; i < plan.events.length; i++) {
            var ev = plan.events[i];
            var stT = ev.pulse * pulseTicks;
            var durT = Math.max(60, ev.durPulses * pulseTicks);
            if (ev.kind === "chord_pad" && ev.chordStage) {
              var vl = pOps.buildVoiceLedChordTenths(ev.chordStage, tonicHz, prevPadV);
              prevPadV = vl.voiceTenths;
              if (o.chords !== false) {
                for (var v = 0; v < vl.voiceTenths.length; v++) {
                  notes.push({ startTick: stT, durTicks: durT, freqTenths: vl.voiceTenths[v], vel: 68 });
                }
              }
              if (o.bass !== false) {
                notes.push({ startTick: stT, durTicks: durT, freqTenths: vl.bassTenths, vel: 88 });
              }
            } else if (ev.kind === "lead" && o.lead !== false) {
              var ch = ev.chordStage || { rootNum: 1, rootDen: 1 };
              if (ev.pair[0] !== 0 || ev.pair[1] !== 0) {
                var rInfo = mOps.pairToRatioInfo(ev.pair[0], ev.pair[1]);
                var folded = mOps.foldOctaveRatio(rInfo.num * ch.rootNum, rInfo.den * ch.rootDen);
                var leadF = Math.trunc((tonicT * folded[0]) / folded[1]);
                if (ev.mvt === 2 || (ev.op >= 1 && ev.op <= 4 && leadF < Math.trunc((tonicT * 5) / 4))) leadF *= 2;
                while (leadF > tonicT * 3) leadF = Math.trunc(leadF / 2);
                notes.push({ startTick: stT, durTicks: durT, freqTenths: leadF, vel: 98 });
              }
            } else if (ev.kind === "finale") {
              notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: tonicT, vel: 96 });
              notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: Math.trunc((tonicT * 3) / 2), vel: 90 });
              notes.push({ startTick: stT, durTicks: durT + 240, freqTenths: tonicT * 2, vel: 96 });
            }
          }
          return { bpm: plan.bpm, ppq: ppq, notes: notes };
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
            return true;
          }
        };
      }
    }, install_music_lattice);

    return musicLatticeBrick && chordProgressionBrick && orbitalSongBrick && midiJiBrick && DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_lattice);
  }
  if (root.DQF) root.DQF.install_music_lattice = install_music_lattice;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_lattice: install_music_lattice };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
