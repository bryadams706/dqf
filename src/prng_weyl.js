/* @dqf-generated-from src/dqf/prng_weyl.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/prng_weyl.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/prng_weyl.cart.dqf
 * Bricks (1): dqf.prng_weyl
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_prng_weyl(DQF) {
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
        id: "dqf.prng_weyl",
        kind: "duplex",
        requires: [],
        optional: ["host.entropy"],
        legacyAlias: "prng",
        pins: { in: "u32_seed", out: "u32_seed" },
        doc: {
          summary: "Bijective GF(2) 32-bit xorshift stepper, 8-Keystone stateless seed tree, reversible M31/F4 Lehmer rotors, 15,015-wheel masks & 239-step AMMANN_239 quasicrystal.",
          in: "uint32 seed state (1..4294967295)",
          out: "next uint32 xorshift32 state (decode / stepRev -> exact predecessor uint32)",
          rosettaRef: ["KERNEL", "L04", "L05", "S15", "S17", "S27"],
          guards: ["Never pass seed 0 into xorshift32 (clamp to DEFAULT_SEED_U32); preserve exact GF(2) matrix inverse in stepRev/decode and exact 53-bit-safe M31 (*7 <-> /7) & F4 (*3 <-> *21846) reversibility.", "Keep 0-deg math 100% free of direct crypto.getRandomValues calls; route optional hardware entropy strictly through host.entropy (CLASS-19)."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var _optRef_entPort = null;
          function _getOpt_entPort() {
            if (_optRef_entPort !== null) return _optRef_entPort;
            _optRef_entPort = ports.optional("host.entropy");
            return _optRef_entPort;
          }
          var entPort = {
            get: _getOpt_entPort,
            get ops() { var p = _getOpt_entPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_entPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_entPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_entPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_entPort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_WORD_239 = new Uint8Array([1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1,0,1]);
          var ROSETTA_S17_MOD = 2378;
          var ROSETTA_S17_STEP_FWD = 985;
          var ROSETTA_S17_STEP_REV = 1393;
          var ROSETTA_S17_WORD_LEN = 239;
          var DEFAULT_SEED_U32 = 2654435769;
          var AMMANN_LEN = 239;
          var WEYL_MOD = 2378;
          var WEYL_STEP = 985;
          var WEYL_OFFSET = 408;
          var M31_MOD = 2147483647;
          var M31_TWO31 = 2147483648;
          var F4_MOD = 65537;
          var F4_GEN = 3;
          var F4_INV = 21846;
          var WHEEL_15015 = 15015;
          var MIX_M1 = 2146121005;
          var MIX_M2 = 2221713035;
          var COPRIME_STRIDES = [17, 7, 11, 13, 19, 23, 29, 31, 1];
          var VERNIER_STRIDES_8 = [17, 31, 41, 73, 23, 47, 71, 7];
          var KEYSTONES_8 = [[3, 1, 7, 3], [5, 2, 17, 11], [5, 1, 23, 5], [7, 3, 31, 23], [7, 2, 41, 65], [7, 1, 47, 7], [11, 5, 71, 59], [9, 2, 73, 41]];
          var INV_CACHE = [0, 0];
          function invOdd32(mOdd) {
            /* @dqf:L63 [= MESH] */
            var m = (((mOdd | 1)) >>> 0);
            var inv = m;
            for (var i = 0; i < 4; i++) {
              inv = ((Math.imul(inv, (((2 - Math.imul(m, inv))) | 0))) >>> 0);
            }
            return ((inv) >>> 0);
          }
          function ensureInvMix(frameIn) {
            /* @dqf:L74 [= MESH] */
            if ((INV_CACHE[0] === 0)) {
              INV_CACHE[0] = invOdd32(MIX_M1);
              INV_CACHE[1] = invOdd32(MIX_M2);
            }
            return INV_CACHE;
          }
          function mixU32(u32In) {
            /* @dqf:L84 [% LEVER] */
            var x = ((u32In) >>> 0);
            x = (((x ^ (((x) >>> 0) >>> (16)))) >>> 0);
            x = ((Math.imul(x, MIX_M1)) >>> 0);
            x = (((x ^ (((x) >>> 0) >>> (15)))) >>> 0);
            x = ((Math.imul(x, MIX_M2)) >>> 0);
            x = (((x ^ (((x) >>> 0) >>> (16)))) >>> 0);
            return ((x) >>> 0);
          }
          function unmixU32(u32In) {
            /* @dqf:L96 [% LEVER] */
            var invs = ensureInvMix();
            var y = ((u32In) >>> 0);
            y = (((y ^ (((y) >>> 0) >>> (16)))) >>> 0);
            y = ((Math.imul(y, invs[1])) >>> 0);
            y = ((((y ^ (((y) >>> 0) >>> (15))) ^ (((y) >>> 0) >>> (30)))) >>> 0);
            y = ((Math.imul(y, invs[0])) >>> 0);
            y = (((y ^ (((y) >>> 0) >>> (16)))) >>> 0);
            return ((y) >>> 0);
          }
          function stepWeylFwd(stateU32) {
            /* @dqf:L109 [% LEVER] */
            return (((((stateU32) >>> 0) + DEFAULT_SEED_U32)) >>> 0);
          }
          function stepWeylRev(stateU32) {
            /* @dqf:L115 [% LEVER] */
            return (((((stateU32) >>> 0) - DEFAULT_SEED_U32)) >>> 0);
          }
          function seekWeyl(seedU32, deltaSteps) {
            /* @dqf:L121 [= MESH] */
            return (((((seedU32) >>> 0) + Math.imul(cleanZero(Math.trunc((deltaSteps || 0))), DEFAULT_SEED_U32))) >>> 0);
          }
          function drawMixed(stateU32) {
            /* @dqf:L127 [= MESH] */
            var nxt = stepWeylFwd(stateU32);
            return { "state": nxt, "value": mixU32(nxt) };
          }
          function gcdInt(aIn, bIn) {
            /* @dqf:L134 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc(aIn)));
            var b = Math.abs(cleanZero(Math.trunc(bIn)));
            var _wbCap_1 = 128, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.prng_weyl: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return a;
          }
          function buildAmmannWord(itersIn) {
            /* @dqf:L147 [= MESH] */
            var iters = clampIntV3(itersIn, 0, 8);
            var word = [1];
            for (var iter = 0; iter < iters; iter++) {
              var nxt = [];
              for (var i = 0; i < word.length; i++) {
                if ((word[i] === 1)) {
                  nxt.push(1, 0, 1);
                } else {
                  nxt.push(1);
                }
              }
              word = nxt;
            }
            return new Uint8Array(word);
          }
          function stepFwd(u32In) {
            /* @dqf:L166 [% LEVER] */
            var x = ((u32In) >>> 0);
            if ((x === 0)) {
              x = DEFAULT_SEED_U32;
            }
            x = (((x ^ (((x) | 0) << (13)))) >>> 0);
            x = (((x ^ (((x) >>> 0) >>> (17)))) >>> 0);
            x = (((x ^ (((x) | 0) << (5)))) >>> 0);
            return ((x) >>> 0);
          }
          function stepRev(u32In) {
            /* @dqf:L179 [% LEVER] */
            var x = ((u32In) >>> 0);
            if ((x === 0)) {
              x = stepFwd(DEFAULT_SEED_U32);
            }
            x = (((x ^ (((x) | 0) << (5)))) >>> 0);
            x = (((x ^ (((x) | 0) << (10)))) >>> 0);
            x = (((x ^ (((x) | 0) << (20)))) >>> 0);
            x = (((x ^ (((x) >>> 0) >>> (17)))) >>> 0);
            x = (((x ^ (((x) | 0) << (13)))) >>> 0);
            x = (((x ^ (((x) | 0) << (26)))) >>> 0);
            return ((x) >>> 0);
          }
          function weyl2378(seed16, stepIdx) {
            /* @dqf:L195 [= MESH] */
            var s = euclidModV3(cleanZero(Math.trunc((seed16 || 0))), WEYL_MOD);
            var k = euclidModV3(cleanZero(Math.trunc((stepIdx || 0))), WEYL_MOD);
            return euclidModV3(((s + Math.imul(k, WEYL_STEP)) + WEYL_OFFSET), WEYL_MOD);
          }
          function ammannStep(k) {
            /* @dqf:L203 [= MESH] */
            var idx = cleanZero((((cleanZero(Math.trunc((k || 0)))) % 239) + 239) % 239);
            return ROSETTA_WORD_239[idx];
          }
          function pickDisjoint(seed16, stepIdx, bankLen) {
            /* @dqf:L210 [= MESH] */
            var n = cleanZero(Math.trunc((bankLen || 0)));
            if ((n <= 1)) {
              return 0;
            }
            var stride = 1;
            for (var i = 0; i < COPRIME_STRIDES.length; i++) {
              var cand = COPRIME_STRIDES[i];
              if ((gcdInt(cand, n) === 1)) {
                stride = cand;
                break;
              }
            }
            var offset = (((seed16) >>> 0) % n);
            var stepMod = euclidModV3(cleanZero(Math.trunc((stepIdx || 0))), n);
            return cleanZero(((offset + Math.imul(stepMod, stride)) % n));
          }
          function pickItem(arr, seed16, stepIdx) {
            /* @dqf:L230 [= MESH] */
            if (((!Array.isArray(arr)) || (arr.length === 0))) {
              return undefined;
            }
            return arr[pickDisjoint(seed16, stepIdx, arr.length)];
          }
          function deriveKeystoneSeed(rootSeedU32, keystoneIdxIn, optSlotIdx) {
            /* @dqf:L239 [= MESH] */
            var base = (((rootSeedU32 === undefined) || (rootSeedU32 === null)) ? DEFAULT_SEED_U32 : ((cleanZero(Math.trunc((Number(rootSeedU32) || 0)))) >>> 0));
            var kIdx = ((cleanZero(Math.trunc((keystoneIdxIn || 0)))) & 7);
            var slot = ((cleanZero(Math.trunc((optSlotIdx || 0)))) >>> 0);
            var ks = KEYSTONES_8[kIdx];
            var ksMix = ((((Math.imul(((ks[0] * 257) + ks[3]), MIX_M1) ^ Math.imul(((ks[1] * 65537) + ks[2]), MIX_M2)) ^ Math.imul((((slot + 1)) >>> 0), DEFAULT_SEED_U32))) >>> 0);
            var out = mixU32((((base + ksMix)) >>> 0));
            return ((out === 0) ? DEFAULT_SEED_U32 : out);
          }
          function hashRoleTag32(roleTag) {
            /* @dqf:L257 [= MESH] */
            if (((typeof (roleTag)) === "number")) {
              return mixU32((((((cleanZero(Math.trunc(roleTag))) >>> 0) ^ 2166136261)) >>> 0));
            }
            var s = String((roleTag || "default"));
            var h = 2166136261;
            for (var i = 0; i < s.length; i++) {
              h = (((h ^ (s.charCodeAt(i) & 65535))) >>> 0);
              h = ((Math.imul(h, 16777619)) >>> 0);
            }
            return ((h) >>> 0);
          }
          function deriveSeed32(rootSeedU32, roleTag, optSlotIdx) {
            /* @dqf:L272 [= MESH] */
            var roleH = hashRoleTag32(roleTag);
            var kSeed = deriveKeystoneSeed(rootSeedU32, (roleH & 7), (optSlotIdx || 0));
            var out = mixU32((((kSeed ^ roleH)) >>> 0));
            return ((out === 0) ? DEFAULT_SEED_U32 : out);
          }
          function normalizeM31(vIn) {
            /* @dqf:L281 [= MESH] */
            var n = cleanZero(Math.trunc((Number(vIn) || 0)));
            if (((n >= 1) && (n < M31_MOD))) {
              return n;
            }
            var u = (((n) >>> 0) % (M31_MOD - 1));
            return (u + 1);
          }
          function stepM31Fwd(xIn) {
            /* @dqf:L292 [% LEVER] */
            var x = normalizeM31(xIn);
            var prod = (7 * x);
            var hi = truncDivV3(prod, M31_TWO31);
            var lo = (prod - (hi * M31_TWO31));
            var sum = (lo + hi);
            if ((sum >= M31_MOD)) {
              sum = (sum - M31_MOD);
            }
            return cleanZero(sum);
          }
          function stepM31Rev(yIn) {
            /* @dqf:L306 [% LEVER] */
            var y = normalizeM31(yIn);
            var rem7 = (y % 7);
            var k = ((rem7 === 0) ? 0 : (7 - rem7));
            return cleanZero(cleanZero(Math.trunc(((y + (k * M31_MOD))) / 7)));
          }
          function normalizeF4(vIn) {
            /* @dqf:L315 [= MESH] */
            var n = cleanZero(Math.trunc((Number(vIn) || 0)));
            if (((n >= 1) && (n < F4_MOD))) {
              return n;
            }
            var u = (((n) >>> 0) % (F4_MOD - 1));
            return (u + 1);
          }
          function stepF4Fwd(xIn) {
            /* @dqf:L326 [% LEVER] */
            var x = normalizeF4(xIn);
            return cleanZero(((x * F4_GEN) % F4_MOD));
          }
          function stepF4Rev(yIn) {
            /* @dqf:L333 [% LEVER] */
            var y = normalizeF4(yIn);
            return cleanZero(((y * F4_INV) % F4_MOD));
          }
          function latticePointF4(rootSeedU32, elemIdxIn, dimsIn) {
            /* @dqf:L340 [= MESH] */
            var dims = clampIntV3((dimsIn || 2), 1, 8);
            var idx = Math.max(0, cleanZero(Math.trunc((elemIdxIn || 0))));
            var pt = new Array(dims);
            for (var d = 0; d < dims; d++) {
              var off = ((deriveKeystoneSeed(rootSeedU32, d, 0) % (F4_MOD - 1)) + 1);
              var stride = VERNIER_STRIDES_8[d];
              var stepMod = (idx % F4_MOD);
              pt[d] = cleanZero(((off + (stepMod * stride)) % F4_MOD));
            }
            return pt;
          }
          function wheelMask64(rootSeedU32, optPhaseOffset) {
            /* @dqf:L355 [= MESH] */
            var h = mixU32((((((cleanZero(Math.trunc((Number(rootSeedU32) || 0)))) >>> 0) + Math.imul(cleanZero(Math.trunc((optPhaseOffset || 0))), MIX_M1))) >>> 0));
            var startOdd = ((2 * (h % WHEEL_15015)) + 1);
            var lo32 = 0;
            var hi32 = 0;
            var cnt = 0;
            for (var s = 0; s < 64; s++) {
              var n = (startOdd + (2 * s));
              if (((((((n % 3) !== 0) && ((n % 5) !== 0)) && ((n % 7) !== 0)) && ((n % 11) !== 0)) && ((n % 13) !== 0))) {
                if ((s < 32)) {
                  lo32 = (((lo32 | (((1) | 0) << (s)))) >>> 0);
                } else {
                  hi32 = (((hi32 | (((1) | 0) << ((s - 32))))) >>> 0);
                }
                cnt = (cnt + 1);
              }
            }
            return { "lo32": ((lo32) >>> 0), "hi32": ((hi32) >>> 0), "count": cnt, "startOdd": startOdd };
          }
          function cryptoU32(frameIn) {
            /* @dqf:L382 [= MESH] */
            var ep = entPort.ops;
            if ((ep && ((typeof (ep.drawU32)) === "function"))) {
              return ep.drawU32(false);
            }
            return DEFAULT_SEED_U32;
          }
          function verifyCompiledBrick() {
            var edgeSeeds = [1, 2, 3, 7, 17, 257, 65537, 2147483647, 2147483648, 4294967294, 4294967295, 1513922103, 2654435769, 305419896, 2271560481];
            var cur = 1513922103;
            for (var s = 0; s < 64; s++) {
              var x = ((s < edgeSeeds.length) ? ((edgeSeeds[s]) >>> 0) : cur);
              var fwd = stepFwd(x);
              if (!((fwd !== 0))) return false;
              if (!((stepRev(fwd) === x))) return false;
              if (!((stepFwd(stepRev(x)) === x))) return false;
              cur = fwd;
            }
            if (!((ROSETTA_WORD_239.length === 239))) return false;
            var built239 = buildAmmannWord(6);
            if (!((built239.length === 239))) return false;
            var onesCount = 0;
            for (var ai = 0; ai < 239; ai++) {
              var bit = ammannStep(ai);
              if (!((((bit === 0) || (bit === 1)) && (built239[ai] === bit)))) return false;
              onesCount = (onesCount + bit);
              if (((bit === 0) && ((ai + 1) < 239))) {
                if (!((ammannStep((ai + 1)) !== 0))) return false;
              }
            }
            if (!((onesCount === 169))) return false;
            var w0 = weyl2378(35192, 0);
            var w1 = weyl2378(35192, 1);
            if (!((((((w0 >= 0) && (w0 < 2378)) && (w1 >= 0)) && (w1 < 2378)) && (w0 !== w1)))) return false;
            var testLengths = [2, 3, 4, 5, 6, 7, 8, 12];
            var testTags = [0, 1, 257, 35192, 65535];
            for (var ti = 0; ti < testLengths.length; ti++) {
              var N = testLengths[ti];
              for (var gi = 0; gi < testTags.length; gi++) {
                var seen = new Uint8Array(N);
                for (var k = 0; k < N; k++) {
                  var idx = pickDisjoint(testTags[gi], k, N);
                  if (!((((idx >= 0) && (idx < N)) && (seen[idx] === 0)))) return false;
                  seen[idx] = 1;
                }
              }
            }
            var invs = ensureInvMix();
            if (!(((((Math.imul(MIX_M1, invs[0])) >>> 0) === 1) && (((Math.imul(MIX_M2, invs[1])) >>> 0) === 1)))) return false;
            if (!((stepWeylFwd(0) !== stepWeylFwd(DEFAULT_SEED_U32)))) return false;
            var fullEdges = [0, 1, 2, DEFAULT_SEED_U32, 2147483648, 4294967295];
            for (var fe = 0; fe < fullEdges.length; fe++) {
              var v0 = ((fullEdges[fe]) >>> 0);
              if (!(((unmixU32(mixU32(v0)) === v0) && (mixU32(unmixU32(v0)) === v0)))) return false;
              if (!(((stepWeylRev(stepWeylFwd(v0)) === v0) && (stepWeylFwd(stepWeylRev(v0)) === v0)))) return false;
            }
            var skSeed = 17777;
            var skCur = skSeed;
            for (var sk = 0; sk < 37; sk++) {
              skCur = stepWeylFwd(skCur);
            }
            if (!(((seekWeyl(skSeed, 37) === skCur) && (seekWeyl(skCur, (-37)) === skSeed)))) return false;
            var avFlips = 0;
            var avBase = 1513922103;
            for (var av = 0; av < 512; av++) {
              avBase = stepWeylFwd(avBase);
              var yA = mixU32(avBase);
              var yB = mixU32((((avBase ^ (((1) | 0) << ((av & 31))))) >>> 0));
              var dBits = (((yA ^ yB)) >>> 0);
              var _wbCap_2 = 32, _wbCnt_2 = 0;
              while ((dBits !== 0)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.prng_weyl: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                dBits = (((dBits & (dBits - 1))) >>> 0);
                avFlips = (avFlips + 1);
              }
            }
            if (!(((avFlips >= 7168) && (avFlips <= 9216)))) return false;
            var planeOnes = new Int32Array(32);
            var buck16 = new Int32Array(16);
            var stDraw = 0;
            for (var dr = 0; dr < 4096; dr++) {
              stDraw = stepWeylFwd(stDraw);
              var val = mixU32(stDraw);
              var bIdx = ((((val) >>> 0) >>> (28)) & 15);
              buck16[bIdx] = (buck16[bIdx] + 1);
              for (var bp = 0; bp < 32; bp++) {
                if ((((((val) >>> 0) >>> (bp)) & 1) === 1)) {
                  planeOnes[bp] = (planeOnes[bp] + 1);
                }
              }
            }
            for (var bpChk = 0; bpChk < 32; bpChk++) {
              if (!(((planeOnes[bpChk] >= 1850) && (planeOnes[bpChk] <= 2246)))) return false;
            }
            var chiSqNum = 0;
            for (var bk = 0; bk < 16; bk++) {
              var diffB = (buck16[bk] - 256);
              chiSqNum = (chiSqNum + (diffB * diffB));
            }
            if (!((chiSqNum <= (36 * 256)))) return false;
            var m31Vectors = [1, 2, 7, 306783378, 306783379, 1840700269, 2147483646];
            for (var mi = 0; mi < m31Vectors.length; mi++) {
              var mx = m31Vectors[mi];
              var mf = stepM31Fwd(mx);
              if (!((((mf >= 1) && (mf < M31_MOD)) && (mf !== mx)))) return false;
              if (!(((stepM31Rev(mf) === mx) && (stepM31Fwd(stepM31Rev(mx)) === mx)))) return false;
            }
            var f4Vectors = [1, 2, 3, 257, 21845, 21846, 32768, 65536];
            for (var fi = 0; fi < f4Vectors.length; fi++) {
              var fx = f4Vectors[fi];
              var ff = stepF4Fwd(fx);
              if (!((((ff >= 1) && (ff < F4_MOD)) && (ff !== fx)))) return false;
              if (!(((stepF4Rev(ff) === fx) && (stepF4Fwd(stepF4Rev(fx)) === fx)))) return false;
            }
            var roles = ["dice", "compose", "song_dice", "generators", "writers_room", "key_wheel"];
            var seenSeeds = Object.create(null);
            for (var ri = 0; ri < roles.length; ri++) {
              var ds = deriveSeed32(DEFAULT_SEED_U32, roles[ri], ri);
              if (!((((ds !== 0) && (ds !== DEFAULT_SEED_U32)) && (!seenSeeds[ds])))) return false;
              seenSeeds[ds] = 1;
              if (!((deriveSeed32(DEFAULT_SEED_U32, roles[ri], ri) === ds))) return false;
            }
            var vp0 = latticePointF4(DEFAULT_SEED_U32, 0, 4);
            var vp1 = latticePointF4(DEFAULT_SEED_U32, 1, 4);
            if (!((((vp0.length === 4) && (vp0[0] !== vp1[0])) && (vp0[1] !== vp1[1])))) return false;
            var wm = wheelMask64(DEFAULT_SEED_U32, 0);
            if (!(((wm.count >= 18) && (wm.count <= 30)))) return false;
            for (var ws = 0; ws < 64; ws++) {
              var bitOn = ((ws < 32) ? (((((wm.lo32) >>> 0) >>> (ws)) & 1) === 1) : (((((wm.hi32) >>> 0) >>> ((ws - 32))) & 1) === 1));
              var oddN = (wm.startOdd + (2 * ws));
              var coprime15015 = ((((((oddN % 3) !== 0) && ((oddN % 5) !== 0)) && ((oddN % 7) !== 0)) && ((oddN % 11) !== 0)) && ((oddN % 13) !== 0));
              if (!((bitOn === coprime15015))) return false;
            }
            return true;
          }
          var _opsObj = {
            DEFAULT_SEED_U32: DEFAULT_SEED_U32,
            AMMANN_LEN: AMMANN_LEN,
            WEYL_MOD: WEYL_MOD,
            M31_MOD: M31_MOD,
            F4_MOD: F4_MOD,
            WHEEL_15015: WHEEL_15015,
            KEYSTONES_8: KEYSTONES_8,
            mixU32: mixU32,
            unmixU32: unmixU32,
            stepWeylFwd: stepWeylFwd,
            stepWeylRev: stepWeylRev,
            seekWeyl: seekWeyl,
            drawMixed: drawMixed,
            buildAmmannWord: buildAmmannWord,
            weyl2378: weyl2378,
            ammannStep: ammannStep,
            pickDisjoint: pickDisjoint,
            pickItem: pickItem,
            deriveKeystoneSeed: deriveKeystoneSeed,
            deriveSeed32: deriveSeed32,
            stepM31Fwd: stepM31Fwd,
            stepM31Rev: stepM31Rev,
            stepF4Fwd: stepF4Fwd,
            stepF4Rev: stepF4Rev,
            latticePointF4: latticePointF4,
            wheelMask64: wheelMask64,
            cryptoU32: cryptoU32,
            AMMANN_239: ROSETTA_WORD_239
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: stepFwd,
            decode: stepRev,
            stepFwd: stepFwd,
            stepRev: stepRev,
            DEFAULT_SEED_U32: DEFAULT_SEED_U32,
            AMMANN_LEN: AMMANN_LEN,
            WEYL_MOD: WEYL_MOD,
            M31_MOD: M31_MOD,
            F4_MOD: F4_MOD,
            WHEEL_15015: WHEEL_15015,
            KEYSTONES_8: KEYSTONES_8,
            mixU32: mixU32,
            unmixU32: unmixU32,
            stepWeylFwd: stepWeylFwd,
            stepWeylRev: stepWeylRev,
            seekWeyl: seekWeyl,
            drawMixed: drawMixed,
            buildAmmannWord: buildAmmannWord,
            weyl2378: weyl2378,
            ammannStep: ammannStep,
            pickDisjoint: pickDisjoint,
            pickItem: pickItem,
            deriveKeystoneSeed: deriveKeystoneSeed,
            deriveSeed32: deriveSeed32,
            stepM31Fwd: stepM31Fwd,
            stepM31Rev: stepM31Rev,
            stepF4Fwd: stepF4Fwd,
            stepF4Rev: stepF4Rev,
            latticePointF4: latticePointF4,
            wheelMask64: wheelMask64,
            cryptoU32: cryptoU32,
            AMMANN_239: ROSETTA_WORD_239,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_prng_weyl);
    })();

    return DQF;
  }

  install_prng_weyl._dqfInstallId = "install_prng_weyl";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_prng_weyl);
  }
  if (root && root.DQF) {
    root.DQF.install_prng_weyl = install_prng_weyl;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_prng_weyl: install_prng_weyl };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
