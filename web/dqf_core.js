"use strict";
/* ============================================================================
 * DQF CORE LIBRARY v12.46 (dqf_core.js — 100% Zero-BigInt Discrete Architecture)
 *   - Tier 1 : NafRho (Int32Array/Int8Array Sparse rho-Shells + O(D_snap) Chiral16)
 *   - Tier 2A: WasmALU (Inline Zero-Compiler WASM i64 Karatsuba + MontPow + SL2-Lucas)
 *   - Tier 2B: ProthNTT (Self-Seeded 0x40 Proth-NTT < 94,906,265 for Ultra-High-Bit)
 *   - ZInt   : Signed Uint32Array Arbitrary-Precision Integer Algebra + Base-10^6 Readout
 *   - Stateless Chiral16 Wire Codec (0x00..0x56), Shared 67.1M Sieve, 7-Worker Pool & Vault
 *   * ZERO BigInt tokens, ZERO BigInt() calls, ZERO continuous/transcendental float math!
 * ============================================================================ */
(function initDQFCoreFactory(root) {
  function installKernel(env) {
    // ========================================================================
    // 1. Tier-2A: Inline Zero-Compiler Discrete WebAssembly i64 Register ALU
    // ========================================================================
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

    // ========================================================================
    // 3. ZInt: Signed Uint32Array Arbitrary-Precision Integer Algebra
    // ========================================================================
    var EMPTY_U32 = new Uint32Array(0);
    var TWO32 = 4294967296;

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

    function zFromNum(n) {
      if (n === 0) return Z0;
      var sg = n < 0 ? -1 : 1, v = sg < 0 ? -n : n;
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
    function mulMagSmall(a, m) {
      var u = m >>> 0;
      if (u === 0 || a.length === 0) return EMPTY_U32;
      if (u === 1) return a;
      var la = a.length, out = new Uint32Array(la + 1), c = 0;
      var uLo = u & 0xFFFF, uHi = u >>> 16;
      for (var i = 0; i < la; i++) {
        var ai = a[i] >>> 0, aLo = ai & 0xFFFF, aHi = ai >>> 16;
        var p0 = aLo * uLo, p1a = aLo * uHi, p1b = aHi * uLo, p2 = aHi * uHi;
        var lo16 = (p0 & 0xFFFF) + (c & 0xFFFF);
        var mid16 = (p0 >>> 16) + (p1a & 0xFFFF) + (p1b & 0xFFFF) + (c >>> 16) + (lo16 >>> 16);
        out[i] = (((mid16 & 0xFFFF) << 16) | (lo16 & 0xFFFF)) >>> 0;
        c = p2 + (p1a >>> 16) + (p1b >>> 16) + (mid16 >>> 16);
      }
      out[la] = c >>> 0;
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
        var c1 = rem * 65536 + (w >>> 16), q1 = Math.trunc(c1 / dv); rem = c1 - q1 * dv;
        var c0 = rem * 65536 + (w & 0xFFFF), q0 = Math.trunc(c0 / dv); rem = c0 - q0 * dv;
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
        rem = (rem * 65536 + (w >>> 16)) % dv;
        rem = (rem * 65536 + (w & 0xFFFF)) % dv;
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
      if (b32.length === 1) { var ds = divmodMagSmall(a32, b32[0]); return [ds[0], ds[1] === 0 ? EMPTY_U32 : new Uint32Array([ds[1] >>> 0])]; }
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
        var u2 = u[k + n] * 65536 + u[k + n - 1];
        var qhat = Math.trunc(u2 / vn1), rhat = u2 - qhat * vn1;
        if (qhat >= 65536) { qhat = 65535; rhat = u2 - 65535 * vn1; }
        while (rhat < 65536 && qhat * vn2 > rhat * 65536 + u[k + n - 2]) { qhat--; rhat += vn1; }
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
      var i = 0;
      while (i < this.d.length && this.d[i] === 0) i++;
      var w = this.d[i] | 0;
      return i * 32 + 31 - Math.clz32(w & -w);
    };
    ZInt.prototype.bit = function (k) {
      if (this.s === 0 || k < 0) return 0;
      var w = k >>> 5;
      return w >= this.d.length ? 0 : ((this.d[w] >>> (k & 31)) & 1);
    };
    ZInt.prototype.cmp = function (bIn) {
      var b = zFrom(bIn);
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
      var b = zFrom(bIn);
      if (this.s === 0) return b;
      if (b.s === 0) return this;
      if (this.s === b.s) return new ZInt(this.s, addMag(this.d, b.d));
      var c = cmpMag(this.d, b.d);
      if (c === 0) return Z0;
      return c > 0 ? new ZInt(this.s, subMag(this.d, b.d)) : new ZInt(b.s, subMag(b.d, this.d));
    };
    ZInt.prototype.sub = function (bIn) { return this.add(zFrom(bIn).neg()); };
    ZInt.prototype.mul = function (bIn) {
      var b = zFrom(bIn);
      if (this.s === 0 || b.s === 0) return Z0;
      return new ZInt(this.s * b.s, mulMag(this.d, b.d));
    };
    ZInt.prototype.mulSmall = function (m) {
      if (this.s === 0 || m === 0) return Z0;
      var sg = m < 0 ? -this.s : this.s, u = m < 0 ? -m : m;
      if (u <= 0xFFFFFFFF) return new ZInt(sg, mulMagSmall(this.d, u));
      return this.mul(zFromNum(m));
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
      if (this.s > 0) return new ZInt(1, q);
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
      return zShl1(bits).sub(lowPos);
    };
    ZInt.prototype.divmod = function (bIn) {
      var b = zFrom(bIn);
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
      var m = zFrom(mIn), r = this.divmod(m)[1];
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

    function zShl1(bits) {
      var w = bits >>> 5, r = bits & 31, out = new Uint32Array(w + 1);
      out[w] = (1 << r) >>> 0;
      return new ZInt(1, out);
    }
    function zFromHex(hexStr) {
      var s = String(hexStr || "").trim(), sg = 1;
      if (s.charAt(0) === "-") { sg = -1; s = s.slice(1).trim(); }
      s = s.replace(/^0x/i, "");
      if (!s) return Z0;
      var n = Math.ceil(s.length / 8), out = new Uint32Array(n), wp = 0;
      for (var end = s.length; end > 0; end -= 8) {
        var st = Math.max(0, end - 8);
        out[wp++] = parseInt(s.slice(st, end), 16) >>> 0;
      }
      return new ZInt(sg, out);
    }
    function zFromDec(decStr) {
      var s = String(decStr || "").trim(), sg = 1;
      if (s.charAt(0) === "-") { sg = -1; s = s.slice(1).trim(); }
      else if (s.charAt(0) === "+") s = s.slice(1).trim();
      if (/^0x/i.test(s)) { var zh = zFromHex(s); return sg < 0 ? zh.neg() : zh; }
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
    function zFrom(x) {
      if (x instanceof ZInt) return x;
      if (typeof x === "number") return zFromNum(x);
      if (typeof x === "string") return zFromDec(x);
      throw new Error("Unsupported ZInt input: " + typeof x);
    }

    // ========================================================================
    // 4. Tier-1: NafRho (Zero-Alloc Int32Array Sparse rho-Shells + Chiral16)
    // ========================================================================
    var _RHO_SH_A = new Int32Array(4096), _RHO_SG_A = new Int32Array(4096);
    var _RHO_SH_B = new Int32Array(4096), _RHO_SG_B = new Int32Array(4096);

    function canonicalizePairs(rawSh, rawSg, rawLen) {
      if (rawLen === 0) return { shells: new Int32Array(0), signs: new Int8Array(0) };
      if (rawLen <= 64) {
        for (var i = 1; i < rawLen; i++) {
          var ks = rawSh[i], kv = rawSg[i], j = i - 1;
          while (j >= 0 && rawSh[j] > ks) { rawSh[j + 1] = rawSh[j]; rawSg[j + 1] = rawSg[j]; j--; }
          rawSh[j + 1] = ks; rawSg[j + 1] = kv;
        }
      } else {
        var idx = new Array(rawLen); for (var u = 0; u < rawLen; u++) idx[u] = u;
        idx.sort(function (x, y) { return rawSh[x] - rawSh[y]; });
        var ts = new Int32Array(rawLen), tv = new Int32Array(rawLen);
        for (var u2 = 0; u2 < rawLen; u2++) { ts[u2] = rawSh[idx[u2]]; tv[u2] = rawSg[idx[u2]]; }
        for (var u3 = 0; u3 < rawLen; u3++) { rawSh[u3] = ts[u3]; rawSg[u3] = tv[u3]; }
      }
      if (_RHO_SH_A.length < rawLen + 16) {
        _RHO_SH_A = new Int32Array(rawLen * 2 + 64); _RHO_SG_A = new Int32Array(rawLen * 2 + 64);
        _RHO_SH_B = new Int32Array(rawLen * 2 + 64); _RHO_SG_B = new Int32Array(rawLen * 2 + 64);
      }
      var lenA = 0;
      for (var k = 0; k < rawLen; k++) {
        var d = rawSh[k], c = rawSg[k];
        if (c === 0) continue;
        if (lenA > 0 && _RHO_SH_A[lenA - 1] === d) {
          _RHO_SG_A[lenA - 1] += c;
          if (_RHO_SG_A[lenA - 1] === 0) lenA--;
        } else {
          _RHO_SH_A[lenA] = d; _RHO_SG_A[lenA] = c; lenA++;
        }
      }
      function norm1DStrand(parity, outSh, outSg, outPos) {
        var mLen = 0;
        for (var p = 0; p < lenA; p++) {
          if ((_RHO_SH_A[p] & 1) === parity) {
            _RHO_SH_B[mLen] = _RHO_SH_A[p] >> 1;
            _RHO_SG_B[mLen] = _RHO_SG_A[p];
            mLen++;
          }
        }
        if (mLen === 0) return outPos;
        var idxM = 0, curM = _RHO_SH_B[0], carry = 0;
        while (idxM < mLen || carry !== 0) {
          if (carry === 0) curM = _RHO_SH_B[idxM];
          var v = carry;
          if (idxM < mLen && _RHO_SH_B[idxM] === curM) { v += _RHO_SG_B[idxM]; idxM++; }
          if ((v & 1) === 0) {
            carry = v >> 1;
            curM += 1;
          } else {
            var nextV = (v >> 1) + ((idxM < mLen && _RHO_SH_B[idxM] === curM + 1) ? _RHO_SG_B[idxM] : 0);
            var rem4 = (((v & 1) + ((nextV & 1) << 1)) & 3);
            var digit = (rem4 === 3) ? -1 : 1;
            outSh[outPos] = (curM << 1) | parity;
            outSg[outPos] = digit;
            outPos++;
            carry = (v - digit) >> 1;
            curM += 1;
          }
        }
        return outPos;
      }
      var tmpSh = new Int32Array(rawLen * 4 + 32), tmpSg = new Int8Array(rawLen * 4 + 32);
      var pEven = norm1DStrand(0, tmpSh, tmpSg, 0);
      var pTot = norm1DStrand(1, tmpSh, tmpSg, pEven);
      var resSh = new Int32Array(pTot), resSg = new Int8Array(pTot);
      var ia = 0, ib = pEven, wp = 0;
      while (ia < pEven && ib < pTot) {
        if (tmpSh[ia] < tmpSh[ib]) { resSh[wp] = tmpSh[ia]; resSg[wp] = tmpSg[ia]; ia++; }
        else { resSh[wp] = tmpSh[ib]; resSg[wp] = tmpSg[ib]; ib++; }
        wp++;
      }
      while (ia < pEven) { resSh[wp] = tmpSh[ia]; resSg[wp] = tmpSg[ia]; ia++; wp++; }
      while (ib < pTot) { resSh[wp] = tmpSh[ib]; resSg[wp] = tmpSg[ib]; ib++; wp++; }
      return { shells: resSh, signs: resSg };
    }

    function nafRhoFromZIntPair(aIn, bIn) {
      var a = zFrom(aIn), b = zFrom(bIn);
      var cap = (a.bitLength() + b.bitLength()) + 16;
      var rSh = new Int32Array(cap), rSg = new Int32Array(cap), n = 0;
      function pushZ(z, parity) {
        if (z.isZero()) return;
        var sg = z.s, d = z.d;
        for (var i = 0; i < d.length; i++) {
          var w = d[i] >>> 0, baseM = i * 32;
          while (w !== 0) {
            var tz = 31 - Math.clz32(w & -w);
            rSh[n] = ((baseM + tz) << 1) | parity;
            rSg[n] = sg;
            n++;
            w &= (w - 1);
          }
        }
      }
      pushZ(a, 0); pushZ(b, 1);
      return canonicalizePairs(rSh, rSg, n);
    }

    function chiral16FromNafRho(z0) {
      var nafA = 0, nafB = 0, a65 = 0, b65 = 0, a257 = 0, b257 = 0;
      for (var i = 0; i < z0.shells.length; i++) {
        var d = z0.shells[i], c = z0.signs[i], m = d >>> 1;
        var r32 = m & 31, f65 = r32 < 16 ? (1 << r32) : -(1 << (r32 - 16));
        var r16 = m & 15, f257 = r16 < 8 ? (1 << r16) : -(1 << (r16 - 8));
        if ((d & 1) === 0) {
          nafA = (nafA + Math.imul(Math.imul(m + 1, m + 3), c)) | 0;
          a65 = (a65 + c * f65) % 65537;
          a257 = (a257 + c * f257) % 257;
        } else {
          nafB = (nafB + Math.imul(Math.imul(m + 1, m + 2), c)) | 0;
          b65 = (b65 + c * f65) % 65537;
          b257 = (b257 + c * f257) % 257;
        }
      }
      a65 = ((a65 % 65537) + 65537) % 65537; b65 = ((b65 % 65537) + 65537) % 65537;
      a257 = ((a257 % 257) + 257) % 257; b257 = ((b257 % 257) + 257) % 257;

      var curSh = Int32Array.from(z0.shells), curSg = Int8Array.from(z0.signs);
      var p0 = 0, odd = 0, lspin = 0, cur = 0, gate = 0x5A3C;
      var scrSh = new Int32Array(4096), scrSg = new Int32Array(4096);
      while (curSh.length > 0) {
        var dMin = curSh[0];
        if (dMin > 0) {
          for (var j = 0; j < curSh.length; j++) curSh[j] -= dMin;
          p0 += dMin; cur += dMin;
        } else {
          var sgnA = 0, sgnB = 0, bOdd = 0;
          for (var k = curSh.length - 1; k >= 0; k--) {
            var dk = curSh[k];
            if ((dk & 1) === 0 && sgnA === 0) sgnA = curSg[k];
            if ((dk & 1) === 1 && sgnB === 0) sgnB = curSg[k];
            if (dk === 1) bOdd = 1;
          }
          var neg = (sgnA < 0) !== (sgnB <= 0);
          var s = neg ? -1 : 1, d0 = 1 ^ bOdd, op = (neg ? 3 : 1) + d0;
          var need = curSh.length * 2 + 4;
          if (scrSh.length < need) { scrSh = new Int32Array(need * 2); scrSg = new Int32Array(need * 2); }
          var wp = 0;
          scrSh[wp] = 0; scrSg[wp] = 1; wp++;
          if (d0) { scrSh[wp] = 1; scrSg[wp] = 1; wp++; }
          for (var q = 0; q < curSh.length; q++) {
            var dq = curSh[q], cq = curSg[q];
            scrSh[wp] = dq; scrSg[wp] = -cq; wp++;
            scrSh[wp] = dq + 1; scrSg[wp] = s * cq; wp++;
          }
          var can = canonicalizePairs(scrSh, scrSg, wp);
          for (var r = 0; r < can.shells.length; r++) can.shells[r] -= 2;
          curSh = can.shells; curSg = can.signs;
          odd += 1; if (op >= 3) lspin += 1;
          gate = (Math.imul(gate, 131) ^ Math.imul(cur + 1, op + 3)) >>> 0; cur += 1;
        }
      }
      var lRad = (p0 + 2 * odd) | 0;
      var h = (
        Math.imul(p0, 0x9E3779B1) ^ Math.imul(lRad, 0x85EBCA77) ^
        Math.imul(nafA, 0xC2B2AE3D) ^ Math.imul(nafB, 0x27D4EB2F) ^
        Math.imul(a65, 0x165667B1) ^ Math.imul(b65, 0xD3A2646C) ^
        ((a257 << 8) | b257) ^ gate
      ) >>> 0;
      h = ((h ^ (h >>> 16)) >>> 0); h = Math.imul(h, 0x7FEB352D) >>> 0;
      h = ((h ^ (h >>> 15)) >>> 0); h = Math.imul(h, 0x846CA68B) >>> 0;
      h = (h ^ (h >>> 16)) >>> 0;
      return (((h & 0x3FFF) << 2) | ((lspin & 1) << 1) | (p0 & 1)) >>> 0;
    }

    function computeChiral16Tag(aIn, bIn) {
      return chiral16FromNafRho(nafRhoFromZIntPair(aIn, bIn));
    }

    // ========================================================================
    // 5. Discrete Number-Theory Primitives, Z[sqrt(2)] & 64-Bit Hex Mask Helpers
    // ========================================================================
    var DRUM_PRIMES = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
    var ORTH_DRUM_PRIMES = [3, 5].concat(DRUM_PRIMES);
    var PHASE_LABELS = ["8'_0deg_Fwd(+P_drum)", "8'_180deg_Rev(-P_drum)", "&,_90deg_Orth+(Fermat_z)", "&,_270deg_Orth-(Mersenne_z)"];
    var ALL_8_KEYSTONES = [
      [0, 7, [zFromNum(3), Z1], 3], [1, 17, [zFromNum(5), Z2], 11], [2, 23, [zFromNum(5), Z1], 5], [3, 31, [zFromNum(7), zFromNum(3)], 23],
      [4, 41, [zFromNum(7), Z2], 24], [5, 47, [zFromNum(7), Z1], 7], [6, 71, [zFromNum(11), zFromNum(5)], 59], [7, 73, [zFromNum(9), Z2], 41]
    ];
    var SMALL_PRIMES_64_NUM = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
    var DET_MR64_BASES_NUM = [2, 325, 9375, 28178, 450775, 9780504, 1795265022];
    // Four 21-bit sub-primorials covering all odd primes 3..61 (< 2^21 - 1 for O(L) zero-alloc modSmall!)
    var PRIM_CHUNKS_61 = [255255, 1758203, 888939, 146969];

    var WORKER_HOOK = null;
    function setWorkerHook(fn) { WORKER_HOOK = fn; }
    function emitHook(step, mrs, sec, ringMasksHex) {
      if (WORKER_HOOK) WORKER_HOOK(step, mrs, sec, ringMasksHex);
    }

    function u64ToHex16(lo, hi) {
      return ((hi >>> 0).toString(16).padStart(8, "0")) + ((lo >>> 0).toString(16).padStart(8, "0"));
    }
    function hex64ToPair(hex) {
      var h = String(hex || "0").replace(/^0x/i, "").padStart(16, "0");
      if (h.length > 16) h = h.slice(h.length - 16);
      return [parseInt(h.slice(8, 16), 16) >>> 0, parseInt(h.slice(0, 8), 16) >>> 0];
    }
    function pairBit64(pair, s) {
      if (s < 0 || s >= 64) return false;
      return s < 32 ? (((pair[0] >>> s) & 1) === 1) : (((pair[1] >>> (s - 32)) & 1) === 1);
    }
    function hex64Bit(hex, s) {
      return pairBit64(hex64ToPair(hex), s);
    }

    function pyMod(a, m) { return zFrom(a).pyMod(m); }
    function bitLength(n) { return zFrom(n).bitLength(); }
    function ctzBig(n) { return zFrom(n).ctz(); }
    function isqrt(nIn) {
      var n = zFrom(nIn);
      if (n.lt(Z2)) return n;
      var x = zShl1((n.bitLength() + 1) >> 1);
      while (true) {
        var y = x.add(n.div(x)).shr(1);
        if (y.ge(x)) return x;
        x = y;
      }
    }
    function gcdNum32(a, b) {
      a = Math.abs(a) | 0; b = Math.abs(b) | 0;
      while (b !== 0) { var t = a % b; a = b; b = t; }
      return a;
    }
    function gcdBig(aIn, bIn) {
      var a = zFrom(aIn).abs(), b = zFrom(bIn).abs();
      if (a.isZero()) return b;
      if (b.isZero()) return a;
      if (a.lt(b)) { var sw0 = a; a = b; b = sw0; }
      if (b.d.length === 1) {
        var bv = b.d[0] >>> 0, rem = a.modSmall(bv);
        var u = bv, v = rem;
        while (v !== 0) { var t0 = u % v; u = v; v = t0; }
        return zFromNum(u);
      }
      if (a.d.length > b.d.length) {
        a = a.mod(b);
        if (a.isZero()) return b;
        var sw1 = a; a = b; b = sw1;
        if (b.d.length === 1) {
          var bv1 = b.d[0] >>> 0, r1 = a.modSmall(bv1), u1 = bv1, v1 = r1;
          while (v1 !== 0) { var t1 = u1 % v1; u1 = v1; v1 = t1; }
          return zFromNum(u1);
        }
      }
      // Binary Stein + Euclidean hybrid for multi-limb ZInt
      var sh = Math.min(a.ctz(), b.ctz());
      if (sh > 0) { a = a.shr(sh); b = b.shr(sh); }
      var ta = a.ctz(); if (ta > 0) a = a.shr(ta);
      while (!b.isZero()) {
        if (b.d.length === 1) {
          var bv2 = b.d[0] >>> 0, r2 = a.modSmall(bv2), u2 = bv2, v2 = r2;
          while (v2 !== 0) { var t2 = u2 % v2; u2 = v2; v2 = t2; }
          return zFromNum(u2).shl(sh);
        }
        var tb = b.ctz(); if (tb > 0) b = b.shr(tb);
        if (a.gt(b)) { var sw = a; a = b; b = sw; }
        if (b.d.length > a.d.length + 1) {
          b = b.mod(a);
          continue;
        }
        b = b.sub(a);
      }
      return sh > 0 ? a.shl(sh) : a;
    }
    function modInv(aIn, mIn) {
      var m = zFrom(mIn), t = Z0, nt = Z1, r = m, nr = zFrom(aIn).pyMod(m);
      while (!nr.isZero()) {
        var qr = r.divmod(nr), q = qr[0];
        var tt = t.sub(q.mul(nt)); t = nt; nt = tt;
        r = nr; nr = qr[1];
      }
      if (r.gt(Z1)) throw new Error("Non-invertible");
      return t.isNeg() ? t.add(m) : t;
    }

    function createMontCtx(nIn) {
      var n = zFrom(nIn);
      if (!n.isOdd()) {
        // Fallback only if called on even modulus (never happens for prime proving)
        return {
          n: n, L: n.d.length, oneM: Z1, twoM: Z2.mod(n), negOneM: n.sub(Z1),
          add: function (a, b) { var s = a.add(b); return s.ge(n) ? s.sub(n) : s; },
          sub: function (a, b) { return a.ge(b) ? a.sub(b) : a.add(n).sub(b); },
          mul: function (a, b) { return a.mul(b).mod(n); },
          sqr: function (a) { return a.sqr().mod(n); },
          toMont: function (a) { return zFrom(a).pyMod(n); },
          fromMont: function (a) { return a; },
          powSmall: function (baseIn, expIn) { return modPowSlow(baseIn, expIn, n); },
          powMont: function (bM, expIn) { return modPowSlow(bM, expIn, n); }
        };
      }
      var rawL = n.d.length, L = karPadLen(rawL), rBits = L * 32;
      var n0 = n.d[0] >>> 0, inv = 1;
      for (var k = 0; k < 5; k++) inv = Math.imul(inv, (2 - Math.imul(n0, inv)) | 0);
      var np0 = (-inv) >>> 0;
      var oneM = zShl1(rBits).mod(n);
      var twoM = oneM.add(oneM); if (twoM.ge(n)) twoM = twoM.sub(n);
      var negOneM = n.sub(oneM);

      // Build canonical signed base-2^32 Word-NAF table of `n` (collapses 0x00000000 AND 0xFFFFFFFF runs to O(K) words!)
      var spTbl = null;
      if (L >= 16) {
        var tmpSp = [], carS = 0;
        for (var ps = 0; ps <= rawL; ps++) {
          var vs = (ps < rawL ? (n.d[ps] >>> 0) : 0) + carS;
          var digS = 0;
          if (vs >= 0x80000000) {
            digS = (vs - TWO32) | 0;
            carS = 1;
          } else {
            digS = vs | 0;
            carS = 0;
          }
          if (digS !== 0) { tmpSp.push(ps, digS); }
        }
        var kSp = tmpSp.length >>> 1;
        if (kSp >= 1 && (kSp + 4) < L && kSp <= (L >>> 1)) {
          spTbl = new Uint32Array(1 + tmpSp.length);
          spTbl[0] = kSp;
          for (var si = 0; si < tmpSp.length; si++) spTbl[1 + si] = tmpSp[si] >>> 0;
        }
      }
      var nSpan = 2 * L + 8;

      function checkCancelChunk() {
        if (env.DQF && typeof env.DQF.checkCancel === "function") env.DQF.checkCancel();
      }
      function writeModulus(u) {
        u.fill(0, 0, L + 1);
        u.set(n.d, 0);
        if (spTbl) u.set(spTbl, L);
        else u[L] = 0;
      }
      function writeLimbs(u, off, z) {
        u.fill(0, off, off + L);
        var d = z.d, m = Math.min(L, d.length);
        for (var i = 0; i < m; i++) u[off + i] = d[i];
      }
      function readLimbs(u, off) { return new ZInt(1, u.slice(off, off + L)); }
      function add(a, b) { var s = a.add(b); return s.ge(n) ? s.sub(n) : s; }
      function sub(a, b) { return a.ge(b) ? a.sub(b) : a.add(n).sub(b); }
      function mul(a, b) {
        var u = WASM.u32, ex = WASM.exports;
        var aO = nSpan, bO = nSpan + L + 4, outO = nSpan + 2 * L + 8, scrO = (nSpan + 4 * L + 32) & ~1;
        writeModulus(u); writeLimbs(u, aO, a); writeLimbs(u, bO, b);
        ex.montMul(aO * 4, bO * 4, 0, outO * 4, L, np0, scrO * 4, 0);
        return readLimbs(u, outO);
      }
      function sqr(a) {
        var u = WASM.u32, ex = WASM.exports;
        var aO = nSpan, outO = nSpan + 2 * L + 8, scrO = (nSpan + 4 * L + 32) & ~1;
        writeModulus(u); writeLimbs(u, aO, a);
        ex.montSqr(aO * 4, 0, outO * 4, L, np0, scrO * 4);
        return readLimbs(u, outO);
      }
      function toMont(aIn) { return zFrom(aIn).pyMod(n).shl(rBits).mod(n); }
      function fromMont(aM) {
        var u = WASM.u32, ex = WASM.exports;
        var outO = nSpan, tO = (nSpan + L + 16) & ~1, accO = tO + 2 * L + 8;
        writeModulus(u);
        u.fill(0, tO, tO + 2 * L + 4);
        for (var i = 0; i < Math.min(L, aM.d.length); i++) u[tO + i] = aM.d[i];
        ex.montRedc(tO * 4, 0, outO * 4, L, np0, accO * 4);
        return readLimbs(u, outO);
      }
      function powMont(bM, expIn, isBaseTwo) {
        var expZ = zFrom(expIn);
        if (expZ.isZero()) return oneM;
        var topBit = expZ.bitLength() - 1;
        if (topBit === 0) return bM;
        var u = WASM.u32, ex = WASM.exports;
        var bO = nSpan, outO = nSpan + L + 4, expO = nSpan + 2 * L + 8, scrO = (nSpan + 3 * L + expZ.d.length + 32) & ~1;
        writeModulus(u);
        writeLimbs(u, outO, bM);
        u.fill(0, expO, expO + expZ.d.length + 1);
        u.set(expZ.d, expO);
        var basePtr = 0;
        if (!isBaseTwo) { writeLimbs(u, bO, bM); basePtr = bO * 4; }
        var cur = topBit - 1, rem = topBit, chunk = L >= 64 ? 512 : rem;
        while (rem > 0) {
          var step = rem > chunk ? chunk : rem;
          ex.montPow(basePtr, expO * 4, cur, step, 0, outO * 4, L, np0, scrO * 4, 0);
          cur -= step; rem -= step;
          if (rem > 0) checkCancelChunk();
        }
        return readLimbs(u, outO);
      }
      function powSmall(baseIn, expIn) {
        var isTwo = (typeof baseIn === "number") ? (baseIn === 2) : zFrom(baseIn).eq(Z2);
        return powMont(isTwo ? twoM : toMont(baseIn), expIn, isTwo);
      }
      function sqrChain(xMont, iters, tapZeta8) {
        if (iters <= 0) return { resM: xMont, prev1M: Z0, prev2M: Z0 };
        var u = WASM.u32, ex = WASM.exports;
        var xO = nSpan, p1O = nSpan + L + 4, p2O = nSpan + 2 * L + 8, scrO = (nSpan + 4 * L + 32) & ~1;
        writeModulus(u);
        writeLimbs(u, xO, xMont);
        u.fill(0, p1O, p1O + L);
        u.fill(0, p2O, p2O + L);
        var rem = iters, chunk = L >= 64 ? 512 : rem;
        while (rem > 0) {
          var step = (rem > chunk + 4) ? chunk : rem;
          var doTap = (tapZeta8 && step === rem);
          ex.montSqrChain(xO * 4, doTap ? (p1O * 4) : 0, doTap ? (p2O * 4) : 0, step, 0, L, np0, scrO * 4);
          rem -= step;
          if (rem > 0) checkCancelChunk();
        }
        return {
          resM: readLimbs(u, xO),
          prev1M: tapZeta8 ? readLimbs(u, p1O) : Z0,
          prev2M: tapZeta8 ? readLimbs(u, p2O) : Z0
        };
      }
      function lucasChainPairFromM(pM, expIn) {
        var expZ = zFrom(expIn);
        if (expZ.isZero()) return [twoM, pM];
        var topBit = expZ.bitLength() - 1;
        var u = WASM.u32, ex = WASM.exports;
        var vkO = nSpan, vk1O = nSpan + L + 4, pO = nSpan + 2 * L + 8, tO = nSpan + 3 * L + 12, expO = nSpan + 4 * L + 16, scrO = (nSpan + 5 * L + expZ.d.length + 32) & ~1;
        writeModulus(u);
        writeLimbs(u, vkO, twoM);
        writeLimbs(u, vk1O, pM);
        writeLimbs(u, pO, pM);
        writeLimbs(u, tO, twoM);
        u.fill(0, expO, expO + expZ.d.length + 1);
        u.set(expZ.d, expO);
        var cur = topBit, rem = topBit + 1, chunk = L >= 64 ? 512 : rem;
        while (rem > 0) {
          var step = rem > chunk ? chunk : rem;
          ex.sl2LucasChain(vkO * 4, vk1O * 4, pO * 4, tO * 4, expO * 4, cur, step, 0, L, np0, scrO * 4);
          cur -= step; rem -= step;
          if (rem > 0) checkCancelChunk();
        }
        return [readLimbs(u, vkO), readLimbs(u, vk1O)];
      }
      function lucasVFromM(pM, expIn) {
        return lucasChainPairFromM(pM, expIn)[0];
      }
      return {
        n: n, L: L, oneM: oneM, twoM: twoM, negOneM: negOneM,
        add: add, sub: sub, mul: mul, sqr: sqr, toMont: toMont, fromMont: fromMont,
        powSmall: powSmall, powMont: powMont, sqrChain: sqrChain,
        lucasChainPairFromM: lucasChainPairFromM, lucasVFromM: lucasVFromM
      };
    }

    function modPowSlow(baseIn, expIn, modIn) {
      var m = zFrom(modIn);
      if (m.eq(Z1)) return Z0;
      var res = Z1, b = zFrom(baseIn).pyMod(m), e = zFrom(expIn);
      while (e.isPos()) {
        if (e.isOdd()) res = res.mul(b).mod(m);
        e = e.shr(1);
        if (e.isPos()) b = b.sqr().mod(m);
      }
      return res;
    }
    function modPow(baseIn, expIn, modIn) {
      var m = zFrom(modIn);
      if (m.eq(Z1)) return Z0;
      if (m.isOdd()) {
        var ctx = createMontCtx(m);
        return ctx.fromMont(ctx.powMont(ctx.toMont(baseIn), expIn, false));
      }
      return modPowSlow(baseIn, expIn, m);
    }

    function approxDecimalDigits53(bits) {
      var b = Math.max(1, Number(bits) | 0);
      var hi = (b / 10000) | 0, lo = b - hi * 10000;
      return Math.trunc((hi * 3010299957 + Math.trunc((lo * 301030) / 1000)) / 1000000) + 1;
    }
    function fastOddPrimesUpto(limit) {
      var half = limit >> 1, sv = new Uint8Array(half + 1);
      for (var i = 1; ((i << 1) | 1) * ((i << 1) | 1) <= limit; i++) if (!sv[i]) { var p = (i << 1) | 1; for (var j = (p * p) >> 1; j <= half; j += p) sv[j] = 1; }
      var out = [];
      for (var k = 1; k <= half; k++) if (!sv[k]) out.push((k << 1) | 1);
      return out;
    }
    function prodTree(arr) {
      if (!arr || !arr.length) return Z1;
      var cur = arr.map(function (x) { return zFrom(x); });
      while (cur.length > 1) {
        var nxt = [];
        for (var j = 0; j < cur.length - 1; j += 2) nxt.push(cur[j].mul(cur[j + 1]));
        if (cur.length & 1) nxt.push(cur[cur.length - 1]);
        cur = nxt;
      }
      return cur[0];
    }
    // Pure 53-bit Tonelli-Shanks for small wheel primes p < 94,906,265 (0 BigInt!)
    function sqrtModPNum(aIn, p) {
      var a = ((aIn % p) + p) % p;
      if (a === 0) return 0;
      if (p === 2) return a;
      if (modPowSafe53(a, (p - 1) >>> 1, p) !== 1) return null;
      if ((p & 3) === 3) return modPowSafe53(a, (p + 1) >>> 2, p);
      if ((p & 7) === 5) {
        var twoA = (2 * a) % p;
        var v = modPowSafe53(twoA, (p - 5) >>> 3, p);
        var v2 = (v * v) % p;
        var inner = ((twoA * v2) % p + p - 1) % p;
        return (((a * v) % p) * inner) % p;
      }
      var q = p - 1, s = 0;
      while ((q & 1) === 0) { q >>>= 1; s++; }
      var z = 3;
      while (modPowSafe53(z, (p - 1) >>> 1, p) === 1) z++;
      var m = s, c = modPowSafe53(z, q, p), t = modPowSafe53(a, q, p), r = modPowSafe53(a, (q + 1) >>> 1, p);
      while (t !== 1) {
        var i = 1, tmp = (t * t) % p;
        while (tmp !== 1) { tmp = (tmp * tmp) % p; i++; }
        var b = modPowSafe53(c, 1 << (m - i - 1), p);
        m = i; c = (b * b) % p; t = (t * c) % p; r = (r * b) % p;
      }
      return r;
    }

    function mulZ2(u, v) {
      var u0 = zFrom(u[0]), u1 = zFrom(u[1]), v0 = zFrom(v[0]), v1 = zFrom(v[1]);
      return [u0.mul(v0).add(u1.mul(v1).shl(1)), u0.mul(v1).add(u1.mul(v0))];
    }
    function normZ2(u) {
      var u0 = zFrom(u[0]), u1 = zFrom(u[1]);
      return u0.sqr().sub(u1.sqr().shl(1));
    }
    function normSplitQuat(q) {
      var q0 = zFrom(q[0]), q1 = zFrom(q[1]), q2 = zFrom(q[2]), q3 = zFrom(q[3]);
      return q0.sqr().add(q1.sqr()).sub(q2.sqr().add(q3.sqr()).shl(1));
    }
    function reduceToTrack(aIn, bIn) {
      var a = zFrom(aIn), b = zFrom(bIn);
      var n = normZ2([a, b]); if (n.isZero()) return [Z0, Z0];
      if (n.isNeg()) { var u = mulZ2([a, b], [Z1, Z1]); a = u[0]; b = u[1]; }
      if (a.isNeg()) { a = a.neg(); b = b.neg(); }
      var U_DN = [zFromNum(3), zFromNum(-2)], U_UP = [zFromNum(3), Z2];
      while (b.shl(1).ge(a)) { var d1 = mulZ2([a, b], U_DN); a = d1[0]; b = d1[1]; }
      while (b.shl(1).le(a.neg())) { var d2 = mulZ2([a, b], U_UP); a = d2[0]; b = d2[1]; }
      return [a, b.isNeg() ? b.neg() : b];
    }
    function divmodZ2(u, v) {
      var u0 = zFrom(u[0]), u1 = zFrom(u[1]), v0 = zFrom(v[0]), v1 = zFrom(v[1]);
      var nv = normZ2([v0, v1]);
      var n0 = u0.mul(v0).sub(u1.mul(v1).shl(1));
      var n1 = u1.mul(v0).sub(u0.mul(v1));
      if (nv.isNeg()) { n0 = n0.neg(); n1 = n1.neg(); nv = nv.neg(); }
      var twoNv = nv.shl(1);
      var q0 = !n0.isNeg() ? n0.shl(1).add(nv).div(twoNv) : n0.neg().shl(1).add(nv).div(twoNv).neg();
      var q1 = !n1.isNeg() ? n1.shl(1).add(nv).div(twoNv) : n1.neg().shl(1).add(nv).div(twoNv).neg();
      var qv = mulZ2([q0, q1], [v0, v1]);
      return [[q0, q1], [u0.sub(qv[0]), u1.sub(qv[1])]];
    }

    // 96-bit Uint32Array(3) residue bitset helpers for tumbler primes q <= 73
    function setBit96(arr, r) { arr[r >>> 5] |= (1 << (r & 31)); }
    function hasBit96(arr, r) { return ((arr[r >>> 5] >>> (r & 31)) & 1) !== 0; }

    var AXIAL_TUMBLERS = [], TOTAL_P_DRUM = Z2, PRE_SPLIT_TUMBLERS = [];
    (function initTumblers() {
      var cList = [2, 8, 38, 68], stAcc = Z2;
      for (var i = 0; i < DRUM_PRIMES.length; i++) {
        var q = DRUM_PRIMES[i], bad = new Uint32Array(3);
        for (var ci = 0; ci < 4; ci++) {
          var rm = cList[ci] % q;
          if (rm === 0) setBit96(bad, 0);
          else {
            var rt = sqrtModPNum(rm, q);
            if (rt !== null) { setBit96(bad, rt); setBit96(bad, (q - rt) % q); }
          }
        }
        AXIAL_TUMBLERS.push([q, bad]);
        TOTAL_P_DRUM = TOTAL_P_DRUM.mulSmall(q);
        if ((q & 7) === 1 || (q & 7) === 7) {
          var r2 = sqrtModPNum(2, q);
          PRE_SPLIT_TUMBLERS.push([q, stAcc, r2, q - r2]);
          stAcc = stAcc.mulSmall(q);
        }
      }
    })();

    function beamBaseX(halfB, oddT, seedOffset) {
      var base = oddT ? zFromNum(43).shl(halfB - 5).add(Z1) : zFromNum(3).shl(halfB - 2).add(zFromNum(3));
      return seedOffset ? base.add(TOTAL_P_DRUM.mulSmall(seedOffset).shl(6)) : base;
    }
    function spinLockAxial(xBase) {
      var x = zFrom(xBase), stride = Z2;
      for (var i = 0; i < AXIAL_TUMBLERS.length; i++) {
        var q = AXIAL_TUMBLERS[i][0], bad = AXIAL_TUMBLERS[i][1];
        var r = x.modSmall(q), sm = stride.modSmall(q), clicks = 0;
        while (hasBit96(bad, r)) { r += sm; if (r >= q) r -= q; clicks++; }
        if (clicks > 0) x = x.add(stride.mulSmall(clicks));
        stride = stride.mulSmall(q);
      }
      return x;
    }
    function spinLockOrthZ(xOrth, zInit) {
      var xo = zFrom(xOrth), z = zFrom(zInit), stride = Z2;
      for (var i = 0; i < ORTH_DRUM_PRIMES.length; i++) {
        var q = ORTH_DRUM_PRIMES[i], xm = xo.modSmall(q), inv2 = (q + 1) >> 1, bad = new Uint32Array(3);
        if (xm === 0) setBit96(bad, 0);
        else { var rta = sqrtModPNum((xm * xm * inv2) % q, q); if (rta !== null) { setBit96(bad, rta); setBit96(bad, (q - rta) % q); } }
        var rhsB = ((xm * xm + 4) * inv2) % q;
        if (rhsB === 0) setBit96(bad, 0);
        else { var rtb = sqrtModPNum(rhsB, q); if (rtb !== null) { setBit96(bad, rtb); setBit96(bad, (q - rtb) % q); } }
        var r = z.modSmall(q), sm = stride.modSmall(q), clicks = 0;
        while (hasBit96(bad, r)) { r -= sm; if (r < 0) r += q; clicks++; }
        if (clicks > 0) z = z.sub(stride.mulSmall(clicks));
        stride = stride.mulSmall(q);
      }
      return [z, stride];
    }
    function spinPinKeystone(xBase, qPin, rModQ2) {
      var xb = zFrom(xBase), q2 = qPin * qPin;
      var remQ2 = xb.modSmall(q2);
      var clicks0 = ((((rModQ2 - remQ2) % q2 + q2) % q2) * ((q2 + 1) >>> 1)) % q2;
      var x = xb.add(zFromNum(clicks0 * 2)), passed = false;
      for (var i = 0; i < PRE_SPLIT_TUMBLERS.length; i++) {
        var q = PRE_SPLIT_TUMBLERS[i][0], stAcc = PRE_SPLIT_TUMBLERS[i][1], r1 = PRE_SPLIT_TUMBLERS[i][2], r2 = PRE_SPLIT_TUMBLERS[i][3];
        if (q === qPin) { passed = true; continue; }
        var curSt = stAcc.mulSmall(passed ? qPin : q2), rq = x.modSmall(q), sq = curSt.modSmall(q), clicks = 0;
        while (rq === r1 || rq === r2) { rq += sq; if (rq >= q) rq -= q; clicks++; }
        if (clicks > 0) x = x.add(curSt.mulSmall(clicks));
      }
      return { xp: x, stK: TOTAL_P_DRUM.mulSmall(qPin) };
    }

    function encodeUleb128(val) {
      var v = Math.trunc(Number(val) || 0), out = [];
      if (v < 0) throw new Error("Negative ULEB128");
      while (true) {
        var b = v & 0x7F;
        v = Math.trunc(v / 128);
        if (v !== 0) out.push(b | 0x80);
        else { out.push(b); break; }
      }
      return out;
    }
    function decodeUleb128(bytes, pos) {
      var p = pos || 0, val = 0, mult = 1;
      while (true) {
        if (p >= bytes.length) throw new Error("Truncated ULEB128");
        var b = bytes[p++]; val += (b & 0x7F) * mult;
        if ((b & 0x80) === 0) return [val, p];
        mult *= 128;
      }
    }
    function bytesToHex(arr) { var s = ""; for (var i = 0; i < arr.length; i++) s += arr[i].toString(16).padStart(2, "0"); return s; }
    function hexToBytes(hexStr) {
      var raw = String(hexStr || "").trim().replace(/^0x/i, "");
      var clean = "";
      for (var i = 0; i < raw.length; i++) { var ch = raw.charAt(i); if (" _\n\r\t".indexOf(ch) < 0) clean += ch; }
      if (clean.length < 2 || (clean.length & 1)) throw new Error("Even hex length required");
      var out = new Uint8Array(clean.length >> 1);
      for (var j = 0; j < out.length; j++) { var v = parseInt(clean.slice(j * 2, j * 2 + 2), 16); if (Number.isNaN(v)) throw new Error("Invalid hex"); out[j] = v; }
      return out;
    }
    function packDescriptor(phaseOrKey, sectorOrDir, isKeystone, targetBits, tStep, tag16) {
      var hdr = isKeystone ? (0x10 | ((sectorOrDir ? 1 : 0) << 3) | (phaseOrKey & 7)) : ((((sectorOrDir >> 1) & 3) << 2) | (phaseOrKey & 3));
      return new Uint8Array([(tag16 >> 8) & 0xFF, tag16 & 0xFF, hdr].concat(encodeUleb128(targetBits), encodeUleb128(tStep)));
    }

    // Stateless Wire Decoder (0x00..0x56, Zero-BigInt ZInt + NafRho Chiral16!)
    function decodeDescriptor(blob, seedOffset) {
      if (blob.length < 5) throw new Error("Descriptor < 5 bytes");
      var tag16 = (blob[0] << 8) | blob[1], hdr = blob[2];
      var u1 = decodeUleb128(blob, 3), targetBits = u1[0];
      var u2 = decodeUleb128(blob, u1[1]), tStep = u2[0];
      if (u2[1] !== blob.length) throw new Error("Trailing bytes in wire");
      if (hdr === 0x40) {
        var nExpP = targetBits;
        if (nExpP < 8 || nExpP > 131072) throw new Error("Invalid Proth params");
        if (tag16 !== 0xD501) {
          var stP = tStep, kCompact = 513 + 2 * stP;
          var expTag = computeChiral16Tag(kCompact, nExpP);
          if (expTag === 0xD501) expTag = 0xD503;
          if (expTag !== tag16) throw new Error("Proth Chiral16 Mismatch");
          var pCandC = zFromNum(kCompact).shl(nExpP).add(Z1);
          return { prime: pCandC, targetBits: pCandC.bitLength(), tStep: stP, kVal: kCompact, tag16: tag16, frameType: "Proth_" + kCompact + "*2^" + nExpP + "+1(0x40)", coords: [zFromNum(kCompact), zShl1(nExpP)], is2D: true };
        }
        var kValP = tStep;
        if ((kValP & 1) === 0) throw new Error("Invalid Proth params");
        var pCand = zFromNum(kValP).shl(nExpP).add(Z1);
        return { prime: pCand, targetBits: pCand.bitLength(), tStep: kValP, kVal: kValP, tag16: tag16, frameType: "Proth_" + kValP + "*2^" + nExpP + "+1(0x40)", coords: [zFromNum(kValP), zShl1(nExpP)], is2D: true };
      }
      if (hdr >= 0x44 && hdr <= 0x4D) {
        var rIdxL = hdr - 0x44, mExpL = targetBits, qValL = tStep;
        if (mExpL < 4 || mExpL > 65536 || qValL < 1 || (qValL & 1) === 0) throw new Error("Invalid L05 params");
        var aRL = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41][rIdxL], bRL = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29][rIdxL];
        var xmL = zFromNum(3 * qValL).shl(mExpL);
        var aL05 = xmL.add(aRL), bL05 = zFromNum(bRL);
        if (computeChiral16Tag(aL05, bL05) !== tag16) throw new Error("Chiral16 Mismatch");
        var pL05 = normZ2([aL05, bL05]);
        var lblL05 = ["(1,1)-", "(1,1)+", "(3,2)-", "(3,2)+", "(7,5)-", "(7,5)+", "(17,12)-", "(17,12)+", "(41,29)-", "(41,29)+"][rIdxL];
        return { prime: pL05, targetBits: pL05.bitLength(), tStep: qValL, tag16: tag16, frameType: "Rosetta_L05_" + lblL05 + "(0x" + hdr.toString(16) + ")", coords: [aL05, bL05], is2D: true };
      }
      if (hdr === 0x38) {
        var aExp38 = targetBits, st38 = tStep;
        if (aExp38 < 1 || aExp38 > 32768) throw new Error("Out-of-cone RevBa3 aExp");
        var kVal38 = 513 + 2 * st38;
        var Y38 = zFromNum(kVal38).shl(aExp38);
        var y2_38 = Y38.sqr(), y3_38 = y2_38.mul(Y38), y4_38 = y2_38.sqr(), y5_38 = y4_38.mul(Y38), y6_38 = y4_38.mul(y2_38);
        var u3_38 = y6_38.add(y4_38).add(y2_38).add(Z1), v3_38 = y5_38.add(y3_38).add(Y38);
        if (computeChiral16Tag(u3_38, v3_38) !== tag16) throw new Error("Chiral16 Mismatch");
        var n3_38 = normZ2([u3_38, v3_38]);
        return { prime: n3_38, targetBits: n3_38.bitLength(), tStep: st38, kVal: kVal38, tag16: tag16, frameType: "RevTape_Ba3_" + kVal38 + "*2^" + aExp38 + "(0x38)", coords: [u3_38, v3_38], is2D: true };
      }
      if (hdr === 0x37) {
        var aExp120 = targetBits, st120 = tStep;
        if (aExp120 < 1 || aExp120 > 32768) throw new Error("Out-of-cone Phi120 aExp");
        var kVal120 = 513 + 2 * st120;
        var Y120 = zFromNum(kVal120).shl(aExp120);
        var y2_12 = Y120.sqr(), y4_12 = y2_12.sqr(), y6_12 = y4_12.mul(y2_12), y8_12 = y4_12.sqr();
        var y10_12 = y8_12.mul(y2_12), y12_12 = y8_12.mul(y4_12), y14_12 = y12_12.mul(y2_12), y16_12 = y8_12.sqr();
        var X12 = y4_12, X12_3 = y12_12, X12_4 = y16_12, X12_5 = X12_4.mul(X12), X12_7 = X12_4.mul(X12_3), X12_8 = X12_4.sqr();
        var phi120 = X12_8.add(X12_7).sub(X12_5).sub(X12_4).sub(X12_3).add(X12).add(Z1);
        var trA120 = y16_12.add(y14_12).add(y12_12.shl(1)).add(y10_12.mulSmall(3)).add(y8_12.mulSmall(3)).add(y6_12.mulSmall(3)).add(y4_12.shl(1)).add(y2_12).add(Z1);
        var trB120 = y14_12.add(y12_12).add(y10_12.shl(1)).add(y8_12.shl(1)).add(y6_12.shl(1)).add(y4_12.shl(1)).add(y2_12).add(Z1).mul(Y120);
        if (computeChiral16Tag(trA120, trB120) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phi120, targetBits: phi120.bitLength(), tStep: st120, kVal: kVal120, tag16: tag16, frameType: "Pentadecet_Phi120_" + kVal120 + "*2^" + aExp120 + "(0x37)", coords: [trA120, trB120], is2D: true };
      }
      if (hdr === 0x36) {
        var aExp40 = targetBits, st40 = tStep;
        if (aExp40 < 1 || aExp40 > 32768) throw new Error("Out-of-cone Phi40 aExp");
        var kVal40 = 513 + 2 * st40;
        var Y40 = zFromNum(kVal40).shl(aExp40);
        var y2_40 = Y40.sqr(), y4_40 = y2_40.sqr(), y6_40 = y4_40.mul(y2_40), y7_40 = y6_40.mul(Y40), y8_40 = y4_40.sqr();
        var phi40 = y8_40.sqr().sub(y8_40.mul(y4_40)).add(y8_40).sub(y4_40).add(Z1);
        var trA40 = y8_40.add(y6_40).sub(y4_40).add(y2_40).add(Z1), trB40 = y7_40.add(Y40);
        if (computeChiral16Tag(trA40, trB40) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phi40, targetBits: phi40.bitLength(), tStep: st40, kVal: kVal40, tag16: tag16, frameType: "SilverGolden_Phi40_" + kVal40 + "*2^" + aExp40 + "(0x36)", coords: [trA40, trB40], is2D: true };
      }
      if (hdr === 0x30) {
        var xbC = targetBits, stC = tStep;
        var XC = zShl1(xbC - 1).add(2 + stC * 2);
        var x2C = XC.sqr(), x3C = x2C.mul(XC), x4C = x2C.sqr(), phiC = x4C.sqr().sub(x4C).add(Z1);
        var aC = x4C.add(x2C).add(Z1), bC = x3C.add(XC);
        if (computeChiral16Tag(aC, bC) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phiC, targetBits: phiC.bitLength(), tStep: stC, tag16: tag16, frameType: "Cyclotomic_Phi24(0x30)", coords: [aC, bC], is2D: true };
      }
      if (hdr === 0x31 || hdr === 0x34 || hdr === 0x35) {
        var mSol = (hdr === 0x31) ? 0 : ((hdr === 0x34) ? 4 : 6);
        var kBase = (hdr === 0x31) ? 513 : 3;
        var aExpS = targetBits, stS = tStep;
        var kValS = kBase + 2 * stS;
        var YSol = zFromNum(kValS).shl(aExpS);
        for (var sqS = 0; sqS < mSol; sqS++) YSol = YSol.sqr();
        var y2S = YSol.sqr(), y3S = y2S.mul(YSol), y4S = y2S.sqr(), phiS = y4S.sqr().sub(y4S).add(Z1);
        var trAS = y4S.add(y2S).add(Z1), trBS = y3S.add(YSol);
        if (computeChiral16Tag(trAS, trBS) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phiS, targetBits: phiS.bitLength(), tStep: stS, tag16: tag16, frameType: "Proven_Solinas_Phi" + (24 << mSol) + "_" + kValS + "*2^" + aExpS + "(0x" + hdr.toString(16) + ")", coords: [trAS, trBS], is2D: true };
      }
      if (hdr === 0x32 || hdr === 0x33) {
        var mLvlT = (hdr === 0x32) ? 4 : 6;
        var aPowT = targetBits, stT = tStep;
        var YT = zShl1(aPowT).add(2 + stT * 2);
        for (var sqT = 0; sqT < mLvlT; sqT++) YT = YT.sqr();
        var y2T = YT.sqr(), y3T = y2T.mul(YT), y4T = y2T.sqr(), phiT = y4T.sqr().sub(y4T).add(Z1);
        var trAT = y4T.add(y2T).add(Z1), trBT = y3T.add(YT);
        if (computeChiral16Tag(trAT, trBT) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phiT, targetBits: phiT.bitLength(), tStep: stT, tag16: tag16, frameType: "Cyclotomic_Phi" + (24 << mLvlT) + "(0x" + hdr.toString(16) + ")", coords: [trAT, trBT], is2D: true };
      }
      if (targetBits < 16 || targetBits > 131072) throw new Error("Invalid target_bits");
      var halfB = targetBits >> 1, oddT = (targetBits & 1) === 1;
      if ((hdr >> 5) & 1) {
        if ((hdr & 0xFE) !== 0x20) throw new Error("Invalid Rim header");
        var isM = (hdr & 1) === 1, kGen = halfB - 1;
        var aVal = isM ? zShl1(kGen + 1).sub(Z1) : zShl1(kGen + 1).add(Z1);
        var bVal = zShl1(kGen).sub(tStep);
        if (bVal.le(Z0) || bVal.shl(1).ge(aVal) || !gcdBig(aVal, bVal).eq(Z1)) throw new Error("Non-canonical Track_N");
        if (computeChiral16Tag(aVal, bVal) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: normZ2([aVal, bVal]), targetBits: targetBits, tStep: tStep, tag16: tag16, frameType: isM ? "15:8_Rim_Mersenne(0x21)" : "15:8_Rim_Fermat(0x20)", coords: [aVal, bVal], is2D: true };
      }
      var xBase = beamBaseX(halfB, oddT, seedOffset || 0);
      if ((hdr >> 4) & 1) {
        if ((hdr & 0xF0) !== 0x10) throw new Error("Invalid Keystone header");
        var kIdx = hdr & 7, isRev = ((hdr >> 3) & 1) === 1, ks = ALL_8_KEYSTONES[kIdx];
        var pin = spinPinKeystone(xBase, ks[1], ks[3]);
        var stepK = pin.stK.mulSmall(tStep);
        var xt = isRev ? pin.xp.sub(stepK) : pin.xp.add(stepK);
        var dm = divmodZ2([xt, Z1], ks[2]);
        if (!dm[1][0].isZero() || !dm[1][1].isZero()) throw new Error("Keystone rem != 0");
        var trQ = reduceToTrack(dm[0][0], dm[0][1]);
        if (computeChiral16Tag(trQ[0], trQ[1]) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: normZ2(trQ), targetBits: targetBits, tStep: tStep, tag16: tag16, frameType: "Keystone_" + ks[1] + "(0x" + hdr.toString(16) + ")", coords: trQ, is2D: true };
      }
      if ((hdr & 0xF0) !== 0x00) throw new Error("Unknown SISO frame header");
      var phId = hdr & 3, secId = (((hdr >> 2) & 3) << 1) | 1, q4, tPt;
      if (phId <= 1) {
        var xl = spinLockAxial(xBase), stepD = TOTAL_P_DRUM.mulSmall(tStep);
        var xh = phId === 0 ? xl.add(stepD) : xl.sub(stepD);
        q4 = {
          7: [xh, Z0, Z1, Z0],
          1: [xh, Z0, Z2, Z0],
          3: [xh, zFromNum(6), zFromNum(6), Z1],
          5: [xh, Z0, zFromNum(5), zFromNum(3)]
        }[secId];
        tPt = [xh, Z1];
      } else {
        var kRim = halfB + (oddT ? 1 : 0);
        var xo = phId === 2 ? zShl1(kRim).add(Z1) : zShl1(kRim).sub(Z1);
        var zI = zShl1(kRim - 1).sub((secId === 3 || secId === 7) ? 1 : 2);
        var orth = spinLockOrthZ(xo, zI);
        var zc = orth[0].sub(orth[1].mulSmall((tStep || 0) + (seedOffset || 0) * 128));
        if (zc.le(Z0)) throw new Error("Out-of-cone z_c <= 0");
        q4 = [xo, (secId === 1 || secId === 7) ? Z0 : Z2, zc, Z0];
        tPt = [xo, zc];
      }
      var mix = (((phId << 2) | ((secId >> 1) & 3)) * 0x9E37) & 0xFFFF;
      if (((computeChiral16Tag(tPt[0], tPt[1]) ^ mix) & 0xFFFF) !== tag16) throw new Error("Chiral16 Mismatch");
      return { prime: normSplitQuat(q4), targetBits: targetBits, tStep: tStep, tag16: tag16, frameType: "Sector_" + secId + "_" + PHASE_LABELS[phId], coords: q4, is2D: false };
    }

    function packMersenneMode3(P) {
      var exp = Number(P);
      if (!Number.isInteger(exp) || exp < 3 || (exp & 1) === 0) throw new Error("Exponent P must be odd >= 3");
      var bytes = new Uint8Array([0x03].concat(encodeUleb128(1), encodeUleb128(exp - 2), [0x9E]));
      return { exponent: exp, hex: bytesToHex(bytes), payloadBits: (bytes.length - 1) * 8 - 1, wireBytes: bytes.length, approxDigits: approxDecimalDigits53(exp) };
    }
    function decodeMersenneMode3(blob) {
      if (blob.length < 4 || blob[0] !== 0x03) throw new Error("Not Mode-3 (0x03)");
      var u1 = decodeUleb128(blob, 1), u2 = decodeUleb128(blob, u1[1]);
      if (u1[0] !== 1 || u2[1] !== blob.length - 1 || blob[u2[1]] !== 0x9E) throw new Error("Corrupted Mode-3 tail");
      var P = u2[0] + 2;
      return { exponent: P, payloadBits: (blob.length - 1) * 8 - 1, approxDigits: approxDecimalDigits53(P) };
    }

    function jacobiSym(aIn, nIn) {
      var n = zFrom(nIn), a = zFrom(aIn).pyMod(n), res = 1;
      while (!a.isZero()) {
        var tz = a.ctz();
        if (tz > 0) {
          a = a.shr(tz);
          var nr8 = n.mod8();
          if ((tz & 1) && (nr8 === 3 || nr8 === 5)) res = -res;
        }
        if (a.mod4() === 3 && n.mod4() === 3) res = -res;
        // Fast single-limb finish whenever `a` drops to <= 32 bits!
        if (a.d.length === 1) {
          var au = a.d[0] >>> 0;
          if (au === 1) return res;
          var nu = au, ru = n.modSmall(au);
          while (ru !== 0) {
            var tz2 = 31 - Math.clz32(ru & -ru);
            if (tz2 > 0) {
              ru >>>= tz2;
              var n8 = nu & 7;
              if ((tz2 & 1) && (n8 === 3 || n8 === 5)) res = -res;
            }
            if ((ru & 3) === 3 && (nu & 3) === 3) res = -res;
            var t2 = nu % ru; nu = ru; ru = t2;
          }
          return nu === 1 ? res : 0;
        }
        var t = n.mod(a); n = a; a = t;
      }
      return n.eq(Z1) ? res : 0;
    }

    function solinasTrinomialPow(baseSmall, expIn, pIn) {
      var ctx = createMontCtx(pIn);
      return ctx.fromMont(ctx.powSmall(baseSmall, expIn));
    }

    function certifyPrime(nIn, fastSpp2Only) {
      var n = zFrom(nIn);
      if (n.lt(Z2)) return false;
      if (n.d.length === 1 && (n.d[0] >>> 0) < 64) {
        var v0 = n.d[0] >>> 0;
        return v0 === 2 || SMALL_PRIMES_64_NUM.indexOf(v0) >= 0;
      }
      if (!n.isOdd()) return false;
      var nb = n.bitLength();
      if (nb <= 64) {
        for (var i = 0; i < SMALL_PRIMES_64_NUM.length; i++) {
          var sp = SMALL_PRIMES_64_NUM[i];
          if (n.eq(sp)) return true;
          if (n.modSmall(sp) === 0) return false;
        }
        var ctx64 = createMontCtx(n);
        var d64 = n.sub(Z1), s64 = d64.ctz(); d64 = d64.shr(s64);
        for (var bi = 0; bi < DET_MR64_BASES_NUM.length; bi++) {
          var aNum = DET_MR64_BASES_NUM[bi];
          if (n.le(aNum) && n.modSmall(aNum) === 0) continue;
          var aM = ctx64.toMont(aNum);
          if (aM.isZero()) continue;
          var x = ctx64.powMont(aM, d64, aNum === 2);
          if (x.eq(ctx64.oneM) || x.eq(ctx64.negOneM)) continue;
          var ok = false;
          for (var r = 0; r < s64 - 1; r++) {
            x = ctx64.sqr(x);
            if (x.eq(ctx64.negOneM)) { ok = true; break; }
            if (x.eq(ctx64.oneM)) break;
          }
          if (!ok) return false;
        }
        return true;
      }
      for (var ci = 0; ci < PRIM_CHUNKS_61.length; ci++) {
        var pc = PRIM_CHUNKS_61[ci];
        if (gcdNum32(n.modSmall(pc), pc) !== 1) return false;
      }
      var ctx = createMontCtx(n);
      var dMr = n.sub(Z1), sMr = dMr.ctz(); dMr = dMr.shr(sMr);
      var xm = ctx.powSmall(2, dMr);
      if (!xm.eq(ctx.oneM) && !xm.eq(ctx.negOneM)) {
        var okM = false;
        for (var rm = 0; rm < sMr - 1; rm++) {
          xm = ctx.sqr(xm);
          if (xm.eq(ctx.negOneM)) { okM = true; break; }
          if (xm.eq(ctx.oneM)) break;
        }
        if (!okM) return false;
      }
      if (fastSpp2Only) return true;
      var pTr = 3;
      while (true) {
        var disc = pTr * pTr - 4, j = jacobiSym(disc, n);
        if (j === -1) break;
        if (j === 0) return n.eq(disc);
        if (pTr === 9) { var sq = isqrt(n); if (sq.sqr().eq(n)) return false; }
        pTr += 1;
      }
      var dLuc = n.add(Z1), sLuc = dLuc.ctz(); dLuc = dLuc.shr(sLuc);
      var pM = ctx.toMont(pTr), pair = ctx.lucasChainPairFromM(pM, dLuc);
      var vk = pair[0], vk1 = pair[1];
      if (vk.isZero() || ctx.add(vk1, vk1).eq(ctx.mul(pM, vk))) return true;
      for (var rL = 0; rL < sLuc - 1; rL++) {
        vk = ctx.sub(ctx.sqr(vk), ctx.twoM);
        if (vk.isZero()) return true;
      }
      return false;
    }

    function healSisoWireBlob(rawBytes) {
      for (var s0 = 0; s0 < 16; s0++) {
        try {
          var d0 = decodeDescriptor(rawBytes, s0);
          if (certifyPrime(d0.prime, d0.targetBits >= 4096)) return { healedBytes: new Uint8Array(rawBytes), decoded: d0, flippedByte: -1, flippedBit: -1 };
        } catch (_) {}
      }
      for (var sTry = 0; sTry < 4; sTry++) {
        for (var bIdx = 0; bIdx < rawBytes.length; bIdx++) {
          for (var bit = 0; bit < 8; bit++) {
            var trial = new Uint8Array(rawBytes); trial[bIdx] ^= (1 << bit);
            try {
              var dec = decodeDescriptor(trial, sTry), pBits = dec.prime.bitLength();
              var isKs = ((trial[2] >> 4) & 1) === 1;
              var bitsOk = isKs ? (pBits >= dec.targetBits - 8 && pBits <= dec.targetBits) : (pBits === dec.targetBits);
              if (dec.prime.gt(Z2) && bitsOk && certifyPrime(dec.prime, dec.targetBits >= 4096)) return { healedBytes: trial, decoded: dec, flippedByte: bIdx, flippedBit: bit };
            } catch (_) {}
          }
        }
      }
      throw new Error("No valid 1-bit Chiral16 + prime neighbor found.");
    }

    // Pure 4-Quadrant Fermat-17 Vernier PLL_64 ([0, 6, 17, 34, 51, 1, 18, 35, 52, ...], 4*17 === +4 mod 64)
    var PLL_64 = (function () {
      var order = [0, 6], seen = new Uint8Array(64); seen[0] = 1; seen[6] = 1;
      for (var b = 0; b < 16; b++) {
        for (var q = 1; q < 4; q++) { var v = (b + 17 * q) & 63; if (!seen[v]) { seen[v] = 1; order.push(v); } }
        var v0 = (b + 1) & 63; if (!seen[v0]) { seen[v0] = 1; order.push(v0); }
      }
      for (var k = 0; k < 64; k++) if (!seen[k]) order.push(k);
      return order;
    })();

    var QR17_MASK = 0, QR19_MASK = 0;
    for (var qk = 1; qk < 9; qk++) QR17_MASK |= (1 << ((qk * qk) % 17));
    for (var qj = 1; qj < 10; qj++) QR19_MASK |= (1 << ((qj * qj) % 19));

    var ODD_PRIMES = fastOddPrimesUpto(131072);
    var SPLIT_16K = [], HI_S17 = [], HI_S3 = [], HI_S5 = [];
    for (var pi = 0; pi < ODD_PRIMES.length; pi++) {
      var p = ODD_PRIMES[pi], rem8 = p & 7;
      if (p < 7) continue;
      if (p <= 16384) {
        if (rem8 === 1 || rem8 === 7) SPLIT_16K.push([p, modInvNum(sqrtModPNum(2, p), p)]);
      } else if (p <= 65536) {
        if (rem8 === 1 || rem8 === 7) HI_S17.push(p);
        var pQr19 = Boolean((QR19_MASK >> (p % 19)) & 1);
        if ((rem8 === 1 || rem8 === 7) === ((p & 3) === 1 ? pQr19 : !pQr19)) HI_S3.push(p);
        if ((QR17_MASK >> (p % 17)) & 1) HI_S5.push(p);
      }
    }
    var GUARD_SPLIT = prodTree(HI_S17);
    var GUARD_SEC = { 1: GUARD_SPLIT, 7: GUARD_SPLIT, 3: prodTree(HI_S3), 5: prodTree(HI_S5) };

    function fractalProdRemFilter(cands, primGuardIn) {
      var n = cands.length, primGuard = zFrom(primGuardIn);
      if (n === 0 || primGuard.le(Z1)) return cands;
      if (n <= 2) return cands.filter(function (it) { return gcdBig(it.cand, primGuard).eq(Z1); });
      var levels = [cands.map(function (it) { return zFrom(it.cand); })], cur = levels[0];
      while (cur.length > 1) {
        var nxt = [];
        for (var i = 0; i < cur.length - 1; i += 2) nxt.push(cur[i].mul(cur[i + 1]));
        if (cur.length & 1) nxt.push(cur[cur.length - 1]);
        levels.push(nxt); cur = nxt;
      }
      var rems = [primGuard.mod(levels[levels.length - 1][0])];
      for (var li = levels.length - 2; li >= 0; li--) {
        var nodes = levels[li], nl = nodes.length, nxtR = [];
        for (var idx = 0; idx < rems.length; idx++) {
          var rp = rems[idx], k2 = idx << 1;
          nxtR.push(rp.mod(nodes[k2]));
          if (k2 + 1 < nl) nxtR.push(rp.mod(nodes[k2 + 1]));
        }
        rems = nxtR;
      }
      return cands.filter(function (it, idx) { return gcdBig(it.cand, rems[idx]).eq(Z1); });
    }

    function resolveCycSieveLimit(bits, gearOverride) {
      var g = Number(gearOverride) || 0;
      if (g >= 16384) return Math.min(67108864, g);
      if (bits <= 1536) return 131072;
      if (bits <= 3072) return 524288;
      if (bits <= 6144) return 1048576;
      if (bits <= 12288) return 4194304;
      if (bits <= 24576) return 16777216;
      return 33554432;
    }

    var CYC24_PACK_CACHE = { maxLimit: 0, data: null, count: 0 };
    function injectSharedCyc24Pack(limit, uint32Data) {
      if (!uint32Data || CYC24_PACK_CACHE.maxLimit >= limit) return;
      CYC24_PACK_CACHE.maxLimit = limit;
      CYC24_PACK_CACHE.data = uint32Data;
      CYC24_PACK_CACHE.count = Math.floor(uint32Data.length / 5);
    }
    function getCyc24RootPack(targetLimit) {
      var lim = Math.max(131072, Math.min(67108864, Number(targetLimit) || 131072));
      if (CYC24_PACK_CACHE.data && CYC24_PACK_CACHE.maxLimit >= lim) {
        var arr = CYC24_PACK_CACHE.data, lo = 0, hi = CYC24_PACK_CACHE.count;
        while (lo < hi) { var mid = (lo + hi) >>> 1; if (arr[mid * 5] <= lim) lo = mid + 1; else hi = mid; }
        return { data: arr, count: lo, limit: lim };
      }
      var half = lim >>> 1, sv = new Uint8Array((half >>> 3) + 1);
      for (var i = 1; ((i << 1) | 1) * ((i << 1) | 1) <= lim; i++) {
        if ((sv[i >>> 3] & (1 << (i & 7))) === 0) {
          var p0 = (i << 1) | 1;
          for (var j = (p0 * p0) >>> 1; j <= half; j += p0) sv[j >>> 3] |= (1 << (j & 7));
        }
      }
      var pList = [];
      for (var k = 12; k <= half; k += 12) if ((sv[k >>> 3] & (1 << (k & 7))) === 0) pList.push((k << 1) | 1);
      var pack = new Uint32Array(pList.length * 5);
      for (var idx = 0; idx < pList.length; idx++) {
        var p = pList[idx], e24 = (p - 1) / 24, g = 2, r = 1, r2 = 1, r4 = 1;
        while (true) {
          r = modPowSafe53(g, e24, p); r2 = (r * r) % p; r4 = (r2 * r2) % p;
          if (((r4 * r4) % p - r4 + 1 + p) % p === 0) break;
          g++;
        }
        var r5 = (r * r4) % p, r7 = (r5 * r2) % p, r11 = (r7 * r4) % p, b5 = idx * 5;
        pack[b5] = p; pack[b5 + 1] = r; pack[b5 + 2] = r5; pack[b5 + 3] = r7; pack[b5 + 4] = r11;
      }
      CYC24_PACK_CACHE.maxLimit = lim;
      CYC24_PACK_CACHE.data = pack;
      CYC24_PACK_CACHE.count = pList.length;
      return { data: pack, count: pList.length, limit: lim };
    }
    getCyc24RootPack(131072);

    function extract6RingMasksFromBlk(blk, segBase, st) {
      var winOrbit = Math.floor(st / 64);
      var out = [];
      for (var r = 0; r < 6; r++) {
        var orb = Math.max(0, winOrbit - (5 - r));
        var baseStep = orb * 64, lo = 0, hi = 0;
        for (var slot = 0; slot < 64; slot++) {
          var idx = (baseStep + slot) - segBase;
          var alive = (idx >= 0 && idx < blk.length) ? (blk[idx] === 0) : (((slot + orb) & 1) === 1);
          if (alive) {
            if (slot < 32) lo = (lo | (1 << slot)) >>> 0;
            else hi = (hi | (1 << (slot - 32))) >>> 0;
          }
        }
        out.push(u64ToHex16(lo, hi));
      }
      return out;
    }

    function factorSmallOddInt(kVal) {
      var qs = [], d = 3, n = kVal;
      while (d * d <= n) { if (n % d === 0) { qs.push(d); while (n % d === 0) n = Math.floor(n / d); } d += 2; }
      if (n > 1) qs.push(n);
      return qs;
    }

    // Pure Zero-Float 53-Bit Shift-Subtract Hardware Integer Square Root (safe for all 0 <= n <= 2^53 - 1)
    function isqrt53(n) {
      if (n <= 0) return 0;
      var rem = Math.trunc(n), res = 0, bit = 4503599627370496; // 2^52
      while (bit > rem) bit = Math.trunc(bit / 4);
      while (bit !== 0) {
        if (rem >= res + bit) {
          rem -= res + bit;
          res = Math.trunc(res / 2) + bit;
        } else {
          res = Math.trunc(res / 2);
        }
        bit = Math.trunc(bit / 4);
      }
      return res;
    }

    // Universal Z[sqrt(2)] Norm-Sign Comparator: returns -1, 0, or +1 for (a, b) vs (c, d)
    // Safe in 53-bit JS Numbers whenever |a - c|, |b - d| <= 67,108,863
    function cmpZ2Num(a, b, c, d) {
      var da = a - c, db = b - d;
      if (da === 0 && db === 0) return 0;
      if (da >= 0 && db >= 0) return 1;
      if (da <= 0 && db <= 0) return -1;
      var norm = da * da - 2 * db * db;
      if (norm === 0) return 0;
      return (da > 0) ? (norm > 0 ? 1 : -1) : (norm < 0 ? 1 : -1);
    }

    // Exact Rosetta L12_EXT_4BAND Saturation Norms (zero floats, zero permil drift)
    function satAtLeastPreload(used, cap) { // (used, 0) >= (-1, 1) * cap
      var s = used + cap;
      return (s * s) >= (2 * cap * cap);
    }
    function satAtLeastGearUp(used, cap) { // (used, 0) >= (6, -4) * cap
      if (used >= cap) return true;
      var d = 6 * cap - used;
      return (32 * cap * cap) >= (d * d);
    }

    // Exact Integer Silver-Ratio Step: round(span * (-1, 1)) for span <= 33,554,431
    function silverStepExact(span) {
      var sp = Math.max(0, Math.trunc(span));
      if (sp === 0) return 0;
      var x = isqrt53(8 * sp * sp);
      return ((x + 1) >> 1) - sp;
    }

    // Exact 8-step Z[sqrt(2)] centi-quantizer: round(((dcA + dcB*sqrt(2)) / 20) * 100) in [-100, +100]
    function dcZ2ToCenti(dcA, dcB) {
      if (dcA === 0 && dcB === 0) return 0;
      var sA = 10 * dcA, sB = 10 * dcB, lo = -100, hi = 100;
      while (lo < hi) {
        var mid = (lo + hi + 1) >> 1;
        if (cmpZ2Num(sA, sB, 2 * mid - 1, 0) >= 0) lo = mid;
        else hi = mid - 1;
      }
      return lo;
    }

    // Exact Bennett Time-Reversible S20 Damper Steps over arbitrary-precision ZInt pairs (Rosetta S38)
    function stepZ2DcFwdZ(dcPair, amp20) {
      var a = zFrom(dcPair[0]), b = zFrom(dcPair[1]), ampZ = zFromNum(Math.trunc(amp20));
      var na = b.shl(2).sub(a.shl(1)).add(ampZ.mulSmall(3));
      var nb = a.shl(1).sub(b.shl(1)).sub(ampZ.shl(1));
      return [na, nb];
    }
    function stepZ2DcRevZ(dcPair, amp20) {
      var na = zFrom(dcPair[0]), nb = zFrom(dcPair[1]), ampZ = zFromNum(Math.trunc(amp20));
      var prevA = na.add(nb.shl(1)).add(ampZ).shr(1);
      var prevB = na.add(nb).sub(ampZ).shr(1);
      return [prevA, prevB];
    }

    env.DQF = {
      WasmALU: WASM,
      ProthNTT: { mulU32: prothNttMulU32, P0: NTT_P0, P1: NTT_P1, P2: NTT_P2 },
      NafRho: {
        canonicalizePairs: canonicalizePairs,
        fromZIntPair: nafRhoFromZIntPair,
        chiral16: chiral16FromNafRho,
        chiral16Pair: computeChiral16Tag
      },
      ZInt: ZInt, Z0: Z0, Z1: Z1, Z2: Z2, Z_M1: Z_M1, SMALL_Z: SMALL_Z,
      zFrom: zFrom, zFromNum: zFromNum, zFromDec: zFromDec, zFromHex: zFromHex, zShl1: zShl1,
      u64ToHex16: u64ToHex16, hex64ToPair: hex64ToPair, pairBit64: pairBit64, hex64Bit: hex64Bit,
      PHASE_LABELS: PHASE_LABELS, ALL_8_KEYSTONES: ALL_8_KEYSTONES, TOTAL_P_DRUM: TOTAL_P_DRUM,
      ODD_PRIMES: ODD_PRIMES, SPLIT_16K: SPLIT_16K, GUARD_SPLIT: GUARD_SPLIT, GUARD_SEC: GUARD_SEC, PLL_64: PLL_64,
      setWorkerHook: setWorkerHook, emitHook: emitHook, extract6RingMasksFromBlk: extract6RingMasksFromBlk,
      pyMod: pyMod, bitLength: bitLength, ctzBig: ctzBig, isqrt: isqrt, gcdBig: gcdBig,
      modInv: modInv, modPow: modPow, modPowSafe53: modPowSafe53, modInvNum: modInvNum,
      sqrtModPNum: sqrtModPNum, mulZ2: mulZ2, normZ2: normZ2, normSplitQuat: normSplitQuat,
      reduceToTrack: reduceToTrack, divmodZ2: divmodZ2,
      computeChiral16Tag: computeChiral16Tag, beamBaseX: beamBaseX, spinLockAxial: spinLockAxial,
      spinLockOrthZ: spinLockOrthZ, spinPinKeystone: spinPinKeystone,
      encodeUleb128: encodeUleb128, decodeUleb128: decodeUleb128, bytesToHex: bytesToHex, hexToBytes: hexToBytes,
      packDescriptor: packDescriptor, decodeDescriptor: decodeDescriptor,
      packMersenneMode3: packMersenneMode3, decodeMersenneMode3: decodeMersenneMode3,
      jacobiSym: jacobiSym, createMontCtx: createMontCtx, solinasTrinomialPow: solinasTrinomialPow,
      certifyPrime: certifyPrime, healSisoWireBlob: healSisoWireBlob, fractalProdRemFilter: fractalProdRemFilter,
      resolveCycSieveLimit: resolveCycSieveLimit, getCyc24RootPack: getCyc24RootPack, injectSharedCyc24Pack: injectSharedCyc24Pack,
      factorSmallOddInt: factorSmallOddInt,
      isqrt53: isqrt53, cmpZ2Num: cmpZ2Num, satAtLeastPreload: satAtLeastPreload, satAtLeastGearUp: satAtLeastGearUp,
      silverStepExact: silverStepExact, dcZ2ToCenti: dcZ2ToCenti, stepZ2DcFwdZ: stepZ2DcFwdZ, stepZ2DcRevZ: stepZ2DcRevZ
    };
  }

  installKernel(root);

  function buildWorkerSource(expInstallerFn) {
    return (
      '"use strict";\n' +
      '(' + installKernel.toString() + ')(self);\n' +
      (expInstallerFn ? '(' + expInstallerFn.toString() + ')(self.DQF);\n' : '') +
      '(function(){\n' +
      '  var D = self.DQF;\n' +
      '  self.onmessage = function(e){\n' +
      '    var d = e.data || {}, taskId = d.taskId;\n' +
      '    try {\n' +
      '      if (d.cmd === "ping") { self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
      '      if (d.cmd === "build_sieve") {\n' +
      '        var t0 = performance.now(), pk = D.getCyc24RootPack(d.limit);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { limit: pk.limit, count: pk.count, ms: performance.now() - t0, pack: pk.data.slice(0, pk.count * 5) } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "inject_sieve") { D.injectSharedCyc24Pack(d.limit, d.pack); self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
      '      if (d.cmd === "call") {\n' +
      '        var lastP = performance.now();\n' +
      '        D.setWorkerHook(function(step, mrs, sec, ringMasks){\n' +
      '          var now = performance.now();\n' +
      '          if (now - lastP >= 38) { lastP = now; self.postMessage({ type: "prog", taskId: taskId, step: step, mrs: mrs, sec: sec, ringMasks: ringMasks || null }); }\n' +
      '        });\n' +
      '        var res = D[d.fn].apply(D, d.args || []);\n' +
      '        D.setWorkerHook(null);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: res });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "upgrade_bpsw") {\n' +
      '        var tu = performance.now(), okU = D.certifyPrime(D.zFromDec(d.primeStr), false);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { ok: okU, ms: performance.now() - tu } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "decode_wire") {\n' +
      '        var rawW = D.hexToBytes(d.hex);\n' +
      '        if (rawW[0] === 0x03 && rawW[rawW.length - 1] === 0x9E) {\n' +
      '          var m3 = D.decodeMersenneMode3(rawW);\n' +
      '          self.postMessage({ type: "done", taskId: taskId, result: { text: "[MODE-3 MERSENNE VERIFIED ✓]\\nExponent P : " + m3.exponent.toLocaleString() + " (~" + m3.approxDigits.toLocaleString() + " digits)\\nPayload    : " + m3.payloadBits + " bits (" + (m3.exponent / m3.payloadBits).toFixed(1) + ":1)" } });\n' +
      '          return;\n' +
      '        }\n' +
      '        var dec = null, lErr = null;\n' +
      '        for (var s = 0; s < 16; s++) { try { dec = D.decodeDescriptor(rawW, s); break; } catch (ex) { if (s === 0) lErr = ex; } }\n' +
      '        if (!dec) throw (lErr || new Error("Chiral16 Mismatch"));\n' +
      '        var cOk = D.certifyPrime(dec.prime, dec.targetBits >= 4096);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { text: "[STATELESS WIRE & CHIRAL16 VERIFIED ✓]\\nFrame   : " + dec.frameType + "\\nSize    : " + dec.targetBits + " bits | Step t = " + dec.tStep + "\\nTag16   : 0x" + dec.tag16.toString(16).padStart(4, "0").toUpperCase() + " | Certified Prime: " + cOk + "\\nPrime p : " + dec.prime.toString(10) } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "heal_wire") {\n' +
      '        var h = D.healSisoWireBlob(new Uint8Array(d.bytes));\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { healedHex: D.bytesToHex(h.healedBytes), flippedByte: h.flippedByte, flippedBit: h.flippedBit } });\n' +
      '        return;\n' +
      '      }\n' +
      '      throw new Error("Unknown cmd: " + d.cmd);\n' +
      '    } catch (err) {\n' +
      '      D.setWorkerHook(null);\n' +
      '      self.postMessage({ type: "err", taskId: taskId, error: err && err.message ? err.message : String(err) });\n' +
      '    }\n' +
      '  };\n' +
      '})();\n'
    );
  }

  function createWorkerPool(expInstallerFn, numWorkers) {
    if (expInstallerFn) expInstallerFn(root.DQF);
    var N = numWorkers || 7;
    var workers = new Array(N), pending = new Array(N);
    var blobUrl = null, directMode = false, taskSeq = 1;
    var sharedMax = 131072, sharedPack = null;

    function getUrl() {
      if (!blobUrl) blobUrl = URL.createObjectURL(new Blob([buildWorkerSource(expInstallerFn)], { type: "application/javascript" }));
      return blobUrl;
    }
    function spawn(slot) {
      var w = new Worker(getUrl());
      pending[slot] = null;
      w.onmessage = function (e) {
        var m = e.data || {}, p = pending[slot];
        if (!p || p.taskId !== m.taskId) return;
        if (m.type === "prog") { if (p.onProg) p.onProg(m, slot); return; }
        pending[slot] = null;
        if (m.type === "done") p.resolve(m.result);
        else p.reject(new Error(m.error || "Worker error"));
      };
      w.onerror = function (err) {
        var p = pending[slot]; pending[slot] = null;
        if (p) p.reject(new Error(err.message || "Worker runtime error"));
      };
      workers[slot] = w;
    }
    function exec(slot, payload, onProg) {
      if (directMode) {
        return new Promise(function (resolve, reject) {
          setTimeout(function () {
            try {
              var D = root.DQF;
              if (payload.cmd === "call") resolve(D[payload.fn].apply(D, payload.args || []));
              else if (payload.cmd === "ping") resolve({ ok: true });
              else if (payload.cmd === "build_sieve") { var pk = D.getCyc24RootPack(payload.limit); resolve({ limit: pk.limit, count: pk.count, ms: 1, pack: pk.data.slice(0, pk.count * 5) }); }
              else if (payload.cmd === "inject_sieve") resolve({ ok: true });
              else if (payload.cmd === "upgrade_bpsw") { var t0 = performance.now(); resolve({ ok: D.certifyPrime(D.zFromDec(payload.primeStr), false), ms: performance.now() - t0 }); }
            } catch (ex) { reject(ex); }
          }, 4);
        });
      }
      return new Promise(function (resolve, reject) {
        var s = (slot >= 0 && slot < N && !pending[slot]) ? slot : -1;
        if (s < 0) for (var i = 0; i < N; i++) if (!pending[i]) { s = i; break; }
        if (s < 0) s = 0;
        var tid = taskSeq++;
        pending[s] = { taskId: tid, resolve: resolve, reject: reject, onProg: onProg || null };
        var msg = {};
        for (var k in payload) if (Object.prototype.hasOwnProperty.call(payload, k)) msg[k] = payload[k];
        msg.taskId = tid;
        workers[s].postMessage(msg);
      });
    }
    function abortSlots(slots, reason) {
      if (directMode) return;
      for (var i = 0; i < slots.length; i++) {
        var s = slots[i], p = pending[s];
        pending[s] = null;
        if (p) {
          if (workers[s]) { try { workers[s].terminate(); } catch (_) {} }
          spawn(s);
          if (sharedPack && sharedMax > 131072) exec(s, { cmd: "inject_sieve", limit: sharedMax, pack: sharedPack }).catch(function () {});
          var err = new Error(reason || "Aborted"); err.aborted = true;
          p.reject(err);
        }
      }
    }
    async function ensureSharedSieve(bits, gearVal, onStatus) {
      var needed = root.DQF.resolveCycSieveLimit(bits, gearVal);
      if (needed <= sharedMax) return null;
      if (onStatus) onStatus("Building " + (needed / 1048576).toFixed(1) + "M Sieve (1×)...");
      var built = await exec(0, { cmd: "build_sieve", limit: needed });
      sharedMax = built.limit; sharedPack = built.pack;
      if (!directMode) {
        var jobs = [];
        for (var s = 1; s < N; s++) jobs.push(exec(s, { cmd: "inject_sieve", limit: built.limit, pack: built.pack }));
        await Promise.all(jobs);
      }
      if (onStatus) onStatus("Sieve: " + (built.limit >= 1048576 ? ((built.limit / 1048576).toFixed(1) + "M") : "131K") + " Shared (" + built.count.toLocaleString() + "p)");
      return built;
    }
    function boot() {
      var t0 = performance.now();
      try {
        for (var i = 0; i < N; i++) spawn(i);
        var ps = [];
        for (var c = 0; c < N; c++) ps.push(exec(c, { cmd: "ping" }));
        return Promise.all(ps).then(function () { return { ok: true, workers: N, ms: performance.now() - t0 }; })
          .catch(function () { directMode = true; return { ok: true, workers: 1, ms: performance.now() - t0, direct: true }; });
      } catch (_) { directMode = true; return Promise.resolve({ ok: true, workers: 1, ms: 1, direct: true }); }
    }
    return { numWorkers: N, boot: boot, exec: exec, abortSlots: abortSlots, ensureSharedSieve: ensureSharedSieve };
  }

  function createVaultManager() {
    var D = root.DQF;
    var vault = [], logMode = "all_runs", seq = 0, lastRawJson = null;
    function syncFromStorage() {
      try {
        var raw = localStorage.getItem("dqf_prime_vault_v72");
        if (raw !== null && raw !== lastRawJson) {
          var parsed = JSON.parse(raw || "[]");
          if (Array.isArray(parsed)) {
            vault = parsed;
            if (vault.length > seq) seq = vault.length;
            lastRawJson = raw;
          }
        }
        var sm = localStorage.getItem("dqf_vault_log_mode_v72");
        if (sm === "all_runs" || sm === "best_bump" || sm === "strict") logMode = sm;
      } catch (_) {}
      return vault;
    }
    try {
      lastRawJson = localStorage.getItem("dqf_prime_vault_v72");
      vault = JSON.parse(lastRawJson || "[]");
      if (!Array.isArray(vault)) vault = [];
      seq = vault.length;
      var sm = localStorage.getItem("dqf_vault_log_mode_v72");
      if (sm === "all_runs" || sm === "best_bump" || sm === "strict") logMode = sm;
    } catch (_) { vault = []; }

    function save() {
      try {
        var s = JSON.stringify(vault);
        localStorage.setItem("dqf_prime_vault_v72", s);
        lastRawJson = s;
      } catch (_) {}
    }
    function setMode(m) { logMode = m; try { localStorage.setItem("dqf_vault_log_mode_v72", m); } catch (_) {} }
    function getMode() { return logMode; }
    function getList() { return vault; }
    function clear() { vault = []; save(); }

    function formatMs(ms) {
      if (typeof ms !== "number" || !Number.isFinite(ms) || ms <= 0) return "—";
      return ms >= 1000 ? ((ms / 1000).toFixed(2) + " s") : (ms.toFixed(1) + " ms");
    }
    function formatKbps(bps) {
      if (typeof bps !== "number" || !Number.isFinite(bps) || bps <= 0) return "—";
      return bps >= 1000 ? ((bps / 1000).toFixed(1) + " kb/s") : (Math.round(bps) + " b/s");
    }
    function telemetry(res) {
      var bits = Number(res.bits) || (res.primeStr && /^[0-9]+$/.test(String(res.primeStr)) ? D.zFromDec(res.primeStr).bitLength() : 0);
      var digits = Number(res.digits) || (res.primeStr ? String(res.primeStr).length : 0);
      var wBits = Number(res.wireBits) || (res.wireHex ? (String(res.wireHex).replace(/^0x/i, "").length >> 1) * 8 : 48) || 48;
      var hasT = typeof res.wallMs === "number" && Number.isFinite(res.wallMs) && res.wallMs >= 0;
      var rawMs = hasT ? Number(res.wallMs.toFixed(3)) : 0;
      var wallMs = hasT ? (rawMs > 0 ? rawMs : 1) : null;
      var mrCalls = (typeof res.mrCalls === "number" && res.mrCalls > 0) ? Math.round(res.mrCalls) : null;
      var msPerMr = (wallMs !== null && mrCalls !== null) ? Number((wallMs / mrCalls).toFixed(2)) : null;
      var bitsPerSec = (wallMs !== null && bits > 0) ? Math.round(bits / (wallMs / 1000)) : null;
      var digitsPerSec = (wallMs !== null && digits > 0) ? Math.round(digits / (wallMs / 1000)) : null;
      var wireRatio = (bits > 0 && wBits > 0) ? Number((bits / wBits).toFixed(2)) : null;
      return { bits: bits, digits: digits, wireBits: wBits, wallMs: wallMs, mrCalls: mrCalls, msPerMr: msPerMr, bitsPerSec: bitsPerSec, digitsPerSec: digitsPerSec, wireRatio: wireRatio };
    }

    function logRun(res, opts) {
      if (!res || !res.primeStr) return;
      var o = opts || {}; if (o.skipVault) return;
      if (!o._batchSyncDone) syncFromStorage();
      var cleanHex = String(res.wireHex || "").replace(/^0x/i, "");
      var tm = telemetry(res), mode = o.forceMode || logMode;
      var nowStr = (res.time && o.keepTime) ? res.time : new Date().toLocaleTimeString();
      var exIdx = -1;
      for (var i = 0; i < vault.length; i++) if (vault[i].primeStr === res.primeStr) { exIdx = i; break; }

      if (mode === "all_runs" && !o.isImportDedup) {
        var ph = 0; for (var j = 0; j < vault.length; j++) if (vault[j].primeStr === res.primeStr) ph++;
        vault.unshift({
          runId: ++seq, hits: ph + 1, time: nowStr, bits: tm.bits, digits: tm.digits,
          wallMs: tm.wallMs, mrCalls: tm.mrCalls, msPerMr: tm.msPerMr, bitsPerSec: tm.bitsPerSec, digitsPerSec: tm.digitsPerSec,
          wireRatio: tm.wireRatio, sector: res.sector, phase: res.phase, wireHex: cleanHex, wireBits: tm.wireBits,
          tag16: res.tag16 || 0, tStep: res.tStep || 0, is2D: Boolean(res.is2D), isProven: Boolean(res.isProven),
          fastCert: Boolean(res.fastCert), coordsStr: res.coordsStr || [], freeSqrt2Str: res.freeSqrt2Str || null,
          ringMasks: res.ringMasks || null, gateEdgeStr: res.gateEdgeStr || null,
          primeStr: res.primeStr, primePreview: res.primeStr.slice(0, 26)
        });
        if (vault.length > 500) vault.pop();
        save(); return;
      }
      if (exIdx < 0) {
        vault.unshift({
          runId: ++seq, hits: res.hits || 1, time: nowStr, bits: tm.bits, digits: tm.digits,
          wallMs: tm.wallMs, mrCalls: tm.mrCalls, msPerMr: tm.msPerMr, bitsPerSec: tm.bitsPerSec, digitsPerSec: tm.digitsPerSec,
          wireRatio: tm.wireRatio, sector: res.sector, phase: res.phase, wireHex: cleanHex, wireBits: tm.wireBits,
          tag16: res.tag16 || 0, tStep: res.tStep || 0, is2D: Boolean(res.is2D), isProven: Boolean(res.isProven),
          fastCert: Boolean(res.fastCert), coordsStr: res.coordsStr || [], freeSqrt2Str: res.freeSqrt2Str || null,
          ringMasks: res.ringMasks || null, gateEdgeStr: res.gateEdgeStr || null,
          primeStr: res.primeStr, primePreview: res.primeStr.slice(0, 26)
        });
        if (vault.length > 500) vault.pop();
      } else {
        var ex = vault[exIdx]; ex.hits = (ex.hits || 1) + 1;
        if (tm.wallMs !== null && (!ex.wallMs || (mode === "best_bump" && tm.wallMs < ex.wallMs) || o.isCertUpgrade)) {
          ex.wallMs = tm.wallMs; ex.mrCalls = tm.mrCalls; ex.msPerMr = tm.msPerMr; ex.bitsPerSec = tm.bitsPerSec;
        }
        if (ex.fastCert && res.fastCert === false) ex.fastCert = false;
        if (!ex.isProven && res.isProven) ex.isProven = true;
        if (mode === "best_bump" && exIdx > 0) { ex.time = nowStr; vault.splice(exIdx, 1); vault.unshift(ex); }
      }
      save();
    }

    function deduplicate() {
      syncFromStorage();
      var before = vault.length, uniq = [], seen = {};
      for (var i = 0; i < vault.length; i++) {
        var v = vault[i]; if (!v || !v.primeStr) continue;
        if (seen[v.primeStr] === undefined) { v.hits = v.hits || 1; seen[v.primeStr] = uniq.length; uniq.push(v); }
        else {
          var ex = uniq[seen[v.primeStr]]; ex.hits = (ex.hits || 1) + (v.hits || 1);
          if (v.wallMs && (!ex.wallMs || v.wallMs < ex.wallMs)) { ex.wallMs = v.wallMs; ex.mrCalls = v.mrCalls; ex.msPerMr = v.msPerMr; ex.bitsPerSec = v.bitsPerSec; }
          if (!ex.isProven && v.isProven) ex.isProven = true;
        }
      }
      vault = uniq; save(); return before - uniq.length;
    }

    function exportTxt() {
      var hdr = "=========================================================================\nDQF-V12.36 ZERO-BIGINT MODULAR PRIME VAULT & SIEVE-GATE TELEMETRY LEDGER\nExported : " + new Date().toLocaleString() + "\nCaptured : " + vault.length + " Primes\n=========================================================================\n\n";
      return hdr + vault.map(function (v, idx) {
        var tm = telemetry(v), cert = v.isProven ? "100% PROVEN" : (v.fastCert ? "SPP-2" : "SL2(Z) BPSW");
        var stL = tm.wallMs !== null ? ("Harvest: " + formatMs(tm.wallMs) + " (" + Math.round(tm.wallMs) + " ms) | Speed: " + formatKbps(tm.bitsPerSec) + (tm.mrCalls ? " | Tests: " + tm.mrCalls + " MR (" + tm.msPerMr + " ms/MR)" : "")) : "Harvest: untimed";
        return "#" + (idx + 1) + " [" + tm.bits + "b (" + tm.digits + "d) | Sector " + v.sector + " mod 8 | " + cert + " | Logged " + v.time + "]\nPhase : " + v.phase + " | Wire: 0x" + v.wireHex + " (" + tm.wireBits + "b, " + (tm.wireRatio || "—") + ":1)\n" + stL + "\n" + v.primeStr + "\n";
      }).join("\n");
    }

    function exportCsv() {
      var hdr = "time,bits,digits,harvest_ms,mr_calls,ms_per_mr,bits_per_sec,wire_bits,wire_ratio,sector,cert,phase,t_step,gate_edge,wireHex,prime\n";
      return hdr + vault.map(function (v) {
        var tm = telemetry(v), cert = v.isProven ? "100%_PROVEN" : (v.fastCert ? "SPP-2" : "SL2(Z)_BPSW");
        return ['"' + (v.time || "") + '"', tm.bits, tm.digits, tm.wallMs || "", tm.mrCalls || "", tm.msPerMr || "", tm.bitsPerSec || "", tm.wireBits, tm.wireRatio || "", v.sector, cert, '"' + String(v.phase || "") + '"', v.tStep || 0, '"' + (v.gateEdgeStr || "") + '"', "0x" + v.wireHex, v.primeStr].join(",");
      }).join("\n");
    }

    function importRaw(rawText) {
      var tr = String(rawText || "").trim(), arr = [];
      if (tr.charAt(0) === "[") arr = JSON.parse(tr);
      else {
        var lines = tr.split("\n"), i = 0;
        while (i < lines.length) {
          var ln = lines[i].trim();
          if (ln.charAt(0) === "#" && ln.indexOf(" | Sector ") > 0) {
            var lb = ln.indexOf("["), rb = ln.lastIndexOf("]");
            var pLn = (lines[i + 1] || "").trim(), dLn = (lines[i + 3] || "").trim();
            if (lb > 0 && rb > lb && pLn.indexOf("Phase") === 0 && dLn.length > 5) {
              var pts = ln.slice(lb + 1, rb).split("|").map(function (s) { return s.trim(); });
              var pPts = pLn.split("|"), wRaw = (pPts[1] || "").trim(), ox = wRaw.indexOf("0x"), sp = wRaw.indexOf(" ", ox + 2);
              var wh = ox >= 0 ? wRaw.slice(ox + 2, sp > 0 ? sp : undefined).trim().toLowerCase() : "";
              arr.push({ bits: parseInt(pts[0], 10) || 0, digits: dLn.length, sector: parseInt(pts[1].replace("Sector", ""), 10) || 1, isProven: (pts[2] || "").indexOf("PROVEN") >= 0, fastCert: (pts[2] || "").indexOf("SPP-2") >= 0, time: (pts[3] || "").replace("Logged", "").trim(), phase: (pPts[0] || "").replace("Phase", "").replace(":", "").trim(), wireHex: wh, primeStr: dLn });
              i += 4; continue;
            }
          }
          i++;
        }
      }
      if (!arr.length) throw new Error("No valid prime entries found");
      syncFromStorage();
      var added = 0, ded = (logMode !== "all_runs");
      for (var k = arr.length - 1; k >= 0; k--) { var b = vault.length; logRun(arr[k], { keepTime: true, isImportDedup: ded, _batchSyncDone: true }); if (vault.length > b) added++; }
      return added;
    }

    return {
      getList: getList, getMode: getMode, setMode: setMode, clear: clear, syncFromStorage: syncFromStorage,
      formatMs: formatMs, formatKbps: formatKbps, telemetry: telemetry,
      logRun: logRun, deduplicate: deduplicate, exportTxt: exportTxt, exportCsv: exportCsv, importRaw: importRaw
    };
  }

  root.DQFCore = {
    version: "12.46.0",
    installKernel: installKernel,
    createWorkerPool: createWorkerPool,
    createVaultManager: createVaultManager
  };
})(typeof self !== "undefined" ? self : window);
