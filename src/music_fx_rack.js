/* @dqf-generated-from src/dqf/music_fx_rack.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_fx_rack.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_fx_rack.cart.dqf
 * Bricks (1): dqf.fx_rack
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_fx_rack(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0113842:280E:080:23168";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorShr1 = _v3.floorShr1;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var euclidModV3 = _v3.euclidModV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.fx_rack",
        kind: "codec",
        requires: ["dqf.qsp_filter"],
        legacyAlias: "fxRack",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit (2048-state) zero-float Studio QSP Rack: [S78] Symplectic Quadrature Chorus & Phaser (opt-in, default Off), Band-Passed & Chord-Quenched Z[sqrt(2)] Stereo Delay (opt-in, default Off), [S44]+[S26]+[S41] Stateless Sum-Conserving Z^4 Householder Plate & Gated Room (opt-in, default Dry), 256-Sample 32x16 Block-Slope Brickwall Limiter & 32-bit FX1 Chiral16 patch healer.",
          in: "{ chorusMode: 0..3, delaySubdiv: 0..7, delayMix: 0..3, limiterMode: 0..3, routing: 0..3 }",
          out: "14-bit descriptor (8192..10239), self-healing FX1 hex seal & 48 kHz int24 stereo QSP processors",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23", "S26", "S38", "S41", "S44", "S66", "S78", "S89"],
          patch: {"prefix": "FX1", "base": 8192, "span": 2048, "fields": [["chorusMode", 2], ["delaySubdiv", 3], ["delayMix", 2], ["limiterMode", 2], ["routing", 2]]},
          guards: ["Preserve 512-slot (32x16) block-slope lookahead (LOOK = 256, HOLD = 680) so sub-bass crests never flat-top (CLASS-04).", "Use integer division by 1024 rather than 32-bit signed shifts on full-scale int24 (up to 8,388,607) delay/room accumulators (CLASS-01)."]
        },
        uiSpec: {"socketKind": "pcm_insert_int24", "title": "FX1 QSP Rack & 256-Smp Ceiling (Default Dry)", "patchPrefix": "FX1", "controls": [{"key": "chorusMode", "label": "Clean Chorus", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 0, "options": [[0, "0: Off (Dry)"], [1, "1: Studio Dimension"], [2, "2: Wide 90-deg Quad"], [3, "3: Lush Dream"]]}, {"key": "delaySubdiv", "label": "Z[sqrt(2)] Delay", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 0}, {"key": "delayMix", "label": "Delay Wet", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "limiterMode", "label": "256-Smp Limiter", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "routing", "label": "Bus Routing", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}]},
        datum: function () { return {"chorusMode": 0, "delaySubdiv": 0, "delayMix": 0, "limiterMode": 1, "routing": 0}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.fx1_plate_chamber` (alias: `plateChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_PLATECHAMBER_R = 54794158;
          var CHAMBER_PLATECHAMBER_MAX = 109588316;
          var CHAMBER_PLATECHAMBER_FUSE = 4294967295;
          function orbFwd_plateChamber_0_h4(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wx0 = bus[inOff + 0];
            var Wx1 = bus[inOff + 1];
            var Wx2 = bus[inOff + 2];
            var Wx3 = bus[inOff + 3];
            var Wt = bus[inOff + 4];
            if (Wx0 === 4294967295 || Wx0 > 109588316 || Wx1 === 4294967295 || Wx1 > 109588316 || Wx2 === 4294967295 || Wx2 > 109588316 || Wx3 === 4294967295 || Wx3 > 109588316 || Wt === 4294967295 || Wt > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              return false;
            }
            var t0 = ((Wt & 1) ^ (R & 1));
            var qHalf = cleanZero((((Wt + R) - t0)) >> 1);
            var dlt2 = ((qHalf & 1) ^ (R & 1));
            var dlt0 = (1 - dlt2);
            var dlt3 = ((Wt & 1) ^ (qHalf & 1));
            var dlt1 = (1 - dlt3);
            var sumW = (((Wx0 + Wx1) + Wx2) + Wx3);
            var h0 = cleanZero((((sumW + dlt0) - ((sumW & 1) ^ (dlt0 & 1)))) >> 1);
            var h1 = cleanZero((((sumW + dlt1) - ((sumW & 1) ^ (dlt1 & 1)))) >> 1);
            var h2 = cleanZero((((sumW + dlt2) - ((sumW & 1) ^ (dlt2 & 1)))) >> 1);
            var h3 = cleanZero((((sumW + dlt3) - ((sumW & 1) ^ (dlt3 & 1)))) >> 1);
            if (!(((((((h0 - Wx0) >= 0) && ((h0 - Wx0) <= 109588316)) && (((h1 - Wx1) >= 0) && ((h1 - Wx1) <= 109588316))) && (((h2 - Wx2) >= 0) && ((h2 - Wx2) <= 109588316))) && (((h3 - Wx3) >= 0) && ((h3 - Wx3) <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              return false;
            }
            var t0 = ((Wt & 1) ^ (R & 1));
            var qHalf = cleanZero((((Wt + R) - t0)) >> 1);
            var dlt2 = ((qHalf & 1) ^ (R & 1));
            var dlt0 = (1 - dlt2);
            var dlt3 = ((Wt & 1) ^ (qHalf & 1));
            var dlt1 = (1 - dlt3);
            var sumW = (((Wx0 + Wx1) + Wx2) + Wx3);
            var _o0 = (cleanZero((((sumW + dlt0) - ((sumW & 1) ^ (dlt0 & 1)))) >> 1) - Wx0);
            var _o1 = (cleanZero((((sumW + dlt1) - ((sumW & 1) ^ (dlt1 & 1)))) >> 1) - Wx1);
            var _o2 = (cleanZero((((sumW + dlt2) - ((sumW & 1) ^ (dlt2 & 1)))) >> 1) - Wx2);
            var _o3 = (cleanZero((((sumW + dlt3) - ((sumW & 1) ^ (dlt3 & 1)))) >> 1) - Wx3);
            var _o4 = Wt;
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
          function orbRev_plateChamber_0_h4(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wy0 = bus[outOff + 0];
            var Wy1 = bus[outOff + 1];
            var Wy2 = bus[outOff + 2];
            var Wy3 = bus[outOff + 3];
            var WtOut = bus[outOff + 4];
            if (Wy0 === 4294967295 || Wy0 > 109588316 || Wy1 === 4294967295 || Wy1 > 109588316 || Wy2 === 4294967295 || Wy2 > 109588316 || Wy3 === 4294967295 || Wy3 > 109588316 || WtOut === 4294967295 || WtOut > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              return false;
            }
            var rt0 = ((WtOut & 1) ^ (R & 1));
            var rqHalf = cleanZero((((WtOut + R) - rt0)) >> 1);
            var rdlt2 = ((rqHalf & 1) ^ (R & 1));
            var rdlt0 = (1 - rdlt2);
            var rdlt3 = ((WtOut & 1) ^ (rqHalf & 1));
            var rdlt1 = (1 - rdlt3);
            var sumY = (((Wy0 + Wy1) + Wy2) + Wy3);
            var rh0 = cleanZero((((sumY + rdlt0) - ((sumY & 1) ^ (rdlt0 & 1)))) >> 1);
            var rh1 = cleanZero((((sumY + rdlt1) - ((sumY & 1) ^ (rdlt1 & 1)))) >> 1);
            var rh2 = cleanZero((((sumY + rdlt2) - ((sumY & 1) ^ (rdlt2 & 1)))) >> 1);
            var rh3 = cleanZero((((sumY + rdlt3) - ((sumY & 1) ^ (rdlt3 & 1)))) >> 1);
            if (!(((((((rh0 - Wy0) >= 0) && ((rh0 - Wy0) <= 109588316)) && (((rh1 - Wy1) >= 0) && ((rh1 - Wy1) <= 109588316))) && (((rh2 - Wy2) >= 0) && ((rh2 - Wy2) <= 109588316))) && (((rh3 - Wy3) >= 0) && ((rh3 - Wy3) <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              return false;
            }
            var rt0 = ((WtOut & 1) ^ (R & 1));
            var rqHalf = cleanZero((((WtOut + R) - rt0)) >> 1);
            var rdlt2 = ((rqHalf & 1) ^ (R & 1));
            var rdlt0 = (1 - rdlt2);
            var rdlt3 = ((WtOut & 1) ^ (rqHalf & 1));
            var rdlt1 = (1 - rdlt3);
            var sumY = (((Wy0 + Wy1) + Wy2) + Wy3);
            var _i0 = (cleanZero((((sumY + rdlt0) - ((sumY & 1) ^ (rdlt0 & 1)))) >> 1) - Wy0);
            var _i1 = (cleanZero((((sumY + rdlt1) - ((sumY & 1) ^ (rdlt1 & 1)))) >> 1) - Wy1);
            var _i2 = (cleanZero((((sumY + rdlt2) - ((sumY & 1) ^ (rdlt2 & 1)))) >> 1) - Wy2);
            var _i3 = (cleanZero((((sumY + rdlt3) - ((sumY & 1) ^ (rdlt3 & 1)))) >> 1) - Wy3);
            var _i4 = WtOut;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX || _i3 < 0 || _i3 > RAIL_MAX || _i4 < 0 || _i4 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            bus[inOff + 3] = _i3;
            bus[inOff + 4] = _i4;
            return true;
          }
          function latchTailFuseFwd_plateChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 5; k++) bus[5 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_plateChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 5; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_plateChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 5) {
              throw new RangeError("dqf.fx_rack.plateChamber.stepBusFwd: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.fx_rack.plateChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_plateChamber(ch, 1);
                throw new RangeError("dqf.fx_rack.plateChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_plateChamber_0_h4(bus, 0, 5)) {
              latchTailFuseFwd_plateChamber(ch, 1);
              throw new RangeError("dqf.fx_rack.plateChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage h4 (OP_FWD).");
            }
            return [bus[5], bus[6], bus[7], bus[8], bus[9]];
          }
      
          function stepBusRev_plateChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 5) {
              throw new RangeError("dqf.fx_rack.plateChamber.stepBusRev: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.fx_rack.plateChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_plateChamber(ch, 0);
                throw new RangeError("dqf.fx_rack.plateChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[5 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_plateChamber_0_h4(bus, 5, 0)) {
              latchHeadFuseRev_plateChamber(ch, 0);
              throw new RangeError("dqf.fx_rack.plateChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage h4 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4]];
          }
      
          function stepSignedFwd_plateChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 5) {
              throw new RangeError("dqf.fx_rack.plateChamber.stepSignedFwd: expected 5-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.fx_rack.plateChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_plateChamber(ch, 1);
                throw new RangeError("dqf.fx_rack.plateChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_plateChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 5; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_plateChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 5) {
              throw new RangeError("dqf.fx_rack.plateChamber.stepSignedRev: expected 5-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.fx_rack.plateChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_plateChamber(ch, 0);
                throw new RangeError("dqf.fx_rack.plateChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_plateChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 5; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_plateChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.fx_rack.plateChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.fx_rack.plateChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 5 || outBuf.length < nf * 5) {
              throw new RangeError("dqf.fx_rack.plateChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 5 !== 5 && nf > 1) {
              throw new RangeError("dqf.fx_rack.plateChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (5 !== 5).");
            }
            var totIn = nf * 5;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_plateChamber(ch, 1);
                throw new RangeError("dqf.fx_rack.plateChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 5;
              for (var i = 0; i < 5; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_plateChamber_0_h4(bus, 0, 5)) {
                latchTailFuseFwd_plateChamber(ch, 1);
                throw new RangeError("dqf.fx_rack.plateChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage h4 (frame " + f + ").");
              }
              var bOut = f * 5;
              for (var j = 0; j < 5; j++) outBuf[bOut + j] = cleanZero(bus[5 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_plateChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.fx_rack.plateChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.fx_rack.plateChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 5 || inBuf.length < nf * 5) {
              throw new RangeError("dqf.fx_rack.plateChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 5 !== 5 && nf > 1) {
              throw new RangeError("dqf.fx_rack.plateChamber.stepBlockRev: in-place aliasing requires matching in/out arity (5 !== 5).");
            }
            var totOut = nf * 5;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_plateChamber(ch, 0);
                throw new RangeError("dqf.fx_rack.plateChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 5;
              for (var i = 0; i < 5; i++) bus[5 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_plateChamber_0_h4(bus, 5, 0)) {
                latchHeadFuseRev_plateChamber(ch, 0);
                throw new RangeError("dqf.fx_rack.plateChamber.stepBlockRev: [!] BREAKER fuse tripped at stage h4 (frame " + f + ").");
              }
              var bIn = f * 5;
              for (var j = 0; j < 5; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_plateChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.fx1_plate_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2], bus[3], bus[4]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158))] },
            { stage: "h4", raw: [bus[5], bus[6], bus[7], bus[8], bus[9]], delta: [(bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158)), (bus[6] === 4294967295 ? "BREAKER" : cleanZero(bus[6] - 54794158)), (bus[7] === 4294967295 ? "BREAKER" : cleanZero(bus[7] - 54794158)), (bus[8] === 4294967295 ? "BREAKER" : cleanZero(bus[8] - 54794158)), (bus[9] === 4294967295 ? "BREAKER" : cleanZero(bus[9] - 54794158))] }
              ]
            };
          }
      
          function createChamber_plateChamber() {
            var bus = new Uint32Array(10);
            for (var bi = 0; bi < 10; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_plateChamber,
              stepBusRev: pubStepBusRev_plateChamber,
              stepSignedFwd: pubStepSignedFwd_plateChamber,
              stepSignedRev: pubStepSignedRev_plateChamber,
              stepBlockFwd: pubStepBlockFwd_plateChamber,
              stepBlockRev: pubStepBlockRev_plateChamber,
              inspectBus: pubInspectBus_plateChamber
            };
          }
          function pubStepBusFwd_plateChamber(uIn) { return stepBusFwd_plateChamber(chamber_plateChamber, uIn); }
          function pubStepBusRev_plateChamber(uOut) { return stepBusRev_plateChamber(chamber_plateChamber, uOut); }
          function pubStepSignedFwd_plateChamber(sIn) { return stepSignedFwd_plateChamber(chamber_plateChamber, sIn); }
          function pubStepSignedRev_plateChamber(sOut) { return stepSignedRev_plateChamber(chamber_plateChamber, sOut); }
          function pubStepBlockFwd_plateChamber(inB, outB, nf) { return stepBlockFwd_plateChamber(chamber_plateChamber, inB, outB, nf); }
          function pubStepBlockRev_plateChamber(outB, inB, nf) { return stepBlockRev_plateChamber(chamber_plateChamber, outB, inB, nf); }
          function pubInspectBus_plateChamber() { return inspectBus_plateChamber(chamber_plateChamber); }
          var chamber_plateChamber = createChamber_plateChamber();
          var dspPort = ports["dqf.qsp_filter"];
          var ROSETTA_S17_MOD = 2378;
          var ROSETTA_S17_STEP_FWD = 985;
          var ROSETTA_S17_STEP_REV = 1393;
          var ROSETTA_S17_WORD_LEN = 239;
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          var ROSETTA_S26_COMB40 = [3374, 1394];
          var ROSETTA_S26_COMB120 = [2892, 1201];
          /* Rosetta clause bound: S78.ZeroFloor_L01Rotor24 */
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var LOOK = 256;
          var S26_PLATE_CAVITIES_4 = [226, 416, 626, 761];
          var FX_DELAY_RATIOS_8 = [[0, 1], [17, 48], [3, 4], [1, 1], [17, 12], [3, 2], [7, 4], [2, 1]];
          var FX_PRESETS_6 = [{"id": "studio_pocket", "title": "Studio Pocket (Dim Chorus Keys + 3:2 Ducked Delay + Punch Limiter)", "chorusMode": 1, "delaySubdiv": 5, "delayMix": 1, "limiterMode": 2, "routing": 1}, {"id": "silver_solo", "title": "17:12 Silver Solo (Tri-Chorus + Silver Cross-Echo + Punch Limiter)", "chorusMode": 2, "delaySubdiv": 4, "delayMix": 2, "limiterMode": 2, "routing": 1}, {"id": "lush_cathedral", "title": "Lush Suitcase Cathedral (Swirl Chorus + 7:4 Wide Echo + Glue)", "chorusMode": 3, "delaySubdiv": 6, "delayMix": 3, "limiterMode": 2, "routing": 2}, {"id": "tight_slap_arena", "title": "24:17 Rock Slap & Arena Wall (Subtle Chorus + Slap + Wall Limiter)", "chorusMode": 1, "delaySubdiv": 1, "delayMix": 1, "limiterMode": 3, "routing": 0}, {"id": "transparent_master", "title": "Transparent Master Only (Dry Bus + 256-Sample Lookahead Ceiling)", "chorusMode": 0, "delaySubdiv": 0, "delayMix": 0, "limiterMode": 1, "routing": 0}, {"id": "bypass_fx", "title": "Bypass All FX (Legacy Peak Normalization)", "chorusMode": 0, "delaySubdiv": 0, "delayMix": 0, "limiterMode": 0, "routing": 0}];
          var FX1_ALLOWED_KEYS = {"code": 1, "id": 1, "title": 1, "chorusMode": 1, "delaySubdiv": 1, "delayMix": 1, "limiterMode": 1, "routing": 1};
          function triWave16384Fx(phase14) {
            /* @dqf:L106 [= MESH] */
            var p = (phase14 & 16383);
            if ((p < 4096)) {
              return (((p - (p & 3)) / 4) || 0);
            }
            if ((p < 12288)) {
              return (1024 - floorDivPow2V3((p - 4096), 4));
            }
            return ((-1024) + floorDivPow2V3((p - 12288), 4));
          }
          function gcdIntFx(aIn, bIn) {
            /* @dqf:L115 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc(aIn)));
            var b = Math.abs(cleanZero(Math.trunc(bIn)));
            var _wbCap_1 = 128, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return ((a === 0) ? 1 : a);
          }
          function foldOctaveRatioFx(numIn, denIn) {
            /* @dqf:L128 [= MESH] */
            var num = Math.abs(cleanZero(Math.trunc(numIn)));
            var den = Math.abs(cleanZero(Math.trunc(denIn)));
            if (((num === 0) || (den === 0))) {
              return [0, 1];
            }
            var _wbCap_2 = 64, _wbCnt_2 = 0;
            while ((num < den)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              num = (num * 2);
            }
            var _wbCap_3 = 64, _wbCnt_3 = 0;
            while ((num >= (2 * den))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              den = (den * 2);
            }
            var g = gcdIntFx(num, den);
            return [truncDivV3(num, g), truncDivV3(den, g)];
          }
          function centsTenthsFromRatioFx(numIn, denIn) {
            /* @dqf:L140 [= MESH] */
            var f = foldOctaveRatioFx(numIn, denIn);
            if (((f[0] === 0) || (f[0] === f[1]))) {
              return 0;
            }
            var x = truncDivV3((f[0] * 65536), f[1]);
            var bits = 0;
            for (var i = 0; i < 14; i++) {
              x = cleanZero(Math.trunc(((x * x)) / 65536));
              bits = (bits * 2);
              if ((x >= 131072)) {
                x = cleanZero(Math.trunc((x) / 2));
                bits = (bits + 1);
              }
            }
            return cleanZero(Math.trunc((((bits * 12000) + 8192)) / 16384));
          }
          function checkFxFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L158 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("FX1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.fx_rack.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeFx12(spec) {
            /* @dqf:L171 [= MESH] */
            if (((typeof (spec)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(spec, "FX1.encode");
              if (((cNum < 8192) || (cNum >= 10240))) {
                throw new RangeError(("dqf.fx_rack.encode: invalid descriptor " + cNum));
              }
              return cleanZero(cNum);
            }
            if (((spec === undefined) || (spec === null))) {
              return cleanZero((8192 | (((1) | 0) << (7))));
            }
            if ((((typeof (spec)) !== "object") || Array.isArray(spec))) {
              throw new TypeError("dqf.fx_rack.encode: expected FX1 spec object or integer code");
            }
            var ks = Object.keys(spec);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(FX1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.fx_rack.encode: unknown FX1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(spec, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(spec.code, "FX1.encode.code");
              if (((cOnly < 8192) || (cOnly >= 10240))) {
                throw new RangeError(("dqf.fx_rack.encode: invalid descriptor " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var ch = checkFxFieldInt(spec, "chorusMode", 0, 3);
            var ds = checkFxFieldInt(spec, "delaySubdiv", 0, 7);
            var dm = checkFxFieldInt(spec, "delayMix", 0, 3);
            var lm = checkFxFieldInt(spec, "limiterMode", 1, 3);
            var rt = checkFxFieldInt(spec, "routing", 0, 3);
            return cleanZero((((((8192 | ch) | (((ds) | 0) << (2))) | (((dm) | 0) << (5))) | (((lm) | 0) << (7))) | (((rt) | 0) << (9))));
          }
          function decodeFx12(codeIn) {
            /* @dqf:L208 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "FX1.decode");
            if (((w < 8192) || (w >= 10240))) {
              throw new RangeError(("dqf.fx_rack: invalid descriptor " + w));
            }
            return { "code": w, "chorusMode": (w & 3), "delaySubdiv": ((((w) >>> 0) >>> (2)) & 7), "delayMix": ((((w) >>> 0) >>> (5)) & 3), "limiterMode": ((((w) >>> 0) >>> (7)) & 3), "routing": ((((w) >>> 0) >>> (9)) & 3) };
          }
          function crc16Fx1(b0, b1) {
            /* @dqf:L225 [= MESH] */
            var crc = 65535;
            var arr = [(b0 & 255), (b1 & 255)];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((arr[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc ^ 32897) & 65535);
          }
          function byteToHex2Fx(v) {
            /* @dqf:L243 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function stripHexOnlyFx(s) {
            /* @dqf:L250 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)))) {
                out = (out + s.charAt(i));
              }
            }
            return out;
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L263 [= MESH] */
            var w = (((typeof (codeOrSpec)) === "number") ? encodeFx12(codeOrSpec) : encodeFx12(codeOrSpec));
            decodeFx12(w);
            var b0 = ((((w) >>> 0) >>> (8)) & 255);
            var b1 = (w & 255);
            var tag = crc16Fx1(b0, b1);
            return (((("FX1" + byteToHex2Fx(b0)) + byteToHex2Fx(b1)) + byteToHex2Fx(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Fx((tag & 255)));
          }
          function validFxBytes4(b) {
            /* @dqf:L278 [= MESH] */
            var wChk = ((((b[0]) | 0) << (8)) | b[1]);
            if (((wChk < 8192) || (wChk >= 10240))) {
              return false;
            }
            return (crc16Fx1(b[0], b[1]) === ((((b[2]) | 0) << (8)) | b[3]));
          }
          function unpackAndHealPatchHex(hexStr) {
            /* @dqf:L288 [= MESH] */
            if (((typeof (hexStr)) !== "string")) {
              throw new TypeError("FX1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var up = hexStr.trim().toUpperCase();
            if ((up.slice(0, 3) === "FX1")) {
              up = up.slice(3);
            } else {
              if ((((((up.length >= 3) && (up.charCodeAt(0) >= 65)) && (up.charCodeAt(0) <= 90)) && (up.charCodeAt(1) >= 65)) && (up.charCodeAt(1) <= 90))) {
                throw new RangeError("dqf.fx_rack: foreign prefix on FX1 wire.");
              }
            }
            var clean = stripHexOnlyFx(up);
            if ((clean.length !== 8)) {
              throw new RangeError("dqf.fx_rack: expected 8 hex digits after FX1.");
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!validFxBytes4(buf))) {
              for (var bit = 0; bit < 32; bit++) {
                if ((healedBit < 0)) {
                  var bIdx = (((bit) >>> 0) >>> (3));
                  var m = (((1) | 0) << ((7 - (bit & 7))));
                  buf[bIdx] = (buf[bIdx] ^ m);
                  if (validFxBytes4(buf)) {
                    healedBit = bit;
                  } else {
                    buf[bIdx] = (buf[bIdx] ^ m);
                  }
                }
              }
              if ((healedBit < 0)) {
                throw new RangeError("dqf.fx_rack: unrecoverable >1-bit FX1 fault.");
              }
            }
            var wOk = ((((buf[0]) | 0) << (8)) | buf[1]);
            var decFx = decodeFx12(wOk);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": wOk, "spec": decFx, "decoded": decFx, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(wOk) };
          }
          function decodeFxPrimary(codeOrHex) {
            /* @dqf:L343 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeFx12(codeOrHex);
          }
          function stepS89PoleInto(xIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L352 [+ TORQUE] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            var lp = lpArr[slot];
            var r = remArr[slot];
            var alpha = clampIntV3(cleanZero(Math.trunc((alphaIn || 0))), 0, 1024);
            var e = (x - lp);
            var eH = (((e - (e & 1023)) / 1024) || 0);
            var eL = (e - (eH * 1024));
            var s = ((alpha * eL) + r);
            var qL = (((s - (s & 1023)) / 1024) || 0);
            remArr[slot] = cleanZero((s - (qL * 1024)));
            lpArr[slot] = cleanZero(((lp + (alpha * eH)) + qL));
            return cleanZero(e);
          }
          function stepS89PoleRevInto(eIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L369 [+ TORQUE] */
            var e = cleanZero(Math.trunc((eIn || 0)));
            var lpOut = lpArr[slot];
            var rOut = remArr[slot];
            var alpha = clampIntV3(cleanZero(Math.trunc((alphaIn || 0))), 0, 1024);
            var eH = (((e - (e & 1023)) / 1024) || 0);
            var eL = (e - (eH * 1024));
            var pL = (alpha * eL);
            var qL = floorDivPow2V3(((pL + 1023) - rOut), 1024);
            remArr[slot] = cleanZero((((qL * 1024) + rOut) - pL));
            var lpPrev = ((lpOut - (alpha * eH)) - qL);
            lpArr[slot] = cleanZero(lpPrev);
            return cleanZero((lpPrev + e));
          }
          function processChorusStereoInt24(bufL, bufR, chorusModeIn, optBypassMap) {
            /* @dqf:L386 [= MESH] */
            var mode = clampIntV3(cleanZero(Math.trunc((chorusModeIn || 0))), 0, 3);
            var n = (bufL ? bufL.length : 0);
            if (((mode === 0) || (n === 0))) {
              return false;
            }
            var hasBypass = Boolean((optBypassMap && (optBypassMap.length > 0)));
            var ringL = new Int32Array(2048);
            var ringR = new Int32Array(2048);
            var wPtr = 0;
            var rotX20 = 1048576;
            var rotY20 = 0;
            var rotSh = ((mode === 1) ? 14 : ((mode === 2) ? 13 : 12));
            var depthQ6 = ((mode === 1) ? (6 * 64) : ((mode === 2) ? (10 * 64) : (15 * 64)));
            var wetQ10 = ((mode === 1) ? 176 : ((mode === 2) ? 244 : 312));
            var choLp = [0, 0];
            var choRem = [0, 0];
            var lpCut = ((mode === 3) ? 340 : 430);
            var baseLQ6 = (288 * 64);
            var baseRQ6 = (376 * 64);
            var choEnv10 = ((hasBypass && optBypassMap[0]) ? 0 : 1024);
            for (var i = 0; i < n; i++) {
              var inL = (bufL[i] || 0);
              var inR = (bufR[i] || 0);
              ringL[wPtr] = inL;
              ringR[wPtr] = inR;
              var bypassHere = (hasBypass && Boolean(optBypassMap[Math.min((optBypassMap.length - 1), (((i) >>> 0) >>> (6)))]));
              if (bypassHere) {
                if ((choEnv10 > 0)) {
                  choEnv10 = Math.max(0, (choEnv10 - 1));
                }
              } else {
                if (((choEnv10 < 1024) && ((i & 1) === 0))) {
                  choEnv10 = (choEnv10 + 1);
                }
              }
              if ((choEnv10 !== 0)) {
                var sSin = clampIntV3((((rotY20 - (rotY20 & 1023)) / 1024) || 0), (-1024), 1024);
                var sCos = clampIntV3((((rotX20 - (rotX20 & 1023)) / 1024) || 0), (-1024), 1024);
                var modLQ6 = floorDivPow2V3((sSin * depthQ6), 1024);
                var modRQ6 = floorDivPow2V3((sCos * depthQ6), 1024);
                var offL1 = (baseLQ6 + modLQ6);
                var dL1 = (((offL1 - (offL1 & 63)) / 64) || 0);
                var fL1 = (offL1 & 63);
                var a0L = ringL[(((wPtr - dL1) + 2048) & 2047)];
                var a1L = ringL[((((wPtr - dL1) - 1) + 2048) & 2047)];
                var tapL = (a0L + cleanZero(Math.trunc((((a1L - a0L) * fL1)) / 64)));
                var offR1 = (baseRQ6 + modRQ6);
                var dR1 = (((offR1 - (offR1 & 63)) / 64) || 0);
                var fR1 = (offR1 & 63);
                var a0R = ringR[(((wPtr - dR1) + 2048) & 2047)];
                var a1R = ringR[((((wPtr - dR1) - 1) + 2048) & 2047)];
                var tapR = (a0R + cleanZero(Math.trunc((((a1R - a0R) * fR1)) / 64)));
                if ((mode >= 2)) {
                  var offL2 = (baseRQ6 - modLQ6);
                  var dL2 = (((offL2 - (offL2 & 63)) / 64) || 0);
                  var fL2 = (offL2 & 63);
                  var b0L = ringL[(((wPtr - dL2) + 2048) & 2047)];
                  var b1L = ringL[((((wPtr - dL2) - 1) + 2048) & 2047)];
                  var tapL2 = (b0L + cleanZero(Math.trunc((((b1L - b0L) * fL2)) / 64)));
                  var offR2 = (baseLQ6 - modRQ6);
                  var dR2 = (((offR2 - (offR2 & 63)) / 64) || 0);
                  var fR2 = (offR2 & 63);
                  var b0R = ringR[(((wPtr - dR2) + 2048) & 2047)];
                  var b1R = ringR[((((wPtr - dR2) - 1) + 2048) & 2047)];
                  var tapR2 = (b0R + cleanZero(Math.trunc((((b1R - b0R) * fR2)) / 64)));
                  tapL = floorShr1((tapL + tapL2));
                  tapR = floorShr1((tapR + tapR2));
                }
                stepS89PoleInto(tapL, choLp, choRem, 0, lpCut);
                stepS89PoleInto(tapR, choLp, choRem, 1, lpCut);
                var lpWetL = choLp[0];
                var lpWetR = choLp[1];
                var dimL = (lpWetL - (((lpWetR - (lpWetR & 3)) / 4) || 0));
                var dimR = (lpWetR - (((lpWetL - (lpWetL & 3)) / 4) || 0));
                var effWet = floorDivPow2V3((wetQ10 * choEnv10), 1024);
                var effDry = (1024 - (((effWet - (effWet & 3)) / 4) || 0));
                bufL[i] = cleanZero(Math.trunc((((inL * effDry) + (dimL * effWet))) / 1024));
                bufR[i] = cleanZero(Math.trunc((((inR * effDry) + (dimR * effWet))) / 1024));
              }
              wPtr = ((wPtr + 1) & 2047);
              rotX20 = (rotX20 - (((rotY20) | 0) >> (rotSh)));
              rotY20 = (rotY20 + (((rotX20) | 0) >> (rotSh)));
            }
            return true;
          }
          function processPhaserStereoInt24(bufL, bufR, phaserModeIn, optGateMap) {
            /* @dqf:L469 [= MESH] */
            var mode = clampIntV3(cleanZero(Math.trunc((phaserModeIn || 0))), 0, 3);
            var n = (bufL ? bufL.length : 0);
            if (((mode === 0) || (n === 0))) {
              return false;
            }
            var dspOps = dspPort.ops;
            var hasGate = Boolean((optGateMap && (optGateMap.length > 0)));
            var stages = ((mode === 1) ? 4 : 6);
            var rotShP = ((mode === 1) ? 10 : ((mode === 2) ? 9 : 11));
            var fbQ10 = ((mode === 1) ? 104 : ((mode === 2) ? 148 : 132));
            var wetQ10 = ((mode === 1) ? 176 : ((mode === 2) ? 220 : 244));
            var stXL = new Int32Array(6);
            var stYL = new Int32Array(6);
            var stXR = new Int32Array(6);
            var stYR = new Int32Array(6);
            var fbL = 0;
            var fbR = 0;
            var dcFbL = 0;
            var dcFbR = 0;
            var rotPX20 = 1048576;
            var rotPY20 = 0;
            var aLQ14 = 13200;
            var aRQ14 = 12100;
            var gateEnv10 = (hasGate ? (optGateMap[0] ? 1024 : 0) : 1024);
            for (var i = 0; i < n; i++) {
              var wantOpen = (hasGate ? Boolean(optGateMap[Math.min((optGateMap.length - 1), (((i) >>> 0) >>> (6)))]) : true);
              if (wantOpen) {
                if (((gateEnv10 < 1024) && ((i & 1) === 0))) {
                  gateEnv10 = (gateEnv10 + 1);
                }
              } else {
                if ((gateEnv10 > 0)) {
                  gateEnv10 = Math.max(0, (gateEnv10 - 2));
                }
              }
              if (((i & 15) === 0)) {
                rotPX20 = (rotPX20 - (((rotPY20) | 0) >> (rotShP)));
                rotPY20 = (rotPY20 + (((rotPX20) | 0) >> (rotShP)));
                var uL10 = floorShr1((clampIntV3((((rotPY20 - (rotPY20 & 1023)) / 1024) || 0), (-1024), 1024) + 1024));
                var uR10 = floorShr1((clampIntV3((((rotPX20 - (rotPX20 & 1023)) / 1024) || 0), (-1024), 1024) + 1024));
                var sqL10 = floorDivPow2V3((uL10 * uL10), 1024);
                var sqR10 = floorDivPow2V3((uR10 * uR10), 1024);
                aLQ14 = (14480 - cleanZero(Math.trunc(((sqL10 * 4280)) / 1024)));
                aRQ14 = (14480 - cleanZero(Math.trunc(((sqR10 * 4280)) / 1024)));
              }
              var inL = (bufL[i] || 0);
              var inR = (bufR[i] || 0);
              var effFb10 = floorDivPow2V3((fbQ10 * gateEnv10), 1024);
              var xL = clampIntV3((inL + cleanZero(Math.trunc(((fbL * effFb10)) / 1024))), (-14000000), 14000000);
              var xR = clampIntV3((inR + cleanZero(Math.trunc(((fbR * effFb10)) / 1024))), (-14000000), 14000000);
              for (var s = 0; s < stages; s++) {
                var yL = (cleanZero(Math.trunc((((stYL[s] - xL) * aLQ14)) / 16384)) + stXL[s]);
                stXL[s] = xL;
                stYL[s] = yL;
                xL = yL;
                var yR = (cleanZero(Math.trunc((((stYR[s] - xR) * aRQ14)) / 16384)) + stXR[s]);
                stXR[s] = xR;
                stYR[s] = yR;
                xR = yR;
              }
              var dcL = dspOps.stepDcBlockQ18(xL, dcFbL);
              var dcR = dspOps.stepDcBlockQ18(xR, dcFbR);
              dcFbL = dcL[1];
              dcFbR = dcR[1];
              fbL = dcL[0];
              fbR = dcR[0];
              if ((gateEnv10 > 0)) {
                var effWet = floorDivPow2V3((wetQ10 * gateEnv10), 1024);
                var effDry = (1024 - cleanZero(Math.trunc(((effWet * 380)) / 1024)));
                bufL[i] = cleanZero(Math.trunc((((inL * effDry) + (fbL * effWet))) / 1024));
                bufR[i] = cleanZero(Math.trunc((((inR * effDry) + (fbR * effWet))) / 1024));
              }
            }
            return true;
          }
          function circCentsDistFx(a, b) {
            /* @dqf:L542 [= MESH] */
            var d = (Math.abs((cleanZero(Math.trunc(a)) - cleanZero(Math.trunc(b)))) % 12000);
            return ((d > 6000) ? (12000 - d) : d);
          }
          function isConsonantIntervalTenths(d) {
            /* @dqf:L549 [= MESH] */
            return (((d <= 360) || ((d >= 2620) && (d <= 4260))) || ((d >= 4680) && (d <= 5320)));
          }
          function chordStageToCentsArrayFx(chStage) {
            /* @dqf:L555 [= MESH] */
            var cs = (chStage || { "rootNum": 1, "rootDen": 1, "minor": false });
            var rNum = (cs.rootNum || 1);
            var rDen = (cs.rootDen || 1);
            var ivs = ((Array.isArray(cs.intervals) && (cs.intervals.length > 0)) ? cs.intervals : (cs.minor ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]]));
            var out = new Int32Array(ivs.length);
            for (var k = 0; k < ivs.length; k++) {
              out[k] = centsTenthsFromRatioFx((rNum * ivs[k][0]), (rDen * ivs[k][1]));
            }
            return out;
          }
          function buildDelayHarmonicMap(totalSamplesIn, noteSpansIn, chordSpansIn) {
            /* @dqf:L571 [= MESH] */
            var tot = Math.max(1, cleanZero(Math.trunc((totalSamplesIn || 1))));
            var fShift = 8;
            var nFrames = ((((tot) >>> 0) >>> (fShift)) + 2);
            var leadCents = new Int16Array(nFrames);
            var leadHarmCents = new Int16Array(nFrames);
            var feedAllow = new Uint8Array(nFrames);
            var chordIdx = new Int16Array(nFrames);
            for (var f = 0; f < nFrames; f++) {
              leadCents[f] = (-1);
              leadHarmCents[f] = (-1);
            }
            var baseMaj3 = new Int32Array(3);
            baseMaj3[0] = 0;
            baseMaj3[1] = 3863;
            baseMaj3[2] = 7020;
            var chordTonesList = [baseMaj3];
            if (Array.isArray(chordSpansIn)) {
              for (var ci = 0; ci < chordSpansIn.length; ci++) {
                var cs = chordSpansIn[ci];
                if (cs) {
                  var cSlot = chordTonesList.length;
                  chordTonesList.push(chordStageToCentsArrayFx(cs.chordStage));
                  var cf0 = Math.max(0, (((cleanZero(Math.trunc((cs.startSample || 0)))) >>> 0) >>> (fShift)));
                  var cf1 = Math.min((nFrames - 1), Math.max(cf0, (((Math.max(0, cleanZero(Math.trunc(((cs.endSample || 0) - 1))))) >>> 0) >>> (fShift))));
                  for (var cf = cf0; cf <= cf1; cf++) {
                    chordIdx[cf] = cSlot;
                  }
                }
              }
            }
            if (Array.isArray(noteSpansIn)) {
              for (var ni = 0; ni < noteSpansIn.length; ni++) {
                var ns = noteSpansIn[ni];
                if (ns) {
                  var nf0 = Math.max(0, (((cleanZero(Math.trunc((ns.startSample || 0)))) >>> 0) >>> (fShift)));
                  var nf1 = Math.min((nFrames - 1), Math.max(nf0, (((Math.max(0, cleanZero(Math.trunc(((ns.endSample || 0) - 1))))) >>> 0) >>> (fShift))));
                  var pVal = (ns.chugLock ? (-2) : (((cleanZero(Math.trunc((ns.centsTenths || 0))) % 12000) + 12000) % 12000));
                  var allowFeedBit = (((!ns.chugLock) && (!ns.skipFeed)) ? 1 : 0);
                  var hVal = ((((ns.harmCentsTenths !== undefined) && (ns.harmCentsTenths >= 0)) && (!ns.chugLock)) ? (((cleanZero(Math.trunc(ns.harmCentsTenths)) % 12000) + 12000) % 12000) : (-1));
                  for (var nf = nf0; nf <= nf1; nf++) {
                    leadCents[nf] = pVal;
                    feedAllow[nf] = allowFeedBit;
                    if ((hVal >= 0)) {
                      leadHarmCents[nf] = hVal;
                    }
                  }
                }
              }
            }
            return { "frameShift": fShift, "leadCents": leadCents, "leadHarmCents": leadHarmCents, "feedAllow": feedAllow, "chordIdx": chordIdx, "chordTonesList": chordTonesList };
          }
          function evalEchoConsonanceGate10(echoPitch, curLead, curLeadHarm, curChordTones) {
            /* @dqf:L633 [= MESH] */
            if (((echoPitch < 0) || (curLead === (-2)))) {
              return 0;
            }
            var isChordMember = false;
            if (curChordTones) {
              for (var m = 0; m < curChordTones.length; m++) {
                if ((circCentsDistFx(echoPitch, curChordTones[m]) <= 220)) {
                  isChordMember = true;
                }
              }
              if ((!isChordMember)) {
                for (var t = 0; t < curChordTones.length; t++) {
                  var dc = circCentsDistFx(echoPitch, curChordTones[t]);
                  if ((((dc >= 550) && (dc <= 1550)) || (dc >= 5550))) {
                    return 0;
                  }
                }
              }
            }
            if ((curLead < 0)) {
              return (isChordMember ? 1024 : 760);
            }
            var dLead = circCentsDistFx(echoPitch, curLead);
            if ((((dLead >= 550) && (dLead <= 1550)) || (dLead >= 5550))) {
              return 0;
            }
            if ((curLeadHarm >= 0)) {
              var dHarm = circCentsDistFx(echoPitch, curLeadHarm);
              if ((((dHarm >= 550) && (dHarm <= 1550)) || (dHarm >= 5550))) {
                return 0;
              }
            }
            return ((dLead <= 360) ? 520 : 700);
          }
          function processDelayStereoInt24(bufL, bufR, subdivIdxIn, mixIdxIn, pulseSamplesIn, optChordChangeSamples, optHarmonicMap) {
            /* @dqf:L663 [= MESH] */
            var subdiv = clampIntV3(cleanZero(Math.trunc((subdivIdxIn || 0))), 0, 7);
            var n = (bufL ? bufL.length : 0);
            if (((subdiv === 0) || (n === 0))) {
              return false;
            }
            var dspOps = dspPort.ops;
            var mixIdx = clampIntV3(((mixIdxIn === undefined) ? 1 : cleanZero(Math.trunc(mixIdxIn))), 0, 3);
            var pulseS = Math.max(1200, cleanZero(Math.trunc((pulseSamplesIn || 12000))));
            var rat = (FX_DELAY_RATIOS_8[subdiv] || [3, 2]);
            var dlyL = clampIntV3(truncDivV3((pulseS * rat[0]), rat[1]), 960, 96000);
            var dlyR = clampIntV3((dlyL + 23), 983, 96023);
            var ringL = new Int32Array(dlyL);
            var ringR = new Int32Array(dlyR);
            var hMap = (((optHarmonicMap && optHarmonicMap.leadCents) && optHarmonicMap.chordTonesList) ? optHarmonicMap : null);
            var pitchRingL = (hMap ? new Int16Array(dlyL) : null);
            var pitchRingR = (hMap ? new Int16Array(dlyR) : null);
            if (pitchRingL) {
              for (var piL = 0; piL < dlyL; piL++) {
                pitchRingL[piL] = (-1);
              }
              for (var piR = 0; piR < dlyR; piR++) {
                pitchRingR[piR] = (-1);
              }
            }
            var ptrL = 0;
            var ptrR = 0;
            var fbBps = ((mixIdx === 0) ? 1650 : ((mixIdx === 1) ? 2350 : ((mixIdx === 2) ? 3150 : 3950)));
            var wetBps = ((mixIdx === 0) ? 950 : ((mixIdx === 1) ? 1450 : ((mixIdx === 2) ? 2100 : 2850)));
            var cutQ10 = ((mixIdx === 0) ? 248 : ((mixIdx === 1) ? 216 : ((mixIdx === 2) ? 188 : 164)));
            var chList = ((optChordChangeSamples && (optChordChangeSamples.length > 0)) ? optChordChangeSamples : null);
            var chLen = (chList ? chList.length : 0);
            var chPtr = 0;
            var dlyLp = [0, 0, 0, 0, 0];
            var dlyRem = [0, 0, 0, 0, 0];
            var dcAccL = 0;
            var dcAccR = 0;
            var feedGate10 = (hMap ? 0 : 1024);
            var targetFeed10 = 1024;
            var wetGateL10 = (hMap ? 0 : 1024);
            var targetWetL10 = 1024;
            var wetGateR10 = (hMap ? 0 : 1024);
            var targetWetR10 = 1024;
            var curLeadNow = (-1);
            var curLeadHarmNow = (-1);
            var lastActivePitch = (-1);
            var curChordNow = (hMap ? hMap.chordTonesList[0] : null);
            var fMaxIdx = (hMap ? (hMap.leadCents.length - 1) : 0);
            var fShift = (hMap ? hMap.frameShift : 8);
            for (var i = 0; i < n; i++) {
              var dryL = (bufL[i] || 0);
              var dryR = (bufR[i] || 0);
              var magIn = Math.max(Math.abs(dryL), Math.abs(dryR));
              if ((magIn > dlyLp[0])) {
                stepS89PoleInto(magIn, dlyLp, dlyRem, 0, 64);
              } else {
                dlyLp[0] = (dlyLp[0] - cleanZero(Math.trunc((dlyLp[0]) / 16384)));
                dlyRem[0] = 0;
              }
              var envIn = dlyLp[0];
              var rawEchoR = ringL[ptrL];
              var rawEchoL = ringR[ptrR];
              var echoPitchForR = (pitchRingL ? pitchRingL[ptrL] : (-1));
              var echoPitchForL = (pitchRingR ? pitchRingR[ptrR] : (-1));
              stepS89PoleInto(rawEchoR, dlyLp, dlyRem, 1, cutQ10);
              stepS89PoleInto(rawEchoL, dlyLp, dlyRem, 2, cutQ10);
              stepS89PoleInto(dlyLp[1], dlyLp, dlyRem, 3, 54);
              stepS89PoleInto(dlyLp[2], dlyLp, dlyRem, 4, 54);
              var bandEchoR = (dlyLp[1] - dlyLp[3]);
              var bandEchoL = (dlyLp[2] - dlyLp[4]);
              var dcOutR = dspOps.stepDcBlockQ18(bandEchoR, dcAccR);
              var dcOutL = dspOps.stepDcBlockQ18(bandEchoL, dcAccL);
              dcAccR = dcOutR[1];
              dcAccL = dcOutL[1];
              var cleanEchoR = dcOutR[0];
              var cleanEchoL = dcOutL[0];
              if (hMap) {
                if (((i & 31) === 0)) {
                  var fIdx = (((i) >>> 0) >>> (fShift));
                  if ((fIdx > fMaxIdx)) {
                    fIdx = fMaxIdx;
                  }
                  curLeadNow = hMap.leadCents[fIdx];
                  curLeadHarmNow = hMap.leadHarmCents[fIdx];
                  curChordNow = hMap.chordTonesList[hMap.chordIdx[fIdx]];
                  var allowNow = ((!hMap.feedAllow) || (hMap.feedAllow[fIdx] === 1));
                  if (((curLeadNow >= 0) && allowNow)) {
                    lastActivePitch = curLeadNow;
                  } else {
                    if (((curLeadNow === (-2)) || (envIn < 24000))) {
                      lastActivePitch = (-1);
                    }
                  }
                  targetFeed10 = (((curLeadNow === (-2)) || ((curLeadNow >= 0) && (!allowNow))) ? 0 : ((curLeadNow < 0) ? 0 : 1024));
                }
                targetWetR10 = evalEchoConsonanceGate10(echoPitchForR, curLeadNow, curLeadHarmNow, curChordNow);
                targetWetL10 = evalEchoConsonanceGate10(echoPitchForL, curLeadNow, curLeadHarmNow, curChordNow);
                if ((feedGate10 < targetFeed10)) {
                  feedGate10 = Math.min(targetFeed10, (feedGate10 + 8));
                } else {
                  if ((feedGate10 > targetFeed10)) {
                    feedGate10 = Math.max(targetFeed10, (feedGate10 - 6));
                  }
                }
                if ((wetGateR10 < targetWetR10)) {
                  wetGateR10 = Math.min(targetWetR10, (wetGateR10 + 8));
                } else {
                  if ((wetGateR10 > targetWetR10)) {
                    wetGateR10 = Math.max(targetWetR10, (wetGateR10 - 5));
                  }
                }
                if ((wetGateL10 < targetWetL10)) {
                  wetGateL10 = Math.min(targetWetL10, (wetGateL10 + 8));
                } else {
                  if ((wetGateL10 > targetWetL10)) {
                    wetGateL10 = Math.max(targetWetL10, (wetGateL10 - 5));
                  }
                }
              }
              var effWetBps = wetBps;
              var inFeedScale10 = 1024;
              if ((envIn > 120000)) {
                effWetBps = Math.max(cleanZero(Math.trunc(((wetBps * 22)) / 100)), truncDivV3((wetBps * 520000), (400000 + envIn)));
                inFeedScale10 = Math.max(480, truncDivV3((1024 * 720000), (560000 + envIn)));
              }
              var effFbBps = fbBps;
              if (chList) {
                var _wbCap_4 = 512, _wbCnt_4 = 0;
                while ((((chPtr + 1) < chLen) && (i > (chList[chPtr] + 1400)))) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  chPtr = (chPtr + 1);
                }
                var chSamp = chList[chPtr];
                if (((i >= (chSamp - 256)) && (i <= (chSamp + 1400)))) {
                  effFbBps = cleanZero(Math.trunc(((fbBps * 35)) / 100));
                  if ((!hMap)) {
                    effWetBps = cleanZero(Math.trunc(((effWetBps * 45)) / 100));
                  }
                }
              }
              var effInScale10 = cleanZero(Math.trunc(((inFeedScale10 * feedGate10)) / 1024));
              var monoSeed = cleanZero(Math.trunc(((cleanZero(Math.trunc((((dryL * 640) + (dryR * 384))) / 1024)) * effInScale10)) / 1024));
              var rSeed = cleanZero(Math.trunc(((cleanZero(Math.trunc(((dryR * 300)) / 1024)) * effInScale10)) / 1024));
              var effFbL = cleanZero(Math.trunc(((effFbBps * wetGateL10)) / 1024));
              var effFbR = cleanZero(Math.trunc(((effFbBps * wetGateR10)) / 1024));
              var recircL = cleanZero(Math.trunc(((cleanEchoL * effFbL)) / 10000));
              var recircR = cleanZero(Math.trunc(((cleanZero(Math.trunc(((cleanEchoR * effFbR)) / 10000)) * 88)) / 100));
              if (pitchRingL) {
                if ((((Math.abs(monoSeed) >= Math.abs(recircL)) && (Math.abs(monoSeed) > 8000)) && (lastActivePitch >= 0))) {
                  pitchRingL[ptrL] = lastActivePitch;
                } else {
                  if ((((Math.abs(recircL) > 6000) && (echoPitchForL >= 0)) && (wetGateL10 > 96))) {
                    pitchRingL[ptrL] = echoPitchForL;
                  } else {
                    pitchRingL[ptrL] = (-1);
                  }
                }
                if ((((Math.abs(rSeed) >= Math.abs(recircR)) && (Math.abs(rSeed) > 8000)) && (lastActivePitch >= 0))) {
                  pitchRingR[ptrR] = lastActivePitch;
                } else {
                  if ((((Math.abs(recircR) > 6000) && (echoPitchForR >= 0)) && (wetGateR10 > 96))) {
                    pitchRingR[ptrR] = echoPitchForR;
                  } else {
                    pitchRingR[ptrR] = (-1);
                  }
                }
              }
              ringL[ptrL] = clampIntV3((monoSeed + recircL), (-16000000), 16000000);
              ringR[ptrR] = clampIntV3((rSeed + recircR), (-16000000), 16000000);
              ptrL = (ptrL + 1);
              if ((ptrL === dlyL)) {
                ptrL = 0;
              }
              ptrR = (ptrR + 1);
              if ((ptrR === dlyR)) {
                ptrR = 0;
              }
              var wetOutL = cleanZero(Math.trunc(((effWetBps * wetGateL10)) / 1024));
              var wetOutR = cleanZero(Math.trunc(((effWetBps * wetGateR10)) / 1024));
              bufL[i] = (dryL + cleanZero(Math.trunc(((cleanEchoL * wetOutL)) / 10000)));
              bufR[i] = (dryR + cleanZero(Math.trunc(((cleanEchoR * wetOutR)) / 10000)));
            }
            return true;
          }
          function measureBlockPeak92(mixL, mixR) {
            /* @dqf:L835 [= MESH] */
            var n = mixL.length;
            var rawPeak = 0;
            var blocks = [];
            for (var b0 = 0; b0 < n; b0 += 1024) {
              var bEnd = Math.min(n, (b0 + 1024));
              var bp = 0;
              for (var i = b0; i < bEnd; i++) {
                var m = Math.max(Math.abs(mixL[i]), Math.abs(mixR[i]));
                if ((m > bp)) {
                  bp = m;
                }
              }
              if ((bp > rawPeak)) {
                rawPeak = bp;
              }
              if ((bp > 65536)) {
                blocks.push(bp);
              }
            }
            if ((blocks.length === 0)) {
              return [rawPeak, Math.max(1, rawPeak)];
            }
            (blocks).sort(function (a, b) { return (a - b); });
            var idx92 = Math.min((blocks.length - 1), cleanZero(Math.trunc((((blocks.length - 1) * 92)) / 100)));
            return [rawPeak, Math.max(1, blocks[idx92])];
          }
          function gain14ToGrTenthsDb(minGain14) {
            /* @dqf:L859 [= MESH] */
            var g = clampIntV3(cleanZero(Math.trunc((minGain14 || 16384))), 1024, 16384);
            if ((g >= 16384)) {
              return 0;
            }
            var x = truncDivV3((16384 * 65536), g);
            var bits = 0;
            var _wbCap_5 = 32, _wbCnt_5 = 0;
            while ((x >= 131072)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.fx_rack: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              x = cleanZero(Math.trunc((x) / 2));
              bits = (bits + 16384);
            }
            var fracBits = 0;
            for (var i = 0; i < 14; i++) {
              x = cleanZero(Math.trunc(((x * x)) / 65536));
              fracBits = (fracBits * 2);
              if ((x >= 131072)) {
                x = cleanZero(Math.trunc((x) / 2));
                fracBits = (fracBits + 1);
              }
            }
            return cleanZero(cleanZero(Math.trunc(((((bits + fracBits) * 60) + 8192)) / 16384)));
          }
          function stepHouseholder4InvInto(vec4, rotPhaseIn) {
            /* @dqf:L882 [+ TORQUE] */
            var t = (cleanZero(Math.trunc((rotPhaseIn || 0))) & 3);
            var d0 = cleanZero(Math.trunc((vec4[0] || 0)));
            var d1 = cleanZero(Math.trunc((vec4[1] || 0)));
            var d2 = cleanZero(Math.trunc((vec4[2] || 0)));
            var d3 = cleanZero(Math.trunc((vec4[3] || 0)));
            var hOut = stepSignedFwd_plateChamber(chamber_plateChamber, [d0, d1, d2, d3, t]);
            vec4[0] = hOut[0];
            vec4[1] = hOut[1];
            vec4[2] = hOut[2];
            vec4[3] = hOut[3];
            return vec4;
          }
          function stepHouseholder4RevInto(vec4, rotPhaseIn) {
            /* @dqf:L898 [+ TORQUE] */
            var t = (cleanZero(Math.trunc((rotPhaseIn || 0))) & 3);
            var y0 = cleanZero(Math.trunc((vec4[0] || 0)));
            var y1 = cleanZero(Math.trunc((vec4[1] || 0)));
            var y2 = cleanZero(Math.trunc((vec4[2] || 0)));
            var y3 = cleanZero(Math.trunc((vec4[3] || 0)));
            var hPrev = stepSignedRev_plateChamber(chamber_plateChamber, [y0, y1, y2, y3, t]);
            vec4[0] = hPrev[0];
            vec4[1] = hPrev[1];
            vec4[2] = hPrev[2];
            vec4[3] = hPrev[3];
            return vec4;
          }
          function stepParabolicWeylFwdInto(kv2) {
            /* @dqf:L914 [= MESH] */
            var kNext = (((cleanZero(Math.trunc((kv2[0] || 0))) + cleanZero(Math.trunc((kv2[1] || 0)))) + 409) % ROSETTA_S17_MOD);
            var vNext = ((cleanZero(Math.trunc((kv2[1] || 0))) + 409) % ROSETTA_S17_MOD);
            kv2[0] = cleanZero(kNext);
            kv2[1] = cleanZero(vNext);
            return kv2;
          }
          function stepParabolicWeylRevInto(kv2) {
            /* @dqf:L924 [= MESH] */
            var kCur = cleanZero(Math.trunc((kv2[0] || 0)));
            var vCur = cleanZero(Math.trunc((kv2[1] || 0)));
            var kPrev = euclidModV3((kCur - vCur), ROSETTA_S17_MOD);
            var vPrev = euclidModV3((vCur - 409), ROSETTA_S17_MOD);
            kv2[0] = cleanZero(kPrev);
            kv2[1] = cleanZero(vPrev);
            return kv2;
          }
          function createLiveBusState(optRefBodyPeak, optBodyFloor) {
            /* @dqf:L936 [= MESH] */
            var limReq = new Int32Array(512);
            var limBMin = new Int32Array(32);
            for (var k = 0; k < 512; k++) {
              limReq[k] = 16384;
            }
            for (var b = 0; b < 32; b++) {
              limBMin[b] = 16384;
            }
            var stemG = new Int32Array(8);
            for (var sg = 0; sg < 8; sg++) {
              stemG[sg] = 16384;
            }
            var floorRef = ((optBodyFloor !== undefined) ? Math.max(1, cleanZero(Math.trunc(optBodyFloor))) : 400000);
            return { "refBodyPeak": Math.max(floorRef, cleanZero(Math.trunc((optRefBodyPeak || 2600000)))), "roomRingL": new Int32Array(2048), "roomRingR": new Int32Array(2048), "roomPtr": 0, "busLp": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "busRem": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "slabL256": new Int32Array(256), "slabR256": new Int32Array(256), "bSlabL256": new Int32Array(256), "bSlabR256": new Int32Array(256), "flush256": new Int32Array(256), "plateRing0": new Int32Array(4096), "plateRing1": new Int32Array(4096), "plateRing2": new Int32Array(4096), "plateRing3": new Int32Array(4096), "platePtr": 0, "plateRot": 0, "plateBlk5": new Int32Array(5), "plateKv2": [17, 29], "plateWordIdx": 0, "plateGate10": 1024, "plateHold": 0, "prevPlateMode": (-1), "prevRoomWet": (-1), "prevTpL": 0, "dcLpL": 0, "prevTpR": 0, "dcLpR": 0, "tapeEnv": 0, "envDet": 0, "compGain14": 16384, "minComp14Seen": 16384, "limDlyL": new Int32Array(512), "limDlyR": new Int32Array(512), "limReq": limReq, "limBMin": limBMin, "limStep": 0, "limGain14": 16384, "limHold": 0, "minLim14Seen": 16384, "stemGain14": stemG };
          }
          function stepBusSlabInt24(busSt, preRoomL, preRoomR, bassSlabL, bassSlabR, liveOpts) {
            /* @dqf:L988 [= MESH] */
            var st = (busSt || createLiveBusState());
            var o = (liveOpts || {});
            var rawN = (preRoomL ? preRoomL.length : 0);
            var n = ((((o.slabLen !== undefined) && (cleanZero(Math.trunc(o.slabLen)) >= 0)) && (cleanZero(Math.trunc(o.slabLen)) <= rawN)) ? cleanZero(Math.trunc(o.slabLen)) : rawN);
            var outL = new Int32Array(n);
            var outR = new Int32Array(n);
            if ((n === 0)) {
              return { "pcmL": outL, "pcmR": outR, "peak": 0, "grTenthsDb": 0 };
            }
            var isFlushOnly = Boolean(o.limFlushOnly);
            var targRoomWet = clampIntV3(((o.roomWetBps === undefined) ? 0 : cleanZero(Math.trunc(o.roomWetBps))), 0, 4000);
            var plateModeLive = clampIntV3(((o.roomPlateMode === undefined) ? 0 : cleanZero(Math.trunc(o.roomPlateMode))), 0, 2);
            if (((!isFlushOnly) && (st.prevPlateMode !== plateModeLive))) {
              if (((plateModeLive >= 2) && (st.prevPlateMode < 2))) {
                st.plateGate10 = 0;
                st.plateHold = 0;
              } else if ((plateModeLive === 1)) {
                st.plateGate10 = 1024;
              }
              st.prevPlateMode = plateModeLive;
            }
            var prevRoomWet = ((st.prevRoomWet < 0) ? targRoomWet : st.prevRoomWet);
            if ((!isFlushOnly)) {
              st.prevRoomWet = targRoomWet;
            }
            var busModeDef = ((o.busCompMode === undefined) ? 0 : cleanZero(Math.trunc(o.busCompMode)));
            var conMode = clampIntV3(((o.consoleMode === undefined) ? busModeDef : cleanZero(Math.trunc(o.consoleMode))), 0, 3);
            var cmpMode = clampIntV3(((o.compMode === undefined) ? busModeDef : cleanZero(Math.trunc(o.compMode))), 0, 3);
            var limMode = clampIntV3(((o.limiterMode === undefined) ? 1 : cleanZero(Math.trunc(o.limiterMode))), 0, 3);
            var clampUnlim = ((o.clampUnlim === undefined) ? 1 : cleanZero(Math.trunc(o.clampUnlim)));
            var preGain14 = ((o.preGain14 === undefined) ? 16384 : Math.max(1, cleanZero(Math.trunc(o.preGain14))));
            var gBps = clampIntV3(cleanZero(Math.trunc((o.gainBps || 7800))), 500, 9900);
            var targetPeak = cleanZero(Math.trunc(((INT24_MAX * gBps)) / 10000));
            var bodyRef = st.refBodyPeak;
            var lowMidW = ((conMode === 1) ? 1012 : ((conMode === 2) ? 1028 : 1038));
            var upMidW = ((conMode === 1) ? 1028 : ((conMode === 2) ? 1042 : 1056));
            var airW = ((conMode === 1) ? 1024 : ((conMode === 2) ? 1034 : 1046));
            var ultraW = ((conMode === 1) ? 520 : 410);
            var tapeKnee = Math.max(600000, cleanZero(Math.trunc(((bodyRef * ((conMode === 1) ? 2200 : ((conMode === 2) ? 1650 : 1350)))) / 1000)));
            var tapeNumScale = (tapeKnee + cleanZero(Math.trunc(((bodyRef * 940)) / 1000)));
            var slopePermil = ((cmpMode === 1) ? 500 : ((cmpMode === 2) ? 680 : 800));
            var threshPermil = ((cmpMode === 1) ? 540 : ((cmpMode === 2) ? 460 : 380));
            var atkDiv = ((cmpMode === 1) ? 1280 : ((cmpMode === 2) ? 1024 : 640));
            var relDiv = ((cmpMode === 1) ? 5600 : ((cmpMode === 2) ? 4800 : 3600));
            var makeupPermil = ((cmpMode === 1) ? 1050 : ((cmpMode === 2) ? 1090 : 1140));
            var thresh = Math.max(120000, cleanZero(Math.trunc(((bodyRef * threshPermil)) / 1000)));
            var d0Len = (S26_PLATE_CAVITIES_4[0] * 3);
            var d1Len = (S26_PLATE_CAVITIES_4[1] * 3);
            var d2Len = (S26_PLATE_CAVITIES_4[2] * 3);
            var d3Len = (S26_PLATE_CAVITIES_4[3] * 3);
            var rampLen = Math.min(n, 384);
            var minComp14 = 16384;
            var minLim14 = 16384;
            var outPeak = 0;
            var bLp = st.busLp;
            var bRem = st.busRem;
            var pBlk5 = st.plateBlk5;
            for (var i = 0; i < n; i++) {
              var xL = 0;
              var xR = 0;
              if ((!isFlushOnly)) {
                var dL = (preRoomL[i] || 0);
                var dR = ((preRoomR && (preRoomR.length >= n)) ? (preRoomR[i] || 0) : dL);
                var curWet = (((i < rampLen) && (prevRoomWet !== targRoomWet)) ? (prevRoomWet + truncDivV3(((targRoomWet - prevRoomWet) * i), rampLen)) : targRoomWet);
                stepS89PoleInto(dL, bLp, bRem, 0, 29);
                stepS89PoleInto(dR, bLp, bRem, 1, 29);
                var inHpLiveL = (dL - bLp[0]);
                var inHpLiveR = (dR - bLp[1]);
                var roomOutL = 0;
                var roomOutR = 0;
                if ((plateModeLive >= 1)) {
                  var pPtr = st.platePtr;
                  var isGatedLive = (plateModeLive >= 2);
                  if (isGatedLive) {
                    var pkDryLive = Math.max(Math.abs(inHpLiveL), Math.abs(inHpLiveR));
                    if ((pkDryLive > 96000)) {
                      st.plateGate10 = Math.min(1024, (st.plateGate10 + 64));
                      st.plateHold = 5400;
                    } else {
                      if ((st.plateHold > 0)) {
                        st.plateHold = (st.plateHold - 1);
                      } else {
                        if ((st.plateGate10 > 0)) {
                          st.plateGate10 = Math.max(0, (st.plateGate10 - 3));
                        }
                      }
                    }
                  }
                  stepParabolicWeylFwdInto(st.plateKv2);
                  st.plateWordIdx = ((st.plateWordIdx + 1) % ROSETTA_S17_WORD_LEN);
                  var mLA = truncDivV3((st.plateKv2[0] * 6), ROSETTA_S17_MOD);
                  var mLB = truncDivV3((((st.plateKv2[1] + (st.plateWordIdx * 9)) % ROSETTA_S17_MOD) * 6), ROSETTA_S17_MOD);
                  var pr0 = st.plateRing0[((((pPtr - d0Len) - mLA) + 4096) & 4095)];
                  var pr1 = st.plateRing1[((((pPtr - d1Len) - mLB) + 4096) & 4095)];
                  var pr2 = st.plateRing2[((((pPtr - d2Len) - (5 - mLA)) + 4096) & 4095)];
                  var pr3 = st.plateRing3[((((pPtr - d3Len) - (5 - mLB)) + 4096) & 4095)];
                  stepS89PoleInto(pr0, bLp, bRem, 2, 404);
                  stepS89PoleInto(pr1, bLp, bRem, 3, 404);
                  stepS89PoleInto(pr2, bLp, bRem, 4, 404);
                  stepS89PoleInto(pr3, bLp, bRem, 5, 404);
                  pBlk5[0] = bLp[2];
                  pBlk5[1] = bLp[3];
                  pBlk5[2] = bLp[4];
                  pBlk5[3] = bLp[5];
                  pBlk5[4] = st.plateRot;
                  stepBlockFwd_plateChamber(chamber_plateChamber, pBlk5, pBlk5, 1);
                  st.plateRot = ((st.plateRot + 1) & 3);
                  var decLive = (isGatedLive ? 760 : 812);
                  var pInjL = cleanZero(Math.trunc((inHpLiveL) / 2));
                  var pInjR = cleanZero(Math.trunc((inHpLiveR) / 2));
                  st.plateRing0[pPtr] = clampIntV3((cleanZero(Math.trunc(((pBlk5[0] * decLive)) / 1000)) + pInjL), (-16000000), 16000000);
                  st.plateRing1[pPtr] = clampIntV3((cleanZero(Math.trunc(((pBlk5[1] * decLive)) / 1000)) + pInjR), (-16000000), 16000000);
                  st.plateRing2[pPtr] = clampIntV3((cleanZero(Math.trunc(((pBlk5[2] * decLive)) / 1000)) - pInjL), (-16000000), 16000000);
                  st.plateRing3[pPtr] = clampIntV3((cleanZero(Math.trunc(((pBlk5[3] * decLive)) / 1000)) - pInjR), (-16000000), 16000000);
                  st.platePtr = ((pPtr + 1) & 4095);
                  var pOutL = cleanZero(Math.trunc((((((pBlk5[0] * 5858) + (pBlk5[2] * 2426)) - (pBlk5[1] * 1005)) - (pBlk5[3] * 711))) / 10000));
                  var pOutR = cleanZero(Math.trunc((((((pBlk5[1] * 5858) + (pBlk5[3] * 2426)) - (pBlk5[0] * 1005)) - (pBlk5[2] * 711))) / 10000));
                  var gMult = (isGatedLive ? st.plateGate10 : 1024);
                  roomOutL = cleanZero(Math.trunc(((pOutL * gMult)) / 1024));
                  roomOutR = cleanZero(Math.trunc(((pOutR * gMult)) / 1024));
                } else {
                  var wPtr = st.roomPtr;
                  st.roomRingL[wPtr] = inHpLiveL;
                  st.roomRingR[wPtr] = inHpLiveR;
                  var t1L = st.roomRingL[(((wPtr - 1153) + 2048) & 2047)];
                  var t2R = st.roomRingR[(((wPtr - 1697) + 2048) & 2047)];
                  var t3L = st.roomRingL[(((wPtr - 1993) + 2048) & 2047)];
                  var t4R = st.roomRingR[(((wPtr - 1399) + 2048) & 2047)];
                  var erL = cleanZero(Math.trunc((((((t1L * 5858) + (t2R * 2426)) - (t3L * 1005)) - (t4R * 711))) / 10000));
                  var erR = cleanZero(Math.trunc((((((t4R * 5858) + (t3L * 2426)) - (t1L * 1005)) - (t2R * 711))) / 10000));
                  stepS89PoleInto(erL, bLp, bRem, 6, 344);
                  stepS89PoleInto(erR, bLp, bRem, 7, 344);
                  st.roomPtr = ((wPtr + 1) & 2047);
                  roomOutL = bLp[6];
                  roomOutR = bLp[7];
                }
                xL = ((dL + ((curWet > 0) ? cleanZero(Math.trunc(((roomOutL * curWet)) / 10000)) : 0)) + (bassSlabL ? (bassSlabL[i] || 0) : 0));
                xR = ((dR + ((curWet > 0) ? cleanZero(Math.trunc(((roomOutR * curWet)) / 10000)) : 0)) + (bassSlabR ? (bassSlabR[i] || 0) : 0));
                if ((conMode > 0)) {
                  stepS89PoleInto(xL, bLp, bRem, 8, 24);
                  stepS89PoleInto(xL, bLp, bRem, 9, 96);
                  stepS89PoleInto(xL, bLp, bRem, 10, 365);
                  stepS89PoleInto(xL, bLp, bRem, 11, 680);
                  stepS89PoleInto(xR, bLp, bRem, 12, 24);
                  stepS89PoleInto(xR, bLp, bRem, 13, 96);
                  stepS89PoleInto(xR, bLp, bRem, 14, 365);
                  stepS89PoleInto(xR, bLp, bRem, 15, 680);
                  var eqL = (bLp[8] + cleanZero(Math.trunc(((((((bLp[9] - bLp[8]) * lowMidW) + ((bLp[10] - bLp[9]) * upMidW)) + ((bLp[11] - bLp[10]) * airW)) + ((xL - bLp[11]) * ultraW))) / 1024)));
                  var eqR = (bLp[12] + cleanZero(Math.trunc(((((((bLp[13] - bLp[12]) * lowMidW) + ((bLp[14] - bLp[13]) * upMidW)) + ((bLp[15] - bLp[14]) * airW)) + ((xR - bLp[15]) * ultraW))) / 1024)));
                  var magEq = Math.max(Math.abs(eqL), Math.abs(eqR));
                  if ((magEq > st.tapeEnv)) {
                    st.tapeEnv = (st.tapeEnv + Math.max(1, cleanZero(Math.trunc(((magEq - st.tapeEnv)) / 16))));
                  } else {
                    if ((st.tapeEnv > 0)) {
                      st.tapeEnv = Math.max(0, (st.tapeEnv - Math.max(1, cleanZero(Math.trunc((st.tapeEnv) / 256)))));
                    }
                  }
                  var tapeGain14 = clampIntV3(truncDivV3((tapeNumScale * 16384), (tapeKnee + st.tapeEnv)), 2048, 26624);
                  var tpL = cleanZero(Math.trunc(((eqL * tapeGain14)) / 16384));
                  var tpR = cleanZero(Math.trunc(((eqR * tapeGain14)) / 16384));
                  var hdOutL = cleanZero(Math.trunc(((tpL + st.prevTpL)) / 2));
                  var hdOutR = cleanZero(Math.trunc(((tpR + st.prevTpR)) / 2));
                  st.prevTpL = tpL;
                  st.prevTpR = tpR;
                  var diffDcSL = (hdOutL - st.dcLpL);
                  var stepDcSL = cleanZero(Math.trunc((diffDcSL) / 1024));
                  if (((stepDcSL === 0) && (diffDcSL !== 0))) {
                    stepDcSL = ((diffDcSL > 0) ? 1 : (-1));
                  }
                  st.dcLpL = (st.dcLpL + stepDcSL);
                  var diffDcSR = (hdOutR - st.dcLpR);
                  var stepDcSR = cleanZero(Math.trunc((diffDcSR) / 1024));
                  if (((stepDcSR === 0) && (diffDcSR !== 0))) {
                    stepDcSR = ((diffDcSR > 0) ? 1 : (-1));
                  }
                  st.dcLpR = (st.dcLpR + stepDcSR);
                  xL = (hdOutL - st.dcLpL);
                  xR = (hdOutR - st.dcLpR);
                }
                if ((cmpMode > 0)) {
                  stepS89PoleInto(xL, bLp, bRem, 16, 18);
                  stepS89PoleInto(xR, bLp, bRem, 17, 18);
                  var det = Math.max(Math.abs((xL - bLp[16])), Math.abs((xR - bLp[17])));
                  if ((det > st.envDet)) {
                    st.envDet = (st.envDet + Math.max(1, truncDivV3((det - st.envDet), atkDiv)));
                  } else {
                    if ((st.envDet > 0)) {
                      st.envDet = Math.max(0, (st.envDet - Math.max(1, truncDivV3(st.envDet, relDiv))));
                    }
                  }
                  var wantComp14 = 16384;
                  if ((st.envDet > thresh)) {
                    var over = (st.envDet - thresh);
                    var targetOut = (thresh + cleanZero(Math.trunc(((over * (1000 - slopePermil))) / 1000)));
                    wantComp14 = clampIntV3(truncDivV3((targetOut * 16384), st.envDet), 5400, 16384);
                  }
                  if ((wantComp14 !== st.compGain14)) {
                    var dG = (wantComp14 - st.compGain14);
                    var stepG = cleanZero(Math.trunc((dG) / 64));
                    if ((stepG === 0)) {
                      stepG = ((dG > 0) ? 1 : (-1));
                    }
                    st.compGain14 = (st.compGain14 + stepG);
                  }
                  if ((st.compGain14 < minComp14)) {
                    minComp14 = st.compGain14;
                  }
                  if ((st.compGain14 < st.minComp14Seen)) {
                    st.minComp14Seen = st.compGain14;
                  }
                  var effComp14 = cleanZero(Math.trunc(((st.compGain14 * makeupPermil)) / 1000));
                  xL = cleanZero(Math.trunc(((xL * effComp14)) / 16384));
                  xR = cleanZero(Math.trunc(((xR * effComp14)) / 16384));
                }
                if ((preGain14 !== 16384)) {
                  xL = cleanZero(Math.trunc(((xL * preGain14)) / 16384));
                  xR = cleanZero(Math.trunc(((xR * preGain14)) / 16384));
                }
              }
              if ((limMode === 0)) {
                var y0L = ((clampUnlim !== 0) ? clampIntV3(xL, (-INT24_MAX), INT24_MAX) : cleanZero(xL));
                var y0R = ((clampUnlim !== 0) ? clampIntV3(xR, (-INT24_MAX), INT24_MAX) : cleanZero(xR));
                outL[i] = y0L;
                outR[i] = y0R;
                var m0 = Math.max(Math.abs(y0L), Math.abs(y0R));
                if ((m0 > outPeak)) {
                  outPeak = m0;
                }
              } else {
                var tStep = st.limStep;
                var req14 = 16384;
                if ((!isFlushOnly)) {
                  var magL = Math.max(Math.abs(xL), Math.abs(xR));
                  req14 = ((magL > targetPeak) ? Math.max(256, truncDivV3((targetPeak * 16384), magL)) : 16384);
                }
                var wIdx = (tStep & 511);
                var outIdx = (tStep - LOOK);
                var rIdx = (outIdx & 511);
                var outSmpL = ((outIdx >= 0) ? st.limDlyL[rIdx] : 0);
                var outSmpR = ((outIdx >= 0) ? st.limDlyR[rIdx] : 0);
                var oldReq = ((outIdx >= 0) ? st.limReq[rIdx] : 16384);
                st.limDlyL[wIdx] = xL;
                st.limDlyR[wIdx] = xR;
                st.limReq[wIdx] = req14;
                var bIn = ((((tStep) >>> 0) >>> (4)) & 31);
                if ((((tStep & 15) === 0) || (req14 < st.limBMin[bIn]))) {
                  st.limBMin[bIn] = req14;
                }
                st.limStep = (tStep + 1);
                var s0 = ((outIdx > 0) ? outIdx : 0);
                var frontEnd = Math.min(tStep, (s0 | 15));
                var winMin14 = 16384;
                var maxStepDn = 0;
                for (var f = s0; f <= frontEnd; f++) {
                  var rf = st.limReq[(f & 511)];
                  if ((rf < winMin14)) {
                    winMin14 = rf;
                  }
                  if ((rf < st.limGain14)) {
                    var remF = Math.max(1, ((f - outIdx) + 1));
                    var stF = truncDivV3((((st.limGain14 - rf) + remF) - 1), remF);
                    if ((stF > maxStepDn)) {
                      maxStepDn = stF;
                    }
                  }
                }
                for (var blk = (frontEnd + 1); blk <= tStep; blk += 16) {
                  var rb = st.limBMin[((((blk) >>> 0) >>> (4)) & 31)];
                  if ((rb < winMin14)) {
                    winMin14 = rb;
                  }
                  if ((rb < st.limGain14)) {
                    var remB = Math.max(1, ((blk - outIdx) + 1));
                    var stB = truncDivV3((((st.limGain14 - rb) + remB) - 1), remB);
                    if ((stB > maxStepDn)) {
                      maxStepDn = stB;
                    }
                  }
                }
                if ((maxStepDn > 0)) {
                  st.limGain14 = Math.max(winMin14, (st.limGain14 - maxStepDn));
                  st.limHold = 680;
                } else {
                  if (((winMin14 <= (st.limGain14 + 32)) && (st.limGain14 < 16384))) {
                    st.limHold = 680;
                  } else {
                    if ((st.limHold > 0)) {
                      st.limHold = (st.limHold - 1);
                    } else {
                      if ((st.limGain14 < 16384)) {
                        var relDivL = ((limMode === 3) ? 2048 : 4096);
                        var stepUpL = Math.max(1, floorDivPow2V3((16384 - st.limGain14), relDivL));
                        st.limGain14 = Math.min(winMin14, Math.min(16384, (st.limGain14 + stepUpL)));
                      }
                    }
                  }
                }
                if ((outIdx >= 0)) {
                  var effLim14 = ((st.limGain14 <= oldReq) ? st.limGain14 : oldReq);
                  if ((effLim14 < minLim14)) {
                    minLim14 = effLim14;
                  }
                  if ((effLim14 < st.minLim14Seen)) {
                    st.minLim14Seen = effLim14;
                  }
                  var yL = clampIntV3(cleanZero(Math.trunc(((outSmpL * effLim14)) / 16384)), (-targetPeak), targetPeak);
                  var yR = clampIntV3(cleanZero(Math.trunc(((outSmpR * effLim14)) / 16384)), (-targetPeak), targetPeak);
                  outL[i] = yL;
                  outR[i] = yR;
                  var ym = Math.max(Math.abs(yL), Math.abs(yR));
                  if ((ym > outPeak)) {
                    outPeak = ym;
                  }
                }
              }
            }
            var totGr = Math.min(120, (gain14ToGrTenthsDb(minComp14) + gain14ToGrTenthsDb(minLim14)));
            return { "pcmL": outL, "pcmR": outR, "peak": cleanZero(outPeak), "grTenthsDb": cleanZero(totGr) };
          }
          function computeLimiterPreGain14Fx(rawPeak, bodyPeak, targetPeak, mode) {
            /* @dqf:L1289 [= MESH] */
            if (((rawPeak <= 0) || (mode <= 0))) {
              return 16384;
            }
            var bodyMul = ((mode === 1) ? 1040 : ((mode === 2) ? 1140 : 1280));
            var maxGrMul = ((mode === 1) ? 1450 : ((mode === 2) ? 1720 : 2050));
            var crestPermil = truncDivV3((rawPeak * 1000), Math.max(1, bodyPeak));
            var effBodyMul = ((crestPermil < 1350) ? (1000 + cleanZero(Math.trunc((((bodyMul - 1000) * Math.max(0, (crestPermil - 1050)))) / 300))) : bodyMul);
            var wantGain14 = truncDivV3((cleanZero(Math.trunc(((targetPeak * effBodyMul)) / 1000)) * 16384), Math.max(1, bodyPeak));
            var capGain14 = truncDivV3((cleanZero(Math.trunc(((targetPeak * maxGrMul)) / 1000)) * 16384), rawPeak);
            var floorGain14 = Math.max(1, truncDivV3((targetPeak * 16384), rawPeak));
            return Math.min(262144, Math.max(floorGain14, Math.min(wantGain14, capGain14)));
          }
          function runChunkedBusInPlaceInt24(mixL, mixR, bassL, bassR, busSt, opts) {
            /* @dqf:L1305 [= MESH] */
            var n = (mixL ? mixL.length : 0);
            if ((n === 0)) {
              return { "peak": 0, "minComp14": 16384, "minLim14": 16384, "grTenthsDb": 0 };
            }
            var st = (busSt || createLiveBusState());
            var o = (opts || {});
            var limMode = clampIntV3(((o.limiterMode === undefined) ? 0 : cleanZero(Math.trunc(o.limiterMode))), 0, 3);
            var slabL = st.slabL256;
            var slabR = st.slabR256;
            var hasBass = Boolean((bassL && (bassL.length >= n)));
            var bSlabL = (hasBass ? st.bSlabL256 : null);
            var bSlabR = (hasBass ? st.bSlabR256 : null);
            var outPeak = 0;
            for (var off = 0; off < n; off += 256) {
              var cLen = Math.min(256, (n - off));
              for (var k = 0; k < cLen; k++) {
                slabL[k] = (mixL[(off + k)] || 0);
                slabR[k] = ((mixR && (mixR.length === n)) ? (mixR[(off + k)] || 0) : slabL[k]);
                if (hasBass) {
                  bSlabL[k] = (bassL[(off + k)] || 0);
                  bSlabR[k] = ((bassR && (bassR.length >= n)) ? (bassR[(off + k)] || 0) : bSlabL[k]);
                }
              }
              var stepOpts = ((cLen === 256) ? o : { "roomWetBps": o.roomWetBps, "roomPlateMode": o.roomPlateMode, "consoleMode": o.consoleMode, "compMode": o.compMode, "busCompMode": o.busCompMode, "limiterMode": o.limiterMode, "clampUnlim": o.clampUnlim, "gainBps": o.gainBps, "preGain14": o.preGain14, "slabLen": cLen });
              var res = stepBusSlabInt24(st, slabL, slabR, bSlabL, bSlabR, stepOpts);
              if ((limMode === 0)) {
                for (var w0 = 0; w0 < cLen; w0++) {
                  mixL[(off + w0)] = res.pcmL[w0];
                  if ((mixR && (mixR.length === n))) {
                    mixR[(off + w0)] = res.pcmR[w0];
                  }
                }
                if ((res.peak > outPeak)) {
                  outPeak = res.peak;
                }
              } else {
                for (var w1 = 0; w1 < cLen; w1++) {
                  var dstIdx = ((off + w1) - LOOK);
                  if ((dstIdx >= 0)) {
                    var yL = res.pcmL[w1];
                    var yR = res.pcmR[w1];
                    mixL[dstIdx] = yL;
                    if ((mixR && (mixR.length === n))) {
                      mixR[dstIdx] = yR;
                    }
                    var ym = Math.max(Math.abs(yL), Math.abs(yR));
                    if ((ym > outPeak)) {
                      outPeak = ym;
                    }
                  }
                }
              }
            }
            if ((limMode > 0)) {
              var flushOpts = { "roomWetBps": o.roomWetBps, "roomPlateMode": o.roomPlateMode, "consoleMode": o.consoleMode, "compMode": o.compMode, "busCompMode": o.busCompMode, "limiterMode": limMode, "gainBps": o.gainBps, "preGain14": o.preGain14, "limFlushOnly": 1 };
              var fRes = stepBusSlabInt24(st, st.flush256, st.flush256, null, null, flushOpts);
              for (var fk = 0; fk < LOOK; fk++) {
                var fDst = ((n - LOOK) + fk);
                if (((fDst >= 0) && (fDst < n))) {
                  var fyL = fRes.pcmL[fk];
                  var fyR = fRes.pcmR[fk];
                  mixL[fDst] = fyL;
                  if ((mixR && (mixR.length === n))) {
                    mixR[fDst] = fyR;
                  }
                  var fym = Math.max(Math.abs(fyL), Math.abs(fyR));
                  if ((fym > outPeak)) {
                    outPeak = fym;
                  }
                }
              }
            }
            var totGr = Math.min(120, (gain14ToGrTenthsDb(st.minComp14Seen) + gain14ToGrTenthsDb(st.minLim14Seen)));
            return { "peak": cleanZero(outPeak), "minComp14": cleanZero(st.minComp14Seen), "minLim14": cleanZero(st.minLim14Seen), "grTenthsDb": cleanZero(totGr) };
          }
          function processFxRackInt24(mixL, mixR, bassL, bassR, fxOpts) {
            /* @dqf:L1401 [= MESH] */
            var n = (mixL ? mixL.length : 0);
            if ((n === 0)) {
              return { "peak": 0, "minComp14": 16384, "minLim14": 16384, "grTenthsDb": 0 };
            }
            var o = (fxOpts || {});
            var refBody = ((o.refBodyPeak === undefined) ? 2600000 : cleanZero(Math.trunc(o.refBodyPeak)));
            var bs = createLiveBusState(refBody);
            return runChunkedBusInPlaceInt24(mixL, mixR, bassL, bassR, bs, o);
          }
          function processHouseholderPlateInt24(bufL, bufR, wetBpsIn, optGatedMode) {
            /* @dqf:L1414 [= MESH] */
            var wet = clampIntV3(((wetBpsIn === undefined) ? 1450 : cleanZero(Math.trunc(wetBpsIn))), 0, 4000);
            var n = (bufL ? bufL.length : 0);
            if (((wet === 0) || (n === 0))) {
              return false;
            }
            var isGated = Boolean((optGatedMode && (cleanZero(Math.trunc(optGatedMode)) > 0)));
            var bs = createLiveBusState(2600000);
            runChunkedBusInPlaceInt24(bufL, bufR, null, null, bs, { "roomWetBps": wet, "roomPlateMode": (isGated ? 2 : 1), "consoleMode": 0, "compMode": 0, "limiterMode": 0, "clampUnlim": 0 });
            return true;
          }
          function processRoomStereoInt24(bufL, bufR, wetBpsIn, optPlateMode) {
            /* @dqf:L1433 [= MESH] */
            if ((optPlateMode && (cleanZero(Math.trunc(optPlateMode)) >= 1))) {
              return processHouseholderPlateInt24(bufL, bufR, wetBpsIn, ((cleanZero(Math.trunc(optPlateMode)) >= 2) ? 1 : 0));
            }
            var wet = clampIntV3(((wetBpsIn === undefined) ? 1450 : cleanZero(Math.trunc(wetBpsIn))), 0, 4000);
            var n = (bufL ? bufL.length : 0);
            if (((wet === 0) || (n === 0))) {
              return false;
            }
            var bs = createLiveBusState(2600000);
            runChunkedBusInPlaceInt24(bufL, bufR, null, null, bs, { "roomWetBps": wet, "roomPlateMode": 0, "consoleMode": 0, "compMode": 0, "limiterMode": 0, "clampUnlim": 0 });
            return true;
          }
          function processStudioConsoleEqAndTapeInt24(mixL, mixR, consoleModeIn) {
            /* @dqf:L1454 [= MESH] */
            var mode = clampIntV3(((consoleModeIn === undefined) ? 0 : cleanZero(Math.trunc(consoleModeIn))), 0, 3);
            var n = (mixL ? mixL.length : 0);
            if (((mode === 0) || (n === 0))) {
              return false;
            }
            var pkInfo = measureBlockPeak92(mixL, mixR);
            if ((pkInfo[0] === 0)) {
              return false;
            }
            var bs = createLiveBusState(pkInfo[1], 250000);
            runChunkedBusInPlaceInt24(mixL, mixR, null, null, bs, { "roomWetBps": 0, "roomPlateMode": 0, "consoleMode": mode, "compMode": 0, "limiterMode": 0, "clampUnlim": 0 });
            return true;
          }
          function processBusCompressorStereoInt24(mixL, mixR, compModeIn) {
            /* @dqf:L1474 [= MESH] */
            var mode = clampIntV3(((compModeIn === undefined) ? 0 : cleanZero(Math.trunc(compModeIn))), 0, 3);
            var n = (mixL ? mixL.length : 0);
            if (((mode === 0) || (n === 0))) {
              return { "minGain14": 16384, "grTenthsDb": 0 };
            }
            var pkInfo = measureBlockPeak92(mixL, mixR);
            var rawPeak = pkInfo[0];
            var bodyPeak = pkInfo[1];
            if ((rawPeak === 0)) {
              return { "minGain14": 16384, "grTenthsDb": 0 };
            }
            var bs = createLiveBusState(bodyPeak, 1);
            var res = runChunkedBusInPlaceInt24(mixL, mixR, null, null, bs, { "roomWetBps": 0, "roomPlateMode": 0, "consoleMode": 0, "compMode": mode, "limiterMode": 0, "clampUnlim": 0 });
            return { "minGain14": res.minComp14, "grTenthsDb": gain14ToGrTenthsDb(res.minComp14) };
          }
          function limitMasterBusInt24(mixL, mixR, gainBps, limiterModeIn) {
            /* @dqf:L1500 [= MESH] */
            var mode = clampIntV3(((limiterModeIn === undefined) ? 2 : cleanZero(Math.trunc(limiterModeIn))), 0, 3);
            var n = (mixL ? mixL.length : 0);
            if ((n === 0)) {
              return { "peak": 0, "minGain14": 16384, "grTenthsDb": 0 };
            }
            if ((mode === 0)) {
              var legPeak = dspPort.ops.finalizeMasterBusInt24(mixL, mixR, gainBps);
              return { "peak": legPeak, "minGain14": 16384, "grTenthsDb": 0 };
            }
            var gBps = clampIntV3(cleanZero(Math.trunc((gainBps || 7800))), 500, 9900);
            var targetPeak = cleanZero(Math.trunc(((INT24_MAX * gBps)) / 10000));
            var pkInfo = measureBlockPeak92(mixL, mixR);
            var rawPeak = pkInfo[0];
            var bodyPeak = pkInfo[1];
            if ((rawPeak === 0)) {
              return { "peak": 0, "minGain14": 16384, "grTenthsDb": 0 };
            }
            var preGain14 = computeLimiterPreGain14Fx(rawPeak, bodyPeak, targetPeak, mode);
            var bs = createLiveBusState(bodyPeak, 1);
            var res = runChunkedBusInPlaceInt24(mixL, mixR, null, null, bs, { "roomWetBps": 0, "roomPlateMode": 0, "consoleMode": 0, "compMode": 0, "limiterMode": mode, "gainBps": gBps, "preGain14": preGain14 });
            return { "peak": res.peak, "minGain14": res.minLim14, "grTenthsDb": gain14ToGrTenthsDb(res.minLim14) };
          }
          function applyInsertChainInt24(pcmL, pcmR, fxCodeIn, pulseSamplesIn, gainBpsIn, optPhaserMode, optCompMode) {
            /* @dqf:L1534 [= MESH] */
            var cfg = decodeFx12((fxCodeIn || 8869));
            var phMode = clampIntV3(cleanZero(Math.trunc((optPhaserMode || 0))), 0, 3);
            var outL = pcmL;
            var outR = pcmR;
            if ((cfg.delaySubdiv > 0)) {
              var extraS = Math.min(48000, Math.max(12000, cleanZero(Math.trunc(((pulseSamplesIn || 11000) * 2)))));
              outL = new Int32Array((pcmL.length + extraS));
              outR = new Int32Array((pcmR.length + extraS));
              for (var cpI = 0; cpI < pcmL.length; cpI++) {
                outL[cpI] = pcmL[cpI];
                outR[cpI] = pcmR[cpI];
              }
            }
            if ((phMode > 0)) {
              processPhaserStereoInt24(outL, outR, phMode);
            }
            if ((cfg.chorusMode > 0)) {
              processChorusStereoInt24(outL, outR, cfg.chorusMode);
            }
            if ((cfg.delaySubdiv > 0)) {
              processDelayStereoInt24(outL, outR, cfg.delaySubdiv, cfg.delayMix, (pulseSamplesIn || 11000));
            }
            if ((cfg.limiterMode > 0)) {
              processRoomStereoInt24(outL, outR, 1200);
            }
            if ((optCompMode && (optCompMode > 0))) {
              processBusCompressorStereoInt24(outL, outR, optCompMode);
            }
            var lim = limitMasterBusInt24(outL, outR, (gainBpsIn || 7800), cfg.limiterMode);
            return { "pcmL": outL, "pcmR": outR, "peak": lim.peak, "grTenthsDb": lim.grTenthsDb };
          }
          function getPresetById(id) {
            /* @dqf:L1559 [= MESH] */
            for (var i = 0; i < FX_PRESETS_6.length; i++) {
              if ((FX_PRESETS_6[i].id === id)) {
                return FX_PRESETS_6[i];
              }
            }
            return FX_PRESETS_6[0];
          }
          function verifyCompiledBrick() {
            var dChamber_plateChamber = chamber_plateChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_plateChamber = chamber_plateChamber.stepBusRev(dChamber_plateChamber);
            if (!DQF.deepEq(bChamber_plateChamber, [54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_plateChamber = false;
            try { chamber_plateChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_plateChamber = ef instanceof RangeError; }
            if (!threwFuse_plateChamber || chamber_plateChamber.inspectBus().tripped !== 1) return false;
            var count = 0;
            for (var ch = 0; ch < 4; ch++) {
              for (var ds = 0; ds < 8; ds++) {
                for (var dm = 0; dm < 4; dm++) {
                  for (var lm = 0; lm < 4; lm++) {
                    for (var rt = 0; rt < 4; rt++) {
                      var c = encodeFx12({ "chorusMode": ch, "delaySubdiv": ds, "delayMix": dm, "limiterMode": lm, "routing": rt });
                      var d = decodeFx12(c);
                      if (!(((((((d.code === c) && (d.chorusMode === ch)) && (d.delaySubdiv === ds)) && (d.delayMix === dm)) && (d.limiterMode === lm)) && (d.routing === rt)))) return false;
                      count = (count + 1);
                    }
                  }
                }
              }
            }
            if (!((count === 2048))) return false;
            var fxHex = packPatchHex(FX_PRESETS_6[0]);
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw[bi] = (parseInt(fxHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var bad = (((("FX1" + byteToHex2Fx(mut[0])) + byteToHex2Fx(mut[1])) + byteToHex2Fx(mut[2])) + byteToHex2Fx(mut[3]));
              var healed = unpackAndHealPatchHex(bad);
              if (!(((healed.healedBit === bit) && (healed.hex === fxHex)))) return false;
            }
            var zL = new Int32Array(256);
            var zR = new Int32Array(256);
            processPhaserStereoInt24(zL, zR, 2);
            processChorusStereoInt24(zL, zR, 2);
            processDelayStereoInt24(zL, zR, 5, 2, 1200);
            processRoomStereoInt24(zL, zR, 1450);
            processHouseholderPlateInt24(zL, zR, 1450, 0);
            processHouseholderPlateInt24(zL, zR, 1450, 1);
            if (!((processStudioConsoleEqAndTapeInt24(zL, zR, 2) === false))) return false;
            var zComp = processBusCompressorStereoInt24(zL, zR, 2);
            if (!(((zComp.minGain14 === 16384) && (zComp.grTenthsDb === 0)))) return false;
            var zLim = limitMasterBusInt24(zL, zR, 7800, 2);
            if (!((zLim.peak === 0))) return false;
            for (var zi = 0; zi < 256; zi++) {
              if (!(((zL[zi] === 0) && (zR[zi] === 0)))) return false;
            }
            var hZero = [0, 0, 0, 0];
            stepHouseholder4InvInto(hZero, 0);
            if (!(((((hZero[0] === 0) && (hZero[1] === 0)) && (hZero[2] === 0)) && (hZero[3] === 0)))) return false;
            var testVecs = [[120000, (-45000), 31000, (-16000)], [120001, (-45000), 31000, (-16000)], [(-777777), 333333, (-111111), 55554]];
            for (var tvi = 0; tvi < testVecs.length; tvi++) {
              var tv = testVecs[tvi];
              var sumOrig = (((tv[0] + tv[1]) + tv[2]) + tv[3]);
              for (var rotT = 0; rotT < 4; rotT++) {
                var work4 = [tv[0], tv[1], tv[2], tv[3]];
                stepHouseholder4InvInto(work4, rotT);
                if (!(((((work4[0] + work4[1]) + work4[2]) + work4[3]) === sumOrig))) return false;
                var rev4 = [work4[0], work4[1], work4[2], work4[3]];
                stepHouseholder4RevInto(rev4, rotT);
                if (!(((((rev4[0] === tv[0]) && (rev4[1] === tv[1])) && (rev4[2] === tv[2])) && (rev4[3] === tv[3])))) return false;
                stepHouseholder4InvInto(work4, rotT);
                if (!(((((work4[0] === tv[0]) && (work4[1] === tv[1])) && (work4[2] === tv[2])) && (work4[3] === tv[3])))) return false;
              }
            }
            var poleLpChk = new Int32Array(1);
            var poleRemChk = new Int32Array(1);
            var poleErrHist = new Int32Array(32);
            for (var pti = 0; pti < 32; pti++) {
              var xPole = (((pti * 7919) % 16777215) - 8388607);
              poleErrHist[pti] = stepS89PoleInto(xPole, poleLpChk, poleRemChk, 0, 365);
            }
            for (var ptr = 0; ptr < 32; ptr++) {
              var revIdx = (31 - ptr);
              var expXPole = (((revIdx * 7919) % 16777215) - 8388607);
              var gotXPole = stepS89PoleRevInto(poleErrHist[revIdx], poleLpChk, poleRemChk, 0, 365);
              if (!((gotXPole === expXPole))) return false;
            }
            if (!(((poleLpChk[0] === 0) && (poleRemChk[0] === 0)))) return false;
            var kv0 = [17, 29];
            var kvCur = [17, 29];
            for (var pwF = 0; pwF < 512; pwF++) {
              stepParabolicWeylFwdInto(kvCur);
            }
            if (!(((kvCur[0] !== kv0[0]) || (kvCur[1] !== kv0[1])))) return false;
            for (var pwR = 0; pwR < 512; pwR++) {
              stepParabolicWeylRevInto(kvCur);
            }
            if (!(((kvCur[0] === kv0[0]) && (kvCur[1] === kv0[1])))) return false;
            var plImpL = new Int32Array(3200);
            var plImpR = new Int32Array(3200);
            plImpL[0] = 2400000;
            plImpR[0] = (-1800000);
            processRoomStereoInt24(plImpL, plImpR, 1800, 1);
            var tailEnergy = 0;
            for (var teI = 700; teI < 3200; teI++) {
              tailEnergy = ((tailEnergy + Math.abs(plImpL[teI])) + Math.abs(plImpR[teI]));
            }
            if (!((tailEnergy > 100000))) return false;
            var nyqL = new Int32Array(2048);
            var nyqR = new Int32Array(2048);
            for (var ni = 0; ni < 2048; ni++) {
              var bodySig = ((triWave16384Fx(((ni * 68) & 16383)) * 1800) + (triWave16384Fx(((ni * 410) & 16383)) * 1200));
              var nyqBurst = (((ni >= 512) && (ni < 640)) ? ((((ni & 1) === 0) ? 1 : (-1)) * 5800000) : 0);
              nyqL[ni] = (bodySig + nyqBurst);
              nyqR[ni] = (bodySig - nyqBurst);
            }
            processStudioConsoleEqAndTapeInt24(nyqL, nyqR, 2);
            limitMasterBusInt24(nyqL, nyqR, 7800, 2);
            var maxConStep = 0;
            var maxNyqInterior = 0;
            for (var ns = 1; ns < 2048; ns++) {
              var dCon = Math.max(Math.abs((nyqL[ns] - nyqL[(ns - 1)])), Math.abs((nyqR[ns] - nyqR[(ns - 1)])));
              if ((dCon > maxConStep)) {
                maxConStep = dCon;
              }
              if ((((ns >= 518) && (ns < 634)) && (dCon > maxNyqInterior))) {
                maxNyqInterior = dCon;
              }
            }
            if (!(((maxConStep <= 6600000) && (maxNyqInterior <= 2200000)))) return false;
            var targetCeil = cleanZero(Math.trunc(((INT24_MAX * 7800)) / 10000));
            var buf2L = new Int32Array(4096);
            var buf2R = new Int32Array(4096);
            var subAmp = cleanZero(Math.trunc(((targetCeil * 135)) / 100));
            var spikeAmp = cleanZero(Math.trunc(((targetCeil * 210)) / 100));
            for (var s2 = 0; s2 < 4096; s2++) {
              var ph73 = (truncDivV3(((s2 * 73) * 16384), SAMPLE_RATE) & 16383);
              var v73 = cleanZero(Math.trunc(((triWave16384Fx(ph73) * subAmp)) / 1024));
              if ((s2 === 1659)) {
                v73 = spikeAmp;
              }
              buf2L[s2] = v73;
              buf2R[s2] = v73;
            }
            var res2 = limitMasterBusInt24(buf2L, buf2R, 7800, 2);
            if (!((((res2.peak > 0) && (res2.peak <= targetCeil)) && (res2.minGain14 < 16384)))) return false;
            var pinnedRun = 0;
            var maxPinnedRun = 0;
            for (var c2 = 0; c2 < 4096; c2++) {
              if (!(((Math.abs(buf2L[c2]) <= targetCeil) && (Math.abs(buf2R[c2]) <= targetCeil)))) return false;
              if ((Math.abs(buf2L[c2]) === targetCeil)) {
                pinnedRun = (pinnedRun + 1);
                if ((pinnedRun > maxPinnedRun)) {
                  maxPinnedRun = pinnedRun;
                }
              } else {
                pinnedRun = 0;
              }
            }
            if (!((maxPinnedRun <= 2))) return false;
            var slFullL = new Int32Array(4800);
            var slFullR = new Int32Array(4800);
            var slBasFullL = new Int32Array(4800);
            var slBasFullR = new Int32Array(4800);
            var slAL = new Int32Array(2400);
            var slAR = new Int32Array(2400);
            var slBasAL = new Int32Array(2400);
            var slBasAR = new Int32Array(2400);
            var slBL = new Int32Array(2400);
            var slBR = new Int32Array(2400);
            var slBasBL = new Int32Array(2400);
            var slBasBR = new Int32Array(2400);
            for (var msI = 0; msI < 4800; msI++) {
              slFullL[msI] = (triWave16384Fx(((msI * 230) & 16383)) * 1700);
              slFullR[msI] = (triWave16384Fx(((msI * 340) & 16383)) * 1650);
              slBasFullL[msI] = (triWave16384Fx(((msI * 54) & 16383)) * 1400);
              slBasFullR[msI] = slBasFullL[msI];
              if ((msI < 2400)) {
                slAL[msI] = slFullL[msI];
                slAR[msI] = slFullR[msI];
                slBasAL[msI] = slBasFullL[msI];
                slBasAR[msI] = slBasFullR[msI];
              } else {
                slBL[(msI - 2400)] = slFullL[msI];
                slBR[(msI - 2400)] = slFullR[msI];
                slBasBL[(msI - 2400)] = slBasFullL[msI];
                slBasBR[(msI - 2400)] = slBasFullR[msI];
              }
            }
            var liveOptsChk = { "roomWetBps": 1450, "busCompMode": 2, "limiterMode": 2, "gainBps": 7800 };
            var bsOne = createLiveBusState(2400000);
            var onePass = stepBusSlabInt24(bsOne, slFullL, slFullR, slBasFullL, slBasFullR, liveOptsChk);
            var bsTwo = createLiveBusState(2400000);
            var pA = stepBusSlabInt24(bsTwo, slAL, slAR, slBasAL, slBasAR, liveOptsChk);
            var pB = stepBusSlabInt24(bsTwo, slBL, slBR, slBasBL, slBasBR, liveOptsChk);
            for (var msK = 0; msK < 2400; msK++) {
              if (!(((pA.pcmL[msK] === onePass.pcmL[msK]) && (pA.pcmR[msK] === onePass.pcmR[msK])))) return false;
              if (!(((pB.pcmL[msK] === onePass.pcmL[(2400 + msK)]) && (pB.pcmR[msK] === onePass.pcmR[(2400 + msK)])))) return false;
            }
            var gpOffL = new Int32Array(2500);
            var gpOffR = new Int32Array(2500);
            var gpLiveInL = new Int32Array(2500);
            var gpLiveInR = new Int32Array(2500);
            for (var gpi = 0; gpi < 4; gpi++) {
              gpOffL[gpi] = 400000;
              gpOffR[gpi] = 400000;
              gpLiveInL[gpi] = 400000;
              gpLiveInR[gpi] = 400000;
            }
            processHouseholderPlateInt24(gpOffL, gpOffR, 2000, 1);
            var bsGpWet = createLiveBusState(2400000);
            var bsGpDry = createLiveBusState(2400000);
            var gpWetRes = stepBusSlabInt24(bsGpWet, gpLiveInL, gpLiveInR, new Int32Array(2500), new Int32Array(2500), { "roomWetBps": 2000, "roomPlateMode": 2, "limiterMode": 0, "gainBps": 9800 });
            var gpDryRes = stepBusSlabInt24(bsGpDry, gpLiveInL, gpLiveInR, new Int32Array(2500), new Int32Array(2500), { "roomWetBps": 0, "roomPlateMode": 2, "limiterMode": 0, "gainBps": 9800 });
            if (!((bsGpWet.plateGate10 === 256))) return false;
            var maxGpOff = 0;
            var maxGpLive = 0;
            for (var gpj = 500; gpj < 2500; gpj++) {
              maxGpOff = Math.max(maxGpOff, Math.abs(gpOffL[gpj]));
              maxGpLive = Math.max(maxGpLive, Math.abs((gpWetRes.pcmL[gpj] - gpDryRes.pcmL[gpj])));
              if (!(((gpOffL[gpj] === gpWetRes.pcmL[gpj]) && (gpOffR[gpj] === gpWetRes.pcmR[gpj])))) return false;
            }
            if (!(((maxGpOff > 1000) && (maxGpLive === maxGpOff)))) return false;
            for (var rpm = 0; rpm <= 2; rpm++) {
              var nParity = 3100;
              var offBufL = new Int32Array(nParity);
              var offBufR = new Int32Array(nParity);
              var offBasL = new Int32Array(nParity);
              var offBasR = new Int32Array(nParity);
              for (var pi = 0; pi < nParity; pi++) {
                var sigP = (triWave16384Fx(((pi * 211) & 16383)) * 1950);
                offBufL[pi] = sigP;
                offBufR[pi] = (triWave16384Fx(((pi * 337) & 16383)) * 1850);
                offBasL[pi] = (triWave16384Fx(((pi * 53) & 16383)) * 1300);
                offBasR[pi] = offBasL[pi];
              }
              var oneInL = Int32Array.from(offBufL);
              var oneInR = Int32Array.from(offBufR);
              var oneBsL = Int32Array.from(offBasL);
              var oneBsR = Int32Array.from(offBasR);
              var pOpts = { "roomWetBps": 1550, "roomPlateMode": rpm, "busCompMode": 2, "limiterMode": 2, "gainBps": 7800, "refBodyPeak": 2400000 };
              var offResP = processFxRackInt24(oneInL, oneInR, oneBsL, oneBsR, pOpts);
              var bsOneP = createLiveBusState(2400000);
              var oneSlabP = stepBusSlabInt24(bsOneP, offBufL, offBufR, offBasL, offBasR, pOpts);
              var zFlL = new Int32Array(256);
              var zFlR = new Int32Array(256);
              var flSlabP = stepBusSlabInt24(bsOneP, zFlL, zFlR, null, null, { "roomWetBps": 1550, "roomPlateMode": rpm, "busCompMode": 2, "limiterMode": 2, "gainBps": 7800, "limFlushOnly": 1 });
              if (!(((offResP.peak > 0) && (offResP.grTenthsDb === Math.min(120, (gain14ToGrTenthsDb(bsOneP.minComp14Seen) + gain14ToGrTenthsDb(bsOneP.minLim14Seen))))))) return false;
              for (var pk = 0; pk < nParity; pk++) {
                var exp1L = (((pk + 256) < nParity) ? oneSlabP.pcmL[(pk + 256)] : flSlabP.pcmL[((pk + 256) - nParity)]);
                var exp1R = (((pk + 256) < nParity) ? oneSlabP.pcmR[(pk + 256)] : flSlabP.pcmR[((pk + 256) - nParity)]);
                if (!(((oneInL[pk] === exp1L) && (oneInR[pk] === exp1R)))) return false;
              }
            }
            var dcTailL = new Int32Array(12000);
            var dcTailR = new Int32Array(12000);
            for (var dtI = 0; dtI < 400; dtI++) {
              dcTailL[dtI] = (1800000 + (triWave16384Fx(((dtI * 190) & 16383)) * 900));
              dcTailR[dtI] = ((-1400000) + (triWave16384Fx(((dtI * 270) & 16383)) * 850));
            }
            processStudioConsoleEqAndTapeInt24(dcTailL, dcTailR, 2);
            if (!(((dcTailL[11999] === 0) && (dcTailR[11999] === 0)))) return false;
            var dom7Chord = [0, 3863, 7020, 9688];
            for (var d7i = 0; d7i < dom7Chord.length; d7i++) {
              if (!((evalEchoConsonanceGate10(dom7Chord[d7i], (-1), (-1), dom7Chord) === 1024))) return false;
            }
            if (!((evalEchoConsonanceGate10(1117, (-1), (-1), dom7Chord) === 0))) return false;
            var badCode = false;
            try {
              encodeFx12(10240);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeFxPrimary((-1 * 0));
            } catch (e2) {
              badNegZ = (e2 instanceof RangeError);
            }
            if (!(badNegZ)) return false;
            var badHex = false;
            try {
              unpackAndHealPatchHex("ZZ900000000");
            } catch (e3) {
              badHex = (e3 instanceof RangeError);
            }
            if (!(badHex)) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_plateChamber,
            stepBusRev: pubStepBusRev_plateChamber,
            stepBlockFwd: pubStepBlockFwd_plateChamber,
            stepBlockRev: pubStepBlockRev_plateChamber,
            inspectBus: pubInspectBus_plateChamber,
            S26_PLATE_CAVITIES_4: S26_PLATE_CAVITIES_4,
            FX_DELAY_RATIOS_8: FX_DELAY_RATIOS_8,
            FX_PRESETS_6: FX_PRESETS_6,
            encodeFx12: encodeFx12,
            decodeFx12: decodeFx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            processChorusStereoInt24: processChorusStereoInt24,
            processPhaserStereoInt24: processPhaserStereoInt24,
            isConsonantIntervalTenths: isConsonantIntervalTenths,
            buildDelayHarmonicMap: buildDelayHarmonicMap,
            processDelayStereoInt24: processDelayStereoInt24,
            stepHouseholder4InvInto: stepHouseholder4InvInto,
            stepHouseholder4RevInto: stepHouseholder4RevInto,
            stepParabolicWeylFwdInto: stepParabolicWeylFwdInto,
            stepParabolicWeylRevInto: stepParabolicWeylRevInto,
            createLiveBusState: createLiveBusState,
            stepBusSlabInt24: stepBusSlabInt24,
            processFxRackInt24: processFxRackInt24,
            processHouseholderPlateInt24: processHouseholderPlateInt24,
            processRoomStereoInt24: processRoomStereoInt24,
            processStudioConsoleEqAndTapeInt24: processStudioConsoleEqAndTapeInt24,
            processBusCompressorStereoInt24: processBusCompressorStereoInt24,
            limitMasterBusInt24: limitMasterBusInt24,
            applyInsertChainInt24: applyInsertChainInt24,
            getPresetById: getPresetById
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeFx12,
            decode: decodeFxPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_fx_rack);
    })();

    return DQF;
  }

  install_music_fx_rack._dqfInstallId = "install_music_fx_rack";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_fx_rack);
  }
  if (root && root.DQF) {
    root.DQF.install_music_fx_rack = install_music_fx_rack;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_fx_rack: install_music_fx_rack };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
