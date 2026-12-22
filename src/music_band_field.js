/* ============================================================================
 * @dqf/music-band-field (src/music_band_field.js) -- Brick 6E
 * Coupled Z[sqrt(2)] Song Tension Orbit (L_rad = CRC_v2 + 2*D_snap), L01 4-Tap
 * Band Counterpoint ([5858, 2426, 1005, 711] bps == 10000), Galois Conjugate
 * 2nd Rhythm Guitar (Right-Channel Counterpoint & True Double-Track Wall),
 * 3-Stage L02 Contraction Band Outro, and Sparse Chord-Consonance Phaser Gate.
 * Zero-Closure Factory (Worker-safe, Strict Base _ + Interface | SISO Seams).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ThirdPartyDeps == 0.
 * ============================================================================ */
(function initDqfMusicBandFieldModule(root) {
  "use strict";

  function install_music_band_field(DQF) {
    var CEIL_SQ53 = 94906265;

    function cleanZero(x) {
      return x === 0 ? 0 : x;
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

    // 14-step binary shift-square integer log2 -> tenths of a cent [0..12000]
    function centsTenthsFromRatio(numIn, denIn) {
      var f = foldOctaveRatio(numIn, denIn);
      if (f[0] === 0 || f[0] === f[1]) return 0;
      var x = Math.trunc((f[0] * 65536) / f[1]);
      var bits = 0;
      for (var k = 0; k < 14; k++) {
        x = Math.trunc((x * x) / 65536);
        bits <<= 1;
        if (x >= 131072) {
          x >>= 1;
          bits |= 1;
        }
      }
      return Math.trunc((bits * 12000 + 8192) / 16384);
    }

    function circCentsDist(a, b) {
      var d = Math.abs(Math.trunc(a) - Math.trunc(b)) % 12000;
      return d > 6000 ? (12000 - d) : d;
    }

    // Pure JI consonance windows in folded [0..6000] tenths-of-cents:
    // Unison/Octave (<= 360), Minor/Major 3rds & 6ths (2620..4260), Perfect 4th & 5th (4680..5320).
    function isConsonantIntervalTenths(d) {
      return (d <= 360) || (d >= 2620 && d <= 4260) || (d >= 4680 && d <= 5320);
    }

    // CLASS-12 pitch-distance guard: flags 150..1350 cent-tenth semitone/maj7 rubs
    function hasHarshSemitoneRub(candTenths, refTenthsArr) {
      if (!Array.isArray(refTenthsArr)) return false;
      for (var i = 0; i < refTenthsArr.length; i++) {
        var rF = refTenthsArr[i];
        if (!rF || rF <= 0) continue;
        var ct = centsTenthsFromRatio(candTenths, rF);
        var dist = Math.abs(ct) % 12000;
        if (dist > 6000) dist = 12000 - dist;
        if (dist >= 150 && dist <= 1350) return true;
      }
      return false;
    }

    DQF.defineBrick({
      id: "dqf.orbital_band_field",
      legacyAlias: "orbitalBandField",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl"],
      doc: {
        summary: "Unified Z[sqrt(2)] Song Tension Orbit (L_rad) & L01 4-Tap Band Counterpoint Field ([5858, 2426, 1005, 711] bps): couples Drums/SVT, Guitar 1 Left, Galois-Conjugate Guitar 2 Right, Chorus Crash-Riding, 3-Stage Band Outro, and Chord-Consonance Phaser Gating.",
        in: "Z[sqrt(2)] seed coordinate [a, b] or compiled song phrase list + chord stages",
        out: "Coupled per-bar L_rad orbital field, Guitar 2 Right counterpoint events, unison outro stabs, and 64-sample phaser consonance gate map",
        specRef: "PROC-02",
        guards: [
          "Conserve exact L01 4-tap band unity budget: 5858 + 2426 + 1005 + 711 === 10000 bps.",
          "Enforce CLASS-12 zero-semitone-rub check across all Guitar 2 Right conjugate voicings.",
          "Gate phaser wet mix strictly to 0 across dissonant intervals and 1-pulse palm-chug runs."
        ]
      },
      datum: function () { return [24, 17]; },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var l02Ops = ports["dqf.l02_tape"].ops;
        var prngOps = ports["dqf.prng_weyl"].ops;

        var L01_BAND_UNITY_4 = [5858, 2426, 1005, 711];

        function clampFieldPair(pairIn) {
          var a = Math.trunc((pairIn && pairIn[0]) || 24);
          var b = Math.trunc((pairIn && pairIn[1]) || 17);
          if (a === 0 && b === 0) return [0, 0];
          a = Math.max(-4096, Math.min(4096, a));
          b = Math.max(-2896, Math.min(2896, b));
          if (Math.abs(a) === Math.abs(b)) a = a >= 0 ? (a + 1) : (a - 1);
          return [cleanZero(a), cleanZero(b)];
        }

        // Phi_s contraction step down the L02 null cone toward #@(0,0) (Outro / Cadential Release)
        function stepTensionContract(pairIn) {
          var p = clampFieldPair(pairIn);
          if (p[0] === 0 && p[1] === 0) return [0, 0];
          var tr = l02Ops.encodeFull(p[0], p[1], true);
          if (tr && Array.isArray(tr.states) && tr.states.length >= 2) {
            var nxt = tr.states[1].pair;
            return [cleanZero(nxt[0]), cleanZero(nxt[1])];
          }
          return [0, 0];
        }

        // Psi_d Pell torque step up the L02 null cone (Pre-Chorus / Chorus / Bridge Climb)
        function stepTensionClimb(pairIn) {
          var p = clampFieldPair(pairIn);
          if (p[0] === 0 && p[1] === 0) return [3, 2];
          var climbed = z2Ops.mul(p, [1, 1]);
          if (Math.abs(climbed[0]) > 2048 || Math.abs(climbed[1]) > 1448) {
            return clampFieldPair([Math.trunc(climbed[0] / 2) || 17, Math.trunc(climbed[1] / 2) || 12]);
          }
          return clampFieldPair(climbed);
        }

        // Meter-aware unison cadential stab pulses for the Final Outro Bar (Stage 2 -> #@(0,0) Finale)
        function getOutroUnisonStabPulses(barLenIn, timeSigIn) {
          var len = Math.max(4, Math.trunc(barLenIn || 8));
          var ts = String(timeSigIn || "4_4");
          if (ts === "12_8" && len >= 12) return [0, 3, 6, 9];
          if (ts === "5_4" && len >= 10) return [0, 3, 6, 8];
          if (ts === "7_8" && len >= 7) return [0, 3, 5];
          if ((ts === "6_8" || ts === "3_4") && len >= 6) return [0, 2, 4];
          if (len >= 8) return [0, 3, 6];
          return [0, Math.max(1, Math.trunc(len / 2))];
        }

        // Evolves one coupled Z[sqrt(2)] Song Tension Orbit across all bars of a compiled plan
        function compileSongTensionOrbit(phrasesIn, seedPairIn, genreIdIn, cyEnergyIn) {
          var phrases = Array.isArray(phrasesIn) ? phrasesIn : [];
          var gid = String(genreIdIn || "grunge_seattle");
          var cyEnergy = Math.max(0, Math.min(3, Math.trunc(cyEnergyIn === undefined ? 2 : cyEnergyIn)));
          var curPair = clampFieldPair(seedPairIn || [17, 12]);
          if (curPair[0] === 0 && curPair[1] === 0) curPair = [17, 12];

          var isRockCrashGenre = Boolean(
            gid !== "synth_outrun" &&
            gid !== "chip_arcade" &&
            gid !== "modal_funk_jazz"
          );

          var barsOut = [];
          var secLocalIdx = 0;
          var prevSecKind = "";

          // Count total outro bars so we can stage Halftime Tag -> Final Unison Contraction Bar!
          var outroStartIdx = -1;
          var outroBarCount = 0;
          for (var oi = 0; oi < phrases.length; oi++) {
            if (phrases[oi] && phrases[oi].secKind === "outro") {
              if (outroStartIdx < 0) outroStartIdx = oi;
              outroBarCount++;
            }
          }

          for (var i = 0; i < phrases.length; i++) {
            var ph = phrases[i] || {};
            var sec = String(ph.secKind || "verse1");
            if (sec !== prevSecKind) {
              secLocalIdx = 0;
              prevSecKind = sec;
            } else {
              secLocalIdx++;
            }
            var isLoud = Boolean(ph.loud);
            var barLen = Math.max(4, Math.trunc(ph.pulses || 8));

            // Evolve coupled Z[sqrt(2)] tension state (a_t, b_t) by compositional section kinematics
            if (sec === "intro") {
              curPair = secLocalIdx === 0 ? [3, 2] : [7, -5];
            } else if (sec === "verse1" || sec === "verse2" || sec === "breakdown") {
              if ((secLocalIdx & 1) === 1) curPair = z2Ops.conj(curPair);
              else if (Math.abs(curPair[0]) > 48) curPair = stepTensionContract(curPair);
              if (curPair[0] === 0 && curPair[1] === 0) curPair = [7, 5];
            } else if (sec === "prechorus") {
              curPair = stepTensionClimb(curPair);
            } else if (sec.indexOf("chorus") === 0 || sec === "climax" || sec === "bridge") {
              if (secLocalIdx === 0) curPair = stepTensionClimb(curPair);
              else if ((secLocalIdx & 1) === 1) curPair = z2Ops.conj(curPair);
            } else if (sec === "outro") {
              curPair = stepTensionContract(curPair);
            }

            var tr = (curPair[0] === 0 && curPair[1] === 0)
              ? { crcV2: 0, dSnap: 0, lRad: 0 }
              : l02Ops.encodeFull(curPair[0], curPair[1], false);
            var lRad = Math.max(0, Math.trunc(tr.lRad || 0));
            var baseLoad = sec === "intro" ? 1850
              : (sec === "breakdown" ? 1950
              : ((sec === "verse1" || sec === "verse2") ? 2350
              : (sec === "prechorus" ? 3250
              : (sec === "outro" ? 2950 : 3650))));
            var preloadBps = Math.min(4142, baseLoad + Math.min(680, lRad * 42));

            // Determine 3-Stage Outro role
            var outroStage = "none";
            var outroStabs = null;
            if (sec === "outro") {
              var isFinalOutroBar = (i === outroStartIdx + outroBarCount - 1);
              if (isFinalOutroBar) {
                outroStage = "unison_ritard_stabs";
                outroStabs = getOutroUnisonStabPulses(barLen, ph.timeSig || "4_4");
              } else {
                outroStage = "halftime_crash_tag";
              }
            }

            // Determine Guitar 2 (Right-Channel Galois Conjugate) behavior
            var guitar2Mode = "off";
            if (outroStage === "unison_ritard_stabs") {
              guitar2Mode = "unison_ritard_stabs";
            } else if (isLoud || outroStage === "halftime_crash_tag") {
              guitar2Mode = "stereo_double_wall";
            } else if (sec === "intro") {
              // Bar 1 opens with lone Guitar 1 Left; Bar 2+ brings in Guitar 2 Right conjugate answer!
              guitar2Mode = secLocalIdx >= 1 ? "conjugate_answer" : "off";
            } else if (sec === "verse1" || sec === "verse2" || sec === "prechorus" || sec === "breakdown") {
              guitar2Mode = "conjugate_answer";
            }

            // Determine Chorus / Outro B20 Crash-Riding mode (using crash cymbal like a sloshy chorus hi-hat!)
            var crashRideMode = "none";
            if (isRockCrashGenre && cyEnergy >= 1) {
              if (outroStage === "halftime_crash_tag") {
                crashRideMode = "quarter_wash";
              } else if (sec === "chorus2" || sec === "chorus3" || sec === "climax") {
                crashRideMode = cyEnergy >= 3 ? "eighth_roar" : "quarter_wash";
              } else if (sec === "chorus1" && cyEnergy >= 2 && (gid === "grunge_seattle" || gid === "pumpkins_dream" || gid === "grunge_sludge" || gid === "staind_baritone")) {
                crashRideMode = "quarter_wash";
              }
            }

            // Bypass LFO pitch-vibrato chorus on exposed clean polyphonic let-ring guitar bars (eliminates 0.82 Hz intro detuned swell!)
            var bypassKeysLfoChorus = Boolean(!isLoud && (sec === "intro" || sec === "verse1" || sec === "verse2" || sec === "breakdown"));
            // Sparse phaser eligibility: only airy/clean sections or melodic bridge (still subject to sample-level JI consonance check!)
            var phaserSectionEligible = Boolean(
              sec === "intro" ||
              sec === "breakdown" ||
              (sec === "bridge" && (secLocalIdx & 1) === 0) ||
              (sec === "verse2" && (secLocalIdx & 3) === 1)
            );

            barsOut.push({
              barIdx: i,
              secKind: sec,
              secLocalIdx: secLocalIdx,
              pair: [curPair[0], curPair[1]],
              lRad: lRad,
              preloadBps: preloadBps,
              unity4Bps: L01_BAND_UNITY_4,
              guitar2Mode: guitar2Mode,
              crashRideMode: crashRideMode,
              outroStage: outroStage,
              outroStabPulses: outroStabs,
              bypassKeysLfoChorus: bypassKeysLfoChorus,
              phaserSectionEligible: phaserSectionEligible
            });
          }
          return barsOut;
        }

        // Generates Right-Channel Guitar 2 (1005 bps Galois Conjugate) events strictly free of CLASS-12 semitone rubs
        function buildGuitar2CounterpointEvents(optsIn) {
          var o = optsIn || {};
          var mode = String(o.guitar2Mode || "off");
          if (mode === "off") return [];
          var durPulses = Math.max(2, Math.trunc(o.durPulses || 8));
          var pulseMs = Math.max(40, Math.trunc(o.pulseMs || 240));
          var tonicT = Math.max(320, Math.trunc(o.tonicTenths || 1470));
          var vl = o.vlPad || { bassTenths: tonicT, voiceTenths: [Math.trunc((tonicT * 3) / 2), tonicT * 2, Math.trunc((tonicT * 5) / 2)] };
          var ch = o.chordStage || { rootNum: 1, rootDen: 1, minor: true };
          var gtrRootT = Math.max(360, Math.trunc(vl.bassTenths || tonicT));
          while (gtrRootT < 1050) gtrRootT *= 2;
          while (gtrRootT > 2600) gtrRootT = Math.trunc(gtrRootT / 2);

          var fifthT = Math.trunc((gtrRootT * 3) / 2);
          var octRootT = gtrRootT * 2;
          var thirdNum = ch.minor ? 6 : 5;
          var thirdDen = ch.minor ? 5 : 4;
          var octThirdT = Math.trunc((octRootT * thirdNum) / thirdDen);
          var octFifthT = fifthT * 2;
          var add9T = Math.trunc((octRootT * 9) / 8);
          var chordRef = [gtrRootT, Math.trunc((gtrRootT * thirdNum) / thirdDen), fifthT, octRootT];
          if (Array.isArray(vl.voiceTenths)) {
            for (var vi = 0; vi < vl.voiceTenths.length; vi++) chordRef.push(vl.voiceTenths[vi]);
          }

          var topColorT = !hasHarshSemitoneRub(octThirdT, chordRef) ? octThirdT : octFifthT;
          var shimmer9T = !hasHarshSemitoneRub(add9T, chordRef) ? add9T : topColorT;
          var upperWallVoices = [fifthT, octRootT, topColorT];
          var evs = [];

          if (mode === "unison_ritard_stabs") {
            var stabs = Array.isArray(o.outroStabPulses) && o.outroStabPulses.length > 0
              ? o.outroStabPulses
              : getOutroUnisonStabPulses(durPulses, o.timeSig || "4_4");
            for (var si = 0; si < stabs.length; si++) {
              var sp = stabs[si];
              if (sp >= durPulses) continue;
              var nextSp = (si + 1 < stabs.length) ? stabs[si + 1] : durPulses;
              var holdS = Math.max(1, Math.min(2, nextSp - sp));
              evs.push({
                relPulse: sp,
                sampleOffset: 360,
                voices: upperWallVoices,
                durMs: holdS * pulseMs + 48,
                velQ10: 960,
                gainPct: 42,
                pan: 1,
                pickAngle: -1,
                pickupMode: 0,
                isClean: false
              });
            }
            return evs;
          }

          if (mode === "stereo_double_wall") {
            // Complementary Right-Channel Rhythm Guitar 2: upper triad/octave-5th inversion + 11 ms (528-smp) human double-track pocket!
            var subStyle = String(o.subStyle || "wall_sustain");
            if (subStyle === "wall_sustain") {
              evs.push({
                relPulse: 0,
                sampleOffset: 528,
                voices: upperWallVoices,
                durMs: durPulses * pulseMs + Math.max(0, Math.trunc(o.tailMs || 0)),
                velQ10: 915,
                gainPct: 38,
                pan: 1,
                pickAngle: -1,
                pickupMode: 0,
                isClean: false
              });
              return evs;
            }
            // Comped / Chug-Wall Chorus: Guitar 2 punches upper chord voicings on back-accents & off-beat syncopations
            var stepStride = durPulses >= 6 ? 2 : 1;
            for (var cp = 0; cp < durPulses; cp += stepStride) {
              var isStrong = (cp === 0 || cp === Math.trunc(durPulses / 2));
              var useVoices = isStrong ? upperWallVoices : [fifthT, octRootT];
              evs.push({
                relPulse: cp,
                sampleOffset: 496 + ((cp & 1) * 64),
                voices: useVoices,
                durMs: Math.min(durPulses - cp, stepStride) * pulseMs + 24,
                velQ10: isStrong ? 900 : 810,
                gainPct: isStrong ? 36 : 29,
                pan: 1,
                pickAngle: (cp & 1) === 0 ? -1 : 1,
                pickupMode: 0,
                isClean: false
              });
            }
            return evs;
          }

          // "conjugate_answer" (Clean / Verse / Intro Bar 2+): sparse upper-register Galois answer on Right channel!
          var ansPulses = durPulses >= 8 ? [2, 6] : (durPulses >= 6 ? [2, 4] : [Math.trunc(durPulses / 2)]);
          var barSeed = Math.trunc(o.barIdx || 0);
          for (var ai = 0; ai < ansPulses.length; ai++) {
            var ap = ansPulses[ai];
            if (ap >= durPulses) continue;
            var remA = durPulses - ap;
            var nextAp = (ai + 1 < ansPulses.length) ? ansPulses[ai + 1] : durPulses;
            var holdA = Math.max(1, Math.min(remA, nextAp - ap));
            var pickChoice = prngOps.weyl2378(1399 + barSeed * 37, ai) & 1;
            var ansVoices = (ai === ansPulses.length - 1 && pickChoice === 1)
              ? [octRootT, shimmer9T]
              : [fifthT, topColorT];
            evs.push({
              relPulse: ap,
              sampleOffset: 384,
              voices: ansVoices,
              durMs: Math.max(90, holdA * pulseMs - 10),
              velQ10: ai === 0 ? 780 : 730,
              gainPct: 26,
              pan: 1,
              pickAngle: -1,
              pickupMode: 2,
              isClean: true
            });
          }
          return evs;
        }

        // Builds a 64-sample-block consonance & sparsity gate map (Uint8Array: 1 = open phaser, 0 = ramp phaser wet to 0)
        function buildPhaserConsonanceGateMap(totalSamplesIn, noteSpansIn, chordSpansIn, orbitBarsIn, phrasesIn, pulseSamplesIn) {
          var tot = Math.max(1, Math.trunc(totalSamplesIn || 1));
          var nBlocks = Math.max(1, Math.trunc((tot + 63) / 64));
          var gate = new Uint8Array(nBlocks);
          var notes = Array.isArray(noteSpansIn) ? noteSpansIn : [];
          var chords = Array.isArray(chordSpansIn) ? chordSpansIn : [];
          var orbitBars = Array.isArray(orbitBarsIn) ? orbitBarsIn : [];
          var phrases = Array.isArray(phrasesIn) ? phrasesIn : [];
          var pulseS = Math.max(256, Math.trunc(pulseSamplesIn || 9600));

          // 1. Open only during sparse/airy eligible bars from the coupled song tension orbit
          if (orbitBars.length > 0 && phrases.length === orbitBars.length) {
            for (var bi = 0; bi < orbitBars.length; bi++) {
              if (!orbitBars[bi] || !orbitBars[bi].phaserSectionEligible) continue;
              var ph = phrases[bi];
              var b0 = Math.max(0, Math.trunc((ph.startPulse * pulseS) / 64));
              var b1 = Math.min(nBlocks, Math.trunc(((ph.startPulse + ph.pulses) * pulseS + 63) / 64));
              for (var b = b0; b < b1; b++) gate[b] = 1;
            }
          } else {
            // Short riff-audition / standalone buffer fallback: open initially, then enforce strict JI consonance below
            gate.fill(1);
          }

          // Pre-decode chord cent arrays
          var chTables = [];
          for (var c = 0; c < chords.length; c++) {
            var cs = chords[c].chordStage || { rootNum: 1, rootDen: 1, minor: false };
            var rNum = cs.rootNum || 1, rDen = cs.rootDen || 1;
            var ivs = (Array.isArray(cs.intervals) && cs.intervals.length > 0)
              ? cs.intervals
              : (cs.minor ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]]);
            var cArr = new Int32Array(ivs.length);
            var selfConsonant = true;
            for (var k = 0; k < ivs.length; k++) {
              cArr[k] = centsTenthsFromRatio(rNum * ivs[k][0], rDen * ivs[k][1]);
              for (var prevK = 0; prevK < k; prevK++) {
                if (!isConsonantIntervalTenths(circCentsDist(cArr[k], cArr[prevK]))) {
                  selfConsonant = false;
                }
              }
            }
            chTables.push({
              b0: Math.max(0, Math.trunc((chords[c].startSample || 0) / 64)),
              b1: Math.min(nBlocks, Math.trunc(((chords[c].endSample || 0) + 63) / 64)),
              cents: cArr,
              selfConsonant: selfConsonant
            });
          }

          // 2. Close gate immediately across any internally dissonant chord (7th/dim/b5 tension)
          for (var ci = 0; ci < chTables.length; ci++) {
            if (!chTables[ci].selfConsonant) {
              for (var cb = chTables[ci].b0; cb < chTables[ci].b1; cb++) gate[cb] = 0;
            }
          }

          // 3. Close gate across fast palm-chugs OR any lead/harmony note dissonant against the active chord!
          for (var ni = 0; ni < notes.length; ni++) {
            var ns = notes[ni];
            var nb0 = Math.max(0, Math.trunc((ns.startSample || 0) / 64));
            var nb1 = Math.min(nBlocks, Math.trunc(((ns.endSample || 0) + 63) / 64));
            if (ns.chugLock) {
              for (var kChug = nb0; kChug < nb1; kChug++) gate[kChug] = 0;
              continue;
            }
            var nc = Math.trunc(ns.centsTenths || 0);
            var hc = ns.harmCentsTenths !== undefined ? Math.trunc(ns.harmCentsTenths) : -1;
            for (var cj = 0; cj < chTables.length; cj++) {
              var ct = chTables[cj];
              var ov0 = Math.max(nb0, ct.b0);
              var ov1 = Math.min(nb1, ct.b1);
              if (ov0 >= ov1) continue;
              var allConsonant = true;
              for (var ti = 0; ti < ct.cents.length; ti++) {
                if (!isConsonantIntervalTenths(circCentsDist(nc, ct.cents[ti]))) {
                  allConsonant = false;
                  break;
                }
                if (hc >= 0 && !isConsonantIntervalTenths(circCentsDist(hc, ct.cents[ti]))) {
                  allConsonant = false;
                  break;
                }
              }
              if (!allConsonant) {
                for (var kb = ov0; kb < ov1; kb++) gate[kb] = 0;
              }
            }
          }
          return gate;
        }

        return {
          encode: function (pair) {
            var p = clampFieldPair(pair);
            return l02Ops.encodeFull(p[0], p[1], false).ops;
          },
          decode: function (opsArr) {
            return l02Ops.decodeFull(Array.isArray(opsArr) ? opsArr : [7]);
          },
          stepFwd: stepTensionContract,
          stepRev: stepTensionClimb,
          ops: {
            L01_BAND_UNITY_4: L01_BAND_UNITY_4,
            isConsonantIntervalTenths: isConsonantIntervalTenths,
            hasHarshSemitoneRub: hasHarshSemitoneRub,
            stepTensionContract: stepTensionContract,
            stepTensionClimb: stepTensionClimb,
            getOutroUnisonStabPulses: getOutroUnisonStabPulses,
            compileSongTensionOrbit: compileSongTensionOrbit,
            buildGuitar2CounterpointEvents: buildGuitar2CounterpointEvents,
            buildPhaserConsonanceGateMap: buildPhaserConsonanceGateMap
          },
          verify: function () {
            if (L01_BAND_UNITY_4[0] + L01_BAND_UNITY_4[1] + L01_BAND_UNITY_4[2] + L01_BAND_UNITY_4[3] !== 10000) return false;
            var mockPhrases = [
              { secKind: "intro", loud: false, pulses: 8, startPulse: 0 },
              { secKind: "intro", loud: false, pulses: 8, startPulse: 8 },
              { secKind: "verse1", loud: false, pulses: 8, startPulse: 16 },
              { secKind: "prechorus", loud: false, pulses: 8, startPulse: 24 },
              { secKind: "chorus2", loud: true, pulses: 8, startPulse: 32 },
              { secKind: "outro", loud: true, pulses: 8, startPulse: 40 },
              { secKind: "outro", loud: true, pulses: 8, startPulse: 48 }
            ];
            var orb = compileSongTensionOrbit(mockPhrases, [17, 12], "grunge_seattle", 2);
            if (orb.length !== 7) return false;
            if (orb[0].guitar2Mode !== "off" || orb[1].guitar2Mode !== "conjugate_answer" || !orb[0].bypassKeysLfoChorus) return false;
            if (orb[4].guitar2Mode !== "stereo_double_wall" || orb[4].crashRideMode === "none") return false;
            if (orb[5].outroStage !== "halftime_crash_tag" || orb[6].outroStage !== "unison_ritard_stabs") return false;
            var g2Clean = buildGuitar2CounterpointEvents({
              guitar2Mode: "conjugate_answer",
              durPulses: 8,
              pulseMs: 240,
              tonicTenths: 1470,
              chordStage: { rootNum: 1, rootDen: 1, minor: true }
            });
            if (g2Clean.length < 1 || g2Clean[0].pan !== 1) return false;
            // Verify consonance phaser gate blocks semitone 16:15 (1117 tenths) while allowing 3:2 fifth (7020 tenths)
            var gMap = buildPhaserConsonanceGateMap(
              19200,
              [
                { startSample: 0, endSample: 9600, centsTenths: 7020, chugLock: false },
                { startSample: 9600, endSample: 19200, centsTenths: 1117, chugLock: false }
              ],
              [{ startSample: 0, endSample: 19200, chordStage: { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } }],
              [{ phaserSectionEligible: true }, { phaserSectionEligible: true }],
              [{ startPulse: 0, pulses: 1 }, { startPulse: 1, pulses: 1 }],
              9600
            );
            return gMap[10] === 1 && gMap[200] === 0;
          }
        };
      }
    }, install_music_band_field);
  }

  install_music_band_field._dqfInstallId = "install_music_band_field";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_band_field);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_band_field: install_music_band_field };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
