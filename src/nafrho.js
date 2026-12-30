/* @dqf-generated-from src/dqf/nafrho.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/nafrho.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/nafrho.cart.dqf
 * Bricks (1): dqf.nafrho
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_nafrho(DQF) {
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
        id: "dqf.nafrho",
        kind: "codec",
        requires: [],
        optional: ["zint.uleb128"],
        legacyAlias: "nafrho",
        pins: { in: "z2_pair", out: "nafrho_packet" },
        doc: {
          summary: "Bidirectional sparse non-adjacent radix-sqrt(2) NafRho shell codec, O(1) ctz v_rho zero-shell jumper & canonical Chiral16 tagger.",
          in: "[a, b] integer or ZInt pair in Z[sqrt(2)]",
          out: "{ shells: Int32Array, signs: Int8Array } non-adjacent rho=(0,1) expansion",
          rosettaRef: ["KERNEL", "L01", "L02", "L10", "S49", "S63"],
          guards: ["Enforce non-adjacency (no two consecutive non-zero rho=(0,1) shells) and support both 53-bit Number and optional ZInt pairs.", "Preserve bit-exact Chiral16 tag parity while skipping trailing zero Uint32 limbs and leading rho=(0,1) zero-shells in O(1) via ctz ([S49]/[S63])."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var _optRef_zintPort = null;
          function _getOpt_zintPort() {
            if (_optRef_zintPort !== null) return _optRef_zintPort;
            _optRef_zintPort = ports.optional("zint.uleb128");
            return _optRef_zintPort;
          }
          var zintPort = {
            get: _getOpt_zintPort,
            get ops() { var p = _getOpt_zintPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_zintPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_zintPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_zintPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_zintPort(); return p ? p.stepRev : null; }
          };
          /* Rosetta clause bound: S63.TagPopcountRhoSkip */
          var TWO32 = 4294967296;
          var MAX_SAFE_INT = 9007199254740991;
          var RHO_BUF = {"cap": 0};
          function ensureRhoScratch(minCap) {
            /* @dqf:L37 [= MESH] */
            if ((RHO_BUF.cap < minCap)) {
              var cap = Math.max(4096, ((minCap * 2) + 64));
              RHO_BUF.shA = new Int32Array(cap);
              RHO_BUF.sgA = new Int32Array(cap);
              RHO_BUF.shB = new Int32Array(cap);
              RHO_BUF.sgB = new Int32Array(cap);
              RHO_BUF.cap = cap;
            }
            return RHO_BUF;
          }
          function norm1DStrand(buf, lenA, parity, outSh, outSg, outPosIn) {
            /* @dqf:L51 [= MESH] */
            var shA = buf.shA;
            var sgA = buf.sgA;
            var shB = buf.shB;
            var sgB = buf.sgB;
            var mLen = 0;
            for (var p = 0; p < lenA; p++) {
              if (((shA[p] & 1) === parity)) {
                shB[mLen] = (((shA[p]) | 0) >> (1));
                sgB[mLen] = sgA[p];
                mLen = (mLen + 1);
              }
            }
            var outPos = outPosIn;
            if ((mLen === 0)) {
              return outPos;
            }
            var idxM = 0;
            var curM = shB[0];
            var carry = 0;
            var _wbCap_1 = 131072, _wbCnt_1 = 0;
            while (((idxM < mLen) || (carry !== 0))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              if ((carry === 0)) {
                curM = shB[idxM];
              }
              var v = carry;
              if (((idxM < mLen) && (shB[idxM] === curM))) {
                v = (v + sgB[idxM]);
                idxM = (idxM + 1);
              }
              if (((v & 1) === 0)) {
                carry = floorShr1(v);
                curM = (curM + 1);
              } else {
                var nextAdd = (((idxM < mLen) && (shB[idxM] === (curM + 1))) ? sgB[idxM] : 0);
                var nextV = (floorShr1(v) + nextAdd);
                var rem4 = (((v & 1) + ((((nextV & 1)) | 0) << (1))) & 3);
                var digit = ((rem4 === 3) ? (-1) : 1);
                outSh[outPos] = ((((curM) | 0) << (1)) | parity);
                outSg[outPos] = digit;
                outPos = (outPos + 1);
                carry = floorShr1((v - digit));
                curM = (curM + 1);
              }
            }
            return outPos;
          }
          function canonicalizePairs(rawSh, rawSg, rawLen) {
            /* @dqf:L100 [= MESH] */
            if ((rawLen === 0)) {
              return { "shells": new Int32Array(0), "signs": new Int8Array(0) };
            }
            var gap = 1;
            var _wbCap_2 = 32, _wbCnt_2 = 0;
            while ((((gap * 3) + 1) < rawLen)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              gap = ((gap * 3) + 1);
            }
            var _wbCap_3 = 32, _wbCnt_3 = 0;
            while ((gap >= 1)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              for (var i = gap; i < rawLen; i++) {
                var ks = rawSh[i];
                var kv = rawSg[i];
                var j = (i - gap);
                var _wbCap_4 = 131072, _wbCnt_4 = 0;
                while (((j >= 0) && (rawSh[j] > ks))) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  rawSh[(j + gap)] = rawSh[j];
                  rawSg[(j + gap)] = rawSg[j];
                  j = (j - gap);
                }
                rawSh[(j + gap)] = ks;
                rawSg[(j + gap)] = kv;
              }
              gap = cleanZero(Math.trunc((gap) / 3));
            }
            var buf = ensureRhoScratch((rawLen + 16));
            var shA = buf.shA;
            var sgA = buf.sgA;
            var lenA = 0;
            for (var k = 0; k < rawLen; k++) {
              var d = rawSh[k];
              var c = rawSg[k];
              if ((c === 0)) {
                continue;
              }
              if (((lenA > 0) && (shA[(lenA - 1)] === d))) {
                sgA[(lenA - 1)] = (sgA[(lenA - 1)] + c);
                if ((sgA[(lenA - 1)] === 0)) {
                  lenA = (lenA - 1);
                }
              } else {
                shA[lenA] = d;
                sgA[lenA] = c;
                lenA = (lenA + 1);
              }
            }
            var tmpSh = new Int32Array(((rawLen * 4) + 32));
            var tmpSg = new Int8Array(((rawLen * 4) + 32));
            var pEven = norm1DStrand(buf, lenA, 0, tmpSh, tmpSg, 0);
            var pTot = norm1DStrand(buf, lenA, 1, tmpSh, tmpSg, pEven);
            var resSh = new Int32Array(pTot);
            var resSg = new Int8Array(pTot);
            var ia = 0;
            var ib = pEven;
            var wp = 0;
            var _wbCap_5 = 262144, _wbCnt_5 = 0;
            while (((ia < pEven) && (ib < pTot))) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              if ((tmpSh[ia] < tmpSh[ib])) {
                resSh[wp] = tmpSh[ia];
                resSg[wp] = tmpSg[ia];
                ia = (ia + 1);
              } else {
                resSh[wp] = tmpSh[ib];
                resSg[wp] = tmpSg[ib];
                ib = (ib + 1);
              }
              wp = (wp + 1);
            }
            var _wbCap_6 = 262144, _wbCnt_6 = 0;
            while ((ia < pEven)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              resSh[wp] = tmpSh[ia];
              resSg[wp] = tmpSg[ia];
              ia = (ia + 1);
              wp = (wp + 1);
            }
            var _wbCap_7 = 262144, _wbCnt_7 = 0;
            while ((ib < pTot)) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              resSh[wp] = tmpSh[ib];
              resSg[wp] = tmpSg[ib];
              ib = (ib + 1);
              wp = (wp + 1);
            }
            return { "shells": resSh, "signs": resSg };
          }
          function push53Bits(valNum, parity, rSh, rSg, nIn) {
            /* @dqf:L183 [= MESH] */
            var n = nIn;
            var v = cleanZero(Math.trunc(valNum));
            if ((v === 0)) {
              return n;
            }
            if ((Math.abs(v) > MAX_SAFE_INT)) {
              throw new RangeError("53-bit integer range exceeded in NafRho \u2014 attach zint_wasm brick.");
            }
            var sg = ((v < 0) ? (-1) : 1);
            var mag = ((v < 0) ? (-v) : v);
            var lo = ((mag) >>> 0);
            var hi = ((truncDivV3(mag, TWO32)) >>> 0);
            var _wbCap_8 = 64, _wbCnt_8 = 0;
            while ((lo !== 0)) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              var tz0 = (31 - Math.clz32((lo & (-lo))));
              rSh[n] = ((((tz0) | 0) << (1)) | parity);
              rSg[n] = sg;
              n = (n + 1);
              lo = (((lo & (lo - 1))) >>> 0);
            }
            var _wbCap_9 = 64, _wbCnt_9 = 0;
            while ((hi !== 0)) {
              if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
              var tz1 = (31 - Math.clz32((hi & (-hi))));
              rSh[n] = (((((32 + tz1)) | 0) << (1)) | parity);
              rSg[n] = sg;
              n = (n + 1);
              hi = (((hi & (hi - 1))) >>> 0);
            }
            return n;
          }
          function pushZIntBits(z, parity, rSh, rSg, nIn) {
            /* @dqf:L215 [= MESH] */
            var n = nIn;
            if (z.isZero()) {
              return n;
            }
            var sg = z.s;
            var d = z.d;
            for (var i = 0; i < d.length; i++) {
              var w = ((d[i]) >>> 0);
              if ((w === 0)) {
                continue;
              }
              var baseM = (i * 32);
              var _wbCap_10 = 64, _wbCnt_10 = 0;
              while ((w !== 0)) {
                if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                var tz = (31 - Math.clz32((w & (-w))));
                rSh[n] = (((((baseM + tz)) | 0) << (1)) | parity);
                rSg[n] = sg;
                n = (n + 1);
                w = (((w & (w - 1))) >>> 0);
              }
            }
            return n;
          }
          function encode(pair) {
            /* @dqf:L241 [% LEVER] */
            var aIn = pair[0];
            var bIn = pair[1];
            var Z = zintPort.ops;
            if (Z) {
              var a = Z.from(aIn);
              var b = Z.from(bIn);
              var cap = ((a.bitLength() + b.bitLength()) + 16);
              var rSh = new Int32Array(cap);
              var rSg = new Int32Array(cap);
              var n = 0;
              n = pushZIntBits(a, 0, rSh, rSg, n);
              n = pushZIntBits(b, 1, rSh, rSg, n);
              return canonicalizePairs(rSh, rSg, n);
            }
            if ((((typeof (aIn)) !== "number") || ((typeof (bIn)) !== "number"))) {
              throw new RangeError("String/ZInt input in NafRho requires zint_wasm brick.");
            }
            var rSh53 = new Int32Array(128);
            var rSg53 = new Int32Array(128);
            var n53 = 0;
            n53 = push53Bits(aIn, 0, rSh53, rSg53, n53);
            n53 = push53Bits(bIn, 1, rSh53, rSg53, n53);
            return canonicalizePairs(rSh53, rSg53, n53);
          }
          function decode(naf) {
            /* @dqf:L269 [% LEVER] */
            var Z = zintPort.ops;
            if (Z) {
              var aZ = Z.Z0;
              var bZ = Z.Z0;
              for (var i = 0; i < naf.shells.length; i++) {
                var d = naf.shells[i];
                var sg = naf.signs[i];
                var term = Z.shl1((((d) >>> 0) >>> (1)));
                if ((sg < 0)) {
                  term = term.neg();
                }
                if (((d & 1) === 0)) {
                  aZ = aZ.add(term);
                } else {
                  bZ = bZ.add(term);
                }
              }
              return [aZ, bZ];
            }
            var a = 0;
            var b = 0;
            for (var j = 0; j < naf.shells.length; j++) {
              var dj = naf.shells[j];
              var sgj = naf.signs[j];
              var mj = (((dj) >>> 0) >>> (1));
              if ((mj > 52)) {
                throw new RangeError("NafRho shell exponent > 52 requires zint_wasm brick.");
              }
              var p2 = ((mj < 31) ? (((1) | 0) << (mj)) : ((((1) | 0) << ((mj - 30))) * 1073741824));
              var t = ((sgj < 0) ? (-p2) : p2);
              if (((dj & 1) === 0)) {
                a = (a + t);
              } else {
                b = (b + t);
              }
            }
            return [cleanZero(a), cleanZero(b)];
          }
          function chiral16(z0) {
            /* @dqf:L311 [= MESH] */
            var nafA = 0;
            var nafB = 0;
            var a65 = 0;
            var b65 = 0;
            var a257 = 0;
            var b257 = 0;
            for (var i = 0; i < z0.shells.length; i++) {
              var d = z0.shells[i];
              var c = z0.signs[i];
              var m = (((d) >>> 0) >>> (1));
              var r32 = (m & 31);
              var f65 = ((r32 < 16) ? (((1) | 0) << (r32)) : (-(((1) | 0) << ((r32 - 16)))));
              var r16 = (m & 15);
              var f257 = ((r16 < 8) ? (((1) | 0) << (r16)) : (-(((1) | 0) << ((r16 - 8)))));
              if (((d & 1) === 0)) {
                nafA = (((nafA + Math.imul(Math.imul((m + 1), (m + 3)), c))) | 0);
                a65 = ((a65 + (c * f65)) % 65537);
                a257 = ((a257 + (c * f257)) % 257);
              } else {
                nafB = (((nafB + Math.imul(Math.imul((m + 1), (m + 2)), c))) | 0);
                b65 = ((b65 + (c * f65)) % 65537);
                b257 = ((b257 + (c * f257)) % 257);
              }
            }
            a65 = cleanZero((((a65) % 65537) + 65537) % 65537);
            b65 = cleanZero((((b65) % 65537) + 65537) % 65537);
            a257 = cleanZero((((a257) % 257) + 257) % 257);
            b257 = cleanZero((((b257) % 257) + 257) % 257);
            var curSh = Int32Array.from(z0.shells);
            var curSg = Int8Array.from(z0.signs);
            var p0 = 0;
            var odd = 0;
            var lspin = 0;
            var cur = 0;
            var gate = 23100;
            var scrSh = new Int32Array(4096);
            var scrSg = new Int32Array(4096);
            var _wbCap_11 = 131072, _wbCnt_11 = 0;
            while ((curSh.length > 0)) {
              if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.nafrho: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
              var dMin = curSh[0];
              if ((dMin > 0)) {
                for (var j = 0; j < curSh.length; j++) {
                  curSh[j] = (curSh[j] - dMin);
                }
                p0 = (p0 + dMin);
                cur = (cur + dMin);
              } else {
                var sgnA = 0;
                var sgnB = 0;
                var bOdd = 0;
                for (var k = (curSh.length - 1); k >= 0; k--) {
                  var dk = curSh[k];
                  if ((((dk & 1) === 0) && (sgnA === 0))) {
                    sgnA = curSg[k];
                  }
                  if ((((dk & 1) === 1) && (sgnB === 0))) {
                    sgnB = curSg[k];
                  }
                  if ((dk === 1)) {
                    bOdd = 1;
                  }
                }
                var neg = ((sgnA < 0) !== (sgnB <= 0));
                var s = (neg ? (-1) : 1);
                var d0 = (1 ^ bOdd);
                var op = ((neg ? 3 : 1) + d0);
                var need = ((curSh.length * 2) + 4);
                if ((scrSh.length < need)) {
                  scrSh = new Int32Array((need * 2));
                  scrSg = new Int32Array((need * 2));
                }
                var wp = 0;
                scrSh[wp] = 0;
                scrSg[wp] = 1;
                wp = (wp + 1);
                if ((d0 !== 0)) {
                  scrSh[wp] = 1;
                  scrSg[wp] = 1;
                  wp = (wp + 1);
                }
                for (var q = 0; q < curSh.length; q++) {
                  var dq = curSh[q];
                  var cq = curSg[q];
                  scrSh[wp] = dq;
                  scrSg[wp] = (-cq);
                  wp = (wp + 1);
                  scrSh[wp] = (dq + 1);
                  scrSg[wp] = (s * cq);
                  wp = (wp + 1);
                }
                var can = canonicalizePairs(scrSh, scrSg, wp);
                for (var r = 0; r < can.shells.length; r++) {
                  can.shells[r] = (can.shells[r] - 2);
                }
                curSh = can.shells;
                curSg = can.signs;
                odd = (odd + 1);
                if ((op >= 3)) {
                  lspin = (lspin + 1);
                }
                gate = (((Math.imul(gate, 131) ^ Math.imul((cur + 1), (op + 3)))) >>> 0);
                cur = (cur + 1);
              }
            }
            var lRad = (((p0 + (2 * odd))) | 0);
            var h = (((((((((Math.imul(p0, 2654435761) ^ Math.imul(lRad, 2246822519)) ^ Math.imul(nafA, 3266489917)) ^ Math.imul(nafB, 668265263)) ^ Math.imul(a65, 374761393)) ^ Math.imul(b65, 3550635116)) ^ ((((a257) | 0) << (8)) | b257)) ^ gate)) >>> 0);
            h = (((h ^ (((h) >>> 0) >>> (16)))) >>> 0);
            h = ((Math.imul(h, 2146121005)) >>> 0);
            h = (((h ^ (((h) >>> 0) >>> (15)))) >>> 0);
            h = ((Math.imul(h, 2221713035)) >>> 0);
            h = (((h ^ (((h) >>> 0) >>> (16)))) >>> 0);
            return ((((((((h & 16383)) | 0) << (2)) | ((((lspin & 1)) | 0) << (1))) | (p0 & 1))) >>> 0);
          }
          function tag16(aIn, bIn) {
            /* @dqf:L433 [= MESH] */
            return chiral16(encode([aIn, bIn]));
          }
          function ctz53Num(valIn) {
            /* @dqf:L439 [= MESH] */
            var v = cleanZero(Math.trunc(valIn));
            if ((v === 0)) {
              return 1073741823;
            }
            var mag = ((v < 0) ? (-v) : v);
            if ((mag > MAX_SAFE_INT)) {
              throw new RangeError("53-bit integer range exceeded in ctz53Num \u2014 attach zint_wasm brick.");
            }
            var lo = ((mag) >>> 0);
            if ((lo !== 0)) {
              return (31 - Math.clz32((lo & (-lo))));
            }
            var hi = ((truncDivV3(mag, TWO32)) >>> 0);
            return (32 + (31 - Math.clz32((hi & (-hi)))));
          }
          function vRho(pair) {
            /* @dqf:L458 [= MESH] */
            if (((!Array.isArray(pair)) || (pair.length < 2))) {
              throw new TypeError("dqf.nafrho.vRho: expected [a, b] pair.");
            }
            var aIn = pair[0];
            var bIn = pair[1];
            var Z = zintPort.ops;
            if ((Z && (((typeof (aIn)) !== "number") || ((typeof (bIn)) !== "number")))) {
              var az = Z.from(aIn);
              var bz = Z.from(bIn);
              if ((az.isZero() && bz.isZero())) {
                return (-1);
              }
              var va = (az.isZero() ? 1073741823 : (2 * az.ctz()));
              var vb = (bz.isZero() ? 1073741823 : ((2 * bz.ctz()) + 1));
              return Math.min(va, vb);
            }
            if ((((((typeof (aIn)) !== "number") || ((typeof (bIn)) !== "number")) || (!isSafeIntV3(aIn))) || (!isSafeIntV3(bIn)))) {
              throw new RangeError("dqf.nafrho.vRho: non-53-bit input requires zint_wasm brick.");
            }
            if (((aIn === 0) && (bIn === 0))) {
              return (-1);
            }
            var ca = ((aIn === 0) ? 1073741823 : (2 * ctz53Num(aIn)));
            var cb = ((bIn === 0) ? 1073741823 : ((2 * ctz53Num(bIn)) + 1));
            return Math.min(ca, cb);
          }
          function stripZeroShells(pair) {
            /* @dqf:L488 [= MESH] */
            var kSkip = vRho(pair);
            var Z = zintPort.ops;
            var aIn = pair[0];
            var bIn = pair[1];
            if ((kSkip <= 0)) {
              if ((Z && (((typeof (aIn)) !== "number") || ((typeof (bIn)) !== "number")))) {
                return { "kSkip": ((kSkip < 0) ? 0 : 0), "core": [Z.from(aIn), Z.from(bIn)] };
              }
              return { "kSkip": 0, "core": [cleanZero(cleanZero(Math.trunc(aIn))), cleanZero(cleanZero(Math.trunc(bIn)))] };
            }
            var m = (((kSkip) >>> 0) >>> (1));
            if ((Z && (((typeof (aIn)) !== "number") || ((typeof (bIn)) !== "number")))) {
              var az = Z.from(aIn);
              var bz = Z.from(bIn);
              var coreZ = (((kSkip & 1) === 0) ? [az.shr(m), bz.shr(m)] : [bz.shr(m), az.shr((m + 1))]);
              return { "kSkip": kSkip, "core": coreZ };
            }
            var p2m = ((m === 0) ? 1 : ((m < 31) ? (((1) | 0) << (m)) : ((((1) | 0) << ((m - 30))) * 1073741824)));
            if (((kSkip & 1) === 0)) {
              return { "kSkip": kSkip, "core": [cleanZero(truncDivV3(aIn, p2m)), cleanZero(truncDivV3(bIn, p2m))] };
            }
            var p2m1 = (((m + 1) < 31) ? (((1) | 0) << ((m + 1))) : ((((1) | 0) << ((m - 29))) * 1073741824));
            return { "kSkip": kSkip, "core": [cleanZero(truncDivV3(bIn, p2m)), cleanZero(truncDivV3(aIn, p2m1))] };
          }
          function format(naf) {
            /* @dqf:L516 [= MESH] */
            if (((!naf) || (naf.shells.length === 0))) {
              return "0";
            }
            var parts = [];
            var lim = Math.min(naf.shells.length, 36);
            var rhoCh = String.fromCharCode(961);
            var ellCh = String.fromCharCode(8230);
            for (var i = 0; i < lim; i++) {
              var d = naf.shells[i];
              var sg = naf.signs[i];
              var signStr = ((i === 0) ? ((sg < 0) ? "-" : "") : ((sg < 0) ? " - " : " + "));
              parts.push((signStr + ((d === 0) ? "1" : ((rhoCh + "^") + d))));
            }
            if ((naf.shells.length > lim)) {
              parts.push(((((" + " + ellCh) + " (") + naf.shells.length) + " shells)"));
            }
            return parts.join("");
          }
          function verifyCompiledBrick() {
            var naf = encode([141147, (-99806)]);
            var seen = Object.create(null);
            for (var i = 0; i < naf.shells.length; i++) {
              seen[naf.shells[i]] = 1;
            }
            for (var j = 0; j < naf.shells.length; j++) {
              if (!((!seen[(naf.shells[j] + 2)]))) return false;
            }
            var rec = decode(naf);
            var Z = zintPort.ops;
            if (Z) {
              if (!((rec[0].eq(141147) && rec[1].eq((-99806))))) return false;
            } else {
              if (!(((rec[0] === 141147) && (rec[1] === (-99806))))) return false;
            }
            var t16 = tag16(17, 4);
            if (!(((t16 >= 0) && (t16 <= 65535)))) return false;
            var j53 = stripZeroShells([24, 16]);
            if (!((((j53.kSkip === 6) && (j53.core[0] === 3)) && (j53.core[1] === 2)))) return false;
            var j53Odd = stripZeroShells([24, 17]);
            if (!((((j53Odd.kSkip === 1) && (j53Odd.core[0] === 17)) && (j53Odd.core[1] === 12)))) return false;
            if (Z) {
              var spZ = stripZeroShells([Z.fromNum(3).shl(250), Z.shl1(120)]);
              if (!((((spZ.kSkip === 241) && spZ.core[0].eq(Z.Z1)) && spZ.core[1].eq(Z.fromNum(3).shl(129))))) return false;
            }
            return true;
          }
          var _opsObj = {
            canonicalizePairs: canonicalizePairs,
            encode: encode,
            decode: decode,
            chiral16: chiral16,
            tag16: tag16,
            vRho: vRho,
            stripZeroShells: stripZeroShells,
            format: format
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encode,
            decode: decode,
            canonicalizePairs: canonicalizePairs,
            chiral16: chiral16,
            tag16: tag16,
            vRho: vRho,
            stripZeroShells: stripZeroShells,
            format: format,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_nafrho);
    })();

    return DQF;
  }

  install_nafrho._dqfInstallId = "install_nafrho";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_nafrho);
  }
  if (root && root.DQF) {
    root.DQF.install_nafrho = install_nafrho;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_nafrho: install_nafrho };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
