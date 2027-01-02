/* @dqf-generated-from src/dqf/orbital/stacked_voice.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/orbital/stacked_voice.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/orbital/stacked_voice.cart.dqf
 * Bricks (1): dqf.orbital_stacked_voice
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_orbital_stacked_voice(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0058071:AF95:037:62919";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var euclidModV3 = _v3.euclidModV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;
    var assertOrbitalPort = DQF.assertOrbitalPort;

    (function registerCartridgeScope_0() {
      var OV1_PRESETS = [
      {
            "id": "ov_clean_alder_chime",
            "title": "Clean 3-Shell Alder Chime (Band 0 Glass)",
            "label": "Clean 3-Shell Alder Chime (Band 0 Glass)",
            "spec": {
                  "stackTopology": 0,
                  "bodyRecoil": 1,
                  "biteMoon": 1,
                  "primeGear": 1,
                  "l12Cushion": 0,
                  "stereoField": 1
            }
      },
      {
            "id": "ov_saturated_wall_stack",
            "title": "Saturated 4x12 Stacked Wall (Band 2 Galois)",
            "label": "Saturated 4x12 Stacked Wall (Band 2 Galois)",
            "spec": {
                  "stackTopology": 1,
                  "bodyRecoil": 2,
                  "biteMoon": 3,
                  "primeGear": 1,
                  "l12Cushion": 2,
                  "stereoField": 2
            }
      },
      {
            "id": "ov_singing_lead_epicycle",
            "title": "Singing Epicycle Lead (Deep Sympathetic Bloom)",
            "label": "Singing Epicycle Lead (Deep Sympathetic Bloom)",
            "spec": {
                  "stackTopology": 1,
                  "bodyRecoil": 3,
                  "biteMoon": 2,
                  "primeGear": 2,
                  "l12Cushion": 2,
                  "stereoField": 1
            }
      },
      {
            "id": "ov_sub_fifth_pocket",
            "title": "Sub-Fifth 2:3 Foundation Pocket (Centered)",
            "label": "Sub-Fifth 2:3 Foundation Pocket (Centered)",
            "spec": {
                  "stackTopology": 3,
                  "bodyRecoil": 1,
                  "biteMoon": 1,
                  "primeGear": 0,
                  "l12Cushion": 1,
                  "stereoField": 0
            }
      },
      {
            "id": "ov_bell_spinor_shimmer",
            "title": "Epicyclic Spinor Bell Shimmer (29:41 Gear)",
            "label": "Epicyclic Spinor Bell Shimmer (29:41 Gear)",
            "spec": {
                  "stackTopology": 2,
                  "bodyRecoil": 2,
                  "biteMoon": 2,
                  "primeGear": 1,
                  "l12Cushion": 0,
                  "stereoField": 3
            }
      },
      {
            "id": "ov_palm_chug_striker",
            "title": "Tight [S44] Striker Chug (17:29 + Band 3)",
            "label": "Tight [S44] Striker Chug (17:29 + Band 3)",
            "spec": {
                  "stackTopology": 0,
                  "bodyRecoil": 2,
                  "biteMoon": 3,
                  "primeGear": 0,
                  "l12Cushion": 3,
                  "stereoField": 2
            }
      }
];
      var OV1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 118784, "max": 122879}, "stackTopology": {"kind": "int", "min": 0, "max": 3}, "bodyRecoil": {"kind": "int", "min": 0, "max": 3}, "biteMoon": {"kind": "int", "min": 0, "max": 3}, "primeGear": {"kind": "int", "min": 0, "max": 3}, "l12Cushion": {"kind": "int", "min": 0, "max": 3}, "stereoField": {"kind": "int", "min": 0, "max": 3}};
      var OV1_UI_SPEC = {
      "socketKind": "pcm_source_int24",
      "patchPrefix": "OV1",
      "controls": [
            {
                  "key": "stackTopology",
                  "label": "Nested Stack Topology",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: 3-Shell Telescope + Body Recoil"
                        ],
                        [
                              1,
                              "1: Triangular FM Shear + Body Recoil"
                        ],
                        [
                              2,
                              "2: Epicyclic Spinor Bell + Prime Gear"
                        ],
                        [
                              3,
                              "3: Sub-Fifth 2:3 + Galois Wall"
                        ]
                  ]
            },
            {
                  "key": "bodyRecoil",
                  "label": "Symplectic Body Recoil",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Direct Uncoupled Wire (k=0)"
                        ],
                        [
                              1,
                              "1: Tight Alder Bridge Recoil"
                        ],
                        [
                              2,
                              "2: Sealed 4x12 / Wood Cavity"
                        ],
                        [
                              3,
                              "3: Deep Sympathetic Chamber"
                        ]
                  ]
            },
            {
                  "key": "biteMoon",
                  "label": "Inner Bite Moon Depth",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Pure Fundamental Carrier"
                        ],
                        [
                              1,
                              "1: Warm Alnico Overtone"
                        ],
                        [
                              2,
                              "2: Pick-Snap Epicycle Bite"
                        ],
                        [
                              3,
                              "3: Hot Harmonic Velocity Shear"
                        ]
                  ]
            },
            {
                  "key": "primeGear",
                  "label": "Penning Prime Escapement",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: 17:29 Tight Pell Gear"
                        ],
                        [
                              1,
                              "1: 29:41 Rosetta S50 Gear"
                        ],
                        [
                              2,
                              "2: 41:70 Mid Canopy Gear"
                        ],
                        [
                              3,
                              "3: 70:99 Long Sustain Gear"
                        ]
                  ]
            },
            {
                  "key": "l12Cushion",
                  "label": "L12 Cushion Saturation",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Band 0 Linear Glass Clean"
                        ],
                        [
                              1,
                              "1: Band 1 (6,-4) Warm Edge"
                        ],
                        [
                              2,
                              "2: Band 2 (-1,1) Tube Wall"
                        ],
                        [
                              3,
                              "3: Band 3 [S38] Cone Fold"
                        ]
                  ]
            },
            {
                  "key": "stereoField",
                  "label": "Galois / P0 Stereo Field",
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
                              "1: [S47] P0 Minkowski Double"
                        ],
                        [
                              2,
                              "2: Line 12 Galois Wide Wall"
                        ],
                        [
                              3,
                              "3: Centered-Sub Head-Shadow"
                        ]
                  ]
            }
      ],
      "title": "OV1 Clean-Room Stacked-Orbit Voice"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.orbital_stacked_voice",
        kind: "duplex",
        strictOrbital: true,
        orbitalSeeds: {"seedA": {"ovCode": 119385, "wCar": 967123, "xc": 6291456, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "ageTicks": 24, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0}, "seedB": {"ovCode": 120506, "wCar": 1450684, "xc": 5242880, "yc": 0, "xb": 1048576, "yb": 0, "xm": 2097152, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 7, "strikerVel": 0, "hitPhase": 1, "ageTicks": 48, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0}},
        requires: [],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Clean-room strictOrbital 3-shell nested rotor voice (OV1 118784..122879): [S50]/[S51] Quadrant-I prime-geared telescope, bidirectional symplectic body recoil, [S88] Cubic Bernstein harmonic cooling, <4 ms [S17] Weyl(-1,1) pick air, comb-null microcode, enclosed [S44] striker chamber, and Band-0 tapLinear handoff.",
          in: "12-bit OV1 spec/code/hex on encode/decode, or OV1_ORBIT_STATE frame on stepFwd/stepRev",
          out: "OV1 Chiral16 patch code, or 0-LSB reversible OV1_ORBIT_STATE (0 coast receipt bits; 1 packed onset receipt integer on striker collision ticks)",
          rosettaRef: ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S17", "S27", "S38", "S44", "S47", "S50", "S51", "S66", "S88"],
          patch: {"prefix": "OV1", "base": 118784, "span": 4096, "fields": [["stackTopology", 2], ["bodyRecoil", 2], ["biteMoon", 2], ["primeGear", 2], ["l12Cushion", 2], ["stereoField", 2]]},
          guards: ["Obey ORB-01..09 with 0 legacy debt: pin-only external facade (ops == {} plus XX1 preset/hex helpers), 0 1-pole IIRs, 0 LUTs/FIRs, and 4,096-step True Orbit Persistence + 0-LSB LIFO rewind.", "Decode all 6 orthogonal 2-bit OV1 axes + comb/cooling spans through 180-deg bit-packed integer microcode tables, holding earlyHfBps >= 2 * lateHfBps and outL + outR === 2 * outMid across tapLinear 0..1."]
        },
        uiSpec: OV1_UI_SPEC,
        datum: function () { return {"ovCode": 119364, "wCar": 967123, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 0, "ym": 0, "xe": 0, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.ov1_voice_chamber` (alias: `voiceChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_VOICECHAMBER_R = 54794158;
          var CHAMBER_VOICECHAMBER_MAX = 109588316;
          var CHAMBER_VOICECHAMBER_FUSE = 4294967295;
          function orbFwd_voiceChamber_0_s44(bus, inOff, outOff) {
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
          function orbRev_voiceChamber_0_s44(bus, outOff, inOff) {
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
          function latchTailFuseFwd_voiceChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 5; k++) bus[5 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_voiceChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 5; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_voiceChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 5) {
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBusFwd: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.orbital_stacked_voice.voiceChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_voiceChamber(ch, 1);
                throw new RangeError("dqf.orbital_stacked_voice.voiceChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_voiceChamber_0_s44(bus, 0, 5)) {
              latchTailFuseFwd_voiceChamber(ch, 1);
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s44 (OP_FWD).");
            }
            return [bus[5], bus[6], bus[7], bus[8], bus[9]];
          }
      
          function stepBusRev_voiceChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 5) {
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBusRev: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.orbital_stacked_voice.voiceChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_voiceChamber(ch, 0);
                throw new RangeError("dqf.orbital_stacked_voice.voiceChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[5 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_voiceChamber_0_s44(bus, 5, 0)) {
              latchHeadFuseRev_voiceChamber(ch, 0);
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s44 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4]];
          }
      
          function stepSignedFwd_voiceChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 5) {
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepSignedFwd: expected 5-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.orbital_stacked_voice.voiceChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_voiceChamber(ch, 1);
                throw new RangeError("dqf.orbital_stacked_voice.voiceChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_voiceChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 5; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_voiceChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 5) {
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepSignedRev: expected 5-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.orbital_stacked_voice.voiceChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_voiceChamber(ch, 0);
                throw new RangeError("dqf.orbital_stacked_voice.voiceChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_voiceChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 5; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_voiceChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.orbital_stacked_voice.voiceChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 5 || outBuf.length < nf * 5) {
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 5 !== 5 && nf > 1) {
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (5 !== 5).");
            }
            var totIn = nf * 5;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_voiceChamber(ch, 1);
                throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 5;
              for (var i = 0; i < 5; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_voiceChamber_0_s44(bus, 0, 5)) {
                latchTailFuseFwd_voiceChamber(ch, 1);
                throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s44 (frame " + f + ").");
              }
              var bOut = f * 5;
              for (var j = 0; j < 5; j++) outBuf[bOut + j] = cleanZero(bus[5 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_voiceChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.orbital_stacked_voice.voiceChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 5 || inBuf.length < nf * 5) {
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 5 !== 5 && nf > 1) {
              throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockRev: in-place aliasing requires matching in/out arity (5 !== 5).");
            }
            var totOut = nf * 5;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_voiceChamber(ch, 0);
                throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 5;
              for (var i = 0; i < 5; i++) bus[5 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_voiceChamber_0_s44(bus, 5, 0)) {
                latchHeadFuseRev_voiceChamber(ch, 0);
                throw new RangeError("dqf.orbital_stacked_voice.voiceChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s44 (frame " + f + ").");
              }
              var bIn = f * 5;
              for (var j = 0; j < 5; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_voiceChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.ov1_voice_chamber",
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
      
          function createChamber_voiceChamber() {
            var bus = new Uint32Array(10);
            for (var bi = 0; bi < 10; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_voiceChamber,
              stepBusRev: pubStepBusRev_voiceChamber,
              stepSignedFwd: pubStepSignedFwd_voiceChamber,
              stepSignedRev: pubStepSignedRev_voiceChamber,
              stepBlockFwd: pubStepBlockFwd_voiceChamber,
              stepBlockRev: pubStepBlockRev_voiceChamber,
              inspectBus: pubInspectBus_voiceChamber
            };
          }
          function pubStepBusFwd_voiceChamber(uIn) { return stepBusFwd_voiceChamber(chamber_voiceChamber, uIn); }
          function pubStepBusRev_voiceChamber(uOut) { return stepBusRev_voiceChamber(chamber_voiceChamber, uOut); }
          function pubStepSignedFwd_voiceChamber(sIn) { return stepSignedFwd_voiceChamber(chamber_voiceChamber, sIn); }
          function pubStepSignedRev_voiceChamber(sOut) { return stepSignedRev_voiceChamber(chamber_voiceChamber, sOut); }
          function pubStepBlockFwd_voiceChamber(inB, outB, nf) { return stepBlockFwd_voiceChamber(chamber_voiceChamber, inB, outB, nf); }
          function pubStepBlockRev_voiceChamber(outB, inB, nf) { return stepBlockRev_voiceChamber(chamber_voiceChamber, outB, inB, nf); }
          function pubInspectBus_voiceChamber() { return inspectBus_voiceChamber(chamber_voiceChamber); }
          var chamber_voiceChamber = createChamber_voiceChamber();
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var TOPO_MICRO4 = [13154, 79155, 21842, 12834];
          var COMB_MICRO4 = [806093376, 918272, 671089600, 132095];
          var COOL_TICKS4 = [2600, 4600, 7400, 11800];
          var SUS_HALF4 = [28000, 48000, 72000, 108000];
          var AIR_Q10_4 = [160, 384, 704, 1024];
          var RECOIL_K4 = [0, 96, 224, 384];
          var BITE_Q14_4 = [0, 384, 896, 1536];
          var GEAR_P4 = [17, 29, 41, 70];
          var GEAR_Q4 = [29, 41, 70, 99];
          var L12_KNEE4 = [8388607, 3600000, 1950000, 1250000];
          var L12_GAIN10_4 = [1024, 1344, 1856, 2368];
          var STEREO_Q10_4 = [0, 384, 704, 576];
          var ONE_Q24 = 16777216;
          var MAX_W_Q24 = 26000000;
          var FULL_24 = 8388607;
          var AGE_MASK24 = 16777215;
          var REB_BIAS27 = 134217728;
          var REB_SPAN28 = 268435456;
          var rawOV1Codec = DQF.createXx1Codec({
            prefix: "OV1",
            base: 118784,
            span: 4096,
            xorMask16: 51923,
            fields: [["stackTopology", 2], ["bodyRecoil", 2], ["biteMoon", 2], ["primeGear", 2], ["l12Cushion", 2], ["stereoField", 2]],
            defaults: {"stackTopology": 0, "bodyRecoil": 1, "biteMoon": 1, "primeGear": 1, "l12Cushion": 0, "stereoField": 1},
            presets: OV1_PRESETS
          });
          function encodeOV1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "OV1.encode");
              if (n < 118784 || n > 122879) {
                throw new RangeError("OV1.encode: code " + n + " outside [118784..122879] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawOV1Codec.encode(OV1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("OV1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.orbital_stacked_voice", input, "OV1_SPEC", OV1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawOV1Codec.encode(input);
          }
          function unpackAndHealOV1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("OV1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "OV1" || trimmed.length !== 11) {
              throw new RangeError("OV1.unpackAndHealPatchHex: invalid OV1 prefix or frame length (CLASS-35/39).");
            }
            return rawOV1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeOV1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealOV1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "OV1.decode");
            if (c < 118784 || c > 122879) {
              throw new RangeError("OV1.decode: code " + c + " outside [118784..122879] (CLASS-35).");
            }
            return rawOV1Codec.decode(c);
          }
          function packOV1HexStrict(specOrCode) {
            return rawOV1Codec.packPatchHex(encodeOV1Strict(specOrCode));
          }
          var OV1_ORBIT_SCHEMA = {"ovCode": {"kind": "int", "min": 118784, "max": 122879, "required": true}, "wCar": {"kind": "int", "min": 16, "max": 26000000, "required": true}, "xc": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "yc": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xb": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "yb": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xm": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "ym": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xe": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "ye": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "gearRem": {"kind": "int", "min": 0, "max": 127, "required": true}, "strikerVel": {"kind": "int", "min": -16777216, "max": 16777216, "required": true}, "hitPhase": {"kind": "int", "min": 0, "max": 3, "required": true}, "ageTicks": {"kind": "int", "min": 0, "max": 16777215}, "tapLinear": {"kind": "int", "min": 0, "max": 1}, "outL": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "outR": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "outMid": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}};
          function cushionL12OddC1(xIn, knee, gain10) {
            /* @dqf:L172 [= MESH] */
            var x = floorDivPow2V3((xIn * gain10), 1024);
            var ax = Math.abs(x);
            if ((ax <= knee)) {
              return cleanZero(x);
            }
            var over = (ax - knee);
            var compDen = ((x >= 0) ? 4 : 5);
            var folded = (knee + truncDivV3(over, compDen));
            var capped = Math.min(FULL_24, folded);
            return cleanZero(((x >= 0) ? capped : (-capped)));
          }
          function projectOv1Stereo(ovCode, xc, yc, xb, yb, xm, ym, xe, ye, ageTicks, tapLinear) {
            /* @dqf:L186 [= MESH] */
            if ((((yc === 0) && (yb === 0)) && (ym === 0))) {
              return [0, 0, 0];
            }
            var rel = decodeOV1Strict(ovCode);
            var gIdx = (rel.primeGear & 3);
            var bIdx = (rel.biteMoon & 3);
            var l12Idx = (rel.l12Cushion & 3);
            var stIdx = (rel.stereoField & 3);
            var combWord = COMB_MICRO4[(rel.bodyRecoil & 3)];
            var wH2 = (combWord & 1023);
            var wH3 = ((((combWord) >>> 0) >>> (10)) & 1023);
            var wH4 = ((((combWord) >>> 0) >>> (20)) & 1023);
            var biteQ14 = BITE_Q14_4[bIdx];
            var coolSpan = COOL_TICKS4[gIdx];
            var penArc = clampIntV3(floorDivPow2V3(Math.max(0, ye), 65536), 0, 128);
            var v10 = clampIntV3((truncDivV3((ageTicks * 1024), coolSpan) + penArc), 0, 1024);
            var u10 = (1024 - v10);
            var b0 = floorDivPow2V3(((u10 * u10) * u10), 1048576);
            var b1 = floorDivPow2V3((((3 * u10) * u10) * v10), 1048576);
            var b2 = floorDivPow2V3((((3 * u10) * v10) * v10), 1048576);
            var b3 = (((1024 - b0) - b1) - b2);
            var x11 = (((xc - (xc & 2047)) / 2048) || 0);
            var y11 = (((yc - (yc & 2047)) / 2048) || 0);
            var r2 = Math.max(64, ((x11 * x11) + (y11 * y11)));
            var kBit = ((((31 - Math.clz32(r2))) >>> 0) >>> (1));
            var g0 = Math.max(8, (((1) | 0) << (kBit)));
            var g1 = floorDivPow2V3((g0 + truncDivV3(r2, g0)), 2);
            var rHalf = (floorDivPow2V3((g1 + truncDivV3(r2, Math.max(1, g1))), 2) * 1024);
            var cos2 = truncDivV3((((x11 * x11) - (y11 * y11)) * 1024), r2);
            var sin2 = truncDivV3((((2 * x11) * y11) * 1024), r2);
            var cos4 = cleanZero(Math.trunc((((cos2 * cos2) - (sin2 * sin2))) / 1024));
            var sin4 = cleanZero(Math.trunc((((2 * sin2) * cos2)) / 1024));
            var xcHalf = (((xc - (xc & 1)) / 2) || 0);
            var ycHalf = (((yc - (yc & 1)) / 2) || 0);
            var combH2 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((rHalf * sin2)) / 1024)) * wH2)) / 1024));
            var combH3 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((ycHalf * cos2) + (xcHalf * sin2))) / 1024)) * wH3)) / 1024));
            var combH4 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((rHalf * sin4)) / 1024)) * wH4)) / 1024));
            var sigH5 = cleanZero(Math.trunc((((ycHalf * cos4) + (xcHalf * sin4))) / 1024));
            var pickAir = 0;
            if ((ageTicks < 160)) {
              var ampRef = ((((rHalf - (rHalf & 1)) / 2) || 0) + floorDivPow2V3(Math.abs(yb), 4));
              var wCur = ((((985 * ageTicks) + 408) % 2378) - 1189);
              var wNxt = ((((985 * (ageTicks + 1)) + 408) % 2378) - 1189);
              var sgn239 = (((((ageTicks * 140) + 70) % 239) < 140) ? 1 : (-1));
              var airEnv = (160 - ageTicks);
              pickAir = cleanZero(Math.trunc((((cleanZero(Math.trunc((((ampRef * (wCur - wNxt)) * sgn239)) / 1024)) * airEnv) * AIR_Q10_4[bIdx])) / 65536));
            }
            var spinY = cleanZero(Math.trunc((((x11 * (((ym - (ym & 2047)) / 2048) || 0)) + (y11 * (((xm - (xm & 2047)) / 2048) || 0)))) / 2048));
            var hotMid10 = ((b0 + b1) + (((b2 - (b2 & 3)) / 4) || 0));
            var hotHi10 = (b0 + (((b1 - (b1 & 1)) / 2) || 0));
            var a0 = (ycHalf + cleanZero(Math.trunc(((combH2 * (480 - (((b3 - (b3 & 3)) / 4) || 0)))) / 1024)));
            var a1 = ((((yb - (yb & 1)) / 2) || 0) + cleanZero(Math.trunc(((combH2 * ((b0 + b1) + b2))) / 2048)));
            var a2 = cleanZero(Math.trunc(((((combH3 * 3) + floorDivPow2V3((spinY * biteQ14), 8)) * hotMid10)) / 1024));
            var biteHi = (((combH4 * 4) + cleanZero(Math.trunc(((sigH5 * biteQ14)) / 512))) + floorDivPow2V3((ym * biteQ14), 512));
            var a3 = (cleanZero(Math.trunc(((biteHi * hotHi10)) / 1024)) + pickAir);
            var susHalf = SUS_HALF4[gIdx];
            var susGain10 = truncDivV3((1024 * susHalf), (susHalf + ageTicks));
            var dryTap = cleanZero(Math.trunc((((((a0 * 5858) + (a1 * 2426)) + (a2 * 1005)) + (a3 * 711))) / 10000));
            var rawMid = cleanZero(Math.trunc(((dryTap * susGain10)) / 1024));
            var mid = ((tapLinear === 1) ? cleanZero(clampIntV3(rawMid, (-FULL_24), FULL_24)) : cushionL12OddC1(rawMid, L12_KNEE4[l12Idx], L12_GAIN10_4[l12Idx]));
            var sideSrc = cleanZero(Math.trunc((((((a1 + (((xb - (xb & 3)) / 4) || 0)) - a2) + a3) * susGain10)) / 1024));
            var rawSide = cleanZero(Math.trunc(((sideSrc * STEREO_Q10_4[stIdx])) / 2048));
            var bSqrt2 = floorDivPow2V3((rawSide * 92682), 65536);
            var headroom = Math.max(0, (FULL_24 - Math.abs(mid)));
            var sideClamped = clampIntV3(bSqrt2, (-headroom), headroom);
            return [cleanZero((mid + sideClamped)), cleanZero((mid - sideClamped)), mid];
          }
          function decodeMicroVelocities(ovCode, wCar) {
            /* @dqf:L270 [= MESH] */
            var sp = decodeOV1Strict(ovCode);
            var micro = TOPO_MICRO4[(sp.stackTopology & 3)];
            var mNum = (micro & 15);
            var mDen = Math.max(1, ((((micro) >>> 0) >>> (4)) & 15));
            var bNum = ((((micro) >>> 0) >>> (8)) & 15);
            var bDen = Math.max(1, ((((micro) >>> 0) >>> (12)) & 15));
            var fmOn = ((((micro) >>> 0) >>> (16)) & 1);
            var wMoon = clampIntV3(truncDivV3((wCar * mNum), mDen), 16, MAX_W_Q24);
            var wBody = clampIntV3((truncDivV3((wCar * bNum), bDen) + 8192), 16, MAX_W_Q24);
            var rawFm = ((fmOn * BITE_Q14_4[(sp.biteMoon & 3)]) * 24);
            var fmDepth = Math.min(rawFm, cleanZero(Math.trunc((wCar) / 6)));
            var rawK = RECOIL_K4[(sp.bodyRecoil & 3)];
            var kRec = Math.min(rawK, cleanZero(Math.trunc(((wCar * rawK)) / 967123)));
            var gIdx = (sp.primeGear & 3);
            return [wMoon, wBody, fmDepth, kRec, GEAR_P4[gIdx], GEAR_Q4[gIdx]];
          }
          function stepOv1Fwd(st) {
            assertOrbitalPort("dqf.orbital_stacked_voice", st, "OV1_ORBIT_STATE", OV1_ORBIT_SCHEMA);
            /* @dqf:L291 [+ TORQUE] */
            var cfg = decodeMicroVelocities(st.ovCode, st.wCar);
            var wMoon = cfg[0];
            var wBody = cfg[1];
            var fmDepth = cfg[2];
            var kRec = cfg[3];
            var pTeeth = cfg[4];
            var qTeeth = cfg[5];
            var inAge = ((st.ageTicks === undefined) ? 0 : st.ageTicks);
            var inTapLin = ((st.tapLinear === undefined) ? 0 : st.tapLinear);
            var ycWork = st.yc;
            var ybWork = st.yb;
            var ymWork = st.ym;
            var nextHitPhase = st.hitPhase;
            var hadStrike = (st.strikerVel !== 0);
            var reboundReceipt = 0;
            if (hadStrike) {
              var t3 = (st.hitPhase & 3);
              var hOut = stepSignedFwd_voiceChamber(chamber_voiceChamber, [ycWork, ybWork, ymWork, st.strikerVel, t3]);
              ycWork = hOut[0];
              ybWork = hOut[1];
              ymWork = hOut[2];
              reboundReceipt = hOut[3];
              nextHitPhase = ((t3 + 1) & 3);
            }
            var xm1 = cleanZero((st.xm - floorDivPow2V3((wMoon * ymWork), ONE_Q24)));
            var ym1 = cleanZero((ymWork + floorDivPow2V3((wMoon * xm1), ONE_Q24)));
            var wCarEff = clampIntV3((st.wCar + floorDivPow2V3((fmDepth * ym1), ONE_Q24)), 16, MAX_W_Q24);
            var xc1 = cleanZero((st.xc - floorDivPow2V3((wCarEff * ycWork), ONE_Q24)));
            var yc1 = cleanZero((ycWork + floorDivPow2V3((wCarEff * xc1), ONE_Q24)));
            var nextRem = (st.gearRem % qTeeth);
            var xe1 = st.xe;
            var ye1 = st.ye;
            if (((ycWork < 0) && (yc1 >= 0))) {
              var sumR = (nextRem + pTeeth);
              if ((sumR >= qTeeth)) {
                nextRem = (sumR - qTeeth);
                var wEnv = 32768;
                xe1 = cleanZero((st.xe - floorDivPow2V3((wEnv * st.ye), ONE_Q24)));
                ye1 = cleanZero((st.ye + floorDivPow2V3((wEnv * xe1), ONE_Q24)));
              } else {
                nextRem = sumR;
              }
            }
            var xb1 = cleanZero((st.xb - floorDivPow2V3((wBody * ybWork), ONE_Q24)));
            var yb1 = cleanZero((ybWork + floorDivPow2V3((wBody * xb1), ONE_Q24)));
            var yc2 = cleanZero((yc1 - floorDivPow2V3((kRec * xb1), 16384)));
            var yb2 = cleanZero((yb1 - floorDivPow2V3((kRec * xc1), 16384)));
            var hasEnergy = ((((((((xc1 !== 0) || (yc2 !== 0)) || (xb1 !== 0)) || (yb2 !== 0)) || (xm1 !== 0)) || (ym1 !== 0)) || (xe1 !== 0)) || (ye1 !== 0));
            var nextAge = (hadStrike ? 0 : (hasEnergy ? ((inAge + 1) & AGE_MASK24) : inAge));
            var proj = projectOv1Stereo(st.ovCode, xc1, yc2, xb1, yb2, xm1, ym1, xe1, ye1, nextAge, inTapLin);
            var nextState = { "ovCode": st.ovCode, "wCar": st.wCar, "xc": xc1, "yc": yc2, "xb": xb1, "yb": yb2, "xm": xm1, "ym": ym1, "xe": xe1, "ye": ye1, "gearRem": cleanZero(nextRem), "strikerVel": 0, "hitPhase": nextHitPhase, "ageTicks": cleanZero(nextAge), "tapLinear": cleanZero(inTapLin), "outL": proj[0], "outR": proj[1], "outMid": proj[2] };
            if (hadStrike) {
              var packedReceipt = ((inAge * REB_SPAN28) + (reboundReceipt + REB_BIAS27));
              return { "state": nextState, "receipt": packedReceipt };
            }
            return nextState;
          }
          function stepOv1Rev(argIn) {
            /* @dqf:L383 [+ TORQUE] */
            var hasBundle = Boolean((((argIn && ((typeof (argIn)) === "object")) && (argIn.state !== undefined)) && ((typeof (argIn.receipt)) === "number")));
            var stNext = (hasBundle ? argIn.state : argIn);
            assertOrbitalPort("dqf.orbital_stacked_voice", stNext, "OV1_ORBIT_STATE", OV1_ORBIT_SCHEMA);
            var cfg = decodeMicroVelocities(stNext.ovCode, stNext.wCar);
            var wMoon = cfg[0];
            var wBody = cfg[1];
            var fmDepth = cfg[2];
            var kRec = cfg[3];
            var pTeeth = cfg[4];
            var qTeeth = cfg[5];
            var inNextAge = ((stNext.ageTicks === undefined) ? 0 : stNext.ageTicks);
            var inTapLin = ((stNext.tapLinear === undefined) ? 0 : stNext.tapLinear);
            var hasEnergyNext = ((((((((stNext.xc !== 0) || (stNext.yc !== 0)) || (stNext.xb !== 0)) || (stNext.yb !== 0)) || (stNext.xm !== 0)) || (stNext.ym !== 0)) || (stNext.xe !== 0)) || (stNext.ye !== 0));
            var prevAge = (hasEnergyNext ? ((inNextAge + AGE_MASK24) & AGE_MASK24) : inNextAge);
            var yc1 = cleanZero((stNext.yc + floorDivPow2V3((kRec * stNext.xb), 16384)));
            var yb1 = cleanZero((stNext.yb + floorDivPow2V3((kRec * stNext.xc), 16384)));
            var ybWork = cleanZero((yb1 - floorDivPow2V3((wBody * stNext.xb), ONE_Q24)));
            var xb0 = cleanZero((stNext.xb + floorDivPow2V3((wBody * ybWork), ONE_Q24)));
            var wCarEff = clampIntV3((stNext.wCar + floorDivPow2V3((fmDepth * stNext.ym), ONE_Q24)), 16, MAX_W_Q24);
            var ycWork = cleanZero((yc1 - floorDivPow2V3((wCarEff * stNext.xc), ONE_Q24)));
            var xc0 = cleanZero((stNext.xc + floorDivPow2V3((wCarEff * ycWork), ONE_Q24)));
            var prevRem = (stNext.gearRem % qTeeth);
            var xe0 = stNext.xe;
            var ye0 = stNext.ye;
            if (((ycWork < 0) && (yc1 >= 0))) {
              if ((prevRem < pTeeth)) {
                prevRem = ((prevRem + qTeeth) - pTeeth);
                var wEnv = 32768;
                ye0 = cleanZero((stNext.ye - floorDivPow2V3((wEnv * stNext.xe), ONE_Q24)));
                xe0 = cleanZero((stNext.xe + floorDivPow2V3((wEnv * ye0), ONE_Q24)));
              } else {
                prevRem = (prevRem - pTeeth);
              }
            }
            var ymWork = cleanZero((stNext.ym - floorDivPow2V3((wMoon * stNext.xm), ONE_Q24)));
            var xm0 = cleanZero((stNext.xm + floorDivPow2V3((wMoon * ymWork), ONE_Q24)));
            var prevStrike = 0;
            var prevHitPhase = stNext.hitPhase;
            if (hasBundle) {
              prevHitPhase = ((stNext.hitPhase + 3) & 3);
              var rawRec = cleanZero(Math.trunc(argIn.receipt));
              var rebU28 = euclidModV3(rawRec, REB_SPAN28);
              var reb = (rebU28 - REB_BIAS27);
              prevAge = clampIntV3(truncDivV3((rawRec - rebU28), REB_SPAN28), 0, AGE_MASK24);
              var hPrev = stepSignedRev_voiceChamber(chamber_voiceChamber, [ycWork, ybWork, ymWork, reb, prevHitPhase]);
              ycWork = hPrev[0];
              ybWork = hPrev[1];
              ymWork = hPrev[2];
              prevStrike = hPrev[3];
            }
            var projPrev = projectOv1Stereo(stNext.ovCode, xc0, ycWork, xb0, ybWork, xm0, ymWork, xe0, ye0, prevAge, inTapLin);
            return { "ovCode": stNext.ovCode, "wCar": stNext.wCar, "xc": xc0, "yc": ycWork, "xb": xb0, "yb": ybWork, "xm": xm0, "ym": ymWork, "xe": xe0, "ye": ye0, "gearRem": cleanZero(prevRem), "strikerVel": prevStrike, "hitPhase": prevHitPhase, "ageTicks": cleanZero(prevAge), "tapLinear": cleanZero(inTapLin), "outL": projPrev[0], "outR": projPrev[1], "outMid": projPrev[2] };
          }
          function verifyCompiledBrick() {
            var dChamber_voiceChamber = chamber_voiceChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_voiceChamber = chamber_voiceChamber.stepBusRev(dChamber_voiceChamber);
            if (!DQF.deepEq(bChamber_voiceChamber, [54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_voiceChamber = false;
            try { chamber_voiceChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_voiceChamber = ef instanceof RangeError; }
            if (!threwFuse_voiceChamber || chamber_voiceChamber.inspectBus().tripped !== 1) return false;
            if (!rawOV1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeOV1Strict(122880); },
              function () { decodeOV1Strict((118784 * 2 + 1) / 2); },
              function () { decodeOV1Strict(-1 * 0); },
              function () { unpackAndHealOV1Strict("ZZ900000000"); },
              function () { encodeOV1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var base = { "ovCode": 119385, "wCar": 967123, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 2097152, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0 };
            var cur = base;
            var hitReceipts = [];
            var hitPeaks = [];
            for (var h = 0; h < 4; h++) {
              var struckIn = { "ovCode": cur.ovCode, "wCar": cur.wCar, "xc": cur.xc, "yc": cur.yc, "xb": cur.xb, "yb": cur.yb, "xm": cur.xm, "ym": cur.ym, "xe": cur.xe, "ye": cur.ye, "gearRem": cur.gearRem, "strikerVel": 4000000, "hitPhase": cur.hitPhase, "ageTicks": cur.ageTicks, "tapLinear": cur.tapLinear, "outL": cur.outL, "outR": cur.outR, "outMid": cur.outMid };
              var hitOut = stepOv1Fwd(struckIn);
              hitReceipts.push(hitOut.receipt);
              cur = hitOut.state;
              if (!((cur.ageTicks === 0))) return false;
              hitPeaks.push(cur.yc);
              for (var t = 0; t < 64; t++) {
                cur = stepOv1Fwd(cur);
                if (!(((cur.outL + cur.outR) === (2 * cur.outMid)))) return false;
              }
              if (!((cur.ageTicks === 64))) return false;
            }
            if (!(((hitPeaks[0] !== hitPeaks[1]) || (hitPeaks[1] !== hitPeaks[2])))) return false;
            if (!(((Math.abs(cur.xb) > 1000) || (Math.abs(cur.yb) > 1000)))) return false;
            for (var rh = 3; rh >= 0; rh--) {
              for (var rt = 0; rt < 64; rt++) {
                cur = stepOv1Rev(cur);
              }
              var unwoundHit = stepOv1Rev({ "state": cur, "receipt": hitReceipts[rh] });
              if (!((unwoundHit.strikerVel === 4000000))) return false;
              cur = { "ovCode": unwoundHit.ovCode, "wCar": unwoundHit.wCar, "xc": unwoundHit.xc, "yc": unwoundHit.yc, "xb": unwoundHit.xb, "yb": unwoundHit.yb, "xm": unwoundHit.xm, "ym": unwoundHit.ym, "xe": unwoundHit.xe, "ye": unwoundHit.ye, "gearRem": unwoundHit.gearRem, "strikerVel": 0, "hitPhase": unwoundHit.hitPhase, "ageTicks": unwoundHit.ageTicks, "tapLinear": unwoundHit.tapLinear, "outL": unwoundHit.outL, "outR": unwoundHit.outR, "outMid": unwoundHit.outMid };
            }
            if (!(DQF.deepEq(cur, base))) return false;
            var lowInit = { "ovCode": 120505, "wCar": 152199, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 4200000, "hitPhase": 0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0 };
            var lowHit = stepOv1Fwd(lowInit);
            var lowCur = lowHit.state;
            for (var lt = 0; lt < 4096; lt++) {
              lowCur = stepOv1Fwd(lowCur);
            }
            for (var lr = 0; lr < 4096; lr++) {
              lowCur = stepOv1Rev(lowCur);
            }
            var lowUnwound = stepOv1Rev({ "state": lowCur, "receipt": lowHit.receipt });
            if (!(DQF.deepEq(lowUnwound, lowInit))) return false;
            var coolCode = encodeOV1Strict({ "stackTopology": 1, "bodyRecoil": 2, "biteMoon": 3, "primeGear": 0, "l12Cushion": 2, "stereoField": 2 });
            var coolSt = stepOv1Fwd({ "ovCode": coolCode, "wCar": 967123, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 5200000, "hitPhase": 0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0 }).state;
            var linSt = stepOv1Fwd({ "ovCode": coolCode, "wCar": 967123, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 5200000, "hitPhase": 0, "ageTicks": 0, "tapLinear": 1, "outL": 0, "outR": 0, "outMid": 0 }).state;
            var linDiffCnt = 0;
            var eEarlyDiff = 1;
            var eEarlySig = 1;
            var eLateDiff = 1;
            var eLateSig = 1;
            var prevSmp = coolSt.outMid;
            for (var ct = 0; ct < 4608; ct++) {
              if ((ct < 128)) {
                if (!(((linSt.outL + linSt.outR) === (2 * linSt.outMid)))) return false;
                if ((linSt.outMid !== coolSt.outMid)) {
                  linDiffCnt = (linDiffCnt + 1);
                }
                linSt = stepOv1Fwd(linSt);
              }
              var sNow = coolSt.outMid;
              var d8 = cleanZero(Math.trunc(((sNow - prevSmp)) / 256));
              var s8 = cleanZero(Math.trunc((sNow) / 256));
              if ((ct < 384)) {
                eEarlyDiff = (eEarlyDiff + (d8 * d8));
                eEarlySig = (eEarlySig + (s8 * s8));
              } else if ((ct >= 3840)) {
                eLateDiff = (eLateDiff + (d8 * d8));
                eLateSig = (eLateSig + (s8 * s8));
              }
              prevSmp = sNow;
              coolSt = stepOv1Fwd(coolSt);
            }
            var earlyHfBps = truncDivV3((eEarlyDiff * 10000), eEarlySig);
            var lateHfBps = Math.max(1, truncDivV3((eLateDiff * 10000), eLateSig));
            if (!((earlyHfBps >= (2 * lateHfBps)))) return false;
            if (!((linDiffCnt >= 8))) return false;
            var codeBr1 = encodeOV1Strict({ "stackTopology": 0, "bodyRecoil": 1, "biteMoon": 0, "primeGear": 2, "l12Cushion": 0, "stereoField": 0 });
            var codeBr2 = encodeOV1Strict({ "stackTopology": 0, "bodyRecoil": 2, "biteMoon": 0, "primeGear": 2, "l12Cushion": 0, "stereoField": 0 });
            var stBr1 = { "ovCode": codeBr1, "wCar": 967123, "xc": 4194304, "yc": 0, "xb": 0, "yb": 0, "xm": 0, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "ageTicks": 200, "tapLinear": 1, "outL": 0, "outR": 0, "outMid": 0 };
            var stBr2 = { "ovCode": codeBr2, "wCar": 967123, "xc": 4194304, "yc": 0, "xb": 0, "yb": 0, "xm": 0, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "ageTicks": 200, "tapLinear": 1, "outL": 0, "outR": 0, "outMid": 0 };
            var dotH3Br1 = 0;
            var dotH3Br2 = 0;
            for (var nk = 0; nk < 512; nk++) {
              stBr1 = stepOv1Fwd(stBr1);
              stBr2 = stepOv1Fwd(stBr2);
              var x12r = floorDivPow2V3(stBr1.xc, 2048);
              var y12r = floorDivPow2V3(stBr1.yc, 2048);
              var r2r = Math.max(64, ((x12r * x12r) + (y12r * y12r)));
              var cos2r = truncDivV3((((x12r * x12r) - (y12r * y12r)) * 1024), r2r);
              var sin2r = truncDivV3((((2 * x12r) * y12r) * 1024), r2r);
              var refH3 = cleanZero(Math.trunc((((y12r * cos2r) + (x12r * sin2r))) / 1024));
              dotH3Br1 = (dotH3Br1 + (cleanZero(Math.trunc((stBr1.outMid) / 256)) * refH3));
              dotH3Br2 = (dotH3Br2 + (cleanZero(Math.trunc((stBr2.outMid) / 256)) * refH3));
            }
            if (!((Math.abs(dotH3Br1) >= (4 * Math.max(1, Math.abs(dotH3Br2)))))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_voiceChamber,
            stepBusRev: pubStepBusRev_voiceChamber,
            stepBlockFwd: pubStepBlockFwd_voiceChamber,
            stepBlockRev: pubStepBlockRev_voiceChamber,
            inspectBus: pubInspectBus_voiceChamber,
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            OV1_BASE: 118784,
            OV1_SPAN: 4096,
            DATUM_CODE: encodeOV1Strict(OV1_PRESETS[0].spec),
            PRESETS: OV1_PRESETS,
            packPatchHex: packOV1HexStrict,
            unpackAndHealPatchHex: unpackAndHealOV1Strict,
            getPresetById: rawOV1Codec.getPresetById,
            stepOv1Fwd: stepOv1Fwd,
            stepOv1Rev: stepOv1Rev
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeOV1Strict,
            decode: decodeOV1Strict,
            stepFwd: stepOv1Fwd,
            stepRev: stepOv1Rev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_orbital_stacked_voice);
    })();

    return DQF;
  }

  install_orbital_stacked_voice._dqfInstallId = "install_orbital_stacked_voice";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_orbital_stacked_voice);
  }
  if (root && root.DQF) {
    root.DQF.install_orbital_stacked_voice = install_orbital_stacked_voice;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_orbital_stacked_voice: install_orbital_stacked_voice };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
