/* ============================================================================
 * @dqf/zint-wasm (src/zint_wasm.js) — Brick 1
 * Multi-Word Signed Uint32Array Arbitrary-Precision Algebra (ZInt),
 * 12-Function Zero-Compiler WebAssembly i64 Hardware ALU (WasmALU: mulBase,
 * sqrBase, karSqr, karMul, montRedc, montSqr, montMul, modAdd, modSub,
 * montPow, montSqrChain, sl2LucasChain), 3-Prime 0x40 Proth-NTT (< 94,906,265),
 * Knuth Algorithm D Division, and Bijective SISO Signed ZigZag ULEB128 Codec.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfZIntWasmModule(root) {
  "use strict";

  function install_zint_wasm(DQF) {
    var TWO16 = 65536;
    var TWO32 = 4294967296;
    var EMPTY_U32 = new Uint32Array(0);

    function ulebWasm(v) { var o = []; do { var b = v & 0x7f; v >>>= 7; if (v) b |= 0x80; o.push(b); } while (v); return o; }
    function secWasm(id, body) { return [id].concat(ulebWasm(body.length), body); }
    function strBytesWasm(s) { var a = [s.length]; for (var i = 0; i < s.length; i++) a.push(s.charCodeAt(i)); return a; }

    function buildWasmALU() {
      if (typeof WebAssembly === "undefined") return null;
      var I32 = 0x7f, I64 = 0x7e;
      var OP = {
        block: 0x02, loop: 0x03, if_: 0x04, else_: 0x05, end: 0x0b,
        br: 0x0c, br_if: 0x0d, ret: 0x0f, call: 0x10,
        get: 0x20, set: 0x21, tee: 0x22,
        i32_load: 0x28, i64_load: 0x29, i64_load32_s: 0x34, i64_load32_u: 0x35,
        i32_store: 0x36, i64_store: 0x37, i64_store32: 0x3e,
        i32_const: 0x41, i64_const: 0x42,
        i32_eqz: 0x45, i32_eq: 0x46, i32_ne: 0x47, i32_lt_s: 0x48,
        i32_le_u: 0x4d, i32_ge_u: 0x4f, i64_eqz: 0x50,
        i32_add: 0x6a, i32_sub: 0x6b, i32_mul: 0x6c, i32_and: 0x71, i32_or: 0x72,
        i32_shl: 0x74, i32_shr_u: 0x76,
        i64_add: 0x7c, i64_sub: 0x7d, i64_mul: 0x7e, i64_shl: 0x86, i64_shr_s: 0x87, i64_shr_u: 0x88,
        i32_wrap_i64: 0xa7, i64_extend_i32_u: 0xad
      };

      // Types:
      // 0: 5x i32 -> ()
      // 1: 3x i32 -> ()
      // 2: 6x i32 -> ()
      // 3: 8x i32 -> ()
      // 4: 10x i32 -> ()
      // 5: 11x i32 -> ()
      var types = secWasm(1, [
        6,
        0x60, 5, I32, I32, I32, I32, I32, 0,
        0x60, 3, I32, I32, I32, 0,
        0x60, 6, I32, I32, I32, I32, I32, I32, 0,
        0x60, 8, I32, I32, I32, I32, I32, I32, I32, I32, 0,
        0x60, 10, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, 0,
        0x60, 11, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, I32, 0
      ]);

      // Funcs:
      // 0: mulBase(aP, aL, bP, bL, outP)                                                       [Type 0]
      // 1: sqrBase(aP, L, outP)                                                                [Type 1]
      // 2: karSqr(aP, outP, L, scrP, _d)                                                       [Type 0]
      // 3: karMul(aP, bP, outP, L, scrP)                                                       [Type 0]
      // 4: montRedc(tP, nP, outP, L, np0, _d)                                                  [Type 2]
      // 5: montSqr(aP, nP, outP, L, np0, scrP)                                                 [Type 2]
      // 6: montMul(aP, bP, nP, outP, L, np0, scrP, _d)                                         [Type 3]
      // 7: modAdd(aP, bP, nP, outP, L)                                                         [Type 0]
      // 8: modSub(aP, bP, nP, outP, L)                                                         [Type 0]
      // 9: montPow(baseP, expP, startBit, bitCount, nP, outP, L, np0, scrP, _d)                [Type 4]
      // 10: montSqrChain(xP, prev1P, prev2P, iters, nP, L, np0, scrP)                          [Type 3]
      // 11: sl2LucasChain(vkP, vk1P, pMontP, twoMontP, expP, startBit, bitCount, nP, L, np0, scrP) [Type 5]
      var funcs = secWasm(3, [12, 0, 1, 0, 0, 2, 2, 3, 0, 0, 4, 3, 5]);
      var mems = secWasm(5, [1, 0, 8]); // 8 pages = 512 KB flat register RAM
      var exps = secWasm(7, [13].concat(
        strBytesWasm("mem"), [2, 0],
        strBytesWasm("mulBase"), [0, 0],
        strBytesWasm("sqrBase"), [0, 1],
        strBytesWasm("karSqr"), [0, 2],
        strBytesWasm("karMul"), [0, 3],
        strBytesWasm("montRedc"), [0, 4],
        strBytesWasm("montSqr"), [0, 5],
        strBytesWasm("montMul"), [0, 6],
        strBytesWasm("modAdd"), [0, 7],
        strBytesWasm("modSub"), [0, 8],
        strBytesWasm("montPow"), [0, 9],
        strBytesWasm("montSqrChain"), [0, 10],
        strBytesWasm("sl2LucasChain"), [0, 11]
      ));

      function encFn(localDecls, codeArr) {
        var b = [localDecls.length];
        for (var i = 0; i < localDecls.length; i++) b.push.apply(b, ulebWasm(localDecls[i][0]).concat([localDecls[i][1]]));
        b.push.apply(b, codeArr);
        b.push(OP.end);
        return ulebWasm(b.length).concat(b);
      }

      var f0 = [
        OP.get, 1, OP.get, 3, OP.i32_add, OP.set, 7, OP.i32_const, 0, OP.set, 5,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 5, OP.get, 7, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 4, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_const, 0, OP.i32_store, 2, 0,
          OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
        OP.end, OP.end,
        OP.i32_const, 0, OP.set, 5,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 5, OP.get, 1, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.tee, 9,
          OP.i64_eqz, OP.if_, 0x40, OP.else_,
            OP.i64_const, 0, OP.set, 10, OP.i32_const, 0, OP.set, 6,
            OP.block, 0x40, OP.loop, 0x40,
              OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
              OP.get, 4, OP.get, 5, OP.get, 6, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 8,
              OP.get, 8, OP.i64_load32_u, 2, 0,
              OP.get, 9, OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_mul,
              OP.i64_add, OP.get, 10, OP.i64_add, OP.set, 10,
              OP.get, 8, OP.get, 10, OP.i64_store32, 2, 0,
              OP.get, 10, OP.i64_const, 32, OP.i64_shr_u, OP.set, 10,
              OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
            OP.end, OP.end,
            OP.get, 4, OP.get, 5, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 10, OP.i64_store32, 2, 0,
          OP.end,
          OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
        OP.end, OP.end
      ];

      var f1 = [
        OP.get, 1, OP.i32_const, 1, OP.i32_shl, OP.set, 5, OP.i32_const, 0, OP.set, 3,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 3, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 2, OP.get, 3, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_const, 0, OP.i32_store, 2, 0,
          OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 3, OP.br, 0,
        OP.end, OP.end,
        OP.i32_const, 0, OP.set, 3,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 3, OP.get, 1, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 0, OP.get, 3, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.tee, 7,
          OP.i64_eqz, OP.if_, 0x40, OP.else_,
            OP.i64_const, 0, OP.set, 8, OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 4,
            OP.block, 0x40, OP.loop, 0x40,
              OP.get, 4, OP.get, 1, OP.i32_ge_u, OP.br_if, 1,
              OP.get, 2, OP.get, 3, OP.get, 4, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 6,
              OP.get, 6, OP.i64_load32_u, 2, 0,
              OP.get, 7, OP.get, 0, OP.get, 4, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_mul,
              OP.i64_add, OP.get, 8, OP.i64_add, OP.set, 8,
              OP.get, 6, OP.get, 8, OP.i64_store32, 2, 0,
              OP.get, 8, OP.i64_const, 32, OP.i64_shr_u, OP.set, 8,
              OP.get, 4, OP.i32_const, 1, OP.i32_add, OP.set, 4, OP.br, 0,
            OP.end, OP.end,
            OP.get, 2, OP.get, 3, OP.get, 1, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 8, OP.i64_store32, 2, 0,
          OP.end,
          OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 3, OP.br, 0,
        OP.end, OP.end,
        OP.i64_const, 0, OP.set, 8, OP.i32_const, 0, OP.set, 3,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 3, OP.get, 1, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 0, OP.get, 3, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.set, 7,
          OP.get, 2, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.set, 6,
          OP.get, 7, OP.get, 7, OP.i64_mul, OP.set, 9,
          OP.get, 6, OP.i64_load32_u, 2, 0, OP.i64_const, 1, OP.i64_shl,
          OP.get, 9, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.i64_add, OP.get, 8, OP.i64_add, OP.set, 8,
          OP.get, 6, OP.get, 8, OP.i64_store32, 2, 0,
          OP.get, 8, OP.i64_const, 32, OP.i64_shr_u, OP.set, 8,
          OP.get, 6, OP.i64_load32_u, 2, 4, OP.i64_const, 1, OP.i64_shl,
          OP.get, 9, OP.i64_const, 32, OP.i64_shr_u, OP.i64_add, OP.get, 8, OP.i64_add, OP.set, 8,
          OP.get, 6, OP.get, 8, OP.i64_store32, 2, 4,
          OP.get, 8, OP.i64_const, 32, OP.i64_shr_u, OP.set, 8,
          OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 3, OP.br, 0,
        OP.end, OP.end
      ];

      var f2 = [
        OP.get, 2, OP.i32_const, 24, OP.i32_le_u,
        OP.get, 2, OP.i32_const, 1, OP.i32_and, OP.i32_or,
        OP.if_, 0x40, OP.get, 0, OP.get, 2, OP.get, 1, OP.call, 1, OP.ret, OP.end,
        OP.get, 2, OP.i32_const, 1, OP.i32_shr_u, OP.set, 5,
        OP.get, 3, OP.set, 8,
        OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 9,
        OP.get, 3, OP.get, 5, OP.i32_const, 12, OP.i32_mul, OP.i32_add, OP.set, 10,
        OP.get, 0, OP.get, 1, OP.get, 5, OP.get, 10, OP.i32_const, 0, OP.call, 2,
        OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
        OP.get, 1, OP.get, 5, OP.i32_const, 3, OP.i32_shl, OP.i32_add,
        OP.get, 5, OP.get, 10, OP.i32_const, 0, OP.call, 2,
        OP.i32_const, 1, OP.set, 7, OP.get, 5, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.i32_eqz, OP.br_if, 1,
          OP.get, 6, OP.i32_const, 1, OP.i32_sub, OP.set, 6,
          OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 11,
          OP.get, 0, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 12,
          OP.get, 11, OP.get, 12, OP.i32_ne, OP.if_, 0x40, OP.get, 11, OP.get, 12, OP.i32_ge_u, OP.set, 7, OP.br, 2, OP.end, OP.br, 0,
        OP.end, OP.end,
        OP.get, 7, OP.if_, 0x40, OP.get, 0, OP.set, 11, OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 12,
        OP.else_, OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 11, OP.get, 0, OP.set, 12, OP.end,
        OP.i64_const, 0, OP.set, 14, OP.i32_const, 0, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
          OP.get, 12, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
          OP.get, 14, OP.i64_add, OP.set, 13,
          OP.get, 8, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 13, OP.i64_store32, 2, 0,
          OP.get, 13, OP.i64_const, 32, OP.i64_shr_s, OP.set, 14,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end,
        OP.get, 8, OP.get, 9, OP.get, 5, OP.get, 10, OP.i32_const, 0, OP.call, 2,
        OP.i64_const, 0, OP.set, 14, OP.i32_const, 0, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 2, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
          OP.get, 1, OP.get, 6, OP.get, 2, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
          OP.get, 9, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
          OP.get, 14, OP.i64_add, OP.set, 13,
          OP.get, 9, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 13, OP.i64_store32, 2, 0,
          OP.get, 13, OP.i64_const, 32, OP.i64_shr_s, OP.set, 14,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end,
        OP.i64_const, 0, OP.set, 13, OP.i32_const, 0, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 2, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 1, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 11,
          OP.get, 11, OP.i64_load32_u, 2, 0,
          OP.get, 9, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
          OP.get, 13, OP.i64_add, OP.set, 13,
          OP.get, 11, OP.get, 13, OP.i64_store32, 2, 0,
          OP.get, 13, OP.i64_const, 32, OP.i64_shr_u, OP.set, 13,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end,
        OP.get, 13, OP.get, 14, OP.i64_add, OP.set, 13,
        OP.get, 5, OP.get, 2, OP.i32_add, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 13, OP.i64_eqz, OP.br_if, 1,
          OP.get, 6, OP.get, 2, OP.i32_const, 1, OP.i32_shl, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 11,
          OP.get, 11, OP.i64_load32_u, 2, 0, OP.get, 13, OP.i64_add, OP.set, 13,
          OP.get, 11, OP.get, 13, OP.i64_store32, 2, 0,
          OP.get, 13, OP.i64_const, 32, OP.i64_shr_u, OP.set, 13,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end
      ];

      var f3 = [
        OP.get, 3, OP.i32_const, 24, OP.i32_le_u,
        OP.get, 3, OP.i32_const, 1, OP.i32_and, OP.i32_or,
        OP.if_, 0x40, OP.get, 0, OP.get, 3, OP.get, 1, OP.get, 3, OP.get, 2, OP.call, 0, OP.ret, OP.end,
        OP.get, 3, OP.i32_const, 1, OP.i32_shr_u, OP.set, 5,
        OP.get, 4, OP.set, 9,
        OP.get, 4, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 10,
        OP.get, 4, OP.get, 5, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.set, 11,
        OP.get, 4, OP.get, 5, OP.i32_const, 4, OP.i32_shl, OP.i32_add, OP.set, 12,
        OP.get, 0, OP.get, 1, OP.get, 2, OP.get, 5, OP.get, 12, OP.call, 3,
        OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
        OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
        OP.get, 2, OP.get, 5, OP.i32_const, 3, OP.i32_shl, OP.i32_add,
        OP.get, 5, OP.get, 12, OP.call, 3,
        OP.i32_const, 1, OP.set, 7, OP.get, 5, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.i32_eqz, OP.br_if, 1,
          OP.get, 6, OP.i32_const, 1, OP.i32_sub, OP.set, 6,
          OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 13,
          OP.get, 0, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 14,
          OP.get, 13, OP.get, 14, OP.i32_ne, OP.if_, 0x40, OP.get, 13, OP.get, 14, OP.i32_ge_u, OP.set, 7, OP.br, 2, OP.end, OP.br, 0,
        OP.end, OP.end,
        OP.get, 7, OP.if_, 0x40, OP.get, 0, OP.set, 13, OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 14,
        OP.else_, OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 13, OP.get, 0, OP.set, 14, OP.end,
        OP.i64_const, 0, OP.set, 16, OP.i32_const, 0, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 13, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
          OP.get, 14, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub, OP.get, 16, OP.i64_add, OP.set, 15,
          OP.get, 9, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 15, OP.i64_store32, 2, 0,
          OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 16,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end,
        OP.i32_const, 1, OP.set, 8, OP.get, 5, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.i32_eqz, OP.br_if, 1,
          OP.get, 6, OP.i32_const, 1, OP.i32_sub, OP.set, 6,
          OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 13,
          OP.get, 1, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 14,
          OP.get, 13, OP.get, 14, OP.i32_ne, OP.if_, 0x40, OP.get, 13, OP.get, 14, OP.i32_ge_u, OP.set, 8, OP.br, 2, OP.end, OP.br, 0,
        OP.end, OP.end,
        OP.get, 8, OP.if_, 0x40, OP.get, 1, OP.set, 13, OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 14,
        OP.else_, OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 13, OP.get, 1, OP.set, 14, OP.end,
        OP.i64_const, 0, OP.set, 16, OP.i32_const, 0, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 13, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
          OP.get, 14, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub, OP.get, 16, OP.i64_add, OP.set, 15,
          OP.get, 10, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 15, OP.i64_store32, 2, 0,
          OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 16,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end,
        OP.get, 9, OP.get, 10, OP.get, 11, OP.get, 5, OP.get, 12, OP.call, 3,
        OP.i64_const, 0, OP.set, 16, OP.i32_const, 0, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
          OP.get, 2, OP.get, 6, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add, OP.set, 15,
          OP.get, 7, OP.get, 8, OP.i32_eq, OP.if_, I64,
            OP.get, 15, OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
          OP.else_,
            OP.get, 15, OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
          OP.end,
          OP.get, 16, OP.i64_add, OP.set, 15,
          OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 15, OP.i64_store32, 2, 0,
          OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 16,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end,
        OP.i64_const, 0, OP.set, 15, OP.i32_const, 0, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 2, OP.get, 6, OP.get, 5, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 13,
          OP.get, 13, OP.i64_load32_u, 2, 0, OP.get, 11, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
          OP.get, 15, OP.i64_add, OP.set, 15,
          OP.get, 13, OP.get, 15, OP.i64_store32, 2, 0,
          OP.get, 15, OP.i64_const, 32, OP.i64_shr_u, OP.set, 15,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end,
        OP.get, 15, OP.get, 16, OP.i64_add, OP.set, 15,
        OP.get, 5, OP.get, 3, OP.i32_add, OP.set, 6,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 15, OP.i64_eqz, OP.br_if, 1,
          OP.get, 6, OP.get, 3, OP.i32_const, 1, OP.i32_shl, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 13,
          OP.get, 13, OP.i64_load32_u, 2, 0, OP.get, 15, OP.i64_add, OP.set, 15,
          OP.get, 13, OP.get, 15, OP.i64_store32, 2, 0,
          OP.get, 15, OP.i64_const, 32, OP.i64_shr_u, OP.set, 15,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
        OP.end, OP.end
      ];

      // Func 4: montRedc(0:tP, 1:nP, 2:outP, 3:L, 4:np0, 5:accP)
      // Supports O(K*L) Sparse Signed Word-NAF reduction when K = u32[nP + 4*L] > 0, and O(L^2) Dense CIOS when K == 0!
      // Locals: i32: 6:i, 7:j, 8:ptr, 9:ge, 10:K, 11:spBase | i64: 12:u0, 13:carry, 14:np0_64, 15:val
      var f4 = [
        OP.get, 4, OP.i64_extend_i32_u, OP.set, 14,
        OP.get, 0, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_const, 0, OP.i64_store, 2, 0,
        OP.get, 1, OP.get, 3, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.tee, 11,
        OP.i32_load, 2, 0, OP.tee, 10,
        OP.i32_const, 0, OP.i32_ne,
        OP.get, 5, OP.i32_const, 0, OP.i32_ne, OP.i32_and,
        OP.if_, 0x40,
          // ---- O(K*L) SPARSE SIGNED MONTGOMERY REDUCTION ----
          OP.get, 11, OP.i32_const, 4, OP.i32_add, OP.set, 11, // spBase = nP + 4*L + 4 -> [p0, c0, p1, c1, ...]
          OP.get, 3, OP.i32_const, 1, OP.i32_shl, OP.set, 9,   // 2*L
          OP.i32_const, 0, OP.set, 6,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 6, OP.get, 9, OP.i32_ge_u, OP.br_if, 1,
            OP.get, 5, OP.get, 6, OP.i32_const, 3, OP.i32_shl, OP.i32_add,
            OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
            OP.i64_store, 2, 0,
            OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
          OP.end, OP.end,
          OP.get, 5, OP.get, 9, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_const, 0, OP.i64_store, 2, 0,
          OP.get, 5, OP.get, 9, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_const, 0, OP.i64_store, 2, 8,
          OP.i64_const, 0, OP.set, 13, // carry = 0
          OP.i32_const, 0, OP.set, 6,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
            // val = acc64[i] + carry; lo32 = u64(u32(val)); carry = val >>_s 32
            OP.get, 5, OP.get, 6, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_load, 2, 0,
            OP.get, 13, OP.i64_add, OP.set, 15,
            OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 13,
            OP.get, 15, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.set, 15, // lo32
            OP.get, 15, OP.get, 14, OP.i64_mul, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.tee, 12,
            OP.i64_eqz, OP.if_, 0x40, OP.else_,
              // k = 0: carry += (lo32 + u0 * c0) >>_s 32
              OP.get, 13,
              OP.get, 15, OP.get, 12, OP.get, 11, OP.i64_load32_s, 2, 4, OP.i64_mul, OP.i64_add,
              OP.i64_const, 32, OP.i64_shr_s, OP.i64_add, OP.set, 13,
              // k = 1 .. K - 1
              OP.i32_const, 1, OP.set, 7,
              OP.block, 0x40, OP.loop, 0x40,
                OP.get, 7, OP.get, 10, OP.i32_ge_u, OP.br_if, 1,
                OP.get, 11, OP.get, 7, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.set, 8, // spBase + 8*k
                // prod = u0 * ck
                OP.get, 12, OP.get, 8, OP.i64_load32_s, 2, 4, OP.i64_mul, OP.set, 15,
                // posP = accP + ((i + pk) << 3)
                OP.get, 5, OP.get, 6, OP.get, 8, OP.i32_load, 2, 0, OP.i32_add, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.set, 8,
                OP.get, 8, OP.get, 8, OP.i64_load, 2, 0, OP.get, 15, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.i64_add, OP.i64_store, 2, 0,
                OP.get, 8, OP.get, 8, OP.i64_load, 2, 8, OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.i64_add, OP.i64_store, 2, 8,
                OP.get, 7, OP.i32_const, 1, OP.i32_add, OP.set, 7, OP.br, 0,
              OP.end, OP.end,
            OP.end,
            OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
          OP.end, OP.end,
          // Release upper half acc64[L .. 2*L] -> tP[L .. 2*L]
          OP.get, 3, OP.set, 6,
          OP.get, 9, OP.i32_const, 1, OP.i32_add, OP.set, 9, // 2*L + 1
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 6, OP.get, 9, OP.i32_ge_u, OP.br_if, 1,
            OP.get, 5, OP.get, 6, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_load, 2, 0,
            OP.get, 13, OP.i64_add, OP.set, 15,
            OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 15, OP.i64_store32, 2, 0,
            OP.get, 15, OP.i64_const, 32, OP.i64_shr_s, OP.set, 13,
            OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
          OP.end, OP.end,
        OP.else_,
          // ---- O(L^2) DENSE CIOS MONTGOMERY REDUCTION ----
          OP.i32_const, 0, OP.set, 6,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
            OP.get, 0, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
            OP.get, 14, OP.i64_mul, OP.i32_wrap_i64, OP.i64_extend_i32_u, OP.set, 12,
            OP.i64_const, 0, OP.set, 13, OP.i32_const, 0, OP.set, 7,
            OP.block, 0x40, OP.loop, 0x40,
              OP.get, 7, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
              OP.get, 0, OP.get, 6, OP.get, 7, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 8,
              OP.get, 8, OP.i64_load32_u, 2, 0,
              OP.get, 12, OP.get, 1, OP.get, 7, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_mul,
              OP.i64_add, OP.get, 13, OP.i64_add, OP.set, 13,
              OP.get, 8, OP.get, 13, OP.i64_store32, 2, 0,
              OP.get, 13, OP.i64_const, 32, OP.i64_shr_u, OP.set, 13,
              OP.get, 7, OP.i32_const, 1, OP.i32_add, OP.set, 7, OP.br, 0,
            OP.end, OP.end,
            OP.get, 6, OP.get, 3, OP.i32_add, OP.set, 7,
            OP.block, 0x40, OP.loop, 0x40,
              OP.get, 13, OP.i64_eqz, OP.br_if, 1,
              OP.get, 0, OP.get, 7, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.set, 8,
              OP.get, 8, OP.i64_load32_u, 2, 0, OP.get, 13, OP.i64_add, OP.set, 13,
              OP.get, 8, OP.get, 13, OP.i64_store32, 2, 0,
              OP.get, 13, OP.i64_const, 32, OP.i64_shr_u, OP.set, 13,
              OP.get, 7, OP.i32_const, 1, OP.i32_add, OP.set, 7, OP.br, 0,
            OP.end, OP.end,
            OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
          OP.end, OP.end,
        OP.end,
        OP.get, 0, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.i32_const, 0, OP.i32_ne, OP.set, 9,
        OP.get, 9, OP.i32_eqz, OP.if_, 0x40,
          OP.i32_const, 1, OP.set, 9, OP.get, 3, OP.set, 6,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 6, OP.i32_eqz, OP.br_if, 1,
            OP.get, 6, OP.i32_const, 1, OP.i32_sub, OP.set, 6,
            OP.get, 0, OP.get, 6, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 7,
            OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0, OP.set, 8,
            OP.get, 7, OP.get, 8, OP.i32_ne, OP.if_, 0x40, OP.get, 7, OP.get, 8, OP.i32_ge_u, OP.set, 9, OP.br, 2, OP.end, OP.br, 0,
          OP.end, OP.end,
        OP.end,
        OP.get, 9, OP.if_, 0x40,
          OP.i64_const, 0, OP.set, 13, OP.i32_const, 0, OP.set, 6,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
            OP.get, 0, OP.get, 6, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
            OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
            OP.get, 13, OP.i64_add, OP.set, 13,
            OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 13, OP.i64_store32, 2, 0,
            OP.get, 13, OP.i64_const, 32, OP.i64_shr_s, OP.set, 13,
            OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
          OP.end, OP.end,
        OP.else_,
          OP.i32_const, 0, OP.set, 6,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 6, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
            OP.get, 2, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
            OP.get, 0, OP.get, 6, OP.get, 3, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
            OP.i32_store, 2, 0,
            OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6, OP.br, 0,
          OP.end, OP.end,
        OP.end
      ];

      var f5 = [
        OP.get, 5, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i32_const, 32, OP.i32_add, OP.set, 6,
        OP.get, 0, OP.get, 5, OP.get, 3, OP.get, 6, OP.i32_const, 0, OP.call, 2,
        OP.get, 5, OP.get, 1, OP.get, 2, OP.get, 3, OP.get, 4, OP.get, 6, OP.call, 4
      ];

      var f6 = [
        OP.get, 6, OP.get, 4, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i32_const, 32, OP.i32_add, OP.set, 8,
        OP.get, 0, OP.get, 1, OP.get, 6, OP.get, 4, OP.get, 8, OP.call, 3,
        OP.get, 6, OP.get, 2, OP.get, 3, OP.get, 4, OP.get, 5, OP.get, 8, OP.call, 4
      ];

      var f7 = [
        OP.i64_const, 0, OP.set, 7, OP.i32_const, 0, OP.set, 5,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 5, OP.get, 4, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
          OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
          OP.get, 7, OP.i64_add, OP.set, 7,
          OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 7, OP.i64_store32, 2, 0,
          OP.get, 7, OP.i64_const, 32, OP.i64_shr_u, OP.set, 7,
          OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
        OP.end, OP.end,
        OP.get, 7, OP.i32_wrap_i64, OP.set, 6,
        OP.get, 6, OP.i32_eqz, OP.if_, 0x40,
          OP.i32_const, 1, OP.set, 6, OP.get, 4, OP.set, 5,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 5, OP.i32_eqz, OP.br_if, 1,
            OP.get, 5, OP.i32_const, 1, OP.i32_sub, OP.set, 5,
            OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
            OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
            OP.i32_ne, OP.if_, 0x40,
              OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
              OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
              OP.i32_ge_u, OP.set, 6, OP.br, 2,
            OP.end, OP.br, 0,
          OP.end, OP.end,
        OP.end,
        OP.get, 6, OP.if_, 0x40,
          OP.i64_const, 0, OP.set, 7, OP.i32_const, 0, OP.set, 5,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 5, OP.get, 4, OP.i32_ge_u, OP.br_if, 1,
            OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
            OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
            OP.get, 7, OP.i64_add, OP.set, 7,
            OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 7, OP.i64_store32, 2, 0,
            OP.get, 7, OP.i64_const, 32, OP.i64_shr_s, OP.set, 7,
            OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
          OP.end, OP.end,
        OP.end
      ];

      var f8 = [
        OP.i64_const, 0, OP.set, 6, OP.i32_const, 0, OP.set, 5,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 5, OP.get, 4, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 0, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
          OP.get, 1, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_sub,
          OP.get, 6, OP.i64_add, OP.set, 6,
          OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 6, OP.i64_store32, 2, 0,
          OP.get, 6, OP.i64_const, 32, OP.i64_shr_s, OP.set, 6,
          OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
        OP.end, OP.end,
        OP.get, 6, OP.i32_wrap_i64, OP.i32_const, 0, OP.i32_lt_s, OP.if_, 0x40,
          OP.i64_const, 0, OP.set, 6, OP.i32_const, 0, OP.set, 5,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 5, OP.get, 4, OP.i32_ge_u, OP.br_if, 1,
            OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0,
            OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_u, 2, 0, OP.i64_add,
            OP.get, 6, OP.i64_add, OP.set, 6,
            OP.get, 3, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 6, OP.i64_store32, 2, 0,
            OP.get, 6, OP.i64_const, 32, OP.i64_shr_u, OP.set, 6,
            OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5, OP.br, 0,
          OP.end, OP.end,
        OP.end
      ];

      // Func 9: montPow(0:baseP, 1:expP, 2:startBit, 3:bitCount, 4:nP, 5:outP, 6:L, 7:np0, 8:scrP, 9:_d)
      // Locals: 10:curBit, 11:rem
      var f9 = [
        OP.get, 2, OP.set, 10,
        OP.get, 3, OP.set, 11,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 11, OP.i32_const, 0, OP.i32_le_u, OP.br_if, 1,
          OP.get, 5, OP.get, 4, OP.get, 5, OP.get, 6, OP.get, 7, OP.get, 8, OP.call, 5,
          OP.get, 1, OP.get, 10, OP.i32_const, 5, OP.i32_shr_u, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
          OP.get, 10, OP.i32_const, 31, OP.i32_and, OP.i32_shr_u, OP.i32_const, 1, OP.i32_and,
          OP.if_, 0x40,
            OP.get, 0, OP.i32_eqz, OP.if_, 0x40,
              OP.get, 5, OP.get, 5, OP.get, 4, OP.get, 5, OP.get, 6, OP.call, 7,
            OP.else_,
              OP.get, 5, OP.get, 0, OP.get, 4, OP.get, 5, OP.get, 6, OP.get, 7, OP.get, 8, OP.i32_const, 0, OP.call, 6,
            OP.end,
          OP.end,
          OP.get, 10, OP.i32_const, 1, OP.i32_sub, OP.set, 10,
          OP.get, 11, OP.i32_const, 1, OP.i32_sub, OP.set, 11,
          OP.br, 0,
        OP.end, OP.end
      ];

      // Func 10: montSqrChain(0:xP, 1:prev1P, 2:prev2P, 3:iters, 4:nP, 5:L, 6:np0, 7:scrP)
      // Locals: 8:it, 9:k
      var f10 = [
        OP.i32_const, 0, OP.set, 8,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 8, OP.get, 3, OP.i32_ge_u, OP.br_if, 1,
          OP.get, 1, OP.i32_const, 0, OP.i32_ne, OP.if_, 0x40,
            OP.get, 8, OP.i32_const, 2, OP.i32_add, OP.get, 3, OP.i32_ge_u, OP.if_, 0x40,
              OP.i32_const, 0, OP.set, 9,
              OP.block, 0x40, OP.loop, 0x40,
                OP.get, 9, OP.get, 5, OP.i32_ge_u, OP.br_if, 1,
                OP.get, 2, OP.get, 9, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
                OP.get, 1, OP.get, 9, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
                OP.i32_store, 2, 0,
                OP.get, 1, OP.get, 9, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
                OP.get, 0, OP.get, 9, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
                OP.i32_store, 2, 0,
                OP.get, 9, OP.i32_const, 1, OP.i32_add, OP.set, 9, OP.br, 0,
              OP.end, OP.end,
            OP.end,
          OP.end,
          OP.get, 0, OP.get, 4, OP.get, 0, OP.get, 5, OP.get, 6, OP.get, 7, OP.call, 5,
          OP.get, 8, OP.i32_const, 1, OP.i32_add, OP.set, 8, OP.br, 0,
        OP.end, OP.end
      ];

      // Func 11: sl2LucasChain(0:vkP, 1:vk1P, 2:pMontP, 3:twoMontP, 4:expP, 5:startBit, 6:bitCount, 7:nP, 8:L, 9:np0, 10:scrP)
      // Locals: 11:curBit, 12:rem, 13:tmpP, 14:inScr, 15:k
      var f11 = [
        OP.get, 10, OP.set, 13,
        OP.get, 10, OP.get, 8, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_const, 16, OP.i32_add, OP.set, 14,
        OP.get, 5, OP.set, 11,
        OP.get, 6, OP.set, 12,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 12, OP.i32_const, 0, OP.i32_le_u, OP.br_if, 1,
          OP.get, 0, OP.get, 1, OP.get, 7, OP.get, 13, OP.get, 8, OP.get, 9, OP.get, 14, OP.i32_const, 0, OP.call, 6,
          OP.get, 13, OP.get, 2, OP.get, 7, OP.get, 13, OP.get, 8, OP.call, 8,
          OP.get, 4, OP.get, 11, OP.i32_const, 5, OP.i32_shr_u, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
          OP.get, 11, OP.i32_const, 31, OP.i32_and, OP.i32_shr_u, OP.i32_const, 1, OP.i32_and,
          OP.if_, 0x40,
            OP.get, 1, OP.get, 7, OP.get, 1, OP.get, 8, OP.get, 9, OP.get, 14, OP.call, 5,
            OP.get, 1, OP.get, 3, OP.get, 7, OP.get, 1, OP.get, 8, OP.call, 8,
            OP.i32_const, 0, OP.set, 15,
            OP.block, 0x40, OP.loop, 0x40,
              OP.get, 15, OP.get, 8, OP.i32_ge_u, OP.br_if, 1,
              OP.get, 0, OP.get, 15, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
              OP.get, 13, OP.get, 15, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
              OP.i32_store, 2, 0,
              OP.get, 15, OP.i32_const, 1, OP.i32_add, OP.set, 15, OP.br, 0,
            OP.end, OP.end,
          OP.else_,
            OP.get, 0, OP.get, 7, OP.get, 0, OP.get, 8, OP.get, 9, OP.get, 14, OP.call, 5,
            OP.get, 0, OP.get, 3, OP.get, 7, OP.get, 0, OP.get, 8, OP.call, 8,
            OP.i32_const, 0, OP.set, 15,
            OP.block, 0x40, OP.loop, 0x40,
              OP.get, 15, OP.get, 8, OP.i32_ge_u, OP.br_if, 1,
              OP.get, 1, OP.get, 15, OP.i32_const, 2, OP.i32_shl, OP.i32_add,
              OP.get, 13, OP.get, 15, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
              OP.i32_store, 2, 0,
              OP.get, 15, OP.i32_const, 1, OP.i32_add, OP.set, 15, OP.br, 0,
            OP.end, OP.end,
          OP.end,
          OP.get, 11, OP.i32_const, 1, OP.i32_sub, OP.set, 11,
          OP.get, 12, OP.i32_const, 1, OP.i32_sub, OP.set, 12,
          OP.br, 0,
        OP.end, OP.end
      ];

      var code = secWasm(10, [12].concat(
        encFn([[4, I32], [2, I64]], f0),
        encFn([[4, I32], [3, I64]], f1),
        encFn([[8, I32], [2, I64]], f2),
        encFn([[10, I32], [2, I64]], f3),
        encFn([[6, I32], [4, I64]], f4),
        encFn([[1, I32]], f5),
        encFn([[1, I32]], f6),
        encFn([[2, I32], [1, I64]], f7),
        encFn([[1, I32], [1, I64]], f8),
        encFn([[2, I32]], f9),
        encFn([[2, I32]], f10),
        encFn([[5, I32]], f11)
      ));
      var bytes = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00].concat(types, funcs, mems, exps, code));
      var inst = new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports;
      return { exports: inst, u32: new Uint32Array(inst.mem.buffer), byteLength: bytes.length };
    }

    var WASM = buildWasmALU();

    // ========================================================================
    // 2. Tier-2B: Self-Seeded 0x40 Proth-NTT (< 94,906,265, L04_EXT_PROTH_Z2)
    //    Certified 26-bit 0x40 Proth primes:
    //      P0 = 25*2^20 + 1 = 26,214,401 (g=3)
    //      P1 = 27*2^20 + 1 = 28,311,553 (g=5)
    //      P2 = 67*2^20 + 1 = 70,254,593 (g=3)
    // ========================================================================
    var NTT_P0 = 26214401, NTT_G0 = 3;
    var NTT_P1 = 28311553, NTT_G1 = 5;
    var NTT_P2 = 70254593, NTT_G2 = 3;

    function modPowSafe53(base, exp, mod) {
      var res = 1, b = ((base % mod) + mod) % mod, e = exp;
      while (e > 0) {
        if (e & 1) res = (res * b) % mod;
        e = Math.trunc(e / 2);
        if (e > 0) b = (b * b) % mod;
      }
      return res;
    }
    function modInvNum(a, m) {
      var t = 0, nt = 1, r = m, nr = ((a % m) + m) % m;
      while (nr !== 0) {
        var q = Math.trunc(r / nr);
        var tt = t - q * nt; t = nt; nt = tt;
        var tr = r - q * nr; r = nr; nr = tr;
      }
      if (r > 1) throw new Error("Non-invertible");
      return t < 0 ? t + m : t;
    }

    var NTT_INV01 = modInvNum(NTT_P0, NTT_P1);
    var NTT_INV01_2 = modInvNum((NTT_P0 * NTT_P1) % NTT_P2, NTT_P2);
    var NTT_P01_LO = (NTT_P0 * NTT_P1) & 0xFFFF;
    var NTT_P01_MID = (Math.trunc((NTT_P0 * NTT_P1) / 65536)) & 0xFFFF;
    var NTT_P01_HI = Math.trunc((NTT_P0 * NTT_P1) / 4294967296);

    function nttTransform(a, n, mod, gPrim, invert) {
      for (var i = 1, j = 0; i < n; i++) {
        var bit = n >>> 1;
        for (; j & bit; bit >>>= 1) j ^= bit;
        j ^= bit;
        if (i < j) { var t = a[i]; a[i] = a[j]; a[j] = t; }
      }
      var rootOrder = mod - 1;
      for (var len = 2; len <= n; len <<= 1) {
        var wlen = modPowSafe53(gPrim, Math.trunc(rootOrder / len), mod);
        if (invert) wlen = modInvNum(wlen, mod);
        var half = len >>> 1;
        for (var i2 = 0; i2 < n; i2 += len) {
          var w = 1;
          for (var j2 = 0; j2 < half; j2++) {
            var u = a[i2 + j2], v = (a[i2 + j2 + half] * w) % mod;
            var s = u + v; if (s >= mod) s -= mod;
            var d = u - v; if (d < 0) d += mod;
            a[i2 + j2] = s; a[i2 + j2 + half] = d;
            w = (w * wlen) % mod;
          }
        }
      }
      if (invert) {
        var nInv = modInvNum(n, mod);
        for (var k = 0; k < n; k++) a[k] = (a[k] * nInv) % mod;
      }
    }

    function prothNttMulU32(a32, b32) {
      var isSqr = (a32 === b32);
      var la16 = a32.length * 2, lb16 = b32.length * 2, tot16 = la16 + lb16;
      var n = 1; while (n < tot16) n <<= 1;
      var A0 = new Uint32Array(n), A1 = new Uint32Array(n), A2 = new Uint32Array(n);
      for (var i = 0; i < a32.length; i++) {
        var w = a32[i] >>> 0, lo = w & 0xFFFF, hi = w >>> 16;
        A0[2 * i] = lo; A0[2 * i + 1] = hi;
        A1[2 * i] = lo; A1[2 * i + 1] = hi;
        A2[2 * i] = lo; A2[2 * i + 1] = hi;
      }
      nttTransform(A0, n, NTT_P0, NTT_G0, false);
      nttTransform(A1, n, NTT_P1, NTT_G1, false);
      nttTransform(A2, n, NTT_P2, NTT_G2, false);
      if (isSqr) {
        for (var k = 0; k < n; k++) {
          A0[k] = (A0[k] * A0[k]) % NTT_P0;
          A1[k] = (A1[k] * A1[k]) % NTT_P1;
          A2[k] = (A2[k] * A2[k]) % NTT_P2;
        }
      } else {
        var B0 = new Uint32Array(n), B1 = new Uint32Array(n), B2 = new Uint32Array(n);
        for (var j = 0; j < b32.length; j++) {
          var wb = b32[j] >>> 0, lob = wb & 0xFFFF, hib = wb >>> 16;
          B0[2 * j] = lob; B0[2 * j + 1] = hib;
          B1[2 * j] = lob; B1[2 * j + 1] = hib;
          B2[2 * j] = lob; B2[2 * j + 1] = hib;
        }
        nttTransform(B0, n, NTT_P0, NTT_G0, false);
        nttTransform(B1, n, NTT_P1, NTT_G1, false);
        nttTransform(B2, n, NTT_P2, NTT_G2, false);
        for (var m = 0; m < n; m++) {
          A0[m] = (A0[m] * B0[m]) % NTT_P0;
          A1[m] = (A1[m] * B1[m]) % NTT_P1;
          A2[m] = (A2[m] * B2[m]) % NTT_P2;
        }
      }
      nttTransform(A0, n, NTT_P0, NTT_G0, true);
      nttTransform(A1, n, NTT_P1, NTT_G1, true);
      nttTransform(A2, n, NTT_P2, NTT_G2, true);
      var out16 = new Uint16Array(tot16 + 4), c0 = 0, c1 = 0, c2 = 0;
      for (var p = 0; p < tot16; p++) {
        var r0 = A0[p], r1 = A1[p], r2 = A2[p];
        var x1 = (((r1 - r0 + NTT_P1) % NTT_P1) * NTT_INV01) % NTT_P1;
        var v01 = r0 + x1 * NTT_P0;
        var v01Mod2 = v01 % NTT_P2;
        var x2 = (((r2 - v01Mod2 + NTT_P2) % NTT_P2) * NTT_INV01_2) % NTT_P2;
        var vLo = v01 & 0xFFFF, vMid = (Math.trunc(v01 / 65536)) & 0xFFFF, vHi = Math.trunc(v01 / 4294967296);
        var s0 = vLo + x2 * NTT_P01_LO + c0;
        out16[p] = s0 & 0xFFFF;
        var s1 = vMid + x2 * NTT_P01_MID + c1 + Math.trunc(s0 / 65536);
        c0 = s1 & 0xFFFF;
        var s2 = vHi + x2 * NTT_P01_HI + c2 + Math.trunc(s1 / 65536);
        c1 = s2 & 0xFFFF;
        c2 = Math.trunc(s2 / 65536);
      }
      var n32 = (tot16 + 1) >>> 1, res32 = new Uint32Array(n32);
      for (var u = 0; u < n32; u++) res32[u] = ((out16[2 * u + 1] << 16) | out16[2 * u]) >>> 0;
      var rl = res32.length; while (rl > 0 && res32[rl - 1] === 0) rl--;
      return rl === res32.length ? res32 : res32.slice(0, rl);
    }

    function trimU32(a) {
      var n = a.length;
      while (n > 0 && a[n - 1] === 0) n--;
      return n === 0 ? EMPTY_U32 : (n === a.length ? a : a.slice(0, n));
    }

    function ZInt(sign, limbs) {
      var d = trimU32(limbs);
      this.s = d.length === 0 ? 0 : (sign < 0 ? -1 : 1);
      this.d = d;
    }

    var Z0 = new ZInt(0, EMPTY_U32);
    var Z1 = new ZInt(1, new Uint32Array([1]));
    var Z2 = new ZInt(1, new Uint32Array([2]));
    var Z_M1 = new ZInt(-1, new Uint32Array([1]));
    var SMALL_Z = new Array(129);
    SMALL_Z[0] = Z0; SMALL_Z[1] = Z1; SMALL_Z[2] = Z2;
    for (var smI = 3; smI <= 128; smI++) SMALL_Z[smI] = new ZInt(1, new Uint32Array([smI]));

    function fromNum(n) {
      var raw = Math.trunc(Number(n) || 0);
      if (raw === 0) return Z0;
      var sg = raw < 0 ? -1 : 1, v = sg < 0 ? -raw : raw;
      if (sg === 1 && v <= 128 && (v | 0) === v) return SMALL_Z[v];
      var lo = (v % TWO32) >>> 0, hi = Math.trunc(v / TWO32) >>> 0;
      return hi === 0 ? new ZInt(sg, new Uint32Array([lo])) : new ZInt(sg, new Uint32Array([lo, hi]));
    }

    function cmpMag(a, b) {
      var la = a.length, lb = b.length;
      if (la !== lb) return la < lb ? -1 : 1;
      for (var i = la - 1; i >= 0; i--) if (a[i] !== b[i]) return (a[i] >>> 0) < (b[i] >>> 0) ? -1 : 1;
      return 0;
    }

    function addMag(a, b) {
      if (a.length < b.length) { var t = a; a = b; b = t; }
      var la = a.length, lb = b.length;
      if (lb === 0) return a;
      var out = new Uint32Array(la + 1), c = 0, i = 0;
      for (; i < lb; i++) { var s = (a[i] >>> 0) + (b[i] >>> 0) + c; out[i] = s >>> 0; c = s >= TWO32 ? 1 : 0; }
      for (; i < la; i++) { var s2 = (a[i] >>> 0) + c; out[i] = s2 >>> 0; c = s2 >= TWO32 ? 1 : 0; }
      out[la] = c;
      return trimU32(out);
    }

    function subMag(a, b) {
      var la = a.length, lb = b.length, out = new Uint32Array(la), bor = 0, i = 0;
      for (; i < lb; i++) { var d = (a[i] >>> 0) - (b[i] >>> 0) - bor; if (d < 0) { d += TWO32; bor = 1; } else bor = 0; out[i] = d >>> 0; }
      for (; i < la; i++) { var d2 = (a[i] >>> 0) - bor; if (d2 < 0) { d2 += TWO32; bor = 1; } else bor = 0; out[i] = d2 >>> 0; }
      return trimU32(out);
    }

    // 33-bit-safe split-16 small multiplier (uses Math.trunc(p1 / TWO16), never p1 >>> 16!)
    function mulMagSmall(a, mIn) {
      var m = mIn >>> 0;
      if (m === 0 || a.length === 0) return EMPTY_U32;
      if (m === 1) return a;
      var mLo = m & 0xFFFF, mHi = m >>> 16;
      var out = new Uint32Array(a.length + 1), carry = 0;
      for (var i = 0; i < a.length; i++) {
        var w = a[i] >>> 0, wLo = w & 0xFFFF, wHi = w >>> 16;
        var p0 = wLo * mLo, p1 = wLo * mHi + wHi * mLo, p2 = wHi * mHi;
        var lo = p0 + ((p1 % TWO16) * TWO16) + carry;
        out[i] = lo >>> 0;
        carry = Math.trunc(lo / TWO32) + p2 + Math.trunc(p1 / TWO16);
      }
      out[a.length] = carry >>> 0;
      return trimU32(out);
    }

    function karPadLen(rawL) {
      if (rawL <= 24) return rawL;
      var align = 2, cap = 48;
      while (rawL > cap) { align <<= 1; cap <<= 1; }
      return (rawL + align - 1) & ~(align - 1);
    }

    function mulMag(a, b) {
      var la = a.length, lb = b.length;
      if (la === 0 || lb === 0) return EMPTY_U32;
      if (la === 1) return mulMagSmall(b, a[0]);
      if (lb === 1) return mulMagSmall(a, b[0]);
      if ((la + lb) > 2048) return prothNttMulU32(a, b);
      if (WASM && (la + lb) <= 8192) {
        var u = WASM.u32, ex = WASM.exports;
        var mx = la > lb ? la : lb, mn = la < lb ? la : lb;
        if (mx > 24 && mn * 2 >= mx) {
          var L = karPadLen(mx);
          u.fill(0, 0, 2 * L);
          u.set(a, 0); u.set(b, L);
          var outOff = 2 * L, scrOff = 4 * L + 16;
          ex.karMul(0, L * 4, outOff * 4, L, scrOff * 4);
          return trimU32(u.slice(outOff, outOff + la + lb));
        }
        u.set(a, 0); u.set(b, la);
        var outO = la + lb;
        ex.mulBase(0, la, la * 4, lb, outO * 4);
        return trimU32(u.slice(outO, outO + la + lb));
      }
      var out = new Uint32Array(la + lb);
      for (var i = 0; i < la; i++) {
        var ai = a[i] >>> 0, aLo = ai & 0xFFFF, aHi = ai >>> 16, c = 0;
        for (var j = 0; j < lb; j++) {
          var bj = b[j] >>> 0, bLo = bj & 0xFFFF, bHi = bj >>> 16;
          var p0 = aLo * bLo, p1a = aLo * bHi, p1b = aHi * bLo, p2 = aHi * bHi;
          var ex0 = out[i + j] >>> 0;
          var lo16 = (p0 & 0xFFFF) + (ex0 & 0xFFFF) + (c & 0xFFFF);
          var mid16 = (p0 >>> 16) + (p1a & 0xFFFF) + (p1b & 0xFFFF) + (ex0 >>> 16) + (c >>> 16) + (lo16 >>> 16);
          out[i + j] = (((mid16 & 0xFFFF) << 16) | (lo16 & 0xFFFF)) >>> 0;
          c = p2 + (p1a >>> 16) + (p1b >>> 16) + (mid16 >>> 16);
        }
        out[i + lb] = c >>> 0;
      }
      return trimU32(out);
    }

    function sqrMag(a) {
      var la = a.length;
      if (la === 0) return EMPTY_U32;
      if (la === 1) return mulMagSmall(a, a[0]);
      if (la > 1024) return prothNttMulU32(a, a);
      if (WASM && la <= 4096) {
        var u = WASM.u32, ex = WASM.exports;
        var L = karPadLen(la);
        if (L > la) u.fill(0, la, L);
        u.set(a, 0);
        var outOff = L + 4, scrOff = 3 * L + 16;
        ex.karSqr(0, outOff * 4, L, scrOff * 4, 0);
        return trimU32(u.slice(outOff, outOff + 2 * la));
      }
      return mulMag(a, a);
    }

    function shlMag(a, bits) {
      if (a.length === 0 || bits <= 0) return a;
      var w = bits >>> 5, r = bits & 31, la = a.length;
      var out = new Uint32Array(la + w + (r ? 1 : 0));
      if (r === 0) { out.set(a, w); return trimU32(out); }
      var c = 0;
      for (var i = 0; i < la; i++) {
        var v = a[i] >>> 0;
        out[i + w] = ((v << r) | c) >>> 0;
        c = v >>> (32 - r);
      }
      out[la + w] = c >>> 0;
      return trimU32(out);
    }

    function shrMag(a, bits) {
      if (a.length === 0 || bits <= 0) return a;
      var w = bits >>> 5, r = bits & 31, la = a.length;
      if (w >= la) return EMPTY_U32;
      var nl = la - w, out = new Uint32Array(nl);
      if (r === 0) { for (var k = 0; k < nl; k++) out[k] = a[k + w]; return trimU32(out); }
      for (var i = 0; i < nl; i++) {
        var lo = (a[i + w] >>> 0) >>> r;
        var hi = (i + w + 1 < la) ? ((a[i + w + 1] >>> 0) << (32 - r)) : 0;
        out[i] = (lo | hi) >>> 0;
      }
      return trimU32(out);
    }

    function divmodMagSmall(a, dSmall) {
      var dv = dSmall >>> 0, la = a.length;
      if (dv === 0) throw new Error("Division by zero");
      if (la === 0) return [EMPTY_U32, 0];
      var q = new Uint32Array(la), rem = 0;
      if (dv <= 2097151) {
        for (var i = la - 1; i >= 0; i--) {
          var cur = rem * TWO32 + (a[i] >>> 0);
          var qi = Math.trunc(cur / dv);
          q[i] = qi >>> 0;
          rem = cur - qi * dv;
        }
        return [trimU32(q), rem];
      }
      for (var j = la - 1; j >= 0; j--) {
        var w = a[j] >>> 0;
        var c1 = rem * TWO16 + (w >>> 16), q1 = Math.trunc(c1 / dv); rem = c1 - q1 * dv;
        var c0 = rem * TWO16 + (w & 0xFFFF), q0 = Math.trunc(c0 / dv); rem = c0 - q0 * dv;
        q[j] = ((q1 << 16) | q0) >>> 0;
      }
      return [trimU32(q), rem];
    }

    function modMagSmall(a, dv) {
      var la = a.length, rem = 0;
      if (dv <= 2097151) {
        for (var i = la - 1; i >= 0; i--) rem = (rem * TWO32 + (a[i] >>> 0)) % dv;
        return rem;
      }
      for (var j = la - 1; j >= 0; j--) {
        var w = a[j] >>> 0;
        rem = (rem * TWO16 + (w >>> 16)) % dv;
        rem = (rem * TWO16 + (w & 0xFFFF)) % dv;
      }
      return rem;
    }

    function toU16(a32) {
      var n = a32.length * 2, u = new Uint16Array(n);
      for (var i = 0; i < a32.length; i++) { var w = a32[i] >>> 0; u[2 * i] = w & 0xFFFF; u[2 * i + 1] = w >>> 16; }
      while (n > 0 && u[n - 1] === 0) n--;
      return u.subarray(0, n);
    }

    function fromU16(u16) {
      var n16 = u16.length;
      while (n16 > 0 && u16[n16 - 1] === 0) n16--;
      if (n16 === 0) return EMPTY_U32;
      var n32 = (n16 + 1) >>> 1, out = new Uint32Array(n32);
      for (var i = 0; i < n32; i++) {
        var lo = u16[2 * i], hi = (2 * i + 1 < n16) ? u16[2 * i + 1] : 0;
        out[i] = ((hi << 16) | lo) >>> 0;
      }
      return trimU32(out);
    }

    function divmodMag(a32, b32) {
      if (b32.length === 0) throw new Error("Division by zero");
      var c = cmpMag(a32, b32);
      if (c < 0) return [EMPTY_U32, a32];
      if (c === 0) return [Z1.d, EMPTY_U32];
      if (b32.length === 1) {
        var ds = divmodMagSmall(a32, b32[0]);
        return [ds[0], ds[1] === 0 ? EMPTY_U32 : new Uint32Array([ds[1] >>> 0])];
      }
      var u0 = toU16(a32), v0 = toU16(b32), n = v0.length, m = u0.length - n;
      var sh = Math.clz32(v0[n - 1]) - 16;
      var v = new Uint16Array(n), u = new Uint16Array(u0.length + 1);
      if (sh > 0) {
        var cv = 0;
        for (var i = 0; i < n; i++) { var wi = (v0[i] << sh) | cv; v[i] = wi & 0xFFFF; cv = wi >>> 16; }
        var cu = 0;
        for (var j = 0; j < u0.length; j++) { var wj = (u0[j] << sh) | cu; u[j] = wj & 0xFFFF; cu = wj >>> 16; }
        u[u0.length] = cu;
      } else { v.set(v0); u.set(u0); }
      var q = new Uint16Array(m + 1), vn1 = v[n - 1], vn2 = v[n - 2];
      for (var k = m; k >= 0; k--) {
        var u2 = u[k + n] * TWO16 + u[k + n - 1];
        var qhat = Math.trunc(u2 / vn1), rhat = u2 - qhat * vn1;
        if (qhat >= TWO16) { qhat = 65535; rhat = u2 - 65535 * vn1; }
        while (rhat < TWO16 && qhat * vn2 > rhat * TWO16 + u[k + n - 2]) { qhat--; rhat += vn1; }
        var bor = 0;
        for (var p = 0; p < n; p++) {
          var prod = qhat * v[p];
          var sub = u[k + p] - (prod & 0xFFFF) - bor;
          u[k + p] = sub & 0xFFFF;
          bor = (prod >>> 16) - (sub >> 16);
        }
        var topSub = u[k + n] - bor;
        if (topSub < 0) {
          qhat--;
          var car = 0;
          for (var p2 = 0; p2 < n; p2++) { var s2 = u[k + p2] + v[p2] + car; u[k + p2] = s2 & 0xFFFF; car = s2 >>> 16; }
          u[k + n] = (topSub + car) & 0xFFFF;
        } else {
          u[k + n] = topSub & 0xFFFF;
        }
        q[k] = qhat;
      }
      if (sh > 0) {
        for (var r = 0; r < n; r++) {
          var loR = u[r] >>> sh, hiR = (r + 1 < n) ? ((u[r + 1] << (16 - sh)) & 0xFFFF) : 0;
          u[r] = loR | hiR;
        }
      }
      return [fromU16(q), fromU16(u.subarray(0, n))];
    }

    ZInt.prototype.isZero = function () { return this.s === 0; };
    ZInt.prototype.isNeg = function () { return this.s < 0; };
    ZInt.prototype.isPos = function () { return this.s > 0; };
    ZInt.prototype.isOdd = function () { return this.s !== 0 && ((this.d[0] & 1) === 1); };
    ZInt.prototype.low32 = function () { return this.s === 0 ? 0 : (this.d[0] >>> 0); };
    ZInt.prototype.mod8 = function () { if (this.s === 0) return 0; var r = this.d[0] & 7; return this.s > 0 ? r : ((8 - r) & 7); };
    ZInt.prototype.mod4 = function () { if (this.s === 0) return 0; var r = this.d[0] & 3; return this.s > 0 ? r : ((4 - r) & 3); };
    ZInt.prototype.neg = function () { return this.s === 0 ? Z0 : new ZInt(-this.s, this.d); };
    ZInt.prototype.abs = function () { return this.s < 0 ? new ZInt(1, this.d) : this; };
    ZInt.prototype.bitLength = function () {
      if (this.s === 0) return 0;
      var n = this.d.length;
      return (n - 1) * 32 + (32 - Math.clz32(this.d[n - 1]));
    };
    ZInt.prototype.ctz = function () {
      if (this.s === 0) return 0;
      for (var i = 0; i < this.d.length; i++) {
        var w = this.d[i] | 0;
        if (w !== 0) return i * 32 + 31 - Math.clz32(w & -w);
      }
      return 0;
    };
    ZInt.prototype.bit = function (k) {
      if (this.s === 0 || k < 0) return 0;
      var w = k >>> 5;
      return w >= this.d.length ? 0 : ((this.d[w] >>> (k & 31)) & 1);
    };
    ZInt.prototype.cmp = function (bIn) {
      var b = from(bIn);
      if (this.s !== b.s) return this.s < b.s ? -1 : 1;
      if (this.s === 0) return 0;
      return this.s > 0 ? cmpMag(this.d, b.d) : -cmpMag(this.d, b.d);
    };
    ZInt.prototype.eq = function (b) { return this.cmp(b) === 0; };
    ZInt.prototype.lt = function (b) { return this.cmp(b) < 0; };
    ZInt.prototype.le = function (b) { return this.cmp(b) <= 0; };
    ZInt.prototype.gt = function (b) { return this.cmp(b) > 0; };
    ZInt.prototype.ge = function (b) { return this.cmp(b) >= 0; };
    ZInt.prototype.add = function (bIn) {
      var b = from(bIn);
      if (this.s === 0) return b;
      if (b.s === 0) return this;
      if (this.s === b.s) return new ZInt(this.s, addMag(this.d, b.d));
      var c = cmpMag(this.d, b.d);
      if (c === 0) return Z0;
      return c > 0 ? new ZInt(this.s, subMag(this.d, b.d)) : new ZInt(b.s, subMag(b.d, this.d));
    };
    ZInt.prototype.sub = function (bIn) { return this.add(from(bIn).neg()); };
    ZInt.prototype.mul = function (bIn) {
      var b = from(bIn);
      if (this.s === 0 || b.s === 0) return Z0;
      return new ZInt(this.s * b.s, mulMag(this.d, b.d));
    };
    ZInt.prototype.mulSmall = function (mIn) {
      var m = Math.trunc(mIn);
      if (this.s === 0 || m === 0) return Z0;
      var sg = m < 0 ? -this.s : this.s, u = m < 0 ? -m : m;
      if (u <= 0xFFFFFFFF) return new ZInt(sg, mulMagSmall(this.d, u));
      return this.mul(fromNum(m));
    };
    ZInt.prototype.sqr = function () { return this.s === 0 ? Z0 : new ZInt(1, sqrMag(this.d)); };
    ZInt.prototype.shl = function (bits) {
      if (this.s === 0 || bits === 0) return this;
      if (bits < 0) return this.shr(-bits);
      return new ZInt(this.s, shlMag(this.d, bits));
    };
    ZInt.prototype.shr = function (bits) {
      if (this.s === 0 || bits === 0) return this;
      if (bits < 0) return this.shl(-bits);
      var q = shrMag(this.d, bits);
      if (this.s > 0) return q.length === 0 ? Z0 : new ZInt(1, q);
      var w = bits >>> 5, r = bits & 31, hasRem = false;
      for (var i = 0; i < Math.min(w, this.d.length); i++) if (this.d[i] !== 0) { hasRem = true; break; }
      if (!hasRem && r > 0 && w < this.d.length && ((this.d[w] & ((1 << r) - 1)) !== 0)) hasRem = true;
      if (!hasRem) return q.length === 0 ? Z0 : new ZInt(-1, q);
      return new ZInt(-1, addMag(q, Z1.d));
    };
    ZInt.prototype.andMask = function (bits) {
      if (bits <= 0 || this.s === 0) return Z0;
      var w = bits >>> 5, r = bits & 31, need = w + (r ? 1 : 0);
      if (this.s > 0) {
        if (this.d.length < need || (this.d.length === need && r > 0 && (this.d[w] >>> r) === 0)) return this;
        var out = new Uint32Array(Math.min(this.d.length, need));
        for (var i = 0; i < out.length; i++) out[i] = this.d[i];
        if (r > 0 && w < out.length) out[w] &= ((1 << r) - 1) >>> 0;
        return new ZInt(1, out);
      }
      var lowPos = new ZInt(1, this.d).andMask(bits);
      if (lowPos.s === 0) return Z0;
      return shl1(bits).sub(lowPos);
    };
    ZInt.prototype.divmod = function (bIn) {
      var b = from(bIn);
      if (b.s === 0) throw new Error("Division by zero");
      if (this.s === 0) return [Z0, Z0];
      var qr = divmodMag(this.d, b.d);
      var q = qr[0].length === 0 ? Z0 : new ZInt(this.s * b.s, qr[0]);
      var r = qr[1].length === 0 ? Z0 : new ZInt(this.s, qr[1]);
      return [q, r];
    };
    ZInt.prototype.div = function (b) { return this.divmod(b)[0]; };
    ZInt.prototype.mod = function (b) { return this.divmod(b)[1]; };
    ZInt.prototype.pyMod = function (mIn) {
      var m = from(mIn), r = this.divmod(m)[1];
      return r.s < 0 ? r.add(m) : r;
    };
    ZInt.prototype.modSmall = function (qNum) {
      if (this.s === 0) return 0;
      var r = modMagSmall(this.d, qNum);
      return this.s > 0 ? r : (r === 0 ? 0 : qNum - r);
    };
    ZInt.prototype.toNumber = function () {
      if (this.s === 0) return 0;
      var v = 0;
      for (var i = this.d.length - 1; i >= 0; i--) v = v * TWO32 + (this.d[i] >>> 0);
      return this.s < 0 ? -v : v;
    };
    ZInt.prototype.toString = function (radix) {
      var rad = radix || 10;
      if (this.s === 0) return "0";
      var signStr = this.s < 0 ? "-" : "";
      if (rad === 16) {
        var n = this.d.length, s16 = (this.d[n - 1] >>> 0).toString(16);
        for (var i = n - 2; i >= 0; i--) s16 += (this.d[i] >>> 0).toString(16).padStart(8, "0");
        return signStr + s16;
      }
      if (rad === 2) {
        var n2 = this.d.length, s2 = (this.d[n2 - 1] >>> 0).toString(2);
        for (var j = n2 - 2; j >= 0; j--) s2 += (this.d[j] >>> 0).toString(2).padStart(32, "0");
        return signStr + s2;
      }
      var nL = this.d.length, cap = Math.trunc((nL * 32 * 30103) / 600000) + 4;
      var dec = new Uint32Array(cap), dLen = 1;
      for (var k = nL - 1; k >= 0; k--) {
        var carry = this.d[k] >>> 0;
        for (var m = 0; m < dLen; m++) {
          var cur = dec[m] * TWO32 + carry;
          var qd = Math.trunc(cur / 1000000);
          dec[m] = cur - qd * 1000000;
          carry = qd;
        }
        while (carry > 0) { dec[dLen++] = carry % 1000000; carry = Math.trunc(carry / 1000000); }
      }
      while (dLen > 1 && dec[dLen - 1] === 0) dLen--;
      var out = String(dec[dLen - 1]);
      for (var p = dLen - 2; p >= 0; p--) out += String(dec[p]).padStart(6, "0");
      return signStr + out;
    };

    function shl1(bits) {
      var w = bits >>> 5, r = bits & 31, out = new Uint32Array(w + 1);
      out[w] = (1 << r) >>> 0;
      return new ZInt(1, out);
    }

    function fromHex(hexStr) {
      var s = String(hexStr || "").trim(), sg = 1;
      if (s.charAt(0) === "-") { sg = -1; s = s.slice(1).trim(); }
      s = s.replace(/^0x/i, "").replace(/_/g, "");
      if (!s) return Z0;
      if (!/^[0-9a-fA-F]+$/.test(s)) throw new Error("Invalid hex integer: " + hexStr);
      var n = Math.trunc((s.length + 7) / 8), out = new Uint32Array(n), wp = 0;
      for (var end = s.length; end > 0; end -= 8) {
        var st = Math.max(0, end - 8);
        out[wp++] = parseInt(s.slice(st, end), 16) >>> 0;
      }
      return new ZInt(sg, out);
    }

    function fromDec(decStr) {
      var s = String(decStr || "").trim().replace(/,/g, "").replace(/_/g, ""), sg = 1;
      if (!s) return Z0;
      if (s.charAt(0) === "-") { sg = -1; s = s.slice(1).trim(); }
      else if (s.charAt(0) === "+") { s = s.slice(1).trim(); }
      if (/^0x/i.test(s)) { var zh = fromHex(s); return sg < 0 ? zh.neg() : zh; }
      if (!/^\d+$/.test(s)) throw new Error("Invalid integer literal: " + decStr);
      var len = s.length, i = 0;
      while (i < len && s.charCodeAt(i) === 48) i++;
      if (i >= len) return Z0;
      var acc = EMPTY_U32;
      while (i < len) {
        var chunkLen = Math.min(9, len - i);
        var val = parseInt(s.slice(i, i + chunkLen), 10);
        var mult = 1; for (var k = 0; k < chunkLen; k++) mult *= 10;
        acc = mulMagSmall(acc, mult);
        if (val > 0) acc = addMag(acc, new Uint32Array([val >>> 0]));
        i += chunkLen;
      }
      return new ZInt(sg, acc);
    }

    function from(x) {
      if (x instanceof ZInt) return x;
      if (typeof x === "number") return fromNum(x);
      if (typeof x === "string") return fromDec(x);
      throw new Error("Unsupported ZInt input");
    }

    function gcd(aIn, bIn) {
      var a = from(aIn).abs(), b = from(bIn).abs();
      if (a.isZero()) return b;
      if (b.isZero()) return a;
      if (a.lt(b)) { var sw0 = a; a = b; b = sw0; }
      if (b.d.length === 1) {
        var bv = b.d[0] >>> 0, rem = a.modSmall(bv), u0 = bv, v0 = rem;
        while (v0 !== 0) { var t0 = u0 % v0; u0 = v0; v0 = t0; }
        return fromNum(u0);
      }
      if (a.d.length > b.d.length) {
        a = a.mod(b);
        if (a.isZero()) return b;
        var sw1 = a; a = b; b = sw1;
        if (b.d.length === 1) {
          var bv1 = b.d[0] >>> 0, r1 = a.modSmall(bv1), u1 = bv1, v1 = r1;
          while (v1 !== 0) { var t1 = u1 % v1; u1 = v1; v1 = t1; }
          return fromNum(u1);
        }
      }
      var sh = Math.min(a.ctz(), b.ctz());
      if (sh > 0) { a = a.shr(sh); b = b.shr(sh); }
      var ta = a.ctz(); if (ta > 0) a = a.shr(ta);
      while (!b.isZero()) {
        if (b.d.length === 1) {
          var bv2 = b.d[0] >>> 0, r2 = a.modSmall(bv2), u2 = bv2, v2 = r2;
          while (v2 !== 0) { var t2 = u2 % v2; u2 = v2; v2 = t2; }
          return fromNum(u2).shl(sh);
        }
        var tb = b.ctz(); if (tb > 0) b = b.shr(tb);
        if (a.gt(b)) { var sw = a; a = b; b = sw; }
        if (b.d.length > a.d.length + 1) { b = b.mod(a); continue; }
        b = b.sub(a);
      }
      return sh > 0 ? a.shl(sh) : a;
    }

    function mulZ2(p, q) {
      var a = from(p[0]), b = from(p[1]), c = from(q[0]), d = from(q[1]);
      return [a.mul(c).add(b.mul(d).shl(1)), a.mul(d).add(b.mul(c))];
    }
    function normZ2(p) {
      var a = from(p[0]), b = from(p[1]);
      return a.sqr().sub(b.sqr().shl(1));
    }

    // ---- Bijective SISO Signed ZigZag ULEB128 Codec ----
    function encodeUlebZInt(zIn) {
      var z = from(zIn);
      var v = z.isNeg() ? z.neg().shl(1).add(Z1) : z.shl(1);
      var out = [];
      do {
        var low = v.low32() & 0x7F;
        v = v.shr(7);
        if (!v.isZero()) low |= 0x80;
        out.push(low);
      } while (!v.isZero());
      return new Uint8Array(out);
    }

    function decodeUlebZIntAt(bytes, startOff) {
      var acc = Z0, shift = 0, idx = startOff || 0;
      while (idx < bytes.length) {
        var b = bytes[idx++];
        acc = acc.add(fromNum(b & 0x7F).shl(shift));
        if ((b & 0x80) === 0) {
          var isNeg = acc.isOdd();
          var mag = acc.shr(1);
          return { val: isNeg ? mag.neg() : mag, next: idx };
        }
        shift += 7;
        if (shift > 32768) throw new Error("ULEB128 ZInt overflow");
      }
      throw new Error("Truncated ULEB128 ZInt field");
    }

    var zintOps = {
      ZInt: ZInt,
      Z0: Z0, Z1: Z1, Z2: Z2, Z_M1: Z_M1, SMALL_Z: SMALL_Z,
      wasmAlu: WASM,
      hasWasm: Boolean(WASM),
      prothNtt: { mulU32: prothNttMulU32, P0: NTT_P0, P1: NTT_P1, P2: NTT_P2 },
      karPadLen: karPadLen,
      modPowSafe53: modPowSafe53,
      modInvNum: modInvNum,
      from: from,
      fromNum: fromNum,
      fromDec: fromDec,
      fromHex: fromHex,
      shl1: shl1,
      gcd: gcd,
      mulZ2: mulZ2,
      normZ2: normZ2
    };

    var ulebBrick = DQF.defineBrick({
      id: "zint.uleb128",
      requires: [],
      optional: ["z2.p0_quadrature"],
      legacyAlias: "zint",
      legacyTarget: zintOps,
      doc: {
        summary: "Signed Uint32Array multi-limb ZInt <-> ULEB128 codec with inline i64 WasmALU & 3-prime ProthNTT.",
        in: "ZInt multi-limb signed integer",
        out: "Uint8Array signed ULEB128 byte stream",
        guards: [
          "Zero native JS BigInt (BigInt == 0); represent all >53-bit limbs via Uint32Array + inline byte-assembled i64 WebAssembly."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          ops: zintOps,
          encode: encodeUlebZInt,
          decode: function (bytes) { return decodeUlebZIntAt(bytes, 0).val; },
          decodeAt: decodeUlebZIntAt,
          verify: function () {
            var hi = shl1(1024).sub(41);
            var decRound = fromDec(hi.toString(10));
            if (!decRound.eq(hi)) return false;
            var sq = hi.sqr();
            var qr = sq.divmod(hi);
            if (!qr[0].eq(hi) || !qr[1].isZero()) return false;
            var neg = hi.neg();
            var uBytes = encodeUlebZInt(neg);
            var uRec = decodeUlebZIntAt(uBytes, 0).val;
            return uRec.eq(neg);
          }
        };
      }
    }, install_zint_wasm);

    zintOps.ulebBrick = ulebBrick;
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_zint_wasm);
  }
  if (root.DQF) root.DQF.install_zint_wasm = install_zint_wasm;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_zint_wasm: install_zint_wasm };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
