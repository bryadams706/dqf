/* ============================================================================
 * src/rosetta_modifiers.js — Layer-3 Nonlinear Amp, Timber Room & [S31] Phrases
 *
 * Implements the Layer-3 post-instrument modifier & studio room tier above
 * src/rosetta_atoms.js (L0), src/rosetta_seeds.js (L1), and src/rosetta_bodies.js (L2):
 *   3A. dqf.l12_amp_cabinet     : [L12_EXT_4BAND] 4-band asymmetric 8:5 (1360:850)
 *                                 cold-clipper tube cushion, [S20] 8-tick B+ power
 *                                 rail sag, & speaker cabinet body + head-gap silk.
 *   3B. dqf.s26_timber_room     : Rosetta [S26] {226, 416, 626, 761} 4x4 orthogonal
 *                                 Householder studio timber room with 1-bit Phi_s
 *                                 parity remainder carry (0 negative-floor hum).
 *   3C. dqf.s31_band_turnaround : End-to-end L0->L1->L2->L3 full-band [S31] (4,4)
 *                                 5-pulse cadential turnaround composer combining
 *                                 driven chord stabs, kick+snare, bronze crash, and
 *                                 [S26] timber room glue.
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *             Closures == 0, SISO-Seams == 0.
 * ============================================================================ */
(function initDqfRosettaModifiersModule(root) {
  "use strict";
  function install_rosetta_modifiers(DQF) {
    var ONE_Q16 = 65536;
    var ONE_Q14 = 16384;
    var ONE_Q10 = 1024;
    var FULL_SCALE_24 = 8388607;
    var NOMINAL_PEAK_24 = 5600000;
    // Rosetta [KERNEL] & [L12_EXT_4BAND] thresholds in bps (out of 10000 == FULL_SCALE_24):
    //   2426 bps == (-4, 3)? | 3431 bps == (6, -4) | 4142 bps == (-1, 1)
    var BPS_2426 = 2426;
    var BPS_3431 = 3431;
    var BPS_4142 = 4142;
    function cleanZero(v) {
      return v === 0 ? 0 : v;
    }
    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }
    function measurePeakAbs(buf) {
      var n = buf && typeof buf.length === "number" ? buf.length : 0;
      var peak = 0;
      for (var i = 0; i < n; i++) {
        var av = Math.abs(Math.trunc(buf[i] || 0));
        if (av > peak) peak = av;
      }
      return peak;
    }
    function svfFreqQ10FromHz(oscOps, freqHzIn, sampleRateIn) {
      var sr = clampInt(sampleRateIn, 8000, 192000);
      var maxHz = Math.trunc((sr * 38) / 100);
      var hz = clampInt(freqHzIn, 40, maxHz);
      var tuned = oscOps.tuneRotor(hz * 10, sr);
      return clampInt(Math.trunc((tuned.wQ24 + 8192) / ONE_Q14), 6, 790);
    }
    function stepLinearResonatorQ10Into(sigIn, st2, fQ10, dampQ10) {
      var bp0 = st2[0];
      var lp0 = st2[1];
      var hp = sigIn - lp0 - Math.trunc((dampQ10 * bp0) / ONE_Q10);
      var bp1 = bp0 + Math.trunc((fQ10 * hp) / ONE_Q10);
      var lp1 = lp0 + Math.trunc((fQ10 * bp1) / ONE_Q10);
      st2[0] = cleanZero(bp1);
      st2[1] = cleanZero(lp1);
      return bp1;
    }
    // C^1-matched asymmetric 8:5 (1360:850) [L12_EXT_4BAND] cold-clipper tube cushion:
    //   - Inside [-negKnee .. +posKnee] (posKnee : negKnee == 8 : 5): 100% linear unity slope!
    //   - Outside knees: smooth rational compression knee + excess * knee / (knee + excess)
    //     generating warm even H2 triode harmonics with 0 hard-corner Nyquist buzz.
    function stepAsym85CushionSample(xIn, posKnee, negKnee, countRef) {
      if (xIn >= 0) {
        if (xIn <= posKnee) return xIn;
        countRef[0] += 1;
        var exPos = xIn - posKnee;
        var satSpanPos = Math.max(1024, NOMINAL_PEAK_24 - posKnee);
        return cleanZero(posKnee + Math.trunc((exPos * satSpanPos) / (satSpanPos + exPos)));
      }
      var mag = -xIn;
      if (mag <= negKnee) return xIn;
      countRef[0] += 1;
      var exNeg = mag - negKnee;
      var satSpanNeg = Math.max(1024, Math.trunc((NOMINAL_PEAK_24 * 5) / 8) - negKnee);
      return cleanZero(-(negKnee + Math.trunc((exNeg * satSpanNeg) / (satSpanNeg + exNeg))));
    }
    // ========================================================================
    // LAYER 3A: dqf.l12_amp_cabinet — [L12_EXT_4BAND] Tube Amp, [S20] Sag & Cab
    // ========================================================================
    var SCHEMA_AMP_CMD = {
      railA: { kind: "intVec", required: true, maxLen: 9600000 },
      railB: { kind: "intVec", maxLen: 9600000 },
      sampleRate: { kind: "int", min: 8000, max: 192000 },
      l12DriveBand: { kind: "int", min: 0, max: 3 },
      driveGainQ10: { kind: "int", min: 256, max: 4096 },
      svtSagQ10: { kind: "int", min: 0, max: 1024 },
      cabMode: { kind: "int", min: 0, max: 3 },
      midScoopQ10: { kind: "int", min: 0, max: 1024 },
      widthQ10: { kind: "int", min: 0, max: ONE_Q10 },
      quadOrbit: { kind: "int", min: 0, max: 1 }
    };
    var SCHEMA_Z2_BUS = {
      railA: { kind: "intVec", required: true, maxLen: 9600000 },
      railB: { kind: "intVec", maxLen: 9600000 },
      widthQ10: { kind: "int", min: 0, max: ONE_Q10 },
      fadeInSamples: { kind: "int", min: 0, max: 960000 },
      fadeOutSamples: { kind: "int", min: 0, max: 960000 },
      quadOrbit: { kind: "int", min: 0, max: 1 },
      cmdMeta: { kind: "frame" }
    };
    DQF.defineBrick({
      id: "dqf.l12_amp_cabinet",
      kind: "codec",
      pins: { in: "l12_amp_cmd", out: "z2_rail_bus" },
      requires: ["dqf.env_s20", "dqf.osc_rotor", "dqf.music_core"],
      doc: {
        summary: "Layer-3A nonlinear [L12_EXT_4BAND] asymmetric 8:5 cold-clipper tube amplifier, [S20] 8-tick B+ power-supply sag, and speaker cabinet contour (25W M-Cone 4x12, 8x10 SVT Bass, Open-Back Alnico 2x12) with 2-inch head-gap Nyquist silk.",
        in: "L12_AMP_CMD { frameTag: 'L12_AMP_CMD', railA, railB, sampleRate, l12DriveBand: 0..3, driveGainQ10, svtSagQ10, cabMode: 0..3, midScoopQ10, widthQ10, quadOrbit }",
        out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA, railB, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
        rosettaRef: ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S20", "S36", "S38"],
        guards: [
          "Guarantee strictly linear 0-waveshaping passthrough (nonlinearCount === 0) in Band 0 (l12DriveBand === 0, < 2426 bps).",
          "Enforce C^1-smooth 8:5 (1360:850) asymmetric knees in Bands 1..3 coupled to 8-tick [S20] B+ rail sag and z = -1 head-gap Nyquist smoothing ((y + prevY) / 2, CLASS-26).",
          "Reject Layer-1/Layer-2 vowel, pluck-node, or snare-wire keys at ingress via DQF.assertFrameContract (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "L12_AMP_CMD",
          railA: new Int32Array([0, 3200000, -3200000, 1600000]),
          railB: new Int32Array([0, 1100000, -1100000, 550000]),
          sampleRate: 48000,
          l12DriveBand: 2,
          driveGainQ10: 1536,
          svtSagQ10: 512,
          cabMode: 1,
          midScoopQ10: 512,
          widthQ10: 560,
          quadOrbit: 0
        };
      },
      create: function (ports) {
        var envOps = ports["dqf.env_s20"].ops;
        var oscOps = ports["dqf.osc_rotor"].ops;
        var coreOps = ports["dqf.music_core"].ops;
        function processAmpWithStats(cmdIn) {
          DQF.assertOrbitalPort("dqf.l12_amp_cabinet", cmdIn, "L12_AMP_CMD", SCHEMA_AMP_CMD);
          var srcA = cmdIn.railA;
          var srcB = cmdIn.railB;
          var n = srcA.length;
          var sr = cmdIn.sampleRate === undefined ? 48000 : cmdIn.sampleRate;
          var band = cmdIn.l12DriveBand === undefined ? 2 : cmdIn.l12DriveBand;
          var defGain = band === 0 ? 1024 : (band === 1 ? 1320 : (band === 2 ? 1920 : 2680));
          var driveGainQ10 = cmdIn.driveGainQ10 === undefined ? defGain : cmdIn.driveGainQ10;
          var sagQ10 = cmdIn.svtSagQ10 === undefined ? 512 : cmdIn.svtSagQ10;
          var cabMode = cmdIn.cabMode === undefined ? 1 : cmdIn.cabMode;
          var scoopQ10 = cmdIn.midScoopQ10 === undefined ? 512 : cmdIn.midScoopQ10;
          var widthQ10 = cmdIn.widthQ10 === undefined ? 560 : cmdIn.widthQ10;
          var quadOrbit = cmdIn.quadOrbit === undefined ? 0 : cmdIn.quadOrbit;
          var cmdMeta = {
            sampleRate: sr,
            l12DriveBand: band,
            driveGainQ10: driveGainQ10,
            svtSagQ10: sagQ10,
            cabMode: cabMode,
            midScoopQ10: scoopQ10
          };
          var outA = new Int32Array(n);
          var outB = new Int32Array(n);
          if (n === 0) {
            return {
              bus: {
                frameTag: "Z2_RAIL_BUS",
                railA: outA,
                railB: outB,
                widthQ10: widthQ10,
                fadeInSamples: 0,
                fadeOutSamples: 0,
                quadOrbit: quadOrbit,
                cmdMeta: cmdMeta
              },
              nonlinearCount: 0,
              maxLoadBps: 0,
              sagDipPermil: 0
            };
          }
          // [L12_EXT_4BAND] positive knee thresholds mapped from [2426, 3431, 4142] bps of FULL_SCALE_24, with 8:5 negative knee
          var posKnee = band === 1
            ? Math.trunc((FULL_SCALE_24 * BPS_4142) / 10000)
            : (band === 2 ? Math.trunc((FULL_SCALE_24 * BPS_3431) / 10000) : Math.trunc((FULL_SCALE_24 * BPS_2426) / 10000));
          var negKnee = Math.trunc((posKnee * 5) / 8);
          // Cabinet speaker poles tuned via dqf.osc_rotor (0 Math.sin!)
          var chestHz = cabMode === 2 ? 88 : (cabMode === 3 ? 165 : 128);
          var scoopHz = cabMode === 2 ? 340 : 520;
          var coneHz = cabMode === 2 ? 1450 : (cabMode === 3 ? 2850 : 2420);
          var fChestQ10 = svfFreqQ10FromHz(oscOps, chestHz, sr);
          var fScoopQ10 = svfFreqQ10FromHz(oscOps, scoopHz, sr);
          var fConeQ10 = svfFreqQ10FromHz(oscOps, coneHz, sr);
          var chestA = [0, 0], scoopA = [0, 0], coneA = [0, 0];
          var chestB = [0, 0], scoopB = [0, 0], coneB = [0, 0];
          var preHpA = 0, preHpB = 0;
          var silkLpA = 0, silkLpB = 0;
          var prevHeadA = 0, prevHeadB = 0;
          var dcAccA = 0, dcAccB = 0;
          // [S20] 8-tick B+ power-supply sag tracker (bPlusQ16 = 65536 at idle, dips under load and blooms back)
          var bPlusQ16 = ONE_Q16;
          var minBPlusQ16 = ONE_Q16;
          var dcPair2 = [0, 0];
          var s20Ticks = 0;
          var nlRef = [0];
          var maxLoadBps = 0;
          var hpAlpha = cabMode === 2 ? 6 : 16;
          var silkAlpha = cabMode === 2 ? 420 : (cabMode === 3 ? 780 : 660);
          for (var i = 0; i < n; i++) {
            var rawA = Math.trunc(srcA[i] || 0);
            var rawB = (srcB && i < srcB.length) ? Math.trunc(srcB[i] || 0) : 0;
            var loadNow = Math.trunc((Math.abs(rawA) * 10000) / FULL_SCALE_24);
            if (loadNow > maxLoadBps) maxLoadBps = loadNow;
            var shapedA = rawA;
            var shapedB = rawB;
            if (band > 0) {
              // Tighten sub-mud before tube grid so low fifths/octaves stay articulate
              preHpA = preHpA + Math.trunc(((rawA - preHpA) * hpAlpha) / ONE_Q10);
              preHpB = preHpB + Math.trunc(((rawB - preHpB) * hpAlpha) / ONE_Q10);
              var gridA = Math.trunc(((rawA - preHpA) * driveGainQ10) / ONE_Q10);
              var gridB = Math.trunc(((rawB - preHpB) * driveGainQ10) / ONE_Q10);
              // Update [S20] B+ rail sag every 64 samples
              if ((i & 63) === 0 && sagQ10 > 0) {
                if (s20Ticks >= 8) {
                  dcPair2[0] = 0;
                  dcPair2[1] = 0;
                  s20Ticks = 0;
                }
                var amp20 = clampInt(Math.trunc(Math.abs(gridA) / 450000), 0, 20);
                envOps.stepS20FwdInto(dcPair2, amp20);
                s20Ticks += 1;
                var demandQ16 = Math.min(14000, Math.trunc((Math.abs(dcPair2[0]) * sagQ10) / (320 * ONE_Q10)));
                var targetBPlus = ONE_Q16 - demandQ16;
                bPlusQ16 = bPlusQ16 > targetBPlus
                  ? (bPlusQ16 - Math.trunc((bPlusQ16 - targetBPlus) / 3))
                  : (bPlusQ16 + Math.trunc((targetBPlus - bPlusQ16) / 12));
                if (bPlusQ16 < minBPlusQ16) minBPlusQ16 = bPlusQ16;
              }
              var saggedPosKnee = Math.trunc((posKnee * bPlusQ16) / ONE_Q16);
              var saggedNegKnee = Math.trunc((negKnee * bPlusQ16) / ONE_Q16);
              shapedA = stepAsym85CushionSample(gridA, saggedPosKnee, saggedNegKnee, nlRef);
              shapedB = stepAsym85CushionSample(gridB, saggedPosKnee, saggedNegKnee, nlRef);
            } else {
              shapedA = Math.trunc((rawA * driveGainQ10) / ONE_Q10);
              shapedB = Math.trunc((rawB * driveGainQ10) / ONE_Q10);
            }
            if (cabMode > 0) {
              var cInA = Math.trunc(shapedA / 4);
              var cInB = Math.trunc(shapedB / 4);
              var chA = stepLinearResonatorQ10Into(cInA, chestA, fChestQ10, 320);
              var scA = stepLinearResonatorQ10Into(cInA, scoopA, fScoopQ10, 290);
              var cnA = stepLinearResonatorQ10Into(cInA, coneA, fConeQ10, 340);
              var chB = stepLinearResonatorQ10Into(cInB, chestB, fChestQ10, 320);
              var scB = stepLinearResonatorQ10Into(cInB, scoopB, fScoopQ10, 290);
              var cnB = stepLinearResonatorQ10Into(cInB, coneB, fConeQ10, 340);
              var chestGain = cabMode === 2 ? 920 : 520;
              var coneGain = cabMode === 3 ? 840 : 680;
              var eqA = shapedA + Math.trunc((chA * chestGain) / 256) - Math.trunc((scA * scoopQ10) / 256) + Math.trunc((cnA * coneGain) / 256);
              var eqB = shapedB + Math.trunc((chB * chestGain) / 256) - Math.trunc((scB * scoopQ10) / 256) + Math.trunc((cnB * coneGain) / 256);
              silkLpA = silkLpA + Math.trunc(((eqA - silkLpA) * silkAlpha) / ONE_Q10);
              silkLpB = silkLpB + Math.trunc(((eqB - silkLpB) * silkAlpha) / ONE_Q10);
              // Exact z = -1 head-gap Nyquist null ((cur + prev) / 2, CLASS-26) eliminates ultrasonic fizz spikes
              var hgA = Math.trunc((silkLpA + prevHeadA) / 2);
              var hgB = Math.trunc((silkLpB + prevHeadB) / 2);
              prevHeadA = silkLpA;
              prevHeadB = silkLpB;
              var dcRA = coreOps.stepDcBlockQ18(hgA, dcAccA);
              var dcRB = coreOps.stepDcBlockQ18(hgB, dcAccB);
              dcAccA = dcRA[1];
              dcAccB = dcRB[1];
              shapedA = dcRA[0];
              shapedB = dcRB[0];
            }
            outA[i] = cleanZero(shapedA);
            outB[i] = cleanZero(shapedB);
          }
          var sagDipPermil = cleanZero(Math.trunc(((ONE_Q16 - minBPlusQ16) * 1000) / ONE_Q16));
          return {
            bus: {
              frameTag: "Z2_RAIL_BUS",
              railA: outA,
              railB: outB,
              widthQ10: widthQ10,
              fadeInSamples: 0,
              fadeOutSamples: 0,
              quadOrbit: quadOrbit,
              cmdMeta: cmdMeta
            },
            nonlinearCount: nlRef[0],
            maxLoadBps: maxLoadBps,
            sagDipPermil: sagDipPermil
          };
        }
        function encodeAmp(cmdIn) {
          return processAmpWithStats(cmdIn).bus;
        }
        function decodeAmp(busIn) {
          DQF.assertOrbitalPort("dqf.l12_amp_cabinet", busIn, "Z2_RAIL_BUS", SCHEMA_Z2_BUS);
          var m = busIn.cmdMeta || {};
          return {
            frameTag: "L12_AMP_CMD",
            railA: busIn.railA,
            railB: busIn.railB || new Int32Array(busIn.railA.length),
            sampleRate: m.sampleRate === undefined ? 48000 : m.sampleRate,
            l12DriveBand: m.l12DriveBand === undefined ? 0 : m.l12DriveBand,
            driveGainQ10: m.driveGainQ10 === undefined ? 1024 : m.driveGainQ10,
            svtSagQ10: m.svtSagQ10 === undefined ? 0 : m.svtSagQ10,
            cabMode: m.cabMode === undefined ? 0 : m.cabMode,
            midScoopQ10: m.midScoopQ10 === undefined ? 0 : m.midScoopQ10,
            widthQ10: busIn.widthQ10 === undefined ? 560 : busIn.widthQ10,
            quadOrbit: busIn.quadOrbit === undefined ? 0 : busIn.quadOrbit
          };
        }
        function verifyAmp() {
          var n = 2048;
          var sigA = new Int32Array(n);
          var sigB = new Int32Array(n);
          for (var i = 0; i < n; i++) {
            var ph = i % 96;
            var tri = ph < 48 ? (ph * 200000 - 4800000) : ((96 - ph) * 200000 - 4800000);
            sigA[i] = tri;
            sigB[i] = Math.trunc(tri / 2);
          }
          // Band 0 + cabMode 0 must be strictly linear (0 waveshaped samples!)
          var clean = processAmpWithStats({
            frameTag: "L12_AMP_CMD",
            railA: sigA,
            railB: sigB,
            l12DriveBand: 0,
            driveGainQ10: 1024,
            cabMode: 0
          });
          if (clean.nonlinearCount !== 0 || clean.bus.railA[12] !== sigA[12]) return false;
          // Band 2 EL34 wall must engage asymmetric 8:5 cushion + [S20] B+ rail sag cleanly
          var driven = processAmpWithStats({
            frameTag: "L12_AMP_CMD",
            railA: sigA,
            railB: sigB,
            l12DriveBand: 2,
            driveGainQ10: 2048,
            svtSagQ10: 640,
            cabMode: 1
          });
          if (driven.nonlinearCount <= 0 || driven.sagDipPermil <= 0) return false;
          if (measurePeakAbs(driven.bus.railA) <= 500000) return false;
          var decDriven = decodeAmp(driven.bus);
          if (decDriven.railA.length !== n || decDriven.l12DriveBand !== 2 || decDriven.driveGainQ10 !== 2048) return false;
          var blocked = false;
          try {
            encodeAmp({ frameTag: "L12_AMP_CMD", railA: sigA, vowelStart: 0 });
          } catch (_) {
            blocked = true;
          }
          if (!blocked) return false;
          var blockedRange = false;
          try {
            encodeAmp({ frameTag: "L12_AMP_CMD", railA: sigA, l12DriveBand: 9 });
          } catch (eAmp) {
            blockedRange = (eAmp instanceof RangeError);
          }
          return blockedRange;
        }
        return {
          encode: encodeAmp,
          decode: decodeAmp,
          verify: verifyAmp,
          ops: {
            processAmpWithStats: processAmpWithStats
          }
        };
      }
    }, install_rosetta_modifiers);
    // ========================================================================
    // LAYER 3B: dqf.s26_timber_room — [S26] {226, 416, 626, 761} Timber Room
    // ========================================================================
    var SCHEMA_ROOM_CMD = {
      railA: { kind: "intVec", required: true, maxLen: 9600000 },
      railB: { kind: "intVec", maxLen: 9600000 },
      roomSizeQ10: { kind: "int", min: 512, max: 6144 },
      decayQ14: { kind: "int", min: 2048, max: 15800 },
      wetMixQ10: { kind: "int", min: 0, max: ONE_Q10 },
      woodDampQ10: { kind: "int", min: 128, max: 960 },
      preDelaySamples: { kind: "int", min: 0, max: 9600 },
      widthQ10: { kind: "int", min: 0, max: ONE_Q10 },
      quadOrbit: { kind: "int", min: 0, max: 1 }
    };
    DQF.defineBrick({
      id: "dqf.s26_timber_room",
      kind: "codec",
      pins: { in: "s26_room_cmd", out: "z2_rail_bus" },
      doc: {
        summary: "Layer-3B Rosetta [S26] {226, 416, 626, 761} 4x4 orthogonal Householder studio timber room & early-reflection space with 1-bit Phi_s parity remainder carry (0 negative-floor DC hum).",
        in: "S26_ROOM_CMD { frameTag: 'S26_ROOM_CMD', railA, railB, roomSizeQ10, decayQ14, wetMixQ10, woodDampQ10, preDelaySamples, widthQ10, quadOrbit }",
        out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA, railB, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
        rosettaRef: ["KERNEL", "L01", "L10_EXT_QUAD4", "L12", "S20", "S26"],
        guards: [
          "Derive the 4 timber wall reflection delays from [S26] {241, 401, 601, 761} + Twist_64 [-15, +15, +25, 0] == {226, 416, 626, 761} scaled by roomSizeQ10.",
          "Conserve odd reflection sums via 1-bit Phi_s remainder carry (2 * sHalf + remH === sum4) with trunc-toward-zero decay so room tails settle to exact #@(0, 0).",
          "Guarantee 0-LSB dry passthrough when wetMixQ10 === 0 and reject foreign instrument keys at ingress (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "S26_ROOM_CMD",
          railA: new Int32Array([2000000, 0, 0, 0]),
          railB: new Int32Array([800000, 0, 0, 0]),
          roomSizeQ10: 2048,
          decayQ14: 11800,
          wetMixQ10: 240,
          woodDampQ10: 620,
          preDelaySamples: 384,
          widthQ10: 600,
          quadOrbit: 0
        };
      },
      create: function () {
        var S26_BASE_4 = [226, 416, 626, 761];
        function applyTimberRoom(cmdIn) {
          DQF.assertOrbitalPort("dqf.s26_timber_room", cmdIn, "S26_ROOM_CMD", SCHEMA_ROOM_CMD);
          var srcA = cmdIn.railA;
          var srcB = cmdIn.railB;
          var n = srcA.length;
          var roomSizeQ10 = cmdIn.roomSizeQ10 === undefined ? 2048 : cmdIn.roomSizeQ10;
          var decayQ14 = cmdIn.decayQ14 === undefined ? 11800 : cmdIn.decayQ14;
          var wetMixQ10 = cmdIn.wetMixQ10 === undefined ? 240 : cmdIn.wetMixQ10;
          var woodDampQ10 = cmdIn.woodDampQ10 === undefined ? 620 : cmdIn.woodDampQ10;
          var preDelay = cmdIn.preDelaySamples === undefined ? 384 : cmdIn.preDelaySamples;
          var widthQ10 = cmdIn.widthQ10 === undefined ? 600 : cmdIn.widthQ10;
          var quadOrbit = cmdIn.quadOrbit === undefined ? 0 : cmdIn.quadOrbit;
          var cmdMeta = {
            roomSizeQ10: roomSizeQ10,
            decayQ14: decayQ14,
            wetMixQ10: wetMixQ10,
            woodDampQ10: woodDampQ10,
            preDelaySamples: preDelay
          };
          var outA = new Int32Array(n);
          var outB = new Int32Array(n);
          if (n === 0) {
            return {
              frameTag: "Z2_RAIL_BUS",
              railA: outA,
              railB: outB,
              widthQ10: widthQ10,
              fadeInSamples: 0,
              fadeOutSamples: 0,
              quadOrbit: quadOrbit,
              cmdMeta: cmdMeta
            };
          }
          if (wetMixQ10 === 0) {
            for (var c = 0; c < n; c++) {
              outA[c] = cleanZero(Math.trunc(srcA[c] || 0));
              outB[c] = (srcB && c < srcB.length) ? cleanZero(Math.trunc(srcB[c] || 0)) : 0;
            }
            return {
              frameTag: "Z2_RAIL_BUS",
              railA: outA,
              railB: outB,
              widthQ10: widthQ10,
              fadeInSamples: 0,
              fadeOutSamples: 0,
              quadOrbit: quadOrbit,
              cmdMeta: cmdMeta
            };
          }
          var dLens = [
            Math.max(64, Math.trunc((S26_BASE_4[0] * roomSizeQ10) / ONE_Q10)),
            Math.max(96, Math.trunc((S26_BASE_4[1] * roomSizeQ10) / ONE_Q10)),
            Math.max(128, Math.trunc((S26_BASE_4[2] * roomSizeQ10) / ONE_Q10)),
            Math.max(160, Math.trunc((S26_BASE_4[3] * roomSizeQ10) / ONE_Q10))
          ];
          var lines = [
            new Int32Array(dLens[0]),
            new Int32Array(dLens[1]),
            new Int32Array(dLens[2]),
            new Int32Array(dLens[3])
          ];
          var ptrs = [0, 0, 0, 0];
          var preLen = Math.max(1, preDelay);
          var preBufA = new Int32Array(preLen);
          var preBufB = new Int32Array(preLen);
          var prePtr = 0;
          var wallLp = [0, 0, 0, 0];
          var remH = 0;
          var keepWood = ONE_Q10 - woodDampQ10;
          var dryMixQ10 = ONE_Q10 - Math.trunc(wetMixQ10 / 4);
          for (var i = 0; i < n; i++) {
            var dryA = Math.trunc(srcA[i] || 0);
            var dryB = (srcB && i < srcB.length) ? Math.trunc(srcB[i] || 0) : 0;
            var feedA = dryA;
            var feedB = dryB;
            if (preDelay > 0) {
              feedA = preBufA[prePtr];
              feedB = preBufB[prePtr];
              preBufA[prePtr] = dryA;
              preBufB[prePtr] = dryB;
              prePtr = (prePtr + 1) % preLen;
            }
            for (var b = 0; b < 4; b++) {
              var rawW = lines[b][ptrs[b]];
              wallLp[b] = Math.trunc((rawW * woodDampQ10 + wallLp[b] * keepWood) / ONE_Q10);
            }
            // 4x4 Householder reflection with 1-bit Phi_s parity remainder carry
            var sum4 = wallLp[0] + wallLp[1] + wallLp[2] + wallLp[3] + remH;
            var nextRemH = ((sum4 % 2) + 2) % 2;
            var sHalf = (sum4 - nextRemH) / 2;
            remH = nextRemH;
            var r0 = wallLp[0] - sHalf;
            var r1 = wallLp[1] - sHalf;
            var r2 = wallLp[2] - sHalf;
            var r3 = wallLp[3] - sHalf;
            var inA = Math.trunc(feedA / 2);
            var inB = Math.trunc(feedB / 2);
            lines[0][ptrs[0]] = Math.trunc(((r1 + inA) * decayQ14) / ONE_Q14);
            lines[1][ptrs[1]] = Math.trunc(((-r2 + inB) * decayQ14) / ONE_Q14);
            lines[2][ptrs[2]] = Math.trunc(((r3 - inA) * decayQ14) / ONE_Q14);
            lines[3][ptrs[3]] = Math.trunc(((-r0 - inB) * decayQ14) / ONE_Q14);
            for (var p = 0; p < 4; p++) {
              ptrs[p] = (ptrs[p] + 1) % dLens[p];
            }
            // Coupled (226, 626) mid reflections & (416, 761) Galois side reflections
            var wetA = wallLp[0] + wallLp[2];
            var wetB = wallLp[1] - wallLp[3];
            outA[i] = cleanZero(Math.trunc((dryA * dryMixQ10 + wetA * wetMixQ10) / ONE_Q10));
            outB[i] = cleanZero(Math.trunc((dryB * dryMixQ10 + wetB * wetMixQ10) / ONE_Q10));
          }
          return {
            frameTag: "Z2_RAIL_BUS",
            railA: outA,
            railB: outB,
            widthQ10: widthQ10,
            fadeInSamples: 0,
            fadeOutSamples: 0,
            quadOrbit: quadOrbit,
            cmdMeta: cmdMeta
          };
        }
        function decodeTimberRoom(busIn) {
          DQF.assertOrbitalPort("dqf.s26_timber_room", busIn, "Z2_RAIL_BUS", SCHEMA_Z2_BUS);
          var m = busIn.cmdMeta || {};
          return {
            frameTag: "S26_ROOM_CMD",
            railA: busIn.railA,
            railB: busIn.railB || new Int32Array(busIn.railA.length),
            roomSizeQ10: m.roomSizeQ10 === undefined ? 2048 : m.roomSizeQ10,
            decayQ14: m.decayQ14 === undefined ? 11800 : m.decayQ14,
            wetMixQ10: m.wetMixQ10 === undefined ? 0 : m.wetMixQ10,
            woodDampQ10: m.woodDampQ10 === undefined ? 620 : m.woodDampQ10,
            preDelaySamples: m.preDelaySamples === undefined ? 0 : m.preDelaySamples,
            widthQ10: busIn.widthQ10 === undefined ? 600 : busIn.widthQ10,
            quadOrbit: busIn.quadOrbit === undefined ? 0 : busIn.quadOrbit
          };
        }
        function verifyTimberRoom() {
          var n = 12000;
          var impA = new Int32Array(n);
          var impB = new Int32Array(n);
          impA[0] = 4000000;
          impB[0] = -2000000;
          // 0-LSB dry passthrough when wetMixQ10 === 0
          var dry = applyTimberRoom({
            frameTag: "S26_ROOM_CMD",
            railA: impA,
            railB: impB,
            wetMixQ10: 0
          });
          if (dry.railA[0] !== 4000000 || dry.railA[400] !== 0) return false;
          // Impulse wakes [S26] timber reflections and decays to exact #@(0, 0) silence (0 -1 floor hum!)
          var room = applyTimberRoom({
            frameTag: "S26_ROOM_CMD",
            railA: impA,
            railB: impB,
            roomSizeQ10: 1024,
            decayQ14: 9600,
            wetMixQ10: 512,
            preDelaySamples: 64
          });
          var earlyRefl = measurePeakAbs(room.railA.subarray(200, 1800));
          var settledTail = measurePeakAbs(room.railA.subarray(11500, 12000));
          if (earlyRefl <= 0 || settledTail !== 0) return false;
          var decRoom = decodeTimberRoom(room);
          if (decRoom.railA.length !== n || decRoom.roomSizeQ10 !== 1024 || decRoom.wetMixQ10 !== 512) return false;
          var blocked = false;
          try {
            applyTimberRoom({ frameTag: "S26_ROOM_CMD", railA: impA, pluckNode: 5 });
          } catch (_) {
            blocked = true;
          }
          if (!blocked) return false;
          var blockedRange = false;
          try {
            applyTimberRoom({ frameTag: "S26_ROOM_CMD", railA: impA, decayQ14: 99999 });
          } catch (eRm) {
            blockedRange = (eRm instanceof RangeError);
          }
          return blockedRange;
        }
        return {
          encode: applyTimberRoom,
          decode: decodeTimberRoom,
          verify: verifyTimberRoom,
          ops: {
            S26_BASE_4: S26_BASE_4,
            applyTimberRoom: applyTimberRoom
          }
        };
      }
    }, install_rosetta_modifiers);
    // ========================================================================
    // LAYER 3C: dqf.s31_band_turnaround — Full L0->L1->L2->L3 [S31] (4,4) Phrase
    // ========================================================================
    // Two Rosetta [S31] (CRC_v2, D_snap) == (4, 4) 5-pulse cadential funnels landing on 1:1 tonic:
    var S31_FUNNELS_2 = [
      // 0: Rock Cadence Funnel (9:7 -> 7:5 -> 4:3 -> 3:2 -> 1:1)
      [[9, 7], [7, 5], [4, 3], [3, 2], [1, 1]],
      // 1: Minor Intruder Funnel (6:5 -> 4:3 -> 7:6 -> 5:4 -> 1:1)
      [[6, 5], [4, 3], [7, 6], [5, 4], [1, 1]]
    ];
    var SCHEMA_TURN_CMD = {
      rootFreqTenths: { kind: "int", min: 360, max: 4400 },
      funnelId: { kind: "int", min: 0, max: 1 },
      pulseSamples: { kind: "int", min: 1200, max: 48000 },
      sampleRate: { kind: "int", min: 8000, max: 192000 },
      l12DriveBand: { kind: "int", min: 0, max: 3 },
      roomMixQ10: { kind: "int", min: 0, max: 768 },
      widthQ10: { kind: "int", min: 0, max: ONE_Q10 }
    };
    DQF.defineBrick({
      id: "dqf.s31_band_turnaround",
      kind: "codec",
      pins: { in: "s31_turnaround_cmd", out: "z2_rail_bus" },
      requires: [
        "z2.p0_quadrature",
        "dqf.poly_string_deck",
        "dqf.drum_shell_snare_l2",
        "dqf.bronze_cymbal_l2",
        "dqf.l12_amp_cabinet",
        "dqf.s26_timber_room"
      ],
      doc: {
        summary: "Layer-3C end-to-end L0->L1->L2->L3 full-band [S31] (4, 4) 5-pulse cadential turnaround composer combining driven polyphonic guitar stabs, kick + sympathetic-wire birch snare, B20 crash/hat, and [S26] timber room glue.",
        in: "S31_TURNAROUND_CMD { frameTag: 'S31_TURNAROUND_CMD', rootFreqTenths, funnelId: 0..1, pulseSamples, sampleRate, l12DriveBand: 0..3, roomMixQ10, widthQ10 }",
        out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA, railB, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
        rosettaRef: ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S20", "S26", "S31", "S38"],
        guards: [
          "Drive 5-pulse turnaround chord roots strictly along Rosetta [S31] (CRC_v2, D_snap) == (4, 4) commutation ratios resolving to 1:1 tonic on Pulse 5.",
          "Keep guitar, drum shell, and bronze cymbal voices isolated in Layer 2 before routing guitar through dqf.l12_amp_cabinet and uniting stems in dqf.s26_timber_room.",
          "Sum 3 ensemble stems with isqrt53 L2 energy scaling and reject foreign keys via DQF.assertFrameContract (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "S31_TURNAROUND_CMD",
          rootFreqTenths: 824,
          funnelId: 0,
          pulseSamples: 7200,
          sampleRate: 48000,
          l12DriveBand: 2,
          roomMixQ10: 220,
          widthQ10: 620
        };
      },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var polyStr = ports["dqf.poly_string_deck"].ops;
        var drumL2 = ports["dqf.drum_shell_snare_l2"].ops;
        var cymL2 = ports["dqf.bronze_cymbal_l2"].ops;
        var ampL3 = ports["dqf.l12_amp_cabinet"].ops;
        var roomL3 = ports["dqf.s26_timber_room"].ops;
        function renderBandTurnaround(cmdIn) {
          DQF.assertOrbitalPort("dqf.s31_band_turnaround", cmdIn, "S31_TURNAROUND_CMD", SCHEMA_TURN_CMD);
          var sr = cmdIn.sampleRate === undefined ? 48000 : cmdIn.sampleRate;
          var rootFT = cmdIn.rootFreqTenths === undefined ? 824 : cmdIn.rootFreqTenths;
          var funnelId = cmdIn.funnelId === undefined ? 0 : cmdIn.funnelId;
          var pulseSmp = cmdIn.pulseSamples === undefined ? 7200 : cmdIn.pulseSamples;
          var driveBand = cmdIn.l12DriveBand === undefined ? 2 : cmdIn.l12DriveBand;
          var roomMix = cmdIn.roomMixQ10 === undefined ? 220 : cmdIn.roomMixQ10;
          var widthQ10 = cmdIn.widthQ10 === undefined ? 620 : cmdIn.widthQ10;
          // 4 tight cadential pulses + final double-length tonic resolution ring-out
          var totalLen = pulseSmp * 6;
          var gtrDryA = new Int32Array(totalLen);
          var gtrDryB = new Int32Array(totalLen);
          var drmA = new Int32Array(totalLen);
          var drmB = new Int32Array(totalLen);
          var cymA = new Int32Array(totalLen);
          var cymB = new Int32Array(totalLen);
          var funnel = S31_FUNNELS_2[funnelId];
          var kickHit = drumL2.renderDrumShellSnareL2({
            frameTag: "DRUM_SHELL_CMD",
            drumKind: 0,
            freqTenths: 580,
            nSamples: Math.min(totalLen, pulseSmp * 2),
            sampleRate: sr,
            wireMixQ10: 0,
            rimshotQ10: 160
          });
          var snareHit = drumL2.renderDrumShellSnareL2({
            frameTag: "DRUM_SHELL_CMD",
            drumKind: 1,
            freqTenths: 1850,
            nSamples: Math.min(totalLen, pulseSmp * 2),
            sampleRate: sr,
            wireMixQ10: 760,
            rimshotQ10: 620
          });
          var hatChick = cymL2.renderBronzeCymbalL2({
            frameTag: "BRONZE_CYMBAL_CMD",
            articKind: 0,
            nSamples: Math.min(totalLen, pulseSmp),
            sampleRate: sr
          });
          var crashHit = cymL2.renderBronzeCymbalL2({
            frameTag: "BRONZE_CYMBAL_CMD",
            articKind: 3,
            nSamples: Math.min(totalLen, pulseSmp * 2),
            sampleRate: sr
          });
          for (var p = 0; p < 5; p++) {
            var onset = p * pulseSmp;
            var dur = p === 4 ? (pulseSmp * 2) : pulseSmp;
            var ratio = funnel[p];
            var stepFT = Math.trunc((rootFT * ratio[0]) / ratio[1]);
            var chordStab = polyStr.renderPolyStringDeck({
              frameTag: "POLY_STRING_CMD",
              rootFreqTenths: stepFT,
              chordId: p === 4 ? 1 : 0,
              nSamples: dur,
              sampleRate: sr,
              rakeSamples: p === 4 ? 280 : 120,
              strumDir: (p & 1) === 0 ? 1 : -1,
              voicingMode: 1
            });
            for (var gi = 0; gi < dur && (onset + gi) < totalLen; gi++) {
              gtrDryA[onset + gi] += chordStab.railA[gi];
              gtrDryB[onset + gi] += chordStab.railB[gi];
            }
            // Kick on pulses 0, 2, 4; Birch snare crack on backbeat pulses 1, 3
            var dSrc = (p === 1 || p === 3) ? snareHit : kickHit;
            var dLim = Math.min(dSrc.railA.length, totalLen - onset);
            for (var di = 0; di < dLim; di++) {
              drmA[onset + di] += dSrc.railA[di];
              drmB[onset + di] += dSrc.railB[di];
            }
            // Crash accent on final tonic resolution (p === 4) & Pulse 0; closed hi-hat on inner pulses
            var cSrc = (p === 0 || p === 4) ? crashHit : hatChick;
            var cGain = p === 4 ? 780 : 480;
            var cLim = Math.min(cSrc.railA.length, totalLen - onset);
            for (var ci = 0; ci < cLim; ci++) {
              cymA[onset + ci] += Math.trunc((cSrc.railA[ci] * cGain) / ONE_Q10);
              cymB[onset + ci] += Math.trunc((cSrc.railB[ci] * cGain) / ONE_Q10);
            }
          }
          // Route polyphonic guitar bus through Layer-3A [L12_EXT_4BAND] EL34 amp & 4x12 cabinet
          var gtrAmp = ampL3.processAmpWithStats({
            frameTag: "L12_AMP_CMD",
            railA: gtrDryA,
            railB: gtrDryB,
            sampleRate: sr,
            l12DriveBand: driveBand,
            svtSagQ10: 540,
            cabMode: 1,
            widthQ10: widthQ10
          }).bus;
          // L2-balanced 3-stem ensemble sum (16384 / sqrt(3) == 9459)
          var sqrt3Q10 = z2Ops.isqrt53(3 * 1048576);
          var l2MixQ14 = Math.trunc((ONE_Q14 * ONE_Q10) / Math.max(ONE_Q10, sqrt3Q10));
          var mixA = new Int32Array(totalLen);
          var mixB = new Int32Array(totalLen);
          for (var m = 0; m < totalLen; m++) {
            var sA = gtrAmp.railA[m] + drmA[m] + Math.trunc((cymA[m] * 720) / ONE_Q10);
            var sB = gtrAmp.railB[m] + Math.trunc(drmB[m] / 2) + cymB[m];
            mixA[m] = cleanZero(Math.trunc((sA * l2MixQ14) / ONE_Q14));
            mixB[m] = cleanZero(Math.trunc((sB * l2MixQ14) / ONE_Q14));
          }
          // Glue ensemble inside Layer-3B [S26] {226, 416, 626, 761} studio timber room
          var roomOut = roomL3.applyTimberRoom({
            frameTag: "S26_ROOM_CMD",
            railA: mixA,
            railB: mixB,
            roomSizeQ10: 1920,
            decayQ14: 11200,
            wetMixQ10: roomMix,
            woodDampQ10: 640,
            preDelaySamples: Math.min(480, Math.trunc(sr / 110)),
            widthQ10: widthQ10,
            quadOrbit: 0
          });
          return {
            frameTag: "Z2_RAIL_BUS",
            railA: roomOut.railA,
            railB: roomOut.railB,
            widthQ10: widthQ10,
            fadeInSamples: 0,
            fadeOutSamples: 0,
            quadOrbit: 0,
            cmdMeta: {
              rootFreqTenths: rootFT,
              funnelId: funnelId,
              pulseSamples: pulseSmp,
              sampleRate: sr,
              l12DriveBand: driveBand,
              roomMixQ10: roomMix
            }
          };
        }
        function decodeBandTurnaround(busIn) {
          DQF.assertOrbitalPort("dqf.s31_band_turnaround", busIn, "Z2_RAIL_BUS", SCHEMA_Z2_BUS);
          var n = busIn.railA.length;
          var m = busIn.cmdMeta || {};
          return {
            frameTag: "S31_TURNAROUND_CMD",
            rootFreqTenths: m.rootFreqTenths === undefined ? 824 : m.rootFreqTenths,
            funnelId: m.funnelId === undefined ? 0 : m.funnelId,
            pulseSamples: m.pulseSamples === undefined ? Math.max(1200, Math.trunc(n / 6)) : m.pulseSamples,
            sampleRate: m.sampleRate === undefined ? 48000 : m.sampleRate,
            l12DriveBand: m.l12DriveBand === undefined ? 2 : m.l12DriveBand,
            roomMixQ10: m.roomMixQ10 === undefined ? 220 : m.roomMixQ10,
            widthQ10: busIn.widthQ10 === undefined ? 620 : busIn.widthQ10
          };
        }
        function verifyBandTurnaround() {
          var pSmp = DQF.isVerifyPass && DQF.isVerifyPass() ? 1400 : 4800;
          var bus = renderBandTurnaround({
            frameTag: "S31_TURNAROUND_CMD",
            rootFreqTenths: 824,
            funnelId: 0,
            pulseSamples: pSmp,
            sampleRate: 48000,
            l12DriveBand: 2,
            roomMixQ10: 220
          });
          if (!bus || bus.railA.length !== pSmp * 6) return false;
          // Verify all 5 cadential pulses fire with healthy ensemble energy
          for (var p = 0; p < 5; p++) {
            var segPeak = measurePeakAbs(bus.railA.subarray(p * pSmp, (p + 1) * pSmp));
            if (segPeak < 400000) return false;
          }
          var decTurn = decodeBandTurnaround(bus);
          if (decTurn.pulseSamples !== pSmp || decTurn.rootFreqTenths !== 824 || decTurn.roomMixQ10 !== 220) return false;
          var blocked = false;
          try {
            renderBandTurnaround({ frameTag: "S31_TURNAROUND_CMD", rootFreqTenths: 824, vowelStart: 1 });
          } catch (_) {
            blocked = true;
          }
          if (!blocked) return false;
          var blockedRange = false;
          try {
            renderBandTurnaround({ frameTag: "S31_TURNAROUND_CMD", rootFreqTenths: 824, funnelId: 5 });
          } catch (eTurn) {
            blockedRange = (eTurn instanceof RangeError);
          }
          return blockedRange;
        }
        return {
          encode: renderBandTurnaround,
          decode: decodeBandTurnaround,
          verify: verifyBandTurnaround,
          ops: {
            S31_FUNNELS_2: S31_FUNNELS_2,
            renderBandTurnaround: renderBandTurnaround
          }
        };
      }
    }, install_rosetta_modifiers);
  }
  install_rosetta_modifiers._dqfInstallId = "install_rosetta_modifiers";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_rosetta_modifiers);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_rosetta_modifiers(root.DQF);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_rosetta_modifiers: install_rosetta_modifiers };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
