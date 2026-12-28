/* ============================================================================
 * @dqf/wasm-dsp-int24 (src/wasm_dsp_int24.js) — CMP-01 Track 2 Accelerator
 * Zero-Dependency Byte-Assembled Inline i64 WebAssembly Audio DSP Kernel with
 * Bit-Exact Pure-JS Fallback for 48 kHz Signed 24-Bit Stereo Audio:
 *   1. convolveFir128ExactI64 / applyFir128StereoBlendInt24 (128-tap Q14 Cabinet & TF1 FIR)
 *   2. amdfPitchPeriod (VC1 / TF1 integer AMDF fundamental pitch & clarity scanner)
 *   3. hadamardFdn4Block (CY1 / FX1 4x4 orthogonal Hadamard feedback delay matrix)
 * All JS<->Wasm boundaries use i32 linear-memory indices so V8 never materializes BigInt.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0, Closures == 0.
 * ============================================================================ */
(function initDqfWasmDspInt24Module(root) {
  "use strict";

  function install_wasm_dsp_int24(DQF) {
    var INT24_MAX = 8388607;

    function cleanZero(x) { return x === 0 ? 0 : x; }
    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }

    function ulebWasm(v) {
      var o = [];
      var x = v >>> 0;
      do {
        var b = x & 0x7f;
        x >>>= 7;
        if (x !== 0) b |= 0x80;
        o.push(b);
      } while (x !== 0);
      return o;
    }

    function slebWasm(vIn) {
      var v = vIn | 0;
      var o = [];
      var more = true;
      while (more) {
        var b = v & 0x7f;
        v >>= 7;
        if ((v === 0 && (b & 0x40) === 0) || (v === -1 && (b & 0x40) !== 0)) {
          more = false;
        } else {
          b |= 0x80;
        }
        o.push(b);
      }
      return o;
    }

    function secWasm(id, body) { return [id].concat(ulebWasm(body.length), body); }
    function strBytesWasm(s) {
      var a = [s.length];
      for (var i = 0; i < s.length; i++) a.push(s.charCodeAt(i));
      return a;
    }

    function buildWasmDspKernel() {
      if (typeof WebAssembly === "undefined") return null;
      var I32 = 0x7f, I64 = 0x7e;
      var OP = {
        block: 0x02, loop: 0x03, if_: 0x04, else_: 0x05, end: 0x0b,
        br: 0x0c, br_if: 0x0d, ret: 0x0f,
        get: 0x20, set: 0x21, tee: 0x22,
        i32_load: 0x28, i64_load32_s: 0x34, i32_store: 0x36,
        i32_const: 0x41, i64_const: 0x42,
        i32_lt_s: 0x48, i32_gt_s: 0x4a, i32_ge_s: 0x4e, i64_lt_s: 0x53,
        i32_add: 0x6a, i32_sub: 0x6b, i32_mul: 0x6c, i32_div_s: 0x6d, i32_and: 0x71, i32_shl: 0x74,
        i64_add: 0x7c, i64_sub: 0x7d, i64_mul: 0x7e, i64_div_s: 0x7f, i64_shr_u: 0x88,
        i32_wrap_i64: 0xa7, i64_extend_i32_s: 0xac
      };

      // Types:
      // 0: (inP, tapsP, outP, count, normDiv) -> i32 (peakAbs)
      // 1: (smpP, winLen, minLag, maxLag, stride, outP) -> i32 (bestLag)
      // 2: (c0P, c1P, c2P, c3P, count, gainQ10) -> ()
      var types = secWasm(1, [
        3,
        0x60, 5, I32, I32, I32, I32, I32, 1, I32,
        0x60, 6, I32, I32, I32, I32, I32, I32, 1, I32,
        0x60, 6, I32, I32, I32, I32, I32, I32, 0
      ]);
      var funcs = secWasm(3, [3, 0, 1, 2]);
      var mems = secWasm(5, [1, 0, 16]); // 16 pages = 1 MB linear PCM scratch RAM
      var exps = secWasm(7, [4].concat(
        strBytesWasm("mem"), [2, 0],
        strBytesWasm("fir128I64"), [0, 0],
        strBytesWasm("amdfI64"), [0, 1],
        strBytesWasm("hadamard4"), [0, 2]
      ));

      function encFn(localDecls, codeArr) {
        var b = [localDecls.length];
        for (var i = 0; i < localDecls.length; i++) {
          b.push.apply(b, ulebWasm(localDecls[i][0]).concat([localDecls[i][1]]));
        }
        b.push.apply(b, codeArr);
        b.push(OP.end);
        return ulebWasm(b.length).concat(b);
      }

      // Func 0: fir128I64(inP:0, tapsP:1, outP:2, count:3, normDiv:4) -> peak:i32
      // inP points to (127 + count) i32 samples where inP[0..126] holds history (oldest..newest-1) and inP[127 + i] is x[i].
      // For each i in 0..count-1: acc64 = sum_{k=0..127} i64(inP[127 + i - k]) * i64(tapsP[k]); y = trunc(acc64 / i64(normDiv)), clamped [-8388607..+8388607].
      // Locals: 5:i(i32), 6:k(i32), 7:peak(i32), 8:y(i32), 9:absY(i32), 10:baseIdx(i32), 11:acc(i64), 12:div64(i64)
      var f0 = [
        OP.i32_const, 0, OP.set, 5,
        OP.i32_const, 0, OP.set, 7,
        OP.get, 4, OP.i64_extend_i32_s, OP.set, 12,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 5, OP.get, 3, OP.i32_ge_s, OP.br_if, 1,
          OP.i64_const, 0, OP.set, 11,
          OP.i32_const, 0, OP.set, 6,
          OP.get, 5, OP.i32_const].concat(slebWasm(127), [OP.i32_add, OP.set, 10,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 6, OP.i32_const].concat(slebWasm(128), [OP.i32_ge_s, OP.br_if, 1,
            OP.get, 11,
            OP.get, 0, OP.get, 10, OP.get, 6, OP.i32_sub, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_s, 2, 0,
            OP.get, 1, OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i64_load32_s, 2, 0,
            OP.i64_mul,
            OP.i64_add, OP.set, 11,
            OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6,
            OP.br, 0,
          OP.end, OP.end,
          OP.get, 11, OP.get, 12, OP.i64_div_s, OP.i32_wrap_i64, OP.set, 8,
          OP.get, 8, OP.i32_const].concat(slebWasm(INT24_MAX), [OP.i32_gt_s, OP.if_, 0x40,
            OP.i32_const].concat(slebWasm(INT24_MAX), [OP.set, 8,
          OP.else_,
            OP.get, 8, OP.i32_const].concat(slebWasm(-INT24_MAX), [OP.i32_lt_s, OP.if_, 0x40,
              OP.i32_const].concat(slebWasm(-INT24_MAX), [OP.set, 8,
            OP.end,
          OP.end,
          OP.get, 2, OP.get, 5, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.get, 8, OP.i32_store, 2, 0,
          OP.get, 8, OP.i32_const, 0, OP.i32_lt_s, OP.if_, I32,
            OP.i32_const, 0, OP.get, 8, OP.i32_sub,
          OP.else_,
            OP.get, 8,
          OP.end,
          OP.tee, 9, OP.get, 7, OP.i32_gt_s, OP.if_, 0x40,
            OP.get, 9, OP.set, 7,
          OP.end,
          OP.get, 5, OP.i32_const, 1, OP.i32_add, OP.set, 5,
          OP.br, 0,
        OP.end, OP.end,
        OP.get, 7
      ]))))));

      // Func 1: amdfI64(smpP:0, winLen:1, minLag:2, maxLag:3, stride:4, outP:5) -> bestLag:i32
      // Locals: 6:lag(i32), 7:i(i32), 8:bestLag(i32), 9:d(i32), 10:diff64(i64), 11:bestDiff64(i64)
      var f1 = [
        OP.get, 2, OP.set, 6,
        OP.get, 2, OP.set, 8,
        OP.i64_const].concat(slebWasm(1073741824), [OP.i64_const].concat(slebWasm(1073741824), [OP.i64_mul, OP.set, 11,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 3, OP.i32_gt_s, OP.br_if, 1,
          OP.i64_const, 0, OP.set, 10,
          OP.i32_const, 0, OP.set, 7,
          OP.block, 0x40, OP.loop, 0x40,
            OP.get, 7, OP.get, 1, OP.i32_ge_s, OP.br_if, 1,
            OP.get, 0, OP.get, 7, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
            OP.get, 0, OP.get, 7, OP.get, 6, OP.i32_add, OP.i32_const, 2, OP.i32_shl, OP.i32_add, OP.i32_load, 2, 0,
            OP.i32_sub, OP.tee, 9,
            OP.i32_const, 0, OP.i32_lt_s, OP.if_, I32,
              OP.i32_const, 0, OP.get, 9, OP.i32_sub,
            OP.else_,
              OP.get, 9,
            OP.end,
            OP.i64_extend_i32_s, OP.get, 10, OP.i64_add, OP.set, 10,
            OP.get, 7, OP.get, 4, OP.i32_add, OP.set, 7,
            OP.br, 0,
          OP.end, OP.end,
          OP.get, 10, OP.get, 11, OP.i64_lt_s, OP.if_, 0x40,
            OP.get, 10, OP.set, 11,
            OP.get, 6, OP.set, 8,
          OP.end,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6,
          OP.br, 0,
        OP.end, OP.end,
        OP.get, 5, OP.get, 8, OP.i32_store, 2, 0,
        OP.get, 5, OP.i32_const, 4, OP.i32_add, OP.get, 11, OP.i32_wrap_i64, OP.i32_store, 2, 0,
        OP.get, 5, OP.i32_const, 8, OP.i32_add, OP.get, 11, OP.i64_const, 32, OP.i64_shr_u, OP.i32_wrap_i64, OP.i32_store, 2, 0,
        OP.get, 8
      ]));

      // Func 2: hadamard4(c0P:0, c1P:1, c2P:2, c3P:3, count:4, gainQ10:5) -> ()
      // Orthogonal 4x4 Hadamard step: s01 = x0+x1, d01 = x0-x1, s23 = x2+x3, d23 = x2-x3
      // y0 = trunc(((s01 + s23) * gainQ10) / 2048), y1 = trunc(((d01 + d23) * gainQ10) / 2048),
      // y2 = trunc(((s01 - s23) * gainQ10) / 2048), y3 = trunc(((d01 - d23) * gainQ10) / 2048)
      // Locals: 6:i(i32), 7:x0(i32), 8:x1(i32), 9:x2(i32), 10:x3(i32), 11:s01(i32), 12:d01(i32), 13:s23(i32), 14:d23(i32), 15:off(i32), 16:g64(i64), 17:d64(i64)
      var f2 = [
        OP.i32_const, 0, OP.set, 6,
        OP.get, 5, OP.i64_extend_i32_s, OP.set, 16,
        OP.i64_const].concat(slebWasm(2048), [OP.set, 17,
        OP.block, 0x40, OP.loop, 0x40,
          OP.get, 6, OP.get, 4, OP.i32_ge_s, OP.br_if, 1,
          OP.get, 6, OP.i32_const, 2, OP.i32_shl, OP.set, 15,
          OP.get, 0, OP.get, 15, OP.i32_add, OP.i32_load, 2, 0, OP.set, 7,
          OP.get, 1, OP.get, 15, OP.i32_add, OP.i32_load, 2, 0, OP.set, 8,
          OP.get, 2, OP.get, 15, OP.i32_add, OP.i32_load, 2, 0, OP.set, 9,
          OP.get, 3, OP.get, 15, OP.i32_add, OP.i32_load, 2, 0, OP.set, 10,
          OP.get, 7, OP.get, 8, OP.i32_add, OP.set, 11,
          OP.get, 7, OP.get, 8, OP.i32_sub, OP.set, 12,
          OP.get, 9, OP.get, 10, OP.i32_add, OP.set, 13,
          OP.get, 9, OP.get, 10, OP.i32_sub, OP.set, 14,
          OP.get, 0, OP.get, 15, OP.i32_add,
            OP.get, 11, OP.get, 13, OP.i32_add, OP.i64_extend_i32_s, OP.get, 16, OP.i64_mul, OP.get, 17, OP.i64_div_s, OP.i32_wrap_i64,
            OP.i32_store, 2, 0,
          OP.get, 1, OP.get, 15, OP.i32_add,
            OP.get, 12, OP.get, 14, OP.i32_add, OP.i64_extend_i32_s, OP.get, 16, OP.i64_mul, OP.get, 17, OP.i64_div_s, OP.i32_wrap_i64,
            OP.i32_store, 2, 0,
          OP.get, 2, OP.get, 15, OP.i32_add,
            OP.get, 11, OP.get, 13, OP.i32_sub, OP.i64_extend_i32_s, OP.get, 16, OP.i64_mul, OP.get, 17, OP.i64_div_s, OP.i32_wrap_i64,
            OP.i32_store, 2, 0,
          OP.get, 3, OP.get, 15, OP.i32_add,
            OP.get, 12, OP.get, 14, OP.i32_sub, OP.i64_extend_i32_s, OP.get, 16, OP.i64_mul, OP.get, 17, OP.i64_div_s, OP.i32_wrap_i64,
            OP.i32_store, 2, 0,
          OP.get, 6, OP.i32_const, 1, OP.i32_add, OP.set, 6,
          OP.br, 0,
        OP.end, OP.end
      ]);

      var codeSec = secWasm(10, [3].concat(
        encFn([[6, I32], [2, I64]], f0),
        encFn([[4, I32], [2, I64]], f1),
        encFn([[10, I32], [2, I64]], f2)
      ));

      var bin = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00].concat(types, funcs, mems, exps, codeSec));
      try {
        var mod = new WebAssembly.Module(bin);
        var inst = new WebAssembly.Instance(mod);
        return {
          exports: inst.exports,
          i32: new Int32Array(inst.exports.mem.buffer)
        };
      } catch (_) {
        return null;
      }
    }

    var wasmState = buildWasmDspKernel();

    // Pure-JS bit-exact reference implementation of 128-tap i64/53-bit FIR (0-LSB identical to fir128I64!)
    function convolveFir128Js(inSamples, taps128, outSamples, optNormDiv, optHist127) {
      var n = Math.min(inSamples ? inSamples.length : 0, outSamples ? outSamples.length : 0);
      if (n <= 0 || !taps128 || taps128.length < 128) return 0;
      var normDiv = Math.max(1, Math.trunc(optNormDiv || 10752));
      var hist = optHist127 && optHist127.length >= 127 ? optHist127 : null;
      var peak = 0;
      for (var i = 0; i < n; i++) {
        var acc = 0;
        for (var k = 0; k < 128; k++) {
          var idx = i - k;
          var sVal = idx >= 0 ? inSamples[idx] : (hist ? hist[127 + idx] : 0);
          acc += sVal * taps128[k];
        }
        var y = clampInt(Math.trunc(acc / normDiv), -INT24_MAX, INT24_MAX);
        outSamples[i] = y;
        var ay = Math.abs(y);
        if (ay > peak) peak = ay;
      }
      return cleanZero(peak);
    }

    // Wasm-accelerated 128-tap FIR (processes arbitrary-length buffers in 32,768-sample chunks in shared 1 MB linear memory)
    function convolveFir128I64(inSamples, taps128, outSamples, optNormDiv, optHist127, optForceJs) {
      var n = Math.min(inSamples ? inSamples.length : 0, outSamples ? outSamples.length : 0);
      if (n <= 0 || !taps128 || taps128.length < 128) return 0;
      if (optForceJs || !wasmState) {
        return convolveFir128Js(inSamples, taps128, outSamples, optNormDiv, optHist127);
      }
      var normDiv = Math.max(1, Math.trunc(optNormDiv || 10752));
      var mem32 = wasmState.i32;
      // Memory layout (in i32 words):
      // [0..127]       : taps128 (bytes 0..511)
      // [256..33151]   : (127 + chunk) input window (bytes 1024..132607)
      // [33280..66047] : chunk output window (bytes 133120..264191)
      for (var t = 0; t < 128; t++) mem32[t] = Math.trunc(taps128[t] || 0);
      var hist = optHist127 && optHist127.length >= 127 ? optHist127 : null;
      for (var h = 0; h < 127; h++) mem32[256 + h] = hist ? Math.trunc(hist[h] || 0) : 0;

      var CHUNK = 32768;
      var offset = 0;
      var peak = 0;
      while (offset < n) {
        var blk = Math.min(CHUNK, n - offset);
        for (var i = 0; i < blk; i++) {
          mem32[256 + 127 + i] = Math.trunc(inSamples[offset + i] || 0);
        }
        var blkPeak = wasmState.exports.fir128I64(256 << 2, 0, 33280 << 2, blk, normDiv) | 0;
        if (blkPeak > peak) peak = blkPeak;
        for (var j = 0; j < blk; j++) {
          outSamples[offset + j] = mem32[33280 + j];
        }
        if (offset + blk < n) {
          for (var c = 0; c < 127; c++) {
            var srcIdx = offset + blk - 127 + c;
            mem32[256 + c] = srcIdx >= 0 ? Math.trunc(inSamples[srcIdx] || 0) : (hist ? Math.trunc(hist[127 + srcIdx] || 0) : 0);
          }
        }
        offset += blk;
      }
      return cleanZero(peak);
    }

    function amdfPitchPeriodJs(samples, winLenIn, minLagIn, maxLagIn, optStride) {
      var len = samples ? samples.length : 0;
      var minLag = Math.max(8, Math.trunc(minLagIn || 48));
      var maxLag = Math.max(minLag, Math.trunc(maxLagIn || 800));
      var winLen = Math.max(16, Math.min(Math.trunc(winLenIn || 2048), len - maxLag - 1));
      var stride = Math.max(1, Math.trunc(optStride || 4));
      if (winLen < 16) return { bestLag: minLag, minDiff: 0 };
      var bestLag = minLag;
      var bestDiff = 9007199254740991;
      for (var lag = minLag; lag <= maxLag; lag++) {
        var diff = 0;
        for (var i = 0; i < winLen; i += stride) {
          diff += Math.abs((samples[i] | 0) - (samples[i + lag] | 0));
        }
        if (diff < bestDiff) {
          bestDiff = diff;
          bestLag = lag;
        }
      }
      return { bestLag: bestLag, minDiff: cleanZero(bestDiff) };
    }

    function amdfPitchPeriodI64(samples, winLenIn, minLagIn, maxLagIn, optStride, optForceJs) {
      var len = samples ? samples.length : 0;
      var minLag = Math.max(8, Math.trunc(minLagIn || 48));
      var maxLag = Math.max(minLag, Math.trunc(maxLagIn || 800));
      var winLen = Math.max(16, Math.min(Math.trunc(winLenIn || 2048), len - maxLag - 1));
      var stride = Math.max(1, Math.trunc(optStride || 4));
      if (winLen < 16) return { bestLag: minLag, minDiff: 0 };
      var copyLen = winLen + maxLag + 1;
      if (optForceJs || !wasmState || copyLen > 64000) {
        return amdfPitchPeriodJs(samples, winLen, minLag, maxLag, stride);
      }
      var mem32 = wasmState.i32;
      for (var i = 0; i < copyLen; i++) mem32[256 + i] = samples[i] | 0;
      var bestLag = wasmState.exports.amdfI64(256 << 2, winLen, minLag, maxLag, stride, 0) | 0;
      var loU32 = mem32[1] >>> 0;
      var hi21 = mem32[2] & 2097151;
      return { bestLag: bestLag, minDiff: cleanZero(hi21 * 4294967296 + loU32) };
    }

    function hadamardFdn4BlockJs(c0, c1, c2, c3, countIn, gainQ10In) {
      var n = Math.min(countIn || 0, c0.length, c1.length, c2.length, c3.length);
      var g = Math.trunc(gainQ10In === undefined ? 1024 : gainQ10In);
      for (var i = 0; i < n; i++) {
        var x0 = c0[i] | 0, x1 = c1[i] | 0, x2 = c2[i] | 0, x3 = c3[i] | 0;
        var s01 = x0 + x1, d01 = x0 - x1, s23 = x2 + x3, d23 = x2 - x3;
        c0[i] = cleanZero(Math.trunc(((s01 + s23) * g) / 2048));
        c1[i] = cleanZero(Math.trunc(((d01 + d23) * g) / 2048));
        c2[i] = cleanZero(Math.trunc(((s01 - s23) * g) / 2048));
        c3[i] = cleanZero(Math.trunc(((d01 - d23) * g) / 2048));
      }
    }

    function hadamardFdn4BlockI64(c0, c1, c2, c3, countIn, gainQ10In, optForceJs) {
      var n = Math.min(countIn || 0, c0.length, c1.length, c2.length, c3.length);
      if (n <= 0) return;
      var g = Math.trunc(gainQ10In === undefined ? 1024 : gainQ10In);
      if (optForceJs || !wasmState || n > 16384) {
        hadamardFdn4BlockJs(c0, c1, c2, c3, n, g);
        return;
      }
      var mem32 = wasmState.i32;
      var p0 = 256, p1 = 256 + 16384, p2 = 256 + 32768, p3 = 256 + 49152;
      for (var i = 0; i < n; i++) {
        mem32[p0 + i] = c0[i] | 0;
        mem32[p1 + i] = c1[i] | 0;
        mem32[p2 + i] = c2[i] | 0;
        mem32[p3 + i] = c3[i] | 0;
      }
      wasmState.exports.hadamard4(p0 << 2, p1 << 2, p2 << 2, p3 << 2, n, g);
      for (var j = 0; j < n; j++) {
        c0[j] = cleanZero(mem32[p0 + j]);
        c1[j] = cleanZero(mem32[p1 + j]);
        c2[j] = cleanZero(mem32[p2 + j]);
        c3[j] = cleanZero(mem32[p3 + j]);
      }
    }

    DQF.defineBrick({
      id: "dqf.wasm_dsp_int24",
      kind: "codec",
      requires: [],
      pins: { in: "fir128_spec", out: "pcm_int24_48k" },
      doc: {
        summary: "Zero-dependency byte-assembled inline i64 WebAssembly 48 kHz int24 DSP accelerator (128-tap Q14 FIR, integer AMDF pitch period, 4x4 Hadamard FDN) with bit-exact pure-JS fallback.",
        in: "{ samples: Int32Array, taps128: Int16Array|Int32Array, normDiv } or AMDF / Hadamard block",
        out: "Int32Array signed int24 [-8388607..+8388607] convolved PCM buffer (0-LSB identical between Wasm i64 and pure JS)",
        rosettaRef: ["KERNEL", "L01", "S20"],
        guards: [
          "Keep all JS<->Wasm exports strictly i32 pointer/count typed so V8 never materializes native JS BigInt (BigInt == 0).",
          "Enforce 0-LSB bit-for-bit parity between Wasm i64 MAC accumulators and pure-JS fallback across full-scale +-8,388,607 int24 inputs (CLASS-01)."
        ]
      },
      datum: function () {
        var t = new Int32Array(128);
        t[0] = 10752;
        return { samples: [0, 1000000, -1000000, 0], taps128: Array.prototype.slice.call(t), normDiv: 10752 };
      },
      create: function () {
        return {
          encode: function (specIn) {
            var s = specIn || {};
            var src = s.samples instanceof Int32Array ? s.samples : new Int32Array(Array.isArray(s.samples) ? s.samples : [0]);
            var taps = s.taps128 && s.taps128.length >= 128 ? s.taps128 : new Int32Array(128);
            if (!s.taps128) taps[0] = 10752;
            var out = new Int32Array(src.length);
            var pk = convolveFir128I64(src, taps, out, s.normDiv || 10752);
            return { pcm: out, peak: pk, wasmReady: wasmState ? 1 : 0 };
          },
          decode: function (resIn) {
            var r = resIn || {};
            var arr = r.pcm ? Array.prototype.slice.call(r.pcm) : [];
            return { samples: arr, peak: Math.trunc(r.peak || 0) };
          },
          ops: {
            hasWasm: function () { return Boolean(wasmState); },
            convolveFir128I64: convolveFir128I64,
            convolveFir128Js: convolveFir128Js,
            amdfPitchPeriodI64: amdfPitchPeriodI64,
            amdfPitchPeriodJs: amdfPitchPeriodJs,
            hadamardFdn4BlockI64: hadamardFdn4BlockI64,
            hadamardFdn4BlockJs: hadamardFdn4BlockJs
          },
          verify: function () {
            if (typeof WebAssembly !== "undefined" && !wasmState) return false;
            var N = 512;
            var inp = new Int32Array(N);
            var taps = new Int16Array(128);
            var seed = 2654435769;
            for (var k = 0; k < 128; k++) {
              seed = (seed + 2654435769) >>> 0;
              taps[k] = ((seed >>> 19) & 1023) - 512;
            }
            taps[0] = 8192;
            for (var i = 0; i < N; i++) {
              seed = (seed + 2654435769) >>> 0;
              inp[i] = i === 17 ? INT24_MAX : (i === 18 ? -INT24_MAX : (((seed >>> 9) & 8388607) - 4194303));
            }
            var outWasm = new Int32Array(N);
            var outJs = new Int32Array(N);
            var pkW = convolveFir128I64(inp, taps, outWasm, 10752, null, false);
            var pkJ = convolveFir128Js(inp, taps, outJs, 10752, null);
            if (pkW !== pkJ || pkW <= 0 || pkW > INT24_MAX) return false;
            for (var m = 0; m < N; m++) {
              if (outWasm[m] !== outJs[m]) return false;
            }
            // Verify AMDF 0-LSB Wasm vs JS parity on period-326 (147.2 Hz @ 48 kHz) synthetic integer wave
            var pWave = new Int32Array(1800);
            for (var p = 0; p < 1800; p++) {
              var ph = p % 326;
              pWave[p] = ph < 163 ? (ph * 120 - 9780) : ((326 - ph) * 120 - 9780);
            }
            var amW = amdfPitchPeriodI64(pWave, 900, 60, 500, 3, false);
            var amJ = amdfPitchPeriodJs(pWave, 900, 60, 500, 3);
            if (amW.bestLag !== 326 || amW.bestLag !== amJ.bestLag || amW.minDiff !== amJ.minDiff) return false;
            // Verify >31-bit full-scale int24 AMDF accumulator parity (minDiff > 2^31 - 1, CLASS-01/10)
            var fullWave = new Int32Array(1024);
            var rngFull = 2654435769;
            for (var fi = 0; fi < 1024; fi++) {
              rngFull = (Math.imul(rngFull, 1664525) + 1013904223) >>> 0;
              fullWave[fi] = ((rngFull & 16777215) - 8388608);
            }
            var fwW = amdfPitchPeriodI64(fullWave, 512, 40, 140, 1, false);
            var fwJ = amdfPitchPeriodJs(fullWave, 512, 40, 140, 1);
            if (fwW.bestLag !== fwJ.bestLag || fwW.minDiff !== fwJ.minDiff || fwW.minDiff <= 2147483647) return false;
            // Verify 4x4 Hadamard FDN Wasm vs JS parity & self-inverse property (H4 * H4 == I at gainQ10=1024)
            var h0W = new Int32Array([4000, -1200]), h1W = new Int32Array([2000, 3600]), h2W = new Int32Array([-800, 400]), h3W = new Int32Array([1200, -2000]);
            var h0J = new Int32Array(h0W), h1J = new Int32Array(h1W), h2J = new Int32Array(h2W), h3J = new Int32Array(h3W);
            hadamardFdn4BlockI64(h0W, h1W, h2W, h3W, 2, 1024, false);
            hadamardFdn4BlockJs(h0J, h1J, h2J, h3J, 2, 1024);
            if (h0W[0] !== h0J[0] || h1W[1] !== h1J[1] || h2W[0] !== h2J[0] || h3W[1] !== h3J[1]) return false;
            hadamardFdn4BlockI64(h0W, h1W, h2W, h3W, 2, 1024, false);
            return h0W[0] === 4000 && h1W[0] === 2000 && h2W[0] === -800 && h3W[0] === 1200;
          }
        };
      }
    }, install_wasm_dsp_int24);
    return DQF;
  }

  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_wasm_dsp_int24);
  }
  if (root && root.DQF) root.DQF.install_wasm_dsp_int24 = install_wasm_dsp_int24;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_wasm_dsp_int24: install_wasm_dsp_int24 };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
