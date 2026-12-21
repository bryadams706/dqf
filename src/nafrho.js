/* ============================================================================
 * @dqf/nafrho (src/nafrho.js) — Brick 2
 * Bijective SISO Sparse rho-Shell Codec (rho = (0, 1), c_d * c_{d+2} == 0)
 * & Canonical 16-Bit Chiral16 Tag ([14b | lspin | p0], Fermat-257 & 65537).
 * Operates natively in 53-bit Number mode or arbitrary-precision ZInt mode.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfNafRhoModule(root) {
  "use strict";

  function install_nafrho(DQF) {
    var TWO32 = 4294967296;
    var MAX_SAFE_INT = 9007199254740991;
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
        var idx = new Array(rawLen);
        for (var u = 0; u < rawLen; u++) idx[u] = u;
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

    function push53Bits(valNum, parity, rSh, rSg, n) {
      var v = Math.trunc(valNum);
      if (v === 0) return n;
      if (Math.abs(v) > MAX_SAFE_INT) {
        throw new RangeError("53-bit integer range exceeded in NafRho — attach zint_wasm brick.");
      }
      var sg = v < 0 ? -1 : 1;
      var mag = v < 0 ? -v : v;
      var lo = mag >>> 0;
      var hi = Math.trunc(mag / TWO32) >>> 0;
      while (lo !== 0) {
        var tz0 = 31 - Math.clz32(lo & -lo);
        rSh[n] = (tz0 << 1) | parity;
        rSg[n] = sg;
        n++;
        lo &= (lo - 1);
      }
      while (hi !== 0) {
        var tz1 = 31 - Math.clz32(hi & -hi);
        rSh[n] = ((32 + tz1) << 1) | parity;
        rSg[n] = sg;
        n++;
        hi &= (hi - 1);
      }
      return n;
    }

    var getZintOps = function () { return null; };

    // SISO encode: [a, b] -> { shells: Int32Array, signs: Int8Array }
    function encodeNafRho(pair) {
      var aIn = pair[0], bIn = pair[1];
      var Z = getZintOps();
      if (Z) {
        var a = Z.from(aIn), b = Z.from(bIn);
        var cap = a.bitLength() + b.bitLength() + 16;
        var rSh = new Int32Array(cap), rSg = new Int32Array(cap), n = 0;
        var pushZ = function (z, parity) {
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
        };
        pushZ(a, 0);
        pushZ(b, 1);
        return canonicalizePairs(rSh, rSg, n);
      }
      if (typeof aIn !== "number" || typeof bIn !== "number") {
        throw new RangeError("String/ZInt input in NafRho requires zint_wasm brick.");
      }
      var rSh53 = new Int32Array(128), rSg53 = new Int32Array(128), n53 = 0;
      n53 = push53Bits(aIn, 0, rSh53, rSg53, n53);
      n53 = push53Bits(bIn, 1, rSh53, rSg53, n53);
      return canonicalizePairs(rSh53, rSg53, n53);
    }

    // SISO decode: { shells, signs } -> [a, b] (ZInt pair if zint loaded, else 53-bit Number pair)
    function decodeNafRho(naf) {
      var Z = getZintOps();
      if (Z) {
        var aZ = Z.Z0, bZ = Z.Z0;
        for (var i = 0; i < naf.shells.length; i++) {
          var d = naf.shells[i], sg = naf.signs[i];
          var term = Z.shl1(d >>> 1);
          if (sg < 0) term = term.neg();
          if ((d & 1) === 0) aZ = aZ.add(term);
          else bZ = bZ.add(term);
        }
        return [aZ, bZ];
      }
      var a = 0, b = 0;
      for (var j = 0; j < naf.shells.length; j++) {
        var dj = naf.shells[j], sgj = naf.signs[j], mj = dj >>> 1;
        if (mj > 52) throw new RangeError("NafRho shell exponent > 52 requires zint_wasm brick.");
        var p2 = mj < 31 ? (1 << mj) : ((1 << (mj - 30)) * 1073741824);
        var t = sgj < 0 ? -p2 : p2;
        if ((dj & 1) === 0) a += t;
        else b += t;
      }
      return [a, b];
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

    function tag16Pair(aIn, bIn) {
      return chiral16FromNafRho(encodeNafRho([aIn, bIn]));
    }

    function formatNafRho(naf) {
      if (!naf || naf.shells.length === 0) return "0";
      var parts = [];
      var lim = Math.min(naf.shells.length, 36);
      for (var i = 0; i < lim; i++) {
        var d = naf.shells[i], sg = naf.signs[i];
        var signStr = i === 0 ? (sg < 0 ? "-" : "") : (sg < 0 ? " - " : " + ");
        parts.push(signStr + (d === 0 ? "1" : ("ρ^" + d)));
      }
      if (naf.shells.length > lim) parts.push(" + … (" + naf.shells.length + " shells)");
      return parts.join("");
    }

    var nafrhoOps = {
      canonicalizePairs: canonicalizePairs,
      encode: encodeNafRho,
      decode: decodeNafRho,
      chiral16: chiral16FromNafRho,
      tag16: tag16Pair,
      format: formatNafRho
    };

    DQF.defineBrick({
      id: "dqf.nafrho",
      requires: [],
      optional: ["zint.uleb128"],
      legacyAlias: "nafrho",
      doc: {
        summary: "Bidirectional sparse non-adjacent radix-sqrt(2) NafRho shell codec & canonical Chiral16 tagger.",
        in: "[a, b] integer or ZInt pair in Z[sqrt(2)]",
        out: "{ shells: Int32Array, signs: Int8Array } non-adjacent rho=(0,1) expansion",
        guards: [
          "Enforce non-adjacency (no two consecutive non-zero rho=(0,1) shells) and support both 53-bit Number and optional ZInt pairs."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        getZintOps = function () {
          var zp = ports.optional("zint.uleb128");
          return zp ? zp.ops : null;
        };
        return {
          ops: nafrhoOps,
          canonicalizePairs: canonicalizePairs,
          encode: encodeNafRho,
          decode: decodeNafRho,
          chiral16: chiral16FromNafRho,
          tag16: tag16Pair,
          format: formatNafRho,
          verify: function () {
            var naf = encodeNafRho([141147, -99806]);
            var seen = Object.create(null);
            for (var i = 0; i < naf.shells.length; i++) seen[naf.shells[i]] = 1;
            for (var j = 0; j < naf.shells.length; j++) {
              if (seen[naf.shells[j] + 2]) return false; // non-adjacency c_d * c_{d+2} == 0
            }
            var rec = decodeNafRho(naf);
            var Z = getZintOps();
            if (Z) return rec[0].eq(141147) && rec[1].eq(-99806);
            return rec[0] === 141147 && rec[1] === -99806;
          }
        };
      }
    }, install_nafrho);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_nafrho);
  }
  if (root.DQF) root.DQF.install_nafrho = install_nafrho;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_nafrho: install_nafrho };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
