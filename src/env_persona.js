/* @dqf-generated-from src/dqf/env_persona.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/env_persona.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/env_persona.cart.dqf
 * Bricks (2): dqf.env_persona_orbit, dqf.env_persona
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_env_persona(DQF) {
    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }
    var assertOrbitalPort = DQF.assertOrbitalPort;

    function floorShr1(x) {
      return ((x - (x & 1)) / 2) || 0;
    }

    function floorDivPow2V3(num, scalePow2) {
      var rem = scalePow2 <= 1073741824 ? (num & (scalePow2 - 1)) : (((num % scalePow2) + scalePow2) % scalePow2);
      return ((num - rem) / scalePow2) || 0;
    }

    function floorDivPosV3(num, divPos) {
      if (divPos <= 0) throw new RangeError('dqfc.v3 FLOOR_DIV requires positive divisor, got ' + divPos);
      var rem = num % divPos;
      if (rem < 0) rem += divPos;
      return ((num - rem) / divPos) || 0;
    }

    function truncDivV3(a, b) {
      if (b === 0) throw new RangeError('dqfc.v3 TRUNC_DIV division by zero');
      return cleanZero(Math.trunc(a / b));
    }

    function euclidModV3(a, m) {
      if (m <= 0) throw new RangeError('dqfc.v3 EUCLID_MOD requires positive modulus');
      if (m <= 1073741824 && (m & (m - 1)) === 0) return a & (m - 1);
      var r = a % m;
      return (r < 0 ? (r + m) : r) || 0;
    }

    function clampIntV3(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return cleanZero(n < lo ? lo : (n > hi ? hi : n));
    }

    function isSafeIntV3(val) {
      return typeof val === "number" && Number.isSafeInteger(val) && !Object.is(val, -0);
    }

    function assertSafeNonNegZeroInt(val, label) {
      if (typeof val !== "number" || !Number.isSafeInteger(val) || Object.is(val, -0)) {
        throw new RangeError(label + ": expected safe non-(-0) integer, got " + String(val) + " (CLASS-39).");
      }
      return cleanZero(val);
    }

    function copyIntArray(vec) {
      var out = [];
      for (var i = 0; i < vec.length; i++) {
        out.push(assertSafeNonNegZeroInt(vec[i], "dqf vector[" + i + "]"));
      }
      return out;
    }

    function utf8EncodeV3(s) {
      var str = String(s === undefined || s === null ? "" : s);
      if (typeof TextEncoder !== "undefined") { return new TextEncoder().encode(str); }
      var bytes = [];
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i);
        if (c < 128) { bytes.push(c); }
        else if (c < 2048) { bytes.push(192 | (c >>> 6), 128 | (c & 63)); }
        else if (c >= 55296 && c <= 56319 && i + 1 < str.length) {
          var c2 = str.charCodeAt(i + 1);
          if (c2 >= 56320 && c2 <= 57343) {
            var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);
            bytes.push(240 | (cp >>> 18), 128 | ((cp >>> 12) & 63), 128 | ((cp >>> 6) & 63), 128 | (cp & 63));
            i++;
          } else { bytes.push(239, 191, 189); }
        } else if (c >= 56320 && c <= 57343) { bytes.push(239, 191, 189); }
        else { bytes.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63)); }
      }
      return new Uint8Array(bytes);
    }
    function utf8DecodeV3(u8, strict) {
      if (typeof TextDecoder !== "undefined") {
        return strict ? new TextDecoder("utf-8", { fatal: true }).decode(u8) : new TextDecoder("utf-8").decode(u8);
      }
      var out = "";
      var len = u8 ? u8.length : 0;
      var i = 0;
      while (i < len) {
        var b0 = u8[i] & 255;
        if (b0 < 128) { out += String.fromCharCode(b0); i++; }
        else if (b0 >= 194 && b0 <= 223) {
          if (i + 1 >= len || (u8[i + 1] & 192) !== 128) {
            if (strict) throw new TypeError("Invalid 2-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 31) << 6) | (u8[i + 1] & 63)); i += 2; }
        } else if (b0 >= 224 && b0 <= 239) {
          var b1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var b2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          if (i + 2 >= len || (b1 & 192) !== 128 || (b2 & 192) !== 128 || (b0 === 224 && b1 < 160) || (b0 === 237 && b1 >= 160)) {
            if (strict) throw new TypeError("Invalid 3-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 15) << 12) | ((b1 & 63) << 6) | (b2 & 63)); i += 3; }
        } else if (b0 >= 240 && b0 <= 244) {
          var q1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var q2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          var q3 = i + 3 < len ? (u8[i + 3] & 255) : 0;
          if (i + 3 >= len || (q1 & 192) !== 128 || (q2 & 192) !== 128 || (q3 & 192) !== 128 || (b0 === 240 && q1 < 144) || (b0 === 244 && q1 >= 144)) {
            if (strict) throw new TypeError("Invalid 4-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else {
            var cp4 = (((b0 & 7) << 18) | ((q1 & 63) << 12) | ((q2 & 63) << 6) | (q3 & 63)) - 65536;
            out += String.fromCharCode(55296 + (cp4 >>> 10), 56320 + (cp4 & 1023)); i += 4;
          }
        } else {
          if (strict) throw new TypeError("Invalid UTF-8 lead byte.");
          out += "\uFFFD"; i++;
        }
      }
      return out;
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.env_persona_orbit",
        kind: "stepper",
        requires: ["z2.p0_quadrature", "dqf.s20_damper"],
        pins: { in: "env_persona_frame", out: "env_persona_frame" },
        doc: {
          summary: "Reversible Environment Persona lifestyle stepper folding hands-on craft and modularity observations through [S72] Line-4 u^8=(577,-408) 10-bit bounded [S20] dampers with 0-LSB delta receipts.",
          in: "ENV_PERSONA_FRAME { frameTag: 'ENV_PERSONA_FRAME', step, dcCraftA, dcCraftB, dcOrderA, dcOrderB, ex1Code, craftAmp, orderAmp, cushionHabit, voiceCadence, repairThreshold, metaphorPull }",
          out: "{ state: ENV_PERSONA_FRAME, receipt: ENV_PERSONA_RECEIPT } where stepRev(stepFwd(x)) === x to 0 LSB with compact delta receipts (0 state snapshots)",
          rosettaRef: ["KERNEL", "L01", "L04", "L12_EXT_4BAND", "S20", "S38", "S72"],
          guards: ["Fold S20 conjugate-rail growth via [S72] u^8=(577,-408) so lifestyle updates stay bounded inside [-310..310] x [-204..203] across unbounded photo batches and unwind to 0 LSB (CLASS-10/21).", "Enforce strict ASSERT_PORT RangeError/TypeError boundaries and pure dEx1Code delta receipts (CLASS-21 / CLASS-39)."]
        },
        datum: function () { return {"frameTag": "ENV_PERSONA_FRAME", "step": 0, "dcCraftA": 0, "dcCraftB": 0, "dcOrderA": 0, "dcOrderB": 0, "ex1Code": 124522, "craftAmp": 12, "orderAmp": 10, "cushionHabit": 2, "voiceCadence": -1, "repairThreshold": -1, "metaphorPull": -1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var s20Port = ports["dqf.s20_damper"];
          /* Rosetta clause bound: S72.ConjugateGaugeFold_577 */
          var EX1_ORBIT_BASE = 122880;
          var EX1_ORBIT_LIMIT = 126975;
          var SCHEMA_ENV_PERSONA_FRAME = {"step": {"kind": "int", "min": 0, "max": 1048576, "required": true}, "dcCraftA": {"kind": "int", "min": -310, "max": 310, "required": true}, "dcCraftB": {"kind": "int", "min": -204, "max": 204, "required": true}, "dcOrderA": {"kind": "int", "min": -310, "max": 310, "required": true}, "dcOrderB": {"kind": "int", "min": -204, "max": 204, "required": true}, "ex1Code": {"kind": "int", "min": 122880, "max": 126975, "required": true}, "craftAmp": {"kind": "int", "min": -20, "max": 20, "required": true}, "orderAmp": {"kind": "int", "min": -20, "max": 20, "required": true}, "cushionHabit": {"kind": "int", "min": 0, "max": 3, "required": true}, "voiceCadence": {"kind": "int", "min": -1, "max": 3, "required": true}, "repairThreshold": {"kind": "int", "min": -1, "max": 3, "required": true}, "metaphorPull": {"kind": "int", "min": -1, "max": 3, "required": true}};
          var SCHEMA_ENV_PERSONA_RECEIPT = {"usedCraftAmp": {"kind": "int", "min": -20, "max": 20, "required": true}, "qCraft": {"kind": "int", "min": -5, "max": 5, "required": true}, "usedOrderAmp": {"kind": "int", "min": -20, "max": 20, "required": true}, "qOrder": {"kind": "int", "min": -5, "max": 5, "required": true}, "dEx1Code": {"kind": "int", "min": -4095, "max": 4095, "required": true}};
          function floorDiv408Ex(num) {
            /* @dqf:L77 [= MESH] */
            var rem = (((num % 408) + 408) % 408);
            return cleanZero(cleanZero(Math.trunc(((num - rem)) / 408)));
          }
          function stepS20FoldedFwdEx(aIn, bIn, ampIn) {
            /* @dqf:L84 [= MESH] */
            var na = cleanZero((((4 * bIn) - (2 * aIn)) + (3 * ampIn)));
            var nb = cleanZero((((2 * aIn) - (2 * bIn)) - (2 * ampIn)));
            var q = cleanZero((-floorDiv408Ex((nb + 204))));
            return { "a": cleanZero((na - (577 * q))), "b": cleanZero((nb + (408 * q))), "q": q };
          }
          function stepS20FoldedRevEx(faIn, fbIn, ampIn, qIn) {
            /* @dqf:L97 [= MESH] */
            var na = cleanZero((faIn + (577 * qIn)));
            var nb = cleanZero((fbIn - (408 * qIn)));
            return [floorShr1(((na + (2 * nb)) + ampIn)), floorShr1(((na + nb) - ampIn))];
          }
          function dialFromS20PairEx(aIn, bIn) {
            /* @dqf:L105 [= MESH] */
            var z2Ops = z2Port.ops;
            if ((z2Ops.cmpZ2(aIn, bIn, (-5), 0) < 0)) {
              return 0;
            }
            if ((z2Ops.cmpZ2(aIn, bIn, 2, 0) < 0)) {
              return 1;
            }
            if ((z2Ops.cmpZ2(aIn, bIn, 9, 0) < 0)) {
              return 2;
            }
            return 3;
          }
          function packOff12Ex(craft, ord, cush, cad, rep, met) {
            /* @dqf:L121 [= MESH] */
            var off12 = ((((((craft & 3) | ((((ord & 3)) | 0) << (2))) | ((((cush & 3)) | 0) << (4))) | ((((cad & 3)) | 0) << (6))) | ((((rep & 3)) | 0) << (8))) | ((((met & 3)) | 0) << (10)));
            return cleanZero((EX1_ORBIT_BASE + off12));
          }
          function stepEnvOrbitFwd(frameIn) {
            /* @dqf:L133 [? DAMPER] */
            assertOrbitalPort("dqf.env_persona_orbit", frameIn, "ENV_PERSONA_FRAME", SCHEMA_ENV_PERSONA_FRAME);
            var f = frameIn;
            var cStep = stepS20FoldedFwdEx(f.dcCraftA, f.dcCraftB, f.craftAmp);
            var oStep = stepS20FoldedFwdEx(f.dcOrderA, f.dcOrderB, f.orderAmp);
            var nextCraft = dialFromS20PairEx(cStep.a, cStep.b);
            var nextOrder = dialFromS20PairEx(oStep.a, oStep.b);
            var nextCad = ((f.voiceCadence >= 0) ? f.voiceCadence : ((nextOrder >= 2) ? 0 : 1));
            var nextRep = ((f.repairThreshold >= 0) ? f.repairThreshold : nextCraft);
            var nextMet = ((f.metaphorPull >= 0) ? f.metaphorPull : (((nextCraft >= 2) || (nextOrder >= 2)) ? 1 : 0));
            var nextCode = packOff12Ex(nextCraft, nextOrder, f.cushionHabit, nextCad, nextRep, nextMet);
            var dCode = cleanZero((nextCode - f.ex1Code));
            return { "state": { "frameTag": "ENV_PERSONA_FRAME", "step": cleanZero((f.step + 1)), "dcCraftA": cStep.a, "dcCraftB": cStep.b, "dcOrderA": oStep.a, "dcOrderB": oStep.b, "ex1Code": nextCode, "craftAmp": f.craftAmp, "orderAmp": f.orderAmp, "cushionHabit": f.cushionHabit, "voiceCadence": f.voiceCadence, "repairThreshold": f.repairThreshold, "metaphorPull": f.metaphorPull }, "receipt": { "frameTag": "ENV_PERSONA_RECEIPT", "usedCraftAmp": f.craftAmp, "qCraft": cStep.q, "usedOrderAmp": f.orderAmp, "qOrder": oStep.q, "dEx1Code": dCode } };
          }
          function stepEnvOrbitRev(bundleIn) {
            /* @dqf:L174 [% LEVER] */
            if (((((!bundleIn) || ((typeof (bundleIn)) !== "object")) || (!bundleIn.state)) || (!bundleIn.receipt))) {
              throw new TypeError("dqf.env_persona_orbit.stepRev expects { state, receipt }.");
            }
            assertOrbitalPort("dqf.env_persona_orbit", bundleIn.state, "ENV_PERSONA_FRAME", SCHEMA_ENV_PERSONA_FRAME);
            assertOrbitalPort("dqf.env_persona_orbit", bundleIn.receipt, "ENV_PERSONA_RECEIPT", SCHEMA_ENV_PERSONA_RECEIPT);
            var st = bundleIn.state;
            var rc = bundleIn.receipt;
            if ((st.step < 1)) {
              throw new RangeError("dqf.env_persona_orbit.stepRev: step is already at datum 0.");
            }
            var prevCraft = stepS20FoldedRevEx(st.dcCraftA, st.dcCraftB, rc.usedCraftAmp, rc.qCraft);
            var prevOrder = stepS20FoldedRevEx(st.dcOrderA, st.dcOrderB, rc.usedOrderAmp, rc.qOrder);
            var prevCode = cleanZero((st.ex1Code - rc.dEx1Code));
            if (((prevCode < EX1_ORBIT_BASE) || (prevCode > EX1_ORBIT_LIMIT))) {
              throw new RangeError("dqf.env_persona_orbit.stepRev: reconstructed ex1Code out of [122880..126975].");
            }
            return { "frameTag": "ENV_PERSONA_FRAME", "step": cleanZero((st.step - 1)), "dcCraftA": prevCraft[0], "dcCraftB": prevCraft[1], "dcOrderA": prevOrder[0], "dcOrderB": prevOrder[1], "ex1Code": prevCode, "craftAmp": rc.usedCraftAmp, "orderAmp": rc.usedOrderAmp, "cushionHabit": st.cushionHabit, "voiceCadence": st.voiceCadence, "repairThreshold": st.repairThreshold, "metaphorPull": st.metaphorPull };
          }
          function verifyCompiledBrick() {
            var f0 = { "frameTag": "ENV_PERSONA_FRAME", "step": 0, "dcCraftA": 0, "dcCraftB": 0, "dcOrderA": 0, "dcOrderB": 0, "ex1Code": 124522, "craftAmp": 18, "orderAmp": (-17), "cushionHabit": 2, "voiceCadence": (-1), "repairThreshold": (-1), "metaphorPull": (-1) };
            var cur = f0;
            var log = [];
            for (var t = 0; t < 64; t++) {
              cur = { "frameTag": "ENV_PERSONA_FRAME", "step": cur.step, "dcCraftA": cur.dcCraftA, "dcCraftB": cur.dcCraftB, "dcOrderA": cur.dcOrderA, "dcOrderB": cur.dcOrderB, "ex1Code": cur.ex1Code, "craftAmp": (((t & 1) === 0) ? 18 : (-18)), "orderAmp": (((t & 1) === 0) ? (-17) : 17), "cushionHabit": 2, "voiceCadence": (-1), "repairThreshold": (-1), "metaphorPull": (-1) };
              var nxt = stepEnvOrbitFwd(cur);
              cur = nxt.state;
              log.push(nxt.receipt);
              if (!(((Math.abs(cur.dcCraftA) <= 310) && (Math.abs(cur.dcCraftB) <= 204)))) return false;
              if (!(((Math.abs(cur.dcOrderA) <= 310) && (Math.abs(cur.dcOrderB) <= 204)))) return false;
            }
            for (var r = 63; r >= 0; r--) {
              cur = stepEnvOrbitRev({ "state": cur, "receipt": log[r] });
            }
            if (!(DQF.deepEq(cur, f0))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            EX1_ORBIT_BASE: EX1_ORBIT_BASE,
            stepEnvOrbitFwd: stepEnvOrbitFwd,
            stepEnvOrbitRev: stepEnvOrbitRev
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepEnvOrbitFwd,
            stepRev: stepEnvOrbitRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_env_persona);
    })();

    (function registerCartridgeScope_1() {
      var EX1_PRESETS = [
      {
            "id": "modular_fab_bench",
            "title": "Modular Fabrication & Diagnostic Bench (Quick-Disconnect + Scope/Drive + 2426 bps Headroom)",
            "label": "Modular Fabrication & Diagnostic Bench (Quick-Disconnect + Scope/Drive + 2426 bps Headroom)",
            "spec": {
                  "craftBias": 2,
                  "orderStyle": 2,
                  "cushionHabit": 2,
                  "voiceCadence": 1,
                  "repairThreshold": 2,
                  "metaphorPull": 1
            }
      },
      {
            "id": "turnkey_minimalist",
            "title": "Clean Turnkey Household (Zero Shop Jargon + Fast Assembly Swap + Crisp Direct Voice)",
            "label": "Clean Turnkey Household (Zero Shop Jargon + Fast Assembly Swap + Crisp Direct Voice)",
            "spec": {
                  "craftBias": 0,
                  "orderStyle": 3,
                  "cushionHabit": 1,
                  "voiceCadence": 0,
                  "repairThreshold": 0,
                  "metaphorPull": 0
            }
      },
      {
            "id": "field_rig_expedition",
            "title": "Mobile Field & Cargo Rig (High Spare Reserve + On-Hand Jury-Rig + Story Stride)",
            "label": "Mobile Field & Cargo Rig (High Spare Reserve + On-Hand Jury-Rig + Story Stride)",
            "spec": {
                  "craftBias": 2,
                  "orderStyle": 1,
                  "cushionHabit": 3,
                  "voiceCadence": 2,
                  "repairThreshold": 3,
                  "metaphorPull": 2
            }
      }
];
      var EX1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 122880, "max": 126975}, "craftBias": {"kind": "int", "min": 0, "max": 3}, "orderStyle": {"kind": "int", "min": 0, "max": 3}, "cushionHabit": {"kind": "int", "min": 0, "max": 3}, "voiceCadence": {"kind": "int", "min": 0, "max": 3}, "repairThreshold": {"kind": "int", "min": 0, "max": 3}, "metaphorPull": {"kind": "int", "min": 0, "max": 3}};
      var EX1_UI_SPEC = {
      "socketKind": "prose_shaper",
      "patchPrefix": "EX1",
      "controls": [
            {
                  "key": "craftBias",
                  "label": "Hands-On Depth",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Turnkey Outcome"
                        ],
                        [
                              1,
                              "1: Everyday DIY"
                        ],
                        [
                              2,
                              "2: Diagnostic Bench"
                        ],
                        [
                              3,
                              "3: Full Fabrication"
                        ]
                  ]
            },
            {
                  "key": "orderStyle",
                  "label": "Seam Modularity",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Ad-Hoc Direct"
                        ],
                        [
                              1,
                              "1: Grouped Zones"
                        ],
                        [
                              2,
                              "2: Quick-Disconnect"
                        ],
                        [
                              3,
                              "3: Indexed Datum"
                        ]
                  ]
            },
            {
                  "key": "cushionHabit",
                  "label": "Headroom Buffer",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: 4142 bps Redline"
                        ],
                        [
                              1,
                              "1: 3431 bps Cushion"
                        ],
                        [
                              2,
                              "2: 2426 bps Laminar"
                        ],
                        [
                              3,
                              "3: 1716 bps Pilot"
                        ]
                  ]
            },
            {
                  "key": "voiceCadence",
                  "label": "Native Cadence",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Shop-Floor Crisp"
                        ],
                        [
                              1,
                              "1: Balanced Builder"
                        ],
                        [
                              2,
                              "2: Step Walkthrough"
                        ],
                        [
                              3,
                              "3: Dry Understated"
                        ]
                  ]
            },
            {
                  "key": "repairThreshold",
                  "label": "Fix vs Swap Bias",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Clean Swap (T3)"
                        ],
                        [
                              1,
                              "1: Drop-In Adapter"
                        ],
                        [
                              2,
                              "2: Re-Pin & Bypass (T1)"
                        ],
                        [
                              3,
                              "3: Build & Invert (T0)"
                        ]
                  ]
            },
            {
                  "key": "metaphorPull",
                  "label": "Analogy Pull",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Cadence Only"
                        ],
                        [
                              1,
                              "1: Light Physical"
                        ],
                        [
                              2,
                              "2: Native Bench"
                        ],
                        [
                              3,
                              "3: Rich Analogies"
                        ]
                  ]
            }
      ],
      "title": "EX1 Environment Persona & On-Hand Solver"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.env_persona",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.s20_damper", "dqf.env_persona_orbit", "dqf.lattice_cover"],
        optional: ["dqf.variation_gravity", "dqf.domain_skin", "dqf.problem_solver"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit EX1 Environment Persona Brick (122880..126975): distills privacy-scrubbed workspace/home/yard/vehicle observations into reversible [S20]+u^8 behavioral habits, maps reachTier-0 nouns onto a 15-Op Native-Tongue overlay + VX1 cadence, and routes k<=3 on-hand tool coalitions via dqf.lattice_cover.",
          in: "12-bit EX1 spec { craftBias, orderStyle, cushionHabit, voiceCadence, repairThreshold, metaphorPull } or EX1XXXXXXXX patch hex",
          out: "Bijective EX1 code (122880..126975), 32/32 1-bit self-healing EX1XXXXXXXX patch hex, 15-Op Native-Tongue glosses & k<=3 on-hand coalition plan",
          rosettaRef: ["KERNEL", "L01", "L04", "L12_EXT_4BAND", "S20", "S23", "S38", "S47", "S72", "S74"],
          patch: {"prefix": "EX1", "base": 122880, "span": 4096, "fields": [["craftBias", 2], ["orderStyle", 2], ["cushionHabit", 2], ["voiceCadence", 2], ["repairThreshold", 2], ["metaphorPull", 2]]},
          guards: ["Scrub all proper-case names, digits, addresses, serials, and coordinates at ingress so zero PII enters local capability tables or EX1 wires (ESSENCE-01).", "Enforce disjoint EX1 122880..126975 XX1 keyway with 32/32 MSB-first 1-bit Chiral16 healing and RangeError/TypeError port firewalls (CLASS-34/35/39)."]
        },
        uiSpec: EX1_UI_SPEC,
        create: function (ports) {
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var z2Port = ports["z2.p0_quadrature"];
          var orbitPort = ports["dqf.env_persona_orbit"];
          var coverPort = ports["dqf.lattice_cover"];
          var _optRef_vxPort = null;
          function _getOpt_vxPort() {
            if (_optRef_vxPort !== null) return _optRef_vxPort;
            _optRef_vxPort = ports.optional("dqf.variation_gravity");
            return _optRef_vxPort;
          }
          var vxPort = {
            get: _getOpt_vxPort,
            get ops() { var p = _getOpt_vxPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_vxPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_vxPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_vxPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_vxPort(); return p ? p.stepRev : null; }
          };
          var _optRef_skinPort = null;
          function _getOpt_skinPort() {
            if (_optRef_skinPort !== null) return _optRef_skinPort;
            _optRef_skinPort = ports.optional("dqf.domain_skin");
            return _optRef_skinPort;
          }
          var skinPort = {
            get: _getOpt_skinPort,
            get ops() { var p = _getOpt_skinPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_skinPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_skinPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_skinPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_skinPort(); return p ? p.stepRev : null; }
          };
          var _optRef_solverPort = null;
          function _getOpt_solverPort() {
            if (_optRef_solverPort !== null) return _optRef_solverPort;
            _optRef_solverPort = ports.optional("dqf.problem_solver");
            return _optRef_solverPort;
          }
          var solverPort = {
            get: _getOpt_solverPort,
            get ops() { var p = _getOpt_solverPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_solverPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_solverPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_solverPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_solverPort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var ROSETTA_S47_CEIL4_53 = 562;
          function rosettaEllipticSim2Bps(a1In, b1In, a2In, b2In) {
            var a1 = Math.trunc(a1In || 0), b1 = Math.trunc(b1In || 0);
            var a2 = Math.trunc(a2In || 0), b2 = Math.trunc(b2In || 0);
            if ((a1 === 0 && b1 === 0) || (a2 === 0 && b2 === 0)) return 0;
            while ((a1 % 2 === 0) && (b1 % 2 === 0)) { a1 = a1 / 2; b1 = b1 / 2; }
            while ((a2 % 2 === 0) && (b2 % 2 === 0)) { a2 = a2 / 2; b2 = b2 / 2; }
            while (Math.abs(a1) > 562 || Math.abs(b1) > 562) { a1 = floorShr1(a1); b1 = floorShr1(b1); }
            while (Math.abs(a2) > 562 || Math.abs(b2) > 562) { a2 = floorShr1(a2); b2 = floorShr1(b2); }
            var e1 = a1 * a1 + 2 * b1 * b1;
            var e2 = a2 * a2 + 2 * b2 * b2;
            if (e1 <= 0 || e2 <= 0) return 0;
            var ep = a1 * a2 + 2 * b1 * b2;
            return cleanZero(Math.floor((10000 * ep * ep) / (e1 * e2)));
          }
          /* Rosetta clause bound: S74.BalancedP0P6_Coalition */
          var MAX_CAP_MASK10 = 1023;
          var L01_REACH_WEIGHTS = [5858, 2426, 711];
          var L01_SETUP_COSTS = [711, 2426, 5858];
          var CUSHION_SETPOINTS_BPS = [4142, 3431, 2426, 1716];
          var CAP_GATE_LABELS_10 = ["G1:Power/Feed", "G2:Modular-Splice", "G3:Datum/Ground", "G4:Frame/Torque", "G5:Relief/Vent", "G6:Diag/Inspect", "G7:Drive/Control", "G8:Cargo/Transit", "G9:Weather/Seal", "G10:Spare/Buffer"];
          var PROBLEM_CUE_MASKS = {"power": 1, "feed": 1, "cord": 1, "supply": 1, "voltage": 1, "current": 1, "splice": 2, "connect": 2, "connector": 2, "junction": 2, "terminal": 2, "plug": 2, "ground": 4, "corridor": 4, "trench": 4, "bedplate": 4, "yard": 4, "sprinkler": 4, "weld": 8, "bracket": 8, "torque": 8, "gear": 8, "jam": 8, "mount": 8, "frame": 8, "vent": 16, "drain": 16, "bleed": 16, "heat": 16, "thermal": 16, "pressure": 16, "exhaust": 16, "inspect": 32, "probe": 32, "scope": 32, "measure": 32, "intermittent": 32, "fault": 32, "motor": 64, "stepper": 64, "drive": 64, "speed": 64, "frequency": 64, "servo": 64, "haul": 128, "hitch": 128, "cargo": 128, "camper": 128, "driveway": 128, "mobile": 128, "rain": 256, "weather": 256, "outdoor": 256, "exposed": 256, "seal": 256, "breaker": 256, "spare": 512, "backup": 512, "reserve": 512, "storage": 512, "buffer": 512};
          var DEFAULT_NATIVE_OPS_15 = {"1": "ground-corridor", "2": "layout-grid", "3": "bench-anchor", "4": "quick-adapter", "5": "load-climb", "6": "line-noise", "7": "feed-line", "8": "safety-breaker", "9": "junction-gate", "10": "relief-drain", "11": "LOCK-IN", "12": "STEP-UP", "13": "ROUTE", "14": "PROBE-CHECK", "15": "ISOLATE-VENT"};
          var S74_ASSET_COORDS_6 = [[17, 12], [24, 17], [3, 2], [4, 3], [7, 5], [10, 7]];
          var rawEX1Codec = DQF.createXx1Codec({
            prefix: "EX1",
            base: 122880,
            span: 4096,
            xorMask16: 58737,
            fields: [["craftBias", 2], ["orderStyle", 2], ["cushionHabit", 2], ["voiceCadence", 2], ["repairThreshold", 2], ["metaphorPull", 2]],
            defaults: {"craftBias": 2, "orderStyle": 2, "cushionHabit": 2, "voiceCadence": 1, "repairThreshold": 2, "metaphorPull": 1},
            presets: EX1_PRESETS
          });
          function encodeEX1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "EX1.encode");
              if (n < 122880 || n > 126975) {
                throw new RangeError("EX1.encode: code " + n + " outside [122880..126975] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawEX1Codec.encode(EX1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("EX1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.env_persona", input, "EX1_SPEC", EX1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawEX1Codec.encode(input);
          }
          function unpackAndHealEX1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("EX1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "EX1" || trimmed.length !== 11) {
              throw new RangeError("EX1.unpackAndHealPatchHex: invalid EX1 prefix or frame length (CLASS-35/39).");
            }
            return rawEX1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeEX1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealEX1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "EX1.decode");
            if (c < 122880 || c > 126975) {
              throw new RangeError("EX1.decode: code " + c + " outside [122880..126975] (CLASS-35).");
            }
            return rawEX1Codec.decode(c);
          }
          function packEX1HexStrict(specOrCode) {
            return rawEX1Codec.packPatchHex(encodeEX1Strict(specOrCode));
          }
          function encodeEx12(specOrCode) {
            /* @dqf:L375 [= MESH] */
            return encodeEX1Strict(specOrCode);
          }
          function decodeEx12(codeOrHex) {
            /* @dqf:L379 [= MESH] */
            var d = decodeEX1Strict(codeOrHex);
            return { "code": d.code, "craftBias": d.craftBias, "orderStyle": d.orderStyle, "cushionHabit": d.cushionHabit, "voiceCadence": d.voiceCadence, "repairThreshold": d.repairThreshold, "metaphorPull": d.metaphorPull, "targetCushionBps": CUSHION_SETPOINTS_BPS[d.cushionHabit] };
          }
          function scrubAssetStem(rawStemIn) {
            /* @dqf:L395 [= MESH] */
            if (((typeof (rawStemIn)) !== "string")) {
              return "";
            }
            var s = rawStemIn.trim();
            if (((s.length < 3) || (s.length > 28))) {
              return "";
            }
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || (cc === 36)) || (cc === 64)) || (cc === 35))) {
                return "";
              }
              if ((((cc >= 97) && (cc <= 122)) || (cc === 45))) {
                out = (out + s.charAt(i));
              } else if (((cc === 32) || (cc === 95))) {
                out = (out + "-");
              } else {
                return "";
              }
            }
            if (((out.charAt(0) === "-") || (out.charAt((out.length - 1)) === "-"))) {
              return "";
            }
            return out;
          }
          function harvestObservations(obsListIn, optPrevFrame) {
            /* @dqf:L425 [= MESH] */
            var rawObs = (Array.isArray(obsListIn) ? obsListIn : []);
            var inventory = [];
            var opBestStem = Object.create(null);
            var opBestWeight = Object.create(null);
            var fencedDropped = 0;
            var totalWeight = 0;
            var fabWeight = 0;
            var modWeight = 0;
            var spareWeight = 0;
            var unionCapMask = 0;
            for (var i = 0; i < rawObs.length; i++) {
              var item = (rawObs[i] || {});
              var cleanStem = scrubAssetStem((item.stem || ""));
              if ((!cleanStem)) {
                fencedDropped = (fencedDropped + 1);
                continue;
              }
              var tier = clampIntV3(cleanZero(Math.trunc(((item.reachTier === undefined) ? 1 : item.reachTier))), 0, 2);
              var wL01 = L01_REACH_WEIGHTS[tier];
              var costL01 = L01_SETUP_COSTS[tier];
              var opId = clampIntV3(cleanZero(Math.trunc((item.op || 3))), 1, 15);
              var subIdx = clampIntV3(cleanZero(Math.trunc((item.subRole || 0))), 0, 7);
              var cMask = (cleanZero(Math.trunc((item.capMask || 0))) & MAX_CAP_MASK10);
              var isMod = (item.modularFlag ? 1 : 0);
              totalWeight = (totalWeight + wL01);
              if (((cMask & 104) !== 0)) {
                fabWeight = (fabWeight + wL01);
              }
              if (((isMod === 1) || ((cMask & 262) !== 0))) {
                modWeight = (modWeight + wL01);
              }
              if ((((cMask & 640) !== 0) || (tier === 2))) {
                spareWeight = (spareWeight + wL01);
              }
              unionCapMask = (unionCapMask | cMask);
              if (((tier <= 1) && (wL01 > (opBestWeight[opId] || 0)))) {
                opBestWeight[opId] = wL01;
                opBestStem[opId] = cleanStem;
              }
              var s74Idx = ((((opId + tier) % 3) * 2) + ((isMod === 1) ? 0 : 1));
              var coord = S74_ASSET_COORDS_6[s74Idx];
              inventory.push({ "id": cleanStem, "op": opId, "subRole": subIdx, "a": coord[0], "b": coord[1], "mask": cMask, "reachTier": tier, "cost": costL01 });
            }
            var safeDen = Math.max(1, totalWeight);
            var craftAmp = clampIntV3((truncDivV3((fabWeight * 36), safeDen) - 10), (-20), 20);
            var orderAmp = clampIntV3((truncDivV3((modWeight * 32), safeDen) - 10), (-20), 20);
            var cushDial = clampIntV3(truncDivV3((spareWeight * 6), safeDen), 0, 3);
            var baseF = ((optPrevFrame && (optPrevFrame.frameTag === "ENV_PERSONA_FRAME")) ? optPrevFrame : orbitPort.datum());
            var stepped = orbitPort.stepFwd({ "frameTag": "ENV_PERSONA_FRAME", "step": baseF.step, "dcCraftA": baseF.dcCraftA, "dcCraftB": baseF.dcCraftB, "dcOrderA": baseF.dcOrderA, "dcOrderB": baseF.dcOrderB, "ex1Code": baseF.ex1Code, "craftAmp": craftAmp, "orderAmp": orderAmp, "cushionHabit": cushDial, "voiceCadence": (-1), "repairThreshold": (-1), "metaphorPull": (-1) });
            return { "state": stepped.state, "receipt": stepped.receipt, "ex1Code": stepped.state.ex1Code, "ex1Hex": packEX1HexStrict(stepped.state.ex1Code), "unionCapMask": unionCapMask, "fencedDropped": fencedDropped, "nativeOpGloss": opBestStem, "inventory": inventory };
          }
          function deriveVx1Spec(ex1In) {
            /* @dqf:L517 [= MESH] */
            var d = (((ex1In === undefined) || (ex1In === null)) ? decodeEx12(encodeEX1Strict({})) : ((((typeof (ex1In)) === "string") || ((typeof (ex1In)) === "number")) ? decodeEx12(ex1In) : decodeEx12(encodeEX1Strict(ex1In))));
            var cadMap = [3, 1, 7, 0];
            var freeMap = [1, 2, 2, 1];
            var rub = ((d.metaphorPull === 0) ? 2 : ((d.craftBias >= 2) ? 1 : 2));
            var spec = { "freedomLevel": freeMap[d.voiceCadence], "gravityPull": clampIntV3((1 + cleanZero(Math.trunc((d.orderStyle) / 2))), 1, 3), "cadenceMode": cadMap[d.voiceCadence], "rubGuard": rub, "delayEcho": ((d.orderStyle >= 2) ? 1 : 0), "limiterLook": 1 };
            var vxOps = vxPort.ops;
            var code12 = ((vxOps && ((typeof (vxOps.encodeVx12)) === "function")) ? vxOps.encodeVx12(spec) : 43802);
            return { "spec": spec, "vxCode12": code12 };
          }
          function translateInNativeTongue(opsArr, ex1In, optNativeGlossMap) {
            /* @dqf:L537 [= MESH] */
            var d = (((ex1In === undefined) || (ex1In === null)) ? decodeEx12(encodeEX1Strict({})) : ((((typeof (ex1In)) === "string") || ((typeof (ex1In)) === "number")) ? decodeEx12(ex1In) : decodeEx12(encodeEX1Strict(ex1In))));
            var ops = (Array.isArray(opsArr) ? opsArr : []);
            var customMap = (optNativeGlossMap || {});
            var skOps = skinPort.ops;
            var baseSkin = ((d.craftBias >= 2) ? "mech" : "simple");
            var out = [];
            for (var i = 0; i < ops.length; i++) {
              var opId = clampIntV3(cleanZero(Math.trunc((ops[i] || 3))), 1, 15);
              var useCustom = (((d.metaphorPull >= 1) && Object.prototype.hasOwnProperty.call(customMap, opId)) && customMap[opId]);
              var tok = "";
              if (useCustom) {
                tok = (("[" + String(customMap[opId])) + "]");
              } else if (((d.metaphorPull >= 2) && DEFAULT_NATIVE_OPS_15[opId])) {
                tok = ((opId >= 11) ? DEFAULT_NATIVE_OPS_15[opId] : (("[" + DEFAULT_NATIVE_OPS_15[opId]) + "]"));
              } else if ((skOps && ((typeof (skOps.opLabel)) === "function"))) {
                var lbl = skOps.opLabel(opId, ((d.metaphorPull === 0) ? "simple" : baseSkin));
                tok = ((opId >= 11) ? lbl.toUpperCase() : (("[" + lbl) + "]"));
              } else {
                tok = (DEFAULT_NATIVE_OPS_15[opId] || "anchor");
              }
              out.push(tok);
            }
            return out.join(" ");
          }
          function inferTargetCapMask(problemText) {
            /* @dqf:L565 [= MESH] */
            var low = String((problemText || "")).toLowerCase();
            var mask = 0;
            var n = low.length;
            var i = 0;
            var _wbCap_1 = 65536, _wbCnt_1 = 0;
            while ((i < n)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.env_persona: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var cc = low.charCodeAt(i);
              if ((((cc >= 97) && (cc <= 122)) || (cc === 45))) {
                var s0 = i;
                var _wbCap_2 = 256, _wbCnt_2 = 0;
                while (((i < n) && (((low.charCodeAt(i) >= 97) && (low.charCodeAt(i) <= 122)) || (low.charCodeAt(i) === 45)))) {
                  if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.env_persona: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                  i = (i + 1);
                }
                var w = low.slice(s0, i);
                if (Object.prototype.hasOwnProperty.call(PROBLEM_CUE_MASKS, w)) {
                  mask = (mask | PROBLEM_CUE_MASKS[w]);
                }
              } else {
                i = (i + 1);
              }
            }
            return ((mask > 0) ? mask : 7);
          }
          function solveWithEnvironment(problemText, ex1In, inventoryIn) {
            /* @dqf:L590 [? DAMPER] */
            var d = (((ex1In === undefined) || (ex1In === null)) ? decodeEx12(encodeEX1Strict({})) : ((((typeof (ex1In)) === "string") || ((typeof (ex1In)) === "number")) ? decodeEx12(ex1In) : decodeEx12(encodeEX1Strict(ex1In))));
            var inv = (Array.isArray(inventoryIn) ? inventoryIn : []);
            var targetMask = inferTargetCapMask(problemText);
            var availMask = 0;
            for (var i = 0; i < inv.length; i++) {
              if ((inv[i] && (inv[i].mask > 0))) {
                availMask = (availMask | (cleanZero(Math.trunc(inv[i].mask)) & MAX_CAP_MASK10));
              }
            }
            var coveredMask = (targetMask & availMask);
            var missingMask = (targetMask & (MAX_CAP_MASK10 ^ availMask));
            var coverOps = coverPort.ops;
            var coalition = null;
            if (((coveredMask > 0) && (inv.length > 0))) {
              var rankMode = ((d.orderStyle >= 2) ? "rosetta" : "cost");
              var covRes = coverOps.solveBitmaskCover({ "targetMask": coveredMask, "candidates": inv, "maxK": 3, "rankMode": rankMode });
              if ((covRes.solutions.length > 0)) {
                coalition = covRes.solutions[0];
              }
            }
            var slvOps = solverPort.ops;
            var skinChoice = ((d.craftBias >= 2) ? "mech" : "simple");
            var baseSolve = ((slvOps && ((typeof (slvOps.solve)) === "function")) ? slvOps.solve(problemText, { "skin": skinChoice }) : { "recommendedGate": "T1", "beforeBps": 4800, "afterBps": 2400 });
            var recGate = baseSolve.recommendedGate;
            if (((((missingMask === 0) && coalition) && (d.repairThreshold >= 2)) && (recGate === "T3"))) {
              recGate = "T1";
            } else if (((d.repairThreshold === 0) && (missingMask !== 0))) {
              recGate = "T3";
            }
            var missingLabels = [];
            for (var b = 0; b < 10; b++) {
              if (((missingMask & (((1) | 0) << (b))) !== 0)) {
                missingLabels.push(CAP_GATE_LABELS_10[b]);
              }
            }
            return { "ex1Code": d.code, "ex1Hex": packEX1HexStrict(d.code), "targetCushionBps": d.targetCushionBps, "targetMask": targetMask, "coveredFull": ((missingMask === 0) && (coalition !== null)), "missingMask": missingMask, "missingGates": missingLabels, "onHandCoalition": (coalition ? coalition.ids : []), "coalitionStraddle": Boolean((coalition && coalition.straddle)), "recommendedGate": recGate, "baseAudit": baseSolve };
          }
          function verifyCompiledBrick() {
            if (!rawEX1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeEX1Strict(126976); },
              function () { decodeEX1Strict((122880 * 2 + 1) / 2); },
              function () { decodeEX1Strict(-1 * 0); },
              function () { unpackAndHealEX1Strict("ZZ900000000"); },
              function () { encodeEX1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            for (var c = 122880; c < 126976; c++) {
              var dec = decodeEX1Strict(c);
              if (!(((dec.code === c) && (encodeEX1Strict(dec) === c)))) return false;
            }
            var refCode = encodeEX1Strict({});
            if (!((refCode === 124522))) return false;
            var refHex = packEX1HexStrict(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = (parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw4);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("EX1" + mut[0].toString(16).toUpperCase().padStart(2, "0")) + mut[1].toString(16).toUpperCase().padStart(2, "0")) + mut[2].toString(16).toUpperCase().padStart(2, "0")) + mut[3].toString(16).toUpperCase().padStart(2, "0"));
              var healed = unpackAndHealEX1Strict(badHex);
              if (!((healed.code === refCode))) return false;
            }
            if (!((scrubAssetStem("BryansAddress123") === ""))) return false;
            if (!((scrubAssetStem("Plate-7JQX99") === ""))) return false;
            if (!((scrubAssetStem("locking-cord") === "locking-cord"))) return false;
            if (!((scrubAssetStem("lever_nut") === "lever-nut"))) return false;
            var harv = harvestObservations([{ "stem": "Plate-8821", "op": 3, "capMask": 1, "reachTier": 0 }, { "stem": "locking-cord", "op": 7, "subRole": 2, "capMask": 1, "reachTier": 0, "modularFlag": 1 }, { "stem": "lever-nut", "op": 9, "subRole": 1, "capMask": 258, "reachTier": 0, "modularFlag": 1 }, { "stem": "ground-bar", "op": 1, "subRole": 0, "capMask": 4, "reachTier": 1, "modularFlag": 1 }, { "stem": "buried-cord", "op": 7, "subRole": 2, "capMask": 1, "reachTier": 2, "modularFlag": 0 }]);
            if (!(((harv.fencedDropped === 1) && (harv.inventory.length === 4)))) return false;
            var plan = solveWithEnvironment("Temporary outdoor power feed trips breaker when rain hits exposed splice without ground.", harv.ex1Code, harv.inventory);
            if (!((((plan.coveredFull && (plan.onHandCoalition.length === 3)) && (plan.onHandCoalition.indexOf("locking-cord") >= 0)) && (plan.onHandCoalition.indexOf("buried-cord") < 0)))) return false;
            var gloss = translateInNativeTongue([7, 9, 1, 14], harv.ex1Code, harv.nativeOpGloss);
            if (!(((gloss.indexOf("[locking-cord]") >= 0) && (gloss.indexOf("[lever-nut]") >= 0)))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            MAX_CAP_MASK10: MAX_CAP_MASK10,
            CAP_GATE_LABELS_10: CAP_GATE_LABELS_10,
            EX1_BASE: 122880,
            EX1_SPAN: 4096,
            DATUM_CODE: encodeEX1Strict(EX1_PRESETS[0].spec),
            PRESETS: EX1_PRESETS,
            packPatchHex: packEX1HexStrict,
            unpackAndHealPatchHex: unpackAndHealEX1Strict,
            getPresetById: rawEX1Codec.getPresetById,
            EX_PRESETS_3: EX1_PRESETS,
            encodeEx12: encodeEx12,
            decodeEx12: decodeEx12,
            scrubAssetStem: scrubAssetStem,
            harvestObservations: harvestObservations,
            deriveVx1Spec: deriveVx1Spec,
            translateInNativeTongue: translateInNativeTongue,
            inferTargetCapMask: inferTargetCapMask,
            solveWithEnvironment: solveWithEnvironment
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: function () { return encodeEX1Strict(EX1_PRESETS[0].spec); },
            encode: encodeEX1Strict,
            decode: decodeEX1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_env_persona);
    })();

    return DQF;
  }

  install_env_persona._dqfInstallId = "install_env_persona";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_env_persona);
  }
  if (root && root.DQF) {
    root.DQF.install_env_persona = install_env_persona;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_env_persona: install_env_persona };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
