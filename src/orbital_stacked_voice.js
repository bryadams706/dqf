/* @dqf-generated-from src/dqf/orbital/stacked_voice.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/orbital/stacked_voice.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/orbital/stacked_voice.cart.dqf
 * Bricks (1): dqf.orbital_stacked_voice
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_orbital_stacked_voice(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0029881:FCF9:098:21150";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorShr1 = _v3.floorShr1;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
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
        orbitalSeeds: {"seedA": {"ovCode": 119385, "wCar": 967123, "xc": 6291456, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "outL": 0, "outR": 0, "outMid": 0}, "seedB": {"ovCode": 120506, "wCar": 1450684, "xc": 5242880, "yc": 0, "xb": 1048576, "yb": 0, "xm": 2097152, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 7, "strikerVel": 0, "hitPhase": 1, "outL": 0, "outR": 0, "outMid": 0}},
        requires: [],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Clean-room strictOrbital 3-shell nested rotor voice (OV1 118784..122879): [S50]/[S51] prime-geared telescope, bidirectional symplectic body recoil, epicyclic/FM bite moon, [S44] 1-int/hit elastic striker collision, C^1 [L12] cushion, and mono-exact Line-12 Galois stereo.",
          in: "12-bit OV1 spec/code/hex on encode/decode, or OV1_ORBIT_STATE frame on stepFwd/stepRev",
          out: "OV1 Chiral16 patch code, or 0-LSB reversible OV1_ORBIT_STATE (+ 1-int rebound receipt on striker collision ticks)",
          rosettaRef: ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S27", "S38", "S44", "S47", "S50", "S51"],
          patch: {"prefix": "OV1", "base": 118784, "span": 4096, "fields": [["stackTopology", 2], ["bodyRecoil", 2], ["biteMoon", 2], ["primeGear", 2], ["l12Cushion", 2], ["stereoField", 2]]},
          guards: ["Obey ORB-01..09 with 0 legacy debt: pin-only external facade (ops == {} plus XX1 preset/hex helpers), 0 1-pole IIRs, 0 LUTs/FIRs, and 4,096-step True Orbit Persistence + 0-LSB LIFO rewind.", "Decode all 6 orthogonal 2-bit OV1 axes through bit-packed integer microcode tables rather than procedural IF/ELIF trees, keeping Sub Anchor 0 centered (outL + outR === 2 * outMid)."]
        },
        uiSpec: OV1_UI_SPEC,
        datum: function () { return {"ovCode": 119364, "wCar": 967123, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 0, "ym": 0, "xe": 0, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "outL": 0, "outR": 0, "outMid": 0}; },
        create: function (ports) {
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var TOPO_MICRO4 = [13154, 79155, 21842, 12834];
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
          var OV1_ORBIT_SCHEMA = {"ovCode": {"kind": "int", "min": 118784, "max": 122879, "required": true}, "wCar": {"kind": "int", "min": 16, "max": 26000000, "required": true}, "xc": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "yc": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xb": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "yb": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xm": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "ym": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "xe": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "ye": {"kind": "int", "min": -33554432, "max": 33554432, "required": true}, "gearRem": {"kind": "int", "min": 0, "max": 127, "required": true}, "strikerVel": {"kind": "int", "min": -16777216, "max": 16777216, "required": true}, "hitPhase": {"kind": "int", "min": 0, "max": 3, "required": true}, "outL": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "outR": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "outMid": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}};
          function cushionL12OddC1(xIn, knee, gain10) {
            /* @dqf:L154 [= MESH] */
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
          function projectOv1Stereo(ovCode, xc, yc, xb, yb, xm, ym, xe) {
            /* @dqf:L168 [= MESH] */
            if ((((yc === 0) && (yb === 0)) && (ym === 0))) {
              return [0, 0, 0];
            }
            var rel = decodeOV1Strict(ovCode);
            var l12Idx = (rel.l12Cushion & 3);
            var stIdx = (rel.stereoField & 3);
            var biteQ14 = BITE_Q14_4[(rel.biteMoon & 3)];
            var a0 = (((yc - (yc & 1)) / 2) || 0);
            var a1 = (((yb - (yb & 1)) / 2) || 0);
            var spinY14 = cleanZero(Math.trunc(((((((yc - (yc & 1023)) / 1024) || 0) * (((xm - (xm & 1023)) / 1024) || 0)) + ((((xc - (xc & 1023)) / 1024) || 0) * (((ym - (ym & 1023)) / 1024) || 0)))) / 16384));
            var canopy14 = clampIntV3((8192 + (((xe - (xe & 2047)) / 2048) || 0)), 2048, 16384);
            var a2 = floorDivPow2V3((cleanZero(Math.trunc(((spinY14 * canopy14)) / 16384)) * biteQ14), 16);
            var a3 = floorDivPow2V3((ym * biteQ14), 2048);
            var rawMid = cleanZero(Math.trunc((((((a0 * 5858) + (a1 * 2426)) + (a2 * 1005)) + (a3 * 711))) / 10000));
            var mid = cushionL12OddC1(rawMid, L12_KNEE4[l12Idx], L12_GAIN10_4[l12Idx]);
            var rawSide = cleanZero(Math.trunc(((((a1 - a2) + a3) * STEREO_Q10_4[stIdx])) / 2048));
            var bSqrt2 = floorDivPow2V3((rawSide * 92682), 65536);
            var headroom = Math.max(0, (FULL_24 - Math.abs(mid)));
            var sideClamped = clampIntV3(bSqrt2, (-headroom), headroom);
            return [cleanZero((mid + sideClamped)), cleanZero((mid - sideClamped)), mid];
          }
          function decodeMicroVelocities(ovCode, wCar) {
            /* @dqf:L195 [= MESH] */
            var sp = decodeOV1Strict(ovCode);
            var micro = TOPO_MICRO4[(sp.stackTopology & 3)];
            var mNum = (micro & 15);
            var mDen = Math.max(1, ((((micro) >>> 0) >>> (4)) & 15));
            var bNum = ((((micro) >>> 0) >>> (8)) & 15);
            var bDen = Math.max(1, ((((micro) >>> 0) >>> (12)) & 15));
            var fmOn = ((((micro) >>> 0) >>> (16)) & 1);
            var wMoon = clampIntV3(truncDivV3((wCar * mNum), mDen), 16, MAX_W_Q24);
            var wBody = clampIntV3((truncDivV3((wCar * bNum), bDen) + 8192), 16, MAX_W_Q24);
            var rawFm = ((fmOn * BITE_Q14_4[(sp.biteMoon & 3)]) * 128);
            var fmDepth = Math.min(rawFm, cleanZero(Math.trunc(((wCar * 3)) / 4)));
            var rawK = RECOIL_K4[(sp.bodyRecoil & 3)];
            var kRec = Math.min(rawK, cleanZero(Math.trunc(((wCar * rawK)) / 967123)));
            var gIdx = (sp.primeGear & 3);
            return [wMoon, wBody, fmDepth, kRec, GEAR_P4[gIdx], GEAR_Q4[gIdx]];
          }
          function stepOv1Fwd(st) {
            assertOrbitalPort("dqf.orbital_stacked_voice", st, "OV1_ORBIT_STATE", OV1_ORBIT_SCHEMA);
            /* @dqf:L215 [+ TORQUE] */
            var cfg = decodeMicroVelocities(st.ovCode, st.wCar);
            var wMoon = cfg[0];
            var wBody = cfg[1];
            var fmDepth = cfg[2];
            var kRec = cfg[3];
            var pTeeth = cfg[4];
            var qTeeth = cfg[5];
            var ycWork = st.yc;
            var ybWork = st.yb;
            var ymWork = st.ym;
            var nextHitPhase = st.hitPhase;
            var hadStrike = (st.strikerVel !== 0);
            var reboundReceipt = 0;
            if (hadStrike) {
              var s4 = (((ycWork + ybWork) + ymWork) + st.strikerVel);
              var t3 = (st.hitPhase & 3);
              var h0 = floorShr1((s4 + ((t3 < 2) ? 1 : 0)));
              var h1 = floorShr1((s4 + ((((t3 + 1) & 3) < 2) ? 1 : 0)));
              var h2 = floorShr1((s4 + ((((t3 + 2) & 3) < 2) ? 1 : 0)));
              var h3 = floorShr1((s4 + ((((t3 + 3) & 3) < 2) ? 1 : 0)));
              ycWork = cleanZero((h0 - ycWork));
              ybWork = cleanZero((h1 - ybWork));
              ymWork = cleanZero((h2 - ymWork));
              reboundReceipt = cleanZero((h3 - st.strikerVel));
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
                var wEnv = 524288;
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
            var proj = projectOv1Stereo(st.ovCode, xc1, yc2, xb1, yb2, xm1, ym1, xe1);
            var nextState = { "ovCode": st.ovCode, "wCar": st.wCar, "xc": xc1, "yc": yc2, "xb": xb1, "yb": yb2, "xm": xm1, "ym": ym1, "xe": xe1, "ye": ye1, "gearRem": cleanZero(nextRem), "strikerVel": 0, "hitPhase": nextHitPhase, "outL": proj[0], "outR": proj[1], "outMid": proj[2] };
            if (hadStrike) {
              return { "state": nextState, "receipt": reboundReceipt };
            }
            return nextState;
          }
          function stepOv1Rev(argIn) {
            /* @dqf:L304 [+ TORQUE] */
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
                var wEnv = 524288;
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
              var reb = cleanZero(Math.trunc(argIn.receipt));
              var s4 = (((ycWork + ybWork) + ymWork) + reb);
              var h0 = floorShr1((s4 + ((prevHitPhase < 2) ? 1 : 0)));
              var h1 = floorShr1((s4 + ((((prevHitPhase + 1) & 3) < 2) ? 1 : 0)));
              var h2 = floorShr1((s4 + ((((prevHitPhase + 2) & 3) < 2) ? 1 : 0)));
              var h3 = floorShr1((s4 + ((((prevHitPhase + 3) & 3) < 2) ? 1 : 0)));
              ycWork = cleanZero((h0 - ycWork));
              ybWork = cleanZero((h1 - ybWork));
              ymWork = cleanZero((h2 - ymWork));
              prevStrike = cleanZero((h3 - reb));
            }
            var projPrev = projectOv1Stereo(stNext.ovCode, xc0, ycWork, xb0, ybWork, xm0, ymWork, xe0);
            return { "ovCode": stNext.ovCode, "wCar": stNext.wCar, "xc": xc0, "yc": ycWork, "xb": xb0, "yb": ybWork, "xm": xm0, "ym": ymWork, "xe": xe0, "ye": ye0, "gearRem": cleanZero(prevRem), "strikerVel": prevStrike, "hitPhase": prevHitPhase, "outL": projPrev[0], "outR": projPrev[1], "outMid": projPrev[2] };
          }
          function verifyCompiledBrick() {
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
            var base = { "ovCode": 119385, "wCar": 967123, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 2097152, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 0, "hitPhase": 0, "outL": 0, "outR": 0, "outMid": 0 };
            var cur = base;
            var hitReceipts = [];
            var hitPeaks = [];
            for (var h = 0; h < 4; h++) {
              var struckIn = { "ovCode": cur.ovCode, "wCar": cur.wCar, "xc": cur.xc, "yc": cur.yc, "xb": cur.xb, "yb": cur.yb, "xm": cur.xm, "ym": cur.ym, "xe": cur.xe, "ye": cur.ye, "gearRem": cur.gearRem, "strikerVel": 4000000, "hitPhase": cur.hitPhase, "outL": cur.outL, "outR": cur.outR, "outMid": cur.outMid };
              var hitOut = stepOv1Fwd(struckIn);
              hitReceipts.push(hitOut.receipt);
              cur = hitOut.state;
              hitPeaks.push(cur.yc);
              for (var t = 0; t < 64; t++) {
                cur = stepOv1Fwd(cur);
                if (!(((cur.outL + cur.outR) === (2 * cur.outMid)))) return false;
              }
            }
            if (!(((hitPeaks[0] !== hitPeaks[1]) || (hitPeaks[1] !== hitPeaks[2])))) return false;
            if (!(((Math.abs(cur.xb) > 1000) || (Math.abs(cur.yb) > 1000)))) return false;
            for (var rh = 3; rh >= 0; rh--) {
              for (var rt = 0; rt < 64; rt++) {
                cur = stepOv1Rev(cur);
              }
              var unwoundHit = stepOv1Rev({ "state": cur, "receipt": hitReceipts[rh] });
              if (!((unwoundHit.strikerVel === 4000000))) return false;
              cur = { "ovCode": unwoundHit.ovCode, "wCar": unwoundHit.wCar, "xc": unwoundHit.xc, "yc": unwoundHit.yc, "xb": unwoundHit.xb, "yb": unwoundHit.yb, "xm": unwoundHit.xm, "ym": unwoundHit.ym, "xe": unwoundHit.xe, "ye": unwoundHit.ye, "gearRem": unwoundHit.gearRem, "strikerVel": 0, "hitPhase": unwoundHit.hitPhase, "outL": unwoundHit.outL, "outR": unwoundHit.outR, "outMid": unwoundHit.outMid };
            }
            if (!(DQF.deepEq(cur, base))) return false;
            var lowInit = { "ovCode": 120505, "wCar": 152199, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 3145728, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 4200000, "hitPhase": 0, "outL": 0, "outR": 0, "outMid": 0 };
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
            return true;
          }
          var _opsObj = {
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
