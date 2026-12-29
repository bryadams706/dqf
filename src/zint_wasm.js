/* @dqf-generated-from src/dqf/edges/zint_wasm.edge.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/edges/zint_wasm.edge.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Compiled Bedrock EDGE) from src/dqf/edges/zint_wasm.edge.dqf
 * Bricks (1): zint.uleb128
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_zint_wasm(DQF) {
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

    /* @dqf-extern-host L21 ALLOW [WebAssembly] */
    function hasHostWebAssembly() {
      return typeof WebAssembly !== "undefined";
    }

    /* @dqf-extern-host L25 ALLOW [WebAssembly] */
    function instantiateWasmAluBytes(bytes) {
      if (typeof WebAssembly === "undefined") return null;
      try {
      var mod = new WebAssembly.Module(bytes);
      var inst = new WebAssembly.Instance(mod).exports;
      return { exports: inst, u32: new Uint32Array(inst.mem.buffer), byteLength: bytes.length };
      } catch (_e) {
      return null;
      }
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "zint.uleb128",
        kind: "codec",
        requires: [],
        optional: ["z2.p0_quadrature"],
        pins: { in: "zint_val", out: "uleb128_wire" },
        doc: {
          summary: "Signed Uint32Array multi-limb ZInt <-> ULEB128 codec with inline i64 WasmALU & 3-prime ProthNTT.",
          in: "ZInt multi-limb signed integer",
          out: "Uint8Array signed ULEB128 byte stream",
          rosettaRef: ["KERNEL", "L04", "S23"],
          guards: ["Zero native JS BigInt (BigInt == 0); represent all >53-bit limbs via Uint32Array + inline byte-assembled i64 WebAssembly."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var _optRef_z2Opt = null;
          function _getOpt_z2Opt() {
            if (_optRef_z2Opt !== null) return _optRef_z2Opt;
            _optRef_z2Opt = ports.optional("z2.p0_quadrature");
            return _optRef_z2Opt;
          }
          var z2Opt = {
            get: _getOpt_z2Opt,
            get ops() { var p = _getOpt_z2Opt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_z2Opt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_z2Opt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_z2Opt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_z2Opt(); return p ? p.stepRev : null; }
          };
          var TWO16 = 65536;
          var TWO32 = 4294967296;
          var NTT_P0 = 26214401;
          var NTT_G0 = 3;
          var NTT_P1 = 28311553;
          var NTT_G1 = 5;
          var NTT_P2 = 70254593;
          var NTT_G2 = 3;
          function ulebWasm(vIn) {
            /* @dqf:L82 [= MESH] */
            var o = [];
            var v = ((vIn) >>> 0);
            var more = 1;
            var _wbCap_1 = 16, _wbCnt_1 = 0;
            while ((more === 1)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var b = (v & 127);
              v = (((v) >>> 0) >>> (7));
              if ((v !== 0)) {
                b = (b | 128);
              } else {
                more = 0;
              }
              o.push(b);
            }
            return o;
          }
          function secWasm(secId, body) {
            /* @dqf:L101 [= MESH] */
            return [secId].concat(ulebWasm(body.length), body);
          }
          function strBytesWasm(s) {
            /* @dqf:L107 [= MESH] */
            var a = [s.length];
            for (var i = 0; i < s.length; i++) {
              a.push(s.charCodeAt(i));
            }
            return a;
          }
          function encFnWasm(localDecls, codeArr) {
            /* @dqf:L117 [= MESH] */
            var b = [localDecls.length];
            for (var i = 0; i < localDecls.length; i++) {
              var pair = localDecls[i];
              b = b.concat(ulebWasm(pair[0]), [pair[1]]);
            }
            b = b.concat(codeArr, [11]);
            return ulebWasm(b.length).concat(b);
          }
          function buildWasmALU(frameIn) {
            /* @dqf:L129 [= MESH] */
            if ((!hasHostWebAssembly())) {
              return null;
            }
            var I32 = 127;
            var I64 = 126;
            var VOID_BLK = 64;
            var FUNC_TAG = 96;
            var OP_block = 2;
            var OP_loop = 3;
            var OP_if = 4;
            var OP_else = 5;
            var OP_end = 11;
            var OP_br = 12;
            var OP_br_if = 13;
            var OP_ret = 15;
            var OP_call = 16;
            var OP_get = 32;
            var OP_set = 33;
            var OP_tee = 34;
            var OP_i32_load = 40;
            var OP_i64_load = 41;
            var OP_i64_load32_s = 52;
            var OP_i64_load32_u = 53;
            var OP_i32_store = 54;
            var OP_i64_store = 55;
            var OP_i64_store32 = 62;
            var OP_i32_const = 65;
            var OP_i64_const = 66;
            var OP_i32_eqz = 69;
            var OP_i32_eq = 70;
            var OP_i32_ne = 71;
            var OP_i32_lt_s = 72;
            var OP_i32_le_u = 77;
            var OP_i32_ge_u = 79;
            var OP_i64_eqz = 80;
            var OP_i32_add = 106;
            var OP_i32_sub = 107;
            var OP_i32_mul = 108;
            var OP_i32_and = 113;
            var OP_i32_or = 114;
            var OP_i32_shl = 116;
            var OP_i32_shr_u = 118;
            var OP_i64_add = 124;
            var OP_i64_sub = 125;
            var OP_i64_mul = 126;
            var OP_i64_shl = 134;
            var OP_i64_shr_s = 135;
            var OP_i64_shr_u = 136;
            var OP_i32_wrap_i64 = 167;
            var OP_i64_extend_i32_u = 173;
            var types = secWasm(1, [6, FUNC_TAG, 5, I32, I32, I32, I32, I32, 0, FUNC_TAG, 3, I32, I32, I32, 0, FUNC_TAG, 6, I32, I32, I32, I32, I32, I32, 0, FUNC_TAG, 8, I32, I32, I32, I32, I32, I32, I32, I32, 0, FUNC_TAG, 10, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, 0, FUNC_TAG, 11, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, 0]);
            var funcs = secWasm(3, [12, 0, 1, 0, 0, 2, 2, 3, 0, 0, 4, 3, 5]);
            var mems = secWasm(5, [1, 0, 8]);
            var exps = secWasm(7, [13].concat(strBytesWasm("mem"), [2, 0], strBytesWasm("mulBase"), [0, 0], strBytesWasm("sqrBase"), [0, 1], strBytesWasm("karSqr"), [0, 2], strBytesWasm("karMul"), [0, 3], strBytesWasm("montRedc"), [0, 4], strBytesWasm("montSqr"), [0, 5], strBytesWasm("montMul"), [0, 6], strBytesWasm("modAdd"), [0, 7], strBytesWasm("modSub"), [0, 8], strBytesWasm("montPow"), [0, 9], strBytesWasm("montSqrChain"), [0, 10], strBytesWasm("sl2LucasChain"), [0, 11]));
            var f0 = [OP_get, 1, OP_get, 3, OP_i32_add, OP_set, 7, OP_i32_const, 0, OP_set, 5, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 5, OP_get, 7, OP_i32_ge_u, OP_br_if, 1, OP_get, 4, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_const, 0, OP_i32_store, 2, 0, OP_get, 5, OP_i32_const, 1, OP_i32_add, OP_set, 5, OP_br, 0, OP_end, OP_end, OP_i32_const, 0, OP_set, 5, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 5, OP_get, 1, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_tee, 9, OP_i64_eqz, OP_if, VOID_BLK, OP_else, OP_i64_const, 0, OP_set, 10, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 4, OP_get, 5, OP_get, 6, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 8, OP_get, 8, OP_i64_load32_u, 2, 0, OP_get, 9, OP_get, 2, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_mul, OP_i64_add, OP_get, 10, OP_i64_add, OP_set, 10, OP_get, 8, OP_get, 10, OP_i64_store32, 2, 0, OP_get, 10, OP_i64_const, 32, OP_i64_shr_u, OP_set, 10, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 4, OP_get, 5, OP_get, 3, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 10, OP_i64_store32, 2, 0, OP_end, OP_get, 5, OP_i32_const, 1, OP_i32_add, OP_set, 5, OP_br, 0, OP_end, OP_end];
            var f1 = [OP_get, 1, OP_i32_const, 1, OP_i32_shl, OP_set, 5, OP_i32_const, 0, OP_set, 3, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 3, OP_get, 5, OP_i32_ge_u, OP_br_if, 1, OP_get, 2, OP_get, 3, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_const, 0, OP_i32_store, 2, 0, OP_get, 3, OP_i32_const, 1, OP_i32_add, OP_set, 3, OP_br, 0, OP_end, OP_end, OP_i32_const, 0, OP_set, 3, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 3, OP_get, 1, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 3, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_tee, 7, OP_i64_eqz, OP_if, VOID_BLK, OP_else, OP_i64_const, 0, OP_set, 8, OP_get, 3, OP_i32_const, 1, OP_i32_add, OP_set, 4, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 4, OP_get, 1, OP_i32_ge_u, OP_br_if, 1, OP_get, 2, OP_get, 3, OP_get, 4, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 6, OP_get, 6, OP_i64_load32_u, 2, 0, OP_get, 7, OP_get, 0, OP_get, 4, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_mul, OP_i64_add, OP_get, 8, OP_i64_add, OP_set, 8, OP_get, 6, OP_get, 8, OP_i64_store32, 2, 0, OP_get, 8, OP_i64_const, 32, OP_i64_shr_u, OP_set, 8, OP_get, 4, OP_i32_const, 1, OP_i32_add, OP_set, 4, OP_br, 0, OP_end, OP_end, OP_get, 2, OP_get, 3, OP_get, 1, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 8, OP_i64_store32, 2, 0, OP_end, OP_get, 3, OP_i32_const, 1, OP_i32_add, OP_set, 3, OP_br, 0, OP_end, OP_end, OP_i64_const, 0, OP_set, 8, OP_i32_const, 0, OP_set, 3, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 3, OP_get, 1, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 3, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_set, 7, OP_get, 2, OP_get, 3, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_set, 6, OP_get, 7, OP_get, 7, OP_i64_mul, OP_set, 9, OP_get, 6, OP_i64_load32_u, 2, 0, OP_i64_const, 1, OP_i64_shl, OP_get, 9, OP_i32_wrap_i64, OP_i64_extend_i32_u, OP_i64_add, OP_get, 8, OP_i64_add, OP_set, 8, OP_get, 6, OP_get, 8, OP_i64_store32, 2, 0, OP_get, 8, OP_i64_const, 32, OP_i64_shr_u, OP_set, 8, OP_get, 6, OP_i64_load32_u, 2, 4, OP_i64_const, 1, OP_i64_shl, OP_get, 9, OP_i64_const, 32, OP_i64_shr_u, OP_i64_add, OP_get, 8, OP_i64_add, OP_set, 8, OP_get, 6, OP_get, 8, OP_i64_store32, 2, 4, OP_get, 8, OP_i64_const, 32, OP_i64_shr_u, OP_set, 8, OP_get, 3, OP_i32_const, 1, OP_i32_add, OP_set, 3, OP_br, 0, OP_end, OP_end];
            var f2 = [OP_get, 2, OP_i32_const, 24, OP_i32_le_u, OP_get, 2, OP_i32_const, 1, OP_i32_and, OP_i32_or, OP_if, VOID_BLK, OP_get, 0, OP_get, 2, OP_get, 1, OP_call, 1, OP_ret, OP_end, OP_get, 2, OP_i32_const, 1, OP_i32_shr_u, OP_set, 5, OP_get, 3, OP_set, 8, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 9, OP_get, 3, OP_get, 5, OP_i32_const, 12, OP_i32_mul, OP_i32_add, OP_set, 10, OP_get, 0, OP_get, 1, OP_get, 5, OP_get, 10, OP_i32_const, 0, OP_call, 2, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 1, OP_get, 5, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_get, 5, OP_get, 10, OP_i32_const, 0, OP_call, 2, OP_i32_const, 1, OP_set, 7, OP_get, 5, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_i32_eqz, OP_br_if, 1, OP_get, 6, OP_i32_const, 1, OP_i32_sub, OP_set, 6, OP_get, 0, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_set, 11, OP_get, 0, OP_get, 6, OP_get, 5, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_set, 12, OP_get, 11, OP_get, 12, OP_i32_ne, OP_if, VOID_BLK, OP_get, 11, OP_get, 12, OP_i32_ge_u, OP_set, 7, OP_br, 2, OP_end, OP_br, 0, OP_end, OP_end, OP_get, 7, OP_if, VOID_BLK, OP_get, 0, OP_set, 11, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 12, OP_else, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 11, OP_get, 0, OP_set, 12, OP_end, OP_i64_const, 0, OP_set, 14, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 5, OP_i32_ge_u, OP_br_if, 1, OP_get, 11, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 12, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_sub, OP_get, 14, OP_i64_add, OP_set, 13, OP_get, 8, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 13, OP_i64_store32, 2, 0, OP_get, 13, OP_i64_const, 32, OP_i64_shr_s, OP_set, 14, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 8, OP_get, 9, OP_get, 5, OP_get, 10, OP_i32_const, 0, OP_call, 2, OP_i64_const, 0, OP_set, 14, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 2, OP_i32_ge_u, OP_br_if, 1, OP_get, 1, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 1, OP_get, 6, OP_get, 2, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_add, OP_get, 9, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_sub, OP_get, 14, OP_i64_add, OP_set, 13, OP_get, 9, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 13, OP_i64_store32, 2, 0, OP_get, 13, OP_i64_const, 32, OP_i64_shr_s, OP_set, 14, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_i64_const, 0, OP_set, 13, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 2, OP_i32_ge_u, OP_br_if, 1, OP_get, 1, OP_get, 6, OP_get, 5, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 11, OP_get, 11, OP_i64_load32_u, 2, 0, OP_get, 9, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_add, OP_get, 13, OP_i64_add, OP_set, 13, OP_get, 11, OP_get, 13, OP_i64_store32, 2, 0, OP_get, 13, OP_i64_const, 32, OP_i64_shr_u, OP_set, 13, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 13, OP_get, 14, OP_i64_add, OP_set, 13, OP_get, 5, OP_get, 2, OP_i32_add, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 13, OP_i64_eqz, OP_br_if, 1, OP_get, 6, OP_get, 2, OP_i32_const, 1, OP_i32_shl, OP_i32_ge_u, OP_br_if, 1, OP_get, 1, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 11, OP_get, 11, OP_i64_load32_u, 2, 0, OP_get, 13, OP_i64_add, OP_set, 13, OP_get, 11, OP_get, 13, OP_i64_store32, 2, 0, OP_get, 13, OP_i64_const, 32, OP_i64_shr_u, OP_set, 13, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end];
            var f3 = [OP_get, 3, OP_i32_const, 24, OP_i32_le_u, OP_get, 3, OP_i32_const, 1, OP_i32_and, OP_i32_or, OP_if, VOID_BLK, OP_get, 0, OP_get, 3, OP_get, 1, OP_get, 3, OP_get, 2, OP_call, 0, OP_ret, OP_end, OP_get, 3, OP_i32_const, 1, OP_i32_shr_u, OP_set, 5, OP_get, 4, OP_set, 9, OP_get, 4, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 10, OP_get, 4, OP_get, 5, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_set, 11, OP_get, 4, OP_get, 5, OP_i32_const, 4, OP_i32_shl, OP_i32_add, OP_set, 12, OP_get, 0, OP_get, 1, OP_get, 2, OP_get, 5, OP_get, 12, OP_call, 3, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 1, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 2, OP_get, 5, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_get, 5, OP_get, 12, OP_call, 3, OP_i32_const, 1, OP_set, 7, OP_get, 5, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_i32_eqz, OP_br_if, 1, OP_get, 6, OP_i32_const, 1, OP_i32_sub, OP_set, 6, OP_get, 0, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_set, 13, OP_get, 0, OP_get, 6, OP_get, 5, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_set, 14, OP_get, 13, OP_get, 14, OP_i32_ne, OP_if, VOID_BLK, OP_get, 13, OP_get, 14, OP_i32_ge_u, OP_set, 7, OP_br, 2, OP_end, OP_br, 0, OP_end, OP_end, OP_get, 7, OP_if, VOID_BLK, OP_get, 0, OP_set, 13, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 14, OP_else, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 13, OP_get, 0, OP_set, 14, OP_end, OP_i64_const, 0, OP_set, 16, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 5, OP_i32_ge_u, OP_br_if, 1, OP_get, 13, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 14, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_sub, OP_get, 16, OP_i64_add, OP_set, 15, OP_get, 9, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 15, OP_i64_store32, 2, 0, OP_get, 15, OP_i64_const, 32, OP_i64_shr_s, OP_set, 16, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_i32_const, 1, OP_set, 8, OP_get, 5, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_i32_eqz, OP_br_if, 1, OP_get, 6, OP_i32_const, 1, OP_i32_sub, OP_set, 6, OP_get, 1, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_set, 13, OP_get, 1, OP_get, 6, OP_get, 5, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_set, 14, OP_get, 13, OP_get, 14, OP_i32_ne, OP_if, VOID_BLK, OP_get, 13, OP_get, 14, OP_i32_ge_u, OP_set, 8, OP_br, 2, OP_end, OP_br, 0, OP_end, OP_end, OP_get, 8, OP_if, VOID_BLK, OP_get, 1, OP_set, 13, OP_get, 1, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 14, OP_else, OP_get, 1, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 13, OP_get, 1, OP_set, 14, OP_end, OP_i64_const, 0, OP_set, 16, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 5, OP_i32_ge_u, OP_br_if, 1, OP_get, 13, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 14, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_sub, OP_get, 16, OP_i64_add, OP_set, 15, OP_get, 10, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 15, OP_i64_store32, 2, 0, OP_get, 15, OP_i64_const, 32, OP_i64_shr_s, OP_set, 16, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 9, OP_get, 10, OP_get, 11, OP_get, 5, OP_get, 12, OP_call, 3, OP_i64_const, 0, OP_set, 16, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 2, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 2, OP_get, 6, OP_get, 3, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_add, OP_set, 15, OP_get, 7, OP_get, 8, OP_i32_eq, OP_if, I64, OP_get, 15, OP_get, 11, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_sub, OP_else, OP_get, 15, OP_get, 11, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_add, OP_end, OP_get, 16, OP_i64_add, OP_set, 15, OP_get, 11, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 15, OP_i64_store32, 2, 0, OP_get, 15, OP_i64_const, 32, OP_i64_shr_s, OP_set, 16, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_i64_const, 0, OP_set, 15, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 2, OP_get, 6, OP_get, 5, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 13, OP_get, 13, OP_i64_load32_u, 2, 0, OP_get, 11, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_add, OP_get, 15, OP_i64_add, OP_set, 15, OP_get, 13, OP_get, 15, OP_i64_store32, 2, 0, OP_get, 15, OP_i64_const, 32, OP_i64_shr_u, OP_set, 15, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 15, OP_get, 16, OP_i64_add, OP_set, 15, OP_get, 5, OP_get, 3, OP_i32_add, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 15, OP_i64_eqz, OP_br_if, 1, OP_get, 6, OP_get, 3, OP_i32_const, 1, OP_i32_shl, OP_i32_ge_u, OP_br_if, 1, OP_get, 2, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 13, OP_get, 13, OP_i64_load32_u, 2, 0, OP_get, 15, OP_i64_add, OP_set, 15, OP_get, 13, OP_get, 15, OP_i64_store32, 2, 0, OP_get, 15, OP_i64_const, 32, OP_i64_shr_u, OP_set, 15, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end];
            var f4 = [OP_get, 4, OP_i64_extend_i32_u, OP_set, 14, OP_get, 0, OP_get, 3, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_i64_const, 0, OP_i64_store, 2, 0, OP_get, 1, OP_get, 3, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_tee, 11, OP_i32_load, 2, 0, OP_tee, 10, OP_i32_const, 0, OP_i32_ne, OP_get, 5, OP_i32_const, 0, OP_i32_ne, OP_i32_and, OP_if, VOID_BLK, OP_get, 11, OP_i32_const, 4, OP_i32_add, OP_set, 11, OP_get, 3, OP_i32_const, 1, OP_i32_shl, OP_set, 9, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 9, OP_i32_ge_u, OP_br_if, 1, OP_get, 5, OP_get, 6, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_get, 0, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_store, 2, 0, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 5, OP_get, 9, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_i64_const, 0, OP_i64_store, 2, 0, OP_get, 5, OP_get, 9, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_i64_const, 0, OP_i64_store, 2, 8, OP_i64_const, 0, OP_set, 13, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 5, OP_get, 6, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_i64_load, 2, 0, OP_get, 13, OP_i64_add, OP_set, 15, OP_get, 15, OP_i64_const, 32, OP_i64_shr_s, OP_set, 13, OP_get, 15, OP_i32_wrap_i64, OP_i64_extend_i32_u, OP_set, 15, OP_get, 15, OP_get, 14, OP_i64_mul, OP_i32_wrap_i64, OP_i64_extend_i32_u, OP_tee, 12, OP_i64_eqz, OP_if, VOID_BLK, OP_else, OP_get, 13, OP_get, 15, OP_get, 12, OP_get, 11, OP_i64_load32_s, 2, 4, OP_i64_mul, OP_i64_add, OP_i64_const, 32, OP_i64_shr_s, OP_i64_add, OP_set, 13, OP_i32_const, 1, OP_set, 7, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 7, OP_get, 10, OP_i32_ge_u, OP_br_if, 1, OP_get, 11, OP_get, 7, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_set, 8, OP_get, 12, OP_get, 8, OP_i64_load32_s, 2, 4, OP_i64_mul, OP_set, 15, OP_get, 5, OP_get, 6, OP_get, 8, OP_i32_load, 2, 0, OP_i32_add, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_set, 8, OP_get, 8, OP_get, 8, OP_i64_load, 2, 0, OP_get, 15, OP_i32_wrap_i64, OP_i64_extend_i32_u, OP_i64_add, OP_i64_store, 2, 0, OP_get, 8, OP_get, 8, OP_i64_load, 2, 8, OP_get, 15, OP_i64_const, 32, OP_i64_shr_s, OP_i64_add, OP_i64_store, 2, 8, OP_get, 7, OP_i32_const, 1, OP_i32_add, OP_set, 7, OP_br, 0, OP_end, OP_end, OP_end, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 3, OP_set, 6, OP_get, 9, OP_i32_const, 1, OP_i32_add, OP_set, 9, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 9, OP_i32_ge_u, OP_br_if, 1, OP_get, 5, OP_get, 6, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_i64_load, 2, 0, OP_get, 13, OP_i64_add, OP_set, 15, OP_get, 0, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 15, OP_i64_store32, 2, 0, OP_get, 15, OP_i64_const, 32, OP_i64_shr_s, OP_set, 13, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_else, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 14, OP_i64_mul, OP_i32_wrap_i64, OP_i64_extend_i32_u, OP_set, 12, OP_i64_const, 0, OP_set, 13, OP_i32_const, 0, OP_set, 7, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 7, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 6, OP_get, 7, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 8, OP_get, 8, OP_i64_load32_u, 2, 0, OP_get, 12, OP_get, 1, OP_get, 7, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_mul, OP_i64_add, OP_get, 13, OP_i64_add, OP_set, 13, OP_get, 8, OP_get, 13, OP_i64_store32, 2, 0, OP_get, 13, OP_i64_const, 32, OP_i64_shr_u, OP_set, 13, OP_get, 7, OP_i32_const, 1, OP_i32_add, OP_set, 7, OP_br, 0, OP_end, OP_end, OP_get, 6, OP_get, 3, OP_i32_add, OP_set, 7, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 13, OP_i64_eqz, OP_br_if, 1, OP_get, 0, OP_get, 7, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_set, 8, OP_get, 8, OP_i64_load32_u, 2, 0, OP_get, 13, OP_i64_add, OP_set, 13, OP_get, 8, OP_get, 13, OP_i64_store32, 2, 0, OP_get, 13, OP_i64_const, 32, OP_i64_shr_u, OP_set, 13, OP_get, 7, OP_i32_const, 1, OP_i32_add, OP_set, 7, OP_br, 0, OP_end, OP_end, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_end, OP_get, 0, OP_get, 3, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_const, 0, OP_i32_ne, OP_set, 9, OP_get, 9, OP_i32_eqz, OP_if, VOID_BLK, OP_i32_const, 1, OP_set, 9, OP_get, 3, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_i32_eqz, OP_br_if, 1, OP_get, 6, OP_i32_const, 1, OP_i32_sub, OP_set, 6, OP_get, 0, OP_get, 6, OP_get, 3, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_set, 7, OP_get, 1, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_set, 8, OP_get, 7, OP_get, 8, OP_i32_ne, OP_if, VOID_BLK, OP_get, 7, OP_get, 8, OP_i32_ge_u, OP_set, 9, OP_br, 2, OP_end, OP_br, 0, OP_end, OP_end, OP_end, OP_get, 9, OP_if, VOID_BLK, OP_i64_const, 0, OP_set, 13, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 6, OP_get, 3, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 1, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_sub, OP_get, 13, OP_i64_add, OP_set, 13, OP_get, 2, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 13, OP_i64_store32, 2, 0, OP_get, 13, OP_i64_const, 32, OP_i64_shr_s, OP_set, 13, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_else, OP_i32_const, 0, OP_set, 6, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 2, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 0, OP_get, 6, OP_get, 3, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_store, 2, 0, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_end];
            var f5 = [OP_get, 5, OP_get, 3, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_i32_const, 32, OP_i32_add, OP_set, 6, OP_get, 0, OP_get, 5, OP_get, 3, OP_get, 6, OP_i32_const, 0, OP_call, 2, OP_get, 5, OP_get, 1, OP_get, 2, OP_get, 3, OP_get, 4, OP_get, 6, OP_call, 4];
            var f6 = [OP_get, 6, OP_get, 4, OP_i32_const, 3, OP_i32_shl, OP_i32_add, OP_i32_const, 32, OP_i32_add, OP_set, 8, OP_get, 0, OP_get, 1, OP_get, 6, OP_get, 4, OP_get, 8, OP_call, 3, OP_get, 6, OP_get, 2, OP_get, 3, OP_get, 4, OP_get, 5, OP_get, 8, OP_call, 4];
            var f7 = [OP_i64_const, 0, OP_set, 7, OP_i32_const, 0, OP_set, 5, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 5, OP_get, 4, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 1, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_add, OP_get, 7, OP_i64_add, OP_set, 7, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 7, OP_i64_store32, 2, 0, OP_get, 7, OP_i64_const, 32, OP_i64_shr_u, OP_set, 7, OP_get, 5, OP_i32_const, 1, OP_i32_add, OP_set, 5, OP_br, 0, OP_end, OP_end, OP_get, 7, OP_i32_wrap_i64, OP_set, 6, OP_get, 6, OP_i32_eqz, OP_if, VOID_BLK, OP_i32_const, 1, OP_set, 6, OP_get, 4, OP_set, 5, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 5, OP_i32_eqz, OP_br_if, 1, OP_get, 5, OP_i32_const, 1, OP_i32_sub, OP_set, 5, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_get, 2, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_ne, OP_if, VOID_BLK, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_get, 2, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_ge_u, OP_set, 6, OP_br, 2, OP_end, OP_br, 0, OP_end, OP_end, OP_end, OP_get, 6, OP_if, VOID_BLK, OP_i64_const, 0, OP_set, 7, OP_i32_const, 0, OP_set, 5, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 5, OP_get, 4, OP_i32_ge_u, OP_br_if, 1, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 2, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_sub, OP_get, 7, OP_i64_add, OP_set, 7, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 7, OP_i64_store32, 2, 0, OP_get, 7, OP_i64_const, 32, OP_i64_shr_s, OP_set, 7, OP_get, 5, OP_i32_const, 1, OP_i32_add, OP_set, 5, OP_br, 0, OP_end, OP_end, OP_end];
            var f8 = [OP_i64_const, 0, OP_set, 6, OP_i32_const, 0, OP_set, 5, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 5, OP_get, 4, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 1, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_sub, OP_get, 6, OP_i64_add, OP_set, 6, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 6, OP_i64_store32, 2, 0, OP_get, 6, OP_i64_const, 32, OP_i64_shr_s, OP_set, 6, OP_get, 5, OP_i32_const, 1, OP_i32_add, OP_set, 5, OP_br, 0, OP_end, OP_end, OP_get, 6, OP_i32_wrap_i64, OP_i32_const, 0, OP_i32_lt_s, OP_if, VOID_BLK, OP_i64_const, 0, OP_set, 6, OP_i32_const, 0, OP_set, 5, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 5, OP_get, 4, OP_i32_ge_u, OP_br_if, 1, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_get, 2, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_u, 2, 0, OP_i64_add, OP_get, 6, OP_i64_add, OP_set, 6, OP_get, 3, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 6, OP_i64_store32, 2, 0, OP_get, 6, OP_i64_const, 32, OP_i64_shr_u, OP_set, 6, OP_get, 5, OP_i32_const, 1, OP_i32_add, OP_set, 5, OP_br, 0, OP_end, OP_end, OP_end];
            var f9 = [OP_get, 2, OP_set, 10, OP_get, 3, OP_set, 11, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 11, OP_i32_const, 0, OP_i32_le_u, OP_br_if, 1, OP_get, 5, OP_get, 4, OP_get, 5, OP_get, 6, OP_get, 7, OP_get, 8, OP_call, 5, OP_get, 1, OP_get, 10, OP_i32_const, 5, OP_i32_shr_u, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_get, 10, OP_i32_const, 31, OP_i32_and, OP_i32_shr_u, OP_i32_const, 1, OP_i32_and, OP_if, VOID_BLK, OP_get, 0, OP_i32_eqz, OP_if, VOID_BLK, OP_get, 5, OP_get, 5, OP_get, 4, OP_get, 5, OP_get, 6, OP_call, 7, OP_else, OP_get, 5, OP_get, 0, OP_get, 4, OP_get, 5, OP_get, 6, OP_get, 7, OP_get, 8, OP_i32_const, 0, OP_call, 6, OP_end, OP_end, OP_get, 10, OP_i32_const, 1, OP_i32_sub, OP_set, 10, OP_get, 11, OP_i32_const, 1, OP_i32_sub, OP_set, 11, OP_br, 0, OP_end, OP_end];
            var f10 = [OP_i32_const, 0, OP_set, 8, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 8, OP_get, 3, OP_i32_ge_u, OP_br_if, 1, OP_get, 1, OP_i32_const, 0, OP_i32_ne, OP_if, VOID_BLK, OP_get, 8, OP_i32_const, 2, OP_i32_add, OP_get, 3, OP_i32_ge_u, OP_if, VOID_BLK, OP_i32_const, 0, OP_set, 9, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 9, OP_get, 5, OP_i32_ge_u, OP_br_if, 1, OP_get, 2, OP_get, 9, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 1, OP_get, 9, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_store, 2, 0, OP_get, 1, OP_get, 9, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 0, OP_get, 9, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_store, 2, 0, OP_get, 9, OP_i32_const, 1, OP_i32_add, OP_set, 9, OP_br, 0, OP_end, OP_end, OP_end, OP_end, OP_get, 0, OP_get, 4, OP_get, 0, OP_get, 5, OP_get, 6, OP_get, 7, OP_call, 5, OP_get, 8, OP_i32_const, 1, OP_i32_add, OP_set, 8, OP_br, 0, OP_end, OP_end];
            var f11 = [OP_get, 10, OP_set, 13, OP_get, 10, OP_get, 8, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_const, 16, OP_i32_add, OP_set, 14, OP_get, 5, OP_set, 11, OP_get, 6, OP_set, 12, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 12, OP_i32_const, 0, OP_i32_le_u, OP_br_if, 1, OP_get, 0, OP_get, 1, OP_get, 7, OP_get, 13, OP_get, 8, OP_get, 9, OP_get, 14, OP_i32_const, 0, OP_call, 6, OP_get, 13, OP_get, 2, OP_get, 7, OP_get, 13, OP_get, 8, OP_call, 8, OP_get, 4, OP_get, 11, OP_i32_const, 5, OP_i32_shr_u, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_get, 11, OP_i32_const, 31, OP_i32_and, OP_i32_shr_u, OP_i32_const, 1, OP_i32_and, OP_if, VOID_BLK, OP_get, 1, OP_get, 7, OP_get, 1, OP_get, 8, OP_get, 9, OP_get, 14, OP_call, 5, OP_get, 1, OP_get, 3, OP_get, 7, OP_get, 1, OP_get, 8, OP_call, 8, OP_i32_const, 0, OP_set, 15, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 15, OP_get, 8, OP_i32_ge_u, OP_br_if, 1, OP_get, 0, OP_get, 15, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 13, OP_get, 15, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_store, 2, 0, OP_get, 15, OP_i32_const, 1, OP_i32_add, OP_set, 15, OP_br, 0, OP_end, OP_end, OP_else, OP_get, 0, OP_get, 7, OP_get, 0, OP_get, 8, OP_get, 9, OP_get, 14, OP_call, 5, OP_get, 0, OP_get, 3, OP_get, 7, OP_get, 0, OP_get, 8, OP_call, 8, OP_i32_const, 0, OP_set, 15, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 15, OP_get, 8, OP_i32_ge_u, OP_br_if, 1, OP_get, 1, OP_get, 15, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 13, OP_get, 15, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_store, 2, 0, OP_get, 15, OP_i32_const, 1, OP_i32_add, OP_set, 15, OP_br, 0, OP_end, OP_end, OP_end, OP_get, 11, OP_i32_const, 1, OP_i32_sub, OP_set, 11, OP_get, 12, OP_i32_const, 1, OP_i32_sub, OP_set, 12, OP_br, 0, OP_end, OP_end];
            var code = secWasm(10, [12].concat(encFnWasm([[4, I32], [2, I64]], f0), encFnWasm([[4, I32], [3, I64]], f1), encFnWasm([[8, I32], [2, I64]], f2), encFnWasm([[10, I32], [2, I64]], f3), encFnWasm([[6, I32], [4, I64]], f4), encFnWasm([[1, I32]], f5), encFnWasm([[1, I32]], f6), encFnWasm([[2, I32], [1, I64]], f7), encFnWasm([[1, I32], [1, I64]], f8), encFnWasm([[2, I32]], f9), encFnWasm([[2, I32]], f10), encFnWasm([[5, I32]], f11)));
            var bytes = Uint8Array.from([0, 97, 115, 109, 1, 0, 0, 0].concat(types, funcs, mems, exps, code));
            return instantiateWasmAluBytes(bytes);
          }
          function modPowSafe53(base, exp, mod) {
            /* @dqf:L758 [= MESH] */
            var res = 1;
            var b = euclidModV3(base, mod);
            var e = exp;
            var _wbCap_2 = 64, _wbCnt_2 = 0;
            while ((e > 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              if (((e & 1) !== 0)) {
                res = euclidModV3((res * b), mod);
              }
              e = cleanZero(Math.trunc((e) / 2));
              if ((e > 0)) {
                b = euclidModV3((b * b), mod);
              }
            }
            return res;
          }
          function modInvNum(a, m) {
            /* @dqf:L776 [= MESH] */
            var t = 0;
            var nt = 1;
            var r = m;
            var nr = euclidModV3(a, m);
            var _wbCap_3 = 128, _wbCnt_3 = 0;
            while ((nr !== 0)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              var q = truncDivV3(r, nr);
              var tt = (t - (q * nt));
              t = nt;
              nt = tt;
              var tr = (r - (q * nr));
              r = nr;
              nr = tr;
            }
            if ((r > 1)) {
              throw new Error("Non-invertible");
            }
            return ((t < 0) ? (t + m) : t);
          }
          function nttTransform(a, n, mod, gPrim, invert) {
            /* @dqf:L798 [= MESH] */
            var j = 0;
            for (var i = 1; i < n; i++) {
              var bit = (((n) >>> 0) >>> (1));
              var _wbCap_4 = 32, _wbCnt_4 = 0;
              while (((j & bit) !== 0)) {
                if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                j = (j ^ bit);
                bit = (((bit) >>> 0) >>> (1));
              }
              j = (j ^ bit);
              if ((i < j)) {
                var t = a[i];
                a[i] = a[j];
                a[j] = t;
              }
            }
            var rootOrder = (mod - 1);
            var len = 2;
            var _wbCap_5 = 32, _wbCnt_5 = 0;
            while ((len <= n)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              var wlen = modPowSafe53(gPrim, truncDivV3(rootOrder, len), mod);
              if (invert) {
                wlen = modInvNum(wlen, mod);
              }
              var half = (((len) >>> 0) >>> (1));
              for (var i2 = 0; i2 < n; i2 += len) {
                var w = 1;
                for (var j2 = 0; j2 < half; j2++) {
                  var u = a[(i2 + j2)];
                  var v = ((a[((i2 + j2) + half)] * w) % mod);
                  var s = (u + v);
                  if ((s >= mod)) {
                    s = (s - mod);
                  }
                  var d = (u - v);
                  if ((d < 0)) {
                    d = (d + mod);
                  }
                  a[(i2 + j2)] = s;
                  a[((i2 + j2) + half)] = d;
                  w = ((w * wlen) % mod);
                }
              }
              len = (len * 2);
            }
            if (invert) {
              var nInv = modInvNum(n, mod);
              for (var k = 0; k < n; k++) {
                a[k] = ((a[k] * nInv) % mod);
              }
            }
          }
          function prothNttMulU32(a32, b32) {
            /* @dqf:L851 [= MESH] */
            var isSqr = (a32 === b32);
            var la16 = (a32.length * 2);
            var lb16 = (b32.length * 2);
            var tot16 = (la16 + lb16);
            var n = 1;
            var _wbCap_6 = 32, _wbCnt_6 = 0;
            while ((n < tot16)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              n = (n * 2);
            }
            var A0 = new Uint32Array(n);
            var A1 = new Uint32Array(n);
            var A2 = new Uint32Array(n);
            for (var i = 0; i < a32.length; i++) {
              var w = ((a32[i]) >>> 0);
              var lo = (w & 65535);
              var hi = (((w) >>> 0) >>> (16));
              A0[(2 * i)] = lo;
              A0[((2 * i) + 1)] = hi;
              A1[(2 * i)] = lo;
              A1[((2 * i) + 1)] = hi;
              A2[(2 * i)] = lo;
              A2[((2 * i) + 1)] = hi;
            }
            nttTransform(A0, n, NTT_P0, NTT_G0, false);
            nttTransform(A1, n, NTT_P1, NTT_G1, false);
            nttTransform(A2, n, NTT_P2, NTT_G2, false);
            if (isSqr) {
              for (var k = 0; k < n; k++) {
                A0[k] = ((A0[k] * A0[k]) % NTT_P0);
                A1[k] = ((A1[k] * A1[k]) % NTT_P1);
                A2[k] = ((A2[k] * A2[k]) % NTT_P2);
              }
            } else {
              var B0 = new Uint32Array(n);
              var B1 = new Uint32Array(n);
              var B2 = new Uint32Array(n);
              for (var j = 0; j < b32.length; j++) {
                var wb = ((b32[j]) >>> 0);
                var lob = (wb & 65535);
                var hib = (((wb) >>> 0) >>> (16));
                B0[(2 * j)] = lob;
                B0[((2 * j) + 1)] = hib;
                B1[(2 * j)] = lob;
                B1[((2 * j) + 1)] = hib;
                B2[(2 * j)] = lob;
                B2[((2 * j) + 1)] = hib;
              }
              nttTransform(B0, n, NTT_P0, NTT_G0, false);
              nttTransform(B1, n, NTT_P1, NTT_G1, false);
              nttTransform(B2, n, NTT_P2, NTT_G2, false);
              for (var m = 0; m < n; m++) {
                A0[m] = ((A0[m] * B0[m]) % NTT_P0);
                A1[m] = ((A1[m] * B1[m]) % NTT_P1);
                A2[m] = ((A2[m] * B2[m]) % NTT_P2);
              }
            }
            nttTransform(A0, n, NTT_P0, NTT_G0, true);
            nttTransform(A1, n, NTT_P1, NTT_G1, true);
            nttTransform(A2, n, NTT_P2, NTT_G2, true);
            var out16 = new Uint16Array((tot16 + 4));
            var c0 = 0;
            var c1 = 0;
            var c2 = 0;
            for (var p = 0; p < tot16; p++) {
              var r0 = A0[p];
              var r1 = A1[p];
              var r2 = A2[p];
              var x1 = (((((r1 - r0) + NTT_P1) % NTT_P1) * NTT_INV01) % NTT_P1);
              var v01 = (r0 + (x1 * NTT_P0));
              var v01Mod2 = (v01 % NTT_P2);
              var x2 = (((((r2 - v01Mod2) + NTT_P2) % NTT_P2) * NTT_INV01_2) % NTT_P2);
              var vLo = (v01 & 65535);
              var vMid = (cleanZero(Math.trunc((v01) / 65536)) & 65535);
              var vHi = cleanZero(Math.trunc((v01) / 4294967296));
              var s0 = ((vLo + (x2 * NTT_P01_LO)) + c0);
              out16[p] = (s0 & 65535);
              var s1 = (((vMid + (x2 * NTT_P01_MID)) + c1) + cleanZero(Math.trunc((s0) / 65536)));
              c0 = (s1 & 65535);
              var s2 = (((vHi + (x2 * NTT_P01_HI)) + c2) + cleanZero(Math.trunc((s1) / 65536)));
              c1 = (s2 & 65535);
              c2 = cleanZero(Math.trunc((s2) / 65536));
            }
            var n32 = ((((tot16 + 1)) >>> 0) >>> (1));
            var res32 = new Uint32Array(n32);
            for (var u = 0; u < n32; u++) {
              res32[u] = ((((((out16[((2 * u) + 1)]) | 0) << (16)) | out16[(2 * u)])) >>> 0);
            }
            var rl = res32.length;
            var _wbCap_7 = (rl + 1), _wbCnt_7 = 0;
            while (((rl > 0) && (res32[(rl - 1)] === 0))) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              rl = (rl - 1);
            }
            return ((rl === res32.length) ? res32 : res32.slice(0, rl));
          }
          function trimU32(a) {
            /* @dqf:L951 [= MESH] */
            var n = a.length;
            var _wbCap_8 = (n + 1), _wbCnt_8 = 0;
            while (((n > 0) && (a[(n - 1)] === 0))) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              n = (n - 1);
            }
            return ((n === 0) ? EMPTY_U32 : ((n === a.length) ? a : a.slice(0, n)));
          }
          function ZInt(sign, limbs) {
            /* @dqf:L961 [= MESH] */
            var d = trimU32(limbs);
            var me = (this);
            me.s = ((d.length === 0) ? 0 : ((sign < 0) ? (-1) : 1));
            me.d = d;
          }
          function fromNum(n) {
            /* @dqf:L970 [= MESH] */
            var raw = cleanZero(Math.trunc((Number(n) || 0)));
            if ((raw === 0)) {
              return Z0;
            }
            var sg = ((raw < 0) ? (-1) : 1);
            var v = ((sg < 0) ? (-raw) : raw);
            if ((((sg === 1) && (v <= 128)) && (((v) | 0) === v))) {
              return SMALL_Z[v];
            }
            var lo = (((v % TWO32)) >>> 0);
            var hi = ((truncDivV3(v, TWO32)) >>> 0);
            if ((hi === 0)) {
              var d1 = new Uint32Array(1);
              d1[0] = lo;
              return new (ZInt)(sg, d1);
            }
            var d2 = new Uint32Array(2);
            d2[0] = lo;
            d2[1] = hi;
            return new (ZInt)(sg, d2);
          }
          function cmpMag(a, b) {
            /* @dqf:L995 [= MESH] */
            var la = a.length;
            var lb = b.length;
            if ((la !== lb)) {
              return ((la < lb) ? (-1) : 1);
            }
            for (var i = (la - 1); i >= 0; i--) {
              if ((a[i] !== b[i])) {
                return ((((a[i]) >>> 0) < ((b[i]) >>> 0)) ? (-1) : 1);
              }
            }
            return 0;
          }
          function addMag(aIn, bIn) {
            /* @dqf:L1011 [= MESH] */
            var a = aIn;
            var b = bIn;
            if ((a.length < b.length)) {
              var t = a;
              a = b;
              b = t;
            }
            var la = a.length;
            var lb = b.length;
            if ((lb === 0)) {
              return a;
            }
            var out = new Uint32Array((la + 1));
            var c = 0;
            for (var i = 0; i < lb; i++) {
              var s = ((((a[i]) >>> 0) + ((b[i]) >>> 0)) + c);
              out[i] = ((s) >>> 0);
              c = ((s >= TWO32) ? 1 : 0);
            }
            for (var i2 = lb; i2 < la; i2++) {
              var s2 = (((a[i2]) >>> 0) + c);
              out[i2] = ((s2) >>> 0);
              c = ((s2 >= TWO32) ? 1 : 0);
            }
            out[la] = c;
            return trimU32(out);
          }
          function subMag(a, b) {
            /* @dqf:L1042 [= MESH] */
            var la = a.length;
            var lb = b.length;
            var out = new Uint32Array(la);
            var bor = 0;
            for (var i = 0; i < lb; i++) {
              var d = ((((a[i]) >>> 0) - ((b[i]) >>> 0)) - bor);
              if ((d < 0)) {
                d = (d + TWO32);
                bor = 1;
              } else {
                bor = 0;
              }
              out[i] = ((d) >>> 0);
            }
            for (var i2 = lb; i2 < la; i2++) {
              var d2 = (((a[i2]) >>> 0) - bor);
              if ((d2 < 0)) {
                d2 = (d2 + TWO32);
                bor = 1;
              } else {
                bor = 0;
              }
              out[i2] = ((d2) >>> 0);
            }
            return trimU32(out);
          }
          function mulMagSmall(a, mIn) {
            /* @dqf:L1072 [= MESH] */
            var m = ((mIn) >>> 0);
            if (((m === 0) || (a.length === 0))) {
              return EMPTY_U32;
            }
            if ((m === 1)) {
              return a;
            }
            var mLo = (m & 65535);
            var mHi = (((m) >>> 0) >>> (16));
            var out = new Uint32Array((a.length + 1));
            var carry = 0;
            for (var i = 0; i < a.length; i++) {
              var w = ((a[i]) >>> 0);
              var wLo = (w & 65535);
              var wHi = (((w) >>> 0) >>> (16));
              var p0 = (wLo * mLo);
              var p1 = ((wLo * mHi) + (wHi * mLo));
              var p2 = (wHi * mHi);
              var lo = ((p0 + ((p1 % TWO16) * TWO16)) + carry);
              out[i] = ((lo) >>> 0);
              carry = ((truncDivV3(lo, TWO32) + p2) + truncDivV3(p1, TWO16));
            }
            out[a.length] = ((carry) >>> 0);
            return trimU32(out);
          }
          function karPadLen(rawL) {
            /* @dqf:L1101 [= MESH] */
            if ((rawL <= 24)) {
              return rawL;
            }
            var align = 2;
            var cap = 48;
            var _wbCap_9 = 32, _wbCnt_9 = 0;
            while ((rawL > cap)) {
              if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
              align = (align * 2);
              cap = (cap * 2);
            }
            return (floorDivPosV3(((rawL + align) - 1), align) * align);
          }
          function mulMag(a, b) {
            /* @dqf:L1116 [= MESH] */
            var la = a.length;
            var lb = b.length;
            if (((la === 0) || (lb === 0))) {
              return EMPTY_U32;
            }
            if ((la === 1)) {
              return mulMagSmall(b, a[0]);
            }
            if ((lb === 1)) {
              return mulMagSmall(a, b[0]);
            }
            if (((la + lb) > 2048)) {
              return prothNttMulU32(a, b);
            }
            if ((WASM && ((la + lb) <= 8192))) {
              var u = WASM.u32;
              var ex = WASM.exports;
              var mx = ((la > lb) ? la : lb);
              var mn = ((la < lb) ? la : lb);
              if (((mx > 24) && ((mn * 2) >= mx))) {
                var L = karPadLen(mx);
                u.fill(0, 0, (2 * L));
                u.set(a, 0);
                u.set(b, L);
                var outOff = (2 * L);
                var scrOff = ((4 * L) + 16);
                ex.karMul(0, (L * 4), (outOff * 4), L, (scrOff * 4));
                return trimU32(u.slice(outOff, ((outOff + la) + lb)));
              }
              u.set(a, 0);
              u.set(b, la);
              var outO = (la + lb);
              ex.mulBase(0, la, (la * 4), lb, (outO * 4));
              return trimU32(u.slice(outO, ((outO + la) + lb)));
            }
            var out = new Uint32Array((la + lb));
            for (var i = 0; i < la; i++) {
              var ai = ((a[i]) >>> 0);
              var aLo = (ai & 65535);
              var aHi = (((ai) >>> 0) >>> (16));
              var c = 0;
              for (var j = 0; j < lb; j++) {
                var bj = ((b[j]) >>> 0);
                var bLo = (bj & 65535);
                var bHi = (((bj) >>> 0) >>> (16));
                var p0 = (aLo * bLo);
                var p1a = (aLo * bHi);
                var p1b = (aHi * bLo);
                var p2 = (aHi * bHi);
                var ex0 = ((out[(i + j)]) >>> 0);
                var lo16 = (((p0 & 65535) + (ex0 & 65535)) + (c & 65535));
                var mid16 = ((((((((p0) >>> 0) >>> (16)) + (p1a & 65535)) + (p1b & 65535)) + (((ex0) >>> 0) >>> (16))) + (((c) >>> 0) >>> (16))) + (((lo16) >>> 0) >>> (16)));
                out[(i + j)] = (((((((mid16 & 65535)) | 0) << (16)) | (lo16 & 65535))) >>> 0);
                c = (((p2 + (((p1a) >>> 0) >>> (16))) + (((p1b) >>> 0) >>> (16))) + (((mid16) >>> 0) >>> (16)));
              }
              out[(i + lb)] = ((c) >>> 0);
            }
            return trimU32(out);
          }
          function sqrMag(a) {
            /* @dqf:L1179 [= MESH] */
            var la = a.length;
            if ((la === 0)) {
              return EMPTY_U32;
            }
            if ((la === 1)) {
              return mulMagSmall(a, a[0]);
            }
            if ((la > 1024)) {
              return prothNttMulU32(a, a);
            }
            if ((WASM && (la <= 4096))) {
              var u = WASM.u32;
              var ex = WASM.exports;
              var L = karPadLen(la);
              if ((L > la)) {
                u.fill(0, la, L);
              }
              u.set(a, 0);
              var outOff = (L + 4);
              var scrOff = ((3 * L) + 16);
              ex.karSqr(0, (outOff * 4), L, (scrOff * 4), 0);
              return trimU32(u.slice(outOff, (outOff + (2 * la))));
            }
            return mulMag(a, a);
          }
          function shlMag(a, bits) {
            /* @dqf:L1208 [= MESH] */
            if (((a.length === 0) || (bits <= 0))) {
              return a;
            }
            var w = (((bits) >>> 0) >>> (5));
            var r = (bits & 31);
            var la = a.length;
            var out = new Uint32Array(((la + w) + ((r !== 0) ? 1 : 0)));
            if ((r === 0)) {
              out.set(a, w);
              return trimU32(out);
            }
            var c = 0;
            for (var i = 0; i < la; i++) {
              var v = ((a[i]) >>> 0);
              out[(i + w)] = ((((((v) | 0) << (r)) | c)) >>> 0);
              c = (((v) >>> 0) >>> ((32 - r)));
            }
            out[(la + w)] = ((c) >>> 0);
            return trimU32(out);
          }
          function shrMag(a, bits) {
            /* @dqf:L1232 [= MESH] */
            if (((a.length === 0) || (bits <= 0))) {
              return a;
            }
            var w = (((bits) >>> 0) >>> (5));
            var r = (bits & 31);
            var la = a.length;
            if ((w >= la)) {
              return EMPTY_U32;
            }
            var nl = (la - w);
            var out = new Uint32Array(nl);
            if ((r === 0)) {
              for (var k = 0; k < nl; k++) {
                out[k] = a[(k + w)];
              }
              return trimU32(out);
            }
            for (var i = 0; i < nl; i++) {
              var lo = (((a[(i + w)]) >>> 0) >>> (r));
              var hi = ((((i + w) + 1) < la) ? (((((a[((i + w) + 1)]) | 0) << ((32 - r)))) >>> 0) : 0);
              out[i] = (((lo | hi)) >>> 0);
            }
            return trimU32(out);
          }
          function divmodMagSmall(a, dSmall) {
            /* @dqf:L1260 [= MESH] */
            var dv = ((dSmall) >>> 0);
            var la = a.length;
            if ((dv === 0)) {
              throw new Error("Division by zero");
            }
            if ((la === 0)) {
              return [EMPTY_U32, 0];
            }
            var q = new Uint32Array(la);
            var rem = 0;
            if ((dv <= 2097151)) {
              for (var i = (la - 1); i >= 0; i--) {
                var cur = ((rem * TWO32) + ((a[i]) >>> 0));
                var qi = truncDivV3(cur, dv);
                q[i] = ((qi) >>> 0);
                rem = (cur - (qi * dv));
              }
              return [trimU32(q), rem];
            }
            for (var j = (la - 1); j >= 0; j--) {
              var w = ((a[j]) >>> 0);
              var c1 = ((rem * TWO16) + (((w) >>> 0) >>> (16)));
              var q1 = truncDivV3(c1, dv);
              rem = (c1 - (q1 * dv));
              var c0 = ((rem * TWO16) + (w & 65535));
              var q0 = truncDivV3(c0, dv);
              rem = (c0 - (q0 * dv));
              q[j] = ((((((q1) | 0) << (16)) | q0)) >>> 0);
            }
            return [trimU32(q), rem];
          }
          function modMagSmall(a, dv) {
            /* @dqf:L1295 [= MESH] */
            var la = a.length;
            var rem = 0;
            if ((dv <= 2097151)) {
              for (var i = (la - 1); i >= 0; i--) {
                rem = (((rem * TWO32) + ((a[i]) >>> 0)) % dv);
              }
              return rem;
            }
            for (var j = (la - 1); j >= 0; j--) {
              var w = ((a[j]) >>> 0);
              rem = (((rem * TWO16) + (((w) >>> 0) >>> (16))) % dv);
              rem = (((rem * TWO16) + (w & 65535)) % dv);
            }
            return rem;
          }
          function toU16(a32) {
            /* @dqf:L1314 [= MESH] */
            var n = (a32.length * 2);
            var u = new Uint16Array(n);
            for (var i = 0; i < a32.length; i++) {
              var w = ((a32[i]) >>> 0);
              u[(2 * i)] = (w & 65535);
              u[((2 * i) + 1)] = (((w) >>> 0) >>> (16));
            }
            var _wbCap_10 = (n + 1), _wbCnt_10 = 0;
            while (((n > 0) && (u[(n - 1)] === 0))) {
              if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
              n = (n - 1);
            }
            return u.subarray(0, n);
          }
          function fromU16(u16) {
            /* @dqf:L1330 [= MESH] */
            var n16 = u16.length;
            var _wbCap_11 = (n16 + 1), _wbCnt_11 = 0;
            while (((n16 > 0) && (u16[(n16 - 1)] === 0))) {
              if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
              n16 = (n16 - 1);
            }
            if ((n16 === 0)) {
              return EMPTY_U32;
            }
            var n32 = ((((n16 + 1)) >>> 0) >>> (1));
            var out = new Uint32Array(n32);
            for (var i = 0; i < n32; i++) {
              var lo = u16[(2 * i)];
              var hi = ((((2 * i) + 1) < n16) ? u16[((2 * i) + 1)] : 0);
              out[i] = ((((((hi) | 0) << (16)) | lo)) >>> 0);
            }
            return trimU32(out);
          }
          function divmodMag(a32, b32) {
            /* @dqf:L1350 [= MESH] */
            if ((b32.length === 0)) {
              throw new Error("Division by zero");
            }
            var c = cmpMag(a32, b32);
            if ((c < 0)) {
              return [EMPTY_U32, a32];
            }
            if ((c === 0)) {
              return [Z1.d, EMPTY_U32];
            }
            if ((b32.length === 1)) {
              var ds = divmodMagSmall(a32, b32[0]);
              if ((ds[1] === 0)) {
                return [ds[0], EMPTY_U32];
              }
              var rem1 = new Uint32Array(1);
              rem1[0] = ((ds[1]) >>> 0);
              return [ds[0], rem1];
            }
            var u0 = toU16(a32);
            var v0 = toU16(b32);
            var n = v0.length;
            var m = (u0.length - n);
            var sh = (Math.clz32(v0[(n - 1)]) - 16);
            var v = new Uint16Array(n);
            var u = new Uint16Array((u0.length + 1));
            if ((sh > 0)) {
              var cv = 0;
              for (var i = 0; i < n; i++) {
                var wi = ((((v0[i]) | 0) << (sh)) | cv);
                v[i] = (wi & 65535);
                cv = (((wi) >>> 0) >>> (16));
              }
              var cu = 0;
              for (var j = 0; j < u0.length; j++) {
                var wj = ((((u0[j]) | 0) << (sh)) | cu);
                u[j] = (wj & 65535);
                cu = (((wj) >>> 0) >>> (16));
              }
              u[u0.length] = cu;
            } else {
              v.set(v0);
              u.set(u0);
            }
            var q = new Uint16Array((m + 1));
            var vn1 = v[(n - 1)];
            var vn2 = v[(n - 2)];
            for (var k = m; k >= 0; k--) {
              var u2 = ((u[(k + n)] * TWO16) + u[((k + n) - 1)]);
              var qhat = truncDivV3(u2, vn1);
              var rhat = (u2 - (qhat * vn1));
              if ((qhat >= TWO16)) {
                qhat = 65535;
                rhat = (u2 - (65535 * vn1));
              }
              var _wbCap_12 = 4, _wbCnt_12 = 0;
              while (((rhat < TWO16) && ((qhat * vn2) > ((rhat * TWO16) + u[((k + n) - 2)])))) {
                if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
                qhat = (qhat - 1);
                rhat = (rhat + vn1);
              }
              var bor = 0;
              for (var p = 0; p < n; p++) {
                var prod = (qhat * v[p]);
                var sub = ((u[(k + p)] - (prod & 65535)) - bor);
                u[(k + p)] = (sub & 65535);
                bor = ((((prod) >>> 0) >>> (16)) - (((sub) | 0) >> (16)));
              }
              var topSub = (u[(k + n)] - bor);
              if ((topSub < 0)) {
                qhat = (qhat - 1);
                var car = 0;
                for (var p2 = 0; p2 < n; p2++) {
                  var s2 = ((u[(k + p2)] + v[p2]) + car);
                  u[(k + p2)] = (s2 & 65535);
                  car = (((s2) >>> 0) >>> (16));
                }
                u[(k + n)] = ((topSub + car) & 65535);
              } else {
                u[(k + n)] = (topSub & 65535);
              }
              q[k] = qhat;
            }
            if ((sh > 0)) {
              for (var r = 0; r < n; r++) {
                var loR = (((u[r]) >>> 0) >>> (sh));
                var hiR = (((r + 1) < n) ? ((((u[(r + 1)]) | 0) << ((16 - sh))) & 65535) : 0);
                u[r] = (loR | hiR);
              }
            }
            return [fromU16(q), fromU16(u.subarray(0, n))];
          }
          function zintProtoIsZero(frameIn) {
            /* @dqf:L1445 [= MESH] */
            return ((this).s === 0);
          }
          function zintProtoIsNeg(frameIn) {
            /* @dqf:L1448 [= MESH] */
            return ((this).s < 0);
          }
          function zintProtoIsPos(frameIn) {
            /* @dqf:L1451 [= MESH] */
            return ((this).s > 0);
          }
          function zintProtoIsOdd(frameIn) {
            /* @dqf:L1454 [= MESH] */
            var me = (this);
            return ((me.s !== 0) && ((me.d[0] & 1) === 1));
          }
          function zintProtoLow32(frameIn) {
            /* @dqf:L1460 [= MESH] */
            var me = (this);
            return ((me.s === 0) ? 0 : ((me.d[0]) >>> 0));
          }
          function zintProtoMod8(frameIn) {
            /* @dqf:L1466 [= MESH] */
            var me = (this);
            if ((me.s === 0)) {
              return 0;
            }
            var r = (me.d[0] & 7);
            return ((me.s > 0) ? r : ((8 - r) & 7));
          }
          function zintProtoMod4(frameIn) {
            /* @dqf:L1474 [= MESH] */
            var me = (this);
            if ((me.s === 0)) {
              return 0;
            }
            var r = (me.d[0] & 3);
            return ((me.s > 0) ? r : ((4 - r) & 3));
          }
          function zintProtoNeg(frameIn) {
            /* @dqf:L1482 [= MESH] */
            var me = (this);
            return ((me.s === 0) ? Z0 : new (ZInt)((-me.s), me.d));
          }
          function zintProtoAbs(frameIn) {
            /* @dqf:L1488 [= MESH] */
            var me = (this);
            return ((me.s < 0) ? new (ZInt)(1, me.d) : me);
          }
          function zintProtoBitLength(frameIn) {
            /* @dqf:L1494 [= MESH] */
            var me = (this);
            if ((me.s === 0)) {
              return 0;
            }
            var n = me.d.length;
            return (((n - 1) * 32) + (32 - Math.clz32(me.d[(n - 1)])));
          }
          function zintProtoCtz(frameIn) {
            /* @dqf:L1502 [= MESH] */
            var me = (this);
            if ((me.s === 0)) {
              return 0;
            }
            for (var i = 0; i < me.d.length; i++) {
              var w = ((me.d[i]) | 0);
              if ((w !== 0)) {
                return (((i * 32) + 31) - Math.clz32((w & (-w))));
              }
            }
            return 0;
          }
          function zintProtoBit(k) {
            /* @dqf:L1515 [= MESH] */
            var me = (this);
            if (((me.s === 0) || (k < 0))) {
              return 0;
            }
            var w = (((k) >>> 0) >>> (5));
            return ((w >= me.d.length) ? 0 : ((((me.d[w]) >>> 0) >>> ((k & 31))) & 1));
          }
          function zintProtoCmp(bIn) {
            /* @dqf:L1523 [= MESH] */
            var me = (this);
            var b = from(bIn);
            if ((me.s !== b.s)) {
              return ((me.s < b.s) ? (-1) : 1);
            }
            if ((me.s === 0)) {
              return 0;
            }
            var cm = cmpMag(me.d, b.d);
            return ((me.s > 0) ? cm : cleanZero((-cm)));
          }
          function zintProtoEq(b) {
            /* @dqf:L1537 [= MESH] */
            return ((this).cmp(b) === 0);
          }
          function zintProtoLt(b) {
            /* @dqf:L1540 [= MESH] */
            return ((this).cmp(b) < 0);
          }
          function zintProtoLe(b) {
            /* @dqf:L1543 [= MESH] */
            return ((this).cmp(b) <= 0);
          }
          function zintProtoGt(b) {
            /* @dqf:L1546 [= MESH] */
            return ((this).cmp(b) > 0);
          }
          function zintProtoGe(b) {
            /* @dqf:L1549 [= MESH] */
            return ((this).cmp(b) >= 0);
          }
          function zintProtoAdd(bIn) {
            /* @dqf:L1552 [= MESH] */
            var me = (this);
            var b = from(bIn);
            if ((me.s === 0)) {
              return b;
            }
            if ((b.s === 0)) {
              return me;
            }
            if ((me.s === b.s)) {
              return new (ZInt)(me.s, addMag(me.d, b.d));
            }
            var c = cmpMag(me.d, b.d);
            if ((c === 0)) {
              return Z0;
            }
            return ((c > 0) ? new (ZInt)(me.s, subMag(me.d, b.d)) : new (ZInt)(b.s, subMag(b.d, me.d)));
          }
          function zintProtoSub(bIn) {
            /* @dqf:L1566 [= MESH] */
            return (this).add(from(bIn).neg());
          }
          function zintProtoMul(bIn) {
            /* @dqf:L1569 [= MESH] */
            var me = (this);
            var b = from(bIn);
            if (((me.s === 0) || (b.s === 0))) {
              return Z0;
            }
            return new (ZInt)((me.s * b.s), mulMag(me.d, b.d));
          }
          function zintProtoMulSmall(mIn) {
            /* @dqf:L1577 [= MESH] */
            var me = (this);
            var m = cleanZero(Math.trunc(mIn));
            if (((me.s === 0) || (m === 0))) {
              return Z0;
            }
            var sg = ((m < 0) ? (-me.s) : me.s);
            var u = ((m < 0) ? (-m) : m);
            if ((u <= 4294967295)) {
              return new (ZInt)(sg, mulMagSmall(me.d, u));
            }
            return me.mul(fromNum(m));
          }
          function zintProtoSqr(frameIn) {
            /* @dqf:L1590 [= MESH] */
            var me = (this);
            return ((me.s === 0) ? Z0 : new (ZInt)(1, sqrMag(me.d)));
          }
          function zintProtoShl(bits) {
            /* @dqf:L1596 [= MESH] */
            var me = (this);
            if (((me.s === 0) || (bits === 0))) {
              return me;
            }
            if ((bits < 0)) {
              return me.shr((-bits));
            }
            return new (ZInt)(me.s, shlMag(me.d, bits));
          }
          function zintProtoShr(bits) {
            /* @dqf:L1604 [= MESH] */
            var me = (this);
            if (((me.s === 0) || (bits === 0))) {
              return me;
            }
            if ((bits < 0)) {
              return me.shl((-bits));
            }
            var q = shrMag(me.d, bits);
            if ((me.s > 0)) {
              return ((q.length === 0) ? Z0 : new (ZInt)(1, q));
            }
            var w = (((bits) >>> 0) >>> (5));
            var r = (bits & 31);
            var hasRem = false;
            var scanLim = Math.min(w, me.d.length);
            for (var i = 0; i < scanLim; i++) {
              if ((me.d[i] !== 0)) {
                hasRem = true;
                break;
              }
            }
            if (((((!hasRem) && (r > 0)) && (w < me.d.length)) && ((((me.d[w]) >>> 0) & (((4294967295) >>> 0) >>> ((32 - r)))) !== 0))) {
              hasRem = true;
            }
            if ((!hasRem)) {
              return ((q.length === 0) ? Z0 : new (ZInt)((-1), q));
            }
            return new (ZInt)((-1), addMag(q, Z1.d));
          }
          function zintProtoAndMask(bits) {
            /* @dqf:L1632 [= MESH] */
            var me = (this);
            if (((bits <= 0) || (me.s === 0))) {
              return Z0;
            }
            var w = (((bits) >>> 0) >>> (5));
            var r = (bits & 31);
            var need = (w + ((r !== 0) ? 1 : 0));
            if ((me.s > 0)) {
              if (((me.d.length < need) || (((me.d.length === need) && (r > 0)) && ((((me.d[w]) >>> 0) >>> (r)) === 0)))) {
                return me;
              }
              var outLen = Math.min(me.d.length, need);
              var out = new Uint32Array(outLen);
              for (var i = 0; i < outLen; i++) {
                out[i] = me.d[i];
              }
              if (((r > 0) && (w < out.length))) {
                out[w] = (((out[w] & (((4294967295) >>> 0) >>> ((32 - r))))) >>> 0);
              }
              return new (ZInt)(1, out);
            }
            var lowPos = new (ZInt)(1, me.d).andMask(bits);
            if ((lowPos.s === 0)) {
              return Z0;
            }
            return shl1(bits).sub(lowPos);
          }
          function zintProtoDivmod(bIn) {
            /* @dqf:L1658 [= MESH] */
            var me = (this);
            var b = from(bIn);
            if ((b.s === 0)) {
              throw new Error("Division by zero");
            }
            if ((me.s === 0)) {
              return [Z0, Z0];
            }
            var qr = divmodMag(me.d, b.d);
            var q = ((qr[0].length === 0) ? Z0 : new (ZInt)((me.s * b.s), qr[0]));
            var r = ((qr[1].length === 0) ? Z0 : new (ZInt)(me.s, qr[1]));
            return [q, r];
          }
          function zintProtoDiv(b) {
            /* @dqf:L1670 [= MESH] */
            return (this).divmod(b)[0];
          }
          function zintProtoMod(b) {
            /* @dqf:L1673 [= MESH] */
            return (this).divmod(b)[1];
          }
          function zintProtoPyMod(mIn) {
            /* @dqf:L1676 [= MESH] */
            var me = (this);
            var m = from(mIn);
            var r = me.divmod(m)[1];
            return ((r.s < 0) ? r.add(m) : r);
          }
          function zintProtoModSmall(qNum) {
            /* @dqf:L1684 [= MESH] */
            var me = (this);
            if ((me.s === 0)) {
              return 0;
            }
            var r = modMagSmall(me.d, qNum);
            return ((me.s > 0) ? r : ((r === 0) ? 0 : (qNum - r)));
          }
          function zintProtoToNumber(frameIn) {
            /* @dqf:L1692 [= MESH] */
            var me = (this);
            if ((me.s === 0)) {
              return 0;
            }
            var v = 0;
            for (var i = (me.d.length - 1); i >= 0; i--) {
              v = ((v * TWO32) + ((me.d[i]) >>> 0));
            }
            return cleanZero(((me.s < 0) ? (-v) : v));
          }
          function zintProtoToString(radix) {
            /* @dqf:L1703 [= MESH] */
            var me = (this);
            var rad = (radix || 10);
            if ((me.s === 0)) {
              return "0";
            }
            var signStr = ((me.s < 0) ? "-" : "");
            if ((rad === 16)) {
              var n = me.d.length;
              var s16 = (((me.d[(n - 1)]) >>> 0)).toString(16);
              if ((n >= 2)) {
                for (var i = (n - 2); i >= 0; i--) {
                  s16 = (s16 + (((me.d[i]) >>> 0)).toString(16).padStart(8, "0"));
                }
              }
              return (signStr + s16);
            }
            if ((rad === 2)) {
              var n2 = me.d.length;
              var s2 = (((me.d[(n2 - 1)]) >>> 0)).toString(2);
              if ((n2 >= 2)) {
                for (var j = (n2 - 2); j >= 0; j--) {
                  s2 = (s2 + (((me.d[j]) >>> 0)).toString(2).padStart(32, "0"));
                }
              }
              return (signStr + s2);
            }
            var nL = me.d.length;
            var cap = (cleanZero(Math.trunc((((nL * 32) * 30103)) / 600000)) + 4);
            var dec = new Uint32Array(cap);
            var dLen = 1;
            for (var k = (nL - 1); k >= 0; k--) {
              var carry = ((me.d[k]) >>> 0);
              for (var m = 0; m < dLen; m++) {
                var cur = ((dec[m] * TWO32) + carry);
                var qd = cleanZero(Math.trunc((cur) / 1000000));
                dec[m] = (cur - (qd * 1000000));
                carry = qd;
              }
              var _wbCap_13 = 8, _wbCnt_13 = 0;
              while ((carry > 0)) {
                if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                dec[dLen] = (carry % 1000000);
                dLen = (dLen + 1);
                carry = cleanZero(Math.trunc((carry) / 1000000));
              }
            }
            var _wbCap_14 = (dLen + 1), _wbCnt_14 = 0;
            while (((dLen > 1) && (dec[(dLen - 1)] === 0))) {
              if (++_wbCnt_14 > _wbCap_14) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_14); }
              dLen = (dLen - 1);
            }
            var out = String(dec[(dLen - 1)]);
            if ((dLen >= 2)) {
              for (var p = (dLen - 2); p >= 0; p--) {
                out = (out + String(dec[p]).padStart(6, "0"));
              }
            }
            return (signStr + out);
          }
          function shl1(bits) {
            /* @dqf:L1761 [= MESH] */
            var w = (((bits) >>> 0) >>> (5));
            var r = (bits & 31);
            var out = new Uint32Array((w + 1));
            out[w] = (((((1) | 0) << (r))) >>> 0);
            return new (ZInt)(1, out);
          }
          function isHexDigitCode(cc) {
            /* @dqf:L1771 [= MESH] */
            return ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))) || ((cc >= 97) && (cc <= 102)));
          }
          function fromHex(hexStr) {
            /* @dqf:L1777 [= MESH] */
            var rawS = String((((hexStr === undefined) || (hexStr === null)) ? "" : hexStr)).trim();
            var sg = 1;
            if (((rawS.length > 0) && (rawS.charCodeAt(0) === 45))) {
              sg = (-1);
              rawS = rawS.slice(1).trim();
            }
            if ((((rawS.length >= 2) && (rawS.charCodeAt(0) === 48)) && ((rawS.charCodeAt(1) === 120) || (rawS.charCodeAt(1) === 88)))) {
              rawS = rawS.slice(2);
            }
            var cleanParts = [];
            for (var ci = 0; ci < rawS.length; ci++) {
              var cc = rawS.charCodeAt(ci);
              if ((cc === 95)) {
                continue;
              }
              if ((!isHexDigitCode(cc))) {
                throw new Error(("Invalid hex integer: " + String(hexStr)));
              }
              cleanParts.push(String.fromCharCode(cc));
            }
            var s = cleanParts.join("");
            if ((s.length === 0)) {
              return Z0;
            }
            var n = cleanZero(Math.trunc(((s.length + 7)) / 8));
            var out = new Uint32Array(n);
            var wp = 0;
            for (var endPos = s.length; endPos >= 1; endPos -= 8) {
              var st = Math.max(0, (endPos - 8));
              out[wp] = ((parseInt(s.slice(st, endPos), 16)) >>> 0);
              wp = (wp + 1);
            }
            return new (ZInt)(sg, out);
          }
          function fromDec(decStr) {
            /* @dqf:L1815 [= MESH] */
            var rawIn = String((((decStr === undefined) || (decStr === null)) ? "" : decStr)).trim();
            var parts = [];
            for (var ci = 0; ci < rawIn.length; ci++) {
              var cc = rawIn.charCodeAt(ci);
              if (((cc !== 44) && (cc !== 95))) {
                parts.push(String.fromCharCode(cc));
              }
            }
            var s = parts.join("");
            if ((s.length === 0)) {
              return Z0;
            }
            var sg = 1;
            if ((s.charCodeAt(0) === 45)) {
              sg = (-1);
              s = s.slice(1).trim();
            } else if ((s.charCodeAt(0) === 43)) {
              s = s.slice(1).trim();
            }
            if ((((s.length >= 2) && (s.charCodeAt(0) === 48)) && ((s.charCodeAt(1) === 120) || (s.charCodeAt(1) === 88)))) {
              var zh = fromHex(s);
              return ((sg < 0) ? zh.neg() : zh);
            }
            if ((s.length === 0)) {
              throw new Error(("Invalid integer literal: " + String(decStr)));
            }
            for (var di = 0; di < s.length; di++) {
              var dc = s.charCodeAt(di);
              if (((dc < 48) || (dc > 57))) {
                throw new Error(("Invalid integer literal: " + String(decStr)));
              }
            }
            var len = s.length;
            var i = 0;
            var _wbCap_15 = (len + 1), _wbCnt_15 = 0;
            while (((i < len) && (s.charCodeAt(i) === 48))) {
              if (++_wbCnt_15 > _wbCap_15) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_15); }
              i = (i + 1);
            }
            if ((i >= len)) {
              return Z0;
            }
            var acc = EMPTY_U32;
            var maxChunks = (cleanZero(Math.trunc((len) / 9)) + 2);
            var _wbCap_16 = maxChunks, _wbCnt_16 = 0;
            while ((i < len)) {
              if (++_wbCnt_16 > _wbCap_16) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_16); }
              var chunkLen = Math.min(9, (len - i));
              var val = parseInt(s.slice(i, (i + chunkLen)), 10);
              var mult = 1;
              for (var k = 0; k < chunkLen; k++) {
                mult = (mult * 10);
              }
              acc = mulMagSmall(acc, mult);
              if ((val > 0)) {
                var vArr = new Uint32Array(1);
                vArr[0] = ((val) >>> 0);
                acc = addMag(acc, vArr);
              }
              i = (i + chunkLen);
            }
            return new (ZInt)(sg, acc);
          }
          function from(x) {
            /* @dqf:L1878 [= MESH] */
            if ((x instanceof ZInt)) {
              return x;
            }
            if (((typeof (x)) === "number")) {
              return fromNum(x);
            }
            if (((typeof (x)) === "string")) {
              return fromDec(x);
            }
            throw new Error("Unsupported ZInt input");
          }
          function gcd(aIn, bIn) {
            /* @dqf:L1893 [= MESH] */
            var a = from(aIn).abs();
            var b = from(bIn).abs();
            if (a.isZero()) {
              return b;
            }
            if (b.isZero()) {
              return a;
            }
            if (a.lt(b)) {
              var sw0 = a;
              a = b;
              b = sw0;
            }
            if ((b.d.length === 1)) {
              var bv = ((b.d[0]) >>> 0);
              var rem = a.modSmall(bv);
              var u0 = bv;
              var v0 = rem;
              var _wbCap_17 = 128, _wbCnt_17 = 0;
              while ((v0 !== 0)) {
                if (++_wbCnt_17 > _wbCap_17) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_17); }
                var t0 = (u0 % v0);
                u0 = v0;
                v0 = t0;
              }
              return fromNum(u0);
            }
            if ((a.d.length > b.d.length)) {
              a = a.mod(b);
              if (a.isZero()) {
                return b;
              }
              var sw1 = a;
              a = b;
              b = sw1;
              if ((b.d.length === 1)) {
                var bv1 = ((b.d[0]) >>> 0);
                var r1 = a.modSmall(bv1);
                var u1 = bv1;
                var v1 = r1;
                var _wbCap_18 = 128, _wbCnt_18 = 0;
                while ((v1 !== 0)) {
                  if (++_wbCnt_18 > _wbCap_18) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_18); }
                  var t1 = (u1 % v1);
                  u1 = v1;
                  v1 = t1;
                }
                return fromNum(u1);
              }
            }
            var sh = Math.min(a.ctz(), b.ctz());
            if ((sh > 0)) {
              a = a.shr(sh);
              b = b.shr(sh);
            }
            var ta = a.ctz();
            if ((ta > 0)) {
              a = a.shr(ta);
            }
            var maxGcdIters = (((a.bitLength() + b.bitLength()) * 2) + 64);
            var _wbCap_19 = maxGcdIters, _wbCnt_19 = 0;
            while ((!b.isZero())) {
              if (++_wbCnt_19 > _wbCap_19) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_19); }
              if ((b.d.length === 1)) {
                var bv2 = ((b.d[0]) >>> 0);
                var r2 = a.modSmall(bv2);
                var u2 = bv2;
                var v2 = r2;
                var _wbCap_20 = 128, _wbCnt_20 = 0;
                while ((v2 !== 0)) {
                  if (++_wbCnt_20 > _wbCap_20) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_20); }
                  var t2 = (u2 % v2);
                  u2 = v2;
                  v2 = t2;
                }
                return fromNum(u2).shl(sh);
              }
              var tb = b.ctz();
              if ((tb > 0)) {
                b = b.shr(tb);
              }
              if (a.gt(b)) {
                var sw = a;
                a = b;
                b = sw;
              }
              if ((b.d.length > (a.d.length + 1))) {
                b = b.mod(a);
                continue;
              }
              b = b.sub(a);
            }
            return ((sh > 0) ? a.shl(sh) : a);
          }
          function mulZ2(p, q) {
            /* @dqf:L1977 [= MESH] */
            var a = from(p[0]);
            var b = from(p[1]);
            var c = from(q[0]);
            var d = from(q[1]);
            return [a.mul(c).add(b.mul(d).shl(1)), a.mul(d).add(b.mul(c))];
          }
          function normZ2(p) {
            /* @dqf:L1987 [= MESH] */
            var a = from(p[0]);
            var b = from(p[1]);
            return a.sqr().sub(b.sqr().shl(1));
          }
          function encodeUlebZInt(zIn) {
            /* @dqf:L1995 [= MESH] */
            var z = from(zIn);
            var v = (z.isNeg() ? z.neg().shl(1).add(Z1) : z.shl(1));
            var out = [];
            var maxBytes = (cleanZero(Math.trunc((v.bitLength()) / 7)) + 4);
            var more = 1;
            var _wbCap_21 = maxBytes, _wbCnt_21 = 0;
            while ((more === 1)) {
              if (++_wbCnt_21 > _wbCap_21) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_21); }
              var low = (v.low32() & 127);
              v = v.shr(7);
              if ((!v.isZero())) {
                low = (low | 128);
              } else {
                more = 0;
              }
              out.push(low);
            }
            return Uint8Array.from(out);
          }
          function decodeUlebZIntAt(bytes, startOff) {
            /* @dqf:L2016 [= MESH] */
            var acc = Z0;
            var shift = 0;
            var idx = (startOff || 0);
            var bLen = (bytes ? bytes.length : 0);
            var _wbCap_22 = (bLen + 1), _wbCnt_22 = 0;
            while ((idx < bLen)) {
              if (++_wbCnt_22 > _wbCap_22) { throw new RangeError("zint.uleb128: WHILE_BOUNDED exceeded cap " + _wbCap_22); }
              var b = bytes[idx];
              idx = (idx + 1);
              acc = acc.add(fromNum((b & 127)).shl(shift));
              if (((b & 128) === 0)) {
                var isNeg = acc.isOdd();
                var mag = acc.shr(1);
                return { "val": (isNeg ? mag.neg() : mag), "next": idx };
              }
              shift = (shift + 7);
              if ((shift > 32768)) {
                throw new Error("ULEB128 ZInt overflow");
              }
            }
            throw new Error("Truncated ULEB128 ZInt field");
          }
          function decodeUlebZInt(bytes) {
            /* @dqf:L2040 [= MESH] */
            return decodeUlebZIntAt(bytes, 0).val;
          }
          var EMPTY_U32 = new Uint32Array(0);
          var WASM = buildWasmALU();
          var hasWasmFlag = Boolean(WASM);
          var NTT_INV01 = modInvNum(NTT_P0, NTT_P1);
          var NTT_INV01_2 = modInvNum(((NTT_P0 * NTT_P1) % NTT_P2), NTT_P2);
          var NTT_P01_LO = ((NTT_P0 * NTT_P1) & 65535);
          var NTT_P01_MID = (cleanZero(Math.trunc(((NTT_P0 * NTT_P1)) / 65536)) & 65535);
          var NTT_P01_HI = cleanZero(Math.trunc(((NTT_P0 * NTT_P1)) / 4294967296));
          ZInt.prototype.isZero = zintProtoIsZero;
          ZInt.prototype.isNeg = zintProtoIsNeg;
          ZInt.prototype.isPos = zintProtoIsPos;
          ZInt.prototype.isOdd = zintProtoIsOdd;
          ZInt.prototype.low32 = zintProtoLow32;
          ZInt.prototype.mod8 = zintProtoMod8;
          ZInt.prototype.mod4 = zintProtoMod4;
          ZInt.prototype.neg = zintProtoNeg;
          ZInt.prototype.abs = zintProtoAbs;
          ZInt.prototype.bitLength = zintProtoBitLength;
          ZInt.prototype.ctz = zintProtoCtz;
          ZInt.prototype.bit = zintProtoBit;
          ZInt.prototype.cmp = zintProtoCmp;
          ZInt.prototype.eq = zintProtoEq;
          ZInt.prototype.lt = zintProtoLt;
          ZInt.prototype.le = zintProtoLe;
          ZInt.prototype.gt = zintProtoGt;
          ZInt.prototype.ge = zintProtoGe;
          ZInt.prototype.add = zintProtoAdd;
          ZInt.prototype.sub = zintProtoSub;
          ZInt.prototype.mul = zintProtoMul;
          ZInt.prototype.mulSmall = zintProtoMulSmall;
          ZInt.prototype.sqr = zintProtoSqr;
          ZInt.prototype.shl = zintProtoShl;
          ZInt.prototype.shr = zintProtoShr;
          ZInt.prototype.andMask = zintProtoAndMask;
          ZInt.prototype.divmod = zintProtoDivmod;
          ZInt.prototype.div = zintProtoDiv;
          ZInt.prototype.mod = zintProtoMod;
          ZInt.prototype.pyMod = zintProtoPyMod;
          ZInt.prototype.modSmall = zintProtoModSmall;
          ZInt.prototype.toNumber = zintProtoToNumber;
          ZInt.prototype.toString = zintProtoToString;
          var Z0 = new (ZInt)(0, EMPTY_U32);
          var limbOne = new Uint32Array(1);
          limbOne[0] = 1;
          var limbTwo = new Uint32Array(1);
          limbTwo[0] = 2;
          var Z1 = new (ZInt)(1, limbOne);
          var Z2 = new (ZInt)(1, limbTwo);
          var Z_M1 = new (ZInt)((-1), limbOne);
          ZInt.ZERO = Z0;
          ZInt.ONE = Z1;
          var SMALL_Z = new Array(129);
          SMALL_Z[0] = Z0;
          SMALL_Z[1] = Z1;
          SMALL_Z[2] = Z2;
          for (var smI = 3; smI <= 128; smI++) {
            var smArr = new Uint32Array(1);
            smArr[0] = smI;
            SMALL_Z[smI] = new (ZInt)(1, smArr);
          }
          var prothNttObj = { "mulU32": prothNttMulU32, "P0": NTT_P0, "P1": NTT_P1, "P2": NTT_P2 };
          function verifyCompiledBrick() {
            if ((hasHostWebAssembly() && (!WASM))) {
              return false;
            }
            var hi = shl1(1024).sub(41);
            var decRound = fromDec(hi.toString(10));
            if ((!decRound.eq(hi))) {
              return false;
            }
            var sq = hi.sqr();
            var qr = sq.divmod(hi);
            if (((!qr[0].eq(hi)) || (!qr[1].isZero()))) {
              return false;
            }
            var bigA = shl1(34000).sub(9973);
            var bigB = shl1(33900).add(7919);
            var nttProd = bigA.mul(bigB);
            var nttQr = nttProd.divmod(bigA);
            if (((!nttQr[0].eq(bigB)) || (!nttQr[1].isZero()))) {
              return false;
            }
            var neg = hi.neg();
            var uBytes = encodeUlebZInt(neg);
            var uRec = decodeUlebZIntAt(uBytes, 0).val;
            return uRec.eq(neg);
            return true;
          }
          var _opsObj = {
            modPowSafe53: modPowSafe53,
            modInvNum: modInvNum,
            fromNum: fromNum,
            karPadLen: karPadLen,
            shl1: shl1,
            fromHex: fromHex,
            fromDec: fromDec,
            from: from,
            gcd: gcd,
            mulZ2: mulZ2,
            normZ2: normZ2,
            ZInt: ZInt,
            Z0: Z0,
            Z1: Z1,
            Z2: Z2,
            Z_M1: Z_M1,
            SMALL_Z: SMALL_Z,
            wasmAlu: WASM,
            hasWasm: hasWasmFlag,
            prothNtt: prothNttObj
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeUlebZInt,
            decode: decodeUlebZInt,
            decodeAt: decodeUlebZIntAt,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_zint_wasm);
      if (_compiledOpsRef) _compiledOpsRef["ulebBrick"] = _registeredBrick;
      if (typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("zint", _compiledOpsRef);
    })();

    return DQF;
  }

  install_zint_wasm._dqfInstallId = "install_zint_wasm";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_zint_wasm);
  }
  if (root && root.DQF) {
    root.DQF.install_zint_wasm = install_zint_wasm;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_zint_wasm: install_zint_wasm };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
