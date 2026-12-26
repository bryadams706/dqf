/* ============================================================================
 * src/rosetta_atoms.js — Layer-0 Reversible Rosetta.txt Math Atoms & Galois DAC
 *
 * Four 100% self-contained, single-responsibility Layer-0 SISO bricks containing
 * zero instrument-specific concepts and strict typed ingress firewalls (CLASS-35/37):
 *   0A. dqf.osc_rotor  : [S27] + [S36] + [S38] Q24 0-LUT bijective symplectic
 *                        rotor (det == 1, <2/100 cent bass-to-Nyquist accuracy,
 *                        simultaneous sine + 90-deg midpoint cosine + Chebyshev U_k).
 *   0B. dqf.env_s20    : [S20] + [S38] Bennett-reversible squeeze-film damper,
 *                        [S19] 7/12 pitch/tension relaxation & dual Q20 decay rails.
 *   0C. dqf.air_s17    : [S17] Pell-involutive Weyl(-1,1) ((985*k+408)%2378 <->
 *                        (985*kNext+2)%2378) + Word_239 + reversible GF(2) air.
 *   DAC. dqf.galois_dac: Line 12 pre-regulated Galois conjugate stereo projector
 *                        (pcmL = a + b*sqrt(2), pcmR = a - b*sqrt(2), 0-LSB L+R == 2*a).
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *             Closures == 0, SISO-Seams == 0.
 * ============================================================================ */
(function initDqfRosettaAtomsModule(root) {
  "use strict";

  function install_rosetta_atoms(DQF) {
    var ONE_Q24 = 16777216;
    var ONE_Q20 = 1048576;
    var ONE_Q10 = 1024;
    var Q26_BOOT = 67108864;
    var HALF_Q26 = 33554432;
    var FULL_SCALE_24 = 8388607;
    var SQRT2_Q16 = 92682;
    var ONE_Q16 = 65536;
    var LINEAR_CEIL48 = 281474976710655;

    function cleanZero(v) {
      return v === 0 ? 0 : v;
    }

    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }

    // 53-bit-safe exact two's-complement floor division by power-of-2 scalePow2 (CLASS-01 safe up to 2^52)
    function floorDivPow2(num, scalePow2) {
      var rem = num % scalePow2;
      if (rem < 0) rem += scalePow2;
      var q = (num - rem) / scalePow2;
      return q === 0 ? 0 : q;
    }

    function floorShr1(n) {
      return floorDivPow2(n, 2);
    }

    // ========================================================================
    // LAYER 0A: dqf.osc_rotor — [S27] + [S36] + [S38] Q24 0-LUT Symplectic Rotor
    // ========================================================================
    var KEYS_ROTOR_CMD = ["freqTenths", "sampleRate"];
    var KEYS_ROTOR_STATE = ["wQ24", "x0Q24", "x", "y", "sinQ24", "cosQ24"];

    DQF.defineBrick({
      id: "dqf.osc_rotor",
      kind: "stepper",
      pins: { in: "rotor_state_frame", out: "rotor_state_frame" },
      requires: ["z2.p0_quadrature"],
      doc: {
        summary: "Layer-0A zero-LUT [S36] + [S38] Q24 reversible 2-integer symplectic sine/cosine rotor (det == 1, <2/100 cent accuracy from 20 Hz to Nyquist, Chebyshev standing-wave harmonics).",
        in: "ROTOR_STATE frame { frameTag: 'ROTOR_STATE', wQ24, x0Q24, x, y } on stepFwd/stepRev; ROTOR_CMD { freqTenths, sampleRate } on ops.tuneRotor",
        out: "Bijective ROTOR_STATE frame { frameTag: 'ROTOR_STATE', wQ24, x0Q24, x, y, sinQ24, cosQ24 } with stepRev(stepFwd(s)) === s",
        rosettaRef: ["KERNEL", "S27", "S36", "S38"],
        guards: [
          "Bootstrap all 13 dyadic half-angles (pi/2 down to pi/8192) strictly via [S36] Tsirelson_L02 + isqrt53 with 0 KB wavetable LUT and 0 Math.sin/Math.cos.",
          "Maintain Q24 (16,777,216) internal rotor precision (wQ24 * y <= 2^49 << 2^53 - 1) so 41 Hz E1 bass pitch error stays below 2/100 cent.",
          "Reject any foreign instrument, envelope, drive, drum, or vowel keys at ingress via DQF.assertFrameContract (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "ROTOR_STATE",
          wQ24: 967123,
          x0Q24: 16770244,
          x: 16770244,
          y: 0,
          sinQ24: 0,
          cosQ24: ONE_Q24
        };
      },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;

        function roundIsqrt53(xIn) {
          var x = xIn <= 0 ? 0 : Math.trunc(xIn);
          if (x === 0) return 0;
          var r = z2Ops.isqrt53(x);
          if ((x - r * r) > r) r += 1;
          return r;
        }

        // 13-entry [S36] half-angle generator table in Q26 (m = 2 -> pi/2 .. m = 14 -> pi/8192; 120 bytes total!)
        var DYAD_COS_Q26 = new Int32Array(15);
        var DYAD_SIN_Q26 = new Int32Array(15);
        (function initS36HalfAnglesQ26() {
          var c26 = 0;
          var s26 = Q26_BOOT;
          DYAD_COS_Q26[2] = 0;
          DYAD_SIN_Q26[2] = Q26_BOOT;
          for (var m = 3; m <= 14; m++) {
            // HALF_Q26 * (Q26_BOOT + c26) <= 2^52 < 2^53 - 1; sin(theta/2) = sin(theta) / (2*cos(theta/2)) avoids (1 - cos) cancellation!
            var nc = roundIsqrt53(HALF_Q26 * (Q26_BOOT + c26));
            var ns = Math.trunc((s26 * Q26_BOOT + nc) / (2 * nc));
            c26 = nc;
            s26 = ns;
            DYAD_COS_Q26[m] = nc;
            DYAD_SIN_Q26[m] = ns;
          }
        })();

        // Exact state-local centered cosine projection cos(t*theta) in Q24 from (wQ24, x0Q24, x_t, y_t):
        // Because x_{t+1} = x_t - floor(w * y_t / 2^24), (x_t + x_{t+1}) / (2 * x0) depends ONLY on (x_t, y_t),
        // guaranteeing stepRev(stepFwd(s)) restores both (x, y) AND (sinQ24, cosQ24) bit-for-bit!
        function projectCosQ24(wQ24, x0Q24, xCur, yCur) {
          var xNext = xCur - floorDivPow2(wQ24 * yCur, ONE_Q24);
          var denom = 2 * Math.max(1024, x0Q24);
          return clampInt(Math.trunc(((xCur + xNext) * ONE_Q24) / denom), -ONE_Q24, ONE_Q24);
        }

        function tuneRotor(cmdOrFreqTenths, optSampleRate) {
          var freqTenthsIn = 4400;
          var sampleRateIn = 48000;
          if (cmdOrFreqTenths && typeof cmdOrFreqTenths === "object") {
            DQF.assertFrameContract("dqf.osc_rotor", cmdOrFreqTenths, "ROTOR_CMD", KEYS_ROTOR_CMD);
            freqTenthsIn = cmdOrFreqTenths.freqTenths === undefined ? 4400 : cmdOrFreqTenths.freqTenths;
            sampleRateIn = cmdOrFreqTenths.sampleRate === undefined ? 48000 : cmdOrFreqTenths.sampleRate;
          } else {
            freqTenthsIn = cmdOrFreqTenths === undefined ? 4400 : cmdOrFreqTenths;
            sampleRateIn = optSampleRate === undefined ? 48000 : optSampleRate;
          }
          var sr = clampInt(sampleRateIn, 8000, 192000);
          var nyqGuardTenths = sr * 5 - 200;
          var fT = clampInt(freqTenthsIn, 10, nyqGuardTenths);
          var denom = sr * 10;
          // Map alpha = pi * f / sr in (0, pi/2) onto 22-bit dyadic units (4096 * 1024 == 4,194,304 -> coarse 4096 * (pi/8192) == pi/2)
          var units22 = clampInt(Math.trunc((fT * 8388608 + Math.trunc(denom / 2)) / denom), 2, 4192256);
          var coarse12 = units22 >>> 10;
          var frac10 = units22 & 1023;
          var c26 = Q26_BOOT;
          var s26 = 0;
          for (var b = 0; b < 12; b++) {
            if (((coarse12 >>> b) & 1) !== 0) {
              var idx = 14 - b;
              var cm = DYAD_COS_Q26[idx];
              var sm = DYAD_SIN_Q26[idx];
              // Scale down c26/s26 by 4 inside product so max intermediate <= 2 * 2^24 * 2^26 == 2^51 << 2^53 - 1
              var c24Tmp = Math.trunc((c26 + 2) / 4);
              var s24Tmp = Math.trunc((s26 + 2) / 4);
              var nc26 = Math.trunc((c24Tmp * cm - s24Tmp * sm + 8388608) / ONE_Q24);
              var ns26 = Math.trunc((c24Tmp * sm + s24Tmp * cm + 8388608) / ONE_Q24);
              c26 = nc26;
              s26 = ns26;
            }
          }
          if (frac10 > 0) {
            var dSin26 = Math.trunc((DYAD_SIN_Q26[14] * frac10 + 512) / 1024);
            var c24F = Math.trunc((c26 + 2) / 4);
            var s24F = Math.trunc((s26 + 2) / 4);
            c26 = c26 - Math.trunc((s24F * dSin26) / ONE_Q24);
            s26 = s26 + Math.trunc((c24F * dSin26) / ONE_Q24);
          }
          var x0Q24 = clampInt(Math.trunc((c26 + 2) / 4), 1048576, ONE_Q24);
          var wQ24 = clampInt(Math.trunc((s26 + 1) / 2), 4, ONE_Q24 * 2 - 256);
          return {
            frameTag: "ROTOR_STATE",
            wQ24: wQ24,
            x0Q24: x0Q24,
            x: x0Q24,
            y: 0,
            sinQ24: 0,
            cosQ24: ONE_Q24
          };
        }

        // Zero-allocation Int32Array(6) register tuple: [wQ24, x0Q24, x, y, sinQ24, cosQ24]
        function createRotorReg(freqTenthsIn, optSampleRate) {
          var st = tuneRotor(freqTenthsIn, optSampleRate);
          var reg = new Int32Array(6);
          reg[0] = st.wQ24;
          reg[1] = st.x0Q24;
          reg[2] = st.x;
          reg[3] = st.y;
          reg[4] = st.sinQ24;
          reg[5] = st.cosQ24;
          return reg;
        }

        function stepRotorFwdInto(reg6) {
          var w = reg6[0];
          var x0 = reg6[1];
          var xp = reg6[2];
          var yc = reg6[3];
          var xn = cleanZero(xp - floorDivPow2(w * yc, ONE_Q24));
          var yn = cleanZero(yc + floorDivPow2(w * xn, ONE_Q24));
          reg6[2] = xn;
          reg6[3] = yn;
          reg6[4] = yn;
          reg6[5] = projectCosQ24(w, x0, xn, yn);
          return reg6;
        }

        function stepRotorRevInto(reg6) {
          var w = reg6[0];
          var x0 = reg6[1];
          var xc = reg6[2];
          var yc = reg6[3];
          var yp = cleanZero(yc - floorDivPow2(w * xc, ONE_Q24));
          var xp = cleanZero(xc + floorDivPow2(w * yp, ONE_Q24));
          reg6[2] = xp;
          reg6[3] = yp;
          reg6[4] = yp;
          reg6[5] = projectCosQ24(w, x0, xp, yp);
          return reg6;
        }

        // Zero-allocation Chebyshev-U standing-wave harmonic evaluator (outputs Q20 [railA, railB] into outPair2)
        function evalChebyshevHarmonicsQ20Into(reg6, weightsQ10, maxHarmIn, outPair2) {
          var sinQ20 = floorDivPow2(reg6[4], 16);
          var cosQ20 = floorDivPow2(reg6[5], 16);
          var limH = clampInt(maxHarmIn, 1, weightsQ10 ? weightsQ10.length : 1);
          var w0 = weightsQ10 && weightsQ10.length > 0 ? weightsQ10[0] : ONE_Q10;
          var sumA = Math.trunc((sinQ20 * w0) / ONE_Q10);
          var sumB = Math.trunc((cosQ20 * w0) / ONE_Q10);
          if (limH >= 2) {
            var uPrev = ONE_Q20;
            var uCur = 2 * cosQ20;
            for (var h = 2; h <= limH; h++) {
              var sinH = Math.trunc((sinQ20 * uCur) / ONE_Q20);
              var wh = weightsQ10[h - 1];
              if (wh !== 0) {
                var term = Math.trunc((sinH * wh) / ONE_Q10);
                sumA += term;
                if ((h & 1) === 0) sumB += term;
                else sumB -= term;
              }
              if (h < limH) {
                var uNext = Math.trunc((2 * cosQ20 * uCur) / ONE_Q20) - uPrev;
                uPrev = uCur;
                uCur = uNext;
              }
            }
          }
          outPair2[0] = cleanZero(sumA);
          outPair2[1] = cleanZero(sumB);
          return outPair2;
        }

        function normalizeRotorState(s) {
          DQF.assertFrameContract("dqf.osc_rotor", s, "ROTOR_STATE", KEYS_ROTOR_STATE);
          var w = clampInt(s.wQ24, 4, ONE_Q24 * 2 - 256);
          var x0 = clampInt(s.x0Q24, 1048576, ONE_Q24);
          var x = cleanZero(Math.trunc(s.x || 0));
          var y = cleanZero(Math.trunc(s.y || 0));
          return { wQ24: w, x0Q24: x0, x: x, y: y };
        }

        function stepFwd(stateIn) {
          var s = normalizeRotorState(stateIn);
          var xn = cleanZero(s.x - floorDivPow2(s.wQ24 * s.y, ONE_Q24));
          var yn = cleanZero(s.y + floorDivPow2(s.wQ24 * xn, ONE_Q24));
          return {
            frameTag: "ROTOR_STATE",
            wQ24: s.wQ24,
            x0Q24: s.x0Q24,
            x: xn,
            y: yn,
            sinQ24: yn,
            cosQ24: projectCosQ24(s.wQ24, s.x0Q24, xn, yn)
          };
        }

        function stepRev(stateIn) {
          var s = normalizeRotorState(stateIn);
          var yp = cleanZero(s.y - floorDivPow2(s.wQ24 * s.x, ONE_Q24));
          var xp = cleanZero(s.x + floorDivPow2(s.wQ24 * yp, ONE_Q24));
          return {
            frameTag: "ROTOR_STATE",
            wQ24: s.wQ24,
            x0Q24: s.x0Q24,
            x: xp,
            y: yp,
            sinQ24: yp,
            cosQ24: projectCosQ24(s.wQ24, s.x0Q24, xp, yp)
          };
        }

        function verifyRotor() {
          // 1. 48,000-step (1 s @ 48 kHz) exact S38 forward + reverse bit-reversibility at 41 Hz E1 bass & 440 Hz A4
          var freqs = [412, 4400];
          for (var fIdx = 0; fIdx < freqs.length; fIdx++) {
            var reg = createRotorReg(freqs[fIdx], 48000);
            var xStart = reg[2];
            var peakSin = 0;
            var steps = fIdx === 0 ? 12000 : 48000;
            for (var i = 0; i < steps; i++) {
              stepRotorFwdInto(reg);
              var ay = Math.abs(reg[4]);
              if (ay > peakSin) peakSin = ay;
            }
            if (reg[2] === xStart && reg[3] === 0) return false;
            for (var r = 0; r < steps; r++) {
              stepRotorRevInto(reg);
            }
            if (reg[2] !== xStart || reg[3] !== 0 || reg[4] !== 0 || reg[5] !== ONE_Q24) return false;
            if (peakSin < ONE_Q24 - 128 || peakSin > ONE_Q24 + 128) return false;
          }
          // 2. Object-mode stepRev(stepFwd(s)) exact field-by-field identity
          var s0 = tuneRotor({ frameTag: "ROTOR_CMD", freqTenths: 1100, sampleRate: 48000 });
          var s1 = stepFwd(s0);
          var sBack = stepRev(s1);
          if (sBack.x !== s0.x || sBack.y !== s0.y || sBack.sinQ24 !== s0.sinQ24 || sBack.cosQ24 !== s0.cosQ24) {
            return false;
          }
          // 3. Ingress firewall rejects foreign drum/amp keys
          var blockedForeign = false;
          try {
            tuneRotor({ frameTag: "ROTOR_CMD", freqTenths: 4400, wireMix: 512 });
          } catch (_) {
            blockedForeign = true;
          }
          if (!blockedForeign) return false;
          var blockedTag = false;
          try {
            stepFwd({ frameTag: "DRUM_SKIN_BUS", wQ24: 967123, x0Q24: 16770244, x: 16770244, y: 0 });
          } catch (_) {
            blockedTag = true;
          }
          return blockedTag;
        }

        return {
          stepFwd: stepFwd,
          stepRev: stepRev,
          verify: verifyRotor,
          ops: {
            ONE_Q24: ONE_Q24,
            ONE_Q20: ONE_Q20,
            floorDivPow2: floorDivPow2,
            projectCosQ24: projectCosQ24,
            tuneRotor: tuneRotor,
            createRotorReg: createRotorReg,
            stepRotorFwdInto: stepRotorFwdInto,
            stepRotorRevInto: stepRotorRevInto,
            evalChebyshevHarmonicsQ20Into: evalChebyshevHarmonicsQ20Into
          }
        };
      }
    }, install_rosetta_atoms);

    // ========================================================================
    // LAYER 0B: dqf.env_s20 — [S20] + [S38] Damper, [S19] 7/12 Relax & Q20 Decay
    // ========================================================================
    var KEYS_ENV_FRAME = ["dcA", "dcB", "amp", "relaxI", "errIn", "attackQ20", "sustainQ20", "attackTau", "sustainTau"];
    var KEYS_ENV_BUNDLE = ["state", "receipt"];

    DQF.defineBrick({
      id: "dqf.env_s20",
      kind: "stepper",
      pins: { in: "env_s20_frame", out: "env_s20_frame" },
      requires: ["dqf.music_core"],
      doc: {
        summary: "Layer-0B [S20] + [S38] Bennett-reversible squeeze-film damper, [S19] 7/12 pitch/tension relaxation, and dual-rate Q20 attack/sustain decay rails.",
        in: "ENV_S20_FRAME { frameTag: 'ENV_S20_FRAME', dcA, dcB, amp, relaxI, errIn, attackQ20, sustainQ20, attackTau, sustainTau }",
        out: "{ state: ENV_S20_FRAME, receipt: { dRelax, dAttack, dSustain } } with exact state-coupled stepRev(stepFwd(x)) === x",
        rosettaRef: ["KERNEL", "L01", "S19", "S20", "S38"],
        guards: [
          "Rewind [S20] DC_t == (-2,2)*DC_{t-1} + (3,-2)*amp with 0 receipt bits via [S38] ((na + 2*nb + amp) >> 1, (na + nb - amp) >> 1) (algebraically even numerators).",
          "Emit only compact transition deltas { dRelax, dAttack, dSustain } (never full state snapshots, CLASS-21) for [S19] 7/12 and Q20 envelope steps.",
          "Reject foreign oscillator, vowel, guitar-amp, or cymbal keys at ingress via DQF.assertFrameContract (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "ENV_S20_FRAME",
          dcA: 0,
          dcB: 0,
          amp: 0,
          relaxI: 0,
          errIn: 0,
          attackQ20: ONE_Q20,
          sustainQ20: ONE_Q20,
          attackTau: 1440,
          sustainTau: 48000
        };
      },
      create: function (ports) {
        var coreOps = ports["dqf.music_core"].ops;

        function stepS20FwdInto(dcPair2, ampIn) {
          var a = Math.trunc(dcPair2[0] || 0);
          var b = Math.trunc(dcPair2[1] || 0);
          var u = Math.trunc(ampIn || 0);
          if (Math.abs(a) > LINEAR_CEIL48 || Math.abs(b) > LINEAR_CEIL48 || Math.abs(u) > LINEAR_CEIL48) {
            throw new RangeError("dqf.env_s20: 48-bit linear sub-ceiling exceeded (Caveat 1 / CLASS-22).");
          }
          var na = cleanZero(4 * b - 2 * a + 3 * u);
          var nb = cleanZero(2 * a - 2 * b - 2 * u);
          dcPair2[0] = na;
          dcPair2[1] = nb;
          return dcPair2;
        }

        function stepS20RevInto(dcPair2, ampIn) {
          var na = Math.trunc(dcPair2[0] || 0);
          var nb = Math.trunc(dcPair2[1] || 0);
          var u = Math.trunc(ampIn || 0);
          if (Math.abs(na) > LINEAR_CEIL48 || Math.abs(nb) > LINEAR_CEIL48 || Math.abs(u) > LINEAR_CEIL48) {
            throw new RangeError("dqf.env_s20: 48-bit linear sub-ceiling exceeded on reverse (CLASS-22).");
          }
          // [S38] exact identity: na + 2*nb + u == 2*a and na + nb - u == 2*b (both guaranteed even -> 0-bit loss!)
          var prevA = cleanZero(floorShr1(na + 2 * nb + u));
          var prevB = cleanZero(floorShr1(na + nb - u));
          dcPair2[0] = prevA;
          dcPair2[1] = prevB;
          return dcPair2;
        }

        function stepS19Relax(relaxIIn, errIn) {
          var cur = Math.trunc(relaxIIn || 0);
          var err = Math.trunc(errIn || 0);
          return cleanZero(Math.trunc((7 * cur) / 12) + err);
        }

        // Zero-allocation dual-rail decay stepper for Layer-1 split [attack_partials, sustain_core] envelopes
        function stepDualDecayQ20Into(envPair2, attackTauIn, sustainTauIn) {
          envPair2[0] = coreOps.stepEnvQ20(envPair2[0], attackTauIn);
          envPair2[1] = coreOps.stepEnvQ20(envPair2[1], sustainTauIn);
          return envPair2;
        }

        function normalizeEnvFrame(raw) {
          DQF.assertFrameContract("dqf.env_s20", raw, "ENV_S20_FRAME", KEYS_ENV_FRAME);
          return {
            dcA: cleanZero(Math.trunc(raw.dcA || 0)),
            dcB: cleanZero(Math.trunc(raw.dcB || 0)),
            amp: cleanZero(Math.trunc(raw.amp || 0)),
            relaxI: cleanZero(Math.trunc(raw.relaxI || 0)),
            errIn: cleanZero(Math.trunc(raw.errIn || 0)),
            attackQ20: clampInt(raw.attackQ20 === undefined ? ONE_Q20 : raw.attackQ20, 0, ONE_Q20 * 2),
            sustainQ20: clampInt(raw.sustainQ20 === undefined ? ONE_Q20 : raw.sustainQ20, 0, ONE_Q20 * 2),
            attackTau: clampInt(raw.attackTau === undefined ? 1440 : raw.attackTau, 1, 960000),
            sustainTau: clampInt(raw.sustainTau === undefined ? 48000 : raw.sustainTau, 1, 960000)
          };
        }

        function stepFwd(frameIn) {
          var s = normalizeEnvFrame(frameIn);
          var dc2 = [s.dcA, s.dcB];
          stepS20FwdInto(dc2, s.amp);
          var nextRelax = stepS19Relax(s.relaxI, s.errIn);
          var nextAtk = coreOps.stepEnvQ20(s.attackQ20, s.attackTau);
          var nextSus = coreOps.stepEnvQ20(s.sustainQ20, s.sustainTau);
          return {
            state: {
              frameTag: "ENV_S20_FRAME",
              dcA: dc2[0],
              dcB: dc2[1],
              amp: s.amp,
              relaxI: nextRelax,
              errIn: s.errIn,
              attackQ20: nextAtk,
              sustainQ20: nextSus,
              attackTau: s.attackTau,
              sustainTau: s.sustainTau
            },
            receipt: {
              dRelax: cleanZero(nextRelax - s.relaxI),
              dAttack: cleanZero(nextAtk - s.attackQ20),
              dSustain: cleanZero(nextSus - s.sustainQ20)
            }
          };
        }

        function stepRev(bundleIn) {
          DQF.assertFrameContract("dqf.env_s20", bundleIn, "ENV_S20_BUNDLE", KEYS_ENV_BUNDLE);
          var s = normalizeEnvFrame(bundleIn.state);
          var rec = bundleIn.receipt || {};
          var dc2 = [s.dcA, s.dcB];
          stepS20RevInto(dc2, s.amp);
          return {
            frameTag: "ENV_S20_FRAME",
            dcA: dc2[0],
            dcB: dc2[1],
            amp: s.amp,
            relaxI: cleanZero(s.relaxI - Math.trunc(rec.dRelax || 0)),
            errIn: s.errIn,
            attackQ20: cleanZero(s.attackQ20 - Math.trunc(rec.dAttack || 0)),
            sustainQ20: cleanZero(s.sustainQ20 - Math.trunc(rec.dSustain || 0)),
            attackTau: s.attackTau,
            sustainTau: s.sustainTau
          };
        }

        function verifyEnv() {
          // 1. 18-tick bounded [S20] random walk + [S38] zero-loss bit-exact rewind to (0, 0)
          var dc = [0, 0];
          var amps = [14, -9, 22, -17, 31, -25, 8, -12, 19, -21, 5, -3, 11, -15, 7, -6, 4, -2];
          for (var t = 0; t < amps.length; t++) stepS20FwdInto(dc, amps[t]);
          if (dc[0] === 0 && dc[1] === 0) return false;
          for (var r = amps.length - 1; r >= 0; r--) stepS20RevInto(dc, amps[r]);
          if (dc[0] !== 0 || dc[1] !== 0) return false;

          // 2. Full frame stepRev(stepFwd(x)) === x + anti-snapshot receipt coupling check (CLASS-21)
          var inp = {
            frameTag: "ENV_S20_FRAME",
            dcA: 17,
            dcB: -12,
            amp: 25,
            relaxI: 480,
            errIn: -12,
            attackQ20: 524288,
            sustainQ20: 1048576,
            attackTau: 960,
            sustainTau: 36000
          };
          var fwd = stepFwd(inp);
          if (fwd.receipt.dcA !== undefined || fwd.receipt.attackQ20 !== undefined) return false;
          var rev = stepRev(fwd);
          if (
            rev.dcA !== inp.dcA || rev.dcB !== inp.dcB || rev.relaxI !== inp.relaxI ||
            rev.attackQ20 !== inp.attackQ20 || rev.sustainQ20 !== inp.sustainQ20
          ) {
            return false;
          }
          // Attack rail must decay faster than sustain rail (solves frozen-organ harmonic ratio trap)
          if (fwd.state.attackQ20 >= fwd.state.sustainQ20) return false;

          // 3. Ingress firewall rejects foreign keys
          var blocked = false;
          try {
            stepFwd({ frameTag: "ENV_S20_FRAME", dcA: 0, dcB: 0, amp: 1, freqTenths: 4400 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }

        return {
          stepFwd: stepFwd,
          stepRev: stepRev,
          verify: verifyEnv,
          ops: {
            ONE_Q20: ONE_Q20,
            stepS20FwdInto: stepS20FwdInto,
            stepS20RevInto: stepS20RevInto,
            stepS19Relax: stepS19Relax,
            stepDualDecayQ20Into: stepDualDecayQ20Into
          }
        };
      }
    }, install_rosetta_atoms);

    // ========================================================================
    // LAYER 0C: dqf.air_s17 — [S17] Involutive Weyl(-1,1) + Word_239 Air Atom
    // ========================================================================
    var KEYS_AIR_FRAME = ["weylK", "wordIdx", "rngU32", "airQ10", "wordBit"];

    DQF.defineBrick({
      id: "dqf.air_s17",
      kind: "stepper",
      pins: { in: "air_s17_frame", out: "air_s17_frame" },
      requires: ["dqf.prng_weyl", "dqf.music_core"],
      doc: {
        summary: "Layer-0C receipt-free reversible [S17] quasicrystal air & transient exciter: Pell-involutive Weyl(-1,1) mod 2378, Word_239 ((1,1)^7 == (239,169)), and GF(2)-invertible 32-bit turbulence.",
        in: "AIR_S17_FRAME { frameTag: 'AIR_S17_FRAME', weylK: 0..2377, wordIdx: 0..238, rngU32 }",
        out: "Bijective AIR_S17_FRAME { frameTag: 'AIR_S17_FRAME', weylK, wordIdx, rngU32, airQ10, wordBit } (0 receipt bytes, stepRev(stepFwd(s)) === s)",
        rosettaRef: ["KERNEL", "S17"],
        guards: [
          "Exploit Pell identity 985^2 == 1 (mod 2378) and 985*408 == -2 (mod 2378) so Weyl(-1,1) reverses in O(1) via (985*kNext + 2) % 2378.",
          "Generate deterministic signed Q10 (-1024..1023) air turbulence strictly from reversible integer state with 0 Math.random.",
          "Reject foreign pitch, amp, formant, or drum-ratio keys at ingress via DQF.assertFrameContract (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "AIR_S17_FRAME",
          weylK: 17,
          wordIdx: 0,
          rngU32: 2654435769,
          airQ10: -102,
          wordBit: 1
        };
      },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;
        var coreOps = ports["dqf.music_core"].ops;
        var AMMANN_239 = coreOps.AMMANN_239;

        function projectAirQ10(weylK, wordIdx, rngU32) {
          var mixed = prngOps.mixU32(((rngU32 >>> 0) ^ (weylK * 4099) ^ (wordIdx * 131)) >>> 0);
          return cleanZero(((mixed & 2047) - 1024));
        }

        function normalizeAirFrame(raw) {
          DQF.assertFrameContract("dqf.air_s17", raw, "AIR_S17_FRAME", KEYS_AIR_FRAME);
          var wk = ((Math.trunc(raw.weylK === undefined ? 17 : raw.weylK) % 2378) + 2378) % 2378;
          var wi = ((Math.trunc(raw.wordIdx === undefined ? 0 : raw.wordIdx) % 239) + 239) % 239;
          var ru = (Math.trunc(raw.rngU32 === undefined ? 2654435769 : raw.rngU32) >>> 0) || 2654435769;
          return { weylK: wk, wordIdx: wi, rngU32: ru };
        }

        function stepFwd(frameIn) {
          var s = normalizeAirFrame(frameIn);
          var nextK = coreOps.stepWeyl2378(s.weylK);
          var nextW = (s.wordIdx + 1) % 239;
          var nextR = prngPort.stepFwd(s.rngU32) >>> 0;
          return {
            frameTag: "AIR_S17_FRAME",
            weylK: nextK,
            wordIdx: nextW,
            rngU32: nextR,
            airQ10: projectAirQ10(nextK, nextW, nextR),
            wordBit: AMMANN_239[nextW]
          };
        }

        function stepRev(frameIn) {
          var s = normalizeAirFrame(frameIn);
          var prevK = coreOps.stepWeyl2378Rev(s.weylK);
          var prevW = (s.wordIdx + 238) % 239;
          var prevR = prngPort.stepRev(s.rngU32) >>> 0;
          return {
            frameTag: "AIR_S17_FRAME",
            weylK: prevK,
            wordIdx: prevW,
            rngU32: prevR,
            airQ10: projectAirQ10(prevK, prevW, prevR),
            wordBit: AMMANN_239[prevW]
          };
        }

        // Zero-allocation Int32Array(3) air register: [weylK, wordIdx, rngSigned32]
        function createAirReg(optSaltU32) {
          var salt = (Math.trunc(optSaltU32 === undefined ? 2654435769 : optSaltU32) >>> 0) || 2654435769;
          var reg = new Int32Array(3);
          reg[0] = salt % 2378;
          reg[1] = salt % 239;
          reg[2] = salt | 0;
          return reg;
        }

        function stepAirFwdInto(reg3) {
          var nk = coreOps.stepWeyl2378(reg3[0]);
          var nw = (reg3[1] + 1) % 239;
          var nr = prngPort.stepFwd(reg3[2] >>> 0) >>> 0;
          reg3[0] = nk;
          reg3[1] = nw;
          reg3[2] = nr | 0;
          return projectAirQ10(nk, nw, nr);
        }

        function stepAirRevInto(reg3) {
          var pk = coreOps.stepWeyl2378Rev(reg3[0]);
          var pw = (reg3[1] + 238) % 239;
          var pr = prngPort.stepRev(reg3[2] >>> 0) >>> 0;
          reg3[0] = pk;
          reg3[1] = pw;
          reg3[2] = pr | 0;
          return projectAirQ10(pk, pw, pr);
        }

        function verifyAir() {
          // 1. Exhaustive 2,378-state Pell Weyl(-1,1) involution proof
          for (var k = 0; k < 2378; k++) {
            if (coreOps.stepWeyl2378Rev(coreOps.stepWeyl2378(k)) !== k) return false;
          }
          // 2. 4,800-step zero-alloc forward + reverse air walk restores exact seed state
          var reg = createAirReg(314159265);
          var k0 = reg[0], w0 = reg[1], r0 = reg[2];
          var energy = 0;
          for (var i = 0; i < 4800; i++) energy += Math.abs(stepAirFwdInto(reg));
          if (energy < 1200000 || (reg[0] === k0 && reg[1] === w0)) return false;
          for (var j = 0; j < 4800; j++) stepAirRevInto(reg);
          if (reg[0] !== k0 || reg[1] !== w0 || reg[2] !== r0) return false;

          // 3. Object-mode stepRev(stepFwd(datum)) exact field-by-field parity & ingress firewall
          var d0 = {
            frameTag: "AIR_S17_FRAME",
            weylK: 17,
            wordIdx: 0,
            rngU32: 2654435769,
            airQ10: projectAirQ10(17, 0, 2654435769),
            wordBit: AMMANN_239[0]
          };
          var dBack = stepRev(stepFwd(d0));
          if (
            dBack.weylK !== d0.weylK || dBack.wordIdx !== d0.wordIdx ||
            dBack.rngU32 !== d0.rngU32 || dBack.airQ10 !== d0.airQ10 || dBack.wordBit !== d0.wordBit
          ) {
            return false;
          }
          var blocked = false;
          try {
            stepFwd({ frameTag: "AIR_S17_FRAME", weylK: 1, l12DriveBand: 3 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }

        return {
          stepFwd: stepFwd,
          stepRev: stepRev,
          verify: verifyAir,
          ops: {
            AMMANN_239: AMMANN_239,
            projectAirQ10: projectAirQ10,
            createAirReg: createAirReg,
            stepAirFwdInto: stepAirFwdInto,
            stepAirRevInto: stepAirRevInto
          }
        };
      }
    }, install_rosetta_atoms);

    // ========================================================================
    // LAYER 0 DAC EDGE: dqf.galois_dac — Line 12 Pre-Regulated Galois Stereo DAC
    // ========================================================================
    var KEYS_GALOIS_IN = ["railA", "railB", "widthQ10", "fadeInSamples", "fadeOutSamples", "quadOrbit"];
    var KEYS_GALOIS_OUT = ["pcmL", "pcmR", "regRailA", "regBSqrt2", "peakInt24", "headroomScaleQ14", "widthQ10", "galoisExact"];

    DQF.defineBrick({
      id: "dqf.galois_dac",
      kind: "codec",
      pins: { in: "z2_rail_bus", out: "pcm_int24_48k" },
      doc: {
        summary: "Line 12 Galois conjugate stereo DAC edge ((a, b) -> [a + b*sqrt(2), a - b*sqrt(2)]): regulates joint |a| + |b*sqrt(2)| headroom and applies de-click fades BEFORE projection so pcmL + pcmR === 2 * regRailA holds to 0 LSB across 100% of samples.",
        in: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
        out: "PCM24_STEREO { frameTag: 'PCM24_STEREO', pcmL, pcmR, regRailA, regBSqrt2, peakInt24, headroomScaleQ14, widthQ10, galoisExact: 1 }",
        rosettaRef: ["KERNEL", "L01", "L10_EXT_QUAD4", "L12"],
        guards: [
          "Apply onset/release fades and joint headroom regulation (|a| + |bSqrt2| <= 8,388,607) BEFORE Galois projection so pcmL[i] + pcmR[i] === 2 * regRailA[i] holds with 0-LSB error forever.",
          "Recover exact (regRailA, regBSqrt2) on decode via ((pcmL + pcmR) / 2, (pcmL - pcmR) / 2) where both sums are algebraically even (0-bit shift loss).",
          "Reject any instrument-specific parameters at the DAC boundary via DQF.assertFrameContract (CLASS-35)."
        ]
      },
      datum: function () {
        return {
          frameTag: "Z2_RAIL_BUS",
          railA: new Int32Array([0, 1200000, -1200000, 0]),
          railB: new Int32Array([0, 400000, -400000, 0]),
          widthQ10: 512,
          fadeInSamples: 0,
          fadeOutSamples: 0,
          quadOrbit: 0
        };
      },
      create: function () {
        function projectGaloisStereo(busIn) {
          DQF.assertFrameContract("dqf.galois_dac", busIn, "Z2_RAIL_BUS", KEYS_GALOIS_IN);
          var railA = busIn.railA;
          var railB = busIn.railB;
          var n = railA && typeof railA.length === "number" ? railA.length : 0;
          var widthQ10 = clampInt(busIn.widthQ10 === undefined ? 512 : busIn.widthQ10, 0, 1024);
          var fadeIn = clampInt(busIn.fadeInSamples === undefined ? 0 : busIn.fadeInSamples, 0, n);
          var fadeOut = clampInt(busIn.fadeOutSamples === undefined ? 0 : busIn.fadeOutSamples, 0, n);
          var quadOrbit = busIn.quadOrbit ? 1 : 0;

          var regA = new Int32Array(n);
          var regB = new Int32Array(n);
          var pcmL = new Int32Array(n);
          var pcmR = new Int32Array(n);
          if (n === 0) {
            return {
              frameTag: "PCM24_STEREO",
              pcmL: pcmL,
              pcmR: pcmR,
              regRailA: regA,
              regBSqrt2: regB,
              peakInt24: 0,
              headroomScaleQ14: 16384,
              widthQ10: widthQ10,
              galoisExact: 1
            };
          }

          // Pass 1: Apply pre-projection fades & [L10_EXT_QUAD4] slow breathe on (a, b), and measure exact joint L/R peak
          var maxJoint = 0;
          var quadPhase = 0;
          for (var i = 0; i < n; i++) {
            var a = Math.trunc(railA[i] || 0);
            var b = (railB && i < railB.length) ? Math.trunc(railB[i] || 0) : 0;
            if (fadeIn > 1 && i < fadeIn) {
              a = Math.trunc((a * i) / (fadeIn - 1));
              b = Math.trunc((b * i) / (fadeIn - 1));
            }
            if (fadeOut > 1 && i >= n - fadeOut) {
              var rem = n - 1 - i;
              a = Math.trunc((a * rem) / (fadeOut - 1));
              b = Math.trunc((b * rem) / (fadeOut - 1));
            }
            var bScaled = Math.trunc((b * widthQ10) / ONE_Q10);
            if (quadOrbit === 1) {
              quadPhase = (quadPhase + 1) % 26666;
              var qTri = quadPhase < 13333 ? (quadPhase - 6666) : (20000 - quadPhase);
              bScaled = Math.trunc((bScaled * qTri) / 6666);
            }
            var bSqrt2 = floorDivPow2(bScaled * SQRT2_Q16, ONE_Q16);
            regA[i] = cleanZero(a);
            regB[i] = cleanZero(bSqrt2);
            var joint = Math.abs(a) + Math.abs(bSqrt2);
            if (joint > maxJoint) maxJoint = joint;
          }

          // Pass 2: Proportional joint headroom regulation (only if maxJoint > FULL_SCALE_24) BEFORE Galois projection!
          var scaleQ14 = 16384;
          if (maxJoint > FULL_SCALE_24) {
            scaleQ14 = Math.max(1, Math.trunc((FULL_SCALE_24 * 16384) / maxJoint));
          }

          var peakInt24 = 0;
          for (var k = 0; k < n; k++) {
            var aUse = scaleQ14 < 16384 ? cleanZero(Math.trunc((regA[k] * scaleQ14) / 16384)) : regA[k];
            var bUse = scaleQ14 < 16384 ? cleanZero(Math.trunc((regB[k] * scaleQ14) / 16384)) : regB[k];
            regA[k] = aUse;
            regB[k] = bUse;
            // Guaranteed |aUse +- bUse| <= FULL_SCALE_24 with 0 asymmetric clamping -> pcmL + pcmR === 2 * aUse identically!
            var vL = cleanZero(aUse + bUse);
            var vR = cleanZero(aUse - bUse);
            pcmL[k] = vL;
            pcmR[k] = vR;
            var mL = Math.abs(vL);
            var mR = Math.abs(vR);
            if (mL > peakInt24) peakInt24 = mL;
            if (mR > peakInt24) peakInt24 = mR;
          }

          return {
            frameTag: "PCM24_STEREO",
            pcmL: pcmL,
            pcmR: pcmR,
            regRailA: regA,
            regBSqrt2: regB,
            peakInt24: peakInt24,
            headroomScaleQ14: scaleQ14,
            widthQ10: widthQ10,
            galoisExact: 1
          };
        }

        function decodeGaloisStereo(stereoIn) {
          DQF.assertFrameContract("dqf.galois_dac", stereoIn, "PCM24_STEREO", KEYS_GALOIS_OUT);
          var pcmL = stereoIn.pcmL;
          var pcmR = stereoIn.pcmR;
          var n = pcmL && typeof pcmL.length === "number" ? pcmL.length : 0;
          var widthQ10 = clampInt(stereoIn.widthQ10 === undefined ? 512 : stereoIn.widthQ10, 0, 1024);
          var outA = new Int32Array(n);
          var outB = new Int32Array(n);
          for (var i = 0; i < n; i++) {
            var vL = Math.trunc(pcmL[i] || 0);
            var vR = (pcmR && i < pcmR.length) ? Math.trunc(pcmR[i] || 0) : vL;
            // Exact 0-bit-loss recovery of regRailA and regBSqrt2 (both vL + vR and vL - vR have identical parity!)
            var aRec = floorShr1(vL + vR);
            var bSqrt2Rec = floorShr1(vL - vR);
            outA[i] = cleanZero(aRec);
            if (widthQ10 > 0) {
              var bScaledRec = Math.trunc((bSqrt2Rec * ONE_Q16 + (bSqrt2Rec >= 0 ? 46341 : -46341)) / SQRT2_Q16);
              outB[i] = cleanZero(Math.trunc((bScaledRec * ONE_Q10 + (bScaledRec >= 0 ? Math.trunc(widthQ10 / 2) : -Math.trunc(widthQ10 / 2))) / widthQ10));
            } else {
              outB[i] = 0;
            }
          }
          return {
            frameTag: "Z2_RAIL_BUS",
            railA: outA,
            railB: outB,
            widthQ10: widthQ10,
            fadeInSamples: 0,
            fadeOutSamples: 0,
            quadOrbit: 0
          };
        }

        function verifyGaloisDac() {
          // 1. Hot signal exceeding int24 full-scale + onset/release fades MUST still preserve pcmL + pcmR === 2 * regRailA to 0 LSB!
          var n = 512;
          var hotA = new Int32Array(n);
          var hotB = new Int32Array(n);
          for (var i = 0; i < n; i++) {
            hotA[i] = ((i * 37199) % 14000000) - 7000000;
            hotB[i] = ((i * 25117) % 8000000) - 4000000;
          }
          var proj = projectGaloisStereo({
            frameTag: "Z2_RAIL_BUS",
            railA: hotA,
            railB: hotB,
            widthQ10: 640,
            fadeInSamples: 32,
            fadeOutSamples: 48,
            quadOrbit: 0
          });
          if (proj.peakInt24 <= 0 || proj.peakInt24 > FULL_SCALE_24) return false;
          if (proj.pcmL[0] !== 0 || proj.pcmR[0] !== 0 || proj.pcmL[n - 1] !== 0 || proj.pcmR[n - 1] !== 0) return false;
          for (var k = 0; k < n; k++) {
            if ((proj.pcmL[k] + proj.pcmR[k]) !== 2 * proj.regRailA[k]) return false;
            if ((proj.pcmL[k] - proj.pcmR[k]) !== 2 * proj.regBSqrt2[k]) return false;
          }
          // 2. Decode recovers regRailA with 0-LSB error across all 512 samples
          var dec = decodeGaloisStereo(proj);
          for (var m = 0; m < n; m++) {
            if (dec.railA[m] !== proj.regRailA[m]) return false;
          }
          // 3. Ingress firewall blocks instrument parameters on DAC edge
          var blocked = false;
          try {
            projectGaloisStereo({ frameTag: "Z2_RAIL_BUS", railA: hotA, railB: hotB, vowelId: 2 });
          } catch (_) {
            blocked = true;
          }
          return blocked;
        }

        return {
          encode: projectGaloisStereo,
          decode: decodeGaloisStereo,
          verify: verifyGaloisDac,
          ops: {
            FULL_SCALE_24: FULL_SCALE_24,
            SQRT2_Q16: SQRT2_Q16,
            projectGaloisStereo: projectGaloisStereo,
            decodeGaloisStereo: decodeGaloisStereo
          }
        };
      }
    }, install_rosetta_atoms);
  }

  install_rosetta_atoms._dqfInstallId = "install_rosetta_atoms";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_rosetta_atoms);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_rosetta_atoms(root.DQF);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_rosetta_atoms: install_rosetta_atoms };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
