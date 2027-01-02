/* @dqf-generated-from src/dqf/music_distortion.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_distortion.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_distortion.cart.dqf
 * Bricks (1): dqf.distortion_cartridge
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_distortion(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0109373:83D9:103:22362";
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
        id: "dqf.distortion_cartridge",
        kind: "codec",
        requires: ["dqf.qsp_filter"],
        legacyAlias: "distortionCartridge",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 13-bit zero-float 2x-oversampled L01-decimated distortion cartridge (Silver Tube, Chebyshev T2+T3, Pell Octave Fuzz, Siamese Wall, Modern Lead, [S38] Zone-II' Mirror Wavefolder & [S49] v_rho 3 dB Shell Crush) with 32-bit DX1 Chiral16 1-bit self-healing patch code.",
          in: "{ topology: 0..7, driveIdx: 0..7, midFocus: 0..3, cabBody: 0..3, sustainComp: 0..3 }",
          out: "13-bit integer cartridge code (4096..8191) & 48 kHz Q10 stereo nonlinear waveshaper",
          rosettaRef: ["KERNEL", "L01", "L02", "S23", "S27", "S38", "S49", "S89"],
          patch: {"prefix": "DX1", "base": 4096, "span": 4096, "fields": [["topology", 3], ["driveIdx", 3], ["midFocus", 2], ["cabBody", 2], ["sustainComp", 2]]},
          guards: ["Bijective 4,096-state domain (topology 0..7 x drive 0..7 x mid 0..3 x cab 0..3 x sustain 0..3) preserving 0..5 bit-for-bit.", "Zero-closure Worker-safe factory; output bounded strictly within [-1800, 1800] Q10."]
        },
        uiSpec: {"socketKind": "pcm_insert_int24", "title": "DX1 2x-Oversampled Tube & 4x12 Cab", "patchPrefix": "DX1", "controls": [{"key": "topology", "label": "Amp Topology", "kind": "select", "bits": 3, "min": 0, "max": 7, "def": 2, "options": [[0, "0: Clean Direct"], [1, "1: Silver Class-A"], [2, "2: 39k Cold-Clipper Stack"], [3, "3: Octave Bite"], [4, "4: Siamese Big Wall"], [5, "5: Modern Tight Lead"], [6, "6: S38 Mirror Wavefold"], [7, "7: S49 v_rho Shell Crush"]]}, {"key": "driveIdx", "label": "Preamp Gain", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 5}, {"key": "midFocus", "label": "Mid Voicing", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 2, "options": [[0, "0: Scooped V"], [1, "1: Warm Low-Mid"], [2, "2: Focused Rock Mid"], [3, "3: Solo Bark"]]}, {"key": "cabBody", "label": "4x12 Cabinet IR", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 3, "options": [[0, "0: Direct Combo"], [1, "1: Tight Modern 4x12"], [2, "2: Greenback R-121"], [3, "3: V30 SM57 + Ribbon"]]}, {"key": "sustainComp", "label": "Tube B+ Sag", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 2, "options": [[0, "0: Stiff Solid"], [1, "1: Subtle Class-AB"], [2, "2: EL34 Bloom"], [3, "3: Singing Sustain"]]}]},
        datum: function () { return {"topology": 2, "driveIdx": 5, "midFocus": 2, "cabBody": 3, "sustainComp": 2}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.dx1_amp_chamber` (alias: `poleChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_POLECHAMBER_R = 54794158;
          var CHAMBER_POLECHAMBER_MAX = 109588316;
          var CHAMBER_POLECHAMBER_FUSE = 4294967295;
          function orbFwd_poleChamber_0_p1(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wx = bus[inOff + 0];
            var Wlp = bus[inOff + 1];
            var Wrem = bus[inOff + 2];
            var Wa = bus[inOff + 3];
            if (Wx === 4294967295 || Wx > 109588316 || Wlp === 4294967295 || Wlp > 109588316 || Wrem === 4294967295 || Wrem > 109588316 || Wa === 4294967295 || Wa > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              return false;
            }
            var We0 = ((Wx - Wlp) + R);
            var WeH = (R + floorDivPow2V3(We0 - R, 1024));
            var WeL = (R + euclidModV3(We0 - R, 1024));
            var Ws = (((R + cleanZero((Wa - R) * (WeL - R))) + Wrem) - R);
            var WqL = (R + floorDivPow2V3(Ws - R, 1024));
            var WdH = (R + cleanZero((Wa - R) * (WeH - R)));
            var WlpNext = (((Wlp + WdH) - R) + (WqL - R));
            if (!((((((Wrem >= R) && (Wrem <= (R + 1023))) && ((Wa >= R) && (Wa <= (R + 1024)))) && ((We0 >= 0) && (We0 <= 109588316))) && ((WlpNext >= 0) && (WlpNext <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              return false;
            }
            var We0 = ((Wx - Wlp) + R);
            var WeH = (R + floorDivPow2V3(We0 - R, 1024));
            var WeL = (R + euclidModV3(We0 - R, 1024));
            var Ws = (((R + cleanZero((Wa - R) * (WeL - R))) + Wrem) - R);
            var WqL = (R + floorDivPow2V3(Ws - R, 1024));
            var WrNext = (R + euclidModV3(Ws - R, 1024));
            var WdH = (R + cleanZero((Wa - R) * (WeH - R)));
            var _o0 = We0;
            var _o1 = (((Wlp + WdH) - R) + (WqL - R));
            var _o2 = WrNext;
            var _o3 = Wa;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX || _o3 < 0 || _o3 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            bus[outOff + 3] = _o3;
            return true;
          }
          function orbRev_poleChamber_0_p1(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var We = bus[outOff + 0];
            var WlpOut = bus[outOff + 1];
            var WremOut = bus[outOff + 2];
            var WaOut = bus[outOff + 3];
            if (We === 4294967295 || We > 109588316 || WlpOut === 4294967295 || WlpOut > 109588316 || WremOut === 4294967295 || WremOut > 109588316 || WaOut === 4294967295 || WaOut > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              return false;
            }
            var WeHR = (R + floorDivPow2V3(We - R, 1024));
            var WeLR = (R + euclidModV3(We - R, 1024));
            var WpLR = (R + cleanZero((WaOut - R) * (WeLR - R)));
            var WnumR = (((WpLR + 1023) - WremOut) + R);
            var WqLR = (R + floorDivPow2V3(WnumR - R, 1024));
            var WdHR = (R + cleanZero((WaOut - R) * (WeHR - R)));
            var WlpPrev = (((WlpOut - WdHR) + R) - (WqLR - R));
            var WxPrev = ((WlpPrev + We) - R);
            if (!((((((WremOut >= R) && (WremOut <= (R + 1023))) && ((WaOut >= R) && (WaOut <= (R + 1024)))) && ((WlpPrev >= 0) && (WlpPrev <= 109588316))) && ((WxPrev >= 0) && (WxPrev <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              return false;
            }
            var WeHR = (R + floorDivPow2V3(We - R, 1024));
            var WeLR = (R + euclidModV3(We - R, 1024));
            var WpLR = (R + cleanZero((WaOut - R) * (WeLR - R)));
            var WnumR = (((WpLR + 1023) - WremOut) + R);
            var WqLR = (R + floorDivPow2V3(WnumR - R, 1024));
            var WrPrev = (((R + (((WqLR - R) * 1024) + (WremOut - R))) - WpLR) + R);
            var WdHR = (R + cleanZero((WaOut - R) * (WeHR - R)));
            var WlpPrev = (((WlpOut - WdHR) + R) - (WqLR - R));
            var _i0 = ((WlpPrev + We) - R);
            var _i1 = WlpPrev;
            var _i2 = WrPrev;
            var _i3 = WaOut;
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
          function latchTailFuseFwd_poleChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 4; k++) bus[4 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_poleChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 4; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_poleChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 4) {
              throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBusFwd: expected 4-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 4; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.distortion_cartridge.poleChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_poleChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.poleChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_poleChamber_0_p1(bus, 0, 4)) {
              latchTailFuseFwd_poleChamber(ch, 1);
              throw new RangeError("dqf.distortion_cartridge.poleChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage p1 (OP_FWD).");
            }
            return [bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepBusRev_poleChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 4) {
              throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBusRev: expected 4-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 4; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.distortion_cartridge.poleChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_poleChamber(ch, 0);
                throw new RangeError("dqf.distortion_cartridge.poleChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[4 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_poleChamber_0_p1(bus, 4, 0)) {
              latchHeadFuseRev_poleChamber(ch, 0);
              throw new RangeError("dqf.distortion_cartridge.poleChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage p1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3]];
          }
      
          function stepSignedFwd_poleChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 4) {
              throw new RangeError("dqf.distortion_cartridge.poleChamber.stepSignedFwd: expected 4-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 4; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.distortion_cartridge.poleChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_poleChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.poleChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_poleChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 4; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_poleChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 4) {
              throw new RangeError("dqf.distortion_cartridge.poleChamber.stepSignedRev: expected 4-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 4; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.distortion_cartridge.poleChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_poleChamber(ch, 0);
                throw new RangeError("dqf.distortion_cartridge.poleChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_poleChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 4; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_poleChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.distortion_cartridge.poleChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.distortion_cartridge.poleChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 4 || outBuf.length < nf * 4) {
              throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 4 !== 4 && nf > 1) {
              throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (4 !== 4).");
            }
            var totIn = nf * 4;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_poleChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 4;
              for (var i = 0; i < 4; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_poleChamber_0_p1(bus, 0, 4)) {
                latchTailFuseFwd_poleChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage p1 (frame " + f + ").");
              }
              var bOut = f * 4;
              for (var j = 0; j < 4; j++) outBuf[bOut + j] = cleanZero(bus[4 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_poleChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.distortion_cartridge.poleChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.distortion_cartridge.poleChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 4 || inBuf.length < nf * 4) {
              throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 4 !== 4 && nf > 1) {
              throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBlockRev: in-place aliasing requires matching in/out arity (4 !== 4).");
            }
            var totOut = nf * 4;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_poleChamber(ch, 0);
                throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 4;
              for (var i = 0; i < 4; i++) bus[4 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_poleChamber_0_p1(bus, 4, 0)) {
                latchHeadFuseRev_poleChamber(ch, 0);
                throw new RangeError("dqf.distortion_cartridge.poleChamber.stepBlockRev: [!] BREAKER fuse tripped at stage p1 (frame " + f + ").");
              }
              var bIn = f * 4;
              for (var j = 0; j < 4; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_poleChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.dx1_amp_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2], bus[3]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158))] },
            { stage: "p1", raw: [bus[4], bus[5], bus[6], bus[7]], delta: [(bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158)), (bus[6] === 4294967295 ? "BREAKER" : cleanZero(bus[6] - 54794158)), (bus[7] === 4294967295 ? "BREAKER" : cleanZero(bus[7] - 54794158))] }
              ]
            };
          }
      
          function createChamber_poleChamber() {
            var bus = new Uint32Array(8);
            for (var bi = 0; bi < 8; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_poleChamber,
              stepBusRev: pubStepBusRev_poleChamber,
              stepSignedFwd: pubStepSignedFwd_poleChamber,
              stepSignedRev: pubStepSignedRev_poleChamber,
              stepBlockFwd: pubStepBlockFwd_poleChamber,
              stepBlockRev: pubStepBlockRev_poleChamber,
              inspectBus: pubInspectBus_poleChamber
            };
          }
          function pubStepBusFwd_poleChamber(uIn) { return stepBusFwd_poleChamber(chamber_poleChamber, uIn); }
          function pubStepBusRev_poleChamber(uOut) { return stepBusRev_poleChamber(chamber_poleChamber, uOut); }
          function pubStepSignedFwd_poleChamber(sIn) { return stepSignedFwd_poleChamber(chamber_poleChamber, sIn); }
          function pubStepSignedRev_poleChamber(sOut) { return stepSignedRev_poleChamber(chamber_poleChamber, sOut); }
          function pubStepBlockFwd_poleChamber(inB, outB, nf) { return stepBlockFwd_poleChamber(chamber_poleChamber, inB, outB, nf); }
          function pubStepBlockRev_poleChamber(outB, inB, nf) { return stepBlockRev_poleChamber(chamber_poleChamber, outB, inB, nf); }
          function pubInspectBus_poleChamber() { return inspectBus_poleChamber(chamber_poleChamber); }
          var chamber_poleChamber = createChamber_poleChamber();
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
              throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.distortion_cartridge.svfChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.svfChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
              latchTailFuseFwd_svfChamber(ch, 1);
              throw new RangeError("dqf.distortion_cartridge.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
              latchTailFuseFwd_svfChamber(ch, 2);
              throw new RangeError("dqf.distortion_cartridge.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
              latchTailFuseFwd_svfChamber(ch, 3);
              throw new RangeError("dqf.distortion_cartridge.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_FWD).");
            }
            return [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]];
          }
      
          function stepBusRev_svfChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.distortion_cartridge.svfChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.distortion_cartridge.svfChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[24 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
              latchHeadFuseRev_svfChamber(ch, 2);
              throw new RangeError("dqf.distortion_cartridge.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_REV).");
            }
            if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
              latchHeadFuseRev_svfChamber(ch, 1);
              throw new RangeError("dqf.distortion_cartridge.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_REV).");
            }
            if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
              latchHeadFuseRev_svfChamber(ch, 0);
              throw new RangeError("dqf.distortion_cartridge.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_svfChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.distortion_cartridge.svfChamber.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.distortion_cartridge.svfChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.svfChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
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
              throw new RangeError("dqf.distortion_cartridge.svfChamber.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.distortion_cartridge.svfChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.distortion_cartridge.svfChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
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
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.distortion_cartridge.svfChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.distortion_cartridge.svfChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
                latchTailFuseFwd_svfChamber(ch, 2);
                throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
                latchTailFuseFwd_svfChamber(ch, 3);
                throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[24 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_svfChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.distortion_cartridge.svfChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.distortion_cartridge.svfChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[24 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
                latchHeadFuseRev_svfChamber(ch, 1);
                throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
                latchHeadFuseRev_svfChamber(ch, 0);
                throw new RangeError("dqf.distortion_cartridge.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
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
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var dspPort = ports["dqf.qsp_filter"];
          var DIST_DRIVE_GEARS_8 = [1200, 1650, 2280, 3150, 4300, 5750, 7650, 10100];
          var DIST_OUT_TRIM_8 = [960, 930, 895, 860, 825, 790, 755, 720];
          var DIST_MID_FQ10_4 = [0, 72, 102, 138];
          var DIST_WG_DAMP_4 = [9948, 9962, 9972, 9980];
          var DX_TOPO_VOICING_MICRO_8 = [2014986832, 2014986832, 2014986832, 2014986832, 1909342800, 1867396256, 2014986832, 2014986832];
          var DX_STAGE_MIX_MICRO_6 = [0, 393609856, 425312696, 425513260, 493292020, 587889070];
          var DX_MUFF_TONE_MICRO_4 = [42660580, 163287730, 283914860, 404531760];
          var DX_TIGHT_CUT_MICRO_4 = [280, 430, 340, 740];
          var DX_CAB_EQ_MICRO_6 = [365, 225, 440, 235, 365, 370];
          var DISTORTION_PRESETS_6 = [{"id": "chebyshev_sing", "title": "JCM800 39k Cold-Clipper Singing Lead", "topology": 2, "driveIdx": 5, "midFocus": 1, "cabBody": 2, "sustainComp": 2}, {"id": "silver_tube", "title": "(-1,1) Class-A Tube + EL34 B+ Sag", "topology": 1, "driveIdx": 3, "midFocus": 1, "cabBody": 2, "sustainComp": 1}, {"id": "pell_oct_fuzz", "title": "Pell Asymmetric Tube Octave Push", "topology": 3, "driveIdx": 5, "midFocus": 1, "cabBody": 2, "sustainComp": 1}, {"id": "siamese_lead", "title": "Siamese Op-Amp Big-Muff Wall", "topology": 4, "driveIdx": 7, "midFocus": 1, "cabBody": 1, "sustainComp": 3}, {"id": "tight_modern", "title": "Seattle DS-1 / Rat Grunge Snarl", "topology": 5, "driveIdx": 6, "midFocus": 3, "cabBody": 1, "sustainComp": 2}, {"id": "bypass_native", "title": "Bypass (Genre / Synth Native)", "topology": 0, "driveIdx": 2, "midFocus": 0, "cabBody": 1, "sustainComp": 0}, {"id": "s38_mirror_wavefold", "title": "[S38] Zone-II' Mirror-Wedge Wavefolder", "topology": 6, "driveIdx": 5, "midFocus": 2, "cabBody": 2, "sustainComp": 2}, {"id": "s49_syracuse_crush", "title": "[S49] v_rho Radix-sqrt(2) 3 dB Crush", "topology": 7, "driveIdx": 5, "midFocus": 3, "cabBody": 1, "sustainComp": 1}, {"id": "ultra_lead_400w", "title": "British Ultra-Lead Warm Stack + Oversized 400W 4x12", "topology": 2, "driveIdx": 7, "midFocus": 3, "cabBody": 3, "sustainComp": 2, "ampVoicing": 1}, {"id": "triple_vac_sag", "title": "Triple-Stage Vacuum-Sag Stack + Oversized Heavy 4x12", "topology": 3, "driveIdx": 7, "midFocus": 3, "cabBody": 3, "sustainComp": 3, "ampVoicing": 2}];
          var CAB_FIR128_TIGHT_MODERN_Q14 = new Int16Array([488, 1150, 1687, 1966, 1975, 1768, 1418, 1000, 577, 197, -107, -318, -432, -565, -662, -676, -600, -454, -270, -79, 93, 228, 317, 358, 356, 321, 263, 196, 129, 73, 33, 12, 11, 27, 56, 91, 128, 161, 118, 39, -33, -79, -97, -91, -69, -38, -5, 25, 50, 67, 76, 77, 70, 57, 41, 22, 3, 30, 75, 111, 128, 124, 103, 71, 35, -1, -34, -60, -79, -90, -93, -91, -84, -74, -62, -51, -41, -32, -27, -23, -22, -22, -22, -23, -24, -23, -21, -18, -14, -9, -4, 2, 8, 12, 17, 20, 22, 23, 24, 24, 23, 22, 21, 20, 18, 17, 16, 16, 15, 14, 12, 11, 8, 6, 3, 1, -1, -3, -4, -5, -6, -6, -6, -6, -5, -4, -2, 0]);
          var CAB_FIR128_V30_SM57_Q14 = new Int16Array([351, 867, 1335, 1640, 1747, 1677, 1470, 1175, 838, 499, 188, -72, -267, -390, -443, -517, -578, -590, -540, -437, -298, -144, 5, 133, 231, 294, 320, 314, 281, 229, 167, 103, 43, -5, -39, -57, -58, -44, -19, 15, 51, 88, 120, 145, 162, 169, 110, 16, -77, -148, -189, -201, -190, -161, -120, -74, -28, 14, 49, 75, 91, 96, 92, 80, 62, 72, 96, 116, 124, 118, 100, 76, 48, 20, -5, -25, -41, -50, -54, -54, -50, -44, -37, -29, -23, -17, -13, -11, -11, -13, -15, -18, -22, -25, -27, -29, -29, -28, -26, -23, -20, -16, -12, -8, -5, -2, 0, 2, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
          var CAB_FIR128_GREENBACK_R121_Q14 = new Int16Array([221, 579, 949, 1246, 1429, 1496, 1461, 1347, 1178, 978, 765, 554, 355, 179, 29, -91, -179, -236, -310, -387, -443, -465, -450, -401, -327, -236, -138, -40, 51, 131, 196, 245, 276, 292, 292, 279, 255, 223, 186, 147, 108, 71, 38, 10, -11, -25, -32, -33, -29, -19, -7, 8, 25, 40, 16, -34, -90, -135, -164, -176, -174, -160, -139, -115, -89, -64, -42, -22, -6, 6, 15, 20, 22, 41, 70, 98, 119, 128, 127, 117, 101, 80, 58, 36, 15, -3, -18, -30, -38, -42, -44, -43, -39, -33, -26, -18, -10, -3, 5, 11, 16, 20, 23, 24, 24, 23, 21, 19, 16, 13, 10, 7, 3, 1, 0, 0, -1, -1, -1, 0, 0, 0, 0, 1, 0, 0, 0, 0]);
          var CAB_FIR128_CLEAN_ALNICO_Q14 = new Int16Array([1483, 2225, 2239, 1874, 1380, 891, 459, 105, -167, -359, -477, -750, -852, -796, -647, -458, -262, -78, 79, 204, 290, 337, 349, 328, 283, 220, 149, 77, 11, -43, -82, 91, 184, 196, 171, 138, 111, 92, 82, 77, 75, 75, 76, 76, 75, 74, 72, 69, 67, 64, 196, 260, 260, 227, 182, 138, 99, 68, 43, 26, 15, 10, 10, 14, 21, 29, 38, 46, 53, 58, 61, 61, 59, 55, 50, 43, 37, 30, 24, 19, 15, 12, 10, 9, 9, 10, 10, 11, 12, 12, 12, 12, 10, 9, 7, 4, 2, 0, -3, -5, -6, -8, -9, -10, -10, -11, -11, -11, -11, -11, -12, -12, -11, -11, -10, -10, -9, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 0]);
          var DX1_ALLOWED_KEYS = {"code": 1, "id": 1, "title": 1, "ampVoicing": 1, "topology": 1, "driveIdx": 1, "midFocus": 1, "cabBody": 1, "sustainComp": 1};
          function phiCarryDivDxInto(numIn, denIn, remArr, slot) {
            /* @dqf:L152 [= MESH] */
            var den = Math.max(1, cleanZero(Math.trunc((denIn || 1))));
            var acc = (cleanZero(Math.trunc((numIn || 0))) + remArr[slot]);
            var q = truncDivV3(acc, den);
            remArr[slot] = cleanZero((acc - (q * den)));
            return cleanZero(q);
          }
          function stepDxPoleChamberInto(xIn, lpArr, remArr, slot, poleBlk4, alphaIn) {
            /* @dqf:L162 [+ TORQUE] */
            poleBlk4[0] = clampIntV3(cleanZero(Math.trunc((xIn || 0))), (-8388607), 8388607);
            poleBlk4[1] = lpArr[slot];
            poleBlk4[2] = remArr[slot];
            poleBlk4[3] = clampIntV3(cleanZero(Math.trunc((alphaIn || 0))), 0, 1024);
            stepBlockFwd_poleChamber(chamber_poleChamber, poleBlk4, poleBlk4, 1);
            lpArr[slot] = cleanZero(poleBlk4[1]);
            remArr[slot] = cleanZero(poleBlk4[2]);
            return cleanZero(poleBlk4[0]);
          }
          function stepDxPoleChamberRevInto(eOut, lpArr, remArr, slot, poleBlk4, alphaIn) {
            /* @dqf:L175 [+ TORQUE] */
            poleBlk4[0] = cleanZero(Math.trunc((eOut || 0)));
            poleBlk4[1] = lpArr[slot];
            poleBlk4[2] = remArr[slot];
            poleBlk4[3] = clampIntV3(cleanZero(Math.trunc((alphaIn || 0))), 0, 1024);
            stepBlockRev_poleChamber(chamber_poleChamber, poleBlk4, poleBlk4, 1);
            lpArr[slot] = cleanZero(poleBlk4[1]);
            remArr[slot] = cleanZero(poleBlk4[2]);
            return cleanZero(poleBlk4[0]);
          }
          function stepDxSvfChamberInto(xIn, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L188 [+ TORQUE] */
            var g = clampIntV3(cleanZero(Math.trunc((fQ10 || 0))), 8, 512);
            var k = clampIntV3(cleanZero(Math.trunc((qQ10 || 0))), 160, 960);
            svfBlk8[0] = clampIntV3(cleanZero(Math.trunc((xIn || 0))), (-8388607), 8388607);
            svfBlk8[1] = st6[0];
            svfBlk8[2] = st6[1];
            svfBlk8[3] = st6[2];
            svfBlk8[4] = st6[3];
            svfBlk8[5] = st6[4];
            svfBlk8[6] = g;
            svfBlk8[7] = k;
            stepBlockFwd_svfChamber(chamber_svfChamber, svfBlk8, svfBlk8, 1);
            st6[5] = cleanZero(svfBlk8[0]);
            st6[0] = cleanZero(svfBlk8[1]);
            st6[1] = cleanZero(svfBlk8[2]);
            st6[2] = cleanZero(svfBlk8[3]);
            st6[3] = cleanZero(svfBlk8[4]);
            st6[4] = cleanZero(svfBlk8[5]);
            return st6;
          }
          function stepDxSvfChamberRevInto(hpOut, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L211 [+ TORQUE] */
            var g = clampIntV3(cleanZero(Math.trunc((fQ10 || 0))), 8, 512);
            var k = clampIntV3(cleanZero(Math.trunc((qQ10 || 0))), 160, 960);
            svfBlk8[0] = cleanZero(Math.trunc((hpOut || 0)));
            svfBlk8[1] = st6[0];
            svfBlk8[2] = st6[1];
            svfBlk8[3] = st6[2];
            svfBlk8[4] = st6[3];
            svfBlk8[5] = st6[4];
            svfBlk8[6] = g;
            svfBlk8[7] = k;
            stepBlockRev_svfChamber(chamber_svfChamber, svfBlk8, svfBlk8, 1);
            st6[0] = cleanZero(svfBlk8[1]);
            st6[1] = cleanZero(svfBlk8[2]);
            st6[2] = cleanZero(svfBlk8[3]);
            st6[3] = cleanZero(svfBlk8[4]);
            st6[4] = cleanZero(svfBlk8[5]);
            return cleanZero(svfBlk8[0]);
          }
          function shapeOpAmpMuff3StageQ10(xIn, driveQ10) {
            /* @dqf:L233 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var mc4 = DX_STAGE_MIX_MICRO_6[4];
            var k1 = (mc4 & 1023);
            var k2 = ((((mc4) >>> 0) >>> (10)) & 1023);
            var k3 = ((((mc4) >>> 0) >>> (20)) & 1023);
            var g1 = Math.max(1900, cleanZero(Math.trunc(((driveQ10 || 12000)) / 2)));
            var u1 = cleanZero(Math.trunc(((x * g1)) / 1024));
            var s1 = truncDivV3((u1 * 1540), (k1 + Math.abs(u1)));
            var asym2 = cleanZero(Math.trunc(((s1 * Math.abs(s1))) / 8192));
            var u2 = (cleanZero(Math.trunc(((s1 * 2950)) / 1024)) + asym2);
            var s2 = truncDivV3((u2 * 1580), (k2 + Math.abs(u2)));
            var u3 = cleanZero(Math.trunc(((s2 * 2450)) / 1024));
            var s3 = truncDivV3((u3 * 1500), (k3 + Math.abs(u3)));
            return cleanZero(clampIntV3(s3, (-1460), 1460));
          }
          function shapeSeattleGrungeAsymQ10(xIn, driveQ10) {
            /* @dqf:L253 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var mc5 = DX_STAGE_MIX_MICRO_6[5];
            var kp = (mc5 & 1023);
            var kn = ((((mc5) >>> 0) >>> (10)) & 1023);
            var k2g = ((((mc5) >>> 0) >>> (20)) & 1023);
            var u = cleanZero(Math.trunc(((x * Math.max(2400, (driveQ10 || 9600)))) / 1024));
            var s1 = ((u >= 0) ? truncDivV3((u * 1560), (kp + u)) : truncDivV3((u * 1720), (kn - u)));
            var u2 = cleanZero(Math.trunc(((s1 * 1880)) / 1024));
            var s2 = truncDivV3((u2 * 1520), (k2g + Math.abs(u2)));
            return cleanZero(clampIntV3(s2, (-1460), 1460));
          }
          function shapeS38MirrorFoldQ10(xIn, driveQ10) {
            /* @dqf:L271 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var drv = Math.max(1536, cleanZero(Math.trunc((driveQ10 || 4300))));
            var u = cleanZero(Math.trunc(((x * drv)) / 1024));
            var sign = ((u < 0) ? (-1) : 1);
            var mag = Math.abs(u);
            var wedgeW = 1160;
            if ((mag <= wedgeW)) {
              return cleanZero((sign * mag));
            }
            var bandW = 580;
            var r = ((mag - wedgeW) % (2 * bandW));
            var zoneMag = ((r <= bandW) ? (wedgeW - r) : r);
            return cleanZero(clampIntV3((sign * zoneMag), (-1460), 1460));
          }
          function shapeS49RhoShellCrushQ10(xIn, driveQ10) {
            /* @dqf:L290 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var drv = Math.max(1200, cleanZero(Math.trunc((driveQ10 || 4300))));
            var u = cleanZero(Math.trunc(((x * drv)) / 1024));
            var sign = ((u < 0) ? (-1) : 1);
            var mag = Math.abs(u);
            var gateFloor = clampIntV3((8 + cleanZero(Math.trunc((drv) / 512))), 8, 36);
            if ((mag < gateFloor)) {
              return 0;
            }
            var softMag = ((mag > 1380) ? (1380 + truncDivV3(((mag - 1380) * 320), (640 + (mag - 1380)))) : mag);
            var kOct = clampIntV3((31 - Math.clz32(softMag)), 0, 11);
            var basePow2 = (((1) | 0) << (kOct));
            var rhoMid = cleanZero(Math.trunc(((basePow2 * 99)) / 70));
            var shellMag = ((softMag >= rhoMid) ? rhoMid : basePow2);
            return cleanZero(clampIntV3((sign * shellMag), (-1460), 1460));
          }
          function stepBigMuffToneStackQ10(acIn, stObj, isRight, midFocusIn) {
            /* @dqf:L309 [= MESH] */
            var mf = clampIntV3(((midFocusIn === undefined) ? 1 : cleanZero(Math.trunc(midFocusIn))), 0, 3);
            var tWord = DX_MUFF_TONE_MICRO_4[mf];
            var lowW = (tWord & 1023);
            var hiW = ((((tWord) >>> 0) >>> (10)) & 1023);
            var midRestore = ((((tWord) >>> 0) >>> (20)) & 1023);
            var stUse = ((stObj && stObj.rigPoles) ? stObj : createRigState());
            if ((!isRight)) {
              stepDxPoleChamberInto(acIn, stUse.rigPoles, stUse.rigRem, 4, stUse.poleBlk4, 62);
              stepDxPoleChamberInto(acIn, stUse.rigPoles, stUse.rigRem, 5, stUse.poleBlk4, 204);
              stObj.muffLpL = stUse.rigPoles[4];
              stObj.muffHpLpL = stUse.rigPoles[5];
              var hpL = (acIn - stObj.muffHpLpL);
              var sumL = (((stObj.muffLpL * lowW) + (hpL * hiW)) + (acIn * midRestore));
              return phiCarryDivDxInto(sumL, 1024, stUse.rigRem, 16);
            }
            stepDxPoleChamberInto(acIn, stUse.rigPoles, stUse.rigRem, 6, stUse.poleBlk4, 62);
            stepDxPoleChamberInto(acIn, stUse.rigPoles, stUse.rigRem, 7, stUse.poleBlk4, 204);
            stObj.muffLpR = stUse.rigPoles[6];
            stObj.muffHpLpR = stUse.rigPoles[7];
            var hpR = (acIn - stObj.muffHpLpR);
            var sumR = (((stObj.muffLpR * lowW) + (hpR * hiW)) + (acIn * midRestore));
            return phiCarryDivDxInto(sumR, 1024, stUse.rigRem, 17);
          }
          function shapeWarmTriodeV1Q10(uIn) {
            /* @dqf:L336 [= MESH] */
            var u = cleanZero(Math.trunc((uIn || 0)));
            if ((u === 0)) {
              return 0;
            }
            var y = ((u >= 0) ? truncDivV3((u * 1360), (850 + u)) : truncDivV3((u * 1120), (700 - u)));
            return cleanZero(y);
          }
          function shapeColdClipper39kQ10(uIn) {
            /* @dqf:L347 [= MESH] */
            var u = cleanZero(Math.trunc((uIn || 0)));
            if ((u === 0)) {
              return 0;
            }
            var y = ((u >= 0) ? truncDivV3((u * 1520), (950 + u)) : truncDivV3((u * 880), (550 - u)));
            return cleanZero(y);
          }
          function stepPushPullPowerAmpQ10(acIn, ppDriveQ10, bPlusQ10) {
            /* @dqf:L358 [= MESH] */
            var x = cleanZero(Math.trunc((acIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var rail = clampIntV3(cleanZero(Math.trunc((bPlusQ10 || 1024))), 680, 1024);
            var u = cleanZero(Math.trunc(((x * Math.max(1024, (ppDriveQ10 || 1220)))) / 1024));
            var ceilQ10 = floorDivPow2V3((1420 * rail), 1024);
            var kneeQ10 = Math.max(256, floorDivPow2V3((880 * rail), 1024));
            return cleanZero(truncDivV3((u * ceilQ10), (kneeQ10 + Math.abs(u))));
          }
          function checkDxFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L370 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("DX1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.distortion_cartridge.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeDist13(spec) {
            /* @dqf:L383 [= MESH] */
            if (((typeof (spec)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(spec, "DX1.encode");
              if (((cNum < 4096) || (cNum >= 8192))) {
                throw new RangeError(("dqf.distortion_cartridge.encode: invalid 13-bit descriptor " + cNum));
              }
              return cleanZero(cNum);
            }
            if (((spec === undefined) || (spec === null))) {
              return cleanZero((((((4096 | 2) | (((5) | 0) << (3))) | (((2) | 0) << (6))) | (((3) | 0) << (8))) | (((2) | 0) << (10))));
            }
            if ((((typeof (spec)) !== "object") || Array.isArray(spec))) {
              throw new TypeError("dqf.distortion_cartridge.encode: expected DX1 spec object or integer code");
            }
            var ks = Object.keys(spec);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(DX1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.distortion_cartridge.encode: unknown DX1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(spec, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(spec.code, "DX1.encode.code");
              if (((cOnly < 4096) || (cOnly >= 8192))) {
                throw new RangeError(("dqf.distortion_cartridge.encode: invalid 13-bit descriptor " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var topo = checkDxFieldInt(spec, "topology", 2, 7);
            var drive = checkDxFieldInt(spec, "driveIdx", 5, 7);
            var mid = checkDxFieldInt(spec, "midFocus", 2, 3);
            var cab = checkDxFieldInt(spec, "cabBody", 3, 3);
            var comp = checkDxFieldInt(spec, "sustainComp", 2, 3);
            return cleanZero((((((4096 | topo) | (((drive) | 0) << (3))) | (((mid) | 0) << (6))) | (((cab) | 0) << (8))) | (((comp) | 0) << (10))));
          }
          function decodeDist13(codeIn) {
            /* @dqf:L420 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "DX1.decode");
            if (((w < 4096) || (w >= 8192))) {
              throw new RangeError(("dqf.distortion_cartridge: invalid 13-bit descriptor " + w));
            }
            return { "code": w, "topology": (w & 7), "driveIdx": ((((w) >>> 0) >>> (3)) & 7), "midFocus": ((((w) >>> 0) >>> (6)) & 3), "cabBody": ((((w) >>> 0) >>> (8)) & 3), "sustainComp": ((((w) >>> 0) >>> (10)) & 3) };
          }
          function deriveQuietVerseCode(codeIn) {
            /* @dqf:L437 [= MESH] */
            var d = decodeDist13(codeIn);
            if ((d.topology === 0)) {
              return d.code;
            }
            var vTopo = ((d.topology >= 6) ? d.topology : 1);
            return encodeDist13({ "topology": vTopo, "driveIdx": Math.max(1, Math.min(2, d.driveIdx)), "midFocus": d.midFocus, "cabBody": d.cabBody, "sustainComp": Math.max(2, d.sustainComp) });
          }
          function deriveGaloisRightWallCode(codeIn) {
            /* @dqf:L454 [= MESH] */
            var d = decodeDist13(codeIn);
            if ((d.topology === 0)) {
              return d.code;
            }
            var rCab = ((d.cabBody === 3) ? 2 : ((d.cabBody === 2) ? 3 : ((d.cabBody === 1) ? 3 : 2)));
            var rMid = ((d.midFocus === 1) ? 2 : ((d.midFocus === 2) ? 1 : ((d.midFocus === 3) ? 2 : 1)));
            return encodeDist13({ "topology": d.topology, "driveIdx": d.driveIdx, "midFocus": rMid, "cabBody": rCab, "sustainComp": d.sustainComp });
          }
          function crc16Dx1(b0, b1) {
            /* @dqf:L472 [= MESH] */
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
          function byteToHex2Dx(v) {
            /* @dqf:L490 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function stripHexOnlyDx(s) {
            /* @dqf:L497 [= MESH] */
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
            /* @dqf:L510 [= MESH] */
            var w = (((typeof (codeOrSpec)) === "number") ? encodeDist13(codeOrSpec) : encodeDist13(codeOrSpec));
            decodeDist13(w);
            var b0 = ((((w) >>> 0) >>> (8)) & 255);
            var b1 = (w & 255);
            var tag = crc16Dx1(b0, b1);
            return (((("DX1" + byteToHex2Dx(b0)) + byteToHex2Dx(b1)) + byteToHex2Dx(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Dx((tag & 255)));
          }
          function validDxBytes4(b) {
            /* @dqf:L525 [= MESH] */
            var wChk = ((((b[0]) | 0) << (8)) | b[1]);
            if (((wChk < 4096) || (wChk >= 8192))) {
              return false;
            }
            return (crc16Dx1(b[0], b[1]) === ((((b[2]) | 0) << (8)) | b[3]));
          }
          function unpackAndHealPatchHex(hexStr) {
            /* @dqf:L535 [= MESH] */
            if (((typeof (hexStr)) !== "string")) {
              throw new TypeError("DX1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var up = hexStr.trim().toUpperCase();
            if ((up.slice(0, 3) === "DX1")) {
              up = up.slice(3);
            } else {
              if ((((((up.length >= 3) && (up.charCodeAt(0) >= 65)) && (up.charCodeAt(0) <= 90)) && (up.charCodeAt(1) >= 65)) && (up.charCodeAt(1) <= 90))) {
                throw new RangeError("dqf.distortion_cartridge: foreign prefix on DX1 wire.");
              }
            }
            var clean = stripHexOnlyDx(up);
            if ((clean.length !== 8)) {
              throw new RangeError("dqf.distortion_cartridge: expected 8 hex digits after DX1.");
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!validDxBytes4(buf))) {
              for (var bit = 0; bit < 32; bit++) {
                if ((healedBit < 0)) {
                  var bIdx = (((bit) >>> 0) >>> (3));
                  var m = (((1) | 0) << ((7 - (bit & 7))));
                  buf[bIdx] = (buf[bIdx] ^ m);
                  if (validDxBytes4(buf)) {
                    healedBit = bit;
                  } else {
                    buf[bIdx] = (buf[bIdx] ^ m);
                  }
                }
              }
              if ((healedBit < 0)) {
                throw new RangeError("dqf.distortion_cartridge: unrecoverable >1-bit DX1 fault.");
              }
            }
            var wOk = ((((buf[0]) | 0) << (8)) | buf[1]);
            var decDx = decodeDist13(wOk);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": wOk, "spec": decDx, "decoded": decDx, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(wOk) };
          }
          function decodeDxPrimary(codeOrHex) {
            /* @dqf:L590 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeDist13(codeOrHex);
          }
          function shapeStage2PreampQ10(uIn, topo) {
            /* @dqf:L599 [= MESH] */
            var u = cleanZero(Math.trunc((uIn || 0)));
            if (((u === 0) || (topo === 0))) {
              return u;
            }
            var mc = DX_STAGE_MIX_MICRO_6[clampIntV3(topo, 1, 3)];
            var wA = (mc & 1023);
            var wB = ((((mc) >>> 0) >>> (10)) & 1023);
            if ((topo === 1)) {
              var w1 = shapeWarmTriodeV1Q10(u);
              var cc1 = shapeColdClipper39kQ10(u);
              var mix1 = ((w1 * wA) + (cc1 * wB));
              return clampIntV3(cleanZero(Math.trunc((mix1) / 1024)), (-1450), 1450);
            }
            if ((topo === 2)) {
              var cc2 = shapeColdClipper39kQ10(u);
              var uAnode = cleanZero(Math.trunc(((cc2 * 1380)) / 1024));
              var v2b = ((uAnode >= 0) ? truncDivV3((uAnode * 1480), (780 + uAnode)) : truncDivV3((uAnode * 1260), (680 - uAnode)));
              var mix2 = ((cc2 * wA) + (v2b * wB));
              return clampIntV3(cleanZero(Math.trunc((mix2) / 1024)), (-1460), 1460);
            }
            var zp = truncDivV3((u * 1024), (820 + Math.abs(u)));
            var halfOct = ((zp >= 0) ? zp : (-(((zp - (zp & 3)) / 4) || 0)));
            var core = shapeColdClipper39kQ10(u);
            var mix3 = ((halfOct * wA) + (core * wB));
            return clampIntV3(cleanZero(Math.trunc((mix3) / 1024)), (-1520), 1520);
          }
          function shapeNonlinearQ10(xIn, topo, driveQ10) {
            /* @dqf:L629 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if (((x === 0) || (topo === 0))) {
              return x;
            }
            if ((topo === 4)) {
              return shapeOpAmpMuff3StageQ10(x, driveQ10);
            }
            if ((topo === 5)) {
              return shapeSeattleGrungeAsymQ10(x, driveQ10);
            }
            if ((topo === 6)) {
              return shapeS38MirrorFoldQ10(x, driveQ10);
            }
            if ((topo === 7)) {
              return shapeS49RhoShellCrushQ10(x, driveQ10);
            }
            var v1Drv = Math.max(860, cleanZero(Math.trunc(((driveQ10 * 390)) / 1024)));
            var v1Out = shapeWarmTriodeV1Q10(cleanZero(Math.trunc(((x * v1Drv)) / 1024)));
            var v2Gain = (1220 + cleanZero(Math.trunc((driveQ10) / 9)));
            var u2 = cleanZero(Math.trunc(((v1Out * v2Gain)) / 1024));
            return shapeStage2PreampQ10(u2, topo);
          }
          function stepOversampledTubeSampleQ10(sampleIn, isRight, stRig, topo, drvQ10, negBias) {
            /* @dqf:L645 [= MESH] */
            if ((topo >= 4)) {
              var baseP = (((negBias !== 0) && (topo <= 5)) ? shapeNonlinearQ10(negBias, topo, drvQ10) : 0);
              var effIn = ((topo <= 5) ? (sampleIn + negBias) : sampleIn);
              return (shapeNonlinearQ10(effIn, topo, drvQ10) - baseP);
            }
            var mcT = DX_STAGE_MIX_MICRO_6[clampIntV3(topo, 1, 3)];
            var v1Mul = ((((mcT) >>> 0) >>> (20)) & 1023);
            var v1Floor = ((topo === 1) ? 800 : 960);
            var v1Drv = Math.max(v1Floor, cleanZero(Math.trunc(((drvQ10 * v1Mul)) / 1024)));
            var v1Out = shapeWarmTriodeV1Q10(cleanZero(Math.trunc(((sampleIn * v1Drv)) / 1024)));
            var gsSlot = (isRight ? 3 : 2);
            stepDxPoleChamberInto(v1Out, stRig.rigPoles, stRig.rigRem, gsSlot, stRig.poleBlk4, 128);
            var gsOut = stRig.rigPoles[gsSlot];
            if ((!isRight)) {
              stRig.gsLpL = gsOut;
            } else {
              stRig.gsLpR = gsOut;
            }
            var v2Gain = (((topo === 1) ? 1080 : 1240) + cleanZero(Math.trunc((drvQ10) / 9)));
            var u2 = cleanZero(Math.trunc(((gsOut * v2Gain)) / 1024));
            var baseT = ((negBias !== 0) ? shapeStage2PreampQ10(negBias, topo) : 0);
            return (shapeStage2PreampQ10((u2 + negBias), topo) - baseT);
          }
          function convolveCabFir128Stereo(inL, inR, ringL256, ringR256, ptrIn, tapsL, tapsR) {
            /* @dqf:L672 [= MESH] */
            var p = ((ptrIn - 1) & 127);
            ringL256[p] = inL;
            ringL256[(p + 128)] = inL;
            var accL = 0;
            for (var k = 0; k < 128; k += 8) {
              var rk = (p + k);
              accL = ((((((((accL + (ringL256[rk] * tapsL[k])) + (ringL256[(rk + 1)] * tapsL[(k + 1)])) + (ringL256[(rk + 2)] * tapsL[(k + 2)])) + (ringL256[(rk + 3)] * tapsL[(k + 3)])) + (ringL256[(rk + 4)] * tapsL[(k + 4)])) + (ringL256[(rk + 5)] * tapsL[(k + 5)])) + (ringL256[(rk + 6)] * tapsL[(k + 6)])) + (ringL256[(rk + 7)] * tapsL[(k + 7)]));
            }
            var yL = cleanZero(Math.trunc((accL) / 10752));
            var yR = yL;
            ringR256[p] = inR;
            ringR256[(p + 128)] = inR;
            if (((inR !== inL) || (tapsR !== tapsL))) {
              var accR = 0;
              for (var m = 0; m < 128; m += 8) {
                var rm = (p + m);
                accR = ((((((((accR + (ringR256[rm] * tapsR[m])) + (ringR256[(rm + 1)] * tapsR[(m + 1)])) + (ringR256[(rm + 2)] * tapsR[(m + 2)])) + (ringR256[(rm + 3)] * tapsR[(m + 3)])) + (ringR256[(rm + 4)] * tapsR[(m + 4)])) + (ringR256[(rm + 5)] * tapsR[(m + 5)])) + (ringR256[(rm + 6)] * tapsR[(m + 6)])) + (ringR256[(rm + 7)] * tapsR[(m + 7)]));
              }
              yR = cleanZero(Math.trunc((accR) / 10752));
            }
            return [yL, yR, p];
          }
          function createRigState(frameIn) {
            /* @dqf:L714 [= MESH] */
            return { "preLpL": 0, "preLpR": 0, "gsLpL": 0, "gsLpR": 0, "bPlusQ16": 65536, "bPlusQ10": 1024, "midSvfL": { "bp": 0, "lp": 0, "hp": 0 }, "midSvfR": { "bp": 0, "lp": 0, "hp": 0 }, "env10": 0, "gridBias10": 0, "prevInL": 0, "prevInR": 0, "prevY0L": 0, "prevY1L": 0, "prevY0R": 0, "prevY1R": 0, "dcAccL": 0, "dcAccR": 0, "muffLpL": 0, "muffHpLpL": 0, "muffLpR": 0, "muffHpLpR": 0, "thBpL": 0, "thLpL": 0, "thBpR": 0, "thLpR": 0, "prBpL": 0, "prLpL": 0, "prBpR": 0, "prLpR": 0, "cone1L": 0, "cone2L": 0, "cone3L": 0, "cone4L": 0, "cone1R": 0, "cone2R": 0, "cone3R": 0, "cone4R": 0, "rigPoles": new Int32Array(16), "rigRem": new Int32Array(18), "poleBlk4": new Int32Array(4), "svfBlk8": new Int32Array(8), "midStL": new Int32Array(6), "midStR": new Int32Array(6), "thStL": new Int32Array(6), "thStR": new Int32Array(6), "prStL": new Int32Array(6), "prStR": new Int32Array(6), "cabRingL": new Int32Array(256), "cabRingR": new Int32Array(256), "cabPtr": 0 };
          }
          function stepStereoQ10(stRig, inL, inR, cfgIn) {
            /* @dqf:L739 [= MESH] */
            var cfg = (cfgIn || { "topology": 2, "driveIdx": 5, "midFocus": 2, "cabBody": 3, "sustainComp": 2 });
            var topoIdx = clampIntV3(cleanZero(Math.trunc((cfg.topology || 0))), 0, 7);
            if ((topoIdx === 0)) {
              return [cleanZero(cleanZero(Math.trunc(inL))), cleanZero(cleanZero(Math.trunc(inR)))];
            }
            var dspOps = dspPort.ops;
            var xL = cleanZero(Math.trunc((inL || 0)));
            var xR = cleanZero(Math.trunc((inR || 0)));
            var isMuffWall = (topoIdx === 4);
            var isGrungeRat = (topoIdx === 5);
            var vWord = DX_TOPO_VOICING_MICRO_8[topoIdx];
            var preAlpha = (vWord & 63);
            var prFreq = ((((vWord) >>> 0) >>> (6)) & 511);
            var ppStep = ((((vWord) >>> 0) >>> (15)) & 63);
            var postTrimFir = ((((vWord) >>> 0) >>> (21)) & 1023);
            stepDxPoleChamberInto(xL, stRig.rigPoles, stRig.rigRem, 0, stRig.poleBlk4, preAlpha);
            stepDxPoleChamberInto(xR, stRig.rigPoles, stRig.rigRem, 1, stRig.poleBlk4, preAlpha);
            stRig.preLpL = stRig.rigPoles[0];
            stRig.preLpR = stRig.rigPoles[1];
            var tightIdx = (isGrungeRat ? 3 : (isMuffWall ? 2 : ((cfg.midFocus >= 2) ? 1 : 0)));
            var tightCut = DX_TIGHT_CUT_MICRO_4[tightIdx];
            var fL = (xL - floorDivPow2V3((stRig.preLpL * tightCut), 1024));
            var fR = (xR - floorDivPow2V3((stRig.preLpR * tightCut), 1024));
            if (((cfg.midFocus > 0) && (!isMuffWall))) {
              var mfQ10 = (isGrungeRat ? (96 + (cfg.midFocus * 22)) : DIST_MID_FQ10_4[cfg.midFocus]);
              var mfDampQ10 = (isGrungeRat ? 640 : 780);
              stepDxSvfChamberInto(fL, stRig.midStL, stRig.svfBlk8, mfQ10, mfDampQ10);
              stepDxSvfChamberInto(fR, stRig.midStR, stRig.svfBlk8, (mfQ10 + 6), mfDampQ10);
              stRig.midSvfL.bp = stRig.midStL[0];
              stRig.midSvfL.lp = stRig.midStL[1];
              stRig.midSvfL.hp = stRig.midStL[5];
              stRig.midSvfR.bp = stRig.midStR[0];
              stRig.midSvfR.lp = stRig.midStR[1];
              stRig.midSvfR.hp = stRig.midStR[5];
              var mBoost = ((isGrungeRat ? 175 : 85) + (cfg.midFocus * 52));
              fL = (fL + floorDivPow2V3((stRig.midSvfL.bp * mBoost), 1024));
              fR = (fR + floorDivPow2V3((stRig.midSvfR.bp * mBoost), 1024));
            }
            var pkIn = Math.max(Math.abs(fL), Math.abs(fR));
            if ((pkIn > stRig.env10)) {
              stRig.env10 = (stRig.env10 + floorDivPow2V3((pkIn - stRig.env10), 16));
            } else {
              stRig.env10 = (stRig.env10 - floorDivPow2V3(stRig.env10, 512));
            }
            var overGrid = Math.max(0, (pkIn - 420));
            if ((overGrid > stRig.gridBias10)) {
              stRig.gridBias10 = (stRig.gridBias10 + floorDivPow2V3((overGrid - stRig.gridBias10), 8));
            } else {
              if ((stRig.gridBias10 > 0)) {
                stRig.gridBias10 = (stRig.gridBias10 - floorDivPow2V3((stRig.gridBias10 + 1023), 1024));
              }
            }
            if (((cfg.sustainComp > 0) && (pkIn > 8))) {
              var compScale = ((cfg.driveIdx >= 5) ? 115 : 105);
              var liftQ10 = (1024 + cleanZero(Math.trunc((((cfg.sustainComp * compScale) * (1024 - Math.min(960, stRig.env10)))) / 1024)));
              fL = cleanZero(Math.trunc(((fL * liftQ10)) / 1024));
              fR = cleanZero(Math.trunc(((fR * liftQ10)) / 1024));
            }
            var gL = (fL + floorDivPow2V3((fL - stRig.preLpL), 8));
            var gR = (fR + floorDivPow2V3((fR - stRig.preLpR), 8));
            var negBias = (-floorDivPow2V3((stRig.gridBias10 * 310), 1024));
            var drvQ10 = (DIST_DRIVE_GEARS_8[cfg.driveIdx] || 2700);
            var m0L = floorShr1((stRig.prevInL + gL));
            var m1L = gL;
            var m0R = floorShr1((stRig.prevInR + gR));
            var m1R = gR;
            stRig.prevInL = gL;
            stRig.prevInR = gR;
            var y0L = stepOversampledTubeSampleQ10(m0L, false, stRig, topoIdx, drvQ10, negBias);
            var y1L = stepOversampledTubeSampleQ10(m1L, false, stRig, topoIdx, drvQ10, negBias);
            var y0R = stepOversampledTubeSampleQ10(m0R, true, stRig, topoIdx, drvQ10, negBias);
            var y1R = stepOversampledTubeSampleQ10(m1R, true, stRig, topoIdx, drvQ10, negBias);
            var decNumL = ((((5858 * y1L) + (2426 * y0L)) + (1005 * stRig.prevY1L)) + (711 * stRig.prevY0L));
            var decNumR = ((((5858 * y1R) + (2426 * y0R)) + (1005 * stRig.prevY1R)) + (711 * stRig.prevY0R));
            var decL = phiCarryDivDxInto(decNumL, 10000, stRig.rigRem, 14);
            var decR = phiCarryDivDxInto(decNumR, 10000, stRig.rigRem, 15);
            stRig.prevY0L = y0L;
            stRig.prevY1L = y1L;
            stRig.prevY0R = y0R;
            stRig.prevY1R = y1R;
            var dcL = dspOps.stepDcBlockQ18(decL, stRig.dcAccL);
            var dcR = dspOps.stepDcBlockQ18(decR, stRig.dcAccR);
            stRig.dcAccL = dcL[1];
            stRig.dcAccR = dcR[1];
            var acL = dcL[0];
            var acR = dcR[0];
            if (isMuffWall) {
              acL = stepBigMuffToneStackQ10(acL, stRig, false, cfg.midFocus);
              acR = stepBigMuffToneStackQ10(acR, stRig, true, cfg.midFocus);
            }
            var pwrDraw = Math.max(Math.abs(acL), Math.abs(acR));
            var wantBPlus10 = 1024;
            if (((cfg.sustainComp > 0) && (pwrDraw > 280))) {
              wantBPlus10 = Math.max(714, (1024 - cleanZero(Math.trunc((((pwrDraw - 280) * (102 * cfg.sustainComp))) / 1024))));
            }
            var wantBPlus16 = (((wantBPlus10) | 0) << (6));
            if ((wantBPlus16 < stRig.bPlusQ16)) {
              stRig.bPlusQ16 = Math.max(45696, (stRig.bPlusQ16 - Math.max(1, floorDivPow2V3((stRig.bPlusQ16 - wantBPlus16), 512))));
            } else {
              if ((stRig.bPlusQ16 < 65536)) {
                stRig.bPlusQ16 = Math.min(65536, (stRig.bPlusQ16 + Math.max(1, floorDivPow2V3((wantBPlus16 - stRig.bPlusQ16), 2048))));
              }
            }
            stRig.bPlusQ10 = floorDivPow2V3(stRig.bPlusQ16, 64);
            var ppBase = ((isMuffWall || isGrungeRat) ? 1080 : 1120);
            var ppDrive = (ppBase + (cfg.driveIdx * ppStep));
            acL = stepPushPullPowerAmpQ10(acL, ppDrive, stRig.bPlusQ10);
            acR = stepPushPullPowerAmpQ10(acR, ppDrive, stRig.bPlusQ10);
            var pwrKnee = Math.max(256, floorDivPow2V3((880 * stRig.bPlusQ10), 1024));
            var pwrPeak = Math.max(Math.abs(acL), Math.abs(acR));
            var nfbRelease10 = Math.min(1024, truncDivV3((pwrPeak * 1024), (pwrKnee + pwrPeak)));
            stepDxSvfChamberInto(acL, stRig.thStL, stRig.svfBlk8, 16, 420);
            stepDxSvfChamberInto(acR, stRig.thStR, stRig.svfBlk8, 16, 420);
            stepDxSvfChamberInto(acL, stRig.prStL, stRig.svfBlk8, prFreq, 660);
            stepDxSvfChamberInto(acR, stRig.prStR, stRig.svfBlk8, prFreq, 660);
            stRig.thBpL = stRig.thStL[0];
            stRig.thLpL = stRig.thStL[1];
            stRig.thBpR = stRig.thStR[0];
            stRig.thLpR = stRig.thStR[1];
            stRig.prBpL = stRig.prStL[0];
            stRig.prLpL = stRig.prStL[1];
            stRig.prBpR = stRig.prStR[0];
            stRig.prLpR = stRig.prStR[1];
            var cabCut = ((cfg.cabBody === 0) ? 480 : (isMuffWall ? 425 : 395));
            var useLegacyCabEq = (cfg.cabBody === 0);
            var eqFamily = (isGrungeRat ? 4 : (isMuffWall ? 2 : 0));
            var basePrGain = (useLegacyCabEq ? DX_CAB_EQ_MICRO_6[(eqFamily + 1)] : 0);
            var baseThGain = (useLegacyCabEq ? DX_CAB_EQ_MICRO_6[eqFamily] : (isMuffWall ? 165 : 130));
            var prGain = ((basePrGain > 0) ? (basePrGain + floorDivPow2V3((floorDivPow2V3((basePrGain * nfbRelease10), 1024) * 280), 1024)) : 0);
            var thGainD = (baseThGain + floorDivPow2V3((floorDivPow2V3((baseThGain * nfbRelease10), 1024) * 240), 1024));
            var eqSumL = ((stRig.thBpL * thGainD) + (stRig.prBpL * prGain));
            var eqSumR = ((stRig.thBpR * thGainD) + (stRig.prBpR * prGain));
            var cabInL = (acL + (((eqSumL - (eqSumL & 1023)) / 1024) || 0));
            var cabInR = (acR + (((eqSumR - (eqSumR & 1023)) / 1024) || 0));
            var outL = 0;
            var outR = 0;
            if ((cfg.cabBody >= 1)) {
              var isCleanAlnicoCab = ((topoIdx === 1) && (cfg.driveIdx <= 2));
              var cabTapsL = (isCleanAlnicoCab ? CAB_FIR128_CLEAN_ALNICO_Q14 : ((cfg.cabBody === 1) ? CAB_FIR128_TIGHT_MODERN_Q14 : ((cfg.cabBody === 2) ? CAB_FIR128_V30_SM57_Q14 : CAB_FIR128_GREENBACK_R121_Q14)));
              var midCabIn = floorShr1((cabInL + cabInR));
              var sideCabIn = floorShr1((cabInL - cabInR));
              var firCab = convolveCabFir128Stereo(midCabIn, midCabIn, stRig.cabRingL, stRig.cabRingR, stRig.cabPtr, cabTapsL, cabTapsL);
              stRig.cabPtr = firCab[2];
              stepDxPoleChamberInto(sideCabIn, stRig.rigPoles, stRig.rigRem, 11, stRig.poleBlk4, 410);
              stepDxPoleChamberInto(stRig.rigPoles[11], stRig.rigPoles, stRig.rigRem, 12, stRig.poleBlk4, 370);
              stRig.cone1R = stRig.rigPoles[11];
              stRig.cone2R = stRig.rigPoles[12];
              var sideCabOut = floorDivPow2V3((stRig.cone2R * 940), 1024);
              outL = cleanZero(Math.trunc((((firCab[0] + sideCabOut) * postTrimFir)) / 1024));
              outR = cleanZero(Math.trunc((((firCab[0] - sideCabOut) * postTrimFir)) / 1024));
            } else {
              stepDxPoleChamberInto(cabInL, stRig.rigPoles, stRig.rigRem, 8, stRig.poleBlk4, cabCut);
              stepDxPoleChamberInto(stRig.rigPoles[8], stRig.rigPoles, stRig.rigRem, 9, stRig.poleBlk4, cabCut);
              stepDxPoleChamberInto(stRig.rigPoles[9], stRig.rigPoles, stRig.rigRem, 10, stRig.poleBlk4, 490);
              stepDxPoleChamberInto(cabInR, stRig.rigPoles, stRig.rigRem, 11, stRig.poleBlk4, cabCut);
              stepDxPoleChamberInto(stRig.rigPoles[11], stRig.rigPoles, stRig.rigRem, 12, stRig.poleBlk4, cabCut);
              stepDxPoleChamberInto(stRig.rigPoles[12], stRig.rigPoles, stRig.rigRem, 13, stRig.poleBlk4, 490);
              stRig.cone1L = stRig.rigPoles[8];
              stRig.cone2L = stRig.rigPoles[9];
              stRig.cone3L = stRig.rigPoles[10];
              stRig.cone1R = stRig.rigPoles[11];
              stRig.cone2R = stRig.rigPoles[12];
              stRig.cone3R = stRig.rigPoles[13];
              outL = stRig.cone3L;
              outR = stRig.cone3R;
            }
            var outTrim = (DIST_OUT_TRIM_8[cfg.driveIdx] || 760);
            var scL = cleanZero(Math.trunc(((outL * outTrim)) / 1024));
            var scR = cleanZero(Math.trunc(((outR * outTrim)) / 1024));
            var ceilL = ((Math.abs(scL) > 960) ? truncDivV3((scL * 1140), (300 + Math.abs(scL))) : scL);
            var ceilR = ((Math.abs(scR) > 960) ? truncDivV3((scR * 1140), (300 + Math.abs(scR))) : scR);
            return [cleanZero(clampIntV3(ceilL, (-1150), 1150)), cleanZero(clampIntV3(ceilR, (-1150), 1150))];
          }
          function getPresetById(id) {
            /* @dqf:L928 [= MESH] */
            for (var i = 0; i < DISTORTION_PRESETS_6.length; i++) {
              if ((DISTORTION_PRESETS_6[i].id === id)) {
                return DISTORTION_PRESETS_6[i];
              }
            }
            return DISTORTION_PRESETS_6[0];
          }
          function verifyCompiledBrick() {
            var dChamber_poleChamber = chamber_poleChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158]);
            var bChamber_poleChamber = chamber_poleChamber.stepBusRev(dChamber_poleChamber);
            if (!DQF.deepEq(bChamber_poleChamber, [54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_poleChamber = false;
            try { chamber_poleChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_poleChamber = ef instanceof RangeError; }
            if (!threwFuse_poleChamber || chamber_poleChamber.inspectBus().tripped !== 1) return false;
            var dChamber_svfChamber = chamber_svfChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_svfChamber = chamber_svfChamber.stepBusRev(dChamber_svfChamber);
            if (!DQF.deepEq(bChamber_svfChamber, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_svfChamber = false;
            try { chamber_svfChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_svfChamber = ef instanceof RangeError; }
            if (!threwFuse_svfChamber || chamber_svfChamber.inspectBus().tripped !== 1) return false;
            var count = 0;
            for (var t = 0; t <= 7; t++) {
              for (var d = 0; d < 8; d++) {
                for (var m = 0; m < 4; m++) {
                  for (var c = 0; c < 4; c++) {
                    for (var s = 0; s < 4; s++) {
                      var code = encodeDist13({ "topology": t, "driveIdx": d, "midFocus": m, "cabBody": c, "sustainComp": s });
                      var dec = decodeDist13(code);
                      if (!(((((((dec.code === code) && (dec.topology === t)) && (dec.driveIdx === d)) && (dec.midFocus === m)) && (dec.cabBody === c)) && (dec.sustainComp === s)))) return false;
                      count = (count + 1);
                    }
                  }
                }
              }
            }
            if (!((count === 4096))) return false;
            var patch = packPatchHex(DISTORTION_PRESETS_6[0]);
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw[bi] = (parseInt(patch.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var corrupt = (((("DX1" + byteToHex2Dx(mut[0])) + byteToHex2Dx(mut[1])) + byteToHex2Dx(mut[2])) + byteToHex2Dx(mut[3]));
              var healed = unpackAndHealPatchHex(corrupt);
              if (!(((healed.healedBit === bit) && (healed.hex === patch)))) return false;
            }
            for (var tp = 1; tp <= 7; tp++) {
              var gearChecks = [1, 5, 7];
              for (var gi = 0; gi < gearChecks.length; gi++) {
                var rig = createRigState();
                var cfgT = { "topology": tp, "driveIdx": gearChecks[gi], "midFocus": 2, "cabBody": 3, "sustainComp": 2 };
                var zPair = stepStereoQ10(rig, 0, 0, cfgT);
                if (!(((((zPair[0] === 0) && (zPair[1] === 0)) && (rig.gridBias10 === 0)) && (rig.bPlusQ10 === 1024)))) return false;
                for (var n = 0; n < 256; n++) {
                  var ex = (((n & 15) < 8) ? 720 : (-720));
                  var outP = stepStereoQ10(rig, ex, (-ex), cfgT);
                  if (!(((Math.abs(outP[0]) <= 1800) && (Math.abs(outP[1]) <= 1800)))) return false;
                }
                if ((gearChecks[gi] >= 5)) {
                  if (!(((rig.gridBias10 > 0) && (rig.bPlusQ10 < 1024)))) return false;
                  var saggedRail = rig.bPlusQ10;
                  for (var bl = 0; bl < 3072; bl++) {
                    stepStereoQ10(rig, 0, 0, cfgT);
                  }
                  if (!(((rig.gridBias10 === 0) && (rig.bPlusQ10 > saggedRail)))) return false;
                }
              }
            }
            if (!((shapeS38MirrorFoldQ10(0, 4300) === 0))) return false;
            var fPeak = shapeS38MirrorFoldQ10(275, 4300);
            var fFolded = shapeS38MirrorFoldQ10(410, 4300);
            if (!(((((fPeak > 1100) && (fFolded >= 580)) && (fFolded < 650)) && (fFolded < fPeak)))) return false;
            if (!((shapeS38MirrorFoldQ10((-410), 4300) === (-fFolded)))) return false;
            if (!(((shapeS49RhoShellCrushQ10(0, 2048) === 0) && (shapeS49RhoShellCrushQ10(2, 2048) === 0)))) return false;
            var shEven = shapeS49RhoShellCrushQ10(132, 2048);
            var shEven2 = shapeS49RhoShellCrushQ10(168, 2048);
            var shOdd = shapeS49RhoShellCrushQ10(200, 2048);
            if (!((((shEven === 256) && (shEven2 === 256)) && (shOdd === 362)))) return false;
            if (!((shapeColdClipper39kQ10(0) === 0))) return false;
            if (!((Math.abs((shapeColdClipper39kQ10(16) + shapeColdClipper39kQ10((-16)))) <= 1))) return false;
            if (!((shapeColdClipper39kQ10(1600) > (Math.abs(shapeColdClipper39kQ10((-1600))) + 200)))) return false;
            if (!(((CAB_FIR128_TIGHT_MODERN_Q14.length === 128) && (CAB_FIR128_V30_SM57_Q14.length === 128)))) return false;
            var nyqV30 = 0;
            for (var nk = 0; nk < 128; nk++) {
              nyqV30 = (nyqV30 + (((nk & 1) === 0) ? CAB_FIR128_V30_SM57_Q14[nk] : (-CAB_FIR128_V30_SM57_Q14[nk])));
            }
            if (!((Math.abs(nyqV30) <= 256))) return false;
            var pArrT = new Int32Array(1);
            var pRemT = new Int32Array(1);
            var pBlkT = new Int32Array(4);
            var svfStT = new Int32Array(6);
            var svfBlkT = new Int32Array(8);
            var xHistT = new Int32Array(32);
            var eHistT = new Int32Array(32);
            var hpHistT = new Int32Array(32);
            for (var ti = 0; ti < 32; ti++) {
              var xValT = (((ti * 271) % 1441) - 720);
              xHistT[ti] = xValT;
              eHistT[ti] = stepDxPoleChamberInto(xValT, pArrT, pRemT, 0, pBlkT, 204);
              stepDxSvfChamberInto(xValT, svfStT, svfBlkT, 210, 660);
              hpHistT[ti] = svfStT[5];
            }
            for (var rti = 0; rti < 32; rti++) {
              var idxR = (31 - rti);
              var xRecP = stepDxPoleChamberRevInto(eHistT[idxR], pArrT, pRemT, 0, pBlkT, 204);
              var xRecS = stepDxSvfChamberRevInto(hpHistT[idxR], svfStT, svfBlkT, 210, 660);
              if (!(((xRecP === xHistT[idxR]) && (xRecS === xHistT[idxR])))) return false;
            }
            if (!((((((((pArrT[0] === 0) && (pRemT[0] === 0)) && (svfStT[0] === 0)) && (svfStT[1] === 0)) && (svfStT[2] === 0)) && (svfStT[3] === 0)) && (svfStT[4] === 0)))) return false;
            var badCode = false;
            try {
              encodeDist13(8192);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeDxPrimary((-1 * 0));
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
            chamber_poleChamber: chamber_poleChamber,
            chamber_svfChamber: chamber_svfChamber,
            DIST_WG_DAMP_4: DIST_WG_DAMP_4,
            DISTORTION_PRESETS_6: DISTORTION_PRESETS_6,
            CAB_FIR128_TIGHT_MODERN_Q14: CAB_FIR128_TIGHT_MODERN_Q14,
            CAB_FIR128_V30_SM57_Q14: CAB_FIR128_V30_SM57_Q14,
            CAB_FIR128_GREENBACK_R121_Q14: CAB_FIR128_GREENBACK_R121_Q14,
            CAB_FIR128_CLEAN_ALNICO_Q14: CAB_FIR128_CLEAN_ALNICO_Q14,
            shapeOpAmpMuff3StageQ10: shapeOpAmpMuff3StageQ10,
            shapeSeattleGrungeAsymQ10: shapeSeattleGrungeAsymQ10,
            shapeS38MirrorFoldQ10: shapeS38MirrorFoldQ10,
            shapeS49RhoShellCrushQ10: shapeS49RhoShellCrushQ10,
            stepBigMuffToneStackQ10: stepBigMuffToneStackQ10,
            shapeWarmTriodeV1Q10: shapeWarmTriodeV1Q10,
            shapeColdClipper39kQ10: shapeColdClipper39kQ10,
            stepPushPullPowerAmpQ10: stepPushPullPowerAmpQ10,
            encodeDist13: encodeDist13,
            decodeDist13: decodeDist13,
            deriveQuietVerseCode: deriveQuietVerseCode,
            deriveGaloisRightWallCode: deriveGaloisRightWallCode,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            shapeNonlinearQ10: shapeNonlinearQ10,
            convolveCabFir128Stereo: convolveCabFir128Stereo,
            createRigState: createRigState,
            stepStereoQ10: stepStereoQ10,
            getPresetById: getPresetById
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeDist13,
            decode: decodeDxPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_distortion);
    })();

    return DQF;
  }

  install_music_distortion._dqfInstallId = "install_music_distortion";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_distortion);
  }
  if (root && root.DQF) {
    root.DQF.install_music_distortion = install_music_distortion;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_distortion: install_music_distortion };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
