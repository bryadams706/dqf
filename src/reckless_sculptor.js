/* @dqf-generated-from src/dqf/reckless_sculptor.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/reckless_sculptor.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/reckless_sculptor.cart.dqf
 * Bricks (2): dqf.reckless_sculptor_orbit, dqf.reckless_sculptor
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_reckless_sculptor(DQF) {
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
        id: "dqf.reckless_sculptor_orbit",
        kind: "stepper",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        pins: { in: "reckless_sculpt_frame", out: "reckless_sculpt_frame" },
        doc: {
          summary: "Reversible 2-stage Keystone-Lock & [S19] 7/12 Damped-I Sculptor stepper: pins an immutable reckless spark slot while chiseling surrounding 3-bit slot nibbles toward quarter-wave bridge targets with pure XOR/delta 0-LSB receipts.",
          in: "RECKLESS_SCULPT_FRAME { frameTag: 'RECKLESS_SCULPT_FRAME', stage, relaxI, rx1Code, keystoneSlot, slotCount, picksPacked, bridgePacked, rubMask8 }",
          out: "{ state: RECKLESS_SCULPT_FRAME, receipt: RECKLESS_SCULPT_RECEIPT } where stepRev(stepFwd(x)) === x to 0 LSB with pure state-coupled delta/XOR receipts",
          rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S19", "S20", "S38"],
          guards: ["Never mutate the locked keystoneSlot during stage 0..2 sculpting passes; only surrounding unlocked slots chisel toward bridgePacked (ROSETTA-FIRST).", "Emit pure transition delta receipts { dStage, dRelax, xorPacked, xorRub8 } with zero full-state snapshots and strict ASSERT_PORT RangeError/TypeError boundaries (CLASS-21 / CLASS-39)."]
        },
        datum: function () { return {"frameTag": "RECKLESS_SCULPT_FRAME", "stage": 0, "relaxI": 2400, "rx1Code": 129447, "keystoneSlot": 0, "slotCount": 3, "picksPacked": 1, "bridgePacked": 73, "rubMask8": 6}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var RX1_ORBIT_BASE = 126976;
          var RX1_ORBIT_LIMIT = 131071;
          var SCHEMA_RECKLESS_SCULPT_FRAME = {"stage": {"kind": "int", "min": 0, "max": 3, "required": true}, "relaxI": {"kind": "int", "min": 1, "max": 4800, "required": true}, "rx1Code": {"kind": "int", "min": 126976, "max": 131071, "required": true}, "keystoneSlot": {"kind": "int", "min": -1, "max": 7, "required": true}, "slotCount": {"kind": "int", "min": 1, "max": 8, "required": true}, "picksPacked": {"kind": "int", "min": 0, "max": 16777215, "required": true}, "bridgePacked": {"kind": "int", "min": 0, "max": 16777215, "required": true}, "rubMask8": {"kind": "int", "min": 0, "max": 255, "required": true}};
          var SCHEMA_RECKLESS_SCULPT_RECEIPT = {"dStage": {"kind": "int", "min": 0, "max": 1, "required": true}, "dRelax": {"kind": "int", "min": 0, "max": 4800, "required": true}, "xorPacked": {"kind": "int", "min": 0, "max": 16777215, "required": true}, "xorRub8": {"kind": "int", "min": 0, "max": 255, "required": true}};
          function stepRecklessSculptFwd(frameIn) {
            /* @dqf:L67 [? DAMPER] */
            assertOrbitalPort("dqf.reckless_sculptor_orbit", frameIn, "RECKLESS_SCULPT_FRAME", SCHEMA_RECKLESS_SCULPT_FRAME);
            var f = frameIn;
            if ((f.keystoneSlot >= f.slotCount)) {
              throw new RangeError("dqf.reckless_sculptor_orbit.stepFwd: keystoneSlot exceeds slotCount.");
            }
            if ((f.stage >= 3)) {
              return { "state": { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": f.stage, "relaxI": f.relaxI, "rx1Code": f.rx1Code, "keystoneSlot": f.keystoneSlot, "slotCount": f.slotCount, "picksPacked": f.picksPacked, "bridgePacked": f.bridgePacked, "rubMask8": f.rubMask8 }, "receipt": { "frameTag": "RECKLESS_SCULPT_RECEIPT", "dStage": 0, "dRelax": 0, "xorPacked": 0, "xorRub8": 0 } };
            }
            var nextRelax = Math.max(1, cleanZero(Math.trunc(((7 * f.relaxI)) / 12)));
            var dRelax = cleanZero((f.relaxI - nextRelax));
            var off12 = (f.rx1Code - RX1_ORBIT_BASE);
            var bridgePull = ((((off12) >>> 0) >>> (6)) & 3);
            var nextPicks = f.picksPacked;
            var nextRub = f.rubMask8;
            for (var s = 0; s < f.slotCount; s++) {
              var bitS = (((1) | 0) << (s));
              if ((s === f.keystoneSlot)) {
                nextRub = (nextRub & (255 ^ bitS));
                continue;
              }
              var shift3 = (s * 3);
              var curNib = ((((nextPicks) >>> 0) >>> (shift3)) & 7);
              var brNib = ((((f.bridgePacked) >>> 0) >>> (shift3)) & 7);
              var hasRub = ((nextRub & bitS) !== 0);
              var doChisel = false;
              if ((f.stage === 0)) {
                doChisel = ((hasRub && ((s & 1) === 1)) || ((((!hasRub) && (bridgePull >= 3)) && (curNib !== brNib)) && ((s & 1) === 1)));
              } else if ((f.stage === 1)) {
                doChisel = (hasRub || ((bridgePull >= 2) && (curNib !== brNib)));
              } else {
                doChisel = (hasRub || ((bridgePull >= 1) && (curNib !== brNib)));
              }
              if (doChisel) {
                var clrMask = (16777215 ^ (((7) | 0) << (shift3)));
                nextPicks = ((nextPicks & clrMask) | (((brNib) | 0) << (shift3)));
                nextRub = (nextRub & (255 ^ bitS));
              }
            }
            return { "state": { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": cleanZero((f.stage + 1)), "relaxI": nextRelax, "rx1Code": f.rx1Code, "keystoneSlot": f.keystoneSlot, "slotCount": f.slotCount, "picksPacked": nextPicks, "bridgePacked": f.bridgePacked, "rubMask8": nextRub }, "receipt": { "frameTag": "RECKLESS_SCULPT_RECEIPT", "dStage": 1, "dRelax": dRelax, "xorPacked": cleanZero(((f.picksPacked ^ nextPicks) & 16777215)), "xorRub8": cleanZero(((f.rubMask8 ^ nextRub) & 255)) } };
          }
          function stepRecklessSculptRev(bundleIn) {
            /* @dqf:L152 [% LEVER] */
            if (((((!bundleIn) || ((typeof (bundleIn)) !== "object")) || (!bundleIn.state)) || (!bundleIn.receipt))) {
              throw new TypeError("dqf.reckless_sculptor_orbit.stepRev expects { state, receipt }.");
            }
            assertOrbitalPort("dqf.reckless_sculptor_orbit", bundleIn.state, "RECKLESS_SCULPT_FRAME", SCHEMA_RECKLESS_SCULPT_FRAME);
            assertOrbitalPort("dqf.reckless_sculptor_orbit", bundleIn.receipt, "RECKLESS_SCULPT_RECEIPT", SCHEMA_RECKLESS_SCULPT_RECEIPT);
            var st = bundleIn.state;
            var rc = bundleIn.receipt;
            if ((st.stage < rc.dStage)) {
              throw new RangeError("dqf.reckless_sculptor_orbit.stepRev: stage underflow below datum 0.");
            }
            var prevRelax = cleanZero((st.relaxI + rc.dRelax));
            if (((prevRelax < 1) || (prevRelax > 4800))) {
              throw new RangeError("dqf.reckless_sculptor_orbit.stepRev: reconstructed relaxI out of [1..4800].");
            }
            return { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": cleanZero((st.stage - rc.dStage)), "relaxI": prevRelax, "rx1Code": st.rx1Code, "keystoneSlot": st.keystoneSlot, "slotCount": st.slotCount, "picksPacked": cleanZero(((st.picksPacked ^ rc.xorPacked) & 16777215)), "bridgePacked": st.bridgePacked, "rubMask8": cleanZero(((st.rubMask8 ^ rc.xorRub8) & 255)) };
          }
          function verifyCompiledBrick() {
            var f0 = { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": 0, "relaxI": 2400, "rx1Code": 129447, "keystoneSlot": 0, "slotCount": 3, "picksPacked": 1, "bridgePacked": 73, "rubMask8": 6 };
            var s1 = stepRecklessSculptFwd(f0);
            if (!(((((s1.state.stage === 1) && (s1.state.relaxI === 1400)) && (s1.state.picksPacked === 9)) && (s1.state.rubMask8 === 4)))) return false;
            var s2 = stepRecklessSculptFwd(s1.state);
            if (!(((((s2.state.stage === 2) && (s2.state.relaxI === 816)) && (s2.state.picksPacked === 73)) && (s2.state.rubMask8 === 0)))) return false;
            var r1 = stepRecklessSculptRev({ "state": s2.state, "receipt": s2.receipt });
            if (!(DQF.deepEq(r1, s1.state))) return false;
            var r0 = stepRecklessSculptRev({ "state": r1, "receipt": s1.receipt });
            if (!(DQF.deepEq(r0, f0))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            RX1_ORBIT_BASE: RX1_ORBIT_BASE,
            stepRecklessSculptFwd: stepRecklessSculptFwd,
            stepRecklessSculptRev: stepRecklessSculptRev
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepRecklessSculptFwd,
            stepRev: stepRecklessSculptRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_reckless_sculptor);
    })();

    (function registerCartridgeScope_1() {
      var RX1_PRESETS = [
      {
            "id": "reckless_keystone_bridge",
            "title": "Reckless Spark + Peak Keystone Lock + 2-Pass Quarter-Wave Sculpt (Default)",
            "label": "Reckless Spark + Peak Keystone Lock + 2-Pass Quarter-Wave Sculpt (Default)",
            "spec": {
                  "recklessHeat": 3,
                  "keystoneMode": 1,
                  "sculptDepth": 2,
                  "bridgePull": 2,
                  "gritFloor": 1,
                  "antiCliche": 2
            }
      },
      {
            "id": "crafty_pedal_snap",
            "title": "Crafty #@(0, 0) Pedal Snap + Tight Voice-Led Return + Live Grit",
            "label": "Crafty #@(0, 0) Pedal Snap + Tight Voice-Led Return + Live Grit",
            "spec": {
                  "recklessHeat": 2,
                  "keystoneMode": 2,
                  "sculptDepth": 2,
                  "bridgePull": 2,
                  "gritFloor": 2,
                  "antiCliche": 1
            }
      },
      {
            "id": "cathedral_seam_weld",
            "title": "Full 3-Pass Quarter-Wave Seam Weld + Mid-Arch Keystone Pivot",
            "label": "Full 3-Pass Quarter-Wave Seam Weld + Mid-Arch Keystone Pivot",
            "spec": {
                  "recklessHeat": 2,
                  "keystoneMode": 3,
                  "sculptDepth": 3,
                  "bridgePull": 3,
                  "gritFloor": 0,
                  "antiCliche": 1
            }
      },
      {
            "id": "raw_garage_lightning",
            "title": "Uncut 1-Pass Garage Ignition + Opening Riff Lock",
            "label": "Uncut 1-Pass Garage Ignition + Opening Riff Lock",
            "spec": {
                  "recklessHeat": 3,
                  "keystoneMode": 0,
                  "sculptDepth": 1,
                  "bridgePull": 1,
                  "gritFloor": 3,
                  "antiCliche": 3
            }
      }
];
      var RX1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 126976, "max": 131071}, "recklessHeat": {"kind": "int", "min": 0, "max": 3}, "keystoneMode": {"kind": "int", "min": 0, "max": 3}, "sculptDepth": {"kind": "int", "min": 0, "max": 3}, "bridgePull": {"kind": "int", "min": 0, "max": 3}, "gritFloor": {"kind": "int", "min": 0, "max": 3}, "antiCliche": {"kind": "int", "min": 0, "max": 3}};
      var RX1_UI_SPEC = {
      "socketKind": "prose_shaper",
      "patchPrefix": "RX1",
      "controls": [
            {
                  "key": "recklessHeat",
                  "label": "Ignition Heat",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 3,
                  "options": [
                        [
                              0,
                              "0: Safe Greedy"
                        ],
                        [
                              1,
                              "1: Warm Explore"
                        ],
                        [
                              2,
                              "2: Bold Tail"
                        ],
                        [
                              3,
                              "3: Full Reckless Spark"
                        ]
                  ]
            },
            {
                  "key": "keystoneMode",
                  "label": "Keystone Lock",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Opening Anchor"
                        ],
                        [
                              1,
                              "1: Peak Spark Lock"
                        ],
                        [
                              2,
                              "2: Cadence Landing"
                        ],
                        [
                              3,
                              "3: Mid-Arch Pivot"
                        ]
                  ]
            },
            {
                  "key": "sculptDepth",
                  "label": "Chisel Passes",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Raw Draft (0 Pass)"
                        ],
                        [
                              1,
                              "1: Coarse Chisel (1 Pass)"
                        ],
                        [
                              2,
                              "2: Bridge Sculpt (2 Pass)"
                        ],
                        [
                              3,
                              "3: Full Polish (3 Pass)"
                        ]
                  ]
            },
            {
                  "key": "bridgePull",
                  "label": "Quarter-Wave Pull",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Hard Cut"
                        ],
                        [
                              1,
                              "1: Rub Only"
                        ],
                        [
                              2,
                              "2: Quarter-Wave Bridge"
                        ],
                        [
                              3,
                              "3: Full Seam Weld"
                        ]
                  ]
            },
            {
                  "key": "gritFloor",
                  "label": "Grit Preserve",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Clean Studio"
                        ],
                        [
                              1,
                              "1: Keep 711 bps Bite"
                        ],
                        [
                              2,
                              "2: Raw Live Edge"
                        ],
                        [
                              3,
                              "3: Uncut Garage"
                        ]
                  ]
            },
            {
                  "key": "antiCliche",
                  "label": "Anti-Cliche Veto",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Off"
                        ],
                        [
                              1,
                              "1: Mild Tail Boost"
                        ],
                        [
                              2,
                              "2: Veto Top-1 Safe Pick"
                        ],
                        [
                              3,
                              "3: Wild Underdog"
                        ]
                  ]
            }
      ],
      "title": "RX1 Reckless Ignition & Keystone Sculptor"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.reckless_sculptor",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.reckless_sculptor_orbit"],
        optional: ["dqf.variation_gravity"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit RX1 Reckless Ignition, Keystone Sculptor, Two-Sided Quarter-Wave Bridge & #@(0, 0) Crafty Snap Cartridge (126976..131071): separates high-heat generative spark ignition from [S19] 7/12 keystone-locked chiseling, enforces [L12] two-sided ingress+egress impedance bridges, and scores datum-locked musical tension snaps.",
          in: "12-bit RX1 spec { recklessHeat, keystoneMode, sculptDepth, bridgePull, gritFloor, antiCliche } or RX1XXXXXXXX patch hex",
          out: "Bijective RX1 code (126976..131071), 32/32 1-bit self-healing RX1XXXXXXXX patch hex, reversible sculpt trajectories, quarter-wave bridge audits & crafty-snap scores",
          rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S17", "S19", "S23", "S38"],
          patch: {"prefix": "RX1", "base": 126976, "span": 4096, "fields": [["recklessHeat", 2], ["keystoneMode", 2], ["sculptDepth", 2], ["bridgePull", 2], ["gritFloor", 2], ["antiCliche", 2]]},
          guards: ["Evaluate BOTH ingress (Z_home -> Z_wild) and egress (Z_wild -> Z_return) reflection ratios against [L12] 3431/4142 bps cushions before admitting an excursion (ROSETTA-FIRST).", "Veto any outside melodic note whose resolution shifts the home #@(0, 0) datum, exceeds the Tick-3 3-hop watchdog, or jumps > 2450 cent-tenths in a panic bailout leap (CLASS-39)."]
        },
        uiSpec: RX1_UI_SPEC,
        create: function (ports) {
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var orbitPort = ports["dqf.reckless_sculptor_orbit"];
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
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var CEIL_SQ53_RX = 94906265;
          var LAMINAR_SEAM_CEIL_BPS = 3431;
          var REDLINE_SEAM_CEIL_BPS = 4142;
          var RELAX_HEAT_4 = [600, 1200, 1800, 2400];
          var rawRX1Codec = DQF.createXx1Codec({
            prefix: "RX1",
            base: 126976,
            span: 4096,
            xorMask16: 51893,
            fields: [["recklessHeat", 2], ["keystoneMode", 2], ["sculptDepth", 2], ["bridgePull", 2], ["gritFloor", 2], ["antiCliche", 2]],
            defaults: {"recklessHeat": 3, "keystoneMode": 1, "sculptDepth": 2, "bridgePull": 2, "gritFloor": 1, "antiCliche": 2},
            presets: RX1_PRESETS
          });
          function encodeRX1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "RX1.encode");
              if (n < 126976 || n > 131071) {
                throw new RangeError("RX1.encode: code " + n + " outside [126976..131071] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawRX1Codec.encode(RX1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("RX1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.reckless_sculptor", input, "RX1_SPEC", RX1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawRX1Codec.encode(input);
          }
          function unpackAndHealRX1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("RX1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "RX1" || trimmed.length !== 11) {
              throw new RangeError("RX1.unpackAndHealPatchHex: invalid RX1 prefix or frame length (CLASS-35/39).");
            }
            return rawRX1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeRX1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealRX1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "RX1.decode");
            if (c < 126976 || c > 131071) {
              throw new RangeError("RX1.decode: code " + c + " outside [126976..131071] (CLASS-35).");
            }
            return rawRX1Codec.decode(c);
          }
          function packRX1HexStrict(specOrCode) {
            return rawRX1Codec.packPatchHex(encodeRX1Strict(specOrCode));
          }
          function assertSafePosIntRx(val, label, maxVal) {
            /* @dqf:L268 [= MESH] */
            if (((((typeof (val)) !== "number") || (!isSafeIntV3(val))) || Object.is(val, -0))) {
              throw new RangeError((("dqf.reckless_sculptor: " + label) + " must be a safe non-float integer."));
            }
            if (((val < 1) || (val > maxVal))) {
              throw new RangeError((((("dqf.reckless_sculptor: " + label) + " out of [1..") + String(maxVal)) + "]."));
            }
            return cleanZero(val);
          }
          function assertCents12000Rx(val, label) {
            /* @dqf:L280 [= MESH] */
            if (((((typeof (val)) !== "number") || (!isSafeIntV3(val))) || Object.is(val, -0))) {
              throw new RangeError((("dqf.reckless_sculptor: " + label) + " must be an integer cent-tenths value."));
            }
            if (((val < 0) || (val > 12000))) {
              throw new RangeError((("dqf.reckless_sculptor: " + label) + " out of [0..12000] cent-tenths."));
            }
            return ((val === 12000) ? 0 : cleanZero(val));
          }
          function circDist12000Rx(cA, cB) {
            /* @dqf:L292 [= MESH] */
            var d = (Math.abs((cA - cB)) % 12000);
            return ((d > 6000) ? cleanZero((12000 - d)) : cleanZero(d));
          }
          function encodeRx12(specOrCode) {
            /* @dqf:L299 [= MESH] */
            return encodeRX1Strict(specOrCode);
          }
          function decodeRx12(codeOrHex) {
            /* @dqf:L303 [= MESH] */
            var d = decodeRX1Strict(codeOrHex);
            return { "code": d.code, "recklessHeat": d.recklessHeat, "keystoneMode": d.keystoneMode, "sculptDepth": d.sculptDepth, "bridgePull": d.bridgePull, "gritFloor": d.gritFloor, "antiCliche": d.antiCliche, "initRelaxI": RELAX_HEAT_4[d.recklessHeat] };
          }
          function packRx1Hex(specOrCode) {
            /* @dqf:L319 [= MESH] */
            return packRX1HexStrict(encodeRX1Strict(specOrCode));
          }
          function healRx1Hex(rawHex) {
            /* @dqf:L323 [= MESH] */
            return unpackAndHealRX1Strict(rawHex);
          }
          function packPicks3(picksArr) {
            /* @dqf:L327 [= MESH] */
            if ((((!Array.isArray(picksArr)) || (picksArr.length < 1)) || (picksArr.length > 8))) {
              throw new RangeError("dqf.reckless_sculptor.packPicks3 expects 1..8 slot indices in [0..7].");
            }
            var acc = 0;
            for (var i = 0; i < picksArr.length; i++) {
              var v = picksArr[i];
              if (((((((typeof (v)) !== "number") || (!isSafeIntV3(v))) || Object.is(v, -0)) || (v < 0)) || (v > 7))) {
                throw new RangeError("dqf.reckless_sculptor.packPicks3: slot pick out of [0..7].");
              }
              acc = (acc | ((((v & 7)) | 0) << ((i * 3))));
            }
            return cleanZero(acc);
          }
          function unpackPicks3(packedIn, slotCount) {
            /* @dqf:L344 [= MESH] */
            if (((((((typeof (packedIn)) !== "number") || (!isSafeIntV3(packedIn))) || Object.is(packedIn, -0)) || (packedIn < 0)) || (packedIn > 16777215))) {
              throw new RangeError("dqf.reckless_sculptor.unpackPicks3: packedIn out of [0..16777215].");
            }
            var n = assertSafePosIntRx(slotCount, "slotCount", 8);
            var out = [];
            for (var i = 0; i < n; i++) {
              out.push(((((packedIn) >>> 0) >>> ((i * 3))) & 7));
            }
            return out;
          }
          function igniteRecklessDraft(slotsIn, seedU32, rx1In) {
            /* @dqf:L358 [= MESH] */
            if ((((!Array.isArray(slotsIn)) || (slotsIn.length < 1)) || (slotsIn.length > 8))) {
              throw new RangeError("dqf.reckless_sculptor.igniteRecklessDraft expects 1..8 slot candidate arrays.");
            }
            var cfg = (((rx1In === undefined) || (rx1In === null)) ? decodeRx12(encodeRX1Strict({})) : ((((typeof (rx1In)) === "string") || ((typeof (rx1In)) === "number")) ? decodeRx12(rx1In) : decodeRx12(encodeRX1Strict(rx1In))));
            var nSlots = slotsIn.length;
            var curSeed = (((cleanZero(Math.trunc(((seedU32 === undefined) ? 2654435769 : seedU32)))) >>> 0) >>> (0));
            var rawPicks = [];
            var sparkScores = [];
            for (var s = 0; s < nSlots; s++) {
              var cands = slotsIn[s];
              if ((((!Array.isArray(cands)) || (cands.length < 1)) || (cands.length > 8))) {
                throw new RangeError("dqf.reckless_sculptor.igniteRecklessDraft: each slot requires 1..8 candidates.");
              }
              curSeed = prngPort.stepFwd(curSeed);
              var bestSafeIdx = 0;
              var bestSafeVal = (-999999);
              var bestSparkIdx = 0;
              var bestSparkVal = (-999999);
              for (var ci = 0; ci < cands.length; ci++) {
                var item = cands[ci];
                var baseBps = (((typeof (item)) === "number") ? cleanZero(Math.trunc(item)) : cleanZero(Math.trunc(((item && item.safeBps) || 5000))));
                var sparkBps = (((typeof (item)) === "number") ? (baseBps + ((ci > 0) ? ((cfg.antiCliche * 900) + (cfg.recklessHeat * 450)) : 0)) : (cleanZero(Math.trunc(((item && item.sparkBps) || baseBps))) + ((ci > 0) ? (cfg.antiCliche * 650) : 0)));
                if ((baseBps > bestSafeVal)) {
                  bestSafeVal = baseBps;
                  bestSafeIdx = ci;
                }
                if ((sparkBps > bestSparkVal)) {
                  bestSparkVal = sparkBps;
                  bestSparkIdx = ci;
                }
              }
              var chosenIdx = ((cfg.recklessHeat === 0) ? bestSafeIdx : (((cfg.recklessHeat >= 2) || ((curSeed & 1) === 1)) ? bestSparkIdx : bestSafeIdx));
              rawPicks.push(chosenIdx);
              sparkScores.push(((cfg.recklessHeat >= 2) ? bestSparkVal : bestSafeVal));
            }
            var ksSlot = 0;
            if ((cfg.keystoneMode === 1)) {
              var topSpark = (-999999);
              for (var k = 0; k < nSlots; k++) {
                if ((sparkScores[k] > topSpark)) {
                  topSpark = sparkScores[k];
                  ksSlot = k;
                }
              }
            } else if ((cfg.keystoneMode === 2)) {
              ksSlot = (nSlots - 1);
            } else if ((cfg.keystoneMode === 3)) {
              ksSlot = cleanZero(Math.trunc((nSlots) / 2));
            }
            var ksPick = rawPicks[ksSlot];
            var ksItem = slotsIn[ksSlot][ksPick];
            var ksReg = (((ksItem && ((typeof (ksItem)) === "object")) && (ksItem.reg !== undefined)) ? cleanZero(Math.trunc(ksItem.reg)) : ksPick);
            var bridgePicks = [];
            var rubMask = 0;
            for (var s2 = 0; s2 < nSlots; s2++) {
              if ((s2 === ksSlot)) {
                bridgePicks.push(ksPick);
                continue;
              }
              var cands2 = slotsIn[s2];
              var curP = rawPicks[s2];
              var curObj = cands2[curP];
              var curReg = (((curObj && ((typeof (curObj)) === "object")) && (curObj.reg !== undefined)) ? cleanZero(Math.trunc(curObj.reg)) : curP);
              if ((curReg !== ksReg)) {
                rubMask = (rubMask | (((1) | 0) << (s2)));
              }
              var bestBrIdx = curP;
              var bestBrScore = (-999999);
              for (var bi = 0; bi < cands2.length; bi++) {
                var bObj = cands2[bi];
                var bReg = (((bObj && ((typeof (bObj)) === "object")) && (bObj.reg !== undefined)) ? cleanZero(Math.trunc(bObj.reg)) : bi);
                var bBase = (((typeof (bObj)) === "number") ? cleanZero(Math.trunc(bObj)) : cleanZero(Math.trunc(((bObj && bObj.safeBps) || 5000))));
                var alignBonus = ((bReg === ksReg) ? 4500 : (-2500));
                if (((bBase + alignBonus) > bestBrScore)) {
                  bestBrScore = (bBase + alignBonus);
                  bestBrIdx = bi;
                }
              }
              bridgePicks.push(bestBrIdx);
            }
            return { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": 0, "relaxI": cfg.initRelaxI, "rx1Code": cfg.code, "keystoneSlot": ksSlot, "slotCount": nSlots, "picksPacked": packPicks3(rawPicks), "bridgePacked": packPicks3(bridgePicks), "rubMask8": cleanZero((rubMask & 255)) };
          }
          function stepSculptFwd(frameIn) {
            /* @dqf:L463 [? DAMPER] */
            return orbitPort.stepFwd(frameIn);
          }
          function stepSculptRev(bundleIn) {
            /* @dqf:L467 [% LEVER] */
            return orbitPort.stepRev(bundleIn);
          }
          function runRecklessSculptOrbit(slotsIn, seedU32, rx1In) {
            /* @dqf:L471 [? DAMPER] */
            var cfg = (((rx1In === undefined) || (rx1In === null)) ? decodeRx12(encodeRX1Strict({})) : ((((typeof (rx1In)) === "string") || ((typeof (rx1In)) === "number")) ? decodeRx12(rx1In) : decodeRx12(encodeRX1Strict(rx1In))));
            var f0 = igniteRecklessDraft(slotsIn, seedU32, cfg.code);
            var cur = f0;
            var receipts = [];
            for (var passIdx = 0; passIdx < cfg.sculptDepth; passIdx++) {
              var stp = orbitPort.stepFwd(cur);
              cur = stp.state;
              receipts.push(stp.receipt);
            }
            return { "rx1Code": cfg.code, "rx1Hex": packRX1HexStrict(cfg.code), "keystoneSlot": f0.keystoneSlot, "initialFrame": f0, "finalFrame": cur, "receipts": receipts, "initialPicks": unpackPicks3(f0.picksPacked, f0.slotCount), "finalPicks": unpackPicks3(cur.picksPacked, cur.slotCount) };
          }
          function seamReflectionBps(zLeftIn, zRightIn) {
            /* @dqf:L497 [= MESH] */
            var zL = assertSafePosIntRx(zLeftIn, "zLeft", CEIL_SQ53_RX);
            var zR = assertSafePosIntRx(zRightIn, "zRight", CEIL_SQ53_RX);
            return cleanZero(truncDivV3((Math.abs((zR - zL)) * 10000), (zL + zR)));
          }
          function findQuarterWaveBridge(zLeftIn, zRightIn, candidatesIn) {
            /* @dqf:L505 [= MESH] */
            var zL = assertSafePosIntRx(zLeftIn, "zLeft", CEIL_SQ53_RX);
            var zR = assertSafePosIntRx(zRightIn, "zRight", CEIL_SQ53_RX);
            if (((!Array.isArray(candidatesIn)) || (candidatesIn.length < 1))) {
              throw new RangeError("dqf.reckless_sculptor.findQuarterWaveBridge expects a non-empty candidates array.");
            }
            var zIdeal = Math.max(1, z2Port.ops.isqrt53((zL * zR)));
            var bestIdx = 0;
            var bestId = "";
            var bestZ = zIdeal;
            var bestInBps = 10000;
            var bestOutBps = 10000;
            var bestMaxBps = 10001;
            for (var i = 0; i < candidatesIn.length; i++) {
              var item = candidatesIn[i];
              var cz = (((typeof (item)) === "number") ? assertSafePosIntRx(item, "candidateZ", CEIL_SQ53_RX) : assertSafePosIntRx((item && item.z), "candidate.z", CEIL_SQ53_RX));
              var cid = (((item && ((typeof (item)) === "object")) && (item.id !== undefined)) ? String(item.id) : ("cand_" + String(i)));
              var gIn = seamReflectionBps(zL, cz);
              var gOut = seamReflectionBps(cz, zR);
              var gMax = Math.max(gIn, gOut);
              if (((gMax < bestMaxBps) || ((gMax === bestMaxBps) && (Math.abs((cz - zIdeal)) < Math.abs((bestZ - zIdeal)))))) {
                bestIdx = i;
                bestId = cid;
                bestZ = cz;
                bestInBps = gIn;
                bestOutBps = gOut;
                bestMaxBps = gMax;
              }
            }
            return { "zIdeal": zIdeal, "bestIndex": bestIdx, "bestId": bestId, "bestZ": bestZ, "ingressGammaBps": bestInBps, "egressGammaBps": bestOutBps, "maxGammaBps": bestMaxBps, "laminarOk": (bestMaxBps <= LAMINAR_SEAM_CEIL_BPS) };
          }
          function scoreTransitionSeamBps(ingLeftZ, bridgeInZ, bridgeOutZ, egRightZ, optCeilBps) {
            /* @dqf:L552 [= MESH] */
            var ceilBps = ((optCeilBps === undefined) ? LAMINAR_SEAM_CEIL_BPS : assertSafePosIntRx(optCeilBps, "ceilingBps", 10000));
            var gIn = seamReflectionBps(ingLeftZ, bridgeInZ);
            var gOut = seamReflectionBps(bridgeOutZ, egRightZ);
            var gMax = Math.max(gIn, gOut);
            return { "accepted": ((gIn <= ceilBps) && (gOut <= ceilBps)), "ingressGammaBps": gIn, "egressGammaBps": gOut, "maxGammaBps": gMax, "ceilingBps": ceilBps, "seamScoreBps": Math.max(0, (10000 - gMax)) };
          }
          function auditionBridgedExcursion(homeInZ, wildZ, homeOutZ, bridgeCandsIn, safeFallbackId, optCeilBps) {
            /* @dqf:L571 [? DAMPER] */
            var ceilBps = ((optCeilBps === undefined) ? LAMINAR_SEAM_CEIL_BPS : assertSafePosIntRx(optCeilBps, "ceilingBps", 10000));
            var zHomeIn = assertSafePosIntRx(homeInZ, "homeInZ", CEIL_SQ53_RX);
            var zWild = assertSafePosIntRx(wildZ, "wildZ", CEIL_SQ53_RX);
            var zHomeOut = assertSafePosIntRx(homeOutZ, "homeOutZ", CEIL_SQ53_RX);
            var fallbackId = String((safeFallbackId || "safe_home"));
            var directIn = seamReflectionBps(zHomeIn, zWild);
            var directOut = seamReflectionBps(zWild, zHomeOut);
            if (((directIn <= ceilBps) && (directOut <= ceilBps))) {
              return { "accepted": true, "vetoed": false, "mode": "direct_excursion", "selectedId": "wild_excursion", "ingressBridgeId": "", "egressBridgeId": "", "ingressGammaBps": directIn, "egressGammaBps": directOut, "maxGammaBps": Math.max(directIn, directOut) };
            }
            var cands = (Array.isArray(bridgeCandsIn) ? bridgeCandsIn : []);
            if ((cands.length === 0)) {
              return { "accepted": false, "vetoed": true, "mode": ((directIn > ceilBps) ? "veto_unbridged_ingress" : "veto_unbridged_egress"), "selectedId": fallbackId, "ingressBridgeId": "", "egressBridgeId": "", "ingressGammaBps": directIn, "egressGammaBps": directOut, "maxGammaBps": Math.max(directIn, directOut) };
            }
            var brIn = findQuarterWaveBridge(zHomeIn, zWild, cands);
            var brOut = findQuarterWaveBridge(zWild, zHomeOut, cands);
            var inOk = (brIn.maxGammaBps <= ceilBps);
            var outOk = (brOut.maxGammaBps <= ceilBps);
            if ((inOk && outOk)) {
              return { "accepted": true, "vetoed": false, "mode": "quarter_wave_bridged", "selectedId": "wild_excursion", "ingressBridgeId": brIn.bestId, "egressBridgeId": brOut.bestId, "ingressGammaBps": brIn.maxGammaBps, "egressGammaBps": brOut.maxGammaBps, "maxGammaBps": Math.max(brIn.maxGammaBps, brOut.maxGammaBps) };
            }
            return { "accepted": false, "vetoed": true, "mode": ((!inOk) ? "veto_unbridged_ingress" : "veto_unbridged_egress"), "selectedId": fallbackId, "ingressBridgeId": brIn.bestId, "egressBridgeId": brOut.bestId, "ingressGammaBps": brIn.maxGammaBps, "egressGammaBps": brOut.maxGammaBps, "maxGammaBps": Math.max(brIn.maxGammaBps, brOut.maxGammaBps) };
          }
          function scoreCraftySnapBps(snapIn) {
            /* @dqf:L644 [? DAMPER] */
            if (((!snapIn) || ((typeof (snapIn)) !== "object"))) {
              throw new TypeError("dqf.reckless_sculptor.scoreCraftySnapBps expects a snap specification object.");
            }
            var outC = assertCents12000Rx(snapIn.outsideCents, "outsideCents");
            var resC = assertCents12000Rx(snapIn.resolveCents, "resolveCents");
            var tones = snapIn.chordTonesCents;
            if ((((!Array.isArray(tones)) || (tones.length < 1)) || (tones.length > 8))) {
              throw new RangeError("dqf.reckless_sculptor.scoreCraftySnapBps requires 1..8 chordTonesCents.");
            }
            var datumLocked = ((snapIn.datumLocked === undefined) ? 1 : (snapIn.datumLocked ? 1 : 0));
            if ((datumLocked === 0)) {
              return { "accepted": false, "snapBps": 0, "kind": "veto_datum_shift", "stepCents": circDist12000Rx(outC, resC), "targetDistCents": 0 };
            }
            var hops = ((snapIn.hopsToSnap === undefined) ? 1 : assertSafePosIntRx(snapIn.hopsToSnap, "hopsToSnap", 16));
            if ((hops > 3)) {
              return { "accepted": false, "snapBps": 0, "kind": "veto_tick3_overrun", "stepCents": circDist12000Rx(outC, resC), "targetDistCents": 0 };
            }
            var minTargetDist = 12000;
            for (var ti = 0; ti < tones.length; ti++) {
              var tc = assertCents12000Rx(tones[ti], "chordToneCents");
              var d = circDist12000Rx(resC, tc);
              if ((d < minTargetDist)) {
                minTargetDist = d;
              }
            }
            var stepCents = circDist12000Rx(outC, resC);
            if ((minTargetDist > 350)) {
              return { "accepted": false, "snapBps": 0, "kind": "veto_unresolved_target", "stepCents": stepCents, "targetDistCents": minTargetDist };
            }
            if ((stepCents > 2450)) {
              return { "accepted": false, "snapBps": 0, "kind": "veto_bailout_leap", "stepCents": stepCents, "targetDistCents": minTargetDist };
            }
            var hemiBonus = (snapIn.hemiolaDownbeatLock ? 711 : 0);
            var hopTrim = ((hops - 1) * 280);
            if ((stepCents <= 120)) {
              var reframeOk = true;
              if ((Array.isArray(snapIn.prevChordTonesCents) && (snapIn.prevChordTonesCents.length > 0))) {
                var prevMin = 12000;
                for (var pi = 0; pi < snapIn.prevChordTonesCents.length; pi++) {
                  var pc = assertCents12000Rx(snapIn.prevChordTonesCents[pi], "prevChordToneCents");
                  var pd = circDist12000Rx(outC, pc);
                  if ((pd < prevMin)) {
                    prevMin = pd;
                  }
                }
                reframeOk = (prevMin > 350);
              }
              if ((!reframeOk)) {
                return { "accepted": false, "snapBps": 0, "kind": "neutral_static_consonance", "stepCents": stepCents, "targetDistCents": minTargetDist };
              }
              var reframeScore = Math.max(1005, ((((4568 - cleanZero(Math.trunc(((stepCents * 3)) / 2))) - minTargetDist) - hopTrim) + hemiBonus));
              return { "accepted": true, "snapBps": cleanZero(reframeScore), "kind": "common_tone_reframe", "stepCents": stepCents, "targetDistCents": minTargetDist };
            }
            if (snapIn.pedalDroneActive) {
              var basePedal = ((stepCents <= 1350) ? (4142 - cleanZero(Math.trunc((Math.abs((stepCents - 1100))) / 8))) : (3680 - cleanZero(Math.trunc((Math.abs((stepCents - 2040))) / 10))));
              var pedalScore = Math.max(1005, (((basePedal - cleanZero(Math.trunc((minTargetDist) / 2))) - hopTrim) + hemiBonus));
              return { "accepted": true, "snapBps": cleanZero(pedalScore), "kind": "pedal_drone_tendency_snap", "stepCents": stepCents, "targetDistCents": minTargetDist };
            }
            var baseTight = ((stepCents <= 1350) ? 3431 : 2850);
            var tightScore = Math.max(711, (((baseTight - cleanZero(Math.trunc((minTargetDist) / 2))) - hopTrim) + hemiBonus));
            return { "accepted": true, "snapBps": cleanZero(tightScore), "kind": "tight_voice_lead_snap", "stepCents": stepCents, "targetDistCents": minTargetDist };
          }
          function verifyCompiledBrick() {
            if (!rawRX1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeRX1Strict(131072); },
              function () { decodeRX1Strict((126976 * 2 + 1) / 2); },
              function () { decodeRX1Strict(-1 * 0); },
              function () { unpackAndHealRX1Strict("ZZ900000000"); },
              function () { encodeRX1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            for (var c = 126976; c < 131072; c++) {
              var dec = decodeRX1Strict(c);
              if (!(((dec.code === c) && (encodeRX1Strict(dec) === c)))) return false;
            }
            var refCode = encodeRX1Strict({});
            if (!((refCode === 129447))) return false;
            var refHex = packRX1HexStrict(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = (parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw4);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("RX1" + mut[0].toString(16).toUpperCase().padStart(2, "0")) + mut[1].toString(16).toUpperCase().padStart(2, "0")) + mut[2].toString(16).toUpperCase().padStart(2, "0")) + mut[3].toString(16).toUpperCase().padStart(2, "0"));
              var healed = unpackAndHealRX1Strict(badHex);
              if (!((healed.code === refCode))) return false;
            }
            var slots3 = [[{ "safeBps": 7200, "sparkBps": 6800, "reg": 0 }, { "safeBps": 5400, "sparkBps": 9400, "reg": 1 }], [{ "safeBps": 8800, "sparkBps": 8600, "reg": 0 }, { "safeBps": 7600, "sparkBps": 7200, "reg": 1 }], [{ "safeBps": 8700, "sparkBps": 8500, "reg": 0 }, { "safeBps": 7500, "sparkBps": 7100, "reg": 1 }]];
            var orb = runRecklessSculptOrbit(slots3, 17, refCode);
            if (!((orb.keystoneSlot === 0))) return false;
            if (!((((orb.initialPicks[0] === 1) && (orb.initialPicks[1] === 0)) && (orb.initialPicks[2] === 0)))) return false;
            if (!((((orb.finalPicks[0] === 1) && (orb.finalPicks[1] === 1)) && (orb.finalPicks[2] === 1)))) return false;
            if (!(((orb.finalFrame.rubMask8 === 0) && (orb.finalFrame.relaxI < orb.initialFrame.relaxI)))) return false;
            var unw = orb.finalFrame;
            for (var ri = (orb.receipts.length - 1); ri >= 0; ri--) {
              unw = stepSculptRev({ "state": unw, "receipt": orb.receipts[ri] });
            }
            if (!(DQF.deepEq(unw, orb.initialFrame))) return false;
            if (!((seamReflectionBps(1000, 4000) === 6000))) return false;
            var qwb = findQuarterWaveBridge(1000, 4000, [{ "id": "too_low", "z": 1200 }, { "id": "quarter_wave_2000", "z": 2000 }, { "id": "too_high", "z": 3500 }]);
            if (!((((((qwb.zIdeal === 2000) && (qwb.bestId === "quarter_wave_2000")) && (qwb.ingressGammaBps === 3333)) && (qwb.egressGammaBps === 3333)) && qwb.laminarOk))) return false;
            var bridgedOk = auditionBridgedExcursion(1000, 4000, 1000, [{ "id": "qw_2000", "z": 2000 }], "safe_verse", 3431);
            if (!(((bridgedOk.accepted && (!bridgedOk.vetoed)) && (bridgedOk.mode === "quarter_wave_bridged")))) return false;
            var egressTrap = auditionBridgedExcursion(1000, 4000, 300, [{ "id": "qw_2000", "z": 2000 }], "safe_verse", 3431);
            if (!(((((!egressTrap.accepted) && egressTrap.vetoed) && (egressTrap.mode === "veto_unbridged_egress")) && (egressTrap.selectedId === "safe_verse")))) return false;
            var triadMin = [0, 3156, 7020];
            var sShift = scoreCraftySnapBps({ "outsideCents": 1100, "resolveCents": 0, "chordTonesCents": triadMin, "datumLocked": 0 });
            if (!((((!sShift.accepted) && (sShift.kind === "veto_datum_shift")) && (sShift.snapBps === 0)))) return false;
            var sBail = scoreCraftySnapBps({ "outsideCents": 6100, "resolveCents": 0, "chordTonesCents": triadMin, "datumLocked": 1 });
            if (!((((!sBail.accepted) && (sBail.kind === "veto_bailout_leap")) && (sBail.snapBps === 0)))) return false;
            var sPedal = scoreCraftySnapBps({ "outsideCents": 1100, "resolveCents": 0, "chordTonesCents": triadMin, "datumLocked": 1, "pedalDroneActive": 1, "hopsToSnap": 1 });
            if (!(((sPedal.accepted && (sPedal.kind === "pedal_drone_tendency_snap")) && (sPedal.snapBps === 4142)))) return false;
            var sReframe = scoreCraftySnapBps({ "outsideCents": 7020, "resolveCents": 7020, "prevChordTonesCents": [1960, 5116, 8980], "chordTonesCents": triadMin, "datumLocked": 1 });
            if (!(((sReframe.accepted && (sReframe.kind === "common_tone_reframe")) && (sReframe.snapBps === 4568)))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            LAMINAR_SEAM_CEIL_BPS: LAMINAR_SEAM_CEIL_BPS,
            REDLINE_SEAM_CEIL_BPS: REDLINE_SEAM_CEIL_BPS,
            RX1_BASE: 126976,
            RX1_SPAN: 4096,
            DATUM_CODE: encodeRX1Strict(RX1_PRESETS[0].spec),
            PRESETS: RX1_PRESETS,
            packPatchHex: packRX1HexStrict,
            unpackAndHealPatchHex: unpackAndHealRX1Strict,
            getPresetById: rawRX1Codec.getPresetById,
            RX_PRESETS_4: RX1_PRESETS,
            encodeRx12: encodeRx12,
            decodeRx12: decodeRx12,
            packRx1Hex: packRx1Hex,
            healRx1Hex: healRx1Hex,
            packPicks3: packPicks3,
            unpackPicks3: unpackPicks3,
            igniteRecklessDraft: igniteRecklessDraft,
            stepSculptFwd: stepSculptFwd,
            stepSculptRev: stepSculptRev,
            runRecklessSculptOrbit: runRecklessSculptOrbit,
            seamReflectionBps: seamReflectionBps,
            findQuarterWaveBridge: findQuarterWaveBridge,
            scoreTransitionSeamBps: scoreTransitionSeamBps,
            auditionBridgedExcursion: auditionBridgedExcursion,
            scoreCraftySnapBps: scoreCraftySnapBps
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: function () { return encodeRX1Strict(RX1_PRESETS[0].spec); },
            encode: encodeRX1Strict,
            decode: decodeRX1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_reckless_sculptor);
    })();

    return DQF;
  }

  install_reckless_sculptor._dqfInstallId = "install_reckless_sculptor";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_reckless_sculptor);
  }
  if (root && root.DQF) {
    root.DQF.install_reckless_sculptor = install_reckless_sculptor;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_reckless_sculptor: install_reckless_sculptor };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
