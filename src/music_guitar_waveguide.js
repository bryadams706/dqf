/* @dqf-generated-from src/dqf/music_guitar_waveguide.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_guitar_waveguide.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_guitar_waveguide.cart.dqf
 * Bricks (1): dqf.guitar_waveguide
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_guitar_waveguide(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0116496:7322:057:05368";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorShr1 = _v3.floorShr1;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var euclidModV3 = _v3.euclidModV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;
    var assertOrbitalPort = DQF.assertOrbitalPort;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.guitar_waveguide",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        optional: ["dqf.music_core"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Pitch-locked 12-bit (77824..81919) dispersive modal steel-string electric guitar waveguide (3-tap symmetric linear-phase wooden bridge + 1st-order Thiran fractional delay, <= 25 cent-tenths pitch accuracy across 82..880 Hz, GW1 Chiral16 1-bit self-healing).",
          in: "12-bit GW1 guitar physics spec { stringGauge, pickMaterial, bridgeWoodDamp, pickupCoilVoicing, doubleTrackMode, sympatheticCoupling } or GW1 hex + [freqTenths] note array",
          out: "GW1 Chiral16 self-healing patch hex + 48 kHz Q10 dual-jack electric guitar string signal { jackL, jackR, tailEnv10, postPickQ10 }",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S23", "S27", "S38", "S89"],
          patch: {"prefix": "GW1", "base": 77824, "span": 4096, "fields": [["stringGauge", 2], ["pickMaterial", 2], ["bridgeWoodDamp", 2], ["pickupCoilVoicing", 2], ["doubleTrackMode", 2], ["sympatheticCoupling", 2]]},
          guards: ["Exact linear-phase 3-tap symmetric wooden bridge FIR (b, 1024-2b, b) + 1st-order Thiran fractional delay preserves <= 25 cent-tenths fundamental pitch lock across 82..880 Hz across all bridgeWoodDamp 0..3 settings (CLASS-33).", "Bijective 4,096-state GW1 (77824..81919) codec returning .code on decode (CLASS-17), 32/32 1-bit Chiral16 self-healing, zero-echo Exclusion Fence (CLASS-18), and zero amplitude-to-pitch sag wobble."]
        },
        uiSpec: {"socketKind": "pcm_source_int24", "title": "GW1 Dispersive Steel-String Waveguide", "patchPrefix": "GW1", "controls": [{"key": "stringGauge", "label": "String Gauge", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Light 9-42 Slinky"], [1, "1: Studio 10-46 Nickel"], [2, "2: Medium 11-49 Wound"], [3, "3: Heavy 12-54 Drop"]]}, {"key": "pickMaterial", "label": "Pick Material", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 2, "options": [[0, "0: Thumb & Felt"], [1, "1: Warm 60-mil Nylon"], [2, "2: Crisp 73-mil Tortex"], [3, "3: Heavy 114-mil Attack"]]}, {"key": "bridgeWoodDamp", "label": "Bridge Wood Damp", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Bright Brass Saddle"], [1, "1: Balanced Alder Bridge"], [2, "2: Warm Mahogany Sustain"], [3, "3: Muted Hollowbody"]]}, {"key": "pickupCoilVoicing", "label": "Pickup Voicing", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 0, "options": [[0, "0: Bridge PAF Humbucker"], [1, "1: Neck Alnico Single"], [2, "2: Pos-4 Dual-Coil Quack"], [3, "3: Hot Ceramic Rock Wall"]]}, {"key": "doubleTrackMode", "label": "Double-Track Lock", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Mono Direct Jack"], [1, "1: Tight Studio Double"], [2, "2: Wide Stereo Comb"], [3, "3: Quad Track Wall"]]}, {"key": "sympatheticCoupling", "label": "Bridge Resonance", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0: Isolated Dry String"], [1, "1: Subtle Wood Coupling"], [2, "2: Open Sympathetic Halo"], [3, "3: Full Tailpiece Ring"]]}]},
        datum: function () { return {"stringGauge": 1, "pickMaterial": 2, "bridgeWoodDamp": 1, "pickupCoilVoicing": 0, "doubleTrackMode": 1, "sympatheticCoupling": 1}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.gw1_jack_chamber` (alias: `jackChamber`, rail: `u24_pcm_rail`, R=8388607) ---
          var CHAMBER_JACKCHAMBER_R = 8388607;
          var CHAMBER_JACKCHAMBER_MAX = 16777214;
          var CHAMBER_JACKCHAMBER_FUSE = 4294967295;
          function orbFwd_jackChamber_0_bfly(bus, inOff, outOff) {
            var R = 8388607, RAIL_MAX = 16777214, FUSE = 4294967295;
            var Wa = bus[inOff + 0];
            var Wb = bus[inOff + 1];
            if (Wa === 4294967295 || Wa > 16777214 || Wb === 4294967295 || Wb > 16777214) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            if (!((((((Wa + Wb) - R) >= 0) && (((Wa + Wb) - R) <= 16777214)) && ((((Wa + R) - Wb) >= 0) && (((Wa + R) - Wb) <= 16777214))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            var _o0 = ((Wa + Wb) - R);
            var _o1 = ((Wa + R) - Wb);
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            return true;
          }
          function orbRev_jackChamber_0_bfly(bus, outOff, inOff) {
            var R = 8388607, RAIL_MAX = 16777214, FUSE = 4294967295;
            var Wc = bus[outOff + 0];
            var Wd = bus[outOff + 1];
            if (Wc === 4294967295 || Wc > 16777214 || Wd === 4294967295 || Wd > 16777214) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            if (!(((((Wc & 1) ^ (R & 1)) === ((Wd & 1) ^ (R & 1))) && ((Wc + (R * 2)) >= Wd)))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            var _i0 = cleanZero(((Wc + Wd)) >> 1);
            var _i1 = cleanZero((((Wc + (R * 2)) - Wd)) >> 1);
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            return true;
          }
          function latchTailFuseFwd_jackChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 2; k++) bus[2 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_jackChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 2; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_jackChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBusFwd: expected 2-wire array on u24_pcm_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.guitar_waveguide.jackChamber.in[" + i + "]");
              if (v < 0 || v > 16777214) {
                latchTailFuseFwd_jackChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.jackChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..16777214].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_jackChamber_0_bfly(bus, 0, 2)) {
              latchTailFuseFwd_jackChamber(ch, 1);
              throw new RangeError("dqf.guitar_waveguide.jackChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_FWD).");
            }
            return [bus[2], bus[3]];
          }
      
          function stepBusRev_jackChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBusRev: expected 2-wire array on u24_pcm_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.guitar_waveguide.jackChamber.out[" + i + "]");
              if (v < 0 || v > 16777214) {
                latchHeadFuseRev_jackChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.jackChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..16777214].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_jackChamber_0_bfly(bus, 2, 0)) {
              latchHeadFuseRev_jackChamber(ch, 0);
              throw new RangeError("dqf.guitar_waveguide.jackChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_jackChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.guitar_waveguide.jackChamber.signedIn[" + i + "]");
              if (s < -8388607 || s > 8388607) {
                latchTailFuseFwd_jackChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.jackChamber: signed input " + s + " exceeds u24_pcm_rail +-R (8388607).");
              }
              uIn.push(s + 8388607);
            }
            var uOut = stepBusFwd_jackChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 2; j++) sOut.push(cleanZero(uOut[j] - 8388607));
            return sOut;
          }
      
          function stepSignedRev_jackChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.guitar_waveguide.jackChamber.signedOut[" + i + "]");
              if (s < -8388607 || s > 8388607) {
                latchHeadFuseRev_jackChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.jackChamber: signed output " + s + " exceeds u24_pcm_rail +-R (8388607).");
              }
              uOut.push(s + 8388607);
            }
            var uIn = stepBusRev_jackChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 2; j++) sIn.push(cleanZero(uIn[j] - 8388607));
            return sIn;
          }
      
          function stepBlockFwd_jackChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.guitar_waveguide.jackChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -8388607 || sv > 8388607) {
                latchTailFuseFwd_jackChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: signed sample " + sv + " exceeds u24_pcm_rail +-R (8388607).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 8388607;
              if (!orbFwd_jackChamber_0_bfly(bus, 0, 2)) {
                latchTailFuseFwd_jackChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 8388607);
            }
            return nf;
          }
      
          function stepBlockRev_jackChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.guitar_waveguide.jackChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 2) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -8388607 || sv > 8388607) {
                latchHeadFuseRev_jackChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: signed sample " + sv + " exceeds u24_pcm_rail +-R (8388607).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[2 + i] = outBuf[bOut + i] + 8388607;
              if (!orbRev_jackChamber_0_bfly(bus, 2, 0)) {
                latchHeadFuseRev_jackChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.jackChamber.stepBlockRev: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 8388607);
            }
            return nf;
          }
      
          function inspectBus_jackChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.gw1_jack_chamber",
              rail: "u24_pcm_rail",
              railR: 8388607,
              railMax: 16777214,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 8388607)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 8388607))] },
            { stage: "bfly", raw: [bus[2], bus[3]], delta: [(bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 8388607)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 8388607))] }
              ]
            };
          }
      
          function createChamber_jackChamber() {
            var bus = new Uint32Array(4);
            for (var bi = 0; bi < 4; bi++) bus[bi] = 8388607;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_jackChamber,
              stepBusRev: pubStepBusRev_jackChamber,
              stepSignedFwd: pubStepSignedFwd_jackChamber,
              stepSignedRev: pubStepSignedRev_jackChamber,
              stepBlockFwd: pubStepBlockFwd_jackChamber,
              stepBlockRev: pubStepBlockRev_jackChamber,
              inspectBus: pubInspectBus_jackChamber
            };
          }
          function pubStepBusFwd_jackChamber(uIn) { return stepBusFwd_jackChamber(chamber_jackChamber, uIn); }
          function pubStepBusRev_jackChamber(uOut) { return stepBusRev_jackChamber(chamber_jackChamber, uOut); }
          function pubStepSignedFwd_jackChamber(sIn) { return stepSignedFwd_jackChamber(chamber_jackChamber, sIn); }
          function pubStepSignedRev_jackChamber(sOut) { return stepSignedRev_jackChamber(chamber_jackChamber, sOut); }
          function pubStepBlockFwd_jackChamber(inB, outB, nf) { return stepBlockFwd_jackChamber(chamber_jackChamber, inB, outB, nf); }
          function pubStepBlockRev_jackChamber(outB, inB, nf) { return stepBlockRev_jackChamber(chamber_jackChamber, outB, inB, nf); }
          function pubInspectBus_jackChamber() { return inspectBus_jackChamber(chamber_jackChamber); }
          var chamber_jackChamber = createChamber_jackChamber();
          // --- Enclosed `BASE` Chamber `dqf.base.s27_svf_chamber` (alias: `svfChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_SVFCHAMBER_R = 54794158;
          var CHAMBER_SVFCHAMBER_MAX = 109588316;
          var CHAMBER_SVFCHAMBER_FUSE = 4294967295;
          function orbFwd_svfChamber_0_s1(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wx = bus[inOff + 0];
            var Wbp = bus[inOff + 1];
            var Wlp = bus[inOff + 2];
            var WrD = bus[inOff + 3];
            var WrBp = bus[inOff + 4];
            var WrLp = bus[inOff + 5];
            var Wf = bus[inOff + 6];
            var Wq = bus[inOff + 7];
            if (Wx === 4294967295 || Wx > 109588316 || Wbp === 4294967295 || Wbp > 109588316 || Wlp === 4294967295 || Wlp > 109588316 || WrD === 4294967295 || WrD > 109588316 || WrBp === 4294967295 || WrBp > 109588316 || WrLp === 4294967295 || WrLp > 109588316 || Wf === 4294967295 || Wf > 109588316 || Wq === 4294967295 || Wq > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var WbpH = (R + floorDivPow2V3(Wbp - R, 1024));
            var WbpL = (R + euclidModV3(Wbp - R, 1024));
            var WsD = (((R + cleanZero((Wq - R) * (WbpL - R))) + WrD) - R);
            var WqDL = (R + floorDivPow2V3(WsD - R, 1024));
            var WdH = (R + cleanZero((Wq - R) * (WbpH - R)));
            var Wdamp = ((WdH + WqDL) - R);
            var Whp0 = (((Wx - Wlp) + R) - (Wdamp - R));
            if (!(((((WrD >= R) && (WrD <= (R + 1023))) && ((Wq >= R) && (Wq <= (R + 1024)))) && ((Whp0 >= 0) && (Whp0 <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var WbpH = (R + floorDivPow2V3(Wbp - R, 1024));
            var WbpL = (R + euclidModV3(Wbp - R, 1024));
            var WsD = (((R + cleanZero((Wq - R) * (WbpL - R))) + WrD) - R);
            var WqDL = (R + floorDivPow2V3(WsD - R, 1024));
            var WrDNext = (R + euclidModV3(WsD - R, 1024));
            var WdH = (R + cleanZero((Wq - R) * (WbpH - R)));
            var Wdamp = ((WdH + WqDL) - R);
            var _o0 = (((Wx - Wlp) + R) - (Wdamp - R));
            var _o1 = Wbp;
            var _o2 = Wlp;
            var _o3 = WrDNext;
            var _o4 = WrBp;
            var _o5 = WrLp;
            var _o6 = Wf;
            var _o7 = Wq;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX || _o3 < 0 || _o3 > RAIL_MAX || _o4 < 0 || _o4 > RAIL_MAX || _o5 < 0 || _o5 > RAIL_MAX || _o6 < 0 || _o6 > RAIL_MAX || _o7 < 0 || _o7 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            bus[outOff + 3] = _o3;
            bus[outOff + 4] = _o4;
            bus[outOff + 5] = _o5;
            bus[outOff + 6] = _o6;
            bus[outOff + 7] = _o7;
            return true;
          }
          function orbRev_svfChamber_0_s1(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Whp = bus[outOff + 0];
            var Wbp1 = bus[outOff + 1];
            var Wlp1 = bus[outOff + 2];
            var WrD1 = bus[outOff + 3];
            var WrBp1 = bus[outOff + 4];
            var WrLp1 = bus[outOff + 5];
            var Wf1 = bus[outOff + 6];
            var Wq1 = bus[outOff + 7];
            if (Whp === 4294967295 || Whp > 109588316 || Wbp1 === 4294967295 || Wbp1 > 109588316 || Wlp1 === 4294967295 || Wlp1 > 109588316 || WrD1 === 4294967295 || WrD1 > 109588316 || WrBp1 === 4294967295 || WrBp1 > 109588316 || WrLp1 === 4294967295 || WrLp1 > 109588316 || Wf1 === 4294967295 || Wf1 > 109588316 || Wq1 === 4294967295 || Wq1 > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WbpHR = (R + floorDivPow2V3(Wbp1 - R, 1024));
            var WbpLR = (R + euclidModV3(Wbp1 - R, 1024));
            var WpLR = (R + cleanZero((Wq1 - R) * (WbpLR - R)));
            var WnumR = (((WpLR + 1023) - WrD1) + R);
            var WqDLR = (R + floorDivPow2V3(WnumR - R, 1024));
            var WdHR = (R + cleanZero((Wq1 - R) * (WbpHR - R)));
            var WdampR = ((WdHR + WqDLR) - R);
            var WxPrev = (((Whp + Wlp1) - R) + (WdampR - R));
            if (!(((((WrD1 >= R) && (WrD1 <= (R + 1023))) && ((Wq1 >= R) && (Wq1 <= (R + 1024)))) && ((WxPrev >= 0) && (WxPrev <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WbpHR = (R + floorDivPow2V3(Wbp1 - R, 1024));
            var WbpLR = (R + euclidModV3(Wbp1 - R, 1024));
            var WpLR = (R + cleanZero((Wq1 - R) * (WbpLR - R)));
            var WnumR = (((WpLR + 1023) - WrD1) + R);
            var WqDLR = (R + floorDivPow2V3(WnumR - R, 1024));
            var WrDPrev = (((R + (((WqDLR - R) * 1024) + (WrD1 - R))) - WpLR) + R);
            var WdHR = (R + cleanZero((Wq1 - R) * (WbpHR - R)));
            var WdampR = ((WdHR + WqDLR) - R);
            var _i0 = (((Whp + Wlp1) - R) + (WdampR - R));
            var _i1 = Wbp1;
            var _i2 = Wlp1;
            var _i3 = WrDPrev;
            var _i4 = WrBp1;
            var _i5 = WrLp1;
            var _i6 = Wf1;
            var _i7 = Wq1;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX || _i3 < 0 || _i3 > RAIL_MAX || _i4 < 0 || _i4 > RAIL_MAX || _i5 < 0 || _i5 > RAIL_MAX || _i6 < 0 || _i6 > RAIL_MAX || _i7 < 0 || _i7 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            bus[inOff + 3] = _i3;
            bus[inOff + 4] = _i4;
            bus[inOff + 5] = _i5;
            bus[inOff + 6] = _i6;
            bus[inOff + 7] = _i7;
            return true;
          }
          function orbFwd_svfChamber_1_s2(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Whp = bus[inOff + 0];
            var Wbp1 = bus[inOff + 1];
            var Wlp1 = bus[inOff + 2];
            var WrD1 = bus[inOff + 3];
            var WrBp1 = bus[inOff + 4];
            var WrLp1 = bus[inOff + 5];
            var Wf1 = bus[inOff + 6];
            var Wq1 = bus[inOff + 7];
            if (Whp === 4294967295 || Whp > 109588316 || Wbp1 === 4294967295 || Wbp1 > 109588316 || Wlp1 === 4294967295 || Wlp1 > 109588316 || WrD1 === 4294967295 || WrD1 > 109588316 || WrBp1 === 4294967295 || WrBp1 > 109588316 || WrLp1 === 4294967295 || WrLp1 > 109588316 || Wf1 === 4294967295 || Wf1 > 109588316 || Wq1 === 4294967295 || Wq1 > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var WhpH = (R + floorDivPow2V3(Whp - R, 1024));
            var WhpL = (R + euclidModV3(Whp - R, 1024));
            var WsBp = (((R + cleanZero((Wf1 - R) * (WhpL - R))) + WrBp1) - R);
            var WqBpL = (R + floorDivPow2V3(WsBp - R, 1024));
            var WdBpH = (R + cleanZero((Wf1 - R) * (WhpH - R)));
            var WbpNext = (((Wbp1 + WdBpH) - R) + (WqBpL - R));
            if (!(((((WrBp1 >= R) && (WrBp1 <= (R + 1023))) && ((Wf1 >= R) && (Wf1 <= (R + 1024)))) && ((WbpNext >= 0) && (WbpNext <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var WhpH = (R + floorDivPow2V3(Whp - R, 1024));
            var WhpL = (R + euclidModV3(Whp - R, 1024));
            var WsBp = (((R + cleanZero((Wf1 - R) * (WhpL - R))) + WrBp1) - R);
            var WqBpL = (R + floorDivPow2V3(WsBp - R, 1024));
            var WrBpNext = (R + euclidModV3(WsBp - R, 1024));
            var WdBpH = (R + cleanZero((Wf1 - R) * (WhpH - R)));
            var _o0 = Whp;
            var _o1 = (((Wbp1 + WdBpH) - R) + (WqBpL - R));
            var _o2 = Wlp1;
            var _o3 = WrD1;
            var _o4 = WrBpNext;
            var _o5 = WrLp1;
            var _o6 = Wf1;
            var _o7 = Wq1;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX || _o3 < 0 || _o3 > RAIL_MAX || _o4 < 0 || _o4 > RAIL_MAX || _o5 < 0 || _o5 > RAIL_MAX || _o6 < 0 || _o6 > RAIL_MAX || _o7 < 0 || _o7 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            bus[outOff + 3] = _o3;
            bus[outOff + 4] = _o4;
            bus[outOff + 5] = _o5;
            bus[outOff + 6] = _o6;
            bus[outOff + 7] = _o7;
            return true;
          }
          function orbRev_svfChamber_1_s2(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Whp2 = bus[outOff + 0];
            var Wbp2 = bus[outOff + 1];
            var Wlp2 = bus[outOff + 2];
            var WrD2 = bus[outOff + 3];
            var WrBp2 = bus[outOff + 4];
            var WrLp2 = bus[outOff + 5];
            var Wf2 = bus[outOff + 6];
            var Wq2 = bus[outOff + 7];
            if (Whp2 === 4294967295 || Whp2 > 109588316 || Wbp2 === 4294967295 || Wbp2 > 109588316 || Wlp2 === 4294967295 || Wlp2 > 109588316 || WrD2 === 4294967295 || WrD2 > 109588316 || WrBp2 === 4294967295 || WrBp2 > 109588316 || WrLp2 === 4294967295 || WrLp2 > 109588316 || Wf2 === 4294967295 || Wf2 > 109588316 || Wq2 === 4294967295 || Wq2 > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WhpHR = (R + floorDivPow2V3(Whp2 - R, 1024));
            var WhpLR = (R + euclidModV3(Whp2 - R, 1024));
            var WpBpLR = (R + cleanZero((Wf2 - R) * (WhpLR - R)));
            var WnumBpR = (((WpBpLR + 1023) - WrBp2) + R);
            var WqBpLR = (R + floorDivPow2V3(WnumBpR - R, 1024));
            var WdBpHR = (R + cleanZero((Wf2 - R) * (WhpHR - R)));
            var WbpPrev = (((Wbp2 - WdBpHR) + R) - (WqBpLR - R));
            if (!(((((WrBp2 >= R) && (WrBp2 <= (R + 1023))) && ((Wf2 >= R) && (Wf2 <= (R + 1024)))) && ((WbpPrev >= 0) && (WbpPrev <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WhpHR = (R + floorDivPow2V3(Whp2 - R, 1024));
            var WhpLR = (R + euclidModV3(Whp2 - R, 1024));
            var WpBpLR = (R + cleanZero((Wf2 - R) * (WhpLR - R)));
            var WnumBpR = (((WpBpLR + 1023) - WrBp2) + R);
            var WqBpLR = (R + floorDivPow2V3(WnumBpR - R, 1024));
            var WrBpPrev = (((R + (((WqBpLR - R) * 1024) + (WrBp2 - R))) - WpBpLR) + R);
            var WdBpHR = (R + cleanZero((Wf2 - R) * (WhpHR - R)));
            var _i0 = Whp2;
            var _i1 = (((Wbp2 - WdBpHR) + R) - (WqBpLR - R));
            var _i2 = Wlp2;
            var _i3 = WrD2;
            var _i4 = WrBpPrev;
            var _i5 = WrLp2;
            var _i6 = Wf2;
            var _i7 = Wq2;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX || _i3 < 0 || _i3 > RAIL_MAX || _i4 < 0 || _i4 > RAIL_MAX || _i5 < 0 || _i5 > RAIL_MAX || _i6 < 0 || _i6 > RAIL_MAX || _i7 < 0 || _i7 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            bus[inOff + 3] = _i3;
            bus[inOff + 4] = _i4;
            bus[inOff + 5] = _i5;
            bus[inOff + 6] = _i6;
            bus[inOff + 7] = _i7;
            return true;
          }
          function orbFwd_svfChamber_2_s3(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Whp2 = bus[inOff + 0];
            var Wbp2 = bus[inOff + 1];
            var Wlp2 = bus[inOff + 2];
            var WrD2 = bus[inOff + 3];
            var WrBp2 = bus[inOff + 4];
            var WrLp2 = bus[inOff + 5];
            var Wf2 = bus[inOff + 6];
            var Wq2 = bus[inOff + 7];
            if (Whp2 === 4294967295 || Whp2 > 109588316 || Wbp2 === 4294967295 || Wbp2 > 109588316 || Wlp2 === 4294967295 || Wlp2 > 109588316 || WrD2 === 4294967295 || WrD2 > 109588316 || WrBp2 === 4294967295 || WrBp2 > 109588316 || WrLp2 === 4294967295 || WrLp2 > 109588316 || Wf2 === 4294967295 || Wf2 > 109588316 || Wq2 === 4294967295 || Wq2 > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var Wbp2H = (R + floorDivPow2V3(Wbp2 - R, 1024));
            var Wbp2L = (R + euclidModV3(Wbp2 - R, 1024));
            var WsLp = (((R + cleanZero((Wf2 - R) * (Wbp2L - R))) + WrLp2) - R);
            var WqLpL = (R + floorDivPow2V3(WsLp - R, 1024));
            var WdLpH = (R + cleanZero((Wf2 - R) * (Wbp2H - R)));
            var WlpNext = (((Wlp2 + WdLpH) - R) + (WqLpL - R));
            if (!(((((WrLp2 >= R) && (WrLp2 <= (R + 1023))) && ((Wf2 >= R) && (Wf2 <= (R + 1024)))) && ((WlpNext >= 0) && (WlpNext <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var Wbp2H = (R + floorDivPow2V3(Wbp2 - R, 1024));
            var Wbp2L = (R + euclidModV3(Wbp2 - R, 1024));
            var WsLp = (((R + cleanZero((Wf2 - R) * (Wbp2L - R))) + WrLp2) - R);
            var WqLpL = (R + floorDivPow2V3(WsLp - R, 1024));
            var WrLpNext = (R + euclidModV3(WsLp - R, 1024));
            var WdLpH = (R + cleanZero((Wf2 - R) * (Wbp2H - R)));
            var _o0 = Whp2;
            var _o1 = Wbp2;
            var _o2 = (((Wlp2 + WdLpH) - R) + (WqLpL - R));
            var _o3 = WrD2;
            var _o4 = WrBp2;
            var _o5 = WrLpNext;
            var _o6 = Wf2;
            var _o7 = Wq2;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX || _o3 < 0 || _o3 > RAIL_MAX || _o4 < 0 || _o4 > RAIL_MAX || _o5 < 0 || _o5 > RAIL_MAX || _o6 < 0 || _o6 > RAIL_MAX || _o7 < 0 || _o7 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            bus[outOff + 3] = _o3;
            bus[outOff + 4] = _o4;
            bus[outOff + 5] = _o5;
            bus[outOff + 6] = _o6;
            bus[outOff + 7] = _o7;
            return true;
          }
          function orbRev_svfChamber_2_s3(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WhpO = bus[outOff + 0];
            var WbpO = bus[outOff + 1];
            var WlpO = bus[outOff + 2];
            var WrDO = bus[outOff + 3];
            var WrBpO = bus[outOff + 4];
            var WrLpO = bus[outOff + 5];
            var WfO = bus[outOff + 6];
            var WqO = bus[outOff + 7];
            if (WhpO === 4294967295 || WhpO > 109588316 || WbpO === 4294967295 || WbpO > 109588316 || WlpO === 4294967295 || WlpO > 109588316 || WrDO === 4294967295 || WrDO > 109588316 || WrBpO === 4294967295 || WrBpO > 109588316 || WrLpO === 4294967295 || WrLpO > 109588316 || WfO === 4294967295 || WfO > 109588316 || WqO === 4294967295 || WqO > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WbpOHR = (R + floorDivPow2V3(WbpO - R, 1024));
            var WbpOLR = (R + euclidModV3(WbpO - R, 1024));
            var WpLpLR = (R + cleanZero((WfO - R) * (WbpOLR - R)));
            var WnumLpR = (((WpLpLR + 1023) - WrLpO) + R);
            var WqLpLR = (R + floorDivPow2V3(WnumLpR - R, 1024));
            var WdLpHR = (R + cleanZero((WfO - R) * (WbpOHR - R)));
            var WlpPrev = (((WlpO - WdLpHR) + R) - (WqLpLR - R));
            if (!(((((WrLpO >= R) && (WrLpO <= (R + 1023))) && ((WfO >= R) && (WfO <= (R + 1024)))) && ((WlpPrev >= 0) && (WlpPrev <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WbpOHR = (R + floorDivPow2V3(WbpO - R, 1024));
            var WbpOLR = (R + euclidModV3(WbpO - R, 1024));
            var WpLpLR = (R + cleanZero((WfO - R) * (WbpOLR - R)));
            var WnumLpR = (((WpLpLR + 1023) - WrLpO) + R);
            var WqLpLR = (R + floorDivPow2V3(WnumLpR - R, 1024));
            var WrLpPrev = (((R + (((WqLpLR - R) * 1024) + (WrLpO - R))) - WpLpLR) + R);
            var WdLpHR = (R + cleanZero((WfO - R) * (WbpOHR - R)));
            var _i0 = WhpO;
            var _i1 = WbpO;
            var _i2 = (((WlpO - WdLpHR) + R) - (WqLpLR - R));
            var _i3 = WrDO;
            var _i4 = WrBpO;
            var _i5 = WrLpPrev;
            var _i6 = WfO;
            var _i7 = WqO;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX || _i3 < 0 || _i3 > RAIL_MAX || _i4 < 0 || _i4 > RAIL_MAX || _i5 < 0 || _i5 > RAIL_MAX || _i6 < 0 || _i6 > RAIL_MAX || _i7 < 0 || _i7 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            bus[inOff + 3] = _i3;
            bus[inOff + 4] = _i4;
            bus[inOff + 5] = _i5;
            bus[inOff + 6] = _i6;
            bus[inOff + 7] = _i7;
            return true;
          }
          function latchTailFuseFwd_svfChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 8; k++) bus[8 + k] = 4294967295; }
            if (fromStage <= 2) { for (var k = 0; k < 8; k++) bus[16 + k] = 4294967295; }
            if (fromStage <= 3) { for (var k = 0; k < 8; k++) bus[24 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_svfChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 2) { for (var k = 0; k < 8; k++) bus[16 + k] = 4294967295; }
            if (fromStage >= 1) { for (var k = 0; k < 8; k++) bus[8 + k] = 4294967295; }
            if (fromStage >= 0) { for (var k = 0; k < 8; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_svfChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 8) {
              throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.guitar_waveguide.svfChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.svfChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
              latchTailFuseFwd_svfChamber(ch, 1);
              throw new RangeError("dqf.guitar_waveguide.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
              latchTailFuseFwd_svfChamber(ch, 2);
              throw new RangeError("dqf.guitar_waveguide.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
              latchTailFuseFwd_svfChamber(ch, 3);
              throw new RangeError("dqf.guitar_waveguide.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_FWD).");
            }
            return [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]];
          }
      
          function stepBusRev_svfChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.guitar_waveguide.svfChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.guitar_waveguide.svfChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[24 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
              latchHeadFuseRev_svfChamber(ch, 2);
              throw new RangeError("dqf.guitar_waveguide.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_REV).");
            }
            if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
              latchHeadFuseRev_svfChamber(ch, 1);
              throw new RangeError("dqf.guitar_waveguide.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_REV).");
            }
            if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
              latchHeadFuseRev_svfChamber(ch, 0);
              throw new RangeError("dqf.guitar_waveguide.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_svfChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.guitar_waveguide.svfChamber.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.guitar_waveguide.svfChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.svfChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_svfChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 8; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_svfChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 8) {
              throw new RangeError("dqf.guitar_waveguide.svfChamber.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.guitar_waveguide.svfChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.guitar_waveguide.svfChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_svfChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 8; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_svfChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.guitar_waveguide.svfChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.guitar_waveguide.svfChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
                latchTailFuseFwd_svfChamber(ch, 2);
                throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
                latchTailFuseFwd_svfChamber(ch, 3);
                throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[24 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_svfChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.guitar_waveguide.svfChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.guitar_waveguide.svfChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[24 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
                latchHeadFuseRev_svfChamber(ch, 1);
                throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
                latchHeadFuseRev_svfChamber(ch, 0);
                throw new RangeError("dqf.guitar_waveguide.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              var bIn = f * 8;
              for (var j = 0; j < 8; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_svfChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.s27_svf_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158)), (bus[6] === 4294967295 ? "BREAKER" : cleanZero(bus[6] - 54794158)), (bus[7] === 4294967295 ? "BREAKER" : cleanZero(bus[7] - 54794158))] },
            { stage: "s1", raw: [bus[8], bus[9], bus[10], bus[11], bus[12], bus[13], bus[14], bus[15]], delta: [(bus[8] === 4294967295 ? "BREAKER" : cleanZero(bus[8] - 54794158)), (bus[9] === 4294967295 ? "BREAKER" : cleanZero(bus[9] - 54794158)), (bus[10] === 4294967295 ? "BREAKER" : cleanZero(bus[10] - 54794158)), (bus[11] === 4294967295 ? "BREAKER" : cleanZero(bus[11] - 54794158)), (bus[12] === 4294967295 ? "BREAKER" : cleanZero(bus[12] - 54794158)), (bus[13] === 4294967295 ? "BREAKER" : cleanZero(bus[13] - 54794158)), (bus[14] === 4294967295 ? "BREAKER" : cleanZero(bus[14] - 54794158)), (bus[15] === 4294967295 ? "BREAKER" : cleanZero(bus[15] - 54794158))] },
            { stage: "s2", raw: [bus[16], bus[17], bus[18], bus[19], bus[20], bus[21], bus[22], bus[23]], delta: [(bus[16] === 4294967295 ? "BREAKER" : cleanZero(bus[16] - 54794158)), (bus[17] === 4294967295 ? "BREAKER" : cleanZero(bus[17] - 54794158)), (bus[18] === 4294967295 ? "BREAKER" : cleanZero(bus[18] - 54794158)), (bus[19] === 4294967295 ? "BREAKER" : cleanZero(bus[19] - 54794158)), (bus[20] === 4294967295 ? "BREAKER" : cleanZero(bus[20] - 54794158)), (bus[21] === 4294967295 ? "BREAKER" : cleanZero(bus[21] - 54794158)), (bus[22] === 4294967295 ? "BREAKER" : cleanZero(bus[22] - 54794158)), (bus[23] === 4294967295 ? "BREAKER" : cleanZero(bus[23] - 54794158))] },
            { stage: "s3", raw: [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]], delta: [(bus[24] === 4294967295 ? "BREAKER" : cleanZero(bus[24] - 54794158)), (bus[25] === 4294967295 ? "BREAKER" : cleanZero(bus[25] - 54794158)), (bus[26] === 4294967295 ? "BREAKER" : cleanZero(bus[26] - 54794158)), (bus[27] === 4294967295 ? "BREAKER" : cleanZero(bus[27] - 54794158)), (bus[28] === 4294967295 ? "BREAKER" : cleanZero(bus[28] - 54794158)), (bus[29] === 4294967295 ? "BREAKER" : cleanZero(bus[29] - 54794158)), (bus[30] === 4294967295 ? "BREAKER" : cleanZero(bus[30] - 54794158)), (bus[31] === 4294967295 ? "BREAKER" : cleanZero(bus[31] - 54794158))] }
              ]
            };
          }
      
          function createChamber_svfChamber() {
            var bus = new Uint32Array(32);
            for (var bi = 0; bi < 32; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_svfChamber,
              stepBusRev: pubStepBusRev_svfChamber,
              stepSignedFwd: pubStepSignedFwd_svfChamber,
              stepSignedRev: pubStepSignedRev_svfChamber,
              stepBlockFwd: pubStepBlockFwd_svfChamber,
              stepBlockRev: pubStepBlockRev_svfChamber,
              inspectBus: pubInspectBus_svfChamber
            };
          }
          function pubStepBusFwd_svfChamber(uIn) { return stepBusFwd_svfChamber(chamber_svfChamber, uIn); }
          function pubStepBusRev_svfChamber(uOut) { return stepBusRev_svfChamber(chamber_svfChamber, uOut); }
          function pubStepSignedFwd_svfChamber(sIn) { return stepSignedFwd_svfChamber(chamber_svfChamber, sIn); }
          function pubStepSignedRev_svfChamber(sOut) { return stepSignedRev_svfChamber(chamber_svfChamber, sOut); }
          function pubStepBlockFwd_svfChamber(inB, outB, nf) { return stepBlockFwd_svfChamber(chamber_svfChamber, inB, outB, nf); }
          function pubStepBlockRev_svfChamber(outB, inB, nf) { return stepBlockRev_svfChamber(chamber_svfChamber, outB, inB, nf); }
          function pubInspectBus_svfChamber() { return inspectBus_svfChamber(chamber_svfChamber); }
          var chamber_svfChamber = createChamber_svfChamber();
          var z2Port = ports["z2.p0_quadrature"];
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var prngPort = ports["dqf.prng_weyl"];
          var _optRef_corePort = null;
          function _getOpt_corePort() {
            if (_optRef_corePort !== null) return _optRef_corePort;
            _optRef_corePort = ports.optional("dqf.music_core");
            return _optRef_corePort;
          }
          var corePort = {
            get: _getOpt_corePort,
            get ops() { var p = _getOpt_corePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_corePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_corePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_corePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_corePort(); return p ? p.stepRev : null; }
          };
          var SAMPLE_RATE = 48000;
          var GW1_BASE = 77824;
          var GW1_SPAN = 4096;
          var GW1_WIRE_TAG = 45056;
          var HELIX_SIN_QUAD65 = new Int16Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var GW_PRESETS_6 = [{"id": "studio_nickel_balanced", "title": "Studio .010 Nickel + Alder/PAF Pitch-Locked Standard", "spec": {"stringGauge": 1, "pickMaterial": 2, "bridgeWoodDamp": 1, "pickupCoilVoicing": 0, "doubleTrackMode": 1, "sympatheticCoupling": 1}}, {"id": "lavier_alnico_clean_bell", "title": "Alnico-V Clean Bell (.009 Slinky + Finger/Felt Chime)", "spec": {"stringGauge": 0, "pickMaterial": 0, "bridgeWoodDamp": 0, "pickupCoilVoicing": 1, "doubleTrackMode": 0, "sympatheticCoupling": 0}}, {"id": "les_paul_mahogany_sing", "title": "Mahogany .011 Woman-Tone Singing Lead (Neck/PAF)", "spec": {"stringGauge": 2, "pickMaterial": 3, "bridgeWoodDamp": 2, "pickupCoilVoicing": 0, "doubleTrackMode": 1, "sympatheticCoupling": 1}}, {"id": "pos4_strat_quack_sparkle", "title": "Pos-4 Dual-Coil Strat/JM Clean & Edge-Breakup Quack", "spec": {"stringGauge": 0, "pickMaterial": 1, "bridgeWoodDamp": 1, "pickupCoilVoicing": 2, "doubleTrackMode": 2, "sympatheticCoupling": 0}}, {"id": "seattle_drop_heavy_wall", "title": "Heavy .012 Wound Riff + Wide Double-Track Rock Wall", "spec": {"stringGauge": 3, "pickMaterial": 2, "bridgeWoodDamp": 1, "pickupCoilVoicing": 3, "doubleTrackMode": 3, "sympatheticCoupling": 2}}, {"id": "dry_nickel_direct", "title": "Dry .010 Nickel Direct Jack (0 Haas Comb, 0 Halo Ring)", "spec": {"stringGauge": 1, "pickMaterial": 2, "bridgeWoodDamp": 1, "pickupCoilVoicing": 0, "doubleTrackMode": 0, "sympatheticCoupling": 0}}, {"id": "warm_jazz_hollow_velvet", "title": "Hollowbody Velvet Thumb (.011 Flatwound + Muted Bridge)", "spec": {"stringGauge": 2, "pickMaterial": 0, "bridgeWoodDamp": 3, "pickupCoilVoicing": 1, "doubleTrackMode": 0, "sympatheticCoupling": 0}}];
          var GW1_ALLOWED_KEYS = {"code": 1, "stringGauge": 1, "pickMaterial": 1, "bridgeWoodDamp": 1, "pickupCoilVoicing": 1, "doubleTrackMode": 1, "sympatheticCoupling": 1};
          var STEEL_MODAL_V256 = new Int32Array([0]);
          var STEEL_MODAL_H256 = new Int32Array([0]);
          var GW1_PICK_PROFILE_SCHEMA = {"pickProfile": {"kind": "int", "min": 0, "max": 1, "required": true}};
          function sin16384Q10Gw(ph14In) {
            /* @dqf:L147 [= MESH] */
            var p = (ph14In & 16383);
            var quad = (((p) >>> 0) >>> (12));
            var rem = (p & 4095);
            var idx = (((quad === 1) || (quad === 3)) ? (4096 - rem) : rem);
            var i0 = (((idx) >>> 0) >>> (6));
            var frac = (idx & 63);
            var v0 = HELIX_SIN_QUAD65[i0];
            var v1 = HELIX_SIN_QUAD65[((i0 < 64) ? (i0 + 1) : 64)];
            var mag = (v0 + floorDivPow2V3(((v1 - v0) * frac), 64));
            return ((mag === 0) ? 0 : ((quad >= 2) ? (-mag) : mag));
          }
          function buildSteelModalTable256(isTakeR) {
            /* @dqf:L162 [= MESH] */
            var tbl = new Int32Array(256);
            var ph12 = (isTakeR ? [0, 4096, 9871, 2315, 13421, 5912, 14890, 1123, 8432, 12109, 3765, 15102, 6821] : [0, 0, 6151, 12937, 3419, 10783, 1987, 14561, 7613, 4911, 11827, 2671, 9319]);
            var tapR = (isTakeR ? 184 : 150);
            var sum = 0;
            for (var i = 0; i < 256; i++) {
              var baseAng = (i * 64);
              var acc = 0;
              for (var h = 1; h <= 12; h++) {
                var nodeAng = (cleanZero(Math.trunc((((h * 8192) * tapR)) / 1024)) & 16383);
                var nodeSin = Math.max(170, Math.abs(sin16384Q10Gw(nodeAng)));
                var amp = truncDivV3((nodeSin * 760), (820 + ((h - 1) * 485)));
                acc = (acc + floorDivPow2V3((sin16384Q10Gw((((baseAng * h) + ph12[h]) & 16383)) * amp), 1024));
              }
              tbl[i] = acc;
              sum = (sum + acc);
            }
            var mean = cleanZero(Math.trunc((sum) / 256));
            for (var k = 0; k < 256; k++) {
              tbl[k] = (tbl[k] - mean);
            }
            return tbl;
          }
          function checkGwField2b(s, key, defVal) {
            /* @dqf:L190 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("GW1." + key));
            if (((n < 0) || (n > 3))) {
              throw new RangeError((((("dqf.guitar_waveguide: " + key) + "=") + n) + " outside [0..3]"));
            }
            return n;
          }
          function normalizeSpec(specIn) {
            /* @dqf:L203 [= MESH] */
            var s = (specIn || {});
            return { "stringGauge": clampIntV3(((s.stringGauge !== undefined) ? cleanZero(Math.trunc(s.stringGauge)) : 1), 0, 3), "pickMaterial": clampIntV3(((s.pickMaterial !== undefined) ? cleanZero(Math.trunc(s.pickMaterial)) : 2), 0, 3), "bridgeWoodDamp": clampIntV3(((s.bridgeWoodDamp !== undefined) ? cleanZero(Math.trunc(s.bridgeWoodDamp)) : 1), 0, 3), "pickupCoilVoicing": clampIntV3(((s.pickupCoilVoicing !== undefined) ? cleanZero(Math.trunc(s.pickupCoilVoicing)) : 0), 0, 3), "doubleTrackMode": clampIntV3(((s.doubleTrackMode !== undefined) ? cleanZero(Math.trunc(s.doubleTrackMode)) : 1), 0, 3), "sympatheticCoupling": clampIntV3(((s.sympatheticCoupling !== undefined) ? cleanZero(Math.trunc(s.sympatheticCoupling)) : 1), 0, 3) };
          }
          function encodeGw12(specOrCode) {
            /* @dqf:L217 [= MESH] */
            if (((typeof (specOrCode)) === "number")) {
              var c = assertSafeNonNegZeroInt(specOrCode, "GW1.encode");
              if (((c < GW1_BASE) || (c >= (GW1_BASE + GW1_SPAN)))) {
                throw new RangeError((("dqf.guitar_waveguide.encode: code " + c) + " outside [77824..81919]"));
              }
              return cleanZero(c);
            }
            if (((specOrCode === undefined) || (specOrCode === null))) {
              return (GW1_BASE + 1317);
            }
            if ((((typeof (specOrCode)) !== "object") || Array.isArray(specOrCode))) {
              throw new TypeError("dqf.guitar_waveguide.encode: expected GW1 spec object or integer code");
            }
            var ks = Object.keys(specOrCode);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(GW1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.guitar_waveguide.encode: unknown GW1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specOrCode, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specOrCode.code, "GW1.encode.code");
              if (((cOnly < GW1_BASE) || (cOnly >= (GW1_BASE + GW1_SPAN)))) {
                throw new RangeError((("dqf.guitar_waveguide.encode: code " + cOnly) + " outside [77824..81919]"));
              }
              return cleanZero(cOnly);
            }
            var g0 = checkGwField2b(specOrCode, "stringGauge", 1);
            var g1 = checkGwField2b(specOrCode, "pickMaterial", 2);
            var g2 = checkGwField2b(specOrCode, "bridgeWoodDamp", 1);
            var g3 = checkGwField2b(specOrCode, "pickupCoilVoicing", 0);
            var g4 = checkGwField2b(specOrCode, "doubleTrackMode", 1);
            var g5 = checkGwField2b(specOrCode, "sympatheticCoupling", 1);
            var idx12 = (((((g0 | (((g1) | 0) << (2))) | (((g2) | 0) << (4))) | (((g3) | 0) << (6))) | (((g4) | 0) << (8))) | (((g5) | 0) << (10)));
            return cleanZero((GW1_BASE + idx12));
          }
          function decodeGw12(codeIn) {
            /* @dqf:L256 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "GW1.decode");
            if (((w < GW1_BASE) || (w >= (GW1_BASE + GW1_SPAN)))) {
              throw new RangeError(("dqf.guitar_waveguide: expected 77824..81919, got " + w));
            }
            var idx = ((w - GW1_BASE) & 4095);
            return { "code": w, "stringGauge": (idx & 3), "pickMaterial": ((((idx) >>> 0) >>> (2)) & 3), "bridgeWoodDamp": ((((idx) >>> 0) >>> (4)) & 3), "pickupCoilVoicing": ((((idx) >>> 0) >>> (6)) & 3), "doubleTrackMode": ((((idx) >>> 0) >>> (8)) & 3), "sympatheticCoupling": ((((idx) >>> 0) >>> (10)) & 3) };
          }
          function crc16Gw1(word16) {
            /* @dqf:L275 [= MESH] */
            var crc = 65535;
            var bytes = [((((word16) >>> 0) >>> (8)) & 255), (word16 & 255)];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((bytes[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc ^ 23155) & 65535);
          }
          function byteToHex2Gw(v) {
            /* @dqf:L293 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8Gw(s) {
            /* @dqf:L300 [= MESH] */
            if ((s.length !== 8)) {
              return false;
            }
            for (var i = 0; i < 8; i++) {
              var cc = s.charCodeAt(i);
              var ok = (((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function packPatchHex(specOrCode) {
            /* @dqf:L312 [= MESH] */
            var code = (((typeof (specOrCode)) === "number") ? encodeGw12(specOrCode) : encodeGw12((specOrCode || {})));
            var idx12 = ((code - GW1_BASE) & 4095);
            var word16 = (GW1_WIRE_TAG | idx12);
            var tag16 = crc16Gw1(word16);
            return (((("GW1" + byteToHex2Gw(((((word16) >>> 0) >>> (8)) & 255))) + byteToHex2Gw((word16 & 255))) + byteToHex2Gw(((((tag16) >>> 0) >>> (8)) & 255))) + byteToHex2Gw((tag16 & 255)));
          }
          function unpackPatchHex(patchStr) {
            /* @dqf:L326 [= MESH] */
            var s = String((patchStr || "")).trim().toUpperCase();
            if ((((s.length !== 11) || (s.slice(0, 3) !== "GW1")) || (!isHex8Gw(s.slice(3))))) {
              var fb = encodeGw12({});
              return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": fb, "spec": decodeGw12(fb) };
            }
            var buf = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              buf[bi] = (parseInt(s.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            var w0 = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var c0 = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
            if ((((w0 & 61440) === GW1_WIRE_TAG) && (crc16Gw1(w0) === c0))) {
              var exactCode = (GW1_BASE + (w0 & 4095));
              return { "valid": 1, "healed": 0, "flippedBit": (-1), "distance": 0, "code": exactCode, "spec": decodeGw12(exactCode) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = (((bit) >>> 0) >>> (3));
              var mask = (((1) | 0) << ((7 - (bit & 7))));
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              var candW = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
              var candC = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              if ((((candW & 61440) === GW1_WIRE_TAG) && (crc16Gw1(candW) === candC))) {
                var healedCode = (GW1_BASE + (candW & 4095));
                return { "valid": 1, "healed": 1, "flippedBit": bit, "distance": 1, "code": healedCode, "spec": decodeGw12(healedCode) };
              }
            }
            var defC = encodeGw12({});
            return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": defC, "spec": decodeGw12(defC) };
          }
          function unpackAndHealPatchHex(rawStr) {
            /* @dqf:L360 [= MESH] */
            if (((typeof (rawStr)) !== "string")) {
              throw new TypeError("GW1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var r = unpackPatchHex(rawStr);
            if (((!r) || (!r.valid))) {
              throw new RangeError("GW1.unpackAndHealPatchHex: invalid or unrecoverable GW1 wire");
            }
            return { "ok": true, "valid": 1, "code": r.code, "spec": r.spec, "decoded": r.spec, "healed": Boolean(r.healed), "healedBit": (r.healed ? r.flippedBit : (-1)), "flippedBit": (r.healed ? r.flippedBit : (-1)), "hex": packPatchHex(r.code) };
          }
          function decodeGwPrimary(codeOrHex) {
            /* @dqf:L383 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeGw12(codeOrHex);
          }
          function getPresetById(presetId) {
            /* @dqf:L392 [= MESH] */
            var want = String((presetId || "")).trim().toLowerCase();
            for (var i = 0; i < GW_PRESETS_6.length; i++) {
              if ((GW_PRESETS_6[i].id === want)) {
                return GW_PRESETS_6[i];
              }
            }
            return GW_PRESETS_6[0];
          }
          function harvestToneDescriptor(rawSummary, optSeedU32) {
            /* @dqf:L404 [= MESH] */
            var txt = String((rawSummary || "")).toLowerCase();
            var seed = ((cleanZero(Math.trunc((optSeedU32 || 2654435769)))) >>> 0);
            var stepped = prngPort.stepFwd(seed);
            var h = prngPort.ops.mixU32(stepped);
            var gauge = (((txt.indexOf("baritone") >= 0) || (txt.indexOf("drop") >= 0)) ? 3 : (((txt.indexOf("les paul") >= 0) || (txt.indexOf("mahogany") >= 0)) ? 2 : (((txt.indexOf("clean") >= 0) || (txt.indexOf("strat") >= 0)) ? 0 : 1)));
            var pick = (((txt.indexOf("finger") >= 0) || (txt.indexOf("dry") >= 0)) ? 0 : ((txt.indexOf("lead") >= 0) ? 3 : (((h & 1) === 0) ? 2 : 1)));
            var wood = ((txt.indexOf("hollow") >= 0) ? 3 : (((txt.indexOf("warm") >= 0) || (txt.indexOf("mahogany") >= 0)) ? 2 : (((txt.indexOf("tele") >= 0) || (txt.indexOf("bell") >= 0)) ? 0 : 1)));
            var coil = ((txt.indexOf("quack") >= 0) ? 2 : (((txt.indexOf("neck") >= 0) || (txt.indexOf("clean") >= 0)) ? 1 : ((txt.indexOf("wall") >= 0) ? 3 : ((((h) >>> 0) >>> (2)) & 3))));
            var dbl = (((txt.indexOf("mono") >= 0) || (txt.indexOf("dry") >= 0)) ? 0 : (1 + ((((h) >>> 0) >>> (4)) % 2)));
            var symp = ((txt.indexOf("clean") >= 0) ? 0 : 1);
            var code = encodeGw12({ "stringGauge": gauge, "pickMaterial": pick, "bridgeWoodDamp": wood, "pickupCoilVoicing": coil, "doubleTrackMode": dbl, "sympatheticCoupling": symp });
            return { "code": code, "patchHex": packPatchHex(code), "nextSeedU32": stepped, "l01UnityBps": [5858, 2426, 1005, 711] };
          }
          function stepS89PoleGwInto(xIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L440 [+ TORQUE] */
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
          function stepS89PoleGwRevInto(eIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L457 [+ TORQUE] */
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
          function stepSvfChamberGwInto(xIn, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L474 [+ TORQUE] */
            var g = clampIntV3(cleanZero(Math.trunc((fQ10 || 0))), 8, 420);
            var k = clampIntV3(cleanZero(Math.trunc((qQ10 || 0))), 220, 900);
            svfBlk8[0] = cleanZero(Math.trunc((xIn || 0)));
            svfBlk8[1] = st6[0];
            svfBlk8[2] = st6[1];
            svfBlk8[3] = st6[2];
            svfBlk8[4] = st6[3];
            svfBlk8[5] = st6[4];
            svfBlk8[6] = g;
            svfBlk8[7] = k;
            stepBlockFwd_svfChamber(chamber_svfChamber, svfBlk8, svfBlk8, 1);
            st6[5] = svfBlk8[0];
            st6[0] = svfBlk8[1];
            st6[1] = svfBlk8[2];
            st6[2] = svfBlk8[3];
            st6[3] = svfBlk8[4];
            st6[4] = svfBlk8[5];
            return st6;
          }
          function stepSvfChamberGwRevInto(hpOut, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L497 [+ TORQUE] */
            var g = clampIntV3(cleanZero(Math.trunc((fQ10 || 0))), 8, 420);
            var k = clampIntV3(cleanZero(Math.trunc((qQ10 || 0))), 220, 900);
            svfBlk8[0] = cleanZero(Math.trunc((hpOut || 0)));
            svfBlk8[1] = st6[0];
            svfBlk8[2] = st6[1];
            svfBlk8[3] = st6[2];
            svfBlk8[4] = st6[3];
            svfBlk8[5] = st6[4];
            svfBlk8[6] = g;
            svfBlk8[7] = k;
            stepBlockRev_svfChamber(chamber_svfChamber, svfBlk8, svfBlk8, 1);
            st6[0] = svfBlk8[1];
            st6[1] = svfBlk8[2];
            st6[2] = svfBlk8[3];
            st6[3] = svfBlk8[4];
            st6[4] = svfBlk8[5];
            return cleanZero(svfBlk8[0]);
          }
          function renderGuitarJackQ10(freqTenthsArr, nSamplesIn, gwCodeOrSpec, optArtic) {
            /* @dqf:L519 [? DAMPER] */
            var nSamples = Math.max(128, cleanZero(Math.trunc((nSamplesIn || 4800))));
            var jackL = new Int32Array(nSamples);
            var jackR = new Int32Array(nSamples);
            var tailEnv10 = new Int32Array(nSamples);
            var postPickQ10 = new Int32Array(nSamples);
            var nV = (freqTenthsArr ? freqTenthsArr.length : 0);
            if ((nV === 0)) {
              return { "jackL": jackL, "jackR": jackR, "tailEnv10": tailEnv10, "postPickQ10": postPickQ10, "useDualTake": 0, "peakQ10": 0 };
            }
            var gwCfg = (((((typeof (gwCodeOrSpec)) === "number") && (gwCodeOrSpec >= GW1_BASE)) && (gwCodeOrSpec < (GW1_BASE + GW1_SPAN))) ? decodeGw12(gwCodeOrSpec) : decodeGw12(encodeGw12(normalizeSpec(gwCodeOrSpec))));
            var artic = (optArtic || {});
            var pickProfile = 0;
            if ((artic.pickProfile !== undefined)) {
              assertOrbitalPort("dqf.guitar_waveguide", { "frameTag": "GW1_PICK_PROFILE", "pickProfile": artic.pickProfile }, "GW1_PICK_PROFILE", GW1_PICK_PROFILE_SCHEMA);
              pickProfile = artic.pickProfile;
            } else if (artic.musicLabPick) {
              pickProfile = 1;
            }
            var isLabPick = (pickProfile === 1);
            var isPalm = Boolean(artic.palmMute);
            var isLegato = Boolean(((!isPalm) && artic.legatoSlur));
            var isPinch = Boolean(((!isPalm) && artic.pinchHarmonic));
            var isCleanTopology = Boolean(artic.isCleanTopology);
            var isDrivenCart = Boolean(artic.isDrivenCart);
            var sustainComp = clampIntV3(((artic.sustainComp !== undefined) ? cleanZero(Math.trunc(artic.sustainComp)) : 2), 0, 3);
            var velQ10 = clampIntV3(((artic.velQ10 !== undefined) ? cleanZero(Math.trunc(artic.velQ10)) : 900), 380, 1024);
            var pickAngle = cleanZero(Math.trunc((artic.pickAngle || 0)));
            var pickCombShift = clampIntV3((artic.pickCombShift || 0), (-3), 3);
            var residualCarry10 = (isLegato ? 184 : (artic.residualCarry ? 123 : 0));
            var effCoil = (((artic.pickupMode !== undefined) && (artic.pickupMode >= 0)) ? clampIntV3(artic.pickupMode, 0, 2) : ((gwCfg.pickupCoilVoicing === 1) ? 1 : ((gwCfg.pickupCoilVoicing === 2) ? 2 : ((gwCfg.pickupCoilVoicing === 3) ? 0 : (isCleanTopology ? 1 : 0)))));
            var slideFromT = ((artic.slideFromTenths > 0) ? cleanZero(Math.trunc(artic.slideFromTenths)) : 0);
            var isObliqueBend = Boolean(((artic.obliqueBend && (nV >= 2)) && (slideFromT > 0)));
            var slideSamples = ((slideFromT > 0) ? Math.min(truncDivV3((nSamples * (isObliqueBend ? 3 : 1)), (isObliqueBend ? 5 : 3)), cleanZero(Math.trunc(((SAMPLE_RATE * (isObliqueBend ? 105 : 44))) / 1000))) : 0);
            var rollStep = Math.max(0, cleanZero(Math.trunc((artic.rollSamples || 0))));
            var onset = new Int32Array(nV);
            var useDualTake = ((((gwCfg.doubleTrackMode > 0) && (nV <= 2)) && (nSamples >= 3600)) ? 1 : 0);
            var doubleTrackDelaySmp = ((gwCfg.doubleTrackMode === 3) ? 288 : (((nV === 1) && (!isPalm)) ? 204 : 96));
            var takeRDelayRing = (useDualTake ? new Int32Array(512) : null);
            var takeRDelayPtr = 0;
            var ksRingV = [];
            var ksRingH = [];
            var ksMaskArr = new Int32Array(nV);
            var ksPtrV = new Int32Array(nV);
            var ksPtrH = new Int32Array(nV);
            var ksPeriodQ10 = new Int32Array(nV);
            var ksStartPeriodQ10 = ((slideSamples > 0) ? new Int32Array(nV) : null);
            var ksPrevBrV = new Int32Array(nV);
            var ksFracApV = new Int32Array(nV);
            var ksPrevBrH = new Int32Array(nV);
            var ksFracApH = new Int32Array(nV);
            var ksBridgeBeta10 = new Int32Array(nV);
            var ksGain14V = new Int32Array(nV);
            var ksGain14H = new Int32Array(nV);
            var ksPickTapRatio10 = new Int32Array(nV);
            var ksPluckDrive14 = [];
            var ksNoiseLp = [];
            var ksNoiseRem = [];
            var ksAttackCrest14 = [];
            var chirpEnv14 = new Int32Array(nV);
            var strEnv20 = new Int32Array(nV);
            var strEnvH20 = new Int32Array(nV);
            var ksSympPh24 = new Int32Array(nV);
            var ksSympInc24 = new Int32Array(nV);
            var ksSympEnv14 = new Int32Array(nV);
            var gaugeTauBonus = (gwCfg.stringGauge * 8000);
            var pickHardness = (cleanZero(Math.trunc((((velQ10 - 380) * 12)) / 644)) + ((gwCfg.pickMaterial - 1) * 6));
            var woodBetaBase = ((gwCfg.bridgeWoodDamp === 0) ? 52 : ((gwCfg.bridgeWoodDamp === 1) ? 82 : ((gwCfg.bridgeWoodDamp === 2) ? 114 : 156)));
            var prngOps = prngPort.ops;
            for (var v = 0; v < nV; v++) {
              var fTenthsV = Math.max(300, cleanZero(Math.trunc((freqTenthsArr[v] || 2200))));
              onset[v] = (((pickAngle < 0) ? ((nV - 1) - v) : v) * rollStep);
              var perQ10 = clampIntV3(truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(fTenthsV)), fTenthsV), 12288, (2000 * 1024));
              ksPeriodQ10[v] = perQ10;
              if (ksStartPeriodQ10) {
                var sT = ((v === 0) ? slideFromT : (isObliqueBend ? fTenthsV : Math.max(80, truncDivV3((fTenthsV * slideFromT), Math.max(1, freqTenthsArr[0])))));
                ksStartPeriodQ10[v] = clampIntV3(truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(sT)), Math.max(250, sT)), 12288, (2000 * 1024));
              }
              var dLen = clampIntV3(floorDivPow2V3((perQ10 + 512), 1024), 12, 1980);
              var maxStartD = (ksStartPeriodQ10 ? floorDivPow2V3((ksStartPeriodQ10[v] + 512), 1024) : dLen);
              var needRing = (Math.max(dLen, maxStartD) + 16);
              var ringPow2 = 64;
              var _wbCap_1 = 16, _wbCnt_1 = 0;
              while (((ringPow2 < needRing) && (ringPow2 < 2048))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.guitar_waveguide: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                ringPow2 = (ringPow2 * 2);
              }
              var rMask = (ringPow2 - 1);
              ksMaskArr[v] = rMask;
              var tauStrSamples = (isPalm ? (9400 + (sustainComp * 2200)) : (isCleanTopology ? ((132000 + (sustainComp * 32000)) + gaugeTauBonus) : ((44000 + (sustainComp * 13000)) + gaugeTauBonus)));
              ksGain14V[v] = (16384 - Math.max(1, truncDivV3((dLen * 16384), tauStrSamples)));
              ksGain14H[v] = (16384 - Math.max(1, truncDivV3((dLen * 16384), cleanZero(Math.trunc(((tauStrSamples * 132)) / 100)))));
              var isHighPlainLead = Boolean(((((nV === 1) && (!isPalm)) && (!isPinch)) && (fTenthsV >= 2450)));
              var rawBeta = (isPalm ? 228 : (isPinch ? 26 : (isLegato ? (woodBetaBase + 46) : (isCleanTopology ? Math.max(24, (woodBetaBase - 24)) : (isHighPlainLead ? (woodBetaBase + 48) : woodBetaBase)))));
              ksBridgeBeta10[v] = clampIntV3((rawBeta - pickHardness), 18, 244);
              var baseTap10 = (isPinch ? 512 : (isPalm ? 128 : (isHighPlainLead ? 256 : ((isLabPick && isCleanTopology) ? 158 : ((effCoil === 1) ? 256 : ((effCoil === 2) ? 204 : 148))))));
              ksPickTapRatio10[v] = clampIntV3(((baseTap10 + (pickCombShift * 18)) + ((pickAngle === 1) ? 14 : 0)), 92, 512);
              ksPluckDrive14.push((isLegato ? 4800 : ((gwCfg.pickMaterial === 0) ? 5200 : 16384)));
              ksNoiseLp.push(0);
              ksNoiseRem.push(0);
              ksAttackCrest14.push((isLegato ? 6800 : 16384));
              chirpEnv14[v] = ((isLegato || (gwCfg.pickMaterial === 0)) ? 0 : ((isLabPick && isCleanTopology) ? 8600 : 16384));
              strEnv20[v] = 1048576;
              strEnvH20[v] = 819200;
              var allowSymp = Boolean((((((gwCfg.sympatheticCoupling > 0) && (nV === 1)) && (!isCleanTopology)) && (!isLegato)) && (fTenthsV < 2450)));
              var sympTenths = ((cleanZero(Math.trunc((fTenthsV) / 2)) >= 650) ? cleanZero(Math.trunc((fTenthsV) / 2)) : cleanZero(Math.trunc(((fTenthsV * 2)) / 3)));
              ksSympInc24[v] = truncDivV3((Math.max(410, sympTenths) * 16777216), (SAMPLE_RATE * 10));
              ksSympPh24[v] = (((v + 1) * 4194304) & 16777215);
              ksSympEnv14[v] = (allowSymp ? (6200 + (gwCfg.sympatheticCoupling * 3200)) : 0);
              var ringV = new Int32Array(ringPow2);
              var ringH = (useDualTake ? new Int32Array(ringPow2) : null);
              var seedState = ((((2166136261 ^ Math.imul((fTenthsV + (v * 977)), 16777619)) ^ Math.imul(((effCoil + 1) * 131), 2246822519))) >>> 0);
              var initLp2 = [0, 0];
              var initRem2 = [0, 0];
              var sumInitV = 0;
              var sumInitH = 0;
              var wireTexGain = ((gwCfg.pickMaterial === 0) ? 75 : (isPalm ? 215 : (isLegato ? 75 : (125 + (gwCfg.pickMaterial * 22)))));
              var phaseShift256 = ((((fTenthsV * 7) + (v * 53)) + ((effCoil + 1) * 29)) & 255);
              for (var sIdx = 0; sIdx < dLen; sIdx++) {
                var qPos = truncDivV3((sIdx * 16384), dLen);
                var idx0 = (((((qPos) >>> 0) >>> (6)) + phaseShift256) & 255);
                var frac6 = (qPos & 63);
                var accModV = 0;
                var accModH = 0;
                if (isPinch) {
                  accModV = cleanZero(Math.trunc((((sin16384Q10Gw(((qPos * 3) & 16383)) * 560) + (sin16384Q10Gw(((qPos * 4) & 16383)) * 390))) / 1024));
                  accModH = accModV;
                } else {
                  var m0V = STEEL_MODAL_V256[idx0];
                  var m1V = STEEL_MODAL_V256[((idx0 + 1) & 255)];
                  accModV = (m0V + floorDivPow2V3(((m1V - m0V) * frac6), 64));
                  if (useDualTake) {
                    var m0H = STEEL_MODAL_H256[idx0];
                    var m1H = STEEL_MODAL_H256[((idx0 + 1) & 255)];
                    accModH = (m0H + floorDivPow2V3(((m1H - m0H) * frac6), 64));
                  }
                }
                seedState = prngPort.stepFwd(seedState);
                var nRaw = ((prngOps.mixU32(seedState) & 2047) - 1024);
                stepS89PoleGwInto(nRaw, initLp2, initRem2, 0, 340);
                stepS89PoleGwInto(initLp2[0], initLp2, initRem2, 1, 340);
                var excV = (accModV + cleanZero(Math.trunc(((initLp2[1] * wireTexGain)) / 1024)));
                ringV[sIdx] = excV;
                sumInitV = (sumInitV + excV);
                if (useDualTake) {
                  var excH = (accModH + cleanZero(Math.trunc(((initLp2[0] * wireTexGain)) / 1024)));
                  ringH[sIdx] = excH;
                  sumInitH = (sumInitH + excH);
                }
              }
              if ((isLegato || (gwCfg.pickMaterial === 0))) {
                var firstSlV = ringV[0];
                var prevSlV = ringV[(dLen - 1)];
                for (var slI = 0; slI < dLen; slI++) {
                  var nxtSlV = (((slI + 1) < dLen) ? ringV[(slI + 1)] : firstSlV);
                  var curSlV = ringV[slI];
                  ringV[slI] = cleanZero(Math.trunc((((prevSlV + (curSlV * 2)) + nxtSlV)) / 4));
                  prevSlV = curSlV;
                }
              }
              var meanInitV = truncDivV3(sumInitV, dLen);
              var meanInitH = (useDualTake ? truncDivV3(sumInitH, dLen) : 0);
              for (var zIdx = 0; zIdx < dLen; zIdx++) {
                ringV[zIdx] = (ringV[zIdx] - meanInitV);
                if (useDualTake) {
                  ringH[zIdx] = (ringH[zIdx] - meanInitH);
                }
              }
              var initWPtr = (dLen & rMask);
              var dIntInit = Math.max(2, floorDivPow2V3((perQ10 - 512), 1024));
              var initPrevV = ringV[(((initWPtr - dIntInit) - 1) & rMask)];
              ksPrevBrV[v] = initPrevV;
              ksFracApV[v] = initPrevV;
              if ((useDualTake && ringH)) {
                var initPrevH = ringH[(((initWPtr - dIntInit) - 1) & rMask)];
                ksPrevBrH[v] = initPrevH;
                ksFracApH[v] = initPrevH;
              }
              ksRingV.push(ringV);
              ksRingH.push(ringH);
              ksPtrV[v] = initWPtr;
              ksPtrH[v] = initWPtr;
            }
            var atkSamples = (isLegato ? Math.max(24, cleanZero(Math.trunc(((SAMPLE_RATE * 46)) / 10000))) : Math.max(12, cleanZero(Math.trunc(((SAMPLE_RATE * 15)) / 10000))));
            var normDiv = ((nV <= 1) ? 1024 : ((nV === 2) ? 1448 : ((nV === 3) ? 1774 : 2048)));
            var isCleanClassAChord = Boolean((isCleanTopology && (nV >= 3)));
            var f0LeadTenths = cleanZero(Math.trunc((freqTenthsArr[0] || 2200)));
            var isCreamyNeckLead = Boolean(((((isDrivenCart && (nV === 1)) && (!isPalm)) && (!isPinch)) && (f0LeadTenths >= 2450)));
            var bodyWoodSvf = [0, 0, 0, 0, 0, 0];
            var pickupLcSvfL = [0, 0, 0, 0, 0, 0];
            var pickupLcSvfR = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var outPolesLp = [0, 0, 0];
            var outPolesRem = [0, 0, 0];
            var cableCutQ10 = (isPalm ? 460 : (isCreamyNeckLead ? 360 : 660));
            var bodyWoodGain = (isPalm ? 225 : (isCreamyNeckLead ? 145 : (isDrivenCart ? 90 : 165)));
            var baseLcFreqQ10 = (isCreamyNeckLead ? 292 : ((effCoil === 0) ? 392 : ((effCoil === 2) ? 418 : 404)));
            var lcFreqQ10 = (isLabPick ? Math.min(420, (baseLcFreqQ10 + 18)) : baseLcFreqQ10);
            var lcDampQ10 = (isCreamyNeckLead ? 780 : ((effCoil === 0) ? (isDrivenCart ? 690 : 580) : (isDrivenCart ? 640 : 530)));
            var lcPeakGain = (isCreamyNeckLead ? 48 : (isDrivenCart ? ((effCoil === 0) ? 92 : 108) : ((effCoil === 0) ? 175 : 198)));
            var allowVib = Boolean(artic.allowVibrato);
            var autoSustainedFingerVib = Boolean(((((((!isLabPick) && (!allowVib)) && (!isPinch)) && (!artic.fretMute)) && (nV === 1)) && (nSamples >= cleanZero(Math.trunc(((SAMPLE_RATE * 430)) / 1000)))));
            var vibDelay = cleanZero(Math.trunc(((SAMPLE_RATE * (allowVib ? 255 : 320))) / 1000));
            var vibRamp = Math.max(1, cleanZero(Math.trunc(((SAMPLE_RATE * 210)) / 1000)));
            var rngPick = 2271560481;
            var pickSnap14 = ((isLegato || (gwCfg.pickMaterial === 0)) ? 3200 : 16384);
            var woodSnap14 = (isLegato ? 5400 : 14800);
            var woodPh = 0;
            var pickPrev = 0;
            var peakQ10 = 0;
            var wgCore = corePort.ops;
            var hasBridgeFn = Boolean((wgCore && ((typeof (wgCore.stepBridgeFir3SymQ10)) === "function")));
            var hasThCoeffFn = Boolean((wgCore && ((typeof (wgCore.thiranCoeffQ10)) === "function")));
            var hasThStepFn = Boolean((wgCore && ((typeof (wgCore.stepThiranAllpassQ10)) === "function")));
            for (var i = 0; i < nSamples; i++) {
              var sumL = 0;
              var sumR = 0;
              var maxStrTail10 = 0;
              var slidePermil = 1000;
              if (((slideSamples > 0) && (i < slideSamples))) {
                var remSl = (slideSamples - i);
                var remPct = truncDivV3((remSl * 100), slideSamples);
                slidePermil = (1000 - cleanZero(Math.trunc((((remPct * remPct) * remPct)) / 1000)));
              }
              var vibPpm = 0;
              if ((((allowVib || isPinch) || autoSustainedFingerVib) && ((nV === 1) || isPinch))) {
                var vStart = (isPinch ? cleanZero(Math.trunc(((SAMPLE_RATE * 75)) / 1000)) : vibDelay);
                if ((i > vStart)) {
                  var vibAge = (i - vStart);
                  var vibScale10 = ((vibAge < vibRamp) ? truncDivV3((vibAge * 1024), vibRamp) : 1024);
                  var vibRate = (isPinch ? 280 : (autoSustainedFingerVib ? 225 : 245));
                  var rawVib = floorDivPow2V3((sin16384Q10Gw((truncDivV3(((vibAge * vibRate) * 64), SAMPLE_RATE) & 16383)) * vibScale10), 1024);
                  var vibDepth = (isPinch ? 920 : (allowVib ? 480 : 190));
                  vibPpm = cleanZero(Math.trunc(((rawVib * vibDepth)) / 1024));
                }
              }
              for (var k = 0; k < nV; k++) {
                var localI = (i - onset[k]);
                if ((localI < 0)) {
                  continue;
                }
                if ((((localI === 0) && (k > 0)) && (rollStep > 0))) {
                  pickSnap14 = Math.max(pickSnap14, (isCleanClassAChord ? 3800 : 8200));
                }
                var vAtk10 = ((localI < atkSamples) ? truncDivV3((localI * 1024), atkSamples) : 1024);
                var ringVk = ksRingV[k];
                var ringHk = ksRingH[k];
                var rMaskK = ksMaskArr[k];
                var wPtrV = (ksPtrV[k] & rMaskK);
                var curPerQ10 = ksPeriodQ10[k];
                if ((ksStartPeriodQ10 && (slidePermil < 1000))) {
                  curPerQ10 = (ksStartPeriodQ10[k] + cleanZero(Math.trunc((((ksPeriodQ10[k] - ksStartPeriodQ10[k]) * slidePermil)) / 1000)));
                }
                if (((chirpEnv14[k] > 128) && (slideSamples === 0))) {
                  var chScale = floorDivPow2V3((floorDivPow2V3(chirpEnv14[k], 16) * velQ10), 1024);
                  curPerQ10 = (curPerQ10 - cleanZero(Math.trunc(((curPerQ10 * chScale)) / 620000)));
                  chirpEnv14[k] = floorDivPow2V3((chirpEnv14[k] * 14650), 16384);
                }
                if ((vibPpm !== 0)) {
                  curPerQ10 = (curPerQ10 - cleanZero(Math.trunc(((curPerQ10 * vibPpm)) / 122880)));
                }
                curPerQ10 = clampIntV3(curPerQ10, 8192, (2000 * 1024));
                var dIntV = Math.max(2, floorDivPow2V3((curPerQ10 - 512), 1024));
                var deltaVQ10 = (curPerQ10 - (dIntV * 1024));
                var thCoeffV10 = (hasThCoeffFn ? wgCore.thiranCoeffQ10(deltaVQ10) : truncDivV3(((1024 - deltaVQ10) * 1024), (1024 + deltaVQ10)));
                var beta10 = ksBridgeBeta10[k];
                var rVm1 = ringVk[(((wPtrV - dIntV) + 1) & rMaskK)];
                var rV0 = ringVk[((wPtrV - dIntV) & rMaskK)];
                var rVp1 = ringVk[(((wPtrV - dIntV) - 1) & rMaskK)];
                var brV = (hasBridgeFn ? wgCore.stepBridgeFir3SymQ10(rVm1, rV0, rVp1, beta10) : cleanZero(Math.trunc((((beta10 * (rVm1 + rVp1)) + ((1024 - (beta10 * 2)) * rV0))) / 1024)));
                var delV = (hasThStepFn ? wgCore.stepThiranAllpassQ10(brV, ksPrevBrV[k], ksFracApV[k], thCoeffV10) : (ksPrevBrV[k] + cleanZero(Math.trunc(((thCoeffV10 * (brV - ksFracApV[k]))) / 1024))));
                ksPrevBrV[k] = brV;
                ksFracApV[k] = delV;
                var pluckInject = 0;
                if ((ksPluckDrive14[k] > 64)) {
                  rngPick = prngPort.stepFwd(rngPick);
                  var pNoise = ((prngOps.mixU32(rngPick) & 2047) - 1024);
                  stepS89PoleGwInto(pNoise, ksNoiseLp, ksNoiseRem, k, (isPalm ? 280 : 410));
                  pluckInject = cleanZero(Math.trunc((((ksNoiseLp[k] * floorDivPow2V3(ksPluckDrive14[k], 16)) * (isPalm ? 200 : (isLegato ? 95 : 240)))) / 1048576));
                  ksPluckDrive14[k] = floorDivPow2V3((ksPluckDrive14[k] * (isPalm ? 15050 : 15480)), 16384);
                }
                var bodySigV = delV;
                if (((bodySigV < (-420)) && (!isCleanTopology))) {
                  bodySigV = ((-420) + truncDivV3(((bodySigV + 420) * 680), (680 - (bodySigV + 420))));
                }
                var nextV = clampIntV3((cleanZero(Math.trunc(((bodySigV * ksGain14V[k])) / 16384)) + pluckInject), (-2400), 2400);
                ringVk[wPtrV] = nextV;
                ksPtrV[k] = ((wPtrV + 1) & rMaskK);
                var tapLag = Math.max(2, cleanZero(Math.trunc(((dIntV * ksPickTapRatio10[k])) / 1024)));
                var coilFluxV = cleanZero(Math.trunc((((ringVk[wPtrV] + (ringVk[((wPtrV - 1) & rMaskK)] * 2)) + ringVk[((wPtrV - 2) & rMaskK)])) / 4));
                var tapV1 = cleanZero(Math.trunc(((ringVk[((wPtrV - tapLag) & rMaskK)] + ringVk[(((wPtrV - tapLag) - 1) & rMaskK)])) / 2));
                var pickupSigV = 0;
                if ((effCoil === 0)) {
                  var bobSpan = Math.max(1, (((tapLag - (tapLag & 3)) / 4) || 0));
                  var tapV2 = ringVk[(((wPtrV - tapLag) - bobSpan) & rMaskK)];
                  var combHumbuck = (coilFluxV - cleanZero(Math.trunc((((tapV1 * 320) + (tapV2 * 240))) / 1024)));
                  pickupSigV = cleanZero(Math.trunc((((delV * 720) + (combHumbuck * 360))) / 1024));
                } else if ((effCoil === 2)) {
                  var tapMid = ringVk[((wPtrV - Math.max(2, floorDivPow2V3((tapLag * 3), 4))) & rMaskK)];
                  var combQuack = (coilFluxV - cleanZero(Math.trunc((((tapV1 + tapMid) * 290)) / 1024)));
                  pickupSigV = cleanZero(Math.trunc((((delV * 685) + (combQuack * 395))) / 1024));
                } else {
                  var combNeck = (coilFluxV - cleanZero(Math.trunc(((tapV1 * 510)) / 1024)));
                  pickupSigV = cleanZero(Math.trunc((((delV * 755) + (combNeck * 325))) / 1024));
                }
                var pickupSigH = pickupSigV;
                if ((useDualTake && ringHk)) {
                  var wPtrH = (ksPtrH[k] & rMaskK);
                  var splitDiv = ((gwCfg.doubleTrackMode === 3) ? 2048 : 4096);
                  var microSplitQ10 = ((gwCfg.doubleTrackMode >= 2) ? Math.max(1, floorDivPow2V3(curPerQ10, splitDiv)) : 0);
                  var perHQ10 = Math.max(8192, (curPerQ10 - microSplitQ10));
                  var dIntH = Math.max(2, floorDivPow2V3((perHQ10 - 512), 1024));
                  var deltaHQ10 = (perHQ10 - (dIntH * 1024));
                  var thCoeffH10 = truncDivV3(((1024 - deltaHQ10) * 1024), (1024 + deltaHQ10));
                  var betaH10 = clampIntV3((beta10 - 8), 14, 240);
                  var centerWH10 = (1024 - (betaH10 * 2));
                  var rHm1 = ringHk[(((wPtrH - dIntH) + 1) & rMaskK)];
                  var rH0 = ringHk[((wPtrH - dIntH) & rMaskK)];
                  var rHp1 = ringHk[(((wPtrH - dIntH) - 1) & rMaskK)];
                  var brH = cleanZero(Math.trunc((((betaH10 * (rHm1 + rHp1)) + (centerWH10 * rH0))) / 1024));
                  var delH = (ksPrevBrH[k] + cleanZero(Math.trunc(((thCoeffH10 * (brH - ksFracApH[k]))) / 1024)));
                  ksPrevBrH[k] = brH;
                  ksFracApH[k] = delH;
                  var nextH = clampIntV3((cleanZero(Math.trunc(((delH * ksGain14H[k])) / 16384)) + cleanZero(Math.trunc((pluckInject) / 2))), (-2400), 2400);
                  ringHk[wPtrH] = nextH;
                  ksPtrH[k] = ((wPtrH + 1) & rMaskK);
                  var tapLagH = Math.max(2, cleanZero(Math.trunc(((dIntH * Math.min(512, (ksPickTapRatio10[k] + 32)))) / 1024)));
                  var tapH1 = ringHk[((wPtrH - tapLagH) & rMaskK)];
                  pickupSigH = cleanZero(Math.trunc((((delH * 725) + ((nextH - cleanZero(Math.trunc(((tapH1 * 480)) / 1024))) * 355))) / 1024));
                }
                var sympChunk = 0;
                if ((ksSympEnv14[k] > 64)) {
                  ksSympPh24[k] = ((ksSympPh24[k] + ksSympInc24[k]) & 16777215);
                  var pSymp14 = ((((ksSympPh24[k]) >>> 0) >>> (10)) & 16383);
                  var sympWave = floorDivPow2V3(((sin16384Q10Gw(pSymp14) * 740) + (sin16384Q10Gw(((pSymp14 * 2) & 16383)) * 284)), 1024);
                  sympChunk = cleanZero(Math.trunc((((sympWave * floorDivPow2V3(ksSympEnv14[k], 16)) * (isPalm ? 220 : 105))) / 1048576));
                  ksSympEnv14[k] = floorDivPow2V3((ksSympEnv14[k] * 16290), 16384);
                }
                var strTauSamples = (isCleanTopology ? (78000 + (sustainComp * 18000)) : (23500 + (sustainComp * 8500)));
                var strTauHSamples = cleanZero(Math.trunc(((strTauSamples * 138)) / 100));
                strEnv20[k] = Math.max(0, (strEnv20[k] - Math.max(1, truncDivV3(strEnv20[k], strTauSamples))));
                strEnvH20[k] = Math.max(0, (strEnvH20[k] - Math.max(1, truncDivV3(strEnvH20[k], strTauHSamples))));
                if ((ksAttackCrest14[k] > 32)) {
                  ksAttackCrest14[k] = floorDivPow2V3((ksAttackCrest14[k] * (isPalm ? 16180 : 16316)), 16384);
                }
                var envV10 = floorDivPow2V3(strEnv20[k], 1024);
                var envH10 = floorDivPow2V3(strEnvH20[k], 1024);
                var sustainTail10 = floorDivPow2V3(((envV10 * 640) + (envH10 * 384)), 1024);
                if ((sustainTail10 > maxStrTail10)) {
                  maxStrTail10 = sustainTail10;
                }
                var preJackEnv10 = (isCleanTopology ? (825 + floorDivPow2V3((sustainTail10 * 235), 1024)) : ((265 + floorDivPow2V3((sustainTail10 * 715), 1024)) + floorDivPow2V3((floorDivPow2V3(ksAttackCrest14[k], 16) * (isPalm ? 530 : 465)), 1024)));
                var effAtk10 = ((residualCarry10 > 0) ? Math.max(residualCarry10, vAtk10) : vAtk10);
                var velScale10 = (440 + floorDivPow2V3((velQ10 * 640), 1024));
                if ((useDualTake && takeRDelayRing)) {
                  var rawTakeL = cleanZero(Math.trunc((((floorDivPow2V3(((pickupSigV * 740) + (pickupSigH * 300)), 1024) + sympChunk) * velScale10)) / 1024));
                  var rawTakeRNow = cleanZero(Math.trunc((((floorDivPow2V3(((pickupSigH * 740) + (pickupSigV * 300)), 1024) + floorShr1(sympChunk)) * velScale10)) / 1024));
                  var sigLPre = floorDivPow2V3((cleanZero(Math.trunc(((rawTakeL * preJackEnv10)) / 1024)) * effAtk10), 1024);
                  var sigRPre = floorDivPow2V3((cleanZero(Math.trunc(((rawTakeRNow * preJackEnv10)) / 1024)) * effAtk10), 1024);
                  if ((k === 0)) {
                    var delayedR = takeRDelayRing[(((takeRDelayPtr + 512) - doubleTrackDelaySmp) & 511)];
                    takeRDelayRing[takeRDelayPtr] = sigRPre;
                    takeRDelayPtr = ((takeRDelayPtr + 1) & 511);
                    sumL = (sumL + sigLPre);
                    sumR = (sumR + ((localI >= doubleTrackDelaySmp) ? delayedR : floorDivPow2V3((sigRPre * residualCarry10), 1024)));
                  } else {
                    sumL = (sumL + sigLPre);
                    sumR = (sumR + sigRPre);
                  }
                } else {
                  var rawMono = cleanZero(Math.trunc((((pickupSigV + sympChunk) * velScale10)) / 1024));
                  var wireMono = floorDivPow2V3((cleanZero(Math.trunc(((rawMono * preJackEnv10)) / 1024)) * effAtk10), 1024);
                  sumL = (sumL + wireMono);
                  sumR = (sumR + wireMono);
                }
              }
              var avgL = truncDivV3((sumL * 1024), normDiv);
              var avgR = truncDivV3((sumR * 1024), normDiv);
              var pickAtk10 = ((i < 16) ? cleanZero(Math.trunc(((i * 1024)) / 16)) : 1024);
              var monoTransient = 0;
              if ((pickSnap14 > 64)) {
                rngPick = prngPort.stepFwd(rngPick);
                var mixedPick = prngOps.mixU32(rngPick);
                var rawPick = floorDivPow2V3((((mixedPick & 1023) - 512) * (((pickSnap14 - (pickSnap14 & 15)) / 16) || 0)), 1024);
                var pickDiff = (rawPick - pickPrev);
                pickPrev = rawPick;
                stepS89PoleGwInto(pickDiff, outPolesLp, outPolesRem, 0, 235);
                var pickBp = outPolesLp[0];
                var scrapeBase = ((gwCfg.pickMaterial === 0) ? 78 : (isCleanClassAChord ? 98 : ((pickAngle === 1) ? 118 : (132 + (gwCfg.pickMaterial * 14)))));
                var scrapeGain = floorDivPow2V3((scrapeBase * velQ10), 1024);
                monoTransient = (monoTransient + floorDivPow2V3((floorDivPow2V3((pickBp * scrapeGain), 1024) * pickAtk10), 1024));
                if ((((!isCleanClassAChord) && (!isLegato)) && (pickSnap14 > 256))) {
                  var ppGain = floorDivPow2V3(((isPalm ? 90 : 128) * velQ10), 1024);
                  postPickQ10[i] = floorDivPow2V3((floorDivPow2V3((pickBp * ppGain), 1024) * pickAtk10), 1024);
                }
                pickSnap14 = floorDivPow2V3((pickSnap14 * 15360), 16384);
              }
              if ((woodSnap14 > 64)) {
                woodPh = ((woodPh + truncDivV3((258 * 16384), SAMPLE_RATE)) & 16383);
                var woodSin = sin16384Q10Gw(woodPh);
                var woodHit = floorDivPow2V3((floorDivPow2V3((woodSin * (((woodSnap14 - (woodSnap14 & 15)) / 16) || 0)), 1024) * floorDivPow2V3((185 * velQ10), 1024)), 1024);
                monoTransient = (monoTransient + floorDivPow2V3((woodHit * pickAtk10), 1024));
                woodSnap14 = floorDivPow2V3((woodSnap14 * 16090), 16384);
              }
              stepSvfChamberGwInto(avgL, bodyWoodSvf, svfBlk8, 56, 620);
              var bodyWarmL = ((avgL + floorDivPow2V3((bodyWoodSvf[0] * bodyWoodGain), 1024)) + monoTransient);
              var bodyWarmR = ((avgR + floorDivPow2V3((bodyWoodSvf[0] * bodyWoodGain), 1024)) + monoTransient);
              stepS89PoleGwInto(bodyWarmL, outPolesLp, outPolesRem, 1, cableCutQ10);
              var cableLpL = outPolesLp[1];
              stepSvfChamberGwInto(cableLpL, pickupLcSvfL, svfBlk8, lcFreqQ10, lcDampQ10);
              var outJL = (cableLpL + floorDivPow2V3((pickupLcSvfL[0] * lcPeakGain), 1024));
              var outJR = outJL;
              if (useDualTake) {
                stepS89PoleGwInto(bodyWarmR, outPolesLp, outPolesRem, 2, cableCutQ10);
                var cableLpR = outPolesLp[2];
                stepSvfChamberGwInto(cableLpR, pickupLcSvfR, svfBlk8, Math.min(420, (lcFreqQ10 + 4)), lcDampQ10);
                outJR = (cableLpR + floorDivPow2V3((pickupLcSvfR[0] * lcPeakGain), 1024));
              }
              jackL[i] = outJL;
              jackR[i] = outJR;
              tailEnv10[i] = maxStrTail10;
              var mpk = Math.max(Math.abs(outJL), Math.abs(outJR));
              if ((mpk > peakQ10)) {
                peakQ10 = mpk;
              }
            }
            return { "jackL": jackL, "jackR": jackR, "tailEnv10": tailEnv10, "postPickQ10": postPickQ10, "useDualTake": useDualTake, "peakQ10": cleanZero(peakQ10) };
          }
          function encodeJackMidSideBlock(jackL, jackR) {
            /* @dqf:L1014 [+ TORQUE] */
            var n = (jackL ? jackL.length : 0);
            var blk = new Int32Array((n * 2));
            for (var i = 0; i < n; i++) {
              blk[(i * 2)] = jackL[i];
              blk[((i * 2) + 1)] = jackR[i];
            }
            stepBlockFwd_jackChamber(chamber_jackChamber, blk, blk, n);
            return blk;
          }
          function decodeJackMidSideBlock(msBlk, nFrames) {
            /* @dqf:L1027 [+ TORQUE] */
            var out = new Int32Array((nFrames * 2));
            for (var i = 0; i < (nFrames * 2); i++) {
              out[i] = msBlk[i];
            }
            stepBlockRev_jackChamber(chamber_jackChamber, out, out, nFrames);
            return out;
          }
          function measureAutocorrCentsErrorTenths(pcmBuf, startSample, endSample, targetFreqTenths) {
            /* @dqf:L1038 [= MESH] */
            var s0 = Math.max(0, cleanZero(Math.trunc((startSample || 0))));
            var s1 = Math.min(pcmBuf.length, cleanZero(Math.trunc((endSample || pcmBuf.length))));
            var expLagQ10 = truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(targetFreqTenths)), targetFreqTenths);
            var centerLag = Math.max(8, floorDivPow2V3((expLagQ10 + 512), 1024));
            var minLag = Math.max(6, (centerLag - Math.max(4, (((centerLag - (centerLag & 7)) / 8) || 0))));
            var maxLag = Math.min(((s1 - s0) - 64), (centerLag + Math.max(4, (((centerLag - (centerLag & 7)) / 8) || 0))));
            if ((maxLag <= (minLag + 2))) {
              return 9999;
            }
            var winLen = Math.min(4096, (((s1 - s0) - maxLag) - 2));
            if ((winLen < 512)) {
              return 9999;
            }
            var bestLag = centerLag;
            var bestCorr = (-9007199254740991);
            var corrByOff = new Array(((maxLag - minLag) + 1));
            for (var lag = minLag; lag <= maxLag; lag++) {
              var corr = 0;
              for (var n = 0; n < winLen; n += 2) {
                var a = pcmBuf[(s0 + n)];
                var b = pcmBuf[((s0 + n) + lag)];
                corr = (corr + (a * b));
              }
              corrByOff[(lag - minLag)] = corr;
              if ((corr > bestCorr)) {
                bestCorr = corr;
                bestLag = lag;
              }
            }
            var fracQ10 = 0;
            if (((bestLag > minLag) && (bestLag < maxLag))) {
              var cPrev = corrByOff[((bestLag - 1) - minLag)];
              var cZero = corrByOff[(bestLag - minLag)];
              var cNext = corrByOff[((bestLag + 1) - minLag)];
              var denom = ((cPrev - (2 * cZero)) + cNext);
              if ((denom < 0)) {
                fracQ10 = clampIntV3(truncDivV3(((cPrev - cNext) * 512), denom), (-512), 512);
              }
            }
            var measLagQ10 = ((bestLag * 1024) + fracQ10);
            var diffQ10 = (expLagQ10 - measLagQ10);
            return cleanZero(truncDivV3((diffQ10 * 17312), Math.max(1, measLagQ10)));
          }
          STEEL_MODAL_V256 = buildSteelModalTable256(false);
          STEEL_MODAL_H256 = buildSteelModalTable256(true);
          function verifyCompiledBrick() {
            var dChamber_jackChamber = chamber_jackChamber.stepBusFwd([8388607, 8388607]);
            var bChamber_jackChamber = chamber_jackChamber.stepBusRev(dChamber_jackChamber);
            if (!DQF.deepEq(bChamber_jackChamber, [8388607, 8388607])) return false;
            var threwFuse_jackChamber = false;
            try { chamber_jackChamber.stepBusFwd([4294967295, 8388607]); } catch (ef) { threwFuse_jackChamber = ef instanceof RangeError; }
            if (!threwFuse_jackChamber || chamber_jackChamber.inspectBus().tripped !== 1) return false;
            var dChamber_svfChamber = chamber_svfChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_svfChamber = chamber_svfChamber.stepBusRev(dChamber_svfChamber);
            if (!DQF.deepEq(bChamber_svfChamber, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_svfChamber = false;
            try { chamber_svfChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_svfChamber = ef instanceof RangeError; }
            if (!threwFuse_svfChamber || chamber_svfChamber.inspectBus().tripped !== 1) return false;
            var testCodes = [GW1_BASE, (GW1_BASE + 1365), (GW1_BASE + 2730), ((GW1_BASE + GW1_SPAN) - 1)];
            for (var p = 0; p < GW_PRESETS_6.length; p++) {
              testCodes.push(encodeGw12(GW_PRESETS_6[p].spec));
            }
            for (var ti = 0; ti < testCodes.length; ti++) {
              var tc = testCodes[ti];
              var dec = decodeGw12(tc);
              if (!(((dec.code === tc) && (encodeGw12(dec) === tc)))) return false;
            }
            var baseCode = encodeGw12(GW_PRESETS_6[0].spec);
            var cleanHex = packPatchHex(baseCode);
            var rawHex = cleanHex.slice(3);
            var origBytes = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              origBytes[bi] = (parseInt(rawHex.slice((bi * 2), ((bi * 2) + 2)), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(origBytes);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var mutHex = (((("GW1" + byteToHex2Gw(mut[0])) + byteToHex2Gw(mut[1])) + byteToHex2Gw(mut[2])) + byteToHex2Gw(mut[3]));
              var healed = unpackPatchHex(mutHex);
              if (!(((((healed.valid === 1) && (healed.healed === 1)) && (healed.code === baseCode)) && (healed.flippedBit === bit)))) return false;
            }
            var hrvA = harvestToneDescriptor("Lavier Fender Stratocaster B3 Clean Dry Specimen 12/24", 123456789);
            var serA = JSON.stringify(hrvA).toLowerCase();
            if (!(((((serA.indexOf("lavier") < 0) && (serA.indexOf("fender") < 0)) && (serA.indexOf("stratocaster") < 0)) && (serA.indexOf("b3") < 0)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((((prngPort.stepRev(s1)) >>> 0) === ((s0) >>> 0)))) return false;
            var hrv1 = harvestToneDescriptor(" studio guitar ", s0);
            var hrv2 = harvestToneDescriptor(" studio guitar ", s1);
            if (!((!((hrv1.code === hrv2.code) && (hrv1.nextSeedU32 === hrv2.nextSeedU32))))) return false;
            var pitchSet = [1100, 1648, 2469, 3296, 4400, 6593, 8800];
            var woodSet = [0, 2];
            for (var wi = 0; wi < woodSet.length; wi++) {
              var gCode = encodeGw12({ "stringGauge": 1, "pickMaterial": 2, "bridgeWoodDamp": woodSet[wi], "pickupCoilVoicing": 0, "doubleTrackMode": 1, "sympatheticCoupling": 0 });
              for (var pi = 0; pi < pitchSet.length; pi++) {
                var fT = pitchSet[pi];
                var jack = renderGuitarJackQ10([fT], 16000, gCode, { "isDrivenCart": true, "velQ10": 900 });
                if (!((jack.peakQ10 > 50))) return false;
                var errTenths = Math.abs(measureAutocorrCentsErrorTenths(jack.jackL, 2800, 14500, fT));
                if (!((errTenths <= 25))) return false;
              }
            }
            var badCode = false;
            try {
              encodeGw12(81920);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeGw12((-1 * 0));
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
            var msTestL = new Int32Array(4);
            var msTestR = new Int32Array(4);
            msTestL[0] = 512;
            msTestR[0] = (-256);
            msTestL[1] = (-900);
            msTestR[1] = 450;
            msTestL[2] = 1023;
            msTestR[2] = 1021;
            msTestL[3] = 0;
            msTestR[3] = 0;
            var msEnc = encodeJackMidSideBlock(msTestL, msTestR);
            var msDec = decodeJackMidSideBlock(msEnc, 4);
            for (var msi = 0; msi < 4; msi++) {
              if (!(((msDec[(msi * 2)] === msTestL[msi]) && (msDec[((msi * 2) + 1)] === msTestR[msi])))) return false;
            }
            var gwSvfSt = [120, (-340), 511, 257, 769, 0];
            var gwSvfB8 = new Int32Array(8);
            stepSvfChamberGwInto(4096, gwSvfSt, gwSvfB8, 392, 620);
            var gwRecX = stepSvfChamberGwRevInto(gwSvfSt[5], gwSvfSt, gwSvfB8, 392, 620);
            if (!(((((((gwRecX === 4096) && (gwSvfSt[0] === 120)) && (gwSvfSt[1] === (-340))) && (gwSvfSt[2] === 511)) && (gwSvfSt[3] === 257)) && (gwSvfSt[4] === 769)))) return false;
            var gwPoleL = [0];
            var gwPoleR = [0];
            var gwPErr = stepS89PoleGwInto(2047, gwPoleL, gwPoleR, 0, 340);
            if (!((((stepS89PoleGwRevInto(gwPErr, gwPoleL, gwPoleR, 0, 340) === 2047) && (gwPoleL[0] === 0)) && (gwPoleR[0] === 0)))) return false;
            var jackDatumProf = renderGuitarJackQ10([2200], 2400, baseCode, { "isCleanTopology": true, "pickProfile": 0 });
            var jackLabProf = renderGuitarJackQ10([2200], 2400, baseCode, { "isCleanTopology": true, "pickProfile": 1 });
            var profDiff = 0;
            for (var pdi = 0; pdi < 2400; pdi++) {
              if ((jackDatumProf.jackL[pdi] !== jackLabProf.jackL[pdi])) {
                profDiff = (profDiff + 1);
              }
            }
            if (!((profDiff >= 128))) return false;
            var badProf = false;
            try {
              renderGuitarJackQ10([2200], 512, baseCode, { "pickProfile": 2 });
            } catch (e4) {
              badProf = (e4 instanceof RangeError);
            }
            if (!(badProf)) return false;
            return true;
          }
          var _opsObj = {
            chamber_jackChamber: chamber_jackChamber,
            chamber_svfChamber: chamber_svfChamber,
            GW1_BASE: GW1_BASE,
            GW1_SPAN: GW1_SPAN,
            GW_PRESETS_6: GW_PRESETS_6,
            STEEL_MODAL_V256: STEEL_MODAL_V256,
            STEEL_MODAL_H256: STEEL_MODAL_H256,
            normalizeSpec: normalizeSpec,
            encodeGw12: encodeGw12,
            decodeGw12: decodeGw12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            harvestToneDescriptor: harvestToneDescriptor,
            renderGuitarJackQ10: renderGuitarJackQ10,
            encodeJackMidSideBlock: encodeJackMidSideBlock,
            decodeJackMidSideBlock: decodeJackMidSideBlock,
            measureAutocorrCentsErrorTenths: measureAutocorrCentsErrorTenths
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeGw12,
            decode: decodeGwPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_guitar_waveguide);
    })();

    return DQF;
  }

  install_music_guitar_waveguide._dqfInstallId = "install_music_guitar_waveguide";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_guitar_waveguide);
  }
  if (root && root.DQF) {
    root.DQF.install_music_guitar_waveguide = install_music_guitar_waveguide;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_guitar_waveguide: install_music_guitar_waveguide };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
