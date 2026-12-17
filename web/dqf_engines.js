"use strict";
/* ============================================================================
 * DQF SHARED EXPERIMENTAL ENGINES & MODULAR SUITE RUNTIME v12.51
 * Works alongside unmodified `dqf_core.js` across:
 *   1. ladder.html      (Lean Ladder Walker & Phase-Lock Metrics)
 *   2. foundry.html     (Single Prime Foundry & Rosetta Inspector — No Canvas)
 *   3. vault.html (Vault, 1-Bit Healer & Playable Orbital/Linear Phase Scope)
 *   4. fuzzer.html      (Autonomous Matrix Fuzzer)
 * ============================================================================ */
(function initDQFSuiteV121(root) {
  var SUITE_VERSION = "v12.51";

  function nowUsInt() {
    return (typeof performance !== "undefined" && performance.now) ? Math.trunc(performance.now() * 1000) : (Date.now() * 1000);
  }
  function elapsedUsInt(t0Us) {
    return Math.max(0, nowUsInt() - t0Us);
  }
  function elapsedMsInt(t0Us) {
    return Math.trunc((elapsedUsInt(t0Us) + 500) / 1000);
  }
  function fmtFixedInt(scaledVal, decimals) {
    var v = Math.trunc(scaledVal), sign = v < 0 ? "-" : "", av = Math.abs(v);
    if (decimals <= 0) return sign + String(av);
    var p = decimals === 1 ? 10 : (decimals === 2 ? 100 : 1000);
    return sign + Math.trunc(av / p) + "." + String(av % p).padStart(decimals, "0");
  }

  function installExperimentalEngines(D) {
    if (!D) return;
    D.nowUs = function () {
      return (typeof performance !== "undefined" && performance.now) ? Math.trunc(performance.now() * 1000) : (Date.now() * 1000);
    };
    D.elapsedMs = function (t0Us) {
      var du = Math.max(0, D.nowUs() - t0Us);
      return Math.trunc((du + 500) / 1000);
    };
    D._cancelArr = null; D._slotId = 0; D._cancelEpoch = 0; D._activeAncQ = null;
    D.checkCancel = function () {
      if (D._cancelArr && Atomics.load(D._cancelArr, D._slotId) !== D._cancelEpoch) {
        var ce = new Error("Won"); ce.aborted = true; throw ce;
      }
    };

    // 1. Rosetta L11 Canonical Cone Guards + Dual Legacy (0xD501) / Chiral16 Compact-tStep Proth (0x40) Decoder & Self-Healer
    if (!D._rosettaDescInstalled && typeof D.decodeDescriptor === "function") {
      D._rosettaDescInstalled = true;
      var _baseDecodeDesc = D.decodeDescriptor;
      var _decodeUlebLocal = function (bytes, pos) {
        var p = pos || 0, val = 0, mult = 1;
        while (true) {
          if (p >= bytes.length) throw new Error("Truncated ULEB128");
          var b = bytes[p++]; val += (b & 0x7F) * mult;
          if ((b & 0x80) === 0) return [val, p];
          mult *= 128;
        }
      };
      D.decodeDescriptor = function (blob, seedOffset) {
        if (!blob || blob.length < 5) throw new Error("Descriptor < 5 bytes");
        var tag16 = (blob[0] * 256) + blob[1], hdr = blob[2];
        var u1 = _decodeUlebLocal(blob, 3), targetBits = u1[0];
        var u2 = _decodeUlebLocal(blob, u1[1]), tStep = u2[0];
        if (u2[1] !== blob.length) throw new Error("Trailing bytes in wire");
        if (hdr === 0x40 && tag16 !== 0xD501) {
          var nExpP = targetBits, stP = tStep, kValP = 513 + 2 * stP;
          if (nExpP < 8 || nExpP > 131072) throw new Error("Invalid Proth nExp");
          var expTag = D.computeChiral16Tag(kValP, nExpP);
          if (expTag === 0xD501) expTag = 0xD503;
          if (expTag !== tag16) throw new Error("Proth Chiral16 Mismatch");
          var pCand = D.zFromNum(kValP).shl(nExpP).add(D.Z1);
          return {
            prime: pCand, targetBits: D.bitLength(pCand), tStep: stP, kVal: kValP,
            tag16: tag16, frameType: "Proth_" + kValP + "*2^" + nExpP + "+1(0x40)",
            coords: [D.zFromNum(kValP), D.zShl1(nExpP)], is2D: true
          };
        }
        if ((hdr === 0x30 || hdr === 0x32 || hdr === 0x33) && (targetBits < 2 || targetBits > 32768)) {
          throw new Error("Out-of-cone Cyclotomic exponent");
        }
        if ((hdr === 0x31 || hdr === 0x34 || hdr === 0x35 || hdr === 0x36 || hdr === 0x37) && (targetBits < 1 || targetBits > 32768)) {
          throw new Error("Out-of-cone Solinas aExp");
        }
        if ((hdr & 0xF0) === 0x00 && (hdr & 3) >= 2 && (seedOffset || 0) !== 0) {
          throw new Error("Orthogonal 4D wires require canonical seedOffset == 0");
        }
        return _baseDecodeDesc(blob, seedOffset);
      };

      D.healSisoWireBlob = function (rawBytes) {
        if (rawBytes.length >= 4 && rawBytes[0] === 0x03 && rawBytes[rawBytes.length - 1] === 0x9E) {
          var m0 = D.decodeMersenneMode3(rawBytes);
          if (D.certifyPrime(D.zShl1(m0.exponent).sub(D.Z1), m0.exponent >= 4096)) {
            return { healedBytes: new Uint8Array(rawBytes), decoded: m0, flippedByte: -1, flippedBit: -1 };
          }
        }
        var maxS0 = (rawBytes.length >= 3 && rawBytes[2] < 0x20) ? 16 : 1;
        for (var s0 = 0; s0 < maxS0; s0++) {
          try {
            var d0 = D.decodeDescriptor(rawBytes, s0);
            if (D.certifyPrime(d0.prime, d0.targetBits >= 4096)) {
              return { healedBytes: new Uint8Array(rawBytes), decoded: d0, flippedByte: -1, flippedBit: -1 };
            }
          } catch (_) {}
        }
        for (var bIdx = 0; bIdx < rawBytes.length; bIdx++) {
          for (var bit = 0; bit < 8; bit++) {
            var trial = new Uint8Array(rawBytes); trial[bIdx] ^= (1 << bit);
            var maxSTry = (trial.length >= 3 && trial[2] < 0x20) ? 4 : 1;
            for (var sTry = 0; sTry < maxSTry; sTry++) {
              try {
                var dec = D.decodeDescriptor(trial, sTry), pBits = D.bitLength(dec.prime);
                var isKs = (trial[2] >= 0x10 && trial[2] < 0x20);
                var bitsOk = isKs ? (pBits >= dec.targetBits - 8 && pBits <= dec.targetBits) : (pBits === dec.targetBits);
                if (dec.prime.gt(D.Z2) && bitsOk && D.certifyPrime(dec.prime, dec.targetBits >= 4096)) {
                  return { healedBytes: trial, decoded: dec, flippedByte: bIdx, flippedBit: bit };
                }
              } catch (_) {}
            }
          }
        }
        throw new Error("No valid 1-bit Chiral16 + prime neighbor found.");
      };
    }
    // 2. Zero-BigInt WasmALU Montgomery Reducer Entry Point
    D.solinasTrinomialPow = function (baseSmall, expIn, pIn) {
      var ctx = D.createMontCtx(pIn);
      return ctx.fromMont(ctx.powSmall(baseSmall, expIn));
    };

    // 2B. Discovery 58A: Complete 7-Ring Cyclotomic Octet for p = Phi_{24*2^m}(Y) = Y^8 - Y^4 + 1
    D.extractCyclotomic7RingOctet = function (YIn, phiIn) {
      var Y = D.zFrom(YIn), p = D.zFrom(phiIn);
      var y2 = Y.sqr(), y3 = y2.mul(Y), y4 = y2.sqr(), y5 = y4.mul(Y), y6 = y4.mul(y2), y7 = y6.mul(Y);
      return {
        zSqrt2:   { a: y4.add(y2).add(D.Z1),            b: y3.add(Y), root: D.pyMod(y3.add(Y).sub(y5), p) },
        zSqrtM2:  { a: y4.sub(y2).add(D.Z1),            b: y3.sub(Y), root: D.pyMod(y5.add(y3).sub(Y), p) },
        zI:       { a: y4.sub(D.Z1),                    b: y2,        root: D.pyMod(y6, p) },
        zSqrt3:   { a: y4.add(D.Z1),                    b: y2,        root: D.pyMod(y2.shl(1).sub(y6), p) },
        zSqrtM3:  { a: y4.shl(1).sub(D.Z1),             b: D.Z1,      root: D.pyMod(y4.shl(1).sub(D.Z1), p), scale: D.zFromNum(4) },
        zSqrt6:   { a: y4.add(y2.mulSmall(3)).add(D.Z1), b: y3.add(Y), root: D.pyMod(y5.add(y3).add(Y).sub(y7.shl(1)), p) },
        zSqrtM6:  { a: y4.sub(y2.mulSmall(3)).add(D.Z1), b: y3.sub(Y), root: D.pyMod(y7.shl(1).add(y5).sub(y3).add(Y), p) }
      };
    };

    // 2C. Prototype v12.25: Silver-Golden 7-Ring Cyclotomic Octet for p = Phi_40(Y) = Y^16 - Y^12 + Y^8 - Y^4 + 1
    D.extractPhi40SilverGoldenOctet = function (YIn, phiIn) {
      var Y = D.zFrom(YIn), p = D.zFrom(phiIn);
      var y2 = Y.sqr(), y3 = y2.mul(Y), y4 = y2.sqr(), y5 = y4.mul(Y), y6 = y4.mul(y2), y7 = y6.mul(Y), y8 = y4.sqr(), y10 = y8.mul(y2), y12 = y8.mul(y4), y15 = y12.mul(y3);
      var rt2 = D.pyMod(y5.sub(y15), p);
      var rtM2 = D.pyMod(y5.add(y15), p);
      var rtI = D.pyMod(y10, p);
      var rt5 = D.pyMod(D.Z1.add(y8.shl(1)).sub(y12.shl(1)), p);
      var rtM5 = D.pyMod(rtI.mul(rt5), p);
      var rt10 = D.pyMod(rt2.mul(rt5), p);
      var rtM10 = D.pyMod(rtM2.mul(rt5), p);
      var goldenPhi = D.pyMod(D.Z1.add(rt5).mul(p.add(D.Z1).shr(1)), p);
      return {
        zSqrt2:   { a: y8.add(y6).sub(y4).add(y2).add(D.Z1), b: y7.add(Y), root: rt2 },
        zSqrtM2:  { a: y8.sub(y6).sub(y4).sub(y2).add(D.Z1), b: y7.sub(Y), root: rtM2 },
        zI:       { a: y8.sub(y4).add(D.Z1),                 b: y6.sub(y2), root: rtI },
        zSqrt5:   { a: y8.shl(1).sub(y4).add(D.Z2),          b: y4, root: rt5, scale: D.zFromNum(4) },
        zSqrtM5:  { a: y8.sub(y4.mulSmall(3)).add(D.Z1),     b: y6.sub(y2), root: rtM5 },
        zSqrt10:  { a: y8.add(y6.mulSmall(5)).add(y4.mulSmall(7)).add(y2.mulSmall(5)).add(D.Z1), b: y7.add(y5.shl(1)).add(y3.shl(1)).add(Y), root: rt10 },
        zSqrtM10: { a: y8.sub(y6.mulSmall(5)).add(y4.mulSmall(7)).sub(y2.mulSmall(5)).add(D.Z1), b: y7.sub(y5.shl(1)).add(y3.shl(1)).sub(Y), root: rtM10 },
        goldenPhi: goldenPhi
      };
    };

    D.getCyc40Wheel = function (aExp, kBase, sLim) {
      var wk = "S40:" + aExp + ":" + sLim;
      if (D._wCache[wk]) return D._wCache[wk];
      var odds = sLim > 131072 ? D.getExtendedOddPrimes(sLim) : D.ODD_PRIMES;
      var wheel = [], exps40 = [1, 3, 7, 9, 11, 13, 17, 19];
      for (var i = 0; i < odds.length; i++) {
        var p = odds[i];
        if (p % 40 !== 1) continue;
        var rk = "R40:" + p, r = D._rCache[rk] || 0;
        if (!r) {
          var e40 = (p - 1) / 40, g = 2;
          while (true) {
            r = D.modPowSafe53(g, e40, p);
            if (D.modPowSafe53(r, 20, p) === p - 1) {
              var r4 = D.modPowSafe53(r, 4, p), r8 = (r4 * r4) % p, r12 = (r8 * r4) % p, r16 = (r8 * r8) % p;
              if (((r16 - r12 + r8 - r4 + 1) % p + p) % p === 0) break;
            }
            g++;
          }
          D._rCache[rk] = r;
        }
        var inv2a = D.modPowSafe53((p + 1) >>> 1, aExp, p), mB = kBase % p, bads = new Uint32Array(16), wp = 0;
        for (var ei = 0; ei < 8; ei++) {
          var re = D.modPowSafe53(r, exps40[ei], p);
          var v1 = (re * inv2a) % p, d1 = v1 - mB; if (d1 < 0) d1 += p;
          bads[wp++] = (d1 & 1) ? ((d1 + p) / 2) : (d1 >>> 1);
          var v2 = (((p - re) % p) * inv2a) % p, d2 = v2 - mB; if (d2 < 0) d2 += p;
          bads[wp++] = (d2 & 1) ? ((d2 + p) / 2) : (d2 >>> 1);
        }
        wheel.push({ p: p, bads: bads });
      }
      D._wCache[wk] = wheel;
      return wheel;
    };

    function prodTreeSmallNums(arr) {
      if (!arr.length) return D.Z1;
      var cur = arr.map(function (x) { return D.zFromNum(x); });
      while (cur.length > 1) {
        var nxt = [];
        for (var j = 0; j < cur.length - 1; j += 2) nxt.push(cur[j].mul(cur[j + 1]));
        if (cur.length & 1) nxt.push(cur[cur.length - 1]);
        cur = nxt;
      }
      return cur[0];
    }
    D.stripBlsSmallFactors = function (vIn, maxLim, pMap, box) {
      if (!D._blsPrim16k) {
        var a8 = [], a16 = [], a32 = [], a131 = [];
        for (var ppi = 0; ppi < D.ODD_PRIMES.length; ppi++) {
          var qpp = D.ODD_PRIMES[ppi];
          if (qpp <= 8192) a8.push(qpp);
          else if (qpp <= 16384) a16.push(qpp);
          else if (qpp <= 32768) a32.push(qpp);
          else if (qpp <= 131072) a131.push(qpp);
          else break;
        }
        D._blsPrim8k = prodTreeSmallNums(a8);
        D._blsPrim16k = prodTreeSmallNums(a16);
        D._blsPrim32k = prodTreeSmallNums(a32);
        D._blsPrim131k = prodTreeSmallNums(a131);
      }
      var v = D.zFrom(vIn);
      if (v.isPos() && !v.isOdd()) {
        var tz = v.ctz();
        v = v.shr(tz);
        box.F = box.F.shl(tz);
      }
      var tiers = [[D._blsPrim8k, 3, 8192]];
      if (maxLim >= 16384) tiers.push([D._blsPrim16k, 8193, 16384]);
      if (maxLim >= 32768) tiers.push([D._blsPrim32k, 16385, 32768]);
      if (maxLim >= 131072) tiers.push([D._blsPrim131k, 32769, 131072]);
      for (var ti = 0; ti < tiers.length && v.gt(D.Z1); ti++) {
        var g = D.gcdBig(v, tiers[ti][0]);
        if (g.gt(D.Z1)) {
          var loP = tiers[ti][1], hiP = tiers[ti][2];
          for (var pi = 0; pi < D.ODD_PRIMES.length && g.gt(D.Z1); pi++) {
            var spP = D.ODD_PRIMES[pi];
            if (spP < loP) continue;
            if (spP > hiP) break;
            if (g.modSmall(spP) === 0) {
              var spZ = D.zFromNum(spP);
              pMap[String(spP)] = spZ;
              g = g.div(spZ);
              while (v.modSmall(spP) === 0) { v = v.div(spZ); box.F = box.F.mulSmall(spP); }
            }
          }
        }
      }
      return v;
    };
    D.montPowBigCtx = function (ctxM, baseMont, expIn) {
      return ctxM.powMont(baseMont, expIn, false);
    };
    D.verifyBlsWitnesses = function (N, pList, ctxM) {
      var candWits = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
      var negW = [], posW = [];
      for (var k = 0; k < candWits.length; k++) {
        var cw = candWits[k], jv = D.jacobiSym(cw, N);
        if (jv === -1) negW.push(cw);
        else if (jv === 1) posW.push(cw);
      }
      var wits = negW.concat([2], posW);
      var remDivs = pList.slice(), nm1 = N.sub(D.Z1);
      for (var wi = 0; wi < wits.length && remDivs.length > 0; wi++) {
        D.checkCancel();
        var g = wits[wi], M = D.Z1;
        for (var mi = 0; mi < remDivs.length; mi++) M = M.mul(remDivs[mi]);
        var uMont = ctxM.powSmall(g, nm1.div(M));
        var q0 = remDivs[0], v0Mont = ctxM.powMont(uMont, M.div(q0), false);
        if (!ctxM.powMont(v0Mont, q0, false).eq(ctxM.oneM)) return false;
        var nextRem = [];
        for (var di = 0; di < remDivs.length; di++) {
          var qd = remDivs[di];
          var vqMont = (di === 0) ? v0Mont : ctxM.powMont(uMont, M.div(qd), false);
          if (vqMont.eq(ctxM.oneM)) nextRem.push(qd);
          else if (!D.gcdBig(ctxM.fromMont(vqMont).sub(D.Z1), N).eq(D.Z1)) return false;
        }
        remDivs = nextRem;
      }
      return remDivs.length === 0;
    };
    function brentOneZ(nZ, cSeed, maxSteps) {
      if (!nZ.isOdd()) return D.Z2;
      var bCtx = D.createMontCtx(nZ);
      var yM = bCtx.twoM, cM = bCtx.toMont(cSeed), m = 64, g = D.Z1, r = 1, qM = bCtx.oneM, steps = 0, ysM = yM, xM = yM;
      while (g.eq(D.Z1) && steps < maxSteps) {
        xM = yM;
        for (var i = 0; i < r; i++) yM = bCtx.add(bCtx.sqr(yM), cM);
        var k = 0;
        while (k < r && g.eq(D.Z1) && steps < maxSteps) {
          ysM = yM;
          var lim = Math.min(m, r - k);
          for (var j = 0; j < lim; j++) {
            yM = bCtx.add(bCtx.sqr(yM), cM);
            var diffM = xM.ge(yM) ? xM.sub(yM) : yM.sub(xM);
            qM = bCtx.mul(qM, diffM);
          }
          D.checkCancel();
          g = D.gcdBig(qM, nZ);
          k += m; steps += lim;
        }
        r <<= 1;
      }
      if (g.eq(nZ)) {
        while (steps < maxSteps + 1500) {
          ysM = bCtx.add(bCtx.sqr(ysM), cM);
          var dM = xM.ge(ysM) ? xM.sub(ysM) : ysM.sub(xM);
          g = D.gcdBig(dM, nZ);
          steps++; if (g.gt(D.Z1)) break;
        }
      }
      return (g.gt(D.Z1) && g.lt(nZ)) ? g : D.Z0;
    }

    D.solvePhi40SilverGolden = function (bits, fastSpp2, sieveGear, startStep, slotFilter, laneOffset, laneStride, maxMrCap) {
      var t0 = D.nowUs(), kBase = 513;
      var aExp = Math.max(4, Math.round((bits - 160) / 16));
      var rawStart = Math.floor(Number(startStep) || 0);
      var sp = D.parseProbeSpec(maxMrCap, Math.max(0, rawStart), 0);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawStart < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawStart, wallMs: 0 };
      var st0 = Math.max(sp.minStep, rawStart), sFilt = Number(slotFilter) || 0;
      var lOff = laneOffset || 0, lStr = laneStride || 1, mrCap = sp.mrCap;
      var sLim = Math.min(2097152, D.resolveCycSieveLimit(bits, sieveGear));
      var SEG = mrCap > 0 ? (sp.centered ? 256 : 512) : (sp.oneSeg ? 512 : 2048);
      var wheel = D.getCyc40Wheel(aExp, kBase, sLim);
      var mrs = 0, snQueue = sp.snipers || [], snIdx = 0, didCentered = false;
      var segTop = st0, segBase = (mrCap > 0 && sp.dir === -1 && !sp.centered) ? Math.max(sp.minStep, segTop - SEG + 1) : (snQueue.length ? 0 : st0);
      var wraps40 = 0;

      function tryProveBLS75_Phi40(N, Y, kVal, ctxM) {
        var y2 = Y.sqr(), y4 = y2.sqr();
        var box = { F: y4 };
        var pMap = Object.create(null); pMap["2"] = D.Z2;
        var kFs = D.factorSmallOddInt(kVal);
        for (var ki = 0; ki < kFs.length; ki++) pMap[String(kFs[ki])] = D.zFromNum(kFs[ki]);
        var nBits40 = N.bitLength(), targBits40 = Math.floor(nBits40 / 3), targetF = D.zShl1(targBits40);
        var cands = [Y.sub(D.Z1), Y.add(D.Z1), y2.add(D.Z1), y4.sqr().add(D.Z1)];
        var remQ = [];
        for (var ci = 0; ci < cands.length && box.F.le(targetF); ci++) {
          var v = D.stripBlsSmallFactors(cands[ci], (ci === 3) ? 16384 : 131072, pMap, box);
          if (v.gt(D.Z1) && ci < 3) {
            if (v.le(268435455) || (D.certifyPrime(v, true) && D.certifyPrime(v, false))) { pMap[v.toString(10)] = v; box.F = box.F.mul(v); }
            else if (box.F.le(targetF)) remQ.push(v);
          }
        }
        var F = box.F;
        remQ.sort(function (a, b) { return a.bitLength() - b.bitLength(); });
        var maxPossBits = F.bitLength();
        for (var riQ = 0; riQ < remQ.length; riQ++) maxPossBits += remQ[riQ].bitLength();
        var bCalls = 0, maxBCalls = (nBits40 >= 1536) ? 4 : 12;
        while (remQ.length > 0 && F.le(targetF) && maxPossBits >= targBits40 && bCalls < maxBCalls) {
          D.checkCancel();
          var cur = remQ.shift(), curB = cur.bitLength();
          if (cur.le(268435455) || (D.certifyPrime(cur, true) && D.certifyPrime(cur, false))) { pMap[cur.toString(10)] = cur; F = F.mul(cur); continue; }
          var seeds = (nBits40 >= 1536 && curB > 110) ? [1, 3] : [1, 3, 5, 7];
          var bSteps = (nBits40 >= 1536 && curB > 110) ? 2400 : 9000;
          var splitOk = false;
          for (var si = 0; si < seeds.length && bCalls < maxBCalls; si++) {
            bCalls++;
            var d = brentOneZ(cur, seeds[si], bSteps);
            if (d.gt(D.Z1)) { remQ.push(d, cur.div(d)); remQ.sort(function (a, b) { return a.bitLength() - b.bitLength(); }); splitOk = true; break; }
          }
          if (!splitOk) maxPossBits -= curB;
        }
        var pList = Object.keys(pMap).map(function (k) { return pMap[k]; });
        var R_cof = N.sub(D.Z1).div(F);
        for (var qi = 0; qi < pList.length; qi++) {
          var qb = pList[qi];
          while (true) {
            var qr0 = R_cof.divmod(qb);
            if (!qr0[1].isZero()) break;
            R_cof = qr0[0]; F = F.mul(qb);
          }
        }
        var twoF = F.shl(1), rsPair = R_cof.divmod(twoF), s = rsPair[0], r = rsPair[1];
        if (N.ge(F.add(D.Z1).mul(F.sqr().shl(1).add(r.sub(D.Z1).mul(F)).add(D.Z1)))) return false;
        if (s.isPos()) {
          var disc = r.sqr().sub(s.shl(2));
          if (!disc.isNeg()) { var sq = D.isqrt(disc); if (sq.sqr().eq(disc)) return false; }
        }
        return D.verifyBlsWitnesses(N, pList, ctxM);
      }

      while (true) {
        var inSniper = (snIdx < snQueue.length), curSn = inSniper ? snQueue[snIdx] : null;
        if (!inSniper && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
        var curDir = inSniper ? (curSn.dir === -1 ? -1 : 1) : sp.dir;
        var curSegLen, exactLocal = -1, useRadial = false, incCenter = true;
        var snBudget = (inSniper && curSn.mrs) ? curSn.mrs : 1;
        var snWin = (inSniper && curSn.seg) ? curSn.seg : 64;
        if (inSniper) {
          if (curSn.t < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) segBase = sp.fallbackStart; continue; }
          if (curSn.bidir || curSn.centered) {
            segBase = Math.max(sp.minStep, curSn.t - (snWin >> 1)); curSegLen = snWin; exactLocal = curSn.t - segBase; useRadial = true; incCenter = !curSn.bidir;
          } else {
            curSegLen = snWin;
            if (curDir === -1) { segBase = Math.max(sp.minStep, curSn.t - (snWin - 1)); exactLocal = curSn.t - segBase; }
            else { segBase = curSn.t; exactLocal = 0; }
          }
        } else if (mrCap > 0 && sp.centered) {
          if (didCentered) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
          didCentered = true; segBase = Math.max(sp.minStep, st0 - (SEG >> 1)); curSegLen = SEG; exactLocal = st0 - segBase; useRadial = true; incCenter = true;
        } else if (mrCap > 0 && curDir === -1) {
          if (segTop < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          segBase = Math.max(sp.minStep, segTop - SEG + 1); curSegLen = segTop - segBase + 1; exactLocal = curSegLen - 1;
        } else { curSegLen = SEG; if (mrCap > 0) exactLocal = 0; }

        var curOff = inSniper ? 0 : lOff, curStr = inSniper ? 1 : lStr;
        function sieve40Win(buf, bOrig, bLen) {
          for (var wj = 0; wj < wheel.length; wj++) {
            var rw = wheel[wj], qq = rw.p, bss = rw.bads, rSeg = bOrig === 0 ? 0 : (bOrig % qq);
            for (var bj = 0; bj < 16; bj++) {
              var bb0 = bss[bj], sI = bb0 >= rSeg ? (bb0 - rSeg) : (bb0 + qq - rSeg);
              for (var ix = sI; ix < bLen; ix += qq) buf[ix] = 1;
            }
          }
        }
        var blk = D.sieveCorridorCached("CS40:" + aExp + ":" + sLim, sieve40Win, segBase, curSegLen, 1, 0);
        var effFilt40 = (wraps40 >= 2 && sFilt >= 11) ? 4 : sFilt;
        var ord40 = useRadial
          ? D.buildRadialBidirIndices(blk, exactLocal, effFilt40, 1, incCenter, null, segBase, kBase)
          : D.buildEdgeFirstIndices(blk, curOff, curStr, true, effFilt40 || 4, 1, curDir, exactLocal, null, segBase, kBase);
        var testedInSniper = 0;
        for (var oi = 0; oi < ord40.length; oi++) {
          var t = ord40[oi], st = segBase + t;
          if (st < sp.minStep || (!mrCap && wraps40 < 4 && st >= 16384)) continue;
          if (sp.forbidMap && sp.forbidMap[st]) continue;
          if (sFilt === 1 && (st & 1) === 0) continue;
          if (sFilt === 2 && (st & 1) === 1) continue;
          D.checkCancel();

          var kVal = kBase + 2 * st, Y = D.zFromNum(kVal).shl(aExp), y2 = Y.sqr(), X = y2.sqr();
          var X2 = X.sqr(), phi = X2.sqr().sub(X2.mul(X)).add(X2).sub(X).add(D.Z1);
          var ctxM = D.createMontCtx(phi);
          mrs++; testedInSniper++;
          if (ctxM.powSmall(2, phi.sub(D.Z1).shr(1)).eq(ctxM.oneM)) {
            D.checkCancel();
            var isProven = tryProveBLS75_Phi40(phi, Y, kVal, ctxM);
            var certified = isProven || D.certifyPrime(phi, Boolean(fastSpp2));
            if (certified) {
              var y6 = X.mul(y2), y7 = y6.mul(Y), y8 = X2, y12 = y8.mul(X), y15 = y12.mul(y2).mul(Y), y5 = X.mul(Y);
              var trA = y8.add(y6).sub(X).add(y2).add(D.Z1), trB = y7.add(Y);
              var rt2 = D.pyMod(y5.sub(y15), phi);
              var tag16 = D.computeChiral16Tag(trA, trB);
              var wire = D.bytesToHex(new Uint8Array([(tag16 >> 8) & 0xFF, tag16 & 0xFF, 0x36].concat(D.encodeUleb128(aExp), D.encodeUleb128(st))));
              return {
                hit: true, bits: phi.bitLength(), sector: 1,
                phase: (isProven ? "Proven_SilverGolden_Phi40(" : "Cert_SilverGolden_Phi40(") + kVal + "*2^" + aExp + ")",
                tStep: st, kVal: kVal, primeStr: phi.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8,
                tag16: tag16, is2D: true, coordsStr: [trA.toString(10), trB.toString(10)],
                phi40YStr: Y.toString(10), freeSqrt2Str: rt2.toString(10),
                mrCalls: mrs, fastCert: !isProven && Boolean(fastSpp2), isProven: isProven,
                primeTypeId: D.classifyBlkType(blk, t, 1), primeSubId: D.classifyBlkSubtype(blk, t, 1), primeType: D.PRIME_TYPE_NAMES[D.classifyBlkType(blk, t, 1)],
                stage: inSniper ? curSn.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7"),
                ringMasks: D.extractTrue6RingMasks(blk, segBase, st, sp.minStep, sieve40Win), wallMs: D.elapsedMs(t0)
              };
            }
          }
          if (inSniper && testedInSniper >= snBudget) break;
          if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: st, wallMs: D.elapsedMs(t0) };
        }
        if (inSniper) { snIdx++; if (snIdx >= snQueue.length) segBase = (sp.fallbackStart >= 14336) ? (1024 + ((sp.fallbackStart * 2531 + lOff * 613) % 8192)) : sp.fallbackStart; }
        else if (mrCap > 0 && sp.dir === -1 && !sp.centered) segTop = segBase - 1;
        else {
          segBase += SEG;
          if (!mrCap && wraps40 < 4 && segBase >= 14848) {
            wraps40++;
            if (wraps40 < 4) segBase = Math.max(sp.minStep, 1024 + ((segBase * 2531 + (lOff + wraps40 * 7) * 613) % 9216));
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: segBase, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    // 2D. Prototype v12.27: 15-Ring Cyclotomic Pentadecet for p = Phi_120(Y) = Y^32 + Y^28 - Y^20 - Y^16 - Y^12 + Y^4 + 1
    D.extractPhi120Pentadecet = function (YIn, phiIn) {
      var Y = D.zFrom(YIn), p = D.zFrom(phiIn);
      var yp = new Array(32); yp[0] = D.Z1;
      for (var i = 1; i < 32; i++) yp[i] = yp[i - 1].mul(Y).mod(p);
      var rtI = yp[30];
      var rt2 = D.pyMod(yp[15].add(yp[5]).sub(yp[25]), p);
      var rtM2 = D.pyMod(yp[25].add(yp[15]).sub(yp[5]), p);
      var rt3 = D.pyMod(yp[10].shl(1).sub(yp[30]), p);
      var rtM3 = D.pyMod(yp[20].shl(1).sub(D.Z1), p);
      var rt5 = D.pyMod(yp[12].shl(1).add(yp[8].shl(1)).sub(yp[28].shl(1)).sub(D.Z1), p);
      var rtM5 = D.pyMod(rtI.mul(rt5), p);
      var rt6 = D.pyMod(rt2.mul(rt3), p);
      var rtM6 = D.pyMod(rtM2.mul(rt3), p);
      var rt10 = D.pyMod(rt2.mul(rt5), p);
      var rtM10 = D.pyMod(rtM2.mul(rt5), p);
      var rt15 = D.pyMod(rt3.mul(rt5), p);
      var rtM15 = D.pyMod(rtM3.mul(rt5), p);
      var rt30 = D.pyMod(rt6.mul(rt5), p);
      var rtM30 = D.pyMod(rtM6.mul(rt5), p);
      var goldenPhi = D.pyMod(D.Z1.add(rt5).mul(p.add(D.Z1).shr(1)), p);
      return {
        rtI: rtI, rt2: rt2, rtM2: rtM2, rt3: rt3, rtM3: rtM3,
        rt5: rt5, rtM5: rtM5, rt6: rt6, rtM6: rtM6, rt10: rt10,
        rtM10: rtM10, rt15: rt15, rtM15: rtM15, rt30: rt30, rtM30: rtM30,
        goldenPhi: goldenPhi
      };
    };

    D.getCyc120Wheel = function (aExp, kBase, sLim) {
      var wk = "S120:" + aExp + ":" + sLim;
      if (D._wCache[wk]) return D._wCache[wk];
      var odds = sLim > 131072 ? D.getExtendedOddPrimes(sLim) : D.ODD_PRIMES;
      var wheel = [], exps120 = [1, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 49, 53, 59];
      for (var i = 0; i < odds.length; i++) {
        var p = odds[i];
        if (p % 120 !== 1) continue;
        var rk = "R120:" + p, r = D._rCache[rk] || 0;
        if (!r) {
          var e120 = (p - 1) / 120, g = 2;
          while (true) {
            r = D.modPowSafe53(g, e120, p);
            if (D.modPowSafe53(r, 60, p) === p - 1) {
              var r4 = D.modPowSafe53(r, 4, p), r8 = (r4 * r4) % p, r12 = (r8 * r4) % p, r16 = (r8 * r8) % p;
              var r20 = (r16 * r4) % p, r28 = (r16 * r12) % p, r32 = (r16 * r16) % p;
              if (((r32 + r28 - r20 - r16 - r12 + r4 + 1) % p + p) % p === 0) break;
            }
            g++;
          }
          D._rCache[rk] = r;
        }
        var inv2a = D.modPowSafe53((p + 1) >>> 1, aExp, p), mB = kBase % p, bads = new Uint32Array(32), wp = 0;
        for (var ei = 0; ei < 16; ei++) {
          var re = D.modPowSafe53(r, exps120[ei], p);
          var v1 = (re * inv2a) % p, d1 = v1 - mB; if (d1 < 0) d1 += p;
          bads[wp++] = (d1 & 1) ? ((d1 + p) / 2) : (d1 >>> 1);
          var v2 = (((p - re) % p) * inv2a) % p, d2 = v2 - mB; if (d2 < 0) d2 += p;
          bads[wp++] = (d2 & 1) ? ((d2 + p) / 2) : (d2 >>> 1);
        }
        wheel.push({ p: p, bads: bads });
      }
      D._wCache[wk] = wheel;
      return wheel;
    };

    D.solvePhi120Pentadecet = function (bits, fastSpp2, sieveGear, startStep, slotFilter, laneOffset, laneStride, maxMrCap) {
      var t0 = D.nowUs(), kBase = 513;
      var aExp = Math.max(3, Math.round((bits - 320) / 32));
      var rawStart = Math.floor(Number(startStep) || 0);
      var sp = D.parseProbeSpec(maxMrCap, Math.max(0, rawStart), 0);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawStart < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawStart, wallMs: 0 };
      var st0 = Math.max(sp.minStep, rawStart), sFilt = Number(slotFilter) || 0;
      var lOff = laneOffset || 0, lStr = laneStride || 1, mrCap = sp.mrCap;
      var sLim = Math.min(2097152, D.resolveCycSieveLimit(bits, sieveGear));
      var SEG = mrCap > 0 ? (sp.centered ? 256 : 512) : (sp.oneSeg ? 512 : 2048);
      var wheel = D.getCyc120Wheel(aExp, kBase, sLim);
      var mrs = 0, snQueue = sp.snipers || [], snIdx = 0, didCentered = false;
      var segTop = st0, segBase = (mrCap > 0 && sp.dir === -1 && !sp.centered) ? Math.max(sp.minStep, segTop - SEG + 1) : (snQueue.length ? 0 : st0);
      var wraps120 = 0;

      function tryProveBLS75_Phi120(N, Y, kVal, ctxM) {
        var y2 = Y.sqr(), y4 = y2.sqr(), y8 = y4.sqr(), y12 = y8.mul(y4);
        var box120 = { F: y4 }, pMap = Object.create(null); pMap["2"] = D.Z2;
        var kFs = D.factorSmallOddInt(kVal);
        for (var ki = 0; ki < kFs.length; ki++) pMap[String(kFs[ki])] = D.zFromNum(kFs[ki]);
        var nB120 = N.bitLength(), targB120 = Math.floor(nB120 / 3), targetF = D.zShl1(targB120);
        var cands = [Y.sub(D.Z1), Y.add(D.Z1), y2.add(D.Z1), y4.add(D.Z1), y8.add(D.Z1), y12.add(y8).sub(D.Z1)];
        var remQ = [];
        for (var ci = 0; ci < cands.length && box120.F.le(targetF); ci++) {
          var v = D.stripBlsSmallFactors(cands[ci], (ci <= 3) ? 32768 : 8192, pMap, box120);
          if (v.gt(D.Z1) && ci <= 3) {
            if (v.le(268435455) || (v.bitLength() <= 220 && D.certifyPrime(v, true) && D.certifyPrime(v, false))) { pMap[v.toString(10)] = v; box120.F = box120.F.mul(v); }
            else if (v.bitLength() <= 220 && box120.F.le(targetF)) remQ.push(v);
          }
        }
        var F = box120.F;
        remQ.sort(function (a, b) { return a.bitLength() - b.bitLength(); });
        var maxPoss120 = F.bitLength();
        for (var r12 = 0; r12 < remQ.length; r12++) maxPoss120 += remQ[r12].bitLength();
        var bCalls = 0, maxB120 = (nB120 >= 1536) ? 6 : 20;
        while (remQ.length > 0 && F.le(targetF) && maxPoss120 >= targB120 && bCalls < maxB120) {
          D.checkCancel();
          var cur = remQ.shift(), curB12 = cur.bitLength();
          if (cur.le(268435455) || (D.certifyPrime(cur, true) && D.certifyPrime(cur, false))) { pMap[cur.toString(10)] = cur; F = F.mul(cur); continue; }
          if (curB12 > 190 && bCalls > 8) { maxPoss120 -= curB12; continue; }
          var seeds = (nB120 >= 1536 && curB12 > 110) ? [1, 3] : [1, 3, 5, 7, 11];
          var st120 = (nB120 >= 1536 && curB12 > 110) ? 2400 : 12000;
          var sp120 = false;
          for (var si = 0; si < seeds.length && bCalls < maxB120; si++) {
            bCalls++;
            var d = brentOneZ(cur, seeds[si], st120);
            if (d.gt(D.Z1)) {
              remQ.push(d, cur.div(d));
              remQ.sort(function (a, b) { return a.bitLength() - b.bitLength(); });
              sp120 = true;
              break;
            }
          }
          if (!sp120) maxPoss120 -= curB12;
        }
        var pList = Object.keys(pMap).map(function (k) { return pMap[k]; });
        var R_cof = N.sub(D.Z1).div(F);
        for (var qi = 0; qi < pList.length; qi++) {
          var qb = pList[qi];
          while (true) {
            var qr12 = R_cof.divmod(qb);
            if (!qr12[1].isZero()) break;
            R_cof = qr12[0]; F = F.mul(qb);
          }
        }
        var twoF = F.shl(1), rs12 = R_cof.divmod(twoF), s = rs12[0], r = rs12[1];
        if (N.ge(F.add(D.Z1).mul(F.sqr().shl(1).add(r.sub(D.Z1).mul(F)).add(D.Z1)))) return false;
        if (s.isPos()) {
          var disc = r.sqr().sub(s.shl(2));
          if (!disc.isNeg()) { var sq = D.isqrt(disc); if (sq.sqr().eq(disc)) return false; }
        }
        return D.verifyBlsWitnesses(N, pList, ctxM);
      }

      while (true) {
        var inSniper = (snIdx < snQueue.length), curSn = inSniper ? snQueue[snIdx] : null;
        if (!inSniper && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
        var curDir = inSniper ? (curSn.dir === -1 ? -1 : 1) : sp.dir;
        var curSegLen, exactLocal = -1, useRadial = false, incCenter = true;
        var snBudget = (inSniper && curSn.mrs) ? curSn.mrs : 1;
        var snWin = (inSniper && curSn.seg) ? curSn.seg : 64;
        if (inSniper) {
          if (curSn.t < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) segBase = sp.fallbackStart; continue; }
          if (curSn.bidir || curSn.centered) {
            segBase = Math.max(sp.minStep, curSn.t - (snWin >> 1)); curSegLen = snWin; exactLocal = curSn.t - segBase; useRadial = true; incCenter = !curSn.bidir;
          } else {
            curSegLen = snWin;
            if (curDir === -1) { segBase = Math.max(sp.minStep, curSn.t - (snWin - 1)); exactLocal = curSn.t - segBase; }
            else { segBase = curSn.t; exactLocal = 0; }
          }
        } else if (mrCap > 0 && sp.centered) {
          if (didCentered) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
          didCentered = true; segBase = Math.max(sp.minStep, st0 - (SEG >> 1)); curSegLen = SEG; exactLocal = st0 - segBase; useRadial = true; incCenter = true;
        } else if (mrCap > 0 && curDir === -1) {
          if (segTop < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          segBase = Math.max(sp.minStep, segTop - SEG + 1); curSegLen = segTop - segBase + 1; exactLocal = curSegLen - 1;
        } else { curSegLen = SEG; if (mrCap > 0) exactLocal = 0; }

        var curOff = inSniper ? 0 : lOff, curStr = inSniper ? 1 : lStr;
        function sieve120Win(buf, bOrig, bLen) {
          for (var wj = 0; wj < wheel.length; wj++) {
            var rw = wheel[wj], qq = rw.p, bss = rw.bads, rSeg = bOrig === 0 ? 0 : (bOrig % qq);
            for (var bj = 0; bj < 32; bj++) {
              var bb0 = bss[bj], sI = bb0 >= rSeg ? (bb0 - rSeg) : (bb0 + qq - rSeg);
              for (var ix = sI; ix < bLen; ix += qq) buf[ix] = 1;
            }
          }
        }
        var blk = D.sieveCorridorCached("CS120:" + aExp + ":" + sLim, sieve120Win, segBase, curSegLen, 1, 0);
        var effFilt120 = (wraps120 >= 2 && sFilt >= 11) ? 4 : sFilt;
        var ord120 = useRadial
          ? D.buildRadialBidirIndices(blk, exactLocal, effFilt120, 1, incCenter, null, segBase, kBase)
          : D.buildEdgeFirstIndices(blk, curOff, curStr, true, effFilt120 || 4, 1, curDir, exactLocal, null, segBase, kBase);
        var testedInSn = 0;
        for (var oi = 0; oi < ord120.length; oi++) {
          var t = ord120[oi], st = segBase + t;
          if (st < sp.minStep || (!mrCap && wraps120 < 4 && st >= 16384)) continue;
          if (sp.forbidMap && sp.forbidMap[st]) continue;
          if (sFilt === 1 && (st & 1) === 0) continue;
          if (sFilt === 2 && (st & 1) === 1) continue;
          D.checkCancel();

          var kVal = kBase + 2 * st, Y = D.zFromNum(kVal).shl(aExp), y2 = Y.sqr(), X = y2.sqr(), X2 = X.sqr(), X3 = X2.mul(X), X4 = X2.sqr();
          var phi = X4.sqr().add(X4.mul(X3)).sub(X4.mul(X)).sub(X4).sub(X3).add(X).add(D.Z1);
          var ctxM = D.createMontCtx(phi);
          mrs++; testedInSn++;
          if (ctxM.powSmall(2, phi.sub(D.Z1).shr(1)).eq(ctxM.oneM)) {
            D.checkCancel();
            var isProven = tryProveBLS75_Phi120(phi, Y, kVal, ctxM);
            var certified = isProven || D.certifyPrime(phi, Boolean(fastSpp2));
            if (certified) {
              var y6 = X.mul(y2), y8 = X2, y10 = y8.mul(y2), y12 = X3, y14 = y12.mul(y2), y16 = X4;
              var trA = y16.add(y14).add(y12.shl(1)).add(y10.mulSmall(3)).add(y8.mulSmall(3)).add(y6.mulSmall(3)).add(X.shl(1)).add(y2).add(D.Z1);
              var trB = y14.add(y12).add(y10.shl(1)).add(y8.shl(1)).add(y6.shl(1)).add(X.shl(1)).add(y2).add(D.Z1).mul(Y);
              var y5 = X.mul(Y), y15 = y14.mul(Y), y25 = y16.mul(y8).mul(Y);
              var rt2 = D.pyMod(y15.add(y5).sub(y25), phi);
              var tag16 = D.computeChiral16Tag(trA, trB);
              var wire = D.bytesToHex(new Uint8Array([(tag16 >> 8) & 0xFF, tag16 & 0xFF, 0x37].concat(D.encodeUleb128(aExp), D.encodeUleb128(st))));
              return {
                hit: true, bits: phi.bitLength(), sector: 1,
                phase: (isProven ? "Proven_Pentadecet_Phi120(" : "Cert_Pentadecet_Phi120(") + kVal + "*2^" + aExp + ")",
                tStep: st, kVal: kVal, primeStr: phi.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8,
                tag16: tag16, is2D: true, coordsStr: [trA.toString(10), trB.toString(10)],
                phi120YStr: Y.toString(10), freeSqrt2Str: rt2.toString(10),
                mrCalls: mrs, fastCert: !isProven && Boolean(fastSpp2), isProven: isProven,
                primeTypeId: D.classifyBlkType(blk, t, 1), primeSubId: D.classifyBlkSubtype(blk, t, 1), primeType: D.PRIME_TYPE_NAMES[D.classifyBlkType(blk, t, 1)],
                stage: inSniper ? curSn.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7"),
                ringMasks: D.extractTrue6RingMasks(blk, segBase, st, sp.minStep, sieve120Win), wallMs: D.elapsedMs(t0)
              };
            }
          }
          if (inSniper && testedInSn >= snBudget) break;
          if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: st, wallMs: D.elapsedMs(t0) };
        }
        if (inSniper) { snIdx++; if (snIdx >= snQueue.length) segBase = (sp.fallbackStart >= 14336) ? (1024 + ((sp.fallbackStart * 2531 + lOff * 613) % 8192)) : sp.fallbackStart; }
        else if (mrCap > 0 && sp.dir === -1 && !sp.centered) segTop = segBase - 1;
        else {
          segBase += SEG;
          if (!mrCap && wraps120 < 4 && segBase >= 14848) {
            wraps120++;
            if (wraps120 < 4) segBase = Math.max(sp.minStep, 1024 + ((segBase * 2531 + (lOff + wraps120 * 7) * 613) % 9216));
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: segBase, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    // 2B. v12.37 Reverse Macro-Tape B(a)^(-3) Solinas Engine (0x38): N_3(Y) = Y^12 - Y^8 - 2Y^6 - Y^4 + 1
    // Exact O(log p) Palindromic Cubic Factorizer over F_p: Y^(-3)*(u_3(Y) - rt2*v_3(Y)) = w^3 - rt2*w^2 - 2*w + rt2 (w = Y + Y^(-1))
    D.solveRevBa3RootsModP = function (p, aExp, kBase) {
      if (p < 23 || ((p & 7) !== 1 && (p & 7) !== 7)) return null;
      var rt2 = D.sqrtModPNum(2, p);
      if (!rt2 || rt2 < 0) return null;
      function mulModF(A0, A1, A2, B0, B1, B2) {
        var c0 = (A0 * B0) % p;
        var c1 = (A0 * B1 + A1 * B0) % p;
        var c2 = (A0 * B2 + A1 * B1 + A2 * B0) % p;
        var c3 = (A1 * B2 + A2 * B1) % p;
        var c4 = (A2 * B2) % p;
        c3 = (c3 + c4 * rt2) % p;
        c2 = (c2 + c4 * 2) % p;
        c1 = (c1 + p - ((c4 * rt2) % p)) % p;
        c2 = (c2 + c3 * rt2) % p;
        c1 = (c1 + c3 * 2) % p;
        c0 = (c0 + p - ((c3 * rt2) % p)) % p;
        return [c0, c1, c2];
      }
      var r0 = 1, r1 = 0, r2p = 0, b0 = 0, b1 = 1, b2 = 0, e = p;
      while (e > 0) {
        if (e & 1) { var mr = mulModF(r0, r1, r2p, b0, b1, b2); r0 = mr[0]; r1 = mr[1]; r2p = mr[2]; }
        var mb = mulModF(b0, b1, b2, b0, b1, b2); b0 = mb[0]; b1 = mb[1]; b2 = mb[2];
        e = Math.trunc(e / 2);
      }
      var g0 = r0, g1 = (r1 + p - 1) % p, g2 = r2p, ws = [];
      if (g0 === 0 && g1 === 0 && g2 === 0) {
        var delta = 0, h0 = 0, h1 = 0, h2 = 0;
        while (true) {
          var hR0 = 1, hR1 = 0, hR2 = 0, hB0 = delta % p, hB1 = 1, hB2 = 0, he = (p - 1) >>> 1;
          while (he > 0) {
            if (he & 1) { var hr = mulModF(hR0, hR1, hR2, hB0, hB1, hB2); hR0 = hr[0]; hR1 = hr[1]; hR2 = hr[2]; }
            var hb = mulModF(hB0, hB1, hB2, hB0, hB1, hB2); hB0 = hb[0]; hB1 = hb[1]; hB2 = hb[2];
            he = Math.trunc(he / 2);
          }
          h0 = (hR0 + p - 1) % p; h1 = hR1; h2 = hR2;
          if (!(h0 === 0 && h1 === 0 && h2 === 0) && !(h1 === 0 && h2 === 0)) break;
          delta++;
        }
        var w1;
        if (h2 === 0) {
          w1 = ((p - h0) * D.modInvNum(h1, p)) % p;
        } else {
          var invH2 = D.modInvNum(h2, p), u1 = (h1 * invH2) % p, u0 = (h0 * invH2) % p;
          var q1 = (p - rt2 + p - u1) % p;
          var rem1 = ((p - 2) + (p - u0) + p - ((q1 * u1) % p)) % p;
          var rem0 = (rt2 + p - ((q1 * u0) % p)) % p;
          if (rem1 === 0 && rem0 === 0) w1 = (rt2 + u1) % p;
          else w1 = ((p - rem0) * D.modInvNum(rem1, p)) % p;
        }
        var B1 = (w1 + p - rt2) % p, C1 = ((w1 * B1) % p + p - 2) % p;
        var discW = ((B1 * B1) % p + p - ((4 * C1) % p)) % p;
        var sdW = discW === 0 ? 0 : D.sqrtModPNum(discW, p);
        var invTwo = (p + 1) >>> 1;
        ws.push(w1);
        if (sdW >= 0) {
          var w2 = (((p - B1 + sdW) % p) * invTwo) % p, w3 = (((p - B1 + p - sdW) % p) * invTwo) % p;
          if (ws.indexOf(w2) < 0) ws.push(w2);
          if (ws.indexOf(w3) < 0) ws.push(w3);
        }
      } else {
        var pa = [rt2 % p, p - 2, p - (rt2 % p), 1], pb = [g0, g1, g2];
        while (pb.length > 0 && pb[pb.length - 1] === 0) pb.pop();
        while (pb.length > 0) {
          var invL = D.modInvNum(pb[pb.length - 1], p);
          while (pa.length >= pb.length) {
            var cf = (pa[pa.length - 1] * invL) % p, sh = pa.length - pb.length;
            for (var gi = 0; gi < pb.length; gi++) pa[sh + gi] = (pa[sh + gi] + p - ((cf * pb[gi]) % p)) % p;
            while (pa.length > 0 && pa[pa.length - 1] === 0) pa.pop();
          }
          var tmpP = pa; pa = pb; pb = tmpP;
        }
        if (pa.length === 2) ws.push(((p - pa[0]) * D.modInvNum(pa[1], p)) % p);
      }
      if (!ws.length) return null;
      var inv2P = (p + 1) >>> 1, inv2a = D.modPowSafe53(inv2P, aExp, p), mB = kBase % p;
      var ys = [], roots = [];
      for (var wi = 0; wi < ws.length; wi++) {
        var wPair = [ws[wi], (p - ws[wi]) % p];
        for (var sgn = 0; sgn < 2; sgn++) {
          var wv = wPair[sgn];
          if (sgn === 1 && wv === wPair[0]) continue;
          var dY = ((wv * wv) % p + p - 4) % p;
          if (dY === 0) {
            var y0 = (wv * inv2P) % p;
            if (y0 > 0 && ys.indexOf(y0) < 0) ys.push(y0);
          } else {
            var sY = D.sqrtModPNum(dY, p);
            if (sY > 0) {
              var ya = (((wv + sY) % p) * inv2P) % p, yb = (((wv + p - sY) % p) * inv2P) % p;
              if (ya > 0 && ys.indexOf(ya) < 0) ys.push(ya);
              if (yb > 0 && ys.indexOf(yb) < 0) ys.push(yb);
            }
          }
        }
      }
      if (!ys.length) return null;
      for (var yi = 0; yi < ys.length; yi++) {
        var v = (ys[yi] * inv2a) % p, d0 = v - mB;
        if (d0 < 0) d0 += p;
        roots.push((d0 & 1) ? ((d0 + p) / 2) : (d0 >>> 1));
      }
      return new Uint32Array(roots);
    };

    D.getRevBa3Wheel = function (aExp, kBase, sLim) {
      var lim = Math.min(262144, sLim || 65536);
      var wk = "RBA3:" + aExp + ":" + lim;
      if (D._wCache[wk]) return D._wCache[wk];
      var odds = lim > 16384 ? D.getExtendedOddPrimes(lim) : D.ODD_PRIMES, wheel = [];
      for (var i = 0; i < odds.length; i++) {
        var p = odds[i];
        if (p < 23) continue;
        if (p > lim) break;
        var bads = D.solveRevBa3RootsModP(p, aExp, kBase);
        if (bads && bads.length > 0) wheel.push({ p: p, bads: bads });
      }
      D._wCache[wk] = wheel;
      return wheel;
    };

    D.solveReverseBa3Solinas = function (bits, fastSpp2, sieveGear, startStep, slotFilter, laneOffset, laneStride, maxMrCap) {
      var t0 = D.nowUs(), kBase = 513;
      var aExp = Math.max(3, Math.trunc((bits - 120 + 6) / 12));
      var rawStart = Math.floor(Number(startStep) || 0);
      var sp = D.parseProbeSpec(maxMrCap, Math.max(0, rawStart), 0);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawStart < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawStart, wallMs: 0 };
      var st0 = Math.max(sp.minStep, rawStart), sFilt = Number(slotFilter) || 0;
      var lOff = laneOffset || 0, lStr = laneStride || 1, mrCap = sp.mrCap;
      var sLim = Math.min(262144, D.resolveCycSieveLimit(bits, sieveGear));
      var SEG = mrCap > 0 ? (sp.centered ? 256 : 512) : (sp.oneSeg ? 512 : 2048);
      var wheel = D.getRevBa3Wheel(aExp, kBase, sLim);
      var mrs = 0, snQueue = sp.snipers || [], snIdx = 0, didCentered = false, wraps38 = 0;
      var segTop = st0, segBase = (mrCap > 0 && sp.dir === -1 && !sp.centered) ? Math.max(sp.minStep, segTop - SEG + 1) : (snQueue.length ? 0 : st0);

      function sieveBa3Win(buf, bOrig, bLen) {
        for (var wj = 0; wj < wheel.length; wj++) {
          var rw = wheel[wj], qq = rw.p, bss = rw.bads, rS = bOrig === 0 ? 0 : (bOrig % qq);
          for (var bj = 0; bj < bss.length; bj++) {
            var bb0 = bss[bj];
            for (var ix = (bb0 >= rS ? bb0 - rS : bb0 + qq - rS); ix < bLen; ix += qq) buf[ix] = 1;
          }
        }
      }

      while (true) {
        var inSniper = (snIdx < snQueue.length), curSn = inSniper ? snQueue[snIdx] : null;
        if (!inSniper && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
        var curDir = inSniper ? (curSn.dir === -1 ? -1 : 1) : sp.dir;
        var curSegLen, exactLocal = -1, useRadial = false, incCenter = true;
        var snBudget = (inSniper && curSn.mrs) ? curSn.mrs : 1, snWin = (inSniper && curSn.seg) ? curSn.seg : 64;
        if (inSniper) {
          if (curSn.t < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) segBase = sp.fallbackStart; continue; }
          if (curSn.bidir || curSn.centered) {
            segBase = Math.max(sp.minStep, curSn.t - (snWin >> 1)); curSegLen = snWin; exactLocal = curSn.t - segBase; useRadial = true; incCenter = !curSn.bidir;
          } else if (curDir === -1) {
            curSegLen = Math.min(snWin, curSn.t - sp.minStep + 1); segBase = curSn.t - curSegLen + 1; exactLocal = curSegLen - 1;
          } else { segBase = curSn.t; curSegLen = snWin; exactLocal = 0; }
        } else if (mrCap > 0 && sp.centered) {
          if (didCentered) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
          didCentered = true; segBase = Math.max(sp.minStep, st0 - (SEG >> 1)); curSegLen = SEG; exactLocal = st0 - segBase; useRadial = true;
        } else if (mrCap > 0 && curDir === -1) {
          if (segTop < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          curSegLen = Math.min(SEG, segTop - sp.minStep + 1); segBase = segTop - curSegLen + 1; exactLocal = curSegLen - 1;
        } else { curSegLen = SEG; if (mrCap > 0) exactLocal = 0; }

        var blk = D.sieveCorridorCached("CBA3:" + aExp + ":" + sLim, sieveBa3Win, segBase, curSegLen, 1, 0);
        var ord = useRadial
          ? D.buildRadialBidirIndices(blk, exactLocal, sFilt, 1, incCenter, null, segBase, kBase)
          : D.buildEdgeFirstIndices(blk, inSniper ? 0 : lOff, inSniper ? 1 : lStr, true, sFilt || 4, 1, curDir, exactLocal, null, segBase, kBase);
        var tested = 0;
        for (var oi = 0; oi < ord.length; oi++) {
          var t = ord[oi], st = segBase + t;
          if (st < sp.minStep || (!mrCap && wraps38 < 4 && st >= 16384)) continue;
          if (sp.forbidMap && sp.forbidMap[st]) continue;
          if (sFilt === 1 && (st & 1) === 0) continue;
          if (sFilt === 2 && (st & 1) === 1) continue;
          D.checkCancel();
          var kVal = kBase + 2 * st, Y = D.zFromNum(kVal).shl(aExp);
          var y2 = Y.sqr(), y4 = y2.sqr(), y6 = y4.mul(y2), y8 = y4.sqr(), y12 = y8.mul(y4);
          var n3 = y12.sub(y8).sub(y6.shl(1)).sub(y4).add(D.Z1);
          if (!D.gcdBig(n3, D.GUARD_SPLIT).eq(D.Z1)) continue;
          var ctxM = D.createMontCtx(n3);
          mrs++; tested++;
          if (ctxM.powSmall(2, n3.sub(D.Z1).shr(1)).eq(ctxM.oneM)) {
            D.checkCancel();
            var kFs = D.factorSmallOddInt(kVal), pList = [D.Z2];
            for (var ki = 0; ki < kFs.length; ki++) pList.push(D.zFromNum(kFs[ki]));
            if (D.verifyBlsWitnesses(n3, pList, ctxM)) {
              var y3 = y2.mul(Y), y5 = y4.mul(Y);
              var u3 = y6.add(y4).add(y2).add(D.Z1), v3 = y5.add(y3).add(Y);
              var rt2 = D.pyMod(u3.mul(y2.sub(D.Z2).mul(v3).add(Y.shl(1))), n3);
              var tag16 = D.computeChiral16Tag(u3, v3);
              var wire = D.bytesToHex(new Uint8Array([(tag16 >> 8) & 0xFF, tag16 & 0xFF, 0x38].concat(D.encodeUleb128(aExp), D.encodeUleb128(st))));
              var tp = D.classifyBlkType(blk, t, 1), sub = D.classifyBlkSubtype(blk, t, 1);
              return {
                hit: true, bits: n3.bitLength(), sector: 1,
                phase: "Proven_RevTape_Ba3(" + kVal + "*2^" + aExp + ")",
                tStep: st, kVal: kVal, primeStr: n3.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8,
                tag16: tag16, is2D: true, coordsStr: [u3.toString(10), v3.toString(10)],
                freeSqrt2Str: rt2.toString(10), mrCalls: mrs, fastCert: false, isProven: true,
                primeTypeId: tp, primeSubId: sub, primeType: D.PRIME_TYPE_NAMES[tp],
                stage: inSniper ? curSn.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7"),
                ringMasks: D.extractTrue6RingMasks(blk, segBase, st, sp.minStep, sieveBa3Win), wallMs: D.elapsedMs(t0)
              };
            }
          }
          if (inSniper && tested >= snBudget) break;
          if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: st, wallMs: D.elapsedMs(t0) };
        }
        if (inSniper) { snIdx++; if (snIdx >= snQueue.length) segBase = sp.fallbackStart; }
        else if (mrCap > 0 && curDir === -1) segTop = segBase - 1;
        else {
          segBase += SEG;
          if (!mrCap && wraps38 < 4 && segBase >= 14848) {
            wraps38++;
            if (wraps38 < 4) segBase = Math.max(sp.minStep, 1024 + ((segBase * 2531 + (lOff + wraps38 * 7) * 613) % 9216));
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: segBase, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    // 3. 4-Type & 16-State Symmetric 5-Slot Chiral Sieve-Gate Taxonomy [l2, l1, ●, r1, r2]
    D.PRIME_TYPE_NAMES = { 1: "pinpoint", 2: "entry", 3: "exit", 4: "interior" };
    D.PRIME_TYPE_GLYPHS = { 1: "[█●█] Pinpoint", 2: "[█●○] Entry", 3: "[○●█] Exit", 4: "[○●○] Interior" };
    D.PRIME_SUBTYPE_GLYPHS = {
      11: "1A:[○█●█○]DblBrdg",   12: "1B:[██●█○]RBrdgPin", 13: "1C:[○█●██]LBrdgPin", 14: "1D:[██●██]DeepPin",
      21: "2A:[██●○█]DeepPairE", 22: "2B:[○█●○█]BrdgPairE", 23: "2C:[○█●○○]BrdgArcE", 24: "2D:[██●○○]DeepArcE",
      31: "3A:[█○●██]DeepPairX", 32: "3B:[█○●█○]BrdgPairX", 33: "3C:[○○●█○]BrdgArcX", 34: "3D:[○○●██]DeepArcX",
      41: "4A:[█○●○█]SymCtr",    42: "4B:[○○●○█]RWallCtr",  43: "4C:[█○●○○]LWallCtr", 44: "4D:[○○●○○]WideCtr"
    };
    D._corrCache = Object.create(null);
    D._corrKeys = [];
    D.sieveCorridorCached = function (cKey, sieveFn, segBase, segLen, stepUnit, minOrigin) {
      var floorOrig = (typeof minOrigin === "number") ? minOrigin : 0;
      if (cKey && segBase >= floorOrig && segBase + segLen <= 16512) {
        var cBuf = D._corrCache[cKey];
        if (!cBuf) {
          if (D._corrKeys.length >= 24) { delete D._corrCache[D._corrKeys.shift()]; }
          cBuf = new Uint8Array(16896);
          sieveFn(cBuf, 0, 16896);
          D._corrCache[cKey] = cBuf;
          D._corrKeys.push(cKey);
        }
        var v = cBuf.subarray(segBase, segBase + segLen);
        v._hBuf = cBuf;
        v._hPad = segBase;
        return v;
      }
      return D.sieveWithHalo(sieveFn, segBase, segLen, stepUnit, minOrigin);
    };
    D.sieveWithHalo = function (sieveFn, segBase, segLen, stepUnit, minOrigin) {
      var halo = Math.max(128, 32 * (stepUnit || 1)), floorOrig = (typeof minOrigin === "number") ? minOrigin : 0;
      var bufOrig = Math.max(floorOrig, segBase - halo);
      var leftPad = segBase - bufOrig, fullLen = leftPad + segLen + halo;
      var fullBuf = new Uint8Array(fullLen);
      sieveFn(fullBuf, bufOrig, fullLen);
      var view = fullBuf.subarray(leftPad, leftPad + segLen);
      view._hBuf = fullBuf;
      view._hPad = leftPad;
      return view;
    };
    D.classifyBlkType = function (blk, idx, stepUnit) {
      var b = blk._hBuf || blk, p = (blk._hPad || 0) + idx, u = stepUnit || 1, n = b.length;
      var lComp = (p - u < 0) ? true : (b[p - u] !== 0);
      var rComp = (p + u >= n) ? true : (b[p + u] !== 0);
      if (lComp && rComp) return 1;
      if (lComp && !rComp) return 2;
      if (!lComp && rComp) return 3;
      return 4;
    };
    D.classifyBlkSubtype = function (blk, idx, stepUnit) {
      var b = blk._hBuf || blk, p = (blk._hPad || 0) + idx, u = stepUnit || 1, n = b.length;
      var l2 = (p - 2 * u < 0) ? true : (b[p - 2 * u] !== 0);
      var l1 = (p - u < 0) ? true : (b[p - u] !== 0);
      var r1 = (p + u >= n) ? true : (b[p + u] !== 0);
      var r2 = (p + 2 * u >= n) ? true : (b[p + 2 * u] !== 0);
      if (l1 && r1) return (l2 && r2) ? 14 : (l2 ? 12 : (r2 ? 13 : 11));
      if (l1 && !r1) return (l2 && r2) ? 21 : (r2 ? 22 : (!l2 ? 23 : 24));
      if (!l1 && r1) return (l2 && r2) ? 31 : (l2 ? 32 : (!r2 ? 33 : 34));
      return (l2 && r2) ? 41 : (r2 ? 42 : (l2 ? 43 : 44));
    };
    D.matchesSlotTypeFilter = function (blk, idx, u, sFilt) {
      if (sFilt >= 11 && sFilt <= 14) return D.classifyBlkType(blk, idx, u) === (sFilt - 10);
      var sub;
      if (sFilt === 21) { sub = D.classifyBlkSubtype(blk, idx, u); return sub === 11 || sub === 12 || sub === 13; }
      if (sFilt === 22) return D.classifyBlkSubtype(blk, idx, u) === 14;
      if (sFilt === 23) { sub = D.classifyBlkSubtype(blk, idx, u); return sub === 21 || sub === 22; }
      if (sFilt === 24) { sub = D.classifyBlkSubtype(blk, idx, u); return sub === 31 || sub === 32; }
      return true;
    };

    // 4. 6-Orbit (384-Step) Lookback Bitmask Extractor (Zero-BigInt 32-bit Hi/Lo!)
    D.extract6RingMasksFromBlk = function (blk, segBase, st) {
      var curR = Math.floor(st / 64), n = blk ? blk.length : 0, rings = new Array(6);
      for (var rn = 0; rn < 6; rn++) {
        var rOrigin = (curR - (5 - rn)) * 64, lo = 0, hi = 0;
        for (var s = 0; s < 64; s++) {
          var g = rOrigin + s;
          if (g < 0) continue;
          var idx = g - segBase;
          if (idx >= 0 && idx < n && blk[idx] === 0) {
            if (s < 32) lo = (lo | (1 << s)) >>> 0;
            else hi = (hi | (1 << (s - 32))) >>> 0;
          }
        }
        rings[rn] = D.u64ToHex16(lo, hi);
      }
      return rings;
    };
    D.extractTrue6RingMasks = function (blk, segBase, st, minValidStep, sieveWindowFn) {
      var minSt = minValidStep || 0;
      var curR = Math.floor(st / 64), origin6 = (curR - 5) * 64, end6 = origin6 + 384;
      var n = blk ? blk.length : 0;
      var hBuf = blk && blk._hBuf, hOrig = segBase - ((blk && blk._hPad) || 0);
      if (hBuf && origin6 >= hOrig && end6 <= hOrig + hBuf.length && origin6 >= minSt) {
        return D.extract6RingMasksFromBlk(hBuf, hOrig, st);
      }
      if (origin6 >= segBase && end6 <= segBase + n && origin6 >= minSt) {
        return D.extract6RingMasksFromBlk(blk, segBase, st);
      }
      var clampOrigin = Math.max(minSt, origin6);
      var lookBlk = null;
      if (end6 > clampOrigin && typeof sieveWindowFn === "function") {
        var lookLen = end6 - clampOrigin;
        lookBlk = new Uint8Array(lookLen);
        sieveWindowFn(lookBlk, clampOrigin, lookLen);
      }
      var rings = new Array(6);
      for (var rn = 0; rn < 6; rn++) {
        var rOrigin = origin6 + rn * 64, lo = 0, hi = 0;
        for (var s = 0; s < 64; s++) {
          var g = rOrigin + s;
          if (g < minSt) continue;
          var idxB = g - segBase;
          var alive = false;
          if (idxB >= 0 && idxB < n) alive = (blk[idxB] === 0);
          else if (lookBlk !== null) {
            var idxL = g - clampOrigin;
            if (idxL >= 0 && idxL < lookBlk.length) alive = (lookBlk[idxL] === 0);
          }
          if (alive) {
            if (s < 32) lo = (lo | (1 << s)) >>> 0;
            else hi = (hi | (1 << (s - 32))) >>> 0;
          }
        }
        rings[rn] = D.u64ToHex16(lo, hi);
      }
      return rings;
    };

    D.parseProbeSpec = function (maxMrCap, st0, minValidStep) {
      var spec = { mrCap: 0, dir: 1, centered: false, sniperOnly: false, oneSeg: false, oneSegMrCap: 0, wrapCount: 0, forbidMap: null, minStep: minValidStep || 0, snipers: null, fallbackStart: st0, ancQ: null };
      if (typeof maxMrCap === "number") {
        if (maxMrCap < 0) spec.snipers = [{ t: st0 + (-maxMrCap), dir: 1, centered: true, label: "stage1_sniper(+" + (-maxMrCap) + ")" }];
        else spec.mrCap = maxMrCap;
        return spec;
      }
      if (maxMrCap && typeof maxMrCap === "object") {
        spec.mrCap = Number(maxMrCap.mrCap) || 0;
        spec.dir = (maxMrCap.dir === -1) ? -1 : 1;
        spec.centered = Boolean(maxMrCap.centered);
        spec.sniperOnly = Boolean(maxMrCap.sniperOnly);
        spec.harvestWobble = Boolean(maxMrCap.harvestWobble);
        spec.oneSeg = Boolean(maxMrCap.oneSeg);
        spec.oneSegMrCap = Math.max(0, Number(maxMrCap.oneSegMrCap) || 0);
        spec.wrapCount = Math.max(0, Number(maxMrCap.wrapCount) || 0);
        if (typeof maxMrCap.minStep === "number") spec.minStep = Math.max(spec.minStep, maxMrCap.minStep);
        if (typeof maxMrCap.fallbackStart === "number") spec.fallbackStart = Math.max(spec.minStep, Math.floor(maxMrCap.fallbackStart));
        if (Array.isArray(maxMrCap.forbid) && maxMrCap.forbid.length) {
          var fm = Object.create(null);
          for (var fi = 0; fi < maxMrCap.forbid.length; fi++) fm[maxMrCap.forbid[fi]] = true;
          spec.forbidMap = fm;
        }
        if (maxMrCap.forbidRails && typeof maxMrCap.forbidRails === "object") spec.forbidRails = maxMrCap.forbidRails;
        if (Array.isArray(maxMrCap.snipers) && maxMrCap.snipers.length) spec.snipers = maxMrCap.snipers;
        if (maxMrCap.ancQ && typeof maxMrCap.ancQ === "object") spec.ancQ = maxMrCap.ancQ;
      }
      return spec;
    };

    // 5. Mirror-Symmetric 16-State Chiral Moat-Shoreline + Rosetta Chiral Squeeze-Trim + L11 Pilot Gain (v12.21: 4-step moat cap)
    D.scoreMoatShoreline = function (blk, idx, u, tp, segBase, kBase) {
      var b = blk._hBuf || blk, p = (blk._hPad || 0) + idx, n = b.length, lm = 0, rm = 0;
      while (lm < 4 && p - (lm + 1) * u >= 0 && b[p - (lm + 1) * u] !== 0) lm++;
      while (rm < 4 && p + (rm + 1) * u < n && b[p + (rm + 1) * u] !== 0) rm++;
      var mx = lm > rm ? lm : rm, tot = lm + rm;
      var gSt = (typeof segBase === "number" ? segBase : 0) + idx;
      var aq = D._activeAncQ;
      var pll17Bonus = (((gSt * 17) & 63) < 16) ? 2 : 0;
      var spokeBonus = 0, kb = (typeof kBase === "number") ? kBase : 0;
      if (u === 2 && kb !== 5) {
        var spkCnt = ((gSt - 64 >= 1 && p >= 64 && b[p - 64] === 0) ? 1 : 0) + ((gSt - 128 >= 1 && p >= 128 && b[p - 128] === 0) ? 1 : 0) + ((p + 64 < n && b[p + 64] === 0) ? 1 : 0) + ((p + 128 < n && b[p + 128] === 0) ? 1 : 0);
        spokeBonus = (spkCnt >= 3) ? 6 : (spkCnt === 2 ? 4 : (spkCnt === 1 ? 2 : 0));
      }
      var l2Comp = (p - 2 * u < 0) ? true : (b[p - 2 * u] !== 0);
      var r2Comp = (p + 2 * u >= n) ? true : (b[p + 2 * u] !== 0);
      var radTie = 0;
      if (kb < 0) {
        var kPr = (-kb) + 2 * gSt;
        radTie = ((kPr % 3 === 0) ? 48 : 0) + ((kPr % 5 === 0) ? 30 : 0) + ((kPr % 7 === 0) ? 16 : 0) + ((kPr % 11 === 0) ? 10 : 0);
      }
      var chiralGain = 0;
      if (aq) {
        var dcI = aq.dc4Int || 0, aTp = Math.floor((aq.anchorSubId || 12) / 10);
        var hasZ2 = Array.isArray(aq.dcZ2) && aq.dcZ2.length === 2;
        var dcLoPre = hasZ2 ? (D.cmpZ2Num(aq.dcZ2[0], aq.dcZ2[1], 20, -20) <= 0) : (dcI <= -414);
        var dcHiPre = hasZ2 ? (D.cmpZ2Num(aq.dcZ2[0], aq.dcZ2[1], -20, 20) >= 0) : (dcI >= 414);
        var dcLoCush = hasZ2 ? (D.cmpZ2Num(aq.dcZ2[0], aq.dcZ2[1], 80, -60) <= 0) : (dcI <= -243);
        var dcHiCush = hasZ2 ? (D.cmpZ2Num(aq.dcZ2[0], aq.dcZ2[1], -80, 60) >= 0) : (dcI >= 243);
        var hasQuad = (typeof aq.targetSign === "number");
        if (dcLoPre) chiralGain = (tp === 3) ? 34 : ((tp === 1 || tp === 4) ? 10 : -24);
        else if (dcHiPre) chiralGain = (tp === 2) ? 34 : ((tp === 1 || tp === 4) ? 10 : -24);
        else if (hasQuad) {
          var tSg = aq.targetSign, lSg = aq.lastSign || 0, zSt = aq.zeroStreak || 0, cVel = aq.chiralVel || 1;
          var zeroPen = (zSt >= 2) ? -18 : ((zSt === 1) ? -10 : -4);
          if (tSg === 1) chiralGain = (tp === 3) ? 28 : ((tp === 2) ? -20 : zeroPen);
          else if (tSg === -1) chiralGain = (tp === 2) ? 28 : ((tp === 3) ? -20 : zeroPen);
          else {
            var oppTp = (lSg === -1) ? 3 : 2, sameTp = (lSg === -1) ? 2 : 3;
            var tilt = 0;
            if (tp === 1 || tp === 4) {
              if (l2Comp && r2Comp) tilt = 4;
              else if (cVel === 1 && l2Comp && !r2Comp) tilt = 3;
              else if (cVel === -1 && !l2Comp && r2Comp) tilt = 3;
              else if ((cVel === 1 && !l2Comp && r2Comp) || (cVel === -1 && l2Comp && !r2Comp)) tilt = -3;
            }
            chiralGain = (tp === 1) ? (18 + tilt) : ((tp === 4) ? (22 + tilt) : ((tp === oppTp) ? 8 : ((tp === sameTp) ? -22 : 0)));
          }
        } else if (dcLoCush) chiralGain = (tp === 3) ? 16 : ((tp === 2) ? -10 : 0);
        else if (dcHiCush) chiralGain = (tp === 2) ? 16 : ((tp === 3) ? -10 : 0);
        else if (aTp === 2 && tp === 3) chiralGain = 12;
        else if (aTp === 3 && tp === 2) chiralGain = 12;
        else if ((aTp === 1 || aTp === 4) && (tp === 2 || tp === 3)) chiralGain = 10;
      }
      if (tp === 1) {
        var pinSym = (l2Comp && r2Comp) ? 28 : ((l2Comp || r2Comp) ? 16 : 8);
        return mx * 8 + tot * 4 + pinSym + radTie + pll17Bonus + spokeBonus + chiralGain;
      }
      var la = 0, ra = 0;
      while (la < 16 && p - (la + 1) * u >= 0 && b[p - (la + 1) * u] === 0) la++;
      while (ra < 16 && p + (ra + 1) * u < n && b[p + (ra + 1) * u] === 0) ra++;
      var arcW = la + 1 + ra;
      if (tp === 2 || tp === 3) {
        var acrossWall = (tp === 2) ? r2Comp : l2Comp;
        var deepWall = (tp === 2) ? l2Comp : r2Comp;
        var pairScore = acrossWall ? (deepWall ? 36 : 18) : (deepWall ? 8 : 22);
        return pairScore + mx * 6 + tot * 2 + radTie + pll17Bonus + spokeBonus + chiralGain;
      }
      var ctrScore = (l2Comp && r2Comp) ? 44 : ((l2Comp || r2Comp) ? 28 : Math.max(0, 22 - (arcW - 3) * 4));
      return ctrScore + radTie + pll17Bonus + spokeBonus + chiralGain;
    };

    D.sortPocketByMoat = function (arr, blk, u, tpHint, segBase, kBase, centerRef) {
      if (arr.length <= 1) return arr;
      var hasCenter = (typeof centerRef === "number" && centerRef >= 0);
      var scored = new Array(arr.length);
      for (var i = 0; i < arr.length; i++) {
        var idx = arr[i], tp = tpHint || D.classifyBlkType(blk, idx, u);
        var distPen = hasCenter ? (Math.floor(Math.abs(idx - centerRef) / u) * 6) : 0;
        scored[i] = { idx: idx, sc: D.scoreMoatShoreline(blk, idx, u, tp, segBase, kBase) - distPen, ord: i };
      }
      scored.sort(function (a, b) { return (b.sc - a.sc) || (a.ord - b.ord); });
      var res = new Array(arr.length);
      for (var j = 0; j < scored.length; j++) res[j] = scored[j].idx;
      return res;
    };

    // Tight 4*u radial micro-rings (instead of 16*u) prevent +15-step pinpoint hijacking & phase slip!
    // Also supports sFilt === 5 (Pure Proximity / Unsuppressed [○●○] Dots)!
    D.buildRadialBidirIndices = function (blk, centerIdx, sFilt, stepUnit, includeCenter, dualMask, segBase, kBase) {
      var n = blk.length, out = [], u = stepUnit || 1;
      var pureProx = (sFilt === 5);
      var useMoat = (sFilt !== 3 && !pureProx);
      var isTypeFilt = (sFilt >= 11 && sFilt <= 14) || (sFilt >= 21 && sFilt <= 24);
      var maxR = Math.max(centerIdx, n - 1 - centerIdx);
      if (pureProx) {
        if (includeCenter && centerIdx >= 0 && centerIdx < n && !blk[centerIdx] && (!isTypeFilt || D.matchesSlotTypeFilter(blk, centerIdx, u, sFilt))) {
          out.push(centerIdx);
        }
        for (var dp = u; dp <= maxR; dp += u) {
          if (centerIdx - dp >= 0 && !blk[centerIdx - dp]) out.push(centerIdx - dp);
          if (centerIdx + dp < n && !blk[centerIdx + dp]) out.push(centerIdx + dp);
        }
        return out;
      }
      var RING = 4 * u;
      for (var r0 = 0, rIdx = 0; r0 <= maxR; r0 = (rIdx === 0 ? (3 * u + u) : (r0 + RING)), rIdx++) {
        var rEnd = Math.min(maxR, rIdx === 0 ? (3 * u) : (r0 + RING - u));
        var pin = [], edg = [], inn = [];
        if (rIdx === 0 && includeCenter && centerIdx >= 0 && centerIdx < n && !blk[centerIdx] && (!isTypeFilt || D.matchesSlotTypeFilter(blk, centerIdx, u, sFilt))) {
          var tp0 = D.classifyBlkType(blk, centerIdx, u);
          if (tp0 <= 3) pin.push(centerIdx); else inn.push(centerIdx);
        }
        var fwdFirst = ((rIdx ^ (centerIdx & 1)) & 1) === 1;
        for (var d2 = (rIdx === 0 ? u : r0); d2 <= rEnd; d2 += u) {
          var ix1 = fwdFirst ? (centerIdx + d2) : (centerIdx - d2);
          var ix2 = fwdFirst ? (centerIdx - d2) : (centerIdx + d2);
          if (ix1 >= 0 && ix1 < n && !blk[ix1] && (!isTypeFilt || D.matchesSlotTypeFilter(blk, ix1, u, sFilt))) {
            var tp1 = D.classifyBlkType(blk, ix1, u);
            if (tp1 <= 3) pin.push(ix1); else inn.push(ix1);
          }
          if (ix2 >= 0 && ix2 < n && !blk[ix2] && (!isTypeFilt || D.matchesSlotTypeFilter(blk, ix2, u, sFilt))) {
            var tp2 = D.classifyBlkType(blk, ix2, u);
            if (tp2 <= 3) pin.push(ix2); else inn.push(ix2);
          }
        }
        if (useMoat) {
          pin = D.sortPocketByMoat(pin, blk, u, 0, segBase, kBase, centerIdx);
          edg = D.sortPocketByMoat(edg, blk, u, 0, segBase, kBase, centerIdx);
          inn = D.sortPocketByMoat(inn, blk, u, 4, segBase, kBase, centerIdx);
        }
        for (var a = 0; a < pin.length; a++) out.push(pin[a]);
        for (var b = 0; b < edg.length; b++) out.push(edg[b]);
        for (var c = 0; c < inn.length; c++) out.push(inn[c]);
      }
      return out;
    };

    D.buildEdgeFirstIndices = function (blk, lOff, lStr, useEdgeFirst, sFilt, stepUnit, dir, exactIdx, dualMask, segBase, kBase) {
      var n = blk.length, out = [], u = stepUnit || 1;
      var isBack = (dir === -1);
      var pureProx = (sFilt === 5);
      var useMoat = !pureProx && ((sFilt === 4) || (useEdgeFirst && sFilt !== 3));
      var isTypeFilt = (sFilt >= 11 && sFilt <= 14) || (sFilt >= 21 && sFilt <= 24);
      var hasExact = (typeof exactIdx === "number" && exactIdx >= 0 && exactIdx < n);
      var pinnedExact = -1;
      if (hasExact && !blk[exactIdx] && (!isTypeFilt || D.matchesSlotTypeFilter(blk, exactIdx, u, sFilt))) {
        out.push(exactIdx);
        pinnedExact = exactIdx;
      }
      if (pureProx) {
        if (isBack) {
          for (var pb0 = (hasExact ? exactIdx : (n - u)); pb0 >= 0; pb0 -= lStr * u) if (pb0 !== pinnedExact && !blk[pb0]) out.push(pb0);
        } else {
          for (var pf0 = lOff * u; pf0 < n; pf0 += lStr * u) if (pf0 !== pinnedExact && !blk[pf0]) out.push(pf0);
        }
        return out;
      }
      if (isBack) {
        var topIdx = hasExact ? exactIdx : (n - u);
        if (isTypeFilt) {
          for (var tb = topIdx; tb >= 0; tb -= lStr * u) {
            if (tb === pinnedExact || blk[tb]) continue;
            if (D.matchesSlotTypeFilter(blk, tb, u, sFilt)) out.push(tb);
          }
          if (out.length > 0 || n <= 128) return out;
        }
        var POCKET_B = 32 * u;
        for (var pTop = topIdx; pTop >= 0; pTop -= POCKET_B) {
          var pLow = Math.max(0, pTop - POCKET_B + u), pinB = [], edgB = [], innB = [];
          for (var tB = pTop; tB >= pLow; tB -= lStr * u) {
            if (tB === pinnedExact || blk[tB]) continue;
            var tpB = D.classifyBlkType(blk, tB, u);
            if (tpB === 1) pinB.push(tB); else if (tpB === 2 || tpB === 3) edgB.push(tB); else innB.push(tB);
          }
          if (useMoat) {
            pinB = D.sortPocketByMoat(pinB, blk, u, 1, segBase, kBase);
            edgB = D.sortPocketByMoat(edgB, blk, u, 0, segBase, kBase);
            innB = D.sortPocketByMoat(innB, blk, u, 4, segBase, kBase);
          }
          for (var aB = 0; aB < pinB.length; aB++) out.push(pinB[aB]);
          for (var bB = 0; bB < edgB.length; bB++) out.push(edgB[bB]);
          for (var cB = 0; cB < innB.length; cB++) out.push(innB[cB]);
        }
        return out;
      }
      if (isTypeFilt) {
        for (var tf = lOff * u; tf < n; tf += lStr * u) {
          if (tf === pinnedExact || blk[tf]) continue;
          if (D.matchesSlotTypeFilter(blk, tf, u, sFilt)) out.push(tf);
        }
        if (out.length > 0 || n <= 128) return out;
      }
      if (!useEdgeFirst) {
        for (var t0 = lOff * u; t0 < n; t0 += lStr * u) if (t0 !== pinnedExact && !blk[t0]) out.push(t0);
        return out;
      }
      var POCKET = 32 * u;
      for (var pBase = 0; pBase < n; pBase += POCKET) {
        var pEnd = Math.min(n, pBase + POCKET), pin = [], edg = [], inn = [];
        var stride = lStr * u, baseOff = lOff * u;
        var startT = pBase + ((baseOff - (pBase % stride) + stride) % stride);
        for (var t = startT; t < pEnd; t += stride) {
          if (t === pinnedExact || blk[t]) continue;
          var tp = D.classifyBlkType(blk, t, u);
          if (tp === 1) pin.push(t); else if (tp === 2 || tp === 3) edg.push(t); else inn.push(t);
        }
        if (useMoat) {
          pin = D.sortPocketByMoat(pin, blk, u, 1, segBase, kBase);
          edg = D.sortPocketByMoat(edg, blk, u, 0, segBase, kBase);
          inn = D.sortPocketByMoat(inn, blk, u, 4, segBase, kBase);
        }
        for (var a = 0; a < pin.length; a++) out.push(pin[a]);
        for (var b = 0; b < edg.length; b++) out.push(edg[b]);
        for (var c = 0; c < inn.length; c++) out.push(inn[c]);
      }
      return out;
    };

    // 6. Persistent Worker Sieve, Trinomial Rim Fold & Flat Uint32Array Wheel Caches
    D._extOdd = { lim: 0, list: null };
    D.getExtendedOddPrimes = function (limit) {
      var lim = Math.max(16384, limit | 0);
      if (D._extOdd.list && D._extOdd.lim >= lim) {
        if (D._extOdd.lim === lim) return D._extOdd.list;
        var s = D._extOdd.list, lo = 0, hi = s.length;
        while (lo < hi) { var mid = (lo + hi) >>> 1; if (s[mid] <= lim) lo = mid + 1; else hi = mid; }
        return s.subarray(0, lo);
      }
      var half = (lim >>> 1) + 1, sv = new Uint8Array(half);
      for (var i = 1; (2 * i + 1) * (2 * i + 1) <= lim; i++) if (!sv[i]) { var p = 2 * i + 1; for (var j = (p * p) >>> 1; j < half; j += p) sv[j] = 1; }
      var cnt = 0; for (var k = 1; k < half && (2 * k + 1) <= lim; k++) if (!sv[k]) cnt++;
      var out = new Uint32Array(cnt), wp = 0;
      for (var m = 1; m < half && (2 * m + 1) <= lim; m++) if (!sv[m]) out[wp++] = 2 * m + 1;
      D._extOdd = { lim: lim, list: out };
      return out;
    };
    D.gcdNum53 = function (a, b) {
      a = Math.abs(a); b = Math.abs(b);
      while (b !== 0) { var t = a % b; a = b; b = t; }
      return a;
    };
    D.rimTrinomialRoot2 = function (cand, kg, dNum, sgnNum, aVal, bVal) {
      if (D.WasmALU) {
        var ctx = D.createMontCtx(cand);
        var xM = ctx.powSmall(2, cand.add(D.Z1).shr(2));
        if (!ctx.sqr(xM).eq(ctx.twoM)) return null;
        var x = ctx.fromMont(xM);
        var bw = bVal.mul(x).mod(cand);
        if (bw.eq(aVal)) return x;
        if (bw.add(aVal).eq(cand)) return cand.sub(x);
        return null;
      }
      // Discovery 31 / Rosetta S24: O(1) prefix-skip + 3-shift lazy trinomial fold fallback (zero-WASM environments)
      var bTop = 2 * kg + 1, sMid = kg + 2, c1 = dNum + sgnNum, c0 = 2 * dNum * dNum - 1;
      var p4 = cand.shl(2), negP4 = p4.neg();
      function foldLazy(val) {
        var q1 = val.shr(bTop);
        var t = val.andMask(bTop).add(q1.mulSmall(c0)).sub(q1.mulSmall(c1).shl(sMid));
        var q2 = t.shr(bTop);
        if (!q2.isZero()) {
          t = t.andMask(bTop).add(q2.mulSmall(c0)).sub(q2.mulSmall(c1).shl(sMid));
          var q3 = t.shr(bTop);
          if (!q3.isZero()) t = t.andMask(bTop).add(q3.mulSmall(c0)).sub(q3.mulSmall(c1).shl(sMid));
        }
        return t;
      }
      function normFull(val) {
        var t = foldLazy(val);
        if (t.ge(p4) || t.le(negP4)) t = t.pyMod(cand);
        while (t.ge(cand)) t = t.sub(cand);
        while (t.isNeg()) t = t.add(cand);
        return t;
      }
      var expZ = cand.add(D.Z1).shr(2), nBits = expZ.bitLength(), bitIdx = nBits - 2, pref = 1;
      while (bitIdx >= 0) {
        var nxt = (pref << 1) | expZ.bit(bitIdx);
        if (nxt >= bTop) break;
        pref = nxt; bitIdx--;
      }
      var xz = D.zShl1(pref);
      for (; bitIdx >= 0; bitIdx--) {
        var sq = foldLazy(xz.sqr());
        xz = expZ.bit(bitIdx) ? sq.shl(1) : sq;
      }
      xz = normFull(xz);
      if (!normFull(xz.sqr()).eq(D.Z2)) return null;
      var bw2 = normFull(bVal.mul(xz));
      if (bw2.eq(aVal)) return xz;
      if (bw2.add(aVal).eq(cand)) return cand.sub(xz);
      return null;
    };
    D._extRim = { lim: 0, list: null };
    D.getExtendedRimSplit = function (bits) {
      var lim = bits >= 4096 ? 1048576 : (bits >= 2048 ? 524288 : 262144);
      if (D._extRim.list && D._extRim.lim >= lim) {
        return D._extRim.lim === lim ? D._extRim.list : D._extRim.list.filter(function (x) { return x[0] <= lim; });
      }
      var cycMap = Object.create(null), pk24 = D.getCyc24RootPack(lim);
      if (pk24 && pk24.count > 0) {
        var cd = pk24.data, cc = pk24.count;
        for (var ci = 0; ci < cc; ci++) cycMap[cd[ci * 5]] = cd[ci * 5 + 1];
      }
      var odds = D.getExtendedOddPrimes(lim), res = D.SPLIT_16K.slice(), maxB = res.length ? res[res.length - 1][0] : 16384;
      for (var i = 0; i < odds.length; i++) {
        var p = odds[i]; if (p <= maxB) continue;
        var r8 = p & 7; if (r8 !== 1 && r8 !== 7) continue;
        var rt = 0;
        if (r8 === 7) rt = D.modPowSafe53(2, (p + 1) >>> 2, p);
        else if (cycMap[p] !== undefined) {
          var r = cycMap[p], r2 = (r * r) % p, r3 = (r2 * r) % p, r5 = (r3 * r2) % p;
          rt = (r3 + r - r5 + p) % p;
        } else rt = D.sqrtModPNum(2, p);
        if (rt) res.push([p, (rt * ((p + 1) >>> 1)) % p]);
      }
      D._extRim = { lim: lim, list: res };
      return res;
    };

    D.buildRimRailIndices = function (blkM, blkF, blkUnion, lOff, lStr, sFilt, dir, exactIdx, useRadial, incCenter, segOrigin, prefRail) {
      var n = blkUnion.length, out = [], pureProx = (sFilt === 5), useMoat = (sFilt !== 3 && !pureProx);
      var mBoost = (prefRail === 1) ? 16 : 0, fBoost = (prefRail === -1) ? 16 : 0;
      function scIdx(idx, ord, cRef) {
        var mO = !blkM[idx], fO = !blkF[idx];
        var tM = mO ? D.classifyBlkType(blkM, idx, 2) : 9, tF = fO ? D.classifyBlkType(blkF, idx, 2) : 9, bT = tM < tF ? tM : tF, sc = 0;
        if (useMoat) {
          var sM = mO ? (D.scoreMoatShoreline(blkM, idx, 2, tM, segOrigin, 0) + mBoost) : 0;
          var sF = fO ? (D.scoreMoatShoreline(blkF, idx, 2, tF, segOrigin, 0) + fBoost) : 0;
          var dPen = (typeof cRef === "number") ? (Math.floor(Math.abs(idx - cRef) / 2) * 5) : 0;
          sc = (sM > sF ? sM : sF) + ((mO && fO) ? 24 : 0) - dPen;
        }
        var tier = pureProx ? 0 : ((mO && fO) ? (bT <= 3 ? 0 : 1) : (bT <= 3 ? 2 : 3));
        return { idx: idx, tier: tier, sc: sc, ord: ord };
      }
      function flush(cs) {
        if (!cs.length) return;
        if (!pureProx) cs.sort(function (a, b) { return (a.tier - b.tier) || (b.sc - a.sc) || (a.ord - b.ord); });
        for (var i = 0; i < cs.length; i++) out.push(cs[i].idx);
      }
      if (useRadial) {
        var maxR = Math.max(exactIdx, n - 1 - exactIdx);
        var cs0 = [], o0 = 0, fwd0 = (((exactIdx >> 1) & 1) === 1);
        if (incCenter && typeof exactIdx === "number" && exactIdx >= 0 && exactIdx < n && !blkUnion[exactIdx]) {
          cs0.push(scIdx(exactIdx, o0++, exactIdx));
        }
        var p01 = fwd0 ? (exactIdx + 2) : (exactIdx - 2);
        var p02 = fwd0 ? (exactIdx - 2) : (exactIdx + 2);
        if (p01 >= 0 && p01 < n && !blkUnion[p01]) cs0.push(scIdx(p01, o0++, exactIdx));
        if (p02 >= 0 && p02 < n && !blkUnion[p02]) cs0.push(scIdx(p02, o0++, exactIdx));
        flush(cs0);
        for (var r0 = 4, rIdxR = 1; r0 <= maxR; r0 += 4, rIdxR++) {
          var rE = Math.min(maxR, r0 + 2), csR = [], oR = 0;
          var fwdR = ((rIdxR ^ ((exactIdx >> 1) & 1)) & 1) === 1;
          for (var d = r0; d <= rE; d += 2) {
            var pR1 = fwdR ? (exactIdx + d) : (exactIdx - d);
            var pR2 = fwdR ? (exactIdx - d) : (exactIdx + d);
            if (pR1 >= 0 && pR1 < n && !blkUnion[pR1]) csR.push(scIdx(pR1, oR++, exactIdx));
            if (pR2 >= 0 && pR2 < n && !blkUnion[pR2]) csR.push(scIdx(pR2, oR++, exactIdx));
          }
          flush(csR);
        }
        return out;
      }
      var pin = -1;
      if (typeof exactIdx === "number" && exactIdx >= 0 && exactIdx < n && !blkUnion[exactIdx]) {
        out.push(exactIdx); pin = exactIdx;
      }
      var oddBase = (segOrigin & 1) ? 0 : 1;
      var str = lStr * 2, bOff = oddBase + lOff * 2;
      if (dir === -1) {
        var defTop = (((n - 1) & 1) === oddBase) ? (n - 1) : (n - 2);
        var top = (typeof exactIdx === "number" && exactIdx >= 0 && exactIdx < n) ? exactIdx : defTop;
        if ((top & 1) !== oddBase) top -= 1;
        for (var pT = top; pT >= 0; pT -= 64) {
          var pL = Math.max(0, pT - 62), csB = [], oB = 0;
          for (var tB = pT; tB >= pL; tB -= str) if (tB !== pin && !blkUnion[tB]) csB.push(scIdx(tB, oB++));
          flush(csB);
        }
        return out;
      }
      for (var pB = 0; pB < n; pB += 64) {
        var pE = Math.min(n, pB + 64), csF = [], oF = 0;
        var rem = (bOff - (pB % str) + str) % str;
        var sT = pB + rem;
        if ((sT & 1) !== oddBase) sT += 1;
        for (var tF = sT; tF < pE; tF += str) if (tF !== pin && !blkUnion[tF]) csF.push(scIdx(tF, oF++));
        flush(csF);
      }
      return out;
    };

    D._wCache = Object.create(null);
    D._rCache = Object.create(null);
    D.getCycWheel = function (isSol, mLvl, expP, kBase, deg, nCyc, sLim) {
      var wk = (isSol ? "S:" : "C:") + mLvl + ":" + expP + ":" + sLim;
      if (D._wCache[wk]) return D._wCache[wk];
      var pk = D.getCyc24RootPack(sLim), pack = pk.data, pCnt = pk.count, wheel = [], halfJ = mLvl ? (1 << (mLvl - 1)) : 0;
      for (var ci = 0; ci < pCnt; ci++) {
        var i5 = ci * 5, p = pack[i5]; if (p % nCyc !== 1) continue;
        var inv2a = isSol ? D.modPowSafe53((p + 1) >>> 1, expP, p) : 1;
        var mB = isSol ? (kBase % p) : ((D.modPowSafe53(2, expP, p) + 2) % p), bads = new Uint32Array(deg);
        if (!mLvl) {
          var r0s = [pack[i5 + 1], p - pack[i5 + 1], pack[i5 + 2], p - pack[i5 + 2], pack[i5 + 3], p - pack[i5 + 3], pack[i5 + 4], p - pack[i5 + 4]];
          for (var u = 0; u < 8; u++) { var d0 = (isSol ? ((r0s[u] * inv2a) % p) : r0s[u]) - mB; if (d0 < 0) d0 += p; bads[u] = (d0 & 1) ? ((d0 + p) / 2) : (d0 >>> 1); }
        } else {
          var rk = mLvl + ":" + p, r = D._rCache[rk] || 0;
          if (!r) {
            var eN = (p - 1) / nCyc, g = 2;
            while (true) { r = D.modPowSafe53(g, eN, p); var y = r; for (var q = 0; q < mLvl; q++) y = (y * y) % p; var y2 = (y * y) % p, y4 = (y2 * y2) % p; if (((y4 * y4) % p - y4 + 1 + p) % p === 0) break; g++; }
            D._rCache[rk] = r;
          }
          var r2 = (r * r) % p, r4 = (r2 * r2) % p, r5 = (r * r4) % p, r7 = (r5 * r2) % p, r11 = (r7 * r4) % p, r13 = (r11 * r2) % p, r17 = (r13 * r4) % p, r19 = (r17 * r2) % p, r23 = (r19 * r4) % p;
          var s24 = (r23 * r) % p, b8 = [r, r5, r7, r11, r13, r17, r19, r23], cs = 1, wp = 0;
          for (var j = 0; j < halfJ; j++) {
            for (var k = 0; k < 8; k++) {
              var rw = (b8[k] * cs) % p, v1 = isSol ? ((rw * inv2a) % p) : rw, v2 = isSol ? ((((p - rw) % p) * inv2a) % p) : (p - rw);
              var d1 = v1 - mB; if (d1 < 0) d1 += p; var d2 = v2 - mB; if (d2 < 0) d2 += p;
              bads[wp++] = (d1 & 1) ? ((d1 + p) / 2) : (d1 >>> 1); bads[wp++] = (d2 & 1) ? ((d2 + p) / 2) : (d2 >>> 1);
            }
            cs = (cs * s24) % p;
          }
        }
        wheel.push({ p: p, bads: bads });
      }
      D._wCache[wk] = wheel;
      return wheel;
    };

    // 7. Solvers: Solinas Tower, Phase-Locked Proth (15-Groove Striped Fallback!), Classic Cyc Tower, 0-mod-64 Rim 15:8
    D.solveDyadicSolinasTower = function (bits, mLevel, sieveGear, startStep, slotFilter, laneOffset, laneStride, maxMrCap) {
      var t0 = D.nowUs();
      var mLvl = (mLevel === 6) ? 6 : ((mLevel === 4) ? 4 : 0);
      var hdrByte = (mLvl === 0) ? 0x31 : ((mLvl === 4) ? 0x34 : 0x35);
      var kBase = (mLvl === 0) ? 513 : 3;
      var deg = 8 << mLvl, halfDeg = 4 << mLvl, nCyc = 24 << mLvl;
      var kEstBits = (mLvl === 0) ? 80 : (deg * 13);
      var aExp = Math.max(2, Math.round((bits - kEstBits) / deg));
      var rawStart = Math.floor(Number(startStep) || 0);
      var sp = D.parseProbeSpec(maxMrCap, Math.max(0, rawStart), 0);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawStart < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawStart, wallMs: 0 };
      var st0 = Math.max(sp.minStep, rawStart), sFilt = Number(slotFilter) || 0;
      var lOff = laneOffset || 0, lStr = laneStride || 1, mrCap = sp.mrCap;
      var sLim = D.resolveCycSieveLimit(bits, sieveGear);
      var SEG = mrCap > 0 ? (sp.centered ? 256 : 512) : (sp.oneSeg ? 512 : ((mLvl === 6) ? 1024 : ((mLvl === 4) ? 2048 : 4096)));
      var wheel = D.getCycWheel(true, mLvl, aExp, kBase, deg, nCyc, sLim);
      var S = halfDeg * aExp, S2 = deg * aExp;
      var witnessPrimes = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
      var mrs = 0, snQueue = sp.snipers || [], snIdx = 0, didCentered = false;
      var segTop = st0, segBase = (mrCap > 0 && sp.dir === -1 && !sp.centered) ? Math.max(sp.minStep, segTop - SEG + 1) : (snQueue.length ? 0 : st0);
      var wrapsSol = 0;

      while (true) {
        var inSniper = (snIdx < snQueue.length), curSn = inSniper ? snQueue[snIdx] : null;
        if (!inSniper && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
        var curDir = inSniper ? (curSn.dir === -1 ? -1 : 1) : sp.dir;
        var curSegLen, exactLocal = -1, useRadial = false, incCenter = true;
        var snBudget = (inSniper && curSn.mrs) ? curSn.mrs : 1;
        var snWin = (inSniper && curSn.seg) ? curSn.seg : 64;
        if (inSniper) {
          if (curSn.t < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) segBase = sp.fallbackStart; continue; }
          if (curSn.bidir || curSn.centered) {
            segBase = Math.max(sp.minStep, curSn.t - (snWin >> 1)); curSegLen = snWin; exactLocal = curSn.t - segBase; useRadial = true; incCenter = !curSn.bidir;
          } else {
            curSegLen = snWin;
            if (curDir === -1) { segBase = Math.max(sp.minStep, curSn.t - (snWin - 1)); exactLocal = curSn.t - segBase; }
            else { segBase = curSn.t; exactLocal = 0; }
          }
        } else if (mrCap > 0 && sp.centered) {
          if (didCentered) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
          didCentered = true; segBase = Math.max(sp.minStep, st0 - (SEG >> 1)); curSegLen = SEG; exactLocal = st0 - segBase; useRadial = true; incCenter = true;
        } else if (mrCap > 0 && curDir === -1) {
          if (segTop < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          segBase = Math.max(sp.minStep, segTop - SEG + 1); curSegLen = segTop - segBase + 1; exactLocal = curSegLen - 1;
        } else { curSegLen = SEG; if (mrCap > 0) exactLocal = 0; }

        var curOff = inSniper ? 0 : lOff, curStr = inSniper ? 1 : lStr;
        function sieveSolWin(buf, bOrig, bLen) {
          for (var wj = 0; wj < wheel.length; wj++) {
            var rw = wheel[wj], qq = rw.p, bss = rw.bads, rSeg = bOrig === 0 ? 0 : (bOrig % qq);
            for (var bj = 0; bj < deg; bj++) {
              var bb0 = bss[bj], sI = bb0 >= rSeg ? (bb0 - rSeg) : (bb0 + qq - rSeg);
              for (var ix = sI; ix < bLen; ix += qq) buf[ix] = 1;
            }
          }
        }
        var blk = D.sieveCorridorCached("CS:" + mLvl + ":" + aExp + ":" + sLim, sieveSolWin, segBase, curSegLen, 1, 0);
        var effFiltSol = (wrapsSol >= 2 && sFilt >= 11) ? 4 : sFilt;
        var ordSol = useRadial
          ? D.buildRadialBidirIndices(blk, exactLocal, effFiltSol, 1, incCenter, null, segBase, kBase)
          : D.buildEdgeFirstIndices(blk, curOff, curStr, true, effFiltSol || 4, 1, curDir, exactLocal, null, segBase, kBase);
        var testedInSniper = 0;
        for (var oiS = 0; oiS < ordSol.length; oiS++) {
          var t = ordSol[oiS], st = segBase + t;
          if (st < sp.minStep || (!mrCap && wrapsSol < 4 && st >= 16384)) continue;
          if (sp.forbidMap && sp.forbidMap[st]) continue;
          if (sFilt === 1 && (st & 1) === 0) continue;
          if (sFilt === 2 && (st & 1) === 1) continue;
          D.checkCancel();

          var kVal = kBase + 2 * st, kZ = D.zFromNum(kVal);
          var cZ = kZ.sqr().sqr();
          for (var sqC = 0; sqC < mLvl; sqC++) cZ = cZ.sqr();
          var c2Z = cZ.sqr(), phi = c2Z.shl(S2).sub(cZ.shl(S)).add(D.Z1);
          var ctxM = D.createMontCtx(phi);

          // Discovery 58C: Stage-1 Base-2 Euler Pre-Screen in WasmALU (linear modAdd on 1-bits!)
          mrs++; testedInSniper++;
          var passed = ctxM.powSmall(2, phi.sub(D.Z1).shr(1)).eq(ctxM.oneM);
          if (passed) {
            D.checkCancel();
            var qList = D.factorSmallOddInt(kVal), radOdd = 1;
            for (var fi = 0; fi < qList.length; fi++) radOdd *= qList[fi];
            var gBase = 5;
            for (var gi = 0; gi < witnessPrimes.length; gi++) {
              var gp = witnessPrimes[gi], pm = phi.modSmall(gp);
              if (pm !== 0 && D.modPowSafe53(pm, (gp - 1) >>> 1, gp) === gp - 1) { gBase = gp; break; }
            }
            var uM = ctxM.powSmall(gBase, phi.sub(D.Z1).div(2 * radOdd));
            passed = ctxM.powMont(uM, radOdd, false).eq(ctxM.negOneM);
            if (passed) {
              for (var qi = 0; qi < qList.length; qi++) {
                D.checkCancel();
                var qf = qList[qi], wqM = ctxM.powMont(uM, 2 * Math.floor(radOdd / qf), false);
                if (wqM.eq(ctxM.oneM)) {
                  var foundAlt = false;
                  for (var altG = gBase + 2; altG <= gBase + 40; altG += 2) {
                    D.checkCancel();
                    var wqAltM = ctxM.powSmall(altG, phi.sub(D.Z1).div(qf));
                    if (!wqAltM.eq(ctxM.oneM)) {
                      if (D.gcdBig(ctxM.fromMont(wqAltM).sub(D.Z1), phi).eq(D.Z1) && ctxM.powMont(wqAltM, qf, false).eq(ctxM.oneM)) foundAlt = true;
                      break;
                    }
                  }
                  if (!foundAlt) { passed = false; break; }
                } else if (!D.gcdBig(ctxM.fromMont(wqM).sub(D.Z1), phi).eq(D.Z1)) { passed = false; break; }
              }
            }
          }
          if (passed) {
            var Y = kZ.shl(aExp); for (var sqY = 0; sqY < mLvl; sqY++) Y = Y.sqr();
            var y2 = Y.sqr(), y3 = y2.mul(Y), y4 = y2.sqr(), y5 = y4.mul(Y);
            var trA = y4.add(y2).add(D.Z1), trB = y3.add(Y), rt2 = D.pyMod(y3.add(Y).sub(y5), phi), tag16 = D.computeChiral16Tag(trA, trB);
            var wire = D.bytesToHex(new Uint8Array([(tag16 >> 8) & 0xFF, tag16 & 0xFF, hdrByte].concat(D.encodeUleb128(aExp), D.encodeUleb128(st))));
            return {
              hit: true, bits: phi.bitLength(), sector: 1, phase: "Proven_Solinas_Phi" + nCyc + "(" + kVal + "*2^" + aExp + ")",
              tStep: st, kVal: kVal, primeStr: phi.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8,
              tag16: tag16, is2D: true, coordsStr: [trA.toString(10), trB.toString(10)],
              cyclotomicYStr: Y.toString(10),
              freeSqrt2Str: rt2.toString(10), mrCalls: mrs, fastCert: false, isProven: true,
              primeTypeId: D.classifyBlkType(blk, t, 1), primeSubId: D.classifyBlkSubtype(blk, t, 1), primeType: D.PRIME_TYPE_NAMES[D.classifyBlkType(blk, t, 1)],
              stage: inSniper ? curSn.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7"),
              ringMasks: D.extractTrue6RingMasks(blk, segBase, st, sp.minStep, sieveSolWin), wallMs: D.elapsedMs(t0)
            };
          }
          if (inSniper && testedInSniper >= snBudget) break;
          if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: st, wallMs: D.elapsedMs(t0) };
        }
        if (inSniper) { snIdx++; if (snIdx >= snQueue.length) segBase = (sp.fallbackStart >= 14336) ? (1024 + ((sp.fallbackStart * 2531 + lOff * 613) % 8192)) : sp.fallbackStart; }
        else if (mrCap > 0 && sp.dir === -1 && !sp.centered) segTop = segBase - 1;
        else {
          segBase += SEG;
          if (!mrCap && wrapsSol < 4 && segBase >= 14848) {
            wrapsSol++;
            if (wrapsSol < 4) segBase = Math.max(sp.minStep, 1024 + ((segBase * 2531 + (lOff + wrapsSol * 7) * 613) % 9216));
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: segBase, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    // ★ v12.4 Unified u=1 Proth Solver with radTie (15|k, 3|k, 7|k, 11|k) inside Tight Radial/Pocket Rings:
    // Eliminates the dead 4-prime u=15 groove depletion stall (4.28x faster on multi-rung Proth climbs, 100% <=56b wires!).
    D.solveProthPrime = function (bits, startStep, slotFilter, laneOffset, laneStride, maxMrCap) {
      var t0 = D.nowUs(), nExp = Math.max(16, bits - 10), mrs = 0;
      var rawStart = Math.floor(Number(startStep) || 0);
      var sp = D.parseProbeSpec(maxMrCap, Math.max(0, rawStart), 0);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawStart < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawStart, wallMs: 0 };
      var st0 = Math.max(sp.minStep, rawStart), sFilt = Number(slotFilter) || 0;
      var lOff = laneOffset || 0, lStr = laneStride || 1, mrCap = sp.mrCap;
      var SEG = mrCap > 0 ? (sp.centered ? 256 : 512) : (sp.oneSeg ? 512 : 2048);
      var prothPrimes = bits >= 1024 ? D.getExtendedOddPrimes(bits >= 4096 ? 524288 : 262144) : D.ODD_PRIMES;
      var pkKey = "P:" + nExp + ":" + prothPrimes.length, badTbl = D._wCache[pkKey];
      if (!badTbl) {
        badTbl = new Uint32Array(prothPrimes.length * 2);
        for (var pi = 0; pi < prothPrimes.length; pi++) {
          var p = prothPrimes[pi], p2 = D.modPowSafe53(2, nExp, p);
          var rem0 = (513 * p2 + 1) % p, invStep = D.modInvNum((p2 * 2) % p, p);
          badTbl[pi * 2] = p; badTbl[pi * 2 + 1] = (((p - rem0) % p) * invStep) % p;
        }
        D._wCache[pkKey] = badTbl;
      }
      function reboundProthBase(v, salt) {
        return Math.max(sp.minStep, 128 + (((v * 2531) + (salt * 613)) % 9216));
      }
      var snQueue = sp.snipers || [], snIdx = 0, didCenteredP = false;
      var initFb = (!mrCap && sp.fallbackStart >= 14848) ? reboundProthBase(sp.fallbackStart, lOff + 1) : Math.max(sp.minStep, sp.fallbackStart);
      var segTop = st0, segBase = (mrCap > 0 && sp.dir === -1 && !sp.centered) ? Math.max(sp.minStep, segTop - SEG + 1) : (snQueue.length ? 0 : ((!mrCap && st0 >= 14848) ? reboundProthBase(st0, lOff + 1) : st0));
      var wrapsP = 0;
      while (true) {
        D.checkCancel();
        var inSniperP = (snIdx < snQueue.length), curSnP = inSniperP ? snQueue[snIdx] : null;
        if (!inSniperP && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
        var curDirP = inSniperP ? (curSnP.dir === -1 ? -1 : 1) : sp.dir;
        var curSegP, exactLocalP = 0, useRadialP = false, incCenterP = true;
        var snBudgetP = (inSniperP && curSnP.mrs) ? curSnP.mrs : 8;
        var snWinP = (inSniperP && curSnP.seg) ? curSnP.seg : 61;
        if (inSniperP) {
          if (curSnP.t < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) segBase = initFb; continue; }
          if (curSnP.bidir || curSnP.centered) {
            segBase = Math.max(sp.minStep, curSnP.t - (snWinP >> 1)); curSegP = snWinP; exactLocalP = curSnP.t - segBase; useRadialP = true; incCenterP = !curSnP.bidir;
          } else {
            curSegP = snWinP;
            if (curDirP === -1) { segBase = Math.max(sp.minStep, curSnP.t - (snWinP - 1)); exactLocalP = curSnP.t - segBase; }
            else { segBase = curSnP.t; exactLocalP = 0; }
          }
        } else if (mrCap > 0 && sp.centered) {
          if (didCenteredP) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
          didCenteredP = true; segBase = Math.max(sp.minStep, st0 - (SEG >> 1)); curSegP = SEG; exactLocalP = st0 - segBase; useRadialP = true; incCenterP = true;
        } else if (mrCap > 0 && curDirP === -1) {
          if (segTop < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          segBase = Math.max(sp.minStep, segTop - SEG + 1); curSegP = segTop - segBase + 1; exactLocalP = curSegP - 1;
        } else { curSegP = SEG; if (mrCap > 0) exactLocalP = 0; }

        var curOffP = inSniperP ? 0 : lOff, curStrP = inSniperP ? 1 : lStr;
        function sieveProthWin(buf, bOrig, bLen) {
          for (var wj = 0; wj < prothPrimes.length; wj++) {
            var qq = badTbl[wj * 2], tb = badTbl[wj * 2 + 1], rS = bOrig === 0 ? 0 : (bOrig % qq);
            for (var ix = (tb >= rS ? tb - rS : tb + qq - rS); ix < bLen; ix += qq) buf[ix] = 1;
          }
        }
        var blk = D.sieveCorridorCached("CP:" + pkKey, sieveProthWin, segBase, curSegP, 1, 0);
        var effFiltP = (wrapsP >= 2 && sFilt >= 11) ? 4 : sFilt;
        var ordPr = useRadialP
          ? D.buildRadialBidirIndices(blk, exactLocalP, effFiltP, 1, incCenterP, null, segBase, -513)
          : D.buildEdgeFirstIndices(blk, curOffP, curStrP, true, effFiltP || 4, 1, curDirP, exactLocalP, null, segBase, -513);

        var testedSnP = 0;
        for (var oiP = 0; oiP < ordPr.length; oiP++) {
          var t = ordPr[oiP], st = segBase + t;
          if (st < sp.minStep || (!mrCap && wrapsP < 3 && st >= 16380)) continue;
          if (sp.forbidMap && sp.forbidMap[st]) continue;
          if (sFilt === 1 && (st & 1) === 0) continue;
          if (sFilt === 2 && (st & 1) === 1) continue;
          D.checkCancel();
          var k = 513 + 2 * st, cand = D.zFromNum(k).shl(nExp).add(D.Z1);
          var a = 3; while (D.jacobiSym(a, cand) !== -1) a += 2;
          mrs++; testedSnP++;
          var pCtx = D.createMontCtx(cand);
          var x0M = pCtx.powSmall(a, k);
          var ch = pCtx.sqrChain(x0M, nExp - 1, nExp >= 3);
          var prothHit = ch.resM.eq(pCtx.negOneM);
          if (prothHit) {
            var tag16P = D.computeChiral16Tag(k, nExp);
            if (tag16P === 0xD501) tag16P = 0xD503;
            var wire = D.bytesToHex(new Uint8Array([(tag16P >> 8) & 0xFF, tag16P & 0xFF, 0x40].concat(D.encodeUleb128(nExp), D.encodeUleb128(st))));
            var tpP = D.classifyBlkType(blk, t, 1);
            var subP = D.classifyBlkSubtype(blk, t, 1);
            var freeRt2P = null, freeRtM1P = null, freeRtM2P = null;
            if (nExp >= 3) {
              var z8P = pCtx.fromMont(ch.prev2M), imP = pCtx.fromMont(ch.prev1M);
              if (z8P.isPos()) {
                freeRt2P = z8P.mul(cand.add(D.Z1).sub(imP)).mod(cand).toString(10);
                freeRtM1P = imP.toString(10);
                freeRtM2P = z8P.mul(imP.add(D.Z1)).mod(cand).toString(10);
              }
            }
            return {
              hit: true, bits: cand.bitLength(), sector: 1, phase: "Proth_" + k + "*2^" + nExp + "+1", tStep: st, kVal: k,
              primeStr: cand.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8, tag16: tag16P,
              is2D: true, coordsStr: [String(k), "2^" + nExp], freeSqrt2Str: freeRt2P,
              prothZeta8Roots: freeRt2P ? { rt2: freeRt2P, rtM1: freeRtM1P, rtM2: freeRtM2P } : null,
              mrCalls: mrs,
              fastCert: false, isProven: true,
              primeTypeId: tpP, primeSubId: subP, primeType: D.PRIME_TYPE_NAMES[tpP],
              grooveStepUnit: 1,
              stage: inSniperP ? curSnP.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7"),
              ringMasks: D.extractTrue6RingMasks(blk, segBase, st, sp.minStep, sieveProthWin), wallMs: D.elapsedMs(t0)
            };
          }
          if (inSniperP && testedSnP >= snBudgetP) break;
          if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: st, wallMs: D.elapsedMs(t0) };
        }
        if (inSniperP) { snIdx++; if (snIdx >= snQueue.length) segBase = initFb; }
        else if (mrCap > 0 && sp.dir === -1 && !sp.centered) segTop = segBase - 1;
        else {
          segBase += SEG;
          if (!mrCap && wrapsP < 3 && segBase >= 14848) {
            wrapsP++;
            if (wrapsP < 3) segBase = reboundProthBase(segBase, lOff + wrapsP * 7);
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: segBase, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    D.solveClassicCycTower = function (bits, mLevel, fastSpp2, sieveGear, startStep, slotFilter, laneOffset, laneStride, maxMrCap) {
      var t0 = D.nowUs();
      var mLvl = (mLevel === 6) ? 6 : ((mLevel === 4) ? 4 : 0);
      var hdrByte = (mLvl === 0) ? 0x30 : ((mLvl === 4) ? 0x32 : 0x33);
      var deg = 8 << mLvl, nCyc = 24 << mLvl;
      var xb = (mLvl === 0) ? Math.max(8, Math.round(bits / 8)) : 0;
      var aPow = (mLvl === 0) ? (xb - 1) : Math.max(4, Math.round(bits / deg));
      var wireParam = (mLvl === 0) ? xb : aPow;
      var x0 = D.zShl1(aPow).add(D.Z2);
      var kBaseCl = x0.modSmall(1155) + 1155;
      var ceilCl = (mLvl === 4 && bits < 1792) ? 1024 : 16384;
      var rawStart = Math.floor(Number(startStep) || 0);
      var sp = D.parseProbeSpec(maxMrCap, Math.max(0, rawStart), 0);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawStart < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawStart, wallMs: 0 };
      var st0 = Math.max(sp.minStep, rawStart), sFilt = Number(slotFilter) || 0;
      var lOff = laneOffset || 0, lStr = laneStride || 1, mrCap = sp.mrCap;
      var sLim = D.resolveCycSieveLimit(bits, sieveGear);
      var SEG = mrCap > 0 ? (sp.centered ? 256 : 512) : (sp.oneSeg ? 512 : ((mLvl === 4 && bits < 1792) ? 512 : ((mLvl === 6) ? 1024 : 2048)));
      var wheel = D.getCycWheel(false, mLvl, aPow, 0, deg, nCyc, sLim);
      var mrs = 0, snQueue = sp.snipers || [], snIdx = 0, didCenteredC = false;
      var segTop = st0, segBase = (mrCap > 0 && sp.dir === -1 && !sp.centered) ? Math.max(sp.minStep, segTop - SEG + 1) : (snQueue.length ? 0 : st0);
      var wrapsC = 0;

      while (true) {
        var inSniperC = (snIdx < snQueue.length), curSnC = inSniperC ? snQueue[snIdx] : null;
        if (!inSniperC && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
        var curDirC = inSniperC ? (curSnC.dir === -1 ? -1 : 1) : sp.dir;
        var curSegC, exactLocalC = -1, useRadialC = false, incCenterC = true;
        var snBudgetC = (inSniperC && curSnC.mrs) ? curSnC.mrs : 1;
        var snWinC = (inSniperC && curSnC.seg) ? curSnC.seg : 64;
        if (inSniperC) {
          if (curSnC.t < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) segBase = sp.fallbackStart; continue; }
          if (curSnC.bidir || curSnC.centered) {
            segBase = Math.max(sp.minStep, curSnC.t - (snWinC >> 1)); curSegC = snWinC; exactLocalC = curSnC.t - segBase; useRadialC = true; incCenterC = !curSnC.bidir;
          } else {
            curSegC = snWinC;
            if (curDirC === -1) { segBase = Math.max(sp.minStep, curSnC.t - (snWinC - 1)); exactLocalC = curSnC.t - segBase; }
            else { segBase = curSnC.t; exactLocalC = 0; }
          }
        } else if (mrCap > 0 && sp.centered) {
          if (didCenteredC) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
          didCenteredC = true; segBase = Math.max(sp.minStep, st0 - (SEG >> 1)); curSegC = SEG; exactLocalC = st0 - segBase; useRadialC = true; incCenterC = true;
        } else if (mrCap > 0 && curDirC === -1) {
          if (segTop < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          segBase = Math.max(sp.minStep, segTop - SEG + 1); curSegC = segTop - segBase + 1; exactLocalC = curSegC - 1;
        } else { curSegC = SEG; if (mrCap > 0) exactLocalC = 0; }

        var curOffC = inSniperC ? 0 : lOff, curStrC = inSniperC ? 1 : lStr;
        function sieveClWin(buf, bOrig, bLen) {
          for (var wj = 0; wj < wheel.length; wj++) {
            var rw = wheel[wj], qq = rw.p, bss = rw.bads, rS = bOrig === 0 ? 0 : (bOrig % qq);
            for (var bj = 0; bj < deg; bj++) { var bb0 = bss[bj]; for (var ix = (bb0 >= rS ? bb0 - rS : bb0 + qq - rS); ix < bLen; ix += qq) buf[ix] = 1; }
          }
        }
        var blk = D.sieveCorridorCached("CC:" + mLvl + ":" + aPow + ":" + sLim, sieveClWin, segBase, curSegC, 1, 0);
        var effFiltC = (wrapsC >= 3 && sFilt >= 11) ? 4 : sFilt;
        var ordCl = useRadialC
          ? D.buildRadialBidirIndices(blk, exactLocalC, effFiltC, 1, incCenterC, null, segBase, kBaseCl)
          : D.buildEdgeFirstIndices(blk, curOffC, curStrC, true, effFiltC || 4, 1, curDirC, exactLocalC, null, segBase, kBaseCl);
        var testedSnC = 0;
        for (var oiC = 0; oiC < ordCl.length; oiC++) {
          var t = ordCl[oiC], st = segBase + t;
          if (st < sp.minStep || (!mrCap && wrapsC < 3 && st >= ceilCl)) continue;
          if (sp.forbidMap && sp.forbidMap[st]) continue;
          if (sFilt === 1 && (st & 1) === 0) continue;
          if (sFilt === 2 && (st & 1) === 1) continue;
          D.checkCancel();
          var X = x0.add(st * 2), Y = X;
          for (var sqY = 0; sqY < mLvl; sqY++) Y = Y.sqr();
          var y2B = Y.sqr(), y3B = y2B.mul(Y), y4B = y2B.sqr(), y5B = y4B.mul(Y), phi = y4B.sqr().sub(y4B).add(D.Z1);
          mrs++; testedSnC++;
          if (D.certifyPrime(phi, fastSpp2)) {
            var trA = y4B.add(y2B).add(D.Z1), trB = y3B.add(Y), rt2 = D.pyMod(y3B.add(Y).sub(y5B), phi), tag16 = D.computeChiral16Tag(trA, trB);
            var wire = D.bytesToHex(new Uint8Array([(tag16 >> 8) & 0xFF, tag16 & 0xFF, hdrByte].concat(D.encodeUleb128(wireParam), D.encodeUleb128(st))));
            return {
              hit: true, bits: phi.bitLength(), sector: 1, phase: "Phi_" + nCyc + "(2^" + aPow + "+" + (2 * st + 2) + ")", tStep: st,
              primeStr: phi.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8, tag16: tag16, is2D: true,
              coordsStr: [trA.toString(10), trB.toString(10)], cyclotomicYStr: Y.toString(10), freeSqrt2Str: rt2.toString(10), mrCalls: mrs,
              fastCert: Boolean(fastSpp2),
              primeTypeId: D.classifyBlkType(blk, t, 1), primeSubId: D.classifyBlkSubtype(blk, t, 1), primeType: D.PRIME_TYPE_NAMES[D.classifyBlkType(blk, t, 1)],
              stage: inSniperC ? curSnC.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7"),
              ringMasks: D.extractTrue6RingMasks(blk, segBase, st, sp.minStep, sieveClWin), wallMs: D.elapsedMs(t0)
            };
          }
          if (inSniperC && testedSnC >= snBudgetC) break;
          if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: st, wallMs: D.elapsedMs(t0) };
        }
        if (inSniperC) { snIdx++; if (snIdx >= snQueue.length) segBase = (sp.fallbackStart >= ceilCl - 256) ? (ceilCl >> 2) : sp.fallbackStart; }
        else if (mrCap > 0 && sp.dir === -1 && !sp.centered) segTop = segBase - 1;
        else {
          segBase += SEG;
          if (!mrCap && wrapsC < 3 && segBase >= ceilCl - 256) {
            wrapsC++;
            if (wrapsC < 3) segBase = Math.max(sp.minStep, 32 + ((segBase * 2531 + (lOff + wrapsC * 7) * 193) % Math.max(256, Math.trunc((ceilCl * 3) / 5))));
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: segBase, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    D.solveRim158 = function (bits, fastSpp2, startStep, slotFilterOrOff, laneOffsetOrStr, laneStrideOrCap, optMaxMrCap) {
      var sFilt = 0, lOff = 0, lStr = 1, rawCapArg = 0;
      if (arguments.length >= 7) { sFilt = Number(slotFilterOrOff) || 0; lOff = laneOffsetOrStr || 0; lStr = laneStrideOrCap || 1; rawCapArg = optMaxMrCap; }
      else { lOff = slotFilterOrOff || 0; lStr = laneOffsetOrStr || 1; rawCapArg = laneStrideOrCap; }
      var t0 = D.nowUs(), kg = (bits >> 1) - 1;
      var bBase = D.zShl1(kg), aF = D.zShl1(kg + 1).add(D.Z1), aM = D.zShl1(kg + 1).sub(D.Z1);
      var rawD = Math.floor(Number(startStep) || 0);
      if (rawD >= 1 && (rawD & 1) === 0) rawD -= 1;
      var sp = D.parseProbeSpec(rawCapArg, Math.max(1, rawD | 1), 1);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawD < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawD, wallMs: 0 };
      var mrCap = sp.mrCap;
      function rebRimD(v, salt) {
        return (513 + (((v * 2531) + (salt * 613)) % 9216)) | 1;
      }
      var dStart = Math.max(sp.minStep, (rawD >= 1 ? (rawD | 1) : 1));
      if (!mrCap && dStart >= 14336) dStart = rebRimD(dStart, lOff + 1);
      var SEG_BASE = mrCap > 0 ? (sp.centered ? 512 : 1024) : (sp.oneSeg ? 1024 : 4096), mrs = 0;
      var snQueue = sp.snipers || [], snIdx = 0, didCenteredR = false;
      var fbD = Math.max(1, sp.fallbackStart | 1);
      if (!mrCap && fbD >= 14336) fbD = rebRimD(fbD, lOff + 3);
      var baseOrigin = dStart & ~63, fbOrigin = fbD & ~63;
      var segTopD = dStart, segOrigin = baseOrigin, wrapsR = 0;

      var rkKey = "RF:" + kg + ":" + bits, rCached = D._wCache[rkKey];
      if (!rCached) {
        var inMA = [], inFA = [];
        for (var ii = 0; ii < D.ODD_PRIMES.length; ii++) {
          var iq = D.ODD_PRIMES[ii], rem8 = iq & 7;
          if (rem8 === 1 || rem8 === 7) continue;
          var p2k = D.modPowSafe53(2, kg, iq), p2k1 = (p2k * 2) % iq;
          if (p2k1 === 1) inMA.push(iq, p2k); else if (p2k1 === iq - 1) inFA.push(iq, p2k);
        }
        var rimSrc = D.getExtendedRimSplit(bits), nSp = rimSrc.length;
        var spMA = new Uint32Array(nSp * 3), spFA = new Uint32Array(nSp * 3);
        for (var si = 0; si < nSp; si++) {
          var spP = rimSrc[si][0], spInv = rimSrc[si][1], spP2 = D.modPowSafe53(2, kg, spP);
          var amM = (spP2 * 2 - 1 + spP) % spP, rmM = amM === 0 ? 0 : ((amM * spInv) % spP), i3 = si * 3;
          spMA[i3] = spP; spMA[i3 + 1] = amM === 0 ? spP2 : ((spP2 - rmM + spP) % spP); spMA[i3 + 2] = amM === 0 ? spP2 : ((spP2 + rmM) % spP);
          var amF = (spP2 * 2 + 1) % spP, rmF = amF === 0 ? 0 : ((amF * spInv) % spP);
          spFA[i3] = spP; spFA[i3 + 1] = amF === 0 ? spP2 : ((spP2 - rmF + spP) % spP); spFA[i3 + 2] = amF === 0 ? spP2 : ((spP2 + rmF) % spP);
        }
        rCached = { inM: new Uint32Array(inMA), inF: new Uint32Array(inFA), spM: spMA, spF: spFA, n3: nSp * 3 };
        D._wCache[rkKey] = rCached;
      }
      function sieveRimRailWin(isMRail, buf, bOrig, bLen) {
        for (var ev = (bOrig & 1); ev < bLen; ev += 2) buf[ev] = 1;
        var spArr = isMRail ? rCached.spM : rCached.spF, inArr = isMRail ? rCached.inM : rCached.inF, n3 = rCached.n3;
        for (var wj = 0; wj < n3; wj += 3) {
          var qq = spArr[wj], rd1 = spArr[wj + 1], rd2 = spArr[wj + 2], rO = bOrig % qq;
          for (var x1 = (rd1 >= rO ? rd1 - rO : rd1 + qq - rO); x1 < bLen; x1 += qq) buf[x1] = 1;
          if (rd2 !== rd1) for (var y1 = (rd2 >= rO ? rd2 - rO : rd2 + qq - rO); y1 < bLen; y1 += qq) buf[y1] = 1;
        }
        for (var imj = 0; imj < inArr.length; imj += 2) {
          var qm2 = inArr[imj], dm2 = inArr[imj + 1], rOm = bOrig % qm2;
          for (var xm2 = (dm2 >= rOm ? dm2 - rOm : dm2 + qm2 - rOm); xm2 < bLen; xm2 += qm2) buf[xm2] = 1;
        }
        if (isMRail && (kg & 1) === 1 && bOrig <= 1 && 1 < bOrig + bLen) buf[1 - bOrig] = 1;
        if (!isMRail && (kg & 3) === 2 && bOrig <= 3 && 3 < bOrig + bLen) buf[3 - bOrig] = 1;
      }

      while (true) {
        var inSniperR = (snIdx < snQueue.length), curSnR = inSniperR ? snQueue[snIdx] : null;
        if (!inSniperR && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: dStart, wallMs: D.elapsedMs(t0) };
        var curDirR = inSniperR ? (curSnR.dir === -1 ? -1 : 1) : sp.dir;
        var SEG, exactLocalR = -1, curMinD = sp.minStep, curMaxD = 1e15, useRadialR = false, incCenterR = true;
        var snBudgetR = (inSniperR && curSnR.mrs) ? curSnR.mrs : 1;
        var snWinR = (inSniperR && curSnR.seg) ? curSnR.seg : 50;
        if (inSniperR) {
          var snT = Math.floor(curSnR.t); if ((snT & 1) === 0) snT += (curDirR === -1 ? -1 : 1);
          if (snT < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) { segOrigin = fbOrigin; dStart = fbD; } continue; }
          SEG = snWinR;
          if (curSnR.bidir || curSnR.centered) {
            segOrigin = Math.max(1, (snT - (snWinR >> 1)) | 1); exactLocalR = snT - segOrigin; useRadialR = true; incCenterR = !curSnR.bidir;
          } else if (curDirR === -1) { segOrigin = Math.max(1, (snT - snWinR + 2) | 1); exactLocalR = snT - segOrigin; curMaxD = snT; }
          else { segOrigin = Math.max(1, snT | 1); exactLocalR = snT - segOrigin; curMinD = snT; }
        } else if (mrCap > 0 && sp.centered) {
          if (didCenteredR) return { hit: false, mrCalls: mrs, lastStep: dStart, wallMs: D.elapsedMs(t0) };
          didCenteredR = true; SEG = SEG_BASE; segOrigin = Math.max(0, (dStart - (SEG >> 1)) & ~63); exactLocalR = dStart - segOrigin; useRadialR = true; incCenterR = true;
        } else if (mrCap > 0 && curDirR === -1) {
          if (segTopD < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          segOrigin = Math.max(0, (segTopD - SEG_BASE + 64) & ~63); SEG = Math.max(128, ((segTopD - segOrigin + 66) & ~1)); exactLocalR = segTopD - segOrigin; curMaxD = segTopD;
        } else { SEG = SEG_BASE; curMinD = dStart; if (mrCap > 0 && dStart >= segOrigin && (dStart - segOrigin) < SEG) exactLocalR = dStart - segOrigin; }

        var curOffR = inSniperR ? 0 : lOff, curStrR = inSniperR ? 1 : lStr;
        var blkM = D.sieveCorridorCached("CRM:" + rkKey, function (bf, bo, bl) { sieveRimRailWin(true, bf, bo, bl); }, segOrigin, SEG, 2, 1);
        var blkF = D.sieveCorridorCached("CRF:" + rkKey, function (bf, bo, bl) { sieveRimRailWin(false, bf, bo, bl); }, segOrigin, SEG, 2, 1);
        var blkUnion = new Uint8Array(SEG);
        var evIdx0 = (segOrigin & 1) ? 1 : 0, odIdx0 = 1 - evIdx0;
        for (var e = evIdx0; e < SEG; e += 2) blkUnion[e] = 1;
        for (var u = odIdx0; u < SEG; u += 2) if (blkM[u] && blkF[u]) blkUnion[u] = 1;
        var isTypeFiltR = (sFilt >= 11 && sFilt <= 14) || (sFilt >= 21 && sFilt <= 24);
        var rimSortFilt = (sFilt === 3 || sFilt === 5) ? sFilt : 0;
        var aqPref = D._activeAncQ;
        var inertSignR = rCached.inM.length > rCached.inF.length ? 1 : (rCached.inF.length > rCached.inM.length ? -1 : 0);
        var prefRail = (aqPref && typeof aqPref.targetSign === "number")
          ? (aqPref.targetSign === 1 ? 1 : (aqPref.targetSign === -1 ? -1 : (aqPref.rimRailSign === 1 ? -1 : (aqPref.rimRailSign === -1 ? 1 : inertSignR))))
          : ((aqPref && aqPref.rimRailSign) ? (-aqPref.rimRailSign) : inertSignR);
        var ordRim = D.buildRimRailIndices(blkM, blkF, blkUnion, curOffR, curStrR, rimSortFilt, curDirR, exactLocalR, useRadialR, incCenterR, segOrigin, prefRail);
        var testedSnR = 0;
        for (var ri = 0; ri < ordRim.length; ri++) {
          var stepIdx = ordRim[ri], d = segOrigin + stepIdx;
          if (d < curMinD || d > curMaxD || blkUnion[stepIdx] || (!mrCap && wrapsR < 6 && d >= 16384)) continue;
          if (sp.forbidMap && sp.forbidMap[d]) continue;
          var mFirstR = (prefRail === 1) ? true : ((prefRail === -1) ? false : (((stepIdx >> 1) & 1) === 0));
          if (rimSortFilt !== 3 && rimSortFilt !== 5 && !blkM[stepIdx] && !blkF[stepIdx]) {
            var tMR = D.classifyBlkType(blkM, stepIdx, 2), tFR = D.classifyBlkType(blkF, stepIdx, 2);
            var aqR = D._activeAncQ, dcIR = aqR ? (aqR.dc4Int || 0) : 0, rSgR = aqR ? (aqR.rimRailSign || 0) : 0;
            var tSgR = (aqR && typeof aqR.targetSign === "number") ? aqR.targetSign : 0;
            var cTrimM = (dcIR <= -414) ? 24 : ((dcIR >= 414) ? -16 : (tSgR === 1 ? 18 : (tSgR === -1 ? -12 : (rSgR === -1 ? 10 : (rSgR === 1 ? -6 : 0)))));
            var cTrimF = (dcIR >= 414) ? 24 : ((dcIR <= -414) ? -16 : (tSgR === -1 ? 18 : (tSgR === 1 ? -12 : (rSgR === 1 ? 10 : (rSgR === -1 ? -6 : 0)))));
            var sMR = D.scoreMoatShoreline(blkM, stepIdx, 2, tMR, segOrigin, 0) + cTrimM;
            var sFR = D.scoreMoatShoreline(blkF, stepIdx, 2, tFR, segOrigin, 0) + cTrimF;
            mFirstR = (sMR === sFR) ? (((stepIdx >> 1) & 1) === 0) : (sMR > sFR);
          }
          for (var c2 = 0; c2 < 2; c2++) {
            var isM2 = mFirstR ? (c2 === 0) : (c2 === 1), cBlk = isM2 ? blkM : blkF;
            if (cBlk[stepIdx]) continue;
            var rTypeId = D.classifyBlkType(cBlk, stepIdx, 2), rSubId = D.classifyBlkSubtype(cBlk, stepIdx, 2);
            if (isTypeFiltR && wrapsR < 3 && !D.matchesSlotTypeFilter(cBlk, stepIdx, 2, sFilt)) continue;
            var sgnNum = isM2 ? -1 : 1, gSmall = 2 * d + sgnNum;
            if (gSmall > 1) {
              var remB = (D.modPowSafe53(2, kg, gSmall) - (d % gSmall) + gSmall) % gSmall;
              if (D.gcdNum53(remB, gSmall) !== 1) continue;
            }
            var aVal = isM2 ? aM : aF, bVal = bBase.sub(d);
            if (bVal.le(D.Z0)) throw new Error("Rim cone exhausted");
            if (bVal.shl(1).ge(aVal)) continue;
            var dZ = D.zFromNum(d);
            var cand = D.zShl1(2 * kg + 1).add(dZ.add(sgnNum).shl(kg + 2)).sub(dZ.sqr().shl(1).sub(D.Z1));
            if (!cand.shr(bits - 1).eq(D.Z1)) continue;
            if (bits >= 768 && !D.gcdBig(cand, D.GUARD_SPLIT).eq(D.Z1)) continue;
            D.checkCancel();
            mrs++; testedSnR++;
            var freeRt2 = D.rimTrinomialRoot2(cand, kg, d, sgnNum, aVal, bVal);
            if (freeRt2 !== null && (fastSpp2 || D.certifyPrime(cand, false))) {
              var rimSieveCb = isM2 ? function (bf, bo, bl) { sieveRimRailWin(true, bf, bo, bl); } : function (bf, bo, bl) { sieveRimRailWin(false, bf, bo, bl); };
              var tag16 = D.computeChiral16Tag(aVal, bVal);
              var wire = D.bytesToHex(new Uint8Array([(tag16 >> 8) & 0xFF, tag16 & 0xFF, 0x20 | (isM2 ? 1 : 0)].concat(D.encodeUleb128(bits), D.encodeUleb128(d))));
              return {
                hit: true, bits: bits, sector: cand.mod8(), phase: isM2 ? "15:8_Rim_mersenne_right" : "15:8_Rim_fermat_left",
                tStep: d, primeStr: cand.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8, tag16: tag16, is2D: true,
                railIdx: isM2 ? 1 : 0, openRailMask: (!blkF[stepIdx] ? 1 : 0) | (!blkM[stepIdx] ? 2 : 0),
                coordsStr: [aVal.toString(10), bVal.toString(10)], freeSqrt2Str: freeRt2.toString(10),
                mrCalls: mrs, fastCert: Boolean(fastSpp2),
                primeTypeId: rTypeId, primeSubId: rSubId, primeType: D.PRIME_TYPE_NAMES[rTypeId],
                stage: inSniperR ? curSnR.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7"),
                ringMasks: D.extractTrue6RingMasks(cBlk, segOrigin, d, 1, rimSieveCb), wallMs: D.elapsedMs(t0)
              };
            }
            if (inSniperR && testedSnR >= snBudgetR) break;
            if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: d, wallMs: D.elapsedMs(t0) };
          }
          if (inSniperR && testedSnR >= snBudgetR) break;
        }
        if (inSniperR) { snIdx++; if (snIdx >= snQueue.length) { segOrigin = fbOrigin; dStart = fbD; } }
        else if (mrCap > 0 && sp.dir === -1 && !sp.centered) segTopD = segOrigin - 1;
        else {
          segOrigin += SEG;
          if (!mrCap && wrapsR < 6 && segOrigin >= 15360) {
            wrapsR++;
            if (wrapsR < 6) { dStart = rebRimD(segOrigin, lOff + wrapsR * 7); segOrigin = dStart & ~63; }
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: segOrigin, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    // v12.39 Rosetta L01/L05/L11 6-to-10-Rail 100%-Proven Pell-Constellation Engine (frames 0x44..0x4D)
    // Exact hardware register alignment mExp = max(4, (bits>>1)-16) guarantees cand.bitLength() <= bits across entire <16,384 (<=56b wire) corridor!
    // Primary 6 rails (1,1)+-,(3,2)+-,(7,5)+- at <1536b; unlocks all 10 rails (+(17,12)+- Pocklington & +(41,29)+- Lucas) at >=1536b or wrap>=1!
    D.solvePellL05 = function (bits, fastSpp2, startStep, slotFilterOrOff, laneOffsetOrStr, laneStrideOrCap, optMaxMrCap) {
      var sFilt = 0, lOff = 0, lStr = 1, rawCapArg = 0;
      if (arguments.length >= 7) { sFilt = Number(slotFilterOrOff) || 0; lOff = laneOffsetOrStr || 0; lStr = laneStrideOrCap || 1; rawCapArg = optMaxMrCap; }
      else { lOff = slotFilterOrOff || 0; lStr = laneOffsetOrStr || 1; rawCapArg = laneStrideOrCap; }
      var t0 = D.nowUs(), mExp = Math.max(4, (bits >> 1) - 16);
      var rawD = Math.floor(Number(startStep) || 0);
      if (rawD >= 1 && (rawD & 1) === 0) rawD += 1;
      var sp = D.parseProbeSpec(rawCapArg, Math.max(1, rawD | 1), 1);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawD < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawD, wallMs: 0 };
      var mrCap = sp.mrCap, wrapsL = sp.wrapCount || 0;
      function rebL05(v, salt) {
        var r = 595 + (((((v * 2531) + (salt * 613)) % 9216) + 9216) % 9216);
        var rem14 = ((r - 7) % 14 + 14) % 14;
        return Math.max(129, (r - rem14) | 1);
      }
      var dStart = Math.max(sp.minStep, (rawD >= 1 ? (rawD | 1) : 1));
      if (!mrCap && wrapsL < 6 && dStart >= 15872) { wrapsL++; dStart = rebL05(dStart, lOff + wrapsL * 7); }
      var SEG_BASE = mrCap > 0 ? (sp.centered ? 512 : 1024) : (sp.oneSeg ? 1024 : 4096), mrs = 0;
      var snQueue = sp.snipers || [], snIdx = 0, didCenteredL = false;
      var fbD = Math.max(1, sp.fallbackStart | 1);
      if (!mrCap && fbD >= 15872) fbD = rebL05(fbD, lOff + (wrapsL + 1) * 7);
      var baseOrigin = dStart & ~63, fbOrigin = fbD & ~63;
      var segTopD = dStart, segOrigin = baseOrigin;

      // Adaptive Split-Only Sieve + 100% Discrete Integer A1492 Remainder Caliper (p <= 8,388,608 << 94,906,265 53-bit exact ceiling!)
      var lLim = bits >= 4096 ? 2097152 : (bits >= 2560 ? 1048576 : (bits >= 1792 ? 524288 : 131072));
      var calLim = bits >= 1024 ? (lLim * 4) : 0;
      var lKey = "L05:" + mExp + ":" + lLim + ":" + calLim, lCached = D._wCache[lKey];
      if (!lCached) {
        var prevCached = mExp > 4 ? D._wCache["L05:" + (mExp - 1) + ":" + lLim + ":" + calLim] : null;
        if (prevCached) {
          // O(1) Zero-Reseed Corridor Shift (mExp - 1 -> mExp): zero sqrtModP, zero modInv, zero modPow!
          var pSp = prevCached.sp, nSpArr = new Int32Array(pSp.length);
          for (var si0 = 0; si0 < pSp.length; si0 += 3) {
            var pq = pSp[si0];
            nSpArr[si0] = pq;
            nSpArr[si0 + 1] = pSp[si0 + 1];
            nSpArr[si0 + 2] = (pSp[si0 + 2] * ((pq + 1) >> 1)) % pq;
          }
          var pCal = prevCached.cal, nCalArr = null;
          if (pCal) {
            nCalArr = new Int32Array(pCal.length);
            for (var ci0 = 0; ci0 < pCal.length; ci0 += 2) {
              var cq = pCal[ci0], c2 = pCal[ci0 + 1] * 2;
              nCalArr[ci0] = cq;
              nCalArr[ci0 + 1] = c2 >= cq ? (c2 - cq) : c2;
            }
          }
          var p2m5Fast = D.modPowSafe53(2, mExp, 5), inv5Fast = D.modPowSafe53((3 * p2m5Fast) % 5, 3, 5);
          var p2m29Fast = D.modPowSafe53(2, mExp, 29), inv29Fast = D.modPowSafe53((3 * p2m29Fast) % 29, 27, 29);
          lCached = { sp: nSpArr, cal: nCalArr, inv5: inv5Fast, inv29: inv29Fast };
          D._wCache[lKey] = lCached;
        } else {
          var maxNeedLim = calLim > lLim ? calLim : lLim;
          if (!D._l05SplitPrimes || D._l05SplitMax < maxNeedLim) {
            var rawPs = maxNeedLim > 131072 ? D.getExtendedOddPrimes(maxNeedLim) : D.ODD_PRIMES;
            var spOnly = [];
            for (var spi = 0; spi < rawPs.length; spi++) {
              var spq = rawPs[spi], spr8 = spq & 7;
              if (spr8 === 1 || spr8 === 7) spOnly.push(spq);
            }
            D._l05SplitPrimes = new Int32Array(spOnly);
            D._l05SplitMax = maxNeedLim;
          }
          if (!D._l05Rt2Map) D._l05Rt2Map = Object.create(null);
          var splitSrc = D._l05SplitPrimes, rt2Cache = D._l05Rt2Map, spArr = [], calArr = [];
          for (var ii = 0; ii < splitSrc.length; ii++) {
            var iq = splitSrc[ii];
            if (iq > maxNeedLim) break;
            if (iq <= lLim) {
              var rt2 = rt2Cache[iq];
              if (rt2 === undefined) { rt2 = D.sqrtModPNum(2, iq); rt2Cache[iq] = rt2; }
              if (rt2 === null) continue;
              var p2m = D.modPowSafe53(2, mExp, iq), den = (3 * p2m) % iq;
              var invM = D.modInvNum(den, iq);
              spArr.push(iq, rt2, invM);
            } else {
              // Discrete A1492 Caliper modulus: c_p = (3 * 2^mExp) mod p (zero sqrtModP, zero modInv, zero floats!)
              var cModP = (3 * D.modPowSafe53(2, mExp, iq)) % iq;
              calArr.push(iq, cModP);
            }
          }
          var p2m5 = D.modPowSafe53(2, mExp, 5), inv5 = D.modPowSafe53((3 * p2m5) % 5, 3, 5);
          var p2m29 = D.modPowSafe53(2, mExp, 29), inv29 = D.modPowSafe53((3 * p2m29) % 29, 27, 29);
          lCached = { sp: new Int32Array(spArr), cal: calArr.length ? new Int32Array(calArr) : null, inv5: inv5, inv29: inv29 };
          D._wCache[lKey] = lCached;
        }
      }

      var A_ARR = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41], B_ARR = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29], PS_ARR = [1, 1, -1, -1, 1, 1, -1, -1, 1, 1];
      var R_NAMES = ["(1,1)-", "(1,1)+", "(3,2)-", "(3,2)+", "(7,5)-", "(7,5)+", "(17,12)-", "(17,12)+", "(41,29)-", "(41,29)+"];

      // Pure 53-bit Exact Integer A1492 Shape Caliper: checks (3*q*2^m + a0)^2 === 2*b0^2 (mod p) before Montgomery setup
      function passesL05Caliper(qNum, ri) {
        var calA = lCached.cal;
        if (!calA) return true;
        var a0C = A_ARR[ri], twoB2 = 2 * B_ARR[ri] * B_ARR[ri];
        for (var cj = 0; cj < calA.length; cj += 2) {
          var cpP = calA[cj], uC = (calA[cj + 1] * qNum + a0C) % cpP;
          if ((uC * uC - twoB2) % cpP === 0) return false;
        }
        return true;
      }

      function sieveL05RailWin(ri, buf, bOrig, bLen) {
        var ev0 = (bOrig & 1) ? 1 : 0;
        for (var e = ev0; e < bLen; e += 2) buf[e] = 1;
        var a = A_ARR[ri], br = B_ARR[ri];
        if (ri === 4 || ri === 5) {
          var rq5 = ((((-a) % 5) + 5) * lCached.inv5) % 5, rO5 = bOrig % 5;
          var x5 = rq5 >= rO5 ? (rq5 - rO5) : (rq5 + 5 - rO5);
          for (; x5 < bLen; x5 += 5) buf[x5] = 1;
        } else if (ri >= 8) {
          var rq29 = ((((-a) % 29) + 29) * lCached.inv29) % 29, rO29 = bOrig % 29;
          var x29 = rq29 >= rO29 ? (rq29 - rO29) : (rq29 + 29 - rO29);
          for (; x29 < bLen; x29 += 29) buf[x29] = 1;
        }
        var spA = lCached.sp;
        for (var j = 0; j < spA.length; j += 3) {
          var qq = spA[j], s2 = spA[j + 1], invM = spA[j + 2], bs = (br * s2) % qq, rO = bOrig % qq;
          var r1 = ((((bs - a) % qq + qq) % qq) * invM) % qq;
          var x1 = r1 >= rO ? (r1 - rO) : (r1 + qq - rO);
          for (; x1 < bLen; x1 += qq) buf[x1] = 1;
          var r2 = ((((qq - bs - a) % qq + qq) % qq) * invM) % qq;
          if (r2 !== r1) {
            var x2 = r2 >= rO ? (r2 - rO) : (r2 + qq - rO);
            for (; x2 < bLen; x2 += qq) buf[x2] = 1;
          }
        }
      }

      function distinctOddPrimesGt3(n) {
        var out = [], x = n;
        while ((x & 1) === 0) x >>= 1;
        while (x % 3 === 0) x /= 3;
        for (var p = 5; p * p <= x; p += 2) {
          if (x % p === 0) { out.push(p); while (x % p === 0) x /= p; }
        }
        if (x > 1) out.push(x);
        return out;
      }
      // Single-base 100% deterministic proof in WasmALU Montgomery domain (zero extra conversions!)
      function proveDeterministicL05(ctxM, N, qNum, ri) {
        var qPs = distinctOddPrimesGt3(qNum), facPs = [3].concat(qPs);
        var rad = 6; for (var fi = 0; fi < qPs.length; fi++) rad *= qPs[fi];
        var radZ = D.zFromNum(rad);
        if (PS_ARR[ri] === -1) {
          var nm1 = N.sub(D.Z1), baseExp = nm1.div(radZ);
          var negOneM = ctxM.negOneM, qnr0 = 0, maxWi = Math.min(64, D.ODD_PRIMES.length);
          for (var opi = 1; opi < maxWi; opi++) {
            var gw = D.ODD_PRIMES[opi], jw = D.jacobiSym(gw, N);
            if (jw === 0) return N.eq(gw);
            if (jw === -1) { qnr0 = gw; break; }
          }
          if (!qnr0) return false;
          D.checkCancel();
          var uWinM = ctxM.powSmall(qnr0, baseExp);
          if (!ctxM.powMont(uWinM, Math.trunc(rad / 2), false).eq(negOneM)) return false;
          for (var pi = 0; pi < facPs.length; pi++) {
            D.checkCancel();
            var rr = facPs[pi], vrM = ctxM.powMont(uWinM, Math.trunc(rad / rr), false);
            if (vrM.eq(ctxM.oneM)) {
              var okR = false;
              for (var w2 = 1; w2 < maxWi; w2++) {
                var gw2 = D.ODD_PRIMES[w2];
                if (gw2 === qnr0) continue;
                var jw2 = D.jacobiSym(gw2, N);
                if (jw2 === 0) return N.eq(gw2);
                D.checkCancel();
                var u2M = ctxM.powSmall(gw2, baseExp);
                if (!ctxM.powMont(u2M, radZ, false).eq(ctxM.oneM)) return false;
                var v2M = ctxM.powMont(u2M, Math.trunc(rad / rr), false);
                if (!v2M.eq(ctxM.oneM)) {
                  if (!D.gcdBig(ctxM.fromMont(v2M).sub(D.Z1), N).eq(D.Z1)) return false;
                  okR = true;
                  break;
                }
              }
              if (!okR) return false;
            } else if (!D.gcdBig(ctxM.fromMont(vrM).sub(D.Z1), N).eq(D.Z1)) return false;
          }
          return true;
        } else {
          var np1 = N.add(D.Z1), baseExpP = np1.div(radZ), vWinM = null, p1Found = 0;
          var negTwoM = ctxM.sub(D.Z0, ctxM.twoM);
          for (var P = 3; P <= 127; P++) {
            var d0 = P * P - 4, j0 = D.jacobiSym(d0, N);
            if (j0 === 0) return N.eq(d0);
            if (j0 !== -1) continue;
            D.checkCancel();
            var vbM = ctxM.lucasVFromM(ctxM.toMont(P), baseExpP);
            var vHalfM = ctxM.lucasVFromM(vbM, Math.trunc(rad / 2));
            if (vHalfM.eq(negTwoM)) { vWinM = vbM; p1Found = P; break; }
            if (!vHalfM.eq(ctxM.twoM)) return false;
          }
          if (vWinM === null) return false;
          var delta1 = p1Found * p1Found - 4;
          for (var pj = 0; pj < facPs.length; pj++) {
            D.checkCancel();
            var r2 = facPs[pj], vr2M = ctxM.lucasVFromM(vWinM, Math.trunc(rad / r2));
            if (vr2M.eq(ctxM.twoM)) {
              var okR2 = false;
              // Fixed-discriminant Q=1 norm-1 Cayley torus trace: P_c = 2*(c^2*delta1 + 4)*(c^2*delta1 - 4)^(-1) mod N
              // Ensures P_c^2 - 4 === (8*c / (c^2*delta1 - 4))^2 * delta1 (mod N) -> (P_c^2 - 4 / N) == (delta1 / N) == -1 identically!
              for (var cT = 1; cT <= 28; cT++) {
                var c2d = cT * cT * delta1, denNum = c2d - 4;
                if (denNum <= 0) continue;
                var denZ = D.zFromNum(denNum);
                if (!D.gcdBig(denZ, N).eq(D.Z1)) return false;
                D.checkCancel();
                var pCZ = D.zFromNum(2 * (c2d + 4)).mul(D.modInv(denZ, N)).mod(N);
                var vb2M = ctxM.lucasVFromM(ctxM.toMont(pCZ), baseExpP);
                var vh2M = ctxM.lucasVFromM(vb2M, Math.trunc(rad / 2));
                if (!vh2M.eq(negTwoM) && !vh2M.eq(ctxM.twoM)) return false;
                var v2pM = ctxM.lucasVFromM(vb2M, Math.trunc(rad / r2));
                if (!v2pM.eq(ctxM.twoM)) {
                  if (!D.gcdBig(ctxM.fromMont(v2pM).add(N).sub(D.Z2).mod(N), N).eq(D.Z1)) return false;
                  okR2 = true;
                  break;
                }
              }
              if (!okR2) return false;
            } else if (!D.gcdBig(ctxM.fromMont(vr2M).add(N).sub(D.Z2).mod(N), N).eq(D.Z1)) return false;
          }
          return true;
        }
      }

      while (true) {
        var inSniperL = (snIdx < snQueue.length), curSnL = inSniperL ? snQueue[snIdx] : null;
        if (!inSniperL && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: dStart, wallMs: D.elapsedMs(t0) };
        var curDirL = inSniperL ? (curSnL.dir === -1 ? -1 : 1) : sp.dir;
        var SEG, exactLocalL = -1, curMinD = sp.minStep, curMaxD = 1e15, useRadialL = false, incCenterL = true;
        var snBudgetL = (inSniperL && curSnL.mrs) ? curSnL.mrs : 1;
        var snWinL = (inSniperL && curSnL.seg) ? curSnL.seg : 18;
        if (inSniperL) {
          var snT = Math.floor(curSnL.t); if ((snT & 1) === 0) snT += (curDirL === -1 ? -1 : 1);
          if (snT < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) { segOrigin = fbOrigin; dStart = fbD; } continue; }
          SEG = snWinL;
          if (curSnL.bidir || curSnL.centered) {
            segOrigin = Math.max(1, (snT - (snWinL >> 1)) | 1); exactLocalL = snT - segOrigin; useRadialL = true; incCenterL = !curSnL.bidir;
          } else if (curDirL === -1) { segOrigin = Math.max(1, (snT - snWinL + 2) | 1); exactLocalL = snT - segOrigin; curMaxD = snT; }
          else { segOrigin = Math.max(1, snT | 1); exactLocalL = snT - segOrigin; curMinD = snT; }
        } else if (mrCap > 0 && sp.centered) {
          if (didCenteredL) return { hit: false, mrCalls: mrs, lastStep: dStart, wallMs: D.elapsedMs(t0) };
          didCenteredL = true; SEG = SEG_BASE; segOrigin = Math.max(0, (dStart - (SEG >> 1)) & ~63); exactLocalL = dStart - segOrigin; useRadialL = true; incCenterL = true;
        } else if (mrCap > 0 && curDirL === -1) {
          if (segTopD < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          segOrigin = Math.max(0, (segTopD - SEG_BASE + 64) & ~63); SEG = Math.max(128, ((segTopD - segOrigin + 66) & ~1)); exactLocalL = segTopD - segOrigin; curMaxD = segTopD;
        } else { SEG = SEG_BASE; curMinD = dStart; if (mrCap > 0 && dStart >= segOrigin && (dStart - segOrigin) < SEG) exactLocalL = dStart - segOrigin; }

        var curOffL = inSniperL ? 0 : lOff, curStrL = inSniperL ? 1 : lStr;
        var nRailsL = (bits >= 1536 || wrapsL >= 1) ? 10 : 6;
        var blks = [];
        for (var rbi = 0; rbi < nRailsL; rbi++) {
          (function (rr) {
            blks.push(D.sieveCorridorCached("CL05:" + lKey + ":" + rr, function (bf, bo, bl) { sieveL05RailWin(rr, bf, bo, bl); }, segOrigin, SEG, 2, 1));
          })(rbi);
        }
        var blkUnionL = new Uint8Array(SEG);
        var evIdxL = (segOrigin & 1) ? 1 : 0, odIdxL = 1 - evIdxL;
        for (var el = evIdxL; el < SEG; el += 2) blkUnionL[el] = 1;
        for (var ul = odIdxL; ul < SEG; ul += 2) {
          var allBlkL = true;
          for (var ubk = 0; ubk < nRailsL; ubk++) { if (!blks[ubk][ul]) { allBlkL = false; break; } }
          if (allBlkL) blkUnionL[ul] = 1;
        }
        var isTypeFiltL = (sFilt >= 11 && sFilt <= 14) || (sFilt >= 21 && sFilt <= 24);
        var ordL = [];
        if (useRadialL && exactLocalL >= 0 && exactLocalL < SEG) {
          // v12.18/v12.24 Per-Rail Multi-Rail Best-Moat Concentric 2u Radial Scorer
          var out6 = [], maxRL = Math.max(exactLocalL, SEG - 1 - exactLocalL), pureP6 = (sFilt === 5);
          function sc6(idx, ord) {
            var bestTp = 9, bestSc = -999, openCnt = 0, aq6 = D._activeAncQ;
            for (var r6 = 0; r6 < nRailsL; r6++) {
              if (blks[r6][idx]) continue;
              if (isTypeFiltL && !D.matchesSlotTypeFilter(blks[r6], idx, 2, sFilt)) continue;
              openCnt++;
              var t6 = D.classifyBlkType(blks[r6], idx, 2);
              if (t6 < bestTp) bestTp = t6;
              var s6 = D.scoreMoatShoreline(blks[r6], idx, 2, t6, segOrigin, 5);
              if (!pureP6 && (t6 === 2 || t6 === 3)) {
                var sub6 = D.classifyBlkSubtype(blks[r6], idx, 2);
                if (sub6 === 21 || sub6 === 31) s6 += 14;
                if (aq6 && typeof aq6.targetSign === "number") {
                  if ((aq6.targetSign === 1 && t6 === 3) || (aq6.targetSign === -1 && t6 === 2)) s6 += 18;
                }
              }
              if (!pureP6 && aq6) {
                var aRail6 = typeof aq6.l05RailIdx === "number" ? aq6.l05RailIdx : -1;
                var twinR6 = (inSniperL && curSnL && curSnL.antiTwin && aRail6 >= 0) ? (aRail6 ^ 1) : -1;
                var pPol6 = (inSniperL && curSnL && typeof curSnL.prefPol === "number") ? curSnL.prefPol : -1;
                if (twinR6 >= 0) {
                  if (idx === exactLocalL && r6 === twinR6) s6 += 24;
                  else if ((r6 & 1) === (twinR6 & 1)) s6 += 8;
                } else if (pPol6 === 0 || pPol6 === 1) {
                  if ((r6 & 1) === pPol6) s6 += (idx === exactLocalL ? 16 : 10);
                } else if (idx === exactLocalL && aRail6 === r6) {
                  s6 += 20;
                }
              }
              if (s6 > bestSc) bestSc = s6;
            }
            if (!openCnt) return null;
            var qCand6 = segOrigin + idx;
            var l05Prim = ((qCand6 % 7 === 0) ? 34 : 0) + ((qCand6 % 5 === 0) ? 16 : 0) + ((qCand6 % 17 === 0) ? 18 : 0) + ((qCand6 % 23 === 0) ? 14 : 0) + ((qCand6 % 31 === 0) ? 10 : 0);
            var dP = Math.floor(Math.abs(idx - exactLocalL) / 2) * 16;
            var centerTier = (idx === exactLocalL && openCnt >= 1) ? -1 : (bestTp <= 3 ? 0 : 1);
            return { idx: idx, tier: pureP6 ? 0 : centerTier, sc: bestSc + openCnt * 8 + l05Prim - dP, ord: ord };
          }
          for (var r06 = 0, rIdx6 = 0; r06 <= maxRL; r06 = (rIdx6 === 0 ? 6 : (r06 + 4)), rIdx6++) {
            var rE6 = Math.min(maxRL, rIdx6 === 0 ? 4 : (r06 + 2)), cs6 = [], o6 = 0, fw6 = ((rIdx6 ^ ((exactLocalL >> 1) & 1)) & 1) === 1;
            if (rIdx6 === 0 && incCenterL && !blkUnionL[exactLocalL]) { var e0 = sc6(exactLocalL, o6++); if (e0) cs6.push(e0); }
            for (var d6 = (rIdx6 === 0 ? 2 : r06); d6 <= rE6; d6 += 2) {
              var pr1 = fw6 ? (exactLocalL + d6) : (exactLocalL - d6);
              var pr2 = fw6 ? (exactLocalL - d6) : (exactLocalL + d6);
              if (pr1 >= 0 && pr1 < SEG && !blkUnionL[pr1]) { var e1 = sc6(pr1, o6++); if (e1) cs6.push(e1); }
              if (pr2 >= 0 && pr2 < SEG && !blkUnionL[pr2]) { var e2 = sc6(pr2, o6++); if (e2) cs6.push(e2); }
            }
            if (!pureP6) cs6.sort(function (a, b) { return (a.tier - b.tier) || (b.sc - a.sc) || (a.ord - b.ord); });
            for (var k6 = 0; k6 < cs6.length; k6++) out6.push(cs6[k6].idx);
          }
          ordL = out6;
        } else if (sFilt === 5) {
          for (var t0L = odIdxL + curOffL * 2; t0L < SEG; t0L += curStrL * 2) if (!blkUnionL[t0L]) ordL.push(t0L);
        } else {
          for (var pB = 0; pB < SEG; pB += 64) {
            var pE = Math.min(SEG, pB + 64), pinL = [], edgL = [], innL = [];
            for (var tL = pB + odIdxL + curOffL * 2; tL < pE; tL += curStrL * 2) {
              if (blkUnionL[tL]) continue;
              var tp0L = D.classifyBlkType(blkUnionL, tL, 2);
              if (tp0L === 1) pinL.push(tL); else if (tp0L === 2 || tp0L === 3) edgL.push(tL); else innL.push(tL);
            }
            if (sFilt !== 3) {
              pinL = D.sortPocketByMoat(pinL, blkUnionL, 2, 1, segOrigin, 0);
              edgL = D.sortPocketByMoat(edgL, blkUnionL, 2, 0, segOrigin, 0);
              innL = D.sortPocketByMoat(innL, blkUnionL, 2, 4, segOrigin, 0);
            }
            for (var aL = 0; aL < pinL.length; aL++) ordL.push(pinL[aL]);
            for (var bL = 0; bL < edgL.length; bL++) ordL.push(edgL[bL]);
            for (var cL = 0; cL < innL.length; cL++) ordL.push(innL[cL]);
          }
        }
        var testedSnL = 0;
        for (var li = 0; li < ordL.length; li++) {
          var sIdx = ordL[li], qVal = segOrigin + sIdx;
          if (qVal < curMinD || qVal > curMaxD || blkUnionL[sIdx] || (!mrCap && wrapsL < 6 && qVal >= 16384)) continue;
          if (sp.forbidMap && sp.forbidMap[qVal]) continue;
          var usedMaskQ = (sp.forbidRails && sp.forbidRails[qVal]) || 0;
          var xmZ = null;
          // v12.19 Sorted 6/10-Rail Moat Order: test centered Pinpoint rails FIRST at each sIdx before extreme edge rails (-45% MRs, -27% whip-snaps)
          var rOrd6 = [];
          for (var rPre = 0; rPre < nRailsL; rPre++) {
            if (blks[rPre][sIdx] || ((usedMaskQ >> rPre) & 1)) continue;
            var tpPre = D.classifyBlkType(blks[rPre], sIdx, 2);
            var trPre = (tpPre <= 3) ? 0 : 1;
            var scPre = (sFilt === 5) ? 0 : D.scoreMoatShoreline(blks[rPre], sIdx, 2, tpPre, segOrigin, 5);
            if (sFilt !== 5 && (tpPre === 2 || tpPre === 3)) {
              var subPre = D.classifyBlkSubtype(blks[rPre], sIdx, 2);
              if (subPre === 21 || subPre === 31) scPre += 26;
              else if (subPre === 22 || subPre === 32) scPre += 12;
              var aqL = D._activeAncQ, aTpL = aqL ? Math.floor((aqL.anchorSubId || 12) / 10) : 1, dcIL = aqL ? (aqL.dc4Int || 0) : 0;
              if (aqL && typeof aqL.targetSign === "number") {
                if (aqL.targetSign === 1 && tpPre === 3) scPre += 16;
                else if (aqL.targetSign === -1 && tpPre === 2) scPre += 16;
                else if (aqL.targetSign === 0 && ((aqL.lastSign === -1 && tpPre === 2) || (aqL.lastSign === 1 && tpPre === 3))) scPre -= 14;
              } else if (Math.abs(dcIL) < 243) {
                if ((aTpL === 2 && tpPre === 3) || (aTpL === 3 && tpPre === 2)) scPre += 14;
                else if ((aTpL === 1 || aTpL === 4) && (tpPre === 2 || tpPre === 3)) scPre += 10;
              }
            }
            if (sFilt !== 5 && D._activeAncQ) {
              var aRailP = typeof D._activeAncQ.l05RailIdx === "number" ? D._activeAncQ.l05RailIdx : -1;
              var twinRP = (inSniperL && curSnL && curSnL.antiTwin && aRailP >= 0) ? (aRailP ^ 1) : -1;
              var pPolP = (inSniperL && curSnL && typeof curSnL.prefPol === "number") ? curSnL.prefPol : -1;
              if (twinRP >= 0) {
                if (useRadialL && sIdx === exactLocalL && rPre === twinRP) scPre += 26;
                else if ((rPre & 1) === (twinRP & 1)) scPre += 12;
              } else if (pPolP === 0 || pPolP === 1) {
                if ((rPre & 1) === pPolP) scPre += (useRadialL && sIdx === exactLocalL ? 18 : 12);
              } else if (useRadialL && sIdx === exactLocalL && aRailP === rPre) {
                scPre += 22;
              } else if (D._activeAncQ.rimRailSign === 1 && (rPre & 1) === 0) scPre += 8;
              else if (D._activeAncQ.rimRailSign === -1 && (rPre & 1) === 1) scPre += 8;
            }
            rOrd6.push({ r: rPre, tr: trPre, sc: scPre });
          }
          if (sFilt !== 5 && rOrd6.length > 1) rOrd6.sort(function (a, b) { return (a.tr - b.tr) || (b.sc - a.sc) || (a.r - b.r); });
          function packL05Hit(riH, aH, bH, candH, mrH, stgH) {
            var cBlkH = blks[riH], rTpH = D.classifyBlkType(cBlkH, sIdx, 2), rSbH = D.classifyBlkSubtype(cBlkH, sIdx, 2);
            var freeRt2H = (B_ARR[riH] === 1) ? aH.mod(candH) : aH.mul(D.modInv(bH, candH)).mod(candH);
            var tag16H = D.computeChiral16Tag(aH, bH), hdrH = 0x44 + riH;
            var wireH = D.bytesToHex(new Uint8Array([(tag16H >> 8) & 0xFF, tag16H & 0xFF, hdrH].concat(D.encodeUleb128(mExp), D.encodeUleb128(qVal))));
            var railCbH = (function (rr) { return function (bf, bo, bl) { sieveL05RailWin(rr, bf, bo, bl); }; })(riH);
            var openMaskH = 0;
            for (var omH = 0; omH < nRailsL; omH++) if (!blks[omH][sIdx]) openMaskH |= (1 << omH);
            return {
              hit: true, bits: candH.bitLength(), sector: candH.mod8(),
              phase: "Rosetta_L05_" + R_NAMES[riH] + (PS_ARR[riH] === -1 ? "_Pockl" : "_Lucas"),
              tStep: qVal, primeStr: candH.toString(10), wireHex: wireH, wireBits: (wireH.length >> 1) * 8, tag16: tag16H,
              is2D: true, isProven: true, fastCert: false, railIdx: riH, openRailMask: openMaskH, twinRailOpen: Boolean(!blks[riH ^ 1][sIdx]),
              coordsStr: [aH.toString(10), bH.toString(10)], freeSqrt2Str: freeRt2H.toString(10),
              mrCalls: mrH, primeTypeId: rTpH, primeSubId: rSbH, primeType: D.PRIME_TYPE_NAMES[rTpH],
              stage: stgH, ringMasks: D.extractTrue6RingMasks(cBlkH, segOrigin, qVal, 1, railCbH), wallMs: D.elapsedMs(t0)
            };
          }
          for (var rOi = 0; rOi < rOrd6.length; rOi++) {
            var ri = rOrd6[rOi].r, cBlkL = blks[ri];
            if (isTypeFiltL && wrapsL < 3 && !D.matchesSlotTypeFilter(cBlkL, sIdx, 2, sFilt)) continue;
            D.checkCancel();
            if (!passesL05Caliper(qVal, ri)) continue;
            if (!xmZ) xmZ = D.zFromNum(3 * qVal).shl(mExp);
            var aVal = xmZ.add(A_ARR[ri]), bVal = D.zFromNum(B_ARR[ri]);
            var cand = aVal.sqr().sub(bVal.sqr().shl(1));
            if (cand.le(D.Z2)) continue;
            mrs++; testedSnL++;
            var ctxM = D.createMontCtx(cand);
            if (ctxM.powSmall(2, cand.sub(D.Z1).shr(1)).eq(ctxM.oneM) && proveDeterministicL05(ctxM, cand, qVal, ri)) {
              var winStgL = inSniperL ? curSnL.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7");
              var winHitL = packL05Hit(ri, aVal, bVal, cand, mrs, winStgL);
              // 3rd-Base Wobble Multi-Rail Harvest: test up to 4 remaining open sibling rails at the same fertile qVal codon!
              if ((inSniperL || !mrCap) && sp.harvestWobble && rOi + 1 < rOrd6.length) {
                var wobRem = [];
                for (var wj = rOi + 1; wj < rOrd6.length; wj++) {
                  if (rOrd6[wj].r === (ri ^ 1)) wobRem.unshift(rOrd6[wj].r);
                  else wobRem.push(rOrd6[wj].r);
                }
                var wobCap = bits >= 3072 ? 2 : 4, wobTested = 0, wobHits = [];
                for (var wk = 0; wk < wobRem.length && wobTested < wobCap; wk++) {
                  var riW = wobRem[wk];
                  if (isTypeFiltL && wrapsL < 3 && !D.matchesSlotTypeFilter(blks[riW], sIdx, 2, sFilt)) continue;
                  D.checkCancel();
                  if (!passesL05Caliper(qVal, riW)) continue;
                  var aW = xmZ.add(A_ARR[riW]), bW = D.zFromNum(B_ARR[riW]);
                  var candW = aW.sqr().sub(bW.sqr().shl(1));
                  if (candW.le(D.Z2)) continue;
                  wobTested++;
                  var ctxMW = D.createMontCtx(candW);
                  if (ctxMW.powSmall(2, candW.sub(D.Z1).shr(1)).eq(ctxMW.oneM) && proveDeterministicL05(ctxMW, candW, qVal, riW)) {
                    wobHits.push(packL05Hit(riW, aW, bW, candW, 1, "shell2_wobble_rail(+0)"));
                  }
                }
                if (wobHits.length) winHitL.wobbleSiblings = wobHits;
              }
              return winHitL;
            }
            if (inSniperL && testedSnL >= snBudgetL) break;
            if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: qVal, wallMs: D.elapsedMs(t0) };
            if (!inSniperL && sp.oneSeg && sp.oneSegMrCap > 0 && mrs >= sp.oneSegMrCap) {
              return { hit: false, mrCalls: mrs, nextSegBase: (qVal + 2 * lStr) | 1, nextWraps: wrapsL, wallMs: D.elapsedMs(t0) };
            }
          }
          if (inSniperL && testedSnL >= snBudgetL) break;
        }
        if (inSniperL) { snIdx++; if (snIdx >= snQueue.length) { segOrigin = fbOrigin; dStart = fbD; } }
        else if (mrCap > 0 && sp.dir === -1 && !sp.centered) segTopD = segOrigin - 1;
        else {
          segOrigin += SEG;
          dStart = segOrigin | 1;
          if (!mrCap && wrapsL < 6 && segOrigin >= 15872) {
            wrapsL++;
            if (wrapsL < 6) { dStart = rebL05(segOrigin, lOff + wrapsL * 7); segOrigin = dStart & ~63; }
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: dStart, nextWraps: wrapsL, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    D.probeLadderBranch = function (eng, bits, sGear, startStep, maxMrCap, slotFilter, dir, forbidList) {
      var sf = Number(slotFilter) || 0;
      var capSpec = (typeof maxMrCap === "object" && maxMrCap !== null) ? maxMrCap : { mrCap: Number(maxMrCap) || 3, dir: (dir === -1 ? -1 : 1), forbid: forbidList || [] };
      if (eng === "sec4d_5") return D.solveSector4D(bits, 5, true, startStep, sf, 0, 1, capSpec);
      if (eng === "sec4d_3") return D.solveSector4D(bits, 3, true, startStep, sf, 0, 1, capSpec);
      if (eng === "cyc120_solinas") return D.solvePhi120Pentadecet(bits, true, sGear, startStep, sf, 0, 1, capSpec);
      if (eng === "cyc40_solinas") return D.solvePhi40SilverGolden(bits, true, sGear, startStep, sf, 0, 1, capSpec);
      if (eng === "rev_ba3") return D.solveReverseBa3Solinas(bits, false, sGear, startStep, sf, 0, 1, capSpec);
      if (eng === "cyc24_solinas") return D.solveDyadicSolinasTower(bits, 0, sGear, startStep, sf, 0, 1, capSpec);
      if (eng === "cyc384_solinas") return D.solveDyadicSolinasTower(bits, 4, sGear, startStep, sf, 0, 1, capSpec);
      if (eng === "cyc384") return D.solveClassicCycTower(bits, 4, true, sGear, startStep, sf, 0, 1, capSpec);
      if (eng === "cyc24") return D.solveClassicCycTower(bits, 0, true, sGear, startStep, sf, 0, 1, capSpec);
      if (eng === "proth") return D.solveProthPrime(bits, startStep, sf, 0, 1, capSpec);
      if (eng === "rim_both") return D.solveRim158(bits, true, startStep, sf, 0, 1, capSpec);
      if (eng === "pell_l05") return D.solvePellL05(bits, false, startStep, sf, 0, 1, capSpec);
      return D.solveDyadicSolinasTower(bits, 0, sGear, startStep, sf, 0, 1, capSpec);
    };

    var QR17_TBL = new Uint8Array([0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 1]);
    var QR19_TBL = new Uint8Array([0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 1, 1, 0]);
    D.getSec4DWheel = function (bits, secId, sLim) {
      var hb = bits >> 1, odd = (bits & 1) === 1, cPos = { 7: 2, 1: 8, 3: 38, 5: 68 }[secId] || 68;
      var wk = "S4D:" + hb + ":" + (odd ? 1 : 0) + ":" + secId + ":" + sLim;
      if (D._wCache[wk]) return D._wCache[wk];
      var xLock = D.spinLockAxial(D.beamBaseX(hb, odd, 0));
      var odds = sLim > 131072 ? D.getExtendedOddPrimes(sLim) : D.ODD_PRIMES;
      var arr = [];
      for (var i = 0; i < odds.length; i++) {
        var q = odds[i]; if (q <= 73) continue;
        var rt = null;
        if (secId === 5) {
          if (!QR17_TBL[q % 17]) continue;
          rt = ((q & 3) === 3) ? ((2 * D.modPowSafe53(17, (q + 1) >>> 2, q)) % q) : D.sqrtModPNum(68, q);
        } else if (secId === 3) {
          var r8q = q & 7, l2 = (r8q === 1 || r8q === 7) ? 1 : -1;
          var l19 = ((q & 3) === 3 ? -1 : 1) * (QR19_TBL[q % 19] ? 1 : -1);
          if (l2 * l19 !== 1) continue;
          rt = ((q & 3) === 3) ? D.modPowSafe53(38 % q, (q + 1) >>> 2, q) : D.sqrtModPNum(38, q);
        } else {
          rt = D.sqrtModPNum(cPos, q);
        }
        if (rt !== null) {
          var invP = D.modInvNum(D.TOTAL_P_DRUM.modSmall(q), q), xm = xLock.modSmall(q);
          var f1 = (((rt - xm + q) % q) * invP) % q, f2 = (((q - rt - xm + q) % q) * invP) % q;
          arr.push(q, f1, f2, f1 ? (q - f1) : 0, f2 ? (q - f2) : 0);
        }
      }
      var obj = { xLock: xLock, data: new Uint32Array(arr), n5: arr.length };
      D._wCache[wk] = obj;
      return obj;
    };

    D.solveSector4D = function (bits, secId, fastSpp2, startStep, slotFilterOrStride, laneOffset, laneStride, optMaxMrCap) {
      var t0 = D.nowUs();
      var isStripedCall = (arguments.length >= 7);
      var sFilt = isStripedCall ? (Number(slotFilterOrStride) || 0) : 4;
      var lOff = isStripedCall ? (laneOffset || 0) : 0;
      var lStr = isStripedCall ? (laneStride || 1) : (slotFilterOrStride || 1);
      var rawCapArg = isStripedCall ? optMaxMrCap : 0;

      var meta = { 7: [0, 1, 0, -2], 1: [0, 2, 0, -8], 3: [6, 6, 1, -38], 5: [0, 5, 3, -68] }[secId];
      var sLim = bits >= 4096 ? 1048576 : (bits >= 2048 ? 524288 : 262144);
      var wObj = D.getSec4DWheel(bits, secId, sLim), xLock = wObj.xLock, wData = wObj.data, n5 = wObj.n5;
      var rawStart = Math.max(0, Math.floor(Number(startStep) || 0));
      var sp = D.parseProbeSpec(rawCapArg, rawStart, 0);
      D._activeAncQ = sp.ancQ;
      if (sp.mrCap > 0 && sp.dir === -1 && rawStart < sp.minStep) return { hit: false, outOfBounds: true, mrCalls: 0, lastStep: rawStart, wallMs: 0 };
      var mrCap = sp.mrCap, st0 = Math.max(sp.minStep, rawStart);
      var SEG_BASE = mrCap > 0 ? (sp.centered ? 256 : 512) : (sp.oneSeg ? 512 : 2048), mrs = 0;
      var snQueue = sp.snipers || [], snIdx = 0, didCentered = false;
      var segTop = st0, segBase = (mrCap > 0 && sp.dir === -1 && !sp.centered) ? Math.max(sp.minStep, segTop - SEG_BASE + 1) : (snQueue.length ? 0 : st0);
      var wraps4D = 0;
      var prefPh = (sp.ancQ && typeof sp.ancQ.rimRailSign === "number") ? (sp.ancQ.rimRailSign === -1 ? 1 : 0) : 0;

      function sieve4DRailWin(isRev, buf, bOrig, bLen) {
        if (isRev && bOrig === 0 && bLen > 0) buf[0] = 1;
        for (var j = 0; j < n5; j += 5) {
          var qq = wData[j], b1 = isRev ? wData[j + 3] : wData[j + 1], b2 = isRev ? wData[j + 4] : wData[j + 2];
          var rO = bOrig === 0 ? 0 : (bOrig % qq);
          for (var x1 = (b1 >= rO ? b1 - rO : b1 + qq - rO); x1 < bLen; x1 += qq) buf[x1] = 1;
          if (b2 !== b1) for (var x2 = (b2 >= rO ? b2 - rO : b2 + qq - rO); x2 < bLen; x2 += qq) buf[x2] = 1;
        }
      }

      while (true) {
        var inSniper = (snIdx < snQueue.length), curSn = inSniper ? snQueue[snIdx] : null;
        if (!inSniper && sp.sniperOnly) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
        var curDir = inSniper ? (curSn.dir === -1 ? -1 : 1) : sp.dir;
        var curSegLen, exactLocal = -1, useRadial = false, incCenter = true;
        var snBudget = (inSniper && curSn.mrs) ? curSn.mrs : 1;
        var snWin = (inSniper && curSn.seg) ? curSn.seg : 33;
        if (inSniper) {
          if (curSn.t < sp.minStep) { snIdx++; if (snIdx >= snQueue.length) segBase = sp.fallbackStart; continue; }
          if (curSn.bidir || curSn.centered) {
            segBase = Math.max(sp.minStep, curSn.t - (snWin >> 1)); curSegLen = snWin; exactLocal = curSn.t - segBase; useRadial = true; incCenter = !curSn.bidir;
          } else {
            curSegLen = snWin;
            if (curDir === -1) { segBase = Math.max(sp.minStep, curSn.t - (snWin - 1)); exactLocal = curSn.t - segBase; }
            else { segBase = curSn.t; exactLocal = 0; }
          }
        } else if (mrCap > 0 && sp.centered) {
          if (didCentered) return { hit: false, mrCalls: mrs, lastStep: st0, wallMs: D.elapsedMs(t0) };
          didCentered = true; segBase = Math.max(sp.minStep, st0 - (SEG_BASE >> 1)); curSegLen = SEG_BASE; exactLocal = st0 - segBase; useRadial = true; incCenter = true;
        } else if (mrCap > 0 && curDir === -1) {
          if (segTop < sp.minStep) return { hit: false, mrCalls: mrs, lastStep: sp.minStep, wallMs: D.elapsedMs(t0) };
          segBase = Math.max(sp.minStep, segTop - SEG_BASE + 1); curSegLen = segTop - segBase + 1; exactLocal = curSegLen - 1;
        } else { curSegLen = SEG_BASE; if (mrCap > 0) exactLocal = 0; }

        var curOff = inSniper ? 0 : lOff, curStr = inSniper ? 1 : lStr;
        var cKeyBase = "C4D:" + bits + ":" + secId + ":" + sLim;
        var blkF = D.sieveCorridorCached(cKeyBase + ":F", function (bf, bo, bl) { sieve4DRailWin(false, bf, bo, bl); }, segBase, curSegLen, 1, 0);
        var blkR = D.sieveCorridorCached(cKeyBase + ":R", function (bf, bo, bl) { sieve4DRailWin(true, bf, bo, bl); }, segBase, curSegLen, 1, 0);

        var pureProx = (sFilt === 5), useMoat = (sFilt !== 3 && !pureProx);
        var isTypeFilt = (sFilt >= 11 && sFilt <= 14) || (sFilt >= 21 && sFilt <= 24);
        var fBoost = (prefPh === 0) ? 14 : 0, rBoost = (prefPh === 1) ? 14 : 0;
        var ord4D = [];
        function sc4D(idx, ord, cRef) {
          var fO = !blkF[idx], rO = !blkR[idx];
          if (!fO && !rO) return null;
          var tF = fO ? D.classifyBlkType(blkF, idx, 1) : 9, tR = rO ? D.classifyBlkType(blkR, idx, 1) : 9, bT = tF < tR ? tF : tR;
          var sc = 0, sF = 0, sR = 0;
          if (useMoat) {
            sF = fO ? (D.scoreMoatShoreline(blkF, idx, 1, tF, segBase, 0) + fBoost) : -99;
            sR = rO ? (D.scoreMoatShoreline(blkR, idx, 1, tR, segBase, 0) + rBoost) : -99;
            var dPen = (typeof cRef === "number") ? (Math.abs(idx - cRef) * 6) : 0;
            sc = (sF > sR ? sF : sR) + ((fO && rO) ? 24 : 0) - dPen;
          }
          var tier = pureProx ? 0 : ((fO && rO) ? (bT <= 3 ? 0 : 1) : (bT <= 3 ? 2 : 3));
          return { idx: idx, tier: tier, sc: sc, ord: ord, fFirst: (sF >= sR) };
        }

        if (useRadial && exactLocal >= 0 && exactLocal < curSegLen) {
          var maxR = Math.max(exactLocal, curSegLen - 1 - exactLocal);
          for (var r0 = 0; r0 <= maxR; r0 += 4) {
            var rE = Math.min(maxR, r0 + 3), cs = [], oC = 0;
            for (var d = r0; d <= rE; d++) {
              if (d === 0) {
                if (incCenter) { var e0 = sc4D(exactLocal, oC++, exactLocal); if (e0) cs.push(e0); }
              } else {
                if (exactLocal - d >= 0) { var e1 = sc4D(exactLocal - d, oC++, exactLocal); if (e1) cs.push(e1); }
                if (exactLocal + d < curSegLen) { var e2 = sc4D(exactLocal + d, oC++, exactLocal); if (e2) cs.push(e2); }
              }
            }
            if (!pureProx) cs.sort(function (a, b) { return (a.tier - b.tier) || (b.sc - a.sc) || (a.ord - b.ord); });
            for (var ci = 0; ci < cs.length; ci++) ord4D.push(cs[ci]);
          }
        } else {
          for (var pB = 0; pB < curSegLen; pB += 32) {
            var pE = Math.min(curSegLen, pB + 32), csP = [], oP = 0;
            var startI = pB + ((curOff - (pB % curStr) + curStr) % curStr);
            for (var t = startI; t < pE; t += curStr) {
              var ep = sc4D(t, oP++);
              if (ep) csP.push(ep);
            }
            if (!pureProx) csP.sort(function (a, b) { return (a.tier - b.tier) || (b.sc - a.sc) || (a.ord - b.ord); });
            for (var cj = 0; cj < csP.length; cj++) ord4D.push(csP[cj]);
          }
        }

        var testedInSn = 0;
        for (var oi = 0; oi < ord4D.length; oi++) {
          var item = ord4D[oi], idxL = item.idx, ts = segBase + idxL;
          if (ts < sp.minStep || (!mrCap && wraps4D < 4 && ts >= 16384)) continue;
          if (sp.forbidMap && sp.forbidMap[ts]) continue;
          for (var c2 = 0; c2 < 2; c2++) {
            var ph = item.fFirst ? c2 : (1 - c2);
            var cBlk = (ph === 0) ? blkF : blkR;
            if (cBlk[idxL]) continue;
            if (isTypeFilt && wraps4D < 2 && !D.matchesSlotTypeFilter(cBlk, idxL, 1, sFilt)) continue;
            var stepD4 = D.TOTAL_P_DRUM.mulSmall(ts);
            var xh = (ph === 0) ? xLock.add(stepD4) : xLock.sub(stepD4);
            if (xh.le(D.Z0)) continue;
            var cand = xh.sqr().add(meta[3]), cBits = cand.bitLength();
            if (cBits !== bits) {
              if (mrCap > 0 && ph === 0 && cBits > bits) return { hit: false, mrCalls: mrs, lastStep: ts, wallMs: D.elapsedMs(t0) };
              continue;
            }
            D.checkCancel();
            mrs++; testedInSn++;
            if (D.certifyPrime(cand, fastSpp2)) {
              var mix = (((ph << 2) | ((secId >> 1) & 3)) * 0x9E37) & 0xFFFF;
              var tag16 = (D.computeChiral16Tag(xh, D.Z1) ^ mix) & 0xFFFF;
              var wire = D.bytesToHex(D.packDescriptor(ph, secId, false, bits, ts, tag16));
              var tp4 = D.classifyBlkType(cBlk, idxL, 1), sub4 = D.classifyBlkSubtype(cBlk, idxL, 1);
              var railCb = (ph === 0) ? function (bf, bo, bl) { sieve4DRailWin(false, bf, bo, bl); } : function (bf, bo, bl) { sieve4DRailWin(true, bf, bo, bl); };
              return {
                hit: true, bits: bits, sector: secId, phase: "Sec" + secId + "_" + D.PHASE_LABELS[ph],
                tStep: ts, primeStr: cand.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8,
                tag16: tag16, is2D: false, railIdx: ph, openRailMask: (!blkF[idxL] ? 1 : 0) | (!blkR[idxL] ? 2 : 0),
                coordsStr: [xh.toString(10), String(meta[0]), String(meta[1]), String(meta[2])],
                freeSqrt2Str: null, mrCalls: mrs, fastCert: Boolean(fastSpp2),
                primeTypeId: tp4, primeSubId: sub4, primeType: D.PRIME_TYPE_NAMES[tp4],
                stage: inSniper ? curSn.label : (snQueue.length ? "shell3_coherent_striped7" : "stage2_striped7"),
                ringMasks: D.extractTrue6RingMasks(cBlk, segBase, ts, 0, railCb), wallMs: D.elapsedMs(t0)
              };
            }
            if (inSniper && testedInSn >= snBudget) break;
            if (mrCap > 0 && mrs >= mrCap) return { hit: false, mrCalls: mrs, lastStep: ts, wallMs: D.elapsedMs(t0) };
          }
          if (inSniper && testedInSn >= snBudget) break;
        }
        if (inSniper) { snIdx++; if (snIdx >= snQueue.length) segBase = (sp.fallbackStart >= 14336) ? (512 + ((sp.fallbackStart * 2531 + lOff * 613) % 8192)) : sp.fallbackStart; }
        else if (mrCap > 0 && sp.dir === -1 && !sp.centered) segTop = segBase - 1;
        else {
          segBase += curSegLen;
          if (!mrCap && wraps4D < 4 && segBase >= 14848) {
            wraps4D++;
            if (wraps4D < 4) segBase = Math.max(sp.minStep, 512 + ((segBase * 2531 + (lOff + wraps4D * 7) * 613) % 9216));
          }
          if (sp.oneSeg) return { hit: false, mrCalls: mrs, nextSegBase: segBase, wallMs: D.elapsedMs(t0) };
        }
      }
    };

    D.solveKeystone = function (bits, bankId, fastSpp2, startStep) {
      var t0 = D.nowUs(), xb = D.beamBaseX(bits >> 1, (bits & 1) === 1, 0), pgKs = bits >= 768 ? D.GUARD_SPLIT : D.Z1;
      var sStep = Math.max(0, Math.floor(Number(startStep) || 0)), sRev = Math.floor(sStep / 16);
      var ksList = D.ALL_8_KEYSTONES.filter(function (_, idx) { return (idx % 2) === (bankId || 0); });
      var states = ksList.map(function (ks) {
        var pin = D.spinPinKeystone(xb, ks[1], ks[3]), gs = [];
        for (var i = 0; i < D.SPLIT_16K.length; i++) {
          var p = D.SPLIT_16K[i][0]; if (p <= 73) continue;
          var rt2 = D.sqrtModPNum(2, p), wm = 16 % p, xm = pin.xp.modSmall(p);
          var invPk = (D.modInvNum(D.TOTAL_P_DRUM.modSmall(p), p) * D.modInvNum(ks[1] % p, p)) % p;
          var i1 = (((rt2 - xm + p) % p) * invPk) % p, i2 = (((p - rt2 - xm + p) % p) * invPk) % p, jmp = ((sRev % p) * wm) % p;
          gs.push([p, wm, (i1 + wm - jmp + p) % p, (i2 + wm - jmp + p) % p, (((i1 ? p - i1 : 0) + wm - jmp + p) % p), (((i2 ? p - i2 : 0) + wm - jmp + p) % p)]);
        }
        return { globK: ks[0], qLow: ks[1], trLow: ks[2], xp: pin.xp, stK: pin.stK, gs: gs };
      });
      var pll16 = D.PLL_64.filter(function (x) { return x < 16; }), rev = sRev, mrs = 0;
      while (true) {
        var tBase = rev * 16;
        for (var li = states.length - 1; li >= 0; li--) {
          var st = states[li], rf = 0xFFFF, rr = 0xFFFF;
          for (var gi = 0; gi < st.gs.length; gi++) {
            var g = st.gs[gi], p = g[0], wm = g[1];
            g[2] = g[2] < wm ? g[2] + p - wm : g[2] - wm; g[3] = g[3] < wm ? g[3] + p - wm : g[3] - wm;
            g[4] = g[4] < wm ? g[4] + p - wm : g[4] - wm; g[5] = g[5] < wm ? g[5] + p - wm : g[5] - wm;
            if (g[2] < 16) rf &= ~(1 << g[2]); if (g[3] < 16) rf &= ~(1 << g[3]);
            if (g[4] < 16) rr &= ~(1 << g[4]); if (g[5] < 16) rr &= ~(1 << g[5]);
          }
          if (rev === 0) rr &= ~1;
          var u = rf | rr; if (!u) continue;
          var rawKs = [];
          for (var pi2 = 0; pi2 < pll16.length; pi2++) {
            var idx = pll16[pi2], ts = tBase + idx; if (ts < sStep) continue;
            var bt = 1 << idx; if (!(u & bt)) continue;
            for (var isR = 0; isR < 2; isR++) {
              if (!((isR === 0 ? rf : rr) & bt)) continue;
              var stepKs = st.stK.mulSmall(ts);
              var xt = isR ? st.xp.sub(stepKs) : st.xp.add(stepKs);
              var dm = D.divmodZ2([xt, D.Z1], st.trLow), qn = D.normZ2(dm[0]).abs();
              if (qn.gt(D.Z2) && qn.isOdd()) rawKs.push({ cand: qn, ts: ts, isR: isR, q0: dm[0][0], q1: dm[0][1] });
            }
          }
          var surv = D.fractalProdRemFilter(rawKs, pgKs);
          for (var ki = 0; ki < surv.length; ki++) {
            D.checkCancel();
            var kIt = surv[ki]; mrs++;
            if (D.certifyPrime(kIt.cand, fastSpp2)) {
              var trQ = D.reduceToTrack(kIt.q0, kIt.q1), tag16 = D.computeChiral16Tag(trQ[0], trQ[1]);
              var wire = D.bytesToHex(D.packDescriptor(st.globK, kIt.isR, true, bits, kIt.ts, tag16));
              return {
                hit: true, bits: kIt.cand.bitLength(), sector: kIt.cand.mod8(), phase: "Keystone_" + st.qLow + "_" + (kIt.isR ? "Rev" : "Fwd"),
                tStep: kIt.ts, primeStr: kIt.cand.toString(10), wireHex: wire, wireBits: (wire.length >> 1) * 8,
                tag16: tag16, is2D: true, coordsStr: [trQ[0].toString(10), trQ[1].toString(10)],
                freeSqrt2Str: trQ[0].mul(D.modInv(trQ[1], kIt.cand)).mod(kIt.cand).toString(10),
                mrCalls: mrs, fastCert: Boolean(fastSpp2), wallMs: D.elapsedMs(t0)
              };
            }
          }
        }
        rev++;
      }
    };

    // v12.24 Fast On-Demand 3D Orbital Scope Reconstructor (Union R-5..R, Multi-Rail Constellation & Galois Spiral Steps for ANY wire 0x20..0x4D!)
    D.reconstructScopeMasks = function (wireHex) {
      if (!wireHex) return null;
      var raw = D.hexToBytes(String(wireHex).replace(/^0x/i, ""));
      if (!raw || raw.length < 5 || (raw[0] === 0x03 && raw[raw.length - 1] === 0x9E)) return null;
      function decU(pos) {
        var p = pos, v = 0, m = 1;
        while (p < raw.length) { var b = raw[p++]; v += (b & 0x7F) * m; if ((b & 0x80) === 0) return [v, p]; m *= 128; }
        return [v, p];
      }
      var hdr = raw[2], u1 = decU(3), p1 = u1[0], u2 = decU(u1[1]), st = u2[0];
      var curR = Math.floor(st / 64), origin6 = (curR - 5) * 64, end6 = origin6 + 384;
      function masksFromBuf(buf, bOrig, minSt) {
        var out = new Array(6);
        for (var rn = 0; rn < 6; rn++) {
          var rOrig = origin6 + rn * 64, lo = 0, hi = 0;
          for (var s = 0; s < 64; s++) {
            var g = rOrig + s;
            if (g < minSt) continue;
            var ix = g - bOrig;
            if (ix >= 0 && ix < buf.length && buf[ix] === 0) {
              if (s < 32) lo = (lo | (1 << s)) >>> 0;
              else hi = (hi | (1 << (s - 32))) >>> 0;
            }
          }
          out[rn] = D.u64ToHex16(lo, hi);
        }
        return out;
      }
      function singleOrbitHex(buf, bOrig, orbIdx, minSt) {
        var rOrig = orbIdx * 64, lo = 0, hi = 0;
        for (var s = 0; s < 64; s++) {
          var g = rOrig + s;
          if (g >= minSt) {
            var ix = g - bOrig;
            if (ix >= 0 && ix < buf.length && buf[ix] === 0) {
              if (s < 32) lo = (lo | (1 << s)) >>> 0;
              else hi = (hi | (1 << (s - 32))) >>> 0;
            }
          }
        }
        return D.u64ToHex16(lo, hi);
      }
      if (hdr >= 0x44 && hdr <= 0x4D) {
        var rWin = hdr - 0x44, mExp = p1, clampL = Math.max(1, origin6), lenL = Math.max(64, end6 - clampL);
        var lLim = (D._extOdd && D._extOdd.lim >= 524288 && mExp >= 880) ? (mExp >= 2024 && D._extOdd.lim >= 2097152 ? 2097152 : (mExp >= 1264 && D._extOdd.lim >= 1048576 ? 1048576 : 524288)) : 131072;
        var lKey = "L05S:" + mExp + ":" + lLim, lc = D._wCache[lKey];
        if (!lc) {
          var prL = lLim > 131072 ? D.getExtendedOddPrimes(lLim) : D.ODD_PRIMES, spA = [];
          for (var i = 0; i < prL.length; i++) {
            var iq = prL[i], r8 = iq & 7; if (r8 !== 1 && r8 !== 7) continue;
            var rt2 = D.sqrtModPNum(2, iq); if (rt2 === null) continue;
            spA.push(iq, rt2, D.modInvNum((3 * D.modPowSafe53(2, mExp, iq)) % iq, iq));
          }
          lc = {
            sp: new Int32Array(spA),
            inv5: D.modPowSafe53((3 * D.modPowSafe53(2, mExp, 5)) % 5, 3, 5),
            inv29: D.modPowSafe53((3 * D.modPowSafe53(2, mExp, 29)) % 29, 27, 29)
          };
          D._wCache[lKey] = lc;
        }
        var AA = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41], BA = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29];
        var RN = ["(1,1)-", "(1,1)+", "(3,2)-", "(3,2)+", "(7,5)-", "(7,5)+", "(17,12)-", "(17,12)+", "(41,29)-", "(41,29)+"];
        var nR = (rWin >= 6 || mExp >= 752) ? 10 : 6, rBufs = new Array(nR), uBuf = new Uint8Array(lenL);
        uBuf.fill(1);
        for (var rr = 0; rr < nR; rr++) {
          var bf = new Uint8Array(lenL), ev0 = (clampL & 1) ? 1 : 0;
          for (var e = ev0; e < lenL; e += 2) bf[e] = 1;
          var a = AA[rr], br = BA[rr];
          if (rr === 4 || rr === 5) {
            var rq5 = ((((-a) % 5) + 5) * lc.inv5) % 5, rO5 = clampL % 5;
            for (var x5 = (rq5 >= rO5 ? rq5 - rO5 : rq5 + 5 - rO5); x5 < lenL; x5 += 5) bf[x5] = 1;
          } else if (rr >= 8) {
            var rq29 = ((((-a) % 29) + 29) * lc.inv29) % 29, rO29 = clampL % 29;
            for (var x29 = (rq29 >= rO29 ? rq29 - rO29 : rq29 + 29 - rO29); x29 < lenL; x29 += 29) bf[x29] = 1;
          }
          var sp = lc.sp;
          for (var j = 0; j < sp.length; j += 3) {
            var qq = sp[j], s2 = sp[j + 1], invM = sp[j + 2], bs = (br * s2) % qq, rO = clampL % qq;
            var r1 = ((((bs - a) % qq + qq) % qq) * invM) % qq;
            for (var x1 = (r1 >= rO ? r1 - rO : r1 + qq - rO); x1 < lenL; x1 += qq) bf[x1] = 1;
            var r2 = ((((qq - bs - a) % qq + qq) % qq) * invM) % qq;
            if (r2 !== r1) for (var x2 = (r2 >= rO ? r2 - rO : r2 + qq - rO); x2 < lenL; x2 += qq) bf[x2] = 1;
          }
          rBufs[rr] = bf;
          for (var u = 0; u < lenL; u++) if (bf[u] === 0) uBuf[u] = 0;
        }
        var ringIndices = [0, 1, 2, 3, 4, rWin < 6 ? 5 : rWin];
        var constMasks = new Array(6), constLbls = new Array(6);
        for (var ci = 0; ci < 6; ci++) {
          var rId = ringIndices[ci];
          constMasks[ci] = singleOrbitHex(rBufs[rId], clampL, curR, 1);
          constLbls[ci] = RN[rId];
        }
        return {
          winMasks: masksFromBuf(rBufs[rWin], clampL, 1),
          unionMasks: masksFromBuf(uBuf, clampL, 1),
          constellationMasks: constMasks,
          constellationLabels: constLbls,
          activeRing: rWin < 6 ? rWin : 5,
          spiralTwists: [-18, 18, 2],
          isMultiRail: true
        };
      }
      if (hdr === 0x20 || hdr === 0x21) {
        var isM = (hdr & 1) === 1, bitsR = p1, kg = (bitsR >> 1) - 1, clampR = Math.max(1, origin6), lenR = Math.max(64, end6 - clampR);
        var rkKey = "RFS:" + kg, rc = D._wCache[rkKey];
        if (!rc) {
          var inM = [], inF = [];
          for (var ii = 0; ii < D.ODD_PRIMES.length; ii++) {
            var iq2 = D.ODD_PRIMES[ii], rem8 = iq2 & 7; if (rem8 === 1 || rem8 === 7) continue;
            var p2k = D.modPowSafe53(2, kg, iq2), p2k1 = (p2k * 2) % iq2;
            if (p2k1 === 1) inM.push(iq2, p2k); else if (p2k1 === iq2 - 1) inF.push(iq2, p2k);
          }
          var rimSrc = (D._extRim && D._extRim.list) ? D._extRim.list : D.SPLIT_16K, nSp = rimSrc.length;
          var spM = new Uint32Array(nSp * 3), spF = new Uint32Array(nSp * 3);
          for (var si = 0; si < nSp; si++) {
            var spP = rimSrc[si][0], spInv = rimSrc[si][1], spP2 = D.modPowSafe53(2, kg, spP);
            var amM = (spP2 * 2 - 1 + spP) % spP, rmM = amM === 0 ? 0 : ((amM * spInv) % spP), i3 = si * 3;
            spM[i3] = spP; spM[i3 + 1] = amM === 0 ? spP2 : ((spP2 - rmM + spP) % spP); spM[i3 + 2] = amM === 0 ? spP2 : ((spP2 + rmM) % spP);
            var amF = (spP2 * 2 + 1) % spP, rmF = amF === 0 ? 0 : ((amF * spInv) % spP);
            spF[i3] = spP; spF[i3 + 1] = amF === 0 ? spP2 : ((spP2 - rmF + spP) % spP); spF[i3 + 2] = amF === 0 ? spP2 : ((spP2 + rmF) % spP);
          }
          rc = { inM: inM, inF: inF, spM: spM, spF: spF, n3: nSp * 3 };
          D._wCache[rkKey] = rc;
        }
        function svRim(mRail) {
          var bf2 = new Uint8Array(lenR);
          for (var ev = (clampR & 1); ev < lenR; ev += 2) bf2[ev] = 1;
          var spA2 = mRail ? rc.spM : rc.spF, inA2 = mRail ? rc.inM : rc.inF;
          for (var wj = 0; wj < rc.n3; wj += 3) {
            var qq2 = spA2[wj], rd1 = spA2[wj + 1], rd2 = spA2[wj + 2], rO2 = clampR % qq2;
            for (var x1 = (rd1 >= rO2 ? rd1 - rO2 : rd1 + qq2 - rO2); x1 < lenR; x1 += qq2) bf2[x1] = 1;
            if (rd2 !== rd1) for (var y1 = (rd2 >= rO2 ? rd2 - rO2 : rd2 + qq2 - rO2); y1 < lenR; y1 += qq2) bf2[y1] = 1;
          }
          for (var im = 0; im < inA2.length; im += 2) {
            var qm = inA2[im], dm = inA2[im + 1], rOm = clampR % qm;
            for (var xm = (dm >= rOm ? dm - rOm : dm + qm - rOm); xm < lenR; xm += qm) bf2[xm] = 1;
          }
          return bf2;
        }
        var bM = svRim(true), bF = svRim(false), bU = new Uint8Array(lenR);
        for (var ui = 0; ui < lenR; ui++) bU[ui] = (bM[ui] && bF[ui]) ? 1 : 0;
        var mMasks = masksFromBuf(bM, clampR, 1), fMasks = masksFromBuf(bF, clampR, 1);
        return {
          winMasks: isM ? mMasks : fMasks,
          unionMasks: masksFromBuf(bU, clampR, 1),
          constellationMasks: [fMasks[3], fMasks[4], fMasks[5], mMasks[3], mMasks[4], mMasks[5]],
          constellationLabels: ["F(R-2)", "F(R-1)", "F(R)", "M(R-2)", "M(R-1)", "M(R)"],
          activeRing: isM ? 5 : 2,
          spiralTwists: [0, 2, -2],
          isMultiRail: true
        };
      }
      if (hdr <= 0x0F && (hdr & 3) <= 1) {
        var ph4 = hdr & 3, sec4 = (((hdr >> 2) & 3) << 1) | 1, bits4 = p1;
        var clamp4 = Math.max(0, origin6), len4 = Math.max(64, end6 - clamp4);
        var w4d = D.getSec4DWheel(bits4, sec4, 131072), wd4 = w4d.data, n54 = w4d.n5;
        function sv4(isRev4) {
          var bf4 = new Uint8Array(len4);
          if (isRev4 && clamp4 === 0) bf4[0] = 1;
          for (var j4 = 0; j4 < n54; j4 += 5) {
            var q4 = wd4[j4], b14 = isRev4 ? wd4[j4 + 3] : wd4[j4 + 1], b24 = isRev4 ? wd4[j4 + 4] : wd4[j4 + 2];
            var rO4 = clamp4 === 0 ? 0 : (clamp4 % q4);
            for (var x14 = (b14 >= rO4 ? b14 - rO4 : b14 + q4 - rO4); x14 < len4; x14 += q4) bf4[x14] = 1;
            if (b24 !== b14) for (var x24 = (b24 >= rO4 ? b24 - rO4 : b24 + q4 - rO4); x24 < len4; x24 += q4) bf4[x24] = 1;
          }
          return bf4;
        }
        var bFwd = sv4(false), bRev = sv4(true), bU4 = new Uint8Array(len4);
        for (var u4 = 0; u4 < len4; u4++) bU4[u4] = (bFwd[u4] && bRev[u4]) ? 1 : 0;
        var fM4 = masksFromBuf(bFwd, clamp4, 0), rM4 = masksFromBuf(bRev, clamp4, 0);
        return {
          winMasks: ph4 === 0 ? fM4 : rM4,
          unionMasks: masksFromBuf(bU4, clamp4, 0),
          constellationMasks: [fM4[3], fM4[4], fM4[5], rM4[3], rM4[4], rM4[5]],
          constellationLabels: ["Fwd(R-2)", "Fwd(R-1)", "Fwd(R)", "Rev(R-2)", "Rev(R-1)", "Rev(R)"],
          activeRing: ph4 === 0 ? 2 : 5,
          spiralTwists: sec4 === 5 ? [19, -19, 0] : [15, -15, 0],
          isMultiRail: true
        };
      }
      if (hdr === 0x38) {
        var clamp38 = Math.max(0, origin6), len38 = Math.max(64, end6 - clamp38);
        var wh38 = D.getRevBa3Wheel(p1, 513, 4096), bf38 = new Uint8Array(len38);
        for (var w38 = 0; w38 < wh38.length; w38++) {
          var rw38 = wh38[w38], q38 = rw38.p, bss38 = rw38.bads, rS38 = clamp38 === 0 ? 0 : (clamp38 % q38);
          for (var bj38 = 0; bj38 < bss38.length; bj38++) { var bb38 = bss38[bj38]; for (var ix38 = (bb38 >= rS38 ? bb38 - rS38 : bb38 + q38 - rS38); ix38 < len38; ix38 += q38) bf38[ix38] = 1; }
        }
        var m38 = masksFromBuf(bf38, clamp38, 0);
        return {
          winMasks: m38, unionMasks: m38, constellationMasks: m38,
          constellationLabels: ["R-5", "R-4", "R-3", "R-2", "R-1", "R"],
          activeRing: 5, spiralTwists: [23, -23, 0], isMultiRail: false
        };
      }
      if (hdr === 0x37) {
        var clamp120 = Math.max(0, origin6), len120 = Math.max(64, end6 - clamp120);
        var wh120 = D.getCyc120Wheel(p1, 513, 131072), bf120 = new Uint8Array(len120);
        for (var w12 = 0; w12 < wh120.length; w12++) {
          var rw12 = wh120[w12], q12 = rw12.p, bss12 = rw12.bads, rS12 = clamp120 === 0 ? 0 : (clamp120 % q12);
          for (var bj12 = 0; bj12 < 32; bj12++) { var bb12 = bss12[bj12]; for (var ix12 = (bb12 >= rS12 ? bb12 - rS12 : bb12 + q12 - rS12); ix12 < len120; ix12 += q12) bf120[ix12] = 1; }
        }
        var m120 = masksFromBuf(bf120, clamp120, 0);
        return {
          winMasks: m120, unionMasks: m120, constellationMasks: m120,
          constellationLabels: ["R-5", "R-4", "R-3", "R-2", "R-1", "R"],
          activeRing: 5, spiralTwists: [-15, 15, 25], isMultiRail: false
        };
      }
      if (hdr === 0x36) {
        var clamp40 = Math.max(0, origin6), len40 = Math.max(64, end6 - clamp40);
        var wh40 = D.getCyc40Wheel(p1, 513, 131072), bf40 = new Uint8Array(len40);
        for (var w4 = 0; w4 < wh40.length; w4++) {
          var rw4 = wh40[w4], q40 = rw4.p, bss4 = rw4.bads, rS4 = clamp40 === 0 ? 0 : (clamp40 % q40);
          for (var bj4 = 0; bj4 < 16; bj4++) { var bb4 = bss4[bj4]; for (var ix4 = (bb4 >= rS4 ? bb4 - rS4 : bb4 + q40 - rS4); ix4 < len40; ix4 += q40) bf40[ix4] = 1; }
        }
        var m40 = masksFromBuf(bf40, clamp40, 0);
        return {
          winMasks: m40, unionMasks: m40, constellationMasks: m40,
          constellationLabels: ["R-5", "R-4", "R-3", "R-2", "R-1", "R"],
          activeRing: 5, spiralTwists: [23, -23, 0], isMultiRail: false
        };
      }
      if (hdr >= 0x30 && hdr <= 0x35) {
        var isSol = (hdr === 0x31 || hdr === 0x34 || hdr === 0x35);
        var mLvl = (hdr === 0x30 || hdr === 0x31) ? 0 : ((hdr === 0x32 || hdr === 0x34) ? 4 : 6);
        var expP = isSol ? p1 : (mLvl === 0 ? (p1 - 1) : p1);
        var deg = 8 << mLvl, nCyc = 24 << mLvl, kBase = isSol ? (mLvl === 0 ? 513 : 3) : 0;
        var clampC = Math.max(0, origin6), lenC = Math.max(64, end6 - clampC);
        var whC = D.getCycWheel(isSol, mLvl, expP, kBase, deg, nCyc, 131072), bfC = new Uint8Array(lenC);
        for (var wc = 0; wc < whC.length; wc++) {
          var rw = whC[wc], qc = rw.p, bss = rw.bads, rSc = clampC === 0 ? 0 : (clampC % qc);
          for (var bj = 0; bj < deg; bj++) { var bb = bss[bj]; for (var ix = (bb >= rSc ? bb - rSc : bb + qc - rSc); ix < lenC; ix += qc) bfC[ix] = 1; }
        }
        var cMasks = masksFromBuf(bfC, clampC, 0);
        return {
          winMasks: cMasks, unionMasks: cMasks, constellationMasks: cMasks,
          constellationLabels: ["R-5", "R-4", "R-3", "R-2", "R-1", "R"],
          activeRing: 5,
          spiralTwists: mLvl === 0 ? [9, -9, 0] : [0, 1],
          isMultiRail: false
        };
      }
      if (hdr === 0x40) {
        var nExp = p1, clampP = Math.max(0, origin6), lenP = Math.max(64, end6 - clampP), bfP = new Uint8Array(lenP);
        for (var pi = 0; pi < D.ODD_PRIMES.length; pi++) {
          var qp = D.ODD_PRIMES[pi], p2 = D.modPowSafe53(2, nExp, qp), rem0 = (513 * p2 + 1) % qp;
          var tb = (((qp - rem0) % qp) * D.modInvNum((p2 * 2) % qp, qp)) % qp, rSp = clampP === 0 ? 0 : (clampP % qp);
          for (var xp = (tb >= rSp ? tb - rSp : tb + qp - rSp); xp < lenP; xp += qp) bfP[xp] = 1;
        }
        var pMasks = masksFromBuf(bfP, clampP, 0);
        return {
          winMasks: pMasks, unionMasks: pMasks, constellationMasks: pMasks,
          constellationLabels: ["R-5", "R-4", "R-3", "R-2", "R-1", "R"],
          activeRing: 5,
          spiralTwists: [15, -15, 0],
          isMultiRail: false
        };
      }
      return null;
    };

    D.solveMersenneLL = function (P) {
      var Mp = D.zShl1(P).sub(D.Z1), s = D.zFromNum(4), total = P - 2, t0 = D.nowUs();
      for (var i = 1; i <= total; i++) {
        if ((i & 63) === 0) D.checkCancel();
        var sq = s.sqr().sub(D.Z2);
        while (sq.gt(Mp)) sq = sq.andMask(P).add(sq.shr(P));
        if (sq.eq(Mp)) sq = D.Z0;
        s = sq;
      }
      if (!s.isZero()) throw new Error("M_" + P + " is composite");
      var m3 = D.packMersenneMode3(P), kh = (P - 1) >> 1;
      return {
        hit: true, bits: P, sector: 7, phase: "Mersenne_M_" + P + "_LL_Proven", tStep: P,
        primeStr: Mp.toString(10), wireHex: m3.hex, wireBits: m3.payloadBits, tag16: 0xD502,
        is2D: true, isProven: true, fastCert: false, coordsStr: ["2^" + (kh + 1) + "-1", "2^" + kh + "-1"],
        freeSqrt2Str: "2^" + (kh + 1), mrCalls: 1, wallMs: D.elapsedMs(t0)
      };
    };
  }

  // -------------------------------------------------------------------------
  // Shared Phase-Lock Math, Galois Killers, Snipers, Pool & Gate Edge Helpers
  // -------------------------------------------------------------------------
  function killerPrimeForEngine(eng) {
    if (eng.indexOf("1536") >= 0) return 7681;
    if (eng.indexOf("384") >= 0) return 769;
    if (eng === "sec4d_5") return 83;
    if (eng === "sec4d_3") return 79;
    if (eng === "rev_ba3") return 23;
    if (eng.indexOf("120") >= 0) return 241;
    if (eng.indexOf("40") >= 0) return 41;
    if (eng.indexOf("24") >= 0) return 73;
    if (eng === "rim_both" || eng === "pell_l05") return 119;
    return 1155;
  }
  function killer3ForEngine(eng) {
    if (eng.indexOf("1536") >= 0) return 10753;
    if (eng.indexOf("384") >= 0) return 2689;
    if (eng === "sec4d_5") return 1424;
    if (eng === "sec4d_3") return 1264;
    if (eng === "rev_ba3") return 823;
    if (eng.indexOf("120") >= 0) return 601;
    if (eng.indexOf("40") >= 0) return 241;
    if (eng.indexOf("24") >= 0) return 193;
    if (eng === "pell_l05") return 952;
    if (eng === "rim_both") return 1302;
    return 1365;
  }
  function killerCompoundForEngine(eng) {
    if (eng.indexOf("1536") >= 0) return 12289;
    if (eng.indexOf("384") >= 0) return 1153;
    if (eng === "sec4d_5") return 7387;
    if (eng === "sec4d_3") return 6557;
    if (eng === "rev_ba3") return 713;
    if (eng.indexOf("120") >= 0) return 3361;
    if (eng.indexOf("40") >= 0) return 9881;
    if (eng.indexOf("24") >= 0) return 7081;
    if (eng === "pell_l05") return 2737;
    if (eng === "rim_both") return 2415;
    return 2730;
  }
  function wheelScale(eng) { return eng === "proth" ? 15 : ((eng === "rim_both" || eng === "pell_l05") ? 2 : 1); }
  function wireCeilingForEngine(eng, reqBits) {
    var rb = reqBits || 1280;
    if (eng === "cyc384" && rb < 1792) return 1024;
    return 15872;
  }
  function wireFloorForEngine(eng, reqBits) {
    if (eng === "cyc384" && (reqBits || 1280) < 1792) return 16;
    if (eng === "cyc384_solinas") return 1024;
    if (eng === "proth") return 111;
    if (eng === "rim_both" || eng === "pell_l05") return 129;
    return 128;
  }
  function snapProthGroove(rawT, minSt, ceil, use105, forbidMap) {
    var mod = use105 ? 105 : 15, half = mod >> 1;
    var err = ((rawT - 6) % mod + mod) % mod;
    var snapped = rawT + (err <= half ? -err : (mod - err));
    if (snapped < minSt) snapped += mod;
    if (ceil && snapped >= ceil) snapped -= mod;
    if (forbidMap && forbidMap[snapped]) {
      if (snapped + mod < (ceil || 1e9) && !forbidMap[snapped + mod]) snapped += mod;
      else if (snapped - mod >= minSt && !forbidMap[snapped - mod]) snapped -= mod;
    }
    return snapped;
  }
  // v12.16 Ammann-Beenker / Silver-Mean Quasicrystal Word (L->LSL, S->L x6, exact Pell-239 length) & (-1,1) Weyl Rebound
  var SILVER_MEAN_WORD = (function () {
    var w = "L";
    for (var i = 0; i < 6; i++) {
      var nw = "";
      for (var j = 0; j < w.length; j++) nw += (w.charAt(j) === "L") ? "LSL" : "L";
      w = nw;
    }
    return w;
  })();
  function isL05PocketUsed(t, fm) {
    return Boolean(fm && (fm[t] || fm[t - 2] || fm[t + 2] || fm[t - 4] || fm[t + 4]));
  }
  function snapL05Groove14(rawT, minSt, ceil, forbidMap) {
    var flr = Math.max(1, Number(minSt) || 1), hi = (ceil || 15872) - 16;
    var err = ((rawT - 7) % 14 + 14) % 14;
    var snapped = rawT + (err <= 7 ? -err : (14 - err));
    snapped |= 1;
    if (snapped < flr) snapped += 14;
    if (snapped >= hi) snapped -= 14;
    if (isL05PocketUsed(snapped, forbidMap)) {
      if (snapped + 14 < hi && !isL05PocketUsed(snapped + 14, forbidMap)) snapped += 14;
      else if (snapped - 14 >= flr && !isL05PocketUsed(snapped - 14, forbidMap)) snapped -= 14;
    }
    return snapped;
  }
  function silverLowDiscT(eng, reqBits, stepIdx) {
    var flr = wireFloorForEngine(eng, reqBits), ceil = wireCeilingForEngine(eng, reqBits);
    var span = Math.max(256, ceil - flr - 256);
    var frac = ((((stepIdx || 0) * 985 + 408) % 2378) + 2378) % 2378;
    var reb = flr + 128 + Math.floor((frac * span) / 2378);
    if (eng === "rim_both") reb |= 1;
    if (eng === "pell_l05") reb = snapL05Groove14(reb, flr, ceil, null);
    if (eng === "proth") reb = snapProthGroove(reb, flr, ceil, true, null);
    return reb;
  }
  function reboundIntoCorridor(eng, reqBits, prevT, salt) {
    return silverLowDiscT(eng, reqBits, (salt || 1));
  }
  function postSieveBoundaryKiller(eng, bits) {
    var b = bits || 1280;
    if (eng === "pell_l05") return 3948;
    if (eng === "rim_both") return 4226;
    if (eng === "proth") return 1995;
    if (eng === "cyc384" && b < 1792) return 192;
    if (eng.indexOf("1536") >= 0) return 7681;
    if (eng.indexOf("384") >= 0) return 3457;
    if (eng === "sec4d_5") return 8383;
    if (eng === "sec4d_3") return 8137;
    if (eng === "rev_ba3") return 4217;
    if (eng.indexOf("120") >= 0) return 2521;
    if (eng.indexOf("40") >= 0) return 3321;
    return 3361;
  }
  function postSieve2ForEngine(eng, bits) {
    var b = bits || 1280;
    if (eng === "pell_l05") return 3906;
    if (eng === "rim_both") return 7378;
    if (eng === "proth") return 3465;
    if (eng === "cyc384" && b < 1792) return 320;
    if (eng.indexOf("1536") >= 0) return 10753;
    if (eng === "sec4d_5") return 8989;
    if (eng === "sec4d_3") return 8549;
    if (eng === "rev_ba3") return 4271;
    if (eng.indexOf("120") >= 0) return 4201;
    if (eng.indexOf("40") >= 0) return 4801;
    return 4993;
  }
  function resolveAdaptiveWinK(rawWinK, bits) {
    var k = Number(rawWinK) || 0;
    if (k > 0) return k;
    if (bits >= 8192) return 2;
    if (bits >= 4096) return 3;
    if (bits >= 2560) return 4;
    return 3;
  }
  function scaleTimeoutForBits(baseMs, bits) {
    if (bits >= 16384) return baseMs * 14;
    if (bits >= 8192) return baseMs * 6;
    if (bits >= 4096) return Math.trunc((baseMs * 7) / 2);
    if (bits >= 2048) return baseMs * 2;
    return Math.trunc((baseMs * 7 + 2) / 5);
  }
  var _dqfFallbackRng = 2463534242;
  function cryptoRandUint() {
    var b = new Uint32Array(1);
    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
      crypto.getRandomValues(b);
      return b[0];
    }
    _dqfFallbackRng ^= (_dqfFallbackRng << 13);
    _dqfFallbackRng ^= (_dqfFallbackRng >>> 17);
    _dqfFallbackRng ^= (_dqfFallbackRng << 5);
    return _dqfFallbackRng >>> 0;
  }
  function waveThresholdsForEngine(eng, bits) {
    var u = (eng === "rim_both" || eng === "pell_l05") ? 2 : 1, w = wheelScale(eng), b = bits || 1280;
    var isC384 = (eng === "cyc384" && b < 1792);
    var k1 = isC384 ? 64 : (killerPrimeForEngine(eng) * u), k3 = isC384 ? 128 : killer3ForEngine(eng);
    var o512 = (eng === "proth") ? (256 * w) : (isC384 ? 128 : (512 * w));
    return { fineLim: k1 + 48 * u, midLim: Math.max(k3, o512) + 96 * u, k1: k1, k3: k3, o512: o512 };
  }
  function reflectCorridorDelta(t0, delta, eng, reqBits) {
    var ceil = wireCeilingForEngine(eng, reqBits), flr = wireFloorForEngine(eng, reqBits);
    if (t0 < flr && delta < 0) return -delta;
    if (t0 >= ceil && delta > 0 && (t0 - delta >= flr)) return -delta;
    if (delta > 0 && (t0 + delta >= ceil) && (t0 - delta >= flr)) return -delta;
    if (delta < 0 && (t0 + delta < flr) && (t0 - delta < ceil)) return -delta;
    return delta;
  }
  function computeCoherentWaveDelta(t0, eng, bits, prevDelta, wavePhase, ancQ, visitedMap, minSt) {
    var u = (eng === "rim_both" || eng === "pell_l05") ? 2 : 1, wt = waveThresholdsForEngine(eng, bits);
    var isC384 = (eng === "cyc384" && (bits || 1280) < 1792);
    var Q = isC384 ? 256 : (killerCompoundForEngine(eng) * u), ps1 = postSieveBoundaryKiller(eng, bits);
    var prevD = Number(prevDelta) || 0, prevMag = Math.abs(prevD), pSign = prevD < 0 ? -1 : 1;
    var aq = ancQ || { mrs: 1, drift: 0, slips: 0 };
    var slips = Number(aq.slips) || 0;
    var wPh = (typeof wavePhase === "number") ? wavePhase : (prevMag > wt.midLim ? 1 : (prevMag > wt.fineLim ? 2 : 0));
    var dlt;
    // Damped recovery: avoid +-Q ping-pong on a single shell3 miss; only turn wide after >=2 consecutive slips or natural Beat-0 turn!
    if (slips >= 2) dlt = (-pSign) * ps1;
    else if (slips === 1) dlt = pSign * wt.k3;
    else if (wPh === 1) dlt = pSign * wt.k3;
    else if (wPh === 2) dlt = pSign * wt.k1;
    else if (prevMag > 0) {
      var turnMag = Math.max(Q, ps1);
      dlt = (-pSign) * ((t0 > turnMag + 64 || pSign < 0) ? turnMag : wt.k3);
    } else dlt = -wt.k1;
    dlt = reflectCorridorDelta(t0, dlt, eng, bits);
    if (t0 + dlt < minSt) dlt = Math.abs(dlt);
    if (eng === "proth") {
      var snapped0 = snapProthGroove(t0 + dlt, minSt, wireCeilingForEngine(eng, bits), Math.abs(dlt) >= 105, visitedMap);
      dlt = snapped0 - t0;
    } else if (eng === "pell_l05") {
      var snappedL = snapL05Groove14(t0 + dlt, minSt, wireCeilingForEngine(eng, bits), visitedMap);
      dlt = snappedL - t0;
    }
    if (visitedMap && visitedMap[t0 + dlt]) {
      var alt = reflectCorridorDelta(t0, -dlt, eng, bits);
      if (t0 + alt >= minSt && !visitedMap[t0 + alt]) dlt = alt;
    }
    return dlt;
  }

  function pfdVcoTrim(intErrNow, eng, u) {
    var ie = Math.trunc(Number(intErrNow) || 0);
    if (Math.abs(ie) < 6) return 0;
    if (eng === "proth") return Math.max(-4, Math.min(4, -Math.trunc(ie / 12))) * 15;
    return Math.max(-4, Math.min(4, -Math.trunc(ie / 4))) * (u || 1);
  }

  function modInvSmall53(a, m) {
    var t = 0, newT = 1, r = m, newR = ((a % m) + m) % m;
    while (newR !== 0) {
      var q = Math.trunc(r / newR);
      var tmpT = t - q * newT; t = newT; newT = tmpT;
      var tmpR = r - q * newR; r = newR; newR = tmpR;
    }
    return r > 1 ? 0 : (t < 0 ? t + m : t);
  }

  // Antiparallel 2-Strand DNA Duplex + CNT K+/K- Dirac Valley Pinch (5'->3' strandLHist x 3'->5' strandRHist)
  function computeDnaDuplexPinches(eng, bits, anchorT, ancQ, minSt, engCeil, forbidMap, maxTeeth) {
    if (!ancQ) return [];
    var isC120 = (eng === "cyc120_solinas"), isC40 = (eng === "cyc40_solinas");
    var isC24 = (eng === "cyc24_solinas" || eng === "cyc24"), isBa3 = (eng === "rev_ba3"), isL05P = (eng === "pell_l05");
    if (!isC120 && !isC40 && !isC24 && !isBa3 && !isL05P) return [];
    var rec = Array.isArray(ancQ.recentPrimes) ? ancQ.recentPrimes : [];
    var cL = [], cR = [];
    function pushHeadUnique(arr, val) {
      if (typeof val !== "number") return;
      var ix = arr.indexOf(val);
      if (ix >= 0) arr.splice(ix, 1);
      arr.unshift(val);
    }
    var rawL = Array.isArray(ancQ.strandLHist) ? ancQ.strandLHist : [];
    var rawR = Array.isArray(ancQ.strandRHist) ? ancQ.strandRHist : [];
    for (var iL = 0; iL < rawL.length; iL++) if (cL.indexOf(rawL[iL]) < 0) cL.push(rawL[iL]);
    for (var iR = 0; iR < rawR.length; iR++) if (cR.indexOf(rawR[iR]) < 0) cR.push(rawR[iR]);
    if (typeof ancQ.strandL === "number") pushHeadUnique(cL, ancQ.strandL);
    if (typeof ancQ.strandR === "number") pushHeadUnique(cR, ancQ.strandR);
    if (cR.indexOf(anchorT) < 0) pushHeadUnique(cL, anchorT);
    for (var rFill = rec.length - 1; rFill >= 0 && (cL.length < 3 || cR.length < 3); rFill--) {
      var rv = rec[rFill];
      if (cR.length < 3 && rv !== anchorT && cR.indexOf(rv) < 0 && cL.indexOf(rv) < 0) cR.push(rv);
      else if (cL.length < 3 && cL.indexOf(rv) < 0 && cR.indexOf(rv) < 0) cL.push(rv);
    }
    if (!cL.length) cL.push(anchorT);
    if (!cR.length) {
      for (var rF2 = rec.length - 1; rF2 >= 0 && cR.length < 2; rF2--) if (rec[rF2] !== anchorT) cR.push(rec[rF2]);
      if (!cR.length) cR.push(anchorT);
    }

    if (isL05P) {
      // Rosetta L05 Antiparallel DNA Duplex Pinch (N_-(-q) == N_+(q)):
      // 1) Self-antiparallel 595|q (5*7*17) super-grooves
      // 2) Direct Watson-Crick q' = M - anchorT mirrors (100% modular shield on complementary rail ancRail ^ 1)
      // 3) Antiparallel 5'->3' (+q_P) x 3'<-5' (-q_M) Cross-CRT concentrating both split primes onto target strand
      var outL5 = [], seenL5 = Object.create(null), antiMap = Object.create(null);
      ancQ._l05AntiMap = antiMap;
      var ancRail5 = (typeof ancQ.l05RailIdx === "number" && ancQ.l05RailIdx >= 0) ? ancQ.l05RailIdx : -1;
      var ancPol5 = ancRail5 >= 0 ? (ancRail5 & 1) : -1;
      var oppPol5 = ancPol5 >= 0 ? (1 - ancPol5) : -1;
      function addL5Pinch(pt, antiTwinFlag, prefPolVal, biasVal) {
        if (pt < minSt || pt >= engCeil - 16 || pt === anchorT) return;
        if (forbidMap && (forbidMap[pt] || isL05PocketUsed(pt, forbidMap))) return;
        var bk = pt >> 4;
        if (seenL5[bk]) return;
        seenL5[bk] = true;
        antiMap[pt] = { antiTwin: Boolean(antiTwinFlag), prefPol: prefPolVal, bias: biasVal || 0 };
        outL5.push(pt);
      }
      var antiMirrors = [5474, 7378, 9758, 9982, 10948, 14756, 16422, 21896, 27370];
      for (var step595 = 595; step595 < engCeil - 16; step595 += 1190) {
        addL5Pinch(step595, ancRail5 >= 0, oppPol5, 0);
      }
      for (var mi5 = 0; mi5 < antiMirrors.length; mi5++) {
        var qMir = antiMirrors[mi5] - anchorT;
        if ((anchorT % 7 !== 0) || ((qMir & 1) === 0)) qMir = snapL05Groove14(qMir, minSt, engCeil, forbidMap);
        addL5Pinch(qMir, ancRail5 >= 0, oppPol5, 40);
      }
      var sMin5 = [0].concat((Array.isArray(ancQ.strandMinusHist) && ancQ.strandMinusHist.length) ? ancQ.strandMinusHist : cL);
      var sPls5 = (Array.isArray(ancQ.strandPlusHist) && ancQ.strandPlusHist.length) ? ancQ.strandPlusHist : cR;
      var pairsL5 = [[17, 23], [23, 17], [17, 31], [31, 17], [23, 31], [17, 41], [23, 41]];
      for (var pl = 0; pl < pairsL5.length; pl++) {
        var qA = pairsL5[pl][0], qB = pairsL5[pl][1], ML = 14 * qA * qB;
        var inv14A = modInvSmall53(14 % qA, qA), m2L = 14 * qA, invM2B = modInvSmall53(m2L % qB, qB);
        if (!inv14A || !invM2B) continue;
        for (var a5 = 0; a5 < Math.min(3, sMin5.length); a5++) {
          for (var b5 = 0; b5 < Math.min(3, sPls5.length); b5++) {
            var qM = sMin5[a5], qP = sPls5[b5], isSuper0 = (qM === 0);
            var negQM = isSuper0 ? 0 : ((qA - (qM % qA)) % qA);
            var x1P = 7 + (((((negQM - 7) % qA) + qA) % qA * inv14A) % qA) * 14;
            var xPlus = (x1P + (((((qP - x1P) % qB) + qB) % qB * invM2B) % qB) * m2L) % ML;
            var xMinus = (ML - xPlus) % ML;
            var bPlus = isSuper0 ? (oppPol5 === 1 ? 20 : 60) : (oppPol5 === 1 ? 80 : 180);
            var bMinus = isSuper0 ? (oppPol5 === 0 ? 20 : 60) : (oppPol5 === 0 ? 80 : 180);
            for (var candP = xPlus; candP < engCeil - 16; candP += ML) {
              addL5Pinch(candP, isSuper0 && oppPol5 === 1 && ancRail5 >= 0, 1, bPlus);
            }
            for (var candM = xMinus; candM < engCeil - 16; candM += ML) {
              addL5Pinch(candM, isSuper0 && oppPol5 === 0 && ancRail5 >= 0, 0, bMinus);
            }
          }
        }
      }
      outL5.sort(function (a, b) {
        var ba = (antiMap[a] ? antiMap[a].bias : 200), bb = (antiMap[b] ? antiMap[b].bias : 200);
        return (Math.abs(a - anchorT) + ba) - (Math.abs(b - anchorT) + bb);
      });
      return outL5.slice(0, maxTeeth ? Math.max(maxTeeth, 8) : 8).map(function (pt) { return pt - anchorT; });
    }
    if (isC24 || isBa3) {
      var pairsCrt = isBa3
        ? [[23, 31], [23, 97], [23, 113], [31, 97], [23, 137]]
        : [[73, 97], [97, 73], [73, 241], [241, 73], [193, 73], [73, 193], [313, 97]];
      var outCrt = [], seenCrt = Object.create(null);
      for (var p2 = 0; p2 < pairsCrt.length; p2++) {
        var q1 = pairsCrt[p2][0], q2 = pairsCrt[p2][1], M = q1 * q2, inv1 = modInvSmall53(q1 % q2, q2);
        if (!inv1) continue;
        for (var ai = 0; ai < Math.min(4, cL.length); ai++) {
          for (var bi = 0; bi < Math.min(4, cR.length); bi++) {
            var tA = cL[ai], tB = cR[bi];
            if (tA === tB) continue;
            var df = ((tB - tA) % q2 + q2) % q2;
            var base = (tA + ((df * inv1) % q2) * q1) % M;
            for (var tp24 = base; tp24 < engCeil - 16; tp24 += M) {
              if (tp24 >= minSt && tp24 !== anchorT && tp24 !== tA && tp24 !== tB && !(forbidMap && forbidMap[tp24])) {
                var bkKey = isBa3 ? (tp24 >> 3) : tp24;
                if (!seenCrt[bkKey]) { seenCrt[bkKey] = true; outCrt.push(tp24); }
              }
            }
          }
        }
      }
      outCrt.sort(function (a, b) { return Math.abs(a - anchorT) - Math.abs(b - anchorT); });
      var limCrt = isBa3 ? (maxTeeth || 5) : (maxTeeth ? Math.max(maxTeeth, 12) : outCrt.length);
      return outCrt.slice(0, limCrt).map(function (pt) { return pt - anchorT; });
    }
    var bMul = (bits >= 4096) ? 4 : ((bits >= 2048) ? 2 : 1);
    var tol = (bits < 2048 ? 6 : 4) * bMul;
    // Orthogonal CNT Dirac Valleys: K- [241,1201,1321] x K+ [601,1801,2521] on Phi_120, Eisenstein-inert x Eisenstein-split on Phi_40 (Rosetta S33)
    var qMinus = isC120 ? [241, 1201, 1321] : [41, 281, 401, 521];
    var qPlus  = isC120 ? [601, 1801, 2521] : [241, 601, 1201];
    var tLs = cL.slice(0, 3), tRs = cR.slice(0, 3);

    var hits = [], seen = Object.create(null);
    function addPinch(tp, sep) {
      if (tp < minSt || tp >= engCeil - 16 || tp === anchorT) return;
      if (forbidMap && forbidMap[tp]) return;
      var bucket = tp >> 3;
      if (seen[bucket]) return;
      seen[bucket] = true;
      hits.push({ t: tp, sep: sep, dist: Math.abs(tp - anchorT) });
    }
    function scanValleys(sA, sB, vA, vB) {
      for (var li = 0; li < sA.length; li++) {
        var tL = sA[li];
        for (var qi = 0; qi < vA.length; qi++) {
          var qm = vA[qi];
          var startM = tL % qm;
          if (startM < minSt) startM += Math.trunc((minSt - startM + qm - 1) / qm) * qm;
          for (var rj = 0; rj < sB.length; rj++) {
            var tR = sB[rj];
            for (var pj = 0; pj < vB.length; pj++) {
              var qp = vB[pj];
              if (tL === tR) {
                addPinch(tL + qm + qp, 1);
                addPinch(tL - (qm + qp), 1);
                if (Math.abs(qp - qm) >= 32) {
                  addPinch(tL + Math.abs(qp - qm), 1);
                  addPinch(tL - Math.abs(qp - qm), 1);
                }
                continue;
              }
              for (var u = startM; u < engCeil - 16; u += qm) {
                if (u === tL || u === tR) continue;
                var rem = ((u - tR) % qp + qp) % qp;
                var diff = rem <= (qp >> 1) ? rem : (rem - qp);
                var sep = Math.abs(diff);
                if (sep <= tol) addPinch((u + (u - diff)) >> 1, sep);
              }
            }
          }
        }
      }
    }
    scanValleys(tLs, tRs, qMinus, qPlus);
    hits.sort(function (a, b) { return (a.sep - b.sep) || (a.dist - b.dist); });
    var out = [];
    for (var k = 0; k < Math.min(maxTeeth, hits.length); k++) out.push(hits[k].t - anchorT);
    return out;
  }

  // 3'->5' Exonuclease Proofreading Repair Comb (excises stalled fork & synthesizes off undamaged template + q_-±q_+ chords)
  function buildExonucleaseProofreadSnipers(eng, bits, ancT, hotT, ancQ, minSt, engCeil, forbidMap, alreadyPlaced) {
    var u = (eng === "rim_both" || eng === "pell_l05") ? 2 : 1;
    var bMul = (bits >= 4096) ? 4 : ((bits >= 2048) ? 2 : 1);
    var is4D = (eng === "sec4d_5" || eng === "sec4d_3");
    var sub2k = (bits < 2048 && u === 1 && !is4D) ? 12 : 8;
    var l05Mul = (eng === "pell_l05") ? Math.min(2, bMul) : bMul;
    var snWin = (eng === "proth") ? (60 * bMul + 1) : ((eng === "rim_both" ? 48 : (is4D ? 16 : (u === 2 ? 16 : sub2k))) * l05Mul + u);
    var prMrs = (eng === "pell_l05") ? (bits >= 4096 ? 16 : (bits >= 3072 ? 14 : (bits >= 1536 ? 12 : 7))) : ((bits >= 4096) ? 6 : ((bits >= 2048) ? 5 : 4));
    var exoMaxCands = (eng === "pell_l05" && bits >= 1536) ? 21 : 14;

    var tmplT = (typeof hotT === "number" && hotT !== ancT) ? hotT : ancT;
    if (tmplT === ancT && ancQ) {
      if (typeof ancQ.strandR === "number" && ancQ.strandR !== ancT) tmplT = ancQ.strandR;
      else if (typeof ancQ.strandL === "number" && ancQ.strandL !== ancT) tmplT = ancQ.strandL;
    }

    var chords;
    if (eng === "cyc120_solinas") chords = [842, -842, 360, -360, 1442, -1442, 1562, -1562, 1922, -1922, 2042, -2042, 241, -241, 601, -601, 1201, -1201];
    else if (eng === "cyc40_solinas") chords = [442, -442, 322, -322, 200, -200, 562, -562, 682, -682, 1042, -1042, 41, -41, 241, -241, 281, -281, 401, -401];
    else if (eng === "cyc24_solinas" || eng === "cyc24") chords = [170, -170, 266, -266, 866, -866, 864, -864, 577, -577, 601, -601, 673, -673, 769, -769, 937, -937, 73, -73, 193, -193];
    else if (eng === "rev_ba3") chords = [54, -54, 120, -120, 128, -128, 713, -713, 823, -823, 846, -846, 23, -23, 31, -31, 97, -97, 113, -113, 137, -137];
    else if (eng === "proth") chords = [105, -105, 315, -315, 525, -525, 735, -735, 945, -945, 1260, -1260, 1470, -1470, 1680, -1680, 1890, -1890, 2205, -2205];
    else if (eng === "rim_both") chords = [840, -840, 1176, -1176, 1512, -1512, 2100, -2100, 2940, -2940, 3360, -3360, 3780, -3780];
    else if (eng === "pell_l05") chords = [476, -476, 714, -714, 812, -812, 1274, -1274, 1428, -1428, 1666, -1666, 1904, -1904, 2142, -2142, 2380, -2380, 2618, -2618, 2856, -2856, 3094, 3570, 4046, 4522];
    else chords = [192, -192, 320, -320, 384, -384, 576, -576, 704, -704, 832, -832, 896, -896];

    var used = (alreadyPlaced || []).slice();
    function okT(tv) {
      if (tv < minSt || tv >= engCeil - 16) return false;
      if (forbidMap && (forbidMap[tv] || (eng === "pell_l05" && isL05PocketUsed(tv, forbidMap)))) return false;
      for (var i = 0; i < used.length; i++) if (Math.abs(used[i] - tv) < snWin) return false;
      return true;
    }

    var cands = [];
    if (eng === "pell_l05") {
      var exoMirrors = [4760, 5474, 7378, 9520, 10948, 14280, 14756, 16422, 21896, 27370];
      var exoAncR = (ancQ && typeof ancQ.l05RailIdx === "number" && ancQ.l05RailIdx >= 0) ? ancQ.l05RailIdx : -1;
      var exoOppPol = exoAncR >= 0 ? (1 - (exoAncR & 1)) : -1;
      for (var em = 0; em < exoMirrors.length && cands.length < 5; em++) {
        var tvM = exoMirrors[em] - ancT;
        if ((ancT % 7 !== 0) || ((tvM & 1) === 0)) tvM = snapL05Groove14(tvM, minSt, engCeil, forbidMap);
        if (okT(tvM)) {
          used.push(tvM);
          var dMir = tvM - ancT;
          cands.push({ t: tvM, dir: dMir < 0 ? -1 : 1, centered: true, mrs: prMrs, seg: snWin, antiTwin: exoAncR >= 0, prefPol: exoOppPol, label: "shell2_exo_antiparallel(" + (dMir >= 0 ? "+" : "") + dMir + ")" });
        }
      }
    }
    if (tmplT !== ancT) {
      var tmplPrim = (eng === "cyc120_solinas") ? [241, -241, 601, -601, 1201, -1201, 1321, -1321]
        : (eng === "cyc40_solinas" ? [41, -41, 241, -241, 281, -281, 401, -401]
        : (eng === "cyc24_solinas" || eng === "cyc24" ? [73, -73, 97, -97, 193, -193, 241, -241, 313, -313, 337, -337]
        : (eng === "rev_ba3" ? [23, -23, 31, -31, 97, -97, 113, -113, 823, -823, 713, -713]
        : (eng === "proth" ? [210, -210, 420, -420, 630, -630, 1155, -1155, 1365, -1365] : chords))));
      for (var ti = 0; ti < tmplPrim.length && cands.length < 7; ti++) {
        var tv1 = tmplT + tmplPrim[ti];
        if (eng === "pell_l05") tv1 = snapL05Groove14(tv1, minSt, engCeil, forbidMap);
        else if (u === 2 && (tv1 & 1) === 0) tv1 |= 1;
        if (okT(tv1)) {
          used.push(tv1);
          var dFromAnc1 = tv1 - ancT;
          cands.push({ t: tv1, dir: dFromAnc1 < 0 ? -1 : 1, centered: true, mrs: prMrs, seg: snWin, label: "shell2_exo_template(" + (dFromAnc1 >= 0 ? "+" : "") + dFromAnc1 + ")" });
        }
      }
    }
    for (var ci = 0; ci < chords.length && cands.length < exoMaxCands; ci++) {
      var tv2 = ancT + chords[ci];
      if (eng === "pell_l05") tv2 = snapL05Groove14(tv2, minSt, engCeil, forbidMap);
      else if (u === 2 && (tv2 & 1) === 0) tv2 |= 1;
      if (okT(tv2)) {
        used.push(tv2);
        var dFromAnc2 = tv2 - ancT;
        cands.push({ t: tv2, dir: dFromAnc2 < 0 ? -1 : 1, centered: true, mrs: prMrs, seg: snWin, label: "shell2_exo_proofread(" + (dFromAnc2 >= 0 ? "+" : "") + dFromAnc2 + ")" });
      }
    }
    var slots = [[], [], [], [], [], [], []];
    for (var s = 0; s < cands.length; s++) slots[s % 7].push(cands[s]);
    return slots;
  }

  function buildMultiShellSnipersForEngine(eng, bits, sGear, anchorT, anchorCode, minStepFloor, hotAnchorT, prevDelta, wavePhase, ancQ, forbidMap, sniperMrsOverride) {
    var b = bits || 1280, u = (eng === "rim_both" || eng === "pell_l05") ? 2 : 1, w = (eng === "proth") ? 1 : u;
    var isC384 = (eng === "cyc384" && b < 1792);
    var k1 = isC384 ? 64 : (killerPrimeForEngine(eng) * u), k3 = isC384 ? 128 : killer3ForEngine(eng);
    var kp = isC384 ? 256 : (killerCompoundForEngine(eng) * u), pm1 = kp - u;
    var o64 = 64 * u, o256 = isC384 ? 64 : (256 * w), o512 = isC384 ? 128 : (512 * w), o1024 = isC384 ? 192 : (1024 * w);
    var ps1 = postSieveBoundaryKiller(eng, b), ps2 = postSieve2ForEngine(eng, b);
    var minSt = Math.max(u === 2 ? 1 : 0, Number(minStepFloor) || 0);
    // v12.21 Rosetta Comb-Aperture Gain Injection + 3:1 Rail-Multiplicity Aperture on 2-Rail 15:8 Rim (snWin = 48*bDriftMul + 2)
    var bDriftMul = (b >= 4096) ? 4 : ((b >= 2048) ? 2 : 1);
    var is4DWin = (eng === "sec4d_5" || eng === "sec4d_3");
    var sub2kBase = (b < 2048 && u === 1 && !is4DWin) ? 12 : 8;
    var l05DriftMul = (eng === "pell_l05") ? Math.min(2, bDriftMul) : bDriftMul;
    var snWin = (eng === "proth") ? (60 * bDriftMul + 1) : ((eng === "rim_both" ? 48 : (is4DWin ? 16 : (u === 2 ? 16 : sub2kBase))) * l05DriftMul + u);
    var slipsNow = (ancQ && Number(ancQ.slips)) ? Number(ancQ.slips) : 0;
    var dc4Int = (ancQ && typeof ancQ.dc4Int === "number") ? Math.trunc(ancQ.dc4Int) : 0;
    var intErrNow = (ancQ && typeof ancQ.intErr === "number") ? Math.trunc(ancQ.intErr) : 0;
    var satPermil = (ancQ && typeof ancQ.satPermil === "number") ? ancQ.satPermil : 0;
    // Exact Rosetta L12_EXT_4BAND Z[sqrt(2)] Norm Thresholds: |DC| >= (-4, 3), Sat >= (6, -4), or |I| >= 6
    var Dk = root.DQF;
    var dcGearNow = (ancQ && Array.isArray(ancQ.dcZ2) && ancQ.dcZ2.length === 2 && Dk && Dk.cmpZ2Num)
      ? (Dk.cmpZ2Num(ancQ.dcZ2[0], ancQ.dcZ2[1], -80, 60) >= 0 || Dk.cmpZ2Num(ancQ.dcZ2[0], ancQ.dcZ2[1], 80, -60) <= 0)
      : (Math.abs(dc4Int) >= 243);
    var satGearNow = (ancQ && typeof ancQ.satUsed === "number" && ancQ.satCap > 0 && Dk && Dk.satAtLeastGearUp)
      ? Dk.satAtLeastGearUp(ancQ.satUsed, ancQ.satCap)
      : (satPermil >= 343);
    var biasTrimNow = (dcGearNow || satGearNow || Math.abs(intErrNow) >= 6);
    var isSec4D = (eng === "sec4d_5" || eng === "sec4d_3");
    var isMultiRail = (eng === "rim_both" || eng === "pell_l05" || isSec4D);
    var isL05Hi = (eng === "pell_l05" && b >= 1536);
    var isL05Ultra = (eng === "pell_l05" && b >= 3072);
    var lowReserveNow = Boolean(eng === "pell_l05" && ancQ && typeof ancQ.hotResLen === "number" && ancQ.hotResLen <= 2);
    var emptyReserveHi = Boolean(isL05Hi && lowReserveNow && ancQ.hotResLen === 0);
    var pntNum = (b >= 8192) ? 14 : ((b >= 4096) ? 12 : ((b >= 3072) ? 11 : ((b >= 2048) ? 10 : 8)));
    var acqNum = (slipsNow >= 2 || emptyReserveHi) ? 4 : ((slipsNow === 1 || biasTrimNow || lowReserveNow) ? 3 : 2);
    var base1 = (eng === "proth") ? 10 : (isL05Ultra ? (slipsNow > 0 ? 9 : 7) : (isL05Hi ? (slipsNow > 0 ? 8 : 6) : ((eng === "rim_both" || eng === "pell_l05") ? (slipsNow > 0 ? 6 : 4) : (isMultiRail ? 6 : ((eng.indexOf("384") >= 0) ? 5 : 4)))));
    var base2 = (eng === "proth") ? 6 : (isL05Ultra ? (slipsNow > 0 ? 7 : 6) : (isL05Hi ? (slipsNow > 0 ? 6 : 5) : ((eng === "rim_both" || eng === "pell_l05") ? (slipsNow > 0 ? 4 : 3) : (isMultiRail ? 4 : 3))));
    var rawSn1 = Math.floor((base1 * pntNum * acqNum + 8) / 16);
    var rawSn2 = Math.floor((base2 * pntNum * acqNum + 8) / 16);
    var snMrs = (typeof sniperMrsOverride === "number" && sniperMrsOverride > 0) ? sniperMrsOverride : rawSn1;
    var sh2Mrs = Math.min(snMrs, rawSn2);
    var sh3Cap = (isL05Ultra) ? 6 : (isL05Hi ? 5 : ((eng === "proth") ? 4 : (isMultiRail ? 3 : 2)));
    var sh3Mrs = (slipsNow >= 2 || emptyReserveHi) ? Math.min(sh2Mrs, sh3Cap + 2) : Math.max(1, Math.min(sh2Mrs, sh3Cap + ((slipsNow > 0 || lowReserveNow) ? 1 : 0)));
    var sh4Mrs = (slipsNow >= 2 || emptyReserveHi) ? sh3Mrs : Math.max(1, sh3Mrs - 1);
    var engCeil = wireCeilingForEngine(eng, b);
    var nearCeiling = (anchorT > (isMultiRail ? Math.trunc((engCeil * 19) / 20) : Math.trunc((engCeil * 18) / 25)));

    var isCyc24 = (eng === "cyc24_solinas" || eng === "cyc24");
    var isSol384 = (eng === "cyc384_solinas" || (eng === "cyc384" && b >= 1792));
    var isCyc120 = (eng === "cyc120_solinas");
    var isCyc40 = (eng === "cyc40_solinas");
    var isRevBa3 = (eng === "rev_ba3");
    var isRim = (eng === "rim_both");
    var isL05 = (eng === "pell_l05");
    var stepIdx = forbidMap ? Object.keys(forbidMap).length : 0;

    var s0Delta = computeCoherentWaveDelta(anchorT, eng, b, prevDelta, wavePhase, ancQ, forbidMap, minSt);
    if (eng === "proth" && ancQ && Math.abs(intErrNow) >= 12) {
      var prTrim = pfdVcoTrim(intErrNow, eng, u);
      if (prTrim !== 0) {
        var trimmedT = snapProthGroove(anchorT + s0Delta + prTrim, minSt, engCeil, false, forbidMap);
        s0Delta = trimmedT - anchorT;
      }
    }
    var s0Alt = reflectCorridorDelta(anchorT, (s0Delta > 0 ? -k3 : k3), eng, b);
    if (anchorT + s0Alt < minSt) s0Alt = Math.abs(s0Alt);
    var s0Lbl1 = "shell1_coherent_wave(" + (s0Delta > 0 ? "+" : "") + s0Delta + ")";
    var s0Lbl2 = "shell2_coherent_echo(" + (s0Alt > 0 ? "+" : "") + s0Alt + ")";

    // v12.30/v12.37 Pure Galois/Split-Locked Ammann-Beenker Silver-Mean Stepping across Phi_120, Phi_40, RevBa3, Phi_384, Phi_24, Rim & L05!
    if (isL05 || isRim || isCyc24 || isSol384 || isCyc120 || isCyc40 || isRevBa3) {
      var smSym = SILVER_MEAN_WORD.charAt(stepIdx % SILVER_MEAN_WORD.length);
      var dS = isL05 ? 658 : (isRim ? 1470 : (isSol384 ? 1153 : (isCyc120 ? 1201 : (isCyc40 ? 1394 : (isRevBa3 ? 1426 : 1455)))));
      var dL = isL05 ? 1582 : (isRim ? 3570 : (isSol384 ? 2689 : (isCyc120 ? 2892 : (isCyc40 ? 3374 : (isRevBa3 ? 3473 : 3504)))));
      var smSign = (anchorT > Math.trunc((engCeil * 18) / 25)) ? -1 : ((anchorT < Math.trunc((engCeil * 7) / 25)) ? 1 : ((stepIdx % 2 === 0) ? 1 : -1));
      s0Delta = reflectCorridorDelta(anchorT, smSign * (smSym === "L" ? dL : dS), eng, b);
      if (anchorT + s0Delta < minSt || anchorT + s0Delta >= engCeil) s0Delta = -s0Delta;
      if (forbidMap && forbidMap[anchorT + s0Delta]) s0Delta = reflectCorridorDelta(anchorT, -s0Delta, eng, b);
      if (anchorT + s0Delta < minSt) s0Delta = Math.abs(s0Delta);
      s0Alt = reflectCorridorDelta(anchorT, (-smSign) * (smSym === "L" ? dS : dL), eng, b);
      if (anchorT + s0Alt < minSt || anchorT + s0Alt >= engCeil) s0Alt = -s0Alt;
      if (anchorT + s0Alt < minSt) s0Alt = Math.abs(s0Alt);
      if (isL05) {
        s0Delta = snapL05Groove14(anchorT + s0Delta, minSt, engCeil, forbidMap) - anchorT;
        s0Alt = snapL05Groove14(anchorT + s0Alt, minSt, engCeil, forbidMap) - anchorT;
      }
      s0Lbl1 = "shell1_silver_" + smSym + "(" + (s0Delta > 0 ? "+" : "") + s0Delta + ")";
      s0Lbl2 = "shell2_silver_echo(" + (s0Alt > 0 ? "+" : "") + s0Alt + ")";
    }
    var slot0 = [
      {
        t: Math.max(minSt, Math.min(engCeil - 16, anchorT + s0Delta)), dir: s0Delta < 0 ? -1 : 1, centered: true, mrs: snMrs, seg: snWin,
        label: s0Lbl1
      },
      {
        t: Math.max(minSt, Math.min(engCeil - 16, anchorT + s0Alt)), dir: s0Alt < 0 ? -1 : 1, centered: true, mrs: sh2Mrs, seg: snWin,
        label: s0Lbl2
      }
    ];

    var kpDir = (anchorT + kp >= engCeil - 256) ? (-kp) : kp;
    var kpAlt = (kpDir > 0) ? (-kp) : ((anchorT + o64 < engCeil - 64) ? o64 : (-o64));
    var rimKpAlt = (kpDir > 0) ? (-kp) : ((anchorT + 210 < engCeil - 128) ? 210 : -210);
    var l05KpAlt = (kpDir > 0) ? (-kp) : ((anchorT + 238 < engCeil - 128) ? 238 : -238);
    var rawCores = isRevBa3
      ? (nearCeiling
        ? [[-23, -46], [-31, -62], [-97, -194], [-113, -137], [-713, -823], [-2231, -4217]]
        : [[-23, 23], [-31, 31], [-97, 97], [-113, 113], [-823, 823], [(anchorT >= 2263) ? -2231 : 2231, -713]])
      : (isCyc120
      ? (nearCeiling
        // v12.30 Pure q===1 (mod 120) Galois-Locked 28-Tooth Phi_120 Pentadecet Fan (241, 601, 1201, 1321, 1801, 2161, 2521, 3361, 4201)
        ? [[-241, -482], [-601, -1202], [-1201, -723], [-1321, -1801], [-2521, -2161], [-3361, -4201]]
        : [[-241, 241], [-601, 601], [-1201, 1201], [-1321, 1321], [(anchorT >= 2553) ? -2521 : 2521, -1801], [(anchorT >= 3393) ? -3361 : 3361, 1801]])
      : (isCyc40
        ? (nearCeiling
          // v12.30 Pure q===1 (mod 40) Galois-Locked 28-Tooth Phi_40 Silver-Golden Fan (41, 241, 281, 401, 521, 601, 641, 820, 3321, 4801)
          ? [[-241, -41], [-281, -82], [-401, -164], [-521, -601], [-641, -820], [-3321, -4801]]
          : [[-241, 241], [-281, 281], [-401, 401], [-521, 521], [-641, 641], [(anchorT >= 3353) ? -3321 : 3321, -820]])
        : (isSol384
      ? (nearCeiling
        // v12.22/v12.30 Pure q===1 (mod 384) Galois-Locked 28-Tooth Phi_384 Fan (Solinas 0x34 & Classic Tower 0x32 @ >=1792b)
        ? [[-769, -1538], [-1153, -2306], [-2689, -2307], [-3457, -3076], [-4993, -3845], [-6529, -4614]]
        : [[-769, 769], [-1153, 1153], [-1538, 1538], [-2689, 2689], [(anchorT >= 3489) ? -3457 : 3457, -2307], [(anchorT >= 5025) ? -4993 : 4993, 2307]])
      : (isCyc24
        ? (nearCeiling
          // v12.7 Coprime Galois-Locked Phi_24 Fan: every shell1/shell2 stride is 0 mod q for distinct coprime q in {73,97,193,241,3361,7081}!
          ? [[-kp, -97], [-511, -73], [-970, -313], [-ps1, -337], [-241, -386], [-k3, -482]]
          : [[kpDir, 97], [-511, 511], [(anchorT + 970 < engCeil - 64) ? 970 : -970, -970], [(anchorT >= ps1 + minSt + 32) ? (-ps1) : ps1, -97], [-241, 241], [(s0Delta > 0 ? -k3 : k3), (s0Delta > 0 ? k3 : -k3)]])
        : (isL05
          // v12.13 Split-Only Modular-Locked Rosetta L05 Fan: every stride is 2*7*p_split (238/952/1190/2254/3948/5474 -> 28-29.2% lock!)
          ? (nearCeiling
            ? [[-k3, -238], [-1190, -322], [-2254, -434], [-3948, -574], [-kp, -658], [-3906, -3332]]
            : [[-k3, k3], [-1190, 1190], [2254, -2254], [(anchorT >= 3980) ? -3948 : 3948, -238], [kpDir, l05KpAlt], [-322, 322]])
          : (isRim
            // v12.21 210-Primorial (2*3*5*7) Split+Inert Locked Rim 15:8 Fan: preserves Mersenne 3*5*17 wall + split-7/11/17/23/31/71 grooves!
            ? (nearCeiling
              ? [[-k3, -210], [-966, -420], [-2310, -714], [-2982, -630], [-kp, -1050], [-1890, -3990]]
              : [[-k3, k3], [-966, 966], [2310, -2310], [(anchorT >= 3014) ? -2982 : 2982, -210], [kpDir, rimKpAlt], [-714, 714]])
            : (nearCeiling
              ? [[-k3, -o64], [-o512, -2 * o64], [-o1024, -o256], [-ps1, -k1], [-kp, -pm1], [-o256, -2 * k3]]
              : [[-k3, k3], [-o512, o512], [o1024, -o1024], [(anchorT >= ps1 + minSt + 32) ? (-ps1) : ps1, (eng === "proth") ? ((anchorT >= ps2 + minSt + 32) ? -ps2 : ps2) : (-o64)], [kpDir, kpAlt], [-o256, (anchorT + pm1 >= engCeil - 256) ? (-pm1) : pm1]])))))));

    var perSlot = [slot0];
    for (var c = 0; c < rawCores.length; c++) {
      var list = [], deltas = rawCores[c];
      for (var sh = 0; sh < deltas.length; sh++) {
        var hotStride = isCyc24 ? ((anchorT > hotAnchorT) ? -313 : 313) : (isL05 ? ((anchorT > hotAnchorT) ? -434 : 434) : (isRim ? ((anchorT > hotAnchorT) ? -630 : 630) : (isSol384 ? ((anchorT > hotAnchorT) ? -769 : 769) : (isCyc120 ? ((anchorT > hotAnchorT) ? -601 : 601) : (isCyc40 ? ((anchorT > hotAnchorT) ? -281 : 281) : (isRevBa3 ? ((anchorT > hotAnchorT) ? -823 : 823) : (-k3)))))));
        var useHot = (typeof hotAnchorT === "number" && hotAnchorT !== anchorT && c === 5 && sh === 1);
        var baseT = useHot ? hotAnchorT : anchorT, dlt = useHot ? hotStride : deltas[sh];
        var candT = baseT + dlt, dir = dlt < 0 ? -1 : 1;
        if (candT < minSt) { dlt = (isCyc24 || isRim || isL05 || isSol384 || isCyc120 || isCyc40 || isRevBa3) ? Math.abs(dlt) : (o256 * (sh + 1) + c * (isC384 ? 16 : (64 * u))); candT = baseT + dlt; dir = 1; }
        if (baseT <= engCeil + 512 && candT >= engCeil && baseT - Math.abs(dlt) >= minSt) { dlt = -Math.abs(dlt); candT = baseT + dlt; dir = -1; }
        if (forbidMap && forbidMap[candT]) {
          var mirT = baseT - dlt;
          if (mirT >= minSt && mirT < engCeil && !forbidMap[mirT]) { dlt = -dlt; candT = mirT; dir = dlt < 0 ? -1 : 1; }
          else { candT = Math.min(engCeil - 16, candT + (isCyc24 ? 73 : (isL05 ? 238 : (isRim ? 210 : (isSol384 ? 769 : (isCyc120 ? 241 : (isCyc40 ? 241 : (isRevBa3 ? 23 : o64)))))))); dlt = candT - baseT; dir = dlt < 0 ? -1 : 1; }
        }
        if (isL05 && (candT % 7 !== 0)) {
          candT = snapL05Groove14(candT, minSt, engCeil, forbidMap);
          dlt = candT - baseT;
          dir = dlt < 0 ? -1 : 1;
        }
        list.push({
          t: candT, dir: dir, centered: true, mrs: (sh === 0 ? snMrs : sh2Mrs), seg: snWin,
          label: (useHot ? "shell2_hot_pivot(" : ("shell" + (sh + 1) + "_" + (dir === -1 ? "back(" : "fwd(+"))) + dlt + ")"
        });
      }
      perSlot.push(list);
    }

    // v12.22 Zero-Collision Disjoint Galois Pass + Full 3rd/4th Harmonic Comb across ALL engines (incl. Solinas Phi_384!)
    var addThirdShell = true;
    var spares = isRevBa3
      ? (nearCeiling
        ? [-23, -31, -46, -62, -97, -113, -137, -151, -239, -241, -713, -823, -1426, -2231, -3473, -4217, -4271]
        : [-23, 23, -31, 31, -97, 97, -113, 113, -137, 137, -151, 151, -239, 239, -241, 241, -713, 713, -823, 823, -1426, 1426, -2231, 2231, -3473, 3473, -4217, 4217])
      : ((eng === "sec4d_5")
      ? (nearCeiling
        ? [-83, -89, -101, -103, -127, -137, -1328, -1424, -1616, -1648, -2032, -2192, -7387, -8383]
        : [1328, -1328, 1424, -1424, 1616, -1616, 1648, -1648, 2032, -2032, 7387, -7387, 8383, -8383, 83, -83, 89, -89, 101, -101, 103, -103])
      : ((eng === "sec4d_3")
        ? (nearCeiling
          ? [-79, -83, -103, -109, -127, -131, -1264, -1328, -1648, -1744, -2032, -2096, -6557, -8137]
          : [1264, -1264, 1328, -1328, 1648, -1648, 1744, -1744, 2032, -2032, 6557, -6557, 8137, -8137, 79, -79, 83, -83, 103, -103, 109, -109])
        : (eng === "proth")
      ? (nearCeiling
        ? [-k1, -ps2, -2 * k3, -2 * k1, -420, -630, -840, -1575, -3150, -4200, -5250, -6300]
        : [k1, -k1, ps2, -ps2, 2 * k3, -2 * k3, 2 * k1, -2 * k1, 420, -420, 630, -630, 840, -840, 1575, -1575, 3150, -3150])
      : (isCyc24
        ? (nearCeiling
          ? [-73, -97, -313, -337, -386, -482, -409, -433, -194, -146, -1455, -2044, -2910, -4993, -3880, -5820]
          : [-73, 73, -313, 313, -337, 337, -386, 386, -482, 482, -409, 409, -433, 433, -1455, 1455, -2044, 2044, -kp, ps1, -4993, 4993])
        : (isL05
          ? (nearCeiling
            ? [-238, -434, -574, -658, -994, -1022, -1932, -2142, -2380, -2758, -3332, -3864, -3906]
            : [-238, 238, -434, 434, -574, 574, -658, 658, -994, 994, -1022, 1022, -1932, 1932, -2142, 2142, -2380, 2380, -2758, 2758, -3332, 3332, -3864, 3864, -3906, 3906])
          : (isRim
            ? (nearCeiling
              ? [-210, -420, -630, -1050, -1260, -1680, -1890, -2520, -2730, -3150, -3990, -5460, -6510]
              : [-210, 210, -420, 420, -630, 630, -1050, 1050, -1260, 1260, -1680, 1680, -1890, 1890, -2520, 2520, -2730, 2730, -3150, 3150, -3990, 3990, -5460, 5460, -6510, 6510])
            : (isCyc120
              ? (nearCeiling
                ? [-241, -482, -601, -723, -964, -1201, -1202, -1321, -1801, -2161, -2281, -2521, -2892, -3001, -3121, -3361, -4201]
                : [-241, 241, -482, 482, -601, 601, -723, 723, -1201, 1201, -1202, 1202, -1321, 1321, -1801, 1801, -2161, 2161, -2281, 2281, -2521, 2521, -2892, 2892, -3001, 3001, -3361, 3361, -4201, 4201])
              : (isCyc40
                ? (nearCeiling
                  ? [-41, -82, -164, -241, -281, -401, -521, -601, -641, -761, -820, -881, -1201, -1394, -3321, -3374, -4801]
                  : [-41, 41, -82, 82, -241, 241, -281, 281, -401, 401, -521, 521, -601, 601, -641, 641, -761, 761, -820, 820, -881, 881, -1201, 1201, -1394, 1394, -3321, 3321, -3374, 3374, -4801, 4801])
                : (isSol384
                  ? (nearCeiling
                    ? [-769, -1153, -1538, -2306, -2307, -2689, -3076, -3457, -3845, -4614, -4993, -6529, -7297, -7681]
                    : [-769, 769, -1153, 1153, -1538, 1538, -2306, 2306, -2307, 2307, -2689, 2689, -3076, 3076, -3457, 3457, -3845, 3845, -4993, 4993, -6529, 6529, -7297, 7297, -7681, 7681])
                  : (nearCeiling
                    ? [-k1, -2 * k3, -2 * k1, -3 * k1, -ps2, -3 * o256, -1536 * w, -2048 * w, -3 * k3, -4 * k1, -5 * k1]
                    : [k1, -k1, 2 * k3, -2 * k3, 2 * k1, -2 * k1, o64, -o64, ps2, -ps2, 3 * o256, -3 * o256, 1536 * w, -1536 * w, 2048 * w, -2048 * w, 3 * k3, -3 * k3, 3 * k1, -3 * k1])))))))));
    var pinchDeltas = computeDnaDuplexPinches(eng, b, anchorT, ancQ, minSt, engCeil, forbidMap, 5);
    var l05Anti = (isL05 && ancQ && ancQ._l05AntiMap) ? ancQ._l05AntiMap : null;
    function attachAntiMeta(snItem) {
      if (!l05Anti || !snItem) return snItem;
      var inf = l05Anti[snItem.t];
      if (inf) { snItem.antiTwin = Boolean(inf.antiTwin); snItem.prefPol = inf.prefPol; }
      return snItem;
    }
    if ((isCyc24 || isRevBa3 || isL05) && pinchDeltas.length > 0) {
      var pT24 = anchorT + pinchDeltas[0], pD24 = pinchDeltas[0];
      var isAnti0 = Boolean(l05Anti && l05Anti[pT24] && l05Anti[pT24].antiTwin);
      slot0[1] = attachAntiMeta({ t: pT24, dir: pD24 < 0 ? -1 : 1, centered: true, mrs: snMrs, seg: snWin, label: (isAnti0 ? "shell1_dna_antiparallel(" : "shell1_dna_pinch(") + (pD24 >= 0 ? "+" : "") + pD24 + ")" });
    }
    var pinchTail = ((isCyc24 || isRevBa3 || isL05) && pinchDeltas.length > 0) ? pinchDeltas.slice(1) : pinchDeltas;
    var pinchTailCnt = pinchTail.length;
    spares = pinchTail.concat(spares);
    var placed = [], spIdx = 0;
    function isDisj(tVal) {
      if (tVal < minSt || tVal >= engCeil) return false;
      if (forbidMap && (forbidMap[tVal] || (isL05 && isL05PocketUsed(tVal, forbidMap)))) return false;
      for (var pi = 0; pi < placed.length; pi++) if (Math.abs(placed[pi] - tVal) < snWin) return false;
      return true;
    }
    function nextDisj() {
      while (spIdx < spares.length) {
        var isPinchItem = (spIdx < pinchTailCnt);
        var sd = spares[spIdx++];
        var tFwd = isL05 ? snapL05Groove14(anchorT + sd, minSt, engCeil, forbidMap) : (anchorT + sd);
        if (isDisj(tFwd)) return { t: tFwd, d: tFwd - anchorT };
        if (!isPinchItem) {
          var tRev = isL05 ? snapL05Groove14(anchorT - sd, minSt, engCeil, forbidMap) : (anchorT - sd);
          if (isDisj(tRev)) return { t: tRev, d: tRev - anchorT };
        }
      }
      var stepM = Math.max(snWin, 128 * u);
      for (var m = 1; m < 64; m++) {
        var dp = m * stepM;
        var tP1 = isL05 ? snapL05Groove14(anchorT + dp, minSt, engCeil, forbidMap) : (anchorT + dp);
        if (isDisj(tP1)) return { t: tP1, d: tP1 - anchorT };
        var tP2 = isL05 ? snapL05Groove14(anchorT - dp, minSt, engCeil, forbidMap) : (anchorT - dp);
        if (isDisj(tP2)) return { t: tP2, d: tP2 - anchorT };
      }
      return null;
    }
    for (var shD = 0; shD < 2; shD++) {
      for (var slD = 0; slD < perSlot.length; slD++) {
        var snObj = perSlot[slD][shD];
        if (!snObj) continue;
        if (isDisj(snObj.t)) { placed.push(snObj.t); }
        else {
          var rep = nextDisj();
          if (rep) {
            snObj.t = rep.t; snObj.dir = rep.d < 0 ? -1 : 1;
            delete snObj.antiTwin; delete snObj.prefPol;
            attachAntiMeta(snObj);
            snObj.label = "shell" + (shD + 1) + "_" + (rep.d < 0 ? "back(" : "fwd(+") + rep.d + ")";
            placed.push(snObj.t);
          }
        }
      }
    }
    if (addThirdShell) {
      for (var sl3 = 0; sl3 < perSlot.length; sl3++) {
        if (sl3 === 0 && (isL05 || isRim || isCyc24 || isSol384 || isCyc120 || isCyc40)) {
          var jt = silverLowDiscT(eng, b, stepIdx + 1);
          if (isDisj(jt)) {
            var jd = jt - anchorT;
            perSlot[0].push({
              t: jt, dir: jd < 0 ? -1 : 1, centered: true, mrs: sh3Mrs, seg: snWin,
              label: "shell2_silver_gap(" + (jd >= 0 ? "+" : "") + jd + ")"
            });
            placed.push(jt);
            continue;
          }
        }
        var g3 = nextDisj();
        if (g3) {
          perSlot[sl3].push(attachAntiMeta({
            t: g3.t, dir: g3.d < 0 ? -1 : 1, centered: true, mrs: sh3Mrs, seg: snWin,
            label: "shell2_g3(" + (g3.d >= 0 ? "+" : "") + g3.d + ")"
          }));
          placed.push(g3.t);
        }
      }
    }
    var addFourthComb = addThirdShell && (slipsNow >= 1 || biasTrimNow || b >= 1024);
    if (addFourthComb) {
      for (var sl4 = 0; sl4 < perSlot.length; sl4++) {
        var g4 = nextDisj();
        if (g4) {
          perSlot[sl4].push(attachAntiMeta({
            t: g4.t, dir: g4.d < 0 ? -1 : 1, centered: true, mrs: sh4Mrs, seg: snWin,
            label: "shell2_comb4(" + (g4.d >= 0 ? "+" : "") + g4.d + ")"
          }));
          placed.push(g4.t);
        }
      }
    }
    var addFifthComb = addFourthComb && isL05Hi && (lowReserveNow || slipsNow >= 1 || anchorT < 1600);
    if (addFifthComb) {
      var sh5Mrs = Math.max(2, sh4Mrs - 1);
      for (var sl5 = 0; sl5 < perSlot.length; sl5++) {
        var g5 = nextDisj();
        if (g5) {
          perSlot[sl5].push(attachAntiMeta({
            t: g5.t, dir: g5.d < 0 ? -1 : 1, centered: true, mrs: sh5Mrs, seg: snWin,
            label: "shell2_comb5(" + (g5.d >= 0 ? "+" : "") + g5.d + ")"
          }));
          placed.push(g5.t);
        }
      }
    }
    return perSlot;
  }

  var LADDER_BRANCHES = [
    { id: "wave_router", name: "🌊 Coherent 3-Beat Wave ★", fnDelta: function (t0, eng, b, ancType, visMap, prevD, wPh, ancQ) { return computeCoherentWaveDelta(t0, eng, b, prevD, wPh, ancQ, visMap, (eng === "rim_both" || eng === "pell_l05") ? 1 : 0); } },
    { id: "bridge_fwd", name: "🌉 Fwd Partner (+1/+2·w)", fnDelta: function (_, eng, b, ancType) { var u = wheelScale(eng); return (ancType === 2 || ancType === 4) ? u : (2 * u); } },
    { id: "bridge_back", name: "⏪ Back Partner (-1/-2·w)", fnDelta: function (_, eng, b, ancType) { var u = wheelScale(eng); return (ancType === 3 || ancType === 4) ? (-u) : (-2 * u); } },
    { id: "phase_m1", name: "⏪ Back Galois-Prod (-q₁q₂)", fnDelta: function (t0, eng, b) { var u = (eng === "rim_both" || eng === "pell_l05") ? 2 : 1, Q = killerCompoundForEngine(eng) * u; return (t0 > Q + 32) ? (-Q) : reflectCorridorDelta(t0, Q, eng, b); } },
    { id: "killer1", name: "🧬 Fwd Killer-1 (+k₁)", fnDelta: function (t0, eng, b) { return reflectCorridorDelta(t0, killerPrimeForEngine(eng) * ((eng === "rim_both" || eng === "pell_l05") ? 2 : 1), eng, b); } },
    { id: "killer3_fwd", name: "💎 Fwd Killer-3 (+k₃)", fnDelta: function (t0, eng, b) { return reflectCorridorDelta(t0, killer3ForEngine(eng), eng, b); } },
    { id: "killer3_back", name: "⏪ Back Killer-3 (-k₃)", fnDelta: function (_, eng) { return -killer3ForEngine(eng); } },
    { id: "killer_prod", name: "🧬 Fwd Killer-Prod (+q₁q₂)", fnDelta: function (t0, eng, b) { return reflectCorridorDelta(t0, killerCompoundForEngine(eng) * ((eng === "rim_both" || eng === "pell_l05") ? 2 : 1), eng, b); } },
    { id: "orbit256", name: "🚀 Fwd Orbit 4× (+256·w)", fnDelta: function (t0, eng, b) { return reflectCorridorDelta(t0, (eng === "cyc384" && b < 1792) ? 64 : (256 * wheelScale(eng)), eng, b); } },
    { id: "orbit512", name: "🌌 Fwd Orbit 8× (+512·w)", fnDelta: function (t0, eng, b) { var d = eng === "proth" ? 3780 : ((eng === "cyc384" && b < 1792) ? 128 : (512 * wheelScale(eng))); return reflectCorridorDelta(t0, d, eng, b); } },
    { id: "back_orbit512", name: "⏪ Back Orbit 8× (-512·w)", fnDelta: function (t0, eng, b) { var d = eng === "proth" ? 3780 : ((eng === "cyc384" && b < 1792) ? 128 : (512 * wheelScale(eng))); return reflectCorridorDelta(t0, -d, eng, b); } },
    { id: "orbit1024", name: "🌌 Fwd Orbit 16× (+1024·w)", fnDelta: function (t0, eng, b) { var d = eng === "proth" ? 4830 : ((eng === "cyc384" && b < 1792) ? 192 : (1024 * wheelScale(eng))); return reflectCorridorDelta(t0, d, eng, b); } },
    { id: "post_sieve", name: "🚀 Compact Galois (±ps₁)", fnDelta: function (t0, eng, b) { return reflectCorridorDelta(t0, postSieveBoundaryKiller(eng, b), eng, b); } },
    { id: "post_sieve2", name: "🚀 Compact Galois (±ps₂)", fnDelta: function (t0, eng, b) { return reflectCorridorDelta(t0, postSieve2ForEngine(eng, b), eng, b); } },
    { id: "back_long", name: "⏪ Back Long (-ps₁)", fnDelta: function (t0, eng, b) { var ps = postSieveBoundaryKiller(eng, b); return (t0 > ps + 32) ? (-ps) : reflectCorridorDelta(t0, -256 * wheelScale(eng), eng, b); } },
    { id: "rand_ctrl", name: "🎲 Random-Probe (Ctrl)", fnDelta: function (t0, eng, b) { var r = cryptoRandUint(), w = wheelScale(eng), ceil = wireCeilingForEngine(eng, b); var mag = (8 + (r % Math.max(16, Math.floor(ceil / (3 * w))))) * w; return (t0 + mag >= ceil && t0 > mag + 16) ? (-mag) : (((r & 0x8000) && t0 > mag + 16) ? (-mag) : mag); } }
  ];

  function parseHex64PairLocal(hex) {
    var h = String(hex || "0").replace(/^0x/i, "").padStart(16, "0");
    if (h.length > 16) h = h.slice(h.length - 16);
    return [parseInt(h.slice(8, 16), 16) >>> 0, parseInt(h.slice(0, 8), 16) >>> 0];
  }
  function bitFromPair64Local(pair, s) {
    if (s < 0 || s >= 64) return false;
    return s < 32 ? (((pair[0] >>> s) & 1) === 1) : (((pair[1] >>> (s - 32)) & 1) === 1);
  }
  function analyzeGateEdge(maskHex, slotTheta, isRimStep2, prevMaskHex, subHint) {
    if (!maskHex) return { short: "1-Slot Gate", kind: "pinpoint", typeId: 1, subId: 14, alive: 32, detail: "Single-candidate pinpoint gate" };
    var u = isRimStep2 ? 2 : 1, maxSteps = isRimStep2 ? 31 : 63;
    var mPair = parseHex64PairLocal(maskHex), mPrevPair = prevMaskHex ? parseHex64PairLocal(prevMaskHex) : [0, 0];
    var aliveCount = 0, sStart = isRimStep2 ? (slotTheta & 1) : 0;
    for (var s = sStart; s < 64; s += u) if (bitFromPair64Local(mPair, s)) aliveCount++;
    function bitAt(off) {
      if (off >= 0 && off < 64) return bitFromPair64Local(mPair, off);
      if (off < 0 && prevMaskHex && off >= -64) return bitFromPair64Local(mPrevPair, off + 64);
      if (off >= 64 && subHint) {
        var hTp = Math.floor(subHint / 10), hSub = subHint % 10;
        if (off === slotTheta + u) return (hTp === 2 || hTp === 4);
        if (off === slotTheta + 2 * u) {
          if (hTp === 1) return (hSub === 1 || hSub === 2);
          if (hTp === 2 || hTp === 4) return (hSub === 3 || hSub === 4);
          if (hTp === 3) return (hSub === 2 || hSub === 3);
        }
      }
      return false;
    }
    var leftSteps = 0, rightSteps = 0;
    while (leftSteps < maxSteps && bitAt(slotTheta - (leftSteps + 1) * u)) leftSteps++;
    while (rightSteps < maxSteps && bitAt(slotTheta + (rightSteps + 1) * u)) rightSteps++;
    var l2Comp = !bitAt(slotTheta - 2 * u), r2Comp = !bitAt(slotTheta + 2 * u);
    var width = leftSteps + 1 + rightSteps, kind, tag, typeId, subId;
    if (width === 1) {
      tag = "pinpoint"; typeId = 1;
      subId = (l2Comp && r2Comp) ? 14 : (l2Comp ? 12 : (r2Comp ? 13 : 11));
      kind = (subId === 14 ? "1D: DeepPin [██●██]" : (subId === 12 ? "1B: RBrdgPin [██●█○]" : (subId === 13 ? "1C: LBrdgPin [○█●██]" : "1A: DblBrdg [○█●█○]")));
    } else if (leftSteps === 0) {
      tag = "entry"; typeId = 2;
      subId = (l2Comp && r2Comp) ? 21 : (r2Comp ? 22 : (!l2Comp ? 23 : 24));
      kind = (subId === 21 ? "2A: DeepPairE [██●○█]" : (subId === 22 ? "2B: BrdgPairE [○█●○█]" : (subId === 23 ? "2C: BrdgArcE [○█●○○]" : "2D: DeepArcE [██●○○]"))) + " (1/" + width + ")";
    } else if (rightSteps === 0) {
      tag = "exit"; typeId = 3;
      subId = (l2Comp && r2Comp) ? 31 : (l2Comp ? 32 : (!r2Comp ? 33 : 34));
      kind = (subId === 31 ? "3A: DeepPairX [█○●██]" : (subId === 32 ? "3B: BrdgPairX [█○●█○]" : (subId === 33 ? "3C: BrdgArcX [○○●█○]" : "3D: DeepArcX [○○●██]"))) + " (" + width + "/" + width + ")";
    } else {
      tag = "interior"; typeId = 4;
      subId = (l2Comp && r2Comp) ? 41 : (r2Comp ? 42 : (l2Comp ? 43 : 44));
      kind = (subId === 41 ? "4A: SymCtr [█○●○█]" : (subId === 42 ? "4B: RWallCtr [○○●○█]" : (subId === 43 ? "4C: LWallCtr [█○●○○]" : "4D: WideCtr [○○●○○]"))) + " (" + (leftSteps + 1) + "/" + width + ")";
    }
    var denom = isRimStep2 ? 32 : 64;
    var sieved10 = Math.trunc(((denom - aliveCount) * 1000 + (denom >> 1)) / denom);
    return {
      short: kind, kind: tag, typeId: typeId, subId: subId, alive: aliveCount,
      detail: kind + " • Open Sieve Survivors: " + aliveCount + "/" + denom + " slots (" + fmtFixedInt(sieved10, 1) + "% sieved)"
    };
  }

  function ensureGateEdgeStr(pObj, engHint) {
    if (!pObj) return null;
    var ph = String(pObj.phase || ""), eh = String(engHint || "");
    var isRim = (eh === "rim_both" || eh === "pell_l05") || (ph.indexOf("15:8_Rim") === 0) || (ph.indexOf("Rosetta_L05_") === 0);
    var isProthGroove = ((eh === "proth" || ph.indexOf("Proth_") === 0) && pObj.grooveStepUnit === 15 && pObj.primeSubId);
    if (isProthGroove) {
      var gMap = {
        11: "1A: Groove-Pin [█●█○] (u=15)", 12: "1B: Groove-Pin [█●██] (u=15)",
        21: "2A: Groove-Entry [█●○█] (u=15)", 22: "2B: Groove-Entry [█●○○] (u=15)",
        31: "3A: Groove-Exit [○●█○] (u=15)",  32: "3B: Groove-Exit [○●██] (u=15)",
        41: "4A: Groove-Dot [○●○█] (u=15)",   42: "4B: Groove-Dot [○●○○] (u=15)"
      };
      pObj.gateEdgeStr = gMap[pObj.primeSubId] || "1B: Groove-Pin [█●██] (u=15)";
      return { short: pObj.gateEdgeStr, kind: pObj.primeType || "pinpoint", typeId: pObj.primeTypeId || 1, subId: pObj.primeSubId, alive: 16, detail: pObj.gateEdgeStr };
    }
    if (pObj.ringMasks && pObj.ringMasks.length === 6 && pObj.ringMasks[5]) {
      var sl = (((pObj.tStep || 0) % 64) + 64) % 64;
      var gi = analyzeGateEdge(pObj.ringMasks[5], sl, isRim, pObj.ringMasks[4], pObj.primeSubId || 0);
      pObj.gateEdgeStr = gi.short;
      return gi;
    }
    if (!pObj.gateEdgeStr) {
      if (eh === "mersenne_ll" || ph.indexOf("Mersenne_M_") === 0) pObj.gateEdgeStr = "LL-Proven Exponent";
      else if (ph.indexOf("Keystone_") === 0) pObj.gateEdgeStr = "16-Slot Keystone Pin";
      else pObj.gateEdgeStr = "Certified Gate";
    }
    return { short: pObj.gateEdgeStr, kind: "pinpoint", typeId: 1, subId: 12, alive: isRim ? 16 : 32, detail: pObj.gateEdgeStr };
  }

  function createFifoWorkerPool(numWorkers) {
    var IK = root.DQFCore.installKernel;
    installExperimentalEngines(root.DQF);
    var N = numWorkers || 7;
    var workers = new Array(N), active = new Array(N), queues = new Array(N), slotSieveLim = new Array(N);
    for (var qi = 0; qi < N; qi++) { active[qi] = null; queues[qi] = []; slotSieveLim[qi] = 131072; }
    var blobUrl = null, directMode = false, taskSeq = 1, sharedMax = 131072, sharedPack = null, sieveChain = Promise.resolve(null);
    var sabCancel = (typeof SharedArrayBuffer !== "undefined") ? new SharedArrayBuffer(N * 4) : null;
    var cancelView = sabCancel ? new Int32Array(sabCancel) : null;

    function buildSrc() {
      var kernelBoot = (root.DQFCore && typeof root.DQFCore.buildKernelSource === "function")
        ? (root.DQFCore.buildKernelSource("self") + "\n")
        : ("(" + IK.toString() + ")(self);\n");
      return (
        '"use strict";\n' +
        kernelBoot +
        '(' + installExperimentalEngines.toString() + ')(self.DQF);\n' +
        '(function(){\n' +
        '  var D = self.DQF;\n' +
        '  self.onmessage = function(e){\n' +
        '    var d = e.data || {}, taskId = d.taskId;\n' +
        '    try {\n' +
        '      if (d.cmd === "init_cancel") { D._slotId = d.slot | 0; D._cancelArr = d.sab ? new Int32Array(d.sab) : null; return; }\n' +
        '      if (d.cmd === "ping") { self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
        '      if (d.cmd === "build_sieve") {\n' +
        '        var t0 = D.nowUs(), pk = D.getCyc24RootPack(d.limit);\n' +
        '        self.postMessage({ type: "done", taskId: taskId, result: { limit: pk.limit, count: pk.count, ms: D.elapsedMs(t0), pack: pk.data.slice(0, pk.count * 5) } });\n' +
        '        return;\n' +
        '      }\n' +
        '      if (d.cmd === "inject_sieve") { D.injectSharedCyc24Pack(d.limit, d.pack); self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
        '      if (d.cmd === "call") {\n' +
        '        D._cancelEpoch = D._cancelArr ? Atomics.load(D._cancelArr, D._slotId) : 0;\n' +
        '        D.setWorkerHook(null);\n' +
        '        var res = D[d.fn].apply(D, d.args || []);\n' +
        '        self.postMessage({ type: "done", taskId: taskId, result: res });\n' +
        '        return;\n' +
        '      }\n' +
        '      if (d.cmd === "upgrade_bpsw") {\n' +
        '        var tu = D.nowUs(), okU = D.certifyPrime(D.zFromDec(d.primeStr), false);\n' +
        '        self.postMessage({ type: "done", taskId: taskId, result: { ok: okU, ms: D.elapsedMs(tu) } });\n' +
        '        return;\n' +
        '      }\n' +
        '      if (d.cmd === "decode_wire") {\n' +
        '        var rawW = D.hexToBytes(d.hex);\n' +
        '        if (rawW[0] === 0x03 && rawW[rawW.length - 1] === 0x9E) {\n' +
        '          var m3 = D.decodeMersenneMode3(rawW), r10 = Math.trunc((m3.exponent * 10) / Math.max(1, m3.payloadBits));\n' +
        '          self.postMessage({ type: "done", taskId: taskId, result: { text: "[MODE-3 MERSENNE VERIFIED ✓]\\nExponent P : " + m3.exponent.toLocaleString() + " (~" + m3.approxDigits.toLocaleString() + " digits)\\nPayload    : " + m3.payloadBits + " bits (" + Math.trunc(r10 / 10) + "." + (r10 % 10) + ":1)" } });\n' +
        '          return;\n' +
        '        }\n' +
        '        var dec = null, lErr = null;\n' +
        '        for (var s = 0; s < 16; s++) { try { dec = D.decodeDescriptor(rawW, s); break; } catch (ex) { if (s === 0) lErr = ex; } }\n' +
        '        if (!dec) throw (lErr || new Error("Chiral16 Mismatch"));\n' +
        '        var cOk = D.certifyPrime(dec.prime, dec.targetBits >= 4096);\n' +
        '        self.postMessage({ type: "done", taskId: taskId, result: { text: "[STATELESS WIRE & CHIRAL16 VERIFIED ✓]\\nFrame  : " + dec.frameType + "\\nSize   : " + dec.targetBits + " bits | Step t = " + dec.tStep + "\\nTag16  : 0x" + dec.tag16.toString(16).padStart(4, "0").toUpperCase() + " | Certified Prime: " + cOk + "\\nPrime p: " + dec.prime.toString(10) } });\n' +
        '        return;\n' +
        '      }\n' +
        '      if (d.cmd === "heal_wire") {\n' +
        '        var h = D.healSisoWireBlob(new Uint8Array(d.bytes));\n' +
        '        self.postMessage({ type: "done", taskId: taskId, result: { healedHex: D.bytesToHex(h.healedBytes), flippedByte: h.flippedByte, flippedBit: h.flippedBit } });\n' +
        '        return;\n' +
        '      }\n' +
        '      throw new Error("Unknown cmd: " + d.cmd);\n' +
        '    } catch (err) { self.postMessage({ type: "err", taskId: taskId, error: err && err.message ? err.message : String(err) }); }\n' +
        '  };\n' +
        '})();\n'
      );
    }
    function getUrl() { if (!blobUrl) blobUrl = URL.createObjectURL(new Blob([buildSrc()], { type: "application/javascript" })); return blobUrl; }
    function hardRespawnSlot(s) {
      if (workers[s]) { try { workers[s].terminate(); } catch (_) {} }
      spawn(s);
    }
    function pump(slot) {
      var cur = active[slot];
      if (cur) {
        if (cur.softCanceled && queues[slot].length > 0 && !cur.urgentTimer) {
          cur.urgentTimer = setTimeout(function () {
            if (active[slot] === cur) {
              if (cur.killTimer) clearTimeout(cur.killTimer);
              active[slot] = null; hardRespawnSlot(slot); pump(slot);
            }
          }, cancelView ? 90 : 300);
        }
        return;
      }
      if (!queues[slot].length) return;
      var head = queues[slot][0];
      if (head.msg && head.msg.cmd === "call" && sharedPack && sharedMax > (slotSieveLim[slot] || 131072)) {
        var injId = taskSeq++;
        queues[slot].unshift({
          taskId: injId, isSystem: true,
          msg: { cmd: "inject_sieve", limit: sharedMax, pack: sharedPack, taskId: injId },
          resolve: function () {}, reject: function () {}
        });
      }
      var item = queues[slot].shift(); active[slot] = item; workers[slot].postMessage(item.msg);
    }
    function spawn(slot) {
      var w = new Worker(getUrl()); active[slot] = null; slotSieveLim[slot] = 131072;
      if (sabCancel) w.postMessage({ cmd: "init_cancel", slot: slot, sab: sabCancel });
      w.onmessage = function (e) {
        var m = e.data || {}, cur = active[slot];
        if (!cur || cur.taskId !== m.taskId) return;
        if (cur.killTimer) clearTimeout(cur.killTimer);
        if (cur.urgentTimer) clearTimeout(cur.urgentTimer);
        active[slot] = null;
        if (m.type === "done" && cur.msg && (cur.msg.cmd === "inject_sieve" || cur.msg.cmd === "build_sieve")) {
          var sL = (m.result && m.result.limit) ? m.result.limit : (cur.msg.limit || 131072);
          if (sL > (slotSieveLim[slot] || 131072)) slotSieveLim[slot] = sL;
        }
        if (!cur.softCanceled) {
          if (m.type === "done") cur.resolve(m.result); else cur.reject(new Error(m.error || "Worker error"));
        }
        pump(slot);
      };
      w.onerror = function (err) {
        var cur = active[slot];
        if (cur && cur.killTimer) clearTimeout(cur.killTimer);
        if (cur && cur.urgentTimer) clearTimeout(cur.urgentTimer);
        active[slot] = null;
        if (cur && !cur.softCanceled) cur.reject(new Error(err.message || "Worker runtime error"));
        pump(slot);
      };
      workers[slot] = w;
    }
    function pickLeastLoadedSlot() {
      var best = 0, bestLoad = (active[0] ? 1 : 0) + queues[0].length;
      for (var i = 1; i < N; i++) { var ld = (active[i] ? 1 : 0) + queues[i].length; if (ld < bestLoad) { best = i; bestLoad = ld; } }
      return best;
    }
    function exec(slot, payload) {
      if (directMode) {
        return new Promise(function (resolve, reject) {
          setTimeout(function () {
            try {
              var D = root.DQF;
              if (payload.cmd === "call") resolve(D[payload.fn].apply(D, payload.args || []));
              else if (payload.cmd === "ping") resolve({ ok: true });
              else if (payload.cmd === "build_sieve") { var pk = D.getCyc24RootPack(payload.limit); resolve({ limit: pk.limit, count: pk.count, ms: 1, pack: pk.data.slice(0, pk.count * 5) }); }
              else if (payload.cmd === "inject_sieve") resolve({ ok: true });
              else if (payload.cmd === "upgrade_bpsw") { var t0 = nowUsInt(); resolve({ ok: D.certifyPrime(D.zFromDec(payload.primeStr), false), ms: elapsedMsInt(t0) }); }
              else if (payload.cmd === "decode_wire") {
                var rawW = D.hexToBytes(payload.hex);
                if (rawW[0] === 0x03 && rawW[rawW.length - 1] === 0x9E) {
                  var m3 = D.decodeMersenneMode3(rawW), r10 = Math.trunc((m3.exponent * 10) / Math.max(1, m3.payloadBits));
                  resolve({ text: "[MODE-3 MERSENNE VERIFIED ✓]\nExponent P : " + m3.exponent.toLocaleString() + " (~" + m3.approxDigits.toLocaleString() + " digits)\nPayload    : " + m3.payloadBits + " bits (" + fmtFixedInt(r10, 1) + ":1)" });
                } else {
                  var dec = null, lErr = null;
                  for (var s = 0; s < 16; s++) { try { dec = D.decodeDescriptor(rawW, s); break; } catch (ex) { if (s === 0) lErr = ex; } }
                  if (!dec) throw (lErr || new Error("Chiral16 Mismatch"));
                  var cOk = D.certifyPrime(dec.prime, dec.targetBits >= 4096);
                  resolve({ text: "[STATELESS WIRE & CHIRAL16 VERIFIED ✓]\nFrame  : " + dec.frameType + "\nSize   : " + dec.targetBits + " bits | Step t = " + dec.tStep + "\nTag16  : 0x" + dec.tag16.toString(16).padStart(4, "0").toUpperCase() + " | Certified Prime: " + cOk + "\nPrime p: " + dec.prime.toString(10) });
                }
              } else if (payload.cmd === "heal_wire") {
                var h = D.healSisoWireBlob(new Uint8Array(payload.bytes));
                resolve({ healedHex: D.bytesToHex(h.healedBytes), flippedByte: h.flippedByte, flippedBit: h.flippedBit });
              } else reject(new Error("Unknown cmd: " + payload.cmd));
            } catch (ex) { reject(ex); }
          }, 4);
        });
      }
      return new Promise(function (resolve, reject) {
        var s = (slot >= 0 && slot < N) ? slot : pickLeastLoadedSlot(), tid = taskSeq++, msg = {}, isSys = Boolean(payload && payload._sys);
        for (var k in payload) if (k !== "_sys" && Object.prototype.hasOwnProperty.call(payload, k)) msg[k] = payload[k];
        msg.taskId = tid;
        queues[s].push({ taskId: tid, isSystem: isSys, msg: msg, resolve: resolve, reject: reject });
        pump(s);
      });
    }
    function abortSlots(slots, reason) {
      if (directMode) return;
      for (var i = 0; i < slots.length; i++) {
        (function (s) {
          if (s < 0 || s >= N) return;
          var cur = active[s], kept = [], qCopy = [];
          for (var x = 0; x < queues[s].length; x++) {
            if (queues[s][x].isSystem) kept.push(queues[s][x]);
            else qCopy.push(queues[s][x]);
          }
          queues[s] = kept;
          if (!cur && !qCopy.length) return;
          var err = new Error(reason || "Aborted"); err.aborted = true;
          for (var qi = 0; qi < qCopy.length; qi++) qCopy[qi].reject(err);
          if (!cur || cur.isSystem) return;
          if (reason === "Won") {
            if (!cur.softCanceled) { cur.softCanceled = true; cur.reject(err); }
            if (cancelView) Atomics.add(cancelView, s, 1);
            else if (!cur.killTimer) {
              cur.killTimer = setTimeout(function () {
                if (active[s] === cur) {
                  if (cur.urgentTimer) clearTimeout(cur.urgentTimer);
                  active[s] = null; hardRespawnSlot(s); pump(s);
                }
              }, 1800);
            }
          } else {
            if (cur.killTimer) clearTimeout(cur.killTimer);
            if (cur.urgentTimer) clearTimeout(cur.urgentTimer);
            active[s] = null; hardRespawnSlot(s);
            if (!cur.softCanceled) cur.reject(err);
            pump(s);
          }
        })(slots[i]);
      }
    }
    function barrier() {
      if (directMode) return Promise.resolve();
      var ps = []; for (var s = 0; s < N; s++) ps.push(exec(s, { cmd: "ping" }).catch(function () {}));
      return Promise.all(ps);
    }
    function formatSieveLabel(lim) {
      if (lim >= 1048576) return fmtFixedInt(Math.trunc((lim * 10 + 524288) / 1048576), 1) + "M";
      if (lim >= 524288) return "524K";
      if (lim >= 262144) return "262K";
      return "131K";
    }
    function ensureSharedSieve(bits, gearVal, onStatus) {
      var needed = root.DQF.resolveCycSieveLimit(bits, gearVal);
      if (needed <= sharedMax) {
        if (!directMode && sharedPack) {
          var syncJobs = [];
          for (var ss = 0; ss < N; ss++) {
            if ((slotSieveLim[ss] || 131072) < sharedMax) syncJobs.push(exec(ss, { cmd: "inject_sieve", limit: sharedMax, pack: sharedPack, _sys: true }));
          }
          if (syncJobs.length) return Promise.all(syncJobs).then(function () { return null; });
        }
        if (onStatus) onStatus("Sieve: " + formatSieveLabel(sharedMax) + " Shared");
        return Promise.resolve(null);
      }
      sieveChain = sieveChain.catch(function () {}).then(async function () {
        if (needed <= sharedMax) return null;
        if (onStatus) onStatus("Building " + formatSieveLabel(needed) + " Sieve (1×)...");
        var built = await exec(0, { cmd: "build_sieve", limit: needed, _sys: true });
        root.DQF.injectSharedCyc24Pack(built.limit, built.pack);
        if (!directMode) {
          var jobs = []; for (var s = 1; s < N; s++) jobs.push(exec(s, { cmd: "inject_sieve", limit: built.limit, pack: built.pack, _sys: true }));
          await Promise.all(jobs);
        }
        sharedPack = built.pack;
        sharedMax = built.limit;
        if (onStatus) onStatus("Sieve: " + formatSieveLabel(built.limit) + " Shared");
        return built;
      });
      return sieveChain;
    }
    function boot() {
      var t0 = nowUsInt();
      try {
        for (var i = 0; i < N; i++) spawn(i);
        var ps = []; for (var c = 0; c < N; c++) ps.push(exec(c, { cmd: "ping" }));
        var bootGuard = new Promise(function (_, rej) { setTimeout(function () { rej(new Error("BootTimeout")); }, 1800); });
        return Promise.race([Promise.all(ps), bootGuard]).then(function () { return { ok: true, workers: N, ms: elapsedMsInt(t0) }; })
          .catch(function () {
            directMode = true;
            for (var k = 0; k < N; k++) { if (workers[k]) { try { workers[k].terminate(); } catch (_) {} } active[k] = null; queues[k] = []; }
            return { ok: true, workers: 1, ms: elapsedMsInt(t0), direct: true };
          });
      } catch (_) { directMode = true; return Promise.resolve({ ok: true, workers: 1, ms: 1, direct: true }); }
    }
    return { numWorkers: N, isDirect: function () { return directMode; }, hasSabCancel: function () { return Boolean(cancelView); }, boot: boot, exec: exec, abortSlots: abortSlots, barrier: barrier, ensureSharedSieve: ensureSharedSieve };
  }

  function dispatchEngineRun(pool, eng, bits, sGear, startStep, slotFilter, fast, timeoutOrSpec) {
    return new Promise(function (resolve, reject) {
      var t0 = nowUsInt(), timer = null, done = false;
      var budgetLimit = (typeof timeoutOrSpec === "number" && timeoutOrSpec > 0)
        ? timeoutOrSpec
        : ((timeoutOrSpec && typeof timeoutOrSpec === "object" && timeoutOrSpec.timeoutMs > 0) ? timeoutOrSpec.timeoutMs : 0);
      if (budgetLimit > 0) {
        timer = setTimeout(function () {
          if (done) return; done = true;
          pool.abortSlots([0, 1, 2, 3, 4, 5, 6], "BudgetTimeout");
          var te = new Error("BudgetTimeout"); te.isTimeout = true; reject(te);
        }, budgetLimit);
      }
      function finishOk(res, winSlot) {
        if (done) return; done = true; clearTimeout(timer);
        var du = elapsedUsInt(t0);
        res.wallUs = du;
        res.wallMs = Math.trunc((du + 500) / 1000);
        resolve({ winner: res, winSlot: winSlot });
      }
      function finishErr(err) { if (done) return; done = true; clearTimeout(timer); reject(err); }

      function striped7(fn, baseArgs) {
        var harmObj = (timeoutOrSpec && typeof timeoutOrSpec === "object") ? timeoutOrSpec : null;
        var isHarm = Boolean(harmObj && !harmObj.noSnipers);
        var ancCode = harmObj ? (harmObj.anchorSubId || 12) : 12;
        var ancT = (harmObj && typeof harmObj.anchorT === "number") ? harmObj.anchorT : startStep;
        var minFloor = (harmObj && typeof harmObj.minStep === "number") ? harmObj.minStep : ((eng === "rim_both" || eng === "pell_l05") ? 1 : 0);
        var forbidArr = (harmObj && Array.isArray(harmObj.forbid)) ? harmObj.forbid : [ancT];
        var hotAncT = (harmObj && typeof harmObj.hotAnchorT === "number") ? harmObj.hotAnchorT : ancT;
        var prevDlt = (harmObj && typeof harmObj.prevDelta === "number") ? harmObj.prevDelta : 0;
        var snMrsOvr = (harmObj && typeof harmObj.sniperMrs === "number") ? harmObj.sniperMrs : 0;
        var fMap = Object.create(null);
        for (var fmi = 0; fmi < forbidArr.length; fmi++) fMap[forbidArr[fmi]] = true;
        var perSlotSnipers = isHarm ? buildMultiShellSnipersForEngine(eng, bits, sGear, ancT, ancCode, minFloor, hotAncT, prevDlt, harmObj ? harmObj.wavePhase : undefined, harmObj ? harmObj.ancQ : null, fMap, snMrsOvr) : null;
        var fbBase = startStep, fin = 0, laneCnt = (pool.isDirect && pool.isDirect()) ? 1 : 7;
        var ancQArg = harmObj ? (harmObj.ancQ || null) : null;
        var forbidRailsObj = (harmObj && harmObj.forbidRails && typeof harmObj.forbidRails === "object") ? harmObj.forbidRails : null;
        var doWobble = Boolean(harmObj && harmObj.harvestSiblings && eng === "pell_l05");
        var useSegChunks = Boolean(!(pool.hasSabCancel && pool.hasSabCancel()) && !(pool.isDirect && pool.isDirect()));
        function launchFallbackWave() {
          var finFb = 0;
          for (var sf = 0; sf < laneCnt; sf++) {
            (function (slot) {
              if (!useSegChunks) {
                var fbCap = { mrCap: 0, harvestWobble: doWobble, dir: 1, minStep: minFloor, forbid: forbidArr, forbidRails: forbidRailsObj, fallbackStart: fbBase, ancQ: ancQArg };
                pool.exec(slot, { cmd: "call", fn: fn, args: baseArgs.concat([slot, laneCnt, fbCap]) }).then(function (res) {
                  if (done) return;
                  var los = []; for (var c = 0; c < laneCnt; c++) if (c !== slot) los.push(c);
                  pool.abortSlots(los, "Won");
                  if (doWobble && res && Array.isArray(res.wobbleSiblings) && res.wobbleSiblings.length) res.hotSiblings = res.wobbleSiblings.slice();
                  res.stage = isHarm ? "shell3_coherent_striped7" : "std_striped7";
                  finishOk(res, slot);
                }).catch(function (e) {
                  if (done) return;
                  if (e && e.aborted) { finishErr(e); return; }
                  if (++finFb === laneCnt) finishErr(e);
                });
                return;
              }
              var oneSegCapMr = bits >= 3072 ? 8 : (bits >= 2048 ? 14 : 24);
              function stepFb(curBase, accMr, wrapCnt) {
                if (done) return;
                var segCap = { mrCap: 0, harvestWobble: doWobble, oneSeg: true, oneSegMrCap: oneSegCapMr, wrapCount: wrapCnt || 0, dir: 1, minStep: minFloor, forbid: forbidArr, forbidRails: forbidRailsObj, fallbackStart: curBase, ancQ: ancQArg };
                var callArgs = baseArgs.slice();
                callArgs[callArgs.length - 2] = curBase;
                pool.exec(slot, { cmd: "call", fn: fn, args: callArgs.concat([slot, laneCnt, segCap]) }).then(function (res) {
                  if (done) return;
                  if (res && res.hit) {
                    var losSeg = []; for (var cs = 0; cs < laneCnt; cs++) if (cs !== slot) losSeg.push(cs);
                    pool.abortSlots(losSeg, "Won");
                    res.mrCalls = (res.mrCalls || 0) + accMr;
                    if (doWobble && Array.isArray(res.wobbleSiblings) && res.wobbleSiblings.length) res.hotSiblings = res.wobbleSiblings.slice();
                    res.stage = isHarm ? "shell3_coherent_striped7" : "std_striped7";
                    finishOk(res, slot);
                    return;
                  }
                  var nxt = (res && typeof res.nextSegBase === "number") ? res.nextSegBase : (curBase + 512);
                  var nxtW = (res && typeof res.nextWraps === "number") ? res.nextWraps : (wrapCnt || 0);
                  stepFb(nxt, accMr + ((res && res.mrCalls) || 0), nxtW);
                }).catch(function (e) {
                  if (done) return;
                  if (e && e.aborted) { finishErr(e); return; }
                  if (++finFb === laneCnt) finishErr(e);
                });
              }
              stepFb(fbBase, 0, 0);
            })(sf);
          }
        }
        if (isHarm) {
          // v12.20/v12.46 7-Core Bounded Comb-Sniper + Exonuclease Wave: runs under both SharedArrayBuffer & file://!
          var snJobs = [];
          for (var sw = 0; sw < laneCnt; sw++) {
            (function (slot) {
              var slList = (laneCnt === 1 && slot === 0)
                ? (perSlotSnipers[0] || []).concat((perSlotSnipers[1] || []).slice(0, 2), (perSlotSnipers[2] || []).slice(0, 2), (perSlotSnipers[3] || []).slice(0, 2))
                : (perSlotSnipers[slot] || []);
              var slotSnMr = 0;
              for (var si = 0; si < slList.length; si++) slotSnMr += (slList[si].mrs || 1);
              var snCap = { mrCap: Math.max(1, slotSnMr), sniperOnly: true, harvestWobble: doWobble, dir: 1, minStep: minFloor, forbid: forbidArr, forbidRails: forbidRailsObj, snipers: slList, fallbackStart: fbBase, ancQ: ancQArg };
              snJobs.push(pool.exec(slot, { cmd: "call", fn: fn, args: baseArgs.concat([slot, laneCnt, snCap]) }).then(function (r) {
                return { slot: slot, res: r };
              }));
            })(sw);
          }
          Promise.all(snJobs).then(function (outs) {
            if (done) return;
            var snHits = [];
            for (var oi = 0; oi < outs.length; oi++) {
              var o = outs[oi];
              if (o && o.res && o.res.hit && String(o.res.stage || "").indexOf("shell3_") !== 0) snHits.push(o);
            }
            var useQuadSort = Boolean(ancQArg && typeof ancQArg.targetSign === "number" && slotFilter === 4);
            function resQuadCost(rObj) {
              if (!useQuadSort || !rObj) return 0;
              var tpQ = rObj.primeTypeId || (ensureGateEdgeStr(rObj, eng).typeId) || 1;
              var subQ = rObj.primeSubId || (tpQ * 10 + 1);
              var sgQ = (tpQ === 2) ? -1 : ((tpQ === 3) ? 1 : 0);
              var tSgQ = ancQArg.targetSign, lSgQ = ancQArg.lastSign || 0, zStQ = ancQArg.zeroStreak || 0, cVelQ = ancQArg.chiralVel || 1;
              var baseM;
              if (tSgQ === 1 || tSgQ === -1) {
                if (sgQ === tSgQ) baseM = 0;
                else if (zStQ >= 2) baseM = (sgQ === -tSgQ) ? 10 : 20;
                else baseM = (sgQ === 0) ? 10 : 20;
              } else {
                baseM = (sgQ === 0) ? 0 : ((sgQ === -lSgQ) ? 10 : 22);
              }
              if (sgQ === 0) {
                if (subQ === 11 || subQ === 14 || subQ === 41 || subQ === 44) baseM += 0;
                else if ((cVelQ === 1 && (subQ === 12 || subQ === 42)) || (cVelQ === -1 && (subQ === 13 || subQ === 43))) baseM += 1;
                else baseM += 3;
                if (eng === "rim_both" && ancQArg.rimRailSign) {
                  var phQ = String(rObj.phase || "");
                  var rSgQ = phQ.indexOf("15:8_Rim_mersenne") === 0 ? 1 : (phQ.indexOf("15:8_Rim_fermat") === 0 ? -1 : 0);
                  if (rSgQ === ancQArg.rimRailSign) baseM += 2;
                }
              }
              return baseM;
            }
            var WC_COMP = { 12: 13, 13: 12, 42: 43, 43: 42, 21: 31, 31: 21, 22: 32, 32: 22, 23: 33, 33: 23, 24: 34, 34: 24, 11: 11, 14: 14, 41: 41, 44: 44 };
            var wantWcSub = (ancQArg && WC_COMP[ancQArg.anchorSubId || 14]) || 0;
            function wcTieCost(rObj) {
              var sId = (rObj && rObj.primeSubId) || 0;
              return (sId && sId === wantWcSub) ? 0 : 1;
            }
            if (snHits.length > 0) {
              snHits.sort(function (a, b) {
                var ma = a.res.mrCalls || 1, mb = b.res.mrCalls || 1;
                if (useQuadSort) {
                  var ba = ma <= 2 ? 0 : (ma - 1), bb = mb <= 2 ? 0 : (mb - 1);
                  if (ba !== bb) return ba - bb;
                  var qa = resQuadCost(a.res), qb = resQuadCost(b.res);
                  if (qa !== qb) return qa - qb;
                }
                return (ma - mb) || (wcTieCost(a.res) - wcTieCost(b.res)) || (a.slot - b.slot);
              });
              var wRes = snHits[0].res;
              if (harmObj && harmObj.harvestSiblings) {
                var sibs = [];
                if (Array.isArray(wRes.wobbleSiblings)) {
                  for (var wi0 = 0; wi0 < wRes.wobbleSiblings.length; wi0++) sibs.push(wRes.wobbleSiblings[wi0]);
                }
                for (var hi = 1; hi < snHits.length; hi++) {
                  sibs.push(snHits[hi].res);
                  if (Array.isArray(snHits[hi].res.wobbleSiblings)) {
                    for (var wih = 0; wih < snHits[hi].res.wobbleSiblings.length; wih++) sibs.push(snHits[hi].res.wobbleSiblings[wih]);
                  }
                }
                if (sibs.length) wRes.hotSiblings = sibs;
              }
              finishOk(wRes, snHits[0].slot);
              return;
            }
            if (typeof harmObj.popHotReserve === "function") {
              var hotCand = harmObj.popHotReserve(ancT, useQuadSort ? resQuadCost : null);
              if (hotCand) {
                var hd = hotCand.tStep - ancT;
                var hotWin = {};
                for (var hk in hotCand) if (Object.prototype.hasOwnProperty.call(hotCand, hk) && hk !== "hotSiblings" && hk !== "wobbleSiblings") hotWin[hk] = hotCand[hk];
                hotWin.mrCalls = 1;
                hotWin.stage = (hd === 0 ? "shell2_wobble_reserve(+0)" : ("shell2_hot_reserve(" + (hd >= 0 ? "+" : "") + hd + ")"));
                finishOk(hotWin, 0);
                return;
              }
            }
            // 3'->5' Exonuclease Proofreading Wave: excise stalled fork & probe undamaged template strand + q_-±q_+ repair chords!
            var alreadyT = [];
            for (var ap = 0; ap < perSlotSnipers.length; ap++) for (var aq2 = 0; aq2 < perSlotSnipers[ap].length; aq2++) alreadyT.push(perSlotSnipers[ap][aq2].t);
            var exoSlots = buildExonucleaseProofreadSnipers(eng, bits, ancT, hotAncT, ancQArg, minFloor, wireCeilingForEngine(eng, bits), fMap, alreadyT);
            var hasExo = false;
            for (var exi = 0; exi < exoSlots.length; exi++) if (exoSlots[exi].length) { hasExo = true; break; }
            if (!hasExo) { launchFallbackWave(); return; }
            var exoJobs = [];
            for (var es = 0; es < laneCnt; es++) {
              (function (slot) {
                var eList = exoSlots[slot] || [];
                if (!eList.length) { exoJobs.push(Promise.resolve(null)); return; }
                var slotExoMr = 0;
                for (var em = 0; em < eList.length; em++) slotExoMr += (eList[em].mrs || 1);
                var capExo = { mrCap: Math.max(1, slotExoMr), harvestWobble: doWobble, dir: 1, minStep: minFloor, forbid: forbidArr, forbidRails: forbidRailsObj, snipers: eList, sniperOnly: true, fallbackStart: fbBase, ancQ: ancQArg };
                exoJobs.push(pool.exec(slot, { cmd: "call", fn: fn, args: baseArgs.concat([slot, laneCnt, capExo]) }).then(function (r) {
                  return (r && r.hit) ? { slot: slot, res: r } : null;
                }).catch(function () { return null; }));
              })(es);
            }
            Promise.all(exoJobs).then(function (exoOut) {
              if (done) return;
              var exoHits = [];
              for (var eh = 0; eh < exoOut.length; eh++) if (exoOut[eh]) exoHits.push(exoOut[eh]);
              if (exoHits.length > 0) {
                exoHits.sort(function (a, b) {
                  var ma = a.res.mrCalls || 1, mb = b.res.mrCalls || 1;
                  if (useQuadSort) {
                    var qa = resQuadCost(a.res), qb = resQuadCost(b.res);
                    if (qa !== qb) return qa - qb;
                  }
                  return (ma - mb) || (wcTieCost(a.res) - wcTieCost(b.res)) || (a.slot - b.slot);
                });
                var wExo = exoHits[0].res;
                if (harmObj && harmObj.harvestSiblings) {
                  var eSibs = [];
                  if (Array.isArray(wExo.wobbleSiblings)) {
                    for (var ew0 = 0; ew0 < wExo.wobbleSiblings.length; ew0++) eSibs.push(wExo.wobbleSiblings[ew0]);
                  }
                  for (var esi = 1; esi < exoHits.length; esi++) {
                    eSibs.push(exoHits[esi].res);
                    if (Array.isArray(exoHits[esi].res.wobbleSiblings)) {
                      for (var ewh = 0; ewh < exoHits[esi].res.wobbleSiblings.length; ewh++) eSibs.push(exoHits[esi].res.wobbleSiblings[ewh]);
                    }
                  }
                  if (eSibs.length) wExo.hotSiblings = eSibs;
                }
                finishOk(wExo, exoHits[0].slot);
                return;
              }
              launchFallbackWave();
            }).catch(function () { if (!done) launchFallbackWave(); });
          }).catch(function (e) {
            if (!done) finishErr(e);
          });
          return;
        }
        if (!isHarm && useSegChunks) {
          launchFallbackWave();
          return;
        }
        for (var s = 0; s < laneCnt; s++) {
          (function (slot) {
            var capArg = isHarm
              ? { mrCap: 0, dir: 1, minStep: minFloor, forbid: forbidArr, snipers: perSlotSnipers[slot], fallbackStart: fbBase, ancQ: ancQArg }
              : (harmObj && harmObj.forbid ? { mrCap: 0, dir: 1, minStep: minFloor, forbid: forbidArr, fallbackStart: startStep, ancQ: ancQArg } : 0);
            pool.exec(slot, { cmd: "call", fn: fn, args: baseArgs.concat([slot, laneCnt, capArg]) }).then(function (res) {
              if (done) return;
              var los = []; for (var c = 0; c < laneCnt; c++) if (c !== slot) los.push(c);
              pool.abortSlots(los, "Won");
              if (!isHarm) res.stage = "std_striped7";
              finishOk(res, slot);
            }).catch(function (e) {
              if (done) return;
              if (e && e.aborted) { finishErr(e); return; }
              if (++fin === laneCnt) finishErr(e);
            });
          })(s);
        }
      }
      function raceSpecs(specs) {
        var fin = 0;
        specs.forEach(function (sp) {
          pool.exec(sp.slot, { cmd: "call", fn: sp.fn, args: sp.args }).then(function (res) {
            if (done) return;
            var los = []; specs.forEach(function (o) { if (o.slot !== sp.slot) los.push(o.slot); });
            pool.abortSlots(los, "Won"); finishOk(res, sp.slot);
          }).catch(function (e) { if (done) return; if (e && e.aborted) { finishErr(e); return; } if (++fin === specs.length) finishErr(e); });
        });
      }
      if (eng === "sec4d_5") striped7("solveSector4D", [bits, 5, fast, startStep, slotFilter]);
      else if (eng === "sec4d_3") striped7("solveSector4D", [bits, 3, fast, startStep, slotFilter]);
      else if (eng === "cyc120_solinas") striped7("solvePhi120Pentadecet", [bits, fast, sGear, startStep, slotFilter]);
      else if (eng === "cyc40_solinas") striped7("solvePhi40SilverGolden", [bits, fast, sGear, startStep, slotFilter]);
      else if (eng === "rev_ba3") striped7("solveReverseBa3Solinas", [bits, false, sGear, startStep, slotFilter]);
      else if (eng === "cyc24_solinas") striped7("solveDyadicSolinasTower", [bits, 0, sGear, startStep, slotFilter]);
      else if (eng === "cyc384_solinas") striped7("solveDyadicSolinasTower", [bits, 4, sGear, startStep, slotFilter]);
      else if (eng === "cyc1536_solinas") striped7("solveDyadicSolinasTower", [bits, 6, sGear, startStep, slotFilter]);
      else if (eng === "proth") striped7("solveProthPrime", [bits, startStep, slotFilter]);
      else if (eng === "cyc1536") striped7("solveClassicCycTower", [bits, 6, fast, sGear, startStep, slotFilter]);
      else if (eng === "cyc384") striped7("solveClassicCycTower", [bits, 4, fast, sGear, startStep, slotFilter]);
      else if (eng === "cyc24") striped7("solveClassicCycTower", [bits, 0, fast, sGear, startStep, slotFilter]);
      else if (eng === "rim_both") striped7("solveRim158", [bits, fast, startStep, slotFilter]);
      else if (eng === "pell_l05") striped7("solvePellL05", [bits, false, startStep, slotFilter]);
      else if (eng === "sec4d_all") {
        raceSpecs([{ slot: 0, fn: "solveSector4D", args: [bits, 7, fast, startStep, 1] }, { slot: 1, fn: "solveSector4D", args: [bits, 1, fast, startStep, 1] }, { slot: 3, fn: "solveSector4D", args: [bits, 3, fast, startStep, 1] }, { slot: 4, fn: "solveSector4D", args: [bits, 5, fast, startStep, 1] }]);
      } else if (eng === "race7") {
        raceSpecs([{ slot: 0, fn: "solveSector4D", args: [bits, 7, fast, startStep, 1] }, { slot: 1, fn: "solveSector4D", args: [bits, 1, fast, startStep, 1] }, { slot: 2, fn: "solveRim158", args: [bits, fast, startStep, 0, 1, 0] }, { slot: 3, fn: "solveSector4D", args: [bits, 3, fast, startStep, 1] }, { slot: 4, fn: "solveSector4D", args: [bits, 5, fast, startStep, 1] }, { slot: 5, fn: "solveKeystone", args: [bits, 0, fast, startStep] }, { slot: 6, fn: "solveKeystone", args: [bits, 1, fast, startStep] }]);
      } else if (eng === "mersenne_ll") {
        pool.exec(0, { cmd: "call", fn: "solveMersenneLL", args: [bits] }).then(function (r) { finishOk(r, 0); }).catch(finishErr);
      }
    });
  }

  // Shared CSS + Header Nav Renderer across all 4 pages
  var SHARED_CSS = [
    ":root{--bg:#050912;--panel:#0c1323;--panel2:#121c33;--sub:#070c17;--border:#1d2c4a;--text:#e2e8f0;--muted:#94a3b8;--cyan:#22d3ee;--emerald:#34d399;--amber:#fbbf24;--rose:#fb7185;--violet:#c084fc;}",
    "*{box-sizing:border-box;}",
    "body{margin:0;background:radial-gradient(circle at 18% 0%,#0e1e3a 0%,var(--bg) 62%);background-color:#050912;color:var(--text);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;min-height:100vh;line-height:1.45;padding-bottom:2.5rem;}",
    "code,pre,textarea,input,select,.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;}",
    ".hidden{display:none!important;}",
    ".wrap{max-width:1240px;margin:0 auto;padding:0 14px;}",
    "header{position:sticky;top:0;z-index:30;background:rgba(5,9,18,0.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--border);padding:10px 0;}",
    ".hdr-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;}",
    ".brand{display:flex;align-items:center;gap:10px;}",
    ".logo{width:40px;height:40px;border-radius:10px;background:rgba(52,211,153,0.14);border:1px solid rgba(52,211,153,0.45);color:var(--emerald);font-weight:700;display:flex;align-items:center;justify-content:center;font-size:12px;}",
    ".badges{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:3px;}",
    ".badge{font-size:11px;padding:2px 8px;border-radius:6px;border:1px solid var(--border);background:var(--panel2);color:var(--muted);}",
    ".b-cyan{background:rgba(34,211,238,0.13);color:var(--cyan);border-color:rgba(34,211,238,0.38);}",
    ".b-em{background:rgba(52,211,153,0.13);color:var(--emerald);border-color:rgba(52,211,153,0.38);}",
    ".b-amb{background:rgba(251,191,36,0.13);color:var(--amber);border-color:rgba(251,191,36,0.38);}",
    ".b-rose{background:rgba(251,113,133,0.15);color:var(--rose);border-color:rgba(251,113,133,0.42);}",
    ".b-vio{background:rgba(192,132,252,0.14);color:var(--violet);border-color:rgba(192,132,252,0.4);}",
    "nav.tabs{display:flex;flex-wrap:wrap;gap:5px;background:var(--panel);padding:5px;border-radius:12px;border:1px solid var(--border);}",
    "a.nav-link{text-decoration:none;background:transparent;color:var(--muted);border:1px solid transparent;padding:7px 11px;border-radius:8px;font-size:11.8px;font-weight:600;transition:0.15s;}",
    "a.nav-link:hover{color:#fff;background:rgba(255,255,255,0.04);}",
    "a.nav-link.active{background:linear-gradient(90deg,rgba(34,211,238,0.28),rgba(52,211,153,0.22));color:#fff;border-color:var(--cyan);}",
    ".grid-12{display:grid;grid-template-columns:repeat(12,1fr);gap:14px;}",
    ".col-4{grid-column:span 4;}.col-5{grid-column:span 5;}.col-6{grid-column:span 6;}.col-7{grid-column:span 7;}.col-8{grid-column:span 8;}.col-12{grid-column:span 12;}",
    "@media (max-width:920px){.col-4,.col-5,.col-6,.col-7,.col-8{grid-column:span 12;}}",
    ".card{background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:15px;}",
    ".sub{background:var(--sub);border:1px solid var(--border);border-radius:11px;padding:9px 11px;}",
    "h1{font-size:15px;margin:0;color:#fff;}h2{font-size:13px;margin:0;text-transform:uppercase;letter-spacing:0.05em;color:#fff;}p.desc{font-size:11.8px;color:var(--muted);margin:3px 0 0;}",
    ".f-lbl{display:inline;}.t-sub{display:block;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;font-weight:500;text-transform:none;letter-spacing:0.01em;color:var(--muted);margin-top:2px;}",
    "nav.tabs a.nav-link .t-sub{font-size:9px;margin-top:1px;}",
    "body.lbl-friendly .t-sub{display:none!important;}",
    "body.lbl-tech .f-lbl{display:none!important;}",
    "body.lbl-tech .t-sub{display:inline!important;font-size:inherit!important;font-weight:700!important;color:inherit!important;margin-top:0!important;}",
    "label.lbl{display:block;font-size:11px;font-weight:600;color:var(--muted);margin-bottom:4px;}",
    "input,select,textarea{width:100%;background:var(--sub);color:#fff;border:1px solid var(--border);border-radius:10px;padding:8px 10px;font-size:12px;}",
    "button{font-family:inherit;cursor:pointer;transition:0.15s;}button:disabled{opacity:0.42;cursor:not-allowed;}",
    ".btn-pri{background:linear-gradient(90deg,var(--cyan),var(--emerald));color:#041019;border:none;border-radius:11px;padding:10px 14px;font-weight:700;font-size:13px;}",
    ".btn-climb{background:linear-gradient(90deg,#a855f7,#ec4899);color:#fff;border:none;border-radius:11px;padding:10px 13px;font-weight:700;font-size:12.5px;}",
    ".btn-climb.active{box-shadow:0 0 16px rgba(236,72,153,0.65);outline:2px solid #f472b6;}",
    ".btn-sec{background:var(--panel2);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:7px 11px;font-size:11.5px;font-weight:600;}",
    ".btn-stop{background:rgba(251,113,133,0.16);color:var(--rose);border:1px solid rgba(251,113,133,0.45);border-radius:11px;padding:9px 13px;font-weight:700;font-size:12px;}",
    ".row-2{display:grid;grid-template-columns:1fr 1fr;gap:9px;}.row-3{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;}.row-4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;}.row-6{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;}",
    "@media (max-width:680px){.row-2,.row-3,.row-4,.row-6{grid-template-columns:repeat(2,1fr);}}",
    "table{width:100%;border-collapse:collapse;font-size:11px;}th,td{padding:7px 8px;text-align:left;border-bottom:1px solid rgba(30,45,74,0.7);}th{color:var(--muted);text-transform:uppercase;font-size:10px;background:var(--sub);position:sticky;top:0;}tr.v-row:hover{background:rgba(34,211,238,0.07);cursor:pointer;}",
    "#toastBox{position:fixed;right:14px;bottom:14px;z-index:60;display:flex;flex-direction:column;gap:6px;max-width:340px;}.toast{background:#0f172a;border:1px solid var(--cyan);color:var(--text);padding:9px 13px;border-radius:10px;font-size:12px;box-shadow:0 10px 25px rgba(0,0,0,0.6);}"
  ].join("\n");

  function injectStyles() {
    if (typeof document === "undefined" || document.getElementById("dqfSharedCss")) return;
    var st = document.createElement("style"); st.id = "dqfSharedCss"; st.textContent = SHARED_CSS;
    document.head.appendChild(st);
  }

  function bootHeaderAndCore(activePageId, pageSubtitle, onReady) {
    injectStyles();
    var $ = function (id) { return document.getElementById(id); };
    function toast(msg) {
      var box = $("toastBox");
      if (!box) { box = document.createElement("div"); box.id = "toastBox"; document.body.appendChild(box); }
      var el = document.createElement("div"); el.className = "toast mono"; el.textContent = msg; box.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3200);
    }
    var vCount = 0;
    try { vCount = (JSON.parse(localStorage.getItem("dqf_prime_vault_v72") || "[]") || []).length; } catch (_) {}
    var PAGE_DUAL_TITLES = {
      ladder: { f: "Phase-Locked Prime & State Walker", t: "DQF " + SUITE_VERSION + " • Lean Quadrature Ladder Lab (L01..L12)" },
      foundry: { f: "Single Prime Generator & Proof Inspector", t: "DQF " + SUITE_VERSION + " • Manual Foundry & 15-Ring Rosetta Inspector" },
      vault: { f: "Packet Error Healer, Ledger & 3D Orbit Scope", t: "DQF " + SUITE_VERSION + " • Prime Vault, Chiral16 ECC & 6-Ring Phase Scope" },
      fuzzer: { f: "Automated Multi-Engine Benchmark Harness", t: "DQF " + SUITE_VERSION + " • Autonomous Matrix Fuzzer (WasmALU)" }
    };
    var pDual = PAGE_DUAL_TITLES[activePageId] || { f: pageSubtitle, t: "DQF " + SUITE_VERSION + " Modular Suite — " + pageSubtitle };
    var hdr = $("dqfHeaderMount");
    if (hdr) {
      hdr.innerHTML =
        '<div id="libLinkBanner" class="hidden" style="background:rgba(251,191,36,0.14);border-bottom:1px solid var(--amber);padding:11px 14px;">' +
          '<div class="wrap" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
            '<div style="font-size:12.5px;color:#fff;"><strong style="color:var(--amber);">📦 One-Time Core Library Link (`dqf_core.js`):</strong> Select <code>dqf_core.js</code> once — cached across all pages!</div>' +
            '<label class="btn-pri mono" style="cursor:pointer;display:inline-flex;align-items:center;padding:8px 14px;font-size:12px;">📂 Select dqf_core.js<input id="libFilePicker" type="file" accept=".js,.txt,text/javascript,application/javascript" class="hidden" /></label>' +
          '</div>' +
        '</div>' +
        '<header><div class="wrap hdr-row">' +
          '<div class="brand"><div class="logo mono">' + SUITE_VERSION + '</div><div>' +
            '<h1><span class="f-lbl" id="hdrPageFriendly">' + pDual.f + '</span><span class="t-sub" id="hdrPageTech">' + pDual.t + '</span></h1>' +
            '<div class="badges mono">' +
              '<a href="../index.html" class="badge b-em mono" style="text-decoration:none;" title="Return to DQF Suite Hub Menu">&larr; Suite Hub</a>' +
              '<span id="libBadge" class="badge b-cyan" data-doc="siso_core">Core Lib: Checking...</span>' +
              '<span id="poolBadge" class="badge b-amb" data-doc="wasm_alu">Pool: Standby</span>' +
              '<span id="sieveBadge" class="badge b-vio" data-doc="rosetta_drum">Sieve: 131K</span>' +
              '<span class="badge mono" title="Non-Volatile Spintronic Architecture — USPTO Provisional Patent Application No. 64/109,394 (Filed 07/10/2026)">Patent Pending: 64/109,394</span>' +
              '<button type="button" id="btnLabelMode" class="badge b-cyan mono" style="cursor:pointer;" title="Press Alt+T to cycle Dual / Friendly / Technical headers">🏷️ Dual Labels (Alt+T)</button>' +
              '<button type="button" id="btnSuiteXray" class="badge b-em mono" style="cursor:pointer;" title="Highlight 1-2-3 Spring Pull-Tab Self-Docs">⫶▸ 1-2-3 Docs</button>' +
              '<button type="button" id="btnSuiteDrawer" class="badge b-cyan mono" style="cursor:pointer;" title="Toggle Non-Overlapping Side-Docked Reference Drawer (Alt+D or F1)">⇥ Manual (Alt+D)</button>' +
            '</div></div></div>' +
          '<nav class="tabs">' +
            '<a class="nav-link' + (activePageId === "ladder" ? " active" : "") + '" href="./ladder.html?v=12.51" data-doc="suite_ladder"><span class="f-lbl">🪜 1. Prime Walker</span><span class="t-sub">Lean Ladder Lab</span></a>' +
            '<a class="nav-link' + (activePageId === "foundry" ? " active" : "") + '" href="./foundry.html?v=12.51" data-doc="suite_foundry"><span class="f-lbl">⚡ 2. Prime Generator</span><span class="t-sub">Single Foundry</span></a>' +
            '<a class="nav-link' + (activePageId === "vault" ? " active" : "") + '" href="./vault.html?v=12.51" id="navVaultLink" data-doc="suite_vault"><span class="f-lbl">🪐 3. Healer &amp; 3D Scope (<span id="navVaultCnt">' + vCount + '</span>)</span><span class="t-sub">Vault &amp; Chiral16 ECC</span></a>' +
            '<a class="nav-link' + (activePageId === "fuzzer" ? " active" : "") + '" href="./fuzzer.html?v=12.51" data-doc="suite_fuzzer"><span class="f-lbl">🤖 4. Auto-Benchmark</span><span class="t-sub">Matrix Fuzzer</span></a>' +
          '</nav></div></header>';
    }
    function applyLabelMode(mode, showToast) {
      var m = (mode === "friendly" || mode === "tech") ? mode : "dual";
      if (typeof document !== "undefined" && document.body) {
        document.body.classList.toggle("lbl-friendly", m === "friendly");
        document.body.classList.toggle("lbl-tech", m === "tech");
      }
      try { localStorage.setItem("dqf_label_mode_v1244", m); } catch (_) {}
      var btnL = $("btnLabelMode");
      if (btnL) {
        btnL.textContent = m === "dual" ? "🏷️ Dual Labels (Alt+T)" : (m === "friendly" ? "🏷️ Friendly Only (Alt+T)" : "🏷️ Technical / DQF (Alt+T)");
      }
      if (showToast) {
        toast(m === "dual" ? "🏷️ Headers: Friendly + Technical [Alt+T]" : (m === "friendly" ? "🏷️ Headers: Friendly Plain-English [Alt+T]" : "🏷️ Headers: Technical / DQF Spec [Alt+T]"));
      }
    }
    var savedLblMode = "dual";
    try { savedLblMode = localStorage.getItem("dqf_label_mode_v1244") || "dual"; } catch (_) {}
    applyLabelMode(savedLblMode, false);
    if ($("btnLabelMode")) {
      $("btnLabelMode").addEventListener("click", function () {
        var curM = "dual";
        try { curM = localStorage.getItem("dqf_label_mode_v1244") || "dual"; } catch (_) {}
        applyLabelMode(curM === "dual" ? "friendly" : (curM === "friendly" ? "tech" : "dual"), true);
      });
    }
    if (typeof window !== "undefined" && window.addEventListener && !window._dqfAltTBound) {
      window._dqfAltTBound = true;
      window.addEventListener("keydown", function (ev) {
        if (ev && ev.altKey && !ev.ctrlKey && !ev.metaKey && (ev.key === "t" || ev.key === "T")) {
          ev.preventDefault();
          var curM = "dual";
          try { curM = localStorage.getItem("dqf_label_mode_v1244") || "dual"; } catch (_) {}
          applyLabelMode(curM === "dual" ? "friendly" : (curM === "friendly" ? "tech" : "dual"), true);
        }
      });
    }

    if (!root.DQFCore) {
      try {
        var cached = localStorage.getItem("dqf_core_lib_cache_v1236");
        if (cached && cached.indexOf("DQFCore") > 0) { (0, eval)(cached); }
      } catch (_) {}
    }
    function launch() {
      if ($("libBadge")) { $("libBadge").textContent = "Modular SISO " + SUITE_VERSION + " ✓"; $("libBadge").className = "badge b-em"; }
      var pool = createFifoWorkerPool(7);
      var vaultMgr = root.DQFCore.createVaultManager();
      function refreshNavCount() {
        var nCnt = vaultMgr.getList().length;
        if ($("navVaultCnt")) $("navVaultCnt").textContent = String(nCnt);
        else if ($("navVaultLink")) $("navVaultLink").innerHTML = '<span class="f-lbl">🪐 3. Healer &amp; 3D Scope (<span id="navVaultCnt">' + nCnt + '</span>)</span><span class="t-sub">Vault &amp; Chiral16 ECC</span>';
      }
      if (typeof window !== "undefined" && window.addEventListener) {
        window.addEventListener("storage", function (ev) {
          if (!ev || ev.key === "dqf_prime_vault_v72" || ev.key === "dqf_vault_log_mode_v72") {
            if (vaultMgr.syncFromStorage) vaultMgr.syncFromStorage();
            refreshNavCount();
          }
        });
      }
      pool.boot().then(function (info) {
        if ($("poolBadge")) {
          $("poolBadge").textContent = info.direct ? "Direct Mode ✓" : ("7-Worker Pool ✓ (" + Math.round(info.ms) + "ms)");
          $("poolBadge").className = "badge b-em";
        }
      });
      onReady({ D: root.DQF, pool: pool, vaultMgr: vaultMgr, toast: toast, refreshNavCount: refreshNavCount, $: $ });
    }
    var picker = $("libFilePicker");
    if (picker) {
      picker.addEventListener("change", function (e) {
        var f = e.target.files && e.target.files[0]; if (!f) return;
        var r = new FileReader();
        r.onload = function (ev) {
          var code = String(ev.target.result || "");
          if (code.indexOf("DQFCore") < 0) { toast("Not dqf_core.js"); return; }
          try { localStorage.setItem("dqf_core_lib_cache_v1236", code); } catch (_) {}
          (0, eval)(code);
          if ($("libLinkBanner")) $("libLinkBanner").classList.add("hidden");
          launch();
        };
        r.readAsText(f);
      });
    }
    if (!root.DQFCore) {
      if ($("libLinkBanner")) $("libLinkBanner").classList.remove("hidden");
      if ($("libBadge")) { $("libBadge").textContent = "Link Core .js"; $("libBadge").className = "badge b-amb"; }
      return;
    }
    launch();
  }

  function timeStampTag() {
    var d = new Date();
    return String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0") + String(d.getSeconds()).padStart(2, "0");
  }
  function downloadFile(name, txt, mime) {
    var m = mime || "text/plain;charset=utf-8", a = document.createElement("a");
    try {
      var u = URL.createObjectURL(new Blob([txt], { type: m }));
      a.href = u; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { try { URL.revokeObjectURL(u); } catch (_) {} }, 1500);
    } catch (_) {
      a.href = "data:" + m + "," + encodeURIComponent(txt);
      a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    }
  }

  function reconstructWireScopeData(wireHex) {
    return (root.DQF && typeof root.DQF.reconstructScopeMasks === "function") ? root.DQF.reconstructScopeMasks(wireHex) : null;
  }

  root.DQFSuite = {
    version: SUITE_VERSION,
    LADDER_BRANCHES: LADDER_BRANCHES,
    installExperimentalEngines: installExperimentalEngines,
    reconstructWireScopeData: reconstructWireScopeData,
    killerPrimeForEngine: killerPrimeForEngine,
    killer3ForEngine: killer3ForEngine,
    killerCompoundForEngine: killerCompoundForEngine,
    wheelScale: wheelScale,
    wireCeilingForEngine: wireCeilingForEngine,
    wireFloorForEngine: wireFloorForEngine,
    snapProthGroove: snapProthGroove,
    snapL05Groove14: snapL05Groove14,
    reboundIntoCorridor: reboundIntoCorridor,
    postSieveBoundaryKiller: postSieveBoundaryKiller,
    postSieve2ForEngine: postSieve2ForEngine,
    resolveAdaptiveWinK: resolveAdaptiveWinK,
    scaleTimeoutForBits: scaleTimeoutForBits,
    cryptoRandUint: cryptoRandUint,
    waveThresholdsForEngine: waveThresholdsForEngine,
    reflectCorridorDelta: reflectCorridorDelta,
    computeCoherentWaveDelta: computeCoherentWaveDelta,
    buildMultiShellSnipersForEngine: buildMultiShellSnipersForEngine,
    analyzeGateEdge: analyzeGateEdge,
    ensureGateEdgeStr: ensureGateEdgeStr,
    dispatchEngineRun: dispatchEngineRun,
    pfdVcoTrim: pfdVcoTrim,
    bootHeaderAndCore: bootHeaderAndCore,
    timeStampTag: timeStampTag,
    downloadFile: downloadFile,
    nowUsInt: nowUsInt,
    elapsedUsInt: elapsedUsInt,
    elapsedMsInt: elapsedMsInt,
    fmtFixedInt: fmtFixedInt
  };
})(typeof self !== "undefined" ? self : window);
