/* @dqf-generated-from src/dqf/sieve_kitter.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/sieve_kitter.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/sieve_kitter.cart.dqf
 * Bricks (1): dqf.sieve_kitter
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_sieve_kitter(DQF) {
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
      var SB1_PRESETS = [
      {
            "id": "metric_sae_bench_kitter",
            "title": "Metric + SAE 2-Port Bench Kitter",
            "label": "Metric + SAE 2-Port Bench Kitter",
            "spec": {
                  "sieveMode": 0,
                  "unitSystem": 0,
                  "preloadBand": 1,
                  "kitProfile": 0,
                  "tumbleGuard": 1,
                  "driveAnchor": 1,
                  "recircAuto": 1
            }
      },
      {
            "id": "free_roll_socket_sorter",
            "title": "Free-Roll 180-Deg Chiral Socket Sorter",
            "label": "Free-Roll 180-Deg Chiral Socket Sorter",
            "spec": {
                  "sieveMode": 1,
                  "unitSystem": 0,
                  "preloadBand": 1,
                  "kitProfile": 2,
                  "tumbleGuard": 1,
                  "driveAnchor": 0,
                  "recircAuto": 1
            }
      },
      {
            "id": "bom_project_dispense",
            "title": "Reverse Becklin ($) BOM Tray Dispenser",
            "label": "Reverse Becklin ($) BOM Tray Dispenser",
            "spec": {
                  "sieveMode": 2,
                  "unitSystem": 2,
                  "preloadBand": 0,
                  "kitProfile": 4,
                  "tumbleGuard": 1,
                  "driveAnchor": 1,
                  "recircAuto": 1
            }
      },
      {
            "id": "high_throughput_bowl",
            "title": "L12 4-Band Recirculating Bowl Sieve",
            "label": "L12 4-Band Recirculating Bowl Sieve",
            "spec": {
                  "sieveMode": 3,
                  "unitSystem": 1,
                  "preloadBand": 2,
                  "kitProfile": 6,
                  "tumbleGuard": 1,
                  "driveAnchor": 0,
                  "recircAuto": 1
            }
      }
];
      var SB1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 106496, "max": 110591}, "sieveMode": {"kind": "int", "min": 0, "max": 3}, "unitSystem": {"kind": "int", "min": 0, "max": 3}, "preloadBand": {"kind": "int", "min": 0, "max": 3}, "kitProfile": {"kind": "int", "min": 0, "max": 7}, "tumbleGuard": {"kind": "int", "min": 0, "max": 1}, "driveAnchor": {"kind": "int", "min": 0, "max": 1}, "recircAuto": {"kind": "int", "min": 0, "max": 1}};
      var SB1_UI_SPEC = {
      "socketKind": "sieve_kitter",
      "patchPrefix": "SB1",
      "controls": [
            {
                  "key": "sieveMode",
                  "label": "Sieve Mode",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: 2-Port Parity Split"
                        ],
                        [
                              1,
                              "1: F_11 Chiral Band Scan"
                        ],
                        [
                              2,
                              "2: Reverse BOM Kitter"
                        ],
                        [
                              3,
                              "3: L02 Scale+Shape Sieve"
                        ]
                  ]
            },
            {
                  "key": "unitSystem",
                  "label": "Unit Mode (b3)",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 0,
                  "options": [
                        [
                              0,
                              "0: Metric Whole mm"
                        ],
                        [
                              1,
                              "1: Metric Tenth mm"
                        ],
                        [
                              2,
                              "2: SAE 1/16 in"
                        ],
                        [
                              3,
                              "3: SAE 1/32 in"
                        ]
                  ]
            },
            {
                  "key": "preloadBand",
                  "label": "Target L12 Band",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Laminar (<2426 bps)"
                        ],
                        [
                              1,
                              "1: Squeeze Float (<3431 bps)"
                        ],
                        [
                              2,
                              "2: Polarized (<4142 bps)"
                        ],
                        [
                              3,
                              "3: Tick-3 Breaker (>=4142)"
                        ]
                  ]
            },
            {
                  "key": "kitProfile",
                  "label": "BOM Kit Tray",
                  "kind": "range",
                  "min": 0,
                  "max": 7,
                  "def": 0
            },
            {
                  "key": "tumbleGuard",
                  "label": "Zone-II' V-Track",
                  "kind": "select",
                  "min": 0,
                  "max": 1,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Bypass"
                        ],
                        [
                              1,
                              "1: Guard 1D <= L < 2D"
                        ]
                  ]
            },
            {
                  "key": "driveAnchor",
                  "label": "2x Drive Anchor",
                  "kind": "select",
                  "min": 0,
                  "max": 1,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Free-Roll 180-Deg Flip"
                        ],
                        [
                              1,
                              "1: Upright 2x Band Locked"
                        ]
                  ]
            },
            {
                  "key": "recircAuto",
                  "label": "4142 Recirculate",
                  "kind": "select",
                  "min": 0,
                  "max": 1,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Hold Gate"
                        ],
                        [
                              1,
                              "1: Auto-Bypass Return"
                        ]
                  ]
            }
      ]
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.sieve_kitter",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.s20_damper"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "SB1 (106496..110591) 4-tier unsigned-rail [S20]+[S38] reversible 2-port & [S32] 4-port parity sieve, reverse Becklin ($) BOM project kitter, F_11 d_min=2 chiral 4-band tool codec, and [S08]/[S38] geometry classifier.",
          in: "12-bit SB1 spec/code, [1..65535] mixed item stream, BOM tool list, 4-band F_11 observation, or (a, b) tool geometry",
          out: "Chiral16-healed SB1 code, sorted even/odd Becklin ($) bins on enclosed Uint32Array u27_mul_rail bus, dispensed BOM tray + pulledSlots delta, orientation/erasure-healed tool ID, or Zone-II' tumble audit",
          rosettaRef: ["KERNEL", "L01", "L02", "L04", "L12_EXT_4BAND", "S08", "S20", "S28", "S32", "S38", "S49"],
          patch: {"prefix": "SB1", "base": 106496, "span": 4096, "fields": [["sieveMode", 2], ["unitSystem", 2], ["preloadBand", 2], ["kitProfile", 3], ["tumbleGuard", 1], ["driveAnchor", 1], ["recircAuto", 1]]},
          guards: ["Execute [S20]+[S38] parity stepping across the enclosed Uint32Array u27_mul_rail b3 chamber (R = 54,794,158, 0..109,588,316, FUSE = 0xFFFFFFFF -> outer RangeError) with 8-tick (860928, -608768) sliding cancellation and 0 route-bitmask arrays.", "Normalize Line-4 Pell (665857, 470832) preload against primary real rail 10,362,900 so [L12_EXT_4BAND] Bands 0..3 (2426/3431/4142 bps) are 100% reachable.", "Preserve exact LIFO parity stack across dispenseBomKit <-> restockBomKit via compact $ becklin pulledSlots index deltas (0 state snapshots, CLASS-21).", "Restrict F_11 free-roll 180-deg flip acceptance (driveAnchor === 0) to b2 in {4..10} (d_min == 2) so single-band grease smudges never false-flip.", "Enforce strict DQF.assertOrbitalPort RangeError/TypeError boundaries across all SB1 operational ports and XX1 keyways (CLASS-35/39)."]
        },
        uiSpec: SB1_UI_SPEC,
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.sb1_conveyor_chamber` (alias: `conveyor`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_CONVEYOR_R = 54794158;
          var CHAMBER_CONVEYOR_MAX = 109588316;
          var CHAMBER_CONVEYOR_FUSE = 4294967295;
          function orbFwd_conveyor_0_cell_damper(bus, inOff, outOff) {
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
          function orbRev_conveyor_0_cell_damper(bus, outOff, inOff) {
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
          function latchTailFuseFwd_conveyor(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 3; k++) bus[3 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_conveyor(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 3; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_conveyor(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 3) {
              throw new RangeError("dqf.sieve_kitter.conveyor.stepBusFwd: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.sieve_kitter.conveyor.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_conveyor(ch, 1);
                throw new RangeError("dqf.sieve_kitter.conveyor: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_conveyor_0_cell_damper(bus, 0, 3)) {
              latchTailFuseFwd_conveyor(ch, 1);
              throw new RangeError("dqf.sieve_kitter.conveyor: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage cell_damper (OP_FWD).");
            }
            return [bus[3], bus[4], bus[5]];
          }
      
          function stepBusRev_conveyor(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 3) {
              throw new RangeError("dqf.sieve_kitter.conveyor.stepBusRev: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.sieve_kitter.conveyor.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_conveyor(ch, 0);
                throw new RangeError("dqf.sieve_kitter.conveyor: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[3 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_conveyor_0_cell_damper(bus, 3, 0)) {
              latchHeadFuseRev_conveyor(ch, 0);
              throw new RangeError("dqf.sieve_kitter.conveyor: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage cell_damper (OP_REV).");
            }
            return [bus[0], bus[1], bus[2]];
          }
      
          function stepSignedFwd_conveyor(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 3) {
              throw new RangeError("dqf.sieve_kitter.conveyor.stepSignedFwd: expected 3-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.sieve_kitter.conveyor.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_conveyor(ch, 1);
                throw new RangeError("dqf.sieve_kitter.conveyor: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_conveyor(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 3; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_conveyor(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 3) {
              throw new RangeError("dqf.sieve_kitter.conveyor.stepSignedRev: expected 3-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.sieve_kitter.conveyor.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_conveyor(ch, 0);
                throw new RangeError("dqf.sieve_kitter.conveyor: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_conveyor(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 3; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_conveyor(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.sieve_kitter.conveyor.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.sieve_kitter.conveyor.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 3 || outBuf.length < nf * 3) {
              throw new RangeError("dqf.sieve_kitter.conveyor.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.sieve_kitter.conveyor.stepBlockFwd: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totIn = nf * 3;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_conveyor(ch, 1);
                throw new RangeError("dqf.sieve_kitter.conveyor.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 3;
              for (var i = 0; i < 3; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_conveyor_0_cell_damper(bus, 0, 3)) {
                latchTailFuseFwd_conveyor(ch, 1);
                throw new RangeError("dqf.sieve_kitter.conveyor.stepBlockFwd: [!] BREAKER fuse tripped at stage cell_damper (frame " + f + ").");
              }
              var bOut = f * 3;
              for (var j = 0; j < 3; j++) outBuf[bOut + j] = cleanZero(bus[3 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_conveyor(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.sieve_kitter.conveyor.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.sieve_kitter.conveyor.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 3 || inBuf.length < nf * 3) {
              throw new RangeError("dqf.sieve_kitter.conveyor.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 3 !== 3 && nf > 1) {
              throw new RangeError("dqf.sieve_kitter.conveyor.stepBlockRev: in-place aliasing requires matching in/out arity (3 !== 3).");
            }
            var totOut = nf * 3;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_conveyor(ch, 0);
                throw new RangeError("dqf.sieve_kitter.conveyor.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 3;
              for (var i = 0; i < 3; i++) bus[3 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_conveyor_0_cell_damper(bus, 3, 0)) {
                latchHeadFuseRev_conveyor(ch, 0);
                throw new RangeError("dqf.sieve_kitter.conveyor.stepBlockRev: [!] BREAKER fuse tripped at stage cell_damper (frame " + f + ").");
              }
              var bIn = f * 3;
              for (var j = 0; j < 3; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_conveyor(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.sb1_conveyor_chamber",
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
      
          function createChamber_conveyor() {
            var bus = new Uint32Array(6);
            for (var bi = 0; bi < 6; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_conveyor,
              stepBusRev: pubStepBusRev_conveyor,
              stepSignedFwd: pubStepSignedFwd_conveyor,
              stepSignedRev: pubStepSignedRev_conveyor,
              stepBlockFwd: pubStepBlockFwd_conveyor,
              stepBlockRev: pubStepBlockRev_conveyor,
              inspectBus: pubInspectBus_conveyor
            };
          }
          function pubStepBusFwd_conveyor(uIn) { return stepBusFwd_conveyor(chamber_conveyor, uIn); }
          function pubStepBusRev_conveyor(uOut) { return stepBusRev_conveyor(chamber_conveyor, uOut); }
          function pubStepSignedFwd_conveyor(sIn) { return stepSignedFwd_conveyor(chamber_conveyor, sIn); }
          function pubStepSignedRev_conveyor(sOut) { return stepSignedRev_conveyor(chamber_conveyor, sOut); }
          function pubStepBlockFwd_conveyor(inB, outB, nf) { return stepBlockFwd_conveyor(chamber_conveyor, inB, outB, nf); }
          function pubStepBlockRev_conveyor(outB, inB, nf) { return stepBlockRev_conveyor(chamber_conveyor, outB, inB, nf); }
          function pubInspectBus_conveyor() { return inspectBus_conveyor(chamber_conveyor); }
          var chamber_conveyor = createChamber_conveyor();
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var l02Port = ports["dqf.l02_tape"];
          var s20Port = ports["dqf.s20_damper"];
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
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          function rosettaCStemCarry(s1, s2, r2) {
            return cleanZero(((s1 & s2) | ((s1 ^ s2) & r2)) & 1);
          }
          function rosettaV2Int53(xIn) {
            var ax = Math.abs(Math.trunc(xIn));
            var lo = ax | 0;
            if (lo !== 0) return 31 - Math.clz32(lo & -lo);
            var hi = Math.trunc(ax / 4294967296) | 0;
            return 32 + (31 - Math.clz32(hi & -hi));
          }
          function rosettaLeadP0(aIn, bIn) {
            var a = Math.trunc(aIn || 0), b = Math.trunc(bIn || 0);
            if (a === 0 && b === 0) return 0;
            if (a === 0) return cleanZero(2 * rosettaV2Int53(b) + 1);
            if (b === 0) return cleanZero(2 * rosettaV2Int53(a));
            var va = 2 * rosettaV2Int53(a);
            var vb = 2 * rosettaV2Int53(b) + 1;
            return cleanZero(va < vb ? va : vb);
          }
          var INT24_MAX = 8388607;
          var F11_PALETTE_NAMES = ["Black", "Brown", "Red", "Orange", "Yellow", "Green", "Blue", "Violet", "Slate", "White", "Cyan"];
          var UNIT_MODE_LABELS = ["Metric_mm", "Metric_tenth_mm", "SAE_16th_in", "SAE_32nd_in"];
          var SB1_SCRATCH3 = new Int32Array([0, 0, 0]);
          var rawSB1Codec = DQF.createXx1Codec({
            prefix: "SB1",
            base: 106496,
            span: 4096,
            xorMask16: 54917,
            fields: [["sieveMode", 2], ["unitSystem", 2], ["preloadBand", 2], ["kitProfile", 3], ["tumbleGuard", 1], ["driveAnchor", 1], ["recircAuto", 1]],
            defaults: {"sieveMode": 0, "unitSystem": 0, "preloadBand": 1, "kitProfile": 0, "tumbleGuard": 1, "driveAnchor": 1, "recircAuto": 1},
            presets: SB1_PRESETS
          });
          function encodeSB1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "SB1.encode");
              if (n < 106496 || n > 110591) {
                throw new RangeError("SB1.encode: code " + n + " outside [106496..110591] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawSB1Codec.encode(SB1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("SB1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.sieve_kitter", input, "SB1_SPEC", SB1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawSB1Codec.encode(input);
          }
          function unpackAndHealSB1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("SB1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "SB1" || trimmed.length !== 11) {
              throw new RangeError("SB1.unpackAndHealPatchHex: invalid SB1 prefix or frame length (CLASS-35/39).");
            }
            return rawSB1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeSB1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealSB1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "SB1.decode");
            if (c < 106496 || c > 110591) {
              throw new RangeError("SB1.decode: code " + c + " outside [106496..110591] (CLASS-35).");
            }
            return rawSB1Codec.decode(c);
          }
          function packSB1HexStrict(specOrCode) {
            return rawSB1Codec.packPatchHex(encodeSB1Strict(specOrCode));
          }
          var SIEVE_SPLIT_IN_SCHEMA = {"dcA": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "dcB": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "itemVal": {"kind": "int", "min": 1, "max": 65535, "required": true}, "evenBin": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}, "oddBin": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}};
          var SIEVE_SPLIT_OUT_SCHEMA = {"dcA": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "dcB": {"kind": "int", "min": -8388607, "max": 8388607, "required": true}, "preloadBps": {"kind": "int", "min": 0, "max": 10000}, "band": {"kind": "int", "min": 0, "max": 3}, "routedPort": {"kind": "int", "min": 0, "max": 1}, "evictedAmp": {"kind": "int", "min": 0, "max": 20}, "evenBin": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}, "oddBin": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}};
          var STREAM_SPLIT_SCHEMA = {"items": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}};
          var STREAM_REJOIN_SCHEMA = {"evenBin": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}, "oddBin": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}, "dcFramesFlat": {"kind": "intVec", "minLen": 0, "maxLen": 1024, "strideMod": 2, "required": true}, "totalCount": {"kind": "int", "min": 0, "max": 4096, "required": true}};
          var BOM_DISPENSE_SCHEMA = {"evenBin": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}, "oddBin": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}, "requiredItems": {"kind": "intVec", "minLen": 0, "maxLen": 1024, "required": true}};
          var BOM_RESTOCK_SCHEMA = {"kitTray": {"kind": "intVec", "minLen": 0, "maxLen": 1024, "required": true}, "pulledSlots": {"kind": "intVec", "minLen": 0, "maxLen": 1024}, "missingItems": {"kind": "intVec", "minLen": 0, "maxLen": 1024}, "evenBinRem": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}, "oddBinRem": {"kind": "intVec", "minLen": 0, "maxLen": 4096, "required": true}, "kitComplete": {"kind": "int", "min": 0, "max": 1}, "conservedTotal": {"kind": "int", "min": 0, "max": 8192}};
          var TOOL_BAND_SPEC_SCHEMA = {"b1": {"kind": "int", "min": 0, "max": 10, "required": true}, "b2": {"kind": "int", "min": 0, "max": 10, "required": true}, "b3": {"kind": "int", "min": 0, "max": 3, "required": true}};
          var TOOL_BAND_OBS_SCHEMA = {"bands4": {"kind": "intVec", "minLen": 4, "maxLen": 4, "required": true}, "driveAnchor": {"kind": "int", "min": 0, "max": 1}};
          var GEOM_PAIR_SCHEMA = {"a": {"kind": "int", "min": -94906265, "max": 94906265, "required": true}, "b": {"kind": "int", "min": -67108863, "max": 67108863, "required": true}};
          var TUMBLE_SCHEMA = {"lengthMm10": {"kind": "int", "min": 1, "max": 100000, "required": true}, "diamMm10": {"kind": "int", "min": 1, "max": 100000, "required": true}};
          var FEED_BAND_SCHEMA = {"loadBps": {"kind": "int", "min": 0, "max": 10000, "required": true}};
          var S32_CARRY_SCHEMA = {"s1": {"kind": "int", "min": 0, "max": 1, "required": true}, "s2": {"kind": "int", "min": 0, "max": 1, "required": true}, "r2": {"kind": "int", "min": 0, "max": 1, "required": true}};
          function itemToParityAmp20(itemVal) {
            /* @dqf:L156 [= MESH] */
            return cleanZero((((itemVal - 1) % 20) + 1));
          }
          function computeLine4PreloadBps(dcA, dcB) {
            /* @dqf:L162 [| interface] */
            var a = assertSafeNonNegZeroInt(dcA, "dqf.sieve_kitter.computeLine4PreloadBps.dcA");
            var b = assertSafeNonNegZeroInt(dcB, "dqf.sieve_kitter.computeLine4PreloadBps.dcB");
            var realScaled = Math.abs(((ROSETTA_L04_PELL_A * a) + (ROSETTA_L04_TWO_PELL_B * b)));
            var bps = truncDivV3((realScaled * ROSETTA_L12_BAND2_BPS), ROSETTA_L04_REF_REAL_8X20);
            return ((bps > 10000) ? 10000 : cleanZero(bps));
          }
          function stepSieveSplitFwd(frameIn) {
            assertOrbitalPort("dqf.sieve_kitter", frameIn, "SIEVE_SPLIT_IN", SIEVE_SPLIT_IN_SCHEMA);
            /* @dqf:L174 [= MESH] */
            var evenIn = copyIntArray(frameIn.evenBin);
            var oddIn = copyIntArray(frameIn.oddBin);
            var evenOut = evenIn.slice();
            var oddOut = oddIn.slice();
            var itemVal = frameIn.itemVal;
            var isOdd = (((itemVal & 1) !== 0) ? 1 : 0);
            if ((isOdd === 1)) {
              oddOut.push(itemVal);
            } else {
              evenOut.push(itemVal);
            }
            var amp = itemToParityAmp20(itemVal);
            /* @dqf:L188 [+ TORQUE] */
            SB1_SCRATCH3[0] = frameIn.dcA;
            SB1_SCRATCH3[1] = frameIn.dcB;
            SB1_SCRATCH3[2] = amp;
            stepBlockFwd_conveyor(chamber_conveyor, SB1_SCRATCH3, SB1_SCRATCH3, 1);
            var nextA = SB1_SCRATCH3[0];
            var nextB = SB1_SCRATCH3[1];
            /* @dqf:L196 [$ becklin] */
            var evictedAmp = 0;
            /* @dqf:L199 [? DAMPER] */
            if (((evenIn.length + oddIn.length) >= 8)) {
              var eTmp = evenIn.slice();
              var oTmp = oddIn.slice();
              var curA = frameIn.dcA;
              var curB = frameIn.dcB;
              var oldestU = 0;
              var validWindow = true;
              for (var s = 0; s < 8; s++) {
                var pullOdd = ((curA & 1) !== 0);
                if (pullOdd) {
                  if ((oTmp.length === 0)) {
                    validWindow = false;
                    break;
                  }
                  oldestU = itemToParityAmp20(oTmp.pop());
                } else {
                  if ((eTmp.length === 0)) {
                    validWindow = false;
                    break;
                  }
                  oldestU = itemToParityAmp20(eTmp.pop());
                }
                SB1_SCRATCH3[0] = curA;
                SB1_SCRATCH3[1] = curB;
                SB1_SCRATCH3[2] = oldestU;
                stepBlockRev_conveyor(chamber_conveyor, SB1_SCRATCH3, SB1_SCRATCH3, 1);
                curA = SB1_SCRATCH3[0];
                curB = SB1_SCRATCH3[1];
              }
              if ((((validWindow && (curA === 0)) && (curB === 0)) && (oldestU > 0))) {
                evictedAmp = oldestU;
                nextA = cleanZero((nextA - (ROSETTA_S20_CANCEL8_A * evictedAmp)));
                nextB = cleanZero((nextB - (ROSETTA_S20_CANCEL8_B * evictedAmp)));
              }
            }
            if (((Math.abs(nextA) > INT24_MAX) || (Math.abs(nextB) > INT24_MAX))) {
              throw new RangeError("dqf.sieve_kitter: S20 int24 register ceiling exceeded on ungrounded arbitrary DC state.");
            }
            var preloadBps = computeLine4PreloadBps(nextA, nextB);
            var outFrame = { "frameTag": "SIEVE_SPLIT_OUT", "dcA": nextA, "dcB": nextB, "preloadBps": preloadBps, "band": classifyPreloadBand4(preloadBps), "routedPort": isOdd, "evenBin": evenOut, "oddBin": oddOut };
            if ((evictedAmp > 0)) {
              outFrame.evictedAmp = cleanZero(evictedAmp);
            }
            return outFrame;
          }
          function stepSieveSplitRev(frameOut) {
            assertOrbitalPort("dqf.sieve_kitter", frameOut, "SIEVE_SPLIT_OUT", SIEVE_SPLIT_OUT_SCHEMA);
            /* @dqf:L257 [= MESH] */
            var evenPrev = copyIntArray(frameOut.evenBin);
            var oddPrev = copyIntArray(frameOut.oddBin);
            var evAmp = ((frameOut.evictedAmp !== undefined) ? frameOut.evictedAmp : 0);
            var workA = cleanZero((frameOut.dcA + (ROSETTA_S20_CANCEL8_A * evAmp)));
            var workB = cleanZero((frameOut.dcB + (ROSETTA_S20_CANCEL8_B * evAmp)));
            var pullOdd = (((workA & 1) !== 0) ? 1 : 0);
            var itemVal = 0;
            /* @dqf:L266 [| interface] */
            if ((pullOdd === 1)) {
              if ((oddPrev.length === 0)) {
                throw new RangeError("dqf.sieve_kitter.stepSieveSplitRev: oddBin empty on odd dcA parity.");
              }
              itemVal = oddPrev.pop();
              if (((itemVal & 1) === 0)) {
                throw new RangeError("dqf.sieve_kitter.stepSieveSplitRev: corrupted even item inside oddBin.");
              }
            } else {
              if ((evenPrev.length === 0)) {
                throw new RangeError("dqf.sieve_kitter.stepSieveSplitRev: evenBin empty on even dcA parity.");
              }
              itemVal = evenPrev.pop();
              if (((itemVal & 1) !== 0)) {
                throw new RangeError("dqf.sieve_kitter.stepSieveSplitRev: corrupted odd item inside evenBin.");
              }
            }
            /* @dqf:L285 [+ TORQUE] */
            var amp = itemToParityAmp20(itemVal);
            SB1_SCRATCH3[0] = workA;
            SB1_SCRATCH3[1] = workB;
            SB1_SCRATCH3[2] = amp;
            stepBlockRev_conveyor(chamber_conveyor, SB1_SCRATCH3, SB1_SCRATCH3, 1);
            return { "frameTag": "SIEVE_SPLIT_IN", "dcA": SB1_SCRATCH3[0], "dcB": SB1_SCRATCH3[1], "itemVal": cleanZero(itemVal), "evenBin": evenPrev, "oddBin": oddPrev };
          }
          function splitStreamZeroMask(cmdIn) {
            assertOrbitalPort("dqf.sieve_kitter", cmdIn, "SIEVE_STREAM_IN", STREAM_SPLIT_SCHEMA);
            /* @dqf:L303 [+ TORQUE] */
            var items = copyIntArray(cmdIn.items);
            var evenBin = [];
            var oddBin = [];
            var dcFramesFlat = [];
            var n = items.length;
            var idx = 0;
            var peakPreloadBps = 0;
            var _wbCap_1 = 4096, _wbCnt_1 = 0;
            while ((idx < n)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.sieve_kitter: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var winEnd = Math.min(n, (idx + 8));
              var dcA = 0;
              var dcB = 0;
              for (var k = idx; k < winEnd; k++) {
                var v = items[k];
                if (((v < 1) || (v > 65535))) {
                  throw new RangeError((("dqf.sieve_kitter.splitStreamZeroMask: item " + v) + " outside [1..65535] (CLASS-39)."));
                }
                if (((v & 1) !== 0)) {
                  oddBin.push(v);
                } else {
                  evenBin.push(v);
                }
                SB1_SCRATCH3[0] = dcA;
                SB1_SCRATCH3[1] = dcB;
                SB1_SCRATCH3[2] = itemToParityAmp20(v);
                stepBlockFwd_conveyor(chamber_conveyor, SB1_SCRATCH3, SB1_SCRATCH3, 1);
                dcA = SB1_SCRATCH3[0];
                dcB = SB1_SCRATCH3[1];
                var pBps = computeLine4PreloadBps(dcA, dcB);
                if ((pBps > peakPreloadBps)) {
                  peakPreloadBps = pBps;
                }
              }
              dcFramesFlat.push(dcA, dcB);
              idx = winEnd;
            }
            return { "frameTag": "SIEVE_STREAM_SPLIT", "evenBin": evenBin, "oddBin": oddBin, "dcFramesFlat": dcFramesFlat, "totalCount": cleanZero(n), "peakPreloadBps": cleanZero(peakPreloadBps), "peakBand": classifyPreloadBand4(peakPreloadBps) };
          }
          function rejoinStreamZeroMask(splitIn) {
            /* @dqf:L352 [| interface] */
            var probe = { "evenBin": (splitIn && splitIn.evenBin), "oddBin": (splitIn && splitIn.oddBin), "dcFramesFlat": (splitIn && splitIn.dcFramesFlat), "totalCount": (splitIn && splitIn.totalCount) };
            if ((splitIn && (splitIn.frameTag !== undefined))) {
              probe.frameTag = splitIn.frameTag;
            }
            assertOrbitalPort("dqf.sieve_kitter", probe, "SIEVE_STREAM_SPLIT", STREAM_REJOIN_SCHEMA);
            var evenStack = copyIntArray(probe.evenBin);
            var oddStack = copyIntArray(probe.oddBin);
            var dcFlat = copyIntArray(probe.dcFramesFlat);
            var total = probe.totalCount;
            if (((evenStack.length + oddStack.length) !== total)) {
              throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: bin count sum !== totalCount.");
            }
            var expectedWins = ((total === 0) ? 0 : cleanZero(Math.trunc(((total + 7)) / 8)));
            if ((dcFlat.length !== (expectedWins * 2))) {
              throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: dcFramesFlat length mismatch.");
            }
            /* @dqf:L375 [+ TORQUE] */
            var out = new Array(total);
            for (var w = (expectedWins - 1); w >= 0; w--) {
              var winStart = (w * 8);
              var winEnd = Math.min(total, (winStart + 8));
              var dcA = dcFlat[(w * 2)];
              var dcB = dcFlat[((w * 2) + 1)];
              for (var pos = (winEnd - 1); pos >= winStart; pos--) {
                var isOdd = ((dcA & 1) !== 0);
                var val = 0;
                if (isOdd) {
                  if ((oddStack.length === 0)) {
                    throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: oddBin underflow.");
                  }
                  val = oddStack.pop();
                } else {
                  if ((evenStack.length === 0)) {
                    throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: evenBin underflow.");
                  }
                  val = evenStack.pop();
                }
                out[pos] = cleanZero(val);
                SB1_SCRATCH3[0] = dcA;
                SB1_SCRATCH3[1] = dcB;
                SB1_SCRATCH3[2] = itemToParityAmp20(val);
                stepBlockRev_conveyor(chamber_conveyor, SB1_SCRATCH3, SB1_SCRATCH3, 1);
                dcA = SB1_SCRATCH3[0];
                dcB = SB1_SCRATCH3[1];
              }
              if (((dcA !== 0) || (dcB !== 0))) {
                throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: S38 window did not ground to #@(0,0).");
              }
            }
            return { "frameTag": "SIEVE_STREAM_IN", "items": out };
          }
          function dispenseBomKit(cmdIn) {
            assertOrbitalPort("dqf.sieve_kitter", cmdIn, "BOM_KIT_CMD", BOM_DISPENSE_SCHEMA);
            /* @dqf:L413 [$ becklin] */
            var evenPool = copyIntArray(cmdIn.evenBin);
            var oddPool = copyIntArray(cmdIn.oddBin);
            var reqs = copyIntArray(cmdIn.requiredItems);
            var totalBefore = (evenPool.length + oddPool.length);
            var kitTray = [];
            var pulledSlots = [];
            var missingItems = [];
            /* @dqf:L422 [% LEVER] */
            for (var i = 0; i < reqs.length; i++) {
              var reqId = reqs[i];
              if (((reqId < 1) || (reqId > 65535))) {
                throw new RangeError((("dqf.sieve_kitter.dispenseBomKit: required item " + reqId) + " outside [1..65535] (CLASS-39)."));
              }
              var targetBin = (((reqId & 1) !== 0) ? oddPool : evenPool);
              var hitIdx = targetBin.indexOf(reqId);
              if ((hitIdx >= 0)) {
                kitTray.push(targetBin[hitIdx]);
                pulledSlots.push(hitIdx);
                targetBin.splice(hitIdx, 1);
              } else {
                missingItems.push(reqId);
              }
            }
            return { "frameTag": "BOM_KIT_TRAY", "kitTray": kitTray, "pulledSlots": pulledSlots, "missingItems": missingItems, "evenBinRem": evenPool, "oddBinRem": oddPool, "kitComplete": ((missingItems.length === 0) ? 1 : 0), "conservedTotal": cleanZero(totalBefore) };
          }
          function restockBomKit(trayIn) {
            assertOrbitalPort("dqf.sieve_kitter", trayIn, "BOM_KIT_TRAY", BOM_RESTOCK_SCHEMA);
            /* @dqf:L452 [$ becklin] */
            var evenOut = copyIntArray(trayIn.evenBinRem);
            var oddOut = copyIntArray(trayIn.oddBinRem);
            var kit = copyIntArray(trayIn.kitTray);
            var slots = (Array.isArray(trayIn.pulledSlots) ? copyIntArray(trayIn.pulledSlots) : null);
            if (((slots !== null) && (slots.length !== kit.length))) {
              throw new RangeError("dqf.sieve_kitter.restockBomKit: pulledSlots length mismatch (CLASS-39).");
            }
            /* @dqf:L461 [% LEVER] */
            if ((slots !== null)) {
              for (var r = (kit.length - 1); r >= 0; r--) {
                var tid = kit[r];
                if (((tid < 1) || (tid > 65535))) {
                  throw new RangeError((("dqf.sieve_kitter.restockBomKit: tray item " + tid) + " outside [1..65535] (CLASS-39)."));
                }
                var dstBin = (((tid & 1) !== 0) ? oddOut : evenOut);
                var insIdx = slots[r];
                if (((insIdx < 0) || (insIdx > dstBin.length))) {
                  throw new RangeError((("dqf.sieve_kitter.restockBomKit: pulledSlots index " + insIdx) + " out of bounds."));
                }
                dstBin.splice(insIdx, 0, tid);
              }
            } else {
              for (var i = 0; i < kit.length; i++) {
                var tid2 = kit[i];
                if (((tid2 < 1) || (tid2 > 65535))) {
                  throw new RangeError((("dqf.sieve_kitter.restockBomKit: tray item " + tid2) + " outside [1..65535] (CLASS-39)."));
                }
                if (((tid2 & 1) !== 0)) {
                  oddOut.push(tid2);
                } else {
                  evenOut.push(tid2);
                }
              }
            }
            return { "frameTag": "BOM_RESTOCK_OUT", "evenBin": evenOut, "oddBin": oddOut, "restockedCount": cleanZero(kit.length), "totalItems": cleanZero((evenOut.length + oddOut.length)) };
          }
          function computeF11CheckBand(b1, b2, b3) {
            /* @dqf:L499 [% LEVER] */
            return cleanZero(((((b1 + (5 * b2)) + (6 * b3)) + 1) % 11));
          }
          function encodeToolBands4(specIn) {
            assertOrbitalPort("dqf.sieve_kitter", specIn, "TOOL_BAND_SPEC", TOOL_BAND_SPEC_SCHEMA);
            /* @dqf:L505 [% LEVER] */
            var b1 = specIn.b1;
            var b2 = specIn.b2;
            var b3 = specIn.b3;
            var c = computeF11CheckBand(b1, b2, b3);
            var sizeVal = ((b1 * 11) + b2);
            return { "frameTag": "TOOL_BAND_CODE", "bands4": [b1, b2, b3, c], "colors4": [F11_PALETTE_NAMES[b1], F11_PALETTE_NAMES[b2], F11_PALETTE_NAMES[b3], F11_PALETTE_NAMES[c]], "sizeIndex": cleanZero(sizeVal), "unitSystem": cleanZero(b3), "unitLabel": UNIT_MODE_LABELS[b3], "freeRollSafe": ((b2 >= 4) ? 1 : 0) };
          }
          function decodeOrHealToolBands4(obsIn) {
            assertOrbitalPort("dqf.sieve_kitter", obsIn, "TOOL_BAND_OBS", TOOL_BAND_OBS_SCHEMA);
            /* @dqf:L524 [| interface] */
            var raw4 = copyIntArray(obsIn.bands4);
            var driveAnchor = ((obsIn.driveAnchor !== undefined) ? obsIn.driveAnchor : 0);
            var erasureCount = 0;
            var erasurePos = (-1);
            for (var i = 0; i < 4; i++) {
              if (((raw4[i] < (-1)) || (raw4[i] > 10))) {
                throw new RangeError((((("dqf.sieve_kitter.decodeOrHealToolBands4: band[" + i) + "]=") + raw4[i]) + " outside [-1..10] (CLASS-39)."));
              }
              if ((raw4[i] === (-1))) {
                erasureCount += 1;
                erasurePos = i;
              }
            }
            if ((erasureCount > 1)) {
              return { "ok": 0, "status": "MULTI_ERASURE_REJECT", "bands4": raw4, "orientation": 0, "healedBand": (-1), "syndrome": (-1) };
            }
            /* @dqf:L542 [? DAMPER] */
            if ((erasureCount === 1)) {
              var h4 = raw4.slice();
              if ((erasurePos === 3)) {
                h4[3] = computeF11CheckBand(h4[0], h4[1], h4[2]);
              } else if ((erasurePos === 0)) {
                h4[0] = ((((((h4[3] - (5 * h4[1])) - (6 * h4[2])) - 1) % 11) + 11) % 11);
              } else if ((erasurePos === 1)) {
                var rhs1 = ((((((h4[3] - h4[0]) - (6 * h4[2])) - 1) % 11) + 11) % 11);
                h4[1] = ((rhs1 * 9) % 11);
              } else {
                var rhs2 = ((((((h4[3] - h4[0]) - (5 * h4[1])) - 1) % 11) + 11) % 11);
                h4[2] = ((rhs2 * 2) % 11);
              }
              if (((h4[2] < 0) || (h4[2] > 3))) {
                return { "ok": 0, "status": "UNIT_DOMAIN_FAULT", "bands4": h4, "orientation": 0, "healedBand": erasurePos, "syndrome": (-1) };
              }
              return { "ok": 1, "status": "HEALED_1BAND_ERASURE", "bands4": h4, "b1": h4[0], "b2": h4[1], "b3": h4[2], "checkBand": h4[3], "sizeIndex": cleanZero(((h4[0] * 11) + h4[1])), "orientation": 1, "flipped180": 0, "healedBand": erasurePos, "syndrome": 0 };
            }
            var expC = computeF11CheckBand(raw4[0], raw4[1], raw4[2]);
            var synd = ((((expC - raw4[3]) % 11) + 11) % 11);
            if (((synd === 0) && (raw4[2] <= 3))) {
              return { "ok": 1, "status": "UPRIGHT_VALID", "bands4": raw4, "b1": raw4[0], "b2": raw4[1], "b3": raw4[2], "checkBand": raw4[3], "sizeIndex": cleanZero(((raw4[0] * 11) + raw4[1])), "orientation": 1, "flipped180": 0, "healedBand": (-1), "syndrome": 0 };
            }
            if (((driveAnchor === 0) && (synd === 2))) {
              var inv4 = [raw4[3], raw4[2], raw4[1], raw4[0]];
              if ((((inv4[1] >= 4) && (inv4[2] <= 3)) && (computeF11CheckBand(inv4[0], inv4[1], inv4[2]) === inv4[3]))) {
                return { "ok": 1, "status": "INVERTED_180_CORRECTED", "bands4": inv4, "b1": inv4[0], "b2": inv4[1], "b3": inv4[2], "checkBand": inv4[3], "sizeIndex": cleanZero(((inv4[0] * 11) + inv4[1])), "orientation": (-1), "flipped180": 1, "healedBand": (-1), "syndrome": 2 };
              }
              if (((inv4[1] <= 3) && (inv4[2] <= 3))) {
                return { "ok": 0, "status": "COLOR_SUBSTITUTION_OR_AMBIGUOUS_ANCHOR_REQUIRED", "bands4": raw4, "orientation": 0, "healedBand": (-1), "syndrome": 2 };
              }
            }
            return { "ok": 0, "status": "COLOR_SUBSTITUTION_FAULT", "bands4": raw4, "orientation": 0, "healedBand": (-1), "syndrome": synd };
          }
          function routeS32CodonCarry(bitsIn) {
            assertOrbitalPort("dqf.sieve_kitter", bitsIn, "S32_CARRY_IN", S32_CARRY_SCHEMA);
            /* @dqf:L629 [= MESH] */
            var cStem = rosettaCStemCarry(bitsIn.s1, bitsIn.s2, bitsIn.r2);
            var rumerFlip = rosettaCStemCarry((1 - bitsIn.s1), (1 - bitsIn.s2), (1 - bitsIn.r2));
            var unitBin4 = (((((cStem) | 0) << (1)) | (bitsIn.s1 & 1)) & 3);
            return { "frameTag": "S32_CARRY_OUT", "cStem": cStem, "rumerFlip": rumerFlip, "involutionOk": ((rumerFlip === (1 - cStem)) ? 1 : 0), "unitBin4": cleanZero(unitBin4), "unitLabel": UNIT_MODE_LABELS[unitBin4] };
          }
          function computeLeadP0O1(pairIn) {
            assertOrbitalPort("dqf.sieve_kitter", pairIn, "GEOM_PAIR_IN", GEOM_PAIR_SCHEMA);
            /* @dqf:L645 [= MESH] */
            var vRho = rosettaLeadP0(pairIn.a, pairIn.b);
            return { "frameTag": "LEAD_P0_OUT", "a": cleanZero(pairIn.a), "b": cleanZero(pairIn.b), "leadP0": vRho };
          }
          function classifyL02Geometry(pairIn) {
            assertOrbitalPort("dqf.sieve_kitter", pairIn, "GEOM_PAIR_IN", GEOM_PAIR_SCHEMA);
            /* @dqf:L657 [- DIVERGE] */
            var normA = pairIn.a;
            var normB = pairIn.b;
            var chiralSign = 1;
            if (((normA < 0) || ((normA === 0) && (normB < 0)))) {
              normA = (-normA);
              normB = (-normB);
              chiralSign = (-1);
            }
            var enc = l02Port.ops.encodeFull(normA, normB, false);
            var leadP0 = rosettaLeadP0(normA, normB);
            var coreA = (Array.isArray(enc.oddCore) ? Number(enc.oddCore[0]) : 0);
            var coreB = (Array.isArray(enc.oddCore) ? Number(enc.oddCore[1]) : 0);
            var shapeClass = ((enc.dSnap === 0) ? "GROUND_DATUM" : ((enc.dSnap <= 2) ? "SUPERHIGHWAY_FASTENER" : ((enc.dSnap <= 4) ? "COMPACT_SOCKET_HEX" : "ELONGATED_WRENCH_SHAFT")));
            return { "frameTag": "GEOM_CLASS_OUT", "a": cleanZero(pairIn.a), "b": cleanZero(pairIn.b), "chiralSign": chiralSign, "leadP0": cleanZero(leadP0), "crcV2": cleanZero(enc.crcV2), "dSnap": cleanZero(enc.dSnap), "lRad": cleanZero(enc.lRad), "oddCore": [cleanZero(coreA), cleanZero(coreB)], "shapeClass": shapeClass };
          }
          function detectZone2Tumble(dimIn) {
            assertOrbitalPort("dqf.sieve_kitter", dimIn, "TUMBLE_DIM_IN", TUMBLE_SCHEMA);
            /* @dqf:L687 [- DIVERGE] */
            var L = dimIn.lengthMm10;
            var D = dimIn.diamMm10;
            var inZone2 = (((L >= D) && (L < (2 * D))) ? 1 : 0);
            var regime = ((L < D) ? "PANCAKE_WASHER_FLAT" : ((inZone2 === 1) ? "ZONE_II_STUBBY_TUMBLE" : "AXIAL_STABLE_DEEP"));
            return { "frameTag": "TUMBLE_AUDIT_OUT", "lengthMm10": L, "diamMm10": D, "tumbleRisk": inZone2, "requireVGrooveTrack": inZone2, "regime": regime };
          }
          function routeL12FeedBand(feedIn) {
            assertOrbitalPort("dqf.sieve_kitter", feedIn, "FEED_LOAD_IN", FEED_BAND_SCHEMA);
            /* @dqf:L704 [- DIVERGE] */
            var bps = feedIn.loadBps;
            var band = classifyPreloadBand4(bps);
            var action = ((band === 0) ? "FULL_FEED_ADVANCE" : ((band === 1) ? "SQUEEZE_FLOAT_NOMINAL" : ((band === 2) ? "POLARIZED_THROTTLE_50" : "TICK3_BYPASS_RECIRCULATE")));
            return { "frameTag": "FEED_ROUTE_OUT", "loadBps": bps, "band": band, "recirculate": ((band >= 3) ? 1 : 0), "action": action };
          }
          function runConfiguredSieve(sb1SpecOrCode, payloadIn) {
            /* @dqf:L719 [- DIVERGE] */
            var cfg = decodeSB1Strict(encodeSB1Strict(sb1SpecOrCode));
            if ((cfg.sieveMode === 1)) {
              return decodeOrHealToolBands4({ "bands4": ((payloadIn && payloadIn.bands4) ? payloadIn.bands4 : [1, 5, cfg.unitSystem, computeF11CheckBand(1, 5, cfg.unitSystem)]), "driveAnchor": cfg.driveAnchor });
            }
            if ((cfg.sieveMode === 2)) {
              return dispenseBomKit(payloadIn);
            }
            if ((cfg.sieveMode === 3)) {
              var geom = classifyL02Geometry(((payloadIn && (payloadIn.a !== undefined)) ? payloadIn : { "a": 172, "b": 120 }));
              var tum = ((cfg.tumbleGuard === 1) ? detectZone2Tumble({ "lengthMm10": Math.max(1, Math.abs(geom.a)), "diamMm10": Math.max(1, Math.abs(geom.b)) }) : null);
              return { "geom": geom, "tumble": tum, "unitSystem": cfg.unitSystem };
            }
            var splitRes = splitStreamZeroMask(((payloadIn && payloadIn.items) ? payloadIn : { "items": [10, 13, 14, 17] }));
            var feed = routeL12FeedBand({ "loadBps": splitRes.peakPreloadBps });
            return { "split": splitRes, "feed": feed, "targetBand": cfg.preloadBand, "autoRecirculated": (((cfg.recircAuto === 1) && (feed.recirculate === 1)) ? 1 : 0) };
          }
          function verifyCompiledBrick() {
            var dChamber_conveyor = chamber_conveyor.stepBusFwd([54794158, 54794158, 54794158]);
            var bChamber_conveyor = chamber_conveyor.stepBusRev(dChamber_conveyor);
            if (!DQF.deepEq(bChamber_conveyor, [54794158, 54794158, 54794158])) return false;
            var threwFuse_conveyor = false;
            try { chamber_conveyor.stepBusFwd([4294967295, 54794158, 54794158]); } catch (ef) { threwFuse_conveyor = ef instanceof RangeError; }
            if (!threwFuse_conveyor || chamber_conveyor.inspectBus().tripped !== 1) return false;
            if (!rawSB1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeSB1Strict(110592); },
              function () { decodeSB1Strict((106496 * 2 + 1) / 2); },
              function () { decodeSB1Strict(-1 * 0); },
              function () { unpackAndHealSB1Strict("ZZ900000000"); },
              function () { encodeSB1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            var refStep = s20Port.stepFwd({ "dc": [19, (-13)], "amp": 11 });
            var chStep = stepSignedFwd_conveyor(chamber_conveyor, [19, (-13), 11]);
            if (!(((chStep[0] === refStep.dc[0]) && (chStep[1] === refStep.dc[1])))) return false;
            var busSnap = inspectBus_conveyor(chamber_conveyor);
            if (!((((busSnap.railR === 54794158) && (busSnap.tripped === 0)) && (busSnap.stages[0].delta[0] === 19)))) return false;
            var stream19 = [10, 13, 8, 17, 12, 19, 14, 11, 21, 6, 15, 4, 9, 22, 7, 18, 5, 16, 3];
            var sp = splitStreamZeroMask({ "items": stream19 });
            if (!((((sp.evenBin.length + sp.oddBin.length) === 19) && (sp.dcFramesFlat.length === 6)))) return false;
            if (!((sp.peakPreloadBps > 0))) return false;
            var rj = rejoinStreamZeroMask(sp);
            if (!(DQF.deepEq(rj.items, stream19))) return false;
            var max8 = splitStreamZeroMask({ "items": [20, 20, 20, 20, 20, 20, 20, 20] });
            if (!(((max8.peakPreloadBps === 4142) && (max8.peakBand === 3)))) return false;
            var conv = { "frameTag": "SIEVE_SPLIT_IN", "dcA": 0, "dcB": 0, "itemVal": 20, "evenBin": [], "oddBin": [] };
            var outs = [];
            for (var t = 0; t < 16; t++) {
              var stepItem = ((((t * 7) + 5) % 20) + 1);
              var fOut = stepSieveSplitFwd({ "frameTag": "SIEVE_SPLIT_IN", "dcA": conv.dcA, "dcB": conv.dcB, "itemVal": stepItem, "evenBin": conv.evenBin, "oddBin": conv.oddBin });
              outs.push(fOut);
              conv = fOut;
            }
            var revCur = outs[(outs.length - 1)];
            for (var rt = (outs.length - 1); rt >= 0; rt--) {
              var stepIn = stepSieveSplitRev({ "frameTag": "SIEVE_SPLIT_OUT", "dcA": revCur.dcA, "dcB": revCur.dcB, "evictedAmp": (outs[rt].evictedAmp || 0), "evenBin": revCur.evenBin, "oddBin": revCur.oddBin });
              revCur = stepIn;
            }
            if (!(((((revCur.dcA === 0) && (revCur.dcB === 0)) && (revCur.evenBin.length === 0)) && (revCur.oddBin.length === 0)))) return false;
            var sp4 = splitStreamZeroMask({ "items": [10, 14, 13, 17] });
            var kit4 = dispenseBomKit({ "evenBin": sp4.evenBin, "oddBin": sp4.oddBin, "requiredItems": [10, 13, 99] });
            if (!((((kit4.kitTray.length === 2) && (kit4.missingItems.length === 1)) && (kit4.kitComplete === 0)))) return false;
            var rest4 = restockBomKit(kit4);
            var rej4 = rejoinStreamZeroMask({ "evenBin": rest4.evenBin, "oddBin": rest4.oddBin, "dcFramesFlat": sp4.dcFramesFlat, "totalCount": sp4.totalCount });
            if (!(DQF.deepEq(rej4.items, [10, 14, 13, 17]))) return false;
            for (var b1 = 0; b1 < 11; b1++) {
              for (var b2 = 0; b2 < 11; b2++) {
                for (var b3 = 0; b3 < 4; b3++) {
                  var enc = encodeToolBands4({ "b1": b1, "b2": b2, "b3": b3 });
                  var cleanDec = decodeOrHealToolBands4({ "bands4": enc.bands4, "driveAnchor": 0 });
                  if (!((((((cleanDec.ok === 1) && (cleanDec.orientation === 1)) && (cleanDec.b1 === b1)) && (cleanDec.b2 === b2)) && (cleanDec.b3 === b3)))) return false;
                  for (var ep = 0; ep < 4; ep++) {
                    var erased = enc.bands4.slice();
                    erased[ep] = (-1);
                    var healed = decodeOrHealToolBands4({ "bands4": erased, "driveAnchor": 1 });
                    if (!((((((healed.ok === 1) && (healed.healedBand === ep)) && (healed.b1 === b1)) && (healed.b2 === b2)) && (healed.b3 === b3)))) return false;
                  }
                  var smudged = [b1, b2, b3, ((enc.bands4[3] + 9) % 11)];
                  if (!((decodeOrHealToolBands4({ "bands4": smudged, "driveAnchor": 0 }).ok === 0))) return false;
                  if (!((decodeOrHealToolBands4({ "bands4": smudged, "driveAnchor": 1 }).ok === 0))) return false;
                  var flipped = [enc.bands4[3], enc.bands4[2], enc.bands4[1], enc.bands4[0]];
                  var flipDec = decodeOrHealToolBands4({ "bands4": flipped, "driveAnchor": 0 });
                  if ((b2 >= 4)) {
                    if (!(((((((flipDec.ok === 1) && (flipDec.orientation === (-1))) && (flipDec.flipped180 === 1)) && (flipDec.b1 === b1)) && (flipDec.b2 === b2)) && (flipDec.b3 === b3)))) return false;
                  } else {
                    if (!((flipDec.ok === 0))) return false;
                  }
                }
              }
            }
            var gPos = classifyL02Geometry({ "a": 172, "b": 120 });
            var gNeg = classifyL02Geometry({ "a": (-172), "b": (-120) });
            if (!(((((((gPos.dSnap === 4) && (gNeg.dSnap === 4)) && (gPos.leadP0 === 4)) && (gPos.lRad === 13)) && (gPos.oddCore[0] === 43)) && (gNeg.oddCore[0] === 43)))) return false;
            if (!((((computeLeadP0O1({ "a": 0, "b": 4 }).leadP0 === 5) && (computeLeadP0O1({ "a": 8, "b": 0 }).leadP0 === 6)) && (computeLeadP0O1({ "a": 8, "b": 2 }).leadP0 === 3)))) return false;
            if (!((routeS32CodonCarry({ "s1": 1, "s2": 0, "r2": 1 }).involutionOk === 1))) return false;
            if (!((detectZone2Tumble({ "lengthMm10": 140, "diamMm10": 100 }).tumbleRisk === 1))) return false;
            if (!(((routeL12FeedBand({ "loadBps": 2450 }).band === 1) && (routeL12FeedBand({ "loadBps": 4200 }).recirculate === 1)))) return false;
            if (!((runConfiguredSieve(SB1_PRESETS[0].spec, { "items": [20, 20, 20, 20, 20, 20, 20, 20] }).autoRecirculated === 1))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_conveyor,
            stepBusRev: pubStepBusRev_conveyor,
            stepBlockFwd: pubStepBlockFwd_conveyor,
            stepBlockRev: pubStepBlockRev_conveyor,
            inspectBus: pubInspectBus_conveyor,
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            F11_PALETTE_NAMES: F11_PALETTE_NAMES,
            UNIT_MODE_LABELS: UNIT_MODE_LABELS,
            SB1_BASE: 106496,
            SB1_SPAN: 4096,
            DATUM_CODE: encodeSB1Strict(SB1_PRESETS[0].spec),
            PRESETS: SB1_PRESETS,
            packPatchHex: packSB1HexStrict,
            unpackAndHealPatchHex: unpackAndHealSB1Strict,
            getPresetById: rawSB1Codec.getPresetById,
            computeLine4PreloadBps: computeLine4PreloadBps,
            stepSieveSplitFwd: stepSieveSplitFwd,
            stepSieveSplitRev: stepSieveSplitRev,
            splitStreamZeroMask: splitStreamZeroMask,
            rejoinStreamZeroMask: rejoinStreamZeroMask,
            dispenseBomKit: dispenseBomKit,
            restockBomKit: restockBomKit,
            encodeToolBands4: encodeToolBands4,
            decodeOrHealToolBands4: decodeOrHealToolBands4,
            routeS32CodonCarry: routeS32CodonCarry,
            computeLeadP0O1: computeLeadP0O1,
            classifyL02Geometry: classifyL02Geometry,
            detectZone2Tumble: detectZone2Tumble,
            routeL12FeedBand: routeL12FeedBand,
            runConfiguredSieve: runConfiguredSieve
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: function () { return encodeSB1Strict(SB1_PRESETS[0].spec); },
            encode: encodeSB1Strict,
            decode: decodeSB1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_sieve_kitter);
    })();

    return DQF;
  }

  install_sieve_kitter._dqfInstallId = "install_sieve_kitter";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_sieve_kitter);
  }
  if (root && root.DQF) {
    root.DQF.install_sieve_kitter = install_sieve_kitter;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_sieve_kitter: install_sieve_kitter };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
