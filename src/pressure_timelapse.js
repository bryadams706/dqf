/* @dqf-generated-from src/dqf/pressure_timelapse.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/pressure_timelapse.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/pressure_timelapse.cart.dqf
 * Bricks (1): dqf.pressure_timelapse
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_pressure_timelapse(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0037875:BC0A:076:16702";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorShr1 = _v3.floorShr1;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;
    var assertOrbitalPort = DQF.assertOrbitalPort;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.pressure_timelapse",
        kind: "stepper",
        requires: ["wire.pack_domain_skin"],
        optional: ["wire.radix5_48"],
        legacyAlias: "pressureTimelapse",
        pins: { in: "pressure_zone_frame", out: "pressure_zone_frame" },
        doc: {
          summary: "Irregular-cadence [S20]+u^8 time-lapse zone pressure transducer, [S73] zero-div 4-band classifier, and L01 1716-bps flavor-pilot + reachTier habit inverter with compact 0-snapshot delta receipts.",
          in: "PRESSURE_ZONE_FRAME { frameTag: 'PRESSURE_ZONE_FRAME', tickCount, lastDayIdx, cadenceDays, dcA, dcB, band, loadUnits, capUnits, nextDayDelta, nextCadenceDays, nextBlocked, nextDepleted, nextCapUnits }",
          out: "{ state: PRESSURE_ZONE_FRAME, receipt: PRESSURE_ZONE_RECEIPT } with 0-LSB stepRev(stepFwd(s)) === s across irregular dayIdx gaps",
          rosettaRef: ["KERNEL", "L01", "L04", "L12_EXT_4BAND", "S20", "S38", "S51", "S72", "S73", "S89"],
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.", "Normalize irregular dayIdx intervals via bounded passive amp==0 coasting ticks (max 12) packed into a single base-8 33-bit coastPacked delta integer with zero full-state snapshot fields (CLASS-21 / CLASS-39).", "Keep habit prescriptions strictly environmental and culinary (preserve 1716 bps flavorMask pilot while swapping reachTier 0 and reachTier 2 setup friction; 0 medical/clinical claims)."]
        },
        datum: function () { return {"frameTag": "PRESSURE_ZONE_FRAME", "tickCount": 0, "lastDayIdx": 0, "cadenceDays": 7, "dcA": 0, "dcB": 0, "band": 0, "loadUnits": 0, "capUnits": 16, "nextDayDelta": 7, "nextCadenceDays": 7, "nextBlocked": 2, "nextDepleted": 1, "nextCapUnits": 16}; },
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
              throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBusFwd: expected 4-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 4; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.pressure_timelapse.s72Chamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_s72Chamber(ch, 1);
                throw new RangeError("dqf.pressure_timelapse.s72Chamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_s72Chamber_0_s72(bus, 0, 4)) {
              latchTailFuseFwd_s72Chamber(ch, 1);
              throw new RangeError("dqf.pressure_timelapse.s72Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s72 (OP_FWD).");
            }
            return [bus[4], bus[5], bus[6], bus[7], bus[8]];
          }
      
          function stepBusRev_s72Chamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 5) {
              throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBusRev: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.pressure_timelapse.s72Chamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_s72Chamber(ch, 0);
                throw new RangeError("dqf.pressure_timelapse.s72Chamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[4 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_s72Chamber_0_s72(bus, 4, 0)) {
              latchHeadFuseRev_s72Chamber(ch, 0);
              throw new RangeError("dqf.pressure_timelapse.s72Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s72 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3]];
          }
      
          function stepSignedFwd_s72Chamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 4) {
              throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepSignedFwd: expected 4-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 4; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.pressure_timelapse.s72Chamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_s72Chamber(ch, 1);
                throw new RangeError("dqf.pressure_timelapse.s72Chamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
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
              throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepSignedRev: expected 5-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.pressure_timelapse.s72Chamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_s72Chamber(ch, 0);
                throw new RangeError("dqf.pressure_timelapse.s72Chamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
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
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.pressure_timelapse.s72Chamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.pressure_timelapse.s72Chamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 4 || outBuf.length < nf * 5) {
              throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 4 !== 5 && nf > 1) {
              throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBlockFwd: in-place aliasing requires matching in/out arity (4 !== 5).");
            }
            var totIn = nf * 4;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_s72Chamber(ch, 1);
                throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 4;
              for (var i = 0; i < 4; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_s72Chamber_0_s72(bus, 0, 4)) {
                latchTailFuseFwd_s72Chamber(ch, 1);
                throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s72 (frame " + f + ").");
              }
              var bOut = f * 5;
              for (var j = 0; j < 5; j++) outBuf[bOut + j] = cleanZero(bus[4 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_s72Chamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.pressure_timelapse.s72Chamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.pressure_timelapse.s72Chamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 5 || inBuf.length < nf * 4) {
              throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 4 !== 5 && nf > 1) {
              throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBlockRev: in-place aliasing requires matching in/out arity (5 !== 4).");
            }
            var totOut = nf * 5;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_s72Chamber(ch, 0);
                throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 5;
              for (var i = 0; i < 5; i++) bus[4 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_s72Chamber_0_s72(bus, 4, 0)) {
                latchHeadFuseRev_s72Chamber(ch, 0);
                throw new RangeError("dqf.pressure_timelapse.s72Chamber.stepBlockRev: [!] BREAKER fuse tripped at stage s72 (frame " + f + ").");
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
          var packSkin = ports["wire.pack_domain_skin"];
          var _optRef_r5Port = null;
          function _getOpt_r5Port() {
            if (_optRef_r5Port !== null) return _optRef_r5Port;
            _optRef_r5Port = ports.optional("wire.radix5_48");
            return _optRef_r5Port;
          }
          var r5Port = {
            get: _getOpt_r5Port,
            get ops() { var p = _getOpt_r5Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_r5Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_r5Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_r5Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_r5Port(); return p ? p.stepRev : null; }
          };
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var ROSETTA_S51_MIN_WQ24 = 65536;
          var ROSETTA_S51_Q24 = 16777216;
          function rosettaFloorDivQ24(n) {
            var r = ((n % 16777216) + 16777216) % 16777216;
            return cleanZero((n - r) / 16777216);
          }
          function rosettaStepShellQ24FwdInto(wQ24, x, y, out2) {
            var nx = cleanZero(x - rosettaFloorDivQ24(wQ24 * y));
            var ny = cleanZero(y + rosettaFloorDivQ24(wQ24 * nx));
            out2[0] = nx; out2[1] = ny;
            return out2;
          }
          function rosettaStepShellQ24RevInto(wQ24, nx, ny, out2) {
            var py = cleanZero(ny - rosettaFloorDivQ24(wQ24 * nx));
            var px = cleanZero(nx + rosettaFloorDivQ24(wQ24 * py));
            out2[0] = px; out2[1] = py;
            return out2;
          }
          /* Rosetta clause bound: S72.ConjugateGaugeFold_577 */
          /* Rosetta clause bound: S73.QuadraticL12_Direct15 */
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var MAX_COAST_TICKS = 12;
          var MAX_CAP_UNITS = 4096;
          var PILOT_BPS = 1716;
          var BUFFER_BPS = 2426;
          var BULK_BPS = 5858;
          var SCHEMA_PRESSURE_FRAME = {"tickCount": {"kind": "int", "min": 0, "max": 1048576, "required": true}, "lastDayIdx": {"kind": "int", "min": 0, "max": 365000, "required": true}, "cadenceDays": {"kind": "int", "min": 1, "max": 365, "required": true}, "dcA": {"kind": "int", "min": -310, "max": 310, "required": true}, "dcB": {"kind": "int", "min": -204, "max": 204, "required": true}, "band": {"kind": "int", "min": 0, "max": 3, "required": true}, "loadUnits": {"kind": "int", "min": 0, "max": 4096, "required": true}, "capUnits": {"kind": "int", "min": 1, "max": 4096, "required": true}, "nextDayDelta": {"kind": "int", "min": 0, "max": 3650, "required": true}, "nextCadenceDays": {"kind": "int", "min": 1, "max": 365, "required": true}, "nextBlocked": {"kind": "int", "min": 0, "max": 512, "required": true}, "nextDepleted": {"kind": "int", "min": 0, "max": 512, "required": true}, "nextCapUnits": {"kind": "int", "min": 1, "max": 4096, "required": true}};
          var SCHEMA_PRESSURE_RECEIPT = {"dDay": {"kind": "int", "min": 0, "max": 3650, "required": true}, "dCadence": {"kind": "int", "min": -364, "max": 364, "required": true}, "dBand": {"kind": "int", "min": -3, "max": 3, "required": true}, "dLoad": {"kind": "int", "min": -4096, "max": 4096, "required": true}, "dCap": {"kind": "int", "min": -4095, "max": 4095, "required": true}, "usedAmp": {"kind": "int", "min": -20, "max": 20, "required": true}, "qAct": {"kind": "int", "min": -5, "max": 5, "required": true}, "coastCount": {"kind": "int", "min": 0, "max": 11, "required": true}, "coastPacked": {"kind": "int", "min": 0, "max": 8589934592, "required": true}};
          function getTimelapsePack(frameIn) {
            /* @dqf:L92 [= MESH] */
            packSkin.encode(0);
            var d = (DQF.getData ? DQF.getData("data.domain_skin") : null);
            if (((!d) || (!d.PT_FLAVOR_PILOT_LABELS_6))) {
              throw new Error("dqf.pressure_timelapse: missing PT tables in data.domain_skin Native Pack.");
            }
            return d;
          }
          function classifyBandS73(loadIn, capIn) {
            /* @dqf:L104 [= MESH] */
            var L = assertSafeNonNegZeroInt(loadIn, "PT.load");
            var K = assertSafeNonNegZeroInt(capIn, "PT.cap");
            if (((((L < 0) || (L > MAX_CAP_UNITS)) || (K < 1)) || (K > MAX_CAP_UNITS))) {
              throw new RangeError("dqf.pressure_timelapse.classifyBandS73: load in [0..4096], cap in [1..4096].");
            }
            if ((L <= 0)) {
              return 0;
            }
            if (((L >= K) || ((((L * L) + ((2 * L) * K)) - (K * K)) >= 0))) {
              return 3;
            }
            if (((((L * L) - ((12 * L) * K)) + ((4 * K) * K)) <= 0)) {
              return 2;
            }
            if (((((L * L) + ((8 * L) * K)) - ((2 * K) * K)) >= 0)) {
              return 1;
            }
            return 0;
          }
          function datumZoneState(optCadenceDays) {
            /* @dqf:L127 [= MESH] */
            var cad = ((optCadenceDays === undefined) ? 7 : assertSafeNonNegZeroInt(optCadenceDays, "PT.cadence"));
            if (((cad < 1) || (cad > 365))) {
              throw new RangeError("dqf.pressure_timelapse.datumZoneState: cadenceDays must be in [1..365].");
            }
            return { "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": 0, "lastDayIdx": 0, "cadenceDays": cad, "dcA": 0, "dcB": 0, "band": 0, "loadUnits": 0, "capUnits": 16, "nextDayDelta": cad, "nextCadenceDays": cad, "nextBlocked": 0, "nextDepleted": 0, "nextCapUnits": 16 };
          }
          function stepZoneFwd(frameIn) {
            /* @dqf:L152 [? DAMPER] */
            assertOrbitalPort("dqf.pressure_timelapse", frameIn, "PRESSURE_ZONE_FRAME", SCHEMA_PRESSURE_FRAME);
            var f = frameIn;
            var cad = f.nextCadenceDays;
            var curDay = cleanZero((f.lastDayIdx + f.nextDayDelta));
            if ((curDay > 365000)) {
              throw new RangeError("dqf.pressure_timelapse.stepFwd: lastDayIdx ceiling 365000 exceeded.");
            }
            var loadNow = Math.min(MAX_CAP_UNITS, (f.nextBlocked + (f.nextDepleted * 2)));
            var cap = f.nextCapUnits;
            var elapsedTicks = ((f.tickCount === 0) ? 1 : clampIntV3(truncDivV3((f.nextDayDelta + floorShr1(cad)), cad), 1, MAX_COAST_TICKS));
            var coastCount = (elapsedTicks - 1);
            var curA = f.dcA;
            var curB = f.dcB;
            var coastPacked = 0;
            for (var c = 0; c < coastCount; c++) {
              var cRes = stepSignedFwd_s72Chamber(chamber_s72Chamber, [curA, curB, 0, 1]);
              curA = cRes[0];
              curB = cRes[1];
              coastPacked = ((coastPacked * 8) + (cRes[3] + 3));
            }
            var deltaLoad = (loadNow - f.loadUnits);
            var rawAmp = (truncDivV3(((loadNow * 16) + (deltaLoad * 8)), cap) - 4);
            var usedAmp = clampIntV3(rawAmp, (-20), 20);
            var actRes = stepSignedFwd_s72Chamber(chamber_s72Chamber, [curA, curB, usedAmp, 1]);
            var bandNow = classifyBandS73(loadNow, cap);
            return { "state": { "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": cleanZero((f.tickCount + 1)), "lastDayIdx": curDay, "cadenceDays": cad, "dcA": actRes[0], "dcB": actRes[1], "band": bandNow, "loadUnits": loadNow, "capUnits": cap, "nextDayDelta": f.nextDayDelta, "nextCadenceDays": f.nextCadenceDays, "nextBlocked": f.nextBlocked, "nextDepleted": f.nextDepleted, "nextCapUnits": f.nextCapUnits }, "receipt": { "frameTag": "PRESSURE_ZONE_RECEIPT", "dDay": f.nextDayDelta, "dCadence": cleanZero((cad - f.cadenceDays)), "dBand": cleanZero((bandNow - f.band)), "dLoad": cleanZero(deltaLoad), "dCap": cleanZero((cap - f.capUnits)), "usedAmp": usedAmp, "qAct": actRes[3], "coastCount": coastCount, "coastPacked": coastPacked } };
          }
          function stepZoneRev(bundleIn) {
            /* @dqf:L214 [% LEVER] */
            if (((((!bundleIn) || ((typeof (bundleIn)) !== "object")) || (!bundleIn.state)) || (!bundleIn.receipt))) {
              throw new TypeError("dqf.pressure_timelapse.stepRev expects { state, receipt }.");
            }
            assertOrbitalPort("dqf.pressure_timelapse", bundleIn.state, "PRESSURE_ZONE_FRAME", SCHEMA_PRESSURE_FRAME);
            assertOrbitalPort("dqf.pressure_timelapse", bundleIn.receipt, "PRESSURE_ZONE_RECEIPT", SCHEMA_PRESSURE_RECEIPT);
            var st = bundleIn.state;
            var rc = bundleIn.receipt;
            if ((st.tickCount < 1)) {
              throw new RangeError("dqf.pressure_timelapse.stepRev: tickCount is already at datum 0.");
            }
            var curDc = stepSignedRev_s72Chamber(chamber_s72Chamber, [st.dcA, st.dcB, rc.usedAmp, rc.qAct, 1]);
            var remPack = rc.coastPacked;
            for (var i = 0; i < rc.coastCount; i++) {
              var qCoast = ((remPack % 8) - 3);
              remPack = cleanZero(Math.trunc((remPack) / 8));
              curDc = stepSignedRev_s72Chamber(chamber_s72Chamber, [curDc[0], curDc[1], 0, qCoast, 1]);
            }
            var prevDay = cleanZero((st.lastDayIdx - rc.dDay));
            var prevCad = cleanZero((st.cadenceDays - rc.dCadence));
            var prevBand = cleanZero((st.band - rc.dBand));
            var prevLoad = cleanZero((st.loadUnits - rc.dLoad));
            var prevCap = cleanZero((st.capUnits - rc.dCap));
            if ((((((((prevDay < 0) || (prevCad < 1)) || (prevCad > 365)) || (prevBand < 0)) || (prevBand > 3)) || (prevLoad < 0)) || (prevCap < 1))) {
              throw new RangeError("dqf.pressure_timelapse.stepRev: delta receipt out of domain bounds.");
            }
            return { "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": cleanZero((st.tickCount - 1)), "lastDayIdx": prevDay, "cadenceDays": prevCad, "dcA": curDc[0], "dcB": curDc[1], "band": prevBand, "loadUnits": prevLoad, "capUnits": prevCap, "nextDayDelta": rc.dDay, "nextCadenceDays": st.nextCadenceDays, "nextBlocked": st.nextBlocked, "nextDepleted": st.nextDepleted, "nextCapUnits": st.nextCapUnits };
          }
          function stepZoneObservation(prevStateIn, obsIn) {
            /* @dqf:L260 [= MESH] */
            if ((((!obsIn) || ((typeof (obsIn)) !== "object")) || Array.isArray(obsIn))) {
              throw new TypeError("dqf.pressure_timelapse.stepZoneObservation: expected observation object.");
            }
            var cad = ((obsIn.cadenceDays !== undefined) ? assertSafeNonNegZeroInt(obsIn.cadenceDays, "PT.obs.cadenceDays") : 7);
            var base = ((prevStateIn && (prevStateIn.frameTag === "PRESSURE_ZONE_FRAME")) ? prevStateIn : datumZoneState(cad));
            var curDay = ((obsIn.dayIdx !== undefined) ? assertSafeNonNegZeroInt(obsIn.dayIdx, "PT.obs.dayIdx") : (base.lastDayIdx + cad));
            if (((curDay < base.lastDayIdx) || ((curDay - base.lastDayIdx) > 3650))) {
              throw new RangeError("dqf.pressure_timelapse.stepZoneObservation: dayIdx gap must be in [0..3650].");
            }
            var blk = ((obsIn.blockedCount !== undefined) ? assertSafeNonNegZeroInt(obsIn.blockedCount, "PT.obs.blocked") : 0);
            var dep = ((obsIn.depletedSpares !== undefined) ? assertSafeNonNegZeroInt(obsIn.depletedSpares, "PT.obs.depleted") : 0);
            var cap = ((obsIn.capacityCount !== undefined) ? assertSafeNonNegZeroInt(obsIn.capacityCount, "PT.obs.capacity") : 16);
            return stepZoneFwd({ "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": base.tickCount, "lastDayIdx": base.lastDayIdx, "cadenceDays": base.cadenceDays, "dcA": base.dcA, "dcB": base.dcB, "band": base.band, "loadUnits": base.loadUnits, "capUnits": base.capUnits, "nextDayDelta": cleanZero((curDay - base.lastDayIdx)), "nextCadenceDays": cad, "nextBlocked": blk, "nextDepleted": dep, "nextCapUnits": cap });
          }
          function invertFlavorAndReach(specIn) {
            /* @dqf:L293 [? DAMPER] */
            var s = (specIn || {});
            var rawMask = ((s.flavorMask === undefined) ? 11 : assertSafeNonNegZeroInt(s.flavorMask, "PT.flavorMask"));
            if (((rawMask < 0) || (rawMask > 63))) {
              throw new RangeError("dqf.pressure_timelapse.invertFlavorAndReach: flavorMask must be in [0..63].");
            }
            var fMask = (rawMask & 63);
            var tier0Friction = (Array.isArray(s.tier0Triggers) ? s.tier0Triggers : []);
            var tier2Assets = (Array.isArray(s.tier2WholeStock) ? s.tier2WholeStock : []);
            var ptLex = getTimelapsePack();
            var pilotLbls = ptLex.PT_FLAVOR_PILOT_LABELS_6;
            var swapLbls = ptLex.PT_BULK_CARRIER_SWAPS_6;
            var keptPilots = [];
            var carrierSwaps = [];
            for (var b = 0; b < 6; b++) {
              if (((fMask & (((1) | 0) << (b))) !== 0)) {
                keptPilots.push(pilotLbls[b]);
                if ((carrierSwaps.length < 2)) {
                  carrierSwaps.push(swapLbls[b]);
                }
              }
            }
            if ((keptPilots.length === 0)) {
              keptPilots.push(pilotLbls[0]);
              carrierSwaps.push(swapLbls[0]);
            }
            var demoteList = tier0Friction.slice(0, 3);
            var promoteList = tier2Assets.slice(0, 3);
            var wire48 = "";
            if ((r5Port && ((typeof (r5Port.encode)) === "function"))) {
              wire48 = r5Port.encode([(PILOT_BPS + fMask), ((BUFFER_BPS + (demoteList.length * 16)) + promoteList.length)]);
            }
            return { "clash180Before": 1, "clash180After": 0, "unityBudgetBps": [BULK_BPS, BUFFER_BPS, 1005, 711], "preservedPilotBps": PILOT_BPS, "keptFlavorPilots": keptPilots, "recommendedBulkCarriers": carrierSwaps, "demoteToReachTier2": demoteList, "promoteToReachTier0": promoteList, "setupCostShift": [711, 5858], "wire48": wire48 };
          }
          function verifyCompiledBrick() {
            var dChamber_s72Chamber = chamber_s72Chamber.stepBusFwd([54794158, 54794158, 54794158, 54794158]);
            var bChamber_s72Chamber = chamber_s72Chamber.stepBusRev(dChamber_s72Chamber);
            if (!DQF.deepEq(bChamber_s72Chamber, [54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_s72Chamber = false;
            try { chamber_s72Chamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_s72Chamber = ef instanceof RangeError; }
            if (!threwFuse_s72Chamber || chamber_s72Chamber.inspectBus().tripped !== 1) return false;
            if (!((classifyBandS73(20, 100) === 0))) return false;
            if (!((classifyBandS73(30, 100) === 1))) return false;
            if (!((classifyBandS73(38, 100) === 2))) return false;
            if (!((classifyBandS73(42, 100) === 3))) return false;
            var st0 = datumZoneState(7);
            var cur = st0;
            var log = [];
            var prevCmds = [];
            var days = [7, 42, 56, 119, 126];
            var blocks = [2, 7, 5, 1, 0];
            var spares = [0, 3, 1, 0, 0];
            for (var i = 0; i < days.length; i++) {
              prevCmds.push([cur.nextDayDelta, cur.nextBlocked, cur.nextDepleted]);
              var stepOut = stepZoneObservation(cur, { "dayIdx": days[i], "cadenceDays": 7, "blockedCount": blocks[i], "depletedSpares": spares[i], "capacityCount": 16 });
              cur = stepOut.state;
              log.push(stepOut.receipt);
              if (!(((Math.abs(cur.dcA) <= 310) && (Math.abs(cur.dcB) <= 204)))) return false;
            }
            if (!((log[1].coastCount === 4))) return false;
            for (var r = (log.length - 1); r >= 0; r--) {
              cur = stepZoneRev({ "state": cur, "receipt": log[r] });
              cur = { "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": cur.tickCount, "lastDayIdx": cur.lastDayIdx, "cadenceDays": cur.cadenceDays, "dcA": cur.dcA, "dcB": cur.dcB, "band": cur.band, "loadUnits": cur.loadUnits, "capUnits": cur.capUnits, "nextDayDelta": prevCmds[r][0], "nextCadenceDays": cur.nextCadenceDays, "nextBlocked": prevCmds[r][1], "nextDepleted": prevCmds[r][2], "nextCapUnits": cur.nextCapUnits };
            }
            if (!(DQF.deepEq(cur, st0))) return false;
            var hab = invertFlavorAndReach({ "flavorMask": 11, "tier0Triggers": ["counter-pastry-box", "front-shelf-soda"], "tier2WholeStock": ["cast-iron-skillet", "pickled-jalapeno-jar", "prepped-protein-bin"] });
            if (!((((hab.clash180Before === 1) && (hab.clash180After === 0)) && (hab.preservedPilotBps === 1716)))) return false;
            if (!(((hab.keptFlavorPilots.length === 3) && (hab.promoteToReachTier0.length === 3)))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_s72Chamber,
            stepBusRev: pubStepBusRev_s72Chamber,
            stepBlockFwd: pubStepBlockFwd_s72Chamber,
            stepBlockRev: pubStepBlockRev_s72Chamber,
            inspectBus: pubInspectBus_s72Chamber,
            PILOT_BPS: PILOT_BPS,
            BUFFER_BPS: BUFFER_BPS,
            BULK_BPS: BULK_BPS,
            classifyBandS73: classifyBandS73,
            datumZoneState: datumZoneState,
            stepZoneFwd: stepZoneFwd,
            stepZoneRev: stepZoneRev,
            stepZoneObservation: stepZoneObservation,
            invertFlavorAndReach: invertFlavorAndReach
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepZoneFwd,
            stepRev: stepZoneRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_pressure_timelapse);
    })();

    return DQF;
  }

  install_pressure_timelapse._dqfInstallId = "install_pressure_timelapse";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_pressure_timelapse);
  }
  if (root && root.DQF) {
    root.DQF.install_pressure_timelapse = install_pressure_timelapse;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_pressure_timelapse: install_pressure_timelapse };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
