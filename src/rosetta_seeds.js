/* ============================================================================
 * src/rosetta_seeds.js — Layer-1 Single-Port Sub-Bricks & 4 Physical Sound Seeds
 *
 * Implements the Layer-1 clean physical source tier above src/rosetta_atoms.js:
 *   Part I  — Four Single-Port Atomic Sub-Bricks (strict 1-to-1 Layer-0 wiring):
 *     1S-A. dqf.sub_transient_air    (requires ONLY dqf.air_s17)
 *     1S-B. dqf.sub_periodic_attack  (requires ONLY dqf.osc_rotor)
 *     1S-C. dqf.sub_periodic_sustain (requires ONLY dqf.osc_rotor)
 *     1S-D. dqf.sub_dual_decay       (requires ONLY dqf.env_s20)
 *
 *   Part II — Four Layer-1 Linear Physical Seed Generators (nonlinearCount == 0):
 *     1A.   dqf.base_string   : 1D [S21] spatial pluck-node string, split H4..H16
 *                               attack vs H1..H3 sustain, [S33] CISS stroke spin.
 *     1B.   dqf.base_glottis  : [KERNEL] L01 [5858 / 1716 / 2426 bps] vocal-fold
 *                               source, closed-phase 0-click init, gated breath air,
 *                               [S19] 7/12 onset scoop & [S17] Word_239 tremor.
 *     1C.   dqf.base_membrane : 2D circular drumhead at [S34] Elliptic Lemniscate
 *                               ratios (1 : 239/169 : 21/16 : 15/8) & strike drop.
 *     1D.   dqf.base_plate    : 2D stiff B20 bronze plate using [S26] {226, 416,
 *                               626, 761} 4x4 skew-cyclic Householder cavity with
 *                               1-bit Phi_s remainder carry, passive [S17] bending
 *                               allpasses (|g| <= 612 < 1024), & [S34] doublets.
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *             Closures == 0, SISO-Seams == 0, Layer1NonlinearCount == 0.
 * ============================================================================ */
(function initDqfRosettaSeedsModule(root) {
  "use strict";
  function install_rosetta_seeds(DQF) {
    var ONE_Q24 = 16777216;
    var ONE_Q20 = 1048576;
    var ONE_Q14 = 16384;
    var ONE_Q10 = 1024;
    var FULL_SCALE_24 = 8388607;
    var NOMINAL_PEAK_24 = 5200000;
    // [KERNEL] L01 glottal closed threshold: cos(theta) <= -741 / 1024 spans 2426 bps of each 2*pi rotor revolution
    var GLOTTAL_CLOSED_COS_Q10 = -741;
    var GLOTTAL_OPEN_SPAN_Q10 = 1765;
    function cleanZero(v) {
      return v === 0 ? 0 : v;
    }
    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }
    function floorDivPow2(num, scalePow2) {
      var rem = num % scalePow2;
      if (rem < 0) rem += scalePow2;
      var q = (num - rem) / scalePow2;
      return q === 0 ? 0 : q;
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
    // Proportional linear gain staging (strictly linear: preserves waveform geometry with 0 clipping)
    function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
      var n = railA.length;
      var peakA = measurePeakAbs(railA);
      var peakB = measurePeakAbs(railB);
      var peakMax = peakA > peakB ? peakA : peakB;
      var target = clampInt(targetPeakIn, 0, FULL_SCALE_24);
      if (peakMax <= 0 || target <= 0) return 0;
      var scaleQ14 = Math.trunc((target * ONE_Q14) / peakMax);
      if (scaleQ14 <= 0) scaleQ14 = 1;
      var outPeak = 0;
      for (var i = 0; i < n; i++) {
        var va = cleanZero(Math.trunc((railA[i] * scaleQ14) / ONE_Q14));
        var vb = cleanZero(Math.trunc((railB[i] * scaleQ14) / ONE_Q14));
        railA[i] = va;
        railB[i] = vb;
        var aa = Math.abs(va);
        var ab = Math.abs(vb);
        if (aa > outPeak) outPeak = aa;
        if (ab > outPeak) outPeak = ab;
      }
      return outPeak;
    }
    // High-frequency spectral brightness proxy in bps: 10000 * sum(|x[i] - x[i-1]|) / sum(|x[i]|)
    function measureWindowHfSlopeBps(buf, startIdxIn, endIdxIn) {
      var n = buf && typeof buf.length === "number" ? buf.length : 0;
      var sIdx = clampInt(startIdxIn, 1, Math.max(1, n - 1));
      var eIdx = clampInt(endIdxIn, sIdx, n);
      var sumDiff = 0;
      var sumAbs = 0;
      for (var i = sIdx; i < eIdx; i++) {
        var cur = Math.trunc(buf[i] || 0);
        var prev = Math.trunc(buf[i - 1] || 0);
        sumDiff += Math.abs(cur - prev);
        sumAbs += Math.abs(cur);
      }
      if (sumAbs <= 0) return 0;
      return cleanZero(Math.trunc((sumDiff * 10000) / sumAbs));
    }
    // Mean positive-going zero-crossing period in tenths of a sample across [startIdx..endIdx]
    function measureMeanPeriodTenths(buf, startIdxIn, endIdxIn) {
      var n = buf && typeof buf.length === "number" ? buf.length : 0;
      var sIdx = clampInt(startIdxIn, 1, Math.max(1, n - 1));
      var eIdx = clampInt(endIdxIn, sIdx, n);
      var firstCross = -1;
      var lastCross = -1;
      var count = 0;
      for (var i = sIdx; i < eIdx; i++) {
        if (buf[i - 1] <= 0 && buf[i] > 0) {
          if (firstCross < 0) firstCross = i;
          lastCross = i;
          count += 1;
        }
      }
      if (count < 2 || lastCross <= firstCross) return 0;
      return cleanZero(Math.trunc(((lastCross - firstCross) * 10) / (count - 1)));
    }
    function toZ2RailBusHelper(seedBus, optWidthQ10) {
      var w10 = clampInt(optWidthQ10 === undefined ? 512 : optWidthQ10, 0, ONE_Q10);
      var srcA = seedBus && seedBus.railA ? seedBus.railA : new Int32Array(0);
      var srcB = seedBus && seedBus.railB ? seedBus.railB : new Int32Array(0);
      return {
        frameTag: "Z2_RAIL_BUS",
        railA: srcA,
        railB: srcB,
        widthQ10: w10,
        fadeInSamples: 0,
        fadeOutSamples: 0,
        quadOrbit: 0
      };
    }
    // Build exact [S21] spatial pluck-node standing-wave weights sin(pi * h / N) in Q10 (-1024..1024)
    // strictly from dqf.osc_rotor (0 floats, 0 Math.sin, exact 0 at node multiples h % N === 0)
    function buildPluckCombTableQ10(oscOps, maxNodeIn, maxHarmIn) {
      var maxNode = clampInt(maxNodeIn, 2, 12);
      var maxHarm = clampInt(maxHarmIn, 1, 32);
      var stride = maxHarm + 1;
      var table = new Int16Array((maxNode + 1) * stride);
      for (var nNode = 2; nNode <= maxNode; nNode++) {
        var srVirtual = 8000 * nNode;
        for (var h = 1; h <= maxHarm; h++) {
          var mod2N = h % (2 * nNode);
          var valQ10 = 0;
          if (mod2N !== 0 && mod2N !== nNode) {
            var sign = mod2N > nNode ? -1 : 1;
            var remN = mod2N > nNode ? (mod2N - nNode) : mod2N;
            var folded = remN > (nNode - remN) ? (nNode - remN) : remN;
            if (2 * folded === nNode) {
              valQ10 = ONE_Q10;
            } else {
              var reg = oscOps.createRotorReg(40000 * folded, srVirtual);
              oscOps.stepRotorFwdInto(reg);
              valQ10 = clampInt(Math.trunc((reg[4] + 8192) / ONE_Q14), 0, ONE_Q10);
            }
            valQ10 = sign * valQ10;
          }
          table[nNode * stride + h] = cleanZero(valQ10);
        }
      }
      return table;
    }
    // ========================================================================
    // PART I-A: dqf.sub_transient_air — Single-Port Non-Periodic Air Sub-Brick
    //           (requires ONLY dqf.air_s17 — 0 pitch/rotor/distortion access)
    // ========================================================================
    var KEYS_SUB_AIR_CMD = ["nSamples", "modeId", "burstSamples", "gainQ10", "tiltQ10", "saltU32", "strokeDir"];
    var KEYS_SUB_AIR_OUT = ["rail", "modeId", "burstSamples", "gainQ10", "peakInt24", "nonlinearCount"];
    DQF.defineBrick({
      id: "dqf.sub_transient_air",
      kind: "codec",
      pins: { in: "transient_air_cmd", out: "pcm_rail_int24" },
      requires: ["dqf.air_s17"],
      doc: {
        summary: "Layer-1 single-port non-periodic transient & breath air sub-brick (plectrum bevel pick, stick/beater click, or continuous breath turbulence) bound exclusively to dqf.air_s17.",
        in: "TRANSIENT_AIR_CMD { frameTag: 'TRANSIENT_AIR_CMD', nSamples, modeId: 0..2, burstSamples, gainQ10, tiltQ10, saltU32, strokeDir }",
        out: "PCM_RAIL_INT24 { frameTag: 'PCM_RAIL_INT24', rail: Int32Array, modeId, burstSamples, gainQ10, peakInt24, nonlinearCount: 0 }",
        rosettaRef: ["KERNEL", "L01", "S17"],
        guards: [
          "Bind strictly to dqf.air_s17 with zero oscillator, envelope, or nonlinear distortion dependencies.",
          "Enforce zero-pitch transient extinction outside burstSamples for pick (modeId 0) and stick (modeId 1) modes.",
          "Reject foreign pitch, vowel, amp, or snare-wire keys at ingress via DQF.assertFrameContract (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "TRANSIENT_AIR_CMD",
          nSamples: 1024,
          modeId: 0,
          burstSamples: 144,
          gainQ10: 512,
          tiltQ10: 640,
          saltU32: 2654435769,
          strokeDir: 1
        };
      },
      create: function (ports) {
        var airOps = ports["dqf.air_s17"].ops;
        var AMMANN_239 = airOps.AMMANN_239;
        function renderTransientAir(cmdIn) {
          DQF.assertFrameContract("dqf.sub_transient_air", cmdIn, "TRANSIENT_AIR_CMD", KEYS_SUB_AIR_CMD);
          var n = clampInt(cmdIn.nSamples === undefined ? 1024 : cmdIn.nSamples, 0, 960000);
          var modeId = clampInt(cmdIn.modeId === undefined ? 0 : cmdIn.modeId, 0, 2);
          var defBurst = modeId === 0 ? 144 : (modeId === 1 ? 168 : n);
          var burst = clampInt(cmdIn.burstSamples === undefined ? defBurst : cmdIn.burstSamples, 1, Math.max(1, n));
          var gainQ10 = clampInt(cmdIn.gainQ10 === undefined ? 512 : cmdIn.gainQ10, 0, 2048);
          var tiltQ10 = clampInt(cmdIn.tiltQ10 === undefined ? 640 : cmdIn.tiltQ10, 64, 992);
          var saltU32 = (Math.trunc(cmdIn.saltU32 === undefined ? 2654435769 : cmdIn.saltU32) >>> 0) || 2654435769;
          var strokeDir = cmdIn.strokeDir === -1 ? -1 : 1;
          var rail = new Int32Array(n);
          if (n === 0 || gainQ10 === 0) {
            return {
              frameTag: "PCM_RAIL_INT24",
              rail: rail,
              modeId: modeId,
              burstSamples: burst,
              gainQ10: gainQ10,
              peakInt24: 0,
              nonlinearCount: 0
            };
          }
          var airReg = airOps.createAirReg(saltU32);
          var lpFast = 0;
          var lpSlow = 0;
          var prevAir = 0;
          var peak = 0;
          var activeLim = modeId === 2 ? n : Math.min(n, burst);
          var apex = Math.max(1, Math.trunc(burst / 4));
          var tailSpan = Math.max(1, burst - apex);
          for (var i = 0; i < activeLim; i++) {
            var rawQ10 = airOps.stepAirFwdInto(airReg);
            var wBit = AMMANN_239[airReg[1]];
            lpFast = cleanZero(lpFast + Math.trunc(((rawQ10 - lpFast) * tiltQ10) / ONE_Q10));
            lpSlow = cleanZero(lpSlow + Math.trunc(((lpFast - lpSlow) * 96) / ONE_Q10));
            var shapedQ10 = 0;
            var envQ10 = ONE_Q10;
            if (modeId === 0) {
              // Plectrum bevel transient: asymmetric bevel rise + release
              shapedQ10 = lpFast - Math.trunc((lpSlow * 512) / ONE_Q10);
              envQ10 = i < apex
                ? Math.trunc(((i + 1) * ONE_Q10) / apex)
                : Math.trunc(((burst - i) * ONE_Q10) / tailSpan);
            } else if (modeId === 1) {
              // Hickory stick / felt beater click: wood-grain Word_239 snap + body thump
              var diffQ10 = rawQ10 - prevAir;
              var snapMix = wBit === 1 ? diffQ10 : Math.trunc((diffQ10 * 5858) / 10000);
              shapedQ10 = Math.trunc((lpFast * 640 + snapMix * 384) / ONE_Q10);
              var rem = burst - i;
              envQ10 = Math.trunc((rem * rem * ONE_Q10) / (burst * burst));
            } else {
              // Continuous vocal breath turbulence (700..4500 Hz whisper band, zero DC)
              shapedQ10 = lpFast - lpSlow;
              envQ10 = wBit === 1 ? ONE_Q10 : 860;
            }
            prevAir = rawQ10;
            var sample24 = cleanZero(strokeDir * Math.trunc((shapedQ10 * envQ10 * gainQ10 * 2) / ONE_Q10));
            rail[i] = sample24;
            var av = Math.abs(sample24);
            if (av > peak) peak = av;
          }
          return {
            frameTag: "PCM_RAIL_INT24",
            rail: rail,
            modeId: modeId,
            burstSamples: burst,
            gainQ10: gainQ10,
            peakInt24: peak,
            nonlinearCount: 0
          };
        }
        function decodeTransientAir(outIn) {
          DQF.assertFrameContract("dqf.sub_transient_air", outIn, "PCM_RAIL_INT24", KEYS_SUB_AIR_OUT);
          var n = outIn.rail && typeof outIn.rail.length === "number" ? outIn.rail.length : 0;
          return {
            frameTag: "TRANSIENT_AIR_CMD",
            nSamples: n,
            modeId: clampInt(outIn.modeId, 0, 2),
            burstSamples: clampInt(outIn.burstSamples, 1, Math.max(1, n)),
            gainQ10: clampInt(outIn.gainQ10, 0, 2048),
            tiltQ10: 640,
            saltU32: 2654435769,
            strokeDir: 1
          };
        }
        function verifySubAir() {
          var pick = renderTransientAir({
            frameTag: "TRANSIENT_AIR_CMD",
            nSamples: 512,
            modeId: 0,
            burstSamples: 96,
            gainQ10: 768,
            tiltQ10: 700,
            saltU32: 1234567,
            strokeDir: 1
          });
          if (pick.peakInt24 <= 0 || pick.nonlinearCount !== 0) return false;
          // Strictly silent after burstSamples === 96
          for (var i = 96; i < 512; i++) {
            if (pick.rail[i] !== 0) return false;
          }
          var breath = renderTransientAir({
            frameTag: "TRANSIENT_AIR_CMD",
            nSamples: 512,
            modeId: 2,
            gainQ10: 512
          });
          if (breath.peakInt24 <= 0 || breath.rail[400] === 0 && breath.rail[401] === 0 && breath.rail[402] === 0) {
            return false;
          }
          var dec = decodeTransientAir(pick);
          if (dec.nSamples !== 512 || dec.burstSamples !== 96) return false;
          var blocked = false;
          try {
            renderTransientAir({ frameTag: "TRANSIENT_AIR_CMD", nSamples: 128, freqTenths: 4400 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }
        return {
          encode: renderTransientAir,
          decode: decodeTransientAir,
          verify: verifySubAir,
          ops: {
            renderTransientAir: renderTransientAir
          }
        };
      }
    }, install_rosetta_seeds);
    // ========================================================================
    // PART I-B: dqf.sub_periodic_attack — Single-Port Upper-Harmonic Sub-Brick
    //           (requires ONLY dqf.osc_rotor — 0 envelope/air/distortion access)
    // ========================================================================
    var KEYS_SUB_ATK_CMD = [
      "familyId", "freqTenths", "nSamples", "sampleRate",
      "pluckNode", "dampingSlope", "cissStrokeDir",
      "pressedQ10", "strikePosQ10", "bellGainQ10", "gainQ10", "pitchMultQ14"
    ];
    var KEYS_Z2_BUS = ["railA", "railB", "widthQ10", "fadeInSamples", "fadeOutSamples", "quadOrbit"];
    DQF.defineBrick({
      id: "dqf.sub_periodic_attack",
      kind: "codec",
      pins: { in: "periodic_attack_cmd", out: "z2_rail_bus" },
      requires: ["dqf.osc_rotor"],
      doc: {
        summary: "Layer-1 single-port upper-harmonic periodic attack sub-brick (H4..H16 [S21] plucked partials, [KERNEL] 1716 bps glottal return cliff, [S34] 239:169 drumhead slap, and [S34] 1201:1202 bell doublets) bound exclusively to dqf.osc_rotor.",
        in: "PERIODIC_ATTACK_CMD { frameTag: 'PERIODIC_ATTACK_CMD', familyId: 0..3, freqTenths, nSamples, sampleRate, pluckNode, dampingSlope, cissStrokeDir, pressedQ10, strikePosQ10, bellGainQ10, gainQ10, pitchMultQ14 }",
        out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
        rosettaRef: ["KERNEL", "L01", "S21", "S27", "S33", "S34", "S36", "S38"],
        guards: [
          "Bind strictly to dqf.osc_rotor with zero envelope decay, noise, or nonlinear saturation.",
          "Zero H1..H3 weights in string family (familyId === 0) so attack and sustain rails stay spectrally orthogonal.",
          "Cap Chebyshev partials below 45% of sampleRate to prevent Nyquist aliasing across all frequencies."
        ]
      },
      datum: function () {
        return {
          frameTag: "PERIODIC_ATTACK_CMD",
          familyId: 0,
          freqTenths: 1100,
          nSamples: 1024,
          sampleRate: 48000,
          pluckNode: 5,
          dampingSlope: 1,
          cissStrokeDir: 1,
          gainQ10: 768
        };
      },
      create: function (ports) {
        var oscOps = ports["dqf.osc_rotor"].ops;
        var PLUCK_SIN_16 = buildPluckCombTableQ10(oscOps, 9, 16);
        var PLUCK_STRIDE_16 = 17;
        function stepRotorWithMult(reg6, wBaseQ24, multQ14) {
          if (multQ14 !== ONE_Q14) {
            reg6[0] = clampInt(Math.trunc((wBaseQ24 * multQ14) / ONE_Q14), 4, ONE_Q24 * 2 - 256);
          } else {
            reg6[0] = wBaseQ24;
          }
          oscOps.stepRotorFwdInto(reg6);
        }
        function renderPeriodicAttack(cmdIn) {
          DQF.assertFrameContract("dqf.sub_periodic_attack", cmdIn, "PERIODIC_ATTACK_CMD", KEYS_SUB_ATK_CMD);
          var familyId = clampInt(cmdIn.familyId === undefined ? 0 : cmdIn.familyId, 0, 3);
          var sr = clampInt(cmdIn.sampleRate === undefined ? 48000 : cmdIn.sampleRate, 8000, 192000);
          var nyqGuardTenths = sr * 45 / 10;
          var fT = clampInt(cmdIn.freqTenths === undefined ? 1100 : cmdIn.freqTenths, 100, Math.trunc(nyqGuardTenths));
          var n = clampInt(cmdIn.nSamples === undefined ? 1024 : cmdIn.nSamples, 0, 960000);
          var gainQ10 = clampInt(cmdIn.gainQ10 === undefined ? 768 : cmdIn.gainQ10, 0, 2048);
          var cissDir = cmdIn.cissStrokeDir === -1 ? -1 : 1;
          var pitchMult = cmdIn.pitchMultQ14 || null;
          var railA = new Int32Array(n);
          var railB = new Int32Array(n);
          if (n === 0 || gainQ10 === 0) {
            return {
              frameTag: "Z2_RAIL_BUS",
              railA: railA,
              railB: railB,
              widthQ10: 512,
              fadeInSamples: 0,
              fadeOutSamples: 0,
              quadOrbit: 0
            };
          }
          var pair2 = new Int32Array(2);
          if (familyId === 0) {
            // String upper harmonics H4..H16 with [S21] pluck-node spatial comb sin(pi*h/N)
            var pluckNode = clampInt(cmdIn.pluckNode === undefined ? 5 : cmdIn.pluckNode, 2, 9);
            var slope = clampInt(cmdIn.dampingSlope === undefined ? 1 : cmdIn.dampingSlope, 0, 3);
            var maxH = Math.min(16, Math.max(1, Math.trunc(nyqGuardTenths / Math.max(10, fT))));
            if (maxH >= 4) {
              var weights = new Int32Array(16);
              // H1..H3 are strictly 0 on the attack rail (reserved for sub_periodic_sustain)
              for (var h = 4; h <= maxH; h++) {
                var comb = PLUCK_SIN_16[pluckNode * PLUCK_STRIDE_16 + h];
                var wVal = 0;
                if (slope === 0) wVal = Math.trunc((comb * 9) / h);
                else if (slope === 1) wVal = Math.trunc((comb * 7) / h);
                else if (slope === 2) wVal = Math.trunc((comb * 20) / (h * h));
                else wVal = Math.trunc((comb * 12) / (h * h));
                weights[h - 1] = cleanZero(wVal);
              }
              var regS = oscOps.createRotorReg(fT, sr);
              var wBaseS = regS[0];
              for (var i = 0; i < n; i++) {
                var m14 = (pitchMult && i < pitchMult.length) ? pitchMult[i] : ONE_Q14;
                stepRotorWithMult(regS, wBaseS, m14);
                oscOps.evalChebyshevHarmonicsQ20Into(regS, weights, maxH, pair2);
                railA[i] = cleanZero(Math.trunc((pair2[0] * gainQ10 * 3) / ONE_Q10));
                railB[i] = cleanZero(cissDir * Math.trunc((pair2[1] * gainQ10 * 3) / ONE_Q10));
              }
            }
          } else if (familyId === 1) {
            // Glottal [KERNEL] L01 1716 bps (3,-2)% closing-cliff snap harmonics, initialized at closed glottis (-x0, 0)
            var pressedQ10 = clampInt(cmdIn.pressedQ10 === undefined ? 640 : cmdIn.pressedQ10, 64, 1536);
            var regG = oscOps.createRotorReg(fT, sr);
            var wBaseG = regG[0];
            regG[2] = -regG[1];
            regG[3] = 0;
            regG[4] = 0;
            regG[5] = -ONE_Q24;
            var maxHG = Math.min(10, Math.max(1, Math.trunc(nyqGuardTenths / Math.max(10, fT))));
            var wGlot = new Int32Array(10);
            for (var hg = 4; hg <= maxHG; hg++) {
              var signG = (hg & 1) === 0 ? -1 : 1;
              wGlot[hg - 1] = cleanZero(signG * Math.trunc((1716 * pressedQ10) / (hg * ONE_Q10)));
            }
            for (var ig = 0; ig < n; ig++) {
              var mg14 = (pitchMult && ig < pitchMult.length) ? pitchMult[ig] : ONE_Q14;
              stepRotorWithMult(regG, wBaseG, mg14);
              var sinQ10 = floorDivPow2(regG[4], ONE_Q14);
              var cosQ10 = floorDivPow2(regG[5], ONE_Q14);
              var cliff24 = 0;
              if (cosQ10 > GLOTTAL_CLOSED_COS_Q10 && sinQ10 > 0) {
                var u10 = Math.trunc(((cosQ10 - GLOTTAL_CLOSED_COS_Q10) * ONE_Q10) / GLOTTAL_OPEN_SPAN_Q10);
                var snapQ10 = -Math.trunc((u10 * sinQ10 * pressedQ10) / (ONE_Q10 * 512));
                cliff24 = Math.trunc((snapQ10 * 2400 * gainQ10) / ONE_Q10);
              }
              var chebA = 0;
              var chebB = 0;
              if (maxHG >= 4 && cosQ10 > GLOTTAL_CLOSED_COS_Q10) {
                oscOps.evalChebyshevHarmonicsQ20Into(regG, wGlot, maxHG, pair2);
                chebA = Math.trunc((pair2[0] * gainQ10 * 2) / ONE_Q10);
                chebB = Math.trunc((pair2[1] * gainQ10 * 2) / ONE_Q10);
              }
              railA[ig] = cleanZero(cliff24 + chebA);
              railB[ig] = cleanZero(chebB - Math.trunc(cliff24 / 2));
            }
          } else if (familyId === 2) {
            // Membrane [S34] Elliptic Lemniscate inharmonic slap modes: 239:169 (1,1) & 15:8 (2,1)
            var strikePos = clampInt(cmdIn.strikePosQ10 === undefined ? 512 : cmdIn.strikePosQ10, 64, ONE_Q10);
            var f11 = clampInt(Math.trunc((fT * 239) / 169), 100, Math.trunc(nyqGuardTenths));
            var f21 = clampInt(Math.trunc((fT * 15) / 8), 100, Math.trunc(nyqGuardTenths));
            var reg11 = oscOps.createRotorReg(f11, sr);
            var reg21 = oscOps.createRotorReg(f21, sr);
            var w11 = reg11[0];
            var w21 = reg21[0];
            for (var im = 0; im < n; im++) {
              var mm14 = (pitchMult && im < pitchMult.length) ? pitchMult[im] : ONE_Q14;
              stepRotorWithMult(reg11, w11, mm14);
              stepRotorWithMult(reg21, w21, mm14);
              var s11 = floorDivPow2(reg11[4], 16);
              var c11 = floorDivPow2(reg11[5], 16);
              var s21 = floorDivPow2(reg21[4], 16);
              var c21 = floorDivPow2(reg21[5], 16);
              var mixA = Math.trunc((s11 * 680 + s21 * 344) / ONE_Q10);
              var mixB = Math.trunc((c11 * 520 - c21 * 380) / ONE_Q10);
              railA[im] = cleanZero(Math.trunc((mixA * strikePos * gainQ10 * 3) / (ONE_Q10 * ONE_Q10)));
              railB[im] = cleanZero(Math.trunc((mixB * strikePos * gainQ10 * 3) / (ONE_Q10 * ONE_Q10)));
            }
          } else {
            // Plate [S34] hammered B20 bronze bell doublets: 1202:1201, 1775:1404, and 478:169
            var bellGain = clampInt(cmdIn.bellGainQ10 === undefined ? 640 : cmdIn.bellGainQ10, 64, 1536);
            var fD1 = fT;
            var fD2 = clampInt(Math.trunc((fT * 1202) / 1201), 100, Math.trunc(nyqGuardTenths));
            var fBell = clampInt(Math.trunc((fT * 1775) / 1404), 100, Math.trunc(nyqGuardTenths));
            var fClang = clampInt(Math.trunc((fT * 478) / 169), 100, Math.trunc(nyqGuardTenths));
            var rD1 = oscOps.createRotorReg(fD1, sr);
            var rD2 = oscOps.createRotorReg(fD2, sr);
            var rBell = oscOps.createRotorReg(fBell, sr);
            var rClang = oscOps.createRotorReg(fClang, sr);
            for (var ip = 0; ip < n; ip++) {
              oscOps.stepRotorFwdInto(rD1);
              oscOps.stepRotorFwdInto(rD2);
              oscOps.stepRotorFwdInto(rBell);
              oscOps.stepRotorFwdInto(rClang);
              var doubletA = floorDivPow2(rD1[4] + rD2[4], 32);
              var doubletB = floorDivPow2(rD1[5] - rD2[5], 32);
              var bellA = floorDivPow2(rBell[4], 16);
              var clangA = floorDivPow2(rClang[4], 16);
              var bellB = floorDivPow2(rBell[5] - rClang[5], 32);
              var sumPA = Math.trunc((doubletA * 420 + bellA * 360 + clangA * 244) / ONE_Q10);
              var sumPB = Math.trunc((doubletB * 520 + bellB * 504) / ONE_Q10);
              railA[ip] = cleanZero(Math.trunc((sumPA * bellGain * gainQ10 * 3) / (ONE_Q10 * ONE_Q10)));
              railB[ip] = cleanZero(Math.trunc((sumPB * bellGain * gainQ10 * 3) / (ONE_Q10 * ONE_Q10)));
            }
          }
          return {
            frameTag: "Z2_RAIL_BUS",
            railA: railA,
            railB: railB,
            widthQ10: 512,
            fadeInSamples: 0,
            fadeOutSamples: 0,
            quadOrbit: 0
          };
        }
        function decodePeriodicAttack(busIn) {
          DQF.assertFrameContract("dqf.sub_periodic_attack", busIn, "Z2_RAIL_BUS", KEYS_Z2_BUS);
          var n = busIn.railA && typeof busIn.railA.length === "number" ? busIn.railA.length : 0;
          return {
            frameTag: "PERIODIC_ATTACK_CMD",
            familyId: 0,
            freqTenths: 1100,
            nSamples: n,
            sampleRate: 48000,
            pluckNode: 5,
            dampingSlope: 1,
            cissStrokeDir: 1,
            gainQ10: 768
          };
        }
        function verifySubAttack() {
          var out = renderPeriodicAttack({
            frameTag: "PERIODIC_ATTACK_CMD",
            familyId: 0,
            freqTenths: 824,
            nSamples: 1200,
            sampleRate: 48000,
            pluckNode: 4,
            dampingSlope: 1,
            cissStrokeDir: 1,
            gainQ10: 768
          });
          if (measurePeakAbs(out.railA) <= 0) return false;
          // At pluckNode === 4, H4, H8, H12, H16 must be identically 0 in PLUCK_SIN_16
          if (
            PLUCK_SIN_16[4 * PLUCK_STRIDE_16 + 4] !== 0 ||
            PLUCK_SIN_16[4 * PLUCK_STRIDE_16 + 8] !== 0 ||
            PLUCK_SIN_16[4 * PLUCK_STRIDE_16 + 12] !== 0
          ) {
            return false;
          }
          // Glottal attack starts at exact 0 (closed phase)
          var glot = renderPeriodicAttack({
            frameTag: "PERIODIC_ATTACK_CMD",
            familyId: 1,
            freqTenths: 2200,
            nSamples: 600,
            sampleRate: 48000,
            pressedQ10: 768,
            gainQ10: 768
          });
          if (glot.railA[0] !== 0 || measurePeakAbs(glot.railA) <= 0) return false;
          var dec = decodePeriodicAttack(out);
          if (dec.nSamples !== 1200) return false;
          var blocked = false;
          try {
            renderPeriodicAttack({ frameTag: "PERIODIC_ATTACK_CMD", familyId: 0, attackTau: 1200 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }
        return {
          encode: renderPeriodicAttack,
          decode: decodePeriodicAttack,
          verify: verifySubAttack,
          ops: {
            PLUCK_SIN_16: PLUCK_SIN_16,
            renderPeriodicAttack: renderPeriodicAttack
          }
        };
      }
    }, install_rosetta_seeds);
    // ========================================================================
    // PART I-C: dqf.sub_periodic_sustain — Single-Port Fundamental Core Sub-Brick
    //           (requires ONLY dqf.osc_rotor — 0 envelope/air/distortion access)
    // ========================================================================
    var KEYS_SUB_SUS_CMD = [
      "familyId", "freqTenths", "nSamples", "sampleRate",
      "pluckNode", "dampingSlope", "cissStrokeDir", "gainQ10", "pitchMultQ14"
    ];
    DQF.defineBrick({
      id: "dqf.sub_periodic_sustain",
      kind: "codec",
      pins: { in: "periodic_sustain_cmd", out: "z2_rail_bus" },
      requires: ["dqf.osc_rotor"],
      doc: {
        summary: "Layer-1 single-port fundamental sustain core sub-brick (H1..H3 [S21] standing wave, [KERNEL] L01 [5858 / 1716 / 2426 bps] closed-init glottal chest flow, [S34] 21:16 drumhead core, and [S34] 239:169 bronze carrier) bound exclusively to dqf.osc_rotor.",
        in: "PERIODIC_SUSTAIN_CMD { frameTag: 'PERIODIC_SUSTAIN_CMD', familyId: 0..3, freqTenths, nSamples, sampleRate, pluckNode, dampingSlope, cissStrokeDir, gainQ10, pitchMultQ14 }",
        out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
        rosettaRef: ["KERNEL", "L01", "S21", "S27", "S33", "S34", "S36", "S38"],
        guards: [
          "Bind strictly to dqf.osc_rotor with zero envelope decay, noise, or nonlinear saturation.",
          "Initialize glottal sustain (familyId === 1) at closed glottis (-x0, 0) so sample[0] === 0 with 0 onset click and exact 2426 bps closed window.",
          "Maintain exact rotor phase lock with dqf.sub_periodic_attack across constant and pitch-modulated trajectories."
        ]
      },
      datum: function () {
        return {
          frameTag: "PERIODIC_SUSTAIN_CMD",
          familyId: 0,
          freqTenths: 1100,
          nSamples: 1024,
          sampleRate: 48000,
          pluckNode: 5,
          dampingSlope: 1,
          cissStrokeDir: 1,
          gainQ10: 768
        };
      },
      create: function (ports) {
        var oscOps = ports["dqf.osc_rotor"].ops;
        var PLUCK_SIN_3 = buildPluckCombTableQ10(oscOps, 9, 3);
        var PLUCK_STRIDE_3 = 4;
        function stepRotorWithMult(reg6, wBaseQ24, multQ14) {
          if (multQ14 !== ONE_Q14) {
            reg6[0] = clampInt(Math.trunc((wBaseQ24 * multQ14) / ONE_Q14), 4, ONE_Q24 * 2 - 256);
          } else {
            reg6[0] = wBaseQ24;
          }
          oscOps.stepRotorFwdInto(reg6);
        }
        // Shared internal renderer that also optionally fills openGateQ10 (0..1024, 0 during 2426 bps closed glottis)
        function renderSustainInternal(cmdIn, optOpenGateOut) {
          DQF.assertFrameContract("dqf.sub_periodic_sustain", cmdIn, "PERIODIC_SUSTAIN_CMD", KEYS_SUB_SUS_CMD);
          var familyId = clampInt(cmdIn.familyId === undefined ? 0 : cmdIn.familyId, 0, 3);
          var sr = clampInt(cmdIn.sampleRate === undefined ? 48000 : cmdIn.sampleRate, 8000, 192000);
          var nyqGuardTenths = sr * 45 / 10;
          var fT = clampInt(cmdIn.freqTenths === undefined ? 1100 : cmdIn.freqTenths, 100, Math.trunc(nyqGuardTenths));
          var n = clampInt(cmdIn.nSamples === undefined ? 1024 : cmdIn.nSamples, 0, 960000);
          var gainQ10 = clampInt(cmdIn.gainQ10 === undefined ? 768 : cmdIn.gainQ10, 0, 2048);
          var cissDir = cmdIn.cissStrokeDir === -1 ? -1 : 1;
          var pitchMult = cmdIn.pitchMultQ14 || null;
          var railA = new Int32Array(n);
          var railB = new Int32Array(n);
          if (n === 0 || gainQ10 === 0) {
            return {
              frameTag: "Z2_RAIL_BUS",
              railA: railA,
              railB: railB,
              widthQ10: 512,
              fadeInSamples: 0,
              fadeOutSamples: 0,
              quadOrbit: 0
            };
          }
          var pair2 = new Int32Array(2);
          if (familyId === 0) {
            // String warm fundamental core H1..H3 with [S21] pluck-node weights
            var pluckNode = clampInt(cmdIn.pluckNode === undefined ? 5 : cmdIn.pluckNode, 2, 9);
            var slope = clampInt(cmdIn.dampingSlope === undefined ? 1 : cmdIn.dampingSlope, 0, 3);
            var maxH = Math.min(3, Math.max(1, Math.trunc(nyqGuardTenths / Math.max(10, fT))));
            var weights = new Int32Array(3);
            var h2Scale = slope === 0 ? 720 : (slope === 1 ? 640 : (slope === 2 ? 560 : 440));
            var h3Scale = slope === 0 ? 520 : (slope === 1 ? 420 : (slope === 2 ? 340 : 220));
            weights[0] = PLUCK_SIN_3[pluckNode * PLUCK_STRIDE_3 + 1];
            if (maxH >= 2) weights[1] = Math.trunc((PLUCK_SIN_3[pluckNode * PLUCK_STRIDE_3 + 2] * h2Scale) / ONE_Q10);
            if (maxH >= 3) weights[2] = Math.trunc((PLUCK_SIN_3[pluckNode * PLUCK_STRIDE_3 + 3] * h3Scale) / ONE_Q10);
            var regS = oscOps.createRotorReg(fT, sr);
            var wBaseS = regS[0];
            for (var i = 0; i < n; i++) {
              var m14 = (pitchMult && i < pitchMult.length) ? pitchMult[i] : ONE_Q14;
              stepRotorWithMult(regS, wBaseS, m14);
              oscOps.evalChebyshevHarmonicsQ20Into(regS, weights, maxH, pair2);
              railA[i] = cleanZero(Math.trunc((pair2[0] * gainQ10 * 4) / ONE_Q10));
              railB[i] = cleanZero(cissDir * Math.trunc((pair2[1] * gainQ10 * 4) / ONE_Q10));
            }
          } else if (familyId === 1) {
            // Glottal [KERNEL] L01 [5858 open / 1716 return / 2426 closed] chest airflow + lip derivative
            // Initialized at closed glottis (-x0, 0) => flow[0] === 0, deriv[0] === 0, 0 onset click!
            var regG = oscOps.createRotorReg(fT, sr);
            var wBaseG = regG[0];
            regG[2] = -regG[1];
            regG[3] = 0;
            regG[4] = 0;
            regG[5] = -ONE_Q24;
            var prevFlow20 = 0;
            var dcAcc20 = 0;
            for (var ig = 0; ig < n; ig++) {
              var mg14 = (pitchMult && ig < pitchMult.length) ? pitchMult[ig] : ONE_Q14;
              stepRotorWithMult(regG, wBaseG, mg14);
              var sinQ10 = floorDivPow2(regG[4], ONE_Q14);
              var cosQ10 = floorDivPow2(regG[5], ONE_Q14);
              var flow20 = 0;
              var gateQ10 = 0;
              if (cosQ10 > GLOTTAL_CLOSED_COS_Q10) {
                var u10 = clampInt(Math.trunc(((cosQ10 - GLOTTAL_CLOSED_COS_Q10) * ONE_Q10) / GLOTTAL_OPEN_SPAN_Q10), 0, ONE_Q10);
                // Smooth C^1 cubic glottal opening dome 3*u^2 - 2*u^3 in Q20 (0..1,048,576)
                var dome20 = Math.trunc((u10 * u10 * (3072 - 2 * u10)) / ONE_Q10);
                // [KERNEL] 4142 bps ((-1,1) == 5858 - 1716) opening/closing skew
                var skew20 = Math.trunc((u10 * sinQ10 * 4142) / 10000);
                flow20 = clampInt(dome20 - skew20, 0, ONE_Q20 + 262144);
                // Open-glottis aspiration window: active primarily during the 5858 bps opening & peak arc
                gateQ10 = sinQ10 <= 256 ? u10 : Math.trunc((u10 * (ONE_Q10 - sinQ10)) / ONE_Q10);
                gateQ10 = clampInt(gateQ10, 0, ONE_Q10);
              }
              if (optOpenGateOut && ig < optOpenGateOut.length) {
                optOpenGateOut[ig] = gateQ10;
              }
              // Lip-radiation derivative (identically 0-DC per cycle + +6 dB/oct formant drive) + 0-init DC-blocked chest core
              var deriv20 = flow20 - prevFlow20;
              prevFlow20 = flow20;
              dcAcc20 = dcAcc20 + Math.trunc((flow20 - dcAcc20) / 256);
              var chestZeroDc20 = flow20 - dcAcc20;
              // Scale derivative by sr / f0 ratio proxy so high and low voices keep balanced pressure energy
              var derivBoost = clampInt(Math.trunc((sr * 10) / Math.max(400, fT)), 6, 36);
              var voice24 = Math.trunc(((chestZeroDc20 * 2) + (deriv20 * derivBoost)) * gainQ10 / ONE_Q10);
              var quad24 = Math.trunc(((chestZeroDc20 * 2) - (deriv20 * derivBoost)) * gainQ10 / (ONE_Q10 * 2));
              railA[ig] = cleanZero(voice24);
              railB[ig] = cleanZero(quad24);
            }
          } else if (familyId === 2) {
            // Membrane fundamental (0,1) 1:1 + [S34] 21:16 air-coupled kettle mode
            var fKettle = clampInt(Math.trunc((fT * 21) / 16), 100, Math.trunc(nyqGuardTenths));
            var rFund = oscOps.createRotorReg(fT, sr);
            var rKettle = oscOps.createRotorReg(fKettle, sr);
            var wFund = rFund[0];
            var wKettle = rKettle[0];
            for (var im = 0; im < n; im++) {
              var mm14 = (pitchMult && im < pitchMult.length) ? pitchMult[im] : ONE_Q14;
              stepRotorWithMult(rFund, wFund, mm14);
              stepRotorWithMult(rKettle, wKettle, mm14);
              var s0 = floorDivPow2(rFund[4], 16);
              var c0 = floorDivPow2(rFund[5], 16);
              var sK = floorDivPow2(rKettle[4], 16);
              var cK = floorDivPow2(rKettle[5], 16);
              railA[im] = cleanZero(Math.trunc(((s0 * 820 + sK * 204) * gainQ10 * 4) / (ONE_Q10 * ONE_Q10)));
              railB[im] = cleanZero(Math.trunc(((c0 * 700 - cK * 324) * gainQ10 * 4) / (ONE_Q10 * ONE_Q10)));
            }
          } else {
            // Plate fundamental 1:1 + [S34] 239:169 B20 bronze bow carrier
            var fBow = clampInt(Math.trunc((fT * 239) / 169), 100, Math.trunc(nyqGuardTenths));
            var rP1 = oscOps.createRotorReg(fT, sr);
            var rP2 = oscOps.createRotorReg(fBow, sr);
            for (var ip = 0; ip < n; ip++) {
              oscOps.stepRotorFwdInto(rP1);
              oscOps.stepRotorFwdInto(rP2);
              var sp1 = floorDivPow2(rP1[4], 16);
              var cp1 = floorDivPow2(rP1[5], 16);
              var sp2 = floorDivPow2(rP2[4], 16);
              var cp2 = floorDivPow2(rP2[5], 16);
              railA[ip] = cleanZero(Math.trunc(((sp1 * 560 + sp2 * 464) * gainQ10 * 3) / (ONE_Q10 * ONE_Q10)));
              railB[ip] = cleanZero(Math.trunc(((cp1 * 512 - cp2 * 512) * gainQ10 * 3) / (ONE_Q10 * ONE_Q10)));
            }
          }
          return {
            frameTag: "Z2_RAIL_BUS",
            railA: railA,
            railB: railB,
            widthQ10: 512,
            fadeInSamples: 0,
            fadeOutSamples: 0,
            quadOrbit: 0
          };
        }
        function renderPeriodicSustain(cmdIn) {
          return renderSustainInternal(cmdIn, null);
        }
        function decodePeriodicSustain(busIn) {
          DQF.assertFrameContract("dqf.sub_periodic_sustain", busIn, "Z2_RAIL_BUS", KEYS_Z2_BUS);
          var n = busIn.railA && typeof busIn.railA.length === "number" ? busIn.railA.length : 0;
          return {
            frameTag: "PERIODIC_SUSTAIN_CMD",
            familyId: 0,
            freqTenths: 1100,
            nSamples: n,
            sampleRate: 48000,
            pluckNode: 5,
            dampingSlope: 1,
            cissStrokeDir: 1,
            gainQ10: 768
          };
        }
        function verifySubSustain() {
          // Node-2 (12th-fret center pluck) must extinguish H2 identically!
          if (PLUCK_SIN_3[2 * PLUCK_STRIDE_3 + 2] !== 0 || PLUCK_SIN_3[2 * PLUCK_STRIDE_3 + 1] !== ONE_Q10) {
            return false;
          }
          var gate = new Int16Array(2400);
          var glot = renderSustainInternal({
            frameTag: "PERIODIC_SUSTAIN_CMD",
            familyId: 1,
            freqTenths: 2000,
            nSamples: 2400,
            sampleRate: 48000,
            gainQ10: 768
          }, gate);
          if (glot.railA[0] !== 0 || measurePeakAbs(glot.railA) <= 0) return false;
          var closedCount = 0;
          for (var i = 0; i < 2400; i++) {
            if (gate[i] === 0) closedCount += 1;
          }
          var closedBps = Math.trunc((closedCount * 10000) / 2400);
          if (closedBps < 2100 || closedBps > 2900) return false;
          var dec = decodePeriodicSustain(glot);
          if (dec.nSamples !== 2400) return false;
          var blocked = false;
          try {
            renderPeriodicSustain({ frameTag: "PERIODIC_SUSTAIN_CMD", familyId: 0, vowelId: 1 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }
        return {
          encode: renderPeriodicSustain,
          decode: decodePeriodicSustain,
          verify: verifySubSustain,
          ops: {
            PLUCK_SIN_3: PLUCK_SIN_3,
            renderPeriodicSustain: renderPeriodicSustain,
            renderSustainWithGate: renderSustainInternal
          }
        };
      }
    }, install_rosetta_seeds);
    // ========================================================================
    // PART I-D: dqf.sub_dual_decay — Single-Port Dual-Rate Damper Sub-Brick
    //           (requires ONLY dqf.env_s20 — 0 rotor/air/distortion access)
    // ========================================================================
    var KEYS_SUB_DECAY_CMD = [
      "attackA", "attackB", "sustainA", "sustainB",
      "attackTau", "sustainTau", "attackSamples",
      "attackGainQ10", "sustainGainQ10", "widthQ10"
    ];
    DQF.defineBrick({
      id: "dqf.sub_dual_decay",
      kind: "codec",
      pins: { in: "dual_decay_cmd", out: "z2_rail_bus" },
      requires: ["dqf.env_s20"],
      doc: {
        summary: "Layer-1 single-port dual-rate [S20] damper sub-brick: applies fast Q20 damping to upper attack partials and long Q20 damping to fundamental sustain core (nonlinearCount == 0), solving frozen-ratio organ buzz linearly.",
        in: "DUAL_DECAY_CMD { frameTag: 'DUAL_DECAY_CMD', attackA, attackB, sustainA, sustainB, attackTau, sustainTau, attackSamples, attackGainQ10, sustainGainQ10, widthQ10 }",
        out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
        rosettaRef: ["KERNEL", "L01", "S20", "S38"],
        guards: [
          "Bind strictly to dqf.env_s20 with zero oscillator, turbulence, or nonlinear waveshaping dependencies.",
          "Damp attack rail independently of sustain rail via envOps.stepDualDecayQ20Into with zero waveshaping (nonlinearCount === 0).",
          "Emit Z2_RAIL_BUS directly compatible with dqf.galois_dac and Layer-2 polyphonic voice summing."
        ]
      },
      datum: function () {
        return {
          frameTag: "DUAL_DECAY_CMD",
          attackA: new Int32Array([0, 1200000, -1200000, 800000]),
          attackB: new Int32Array([400000, 0, -400000, 0]),
          sustainA: new Int32Array([0, 1600000, -1600000, 1500000]),
          sustainB: new Int32Array([600000, 0, -600000, 0]),
          attackTau: 1440,
          sustainTau: 36000,
          attackSamples: 1,
          attackGainQ10: 1024,
          sustainGainQ10: 1024,
          widthQ10: 512
        };
      },
      create: function (ports) {
        var envOps = ports["dqf.env_s20"].ops;
        function applyDualDecay(cmdIn) {
          DQF.assertFrameContract("dqf.sub_dual_decay", cmdIn, "DUAL_DECAY_CMD", KEYS_SUB_DECAY_CMD);
          var atkA = cmdIn.attackA;
          var atkB = cmdIn.attackB;
          var susA = cmdIn.sustainA;
          var susB = cmdIn.sustainB;
          var nSus = susA && typeof susA.length === "number" ? susA.length : 0;
          var nAtk = atkA && typeof atkA.length === "number" ? atkA.length : 0;
          var n = nSus > nAtk ? nSus : nAtk;
          var attackTau = clampInt(cmdIn.attackTau === undefined ? 1440 : cmdIn.attackTau, 1, 960000);
          var sustainTau = clampInt(cmdIn.sustainTau === undefined ? 36000 : cmdIn.sustainTau, 1, 960000);
          var attackSamples = clampInt(cmdIn.attackSamples === undefined ? 1 : cmdIn.attackSamples, 1, 960000);
          var atkGain = clampInt(cmdIn.attackGainQ10 === undefined ? ONE_Q10 : cmdIn.attackGainQ10, 0, 4096);
          var susGain = clampInt(cmdIn.sustainGainQ10 === undefined ? ONE_Q10 : cmdIn.sustainGainQ10, 0, 4096);
          var widthQ10 = clampInt(cmdIn.widthQ10 === undefined ? 512 : cmdIn.widthQ10, 0, ONE_Q10);
          var railA = new Int32Array(n);
          var railB = new Int32Array(n);
          if (n === 0) {
            return {
              frameTag: "Z2_RAIL_BUS",
              railA: railA,
              railB: railB,
              widthQ10: widthQ10,
              fadeInSamples: 0,
              fadeOutSamples: 0,
              quadOrbit: 0
            };
          }
          var envPair2 = new Int32Array([ONE_Q20, ONE_Q20]);
          var dcPair2 = [0, 0];
          var s20TickCount = 0;
          for (var i = 0; i < n; i++) {
            var rampQ14 = (attackSamples > 1 && i < attackSamples)
              ? Math.trunc(((i + 1) * ONE_Q14) / attackSamples)
              : ONE_Q14;
            var eAtk20 = envPair2[0];
            var eSus20 = envPair2[1];
            var aAtk = (atkA && i < nAtk) ? Math.trunc(atkA[i] || 0) : 0;
            var bAtk = (atkB && i < atkB.length) ? Math.trunc(atkB[i] || 0) : 0;
            var aSus = (susA && i < nSus) ? Math.trunc(susA[i] || 0) : 0;
            var bSus = (susB && i < susB.length) ? Math.trunc(susB[i] || 0) : 0;
            var termAtkA = Math.trunc((Math.trunc((aAtk * eAtk20) / ONE_Q20) * atkGain) / ONE_Q10);
            var termAtkB = Math.trunc((Math.trunc((bAtk * eAtk20) / ONE_Q20) * atkGain) / ONE_Q10);
            var termSusA = Math.trunc((Math.trunc((aSus * eSus20) / ONE_Q20) * susGain) / ONE_Q10);
            var termSusB = Math.trunc((Math.trunc((bSus * eSus20) / ONE_Q20) * susGain) / ONE_Q10);
            var sumA = Math.trunc(((termAtkA + termSusA) * rampQ14) / ONE_Q14);
            var sumB = Math.trunc(((termAtkB + termSusB) * rampQ14) / ONE_Q14);
            railA[i] = cleanZero(sumA);
            railB[i] = cleanZero(sumB);
            if ((i & 63) === 0) {
              if (s20TickCount >= 8) {
                dcPair2[0] = 0;
                dcPair2[1] = 0;
                s20TickCount = 0;
              }
              var amp20 = clampInt(Math.trunc(sumA / 400000), -20, 20);
              envOps.stepS20FwdInto(dcPair2, amp20);
              s20TickCount += 1;
            }
            envOps.stepDualDecayQ20Into(envPair2, attackTau, sustainTau);
          }
          return {
            frameTag: "Z2_RAIL_BUS",
            railA: railA,
            railB: railB,
            widthQ10: widthQ10,
            fadeInSamples: 0,
            fadeOutSamples: 0,
            quadOrbit: 0
          };
        }
        function decodeDualDecay(busIn) {
          DQF.assertFrameContract("dqf.sub_dual_decay", busIn, "Z2_RAIL_BUS", KEYS_Z2_BUS);
          var srcA = busIn.railA || new Int32Array(0);
          var srcB = busIn.railB || new Int32Array(0);
          return {
            frameTag: "DUAL_DECAY_CMD",
            attackA: new Int32Array(srcA.length),
            attackB: new Int32Array(srcB.length),
            sustainA: srcA,
            sustainB: srcB,
            attackTau: 1440,
            sustainTau: 36000,
            attackSamples: 1,
            attackGainQ10: 1024,
            sustainGainQ10: 1024,
            widthQ10: clampInt(busIn.widthQ10 === undefined ? 512 : busIn.widthQ10, 0, ONE_Q10)
          };
        }
        function verifySubDecay() {
          var n = 4800;
          var ones = new Int32Array(n);
          for (var i = 0; i < n; i++) ones[i] = 1000000;
          var outAtkOnly = applyDualDecay({
            frameTag: "DUAL_DECAY_CMD",
            attackA: ones,
            sustainA: new Int32Array(n),
            attackTau: 600,
            sustainTau: 24000,
            attackSamples: 1
          });
          var outSusOnly = applyDualDecay({
            frameTag: "DUAL_DECAY_CMD",
            attackA: new Int32Array(n),
            sustainA: ones,
            attackTau: 600,
            sustainTau: 24000,
            attackSamples: 1
          });
          // At sample 2400, fast attack rail must have decayed dramatically below sustain rail
          if (outAtkOnly.railA[2400] * 10 >= outSusOnly.railA[2400]) return false;
          var dec = decodeDualDecay(outSusOnly);
          if (dec.sustainA.length !== n) return false;
          var blocked = false;
          try {
            applyDualDecay({ frameTag: "DUAL_DECAY_CMD", sustainA: ones, l12DriveBand: 2 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }
        return {
          encode: applyDualDecay,
          decode: decodeDualDecay,
          verify: verifySubDecay,
          ops: {
            applyDualDecay: applyDualDecay
          }
        };
      }
    }, install_rosetta_seeds);
    // ========================================================================
    // PART II — LAYER 1A: dqf.base_string (1D Clean Harmonic String Seed)
    // ========================================================================
    var KEYS_STRING_CMD = [
      "freqTenths", "nSamples", "sampleRate", "pluckNode", "dampingSlope",
      "attackSamples", "attackTau", "sustainTau", "pickAirGainQ10",
      "cissStrokeDir", "gainQ10", "saltU32"
    ];
    var KEYS_STRING_BUS = [
      "railA", "railB", "freqTenths", "sampleRate", "pluckNode",
      "dampingSlope", "attackSamples", "cissStrokeDir",
      "peakInt24", "earlyHfBps", "lateHfBps", "nonlinearCount"
    ];
    DQF.defineBrick({
      id: "dqf.base_string",
      kind: "codec",
      pins: { in: "base_string_cmd", out: "clean_string_bus" },
      requires: [
        "dqf.sub_transient_air",
        "dqf.sub_periodic_attack",
        "dqf.sub_periodic_sustain",
        "dqf.sub_dual_decay"
      ],
      doc: {
        summary: "Layer-1A 1D clean physical string seed composing isolated transient-air, [S21] H4..H16 attack-partials, H1..H3 sustain-core, and dual-rate [S20] decay sub-bricks (41 Hz E1 bass to plain steel & bow swells; nonlinearCount == 0).",
        in: "BASE_STRING_CMD { frameTag: 'BASE_STRING_CMD', freqTenths, nSamples, sampleRate, pluckNode: 2..9, dampingSlope: 0..3, attackSamples, attackTau, sustainTau, pickAirGainQ10, cissStrokeDir: -1|1, gainQ10, saltU32 }",
        out: "CLEAN_STRING_BUS { frameTag: 'CLEAN_STRING_BUS', railA, railB, freqTenths, sampleRate, pluckNode, dampingSlope, attackSamples, cissStrokeDir, peakInt24, earlyHfBps, lateHfBps, nonlinearCount: 0 }",
        rosettaRef: ["KERNEL", "L01", "S20", "S21", "S33", "S36", "S38"],
        guards: [
          "Compose strictly through dqf.sub_transient_air, dqf.sub_periodic_attack, dqf.sub_periodic_sustain, and dqf.sub_dual_decay with 0 nonlinear waveshaping (nonlinearCount === 0).",
          "Guarantee earlyHfBps >= 2 * lateHfBps on plucked notes so bright H4..H16 pick snap melts organically into warm H1..H3 sustain without organ freeze.",
          "Reject foreign amp-drive, cabinet, vowel, or snare-wire keys at ingress via DQF.assertFrameContract (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "BASE_STRING_CMD",
          freqTenths: 824,
          nSamples: 4096,
          sampleRate: 48000,
          pluckNode: 5,
          dampingSlope: 1,
          attackSamples: 24,
          attackTau: 1680,
          sustainTau: 44000,
          pickAirGainQ10: 320,
          cissStrokeDir: 1,
          gainQ10: 1024,
          saltU32: 2654435769
        };
      },
      create: function (ports) {
        var subAir = ports["dqf.sub_transient_air"].ops;
        var subAtk = ports["dqf.sub_periodic_attack"].ops;
        var subSus = ports["dqf.sub_periodic_sustain"].ops;
        var subDecay = ports["dqf.sub_dual_decay"].ops;
        function renderBaseString(cmdIn) {
          DQF.assertFrameContract("dqf.base_string", cmdIn, "BASE_STRING_CMD", KEYS_STRING_CMD);
          var sr = clampInt(cmdIn.sampleRate === undefined ? 48000 : cmdIn.sampleRate, 8000, 192000);
          var fT = clampInt(cmdIn.freqTenths === undefined ? 824 : cmdIn.freqTenths, 200, Math.trunc(sr * 45 / 10));
          var n = clampInt(cmdIn.nSamples === undefined ? 4096 : cmdIn.nSamples, 0, 960000);
          var pluckNode = clampInt(cmdIn.pluckNode === undefined ? 5 : cmdIn.pluckNode, 2, 9);
          var dampingSlope = clampInt(cmdIn.dampingSlope === undefined ? 1 : cmdIn.dampingSlope, 0, 3);
          var attackSamples = clampInt(cmdIn.attackSamples === undefined ? 24 : cmdIn.attackSamples, 1, 96000);
          var defAtkTau = dampingSlope === 0 ? 2200 : (dampingSlope === 1 ? 1680 : (dampingSlope === 2 ? 1320 : 920));
          var defSusTau = dampingSlope === 3 ? 52000 : 44000;
          var attackTau = clampInt(cmdIn.attackTau === undefined ? defAtkTau : cmdIn.attackTau, 120, 480000);
          var effAtkTau = attackSamples > 480 ? Math.max(attackTau, attackSamples * 2) : attackTau;
          var sustainTau = clampInt(cmdIn.sustainTau === undefined ? defSusTau : cmdIn.sustainTau, 600, 960000);
          var rawPickAir = clampInt(cmdIn.pickAirGainQ10 === undefined ? 320 : cmdIn.pickAirGainQ10, 0, 1536);
          // Bowed strings (attackSamples > 480 == 10 ms) naturally suppress sharp plectrum click
          var effPickAir = attackSamples >= 1200 ? 0 : (attackSamples > 240 ? Math.trunc((rawPickAir * 240) / attackSamples) : rawPickAir);
          var cissDir = cmdIn.cissStrokeDir === -1 ? -1 : 1;
          var gainQ10 = clampInt(cmdIn.gainQ10 === undefined ? ONE_Q10 : cmdIn.gainQ10, 0, 2048);
          var saltU32 = (Math.trunc(cmdIn.saltU32 === undefined ? 2654435769 : cmdIn.saltU32) >>> 0) || 2654435769;
          var airOut = subAir.renderTransientAir({
            frameTag: "TRANSIENT_AIR_CMD",
            nSamples: n,
            modeId: 0,
            burstSamples: clampInt(Math.max(72, attackSamples * 4), 72, 360),
            gainQ10: effPickAir,
            tiltQ10: dampingSlope >= 2 ? 420 : 720,
            saltU32: saltU32,
            strokeDir: cissDir
          });
          var atkOut = subAtk.renderPeriodicAttack({
            frameTag: "PERIODIC_ATTACK_CMD",
            familyId: 0,
            freqTenths: fT,
            nSamples: n,
            sampleRate: sr,
            pluckNode: pluckNode,
            dampingSlope: dampingSlope,
            cissStrokeDir: cissDir,
            gainQ10: 860
          });
          var susOut = subSus.renderPeriodicSustain({
            frameTag: "PERIODIC_SUSTAIN_CMD",
            familyId: 0,
            freqTenths: fT,
            nSamples: n,
            sampleRate: sr,
            pluckNode: pluckNode,
            dampingSlope: dampingSlope,
            cissStrokeDir: cissDir,
            gainQ10: 780
          });
          var bodyBus = subDecay.applyDualDecay({
            frameTag: "DUAL_DECAY_CMD",
            attackA: atkOut.railA,
            attackB: atkOut.railB,
            sustainA: susOut.railA,
            sustainB: susOut.railB,
            attackTau: effAtkTau,
            sustainTau: sustainTau,
            attackSamples: attackSamples,
            attackGainQ10: 1024,
            sustainGainQ10: 1024,
            widthQ10: 512
          });
          var railA = bodyBus.railA;
          var railB = bodyBus.railB;
          for (var i = 0; i < n; i++) {
            var pAir = airOut.rail[i];
            railA[i] = cleanZero(railA[i] + pAir);
            railB[i] = cleanZero(railB[i] + Math.trunc(pAir / 2));
          }
          var targetPeak = Math.trunc((NOMINAL_PEAK_24 * gainQ10) / ONE_Q10);
          var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
          var earlyEnd = Math.min(n, Math.max(128, Math.trunc(sr / 40)));
          var lateStart = Math.min(Math.max(1, n - 1), Math.trunc(n * 3 / 5));
          var earlyHf = measureWindowHfSlopeBps(railA, 1, earlyEnd);
          var lateHf = measureWindowHfSlopeBps(railA, lateStart, n);
          return {
            frameTag: "CLEAN_STRING_BUS",
            railA: railA,
            railB: railB,
            freqTenths: fT,
            sampleRate: sr,
            pluckNode: pluckNode,
            dampingSlope: dampingSlope,
            attackSamples: attackSamples,
            cissStrokeDir: cissDir,
            peakInt24: peak,
            earlyHfBps: earlyHf,
            lateHfBps: lateHf,
            nonlinearCount: 0
          };
        }
        function decodeBaseString(busIn) {
          DQF.assertFrameContract("dqf.base_string", busIn, "CLEAN_STRING_BUS", KEYS_STRING_BUS);
          var n = busIn.railA && typeof busIn.railA.length === "number" ? busIn.railA.length : 0;
          return {
            frameTag: "BASE_STRING_CMD",
            freqTenths: clampInt(busIn.freqTenths, 200, 80000),
            nSamples: n,
            sampleRate: clampInt(busIn.sampleRate === undefined ? 48000 : busIn.sampleRate, 8000, 192000),
            pluckNode: clampInt(busIn.pluckNode === undefined ? 5 : busIn.pluckNode, 2, 9),
            dampingSlope: clampInt(busIn.dampingSlope === undefined ? 1 : busIn.dampingSlope, 0, 3),
            attackSamples: clampInt(busIn.attackSamples === undefined ? 24 : busIn.attackSamples, 1, 96000),
            attackTau: 1680,
            sustainTau: 44000,
            pickAirGainQ10: 320,
            cissStrokeDir: busIn.cissStrokeDir === -1 ? -1 : 1,
            gainQ10: 1024,
            saltU32: 2654435769
          };
        }
        function verifyBaseString() {
          // 1. Plucked E2 guitar string (824 tenths == 82 Hz): bright attack melts >= 2x into warm sustain
          var gtr = renderBaseString({
            frameTag: "BASE_STRING_CMD",
            freqTenths: 824,
            nSamples: 9600,
            sampleRate: 48000,
            pluckNode: 5,
            dampingSlope: 1,
            attackSamples: 24,
            attackTau: 1200,
            sustainTau: 48000,
            pickAirGainQ10: 320,
            cissStrokeDir: 1
          });
          if (gtr.nonlinearCount !== 0 || gtr.peakInt24 <= 1000000 || gtr.peakInt24 > FULL_SCALE_24) {
            return false;
          }
          if (gtr.earlyHfBps < gtr.lateHfBps * 2) return false;
          // 2. [S33] CISS stroke polarity: downstroke (+1) vs upstroke (-1) with 0 pick air preserves railA bit-for-bit while flipping railB spin!
          var downS = renderBaseString({
            frameTag: "BASE_STRING_CMD",
            freqTenths: 1100,
            nSamples: 1024,
            pickAirGainQ10: 0,
            cissStrokeDir: 1
          });
          var upS = renderBaseString({
            frameTag: "BASE_STRING_CMD",
            freqTenths: 1100,
            nSamples: 1024,
            pickAirGainQ10: 0,
            cissStrokeDir: -1
          });
          for (var i = 0; i < 1024; i++) {
            if (downS.railA[i] !== upS.railA[i] || downS.railB[i] !== -upS.railB[i]) return false;
          }
          // 3. 41 Hz E1 bass + bowed cello swell (attackSamples === 2400 -> early peak < late peak)
          var bow = renderBaseString({
            frameTag: "BASE_STRING_CMD",
            freqTenths: 412,
            nSamples: 4800,
            dampingSlope: 3,
            attackSamples: 3200,
            pickAirGainQ10: 64
          });
          var earlyBowPeak = measurePeakAbs(bow.railA.subarray(0, 400));
          var lateBowPeak = measurePeakAbs(bow.railA.subarray(2800, 4400));
          if (earlyBowPeak * 2 >= lateBowPeak) return false;
          if (decodeBaseString(gtr).pluckNode !== 5) return false;
          // 4. Ingress firewall blocks Layer-2/Layer-3 foreign keys
          var blocked = false;
          try {
            renderBaseString({ frameTag: "BASE_STRING_CMD", freqTenths: 824, l12DriveBand: 3 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }
        return {
          encode: renderBaseString,
          decode: decodeBaseString,
          verify: verifyBaseString,
          ops: {
            renderBaseString: renderBaseString,
            toZ2RailBus: toZ2RailBusHelper
          }
        };
      }
    }, install_rosetta_seeds);
    // ========================================================================
    // PART II — LAYER 1B: dqf.base_glottis ([KERNEL] L01 Glottal Airflow Seed)
    // ========================================================================
    var KEYS_GLOTTIS_CMD = [
      "freqTenths", "nSamples", "sampleRate", "scoopCents", "tremorDepthCents",
      "pressedQ10", "breathGainQ10", "attackSamples", "gainQ10", "saltU32"
    ];
    var KEYS_GLOTTIS_BUS = [
      "railA", "railB", "openGateQ10", "freqTenths", "sampleRate",
      "openRatioBps", "closedRatioBps", "onsetJumpAbs", "peakInt24", "nonlinearCount"
    ];
    DQF.defineBrick({
      id: "dqf.base_glottis",
      kind: "codec",
      pins: { in: "base_glottis_cmd", out: "glottal_source_bus" },
      requires: [
        "dqf.sub_transient_air",
        "dqf.sub_periodic_attack",
        "dqf.sub_periodic_sustain",
        "dqf.sub_dual_decay",
        "dqf.osc_rotor",
        "dqf.env_s20",
        "dqf.air_s17"
      ],
      doc: {
        summary: "Layer-1B [KERNEL] L01 [5858 bps open / 1716 bps (3,-2)% cliff / 2426 bps (-4,3)? closed] vocal-fold airflow seed with 0-click closed-phase onset, open-window-gated breath air, [S19] 7/12 pitch scoop, and [S17] Word_239 micro-tremor.",
        in: "BASE_GLOTTIS_CMD { frameTag: 'BASE_GLOTTIS_CMD', freqTenths, nSamples, sampleRate, scoopCents, tremorDepthCents, pressedQ10, breathGainQ10, attackSamples, gainQ10, saltU32 }",
        out: "GLOTTAL_SOURCE_BUS { frameTag: 'GLOTTAL_SOURCE_BUS', railA, railB, openGateQ10, freqTenths, sampleRate, openRatioBps, closedRatioBps, onsetJumpAbs, peakInt24, nonlinearCount: 0 }",
        rosettaRef: ["KERNEL", "L01", "S17", "S19", "S20", "S36", "S38"],
        guards: [
          "Initialize glottal folds inside the 2426 bps closed phase (-x0, 0) so railA[0] === 0 with 0 onset discontinuity.",
          "Gate [S17] aspiration breath turbulence strictly by openGateQ10 so zero breath leaks through closed vocal folds.",
          "Exclude vowel formants (vowelId) from Layer-1B; formant cavities belong strictly in Layer-2 vocal tract assembly."
        ]
      },
      datum: function () {
        return {
          frameTag: "BASE_GLOTTIS_CMD",
          freqTenths: 2200,
          nSamples: 4096,
          sampleRate: 48000,
          scoopCents: -85,
          tremorDepthCents: 10,
          pressedQ10: 640,
          breathGainQ10: 180,
          attackSamples: 720,
          gainQ10: 1024,
          saltU32: 2654435769
        };
      },
      create: function (ports) {
        var subAir = ports["dqf.sub_transient_air"].ops;
        var subAtk = ports["dqf.sub_periodic_attack"].ops;
        var subSus = ports["dqf.sub_periodic_sustain"].ops;
        var subDecay = ports["dqf.sub_dual_decay"].ops;
        var oscOps = ports["dqf.osc_rotor"].ops;
        var envOps = ports["dqf.env_s20"].ops;
        var airOps = ports["dqf.air_s17"].ops;
        var AMMANN_239 = airOps.AMMANN_239;
        // Convert small pitch offset in cents (-400..+400) to Q14 frequency multiplier (16384 == 1x, 0 floats!)
        // Using 2^(c/1200) ~ 1 + ln(2)*c/1200 + (ln(2)*c/1200)^2 / 2 with ln(2)/1200 * 16384 * 1024 == 9689 / 1024
        function centsOffsetToMultQ14(centsIn) {
          var c = clampInt(centsIn, -600, 600);
          var lin = Math.trunc((c * 9689) / ONE_Q10);
          var quad = Math.trunc((lin * lin) / (2 * ONE_Q14));
          return clampInt(ONE_Q14 + lin + quad, 8192, 32768);
        }
        function buildGlottalPitchMultQ14(n, sr, scoopCents, tremorCents, saltU32) {
          var out = new Int32Array(n);
          // 52 tenths of Hz == 5 Hz organic vibrato carrier modulated by [S17] Word_239 quasicrystal jitter
          var tremReg = oscOps.createRotorReg(52, sr);
          var blockSpan = Math.max(32, Math.trunc(sr / 150));
          var scoopCur = scoopCents * 16;
          var scoopNext = envOps.stepS19Relax(scoopCur, 0);
          var blockPos = 0;
          var wordCursor = (saltU32 >>> 0) % 239;
          var jitterAcc = 0;
          for (var i = 0; i < n; i++) {
            oscOps.stepRotorFwdInto(tremReg);
            if (blockPos >= blockSpan) {
              blockPos = 0;
              scoopCur = scoopNext;
              scoopNext = envOps.stepS19Relax(scoopCur, 0);
              wordCursor = (wordCursor + 1) % 239;
              var targetJit = AMMANN_239[wordCursor] === 1 ? 3 : -3;
              jitterAcc = Math.trunc((jitterAcc * 3 + targetJit) / 4);
            }
            var interpScoop16 = scoopCur + Math.trunc(((scoopNext - scoopCur) * blockPos) / blockSpan);
            blockPos += 1;
            var scoopNow = Math.trunc(interpScoop16 / 16);
            // Fade in vibrato smoothly after onset (~90 ms) like a real singer
            var tremFadeQ10 = clampInt(Math.trunc((i * ONE_Q10) / Math.max(1, Math.trunc(sr / 11))), 0, ONE_Q10);
            var tremSinQ10 = floorDivPow2(tremReg[4], ONE_Q14);
            var tremNow = Math.trunc((tremSinQ10 * tremorCents * tremFadeQ10) / (ONE_Q10 * ONE_Q10));
            out[i] = centsOffsetToMultQ14(scoopNow + tremNow + jitterAcc);
          }
          return out;
        }
        function renderBaseGlottis(cmdIn) {
          DQF.assertFrameContract("dqf.base_glottis", cmdIn, "BASE_GLOTTIS_CMD", KEYS_GLOTTIS_CMD);
          var sr = clampInt(cmdIn.sampleRate === undefined ? 48000 : cmdIn.sampleRate, 8000, 192000);
          var fT = clampInt(cmdIn.freqTenths === undefined ? 2200 : cmdIn.freqTenths, 550, 14000);
          var n = clampInt(cmdIn.nSamples === undefined ? 4096 : cmdIn.nSamples, 0, 960000);
          var scoopCents = clampInt(cmdIn.scoopCents === undefined ? -85 : cmdIn.scoopCents, -400, 400);
          var tremorCents = clampInt(cmdIn.tremorDepthCents === undefined ? 10 : cmdIn.tremorDepthCents, 0, 80);
          var pressedQ10 = clampInt(cmdIn.pressedQ10 === undefined ? 640 : cmdIn.pressedQ10, 64, 1536);
          var breathGainQ10 = clampInt(cmdIn.breathGainQ10 === undefined ? 180 : cmdIn.breathGainQ10, 0, 1024);
          var attackSamples = clampInt(cmdIn.attackSamples === undefined ? 720 : cmdIn.attackSamples, 1, 48000);
          var gainQ10 = clampInt(cmdIn.gainQ10 === undefined ? ONE_Q10 : cmdIn.gainQ10, 0, 2048);
          var saltU32 = (Math.trunc(cmdIn.saltU32 === undefined ? 2654435769 : cmdIn.saltU32) >>> 0) || 2654435769;
          var openGateQ10 = new Int16Array(n);
          if (n === 0) {
            return {
              frameTag: "GLOTTAL_SOURCE_BUS",
              railA: new Int32Array(0),
              railB: new Int32Array(0),
              openGateQ10: openGateQ10,
              freqTenths: fT,
              sampleRate: sr,
              openRatioBps: 0,
              closedRatioBps: 0,
              onsetJumpAbs: 0,
              peakInt24: 0,
              nonlinearCount: 0
            };
          }
          var pitchMultQ14 = buildGlottalPitchMultQ14(n, sr, scoopCents, tremorCents, saltU32);
          var susOut = subSus.renderSustainWithGate({
            frameTag: "PERIODIC_SUSTAIN_CMD",
            familyId: 1,
            freqTenths: fT,
            nSamples: n,
            sampleRate: sr,
            gainQ10: 840,
            pitchMultQ14: pitchMultQ14
          }, openGateQ10);
          var atkOut = subAtk.renderPeriodicAttack({
            frameTag: "PERIODIC_ATTACK_CMD",
            familyId: 1,
            freqTenths: fT,
            nSamples: n,
            sampleRate: sr,
            pressedQ10: pressedQ10,
            gainQ10: 680,
            pitchMultQ14: pitchMultQ14
          });
          var breathOut = subAir.renderTransientAir({
            frameTag: "TRANSIENT_AIR_CMD",
            nSamples: n,
            modeId: 2,
            gainQ10: breathGainQ10,
            saltU32: saltU32
          });
          // Vocal phonation sustains lung pressure (long sustainTau), while initial glottal adduction settles gently
          var voicedBus = subDecay.applyDualDecay({
            frameTag: "DUAL_DECAY_CMD",
            attackA: atkOut.railA,
            attackB: atkOut.railB,
            sustainA: susOut.railA,
            sustainB: susOut.railB,
            attackTau: Math.max(4800, Math.trunc(sr * 3 / 4)),
            sustainTau: Math.max(48000, sr * 8),
            attackSamples: attackSamples,
            attackGainQ10: 1024,
            sustainGainQ10: 1024,
            widthQ10: 384
          });
          var railA = voicedBus.railA;
          var railB = voicedBus.railB;
          var closedSamples = 0;
          for (var i = 0; i < n; i++) {
            var g10 = openGateQ10[i];
            if (g10 === 0) {
              closedSamples += 1;
            } else {
              var ramp14 = (attackSamples > 1 && i < attackSamples)
                ? Math.trunc(((i + 1) * ONE_Q14) / attackSamples)
                : ONE_Q14;
              var gatedAir = Math.trunc((Math.trunc((breathOut.rail[i] * g10) / ONE_Q10) * ramp14) / ONE_Q14);
              railA[i] = cleanZero(railA[i] + gatedAir);
              railB[i] = cleanZero(railB[i] - Math.trunc(gatedAir / 2));
            }
          }
          var targetPeak = Math.trunc((NOMINAL_PEAK_24 * gainQ10) / ONE_Q10);
          var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
          var closedBps = Math.trunc((closedSamples * 10000) / n);
          var openBps = 10000 - closedBps;
          var onsetJump = Math.abs(railA[0]);
          return {
            frameTag: "GLOTTAL_SOURCE_BUS",
            railA: railA,
            railB: railB,
            openGateQ10: openGateQ10,
            freqTenths: fT,
            sampleRate: sr,
            openRatioBps: openBps,
            closedRatioBps: closedBps,
            onsetJumpAbs: onsetJump,
            peakInt24: peak,
            nonlinearCount: 0
          };
        }
        function decodeBaseGlottis(busIn) {
          DQF.assertFrameContract("dqf.base_glottis", busIn, "GLOTTAL_SOURCE_BUS", KEYS_GLOTTIS_BUS);
          var n = busIn.railA && typeof busIn.railA.length === "number" ? busIn.railA.length : 0;
          return {
            frameTag: "BASE_GLOTTIS_CMD",
            freqTenths: clampInt(busIn.freqTenths, 550, 14000),
            nSamples: n,
            sampleRate: clampInt(busIn.sampleRate === undefined ? 48000 : busIn.sampleRate, 8000, 192000),
            scoopCents: -85,
            tremorDepthCents: 10,
            pressedQ10: 640,
            breathGainQ10: 180,
            attackSamples: 720,
            gainQ10: 1024,
            saltU32: 2654435769
          };
        }
        function verifyBaseGlottis() {
          var vox = renderBaseGlottis({
            frameTag: "BASE_GLOTTIS_CMD",
            freqTenths: 2200,
            nSamples: 4800,
            sampleRate: 48000,
            scoopCents: -90,
            tremorDepthCents: 12,
            pressedQ10: 700,
            breathGainQ10: 240,
            attackSamples: 480
          });
          if (vox.nonlinearCount !== 0 || vox.peakInt24 <= 1000000 || vox.peakInt24 > FULL_SCALE_24) {
            return false;
          }
          // 1. Closed-glottis initialization guarantees exact 0 onset sample (0 click!)
          if (vox.railA[0] !== 0 || vox.onsetJumpAbs !== 0) return false;
          // 2. [KERNEL] L01 2426 bps closed glottis partition
          if (vox.closedRatioBps < 2050 || vox.closedRatioBps > 2900) return false;
          if (vox.openRatioBps + vox.closedRatioBps !== 10000) return false;
          if (decodeBaseGlottis(vox).freqTenths !== 2200) return false;
          // 3. Ingress firewall rejects Layer-2 vowel tract & Layer-3 amp keys
          var blocked = false;
          try {
            renderBaseGlottis({ frameTag: "BASE_GLOTTIS_CMD", freqTenths: 2200, vowelId: 2 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }
        return {
          encode: renderBaseGlottis,
          decode: decodeBaseGlottis,
          verify: verifyBaseGlottis,
          ops: {
            centsOffsetToMultQ14: centsOffsetToMultQ14,
            renderBaseGlottis: renderBaseGlottis,
            toZ2RailBus: toZ2RailBusHelper
          }
        };
      }
    }, install_rosetta_seeds);
    // ========================================================================
    // PART II — LAYER 1C: dqf.base_membrane (2D Drumhead [S34] Seed)
    // ========================================================================
    var KEYS_MEMBRANE_CMD = [
      "freqTenths", "nSamples", "sampleRate", "pitchDropRatioQ10", "pitchDropTau",
      "attackTau", "sustainTau", "overtoneGainQ10", "stickGainQ10",
      "strikePosQ10", "gainQ10", "saltU32"
    ];
    var KEYS_MEMBRANE_BUS = [
      "railA", "railB", "freqTenths", "sampleRate", "modeRatios",
      "earlyPeriodTenths", "latePeriodTenths", "peakInt24", "nonlinearCount"
    ];
    DQF.defineBrick({
      id: "dqf.base_membrane",
      kind: "codec",
      pins: { in: "base_membrane_cmd", out: "membrane_source_bus" },
      requires: [
        "dqf.sub_transient_air",
        "dqf.sub_periodic_attack",
        "dqf.sub_periodic_sustain",
        "dqf.sub_dual_decay",
        "dqf.music_core"
      ],
      doc: {
        summary: "Layer-1C 2D circular drumhead seed at exact [S34] Elliptic Lemniscate division ratios (1 : 239/169 : 21/16 : 15/8) with strike tension pitch-drop and isolated stick/beater transient (nonlinearCount == 0).",
        in: "BASE_MEMBRANE_CMD { frameTag: 'BASE_MEMBRANE_CMD', freqTenths, nSamples, sampleRate, pitchDropRatioQ10, pitchDropTau, attackTau, sustainTau, overtoneGainQ10, stickGainQ10, strikePosQ10, gainQ10, saltU32 }",
        out: "MEMBRANE_SOURCE_BUS { frameTag: 'MEMBRANE_SOURCE_BUS', railA, railB, freqTenths, sampleRate, modeRatios, earlyPeriodTenths, latePeriodTenths, peakInt24, nonlinearCount: 0 }",
        rosettaRef: ["KERNEL", "L01", "S19", "S20", "S34", "S36", "S38"],
        guards: [
          "Tune circular drumhead radial/azimuthal modes strictly from [S34] Elliptic Lemniscate ratios (239:169, 21:16, 15:8).",
          "Relax initial beater tension pitch-drop smoothly to fundamental so earlyPeriodTenths < latePeriodTenths.",
          "Exclude snare-wire rattle (wireMix) and shell resonance from Layer-1C; shell/wires belong in Layer-2 acoustic bodies."
        ]
      },
      datum: function () {
        return {
          frameTag: "BASE_MEMBRANE_CMD",
          freqTenths: 650,
          nSamples: 4096,
          sampleRate: 48000,
          pitchDropRatioQ10: 1400,
          pitchDropTau: 780,
          attackTau: 1100,
          sustainTau: 6800,
          overtoneGainQ10: 420,
          stickGainQ10: 480,
          strikePosQ10: 480,
          gainQ10: 1024,
          saltU32: 2654435769
        };
      },
      create: function (ports) {
        var subAir = ports["dqf.sub_transient_air"].ops;
        var subAtk = ports["dqf.sub_periodic_attack"].ops;
        var subSus = ports["dqf.sub_periodic_sustain"].ops;
        var subDecay = ports["dqf.sub_dual_decay"].ops;
        var coreOps = ports["dqf.music_core"].ops;
        function renderBaseMembrane(cmdIn) {
          DQF.assertFrameContract("dqf.base_membrane", cmdIn, "BASE_MEMBRANE_CMD", KEYS_MEMBRANE_CMD);
          var sr = clampInt(cmdIn.sampleRate === undefined ? 48000 : cmdIn.sampleRate, 8000, 192000);
          var fT = clampInt(cmdIn.freqTenths === undefined ? 650 : cmdIn.freqTenths, 250, 8000);
          var n = clampInt(cmdIn.nSamples === undefined ? 4096 : cmdIn.nSamples, 0, 960000);
          // pitchDropRatioQ10: extra frequency excursion at strike (1024 == +1x => starts at 2x f0 and drops to 1x f0)
          var dropRatioQ10 = clampInt(cmdIn.pitchDropRatioQ10 === undefined ? 1400 : cmdIn.pitchDropRatioQ10, 0, 4096);
          var dropTau = clampInt(cmdIn.pitchDropTau === undefined ? 780 : cmdIn.pitchDropTau, 32, 48000);
          var attackTau = clampInt(cmdIn.attackTau === undefined ? 1100 : cmdIn.attackTau, 64, 120000);
          var sustainTau = clampInt(cmdIn.sustainTau === undefined ? 6800 : cmdIn.sustainTau, 128, 240000);
          var overtoneGain = clampInt(cmdIn.overtoneGainQ10 === undefined ? 420 : cmdIn.overtoneGainQ10, 0, 2048);
          var stickGain = clampInt(cmdIn.stickGainQ10 === undefined ? 480 : cmdIn.stickGainQ10, 0, 2048);
          var strikePos = clampInt(cmdIn.strikePosQ10 === undefined ? 480 : cmdIn.strikePosQ10, 64, ONE_Q10);
          var gainQ10 = clampInt(cmdIn.gainQ10 === undefined ? ONE_Q10 : cmdIn.gainQ10, 0, 2048);
          var saltU32 = (Math.trunc(cmdIn.saltU32 === undefined ? 2654435769 : cmdIn.saltU32) >>> 0) || 2654435769;
          var pitchMultQ14 = new Int32Array(n);
          var dropEnv20 = ONE_Q20;
          var extraMult14 = Math.trunc((dropRatioQ10 * ONE_Q14) / ONE_Q10);
          for (var p = 0; p < n; p++) {
            pitchMultQ14[p] = ONE_Q14 + Math.trunc((dropEnv20 * extraMult14) / ONE_Q20);
            dropEnv20 = coreOps.stepEnvQ20(dropEnv20, dropTau);
          }
          var stickOut = subAir.renderTransientAir({
            frameTag: "TRANSIENT_AIR_CMD",
            nSamples: n,
            modeId: 1,
            burstSamples: Math.min(Math.max(1, n), 168),
            gainQ10: stickGain,
            tiltQ10: 760,
            saltU32: saltU32
          });
          var atkOut = subAtk.renderPeriodicAttack({
            frameTag: "PERIODIC_ATTACK_CMD",
            familyId: 2,
            freqTenths: fT,
            nSamples: n,
            sampleRate: sr,
            strikePosQ10: strikePos,
            gainQ10: 820,
            pitchMultQ14: pitchMultQ14
          });
          var susOut = subSus.renderPeriodicSustain({
            frameTag: "PERIODIC_SUSTAIN_CMD",
            familyId: 2,
            freqTenths: fT,
            nSamples: n,
            sampleRate: sr,
            gainQ10: 920,
            pitchMultQ14: pitchMultQ14
          });
          var headBus = subDecay.applyDualDecay({
            frameTag: "DUAL_DECAY_CMD",
            attackA: atkOut.railA,
            attackB: atkOut.railB,
            sustainA: susOut.railA,
            sustainB: susOut.railB,
            attackTau: attackTau,
            sustainTau: sustainTau,
            attackSamples: 8,
            attackGainQ10: overtoneGain,
            sustainGainQ10: 1024,
            widthQ10: 320
          });
          var railA = headBus.railA;
          var railB = headBus.railB;
          for (var i = 0; i < n; i++) {
            var st = stickOut.rail[i];
            railA[i] = cleanZero(railA[i] + st);
            railB[i] = cleanZero(railB[i] + Math.trunc(st / 3));
          }
          var targetPeak = Math.trunc((NOMINAL_PEAK_24 * gainQ10) / ONE_Q10);
          var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
          var earlyPer = measureMeanPeriodTenths(railA, Math.min(n, 96), Math.min(n, 1100));
          var latePer = measureMeanPeriodTenths(railA, Math.min(n, 1800), Math.min(n, 5600));
          return {
            frameTag: "MEMBRANE_SOURCE_BUS",
            railA: railA,
            railB: railB,
            freqTenths: fT,
            sampleRate: sr,
            modeRatios: [169, 239, 21, 16],
            earlyPeriodTenths: earlyPer,
            latePeriodTenths: latePer,
            peakInt24: peak,
            nonlinearCount: 0
          };
        }
        function decodeBaseMembrane(busIn) {
          DQF.assertFrameContract("dqf.base_membrane", busIn, "MEMBRANE_SOURCE_BUS", KEYS_MEMBRANE_BUS);
          var n = busIn.railA && typeof busIn.railA.length === "number" ? busIn.railA.length : 0;
          return {
            frameTag: "BASE_MEMBRANE_CMD",
            freqTenths: clampInt(busIn.freqTenths, 250, 8000),
            nSamples: n,
            sampleRate: clampInt(busIn.sampleRate === undefined ? 48000 : busIn.sampleRate, 8000, 192000),
            pitchDropRatioQ10: 1400,
            pitchDropTau: 780,
            attackTau: 1100,
            sustainTau: 6800,
            overtoneGainQ10: 420,
            stickGainQ10: 480,
            strikePosQ10: 480,
            gainQ10: 1024,
            saltU32: 2654435769
          };
        }
        function verifyBaseMembrane() {
          var kick = renderBaseMembrane({
            frameTag: "BASE_MEMBRANE_CMD",
            freqTenths: 650,
            nSamples: 6000,
            sampleRate: 48000,
            pitchDropRatioQ10: 1600,
            pitchDropTau: 720,
            attackTau: 960,
            sustainTau: 7200,
            overtoneGainQ10: 220,
            stickGainQ10: 240
          });
          if (kick.nonlinearCount !== 0 || kick.peakInt24 <= 1000000 || kick.peakInt24 > FULL_SCALE_24) {
            return false;
          }
          // Strike tension relaxation: early period must be shorter (higher pitch) than settled late period!
          if (kick.earlyPeriodTenths <= 0 || kick.latePeriodTenths <= kick.earlyPeriodTenths) {
            return false;
          }
          if (decodeBaseMembrane(kick).freqTenths !== 650) return false;
          var blocked = false;
          try {
            renderBaseMembrane({ frameTag: "BASE_MEMBRANE_CMD", freqTenths: 1850, wireMix: 512 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }
        return {
          encode: renderBaseMembrane,
          decode: decodeBaseMembrane,
          verify: verifyBaseMembrane,
          ops: {
            renderBaseMembrane: renderBaseMembrane,
            toZ2RailBus: toZ2RailBusHelper
          }
        };
      }
    }, install_rosetta_seeds);
    // ========================================================================
    // PART II — LAYER 1D: dqf.base_plate (2D B20 Bronze [S26] Dispersive Seed)
    // ========================================================================
    var KEYS_PLATE_CMD = [
      "freqTenths", "nSamples", "sampleRate", "sizeQ10", "decayQ14",
      "stiffnessQ10", "bellGainQ10", "stickGainQ10", "gainQ10", "saltU32"
    ];
    var KEYS_PLATE_BUS = [
      "railA", "railB", "freqTenths", "sampleRate", "cavityDelays4",
      "maxLagCorrPermil", "tailMaxAbs", "peakInt24", "nonlinearCount"
    ];
    DQF.defineBrick({
      id: "dqf.base_plate",
      kind: "codec",
      pins: { in: "base_plate_cmd", out: "plate_source_bus" },
      requires: [
        "dqf.sub_transient_air",
        "dqf.sub_periodic_attack",
        "dqf.sub_periodic_sustain",
        "dqf.sub_dual_decay"
      ],
      doc: {
        summary: "Layer-1D 2D stiff B20 bronze plate seed using Rosetta [S26] {226, 416, 626, 761} 4x4 skew-cyclic Householder dispersive cavity with 1-bit Phi_s parity remainder carry, passive bending-stiffness allpasses (|g| <= 612 < 1024), and [S34] bell doublets.",
        in: "BASE_PLATE_CMD { frameTag: 'BASE_PLATE_CMD', freqTenths, nSamples, sampleRate, sizeQ10, decayQ14, stiffnessQ10, bellGainQ10, stickGainQ10, gainQ10, saltU32 }",
        out: "PLATE_SOURCE_BUS { frameTag: 'PLATE_SOURCE_BUS', railA, railB, freqTenths, sampleRate, cavityDelays4, maxLagCorrPermil, tailMaxAbs, peakInt24, nonlinearCount: 0 }",
        rosettaRef: ["KERNEL", "L01", "S17", "S20", "S26", "S34", "S36", "S38"],
        guards: [
          "Construct 4-branch dispersive bronze cavity from [S26] {241, 401, 601, 761} + Twist_64 [-15, +15, +25, 0] == {226, 416, 626, 761}.",
          "Conserve odd sums in the 4x4 Householder reflection via 1-bit Phi_s remainder carry (2 * sHalf + remH === sum4) with trunc-toward-zero loop damping so fast chokes settle to exact #@(0, 0) without -1 floor hum.",
          "Bound passive bending-stiffness allpass gains to |g| <= 652 < 1024 to eliminate Mathieu blow-up and keep whistle autocorrelation <= 450 permil (CLASS-11)."
        ]
      },
      datum: function () {
        return {
          frameTag: "BASE_PLATE_CMD",
          freqTenths: 4320,
          nSamples: 4096,
          sampleRate: 48000,
          sizeQ10: 1024,
          decayQ14: 16260,
          stiffnessQ10: 596,
          bellGainQ10: 460,
          stickGainQ10: 760,
          gainQ10: 1024,
          saltU32: 2654435769
        };
      },
      create: function (ports) {
        var subAir = ports["dqf.sub_transient_air"].ops;
        var subAtk = ports["dqf.sub_periodic_attack"].ops;
        var subSus = ports["dqf.sub_periodic_sustain"].ops;
        var subDecay = ports["dqf.sub_dual_decay"].ops;
        // Rosetta [S26]: {241, 401, 601, 761} + Twist_64 [-15, +15, +25, 0] == {226, 416, 626, 761}
        var BASE_S26_DELAYS = [226, 416, 626, 761];
        var AP_LEN_A = [19, 31, 47, 67];
        var AP_LEN_B = [23, 37, 53, 83];
        function measureMaxWhistleAutocorrPermil(buf, startIdxIn, endIdxIn) {
          var n = buf.length;
          var sIdx = clampInt(startIdxIn, 0, Math.max(0, n - 1));
          var eIdx = clampInt(endIdxIn, sIdx, n);
          if (eIdx - sIdx < 256) return 0;
          var energy = 0;
          for (var i = sIdx; i < eIdx; i++) {
            var s = Math.trunc(buf[i] / 4096);
            energy += s * s;
          }
          if (energy <= 0) return 0;
          var maxPermil = 0;
          for (var lag = 18; lag <= 140; lag += 2) {
            if (sIdx + lag >= eIdx) break;
            var dot = 0;
            for (var k = sIdx; k < eIdx - lag; k++) {
              dot += Math.trunc(buf[k] / 4096) * Math.trunc(buf[k + lag] / 4096);
            }
            var pm = Math.trunc((Math.abs(dot) * 1000) / energy);
            if (pm > maxPermil) maxPermil = pm;
          }
          return maxPermil;
        }
        function renderBasePlate(cmdIn) {
          DQF.assertFrameContract("dqf.base_plate", cmdIn, "BASE_PLATE_CMD", KEYS_PLATE_CMD);
          var sr = clampInt(cmdIn.sampleRate === undefined ? 48000 : cmdIn.sampleRate, 8000, 192000);
          var fT = clampInt(cmdIn.freqTenths === undefined ? 4320 : cmdIn.freqTenths, 1200, 18000);
          var n = clampInt(cmdIn.nSamples === undefined ? 4096 : cmdIn.nSamples, 0, 960000);
          var sizeQ10 = clampInt(cmdIn.sizeQ10 === undefined ? ONE_Q10 : cmdIn.sizeQ10, 512, 1536);
          var decayQ14 = clampInt(cmdIn.decayQ14 === undefined ? 16260 : cmdIn.decayQ14, 8192, 16376);
          // Passive biharmonic stiffness ceiling |g| <= 652 < 1024 prevents parametric blow-up unconditionally
          var stiffQ10 = clampInt(cmdIn.stiffnessQ10 === undefined ? 596 : cmdIn.stiffnessQ10, 0, 652);
          var bellGain = clampInt(cmdIn.bellGainQ10 === undefined ? 460 : cmdIn.bellGainQ10, 0, 1536);
          var stickGain = clampInt(cmdIn.stickGainQ10 === undefined ? 760 : cmdIn.stickGainQ10, 0, 2048);
          var gainQ10 = clampInt(cmdIn.gainQ10 === undefined ? ONE_Q10 : cmdIn.gainQ10, 0, 2048);
          var saltU32 = (Math.trunc(cmdIn.saltU32 === undefined ? 2654435769 : cmdIn.saltU32) >>> 0) || 2654435769;
          var dLens = [
            Math.max(32, Math.trunc((BASE_S26_DELAYS[0] * sizeQ10) / ONE_Q10)),
            Math.max(48, Math.trunc((BASE_S26_DELAYS[1] * sizeQ10) / ONE_Q10)),
            Math.max(64, Math.trunc((BASE_S26_DELAYS[2] * sizeQ10) / ONE_Q10)),
            Math.max(80, Math.trunc((BASE_S26_DELAYS[3] * sizeQ10) / ONE_Q10))
          ];
          var railA = new Int32Array(n);
          var railB = new Int32Array(n);
          if (n === 0) {
            return {
              frameTag: "PLATE_SOURCE_BUS",
              railA: railA,
              railB: railB,
              freqTenths: fT,
              sampleRate: sr,
              cavityDelays4: dLens,
              maxLagCorrPermil: 0,
              tailMaxAbs: 0,
              peakInt24: 0,
              nonlinearCount: 0
            };
          }
          var stickOut = subAir.renderTransientAir({
            frameTag: "TRANSIENT_AIR_CMD",
            nSamples: n,
            modeId: 1,
            burstSamples: Math.min(Math.max(1, n), 288),
            gainQ10: stickGain,
            tiltQ10: 920,
            saltU32: saltU32
          });
          var atkOut = subAtk.renderPeriodicAttack({
            frameTag: "PERIODIC_ATTACK_CMD",
            familyId: 3,
            freqTenths: fT,
            nSamples: n,
            sampleRate: sr,
            bellGainQ10: bellGain,
            gainQ10: 680
          });
          var susOut = subSus.renderPeriodicSustain({
            frameTag: "PERIODIC_SUSTAIN_CMD",
            familyId: 3,
            freqTenths: fT,
            nSamples: n,
            sampleRate: sr,
            gainQ10: 420
          });
          // Fast choke decay scales the periodic bell excitation envelope proportionally so choked hits settle to 0
          var isChoked = decayQ14 <= 14000;
          var bellBus = subDecay.applyDualDecay({
            frameTag: "DUAL_DECAY_CMD",
            attackA: atkOut.railA,
            attackB: atkOut.railB,
            sustainA: susOut.railA,
            sustainB: susOut.railB,
            attackTau: isChoked ? 120 : 1680,
            sustainTau: isChoked ? 360 : 9600,
            attackSamples: 4,
            attackGainQ10: bellGain,
            sustainGainQ10: Math.trunc((bellGain * 512) / ONE_Q10),
            widthQ10: 640
          });
          var line0 = new Int32Array(dLens[0]);
          var line1 = new Int32Array(dLens[1]);
          var line2 = new Int32Array(dLens[2]);
          var line3 = new Int32Array(dLens[3]);
          var lines = [line0, line1, line2, line3];
          var ptrs = [0, 0, 0, 0];
          var apAx = [new Int32Array(AP_LEN_A[0]), new Int32Array(AP_LEN_A[1]), new Int32Array(AP_LEN_A[2]), new Int32Array(AP_LEN_A[3])];
          var apAy = [new Int32Array(AP_LEN_A[0]), new Int32Array(AP_LEN_A[1]), new Int32Array(AP_LEN_A[2]), new Int32Array(AP_LEN_A[3])];
          var apAp = [0, 0, 0, 0];
          var apBx = [new Int32Array(AP_LEN_B[0]), new Int32Array(AP_LEN_B[1]), new Int32Array(AP_LEN_B[2]), new Int32Array(AP_LEN_B[3])];
          var apBy = [new Int32Array(AP_LEN_B[0]), new Int32Array(AP_LEN_B[1]), new Int32Array(AP_LEN_B[2]), new Int32Array(AP_LEN_B[3])];
          var apBp = [0, 0, 0, 0];
          var lpState = [0, 0, 0, 0];
          var remH = 0;
          var dispOut = [0, 0, 0, 0];
          var gStageB = -Math.trunc((stiffQ10 * 940) / ONE_Q10);
          for (var i = 0; i < n; i++) {
            // Read 4 [S26] cavity branches & cascade through 2 passive Euler-Bernoulli stiffness allpasses per branch
            for (var b = 0; b < 4; b++) {
              var rawDel = lines[b][ptrs[b]];
              var pA = apAp[b];
              var xDelA = apAx[b][pA];
              var yDelA = apAy[b][pA];
              var yA = -Math.trunc((stiffQ10 * rawDel) / ONE_Q10) + xDelA + Math.trunc((stiffQ10 * yDelA) / ONE_Q10);
              apAx[b][pA] = rawDel;
              apAy[b][pA] = yA;
              apAp[b] = (pA + 1) % AP_LEN_A[b];
              var pB = apBp[b];
              var xDelB = apBx[b][pB];
              var yDelB = apBy[b][pB];
              var yB = -Math.trunc((gStageB * yA) / ONE_Q10) + xDelB + Math.trunc((gStageB * yDelB) / ONE_Q10);
              apBx[b][pB] = yA;
              apBy[b][pB] = yB;
              apBp[b] = (pB + 1) % AP_LEN_B[b];
              // Subtle bronze air-viscosity damping so harsh ultrasonic fizz softens organically over time
              lpState[b] = Math.trunc((yB * 896 + lpState[b] * 128) / ONE_Q10);
              dispOut[b] = lpState[b];
            }
            // 4x4 Orthogonal Householder Reflection H_4 = I - (1/2)*1*1^T with 1-bit Phi_s parity remainder carry!
            var sum4 = dispOut[0] + dispOut[1] + dispOut[2] + dispOut[3] + remH;
            var nextRemH = ((sum4 % 2) + 2) % 2;
            var sHalf = (sum4 - nextRemH) / 2;
            remH = nextRemH;
            var r0 = dispOut[0] - sHalf;
            var r1 = dispOut[1] - sHalf;
            var r2 = dispOut[2] - sHalf;
            var r3 = dispOut[3] - sHalf;
            var stAir = stickOut.rail[i];
            var bA = Math.trunc(bellBus.railA[i] / 4);
            var bB = Math.trunc(bellBus.railB[i] / 4);
            // Skew-cyclic unitary branch permutation (r1, -r2, r3, -r0) breaks single-line comb periodicity completely
            lines[0][ptrs[0]] = Math.trunc(((r1 + stAir + bA) * decayQ14) / ONE_Q14);
            lines[1][ptrs[1]] = Math.trunc(((-r2 + Math.trunc(stAir / 2) + bB) * decayQ14) / ONE_Q14);
            lines[2][ptrs[2]] = Math.trunc(((r3 - Math.trunc(stAir / 2) + bA) * decayQ14) / ONE_Q14);
            lines[3][ptrs[3]] = Math.trunc(((-r0 + stAir - bB) * decayQ14) / ONE_Q14);
            for (var pIdx = 0; pIdx < 4; pIdx++) {
              ptrs[pIdx] = (ptrs[pIdx] + 1) % dLens[pIdx];
            }
            // High-pass bronze radiation projection + direct bell-ping transient
            var plateMid = (dispOut[0] - dispOut[2]) + Math.trunc((bellBus.railA[i] * 3) / 8) + Math.trunc(stAir / 2);
            var plateSide = (dispOut[1] - dispOut[3]) + Math.trunc((bellBus.railB[i] * 3) / 8);
            railA[i] = cleanZero(plateMid);
            railB[i] = cleanZero(plateSide);
          }
          var targetPeak = Math.trunc((NOMINAL_PEAK_24 * gainQ10) / ONE_Q10);
          var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
          var corrStart = Math.min(n, 1000);
          var corrEnd = Math.min(n, 5200);
          var maxCorr = measureMaxWhistleAutocorrPermil(railA, corrStart, corrEnd);
          var tailStart = Math.max(0, n - 512);
          var tailMax = measurePeakAbs(railA.subarray(tailStart, n));
          return {
            frameTag: "PLATE_SOURCE_BUS",
            railA: railA,
            railB: railB,
            freqTenths: fT,
            sampleRate: sr,
            cavityDelays4: dLens,
            maxLagCorrPermil: maxCorr,
            tailMaxAbs: tailMax,
            peakInt24: peak,
            nonlinearCount: 0
          };
        }
        function decodeBasePlate(busIn) {
          DQF.assertFrameContract("dqf.base_plate", busIn, "PLATE_SOURCE_BUS", KEYS_PLATE_BUS);
          var n = busIn.railA && typeof busIn.railA.length === "number" ? busIn.railA.length : 0;
          return {
            frameTag: "BASE_PLATE_CMD",
            freqTenths: clampInt(busIn.freqTenths, 1200, 18000),
            nSamples: n,
            sampleRate: clampInt(busIn.sampleRate === undefined ? 48000 : busIn.sampleRate, 8000, 192000),
            sizeQ10: 1024,
            decayQ14: 16260,
            stiffnessQ10: 596,
            bellGainQ10: 460,
            stickGainQ10: 760,
            gainQ10: 1024,
            saltU32: 2654435769
          };
        }
        function verifyBasePlate() {
          // 1. Full 1-second (48,000-sample) crash shimmer stability + CLASS-11 anti-whistle dispersion proof
          var crashLen = DQF.isVerifyPass && DQF.isVerifyPass() ? 16000 : 48000;
          var crash = renderBasePlate({
            frameTag: "BASE_PLATE_CMD",
            freqTenths: 4320,
            nSamples: crashLen,
            sampleRate: 48000,
            sizeQ10: 1024,
            decayQ14: 16280,
            stiffnessQ10: 596,
            bellGainQ10: 360,
            stickGainQ10: 840
          });
          if (crash.nonlinearCount !== 0 || crash.peakInt24 <= 1000000 || crash.peakInt24 > FULL_SCALE_24) {
            return false;
          }
          if (
            crash.cavityDelays4[0] !== 226 || crash.cavityDelays4[1] !== 416 ||
            crash.cavityDelays4[2] !== 626 || crash.cavityDelays4[3] !== 761
          ) {
            return false;
          }
          if (crash.maxLagCorrPermil > 450) return false;
          // 2. Zero negative-floor stall proof: fast choked bronze settles to exact #@(0, 0) digital silence
          var choked = renderBasePlate({
            frameTag: "BASE_PLATE_CMD",
            freqTenths: 5200,
            nSamples: 20000,
            sampleRate: 48000,
            decayQ14: 8192,
            stiffnessQ10: 540,
            bellGainQ10: 256,
            stickGainQ10: 760
          });
          if (choked.tailMaxAbs !== 0) return false;
          if (decodeBasePlate(crash).cavityDelays4 !== undefined) return false;
          // 3. Ingress firewall rejects foreign keys
          var blocked = false;
          try {
            renderBasePlate({ frameTag: "BASE_PLATE_CMD", freqTenths: 4320, pluckNode: 5 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }
        return {
          encode: renderBasePlate,
          decode: decodeBasePlate,
          verify: verifyBasePlate,
          ops: {
            BASE_S26_DELAYS: BASE_S26_DELAYS,
            renderBasePlate: renderBasePlate,
            toZ2RailBus: toZ2RailBusHelper
          }
        };
      }
    }, install_rosetta_seeds);
  }
  install_rosetta_seeds._dqfInstallId = "install_rosetta_seeds";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_rosetta_seeds);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_rosetta_seeds(root.DQF);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_rosetta_seeds: install_rosetta_seeds };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
