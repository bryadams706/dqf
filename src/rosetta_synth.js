/* @dqf-generated-from src/dqf/rosetta_synth.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/rosetta_synth.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/rosetta_synth.cart.dqf
 * Bricks (1): dqf.rosetta_synth
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_rosetta_synth(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0175462:ADAB:124:31581";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var euclidModV3 = _v3.euclidModV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;
    var assertOrbitalPort = DQF.assertOrbitalPort;

    (function registerCartridgeScope_0() {
      var RS1_PRESETS = [
      {
            "id": "rs_hyper_wall_90s",
            "title": "90s Hyper-Guitar Wall (S27 String + L12 Cushion)",
            "label": "90s Hyper-Guitar Wall (S27 String + L12 Cushion)",
            "spec": {
                  "seedKind": 0,
                  "hyperVoicing": 0,
                  "snapBloom": 2,
                  "l12DriveBand": 2,
                  "resonatorBody": 1,
                  "galoisStereo": 1
            }
      },
      {
            "id": "rs_liquid_singing_lead",
            "title": "Liquid Octave-Bloom Singing Lead (S27 + S38)",
            "label": "Liquid Octave-Bloom Singing Lead (S27 + S38)",
            "spec": {
                  "seedKind": 0,
                  "hyperVoicing": 1,
                  "snapBloom": 2,
                  "l12DriveBand": 3,
                  "resonatorBody": 3,
                  "galoisStereo": 2
            }
      },
      {
            "id": "rs_sub_doom_stack",
            "title": "Sub-Octave Hyper-Stack (1:1 + 1:2 Dual Rotor)",
            "label": "Sub-Octave Hyper-Stack (1:1 + 1:2 Dual Rotor)",
            "spec": {
                  "seedKind": 1,
                  "hyperVoicing": 2,
                  "snapBloom": 3,
                  "l12DriveBand": 3,
                  "resonatorBody": 2,
                  "galoisStereo": 2
            }
      },
      {
            "id": "rs_glassy_clean_bell",
            "title": "Glassy Shimmer Arpeggio Bell (Band 0 Linear)",
            "label": "Glassy Shimmer Arpeggio Bell (Band 0 Linear)",
            "spec": {
                  "seedKind": 0,
                  "hyperVoicing": 3,
                  "snapBloom": 1,
                  "l12DriveBand": 0,
                  "resonatorBody": 0,
                  "galoisStereo": 2
            }
      },
      {
            "id": "rs_elliptic_drum_skin",
            "title": "Vibrating Skin (S27 chi_-8 + P5 Pitch Drop)",
            "label": "Vibrating Skin (S27 chi_-8 + P5 Pitch Drop)",
            "spec": {
                  "seedKind": 2,
                  "hyperVoicing": 0,
                  "snapBloom": 3,
                  "l12DriveBand": 1,
                  "resonatorBody": 1,
                  "galoisStereo": 1
            }
      },
      {
            "id": "rs_word239_bronze_plate",
            "title": "Bronze Plate (S17 Word_239 Quasicrystal Scatter)",
            "label": "Bronze Plate (S17 Word_239 Quasicrystal Scatter)",
            "spec": {
                  "seedKind": 3,
                  "hyperVoicing": 3,
                  "snapBloom": 2,
                  "l12DriveBand": 0,
                  "resonatorBody": 0,
                  "galoisStereo": 3
            }
      }
];
      var RS1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 102400, "max": 106495}, "seedKind": {"kind": "int", "min": 0, "max": 3}, "hyperVoicing": {"kind": "int", "min": 0, "max": 3}, "snapBloom": {"kind": "int", "min": 0, "max": 3}, "l12DriveBand": {"kind": "int", "min": 0, "max": 3}, "resonatorBody": {"kind": "int", "min": 0, "max": 3}, "galoisStereo": {"kind": "int", "min": 0, "max": 3}};
      var RS1_UI_SPEC = {
      "socketKind": "pcm_source_int24",
      "patchPrefix": "RS1",
      "controls": [
            {
                  "key": "seedKind",
                  "label": "Rosetta Physical Seed",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Metal String (S27 chi_4)"
                        ],
                        [
                              1,
                              "1: Hyper-String + 1:2 Sub-Rotor"
                        ],
                        [
                              2,
                              "2: Vibrating Skin (chi_-8 + P5)"
                        ],
                        [
                              3,
                              "3: Bronze Plate (S17 Word_239)"
                        ]
                  ]
            },
            {
                  "key": "hyperVoicing",
                  "label": "Harmonic Voicing",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: 90s Hyper-Wall"
                        ],
                        [
                              1,
                              "1: Liquid Singing Lead"
                        ],
                        [
                              2,
                              "2: Industrial Razor Chug"
                        ],
                        [
                              3,
                              "3: Glassy Shimmer Bell"
                        ]
                  ]
            },
            {
                  "key": "snapBloom",
                  "label": "Pick-to-Bloom Motion",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Steady Organ Hold"
                        ],
                        [
                              1,
                              "1: Gentle Finger Bloom"
                        ],
                        [
                              2,
                              "2: 24 ms Pick Snap -> Bloom"
                        ],
                        [
                              3,
                              "3: Aggressive Whip Attack"
                        ]
                  ]
            },
            {
                  "key": "l12DriveBand",
                  "label": "L12 Cushion Drive Band",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Band 0 Linear Clean"
                        ],
                        [
                              1,
                              "1: Band 1 (6,-4) Edge"
                        ],
                        [
                              2,
                              "2: Band 2 (-1,1) Tube Wall"
                        ],
                        [
                              3,
                              "3: Band 3 Hyper-Fold Sustain"
                        ]
                  ]
            },
            {
                  "key": "resonatorBody",
                  "label": "Symplectic Body Contour",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Open Direct Studio"
                        ],
                        [
                              1,
                              "1: Closed Birch Thump & Silk"
                        ],
                        [
                              2,
                              "2: Scooped Heavy Contour"
                        ],
                        [
                              3,
                              "3: Vocal Mid Focus"
                        ]
                  ]
            },
            {
                  "key": "galoisStereo",
                  "label": "Galois (a, +-b) Stereo",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Mono Center (a, 0)"
                        ],
                        [
                              1,
                              "1: Tight Galois Double"
                        ],
                        [
                              2,
                              "2: Wide Conjugate Wall"
                        ],
                        [
                              3,
                              "3: L10_EXT_QUAD4 Orbit"
                        ]
                  ]
            }
      ],
      "title": "RS1 Native Rosetta 3-Seed Rotor"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.rosetta_synth",
        kind: "duplex",
        requires: ["z2.p0_quadrature", "dqf.synchro_gear_frame", "dqf.prng_weyl", "dqf.music_core", "dqf.osc_rotor", "dqf.env_s20"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Zero-wavetable, zero-FIR native Rosetta 3-Seed hardware synthesizer (RS1 102400..106495, 0 KB LUT): [S27]+[S38] bijective symplectic rotors tuned via dqf.osc_rotor [S36] half-angle isqrt53, Chebyshev-U H1..H16 pick-to-bloom harmonics + 1:2 sub-rotor, [S20] enclosed u27_mul_rail damper, [S34]/[S26] exact rational modes, [L12_EXT_4BAND] 2426/3431/4142 bps cushion, and Line 12 Galois conjugate stereo.",
          in: "12-bit RS1 spec { seedKind: 0..3, hyperVoicing: 0..3, snapBloom: 0..3, l12DriveBand: 0..3, resonatorBody: 0..3, galoisStereo: 0..3 }, RS1 hex, or RS1_ORBIT_STATE on stepFwd/stepRev",
          out: "RS1 Chiral16 1-bit self-healing patch code, receipt-free 0-LSB reversible RS1_ORBIT_STATE, and 48 kHz 24-bit 3-stage native Rosetta audio { tap1Pcm, tap2Pcm, tap3Pcm, pcmL, pcmR }",
          rosettaRef: ["KERNEL", "L01", "L02", "L04", "L10_EXT_QUAD4", "L12", "L12_EXT_4BAND", "S17", "S20", "S26", "S27", "S34", "S36", "S38", "S44", "S50", "S51", "S66", "S73", "S77", "S78", "S88", "S89"],
          patch: {"prefix": "RS1", "base": 102400, "span": 4096, "fields": [["seedKind", 2], ["hyperVoicing", 2], ["snapBloom", 2], ["l12DriveBand", 2], ["resonatorBody", 2], ["galoisStereo", 2]]},
          guards: ["Synthesize all oscillations strictly via [S27]/[S38] bijective 2-integer symplectic rotors tuned from dqf.osc_rotor [S36] isqrt53 half-angles with 0 KB wavetables, 0 FFT twiddle tables, and 0 external FIR tap arrays.", "Execute receipt-free 0-LSB stepRev(stepFwd(s)) === s across the [S27]+[S38] rotor, [S17] full-period 2378/239 quasicrystal ring, and enclosed u27_mul_rail [S20]+[S38] wave chamber.", "Route saturation through [L12_EXT_4BAND] 2426/3431/4142 bps algebraic knees and regulate joint |a| + |b*sqrt(2)| <= 8388607 before Line 12 Galois projection so pcmL + pcmR === 2 * tap3Pcm holds identically."]
        },
        uiSpec: RS1_UI_SPEC,
        datum: function () { return {"frameTag": "RS1_ORBIT_STATE", "wQ20": 10679, "x0Q20": 1048563, "xQ20": 1048563, "yQ20": 0, "dcA": 17, "dcB": -12, "weylK": 17, "wordIdx": 0, "band": 0}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.rs1_wave_chamber` (alias: `waveChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_WAVECHAMBER_R = 54794158;
          var CHAMBER_WAVECHAMBER_MAX = 109588316;
          var CHAMBER_WAVECHAMBER_FUSE = 4294967295;
          function orbFwd_waveChamber_0_cell_damper(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WdcA = bus[inOff + 0];
            var WdcB = bus[inOff + 1];
            var Wamp = bus[inOff + 2];
            if (WdcA === 4294967295 || WdcA > 109588316 || WdcB === 4294967295 || WdcB > 109588316 || Wamp === 4294967295 || Wamp > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            var candNextA = ((((WdcB * 4) + (Wamp * 2)) + Wamp) - ((WdcA * 2) + (R * 4)));
            var candNextB = ((((WdcA * 2) + (R * 2)) + R) - ((WdcB * 2) + (Wamp * 2)));
            if (!((((candNextA >= 0) && (candNextA <= 109588316)) && ((candNextB >= 0) && (candNextB <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            var _o0 = ((((WdcB * 4) + (Wamp * 2)) + Wamp) - ((WdcA * 2) + (R * 4)));
            var _o1 = ((((WdcA * 2) + (R * 2)) + R) - ((WdcB * 2) + (Wamp * 2)));
            var _o2 = Wamp;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            return true;
          }
          function orbRev_waveChamber_0_cell_damper(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WnextA = bus[outOff + 0];
            var WnextB = bus[outOff + 1];
            var WampOut = bus[outOff + 2];
            if (WnextA === 4294967295 || WnextA > 109588316 || WnextB === 4294967295 || WnextB > 109588316 || WampOut === 4294967295 || WampOut > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            var numA = (((WnextA + (WnextB * 2)) + WampOut) - (R * 2));
            var numB = (((WnextA + WnextB) + R) - WampOut);
            if (!(((((((((WnextA & 1) ^ (R & 1)) === ((WampOut & 1) ^ (R & 1))) && (((WnextB & 1) ^ (R & 1)) === 0)) && (numA >= 0)) && (numB >= 0)) && ((cleanZero((numA) >> 1) >= 0) && (cleanZero((numA) >> 1) <= 109588316))) && ((cleanZero((numB) >> 1) >= 0) && (cleanZero((numB) >> 1) <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            var _i0 = cleanZero(((((WnextA + (WnextB * 2)) + WampOut) - (R * 2))) >> 1);
            var _i1 = cleanZero(((((WnextA + WnextB) + R) - WampOut)) >> 1);
            var _i2 = WampOut;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            return true;
          }
          function latchTailFuseFwd_waveChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 3; k++) bus[3 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_waveChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 3; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_waveChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 3) {
              throw new RangeError("dqf.rosetta_synth.waveChamber.stepBusFwd: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.rosetta_synth.waveChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_waveChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.waveChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_waveChamber_0_cell_damper(bus, 0, 3)) {
              latchTailFuseFwd_waveChamber(ch, 1);
              throw new RangeError("dqf.rosetta_synth.waveChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage cell_damper (OP_FWD).");
            }
            return [bus[3], bus[4], bus[5]];
          }
      
          function stepBusRev_waveChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 3) {
              throw new RangeError("dqf.rosetta_synth.waveChamber.stepBusRev: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.rosetta_synth.waveChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_waveChamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.waveChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[3 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_waveChamber_0_cell_damper(bus, 3, 0)) {
              latchHeadFuseRev_waveChamber(ch, 0);
              throw new RangeError("dqf.rosetta_synth.waveChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage cell_damper (OP_REV).");
            }
            return [bus[0], bus[1], bus[2]];
          }
      
          function stepSignedFwd_waveChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 3) {
              throw new RangeError("dqf.rosetta_synth.waveChamber.stepSignedFwd: expected 3-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.rosetta_synth.waveChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_waveChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.waveChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_waveChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 3; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_waveChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 3) {
              throw new RangeError("dqf.rosetta_synth.waveChamber.stepSignedRev: expected 3-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.rosetta_synth.waveChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_waveChamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.waveChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_waveChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 3; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_waveChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.rosetta_synth.waveChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.rosetta_synth.waveChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 3 || outBuf.length < nf * 3) {
              throw new RangeError("dqf.rosetta_synth.waveChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.rosetta_synth.waveChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totIn = nf * 3;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_waveChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.waveChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 3;
              for (var i = 0; i < 3; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_waveChamber_0_cell_damper(bus, 0, 3)) {
                latchTailFuseFwd_waveChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.waveChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage cell_damper (frame " + f + ").");
              }
              var bOut = f * 3;
              for (var j = 0; j < 3; j++) outBuf[bOut + j] = cleanZero(bus[3 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_waveChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.rosetta_synth.waveChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.rosetta_synth.waveChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 3 || inBuf.length < nf * 3) {
              throw new RangeError("dqf.rosetta_synth.waveChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.rosetta_synth.waveChamber.stepBlockRev: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totOut = nf * 3;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_waveChamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.waveChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 3;
              for (var i = 0; i < 3; i++) bus[3 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_waveChamber_0_cell_damper(bus, 3, 0)) {
                latchHeadFuseRev_waveChamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.waveChamber.stepBlockRev: [!] BREAKER fuse tripped at stage cell_damper (frame " + f + ").");
              }
              var bIn = f * 3;
              for (var j = 0; j < 3; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_waveChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.rs1_wave_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158))] },
            { stage: "cell_damper", raw: [bus[3], bus[4], bus[5]], delta: [(bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158))] }
              ]
            };
          }
      
          function createChamber_waveChamber() {
            var bus = new Uint32Array(6);
            for (var bi = 0; bi < 6; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_waveChamber,
              stepBusRev: pubStepBusRev_waveChamber,
              stepSignedFwd: pubStepSignedFwd_waveChamber,
              stepSignedRev: pubStepSignedRev_waveChamber,
              stepBlockFwd: pubStepBlockFwd_waveChamber,
              stepBlockRev: pubStepBlockRev_waveChamber,
              inspectBus: pubInspectBus_waveChamber
            };
          }
          function pubStepBusFwd_waveChamber(uIn) { return stepBusFwd_waveChamber(chamber_waveChamber, uIn); }
          function pubStepBusRev_waveChamber(uOut) { return stepBusRev_waveChamber(chamber_waveChamber, uOut); }
          function pubStepSignedFwd_waveChamber(sIn) { return stepSignedFwd_waveChamber(chamber_waveChamber, sIn); }
          function pubStepSignedRev_waveChamber(sOut) { return stepSignedRev_waveChamber(chamber_waveChamber, sOut); }
          function pubStepBlockFwd_waveChamber(inB, outB, nf) { return stepBlockFwd_waveChamber(chamber_waveChamber, inB, outB, nf); }
          function pubStepBlockRev_waveChamber(outB, inB, nf) { return stepBlockRev_waveChamber(chamber_waveChamber, outB, inB, nf); }
          function pubInspectBus_waveChamber() { return inspectBus_waveChamber(chamber_waveChamber); }
          var chamber_waveChamber = createChamber_waveChamber();
          // --- Enclosed `BASE` Chamber `dqf.base.rs1_galois_chamber` (alias: `galoisBus`, rail: `u24_pcm_rail`, R=8388607) ---
          var CHAMBER_GALOISBUS_R = 8388607;
          var CHAMBER_GALOISBUS_MAX = 16777214;
          var CHAMBER_GALOISBUS_FUSE = 4294967295;
          function orbFwd_galoisBus_0_bfly(bus, inOff, outOff) {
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
          function orbRev_galoisBus_0_bfly(bus, outOff, inOff) {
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
          function latchTailFuseFwd_galoisBus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 2; k++) bus[2 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_galoisBus(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 2; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_galoisBus(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 2) {
              throw new RangeError("dqf.rosetta_synth.galoisBus.stepBusFwd: expected 2-wire array on u24_pcm_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.rosetta_synth.galoisBus.in[" + i + "]");
              if (v < 0 || v > 16777214) {
                latchTailFuseFwd_galoisBus(ch, 1);
                throw new RangeError("dqf.rosetta_synth.galoisBus: BULKHEAD_IN clamp rejected wire " + v + " outside [0..16777214].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_galoisBus_0_bfly(bus, 0, 2)) {
              latchTailFuseFwd_galoisBus(ch, 1);
              throw new RangeError("dqf.rosetta_synth.galoisBus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_FWD).");
            }
            return [bus[2], bus[3]];
          }
      
          function stepBusRev_galoisBus(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("dqf.rosetta_synth.galoisBus.stepBusRev: expected 2-wire array on u24_pcm_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.rosetta_synth.galoisBus.out[" + i + "]");
              if (v < 0 || v > 16777214) {
                latchHeadFuseRev_galoisBus(ch, 0);
                throw new RangeError("dqf.rosetta_synth.galoisBus: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..16777214].");
              }
              bus[2 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_galoisBus_0_bfly(bus, 2, 0)) {
              latchHeadFuseRev_galoisBus(ch, 0);
              throw new RangeError("dqf.rosetta_synth.galoisBus: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage bfly (OP_REV).");
            }
            return [bus[0], bus[1]];
          }
      
          function stepSignedFwd_galoisBus(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 2) {
              throw new RangeError("dqf.rosetta_synth.galoisBus.stepSignedFwd: expected 2-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.rosetta_synth.galoisBus.signedIn[" + i + "]");
              if (s < -8388607 || s > 8388607) {
                latchTailFuseFwd_galoisBus(ch, 1);
                throw new RangeError("dqf.rosetta_synth.galoisBus: signed input " + s + " exceeds u24_pcm_rail +-R (8388607).");
              }
              uIn.push(s + 8388607);
            }
            var uOut = stepBusFwd_galoisBus(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 2; j++) sOut.push(cleanZero(uOut[j] - 8388607));
            return sOut;
          }
      
          function stepSignedRev_galoisBus(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 2) {
              throw new RangeError("dqf.rosetta_synth.galoisBus.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.rosetta_synth.galoisBus.signedOut[" + i + "]");
              if (s < -8388607 || s > 8388607) {
                latchHeadFuseRev_galoisBus(ch, 0);
                throw new RangeError("dqf.rosetta_synth.galoisBus: signed output " + s + " exceeds u24_pcm_rail +-R (8388607).");
              }
              uOut.push(s + 8388607);
            }
            var uIn = stepBusRev_galoisBus(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 2; j++) sIn.push(cleanZero(uIn[j] - 8388607));
            return sIn;
          }
      
          function stepBlockFwd_galoisBus(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.rosetta_synth.galoisBus.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.rosetta_synth.galoisBus.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 2 || outBuf.length < nf * 2) {
              throw new RangeError("dqf.rosetta_synth.galoisBus.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.rosetta_synth.galoisBus.stepBlockFwd: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totIn = nf * 2;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -8388607 || sv > 8388607) {
                latchTailFuseFwd_galoisBus(ch, 1);
                throw new RangeError("dqf.rosetta_synth.galoisBus.stepBlockFwd: signed sample " + sv + " exceeds u24_pcm_rail +-R (8388607).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 2;
              for (var i = 0; i < 2; i++) bus[i] = inBuf[bIn + i] + 8388607;
              if (!orbFwd_galoisBus_0_bfly(bus, 0, 2)) {
                latchTailFuseFwd_galoisBus(ch, 1);
                throw new RangeError("dqf.rosetta_synth.galoisBus.stepBlockFwd: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[2 + j] - 8388607);
            }
            return nf;
          }
      
          function stepBlockRev_galoisBus(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.rosetta_synth.galoisBus.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.rosetta_synth.galoisBus.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 2) {
              throw new RangeError("dqf.rosetta_synth.galoisBus.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 2 !== 2 && nf > 1) {
              throw new RangeError("dqf.rosetta_synth.galoisBus.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 2).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -8388607 || sv > 8388607) {
                latchHeadFuseRev_galoisBus(ch, 0);
                throw new RangeError("dqf.rosetta_synth.galoisBus.stepBlockRev: signed sample " + sv + " exceeds u24_pcm_rail +-R (8388607).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[2 + i] = outBuf[bOut + i] + 8388607;
              if (!orbRev_galoisBus_0_bfly(bus, 2, 0)) {
                latchHeadFuseRev_galoisBus(ch, 0);
                throw new RangeError("dqf.rosetta_synth.galoisBus.stepBlockRev: [!] BREAKER fuse tripped at stage bfly (frame " + f + ").");
              }
              var bIn = f * 2;
              for (var j = 0; j < 2; j++) inBuf[bIn + j] = cleanZero(bus[j] - 8388607);
            }
            return nf;
          }
      
          function inspectBus_galoisBus(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.rs1_galois_chamber",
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
      
          function createChamber_galoisBus() {
            var bus = new Uint32Array(4);
            for (var bi = 0; bi < 4; bi++) bus[bi] = 8388607;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_galoisBus,
              stepBusRev: pubStepBusRev_galoisBus,
              stepSignedFwd: pubStepSignedFwd_galoisBus,
              stepSignedRev: pubStepSignedRev_galoisBus,
              stepBlockFwd: pubStepBlockFwd_galoisBus,
              stepBlockRev: pubStepBlockRev_galoisBus,
              inspectBus: pubInspectBus_galoisBus
            };
          }
          function pubStepBusFwd_galoisBus(uIn) { return stepBusFwd_galoisBus(chamber_galoisBus, uIn); }
          function pubStepBusRev_galoisBus(uOut) { return stepBusRev_galoisBus(chamber_galoisBus, uOut); }
          function pubStepSignedFwd_galoisBus(sIn) { return stepSignedFwd_galoisBus(chamber_galoisBus, sIn); }
          function pubStepSignedRev_galoisBus(sOut) { return stepSignedRev_galoisBus(chamber_galoisBus, sOut); }
          function pubStepBlockFwd_galoisBus(inB, outB, nf) { return stepBlockFwd_galoisBus(chamber_galoisBus, inB, outB, nf); }
          function pubStepBlockRev_galoisBus(outB, inB, nf) { return stepBlockRev_galoisBus(chamber_galoisBus, outB, inB, nf); }
          function pubInspectBus_galoisBus() { return inspectBus_galoisBus(chamber_galoisBus); }
          var chamber_galoisBus = createChamber_galoisBus();
          // --- Enclosed `BASE` Chamber `dqf.base.rs1_s44_chamber` (alias: `s44Chamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_S44CHAMBER_R = 54794158;
          var CHAMBER_S44CHAMBER_MAX = 109588316;
          var CHAMBER_S44CHAMBER_FUSE = 4294967295;
          function orbFwd_s44Chamber_0_s44(bus, inOff, outOff) {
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
          function orbRev_s44Chamber_0_s44(bus, outOff, inOff) {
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
          function latchTailFuseFwd_s44Chamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 5; k++) bus[5 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_s44Chamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 5; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_s44Chamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 5) {
              throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBusFwd: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.rosetta_synth.s44Chamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_s44Chamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.s44Chamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_s44Chamber_0_s44(bus, 0, 5)) {
              latchTailFuseFwd_s44Chamber(ch, 1);
              throw new RangeError("dqf.rosetta_synth.s44Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s44 (OP_FWD).");
            }
            return [bus[5], bus[6], bus[7], bus[8], bus[9]];
          }
      
          function stepBusRev_s44Chamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 5) {
              throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBusRev: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.rosetta_synth.s44Chamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_s44Chamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.s44Chamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[5 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_s44Chamber_0_s44(bus, 5, 0)) {
              latchHeadFuseRev_s44Chamber(ch, 0);
              throw new RangeError("dqf.rosetta_synth.s44Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s44 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4]];
          }
      
          function stepSignedFwd_s44Chamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 5) {
              throw new RangeError("dqf.rosetta_synth.s44Chamber.stepSignedFwd: expected 5-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.rosetta_synth.s44Chamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_s44Chamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.s44Chamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_s44Chamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 5; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_s44Chamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 5) {
              throw new RangeError("dqf.rosetta_synth.s44Chamber.stepSignedRev: expected 5-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.rosetta_synth.s44Chamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_s44Chamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.s44Chamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_s44Chamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 5; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_s44Chamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.rosetta_synth.s44Chamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.rosetta_synth.s44Chamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 5 || outBuf.length < nf * 5) {
              throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 5 !== 5 && nf > 1) {
              throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBlockFwd: in-place aliasing requires matching in/out arity (5 !== 5).");
            }
            var totIn = nf * 5;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_s44Chamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 5;
              for (var i = 0; i < 5; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_s44Chamber_0_s44(bus, 0, 5)) {
                latchTailFuseFwd_s44Chamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s44 (frame " + f + ").");
              }
              var bOut = f * 5;
              for (var j = 0; j < 5; j++) outBuf[bOut + j] = cleanZero(bus[5 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_s44Chamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.rosetta_synth.s44Chamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.rosetta_synth.s44Chamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 5 || inBuf.length < nf * 5) {
              throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 5 !== 5 && nf > 1) {
              throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBlockRev: in-place aliasing requires matching in/out arity (5 !== 5).");
            }
            var totOut = nf * 5;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_s44Chamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 5;
              for (var i = 0; i < 5; i++) bus[5 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_s44Chamber_0_s44(bus, 5, 0)) {
                latchHeadFuseRev_s44Chamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.s44Chamber.stepBlockRev: [!] BREAKER fuse tripped at stage s44 (frame " + f + ").");
              }
              var bIn = f * 5;
              for (var j = 0; j < 5; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_s44Chamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.rs1_s44_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2], bus[3], bus[4]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158))] },
            { stage: "s44", raw: [bus[5], bus[6], bus[7], bus[8], bus[9]], delta: [(bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158)), (bus[6] === 4294967295 ? "BREAKER" : cleanZero(bus[6] - 54794158)), (bus[7] === 4294967295 ? "BREAKER" : cleanZero(bus[7] - 54794158)), (bus[8] === 4294967295 ? "BREAKER" : cleanZero(bus[8] - 54794158)), (bus[9] === 4294967295 ? "BREAKER" : cleanZero(bus[9] - 54794158))] }
              ]
            };
          }
      
          function createChamber_s44Chamber() {
            var bus = new Uint32Array(10);
            for (var bi = 0; bi < 10; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_s44Chamber,
              stepBusRev: pubStepBusRev_s44Chamber,
              stepSignedFwd: pubStepSignedFwd_s44Chamber,
              stepSignedRev: pubStepSignedRev_s44Chamber,
              stepBlockFwd: pubStepBlockFwd_s44Chamber,
              stepBlockRev: pubStepBlockRev_s44Chamber,
              inspectBus: pubInspectBus_s44Chamber
            };
          }
          function pubStepBusFwd_s44Chamber(uIn) { return stepBusFwd_s44Chamber(chamber_s44Chamber, uIn); }
          function pubStepBusRev_s44Chamber(uOut) { return stepBusRev_s44Chamber(chamber_s44Chamber, uOut); }
          function pubStepSignedFwd_s44Chamber(sIn) { return stepSignedFwd_s44Chamber(chamber_s44Chamber, sIn); }
          function pubStepSignedRev_s44Chamber(sOut) { return stepSignedRev_s44Chamber(chamber_s44Chamber, sOut); }
          function pubStepBlockFwd_s44Chamber(inB, outB, nf) { return stepBlockFwd_s44Chamber(chamber_s44Chamber, inB, outB, nf); }
          function pubStepBlockRev_s44Chamber(outB, inB, nf) { return stepBlockRev_s44Chamber(chamber_s44Chamber, outB, inB, nf); }
          function pubInspectBus_s44Chamber() { return inspectBus_s44Chamber(chamber_s44Chamber); }
          var chamber_s44Chamber = createChamber_s44Chamber();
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
              throw new RangeError("dqf.rosetta_synth.svfChamber.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.rosetta_synth.svfChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.svfChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
              latchTailFuseFwd_svfChamber(ch, 1);
              throw new RangeError("dqf.rosetta_synth.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
              latchTailFuseFwd_svfChamber(ch, 2);
              throw new RangeError("dqf.rosetta_synth.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
              latchTailFuseFwd_svfChamber(ch, 3);
              throw new RangeError("dqf.rosetta_synth.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_FWD).");
            }
            return [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]];
          }
      
          function stepBusRev_svfChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.rosetta_synth.svfChamber.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.rosetta_synth.svfChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.rosetta_synth.svfChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[24 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
              latchHeadFuseRev_svfChamber(ch, 2);
              throw new RangeError("dqf.rosetta_synth.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_REV).");
            }
            if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
              latchHeadFuseRev_svfChamber(ch, 1);
              throw new RangeError("dqf.rosetta_synth.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_REV).");
            }
            if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
              latchHeadFuseRev_svfChamber(ch, 0);
              throw new RangeError("dqf.rosetta_synth.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_svfChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.rosetta_synth.svfChamber.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.rosetta_synth.svfChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.svfChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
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
              throw new RangeError("dqf.rosetta_synth.svfChamber.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.rosetta_synth.svfChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.rosetta_synth.svfChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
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
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.rosetta_synth.svfChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.rosetta_synth.svfChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
                latchTailFuseFwd_svfChamber(ch, 2);
                throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
                latchTailFuseFwd_svfChamber(ch, 3);
                throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[24 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_svfChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.rosetta_synth.svfChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.rosetta_synth.svfChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[24 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
                latchHeadFuseRev_svfChamber(ch, 1);
                throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
                latchHeadFuseRev_svfChamber(ch, 0);
                throw new RangeError("dqf.rosetta_synth.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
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
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var prngPort = ports["dqf.prng_weyl"];
          var corePort = ports["dqf.music_core"];
          var oscPort = ports["dqf.osc_rotor"];
          var envPort = ports["dqf.env_s20"];
          var gearPort = ports["dqf.synchro_gear_frame"];
          var ROSETTA_CEIL_SQ53 = 94906265;
          var ROSETTA_CEIL_B_NORM53 = 67108863;
          var ROSETTA_CEIL_MUL53 = 54794158;
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var ROSETTA_L04_PELL_A = 665857;
          var ROSETTA_L04_TWO_PELL_B = 941664;
          var ROSETTA_L04_REF_REAL_8X20 = 10362900;
          var ROSETTA_L12_BAND0_BPS = 2426;
          var ROSETTA_L12_BAND1_BPS = 3431;
          var ROSETTA_L12_BAND2_BPS = 4142;
          function classifyPreloadBand4(loadBps) {
            if (loadBps < 2426) return 0;
            if (loadBps < 3431) return 1;
            if (loadBps < 4142) return 2;
            return 3;
          }
          var ROSETTA_S17_MOD = 2378;
          var ROSETTA_S17_STEP_FWD = 985;
          var ROSETTA_S17_STEP_REV = 1393;
          var ROSETTA_S17_WORD_LEN = 239;
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          var ROSETTA_S26_COMB40 = [3374, 1394];
          var ROSETTA_S26_COMB120 = [2892, 1201];
          var ROSETTA_S34_E3 = [239, 169];
          var ROSETTA_S34_2P = [21, 16];
          var ROSETTA_S34_E7 = [1775, 702];
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var SAMPLE_RATE = 48000;
          var FULL_SCALE_24 = 8388607;
          var ONE_Q20 = 1048576;
          var TWO_30_BERNSTEIN = 1073741824;
          var L01_UNITY_TAPS_BPS4 = [5858, 2426, 1005, 711];
          var P_TIGHT8_RS = [1787, 1783, 1733, 1723, 1621, 1607, 1597, 1583];
          var Q_TIGHT8_RS = [2383, 2377, 2311, 2297, 2161, 2143, 2129, 2111];
          var P_LUSH8_RS = [977, 967, 1321, 1289, 1031, 1069, 929, 1087];
          var Q_LUSH8_RS = [1301, 1291, 1759, 1721, 1373, 1427, 1237, 1451];
          var rawRS1Codec = DQF.createXx1Codec({
            prefix: "RS1",
            base: 102400,
            span: 4096,
            xorMask16: 46307,
            fields: [["seedKind", 2], ["hyperVoicing", 2], ["snapBloom", 2], ["l12DriveBand", 2], ["resonatorBody", 2], ["galoisStereo", 2]],
            defaults: {"seedKind": 0, "hyperVoicing": 0, "snapBloom": 2, "l12DriveBand": 2, "resonatorBody": 1, "galoisStereo": 1},
            presets: RS1_PRESETS
          });
          function encodeRS1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "RS1.encode");
              if (n < 102400 || n > 106495) {
                throw new RangeError("RS1.encode: code " + n + " outside [102400..106495] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawRS1Codec.encode(RS1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("RS1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.rosetta_synth", input, "RS1_SPEC", RS1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawRS1Codec.encode(input);
          }
          function unpackAndHealRS1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("RS1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "RS1" || trimmed.length !== 11) {
              throw new RangeError("RS1.unpackAndHealPatchHex: invalid RS1 prefix or frame length (CLASS-35/39).");
            }
            return rawRS1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeRS1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealRS1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "RS1.decode");
            if (c < 102400 || c > 106495) {
              throw new RangeError("RS1.decode: code " + c + " outside [102400..106495] (CLASS-35).");
            }
            return rawRS1Codec.decode(c);
          }
          function packRS1HexStrict(specOrCode) {
            return rawRS1Codec.packPatchHex(encodeRS1Strict(specOrCode));
          }
          var RS1_ORBIT_STATE_SCHEMA = {"wQ20": {"kind": "int", "min": 8, "max": 2097088, "required": true}, "x0Q20": {"kind": "int", "min": 65536, "max": 1048576, "required": true}, "xQ20": {"kind": "int", "min": -2097152, "max": 2097152, "required": true}, "yQ20": {"kind": "int", "min": -2097152, "max": 2097152, "required": true}, "dcA": {"kind": "int", "min": -54794158, "max": 54794158, "required": true}, "dcB": {"kind": "int", "min": -54794158, "max": 54794158, "required": true}, "weylK": {"kind": "int", "min": 0, "max": 2377, "required": true}, "wordIdx": {"kind": "int", "min": 0, "max": 238, "required": true}, "band": {"kind": "int", "min": 0, "max": 3}};
          function phiCarryDivInto(rawProduct, scaleDiv, remArr, remSlot) {
            /* @dqf:L120 [= MESH] */
            var total = (rawProduct + remArr[remSlot]);
            var rem = euclidModV3(total, scaleDiv);
            var q = truncDivV3((total - rem), scaleDiv);
            remArr[remSlot] = rem;
            return cleanZero(q);
          }
          function encodeRs12(specOrCode) {
            /* @dqf:L130 [= MESH] */
            return encodeRS1Strict(specOrCode);
          }
          function decodeRs12(codeOrHex) {
            /* @dqf:L136 [= MESH] */
            return decodeRS1Strict(codeOrHex);
          }
          function stepSymplecticRotorFwdInto(xyPair, wQ20) {
            /* @dqf:L142 [+ TORQUE] */
            var xNext = (xyPair[0] - floorDivPow2V3((wQ20 * xyPair[1]), ONE_Q20));
            var yNext = (xyPair[1] + floorDivPow2V3((wQ20 * xNext), ONE_Q20));
            xyPair[0] = cleanZero(xNext);
            xyPair[1] = cleanZero(yNext);
            return xyPair;
          }
          function stepSymplecticRotorRevInto(xyPair, wQ20) {
            /* @dqf:L152 [+ TORQUE] */
            var yPrev = (xyPair[1] - floorDivPow2V3((wQ20 * xyPair[0]), ONE_Q20));
            var xPrev = (xyPair[0] + floorDivPow2V3((wQ20 * yPrev), ONE_Q20));
            xyPair[0] = cleanZero(xPrev);
            xyPair[1] = cleanZero(yPrev);
            return xyPair;
          }
          function computeS20PreloadBps(dcA, dcB) {
            /* @dqf:L162 [? DAMPER] */
            var realMag = Math.abs(((ROSETTA_L04_PELL_A * dcA) + (ROSETTA_L04_TWO_PELL_B * dcB)));
            var bps = truncDivV3((realMag * ROSETTA_L12_BAND2_BPS), ROSETTA_L04_REF_REAL_8X20);
            return ((bps > 10000) ? 10000 : cleanZero(bps));
          }
          function stepRs1OrbitFwd(stateIn) {
            assertOrbitalPort("dqf.rosetta_synth", stateIn, "RS1_ORBIT_STATE", RS1_ORBIT_STATE_SCHEMA);
            /* @dqf:L177 [+ TORQUE] */
            var xy = [stateIn.xQ20, stateIn.yQ20];
            stepSymplecticRotorFwdInto(xy, stateIn.wQ20);
            var amp = clampIntV3(truncDivV3((xy[1] * 20), ONE_Q20), (-20), 20);
            /* @dqf:L182 [? DAMPER] */
            var dcOut = stepSignedFwd_waveChamber(chamber_waveChamber, [stateIn.dcA, stateIn.dcB, amp]);
            var dcNextA = dcOut[0];
            var dcNextB = dcOut[1];
            var nextK = ((stateIn.weylK + ROSETTA_S17_STEP_FWD) % ROSETTA_S17_MOD);
            var nextW = ((stateIn.wordIdx + 1) % ROSETTA_S17_WORD_LEN);
            var nextBand = classifyPreloadBand4(computeS20PreloadBps(dcNextA, dcNextB));
            return { "frameTag": "RS1_ORBIT_STATE", "wQ20": stateIn.wQ20, "x0Q20": stateIn.x0Q20, "xQ20": xy[0], "yQ20": xy[1], "dcA": dcNextA, "dcB": dcNextB, "weylK": nextK, "wordIdx": nextW, "band": nextBand };
          }
          function stepRs1OrbitRev(stateOut) {
            assertOrbitalPort("dqf.rosetta_synth", stateOut, "RS1_ORBIT_STATE", RS1_ORBIT_STATE_SCHEMA);
            /* @dqf:L212 [? DAMPER] */
            var amp = clampIntV3(truncDivV3((stateOut.yQ20 * 20), ONE_Q20), (-20), 20);
            var dcIn = stepSignedRev_waveChamber(chamber_waveChamber, [stateOut.dcA, stateOut.dcB, amp]);
            var dcPrevA = dcIn[0];
            var dcPrevB = dcIn[1];
            var xyPrev = [stateOut.xQ20, stateOut.yQ20];
            stepSymplecticRotorRevInto(xyPrev, stateOut.wQ20);
            var prevK = ((stateOut.weylK + ROSETTA_S17_STEP_REV) % ROSETTA_S17_MOD);
            var prevW = (((stateOut.wordIdx + ROSETTA_S17_WORD_LEN) - 1) % ROSETTA_S17_WORD_LEN);
            var prevBand = classifyPreloadBand4(computeS20PreloadBps(dcPrevA, dcPrevB));
            return { "frameTag": "RS1_ORBIT_STATE", "wQ20": stateOut.wQ20, "x0Q20": stateOut.x0Q20, "xQ20": xyPrev[0], "yQ20": xyPrev[1], "dcA": dcPrevA, "dcB": dcPrevB, "weylK": prevK, "wordIdx": prevW, "band": prevBand };
          }
          function computeRotorParamsQ20(freqTenthsIn) {
            /* @dqf:L238 [= MESH] */
            var fT = clampIntV3((freqTenthsIn || 778), 180, 160000);
            var ratioCmd = corePort.ops.hzTenthsToTickRatio(fT, SAMPLE_RATE);
            var tuned = oscPort.ops.tuneRotor(ratioCmd);
            var wQ20 = clampIntV3(cleanZero(Math.trunc(((tuned.wQ24 + 8)) / 16)), 8, ((ONE_Q20 * 2) - 64));
            var x0Q20 = clampIntV3(cleanZero(Math.trunc(((tuned.x0Q24 + 8)) / 16)), 65536, ONE_Q20);
            return { "wQ20": wQ20, "x0Q20": x0Q20 };
          }
          function applyL12FourBandCushionInt24(xIn, driveBandIdx) {
            /* @dqf:L249 [? DAMPER] */
            var dIdx = clampIntV3(driveBandIdx, 0, 3);
            if ((dIdx === 0)) {
              return clampIntV3(xIn, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            var preGain10 = [1024, 1820, 3480, 5640][dIdx];
            var postTrim10 = [1024, 1220, 1080, 990][dIdx];
            var u = cleanZero(Math.trunc(((xIn * preGain10)) / 1024));
            var neg = (u < 0);
            var absU = (neg ? (-u) : u);
            var k0 = cleanZero(Math.trunc(((4200000 * ROSETTA_L12_BAND0_BPS)) / 10000));
            var k1 = cleanZero(Math.trunc(((4200000 * ROSETTA_L12_BAND1_BPS)) / 10000));
            var k2 = cleanZero(Math.trunc(((4200000 * ROSETTA_L12_BAND2_BPS)) / 10000));
            var mag = ((neg && (absU > k0)) ? (k0 + cleanZero(Math.trunc((((absU - k0) * 223)) / 200))) : absU);
            var outMag = mag;
            if ((mag > k0)) {
              var s1 = (Math.min(mag, k1) - k0);
              outMag = (k0 + cleanZero(Math.trunc(((s1 * ROSETTA_L01_UNITY_BPS4[0])) / 10000)));
              if ((mag > k1)) {
                var s2 = (Math.min(mag, k2) - k1);
                outMag += cleanZero(Math.trunc(((s2 * ROSETTA_L01_UNITY_BPS4[1])) / 10000));
                if ((mag > k2)) {
                  var s3 = (mag - k2);
                  outMag += truncDivV3((s3 * 1350000), (1900000 + s3));
                }
              }
            }
            var signedOut = (neg ? ((outMag > k0) ? (-(k0 + cleanZero(Math.trunc((((outMag - k0) * 200)) / 217)))) : (-outMag)) : outMag);
            return clampIntV3(cleanZero(Math.trunc(((signedOut * postTrim10)) / 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
          }
          function evalBernsteinCascade4Into(vQ10In, out4) {
            /* @dqf:L284 [= MESH] */
            var v = clampIntV3(cleanZero(Math.trunc(vQ10In)), 0, 1024);
            var u = (1024 - v);
            out4[0] = cleanZero(((u * u) * u));
            out4[1] = cleanZero((((3 * u) * u) * v));
            out4[2] = cleanZero((((3 * u) * v) * v));
            out4[3] = cleanZero(((v * v) * v));
            return out4;
          }
          function applyS77DeadbeatBrake2Tick(dcPairIn) {
            /* @dqf:L296 [? DAMPER] */
            var a = cleanZero(Math.trunc((dcPairIn[0] || 0)));
            var b = cleanZero(Math.trunc((dcPairIn[1] || 0)));
            var amp1 = ((-2) * b);
            var s1 = envPort.stepFwd({ "frameTag": "ENV_S20_FRAME", "dcA": a, "dcB": b, "amp": amp1 }).state;
            var amp2 = ((-4) * (a + b));
            var s2 = envPort.stepFwd({ "frameTag": "ENV_S20_FRAME", "dcA": s1.dcA, "dcB": s1.dcB, "amp": amp2 }).state;
            return [cleanZero(s2.dcA), cleanZero(s2.dcB)];
          }
          function stepS44SetGroupInto(arr, baseSet, orbitK, tPhase) {
            /* @dqf:L308 [= MESH] */
            var i0 = (((baseSet + 0) * 4) + orbitK);
            var i1 = (((baseSet + 1) * 4) + orbitK);
            var i2 = (((baseSet + 2) * 4) + orbitK);
            var i3 = (((baseSet + 3) * 4) + orbitK);
            var hOut = stepSignedFwd_s44Chamber(chamber_s44Chamber, [arr[i0], arr[i1], arr[i2], arr[i3], (tPhase & 3)]);
            arr[i0] = hOut[0];
            arr[i1] = hOut[1];
            arr[i2] = hOut[2];
            arr[i3] = hOut[3];
            return arr;
          }
          function stepS44SetGroupRevInto(arr, baseSet, orbitK, tPhase) {
            /* @dqf:L323 [= MESH] */
            var i0 = (((baseSet + 0) * 4) + orbitK);
            var i1 = (((baseSet + 1) * 4) + orbitK);
            var i2 = (((baseSet + 2) * 4) + orbitK);
            var i3 = (((baseSet + 3) * 4) + orbitK);
            var hPrev = stepSignedRev_s44Chamber(chamber_s44Chamber, [arr[i0], arr[i1], arr[i2], arr[i3], (tPhase & 3)]);
            arr[i0] = hPrev[0];
            arr[i1] = hPrev[1];
            arr[i2] = hPrev[2];
            arr[i3] = hPrev[3];
            return arr;
          }
          function createPrimeBernstein4x8State(freqTenthsIn, numSetsIn, tightDriveIn, penSpeedQ20In) {
            /* @dqf:L338 [= MESH] */
            var numSets = ((numSetsIn === 4) ? 4 : 8);
            var fBase = clampIntV3(cleanZero(Math.trunc((freqTenthsIn || 1468))), 280, 36000);
            var fComp0 = cleanZero(Math.trunc((((fBase * 4) + 1)) / 3));
            var stiffB = ((fBase < 1200) ? 14 : ((fBase < 2600) ? 9 : 6));
            var tierMuls4 = [1, 2, 4, 7];
            var wBase4 = new Int32Array(4);
            var x0Base4 = new Int32Array(4);
            for (var m = 0; m < 4; m++) {
              var hm = tierMuls4[m];
              var fDisp = cleanZero(Math.trunc((((fComp0 * hm) * (16384 + ((stiffB * hm) * hm)))) / 16384));
              if ((fDisp < 198000)) {
                var rp = computeRotorParamsQ20(fDisp);
                wBase4[m] = rp.wQ20;
                x0Base4[m] = rp.x0Q20;
              } else {
                wBase4[m] = 0;
                x0Base4[m] = ONE_Q20;
              }
            }
            var total = (numSets * 4);
            var pArr = new Int32Array(total);
            var qArr = new Int32Array(total);
            var rArr = new Int32Array(total);
            var xArr = new Int32Array(total);
            var yArr = new Int32Array(total);
            var pTbl = (tightDriveIn ? P_TIGHT8_RS : P_LUSH8_RS);
            var qTbl = (tightDriveIn ? Q_TIGHT8_RS : Q_LUSH8_RS);
            var xyTmp = [0, 0];
            for (var s = 0; s < numSets; s++) {
              for (var k = 0; k < 4; k++) {
                var idx = ((s * 4) + k);
                var gSlot = ((s + (k * 2)) & 7);
                pArr[idx] = pTbl[gSlot];
                qArr[idx] = qTbl[gSlot];
                rArr[idx] = (((s * 29) + (k * 41)) % qArr[idx]);
                if ((wBase4[k] > 0)) {
                  xyTmp[0] = x0Base4[k];
                  xyTmp[1] = 0;
                  var pSteps = ((s * ((numSets === 8) ? 3 : 6)) + (k * 2));
                  for (var ps = 0; ps < pSteps; ps++) {
                    stepSymplecticRotorFwdInto(xyTmp, wBase4[k]);
                  }
                  xArr[idx] = xyTmp[0];
                  yArr[idx] = xyTmp[1];
                } else {
                  xArr[idx] = 0;
                  yArr[idx] = 0;
                }
              }
            }
            var penW1 = clampIntV3(cleanZero(Math.trunc((penSpeedQ20In || 22000))), 512, 262144);
            return { "numSets": numSets, "wBase4": wBase4, "x0Base4": x0Base4, "p": pArr, "q": qArr, "r": rArr, "x": xArr, "y": yArr, "penP": 29, "penQ": 41, "penRem": 0, "penW1": penW1, "penX1": ONE_Q20, "penY1": 0, "seamPhase": 0 };
          }
          function stepPrimeBernstein4x8Fwd(st) {
            /* @dqf:L412 [+ TORQUE] */
            var numSets = st.numSets;
            var r = st.r.slice();
            var x = st.x.slice();
            var y = st.y.slice();
            var xyTmp = [0, 0];
            var yPrev0 = y[0];
            var fired0 = false;
            for (var s = 0; s < numSets; s++) {
              for (var k = 0; k < 4; k++) {
                var w = st.wBase4[k];
                if ((w <= 0)) {
                  continue;
                }
                var idx = ((s * 4) + k);
                var sumR = (r[idx] + st.p[idx]);
                if ((sumR >= st.q[idx])) {
                  r[idx] = (sumR - st.q[idx]);
                  xyTmp[0] = x[idx];
                  xyTmp[1] = y[idx];
                  stepSymplecticRotorFwdInto(xyTmp, w);
                  x[idx] = xyTmp[0];
                  y[idx] = xyTmp[1];
                  if ((idx === 0)) {
                    fired0 = true;
                  }
                } else {
                  r[idx] = sumR;
                }
              }
            }
            var penRem = st.penRem;
            var penX1 = st.penX1;
            var penY1 = st.penY1;
            var seamPhase = st.seamPhase;
            if (((fired0 && (yPrev0 < 0)) && (y[0] >= 0))) {
              var ph = (seamPhase & 3);
              for (var ok = 1; ok < 4; ok++) {
                if ((st.wBase4[ok] > 0)) {
                  stepS44SetGroupInto(x, 0, ok, ph);
                  stepS44SetGroupInto(y, 0, ok, ph);
                  if ((numSets === 8)) {
                    stepS44SetGroupInto(x, 4, ok, (ph + 1));
                    stepS44SetGroupInto(y, 4, ok, (ph + 1));
                  }
                }
              }
              seamPhase = ((seamPhase + 1) & 1023);
              var sumPen = (penRem + st.penP);
              if ((sumPen >= st.penQ)) {
                penRem = (sumPen - st.penQ);
                xyTmp[0] = penX1;
                xyTmp[1] = penY1;
                stepSymplecticRotorFwdInto(xyTmp, st.penW1);
                penX1 = xyTmp[0];
                penY1 = xyTmp[1];
              } else {
                penRem = sumPen;
              }
            }
            return { "numSets": numSets, "wBase4": st.wBase4, "x0Base4": st.x0Base4, "p": st.p, "q": st.q, "r": r, "x": x, "y": y, "penP": st.penP, "penQ": st.penQ, "penRem": penRem, "penW1": st.penW1, "penX1": penX1, "penY1": penY1, "seamPhase": seamPhase };
          }
          function stepPrimeBernstein4x8Rev(stNext) {
            /* @dqf:L497 [+ TORQUE] */
            var numSets = stNext.numSets;
            var r = stNext.r.slice();
            var x = stNext.x.slice();
            var y = stNext.y.slice();
            var xyTmp = [0, 0];
            var yNext0 = y[0];
            var wasFired0 = false;
            if ((stNext.wBase4[0] > 0)) {
              if ((r[0] < stNext.p[0])) {
                wasFired0 = true;
                r[0] = ((r[0] + stNext.q[0]) - stNext.p[0]);
                xyTmp[0] = x[0];
                xyTmp[1] = y[0];
                stepSymplecticRotorRevInto(xyTmp, stNext.wBase4[0]);
                x[0] = xyTmp[0];
                y[0] = xyTmp[1];
              } else {
                r[0] = (r[0] - stNext.p[0]);
              }
            }
            var penRem = stNext.penRem;
            var penX1 = stNext.penX1;
            var penY1 = stNext.penY1;
            var seamPhase = stNext.seamPhase;
            if (((wasFired0 && (y[0] < 0)) && (yNext0 >= 0))) {
              seamPhase = ((seamPhase + 1023) & 1023);
              var ph = (seamPhase & 3);
              for (var ok = 1; ok < 4; ok++) {
                if ((stNext.wBase4[ok] > 0)) {
                  stepS44SetGroupRevInto(x, 0, ok, ph);
                  stepS44SetGroupRevInto(y, 0, ok, ph);
                  if ((numSets === 8)) {
                    stepS44SetGroupRevInto(x, 4, ok, (ph + 1));
                    stepS44SetGroupRevInto(y, 4, ok, (ph + 1));
                  }
                }
              }
              if ((penRem < stNext.penP)) {
                penRem = ((((penRem + stNext.q[0]) - stNext.q[0]) + stNext.penQ) - stNext.penP);
                xyTmp[0] = penX1;
                xyTmp[1] = penY1;
                stepSymplecticRotorRevInto(xyTmp, stNext.penW1);
                penX1 = xyTmp[0];
                penY1 = xyTmp[1];
              } else {
                penRem = (penRem - stNext.penP);
              }
            }
            for (var s = 0; s < numSets; s++) {
              for (var k = 0; k < 4; k++) {
                var idx = ((s * 4) + k);
                if ((idx === 0)) {
                  continue;
                }
                var w = stNext.wBase4[k];
                if ((w <= 0)) {
                  continue;
                }
                if ((r[idx] < stNext.p[idx])) {
                  r[idx] = ((r[idx] + stNext.q[idx]) - stNext.p[idx]);
                  xyTmp[0] = x[idx];
                  xyTmp[1] = y[idx];
                  stepSymplecticRotorRevInto(xyTmp, w);
                  x[idx] = xyTmp[0];
                  y[idx] = xyTmp[1];
                } else {
                  r[idx] = (r[idx] - stNext.p[idx]);
                }
              }
            }
            return { "numSets": numSets, "wBase4": stNext.wBase4, "x0Base4": stNext.x0Base4, "p": stNext.p, "q": stNext.q, "r": r, "x": x, "y": y, "penP": stNext.penP, "penQ": stNext.penQ, "penRem": penRem, "penW1": stNext.penW1, "penX1": penX1, "penY1": penY1, "seamPhase": seamPhase };
          }
          function coupleQuadRsQ14(cCar, sCar, sMod, depthQ14, out2) {
            /* @dqf:L595 [= MESH] */
            if (((depthQ14 <= 0) || (sMod === 0))) {
              out2[0] = cCar;
              out2[1] = sCar;
              return out2;
            }
            var t12 = clampIntV3(cleanZero(Math.trunc(((depthQ14 * sMod)) / 65536)), (-12288), 12288);
            var tSq = (t12 * t12);
            var oneSq = 16777216;
            var den = (oneSq + tSq);
            var mc14 = truncDivV3(((oneSq - tSq) * 16384), den);
            var ms14 = truncDivV3(((8192 * t12) * 16384), den);
            out2[0] = cleanZero(Math.trunc((((cCar * mc14) - (sCar * ms14))) / 16384));
            out2[1] = cleanZero(Math.trunc((((sCar * mc14) + (cCar * ms14))) / 16384));
            return out2;
          }
          function cmulRsQ14(a2, b2, out2) {
            /* @dqf:L614 [= MESH] */
            out2[0] = cleanZero(cleanZero(Math.trunc((((a2[0] * b2[0]) - (a2[1] * b2[1]))) / 16384)));
            out2[1] = cleanZero(cleanZero(Math.trunc((((a2[1] * b2[0]) + (a2[0] * b2[1]))) / 16384)));
            return out2;
          }
          function cmulConjRsQ14(a2, b2, out2) {
            /* @dqf:L622 [= MESH] */
            out2[0] = cleanZero(cleanZero(Math.trunc((((a2[0] * b2[0]) + (a2[1] * b2[1]))) / 16384)));
            out2[1] = cleanZero(cleanZero(Math.trunc((((a2[1] * b2[0]) - (a2[0] * b2[1]))) / 16384)));
            return out2;
          }
          function renderRosettaSeedEventInt24(freqsArr, nSamplesIn, opts) {
            /* @dqf:L630 [+ TORQUE] */
            var coreOps = corePort.ops;
            var prngOps = prngPort.ops;
            var nSamples = Math.max(128, cleanZero(Math.trunc((nSamplesIn || 4800))));
            var outA = new Int32Array(nSamples);
            var outB = new Int32Array(nSamples);
            var nV = (freqsArr ? freqsArr.length : 0);
            if ((nV === 0)) {
              return { "railA": outA, "railB": outB };
            }
            var cfg = (opts || {});
            var hasOpaqueCode = ((((typeof (cfg.rsCode12)) === "number") && (cfg.rsCode12 >= 102400)) && (cfg.rsCode12 < 106496));
            var rsSpec = (hasOpaqueCode ? decodeRS1Strict(cleanZero(Math.trunc(cfg.rsCode12))) : (cfg.rsSpec ? decodeRS1Strict(encodeRS1Strict(cfg.rsSpec)) : decodeRS1Strict(encodeRS1Strict({}))));
            var isLinTapEv = Boolean(cfg.tapLinear);
            var isPalm = Boolean(cfg.palmMute);
            var isLegato = Boolean(((!isPalm) && cfg.legatoSlur));
            var velQ10 = clampIntV3(((cfg.velQ10 === undefined) ? 920 : cfg.velQ10), 380, 1024);
            var rollStep = Math.max(0, cleanZero(Math.trunc((cfg.rollSamples || 0))));
            var seedKind = rsSpec.seedKind;
            var voicing = rsSpec.hyperVoicing;
            var snapMode = rsSpec.snapBloom;
            if ((seedKind === 3)) {
              var oscOps = oscPort.ops;
              var rawInT = cleanZero(Math.trunc((freqsArr[0] || 3840)));
              var normInT = ((rawInT < 2200) ? clampIntV3((2600 + (rawInT * 2)), 2800, 5600) : clampIntV3(rawInT, 2200, 6200));
              var fPlate = clampIntV3((1900 + cleanZero(Math.trunc(((normInT * 5600)) / 10000))), 2800, 6200);
              var plateRatios6 = [[614, 169], [1241, 239], [5173, 702], [7847, 761], [8909, 626], [8153, 416]];
              var hitSeedU32 = ((cfg.hitSeed !== undefined) ? ((cleanZero(Math.trunc(cfg.hitSeed))) >>> 0) : (((((fPlate * 2654435761) + (snapMode * 40503)) + (voicing * 65537))) >>> 0));
              var pW24 = new Int32Array(6);
              var pX24 = new Int32Array(6);
              var pY24 = new Int32Array(6);
              var pX0_24 = new Int32Array(6);
              var baseSteps6 = [1, 7, 19, 31, 47, 61];
              for (var pm = 0; pm < 6; pm++) {
                var rPair = plateRatios6[pm];
                var fMode = truncDivV3((fPlate * rPair[0]), rPair[1]);
                var _wbCap_1 = 16, _wbCnt_1 = 0;
                while (((fMode > 92000) && (fMode > 200))) {
                  if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.rosetta_synth: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                  fMode = cleanZero(Math.trunc((fMode) / 2));
                }
                var tunedP = oscOps.tuneRotor(coreOps.hzTenthsToTickRatio(clampIntV3(fMode, 1200, 92000), SAMPLE_RATE));
                var preSteps = (baseSteps6[pm] + (((((hitSeedU32 + (pm * 17))) >>> 0) % 13) * (pm + 1)));
                for (var ps = 0; ps < preSteps; ps++) {
                  tunedP = oscPort.stepFwd(tunedP);
                }
                pW24[pm] = tunedP.wQ24;
                pX0_24[pm] = tunedP.x0Q24;
                pX24[pm] = tunedP.x;
                pY24[pm] = tunedP.y;
              }
              var pAtk20 = ONE_Q20;
              var pSus20 = ONE_Q20;
              var pAtkTau = (isPalm ? 480 : [2800, 2400, 2000, 1400][snapMode]);
              var pSusTau = (isPalm ? 4600 : [52000, 66000, 76000, 92000][snapMode]);
              var isBellRide = (((voicing === 3) && (!isPalm)) ? 1 : 0);
              var weylCursor = ((17 + (hitSeedU32 % ROSETTA_S17_STEP_FWD)) % ROSETTA_S17_MOD);
              var wordIdx = (hitSeedU32 % ROSETTA_S17_WORD_LEN);
              var relaxRs = 20;
              var velScale10 = (480 + cleanZero(Math.trunc(((velQ10 * 544)) / 1024)));
              var p0q = [0, 0];
              var p1q = [0, 0];
              var p2q = [0, 0];
              var p3q = [0, 0];
              var p4q = [0, 0];
              var p5q = [0, 0];
              var u0q = [0, 0];
              var u1q = [0, 0];
              var u2q = [0, 0];
              var u3q = [0, 0];
              var u4q = [0, 0];
              var u5q = [0, 0];
              var d20 = [0, 0];
              var d31 = [0, 0];
              var d30 = [0, 0];
              var d42 = [0, 0];
              var d41 = [0, 0];
              var d21 = [0, 0];
              var d52 = [0, 0];
              var d51 = [0, 0];
              var w0 = [0, 0];
              var w1 = [0, 0];
              var w2 = [0, 0];
              var w3 = [0, 0];
              var w4 = [0, 0];
              var w5 = [0, 0];
              var w6 = [0, 0];
              var w7 = [0, 0];
              var c1 = [0, 0];
              var c2 = [0, 0];
              var c3 = [0, 0];
              var c4 = [0, 0];
              var q6 = [p0q, p1q, p2q, p3q, p4q, p5q];
              for (var pi = 0; pi < nSamples; pi++) {
                if ((((pi + 1) & 255) === 0)) {
                  relaxRs = cleanZero(Math.trunc(((7 * relaxRs)) / 12));
                }
                wordIdx = ((wordIdx + 1) % ROSETTA_S17_WORD_LEN);
                weylCursor = ((weylCursor + ROSETTA_S17_STEP_FWD) % ROSETTA_S17_MOD);
                for (var m2 = 0; m2 < 6; m2++) {
                  var wEff = pW24[m2];
                  if (((relaxRs > 0) && (wEff < 26000000))) {
                    wEff = clampIntV3(cleanZero(Math.trunc(((wEff * (16384 + relaxRs))) / 16384)), 4, 28000000);
                  }
                  var xp = pX24[m2];
                  var yc = pY24[m2];
                  var xn = cleanZero((xp - floorDivPow2V3((wEff * yc), 16777216)));
                  var yn = cleanZero((yc + floorDivPow2V3((wEff * xn), 16777216)));
                  pX24[m2] = xn;
                  pY24[m2] = yn;
                  var cos24 = oscOps.projectCosQ24(pW24[m2], pX0_24[m2], xn, yn);
                  q6[m2][0] = (((cos24 - (cos24 & 1023)) / 1024) || 0);
                  q6[m2][1] = (((yn - (yn & 1023)) / 1024) || 0);
                }
                var atk14 = (((pAtk20 - (pAtk20 & 63)) / 64) || 0);
                var sus14 = (((pSus20 - (pSus20 & 63)) / 64) || 0);
                var susSq14 = cleanZero(Math.trunc(((sus14 * sus14)) / 16384));
                var susCu14 = cleanZero(Math.trunc(((susSq14 * sus14)) / 16384));
                var oneMinusAtk14 = (16384 - atk14);
                var strikeRise14 = clampIntV3((oneMinusAtk14 * 192), 0, 16384);
                var bloomFloor14 = (((isBellRide === 1) || isPalm) ? 9200 : 2000);
                var washBloom14 = clampIntV3((bloomFloor14 + cleanZero(Math.trunc(((oneMinusAtk14 * 22)) / 10))), 0, 16384);
                var bowBloom14 = clampIntV3((2400 + cleanZero(Math.trunc(((oneMinusAtk14 * 20)) / 10))), 0, 16384);
                var splashAmp14 = cleanZero(Math.trunc(((susSq14 * washBloom14)) / 16384));
                var turbBase = ((isBellRide === 1) ? 6200 : 6800);
                var kHi14 = (turbBase + cleanZero(Math.trunc((((sus14 * 3000) + (splashAmp14 * 3400))) / 16384)));
                var kMid14 = cleanZero(Math.trunc(((kHi14 * 12600)) / 16384));
                var kLo14 = cleanZero(Math.trunc(((kHi14 * 9400)) / 16384));
                coupleQuadRsQ14(p0q[0], p0q[1], p1q[1], kLo14, u0q);
                coupleQuadRsQ14(p1q[0], p1q[1], u0q[0], kLo14, u1q);
                coupleQuadRsQ14(p2q[0], p2q[1], u0q[1], kMid14, u2q);
                coupleQuadRsQ14(p3q[0], p3q[1], u1q[0], kMid14, u3q);
                coupleQuadRsQ14(p4q[0], p4q[1], u2q[1], kHi14, u4q);
                coupleQuadRsQ14(p5q[0], p5q[1], u2q[0], kHi14, u5q);
                cmulConjRsQ14(u2q, u0q, d20);
                cmulConjRsQ14(u3q, u1q, d31);
                cmulConjRsQ14(u3q, u0q, d30);
                cmulConjRsQ14(u4q, u2q, d42);
                cmulConjRsQ14(u4q, u1q, d41);
                cmulConjRsQ14(u5q, u3q, d21);
                cmulConjRsQ14(u5q, u2q, d52);
                cmulConjRsQ14(u5q, u1q, d51);
                cmulRsQ14(d20, d31, w0);
                cmulRsQ14(d20, d30, w1);
                cmulRsQ14(d20, d42, w2);
                cmulRsQ14(d31, d30, w3);
                cmulRsQ14(d31, d42, w4);
                cmulRsQ14(d30, d42, w5);
                cmulRsQ14(d31, d41, w6);
                cmulRsQ14(d30, d41, w7);
                cmulRsQ14(d41, d21, c1);
                cmulRsQ14(d42, d52, c2);
                cmulRsQ14(d41, d52, c3);
                cmulRsQ14(d52, d51, c4);
                var bowEnv14 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((sus14 * bowBloom14)) / 16384)) * strikeRise14)) / 16384));
                var heartEnv14 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((cleanZero(Math.trunc((((sus14 * 11600) + (susSq14 * 4784))) / 16384)) * washBloom14)) / 16384)) * strikeRise14)) / 16384));
                var canopyEnv14 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((cleanZero(Math.trunc((((sus14 * 8200) + (susSq14 * 8184))) / 16384)) * washBloom14)) / 16384)) * strikeRise14)) / 16384));
                var sheenEnv14 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((cleanZero(Math.trunc(((((sus14 * 4200) + (susSq14 * 8600)) + (susCu14 * 3584))) / 16384)) * washBloom14)) / 16384)) * strikeRise14)) / 16384));
                var stickTapA = 0;
                if ((pi < 48)) {
                  var tipEnv14 = cleanZero(Math.trunc(((((48 - pi) * (48 - pi)) * 16384)) / 2304));
                  var tipWave14 = (((weylCursor - 1189) * ((coreOps.AMMANN_239[wordIdx] === 1) ? 3 : (-2))) + cleanZero(Math.trunc((((p2q[1] * 8200) + (p3q[1] * 8184))) / 16384)));
                  stickTapA = truncDivV3((tipWave14 * tipEnv14), ((isBellRide === 1) ? 44 : 96));
                }
                var bowMid14 = cleanZero(Math.trunc((((((((u0q[1] * 2400) + (d20[1] * 2900)) + (u1q[1] * 2800)) + (d31[1] * 2900)) + (d30[1] * 2700)) + (d42[1] * 2684))) / 16384));
                var bowSide14 = cleanZero(Math.trunc((((((((u0q[0] * 2200) - (d20[0] * 2650)) + (u1q[0] * 2550)) - (d31[0] * 2650)) + (d30[0] * 2450)) - (d42[0] * 2450))) / 16384));
                var heartMid14 = cleanZero(Math.trunc(((((((((((u2q[1] * 2000) + (w0[1] * 2300)) + (d41[1] * 2200)) + (d21[1] * 2200)) + (u3q[1] * 1900)) + (w1[1] * 2100)) + (w2[1] * 2100)) + (w3[1] * 1800)) + (w4[1] * 1784))) / 16384));
                var heartSide14 = cleanZero(Math.trunc(((((((((((u2q[0] * 1850) - (w0[0] * 2100)) + (d41[0] * 2000)) - (d21[0] * 2000)) + (u3q[0] * 1750)) - (w1[0] * 1950)) + (w2[0] * 1950)) - (w3[0] * 1650)) + (w4[0] * 1650))) / 16384));
                var canopyMid14 = cleanZero(Math.trunc(((((((d52[1] * 3200) + (w5[1] * 3400)) + (w6[1] * 3300)) + (d51[1] * 3200)) + (w7[1] * 3284))) / 16384));
                var canopySide14 = cleanZero(Math.trunc(((((((d52[0] * 2900) - (w5[0] * 3100)) + (w6[0] * 3000)) - (d51[0] * 2900)) + (w7[0] * 3000))) / 16384));
                var sheenMid14 = cleanZero(Math.trunc((((((c1[1] * 4500) + (c2[1] * 4300)) + (c3[1] * 4000)) + (c4[1] * 3584))) / 16384));
                var sheenSide14 = cleanZero(Math.trunc((((((c1[0] * 4100) - (c2[0] * 3950)) + (c3[0] * 3650)) - (c4[0] * 3250))) / 16384));
                var sumMid = ((((cleanZero(Math.trunc(((bowMid14 * bowEnv14)) / 300)) + cleanZero(Math.trunc(((heartMid14 * heartEnv14)) / 128))) + cleanZero(Math.trunc(((canopyMid14 * canopyEnv14)) / 210))) + cleanZero(Math.trunc(((sheenMid14 * sheenEnv14)) / 320))) + stickTapA);
                var sumSide = ((((cleanZero(Math.trunc(((bowSide14 * bowEnv14)) / 340)) + cleanZero(Math.trunc(((heartSide14 * heartEnv14)) / 148))) + cleanZero(Math.trunc(((canopySide14 * canopyEnv14)) / 240))) + cleanZero(Math.trunc(((sheenSide14 * sheenEnv14)) / 360))) - cleanZero(Math.trunc((stickTapA) / 3)));
                outA[pi] = clampIntV3(cleanZero(Math.trunc(((sumMid * velScale10)) / 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
                outB[pi] = clampIntV3(cleanZero(Math.trunc(((sumSide * velScale10)) / 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
                pAtk20 = coreOps.stepEnvQ20(pAtk20, pAtkTau);
                pSus20 = coreOps.stepEnvQ20(pSus20, pSusTau);
              }
              return { "railA": outA, "railB": outB };
            }
            if ((seedKind === 2)) {
              var skinBaseT = clampIntV3(cleanZero(Math.trunc((freqsArr[0] || 920))), 360, 4800);
              var isSnareSkin = ((skinBaseT >= 1550) || (nV >= 2));
              var rp0 = computeRotorParamsQ20(skinBaseT);
              var rpEllip = computeRotorParamsQ20(cleanZero(Math.trunc(((skinBaseT * 99)) / 70)));
              var rpShell = computeRotorParamsQ20(truncDivV3((skinBaseT * ROSETTA_S34_E7[0]), ROSETTA_S34_E7[1]));
              var sx0 = rp0.x0Q20;
              var sy0 = 0;
              var sx1 = rpEllip.x0Q20;
              var sy1 = 0;
              var sx2 = rpShell.x0Q20;
              var sy2 = 0;
              var p5Drop20 = [320000, 680000, 1048576, 1480000][snapMode];
              var bodyEnv20 = ONE_Q20;
              var overEnv20 = ONE_Q20;
              var wireEnv20 = (isSnareSkin ? ONE_Q20 : 0);
              var skinTau = ((skinBaseT < 750) ? 9200 : (isSnareSkin ? 6800 : 12400));
              var rngWire = 305419896;
              var wireBp = 0;
              var wireLp = 0;
              var s20Blk3 = new Int32Array(3);
              for (var si = 0; si < nSamples; si++) {
                var curW0 = (rp0.wQ20 + cleanZero(Math.trunc(((rp0.wQ20 * (((p5Drop20) >>> 0) >>> (10)))) / 920)));
                var curW1 = (rpEllip.wQ20 + cleanZero(Math.trunc(((rpEllip.wQ20 * (((p5Drop20) >>> 0) >>> (11)))) / 1024)));
                p5Drop20 = coreOps.stepEnvQ20(p5Drop20, ((skinBaseT < 750) ? 780 : 1150));
                var nx0 = (sx0 - floorDivPow2V3((curW0 * sy0), ONE_Q20));
                var ny0 = (sy0 + floorDivPow2V3((curW0 * nx0), ONE_Q20));
                sx0 = nx0;
                sy0 = ny0;
                var nx1 = (sx1 - floorDivPow2V3((curW1 * sy1), ONE_Q20));
                var ny1 = (sy1 + floorDivPow2V3((curW1 * nx1), ONE_Q20));
                sx1 = nx1;
                sy1 = ny1;
                var nx2 = (sx2 - floorDivPow2V3((rpShell.wQ20 * sy2), ONE_Q20));
                var ny2 = (sy2 + floorDivPow2V3((rpShell.wQ20 * nx2), ONE_Q20));
                sx2 = nx2;
                sy2 = ny2;
                if (((si & 7) === 0)) {
                  s20Blk3[0] = 0;
                  s20Blk3[1] = 0;
                }
                s20Blk3[2] = clampIntV3(truncDivV3((ny0 * 12), ONE_Q20), (-20), 20);
                stepBlockFwd_waveChamber(chamber_waveChamber, s20Blk3, s20Blk3, 1);
                var memA = (((cleanZero(Math.trunc(((ny0 * (((bodyEnv20) >>> 0) >>> (6)))) / 16384)) + truncDivV3(((ny1 * (((overEnv20) >>> 0) >>> (6))) * 440), (16384 * 1024))) + truncDivV3(((ny2 * (((overEnv20) >>> 0) >>> (6))) * 260), (16384 * 1024))) + cleanZero(Math.trunc((s20Blk3[0]) / 64)));
                var memB = truncDivV3(((nx1 * (((overEnv20) >>> 0) >>> (6))) * 380), (16384 * 1024));
                if ((wireEnv20 > 2048)) {
                  rngWire = prngPort.stepFwd(rngWire);
                  var wNoise = (((prngOps.mixU32(rngWire) & 4095) - 2048) * 512);
                  var wHp = ((wNoise - wireLp) - cleanZero(Math.trunc(((wireBp * 480)) / 1024)));
                  wireBp += cleanZero(Math.trunc(((wHp * 310)) / 1024));
                  wireLp += cleanZero(Math.trunc(((wireBp * 310)) / 1024));
                  var wireSig = cleanZero(Math.trunc(((wireBp * (((wireEnv20) >>> 0) >>> (6)))) / 16384));
                  memA += wireSig;
                  memB -= cleanZero(Math.trunc((wireSig) / 2));
                  wireEnv20 = coreOps.stepEnvQ20(wireEnv20, 4600);
                }
                var atkS = ((si < 16) ? cleanZero(Math.trunc(((si * 1024)) / 16)) : 1024);
                outA[si] = clampIntV3(truncDivV3(((memA * 2280) * atkS), (1024 * 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
                outB[si] = clampIntV3(truncDivV3(((memB * 1600) * atkS), (1024 * 1024)), (-FULL_SCALE_24), FULL_SCALE_24);
                bodyEnv20 = coreOps.stepEnvQ20(bodyEnv20, skinTau);
                overEnv20 = coreOps.stepEnvQ20(overEnv20, cleanZero(Math.trunc((skinTau) / 3)));
              }
              return { "railA": outA, "railB": outB };
            }
            var voiceWeights10 = new Int32Array(nV);
            for (var vw = 0; vw < nV; vw++) {
              if ((nV <= 3)) {
                voiceWeights10[vw] = ((nV === 1) ? 1024 : ((nV === 2) ? 780 : [680, 560, 480][vw]));
              } else {
                var tapBps = ((vw < 4) ? ROSETTA_L01_UNITY_BPS4[vw] : 520);
                voiceWeights10[vw] = Math.max(220, cleanZero(Math.trunc(((tapBps * 1480)) / 10000)));
              }
            }
            var HARM_BASE16 = new Int32Array(16);
            for (var hh = 1; hh <= 16; hh++) {
              var baseW = truncDivV3((1024 * 18), ((12 + (3 * hh)) + cleanZero(Math.trunc(((hh * hh)) / 14))));
              if ((voicing === 0)) {
                if ((hh === 2)) {
                  baseW = cleanZero(Math.trunc(((baseW * 1420)) / 1024));
                } else if ((hh === 3)) {
                  baseW = cleanZero(Math.trunc(((baseW * 1320)) / 1024));
                } else if ((hh === 5)) {
                  baseW = cleanZero(Math.trunc(((baseW * 560)) / 1024));
                } else if (((hh >= 6) && (hh <= 12))) {
                  baseW = cleanZero(Math.trunc(((baseW * 1640)) / 1024));
                }
              } else if ((voicing === 1)) {
                if ((((hh & 1) === 0) && (hh <= 10))) {
                  baseW = cleanZero(Math.trunc(((baseW * 1680)) / 1024));
                } else if ((hh >= 11)) {
                  baseW = cleanZero(Math.trunc(((baseW * 780)) / 1024));
                }
              } else if ((voicing === 2)) {
                if (((hh >= 3) && (hh <= 15))) {
                  baseW = cleanZero(Math.trunc(((baseW * 1740)) / 1024));
                }
              } else {
                if (((((((hh === 2) || (hh === 3)) || (hh === 6)) || (hh === 9)) || (hh === 12)) || (hh === 15))) {
                  baseW = cleanZero(Math.trunc(((baseW * 1680)) / 1024));
                }
              }
              HARM_BASE16[(hh - 1)] = baseW;
            }
            var rW = new Int32Array(nV);
            var rX0 = new Int32Array(nV);
            var rX = new Int32Array(nV);
            var rY = new Int32Array(nV);
            var subW = ((seedKind === 1) ? new Int32Array(nV) : null);
            var subX = ((seedKind === 1) ? new Int32Array(nV) : null);
            var subY = ((seedKind === 1) ? new Int32Array(nV) : null);
            var subPrevY = ((seedKind === 1) ? new Int32Array(nV) : null);
            var subPhase = ((seedKind === 1) ? new Int32Array(nV) : null);
            var subGear = ((seedKind === 1) ? new Int32Array(nV) : null);
            var octTarget = ((((cfg.synchroOctave === 2) || (cfg.synchroOctave === 4)) || (cfg.synchroOctave === 8)) ? cleanZero(Math.trunc(cfg.synchroOctave)) : 1);
            var synLoadBps = ((cfg.synchroLoadBps > 0) ? clampIntV3(cleanZero(Math.trunc(cfg.synchroLoadBps)), 0, 54794158) : 0);
            var octTapV = new Int32Array(nV);
            var maxHarmArr = new Int32Array(nV);
            var onsetV = new Int32Array(nV);
            var ampEnv20 = new Int32Array(nV);
            var bloomEnv20 = new Int32Array(nV);
            var snapEnv20 = new Int32Array(nV);
            var ampTauV = new Int32Array(nV);
            var bloomTauV = new Int32Array(nV);
            var snapTauV = new Int32Array(nV);
            var slideFromT = ((cfg.slideFromTenths > 0) ? cleanZero(Math.trunc(cfg.slideFromTenths)) : 0);
            var slideSamples = ((slideFromT > 0) ? Math.min(cleanZero(Math.trunc((nSamples) / 3)), 2400) : 0);
            var rStartW = ((slideSamples > 0) ? new Int32Array(nV) : null);
            var isFastHybrid = Boolean(cfg.fastHybrid4x4);
            var numPrimeSets = ((isFastHybrid || (nV >= 3)) ? 4 : 8);
            var useTightPrimeGears = ((rsSpec.l12DriveBand >= 1) || isPalm);
            var penArcSpeed = (isPalm ? 148000 : [36000, 64000, 96000, 132000][snapMode]);
            var pbStates = [];
            var pbApexLatched = new Int32Array(nV);
            var s77ChokePair = [0, 0];
            for (var v = 0; v < nV; v++) {
              var fT = clampIntV3(cleanZero(Math.trunc((freqsArr[v] || 778))), 280, 36000);
              var rpS = computeRotorParamsQ20(fT);
              rW[v] = rpS.wQ20;
              rX0[v] = rpS.x0Q20;
              rX[v] = rpS.x0Q20;
              rY[v] = 0;
              pbStates.push(createPrimeBernstein4x8State(fT, numPrimeSets, useTightPrimeGears, penArcSpeed));
              pbApexLatched[v] = 0;
              if (rStartW) {
                var sT = ((v === 0) ? slideFromT : Math.max(250, truncDivV3((fT * slideFromT), Math.max(1, freqsArr[0]))));
                rStartW[v] = computeRotorParamsQ20(sT).wQ20;
              }
              if ((seedKind === 1)) {
                subW[v] = rpS.wQ20;
                subX[v] = rpS.x0Q20;
                subY[v] = 0;
                subPrevY[v] = 0;
                subPhase[v] = 0;
                subGear[v] = 2;
              }
              octTapV[v] = 1;
              maxHarmArr[v] = clampIntV3(truncDivV3(192000, fT), 2, (isPalm ? 10 : 16));
              onsetV[v] = (v * rollStep);
              ampEnv20[v] = ONE_Q20;
              bloomEnv20[v] = ONE_Q20;
              snapEnv20[v] = (isLegato ? 220000 : [0, 520000, 1048576, 1420000][snapMode]);
              ampTauV[v] = ((cfg.ampTauOverride > 0) ? cleanZero(Math.trunc(cfg.ampTauOverride)) : (isPalm ? ((voicing === 2) ? 4600 : 5800) : 118000));
              bloomTauV[v] = (isPalm ? 1350 : [140000, 42000, 24000, 16000][snapMode]);
              snapTauV[v] = (isPalm ? 680 : [2400, 1800, 1250, 880][snapMode]);
            }
            var velGain10 = (420 + cleanZero(Math.trunc(((velQ10 * 604)) / 1024)));
            var relRamp = Math.min(240, Math.max(32, cleanZero(Math.trunc((nSamples) / 16))));
            var rngPick = 19349663;
            var pickLp = 0;
            var pickRem = [0];
            var b4Shell = [0, 0, 0, 0];
            var tierGain4 = [0, 0, 0, 0];
            var voiBoost4 = ((voicing === 0) ? [1024, 1180, 1260, 940] : ((voicing === 1) ? [980, 1240, 1120, 820] : ((voicing === 2) ? [1120, 920, 1380, 1140] : [920, 1120, 1240, 1360])));
            var ysOct8 = new Int32Array(8);
            var s20StrBlk3 = new Int32Array(3);
            for (var i = 0; i < nSamples; i++) {
              var slideQ10 = 1024;
              if (((slideSamples > 0) && (i < slideSamples))) {
                var remSl = (slideSamples - i);
                var remPct = truncDivV3((remSl * 64), slideSamples);
                slideQ10 = (1024 - cleanZero(Math.trunc((((remPct * remPct) * remPct)) / 256)));
              }
              var sumA = 0;
              var sumB = 0;
              for (var k = 0; k < nV; k++) {
                var locI = (i - onsetV[k]);
                if (((locI < 0) || (ampEnv20[k] <= 2048))) {
                  continue;
                }
                var pbs = pbStates[k];
                var pbsR = pbs.r;
                var pbsX = pbs.x;
                var pbsY = pbs.y;
                var pbsW4 = pbs.wBase4;
                var yPrevM0 = pbsY[0];
                var firedM0 = false;
                for (var psS = 0; psS < numPrimeSets; psS++) {
                  for (var psK = 0; psK < 4; psK++) {
                    var wTier = pbsW4[psK];
                    if ((wTier <= 0)) {
                      continue;
                    }
                    if ((rStartW && (slideQ10 < 1024))) {
                      var wScale10 = truncDivV3((rStartW[k] * 1024), Math.max(1, rW[k]));
                      wTier = cleanZero(Math.trunc(((wTier * (wScale10 + cleanZero(Math.trunc((((1024 - wScale10) * slideQ10)) / 1024))))) / 1024));
                    }
                    var pIdx = ((psS * 4) + psK);
                    var sumGear = (pbsR[pIdx] + pbs.p[pIdx]);
                    if ((sumGear >= pbs.q[pIdx])) {
                      pbsR[pIdx] = (sumGear - pbs.q[pIdx]);
                      var xN0 = cleanZero((pbsX[pIdx] - floorDivPow2V3((wTier * pbsY[pIdx]), ONE_Q20)));
                      var yN0 = cleanZero((pbsY[pIdx] + floorDivPow2V3((wTier * xN0), ONE_Q20)));
                      pbsX[pIdx] = xN0;
                      pbsY[pIdx] = yN0;
                      if ((pIdx === 0)) {
                        firedM0 = true;
                      }
                    } else {
                      pbsR[pIdx] = sumGear;
                    }
                  }
                }
                if (((firedM0 && (yPrevM0 < 0)) && (pbsY[0] >= 0))) {
                  var phScat = (pbs.seamPhase & 3);
                  for (var ok = 1; ok < 4; ok++) {
                    if ((pbsW4[ok] > 0)) {
                      stepS44SetGroupInto(pbsX, 0, ok, phScat);
                      stepS44SetGroupInto(pbsY, 0, ok, phScat);
                      if ((numPrimeSets === 8)) {
                        stepS44SetGroupInto(pbsX, 4, ok, (phScat + 1));
                        stepS44SetGroupInto(pbsY, 4, ok, (phScat + 1));
                      }
                    }
                  }
                  pbs.seamPhase = ((pbs.seamPhase + 1) & 1023);
                  if ((octTarget > 1)) {
                    octTapV[k] = octTarget;
                  }
                  if ((pbApexLatched[k] === 0)) {
                    var sumPenK = (pbs.penRem + pbs.penP);
                    if ((sumPenK >= pbs.penQ)) {
                      pbs.penRem = (sumPenK - pbs.penQ);
                      var pxN = cleanZero((pbs.penX1 - floorDivPow2V3((pbs.penW1 * pbs.penY1), ONE_Q20)));
                      var pyN = cleanZero((pbs.penY1 + floorDivPow2V3((pbs.penW1 * pxN), ONE_Q20)));
                      pbs.penX1 = pxN;
                      pbs.penY1 = pyN;
                      if (((pxN <= 0) || (pyN >= ONE_Q20))) {
                        pbApexLatched[k] = 1;
                      }
                    } else {
                      pbs.penRem = sumPenK;
                    }
                  }
                }
                var vArc10 = ((pbApexLatched[k] === 1) ? 1024 : clampIntV3(floorDivPow2V3(pbs.penY1, 1024), 0, 1024));
                evalBernsteinCascade4Into(vArc10, b4Shell);
                tierGain4[0] = (820 + floorDivPow2V3(b4Shell[3], 2097152));
                tierGain4[1] = (320 + floorDivPow2V3(b4Shell[2], 1048576));
                tierGain4[2] = floorDivPow2V3(b4Shell[1], 1048576);
                tierGain4[3] = floorDivPow2V3(b4Shell[0], 1048576);
                var octMidA = 0;
                var octSideB = 0;
                for (var tk = 0; tk < 4; tk++) {
                  var wT = pbsW4[tk];
                  if (((wT <= 0) || (tierGain4[tk] <= 0))) {
                    continue;
                  }
                  if (isFastHybrid) {
                    var rBase = tk;
                    ysOct8[0] = pbsY[rBase];
                    ysOct8[1] = pbsY[(4 + rBase)];
                    ysOct8[2] = pbsY[(8 + rBase)];
                    ysOct8[3] = pbsY[(12 + rBase)];
                  } else {
                    for (var ts = 0; ts < numPrimeSets; ts++) {
                      if (((numPrimeSets === 8) && ((ts === 2) || (ts === 6)))) {
                        continue;
                      }
                      var rIdx = ((ts * 4) + tk);
                      var xNextEst = (pbsX[rIdx] - floorDivPow2V3((wT * pbsY[rIdx]), ONE_Q20));
                      var yNextEst = (pbsY[rIdx] + floorDivPow2V3((wT * xNextEst), ONE_Q20));
                      var smoothY20 = (pbsY[rIdx] + truncDivV3(((yNextEst - pbsY[rIdx]) * pbsR[rIdx]), pbs.q[rIdx]));
                      ysOct8[ts] = smoothY20;
                    }
                  }
                  var aTier = ((numPrimeSets === 8) ? (2 * (ysOct8[0] - ysOct8[4])) : (2 * (ysOct8[0] - ysOct8[2])));
                  var bTier = ((numPrimeSets === 8) ? ((ysOct8[1] - ysOct8[5]) - (ysOct8[3] - ysOct8[7])) : (ysOct8[1] - ysOct8[3]));
                  var gComb10 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((L01_UNITY_TAPS_BPS4[tk] * tierGain4[tk])) / 10000)) * voiBoost4[tk])) / 1024));
                  if (((octTapV[k] > 1) && (((octTapV[k] === 2) && (tk === 1)) || ((octTapV[k] >= 4) && (tk === 2))))) {
                    gComb10 = (gComb10 + 420);
                  }
                  octMidA += cleanZero(Math.trunc(((aTier * gComb10)) / 1024));
                  octSideB += cleanZero(Math.trunc(((bTier * gComb10)) / 1024));
                }
                var snap10 = (((snapEnv20[k]) >>> 0) >>> (10));
                var strSigA = octMidA;
                var strSigB = octSideB;
                if ((!isFastHybrid)) {
                  var wUse = rW[k];
                  if ((rStartW && (slideQ10 < 1024))) {
                    wUse = (rStartW[k] + cleanZero(Math.trunc((((rW[k] - rStartW[k]) * slideQ10)) / 1024)));
                  }
                  var xPrevK = rX[k];
                  var yCurK = rY[k];
                  var xNextK = (xPrevK - floorDivPow2V3((wUse * yCurK), ONE_Q20));
                  var cCentered = clampIntV3(truncDivV3(((xPrevK + xNextK) * ONE_Q20), (2 * rX0[k])), (-ONE_Q20), ONE_Q20);
                  var yNextK = (yCurK + floorDivPow2V3((wUse * xNextK), ONE_Q20));
                  rX[k] = xNextK;
                  rY[k] = yNextK;
                  var bloom10 = (((bloomEnv20[k]) >>> 0) >>> (10));
                  var limH = Math.min(8, maxHarmArr[k]);
                  var uPrev = ONE_Q20;
                  var uCur = (2 * cCentered);
                  var chebA = cleanZero(Math.trunc(((yCurK * HARM_BASE16[0])) / 1024));
                  var chebB = cleanZero(Math.trunc(((cCentered * 260)) / 1024));
                  for (var h = 2; h <= limH; h++) {
                    var sinH = truncDivV3((yCurK * uCur), ONE_Q20);
                    var hWeight10 = HARM_BASE16[(h - 1)];
                    if ((h >= 4)) {
                      var dyn10 = ((180 + cleanZero(Math.trunc(((bloom10 * 640)) / 1024))) + cleanZero(Math.trunc((((snap10 * Math.min(8, (h - 2))) * 120)) / 1024)));
                      hWeight10 = cleanZero(Math.trunc(((hWeight10 * dyn10)) / 1024));
                    } else if (((h === 2) || (h === 3))) {
                      var lowBloom10 = ((720 + cleanZero(Math.trunc(((bloom10 * 264)) / 1024))) + cleanZero(Math.trunc(((snap10 * 180)) / 1024)));
                      hWeight10 = cleanZero(Math.trunc(((hWeight10 * lowBloom10)) / 1024));
                    }
                    var termH = cleanZero(Math.trunc(((sinH * hWeight10)) / 1024));
                    chebA += termH;
                    if (((h & 1) === 0)) {
                      chebB += cleanZero(Math.trunc(((termH * 320)) / 1024));
                    } else {
                      chebB -= cleanZero(Math.trunc(((termH * 280)) / 1024));
                    }
                    if ((h < limH)) {
                      var uNext = (truncDivV3(((2 * cCentered) * uCur), ONE_Q20) - uPrev);
                      uPrev = uCur;
                      uCur = uNext;
                    }
                  }
                  strSigA = cleanZero(Math.trunc((((octMidA * 5858) + (chebA * 4142))) / 10000));
                  strSigB = cleanZero(Math.trunc((((octSideB * 6800) + (chebB * 3200))) / 10000));
                }
                if (((seedKind === 1) && (k === 0))) {
                  subPhase[k] += 1;
                  if ((subPhase[k] >= subGear[k])) {
                    subPhase[k] = 0;
                    var syPrev = subY[k];
                    var sxN = (subX[k] - floorDivPow2V3((subW[k] * syPrev), ONE_Q20));
                    var syN = (syPrev + floorDivPow2V3((subW[k] * sxN), ONE_Q20));
                    subPrevY[k] = syPrev;
                    subX[k] = sxN;
                    subY[k] = syN;
                    if (((synLoadBps > 0) && gearPort.ops.isTurnaroundSeam(syPrev, syN))) {
                      subGear[k] = gearPort.ops.targetGearHysteresis(synLoadBps, subGear[k]);
                    }
                  }
                  var syInterp = ((subGear[k] <= 1) ? subY[k] : (subPrevY[k] + truncDivV3(((subY[k] - subPrevY[k]) * (subPhase[k] + 1)), subGear[k])));
                  strSigA += cleanZero(Math.trunc(((syInterp * 540)) / 1024));
                  strSigB += cleanZero(Math.trunc(((subX[k] * 220)) / 1024));
                }
                if ((((locI < 384) && (snap10 > 64)) && (!isLegato))) {
                  rngPick = prngPort.stepFwd(rngPick);
                  var pRaw = (((prngOps.mixU32(rngPick) & 2047) - 1024) * 512);
                  pickLp += phiCarryDivInto(((pRaw - pickLp) * 380), 1024, pickRem, 0);
                  var pickClick = truncDivV3((((pRaw - pickLp) * snap10) * (384 - locI)), (1024 * 384));
                  strSigA += pickClick;
                  strSigB += cleanZero(Math.trunc((pickClick) / 2));
                }
                var env14 = (((ampEnv20[k]) >>> 0) >>> (6));
                var atkRamp = ((locI < 16) ? cleanZero(Math.trunc(((locI * 1024)) / 16)) : 1024);
                var vScale10 = cleanZero(Math.trunc(((voiceWeights10[k] * velGain10)) / 1024));
                sumA += truncDivV3(((cleanZero(Math.trunc(((strSigA * env14)) / 16384)) * vScale10) * atkRamp), (1024 * 1024));
                sumB += truncDivV3(((cleanZero(Math.trunc(((strSigB * env14)) / 16384)) * vScale10) * atkRamp), (1024 * 1024));
                ampEnv20[k] = coreOps.stepEnvQ20(ampEnv20[k], ampTauV[k]);
                bloomEnv20[k] = coreOps.stepEnvQ20(bloomEnv20[k], bloomTauV[k]);
                snapEnv20[k] = coreOps.stepEnvQ20(snapEnv20[k], snapTauV[k]);
              }
              if (((i & 7) === 0)) {
                s20StrBlk3[0] = 0;
                s20StrBlk3[1] = 0;
              }
              s20StrBlk3[2] = clampIntV3(cleanZero(Math.trunc((sumA) / 262144)), (-20), 20);
              stepBlockFwd_waveChamber(chamber_waveChamber, s20StrBlk3, s20StrBlk3, 1);
              var outValA = (cleanZero(Math.trunc(((sumA * 1820)) / 1024)) + (isLinTapEv ? 0 : cleanZero(Math.trunc((s20StrBlk3[0]) / 64))));
              var outValB = cleanZero(Math.trunc(((sumB * 1420)) / 1024));
              if ((i >= (nSamples - relRamp))) {
                var remT = ((nSamples - 1) - i);
                outValA = truncDivV3((outValA * remT), relRamp);
                outValB = truncDivV3((outValB * remT), relRamp);
              }
              outA[i] = clampIntV3(outValA, (-FULL_SCALE_24), FULL_SCALE_24);
              outB[i] = clampIntV3(outValB, (-FULL_SCALE_24), FULL_SCALE_24);
            }
            return { "railA": outA, "railB": outB };
          }
          function processRosettaChain3TapInt24(railA, railB, rsSpecIn, optLinearTap) {
            /* @dqf:L1297 [? DAMPER] */
            var coreOps = corePort.ops;
            var rs = decodeRS1Strict(encodeRS1Strict((rsSpecIn || {})));
            var isLinTap = Boolean((((optLinearTap === true) || (optLinearTap === 1)) || ((optLinearTap && ((typeof (optLinearTap)) === "object")) && optLinearTap.tapLinear)));
            var effDriveBand = (isLinTap ? 0 : rs.l12DriveBand);
            var n = (railA ? railA.length : 0);
            var tap1 = new Int32Array(n);
            var tap2 = new Int32Array(n);
            var tap3 = new Int32Array(n);
            var pcmL = new Int32Array(n);
            var pcmR = new Int32Array(n);
            if ((n === 0)) {
              return { "tap1Pcm": tap1, "tap2Pcm": tap2, "tap3Pcm": tap3, "pcmL": pcmL, "pcmR": pcmR };
            }
            var isPerc = ((rs.seedKind === 2) || (rs.seedKind === 3));
            var preHpLp1 = 0;
            var preHpLp2 = 0;
            var preMidBp = 0;
            var preMidLp = 0;
            var cabChestLp = 0;
            var cabChestBp = 0;
            var cabBoxLp = 0;
            var cabBoxBp = 0;
            var silkPole1 = 0;
            var trackHpLp = 0;
            var dcAcc = 0;
            var rem = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            var coneSvf8 = new Int32Array(8);
            coneSvf8[6] = 322;
            coneSvf8[7] = 480;
            var chainWave3 = new Int32Array(3);
            var quadPhase = 0;
            var bodyMode = rs.resonatorBody;
            var stereoMode = rs.galoisStereo;
            var bWidth10 = [0, 340, 640, 560][stereoMode];
            for (var i = 0; i < n; i++) {
              var aDry = railA[i];
              var bDry = (railB ? railB[i] : 0);
              tap1[i] = aDry;
              var driveIn = aDry;
              if (((!isPerc) && (effDriveBand >= 1))) {
                preHpLp1 += phiCarryDivInto(((aDry - preHpLp1) * 28), 1024, rem, 0);
                var hp1 = (aDry - preHpLp1);
                preHpLp2 += phiCarryDivInto(((hp1 - preHpLp2) * 24), 1024, rem, 12);
                var tight = (hp1 - preHpLp2);
                var mHp = ((tight - preMidLp) - phiCarryDivInto((preMidBp * 540), 1024, rem, 1));
                preMidBp = clampIntV3((preMidBp + phiCarryDivInto((mHp * 176), 1024, rem, 2)), (-FULL_SCALE_24), FULL_SCALE_24);
                preMidLp = clampIntV3((preMidLp + phiCarryDivInto((preMidBp * 176), 1024, rem, 3)), (-FULL_SCALE_24), FULL_SCALE_24);
                driveIn = (tight + cleanZero(Math.trunc(((preMidBp * 820)) / 1024)));
              }
              var driven24 = applyL12FourBandCushionInt24(driveIn, effDriveBand);
              tap2[i] = driven24;
              var shaped = driven24;
              if (((bodyMode > 0) && (rs.seedKind !== 3))) {
                if (((i & 7) === 0)) {
                  chainWave3[0] = 0;
                  chainWave3[1] = 0;
                }
                chainWave3[2] = clampIntV3(cleanZero(Math.trunc((driven24) / 262144)), (-20), 20);
                stepBlockFwd_waveChamber(chamber_waveChamber, chainWave3, chainWave3, 1);
                var chHp = ((shaped - cabChestLp) - phiCarryDivInto((cabChestBp * 520), 1024, rem, 4));
                cabChestBp = clampIntV3((cabChestBp + phiCarryDivInto((chHp * 15), 1024, rem, 5)), (-FULL_SCALE_24), FULL_SCALE_24);
                cabChestLp = clampIntV3((cabChestLp + phiCarryDivInto((cabChestBp * 15), 1024, rem, 6)), (-FULL_SCALE_24), FULL_SCALE_24);
                var bxHp = ((shaped - cabBoxLp) - phiCarryDivInto((cabBoxBp * 540), 1024, rem, 7));
                cabBoxBp = clampIntV3((cabBoxBp + phiCarryDivInto((bxHp * 62), 1024, rem, 8)), (-FULL_SCALE_24), FULL_SCALE_24);
                cabBoxLp = clampIntV3((cabBoxLp + phiCarryDivInto((cabBoxBp * 62), 1024, rem, 9)), (-FULL_SCALE_24), FULL_SCALE_24);
                coneSvf8[0] = shaped;
                stepBlockFwd_svfChamber(chamber_svfChamber, coneSvf8, coneSvf8, 1);
                var cabConeBp = coneSvf8[1];
                var chestG = ((bodyMode === 2) ? 420 : 280);
                var boxCut = ((bodyMode === 2) ? (-560) : ((bodyMode === 3) ? (-240) : (-380)));
                var coneG = ((bodyMode === 3) ? 920 : ((bodyMode === 2) ? 780 : 720));
                shaped = ((((shaped + cleanZero(Math.trunc(((cabChestBp * chestG)) / 1024))) + cleanZero(Math.trunc(((cabBoxBp * boxCut)) / 1024))) + cleanZero(Math.trunc(((cabConeBp * coneG)) / 1024))) + cleanZero(Math.trunc((chainWave3[0]) / 64)));
                silkPole1 += phiCarryDivInto(((shaped - silkPole1) * 680), 1024, rem, 10);
                trackHpLp += phiCarryDivInto(((silkPole1 - trackHpLp) * (isPerc ? 5 : 15)), 1024, rem, 11);
                shaped = (silkPole1 - trackHpLp);
              }
              var dcR = coreOps.stepDcBlockQ18(shaped, dcAcc);
              dcAcc = dcR[1];
              var finalA = clampIntV3(dcR[0], (-FULL_SCALE_24), FULL_SCALE_24);
              tap3[i] = finalA;
              var bTerm = cleanZero(Math.trunc(((bDry * bWidth10)) / 1024));
              if ((stereoMode === 3)) {
                quadPhase = ((quadPhase + 1) % 26666);
                var qTri = ((quadPhase < 13333) ? (quadPhase - 6666) : (20000 - quadPhase));
                bTerm = cleanZero(Math.trunc(((bTerm * qTri)) / 6666));
              }
              var bSqrt2 = floorDivPow2V3((bTerm * 92682), 65536);
              pcmL[i] = bSqrt2;
            }
            var maxJointRs = 0;
            for (var ji = 0; ji < n; ji++) {
              var jAbs = (Math.abs(tap3[ji]) + Math.abs(pcmL[ji]));
              if ((jAbs > maxJointRs)) {
                maxJointRs = jAbs;
              }
            }
            var jointScale14 = ((maxJointRs > FULL_SCALE_24) ? Math.max(1, truncDivV3((FULL_SCALE_24 * 16384), maxJointRs)) : 16384);
            var stereoBlk = new Int32Array((n * 2));
            for (var pi2 = 0; pi2 < n; pi2++) {
              var aReg = ((jointScale14 < 16384) ? cleanZero(cleanZero(Math.trunc(((tap3[pi2] * jointScale14)) / 16384))) : tap3[pi2]);
              var bReg = ((jointScale14 < 16384) ? cleanZero(cleanZero(Math.trunc(((pcmL[pi2] * jointScale14)) / 16384))) : pcmL[pi2]);
              tap3[pi2] = aReg;
              stereoBlk[(pi2 * 2)] = aReg;
              stereoBlk[((pi2 * 2) + 1)] = bReg;
            }
            stepBlockFwd_galoisBus(chamber_galoisBus, stereoBlk, stereoBlk, n);
            for (var pi3 = 0; pi3 < n; pi3++) {
              pcmL[pi3] = stereoBlk[(pi3 * 2)];
              pcmR[pi3] = stereoBlk[((pi3 * 2) + 1)];
            }
            if ((n >= 64)) {
              tap1[0] = 0;
              tap1[(n - 1)] = 0;
              tap2[0] = 0;
              tap2[(n - 1)] = 0;
              tap3[0] = 0;
              tap3[(n - 1)] = 0;
              pcmL[0] = 0;
              pcmL[(n - 1)] = 0;
              pcmR[0] = 0;
              pcmR[(n - 1)] = 0;
            }
            return { "tap1Pcm": tap1, "tap2Pcm": tap2, "tap3Pcm": tap3, "pcmL": pcmL, "pcmR": pcmR };
          }
          function stepRosettaConeSvfFwd(vec8) {
            /* @dqf:L1448 [+ TORQUE] */
            return stepSignedFwd_svfChamber(chamber_svfChamber, vec8);
          }
          function stepRosettaConeSvfRev(vec8) {
            /* @dqf:L1454 [+ TORQUE] */
            return stepSignedRev_svfChamber(chamber_svfChamber, vec8);
          }
          function unmixRosettaStereoBlockInt24(pcmL, pcmR) {
            /* @dqf:L1460 [+ TORQUE] */
            var n = (pcmL ? pcmL.length : 0);
            if (((!pcmR) || (pcmR.length !== n))) {
              throw new RangeError("dqf.rosetta_synth.unmixRosettaStereoBlockInt24: mismatched L/R lengths.");
            }
            var blk = new Int32Array((n * 2));
            for (var i = 0; i < n; i++) {
              blk[(i * 2)] = pcmL[i];
              blk[((i * 2) + 1)] = pcmR[i];
            }
            stepBlockRev_galoisBus(chamber_galoisBus, blk, blk, n);
            var outA = new Int32Array(n);
            var outB = new Int32Array(n);
            for (var j = 0; j < n; j++) {
              outA[j] = blk[(j * 2)];
              outB[j] = blk[((j * 2) + 1)];
            }
            return { "railA": outA, "railB": outB };
          }
          function verifyCompiledBrick() {
            var dChamber_waveChamber = chamber_waveChamber.stepBusFwd([54794158, 54794158, 54794158]);
            var bChamber_waveChamber = chamber_waveChamber.stepBusRev(dChamber_waveChamber);
            if (!DQF.deepEq(bChamber_waveChamber, [54794158, 54794158, 54794158])) return false;
            var threwFuse_waveChamber = false;
            try { chamber_waveChamber.stepBusFwd([4294967295, 54794158, 54794158]); } catch (ef) { threwFuse_waveChamber = ef instanceof RangeError; }
            if (!threwFuse_waveChamber || chamber_waveChamber.inspectBus().tripped !== 1) return false;
            var dChamber_galoisBus = chamber_galoisBus.stepBusFwd([8388607, 8388607]);
            var bChamber_galoisBus = chamber_galoisBus.stepBusRev(dChamber_galoisBus);
            if (!DQF.deepEq(bChamber_galoisBus, [8388607, 8388607])) return false;
            var threwFuse_galoisBus = false;
            try { chamber_galoisBus.stepBusFwd([4294967295, 8388607]); } catch (ef) { threwFuse_galoisBus = ef instanceof RangeError; }
            if (!threwFuse_galoisBus || chamber_galoisBus.inspectBus().tripped !== 1) return false;
            var dChamber_s44Chamber = chamber_s44Chamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_s44Chamber = chamber_s44Chamber.stepBusRev(dChamber_s44Chamber);
            if (!DQF.deepEq(bChamber_s44Chamber, [54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_s44Chamber = false;
            try { chamber_s44Chamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_s44Chamber = ef instanceof RangeError; }
            if (!threwFuse_s44Chamber || chamber_s44Chamber.inspectBus().tripped !== 1) return false;
            var dChamber_svfChamber = chamber_svfChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_svfChamber = chamber_svfChamber.stepBusRev(dChamber_svfChamber);
            if (!DQF.deepEq(bChamber_svfChamber, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_svfChamber = false;
            try { chamber_svfChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_svfChamber = ef instanceof RangeError; }
            if (!threwFuse_svfChamber || chamber_svfChamber.inspectBus().tripped !== 1) return false;
            if (!rawRS1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeRS1Strict(106496); },
              function () { decodeRS1Strict((102400 * 2 + 1) / 2); },
              function () { decodeRS1Strict(-1 * 0); },
              function () { unpackAndHealRS1Strict("ZZ900000000"); },
              function () { encodeRS1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var orb0 = { "frameTag": "RS1_ORBIT_STATE", "wQ20": 10679, "x0Q20": 1048563, "xQ20": 1048563, "yQ20": 0, "dcA": 17, "dcB": (-12), "weylK": 17, "wordIdx": 0, "band": 0 };
            var curOrb = orb0;
            for (var oi = 0; oi < 8; oi++) {
              curOrb = stepRs1OrbitFwd(curOrb);
            }
            for (var oj = 0; oj < 8; oj++) {
              curOrb = stepRs1OrbitRev(curOrb);
            }
            if (!(DQF.deepEq(curOrb, orb0))) return false;
            var testFreqs = [778, 4400];
            for (var tf = 0; tf < testFreqs.length; tf++) {
              var rp = computeRotorParamsQ20(testFreqs[tf]);
              var xy = [rp.x0Q20, 0];
              for (var s = 0; s < 12000; s++) {
                stepSymplecticRotorFwdInto(xy, rp.wQ20);
              }
              if (!((!((xy[0] === rp.x0Q20) && (xy[1] === 0))))) return false;
              for (var r = 0; r < 12000; r++) {
                stepSymplecticRotorRevInto(xy, rp.wQ20);
              }
              if (!(((xy[0] === rp.x0Q20) && (xy[1] === 0)))) return false;
            }
            var strEv = renderRosettaSeedEventInt24([778, 1167, 1556], 2400, { "rsSpec": RS1_PRESETS[0].spec });
            var subEv = renderRosettaSeedEventInt24([778], 1200, { "rsSpec": { "seedKind": 1, "hyperVoicing": 0, "snapBloom": 2, "l12DriveBand": 1, "resonatorBody": 1, "galoisStereo": 1 } });
            var dry0Ev = renderRosettaSeedEventInt24([778], 1200, { "rsSpec": { "seedKind": 0, "hyperVoicing": 0, "snapBloom": 2, "l12DriveBand": 1, "resonatorBody": 1, "galoisStereo": 1 } });
            var sknEv = renderRosettaSeedEventInt24([580], 2400, { "rsSpec": RS1_PRESETS[4].spec });
            var pltEv = renderRosettaSeedEventInt24([3200], 2400, { "rsSpec": RS1_PRESETS[5].spec });
            var subDiff = 0;
            for (var sd = 0; sd < 1200; sd++) {
              if ((subEv.railA[sd] !== dry0Ev.railA[sd])) {
                subDiff += 1;
              }
            }
            if (!((subDiff >= 100))) return false;
            var chStr = processRosettaChain3TapInt24(strEv.railA, strEv.railB, RS1_PRESETS[0].spec);
            var pkStr = 0;
            var pkSkn = 0;
            var pkPlt = 0;
            for (var i = 16; i < 2300; i++) {
              pkStr = Math.max(pkStr, Math.abs(chStr.tap3Pcm[i]));
              pkSkn = Math.max(pkSkn, Math.abs(sknEv.railA[i]));
              pkPlt = Math.max(pkPlt, Math.abs(pltEv.railA[i]));
              if (!(((chStr.pcmL[i] + chStr.pcmR[i]) === (2 * chStr.tap3Pcm[i])))) return false;
            }
            var unmixedStr = unmixRosettaStereoBlockInt24(chStr.pcmL, chStr.pcmR);
            for (var ui = 0; ui < chStr.tap3Pcm.length; ui++) {
              if (!((unmixedStr.railA[ui] === chStr.tap3Pcm[ui]))) return false;
            }
            var hotA = new Int32Array(256);
            var hotB = new Int32Array(256);
            for (var hi = 1; hi < 255; hi++) {
              hotA[hi] = (((hi & 1) === 0) ? 7400000 : (-7400000));
              hotB[hi] = (((hi & 2) === 0) ? 6200000 : (-6200000));
            }
            var chHot = processRosettaChain3TapInt24(hotA, hotB, { "seedKind": 0, "hyperVoicing": 0, "snapBloom": 2, "l12DriveBand": 3, "resonatorBody": 0, "galoisStereo": 2 });
            for (var hj = 0; hj < 256; hj++) {
              if (!(((chHot.pcmL[hj] + chHot.pcmR[hj]) === (2 * chHot.tap3Pcm[hj])))) return false;
            }
            if (!(((((pkStr >= 250000) && (pkStr <= 6500000)) && (pkSkn >= 150000)) && (pkPlt >= 80000)))) return false;
            var rsPltLp1 = 0;
            var rsPltRem1 = 0;
            var rsPltLp2 = 0;
            var rsPltRem2 = 0;
            var rsPltELow = 1;
            var rsPltETot = 1;
            for (var rpi = 0; rpi < pltEv.railA.length; rpi++) {
              var rxv = pltEv.railA[rpi];
              var rAcc1 = (((rxv - rsPltLp1) * 96) + rsPltRem1);
              rsPltLp1 += (((rAcc1 - (rAcc1 & 1023)) / 1024) || 0);
              rsPltRem1 = (rAcc1 & 1023);
              var rAcc2 = (((rsPltLp1 - rsPltLp2) * 96) + rsPltRem2);
              rsPltLp2 += (((rAcc2 - (rAcc2 & 1023)) / 1024) || 0);
              rsPltRem2 = (rAcc2 & 1023);
              var rlv8 = (((rsPltLp2 - (rsPltLp2 & 255)) / 256) || 0);
              var rxv8 = (((rxv - (rxv & 255)) / 256) || 0);
              rsPltELow += (rlv8 * rlv8);
              rsPltETot += (rxv8 * rxv8);
            }
            if (!((truncDivV3((rsPltELow * 10000), rsPltETot) < 450))) return false;
            if (!((applyL12FourBandCushionInt24(6400000, 0) === 6400000))) return false;
            if (!((applyL12FourBandCushionInt24((-6400000), 0) === (-6400000)))) return false;
            var remTest = new Int32Array(1);
            if (!(((phiCarryDivInto((-500), 1024, remTest, 0) === (-1)) && (remTest[0] === 524)))) return false;
            var pltHitB = renderRosettaSeedEventInt24([3200], 512, { "rsSpec": RS1_PRESETS[5].spec, "hitSeed": 99 });
            var hitDiff = 0;
            for (var hd = 0; hd < 512; hd++) {
              if ((pltHitB.railA[hd] !== pltEv.railA[hd])) {
                hitDiff += 1;
              }
            }
            if (!((hitDiff >= 64))) return false;
            var synEv = renderRosettaSeedEventInt24([778], 1200, { "rsSpec": { "seedKind": 1, "hyperVoicing": 0, "snapBloom": 2, "l12DriveBand": 1, "resonatorBody": 1, "galoisStereo": 1 }, "synchroLoadBps": 19000, "synchroOctave": 4 });
            var synDiff = 0;
            for (var sdi = 0; sdi < 1200; sdi++) {
              if ((synEv.railA[sdi] !== subEv.railA[sdi])) {
                synDiff += 1;
              }
            }
            if (!((synDiff >= 100))) return false;
            var chSyn = processRosettaChain3TapInt24(synEv.railA, synEv.railB, RS1_PRESETS[2].spec);
            for (var syi = 0; syi < chSyn.tap3Pcm.length; syi++) {
              if (!(((chSyn.pcmL[syi] + chSyn.pcmR[syi]) === (2 * chSyn.tap3Pcm[syi])))) return false;
            }
            if (!((applyL12FourBandCushionInt24(100000, 1) === (-applyL12FourBandCushionInt24((-100000), 1))))) return false;
            if (!((applyL12FourBandCushionInt24(80000, 2) === (-applyL12FourBandCushionInt24((-80000), 2))))) return false;
            var brk0 = applyS77DeadbeatBrake2Tick([31415, (-27182)]);
            if (!(((brk0[0] === 0) && (brk0[1] === 0)))) return false;
            var pb0 = createPrimeBernstein4x8State(1468, 8, true, 32000);
            var pbCur = pb0;
            var bChk4 = [0, 0, 0, 0];
            for (var pbt = 0; pbt < 1024; pbt++) {
              pbCur = stepPrimeBernstein4x8Fwd(pbCur);
              evalBernsteinCascade4Into(floorDivPow2V3(pbCur.penY1, 1024), bChk4);
              if (!(((((bChk4[0] + bChk4[1]) + bChk4[2]) + bChk4[3]) === TWO_30_BERNSTEIN))) return false;
            }
            if (!(((pbCur.seamPhase > 0) && (pbCur.penY1 > 0)))) return false;
            for (var pbr = 0; pbr < 1024; pbr++) {
              pbCur = stepPrimeBernstein4x8Rev(pbCur);
            }
            if (!(((((pbCur.penRem === pb0.penRem) && (pbCur.penX1 === pb0.penX1)) && (pbCur.penY1 === pb0.penY1)) && (pbCur.seamPhase === 0)))) return false;
            for (var pbi = 0; pbi < 32; pbi++) {
              if (!((((pbCur.r[pbi] === pb0.r[pbi]) && (pbCur.x[pbi] === pb0.x[pbi])) && (pbCur.y[pbi] === pb0.y[pbi])))) return false;
            }
            var opaqueCode = encodeRS1Strict(RS1_PRESETS[0].spec);
            var opEv = renderRosettaSeedEventInt24([778, 1167], 512, { "rsCode12": opaqueCode, "tapLinear": true });
            var chLin = processRosettaChain3TapInt24(opEv.railA, opEv.railB, opaqueCode, 1);
            var chDrv = processRosettaChain3TapInt24(opEv.railA, opEv.railB, opaqueCode, 0);
            var linVsDrvDiff = 0;
            for (var lci = 0; lci < 512; lci++) {
              if (!(((chLin.pcmL[lci] + chLin.pcmR[lci]) === (2 * chLin.tap3Pcm[lci])))) return false;
              if (!((chLin.tap2Pcm[lci] === chLin.tap1Pcm[lci]))) return false;
              if ((chLin.tap2Pcm[lci] !== chDrv.tap2Pcm[lci])) {
                linVsDrvDiff += 1;
              }
            }
            if (!((linVsDrvDiff >= 64))) return false;
            var svfInit8 = [1234567, (-234567), 345678, 511, 257, 769, 322, 480];
            var svfOut8 = stepRosettaConeSvfFwd(svfInit8);
            var svfBack8 = stepRosettaConeSvfRev(svfOut8);
            if (!(DQF.deepEq(svfBack8, svfInit8))) return false;
            return true;
          }
          var _opsObj = {
            chamber_waveChamber: chamber_waveChamber,
            chamber_galoisBus: chamber_galoisBus,
            chamber_s44Chamber: chamber_s44Chamber,
            chamber_svfChamber: chamber_svfChamber,
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            L01_UNITY_TAPS_BPS4: L01_UNITY_TAPS_BPS4,
            RS1_BASE: 102400,
            RS1_SPAN: 4096,
            DATUM_CODE: encodeRS1Strict(RS1_PRESETS[0].spec),
            PRESETS: RS1_PRESETS,
            packPatchHex: packRS1HexStrict,
            unpackAndHealPatchHex: unpackAndHealRS1Strict,
            getPresetById: rawRS1Codec.getPresetById,
            RS_PRESETS_6: RS1_PRESETS,
            encodeRs12: encodeRs12,
            decodeRs12: decodeRs12,
            stepSymplecticRotorFwdInto: stepSymplecticRotorFwdInto,
            stepSymplecticRotorRevInto: stepSymplecticRotorRevInto,
            stepRs1OrbitFwd: stepRs1OrbitFwd,
            stepRs1OrbitRev: stepRs1OrbitRev,
            computeRotorParamsQ20: computeRotorParamsQ20,
            applyL12FourBandCushionInt24: applyL12FourBandCushionInt24,
            evalBernsteinCascade4Into: evalBernsteinCascade4Into,
            applyS77DeadbeatBrake2Tick: applyS77DeadbeatBrake2Tick,
            createPrimeBernstein4x8State: createPrimeBernstein4x8State,
            stepPrimeBernstein4x8Fwd: stepPrimeBernstein4x8Fwd,
            stepPrimeBernstein4x8Rev: stepPrimeBernstein4x8Rev,
            renderRosettaSeedEventInt24: renderRosettaSeedEventInt24,
            processRosettaChain3TapInt24: processRosettaChain3TapInt24,
            unmixRosettaStereoBlockInt24: unmixRosettaStereoBlockInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeRS1Strict,
            decode: decodeRS1Strict,
            stepFwd: stepRs1OrbitFwd,
            stepRev: stepRs1OrbitRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_synth);
    })();

    return DQF;
  }

  install_rosetta_synth._dqfInstallId = "install_rosetta_synth";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_rosetta_synth);
  }
  if (root && root.DQF) {
    root.DQF.install_rosetta_synth = install_rosetta_synth;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_rosetta_synth: install_rosetta_synth };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
