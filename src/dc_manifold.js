/* @dqf-generated-from src/dqf/dc_manifold.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/dc_manifold.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/dc_manifold.cart.dqf
 * Bricks (2): dqf.dc_manifold_orbit, dqf.dc_manifold
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_dc_manifold(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0065990:C564:188:46680";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorShr1 = _v3.floorShr1;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var euclidModV3 = _v3.euclidModV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;
    var assertOrbitalPort = DQF.assertOrbitalPort;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.dc_manifold_orbit",
        kind: "stepper",
        requires: [],
        pins: { in: "dc_manifold_frame", out: "dc_manifold_frame" },
        doc: {
          summary: "Reversible Two-AI DC-Bias Manifold stepper combining [S71] pre-affine Galois F_65537 order-locked 15-Op rotor, [S72] Line-4 u^8=(577,-408) 10-bit infinite-horizon S20 gauge fold, 3-turn phase-lock, Tick-3 (135 deg) commit interlock, and [S77] 2-tick #@(0,0) deadbeat brake.",
          in: "DC_MANIFOLD_FRAME { frameTag: 'DC_MANIFOLD_FRAME', turnIdx, roleSlot, hop, phaseLock3, dcA, dcB, rotorA, rotorB, prevTag16, gateMask, foldEnabled, nextAmp, nextOp, nextSubRole, commitAnchor, nextTag16, addGateMask }",
          out: "{ state: DC_MANIFOLD_FRAME, receipt: DC_MANIFOLD_RECEIPT } where stepRev(stepFwd(x)) === x to 0 LSB across infinite-horizon Two-AI turns with compact delta receipts (0 state snapshots)",
          rosettaRef: ["KERNEL", "L01", "L04", "L12_EXT_4BAND", "S20", "S38", "S71", "S72", "S77", "S89"],
          guards: ["Fold conjugate-rail S20 growth via [S72] u^8 = (577, -408) (q = -FLOOR_DIV(nb + 204, 408) in [-5..5]) so alternating +-20 Two-AI turns stay inside [-310..310] x [-204..203] indefinitely and unwind to 0 LSB (CLASS-10/21).", "Advance the [S71] F_65537 rotor via pre-affine ((r_A + 1, -(r_B + 1)) * g_t) % 65537 with conjugate verb generators ((-4,3),(7,5),(6,-4),(10,-7)) so all 15 opcodes are active at #@(0,0) with 0/105 2-op swap collisions and O(1) StepRev.", "Enforce Tick-3 (135 deg) unanchored hop ceiling (hop <= 3 without commitAnchor == 1) and strict ASSERT_PORT RangeError/TypeError boundaries (CLASS-39)."]
        },
        datum: function () { return {"frameTag": "DC_MANIFOLD_FRAME", "turnIdx": 0, "roleSlot": 0, "hop": 0, "phaseLock3": 0, "dcA": 0, "dcB": 0, "rotorA": 0, "rotorB": 0, "prevTag16": 0, "gateMask": 0, "foldEnabled": 1, "nextAmp": 12, "nextOp": 11, "nextSubRole": 0, "commitAnchor": 0, "nextTag16": 43981, "addGateMask": 3}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.s72_folded_chamber` (alias: `s72Chamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_S72CHAMBER_R = 54794158;
          var CHAMBER_S72CHAMBER_MAX = 109588316;
          var CHAMBER_S72CHAMBER_FUSE = 4294967295;
          function orbFwd_s72Chamber_0_s72(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wa = bus[inOff + 0];
            var Wb = bus[inOff + 1];
            var Wamp = bus[inOff + 2];
            var WfoldEn = bus[inOff + 3];
            if (Wa === 4294967295 || Wa > 109588316 || Wb === 4294967295 || Wb > 109588316 || Wamp === 4294967295 || Wamp > 109588316 || WfoldEn === 4294967295 || WfoldEn > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              return false;
            }
            var Wna = (((((Wb * 4) - (Wa * 2)) + (Wamp * 2)) + Wamp) - (R * 4));
            var Wnb = (((((Wa - Wb) - Wamp) * 2) + (R * 2)) + R);
            var Wnb204 = (Wnb + 204);
            var Wmul = ((R + cleanZero(((R + 2570) - R) * (Wnb204 - R))) + 1285);
            var Wflr = (R + floorDivPow2V3((R + floorDivPow2V3(Wmul - R, 1024)) - R, 1024));
            var WnegFlr = ((R * 2) - Wflr);
            var Wq = (R + cleanZero((WfoldEn - R) * (WnegFlr - R)));
            var Wq577 = (R + cleanZero(((R + 577) - R) * (Wq - R)));
            var Wq408 = (R + cleanZero(((R + 408) - R) * (Wq - R)));
            var Wa1 = ((Wna - Wq577) + R);
            var Wb1 = ((Wnb + Wq408) - R);
            if (!((((((WfoldEn >= R) && (WfoldEn <= (R + 1))) && (((WfoldEn === R) && ((Wamp >= (R - 8388607)) && (Wamp <= (R + 8388607)))) || (((WfoldEn === (R + 1)) && ((Wamp >= (R - 20)) && (Wamp <= (R + 20)))) && ((Wnb204 >= (R - 2040)) && (Wnb204 <= (R + 2447)))))) && ((Wa1 >= 0) && (Wa1 <= 109588316))) && ((Wb1 >= 0) && (Wb1 <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              return false;
            }
            var Wna = (((((Wb * 4) - (Wa * 2)) + (Wamp * 2)) + Wamp) - (R * 4));
            var Wnb = (((((Wa - Wb) - Wamp) * 2) + (R * 2)) + R);
            var Wnb204 = (Wnb + 204);
            var Wmul = ((R + cleanZero(((R + 2570) - R) * (Wnb204 - R))) + 1285);
            var Wflr = (R + floorDivPow2V3((R + floorDivPow2V3(Wmul - R, 1024)) - R, 1024));
            var WnegFlr = ((R * 2) - Wflr);
            var Wq = (R + cleanZero((WfoldEn - R) * (WnegFlr - R)));
            var Wq577 = (R + cleanZero(((R + 577) - R) * (Wq - R)));
            var Wq408 = (R + cleanZero(((R + 408) - R) * (Wq - R)));
            var _o0 = ((Wna - Wq577) + R);
            var _o1 = ((Wnb + Wq408) - R);
            var _o2 = Wamp;
            var _o3 = Wq;
            var _o4 = WfoldEn;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX || _o3 < 0 || _o3 > RAIL_MAX || _o4 < 0 || _o4 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            bus[outOff + 3] = _o3;
            bus[outOff + 4] = _o4;
            return true;
          }
          function orbRev_s72Chamber_0_s72(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WaOut = bus[outOff + 0];
            var WbOut = bus[outOff + 1];
            var WampOut = bus[outOff + 2];
            var WqOut = bus[outOff + 3];
            var WfoldEnOut = bus[outOff + 4];
            if (WaOut === 4294967295 || WaOut > 109588316 || WbOut === 4294967295 || WbOut > 109588316 || WampOut === 4294967295 || WampOut > 109588316 || WqOut === 4294967295 || WqOut > 109588316 || WfoldEnOut === 4294967295 || WfoldEnOut > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              return false;
            }
            var Wq577R = (R + cleanZero(((R + 577) - R) * (WqOut - R)));
            var Wq408R = (R + cleanZero(((R + 408) - R) * (WqOut - R)));
            var WnaR = ((WaOut + Wq577R) - R);
            var WnbR = ((WbOut - Wq408R) + R);
            var Ws2A = (((WnaR + (WnbR * 2)) + WampOut) - (R * 2));
            var Ws2B = (((WnaR + WnbR) - WampOut) + R);
            if (!((((((((((WfoldEnOut >= R) && (WfoldEnOut <= (R + 1))) && ((((WfoldEnOut === R) && (WqOut === R)) && ((WampOut >= (R - 8388607)) && (WampOut <= (R + 8388607)))) || ((((WfoldEnOut === (R + 1)) && ((WampOut >= (R - 20)) && (WampOut <= (R + 20)))) && ((WqOut >= (R - 5)) && (WqOut <= (R + 5)))) && ((WbOut >= (R - 204)) && (WbOut <= (R + 203)))))) && (Ws2A >= 0)) && (Ws2B >= 0)) && (((Ws2A & 1) ^ ((R * 2) & 1)) === 0)) && (((Ws2B & 1) ^ ((R * 2) & 1)) === 0)) && ((floorShr1(Ws2A) >= 0) && (floorShr1(Ws2A) <= 109588316))) && ((floorShr1(Ws2B) >= 0) && (floorShr1(Ws2B) <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              return false;
            }
            var Wq577R = (R + cleanZero(((R + 577) - R) * (WqOut - R)));
            var Wq408R = (R + cleanZero(((R + 408) - R) * (WqOut - R)));
            var WnaR = ((WaOut + Wq577R) - R);
            var WnbR = ((WbOut - Wq408R) + R);
            var Ws2A = (((WnaR + (WnbR * 2)) + WampOut) - (R * 2));
            var Ws2B = (((WnaR + WnbR) - WampOut) + R);
            var _i0 = floorShr1(Ws2A);
            var _i1 = floorShr1(Ws2B);
            var _i2 = WampOut;
            var _i3 = WfoldEnOut;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX || _i3 < 0 || _i3 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            bus[inOff + 3] = _i3;
            return true;
          }
          function latchTailFuseFwd_s72Chamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 5; k++) bus[4 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_s72Chamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 4; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_s72Chamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 4) {
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBusFwd: expected 4-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 4; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.dc_manifold_orbit.s72Chamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_s72Chamber(ch, 1);
                throw new RangeError("dqf.dc_manifold_orbit.s72Chamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_s72Chamber_0_s72(bus, 0, 4)) {
              latchTailFuseFwd_s72Chamber(ch, 1);
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s72 (OP_FWD).");
            }
            return [bus[4], bus[5], bus[6], bus[7], bus[8]];
          }
      
          function stepBusRev_s72Chamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 5) {
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBusRev: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.dc_manifold_orbit.s72Chamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_s72Chamber(ch, 0);
                throw new RangeError("dqf.dc_manifold_orbit.s72Chamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[4 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_s72Chamber_0_s72(bus, 4, 0)) {
              latchHeadFuseRev_s72Chamber(ch, 0);
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s72 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3]];
          }
      
          function stepSignedFwd_s72Chamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 4) {
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepSignedFwd: expected 4-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 4; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.dc_manifold_orbit.s72Chamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_s72Chamber(ch, 1);
                throw new RangeError("dqf.dc_manifold_orbit.s72Chamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_s72Chamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 5; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_s72Chamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 5) {
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepSignedRev: expected 5-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.dc_manifold_orbit.s72Chamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_s72Chamber(ch, 0);
                throw new RangeError("dqf.dc_manifold_orbit.s72Chamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_s72Chamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 4; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_s72Chamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.dc_manifold_orbit.s72Chamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 4 || outBuf.length < nf * 5) {
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 4 !== 5 && nf > 1) {
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockFwd: in-place aliasing requires matching in/out arity (4 !== 5).");
            }
            var totIn = nf * 4;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_s72Chamber(ch, 1);
                throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 4;
              for (var i = 0; i < 4; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_s72Chamber_0_s72(bus, 0, 4)) {
                latchTailFuseFwd_s72Chamber(ch, 1);
                throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s72 (frame " + f + ").");
              }
              var bOut = f * 5;
              for (var j = 0; j < 5; j++) outBuf[bOut + j] = cleanZero(bus[4 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_s72Chamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.dc_manifold_orbit.s72Chamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 5 || inBuf.length < nf * 4) {
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 4 !== 5 && nf > 1) {
              throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockRev: in-place aliasing requires matching in/out arity (5 !== 4).");
            }
            var totOut = nf * 5;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_s72Chamber(ch, 0);
                throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 5;
              for (var i = 0; i < 5; i++) bus[4 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_s72Chamber_0_s72(bus, 4, 0)) {
                latchHeadFuseRev_s72Chamber(ch, 0);
                throw new RangeError("dqf.dc_manifold_orbit.s72Chamber.stepBlockRev: [!] BREAKER fuse tripped at stage s72 (frame " + f + ").");
              }
              var bIn = f * 4;
              for (var j = 0; j < 4; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_s72Chamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.s72_folded_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2], bus[3]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158))] },
            { stage: "s72", raw: [bus[4], bus[5], bus[6], bus[7], bus[8]], delta: [(bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158)), (bus[6] === 4294967295 ? "BREAKER" : cleanZero(bus[6] - 54794158)), (bus[7] === 4294967295 ? "BREAKER" : cleanZero(bus[7] - 54794158)), (bus[8] === 4294967295 ? "BREAKER" : cleanZero(bus[8] - 54794158))] }
              ]
            };
          }
      
          function createChamber_s72Chamber() {
            var bus = new Uint32Array(9);
            for (var bi = 0; bi < 9; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_s72Chamber,
              stepBusRev: pubStepBusRev_s72Chamber,
              stepSignedFwd: pubStepSignedFwd_s72Chamber,
              stepSignedRev: pubStepSignedRev_s72Chamber,
              stepBlockFwd: pubStepBlockFwd_s72Chamber,
              stepBlockRev: pubStepBlockRev_s72Chamber,
              inspectBus: pubInspectBus_s72Chamber
            };
          }
          function pubStepBusFwd_s72Chamber(uIn) { return stepBusFwd_s72Chamber(chamber_s72Chamber, uIn); }
          function pubStepBusRev_s72Chamber(uOut) { return stepBusRev_s72Chamber(chamber_s72Chamber, uOut); }
          function pubStepSignedFwd_s72Chamber(sIn) { return stepSignedFwd_s72Chamber(chamber_s72Chamber, sIn); }
          function pubStepSignedRev_s72Chamber(sOut) { return stepSignedRev_s72Chamber(chamber_s72Chamber, sOut); }
          function pubStepBlockFwd_s72Chamber(inB, outB, nf) { return stepBlockFwd_s72Chamber(chamber_s72Chamber, inB, outB, nf); }
          function pubStepBlockRev_s72Chamber(outB, inB, nf) { return stepBlockRev_s72Chamber(chamber_s72Chamber, outB, inB, nf); }
          function pubInspectBus_s72Chamber() { return inspectBus_s72Chamber(chamber_s72Chamber); }
          var chamber_s72Chamber = createChamber_s72Chamber();
          var ROSETTA_CEIL_SQ53 = 94906265;
          var ROSETTA_CEIL_B_NORM53 = 67108863;
          var ROSETTA_CEIL_MUL53 = 54794158;
          var ROSETTA_L12_BAND0_BPS = 2426;
          var ROSETTA_L12_BAND1_BPS = 3431;
          var ROSETTA_L12_BAND2_BPS = 4142;
          function classifyPreloadBand4(loadBps) {
            if (loadBps < 2426) return 0;
            if (loadBps < 3431) return 1;
            if (loadBps < 4142) return 2;
            return 3;
          }
          /* Rosetta clause bound: S71.PreAffineGalois_0xDB */
          /* Rosetta clause bound: S72.ConjugateGaugeFold_577 */
          /* Rosetta clause bound: S77.BackwardsS20_Mod4Brake */
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var F4_MOD = 65537;
          var U8_A = 577;
          var U8_B_ABS = 408;
          var MAX_GATE_MASK30 = 1073741823;
          var MAX_UNFOLDED_DC = 54794158;
          var S71_GEN_A = [1, 2, 3, 17, 4, 6, 9, 15, 8, 12, -4, 7, 6, 3, 10, -7];
          var S71_GEN_B = [0, -1, 2, 12, 3, 4, 8, 8, 6, 8, 3, 5, -4, -2, -7, 5];
          var SCHEMA_MANIFOLD_FRAME = {"turnIdx": {"kind": "int", "min": 0, "max": 1048576, "required": true}, "roleSlot": {"kind": "int", "min": 0, "max": 1, "required": true}, "hop": {"kind": "int", "min": 0, "max": 3, "required": true}, "phaseLock3": {"kind": "int", "min": 0, "max": 3, "required": true}, "dcA": {"kind": "int", "min": -54794158, "max": 54794158, "required": true}, "dcB": {"kind": "int", "min": -54794158, "max": 54794158, "required": true}, "rotorA": {"kind": "int", "min": 0, "max": 65536, "required": true}, "rotorB": {"kind": "int", "min": 0, "max": 65536, "required": true}, "prevTag16": {"kind": "int", "min": 0, "max": 65535, "required": true}, "gateMask": {"kind": "int", "min": 0, "max": 1073741823, "required": true}, "foldEnabled": {"kind": "int", "min": 0, "max": 1, "required": true}, "nextAmp": {"kind": "int", "min": -20, "max": 20, "required": true}, "nextOp": {"kind": "int", "min": 0, "max": 15, "required": true}, "nextSubRole": {"kind": "int", "min": 0, "max": 15, "required": true}, "commitAnchor": {"kind": "int", "min": 0, "max": 1, "required": true}, "nextTag16": {"kind": "int", "min": 0, "max": 65535, "required": true}, "addGateMask": {"kind": "int", "min": 0, "max": 1073741823, "required": true}};
          var SCHEMA_MANIFOLD_RECEIPT = {"prevRole": {"kind": "int", "min": 0, "max": 1, "required": true}, "dHop": {"kind": "int", "min": -3, "max": 3, "required": true}, "dPhaseLock": {"kind": "int", "min": -3, "max": 3, "required": true}, "dTag16": {"kind": "int", "min": -65535, "max": 65535, "required": true}, "addedBits": {"kind": "int", "min": 0, "max": 1073741823, "required": true}, "usedAmp": {"kind": "int", "min": -20, "max": 20, "required": true}, "foldQ": {"kind": "int", "min": -5, "max": 5, "required": true}, "usedOp": {"kind": "int", "min": 0, "max": 15, "required": true}, "usedSubRole": {"kind": "int", "min": 0, "max": 15, "required": true}, "usedCommit": {"kind": "int", "min": 0, "max": 1, "required": true}};
          var SCHEMA_MANIFOLD_BUNDLE = {"state": {"kind": "frame", "required": true}, "receipt": {"kind": "frame", "required": true}};
          function modInverseF4(valIn) {
            /* @dqf:L111 [= MESH] */
            var base = euclidModV3(valIn, F4_MOD);
            if ((base === 0)) {
              throw new RangeError("dqf.dc_manifold_orbit.modInverseF4: zero has no inverse mod 65537.");
            }
            var exp = 65535;
            var res = 1;
            var cur = base;
            var _wbCap_1 = 20, _wbCnt_1 = 0;
            while ((exp > 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.dc_manifold_orbit: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              if (((exp & 1) !== 0)) {
                res = ((res * cur) % F4_MOD);
              }
              cur = ((cur * cur) % F4_MOD);
              exp = (((exp) >>> 0) >>> (1));
            }
            return cleanZero(res);
          }
          function stepS71PairFwd(rAIn, rBIn, g0In, g1In) {
            /* @dqf:L132 [+ TORQUE] */
            var rA = assertSafeNonNegZeroInt(rAIn, "S71.rA");
            var rB = assertSafeNonNegZeroInt(rBIn, "S71.rB");
            if (((((rA < 0) || (rA >= F4_MOD)) || (rB < 0)) || (rB >= F4_MOD))) {
              throw new RangeError("dqf.dc_manifold_orbit.stepS71PairFwd: rotor outside [0..65536].");
            }
            var g0 = assertSafeNonNegZeroInt(g0In, "S71.g0");
            var g1 = assertSafeNonNegZeroInt(g1In, "S71.g1");
            var pA = ((rA + 1) % F4_MOD);
            var pB = ((F4_MOD - ((rB + 1) % F4_MOD)) % F4_MOD);
            var nA = euclidModV3(((pA * g0) + ((2 * pB) * g1)), F4_MOD);
            var nB = euclidModV3(((pA * g1) + (pB * g0)), F4_MOD);
            return [cleanZero(nA), cleanZero(nB)];
          }
          function stepS71PairRev(nAIn, nBIn, g0In, g1In, optInvNorm) {
            /* @dqf:L149 [+ TORQUE] */
            var nA = assertSafeNonNegZeroInt(nAIn, "S71Rev.nA");
            var nB = assertSafeNonNegZeroInt(nBIn, "S71Rev.nB");
            if (((((nA < 0) || (nA >= F4_MOD)) || (nB < 0)) || (nB >= F4_MOD))) {
              throw new RangeError("dqf.dc_manifold_orbit.stepS71PairRev: rotor outside [0..65536].");
            }
            var g0 = assertSafeNonNegZeroInt(g0In, "S71Rev.g0");
            var g1 = assertSafeNonNegZeroInt(g1In, "S71Rev.g1");
            var invN = ((optInvNorm !== undefined) ? assertSafeNonNegZeroInt(optInvNorm, "S71Rev.invNorm") : modInverseF4(((g0 * g0) - ((2 * g1) * g1))));
            var cA = euclidModV3(((nA * g0) - ((2 * nB) * g1)), F4_MOD);
            var cB = euclidModV3((((-nA) * g1) + (nB * g0)), F4_MOD);
            var uA = ((cA * invN) % F4_MOD);
            var uB = ((cB * invN) % F4_MOD);
            var rA = (((uA + F4_MOD) - 1) % F4_MOD);
            var rB = ((((2 * F4_MOD) - uB) - 1) % F4_MOD);
            return [cleanZero(rA), cleanZero(rB)];
          }
          function stepS71OpFwd(rAIn, rBIn, opIn, subRoleIn) {
            /* @dqf:L171 [+ TORQUE] */
            var op = assertSafeNonNegZeroInt(opIn, "S71.op");
            var sub = assertSafeNonNegZeroInt(subRoleIn, "S71.subRole");
            if (((((op < 0) || (op > 15)) || (sub < 0)) || (sub > 15))) {
              throw new RangeError("dqf.dc_manifold_orbit.stepS71OpFwd: op/subRole outside [0..15].");
            }
            var r1 = stepS71PairFwd(rAIn, rBIn, S71_GEN_A[op], S71_GEN_B[op]);
            if ((sub > 0)) {
              return stepS71PairFwd(r1[0], r1[1], (sub + 2), 1);
            }
            return r1;
          }
          function stepS71OpRev(nAIn, nBIn, opIn, subRoleIn) {
            /* @dqf:L186 [+ TORQUE] */
            var op = assertSafeNonNegZeroInt(opIn, "S71Rev.op");
            var sub = assertSafeNonNegZeroInt(subRoleIn, "S71Rev.subRole");
            if (((((op < 0) || (op > 15)) || (sub < 0)) || (sub > 15))) {
              throw new RangeError("dqf.dc_manifold_orbit.stepS71OpRev: op/subRole outside [0..15].");
            }
            var curA = nAIn;
            var curB = nBIn;
            if ((sub > 0)) {
              var sg0 = (sub + 2);
              var preSub = stepS71PairRev(curA, curB, sg0, 1, modInverseF4(((sg0 * sg0) - 2)));
              curA = preSub[0];
              curB = preSub[1];
            }
            var g0 = S71_GEN_A[op];
            var g1 = S71_GEN_B[op];
            return stepS71PairRev(curA, curB, g0, g1, modInverseF4(((g0 * g0) - ((2 * g1) * g1))));
          }
          function computeDeadbeatBrake2(dcAIn, dcBIn) {
            /* @dqf:L208 [$ becklin] */
            var a = assertSafeNonNegZeroInt(dcAIn, "S77.dcA");
            var b = assertSafeNonNegZeroInt(dcBIn, "S77.dcB");
            if (((Math.abs(a) > MAX_UNFOLDED_DC) || (Math.abs(b) > MAX_UNFOLDED_DC))) {
              throw new RangeError("dqf.dc_manifold_orbit.computeDeadbeatBrake2: register outside 27-bit rail.");
            }
            var u1 = cleanZero(((-2) * b));
            var u2 = cleanZero(((-4) * (a + b)));
            return [u1, u2];
          }
          function stepEigenLoopPair(kScaleIn, polaritySignIn) {
            /* @dqf:L221 [% LEVER] */
            var k = assertSafeNonNegZeroInt(kScaleIn, "S77.kScale");
            var sgn = assertSafeNonNegZeroInt(polaritySignIn, "S77.polaritySign");
            if ((((k < 1) || (k > 2)) || ((sgn !== (-1)) && (sgn !== 1)))) {
              throw new RangeError("dqf.dc_manifold_orbit.stepEigenLoopPair: expects k in [1..2] and sgn in {-1, +1}.");
            }
            var dc0 = [cleanZero(((sgn * 5) * k)), cleanZero((((-sgn) * 4) * k))];
            var amp = cleanZero(((sgn * 7) * k));
            var nxt = stepSignedFwd_s72Chamber(chamber_s72Chamber, [dc0[0], dc0[1], amp, 0]);
            return { "dcPrev": dc0, "amp": amp, "dcNext": [cleanZero(nxt[0]), cleanZero(nxt[1])] };
          }
          function stepManifoldFwd(frameIn) {
            /* @dqf:L235 [? DAMPER] */
            assertOrbitalPort("dqf.dc_manifold_orbit", frameIn, "DC_MANIFOLD_FRAME", SCHEMA_MANIFOLD_FRAME);
            if (((frameIn.commitAnchor === 0) && (frameIn.hop >= 3))) {
              throw new RangeError("Two-AI DC-Manifold Tick-3 (135 deg) Watchdog Blocked Hop 4 \u2014 commitAnchor #@(0,0) or stepRev required.");
            }
            var s20Out = stepSignedFwd_s72Chamber(chamber_s72Chamber, [frameIn.dcA, frameIn.dcB, frameIn.nextAmp, frameIn.foldEnabled]);
            var rotNext = stepS71OpFwd(frameIn.rotorA, frameIn.rotorB, frameIn.nextOp, frameIn.nextSubRole);
            var nextHop = ((frameIn.commitAnchor === 1) ? 0 : (frameIn.hop + 1));
            var nextLock = ((frameIn.commitAnchor === 1) ? 3 : Math.min(3, (frameIn.phaseLock3 + 1)));
            var nextRole = (frameIn.roleSlot ^ 1);
            var nextMask = ((frameIn.gateMask | frameIn.addGateMask) & MAX_GATE_MASK30);
            return { "state": { "frameTag": "DC_MANIFOLD_FRAME", "turnIdx": (frameIn.turnIdx + 1), "roleSlot": nextRole, "hop": nextHop, "phaseLock3": nextLock, "dcA": s20Out[0], "dcB": s20Out[1], "rotorA": rotNext[0], "rotorB": rotNext[1], "prevTag16": frameIn.nextTag16, "gateMask": nextMask, "foldEnabled": frameIn.foldEnabled, "nextAmp": frameIn.nextAmp, "nextOp": frameIn.nextOp, "nextSubRole": frameIn.nextSubRole, "commitAnchor": frameIn.commitAnchor, "nextTag16": frameIn.nextTag16, "addGateMask": frameIn.addGateMask }, "receipt": { "frameTag": "DC_MANIFOLD_RECEIPT", "prevRole": frameIn.roleSlot, "dHop": cleanZero((nextHop - frameIn.hop)), "dPhaseLock": cleanZero((nextLock - frameIn.phaseLock3)), "dTag16": cleanZero((frameIn.nextTag16 - frameIn.prevTag16)), "addedBits": cleanZero((nextMask ^ frameIn.gateMask)), "usedAmp": frameIn.nextAmp, "foldQ": s20Out[3], "usedOp": frameIn.nextOp, "usedSubRole": frameIn.nextSubRole, "usedCommit": frameIn.commitAnchor } };
          }
          function stepManifoldRev(bundleIn) {
            /* @dqf:L286 [$ becklin] */
            assertOrbitalPort("dqf.dc_manifold_orbit", bundleIn, "DC_MANIFOLD_BUNDLE", SCHEMA_MANIFOLD_BUNDLE);
            var st = bundleIn.state;
            var rc = bundleIn.receipt;
            assertOrbitalPort("dqf.dc_manifold_orbit", st, "DC_MANIFOLD_FRAME", SCHEMA_MANIFOLD_FRAME);
            assertOrbitalPort("dqf.dc_manifold_orbit", rc, "DC_MANIFOLD_RECEIPT", SCHEMA_MANIFOLD_RECEIPT);
            if ((st.turnIdx < 1)) {
              throw new RangeError("dqf.dc_manifold_orbit.stepRev: cannot rewind past turnIdx == 0.");
            }
            var prevDc = stepSignedRev_s72Chamber(chamber_s72Chamber, [st.dcA, st.dcB, rc.usedAmp, rc.foldQ, st.foldEnabled]);
            var prevRot = stepS71OpRev(st.rotorA, st.rotorB, rc.usedOp, rc.usedSubRole);
            var prevHop = cleanZero((st.hop - rc.dHop));
            var prevLock = cleanZero((st.phaseLock3 - rc.dPhaseLock));
            var prevTag = cleanZero((st.prevTag16 - rc.dTag16));
            if (((((((prevHop < 0) || (prevHop > 3)) || (prevLock < 0)) || (prevLock > 3)) || (prevTag < 0)) || (prevTag > 65535))) {
              throw new RangeError("dqf.dc_manifold_orbit.stepRev: corrupted receipt delta out of domain.");
            }
            return { "frameTag": "DC_MANIFOLD_FRAME", "turnIdx": (st.turnIdx - 1), "roleSlot": rc.prevRole, "hop": prevHop, "phaseLock3": prevLock, "dcA": prevDc[0], "dcB": prevDc[1], "rotorA": prevRot[0], "rotorB": prevRot[1], "prevTag16": prevTag, "gateMask": ((st.gateMask ^ rc.addedBits) & MAX_GATE_MASK30), "foldEnabled": st.foldEnabled, "nextAmp": rc.usedAmp, "nextOp": rc.usedOp, "nextSubRole": rc.usedSubRole, "commitAnchor": rc.usedCommit, "nextTag16": st.prevTag16, "addGateMask": st.addGateMask };
          }
          function verifyCompiledBrick() {
            var dChamber_s72Chamber = chamber_s72Chamber.stepBusFwd([54794158, 54794158, 54794158, 54794158]);
            var bChamber_s72Chamber = chamber_s72Chamber.stepBusRev(dChamber_s72Chamber);
            if (!DQF.deepEq(bChamber_s72Chamber, [54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_s72Chamber = false;
            try { chamber_s72Chamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_s72Chamber = ef instanceof RangeError; }
            if (!threwFuse_s72Chamber || chamber_s72Chamber.inspectBus().tripped !== 1) return false;
            var seenTick1 = Object.create(null);
            var tick1Count = 0;
            for (var op1 = 1; op1 <= 15; op1++) {
              var s1 = stepS71OpFwd(0, 0, op1, 0);
              var k1 = ((s1[0] + ",") + s1[1]);
              if ((!seenTick1[k1])) {
                seenTick1[k1] = 1;
                tick1Count += 1;
              }
              var u1 = stepS71OpRev(s1[0], s1[1], op1, 0);
              if (!(((u1[0] === 0) && (u1[1] === 0)))) return false;
            }
            if (!((tick1Count === 15))) return false;
            for (var i = 1; i <= 15; i++) {
              for (var j = (i + 1); j <= 15; j++) {
                var ab1 = stepS71OpFwd(0, 0, i, 0);
                var ab2 = stepS71OpFwd(ab1[0], ab1[1], j, 0);
                var ba1 = stepS71OpFwd(0, 0, j, 0);
                var ba2 = stepS71OpFwd(ba1[0], ba1[1], i, 0);
                if (!(((ab2[0] !== ba2[0]) || (ab2[1] !== ba2[1])))) return false;
              }
            }
            var m0 = { "frameTag": "DC_MANIFOLD_FRAME", "turnIdx": 0, "roleSlot": 0, "hop": 0, "phaseLock3": 0, "dcA": 0, "dcB": 0, "rotorA": 0, "rotorB": 0, "prevTag16": 0, "gateMask": 0, "foldEnabled": 1, "nextAmp": 20, "nextOp": 1, "nextSubRole": 0, "commitAnchor": 0, "nextTag16": 100, "addGateMask": 1 };
            var cur = m0;
            var recs = [];
            var cmdHist = [];
            for (var t = 0; t < 256; t++) {
              var ampT = (((t & 1) === 0) ? 20 : (-20));
              var opT = ((t % 15) + 1);
              var subT = (t & 3);
              var commitT = ((cur.hop === 3) ? 1 : 0);
              var tagT = (((t + 1) * 257) & 65535);
              var maskT = (((1) | 0) << ((t & 3)));
              cmdHist.push([cur.nextAmp, cur.nextOp, cur.nextSubRole, cur.commitAnchor, cur.nextTag16, cur.addGateMask]);
              var inFrame = { "frameTag": "DC_MANIFOLD_FRAME", "turnIdx": cur.turnIdx, "roleSlot": cur.roleSlot, "hop": cur.hop, "phaseLock3": cur.phaseLock3, "dcA": cur.dcA, "dcB": cur.dcB, "rotorA": cur.rotorA, "rotorB": cur.rotorB, "prevTag16": cur.prevTag16, "gateMask": cur.gateMask, "foldEnabled": 1, "nextAmp": ampT, "nextOp": opT, "nextSubRole": subT, "commitAnchor": commitT, "nextTag16": tagT, "addGateMask": maskT };
              var outB = stepManifoldFwd(inFrame);
              if (!(((((outB.state.dcA >= (-310)) && (outB.state.dcA <= 310)) && (outB.state.dcB >= (-204))) && (outB.state.dcB <= 203)))) return false;
              recs.push(outB.receipt);
              cur = outB.state;
            }
            if (!(((cur.phaseLock3 === 3) && (cur.gateMask === 15)))) return false;
            for (var r = 255; r >= 0; r--) {
              var prevSt = stepManifoldRev({ "state": cur, "receipt": recs[r] });
              var ch = cmdHist[r];
              cur = { "frameTag": "DC_MANIFOLD_FRAME", "turnIdx": prevSt.turnIdx, "roleSlot": prevSt.roleSlot, "hop": prevSt.hop, "phaseLock3": prevSt.phaseLock3, "dcA": prevSt.dcA, "dcB": prevSt.dcB, "rotorA": prevSt.rotorA, "rotorB": prevSt.rotorB, "prevTag16": prevSt.prevTag16, "gateMask": prevSt.gateMask, "foldEnabled": prevSt.foldEnabled, "nextAmp": ch[0], "nextOp": ch[1], "nextSubRole": ch[2], "commitAnchor": ch[3], "nextTag16": ch[4], "addGateMask": ch[5] };
            }
            if (!(DQF.deepEq(cur, m0))) return false;
            var brk = computeDeadbeatBrake2(137, (-89));
            var b1 = stepSignedFwd_s72Chamber(chamber_s72Chamber, [137, (-89), brk[0], 0]);
            var b2 = stepSignedFwd_s72Chamber(chamber_s72Chamber, [b1[0], b1[1], brk[1], 0]);
            if (!(((b2[0] === 0) && (b2[1] === 0)))) return false;
            var eigA = stepEigenLoopPair(2, 1);
            var eigB = stepEigenLoopPair(2, (-1));
            if (!(((((eigA.dcNext[0] === (-10)) && (eigA.dcNext[1] === 8)) && (eigB.dcNext[0] === 10)) && (eigB.dcNext[1] === (-8))))) return false;
            var tripped4 = false;
            try {
              stepManifoldFwd({ "frameTag": "DC_MANIFOLD_FRAME", "turnIdx": 3, "roleSlot": 1, "hop": 3, "phaseLock3": 3, "dcA": 10, "dcB": (-8), "rotorA": 5, "rotorB": 3, "prevTag16": 7, "gateMask": 3, "foldEnabled": 1, "nextAmp": 5, "nextOp": 2, "nextSubRole": 0, "commitAnchor": 0, "nextTag16": 9, "addGateMask": 1 });
            } catch (e4) {
              tripped4 = (e4 instanceof RangeError);
            }
            if (!(tripped4)) return false;
            return true;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_s72Chamber,
            stepBusRev: pubStepBusRev_s72Chamber,
            stepBlockFwd: pubStepBlockFwd_s72Chamber,
            stepBlockRev: pubStepBlockRev_s72Chamber,
            inspectBus: pubInspectBus_s72Chamber,
            F4_MOD: F4_MOD,
            U8_A: U8_A,
            U8_B_ABS: U8_B_ABS,
            S71_GEN_A: S71_GEN_A,
            S71_GEN_B: S71_GEN_B,
            stepS71PairFwd: stepS71PairFwd,
            stepS71PairRev: stepS71PairRev,
            stepS71OpFwd: stepS71OpFwd,
            stepS71OpRev: stepS71OpRev,
            computeDeadbeatBrake2: computeDeadbeatBrake2,
            stepEigenLoopPair: stepEigenLoopPair
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepManifoldFwd,
            stepRev: stepManifoldRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_dc_manifold);
    })();

    (function registerCartridgeScope_1() {
      var DM1_PRESETS = [
      {
            "id": "dm_infinite_two_ai",
            "title": "[S72]+[S71] Infinite-Horizon 3-Turn Two-AI Manifold",
            "label": "[S72]+[S71] Infinite-Horizon 3-Turn Two-AI Manifold",
            "spec": {
                  "topologyMode": 1,
                  "phaseLockReq": 2,
                  "rotorBasis": 1,
                  "ceilingBand": 2,
                  "erasureBus": 1,
                  "coalitionMode": 1
            }
      },
      {
            "id": "dm_eigen_loop_dyad",
            "title": "[S77] +-7k Zero-Drift Alternating Eigen-Loop Dyad",
            "label": "[S77] +-7k Zero-Drift Alternating Eigen-Loop Dyad",
            "spec": {
                  "topologyMode": 2,
                  "phaseLockReq": 1,
                  "rotorBasis": 2,
                  "ceilingBand": 1,
                  "erasureBus": 1,
                  "coalitionMode": 1
            }
      },
      {
            "id": "dm_laminar_k4_council",
            "title": "Laminar 2426 bps k<=4 Zero-Crosstalk Coalition Council",
            "label": "Laminar 2426 bps k<=4 Zero-Crosstalk Coalition Council",
            "spec": {
                  "topologyMode": 1,
                  "phaseLockReq": 3,
                  "rotorBasis": 3,
                  "ceilingBand": 0,
                  "erasureBus": 2,
                  "coalitionMode": 3
            }
      },
      {
            "id": "dm_deadbeat_brake_guard",
            "title": "[S77] 2-Tick #@(0,0) Deadbeat Brake & Strict Quarantine",
            "label": "[S77] 2-Tick #@(0,0) Deadbeat Brake & Strict Quarantine",
            "spec": {
                  "topologyMode": 3,
                  "phaseLockReq": 2,
                  "rotorBasis": 1,
                  "ceilingBand": 2,
                  "erasureBus": 3,
                  "coalitionMode": 2
            }
      }
];
      var DM1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 114688, "max": 118783}, "topologyMode": {"kind": "int", "min": 0, "max": 3}, "phaseLockReq": {"kind": "int", "min": 0, "max": 3}, "rotorBasis": {"kind": "int", "min": 0, "max": 3}, "ceilingBand": {"kind": "int", "min": 0, "max": 3}, "erasureBus": {"kind": "int", "min": 0, "max": 3}, "coalitionMode": {"kind": "int", "min": 0, "max": 3}};
      var DM1_UI_SPEC = {
      "socketKind": "prose_shaper",
      "patchPrefix": "DM1",
      "controls": [
            {
                  "key": "topologyMode",
                  "label": "S20 Manifold Rail",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Unfolded 50-Bit Linear"
                        ],
                        [
                              1,
                              "1: [S72] (577,-408) 10-Bit Trap"
                        ],
                        [
                              2,
                              "2: [S77] +-7k Eigen-Loop"
                        ],
                        [
                              3,
                              "3: [S77] 2-Tick Deadbeat Brake"
                        ]
                  ]
            },
            {
                  "key": "phaseLockReq",
                  "label": "Phase-Lock Turns",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: 1-Turn Fast Latch"
                        ],
                        [
                              1,
                              "1: 2-Turn Dyad Handshake"
                        ],
                        [
                              2,
                              "2: 3-Turn S20 Phase-Lock"
                        ],
                        [
                              3,
                              "3: 3-Turn + Full Gate Cover"
                        ]
                  ]
            },
            {
                  "key": "rotorBasis",
                  "label": "0xDB Rotor Basis",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Legacy 0xDB v1 Rotor"
                        ],
                        [
                              1,
                              "1: [S71] Pre-Affine 15-Op"
                        ],
                        [
                              2,
                              "2: [S71] + SubRole Lift"
                        ],
                        [
                              3,
                              "3: [S71] Dual-Witness Audit"
                        ]
                  ]
            },
            {
                  "key": "ceilingBand",
                  "label": "L12 Ceiling Gate",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Laminar (<2426 bps)"
                        ],
                        [
                              1,
                              "1: Cushion (<3431 bps)"
                        ],
                        [
                              2,
                              "2: Silver (<4142 bps)"
                        ],
                        [
                              3,
                              "3: Emergency Shed"
                        ]
                  ]
            },
            {
                  "key": "erasureBus",
                  "label": "ZLQ-12 Erasure ECC",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Lint Only"
                        ],
                        [
                              1,
                              "1: [S69] Mod-3 F_65537 O(1)"
                        ],
                        [
                              2,
                              "2: Chiral16 + [S69] Dual"
                        ],
                        [
                              3,
                              "3: Strict Quarantine"
                        ]
                  ]
            },
            {
                  "key": "coalitionMode",
                  "label": "Coalition Router",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Single Lead Anchor"
                        ],
                        [
                              1,
                              "1: [S74] P0 Balanced Pair"
                        ],
                        [
                              2,
                              "2: Minimal k<=3 Cover"
                        ],
                        [
                              3,
                              "3: Minimal k<=4 Cover"
                        ]
                  ]
            }
      ],
      "title": "DM1 Two-AI DC-Bias Manifold"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.dc_manifold",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.dc_manifold_orbit", "dqf.lattice_cover"],
        optional: ["dqf.wire_ecc", "wire.agent_0xdb", "host.ext_chat_bridge"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "DM1 (114688..118783) 12-bit Chiral16-sealed Two-AI DC-Bias Manifold Cartridge: governs 3-turn S20 phase-lock, Tick-3 (135 deg) commit interlock, [S72] (577,-408) 10-bit infinite-horizon gauge folding, [S71] pre-affine F_65537 order-locking, [S68]/[S73] bottleneck sizing, [S69] O(1) ZLQ-12 erasure healing, and [S74] zero-crosstalk coalitions.",
          in: "12-bit DM1 spec { topologyMode, phaseLockReq, rotorBasis, ceilingBand, erasureBus, coalitionMode } or DM1 hex wire",
          out: "Chiral16 1-bit self-healing DM1 patch code (114688..118783) and Two-AI causal turn / sizing / coalition receipts",
          rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S20", "S23", "S47", "S68", "S69", "S71", "S72", "S73", "S74", "S77"],
          patch: {"prefix": "DM1", "base": 114688, "span": 4096, "fields": [["topologyMode", 2], ["phaseLockReq", 2], ["rotorBasis", 2], ["ceilingBand", 2], ["erasureBus", 2], ["coalitionMode", 2]]},
          guards: ["Enforce disjoint DM1 114688..118783 XX1 keyway with 32/32 MSB-first 1-bit Chiral16 healing and RangeError/TypeError port firewalls (CLASS-34/35/39).", "Keep legacy v1 0xDB frames 100% bit-exact while routing Two-AI manifold sessions through [S71] pre-affine order-lock and [S72] 10-bit gauge folding."]
        },
        uiSpec: DM1_UI_SPEC,
        create: function (ports) {
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var z2Port = ports["z2.p0_quadrature"];
          var orbitPort = ports["dqf.dc_manifold_orbit"];
          var coverPort = ports["dqf.lattice_cover"];
          var _optRef_wirePort = null;
          function _getOpt_wirePort() {
            if (_optRef_wirePort !== null) return _optRef_wirePort;
            _optRef_wirePort = ports.optional("dqf.wire_ecc");
            return _optRef_wirePort;
          }
          var wirePort = {
            get: _getOpt_wirePort,
            get ops() { var p = _getOpt_wirePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_wirePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_wirePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_wirePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_wirePort(); return p ? p.stepRev : null; }
          };
          var _optRef_agentPort = null;
          function _getOpt_agentPort() {
            if (_optRef_agentPort !== null) return _optRef_agentPort;
            _optRef_agentPort = ports.optional("wire.agent_0xdb");
            return _optRef_agentPort;
          }
          var agentPort = {
            get: _getOpt_agentPort,
            get ops() { var p = _getOpt_agentPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_agentPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_agentPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_agentPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_agentPort(); return p ? p.stepRev : null; }
          };
          var _optRef_bridgePort = null;
          function _getOpt_bridgePort() {
            if (_optRef_bridgePort !== null) return _optRef_bridgePort;
            _optRef_bridgePort = ports.optional("host.ext_chat_bridge");
            return _optRef_bridgePort;
          }
          var bridgePort = {
            get: _getOpt_bridgePort,
            get ops() { var p = _getOpt_bridgePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_bridgePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_bridgePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_bridgePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_bridgePort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          /* Rosetta clause bound: S68.InverseL12_Sizing */
          /* Rosetta clause bound: S69.Mod3Tuple_F4Erasure */
          /* Rosetta clause bound: S73.QuadraticL12_Direct15 */
          /* Rosetta clause bound: S74.BalancedP0P6_Coalition */
          var CEIL_S68_L = 31635421;
          var CEIL_S73_K = 10355122;
          var rawDM1Codec = DQF.createXx1Codec({
            prefix: "DM1",
            base: 114688,
            span: 4096,
            xorMask16: 47293,
            fields: [["topologyMode", 2], ["phaseLockReq", 2], ["rotorBasis", 2], ["ceilingBand", 2], ["erasureBus", 2], ["coalitionMode", 2]],
            defaults: {"topologyMode": 1, "phaseLockReq": 2, "rotorBasis": 1, "ceilingBand": 2, "erasureBus": 1, "coalitionMode": 1},
            presets: DM1_PRESETS
          });
          function encodeDM1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "DM1.encode");
              if (n < 114688 || n > 118783) {
                throw new RangeError("DM1.encode: code " + n + " outside [114688..118783] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawDM1Codec.encode(DM1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("DM1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.dc_manifold", input, "DM1_SPEC", DM1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawDM1Codec.encode(input);
          }
          function unpackAndHealDM1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("DM1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "DM1" || trimmed.length !== 11) {
              throw new RangeError("DM1.unpackAndHealPatchHex: invalid DM1 prefix or frame length (CLASS-35/39).");
            }
            return rawDM1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeDM1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealDM1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "DM1.decode");
            if (c < 114688 || c > 118783) {
              throw new RangeError("DM1.decode: code " + c + " outside [114688..118783] (CLASS-35).");
            }
            return rawDM1Codec.decode(c);
          }
          function packDM1HexStrict(specOrCode) {
            return rawDM1Codec.packPatchHex(encodeDM1Strict(specOrCode));
          }
          function encodeDm12(specOrCode) {
            /* @dqf:L528 [= MESH] */
            return encodeDM1Strict(specOrCode);
          }
          function decodeDm12(codeOrHex) {
            /* @dqf:L532 [= MESH] */
            return decodeDM1Strict(codeOrHex);
          }
          function sizeManifoldCapacity(loadIn, targetBandIn) {
            /* @dqf:L537 [= MESH] */
            var L = assertSafeNonNegZeroInt(loadIn, "DM1.sizeManifoldCapacity.load");
            var band = ((targetBandIn === undefined) ? 2 : assertSafeNonNegZeroInt(targetBandIn, "DM1.sizeManifoldCapacity.targetBand"));
            if (((((L < 1) || (L > CEIL_S68_L)) || (band < 0)) || (band > 2))) {
              throw new RangeError("dqf.dc_manifold.sizeManifoldCapacity: load must be in [1..31635421] and targetBand in [0..2].");
            }
            var z2Ops = z2Port.ops;
            var kMin = 0;
            if ((band === 0)) {
              kMin = (((2 * L) + z2Ops.isqrt53(cleanZero(Math.trunc((((9 * L) * L)) / 2)))) + 1);
            } else if ((band === 1)) {
              kMin = cleanZero(Math.trunc(((((3 * L) + z2Ops.isqrt53(((8 * L) * L))) + 2)) / 2));
            } else {
              kMin = ((L + z2Ops.isqrt53(((2 * L) * L))) + 1);
            }
            var coneBand = 0;
            if (((kMin <= CEIL_S73_K) && (L <= (6 * kMin)))) {
              if (((((L * L) + ((2 * L) * kMin)) - (kMin * kMin)) >= 0)) {
                coneBand = 3;
              } else if (((((L * L) - ((12 * L) * kMin)) + ((4 * kMin) * kMin)) <= 0)) {
                coneBand = 2;
              } else if (((((L * L) + ((8 * L) * kMin)) - ((2 * kMin) * kMin)) >= 0)) {
                coneBand = 1;
              }
            }
            var rBps = z2Ops.ratioBps(L, kMin);
            return { "load": cleanZero(L), "targetBand": band, "minCapacity": cleanZero(kMin), "achievedBand": coneBand, "ratioBps": rBps };
          }
          function computeDeadbeatBrake(dcAIn, dcBIn) {
            /* @dqf:L574 [$ becklin] */
            return orbitPort.ops.computeDeadbeatBrake2(dcAIn, dcBIn);
          }
          function buildBalancedCoalition(anchorAIn, anchorBIn) {
            /* @dqf:L580 [= MESH] */
            return coverPort.ops.synthesizeBalancedPair(anchorAIn, anchorBIn);
          }
          function createSession(dmSpecOrCode) {
            /* @dqf:L586 [= MESH] */
            var cfg = (((dmSpecOrCode === undefined) || (dmSpecOrCode === null)) ? decodeDM1Strict(encodeDM1Strict({})) : ((((typeof (dmSpecOrCode)) === "number") || ((typeof (dmSpecOrCode)) === "string")) ? decodeDM1Strict(dmSpecOrCode) : decodeDM1Strict(encodeDM1Strict(dmSpecOrCode))));
            var baseFrame = orbitPort.datum();
            return { "dmCode12": cfg.code, "dmHex": packDM1HexStrict(cfg.code), "orbit": { "frameTag": "DC_MANIFOLD_FRAME", "turnIdx": 0, "roleSlot": 0, "hop": 0, "phaseLock3": 0, "dcA": ((cfg.topologyMode === 2) ? 5 : 0), "dcB": ((cfg.topologyMode === 2) ? (-4) : 0), "rotorA": 0, "rotorB": 0, "prevTag16": 0, "gateMask": 0, "foldEnabled": ((cfg.topologyMode === 1) ? 1 : 0), "nextAmp": baseFrame.nextAmp, "nextOp": baseFrame.nextOp, "nextSubRole": 0, "commitAnchor": 0, "nextTag16": 0, "addGateMask": 0 }, "receipts": [] };
          }
          function exchangeTwoAiTurn(sessionIn, rawTextOrTokens, optTurn) {
            /* @dqf:L622 [= MESH] */
            if ((((!sessionIn) || ((typeof (sessionIn)) !== "object")) || (!sessionIn.orbit))) {
              throw new TypeError("dqf.dc_manifold.exchangeTwoAiTurn expects a manifold session object.");
            }
            var cfg = decodeDM1Strict(sessionIn.dmCode12);
            var opts = (optTurn || {});
            var curOrb = sessionIn.orbit;
            var commitFlag = ((opts.commitAnchor || opts.commitDatum) ? 1 : 0);
            var addMask = ((opts.addGateMask !== undefined) ? assertSafeNonNegZeroInt(opts.addGateMask, "DM1.addGateMask") : ((curOrb.roleSlot === 0) ? 3 : 12));
            var tokens = [];
            var wireFrames = [];
            var z12Packet = "[ (0,0) == 0 => # @ (0,0) . ]";
            var nextTag16 = ((((curOrb.prevTag16 * 131) + curOrb.turnIdx) + 17) & 65535);
            if (Array.isArray(rawTextOrTokens)) {
              tokens = rawTextOrTokens;
            } else if (((((wirePort.ops && ((typeof (wirePort.ops.encodeTextToRosetta)) === "function")) && agentPort) && agentPort.ops) && ((typeof (agentPort.ops.extractTokens)) === "function"))) {
              var ext = agentPort.ops.extractTokens(String((rawTextOrTokens || "")));
              tokens = ext.tokens;
            }
            var magAmp = ((opts.amp !== undefined) ? Math.abs(assertSafeNonNegZeroInt(opts.amp, "DM1.amp")) : ((cfg.topologyMode === 2) ? 7 : Math.min(20, Math.max(1, tokens.length))));
            if ((magAmp > 20)) {
              throw new RangeError("dqf.dc_manifold.exchangeTwoAiTurn: |amp| exceeds 20.");
            }
            var signedAmp = ((curOrb.roleSlot === 0) ? magAmp : cleanZero((-magAmp)));
            var rA = curOrb.rotorA;
            var rB = curOrb.rotorB;
            var leadOp = ((tokens.length > 0) ? (tokens[0].op & 15) : 11);
            var leadSub = ((tokens.length > 0) ? ((tokens[0].subRole || 0) & 15) : 0);
            if ((tokens.length > 1)) {
              for (var ti = 1; ti < tokens.length; ti++) {
                var rs = orbitPort.ops.stepS71OpFwd(rA, rB, (tokens[ti].op & 15), ((tokens[ti].subRole || 0) & 15));
                rA = rs[0];
                rB = rs[1];
              }
            }
            if (((((wirePort.ops && ((typeof (wirePort.ops.encodeTextToRosetta)) === "function")) && agentPort) && agentPort.ops) && ((typeof (agentPort.ops.sendTurn)) === "function"))) {
              var agTurn = agentPort.ops.sendTurn(rawTextOrTokens, { "hop": curOrb.hop, "prevTag16": curOrb.prevTag16, "dc": [curOrb.dcA, curOrb.dcB], "preloadCap": 8388607, "gateMask": curOrb.gateMask }, { "amp": signedAmp, "commitAnchor": (commitFlag === 1), "blindFence": (opts.blindFence !== false), "addGateMask": addMask });
              wireFrames = agTurn.frames;
              z12Packet = agTurn.z12Packet;
              nextTag16 = agTurn.tag16;
            }
            var stepped = orbitPort.stepFwd({ "frameTag": "DC_MANIFOLD_FRAME", "turnIdx": curOrb.turnIdx, "roleSlot": curOrb.roleSlot, "hop": curOrb.hop, "phaseLock3": curOrb.phaseLock3, "dcA": curOrb.dcA, "dcB": curOrb.dcB, "rotorA": rA, "rotorB": rB, "prevTag16": curOrb.prevTag16, "gateMask": curOrb.gateMask, "foldEnabled": ((cfg.topologyMode === 1) ? 1 : 0), "nextAmp": signedAmp, "nextOp": leadOp, "nextSubRole": ((cfg.rotorBasis >= 2) ? leadSub : 0), "commitAnchor": commitFlag, "nextTag16": nextTag16, "addGateMask": addMask });
            var reqTurns = ((cfg.phaseLockReq === 0) ? 1 : ((cfg.phaseLockReq === 1) ? 2 : 3));
            var phaseLocked = ((stepped.state.phaseLock3 >= reqTurns) && ((cfg.phaseLockReq < 3) || ((stepped.state.gateMask & 15) === 15)));
            var nextReceipts = sessionIn.receipts.slice();
            nextReceipts.push(stepped.receipt);
            var bridgeEnvelope = null;
            if ((((opts.emitBridge && bridgePort) && bridgePort.ops) && ((typeof (bridgePort.ops.postEnvelope)) === "function"))) {
              bridgeEnvelope = bridgePort.ops.postEnvelope({ "roleSlot": curOrb.roleSlot, "hop": stepped.state.hop, "prevTag16": curOrb.prevTag16, "tag16": nextTag16, "dmCode12": cfg.code, "wireHex": ((wireFrames.length > 0) ? wireFrames[0] : "0xDB0000"), "z12Packet": z12Packet }, true);
            }
            return { "session": { "dmCode12": cfg.code, "dmHex": sessionIn.dmHex, "orbit": stepped.state, "receipts": nextReceipts }, "phaseLocked": phaseLocked, "frames": wireFrames, "z12Packet": z12Packet, "tag16": nextTag16, "dc": [stepped.state.dcA, stepped.state.dcB], "rotorF4": [stepped.state.rotorA, stepped.state.rotorB], "foldQ": stepped.receipt.foldQ, "bridgeEnvelope": bridgeEnvelope };
          }
          function verifyCompiledBrick() {
            if (!rawDM1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeDM1Strict(118784); },
              function () { decodeDM1Strict((114688 * 2 + 1) / 2); },
              function () { decodeDM1Strict(-1 * 0); },
              function () { unpackAndHealDM1Strict("ZZ900000000"); },
              function () { encodeDM1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            for (var c = 114688; c < 118784; c++) {
              var d = decodeDM1Strict(c);
              if (!(((d.code === c) && (encodeDM1Strict(d) === c)))) return false;
            }
            var defCode = encodeDM1Strict({});
            var defHex = packDM1HexStrict(defCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(defHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw4);
              var bp = (((bit) >>> 0) >>> (3));
              mut[bp] = (mut[bp] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("DM1" + mut[0].toString(16).toUpperCase().padStart(2, "0")) + mut[1].toString(16).toUpperCase().padStart(2, "0")) + mut[2].toString(16).toUpperCase().padStart(2, "0")) + mut[3].toString(16).toUpperCase().padStart(2, "0"));
              var healed = unpackAndHealDM1Strict(badHex);
              if (!((healed.code === defCode))) return false;
            }
            var sz = sizeManifoldCapacity(112, 2);
            if (!(((sz.minCapacity === 271) && (sz.achievedBand <= 2)))) return false;
            var bal = buildBalancedCoalition(17, 12);
            if (!((((bal.crosstalk === 0) && (bal.sumPair[0] === 41)) && (bal.sumPair[1] === 29)))) return false;
            var sess = createSession({});
            for (var t = 0; t < 24; t++) {
              var res = exchangeTwoAiTurn(sess, [{ "op": ((t % 15) + 1), "subRole": (t & 3) }], { "amp": 20, "commitAnchor": (sess.orbit.hop === 3), "emitBridge": (t === 23) });
              sess = res.session;
              if (!(((Math.abs(res.dc[0]) <= 310) && (Math.abs(res.dc[1]) <= 204)))) return false;
            }
            if (!(((sess.orbit.turnIdx === 24) && (sess.orbit.phaseLock3 === 3)))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            DM1_BASE: 114688,
            DM1_SPAN: 4096,
            DATUM_CODE: encodeDM1Strict(DM1_PRESETS[0].spec),
            PRESETS: DM1_PRESETS,
            packPatchHex: packDM1HexStrict,
            unpackAndHealPatchHex: unpackAndHealDM1Strict,
            getPresetById: rawDM1Codec.getPresetById,
            DM_PRESETS_4: DM1_PRESETS,
            encodeDm12: encodeDm12,
            decodeDm12: decodeDm12,
            sizeManifoldCapacity: sizeManifoldCapacity,
            computeDeadbeatBrake: computeDeadbeatBrake,
            buildBalancedCoalition: buildBalancedCoalition,
            createSession: createSession,
            exchangeTwoAiTurn: exchangeTwoAiTurn
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: function () { return encodeDM1Strict(DM1_PRESETS[0].spec); },
            encode: encodeDM1Strict,
            decode: decodeDM1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_dc_manifold);
    })();

    return DQF;
  }

  install_dc_manifold._dqfInstallId = "install_dc_manifold";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_dc_manifold);
  }
  if (root && root.DQF) {
    root.DQF.install_dc_manifold = install_dc_manifold;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_dc_manifold: install_dc_manifold };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
