/* @dqf-generated-from src/dqf/kinematic_twin.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/kinematic_twin.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/kinematic_twin.cart.dqf
 * Bricks (1): dqf.kinematic_twin
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_kinematic_twin(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0062596:37F0:035:55939";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorShr1 = _v3.floorShr1;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.kinematic_twin",
        kind: "duplex",
        requires: [],
        legacyAlias: "kinematicTwin",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit KT1 Progressive 3-Clue Riddle Stepper & Two-Axis Kinematic Story/Movie Twin Matcher (45056..49151) with 32/32 1-bit Chiral16 self-healing, Rule-11 trademark-free Public-Domain Classics core index, and external optCatalog support.",
          in: "12-bit KT1 spec {circuit, vessel, castFlag, terminal, genreIdx} or reversible riddle ladder state {rung, clampedTicks, targetIdx, axisCode}",
          out: "Progressive Rung 1..4 clue cards, ranked Same-Vibe / Fresh-Skin twin matches & 32-bit KT1 patch hex",
          rosettaRef: ["KERNEL", "L01", "L02", "S20", "S23", "S38", "S47", "S49", "S89"],
          title: "12-Bit Progressive 3-Clue Riddle Stepper & Two-Axis Kinematic Story Twin Matcher (KT1)",
          specRef: "PROC-02",
          patch: {"prefix": "KT1", "base": 45056, "span": 4096, "fields": [["circuit", 3], ["vessel", 2], ["castFlag", 2], ["terminal", 2], ["genreIdx", 3]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeKt12 (CLASS-17), maintain 4096-state bijection across [45056..49151], and repair all 32/32 MSB-first 1-bit KT1 flips.", "Preserve exact stepRev(stepFwd(x)) === x bijection via clampedTicks residual (CLASS-21) and withhold title/proper names on Rungs 1..3 (ESSENCE-01)."]
        },
        uiSpec: {"socketKind": "prose_shaper", "controls": [{"key": "circuit", "label": "L02 Circuit", "kind": "select", "min": 0, "max": 7, "def": 2, "options": ["P0: Drain", "P1: +Snap0", "P2: +Snap1", "P3: -Snap0", "P4: -Snap1", "P5: (3,-2)% Pilot", "P6: (-1,1) Clamp", "P7: #@(0,0)"]}, {"key": "vessel", "label": "Spatial Vessel", "kind": "select", "min": 0, "max": 3, "def": 3, "options": ["A: Chamber", "B: Corridor", "C: Chokepoint", "D: Open Frontier"]}, {"key": "castFlag", "label": "Cast Topology", "kind": "select", "min": 0, "max": 3, "def": 1, "options": ["0: Lone Lead", "1: Bonded Pair", "2: Tight Crew", "3: Rival Sides"]}, {"key": "terminal", "label": "L12 Terminal", "kind": "select", "min": 0, "max": 3, "def": 1, "options": ["T0: Return Peace", "T1: Resonant Lock", "T2: Charged Standoff", "T3: Clean Cutover"]}, {"key": "genreIdx", "label": "Genre Skin", "kind": "select", "min": 0, "max": 7, "def": 1, "options": ["0: Comedy", "1: Comedy-Drama", "2: Action / Thriller", "3: Sci-Fi / Horror", "4: Adventure / Heist", "5: Drama", "6: Mystery / Crime", "7: Rivalry / Martial"]}]},
        datum: function () { return {"circuit": 2, "vessel": 3, "castFlag": 1, "terminal": 1, "genreIdx": 1}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.kt1_riddle_chamber` (alias: `riddleChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_RIDDLECHAMBER_R = 54794158;
          var CHAMBER_RIDDLECHAMBER_MAX = 109588316;
          var CHAMBER_RIDDLECHAMBER_FUSE = 4294967295;
          function orbFwd_riddleChamber_0_kt1(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wrung = bus[inOff + 0];
            var Wclamp = bus[inOff + 1];
            if (Wrung === 4294967295 || Wrung > 109588316 || Wclamp === 4294967295 || Wclamp > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            var Wu = ((Wrung - R) + Wclamp);
            if (!(((((Wrung >= R) && (Wrung <= (R + 3))) && (((Wclamp === R) || ((Wclamp > R) && (Wrung === (R + 3)))) || ((Wclamp < R) && (Wrung === R)))) && ((Wu >= (R - 54794150)) && (Wu <= (R + 54794150)))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            var Wu1 = (((Wrung - R) + Wclamp) + 1);
            var Wb1 = cleanZero(((1 + (((((Wu1 < (R + 1)) ? 1 : 0) ^ (((R + 2) <= (R + 1)) ? 1 : 0)) !== 0) ? -1 : 1))) >> 1);
            var Wb2 = cleanZero(((1 + (((((Wu1 < (R + 2)) ? 1 : 0) ^ (((R + 3) <= (R + 2)) ? 1 : 0)) !== 0) ? -1 : 1))) >> 1);
            var Wb3 = cleanZero(((1 + (((((Wu1 < (R + 3)) ? 1 : 0) ^ (((R + 4) <= (R + 3)) ? 1 : 0)) !== 0) ? -1 : 1))) >> 1);
            var Wr0 = ((Wb1 + Wb2) + Wb3);
            var _o0 = (R + Wr0);
            var _o1 = (Wu1 - Wr0);
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            return true;
          }
          function orbRev_riddleChamber_0_kt1(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WrungOut = bus[outOff + 0];
            var WclampOut = bus[outOff + 1];
            if (WrungOut === 4294967295 || WrungOut > 109588316 || WclampOut === 4294967295 || WclampOut > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            var WuP = ((WrungOut - R) + WclampOut);
            if (!(((((WrungOut >= R) && (WrungOut <= (R + 3))) && (((WclampOut === R) || ((WclampOut > R) && (WrungOut === (R + 3)))) || ((WclampOut < R) && (WrungOut === R)))) && ((WuP >= (R - 54794149)) && (WuP <= (R + 54794151)))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            var Wu0 = (((WrungOut - R) + WclampOut) - 1);
            var Wb1R = cleanZero(((1 + (((((Wu0 < (R + 1)) ? 1 : 0) ^ (((R + 2) <= (R + 1)) ? 1 : 0)) !== 0) ? -1 : 1))) >> 1);
            var Wb2R = cleanZero(((1 + (((((Wu0 < (R + 2)) ? 1 : 0) ^ (((R + 3) <= (R + 2)) ? 1 : 0)) !== 0) ? -1 : 1))) >> 1);
            var Wb3R = cleanZero(((1 + (((((Wu0 < (R + 3)) ? 1 : 0) ^ (((R + 4) <= (R + 3)) ? 1 : 0)) !== 0) ? -1 : 1))) >> 1);
            var Wr0R = ((Wb1R + Wb2R) + Wb3R);
            var _i0 = (R + Wr0R);
            var _i1 = (Wu0 - Wr0R);
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            return true;
          }
          function latchTailFuseFwd_riddleChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 2; k++) bus[2 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_riddleChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 2; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_riddleChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 2) {
              throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBusFwd: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.kinematic_twin.riddleChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_riddleChamber(ch, 1);
                throw new RangeError("dqf.kinematic_twin.riddleChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_riddleChamber_0_kt1(bus, 0, 2)) {
              latchTailFuseFwd_riddleChamber(ch, 1);
              throw new RangeError("dqf.kinematic_twin.riddleChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage kt1 (OP_FWD).");
            }
            return [bus[2], bus[3]];
          }
      
          function stepBusRev_riddleChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBusRev: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.kinematic_twin.riddleChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_riddleChamber(ch, 0);
                throw new RangeError("dqf.kinematic_twin.riddleChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_riddleChamber_0_kt1(bus, 2, 0)) {
              latchHeadFuseRev_riddleChamber(ch, 0);
              throw new RangeError("dqf.kinematic_twin.riddleChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage kt1 (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_riddleChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("dqf.kinematic_twin.riddleChamber.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.kinematic_twin.riddleChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_riddleChamber(ch, 1);
                throw new RangeError("dqf.kinematic_twin.riddleChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_riddleChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 2; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_riddleChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 2) {
              throw new RangeError("dqf.kinematic_twin.riddleChamber.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.kinematic_twin.riddleChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_riddleChamber(ch, 0);
                throw new RangeError("dqf.kinematic_twin.riddleChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_riddleChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 2; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_riddleChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.kinematic_twin.riddleChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.kinematic_twin.riddleChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 2) {
              throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_riddleChamber(ch, 1);
                throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_riddleChamber_0_kt1(bus, 0, 2)) {
                latchTailFuseFwd_riddleChamber(ch, 1);
                throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage kt1 (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_riddleChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.kinematic_twin.riddleChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.kinematic_twin.riddleChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 2) {
              throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_riddleChamber(ch, 0);
                throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[2 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_riddleChamber_0_kt1(bus, 2, 0)) {
                latchHeadFuseRev_riddleChamber(ch, 0);
                throw new RangeError("dqf.kinematic_twin.riddleChamber.stepBlockRev: [!] BREAKER fuse tripped at stage kt1 (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_riddleChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.kt1_riddle_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158))] },
            { stage: "kt1", raw: [bus[2], bus[3]], delta: [(bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158))] }
              ]
            };
          }
      
          function createChamber_riddleChamber() {
            var bus = new Uint32Array(4);
            for (var bi = 0; bi < 4; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_riddleChamber,
              stepBusRev: pubStepBusRev_riddleChamber,
              stepSignedFwd: pubStepSignedFwd_riddleChamber,
              stepSignedRev: pubStepSignedRev_riddleChamber,
              stepBlockFwd: pubStepBlockFwd_riddleChamber,
              stepBlockRev: pubStepBlockRev_riddleChamber,
              inspectBus: pubInspectBus_riddleChamber
            };
          }
          function pubStepBusFwd_riddleChamber(uIn) { return stepBusFwd_riddleChamber(chamber_riddleChamber, uIn); }
          function pubStepBusRev_riddleChamber(uOut) { return stepBusRev_riddleChamber(chamber_riddleChamber, uOut); }
          function pubStepSignedFwd_riddleChamber(sIn) { return stepSignedFwd_riddleChamber(chamber_riddleChamber, sIn); }
          function pubStepSignedRev_riddleChamber(sOut) { return stepSignedRev_riddleChamber(chamber_riddleChamber, sOut); }
          function pubStepBlockFwd_riddleChamber(inB, outB, nf) { return stepBlockFwd_riddleChamber(chamber_riddleChamber, inB, outB, nf); }
          function pubStepBlockRev_riddleChamber(outB, inB, nf) { return stepBlockRev_riddleChamber(chamber_riddleChamber, outB, inB, nf); }
          function pubInspectBus_riddleChamber() { return inspectBus_riddleChamber(chamber_riddleChamber); }
          var chamber_riddleChamber = createChamber_riddleChamber();
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var ROSETTA_S47_CEIL4_53 = 562;
          function rosettaEllipticSim2Bps(a1In, b1In, a2In, b2In) {
            var a1 = Math.trunc(a1In || 0), b1 = Math.trunc(b1In || 0);
            var a2 = Math.trunc(a2In || 0), b2 = Math.trunc(b2In || 0);
            if ((a1 === 0 && b1 === 0) || (a2 === 0 && b2 === 0)) return 0;
            while ((a1 % 2 === 0) && (b1 % 2 === 0)) { a1 = a1 / 2; b1 = b1 / 2; }
            while ((a2 % 2 === 0) && (b2 % 2 === 0)) { a2 = a2 / 2; b2 = b2 / 2; }
            while (Math.abs(a1) > 562 || Math.abs(b1) > 562) { a1 = floorShr1(a1); b1 = floorShr1(b1); }
            while (Math.abs(a2) > 562 || Math.abs(b2) > 562) { a2 = floorShr1(a2); b2 = floorShr1(b2); }
            var e1 = a1 * a1 + 2 * b1 * b1;
            var e2 = a2 * a2 + 2 * b2 * b2;
            if (e1 <= 0 || e2 <= 0) return 0;
            var ep = a1 * a2 + 2 * b1 * b2;
            return cleanZero(Math.floor((10000 * ep * ep) / (e1 * e2)));
          }
          function rosettaV2Int53(xIn) {
            var ax = Math.abs(Math.trunc(xIn));
            var lo = ax | 0;
            if (lo !== 0) return 31 - Math.clz32(lo & -lo);
            var hi = Math.trunc(ax / 4294967296) | 0;
            return 32 + (31 - Math.clz32(hi & -hi));
          }
          function rosettaLeadP0(aIn, bIn) {
            var a = Math.trunc(aIn || 0), b = Math.trunc(bIn || 0);
            if (a === 0 && b === 0) return 0;
            if (a === 0) return cleanZero(2 * rosettaV2Int53(b) + 1);
            if (b === 0) return cleanZero(2 * rosettaV2Int53(a));
            var va = 2 * rosettaV2Int53(a);
            var vb = 2 * rosettaV2Int53(b) + 1;
            return cleanZero(va < vb ? va : vb);
          }
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var CEIL_SQ53 = 94906265;
          var KT_SCORE_WEIGHTS_14 = [1800, 700, 1500, 1400, 1300, 450, 200, 300, 12, -1800, 2200, 1900, 300, 500];
          var KT1_BASE = 45056;
          var KT1_SPAN = 4096;
          var KT1_LIMIT = 49152;
          var CIRCUIT_CODES = ["P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7"];
          var VESSEL_CODES = ["A", "B", "C", "D"];
          var TERMINAL_CODES = ["T0", "T1", "T2", "T3"];
          var VESSEL_LABELS = ["Enclosed Structure / Room", "Corridor / Transit Channel", "Guarded Chokepoint / Line", "Open Frontier / Wide Country"];
          var CAST_LABELS = ["Lone Lead", "Closely Bonded Pair", "Tight-Knit Crew", "Rival Factions"];
          var GENRE_LABELS = ["Comedy", "Comedy-Drama", "Action / Thriller", "Sci-Fi / Horror", "Adventure / Heist", "Drama", "Mystery / Crime", "Martial-Arts / Rivalry"];
          var WIKIPEDIA_BASE_URL = "https://en.wikipedia.org/wiki/";
          var CC_BY_SA_LICENSE_LABEL = "CC BY-SA 4.0";
          var CC_BY_SA_LICENSE_URL = "https://creativecommons.org/licenses/by-sa/4.0/";
          var KT1_ALLOWED_KEYS = {"code": 1, "__brickId": 1, "circuit": 1, "vessel": 1, "castFlag": 1, "terminal": 1, "genreIdx": 1, "circuitCode": 1, "vesselCode": 1, "terminalCode": 1, "genreLabel": 1, "castLabel": 1, "vesselLabel": 1};
          var KT_BOND_MOTION_MASK = 221699;
          var KT_SEVER_MOTION_MASK = 43032;
          var SEED_CATALOG = [{"id": "three_men_boat_1889", "title": "Three Men in a Boat", "year": 1889, "ktCode12": 45350, "ktHex": "KT1B12641B0", "topoMask": 44, "motions": [18, 17, 9, 2], "dcBond": 44, "dcStrain": 66, "propHint": "canvas cabin tarpaulin & stubborn tin-opener", "wikiSlug": "Three_Men_in_a_Boat"}, {"id": "war_worlds_1898", "title": "The War of the Worlds", "year": 1898, "ktCode12": 46886, "ktHex": "KT1B7264330", "topoMask": 44, "motions": [18, 17, 9, 2], "dcBond": 46, "dcStrain": 74, "propHint": "collapsed scullery wall & heat-ray cylinder", "wikiSlug": "The_War_of_the_Worlds"}, {"id": "eighty_days_1872", "title": "Around the World in Eighty Days", "year": 1872, "ktCode12": 45754, "ktHex": "KT1B2BA4099", "topoMask": 34, "motions": [3, 15, 18], "dcBond": 60, "dcStrain": 38, "propHint": "carpetbag bankroll & club reform wall-clock", "wikiSlug": "Around_the_World_in_Eighty_Days"}, {"id": "don_quixote_1605", "title": "Don Quixote", "year": 1605, "ktCode12": 45754, "ktHex": "KT1B2BA4099", "topoMask": 34, "motions": [3, 9, 15], "dcBond": 58, "dcStrain": 42, "propHint": "dented barber-basin helm & windmill sail", "wikiSlug": "Don_Quixote"}, {"id": "robin_hood_1883", "title": "The Merry Adventures of Robin Hood", "year": 1883, "ktCode12": 49012, "ktHex": "KT1BF74E50C", "topoMask": 28, "motions": [17, 2, 3], "dcBond": 30, "dcStrain": 62, "propHint": "quarterstaff footbridge & split yew arrow", "wikiSlug": "The_Merry_Adventures_of_Robin_Hood"}, {"id": "scarlet_pimpernel_1905", "title": "The Scarlet Pimpernel", "year": 1905, "ktCode12": 46209, "ktHex": "KT1B481720A", "topoMask": 13, "motions": [6, 7, 17], "dcBond": 36, "dcStrain": 72, "propHint": "wax signet blossom & disguised barricade cart", "wikiSlug": "The_Scarlet_Pimpernel"}, {"id": "importance_earnest_1895", "title": "The Importance of Being Earnest", "year": 1895, "ktCode12": 45217, "ktHex": "KT1B0A17112", "topoMask": 33, "motions": [6, 11, 15], "dcBond": 52, "dcStrain": 36, "propHint": "station cloakroom handbag & cucumber-sandwich tray", "wikiSlug": "The_Importance_of_Being_Earnest"}, {"id": "treasure_island_1883", "title": "Treasure Island", "year": 1883, "ktCode12": 47450, "ktHex": "KT1B95A4791", "topoMask": 22, "motions": [6, 3, 18], "dcBond": 26, "dcStrain": 68, "propHint": "oilskin sea-chest map & stockade blockhouse", "wikiSlug": "Treasure_Island"}, {"id": "hound_baskervilles_1902", "title": "The Hound of the Baskervilles", "year": 1902, "ktCode12": 48299, "ktHex": "KT1BCABD414", "topoMask": 19, "motions": [6, 11, 7], "dcBond": 34, "dcStrain": 70, "propHint": "missing hotel boot & mire stepping-stones", "wikiSlug": "The_Hound_of_the_Baskervilles"}, {"id": "monte_cristo_1844", "title": "The Count of Monte Cristo", "year": 1844, "ktCode12": 48037, "ktHex": "KT1BBA57651", "topoMask": 193, "motions": [14, 6, 16], "dcBond": 54, "dcStrain": 60, "propHint": "chiseled flagstone mortar & weighted canvas sack", "wikiSlug": "The_Count_of_Monte_Cristo"}, {"id": "christmas_carol_1843", "title": "A Christmas Carol", "year": 1843, "ktCode12": 47749, "ktHex": "KT1BA857689", "topoMask": 96, "motions": [5, 12, 15], "dcBond": 50, "dcStrain": 40, "propHint": "forged ledger chain & brass bedpost bell", "wikiSlug": "A_Christmas_Carol"}, {"id": "twenty_thousand_1870", "title": "Twenty Thousand Leagues Under the Sea", "year": 1870, "ktCode12": 46918, "ktHex": "KT1B7464318", "topoMask": 133, "motions": [4, 17, 16], "dcBond": 20, "dcStrain": 84, "propHint": "iron observation shutter & maelstrom skiff hatch", "wikiSlug": "Twenty_Thousand_Leagues_Under_the_Sea"}];
          function clampInt(v, lo, hi) {
            /* @dqf:L272 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function popcount8(x) {
            /* @dqf:L278 [= MESH] */
            var m = (x & 255);
            var c = 0;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((m !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.kinematic_twin: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              m = (m & (m - 1));
              c += 1;
            }
            return c;
          }
          function crc16Kt1(word16) {
            /* @dqf:L289 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 58731) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L303 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function extractCleanPatchHex8Kt(patchStr, pfxUpper) {
            /* @dqf:L309 [= MESH] */
            var s = String((patchStr || "")).trim();
            if ((s.slice(0, 3).toUpperCase() === pfxUpper)) {
              s = s.slice(3);
            }
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))) || ((cc >= 97) && (cc <= 102)))) {
                out += s.charAt(i);
              }
            }
            return out;
          }
          function deriveWikiSlug(slugOrTitle) {
            /* @dqf:L325 [= MESH] */
            var raw = String((slugOrTitle || "")).trim();
            if ((!raw)) {
              return "";
            }
            var low = raw.toLowerCase();
            var wIdx = low.indexOf(".wikipedia.org/wiki/");
            if ((((low.indexOf("http://") === 0) || (low.indexOf("https://") === 0)) && (wIdx > 0))) {
              raw = raw.slice((wIdx + 20));
            }
            var cutHash = raw.indexOf("#");
            if ((cutHash >= 0)) {
              raw = raw.slice(0, cutHash);
            }
            var cutQ = raw.indexOf("?");
            if ((cutQ >= 0)) {
              raw = raw.slice(0, cutQ);
            }
            var out = "";
            var inSpace = false;
            for (var i = 0; i < raw.length; i++) {
              var cc = raw.charCodeAt(i);
              if ((cc <= 32)) {
                if ((!inSpace)) {
                  out += "_";
                  inSpace = true;
                }
              } else {
                out += raw.charAt(i);
                inSpace = false;
              }
            }
            return out;
          }
          function checkKtFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L361 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("KT1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.kinematic_twin.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return cleanZero(n);
          }
          function encodeKt12(specIn) {
            /* @dqf:L373 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(specIn, "KT1.encode");
              if (((cNum < KT1_BASE) || (cNum >= KT1_LIMIT))) {
                throw new RangeError((("dqf.kinematic_twin.encode: out-of-keyway KT1 code " + specIn) + " (expected 45056..49151)"));
              }
              return cleanZero(cNum);
            }
            if (((specIn === undefined) || (specIn === null))) {
              return 46234;
            }
            if ((((typeof (specIn)) !== "object") || Array.isArray(specIn))) {
              throw new TypeError("dqf.kinematic_twin.encode: expected KT1 spec object or integer code");
            }
            var ks = Object.keys(specIn);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(KT1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.kinematic_twin.encode: unknown KT1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specIn.code, "KT1.encode.code");
              if (((cOnly < KT1_BASE) || (cOnly >= KT1_LIMIT))) {
                throw new RangeError(("dqf.kinematic_twin.encode: out-of-keyway KT1 code " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var cir = checkKtFieldInt(specIn, "circuit", 2, 7);
            var ves = checkKtFieldInt(specIn, "vessel", 3, 3);
            var cst = checkKtFieldInt(specIn, "castFlag", 1, 3);
            var trm = checkKtFieldInt(specIn, "terminal", 1, 3);
            var gen = checkKtFieldInt(specIn, "genreIdx", 1, 7);
            var off12 = (((((cir & 7) | ((((ves & 3)) | 0) << (3))) | ((((cst & 3)) | 0) << (5))) | ((((trm & 3)) | 0) << (7))) | ((((gen & 7)) | 0) << (9)));
            return cleanZero((KT1_BASE + off12));
          }
          function encodeKtFromRow(rIn) {
            /* @dqf:L410 [= MESH] */
            var r = (rIn || {});
            return encodeKt12({ "circuit": clampInt(r.circuit, 0, 7), "vessel": clampInt(r.vessel, 0, 3), "castFlag": clampInt(r.castFlag, 0, 3), "terminal": clampInt(r.terminal, 0, 3), "genreIdx": clampInt(r.genreIdx, 0, 7) });
          }
          function decodeKt12(codeIn) {
            /* @dqf:L422 [= MESH] */
            var c = assertSafeNonNegZeroInt(codeIn, "KT1.decode");
            if ((((c < KT1_BASE) || (c >= KT1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("KT1 descriptor out of [45056..49151] range: " + c));
            }
            var off = (c - KT1_BASE);
            var cir = (off & 7);
            var ves = ((((off) >>> 0) >>> (3)) & 3);
            var cst = ((((off) >>> 0) >>> (5)) & 3);
            var trm = ((((off) >>> 0) >>> (7)) & 3);
            var gen = ((((off) >>> 0) >>> (9)) & 7);
            return { "code": c, "circuit": cir, "vessel": ves, "castFlag": cst, "terminal": trm, "genreIdx": gen, "circuitCode": CIRCUIT_CODES[cir], "vesselCode": VESSEL_CODES[ves], "terminalCode": TERMINAL_CODES[trm], "genreLabel": GENRE_LABELS[gen], "castLabel": CAST_LABELS[cst], "vesselLabel": VESSEL_LABELS[ves] };
          }
          function packKt1Hex(codeOrSpec) {
            /* @dqf:L437 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeKt12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < KT1_BASE) || (c >= KT1_LIMIT))) {
              throw new RangeError("packKt1Hex expects code in [45056..49151].");
            }
            var tag = crc16Kt1(c);
            return (((("KT1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function healKt1Hex__checkBuf(_ctx_healKt1Hex, b) {
            /* @dqf:L447 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= KT1_BASE) && (w < KT1_LIMIT)) && (crc16Kt1(w) === t));
          }
          function healKt1Hex(patchStr) {
            /* @dqf:L454 [= MESH] */
            if (((typeof (patchStr)) !== "string")) {
              throw new TypeError("KT1.healKt1Hex: expected string patch wire (CLASS-39).");
            }
            var _ctx_healKt1Hex = {};
            var clean = extractCleanPatchHex8Kt(patchStr, "KT1");
            if ((clean.length !== 8)) {
              var dKt0 = decodeKt12(KT1_BASE);
              return { "ok": false, "valid": 0, "healed": false, "code": KT1_BASE, "spec": dKt0, "decoded": dKt0, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!healKt1Hex__checkBuf(_ctx_healKt1Hex, buf))) {
              for (var bit = 0; bit < 32; bit++) {
                var byteIdx = (((bit) >>> 0) >>> (3));
                var mask = (((1) | 0) << ((7 - (bit & 7))));
                buf[byteIdx] = (buf[byteIdx] ^ mask);
                if (healKt1Hex__checkBuf(_ctx_healKt1Hex, buf)) {
                  healedBit = bit;
                  break;
                }
                buf[byteIdx] = (buf[byteIdx] ^ mask);
              }
              if ((healedBit < 0)) {
                var dKtF = decodeKt12(KT1_BASE);
                return { "ok": false, "valid": 0, "healed": false, "code": KT1_BASE, "spec": dKtF, "decoded": dKtF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
              }
            }
            var validCode = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var dKtOk = decodeKt12(validCode);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": validCode, "spec": dKtOk, "decoded": dKtOk, "healedBit": healedBit, "flippedBit": healedBit, "hex": packKt1Hex(validCode) };
          }
          function makeSeedEntry(id, title, year, spec, topoMask, motions, dcBond, dcStrain, propHint, wikiSlug) {
            /* @dqf:L491 [= MESH] */
            var code12 = encodeKt12(spec);
            var slug = deriveWikiSlug((wikiSlug || title));
            return { "id": id, "title": title, "year": year, "ktCode12": code12, "ktHex": packKt1Hex(code12), "topoMask": topoMask, "motions": motions, "dcBond": dcBond, "dcStrain": dcStrain, "propHint": propHint, "wikiSlug": slug };
          }
          function parseCatalogRows(rows) {
            /* @dqf:L498 [= MESH] */
            var out = [];
            if ((!Array.isArray(rows))) {
              return out;
            }
            for (var i = 0; i < rows.length; i++) {
              var r = rows[i];
              if ((((!r) || (!r.id)) || (!r.title))) {
                continue;
              }
              var healed = (r.ktHex ? healKt1Hex(r.ktHex) : { "ok": false });
              var code12 = (healed.ok ? healed.code : (((((typeof (r.ktCode12)) === "number") && (r.ktCode12 >= KT1_BASE)) && (r.ktCode12 < KT1_LIMIT)) ? cleanZero(Math.trunc(r.ktCode12)) : encodeKtFromRow(r)));
              out.push({ "id": String(r.id), "title": String(r.title), "year": cleanZero(Math.trunc((r.year || 1900))), "ktCode12": code12, "ktHex": packKt1Hex(code12), "topoMask": cleanZero(Math.trunc((r.topoMask || 2))), "motions": (Array.isArray(r.motions) ? r.motions.slice(0, 6) : [3, 15]), "dcBond": cleanZero(Math.trunc(((r.dcBond === undefined) ? 40 : r.dcBond))), "dcStrain": cleanZero(Math.trunc(((r.dcStrain === undefined) ? 50 : r.dcStrain))), "propHint": String((r.propHint || "shared anchor prop")), "wikiSlug": deriveWikiSlug(((r.wikiSlug !== undefined) ? r.wikiSlug : r.title)) });
            }
            return out;
          }
          function resolveCatalog(optCatalog) {
            /* @dqf:L516 [= MESH] */
            if ((Array.isArray(optCatalog) && (optCatalog.length > 0))) {
              return parseCatalogRows(optCatalog);
            }
            return SEED_CATALOG;
          }
          function motionBitmask18(arr) {
            /* @dqf:L524 [= MESH] */
            if ((!Array.isArray(arr))) {
              return 0;
            }
            var mask = 0;
            for (var i = 0; i < arr.length; i++) {
              var mv = cleanZero(Math.trunc((arr[i] || 0)));
              if (((mv >= 1) && (mv <= 18))) {
                mask = (mask | (((1) | 0) << ((mv - 1))));
              }
            }
            return mask;
          }
          function popcount32Kt(xIn) {
            /* @dqf:L539 [= MESH] */
            var m = (xIn & 262143);
            var c = 0;
            var _wbCap_2 = 32, _wbCnt_2 = 0;
            while ((m !== 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.kinematic_twin: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              m = (m & (m - 1));
              c = (c + 1);
            }
            return c;
          }
          function motionArcPolarity(arr) {
            /* @dqf:L550 [= MESH] */
            if (((!Array.isArray(arr)) || (arr.length === 0))) {
              return 0;
            }
            var firstV = clampInt(arr[0], 1, 18);
            var lastV = clampInt(arr[(arr.length - 1)], 1, 18);
            var firstBit = (((1) | 0) << ((firstV - 1)));
            var lastBit = (((1) | 0) << ((lastV - 1)));
            var openPol = (((KT_BOND_MOTION_MASK & firstBit) !== 0) ? 1 : (((KT_SEVER_MOTION_MASK & firstBit) !== 0) ? (-1) : 0));
            var closePol = (((KT_BOND_MOTION_MASK & lastBit) !== 0) ? 1 : (((KT_SEVER_MOTION_MASK & lastBit) !== 0) ? (-1) : 0));
            return cleanZero((closePol - openPol));
          }
          function motionOverlapCount(aArr, bArr) {
            /* @dqf:L564 [= MESH] */
            return popcount32Kt((motionBitmask18(aArr) & motionBitmask18(bArr)));
          }
          function ellipticSim2Bps(a1In, b1In, a2In, b2In) {
            /* @dqf:L569 [= MESH] */
            var a1 = assertSafeNonNegZeroInt(a1In, "dqf.kinematic_twin.ellipticSim2Bps.a1");
            var b1 = assertSafeNonNegZeroInt(b1In, "dqf.kinematic_twin.ellipticSim2Bps.b1");
            var a2 = assertSafeNonNegZeroInt(a2In, "dqf.kinematic_twin.ellipticSim2Bps.a2");
            var b2 = assertSafeNonNegZeroInt(b2In, "dqf.kinematic_twin.ellipticSim2Bps.b2");
            if (((((Math.abs(a1) > CEIL_SQ53) || (Math.abs(b1) > CEIL_SQ53)) || (Math.abs(a2) > CEIL_SQ53)) || (Math.abs(b2) > CEIL_SQ53))) {
              throw new RangeError("dqf.kinematic_twin.ellipticSim2Bps: vector component exceeds 53-bit square ceiling 94,906,265.");
            }
            return rosettaEllipticSim2Bps(a1, b1, a2, b2);
          }
          function twinTensionSim2Bps(queryRec, candRec) {
            /* @dqf:L581 [= MESH] */
            var qA = cleanZero(Math.trunc(((queryRec && (queryRec.dcStrain !== undefined)) ? queryRec.dcStrain : 50)));
            var qB = cleanZero(Math.trunc(((queryRec && (queryRec.dcBond !== undefined)) ? queryRec.dcBond : 40)));
            var cA = cleanZero(Math.trunc(((candRec && (candRec.dcStrain !== undefined)) ? candRec.dcStrain : 50)));
            var cB = cleanZero(Math.trunc(((candRec && (candRec.dcBond !== undefined)) ? candRec.dcBond : 40)));
            return rosettaEllipticSim2Bps(qA, qB, cA, cB);
          }
          function scoreTwinPairBps(queryRec, candRec, axisMode) {
            /* @dqf:L590 [= MESH] */
            var qCode = (((((typeof (queryRec.ktCode12)) === "number") && (queryRec.ktCode12 >= KT1_BASE)) && (queryRec.ktCode12 < KT1_LIMIT)) ? cleanZero(Math.trunc(queryRec.ktCode12)) : encodeKtFromRow(queryRec));
            var cCode = (((((typeof (candRec.ktCode12)) === "number") && (candRec.ktCode12 >= KT1_BASE)) && (candRec.ktCode12 < KT1_LIMIT)) ? cleanZero(Math.trunc(candRec.ktCode12)) : encodeKtFromRow(candRec));
            var qDec = decodeKt12(qCode);
            var cDec = decodeKt12(cCode);
            var wKt = KT_SCORE_WEIGHTS_14;
            var kinBps = 0;
            if ((qDec.circuit === cDec.circuit)) {
              kinBps += wKt[0];
            } else if ((Math.abs((qDec.circuit - cDec.circuit)) === 1)) {
              kinBps += wKt[1];
            }
            if ((qDec.vessel === cDec.vessel)) {
              kinBps += wKt[2];
            }
            if ((qDec.castFlag === cDec.castFlag)) {
              kinBps += wKt[3];
            }
            if ((qDec.terminal === cDec.terminal)) {
              kinBps += wKt[4];
            }
            var topoOverlap = popcount8(((queryRec.topoMask || 0) & (candRec.topoMask || 0)));
            kinBps += Math.min((2 * wKt[5]), (topoOverlap * wKt[5]));
            var verbHits = motionOverlapCount(queryRec.motions, candRec.motions);
            kinBps += Math.min((3 * wKt[6]), (verbHits * wKt[6]));
            var qPol = motionArcPolarity(queryRec.motions);
            var cPol = motionArcPolarity(candRec.motions);
            if ((qPol === cPol)) {
              kinBps += wKt[7];
            } else if ((((qPol > 0) && (cPol < 0)) || ((qPol < 0) && (cPol > 0)))) {
              kinBps -= wKt[7];
            }
            var ellBps = twinTensionSim2Bps(queryRec, candRec);
            kinBps += cleanZero(Math.trunc(((ellBps * wKt[7])) / 10000));
            var dBond = Math.abs((cleanZero(Math.trunc(((queryRec.dcBond === undefined) ? 40 : queryRec.dcBond))) - cleanZero(Math.trunc(((candRec.dcBond === undefined) ? 40 : candRec.dcBond)))));
            var dStrain = Math.abs((cleanZero(Math.trunc(((queryRec.dcStrain === undefined) ? 50 : queryRec.dcStrain))) - cleanZero(Math.trunc(((candRec.dcStrain === undefined) ? 50 : candRec.dcStrain)))));
            var s20Penalty = Math.min(1400, ((dBond + dStrain) * wKt[8]));
            kinBps = Math.max(200, (kinBps - s20Penalty));
            var sameGenre = (qDec.genreIdx === cDec.genreIdx);
            var yrGap = Math.abs((cleanZero(Math.trunc((queryRec.year || 1900))) - cleanZero(Math.trunc((candRec.year || 1900)))));
            var skinBps = 0;
            if ((axisMode === "fresh_skin")) {
              skinBps = (sameGenre ? wKt[9] : wKt[10]);
            } else {
              skinBps = (sameGenre ? wKt[11] : wKt[12]);
              if ((yrGap <= 15)) {
                skinBps += wKt[13];
              }
            }
            return clampInt((kinBps + skinBps), 0, 10000);
          }
          function rankTwins(queryOrId, axisModeIn, limitIn, optCatalog) {
            /* @dqf:L643 [= MESH] */
            var cat = resolveCatalog(optCatalog);
            var mode = ((axisModeIn === "fresh_skin") ? "fresh_skin" : "same_vibe");
            var lim = clampInt((limitIn || 3), 1, 24);
            var query = null;
            if (((typeof (queryOrId)) === "string")) {
              for (var i = 0; i < cat.length; i++) {
                if ((cat[i].id === queryOrId)) {
                  query = cat[i];
                  break;
                }
              }
            } else if ((queryOrId && ((typeof (queryOrId)) === "object"))) {
              query = queryOrId;
            }
            if ((!query)) {
              query = cat[0];
            }
            var out = [];
            for (var c = 0; c < cat.length; c++) {
              var item = cat[c];
              if ((query.id && (item.id === query.id))) {
                continue;
              }
              var bps = scoreTwinPairBps(query, item, mode);
              var ellBps = twinTensionSim2Bps(query, item);
              var dec = decodeKt12(item.ktCode12);
              out.push({ "id": item.id, "title": item.title, "year": item.year, "genreLabel": dec.genreLabel, "ktHex": item.ktHex, "propHint": item.propHint, "topologyTag": (((((("[" + dec.circuitCode) + " | Vessel ") + dec.vesselCode) + " | ") + dec.terminalCode) + "]"), "matchBps": bps, "ellipticTensionBps": ellBps });
            }
            for (var si = 1; si < out.length; si++) {
              var curItem = out[si];
              var sj = (si - 1);
              var _wbCap_3 = 1048576, _wbCnt_3 = 0;
              while (((sj >= 0) && ((out[sj].matchBps < curItem.matchBps) || ((out[sj].matchBps === curItem.matchBps) && (out[sj].id > curItem.id))))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.kinematic_twin: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                out[(sj + 1)] = out[sj];
                sj -= 1;
              }
              out[(sj + 1)] = curItem;
            }
            return out.slice(0, lim);
          }
          function fingerprintFromPassage(txObj, optMeta) {
            /* @dqf:L685 [= MESH] */
            var tx = (txObj || {});
            var meta = (optMeta || {});
            var bp = (tx.bareProse || {});
            var cirIdx = Math.max(0, CIRCUIT_CODES.indexOf(String(((bp.circuit || meta.circuitCode) || "P2"))));
            var vesIdx = Math.max(0, VESSEL_CODES.indexOf(String(((bp.vessel || meta.vesselCode) || "D"))));
            var trmIdx = Math.max(0, TERMINAL_CODES.indexOf(String(((bp.terminal || meta.terminalCode) || "T1"))));
            var cstIdx = clampInt(((bp.castFlag !== undefined) ? bp.castFlag : (meta.castFlag || 0)), 0, 3);
            var genIdx = clampInt((meta.genreIdx || 0), 0, 7);
            var ktCode12 = encodeKt12({ "circuit": cirIdx, "vessel": vesIdx, "castFlag": cstIdx, "terminal": trmIdx, "genreIdx": genIdx });
            return { "id": String((meta.id || "live_passage")), "title": String((meta.title || "Encoded Source Passage")), "year": cleanZero(Math.trunc((meta.year || 1994))), "ktCode12": ktCode12, "ktHex": packKt1Hex(ktCode12), "topoMask": cleanZero(Math.trunc(((bp.topoMask !== undefined) ? bp.topoMask : (meta.topoMask || 2)))), "motions": ((Array.isArray(bp.motionCodes) && (bp.motionCodes.length > 0)) ? bp.motionCodes.slice(0, 5) : [3, 15, 18]), "dcBond": cleanZero(Math.trunc(((bp.dcBondCenti !== undefined) ? bp.dcBondCenti : 40))), "dcStrain": cleanZero(Math.trunc(((bp.dcStrainCenti !== undefined) ? bp.dcStrainCenti : 50))), "propHint": String(((bp.propHint || meta.propHint) || "peeled tactile anchor")), "bareText": String(((bp.text || tx.bareText) || "")), "wikiSlug": deriveWikiSlug(((meta.wikiSlug || meta.wikiUrl) || "")) };
          }
          function stepClueFwd(stateIn) {
            /* @dqf:L699 [= MESH] */
            var st = (stateIn || { "rung": 1, "clampedTicks": 0, "targetIdx": 0, "axisCode": 0 });
            var cur = clampInt(((st.rung === undefined) ? 1 : st.rung), 1, 4);
            var clamped = cleanZero(Math.trunc((st.clampedTicks || 0)));
            var nextRung = cur;
            var nextClamped = clamped;
            if (((Math.abs(clamped) <= 54794147) && (((clamped === 0) || ((clamped > 0) && (cur === 4))) || ((clamped < 0) && (cur === 1))))) {
              var chF = stepSignedFwd_riddleChamber(chamber_riddleChamber, [(cur - 1), clamped]);
              nextRung = cleanZero((chF[0] + 1));
              nextClamped = cleanZero(chF[1]);
            } else if ((clamped < 0)) {
              nextClamped = cleanZero((clamped + 1));
            } else if ((cur < 4)) {
              nextRung = (cur + 1);
            } else {
              nextClamped = cleanZero((clamped + 1));
            }
            var out = { "rung": nextRung, "clampedTicks": nextClamped, "targetIdx": cleanZero(cleanZero(Math.trunc((st.targetIdx || 0)))), "axisCode": cleanZero(cleanZero(Math.trunc((st.axisCode || 0)))) };
            if ((st.targetId !== undefined)) {
              out.targetId = String(st.targetId);
            }
            if ((st.axisMode !== undefined)) {
              out.axisMode = String(st.axisMode);
            }
            return out;
          }
          function stepClueRev(stateIn) {
            /* @dqf:L727 [= MESH] */
            var st = (stateIn || { "rung": 1, "clampedTicks": 0, "targetIdx": 0, "axisCode": 0 });
            var cur = clampInt(((st.rung === undefined) ? 1 : st.rung), 1, 4);
            var clamped = cleanZero(Math.trunc((st.clampedTicks || 0)));
            var prevRung = cur;
            var prevClamped = clamped;
            if (((Math.abs(clamped) <= 54794147) && (((clamped === 0) || ((clamped > 0) && (cur === 4))) || ((clamped < 0) && (cur === 1))))) {
              var chR = stepSignedRev_riddleChamber(chamber_riddleChamber, [(cur - 1), clamped]);
              prevRung = cleanZero((chR[0] + 1));
              prevClamped = cleanZero(chR[1]);
            } else if ((clamped > 0)) {
              prevClamped = cleanZero((clamped - 1));
            } else if ((cur > 1)) {
              prevRung = (cur - 1);
            } else {
              prevClamped = cleanZero((clamped - 1));
            }
            var out = { "rung": prevRung, "clampedTicks": prevClamped, "targetIdx": cleanZero(cleanZero(Math.trunc((st.targetIdx || 0)))), "axisCode": cleanZero(cleanZero(Math.trunc((st.axisCode || 0)))) };
            if ((st.targetId !== undefined)) {
              out.targetId = String(st.targetId);
            }
            if ((st.axisMode !== undefined)) {
              out.axisMode = String(st.axisMode);
            }
            return out;
          }
          function buildClueCard(entryIn, rungIn, optBareProse, optCatalog) {
            /* @dqf:L755 [= MESH] */
            var cat = resolveCatalog(optCatalog);
            var ent = (entryIn || cat[0]);
            var rung = clampInt((rungIn || 1), 1, 4);
            var code12 = (((((typeof (ent.ktCode12)) === "number") && (ent.ktCode12 >= KT1_BASE)) && (ent.ktCode12 < KT1_LIMIT)) ? cleanZero(Math.trunc(ent.ktCode12)) : encodeKtFromRow(ent));
            var dec = decodeKt12(code12);
            var yr = cleanZero(Math.trunc((ent.year || 1900)));
            var decade = (cleanZero(Math.trunc((yr) / 10)) * 10);
            var slug = deriveWikiSlug(((ent.wikiSlug !== undefined) ? ent.wikiSlug : ((ent.id && (ent.id.indexOf("live_") === 0)) ? "" : ent.title)));
            var allowReveal = (rung >= 4);
            var attrib = (allowReveal ? { "revealed": 1, "articleTitle": (slug ? String((ent.title || slug.split("_").join(" "))) : "Wikipedia Reference"), "articleUrl": (slug ? (WIKIPEDIA_BASE_URL + slug) : "https://en.wikipedia.org/wiki/Main_Page"), "hasExactSlug": (slug ? 1 : 0), "creditText": "Source plot summary adapted from Wikipedia contributors", "licenseLabel": CC_BY_SA_LICENSE_LABEL, "licenseUrl": CC_BY_SA_LICENSE_URL } : { "revealed": 0, "articleTitle": "", "articleUrl": "", "hasExactSlug": 0, "creditText": "Wikipedia attribution locked until Rung 4 reveal (spoiler-guarded)", "licenseLabel": CC_BY_SA_LICENSE_LABEL, "licenseUrl": CC_BY_SA_LICENSE_URL });
            return { "rung": rung, "ktHex": packKt1Hex(code12), "topologyBadge": (((((("[" + dec.circuitCode) + " | Vessel ") + dec.vesselCode) + " | ") + dec.terminalCode) + "]"), "clue1BareProse": String(((optBareProse || ent.bareText) || ((dec.vesselLabel + " \u2022 ") + dec.castLabel))), "clue2EraGenre": ((rung >= 2) ? (((((yr + " ") + dec.genreLabel) + " (") + decade) + "s)") : "Locked (Step to Rung 2)"), "clue3CastAndProp": ((rung >= 3) ? ((dec.castLabel + " \u2022 @*7 Prop: ") + String((ent.propHint || "shared anchor prop"))) : "Locked (Step to Rung 3)"), "revealedTitle": (allowReveal ? (((ent.title + " (") + yr) + ")") : "Hidden Until Rung 4"), "sourceAttribution": attrib, "sameVibeTwins": (allowReveal ? rankTwins(ent, "same_vibe", 3, cat) : []), "freshSkinTwins": (allowReveal ? rankTwins(ent, "fresh_skin", 3, cat) : []) };
          }
          function formatRiddleShareText(cardIn, modeIn) {
            /* @dqf:L770 [= MESH] */
            var card = (cardIn || {});
            var rung = clampInt((card.rung || 1), 1, 4);
            var mode = String((modeIn || "full"));
            if ((mode === "clue1")) {
              return (("Story Riddle \u2014 Clue 1 (Plot Mechanics):\n" + String((card.clue1BareProse || ""))) + "\n\nCan you guess the movie or story?");
            }
            if ((mode === "clue2")) {
              if ((rung < 2)) {
                return "";
              }
              return ("Story Riddle \u2014 Clue 2 (Era & Genre):\n" + String((card.clue2EraGenre || "")));
            }
            if ((mode === "clue3")) {
              if ((rung < 3)) {
                return "";
              }
              return ("Story Riddle \u2014 Clue 3 (Cast & Key Prop):\n" + String((card.clue3CastAndProp || "")));
            }
            var unlockedCnt = Math.min(3, rung);
            var blocks = [];
            blocks.push(((rung >= 4) ? (("Story Riddle + Answer (" + String((card.ktHex || "KT1"))) + "):") : (("Guess the Movie / Story (" + unlockedCnt) + " of 3 Clues):")));
            blocks.push(("Clue 1 (Plot Mechanics): " + String((card.clue1BareProse || ""))));
            if ((rung >= 2)) {
              blocks.push(("Clue 2 (Era & Genre): " + String((card.clue2EraGenre || ""))));
            }
            if ((rung >= 3)) {
              blocks.push(("Clue 3 (Cast & Key Prop): " + String((card.clue3CastAndProp || ""))));
            }
            if ((rung >= 4)) {
              blocks.push(("Answer: " + String((card.revealedTitle || ""))));
              var att = card.sourceAttribution;
              if (((att && (att.revealed === 1)) && att.articleUrl)) {
                blocks.push((((("Source: " + att.articleUrl) + " (Wikipedia contributors, ") + att.licenseLabel) + ")"));
              }
            } else {
              blocks.push(((rung < 3) ? (("Reply with your guess \u2014 or ask for Clue " + (rung + 1)) + "!") : "Final clue unlocked \u2014 reply with your guess!"));
            }
            return blocks.join("\n\n");
          }
          function decodeKt12OrHex(codeOrHex) {
            /* @dqf:L812 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              var h = healKt1Hex(codeOrHex);
              if ((!h.ok)) {
                throw new RangeError(("Invalid KT1 patch hex: " + codeOrHex));
              }
              return h.decoded;
            }
            return decodeKt12(codeOrHex);
          }
          function verifyCompiledBrick() {
            var dChamber_riddleChamber = chamber_riddleChamber.stepBusFwd([54794158, 54794158]);
            var bChamber_riddleChamber = chamber_riddleChamber.stepBusRev(dChamber_riddleChamber);
            if (!DQF.deepEq(bChamber_riddleChamber, [54794158, 54794158])) return false;
            var threwFuse_riddleChamber = false;
            try { chamber_riddleChamber.stepBusFwd([4294967295, 54794158]); } catch (ef) { threwFuse_riddleChamber = ef instanceof RangeError; }
            if (!threwFuse_riddleChamber || chamber_riddleChamber.inspectBus().tripped !== 1) return false;
            for (var c = KT1_BASE; c < KT1_LIMIT; c++) {
              var dec = decodeKt12(c);
              if (!((!((dec.code !== c) || (encodeKt12(dec) !== c))))) return false;
            }
            var refCode = SEED_CATALOG[0].ktCode12;
            var refHex = packKt1Hex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("KT1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = healKt1Hex(badHex);
              if (!((!((((!healed.ok) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var s1 = { "rung": 1, "clampedTicks": 0, "targetIdx": 0, "axisCode": 1 };
            var cur = s1;
            for (var f = 0; f < 6; f++) {
              cur = stepClueFwd(cur);
            }
            if (!((!((cur.rung !== 4) || (cur.clampedTicks !== 3))))) return false;
            for (var b = 0; b < 6; b++) {
              cur = stepClueRev(cur);
            }
            if (!((!(JSON.stringify(cur) !== JSON.stringify(s1))))) return false;
            for (var bNeg = 0; bNeg < 3; bNeg++) {
              cur = stepClueRev(cur);
            }
            if (!(((cur.rung === 1) && (cur.clampedTicks === (-3))))) return false;
            for (var fNeg = 0; fNeg < 3; fNeg++) {
              cur = stepClueFwd(cur);
            }
            if (!((!(JSON.stringify(cur) !== JSON.stringify(s1))))) return false;
            var card1 = buildClueCard(SEED_CATALOG[0], 1, "Bare prose sample.");
            if (!((!((formatRiddleShareText(card1, "clue2") !== "") || (formatRiddleShareText(card1, "clue3") !== ""))))) return false;
            if (!((!(formatRiddleShareText(card1, "clue1").indexOf("Bare prose sample.") < 0)))) return false;
            var card3 = buildClueCard(SEED_CATALOG[0], 3, "Bare prose sample.");
            if (!((!(card3.revealedTitle.indexOf("Three Men") >= 0)))) return false;
            if (!((!(((!card3.sourceAttribution) || (card3.sourceAttribution.revealed !== 0)) || (card3.sourceAttribution.articleUrl !== ""))))) return false;
            var share3 = formatRiddleShareText(card3, "full");
            if (!((!((share3.indexOf("Three Men") >= 0) || (share3.indexOf("Clue 3") < 0))))) return false;
            var card4 = buildClueCard(SEED_CATALOG[0], 4, "Bare prose sample.");
            if (!((!(card4.revealedTitle.indexOf("Three Men") < 0)))) return false;
            if (!((!((((!card4.sourceAttribution) || (card4.sourceAttribution.revealed !== 1)) || (card4.sourceAttribution.articleUrl.indexOf("Three_Men_in_a_Boat") < 0)) || (card4.sourceAttribution.licenseUrl.indexOf("by-sa/4.0") < 0))))) return false;
            var share4 = formatRiddleShareText(card4, "full");
            if (!((!((share4.indexOf("Answer: Three Men in a Boat (1889)") < 0) || (share4.indexOf("Wikipedia contributors, CC BY-SA 4.0") < 0))))) return false;
            var freshTwins = rankTwins("three_men_boat_1889", "fresh_skin", 3);
            if (!((!((!freshTwins.length) || (freshTwins[0].id !== "war_worlds_1898"))))) return false;
            var vibeTwins = rankTwins("eighty_days_1872", "same_vibe", 3);
            if (!(Boolean((vibeTwins.length && (vibeTwins[0].id === "don_quixote_1605"))))) return false;
            if (!(((vibeTwins[0].ellipticTensionBps > 9800) && (vibeTwins[0].ellipticTensionBps <= 10000)))) return false;
            if (!((((ellipticSim2Bps(99, 70, 239, 169) === 9999) && (ellipticSim2Bps(17, 12, 34, 24) === 10000)) && (ellipticSim2Bps(17, 12, (-24), 17) === 0)))) return false;
            if (!((ellipticSim2Bps(54794158, 38745320, 54794158, 38745320) === 10000))) return false;
            var blockedSim = false;
            try {
              ellipticSim2Bps(94906266, 1, 1, 1);
            } catch (eSim) {
              blockedSim = (eSim instanceof RangeError);
            }
            if (!(blockedSim)) return false;
            var recDup = { "ktCode12": 46234, "topoMask": 34, "motions": [3, 3, 3], "dcBond": 50, "dcStrain": 50 };
            var recOne = { "ktCode12": 46234, "topoMask": 34, "motions": [3], "dcBond": 50, "dcStrain": 50 };
            if (!((scoreTwinPairBps(recDup, recOne, "same_vibe") === scoreTwinPairBps(recOne, recDup, "same_vibe")))) return false;
            var arcTragic = { "ktCode12": 46234, "topoMask": 34, "motions": [1, 17, 16], "dcBond": 40, "dcStrain": 70 };
            var arcTragic2 = { "ktCode12": 46234, "topoMask": 34, "motions": [2, 17, 16], "dcBond": 40, "dcStrain": 70 };
            var arcRedeem = { "ktCode12": 46234, "topoMask": 34, "motions": [16, 17, 1], "dcBond": 40, "dcStrain": 70 };
            if (!((scoreTwinPairBps(arcTragic, arcTragic2, "same_vibe") > scoreTwinPairBps(arcTragic, arcRedeem, "same_vibe")))) return false;
            var badKtRange = false;
            try {
              encodeKt12(49152);
            } catch (ek1) {
              badKtRange = (ek1 instanceof RangeError);
            }
            if (!(badKtRange)) return false;
            var badKtKey = false;
            try {
              encodeKt12({ "foreignField": 1 });
            } catch (ek2) {
              badKtKey = (ek2 instanceof TypeError);
            }
            if (!(badKtKey)) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_riddleChamber,
            stepBusRev: pubStepBusRev_riddleChamber,
            stepBlockFwd: pubStepBlockFwd_riddleChamber,
            stepBlockRev: pubStepBlockRev_riddleChamber,
            inspectBus: pubInspectBus_riddleChamber,
            KT1_BASE: KT1_BASE,
            KT1_SPAN: KT1_SPAN,
            VESSEL_LABELS: VESSEL_LABELS,
            CAST_LABELS: CAST_LABELS,
            GENRE_LABELS: GENRE_LABELS,
            WIKIPEDIA_BASE_URL: WIKIPEDIA_BASE_URL,
            CC_BY_SA_LICENSE_LABEL: CC_BY_SA_LICENSE_LABEL,
            CC_BY_SA_LICENSE_URL: CC_BY_SA_LICENSE_URL,
            SEED_CATALOG: SEED_CATALOG,
            deriveWikiSlug: deriveWikiSlug,
            encodeKt12: encodeKt12,
            decodeKt12: decodeKt12,
            packKt1Hex: packKt1Hex,
            healKt1Hex: healKt1Hex,
            parseCatalogRows: parseCatalogRows,
            ellipticSim2Bps: ellipticSim2Bps,
            twinTensionSim2Bps: twinTensionSim2Bps,
            scoreTwinPairBps: scoreTwinPairBps,
            rankTwins: rankTwins,
            fingerprintFromPassage: fingerprintFromPassage,
            buildClueCard: buildClueCard,
            formatRiddleShareText: formatRiddleShareText,
            packPatchHex: packKt1Hex,
            unpackAndHealPatchHex: healKt1Hex
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeKt12,
            decode: decodeKt12OrHex,
            stepFwd: stepClueFwd,
            stepRev: stepClueRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_kinematic_twin);
    })();

    return DQF;
  }

  install_kinematic_twin._dqfInstallId = "install_kinematic_twin";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_kinematic_twin);
  }
  if (root && root.DQF) {
    root.DQF.install_kinematic_twin = install_kinematic_twin;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_kinematic_twin: install_kinematic_twin };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
