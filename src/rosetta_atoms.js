/* ============================================================================
 * src/rosetta_atoms.js — Layer-0 Domain-Blind Reversible Rosetta.txt Pressure Atoms
 *
 * Five 100% self-contained, domain-blind Layer-0 SISO bricks ("data pressure in ->
 * output pressure out", CLASS-35/39/40) with ZERO music/planner/domain nouns and
 * ZERO domain-module dependencies (requires ONLY @dqf/z2-alu & dqf.prng_weyl):
 *   0A. dqf.osc_rotor   : [S27] + [S36] + [S38] Q24 0-LUT bijective symplectic
 *                         rotor tuned strictly by dimensionless integer tick ratio
 *                         { ratioNum, ratioDen } (0 < 2*ratioNum < ratioDen).
 *   0B. dqf.env_s20     : [S20] + [S38] Bennett-reversible squeeze-film damper,
 *                         [S19] 7/12 relaxation, [L12_EXT_4BAND] 4-band cushion
 *                         classifier, & dual Q20 decay rails.
 *   0C. dqf.air_s17     : [S17] Pell-involutive Weyl(-1,1) ((985*k+408)%2378 <->
 *                         (985*kNext+2)%2378) + Word_239 + reversible GF(2) flux.
 *   0D. dqf.orbit_couple: [S21] / [S34] / [S26] + [S17] receipt-free reversible
 *                         multi-mode orbital coupler (= Mesh: standing harmonics,
 *                         coupled ratio triads, Word_239 90-deg scatter, & 2426 bps
 *                         closed-valve gate).
 *   DAC. dqf.galois_dac : Line 12 Galois conjugate ((a + b*sqrt(2), a - b*sqrt(2)))
 *                         & Pell unit-shear ((a + b, a + 2*b), det == +1) 0-LSB
 *                         bidirectional Orbit <-> Dual-Wave Tap.
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *             Closures == 0, SISO-Seams == 0, DomainNouns == 0 (CLASS-40).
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

    // Exact two's-complement floor division by arbitrary positive integer divisorPos (53-bit safe)
    function floorDivPos(num, divisorPos) {
      var rem = num % divisorPos;
      if (rem < 0) rem += divisorPos;
      var q = (num - rem) / divisorPos;
      return q === 0 ? 0 : q;
    }

    // Exact 0-LSB closed-form inverse of y = floor((92682 * x) / 65536) across ALL x in Z:
    // Because 92682 * x == 65536 * y + r with r in [0..65535], 65536 * y + 92681 == 92682 * x + (92681 - r)
    // where 27146 <= 92681 - r <= 92681 < 92682, proving floor((65536 * y + 92681) / 92682) === x identically!
    function invertBSqrt2Exact(bSqrt2In) {
      return floorDivPos(bSqrt2In * ONE_Q16 + (SQRT2_Q16 - 1), SQRT2_Q16);
    }

    function gcdPosInt(aIn, bIn) {
      var a = Math.abs(Math.trunc(aIn || 0));
      var b = Math.abs(Math.trunc(bIn || 0));
      while (b !== 0) {
        var t = a % b;
        a = b;
        b = t;
      }
      return a > 0 ? a : 1;
    }

    // Pure-integer Q20 (1,048,576 == 1) long-horizon decay step (0 <341-tick Q14 floor truncation, CLASS-02)
    function stepDecayQ20(valQ20In, tauTicksIn) {
      var e = Math.max(0, Math.trunc(valQ20In || 0));
      if (e === 0) return 0;
      var tau = Math.max(1, Math.trunc(tauTicksIn || 1024));
      var d = Math.max(1, Math.trunc(e / tau));
      return e > d ? cleanZero(e - d) : 0;
    }

    // Rosetta.txt [L12] / [L12_EXT_4BAND]: 4-Band Pressure Cushion Classifier (<2426 (-4,3)? | <3431 (6,-4) | <4142 (-1,1) | >=4142 bps)
    function evalCushionBand(loadBpsIn) {
      var bps = Math.max(0, Math.trunc(loadBpsIn || 0));
      if (bps < 2426) return 0;
      if (bps < 3431) return 1;
      if (bps < 4142) return 2;
      return 3;
    }

    // Rosetta.txt [S17] Word_239: (L -> LSL, S -> L)^6 => len == 239 (169 L-hits + 70 S-rests == (1,1)^7)
    var AMMANN_239 = (function buildAmmann239() {
      var seq = [1];
      for (var iter = 0; iter < 6; iter++) {
        var next = [];
        for (var i = 0; i < seq.length; i++) {
          if (seq[i] === 1) {
            next.push(1, 0, 1);
          } else {
            next.push(1);
          }
        }
        seq = next;
      }
      var out = new Uint8Array(seq.length);
      for (var k = 0; k < seq.length; k++) out[k] = seq[k];
      return out;
    })();

    // Rosetta.txt [S17] Weyl(-1,1) == (985*k + 408) % 2378 & O(1) Pell Involution Reverse (985*kNext + 2) % 2378
    function stepWeyl2378(stepK) {
      var k = Math.max(0, Math.trunc(stepK || 0));
      return cleanZero(((985 * (k % 2378)) + 408) % 2378);
    }

    function stepWeyl2378Rev(stepKNext) {
      var kn = ((Math.trunc(stepKNext || 0) % 2378) + 2378) % 2378;
      return cleanZero(((985 * kn) + 2) % 2378);
    }

    // ========================================================================
    // LAYER 0A: dqf.osc_rotor — [S27] + [S36] + [S38] Q24 Dimensionless Rotor
    // ========================================================================
    var SCHEMA_ROTOR_RATIO_CMD = {
      ratioNum: { kind: "int", required: true, min: 1, max: 67108863 },
      ratioDen: { kind: "int", required: true, min: 3, max: 134217726 }
    };
    var SCHEMA_ROTOR_STATE = {
      wQ24: { kind: "int", required: true, min: 4, max: 33554176 },
      x0Q24: { kind: "int", required: true, min: 1048576, max: ONE_Q24 },
      x: { kind: "int", required: true, min: -Q26_BOOT, max: Q26_BOOT },
      y: { kind: "int", required: true, min: -Q26_BOOT, max: Q26_BOOT },
      sinQ24: { kind: "int", min: -Q26_BOOT, max: Q26_BOOT },
      cosQ24: { kind: "int", min: -ONE_Q24, max: ONE_Q24 }
    };

    DQF.defineBrick({
      id: "dqf.osc_rotor",
      kind: "stepper",
      pins: { in: "rotor_state_frame", out: "rotor_state_frame" },
      requires: ["z2.p0_quadrature"],
      doc: {
        summary: "Layer-0A domain-blind [S27] + [S36] + [S38] Q24 0-LUT reversible symplectic quadrature rotor (det == 1, tuned strictly by dimensionless integer periodicity ratioNum : ratioDen, Chebyshev standing-wave harmonics).",
        in: "ROTOR_STATE frame { frameTag: 'ROTOR_STATE', wQ24, x0Q24, x, y } on stepFwd/stepRev; ROTOR_RATIO_CMD { frameTag: 'ROTOR_RATIO_CMD', ratioNum, ratioDen } on ops.tuneRotor",
        out: "Bijective ROTOR_STATE frame { frameTag: 'ROTOR_STATE', wQ24, x0Q24, x, y, sinQ24, cosQ24 } with stepRev(stepFwd(s)) === s",
        rosettaRef: ["KERNEL", "S27", "S36", "S38"],
        guards: [
          "Bootstrap all 13 dyadic half-angles (pi/2 down to pi/8192) strictly via [S36] Tsirelson_L02 + isqrt53 with 0 KB LUT and 0 Math.sin/Math.cos.",
          "Accept ONLY dimensionless integer tick ratios { ratioNum, ratioDen } (0 < 2*ratioNum < ratioDen); reject all domain-skin nouns (Hz, rate, pitch, tempo) via DQF.assertOrbitalPort (CLASS-39/40).",
          "Maintain Q24 (16,777,216) internal rotor precision (wQ24 * y <= 2^49 << 2^53 - 1) so long-period orbits keep phase drift below 2/100 cent."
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

        function tuneRotor(cmdOrRatioNum, optRatioDen) {
          var cmdFrame = null;
          if (cmdOrRatioNum && typeof cmdOrRatioNum === "object") {
            cmdFrame = cmdOrRatioNum;
          } else {
            cmdFrame = {
              frameTag: "ROTOR_RATIO_CMD",
              ratioNum: cmdOrRatioNum,
              ratioDen: optRatioDen
            };
          }
          DQF.assertOrbitalPort("dqf.osc_rotor", cmdFrame, "ROTOR_RATIO_CMD", SCHEMA_ROTOR_RATIO_CMD);
          var rNum = cmdFrame.ratioNum;
          var rDen = cmdFrame.ratioDen;
          if (2 * rNum >= rDen) {
            throw new RangeError(
              "SISO Orbital Port Gate at 'dqf.osc_rotor': 2*ratioNum (" + (2 * rNum) + ") >= ratioDen (" + rDen + ") violates half-turn periodicity bound (CLASS-39/40)."
            );
          }
          var g = gcdPosInt(rNum, rDen);
          var p = Math.trunc(rNum / g);
          var q = Math.trunc(rDen / g);
          // Map half-step alpha = pi * (p / q) in (0, pi/2) onto 22-bit dyadic units (4096 * 1024 == 4,194,304 -> pi/2)
          var units22 = Math.trunc((p * 8388608 + Math.trunc(q / 2)) / q);
          if (units22 < 2 || units22 > 4192256) {
            throw new RangeError(
              "SISO Orbital Port Gate at 'dqf.osc_rotor': dyadic angle units22=" + units22 + " out of [2..4192256] for ratio " + p + ":" + q + " (CLASS-39/40)."
            );
          }
          var coarse12 = units22 >>> 10;
          var frac10 = units22 & 1023;
          var c26 = Q26_BOOT;
          var s26 = 0;
          for (var b = 0; b < 12; b++) {
            if (((coarse12 >>> b) & 1) !== 0) {
              var idx = 14 - b;
              var cm = DYAD_COS_Q26[idx];
              var sm = DYAD_SIN_Q26[idx];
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
        function createRotorReg(cmdOrRatioNum, optRatioDen) {
          var st = tuneRotor(cmdOrRatioNum, optRatioDen);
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
          DQF.assertOrbitalPort("dqf.osc_rotor", s, "ROTOR_STATE", SCHEMA_ROTOR_STATE);
          return {
            wQ24: s.wQ24,
            x0Q24: s.x0Q24,
            x: cleanZero(s.x),
            y: cleanZero(s.y)
          };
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
          // 1. Cross-domain dimensionless ratios: 103:120000 (long-period), 11:1200, 1:96 (96-tick cycle), 1:239 (Word_239)
          var ratios = [[103, 120000, 12000], [11, 1200, 48000], [1, 96, 960], [1, 239, 2390]];
          for (var rIdx = 0; rIdx < ratios.length; rIdx++) {
            var spec = ratios[rIdx];
            var reg = createRotorReg(spec[0], spec[1]);
            var xStart = reg[2];
            var peakSin = 0;
            var steps = spec[2];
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
            // Note: on an odd prime 239-gon (t=60 of 239), analytic discrete vertex max is cos(pi/478) * 2^24 == ONE_Q24 - 362
            if (peakSin < ONE_Q24 - 512 || peakSin > ONE_Q24 + 256) return false;
          }
          // 2. Object-mode stepRev(stepFwd(s)) exact field-by-field identity
          var s0 = tuneRotor({ frameTag: "ROTOR_RATIO_CMD", ratioNum: 11, ratioDen: 4800 });
          var s1 = stepFwd(s0);
          var sBack = stepRev(s1);
          if (sBack.x !== s0.x || sBack.y !== s0.y || sBack.sinQ24 !== s0.sinQ24 || sBack.cosQ24 !== s0.cosQ24) {
            return false;
          }
          // 3. Ingress firewall rejects foreign domain keys & wrong frame tags (CLASS-35/40)
          var blockedForeign = false;
          try {
            tuneRotor({ frameTag: "ROTOR_RATIO_CMD", ratioNum: 11, ratioDen: 1200, foreignSkinKey: 512 });
          } catch (_) {
            blockedForeign = true;
          }
          if (!blockedForeign) return false;
          var blockedTag = false;
          try {
            stepFwd({ frameTag: "FOREIGN_BUS", wQ24: 967123, x0Q24: 16770244, x: 16770244, y: 0 });
          } catch (_) {
            blockedTag = true;
          }
          if (!blockedTag) return false;
          // 4. Domain RangeError gate rejects negative ratio, half-turn violation (2*p >= q), NaN, and -0 (CLASS-39)
          var blockedRange = 0;
          try { tuneRotor({ frameTag: "ROTOR_RATIO_CMD", ratioNum: -5, ratioDen: 1200 }); } catch (e1) { if (e1 instanceof RangeError) blockedRange += 1; }
          try { tuneRotor({ frameTag: "ROTOR_RATIO_CMD", ratioNum: 600, ratioDen: 1200 }); } catch (e2) { if (e2 instanceof RangeError) blockedRange += 1; }
          try { tuneRotor({ frameTag: "ROTOR_RATIO_CMD", ratioNum: NaN, ratioDen: 1200 }); } catch (e3) { if (e3 instanceof RangeError) blockedRange += 1; }
          try { stepFwd({ frameTag: "ROTOR_STATE", wQ24: 967123, x0Q24: 16770244, x: 16770244, y: -0 }); } catch (e4) { if (e4 instanceof RangeError) blockedRange += 1; }
          return blockedRange === 4;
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
    // LAYER 0B: dqf.env_s20 — [S20] + [S38] Damper, [L12_EXT_4BAND] Cushion & Q20 Decay
    // ========================================================================
    var SCHEMA_ENV_FRAME = {
      dcA: { kind: "int", min: -LINEAR_CEIL48, max: LINEAR_CEIL48 },
      dcB: { kind: "int", min: -LINEAR_CEIL48, max: LINEAR_CEIL48 },
      amp: { kind: "int", min: -LINEAR_CEIL48, max: LINEAR_CEIL48 },
      relaxI: { kind: "int", min: -1073741824, max: 1073741824 },
      errIn: { kind: "int", min: -1073741824, max: 1073741824 },
      attackQ20: { kind: "int", min: 0, max: ONE_Q20 * 2 },
      sustainQ20: { kind: "int", min: 0, max: ONE_Q20 * 2 },
      attackTau: { kind: "int", min: 1, max: 960000 },
      sustainTau: { kind: "int", min: 1, max: 960000 }
    };
    var SCHEMA_ENV_RECEIPT = {
      dRelax: { kind: "int", min: -1073741824, max: 1073741824 },
      dAttack: { kind: "int", min: -ONE_Q20 * 2, max: ONE_Q20 * 2 },
      dSustain: { kind: "int", min: -ONE_Q20 * 2, max: ONE_Q20 * 2 }
    };
    var SCHEMA_ENV_BUNDLE = {
      state: { kind: "frame", required: true },
      receipt: { kind: "frame", required: true }
    };

    DQF.defineBrick({
      id: "dqf.env_s20",
      kind: "stepper",
      pins: { in: "env_s20_frame", out: "env_s20_frame" },
      doc: {
        summary: "Layer-0B domain-blind [S20] + [S38] Bennett-reversible squeeze-film pressure damper, [L12_EXT_4BAND] 4-band cushion classifier, [S19] 7/12 tension relaxation, and dual-rate Q20 decay rails (0 domain dependencies).",
        in: "ENV_S20_FRAME { frameTag: 'ENV_S20_FRAME', dcA, dcB, amp, relaxI, errIn, attackQ20, sustainQ20, attackTau, sustainTau }",
        out: "{ state: ENV_S20_FRAME, receipt: { dRelax, dAttack, dSustain } } with exact state-coupled stepRev(stepFwd(x)) === x",
        rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S19", "S20", "S38"],
        guards: [
          "Rewind [S20] DC_t == (-2,2)*DC_{t-1} + (3,-2)*amp with 0 receipt bits via [S38] ((na + 2*nb + amp) >> 1, (na + nb - amp) >> 1) (algebraically even numerators).",
          "Emit only compact transition deltas { dRelax, dAttack, dSustain } (never full state snapshots, CLASS-21) and carry zero domain-module dependencies (CLASS-40).",
          "Reject foreign domain keys at ingress via DQF.assertOrbitalPort (CLASS-35/39)."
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
      create: function () {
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

        function stepDualDecayQ20Into(envPair2, attackTauIn, sustainTauIn) {
          envPair2[0] = stepDecayQ20(envPair2[0], attackTauIn);
          envPair2[1] = stepDecayQ20(envPair2[1], sustainTauIn);
          return envPair2;
        }

        function normalizeEnvFrame(raw) {
          DQF.assertOrbitalPort("dqf.env_s20", raw, "ENV_S20_FRAME", SCHEMA_ENV_FRAME);
          return {
            dcA: raw.dcA === undefined ? 0 : cleanZero(raw.dcA),
            dcB: raw.dcB === undefined ? 0 : cleanZero(raw.dcB),
            amp: raw.amp === undefined ? 0 : cleanZero(raw.amp),
            relaxI: raw.relaxI === undefined ? 0 : cleanZero(raw.relaxI),
            errIn: raw.errIn === undefined ? 0 : cleanZero(raw.errIn),
            attackQ20: raw.attackQ20 === undefined ? ONE_Q20 : raw.attackQ20,
            sustainQ20: raw.sustainQ20 === undefined ? ONE_Q20 : raw.sustainQ20,
            attackTau: raw.attackTau === undefined ? 1440 : raw.attackTau,
            sustainTau: raw.sustainTau === undefined ? 48000 : raw.sustainTau
          };
        }

        function stepFwd(frameIn) {
          var s = normalizeEnvFrame(frameIn);
          var dc2 = [s.dcA, s.dcB];
          stepS20FwdInto(dc2, s.amp);
          var nextRelax = stepS19Relax(s.relaxI, s.errIn);
          var nextAtk = stepDecayQ20(s.attackQ20, s.attackTau);
          var nextSus = stepDecayQ20(s.sustainQ20, s.sustainTau);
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
          DQF.assertOrbitalPort("dqf.env_s20", bundleIn, "ENV_S20_BUNDLE", SCHEMA_ENV_BUNDLE);
          var s = normalizeEnvFrame(bundleIn.state);
          var rec = bundleIn.receipt;
          DQF.assertOrbitalPort("dqf.env_s20", rec, "ENV_S20_RECEIPT", SCHEMA_ENV_RECEIPT);
          var dc2 = [s.dcA, s.dcB];
          stepS20RevInto(dc2, s.amp);
          return {
            frameTag: "ENV_S20_FRAME",
            dcA: dc2[0],
            dcB: dc2[1],
            amp: s.amp,
            relaxI: cleanZero(s.relaxI - (rec.dRelax || 0)),
            errIn: s.errIn,
            attackQ20: cleanZero(s.attackQ20 - (rec.dAttack || 0)),
            sustainQ20: cleanZero(s.sustainQ20 - (rec.dSustain || 0)),
            attackTau: s.attackTau,
            sustainTau: s.sustainTau
          };
        }

        function verifyEnv() {
          var dc = [0, 0];
          var amps = [14, -9, 22, -17, 31, -25, 8, -12, 19, -21, 5, -3, 11, -15, 7, -6, 4, -2];
          for (var t = 0; t < amps.length; t++) stepS20FwdInto(dc, amps[t]);
          if (dc[0] === 0 && dc[1] === 0) return false;
          for (var r = amps.length - 1; r >= 0; r--) stepS20RevInto(dc, amps[r]);
          if (dc[0] !== 0 || dc[1] !== 0) return false;
          if (evalCushionBand(0) !== 0 || evalCushionBand(2600) !== 1 || evalCushionBand(3500) !== 2 || evalCushionBand(4142) !== 3) {
            return false;
          }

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
          if (fwd.state.attackQ20 >= fwd.state.sustainQ20) return false;

          var blocked = false;
          try {
            stepFwd({ frameTag: "ENV_S20_FRAME", dcA: 0, dcB: 0, amp: 1, foreignDomainKey: 4400 });
          } catch (_) {
            blocked = true;
          }
          if (!blocked) return false;
          var blockedTau = false;
          try {
            stepFwd({ frameTag: "ENV_S20_FRAME", dcA: 0, dcB: 0, amp: 1, attackTau: 0 });
          } catch (eTau) {
            blockedTau = (eTau instanceof RangeError);
          }
          return blockedTau;
        }

        return {
          stepFwd: stepFwd,
          stepRev: stepRev,
          verify: verifyEnv,
          ops: {
            ONE_Q20: ONE_Q20,
            stepDecayQ20: stepDecayQ20,
            evalCushionBand: evalCushionBand,
            stepS20FwdInto: stepS20FwdInto,
            stepS20RevInto: stepS20RevInto,
            stepS19Relax: stepS19Relax,
            stepDualDecayQ20Into: stepDualDecayQ20Into
          }
        };
      }
    }, install_rosetta_atoms);

    // ========================================================================
    // LAYER 0C: dqf.air_s17 — [S17] Involutive Weyl(-1,1) + Word_239 Flux Atom
    // ========================================================================
    var SCHEMA_AIR_FRAME = {
      weylK: { kind: "int", min: 0, max: 2377 },
      wordIdx: { kind: "int", min: 0, max: 238 },
      rngU32: { kind: "int", min: 1, max: 4294967295 },
      airQ10: { kind: "int", min: -1024, max: 1023 },
      wordBit: { kind: "int", min: 0, max: 1 }
    };

    DQF.defineBrick({
      id: "dqf.air_s17",
      kind: "stepper",
      pins: { in: "air_s17_frame", out: "air_s17_frame" },
      requires: ["dqf.prng_weyl"],
      doc: {
        summary: "Layer-0C domain-blind receipt-free reversible [S17] quasicrystal flux & transient exciter: Pell-involutive Weyl(-1,1) mod 2378, Word_239 ((1,1)^7 == (239,169)), and GF(2)-invertible 32-bit entropy (0 domain dependencies).",
        in: "AIR_S17_FRAME { frameTag: 'AIR_S17_FRAME', weylK: 0..2377, wordIdx: 0..238, rngU32 }",
        out: "Bijective AIR_S17_FRAME { frameTag: 'AIR_S17_FRAME', weylK, wordIdx, rngU32, airQ10, wordBit } (0 receipt bytes, stepRev(stepFwd(s)) === s)",
        rosettaRef: ["KERNEL", "S17"],
        guards: [
          "Exploit Pell identity 985^2 == 1 (mod 2378) and 985*408 == -2 (mod 2378) so Weyl(-1,1) reverses in O(1) via (985*kNext + 2) % 2378.",
          "Generate deterministic signed Q10 (-1024..1023) flux strictly from reversible integer state with 0 Math.random and 0 domain dependencies (CLASS-40).",
          "Reject foreign domain keys at ingress via DQF.assertOrbitalPort (CLASS-35/39)."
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

        function projectAirQ10(weylK, wordIdx, rngU32) {
          var mixed = prngOps.mixU32(((rngU32 >>> 0) ^ (weylK * 4099) ^ (wordIdx * 131)) >>> 0);
          return cleanZero(((mixed & 2047) - 1024));
        }

        function normalizeAirFrame(raw) {
          DQF.assertOrbitalPort("dqf.air_s17", raw, "AIR_S17_FRAME", SCHEMA_AIR_FRAME);
          var wk = raw.weylK === undefined ? 17 : raw.weylK;
          var wi = raw.wordIdx === undefined ? 0 : raw.wordIdx;
          var ru = raw.rngU32 === undefined ? 2654435769 : (raw.rngU32 >>> 0);
          return { weylK: wk, wordIdx: wi, rngU32: ru };
        }

        function stepFwd(frameIn) {
          var s = normalizeAirFrame(frameIn);
          var nextK = stepWeyl2378(s.weylK);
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
          var prevK = stepWeyl2378Rev(s.weylK);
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

        function createAirReg(optSaltU32) {
          var salt = (Math.trunc(optSaltU32 === undefined ? 2654435769 : optSaltU32) >>> 0) || 2654435769;
          var reg = new Int32Array(3);
          reg[0] = salt % 2378;
          reg[1] = salt % 239;
          reg[2] = salt | 0;
          return reg;
        }

        function stepAirFwdInto(reg3) {
          var nk = stepWeyl2378(reg3[0]);
          var nw = (reg3[1] + 1) % 239;
          var nr = prngPort.stepFwd(reg3[2] >>> 0) >>> 0;
          reg3[0] = nk;
          reg3[1] = nw;
          reg3[2] = nr | 0;
          return projectAirQ10(nk, nw, nr);
        }

        function stepAirRevInto(reg3) {
          var pk = stepWeyl2378Rev(reg3[0]);
          var pw = (reg3[1] + 238) % 239;
          var pr = prngPort.stepRev(reg3[2] >>> 0) >>> 0;
          reg3[0] = pk;
          reg3[1] = pw;
          reg3[2] = pr | 0;
          return projectAirQ10(pk, pw, pr);
        }

        function verifyAir() {
          if (AMMANN_239.length !== 239) return false;
          var ones = 0;
          for (var wi = 0; wi < 239; wi++) ones += AMMANN_239[wi];
          if (ones !== 169) return false;
          for (var k = 0; k < 2378; k++) {
            if (stepWeyl2378Rev(stepWeyl2378(k)) !== k) return false;
          }
          var reg = createAirReg(314159265);
          var k0 = reg[0], w0 = reg[1], r0 = reg[2];
          var energy = 0;
          for (var i = 0; i < 4800; i++) energy += Math.abs(stepAirFwdInto(reg));
          if (energy < 1200000 || (reg[0] === k0 && reg[1] === w0)) return false;
          for (var j = 0; j < 4800; j++) stepAirRevInto(reg);
          if (reg[0] !== k0 || reg[1] !== w0 || reg[2] !== r0) return false;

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
            stepFwd({ frameTag: "AIR_S17_FRAME", weylK: 1, foreignDriveBand: 3 });
          } catch (_) {
            blocked = true;
          }
          if (!blocked) return false;
          var blockedBounds = false;
          try {
            stepFwd({ frameTag: "AIR_S17_FRAME", weylK: 9999 });
          } catch (eAir) {
            blockedBounds = (eAir instanceof RangeError);
          }
          return blockedBounds;
        }

        return {
          stepFwd: stepFwd,
          stepRev: stepRev,
          verify: verifyAir,
          ops: {
            AMMANN_239: AMMANN_239,
            stepWeyl2378: stepWeyl2378,
            stepWeyl2378Rev: stepWeyl2378Rev,
            projectAirQ10: projectAirQ10,
            createAirReg: createAirReg,
            stepAirFwdInto: stepAirFwdInto,
            stepAirRevInto: stepAirRevInto
          }
        };
      }
    }, install_rosetta_atoms);

    // ========================================================================
    // LAYER 0D: dqf.orbit_couple — [S21]/[S34]/[S26]+[S17] Dimensionless Mode Coupler
    // ========================================================================
    var SCHEMA_COUPLE_CMD = {
      coupleTopology: { kind: "int", min: 0, max: 3 },
      baseRatioNum: { kind: "int", required: true, min: 1, max: 67108863 },
      baseRatioDen: { kind: "int", required: true, min: 3, max: 134217726 },
      modeRatios: { kind: "intVec", minLen: 2, maxLen: 16, elemMin: 1, elemMax: 16777216 },
      weightsQ10: { kind: "intVec", minLen: 1, maxLen: 16, elemMin: -2048, elemMax: 2048 },
      chiralSign: { kind: "int", values: [-1, 1] },
      weylSeed: { kind: "int", min: 0, max: 4294967295 }
    };
    var SCHEMA_COUPLE_STATE = {
      coupleTopology: { kind: "int", required: true, min: 0, max: 3 },
      modes: { kind: "intVec", required: true, minLen: 4, maxLen: 32, elemMin: -Q26_BOOT, elemMax: Q26_BOOT },
      weightsQ10: { kind: "intVec", required: true, minLen: 1, maxLen: 16, elemMin: -2048, elemMax: 2048 },
      chiralSign: { kind: "int", required: true, values: [-1, 1] },
      weylK: { kind: "int", required: true, min: 0, max: 2377 },
      wordIdx: { kind: "int", required: true, min: 0, max: 238 },
      pressureA: { kind: "int", required: true, min: -Q26_BOOT, max: Q26_BOOT },
      pressureB: { kind: "int", required: true, min: -Q26_BOOT, max: Q26_BOOT }
    };

    DQF.defineBrick({
      id: "dqf.orbit_couple",
      kind: "stepper",
      pins: { in: "orbit_couple_state", out: "orbit_couple_state" },
      requires: ["dqf.osc_rotor"],
      doc: {
        summary: "Layer-0D domain-blind receipt-free reversible multi-mode orbital pressure coupler (= Mesh: [S21]+[S33] Chebyshev standing harmonics, [S34] elliptic ratio triads, [S26]+[S17] Word_239 90-deg quadrature scatter, and [KERNEL] 2426 bps closed-valve fold gate).",
        in: "ORBIT_COUPLE_STATE { frameTag: 'ORBIT_COUPLE_STATE', coupleTopology: 0..3, modes, weightsQ10, chiralSign, weylK, wordIdx, pressureA, pressureB } on stepFwd/stepRev; ORBIT_COUPLE_CMD on ops.createCoupledOrbit",
        out: "Bijective ORBIT_COUPLE_STATE with 0 receipt bits and stepRev(stepFwd(s)) === s across all 4 coupling topologies",
        rosettaRef: ["KERNEL", "L01", "S17", "S21", "S26", "S27", "S33", "S34", "S36", "S38"],
        guards: [
          "Advance all coupled mode rotors via det == 1 symplectic shear and [S17] Word_239 + Weyl(-1,1) quadrature swaps so stepRev(stepFwd(s)) === s with 0 receipt bits.",
          "Project coupled Z[sqrt(2)] pressure (pressureA, pressureB) strictly from dimensionless mode ratios and weightsQ10 with 0 domain nouns (CLASS-40).",
          "Reject out-of-range ratios, malformed mode register tuples, floats, NaN, -0, and foreign keys via DQF.assertOrbitalPort (CLASS-39)."
        ]
      },
      datum: function () {
        return {
          frameTag: "ORBIT_COUPLE_STATE",
          coupleTopology: 1,
          modes: [967123, 16770244, 16770244, 0, 1367419, 16763291, 16763291, 0, 1269253, 16765240, 16765240, 0],
          weightsQ10: [600, 248, 176],
          chiralSign: 1,
          weylK: 17,
          wordIdx: 0,
          pressureA: 0,
          pressureB: 540672
        };
      },
      create: function (ports) {
        var oscOps = ports["dqf.osc_rotor"].ops;

        function assertValidModesVec(modesVec) {
          if (!modesVec || (modesVec.length & 3) !== 0 || modesVec.length < 4) {
            throw new RangeError(
              "SISO Orbital Port Gate at 'dqf.orbit_couple': modes length must be a positive multiple of 4 (CLASS-39)."
            );
          }
          for (var off = 0; off < modesVec.length; off += 4) {
            var w = modesVec[off];
            var x0 = modesVec[off + 1];
            if (w < 4 || w > 33554176 || x0 < 1048576 || x0 > ONE_Q24) {
              throw new RangeError(
                "SISO Orbital Port Gate at 'dqf.orbit_couple': invalid rotor tuple (wQ24=" + w + ", x0Q24=" + x0 + ") at offset " + off + " (CLASS-39)."
              );
            }
          }
        }

        function projectCoupledPressureInto(topo, modesVec, weightsVec, chiralSign, outPair2) {
          var cSign = chiralSign < 0 ? -1 : 1;
          if (topo === 0) {
            var reg6 = [
              modesVec[0],
              modesVec[1],
              modesVec[2],
              modesVec[3],
              modesVec[3],
              oscOps.projectCosQ24(modesVec[0], modesVec[1], modesVec[2], modesVec[3])
            ];
            oscOps.evalChebyshevHarmonicsQ20Into(reg6, weightsVec, weightsVec.length, outPair2);
            outPair2[1] = cleanZero(outPair2[1] * cSign);
            return outPair2;
          }
          if (topo === 3) {
            var sinQ20 = floorDivPow2(modesVec[3], 16);
            var cosQ24 = oscOps.projectCosQ24(modesVec[0], modesVec[1], modesVec[2], modesVec[3]);
            var cosQ10 = clampInt(Math.trunc(cosQ24 / 16384), -ONE_Q10, ONE_Q10);
            if (cosQ10 <= -741) {
              outPair2[0] = 0;
              outPair2[1] = 0;
              return outPair2;
            }
            var gateQ10 = clampInt(Math.trunc(((cosQ10 + 741) * ONE_Q10) / 1765), 0, ONE_Q10);
            var w0 = weightsVec[0];
            var flowA = Math.trunc((Math.trunc((gateQ10 * (ONE_Q20 + Math.trunc(sinQ20 / 2))) / ONE_Q10) * w0) / ONE_Q10);
            var flowB = Math.trunc((Math.trunc((sinQ20 * gateQ10) / ONE_Q10) * w0 * cSign) / ONE_Q10);
            outPair2[0] = cleanZero(flowA);
            outPair2[1] = cleanZero(flowB);
            return outPair2;
          }
          var mCount = modesVec.length >>> 2;
          var sumA = 0;
          var sumB = 0;
          for (var m = 0; m < mCount; m++) {
            var off = m << 2;
            var s20 = floorDivPow2(modesVec[off + 3], 16);
            var c20 = floorDivPow2(
              oscOps.projectCosQ24(modesVec[off], modesVec[off + 1], modesVec[off + 2], modesVec[off + 3]),
              16
            );
            var wm = weightsVec[m < weightsVec.length ? m : (weightsVec.length - 1)];
            var tA = Math.trunc((s20 * wm) / ONE_Q10);
            var tB = Math.trunc((c20 * wm) / ONE_Q10);
            sumA += tA;
            sumB += ((m & 1) === 0 ? tB : -tB) * cSign;
          }
          outPair2[0] = cleanZero(sumA);
          outPair2[1] = cleanZero(sumB);
          return outPair2;
        }

        function createCoupledOrbit(cmdIn) {
          DQF.assertOrbitalPort("dqf.orbit_couple", cmdIn, "ORBIT_COUPLE_CMD", SCHEMA_COUPLE_CMD);
          var topo = cmdIn.coupleTopology === undefined ? 0 : cmdIn.coupleTopology;
          var baseNum = cmdIn.baseRatioNum;
          var baseDen = cmdIn.baseRatioDen;
          var cSign = cmdIn.chiralSign === undefined ? 1 : cmdIn.chiralSign;
          var seed = cmdIn.weylSeed === undefined ? 17 : (cmdIn.weylSeed >>> 0);
          var defaultRatios = (topo === 0 || topo === 3)
            ? [1, 1]
            : (topo === 1 ? [1, 1, 239, 169, 21, 16] : [1, 1, 1202, 1201, 239, 169]);
          var rawRatios = cmdIn.modeRatios || defaultRatios;
          if ((rawRatios.length & 1) !== 0) {
            throw new RangeError(
              "SISO Orbital Port Gate at 'dqf.orbit_couple': modeRatios length must be even [num0, den0, ...] (CLASS-39)."
            );
          }
          var defaultWeights = topo === 0
            ? [600, 320, 180, 96]
            : (topo === 3 ? [1024] : [600, 248, 176]);
          var srcWeights = cmdIn.weightsQ10 || defaultWeights;
          var weights = [];
          for (var wi = 0; wi < srcWeights.length; wi++) weights.push(cleanZero(srcWeights[wi]));

          var modes = [];
          for (var ri = 0; ri < rawRatios.length; ri += 2) {
            var mNum = baseNum * rawRatios[ri];
            var mDen = baseDen * rawRatios[ri + 1];
            var g = gcdPosInt(mNum, mDen);
            var rNum = Math.trunc(mNum / g);
            var rDen = Math.trunc(mDen / g);
            var st = oscOps.tuneRotor({ frameTag: "ROTOR_RATIO_CMD", ratioNum: rNum, ratioDen: rDen });
            if (topo === 3 && ri === 0) {
              modes.push(st.wQ24, st.x0Q24, -st.x0Q24, 0);
            } else {
              modes.push(st.wQ24, st.x0Q24, st.x, st.y);
            }
          }
          var wk = seed % 2378;
          var wIdx = seed % 239;
          var proj2 = [0, 0];
          projectCoupledPressureInto(topo, modes, weights, cSign, proj2);
          return {
            frameTag: "ORBIT_COUPLE_STATE",
            coupleTopology: topo,
            modes: modes,
            weightsQ10: weights,
            chiralSign: cSign,
            weylK: wk,
            wordIdx: wIdx,
            pressureA: proj2[0],
            pressureB: proj2[1]
          };
        }

        function normalizeCoupleState(raw) {
          DQF.assertOrbitalPort("dqf.orbit_couple", raw, "ORBIT_COUPLE_STATE", SCHEMA_COUPLE_STATE);
          assertValidModesVec(raw.modes);
          var modes = [];
          for (var i = 0; i < raw.modes.length; i++) modes.push(cleanZero(raw.modes[i]));
          var weights = [];
          for (var k = 0; k < raw.weightsQ10.length; k++) weights.push(cleanZero(raw.weightsQ10[k]));
          return {
            coupleTopology: raw.coupleTopology,
            modes: modes,
            weightsQ10: weights,
            chiralSign: raw.chiralSign,
            weylK: raw.weylK,
            wordIdx: raw.wordIdx
          };
        }

        function stepFwd(stateIn) {
          var s = normalizeCoupleState(stateIn);
          var nextModes = s.modes.slice();
          for (var off = 0; off < nextModes.length; off += 4) {
            var w = nextModes[off];
            var xp = nextModes[off + 2];
            var yc = nextModes[off + 3];
            var xn = cleanZero(xp - floorDivPow2(w * yc, ONE_Q24));
            var yn = cleanZero(yc + floorDivPow2(w * xn, ONE_Q24));
            nextModes[off + 2] = xn;
            nextModes[off + 3] = yn;
          }
          var nextK = (s.weylK + 985) % 2378;
          var nextW = (s.wordIdx + 1) % 239;
          if (s.coupleTopology === 2 && (nextW % 17) === 0 && AMMANN_239[nextW] === 1) {
            for (var pOff = 4; pOff < nextModes.length; pOff += 4) {
              var tx = nextModes[pOff + 2];
              nextModes[pOff + 2] = cleanZero(-nextModes[pOff + 3]);
              nextModes[pOff + 3] = cleanZero(tx);
            }
          }
          var proj2 = [0, 0];
          projectCoupledPressureInto(s.coupleTopology, nextModes, s.weightsQ10, s.chiralSign, proj2);
          return {
            frameTag: "ORBIT_COUPLE_STATE",
            coupleTopology: s.coupleTopology,
            modes: nextModes,
            weightsQ10: s.weightsQ10,
            chiralSign: s.chiralSign,
            weylK: nextK,
            wordIdx: nextW,
            pressureA: proj2[0],
            pressureB: proj2[1]
          };
        }

        function stepRev(stateIn) {
          var s = normalizeCoupleState(stateIn);
          var prevModes = s.modes.slice();
          if (s.coupleTopology === 2 && (s.wordIdx % 17) === 0 && AMMANN_239[s.wordIdx] === 1) {
            for (var pOff = 4; pOff < prevModes.length; pOff += 4) {
              var curX = prevModes[pOff + 2];
              var curY = prevModes[pOff + 3];
              prevModes[pOff + 2] = cleanZero(curY);
              prevModes[pOff + 3] = cleanZero(-curX);
            }
          }
          var prevK = (s.weylK + 1393) % 2378;
          var prevW = (s.wordIdx + 238) % 239;
          for (var off = 0; off < prevModes.length; off += 4) {
            var w = prevModes[off];
            var xc = prevModes[off + 2];
            var yc = prevModes[off + 3];
            var yp = cleanZero(yc - floorDivPow2(w * xc, ONE_Q24));
            var xp = cleanZero(xc + floorDivPow2(w * yp, ONE_Q24));
            prevModes[off + 2] = xp;
            prevModes[off + 3] = yp;
          }
          var proj2 = [0, 0];
          projectCoupledPressureInto(s.coupleTopology, prevModes, s.weightsQ10, s.chiralSign, proj2);
          return {
            frameTag: "ORBIT_COUPLE_STATE",
            coupleTopology: s.coupleTopology,
            modes: prevModes,
            weightsQ10: s.weightsQ10,
            chiralSign: s.chiralSign,
            weylK: prevK,
            wordIdx: prevW,
            pressureA: proj2[0],
            pressureB: proj2[1]
          };
        }

        function verifyOrbitCouple() {
          // 1. Verify receipt-free 0-LSB forward + reverse bijection across all 4 coupling topologies (0..3) over 1,024 steps
          for (var topo = 0; topo < 4; topo++) {
            var init = createCoupledOrbit({
              frameTag: "ORBIT_COUPLE_CMD",
              coupleTopology: topo,
              baseRatioNum: topo === 1 ? 1 : 11,
              baseRatioDen: topo === 1 ? 96 : 1200,
              chiralSign: (topo & 1) === 0 ? 1 : -1,
              weylSeed: 1009 + topo * 37
            });
            if (topo === 3 && (init.pressureA !== 0 || init.pressureB !== 0)) return false;
            var cur = init;
            var peakP = 0;
            for (var i = 0; i < 1024; i++) {
              cur = stepFwd(cur);
              var ap = Math.abs(cur.pressureA);
              if (ap > peakP) peakP = ap;
            }
            if (peakP <= 0) return false;
            for (var r = 0; r < 1024; r++) {
              cur = stepRev(cur);
            }
            if (
              cur.weylK !== init.weylK || cur.wordIdx !== init.wordIdx ||
              cur.pressureA !== init.pressureA || cur.pressureB !== init.pressureB
            ) {
              return false;
            }
            for (var m = 0; m < init.modes.length; m++) {
              if (cur.modes[m] !== init.modes[m]) return false;
            }
          }
          // 2. Reject domain-skin nouns & out-of-range ratios
          var blocked = 0;
          try {
            createCoupledOrbit({ frameTag: "ORBIT_COUPLE_CMD", baseRatioNum: 1, baseRatioDen: 96, foreignSkinKey: 4 });
          } catch (e1) {
            if (e1 instanceof TypeError) blocked += 1;
          }
          try {
            createCoupledOrbit({ frameTag: "ORBIT_COUPLE_CMD", coupleTopology: 9, baseRatioNum: 1, baseRatioDen: 96 });
          } catch (e2) {
            if (e2 instanceof RangeError) blocked += 1;
          }
          try {
            createCoupledOrbit({ frameTag: "ORBIT_COUPLE_CMD", baseRatioNum: 60, baseRatioDen: 96 });
          } catch (e3) {
            if (e3 instanceof RangeError) blocked += 1;
          }
          return blocked === 3;
        }

        return {
          stepFwd: stepFwd,
          stepRev: stepRev,
          verify: verifyOrbitCouple,
          ops: {
            createCoupledOrbit: createCoupledOrbit,
            projectCoupledPressureInto: projectCoupledPressureInto
          }
        };
      }
    }, install_rosetta_atoms);

    // ========================================================================
    // LAYER 0 WAVE TAP: dqf.galois_dac — Line 12 Galois & Pell Unit-Shear Wave Tap
    // ========================================================================
    var SCHEMA_GALOIS_IN = {
      railA: { kind: "intVec", required: true, maxLen: 9600000 },
      railB: { kind: "intVec", maxLen: 9600000 },
      widthQ10: { kind: "int", min: 0, max: 1024 },
      fadeInSamples: { kind: "int", min: 0, max: 960000 },
      fadeOutSamples: { kind: "int", min: 0, max: 960000 },
      quadOrbit: { kind: "int", min: 0, max: 1 },
      shearMode: { kind: "int", min: 0, max: 1 },
      cmdMeta: { kind: "frame" }
    };
    var SCHEMA_GALOIS_OUT = {
      pcmL: { kind: "intVec", required: true, maxLen: 9600000 },
      pcmR: { kind: "intVec", maxLen: 9600000 },
      regRailA: { kind: "intVec", maxLen: 9600000 },
      regRailB: { kind: "intVec", maxLen: 9600000 },
      regBSqrt2: { kind: "intVec", maxLen: 9600000 },
      widthRemB: { kind: "intVec", maxLen: 9600000, elemMin: -1024, elemMax: 1024 },
      scaleRemA: { kind: "intVec", maxLen: 9600000, elemMin: -16384, elemMax: 16384 },
      scaleRemB: { kind: "intVec", maxLen: 9600000, elemMin: -16384, elemMax: 16384 },
      peakInt24: { kind: "int", min: 0, max: FULL_SCALE_24 },
      headroomScaleQ14: { kind: "int", min: 1, max: 16384 },
      widthQ10: { kind: "int", min: 0, max: 1024 },
      shearMode: { kind: "int", min: 0, max: 1 },
      galoisExact: { kind: "int", min: 0, max: 1 }
    };

    DQF.defineBrick({
      id: "dqf.galois_dac",
      kind: "codec",
      pins: { in: "z2_rail_bus", out: "pcm_int24_48k" },
      doc: {
        summary: "Layer-0 domain-blind Orbit <-> Dual-Wave Tap: Line 12 Galois conjugate projection ((a + b*sqrt(2), a - b*sqrt(2)), shearMode 0) and division-free Pell unit shear ((a + b, a + 2*b), det == +1, shearMode 1), both recovering regRailA and regRailB to 0 LSB.",
        in: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit, shearMode }",
        out: "PCM24_STEREO { frameTag: 'PCM24_STEREO', pcmL, pcmR, regRailA, regRailB, regBSqrt2, peakInt24, headroomScaleQ14, widthQ10, galoisExact: 1 }",
        rosettaRef: ["KERNEL", "L01", "L10_EXT_QUAD4", "L12"],
        guards: [
          "Regulate joint headroom BEFORE projection so both shearMode 0 (invertBSqrt2Exact) and shearMode 1 (Pell det == +1) recover regRailA and regRailB to 0 LSB across 100% of ticks.",
          "Enforce strict RangeError bounds on widthQ10 (0..1024), fades, quadOrbit, and shearMode via DQF.assertOrbitalPort (0 silent clampInt coercion, CLASS-39).",
          "Reject any domain-specific parameters at the Wave Tap boundary via DQF.assertOrbitalPort (CLASS-35/40)."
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
        // Zero-allocation O(1) scalar Orbit (a, b) -> Dual Wave [wPos, wNeg] tap
        function tapWavePairInto(aIn, bIn, shearModeIn, outWave2) {
          var a = cleanZero(Math.trunc(aIn || 0));
          var b = cleanZero(Math.trunc(bIn || 0));
          if (shearModeIn === 1) {
            outWave2[0] = cleanZero(a + b);
            outWave2[1] = cleanZero(a + 2 * b);
          } else {
            var bs = cleanZero(floorDivPow2(b * SQRT2_Q16, ONE_Q16));
            outWave2[0] = cleanZero(a + bs);
            outWave2[1] = cleanZero(a - bs);
          }
          return outWave2;
        }

        // Zero-allocation O(1) scalar Dual Wave [wPos, wNeg] -> Orbit (a, b) 0-LSB inverse tap
        function untapWavePairInto(wPosIn, wNegIn, shearModeIn, outOrbit2) {
          var wPos = cleanZero(Math.trunc(wPosIn || 0));
          var wNeg = cleanZero(Math.trunc(wNegIn || 0));
          if (shearModeIn === 1) {
            var bPell = cleanZero(wNeg - wPos);
            outOrbit2[0] = cleanZero(wPos - bPell);
            outOrbit2[1] = bPell;
          } else {
            var aRec = cleanZero(floorShr1(wPos + wNeg));
            var bsRec = floorShr1(wPos - wNeg);
            outOrbit2[0] = aRec;
            outOrbit2[1] = cleanZero(invertBSqrt2Exact(bsRec));
          }
          return outOrbit2;
        }

        function projectGaloisStereo(busIn) {
          DQF.assertOrbitalPort("dqf.galois_dac", busIn, "Z2_RAIL_BUS", SCHEMA_GALOIS_IN);
          var railA = busIn.railA;
          var railB = busIn.railB;
          var n = railA.length;
          var widthQ10 = busIn.widthQ10 === undefined ? 512 : busIn.widthQ10;
          var fadeIn = busIn.fadeInSamples === undefined ? 0 : Math.min(n, busIn.fadeInSamples);
          var fadeOut = busIn.fadeOutSamples === undefined ? 0 : Math.min(n, busIn.fadeOutSamples);
          var quadOrbit = busIn.quadOrbit === undefined ? 0 : busIn.quadOrbit;
          var shearMode = busIn.shearMode === undefined ? 0 : busIn.shearMode;

          var regA = new Int32Array(n);
          var regRailB = new Int32Array(n);
          var regBSqrt2 = new Int32Array(n);
          var pcmL = new Int32Array(n);
          var pcmR = new Int32Array(n);
          if (n === 0) {
            var emptyOut = {
              frameTag: "PCM24_STEREO",
              pcmL: pcmL,
              pcmR: pcmR,
              regRailA: regA,
              regRailB: regRailB,
              regBSqrt2: regBSqrt2,
              peakInt24: 0,
              headroomScaleQ14: 16384,
              widthQ10: widthQ10,
              galoisExact: 1
            };
            if (shearMode !== 0) emptyOut.shearMode = shearMode;
            return emptyOut;
          }

          var maxJoint = 0;
          var quadPhase = 0;
          var emitLosslessRem = (fadeIn === 0 && fadeOut === 0 && quadOrbit === 0);
          var widthRemB = (emitLosslessRem && widthQ10 > 0 && widthQ10 < ONE_Q10) ? new Int16Array(n) : null;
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
            var bScaled = b;
            if (widthQ10 !== ONE_Q10) {
              var prodW = b * widthQ10;
              bScaled = Math.trunc(prodW / ONE_Q10);
              if (widthRemB) widthRemB[i] = cleanZero(prodW - bScaled * ONE_Q10);
            }
            if (quadOrbit === 1) {
              quadPhase = (quadPhase + 1) % 26666;
              var qTri = quadPhase < 13333 ? (quadPhase - 6666) : (20000 - quadPhase);
              bScaled = Math.trunc((bScaled * qTri) / 6666);
            }
            regA[i] = cleanZero(a);
            regRailB[i] = cleanZero(bScaled);
            var absBProjBound = shearMode === 1
              ? (2 * Math.abs(bScaled))
              : Math.trunc((Math.abs(bScaled) * SQRT2_Q16 + (ONE_Q16 - 1)) / ONE_Q16);
            var joint = Math.abs(a) + absBProjBound;
            if (joint > maxJoint) maxJoint = joint;
          }

          var scaleQ14 = 16384;
          if (maxJoint > FULL_SCALE_24) {
            scaleQ14 = Math.max(1, Math.trunc(((FULL_SCALE_24 - 2) * 16384) / maxJoint));
          }
          var scaleRemA = (emitLosslessRem && scaleQ14 < 16384) ? new Int16Array(n) : null;
          var scaleRemB = (emitLosslessRem && scaleQ14 < 16384) ? new Int16Array(n) : null;

          var peakInt24 = 0;
          var wave2 = [0, 0];
          for (var k = 0; k < n; k++) {
            var aPre = regA[k];
            var bPre = regRailB[k];
            var aUse = aPre;
            var bReg = bPre;
            if (scaleQ14 < 16384) {
              var prodA = aPre * scaleQ14;
              var prodB = bPre * scaleQ14;
              aUse = cleanZero(Math.trunc(prodA / 16384));
              bReg = cleanZero(Math.trunc(prodB / 16384));
              if (scaleRemA) scaleRemA[k] = cleanZero(prodA - aUse * 16384);
              if (scaleRemB) scaleRemB[k] = cleanZero(prodB - bReg * 16384);
            }
            tapWavePairInto(aUse, bReg, shearMode, wave2);
            var vL = wave2[0];
            var vR = wave2[1];
            regA[k] = aUse;
            regRailB[k] = bReg;
            regBSqrt2[k] = shearMode === 1 ? bReg : cleanZero(floorDivPow2(bReg * SQRT2_Q16, ONE_Q16));
            pcmL[k] = vL;
            pcmR[k] = vR;
            var mL = Math.abs(vL);
            var mR = Math.abs(vR);
            if (mL > peakInt24) peakInt24 = mL;
            if (mR > peakInt24) peakInt24 = mR;
          }

          var outFrame = {
            frameTag: "PCM24_STEREO",
            pcmL: pcmL,
            pcmR: pcmR,
            regRailA: regA,
            regRailB: regRailB,
            regBSqrt2: regBSqrt2,
            peakInt24: peakInt24,
            headroomScaleQ14: scaleQ14,
            widthQ10: widthQ10,
            galoisExact: 1
          };
          if (widthRemB) outFrame.widthRemB = widthRemB;
          if (scaleRemA) outFrame.scaleRemA = scaleRemA;
          if (scaleRemB) outFrame.scaleRemB = scaleRemB;
          if (shearMode !== 0) outFrame.shearMode = shearMode;
          return outFrame;
        }

        function decodeGaloisStereo(stereoIn) {
          DQF.assertOrbitalPort("dqf.galois_dac", stereoIn, "PCM24_STEREO", SCHEMA_GALOIS_OUT);
          var pcmL = stereoIn.pcmL;
          var pcmR = stereoIn.pcmR;
          var n = pcmL.length;
          var widthQ10 = stereoIn.widthQ10 === undefined ? 512 : stereoIn.widthQ10;
          var shearMode = stereoIn.shearMode === undefined ? 0 : stereoIn.shearMode;
          var scaleQ14 = stereoIn.headroomScaleQ14 === undefined ? 16384 : stereoIn.headroomScaleQ14;
          var sRemA = (scaleQ14 < 16384 && stereoIn.scaleRemA && stereoIn.scaleRemA.length >= n) ? stereoIn.scaleRemA : null;
          var sRemB = (scaleQ14 < 16384 && stereoIn.scaleRemB && stereoIn.scaleRemB.length >= n) ? stereoIn.scaleRemB : null;
          var wRemB = (widthQ10 > 0 && widthQ10 < ONE_Q10 && stereoIn.widthRemB && stereoIn.widthRemB.length >= n) ? stereoIn.widthRemB : null;
          var outA = new Int32Array(n);
          var outB = new Int32Array(n);
          var orb2 = [0, 0];
          for (var i = 0; i < n; i++) {
            var vL = Math.trunc(pcmL[i] || 0);
            var vR = (pcmR && i < pcmR.length) ? Math.trunc(pcmR[i] || 0) : vL;
            untapWavePairInto(vL, vR, shearMode, orb2);
            var aRec = orb2[0];
            var bRegRec = orb2[1];
            if (sRemA) {
              aRec = Math.trunc((aRec * 16384 + Math.trunc(sRemA[i] || 0)) / scaleQ14);
            }
            if (sRemB) {
              bRegRec = Math.trunc((bRegRec * 16384 + Math.trunc(sRemB[i] || 0)) / scaleQ14);
            }
            outA[i] = cleanZero(aRec);
            if (widthQ10 === ONE_Q10) {
              outB[i] = cleanZero(bRegRec);
            } else if (wRemB) {
              outB[i] = cleanZero(Math.trunc((bRegRec * ONE_Q10 + Math.trunc(wRemB[i] || 0)) / widthQ10));
            } else if (widthQ10 > 0) {
              outB[i] = cleanZero(
                Math.trunc((bRegRec * ONE_Q10 + (bRegRec >= 0 ? Math.trunc(widthQ10 / 2) : -Math.trunc(widthQ10 / 2))) / widthQ10)
              );
            } else {
              outB[i] = 0;
            }
          }
          var outBus = {
            frameTag: "Z2_RAIL_BUS",
            railA: outA,
            railB: outB,
            widthQ10: widthQ10,
            fadeInSamples: 0,
            fadeOutSamples: 0,
            quadOrbit: 0
          };
          if (shearMode !== 0) outBus.shearMode = shearMode;
          return outBus;
        }

        function verifyGaloisDac() {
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
            if (invertBSqrt2Exact(floorShr1(proj.pcmL[k] - proj.pcmR[k])) !== proj.regRailB[k]) return false;
          }
          var dec = decodeGaloisStereo(proj);
          for (var m = 0; m < n; m++) {
            if (dec.railA[m] !== proj.regRailA[m]) return false;
          }
          // 2. Unity-width 0-LSB round-trip for BOTH shearMode 0 (Line-12 Galois sqrt(2)) AND shearMode 1 (Pell det == +1)
          var uA = new Int32Array([-2200000, -1, 0, 1, 17, -3719, 3719, 2100000]);
          var uB = new Int32Array([1800000, -1, 0, 1, -12, -2999, 2999, -1500000]);
          for (var sm = 0; sm <= 1; sm++) {
            var uProj = projectGaloisStereo({
              frameTag: "Z2_RAIL_BUS",
              railA: uA,
              railB: uB,
              widthQ10: 1024,
              fadeInSamples: 0,
              fadeOutSamples: 0,
              quadOrbit: 0,
              shearMode: sm
            });
            var uDec = decodeGaloisStereo(uProj);
            for (var u = 0; u < uA.length; u++) {
              if (uDec.railA[u] !== uA[u] || uDec.railB[u] !== uB[u]) return false;
            }
          }
          // 3. Ingress firewall blocks foreign domain parameters AND out-of-range widthQ10 (RangeError, CLASS-39/40)
          var blocked = false;
          try {
            projectGaloisStereo({ frameTag: "Z2_RAIL_BUS", railA: hotA, railB: hotB, foreignDomainMode: 2 });
          } catch (_) {
            blocked = true;
          }
          if (!blocked) return false;
          var blockedRange = false;
          try {
            projectGaloisStereo({ frameTag: "Z2_RAIL_BUS", railA: uA, railB: uB, widthQ10: 5000 });
          } catch (eW) {
            blockedRange = (eW instanceof RangeError);
          }
          return blockedRange;
        }

        return {
          encode: projectGaloisStereo,
          decode: decodeGaloisStereo,
          verify: verifyGaloisDac,
          ops: {
            FULL_SCALE_24: FULL_SCALE_24,
            SQRT2_Q16: SQRT2_Q16,
            invertBSqrt2Exact: invertBSqrt2Exact,
            tapWavePairInto: tapWavePairInto,
            untapWavePairInto: untapWavePairInto,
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
