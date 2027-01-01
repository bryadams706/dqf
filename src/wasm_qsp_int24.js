/* @dqf-generated-from src/dqf/edges/wasm_qsp_int24.edge.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/edges/wasm_qsp_int24.edge.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Compiled Bedrock EDGE) from src/dqf/edges/wasm_qsp_int24.edge.dqf
 * Bricks (1): dqf.wasm_qsp_int24
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_wasm_qsp_int24(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0025088:083B:120:27095";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorDivPosV3 = _v3.floorDivPosV3;
    var truncDivV3 = _v3.truncDivV3;
    var clampIntV3 = _v3.clampIntV3;

    /* @dqf-extern-host L20 ALLOW [WebAssembly] */
    function hasHostWebAssembly() {
      return typeof WebAssembly !== "undefined";
    }

    /* @dqf-extern-host L24 ALLOW [WebAssembly] */
    function instantiateWasmQspBytes(binBytes) {
      if (typeof WebAssembly === "undefined") return null;
      try {
      var mod = new WebAssembly.Module(binBytes);
      var inst = new WebAssembly.Instance(mod);
      return { exports: inst.exports, i32: new Int32Array(inst.exports.mem.buffer) };
      } catch (_e) {
      return null;
      }
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.wasm_qsp_int24",
        kind: "codec",
        requires: [],
        pins: { in: "fir128_spec", out: "pcm_int24_48k" },
        doc: {
          summary: "Zero-dependency byte-assembled inline i64 WebAssembly 48 kHz int24 QSP accelerator (128-tap Q14 FIR, integer AMDF pitch period, 4x4 Hadamard FDN) with bit-exact pure-JS fallback.",
          in: "{ samples: Int32Array, taps128: Int16Array|Int32Array, normDiv } or AMDF / Hadamard block",
          out: "Int32Array signed int24 [-8388607..+8388607] convolved PCM buffer (0-LSB identical between Wasm i64 and pure JS)",
          rosettaRef: ["KERNEL", "L01", "S20"],
          guards: ["Keep all JS<->Wasm exports strictly i32 pointer/count typed so V8 never materializes native JS BigInt (BigInt == 0).", "Enforce 0-LSB bit-for-bit parity between Wasm i64 MAC accumulators and pure-JS fallback across full-scale +-8,388,607 int24 inputs (CLASS-01)."]
        },
        create: function (ports) {
          var INT24_MAX = 8388607;
          function ulebWasm(v) {
            /* @dqf:L55 [= MESH] */
            var o = [];
            var x = ((v) >>> 0);
            var more = 1;
            var _wbCap_1 = 16, _wbCnt_1 = 0;
            while ((more === 1)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.wasm_qsp_int24: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var b = (x & 127);
              x = (((x) >>> 0) >>> (7));
              if ((x !== 0)) {
                b = (b | 128);
              } else {
                more = 0;
              }
              o.push(b);
            }
            return o;
          }
          function slebWasm(vIn) {
            /* @dqf:L74 [= MESH] */
            var v = ((vIn) | 0);
            var o = [];
            var more = 1;
            var _wbCap_2 = 16, _wbCnt_2 = 0;
            while ((more === 1)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.wasm_qsp_int24: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var b = (v & 127);
              v = (((v) | 0) >> (7));
              if ((((v === 0) && ((b & 64) === 0)) || ((v === (-1)) && ((b & 64) !== 0)))) {
                more = 0;
              } else {
                b = (b | 128);
              }
              o.push(b);
            }
            return o;
          }
          function secWasm(secId, body) {
            /* @dqf:L93 [= MESH] */
            return [secId].concat(ulebWasm(body.length), body);
          }
          function strBytesWasm(s) {
            /* @dqf:L99 [= MESH] */
            var a = [s.length];
            for (var i = 0; i < s.length; i++) {
              a.push(s.charCodeAt(i));
            }
            return a;
          }
          function encFnWasm(localDecls, codeArr) {
            /* @dqf:L109 [= MESH] */
            var b = [localDecls.length];
            for (var i = 0; i < localDecls.length; i++) {
              var pair = localDecls[i];
              b = b.concat(ulebWasm(pair[0]), [pair[1]]);
            }
            b = b.concat(codeArr, [11]);
            return ulebWasm(b.length).concat(b);
          }
          function buildWasmQspKernel(frameIn) {
            /* @dqf:L121 [= MESH] */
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
            var OP_get = 32;
            var OP_set = 33;
            var OP_tee = 34;
            var OP_i32_load = 40;
            var OP_i64_load32_s = 52;
            var OP_i32_store = 54;
            var OP_i32_const = 65;
            var OP_i64_const = 66;
            var OP_i32_lt_s = 72;
            var OP_i32_gt_s = 74;
            var OP_i32_ge_s = 78;
            var OP_i64_lt_s = 83;
            var OP_i32_add = 106;
            var OP_i32_sub = 107;
            var OP_i32_shl = 116;
            var OP_i64_add = 124;
            var OP_i64_mul = 126;
            var OP_i64_div_s = 127;
            var OP_i64_shr_u = 136;
            var OP_i32_wrap_i64 = 167;
            var OP_i64_extend_i32_s = 172;
            var types = secWasm(1, [3, FUNC_TAG, 5, I32, I32, I32, I32, I32, 1, I32, FUNC_TAG, 6, I32, I32, I32, I32, I32, I32, 1, I32, FUNC_TAG, 6, I32, I32, I32, I32, I32, I32, 0]);
            var funcs = secWasm(3, [3, 0, 1, 2]);
            var mems = secWasm(5, [1, 0, 16]);
            var exps = secWasm(7, [4].concat(strBytesWasm("mem"), [2, 0], strBytesWasm("fir128I64"), [0, 0], strBytesWasm("amdfI64"), [0, 1], strBytesWasm("hadamard4"), [0, 2]));
            var f0 = [OP_i32_const, 0, OP_set, 5, OP_i32_const, 0, OP_set, 7, OP_get, 4, OP_i64_extend_i32_s, OP_set, 12, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 5, OP_get, 3, OP_i32_ge_s, OP_br_if, 1, OP_i64_const, 0, OP_set, 11, OP_i32_const, 0, OP_set, 6, OP_get, 5, OP_i32_const].concat(slebWasm(127), [OP_i32_add, OP_set, 10, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_i32_const], slebWasm(128), [OP_i32_ge_s, OP_br_if, 1, OP_get, 11, OP_get, 0, OP_get, 10, OP_get, 6, OP_i32_sub, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_s, 2, 0, OP_get, 1, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i64_load32_s, 2, 0, OP_i64_mul, OP_i64_add, OP_set, 11, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 11, OP_get, 12, OP_i64_div_s, OP_i32_wrap_i64, OP_set, 8, OP_get, 8, OP_i32_const], slebWasm(INT24_MAX), [OP_i32_gt_s, OP_if, VOID_BLK, OP_i32_const], slebWasm(INT24_MAX), [OP_set, 8, OP_else, OP_get, 8, OP_i32_const], slebWasm((-INT24_MAX)), [OP_i32_lt_s, OP_if, VOID_BLK, OP_i32_const], slebWasm((-INT24_MAX)), [OP_set, 8, OP_end, OP_end, OP_get, 2, OP_get, 5, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_get, 8, OP_i32_store, 2, 0, OP_get, 8, OP_i32_const, 0, OP_i32_lt_s, OP_if, I32, OP_i32_const, 0, OP_get, 8, OP_i32_sub, OP_else, OP_get, 8, OP_end, OP_tee, 9, OP_get, 7, OP_i32_gt_s, OP_if, VOID_BLK, OP_get, 9, OP_set, 7, OP_end, OP_get, 5, OP_i32_const, 1, OP_i32_add, OP_set, 5, OP_br, 0, OP_end, OP_end, OP_get, 7]);
            var f1 = [OP_get, 2, OP_set, 6, OP_get, 2, OP_set, 8, OP_i64_const].concat(slebWasm(1073741824), [OP_i64_const], slebWasm(1073741824), [OP_i64_mul, OP_set, 11, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 3, OP_i32_gt_s, OP_br_if, 1, OP_i64_const, 0, OP_set, 10, OP_i32_const, 0, OP_set, 7, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 7, OP_get, 1, OP_i32_ge_s, OP_br_if, 1, OP_get, 0, OP_get, 7, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_get, 0, OP_get, 7, OP_get, 6, OP_i32_add, OP_i32_const, 2, OP_i32_shl, OP_i32_add, OP_i32_load, 2, 0, OP_i32_sub, OP_tee, 9, OP_i32_const, 0, OP_i32_lt_s, OP_if, I32, OP_i32_const, 0, OP_get, 9, OP_i32_sub, OP_else, OP_get, 9, OP_end, OP_i64_extend_i32_s, OP_get, 10, OP_i64_add, OP_set, 10, OP_get, 7, OP_get, 4, OP_i32_add, OP_set, 7, OP_br, 0, OP_end, OP_end, OP_get, 10, OP_get, 11, OP_i64_lt_s, OP_if, VOID_BLK, OP_get, 10, OP_set, 11, OP_get, 6, OP_set, 8, OP_end, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end, OP_get, 5, OP_get, 8, OP_i32_store, 2, 0, OP_get, 5, OP_i32_const, 4, OP_i32_add, OP_get, 11, OP_i32_wrap_i64, OP_i32_store, 2, 0, OP_get, 5, OP_i32_const, 8, OP_i32_add, OP_get, 11, OP_i64_const, 32, OP_i64_shr_u, OP_i32_wrap_i64, OP_i32_store, 2, 0, OP_get, 8]);
            var f2 = [OP_i32_const, 0, OP_set, 6, OP_get, 5, OP_i64_extend_i32_s, OP_set, 16, OP_i64_const].concat(slebWasm(2048), [OP_set, 17, OP_block, VOID_BLK, OP_loop, VOID_BLK, OP_get, 6, OP_get, 4, OP_i32_ge_s, OP_br_if, 1, OP_get, 6, OP_i32_const, 2, OP_i32_shl, OP_set, 15, OP_get, 0, OP_get, 15, OP_i32_add, OP_i32_load, 2, 0, OP_set, 7, OP_get, 1, OP_get, 15, OP_i32_add, OP_i32_load, 2, 0, OP_set, 8, OP_get, 2, OP_get, 15, OP_i32_add, OP_i32_load, 2, 0, OP_set, 9, OP_get, 3, OP_get, 15, OP_i32_add, OP_i32_load, 2, 0, OP_set, 10, OP_get, 7, OP_get, 8, OP_i32_add, OP_set, 11, OP_get, 7, OP_get, 8, OP_i32_sub, OP_set, 12, OP_get, 9, OP_get, 10, OP_i32_add, OP_set, 13, OP_get, 9, OP_get, 10, OP_i32_sub, OP_set, 14, OP_get, 0, OP_get, 15, OP_i32_add, OP_get, 11, OP_get, 13, OP_i32_add, OP_i64_extend_i32_s, OP_get, 16, OP_i64_mul, OP_get, 17, OP_i64_div_s, OP_i32_wrap_i64, OP_i32_store, 2, 0, OP_get, 1, OP_get, 15, OP_i32_add, OP_get, 12, OP_get, 14, OP_i32_add, OP_i64_extend_i32_s, OP_get, 16, OP_i64_mul, OP_get, 17, OP_i64_div_s, OP_i32_wrap_i64, OP_i32_store, 2, 0, OP_get, 2, OP_get, 15, OP_i32_add, OP_get, 11, OP_get, 13, OP_i32_sub, OP_i64_extend_i32_s, OP_get, 16, OP_i64_mul, OP_get, 17, OP_i64_div_s, OP_i32_wrap_i64, OP_i32_store, 2, 0, OP_get, 3, OP_get, 15, OP_i32_add, OP_get, 12, OP_get, 14, OP_i32_sub, OP_i64_extend_i32_s, OP_get, 16, OP_i64_mul, OP_get, 17, OP_i64_div_s, OP_i32_wrap_i64, OP_i32_store, 2, 0, OP_get, 6, OP_i32_const, 1, OP_i32_add, OP_set, 6, OP_br, 0, OP_end, OP_end]);
            var codeSec = secWasm(10, [3].concat(encFnWasm([[6, I32], [2, I64]], f0), encFnWasm([[4, I32], [2, I64]], f1), encFnWasm([[10, I32], [2, I64]], f2)));
            var bin = Uint8Array.from([0, 97, 115, 109, 1, 0, 0, 0].concat(types, funcs, mems, exps, codeSec));
            return instantiateWasmQspBytes(bin);
          }
          function hasWasm(frameIn) {
            /* @dqf:L337 [= MESH] */
            return Boolean(wasmState);
          }
          function convolveFir128Js(inSamples, taps128, outSamples, optNormDiv, optHist127) {
            /* @dqf:L343 [= MESH] */
            var inLen = (inSamples ? inSamples.length : 0);
            var outLen = (outSamples ? outSamples.length : 0);
            var n = Math.min(inLen, outLen);
            if ((((n <= 0) || (!taps128)) || (taps128.length < 128))) {
              return 0;
            }
            var normDiv = Math.max(1, cleanZero(Math.trunc((optNormDiv || 10752))));
            var hist = ((optHist127 && (optHist127.length >= 127)) ? optHist127 : null);
            var peak = 0;
            for (var i = 0; i < n; i++) {
              var acc = 0;
              for (var k = 0; k < 128; k++) {
                var idx = (i - k);
                var sVal = ((idx >= 0) ? inSamples[idx] : (hist ? hist[(127 + idx)] : 0));
                acc = (acc + (sVal * taps128[k]));
              }
              var y = clampIntV3(truncDivV3(acc, normDiv), (-INT24_MAX), INT24_MAX);
              outSamples[i] = y;
              var ay = Math.abs(y);
              if ((ay > peak)) {
                peak = ay;
              }
            }
            return cleanZero(peak);
          }
          function convolveFir128I64(inSamples, taps128, outSamples, optNormDiv, optHist127, optForceJs) {
            /* @dqf:L372 [= MESH] */
            var inLen = (inSamples ? inSamples.length : 0);
            var outLen = (outSamples ? outSamples.length : 0);
            var n = Math.min(inLen, outLen);
            if ((((n <= 0) || (!taps128)) || (taps128.length < 128))) {
              return 0;
            }
            if ((optForceJs || (!wasmState))) {
              return convolveFir128Js(inSamples, taps128, outSamples, optNormDiv, optHist127);
            }
            var normDiv = Math.max(1, cleanZero(Math.trunc((optNormDiv || 10752))));
            var mem32 = wasmState.i32;
            for (var t = 0; t < 128; t++) {
              mem32[t] = cleanZero(Math.trunc((taps128[t] || 0)));
            }
            var hist = ((optHist127 && (optHist127.length >= 127)) ? optHist127 : null);
            for (var h = 0; h < 127; h++) {
              mem32[(256 + h)] = (hist ? cleanZero(Math.trunc((hist[h] || 0))) : 0);
            }
            var CHUNK = 32768;
            var offset = 0;
            var peak = 0;
            var maxChunks = (floorDivPosV3(n, CHUNK) + 2);
            var _wbCap_3 = maxChunks, _wbCnt_3 = 0;
            while ((offset < n)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.wasm_qsp_int24: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              var blk = Math.min(CHUNK, (n - offset));
              for (var i = 0; i < blk; i++) {
                mem32[((256 + 127) + i)] = cleanZero(Math.trunc((inSamples[(offset + i)] || 0)));
              }
              var blkPeak = ((wasmState.exports.fir128I64(1024, 0, 133120, blk, normDiv)) | 0);
              if ((blkPeak > peak)) {
                peak = blkPeak;
              }
              for (var j = 0; j < blk; j++) {
                outSamples[(offset + j)] = mem32[(33280 + j)];
              }
              if (((offset + blk) < n)) {
                for (var c = 0; c < 127; c++) {
                  var srcIdx = (((offset + blk) - 127) + c);
                  mem32[(256 + c)] = ((srcIdx >= 0) ? cleanZero(Math.trunc((inSamples[srcIdx] || 0))) : (hist ? cleanZero(Math.trunc((hist[(127 + srcIdx)] || 0))) : 0));
                }
              }
              offset = (offset + blk);
            }
            return cleanZero(peak);
          }
          function amdfPitchPeriodJs(samples, winLenIn, minLagIn, maxLagIn, optStride) {
            /* @dqf:L420 [= MESH] */
            var len = (samples ? samples.length : 0);
            var minLag = Math.max(8, cleanZero(Math.trunc((minLagIn || 48))));
            var maxLag = Math.max(minLag, cleanZero(Math.trunc((maxLagIn || 800))));
            var winCap = Math.min(cleanZero(Math.trunc((winLenIn || 2048))), ((len - maxLag) - 1));
            var winLen = Math.max(16, winCap);
            var stride = Math.max(1, cleanZero(Math.trunc((optStride || 4))));
            if ((winCap < 16)) {
              return { "bestLag": minLag, "minDiff": 0 };
            }
            var bestLag = minLag;
            var bestDiff = 9007199254740991;
            for (var lag = minLag; lag <= maxLag; lag++) {
              var diff = 0;
              var i = 0;
              var _wbCap_4 = (winLen + 1), _wbCnt_4 = 0;
              while ((i < winLen)) {
                if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.wasm_qsp_int24: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                diff = (diff + Math.abs((((samples[i]) | 0) - ((samples[(i + lag)]) | 0))));
                i = (i + stride);
              }
              if ((diff < bestDiff)) {
                bestDiff = diff;
                bestLag = lag;
              }
            }
            return { "bestLag": bestLag, "minDiff": cleanZero(bestDiff) };
          }
          function amdfPitchPeriodI64(samples, winLenIn, minLagIn, maxLagIn, optStride, optForceJs) {
            /* @dqf:L449 [= MESH] */
            var len = (samples ? samples.length : 0);
            var minLag = Math.max(8, cleanZero(Math.trunc((minLagIn || 48))));
            var maxLag = Math.max(minLag, cleanZero(Math.trunc((maxLagIn || 800))));
            var winCap = Math.min(cleanZero(Math.trunc((winLenIn || 2048))), ((len - maxLag) - 1));
            var winLen = Math.max(16, winCap);
            var stride = Math.max(1, cleanZero(Math.trunc((optStride || 4))));
            if ((winCap < 16)) {
              return { "bestLag": minLag, "minDiff": 0 };
            }
            var copyLen = ((winLen + maxLag) + 1);
            if (((optForceJs || (!wasmState)) || (copyLen > 64000))) {
              return amdfPitchPeriodJs(samples, winLen, minLag, maxLag, stride);
            }
            var mem32 = wasmState.i32;
            for (var i = 0; i < copyLen; i++) {
              mem32[(256 + i)] = ((samples[i]) | 0);
            }
            var bestLag = ((wasmState.exports.amdfI64(1024, winLen, minLag, maxLag, stride, 0)) | 0);
            var loU32 = ((mem32[1]) >>> 0);
            var hi21 = (mem32[2] & 2097151);
            return { "bestLag": bestLag, "minDiff": cleanZero(((hi21 * 4294967296) + loU32)) };
          }
          function hadamardFdn4BlockJs(c0, c1, c2, c3, countIn, gainQ10In) {
            /* @dqf:L475 [= MESH] */
            var n01 = Math.min(cleanZero(Math.trunc((countIn || 0))), c0.length);
            var n23 = Math.min(c1.length, Math.min(c2.length, c3.length));
            var n = Math.min(n01, n23);
            var g = cleanZero(Math.trunc(((gainQ10In === undefined) ? 1024 : gainQ10In)));
            for (var i = 0; i < n; i++) {
              var x0 = ((c0[i]) | 0);
              var x1 = ((c1[i]) | 0);
              var x2 = ((c2[i]) | 0);
              var x3 = ((c3[i]) | 0);
              var s01 = (x0 + x1);
              var d01 = (x0 - x1);
              var s23 = (x2 + x3);
              var d23 = (x2 - x3);
              c0[i] = cleanZero(Math.trunc((((s01 + s23) * g)) / 2048));
              c1[i] = cleanZero(Math.trunc((((d01 + d23) * g)) / 2048));
              c2[i] = cleanZero(Math.trunc((((s01 - s23) * g)) / 2048));
              c3[i] = cleanZero(Math.trunc((((d01 - d23) * g)) / 2048));
            }
          }
          function hadamardFdn4BlockI64(c0, c1, c2, c3, countIn, gainQ10In, optForceJs) {
            /* @dqf:L498 [= MESH] */
            var n01 = Math.min(cleanZero(Math.trunc((countIn || 0))), c0.length);
            var n23 = Math.min(c1.length, Math.min(c2.length, c3.length));
            var n = Math.min(n01, n23);
            if ((n <= 0)) {
              return;
            }
            var g = cleanZero(Math.trunc(((gainQ10In === undefined) ? 1024 : gainQ10In)));
            if (((optForceJs || (!wasmState)) || (n > 16384))) {
              hadamardFdn4BlockJs(c0, c1, c2, c3, n, g);
              return;
            }
            var mem32 = wasmState.i32;
            var p0 = 256;
            var p1 = (256 + 16384);
            var p2 = (256 + 32768);
            var p3 = (256 + 49152);
            for (var i = 0; i < n; i++) {
              mem32[(p0 + i)] = ((c0[i]) | 0);
              mem32[(p1 + i)] = ((c1[i]) | 0);
              mem32[(p2 + i)] = ((c2[i]) | 0);
              mem32[(p3 + i)] = ((c3[i]) | 0);
            }
            wasmState.exports.hadamard4((p0 * 4), (p1 * 4), (p2 * 4), (p3 * 4), n, g);
            for (var j = 0; j < n; j++) {
              c0[j] = cleanZero(mem32[(p0 + j)]);
              c1[j] = cleanZero(mem32[(p1 + j)]);
              c2[j] = cleanZero(mem32[(p2 + j)]);
              c3[j] = cleanZero(mem32[(p3 + j)]);
            }
          }
          function makeFir128Datum(frameIn) {
            /* @dqf:L532 [= MESH] */
            var taps = [];
            for (var i = 0; i < 128; i++) {
              taps.push(((i === 0) ? 10752 : 0));
            }
            return { "samples": [0, 1000000, (-1000000), 0], "taps128": taps, "normDiv": 10752 };
          }
          function encodeFir128Spec(specIn) {
            /* @dqf:L542 [= MESH] */
            var s = (specIn || {});
            var src = null;
            if ((s.samples instanceof Int32Array)) {
              src = s.samples;
            } else if (Array.isArray(s.samples)) {
              src = Int32Array.from(s.samples);
            } else {
              src = Int32Array.from([0]);
            }
            var taps = ((s.taps128 && (s.taps128.length >= 128)) ? s.taps128 : new Int32Array(128));
            if ((!s.taps128)) {
              taps[0] = 10752;
            }
            var out = new Int32Array(src.length);
            var pk = convolveFir128I64(src, taps, out, (s.normDiv || 10752), null, false);
            return { "pcm": out, "peak": pk, "wasmReady": (wasmState ? 1 : 0) };
          }
          function decodeFir128Res(resIn) {
            /* @dqf:L563 [= MESH] */
            var r = (resIn || {});
            var arr = [];
            if (r.pcm) {
              for (var i = 0; i < r.pcm.length; i++) {
                arr.push(cleanZero(Math.trunc((r.pcm[i] || 0))));
              }
            }
            return { "samples": arr, "peak": cleanZero(Math.trunc((r.peak || 0))) };
          }
          var wasmState = buildWasmQspKernel();
          function verifyCompiledBrick() {
            if ((hasHostWebAssembly() && (!wasmState))) {
              return false;
            }
            var N = 512;
            var inp = new Int32Array(N);
            var taps = new Int16Array(128);
            var seed = 2654435769;
            for (var k = 0; k < 128; k++) {
              seed = (((seed + 2654435769)) >>> 0);
              taps[k] = (((((seed) >>> 0) >>> (19)) & 1023) - 512);
            }
            taps[0] = 8192;
            for (var i = 0; i < N; i++) {
              seed = (((seed + 2654435769)) >>> 0);
              inp[i] = ((i === 17) ? INT24_MAX : ((i === 18) ? (-INT24_MAX) : (((((seed) >>> 0) >>> (9)) & 8388607) - 4194303)));
            }
            var outWasm = new Int32Array(N);
            var outJs = new Int32Array(N);
            var pkW = convolveFir128I64(inp, taps, outWasm, 10752, null, false);
            var pkJ = convolveFir128Js(inp, taps, outJs, 10752, null);
            if ((((pkW !== pkJ) || (pkW <= 0)) || (pkW > INT24_MAX))) {
              return false;
            }
            for (var m = 0; m < N; m++) {
              if ((outWasm[m] !== outJs[m])) {
                return false;
              }
            }
            var pWave = new Int32Array(1800);
            for (var p = 0; p < 1800; p++) {
              var ph = cleanZero((((p) % 326) + 326) % 326);
              pWave[p] = ((ph < 163) ? ((ph * 120) - 9780) : (((326 - ph) * 120) - 9780));
            }
            var amW = amdfPitchPeriodI64(pWave, 900, 60, 500, 3, false);
            var amJ = amdfPitchPeriodJs(pWave, 900, 60, 500, 3);
            if ((((amW.bestLag !== 326) || (amW.bestLag !== amJ.bestLag)) || (amW.minDiff !== amJ.minDiff))) {
              return false;
            }
            var fullWave = new Int32Array(1024);
            var rngFull = 2654435769;
            for (var fi = 0; fi < 1024; fi++) {
              rngFull = (((Math.imul(rngFull, 1664525) + 1013904223)) >>> 0);
              fullWave[fi] = ((rngFull & 16777215) - 8388608);
            }
            var fwW = amdfPitchPeriodI64(fullWave, 512, 40, 140, 1, false);
            var fwJ = amdfPitchPeriodJs(fullWave, 512, 40, 140, 1);
            if ((((fwW.bestLag !== fwJ.bestLag) || (fwW.minDiff !== fwJ.minDiff)) || (fwW.minDiff <= 2147483647))) {
              return false;
            }
            var h0W = Int32Array.from([4000, (-1200)]);
            var h1W = Int32Array.from([2000, 3600]);
            var h2W = Int32Array.from([(-800), 400]);
            var h3W = Int32Array.from([1200, (-2000)]);
            var h0J = Int32Array.from([4000, (-1200)]);
            var h1J = Int32Array.from([2000, 3600]);
            var h2J = Int32Array.from([(-800), 400]);
            var h3J = Int32Array.from([1200, (-2000)]);
            hadamardFdn4BlockI64(h0W, h1W, h2W, h3W, 2, 1024, false);
            hadamardFdn4BlockJs(h0J, h1J, h2J, h3J, 2, 1024);
            if (((((h0W[0] !== h0J[0]) || (h1W[1] !== h1J[1])) || (h2W[0] !== h2J[0])) || (h3W[1] !== h3J[1]))) {
              return false;
            }
            hadamardFdn4BlockI64(h0W, h1W, h2W, h3W, 2, 1024, false);
            return ((((h0W[0] === 4000) && (h1W[0] === 2000)) && (h2W[0] === (-800))) && (h3W[0] === 1200));
            return true;
          }
          var _opsObj = {
            hasWasm: hasWasm,
            convolveFir128Js: convolveFir128Js,
            convolveFir128I64: convolveFir128I64,
            amdfPitchPeriodJs: amdfPitchPeriodJs,
            amdfPitchPeriodI64: amdfPitchPeriodI64,
            hadamardFdn4BlockJs: hadamardFdn4BlockJs,
            hadamardFdn4BlockI64: hadamardFdn4BlockI64
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: makeFir128Datum,
            encode: encodeFir128Spec,
            decode: decodeFir128Res,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_wasm_qsp_int24);
    })();

    return DQF;
  }

  install_wasm_qsp_int24._dqfInstallId = "install_wasm_qsp_int24";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_wasm_qsp_int24);
  }
  if (root && root.DQF) {
    root.DQF.install_wasm_qsp_int24 = install_wasm_qsp_int24;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_wasm_qsp_int24: install_wasm_qsp_int24 };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
