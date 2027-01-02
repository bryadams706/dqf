/* @dqf-generated-from src/dqf/music_ref_amp.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_ref_amp.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_ref_amp.cart.dqf
 * Bricks (1): dqf.ref_amp
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_ref_amp(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0222966:9197:112:29311";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorShr1 = _v3.floorShr1;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var euclidModV3 = _v3.euclidModV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;
    var copyIntArray = _v3.copyIntArray;
    var assertOrbitalPort = DQF.assertOrbitalPort;

    (function registerCartridgeScope_0() {
      var RA1_PRESETS = [
      {
            "id": "pnw_1990_eb_woody_wall",
            "title": "1990 Eb Woody EL34 + 25W M-Cone 4x12 (Baseline #1)",
            "label": "1990 Eb Woody EL34 + 25W M-Cone 4x12 (Baseline #1)",
            "spec": {
                  "tuningMode": 0,
                  "preampGain": 5,
                  "midContour": 2,
                  "cabMicAxis": 0,
                  "phraseIdx": 1,
                  "tapPoint": 0
            }
      },
      {
            "id": "pnw_1990_drop_db_chug",
            "title": "1990 Drop-Db Tight Chug -> Slam Rig (Baseline #2)",
            "label": "1990 Drop-Db Tight Chug -> Slam Rig (Baseline #2)",
            "spec": {
                  "tuningMode": 1,
                  "preampGain": 5,
                  "midContour": 2,
                  "cabMicAxis": 1,
                  "phraseIdx": 2,
                  "tapPoint": 0
            }
      },
      {
            "id": "pnw_1990_eb_clean_bell",
            "title": "1990 Eb Rolled-Volume Open Let-Ring Clean (Baseline #3)",
            "label": "1990 Eb Rolled-Volume Open Let-Ring Clean (Baseline #3)",
            "spec": {
                  "tuningMode": 0,
                  "preampGain": 1,
                  "midContour": 1,
                  "cabMicAxis": 3,
                  "phraseIdx": 0,
                  "tapPoint": 0
            }
      },
      {
            "id": "pnw_1990_eb_singing_lead",
            "title": "1990 Eb Cold-Clipper Singing Lead + Outer Wood Mic",
            "label": "1990 Eb Cold-Clipper Singing Lead + Outer Wood Mic",
            "spec": {
                  "tuningMode": 0,
                  "preampGain": 6,
                  "midContour": 3,
                  "cabMicAxis": 2,
                  "phraseIdx": 3,
                  "tapPoint": 0
            }
      }
];
      var RA1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 90112, "max": 94207}, "tuningMode": {"kind": "int", "min": 0, "max": 3}, "preampGain": {"kind": "int", "min": 0, "max": 7}, "midContour": {"kind": "int", "min": 0, "max": 3}, "cabMicAxis": {"kind": "int", "min": 0, "max": 3}, "phraseIdx": {"kind": "int", "min": 0, "max": 3}, "tapPoint": {"kind": "int", "min": 0, "max": 1}};
      var RA1_UI_SPEC = {
      "socketKind": "pcm_insert_int24",
      "patchPrefix": "RA1",
      "controls": [
            {
                  "key": "tuningMode",
                  "label": "Guitar Tuning",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Eb Standard (78 Hz)"
                        ],
                        [
                              1,
                              "1: Drop Db (69 Hz)"
                        ],
                        [
                              2,
                              "2: E Standard (82 Hz)"
                        ],
                        [
                              3,
                              "3: Drop D (73 Hz)"
                        ]
                  ]
            },
            {
                  "key": "preampGain",
                  "label": "EL34 Preamp Gain",
                  "kind": "range",
                  "min": 0,
                  "max": 7,
                  "def": 5
            },
            {
                  "key": "midContour",
                  "label": "Passive Mid Contour",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Tight Scoop"
                        ],
                        [
                              1,
                              "1: Studio Flat"
                        ],
                        [
                              2,
                              "2: Woody M-Cone Bark"
                        ],
                        [
                              3,
                              "3: Singing Lead"
                        ]
                  ]
            },
            {
                  "key": "cabMicAxis",
                  "label": "4x12 Cabinet & Mic",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: 25W M-Cone Blend"
                        ],
                        [
                              1,
                              "1: Cap-Edge Dynamic"
                        ],
                        [
                              2,
                              "2: Outer Cone Wood"
                        ],
                        [
                              3,
                              "3: Open Alnico Clean"
                        ]
                  ]
            },
            {
                  "key": "phraseIdx",
                  "label": "Diagnostic Phrase",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Open Let-Ring Chord"
                        ],
                        [
                              1,
                              "1: Sustained Power Wall"
                        ],
                        [
                              2,
                              "2: Palm-Mute Chug -> Slam"
                        ],
                        [
                              3,
                              "3: Singing Bend & Lead"
                        ]
                  ]
            },
            {
                  "key": "tapPoint",
                  "label": "Monitor Tap",
                  "kind": "select",
                  "min": 0,
                  "max": 1,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Tap 3 (Post-4x12 Cab)"
                        ],
                        [
                              1,
                              "1: Tap 2 (Post-EL34 Preamp)"
                        ]
                  ]
            }
      ],
      "title": "RA1 1990 EL34 + 4x12 Reference Amp"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.ref_amp",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core", "dqf.wasm_qsp_int24", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.voice_foundry", "dqf.rosetta_synth", "dqf.synchro_transmission"],
        optional: ["dqf.orbital_stacked_voice", "dqf.svt_bass", "dqf.osc_rotor"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Clean-sheet single-wire 1990 half-step reference guitar chain (GW1 mono steel string -> 2x oversampled cold-clipper EL34 -> energy-normalized passive tone stack -> Wasm i64 128-tap 25W M-cone 4x12 IR) with 3-tap Seam Probe & Locked Acoustic Baseline Vault (RA1 90112..94207).",
          in: "12-bit RA1 rig spec { tuningMode: 0..3, preampGain: 0..7, midContour: 0..3, cabMicAxis: 0..3, phraseIdx: 0..3, tapPoint: 0..1 } or RA1 hex",
          out: "RA1 Chiral16 self-healing patch code + 48 kHz int24 3-tap Seam Probe { tap1StringPcm, tap2TubePcm, tap3CabPcm, tap1Telem, tap2Telem, tap3Telem }",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "L12_EXT_4BAND", "S20", "S23", "S27", "S36", "S38", "S49", "S50", "S51", "S89"],
          patch: {"prefix": "RA1", "base": 90112, "span": 4096, "fields": [["tuningMode", 2], ["preampGain", 3], ["midContour", 2], ["cabMicAxis", 2], ["phraseIdx", 2], ["tapPoint", 1]]},
          guards: ["Zero pre-clipper narrow resonant bandpasses, zero duplicate cabinet FIRs, zero bus compressor, and zero brickwall limiter (ML-29 anti-domino single-wire contract).", "Passive Tap 3 peaks strictly <= 6,500,000 int24 (~7,071 bps L12 clean headroom) with 10,000 bps L01-conserving 4-band [Sub/Body/Bite/Air] telemetry and ESSENCE-01 Fence == 0."]
        },
        uiSpec: RA1_UI_SPEC,
        datum: function () { return {"tuningMode": 0, "preampGain": 5, "midContour": 2, "cabMicAxis": 0, "phraseIdx": 1, "tapPoint": 0}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.ra1_cab_chamber` (alias: `cabChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_CABCHAMBER_R = 54794158;
          var CHAMBER_CABCHAMBER_MAX = 109588316;
          var CHAMBER_CABCHAMBER_FUSE = 4294967295;
          function orbFwd_cabChamber_0_bfly(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wa = bus[inOff + 0];
            var Wb = bus[inOff + 1];
            if (Wa === 4294967295 || Wa > 109588316 || Wb === 4294967295 || Wb > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            if (!((((((Wa + Wb) - R) >= 0) && (((Wa + Wb) - R) <= 109588316)) && ((((Wa + R) - Wb) >= 0) && (((Wa + R) - Wb) <= 109588316))))) {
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
          function orbRev_cabChamber_0_bfly(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wc = bus[outOff + 0];
            var Wd = bus[outOff + 1];
            if (Wc === 4294967295 || Wc > 109588316 || Wd === 4294967295 || Wd > 109588316) {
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
          function latchTailFuseFwd_cabChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 2; k++) bus[2 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_cabChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 2; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_cabChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBusFwd: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.ref_amp.cabChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_cabChamber(ch, 1);
                throw new RangeError("dqf.ref_amp.cabChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_cabChamber_0_bfly(bus, 0, 2)) {
              latchTailFuseFwd_cabChamber(ch, 1);
              throw new RangeError("dqf.ref_amp.cabChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_FWD).");
            }
            return [bus[2], bus[3]];
          }
      
          function stepBusRev_cabChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBusRev: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.ref_amp.cabChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_cabChamber(ch, 0);
                throw new RangeError("dqf.ref_amp.cabChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_cabChamber_0_bfly(bus, 2, 0)) {
              latchHeadFuseRev_cabChamber(ch, 0);
              throw new RangeError("dqf.ref_amp.cabChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_cabChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.ref_amp.cabChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_cabChamber(ch, 1);
                throw new RangeError("dqf.ref_amp.cabChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_cabChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 2; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_cabChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.ref_amp.cabChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_cabChamber(ch, 0);
                throw new RangeError("dqf.ref_amp.cabChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_cabChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 2; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_cabChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.ref_amp.cabChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.ref_amp.cabChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_cabChamber(ch, 1);
                throw new RangeError("dqf.ref_amp.cabChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_cabChamber_0_bfly(bus, 0, 2)) {
                latchTailFuseFwd_cabChamber(ch, 1);
                throw new RangeError("dqf.ref_amp.cabChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_cabChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.ref_amp.cabChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.ref_amp.cabChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 2) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.ref_amp.cabChamber.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_cabChamber(ch, 0);
                throw new RangeError("dqf.ref_amp.cabChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[2 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_cabChamber_0_bfly(bus, 2, 0)) {
                latchHeadFuseRev_cabChamber(ch, 0);
                throw new RangeError("dqf.ref_amp.cabChamber.stepBlockRev: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_cabChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.ra1_cab_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158))] },
            { stage: "bfly", raw: [bus[2], bus[3]], delta: [(bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158))] }
              ]
            };
          }
      
          function createChamber_cabChamber() {
            var bus = new Uint32Array(4);
            for (var bi = 0; bi < 4; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_cabChamber,
              stepBusRev: pubStepBusRev_cabChamber,
              stepSignedFwd: pubStepSignedFwd_cabChamber,
              stepSignedRev: pubStepSignedRev_cabChamber,
              stepBlockFwd: pubStepBlockFwd_cabChamber,
              stepBlockRev: pubStepBlockRev_cabChamber,
              inspectBus: pubInspectBus_cabChamber
            };
          }
          function pubStepBusFwd_cabChamber(uIn) { return stepBusFwd_cabChamber(chamber_cabChamber, uIn); }
          function pubStepBusRev_cabChamber(uOut) { return stepBusRev_cabChamber(chamber_cabChamber, uOut); }
          function pubStepSignedFwd_cabChamber(sIn) { return stepSignedFwd_cabChamber(chamber_cabChamber, sIn); }
          function pubStepSignedRev_cabChamber(sOut) { return stepSignedRev_cabChamber(chamber_cabChamber, sOut); }
          function pubStepBlockFwd_cabChamber(inB, outB, nf) { return stepBlockFwd_cabChamber(chamber_cabChamber, inB, outB, nf); }
          function pubStepBlockRev_cabChamber(outB, inB, nf) { return stepBlockRev_cabChamber(chamber_cabChamber, outB, inB, nf); }
          function pubInspectBus_cabChamber() { return inspectBus_cabChamber(chamber_cabChamber); }
          var chamber_cabChamber = createChamber_cabChamber();
          // --- Enclosed `BASE` Chamber `dqf.base.s27_svf_chamber` (alias: `svfChamberRa`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_SVFCHAMBERRA_R = 54794158;
          var CHAMBER_SVFCHAMBERRA_MAX = 109588316;
          var CHAMBER_SVFCHAMBERRA_FUSE = 4294967295;
          function orbFwd_svfChamberRa_0_s1(bus, inOff, outOff) {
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
          function orbRev_svfChamberRa_0_s1(bus, outOff, inOff) {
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
          function orbFwd_svfChamberRa_1_s2(bus, inOff, outOff) {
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
          function orbRev_svfChamberRa_1_s2(bus, outOff, inOff) {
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
          function orbFwd_svfChamberRa_2_s3(bus, inOff, outOff) {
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
          function orbRev_svfChamberRa_2_s3(bus, outOff, inOff) {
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
          function latchTailFuseFwd_svfChamberRa(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 8; k++) bus[8 + k] = 4294967295; }
            if (fromStage <= 2) { for (var k = 0; k < 8; k++) bus[16 + k] = 4294967295; }
            if (fromStage <= 3) { for (var k = 0; k < 8; k++) bus[24 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_svfChamberRa(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 2) { for (var k = 0; k < 8; k++) bus[16 + k] = 4294967295; }
            if (fromStage >= 1) { for (var k = 0; k < 8; k++) bus[8 + k] = 4294967295; }
            if (fromStage >= 0) { for (var k = 0; k < 8; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_svfChamberRa(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 8) {
              throw new RangeError("dqf.ref_amp.svfChamberRa.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.ref_amp.svfChamberRa.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_svfChamberRa(ch, 1);
                throw new RangeError("dqf.ref_amp.svfChamberRa: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_svfChamberRa_0_s1(bus, 0, 8)) {
              latchTailFuseFwd_svfChamberRa(ch, 1);
              throw new RangeError("dqf.ref_amp.svfChamberRa: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_FWD).");
            }
            if (!orbFwd_svfChamberRa_1_s2(bus, 8, 16)) {
              latchTailFuseFwd_svfChamberRa(ch, 2);
              throw new RangeError("dqf.ref_amp.svfChamberRa: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_FWD).");
            }
            if (!orbFwd_svfChamberRa_2_s3(bus, 16, 24)) {
              latchTailFuseFwd_svfChamberRa(ch, 3);
              throw new RangeError("dqf.ref_amp.svfChamberRa: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_FWD).");
            }
            return [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]];
          }
      
          function stepBusRev_svfChamberRa(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.ref_amp.svfChamberRa.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.ref_amp.svfChamberRa.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_svfChamberRa(ch, 2);
                throw new RangeError("dqf.ref_amp.svfChamberRa: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[24 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_svfChamberRa_2_s3(bus, 24, 16)) {
              latchHeadFuseRev_svfChamberRa(ch, 2);
              throw new RangeError("dqf.ref_amp.svfChamberRa: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_REV).");
            }
            if (!orbRev_svfChamberRa_1_s2(bus, 16, 8)) {
              latchHeadFuseRev_svfChamberRa(ch, 1);
              throw new RangeError("dqf.ref_amp.svfChamberRa: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_REV).");
            }
            if (!orbRev_svfChamberRa_0_s1(bus, 8, 0)) {
              latchHeadFuseRev_svfChamberRa(ch, 0);
              throw new RangeError("dqf.ref_amp.svfChamberRa: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_svfChamberRa(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.ref_amp.svfChamberRa.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.ref_amp.svfChamberRa.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_svfChamberRa(ch, 1);
                throw new RangeError("dqf.ref_amp.svfChamberRa: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_svfChamberRa(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 8; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_svfChamberRa(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 8) {
              throw new RangeError("dqf.ref_amp.svfChamberRa.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.ref_amp.svfChamberRa.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_svfChamberRa(ch, 2);
                throw new RangeError("dqf.ref_amp.svfChamberRa: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_svfChamberRa(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 8; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_svfChamberRa(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.ref_amp.svfChamberRa.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.ref_amp.svfChamberRa.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_svfChamberRa(ch, 1);
                throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_svfChamberRa_0_s1(bus, 0, 8)) {
                latchTailFuseFwd_svfChamberRa(ch, 1);
                throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockFwd: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              if (!orbFwd_svfChamberRa_1_s2(bus, 8, 16)) {
                latchTailFuseFwd_svfChamberRa(ch, 2);
                throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockFwd: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbFwd_svfChamberRa_2_s3(bus, 16, 24)) {
                latchTailFuseFwd_svfChamberRa(ch, 3);
                throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockFwd: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[24 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_svfChamberRa(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.ref_amp.svfChamberRa.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.ref_amp.svfChamberRa.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_svfChamberRa(ch, 2);
                throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[24 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_svfChamberRa_2_s3(bus, 24, 16)) {
                latchHeadFuseRev_svfChamberRa(ch, 2);
                throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockRev: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              if (!orbRev_svfChamberRa_1_s2(bus, 16, 8)) {
                latchHeadFuseRev_svfChamberRa(ch, 1);
                throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockRev: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbRev_svfChamberRa_0_s1(bus, 8, 0)) {
                latchHeadFuseRev_svfChamberRa(ch, 0);
                throw new RangeError("dqf.ref_amp.svfChamberRa.stepBlockRev: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              var bIn = f * 8;
              for (var j = 0; j < 8; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_svfChamberRa(ch) {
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
      
          function createChamber_svfChamberRa() {
            var bus = new Uint32Array(32);
            for (var bi = 0; bi < 32; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_svfChamberRa,
              stepBusRev: pubStepBusRev_svfChamberRa,
              stepSignedFwd: pubStepSignedFwd_svfChamberRa,
              stepSignedRev: pubStepSignedRev_svfChamberRa,
              stepBlockFwd: pubStepBlockFwd_svfChamberRa,
              stepBlockRev: pubStepBlockRev_svfChamberRa,
              inspectBus: pubInspectBus_svfChamberRa
            };
          }
          function pubStepBusFwd_svfChamberRa(uIn) { return stepBusFwd_svfChamberRa(chamber_svfChamberRa, uIn); }
          function pubStepBusRev_svfChamberRa(uOut) { return stepBusRev_svfChamberRa(chamber_svfChamberRa, uOut); }
          function pubStepSignedFwd_svfChamberRa(sIn) { return stepSignedFwd_svfChamberRa(chamber_svfChamberRa, sIn); }
          function pubStepSignedRev_svfChamberRa(sOut) { return stepSignedRev_svfChamberRa(chamber_svfChamberRa, sOut); }
          function pubStepBlockFwd_svfChamberRa(inB, outB, nf) { return stepBlockFwd_svfChamberRa(chamber_svfChamberRa, inB, outB, nf); }
          function pubStepBlockRev_svfChamberRa(outB, inB, nf) { return stepBlockRev_svfChamberRa(chamber_svfChamberRa, outB, inB, nf); }
          function pubInspectBus_svfChamberRa() { return inspectBus_svfChamberRa(chamber_svfChamberRa); }
          var chamber_svfChamberRa = createChamber_svfChamberRa();
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var corePort = ports["dqf.music_core"];
          var wdspPort = ports["dqf.wasm_qsp_int24"];
          var gwPort = ports["dqf.guitar_waveguide"];
          var fsPort = ports["dqf.fourier_synth"];
          var vfPort = ports["dqf.voice_foundry"];
          var rsPort = ports["dqf.rosetta_synth"];
          var _optRef_ovPort = null;
          function _getOpt_ovPort() {
            if (_optRef_ovPort !== null) return _optRef_ovPort;
            _optRef_ovPort = ports.optional("dqf.orbital_stacked_voice");
            return _optRef_ovPort;
          }
          var ovPort = {
            get: _getOpt_ovPort,
            get ops() { var p = _getOpt_ovPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_ovPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_ovPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_ovPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_ovPort(); return p ? p.stepRev : null; }
          };
          var _optRef_svPort = null;
          function _getOpt_svPort() {
            if (_optRef_svPort !== null) return _optRef_svPort;
            _optRef_svPort = ports.optional("dqf.svt_bass");
            return _optRef_svPort;
          }
          var svPort = {
            get: _getOpt_svPort,
            get ops() { var p = _getOpt_svPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_svPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_svPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_svPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_svPort(); return p ? p.stepRev : null; }
          };
          var _optRef_oscPortRa = null;
          function _getOpt_oscPortRa() {
            if (_optRef_oscPortRa !== null) return _optRef_oscPortRa;
            _optRef_oscPortRa = ports.optional("dqf.osc_rotor");
            return _optRef_oscPortRa;
          }
          var oscPortRa = {
            get: _getOpt_oscPortRa,
            get ops() { var p = _getOpt_oscPortRa(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_oscPortRa(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_oscPortRa(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_oscPortRa(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_oscPortRa(); return p ? p.stepRev : null; }
          };
          var txPort = ports["dqf.synchro_transmission"];
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var SAMPLE_RATE = 48000;
          var FULL_SCALE_24 = 8388607;
          var TUNING_STRINGS_TENTHS_4 = [[778, 1038, 1386, 1850, 2331, 3111], [693, 1038, 1386, 1850, 2331, 3111], [824, 1100, 1468, 1960, 2469, 3296], [734, 1100, 1468, 1960, 2469, 3296]];
          var TUNING_LABELS_4 = ["Eb Standard (78 Hz Half-Step)", "Drop Db (69 Hz Heavy Low-6th)", "E Standard (82 Hz Concert)", "Drop D (73 Hz Low-6th)"];
          var SEMITONE_MUL_Q20_13 = [1048576, 1110927, 1176986, 1246974, 1321122, 1399680, 1482910, 1571088, 1664510, 1763487, 1868349, 1979447, 2097152];
          var PREAMP_DRIVE_Q10_8 = [460, 760, 1280, 2150, 3450, 5200, 7400, 10200];
          var PREAMP_TRIM_Q10_8 = [1780, 1480, 1240, 1060, 955, 885, 840, 805];
          var AMP_STAGE_DRIVE_Q10_8 = [520, 840, 1340, 2240, 3680, 5850, 8400, 11400];
          var AMP_STAGE_TRIM_Q10_8 = [1480, 1340, 1200, 1110, 1050, 1005, 965, 935];
          var RA_4STAGE_ALPHA_MICRO_2 = [524836415, 488100380];
          var RA_4STAGE_GAIN_MICRO_2 = [509097330, 540585350];
          var RA_4STAGE_KNEE_POS_MICRO_2 = [598293080, 545813040];
          var RA_4STAGE_KNEE_NEG_MICRO_2 = [545731070, 493261270];
          var RA_TOPO_ALPHA_MICRO_6 = [0, 520, 477588970, 472340970, 302345, 340];
          var RA_TOPO_GAIN_MICRO_6 = [0, 310, 409421285, 404173285, 358760, 370];
          var RA_TOPO_KNEE_MICRO_6 = [0, 563530, 286890, 286890, 461035, 491735];
          var RA_MUFF_TONE_MICRO_4 = [126628620, 247255770, 367882910, 488499810];
          var RA_OCTAVE_MIX_2 = [799000, 778540];
          var RA_WAH_MIX_2 = [373404, 655860];
          var MID_CONTOUR_WEIGHTS_4 = [[1090, 810, 1160], [1024, 1024, 1024], [940, 1145, 1055], [885, 1230, 1020]];
          var REF_TARGET_ISOLATED_GUITAR_BPS4 = [2378, 3046, 3769, 807];
          var REF_TARGET_FULL_QUARTET_BPS4 = [5188, 2532, 1956, 323];
          var HELIX_SIN_QUAD65 = new Int16Array([0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024]);
          var SPLICE_DRY_GTR_HARM32_Q14 = new Int16Array([16384, 12964, 9270, 4822, 4316, 4277, 1810, 2713, 1462, 2183, 852, 1825, 945, 569, 877, 608, 365, 613, 555, 451, 412, 280, 691, 255, 223, 207, 556, 317, 411, 230, 238, 186]);
          var SPLICE_BASE_VOICES_6 = {"electric_guitar_dry": {"specimens": 19, "crestPermil": 6359, "holdBps": 7978, "bands4Bps": [3938, 3935, 1956, 171]}, "electric_guitar_palm_chug": {"specimens": 10, "crestPermil": 4122, "holdBps": 8278, "bands4Bps": [3326, 3259, 3055, 360]}, "acoustic_steel_guitar": {"specimens": 20, "crestPermil": 7484, "holdBps": 7648, "bands4Bps": [5714, 3115, 1087, 84]}, "electric_bass_picked_drop": {"specimens": 11, "crestPermil": 5928, "holdBps": 6887, "bands4Bps": [7345, 1999, 588, 68]}, "drums_shell_kick_snare_tom": {"specimens": 38, "crestPermil": 12630, "holdBps": 846, "bands4Bps": [6993, 2157, 752, 98]}, "drums_b20_cymbals_hats": {"specimens": 31, "crestPermil": 17448, "holdBps": 3785, "bands4Bps": [977, 1305, 4232, 3486]}};
          var CAB128_MCONE_BLEND_Q14 = new Int16Array([1569, 2196, 2064, 1579, 991, 428, -46, -398, -621, -722, -720, -644, -527, -395, -541, -549, -456, -329, -203, -91, 6, 89, 161, 222, 271, 307, 328, 332, 319, 289, 244, 188, 124, 58, -4, -60, -103, -133, -147, -147, -133, -109, -76, -39, -215, -263, -212, -118, -16, 74, 146, 194, 219, 222, 207, 179, 144, 106, 70, 38, 13, 122, 160, 140, 95, 43, -4, -44, -72, -89, -94, -88, -76, -58, -38, -19, -3, 10, 19, 23, 23, 21, 17, 12, 6, 1, -4, -9, -14, -18, -22, -26, -30, -33, -36, -37, -37, -37, -34, -31, -27, -23, -18, -13, -10, -6, -4, -2, -2, -2, -3, -4, -6, -7, -7, -8, -7, -7, -7, -6, -5, -4, -3, -2, -2, -1, -1, 0]);
          var CAB128_CAP_DYNAMIC_Q14 = new Int16Array([1740, 2279, 1999, 1393, 730, 137, -323, -628, -777, -793, -711, -573, -740, -697, -533, -346, -183, -54, 42, 112, 166, 209, 246, 276, 298, 308, 302, 279, 237, 180, 112, 40, -30, -91, -136, -163, -171, -159, -131, -313, -335, -252, -129, -6, 100, 180, 230, 252, 248, 226, 192, 153, 114, 78, 48, 24, 148, 177, 143, 84, 22, -32, -72, -96, -104, -98, -80, -55, -28, -3, 18, 33, 40, 42, 39, 32, 24, 15, 7, 0, -7, -12, -17, -22, -27, -31, -34, -37, -39, -39, -37, -34, -30, -25, -20, -15, -10, -7, -5, -4, -4, -5, -6, -9, -11, -13, -15, -16, -17, -17, -17, -16, -15, -12, -10, -8, -6, -4, -3, -1, -1, 0, 0, 0, 0, 0, 0, 0]);
          var CAB128_OPEN_ALNICO_Q14 = new Int16Array([1483, 2225, 2239, 1874, 1380, 891, 459, 105, -167, -359, -477, -750, -852, -796, -647, -458, -262, -78, 79, 204, 290, 337, 349, 328, 283, 220, 149, 77, 11, -43, -82, 91, 184, 196, 171, 138, 111, 92, 82, 77, 75, 75, 76, 76, 75, 74, 72, 69, 67, 64, 196, 260, 260, 227, 182, 138, 99, 68, 43, 26, 15, 10, 10, 14, 21, 29, 38, 46, 53, 58, 61, 61, 59, 55, 50, 43, 37, 30, 24, 19, 15, 12, 10, 9, 9, 10, 10, 11, 12, 12, 12, 12, 10, 9, 7, 4, 2, 0, -3, -5, -6, -8, -9, -10, -10, -11, -11, -11, -11, -11, -12, -12, -11, -11, -10, -10, -9, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 0]);
          var CAB128_OVERSIZED_400W_Q14 = new Int16Array([1066, 2071, 2400, 2031, 1109, 77, -681, -1043, -1019, -730, -393, -165, -65, -39, -50, -74, -86, -63, -1, 71, 111, 103, 73, 62, 86, 123, 140, 121, 79, 47, 46, 72, 104, 119, 104, 67, 27, 1, -2, 14, 35, 52, 57, 53, 43, 32, 25, 24, 32, 46, 59, 65, 63, 54, 46, 42, 43, 46, 47, 44, 38, 32, 26, 23, 21, 18, 13, 8, 3, -1, -3, -4, -5, -6, -7, -9, -11, -14, -17, -19, -19, -17, -16, -16, -17, -19, -22, -24, -24, -23, -22, -21, -22, -23, -23, -24, -24, -23, -23, -22, -22, -21, -21, -21, -21, -21, -20, -19, -19, -18, -18, -17, -16, -15, -13, -12, -11, -9, -8, -7, -6, -5, -3, -2, -2, -1, 0, 0]);
          var CAB128_OVERSIZED_HEAVY_Q14 = new Int16Array([1058, 2084, 2400, 1946, 926, -142, -842, -1079, -928, -572, -241, -66, -22, -37, -71, -105, -111, -67, 11, 79, 98, 78, 61, 79, 118, 138, 120, 78, 48, 53, 88, 125, 137, 116, 76, 37, 18, 22, 40, 58, 67, 65, 54, 41, 29, 25, 30, 44, 60, 69, 69, 61, 53, 50, 53, 58, 62, 61, 58, 53, 49, 46, 44, 41, 36, 31, 26, 22, 20, 18, 16, 13, 10, 7, 4, 0, -3, -4, -3, -2, -2, -4, -7, -10, -12, -13, -12, -12, -12, -13, -14, -16, -17, -18, -18, -18, -18, -18, -18, -18, -19, -19, -19, -18, -18, -18, -18, -18, -17, -16, -15, -14, -13, -13, -12, -11, -10, -9, -7, -6, -5, -4, -3, -2, -2, -1, 0, 0]);
          var CAB_NORM_DIVS_4 = new Int32Array([0]);
          var MODAL1024_WOUND_V = new Int32Array([0]);
          var MODAL1024_MID_V = new Int32Array([0]);
          var MODAL1024_PLAIN_V = new Int32Array([0]);
          var MODAL1024_ORTHO_H = new Int32Array([0]);
          var RA_RUNTIME_STATE = {"cabTaps4": null, "cachedFactoryBaselines": null};
          var rawRA1Codec = DQF.createXx1Codec({
            prefix: "RA1",
            base: 90112,
            span: 4096,
            xorMask16: 29483,
            fields: [["tuningMode", 2], ["preampGain", 3], ["midContour", 2], ["cabMicAxis", 2], ["phraseIdx", 2], ["tapPoint", 1]],
            defaults: {"tuningMode": 0, "preampGain": 5, "midContour": 2, "cabMicAxis": 0, "phraseIdx": 1, "tapPoint": 0},
            presets: RA1_PRESETS
          });
          function encodeRA1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "RA1.encode");
              if (n < 90112 || n > 94207) {
                throw new RangeError("RA1.encode: code " + n + " outside [90112..94207] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawRA1Codec.encode(RA1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("RA1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.ref_amp", input, "RA1_SPEC", RA1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawRA1Codec.encode(input);
          }
          function unpackAndHealRA1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("RA1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "RA1" || trimmed.length !== 11) {
              throw new RangeError("RA1.unpackAndHealPatchHex: invalid RA1 prefix or frame length (CLASS-35/39).");
            }
            return rawRA1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeRA1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealRA1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "RA1.decode");
            if (c < 90112 || c > 94207) {
              throw new RangeError("RA1.decode: code " + c + " outside [90112..94207] (CLASS-35).");
            }
            return rawRA1Codec.decode(c);
          }
          function packRA1HexStrict(specOrCode) {
            return rawRA1Codec.packPatchHex(encodeRA1Strict(specOrCode));
          }
          function encodeRa12(specOrCode) {
            /* @dqf:L264 [= MESH] */
            return encodeRA1Strict(specOrCode);
          }
          function decodeRa12(codeOrHex) {
            /* @dqf:L270 [= MESH] */
            return decodeRA1Strict(codeOrHex);
          }
          function normalizeRaCfgInternal(specOrCode) {
            /* @dqf:L276 [= MESH] */
            if (((typeof (specOrCode)) === "number")) {
              return decodeRA1Strict(encodeRA1Strict(specOrCode));
            }
            var s = (specOrCode || {});
            return decodeRA1Strict(encodeRA1Strict({ "tuningMode": clampIntV3(((s.tuningMode === undefined) ? 0 : cleanZero(Math.trunc(s.tuningMode))), 0, 3), "preampGain": clampIntV3(((s.preampGain === undefined) ? 5 : cleanZero(Math.trunc(s.preampGain))), 0, 7), "midContour": clampIntV3(((s.midContour === undefined) ? 2 : cleanZero(Math.trunc(s.midContour))), 0, 3), "cabMicAxis": clampIntV3(((s.cabMicAxis === undefined) ? 0 : cleanZero(Math.trunc(s.cabMicAxis))), 0, 3), "phraseIdx": clampIntV3(((s.phraseIdx === undefined) ? 1 : cleanZero(Math.trunc(s.phraseIdx))), 0, 3), "tapPoint": clampIntV3(((s.tapPoint === undefined) ? 0 : cleanZero(Math.trunc(s.tapPoint))), 0, 1) }));
          }
          function normalizeFsCfgInternalRa(rawFs) {
            /* @dqf:L293 [= MESH] */
            var s = (rawFs || {});
            return { "voiceFamily": clampIntV3(((s.voiceFamily === undefined) ? 0 : cleanZero(Math.trunc(s.voiceFamily))), 0, 7), "bwSpread": clampIntV3(((s.bwSpread === undefined) ? 0 : cleanZero(Math.trunc(s.bwSpread))), 0, 3), "stiffnessMode": clampIntV3(((s.stiffnessMode === undefined) ? 0 : cleanZero(Math.trunc(s.stiffnessMode))), 0, 3), "attackEdge": clampIntV3(((s.attackEdge === undefined) ? 2 : cleanZero(Math.trunc(s.attackEdge))), 0, 3), "harmTilt": clampIntV3(((s.harmTilt === undefined) ? 0 : cleanZero(Math.trunc(s.harmTilt))), 0, 3), "nttRoomEnable": clampIntV3(((s.nttRoomEnable === undefined) ? 0 : cleanZero(Math.trunc(s.nttRoomEnable))), 0, 1) };
          }
          function normalizeVfCfgInternalRa(rawVf) {
            /* @dqf:L307 [= MESH] */
            var s = (rawVf || {});
            return { "evenOddMode": clampIntV3(((s.evenOddMode === undefined) ? 1 : cleanZero(Math.trunc(s.evenOddMode))), 0, 3), "combFocus": clampIntV3(((s.combFocus === undefined) ? 1 : cleanZero(Math.trunc(s.combFocus))), 0, 3), "harmonicDecay": clampIntV3(((s.harmonicDecay === undefined) ? 1 : cleanZero(Math.trunc(s.harmonicDecay))), 0, 3), "scoopCenter": clampIntV3(((s.scoopCenter === undefined) ? 1 : cleanZero(Math.trunc(s.scoopCenter))), 0, 3), "scoopDepth": clampIntV3(((s.scoopDepth === undefined) ? 1 : cleanZero(Math.trunc(s.scoopDepth))), 0, 3), "eqTilt": clampIntV3(((s.eqTilt === undefined) ? 1 : cleanZero(Math.trunc(s.eqTilt))), 0, 3) };
          }
          function normalizeRsCfgInternalRa(rawRs) {
            /* @dqf:L321 [= MESH] */
            var s = (rawRs || {});
            return { "seedKind": clampIntV3(((s.seedKind === undefined) ? 0 : cleanZero(Math.trunc(s.seedKind))), 0, 3), "hyperVoicing": clampIntV3(((s.hyperVoicing === undefined) ? 0 : cleanZero(Math.trunc(s.hyperVoicing))), 0, 3), "snapBloom": clampIntV3(((s.snapBloom === undefined) ? 2 : cleanZero(Math.trunc(s.snapBloom))), 0, 3), "l12DriveBand": clampIntV3(((s.l12DriveBand === undefined) ? 2 : cleanZero(Math.trunc(s.l12DriveBand))), 0, 3), "resonatorBody": clampIntV3(((s.resonatorBody === undefined) ? 1 : cleanZero(Math.trunc(s.resonatorBody))), 0, 3), "galoisStereo": clampIntV3(((s.galoisStereo === undefined) ? 1 : cleanZero(Math.trunc(s.galoisStereo))), 0, 3) };
          }
          function sin16384Q14Ra(ph14In) {
            /* @dqf:L335 [= MESH] */
            var p = (ph14In & 16383);
            var quad = (((p) >>> 0) >>> (12));
            var rem = (p & 4095);
            var idx = (((quad === 1) || (quad === 3)) ? (4096 - rem) : rem);
            var i0 = (((idx) >>> 0) >>> (6));
            var frac = (idx & 63);
            var v0 = (HELIX_SIN_QUAD65[i0] * 16);
            var v1 = (HELIX_SIN_QUAD65[((i0 < 64) ? (i0 + 1) : 64)] * 16);
            var mag = (v0 + cleanZero(Math.trunc((((v1 - v0) * frac)) / 64)));
            return ((mag === 0) ? 0 : ((quad >= 2) ? (-mag) : mag));
          }
          function buildSpliceModalTable1024Ra(maxHarm, isOrthoH, brightTiltQ10) {
            /* @dqf:L350 [= MESH] */
            var n = 1024;
            var tbl = new Int32Array(n);
            var sum = 0;
            var peak = 1;
            for (var i = 0; i < n; i++) {
              var basePh14 = (i * 16);
              var acc = 0;
              for (var h = 1; h <= maxHarm; h++) {
                var hAmp14 = SPLICE_DRY_GTR_HARM32_Q14[(h - 1)];
                if (((brightTiltQ10 !== 1024) && (h >= 4))) {
                  hAmp14 = cleanZero(Math.trunc(((hAmp14 * brightTiltQ10)) / 1024));
                }
                var dispPh14 = (((((h * h) * 719) + (h * 2653)) + (isOrthoH ? 4096 : 0)) & 16383);
                var ang14 = (((basePh14 * h) + dispPh14) & 16383);
                acc = (acc + cleanZero(Math.trunc(((sin16384Q14Ra(ang14) * hAmp14)) / 256)));
              }
              tbl[i] = acc;
              sum = (sum + acc);
            }
            var mean = truncDivV3(sum, n);
            for (var j = 0; j < n; j++) {
              var c = (tbl[j] - mean);
              tbl[j] = c;
              var ac = ((c < 0) ? (-c) : c);
              if ((ac > peak)) {
                peak = ac;
              }
            }
            for (var k = 0; k < n; k++) {
              tbl[k] = cleanZero(truncDivV3((tbl[k] * 2097152), peak));
            }
            return tbl;
          }
          function phiCarryDivInto(rawProduct, scalePow2, remArr, remSlot) {
            /* @dqf:L385 [? DAMPER] */
            var acc = (rawProduct + remArr[remSlot]);
            var rem = euclidModV3(acc, scalePow2);
            remArr[remSlot] = cleanZero(rem);
            var out = truncDivV3((acc - rem), scalePow2);
            return cleanZero(out);
          }
          function stepP0QuadratureInto(stateZ4) {
            /* @dqf:L395 [= MESH] */
            var ax = stateZ4[0];
            var bx = stateZ4[1];
            var ay = stateZ4[2];
            var by = stateZ4[3];
            var dxA = (ax - ay);
            var dxB = (bx - by);
            var syA = (ax + ay);
            var syB = (bx + by);
            if ((((dxA & 1) !== 0) || ((syA & 1) !== 0))) {
              throw new RangeError("dqf.ref_amp: P0 quadrature parity violation (expected even a-legs)");
            }
            stateZ4[0] = cleanZero(dxB);
            stateZ4[1] = cleanZero(cleanZero(Math.trunc((dxA) / 2)));
            stateZ4[2] = cleanZero(syB);
            stateZ4[3] = cleanZero(cleanZero(Math.trunc((syA) / 2)));
            return stateZ4;
          }
          function renderP0CarrierInt24(numSamples, amp24In, holdTicksIn) {
            /* @dqf:L416 [= MESH] */
            var n = Math.max(64, cleanZero(Math.trunc((numSamples || 4800))));
            var amp = clampIntV3((amp24In || 1800000), 1000, 6000000);
            var hold = Math.max(1, cleanZero(Math.trunc((holdTicksIn || 1))));
            var out = new Int32Array(n);
            var st4 = [(amp * 2), 0, 0, 0];
            var remProj = new Int32Array(1);
            for (var i = 0; i < n; i++) {
              var ay = st4[2];
              var by = st4[3];
              var projWide = ((ay * 16384) + (by * 23170));
              out[i] = clampIntV3(phiCarryDivInto(projWide, 32768, remProj, 0), (-FULL_SCALE_24), FULL_SCALE_24);
              if ((((i + 1) % hold) === 0)) {
                stepP0QuadratureInto(st4);
              }
            }
            return out;
          }
          function stringFretTenths(tuningIdx, stringZeroToFive, fretNum) {
            /* @dqf:L437 [= MESH] */
            var strs = TUNING_STRINGS_TENTHS_4[clampIntV3(tuningIdx, 0, 3)];
            var openT = strs[clampIntV3(stringZeroToFive, 0, 5)];
            var f = Math.max(0, cleanZero(Math.trunc((fretNum || 0))));
            var octs = cleanZero(Math.trunc((f) / 12));
            var semi = (f % 12);
            var mulQ20 = SEMITONE_MUL_Q20_13[semi];
            var mulOct = (((1) | 0) << (Math.min(4, octs)));
            return cleanZero(Math.trunc(((((openT * mulOct) * mulQ20) + 524288)) / 1048576));
          }
          function exactPowerTriadTenthsRa(rootT) {
            /* @dqf:L450 [= MESH] */
            var r = Math.max(280, cleanZero(Math.trunc((rootT || 778))));
            return [r, cleanZero(Math.trunc((((r * 3) + 1)) / 2)), (r * 2)];
          }
          function exactPowerDyadTenthsRa(rootT) {
            /* @dqf:L457 [= MESH] */
            var r = Math.max(280, cleanZero(Math.trunc((rootT || 778))));
            return [r, cleanZero(Math.trunc((((r * 3) + 1)) / 2))];
          }
          function fretHzRa(tIdx, str6to1, fret) {
            /* @dqf:L464 [= MESH] */
            return stringFretTenths(tIdx, (6 - clampIntV3(str6to1, 1, 6)), fret);
          }
          function clampPhraseRa(rawObj, maxSmp) {
            /* @dqf:L470 [= MESH] */
            if (((!maxSmp) || (rawObj.totalSamples <= maxSmp))) {
              return rawObj;
            }
            var trimmed = [];
            for (var ei = 0; ei < rawObj.events.length; ei++) {
              var e = rawObj.events[ei];
              if ((e.startSample < (maxSmp - 1024))) {
                trimmed.push({ "startSample": e.startSample, "durSamples": Math.min(e.durSamples, (maxSmp - e.startSample)), "freqs": e.freqs, "stringGroup": e.stringGroup, "palmMute": e.palmMute, "legatoSlur": e.legatoSlur, "slideFromTenths": e.slideFromTenths, "velQ10": e.velQ10, "rollSamples": e.rollSamples });
              }
            }
            return { "totalSamples": maxSmp, "events": trimmed, "label": rawObj.label };
          }
          function buildDiagnosticPhraseEvents(phraseIdxIn, tuningIdxIn, optMaxSamples, optVoiceFamily) {
            /* @dqf:L494 [= MESH] */
            var pIdx = clampIntV3(phraseIdxIn, 0, 3);
            var tIdx = clampIntV3(tuningIdxIn, 0, 3);
            var vFam = ((optVoiceFamily === undefined) ? 0 : clampIntV3(optVoiceFamily, 0, 7));
            var maxSmp = ((optMaxSamples > 0) ? Math.max(16000, cleanZero(Math.trunc(optMaxSamples))) : 0);
            var isDrop = ((tIdx === 1) || (tIdx === 3));
            var evs = [];
            if ((vFam === 4)) {
              var bRoot = Math.max(320, cleanZero(Math.trunc((fretHzRa(tIdx, 6, 0)) / 2)));
              var bFifth = cleanZero(Math.trunc((((bRoot * 3) + 1)) / 2));
              var bOct = (bRoot * 2);
              var bFlat3 = cleanZero(Math.trunc((((bRoot * 6) + 2)) / 5));
              var bStep = 11200;
              var bNotes = [{ "p": 0, "dur": 10600, "fr": bRoot, "pm": false, "vel": 950 }, { "p": 1, "dur": 10200, "fr": bRoot, "pm": true, "vel": 860 }, { "p": 2, "dur": 21000, "fr": bOct, "pm": false, "vel": 940 }, { "p": 4, "dur": 10600, "fr": bRoot, "pm": false, "vel": 930 }, { "p": 5, "dur": 10600, "fr": bFlat3, "pm": false, "vel": 910 }, { "p": 6, "dur": 21600, "fr": bFifth, "pm": false, "vel": 960 }, { "p": 8, "dur": 42000, "fr": bRoot, "pm": false, "vel": 980 }];
              for (var bi = 0; bi < bNotes.length; bi++) {
                var bn = bNotes[bi];
                evs.push({ "startSample": (bn.p * bStep), "durSamples": bn.dur, "freqs": [bn.fr], "stringGroup": 0, "palmMute": bn.pm, "velQ10": bn.vel, "rollSamples": 0 });
              }
              return clampPhraseRa({ "totalSamples": ((8 * bStep) + 44000), "events": evs, "label": "Picked SVT Sub-Bass Pocket" }, maxSmp);
            }
            if ((vFam === 5)) {
              var dStep = 16000;
              var dHits = [{ "p": 0, "dur": 15000, "fr": [580], "grp": 0, "vel": 980 }, { "p": 1, "dur": 15000, "fr": [1920, 2880], "grp": 1, "vel": 950 }, { "p": 2, "dur": 15000, "fr": [580], "grp": 0, "vel": 960 }, { "p": 3, "dur": 15000, "fr": [1920, 2880], "grp": 1, "vel": 970 }, { "p": 4, "dur": 14000, "fr": [1380], "grp": 2, "vel": 930 }, { "p": 5, "dur": 22000, "fr": [920], "grp": 3, "vel": 960 }];
              for (var di = 0; di < dHits.length; di++) {
                var dh = dHits[di];
                evs.push({ "startSample": (dh.p * dStep), "durSamples": dh.dur, "freqs": dh.fr, "stringGroup": dh.grp, "palmMute": false, "velQ10": dh.vel, "rollSamples": 0 });
              }
              return clampPhraseRa({ "totalSamples": ((5 * dStep) + 26000), "events": evs, "label": "4-Piece Bessel Drum Shell Kit" }, maxSmp);
            }
            if ((vFam === 6)) {
              var cStep = 12000;
              var cHits = [{ "p": 0, "dur": 6400, "fr": [4860], "grp": 0, "pm": true, "vel": 860 }, { "p": 1, "dur": 6400, "fr": [4860], "grp": 0, "pm": true, "vel": 800 }, { "p": 2, "dur": 22000, "fr": [4320, 5280], "grp": 1, "pm": false, "vel": 920 }, { "p": 4, "dur": 6400, "fr": [4860], "grp": 0, "pm": true, "vel": 870 }, { "p": 5, "dur": 68000, "fr": [3840, 4680], "grp": 2, "pm": false, "vel": 980 }];
              for (var ci2 = 0; ci2 < cHits.length; ci2++) {
                var ch = cHits[ci2];
                evs.push({ "startSample": (ch.p * cStep), "durSamples": ch.dur, "freqs": ch.fr, "stringGroup": ch.grp, "palmMute": ch.pm, "velQ10": ch.vel, "rollSamples": 0 });
              }
              return clampPhraseRa({ "totalSamples": ((5 * cStep) + 72000), "events": evs, "label": "B20 Bronze Hi-Hat & Crash Plate" }, maxSmp);
            }
            if ((vFam === 7)) {
              var vRoot = fretHzRa(tIdx, 4, 2);
              var vChords = [{ "t": 0, "d": 36000, "fr": [vRoot, cleanZero(Math.trunc(((vRoot * 6)) / 5)), cleanZero(Math.trunc(((vRoot * 3)) / 2))] }, { "t": 35200, "d": 36000, "fr": [cleanZero(Math.trunc(((vRoot * 4)) / 5)), vRoot, cleanZero(Math.trunc(((vRoot * 6)) / 5))] }, { "t": 70400, "d": 36000, "fr": [cleanZero(Math.trunc(((vRoot * 9)) / 10)), cleanZero(Math.trunc(((vRoot * 9)) / 8)), cleanZero(Math.trunc(((vRoot * 27)) / 20))] }, { "t": 105600, "d": 46000, "fr": [vRoot, cleanZero(Math.trunc(((vRoot * 3)) / 2)), (vRoot * 2)] }];
              for (var vi = 0; vi < vChords.length; vi++) {
                evs.push({ "startSample": vChords[vi].t, "durSamples": vChords[vi].d, "freqs": vChords[vi].fr, "stringGroup": 0, "palmMute": false, "legatoSlur": (vi > 0), "velQ10": 910, "rollSamples": 96 });
              }
              return clampPhraseRa({ "totalSamples": 154000, "events": evs, "label": "3-Voice Choir & Drawbar Swell" }, maxSmp);
            }
            if ((pIdx === 0)) {
              var stepSmp = 13200;
              var arpNotes = [{ "s": 6, "fr": 0, "grp": 0, "dur": 92000, "vel": 860 }, { "s": 5, "fr": 2, "grp": 1, "dur": 82000, "vel": 820 }, { "s": 4, "fr": 4, "grp": 2, "dur": 72000, "vel": 800 }, { "s": 3, "fr": 0, "grp": 3, "dur": 64000, "vel": 830 }, { "s": 2, "fr": 0, "grp": 4, "dur": 56000, "vel": 850 }, { "s": 3, "fr": 4, "grp": 3, "dur": 48000, "vel": 790 }, { "s": 4, "fr": 2, "grp": 2, "dur": 54000, "vel": 810 }, { "s": 6, "fr": (isDrop ? 3 : 3), "grp": 0, "dur": 68000, "vel": 880 }, { "s": 5, "fr": 3, "grp": 1, "dur": 62000, "vel": 830 }, { "s": 2, "fr": 3, "grp": 4, "dur": 58000, "vel": 840 }, { "s": 1, "fr": 0, "grp": 5, "dur": 52000, "vel": 820 }];
              for (var i = 0; i < arpNotes.length; i++) {
                var an = arpNotes[i];
                evs.push({ "startSample": (i * stepSmp), "durSamples": an.dur, "freqs": [fretHzRa(tIdx, an.s, an.fr)], "stringGroup": an.grp, "palmMute": false, "velQ10": an.vel, "rollSamples": 0 });
              }
              return clampPhraseRa({ "totalSamples": ((11 * stepSmp) + 36000), "events": evs, "label": "Open Let-Ring Add9 Arpeggio" }, maxSmp);
            }
            if ((pIdx === 1)) {
              var r0 = fretHzRa(tIdx, 6, 0);
              var r1 = (isDrop ? fretHzRa(tIdx, 6, 1) : fretHzRa(tIdx, 5, 3));
              var r2 = (isDrop ? fretHzRa(tIdx, 6, 5) : fretHzRa(tIdx, 6, 3));
              var chords = [{ "t": 0, "d": 44000, "freqs": exactPowerTriadTenthsRa(r0), "vel": 940 }, { "t": 43200, "d": 44000, "freqs": exactPowerTriadTenthsRa(r1), "vel": 920 }, { "t": 86400, "d": 44000, "freqs": exactPowerTriadTenthsRa(r2), "vel": 930 }, { "t": 129600, "d": 52000, "freqs": exactPowerTriadTenthsRa(r0), "vel": 960 }];
              for (var c = 0; c < chords.length; c++) {
                evs.push({ "startSample": chords[c].t, "durSamples": chords[c].d, "freqs": chords[c].freqs, "stringGroup": 0, "palmMute": false, "velQ10": chords[c].vel, "rollSamples": 48 });
              }
              return clampPhraseRa({ "totalSamples": 184000, "events": evs, "label": "Sustained 3-String Power Wall" }, maxSmp);
            }
            if ((pIdx === 2)) {
              var eighth = 11200;
              var rootChord = exactPowerDyadTenthsRa(fretHzRa(tIdx, 6, 0));
              var flat2Chord = exactPowerDyadTenthsRa(fretHzRa(tIdx, 6, 1));
              var fourthChord = exactPowerTriadTenthsRa(fretHzRa(tIdx, 6, 3));
              var finalSlam = exactPowerTriadTenthsRa(fretHzRa(tIdx, 6, 0));
              var pattern = [{ "p": 0, "dur": 9600, "pm": true, "fr": rootChord, "vel": 900 }, { "p": 1, "dur": 9600, "pm": true, "fr": rootChord, "vel": 860 }, { "p": 2, "dur": 21600, "pm": false, "fr": flat2Chord, "vel": 960 }, { "p": 4, "dur": 9600, "pm": true, "fr": rootChord, "vel": 910 }, { "p": 5, "dur": 9600, "pm": true, "fr": rootChord, "vel": 860 }, { "p": 6, "dur": 9600, "pm": true, "fr": rootChord, "vel": 920 }, { "p": 7, "dur": 24000, "pm": false, "fr": fourthChord, "vel": 980 }, { "p": 9, "dur": 9600, "pm": true, "fr": rootChord, "vel": 900 }, { "p": 10, "dur": 9600, "pm": true, "fr": rootChord, "vel": 870 }, { "p": 11, "dur": 44000, "pm": false, "fr": finalSlam, "vel": 990 }];
              for (var k = 0; k < pattern.length; k++) {
                var pt = pattern[k];
                evs.push({ "startSample": (pt.p * eighth), "durSamples": pt.dur, "freqs": pt.fr, "stringGroup": 0, "palmMute": pt.pm, "velQ10": pt.vel, "rollSamples": (pt.pm ? 24 : 48) });
              }
              return clampPhraseRa({ "totalSamples": ((11 * eighth) + 46000), "events": evs, "label": "Palm-Mute Chug -> Open Power Slam" }, maxSmp);
            }
            var leadNotes = [{ "t": 0, "d": 26000, "fr": fretHzRa(tIdx, 3, 7), "slide": fretHzRa(tIdx, 3, 5), "leg": false, "vel": 930 }, { "t": 24800, "d": 22000, "fr": fretHzRa(tIdx, 3, 9), "slide": 0, "leg": true, "vel": 880 }, { "t": 45600, "d": 28000, "fr": fretHzRa(tIdx, 2, 8), "slide": fretHzRa(tIdx, 2, 7), "leg": false, "vel": 950 }, { "t": 72000, "d": 22000, "fr": fretHzRa(tIdx, 2, 10), "slide": 0, "leg": false, "vel": 940 }, { "t": 92800, "d": 24000, "fr": fretHzRa(tIdx, 2, 8), "slide": 0, "leg": true, "vel": 870 }, { "t": 115200, "d": 50000, "fr": fretHzRa(tIdx, 3, 9), "slide": fretHzRa(tIdx, 3, 7), "leg": false, "vel": 970 }];
            for (var ln = 0; ln < leadNotes.length; ln++) {
              var nd = leadNotes[ln];
              evs.push({ "startSample": nd.t, "durSamples": nd.d, "freqs": [nd.fr], "stringGroup": 1, "palmMute": false, "legatoSlur": nd.leg, "slideFromTenths": nd.slide, "velQ10": nd.vel, "rollSamples": 0 });
            }
            return clampPhraseRa({ "totalSamples": 168000, "events": evs, "label": "Single-Note Singing Lead & Slide" }, maxSmp);
          }
          function renderPhysicalGuitarEventInt24(freqsArr, nSamplesIn, opts) {
            /* @dqf:L718 [? DAMPER] */
            var nSamples = Math.max(128, cleanZero(Math.trunc((nSamplesIn || 4800))));
            var outBuf = new Int32Array(nSamples);
            var nV = (freqsArr ? freqsArr.length : 0);
            if ((nV === 0)) {
              return outBuf;
            }
            var cfg = (opts || {});
            var gw = ((cfg.gwSpec && ((typeof (cfg.gwSpec)) === "object")) ? cfg.gwSpec : null);
            var isPalm = Boolean(cfg.palmMute);
            var isLegato = Boolean(((!isPalm) && cfg.legatoSlur));
            var isClean = Boolean(cfg.isClean);
            var velQ10 = clampIntV3(((cfg.velQ10 !== undefined) ? cleanZero(Math.trunc(cfg.velQ10)) : 920), 380, 1024);
            var rollStep = Math.max(0, cleanZero(Math.trunc((cfg.rollSamples || 0))));
            var slideFromT = ((cfg.slideFromTenths > 0) ? cleanZero(Math.trunc(cfg.slideFromTenths)) : 0);
            var slideSamples = ((slideFromT > 0) ? Math.min(cleanZero(Math.trunc((nSamples) / 3)), 2400) : 0);
            var gwGauge = (gw ? clampIntV3(gw.stringGauge, 0, 3) : (-1));
            var gwPick = (gw ? clampIntV3(gw.pickMaterial, 0, 3) : (-1));
            var gwWood = (gw ? clampIntV3(gw.bridgeWoodDamp, 0, 3) : (-1));
            var gwCoil = (gw ? clampIntV3(gw.pickupCoilVoicing, 0, 3) : (-1));
            var gwDbl = (gw ? clampIntV3(gw.doubleTrackMode, 0, 3) : 0);
            var gwSymp = (gw ? clampIntV3(gw.sympatheticCoupling, 0, 3) : (-1));
            var fastMono = Boolean(cfg.fastMonoPlane);
            var isWoundBass = Boolean(cfg.woundBassMode);
            var isLabPick = Boolean(cfg.musicLabPick);
            var polyDiv = (cfg.isArp6 ? 2 : 1);
            var voiceAmp24 = truncDivV3((isClean ? 2050000 : ((nV >= 3) ? 1620000 : ((nV === 2) ? 1920000 : 2480000))), polyDiv);
            var ampVel24 = cleanZero(Math.trunc(((voiceAmp24 * (384 + cleanZero(Math.trunc(((velQ10 * 640)) / 1024))))) / 1024));
            var ringV = [];
            var ringH = [];
            var maskArr = new Int32Array(nV);
            var ptrV = new Int32Array(nV);
            var ptrH = new Int32Array(nV);
            var perQ10Arr = new Int32Array(nV);
            var startPerQ10Arr = ((slideSamples > 0) ? new Int32Array(nV) : null);
            var prevBrV = new Int32Array(nV);
            var prevApV = new Int32Array(nV);
            var prevBrH = new Int32Array(nV);
            var prevApH = new Int32Array(nV);
            var dispPrevInV = new Int32Array(nV);
            var dispPrevOutV = new Int32Array(nV);
            var beta10Arr = new Int32Array(nV);
            var gain14VArr = new Int32Array(nV);
            var gain14HArr = new Int32Array(nV);
            var onsetArr = new Int32Array(nV);
            var chirp14Arr = new Int32Array(nV);
            var scrapeEnv14Arr = new Int32Array(nV);
            var scrapeLpArr = new Int32Array(nV);
            var magSqLpArr = new Int32Array(nV);
            var remStr = new Int32Array((nV * 6));
            var prngOps = prngPort.ops;
            var takeSaltWg = (isLabPick ? clampIntV3(cleanZero(Math.trunc((cfg.takeSalt || 0))), 0, 3) : 0);
            for (var v = 0; v < nV; v++) {
              var rawFT = Math.max(300, cleanZero(Math.trunc((freqsArr[v] || 1556))));
              var fT = rawFT;
              onsetArr[v] = (v * rollStep);
              var perQ10 = clampIntV3(truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(fT)), fT), 12288, (2000 * 1024));
              perQ10Arr[v] = perQ10;
              if (startPerQ10Arr) {
                var sT = ((v === 0) ? slideFromT : Math.max(250, truncDivV3((fT * slideFromT), Math.max(1, freqsArr[0]))));
                startPerQ10Arr[v] = clampIntV3(truncDivV3((((SAMPLE_RATE * 10) * 1024) + floorShr1(sT)), sT), 12288, (2000 * 1024));
              }
              var dLen = clampIntV3(floorDivPow2V3((perQ10 + 512), 1024), 12, 1980);
              var maxStartD = (startPerQ10Arr ? floorDivPow2V3((startPerQ10Arr[v] + 512), 1024) : dLen);
              var ringPow2 = 64;
              var _wbCap_1 = 16, _wbCnt_1 = 0;
              while (((ringPow2 < (Math.max(dLen, maxStartD) + 24)) && (ringPow2 < 2048))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.ref_amp: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                ringPow2 = (ringPow2 * 2);
              }
              var rMask = (ringPow2 - 1);
              maskArr[v] = rMask;
              var baseTau = (isWoundBass ? (isPalm ? 16000 : 148000) : (isPalm ? 8200 : (isClean ? 156000 : 108000)));
              var tauSamples = ((gwGauge >= 0) ? cleanZero(Math.trunc(((baseTau * [84, 96, 108, 124][gwGauge])) / 100)) : baseTau);
              gain14VArr[v] = (16384 - Math.max(1, truncDivV3((dLen * 16384), tauSamples)));
              gain14HArr[v] = (16384 - Math.max(1, truncDivV3((dLen * 16384), cleanZero(Math.trunc(((tauSamples * 145)) / 100)))));
              var saddleRate = (isWoundBass ? (isPalm ? 124 : (isLegato ? 56 : 36)) : (isPalm ? 156 : (isLegato ? 44 : (isClean ? (isLabPick ? 12 : 16) : 22))));
              var baseBeta = (isPalm ? clampIntV3(cleanZero(Math.trunc(((dLen * saddleRate)) / 384)), 72, 196) : clampIntV3(cleanZero(Math.trunc(((dLen * saddleRate)) / 512)), 6, (isWoundBass ? 76 : 42)));
              if ((gwWood >= 0)) {
                baseBeta = clampIntV3((baseBeta + [(-6), 0, 10, 24][gwWood]), 4, 220);
              }
              beta10Arr[v] = baseBeta;
              chirp14Arr[v] = (isLegato ? 0 : (isWoundBass ? 7200 : (isClean ? (isLabPick ? 8600 : 0) : 16384)));
              scrapeEnv14Arr[v] = (isLegato ? 2600 : (isWoundBass ? 11600 : 16384));
              var initPeriod = Math.max(dLen, maxStartD);
              var rv = new Int32Array(ringPow2);
              var rh = new Int32Array(ringPow2);
              var modalTblV = ((fT <= 1750) ? MODAL1024_WOUND_V : ((fT <= 3400) ? MODAL1024_MID_V : MODAL1024_PLAIN_V));
              var phOff1024 = (((((fT * 7) + (v * 173)) + (gwDbl * 43)) + (takeSaltWg * 389)) & 1023);
              var pickRatio10 = (isWoundBass ? (isLegato ? 248 : 168) : (isPalm ? 132 : (isClean ? (isLabPick ? 158 : 212) : 146)));
              if ((gwPick >= 0)) {
                pickRatio10 = clampIntV3((pickRatio10 + [(-36), (-12), 0, 28][gwPick]), 64, 340);
              }
              if ((takeSaltWg > 0)) {
                pickRatio10 = clampIntV3((pickRatio10 - (takeSaltWg * 26)), 64, 340);
              }
              var snapLen = clampIntV3(cleanZero(Math.trunc(((initPeriod * pickRatio10)) / 1024)), 4, Math.max(5, cleanZero(Math.trunc((initPeriod) / 2))));
              var pullLen = Math.max(4, (initPeriod - snapLen));
              var vSnap24 = ampVel24;
              var vPull24 = truncDivV3((vSnap24 * snapLen), pullLen);
              var rngSeed = (((2166136261 ^ Math.imul(((fT + (v * 977)) + (takeSaltWg * 7919)), 16777619))) >>> 0);
              var wLp = 0;
              var wrapTexAmp = ((fT < 2600) ? truncDivV3(ampVel24, (isPalm ? 13 : 16)) : cleanZero(Math.trunc((ampVel24) / 28)));
              var modalScale10 = cleanZero(Math.trunc(((ampVel24 * 1024)) / 2097152));
              for (var s = 0; s < initPeriod; s++) {
                var qPos20 = truncDivV3((s * 1048576), initPeriod);
                var idx0 = (((((qPos20) >>> 0) >>> (10)) + phOff1024) & 1023);
                var frac10 = (qPos20 & 1023);
                var m0 = modalTblV[idx0];
                var m1 = modalTblV[((idx0 + 1) & 1023)];
                var modV24 = cleanZero(Math.trunc((((m0 + cleanZero(Math.trunc((((m1 - m0) * frac10)) / 1024))) * modalScale10)) / 1024));
                var h0 = MODAL1024_ORTHO_H[idx0];
                var h1 = MODAL1024_ORTHO_H[((idx0 + 1) & 1023)];
                var modH24 = cleanZero(Math.trunc((((h0 + cleanZero(Math.trunc((((h1 - h0) * frac10)) / 1024))) * modalScale10)) / 1024));
                var rawStepVel24 = ((s < pullLen) ? (-vPull24) : vSnap24);
                var stepVel24 = rawStepVel24;
                rngSeed = prngPort.stepFwd(rngSeed);
                var nRaw = ((prngOps.mixU32(rngSeed) & 2047) - 1024);
                wLp = (wLp + cleanZero(Math.trunc((((nRaw - wLp) * 340)) / 1024)));
                var nearEdge = ((s >= pullLen) ? 1024 : 150);
                var tex24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((wLp * wrapTexAmp)) / 1024)) * nearEdge)) / 1024));
                var sympH = ((gwSymp >= 0) ? (200 + (gwSymp * 60)) : 260);
                rv[s] = (cleanZero(Math.trunc((((modV24 * (isPalm ? 580 : 756)) + (stepVel24 * (isPalm ? 444 : 268)))) / 1024)) + tex24);
                rh[s] = cleanZero(Math.trunc((((modH24 * sympH) + (stepVel24 * 90))) / 1024));
              }
              var bevelPasses = (isPalm ? 3 : (isLegato ? 2 : 1));
              var bevelHalf = (isWoundBass ? (isPalm ? 4 : (isLegato ? 4 : 2)) : (isPalm ? 5 : (isLegato ? 4 : ((gwPick >= 0) ? [3, 2, 1, 1][gwPick] : (isClean ? (isLabPick ? 1 : 2) : 1)))));
              var tmpS = new Int32Array(initPeriod);
              for (var bp = 0; bp < bevelPasses; bp++) {
                var winW = ((2 * bevelHalf) + 1);
                for (var j = 0; j < initPeriod; j++) {
                  var accB = 0;
                  for (var d = (-bevelHalf); d <= bevelHalf; d++) {
                    accB = (accB + rv[(((j + d) + initPeriod) % initPeriod)]);
                  }
                  tmpS[j] = truncDivV3(accB, winW);
                }
                for (var j2 = 0; j2 < initPeriod; j2++) {
                  rv[j2] = tmpS[j2];
                }
              }
              for (var jh = 0; jh < initPeriod; jh++) {
                tmpS[jh] = cleanZero(Math.trunc((((rh[(((jh - 1) + initPeriod) % initPeriod)] + (2 * rh[jh])) + rh[((jh + 1) % initPeriod)])) / 4));
              }
              for (var jh2 = 0; jh2 < initPeriod; jh2++) {
                rh[jh2] = tmpS[jh2];
              }
              var sumV0 = 0;
              var sumH0 = 0;
              for (var zm = 0; zm < initPeriod; zm++) {
                sumV0 = (sumV0 + rv[zm]);
                sumH0 = (sumH0 + rh[zm]);
              }
              var meanV0 = truncDivV3(sumV0, initPeriod);
              var meanH0 = truncDivV3(sumH0, initPeriod);
              for (var zm2 = 0; zm2 < initPeriod; zm2++) {
                rv[zm2] = (rv[zm2] - meanV0);
                rh[zm2] = (rh[zm2] - meanH0);
              }
              var initW = (initPeriod & rMask);
              var dInt0 = Math.max(4, floorDivPow2V3(((startPerQ10Arr ? startPerQ10Arr[v] : perQ10) - 512), 1024));
              var p0V = rv[(((initW - dInt0) - 1) & rMask)];
              var p0H = rh[(((initW - dInt0) - 1) & rMask)];
              prevBrV[v] = p0V;
              prevApV[v] = p0V;
              dispPrevInV[v] = p0V;
              dispPrevOutV[v] = p0V;
              prevBrH[v] = p0H;
              prevApH[v] = p0H;
              ptrV[v] = initW;
              ptrH[v] = initW;
              ringV.push(rv);
              ringH.push(rh);
            }
            var lcFreq10 = (isWoundBass ? 340 : ((gwCoil >= 0) ? [378, 456, 312, 512][gwCoil] : (isLabPick ? (isPalm ? 420 : (isClean ? 556 : 520)) : (isPalm ? 290 : (isClean ? 456 : 378)))));
            var lcDamp10 = (isWoundBass ? 680 : (isPalm ? 740 : (isClean ? (isLabPick ? 470 : 540) : (isLabPick ? 520 : 590))));
            var lcFloor10 = (isWoundBass ? 960 : (isPalm ? 980 : (isClean ? (isLabPick ? 860 : 920) : 940)));
            var lcFaraday10 = (isWoundBass ? 340 : ((gwCoil >= 0) ? [380, 460, 290, 510][gwCoil] : (isPalm ? (isLabPick ? 360 : 220) : (isClean ? (isLabPick ? 590 : 460) : (isLabPick ? 540 : 380)))));
            var lcBp24 = 0;
            var lcLp24 = 0;
            var cablePole24 = 0;
            var remOut = new Int32Array(5);
            var rngScrape = 2271560481;
            var atkRampSmp = (isLegato ? 96 : 28);
            var relRampSmp = Math.min(224, Math.max(32, cleanZero(Math.trunc((nSamples) / 16))));
            var allowWgVib = Boolean(cfg.allowVibrato);
            for (var i = 0; i < nSamples; i++) {
              var sumFlux24 = 0;
              var slidePermil = 1000;
              if (((slideSamples > 0) && (i < slideSamples))) {
                var remSl = (slideSamples - i);
                var remPct = truncDivV3((remSl * 100), slideSamples);
                slidePermil = (1000 - cleanZero(Math.trunc((((remPct * remPct) * remPct)) / 1000)));
              }
              var vibPpm = 0;
              if (((((((!isLabPick) || allowWgVib) && (nV === 1)) && (!isPalm)) && (nSamples >= 22000)) && (i > 13440))) {
                var vAge = (i - 13440);
                var vScale10 = ((vAge < 9600) ? cleanZero(Math.trunc(((vAge * 1024)) / 9600)) : 1024);
                var vPos = (vAge % 9230);
                var triLfo10 = ((vPos < 2307) ? cleanZero(Math.trunc(((vPos * 1024)) / 2307)) : ((vPos < 6922) ? (1024 - cleanZero(Math.trunc((((vPos - 2307) * 2048)) / 4615))) : ((-1024) + cleanZero(Math.trunc((((vPos - 6922) * 1024)) / 2308)))));
                vibPpm = cleanZero(Math.trunc((((triLfo10 * vScale10) * 240)) / 1048576));
              }
              for (var k = 0; k < nV; k++) {
                var locI = (i - onsetArr[k]);
                if ((locI < 0)) {
                  continue;
                }
                var rvK = ringV[k];
                var rhK = ringH[k];
                var rMaskK = maskArr[k];
                var wV = (ptrV[k] & rMaskK);
                var rBase = (k * 6);
                var curPerQ10 = perQ10Arr[k];
                if ((startPerQ10Arr && (slidePermil < 1000))) {
                  curPerQ10 = (startPerQ10Arr[k] + cleanZero(Math.trunc((((perQ10Arr[k] - startPerQ10Arr[k]) * slidePermil)) / 1000)));
                }
                if (((chirp14Arr[k] > 128) && (slideSamples === 0))) {
                  var chAmt = cleanZero(Math.trunc(((chirp14Arr[k] * velQ10)) / 16384));
                  curPerQ10 = (curPerQ10 - cleanZero(Math.trunc(((curPerQ10 * chAmt)) / 640000)));
                  chirp14Arr[k] = cleanZero(Math.trunc(((chirp14Arr[k] * 14680)) / 16384));
                }
                if ((vibPpm !== 0)) {
                  curPerQ10 = (curPerQ10 - cleanZero(Math.trunc(((curPerQ10 * vibPpm)) / 131072)));
                }
                var useDisp = (perQ10Arr[k] >= (180 * 1024));
                var dispCoeff10 = ((gwGauge >= 0) ? [108, 132, 148, 176][gwGauge] : 148);
                var dispCompQ10 = (useDisp ? truncDivV3((((1024 - dispCoeff10) * 1024) + cleanZero(Math.trunc(((1024 + dispCoeff10)) / 2))), (1024 + dispCoeff10)) : 0);
                var effPerQ10 = clampIntV3((curPerQ10 - dispCompQ10), 8192, (2000 * 1024));
                var dIntV = Math.max(4, floorDivPow2V3((effPerQ10 - 512), 1024));
                var deltaVQ10 = (effPerQ10 - (dIntV * 1024));
                var thCoeffV10 = truncDivV3(((1024 - deltaVQ10) * 1024), (1024 + deltaVQ10));
                var beta10 = beta10Arr[k];
                var centerW10 = (1024 - (beta10 * 2));
                var rVm1 = rvK[(((wV - dIntV) + 1) & rMaskK)];
                var rV0 = rvK[((wV - dIntV) & rMaskK)];
                var rVp1 = rvK[(((wV - dIntV) - 1) & rMaskK)];
                var brV = phiCarryDivInto(((beta10 * (rVm1 + rVp1)) + (centerW10 * rV0)), 1024, remStr, rBase);
                var delV = (prevBrV[k] + phiCarryDivInto((thCoeffV10 * (brV - prevApV[k])), 1024, remStr, (rBase + 1)));
                prevBrV[k] = brV;
                prevApV[k] = delV;
                var dispV = delV;
                if (useDisp) {
                  dispV = (dispPrevInV[k] + phiCarryDivInto((dispCoeff10 * (delV - dispPrevOutV[k])), 1024, remStr, (rBase + 2)));
                  dispPrevInV[k] = delV;
                  dispPrevOutV[k] = dispV;
                }
                var pickEdge24 = 0;
                if ((scrapeEnv14Arr[k] > 128)) {
                  rngScrape = prngPort.stepFwd(rngScrape);
                  var pN = ((prngOps.mixU32(rngScrape) & 2047) - 1024);
                  scrapeLpArr[k] = (scrapeLpArr[k] + cleanZero(Math.trunc((((pN - scrapeLpArr[k]) * (isPalm ? 240 : 420))) / 1024)));
                  var edgeAmp = truncDivV3((ampVel24 * scrapeEnv14Arr[k]), (16384 * (isPalm ? 11 : 13)));
                  pickEdge24 = cleanZero(Math.trunc(((scrapeLpArr[k] * edgeAmp)) / 1024));
                  scrapeEnv14Arr[k] = cleanZero(Math.trunc(((scrapeEnv14Arr[k] * (isPalm ? 14600 : 15120))) / 16384));
                }
                var dampedV = phiCarryDivInto((dispV * gain14VArr[k]), 16384, remStr, (rBase + 3));
                var fretLimit24 = cleanZero(Math.trunc(((ampVel24 * 115)) / 100));
                if (((!isClean) && (dampedV < (-fretLimit24)))) {
                  var over = ((-dampedV) - fretLimit24);
                  dampedV = (-(fretLimit24 + truncDivV3((over * fretLimit24), (fretLimit24 + (over * 2)))));
                }
                var nextV = clampIntV3((dampedV + pickEdge24), (-FULL_SCALE_24), FULL_SCALE_24);
                rvK[wV] = nextV;
                ptrV[k] = ((wV + 1) & rMaskK);
                var delH = 0;
                if ((!fastMono)) {
                  var wH = (ptrH[k] & rMaskK);
                  var perHQ10 = Math.max(8192, (curPerQ10 - Math.max(1, (((curPerQ10 - (curPerQ10 & 2047)) / 2048) || 0))));
                  var dIntH = Math.max(4, floorDivPow2V3((perHQ10 - 512), 1024));
                  var deltaHQ10 = (perHQ10 - (dIntH * 1024));
                  var thCoeffH10 = truncDivV3(((1024 - deltaHQ10) * 1024), (1024 + deltaHQ10));
                  var betaH10 = clampIntV3((beta10 - 6), 14, 228);
                  var rHm1 = rhK[(((wH - dIntH) + 1) & rMaskK)];
                  var rH0 = rhK[((wH - dIntH) & rMaskK)];
                  var rHp1 = rhK[(((wH - dIntH) - 1) & rMaskK)];
                  var brH = phiCarryDivInto(((betaH10 * (rHm1 + rHp1)) + ((1024 - (betaH10 * 2)) * rH0)), 1024, remStr, (rBase + 4));
                  delH = (prevBrH[k] + cleanZero(Math.trunc(((thCoeffH10 * (brH - prevApH[k]))) / 1024)));
                  prevBrH[k] = brH;
                  prevApH[k] = delH;
                  var nextH = clampIntV3(phiCarryDivInto(((delH * gain14HArr[k]) + (dispV * 48)), 16384, remStr, (rBase + 5)), (-FULL_SCALE_24), FULL_SCALE_24);
                  rhK[wH] = nextH;
                  ptrH[k] = ((wH + 1) & rMaskK);
                }
                var coil1 = dispV;
                var coilFlux24 = coil1;
                if ((!isClean)) {
                  var coil2 = rvK[((wV - 3) & rMaskK)];
                  coilFlux24 = cleanZero(Math.trunc(((coil1 + coil2)) / 2));
                }
                var strLinear24 = (fastMono ? coilFlux24 : (coilFlux24 + cleanZero(Math.trunc(((delH * 148)) / 1024))));
                var sqScale = Math.max(524288, (ampVel24 * 6));
                var sqRaw = truncDivV3((strLinear24 * strLinear24), sqScale);
                magSqLpArr[k] = (magSqLpArr[k] + cleanZero(Math.trunc((((sqRaw - magSqLpArr[k]) * 28)) / 1024)));
                var strOut24 = (strLinear24 + (sqRaw - magSqLpArr[k]));
                var atk10 = ((locI < atkRampSmp) ? truncDivV3((locI * 1024), atkRampSmp) : 1024);
                sumFlux24 = (sumFlux24 + cleanZero(Math.trunc(((strOut24 * atk10)) / 1024)));
              }
              var dampTerm = phiCarryDivInto((lcDamp10 * lcBp24), 1024, remOut, 0);
              var lcHp24 = ((sumFlux24 - lcLp24) - dampTerm);
              lcBp24 = (lcBp24 + phiCarryDivInto((lcFreq10 * lcHp24), 1024, remOut, 1));
              lcLp24 = (lcLp24 + phiCarryDivInto((lcFreq10 * lcBp24), 1024, remOut, 2));
              var rawJack24 = phiCarryDivInto(((lcLp24 * lcFloor10) + (lcBp24 * lcFaraday10)), 1024, remOut, 3);
              var cableAlpha10 = (isWoundBass ? 720 : (isLabPick ? (isClean ? 880 : 940) : (isClean ? 760 : 680)));
              cablePole24 = (cablePole24 + phiCarryDivInto(((rawJack24 - cablePole24) * cableAlpha10), 1024, remOut, 4));
              var outSample24 = cablePole24;
              if ((i >= (nSamples - relRampSmp))) {
                outSample24 = truncDivV3((outSample24 * ((nSamples - 1) - i)), relRampSmp);
              }
              outBuf[i] = clampIntV3(outSample24, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            return outBuf;
          }
          function applyZeroCrossingLoopWrapInt24(pcm) {
            /* @dqf:L1064 [= MESH] */
            var n = (pcm ? pcm.length : 0);
            if ((n < 64)) {
              return pcm;
            }
            var headLen = Math.min(24, cleanZero(Math.trunc((n) / 8)));
            for (var h = 0; h < headLen; h++) {
              pcm[h] = cleanZero(truncDivV3((pcm[h] * h), headLen));
            }
            var tailLen = Math.min(480, cleanZero(Math.trunc((n) / 4)));
            for (var t = 0; t < tailLen; t++) {
              var idx = ((n - tailLen) + t);
              pcm[idx] = cleanZero(truncDivV3((pcm[idx] * ((tailLen - 1) - t)), tailLen));
            }
            pcm[0] = 0;
            pcm[(n - 1)] = 0;
            return pcm;
          }
          function stepOv1NotesIntoStereoInt24(freqsArr, nSamples, ovCodeIn, velQ10, rollSmp, takeSalt, isClean, isPalm, outL, outR, optLaneStates, optLaneGroup, optTapLinear) {
            /* @dqf:L1083 [? DAMPER] */
            if ((((((!ovPort) || (!ovPort.stepFwd)) || (!freqsArr)) || (freqsArr.length === 0)) || (nSamples <= 0))) {
              return 0;
            }
            var coreOps = corePort.ops;
            var oscOps = ((oscPortRa && oscPortRa.ops) ? oscPortRa.ops : null);
            var useOvCode = (((((typeof (ovCodeIn)) === "number") && (ovCodeIn >= 118784)) && (ovCodeIn < 122880)) ? cleanZero(Math.trunc(ovCodeIn)) : (isClean ? 119380 : 120505));
            var useTapLin = ((optTapLinear === 0) ? 0 : 1);
            var nV = freqsArr.length;
            var polyDiv = ((nV >= 4) ? 3 : ((nV >= 2) ? 2 : 1));
            var strikeBase = truncDivV3((4200000 * clampIntV3(velQ10, 380, 1024)), (1024 * polyDiv));
            var fadeEnd = Math.min(512, cleanZero(Math.trunc((nSamples) / 4)));
            var useLaneBank = Boolean((optLaneStates && Array.isArray(optLaneStates)));
            var baseGrp = clampIntV3(cleanZero(Math.trunc((optLaneGroup || 0))), 0, 5);
            for (var vi = 0; vi < nV; vi++) {
              var fT = clampIntV3(cleanZero(Math.trunc((freqsArr[vi] || 1100))), 200, 32000);
              var wCar24 = clampIntV3(cleanZero(Math.trunc(((fT * 21961)) / 100)), 16, 26000000);
              if ((oscOps && oscOps.tuneRotor)) {
                var rat = coreOps.hzTenthsToTickRatio(fT, SAMPLE_RATE);
                var tuned = oscOps.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": rat.ratioNum, "ratioDen": rat.ratioDen });
                wCar24 = clampIntV3(tuned.wQ24, 16, 26000000);
              }
              var startIdx = clampIntV3((vi * rollSmp), 0, Math.max(0, (nSamples - 32)));
              var laneSlot = ((baseGrp + vi) % 6);
              var prevLane = (useLaneBank ? optLaneStates[laneSlot] : null);
              var prevXmSeed = ((prevLane && ((Math.abs(prevLane.xm) + Math.abs(prevLane.ym)) < 524288)) ? 2097152 : (prevLane ? clampIntV3(prevLane.xm, (-16777216), 16777216) : 3145728));
              var ovSt = (prevLane ? { "ovCode": useOvCode, "wCar": wCar24, "xc": clampIntV3(prevLane.xc, (-16777216), 16777216), "yc": clampIntV3(prevLane.yc, (-16777216), 16777216), "xb": clampIntV3(prevLane.xb, (-16777216), 16777216), "yb": clampIntV3(prevLane.yb, (-16777216), 16777216), "xm": prevXmSeed, "ym": clampIntV3(prevLane.ym, (-16777216), 16777216), "xe": 8388608, "ye": 0, "gearRem": prevLane.gearRem, "strikerVel": strikeBase, "hitPhase": prevLane.hitPhase, "ageTicks": ((prevLane.ageTicks === undefined) ? 0 : prevLane.ageTicks), "tapLinear": useTapLin, "outL": prevLane.outL, "outR": prevLane.outR, "outMid": prevLane.outMid } : { "ovCode": useOvCode, "wCar": wCar24, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": (((vi * 7) + (takeSalt * 3)) & 15), "strikerVel": strikeBase, "hitPhase": ((vi + takeSalt) & 3), "ageTicks": 0, "tapLinear": useTapLin, "outL": 0, "outR": 0, "outMid": 0 });
              var hitOut = ovPort.stepFwd(ovSt);
              ovSt = ((hitOut && (hitOut.state !== undefined)) ? hitOut.state : hitOut);
              var palmEnv20 = 1048576;
              for (var s = startIdx; s < nSamples; s++) {
                if ((s > startIdx)) {
                  ovSt = ovPort.stepFwd(ovSt);
                }
                var remS = (nSamples - s);
                var tail10 = (((fadeEnd > 0) && (remS < fadeEnd)) ? truncDivV3((remS * 1024), fadeEnd) : 1024);
                var scale10 = (isPalm ? floorDivPow2V3(((((palmEnv20 - (palmEnv20 & 1023)) / 1024) || 0) * tail10), 1024) : tail10);
                outL[s] = clampIntV3((outL[s] + floorDivPow2V3((ovSt.outL * scale10), 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
                outR[s] = clampIntV3((outR[s] + floorDivPow2V3((ovSt.outR * scale10), 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
                if (isPalm) {
                  palmEnv20 = coreOps.stepEnvQ20(palmEnv20, 6400);
                }
              }
              if (useLaneBank) {
                optLaneStates[laneSlot] = ovSt;
              }
            }
            outL[0] = 0;
            outR[0] = 0;
            outL[(nSamples - 1)] = 0;
            outR[(nSamples - 1)] = 0;
            var pk = 0;
            for (var k = 0; k < nSamples; k++) {
              var mL = Math.abs(outL[k]);
              var mR = Math.abs(outR[k]);
              var m = ((mL > mR) ? mL : mR);
              if ((m > pk)) {
                pk = m;
              }
            }
            return cleanZero(pk);
          }
          function synthTap1RawStringInt24(cfg, optMaxSamples, optSynthOpts) {
            /* @dqf:L1193 [? DAMPER] */
            var sOpts = (optSynthOpts || {});
            var engineMode = clampIntV3(((sOpts.engineMode !== undefined) ? cleanZero(Math.trunc(sOpts.engineMode)) : 0), 0, 4);
            var fsOps = fsPort.ops;
            var vfOps = vfPort.ops;
            var rsOps = rsPort.ops;
            var gwOps = gwPort.ops;
            var coreOps = corePort.ops;
            var fsCode12 = fsOps.encodeFs12(normalizeFsCfgInternalRa(sOpts.fsSpec));
            var fsDecoded = fsOps.decodeFs12(fsCode12);
            var vfCode12 = (((typeof (sOpts.vfCode12)) === "number") ? vfOps.encodeVf12(sOpts.vfCode12) : vfOps.encodeVf12(normalizeVfCfgInternalRa(sOpts.vfSpec)));
            var vfDecoded = vfOps.decodeVf12(vfCode12);
            var hasVfActive = (!vfOps.isNeutralVfSpec(vfDecoded));
            var rsCode12 = (((((typeof (sOpts.rsCode12)) === "number") && (sOpts.rsCode12 >= 102400)) && (sOpts.rsCode12 < 106496)) ? cleanZero(Math.trunc(sOpts.rsCode12)) : ((((sOpts.rsSpec && ((typeof (sOpts.rsSpec.code)) === "number")) && (sOpts.rsSpec.code >= 102400)) && (sOpts.rsSpec.code < 106496)) ? cleanZero(Math.trunc(sOpts.rsSpec.code)) : 103840));
            var rsDecoded = rsOps.decodeRs12(rsCode12);
            var ovCode12 = (((((typeof (sOpts.ovCode12)) === "number") && (sOpts.ovCode12 >= 118784)) && (sOpts.ovCode12 < 122880)) ? cleanZero(Math.trunc(sOpts.ovCode12)) : 120505);
            var phraseFam = ((engineMode === 3) ? ((rsDecoded.seedKind === 2) ? 5 : ((rsDecoded.seedKind === 3) ? 6 : fsDecoded.voiceFamily)) : (((engineMode === 0) || (engineMode === 4)) ? 0 : fsDecoded.voiceFamily));
            var phrase = buildDiagnosticPhraseEvents(cfg.phraseIdx, cfg.tuningMode, optMaxSamples, phraseFam);
            var nTot = phrase.totalSamples;
            var isClean = (cfg.preampGain <= 2);
            var hintFreqT = ((((phrase.events.length > 0) && phrase.events[0].freqs) && (phrase.events[0].freqs.length > 0)) ? phrase.events[0].freqs[0] : stringFretTenths(cfg.tuningMode, 0, 0));
            var defaultGwSpec = { "stringGauge": (((cfg.tuningMode === 1) || (cfg.tuningMode === 3)) ? 3 : 2), "pickMaterial": (isClean ? 1 : 2), "bridgeWoodDamp": ((cfg.phraseIdx === 3) ? 2 : 1), "pickupCoilVoicing": (isClean ? 1 : 0), "doubleTrackMode": 0, "sympatheticCoupling": (isClean ? 0 : 1) };
            var hasExplicitGw = (((typeof (sOpts.gwCode12)) === "number") || Boolean((sOpts.gwSpec && ((typeof (sOpts.gwSpec)) === "object"))));
            var gwCode = (((typeof (sOpts.gwCode12)) === "number") ? gwOps.encodeGw12(sOpts.gwCode12) : gwOps.encodeGw12(gwOps.normalizeSpec((hasExplicitGw ? sOpts.gwSpec : defaultGwSpec))));
            var gwDecoded = gwOps.decodeGw12(gwCode);
            var groupBufs = [null, null, null, null, null, null];
            var groupBufsB = (((engineMode === 3) || (engineMode === 4)) ? [null, null, null, null, null, null] : null);
            var ovLanes = ((engineMode === 4) ? [null, null, null, null, null, null] : null);
            var evs = phrase.events;
            for (var i = 0; i < evs.length; i++) {
              var ev = evs[i];
              var grp = clampIntV3((ev.stringGroup || 0), 0, 5);
              if ((!groupBufs[grp])) {
                groupBufs[grp] = new Int32Array(nTot);
              }
              if ((groupBufsB && (!groupBufsB[grp]))) {
                groupBufsB[grp] = new Int32Array(nTot);
              }
              var lane = groupBufs[grp];
              var laneB = (groupBufsB ? groupBufsB[grp] : null);
              var stSmp = clampIntV3(ev.startSample, 0, (nTot - 128));
              var durSmp = Math.min(ev.durSamples, (nTot - stSmp));
              var fadeLen = Math.min(144, (nTot - stSmp));
              for (var fd = 0; fd < fadeLen; fd++) {
                lane[(stSmp + fd)] = truncDivV3((lane[(stSmp + fd)] * (fadeLen - fd)), fadeLen);
                if (laneB) {
                  laneB[(stSmp + fd)] = truncDivV3((laneB[(stSmp + fd)] * (fadeLen - fd)), fadeLen);
                }
              }
              for (var clr = (stSmp + fadeLen); clr < nTot; clr++) {
                if ((((lane[clr] === 0) && ((!laneB) || (laneB[clr] === 0))) && (clr > (stSmp + 2048)))) {
                  break;
                }
                lane[clr] = 0;
                if (laneB) {
                  laneB[clr] = 0;
                }
              }
              var evOpts = { "palmMute": ev.palmMute, "legatoSlur": Boolean(ev.legatoSlur), "slideFromTenths": (ev.slideFromTenths || 0), "isClean": isClean, "isArp6": ((cfg.phraseIdx === 0) && (phraseFam <= 3)), "velQ10": ev.velQ10, "rollSamples": (ev.rollSamples || 0), "fsSpec": ((sOpts.fsSpec || hasVfActive) ? fsDecoded : null), "vfSpec": (hasVfActive ? vfDecoded : null), "rsCode12": rsCode12, "tapLinear": true, "gwSpec": (hasExplicitGw ? gwDecoded : null), "skipVfEq": true };
              var note24 = null;
              var note24B = null;
              if ((engineMode === 4)) {
                note24 = new Int32Array(durSmp);
                note24B = new Int32Array(durSmp);
                stepOv1NotesIntoStereoInt24(ev.freqs, durSmp, ovCode12, ev.velQ10, (ev.rollSamples || 0), (grp & 3), isClean, ev.palmMute, note24, note24B, ovLanes, grp, 1);
              } else if ((engineMode === 3)) {
                var rsEv = rsOps.renderRosettaSeedEventInt24(ev.freqs, durSmp, evOpts);
                note24 = rsEv.railA;
                note24B = rsEv.railB;
              } else if ((engineMode === 1)) {
                note24 = fsOps.renderFourierGuitarEventInt24(ev.freqs, durSmp, evOpts);
              } else if ((engineMode === 2)) {
                var noteFs = fsOps.renderFourierGuitarEventInt24(ev.freqs, durSmp, evOpts);
                var noteWg = renderPhysicalGuitarEventInt24(ev.freqs, durSmp, evOpts);
                note24 = new Int32Array(durSmp);
                for (var hs = 0; hs < durSmp; hs++) {
                  note24[hs] = cleanZero(Math.trunc((((noteFs[hs] * 5858) + (noteWg[hs] * 4142))) / 10000));
                }
              } else {
                note24 = renderPhysicalGuitarEventInt24(ev.freqs, durSmp, evOpts);
              }
              for (var s = 0; s < durSmp; s++) {
                lane[(stSmp + s)] = (lane[(stSmp + s)] + note24[s]);
                if ((laneB && note24B)) {
                  laneB[(stSmp + s)] = (laneB[(stSmp + s)] + note24B[s]);
                }
              }
            }
            var tap1 = new Int32Array(nTot);
            var tap1B = (groupBufsB ? new Int32Array(nTot) : null);
            var dcAcc1 = 0;
            for (var n = 0; n < nTot; n++) {
              var sumV = 0;
              var sumVB = 0;
              for (var g = 0; g < 6; g++) {
                if (groupBufs[g]) {
                  sumV = (sumV + groupBufs[g][n]);
                }
                if ((groupBufsB && groupBufsB[g])) {
                  sumVB = (sumVB + groupBufsB[g][n]);
                }
              }
              var dcR1 = coreOps.stepDcBlockQ18(sumV, dcAcc1);
              dcAcc1 = dcR1[1];
              tap1[n] = clampIntV3(dcR1[0], (-FULL_SCALE_24), FULL_SCALE_24);
              if (tap1B) {
                tap1B[n] = clampIntV3(sumVB, (-FULL_SCALE_24), FULL_SCALE_24);
              }
            }
            applyZeroCrossingLoopWrapInt24(tap1);
            if (tap1B) {
              applyZeroCrossingLoopWrapInt24(tap1B);
            }
            return { "pcm": tap1, "railB": tap1B, "phraseLabel": phrase.label, "hintFreqTenths": hintFreqT, "gwCode12": gwCode, "engineMode": engineMode, "fsCode12": fsCode12, "fsPatchHex": fsOps.packPatchHex(fsCode12), "vfCode12": vfCode12, "vfPatchHex": vfOps.packPatchHex(vfCode12), "vfSpec": vfDecoded, "hasVfActive": hasVfActive, "ovCode12": ovCode12, "ovPatchHex": (((ovPort && ovPort.ops) && ovPort.ops.packPatchHex) ? ovPort.ops.packPatchHex(ovCode12) : "OV100000000"), "rsCode12": rsCode12, "rsPatchHex": rsOps.packPatchHex(rsCode12), "rsSpec": rsDecoded };
          }
          function shapeColdClipperEl34Int24Ra(u24In, isCleanMode) {
            /* @dqf:L1357 [= MESH] */
            var u = cleanZero(Math.trunc((u24In || 0)));
            if ((u === 0)) {
              return 0;
            }
            if (isCleanMode) {
              return ((u >= 0) ? truncDivV3((u * 2484000), (2376000 + u)) : truncDivV3((u * 2412000), (2304000 - u)));
            }
            if ((u >= 0)) {
              return truncDivV3((u * 2736000), (1548000 + u));
            }
            return truncDivV3((u * 2322000), (1332000 - u));
          }
          function processTap2El34PreampInt24(tap1Pcm, cfg) {
            /* @dqf:L1373 [? DAMPER] */
            var n = tap1Pcm.length;
            var tap2 = new Int32Array(n);
            var gIdx = clampIntV3(cfg.preampGain, 0, 7);
            var isClean = (gIdx <= 1);
            var driveQ10 = PREAMP_DRIVE_Q10_8[gIdx];
            var trimQ10 = PREAMP_TRIM_Q10_8[gIdx];
            var contour = MID_CONTOUR_WEIGHTS_4[clampIntV3(cfg.midContour, 0, 3)];
            var wLow = contour[0];
            var wMid = contour[1];
            var wHi = contour[2];
            var hpAlpha10 = ((gIdx >= 4) ? 18 : ((gIdx >= 2) ? 13 : 8));
            var brightShelf10 = ((gIdx >= 3) ? 340 : 180);
            var cplLp = 0;
            var brtLp = 0;
            var prevGrid24 = 0;
            var prevPrevClipped24 = 0;
            var toneLpLow = 0;
            var toneLpMidHi = 0;
            var postTubeDcAcc = 0;
            var remPre = new Int32Array(9);
            var coreOps = corePort.ops;
            for (var i = 0; i < n; i++) {
              var x24 = tap1Pcm[i];
              cplLp = (cplLp + phiCarryDivInto(((x24 - cplLp) * hpAlpha10), 1024, remPre, 0));
              var hp24 = (x24 - cplLp);
              brtLp = (brtLp + phiCarryDivInto(((hp24 - brtLp) * 240), 1024, remPre, 1));
              var bright24 = (hp24 + phiCarryDivInto(((hp24 - brtLp) * brightShelf10), 1024, remPre, 2));
              var curGrid24 = phiCarryDivInto((bright24 * driveQ10), 1024, remPre, 3);
              var midGrid24 = cleanZero(Math.trunc(((prevGrid24 + curGrid24)) / 2));
              prevGrid24 = curGrid24;
              var cHalf24 = shapeColdClipperEl34Int24Ra(midGrid24, isClean);
              var cFull24 = shapeColdClipperEl34Int24Ra(curGrid24, isClean);
              var dec24 = phiCarryDivInto(((prevPrevClipped24 + (2 * cHalf24)) + cFull24), 4, remPre, 4);
              prevPrevClipped24 = cFull24;
              var rawTube24 = phiCarryDivInto((dec24 * trimQ10), 1024, remPre, 5);
              var dcTubeR = coreOps.stepDcBlockQ18(rawTube24, postTubeDcAcc);
              postTubeDcAcc = dcTubeR[1];
              var centered24 = dcTubeR[0];
              toneLpLow = (toneLpLow + phiCarryDivInto(((centered24 - toneLpLow) * 28), 1024, remPre, 6));
              toneLpMidHi = (toneLpMidHi + phiCarryDivInto(((centered24 - toneLpMidHi) * 148), 1024, remPre, 7));
              var bLow = toneLpLow;
              var bMid = (toneLpMidHi - toneLpLow);
              var bHi = (centered24 - toneLpMidHi);
              var shaped24 = phiCarryDivInto((((bLow * wLow) + (bMid * wMid)) + (bHi * wHi)), 1024, remPre, 8);
              tap2[i] = clampIntV3(shaped24, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            applyZeroCrossingLoopWrapInt24(tap2);
            return tap2;
          }
          function processTap3CabinetInt24(tap2Pcm, cfg) {
            /* @dqf:L1432 [? DAMPER] */
            var cabIdx = clampIntV3(cfg.cabMicAxis, 0, 5);
            var taps128 = RA_RUNTIME_STATE.cabTaps4[cabIdx];
            var normDiv = CAB_NORM_DIVS_4[cabIdx];
            var n = tap2Pcm.length;
            var conv = new Int32Array(n);
            wdspPort.ops.convolveFir128I64(tap2Pcm, taps128, conv, normDiv);
            var tap3 = new Int32Array(n);
            var outDcAcc = 0;
            var consoleHpLp = 0;
            var remCab = new Int32Array(1);
            var hpTrackAlpha10 = ((cabIdx === 3) ? 8 : 13);
            var coreOps = corePort.ops;
            for (var i = 0; i < n; i++) {
              var rawCab = conv[i];
              consoleHpLp = (consoleHpLp + phiCarryDivInto(((rawCab - consoleHpLp) * hpTrackAlpha10), 1024, remCab, 0));
              var deskSig = (rawCab - consoleHpLp);
              var dcOutR = coreOps.stepDcBlockQ18(deskSig, outDcAcc);
              outDcAcc = dcOutR[1];
              tap3[i] = clampIntV3(dcOutR[0], (-FULL_SCALE_24), FULL_SCALE_24);
            }
            applyZeroCrossingLoopWrapInt24(tap3);
            return tap3;
          }
          function measureTapTelemetryInt24(pcm) {
            /* @dqf:L1459 [= MESH] */
            var n = (pcm ? pcm.length : 0);
            if ((n === 0)) {
              return { "samples": 0, "peak24": 0, "rms24": 0, "crestPermil": 1000, "dcOffset24": 0, "headroomBps": 0, "bandBps4": [5858, 2426, 1005, 711], "fnv32Hex": "00000000", "chiralTag16": "#0000" };
            }
            var peak = 0;
            var sumSigned = 0;
            var sumSqSh8 = 0;
            var lpSub = 0;
            var lpBody = 0;
            var lpBite = 0;
            var eSub = 1;
            var eBody = 1;
            var eBite = 1;
            var eAir = 1;
            var fnv = 2166136261;
            var crc = 65535;
            for (var i = 0; i < n; i++) {
              var v = pcm[i];
              var av = ((v < 0) ? (-v) : v);
              if ((av > peak)) {
                peak = av;
              }
              sumSigned = (sumSigned + v);
              var vs8 = cleanZero(Math.trunc((v) / 256));
              sumSqSh8 = (sumSqSh8 + (vs8 * vs8));
              lpSub = (lpSub + cleanZero(Math.trunc((((v - lpSub) * 29)) / 1024)));
              lpBody = (lpBody + cleanZero(Math.trunc((((v - lpBody) * 124)) / 1024)));
              lpBite = (lpBite + cleanZero(Math.trunc((((v - lpBite) * 512)) / 1024)));
              var sSub = cleanZero(Math.trunc((lpSub) / 512));
              var sBody = cleanZero(Math.trunc(((lpBody - lpSub)) / 512));
              var sBite = cleanZero(Math.trunc(((lpBite - lpBody)) / 512));
              var sAir = cleanZero(Math.trunc(((v - lpBite)) / 512));
              eSub = (eSub + (sSub * sSub));
              eBody = (eBody + (sBody * sBody));
              eBite = (eBite + (sBite * sBite));
              eAir = (eAir + (sAir * sAir));
              if (((i % 7) === 0)) {
                var b0 = (v & 255);
                var b1 = ((((v) >>> 0) >>> (8)) & 255);
                var b2 = ((((v) >>> 0) >>> (16)) & 255);
                fnv = ((Math.imul((fnv ^ b0), 16777619)) >>> 0);
                fnv = ((Math.imul((fnv ^ b1), 16777619)) >>> 0);
                fnv = ((Math.imul((fnv ^ b2), 16777619)) >>> 0);
                var bytes3 = [b0, b1, b2];
                for (var bi = 0; bi < 3; bi++) {
                  crc = (crc ^ (((bytes3[bi]) | 0) << (8)));
                  for (var bit = 0; bit < 8; bit++) {
                    if (((crc & 32768) !== 0)) {
                      crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                    } else {
                      crc = ((((crc) | 0) << (1)) & 65535);
                    }
                  }
                }
              }
            }
            var rmsSh8 = z2Port.ops.isqrt53(truncDivV3(sumSqSh8, n));
            var rms24 = (rmsSh8 * 256);
            var crestPermil = ((rms24 > 0) ? truncDivV3((peak * 1000), rms24) : 1000);
            var dcOffset24 = cleanZero(truncDivV3(sumSigned, n));
            var headroomBps = truncDivV3((peak * 10000), FULL_SCALE_24);
            var eTot = (((eSub + eBody) + eBite) + eAir);
            var bSub = Math.max(1, truncDivV3((eSub * 10000), eTot));
            var bBody = Math.max(1, truncDivV3((eBody * 10000), eTot));
            var bBite = Math.max(1, truncDivV3((eBite * 10000), eTot));
            var bAir = Math.max(1, truncDivV3((eAir * 10000), eTot));
            bBody = (bBody + (10000 - (((bSub + bBody) + bBite) + bAir)));
            var fnvHex = ((fnv) >>> 0).toString(16).toUpperCase().padStart(8, "0");
            var tag16 = ("#" + ((crc ^ 32897) & 65535).toString(16).toUpperCase().padStart(4, "0"));
            return { "samples": n, "peak24": cleanZero(peak), "rms24": cleanZero(rms24), "crestPermil": cleanZero(crestPermil), "dcOffset24": dcOffset24, "headroomBps": cleanZero(headroomBps), "bandBps4": [cleanZero(bSub), cleanZero(bBody), cleanZero(bBite), cleanZero(bAir)], "fnv32Hex": fnvHex, "chiralTag16": tag16 };
          }
          function stepRaSvfChamberInto(xIn, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L1552 [+ TORQUE] */
            var g = clampIntV3(cleanZero(Math.trunc((fQ10 || 0))), 8, 512);
            var k = clampIntV3(cleanZero(Math.trunc((qQ10 || 0))), 160, 960);
            svfBlk8[0] = clampIntV3(cleanZero(Math.trunc((xIn || 0))), (-FULL_SCALE_24), FULL_SCALE_24);
            svfBlk8[1] = clampIntV3(st6[0], (-36000000), 36000000);
            svfBlk8[2] = clampIntV3(st6[1], (-36000000), 36000000);
            svfBlk8[3] = st6[2];
            svfBlk8[4] = st6[3];
            svfBlk8[5] = st6[4];
            svfBlk8[6] = g;
            svfBlk8[7] = k;
            stepBlockFwd_svfChamberRa(chamber_svfChamberRa, svfBlk8, svfBlk8, 1);
            st6[5] = cleanZero(svfBlk8[0]);
            st6[0] = cleanZero(svfBlk8[1]);
            st6[1] = cleanZero(svfBlk8[2]);
            st6[2] = cleanZero(svfBlk8[3]);
            st6[3] = cleanZero(svfBlk8[4]);
            st6[4] = cleanZero(svfBlk8[5]);
            return st6;
          }
          function stepRaSvfChamberRevInto(hpOut, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L1575 [+ TORQUE] */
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
            stepBlockRev_svfChamberRa(chamber_svfChamberRa, svfBlk8, svfBlk8, 1);
            st6[0] = cleanZero(svfBlk8[1]);
            st6[1] = cleanZero(svfBlk8[2]);
            st6[2] = cleanZero(svfBlk8[3]);
            st6[3] = cleanZero(svfBlk8[4]);
            st6[4] = cleanZero(svfBlk8[5]);
            return cleanZero(svfBlk8[0]);
          }
          function shapeMultiStageTubeSampleInt24Ra(uGrid24, topo, driveQ10, gsArr, ampVoicing, gsRemIn, remBaseIn) {
            /* @dqf:L1597 [= MESH] */
            var u = cleanZero(Math.trunc((uGrid24 || 0)));
            if ((u === 0)) {
              return 0;
            }
            var gsRem = (gsRemIn || [0, 0, 0, 0, 0]);
            var r0 = cleanZero(Math.trunc((remBaseIn || 0)));
            if ((((ampVoicing === 1) || (ampVoicing === 2)) && (topo >= 2))) {
              var vIdx = ((ampVoicing === 2) ? 1 : 0);
              var aWord = RA_4STAGE_ALPHA_MICRO_2[vIdx];
              var gWord = RA_4STAGE_GAIN_MICRO_2[vIdx];
              var kpWord = RA_4STAGE_KNEE_POS_MICRO_2[vIdx];
              var knWord = RA_4STAGE_KNEE_NEG_MICRO_2[vIdx];
              var a1 = (aWord & 1023);
              var a2 = ((((aWord) >>> 0) >>> (10)) & 1023);
              var a3 = ((((aWord) >>> 0) >>> (20)) & 1023);
              var g1 = ((gWord & 1023) * 4);
              var g2Base = (((((gWord) >>> 0) >>> (10)) & 1023) * 4);
              var g3Base = (((((gWord) >>> 0) >>> (20)) & 1023) * 4);
              var k1p = ((kpWord & 1023) * 1000);
              var k2p = (((((kpWord) >>> 0) >>> (10)) & 1023) * 1000);
              var k3p = (((((kpWord) >>> 0) >>> (20)) & 1023) * 1000);
              var k1n = ((knWord & 1023) * 1000);
              var k2n = (((((knWord) >>> 0) >>> (10)) & 1023) * 1000);
              var k3n = (((((knWord) >>> 0) >>> (20)) & 1023) * 1000);
              var u1 = cleanZero(Math.trunc(((u * g1)) / 1024));
              var v1 = ((u1 >= 0) ? truncDivV3((u1 * 2980000), (k1p + u1)) : truncDivV3((u1 * 2680000), (k1n - u1)));
              var lp1 = (gsArr[0] + phiCarryDivInto(((v1 - gsArr[0]) * a1), 1024, gsRem, r0));
              gsArr[0] = lp1;
              var hpPole1 = (gsArr[3] + phiCarryDivInto(((lp1 - gsArr[3]) * 9), 1024, gsRem, (r0 + 3)));
              gsArr[3] = hpPole1;
              var cpl1 = (lp1 - hpPole1);
              var u2v = cleanZero(Math.trunc(((cpl1 * (g2Base + cleanZero(Math.trunc((driveQ10) / 7))))) / 1024));
              var v2 = ((u2v >= 0) ? truncDivV3((u2v * 3040000), (k2p + u2v)) : truncDivV3((u2v * 2320000), (k2n - u2v)));
              if ((topo === 3)) {
                var zpV = truncDivV3((u2v * 2740000), (760000 + Math.abs(u2v)));
                var octV = ((zpV >= 0) ? zpV : (-cleanZero(Math.trunc(((zpV * 3)) / 8))));
                var ow0 = RA_OCTAVE_MIX_2[0];
                var wOct0 = (ow0 & 1023);
                var wMain0 = ((((ow0) >>> 0) >>> (10)) & 1023);
                v2 = phiCarryDivInto(((v2 * wMain0) + (octV * wOct0)), 1024, gsRem, (r0 + 4));
              }
              var lp2 = (gsArr[1] + phiCarryDivInto(((v2 - gsArr[1]) * a2), 1024, gsRem, (r0 + 1)));
              gsArr[1] = lp2;
              var u3v = cleanZero(Math.trunc(((lp2 * (g3Base + cleanZero(Math.trunc((driveQ10) / 10))))) / 1024));
              var v3 = ((u3v >= 0) ? truncDivV3((u3v * 3080000), (k3p + u3v)) : truncDivV3((u3v * 2880000), (k3n - u3v)));
              var lp3 = (gsArr[2] + phiCarryDivInto(((v3 - gsArr[2]) * a3), 1024, gsRem, (r0 + 2)));
              gsArr[2] = lp3;
              var cfGain4 = ((vIdx === 1) ? 1660 : 1580);
              var cfIn = cleanZero(Math.trunc(((lp3 * cfGain4)) / 1024));
              return ((cfIn >= 0) ? truncDivV3((cfIn * 3100000), (650000 + cfIn)) : truncDivV3((cfIn * 2960000), (610000 - cfIn)));
            }
            if ((topo === 4)) {
              var a4 = RA_TOPO_ALPHA_MICRO_6[4];
              var g4 = RA_TOPO_GAIN_MICRO_6[4];
              var k4 = RA_TOPO_KNEE_MICRO_6[4];
              var a41 = (a4 & 1023);
              var a42 = ((((a4) >>> 0) >>> (10)) & 1023);
              var g42 = ((g4 & 1023) * 4);
              var g43 = (((((g4) >>> 0) >>> (10)) & 1023) * 4);
              var k41 = ((k4 & 2047) * 4000);
              var k42 = (((((k4) >>> 0) >>> (11)) & 2047) * 4000);
              var s1 = truncDivV3((u * 2680000), (k41 + Math.abs(u)));
              var gs1 = (gsArr[0] + phiCarryDivInto(((s1 - gsArr[0]) * a41), 1024, gsRem, r0));
              gsArr[0] = gs1;
              var gsScaled = cleanZero(Math.trunc((gs1) / 2048));
              var asym2 = (cleanZero(Math.trunc(((gsScaled * Math.abs(gsScaled))) / 4)) * 380);
              var u2 = (cleanZero(Math.trunc(((gs1 * (g42 + cleanZero(Math.trunc((driveQ10) / 18))))) / 1024)) + asym2);
              var s2 = truncDivV3((u2 * 2760000), (k42 + Math.abs(u2)));
              var gs2 = (gsArr[1] + phiCarryDivInto(((s2 - gsArr[1]) * a42), 1024, gsRem, (r0 + 1)));
              gsArr[1] = gs2;
              var u3 = cleanZero(Math.trunc(((gs2 * g43)) / 1024));
              return truncDivV3((u3 * 2820000), (k41 + Math.abs(u3)));
            }
            if ((topo === 5)) {
              var a51 = (RA_TOPO_ALPHA_MICRO_6[5] & 1023);
              var g52 = ((RA_TOPO_GAIN_MICRO_6[5] & 1023) * 4);
              var k5 = RA_TOPO_KNEE_MICRO_6[5];
              var k5p = ((k5 & 2047) * 4000);
              var k5n = (((((k5) >>> 0) >>> (11)) & 2047) * 4000);
              var s1r = ((u >= 0) ? truncDivV3((u * 2780000), (k5p + u)) : truncDivV3((u * 2460000), (k5n - u)));
              var gsr = (gsArr[0] + phiCarryDivInto(((s1r - gsArr[0]) * a51), 1024, gsRem, r0));
              gsArr[0] = gsr;
              var u2r = cleanZero(Math.trunc(((gsr * (g52 + cleanZero(Math.trunc((driveQ10) / 18))))) / 1024));
              return ((u2r >= 0) ? truncDivV3((u2r * 2820000), (k5n + u2r)) : truncDivV3((u2r * 2520000), (880000 - u2r)));
            }
            if ((topo === 6)) {
              var sign6 = ((u < 0) ? (-1) : 1);
              var mag6 = Math.abs(u);
              var wedge24 = 2480000;
              var band24 = 1240000;
              var folded6 = ((mag6 <= wedge24) ? mag6 : ((((mag6 - wedge24) % (2 * band24)) <= band24) ? (wedge24 - ((mag6 - wedge24) % (2 * band24))) : ((mag6 - wedge24) % (2 * band24))));
              var gs6 = (gsArr[0] + phiCarryDivInto((((sign6 * folded6) - gsArr[0]) * 420), 1024, gsRem, r0));
              gsArr[0] = gs6;
              return clampIntV3(gs6, (-2840000), 2840000);
            }
            if ((topo === 7)) {
              var sign7 = ((u < 0) ? (-1) : 1);
              var mag7 = Math.abs(u);
              if ((mag7 < 16384)) {
                return 0;
              }
              var cap7 = ((mag7 > 2680000) ? (2680000 + truncDivV3(((mag7 - 2680000) * 420000), (1200000 + (mag7 - 2680000)))) : mag7);
              var kOct7 = clampIntV3((31 - Math.clz32(cap7)), 0, 22);
              var base7 = (((1) | 0) << (kOct7));
              var rhoMid7 = cleanZero(Math.trunc(((base7 * 99)) / 70));
              var shell7 = ((cap7 >= rhoMid7) ? rhoMid7 : base7);
              return clampIntV3((sign7 * shell7), (-2840000), 2840000);
            }
            var tIdx = clampIntV3(topo, 1, 3);
            var aStd = RA_TOPO_ALPHA_MICRO_6[tIdx];
            var gStd = RA_TOPO_GAIN_MICRO_6[tIdx];
            var kStd = RA_TOPO_KNEE_MICRO_6[tIdx];
            var v1Pos = ((kStd & 2047) * 4000);
            var v1Neg = (((((kStd) >>> 0) >>> (11)) & 2047) * 4000);
            var v1 = ((u >= 0) ? truncDivV3((u * 2880000), (v1Pos + u)) : truncDivV3((u * 2480000), (v1Neg - u)));
            var gsAlpha = (aStd & 1023);
            var gs = (gsArr[0] + phiCarryDivInto(((v1 - gsArr[0]) * gsAlpha), 1024, gsRem, r0));
            gsArr[0] = gs;
            var g2Std = ((gStd & 1023) * 4);
            if ((topo === 1)) {
              var u2a = cleanZero(Math.trunc(((gs * (g2Std + cleanZero(Math.trunc((driveQ10) / 20))))) / 1024));
              return ((u2a >= 0) ? truncDivV3((u2a * 2800000), (1360000 + u2a)) : truncDivV3((u2a * 2460000), (1160000 - u2a)));
            }
            var aStd2 = ((((aStd) >>> 0) >>> (10)) & 1023);
            var aStd3 = ((((aStd) >>> 0) >>> (20)) & 1023);
            var g3Std = (((((gStd) >>> 0) >>> (10)) & 1023) * 4);
            var cfStd = (((((gStd) >>> 0) >>> (20)) & 1023) * 4);
            var hpStd = (gsArr[3] + phiCarryDivInto(((gs - gsArr[3]) * 9), 1024, gsRem, (r0 + 3)));
            gsArr[3] = hpStd;
            var u2 = cleanZero(Math.trunc((((gs - hpStd) * (g2Std + cleanZero(Math.trunc((driveQ10) / 8))))) / 1024));
            var cc = ((u2 >= 0) ? truncDivV3((u2 * 2980000), (680000 + u2)) : truncDivV3((u2 * 2240000), (490000 - u2)));
            if ((topo === 3)) {
              var zp = truncDivV3((u2 * 2680000), (780000 + Math.abs(u2)));
              var octRect = ((zp >= 0) ? zp : (-cleanZero(Math.trunc(((zp * 3)) / 8))));
              var ow1 = RA_OCTAVE_MIX_2[1];
              var wOct1 = (ow1 & 1023);
              var wMain1 = ((((ow1) >>> 0) >>> (10)) & 1023);
              var octMix = phiCarryDivInto(((octRect * wOct1) + (cc * wMain1)), 1024, gsRem, (r0 + 4));
              var gs3 = (gsArr[1] + phiCarryDivInto(((octMix - gsArr[1]) * aStd2), 1024, gsRem, (r0 + 1)));
              gsArr[1] = gs3;
              var u3o = cleanZero(Math.trunc(((gs3 * (g3Std + cleanZero(Math.trunc((driveQ10) / 12))))) / 1024));
              var v3o = truncDivV3((u3o * 3040000), (620000 + Math.abs(u3o)));
              var gs4o = (gsArr[2] + phiCarryDivInto(((v3o - gsArr[2]) * aStd3), 1024, gsRem, (r0 + 2)));
              gsArr[2] = gs4o;
              var cfO = cleanZero(Math.trunc(((gs4o * cfStd)) / 1024));
              return truncDivV3((cfO * 3060000), (680000 + Math.abs(cfO)));
            }
            var gs2c = (gsArr[1] + phiCarryDivInto(((cc - gsArr[1]) * aStd2), 1024, gsRem, (r0 + 1)));
            gsArr[1] = gs2c;
            var u3c = cleanZero(Math.trunc(((gs2c * (g3Std + cleanZero(Math.trunc((driveQ10) / 12))))) / 1024));
            var v3c = ((u3c >= 0) ? truncDivV3((u3c * 3040000), (620000 + u3c)) : truncDivV3((u3c * 2820000), (560000 - u3c)));
            var gs3c = (gsArr[2] + phiCarryDivInto(((v3c - gsArr[2]) * aStd3), 1024, gsRem, (r0 + 2)));
            gsArr[2] = gs3c;
            var cfC = cleanZero(Math.trunc(((gs3c * cfStd)) / 1024));
            return ((cfC >= 0) ? truncDivV3((cfC * 3080000), (680000 + cfC)) : truncDivV3((cfC * 2920000), (640000 - cfC)));
          }
          function processMultiStageGuitarAmpInt24Ra(tap1Pcm, ampCfg) {
            /* @dqf:L1779 [? DAMPER] */
            var n = tap1Pcm.length;
            var tap2 = new Int32Array(n);
            var topo = clampIntV3(((ampCfg.topology === undefined) ? 2 : cleanZero(Math.trunc(ampCfg.topology))), 1, 7);
            var ampVoicing = clampIntV3(((ampCfg.ampVoicing === undefined) ? 0 : cleanZero(Math.trunc(ampCfg.ampVoicing))), 0, 2);
            var gIdx = clampIntV3(((ampCfg.driveIdx === undefined) ? 5 : cleanZero(Math.trunc(ampCfg.driveIdx))), 0, 7);
            var midFocus = clampIntV3(((ampCfg.midFocus === undefined) ? 2 : cleanZero(Math.trunc(ampCfg.midFocus))), 0, 3);
            var sustainComp = clampIntV3(((ampCfg.sustainComp === undefined) ? 2 : cleanZero(Math.trunc(ampCfg.sustainComp))), 0, 3);
            var isPalm = Boolean(ampCfg.isPalm);
            var wahOn = Boolean(ampCfg.wahEnable);
            var polyN = clampIntV3(((ampCfg.polyVoices === undefined) ? 1 : cleanZero(Math.trunc(ampCfg.polyVoices))), 1, 6);
            var polyTrim10 = ((polyN >= 3) ? 960 : ((polyN === 2) ? 992 : 1024));
            var voiceDriveMul = ((ampVoicing === 2) ? 1480 : ((ampVoicing === 1) ? 1420 : ((topo >= 2) ? 1280 : 1024)));
            var driveQ10 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((AMP_STAGE_DRIVE_Q10_8[gIdx] * polyTrim10)) / 1024)) * voiceDriveMul)) / 1024));
            var trimQ10 = AMP_STAGE_TRIM_Q10_8[gIdx];
            var contourIdx = clampIntV3(((ampCfg.midContour === undefined) ? midFocus : cleanZero(Math.trunc(ampCfg.midContour))), 0, 3);
            var contour = MID_CONTOUR_WEIGHTS_4[contourIdx];
            var isHighGainStack = Boolean(((topo >= 2) && ((ampVoicing >= 1) || (gIdx >= 4))));
            var wLow = ((isPalm ? (contour[0] + 95) : (isHighGainStack ? Math.max(980, (contour[0] + 35)) : contour[0])) + ((ampVoicing === 2) ? 125 : ((ampVoicing === 1) ? 95 : 45)));
            var wMid = ((ampVoicing === 2) ? Math.max(800, (contour[1] - 130)) : ((ampVoicing === 1) ? Math.max(850, (contour[1] - 90)) : (isHighGainStack ? Math.max(890, (contour[1] - 60)) : contour[1])));
            var wHi = (isHighGainStack ? (isPalm ? 1160 : 1240) : (isPalm ? Math.max(940, contour[2]) : Math.max(1020, (contour[2] + 60))));
            var hpAlpha10 = (isPalm ? 26 : ((ampVoicing === 2) ? 15 : ((ampVoicing === 1) ? 16 : ((topo === 5) ? 22 : ((topo === 4) ? 16 : ((gIdx >= 4) ? 17 : 14))))));
            var midPre10 = ((topo === 4) ? 0 : ((ampVoicing === 2) ? ((midFocus === 0) ? 110 : 210) : ((ampVoicing === 1) ? 230 : ((midFocus === 0) ? 50 : ((midFocus === 1) ? 160 : ((midFocus === 2) ? 220 : 270))))));
            var brightShelf10 = ((ampVoicing === 2) ? 340 : ((ampVoicing === 1) ? 360 : ((topo === 5) ? 360 : ((gIdx >= 4) ? 330 : 190))));
            var susDrive10 = (1024 + (sustainComp * ((gIdx >= 5) ? 160 : 120)));
            var cplLp = 0;
            var brtLp = 0;
            var envIn24 = 0;
            var fizzBloom20 = 1048576;
            var prevGrid24 = 0;
            var prevPrevClip24 = 0;
            var gsState = new Int32Array(4);
            var postTubeDcAcc = 0;
            var bPlusQ16 = 65536;
            var toneLpLow = 0;
            var toneLpMidHi = 0;
            var muffLp = 0;
            var muffHpLp = 0;
            var deepLp = 0;
            var fizzLp = 0;
            var wahEnv24 = 0;
            var wahSt6 = new Int32Array(6);
            var wahBlk8 = new Int32Array(8);
            var remPre = new Int32Array(20);
            var coreOps = corePort.ops;
            var wahMix0 = RA_WAH_MIX_2[0];
            var wWahEnv = (wahMix0 & 1023);
            var wWahLfo = ((((wahMix0) >>> 0) >>> (10)) & 1023);
            var wahMix1 = RA_WAH_MIX_2[1];
            var wWahDry = (wahMix1 & 1023);
            var wWahWet = ((((wahMix1) >>> 0) >>> (10)) & 1023);
            var muffWord = RA_MUFF_TONE_MICRO_4[midFocus];
            var muffLowW = (muffWord & 1023);
            var muffHiW = ((((muffWord) >>> 0) >>> (10)) & 1023);
            var muffMidW = ((((muffWord) >>> 0) >>> (20)) & 1023);
            for (var i = 0; i < n; i++) {
              var x24 = tap1Pcm[i];
              if (wahOn) {
                var axW = Math.abs(x24);
                if ((axW > wahEnv24)) {
                  wahEnv24 = (wahEnv24 + phiCarryDivInto((axW - wahEnv24), 32, remPre, 11));
                } else {
                  wahEnv24 = Math.max(0, (wahEnv24 - phiCarryDivInto(wahEnv24, 2048, remPre, 11)));
                }
                var wahSweep10 = clampIntV3(cleanZero(Math.trunc((wahEnv24) / 1700)), 0, 1024);
                var wahLfo10 = cleanZero(Math.trunc(((sin16384Q14Ra(((i * 15) & 16383)) + 16384)) / 32));
                var wahPos10 = clampIntV3(phiCarryDivInto(((wahSweep10 * wWahEnv) + (wahLfo10 * wWahLfo)), 1024, remPre, 18), 0, 1024);
                var fWah10 = (44 + cleanZero(Math.trunc(((wahPos10 * 128)) / 1024)));
                stepRaSvfChamberInto(x24, wahSt6, wahBlk8, fWah10, 460);
                var wahBp = wahSt6[0];
                x24 = clampIntV3(phiCarryDivInto(((x24 * wWahDry) + (wahBp * wWahWet)), 1024, remPre, 19), (-FULL_SCALE_24), FULL_SCALE_24);
              }
              cplLp = (cplLp + phiCarryDivInto(((x24 - cplLp) * hpAlpha10), 1024, remPre, 0));
              var hp24 = (x24 - cplLp);
              brtLp = (brtLp + phiCarryDivInto(((hp24 - brtLp) * ((topo === 5) ? 240 : 260)), 1024, remPre, 1));
              var midBand = (brtLp - cplLp);
              var pre24 = cleanZero(Math.trunc(((((hp24 + cleanZero(Math.trunc(((midBand * midPre10)) / 1024))) + phiCarryDivInto(((hp24 - brtLp) * brightShelf10), 1024, remPre, 2)) * susDrive10)) / 1024));
              var magPre = Math.abs(pre24);
              if ((magPre > envIn24)) {
                envIn24 = (envIn24 + phiCarryDivInto((magPre - envIn24), 32, remPre, 12));
              } else {
                envIn24 = Math.max(0, (envIn24 - phiCarryDivInto(envIn24, 2048, remPre, 12)));
              }
              var curGrid24 = phiCarryDivInto((pre24 * driveQ10), 1024, remPre, 3);
              var midGrid24 = cleanZero(Math.trunc(((prevGrid24 + curGrid24)) / 2));
              prevGrid24 = curGrid24;
              var cHalf24 = shapeMultiStageTubeSampleInt24Ra(midGrid24, topo, driveQ10, gsState, ampVoicing, remPre, 13);
              var cFull24 = shapeMultiStageTubeSampleInt24Ra(curGrid24, topo, driveQ10, gsState, ampVoicing, remPre, 13);
              var dec24 = phiCarryDivInto(((prevPrevClip24 + (2 * cHalf24)) + cFull24), 4, remPre, 4);
              prevPrevClip24 = cFull24;
              var pwrAbs = Math.abs(dec24);
              var wantBPlus10 = 1024;
              var sagDepth = ((ampVoicing === 2) ? 42 : ((ampVoicing === 1) ? 34 : 30));
              if (((sustainComp > 0) && (pwrAbs > 960000))) {
                wantBPlus10 = Math.max(884, (1024 - cleanZero(Math.trunc((((pwrAbs - 960000) * (sagDepth * sustainComp))) / 2097152))));
              }
              var wantBPlus16 = (((wantBPlus10) | 0) << (6));
              var sagAtkDiv = ((ampVoicing === 2) ? 420 : 512);
              var sagRelDiv = ((ampVoicing === 2) ? 2048 : 1680);
              if ((wantBPlus16 < bPlusQ16)) {
                bPlusQ16 = Math.max(56576, (bPlusQ16 - Math.max(1, truncDivV3((bPlusQ16 - wantBPlus16), sagAtkDiv))));
              } else if ((bPlusQ16 < 65536)) {
                bPlusQ16 = Math.min(65536, (bPlusQ16 + Math.max(1, truncDivV3((wantBPlus16 - bPlusQ16), sagRelDiv))));
              }
              var bPlus10 = (((bPlusQ16) >>> 0) >>> (6));
              var ppDrive10 = (((topo === 4) || (topo === 5)) ? (1160 + (gIdx * 40)) : (1240 + (gIdx * 62)));
              var ppIn24 = cleanZero(Math.trunc(((dec24 * ppDrive10)) / 1024));
              var ppCeil24 = cleanZero(Math.trunc(((2960000 * bPlus10)) / 1024));
              var ppKnee24 = Math.max(520000, cleanZero(Math.trunc(((1360000 * bPlus10)) / 1024)));
              var ppOut24 = truncDivV3((ppIn24 * ppCeil24), (ppKnee24 + Math.abs(ppIn24)));
              var rawTube24 = phiCarryDivInto((ppOut24 * trimQ10), 1024, remPre, 5);
              var dcTubeR = coreOps.stepDcBlockQ18(rawTube24, postTubeDcAcc);
              postTubeDcAcc = dcTubeR[1];
              var centered24 = dcTubeR[0];
              var shaped24 = 0;
              if ((topo === 4)) {
                muffLp = (muffLp + phiCarryDivInto(((centered24 - muffLp) * 58), 1024, remPre, 6));
                muffHpLp = (muffHpLp + phiCarryDivInto(((centered24 - muffHpLp) * 196), 1024, remPre, 7));
                var muffHp = (centered24 - muffHpLp);
                var muffRaw = phiCarryDivInto((((muffLp * muffLowW) + (muffHp * muffHiW)) + (centered24 * muffMidW)), 1024, remPre, 8);
                shaped24 = cleanZero(Math.trunc(((muffRaw * 1720)) / 1024));
              } else {
                toneLpLow = (toneLpLow + phiCarryDivInto(((centered24 - toneLpLow) * 28), 1024, remPre, 6));
                toneLpMidHi = (toneLpMidHi + phiCarryDivInto(((centered24 - toneLpMidHi) * 210), 1024, remPre, 7));
                var bLow = toneLpLow;
                var bMid = (toneLpMidHi - toneLpLow);
                var bHi = (centered24 - toneLpMidHi);
                shaped24 = phiCarryDivInto((((bLow * wLow) + (bMid * wMid)) + (bHi * wHi)), 1024, remPre, 8);
              }
              deepLp = (deepLp + phiCarryDivInto(((shaped24 - deepLp) * 18), 1024, remPre, 9));
              var deepBoost10 = (isPalm ? 210 : ((ampVoicing === 2) ? 165 : ((ampVoicing === 1) ? 145 : 105)));
              shaped24 = (shaped24 + cleanZero(Math.trunc(((deepLp * deepBoost10)) / 1024)));
              var bloom10 = (((fizzBloom20) >>> 0) >>> (10));
              fizzBloom20 = coreOps.stepEnvQ20(fizzBloom20, 14500);
              var dynFizzCut = clampIntV3((((ampVoicing >= 1) ? 610 : 580) + cleanZero(Math.trunc(((bloom10 * 240)) / 1024))), 560, 880);
              fizzLp = (fizzLp + phiCarryDivInto(((shaped24 - fizzLp) * dynFizzCut), 1024, remPre, 10));
              var warmOut24 = fizzLp;
              tap2[i] = clampIntV3(warmOut24, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            applyZeroCrossingLoopWrapInt24(tap2);
            return tap2;
          }
          function renderIdealGuitarMikedInt24(freqsArr, durationMsIn, rigOpts) {
            /* @dqf:L1942 [? DAMPER] */
            var durMs = Math.max(24, cleanZero(Math.trunc((durationMsIn || 240))));
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nV = (freqsArr ? freqsArr.length : 0);
            if ((nV === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var o = (rigOpts || {});
            var isPalm = Boolean(o.palmMute);
            var isLegato = Boolean(((!isPalm) && o.legatoSlur));
            var isClean = Boolean(((!isPalm) && o.isClean));
            var isLeadMic = Boolean((((!isPalm) && (!isClean)) && o.isLeadMic));
            var panBias = cleanZero(Math.trunc((o.panBias || 0)));
            var gainBps = clampIntV3(((o.gainBps === undefined) ? 8200 : cleanZero(Math.trunc(o.gainBps))), 400, 9800);
            var velQ10 = clampIntV3(((o.velQ10 === undefined) ? 900 : cleanZero(Math.trunc(o.velQ10))), 380, 1024);
            var fretMute = Boolean(o.fretMute);
            var slideFromT = ((o.slideFromTenths > 0) ? cleanZero(Math.trunc(o.slideFromTenths)) : 0);
            var defRake = (((nV > 1) && (slideFromT === 0)) ? Math.min(Math.max(0, truncDivV3(cleanZero(Math.trunc((nSamples) / 5)), (nV - 1))), (isClean ? 220 : 180)) : 0);
            var rollSmp = ((o.rollSamples !== undefined) ? Math.max(0, cleanZero(Math.trunc(o.rollSamples))) : defRake);
            var fsOps = fsPort.ops;
            var vfOps = vfPort.ops;
            var rsOps = rsPort.ops;
            var gwOps = gwPort.ops;
            var coreOps = corePort.ops;
            var takeSalt = ((panBias < 0) ? 1 : ((panBias > 0) ? 2 : 0));
            var rawSrcMode = ((o.gtrSourceMode !== undefined) ? o.gtrSourceMode : o.sourceMode);
            var gtrSrcMode = ((rawSrcMode === undefined) ? 0 : clampIntV3(cleanZero(Math.trunc(rawSrcMode)), 0, 4));
            var useOv1Source = Boolean((((gtrSrcMode === 4) && ovPort) && ovPort.stepFwd));
            var hasCustomRs = Boolean(((!useOv1Source) && ((gtrSrcMode === 3) || ((((gtrSrcMode === 0) && ((typeof (o.rsCode12)) === "number")) && (o.rsCode12 >= 102400)) && (o.rsCode12 < 106496)))));
            var customVfSpec = (((((typeof (o.vfCode12)) === "number") && (o.vfCode12 >= 98304)) && (o.vfCode12 < 102400)) ? vfOps.decodeVf12(o.vfCode12) : null);
            var hasCustomVf = Boolean((customVfSpec && (!vfOps.isNeutralVfSpec(customVfSpec))));
            var driveIn = ((o.driveIdx === undefined) ? (isClean ? 1 : 5) : clampIntV3(o.driveIdx, 0, 7));
            var topoIn = (isClean ? 0 : clampIntV3(((o.topology === undefined) ? 2 : cleanZero(Math.trunc(o.topology))), 1, 7));
            var midFocusIn = ((o.midFocus === undefined) ? (isClean ? 1 : (isLeadMic ? 3 : (isPalm ? 0 : ((panBias > 0) ? 2 : 1)))) : clampIntV3(cleanZero(Math.trunc(o.midFocus)), 0, 3));
            var sustainCompIn = ((o.sustainComp === undefined) ? (isClean ? 0 : ((topoIn === 4) ? 3 : 2)) : clampIntV3(cleanZero(Math.trunc(o.sustainComp)), 0, 3));
            var midContour = (isClean ? 1 : (isLeadMic ? 3 : (isPalm ? 0 : midFocusIn)));
            var customFsSpec = (((((typeof (o.fsCode12)) === "number") && (o.fsCode12 >= 94208)) && (o.fsCode12 < 98304)) ? fsOps.decodeFs12(o.fsCode12) : null);
            var customGwSpec = (((((typeof (o.gwCode12)) === "number") && (o.gwCode12 >= 77824)) && (o.gwCode12 < 81920)) ? gwOps.decodeGw12(o.gwCode12) : null);
            var effGwSpec = (customGwSpec ? customGwSpec : (isClean ? { "stringGauge": 2, "pickMaterial": 1, "bridgeWoodDamp": 1, "pickupCoilVoicing": 1, "doubleTrackMode": 0, "sympatheticCoupling": 1 } : null));
            var rawDry = null;
            var ovSideDry = null;
            if (hasCustomRs) {
              var rsCodeUse = (((((typeof (o.rsCode12)) === "number") && (o.rsCode12 >= 102400)) && (o.rsCode12 < 106496)) ? cleanZero(Math.trunc(o.rsCode12)) : 103840);
              var rsEv = rsOps.renderRosettaSeedEventInt24(freqsArr, nSamples, { "rsCode12": rsCodeUse, "tapLinear": true, "palmMute": isPalm, "legatoSlur": isLegato, "velQ10": velQ10, "rollSamples": (rollSmp + (takeSalt * 4)), "slideFromTenths": slideFromT });
              rawDry = rsEv.railA;
              ovSideDry = new Int32Array(nSamples);
              var hasTxCode = Boolean(((((txPort && txPort.ops) && ((typeof (o.txCode12)) === "number")) && (o.txCode12 >= 110592)) && (o.txCode12 < 114688)));
              var txWave = (hasTxCode ? txPort.ops.renderSynchroWaveInt24(cleanZero(Math.trunc(o.txCode12)), clampIntV3(cleanZero(Math.trunc((freqsArr[0] || 778))), 200, 48000), nSamples) : null);
              for (var rsi = 0; rsi < nSamples; rsi++) {
                if (txWave) {
                  rawDry[rsi] = cleanZero(Math.trunc((((rawDry[rsi] * 7574) + (txWave.pcmL[rsi] * 2426))) / 10000));
                  ovSideDry[rsi] = floorDivPow2V3(cleanZero(Math.trunc((((rsEv.railB[rsi] * 7574) + ((txWave.pcmR[rsi] - txWave.pcmL[rsi]) * 2426))) / 10000)), 4);
                } else {
                  ovSideDry[rsi] = floorDivPow2V3(rsEv.railB[rsi], 4);
                }
              }
            } else if (useOv1Source) {
              var ovTmpL = new Int32Array(nSamples);
              var ovTmpR = new Int32Array(nSamples);
              stepOv1NotesIntoStereoInt24(freqsArr, nSamples, o.ovCode12, velQ10, (rollSmp + (takeSalt * 4)), takeSalt, isClean, isPalm, ovTmpL, ovTmpR, o.ovLanes, o.stringGroup, 1);
              rawDry = new Int32Array(nSamples);
              ovSideDry = new Int32Array(nSamples);
              for (var ovi = 0; ovi < nSamples; ovi++) {
                rawDry[ovi] = floorDivPow2V3((ovTmpL[ovi] + ovTmpR[ovi]), 2);
                ovSideDry[ovi] = floorDivPow2V3((ovTmpR[ovi] - ovTmpL[ovi]), 4);
              }
            } else if (((gtrSrcMode === 2) || ((gtrSrcMode === 0) && (!customFsSpec)))) {
              rawDry = renderPhysicalGuitarEventInt24(freqsArr, nSamples, { "palmMute": isPalm, "legatoSlur": isLegato, "isClean": isClean, "allowVibrato": Boolean(o.allowVibrato), "musicLabPick": true, "takeSalt": takeSalt, "fastMonoPlane": Boolean((!isClean)), "velQ10": velQ10, "rollSamples": (rollSmp + (takeSalt * 12)), "slideFromTenths": slideFromT, "gwSpec": effGwSpec });
            } else {
              var usePhysicalDom = (gtrSrcMode === 0);
              var rawFs = fsOps.renderFourierGuitarEventInt24(freqsArr, nSamples, { "palmMute": isPalm, "legatoSlur": isLegato, "isClean": isClean, "velQ10": velQ10, "rollSamples": rollSmp, "slideFromTenths": slideFromT, "takeSalt": takeSalt, "allowVibrato": Boolean(o.allowVibrato), "ampTauOverride": (usePhysicalDom ? (isClean ? 22000 : (isPalm ? 4800 : 12000)) : (isClean ? 112000 : (isPalm ? 7800 : 54000))), "bodyTauOverride": (usePhysicalDom ? (isClean ? 12000 : (isPalm ? 1600 : 7200)) : (isClean ? 52000 : (isPalm ? 2200 : 22000))), "vfSpec": (hasCustomVf ? customVfSpec : null), "skipVfEq": true, "fsSpec": (customFsSpec ? customFsSpec : { "voiceFamily": (isClean ? 1 : 0), "bwSpread": ((!isPalm) ? 1 : 0), "stiffnessMode": 1, "attackEdge": (isLegato ? 0 : (isPalm ? 3 : 2)), "harmTilt": (isClean ? 0 : 1), "nttRoomEnable": 0 }) });
              rawDry = rawFs;
              if (usePhysicalDom) {
                var rawWg = renderPhysicalGuitarEventInt24(freqsArr, nSamples, { "palmMute": isPalm, "legatoSlur": isLegato, "isClean": isClean, "allowVibrato": Boolean(o.allowVibrato), "musicLabPick": true, "takeSalt": takeSalt, "fastMonoPlane": Boolean((!isClean)), "velQ10": velQ10, "rollSamples": (rollSmp + (takeSalt * 12)), "slideFromTenths": slideFromT, "gwSpec": effGwSpec });
                var wgPrimaryW = ((isClean || (nV <= 2)) ? 9289 : 8284);
                var fsW = (10000 - wgPrimaryW);
                for (var hbi = 0; hbi < nSamples; hbi++) {
                  rawDry[hbi] = cleanZero(Math.trunc((((rawFs[hbi] * fsW) + (rawWg[hbi] * wgPrimaryW))) / 10000));
                }
              }
            }
            if (isClean) {
              var clnLp = 0;
              var remCln = new Int32Array(1);
              for (var cli = 0; cli < nSamples; cli++) {
                var xc = rawDry[cli];
                clnLp = (clnLp + phiCarryDivInto(((xc - clnLp) * 144), 1024, remCln, 0));
                var clnHi = (xc - clnLp);
                rawDry[cli] = clampIntV3(cleanZero(Math.trunc((((clnLp * 980) + (clnHi * 1180))) / 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
              }
            }
            var ampVoicingIn = (isClean ? 0 : clampIntV3(((o.ampVoicing === undefined) ? 0 : cleanZero(Math.trunc(o.ampVoicing))), 0, 2));
            var tap2 = (isClean ? processTap2El34PreampInt24(rawDry, { "preampGain": Math.min(1, driveIn), "midContour": midContour }) : processMultiStageGuitarAmpInt24Ra(rawDry, { "topology": topoIn, "ampVoicing": ampVoicingIn, "driveIdx": (isPalm ? clampIntV3(driveIn, 4, 7) : clampIntV3(driveIn, 2, 7)), "midFocus": midFocusIn, "midContour": midContour, "sustainComp": (isPalm ? Math.min(1, sustainCompIn) : sustainCompIn), "isPalm": isPalm, "wahEnable": Boolean(o.wahEnable), "polyVoices": nV }));
            var hasCabOpt = (o.cabBody !== undefined);
            var cabOptIdx = (hasCabOpt ? clampIntV3(cleanZero(Math.trunc(o.cabBody)), 0, 3) : (-1));
            var mappedCab = ((cabOptIdx === 1) ? 1 : ((cabOptIdx === 2) ? 2 : ((cabOptIdx === 0) ? (isClean ? 3 : 2) : 0)));
            var cabPri = (isClean ? 3 : ((ampVoicingIn === 1) ? ((panBias > 0) ? 5 : 4) : ((ampVoicingIn === 2) ? ((panBias < 0) ? 4 : 5) : (hasCabOpt ? (((panBias > 0) && (mappedCab === 0)) ? 2 : (((panBias > 0) && (mappedCab === 1)) ? 0 : mappedCab)) : (isLeadMic ? 2 : ((panBias > 0) ? 2 : 0))))));
            var cabMain = processTap3CabinetInt24(tap2, { "cabMicAxis": cabPri });
            if (hasCustomVf) {
              cabMain = vfOps.processVoiceFoundryEqInt24(cabMain, customVfSpec);
            }
            var tailFade = (fretMute ? Math.max(240, cleanZero(Math.trunc(((SAMPLE_RATE * 24)) / 1000))) : Math.max(160, cleanZero(Math.trunc(((SAMPLE_RATE * 18)) / 1000))));
            var baseTrim10 = (isClean ? 2680 : (Boolean(o.wahEnable) ? 1560 : (isLeadMic ? 1760 : (isPalm ? 1880 : 1780))));
            var velOut10 = (isPalm ? (840 + cleanZero(Math.trunc(((velQ10 * 184)) / 1024))) : (isClean ? 1024 : (944 + cleanZero(Math.trunc(((velQ10 * 80)) / 1024)))));
            var outTrim10 = cleanZero(Math.trunc(((baseTrim10 * velOut10)) / 1024));
            var crossPan10 = (isClean ? 240 : 128);
            var panL10 = ((panBias < 0) ? 1024 : ((panBias > 0) ? crossPan10 : 980));
            var panR10 = ((panBias > 0) ? 1024 : ((panBias < 0) ? crossPan10 : 980));
            var isWallStackSustain = Boolean((((!isClean) && (!isPalm)) && (((ampVoicingIn >= 1) || (driveIn >= 6)) || (nV >= 2))));
            var postAmpEnv20 = 1048576;
            var postAmpTau = (isClean ? 148000 : (isPalm ? 36000 : (isWallStackSustain ? (112000 + (sustainCompIn * 14000)) : (21500 + (sustainCompIn * 1100)))));
            var remOut = new Int32Array(2);
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var remT = (nSamples - i);
              var linE = ((remT < tailFade) ? truncDivV3((remT * 1024), tailFade) : 1024);
              var endE = ((fretMute && (linE < 1024)) ? cleanZero(Math.trunc(((linE * (linE + 1024))) / 2048)) : linE);
              var natDecay10 = (useOv1Source ? 1024 : (isClean ? (16 + cleanZero(Math.trunc((((((postAmpEnv20) >>> 0) >>> (10)) * 1008)) / 1024))) : (isWallStackSustain ? Math.min(1024, (340 + cleanZero(Math.trunc((((((postAmpEnv20) >>> 0) >>> (10)) * 1120)) / 1024)))) : Math.min(1024, (16 + cleanZero(Math.trunc((((((postAmpEnv20) >>> 0) >>> (10)) * 1300)) / 1024)))))));
              postAmpEnv20 = coreOps.stepEnvQ20(postAmpEnv20, postAmpTau);
              var totEnv10 = cleanZero(Math.trunc(((endE * natDecay10)) / 1024));
              var sL = 0;
              var sR = 0;
              if (ovSideDry) {
                var midGain10 = ((panBias === 0) ? 980 : 1024);
                var scaleMid = (cleanZero(Math.trunc(((cabMain[i] * outTrim10)) / 1024)) * totEnv10);
                var scaleSide = (cleanZero(Math.trunc(((ovSideDry[i] * outTrim10)) / 1024)) * totEnv10);
                var gMid = phiCarryDivInto((cleanZero(Math.trunc(((scaleMid * gainBps)) / 10000)) * midGain10), 1048576, remOut, 0);
                var gSide = phiCarryDivInto((cleanZero(Math.trunc(((scaleSide * gainBps)) / 10000)) * 980), 1048576, remOut, 1);
                if ((gMid > 5200000)) {
                  var exM = (gMid - 5200000);
                  gMid = (5200000 + truncDivV3((exM * 1220000), (exM + 1220000)));
                } else if ((gMid < (-5200000))) {
                  var nxM = ((-5200000) - gMid);
                  gMid = ((-5200000) - truncDivV3((nxM * 1220000), (nxM + 1220000)));
                }
                var sMid = clampIntV3(gMid, (-6420000), 6420000);
                var head64 = Math.max(0, (6480000 - Math.abs(sMid)));
                if ((panBias === 0)) {
                  var side0 = clampIntV3(gSide, (-head64), head64);
                  sL = cleanZero((sMid - side0));
                  sR = cleanZero((sMid + side0));
                } else if ((panBias < 0)) {
                  var crossBpsL = (isClean ? 2426 : 1716);
                  var sideL = clampIntV3(cleanZero(Math.trunc(((gSide * 5858)) / 10000)), (-head64), head64);
                  sL = cleanZero((sMid - sideL));
                  sR = clampIntV3(cleanZero(Math.trunc((((sMid * crossBpsL) + (gSide * 4142))) / 10000)), (-6480000), 6480000);
                } else {
                  var crossBpsR = (isClean ? 2426 : 1716);
                  var sideR = clampIntV3(cleanZero(Math.trunc(((gSide * 5858)) / 10000)), (-head64), head64);
                  sL = clampIntV3(cleanZero(Math.trunc((((sMid * crossBpsR) - (gSide * 4142))) / 10000)), (-6480000), 6480000);
                  sR = cleanZero((sMid + sideR));
                }
              } else {
                var scaleNumL = (cleanZero(Math.trunc(((cabMain[i] * outTrim10)) / 1024)) * totEnv10);
                var gL = phiCarryDivInto((cleanZero(Math.trunc(((scaleNumL * gainBps)) / 10000)) * panL10), 1048576, remOut, 0);
                var gR = phiCarryDivInto((cleanZero(Math.trunc(((scaleNumL * gainBps)) / 10000)) * panR10), 1048576, remOut, 1);
                if ((gL > 6400000)) {
                  var exL = (gL - 6400000);
                  gL = (6400000 + truncDivV3((exL * 1700000), (exL + 1700000)));
                } else if ((gL < (-6400000))) {
                  var nxL = ((-6400000) - gL);
                  gL = ((-6400000) - truncDivV3((nxL * 1700000), (nxL + 1700000)));
                }
                if ((gR > 6400000)) {
                  var exR = (gR - 6400000);
                  gR = (6400000 + truncDivV3((exR * 1700000), (exR + 1700000)));
                } else if ((gR < (-6400000))) {
                  var nxR = ((-6400000) - gR);
                  gR = ((-6400000) - truncDivV3((nxR * 1700000), (nxR + 1700000)));
                }
                sL = clampIntV3(gL, (-FULL_SCALE_24), FULL_SCALE_24);
                sR = clampIntV3(gR, (-FULL_SCALE_24), FULL_SCALE_24);
              }
              pcmL[i] = sL;
              pcmR[i] = sR;
              var mag = Math.max(((sL < 0) ? (-sL) : sL), ((sR < 0) ? (-sR) : sR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            pcmL[0] = 0;
            pcmR[0] = 0;
            pcmL[(nSamples - 1)] = 0;
            pcmR[(nSamples - 1)] = 0;
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": cleanZero(peak) };
          }
          function encodeDualMicMidSideInt24(pcmL, pcmR) {
            /* @dqf:L2264 [+ TORQUE] */
            var n = (pcmL ? pcmL.length : 0);
            var blk = new Int32Array((n * 2));
            for (var i = 0; i < n; i++) {
              blk[(i * 2)] = pcmL[i];
              blk[((i * 2) + 1)] = pcmR[i];
            }
            stepBlockFwd_cabChamber(chamber_cabChamber, blk, blk, n);
            return blk;
          }
          function decodeDualMicMidSideInt24(msBlk, nFrames) {
            /* @dqf:L2277 [+ TORQUE] */
            var out = new Int32Array((nFrames * 2));
            for (var i = 0; i < (nFrames * 2); i++) {
              out[i] = msBlk[i];
            }
            stepBlockRev_cabChamber(chamber_cabChamber, out, out, nFrames);
            return out;
          }
          function renderIdealBassSvtInt24(freqsArr, durationMsIn, bassOpts) {
            /* @dqf:L2288 [? DAMPER] */
            var durMs = Math.max(28, cleanZero(Math.trunc((durationMsIn || 240))));
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nV = (freqsArr ? freqsArr.length : 0);
            if ((nV === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var o = (bassOpts || {});
            var gainBps = clampIntV3(((o.gainBps === undefined) ? 8200 : cleanZero(Math.trunc(o.gainBps))), 400, 9800);
            var velQ10 = clampIntV3(((o.velQ10 === undefined) ? 940 : cleanZero(Math.trunc(o.velQ10))), 380, 1024);
            var articMode = clampIntV3((o.articMode || 0), 0, 3);
            var isMutedBass = (articMode === 3);
            var vfOps = vfPort.ops;
            var coreOps = corePort.ops;
            var oscOps = ((oscPortRa && oscPortRa.ops) ? oscPortRa.ops : null);
            var bassVfSpec = (((((typeof (o.vfCode12)) === "number") && (o.vfCode12 >= 98304)) && (o.vfCode12 < 102400)) ? vfOps.decodeVf12(o.vfCode12) : null);
            var hasBassVf = Boolean((bassVfSpec && (!vfOps.isNeutralVfSpec(bassVfSpec))));
            var useSv1Bass = Boolean(((((((typeof (o.svCode12)) === "number") && (o.svCode12 >= 344064)) && (o.svCode12 < 348160)) && svPort) && svPort.stepFwd));
            var rawWgBass = null;
            if (useSv1Bass) {
              rawWgBass = new Int32Array(nSamples);
              var svCodeUse = cleanZero(Math.trunc(o.svCode12));
              var fBassT = clampIntV3(cleanZero(Math.trunc((freqsArr[0] || 550))), 240, 6400);
              var wBassCar = clampIntV3(cleanZero(Math.trunc(((fBassT * 21961)) / 100)), 16, 26000000);
              if ((oscOps && oscOps.tuneRotor)) {
                var rat = coreOps.hzTenthsToTickRatio(fBassT, SAMPLE_RATE);
                var tuned = oscOps.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": rat.ratioNum, "ratioDen": rat.ratioDen });
                wBassCar = clampIntV3(tuned.wQ24, 16, 26000000);
              }
              var svStrike = cleanZero(Math.trunc((((isMutedBass ? 3600000 : 4800000) * velQ10)) / 1024));
              var hitOutB = svPort.stepFwd({ "svCode": svCodeUse, "wCar": wBassCar, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 2097152, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": svStrike, "hitPhase": (articMode & 3), "ageTicks": 0, "tapLinear": 1, "outL": 0, "outR": 0, "outMid": 0 });
              var svSt = ((hitOutB && (hitOutB.state !== undefined)) ? hitOutB.state : hitOutB);
              for (var svi = 0; svi < nSamples; svi++) {
                rawWgBass[svi] = svSt.outMid;
                svSt = svPort.stepFwd(svSt);
              }
            } else {
              rawWgBass = renderPhysicalGuitarEventInt24(freqsArr, nSamples, { "palmMute": isMutedBass, "legatoSlur": (articMode === 1), "isClean": false, "woundBassMode": true, "fastMonoPlane": true, "velQ10": velQ10, "rollSamples": 0 });
            }
            if (hasBassVf) {
              rawWgBass = vfOps.processVoiceFoundryEqInt24(rawWgBass, bassVfSpec);
            }
            var wgSubLp = 0;
            var subLp2 = 0;
            var boxLp = 0;
            var cabLp1 = 0;
            var cabLp2 = 0;
            var prevHi = 0;
            var prevClip = 0;
            var dcAcc = 0;
            var clankEnv20 = 1048576;
            var clankTau = (isMutedBass ? 2400 : ((articMode === 1) ? 4200 : 6400));
            var pickPunch20 = 1048576;
            var punchTau = (isMutedBass ? 1400 : 2300);
            var punchDepth10 = ((articMode === 1) ? 110 : 190);
            var bassSus20 = 1048576;
            var bassSusTau = (isMutedBass ? 24000 : 180000);
            var remB = new Int32Array(9);
            var atkFade = 18;
            var tailFade = Math.max(192, cleanZero(Math.trunc(((SAMPLE_RATE * 18)) / 1000)));
            var gritDrive10 = ((articMode === 2) ? 1040 : ((articMode === 1) ? 760 : 880));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var xWg = rawWgBass[i];
              wgSubLp = (wgSubLp + phiCarryDivInto(((xWg - wgSubLp) * 54), 1024, remB, 1));
              subLp2 = (subLp2 + phiCarryDivInto(((wgSubLp - subLp2) * 68), 1024, remB, 2));
              var subDrive = cleanZero(Math.trunc(((subLp2 * 1680)) / 1024));
              var subTube = truncDivV3((subDrive * 4800000), (2350000 + Math.abs(subDrive)));
              var hiWg = (xWg - wgSubLp);
              boxLp = (boxLp + phiCarryDivInto(((hiWg - boxLp) * 68), 1024, remB, 3));
              var clankRaw = (hiWg - boxLp);
              var clankDyn10 = (360 + cleanZero(Math.trunc((((((clankEnv20) >>> 0) >>> (10)) * 664)) / 1024)));
              clankEnv20 = coreOps.stepEnvQ20(clankEnv20, clankTau);
              var scoopedMid = cleanZero(Math.trunc((((boxLp * 220) + (cleanZero(Math.trunc(((clankRaw * clankDyn10)) / 1024)) * 1320))) / 1024));
              var gritIn = phiCarryDivInto((scoopedMid * gritDrive10), 1024, remB, 4);
              var midIn = cleanZero(Math.trunc(((prevHi + gritIn)) / 2));
              prevHi = gritIn;
              var cHalf = shapeColdClipperEl34Int24Ra(midIn, true);
              var cFull = shapeColdClipperEl34Int24Ra(gritIn, true);
              var hiTube = phiCarryDivInto(((prevClip + (2 * cHalf)) + cFull), 4, remB, 5);
              prevClip = cFull;
              cabLp1 = (cabLp1 + phiCarryDivInto(((hiTube - cabLp1) * 320), 1024, remB, 7));
              cabLp2 = (cabLp2 + phiCarryDivInto(((cabLp1 - cabLp2) * 360), 1024, remB, 8));
              var punch10 = (920 + cleanZero(Math.trunc((((((pickPunch20) >>> 0) >>> (10)) * punchDepth10)) / 1024)));
              pickPunch20 = coreOps.stepEnvQ20(pickPunch20, punchTau);
              var sus10 = (760 + cleanZero(Math.trunc((((((bassSus20) >>> 0) >>> (10)) * 264)) / 1024)));
              bassSus20 = coreOps.stepEnvQ20(bassSus20, bassSusTau);
              var dynBass10 = cleanZero(Math.trunc(((punch10 * sus10)) / 1024));
              var combined = cleanZero(Math.trunc(((cleanZero(Math.trunc((((subTube * 1680) + (cabLp2 * 1040))) / 1024)) * dynBass10)) / 1024));
              var dcR = coreOps.stepDcBlockQ18(combined, dcAcc);
              dcAcc = dcR[1];
              var envAtk = ((i < atkFade) ? truncDivV3(((i * ((2 * atkFade) - i)) * 1024), (atkFade * atkFade)) : 1024);
              var remT = (nSamples - i);
              var envEnd = ((remT < tailFade) ? truncDivV3((remT * 1024), tailFade) : 1024);
              var envTot = cleanZero(Math.trunc(((envAtk * envEnd)) / 1024));
              var outVal = phiCarryDivInto((cleanZero(Math.trunc(((dcR[0] * gainBps)) / 10000)) * envTot), 1024, remB, 6);
              if ((outVal > 6400000)) {
                var exB = (outVal - 6400000);
                outVal = (6400000 + truncDivV3((exB * 1550000), (exB + 1550000)));
              } else if ((outVal < (-6400000))) {
                var nxB = ((-6400000) - outVal);
                outVal = ((-6400000) - truncDivV3((nxB * 1550000), (nxB + 1550000)));
              }
              var s = clampIntV3(outVal, (-FULL_SCALE_24), FULL_SCALE_24);
              pcmL[i] = s;
              pcmR[i] = s;
              var av = ((s < 0) ? (-s) : s);
              if ((av > peak)) {
                peak = av;
              }
            }
            pcmL[0] = 0;
            pcmR[0] = 0;
            pcmL[(nSamples - 1)] = 0;
            pcmR[(nSamples - 1)] = 0;
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": cleanZero(peak) };
          }
          function renderRung1PhraseInt24(specOrCode, optMaxSamples, optSynthOpts) {
            /* @dqf:L2447 [? DAMPER] */
            var cfg = normalizeRaCfgInternal(specOrCode);
            var code = cfg.code;
            var t1 = synthTap1RawStringInt24(cfg, optMaxSamples, optSynthOpts);
            var tap1Out = null;
            var tap2 = null;
            var tap3 = null;
            var stereoL = null;
            var stereoR = null;
            var vfOps = vfPort.ops;
            var rsOps = rsPort.ops;
            if ((t1.engineMode === 4)) {
              var nOv4 = t1.pcm.length;
              var ovMid4 = new Int32Array(nOv4);
              var ovSide4 = new Int32Array(nOv4);
              var ovRailB4 = (t1.railB || t1.pcm);
              for (var o4 = 0; o4 < nOv4; o4++) {
                ovMid4[o4] = floorDivPow2V3((t1.pcm[o4] + ovRailB4[o4]), 2);
                ovSide4[o4] = floorDivPow2V3((ovRailB4[o4] - t1.pcm[o4]), 4);
              }
              tap1Out = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(ovMid4, t1.vfSpec) : ovMid4);
              tap2 = processTap2El34PreampInt24(ovMid4, cfg);
              var tap3OvRaw = processTap3CabinetInt24(tap2, cfg);
              tap3 = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(tap3OvRaw, t1.vfSpec) : tap3OvRaw);
              applyZeroCrossingLoopWrapInt24(tap1Out);
              applyZeroCrossingLoopWrapInt24(tap2);
              applyZeroCrossingLoopWrapInt24(tap3);
              applyZeroCrossingLoopWrapInt24(ovSide4);
              stereoL = new Int32Array(nOv4);
              stereoR = new Int32Array(nOv4);
              for (var os4 = 0; os4 < nOv4; os4++) {
                var head4 = Math.max(0, (FULL_SCALE_24 - Math.abs(tap3[os4])));
                var side4 = clampIntV3(ovSide4[os4], (-head4), head4);
                stereoL[os4] = cleanZero((tap3[os4] - side4));
                stereoR[os4] = cleanZero((tap3[os4] + side4));
              }
            } else if ((t1.engineMode === 3)) {
              var isPercRs = Boolean((t1.rsSpec && ((t1.rsSpec.seedKind === 2) || (t1.rsSpec.seedKind === 3))));
              if (isPercRs) {
                var rsChainLin = rsOps.processRosettaChain3TapInt24(t1.pcm, t1.railB, t1.rsCode12, { "tapLinear": 1 });
                tap1Out = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChainLin.tap1Pcm, t1.vfSpec) : rsChainLin.tap1Pcm);
                tap2 = rsChainLin.tap2Pcm;
                tap3 = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChainLin.tap3Pcm, t1.vfSpec) : rsChainLin.tap3Pcm);
                stereoL = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChainLin.pcmL, t1.vfSpec) : rsChainLin.pcmL);
                stereoR = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChainLin.pcmR, t1.vfSpec) : rsChainLin.pcmR);
              } else {
                var nRs3 = t1.pcm.length;
                tap1Out = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(t1.pcm, t1.vfSpec) : t1.pcm);
                tap2 = processTap2El34PreampInt24(t1.pcm, cfg);
                var tap3RsRaw = processTap3CabinetInt24(tap2, cfg);
                tap3 = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(tap3RsRaw, t1.vfSpec) : tap3RsRaw);
                stereoL = new Int32Array(nRs3);
                stereoR = new Int32Array(nRs3);
                var rsRailB3 = t1.railB;
                for (var rs3 = 0; rs3 < nRs3; rs3++) {
                  var bOff3 = (rsRailB3 ? floorDivPow2V3(rsRailB3[rs3], 4) : 0);
                  var head3 = Math.max(0, (FULL_SCALE_24 - Math.abs(tap3[rs3])));
                  var side3 = clampIntV3(bOff3, (-head3), head3);
                  stereoL[rs3] = cleanZero((tap3[rs3] - side3));
                  stereoR[rs3] = cleanZero((tap3[rs3] + side3));
                }
              }
              applyZeroCrossingLoopWrapInt24(tap1Out);
              applyZeroCrossingLoopWrapInt24(tap2);
              applyZeroCrossingLoopWrapInt24(tap3);
              applyZeroCrossingLoopWrapInt24(stereoL);
              applyZeroCrossingLoopWrapInt24(stereoR);
            } else if (((t1.engineMode === 1) && ((fsPort.ops.decodeFs12(t1.fsCode12).voiceFamily === 5) || (fsPort.ops.decodeFs12(t1.fsCode12).voiceFamily === 6)))) {
              tap1Out = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(t1.pcm, t1.vfSpec) : t1.pcm);
              tap2 = tap1Out;
              tap3 = tap1Out;
              stereoL = tap1Out;
              stereoR = tap1Out;
            } else {
              tap2 = processTap2El34PreampInt24(t1.pcm, cfg);
              var tap3Raw = processTap3CabinetInt24(tap2, cfg);
              tap1Out = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(t1.pcm, t1.vfSpec) : t1.pcm);
              tap3 = (t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(tap3Raw, t1.vfSpec) : tap3Raw);
              stereoL = tap3;
              stereoR = tap3;
            }
            var activePcm = ((cfg.tapPoint === 1) ? tap2 : tap3);
            return { "code": code, "patchHex": packRA1HexStrict(code), "engineMode": t1.engineMode, "fsCode12": t1.fsCode12, "fsPatchHex": t1.fsPatchHex, "vfCode12": t1.vfCode12, "vfPatchHex": t1.vfPatchHex, "vfSpec": t1.vfSpec, "rsCode12": t1.rsCode12, "rsPatchHex": t1.rsPatchHex, "rsSpec": t1.rsSpec, "ovCode12": t1.ovCode12, "ovPatchHex": t1.ovPatchHex, "hintFreqTenths": t1.hintFreqTenths, "spec": cfg, "phraseLabel": t1.phraseLabel, "tuningLabel": TUNING_LABELS_4[cfg.tuningMode], "gwCode12": t1.gwCode12, "activePcm": activePcm, "tap1StringPcm": tap1Out, "tap2TubePcm": tap2, "tap3CabPcm": tap3, "stereoPcmL": stereoL, "stereoPcmR": stereoR, "tap1Telem": measureTapTelemetryInt24(tap1Out), "tap2Telem": measureTapTelemetryInt24(tap2), "tap3Telem": measureTapTelemetryInt24(tap3) };
          }
          function getAcousticCorridorForFamily(voiceFamilyIn, isCleanGuitar) {
            /* @dqf:L2562 [= MESH] */
            var fam = clampIntV3(voiceFamilyIn, 0, 7);
            if ((fam === 3)) {
              return { "label": "Sitka Steel Acoustic (#24B6)", "targetBps4": [5770, 3077, 1072, 81], "minH2Permil": 400, "maxFizzBps": 520, "minBodyBps": 2100, "maxSubBps": 6800 };
            }
            if ((fam === 4)) {
              return { "label": "Picked SVT Electric Bass (#24B6)", "targetBps4": [7321, 1977, 626, 76], "minH2Permil": 380, "maxFizzBps": 420, "minBodyBps": 1350, "maxSubBps": 8400 };
            }
            if ((fam === 5)) {
              return { "label": "Bessel Drum Shells (#24B6)", "targetBps4": [6992, 2131, 777, 100], "minH2Permil": 110, "maxFizzBps": 620, "minBodyBps": 1400, "maxSubBps": 8400 };
            }
            if ((fam === 6)) {
              return { "label": "B20 Bronze Cymbals & Hats (#24B6)", "targetBps4": [977, 1305, 4232, 3486], "minH2Permil": 80, "maxFizzBps": 4800, "minBodyBps": 700, "maxSubBps": 2600 };
            }
            if ((fam === 7)) {
              return { "label": "Studio Glottal Choir & Organ", "targetBps4": [3550, 3850, 2280, 320], "minH2Permil": 420, "maxFizzBps": 580, "minBodyBps": 2500, "maxSubBps": 5600 };
            }
            if ((fam === 2)) {
              return { "label": "Palm-Mute Rock Chug (#24B6)", "targetBps4": [4355, 2828, 2460, 357], "minH2Permil": 350, "maxFizzBps": 680, "minBodyBps": 2000, "maxSubBps": 5800 };
            }
            if ((isCleanGuitar || (fam === 1))) {
              return { "label": "Clean Electric Guitar DI (#24B6)", "targetBps4": [3850, 3932, 2046, 172], "minH2Permil": 380, "maxFizzBps": 620, "minBodyBps": 2400, "maxSubBps": 5400 };
            }
            return { "label": "1990 Driven 4x12 Guitar (12-Spec)", "targetBps4": copyIntArray(REF_TARGET_ISOLATED_GUITAR_BPS4), "minH2Permil": 360, "maxFizzBps": 760, "minBodyBps": 2300, "maxSubBps": 4400 };
          }
          function snapToAcousticCorridor(bundleIn) {
            /* @dqf:L2590 [? DAMPER] */
            var bIn = (bundleIn || {});
            var probeSamples = ((bIn.probeSamples > 0) ? clampIntV3(bIn.probeSamples, 9600, 48000) : 16000);
            var fsOps = fsPort.ops;
            var vfOps = vfPort.ops;
            var rsOps = rsPort.ops;
            var raCfg = normalizeRaCfgInternal(bIn.raSpec);
            var fsCfg = fsOps.decodeFs12(fsOps.encodeFs12(normalizeFsCfgInternalRa(bIn.fsSpec)));
            var vfCfg = vfOps.decodeVf12(vfOps.encodeVf12(normalizeVfCfgInternalRa(bIn.vfSpec)));
            var rsCfg = rsOps.decodeRs12(rsOps.encodeRs12(normalizeRsCfgInternalRa(bIn.rsSpec)));
            var eng = clampIntV3(((bIn.engineMode === undefined) ? 1 : cleanZero(Math.trunc(bIn.engineMode))), 0, 3);
            var fam = ((eng === 0) ? 0 : ((eng === 3) ? ((rsCfg.seedKind === 2) ? 5 : ((rsCfg.seedKind === 3) ? 6 : 0)) : fsCfg.voiceFamily));
            var useTap = ((fam >= 4) ? 1 : ((bIn.selectedTap === 1) ? 1 : 3));
            var isCleanGtr = Boolean(((fam <= 3) && ((useTap === 1) || (raCfg.preampGain <= 2))));
            var corr = getAcousticCorridorForFamily(fam, isCleanGtr);
            var probeBefore = renderRung1PhraseInt24(raCfg, probeSamples, { "engineMode": eng, "fsSpec": fsCfg, "vfSpec": vfCfg, "rsSpec": rsCfg });
            var pBuf0 = ((useTap === 1) ? probeBefore.tap1StringPcm : probeBefore.tap3CabPcm);
            var pTel0 = ((useTap === 1) ? probeBefore.tap1Telem : probeBefore.tap3Telem);
            var cyc0 = fsOps.analyzeSingleCycleAndHarmonics32(pBuf0, probeBefore.hintFreqTenths);
            var fixes = [];
            if ((((fam !== 5) && (fam !== 6)) && ((cyc0.h2ToH1Permil < corr.minH2Permil) || (vfCfg.evenOddMode === 0)))) {
              vfCfg.evenOddMode = 2;
              if ((((fam <= 3) && (fsCfg.harmTilt === 0)) && (!isCleanGtr))) {
                fsCfg.harmTilt = 1;
              }
              fixes.push("Lifted H2 even-harmonic warmth");
            }
            if ((pTel0.bandBps4[3] > corr.maxFizzBps)) {
              vfCfg.eqTilt = ((pTel0.bandBps4[0] < corr.targetBps4[0]) ? 2 : 3);
              if ((((fsCfg.attackEdge === 3) && (fam !== 2)) && (fam !== 6))) {
                fsCfg.attackEdge = 2;
              }
              if ((((fam <= 3) && (useTap === 3)) && (raCfg.preampGain >= 7))) {
                raCfg.preampGain = 5;
              }
              fixes.push("Rolled >4800 Hz fizz into silk ceiling");
            }
            if (((pTel0.bandBps4[1] < corr.minBodyBps) || ((vfCfg.scoopDepth === 3) && (raCfg.midContour === 0)))) {
              if ((vfCfg.scoopDepth === 3)) {
                vfCfg.scoopDepth = 2;
              }
              if ((((fam <= 2) && (useTap === 3)) && (raCfg.midContour === 0))) {
                raCfg.midContour = 2;
              }
              if (((vfCfg.combFocus === 0) && (fam === 0))) {
                vfCfg.combFocus = 1;
              }
              fixes.push("Restored woody midrange body");
            } else if ((((pTel0.bandBps4[1] > (corr.targetBps4[1] + 1250)) && (vfCfg.scoopDepth <= 1)) && (fam <= 4))) {
              vfCfg.scoopCenter = ((fam === 4) ? 0 : 1);
              vfCfg.scoopDepth = 2;
              fixes.push("Carved 380/520 Hz boxiness scoop");
            }
            if ((pTel0.bandBps4[0] > corr.maxSubBps)) {
              vfCfg.eqTilt = 0;
              if ((fsCfg.harmTilt === 3)) {
                fsCfg.harmTilt = 1;
              }
              fixes.push("Tightened excess sub-bass boom");
            }
            if (((fam === 6) && (vfCfg.harmonicDecay === 0))) {
              vfCfg.harmonicDecay = 2;
              fixes.push("Opened B20 bronze shimmer sustain");
            } else if (((fam === 2) && (vfCfg.harmonicDecay >= 2))) {
              vfCfg.harmonicDecay = 0;
              fixes.push("Tightened palm-chug decay gate");
            }
            if ((fixes.length === 0)) {
              if (((vfOps.isNeutralVfSpec(vfCfg) && (fam === 0)) && (useTap === 3))) {
                vfCfg.evenOddMode = 2;
                vfCfg.scoopCenter = 1;
                vfCfg.scoopDepth = 2;
                fixes.push("Dialed 520 Hz studio rock pocket + H2 warmth");
              } else {
                fixes.push((("Verified inside " + corr.label) + " corridor"));
              }
            }
            var raCodeOut = normalizeRaCfgInternal(raCfg).code;
            var fsCodeOut = fsOps.encodeFs12(normalizeFsCfgInternalRa(fsCfg));
            var vfCodeOut = vfOps.encodeVf12(normalizeVfCfgInternalRa(vfCfg));
            var rsCodeOut = rsOps.encodeRs12(normalizeRsCfgInternalRa(rsCfg));
            var probeAfter = renderRung1PhraseInt24(raCodeOut, probeSamples, { "engineMode": eng, "fsSpec": fsOps.decodeFs12(fsCodeOut), "vfSpec": vfOps.decodeVf12(vfCodeOut), "rsSpec": rsOps.decodeRs12(rsCodeOut) });
            var pBuf1 = ((useTap === 1) ? probeAfter.tap1StringPcm : probeAfter.tap3CabPcm);
            var pTel1 = ((useTap === 1) ? probeAfter.tap1Telem : probeAfter.tap3Telem);
            var cyc1 = fsOps.analyzeSingleCycleAndHarmonics32(pBuf1, probeAfter.hintFreqTenths);
            return { "corridorLabel": corr.label, "targetBps4": corr.targetBps4, "selectedTap": useTap, "engineMode": eng, "raCode12": raCodeOut, "patchHex": packRA1HexStrict(raCodeOut), "raSpec": decodeRA1Strict(raCodeOut), "fsCode12": fsCodeOut, "fsPatchHex": fsOps.packPatchHex(fsCodeOut), "fsSpec": fsOps.decodeFs12(fsCodeOut), "vfCode12": vfCodeOut, "vfPatchHex": vfOps.packPatchHex(vfCodeOut), "vfSpec": vfOps.decodeVf12(vfCodeOut), "rsCode12": rsCodeOut, "rsPatchHex": rsOps.packPatchHex(rsCodeOut), "rsSpec": rsOps.decodeRs12(rsCodeOut), "beforeBands": pTel0.bandBps4, "afterBands": pTel1.bandBps4, "beforeH2Permil": cyc0.h2ToH1Permil, "afterH2Permil": cyc1.h2ToH1Permil, "fixes": fixes };
          }
          function evolveVoiceFoundryTakes4(bundleIn, optSeedU32) {
            /* @dqf:L2708 [= MESH] */
            var bIn = (bundleIn || {});
            var fsOps = fsPort.ops;
            var rsOps = rsPort.ops;
            var prngOps = prngPort.ops;
            var baseRa = normalizeRaCfgInternal(bIn.raSpec);
            var baseFs = fsOps.decodeFs12(fsOps.encodeFs12(normalizeFsCfgInternalRa(bIn.fsSpec)));
            var baseRs = rsOps.decodeRs12(rsOps.encodeRs12(normalizeRsCfgInternalRa(bIn.rsSpec)));
            var eng = clampIntV3(((bIn.engineMode === undefined) ? 1 : cleanZero(Math.trunc(bIn.engineMode))), 0, 3);
            if ((eng === 0)) {
              eng = 1;
            }
            var fam = ((eng === 3) ? ((baseRs.seedKind === 2) ? 5 : ((baseRs.seedKind === 3) ? 6 : 0)) : baseFs.voiceFamily);
            var useTap = ((fam >= 4) ? 1 : ((bIn.selectedTap === 1) ? 1 : 3));
            var isCleanGtr = Boolean(((fam <= 3) && ((useTap === 1) || (baseRa.preampGain <= 2))));
            var corr = getAcousticCorridorForFamily(fam, isCleanGtr);
            var seed = ((((typeof (optSeedU32)) === "number") && (optSeedU32 !== 0)) ? ((cleanZero(Math.trunc(optSeedU32))) >>> 0) : 2654435769);
            var archetypes4 = [{ "tag": "A", "role": "Balanced Studio Reference", "eo": 2, "cf": 1, "hd": 1, "sc": 1, "sd": 1, "tilt": 1, "wrm": 1 }, { "tag": "B", "role": "Tight 520/780 Hz Punch Scoop", "eo": 2, "cf": 3, "hd": ((fam === 2) ? 0 : 1), "sc": ((fam === 4) ? 0 : 1), "sd": 2, "tilt": 0, "wrm": 1 }, { "tag": "C", "role": "Warm H2 Wood & Ribbon Silk", "eo": 3, "cf": 1, "hd": 2, "sc": 0, "sd": 1, "tilt": 2, "wrm": 2 }, { "tag": "D", "role": "Vocal-Mid Bark & Presence Cut", "eo": 2, "cf": 2, "hd": 2, "sc": 3, "sd": 0, "tilt": 3, "wrm": 1 }];
            var takes = [];
            var bestIdx = 0;
            var bestScore = (-1);
            for (var t = 0; t < 4; t++) {
              seed = prngPort.stepFwd(seed);
              var hMix = prngOps.mixU32(seed);
              var arc = archetypes4[t];
              var candFs = { "voiceFamily": fam, "bwSpread": (((fam === 3) || (fam === 6)) ? clampIntV3((1 + (hMix & 1)), 0, 3) : (((t === 2) && ((hMix & 1) === 1)) ? 1 : 0)), "stiffnessMode": (((fam === 5) || (fam === 6)) ? 3 : ((t === 2) ? (hMix & 1) : 0)), "attackEdge": ((fam === 2) ? (2 + (hMix & 1)) : clampIntV3(((arc.cf === 3) ? (2 + (hMix & 1)) : (1 + ((((hMix) >>> 0) >>> (2)) & 1))), 0, 3)), "harmTilt": clampIntV3((arc.wrm + (((((((hMix) >>> 0) >>> (4)) & 1) === 1) && (t === 2)) ? 1 : 0)), 0, 3), "nttRoomEnable": (((t === 2) && (((fam === 3) || (fam === 5)) || (fam === 7))) ? 1 : baseFs.nttRoomEnable) };
              var candVf = { "evenOddMode": clampIntV3(arc.eo, 1, 3), "combFocus": clampIntV3(((((arc.cf + ((((hMix) >>> 0) >>> (6)) & 1)) % 4) === 0) ? 1 : arc.cf), 0, 3), "harmonicDecay": clampIntV3(arc.hd, 0, 3), "scoopCenter": ((t === 1) ? ((((((hMix) >>> 0) >>> (8)) & 1) !== 0) ? 2 : 1) : arc.sc), "scoopDepth": arc.sd, "eqTilt": arc.tilt };
              var candRa = { "tuningMode": baseRa.tuningMode, "preampGain": (isCleanGtr ? baseRa.preampGain : clampIntV3((baseRa.preampGain + ((t === 1) ? 0 : ((t === 3) ? 1 : (-1)))), 3, 6)), "midContour": ((t === 1) ? 0 : ((t === 3) ? 3 : 2)), "cabMicAxis": (isCleanGtr ? 3 : ((t === 1) ? 1 : ((t === 2) ? 2 : 0))), "phraseIdx": baseRa.phraseIdx, "tapPoint": baseRa.tapPoint };
              var snapped = snapToAcousticCorridor({ "raSpec": candRa, "fsSpec": candFs, "vfSpec": candVf, "rsSpec": baseRs, "engineMode": eng, "selectedTap": useTap });
              var ab = snapped.afterBands;
              var tb = corr.targetBps4;
              var l1Dist = (((Math.abs((ab[0] - tb[0])) + Math.abs((ab[1] - tb[1]))) + Math.abs((ab[2] - tb[2]))) + Math.abs((ab[3] - tb[3])));
              var fitPermil = clampIntV3((1000 - cleanZero(Math.trunc((l1Dist) / 12))), 120, 999);
              if ((fitPermil > bestScore)) {
                bestScore = fitPermil;
                bestIdx = t;
              }
              takes.push({ "takeIdx": t, "tag": arc.tag, "label": (((("Take " + arc.tag) + " (") + arc.role) + ")"), "fitPermil": fitPermil, "isWinner": 0, "engineMode": eng, "selectedTap": useTap, "raCode12": snapped.raCode12, "patchHex": snapped.patchHex, "raSpec": snapped.raSpec, "fsCode12": snapped.fsCode12, "fsPatchHex": snapped.fsPatchHex, "fsSpec": snapped.fsSpec, "vfCode12": snapped.vfCode12, "vfPatchHex": snapped.vfPatchHex, "vfSpec": snapped.vfSpec, "bandBps4": snapped.afterBands, "h2Permil": snapped.afterH2Permil });
            }
            if (takes[bestIdx]) {
              takes[bestIdx].isWinner = 1;
            }
            return { "nextSeedU32": ((seed) >>> 0), "winnerIdx": bestIdx, "corridorLabel": corr.label, "takes": takes };
          }
          function buildBaselineSnapshot(id, title, specIn) {
            /* @dqf:L2811 [= MESH] */
            var res = renderRung1PhraseInt24(specIn);
            var t3 = res.tap3Telem;
            return { "id": String((id || "baseline_rung1")), "rung": 1, "epochId": "STUDIO_V4_REF_2026_12", "title": String((title || res.phraseLabel)), "ra1Code12": res.code, "patchHex": res.patchHex, "tuningLabel": res.tuningLabel, "phraseLabel": res.phraseLabel, "peak24": t3.peak24, "rms24": t3.rms24, "crestPermil": t3.crestPermil, "headroomBps": t3.headroomBps, "bandBps4": copyIntArray(t3.bandBps4), "fnv32Hex": t3.fnv32Hex, "chiralTag16": t3.chiralTag16 };
          }
          function getFactoryBaselines(frameIn) {
            /* @dqf:L2835 [= MESH] */
            if (RA_RUNTIME_STATE.cachedFactoryBaselines) {
              return RA_RUNTIME_STATE.cachedFactoryBaselines;
            }
            var list = [];
            for (var i = 0; i < 3; i++) {
              var p = RA1_PRESETS[i];
              list.push(buildBaselineSnapshot(p.id, p.title, p.spec));
            }
            RA_RUNTIME_STATE.cachedFactoryBaselines = list;
            return list;
          }
          function diffAgainstBaseline(currentTelem, baselineEntry) {
            /* @dqf:L2850 [= MESH] */
            var cur = (currentTelem || { "peak24": 0, "rms24": 0, "headroomBps": 0, "bandBps4": [5858, 2426, 1005, 711], "fnv32Hex": "" });
            var base = (baselineEntry || cur);
            var bb = (base.bandBps4 || [5858, 2426, 1005, 711]);
            var cb = (cur.bandBps4 || [5858, 2426, 1005, 711]);
            return { "exactPcmMatch": ((cur.fnv32Hex === base.fnv32Hex) ? 1 : 0), "deltaPeak24": cleanZero((cur.peak24 - base.peak24)), "deltaRms24": cleanZero((cur.rms24 - base.rms24)), "deltaHeadroomBps": cleanZero((cur.headroomBps - base.headroomBps)), "deltaBandBps4": [cleanZero((cb[0] - bb[0])), cleanZero((cb[1] - bb[1])), cleanZero((cb[2] - bb[2])), cleanZero((cb[3] - bb[3]))] };
          }
          MODAL1024_WOUND_V = buildSpliceModalTable1024Ra(32, false, 1024);
          MODAL1024_MID_V = buildSpliceModalTable1024Ra(22, false, 1120);
          MODAL1024_PLAIN_V = buildSpliceModalTable1024Ra(14, false, 1280);
          MODAL1024_ORTHO_H = buildSpliceModalTable1024Ra(20, true, 1024);
          var outerWood = new Int16Array(128);
          for (var i = 0; i < 128; i++) {
            var xm1 = ((i > 0) ? CAB128_MCONE_BLEND_Q14[(i - 1)] : 0);
            var x0 = CAB128_MCONE_BLEND_Q14[i];
            var xp1 = (((i + 1) < 128) ? CAB128_MCONE_BLEND_Q14[(i + 1)] : 0);
            outerWood[i] = cleanZero(Math.trunc((((xm1 + (2 * x0)) + xp1)) / 4));
          }
          var tapsList = [CAB128_MCONE_BLEND_Q14, CAB128_CAP_DYNAMIC_Q14, outerWood, CAB128_OPEN_ALNICO_Q14, CAB128_OVERSIZED_400W_Q14, CAB128_OVERSIZED_HEAVY_Q14];
          RA_RUNTIME_STATE.cabTaps4 = tapsList;
          var z2Ops = z2Port.ops;
          var refE = 0;
          for (var k = 0; k < 128; k++) {
            refE = (refE + (CAB128_MCONE_BLEND_Q14[k] * CAB128_MCONE_BLEND_Q14[k]));
          }
          var refRms = Math.max(1, z2Ops.isqrt53(refE));
          var divs = new Int32Array(6);
          for (var c = 0; c < 6; c++) {
            var taps = tapsList[c];
            var e = 0;
            for (var ti = 0; ti < 128; ti++) {
              e = (e + (taps[ti] * taps[ti]));
            }
            var curRms = Math.max(1, z2Ops.isqrt53(e));
            var scaleNorm = 9600;
            divs[c] = Math.max(2048, truncDivV3((scaleNorm * curRms), refRms));
          }
          CAB_NORM_DIVS_4 = divs;
          function verifyCompiledBrick() {
            var dChamber_cabChamber = chamber_cabChamber.stepBusFwd([54794158, 54794158]);
            var bChamber_cabChamber = chamber_cabChamber.stepBusRev(dChamber_cabChamber);
            if (!DQF.deepEq(bChamber_cabChamber, [54794158, 54794158])) return false;
            var threwFuse_cabChamber = false;
            try { chamber_cabChamber.stepBusFwd([4294967295, 54794158]); } catch (ef) { threwFuse_cabChamber = ef instanceof RangeError; }
            if (!threwFuse_cabChamber || chamber_cabChamber.inspectBus().tripped !== 1) return false;
            var dChamber_svfChamberRa = chamber_svfChamberRa.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_svfChamberRa = chamber_svfChamberRa.stepBusRev(dChamber_svfChamberRa);
            if (!DQF.deepEq(bChamber_svfChamberRa, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_svfChamberRa = false;
            try { chamber_svfChamberRa.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_svfChamberRa = ef instanceof RangeError; }
            if (!threwFuse_svfChamberRa || chamber_svfChamberRa.inspectBus().tripped !== 1) return false;
            if (!rawRA1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeRA1Strict(94208); },
              function () { decodeRA1Strict((90112 * 2 + 1) / 2); },
              function () { decodeRA1Strict(-1 * 0); },
              function () { unpackAndHealRA1Strict("ZZ900000000"); },
              function () { encodeRA1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var a0 = 1048576;
            var stQ = [(2 * a0), 0, 0, 0];
            var targetNormA = ((4 * a0) * a0);
            for (var qStep = 0; qStep < 4096; qStep++) {
              stepP0QuadratureInto(stQ);
              var nA = ((((stQ[0] * stQ[0]) + ((2 * stQ[1]) * stQ[1])) + (stQ[2] * stQ[2])) + ((2 * stQ[3]) * stQ[3]));
              var nB = (2 * ((stQ[0] * stQ[1]) + (stQ[2] * stQ[3])));
              if (!(((nA === targetNormA) && (nB === 0)))) return false;
            }
            var remTest = new Int32Array(1);
            var seedPhi = 2166136261;
            var prngOps = prngPort.ops;
            for (var pStep = 0; pStep < 1024; pStep++) {
              seedPhi = prngPort.stepFwd(seedPhi);
              var rawWide = (((prngOps.mixU32(seedPhi) - 2147483648) * 16384) + (pStep - 512));
              var prevR = remTest[0];
              var qOut = phiCarryDivInto(rawWide, 1024, remTest, 0);
              if (!((((qOut * 1024) + remTest[0]) === (rawWide + prevR)))) return false;
              if (!(((remTest[0] >= 0) && (remTest[0] < 1024)))) return false;
            }
            var bWall = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 48000);
            var bChug = renderRung1PhraseInt24(RA1_PRESETS[1].spec, 48000);
            if (!(((bWall.tap3Telem.peak24 >= 600000) && (bWall.tap3Telem.peak24 <= 6500000)))) return false;
            if (!(((bChug.tap3Telem.peak24 >= 600000) && (bChug.tap3Telem.peak24 <= 6500000)))) return false;
            var s3 = bWall.tap3Telem.bandBps4;
            if (!(((((s3[0] + s3[1]) + s3[2]) + s3[3]) === 10000))) return false;
            if (!((((s3[2] >= 2400) && (s3[3] >= 180)) && (s3[3] <= 1350)))) return false;
            var c0 = renderRung1PhraseInt24({ "tuningMode": 0, "preampGain": 5, "midContour": 0, "cabMicAxis": 0, "phraseIdx": 1, "tapPoint": 0 }, 48000);
            var ratioPermil = truncDivV3((c0.tap2Telem.rms24 * 1000), Math.max(1, bWall.tap2Telem.rms24));
            if (!(((ratioPermil >= 650) && (ratioPermil <= 1350)))) return false;
            if (!(((bWall.tap1StringPcm[0] === 0) && (bWall.tap1StringPcm[(bWall.tap1StringPcm.length - 1)] === 0)))) return false;
            if (!(((bWall.tap2TubePcm[0] === 0) && (bWall.tap2TubePcm[(bWall.tap2TubePcm.length - 1)] === 0)))) return false;
            if (!(((bWall.tap3CabPcm[0] === 0) && (bWall.tap3CabPcm[(bWall.tap3CabPcm.length - 1)] === 0)))) return false;
            var snap = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 48000).tap3Telem;
            var diff0 = diffAgainstBaseline(bWall.tap3Telem, snap);
            if (!((((diff0.exactPcmMatch === 1) && (diff0.deltaPeak24 === 0)) && (diff0.deltaRms24 === 0)))) return false;
            var wgEb = renderPhysicalGuitarEventInt24([778], 9600, { "isClean": true });
            var fsEb = fsPort.ops.renderFourierGuitarEventInt24([778], 9600, { "isClean": true });
            var checks = [wgEb, fsEb];
            var z2Ops = z2Port.ops;
            for (var ci = 0; ci < checks.length; ci++) {
              var arr = checks[ci];
              var r1 = 0;
              var i1 = 0;
              var r2 = 0;
              var i2 = 0;
              for (var n = 2400; n < 7200; n++) {
                var ph1 = (cleanZero(Math.trunc((((n * 778) * 16384)) / 480000)) & 16383);
                var ph2 = ((ph1 * 2) & 16383);
                var smp = cleanZero(Math.trunc((arr[n]) / 256));
                r1 = (r1 + (smp * sin16384Q14Ra(((ph1 + 4096) & 16383))));
                i1 = (i1 + (smp * sin16384Q14Ra(ph1)));
                r2 = (r2 + (smp * sin16384Q14Ra(((ph2 + 4096) & 16383))));
                i2 = (i2 + (smp * sin16384Q14Ra(ph2)));
              }
              var m1 = z2Ops.isqrt53(((cleanZero(Math.trunc((r1) / 65536)) * cleanZero(Math.trunc((r1) / 65536))) + (cleanZero(Math.trunc((i1) / 65536)) * cleanZero(Math.trunc((i1) / 65536)))));
              var m2 = z2Ops.isqrt53(((cleanZero(Math.trunc((r2) / 65536)) * cleanZero(Math.trunc((r2) / 65536))) + (cleanZero(Math.trunc((i2) / 65536)) * cleanZero(Math.trunc((i2) / 65536)))));
              if (!(((m1 >= 50) && (truncDivV3((m2 * 1000), m1) >= 350)))) return false;
            }
            var bFourier = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 24000, { "engineMode": 1 });
            var bHybrid = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 24000, { "engineMode": 2 });
            if (!(((bFourier.tap3Telem.peak24 >= 600000) && (bFourier.tap3Telem.peak24 <= 6500000)))) return false;
            if (!(((bHybrid.tap3Telem.peak24 >= 600000) && (bHybrid.tap3Telem.peak24 <= 6500000)))) return false;
            if (!(((((bFourier.tap3Telem.bandBps4[0] + bFourier.tap3Telem.bandBps4[1]) + bFourier.tap3Telem.bandBps4[2]) + bFourier.tap3Telem.bandBps4[3]) === 10000))) return false;
            var extremeSnap = snapToAcousticCorridor({ "raSpec": { "tuningMode": 0, "preampGain": 7, "midContour": 0, "cabMicAxis": 1, "phraseIdx": 1, "tapPoint": 0 }, "fsSpec": { "voiceFamily": 0, "bwSpread": 0, "stiffnessMode": 0, "attackEdge": 3, "harmTilt": 0, "nttRoomEnable": 0 }, "vfSpec": { "evenOddMode": 0, "combFocus": 0, "harmonicDecay": 1, "scoopCenter": 2, "scoopDepth": 3, "eqTilt": 0 }, "engineMode": 1, "selectedTap": 3 });
            if (!(((extremeSnap && (extremeSnap.afterH2Permil >= 350)) && (extremeSnap.afterBands[3] <= 780)))) return false;
            var tour4 = evolveVoiceFoundryTakes4({ "engineMode": 1, "selectedTap": 3 }, 2654435769);
            if (!(((tour4 && Array.isArray(tour4.takes)) && (tour4.takes.length === 4)))) return false;
            var ovHotRes = renderRung1PhraseInt24(90112, 2400, { "engineMode": 4, "ovCode12": 120506, "vfSpec": { "evenOddMode": 1, "combFocus": 1, "harmonicDecay": 1, "scoopCenter": 1, "scoopDepth": 0, "eqTilt": 0 } });
            for (var ohI = 0; ohI < ovHotRes.tap3CabPcm.length; ohI++) {
              if (!(((ovHotRes.stereoPcmL[ohI] + ovHotRes.stereoPcmR[ohI]) === (2 * ovHotRes.tap3CabPcm[ohI])))) return false;
            }
            if ((svPort && svPort.stepFwd)) {
              var svBassRes = renderIdealBassSvtInt24([550], 240, { "svCode12": 344709, "velQ10": 960 });
              if (!(((svBassRes.peak > 200000) && (svBassRes.peak <= FULL_SCALE_24)))) return false;
              var svZeroCross = 0;
              var svPrevSgn = 0;
              for (var svZi = 512; svZi < svBassRes.pcmL.length; svZi++) {
                var svCur = svBassRes.pcmL[svZi];
                var svSgn = ((svCur > 0) ? 1 : ((svCur < 0) ? (-1) : 0));
                if ((svSgn !== 0)) {
                  if (((svPrevSgn !== 0) && (svSgn !== svPrevSgn))) {
                    svZeroCross = (svZeroCross + 1);
                  }
                  svPrevSgn = svSgn;
                }
              }
              if (!((svZeroCross >= 10))) return false;
            }
            var rsCodeDefault = rsPort.ops.encodeRs12(rsPort.ops.RS_PRESETS_6[0].spec);
            var txCodeHeavy4x = txPort.ops.encodeTx12(txPort.ops.TX_PRESETS_4[1].spec);
            var rsDirect = renderIdealGuitarMikedInt24([778, 1167, 1556], 240, { "gtrSourceMode": 3, "rsCode12": rsCodeDefault });
            var rsTxSub = renderIdealGuitarMikedInt24([778, 1167, 1556], 240, { "gtrSourceMode": 3, "rsCode12": rsCodeDefault, "txCode12": txCodeHeavy4x });
            if (!(((rsDirect.peak >= 200000) && (rsDirect.peak <= 6500000)))) return false;
            if (!(((rsTxSub.peak >= 200000) && (rsTxSub.peak <= 6500000)))) return false;
            var txDiffCnt = 0;
            for (var tdi = 0; tdi < rsDirect.pcmL.length; tdi++) {
              if ((rsDirect.pcmL[tdi] !== rsTxSub.pcmL[tdi])) {
                txDiffCnt = (txDiffCnt + 1);
              }
            }
            if (!((txDiffCnt >= 128))) return false;
            var svtBb1 = renderIdealBassSvtInt24([588], 270, { "gainBps": 8500 });
            var svtF2 = renderIdealBassSvtInt24([882], 270, { "gainBps": 8500 });
            var svtHold = renderIdealBassSvtInt24([588], 1600, { "gainBps": 8500 });
            var telBb1 = measureTapTelemetryInt24(svtBb1.pcmL);
            var telF2 = measureTapTelemetryInt24(svtF2.pcmL);
            var telHold = measureTapTelemetryInt24(svtHold.pcmL);
            var svtPitchRatio = truncDivV3((telF2.rms24 * 1000), Math.max(1, telBb1.rms24));
            var svtHoldRatio = truncDivV3((telHold.rms24 * 1000), Math.max(1, telBb1.rms24));
            if (!((((svtPitchRatio >= 780) && (svtPitchRatio <= 1280)) && (svtHoldRatio >= 720)))) return false;
            var v30Wall = renderIdealGuitarMikedInt24([1470, 2205, 2940], 420, { "topology": 2, "ampVoicing": 1, "driveIdx": 7, "midFocus": 3, "cabBody": 3, "sustainComp": 2 });
            var telV30 = measureTapTelemetryInt24(v30Wall.pcmL);
            if (!(((telV30.bandBps4[3] >= 550) && ((telV30.bandBps4[0] + telV30.bandBps4[1]) >= 4000)))) return false;
            var wEarlyAbs = 0;
            var wLateAbs = 0;
            for (var wi1 = 960; wi1 < 8640; wi1++) {
              wEarlyAbs = (wEarlyAbs + Math.abs(v30Wall.pcmL[wi1]));
            }
            for (var wi2 = 9600; wi2 < 17280; wi2++) {
              wLateAbs = (wLateAbs + Math.abs(v30Wall.pcmL[wi2]));
            }
            if (!(((wLateAbs * 100) >= (wEarlyAbs * 68)))) return false;
            var wgNoVib = renderPhysicalGuitarEventInt24([2940], 26000, { "musicLabPick": true, "isClean": true, "allowVibrato": false });
            var wgWithVib = renderPhysicalGuitarEventInt24([2940], 26000, { "musicLabPick": true, "isClean": true, "allowVibrato": true });
            var vibDiffCnt = 0;
            for (var vdi = 16000; vdi < 25000; vdi++) {
              if ((wgNoVib[vdi] !== wgWithVib[vdi])) {
                vibDiffCnt = (vibDiffCnt + 1);
              }
            }
            if (!((vibDiffCnt >= 1024))) return false;
            var dtL = renderIdealGuitarMikedInt24([1470, 2205, 2940], 1100, { "topology": 2, "ampVoicing": 1, "driveIdx": 7, "panBias": (-1) });
            var dtR = renderIdealGuitarMikedInt24([1470, 2205, 2940], 1100, { "topology": 2, "ampVoicing": 1, "driveIdx": 7, "panBias": 1 });
            var dtDiffCnt = 0;
            for (var dti = 2400; dti < 24000; dti++) {
              if ((dtL.pcmL[dti] !== dtR.pcmR[dti])) {
                dtDiffCnt = (dtDiffCnt + 1);
              }
            }
            if (!((dtDiffCnt >= 4000))) return false;
            var cMinPm = 2000;
            var cMaxPm = (-2000);
            for (var cw = 0; cw < 4; cw++) {
              var cw0 = (4800 + (cw * 9600));
              var dotSh = 0;
              var eLSh = 1;
              var eRSh = 1;
              for (var ci = cw0; ci < (cw0 + 9600); ci += 2) {
                var aL = cleanZero(Math.trunc((dtL.pcmL[ci]) / 512));
                var aR = cleanZero(Math.trunc((dtR.pcmR[ci]) / 512));
                dotSh = (dotSh + (aL * aR));
                eLSh = (eLSh + (aL * aL));
                eRSh = (eRSh + (aR * aR));
              }
              var denomSh = Math.max(1, (z2Ops.isqrt53(eLSh) * z2Ops.isqrt53(eRSh)));
              var cPm = truncDivV3((dotSh * 1000), denomSh);
              if ((cPm < cMinPm)) {
                cMinPm = cPm;
              }
              if ((cPm > cMaxPm)) {
                cMaxPm = cPm;
              }
            }
            if (!(((cMaxPm - cMinPm) <= 180))) return false;
            var raSvfSt = new Int32Array(6);
            var raSvfBlk = new Int32Array(8);
            var raXHist = new Int32Array(16);
            var raHpHist = new Int32Array(16);
            for (var rsi = 0; rsi < 16; rsi++) {
              var rxIn = (((rsi * 31337) % 1200001) - 600000);
              raXHist[rsi] = rxIn;
              stepRaSvfChamberInto(rxIn, raSvfSt, raSvfBlk, 118, 460);
              raHpHist[rsi] = raSvfSt[5];
            }
            for (var rri = 0; rri < 16; rri++) {
              var rIdx = (15 - rri);
              var rxRec = stepRaSvfChamberRevInto(raHpHist[rIdx], raSvfSt, raSvfBlk, 118, 460);
              if (!((rxRec === raXHist[rIdx]))) return false;
            }
            if (!((((((raSvfSt[0] === 0) && (raSvfSt[1] === 0)) && (raSvfSt[2] === 0)) && (raSvfSt[3] === 0)) && (raSvfSt[4] === 0)))) return false;
            if ((ovPort && ovPort.stepFwd)) {
              var ovMonoCode = ovPort.encode({ "stackTopology": 1, "bodyRecoil": 2, "biteMoon": 3, "primeGear": 1, "l12Cushion": 2, "stereoField": 0 });
              var ovWideCode = ovPort.encode({ "stackTopology": 1, "bodyRecoil": 2, "biteMoon": 3, "primeGear": 1, "l12Cushion": 2, "stereoField": 2 });
              var ovCenter = renderIdealGuitarMikedInt24([1470, 2205, 2940], 180, { "gtrSourceMode": 4, "ovCode12": ovWideCode, "panBias": 0, "ampVoicing": 1, "driveIdx": 7 });
              var ovMikedL = renderIdealGuitarMikedInt24([1470, 2205, 2940], 220, { "gtrSourceMode": 4, "ovCode12": ovWideCode, "panBias": (-1), "ampVoicing": 1, "driveIdx": 7 });
              var ovMonoL = renderIdealGuitarMikedInt24([1470, 2205, 2940], 220, { "gtrSourceMode": 4, "ovCode12": ovMonoCode, "panBias": (-1), "ampVoicing": 1, "driveIdx": 7 });
              var ovMikedR = renderIdealGuitarMikedInt24([1470, 2205, 2940], 220, { "gtrSourceMode": 4, "ovCode12": ovWideCode, "panBias": 1, "ampVoicing": 1, "driveIdx": 7 });
              if (!(((ovCenter.peak >= 200000) && (ovCenter.peak <= FULL_SCALE_24)))) return false;
              if (!(((ovMikedL.peak >= 200000) && (ovMikedL.peak <= FULL_SCALE_24)))) return false;
              if (!(((ovMikedR.peak >= 200000) && (ovMikedR.peak <= FULL_SCALE_24)))) return false;
              var centerSideDiff = 0;
              for (var csi = 0; csi < ovCenter.pcmL.length; csi++) {
                if (!((((ovCenter.pcmL[csi] + ovCenter.pcmR[csi]) & 1) === 0))) return false;
                if ((ovCenter.pcmL[csi] !== ovCenter.pcmR[csi])) {
                  centerSideDiff = (centerSideDiff + 1);
                }
              }
              if (!((centerSideDiff >= 256))) return false;
              var pannedGalDiff = 0;
              for (var pgi = 0; pgi < ovMikedL.pcmR.length; pgi++) {
                if ((ovMikedL.pcmR[pgi] !== ovMonoL.pcmR[pgi])) {
                  pannedGalDiff = (pannedGalDiff + 1);
                }
              }
              if (!((pannedGalDiff >= 256))) return false;
              var laneBank6 = [null, null, null, null, null, null];
              for (var rsk = 0; rsk < 8; rsk++) {
                var rsHit = renderIdealGuitarMikedInt24([1470, 2205, 2940], 90, { "gtrSourceMode": 4, "ovCode12": ovWideCode, "panBias": 0, "ovLanes": laneBank6, "stringGroup": 0 });
                if (!(((rsHit.peak >= 100000) && (rsHit.peak <= FULL_SCALE_24)))) return false;
              }
              var ovV4 = renderRung1PhraseInt24(RA1_PRESETS[0].spec, 24000, { "engineMode": 4, "ovCode12": ovWideCode });
              if (!((((ovV4.tap1Telem.peak24 >= 100000) && (ovV4.tap3Telem.peak24 >= 200000)) && (ovV4.tap3Telem.peak24 <= 6500000)))) return false;
            }
            return true;
          }
          var _opsObj = {
            chamber_cabChamber: chamber_cabChamber,
            chamber_svfChamberRa: chamber_svfChamberRa,
            TUNING_LABELS_4: TUNING_LABELS_4,
            REF_TARGET_ISOLATED_GUITAR_BPS4: REF_TARGET_ISOLATED_GUITAR_BPS4,
            REF_TARGET_FULL_QUARTET_BPS4: REF_TARGET_FULL_QUARTET_BPS4,
            SPLICE_DRY_GTR_HARM32_Q14: SPLICE_DRY_GTR_HARM32_Q14,
            SPLICE_BASE_VOICES_6: SPLICE_BASE_VOICES_6,
            CAB128_OVERSIZED_400W_Q14: CAB128_OVERSIZED_400W_Q14,
            CAB128_OVERSIZED_HEAVY_Q14: CAB128_OVERSIZED_HEAVY_Q14,
            CAB_NORM_DIVS_4: CAB_NORM_DIVS_4,
            RA1_BASE: 90112,
            RA1_SPAN: 4096,
            DATUM_CODE: encodeRA1Strict(RA1_PRESETS[0].spec),
            PRESETS: RA1_PRESETS,
            packPatchHex: packRA1HexStrict,
            unpackAndHealPatchHex: unpackAndHealRA1Strict,
            getPresetById: rawRA1Codec.getPresetById,
            RA_PRESETS_4: RA1_PRESETS,
            encodeRa12: encodeRa12,
            decodeRa12: decodeRa12,
            phiCarryDivInto: phiCarryDivInto,
            stepP0QuadratureInto: stepP0QuadratureInto,
            renderP0CarrierInt24: renderP0CarrierInt24,
            stringFretTenths: stringFretTenths,
            buildDiagnosticPhraseEvents: buildDiagnosticPhraseEvents,
            renderPhysicalGuitarEventInt24: renderPhysicalGuitarEventInt24,
            processTap2El34PreampInt24: processTap2El34PreampInt24,
            processTap3CabinetInt24: processTap3CabinetInt24,
            measureTapTelemetryInt24: measureTapTelemetryInt24,
            renderIdealGuitarMikedInt24: renderIdealGuitarMikedInt24,
            encodeDualMicMidSideInt24: encodeDualMicMidSideInt24,
            decodeDualMicMidSideInt24: decodeDualMicMidSideInt24,
            renderIdealBassSvtInt24: renderIdealBassSvtInt24,
            renderRung1PhraseInt24: renderRung1PhraseInt24,
            getAcousticCorridorForFamily: getAcousticCorridorForFamily,
            snapToAcousticCorridor: snapToAcousticCorridor,
            evolveVoiceFoundryTakes4: evolveVoiceFoundryTakes4,
            buildBaselineSnapshot: buildBaselineSnapshot,
            getFactoryBaselines: getFactoryBaselines,
            diffAgainstBaseline: diffAgainstBaseline
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeRA1Strict,
            decode: decodeRA1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_ref_amp);
    })();

    return DQF;
  }

  install_music_ref_amp._dqfInstallId = "install_music_ref_amp";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_ref_amp);
  }
  if (root && root.DQF) {
    root.DQF.install_music_ref_amp = install_music_ref_amp;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_ref_amp: install_music_ref_amp };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
