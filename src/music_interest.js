/* ============================================================================
 * @dqf/music-interest (src/music_interest.js) -- Brick 6D (ML-25 Interest Brick)
 * Continuous Zero-Float Musical Engagement & Variation Scanner (dqf.interest_scanner).
 * Monitors compiled song plans across an 8-bar window in basis points (0..10000 bps),
 * coordinating with BX1 per-part gravity baselines and dqf.part_generators to lift
 * static bars (< 2426 bps floor) with double-kick triplet pickups, chorus cymbal
 * accents, and consonant melodic flares while preserving the 4142 bps S20 ceiling.
 * Zero-Closure Factory (Worker-safe, Strict Base _ + Interface | SISO Seams).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfMusicInterestModule(root) {
  "use strict";

  function install_music_interest(DQF) {
    var CEIL_SQ53 = 94906265;

    DQF.defineBrick({
      id: "dqf.interest_scanner",
      legacyAlias: "interestScanner",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.gravity_baseline", "dqf.part_generators"],
      doc: {
        summary: "Continuous zero-float musical interest scanner: scores 8-bar engagement in basis points and injects allowed BX1 generator micro-variations (double-kick triplets, chorus cymbal shimmer, octave/flare lifts) between the 2426 bps floor and 4142 bps S20 ceiling.",
        in: "{ planObj, baselineCode12, seedU32 }",
        out: "Engagement-stabilized song plan with pure-integer interestReport telemetry",
        specRef: "PROC-AUDIO-STUDIO",
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)",
          "Never introduce sub-140-cent harmonic rubs when lifting static bars (CLASS-12: stick to 2:1 octave or 3:2 chord fifth)"
        ]
      },
      datum: function () { return [2426, 4142]; },
      create: function (ports) {
        var z2Ops  = ports["z2.p0_quadrature"].ops;
        var prngPort = ports["dqf.prng_weyl"];
        var bxOps  = ports["dqf.gravity_baseline"].ops;
        var genOps = ports["dqf.part_generators"].ops;

        function notesSignature(notes) {
          if (!Array.isArray(notes) || notes.length === 0) return "empty";
          var parts = [];
          for (var i = 0; i < notes.length; i++) {
            var n = notes[i];
            parts.push((n.relPulse || 0) + ":" + (n.ratio ? n.ratio[0] : 1) + "/" + (n.ratio ? n.ratio[1] : 1) + "x" + (n.octaveMul || 1));
          }
          return parts.join(",");
        }

        // Computes 0..10000 bps engagement score using L01 [5858, 2426, 1005, 711] weights
        function scanBarEngagementBps(ph, barNotes, prevSig, hasExtraPerc) {
          var bLen = Math.max(4, Math.trunc((ph && ph.pulses) || 8));
          var nCnt = Array.isArray(barNotes) ? barNotes.length : 0;
          var syncHits = 0;
          var pitchSpread = 0;
          var hasOctOrFlare = 0;
          for (var i = 0; i < nCnt; i++) {
            var n = barNotes[i];
            if (((n.relPulse || 0) & 1) === 1) syncHits++;
            if ((n.octaveMul || 1) > 1 || n.graceFromRatio || n.harmonyRatio) hasOctOrFlare = 1;
            if (i > 0 && barNotes[i - 1].ratio && n.ratio) {
              if (n.ratio[0] !== barNotes[i - 1].ratio[0] || n.ratio[1] !== barNotes[i - 1].ratio[1]) pitchSpread++;
            }
          }
          var curSig = notesSignature(barNotes);
          var noveltyBps = (curSig !== prevSig && curSig !== "empty") ? 3400 : 1200;
          var rhythmBps  = Math.min(4000, Math.trunc(((nCnt * 420) + (syncHits * 520)) * 8 / bLen));
          var contourBps = Math.min(3600, pitchSpread * 720 + (hasOctOrFlare ? 1100 : 0));
          var percBps    = ((ph && ph.isFillBar) ? 3800 : 1400) + (hasExtraPerc ? 1400 : 0) + ((ph && ph.loud) ? 700 : 0);

          var w = z2Ops.L01_WEIGHTS_BPS || [5858, 2426, 1005, 711];
          var weighted = Math.trunc((rhythmBps * w[0] + noveltyBps * w[1] + contourBps * w[2] + percBps * w[3]) / 10000);
          return { scoreBps: Math.max(0, Math.min(10000, weighted)), sig: curSig };
        }

        function cloneJsonVal(v) {
          if (v === undefined) return undefined;
          return JSON.parse(JSON.stringify(v));
        }

        function stabilizeSongInterest(planObj, bxCode12In, seedU32In) {
          if (!planObj || !Array.isArray(planObj.phrases) || !Array.isArray(planObj.events)) {
            return planObj;
          }
          var bxCode = (typeof bxCode12In === "number" && bxCode12In >= 24576 && bxCode12In < 28672)
            ? Math.trunc(bxCode12In)
            : 25488;
          var bxCfg = bxOps.decodeBx12(bxCode);
          var seedU32 = (seedU32In === undefined ? 2654435769 : (seedU32In >>> 0));

          var hadBaseline = Object.prototype.hasOwnProperty.call(planObj, "baselineCode12");
          var prevBaseline = planObj.baselineCode12;
          var hadReport = Object.prototype.hasOwnProperty.call(planObj, "interestReport");
          var prevReport = cloneJsonVal(planObj.interestReport);
          var phraseDiffs = [];
          var noteDiffs = [];

          var phrases = planObj.phrases;
          var notesByPh = [];
          var padsByPh  = [];
          var noteGlobalIdxByPh = [];
          for (var p = 0; p < phrases.length; p++) {
            notesByPh.push([]);
            padsByPh.push([]);
            noteGlobalIdxByPh.push([]);
          }
          for (var e = 0; e < planObj.events.length; e++) {
            var ev = planObj.events[e];
            var pIdx = Math.trunc(ev.phraseIdx || 0);
            if (pIdx >= 0 && pIdx < phrases.length) {
              if (ev.kind === "riff_note") {
                notesByPh[pIdx].push(ev);
                noteGlobalIdxByPh[pIdx].push(e);
              } else if (ev.kind === "chord_pad") {
                padsByPh[pIdx].push(ev);
              }
            }
          }

          var floorBps = bxCfg.interestFloorBps;
          var leadContract = bxOps.getPartBaselineContract(bxCode, "lead");
          var liftsApplied = 0;
          var chorusCymbalBoosts = 0;
          var doubleKickTripletBars = 0;
          var minBps = 10000;
          var maxBps = 0;
          var sumBps = 0;
          var prevSig = "";
          var repeatStreak = 0;

          for (var i = 0; i < phrases.length; i++) {
            var ph = phrases[i];
            var pNotes = notesByPh[i];
            var mainPad = padsByPh[i][0] || null;
            var isSecEntry = (i === 0 || phrases[i - 1].secKind !== ph.secKind);

            var phKeys = ["doubleKickHits", "tribalTomHits", "dualEntryCrash", "chorusSizzleMode", "extraCymbalHits", "interestBps"];
            var phPrev = Object.create(null);
            var phExisted = Object.create(null);
            for (var pk = 0; pk < phKeys.length; pk++) {
              var pKey = phKeys[pk];
              phExisted[pKey] = Object.prototype.hasOwnProperty.call(ph, pKey);
              if (phExisted[pKey]) phPrev[pKey] = cloneJsonVal(ph[pKey]);
            }
            phraseDiffs.push({ idx: i, existed: phExisted, prev: phPrev });

            // 1. Attach Percussive Generator Plan (Double-Kick Triplets/Gallops + Chorus Cymbal Energy!)
            var percPlan = genOps.genPercussiveBarPlan({
              baselineCode12: bxCode,
              barPulses: ph.pulses || 8,
              barIdx: i,
              secKind: ph.secKind || "verse1",
              isLoud: Boolean(ph.loud),
              isSecEntry: isSecEntry,
              isFillBar: Boolean(ph.isFillBar),
              genreId: planObj.genreId || "grunge_seattle",
              bpm: planObj.bpm || 124
            });
            ph.doubleKickHits = percPlan.doubleKickHits;
            ph.tribalTomHits = percPlan.tribalTomHits || [];
            ph.dualEntryCrash = percPlan.dualEntryCrash;
            ph.chorusSizzleMode = percPlan.chorusSizzleMode;
            ph.extraCymbalHits = percPlan.extraCymbalHits;
            if (percPlan.dualEntryCrash || percPlan.extraCymbalHits.length > 0) chorusCymbalBoosts++;
            for (var dki = 0; dki < percPlan.doubleKickHits.length; dki++) {
              if (percPlan.doubleKickHits[dki].subDenom === 3) {
                doubleKickTripletBars++;
                break;
              }
            }

            // 2. Continuous Interest Scan & Boredom-Floor Lift (< floorBps or >= 2 identical bars)
            var hasPercEnergy = (percPlan.doubleKickHits.length > 0 || percPlan.extraCymbalHits.length > 0 || (percPlan.tribalTomHits && percPlan.tribalTomHits.length > 0));
            var scan = scanBarEngagementBps(ph, pNotes, prevSig, hasPercEnergy);
            if (scan.sig === prevSig && scan.sig !== "empty") repeatStreak++;
            else repeatStreak = 0;

            if (floorBps > 0 && planObj.useCyclicRiff && ph.secKind !== "intro" && (scan.scoreBps < floorBps || repeatStreak >= 2)) {
              seedU32 = prngPort.stepFwd(seedU32);
              // Apply a 100% consonant CLASS-12-safe variation:
              // Option A: Octave or 3:2 chord-fifth answer on final melodic note of the bar
              if (leadContract.allowRegisterLift && pNotes.length > 0 && !(pNotes[0] && pNotes[0].lyricProsody)) {
                var lastLocalIdx = pNotes.length - 1;
                var targetN = pNotes[lastLocalIdx];
                if (!targetN.palm && (targetN.octaveMul || 1) === 1) {
                  noteDiffs.push({
                    evIdx: noteGlobalIdxByPh[i][lastLocalIdx],
                    hadOct: Object.prototype.hasOwnProperty.call(targetN, "octaveMul"),
                    prevOct: targetN.octaveMul,
                    hadRole: Object.prototype.hasOwnProperty.call(targetN, "role"),
                    prevRole: targetN.role
                  });
                  targetN.octaveMul = 2;
                  targetN.role = "octave_pop";
                  liftsApplied++;
                } else if (ph.doubleKickHits.length === 0 && (planObj.bpm || 124) <= 230 && (ph.pulses || 8) >= 6) {
                  // Option B: Inject a crisp 3-let double-kick triplet pickup on the bar turnaround!
                  var tp = Math.max(1, (ph.pulses || 8) - 2);
                  ph.doubleKickHits = [
                    { relPulse: tp, subNumer: 1, subDenom: 3, rightFoot: true,  velPct: ph.loud ? 56 : 46 },
                    { relPulse: tp, subNumer: 2, subDenom: 3, rightFoot: false, velPct: ph.loud ? 59 : 49 }
                  ];
                  doubleKickTripletBars++;
                  liftsApplied++;
                }
              } else if (mainPad && ph.loud && ph.extraCymbalHits.length === 0) {
                ph.extraCymbalHits = [{ relPulse: 0, kind: "crash_accent", velPct: 46 }];
                chorusCymbalBoosts++;
                liftsApplied++;
              }
              scan = scanBarEngagementBps(ph, pNotes, prevSig, ph.doubleKickHits.length > 0 || ph.extraCymbalHits.length > 0);
              repeatStreak = 0;
            }

            ph.interestBps = scan.scoreBps;
            prevSig = scan.sig;
            if (scan.scoreBps < minBps) minBps = scan.scoreBps;
            if (scan.scoreBps > maxBps) maxBps = scan.scoreBps;
            sumBps += scan.scoreBps;
          }

          var avgBps = phrases.length > 0 ? Math.trunc(sumBps / phrases.length) : 0;
          if (minBps > maxBps) minBps = 0;
          planObj.baselineCode12 = bxCode;
          planObj.interestReport = {
            baselineCode12: bxCode,
            floorBps: floorBps,
            minBarBps: minBps,
            avgBarBps: avgBps,
            maxBarBps: maxBps,
            liftsApplied: liftsApplied,
            chorusCymbalBoosts: chorusCymbalBoosts,
            doubleKickTripletBars: doubleKickTripletBars,
            summary: "Interest " + avgBps + " bps • " + doubleKickTripletBars + " 3-Let Kick Bars • " + chorusCymbalBoosts + " Cym Layers • " + liftsApplied + " Lifts"
          };
          planObj.interestReceipt = {
            hadBaseline: hadBaseline,
            prevBaseline: prevBaseline,
            hadReport: hadReport,
            prevReport: prevReport,
            phraseDiffs: phraseDiffs,
            noteDiffs: noteDiffs
          };
          return planObj;
        }

        function unapplySongInterest(planObj, optReceipt) {
          if (!planObj || !Array.isArray(planObj.phrases) || !Array.isArray(planObj.events)) return planObj;
          var rc = optReceipt || planObj.interestReceipt;
          if (!rc) return planObj;
          var nd = Array.isArray(rc.noteDiffs) ? rc.noteDiffs : [];
          for (var ni = nd.length - 1; ni >= 0; ni--) {
            var dN = nd[ni];
            var ev = planObj.events[dN.evIdx];
            if (!ev) continue;
            if (dN.hadOct) ev.octaveMul = dN.prevOct; else delete ev.octaveMul;
            if (dN.hadRole) ev.role = dN.prevRole; else delete ev.role;
          }
          var pd = Array.isArray(rc.phraseDiffs) ? rc.phraseDiffs : [];
          var phKeys = ["doubleKickHits", "tribalTomHits", "dualEntryCrash", "chorusSizzleMode", "extraCymbalHits", "interestBps"];
          for (var pi = 0; pi < pd.length; pi++) {
            var dP = pd[pi];
            var ph = planObj.phrases[dP.idx];
            if (!ph) continue;
            for (var pk = 0; pk < phKeys.length; pk++) {
              var pKey = phKeys[pk];
              if (dP.existed && dP.existed[pKey]) ph[pKey] = cloneJsonVal(dP.prev[pKey]);
              else delete ph[pKey];
            }
          }
          if (rc.hadBaseline) planObj.baselineCode12 = rc.prevBaseline; else delete planObj.baselineCode12;
          if (rc.hadReport) planObj.interestReport = cloneJsonVal(rc.prevReport); else delete planObj.interestReport;
          delete planObj.interestReceipt;
          return planObj;
        }

        function stepInterestFwd(input) {
          var isObj = Boolean(input && typeof input === "object" && !Array.isArray(input));
          var s = Array.isArray(input) ? input : (isObj && Array.isArray(input.state) ? input.state : [2426, 4142]);
          var prev0 = Math.trunc(s[0] === undefined ? 2426 : s[0]);
          var ceil = Math.max(1, Math.trunc(s[1] === undefined ? 4142 : s[1]));
          var stepD = Math.trunc(isObj && input.deltaBps !== undefined ? input.deltaBps : 250);
          var next0 = Math.max(0, Math.min(ceil, prev0 + stepD));
          return {
            state: [next0 === 0 ? 0 : next0, ceil],
            receipt: { deltaApplied: (next0 - prev0) === 0 ? 0 : (next0 - prev0) }
          };
        }

        function stepInterestRev(bundleOrPair) {
          if (bundleOrPair && typeof bundleOrPair === "object" && !Array.isArray(bundleOrPair) && Array.isArray(bundleOrPair.state) && bundleOrPair.receipt) {
            var cur0 = Math.trunc(bundleOrPair.state[0] || 0);
            var ceil = Math.max(1, Math.trunc(bundleOrPair.state[1] === undefined ? 4142 : bundleOrPair.state[1]));
            var dApp = Math.trunc(bundleOrPair.receipt.deltaApplied || 0);
            var prev0 = cur0 - dApp;
            return [prev0 === 0 ? 0 : prev0, ceil];
          }
          var s = Array.isArray(bundleOrPair) ? bundleOrPair : [2676, 4142];
          var fb0 = Math.max(0, Math.trunc(s[0]) - 250);
          return [fb0 === 0 ? 0 : fb0, Math.max(1, Math.trunc(s[1] === undefined ? 4142 : s[1]))];
        }

        return {
          kind: "stepper",
          stepFwd: stepInterestFwd,
          stepRev: stepInterestRev,
          ops: {
            scanBarEngagementBps: scanBarEngagementBps,
            stabilizeSongInterest: stabilizeSongInterest,
            unapplySongInterest: unapplySongInterest
          },
          verify: function () {
            // 1. Clamped stepper bijection check (CLASS-21: [4100, 4142] -> [4142, 4142] -> [4100, 4142])
            var fClampHi = stepInterestFwd([4100, 4142]);
            var rClampHi = stepInterestRev(fClampHi);
            if (fClampHi.state[0] !== 4142 || fClampHi.receipt.deltaApplied !== 42 || rClampHi[0] !== 4100 || rClampHi[1] !== 4142) return false;
            var fClampLo = stepInterestFwd({ state: [90, 4142], deltaBps: -250 });
            var rClampLo = stepInterestRev(fClampLo);
            if (fClampLo.state[0] !== 0 || fClampLo.receipt.deltaApplied !== -90 || rClampLo[0] !== 90 || rClampLo[1] !== 4142) return false;

            // 2. Reversible stabilizeSongInterest + unapplySongInterest delta receipt check
            var bx = bxOps.encodeBx12({ doubleKickMode: 3, chorusCymbalEnergy: 2, partFreedomLevel: 2, interestFloorMode: 3, generatorMask3: 7 });
            var mock = {
              useCyclicRiff: true,
              bpm: 124,
              genreId: "grunge_seattle",
              phrases: [
                { idx: 1, secKind: "verse1", loud: false, pulses: 8, isFillBar: false },
                { idx: 2, secKind: "verse1", loud: false, pulses: 8, isFillBar: false },
                { idx: 3, secKind: "chorus1", loud: true, pulses: 8, isFillBar: false }
              ],
              events: [
                { kind: "riff_note", phraseIdx: 0, relPulse: 0, durPulses: 2, ratio: [1, 1], octaveMul: 1, palm: false },
                { kind: "riff_note", phraseIdx: 1, relPulse: 0, durPulses: 2, ratio: [1, 1], octaveMul: 1, palm: false },
                { kind: "riff_note", phraseIdx: 2, relPulse: 0, durPulses: 2, ratio: [3, 2], octaveMul: 1, palm: false },
                { kind: "chord_pad", phraseIdx: 2, durPulses: 8, loud: true }
              ]
            };
            var snapBefore = JSON.stringify(mock);
            stabilizeSongInterest(mock, bx, 17);
            var reportOk = Boolean(
              mock.interestReport &&
              mock.interestReceipt &&
              mock.interestReport.doubleKickTripletBars >= 1 &&
              mock.interestReport.chorusCymbalBoosts >= 1 &&
              mock.interestReport.liftsApplied >= 1
            );
            unapplySongInterest(mock);
            return Boolean(reportOk && JSON.stringify(mock) === snapBefore && CEIL_SQ53 === 94906265);
          }
        };
      }
    }, install_music_interest);
  }

  install_music_interest._dqfInstallId = "install_music_interest";
  if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_music_interest(root.DQF);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_interest: install_music_interest };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
