/* @dqf-generated-from src/dqf/rosetta_seeds.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/rosetta_seeds.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/rosetta_seeds.cart.dqf
 * Bricks (9): dqf.orbital_wave_transducer, dqf.sub_transient_air, dqf.sub_periodic_attack, dqf.sub_periodic_sustain, dqf.sub_dual_decay, dqf.base_string, dqf.base_glottis, dqf.base_membrane, dqf.base_plate
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_rosetta_seeds(DQF) {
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
        id: "dqf.orbital_wave_transducer",
        kind: "stepper",
        requires: ["dqf.osc_rotor", "dqf.env_s20", "dqf.air_s17", "dqf.prng_weyl", "dqf.music_core"],
        pins: { in: "orbital_wave_state", out: "orbital_wave_state" },
        doc: {
          summary: "Unified O(1) bidirectional Coupled-Orbit <-> Wave SISO base transducer: steps closed multi-rotor state Omega_t ([S27]+[S38] constant-ellipse det==1 rotors with Cayley rational quadrature phase coupling, [S20]+[S38] 8-tick damper, finite-support [S17] contact transient) forward and backward to 0 LSB across String+Wood (0), Membrane (1), B20 Bronze Plate (2), and Glottis (3).",
          in: "ORBITAL_WAVE_STATE { frameTag: 'ORBITAL_WAVE_STATE', seedTopology: 0..3, unitySplitBps4, rotors: intVec[4..24], pluckNode, cissDir, dcA, dcB, s20Tick, relaxI, errIn, attackQ20, sustainQ20, attackTau, sustainTau, weylK, wordIdx, rngU32, tickIdx, waveA, waveB }",
          out: "{ state: ORBITAL_WAVE_STATE, receipt: { dRelax, dAttack, dSustain, dDcFoldA, dDcFoldB } } with stepRev(stepFwd(Omega_t)) === Omega_t to 0 LSB",
          rosettaRef: ["KERNEL", "L01", "S17", "S19", "S20", "S21", "S26", "S33", "S34", "S36", "S38"],
          guards: ["Reject all out-of-domain integers, non-10000 unitySplitBps4 tuples, NaN, -0, and foreign keys at ingress via DQF.assertOrbitalPort (0 silent clampInt coercion, CLASS-39).", "Generate dispersive string bloom and dense B20 bronze shimmer via continuous Cayley rational unit-circle phase coupling across constant-ellipse [S27] rotors with finite-support (<4 ms) [S17] stick/pick contact extinction (0 delay lines, 0 sustain noise static, 0 waveform jump clicks).", "Emit strictly compact transition delta receipts { dRelax, dAttack, dSustain, dDcFoldA, dDcFoldB } (0 state snapshots, CLASS-21 state-coupled)."]
        },
        datum: function () { return {"frameTag": "ORBITAL_WAVE_STATE", "seedTopology": 0, "unitySplitBps4": [5858, 2426, 1005, 711], "rotors": [180200, 16776974, 16776974, 0], "pluckNode": 5, "cissDir": 1, "dcA": 17, "dcB": -12, "s20Tick": 3, "relaxI": 360, "errIn": 0, "attackQ20": 524288, "sustainQ20": 1048576, "attackTau": 1680, "sustainTau": 44000, "weylK": 17, "wordIdx": 0, "rngU32": 2654435769, "tickIdx": 63, "waveA": 0, "waveB": 1246742}; },
        create: function (ports) {
          var oscPort = ports["dqf.osc_rotor"];
          var envPort = ports["dqf.env_s20"];
          var airPort = ports["dqf.air_s17"];
          var prngPort = ports["dqf.prng_weyl"];
          var corePort = ports["dqf.music_core"];
          var ONE_Q24 = 16777216;
          var ONE_Q20 = 1048576;
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var GLOTTAL_CLOSED_COS_Q10 = -741;
          var GLOTTAL_OPEN_SPAN_Q10 = 1765;
          var DEFAULT_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var PLUCK_STRIDE_8 = 21;
          var PLUCK_SIN_8 = new Int16Array([0]);
          var SCHEMA_ORBIT_SPEC = {"seedTopology": {"kind": "int", "min": 0, "max": 3}, "ratioNum": {"kind": "int", "min": 1, "max": 67108863}, "ratioDen": {"kind": "int", "min": 3, "max": 134217726}, "freqTenths": {"kind": "int", "min": 100, "max": 192000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "pluckNode": {"kind": "int", "min": 2, "max": 9}, "cissDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "unitySplitBps4": {"kind": "unity4"}, "attackTau": {"kind": "int", "min": 1, "max": 960000}, "sustainTau": {"kind": "int", "min": 1, "max": 960000}, "relaxI": {"kind": "int", "min": -4800, "max": 4800}, "saltU32": {"kind": "int", "min": 1, "max": 4294967295}};
          var SCHEMA_ORBIT_STATE = {"seedTopology": {"kind": "int", "min": 0, "max": 3, "required": true}, "unitySplitBps4": {"kind": "unity4", "required": true}, "rotors": {"kind": "intVec", "minLen": 4, "maxLen": 24, "elemMin": -67108864, "elemMax": 67108864, "strideMod": 4, "required": true}, "pluckNode": {"kind": "int", "min": 2, "max": 9}, "cissDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "dcA": {"kind": "int", "min": -281474976710655, "max": 281474976710655, "required": true}, "dcB": {"kind": "int", "min": -281474976710655, "max": 281474976710655, "required": true}, "s20Tick": {"kind": "int", "min": 0, "max": 7, "required": true}, "relaxI": {"kind": "int", "min": -4800, "max": 4800, "required": true}, "errIn": {"kind": "int", "min": -1200, "max": 1200}, "attackQ20": {"kind": "int", "min": 0, "max": 2097152, "required": true}, "sustainQ20": {"kind": "int", "min": 0, "max": 2097152, "required": true}, "attackTau": {"kind": "int", "min": 1, "max": 960000, "required": true}, "sustainTau": {"kind": "int", "min": 1, "max": 960000, "required": true}, "weylK": {"kind": "int", "min": 0, "max": 2377, "required": true}, "wordIdx": {"kind": "int", "min": 0, "max": 238, "required": true}, "rngU32": {"kind": "int", "min": 1, "max": 4294967295, "required": true}, "tickIdx": {"kind": "int", "min": 0, "max": 2147483647, "required": true}, "waveA": {"kind": "int", "min": -8388607, "max": 8388607}, "waveB": {"kind": "int", "min": -8388607, "max": 8388607}};
          var SCHEMA_ORBIT_RECEIPT = {"dRelax": {"kind": "int", "min": -4800, "max": 4800, "required": true}, "dAttack": {"kind": "int", "min": -2097152, "max": 2097152, "required": true}, "dSustain": {"kind": "int", "min": -2097152, "max": 2097152, "required": true}, "dDcFoldA": {"kind": "int", "min": -281474976710655, "max": 281474976710655, "required": true}, "dDcFoldB": {"kind": "int", "min": -281474976710655, "max": 281474976710655, "required": true}};
          var SCHEMA_ORBIT_BUNDLE = {"state": {"kind": "frame", "required": true}, "receipt": {"kind": "frame", "required": true}};
          function buildPluckCombTableQ10(oscOps, maxNodeIn, maxHarmIn) {
            /* @dqf:L123 [= MESH] */
            var maxNode = clampIntV3(maxNodeIn, 2, 12);
            var maxHarm = clampIntV3(maxHarmIn, 1, 32);
            var stride = (maxHarm + 1);
            var table = new Int16Array(((maxNode + 1) * stride));
            for (var nNode = 2; nNode <= maxNode; nNode++) {
              for (var h = 1; h <= maxHarm; h++) {
                var mod2N = (h % (2 * nNode));
                var valQ10 = 0;
                if (((mod2N !== 0) && (mod2N !== nNode))) {
                  var sign = ((mod2N > nNode) ? (-1) : 1);
                  var remN = ((mod2N > nNode) ? (mod2N - nNode) : mod2N);
                  var folded = ((remN > (nNode - remN)) ? (nNode - remN) : remN);
                  if (((2 * folded) === nNode)) {
                    valQ10 = ONE_Q10;
                  } else {
                    var reg = oscOps.createRotorReg(folded, (2 * nNode));
                    oscOps.stepRotorFwdInto(reg);
                    valQ10 = clampIntV3(truncDivV3((reg[4] + 8192), ONE_Q14), 0, ONE_Q10);
                  }
                  valQ10 = (sign * valQ10);
                }
                table[((nNode * stride) + h)] = cleanZero(valQ10);
              }
            }
            return table;
          }
          function calcModulatedRotorW(seedTopology, wBase, relaxI) {
            /* @dqf:L153 [= MESH] */
            if ((relaxI === 0)) {
              return wBase;
            }
            if ((seedTopology === 0)) {
              if ((wBase >= 26000000)) {
                return wBase;
              }
              var multStr14 = clampIntV3((ONE_Q14 + Math.max(0, relaxI)), ONE_Q14, 18432);
              return clampIntV3(truncDivV3((wBase * multStr14), ONE_Q14), 4, 28000000);
            }
            if ((seedTopology === 1)) {
              if ((wBase >= 26000000)) {
                return wBase;
              }
              var multMem10 = (ONE_Q10 + Math.max(0, relaxI));
              return clampIntV3(truncDivV3((wBase * multMem10), ONE_Q10), 4, 28000000);
            }
            if ((seedTopology === 2)) {
              if ((wBase >= 26000000)) {
                return wBase;
              }
              var multPlt14 = clampIntV3((ONE_Q14 + Math.max(0, relaxI)), ONE_Q14, 17408);
              return clampIntV3(truncDivV3((wBase * multPlt14), ONE_Q14), 4, 28000000);
            }
            if ((seedTopology === 3)) {
              var c = clampIntV3(cleanZero(Math.trunc((relaxI) / 4)), (-400), 400);
              var lin = truncDivV3((c * 9689), ONE_Q10);
              var multGlo14 = clampIntV3((ONE_Q14 + lin), 8192, 32768);
              return clampIntV3(truncDivV3((wBase * multGlo14), ONE_Q14), 4, 33554176);
            }
            return wBase;
          }
          function validateRotorsTuple(rotors) {
            /* @dqf:L189 [| interface] */
            var len = rotors.length;
            var out = new Array(len);
            for (var r = 0; r < len; r += 4) {
              var w = rotors[r];
              var x0 = rotors[(r + 1)];
              var x = rotors[(r + 2)];
              var y = rotors[(r + 3)];
              if (((w < 4) || (w > 33554176))) {
                throw new RangeError((("SISO Orbital Port Gate at 'dqf.orbital_wave_transducer': rotor wQ24=" + w) + " out of [4..33554176] (CLASS-39)."));
              }
              if (((x0 < 1048576) || (x0 > ONE_Q24))) {
                throw new RangeError((("SISO Orbital Port Gate at 'dqf.orbital_wave_transducer': rotor x0Q24=" + x0) + " out of [1048576..16777216] (CLASS-39)."));
              }
              out[r] = w;
              out[(r + 1)] = x0;
              out[(r + 2)] = cleanZero(x);
              out[(r + 3)] = cleanZero(y);
            }
            return out;
          }
          function coupleQuadQ14(cCar, sCar, sMod, depthQ14, out2) {
            /* @dqf:L213 [= MESH] */
            if (((depthQ14 <= 0) || (sMod === 0))) {
              out2[0] = cCar;
              out2[1] = sCar;
              return out2;
            }
            var t12 = clampIntV3(cleanZero(Math.trunc(((depthQ14 * sMod)) / 65536)), (-12288), 12288);
            var tSq = (t12 * t12);
            var oneSq = 16777216;
            var den = (oneSq + tSq);
            var mc14 = truncDivV3(((oneSq - tSq) * ONE_Q14), den);
            var ms14 = truncDivV3(((8192 * t12) * ONE_Q14), den);
            out2[0] = truncDivV3(((cCar * mc14) - (sCar * ms14)), ONE_Q14);
            out2[1] = truncDivV3(((sCar * mc14) + (cCar * ms14)), ONE_Q14);
            return out2;
          }
          function cmulQ14(a2, b2, out2) {
            /* @dqf:L232 [= MESH] */
            var c = truncDivV3(((a2[0] * b2[0]) - (a2[1] * b2[1])), ONE_Q14);
            var s = truncDivV3(((a2[1] * b2[0]) + (a2[0] * b2[1])), ONE_Q14);
            out2[0] = cleanZero(c);
            out2[1] = cleanZero(s);
            return out2;
          }
          function cmulConjQ14(a2, b2, out2) {
            /* @dqf:L242 [= MESH] */
            var c = truncDivV3(((a2[0] * b2[0]) + (a2[1] * b2[1])), ONE_Q14);
            var s = truncDivV3(((a2[1] * b2[0]) - (a2[0] * b2[1])), ONE_Q14);
            out2[0] = cleanZero(c);
            out2[1] = cleanZero(s);
            return out2;
          }
          function extractRotorQ14(oscOps, rotors, baseIdx, out2) {
            /* @dqf:L252 [= MESH] */
            var w = rotors[baseIdx];
            var x0 = rotors[(baseIdx + 1)];
            var x = rotors[(baseIdx + 2)];
            var y = rotors[(baseIdx + 3)];
            var cos24 = oscOps.projectCosQ24(w, x0, x, y);
            out2[0] = floorDivPow2V3(cos24, ONE_Q10);
            out2[1] = floorDivPow2V3(y, ONE_Q10);
            return out2;
          }
          function projectOrbitWave(topo, unity4, rotors, pluckNode, cissDir, atkQ20, susQ20, weylK, wordIdx, rngU32, outPair2) {
            /* @dqf:L265 [= MESH] */
            var oscOps = oscPort.ops;
            var airOps = airPort.ops;
            var u0 = unity4[0];
            var u1 = unity4[1];
            var u2 = unity4[2];
            var u3 = unity4[3];
            var airQ10 = airOps.projectAirQ10(weylK, wordIdx, ((rngU32) >>> 0));
            var atkQ10 = (((atkQ20 - (atkQ20 & 1023)) / 1024) || 0);
            var susQ10 = (((susQ20 - (susQ20 & 1023)) / 1024) || 0);
            var atk14 = (((atkQ20 - (atkQ20 & 63)) / 64) || 0);
            var sus14 = (((susQ20 - (susQ20 & 63)) / 64) || 0);
            var susSq14 = truncDivV3((sus14 * sus14), ONE_Q14);
            var w0 = rotors[0];
            var x0_0 = rotors[1];
            var x_0 = rotors[2];
            var y_0 = rotors[3];
            var cos0Q24 = oscOps.projectCosQ24(w0, x0_0, x_0, y_0);
            var sin0Q20 = (((y_0 - (y_0 & 15)) / 16) || 0);
            var cos0Q20 = (((cos0Q24 - (cos0Q24 & 15)) / 16) || 0);
            var rawA = 0;
            var rawB = 0;
            if ((topo === 0)) {
              var pNode = pluckNode;
              if ((rotors.length >= 24)) {
                var r0q = [0, 0];
                var r1q = [0, 0];
                var r2q = [0, 0];
                var r3q = [0, 0];
                var r4q = [0, 0];
                var r5q = [0, 0];
                extractRotorQ14(oscOps, rotors, 0, r0q);
                extractRotorQ14(oscOps, rotors, 4, r1q);
                extractRotorQ14(oscOps, rotors, 8, r2q);
                extractRotorQ14(oscOps, rotors, 12, r3q);
                extractRotorQ14(oscOps, rotors, 16, r4q);
                extractRotorQ14(oscOps, rotors, 20, r5q);
                var susCu14 = truncDivV3((susSq14 * sus14), ONE_Q14);
                var atkSq14 = truncDivV3((atk14 * atk14), ONE_Q14);
                var strRise14 = clampIntV3(((ONE_Q14 - atk14) * 64), 0, ONE_Q14);
                var kWood14 = truncDivV3(((atk14 * 900) + (susSq14 * 180)), ONE_Q14);
                var q0 = [0, 0];
                coupleQuadQ14(r0q[0], r0q[1], r5q[1], kWood14, q0);
                var s6 = truncDivV3(((r1q[1] * r3q[0]) + (r1q[0] * r3q[1])), ONE_Q14);
                var c6 = truncDivV3(((r1q[0] * r3q[0]) - (r1q[1] * r3q[1])), ONE_Q14);
                var s7 = truncDivV3(((r1q[1] * r4q[0]) + (r1q[0] * r4q[1])), ONE_Q14);
                var c7 = truncDivV3(((r1q[0] * r4q[0]) - (r1q[1] * r4q[1])), ONE_Q14);
                var s8 = truncDivV3(((2 * r3q[1]) * r3q[0]), ONE_Q14);
                var c8 = truncDivV3(((r3q[0] * r3q[0]) - (r3q[1] * r3q[1])), ONE_Q14);
                var s9 = truncDivV3(((r2q[1] * c6) + (r2q[0] * s6)), ONE_Q14);
                var s10 = truncDivV3(((2 * r4q[1]) * r4q[0]), ONE_Q14);
                var c10 = truncDivV3(((r4q[0] * r4q[0]) - (r4q[1] * r4q[1])), ONE_Q14);
                var s11 = truncDivV3(((r4q[1] * c6) + (r4q[0] * s6)), ONE_Q14);
                var s12 = truncDivV3(((2 * s6) * c6), ONE_Q14);
                var c12 = truncDivV3(((c6 * c6) - (s6 * s6)), ONE_Q14);
                var s13 = truncDivV3(((r4q[1] * c8) + (r4q[0] * s8)), ONE_Q14);
                var s14 = truncDivV3(((2 * s7) * c7), ONE_Q14);
                var s15 = truncDivV3(((r4q[1] * c10) + (r4q[0] * s10)), ONE_Q14);
                var s16 = truncDivV3(((2 * s8) * c8), ONE_Q14);
                var s17 = truncDivV3(((r4q[1] * c12) + (r4q[0] * s12)), ONE_Q14);
                var s18 = truncDivV3(((s6 * c12) + (c6 * s12)), ONE_Q14);
                var s19 = truncDivV3(((s7 * c12) + (c7 * s12)), ONE_Q14);
                var s20 = truncDivV3(((2 * s10) * c10), ONE_Q14);
                var modesSin20 = [q0[1], r1q[1], r2q[1], r3q[1], r4q[1], s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20];
                var vertEnv14 = truncDivV3(((sus14 * 11200) + (susSq14 * 5184)), ONE_Q14);
                var maxHarm = clampIntV3(truncDivV3(24000000, Math.max(1, w0)), 1, 20);
                var strMid14 = 0;
                var strSide14 = 0;
                for (var h = 1; h <= 20; h++) {
                  if ((h <= maxHarm)) {
                    var comb = PLUCK_SIN_8[((pNode * PLUCK_STRIDE_8) + h)];
                    if ((comb !== 0)) {
                      var effComb = ((h === 1) ? Math.max(820, Math.abs(comb)) : comb);
                      var hEnv14 = ((h === 1) ? vertEnv14 : ((h === 2) ? truncDivV3(((sus14 * 10200) + (susSq14 * 6184)), ONE_Q14) : ((h <= 4) ? truncDivV3(((sus14 * 6400) + (susSq14 * 9984)), ONE_Q14) : ((h <= 8) ? truncDivV3(((susSq14 * 9400) + (atk14 * 6984)), ONE_Q14) : ((h <= 13) ? truncDivV3(((susCu14 * 6400) + (atk14 * 9984)), ONE_Q14) : truncDivV3(((atkSq14 * 9200) + (atk14 * 7184)), ONE_Q14))))));
                      var tiltQ10 = ((h === 1) ? 1120 : truncDivV3((22 * ONE_Q10), (14 + (3 * h))));
                      var part14 = truncDivV3((truncDivV3((modesSin20[(h - 1)] * effComb), ONE_Q10) * tiltQ10), ONE_Q10);
                      var term14 = truncDivV3((part14 * hEnv14), ONE_Q14);
                      strMid14 += term14;
                      if (((h & 1) === 0)) {
                        strSide14 += cleanZero(Math.trunc((term14) / 3));
                      } else {
                        strSide14 -= cleanZero(Math.trunc((term14) / 4));
                      }
                    }
                  }
                }
                var woodKnock14 = truncDivV3((r5q[1] * truncDivV3((atkSq14 * atk14), ONE_Q14)), (3 * ONE_Q14));
                var prevK0 = corePort.ops.stepWeyl2378Rev(weylK);
                var prevW0 = ((wordIdx + 238) % 239);
                var prevR0 = ((prngPort.stepRev(rngU32)) >>> 0);
                var airPrevQ10 = airOps.projectAirQ10(prevK0, prevW0, prevR0);
                var pickRem = Math.max(0, (atkQ10 - 936));
                var pickEnv14 = truncDivV3((clampIntV3(cleanZero(Math.trunc((((pickRem * pickRem) * 211)) / 100)), 0, ONE_Q14) * strRise14), ONE_Q14);
                var bevelDiff14 = ((airQ10 - airPrevQ10) * 9);
                var pickA = cleanZero(Math.trunc(((truncDivV3((bevelDiff14 * pickEnv14), ONE_Q14) * u3)) / 24));
                var strMid = cleanZero(Math.trunc((((strMid14 + woodKnock14) * ((u0 + u1) + u2))) / 128));
                var strSide = cleanZero(Math.trunc(((truncDivV3(((strSide14 + truncDivV3((r0q[0] * sus14), (6 * ONE_Q14))) * strRise14), ONE_Q14) * (u0 + u1))) / 160));
                rawA = (strMid + pickA);
                rawB = ((cissDir * strSide) + cleanZero(Math.trunc((pickA) / 3)));
              } else {
                var pickRem = Math.max(0, (atkQ10 - 920));
                var pickEnv14 = cleanZero(Math.trunc((((pickRem * pickRem) * 1514)) / 1000));
                var c1 = PLUCK_SIN_8[((pNode * PLUCK_STRIDE_8) + 1)];
                var susSumA = truncDivV3((sin0Q20 * c1), ONE_Q10);
                var susSumB = truncDivV3((cos0Q20 * c1), ONE_Q10);
                var atkSumA = 0;
                var atkSumB = 0;
                var uPrev = ONE_Q20;
                var uCur = (2 * cos0Q20);
                for (var h = 2; h <= 8; h++) {
                  var sinH = truncDivV3((sin0Q20 * uCur), ONE_Q20);
                  var comb = PLUCK_SIN_8[((pNode * PLUCK_STRIDE_8) + h)];
                  if ((comb !== 0)) {
                    if ((h <= 3)) {
                      var wSus = truncDivV3((comb * ((h === 2) ? 640 : 420)), ONE_Q10);
                      var tSus = truncDivV3((sinH * wSus), ONE_Q10);
                      susSumA += tSus;
                      if (((h & 1) === 0)) {
                        susSumB += tSus;
                      } else {
                        susSumB -= tSus;
                      }
                    } else {
                      var tAtk = truncDivV3((sinH * comb), (h * ONE_Q10));
                      atkSumA += tAtk;
                      if (((h & 1) === 0)) {
                        atkSumB += tAtk;
                      } else {
                        atkSumB -= tAtk;
                      }
                    }
                  }
                  if ((h < 8)) {
                    var uNext = (truncDivV3(((2 * cos0Q20) * uCur), ONE_Q20) - uPrev);
                    uPrev = uCur;
                    uCur = uNext;
                  }
                }
                var bodyA = cleanZero(Math.trunc(((truncDivV3((susSumA * susQ10), ONE_Q10) * (u0 + u1))) / 4096));
                var bodyB = cleanZero(Math.trunc(((truncDivV3((susSumB * susQ10), ONE_Q10) * (u0 + u1))) / 4096));
                var biteA = cleanZero(Math.trunc(((truncDivV3((atkSumA * atkQ10), ONE_Q10) * u2)) / 512));
                var biteB = cleanZero(Math.trunc(((truncDivV3((atkSumB * atkQ10), ONE_Q10) * u2)) / 512));
                var pickA = cleanZero(Math.trunc(((truncDivV3((airQ10 * pickEnv14), ONE_Q14) * u3)) / 512));
                rawA = ((bodyA + biteA) + pickA);
                rawB = ((cissDir * (bodyB + biteB)) + cleanZero(Math.trunc((pickA) / 2)));
              }
            } else if ((topo === 1)) {
              var m0q = [floorDivPow2V3(cos0Q24, ONE_Q10), floorDivPow2V3(y_0, ONE_Q10)];
              var m1q = [m0q[0], m0q[1]];
              var m2q = [m0q[0], m0q[1]];
              if ((rotors.length >= 8)) {
                extractRotorQ14(oscOps, rotors, 4, m1q);
              }
              if ((rotors.length >= 12)) {
                extractRotorQ14(oscOps, rotors, 8, m2q);
              }
              var atkSq14 = truncDivV3((atk14 * atk14), ONE_Q14);
              var susCu14 = truncDivV3((susSq14 * sus14), ONE_Q14);
              var hitRise14 = clampIntV3(((ONE_Q14 - atk14) * 18), 0, ONE_Q14);
              var clickRise14 = clampIntV3(((ONE_Q14 - atk14) * 128), 0, ONE_Q14);
              var kMem14 = truncDivV3(((atkSq14 * 5600) + (susCu14 * 480)), ONE_Q14);
              var qm1 = [0, 0];
              var qm2 = [0, 0];
              coupleQuadQ14(m1q[0], m1q[1], m0q[1], kMem14, qm1);
              coupleQuadQ14(m2q[0], m2q[1], cleanZero(Math.trunc(((m0q[1] + qm1[1])) / 2)), kMem14, qm2);
              var prevKm = corePort.ops.stepWeyl2378Rev(weylK);
              var prevWm = ((wordIdx + 238) % 239);
              var prevRm = ((prngPort.stepRev(rngU32)) >>> 0);
              var airPrevM10 = airOps.projectAirQ10(prevKm, prevWm, prevRm);
              var beaterRem = Math.max(0, (atkQ10 - 840));
              var beaterEnv14 = truncDivV3((clampIntV3(cleanZero(Math.trunc((((beaterRem * beaterRem) * 484)) / 1000)), 0, ONE_Q14) * clickRise14), ONE_Q14);
              var beaterWave14 = ((cleanZero(Math.trunc(((airQ10 + airPrevM10)) / 2)) * 8) + ((airQ10 - airPrevM10) * 5));
              var stickA = cleanZero(Math.trunc(((truncDivV3((beaterWave14 * beaterEnv14), ONE_Q14) * u3)) / 10));
              var fundA = cleanZero(Math.trunc(((truncDivV3((m0q[1] * sus14), ONE_Q14) * u0)) / 30));
              var fundB = cleanZero(Math.trunc(((truncDivV3((m0q[0] * sus14), ONE_Q14) * u0)) / 30));
              var ketA = cleanZero(Math.trunc(((truncDivV3((qm2[1] * susSq14), ONE_Q14) * u1)) / 32));
              var ketB = cleanZero(Math.trunc(((truncDivV3((qm2[0] * susSq14), ONE_Q14) * u1)) / 32));
              var slapA = cleanZero(Math.trunc(((truncDivV3((qm1[1] * atk14), ONE_Q14) * u2)) / 16));
              var slapB = cleanZero(Math.trunc(((truncDivV3((qm1[0] * atk14), ONE_Q14) * u2)) / 16));
              var headA = truncDivV3((((fundA + ketA) + slapA) * hitRise14), ONE_Q14);
              var headB = truncDivV3((((fundB - ketB) + slapB) * hitRise14), ONE_Q14);
              rawA = (headA + stickA);
              rawB = ((cissDir * headB) + cleanZero(Math.trunc((stickA) / 3)));
            } else if ((topo === 2)) {
              var isBellRide = ((pluckNode >= 7) ? 1 : 0);
              var strikeRise14 = clampIntV3(((ONE_Q14 - atk14) * 192), 0, ONE_Q14);
              var stickRem = Math.max(0, (atkQ10 - ((isBellRide === 1) ? 984 : 996)));
              var stickScale = ((isBellRide === 1) ? 1150 : 2100);
              var stickEnv14 = truncDivV3((clampIntV3(cleanZero(Math.trunc((((stickRem * stickRem) * stickScale)) / 100)), 0, ONE_Q14) * strikeRise14), ONE_Q14);
              if ((rotors.length >= 24)) {
                var p0q = [0, 0];
                var p1q = [0, 0];
                var p2q = [0, 0];
                var p3q = [0, 0];
                var p4q = [0, 0];
                var p5q = [0, 0];
                extractRotorQ14(oscOps, rotors, 0, p0q);
                extractRotorQ14(oscOps, rotors, 4, p1q);
                extractRotorQ14(oscOps, rotors, 8, p2q);
                extractRotorQ14(oscOps, rotors, 12, p3q);
                extractRotorQ14(oscOps, rotors, 16, p4q);
                extractRotorQ14(oscOps, rotors, 20, p5q);
                var susCu14 = truncDivV3((susSq14 * sus14), ONE_Q14);
                var oneMinusAtk14 = (ONE_Q14 - atk14);
                var bloomFloor14 = ((isBellRide === 1) ? 8600 : 1800);
                var washBloom14 = clampIntV3((bloomFloor14 + cleanZero(Math.trunc(((oneMinusAtk14 * 22)) / 10))), 0, ONE_Q14);
                var bowBloom14 = clampIntV3((2200 + cleanZero(Math.trunc(((oneMinusAtk14 * 20)) / 10))), 0, ONE_Q14);
                var bowEnv14 = truncDivV3((truncDivV3((sus14 * bowBloom14), ONE_Q14) * strikeRise14), ONE_Q14);
                var heartEnv14 = truncDivV3((truncDivV3((truncDivV3(((sus14 * 11600) + (susSq14 * 4784)), ONE_Q14) * washBloom14), ONE_Q14) * strikeRise14), ONE_Q14);
                var canopyEnv14 = truncDivV3((truncDivV3((truncDivV3(((sus14 * 8200) + (susSq14 * 8184)), ONE_Q14) * washBloom14), ONE_Q14) * strikeRise14), ONE_Q14);
                var sheenEnv14 = truncDivV3((truncDivV3((truncDivV3((((sus14 * 4200) + (susSq14 * 8600)) + (susCu14 * 3584)), ONE_Q14) * washBloom14), ONE_Q14) * strikeRise14), ONE_Q14);
                var bellPingEnv14 = ((isBellRide === 1) ? truncDivV3((truncDivV3(((susCu14 * 10400) + (atk14 * 5984)), ONE_Q14) * strikeRise14), ONE_Q14) : 0);
                var wMaxMod = Math.max(rotors[8], rotors[20]);
                var modScale14 = ((wMaxMod <= 18500000) ? ONE_Q14 : clampIntV3(cleanZero(Math.trunc((((28000000 - wMaxMod) * ONE_Q14)) / 9500000)), 2048, ONE_Q14));
                var splashAmp14 = truncDivV3((susSq14 * washBloom14), ONE_Q14);
                var turbBase = ((isBellRide === 1) ? 6200 : 6800);
                var turbDyn14 = (turbBase + truncDivV3(((sus14 * ((isBellRide === 1) ? 2600 : 3200)) + (splashAmp14 * ((isBellRide === 1) ? 2400 : 3600))), ONE_Q14));
                var kHi14 = truncDivV3((turbDyn14 * modScale14), ONE_Q14);
                var kMid14 = truncDivV3((kHi14 * 12600), ONE_Q14);
                var kLo14 = truncDivV3((kHi14 * 9400), ONE_Q14);
                var u0q = [0, 0];
                var u1q = [0, 0];
                var u2q = [0, 0];
                var u3q = [0, 0];
                var u4q = [0, 0];
                var u5q = [0, 0];
                coupleQuadQ14(p0q[0], p0q[1], p1q[1], kLo14, u0q);
                coupleQuadQ14(p1q[0], p1q[1], u0q[0], kLo14, u1q);
                coupleQuadQ14(p2q[0], p2q[1], u0q[1], kMid14, u2q);
                coupleQuadQ14(p3q[0], p3q[1], u1q[0], kMid14, u3q);
                coupleQuadQ14(p4q[0], p4q[1], u2q[1], kHi14, u4q);
                coupleQuadQ14(p5q[0], p5q[1], u2q[0], kHi14, u5q);
                var d21 = [0, 0];
                var d20 = [0, 0];
                var d31 = [0, 0];
                var d30 = [0, 0];
                var d42 = [0, 0];
                var d41 = [0, 0];
                var d52 = [0, 0];
                var d51 = [0, 0];
                cmulConjQ14(u2q, u0q, d20);
                cmulConjQ14(u3q, u1q, d31);
                cmulConjQ14(u3q, u0q, d30);
                cmulConjQ14(u4q, u2q, d42);
                cmulConjQ14(u4q, u1q, d41);
                cmulConjQ14(u5q, u3q, d21);
                cmulConjQ14(u5q, u2q, d52);
                cmulConjQ14(u5q, u1q, d51);
                var w0 = [0, 0];
                var w1 = [0, 0];
                var w2 = [0, 0];
                var w3 = [0, 0];
                var w4 = [0, 0];
                var w5 = [0, 0];
                var w6 = [0, 0];
                var w7 = [0, 0];
                cmulQ14(d20, d31, w0);
                cmulQ14(d20, d30, w1);
                cmulQ14(d20, d42, w2);
                cmulQ14(d31, d30, w3);
                cmulQ14(d31, d42, w4);
                cmulQ14(d30, d42, w5);
                cmulQ14(d31, d41, w6);
                cmulQ14(d30, d41, w7);
                var c1 = [0, 0];
                var c2 = [0, 0];
                var c3 = [0, 0];
                var c4 = [0, 0];
                cmulQ14(d41, d21, c1);
                cmulQ14(d42, d52, c2);
                cmulQ14(d41, d52, c3);
                cmulQ14(d52, d51, c4);
                var wDiffHi = (Math.abs((rotors[20] - rotors[8])) + Math.abs((rotors[20] - rotors[4])));
                var nyqGateC4 = (ONE_Q14 - clampIntV3(cleanZero(Math.trunc(((wDiffHi - 23500000)) / 256)), 0, ONE_Q14));
                var woodTipA = 0;
                if ((stickEnv14 > 0)) {
                  var prevKp = corePort.ops.stepWeyl2378Rev(weylK);
                  var prevWp = ((wordIdx + 238) % 239);
                  var prevRp = ((prngPort.stepRev(rngU32)) >>> 0);
                  var airPrevP10 = airOps.projectAirQ10(prevKp, prevWp, prevRp);
                  var d1Air = (airQ10 - airPrevP10);
                  var cupPing14 = truncDivV3(((p2q[1] * 8200) + (p3q[1] * 8184)), ONE_Q14);
                  var stickWave14 = ((d1Air * 2) + cupPing14);
                  var tipDiv = ((isBellRide === 1) ? 24 : 76);
                  woodTipA = truncDivV3((truncDivV3((stickWave14 * stickEnv14), ONE_Q14) * u3), tipDiv);
                }
                var bowMid14 = truncDivV3(((((((u0q[1] * 2400) + (d20[1] * 2900)) + (u1q[1] * 2800)) + (d31[1] * 2900)) + (d30[1] * 2700)) + (d42[1] * 2684)), ONE_Q14);
                var bowSide14 = truncDivV3(((((((u0q[0] * 2200) - (d20[0] * 2650)) + (u1q[0] * 2550)) - (d31[0] * 2650)) + (d30[0] * 2450)) - (d42[0] * 2450)), ONE_Q14);
                var bowBodyA = cleanZero(Math.trunc(((truncDivV3((bowMid14 * bowEnv14), ONE_Q14) * u0)) / 108));
                var bowBodyB = cleanZero(Math.trunc(((truncDivV3((bowSide14 * bowEnv14), ONE_Q14) * u0)) / 122));
                var bellBoost10 = ((isBellRide === 1) ? 1240 : ONE_Q10);
                var heartMid14 = truncDivV3((((((((((u2q[1] * 2000) + (w0[1] * 2300)) + (d41[1] * 2200)) + (d21[1] * 2200)) + (u3q[1] * 1900)) + (w1[1] * 2100)) + (w2[1] * 2100)) + (w3[1] * 1800)) + (w4[1] * 1784)), ONE_Q14);
                var heartSide14 = truncDivV3((((((((((u2q[0] * 1850) - (w0[0] * 2100)) + (d41[0] * 2000)) - (d21[0] * 2000)) + (u3q[0] * 1750)) - (w1[0] * 1950)) + (w2[0] * 1950)) - (w3[0] * 1650)) + (w4[0] * 1650)), ONE_Q14);
                var heartWeight = ((cleanZero(Math.trunc((u0) / 2)) + u1) + u2);
                var heartA = truncDivV3((cleanZero(Math.trunc(((truncDivV3((heartMid14 * heartEnv14), ONE_Q14) * heartWeight)) / 52)) * bellBoost10), ONE_Q10);
                var heartB = truncDivV3((cleanZero(Math.trunc(((truncDivV3((heartSide14 * heartEnv14), ONE_Q14) * heartWeight)) / 60)) * bellBoost10), ONE_Q10);
                var pingA = ((isBellRide === 1) ? cleanZero(Math.trunc(((truncDivV3((truncDivV3(((p2q[1] * 8600) + (p3q[1] * 7784)), ONE_Q14) * bellPingEnv14), ONE_Q14) * (u1 + u2))) / 156)) : 0);
                var pingB = ((isBellRide === 1) ? cleanZero(Math.trunc(((truncDivV3((truncDivV3(((p2q[0] * 8000) - (p3q[0] * 7200)), ONE_Q14) * bellPingEnv14), ONE_Q14) * (u1 + u2))) / 178)) : 0);
                var canopyMid14 = truncDivV3((((((d52[1] * 3200) + (w5[1] * 3400)) + (w6[1] * 3300)) + (d51[1] * 3200)) + (w7[1] * 3284)), ONE_Q14);
                var canopySide14 = truncDivV3((((((d52[0] * 2900) - (w5[0] * 3100)) + (w6[0] * 3000)) - (d51[0] * 2900)) + (w7[0] * 3000)), ONE_Q14);
                var canopyWeight = (u1 + (u2 * 2));
                var canopyA = cleanZero(Math.trunc(((truncDivV3((canopyMid14 * canopyEnv14), ONE_Q14) * canopyWeight)) / 74));
                var canopyB = cleanZero(Math.trunc(((truncDivV3((canopySide14 * canopyEnv14), ONE_Q14) * canopyWeight)) / 84));
                var c4MidG = truncDivV3((c4[1] * nyqGateC4), ONE_Q14);
                var c4SideG = truncDivV3((c4[0] * nyqGateC4), ONE_Q14);
                var sheenMid14 = truncDivV3(((((c1[1] * 4500) + (c2[1] * 4300)) + (c3[1] * 4000)) + (c4MidG * 3584)), ONE_Q14);
                var sheenSide14 = truncDivV3(((((c1[0] * 4100) - (c2[0] * 3950)) + (c3[0] * 3650)) - (c4SideG * 3250)), ONE_Q14);
                var sheenWeight = (u2 + (u3 * 2));
                var sheenA = cleanZero(Math.trunc(((truncDivV3((sheenMid14 * sheenEnv14), ONE_Q14) * sheenWeight)) / 92));
                var sheenB = cleanZero(Math.trunc(((truncDivV3((sheenSide14 * sheenEnv14), ONE_Q14) * sheenWeight)) / 104));
                rawA = (((((bowBodyA + heartA) + pingA) + canopyA) + sheenA) + woodTipA);
                rawB = ((cissDir * ((((bowBodyB + heartB) + pingB) + canopyB) + sheenB)) - cleanZero(Math.trunc((woodTipA) / 3)));
              } else {
                var p1Sin = ((rotors.length >= 8) ? floorDivPow2V3(rotors[7], 16) : sin0Q20);
                var p1Cos = ((rotors.length >= 8) ? floorDivPow2V3(oscOps.projectCosQ24(rotors[4], rotors[5], rotors[6], rotors[7]), 16) : cos0Q20);
                var p2Sin = ((rotors.length >= 12) ? floorDivPow2V3(rotors[11], 16) : sin0Q20);
                var p2Cos = ((rotors.length >= 12) ? floorDivPow2V3(oscOps.projectCosQ24(rotors[8], rotors[9], rotors[10], rotors[11]), 16) : cos0Q20);
                var doubA = cleanZero(Math.trunc(((truncDivV3(((sin0Q20 + p1Sin) * susQ10), (2 * ONE_Q10)) * u0)) / 2048));
                var doubB = cleanZero(Math.trunc(((truncDivV3(((cos0Q20 - p1Cos) * susQ10), (2 * ONE_Q10)) * u0)) / 2048));
                var bowA = cleanZero(Math.trunc(((truncDivV3((p2Sin * susQ10), ONE_Q10) * u1)) / 2048));
                var bowB = cleanZero(Math.trunc(((truncDivV3((p2Cos * susQ10), ONE_Q10) * u1)) / 2048));
                var bellH2 = truncDivV3(((2 * p2Sin) * p2Cos), ONE_Q20);
                var bellA = cleanZero(Math.trunc(((truncDivV3((bellH2 * atkQ10), ONE_Q10) * u2)) / 1024));
                var sizzA = cleanZero(Math.trunc(((truncDivV3((airQ10 * stickEnv14), ONE_Q14) * u3)) / 768));
                rawA = (((doubA + bowA) + bellA) + sizzA);
                rawB = (cissDir * ((doubB + bowB) - cleanZero(Math.trunc((sizzA) / 2))));
              }
            } else {
              var sin14 = floorDivPow2V3(y_0, ONE_Q10);
              var cos14 = floorDivPow2V3(cos0Q24, ONE_Q10);
              var closedCos14 = (GLOTTAL_CLOSED_COS_Q10 * 16);
              var openSpan14 = (GLOTTAL_OPEN_SPAN_Q10 * 16);
              if ((cos14 > closedCos14)) {
                var uOpen14 = clampIntV3(truncDivV3(((cos14 - closedCos14) * ONE_Q14), openSpan14), 0, ONE_Q14);
                var uComp14 = (ONE_Q14 - uOpen14);
                var atkSq14 = truncDivV3((atk14 * atk14), ONE_Q14);
                var atkQd14 = truncDivV3((atkSq14 * atkSq14), ONE_Q14);
                var voxEnv14 = truncDivV3((sus14 * (ONE_Q14 - truncDivV3((atkQd14 * 14000), ONE_Q14))), ONE_Q14);
                var arch14 = truncDivV3(((6 * uOpen14) * uComp14), ONE_Q14);
                var alphaQ14 = cleanZero(Math.trunc((((6200 * u0) + (13400 * (u1 + u2)))) / 10000));
                var alphaSin14 = truncDivV3((sin14 * alphaQ14), ONE_Q14);
                var dDomeSym14 = truncDivV3((arch14 * (-sin14)), openSpan14);
                var dDomeAsym14 = truncDivV3((dDomeSym14 * (ONE_Q14 + alphaSin14)), ONE_Q14);
                var uSq14 = truncDivV3((uOpen14 * uOpen14), ONE_Q14);
                var dome14 = truncDivV3((uSq14 * ((3 * ONE_Q14) - (2 * uOpen14))), ONE_Q14);
                var dSkew14 = truncDivV3((truncDivV3((dome14 * cos14), ONE_Q14) * alphaQ14), ONE_Q14);
                var cliffEdge14 = ((dDomeAsym14 - dDomeSym14) + dSkew14);
                var chestA = cleanZero(Math.trunc(((truncDivV3((dDomeSym14 * voxEnv14), ONE_Q14) * u0)) / 26));
                var snapA = cleanZero(Math.trunc(((truncDivV3((cliffEdge14 * voxEnv14), ONE_Q14) * (u1 + u2))) / 18));
                var prevKg = corePort.ops.stepWeyl2378Rev(weylK);
                var prevWg = ((wordIdx + 238) % 239);
                var prevRg = ((prngPort.stepRev(rngU32)) >>> 0);
                var airPrevG10 = airOps.projectAirQ10(prevKg, prevWg, prevRg);
                var silkAir10 = cleanZero(Math.trunc(((airQ10 + airPrevG10)) / 2));
                var breathA = cleanZero(Math.trunc(((truncDivV3((truncDivV3((silkAir10 * uOpen14), ONE_Q14) * voxEnv14), ONE_Q14) * u3)) / 4));
                rawA = ((chestA + snapA) + breathA);
                rawB = (cissDir * (chestA - cleanZero(Math.trunc((snapA) / 2))));
              } else {
                rawA = 0;
                rawB = 0;
              }
            }
            outPair2[0] = clampIntV3(cleanZero(rawA), (-FULL_SCALE_24), FULL_SCALE_24);
            outPair2[1] = clampIntV3(cleanZero(rawB), (-FULL_SCALE_24), FULL_SCALE_24);
            return outPair2;
          }
          function normalizeOrbitState(raw) {
            /* @dqf:L668 [| interface] */
            assertOrbitalPort("dqf.orbital_wave_transducer", raw, "ORBITAL_WAVE_STATE", SCHEMA_ORBIT_STATE);
            var rotors = validateRotorsTuple(raw.rotors);
            var unity4 = [raw.unitySplitBps4[0], raw.unitySplitBps4[1], raw.unitySplitBps4[2], raw.unitySplitBps4[3]];
            var pNode = ((raw.pluckNode === undefined) ? 5 : raw.pluckNode);
            var cDir = ((raw.cissDir === undefined) ? 1 : raw.cissDir);
            var errIn = ((raw.errIn === undefined) ? 0 : cleanZero(raw.errIn));
            var proj2 = [0, 0];
            projectOrbitWave(raw.seedTopology, unity4, rotors, pNode, cDir, raw.attackQ20, raw.sustainQ20, raw.weylK, raw.wordIdx, raw.rngU32, proj2);
            return { "seedTopology": raw.seedTopology, "unitySplitBps4": unity4, "rotors": rotors, "pluckNode": pNode, "cissDir": cDir, "dcA": cleanZero(raw.dcA), "dcB": cleanZero(raw.dcB), "s20Tick": raw.s20Tick, "relaxI": cleanZero(raw.relaxI), "errIn": errIn, "attackQ20": raw.attackQ20, "sustainQ20": raw.sustainQ20, "attackTau": raw.attackTau, "sustainTau": raw.sustainTau, "weylK": raw.weylK, "wordIdx": raw.wordIdx, "rngU32": ((raw.rngU32) >>> 0), "tickIdx": raw.tickIdx, "waveA": ((raw.waveA === undefined) ? proj2[0] : cleanZero(raw.waveA)), "waveB": ((raw.waveB === undefined) ? proj2[1] : cleanZero(raw.waveB)) };
          }
          function foldSubNyquistFreq(fBase, multNum, multDen, nyqMax) {
            /* @dqf:L706 [= MESH] */
            var fMode = truncDivV3((fBase * multNum), multDen);
            var _wbCap_1 = 16, _wbCnt_1 = 0;
            while (((fMode > nyqMax) && (fMode > 200))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.orbital_wave_transducer: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              fMode = cleanZero(Math.trunc((fMode) / 2));
            }
            return clampIntV3(fMode, 100, nyqMax);
          }
          function tuneBronzeFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, multNum, multDen, fallbackHzTenths, sr) {
            /* @dqf:L716 [| interface] */
            if (hasRatio) {
              var sNum = (baseNum * multNum);
              var sDen = (baseDen * multDen);
              var _wbCap_2 = 16, _wbCnt_2 = 0;
              while (((4 * sNum) >= sDen)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.orbital_wave_transducer: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                sDen = (sDen * 2);
              }
              return oscOps.tuneRotor(sNum, sDen);
            }
            return oscOps.tuneRotor(coreOps.hzTenthsToTickRatio(fallbackHzTenths, sr));
          }
          function tuneOctaveFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, multNum, multDen, fallbackHzTenths, sr) {
            /* @dqf:L730 [| interface] */
            if (hasRatio) {
              var sNum = (baseNum * multNum);
              var sDen = (baseDen * multDen);
              var _wbCap_3 = 16, _wbCnt_3 = 0;
              while (((2 * sNum) >= sDen)) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.orbital_wave_transducer: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                sDen = (sDen * 2);
              }
              return oscOps.tuneRotor(sNum, sDen);
            }
            return oscOps.tuneRotor(coreOps.hzTenthsToTickRatio(fallbackHzTenths, sr));
          }
          function tuneScaledRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, multNum, multDen, fallbackHzTenths, sr) {
            /* @dqf:L744 [| interface] */
            if (hasRatio) {
              var sNum = (baseNum * multNum);
              var sDen = (baseDen * multDen);
              if (((2 * sNum) >= sDen)) {
                throw new RangeError((((("SISO Orbital Port Gate at 'dqf.orbital_wave_transducer': overtone ratio " + sNum) + ":") + sDen) + " exceeds Nyquist (CLASS-39/40)."));
              }
              return oscOps.tuneRotor(sNum, sDen);
            }
            return oscOps.tuneRotor(coreOps.hzTenthsToTickRatio(fallbackHzTenths, sr));
          }
          function createOrbitFromSpec(specIn) {
            /* @dqf:L758 [| interface] */
            var oscOps = oscPort.ops;
            var coreOps = corePort.ops;
            var sp = ((specIn === undefined) ? Object.create(null) : specIn);
            assertOrbitalPort("dqf.orbital_wave_transducer", sp, "ORBITAL_WAVE_SPEC", SCHEMA_ORBIT_SPEC);
            var topo = ((sp.seedTopology === undefined) ? 0 : sp.seedTopology);
            var hasRatio = ((sp.ratioNum !== undefined) || (sp.ratioDen !== undefined));
            var baseNum = 1;
            var baseDen = 96;
            var sr = ((sp.sampleRate === undefined) ? 48000 : sp.sampleRate);
            var defFT = ((topo === 0) ? 824 : ((topo === 1) ? 650 : ((topo === 2) ? 4320 : 2200)));
            var fT = ((sp.freqTenths === undefined) ? defFT : sp.freqTenths);
            var nyqMax = cleanZero(Math.trunc(((sr * 45)) / 10));
            if (hasRatio) {
              if ((((sp.ratioNum === undefined) || (sp.ratioDen === undefined)) || ((2 * sp.ratioNum) >= sp.ratioDen))) {
                throw new RangeError("SISO Orbital Port Gate at 'dqf.orbital_wave_transducer': invalid dimensionless ratioNum:ratioDen (CLASS-39/40).");
              }
              baseNum = sp.ratioNum;
              baseDen = sp.ratioDen;
            } else {
              if ((fT > nyqMax)) {
                throw new RangeError((((("SISO Orbital Port Gate at 'dqf.orbital_wave_transducer': freqTenths=" + fT) + " exceeds Nyquist ") + nyqMax) + " (CLASS-39)."));
              }
            }
            var pNode = ((sp.pluckNode === undefined) ? 5 : sp.pluckNode);
            var cDir = ((sp.cissDir === undefined) ? 1 : sp.cissDir);
            var uSrc = (sp.unitySplitBps4 || DEFAULT_UNITY_BPS4);
            var unity4 = [uSrc[0], uSrc[1], uSrc[2], uSrc[3]];
            var defAtkTau = ((topo === 0) ? 4200 : ((topo === 1) ? 1100 : ((topo === 2) ? 2400 : 8400)));
            var defSusTau = ((topo === 0) ? 38000 : ((topo === 1) ? 7200 : ((topo === 2) ? 72000 : 96000)));
            var atkTau = ((sp.attackTau === undefined) ? defAtkTau : sp.attackTau);
            var susTau = ((sp.sustainTau === undefined) ? defSusTau : sp.sustainTau);
            var defMemRelax = clampIntV3(truncDivV3(920000, Math.max(600, fT)), 320, 1220);
            var defRelax = ((topo === 0) ? 110 : ((topo === 1) ? defMemRelax : ((topo === 2) ? 22 : (-340))));
            var relaxI = ((sp.relaxI === undefined) ? defRelax : cleanZero(sp.relaxI));
            var salt = ((sp.saltU32 === undefined) ? 2654435769 : ((sp.saltU32) >>> 0));
            var rotors = [];
            if ((topo === 0)) {
              var r0 = tuneScaledRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 1, 1, fT, sr);
              var fH2 = foldSubNyquistFreq(fT, 2002, 1000, nyqMax);
              var fH3 = foldSubNyquistFreq(fT, 3011, 1000, nyqMax);
              var fH4 = foldSubNyquistFreq(fT, 4026, 1000, nyqMax);
              var fH5 = foldSubNyquistFreq(fT, 5052, 1000, nyqMax);
              var fWood = clampIntV3(1960, 400, nyqMax);
              var r1 = tuneOctaveFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 2002, 1000, fH2, sr);
              var r2 = tuneOctaveFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 3011, 1000, fH3, sr);
              var r3 = tuneOctaveFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 4026, 1000, fH4, sr);
              var r4 = tuneOctaveFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 5052, 1000, fH5, sr);
              var r5 = tuneOctaveFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 9, 4, fWood, sr);
              rotors.push(r0.wQ24, r0.x0Q24, r0.x, r0.y, r1.wQ24, r1.x0Q24, r1.x, r1.y, r2.wQ24, r2.x0Q24, r2.x, r2.y, r3.wQ24, r3.x0Q24, r3.x, r3.y, r4.wQ24, r4.x0Q24, r4.x, r4.y, r5.wQ24, r5.x0Q24, r5.x, r5.y);
            } else if ((topo === 1)) {
              var r0 = tuneScaledRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 1, 1, fT, sr);
              var f11 = foldSubNyquistFreq(fT, 239, 169, nyqMax);
              var f21 = foldSubNyquistFreq(fT, 21, 16, nyqMax);
              var r11 = tuneScaledRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 239, 169, f11, sr);
              var r21 = tuneScaledRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 21, 16, f21, sr);
              rotors.push(r0.wQ24, r0.x0Q24, r0.x, r0.y, r11.wQ24, r11.x0Q24, r11.x, r11.y, r21.wQ24, r21.x0Q24, r21.x, r21.y);
            } else if ((topo === 2)) {
              var fPlate = (hasRatio ? fT : clampIntV3((1900 + cleanZero(Math.trunc(((fT * 5600)) / 10000))), 2200, Math.min(6200, nyqMax)));
              var nyqBronze = Math.min(nyqMax, 92000);
              var fB0 = foldSubNyquistFreq(fPlate, 614, 169, nyqBronze);
              var fB1 = foldSubNyquistFreq(fPlate, 1241, 239, nyqBronze);
              var fB2 = foldSubNyquistFreq(fPlate, 5173, 702, nyqBronze);
              var fC3 = foldSubNyquistFreq(fPlate, 7847, 761, nyqBronze);
              var fC4 = foldSubNyquistFreq(fPlate, 8909, 626, nyqBronze);
              var fC5 = foldSubNyquistFreq(fPlate, 8153, 416, nyqBronze);
              var p0 = tuneBronzeFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 614, 169, fB0, sr);
              var p1 = tuneBronzeFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 1241, 239, fB1, sr);
              var p2 = tuneBronzeFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 5173, 702, fB2, sr);
              var p3 = tuneBronzeFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 7847, 761, fC3, sr);
              var p4 = tuneBronzeFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 8909, 626, fC4, sr);
              var p5 = tuneBronzeFoldedRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 8153, 416, fC5, sr);
              for (var s1 = 0; s1 < 7; s1++) {
                p1 = oscPort.stepFwd(p1);
              }
              for (var s2 = 0; s2 < 19; s2++) {
                p2 = oscPort.stepFwd(p2);
              }
              for (var s3 = 0; s3 < 31; s3++) {
                p3 = oscPort.stepFwd(p3);
              }
              for (var s4 = 0; s4 < 47; s4++) {
                p4 = oscPort.stepFwd(p4);
              }
              for (var s5 = 0; s5 < 61; s5++) {
                p5 = oscPort.stepFwd(p5);
              }
              rotors.push(p0.wQ24, p0.x0Q24, p0.x, p0.y, p1.wQ24, p1.x0Q24, p1.x, p1.y, p2.wQ24, p2.x0Q24, p2.x, p2.y, p3.wQ24, p3.x0Q24, p3.x, p3.y, p4.wQ24, p4.x0Q24, p4.x, p4.y, p5.wQ24, p5.x0Q24, p5.x, p5.y);
            } else {
              var r0 = tuneScaledRatio(oscOps, coreOps, hasRatio, baseNum, baseDen, 1, 1, fT, sr);
              rotors.push(r0.wQ24, r0.x0Q24, (-r0.x0Q24), 0);
            }
            var wk = (salt % 2378);
            var wi = (salt % 239);
            var proj2 = [0, 0];
            projectOrbitWave(topo, unity4, rotors, pNode, cDir, ONE_Q20, ONE_Q20, wk, wi, salt, proj2);
            return { "frameTag": "ORBITAL_WAVE_STATE", "seedTopology": topo, "unitySplitBps4": unity4, "rotors": rotors, "pluckNode": pNode, "cissDir": cDir, "dcA": 0, "dcB": 0, "s20Tick": 0, "relaxI": relaxI, "errIn": 0, "attackQ20": ONE_Q20, "sustainQ20": ONE_Q20, "attackTau": atkTau, "sustainTau": susTau, "weylK": wk, "wordIdx": wi, "rngU32": salt, "tickIdx": 0, "waveA": proj2[0], "waveB": proj2[1] };
          }
          function stepFwd(stateIn) {
            /* @dqf:L889 [+ TORQUE] */
            var envOps = envPort.ops;
            var coreOps = corePort.ops;
            var s = normalizeOrbitState(stateIn);
            var nextTick = (s.tickIdx + 1);
            var relaxMask = (((s.seedTopology === 3) || (s.seedTopology === 2)) ? 255 : 63);
            var nextRelax = (((nextTick & relaxMask) === 0) ? envOps.stepS19Relax(s.relaxI, s.errIn) : s.relaxI);
            var dRelax = cleanZero((nextRelax - s.relaxI));
            var nextAtk = coreOps.stepEnvQ20(s.attackQ20, s.attackTau);
            var nextSus = coreOps.stepEnvQ20(s.sustainQ20, s.sustainTau);
            var dAttack = cleanZero((nextAtk - s.attackQ20));
            var dSustain = cleanZero((nextSus - s.sustainQ20));
            var nextK = coreOps.stepWeyl2378(s.weylK);
            var nextW = ((s.wordIdx + 1) % 239);
            var nextR = ((prngPort.stepFwd(s.rngU32)) >>> 0);
            var nextRotors = s.rotors.slice();
            for (var r = 0; r < nextRotors.length; r += 4) {
              var wEff = calcModulatedRotorW(s.seedTopology, nextRotors[r], nextRelax);
              var xp = nextRotors[(r + 2)];
              var yc = nextRotors[(r + 3)];
              var xn = cleanZero((xp - floorDivPow2V3((wEff * yc), ONE_Q24)));
              var yn = cleanZero((yc + floorDivPow2V3((wEff * xn), ONE_Q24)));
              nextRotors[(r + 2)] = xn;
              nextRotors[(r + 3)] = yn;
            }
            var wave2 = [0, 0];
            projectOrbitWave(s.seedTopology, s.unitySplitBps4, nextRotors, s.pluckNode, s.cissDir, nextAtk, nextSus, nextK, nextW, nextR, wave2);
            var uNext = clampIntV3(cleanZero(Math.trunc((wave2[0]) / 400000)), (-20), 20);
            var dc2 = [s.dcA, s.dcB];
            envOps.stepS20FwdInto(dc2, uNext);
            var nextS20Tick = ((s.s20Tick + 1) & 7);
            var nextDcA = dc2[0];
            var nextDcB = dc2[1];
            var dDcFoldA = 0;
            var dDcFoldB = 0;
            if ((nextS20Tick === 0)) {
              nextDcA = 0;
              nextDcB = 0;
              dDcFoldA = cleanZero((0 - dc2[0]));
              dDcFoldB = cleanZero((0 - dc2[1]));
            }
            return { "state": { "frameTag": "ORBITAL_WAVE_STATE", "seedTopology": s.seedTopology, "unitySplitBps4": s.unitySplitBps4, "rotors": nextRotors, "pluckNode": s.pluckNode, "cissDir": s.cissDir, "dcA": nextDcA, "dcB": nextDcB, "s20Tick": nextS20Tick, "relaxI": nextRelax, "errIn": s.errIn, "attackQ20": nextAtk, "sustainQ20": nextSus, "attackTau": s.attackTau, "sustainTau": s.sustainTau, "weylK": nextK, "wordIdx": nextW, "rngU32": nextR, "tickIdx": nextTick, "waveA": wave2[0], "waveB": wave2[1] }, "receipt": { "dRelax": dRelax, "dAttack": dAttack, "dSustain": dSustain, "dDcFoldA": dDcFoldA, "dDcFoldB": dDcFoldB } };
          }
          function stepRev(bundleIn) {
            /* @dqf:L969 [+ TORQUE] */
            var envOps = envPort.ops;
            var coreOps = corePort.ops;
            assertOrbitalPort("dqf.orbital_wave_transducer", bundleIn, "ORBITAL_WAVE_BUNDLE", SCHEMA_ORBIT_BUNDLE);
            var s = normalizeOrbitState(bundleIn.state);
            var rec = bundleIn.receipt;
            assertOrbitalPort("dqf.orbital_wave_transducer", rec, "ORBITAL_WAVE_RECEIPT", SCHEMA_ORBIT_RECEIPT);
            if ((s.tickIdx <= 0)) {
              throw new RangeError("SISO Orbital Port Gate at 'dqf.orbital_wave_transducer': cannot stepRev below tickIdx=0 (CLASS-39).");
            }
            var curWave2 = [0, 0];
            projectOrbitWave(s.seedTopology, s.unitySplitBps4, s.rotors, s.pluckNode, s.cissDir, s.attackQ20, s.sustainQ20, s.weylK, s.wordIdx, s.rngU32, curWave2);
            var uCurr = clampIntV3(cleanZero(Math.trunc((curWave2[0]) / 400000)), (-20), 20);
            var rawNa = cleanZero((s.dcA - rec.dDcFoldA));
            var rawNb = cleanZero((s.dcB - rec.dDcFoldB));
            var dc2 = [rawNa, rawNb];
            envOps.stepS20RevInto(dc2, uCurr);
            var prevS20Tick = ((s.s20Tick + 7) & 7);
            var prevRotors = s.rotors.slice();
            for (var r = 0; r < prevRotors.length; r += 4) {
              var wEff = calcModulatedRotorW(s.seedTopology, prevRotors[r], s.relaxI);
              var xc = prevRotors[(r + 2)];
              var yc = prevRotors[(r + 3)];
              var yp = cleanZero((yc - floorDivPow2V3((wEff * xc), ONE_Q24)));
              var xp = cleanZero((xc + floorDivPow2V3((wEff * yp), ONE_Q24)));
              prevRotors[(r + 2)] = xp;
              prevRotors[(r + 3)] = yp;
            }
            var prevK = coreOps.stepWeyl2378Rev(s.weylK);
            var prevW = ((s.wordIdx + 238) % 239);
            var prevR = ((prngPort.stepRev(s.rngU32)) >>> 0);
            var prevAtk = cleanZero((s.attackQ20 - rec.dAttack));
            var prevSus = cleanZero((s.sustainQ20 - rec.dSustain));
            var prevRelax = cleanZero((s.relaxI - rec.dRelax));
            var prevTick = (s.tickIdx - 1);
            var prevWave2 = [0, 0];
            projectOrbitWave(s.seedTopology, s.unitySplitBps4, prevRotors, s.pluckNode, s.cissDir, prevAtk, prevSus, prevK, prevW, prevR, prevWave2);
            return { "frameTag": "ORBITAL_WAVE_STATE", "seedTopology": s.seedTopology, "unitySplitBps4": s.unitySplitBps4, "rotors": prevRotors, "pluckNode": s.pluckNode, "cissDir": s.cissDir, "dcA": dc2[0], "dcB": dc2[1], "s20Tick": prevS20Tick, "relaxI": prevRelax, "errIn": s.errIn, "attackQ20": prevAtk, "sustainQ20": prevSus, "attackTau": s.attackTau, "sustainTau": s.sustainTau, "weylK": prevK, "wordIdx": prevW, "rngU32": prevR, "tickIdx": prevTick, "waveA": prevWave2[0], "waveB": prevWave2[1] };
          }
          function transduceOrbitLoop(specIn, nStepsIn, optVerifyRewind) {
            /* @dqf:L1039 [| interface] */
            if ((((!isSafeIntV3(nStepsIn)) || (nStepsIn < 0)) || (nStepsIn > 240000))) {
              throw new RangeError("SISO Orbital Port Gate at 'dqf.orbital_wave_transducer': nSteps must be in [0..240000] (CLASS-39).");
            }
            var omega0 = createOrbitFromSpec(specIn);
            var railA = new Int32Array(nStepsIn);
            var railB = new Int32Array(nStepsIn);
            var doRewind = Boolean(optVerifyRewind);
            var receipts = (doRewind ? new Array(nStepsIn) : null);
            var cur = omega0;
            var peak = 0;
            for (var i = 0; i < nStepsIn; i++) {
              var step = stepFwd(cur);
              cur = step.state;
              railA[i] = cur.waveA;
              railB[i] = cur.waveB;
              var aa = Math.abs(cur.waveA);
              var ab = Math.abs(cur.waveB);
              if ((aa > peak)) {
                peak = aa;
              }
              if ((ab > peak)) {
                peak = ab;
              }
              if (doRewind) {
                receipts[i] = step.receipt;
              }
            }
            var rewindDeltaLsb = 0;
            if (doRewind) {
              var rew = cur;
              for (var k = (nStepsIn - 1); k >= 0; k--) {
                rew = stepRev({ "state": rew, "receipt": receipts[k] });
              }
              for (var r = 0; r < omega0.rotors.length; r++) {
                rewindDeltaLsb += Math.abs((rew.rotors[r] - omega0.rotors[r]));
              }
              rewindDeltaLsb += (((((((((((Math.abs((rew.dcA - omega0.dcA)) + Math.abs((rew.dcB - omega0.dcB))) + Math.abs((rew.s20Tick - omega0.s20Tick))) + Math.abs((rew.relaxI - omega0.relaxI))) + Math.abs((rew.attackQ20 - omega0.attackQ20))) + Math.abs((rew.sustainQ20 - omega0.sustainQ20))) + Math.abs((rew.weylK - omega0.weylK))) + Math.abs((rew.wordIdx - omega0.wordIdx))) + Math.abs((rew.rngU32 - omega0.rngU32))) + Math.abs((rew.tickIdx - omega0.tickIdx))) + Math.abs((rew.waveA - omega0.waveA))) + Math.abs((rew.waveB - omega0.waveB)));
            }
            return { "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": 512, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0, "cmdMeta": { "seedTopology": omega0.seedTopology, "nSteps": nStepsIn, "peakInt24": peak, "rewindVerified": (doRewind ? 1 : 0), "rewindDeltaLsb": rewindDeltaLsb } };
          }
          PLUCK_SIN_8 = buildPluckCombTableQ10(oscPort.ops, 9, 20);
          function verifyCompiledBrick() {
            var walkLen = (Boolean(DQF.isVerifyPass && DQF.isVerifyPass()) ? 640 : 2400);
            var freqs4 = [824, 650, 4320, 2200];
            for (var topo = 0; topo < 4; topo++) {
              var res = transduceOrbitLoop({ "frameTag": "ORBITAL_WAVE_SPEC", "seedTopology": topo, "freqTenths": freqs4[topo], "sampleRate": 48000, "pluckNode": 5, "cissDir": ((topo === 1) ? (-1) : 1), "unitySplitBps4": [5858, 2426, 1005, 711] }, walkLen, true);
              if (!(((res.cmdMeta.peakInt24 > 50000) && (res.cmdMeta.rewindDeltaLsb === 0)))) return false;
              if (((topo === 2) && (walkLen >= 640))) {
                var lp750 = 0;
                var rem750 = 0;
                var lp750b = 0;
                var rem750b = 0;
                var eLow = 1;
                var eTot = 1;
                var sq2to5ms = 1;
                var sq10to13ms = 1;
                for (var bi = 0; bi < walkLen; bi++) {
                  var xv = res.railA[bi];
                  var acc750 = (((xv - lp750) * 96) + rem750);
                  lp750 += (((acc750 - (acc750 & 1023)) / 1024) || 0);
                  rem750 = (acc750 & 1023);
                  var acc750b = (((lp750 - lp750b) * 96) + rem750b);
                  lp750b += (((acc750b - (acc750b & 1023)) / 1024) || 0);
                  rem750b = (acc750b & 1023);
                  var lv8 = (((lp750b - (lp750b & 255)) / 256) || 0);
                  var xv8 = (((xv - (xv & 255)) / 256) || 0);
                  eLow += (lv8 * lv8);
                  eTot += (xv8 * xv8);
                  if (((bi >= 96) && (bi < 240))) {
                    sq2to5ms += (xv8 * xv8);
                  }
                  if (((bi >= 480) && (bi < 640))) {
                    sq10to13ms += (xv8 * xv8);
                  }
                }
                var lowBps = truncDivV3((eLow * 10000), eTot);
                if (!((lowBps < 350))) return false;
                var mean2to5 = cleanZero(Math.trunc((sq2to5ms) / 144));
                var mean10to13 = cleanZero(Math.trunc((sq10to13ms) / 160));
                if (!((mean10to13 > mean2to5))) return false;
              }
            }
            var hiRatioPlt = transduceOrbitLoop({ "frameTag": "ORBITAL_WAVE_SPEC", "seedTopology": 2, "ratioNum": 9, "ratioDen": 100, "unitySplitBps4": [5858, 2426, 1005, 711] }, 256, true);
            if (!(((hiRatioPlt.cmdMeta.peakInt24 > 50000) && (hiRatioPlt.cmdMeta.rewindDeltaLsb === 0)))) return false;
            var d0 = createOrbitFromSpec({ "seedTopology": 2, "freqTenths": 4320 });
            if (!((d0.sustainTau >= 64000))) return false;
            var fwd0 = stepFwd(d0);
            if (!((((fwd0.receipt.rotors === undefined) && (fwd0.receipt.dcA === undefined)) && (fwd0.receipt.attackQ20 === undefined)))) return false;
            var rev0 = stepRev(fwd0);
            if (!(DQF.deepEq(rev0, d0))) return false;
            var caught = 0;
            try {
              createOrbitFromSpec({ "seedTopology": 9 });
            } catch (e1) {
              if ((e1 instanceof RangeError)) {
                caught += 1;
              }
            }
            try {
              createOrbitFromSpec({ "seedTopology": 0, "pluckNode": 99 });
            } catch (e2) {
              if ((e2 instanceof RangeError)) {
                caught += 1;
              }
            }
            try {
              createOrbitFromSpec({ "seedTopology": 0, "unitySplitBps4": [5000, 2000, 1000, 1000] });
            } catch (e3) {
              if ((e3 instanceof RangeError)) {
                caught += 1;
              }
            }
            try {
              createOrbitFromSpec({ "seedTopology": 0, "freqTenths": NaN });
            } catch (e4) {
              if ((e4 instanceof RangeError)) {
                caught += 1;
              }
            }
            try {
              createOrbitFromSpec({ "seedTopology": 0, "relaxI": (-1 * 0) });
            } catch (e5) {
              if ((e5 instanceof RangeError)) {
                caught += 1;
              }
            }
            try {
              createOrbitFromSpec({ "seedTopology": 0, "vowelId": 2 });
            } catch (e6) {
              if ((e6 instanceof TypeError)) {
                caught += 1;
              }
            }
            if (!((caught === 6))) return false;
            return true;
          }
          var _opsObj = {
            projectOrbitWave: projectOrbitWave,
            createOrbitFromSpec: createOrbitFromSpec,
            transduceOrbitLoop: transduceOrbitLoop
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepFwd,
            stepRev: stepRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.sub_transient_air",
        kind: "codec",
        requires: ["dqf.air_s17"],
        pins: { in: "transient_air_cmd", out: "pcm_rail_int24" },
        doc: {
          summary: "Layer-1 single-port non-periodic transient & breath air sub-brick (plectrum bevel pick, stick/beater click, or continuous breath turbulence) bound exclusively to dqf.air_s17.",
          in: "TRANSIENT_AIR_CMD { frameTag: 'TRANSIENT_AIR_CMD', nSamples, modeId: 0..2, burstSamples, gainQ10, tiltQ10, saltU32, strokeDir }",
          out: "PCM_RAIL_INT24 { frameTag: 'PCM_RAIL_INT24', rail: Int32Array, modeId, burstSamples, gainQ10, peakInt24, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "S17"],
          guards: ["Bind strictly to dqf.air_s17 with zero oscillator, envelope, or nonlinear distortion dependencies.", "Enforce zero-pitch transient extinction outside burstSamples for pick (modeId 0) and stick (modeId 1) modes.", "Reject foreign pitch, vowel, amp, or snare-wire keys at ingress via DQF.assertFrameContract (CLASS-35)."]
        },
        datum: function () { return {"frameTag": "TRANSIENT_AIR_CMD", "nSamples": 1024, "modeId": 0, "burstSamples": 144, "gainQ10": 512, "tiltQ10": 640, "saltU32": 2654435769, "strokeDir": 1}; },
        create: function (ports) {
          var airPort = ports["dqf.air_s17"];
          var ONE_Q10 = 1024;
          var SCHEMA_SUB_AIR_CMD = {"nSamples": {"kind": "int", "min": 0, "max": 960000}, "modeId": {"kind": "int", "min": 0, "max": 2}, "burstSamples": {"kind": "int", "min": 1, "max": 960000}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "tiltQ10": {"kind": "int", "min": 64, "max": 992}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "strokeDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}};
          var SCHEMA_SUB_AIR_OUT = {"rail": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "modeId": {"kind": "int", "min": 0, "max": 2}, "burstSamples": {"kind": "int", "min": 1, "max": 960000}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "tiltQ10": {"kind": "int", "min": 64, "max": 992}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "strokeDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function renderTransientAir(cmdIn) {
            assertOrbitalPort("dqf.sub_transient_air", cmdIn, "TRANSIENT_AIR_CMD", SCHEMA_SUB_AIR_CMD);
            /* @dqf:L1276 [| interface] */
            var airOps = airPort.ops;
            var ammann239 = airOps.AMMANN_239;
            var n = ((cmdIn.nSamples === undefined) ? 1024 : cmdIn.nSamples);
            var modeId = ((cmdIn.modeId === undefined) ? 0 : cmdIn.modeId);
            var defBurst = ((modeId === 0) ? 144 : ((modeId === 1) ? 168 : Math.max(1, n)));
            var burst = ((cmdIn.burstSamples === undefined) ? defBurst : cmdIn.burstSamples);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? 512 : cmdIn.gainQ10);
            var tiltQ10 = ((cmdIn.tiltQ10 === undefined) ? 640 : cmdIn.tiltQ10);
            var saltU32 = ((cmdIn.saltU32 === undefined) ? 2654435769 : (((cmdIn.saltU32) >>> 0) || 2654435769));
            var strokeDir = ((cmdIn.strokeDir === undefined) ? 1 : cmdIn.strokeDir);
            var rail = new Int32Array(n);
            if (((n === 0) || (gainQ10 === 0))) {
              return { "frameTag": "PCM_RAIL_INT24", "rail": rail, "modeId": modeId, "burstSamples": burst, "gainQ10": gainQ10, "tiltQ10": tiltQ10, "saltU32": saltU32, "strokeDir": strokeDir, "peakInt24": 0, "nonlinearCount": 0 };
            }
            var airReg = airOps.createAirReg(saltU32);
            var lpFast = 0;
            var lpSlow = 0;
            var prevAir = 0;
            var peak = 0;
            var activeLim = ((modeId === 2) ? n : Math.min(n, burst));
            var apex = Math.max(1, cleanZero(Math.trunc((burst) / 4)));
            var tailSpan = Math.max(1, (burst - apex));
            for (var i = 0; i < activeLim; i++) {
              var rawQ10 = airOps.stepAirFwdInto(airReg);
              var wBit = ammann239[airReg[1]];
              lpFast = cleanZero((lpFast + truncDivV3(((rawQ10 - lpFast) * tiltQ10), ONE_Q10)));
              lpSlow = cleanZero((lpSlow + truncDivV3(((lpFast - lpSlow) * 96), ONE_Q10)));
              var shapedQ10 = 0;
              var envQ10 = ONE_Q10;
              if ((modeId === 0)) {
                shapedQ10 = (lpFast - truncDivV3((lpSlow * 512), ONE_Q10));
                envQ10 = ((i < apex) ? truncDivV3(((i + 1) * ONE_Q10), apex) : truncDivV3(((burst - i) * ONE_Q10), tailSpan));
              } else if ((modeId === 1)) {
                var diffQ10 = (rawQ10 - prevAir);
                var snapMix = ((wBit === 1) ? diffQ10 : cleanZero(Math.trunc(((diffQ10 * 5858)) / 10000)));
                shapedQ10 = truncDivV3(((lpFast * 640) + (snapMix * 384)), ONE_Q10);
                var rem = (burst - i);
                envQ10 = truncDivV3(((rem * rem) * ONE_Q10), (burst * burst));
              } else {
                shapedQ10 = (lpFast - lpSlow);
                envQ10 = ((wBit === 1) ? ONE_Q10 : 860);
              }
              prevAir = rawQ10;
              var sample24 = clampIntV3(cleanZero((strokeDir * truncDivV3((((shapedQ10 * envQ10) * gainQ10) * 2), ONE_Q10))), (-8388607), 8388607);
              rail[i] = sample24;
              var av = Math.abs(sample24);
              if ((av > peak)) {
                peak = av;
              }
            }
            return { "frameTag": "PCM_RAIL_INT24", "rail": rail, "modeId": modeId, "burstSamples": burst, "gainQ10": gainQ10, "tiltQ10": tiltQ10, "saltU32": saltU32, "strokeDir": strokeDir, "peakInt24": peak, "nonlinearCount": 0 };
          }
          function decodeTransientAir(outIn) {
            assertOrbitalPort("dqf.sub_transient_air", outIn, "PCM_RAIL_INT24", SCHEMA_SUB_AIR_OUT);
            /* @dqf:L1356 [| interface] */
            var n = outIn.rail.length;
            return { "frameTag": "TRANSIENT_AIR_CMD", "nSamples": n, "modeId": ((outIn.modeId === undefined) ? 0 : outIn.modeId), "burstSamples": ((outIn.burstSamples === undefined) ? Math.max(1, n) : outIn.burstSamples), "gainQ10": ((outIn.gainQ10 === undefined) ? 512 : outIn.gainQ10), "tiltQ10": ((outIn.tiltQ10 === undefined) ? 640 : outIn.tiltQ10), "saltU32": ((outIn.saltU32 === undefined) ? 2654435769 : outIn.saltU32), "strokeDir": ((outIn.strokeDir === undefined) ? 1 : outIn.strokeDir) };
          }
          function verifyCompiledBrick() {
            var pick = renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": 512, "modeId": 0, "burstSamples": 96, "gainQ10": 768, "tiltQ10": 700, "saltU32": 1234567, "strokeDir": 1 });
            if (!(((pick.peakInt24 > 0) && (pick.nonlinearCount === 0)))) return false;
            for (var i = 96; i < 512; i++) {
              if (!((pick.rail[i] === 0))) return false;
            }
            var breath = renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": 512, "modeId": 2, "gainQ10": 512 });
            if (!(((breath.peakInt24 > 0) && (!(((breath.rail[400] === 0) && (breath.rail[401] === 0)) && (breath.rail[402] === 0)))))) return false;
            var dec = decodeTransientAir(pick);
            if (!(((((dec.nSamples === 512) && (dec.burstSamples === 96)) && (dec.tiltQ10 === 700)) && (dec.saltU32 === 1234567)))) return false;
            var blocked = false;
            try {
              renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": 128, "freqTenths": 4400 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": 128, "modeId": 99 });
            } catch (eR) {
              blockedRange = (eR instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            renderTransientAir: renderTransientAir
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderTransientAir,
            decode: decodeTransientAir,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    (function registerCartridgeScope_2() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.sub_periodic_attack",
        kind: "codec",
        requires: ["dqf.osc_rotor"],
        pins: { in: "periodic_attack_cmd", out: "z2_rail_bus" },
        doc: {
          summary: "Layer-1 single-port upper-harmonic periodic attack sub-brick (H4..H16 [S21] plucked partials, [KERNEL] 1716 bps glottal return cliff, [S34] 239:169 drumhead slap, and [S34] 1201:1202 bell doublets) bound exclusively to dqf.osc_rotor.",
          in: "PERIODIC_ATTACK_CMD { frameTag: 'PERIODIC_ATTACK_CMD', familyId: 0..3, freqTenths, nSamples, sampleRate, pluckNode, dampingSlope, cissStrokeDir, pressedQ10, strikePosQ10, bellGainQ10, gainQ10, pitchMultQ14 }",
          out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
          rosettaRef: ["KERNEL", "L01", "S21", "S27", "S33", "S34", "S36", "S38"],
          guards: ["Bind strictly to dqf.osc_rotor with zero envelope decay, noise, or nonlinear saturation.", "Zero H1..H3 weights in string family (familyId === 0) so attack and sustain rails stay spectrally orthogonal.", "Cap Chebyshev partials below 45% of sampleRate to prevent Nyquist aliasing across all frequencies."]
        },
        datum: function () { return {"frameTag": "PERIODIC_ATTACK_CMD", "familyId": 0, "freqTenths": 1100, "nSamples": 1024, "sampleRate": 48000, "pluckNode": 5, "dampingSlope": 1, "cissStrokeDir": 1, "gainQ10": 768}; },
        create: function (ports) {
          var oscPort = ports["dqf.osc_rotor"];
          var ONE_Q24 = 16777216;
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var GLOTTAL_CLOSED_COS_Q10 = -741;
          var GLOTTAL_OPEN_SPAN_Q10 = 1765;
          var PLUCK_STRIDE_16 = 17;
          var PLUCK_SIN_16 = new Int16Array([0]);
          var SCHEMA_SUB_ATK_CMD = {"familyId": {"kind": "int", "min": 0, "max": 3}, "freqTenths": {"kind": "int", "min": 100, "max": 864000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "pluckNode": {"kind": "int", "min": 2, "max": 9}, "dampingSlope": {"kind": "int", "min": 0, "max": 3}, "cissStrokeDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "pressedQ10": {"kind": "int", "min": 64, "max": 1536}, "strikePosQ10": {"kind": "int", "min": 64, "max": 1024}, "bellGainQ10": {"kind": "int", "min": 0, "max": 1536}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "pitchMultQ14": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "elemMin": 1024, "elemMax": 131072}};
          var SCHEMA_Z2_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 9600000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 9600000}, "widthQ10": {"kind": "int", "min": 0, "max": 1024}, "fadeInSamples": {"kind": "int", "min": 0, "max": 960000}, "fadeOutSamples": {"kind": "int", "min": 0, "max": 960000}, "quadOrbit": {"kind": "int", "min": 0, "max": 1}, "cmdMeta": {"kind": "frame"}};
          function measurePeakAbs(buf) {
            /* @dqf:L1482 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function hzTenthsToRatioCmd(freqTenthsIn, sampleRateIn) {
            /* @dqf:L1496 [= MESH] */
            return { "frameTag": "ROTOR_RATIO_CMD", "ratioNum": freqTenthsIn, "ratioDen": (sampleRateIn * 10) };
          }
          function buildPluckCombTableQ10(oscOps, maxNodeIn, maxHarmIn) {
            /* @dqf:L1506 [= MESH] */
            var maxNode = clampIntV3(maxNodeIn, 2, 12);
            var maxHarm = clampIntV3(maxHarmIn, 1, 32);
            var stride = (maxHarm + 1);
            var table = new Int16Array(((maxNode + 1) * stride));
            for (var nNode = 2; nNode <= maxNode; nNode++) {
              for (var h = 1; h <= maxHarm; h++) {
                var mod2N = (h % (2 * nNode));
                var valQ10 = 0;
                if (((mod2N !== 0) && (mod2N !== nNode))) {
                  var sign = ((mod2N > nNode) ? (-1) : 1);
                  var remN = ((mod2N > nNode) ? (mod2N - nNode) : mod2N);
                  var folded = ((remN > (nNode - remN)) ? (nNode - remN) : remN);
                  if (((2 * folded) === nNode)) {
                    valQ10 = ONE_Q10;
                  } else {
                    var reg = oscOps.createRotorReg(folded, (2 * nNode));
                    oscOps.stepRotorFwdInto(reg);
                    valQ10 = clampIntV3(truncDivV3((reg[4] + 8192), ONE_Q14), 0, ONE_Q10);
                  }
                  valQ10 = (sign * valQ10);
                }
                table[((nNode * stride) + h)] = cleanZero(valQ10);
              }
            }
            return table;
          }
          function stepRotorWithMult(oscOps, reg6, wBaseQ24, multQ14) {
            /* @dqf:L1536 [+ TORQUE] */
            if ((multQ14 !== ONE_Q14)) {
              reg6[0] = clampIntV3(truncDivV3((wBaseQ24 * multQ14), ONE_Q14), 4, ((ONE_Q24 * 2) - 256));
            } else {
              reg6[0] = wBaseQ24;
            }
            oscOps.stepRotorFwdInto(reg6);
            return reg6;
          }
          function renderPeriodicAttack(cmdIn) {
            assertOrbitalPort("dqf.sub_periodic_attack", cmdIn, "PERIODIC_ATTACK_CMD", SCHEMA_SUB_ATK_CMD);
            /* @dqf:L1548 [| interface] */
            var oscOps = oscPort.ops;
            var familyId = ((cmdIn.familyId === undefined) ? 0 : cmdIn.familyId);
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var nyqGuardTenths = cleanZero(Math.trunc(((sr * 45)) / 10));
            var fT = ((cmdIn.freqTenths === undefined) ? 1100 : cmdIn.freqTenths);
            if ((fT > nyqGuardTenths)) {
              throw new RangeError((((("SISO Orbital Port Gate at 'dqf.sub_periodic_attack': freqTenths=" + fT) + " exceeds Nyquist ") + nyqGuardTenths) + " (CLASS-39)."));
            }
            var n = ((cmdIn.nSamples === undefined) ? 1024 : cmdIn.nSamples);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? 768 : cmdIn.gainQ10);
            var cissDir = ((cmdIn.cissStrokeDir === undefined) ? 1 : cmdIn.cissStrokeDir);
            var pluckNode = ((cmdIn.pluckNode === undefined) ? 5 : cmdIn.pluckNode);
            var slope = ((cmdIn.dampingSlope === undefined) ? 1 : cmdIn.dampingSlope);
            var pressedQ10 = ((cmdIn.pressedQ10 === undefined) ? 640 : cmdIn.pressedQ10);
            var strikePos = ((cmdIn.strikePosQ10 === undefined) ? 512 : cmdIn.strikePosQ10);
            var bellGain = ((cmdIn.bellGainQ10 === undefined) ? 640 : cmdIn.bellGainQ10);
            var pitchMult = (cmdIn.pitchMultQ14 || null);
            var cmdMeta = { "familyId": familyId, "freqTenths": fT, "sampleRate": sr, "pluckNode": pluckNode, "dampingSlope": slope, "cissStrokeDir": cissDir, "pressedQ10": pressedQ10, "strikePosQ10": strikePos, "bellGainQ10": bellGain, "gainQ10": gainQ10 };
            if (pitchMult) {
              var pmCopy = new Array(pitchMult.length);
              for (var pi = 0; pi < pitchMult.length; pi++) {
                pmCopy[pi] = cleanZero(cleanZero(Math.trunc(pitchMult[pi])));
              }
              cmdMeta.pitchMultQ14 = pmCopy;
            }
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            if (((n === 0) || (gainQ10 === 0))) {
              return { "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": 512, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0, "cmdMeta": cmdMeta };
            }
            var pair2 = new Int32Array(2);
            if ((familyId === 0)) {
              var maxH = Math.min(16, Math.max(1, truncDivV3(nyqGuardTenths, Math.max(10, fT))));
              if ((maxH >= 4)) {
                var weights = new Int32Array(16);
                for (var h = 4; h <= maxH; h++) {
                  var comb = PLUCK_SIN_16[((pluckNode * PLUCK_STRIDE_16) + h)];
                  var wVal = 0;
                  if ((slope === 0)) {
                    wVal = truncDivV3((comb * 9), h);
                  } else if ((slope === 1)) {
                    wVal = truncDivV3((comb * 7), h);
                  } else if ((slope === 2)) {
                    wVal = truncDivV3((comb * 20), (h * h));
                  } else {
                    wVal = truncDivV3((comb * 12), (h * h));
                  }
                  weights[(h - 1)] = cleanZero(wVal);
                }
                var regS = oscOps.createRotorReg(hzTenthsToRatioCmd(fT, sr));
                var wBaseS = regS[0];
                for (var i = 0; i < n; i++) {
                  var m14 = ((pitchMult && (i < pitchMult.length)) ? pitchMult[i] : ONE_Q14);
                  stepRotorWithMult(oscOps, regS, wBaseS, m14);
                  oscOps.evalChebyshevHarmonicsQ20Into(regS, weights, maxH, pair2);
                  railA[i] = cleanZero(truncDivV3(((pair2[0] * gainQ10) * 3), ONE_Q10));
                  railB[i] = cleanZero((cissDir * truncDivV3(((pair2[1] * gainQ10) * 3), ONE_Q10)));
                }
              }
            } else if ((familyId === 1)) {
              var regG = oscOps.createRotorReg(hzTenthsToRatioCmd(fT, sr));
              var wBaseG = regG[0];
              regG[2] = (-regG[1]);
              regG[3] = 0;
              regG[4] = 0;
              regG[5] = (-ONE_Q24);
              var maxHG = Math.min(10, Math.max(1, truncDivV3(nyqGuardTenths, Math.max(10, fT))));
              var wGlot = new Int32Array(10);
              if ((maxHG >= 4)) {
                for (var hg = 4; hg <= maxHG; hg++) {
                  var signG = (((hg & 1) === 0) ? (-1) : 1);
                  wGlot[(hg - 1)] = cleanZero((signG * truncDivV3((1716 * pressedQ10), (hg * ONE_Q10))));
                }
              }
              for (var ig = 0; ig < n; ig++) {
                var mg14 = ((pitchMult && (ig < pitchMult.length)) ? pitchMult[ig] : ONE_Q14);
                stepRotorWithMult(oscOps, regG, wBaseG, mg14);
                var sinQ10 = floorDivPow2V3(regG[4], ONE_Q14);
                var cosQ10 = floorDivPow2V3(regG[5], ONE_Q14);
                var cliff24 = 0;
                var chebA = 0;
                var chebB = 0;
                if ((cosQ10 > GLOTTAL_CLOSED_COS_Q10)) {
                  var u10 = clampIntV3(truncDivV3(((cosQ10 - GLOTTAL_CLOSED_COS_Q10) * ONE_Q10), GLOTTAL_OPEN_SPAN_Q10), 0, ONE_Q10);
                  var bellWin10 = cleanZero(Math.trunc(((u10 * (ONE_Q10 - u10))) / 256));
                  if ((sinQ10 > 0)) {
                    var snapQ10 = (-cleanZero(Math.trunc(((truncDivV3((u10 * sinQ10), ONE_Q10) * pressedQ10)) / 512)));
                    cliff24 = truncDivV3(((snapQ10 * 1800) * gainQ10), ONE_Q10);
                  }
                  if (((maxHG >= 4) && (bellWin10 > 0))) {
                    oscOps.evalChebyshevHarmonicsQ20Into(regG, wGlot, maxHG, pair2);
                    chebA = truncDivV3((truncDivV3((pair2[0] * bellWin10), ONE_Q10) * gainQ10), ONE_Q10);
                    chebB = truncDivV3((truncDivV3((pair2[1] * bellWin10), ONE_Q10) * gainQ10), ONE_Q10);
                  }
                }
                railA[ig] = cleanZero((cliff24 + chebA));
                railB[ig] = cleanZero((chebB - cleanZero(Math.trunc((cliff24) / 2))));
              }
            } else if ((familyId === 2)) {
              var f11 = clampIntV3(cleanZero(Math.trunc(((fT * 239)) / 169)), 100, nyqGuardTenths);
              var f21 = clampIntV3(cleanZero(Math.trunc(((fT * 15)) / 8)), 100, nyqGuardTenths);
              var reg11 = oscOps.createRotorReg(hzTenthsToRatioCmd(f11, sr));
              var reg21 = oscOps.createRotorReg(hzTenthsToRatioCmd(f21, sr));
              var w11 = reg11[0];
              var w21 = reg21[0];
              for (var im = 0; im < n; im++) {
                var mm14 = ((pitchMult && (im < pitchMult.length)) ? pitchMult[im] : ONE_Q14);
                stepRotorWithMult(oscOps, reg11, w11, mm14);
                stepRotorWithMult(oscOps, reg21, w21, mm14);
                var s11 = floorDivPow2V3(reg11[4], 16);
                var c11 = floorDivPow2V3(reg11[5], 16);
                var s21 = floorDivPow2V3(reg21[4], 16);
                var c21 = floorDivPow2V3(reg21[5], 16);
                var mixA = truncDivV3(((s11 * 680) + (s21 * 344)), ONE_Q10);
                var mixB = truncDivV3(((c11 * 520) - (c21 * 380)), ONE_Q10);
                railA[im] = cleanZero(truncDivV3((((mixA * strikePos) * gainQ10) * 3), (ONE_Q10 * ONE_Q10)));
                railB[im] = cleanZero(truncDivV3((((mixB * strikePos) * gainQ10) * 3), (ONE_Q10 * ONE_Q10)));
              }
            } else {
              var fD1 = fT;
              var fD2 = clampIntV3(cleanZero(Math.trunc(((fT * 1202)) / 1201)), 100, nyqGuardTenths);
              var fBell = clampIntV3(cleanZero(Math.trunc(((fT * 1775)) / 1404)), 100, nyqGuardTenths);
              var fClang = clampIntV3(cleanZero(Math.trunc(((fT * 478)) / 169)), 100, nyqGuardTenths);
              var rD1 = oscOps.createRotorReg(hzTenthsToRatioCmd(fD1, sr));
              var rD2 = oscOps.createRotorReg(hzTenthsToRatioCmd(fD2, sr));
              var rBell = oscOps.createRotorReg(hzTenthsToRatioCmd(fBell, sr));
              var rClang = oscOps.createRotorReg(hzTenthsToRatioCmd(fClang, sr));
              for (var ip = 0; ip < n; ip++) {
                oscOps.stepRotorFwdInto(rD1);
                oscOps.stepRotorFwdInto(rD2);
                oscOps.stepRotorFwdInto(rBell);
                oscOps.stepRotorFwdInto(rClang);
                var doubletA = floorDivPow2V3((rD1[4] + rD2[4]), 32);
                var doubletB = floorDivPow2V3((rD1[5] - rD2[5]), 32);
                var bellA = floorDivPow2V3(rBell[4], 16);
                var clangA = floorDivPow2V3(rClang[4], 16);
                var bellB = floorDivPow2V3((rBell[5] - rClang[5]), 32);
                var sumPA = truncDivV3((((doubletA * 420) + (bellA * 360)) + (clangA * 244)), ONE_Q10);
                var sumPB = truncDivV3(((doubletB * 520) + (bellB * 504)), ONE_Q10);
                railA[ip] = cleanZero(truncDivV3((((sumPA * bellGain) * gainQ10) * 3), (ONE_Q10 * ONE_Q10)));
                railB[ip] = cleanZero(truncDivV3((((sumPB * bellGain) * gainQ10) * 3), (ONE_Q10 * ONE_Q10)));
              }
            }
            return { "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": 512, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0, "cmdMeta": cmdMeta };
          }
          function decodePeriodicAttack(busIn) {
            assertOrbitalPort("dqf.sub_periodic_attack", busIn, "Z2_RAIL_BUS", SCHEMA_Z2_BUS);
            /* @dqf:L1726 [| interface] */
            var n = busIn.railA.length;
            var m = (busIn.cmdMeta || Object.create(null));
            var out = { "frameTag": "PERIODIC_ATTACK_CMD", "familyId": ((m.familyId === undefined) ? 0 : m.familyId), "freqTenths": ((m.freqTenths === undefined) ? 1100 : m.freqTenths), "nSamples": n, "sampleRate": ((m.sampleRate === undefined) ? 48000 : m.sampleRate), "pluckNode": ((m.pluckNode === undefined) ? 5 : m.pluckNode), "dampingSlope": ((m.dampingSlope === undefined) ? 1 : m.dampingSlope), "cissStrokeDir": ((m.cissStrokeDir === undefined) ? 1 : m.cissStrokeDir), "gainQ10": ((m.gainQ10 === undefined) ? 768 : m.gainQ10) };
            if (((m.pressedQ10 !== undefined) && (out.familyId === 1))) {
              out.pressedQ10 = m.pressedQ10;
            }
            if (((m.strikePosQ10 !== undefined) && (out.familyId === 2))) {
              out.strikePosQ10 = m.strikePosQ10;
            }
            if (((m.bellGainQ10 !== undefined) && (out.familyId === 3))) {
              out.bellGainQ10 = m.bellGainQ10;
            }
            if (Array.isArray(m.pitchMultQ14)) {
              out.pitchMultQ14 = m.pitchMultQ14.slice();
            }
            return out;
          }
          PLUCK_SIN_16 = buildPluckCombTableQ10(oscPort.ops, 9, 16);
          function verifyCompiledBrick() {
            var out = renderPeriodicAttack({ "frameTag": "PERIODIC_ATTACK_CMD", "familyId": 0, "freqTenths": 824, "nSamples": 1200, "sampleRate": 48000, "pluckNode": 4, "dampingSlope": 1, "cissStrokeDir": 1, "gainQ10": 768 });
            if (!((measurePeakAbs(out.railA) > 0))) return false;
            if (!((((PLUCK_SIN_16[((4 * PLUCK_STRIDE_16) + 4)] === 0) && (PLUCK_SIN_16[((4 * PLUCK_STRIDE_16) + 8)] === 0)) && (PLUCK_SIN_16[((4 * PLUCK_STRIDE_16) + 12)] === 0)))) return false;
            var glot = renderPeriodicAttack({ "frameTag": "PERIODIC_ATTACK_CMD", "familyId": 1, "freqTenths": 2200, "nSamples": 600, "sampleRate": 48000, "pressedQ10": 768, "gainQ10": 768 });
            if (!(((glot.railA[0] === 0) && (measurePeakAbs(glot.railA) > 0)))) return false;
            var dec = decodePeriodicAttack(out);
            if (!((((dec.nSamples === 1200) && (dec.freqTenths === 824)) && (dec.pluckNode === 4)))) return false;
            var blocked = false;
            try {
              renderPeriodicAttack({ "frameTag": "PERIODIC_ATTACK_CMD", "familyId": 0, "attackTau": 1200 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderPeriodicAttack({ "frameTag": "PERIODIC_ATTACK_CMD", "familyId": 0, "pluckNode": 99 });
            } catch (eNode) {
              blockedRange = (eNode instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            PLUCK_SIN_16: PLUCK_SIN_16,
            renderPeriodicAttack: renderPeriodicAttack
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderPeriodicAttack,
            decode: decodePeriodicAttack,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    (function registerCartridgeScope_3() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.sub_periodic_sustain",
        kind: "codec",
        requires: ["dqf.osc_rotor"],
        pins: { in: "periodic_sustain_cmd", out: "z2_rail_bus" },
        doc: {
          summary: "Layer-1 single-port fundamental sustain core sub-brick (H1..H3 [S21] standing wave, [KERNEL] L01 [5858 / 1716 / 2426 bps] closed-init glottal chest flow, [S34] 21:16 drumhead core, and [S34] 239:169 bronze carrier) bound exclusively to dqf.osc_rotor.",
          in: "PERIODIC_SUSTAIN_CMD { frameTag: 'PERIODIC_SUSTAIN_CMD', familyId: 0..3, freqTenths, nSamples, sampleRate, pluckNode, dampingSlope, cissStrokeDir, gainQ10, pitchMultQ14 }",
          out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
          rosettaRef: ["KERNEL", "L01", "S21", "S27", "S33", "S34", "S36", "S38"],
          guards: ["Bind strictly to dqf.osc_rotor with zero envelope decay, noise, or nonlinear saturation.", "Initialize glottal sustain (familyId === 1) at closed glottis (-x0, 0) so sample[0] === 0 with 0 onset click and exact 2426 bps closed window.", "Maintain exact rotor phase lock with dqf.sub_periodic_attack across constant and pitch-modulated trajectories."]
        },
        datum: function () { return {"frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": 0, "freqTenths": 1100, "nSamples": 1024, "sampleRate": 48000, "pluckNode": 5, "dampingSlope": 1, "cissStrokeDir": 1, "gainQ10": 768}; },
        create: function (ports) {
          var oscPort = ports["dqf.osc_rotor"];
          var ONE_Q24 = 16777216;
          var ONE_Q20 = 1048576;
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var GLOTTAL_CLOSED_COS_Q10 = -741;
          var GLOTTAL_OPEN_SPAN_Q10 = 1765;
          var PLUCK_STRIDE_3 = 4;
          var PLUCK_SIN_3 = new Int16Array([0]);
          var SCHEMA_SUB_SUS_CMD = {"familyId": {"kind": "int", "min": 0, "max": 3}, "freqTenths": {"kind": "int", "min": 100, "max": 864000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "pluckNode": {"kind": "int", "min": 2, "max": 9}, "dampingSlope": {"kind": "int", "min": 0, "max": 3}, "cissStrokeDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "pitchMultQ14": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "elemMin": 1024, "elemMax": 131072}};
          var SCHEMA_Z2_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 9600000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 9600000}, "widthQ10": {"kind": "int", "min": 0, "max": 1024}, "fadeInSamples": {"kind": "int", "min": 0, "max": 960000}, "fadeOutSamples": {"kind": "int", "min": 0, "max": 960000}, "quadOrbit": {"kind": "int", "min": 0, "max": 1}, "cmdMeta": {"kind": "frame"}};
          function measurePeakAbs(buf) {
            /* @dqf:L1875 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function hzTenthsToRatioCmd(freqTenthsIn, sampleRateIn) {
            /* @dqf:L1889 [= MESH] */
            return { "frameTag": "ROTOR_RATIO_CMD", "ratioNum": freqTenthsIn, "ratioDen": (sampleRateIn * 10) };
          }
          function buildPluckCombTableQ10(oscOps, maxNodeIn, maxHarmIn) {
            /* @dqf:L1899 [= MESH] */
            var maxNode = clampIntV3(maxNodeIn, 2, 12);
            var maxHarm = clampIntV3(maxHarmIn, 1, 32);
            var stride = (maxHarm + 1);
            var table = new Int16Array(((maxNode + 1) * stride));
            for (var nNode = 2; nNode <= maxNode; nNode++) {
              for (var h = 1; h <= maxHarm; h++) {
                var mod2N = (h % (2 * nNode));
                var valQ10 = 0;
                if (((mod2N !== 0) && (mod2N !== nNode))) {
                  var sign = ((mod2N > nNode) ? (-1) : 1);
                  var remN = ((mod2N > nNode) ? (mod2N - nNode) : mod2N);
                  var folded = ((remN > (nNode - remN)) ? (nNode - remN) : remN);
                  if (((2 * folded) === nNode)) {
                    valQ10 = ONE_Q10;
                  } else {
                    var reg = oscOps.createRotorReg(folded, (2 * nNode));
                    oscOps.stepRotorFwdInto(reg);
                    valQ10 = clampIntV3(truncDivV3((reg[4] + 8192), ONE_Q14), 0, ONE_Q10);
                  }
                  valQ10 = (sign * valQ10);
                }
                table[((nNode * stride) + h)] = cleanZero(valQ10);
              }
            }
            return table;
          }
          function stepRotorWithMult(oscOps, reg6, wBaseQ24, multQ14) {
            /* @dqf:L1929 [+ TORQUE] */
            if ((multQ14 !== ONE_Q14)) {
              reg6[0] = clampIntV3(truncDivV3((wBaseQ24 * multQ14), ONE_Q14), 4, ((ONE_Q24 * 2) - 256));
            } else {
              reg6[0] = wBaseQ24;
            }
            oscOps.stepRotorFwdInto(reg6);
            return reg6;
          }
          function renderSustainInternal(cmdIn, optOpenGateOut) {
            /* @dqf:L1941 [| interface] */
            assertOrbitalPort("dqf.sub_periodic_sustain", cmdIn, "PERIODIC_SUSTAIN_CMD", SCHEMA_SUB_SUS_CMD);
            var oscOps = oscPort.ops;
            var familyId = ((cmdIn.familyId === undefined) ? 0 : cmdIn.familyId);
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var nyqGuardTenths = cleanZero(Math.trunc(((sr * 45)) / 10));
            var fT = ((cmdIn.freqTenths === undefined) ? 1100 : cmdIn.freqTenths);
            if ((fT > nyqGuardTenths)) {
              throw new RangeError((((("SISO Orbital Port Gate at 'dqf.sub_periodic_sustain': freqTenths=" + fT) + " exceeds Nyquist ") + nyqGuardTenths) + " (CLASS-39)."));
            }
            var n = ((cmdIn.nSamples === undefined) ? 1024 : cmdIn.nSamples);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? 768 : cmdIn.gainQ10);
            var cissDir = ((cmdIn.cissStrokeDir === undefined) ? 1 : cmdIn.cissStrokeDir);
            var pluckNode = ((cmdIn.pluckNode === undefined) ? 5 : cmdIn.pluckNode);
            var slope = ((cmdIn.dampingSlope === undefined) ? 1 : cmdIn.dampingSlope);
            var pitchMult = (cmdIn.pitchMultQ14 || null);
            var cmdMeta = { "familyId": familyId, "freqTenths": fT, "sampleRate": sr, "pluckNode": pluckNode, "dampingSlope": slope, "cissStrokeDir": cissDir, "gainQ10": gainQ10 };
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            if (((n === 0) || (gainQ10 === 0))) {
              return { "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": 512, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0, "cmdMeta": cmdMeta };
            }
            var pair2 = new Int32Array(2);
            if ((familyId === 0)) {
              var maxH = Math.min(3, Math.max(1, truncDivV3(nyqGuardTenths, Math.max(10, fT))));
              var weights = new Int32Array(3);
              var h2Scale = ((slope === 0) ? 720 : ((slope === 1) ? 640 : ((slope === 2) ? 560 : 440)));
              var h3Scale = ((slope === 0) ? 520 : ((slope === 1) ? 420 : ((slope === 2) ? 340 : 220)));
              weights[0] = PLUCK_SIN_3[((pluckNode * PLUCK_STRIDE_3) + 1)];
              if ((maxH >= 2)) {
                weights[1] = truncDivV3((PLUCK_SIN_3[((pluckNode * PLUCK_STRIDE_3) + 2)] * h2Scale), ONE_Q10);
              }
              if ((maxH >= 3)) {
                weights[2] = truncDivV3((PLUCK_SIN_3[((pluckNode * PLUCK_STRIDE_3) + 3)] * h3Scale), ONE_Q10);
              }
              var regS = oscOps.createRotorReg(hzTenthsToRatioCmd(fT, sr));
              var wBaseS = regS[0];
              for (var i = 0; i < n; i++) {
                var m14 = ((pitchMult && (i < pitchMult.length)) ? pitchMult[i] : ONE_Q14);
                stepRotorWithMult(oscOps, regS, wBaseS, m14);
                oscOps.evalChebyshevHarmonicsQ20Into(regS, weights, maxH, pair2);
                railA[i] = cleanZero(truncDivV3(((pair2[0] * gainQ10) * 4), ONE_Q10));
                railB[i] = cleanZero((cissDir * truncDivV3(((pair2[1] * gainQ10) * 4), ONE_Q10)));
              }
            } else if ((familyId === 1)) {
              var regG = oscOps.createRotorReg(hzTenthsToRatioCmd(fT, sr));
              var wBaseG = regG[0];
              regG[2] = (-regG[1]);
              regG[3] = 0;
              regG[4] = 0;
              regG[5] = (-ONE_Q24);
              var prevFlow20 = 0;
              var dcAcc20 = 0;
              for (var ig = 0; ig < n; ig++) {
                var mg14 = ((pitchMult && (ig < pitchMult.length)) ? pitchMult[ig] : ONE_Q14);
                stepRotorWithMult(oscOps, regG, wBaseG, mg14);
                var sinQ10 = floorDivPow2V3(regG[4], ONE_Q14);
                var cosQ10 = floorDivPow2V3(regG[5], ONE_Q14);
                var flow20 = 0;
                var gateQ10 = 0;
                if ((cosQ10 > GLOTTAL_CLOSED_COS_Q10)) {
                  var u10 = clampIntV3(truncDivV3(((cosQ10 - GLOTTAL_CLOSED_COS_Q10) * ONE_Q10), GLOTTAL_OPEN_SPAN_Q10), 0, ONE_Q10);
                  var dome20 = truncDivV3(((u10 * u10) * (3072 - (2 * u10))), ONE_Q10);
                  var asym10 = (ONE_Q10 + truncDivV3((sinQ10 * 424), ONE_Q10));
                  flow20 = clampIntV3(truncDivV3((dome20 * asym10), ONE_Q10), 0, (ONE_Q20 * 2));
                  gateQ10 = ((sinQ10 <= 256) ? u10 : truncDivV3((u10 * (ONE_Q10 - sinQ10)), ONE_Q10));
                  gateQ10 = clampIntV3(gateQ10, 0, ONE_Q10);
                }
                if ((optOpenGateOut && (ig < optOpenGateOut.length))) {
                  optOpenGateOut[ig] = gateQ10;
                }
                var deriv20 = (flow20 - prevFlow20);
                prevFlow20 = flow20;
                dcAcc20 = (dcAcc20 + cleanZero(Math.trunc(((flow20 - dcAcc20)) / 256)));
                var chestZeroDc20 = (flow20 - dcAcc20);
                var derivBoost = clampIntV3(truncDivV3((sr * 3), Math.max(400, fT)), 5, 14);
                var voice24 = truncDivV3((((chestZeroDc20 * 3) + (deriv20 * derivBoost)) * gainQ10), ONE_Q10);
                var quad24 = truncDivV3((((chestZeroDc20 * 2) - (deriv20 * cleanZero(Math.trunc((derivBoost) / 2)))) * gainQ10), (ONE_Q10 * 3));
                railA[ig] = cleanZero(voice24);
                railB[ig] = cleanZero(quad24);
              }
            } else if ((familyId === 2)) {
              var fKettle = clampIntV3(cleanZero(Math.trunc(((fT * 21)) / 16)), 100, nyqGuardTenths);
              var rFund = oscOps.createRotorReg(hzTenthsToRatioCmd(fT, sr));
              var rKettle = oscOps.createRotorReg(hzTenthsToRatioCmd(fKettle, sr));
              var wFund = rFund[0];
              var wKettle = rKettle[0];
              for (var im = 0; im < n; im++) {
                var mm14 = ((pitchMult && (im < pitchMult.length)) ? pitchMult[im] : ONE_Q14);
                stepRotorWithMult(oscOps, rFund, wFund, mm14);
                stepRotorWithMult(oscOps, rKettle, wKettle, mm14);
                var s0 = floorDivPow2V3(rFund[4], 16);
                var c0 = floorDivPow2V3(rFund[5], 16);
                var sK = floorDivPow2V3(rKettle[4], 16);
                var cK = floorDivPow2V3(rKettle[5], 16);
                railA[im] = cleanZero(truncDivV3(((((s0 * 820) + (sK * 204)) * gainQ10) * 4), (ONE_Q10 * ONE_Q10)));
                railB[im] = cleanZero(truncDivV3(((((c0 * 700) - (cK * 324)) * gainQ10) * 4), (ONE_Q10 * ONE_Q10)));
              }
            } else {
              var fBow = clampIntV3(cleanZero(Math.trunc(((fT * 239)) / 169)), 100, nyqGuardTenths);
              var rP1 = oscOps.createRotorReg(hzTenthsToRatioCmd(fT, sr));
              var rP2 = oscOps.createRotorReg(hzTenthsToRatioCmd(fBow, sr));
              for (var ip = 0; ip < n; ip++) {
                oscOps.stepRotorFwdInto(rP1);
                oscOps.stepRotorFwdInto(rP2);
                var sp1 = floorDivPow2V3(rP1[4], 16);
                var cp1 = floorDivPow2V3(rP1[5], 16);
                var sp2 = floorDivPow2V3(rP2[4], 16);
                var cp2 = floorDivPow2V3(rP2[5], 16);
                railA[ip] = cleanZero(truncDivV3(((((sp1 * 560) + (sp2 * 464)) * gainQ10) * 3), (ONE_Q10 * ONE_Q10)));
                railB[ip] = cleanZero(truncDivV3(((((cp1 * 512) - (cp2 * 512)) * gainQ10) * 3), (ONE_Q10 * ONE_Q10)));
              }
            }
            return { "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": 512, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0, "cmdMeta": cmdMeta };
          }
          function renderPeriodicSustain(cmdIn) {
            /* @dqf:L2085 [| interface] */
            return renderSustainInternal(cmdIn, null);
          }
          function decodePeriodicSustain(busIn) {
            assertOrbitalPort("dqf.sub_periodic_sustain", busIn, "Z2_RAIL_BUS", SCHEMA_Z2_BUS);
            /* @dqf:L2091 [| interface] */
            var n = busIn.railA.length;
            var m = (busIn.cmdMeta || Object.create(null));
            return { "frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": ((m.familyId === undefined) ? 0 : m.familyId), "freqTenths": ((m.freqTenths === undefined) ? 1100 : m.freqTenths), "nSamples": n, "sampleRate": ((m.sampleRate === undefined) ? 48000 : m.sampleRate), "pluckNode": ((m.pluckNode === undefined) ? 5 : m.pluckNode), "dampingSlope": ((m.dampingSlope === undefined) ? 1 : m.dampingSlope), "cissStrokeDir": ((m.cissStrokeDir === undefined) ? 1 : m.cissStrokeDir), "gainQ10": ((m.gainQ10 === undefined) ? 768 : m.gainQ10) };
          }
          PLUCK_SIN_3 = buildPluckCombTableQ10(oscPort.ops, 9, 3);
          function verifyCompiledBrick() {
            if (!(((PLUCK_SIN_3[((2 * PLUCK_STRIDE_3) + 2)] === 0) && (PLUCK_SIN_3[((2 * PLUCK_STRIDE_3) + 1)] === ONE_Q10)))) return false;
            var gate = new Int16Array(2400);
            var glot = renderSustainInternal({ "frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": 1, "freqTenths": 2000, "nSamples": 2400, "sampleRate": 48000, "gainQ10": 768 }, gate);
            if (!(((glot.railA[0] === 0) && (measurePeakAbs(glot.railA) > 0)))) return false;
            var closedCount = 0;
            for (var i = 0; i < 2400; i++) {
              if ((gate[i] === 0)) {
                closedCount += 1;
              }
            }
            var closedBps = cleanZero(Math.trunc(((closedCount * 10000)) / 2400));
            if (!(((closedBps >= 2100) && (closedBps <= 2900)))) return false;
            var dec = decodePeriodicSustain(glot);
            if (!((((dec.nSamples === 2400) && (dec.familyId === 1)) && (dec.freqTenths === 2000)))) return false;
            var blocked = false;
            try {
              renderPeriodicSustain({ "frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": 0, "vowelId": 1 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderPeriodicSustain({ "frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": 0, "pluckNode": 1 });
            } catch (eSus) {
              blockedRange = (eSus instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            PLUCK_SIN_3: PLUCK_SIN_3,
            renderSustainWithGate: renderSustainInternal,
            renderPeriodicSustain: renderPeriodicSustain
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderPeriodicSustain,
            decode: decodePeriodicSustain,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    (function registerCartridgeScope_4() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.sub_dual_decay",
        kind: "codec",
        requires: ["dqf.env_s20"],
        pins: { in: "dual_decay_cmd", out: "z2_rail_bus" },
        doc: {
          summary: "Layer-1 single-port dual-rate [S20] damper sub-brick: applies fast Q20 damping to upper attack partials and long Q20 damping to fundamental sustain core (nonlinearCount == 0), solving frozen-ratio organ buzz linearly.",
          in: "DUAL_DECAY_CMD { frameTag: 'DUAL_DECAY_CMD', attackA, attackB, sustainA, sustainB, attackTau, sustainTau, attackSamples, attackGainQ10, sustainGainQ10, widthQ10 }",
          out: "Z2_RAIL_BUS { frameTag: 'Z2_RAIL_BUS', railA: Int32Array, railB: Int32Array, widthQ10, fadeInSamples, fadeOutSamples, quadOrbit }",
          rosettaRef: ["KERNEL", "L01", "S20", "S38"],
          guards: ["Bind strictly to dqf.env_s20 with zero oscillator, turbulence, or nonlinear waveshaping dependencies.", "Damp attack rail independently of sustain rail via envOps.stepDualDecayQ20Into with zero waveshaping (nonlinearCount === 0).", "Emit Z2_RAIL_BUS directly compatible with dqf.galois_dac and Layer-2 polyphonic voice summing."]
        },
        datum: function () { return {"frameTag": "DUAL_DECAY_CMD", "attackA": [0, 1200000, -1200000, 800000], "attackB": [400000, 0, -400000, 0], "sustainA": [0, 1600000, -1600000, 1500000], "sustainB": [600000, 0, -600000, 0], "attackTau": 1440, "sustainTau": 36000, "attackSamples": 1, "attackGainQ10": 1024, "sustainGainQ10": 1024, "widthQ10": 512}; },
        create: function (ports) {
          var envPort = ports["dqf.env_s20"];
          var ONE_Q20 = 1048576;
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var SCHEMA_SUB_DECAY_CMD = {"attackA": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "attackB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "sustainA": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "sustainB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "attackTau": {"kind": "int", "min": 1, "max": 960000}, "sustainTau": {"kind": "int", "min": 1, "max": 960000}, "attackSamples": {"kind": "int", "min": 1, "max": 960000}, "attackGainQ10": {"kind": "int", "min": 0, "max": 4096}, "sustainGainQ10": {"kind": "int", "min": 0, "max": 4096}, "widthQ10": {"kind": "int", "min": 0, "max": 1024}};
          var SCHEMA_Z2_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 9600000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 9600000}, "widthQ10": {"kind": "int", "min": 0, "max": 1024}, "fadeInSamples": {"kind": "int", "min": 0, "max": 960000}, "fadeOutSamples": {"kind": "int", "min": 0, "max": 960000}, "quadOrbit": {"kind": "int", "min": 0, "max": 1}, "cmdMeta": {"kind": "frame"}};
          function applyDualDecay(cmdIn) {
            assertOrbitalPort("dqf.sub_dual_decay", cmdIn, "DUAL_DECAY_CMD", SCHEMA_SUB_DECAY_CMD);
            /* @dqf:L2217 [| interface] */
            var envOps = envPort.ops;
            var atkA = cmdIn.attackA;
            var atkB = cmdIn.attackB;
            var susA = cmdIn.sustainA;
            var susB = cmdIn.sustainB;
            var nSus = ((susA && ((typeof (susA.length)) === "number")) ? susA.length : 0);
            var nAtk = ((atkA && ((typeof (atkA.length)) === "number")) ? atkA.length : 0);
            var n = ((nSus > nAtk) ? nSus : nAtk);
            var attackTau = ((cmdIn.attackTau === undefined) ? 1440 : cmdIn.attackTau);
            var sustainTau = ((cmdIn.sustainTau === undefined) ? 36000 : cmdIn.sustainTau);
            var attackSamples = ((cmdIn.attackSamples === undefined) ? 1 : cmdIn.attackSamples);
            var atkGain = ((cmdIn.attackGainQ10 === undefined) ? ONE_Q10 : cmdIn.attackGainQ10);
            var susGain = ((cmdIn.sustainGainQ10 === undefined) ? ONE_Q10 : cmdIn.sustainGainQ10);
            var widthQ10 = ((cmdIn.widthQ10 === undefined) ? 512 : cmdIn.widthQ10);
            var cmdMeta = { "attackTau": attackTau, "sustainTau": sustainTau, "attackSamples": attackSamples, "attackGainQ10": atkGain, "sustainGainQ10": susGain };
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            if ((n === 0)) {
              return { "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": widthQ10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0, "cmdMeta": cmdMeta };
            }
            var envPair2 = Int32Array.from([ONE_Q20, ONE_Q20]);
            var dcPair2 = [0, 0];
            var s20TickCount = 0;
            for (var i = 0; i < n; i++) {
              var rampQ14 = (((attackSamples > 1) && (i < attackSamples)) ? truncDivV3(((i + 1) * ONE_Q14), attackSamples) : ONE_Q14);
              var eAtk20 = envPair2[0];
              var eSus20 = envPair2[1];
              var aAtk = ((atkA && (i < nAtk)) ? cleanZero(Math.trunc((atkA[i] || 0))) : 0);
              var bAtk = ((atkB && (i < atkB.length)) ? cleanZero(Math.trunc((atkB[i] || 0))) : 0);
              var aSus = ((susA && (i < nSus)) ? cleanZero(Math.trunc((susA[i] || 0))) : 0);
              var bSus = ((susB && (i < susB.length)) ? cleanZero(Math.trunc((susB[i] || 0))) : 0);
              var termAtkA = truncDivV3((truncDivV3((aAtk * eAtk20), ONE_Q20) * atkGain), ONE_Q10);
              var termAtkB = truncDivV3((truncDivV3((bAtk * eAtk20), ONE_Q20) * atkGain), ONE_Q10);
              var termSusA = truncDivV3((truncDivV3((aSus * eSus20), ONE_Q20) * susGain), ONE_Q10);
              var termSusB = truncDivV3((truncDivV3((bSus * eSus20), ONE_Q20) * susGain), ONE_Q10);
              var sumA = truncDivV3(((termAtkA + termSusA) * rampQ14), ONE_Q14);
              var sumB = truncDivV3(((termAtkB + termSusB) * rampQ14), ONE_Q14);
              railA[i] = cleanZero(sumA);
              railB[i] = cleanZero(sumB);
              if (((i & 63) === 0)) {
                if ((s20TickCount >= 8)) {
                  dcPair2[0] = 0;
                  dcPair2[1] = 0;
                  s20TickCount = 0;
                }
                var amp20 = clampIntV3(cleanZero(Math.trunc((sumA) / 400000)), (-20), 20);
                envOps.stepS20FwdInto(dcPair2, amp20);
                s20TickCount += 1;
              }
              envOps.stepDualDecayQ20Into(envPair2, attackTau, sustainTau);
            }
            return { "frameTag": "Z2_RAIL_BUS", "railA": railA, "railB": railB, "widthQ10": widthQ10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0, "cmdMeta": cmdMeta };
          }
          function decodeDualDecay(busIn) {
            assertOrbitalPort("dqf.sub_dual_decay", busIn, "Z2_RAIL_BUS", SCHEMA_Z2_BUS);
            /* @dqf:L2300 [| interface] */
            var srcA = busIn.railA;
            var srcB = (busIn.railB || new Int32Array(srcA.length));
            var m = (busIn.cmdMeta || Object.create(null));
            return { "frameTag": "DUAL_DECAY_CMD", "attackA": new Int32Array(srcA.length), "attackB": new Int32Array(srcB.length), "sustainA": srcA, "sustainB": srcB, "attackTau": ((m.attackTau === undefined) ? 1440 : m.attackTau), "sustainTau": ((m.sustainTau === undefined) ? 36000 : m.sustainTau), "attackSamples": ((m.attackSamples === undefined) ? 1 : m.attackSamples), "attackGainQ10": ((m.attackGainQ10 === undefined) ? 1024 : m.attackGainQ10), "sustainGainQ10": ((m.sustainGainQ10 === undefined) ? 1024 : m.sustainGainQ10), "widthQ10": ((busIn.widthQ10 === undefined) ? 512 : busIn.widthQ10) };
          }
          function verifyCompiledBrick() {
            var n = 4800;
            var ones = new Int32Array(n);
            for (var i = 0; i < n; i++) {
              ones[i] = 1000000;
            }
            var outAtkOnly = applyDualDecay({ "frameTag": "DUAL_DECAY_CMD", "attackA": ones, "sustainA": new Int32Array(n), "attackTau": 600, "sustainTau": 24000, "attackSamples": 1 });
            var outSusOnly = applyDualDecay({ "frameTag": "DUAL_DECAY_CMD", "attackA": new Int32Array(n), "sustainA": ones, "attackTau": 600, "sustainTau": 24000, "attackSamples": 1 });
            if (!(((outAtkOnly.railA[2400] * 10) < outSusOnly.railA[2400]))) return false;
            var dec = decodeDualDecay(outSusOnly);
            if (!((((dec.sustainA.length === n) && (dec.attackTau === 600)) && (dec.sustainTau === 24000)))) return false;
            var blocked = false;
            try {
              applyDualDecay({ "frameTag": "DUAL_DECAY_CMD", "sustainA": ones, "l12DriveBand": 2 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              applyDualDecay({ "frameTag": "DUAL_DECAY_CMD", "sustainA": ones, "attackTau": (-10) });
            } catch (eD) {
              blockedRange = (eD instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            applyDualDecay: applyDualDecay
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: applyDualDecay,
            decode: decodeDualDecay,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    (function registerCartridgeScope_5() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.base_string",
        kind: "codec",
        requires: ["dqf.sub_transient_air", "dqf.sub_periodic_attack", "dqf.sub_periodic_sustain", "dqf.sub_dual_decay"],
        pins: { in: "base_string_cmd", out: "clean_string_bus" },
        doc: {
          summary: "Layer-1A 1D clean physical string seed composing isolated transient-air, [S21] H4..H16 attack-partials, H1..H3 sustain-core, and dual-rate [S20] decay sub-bricks (41 Hz E1 bass to plain steel & bow swells; nonlinearCount == 0).",
          in: "BASE_STRING_CMD { frameTag: 'BASE_STRING_CMD', freqTenths, nSamples, sampleRate, pluckNode: 2..9, dampingSlope: 0..3, attackSamples, attackTau, sustainTau, pickAirGainQ10, cissStrokeDir: -1|1, gainQ10, saltU32 }",
          out: "CLEAN_STRING_BUS { frameTag: 'CLEAN_STRING_BUS', railA, railB, freqTenths, sampleRate, pluckNode, dampingSlope, attackSamples, cissStrokeDir, peakInt24, earlyHfBps, lateHfBps, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "S20", "S21", "S33", "S36", "S38"],
          guards: ["Compose strictly through dqf.sub_transient_air, dqf.sub_periodic_attack, dqf.sub_periodic_sustain, and dqf.sub_dual_decay with 0 nonlinear waveshaping (nonlinearCount === 0).", "Guarantee earlyHfBps >= 2 * lateHfBps on plucked notes so bright H4..H16 pick snap melts organically into warm H1..H3 sustain without organ freeze.", "Reject foreign amp-drive, cabinet, vowel, or snare-wire keys at ingress via DQF.assertFrameContract (CLASS-35)."]
        },
        datum: function () { return {"frameTag": "BASE_STRING_CMD", "freqTenths": 824, "nSamples": 4096, "sampleRate": 48000, "pluckNode": 5, "dampingSlope": 1, "attackSamples": 24, "attackTau": 1680, "sustainTau": 44000, "pickAirGainQ10": 320, "cissStrokeDir": 1, "gainQ10": 1024, "saltU32": 2654435769}; },
        create: function (ports) {
          var subAirPort = ports["dqf.sub_transient_air"];
          var subAtkPort = ports["dqf.sub_periodic_attack"];
          var subSusPort = ports["dqf.sub_periodic_sustain"];
          var subDecayPort = ports["dqf.sub_dual_decay"];
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var NOMINAL_PEAK_24 = 5200000;
          var SCHEMA_STRING_CMD = {"freqTenths": {"kind": "int", "min": 200, "max": 864000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "pluckNode": {"kind": "int", "min": 2, "max": 9}, "dampingSlope": {"kind": "int", "min": 0, "max": 3}, "attackSamples": {"kind": "int", "min": 1, "max": 96000}, "attackTau": {"kind": "int", "min": 120, "max": 480000}, "sustainTau": {"kind": "int", "min": 600, "max": 960000}, "pickAirGainQ10": {"kind": "int", "min": 0, "max": 1536}, "cissStrokeDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}};
          var SCHEMA_STRING_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "freqTenths": {"kind": "int", "min": 200, "max": 864000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "pluckNode": {"kind": "int", "min": 2, "max": 9}, "dampingSlope": {"kind": "int", "min": 0, "max": 3}, "attackSamples": {"kind": "int", "min": 1, "max": 96000}, "attackTau": {"kind": "int", "min": 120, "max": 480000}, "sustainTau": {"kind": "int", "min": 600, "max": 960000}, "pickAirGainQ10": {"kind": "int", "min": 0, "max": 1536}, "cissStrokeDir": {"kind": "int", "min": -1, "max": 1, "values": [-1, 1]}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "earlyHfBps": {"kind": "int", "min": 0, "max": 40000}, "lateHfBps": {"kind": "int", "min": 0, "max": 40000}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function measurePeakAbs(buf) {
            /* @dqf:L2446 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
            /* @dqf:L2460 [% LEVER] */
            var n = railA.length;
            var peakA = measurePeakAbs(railA);
            var peakB = measurePeakAbs(railB);
            var peakMax = ((peakA > peakB) ? peakA : peakB);
            var target = clampIntV3(targetPeakIn, 0, FULL_SCALE_24);
            if (((peakMax <= 0) || (target <= 0))) {
              return 0;
            }
            var scaleQ14 = truncDivV3((target * ONE_Q14), peakMax);
            if ((scaleQ14 <= 0)) {
              scaleQ14 = 1;
            }
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var va = cleanZero(truncDivV3((railA[i] * scaleQ14), ONE_Q14));
              var vb = cleanZero(truncDivV3((railB[i] * scaleQ14), ONE_Q14));
              railA[i] = va;
              railB[i] = vb;
              var aa = Math.abs(va);
              var ab = Math.abs(vb);
              if ((aa > outPeak)) {
                outPeak = aa;
              }
              if ((ab > outPeak)) {
                outPeak = ab;
              }
            }
            return outPeak;
          }
          function measureWindowHfSlopeBps(buf, startIdxIn, endIdxIn) {
            /* @dqf:L2493 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var sIdx = clampIntV3(startIdxIn, 1, Math.max(1, (n - 1)));
            var eIdx = clampIntV3(endIdxIn, sIdx, n);
            var sumDiff = 0;
            var sumAbs = 0;
            for (var i = sIdx; i < eIdx; i++) {
              var cur = cleanZero(Math.trunc((buf[i] || 0)));
              var prev = cleanZero(Math.trunc((buf[(i - 1)] || 0)));
              sumDiff += Math.abs((cur - prev));
              sumAbs += Math.abs(cur);
            }
            if ((sumAbs <= 0)) {
              return 0;
            }
            return cleanZero(truncDivV3((sumDiff * 10000), sumAbs));
          }
          function toZ2RailBus(seedBus, optWidthQ10) {
            /* @dqf:L2513 [= MESH] */
            var w10 = clampIntV3(((optWidthQ10 === undefined) ? 512 : optWidthQ10), 0, ONE_Q10);
            var srcA = ((seedBus && seedBus.railA) ? seedBus.railA : new Int32Array(0));
            var srcB = ((seedBus && seedBus.railB) ? seedBus.railB : new Int32Array(0));
            return { "frameTag": "Z2_RAIL_BUS", "railA": srcA, "railB": srcB, "widthQ10": w10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
          }
          function renderBaseString(cmdIn) {
            assertOrbitalPort("dqf.base_string", cmdIn, "BASE_STRING_CMD", SCHEMA_STRING_CMD);
            /* @dqf:L2530 [| interface] */
            var subAir = subAirPort.ops;
            var subAtk = subAtkPort.ops;
            var subSus = subSusPort.ops;
            var subDecay = subDecayPort.ops;
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var nyqMax = cleanZero(Math.trunc(((sr * 45)) / 10));
            var fT = ((cmdIn.freqTenths === undefined) ? 824 : cmdIn.freqTenths);
            if ((fT > nyqMax)) {
              throw new RangeError((((("SISO Orbital Port Gate at 'dqf.base_string': freqTenths=" + fT) + " exceeds Nyquist ") + nyqMax) + " (CLASS-39)."));
            }
            var n = ((cmdIn.nSamples === undefined) ? 4096 : cmdIn.nSamples);
            var pluckNode = ((cmdIn.pluckNode === undefined) ? 5 : cmdIn.pluckNode);
            var dampingSlope = ((cmdIn.dampingSlope === undefined) ? 1 : cmdIn.dampingSlope);
            var attackSamples = ((cmdIn.attackSamples === undefined) ? 24 : cmdIn.attackSamples);
            var defAtkTau = ((dampingSlope === 0) ? 2200 : ((dampingSlope === 1) ? 1680 : ((dampingSlope === 2) ? 1320 : 920)));
            var defSusTau = ((dampingSlope === 3) ? 52000 : 44000);
            var attackTau = ((cmdIn.attackTau === undefined) ? defAtkTau : cmdIn.attackTau);
            var effAtkTau = ((attackSamples > 480) ? Math.max(attackTau, (attackSamples * 2)) : attackTau);
            var sustainTau = ((cmdIn.sustainTau === undefined) ? defSusTau : cmdIn.sustainTau);
            var rawPickAir = ((cmdIn.pickAirGainQ10 === undefined) ? 320 : cmdIn.pickAirGainQ10);
            var effPickAir = ((attackSamples >= 1200) ? 0 : ((attackSamples > 240) ? truncDivV3((rawPickAir * 240), attackSamples) : rawPickAir));
            var cissDir = ((cmdIn.cissStrokeDir === undefined) ? 1 : cmdIn.cissStrokeDir);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? ONE_Q10 : cmdIn.gainQ10);
            var saltU32 = ((cmdIn.saltU32 === undefined) ? 2654435769 : (((cmdIn.saltU32) >>> 0) || 2654435769));
            var airOut = subAir.renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": n, "modeId": 0, "burstSamples": clampIntV3(Math.max(72, (attackSamples * 4)), 72, 360), "gainQ10": effPickAir, "tiltQ10": ((dampingSlope >= 2) ? 420 : 720), "saltU32": saltU32, "strokeDir": cissDir });
            var atkOut = subAtk.renderPeriodicAttack({ "frameTag": "PERIODIC_ATTACK_CMD", "familyId": 0, "freqTenths": fT, "nSamples": n, "sampleRate": sr, "pluckNode": pluckNode, "dampingSlope": dampingSlope, "cissStrokeDir": cissDir, "gainQ10": 860 });
            var susOut = subSus.renderPeriodicSustain({ "frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": 0, "freqTenths": fT, "nSamples": n, "sampleRate": sr, "pluckNode": pluckNode, "dampingSlope": dampingSlope, "cissStrokeDir": cissDir, "gainQ10": 780 });
            var bodyBus = subDecay.applyDualDecay({ "frameTag": "DUAL_DECAY_CMD", "attackA": atkOut.railA, "attackB": atkOut.railB, "sustainA": susOut.railA, "sustainB": susOut.railB, "attackTau": effAtkTau, "sustainTau": sustainTau, "attackSamples": attackSamples, "attackGainQ10": 1024, "sustainGainQ10": 1024, "widthQ10": 512 });
            var railA = bodyBus.railA;
            var railB = bodyBus.railB;
            for (var i = 0; i < n; i++) {
              var pAir = airOut.rail[i];
              railA[i] = cleanZero((railA[i] + pAir));
              railB[i] = cleanZero((railB[i] + cleanZero(Math.trunc((pAir) / 2))));
            }
            var targetPeak = truncDivV3((NOMINAL_PEAK_24 * gainQ10), ONE_Q10);
            var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
            var earlyEnd = Math.min(n, Math.max(128, cleanZero(Math.trunc((sr) / 40))));
            var lateStart = Math.min(Math.max(1, (n - 1)), cleanZero(Math.trunc(((n * 3)) / 5)));
            var earlyHf = measureWindowHfSlopeBps(railA, 1, earlyEnd);
            var lateHf = measureWindowHfSlopeBps(railA, lateStart, n);
            return { "frameTag": "CLEAN_STRING_BUS", "railA": railA, "railB": railB, "freqTenths": fT, "sampleRate": sr, "pluckNode": pluckNode, "dampingSlope": dampingSlope, "attackSamples": attackSamples, "attackTau": attackTau, "sustainTau": sustainTau, "pickAirGainQ10": rawPickAir, "cissStrokeDir": cissDir, "gainQ10": gainQ10, "saltU32": saltU32, "peakInt24": peak, "earlyHfBps": earlyHf, "lateHfBps": lateHf, "nonlinearCount": 0 };
          }
          function decodeBaseString(busIn) {
            assertOrbitalPort("dqf.base_string", busIn, "CLEAN_STRING_BUS", SCHEMA_STRING_BUS);
            /* @dqf:L2637 [| interface] */
            var n = busIn.railA.length;
            return { "frameTag": "BASE_STRING_CMD", "freqTenths": ((busIn.freqTenths === undefined) ? 824 : busIn.freqTenths), "nSamples": n, "sampleRate": ((busIn.sampleRate === undefined) ? 48000 : busIn.sampleRate), "pluckNode": ((busIn.pluckNode === undefined) ? 5 : busIn.pluckNode), "dampingSlope": ((busIn.dampingSlope === undefined) ? 1 : busIn.dampingSlope), "attackSamples": ((busIn.attackSamples === undefined) ? 24 : busIn.attackSamples), "attackTau": ((busIn.attackTau === undefined) ? 1680 : busIn.attackTau), "sustainTau": ((busIn.sustainTau === undefined) ? 44000 : busIn.sustainTau), "pickAirGainQ10": ((busIn.pickAirGainQ10 === undefined) ? 320 : busIn.pickAirGainQ10), "cissStrokeDir": ((busIn.cissStrokeDir === undefined) ? 1 : busIn.cissStrokeDir), "gainQ10": ((busIn.gainQ10 === undefined) ? 1024 : busIn.gainQ10), "saltU32": ((busIn.saltU32 === undefined) ? 2654435769 : busIn.saltU32) };
          }
          function verifyCompiledBrick() {
            var gtr = renderBaseString({ "frameTag": "BASE_STRING_CMD", "freqTenths": 824, "nSamples": 9600, "sampleRate": 48000, "pluckNode": 5, "dampingSlope": 1, "attackSamples": 24, "attackTau": 1200, "sustainTau": 48000, "pickAirGainQ10": 320, "cissStrokeDir": 1 });
            if (!((((gtr.nonlinearCount === 0) && (gtr.peakInt24 > 1000000)) && (gtr.peakInt24 <= FULL_SCALE_24)))) return false;
            if (!((gtr.earlyHfBps >= (gtr.lateHfBps * 2)))) return false;
            var downS = renderBaseString({ "frameTag": "BASE_STRING_CMD", "freqTenths": 1100, "nSamples": 1024, "pickAirGainQ10": 0, "cissStrokeDir": 1 });
            var upS = renderBaseString({ "frameTag": "BASE_STRING_CMD", "freqTenths": 1100, "nSamples": 1024, "pickAirGainQ10": 0, "cissStrokeDir": (-1) });
            for (var i = 0; i < 1024; i++) {
              if (!(((downS.railA[i] === upS.railA[i]) && (downS.railB[i] === (-upS.railB[i]))))) return false;
            }
            var bow = renderBaseString({ "frameTag": "BASE_STRING_CMD", "freqTenths": 412, "nSamples": 4800, "dampingSlope": 3, "attackSamples": 3200, "pickAirGainQ10": 64 });
            var earlyBowPeak = measurePeakAbs(bow.railA.subarray(0, 400));
            var lateBowPeak = measurePeakAbs(bow.railA.subarray(2800, 4400));
            if (!(((earlyBowPeak * 2) < lateBowPeak))) return false;
            var decGtr = decodeBaseString(gtr);
            if (!((((decGtr.pluckNode === 5) && (decGtr.attackTau === 1200)) && (decGtr.sustainTau === 48000)))) return false;
            var blocked = false;
            try {
              renderBaseString({ "frameTag": "BASE_STRING_CMD", "freqTenths": 824, "l12DriveBand": 3 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderBaseString({ "frameTag": "BASE_STRING_CMD", "freqTenths": 824, "pluckNode": 99 });
            } catch (eStr) {
              blockedRange = (eStr instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            toZ2RailBus: toZ2RailBus,
            renderBaseString: renderBaseString
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderBaseString,
            decode: decodeBaseString,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    (function registerCartridgeScope_6() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.base_glottis",
        kind: "codec",
        requires: ["dqf.sub_transient_air", "dqf.sub_periodic_attack", "dqf.sub_periodic_sustain", "dqf.sub_dual_decay", "dqf.osc_rotor", "dqf.env_s20", "dqf.air_s17"],
        pins: { in: "base_glottis_cmd", out: "glottal_source_bus" },
        doc: {
          summary: "Layer-1B [KERNEL] L01 [5858 bps open / 1716 bps (3,-2)% cliff / 2426 bps (-4,3)? closed] vocal-fold airflow seed with 0-click closed-phase onset, open-window-gated breath air, [S19] 7/12 pitch scoop, and [S17] Word_239 micro-tremor.",
          in: "BASE_GLOTTIS_CMD { frameTag: 'BASE_GLOTTIS_CMD', freqTenths, nSamples, sampleRate, scoopCents, tremorDepthCents, pressedQ10, breathGainQ10, attackSamples, gainQ10, saltU32 }",
          out: "GLOTTAL_SOURCE_BUS { frameTag: 'GLOTTAL_SOURCE_BUS', railA, railB, openGateQ10, freqTenths, sampleRate, openRatioBps, closedRatioBps, onsetJumpAbs, peakInt24, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "S17", "S19", "S20", "S36", "S38"],
          guards: ["Initialize glottal folds inside the 2426 bps closed phase (-x0, 0) so railA[0] === 0 with 0 onset discontinuity.", "Gate [S17] aspiration breath turbulence strictly by openGateQ10 so zero breath leaks through closed vocal folds.", "Exclude vowel formants (vowelId) from Layer-1B; formant cavities belong strictly in Layer-2 vocal tract assembly."]
        },
        datum: function () { return {"frameTag": "BASE_GLOTTIS_CMD", "freqTenths": 2200, "nSamples": 4096, "sampleRate": 48000, "scoopCents": -28, "tremorDepthCents": 10, "pressedQ10": 640, "breathGainQ10": 180, "attackSamples": 720, "gainQ10": 1024, "saltU32": 2654435769}; },
        create: function (ports) {
          var subAirPort = ports["dqf.sub_transient_air"];
          var subAtkPort = ports["dqf.sub_periodic_attack"];
          var subSusPort = ports["dqf.sub_periodic_sustain"];
          var subDecayPort = ports["dqf.sub_dual_decay"];
          var oscPort = ports["dqf.osc_rotor"];
          var envPort = ports["dqf.env_s20"];
          var airPort = ports["dqf.air_s17"];
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var NOMINAL_PEAK_24 = 5200000;
          var SCHEMA_GLOTTIS_CMD = {"freqTenths": {"kind": "int", "min": 400, "max": 14000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "scoopCents": {"kind": "int", "min": -400, "max": 400}, "tremorDepthCents": {"kind": "int", "min": 0, "max": 80}, "pressedQ10": {"kind": "int", "min": 64, "max": 1536}, "breathGainQ10": {"kind": "int", "min": 0, "max": 1024}, "attackSamples": {"kind": "int", "min": 1, "max": 48000}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}};
          var SCHEMA_GLOTTIS_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "openGateQ10": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "freqTenths": {"kind": "int", "min": 400, "max": 14000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "scoopCents": {"kind": "int", "min": -400, "max": 400}, "tremorDepthCents": {"kind": "int", "min": 0, "max": 80}, "pressedQ10": {"kind": "int", "min": 64, "max": 1536}, "breathGainQ10": {"kind": "int", "min": 0, "max": 1024}, "attackSamples": {"kind": "int", "min": 1, "max": 48000}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "openRatioBps": {"kind": "int", "min": 0, "max": 10000}, "closedRatioBps": {"kind": "int", "min": 0, "max": 10000}, "onsetJumpAbs": {"kind": "int", "min": 0, "max": 8388607}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function measurePeakAbs(buf) {
            /* @dqf:L2803 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
            /* @dqf:L2817 [% LEVER] */
            var n = railA.length;
            var peakA = measurePeakAbs(railA);
            var peakB = measurePeakAbs(railB);
            var peakMax = ((peakA > peakB) ? peakA : peakB);
            var target = clampIntV3(targetPeakIn, 0, FULL_SCALE_24);
            if (((peakMax <= 0) || (target <= 0))) {
              return 0;
            }
            var scaleQ14 = truncDivV3((target * ONE_Q14), peakMax);
            if ((scaleQ14 <= 0)) {
              scaleQ14 = 1;
            }
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var va = cleanZero(truncDivV3((railA[i] * scaleQ14), ONE_Q14));
              var vb = cleanZero(truncDivV3((railB[i] * scaleQ14), ONE_Q14));
              railA[i] = va;
              railB[i] = vb;
              var aa = Math.abs(va);
              var ab = Math.abs(vb);
              if ((aa > outPeak)) {
                outPeak = aa;
              }
              if ((ab > outPeak)) {
                outPeak = ab;
              }
            }
            return outPeak;
          }
          function toZ2RailBus(seedBus, optWidthQ10) {
            /* @dqf:L2850 [= MESH] */
            var w10 = clampIntV3(((optWidthQ10 === undefined) ? 512 : optWidthQ10), 0, ONE_Q10);
            var srcA = ((seedBus && seedBus.railA) ? seedBus.railA : new Int32Array(0));
            var srcB = ((seedBus && seedBus.railB) ? seedBus.railB : new Int32Array(0));
            return { "frameTag": "Z2_RAIL_BUS", "railA": srcA, "railB": srcB, "widthQ10": w10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
          }
          function hzTenthsToRatioCmd(freqTenthsIn, sampleRateIn) {
            /* @dqf:L2867 [= MESH] */
            return { "frameTag": "ROTOR_RATIO_CMD", "ratioNum": freqTenthsIn, "ratioDen": (sampleRateIn * 10) };
          }
          function cents16ToMultQ14(cents16In) {
            /* @dqf:L2877 [= MESH] */
            var c16 = clampIntV3(cents16In, (-9600), 9600);
            var lin = truncDivV3((c16 * 9689), ONE_Q14);
            var quad = truncDivV3((lin * lin), (2 * ONE_Q14));
            return clampIntV3(((ONE_Q14 + lin) + quad), 8192, 32768);
          }
          function centsOffsetToMultQ14(centsIn) {
            /* @dqf:L2886 [= MESH] */
            return cents16ToMultQ14((clampIntV3(centsIn, (-600), 600) * 16));
          }
          function buildGlottalPitchMultQ14(n, sr, scoopCents, tremorCents, saltU32) {
            /* @dqf:L2892 [= MESH] */
            var oscOps = oscPort.ops;
            var envOps = envPort.ops;
            var ammann239 = airPort.ops.AMMANN_239;
            var out = new Int32Array(n);
            var tremReg = oscOps.createRotorReg(hzTenthsToRatioCmd(52, sr));
            var blockSpan = Math.max(64, cleanZero(Math.trunc((sr) / 120)));
            var scoopCur16 = (scoopCents * 16);
            var scoopNext16 = envOps.stepS19Relax(scoopCur16, 0);
            var jitCur16 = 0;
            var jitNext16 = 0;
            var blockPos = 0;
            var wordCursor = (((saltU32) >>> 0) % 239);
            var vibDelay = cleanZero(Math.trunc((sr) / 5));
            var vibRamp = Math.max(1, cleanZero(Math.trunc((sr) / 4)));
            for (var i = 0; i < n; i++) {
              oscOps.stepRotorFwdInto(tremReg);
              if ((blockPos >= blockSpan)) {
                blockPos = 0;
                scoopCur16 = scoopNext16;
                scoopNext16 = envOps.stepS19Relax(scoopCur16, 0);
                wordCursor = ((wordCursor + 1) % 239);
                var targetJit16 = ((ammann239[wordCursor] === 1) ? 28 : (-28));
                jitCur16 = jitNext16;
                jitNext16 = cleanZero(Math.trunc((((jitNext16 * 3) + targetJit16)) / 4));
              }
              var interpScoop16 = (scoopCur16 + truncDivV3(((scoopNext16 - scoopCur16) * blockPos), blockSpan));
              var interpJit16 = (jitCur16 + truncDivV3(((jitNext16 - jitCur16) * blockPos), blockSpan));
              blockPos += 1;
              var tremAge = Math.max(0, (i - vibDelay));
              var tremFadeQ10 = clampIntV3(truncDivV3((tremAge * ONE_Q10), vibRamp), 0, ONE_Q10);
              var tremSinQ10 = floorDivPow2V3(tremReg[4], ONE_Q14);
              var trem16 = truncDivV3(((tremSinQ10 * (tremorCents * 16)) * tremFadeQ10), (ONE_Q10 * ONE_Q10));
              out[i] = cents16ToMultQ14(((interpScoop16 + trem16) + interpJit16));
            }
            return out;
          }
          function renderBaseGlottis(cmdIn) {
            assertOrbitalPort("dqf.base_glottis", cmdIn, "BASE_GLOTTIS_CMD", SCHEMA_GLOTTIS_CMD);
            /* @dqf:L2932 [| interface] */
            var subAir = subAirPort.ops;
            var subAtk = subAtkPort.ops;
            var subSus = subSusPort.ops;
            var subDecay = subDecayPort.ops;
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var fT = ((cmdIn.freqTenths === undefined) ? 2200 : cmdIn.freqTenths);
            var n = ((cmdIn.nSamples === undefined) ? 4096 : cmdIn.nSamples);
            var scoopCents = ((cmdIn.scoopCents === undefined) ? (-28) : cleanZero(cmdIn.scoopCents));
            var tremorCents = ((cmdIn.tremorDepthCents === undefined) ? 10 : cmdIn.tremorDepthCents);
            var pressedQ10 = ((cmdIn.pressedQ10 === undefined) ? 640 : cmdIn.pressedQ10);
            var breathGainQ10 = ((cmdIn.breathGainQ10 === undefined) ? 180 : cmdIn.breathGainQ10);
            var attackSamples = ((cmdIn.attackSamples === undefined) ? 720 : cmdIn.attackSamples);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? ONE_Q10 : cmdIn.gainQ10);
            var saltU32 = ((cmdIn.saltU32 === undefined) ? 2654435769 : (((cmdIn.saltU32) >>> 0) || 2654435769));
            var openGateQ10 = new Int16Array(n);
            if ((n === 0)) {
              return { "frameTag": "GLOTTAL_SOURCE_BUS", "railA": new Int32Array(0), "railB": new Int32Array(0), "openGateQ10": openGateQ10, "freqTenths": fT, "sampleRate": sr, "scoopCents": scoopCents, "tremorDepthCents": tremorCents, "pressedQ10": pressedQ10, "breathGainQ10": breathGainQ10, "attackSamples": attackSamples, "gainQ10": gainQ10, "saltU32": saltU32, "openRatioBps": 0, "closedRatioBps": 0, "onsetJumpAbs": 0, "peakInt24": 0, "nonlinearCount": 0 };
            }
            var pitchMultQ14 = buildGlottalPitchMultQ14(n, sr, scoopCents, tremorCents, saltU32);
            var susOut = subSus.renderSustainWithGate({ "frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": 1, "freqTenths": fT, "nSamples": n, "sampleRate": sr, "gainQ10": 840, "pitchMultQ14": pitchMultQ14 }, openGateQ10);
            var atkOut = subAtk.renderPeriodicAttack({ "frameTag": "PERIODIC_ATTACK_CMD", "familyId": 1, "freqTenths": fT, "nSamples": n, "sampleRate": sr, "pressedQ10": pressedQ10, "gainQ10": 680, "pitchMultQ14": pitchMultQ14 });
            var breathOut = subAir.renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": n, "modeId": 2, "gainQ10": breathGainQ10, "saltU32": saltU32 });
            var voicedBus = subDecay.applyDualDecay({ "frameTag": "DUAL_DECAY_CMD", "attackA": atkOut.railA, "attackB": atkOut.railB, "sustainA": susOut.railA, "sustainB": susOut.railB, "attackTau": Math.max(4800, cleanZero(Math.trunc(((sr * 3)) / 4))), "sustainTau": Math.max(48000, (sr * 8)), "attackSamples": attackSamples, "attackGainQ10": 1024, "sustainGainQ10": 1024, "widthQ10": 384 });
            var railA = voicedBus.railA;
            var railB = voicedBus.railB;
            var closedSamples = 0;
            for (var i = 0; i < n; i++) {
              var g10 = openGateQ10[i];
              if ((g10 === 0)) {
                closedSamples += 1;
              } else {
                var ramp14 = (((attackSamples > 1) && (i < attackSamples)) ? truncDivV3(((i + 1) * ONE_Q14), attackSamples) : ONE_Q14);
                var gatedAir = truncDivV3((truncDivV3((breathOut.rail[i] * g10), ONE_Q10) * ramp14), ONE_Q14);
                railA[i] = cleanZero((railA[i] + gatedAir));
                railB[i] = cleanZero((railB[i] - cleanZero(Math.trunc((gatedAir) / 2))));
              }
            }
            var targetPeak = truncDivV3((NOMINAL_PEAK_24 * gainQ10), ONE_Q10);
            var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
            var closedBps = truncDivV3((closedSamples * 10000), n);
            var openBps = (10000 - closedBps);
            var onsetJump = Math.abs(railA[0]);
            return { "frameTag": "GLOTTAL_SOURCE_BUS", "railA": railA, "railB": railB, "openGateQ10": openGateQ10, "freqTenths": fT, "sampleRate": sr, "scoopCents": scoopCents, "tremorDepthCents": tremorCents, "pressedQ10": pressedQ10, "breathGainQ10": breathGainQ10, "attackSamples": attackSamples, "gainQ10": gainQ10, "saltU32": saltU32, "openRatioBps": openBps, "closedRatioBps": closedBps, "onsetJumpAbs": onsetJump, "peakInt24": peak, "nonlinearCount": 0 };
          }
          function decodeBaseGlottis(busIn) {
            assertOrbitalPort("dqf.base_glottis", busIn, "GLOTTAL_SOURCE_BUS", SCHEMA_GLOTTIS_BUS);
            /* @dqf:L3055 [| interface] */
            var n = busIn.railA.length;
            return { "frameTag": "BASE_GLOTTIS_CMD", "freqTenths": ((busIn.freqTenths === undefined) ? 2200 : busIn.freqTenths), "nSamples": n, "sampleRate": ((busIn.sampleRate === undefined) ? 48000 : busIn.sampleRate), "scoopCents": ((busIn.scoopCents === undefined) ? (-28) : busIn.scoopCents), "tremorDepthCents": ((busIn.tremorDepthCents === undefined) ? 10 : busIn.tremorDepthCents), "pressedQ10": ((busIn.pressedQ10 === undefined) ? 640 : busIn.pressedQ10), "breathGainQ10": ((busIn.breathGainQ10 === undefined) ? 180 : busIn.breathGainQ10), "attackSamples": ((busIn.attackSamples === undefined) ? 720 : busIn.attackSamples), "gainQ10": ((busIn.gainQ10 === undefined) ? 1024 : busIn.gainQ10), "saltU32": ((busIn.saltU32 === undefined) ? 2654435769 : busIn.saltU32) };
          }
          function verifyCompiledBrick() {
            var vox = renderBaseGlottis({ "frameTag": "BASE_GLOTTIS_CMD", "freqTenths": 2200, "nSamples": 4800, "sampleRate": 48000, "scoopCents": (-90), "tremorDepthCents": 12, "pressedQ10": 700, "breathGainQ10": 240, "attackSamples": 480 });
            if (!((((vox.nonlinearCount === 0) && (vox.peakInt24 > 1000000)) && (vox.peakInt24 <= FULL_SCALE_24)))) return false;
            if (!(((vox.railA[0] === 0) && (vox.onsetJumpAbs === 0)))) return false;
            if (!(((vox.closedRatioBps >= 2050) && (vox.closedRatioBps <= 2900)))) return false;
            if (!(((vox.openRatioBps + vox.closedRatioBps) === 10000))) return false;
            var decVox = decodeBaseGlottis(vox);
            if (!((((decVox.freqTenths === 2200) && (decVox.scoopCents === (-90))) && (decVox.pressedQ10 === 700)))) return false;
            var blocked = false;
            try {
              renderBaseGlottis({ "frameTag": "BASE_GLOTTIS_CMD", "freqTenths": 2200, "vowelId": 2 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderBaseGlottis({ "frameTag": "BASE_GLOTTIS_CMD", "freqTenths": 2200, "scoopCents": (-9999) });
            } catch (eGlo) {
              blockedRange = (eGlo instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            toZ2RailBus: toZ2RailBus,
            centsOffsetToMultQ14: centsOffsetToMultQ14,
            renderBaseGlottis: renderBaseGlottis
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderBaseGlottis,
            decode: decodeBaseGlottis,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    (function registerCartridgeScope_7() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.base_membrane",
        kind: "codec",
        requires: ["dqf.sub_transient_air", "dqf.sub_periodic_attack", "dqf.sub_periodic_sustain", "dqf.sub_dual_decay", "dqf.music_core"],
        pins: { in: "base_membrane_cmd", out: "membrane_source_bus" },
        doc: {
          summary: "Layer-1C 2D circular drumhead seed at exact [S34] Elliptic Lemniscate division ratios (1 : 239/169 : 21/16 : 15/8) with strike tension pitch-drop and isolated stick/beater transient (nonlinearCount == 0).",
          in: "BASE_MEMBRANE_CMD { frameTag: 'BASE_MEMBRANE_CMD', freqTenths, nSamples, sampleRate, pitchDropRatioQ10, pitchDropTau, attackTau, sustainTau, overtoneGainQ10, stickGainQ10, strikePosQ10, gainQ10, saltU32 }",
          out: "MEMBRANE_SOURCE_BUS { frameTag: 'MEMBRANE_SOURCE_BUS', railA, railB, freqTenths, sampleRate, modeRatios, earlyPeriodTenths, latePeriodTenths, peakInt24, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "S19", "S20", "S34", "S36", "S38"],
          guards: ["Tune circular drumhead radial/azimuthal modes strictly from [S34] Elliptic Lemniscate ratios (239:169, 21:16, 15:8).", "Relax initial beater tension pitch-drop smoothly to fundamental so earlyPeriodTenths < latePeriodTenths.", "Exclude snare-wire rattle (wireMix) and shell resonance from Layer-1C; shell/wires belong in Layer-2 acoustic bodies."]
        },
        datum: function () { return {"frameTag": "BASE_MEMBRANE_CMD", "freqTenths": 650, "nSamples": 4096, "sampleRate": 48000, "pitchDropRatioQ10": 1400, "pitchDropTau": 780, "attackTau": 1100, "sustainTau": 6800, "overtoneGainQ10": 420, "stickGainQ10": 480, "strikePosQ10": 480, "gainQ10": 1024, "saltU32": 2654435769}; },
        create: function (ports) {
          var subAirPort = ports["dqf.sub_transient_air"];
          var subAtkPort = ports["dqf.sub_periodic_attack"];
          var subSusPort = ports["dqf.sub_periodic_sustain"];
          var subDecayPort = ports["dqf.sub_dual_decay"];
          var corePort = ports["dqf.music_core"];
          var ONE_Q20 = 1048576;
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var NOMINAL_PEAK_24 = 5200000;
          var SCHEMA_MEMBRANE_CMD = {"freqTenths": {"kind": "int", "min": 250, "max": 8000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "pitchDropRatioQ10": {"kind": "int", "min": 0, "max": 4096}, "pitchDropTau": {"kind": "int", "min": 32, "max": 48000}, "attackTau": {"kind": "int", "min": 64, "max": 120000}, "sustainTau": {"kind": "int", "min": 128, "max": 240000}, "overtoneGainQ10": {"kind": "int", "min": 0, "max": 2048}, "stickGainQ10": {"kind": "int", "min": 0, "max": 2048}, "strikePosQ10": {"kind": "int", "min": 64, "max": 1024}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}};
          var SCHEMA_MEMBRANE_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "freqTenths": {"kind": "int", "min": 250, "max": 8000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "pitchDropRatioQ10": {"kind": "int", "min": 0, "max": 4096}, "pitchDropTau": {"kind": "int", "min": 32, "max": 48000}, "attackTau": {"kind": "int", "min": 64, "max": 120000}, "sustainTau": {"kind": "int", "min": 128, "max": 240000}, "overtoneGainQ10": {"kind": "int", "min": 0, "max": 2048}, "stickGainQ10": {"kind": "int", "min": 0, "max": 2048}, "strikePosQ10": {"kind": "int", "min": 64, "max": 1024}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "modeRatios": {"kind": "intVec", "minLen": 4, "maxLen": 4}, "earlyPeriodTenths": {"kind": "int", "min": 0, "max": 960000}, "latePeriodTenths": {"kind": "int", "min": 0, "max": 960000}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function measurePeakAbs(buf) {
            /* @dqf:L3195 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
            /* @dqf:L3209 [% LEVER] */
            var n = railA.length;
            var peakA = measurePeakAbs(railA);
            var peakB = measurePeakAbs(railB);
            var peakMax = ((peakA > peakB) ? peakA : peakB);
            var target = clampIntV3(targetPeakIn, 0, FULL_SCALE_24);
            if (((peakMax <= 0) || (target <= 0))) {
              return 0;
            }
            var scaleQ14 = truncDivV3((target * ONE_Q14), peakMax);
            if ((scaleQ14 <= 0)) {
              scaleQ14 = 1;
            }
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var va = cleanZero(truncDivV3((railA[i] * scaleQ14), ONE_Q14));
              var vb = cleanZero(truncDivV3((railB[i] * scaleQ14), ONE_Q14));
              railA[i] = va;
              railB[i] = vb;
              var aa = Math.abs(va);
              var ab = Math.abs(vb);
              if ((aa > outPeak)) {
                outPeak = aa;
              }
              if ((ab > outPeak)) {
                outPeak = ab;
              }
            }
            return outPeak;
          }
          function measureMeanPeriodTenths(buf, startIdxIn, endIdxIn) {
            /* @dqf:L3242 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var sIdx = clampIntV3(startIdxIn, 1, Math.max(1, (n - 1)));
            var eIdx = clampIntV3(endIdxIn, sIdx, n);
            var firstCross = (-1);
            var lastCross = (-1);
            var count = 0;
            for (var i = sIdx; i < eIdx; i++) {
              if (((buf[(i - 1)] <= 0) && (buf[i] > 0))) {
                if ((firstCross < 0)) {
                  firstCross = i;
                }
                lastCross = i;
                count += 1;
              }
            }
            if (((count < 2) || (lastCross <= firstCross))) {
              return 0;
            }
            return cleanZero(truncDivV3(((lastCross - firstCross) * 10), (count - 1)));
          }
          function toZ2RailBus(seedBus, optWidthQ10) {
            /* @dqf:L3266 [= MESH] */
            var w10 = clampIntV3(((optWidthQ10 === undefined) ? 512 : optWidthQ10), 0, ONE_Q10);
            var srcA = ((seedBus && seedBus.railA) ? seedBus.railA : new Int32Array(0));
            var srcB = ((seedBus && seedBus.railB) ? seedBus.railB : new Int32Array(0));
            return { "frameTag": "Z2_RAIL_BUS", "railA": srcA, "railB": srcB, "widthQ10": w10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
          }
          function renderBaseMembrane(cmdIn) {
            assertOrbitalPort("dqf.base_membrane", cmdIn, "BASE_MEMBRANE_CMD", SCHEMA_MEMBRANE_CMD);
            /* @dqf:L3283 [| interface] */
            var subAir = subAirPort.ops;
            var subAtk = subAtkPort.ops;
            var subSus = subSusPort.ops;
            var subDecay = subDecayPort.ops;
            var coreOps = corePort.ops;
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var fT = ((cmdIn.freqTenths === undefined) ? 650 : cmdIn.freqTenths);
            var n = ((cmdIn.nSamples === undefined) ? 4096 : cmdIn.nSamples);
            var dropRatioQ10 = ((cmdIn.pitchDropRatioQ10 === undefined) ? 1400 : cmdIn.pitchDropRatioQ10);
            var dropTau = ((cmdIn.pitchDropTau === undefined) ? 780 : cmdIn.pitchDropTau);
            var attackTau = ((cmdIn.attackTau === undefined) ? 1100 : cmdIn.attackTau);
            var sustainTau = ((cmdIn.sustainTau === undefined) ? 6800 : cmdIn.sustainTau);
            var overtoneGain = ((cmdIn.overtoneGainQ10 === undefined) ? 420 : cmdIn.overtoneGainQ10);
            var stickGain = ((cmdIn.stickGainQ10 === undefined) ? 480 : cmdIn.stickGainQ10);
            var strikePos = ((cmdIn.strikePosQ10 === undefined) ? 480 : cmdIn.strikePosQ10);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? ONE_Q10 : cmdIn.gainQ10);
            var saltU32 = ((cmdIn.saltU32 === undefined) ? 2654435769 : (((cmdIn.saltU32) >>> 0) || 2654435769));
            var pitchMultQ14 = new Int32Array(n);
            var dropEnv20 = ONE_Q20;
            var extraMult14 = truncDivV3((dropRatioQ10 * ONE_Q14), ONE_Q10);
            for (var p = 0; p < n; p++) {
              pitchMultQ14[p] = (ONE_Q14 + truncDivV3((dropEnv20 * extraMult14), ONE_Q20));
              dropEnv20 = coreOps.stepEnvQ20(dropEnv20, dropTau);
            }
            var stickOut = subAir.renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": n, "modeId": 1, "burstSamples": Math.min(Math.max(1, n), 168), "gainQ10": stickGain, "tiltQ10": 760, "saltU32": saltU32 });
            var atkOut = subAtk.renderPeriodicAttack({ "frameTag": "PERIODIC_ATTACK_CMD", "familyId": 2, "freqTenths": fT, "nSamples": n, "sampleRate": sr, "strikePosQ10": strikePos, "gainQ10": 820, "pitchMultQ14": pitchMultQ14 });
            var susOut = subSus.renderPeriodicSustain({ "frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": 2, "freqTenths": fT, "nSamples": n, "sampleRate": sr, "gainQ10": 920, "pitchMultQ14": pitchMultQ14 });
            var headBus = subDecay.applyDualDecay({ "frameTag": "DUAL_DECAY_CMD", "attackA": atkOut.railA, "attackB": atkOut.railB, "sustainA": susOut.railA, "sustainB": susOut.railB, "attackTau": attackTau, "sustainTau": sustainTau, "attackSamples": 8, "attackGainQ10": overtoneGain, "sustainGainQ10": 1024, "widthQ10": 320 });
            var railA = headBus.railA;
            var railB = headBus.railB;
            for (var i = 0; i < n; i++) {
              var st = stickOut.rail[i];
              railA[i] = cleanZero((railA[i] + st));
              railB[i] = cleanZero((railB[i] + cleanZero(Math.trunc((st) / 3))));
            }
            var targetPeak = truncDivV3((NOMINAL_PEAK_24 * gainQ10), ONE_Q10);
            var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
            var earlyPer = measureMeanPeriodTenths(railA, Math.min(n, 96), Math.min(n, 1100));
            var latePer = measureMeanPeriodTenths(railA, Math.min(n, 1800), Math.min(n, 5600));
            return { "frameTag": "MEMBRANE_SOURCE_BUS", "railA": railA, "railB": railB, "freqTenths": fT, "sampleRate": sr, "pitchDropRatioQ10": dropRatioQ10, "pitchDropTau": dropTau, "attackTau": attackTau, "sustainTau": sustainTau, "overtoneGainQ10": overtoneGain, "stickGainQ10": stickGain, "strikePosQ10": strikePos, "gainQ10": gainQ10, "saltU32": saltU32, "modeRatios": [169, 239, 21, 16], "earlyPeriodTenths": earlyPer, "latePeriodTenths": latePer, "peakInt24": peak, "nonlinearCount": 0 };
          }
          function decodeBaseMembrane(busIn) {
            assertOrbitalPort("dqf.base_membrane", busIn, "MEMBRANE_SOURCE_BUS", SCHEMA_MEMBRANE_BUS);
            /* @dqf:L3385 [| interface] */
            var n = busIn.railA.length;
            return { "frameTag": "BASE_MEMBRANE_CMD", "freqTenths": ((busIn.freqTenths === undefined) ? 650 : busIn.freqTenths), "nSamples": n, "sampleRate": ((busIn.sampleRate === undefined) ? 48000 : busIn.sampleRate), "pitchDropRatioQ10": ((busIn.pitchDropRatioQ10 === undefined) ? 1400 : busIn.pitchDropRatioQ10), "pitchDropTau": ((busIn.pitchDropTau === undefined) ? 780 : busIn.pitchDropTau), "attackTau": ((busIn.attackTau === undefined) ? 1100 : busIn.attackTau), "sustainTau": ((busIn.sustainTau === undefined) ? 6800 : busIn.sustainTau), "overtoneGainQ10": ((busIn.overtoneGainQ10 === undefined) ? 420 : busIn.overtoneGainQ10), "stickGainQ10": ((busIn.stickGainQ10 === undefined) ? 480 : busIn.stickGainQ10), "strikePosQ10": ((busIn.strikePosQ10 === undefined) ? 480 : busIn.strikePosQ10), "gainQ10": ((busIn.gainQ10 === undefined) ? 1024 : busIn.gainQ10), "saltU32": ((busIn.saltU32 === undefined) ? 2654435769 : busIn.saltU32) };
          }
          function verifyCompiledBrick() {
            var kick = renderBaseMembrane({ "frameTag": "BASE_MEMBRANE_CMD", "freqTenths": 650, "nSamples": 6000, "sampleRate": 48000, "pitchDropRatioQ10": 1600, "pitchDropTau": 720, "attackTau": 960, "sustainTau": 7200, "overtoneGainQ10": 220, "stickGainQ10": 240 });
            if (!((((kick.nonlinearCount === 0) && (kick.peakInt24 > 1000000)) && (kick.peakInt24 <= FULL_SCALE_24)))) return false;
            if (!(((kick.earlyPeriodTenths > 0) && (kick.latePeriodTenths > kick.earlyPeriodTenths)))) return false;
            var decKick = decodeBaseMembrane(kick);
            if (!((((decKick.freqTenths === 650) && (decKick.pitchDropRatioQ10 === 1600)) && (decKick.pitchDropTau === 720)))) return false;
            var blocked = false;
            try {
              renderBaseMembrane({ "frameTag": "BASE_MEMBRANE_CMD", "freqTenths": 1850, "wireMix": 512 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedRange = false;
            try {
              renderBaseMembrane({ "frameTag": "BASE_MEMBRANE_CMD", "freqTenths": 10 });
            } catch (eMem) {
              blockedRange = (eMem instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            toZ2RailBus: toZ2RailBus,
            renderBaseMembrane: renderBaseMembrane
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderBaseMembrane,
            decode: decodeBaseMembrane,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    (function registerCartridgeScope_8() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.base_plate",
        kind: "codec",
        requires: ["dqf.sub_transient_air", "dqf.sub_periodic_attack", "dqf.sub_periodic_sustain", "dqf.sub_dual_decay"],
        pins: { in: "base_plate_cmd", out: "plate_source_bus" },
        doc: {
          summary: "Layer-1D 2D stiff B20 bronze plate seed using Rosetta [S26] {226, 416, 626, 761} 4x4 skew-cyclic Householder dispersive cavity with 1-bit Phi_s parity remainder carry, passive bending-stiffness allpasses (|g| <= 612 < 1024), and [S34] bell doublets.",
          in: "BASE_PLATE_CMD { frameTag: 'BASE_PLATE_CMD', freqTenths, nSamples, sampleRate, sizeQ10, decayQ14, stiffnessQ10, bellGainQ10, stickGainQ10, gainQ10, saltU32 }",
          out: "PLATE_SOURCE_BUS { frameTag: 'PLATE_SOURCE_BUS', railA, railB, freqTenths, sampleRate, cavityDelays4, maxLagCorrPermil, tailMaxAbs, peakInt24, nonlinearCount: 0 }",
          rosettaRef: ["KERNEL", "L01", "S17", "S20", "S26", "S34", "S36", "S38"],
          guards: ["Construct 4-branch dispersive bronze cavity from [S26] {241, 401, 601, 761} + Twist_64 [-15, +15, +25, 0] == {226, 416, 626, 761}.", "Conserve odd sums in the 4x4 Householder reflection via 1-bit Phi_s remainder carry (2 * sHalf + remH === sum4) with trunc-toward-zero loop damping so fast chokes settle to exact #@(0, 0) without -1 floor hum.", "Bound passive bending-stiffness allpass gains to |g| <= 652 < 1024 to eliminate Mathieu blow-up and keep whistle autocorrelation <= 450 permil (CLASS-11)."]
        },
        datum: function () { return {"frameTag": "BASE_PLATE_CMD", "freqTenths": 4320, "nSamples": 4096, "sampleRate": 48000, "sizeQ10": 1024, "decayQ14": 16260, "stiffnessQ10": 596, "bellGainQ10": 460, "stickGainQ10": 760, "gainQ10": 1024, "saltU32": 2654435769}; },
        create: function (ports) {
          var subAirPort = ports["dqf.sub_transient_air"];
          var subAtkPort = ports["dqf.sub_periodic_attack"];
          var subSusPort = ports["dqf.sub_periodic_sustain"];
          var subDecayPort = ports["dqf.sub_dual_decay"];
          var ONE_Q14 = 16384;
          var ONE_Q10 = 1024;
          var FULL_SCALE_24 = 8388607;
          var NOMINAL_PEAK_24 = 5200000;
          var BASE_S26_DELAYS = [226, 416, 626, 761];
          var AP_LEN_A = [19, 31, 47, 67];
          var AP_LEN_B = [23, 37, 53, 83];
          var SCHEMA_PLATE_CMD = {"freqTenths": {"kind": "int", "min": 1200, "max": 18000}, "nSamples": {"kind": "int", "min": 0, "max": 960000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "sizeQ10": {"kind": "int", "min": 512, "max": 1536}, "decayQ14": {"kind": "int", "min": 8192, "max": 16376}, "stiffnessQ10": {"kind": "int", "min": 0, "max": 652}, "bellGainQ10": {"kind": "int", "min": 0, "max": 1536}, "stickGainQ10": {"kind": "int", "min": 0, "max": 2048}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "skipAutocorr": {"kind": "int", "min": 0, "max": 1}};
          var SCHEMA_PLATE_BUS = {"railA": {"kind": "intVec", "minLen": 0, "maxLen": 960000, "required": true}, "railB": {"kind": "intVec", "minLen": 0, "maxLen": 960000}, "freqTenths": {"kind": "int", "min": 1200, "max": 18000}, "sampleRate": {"kind": "int", "min": 8000, "max": 192000}, "sizeQ10": {"kind": "int", "min": 512, "max": 1536}, "decayQ14": {"kind": "int", "min": 8192, "max": 16376}, "stiffnessQ10": {"kind": "int", "min": 0, "max": 652}, "bellGainQ10": {"kind": "int", "min": 0, "max": 1536}, "stickGainQ10": {"kind": "int", "min": 0, "max": 2048}, "gainQ10": {"kind": "int", "min": 0, "max": 2048}, "saltU32": {"kind": "int", "min": 0, "max": 4294967295}, "skipAutocorr": {"kind": "int", "min": 0, "max": 1}, "cavityDelays4": {"kind": "intVec", "minLen": 4, "maxLen": 4}, "maxLagCorrPermil": {"kind": "int", "min": 0, "max": 1000}, "tailMaxAbs": {"kind": "int", "min": 0, "max": 8388607}, "peakInt24": {"kind": "int", "min": 0, "max": 8388607}, "nonlinearCount": {"kind": "int", "min": 0, "max": 0}};
          function measurePeakAbs(buf) {
            /* @dqf:L3523 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var av = Math.abs(cleanZero(Math.trunc((buf[i] || 0))));
              if ((av > peak)) {
                peak = av;
              }
            }
            return peak;
          }
          function normalizeLinearPairToTarget(railA, railB, targetPeakIn) {
            /* @dqf:L3537 [% LEVER] */
            var n = railA.length;
            var peakA = measurePeakAbs(railA);
            var peakB = measurePeakAbs(railB);
            var peakMax = ((peakA > peakB) ? peakA : peakB);
            var target = clampIntV3(targetPeakIn, 0, FULL_SCALE_24);
            if (((peakMax <= 0) || (target <= 0))) {
              return 0;
            }
            var scaleQ14 = truncDivV3((target * ONE_Q14), peakMax);
            if ((scaleQ14 <= 0)) {
              scaleQ14 = 1;
            }
            var outPeak = 0;
            for (var i = 0; i < n; i++) {
              var va = cleanZero(truncDivV3((railA[i] * scaleQ14), ONE_Q14));
              var vb = cleanZero(truncDivV3((railB[i] * scaleQ14), ONE_Q14));
              railA[i] = va;
              railB[i] = vb;
              var aa = Math.abs(va);
              var ab = Math.abs(vb);
              if ((aa > outPeak)) {
                outPeak = aa;
              }
              if ((ab > outPeak)) {
                outPeak = ab;
              }
            }
            return outPeak;
          }
          function toZ2RailBus(seedBus, optWidthQ10) {
            /* @dqf:L3570 [= MESH] */
            var w10 = clampIntV3(((optWidthQ10 === undefined) ? 512 : optWidthQ10), 0, ONE_Q10);
            var srcA = ((seedBus && seedBus.railA) ? seedBus.railA : new Int32Array(0));
            var srcB = ((seedBus && seedBus.railB) ? seedBus.railB : new Int32Array(0));
            return { "frameTag": "Z2_RAIL_BUS", "railA": srcA, "railB": srcB, "widthQ10": w10, "fadeInSamples": 0, "fadeOutSamples": 0, "quadOrbit": 0 };
          }
          function measureMaxWhistleAutocorrPermil(buf, startIdxIn, endIdxIn) {
            /* @dqf:L3587 [= MESH] */
            var n = buf.length;
            var sIdx = clampIntV3(startIdxIn, 0, Math.max(0, (n - 1)));
            var eIdx = clampIntV3(endIdxIn, sIdx, n);
            if (((eIdx - sIdx) < 256)) {
              return 0;
            }
            var energy = 0;
            for (var i = sIdx; i < eIdx; i++) {
              var s = cleanZero(Math.trunc((buf[i]) / 4096));
              energy += (s * s);
            }
            if ((energy <= 0)) {
              return 0;
            }
            var maxPermil = 0;
            for (var lag = 18; lag <= 960; lag += 3) {
              if (((sIdx + lag) >= eIdx)) {
                break;
              }
              var dot = 0;
              var limK = (eIdx - lag);
              for (var k = sIdx; k < limK; k++) {
                dot += (cleanZero(Math.trunc((buf[k]) / 4096)) * cleanZero(Math.trunc((buf[(k + lag)]) / 4096)));
              }
              var pm = truncDivV3((Math.abs(dot) * 1000), energy);
              if ((pm > maxPermil)) {
                maxPermil = pm;
              }
            }
            return maxPermil;
          }
          function renderBasePlate(cmdIn) {
            assertOrbitalPort("dqf.base_plate", cmdIn, "BASE_PLATE_CMD", SCHEMA_PLATE_CMD);
            /* @dqf:L3622 [| interface] */
            var subAir = subAirPort.ops;
            var subAtk = subAtkPort.ops;
            var subSus = subSusPort.ops;
            var subDecay = subDecayPort.ops;
            var sr = ((cmdIn.sampleRate === undefined) ? 48000 : cmdIn.sampleRate);
            var fT = ((cmdIn.freqTenths === undefined) ? 4320 : cmdIn.freqTenths);
            var n = ((cmdIn.nSamples === undefined) ? 4096 : cmdIn.nSamples);
            var sizeQ10 = ((cmdIn.sizeQ10 === undefined) ? ONE_Q10 : cmdIn.sizeQ10);
            var decayQ14 = ((cmdIn.decayQ14 === undefined) ? 16260 : cmdIn.decayQ14);
            var stiffQ10 = ((cmdIn.stiffnessQ10 === undefined) ? 596 : cmdIn.stiffnessQ10);
            var bellGain = ((cmdIn.bellGainQ10 === undefined) ? 460 : cmdIn.bellGainQ10);
            var stickGain = ((cmdIn.stickGainQ10 === undefined) ? 760 : cmdIn.stickGainQ10);
            var gainQ10 = ((cmdIn.gainQ10 === undefined) ? ONE_Q10 : cmdIn.gainQ10);
            var saltU32 = ((cmdIn.saltU32 === undefined) ? 2654435769 : (((cmdIn.saltU32) >>> 0) || 2654435769));
            var skipAutocorr = ((cmdIn.skipAutocorr === undefined) ? 0 : cmdIn.skipAutocorr);
            var dLens = [Math.max(32, truncDivV3((BASE_S26_DELAYS[0] * sizeQ10), ONE_Q10)), Math.max(48, truncDivV3((BASE_S26_DELAYS[1] * sizeQ10), ONE_Q10)), Math.max(64, truncDivV3((BASE_S26_DELAYS[2] * sizeQ10), ONE_Q10)), Math.max(80, truncDivV3((BASE_S26_DELAYS[3] * sizeQ10), ONE_Q10))];
            var railA = new Int32Array(n);
            var railB = new Int32Array(n);
            if ((n === 0)) {
              var emptyOut = { "frameTag": "PLATE_SOURCE_BUS", "railA": railA, "railB": railB, "freqTenths": fT, "sampleRate": sr, "sizeQ10": sizeQ10, "decayQ14": decayQ14, "stiffnessQ10": stiffQ10, "bellGainQ10": bellGain, "stickGainQ10": stickGain, "gainQ10": gainQ10, "saltU32": saltU32, "cavityDelays4": dLens, "maxLagCorrPermil": 0, "tailMaxAbs": 0, "peakInt24": 0, "nonlinearCount": 0 };
              if ((cmdIn.skipAutocorr !== undefined)) {
                emptyOut.skipAutocorr = skipAutocorr;
              }
              return emptyOut;
            }
            var stickOut = subAir.renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": n, "modeId": 1, "burstSamples": Math.min(Math.max(1, n), 216), "gainQ10": stickGain, "tiltQ10": 920, "saltU32": saltU32 });
            var isChoked = (decayQ14 <= 14000);
            var shimmerOut = subAir.renderTransientAir({ "frameTag": "TRANSIENT_AIR_CMD", "nSamples": n, "modeId": 2, "gainQ10": clampIntV3(truncDivV3((stickGain * 540), ONE_Q10), 0, 2048), "tiltQ10": 880, "saltU32": (((saltU32 ^ 2246822519)) >>> 0) });
            var atkOut = subAtk.renderPeriodicAttack({ "frameTag": "PERIODIC_ATTACK_CMD", "familyId": 3, "freqTenths": fT, "nSamples": n, "sampleRate": sr, "bellGainQ10": bellGain, "gainQ10": 680 });
            var susOut = subSus.renderPeriodicSustain({ "frameTag": "PERIODIC_SUSTAIN_CMD", "familyId": 3, "freqTenths": fT, "nSamples": n, "sampleRate": sr, "gainQ10": 360 });
            var bellBus = subDecay.applyDualDecay({ "frameTag": "DUAL_DECAY_CMD", "attackA": atkOut.railA, "attackB": atkOut.railB, "sustainA": susOut.railA, "sustainB": susOut.railB, "attackTau": (isChoked ? 120 : 680), "sustainTau": (isChoked ? 360 : 6400), "attackSamples": 4, "attackGainQ10": bellGain, "sustainGainQ10": truncDivV3((bellGain * 380), ONE_Q10), "widthQ10": 640 });
            var baseLoss14 = Math.max(8, (ONE_Q14 - decayQ14));
            var branchDecay14 = [(isChoked ? decayQ14 : clampIntV3((ONE_Q14 - cleanZero(Math.trunc((((baseLoss14 * dLens[0]) * 4)) / 226))), 4096, 16240)), (isChoked ? decayQ14 : clampIntV3((ONE_Q14 - cleanZero(Math.trunc((((baseLoss14 * dLens[1]) * 4)) / 226))), 4096, 16120)), (isChoked ? decayQ14 : clampIntV3((ONE_Q14 - cleanZero(Math.trunc((((baseLoss14 * dLens[2]) * 4)) / 226))), 4096, 15960)), (isChoked ? decayQ14 : clampIntV3((ONE_Q14 - cleanZero(Math.trunc((((baseLoss14 * dLens[3]) * 4)) / 226))), 4096, 15840))];
            var tapCupOff = [Math.max(7, cleanZero(Math.trunc(((dLens[0] * 82)) / 99))), Math.max(11, cleanZero(Math.trunc(((dLens[1] * 82)) / 99))), Math.max(17, cleanZero(Math.trunc(((dLens[2] * 82)) / 99))), Math.max(23, cleanZero(Math.trunc(((dLens[3] * 82)) / 99)))];
            var tapInBowOff = [Math.max(5, cleanZero(Math.trunc(((dLens[0] * 58)) / 99))), Math.max(9, cleanZero(Math.trunc(((dLens[1] * 58)) / 99))), Math.max(13, cleanZero(Math.trunc(((dLens[2] * 58)) / 99))), Math.max(19, cleanZero(Math.trunc(((dLens[3] * 58)) / 99)))];
            var tapOutBowOff = [Math.max(3, cleanZero(Math.trunc(((dLens[0] * 31)) / 99))), Math.max(5, cleanZero(Math.trunc(((dLens[1] * 31)) / 99))), Math.max(7, cleanZero(Math.trunc(((dLens[2] * 31)) / 99))), Math.max(11, cleanZero(Math.trunc(((dLens[3] * 31)) / 99)))];
            var shimmerTau = (isChoked ? 420 : clampIntV3(truncDivV3((18400 * 124), Math.max(24, baseLoss14)), 3200, 32000));
            var shimmerEnv20 = 1048576;
            var shimmerRise20 = 1048576;
            var shimmerRiseTau = (isChoked ? 64 : 360);
            var lines = [new Int32Array(dLens[0]), new Int32Array(dLens[1]), new Int32Array(dLens[2]), new Int32Array(dLens[3])];
            var ptrs = [0, 0, 0, 0];
            var apAx = [new Int32Array(AP_LEN_A[0]), new Int32Array(AP_LEN_A[1]), new Int32Array(AP_LEN_A[2]), new Int32Array(AP_LEN_A[3])];
            var apAy = [new Int32Array(AP_LEN_A[0]), new Int32Array(AP_LEN_A[1]), new Int32Array(AP_LEN_A[2]), new Int32Array(AP_LEN_A[3])];
            var apAp = [0, 0, 0, 0];
            var apBx = [new Int32Array(AP_LEN_B[0]), new Int32Array(AP_LEN_B[1]), new Int32Array(AP_LEN_B[2]), new Int32Array(AP_LEN_B[3])];
            var apBy = [new Int32Array(AP_LEN_B[0]), new Int32Array(AP_LEN_B[1]), new Int32Array(AP_LEN_B[2]), new Int32Array(AP_LEN_B[3])];
            var apBp = [0, 0, 0, 0];
            var lpState = [0, 0, 0, 0];
            var hpState = [0, 0, 0, 0];
            var remH = 0;
            var dispOut = [0, 0, 0, 0];
            var gStageB = (-truncDivV3((stiffQ10 * 940), ONE_Q10));
            for (var i = 0; i < n; i++) {
              for (var b = 0; b < 4; b++) {
                var dL = dLens[b];
                var p0 = ptrs[b];
                var tRim = lines[b][p0];
                var tOutBow = lines[b][((p0 + tapOutBowOff[b]) % dL)];
                var tInBow = lines[b][((p0 + tapInBowOff[b]) % dL)];
                var tCup = lines[b][((p0 + tapCupOff[b]) % dL)];
                var rawDel = cleanZero(Math.trunc((((((tRim * 5858) + (tOutBow * 2426)) + (tInBow * 1005)) + (tCup * 711))) / 10000));
                var pA = apAp[b];
                var xDelA = apAx[b][pA];
                var yDelA = apAy[b][pA];
                var yA = (((-truncDivV3((stiffQ10 * rawDel), ONE_Q10)) + xDelA) + truncDivV3((stiffQ10 * yDelA), ONE_Q10));
                apAx[b][pA] = rawDel;
                apAy[b][pA] = yA;
                apAp[b] = ((pA + 1) % AP_LEN_A[b]);
                var pB = apBp[b];
                var xDelB = apBx[b][pB];
                var yDelB = apBy[b][pB];
                var yB = (((-truncDivV3((gStageB * yA), ONE_Q10)) + xDelB) + truncDivV3((gStageB * yDelB), ONE_Q10));
                apBx[b][pB] = yA;
                apBy[b][pB] = yB;
                apBp[b] = ((pB + 1) % AP_LEN_B[b]);
                lpState[b] = truncDivV3(((yB * 860) + (lpState[b] * 164)), ONE_Q10);
                hpState[b] = truncDivV3(((hpState[b] * 912) + (lpState[b] * 112)), ONE_Q10);
                dispOut[b] = (lpState[b] - hpState[b]);
              }
              var sum4 = ((((dispOut[0] + dispOut[1]) + dispOut[2]) + dispOut[3]) + remH);
              var nextRemH = ((sum4) & 1);
              var sHalf = cleanZero(Math.trunc(((sum4 - nextRemH)) / 2));
              remH = nextRemH;
              var r0 = (dispOut[0] - sHalf);
              var r1 = (dispOut[1] - sHalf);
              var r2 = (dispOut[2] - sHalf);
              var r3 = (dispOut[3] - sHalf);
              var stAir = stickOut.rail[i];
              var bloomEnv20 = Math.max(0, (shimmerEnv20 - shimmerRise20));
              var shAir = ((isChoked && (i >= 4096)) ? 0 : truncDivV3((shimmerOut.rail[i] * (((bloomEnv20 - (bloomEnv20 & 63)) / 64) || 0)), ONE_Q14));
              if ((shimmerRise20 > 0)) {
                shimmerRise20 = Math.max(0, (shimmerRise20 - Math.max(1, truncDivV3(shimmerRise20, shimmerRiseTau))));
              }
              if ((shimmerEnv20 > 0)) {
                shimmerEnv20 = Math.max(0, (shimmerEnv20 - Math.max(1, truncDivV3(shimmerEnv20, shimmerTau))));
              }
              var exFeed = (cleanZero(Math.trunc((stAir) / 4)) + shAir);
              var bA = cleanZero(Math.trunc((bellBus.railA[i]) / 5));
              var bB = cleanZero(Math.trunc((bellBus.railB[i]) / 5));
              lines[0][ptrs[0]] = truncDivV3((((r1 + exFeed) + bA) * branchDecay14[0]), ONE_Q14);
              lines[1][ptrs[1]] = truncDivV3(((((-r2) + cleanZero(Math.trunc(((exFeed * 3)) / 4))) + bB) * branchDecay14[1]), ONE_Q14);
              lines[2][ptrs[2]] = truncDivV3((((r3 - cleanZero(Math.trunc(((exFeed * 3)) / 4))) + bA) * branchDecay14[2]), ONE_Q14);
              lines[3][ptrs[3]] = truncDivV3(((((-r0) + exFeed) - bB) * branchDecay14[3]), ONE_Q14);
              for (var pIdx = 0; pIdx < 4; pIdx++) {
                ptrs[pIdx] = ((ptrs[pIdx] + 1) % dLens[pIdx]);
              }
              var plateMid = ((((dispOut[0] - dispOut[2]) + cleanZero(Math.trunc(((bellBus.railA[i] * 7)) / 16))) + cleanZero(Math.trunc(((stAir * 5)) / 8))) + cleanZero(Math.trunc(((shAir * 3)) / 8)));
              var plateSide = (((dispOut[1] - dispOut[3]) + cleanZero(Math.trunc(((bellBus.railB[i] * 7)) / 16))) + cleanZero(Math.trunc((shAir) / 4)));
              railA[i] = cleanZero(plateMid);
              railB[i] = cleanZero(plateSide);
            }
            var targetPeak = truncDivV3((NOMINAL_PEAK_24 * gainQ10), ONE_Q10);
            var peak = normalizeLinearPairToTarget(railA, railB, targetPeak);
            var corrStart = Math.min(n, 1000);
            var corrEnd = Math.min(n, 5200);
            var maxCorr = ((skipAutocorr === 1) ? 0 : measureMaxWhistleAutocorrPermil(railA, corrStart, corrEnd));
            var tailStart = Math.max(0, (n - 512));
            var tailMax = measurePeakAbs(railA.subarray(tailStart, n));
            var outPlateBus = { "frameTag": "PLATE_SOURCE_BUS", "railA": railA, "railB": railB, "freqTenths": fT, "sampleRate": sr, "sizeQ10": sizeQ10, "decayQ14": decayQ14, "stiffnessQ10": stiffQ10, "bellGainQ10": bellGain, "stickGainQ10": stickGain, "gainQ10": gainQ10, "saltU32": saltU32, "cavityDelays4": dLens, "maxLagCorrPermil": maxCorr, "tailMaxAbs": tailMax, "peakInt24": peak, "nonlinearCount": 0 };
            if ((cmdIn.skipAutocorr !== undefined)) {
              outPlateBus.skipAutocorr = skipAutocorr;
            }
            return outPlateBus;
          }
          function decodeBasePlate(busIn) {
            assertOrbitalPort("dqf.base_plate", busIn, "PLATE_SOURCE_BUS", SCHEMA_PLATE_BUS);
            /* @dqf:L3863 [| interface] */
            var n = busIn.railA.length;
            var outPlateCmd = { "frameTag": "BASE_PLATE_CMD", "freqTenths": ((busIn.freqTenths === undefined) ? 4320 : busIn.freqTenths), "nSamples": n, "sampleRate": ((busIn.sampleRate === undefined) ? 48000 : busIn.sampleRate), "sizeQ10": ((busIn.sizeQ10 === undefined) ? 1024 : busIn.sizeQ10), "decayQ14": ((busIn.decayQ14 === undefined) ? 16260 : busIn.decayQ14), "stiffnessQ10": ((busIn.stiffnessQ10 === undefined) ? 596 : busIn.stiffnessQ10), "bellGainQ10": ((busIn.bellGainQ10 === undefined) ? 460 : busIn.bellGainQ10), "stickGainQ10": ((busIn.stickGainQ10 === undefined) ? 760 : busIn.stickGainQ10), "gainQ10": ((busIn.gainQ10 === undefined) ? 1024 : busIn.gainQ10), "saltU32": ((busIn.saltU32 === undefined) ? 2654435769 : busIn.saltU32) };
            if ((busIn.skipAutocorr !== undefined)) {
              outPlateCmd.skipAutocorr = busIn.skipAutocorr;
            }
            return outPlateCmd;
          }
          function verifyCompiledBrick() {
            var crashLen = (Boolean(DQF.isVerifyPass && DQF.isVerifyPass()) ? 16000 : 48000);
            var crash = renderBasePlate({ "frameTag": "BASE_PLATE_CMD", "freqTenths": 4320, "nSamples": crashLen, "sampleRate": 48000, "sizeQ10": 1024, "decayQ14": 16280, "stiffnessQ10": 596, "bellGainQ10": 360, "stickGainQ10": 840 });
            if (!((((crash.nonlinearCount === 0) && (crash.peakInt24 > 1000000)) && (crash.peakInt24 <= FULL_SCALE_24)))) return false;
            if (!(((((crash.cavityDelays4[0] === 226) && (crash.cavityDelays4[1] === 416)) && (crash.cavityDelays4[2] === 626)) && (crash.cavityDelays4[3] === 761)))) return false;
            if (!((crash.maxLagCorrPermil <= 320))) return false;
            var prevWinE = 0;
            for (var wIdx = 3; wIdx < 16; wIdx++) {
              var w0 = (wIdx * 960);
              var w1 = Math.min(crashLen, (w0 + 960));
              if (((w1 - w0) < 960)) {
                break;
              }
              var winE = 0;
              for (var wi = w0; wi < w1; wi++) {
                var sv = cleanZero(Math.trunc((crash.railA[wi]) / 4096));
                winE += (sv * sv);
              }
              if ((wIdx > 3)) {
                if (!(((winE * 100) <= (prevWinE * 108)))) return false;
              }
              prevWinE = winE;
            }
            var choked = renderBasePlate({ "frameTag": "BASE_PLATE_CMD", "freqTenths": 5200, "nSamples": 20000, "sampleRate": 48000, "decayQ14": 8192, "stiffnessQ10": 540, "bellGainQ10": 256, "stickGainQ10": 760 });
            if (!((choked.tailMaxAbs === 0))) return false;
            var decCrash = decodeBasePlate(crash);
            if (!((((decCrash.cavityDelays4 === undefined) && (decCrash.decayQ14 === 16280)) && (decCrash.bellGainQ10 === 360)))) return false;
            var blocked = false;
            try {
              renderBasePlate({ "frameTag": "BASE_PLATE_CMD", "freqTenths": 4320, "pluckNode": 5 });
            } catch (eF) {
              blocked = true;
            }
            if (!(blocked)) return false;
            var blockedStiff = false;
            try {
              renderBasePlate({ "frameTag": "BASE_PLATE_CMD", "freqTenths": 4320, "stiffnessQ10": 1024 });
            } catch (ePlt) {
              blockedStiff = (ePlt instanceof RangeError);
            }
            if (!(blockedStiff)) return false;
            return true;
          }
          var _opsObj = {
            BASE_S26_DELAYS: BASE_S26_DELAYS,
            toZ2RailBus: toZ2RailBus,
            renderBasePlate: renderBasePlate
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: renderBasePlate,
            decode: decodeBasePlate,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_rosetta_seeds);
    })();

    return DQF;
  }

  install_rosetta_seeds._dqfInstallId = "install_rosetta_seeds";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_rosetta_seeds);
  }
  if (root && root.DQF) {
    root.DQF.install_rosetta_seeds = install_rosetta_seeds;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_rosetta_seeds: install_rosetta_seeds };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
