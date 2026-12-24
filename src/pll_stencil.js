/* ============================================================================
 * @dqf/pll-stencil (src/pll_stencil.js) — Brick 5A
 * Bennett Time-Reversible S20/S38 Squeeze-Film DC Damper, L12_EXT_4BAND
 * Saturation Comparators, PhaseWatchdog135, and 16-State Mirror-Symmetric
 * Watson-Crick (WC_COMP) & CISS_Lock Chiral Stencil.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfPllStencilModule(root) {
  "use strict";

  function install_pll_stencil(DQF) {
    var z2Ops = null;
    var zintPortResolver = null;
    function getZInt() {
      var zp = zintPortResolver ? zintPortResolver("zint.uleb128") : null;
      return zp ? zp.ops : null;
    }

    function isZIntObj(x) {
      return Boolean(x && typeof x === "object" && x.d instanceof Uint32Array);
    }

    function floorShr1Num(n) {
      var v = Math.trunc(n);
      return (v & 1) === 0 ? Math.trunc(v / 2) : Math.trunc((v - 1) / 2);
    }

    var LINEAR_CEIL50 = 1125899906842623; // 2^50 - 1 (6x headroom <= 2^53 - 1 for linear 4*b - 2*a)

    // ---- 1. Bennett Time-Reversible S20/S38 Squeeze-Film DC Damper & 24-Bit 8-Tap FIR ----
    // Forward: DC_t == (-2, 2) * DC_{t-1} + (3, -2) * A_t
    // Reverse (S38 division-free): DC_{t-1} == ((na + 2*nb + A_t) >> 1, (na + nb - A_t) >> 1)
    function stepDcFwd(stateAndAmp) {
      var dcPair = stateAndAmp.dc, amp20 = Math.trunc(stateAndAmp.amp);
      var a = dcPair[0], b = dcPair[1];
      if (!isZIntObj(a) && !isZIntObj(b) && typeof a === "number" && typeof b === "number") {
        if (Math.abs(a) <= LINEAR_CEIL50 && Math.abs(b) <= LINEAR_CEIL50) {
          var na53 = 4 * b - 2 * a + 3 * amp20;
          var nb53 = 2 * a - 2 * b - 2 * amp20;
          return { dc: [na53, nb53], amp: amp20 };
        }
      }
      var Z = getZInt();
      if (!Z) throw new RangeError("S20 damper register exceeded 50-bit linear ceiling — attach zint_wasm brick.");
      var az = Z.from(a), bz = Z.from(b), ampZ = Z.fromNum(amp20);
      var na = bz.shl(2).sub(az.shl(1)).add(ampZ.mulSmall(3));
      var nb = az.shl(1).sub(bz.shl(1)).sub(ampZ.shl(1));
      return { dc: [na, nb], amp: amp20 };
    }

    // 24-Bit Bounded 8-Tap S20 FIR Damper (peak |a|, |b| < 2^23 - 1 across infinite ticks!)
    function dqf8TickDcZ2(ampsWindow) {
      var start = Math.max(0, ampsWindow.length - 8);
      var dc = [0, 0];
      for (var i = start; i < ampsWindow.length; i++) {
        var a = dc[0], b = dc[1], amp = Math.trunc(ampsWindow[i]);
        dc = [4 * b - 2 * a + 3 * amp, 2 * a - 2 * b - 2 * amp];
      }
      return dc;
    }

    function stepDcRev(stateAndAmp) {
      var dcPair = stateAndAmp.dc, amp20 = Math.trunc(stateAndAmp.amp);
      var na = dcPair[0], nb = dcPair[1];
      if (!isZIntObj(na) && !isZIntObj(nb) && typeof na === "number" && typeof nb === "number") {
        if (Math.abs(na) <= LINEAR_CEIL50 && Math.abs(nb) <= LINEAR_CEIL50) {
          var prevA53 = floorShr1Num(na + 2 * nb + amp20);
          var prevB53 = floorShr1Num(na + nb - amp20);
          return { dc: [prevA53, prevB53], amp: amp20 };
        }
      }
      var Z = getZInt();
      if (!Z) throw new RangeError("S20 damper reverse register exceeded 50-bit linear ceiling — attach zint_wasm brick.");
      var naz = Z.from(na), nbz = Z.from(nb), ampZ = Z.fromNum(amp20);
      var prevA = naz.add(nbz.shl(1)).add(ampZ).shr(1);
      var prevB = naz.add(nbz).sub(ampZ).shr(1);
      return { dc: [prevA, prevB], amp: amp20 };
    }

    var CENTI_CEIL53 = 900719925474099; // floor((2^53 - 1) / 10)

    // 8-step binary-search centi-quantizer [-100..+100] via cmpZ2
    function dcZ2ToCenti(dcA, dcB) {
      if (dcA === 0 && dcB === 0) return 0;
      var cmp = z2Ops ? z2Ops.cmpZ2 : null;
      if (!cmp) throw new Error("dcZ2ToCenti requires @dqf/z2-alu.");
      var sA, sB;
      if (isZIntObj(dcA) || isZIntObj(dcB)) {
        var Z0 = getZInt();
        sA = Z0.from(dcA).mulSmall(10);
        sB = Z0.from(dcB).mulSmall(10);
      } else if (Math.abs(dcA) <= CENTI_CEIL53 && Math.abs(dcB) <= CENTI_CEIL53) {
        sA = 10 * dcA;
        sB = 10 * dcB;
      } else {
        var ZHi = getZInt();
        if (!ZHi) throw new RangeError("dcZ2ToCenti coordinate exceeded 53-bit *10 ceiling — attach zint_wasm brick.");
        sA = ZHi.from(dcA).mulSmall(10);
        sB = ZHi.from(dcB).mulSmall(10);
      }
      var lo = -100, hi = 100;
      while (lo < hi) {
        var mid = (lo + hi + 1) >> 1;
        if (cmp(sA, sB, 2 * mid - 1, 0) >= 0) lo = mid;
        else hi = mid - 1;
      }
      return lo;
    }

    // ---- 2. Exact Integer L12_EXT_4BAND Saturation & PhaseWatchdog135 ----
    function satAtLeastPreload(used, cap) {
      var u = Math.trunc(used), c = Math.trunc(cap);
      if (c <= 0) return u >= 0;
      if (u <= 0) return false;
      if (z2Ops && typeof z2Ops.cmpZ2 === "function" && u <= 4503599627370495 && c <= 4503599627370495) {
        return z2Ops.cmpZ2(u, 0, -c, c) >= 0;
      }
      var Z = getZInt();
      if (Z) {
        var sZ = Z.fromNum(u).add(Z.fromNum(c));
        var cZ = Z.fromNum(c);
        return sZ.sqr().ge(cZ.sqr().shl(1));
      }
      if ((u + c) > 94906265 || c > 67108863) {
        throw new RangeError("53-bit satAtLeastPreload ceiling exceeded — attach zint.uleb128 brick.");
      }
      var s = u + c;
      return (s * s) >= (2 * c * c);
    }

    function satAtLeastGearUp(used, cap) {
      var u = Math.trunc(used), c = Math.trunc(cap);
      if (c <= 0 || u >= c) return true;
      if (u <= 0) return false;
      if (z2Ops && typeof z2Ops.cmpZ2 === "function" && u <= 1125899906842623 && c <= 1125899906842623) {
        return z2Ops.cmpZ2(u, 0, 6 * c, -4 * c) >= 0;
      }
      var Z = getZInt();
      if (Z) {
        var dZ = Z.fromNum(c).mulSmall(6).sub(Z.fromNum(u));
        var cZ2 = Z.fromNum(c);
        return cZ2.sqr().shl(5).ge(dZ.sqr());
      }
      var d = 6 * c - u;
      if (d > 94906265 || c > 16777215) {
        throw new RangeError("53-bit satAtLeastGearUp ceiling exceeded — attach zint.uleb128 brick.");
      }
      return (32 * c * c) >= (d * d);
    }

    // Exact 53-bit & ZInt test for used / cap >= (0, 1)/2 == sqrt(2)/2 (~7071 bps): 2*used >= cap*sqrt(2)
    function satAtLeastHalfNull(used, cap) {
      var u = Math.trunc(used), c = Math.trunc(cap);
      if (c <= 0) return u >= 0;
      if (u <= 0) return false;
      if (z2Ops && typeof z2Ops.cmpZ2 === "function" && u <= 4503599627370495 && c <= 9007199254740991) {
        return z2Ops.cmpZ2(2 * u, 0, 0, c) >= 0;
      }
      var Z = getZInt();
      if (Z) {
        var uZ = Z.fromNum(u), cZ = Z.fromNum(c);
        return uZ.sqr().shl(1).ge(cZ.sqr());
      }
      if (u > 47453132 || c > 94906265) {
        throw new RangeError("53-bit satAtLeastHalfNull ceiling exceeded — attach zint.uleb128 brick.");
      }
      return (2 * u * u) >= (c * c);
    }

    // Exact [L12] 4-Band Preload Ratio Evaluator on (usedUnits, capUnits) via integer cmpZ2:
    //   Band 0: used / cap < (1,0)/4  [2500 bps] => \-$->#0
    //   Band 1: used / cap < (6,-4)   [3431 bps] => +*2(6,4)=>@(16,9).
    //   Band 2: used / cap < (-1,1)   [4142 bps] => @,(4,3)!>$.(0,0)
    //   Band 3: used / cap >= (-1,1)  [4142 bps] => !>/(*1)=>!*4(12,8)->$0
    function evaluateL12Preload(used, cap) {
      var u = Math.trunc(used), c = Math.trunc(cap);
      if (u <= 0) {
        return { band: 0, sym: "\\-$->#0", label: "#@(0,0) [0 bps] ⇒ \\-$->#0 (Datum Equilibrium)" };
      }
      if (c > 0 && u <= 2251799813685247 && (4 * u) < c) {
        return { band: 0, sym: "\\-$->#0", label: "< (1,0)/4 [2500 bps] ⇒ \\-$->#0 (Nominal Zero-Diff Drain)" };
      }
      if (c > 0 && u > 2251799813685247) {
        var Z = getZInt();
        if (Z && Z.fromNum(u).shl(2).lt(Z.fromNum(c))) {
          return { band: 0, sym: "\\-$->#0", label: "< (1,0)/4 [2500 bps] ⇒ \\-$->#0 (Nominal Zero-Diff Drain)" };
        }
      }
      if (!satAtLeastGearUp(u, c)) {
        return { band: 1, sym: "+*2(6,4)=>@(16,9).", label: "< (6,-4) [3431 bps] ⇒ +*2(6,4)=>@(16,9). (Octave Latch)" };
      }
      if (!satAtLeastPreload(u, c)) {
        return { band: 2, sym: "@,(4,3)!>$.(0,0)", label: "< (-1,1) [4142 bps] ⇒ @,(4,3)!>$.(0,0) (Cushion Clamp)" };
      }
      return { band: 3, sym: "!>/(*1)=>!*4(12,8)->$0", label: "≥ (-1,1) [4142 bps] ⇒ !>/(*1)=>!*4(12,8)->$0 (Fresh Band / Breaker)" };
    }

    // Tick-3 (135 deg) Watchdog: clamps unverified >= 3 consecutive odd-slip hops before 180 deg flip
    // Evaluates true Z[sqrt(2)] real-embedding magnitude |dcA + dcB*sqrt(2)| >= (-1, 1)*cap (CLASS-22: NEVER component-wise Math.abs!)
    function phaseWatchdog135(consecHops, dcA, dcB, cap) {
      if (consecHops >= 3) return { tripped: true, reason: "Tick-3 (135°) 3-hop clamp" };
      if (z2Ops && cap > 0) {
        var sgn = z2Ops.cmpZ2(dcA, dcB, 0, 0);
        var absA = sgn >= 0 ? dcA : (isZIntObj(dcA) ? dcA.neg() : (dcA === 0 ? 0 : -dcA));
        var absB = sgn >= 0 ? dcB : (isZIntObj(dcB) ? dcB.neg() : (dcB === 0 ? 0 : -dcB));
        if (z2Ops.cmpZ2(absA, absB, -cap, cap) >= 0) {
          return { tripped: true, reason: "Preload >= (-1,1) ceiling" };
        }
      }
      return { tripped: false, reason: "Nominal" };
    }

    function evaluateL12Band(aIn, bIn) {
      var band = 3;
      var Z = getZInt();
      if (Z) {
        var aAbs = Z.from(aIn).abs(), bAbs = Z.from(bIn).abs();
        if (aAbs.isZero() && bAbs.isZero()) {
          return { band: 0, sym: "\\-$->#0", label: "#@(0,0) [0 bps] ⇒ \\-$->#0 (Datum Equilibrium)" };
        }
        if (!aAbs.isZero()) {
          var D = aAbs, a2 = aAbs.sqr();
          var b2_32 = bAbs.sqr().shl(5);
          if (b2_32.gt(D.mulSmall(3).sqr()) && b2_32.lt(D.mulSmall(5).sqr())) {
            band = 0;
          } else {
            var fourA = D.shl(2);
            var lowOk1 = bAbs.ge(fourA) || a2.mulSmall(25).gt(fourA.sub(bAbs).sqr().shl(1));
            var highOk1 = bAbs.add(fourA).sqr().shl(1).lt(a2.mulSmall(49));
            if (lowOk1 && highOk1) band = 1;
            else if (bAbs.add(D).sqr().gt(a2.shl(1)) && bAbs.lt(D)) band = 2;
          }
        }
      } else {
        var a53 = Math.abs(Math.trunc(aIn)), b53 = Math.abs(Math.trunc(bIn));
        if (a53 === 0 && b53 === 0) {
          return { band: 0, sym: "\\-$->#0", label: "#@(0,0) [0 bps] ⇒ \\-$->#0 (Datum Equilibrium)" };
        }
        if (a53 > 1286742750677284 || b53 > 2251799813685247 || (b53 + 4 * a53) > 9007199254740991) {
          throw new RangeError("53-bit evaluateL12Band ceiling exceeded — attach zint.uleb128 brick.");
        }
        if (a53 > 0 && z2Ops && typeof z2Ops.cmpZ2 === "function") {
          if (z2Ops.cmpZ2(0, 4 * b53, 3 * a53, 0) > 0 && z2Ops.cmpZ2(0, 4 * b53, 5 * a53, 0) < 0) {
            band = 0;
          } else {
            var lowOk53 = (b53 >= 4 * a53) || (z2Ops.cmpZ2(5 * a53, 0, 0, 4 * a53 - b53) > 0);
            if (lowOk53 && z2Ops.cmpZ2(0, b53 + 4 * a53, 7 * a53, 0) < 0) {
              band = 1;
            } else if (b53 < a53 && z2Ops.cmpZ2(b53 + a53, 0, 0, a53) > 0) {
              band = 2;
            }
          }
        } else if (a53 > 0 && a53 <= 13421772) {
          var b2_32n = 32 * b53 * b53;
          if (b2_32n > 9 * a53 * a53 && b2_32n < 25 * a53 * a53) band = 0;
          else if ((b53 >= 4 * a53 || 25 * a53 * a53 > 2 * (4 * a53 - b53) * (4 * a53 - b53)) && 2 * (b53 + 4 * a53) * (b53 + 4 * a53) < 49 * a53 * a53) band = 1;
          else if ((b53 + a53) * (b53 + a53) > 2 * a53 * a53 && b53 < a53) band = 2;
        }
      }
      if (band === 0) return { band: 0, sym: "\\-$->#0", label: "< (1,0)/4 [2500 bps] ⇒ \\-$->#0 (Nominal Zero-Diff Drain)" };
      if (band === 1) return { band: 1, sym: "+*2(6,4)=>@(16,9).", label: "< (6,-4) [3431 bps] ⇒ +*2(6,4)=>@(16,9). (Octave Latch)" };
      if (band === 2) return { band: 2, sym: "@,(4,3)!>$.(0,0)", label: "< (-1,1) [4142 bps] ⇒ @,(4,3)!>$.(0,0) (Cushion Clamp)" };
      return { band: 3, sym: "!>/(*1)=>!*4(12,8)->$0", label: "≥ (-1,1) [4142 bps] ⇒ !>/(*1)=>!*4(12,8)->$0 (Fresh Band / Breaker)" };
    }

    // ---- 3. S15/S32/S33 16-State Mirror-Symmetric Stencil, WC_COMP & CISS_Lock ----
    var WC_COMP = {
      11: 41, 12: 13, 13: 12, 14: 44,
      21: 31, 22: 32, 23: 33, 24: 34,
      31: 21, 32: 22, 33: 23, 34: 24,
      41: 11, 42: 43, 43: 42, 44: 14
    };

    var GATE_SUBTYPE_NAMES = {
      11: "1A:[○█●█○] Pinpoint", 12: "1B:[██●█○] Pinpoint", 13: "1C:[○█●██] Pinpoint", 14: "1D:[██●██] Pinpoint",
      21: "2A:[██●○█] Entry",    22: "2B:[○█●○█] Entry",    23: "2C:[○█●○○] Entry",    24: "2D:[██●○○] Entry",
      31: "3A:[█○●██] Exit",     32: "3B:[█○●█○] Exit",     33: "3C:[○○●█○] Exit",     34: "3D:[○○●██] Exit",
      41: "4A:[█○●○█] Interior", 42: "4B:[○○●○█] Interior", 43: "4C:[█○●○○] Interior", 44: "4D:[○○●○○] Interior"
    };

    // Classifies 4 neighbor wall bits (l2, l1, r1, r2 in {0, 1}) -> { gate: 1..4, subtype: 11..44, wcComp: 11..44 }
    function classifyStencil16(l2, l1, r1, r2) {
      var bL2 = l2 ? 1 : 0, bL1 = l1 ? 1 : 0, bR1 = r1 ? 1 : 0, bR2 = r2 ? 1 : 0;
      var gate, sub;
      if (bL1 && bR1) {
        gate = 1;
        sub = (!bL2 && !bR2) ? 11 : (bL2 && !bR2 ? 12 : (!bL2 && bR2 ? 13 : 14));
      } else if (bL1 && !bR1) {
        gate = 2;
        sub = (bL2 && bR2) ? 21 : (!bL2 && bR2 ? 22 : (!bL2 && !bR2 ? 23 : 24));
      } else if (!bL1 && bR1) {
        gate = 3;
        sub = (bL2 && bR2) ? 31 : (bL2 && !bR2 ? 32 : (!bL2 && !bR2 ? 33 : 34));
      } else {
        gate = 4;
        sub = (bL2 && bR2) ? 41 : (!bL2 && bR2 ? 42 : (bL2 && !bR2 ? 43 : 44));
      }
      return { gate: gate, subtype: sub, wcComp: WC_COMP[sub], label: GATE_SUBTYPE_NAMES[sub] };
    }

    function cissLock(jumpDir, edgeSpin) {
      return (Math.trunc(jumpDir) * Math.trunc(edgeSpin)) === 1;
    }

    var pllOps = {
      dqf8TickDcZ2: dqf8TickDcZ2,
      stepDcFwd: stepDcFwd,
      stepDcRev: stepDcRev,
      dcZ2ToCenti: dcZ2ToCenti,
      satAtLeastPreload: satAtLeastPreload,
      satAtLeastGearUp: satAtLeastGearUp,
      satAtLeastHalfNull: satAtLeastHalfNull,
      phaseWatchdog135: phaseWatchdog135,
      evaluateL12Band: evaluateL12Band,
      evaluateL12Preload: evaluateL12Preload,
      WC_COMP: WC_COMP,
      GATE_SUBTYPE_NAMES: GATE_SUBTYPE_NAMES,
      classifyStencil16: classifyStencil16,
      cissLock: cissLock
    };

    var s20DamperBrick = DQF.defineBrick({
      id: "dqf.s20_damper",
      requires: ["z2.p0_quadrature"],
      optional: ["zint.uleb128"],
      doc: {
        summary: "Bennett-reversible S20 24-bit bounded 8-tap Z[sqrt(2)] FIR damper, 135 deg watchdog & 16-state stencil.",
        in: "{ dc: [a, b], ring: int[8], cursor: 0..7, nextBit: -1|0|1 }",
        out: "updated S20 sliding-window damper state (<= 8,388,607 int24 peak, 0-bit stepRev drift)",
        guards: [
          "Preserve S38 Bennett identity ((-2,2)*(1,1) == (2,0)) for 0-bit stepRev rewind and expect scalar integer window in dqf8TickDcZ2."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        z2Ops = ports["z2.p0_quadrature"].ops;
        zintPortResolver = ports.optional;
        return {
          stepFwd: stepDcFwd,
          stepRev: stepDcRev,
          toCenti: dcZ2ToCenti,
          ops: pllOps,
          verify: function () {
            var amps = [20, -15, 7, 0, 19, -20, 12, -8, 5, 14, -11, 3, -18, 9, 0, -4];
            var cur = [0, 0];
            for (var i = 0; i < amps.length; i++) {
              cur = stepDcFwd({ dc: cur, amp: amps[i] }).dc;
            }
            for (var j = amps.length - 1; j >= 0; j--) {
              cur = stepDcRev({ dc: cur, amp: amps[j] }).dc;
            }
            var zeroOk = isZIntObj(cur[0]) ? (cur[0].isZero() && cur[1].isZero()) : (cur[0] === 0 && cur[1] === 0);
            if (!zeroOk) return false;
            for (var mask = 0; mask < 16; mask++) {
              var st = classifyStencil16((mask >>> 3) & 1, (mask >>> 2) & 1, (mask >>> 1) & 1, mask & 1);
              if (WC_COMP[st.wcComp] !== st.subtype) return false;
            }
            var fir8 = dqf8TickDcZ2([20, 20, 20, 20, 20, 20, 20, 20]);
            if (Math.abs(fir8[0]) >= 8388607 || Math.abs(fir8[1]) >= 8388607) return false;
            // Verify high-magnitude 53-bit L12 null-cone band classification above 13,421,772 across Bands 0, 1, and 2 (instead of collapsing to Band 3 Breaker)
            var hiB0 = evaluateL12Band(20000000, 14000000);
            var hiB1 = evaluateL12Band(20000000, 10000000);
            var hiB2 = evaluateL12Band(20000000, 8800000);
            if (!hiB0 || hiB0.band !== 0 || !hiB1 || hiB1.band !== 1 || !hiB2 || hiB2.band !== 2) return false;
            // CLASS-22 Galois-conjugate real-embedding |DC| check & high-ceiling saturation checks
            if (phaseWatchdog135(0, 3, -2, 10).tripped || phaseWatchdog135(0, -3, 2, 10).tripped) return false;
            if (phaseWatchdog135(0, 4497540, -3180240, 20).tripped) return false;
            if (!phaseWatchdog135(0, 5, 0, 10).tripped || !phaseWatchdog135(0, -5, 0, 10).tripped) return false;
            if (!satAtLeastPreload(41421357, 100000000) || satAtLeastPreload(41421356, 100000000)) return false;
            if (!satAtLeastGearUp(34314576, 100000000) || satAtLeastGearUp(34314575, 100000000)) return false;
            if (!satAtLeastHalfNull(70710679, 100000000) || satAtLeastHalfNull(70710678, 100000000)) return false;
            if (evaluateL12Band(0, 0).band !== 0) return false;
            if (evaluateL12Preload(0, 100).band !== 0 || evaluateL12Preload(20, 100).band !== 0) return false;
            if (evaluateL12Preload(30, 100).band !== 1 || evaluateL12Preload(38, 100).band !== 2 || evaluateL12Preload(45, 100).band !== 3) return false;
            if (satAtLeastPreload(-300, 100) || satAtLeastGearUp(-300, 100) || satAtLeastHalfNull(-300, 100)) return false;
            return satAtLeastPreload(415, 1000) && !satAtLeastPreload(414, 1000);
          }
        };
      }
    }, install_pll_stencil);

    pllOps.damper = s20DamperBrick;
    DQF.setLegacyAlias("pll", pllOps);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_pll_stencil);
  }
  if (root.DQF) root.DQF.install_pll_stencil = install_pll_stencil;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_pll_stencil: install_pll_stencil };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
