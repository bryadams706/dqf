/* ============================================================================
 * @dqf/prime-kernel (src/prime_kernel.js) — Brick 6
 * Modular Prime Foundry, WasmALU Montgomery/SL2(Z)-Lucas/BPSW Certifier,
 * 15-Ring Rosetta Sieve Drum, Stateless 0x00..0x4D Prime Wire Codec,
 * Zero-Closure Worker Pool & Vault Telemetry Ledger.
 *
 * Consumes @dqf/z2-alu, @dqf/zint-wasm, @dqf/nafrho, @dqf/l02-tape, and
 * @dqf/pll-stencil directly — ZERO duplicated WasmALU, ZInt, or NafRho code.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfPrimeKernelModule(root) {
  "use strict";

  function install_prime_kernel(DQF) {
    var TWO32 = 4294967296;
    var zintPort = DQF.bindPort("dqf.prime_wire", "zint.uleb128", false);
    var z2Port   = DQF.bindPort("dqf.prime_wire", "z2.p0_quadrature", false);
    var nafPort  = DQF.bindPort("dqf.prime_wire", "dqf.nafrho", false);
    var s20Port  = DQF.bindPort("dqf.prime_wire", "dqf.s20_damper", true);

    var ZMod = zintPort.ops;
    var Z2Mod = z2Port.ops;
    var Naf = nafPort.ops;
    var PllOps = s20Port ? s20Port.ops : null;

    var WASM = ZMod.wasmAlu;
    var ZInt = ZMod.ZInt;
    var Z0 = ZMod.Z0, Z1 = ZMod.Z1, Z2 = ZMod.Z2, Z_M1 = ZMod.Z_M1, SMALL_Z = ZMod.SMALL_Z;
    var zFrom = ZMod.from, zFromNum = ZMod.fromNum, zFromDec = ZMod.fromDec, zFromHex = ZMod.fromHex, zShl1 = ZMod.shl1;
    var karPadLen = ZMod.karPadLen, modPowSafe53 = ZMod.modPowSafe53, modInvNum = ZMod.modInvNum;
    var env = { DQF: DQF };

    function computeChiral16Tag(aIn, bIn) {
      return Naf.tag16(aIn, bIn);
    }

    var DRUM_PRIMES = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
    var ORTH_DRUM_PRIMES = [3, 5].concat(DRUM_PRIMES);
    var PHASE_LABELS = ["8'_0deg_Fwd(+P_drum)", "8'_180deg_Rev(-P_drum)", "&,_90deg_Orth+(Fermat_z)", "&,_270deg_Orth-(Mersenne_z)"];
    var ALL_8_KEYSTONES = [
      [0, 7, [zFromNum(3), Z1], 3], [1, 17, [zFromNum(5), Z2], 11], [2, 23, [zFromNum(5), Z1], 5], [3, 31, [zFromNum(7), zFromNum(3)], 23],
      [4, 41, [zFromNum(7), Z2], 65], [5, 47, [zFromNum(7), Z1], 7], [6, 71, [zFromNum(11), zFromNum(5)], 59], [7, 73, [zFromNum(9), Z2], 41]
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
        if (xbC < 2 || xbC > 4096) throw new Error("Out-of-cone Phi24 xb");
        var XC = zShl1(xbC - 1).add(2 + stC * 2);
        var x2C = XC.sqr(), x3C = x2C.mul(XC), x4C = x2C.sqr(), phiC = x4C.sqr().sub(x4C).add(Z1);
        var aC = x4C.add(x2C).add(Z1), bC = x3C.add(XC);
        if (computeChiral16Tag(aC, bC) !== tag16) throw new Error("Chiral16 Mismatch");
        return { prime: phiC, targetBits: phiC.bitLength(), tStep: stC, tag16: tag16, frameType: "Cyclotomic_Phi24(0x30)", coords: [aC, bC], is2D: true };
      }
      if (hdr === 0x31 || hdr === 0x34 || hdr === 0x35) {
        var mSol = (hdr === 0x31) ? 0 : ((hdr === 0x34) ? 4 : 6);
        var maxExpS = 4096 >> mSol;
        var kBase = (hdr === 0x31) ? 513 : 3;
        var aExpS = targetBits, stS = tStep;
        if (aExpS < 1 || aExpS > maxExpS) throw new Error("Out-of-cone Solinas aExp");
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
        var maxPowT = 4096 >> mLvlT;
        var aPowT = targetBits, stT = tStep;
        if (aPowT < 1 || aPowT > maxPowT) throw new Error("Out-of-cone Cyclotomic aPow");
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
      var s0Max = (rawBytes.length >= 3 && rawBytes[2] >= 0x20) ? 1 : 16;
      for (var s0 = 0; s0 < s0Max; s0++) {
        try {
          var d0 = decodeDescriptor(rawBytes, s0);
          if (certifyPrime(d0.prime, d0.targetBits >= 4096)) return { healedBytes: new Uint8Array(rawBytes), decoded: d0, flippedByte: -1, flippedBit: -1 };
        } catch (_) {}
      }
      for (var sTry = 0; sTry < 4; sTry++) {
        for (var bIdx = 0; bIdx < rawBytes.length; bIdx++) {
          for (var bit = 0; bit < 8; bit++) {
            var trial = new Uint8Array(rawBytes); trial[bIdx] ^= (1 << bit);
            if (sTry > 0 && trial.length >= 3 && trial[2] >= 0x20) continue;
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
      CYC24_PACK_CACHE.count = Math.trunc(uint32Data.length / 5);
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
      var winOrbit = Math.trunc(st / 64);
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
      while (d * d <= n) { if (n % d === 0) { qs.push(d); while (n % d === 0) n = Math.trunc(n / d); } d += 2; }
      if (n > 1) qs.push(n);
      return qs;
    }

    // Delegate 53-bit Z[sqrt(2)] & S20 primitives directly to @dqf/z2-alu and @dqf/pll-stencil!
    var isqrt53 = Z2Mod.isqrt53;
    var silverStepExact = Z2Mod.silverStepExact;
    function cmpZ2Num(a, b, c, d) {
      return Z2Mod.cmpZ2(a, b, c, d);
    }
    function satAtLeastPreload(used, cap) {
      if (PllOps && typeof PllOps.satAtLeastPreload === "function") return PllOps.satAtLeastPreload(used, cap);
      var u = Math.trunc(used), c = Math.trunc(cap);
      if (c <= 0) return u >= 0;
      if (u <= 0) return false;
      var s = u + c;
      return (s * s) >= (2 * c * c);
    }
    function satAtLeastGearUp(used, cap) {
      if (PllOps && typeof PllOps.satAtLeastGearUp === "function") return PllOps.satAtLeastGearUp(used, cap);
      var u = Math.trunc(used), c = Math.trunc(cap);
      if (c <= 0 || u >= c) return true;
      if (u <= 0) return false;
      var d = 6 * c - u;
      return (32 * c * c) >= (d * d);
    }
    function dcZ2ToCenti(dcA, dcB) {
      if (PllOps && typeof PllOps.dcZ2ToCenti === "function") return PllOps.dcZ2ToCenti(dcA, dcB);
      if (dcA === 0 && dcB === 0) return 0;
      var sA = 10 * dcA, sB = 10 * dcB, lo = -100, hi = 100;
      while (lo < hi) {
        var mid = (lo + hi + 1) >> 1;
        if (cmpZ2Num(sA, sB, 2 * mid - 1, 0) >= 0) lo = mid;
        else hi = mid - 1;
      }
      return lo;
    }
    function stepZ2DcFwdZ(dcPair, amp20) {
      if (PllOps && typeof PllOps.stepDcFwd === "function") {
        var rF = PllOps.stepDcFwd({ dc: [zFrom(dcPair[0]), zFrom(dcPair[1])], amp: Math.trunc(amp20) });
        return [zFrom(rF.dc[0]), zFrom(rF.dc[1])];
      }
      var a = zFrom(dcPair[0]), b = zFrom(dcPair[1]), ampZ = zFromNum(Math.trunc(amp20));
      return [b.shl(2).sub(a.shl(1)).add(ampZ.mulSmall(3)), a.shl(1).sub(b.shl(1)).sub(ampZ.shl(1))];
    }
    function stepZ2DcRevZ(dcPair, amp20) {
      if (PllOps && typeof PllOps.stepDcRev === "function") {
        var rR = PllOps.stepDcRev({ dc: [zFrom(dcPair[0]), zFrom(dcPair[1])], amp: Math.trunc(amp20) });
        return [zFrom(rR.dc[0]), zFrom(rR.dc[1])];
      }
      var na = zFrom(dcPair[0]), nb = zFrom(dcPair[1]), ampZ = zFromNum(Math.trunc(amp20));
      return [na.add(nb.shl(1)).add(ampZ).shr(1), na.add(nb).sub(ampZ).shr(1)];
    }

    function encodePrimeWireSpec(spec) {
      var kVal = spec.kVal, nExp = spec.nExp;
      var st = Math.trunc((kVal - 513) / 2);
      var tag = computeChiral16Tag(kVal, nExp);
      if (tag === 0xD501) tag = 0xD503;
      return new Uint8Array([(tag >> 8) & 0xFF, tag & 0xFF, 0x40].concat(encodeUleb128(nExp), encodeUleb128(st)));
    }

    function decodePrimeWireBytes(wireBytes) {
      var d = decodeDescriptor(wireBytes, 0);
      return { kVal: d.kVal, nExp: d.coords[1].ctz(), prime: d.prime, tag16: d.tag16 };
    }

    function packSpecialFormWire(hdrIn, expIn, stepIn) {
      var hdr = Math.trunc(hdrIn) & 255;
      var exp = Math.max(1, Math.trunc(expIn));
      var step = Math.max(1, Math.trunc(stepIn));
      if (hdr === 0x40) {
        var kVal = 513 + 2 * step;
        var tagP = computeChiral16Tag(kVal, exp);
        if (tagP === 54529) tagP = 54531;
        return new Uint8Array([(tagP >> 8) & 255, tagP & 255, 0x40].concat(encodeUleb128(exp), encodeUleb128(step)));
      }
      if (hdr >= 0x44 && hdr <= 0x4D) {
        var rIdx = hdr - 0x44;
        var qOdd = (step & 1) === 1 ? step : (step + 1);
        var aR = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41][rIdx];
        var bR = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29][rIdx];
        var aL = zFromNum(3 * qOdd).shl(exp).add(aR);
        var bL = zFromNum(bR);
        var tagL = computeChiral16Tag(aL, bL);
        return new Uint8Array([(tagL >> 8) & 255, tagL & 255, hdr].concat(encodeUleb128(exp), encodeUleb128(qOdd)));
      }
      if (hdr === 0x31) {
        var kSol = 513 + 2 * step;
        var Y = zFromNum(kSol).shl(exp);
        var y2 = Y.sqr(), y3 = y2.mul(Y), y4 = y2.sqr();
        var aSol = y4.add(y2).add(Z1), bSol = y3.add(Y);
        var tagS = computeChiral16Tag(aSol, bSol);
        return new Uint8Array([(tagS >> 8) & 255, tagS & 255, 0x31].concat(encodeUleb128(exp), encodeUleb128(step)));
      }
      throw new RangeError("packSpecialFormWire: unsupported header 0x" + hdr.toString(16));
    }

    var primeKernelOps = {
      certifyPrime: certifyPrime,
      healSisoWireBlob: healSisoWireBlob,
      packDescriptor: packDescriptor,
      packSpecialFormWire: packSpecialFormWire,
      decodeDescriptor: decodeDescriptor,
      packMersenneMode3: packMersenneMode3,
      decodeMersenneMode3: decodeMersenneMode3,
      solinasTrinomialPow: solinasTrinomialPow,
      fractalProdRemFilter: fractalProdRemFilter,
      createMontCtx: createMontCtx,
      jacobiSym: jacobiSym,
      factorSmallOddInt: factorSmallOddInt,
      encodeUleb128: encodeUleb128,
      decodeUleb128: decodeUleb128,
      bytesToHex: bytesToHex,
      hexToBytes: hexToBytes,
      computeChiral16Tag: computeChiral16Tag,
      normZ2: normZ2,
      gcdBig: gcdBig
    };

    // Bijective SISO Prime Descriptor Brick (0x40 Proth Frame & 1-Bit Chiral16 Self-Healer)
    var primeWireBrick = DQF.defineBrick({
      id: "dqf.prime_wire",
      requires: ["z2.p0_quadrature", "zint.uleb128", "dqf.nafrho"],
      optional: ["dqf.s20_damper", "host.storage"],
      legacyAlias: "primeWire",
      doc: {
        summary: "Stateless 0x00..0x56 special-form prime wire framer (L05 Pell, Solinas BLS75, Pocklington/Lucas/Proth, 56/56 Chiral16 heal).",
        in: "{ kVal, nExp } or 0x00..0x56 prime candidate descriptor",
        out: "Chiral16-sealed hex wire descriptor with deterministic primality certificate & 1-bit repair",
        guards: ["Keep sieve wheels <= 94,906,265 before WasmALU limb promotion and preserve 56/56 single-bit Chiral16 repair across 0x00..0x56."]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          ops: primeKernelOps,
          encode: encodePrimeWireSpec,
          decode: decodePrimeWireBytes,
          verify: function () {
            var nExp = 64, foundSt = -1, foundK = 0;
            for (var st = 0; st < 64; st++) {
              var k = 513 + 2 * st;
              var cand = zFromNum(k).shl(nExp).add(Z1);
              if (certifyPrime(cand, false)) { foundSt = st; foundK = k; break; }
            }
            if (foundSt < 0) return false;
            var w = encodePrimeWireSpec({ kVal: foundK, nExp: nExp });
            var bad = Uint8Array.from(w);
            bad[w.length - 1] ^= 2;
            var healed = healSisoWireBlob(bad);
            var dcF = stepZ2DcFwdZ([0, 0], 17);
            var dcR = stepZ2DcRevZ(dcF, 17);
            if (!dcR || !dcR[0].isZero() || !dcR[1].isZero()) return false;
            return healed.flippedByte === (w.length - 1) && healed.decoded.kVal === foundK;
          }
        };
      }
    }, install_prime_kernel);

    // Mount flat DQF kernel surface onto DQF (100% backwards-compatible with dqf_engines.js & suite pages)
    DQF.WasmALU = WASM;
    DQF.ProthNTT = ZMod.prothNtt;
    DQF.NafRho = {
      canonicalizePairs: Naf.canonicalizePairs,
      fromZIntPair: function (a, b) { return Naf.encode([a, b]); },
      chiral16: Naf.chiral16,
      chiral16Pair: computeChiral16Tag
    };
    DQF.ZInt = ZInt; DQF.Z0 = Z0; DQF.Z1 = Z1; DQF.Z2 = Z2; DQF.Z_M1 = Z_M1; DQF.SMALL_Z = SMALL_Z;
    DQF.zFrom = zFrom; DQF.zFromNum = zFromNum; DQF.zFromDec = zFromDec; DQF.zFromHex = zFromHex; DQF.zShl1 = zShl1;
    DQF.u64ToHex16 = u64ToHex16; DQF.hex64ToPair = hex64ToPair; DQF.pairBit64 = pairBit64; DQF.hex64Bit = hex64Bit;
    DQF.PHASE_LABELS = PHASE_LABELS; DQF.ALL_8_KEYSTONES = ALL_8_KEYSTONES; DQF.TOTAL_P_DRUM = TOTAL_P_DRUM;
    DQF.ODD_PRIMES = ODD_PRIMES; DQF.SPLIT_16K = SPLIT_16K; DQF.GUARD_SPLIT = GUARD_SPLIT; DQF.GUARD_SEC = GUARD_SEC; DQF.PLL_64 = PLL_64;
    DQF.setWorkerHook = setWorkerHook; DQF.emitHook = emitHook; DQF.extract6RingMasksFromBlk = extract6RingMasksFromBlk;
    DQF.pyMod = pyMod; DQF.bitLength = bitLength; DQF.ctzBig = ctzBig; DQF.isqrt = isqrt; DQF.gcdBig = gcdBig;
    DQF.modInv = modInv; DQF.modPow = modPow; DQF.modPowSafe53 = modPowSafe53; DQF.modInvNum = modInvNum;
    DQF.sqrtModPNum = sqrtModPNum; DQF.mulZ2 = mulZ2; DQF.normZ2 = normZ2; DQF.normSplitQuat = normSplitQuat;
    DQF.reduceToTrack = reduceToTrack; DQF.divmodZ2 = divmodZ2;
    DQF.computeChiral16Tag = computeChiral16Tag; DQF.beamBaseX = beamBaseX; DQF.spinLockAxial = spinLockAxial;
    DQF.spinLockOrthZ = spinLockOrthZ; DQF.spinPinKeystone = spinPinKeystone;
    DQF.encodeUleb128 = encodeUleb128; DQF.decodeUleb128 = decodeUleb128; DQF.bytesToHex = bytesToHex; DQF.hexToBytes = hexToBytes;
    DQF.packDescriptor = packDescriptor; DQF.decodeDescriptor = decodeDescriptor;
    DQF.packMersenneMode3 = packMersenneMode3; DQF.decodeMersenneMode3 = decodeMersenneMode3;
    DQF.jacobiSym = jacobiSym; DQF.createMontCtx = createMontCtx; DQF.solinasTrinomialPow = solinasTrinomialPow;
    DQF.certifyPrime = certifyPrime; DQF.healSisoWireBlob = healSisoWireBlob; DQF.fractalProdRemFilter = fractalProdRemFilter;
    DQF.resolveCycSieveLimit = resolveCycSieveLimit; DQF.getCyc24RootPack = getCyc24RootPack; DQF.injectSharedCyc24Pack = injectSharedCyc24Pack;
    DQF.factorSmallOddInt = factorSmallOddInt;
    DQF.isqrt53 = isqrt53; DQF.cmpZ2Num = cmpZ2Num; DQF.satAtLeastPreload = satAtLeastPreload; DQF.satAtLeastGearUp = satAtLeastGearUp;
    DQF.silverStepExact = silverStepExact; DQF.dcZ2ToCenti = dcZ2ToCenti; DQF.stepZ2DcFwdZ = stepZ2DcFwdZ; DQF.stepZ2DcRevZ = stepZ2DcRevZ;
    return primeWireBrick && DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_prime_kernel);
  }
  if (root.DQF) root.DQF.install_prime_kernel = install_prime_kernel;

  // ---- Zero-Closure Modular Worker Bootstrap & DQFCore Bridge ----
  function getCoreInstallers() {
    var D = root.DQF;
    if (D && Array.isArray(D.installers) && D.installers.length > 0) {
      // Exclude DOM-only ui_studio inside headless prime-mining Web Workers
      return D.installers.filter(function (fn) {
        return fn.name !== "install_ui_studio";
      });
    }
    return [install_prime_kernel];
  }

  function buildKernelSource(targetGlobalExpr) {
    var tgt = targetGlobalExpr || "self";
    var list = getCoreInstallers();
    var lines = ["var __dqfObj = " + tgt + ".DQF || {}; " + tgt + ".DQF = __dqfObj;"];
    for (var i = 0; i < list.length; i++) {
      lines.push("(" + list[i].toString() + ")(__dqfObj);");
    }
    return lines.join("\n");
  }

  function installKernel(env) {
    var target = env || root;
    var dObj = target.DQF || {};
    target.DQF = dObj;
    var list = getCoreInstallers();
    for (var i = 0; i < list.length; i++) list[i](dObj);
    return dObj;
  }

  function fmtScaled2Int(num, den) {
    var scaled = Math.trunc((num * 100 + Math.trunc(den / 2)) / Math.max(1, den));
    return Math.trunc(scaled / 100) + "." + String(scaled % 100).padStart(2, "0");
  }

  function fmtScaled1Int(num, den) {
    var scaled = Math.trunc((num * 10 + Math.trunc(den / 2)) / Math.max(1, den));
    return Math.trunc(scaled / 10) + "." + String(scaled % 10);
  }

  function buildWorkerSource(expInstallerFn) {
    return (
      '"use strict";\n' +
      buildKernelSource("self") + '\n' +
      (expInstallerFn ? '(' + expInstallerFn.toString() + ')(self.DQF);\n' : '') +
      '(function(){\n' +
      '  var D = self.DQF;\n' +
      '  self.onmessage = function(e){\n' +
      '    var d = e.data || {}, taskId = d.taskId;\n' +
      '    try {\n' +
      '      if (d.cmd === "ping") { self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
      '      if (d.cmd === "build_sieve") {\n' +
      '        var t0 = Date.now(), pk = D.getCyc24RootPack(d.limit);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { limit: pk.limit, count: pk.count, ms: Date.now() - t0, pack: pk.data.slice(0, pk.count * 5) } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "inject_sieve") { D.injectSharedCyc24Pack(d.limit, d.pack); self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
      '      if (d.cmd === "call") {\n' +
      '        var lastP = Date.now();\n' +
      '        D.setWorkerHook(function(step, mrs, sec, ringMasks){\n' +
      '          var now = Date.now();\n' +
      '          if (now - lastP >= 38) { lastP = now; self.postMessage({ type: "prog", taskId: taskId, step: step, mrs: mrs, sec: sec, ringMasks: ringMasks || null }); }\n' +
      '        });\n' +
      '        var res = D[d.fn].apply(D, d.args || []);\n' +
      '        D.setWorkerHook(null);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: res });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "upgrade_bpsw") {\n' +
      '        var tu = Date.now(), okU = D.certifyPrime(D.zFromDec(d.primeStr), false);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { ok: okU, ms: Date.now() - tu } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "decode_wire") {\n' +
      '        var rawW = D.hexToBytes(d.hex);\n' +
      '        if (rawW[0] === 0x03 && rawW[rawW.length - 1] === 0x9E) {\n' +
      '          var m3 = D.decodeMersenneMode3(rawW);\n' +
      '          var ratio10 = Math.trunc((m3.exponent * 10) / Math.max(1, m3.payloadBits));\n' +
      '          self.postMessage({ type: "done", taskId: taskId, result: { text: "[MODE-3 MERSENNE VERIFIED ✓]\\nExponent P : " + m3.exponent.toLocaleString() + " (~" + m3.approxDigits.toLocaleString() + " digits)\\nPayload    : " + m3.payloadBits + " bits (" + Math.trunc(ratio10 / 10) + "." + (ratio10 % 10) + ":1)" } });\n' +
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

  function createVaultManager() {
    var D = root.DQF;
    var storePort = (D && typeof D.bindPort === "function") ? D.bindPort("dqf.prime_vault", "host.storage", true) : null;
    var vault = [], logMode = "all_runs", seq = 0;
    function syncFromStorage() {
      if (storePort && storePort.ops) {
        var savedList = storePort.ops.get("dqf_prime_vault_v72", null);
        if (Array.isArray(savedList)) {
          vault = savedList;
          if (vault.length > seq) seq = vault.length;
        }
        var sm = storePort.ops.get("dqf_vault_log_mode_v72", "");
        if (sm === "all_runs" || sm === "best_bump" || sm === "strict") logMode = sm;
      }
      return vault;
    }
    syncFromStorage();

    function save() {
      if (storePort && storePort.ops) {
        storePort.ops.set("dqf_prime_vault_v72", vault);
      }
    }
    function setMode(m) {
      logMode = m;
      if (storePort && storePort.ops) storePort.ops.set("dqf_vault_log_mode_v72", m);
    }
    function getMode() { return logMode; }
    function getList() { return vault; }
    function clear() { vault = []; save(); }

    function formatMs(ms) {
      if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return "—";
      var msInt = Math.round(ms);
      if (msInt === 0) return "0 ms";
      return msInt >= 1000 ? (fmtScaled2Int(msInt, 1000) + " s") : (msInt + " ms");
    }
    function formatKbps(bps) {
      if (typeof bps !== "number" || !Number.isFinite(bps) || bps <= 0) return "—";
      var bInt = Math.round(bps);
      return bInt >= 1000 ? (fmtScaled1Int(bInt, 1000) + " kb/s") : (bInt + " b/s");
    }
    function telemetry(res) {
      var bits = Number(res.bits) || (res.primeStr && /^[0-9]+$/.test(String(res.primeStr)) ? D.zFromDec(res.primeStr).bitLength() : 0);
      var digits = Number(res.digits) || (res.primeStr ? String(res.primeStr).length : 0);
      var wBits = Number(res.wireBits) || (res.wireHex ? (String(res.wireHex).replace(/^0x/i, "").length >> 1) * 8 : 48) || 48;
      var hasT = typeof res.wallMs === "number" && Number.isFinite(res.wallMs) && res.wallMs >= 0;
      var wallMs = hasT ? Math.max(1, Math.round(res.wallMs)) : null;
      var mrCalls = (typeof res.mrCalls === "number" && res.mrCalls > 0) ? Math.round(res.mrCalls) : null;
      var msPerMr = (wallMs !== null && mrCalls !== null) ? Math.max(1, Math.round(wallMs / mrCalls)) : null;
      var bitsPerSec = (wallMs !== null && bits > 0) ? Math.trunc((bits * 1000) / wallMs) : null;
      var digitsPerSec = (wallMs !== null && digits > 0) ? Math.trunc((digits * 1000) / wallMs) : null;
      var wireRatio = (bits > 0 && wBits > 0) ? Math.trunc(bits / wBits) : null;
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
      var hdr = "=========================================================================\nDQF-V12.48 ZERO-BIGINT MODULAR SISO PRIME VAULT & SIEVE-GATE LEDGER\nExported : " + new Date().toLocaleString() + "\nCaptured : " + vault.length + " Primes\n=========================================================================\n\n";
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
    version: "12.48.0",
    installKernel: installKernel,
    buildKernelSource: buildKernelSource,
    buildWorkerSource: buildWorkerSource,
    createVaultManager: createVaultManager
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_prime_kernel: install_prime_kernel };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
