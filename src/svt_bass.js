/* @dqf-generated-from src/dqf/orbital/svt_bass.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/orbital/svt_bass.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/orbital/svt_bass.cart.dqf
 * Bricks (1): dqf.svt_bass
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_svt_bass(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0055896:BC3E:022:32308";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var euclidModV3 = _v3.euclidModV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;
    var assertOrbitalPort = DQF.assertOrbitalPort;

    (function registerCartridgeScope_0() {
      var SV1_PRESETS = [
      {
            "id": "sv_ampeg_8x10_finger",
            "title": "SVT 300W + Sealed 8x10 Finger Pocket (Mono Sub)",
            "label": "SVT 300W + Sealed 8x10 Finger Pocket (Mono Sub)",
            "spec": {
                  "ampTopology": 0,
                  "cabRecoil": 2,
                  "pickClank": 1,
                  "sustainGear": 1,
                  "tubeCushion": 2,
                  "stereoField": 0
            }
      },
      {
            "id": "sv_picked_grunge_clank",
            "title": "Picked Roundwound Clank + Sealed 8x10 Grind",
            "label": "Picked Roundwound Clank + Sealed 8x10 Grind",
            "spec": {
                  "ampTopology": 1,
                  "cabRecoil": 2,
                  "pickClank": 2,
                  "sustainGear": 1,
                  "tubeCushion": 2,
                  "stereoField": 1
            }
      },
      {
            "id": "sv_sub_octave_fridge",
            "title": "1:2 Sub-Mass Foundation + Deep Cavity",
            "label": "1:2 Sub-Mass Foundation + Deep Cavity",
            "spec": {
                  "ampTopology": 2,
                  "cabRecoil": 3,
                  "pickClank": 1,
                  "sustainGear": 2,
                  "tubeCushion": 1,
                  "stereoField": 0
            }
      },
      {
            "id": "sv_fuzz_wall_300w",
            "title": "Fuzz Bass Wall ([S38] Grit Fold + Fret Bite)",
            "label": "Fuzz Bass Wall ([S38] Grit Fold + Fret Bite)",
            "spec": {
                  "ampTopology": 3,
                  "cabRecoil": 2,
                  "pickClank": 3,
                  "sustainGear": 2,
                  "tubeCushion": 3,
                  "stereoField": 2
            }
      },
      {
            "id": "sv_b15_studio_warm",
            "title": "Studio B15 Flip-Top Warm Finger Sub (Band 1)",
            "label": "Studio B15 Flip-Top Warm Finger Sub (Band 1)",
            "spec": {
                  "ampTopology": 0,
                  "cabRecoil": 1,
                  "pickClank": 0,
                  "sustainGear": 1,
                  "tubeCushion": 1,
                  "stereoField": 0
            }
      },
      {
            "id": "sv_muted_pocket_chug",
            "title": "Palm-Muted Pick Chug (17:29 Tight Gate)",
            "label": "Palm-Muted Pick Chug (17:29 Tight Gate)",
            "spec": {
                  "ampTopology": 1,
                  "cabRecoil": 1,
                  "pickClank": 2,
                  "sustainGear": 0,
                  "tubeCushion": 2,
                  "stereoField": 0
            }
      }
];
      var SV1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 344064, "max": 348159}, "ampTopology": {"kind": "int", "min": 0, "max": 3}, "cabRecoil": {"kind": "int", "min": 0, "max": 3}, "pickClank": {"kind": "int", "min": 0, "max": 3}, "sustainGear": {"kind": "int", "min": 0, "max": 3}, "tubeCushion": {"kind": "int", "min": 0, "max": 3}, "stereoField": {"kind": "int", "min": 0, "max": 3}};
      var SV1_UI_SPEC = {
      "socketKind": "pcm_source_int24",
      "patchPrefix": "SV1",
      "controls": [
            {
                  "key": "ampTopology",
                  "label": "SVT Sub-Mass Topology",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: SVT Dual-Rail 8x10"
                        ],
                        [
                              1,
                              "1: Picked Clank Shear"
                        ],
                        [
                              2,
                              "2: Sub-Harmonic 1:2 Mass"
                        ],
                        [
                              3,
                              "3: Fuzz Bass Wall"
                        ]
                  ]
            },
            {
                  "key": "cabRecoil",
                  "label": "8x10 Cavity Recoil",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Direct DI Wire (k=0)"
                        ],
                        [
                              1,
                              "1: Sealed 4x10 Tight"
                        ],
                        [
                              2,
                              "2: Sealed 8x10 Fridge"
                        ],
                        [
                              3,
                              "3: Deep Sub-Port Cavity"
                        ]
                  ]
            },
            {
                  "key": "pickClank",
                  "label": "Roundwound Clank Bite",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Warm Finger Sub"
                        ],
                        [
                              1,
                              "1: Roundwound Presence"
                        ],
                        [
                              2,
                              "2: Hard Pick Grind"
                        ],
                        [
                              3,
                              "3: Aggressive Fret Bite"
                        ]
                  ]
            },
            {
                  "key": "sustainGear",
                  "label": "Penning Sustain Gear",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: 17:29 Tight Mute"
                        ],
                        [
                              1,
                              "1: 29:41 Pocket Sustain"
                        ],
                        [
                              2,
                              "2: 41:70 Open Ring"
                        ],
                        [
                              3,
                              "3: 70:99 Drone Hold"
                        ]
                  ]
            },
            {
                  "key": "tubeCushion",
                  "label": "300W Tube Cushion",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Band 0 Clean DI"
                        ],
                        [
                              1,
                              "1: Band 1 Warm B15"
                        ],
                        [
                              2,
                              "2: Band 2 SVT 300W Tube"
                        ],
                        [
                              3,
                              "3: Band 3 [S38] Grit Fold"
                        ]
                  ]
            },
            {
                  "key": "stereoField",
                  "label": "Mono-Sub / Upper Presence",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Mono Center (a, 0)"
                        ],
                        [
                              1,
                              "1: Tight Upper-Clank Double"
                        ],
                        [
                              2,
                              "2: Galois Upper Presence"
                        ],
                        [
                              3,
                              "3: Sub-Locked Wide Clank"
                        ]
                  ]
            }
      ],
      "title": "SV1 Clean-Room Stacked-Orbit SVT 8x10 Bass"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.svt_bass",
        kind: "duplex",
        strictOrbital: true,
        orbitalSeeds: {"seedA": {"svCode": 344709, "wCar": 147120, "xc": 6291456, "yc": 0, "xb": 0, "yb": 0, "xm": 2621440, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "ageTicks": 24, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0}, "seedB": {"svCode": 345830, "wCar": 220680, "xc": 5242880, "yc": 0, "xb": 1048576, "yb": 0, "xm": 2097152, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 7, "strikerVel": 0, "hitPhase": 1, "ageTicks": 48, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0}},
        requires: [],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Clean-room strictOrbital 3-shell sub-mass bass voice (SV1 344064..348159): [S50]/[S51] Quadrant-I prime-geared telescope, sealed 8x10 symplectic cavity recoil, [S88] Cubic Bernstein clank cooling, <4 ms [S17] Weyl(-1,1) pick/finger air, comb-null microcode, enclosed [S44] striker chamber, and Band-0 tapLinear handoff.",
          in: "12-bit SV1 spec/code/hex on encode/decode, or SV1_ORBIT_STATE frame on stepFwd/stepRev",
          out: "SV1 Chiral16 patch code, or 0-LSB reversible SV1_ORBIT_STATE (0 coast receipt bits; 1 packed onset receipt integer on striker collision ticks)",
          rosettaRef: ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S17", "S27", "S38", "S44", "S47", "S50", "S51", "S66", "S88"],
          patch: {"prefix": "SV1", "base": 344064, "span": 4096, "fields": [["ampTopology", 2], ["cabRecoil", 2], ["pickClank", 2], ["sustainGear", 2], ["tubeCushion", 2], ["stereoField", 2]]},
          guards: ["Obey ORB-01..09 with 0 legacy debt: pin-only external facade (ops == {} plus XX1 preset/hex helpers), 0 1-pole IIRs, 0 LUTs/FIRs, and 4,096-step True Orbit Persistence + 0-LSB LIFO rewind.", "Decode all 6 orthogonal 2-bit SV1 axes + comb/cooling spans through 180-deg bit-packed integer microcode tables, holding mono-locked Anchor 0 sub, earlyHfBps >= 2 * lateHfBps, and outL + outR === 2 * outMid across tapLinear 0..1."]
        },
        uiSpec: SV1_UI_SPEC,
        datum: function () { return {"svCode": 346144, "wCar": 147120, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 0, "ym": 0, "xe": 0, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.sv1_bass_chamber` (alias: `bassChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_BASSCHAMBER_R = 54794158;
          var CHAMBER_BASSCHAMBER_MAX = 109588316;
          var CHAMBER_BASSCHAMBER_FUSE = 4294967295;
          function orbFwd_bassChamber_0_s44(bus, inOff, outOff) {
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
          function orbRev_bassChamber_0_s44(bus, outOff, inOff) {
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
          function latchTailFuseFwd_bassChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 5; k++) bus[5 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_bassChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 5; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_bassChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 5) {
              throw new RangeError("dqf.svt_bass.bassChamber.stepBusFwd: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.svt_bass.bassChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_bassChamber(ch, 1);
                throw new RangeError("dqf.svt_bass.bassChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_bassChamber_0_s44(bus, 0, 5)) {
              latchTailFuseFwd_bassChamber(ch, 1);
              throw new RangeError("dqf.svt_bass.bassChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s44 (OP_FWD).");
            }
            return [bus[5], bus[6], bus[7], bus[8], bus[9]];
          }
      
          function stepBusRev_bassChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 5) {
              throw new RangeError("dqf.svt_bass.bassChamber.stepBusRev: expected 5-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 5; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.svt_bass.bassChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_bassChamber(ch, 0);
                throw new RangeError("dqf.svt_bass.bassChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[5 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_bassChamber_0_s44(bus, 5, 0)) {
              latchHeadFuseRev_bassChamber(ch, 0);
              throw new RangeError("dqf.svt_bass.bassChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s44 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4]];
          }
      
          function stepSignedFwd_bassChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 5) {
              throw new RangeError("dqf.svt_bass.bassChamber.stepSignedFwd: expected 5-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.svt_bass.bassChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_bassChamber(ch, 1);
                throw new RangeError("dqf.svt_bass.bassChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_bassChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 5; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_bassChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 5) {
              throw new RangeError("dqf.svt_bass.bassChamber.stepSignedRev: expected 5-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 5; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.svt_bass.bassChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_bassChamber(ch, 0);
                throw new RangeError("dqf.svt_bass.bassChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_bassChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 5; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_bassChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.svt_bass.bassChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.svt_bass.bassChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 5 || outBuf.length < nf * 5) {
              throw new RangeError("dqf.svt_bass.bassChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 5 !== 5 && nf > 1) {
              throw new RangeError("dqf.svt_bass.bassChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (5 !== 5).");
            }
            var totIn = nf * 5;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_bassChamber(ch, 1);
                throw new RangeError("dqf.svt_bass.bassChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 5;
              for (var i = 0; i < 5; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_bassChamber_0_s44(bus, 0, 5)) {
                latchTailFuseFwd_bassChamber(ch, 1);
                throw new RangeError("dqf.svt_bass.bassChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s44 (frame " + f + ").");
              }
              var bOut = f * 5;
              for (var j = 0; j < 5; j++) outBuf[bOut + j] = cleanZero(bus[5 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_bassChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.svt_bass.bassChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.svt_bass.bassChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 5 || inBuf.length < nf * 5) {
              throw new RangeError("dqf.svt_bass.bassChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 5 !== 5 && nf > 1) {
              throw new RangeError("dqf.svt_bass.bassChamber.stepBlockRev: in-place aliasing requires matching in/out arity (5 !== 5).");
            }
            var totOut = nf * 5;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_bassChamber(ch, 0);
                throw new RangeError("dqf.svt_bass.bassChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 5;
              for (var i = 0; i < 5; i++) bus[5 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_bassChamber_0_s44(bus, 5, 0)) {
                latchHeadFuseRev_bassChamber(ch, 0);
                throw new RangeError("dqf.svt_bass.bassChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s44 (frame " + f + ").");
              }
              var bIn = f * 5;
              for (var j = 0; j < 5; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_bassChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.sv1_bass_chamber",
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
      
          function createChamber_bassChamber() {
            var bus = new Uint32Array(10);
            for (var bi = 0; bi < 10; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_bassChamber,
              stepBusRev: pubStepBusRev_bassChamber,
              stepSignedFwd: pubStepSignedFwd_bassChamber,
              stepSignedRev: pubStepSignedRev_bassChamber,
              stepBlockFwd: pubStepBlockFwd_bassChamber,
              stepBlockRev: pubStepBlockRev_bassChamber,
              inspectBus: pubInspectBus_bassChamber
            };
          }
          function pubStepBusFwd_bassChamber(uIn) { return stepBusFwd_bassChamber(chamber_bassChamber, uIn); }
          function pubStepBusRev_bassChamber(uOut) { return stepBusRev_bassChamber(chamber_bassChamber, uOut); }
          function pubStepSignedFwd_bassChamber(sIn) { return stepSignedFwd_bassChamber(chamber_bassChamber, sIn); }
          function pubStepSignedRev_bassChamber(sOut) { return stepSignedRev_bassChamber(chamber_bassChamber, sOut); }
          function pubStepBlockFwd_bassChamber(inB, outB, nf) { return stepBlockFwd_bassChamber(chamber_bassChamber, inB, outB, nf); }
          function pubStepBlockRev_bassChamber(outB, inB, nf) { return stepBlockRev_bassChamber(chamber_bassChamber, outB, inB, nf); }
          function pubInspectBus_bassChamber() { return inspectBus_bassChamber(chamber_bassChamber); }
          var chamber_bassChamber = createChamber_bassChamber();
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var TOPO_MICRO4 = [8978, 79123, 13347, 83732];
          var COMB_MICRO4 = [336199400, 720, 470286992, 262880];
          var COOL_TICKS4 = [1800, 3400, 5600, 8800];
          var SUS_HALF4 = [22000, 56000, 92000, 144000];
          var AIR_Q10_4 = [96, 288, 576, 864];
          var RECOIL_K4 = [0, 112, 256, 416];
          var CLANK_Q14_4 = [128, 448, 960, 1472];
          var GEAR_P4 = [17, 29, 41, 70];
          var GEAR_Q4 = [29, 41, 70, 99];
          var L12_KNEE4 = [8388607, 3800000, 2150000, 1350000];
          var L12_GAIN10_4 = [1024, 1312, 1792, 2304];
          var STEREO_Q10_4 = [0, 224, 416, 512];
          var ONE_Q24 = 16777216;
          var MAX_W_Q24 = 26000000;
          var FULL_24 = 8388607;
          var AGE_MASK24 = 16777215;
          var REB_BIAS27 = 134217728;
          var REB_SPAN28 = 268435456;
          var rawSV1Codec = DQF.createXx1Codec({
            prefix: "SV1",
            base: 344064,
            span: 4096,
            xorMask16: 38261,
            fields: [["ampTopology", 2], ["cabRecoil", 2], ["pickClank", 2], ["sustainGear", 2], ["tubeCushion", 2], ["stereoField", 2]],
            defaults: {"ampTopology": 0, "cabRecoil": 2, "pickClank": 1, "sustainGear": 1, "tubeCushion": 2, "stereoField": 0},
            presets: SV1_PRESETS
          });
          function encodeSV1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "SV1.encode");
              if (n < 344064 || n > 348159) {
                throw new RangeError("SV1.encode: code " + n + " outside [344064..348159] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawSV1Codec.encode(SV1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("SV1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.svt_bass", input, "SV1_SPEC", SV1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawSV1Codec.encode(input);
          }
          function unpackAndHealSV1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("SV1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "SV1" || trimmed.length !== 11) {
              throw new RangeError("SV1.unpackAndHealPatchHex: invalid SV1 prefix or frame length (CLASS-35/39).");
            }
            return rawSV1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeSV1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealSV1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "SV1.decode");
            if (c < 344064 || c > 348159) {
              throw new RangeError("SV1.decode: code " + c + " outside [344064..348159] (CLASS-35).");
            }
            return rawSV1Codec.decode(c);
          }
          function packSV1HexStrict(specOrCode) {
            return rawSV1Codec.packPatchHex(encodeSV1Strict(specOrCode));
          }
          var SV1_ORBIT_SCHEMA = {"svCode": {"kind": "int", "min": 344064, "max": 348159, "required": true}, "wCar": {"kind": "int", "min": 16, "max": 26000000, "required": true}, "xc": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "yc": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xb": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "yb": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xm": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "ym": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xe": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "ye": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "gearRem": {"kind": "int", "min": 0, "max": 127, "required": true}, "strikerVel": {"kind": "int", "min": -16777216, "max": 16777216, "required": true}, "hitPhase": {"kind": "int", "min": 0, "max": 3, "required": true}, "ageTicks": {"kind": "int", "min": 0, "max": 16777215}, "tapLinear": {"kind": "int", "min": 0, "max": 1}, "outL": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "outR": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "outMid": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}};
          function cushionSvtTubeC1(xIn, knee, gain10) {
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
          function projectSv1Stereo(svCode, xc, yc, xb, yb, xm, ym, xe, ye, ageTicks, tapLinear) {
            /* @dqf:L186 [= MESH] */
            if ((((yc === 0) && (yb === 0)) && (ym === 0))) {
              return [0, 0, 0];
            }
            var rel = decodeSV1Strict(svCode);
            var gIdx = (rel.sustainGear & 3);
            var cIdx = (rel.pickClank & 3);
            var l12Idx = (rel.tubeCushion & 3);
            var stIdx = (rel.stereoField & 3);
            var combWord = COMB_MICRO4[(rel.cabRecoil & 3)];
            var wH2 = (combWord & 1023);
            var wH3 = ((((combWord) >>> 0) >>> (10)) & 1023);
            var wH4 = ((((combWord) >>> 0) >>> (20)) & 1023);
            var clankQ14 = CLANK_Q14_4[cIdx];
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
            if ((ageTicks < 144)) {
              var ampRef = ((((rHalf - (rHalf & 1)) / 2) || 0) + floorDivPow2V3(Math.abs(yb), 4));
              var wCur = ((((985 * ageTicks) + 408) % 2378) - 1189);
              var wNxt = ((((985 * (ageTicks + 1)) + 408) % 2378) - 1189);
              var sgn239 = (((((ageTicks * 140) + 70) % 239) < 140) ? 1 : (-1));
              var airEnv = (144 - ageTicks);
              pickAir = cleanZero(Math.trunc((((cleanZero(Math.trunc((((ampRef * (wCur - wNxt)) * sgn239)) / 1024)) * airEnv) * AIR_Q10_4[cIdx])) / 65536));
            }
            var spinY = cleanZero(Math.trunc((((x11 * (((ym - (ym & 2047)) / 2048) || 0)) + (y11 * (((xm - (xm & 2047)) / 2048) || 0)))) / 2048));
            var hotMid10 = ((b0 + b1) + (((b2 - (b2 & 3)) / 4) || 0));
            var hotHi10 = (b0 + (((b1 - (b1 & 1)) / 2) || 0));
            var a0 = ((ycHalf + floorDivPow2V3(yb, 3)) + cleanZero(Math.trunc(((combH2 * (540 - (((b3 - (b3 & 3)) / 4) || 0)))) / 1024)));
            var a1 = ((((yb - (yb & 1)) / 2) || 0) + cleanZero(Math.trunc(((combH2 * ((b0 + b1) + b2))) / 2048)));
            var a2 = cleanZero(Math.trunc(((((combH3 * 3) + floorDivPow2V3((spinY * clankQ14), 8)) * hotMid10)) / 1024));
            var clankHi = (((combH4 * 4) + cleanZero(Math.trunc(((sigH5 * clankQ14)) / 512))) + floorDivPow2V3((ym * clankQ14), 512));
            var a3 = (cleanZero(Math.trunc(((clankHi * hotHi10)) / 1024)) + pickAir);
            var susHalf = SUS_HALF4[gIdx];
            var susGain10 = truncDivV3((1024 * susHalf), (susHalf + ageTicks));
            var dryTap = cleanZero(Math.trunc((((((a0 * 5858) + (a1 * 2426)) + (a2 * 1005)) + (a3 * 711))) / 10000));
            var rawMid = cleanZero(Math.trunc(((dryTap * susGain10)) / 1024));
            var mid = ((tapLinear === 1) ? cleanZero(clampIntV3(rawMid, (-FULL_24), FULL_24)) : cushionSvtTubeC1(rawMid, L12_KNEE4[l12Idx], L12_GAIN10_4[l12Idx]));
            var sideSrc = cleanZero(Math.trunc((((a3 - a2) * susGain10)) / 1024));
            var rawSide = cleanZero(Math.trunc(((sideSrc * STEREO_Q10_4[stIdx])) / 2048));
            var bSqrt2 = floorDivPow2V3((rawSide * 92682), 65536);
            var headroom = Math.max(0, (FULL_24 - Math.abs(mid)));
            var sideClamped = clampIntV3(bSqrt2, (-headroom), headroom);
            return [cleanZero((mid + sideClamped)), cleanZero((mid - sideClamped)), mid];
          }
          function decodeSv1Velocities(svCode, wCar) {
            /* @dqf:L270 [= MESH] */
            var sp = decodeSV1Strict(svCode);
            var micro = TOPO_MICRO4[(sp.ampTopology & 3)];
            var mNum = (micro & 15);
            var mDen = Math.max(1, ((((micro) >>> 0) >>> (4)) & 15));
            var bNum = ((((micro) >>> 0) >>> (8)) & 15);
            var bDen = Math.max(1, ((((micro) >>> 0) >>> (12)) & 15));
            var fmOn = ((((micro) >>> 0) >>> (16)) & 1);
            var wClank = clampIntV3(truncDivV3((wCar * mNum), mDen), 16, MAX_W_Q24);
            var wBody = clampIntV3((truncDivV3((wCar * bNum), bDen) + 8192), 16, MAX_W_Q24);
            var rawFm = ((fmOn * CLANK_Q14_4[(sp.pickClank & 3)]) * 18);
            var fmDepth = Math.min(rawFm, cleanZero(Math.trunc((wCar) / 6)));
            var rawK = RECOIL_K4[(sp.cabRecoil & 3)];
            var kRec = Math.min(rawK, cleanZero(Math.trunc(((wCar * rawK)) / 967123)));
            var gIdx = (sp.sustainGear & 3);
            return [wClank, wBody, fmDepth, kRec, GEAR_P4[gIdx], GEAR_Q4[gIdx]];
          }
          function stepSv1Fwd(st) {
            assertOrbitalPort("dqf.svt_bass", st, "SV1_ORBIT_STATE", SV1_ORBIT_SCHEMA);
            /* @dqf:L290 [+ TORQUE] */
            var cfg = decodeSv1Velocities(st.svCode, st.wCar);
            var wClank = cfg[0];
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
              var hOut = stepSignedFwd_bassChamber(chamber_bassChamber, [ycWork, ybWork, ymWork, st.strikerVel, t3]);
              ycWork = hOut[0];
              ybWork = hOut[1];
              ymWork = hOut[2];
              reboundReceipt = hOut[3];
              nextHitPhase = ((t3 + 1) & 3);
            }
            var xm1 = cleanZero((st.xm - floorDivPow2V3((wClank * ymWork), ONE_Q24)));
            var ym1 = cleanZero((ymWork + floorDivPow2V3((wClank * xm1), ONE_Q24)));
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
            var proj = projectSv1Stereo(st.svCode, xc1, yc2, xb1, yb2, xm1, ym1, xe1, ye1, nextAge, inTapLin);
            var nextState = { "svCode": st.svCode, "wCar": st.wCar, "xc": xc1, "yc": yc2, "xb": xb1, "yb": yb2, "xm": xm1, "ym": ym1, "xe": xe1, "ye": ye1, "gearRem": cleanZero(nextRem), "strikerVel": 0, "hitPhase": nextHitPhase, "ageTicks": cleanZero(nextAge), "tapLinear": cleanZero(inTapLin), "outL": proj[0], "outR": proj[1], "outMid": proj[2] };
            if (hadStrike) {
              var packedReceipt = ((inAge * REB_SPAN28) + (reboundReceipt + REB_BIAS27));
              return { "state": nextState, "receipt": packedReceipt };
            }
            return nextState;
          }
          function stepSv1Rev(argIn) {
            /* @dqf:L381 [+ TORQUE] */
            var hasBundle = Boolean((((argIn && ((typeof (argIn)) === "object")) && (argIn.state !== undefined)) && ((typeof (argIn.receipt)) === "number")));
            var stNext = (hasBundle ? argIn.state : argIn);
            assertOrbitalPort("dqf.svt_bass", stNext, "SV1_ORBIT_STATE", SV1_ORBIT_SCHEMA);
            var cfg = decodeSv1Velocities(stNext.svCode, stNext.wCar);
            var wClank = cfg[0];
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
            var ymWork = cleanZero((stNext.ym - floorDivPow2V3((wClank * stNext.xm), ONE_Q24)));
            var xm0 = cleanZero((stNext.xm + floorDivPow2V3((wClank * ymWork), ONE_Q24)));
            var prevStrike = 0;
            var prevHitPhase = stNext.hitPhase;
            if (hasBundle) {
              prevHitPhase = ((stNext.hitPhase + 3) & 3);
              var rawRec = cleanZero(Math.trunc(argIn.receipt));
              var rebU28 = euclidModV3(rawRec, REB_SPAN28);
              var reb = (rebU28 - REB_BIAS27);
              prevAge = clampIntV3(truncDivV3((rawRec - rebU28), REB_SPAN28), 0, AGE_MASK24);
              var hPrev = stepSignedRev_bassChamber(chamber_bassChamber, [ycWork, ybWork, ymWork, reb, prevHitPhase]);
              ycWork = hPrev[0];
              ybWork = hPrev[1];
              ymWork = hPrev[2];
              prevStrike = hPrev[3];
            }
            var projPrev = projectSv1Stereo(stNext.svCode, xc0, ycWork, xb0, ybWork, xm0, ymWork, xe0, ye0, prevAge, inTapLin);
            return { "svCode": stNext.svCode, "wCar": stNext.wCar, "xc": xc0, "yc": ycWork, "xb": xb0, "yb": ybWork, "xm": xm0, "ym": ymWork, "xe": xe0, "ye": ye0, "gearRem": cleanZero(prevRem), "strikerVel": prevStrike, "hitPhase": prevHitPhase, "ageTicks": cleanZero(prevAge), "tapLinear": cleanZero(inTapLin), "outL": projPrev[0], "outR": projPrev[1], "outMid": projPrev[2] };
          }
          function verifyCompiledBrick() {
            var dChamber_bassChamber = chamber_bassChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_bassChamber = chamber_bassChamber.stepBusRev(dChamber_bassChamber);
            if (!DQF.deepEq(bChamber_bassChamber, [54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_bassChamber = false;
            try { chamber_bassChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_bassChamber = ef instanceof RangeError; }
            if (!threwFuse_bassChamber || chamber_bassChamber.inspectBus().tripped !== 1) return false;
            if (!rawSV1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeSV1Strict(348160); },
              function () { decodeSV1Strict((344064 * 2 + 1) / 2); },
              function () { decodeSV1Strict(-1 * 0); },
              function () { unpackAndHealSV1Strict("ZZ900000000"); },
              function () { encodeSV1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var base = { "svCode": 344709, "wCar": 147120, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 2097152, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0 };
            var cur = base;
            var hitReceipts = [];
            var hitPeaks = [];
            for (var h = 0; h < 4; h++) {
              var struckIn = { "svCode": cur.svCode, "wCar": cur.wCar, "xc": cur.xc, "yc": cur.yc, "xb": cur.xb, "yb": cur.yb, "xm": cur.xm, "ym": cur.ym, "xe": cur.xe, "ye": cur.ye, "gearRem": cur.gearRem, "strikerVel": 4400000, "hitPhase": cur.hitPhase, "ageTicks": cur.ageTicks, "tapLinear": cur.tapLinear, "outL": cur.outL, "outR": cur.outR, "outMid": cur.outMid };
              var hitOut = stepSv1Fwd(struckIn);
              hitReceipts.push(hitOut.receipt);
              cur = hitOut.state;
              if (!((cur.ageTicks === 0))) return false;
              hitPeaks.push(cur.yc);
              for (var t = 0; t < 64; t++) {
                cur = stepSv1Fwd(cur);
                if (!(((cur.outL + cur.outR) === (2 * cur.outMid)))) return false;
              }
              if (!((cur.ageTicks === 64))) return false;
            }
            if (!(((hitPeaks[0] !== hitPeaks[1]) || (hitPeaks[1] !== hitPeaks[2])))) return false;
            if (!(((Math.abs(cur.xb) > 200) || (Math.abs(cur.yb) > 200)))) return false;
            for (var rh = 3; rh >= 0; rh--) {
              for (var rt = 0; rt < 64; rt++) {
                cur = stepSv1Rev(cur);
              }
              var unwoundHit = stepSv1Rev({ "state": cur, "receipt": hitReceipts[rh] });
              if (!((unwoundHit.strikerVel === 4400000))) return false;
              cur = { "svCode": unwoundHit.svCode, "wCar": unwoundHit.wCar, "xc": unwoundHit.xc, "yc": unwoundHit.yc, "xb": unwoundHit.xb, "yb": unwoundHit.yb, "xm": unwoundHit.xm, "ym": unwoundHit.ym, "xe": unwoundHit.xe, "ye": unwoundHit.ye, "gearRem": unwoundHit.gearRem, "strikerVel": 0, "hitPhase": unwoundHit.hitPhase, "ageTicks": unwoundHit.ageTicks, "tapLinear": unwoundHit.tapLinear, "outL": unwoundHit.outL, "outR": unwoundHit.outR, "outMid": unwoundHit.outMid };
            }
            if (!(DQF.deepEq(cur, base))) return false;
            var monoCode = encodeSV1Strict({ "ampTopology": 0, "cabRecoil": 2, "pickClank": 1, "sustainGear": 1, "tubeCushion": 2, "stereoField": 0 });
            var lowInit = { "svCode": monoCode, "wCar": 121140, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 2621440, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 4600000, "hitPhase": 0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0 };
            var lowHit = stepSv1Fwd(lowInit);
            var lowCur = lowHit.state;
            for (var lt = 0; lt < 4096; lt++) {
              lowCur = stepSv1Fwd(lowCur);
              if (!((lowCur.outL === lowCur.outR))) return false;
            }
            for (var lr = 0; lr < 4096; lr++) {
              lowCur = stepSv1Rev(lowCur);
            }
            var lowUnwound = stepSv1Rev({ "state": lowCur, "receipt": lowHit.receipt });
            if (!(DQF.deepEq(lowUnwound, lowInit))) return false;
            var clankCode = encodeSV1Strict({ "ampTopology": 1, "cabRecoil": 2, "pickClank": 3, "sustainGear": 0, "tubeCushion": 2, "stereoField": 2 });
            var coolSt = stepSv1Fwd({ "svCode": clankCode, "wCar": 256000, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 5200000, "hitPhase": 0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0 }).state;
            var linSt = stepSv1Fwd({ "svCode": clankCode, "wCar": 256000, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 5200000, "hitPhase": 0, "ageTicks": 0, "tapLinear": 1, "outL": 0, "outR": 0, "outMid": 0 }).state;
            var linDiffCnt = 0;
            var eEarlyDiff = 1;
            var eEarlySig = 1;
            var eLateDiff = 1;
            var eLateSig = 1;
            var prevSmp = coolSt.outMid;
            for (var ct = 0; ct < 4200; ct++) {
              if ((ct < 128)) {
                if (!(((linSt.outL + linSt.outR) === (2 * linSt.outMid)))) return false;
                if ((linSt.outMid !== coolSt.outMid)) {
                  linDiffCnt = (linDiffCnt + 1);
                }
                linSt = stepSv1Fwd(linSt);
              }
              var sNow = coolSt.outMid;
              var d8 = cleanZero(Math.trunc(((sNow - prevSmp)) / 256));
              var s8 = cleanZero(Math.trunc((sNow) / 256));
              if ((ct < 384)) {
                eEarlyDiff = (eEarlyDiff + (d8 * d8));
                eEarlySig = (eEarlySig + (s8 * s8));
              } else if ((ct >= 3400)) {
                eLateDiff = (eLateDiff + (d8 * d8));
                eLateSig = (eLateSig + (s8 * s8));
              }
              prevSmp = sNow;
              coolSt = stepSv1Fwd(coolSt);
            }
            var earlyHfBps = truncDivV3((eEarlyDiff * 10000), eEarlySig);
            var lateHfBps = Math.max(1, truncDivV3((eLateDiff * 10000), eLateSig));
            if (!((earlyHfBps >= (2 * lateHfBps)))) return false;
            if (!((linDiffCnt >= 8))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_bassChamber,
            stepBusRev: pubStepBusRev_bassChamber,
            stepBlockFwd: pubStepBlockFwd_bassChamber,
            stepBlockRev: pubStepBlockRev_bassChamber,
            inspectBus: pubInspectBus_bassChamber,
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            SV1_BASE: 344064,
            SV1_SPAN: 4096,
            DATUM_CODE: encodeSV1Strict(SV1_PRESETS[0].spec),
            PRESETS: SV1_PRESETS,
            packPatchHex: packSV1HexStrict,
            unpackAndHealPatchHex: unpackAndHealSV1Strict,
            getPresetById: rawSV1Codec.getPresetById,
            stepSv1Fwd: stepSv1Fwd,
            stepSv1Rev: stepSv1Rev
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeSV1Strict,
            decode: decodeSV1Strict,
            stepFwd: stepSv1Fwd,
            stepRev: stepSv1Rev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_svt_bass);
    })();

    return DQF;
  }

  install_svt_bass._dqfInstallId = "install_svt_bass";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_svt_bass);
  }
  if (root && root.DQF) {
    root.DQF.install_svt_bass = install_svt_bass;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_svt_bass: install_svt_bass };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
