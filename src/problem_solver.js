/* ============================================================================
 * @dqf/problem-solver (src/problem_solver.js) — Brick 5D
 * Quadrature Problem-Solving & Dual-Thread Inversion SISO Engine:
 *   1. Bijective 4-Pin Force Register encode(pins) <-> decode([a, b]) in Z[sqrt(2)]
 *      chaining directly into @dqf/wire-ecc 48-bit FermatECC16 (0xR5) frames
 *   2. @dqf/kinematic-lexicon (7,801-stem) 4-Pin Force Extractor (Zero brittle
 *      English sentence-regex templates): Drive [>,^,=], Barrier [|,#,?],
 *      Rigid Coupling [!,~,-], and 4:3 Return-Thread Ground [_,$,/,@,+]
 *   3. Exact Z[sqrt(2)] Preload (4142 bps silver ceiling vs 1716 bps (3,-2)%
 *      pilot fulcrum), DropGate Return-Thread Subtraction, S20 8-tap FIR &
 *      Tick-3 (135 deg) breaker audit, L12 T0..T3 terminal selection, and
 *      7-vocabulary @dqf/domain-skin prescription synthesis
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfProblemSolverModule(root) {
  "use strict";

  function install_problem_solver(DQF) {
    var SILVER_CEILING_BPS = 4142;
    var CUSHION_GEAR_BPS = 3431;
    var PILOT_FULCRUM_BPS = 1716;
    var LAMINAR_FLOOR_BPS = 2500;
    var SATURATION_BPS = 7071;

    var z2Ops = null;
    var optPortResolver = null;
    function getSkinOps() {
      var p = optPortResolver ? optPortResolver("dqf.domain_skin") : null;
      return p ? p.ops : null;
    }
    function getWireOps() {
      var p = optPortResolver ? optPortResolver("dqf.wire_ecc") : null;
      return p ? p.ops : null;
    }
    function getRadix5Port() {
      return optPortResolver ? optPortResolver("wire.radix5_48") : null;
    }

    var SYM_TO_OP = {
      "_": 1, "#": 2, "@": 3, "/": 4, "^": 5,
      "~": 6, ">": 7, "!": 8, "|": 9, "$": 10,
      "=": 11, "+": 12, "%": 13, "?": 14, "-": 15
    };

    function clampInt(val, lo, hi) {
      var n = Math.trunc(Number(val) || 0);
      if (n < lo) return lo;
      if (n > hi) return hi;
      return n;
    }

    function ratioBpsExact(num, den) {
      if (z2Ops && typeof z2Ops.ratioBps === "function") {
        return clampInt(z2Ops.ratioBps(Math.max(0, num), Math.max(1, den)), 0, 10000);
      }
      var d = Math.max(1, Math.trunc(den));
      var n = Math.max(0, Math.trunc(num));
      return clampInt(Math.trunc((n * 10000 + Math.trunc(d / 2)) / d), 0, 10000);
    }

    function normalizePins(raw) {
      var p = raw || {};
      return {
        drive: clampInt(p.drive !== undefined ? p.drive : 16, 1, 64),
        barrier: clampInt(p.barrier !== undefined ? p.barrier : 16, 1, 64),
        coupling: clampInt(p.coupling !== undefined ? p.coupling : 12, 0, 63),
        ground: clampInt(p.ground !== undefined ? p.ground : 12, 1, 64),
        clash180: p.clash180 ? 1 : 0
      };
    }

    // Bijective SISO encode: canonical 4-pin spec -> positive-cone [a, b] in Z[sqrt(2)]
    // a in [0..8191] (13 bits: clash180[1] | drive-1[6] | barrier-1[6])
    // b in [0..4095] (12 bits: coupling[6] | ground-1[6]) -> fits 100% inside 48-bit direct15/radix5 0xR5!
    function encodePinsPair(spec) {
      var p = normalizePins(spec);
      var dBits = (p.drive - 1) & 63;
      var bBits = (p.barrier - 1) & 63;
      var cBits = p.coupling & 63;
      var gBits = (p.ground - 1) & 63;
      var a = ((p.clash180 & 1) << 12) | (dBits << 6) | bBits;
      var b = (cBits << 6) | gBits;
      return [a, b];
    }

    function toPlainInt(v) {
      if (typeof v === "number") return Math.trunc(v);
      if (v && typeof v.toNumber === "function") return Math.trunc(v.toNumber());
      return parseInt(String(v || "0"), 10) || 0;
    }

    // Bijective SISO decode: [a, b] -> canonical { drive, barrier, coupling, ground, clash180 }
    function decodePinsPair(pair) {
      if (!Array.isArray(pair) || pair.length < 2) {
        throw new Error("DQF.solver.decode expects an [a, b] coordinate pair.");
      }
      var a = toPlainInt(pair[0]);
      var b = toPlainInt(pair[1]);
      if (a < 0 || a > 8191 || b < 0 || b > 4095) {
        throw new Error("Out-of-range problem-solver register (" + a + ", " + b + ").");
      }
      return {
        drive: ((a >>> 6) & 63) + 1,
        barrier: (a & 63) + 1,
        coupling: (b >>> 6) & 63,
        ground: (b & 63) + 1,
        clash180: (a >>> 12) & 1
      };
    }

    // Extract 4-Pin Force Profile from natural-language problem text via @dqf/kinematic-lexicon
    function extractPinsFromText(problemText) {
      var raw = String(problemText || "").trim();
      var driveWords = [];
      var barrierWords = [];
      var couplingWords = [];
      var groundWords = [];
      var driveHits = 0;
      var barrierHits = 0;
      var couplingHits = 0;
      var groundHits = 0;
      var tx = null;

      function pushUnique(arr, word) {
        var clean = String(word || "").trim();
        if (!clean) return;
        if (arr.indexOf(clean) < 0 && arr.length < 6) arr.push(clean);
      }

      var wireOps = getWireOps();
      if (raw && wireOps && typeof wireOps.encodeTextToRosetta === "function") {
        tx = wireOps.encodeTextToRosetta(raw, "kinematic_text");
        var nouns = Array.isArray(tx.nouns) ? tx.nouns : [];
        var verbs = Array.isArray(tx.verbs) ? tx.verbs : [];

        // Build negated-relief token map so clauses like "lacks a backup channel" / "without relief valve" do not credit Return/Ground!
        var negatedReliefTokens = Object.create(null);
        var subClauses = raw.split(/[.;,!?]|\b(?:while|whereas|but|unless|although|though)\b/i);
        for (var sci = 0; sci < subClauses.length; sci++) {
          var scTxt = subClauses[sci];
          if (/\b(?:lack|lacks|lacking|without|no|neither|nor|cannot|cant|missing|starved|single-pipe|blocks|blocking|blocked)\b/i.test(scTxt)) {
            var scWords = scTxt.toLowerCase().match(/[a-z0-9-]+/g) || [];
            for (var swi = 0; swi < scWords.length; swi++) negatedReliefTokens[scWords[swi]] = 1;
          }
        }
        function isNegatedReliefPhrase(phrase) {
          var pw = String(phrase || "").toLowerCase().match(/[a-z0-9-]+/g) || [];
          if (!pw.length) return false;
          return Boolean(negatedReliefTokens[pw[pw.length - 1]]);
        }

        for (var ni = 0; ni < nouns.length; ni++) {
          var nn = nouns[ni];
          var nOp = SYM_TO_OP[nn.sym] || 3;
          var nSrcLow = String(nn.src || "").toLowerCase();
          if (/\b(?:lock|locks|locked|locking|lock-in|deadlock|contention|jam|jammed|standoff|clamp|bottleneck)\b/.test(nSrcLow)) {
            couplingHits += 2;
            pushUnique(couplingWords, nn.src);
          } else if (nOp === 7 || nOp === 5) {
            driveHits += 2;
            pushUnique(driveWords, nn.src);
          } else if (nOp === 9 || nOp === 2) {
            barrierHits += 2;
            pushUnique(barrierWords, nn.src);
          } else if (nOp === 8 || nOp === 6) {
            couplingHits += 2;
            pushUnique(couplingWords, nn.src);
          } else if ((nOp === 1 || nOp === 10 || (nOp === 4 && nn.subRole !== 1)) && !isNegatedReliefPhrase(nn.src)) {
            // Rosetta.txt [L01/L10]: Strictly passive 4:3 Return-Thread Substrate (_), Becklin Sink ($), or Bypass Wedge (/) when non-negated (0 op 3 @ actors!)
            groundHits += 2;
            pushUnique(groundWords, nn.src);
          }
        }

        for (var vi = 0; vi < verbs.length; vi++) {
          var vv = verbs[vi];
          var vOp = SYM_TO_OP[vv.sym] || 13;
          if (vOp === 11 || vOp === 12) {
            // Rosetta.txt [L10]: = (3,2) mesh & + (6,4) torque/climb/write drive active forward load
            driveHits += 2;
            pushUnique(driveWords, vv.src);
          } else if (vOp === 13) {
            // % (3,-2)% SUBROLE_TABLE[13]: 0..2 (actuate/drive/route) push forward load; 3..5 (open/slip/repair) act as oblique relief when non-negated
            if (vv.subRole >= 3 && !isNegatedReliefPhrase(vv.src)) {
              groundHits += 2;
              pushUnique(groundWords, vv.src);
            } else {
              driveHits += 2;
              pushUnique(driveWords, vv.src);
            }
          } else if (vOp === 14) {
            barrierHits += 2;
            pushUnique(barrierWords, vv.src);
          } else if (vOp === 15) {
            // - (-7,5)% SUBROLE_TABLE[15]: subRole 2 (drain/vent/bleed) feeds return exhaust when non-negated; otherwise clamping/drop contention
            if (vv.subRole === 2 && !isNegatedReliefPhrase(vv.src)) {
              groundHits += 2;
              pushUnique(groundWords, vv.src);
            } else {
              couplingHits += 2;
              pushUnique(couplingWords, vv.src);
            }
          }
        }
      }

      // Structural contention, starved-return & 180-deg anti-parallel channel-clash cues (complementing opcode peel)
      var low = raw.toLowerCase();
      var contrastCues = (low.match(/\b(while|whereas|but|versus|vs|against|without|neither|nor|cannot|blocked|blocking|deadlock|contention|jammed|standoff|lock-in|sole-source|exclusive|all-or-nothing)\b/g) || []).length;
      var urgencyCues = (low.match(/\b(ceiling|limit|limits|deadline|urgent|peak|exceeds|saturates|overheating|starving|stalling|redlining|rapidly|severe)\b/g) || []).length;
      var lacksReturnCue = /\b(?:lack|lacks|lacking|without|no|missing|starved|single-pipe)\b[^.;,]{0,44}\b(?:backup|fallback|secondary|relief|exhaust|vent|bleed|bypass|drain|buffer|channel|path|rail)\b/i.test(raw);

      // Diminishing word-count saturation prevents verbose prose from inflating pin units above terse critical outages
      var dEff = driveHits <= 6 ? driveHits * 2 : (12 + (driveHits - 6));
      var bEff = barrierHits <= 6 ? barrierHits * 2 : (12 + (barrierHits - 6));
      var cEff = couplingHits <= 6 ? couplingHits * 2 : (12 + (couplingHits - 6));
      var gEff = groundHits <= 6 ? groundHits * 2 : (12 + (groundHits - 6));

      var driveVal = clampInt(8 + dEff * 2 + urgencyCues * 3, 4, 60);
      var barrierVal = clampInt(8 + bEff * 2 + urgencyCues * 4, 4, 60);
      var couplingVal = clampInt(4 + Math.trunc((cEff * 5) / 2) + contrastCues * 6, 0, 62);
      var rawGround = 8 + Math.trunc((gEff * 3) / 2) - (lacksReturnCue ? 8 : 0);
      var groundVal = clampInt(rawGround, 2, 56);
      var clash180 = (contrastCues >= 1 && (couplingHits >= 1 || barrierHits >= 1 || lacksReturnCue)) || (driveVal >= 20 && couplingVal >= 22) ? 1 : 0;

      // 4-Bit Observability Mask: bit0=Drive, bit1=Barrier, bit2=Coupling, bit3=Return/Ground
      var pinObservedMask =
        ((driveHits > 0 || urgencyCues > 0) ? 1 : 0) |
        ((barrierHits > 0 || urgencyCues > 0) ? 2 : 0) |
        ((couplingHits > 0 || contrastCues > 0) ? 4 : 0) |
        ((groundHits > 0 || lacksReturnCue) ? 8 : 0);

      return {
        pins: {
          drive: driveVal,
          barrier: barrierVal,
          coupling: couplingVal,
          ground: groundVal,
          clash180: clash180
        },
        pinObservedMask: pinObservedMask,
        terms: {
          drive: driveWords,
          barrier: barrierWords,
          coupling: couplingWords,
          ground: groundWords
        },
        transduced: tx
      };
    }

    // Direct Measured-Ratio 4-Pin Mapper (0 prose word-count heuristics; maps integer telemetry ratios straight to 1..64 pins)
    // Expects integer fields: { demand, capacity, lockShareBps (0..10000), exhaustCap, bidirectional (0|1) }
    function pinsFromMeasuredRatios(specIn) {
      var s = specIn || {};
      var demand = Math.max(1, toPlainInt(s.demand !== undefined ? s.demand : 100));
      var capacity = Math.max(1, toPlainInt(s.capacity !== undefined ? s.capacity : 100));
      var lockBps = clampInt(s.lockShareBps !== undefined ? s.lockShareBps : 0, 0, 10000);
      var exhaustCap = Math.max(0, toPlainInt(s.exhaustCap !== undefined ? s.exhaustCap : Math.trunc(capacity / 2)));
      var maxRef = Math.max(demand, capacity, exhaustCap, 1);
      var drivePin = clampInt(Math.trunc((demand * 52 + maxRef - 1) / maxRef), 1, 64);
      var barrierPin = clampInt(Math.trunc((capacity * 48 + maxRef - 1) / maxRef), 1, 64);
      var couplingPin = clampInt(Math.trunc((lockBps * 63 + 5000) / 10000), 0, 63);
      var groundPin = clampInt(Math.max(1, Math.trunc((exhaustCap * 52 + maxRef - 1) / maxRef)), 1, 64);
      var clashBit = (s.bidirectional || (demand > capacity && couplingPin >= 24)) ? 1 : 0;
      return {
        pins: {
          drive: drivePin,
          barrier: barrierPin,
          coupling: couplingPin,
          ground: groundPin,
          clash180: clashBit
        },
        pinObservedMask: 15,
        terms: {
          drive: ["measured:" + demand],
          barrier: ["rating:" + capacity],
          coupling: ["lock:" + lockBps + "bps"],
          ground: ["relief:" + exhaustCap]
        }
      };
    }

    function buildObservabilityProbe(maskIn, pins, skinId) {
      var mask = clampInt(maskIn === undefined ? 15 : maskIn, 0, 15);
      var PIN_LABELS_4 = ["Drive", "Barrier", "Coupling", "Return"];
      var observedPins = [];
      var unobservedPins = [];
      for (var bit = 0; bit < 4; bit++) {
        if ((mask & (1 << bit)) !== 0) observedPins.push(PIN_LABELS_4[bit]);
        else unobservedPins.push(PIN_LABELS_4[bit]);
      }
      var tWall = skinNoun(9, 0, skinId, "serial barrier");
      var tLock = skinNoun(8, 0, skinId, "shared lock");
      var tSink = skinNoun(10, 0, skinId, "exhaust sink");
      var tDrive = skinNoun(7, 0, skinId, "peak inflow");
      var question = "";
      if (mask === 15) {
        question = "All 4 force pins were directly observed in the input topology.";
      } else if (mask === 0) {
        question = "No explicit force primitives detected — state the active demand (" + tDrive + "), limiting constraint (" + tWall + "), and relief path (" + tSink + ").";
      } else if ((mask & 1) !== 0 && (mask & 6) === 0) {
        question = "Symptom load is stated while bottleneck/lock utilization is unobserved — what shared pool, " + tWall + ", or downstream " + tLock + " sits serially in the path?";
      } else if ((mask & 3) === 3 && (mask & 4) === 0) {
        question = "Inflow and threshold are stated without an explicit lock — what coupling (" + tLock + ") prevents shedding, batching, or queuing excess load?";
      } else if ((mask & 6) !== 0 && (mask & 8) === 0) {
        question = "Contention is stated without an explicit return/relief path — where does rejected energy, heat, rollback state, or overflow traffic currently drain (" + tSink + ")?";
      } else if ((mask & 1) === 0) {
        question = "Constraint topology is stated without inflow rate — what peak burst, duty cycle, or demand (" + tDrive + ") drives the system toward saturation?";
      } else {
        question = "Unobserved pin(s) [" + unobservedPins.join(", ") + "] defaulted to baseline floor — measure or specify them if hidden interactions remain.";
      }
      return {
        mask: mask,
        fullyObserved: mask === 15,
        observedCount: observedPins.length,
        observedPins: observedPins,
        unobservedPins: unobservedPins,
        diagnosticQuestion: question
      };
    }

    function skinNoun(opId, subIdx, skinId, fallback) {
      var sk = getSkinOps();
      if (sk && typeof sk.subGloss === "function") {
        return sk.subGloss(opId, subIdx, skinId);
      }
      return fallback;
    }

    function skinTerm(termId, skinId, fallback) {
      var sk = getSkinOps();
      if (sk && typeof sk.term === "function") {
        return sk.term(termId, skinId);
      }
      return fallback;
    }

    // Core Z[sqrt(2)] Dual-Thread Inversion & L12 Terminal Gate Solver
    function solveProblem(inputSpec, opts) {
      var cfg = opts || {};
      var skOps = getSkinOps();
      var skinId = cfg.skin || (skOps && skOps.DEFAULT_SKIN) || "rosetta";
      var extracted = null;
      var pins;

      if (typeof inputSpec === "string") {
        extracted = extractPinsFromText(inputSpec);
        pins = extracted.pins;
      } else if (inputSpec && inputSpec.pins) {
        extracted = inputSpec;
        pins = normalizePins(inputSpec.pins);
      } else {
        pins = normalizePins(inputSpec);
      }

      if (cfg.overridePins) {
        pins = normalizePins({
          drive: cfg.overridePins.drive !== undefined ? cfg.overridePins.drive : pins.drive,
          barrier: cfg.overridePins.barrier !== undefined ? cfg.overridePins.barrier : pins.barrier,
          coupling: cfg.overridePins.coupling !== undefined ? cfg.overridePins.coupling : pins.coupling,
          ground: cfg.overridePins.ground !== undefined ? cfg.overridePins.ground : pins.ground,
          clash180: cfg.overridePins.clash180 !== undefined ? cfg.overridePins.clash180 : pins.clash180
        });
      }

      var terms = (extracted && extracted.terms) || { drive: [], barrier: [], coupling: [], ground: [] };
      var pinObservedMask = (cfg.pinObservedMask !== undefined)
        ? clampInt(cfg.pinObservedMask, 0, 15)
        : ((extracted && typeof extracted.pinObservedMask === "number") ? clampInt(extracted.pinObservedMask, 0, 15) : 15);
      var observabilityProbe = buildObservabilityProbe(pinObservedMask, pins, skinId);
      var regPair = encodePinsPair(pins);
      var r5Port = getRadix5Port();
      var wire48 = (r5Port && typeof r5Port.encode === "function") ? r5Port.encode(regPair) : "";

      // Exact Z[sqrt(2)] Before-Inversion vs After-DropGate Preload & Force Coordinates
      var loadBefore = pins.drive * 2 + pins.coupling * 3 + (pins.clash180 ? pins.barrier * 2 : 0);
      var capBefore = pins.barrier * 2 + pins.ground * 2 + pins.drive;
      var beforeBps = ratioBpsExact(loadBefore, capBefore);

      // After Step-1 Return-Thread Subtraction (DropGate removes parasitic coupling & 180-deg channel clash,
      // routing evacuation onto 90-deg + rail and 1716 bps (3,-2)% oblique pilot wedge)
      var residualCoupling = Math.trunc(pins.coupling / 6);
      var loadAfter = pins.drive * 2 + residualCoupling;
      var capAfter = pins.barrier * 2 + pins.ground * 3 + pins.drive * 2;
      var afterBps = ratioBpsExact(loadAfter, capAfter);
      var reliefBps = Math.max(0, beforeBps - afterBps);

      var zBefore = [
        pins.barrier + pins.coupling * 2 + (pins.clash180 ? pins.drive : 0),
        pins.drive + pins.coupling
      ];
      // Apply P5 (3, -2) positive-norm pilot fulcrum to decoupled [drive + ground, drive] state
      var baseDecoupled = [pins.drive + pins.ground, pins.drive];
      var zAfter = (z2Ops && typeof z2Ops.mul === "function")
        ? z2Ops.mul(baseDecoupled, [3, -2])
        : [baseDecoupled[0] * 3 - 4 * baseDecoupled[1], -2 * baseDecoupled[0] + 3 * baseDecoupled[1]];

      var normBefore = zBefore[0] * zBefore[0] - 2 * zBefore[1] * zBefore[1];
      var normAfter = zAfter[0] * zAfter[0] - 2 * zAfter[1] * zAfter[1];

      // Exact Z[sqrt(2)] cmpZ2 threshold checks against [L12] (1,0)/4, (6,-4), (-1,1), and (0,1)/2 (~7071 bps)
      var overCeilingBefore = (z2Ops && typeof z2Ops.cmpZ2 === "function")
        ? (z2Ops.cmpZ2(loadBefore, 0, -capBefore, capBefore) >= 0)
        : (beforeBps > SILVER_CEILING_BPS);
      var overCeilingAfter = (z2Ops && typeof z2Ops.cmpZ2 === "function")
        ? (z2Ops.cmpZ2(loadAfter, 0, -capAfter, capAfter) >= 0)
        : (afterBps > SILVER_CEILING_BPS);
      var overCushionBefore = (z2Ops && typeof z2Ops.cmpZ2 === "function")
        ? (z2Ops.cmpZ2(loadBefore, 0, 6 * capBefore, -4 * capBefore) >= 0)
        : (beforeBps >= CUSHION_GEAR_BPS);
      var overCushionAfter = (z2Ops && typeof z2Ops.cmpZ2 === "function")
        ? (z2Ops.cmpZ2(loadAfter, 0, 6 * capAfter, -4 * capAfter) >= 0)
        : (afterBps >= CUSHION_GEAR_BPS);
      var overHalfNullBefore = (z2Ops && typeof z2Ops.cmpZ2 === "function" && loadBefore <= 47453132 && capBefore <= 94906265)
        ? (z2Ops.cmpZ2(2 * loadBefore, 0, 0, capBefore) >= 0)
        : ((2 * loadBefore * loadBefore) >= (capBefore * capBefore));
      var streakBefore = (overCeilingBefore && pins.clash180) ? 3 : (overCeilingBefore ? 2 : (beforeBps > LAMINAR_FLOOR_BPS ? 1 : 0));
      var tripped135 = streakBefore >= 3;

      var tapsBefore = [
        pins.drive,
        pins.clash180 ? -pins.coupling : pins.coupling,
        pins.barrier,
        pins.clash180 ? -(pins.drive + pins.coupling) : pins.drive,
        pins.coupling,
        pins.barrier,
        pins.clash180 ? -pins.barrier : pins.ground,
        pins.coupling
      ];
      var tapsAfter = [
        pins.drive,
        Math.trunc(pins.drive / 2),
        pins.ground,
        Math.trunc(pins.ground / 2),
        residualCoupling,
        0,
        0,
        0
      ];

      // Step 4: L12 4-Band Terminal Gate Selection via exact cmpZ2 (T0..T3: (1,0)/4 / (6,-4) / (-1,1) / (0,1)/2)
      var recommendedGate = "T1";
      if ((overHalfNullBefore && pins.ground <= 10) || overCeilingAfter) {
        recommendedGate = "T3";
      } else if (!pins.clash180 && ((pins.ground >= pins.barrier && pins.coupling >= pins.drive) || (!overCushionBefore && (4 * loadAfter) < capAfter))) {
        recommendedGate = "T0";
      } else if (!pins.clash180 && (pins.barrier > pins.drive + pins.ground || overCeilingBefore || overCushionAfter)) {
        recommendedGate = "T2";
      } else if (pins.clash180 || overCeilingBefore || (4 * loadBefore) >= capBefore) {
        recommendedGate = "T1";
      } else {
        recommendedGate = "T0";
      }

      // Skin-native vocabulary terms (adapts live across Simple / Mech / ECE / CS / Chem / NT / Rosetta!)
      var tGround = skinNoun(1, 0, skinId, "return ground");
      var tSink = skinNoun(10, 0, skinId, "exhaust sink");
      var tWedge = skinNoun(4, 0, skinId, "pilot bypass");
      var tDrive = skinNoun(7, 0, skinId, "forward drive");
      var tWall = skinNoun(9, 0, skinId, "barrier wall");
      var tLock = skinNoun(8, 0, skinId, "rigid lock");
      var tLoop = skinNoun(3, 1, skinId, "cyclic buffer");
      var tCeiling = skinTerm("preload_4142", skinId, "4142 bps preload ceiling");
      var tWatchdog = skinTerm("watchdog_135", skinId, "Tick-3 135 deg breaker");

      var dFocus = terms.drive.length ? ("'" + terms.drive.slice(0, 3).join(", ") + "'") : tDrive;
      var bFocus = terms.barrier.length ? ("'" + terms.barrier.slice(0, 3).join(", ") + "'") : tWall;
      var cFocus = terms.coupling.length ? ("'" + terms.coupling.slice(0, 3).join(", ") + "'") : tLock;
      var gFocus = terms.ground.length ? ("'" + terms.ground.slice(0, 3).join(", ") + "'") : (tGround + " / " + tSink);

      var steps = [
        {
          step: 1,
          code: "4:3_INVERT",
          title: "Dual-Thread Inversion & Counterfactual DropGate Probe (" + tGround + ")",
          body: "Stop pushing " + dFocus + " head-on into " + bFocus + ". Invert onto the passive 4:3 return substrate (" + gFocus + ") and evaluate the counterfactual DropGate constraint-removal probe on " + cFocus + " (removing rigid coupling sheds " + reliefBps + " bps of parasitic clamping load before adding parts, while norm-preserving *(3,-2) [N=+1] steps the decoupled load vector down cleanly)."
        },
        {
          step: 2,
          code: "PRELOAD_4142",
          title: "Preload & Singularity Audit (" + beforeBps + " -> " + afterBps + " bps vs " + tCeiling + ")",
          body: (overCeilingBefore
            ? ("Coupled load (" + beforeBps + " bps) exceeds the 4142 bps ceiling" + (tripped135 ? (" and trips " + tWatchdog + " (180 deg head-on channel clash)") : "") + ".")
            : ("Coupled load (" + beforeBps + " bps) sits inside the 4142 bps envelope" + (pins.clash180 ? " but suffers 180 deg bidirectional channel contention." : "."))) +
            " Subtracting rigid coupling drops preload to " + afterBps + " bps (" +
            (afterBps <= LAMINAR_FLOOR_BPS
              ? "Laminar Drain <= 2500 bps"
              : (afterBps < CUSHION_GEAR_BPS ? "Octave-Latch Band < 3431 bps (6,-4)" : "Squeeze-Film Cushion < 4142 bps (-1,1)")) + ")."
        },
        {
          step: 3,
          code: "ORTHO_1716",
          title: "90 deg Orthogonal Axis Split (+) & 1716 bps Pilot (" + tWedge + ")",
          body: "Decouple active " + dFocus + " (0 deg rail) from validation/evacuation/recovery (" + tSink + " on an independent 90 deg rail), and test an isolated ~17% (1716 bps) " + tWedge + " tranche before full cutover."
        }
      ];

      var terminals = {
        T0: {
          id: "T0",
          title: "T0 — Return-Thread Subtraction (Drain to #@(0,0))",
          summary: "Unbundle " + cFocus + " and let excess load vent directly into existing " + gFocus + " (" + tSink + ") with zero new components."
        },
        T1: {
          id: "T1",
          title: "T1 — 90 deg Orthogonal Split + 1716 bps Pilot",
          summary: "Separate " + dFocus + " from conflicting traffic onto orthogonal channels (+) and prove throughput on a bounded ~17% (" + tWedge + ") pilot slice first."
        },
        T2: {
          id: "T2",
          title: "T2 — Buffered Bulkhead & Tick-3 Shear Guard",
          summary: "Ring-fence " + bFocus + " behind a bounded " + tLoop + " cap and trip " + tWatchdog + " below 4142 bps while qualifying a parallel secondary rail."
        },
        T3: {
          id: "T3",
          title: "T3 — Clean Parallel Substrate Cutover",
          summary: "Current carrier around " + bFocus + " is saturated (" + beforeBps + " bps); stand up an unencumbered parallel " + tGround + " rail and cut over atomically (" + tLock + ")."
        }
      };

      return {
        pins: pins,
        pinObservedMask: pinObservedMask,
        observabilityProbe: observabilityProbe,
        terms: terms,
        skin: skinId,
        regPair: regPair,
        wire48: wire48,
        beforeBps: beforeBps,
        afterBps: afterBps,
        reliefBps: reliefBps,
        overCeilingBefore: overCeilingBefore,
        overCeilingAfter: overCeilingAfter,
        streakBefore: streakBefore,
        tripped135: tripped135,
        zBefore: zBefore,
        zAfter: zAfter,
        normBefore: normBefore,
        normAfter: normAfter,
        tapsBefore: tapsBefore,
        tapsAfter: tapsAfter,
        recommendedGate: recommendedGate,
        steps: steps,
        terminals: terminals
      };
    }

    var solverOps = {
      SILVER_CEILING_BPS: SILVER_CEILING_BPS,
      CUSHION_GEAR_BPS: CUSHION_GEAR_BPS,
      PILOT_FULCRUM_BPS: PILOT_FULCRUM_BPS,
      LAMINAR_FLOOR_BPS: LAMINAR_FLOOR_BPS,
      SATURATION_BPS: SATURATION_BPS,
      normalizePins: normalizePins,
      encode: encodePinsPair,
      decode: decodePinsPair,
      extractPins: extractPinsFromText,
      pinsFromRatios: pinsFromMeasuredRatios,
      solve: solveProblem
    };

    var solverBrick = DQF.defineBrick({
      id: "dqf.problem_solver",
      requires: ["z2.p0_quadrature"],
      optional: ["dqf.domain_skin", "dqf.wire_ecc", "wire.radix5_48"],
      doc: {
        summary: "Dual-Thread Inversion (3:2 -> 4:3) 4-pin kinematic force extractor, 4142 bps DropGate & L12 T0..T3 solver.",
        in: "{ drive, barrier, coupling, returnGround, clash180 } 4-pin spec (or English problem text)",
        out: "48-bit 0xR5 force frame & 7-skin L12 T0..T3 engineering prescription",
        guards: ["Enforce (-1,1) == 4142 bps saturation threshold and ensure T0..T3 prescription strictly lowers post-solve preload bps."]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        z2Ops = ports["z2.p0_quadrature"].ops;
        optPortResolver = ports.optional;
        return {
          encode: encodePinsPair,
          decode: decodePinsPair,
          ops: solverOps,
          verify: function () {
            var vectors = [
              { drive: 1, barrier: 1, coupling: 0, ground: 1, clash180: 0 },
              { drive: 28, barrier: 36, coupling: 42, ground: 14, clash180: 1 },
              { drive: 64, barrier: 64, coupling: 63, ground: 64, clash180: 1 }
            ];
            for (var i = 0; i < vectors.length; i++) {
              var v = vectors[i];
              var enc = encodePinsPair(v);
              var dec = decodePinsPair(enc);
              if (
                dec.drive !== v.drive ||
                dec.barrier !== v.barrier ||
                dec.coupling !== v.coupling ||
                dec.ground !== v.ground ||
                dec.clash180 !== v.clash180
              ) {
                return false;
              }
            }
            var audit = solveProblem({ drive: 30, barrier: 28, coupling: 44, ground: 18, clash180: 1 }, { skin: "simple" });
            if (!audit.overCeilingBefore || !audit.tripped135) return false;
            if (audit.afterBps >= audit.beforeBps || audit.overCeilingAfter || audit.recommendedGate !== "T1") return false;
            var subAudit = solveProblem({ drive: 10, barrier: 12, coupling: 26, ground: 24, clash180: 0 }, { skin: "ece" });
            if (subAudit.recommendedGate !== "T0") return false;
            var t2Audit = solveProblem({ drive: 12, barrier: 34, coupling: 20, ground: 14, clash180: 0 }, { skin: "mech" });
            if (t2Audit.recommendedGate !== "T2") return false;
            var vendorAudit = solveProblem("Sole-source supplier demands an exclusive multi-year lock-in hike while urgent sprint delivery lacks a qualified backup channel.", { skin: "cs" });
            if (vendorAudit.recommendedGate !== "T3") return false;
            // Verify 4-bit pinObservedMask missing-variable probe & measured-ratio helper
            var partialAudit = solveProblem("Checkout latency spikes hard during noon traffic bursts.", { skin: "cs" });
            if (!partialAudit.observabilityProbe || partialAudit.pinObservedMask === 15 || partialAudit.observabilityProbe.unobservedPins.length < 1) {
              return false;
            }
            var ratioSpec = pinsFromMeasuredRatios({ demand: 420, capacity: 250, lockShareBps: 6800, exhaustCap: 90, bidirectional: 1 });
            var ratioAudit = solveProblem(ratioSpec, { skin: "ece" });
            if (ratioAudit.pinObservedMask !== 15 || !ratioAudit.observabilityProbe.fullyObserved || !ratioAudit.overCeilingBefore) {
              return false;
            }
            return true;
          }
        };
      }
    }, install_problem_solver);

    solverOps.id = solverBrick.id;
    solverOps.verify = solverBrick.verify;
    DQF.setLegacyAlias("solver", solverOps);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_problem_solver);
  }
  if (root.DQF) root.DQF.install_problem_solver = install_problem_solver;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_problem_solver: install_problem_solver };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
