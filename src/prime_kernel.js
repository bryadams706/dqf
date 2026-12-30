/* @dqf-generated-from src/dqf/prime_kernel.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/prime_kernel.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/prime_kernel.cart.dqf
 * Bricks (1): dqf.prime_wire
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_prime_kernel(DQF) {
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
        id: "dqf.prime_wire",
        kind: "codec",
        requires: ["zint.uleb128", "z2.p0_quadrature", "dqf.nafrho"],
        optional: ["dqf.s20_damper", "wire.fermat_ecc48", "host.storage"],
        legacyAlias: "primeWire",
        pins: { in: "prime_wire_spec", out: "u8_wire" },
        doc: {
          summary: "Stateless 0x00..0x4F & 0x57 special-form prime wire framer (L05 Pell/Twin-Pell, Solinas Phi_8..Phi_1536 & Ba^-k BLS75, Lemniscate 0x4F, Mobius-Chebyshev 8M, Shared-Cofactor Pocklington/Chebyshev-Lucas, Chiral16 + SEC-DAEC48 Burst-2 heal).",
          in: "{ kVal, nExp } or 0x00..0x4F / 0x57 prime candidate descriptor",
          out: "Chiral16 / Fermat-65537 sealed hex wire descriptor with deterministic primality certificate & 1-bit / 2-bit burst repair",
          rosettaRef: ["KERNEL", "L03", "L04", "L05", "L06", "L11", "L12", "L04_EXT_PROTH_Z2", "S09", "S10", "S11", "S16", "S23", "S26", "S34", "S35", "S37", "S39", "S42", "S45", "S49", "S54", "S55", "S58", "S59", "S60", "S61", "S62", "S63"],
          guards: ["Keep sieve wheels <= 94,906,265 before WasmALU limb promotion, keep 0x50..0x56 reserved for Primorial Constellations, and preserve 100% single-bit Chiral16 repair across 0x00..0x4F plus 48/48 1-bit & 47/47 2-bit burst SEC-DAEC repair on 0x57."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var zintPort = ports["zint.uleb128"];
          var z2Port = ports["z2.p0_quadrature"];
          var nafPort = ports["dqf.nafrho"];
          var _optRef_s20Port = null;
          function _getOpt_s20Port() {
            if (_optRef_s20Port !== null) return _optRef_s20Port;
            _optRef_s20Port = ports.optional("dqf.s20_damper");
            return _optRef_s20Port;
          }
          var s20Port = {
            get: _getOpt_s20Port,
            get ops() { var p = _getOpt_s20Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_s20Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_s20Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_s20Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_s20Port(); return p ? p.stepRev : null; }
          };
          var _optRef_ecc48Port = null;
          function _getOpt_ecc48Port() {
            if (_optRef_ecc48Port !== null) return _optRef_ecc48Port;
            _optRef_ecc48Port = ports.optional("wire.fermat_ecc48");
            return _optRef_ecc48Port;
          }
          var ecc48Port = {
            get: _getOpt_ecc48Port,
            get ops() { var p = _getOpt_ecc48Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_ecc48Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_ecc48Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_ecc48Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_ecc48Port(); return p ? p.stepRev : null; }
          };
          var _optRef_storePort = null;
          function _getOpt_storePort() {
            if (_optRef_storePort !== null) return _optRef_storePort;
            _optRef_storePort = ports.optional("host.storage");
            return _optRef_storePort;
          }
          var storePort = {
            get: _getOpt_storePort,
            get ops() { var p = _getOpt_storePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_storePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_storePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_storePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_storePort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_CEIL_SQ53 = 94906265;
          var ROSETTA_CEIL_B_NORM53 = 67108863;
          var ROSETTA_CEIL_MUL53 = 54794158;
          /* Rosetta clause bound: S58.ProthTripleNexus */
          /* Rosetta clause bound: S59.Phi8JacobiTwinPell */
          /* Rosetta clause bound: S60.CoModulusSparseLift */
          /* Rosetta clause bound: S61.Lemniscate0x4F */
          /* Rosetta clause bound: S62.MobiusChebyshev8M */
          /* Rosetta clause bound: S63.TagPopcountRhoSkip */
          var TWO32 = 4294967296;
          var DRUM_PRIMES = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
          var ORTH_DRUM_PRIMES = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
          var PHASE_LABELS = ["8'_0deg_Fwd(+P_drum)", "8'_180deg_Rev(-P_drum)", "&,_90deg_Orth+(Fermat_z)", "&,_270deg_Orth-(Mersenne_z)"];
          var SMALL_PRIMES_64_NUM = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
          var QR_SCREEN_PRIMES = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
          var DET_MR64_BASES_NUM = [2, 325, 9375, 28178, 450775, 9780504, 1795265022];
          var PRIM_CHUNKS_61 = [255255, 1758203, 888939, 146969];
          var L05_AR = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41];
          var L05_BR = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29];
          var L05_LBL = ["(1,1)-", "(1,1)+", "(3,2)-", "(3,2)+", "(7,5)-", "(7,5)+", "(17,12)-", "(17,12)+", "(41,29)-", "(41,29)+"];
          var PK_STATE = {"init": 0, "hook": null, "cycMaxLimit": 0, "cycData": null, "cycCount": 0};
          function computeChiral16Tag(aIn, bIn) {
            /* @dqf:L128 [= MESH] */
            return nafPort.ops.tag16(aIn, bIn);
          }
          function nafFromZIntPair(a, b) {
            /* @dqf:L134 [= MESH] */
            return nafPort.ops.encode([a, b]);
          }
          function setWorkerHook(fn) {
            /* @dqf:L140 [= MESH] */
            PK_STATE.hook = fn;
          }
          function emitHook(step, mrs, sec, ringMasksHex) {
            /* @dqf:L146 [= MESH] */
            var hk = PK_STATE.hook;
            if (hk) {
              hk(step, mrs, sec, ringMasksHex);
            }
          }
          function stripHexPrefix(rawIn) {
            /* @dqf:L155 [= MESH] */
            var s = String((rawIn || "")).trim();
            if ((((s.length >= 2) && (s.charAt(0) === "0")) && ((s.charAt(1) === "x") || (s.charAt(1) === "X")))) {
              return s.slice(2);
            }
            return s;
          }
          function u64ToHex16(lo, hi) {
            /* @dqf:L165 [= MESH] */
            return (((hi) >>> 0).toString(16).padStart(8, "0") + ((lo) >>> 0).toString(16).padStart(8, "0"));
          }
          function hex64ToPair(hex) {
            /* @dqf:L171 [= MESH] */
            var h = stripHexPrefix((hex || "0")).padStart(16, "0");
            if ((h.length > 16)) {
              h = h.slice((h.length - 16));
            }
            return [((parseInt(h.slice(8, 16), 16)) >>> 0), ((parseInt(h.slice(0, 8), 16)) >>> 0)];
          }
          function pairBit64(pair, s) {
            /* @dqf:L181 [= MESH] */
            if (((s < 0) || (s >= 64))) {
              return false;
            }
            return ((s < 32) ? (((((pair[0]) >>> 0) >>> (s)) & 1) === 1) : (((((pair[1]) >>> 0) >>> ((s - 32))) & 1) === 1));
          }
          function hex64Bit(hex, s) {
            /* @dqf:L190 [= MESH] */
            return pairBit64(hex64ToPair(hex), s);
          }
          function pyMod(a, m) {
            /* @dqf:L196 [= MESH] */
            return zintPort.ops.from(a).pyMod(m);
          }
          function bitLength(n) {
            /* @dqf:L202 [= MESH] */
            return zintPort.ops.from(n).bitLength();
          }
          function ctzBig(n) {
            /* @dqf:L208 [= MESH] */
            return zintPort.ops.from(n).ctz();
          }
          function isqrt(nIn) {
            /* @dqf:L214 [= MESH] */
            var Z = zintPort.ops;
            var n = Z.from(nIn);
            if (n.lt(Z.Z2)) {
              return n;
            }
            var x = Z.shl1(((((n.bitLength() + 1)) | 0) >> (1)));
            var _wbCap_1 = 4096, _wbCnt_1 = 0;
            while (true) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var y = x.add(n.div(x)).shr(1);
              if (y.ge(x)) {
                return x;
              }
              x = y;
            }
            return x;
          }
          function gcdNum32(aIn, bIn) {
            /* @dqf:L233 [= MESH] */
            var a = ((Math.abs(aIn)) | 0);
            var b = ((Math.abs(bIn)) | 0);
            var _wbCap_2 = 128, _wbCnt_2 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return a;
          }
          function gcdBig(aIn, bIn) {
            /* @dqf:L246 [= MESH] */
            var Z = zintPort.ops;
            var a = Z.from(aIn).abs();
            var b = Z.from(bIn).abs();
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
              var u = bv;
              var v = rem;
              var _wbCap_3 = 128, _wbCnt_3 = 0;
              while ((v !== 0)) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                var t0 = (u % v);
                u = v;
                v = t0;
              }
              return Z.fromNum(u);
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
                var _wbCap_4 = 128, _wbCnt_4 = 0;
                while ((v1 !== 0)) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  var t1 = (u1 % v1);
                  u1 = v1;
                  v1 = t1;
                }
                return Z.fromNum(u1);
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
            var _wbCap_5 = 131072, _wbCnt_5 = 0;
            while ((!b.isZero())) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              if ((b.d.length === 1)) {
                var bv2 = ((b.d[0]) >>> 0);
                var r2 = a.modSmall(bv2);
                var u2 = bv2;
                var v2 = r2;
                var _wbCap_6 = 128, _wbCnt_6 = 0;
                while ((v2 !== 0)) {
                  if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                  var t2 = (u2 % v2);
                  u2 = v2;
                  v2 = t2;
                }
                return Z.fromNum(u2).shl(sh);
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
          function modInv(aIn, mIn) {
            /* @dqf:L336 [= MESH] */
            var Z = zintPort.ops;
            var m = Z.from(mIn);
            var t = Z.Z0;
            var nt = Z.Z1;
            var r = m;
            var nr = Z.from(aIn).pyMod(m);
            var _wbCap_7 = 131072, _wbCnt_7 = 0;
            while ((!nr.isZero())) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              var qr = r.divmod(nr);
              var q = qr[0];
              var tt = t.sub(q.mul(nt));
              t = nt;
              nt = tt;
              r = nr;
              nr = qr[1];
            }
            if (r.gt(Z.Z1)) {
              throw new Error("Non-invertible");
            }
            return (t.isNeg() ? t.add(m) : t);
          }
          function modPowSlow(baseIn, expIn, modIn) {
            /* @dqf:L360 [= MESH] */
            var Z = zintPort.ops;
            var m = Z.from(modIn);
            if (m.eq(Z.Z1)) {
              return Z.Z0;
            }
            var res = Z.Z1;
            var b = Z.from(baseIn).pyMod(m);
            var e = Z.from(expIn);
            var _wbCap_8 = 131072, _wbCnt_8 = 0;
            while (e.isPos()) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              if (e.isOdd()) {
                res = res.mul(b).mod(m);
              }
              e = e.shr(1);
              if (e.isPos()) {
                b = b.sqr().mod(m);
              }
            }
            return res;
          }
          function montWriteModulus(c, u) {
            /* @dqf:L383 [= MESH] */
            u.fill(0, 0, (c.L + 1));
            u.set(c.n.d, 0);
            if (c.spTbl) {
              u.set(c.spTbl, c.L);
            } else {
              u[c.L] = 0;
            }
          }
          function montWriteLimbs(L, u, off, z) {
            /* @dqf:L395 [= MESH] */
            u.fill(0, off, (off + L));
            var d = z.d;
            var m = Math.min(L, d.length);
            for (var i = 0; i < m; i++) {
              u[(off + i)] = d[i];
            }
          }
          function montReadLimbs(L, u, off) {
            /* @dqf:L406 [= MESH] */
            return new (zintPort.ops).ZInt(1, u.slice(off, (off + L)));
          }
          function montEvenAdd(a, b) {
            /* @dqf:L412 [= MESH] */
            var c = (this);
            var s = a.add(b);
            return (s.ge(c.n) ? s.sub(c.n) : s);
          }
          function montEvenSub(a, b) {
            /* @dqf:L420 [= MESH] */
            var c = (this);
            return (a.ge(b) ? a.sub(b) : a.add(c.n).sub(b));
          }
          function montEvenMul(a, b) {
            /* @dqf:L427 [= MESH] */
            var c = (this);
            return a.mul(b).mod(c.n);
          }
          function montEvenSqr(a) {
            /* @dqf:L434 [= MESH] */
            var c = (this);
            return a.sqr().mod(c.n);
          }
          function montEvenToMont(a) {
            /* @dqf:L441 [= MESH] */
            var c = (this);
            return zintPort.ops.from(a).pyMod(c.n);
          }
          function montEvenFromMont(a) {
            /* @dqf:L448 [= MESH] */
            return a;
          }
          function montEvenPow(baseIn, expIn) {
            /* @dqf:L454 [= MESH] */
            var c = (this);
            return modPowSlow(baseIn, expIn, c.n);
          }
          function montOddMul(a, b) {
            /* @dqf:L461 [= MESH] */
            var c = (this);
            var WASM = zintPort.ops.wasmAlu;
            var u = WASM.u32;
            var ex = WASM.exports;
            var L = c.L;
            var nSpan = c.nSpan;
            var aO = nSpan;
            var bO = ((nSpan + L) + 4);
            var outO = ((nSpan + (2 * L)) + 8);
            var scrO = (((nSpan + (4 * L)) + 32) & (~1));
            montWriteModulus(c, u);
            montWriteLimbs(L, u, aO, a);
            montWriteLimbs(L, u, bO, b);
            ex.montMul((aO * 4), (bO * 4), 0, (outO * 4), L, c.np0, (scrO * 4), 0);
            return montReadLimbs(L, u, outO);
          }
          function montOddSqr(a) {
            /* @dqf:L481 [= MESH] */
            var c = (this);
            var WASM = zintPort.ops.wasmAlu;
            var u = WASM.u32;
            var ex = WASM.exports;
            var L = c.L;
            var nSpan = c.nSpan;
            var aO = nSpan;
            var outO = ((nSpan + (2 * L)) + 8);
            var scrO = (((nSpan + (4 * L)) + 32) & (~1));
            montWriteModulus(c, u);
            montWriteLimbs(L, u, aO, a);
            ex.montSqr((aO * 4), 0, (outO * 4), L, c.np0, (scrO * 4));
            return montReadLimbs(L, u, outO);
          }
          function montOddToMont(aIn) {
            /* @dqf:L499 [= MESH] */
            var c = (this);
            return zintPort.ops.from(aIn).pyMod(c.n).shl(c.rBits).mod(c.n);
          }
          function montOddFromMont(aM) {
            /* @dqf:L506 [= MESH] */
            var c = (this);
            var WASM = zintPort.ops.wasmAlu;
            var u = WASM.u32;
            var ex = WASM.exports;
            var L = c.L;
            var nSpan = c.nSpan;
            var outO = nSpan;
            var tO = (((nSpan + L) + 16) & (~1));
            var accO = ((tO + (2 * L)) + 8);
            montWriteModulus(c, u);
            u.fill(0, tO, ((tO + (2 * L)) + 4));
            var lim = Math.min(L, aM.d.length);
            for (var i = 0; i < lim; i++) {
              u[(tO + i)] = aM.d[i];
            }
            ex.montRedc((tO * 4), 0, (outO * 4), L, c.np0, (accO * 4));
            return montReadLimbs(L, u, outO);
          }
          function montOddPowMont(bM, expIn, isBaseTwo) {
            /* @dqf:L528 [= MESH] */
            var c = (this);
            var Z = zintPort.ops;
            var expZ = Z.from(expIn);
            if (expZ.isZero()) {
              return c.oneM;
            }
            var topBit = (expZ.bitLength() - 1);
            if ((topBit === 0)) {
              return bM;
            }
            var WASM = Z.wasmAlu;
            var u = WASM.u32;
            var ex = WASM.exports;
            var L = c.L;
            var nSpan = c.nSpan;
            var bO = nSpan;
            var outO = ((nSpan + L) + 4);
            var expO = ((nSpan + (2 * L)) + 8);
            var scrO = ((((nSpan + (3 * L)) + expZ.d.length) + 32) & (~1));
            montWriteModulus(c, u);
            montWriteLimbs(L, u, outO, bM);
            u.fill(0, expO, ((expO + expZ.d.length) + 1));
            u.set(expZ.d, expO);
            var basePtr = 0;
            if ((!isBaseTwo)) {
              montWriteLimbs(L, u, bO, bM);
              basePtr = (bO * 4);
            }
            var cur = (topBit - 1);
            var rem = topBit;
            var chunk = ((L >= 64) ? 512 : rem);
            var _wbCap_9 = 4096, _wbCnt_9 = 0;
            while ((rem > 0)) {
              if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
              var step = ((rem > chunk) ? chunk : rem);
              ex.montPow(basePtr, (expO * 4), cur, step, 0, (outO * 4), L, c.np0, (scrO * 4), 0);
              cur = (cur - step);
              rem = (rem - step);
              if ((rem > 0)) {
                (DQF.checkCancel ? DQF.checkCancel() : undefined);
              }
            }
            return montReadLimbs(L, u, outO);
          }
          function montOddPowSmall(baseIn, expIn) {
            /* @dqf:L574 [= MESH] */
            var c = (this);
            var Z = zintPort.ops;
            var isTwo = (((typeof (baseIn)) === "number") ? (baseIn === 2) : Z.from(baseIn).eq(Z.Z2));
            return c.powMont((isTwo ? c.twoM : c.toMont(baseIn)), expIn, isTwo);
          }
          function montOddSqrChain(xMont, iters, tapZeta8) {
            /* @dqf:L583 [= MESH] */
            var c = (this);
            var Z = zintPort.ops;
            if ((iters <= 0)) {
              return { "resM": xMont, "prev1M": Z.Z0, "prev2M": Z.Z0 };
            }
            var WASM = Z.wasmAlu;
            var u = WASM.u32;
            var ex = WASM.exports;
            var L = c.L;
            var nSpan = c.nSpan;
            var xO = nSpan;
            var p1O = ((nSpan + L) + 4);
            var p2O = ((nSpan + (2 * L)) + 8);
            var scrO = (((nSpan + (4 * L)) + 32) & (~1));
            montWriteModulus(c, u);
            montWriteLimbs(L, u, xO, xMont);
            u.fill(0, p1O, (p1O + L));
            u.fill(0, p2O, (p2O + L));
            var rem = iters;
            var chunk = ((L >= 64) ? 512 : rem);
            var _wbCap_10 = 4096, _wbCnt_10 = 0;
            while ((rem > 0)) {
              if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
              var step = ((rem > (chunk + 4)) ? chunk : rem);
              var doTap = Boolean((tapZeta8 && (step === rem)));
              ex.montSqrChain((xO * 4), (doTap ? (p1O * 4) : 0), (doTap ? (p2O * 4) : 0), step, 0, L, c.np0, (scrO * 4));
              rem = (rem - step);
              if ((rem > 0)) {
                (DQF.checkCancel ? DQF.checkCancel() : undefined);
              }
            }
            return { "resM": montReadLimbs(L, u, xO), "prev1M": (tapZeta8 ? montReadLimbs(L, u, p1O) : Z.Z0), "prev2M": (tapZeta8 ? montReadLimbs(L, u, p2O) : Z.Z0) };
          }
          function montOddLucasChainPairFromM(pM, expIn) {
            /* @dqf:L622 [= MESH] */
            var c = (this);
            var Z = zintPort.ops;
            var expZ = Z.from(expIn);
            if (expZ.isZero()) {
              return [c.twoM, pM];
            }
            var topBit = (expZ.bitLength() - 1);
            var WASM = Z.wasmAlu;
            var u = WASM.u32;
            var ex = WASM.exports;
            var L = c.L;
            var nSpan = c.nSpan;
            var vkO = nSpan;
            var vk1O = ((nSpan + L) + 4);
            var pO = ((nSpan + (2 * L)) + 8);
            var tO = ((nSpan + (3 * L)) + 12);
            var expO = ((nSpan + (4 * L)) + 16);
            var scrO = ((((nSpan + (5 * L)) + expZ.d.length) + 32) & (~1));
            montWriteModulus(c, u);
            montWriteLimbs(L, u, vkO, c.twoM);
            montWriteLimbs(L, u, vk1O, pM);
            montWriteLimbs(L, u, pO, pM);
            montWriteLimbs(L, u, tO, c.twoM);
            u.fill(0, expO, ((expO + expZ.d.length) + 1));
            u.set(expZ.d, expO);
            var cur = topBit;
            var rem = (topBit + 1);
            var chunk = ((L >= 64) ? 512 : rem);
            var _wbCap_11 = 4096, _wbCnt_11 = 0;
            while ((rem > 0)) {
              if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
              var step = ((rem > chunk) ? chunk : rem);
              ex.sl2LucasChain((vkO * 4), (vk1O * 4), (pO * 4), (tO * 4), (expO * 4), cur, step, 0, L, c.np0, (scrO * 4));
              cur = (cur - step);
              rem = (rem - step);
              if ((rem > 0)) {
                (DQF.checkCancel ? DQF.checkCancel() : undefined);
              }
            }
            return [montReadLimbs(L, u, vkO), montReadLimbs(L, u, vk1O)];
          }
          function montOddLucasVFromM(pM, expIn) {
            /* @dqf:L665 [= MESH] */
            var c = (this);
            return c.lucasChainPairFromM(pM, expIn)[0];
          }
          function createMontCtx(nIn) {
            /* @dqf:L672 [= MESH] */
            var Z = zintPort.ops;
            var n = Z.from(nIn);
            if ((!n.isOdd())) {
              return { "n": n, "L": n.d.length, "oneM": Z.Z1, "twoM": Z.Z2.mod(n), "negOneM": n.sub(Z.Z1), "add": montEvenAdd, "sub": montEvenSub, "mul": montEvenMul, "sqr": montEvenSqr, "toMont": montEvenToMont, "fromMont": montEvenFromMont, "powSmall": montEvenPow, "powMont": montEvenPow };
            }
            var rawL = n.d.length;
            var L = Z.karPadLen(rawL);
            var rBits = (L * 32);
            var n0 = ((n.d[0]) >>> 0);
            var inv = 1;
            for (var k = 0; k < 5; k++) {
              inv = Math.imul(inv, (((2 - Math.imul(n0, inv))) | 0));
            }
            var np0 = (((-inv)) >>> 0);
            var oneM = Z.shl1(rBits).mod(n);
            var twoM = oneM.add(oneM);
            if (twoM.ge(n)) {
              twoM = twoM.sub(n);
            }
            var negOneM = n.sub(oneM);
            var spTbl = null;
            if ((L >= 16)) {
              var tmpSp = [];
              var carS = 0;
              for (var ps = 0; ps <= rawL; ps++) {
                var vs = (((ps < rawL) ? ((n.d[ps]) >>> 0) : 0) + carS);
                var digS = 0;
                if ((vs >= 2147483648)) {
                  digS = (((vs - TWO32)) | 0);
                  carS = 1;
                } else {
                  digS = ((vs) | 0);
                  carS = 0;
                }
                if ((digS !== 0)) {
                  tmpSp.push(ps, digS);
                }
              }
              var kSp = (((tmpSp.length) >>> 0) >>> (1));
              if ((((kSp >= 1) && ((kSp + 4) < L)) && (kSp <= (((L) >>> 0) >>> (1))))) {
                spTbl = new Uint32Array((1 + tmpSp.length));
                spTbl[0] = kSp;
                for (var si = 0; si < tmpSp.length; si++) {
                  spTbl[(1 + si)] = ((tmpSp[si]) >>> 0);
                }
              }
            }
            var nSpan = ((2 * L) + 8);
            return { "n": n, "L": L, "rBits": rBits, "np0": np0, "nSpan": nSpan, "spTbl": spTbl, "oneM": oneM, "twoM": twoM, "negOneM": negOneM, "add": montEvenAdd, "sub": montEvenSub, "mul": montOddMul, "sqr": montOddSqr, "toMont": montOddToMont, "fromMont": montOddFromMont, "powSmall": montOddPowSmall, "powMont": montOddPowMont, "sqrChain": montOddSqrChain, "lucasChainPairFromM": montOddLucasChainPairFromM, "lucasVFromM": montOddLucasVFromM };
          }
          function modPow(baseIn, expIn, modIn) {
            /* @dqf:L762 [= MESH] */
            var Z = zintPort.ops;
            var m = Z.from(modIn);
            if (m.eq(Z.Z1)) {
              return Z.Z0;
            }
            if (m.isOdd()) {
              var ctx = createMontCtx(m);
              return ctx.fromMont(ctx.powMont(ctx.toMont(baseIn), expIn, false));
            }
            return modPowSlow(baseIn, expIn, m);
          }
          function approxDecimalDigits53(bits) {
            /* @dqf:L777 [= MESH] */
            var b = Math.max(1, ((Number(bits)) | 0));
            var hi = cleanZero(Math.trunc((b) / 10000));
            var lo = (b - (hi * 10000));
            return (cleanZero(Math.trunc((((hi * 3010299957) + cleanZero(Math.trunc(((lo * 301030)) / 1000)))) / 1000000)) + 1);
          }
          function fastOddPrimesUpto(limit) {
            /* @dqf:L786 [= MESH] */
            var half = (((limit) | 0) >> (1));
            var sv = new Uint8Array((half + 1));
            var i = 1;
            var _wbCap_12 = 65536, _wbCnt_12 = 0;
            while (((((((i) | 0) << (1)) | 1) * ((((i) | 0) << (1)) | 1)) <= limit)) {
              if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
              if ((!sv[i])) {
                var p = ((((i) | 0) << (1)) | 1);
                var j = ((((p * p)) | 0) >> (1));
                var _wbCap_13 = 131072, _wbCnt_13 = 0;
                while ((j <= half)) {
                  if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                  sv[j] = 1;
                  j = (j + p);
                }
              }
              i = (i + 1);
            }
            var out = [];
            for (var k = 1; k <= half; k++) {
              if ((!sv[k])) {
                out.push(((((k) | 0) << (1)) | 1));
              }
            }
            return out;
          }
          function prodTree(arr) {
            /* @dqf:L812 [= MESH] */
            var Z = zintPort.ops;
            if (((!arr) || (!arr.length))) {
              return Z.Z1;
            }
            var cur = [];
            for (var i = 0; i < arr.length; i++) {
              cur.push(Z.from(arr[i]));
            }
            var _wbCap_14 = 64, _wbCnt_14 = 0;
            while ((cur.length > 1)) {
              if (++_wbCnt_14 > _wbCap_14) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_14); }
              var nxt = [];
              for (var j = 0; j < (cur.length - 1); j += 2) {
                nxt.push(cur[j].mul(cur[(j + 1)]));
              }
              if (((cur.length & 1) === 1)) {
                nxt.push(cur[(cur.length - 1)]);
              }
              cur = nxt;
            }
            return cur[0];
          }
          function sqrtModPNum(aIn, p) {
            /* @dqf:L836 [= MESH] */
            var mp = zintPort.ops.modPowSafe53;
            var a = euclidModV3(aIn, p);
            if ((a === 0)) {
              return 0;
            }
            if ((p === 2)) {
              return a;
            }
            if ((mp(a, ((((p - 1)) >>> 0) >>> (1)), p) !== 1)) {
              return null;
            }
            if (((p & 3) === 3)) {
              return mp(a, ((((p + 1)) >>> 0) >>> (2)), p);
            }
            if (((p & 7) === 5)) {
              var twoA = ((2 * a) % p);
              var v = mp(twoA, ((((p - 5)) >>> 0) >>> (3)), p);
              var v2 = ((v * v) % p);
              var inner = (((((twoA * v2) % p) + p) - 1) % p);
              return ((((a * v) % p) * inner) % p);
            }
            var q = (p - 1);
            var s = 0;
            var _wbCap_15 = 64, _wbCnt_15 = 0;
            while (((q & 1) === 0)) {
              if (++_wbCnt_15 > _wbCap_15) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_15); }
              q = (((q) >>> 0) >>> (1));
              s = (s + 1);
            }
            var z = 3;
            var _wbCap_16 = 4096, _wbCnt_16 = 0;
            while ((mp(z, ((((p - 1)) >>> 0) >>> (1)), p) === 1)) {
              if (++_wbCnt_16 > _wbCap_16) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_16); }
              z = (z + 1);
            }
            var m = s;
            var c = mp(z, q, p);
            var t = mp(a, q, p);
            var r = mp(a, ((((q + 1)) >>> 0) >>> (1)), p);
            var _wbCap_17 = 64, _wbCnt_17 = 0;
            while ((t !== 1)) {
              if (++_wbCnt_17 > _wbCap_17) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_17); }
              var i = 1;
              var tmp = ((t * t) % p);
              var _wbCap_18 = 64, _wbCnt_18 = 0;
              while ((tmp !== 1)) {
                if (++_wbCnt_18 > _wbCap_18) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_18); }
                tmp = ((tmp * tmp) % p);
                i = (i + 1);
              }
              var b = mp(c, (((1) | 0) << (((m - i) - 1))), p);
              m = i;
              c = ((b * b) % p);
              t = ((t * c) % p);
              r = ((r * b) % p);
            }
            return r;
          }
          function mulZ2(u, v) {
            /* @dqf:L890 [= MESH] */
            var Z = zintPort.ops;
            var u0 = Z.from(u[0]);
            var u1 = Z.from(u[1]);
            var v0 = Z.from(v[0]);
            var v1 = Z.from(v[1]);
            return [u0.mul(v0).add(u1.mul(v1).shl(1)), u0.mul(v1).add(u1.mul(v0))];
          }
          function normZ2(u) {
            /* @dqf:L901 [= MESH] */
            var Z = zintPort.ops;
            var u0 = Z.from(u[0]);
            var u1 = Z.from(u[1]);
            return u0.sqr().sub(u1.sqr().shl(1));
          }
          function normSplitQuat(q) {
            /* @dqf:L910 [= MESH] */
            var Z = zintPort.ops;
            var q0 = Z.from(q[0]);
            var q1 = Z.from(q[1]);
            var q2 = Z.from(q[2]);
            var q3 = Z.from(q[3]);
            return q0.sqr().add(q1.sqr()).sub(q2.sqr().add(q3.sqr()).shl(1));
          }
          function reduceToTrack(aIn, bIn) {
            /* @dqf:L921 [= MESH] */
            var Z = zintPort.ops;
            var a = Z.from(aIn);
            var b = Z.from(bIn);
            var n = normZ2([a, b]);
            if (n.isZero()) {
              return [Z.Z0, Z.Z0];
            }
            if (n.isNeg()) {
              var u = mulZ2([a, b], [Z.Z1, Z.Z1]);
              a = u[0];
              b = u[1];
            }
            if (a.isNeg()) {
              a = a.neg();
              b = b.neg();
            }
            var U_DN = [Z.fromNum(3), Z.fromNum((-2))];
            var U_UP = [Z.fromNum(3), Z.Z2];
            var _wbCap_19 = 65536, _wbCnt_19 = 0;
            while (b.shl(1).ge(a)) {
              if (++_wbCnt_19 > _wbCap_19) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_19); }
              var d1 = mulZ2([a, b], U_DN);
              a = d1[0];
              b = d1[1];
            }
            var _wbCap_20 = 65536, _wbCnt_20 = 0;
            while (b.shl(1).le(a.neg())) {
              if (++_wbCnt_20 > _wbCap_20) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_20); }
              var d2 = mulZ2([a, b], U_UP);
              a = d2[0];
              b = d2[1];
            }
            return [a, (b.isNeg() ? b.neg() : b)];
          }
          function divmodZ2(u, v) {
            /* @dqf:L955 [= MESH] */
            var u0 = zintPort.ops.from(u[0]);
            var u1 = zintPort.ops.from(u[1]);
            var v0 = zintPort.ops.from(v[0]);
            var v1 = zintPort.ops.from(v[1]);
            var nv = normZ2([v0, v1]);
            var n0 = u0.mul(v0).sub(u1.mul(v1).shl(1));
            var n1 = u1.mul(v0).sub(u0.mul(v1));
            if (nv.isNeg()) {
              n0 = n0.neg();
              n1 = n1.neg();
              nv = nv.neg();
            }
            var twoNv = nv.shl(1);
            var q0 = ((!n0.isNeg()) ? n0.shl(1).add(nv).div(twoNv) : n0.neg().shl(1).add(nv).div(twoNv).neg());
            var q1 = ((!n1.isNeg()) ? n1.shl(1).add(nv).div(twoNv) : n1.neg().shl(1).add(nv).div(twoNv).neg());
            var qv = mulZ2([q0, q1], [v0, v1]);
            return [[q0, q1], [u0.sub(qv[0]), u1.sub(qv[1])]];
          }
          function setBit96(arr, r) {
            /* @dqf:L977 [= MESH] */
            var idx = (((r) >>> 0) >>> (5));
            arr[idx] = (arr[idx] | (((1) | 0) << ((r & 31))));
          }
          function hasBit96(arr, r) {
            /* @dqf:L984 [= MESH] */
            return (((((arr[(((r) >>> 0) >>> (5))]) >>> 0) >>> ((r & 31))) & 1) !== 0);
          }
          function ensurePrimeTables(frameIn) {
            /* @dqf:L990 [= MESH] */
            if ((PK_STATE.init !== 0)) {
              return PK_STATE;
            }
            var Z = zintPort.ops;
            var Naf = nafPort.ops;
            PK_STATE.wasmAlu = Z.wasmAlu;
            PK_STATE.prothNtt = Z.prothNtt;
            PK_STATE.ZInt = Z.ZInt;
            PK_STATE.Z0 = Z.Z0;
            PK_STATE.Z1 = Z.Z1;
            PK_STATE.Z2 = Z.Z2;
            PK_STATE.Z_M1 = Z.Z_M1;
            PK_STATE.SMALL_Z = Z.SMALL_Z;
            PK_STATE.nafCompat = { "canonicalizePairs": Naf.canonicalizePairs, "fromZIntPair": nafFromZIntPair, "chiral16": Naf.chiral16, "chiral16Pair": computeChiral16Tag };
            PK_STATE.all8Keystones = [[0, 7, [Z.fromNum(3), Z.Z1], 3], [1, 17, [Z.fromNum(5), Z.Z2], 11], [2, 23, [Z.fromNum(5), Z.Z1], 5], [3, 31, [Z.fromNum(7), Z.fromNum(3)], 23], [4, 41, [Z.fromNum(7), Z.Z2], 65], [5, 47, [Z.fromNum(7), Z.Z1], 7], [6, 71, [Z.fromNum(11), Z.fromNum(5)], 59], [7, 73, [Z.fromNum(9), Z.Z2], 41]];
            var axial = [];
            var totDrum = Z.Z2;
            var preSplit = [];
            var cList = [2, 8, 38, 68];
            var stAcc = Z.Z2;
            for (var i = 0; i < DRUM_PRIMES.length; i++) {
              var q = DRUM_PRIMES[i];
              var bad = new Uint32Array(3);
              for (var ci = 0; ci < 4; ci++) {
                var rm = (cList[ci] % q);
                if ((rm === 0)) {
                  setBit96(bad, 0);
                } else {
                  var rt = sqrtModPNum(rm, q);
                  if ((rt !== null)) {
                    setBit96(bad, rt);
                    setBit96(bad, ((q - rt) % q));
                  }
                }
              }
              axial.push([q, bad]);
              totDrum = totDrum.mulSmall(q);
              if ((((q & 7) === 1) || ((q & 7) === 7))) {
                var r2 = sqrtModPNum(2, q);
                preSplit.push([q, stAcc, r2, (q - r2)]);
                stAcc = stAcc.mulSmall(q);
              }
            }
            PK_STATE.axialTumblers = axial;
            PK_STATE.totalPDrum = totDrum;
            PK_STATE.preSplitTumblers = preSplit;
            var order = [0, 6];
            var seen = new Uint8Array(64);
            seen[0] = 1;
            seen[6] = 1;
            for (var b = 0; b < 16; b++) {
              for (var q4 = 1; q4 < 4; q4++) {
                var v = ((b + (17 * q4)) & 63);
                if ((!seen[v])) {
                  seen[v] = 1;
                  order.push(v);
                }
              }
              var v0 = ((b + 1) & 63);
              if ((!seen[v0])) {
                seen[v0] = 1;
                order.push(v0);
              }
            }
            for (var k = 0; k < 64; k++) {
              if ((!seen[k])) {
                order.push(k);
              }
            }
            PK_STATE.pll64 = order;
            var qr17Mask = 0;
            var qr19Mask = 0;
            for (var qk = 1; qk < 9; qk++) {
              qr17Mask = (qr17Mask | (((1) | 0) << (((qk * qk) % 17))));
            }
            for (var qj = 1; qj < 10; qj++) {
              qr19Mask = (qr19Mask | (((1) | 0) << (((qj * qj) % 19))));
            }
            var oddPrimes = fastOddPrimesUpto(131072);
            var split16k = [];
            var hiS17 = [];
            var hiS3 = [];
            var hiS5 = [];
            for (var pi = 0; pi < oddPrimes.length; pi++) {
              var p = oddPrimes[pi];
              var rem8 = (p & 7);
              if ((p < 7)) {
                continue;
              }
              if ((p <= 16384)) {
                if (((rem8 === 1) || (rem8 === 7))) {
                  split16k.push([p, Z.modInvNum(sqrtModPNum(2, p), p)]);
                }
              } else if ((p <= 65536)) {
                if (((rem8 === 1) || (rem8 === 7))) {
                  hiS17.push(p);
                }
                var pQr19 = (((((qr19Mask) | 0) >> ((p % 19))) & 1) !== 0);
                if ((((rem8 === 1) || (rem8 === 7)) === (((p & 3) === 1) ? pQr19 : (!pQr19)))) {
                  hiS3.push(p);
                }
                if ((((((qr17Mask) | 0) >> ((p % 17))) & 1) !== 0)) {
                  hiS5.push(p);
                }
              }
            }
            var guardSplit = prodTree(hiS17);
            PK_STATE.oddPrimes = oddPrimes;
            PK_STATE.split16k = split16k;
            PK_STATE.guardSplit = guardSplit;
            PK_STATE.guardSec = { "1": guardSplit, "7": guardSplit, "3": prodTree(hiS3), "5": prodTree(hiS5) };
            PK_STATE.init = 1;
            getCyc24RootPack(131072);
            return PK_STATE;
          }
          function beamBaseX(halfB, oddT, seedOffset) {
            /* @dqf:L1127 [= MESH] */
            var Z = zintPort.ops;
            var st = ensurePrimeTables();
            var base = (oddT ? Z.fromNum(43).shl((halfB - 5)).add(Z.Z1) : Z.fromNum(3).shl((halfB - 2)).add(Z.fromNum(3)));
            return (seedOffset ? base.add(st.totalPDrum.mulSmall(seedOffset).shl(6)) : base);
          }
          function spinLockAxial(xBase) {
            /* @dqf:L1136 [= MESH] */
            var Z = zintPort.ops;
            var axial = ensurePrimeTables().axialTumblers;
            var x = Z.from(xBase);
            var stride = Z.Z2;
            for (var i = 0; i < axial.length; i++) {
              var q = axial[i][0];
              var bad = axial[i][1];
              var r = x.modSmall(q);
              var sm = stride.modSmall(q);
              var clicks = 0;
              var _wbCap_21 = 128, _wbCnt_21 = 0;
              while (hasBit96(bad, r)) {
                if (++_wbCnt_21 > _wbCap_21) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_21); }
                r = (r + sm);
                if ((r >= q)) {
                  r = (r - q);
                }
                clicks = (clicks + 1);
              }
              if ((clicks > 0)) {
                x = x.add(stride.mulSmall(clicks));
              }
              stride = stride.mulSmall(q);
            }
            return x;
          }
          function spinLockOrthZ(xOrth, zInit) {
            /* @dqf:L1164 [= MESH] */
            var Z = zintPort.ops;
            var xo = Z.from(xOrth);
            var z = Z.from(zInit);
            var stride = Z.Z2;
            for (var i = 0; i < ORTH_DRUM_PRIMES.length; i++) {
              var q = ORTH_DRUM_PRIMES[i];
              var xm = xo.modSmall(q);
              var inv2 = ((((q + 1)) | 0) >> (1));
              var bad = new Uint32Array(3);
              if ((xm === 0)) {
                setBit96(bad, 0);
              } else {
                var rta = sqrtModPNum((((xm * xm) * inv2) % q), q);
                if ((rta !== null)) {
                  setBit96(bad, rta);
                  setBit96(bad, ((q - rta) % q));
                }
              }
              var rhsB = ((((xm * xm) + 4) * inv2) % q);
              if ((rhsB === 0)) {
                setBit96(bad, 0);
              } else {
                var rtb = sqrtModPNum(rhsB, q);
                if ((rtb !== null)) {
                  setBit96(bad, rtb);
                  setBit96(bad, ((q - rtb) % q));
                }
              }
              var r = z.modSmall(q);
              var sm = stride.modSmall(q);
              var clicks = 0;
              var _wbCap_22 = 128, _wbCnt_22 = 0;
              while (hasBit96(bad, r)) {
                if (++_wbCnt_22 > _wbCap_22) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_22); }
                r = (r - sm);
                if ((r < 0)) {
                  r = (r + q);
                }
                clicks = (clicks + 1);
              }
              if ((clicks > 0)) {
                z = z.sub(stride.mulSmall(clicks));
              }
              stride = stride.mulSmall(q);
            }
            return [z, stride];
          }
          function spinPinKeystone(xBase, qPin, rModQ2) {
            /* @dqf:L1213 [= MESH] */
            var Z = zintPort.ops;
            var st = ensurePrimeTables();
            var preSplit = st.preSplitTumblers;
            var xb = Z.from(xBase);
            var q2 = (qPin * qPin);
            var remQ2 = xb.modSmall(q2);
            var clicks0 = ((euclidModV3((rModQ2 - remQ2), q2) * ((((q2 + 1)) >>> 0) >>> (1))) % q2);
            var x = xb.add(Z.fromNum((clicks0 * 2)));
            var passed = false;
            for (var i = 0; i < preSplit.length; i++) {
              var q = preSplit[i][0];
              var stAcc = preSplit[i][1];
              var r1 = preSplit[i][2];
              var r2 = preSplit[i][3];
              if ((q === qPin)) {
                passed = true;
                continue;
              }
              var curSt = stAcc.mulSmall((passed ? qPin : q2));
              var rq = x.modSmall(q);
              var sq = curSt.modSmall(q);
              var clicks = 0;
              var _wbCap_23 = 128, _wbCnt_23 = 0;
              while (((rq === r1) || (rq === r2))) {
                if (++_wbCnt_23 > _wbCap_23) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_23); }
                rq = (rq + sq);
                if ((rq >= q)) {
                  rq = (rq - q);
                }
                clicks = (clicks + 1);
              }
              if ((clicks > 0)) {
                x = x.add(curSt.mulSmall(clicks));
              }
            }
            return { "xp": x, "stK": st.totalPDrum.mulSmall(qPin) };
          }
          function encodeUleb128(val) {
            /* @dqf:L1252 [= MESH] */
            var v = cleanZero(Math.trunc((Number(val) || 0)));
            var out = [];
            if ((v < 0)) {
              throw new Error("Negative ULEB128");
            }
            var _wbCap_24 = 16, _wbCnt_24 = 0;
            while (true) {
              if (++_wbCnt_24 > _wbCap_24) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_24); }
              var b = (v & 127);
              v = cleanZero(Math.trunc((v) / 128));
              if ((v !== 0)) {
                out.push((b | 128));
              } else {
                out.push(b);
                break;
              }
            }
            return out;
          }
          function decodeUleb128(bytes, pos) {
            /* @dqf:L1273 [= MESH] */
            var p = (pos || 0);
            var val = 0;
            var mult = 1;
            var _wbCap_25 = 16, _wbCnt_25 = 0;
            while (true) {
              if (++_wbCnt_25 > _wbCap_25) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_25); }
              if ((p >= bytes.length)) {
                throw new Error("Truncated ULEB128");
              }
              var b = bytes[p];
              p = (p + 1);
              val = (val + ((b & 127) * mult));
              if (((b & 128) === 0)) {
                return [val, p];
              }
              mult = (mult * 128);
            }
            return [val, p];
          }
          function bytesToHex(arr) {
            /* @dqf:L1294 [= MESH] */
            var s = "";
            for (var i = 0; i < arr.length; i++) {
              s = (s + (arr[i] & 255).toString(16).padStart(2, "0"));
            }
            return s;
          }
          function hexToBytes(hexStr) {
            /* @dqf:L1304 [= MESH] */
            var raw = stripHexPrefix(hexStr);
            var clean = "";
            for (var i = 0; i < raw.length; i++) {
              var ch = raw.charAt(i);
              if ((" _\n\r\t".indexOf(ch) < 0)) {
                clean = (clean + ch);
              }
            }
            if (((clean.length < 2) || ((clean.length & 1) === 1))) {
              throw new Error("Even hex length required");
            }
            var out = new Uint8Array((((clean.length) | 0) >> (1)));
            for (var j = 0; j < out.length; j++) {
              var v = parseInt(clean.slice((j * 2), ((j * 2) + 2)), 16);
              if (Number.isNaN(v)) {
                throw new Error("Invalid hex");
              }
              out[j] = v;
            }
            return out;
          }
          function packDescriptor(phaseOrKey, sectorOrDir, isKeystone, targetBits, tStep, tag16) {
            /* @dqf:L1329 [= MESH] */
            var hdr = (isKeystone ? ((16 | ((((sectorOrDir ? 1 : 0)) | 0) << (3))) | (phaseOrKey & 7)) : ((((((((sectorOrDir) | 0) >> (1)) & 3)) | 0) << (2)) | (phaseOrKey & 3)));
            return new Uint8Array([((((tag16) | 0) >> (8)) & 255), (tag16 & 255), hdr].concat(encodeUleb128(targetBits), encodeUleb128(tStep)));
          }
          function decodeDescriptor(blob, seedOffset) {
            /* @dqf:L1338 [= MESH] */
            var Z = zintPort.ops;
            if (((blob.length === 4) && (blob[2] === 79))) {
              var tag4F = ((((blob[0]) | 0) << (8)) | blob[1]);
              var nLem = blob[3];
              if ((((nLem < 3) || (nLem > 27)) || ((nLem & 1) === 0))) {
                throw new Error("Invalid Lemniscate 0x4F n_odd");
              }
              var lem = evalLemniscateOdd(nLem);
              if ((computeChiral16Tag(lem.s, lem.v) !== tag4F)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": lem.s, "dualPrimeV": lem.v, "rParam": lem.r, "targetBits": lem.s.bitLength(), "tStep": nLem, "tag16": tag4F, "frameType": (("Lemniscate_DualPrime_E" + nLem) + "(0x4f)"), "coords": [lem.s, lem.v.sqr()], "is2D": true };
            }
            if ((blob.length < 5)) {
              throw new Error("Descriptor < 5 bytes");
            }
            var tag16 = ((((blob[0]) | 0) << (8)) | blob[1]);
            var hdr = blob[2];
            var u1 = decodeUleb128(blob, 3);
            var targetBits = u1[0];
            var u2 = decodeUleb128(blob, u1[1]);
            var tStep = u2[0];
            if ((u2[1] !== blob.length)) {
              throw new Error("Trailing bytes in wire");
            }
            if ((hdr === 64)) {
              var nExpP = targetBits;
              if (((nExpP < 8) || (nExpP > 131072))) {
                throw new Error("Invalid Proth params");
              }
              if ((tag16 !== 54529)) {
                var stP = tStep;
                var kCompact = (513 + (2 * stP));
                var expTag = computeChiral16Tag(kCompact, nExpP);
                if ((expTag === 54529)) {
                  expTag = 54531;
                }
                if ((expTag !== tag16)) {
                  throw new Error("Proth Chiral16 Mismatch");
                }
                var pCandC = Z.fromNum(kCompact).shl(nExpP).add(Z.Z1);
                return { "prime": pCandC, "targetBits": pCandC.bitLength(), "tStep": stP, "kVal": kCompact, "tag16": tag16, "frameType": (((("Proth_" + kCompact) + "*2^") + nExpP) + "+1(0x40)"), "coords": [Z.fromNum(kCompact), Z.shl1(nExpP)], "is2D": true };
              }
              var kValP = tStep;
              if (((kValP & 1) === 0)) {
                throw new Error("Invalid Proth params");
              }
              var pCand = Z.fromNum(kValP).shl(nExpP).add(Z.Z1);
              return { "prime": pCand, "targetBits": pCand.bitLength(), "tStep": kValP, "kVal": kValP, "tag16": tag16, "frameType": (((("Proth_" + kValP) + "*2^") + nExpP) + "+1(0x40)"), "coords": [Z.fromNum(kValP), Z.shl1(nExpP)], "is2D": true };
            }
            if (((hdr >= 68) && (hdr <= 77))) {
              var rIdxL = (hdr - 68);
              var mExpL = targetBits;
              var qValL = tStep;
              if (((((mExpL < 4) || (mExpL > 65536)) || (qValL < 1)) || ((qValL & 1) === 0))) {
                throw new Error("Invalid L05 params");
              }
              var aRL = L05_AR[rIdxL];
              var bRL = L05_BR[rIdxL];
              var xmL = Z.fromNum((3 * qValL)).shl(mExpL);
              var aL05 = xmL.add(aRL);
              var bL05 = Z.fromNum(bRL);
              if ((computeChiral16Tag(aL05, bL05) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              var pL05 = normZ2([aL05, bL05]);
              return { "prime": pL05, "targetBits": pL05.bitLength(), "tStep": qValL, "tag16": tag16, "frameType": (((("Rosetta_L05_" + L05_LBL[rIdxL]) + "(0x") + hdr.toString(16)) + ")"), "coords": [aL05, bL05], "is2D": true };
            }
            if ((hdr === 78)) {
              var rPairT = (targetBits & 7);
              var mExpT = (((targetBits) >>> 0) >>> (3));
              var qValT = tStep;
              if ((((((rPairT > 4) || (mExpT < 4)) || (mExpT > 65536)) || (qValT < 1)) || ((qValT & 1) === 0))) {
                throw new Error("Invalid Twin-Pell 0x4E params");
              }
              var aRT = Math.abs(L05_AR[((rPairT * 2) + 1)]);
              var bRT = L05_BR[((rPairT * 2) + 1)];
              var xmT = Z.fromNum((3 * qValT)).shl(mExpT);
              var aMinT = xmT.sub(aRT);
              var aPlsT = xmT.add(aRT);
              var bZT = Z.fromNum(bRT);
              var expTagT = ((computeChiral16Tag(aMinT, bZT) ^ ((Math.imul(computeChiral16Tag(aPlsT, bZT), 257) + (rPairT * 40503)) & 65535)) & 65535);
              if ((expTagT !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              var pMinT = normZ2([aMinT, bZT]);
              var pPlsT = normZ2([aPlsT, bZT]);
              return { "prime": pMinT, "twinPrime": pPlsT, "targetBits": pMinT.bitLength(), "tStep": qValT, "mExp": mExpT, "rPairIdx": rPairT, "tag16": tag16, "frameType": (((("TwinPell_L05_(" + aRT) + ",") + bRT) + ")+-(0x4e)"), "coords": [aMinT, bZT], "twinCoords": [aPlsT, bZT], "is2D": true };
            }
            if ((hdr === 57)) {
              var aExp8 = targetBits;
              var st8 = tStep;
              if (((aExp8 < 1) || (aExp8 > 32768))) {
                throw new Error("Out-of-cone Phi8 aExp");
              }
              var kVal8 = (513 + (2 * st8));
              var Y8 = Z.fromNum(kVal8).shl(aExp8);
              var y2_8 = Y8.sqr();
              var phi8 = y2_8.sqr().add(Z.Z1);
              var trA8 = y2_8.add(Z.Z1);
              var trB8 = Y8;
              if ((computeChiral16Tag(trA8, trB8) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": phi8, "targetBits": phi8.bitLength(), "tStep": st8, "kVal": kVal8, "tag16": tag16, "frameType": (((("GenFermat_Phi8_" + kVal8) + "*2^") + aExp8) + "(0x39)"), "coords": [trA8, trB8], "is2D": true };
            }
            if ((hdr === 56)) {
              var aExp38 = targetBits;
              var st38 = tStep;
              if (((aExp38 < 1) || (aExp38 > 32768))) {
                throw new Error("Out-of-cone RevBa3 aExp");
              }
              var kVal38 = (513 + (2 * st38));
              var Y38 = Z.fromNum(kVal38).shl(aExp38);
              var y2_38 = Y38.sqr();
              var y3_38 = y2_38.mul(Y38);
              var y4_38 = y2_38.sqr();
              var y5_38 = y4_38.mul(Y38);
              var y6_38 = y4_38.mul(y2_38);
              var u3_38 = y6_38.add(y4_38).add(y2_38).add(Z.Z1);
              var v3_38 = y5_38.add(y3_38).add(Y38);
              if ((computeChiral16Tag(u3_38, v3_38) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              var n3_38 = normZ2([u3_38, v3_38]);
              return { "prime": n3_38, "targetBits": n3_38.bitLength(), "tStep": st38, "kVal": kVal38, "tag16": tag16, "frameType": (((("RevTape_Ba3_" + kVal38) + "*2^") + aExp38) + "(0x38)"), "coords": [u3_38, v3_38], "is2D": true };
            }
            if ((hdr === 55)) {
              var aExp120 = targetBits;
              var st120 = tStep;
              if (((aExp120 < 1) || (aExp120 > 32768))) {
                throw new Error("Out-of-cone Phi120 aExp");
              }
              var kVal120 = (513 + (2 * st120));
              var Y120 = Z.fromNum(kVal120).shl(aExp120);
              var y2_12 = Y120.sqr();
              var y4_12 = y2_12.sqr();
              var y6_12 = y4_12.mul(y2_12);
              var y8_12 = y4_12.sqr();
              var y10_12 = y8_12.mul(y2_12);
              var y12_12 = y8_12.mul(y4_12);
              var y14_12 = y12_12.mul(y2_12);
              var y16_12 = y8_12.sqr();
              var X12 = y4_12;
              var X12_3 = y12_12;
              var X12_4 = y16_12;
              var X12_5 = X12_4.mul(X12);
              var X12_7 = X12_4.mul(X12_3);
              var X12_8 = X12_4.sqr();
              var phi120 = X12_8.add(X12_7).sub(X12_5).sub(X12_4).sub(X12_3).add(X12).add(Z.Z1);
              var trA120 = y16_12.add(y14_12).add(y12_12.shl(1)).add(y10_12.mulSmall(3)).add(y8_12.mulSmall(3)).add(y6_12.mulSmall(3)).add(y4_12.shl(1)).add(y2_12).add(Z.Z1);
              var trB120 = y14_12.add(y12_12).add(y10_12.shl(1)).add(y8_12.shl(1)).add(y6_12.shl(1)).add(y4_12.shl(1)).add(y2_12).add(Z.Z1).mul(Y120);
              if ((computeChiral16Tag(trA120, trB120) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": phi120, "targetBits": phi120.bitLength(), "tStep": st120, "kVal": kVal120, "tag16": tag16, "frameType": (((("Pentadecet_Phi120_" + kVal120) + "*2^") + aExp120) + "(0x37)"), "coords": [trA120, trB120], "is2D": true };
            }
            if ((hdr === 54)) {
              var aExp40 = targetBits;
              var st40 = tStep;
              if (((aExp40 < 1) || (aExp40 > 32768))) {
                throw new Error("Out-of-cone Phi40 aExp");
              }
              var kVal40 = (513 + (2 * st40));
              var Y40 = Z.fromNum(kVal40).shl(aExp40);
              var y2_40 = Y40.sqr();
              var y4_40 = y2_40.sqr();
              var y6_40 = y4_40.mul(y2_40);
              var y7_40 = y6_40.mul(Y40);
              var y8_40 = y4_40.sqr();
              var phi40 = y8_40.sqr().sub(y8_40.mul(y4_40)).add(y8_40).sub(y4_40).add(Z.Z1);
              var trA40 = y8_40.add(y6_40).sub(y4_40).add(y2_40).add(Z.Z1);
              var trB40 = y7_40.add(Y40);
              if ((computeChiral16Tag(trA40, trB40) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": phi40, "targetBits": phi40.bitLength(), "tStep": st40, "kVal": kVal40, "tag16": tag16, "frameType": (((("SilverGolden_Phi40_" + kVal40) + "*2^") + aExp40) + "(0x36)"), "coords": [trA40, trB40], "is2D": true };
            }
            if ((hdr === 48)) {
              var xbC = targetBits;
              var stC = tStep;
              if (((xbC < 2) || (xbC > 4096))) {
                throw new Error("Out-of-cone Phi24 xb");
              }
              var XC = Z.shl1((xbC - 1)).add((2 + (stC * 2)));
              var x2C = XC.sqr();
              var x3C = x2C.mul(XC);
              var x4C = x2C.sqr();
              var phiC = x4C.sqr().sub(x4C).add(Z.Z1);
              var aC = x4C.add(x2C).add(Z.Z1);
              var bC = x3C.add(XC);
              if ((computeChiral16Tag(aC, bC) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": phiC, "targetBits": phiC.bitLength(), "tStep": stC, "tag16": tag16, "frameType": "Cyclotomic_Phi24(0x30)", "coords": [aC, bC], "is2D": true };
            }
            if ((((hdr === 49) || (hdr === 52)) || (hdr === 53))) {
              var mSol = ((hdr === 49) ? 0 : ((hdr === 52) ? 4 : 6));
              var maxExpS = (((4096) | 0) >> (mSol));
              var kBase = ((hdr === 49) ? 513 : 3);
              var aExpS = targetBits;
              var stS = tStep;
              if (((aExpS < 1) || (aExpS > maxExpS))) {
                throw new Error("Out-of-cone Solinas aExp");
              }
              var kValS = (kBase + (2 * stS));
              var YSol = Z.fromNum(kValS).shl(aExpS);
              for (var sqS = 0; sqS < mSol; sqS++) {
                YSol = YSol.sqr();
              }
              var y2S = YSol.sqr();
              var y3S = y2S.mul(YSol);
              var y4S = y2S.sqr();
              var phiS = y4S.sqr().sub(y4S).add(Z.Z1);
              var trAS = y4S.add(y2S).add(Z.Z1);
              var trBS = y3S.add(YSol);
              if ((computeChiral16Tag(trAS, trBS) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": phiS, "targetBits": phiS.bitLength(), "tStep": stS, "tag16": tag16, "frameType": (((((((("Proven_Solinas_Phi" + (((24) | 0) << (mSol))) + "_") + kValS) + "*2^") + aExpS) + "(0x") + hdr.toString(16)) + ")"), "coords": [trAS, trBS], "is2D": true };
            }
            if (((hdr === 50) || (hdr === 51))) {
              var mLvlT = ((hdr === 50) ? 4 : 6);
              var maxPowT = (((4096) | 0) >> (mLvlT));
              var aPowT = targetBits;
              var stT = tStep;
              if (((aPowT < 1) || (aPowT > maxPowT))) {
                throw new Error("Out-of-cone Cyclotomic aPow");
              }
              var YT = Z.shl1(aPowT).add((2 + (stT * 2)));
              for (var sqT = 0; sqT < mLvlT; sqT++) {
                YT = YT.sqr();
              }
              var y2T = YT.sqr();
              var y3T = y2T.mul(YT);
              var y4T = y2T.sqr();
              var phiT = y4T.sqr().sub(y4T).add(Z.Z1);
              var trAT = y4T.add(y2T).add(Z.Z1);
              var trBT = y3T.add(YT);
              if ((computeChiral16Tag(trAT, trBT) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": phiT, "targetBits": phiT.bitLength(), "tStep": stT, "tag16": tag16, "frameType": (((("Cyclotomic_Phi" + (((24) | 0) << (mLvlT))) + "(0x") + hdr.toString(16)) + ")"), "coords": [trAT, trBT], "is2D": true };
            }
            if (((targetBits < 16) || (targetBits > 131072))) {
              throw new Error("Invalid target_bits");
            }
            var halfB = (((targetBits) | 0) >> (1));
            var oddT = ((targetBits & 1) === 1);
            if ((((((hdr) | 0) >> (5)) & 1) === 1)) {
              if (((hdr & 254) !== 32)) {
                throw new Error("Invalid Rim header");
              }
              var isM = ((hdr & 1) === 1);
              var kGen = (halfB - 1);
              var aVal = (isM ? Z.shl1((kGen + 1)).sub(Z.Z1) : Z.shl1((kGen + 1)).add(Z.Z1));
              var bVal = Z.shl1(kGen).sub(tStep);
              if (((bVal.le(Z.Z0) || bVal.shl(1).ge(aVal)) || (!gcdBig(aVal, bVal).eq(Z.Z1)))) {
                throw new Error("Non-canonical Track_N");
              }
              if ((computeChiral16Tag(aVal, bVal) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": normZ2([aVal, bVal]), "targetBits": targetBits, "tStep": tStep, "tag16": tag16, "frameType": (isM ? "15:8_Rim_Mersenne(0x21)" : "15:8_Rim_Fermat(0x20)"), "coords": [aVal, bVal], "is2D": true };
            }
            var xBase = beamBaseX(halfB, oddT, (seedOffset || 0));
            var stTbl = ensurePrimeTables();
            if ((((((hdr) | 0) >> (4)) & 1) === 1)) {
              if (((hdr & 240) !== 16)) {
                throw new Error("Invalid Keystone header");
              }
              var kIdx = (hdr & 7);
              var isRev = (((((hdr) | 0) >> (3)) & 1) === 1);
              var ks = stTbl.all8Keystones[kIdx];
              var pin = spinPinKeystone(xBase, ks[1], ks[3]);
              var stepK = pin.stK.mulSmall(tStep);
              var xt = (isRev ? pin.xp.sub(stepK) : pin.xp.add(stepK));
              var dm = divmodZ2([xt, Z.Z1], ks[2]);
              if (((!dm[1][0].isZero()) || (!dm[1][1].isZero()))) {
                throw new Error("Keystone rem != 0");
              }
              var trQ = reduceToTrack(dm[0][0], dm[0][1]);
              if ((computeChiral16Tag(trQ[0], trQ[1]) !== tag16)) {
                throw new Error("Chiral16 Mismatch");
              }
              return { "prime": normZ2(trQ), "targetBits": targetBits, "tStep": tStep, "tag16": tag16, "frameType": (((("Keystone_" + ks[1]) + "(0x") + hdr.toString(16)) + ")"), "coords": trQ, "is2D": true };
            }
            if (((hdr & 240) !== 0)) {
              throw new Error("Unknown SISO frame header");
            }
            var phId = (hdr & 3);
            var secId = ((((((((hdr) | 0) >> (2)) & 3)) | 0) << (1)) | 1);
            var q4 = null;
            var tPt = null;
            if ((phId <= 1)) {
              var xl = spinLockAxial(xBase);
              var stepD = stTbl.totalPDrum.mulSmall(tStep);
              var xh = ((phId === 0) ? xl.add(stepD) : xl.sub(stepD));
              if ((secId === 7)) {
                q4 = [xh, Z.Z0, Z.Z1, Z.Z0];
              } else if ((secId === 1)) {
                q4 = [xh, Z.Z0, Z.Z2, Z.Z0];
              } else if ((secId === 3)) {
                q4 = [xh, Z.fromNum(6), Z.fromNum(6), Z.Z1];
              } else {
                q4 = [xh, Z.Z0, Z.fromNum(5), Z.fromNum(3)];
              }
              tPt = [xh, Z.Z1];
            } else {
              var kRim = (halfB + (oddT ? 1 : 0));
              var xo = ((phId === 2) ? Z.shl1(kRim).add(Z.Z1) : Z.shl1(kRim).sub(Z.Z1));
              var zI = Z.shl1((kRim - 1)).sub((((secId === 3) || (secId === 7)) ? 1 : 2));
              var orth = spinLockOrthZ(xo, zI);
              var zc = orth[0].sub(orth[1].mulSmall(((tStep || 0) + ((seedOffset || 0) * 128))));
              if (zc.le(Z.Z0)) {
                throw new Error("Out-of-cone z_c <= 0");
              }
              q4 = [xo, (((secId === 1) || (secId === 7)) ? Z.Z0 : Z.Z2), zc, Z.Z0];
              tPt = [xo, zc];
            }
            var mix = ((((((phId) | 0) << (2)) | ((((secId) | 0) >> (1)) & 3)) * 40503) & 65535);
            if ((((computeChiral16Tag(tPt[0], tPt[1]) ^ mix) & 65535) !== tag16)) {
              throw new Error("Chiral16 Mismatch");
            }
            return { "prime": normSplitQuat(q4), "targetBits": targetBits, "tStep": tStep, "tag16": tag16, "frameType": ((("Sector_" + secId) + "_") + PHASE_LABELS[phId]), "coords": q4, "is2D": false };
          }
          function packMersenneMode3(P) {
            /* @dqf:L1800 [= MESH] */
            var exp = Number(P);
            if ((((!Number.isInteger(exp)) || (exp < 3)) || ((exp & 1) === 0))) {
              throw new Error("Exponent P must be odd >= 3");
            }
            var bytes = new Uint8Array([3].concat(encodeUleb128(1), encodeUleb128((exp - 2)), [158]));
            return { "exponent": exp, "hex": bytesToHex(bytes), "payloadBits": (((bytes.length - 1) * 8) - 1), "wireBytes": bytes.length, "approxDigits": approxDecimalDigits53(exp) };
          }
          function decodeMersenneMode3(blob) {
            /* @dqf:L1817 [= MESH] */
            if (((blob.length < 4) || (blob[0] !== 3))) {
              throw new Error("Not Mode-3 (0x03)");
            }
            var u1 = decodeUleb128(blob, 1);
            var u2 = decodeUleb128(blob, u1[1]);
            if ((((u1[0] !== 1) || (u2[1] !== (blob.length - 1))) || (blob[u2[1]] !== 158))) {
              throw new Error("Corrupted Mode-3 tail");
            }
            var P = (u2[0] + 2);
            return { "exponent": P, "payloadBits": (((blob.length - 1) * 8) - 1), "approxDigits": approxDecimalDigits53(P) };
          }
          function jacobiSym(aIn, nIn) {
            /* @dqf:L1836 [= MESH] */
            var Z = zintPort.ops;
            var n = Z.from(nIn);
            var a = Z.from(aIn).pyMod(n);
            var res = 1;
            var _wbCap_26 = 131072, _wbCnt_26 = 0;
            while ((!a.isZero())) {
              if (++_wbCnt_26 > _wbCap_26) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_26); }
              var tz = a.ctz();
              if ((tz > 0)) {
                a = a.shr(tz);
                var nr8 = n.mod8();
                if ((((tz & 1) === 1) && ((nr8 === 3) || (nr8 === 5)))) {
                  res = (-res);
                }
              }
              if (((a.mod4() === 3) && (n.mod4() === 3))) {
                res = (-res);
              }
              if ((a.d.length === 1)) {
                var au = ((a.d[0]) >>> 0);
                if ((au === 1)) {
                  return res;
                }
                var nu = au;
                var ru = n.modSmall(au);
                var _wbCap_27 = 128, _wbCnt_27 = 0;
                while ((ru !== 0)) {
                  if (++_wbCnt_27 > _wbCap_27) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_27); }
                  var tz2 = (31 - Math.clz32((ru & (-ru))));
                  if ((tz2 > 0)) {
                    ru = (((ru) >>> 0) >>> (tz2));
                    var n8 = (nu & 7);
                    if ((((tz2 & 1) === 1) && ((n8 === 3) || (n8 === 5)))) {
                      res = (-res);
                    }
                  }
                  if ((((ru & 3) === 3) && ((nu & 3) === 3))) {
                    res = (-res);
                  }
                  var t2 = (nu % ru);
                  nu = ru;
                  ru = t2;
                }
                return ((nu === 1) ? res : 0);
              }
              var t = n.mod(a);
              n = a;
              a = t;
            }
            return (n.eq(Z.Z1) ? res : 0);
          }
          function solinasTrinomialPow(baseSmall, expIn, pIn) {
            /* @dqf:L1887 [= MESH] */
            var ctx = createMontCtx(pIn);
            return ctx.fromMont(ctx.powSmall(baseSmall, expIn));
          }
          function certifyPrime(nIn, fastSpp2Only) {
            /* @dqf:L1894 [= MESH] */
            var Z = zintPort.ops;
            var n = Z.from(nIn);
            if (n.lt(Z.Z2)) {
              return false;
            }
            if (((n.d.length === 1) && (((n.d[0]) >>> 0) < 64))) {
              var v0 = ((n.d[0]) >>> 0);
              return ((v0 === 2) || (SMALL_PRIMES_64_NUM.indexOf(v0) >= 0));
            }
            if ((!n.isOdd())) {
              return false;
            }
            var nb = n.bitLength();
            if ((nb <= 64)) {
              for (var i = 0; i < SMALL_PRIMES_64_NUM.length; i++) {
                var sp = SMALL_PRIMES_64_NUM[i];
                if (n.eq(sp)) {
                  return true;
                }
                if ((n.modSmall(sp) === 0)) {
                  return false;
                }
              }
              var ctx64 = createMontCtx(n);
              var d64 = n.sub(Z.Z1);
              var s64 = d64.ctz();
              d64 = d64.shr(s64);
              for (var bi = 0; bi < DET_MR64_BASES_NUM.length; bi++) {
                var aNum = DET_MR64_BASES_NUM[bi];
                if ((n.le(aNum) && (n.modSmall(aNum) === 0))) {
                  continue;
                }
                var aM = ctx64.toMont(aNum);
                if (aM.isZero()) {
                  continue;
                }
                var x = ctx64.powMont(aM, d64, (aNum === 2));
                if ((x.eq(ctx64.oneM) || x.eq(ctx64.negOneM))) {
                  continue;
                }
                var ok = false;
                for (var r = 0; r < (s64 - 1); r++) {
                  x = ctx64.sqr(x);
                  if (x.eq(ctx64.negOneM)) {
                    ok = true;
                    break;
                  }
                  if (x.eq(ctx64.oneM)) {
                    break;
                  }
                }
                if ((!ok)) {
                  return false;
                }
              }
              return true;
            }
            for (var ci = 0; ci < PRIM_CHUNKS_61.length; ci++) {
              var pc = PRIM_CHUNKS_61[ci];
              if ((gcdNum32(n.modSmall(pc), pc) !== 1)) {
                return false;
              }
            }
            var ctx = createMontCtx(n);
            var dMr = n.sub(Z.Z1);
            var sMr = dMr.ctz();
            dMr = dMr.shr(sMr);
            var xm = ctx.powSmall(2, dMr);
            if (((!xm.eq(ctx.oneM)) && (!xm.eq(ctx.negOneM)))) {
              var okM = false;
              for (var rm = 0; rm < (sMr - 1); rm++) {
                xm = ctx.sqr(xm);
                if (xm.eq(ctx.negOneM)) {
                  okM = true;
                  break;
                }
                if (xm.eq(ctx.oneM)) {
                  break;
                }
              }
              if ((!okM)) {
                return false;
              }
            }
            if (fastSpp2Only) {
              return true;
            }
            var pTr = 3;
            var _wbCap_28 = 1024, _wbCnt_28 = 0;
            while (true) {
              if (++_wbCnt_28 > _wbCap_28) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_28); }
              var disc = ((pTr * pTr) - 4);
              var j = jacobiSym(disc, n);
              if ((j === (-1))) {
                break;
              }
              if ((j === 0)) {
                return n.eq(disc);
              }
              if ((pTr === 9)) {
                var sq = isqrt(n);
                if (sq.sqr().eq(n)) {
                  return false;
                }
              }
              pTr = (pTr + 1);
            }
            var dLuc = n.add(Z.Z1);
            var sLuc = dLuc.ctz();
            dLuc = dLuc.shr(sLuc);
            var pM = ctx.toMont(pTr);
            var pair = ctx.lucasChainPairFromM(pM, dLuc);
            var vk = pair[0];
            var vk1 = pair[1];
            if ((vk.isZero() || ctx.add(vk1, vk1).eq(ctx.mul(pM, vk)))) {
              return true;
            }
            for (var rL = 0; rL < (sLuc - 1); rL++) {
              vk = ctx.sub(ctx.sqr(vk), ctx.twoM);
              if (vk.isZero()) {
                return true;
              }
            }
            return false;
          }
          function healSisoWireBlob(rawBytes) {
            /* @dqf:L2021 [? DAMPER] */
            var Z = zintPort.ops;
            var s0Max = (((rawBytes.length >= 3) && (rawBytes[2] >= 32)) ? 1 : 16);
            var sawTagMismatch = false;
            for (var s0 = 0; s0 < s0Max; s0++) {
              var ok0 = false;
              var d0 = null;
              try {
                d0 = decodeDescriptor(rawBytes, s0);
                var aux0 = (((!d0.twinPrime) || certifyPrime(d0.twinPrime, (d0.targetBits >= 4096))) && ((!d0.dualPrimeV) || certifyPrime(d0.dualPrimeV, false)));
                ok0 = (aux0 && certifyPrime(d0.prime, (d0.targetBits >= 4096)));
              } catch (err0) {
                if (((((s0 === 0) && err0) && err0.message) && (String(err0.message).indexOf("Chiral16 Mismatch") >= 0))) {
                  sawTagMismatch = true;
                }
                ok0 = false;
              }
              if (ok0) {
                return { "healedBytes": new Uint8Array(rawBytes), "decoded": d0, "flippedByte": (-1), "flippedBit": (-1) };
              }
            }
            if ((sawTagMismatch && (rawBytes.length >= 4))) {
              for (var tbIdx = 0; tbIdx < 2; tbIdx++) {
                for (var tBit = 0; tBit < 8; tBit++) {
                  var tTrial = new Uint8Array(rawBytes);
                  tTrial[tbIdx] = (tTrial[tbIdx] ^ (((1) | 0) << (tBit)));
                  var tOk = false;
                  var tDec = null;
                  try {
                    tDec = decodeDescriptor(tTrial, 0);
                    var tAux = (((!tDec.twinPrime) || certifyPrime(tDec.twinPrime, (tDec.targetBits >= 4096))) && ((!tDec.dualPrimeV) || certifyPrime(tDec.dualPrimeV, false)));
                    if (((tDec.prime.gt(Z.Z2) && tAux) && certifyPrime(tDec.prime, (tDec.targetBits >= 4096)))) {
                      tOk = true;
                    }
                  } catch (errT) {
                    tOk = false;
                  }
                  if (tOk) {
                    return { "healedBytes": tTrial, "decoded": tDec, "flippedByte": tbIdx, "flippedBit": tBit, "fastTagHeal": true };
                  }
                }
              }
            }
            for (var sTry = 0; sTry < 4; sTry++) {
              for (var bIdx = 0; bIdx < rawBytes.length; bIdx++) {
                for (var bit = 0; bit < 8; bit++) {
                  var trial = new Uint8Array(rawBytes);
                  trial[bIdx] = (trial[bIdx] ^ (((1) | 0) << (bit)));
                  if ((((sTry > 0) && (trial.length >= 3)) && (trial[2] >= 32))) {
                    continue;
                  }
                  var okH = false;
                  var dec = null;
                  try {
                    dec = decodeDescriptor(trial, sTry);
                    var pBits = dec.prime.bitLength();
                    var isKs = ((((((trial[2]) | 0) >> (4)) & 1) === 1) && (trial[2] < 32));
                    var bitsOk = (isKs ? ((pBits >= (dec.targetBits - 8)) && (pBits <= dec.targetBits)) : (pBits === dec.targetBits));
                    var auxH = (((!dec.twinPrime) || certifyPrime(dec.twinPrime, (dec.targetBits >= 4096))) && ((!dec.dualPrimeV) || certifyPrime(dec.dualPrimeV, false)));
                    if ((((dec.prime.gt(Z.Z2) && bitsOk) && auxH) && certifyPrime(dec.prime, (dec.targetBits >= 4096)))) {
                      okH = true;
                    }
                  } catch (errH) {
                    okH = false;
                  }
                  if (okH) {
                    return { "healedBytes": trial, "decoded": dec, "flippedByte": bIdx, "flippedBit": bit };
                  }
                }
              }
            }
            throw new Error("No valid 1-bit Chiral16 + prime neighbor found.");
          }
          function fractalProdRemFilter(cands, primGuardIn) {
            /* @dqf:L2097 [= MESH] */
            var Z = zintPort.ops;
            var n = cands.length;
            var primGuard = Z.from(primGuardIn);
            if (((n === 0) || primGuard.le(Z.Z1))) {
              return cands;
            }
            if ((n <= 2)) {
              var outSmall = [];
              for (var s = 0; s < n; s++) {
                if (gcdBig(cands[s].cand, primGuard).eq(Z.Z1)) {
                  outSmall.push(cands[s]);
                }
              }
              return outSmall;
            }
            var baseLvl = [];
            for (var c0 = 0; c0 < n; c0++) {
              baseLvl.push(Z.from(cands[c0].cand));
            }
            var levels = [baseLvl];
            var cur = baseLvl;
            var _wbCap_29 = 64, _wbCnt_29 = 0;
            while ((cur.length > 1)) {
              if (++_wbCnt_29 > _wbCap_29) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_29); }
              var nxt = [];
              for (var i = 0; i < (cur.length - 1); i += 2) {
                nxt.push(cur[i].mul(cur[(i + 1)]));
              }
              if (((cur.length & 1) === 1)) {
                nxt.push(cur[(cur.length - 1)]);
              }
              levels.push(nxt);
              cur = nxt;
            }
            var rems = [primGuard.mod(levels[(levels.length - 1)][0])];
            for (var li = (levels.length - 2); li >= 0; li--) {
              var nodes = levels[li];
              var nl = nodes.length;
              var nxtR = [];
              for (var idx = 0; idx < rems.length; idx++) {
                var rp = rems[idx];
                var k2 = (((idx) | 0) << (1));
                nxtR.push(rp.mod(nodes[k2]));
                if (((k2 + 1) < nl)) {
                  nxtR.push(rp.mod(nodes[(k2 + 1)]));
                }
              }
              rems = nxtR;
            }
            var out = [];
            for (var f = 0; f < n; f++) {
              if (gcdBig(cands[f].cand, rems[f]).eq(Z.Z1)) {
                out.push(cands[f]);
              }
            }
            return out;
          }
          function resolveCycSieveLimit(bits, gearOverride) {
            /* @dqf:L2156 [= MESH] */
            var g = (Number(gearOverride) || 0);
            if ((g >= 16384)) {
              return Math.min(67108864, cleanZero(Math.trunc(g)));
            }
            if ((bits <= 1536)) {
              return 131072;
            }
            if ((bits <= 3072)) {
              return 524288;
            }
            if ((bits <= 6144)) {
              return 1048576;
            }
            if ((bits <= 12288)) {
              return 4194304;
            }
            if ((bits <= 24576)) {
              return 16777216;
            }
            return 33554432;
          }
          function injectSharedCyc24Pack(limit, uint32Data) {
            /* @dqf:L2181 [= MESH] */
            if (((!uint32Data) || (PK_STATE.cycMaxLimit >= limit))) {
              return;
            }
            PK_STATE.cycMaxLimit = limit;
            PK_STATE.cycData = uint32Data;
            PK_STATE.cycCount = cleanZero(Math.trunc((uint32Data.length) / 5));
          }
          function getCyc24RootPack(targetLimit) {
            /* @dqf:L2192 [= MESH] */
            var mp = zintPort.ops.modPowSafe53;
            var lim = clampIntV3((Number(targetLimit) || 131072), 131072, 67108864);
            if ((PK_STATE.cycData && (PK_STATE.cycMaxLimit >= lim))) {
              var arr = PK_STATE.cycData;
              var lo = 0;
              var hi = PK_STATE.cycCount;
              var _wbCap_30 = 64, _wbCnt_30 = 0;
              while ((lo < hi)) {
                if (++_wbCnt_30 > _wbCap_30) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_30); }
                var mid = ((((lo + hi)) >>> 0) >>> (1));
                if ((arr[(mid * 5)] <= lim)) {
                  lo = (mid + 1);
                } else {
                  hi = mid;
                }
              }
              return { "data": arr, "count": lo, "limit": lim };
            }
            var half = (((lim) >>> 0) >>> (1));
            var sv = new Uint8Array(((((half) >>> 0) >>> (3)) + 1));
            var i = 1;
            var _wbCap_31 = 32768, _wbCnt_31 = 0;
            while (((((((i) | 0) << (1)) | 1) * ((((i) | 0) << (1)) | 1)) <= lim)) {
              if (++_wbCnt_31 > _wbCap_31) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_31); }
              if (((sv[(((i) >>> 0) >>> (3))] & (((1) | 0) << ((i & 7)))) === 0)) {
                var p0 = ((((i) | 0) << (1)) | 1);
                var j = ((((p0 * p0)) >>> 0) >>> (1));
                var _wbCap_32 = 33554432, _wbCnt_32 = 0;
                while ((j <= half)) {
                  if (++_wbCnt_32 > _wbCap_32) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_32); }
                  var jb = (((j) >>> 0) >>> (3));
                  sv[jb] = (sv[jb] | (((1) | 0) << ((j & 7))));
                  j = (j + p0);
                }
              }
              i = (i + 1);
            }
            var pList = [];
            for (var k = 12; k <= half; k += 12) {
              if (((sv[(((k) >>> 0) >>> (3))] & (((1) | 0) << ((k & 7)))) === 0)) {
                pList.push(((((k) | 0) << (1)) | 1));
              }
            }
            var pack = new Uint32Array((pList.length * 5));
            for (var idx = 0; idx < pList.length; idx++) {
              var p = pList[idx];
              var e24 = cleanZero(Math.trunc(((p - 1)) / 24));
              var g = 2;
              var r = 1;
              var r2 = 1;
              var r4 = 1;
              var _wbCap_33 = 4096, _wbCnt_33 = 0;
              while (true) {
                if (++_wbCnt_33 > _wbCap_33) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_33); }
                r = mp(g, e24, p);
                r2 = ((r * r) % p);
                r4 = ((r2 * r2) % p);
                if ((((((((r4 * r4) % p) - r4) + 1) + p) % p) === 0)) {
                  break;
                }
                g = (g + 1);
              }
              var r5 = ((r * r4) % p);
              var r7 = ((r5 * r2) % p);
              var r11 = ((r7 * r4) % p);
              var b5 = (idx * 5);
              pack[b5] = p;
              pack[(b5 + 1)] = r;
              pack[(b5 + 2)] = r5;
              pack[(b5 + 3)] = r7;
              pack[(b5 + 4)] = r11;
            }
            PK_STATE.cycMaxLimit = lim;
            PK_STATE.cycData = pack;
            PK_STATE.cycCount = pList.length;
            return { "data": pack, "count": pList.length, "limit": lim };
          }
          function extract6RingMasksFromBlk(blk, segBase, st) {
            /* @dqf:L2265 [= MESH] */
            var winOrbit = cleanZero(Math.trunc((st) / 64));
            var out = [];
            for (var r = 0; r < 6; r++) {
              var orb = Math.max(0, (winOrbit - (5 - r)));
              var baseStep = (orb * 64);
              var lo = 0;
              var hi = 0;
              for (var slot = 0; slot < 64; slot++) {
                var idx = ((baseStep + slot) - segBase);
                var alive = (((idx >= 0) && (idx < blk.length)) ? (blk[idx] === 0) : (((slot + orb) & 1) === 1));
                if (alive) {
                  if ((slot < 32)) {
                    lo = (((lo | (((1) | 0) << (slot)))) >>> 0);
                  } else {
                    hi = (((hi | (((1) | 0) << ((slot - 32))))) >>> 0);
                  }
                }
              }
              out.push(u64ToHex16(lo, hi));
            }
            return out;
          }
          function factorSmallOddInt(kVal) {
            /* @dqf:L2291 [= MESH] */
            var qs = [];
            var d = 3;
            var n = kVal;
            var _wbCap_34 = 65536, _wbCnt_34 = 0;
            while (((d * d) <= n)) {
              if (++_wbCnt_34 > _wbCap_34) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_34); }
              if (((n % d) === 0)) {
                qs.push(d);
                var _wbCap_35 = 64, _wbCnt_35 = 0;
                while (((n % d) === 0)) {
                  if (++_wbCnt_35 > _wbCap_35) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_35); }
                  n = truncDivV3(n, d);
                }
              }
              d = (d + 2);
            }
            if ((n > 1)) {
              qs.push(n);
            }
            return qs;
          }
          function cmpZ2Num(a, b, c, d) {
            /* @dqf:L2312 [= MESH] */
            return z2Port.ops.cmpZ2(a, b, c, d);
          }
          function satAtLeastPreload(used, cap) {
            /* @dqf:L2318 [= MESH] */
            var PllOps = s20Port.ops;
            if ((PllOps && ((typeof (PllOps.satAtLeastPreload)) === "function"))) {
              return PllOps.satAtLeastPreload(used, cap);
            }
            var u = cleanZero(Math.trunc(used));
            var c = cleanZero(Math.trunc(cap));
            if ((c <= 0)) {
              return (u >= 0);
            }
            if ((u <= 0)) {
              return false;
            }
            var s = (u + c);
            return ((s * s) >= ((2 * c) * c));
          }
          function satAtLeastGearUp(used, cap) {
            /* @dqf:L2337 [= MESH] */
            var PllOps = s20Port.ops;
            if ((PllOps && ((typeof (PllOps.satAtLeastGearUp)) === "function"))) {
              return PllOps.satAtLeastGearUp(used, cap);
            }
            var u = cleanZero(Math.trunc(used));
            var c = cleanZero(Math.trunc(cap));
            if (((c <= 0) || (u >= c))) {
              return true;
            }
            if ((u <= 0)) {
              return false;
            }
            var d = ((6 * c) - u);
            return (((32 * c) * c) >= (d * d));
          }
          function dcZ2ToCenti(dcA, dcB) {
            /* @dqf:L2356 [= MESH] */
            var PllOps = s20Port.ops;
            if ((PllOps && ((typeof (PllOps.dcZ2ToCenti)) === "function"))) {
              return PllOps.dcZ2ToCenti(dcA, dcB);
            }
            if (((dcA === 0) && (dcB === 0))) {
              return 0;
            }
            var sA = (10 * dcA);
            var sB = (10 * dcB);
            var lo = (-100);
            var hi = 100;
            var _wbCap_36 = 16, _wbCnt_36 = 0;
            while ((lo < hi)) {
              if (++_wbCnt_36 > _wbCap_36) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_36); }
              var mid = (((((lo + hi) + 1)) | 0) >> (1));
              if ((cmpZ2Num(sA, sB, ((2 * mid) - 1), 0) >= 0)) {
                lo = mid;
              } else {
                hi = (mid - 1);
              }
            }
            return lo;
          }
          function stepZ2DcFwdZ(dcPair, amp20) {
            /* @dqf:L2381 [% LEVER] */
            var Z = zintPort.ops;
            var PllOps = s20Port.ops;
            if ((PllOps && ((typeof (PllOps.stepDcFwd)) === "function"))) {
              var rF = PllOps.stepDcFwd({ "dc": [Z.from(dcPair[0]), Z.from(dcPair[1])], "amp": cleanZero(Math.trunc(amp20)) });
              return [Z.from(rF.dc[0]), Z.from(rF.dc[1])];
            }
            var a = Z.from(dcPair[0]);
            var b = Z.from(dcPair[1]);
            var ampZ = Z.fromNum(cleanZero(Math.trunc(amp20)));
            return [b.shl(2).sub(a.shl(1)).add(ampZ.mulSmall(3)), a.shl(1).sub(b.shl(1)).sub(ampZ.shl(1))];
          }
          function stepZ2DcRevZ(dcPair, amp20) {
            /* @dqf:L2396 [% LEVER] */
            var Z = zintPort.ops;
            var PllOps = s20Port.ops;
            if ((PllOps && ((typeof (PllOps.stepDcRev)) === "function"))) {
              var rR = PllOps.stepDcRev({ "dc": [Z.from(dcPair[0]), Z.from(dcPair[1])], "amp": cleanZero(Math.trunc(amp20)) });
              return [Z.from(rR.dc[0]), Z.from(rR.dc[1])];
            }
            var na = Z.from(dcPair[0]);
            var nb = Z.from(dcPair[1]);
            var ampZ = Z.fromNum(cleanZero(Math.trunc(amp20)));
            return [na.add(nb.shl(1)).add(ampZ).shr(1), na.add(nb).sub(ampZ).shr(1)];
          }
          function encodePrimeWireSpec(spec) {
            /* @dqf:L2411 [% LEVER] */
            var kVal = spec.kVal;
            var nExp = spec.nExp;
            var st = cleanZero(Math.trunc(((kVal - 513)) / 2));
            var tag = computeChiral16Tag(kVal, nExp);
            if ((tag === 54529)) {
              tag = 54531;
            }
            return new Uint8Array([((((tag) | 0) >> (8)) & 255), (tag & 255), 64].concat(encodeUleb128(nExp), encodeUleb128(st)));
          }
          function decodePrimeWireBytes(wireBytes) {
            /* @dqf:L2424 [% LEVER] */
            var d = decodeDescriptor(wireBytes, 0);
            return { "kVal": d.kVal, "nExp": d.coords[1].ctz(), "prime": d.prime, "tag16": d.tag16 };
          }
          function selectQrNonResidue(pIn) {
            /* @dqf:L2431 [= MESH] */
            var Z = zintPort.ops;
            var p = Z.from(pIn);
            if (((!p.isOdd()) || p.le(Z.Z2))) {
              return 2;
            }
            var m8 = p.mod8();
            if (((m8 === 3) || (m8 === 5))) {
              return 2;
            }
            if (((m8 & 3) === 1)) {
              var mp = Z.modPowSafe53;
              for (var qi = 0; qi < QR_SCREEN_PRIMES.length; qi++) {
                var q = QR_SCREEN_PRIMES[qi];
                var r = p.modSmall(q);
                if (((r !== 0) && (mp(r, ((((q - 1)) >>> 0) >>> (1)), q) === (q - 1)))) {
                  return q;
                }
              }
            }
            for (var qj = 0; qj < QR_SCREEN_PRIMES.length; qj++) {
              var q2 = QR_SCREEN_PRIMES[qj];
              if ((jacobiSym(q2, p) === (-1))) {
                return q2;
              }
            }
            return 3;
          }
          function cornacchiaDecompose(pIn, rootIn, dValIn) {
            /* @dqf:L2462 [= MESH] */
            var Z = zintPort.ops;
            var p = Z.from(pIn);
            var dVal = assertSafeNonNegZeroInt(dValIn, "cornacchiaDecompose.dVal");
            if (((dVal !== 1) && (dVal !== 2))) {
              throw new RangeError("cornacchiaDecompose: dVal must be 1 or 2.");
            }
            var lim = isqrt(p);
            var r0 = p;
            var r1 = Z.from(rootIn).pyMod(p);
            var _wbCap_37 = 131072, _wbCnt_37 = 0;
            while (r1.gt(lim)) {
              if (++_wbCnt_37 > _wbCap_37) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_37); }
              var rem = r0.mod(r1);
              r0 = r1;
              r1 = rem;
            }
            var diff = p.sub(r1.sqr());
            if (diff.isNeg()) {
              return null;
            }
            if ((dVal === 2)) {
              if (diff.isOdd()) {
                return null;
              }
              diff = diff.shr(1);
            }
            var y = isqrt(diff);
            if ((!y.sqr().eq(diff))) {
              return null;
            }
            if (((dVal === 1) && r1.lt(y))) {
              return [y, r1];
            }
            return [r1, y];
          }
          function extractProthTripleNexus(kValIn, nExpIn) {
            /* @dqf:L2499 [= MESH] */
            var Z = zintPort.ops;
            var kVal = assertSafeNonNegZeroInt(kValIn, "extractProthTripleNexus.kVal");
            var nExp = assertSafeNonNegZeroInt(nExpIn, "extractProthTripleNexus.nExp");
            if ((((kVal < 1) || ((kVal & 1) === 0)) || (nExp < 3))) {
              throw new RangeError("extractProthTripleNexus: expected odd kVal >= 1 and nExp >= 3.");
            }
            var twoN = Z.shl1(nExp);
            var kZ = Z.fromNum(kVal);
            if ((!kZ.lt(twoN))) {
              throw new RangeError("extractProthTripleNexus: Proth theorem requires k < 2^n.");
            }
            var p = kZ.shl(nExp).add(Z.Z1);
            for (var si = 0; si < SMALL_PRIMES_64_NUM.length; si++) {
              var sp = SMALL_PRIMES_64_NUM[si];
              if ((p.gt(sp) && (p.modSmall(sp) === 0))) {
                return { "proven": false, "prime": p, "witness": sp, "reason": ("Divisible by " + sp) };
              }
            }
            var w = selectQrNonResidue(p);
            var ctx = createMontCtx(p);
            var x0M = ctx.powSmall(w, kZ);
            var ch = ctx.sqrChain(x0M, (nExp - 1), true);
            if ((!ch.resM.eq(ctx.negOneM))) {
              return { "proven": false, "prime": p, "witness": w, "reason": "Proth half-order check != -1" };
            }
            var rtI = ctx.fromMont(ch.prev1M);
            var xPrev2 = ctx.fromMont(ch.prev2M);
            var rt2 = xPrev2.mul(p.add(Z.Z1).sub(rtI)).mod(p);
            var rtM2 = xPrev2.mul(Z.Z1.add(rtI)).mod(p);
            var ga = [p, Z.Z0];
            var gb = [rt2, Z.Z1];
            var _wbCap_38 = 131072, _wbCnt_38 = 0;
            while (((!gb[0].isZero()) || (!gb[1].isZero()))) {
              if (++_wbCnt_38 > _wbCap_38) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_38); }
              var dm = divmodZ2(ga, gb);
              ga = gb;
              gb = dm[1];
              if (normZ2(ga).abs().eq(p)) {
                break;
              }
            }
            if (normZ2(ga).isNeg()) {
              ga = mulZ2(ga, [Z.Z1, Z.Z1]);
            }
            var trZ2 = reduceToTrack(ga[0].abs(), ga[1].abs());
            var gZi = cornacchiaDecompose(p, rtI, 1);
            var pZm2 = cornacchiaDecompose(p, rtM2, 2);
            return { "proven": true, "prime": p, "witness": w, "sqrtMinus1": rtI, "sqrt2": rt2, "sqrtMinus2": rtM2, "trackZ2": trZ2, "gaussZi": gZi, "pellZsqrtM2": pZm2 };
          }
          function provePhi8Pepin(xEvenIn) {
            /* @dqf:L2560 [= MESH] */
            var Z = zintPort.ops;
            var X = Z.from(xEvenIn);
            if ((X.le(Z.Z0) || X.isOdd())) {
              throw new RangeError("provePhi8Pepin: X must be positive even.");
            }
            var x2 = X.sqr();
            var fb = x2.sqr().add(Z.Z1);
            for (var si = 0; si < SMALL_PRIMES_64_NUM.length; si++) {
              var sp = SMALL_PRIMES_64_NUM[si];
              if ((fb.gt(sp) && (fb.modSmall(sp) === 0))) {
                return { "proven": false, "prime": fb, "witness": Z.fromNum(sp), "freeSqrt2": Z.Z0, "sqrtMinus1": Z.Z0, "trackZ2": [x2.add(Z.Z1), X] };
              }
            }
            var sFree = x2.mul(X).sub(X).pyMod(fb);
            var wMinus = Z.fromNum(3).sub(sFree).pyMod(fb);
            var wPlus = Z.fromNum(3).add(sFree).pyMod(fb);
            var m7 = fb.modSmall(7);
            var wUse = (((m7 === 3) || (m7 === 5)) ? ((jacobiSym(wMinus, fb) === (-1)) ? wMinus : wPlus) : Z.fromNum(selectQrNonResidue(fb)));
            var ctx = createMontCtx(fb);
            var halfExp = fb.sub(Z.Z1).shr(1);
            var resM = ctx.powMont(ctx.toMont(wUse), halfExp, false);
            var ok = resM.eq(ctx.negOneM);
            return { "proven": ok, "prime": fb, "witness": wUse, "usedZeroSearchS59": Boolean(((m7 === 3) || (m7 === 5))), "freeSqrt2": sFree, "trackZ2": [x2.add(Z.Z1), X] };
          }
          function coModulusPowSolinasBa(kDepthIn, yValIn, baseIn, expIn) {
            /* @dqf:L2597 [= MESH] */
            var Z = zintPort.ops;
            var k = assertSafeNonNegZeroInt(kDepthIn, "coModulusPowSolinasBa.kDepth");
            if (((k < 1) || (k > 64))) {
              throw new RangeError("coModulusPowSolinasBa: kDepth must be in [1..64].");
            }
            var Y = Z.from(yValIn);
            if ((Y.lt(Z.Z2) || Y.isOdd())) {
              throw new RangeError("coModulusPowSolinasBa: Y must be even >= 2.");
            }
            var y2 = Y.sqr();
            var uK = Z.Z1;
            var vK = Z.Z0;
            var curEven = Z.Z1;
            for (var j = 0; j < k; j++) {
              var curOdd = curEven.mul(Y);
              vK = vK.add(curOdd);
              curEven = curEven.mul(y2);
              uK = uK.add(curEven);
            }
            var nK = normZ2([uK, vK]);
            var ym1Sq = y2.sub(Z.Z1).sqr();
            var mK = ym1Sq.mul(nK);
            var ctxM = createMontCtx(mK);
            var resM = ctxM.fromMont(ctxM.powSmall(baseIn, expIn));
            return { "value": resM.mod(nK), "modulusNk": nK, "coModulusMk": mK, "trackUkVk": [uK, vK] };
          }
          function dedupeSortedSmallPrimes(arrIn) {
            /* @dqf:L2632 [= MESH] */
            var seen = Object.create(null);
            var out = [];
            var list = (Array.isArray(arrIn) ? arrIn : []);
            for (var i = 0; i < list.length; i++) {
              var v = cleanZero(Math.trunc(list[i]));
              if (((v >= 2) && (!seen[v]))) {
                seen[v] = 1;
                out.push(v);
              }
            }
            for (var a = 0; a < out.length; a++) {
              for (var b = (a + 1); b < out.length; b++) {
                if ((out[b] < out[a])) {
                  var tmp = out[a];
                  out[a] = out[b];
                  out[b] = tmp;
                }
              }
            }
            return out;
          }
          function provePocklingtonShared(pIn, fDivIn, primeFactorsIn) {
            /* @dqf:L2657 [= MESH] */
            var Z = zintPort.ops;
            var p = Z.from(pIn);
            var F = Z.from(fDivIn);
            var pm1 = p.sub(Z.Z1);
            if (((p.le(Z.Z2) || (!p.isOdd())) || (!pm1.mod(F).isZero()))) {
              return { "proven": false, "reason": "F | (p - 1) precondition failed", "sharedCofactorCalls": 0, "witnesses": [] };
            }
            var f2 = F.sqr();
            var f2GtP = f2.gt(p);
            var blsCubicOk = false;
            if ((!f2GtP)) {
              var f3 = f2.mul(F);
              var capR = pm1.div(F);
              if (((((!F.isOdd()) && capR.isOdd()) && f3.gt(p)) && gcdBig(F, capR).eq(Z.Z1))) {
                var twoF = F.shl(1);
                var sBls = capR.div(twoF);
                var rBls = capR.mod(twoF);
                var deltaBls = rBls.sqr().sub(sBls.shl(3));
                if (deltaBls.isNeg()) {
                  blsCubicOk = true;
                } else {
                  var rtDelta = isqrt(deltaBls);
                  blsCubicOk = (!rtDelta.sqr().eq(deltaBls));
                }
              }
            }
            if (((!f2GtP) && (!blsCubicOk))) {
              return { "proven": false, "reason": "Neither F^2 > p nor BLS75 Thm. 5 (F^3 > p, non-square r^2 - 8s) satisfied", "sharedCofactorCalls": 0, "witnesses": [] };
            }
            var rList = dedupeSortedSmallPrimes(primeFactorsIn);
            if ((rList.length === 0)) {
              return { "proven": false, "reason": "Empty prime factor list for F", "sharedCofactorCalls": 0, "witnesses": [] };
            }
            var rRad = Z.Z1;
            for (var ri = 0; ri < rList.length; ri++) {
              rRad = rRad.mulSmall(rList[ri]);
            }
            var cof = pm1.div(rRad);
            var ctx = createMontCtx(p);
            var a0 = selectQrNonResidue(p);
            var gM = ctx.powSmall(a0, cof);
            var fullM = ctx.powMont(gM, rRad, false);
            if ((!fullM.eq(ctx.oneM))) {
              return { "proven": false, "reason": (("Fermat witness " + a0) + " rejected composite"), "sharedCofactorCalls": 1, "witnesses": [] };
            }
            var prodDiff = Z.Z1;
            var witList = [];
            var extraCalls = 0;
            for (var fi = 0; fi < rList.length; fi++) {
              var r = rList[fi];
              var subExp = rRad.div(Z.fromNum(r));
              var bRM = ctx.powMont(gM, subExp, false);
              if ((r === 2)) {
                if (bRM.eq(ctx.negOneM)) {
                  witList.push({ "r": 2, "a": a0 });
                  continue;
                }
                return { "proven": false, "reason": "QR witness failed half-order -1 check", "sharedCofactorCalls": 1, "witnesses": witList };
              }
              if ((!bRM.eq(ctx.oneM))) {
                var bStd = ctx.fromMont(bRM);
                var diff0 = (bStd.gt(Z.Z0) ? bStd.sub(Z.Z1) : p.sub(Z.Z1));
                prodDiff = prodDiff.mul(diff0).mod(p);
                witList.push({ "r": r, "a": a0 });
              } else {
                var foundAlt = 0;
                for (var bi = 0; bi < QR_SCREEN_PRIMES.length; bi++) {
                  var aTry = QR_SCREEN_PRIMES[bi];
                  if ((aTry === a0)) {
                    continue;
                  }
                  extraCalls = (extraCalls + 1);
                  var arM = ctx.powSmall(aTry, pm1.div(Z.fromNum(r)));
                  if (arM.eq(ctx.oneM)) {
                    continue;
                  }
                  if ((!ctx.powMont(arM, Z.fromNum(r), false).eq(ctx.oneM))) {
                    return { "proven": false, "reason": (("Fermat witness " + aTry) + " rejected composite"), "sharedCofactorCalls": (1 + extraCalls), "witnesses": witList };
                  }
                  var arStd = ctx.fromMont(arM);
                  var diffA = (arStd.gt(Z.Z0) ? arStd.sub(Z.Z1) : p.sub(Z.Z1));
                  prodDiff = prodDiff.mul(diffA).mod(p);
                  foundAlt = aTry;
                  witList.push({ "r": r, "a": aTry });
                  break;
                }
                if ((foundAlt === 0)) {
                  return { "proven": false, "reason": ("No non-r-th power witness found for r=" + r), "sharedCofactorCalls": (1 + extraCalls), "witnesses": witList };
                }
              }
            }
            if ((!gcdBig(prodDiff, p).eq(Z.Z1))) {
              return { "proven": false, "reason": "Batched Pocklington GCD split composite", "sharedCofactorCalls": (1 + extraCalls), "witnesses": witList };
            }
            return { "proven": true, "reason": (blsCubicOk ? "Unconditional Shared-Cofactor BLS75 Thm. 5 (F^3 > p, non-square r^2 - 8s) Proof" : "Unconditional Shared-Cofactor Pocklington Proof"), "primaryBase": a0, "f2GtP": f2GtP, "blsCubicUsed": blsCubicOk, "sharedCofactorCalls": (1 + extraCalls), "witnesses": witList };
          }
          function proveMorrisonLucasShared(pIn, fDivIn, primeFactorsIn) {
            /* @dqf:L2765 [= MESH] */
            var Z = zintPort.ops;
            var p = Z.from(pIn);
            var F = Z.from(fDivIn);
            var pp1 = p.add(Z.Z1);
            if ((((p.le(Z.Z2) || (!p.isOdd())) || (!pp1.mod(F).isZero())) || (!F.sqr().gt(p)))) {
              return { "proven": false, "reason": "F | (p + 1) or F^2 > p precondition failed", "sharedCofactorCalls": 0, "witnesses": [] };
            }
            var rList = dedupeSortedSmallPrimes(primeFactorsIn);
            if ((rList.length === 0)) {
              return { "proven": false, "reason": "Empty prime factor list for F", "sharedCofactorCalls": 0, "witnesses": [] };
            }
            var ctx = createMontCtx(p);
            if ((!ctx.powSmall(2, p.sub(Z.Z1)).eq(ctx.oneM))) {
              return { "proven": false, "reason": "Fermat base-2 pre-screen rejected composite", "sharedCofactorCalls": 1, "witnesses": [] };
            }
            var chosenP = 0;
            for (var pTry = 3; pTry < 160; pTry++) {
              if (((jacobiSym((pTry - 2), p) === 1) && (jacobiSym((pTry + 2), p) === (-1)))) {
                chosenP = pTry;
                break;
              }
            }
            if ((chosenP === 0)) {
              return { "proven": false, "reason": "No Jacobi(-1) Lucas parameter P found", "sharedCofactorCalls": 1, "witnesses": [] };
            }
            var deltaVal = ((chosenP * chosenP) - 4);
            if ((!gcdBig(Z.fromNum(deltaVal), p).eq(Z.Z1))) {
              return { "proven": false, "reason": "gcd(Delta, p) > 1", "sharedCofactorCalls": 1, "witnesses": [] };
            }
            var rRad = Z.Z1;
            for (var ri = 0; ri < rList.length; ri++) {
              rRad = rRad.mulSmall(rList[ri]);
            }
            var cof = pp1.div(rRad);
            var pMont = ctx.toMont(chosenP);
            var wPair = ctx.lucasChainPairFromM(pMont, cof);
            var wM = wPair[0];
            var negTwoStd = p.sub(Z.Z2);
            var prodDiff = Z.Z1;
            var witList = [];
            var extraCalls = 0;
            for (var fi = 0; fi < rList.length; fi++) {
              var r = rList[fi];
              var subExp = rRad.div(Z.fromNum(r));
              var subPair = ctx.lucasChainPairFromM(wM, subExp);
              var vrStd = ctx.fromMont(subPair[0]);
              if ((r === 2)) {
                if ((!vrStd.eq(negTwoStd))) {
                  return { "proven": false, "reason": "Lucas half-order V_((p+1)/2) != -2", "sharedCofactorCalls": 1, "witnesses": witList };
                }
                witList.push({ "r": 2, "P": chosenP });
                continue;
              }
              if ((!vrStd.eq(Z.Z2))) {
                var diffL = (vrStd.ge(Z.Z2) ? vrStd.sub(Z.Z2) : vrStd.add(p).sub(Z.Z2));
                prodDiff = prodDiff.mul(diffL).mod(p);
                witList.push({ "r": r, "P": chosenP });
              } else {
                var foundAltP = 0;
                for (var pAlt = (chosenP + 1); pAlt < 200; pAlt++) {
                  var dAlt = ((pAlt * pAlt) - 4);
                  if (((jacobiSym(dAlt, p) !== (-1)) || (!gcdBig(Z.fromNum(dAlt), p).eq(Z.Z1)))) {
                    continue;
                  }
                  extraCalls = (extraCalls + 1);
                  var pAltM = ctx.toMont(pAlt);
                  var fullAlt = ctx.lucasChainPairFromM(pAltM, pp1);
                  if ((!ctx.fromMont(fullAlt[0]).eq(Z.Z2))) {
                    return { "proven": false, "reason": "Lucas full-order V_(p+1) != 2", "sharedCofactorCalls": (1 + extraCalls), "witnesses": witList };
                  }
                  var rAlt = ctx.lucasChainPairFromM(pAltM, pp1.div(Z.fromNum(r)));
                  var vrAltStd = ctx.fromMont(rAlt[0]);
                  if (vrAltStd.eq(Z.Z2)) {
                    continue;
                  }
                  var diffAlt = (vrAltStd.ge(Z.Z2) ? vrAltStd.sub(Z.Z2) : vrAltStd.add(p).sub(Z.Z2));
                  prodDiff = prodDiff.mul(diffAlt).mod(p);
                  foundAltP = pAlt;
                  witList.push({ "r": r, "P": pAlt });
                  break;
                }
                if ((foundAltP === 0)) {
                  return { "proven": false, "reason": ("No non-r-th Lucas witness found for r=" + r), "sharedCofactorCalls": (1 + extraCalls), "witnesses": witList };
                }
              }
            }
            if ((!gcdBig(prodDiff, p).eq(Z.Z1))) {
              return { "proven": false, "reason": "Batched Lucas GCD split composite", "sharedCofactorCalls": (1 + extraCalls), "witnesses": witList };
            }
            return { "proven": true, "reason": "Unconditional Shared-Cofactor Chebyshev-Lucas Proof", "chosenP": chosenP, "delta": deltaVal, "sharedCofactorCalls": (1 + extraCalls), "witnesses": witList };
          }
          function lemProjDouble(pt) {
            /* @dqf:L2867 [= MESH] */
            var x = pt[0];
            var z = pt[1];
            var x2 = x.sqr();
            var tz2 = z.sqr().shl(1);
            var capA = x2.add(tz2);
            var capB = x.mul(z).shl(1);
            var capN = x2.sub(tz2);
            return [capA.sqr(), capB.mul(capN).shl(1)];
          }
          function lemProjDiffAdd(pm, pn, pd) {
            /* @dqf:L2880 [= MESH] */
            var mp = pm[0].mul(pn[0]).add(pm[1].mul(pn[1]).shl(1));
            var dl = pm[0].mul(pn[1]).sub(pm[1].mul(pn[0]));
            return [pd[1].mul(mp.sqr()), pd[0].mul(dl.sqr())];
          }
          function evalLemniscateOdd(nOddIn) {
            /* @dqf:L2888 [= MESH] */
            var Z = zintPort.ops;
            var nOdd = assertSafeNonNegZeroInt(nOddIn, "evalLemniscateOdd.nOdd");
            if ((((nOdd < 1) || (nOdd > 31)) || ((nOdd & 1) === 0))) {
              throw new RangeError("evalLemniscateOdd: nOdd must be odd in [1..31].");
            }
            if ((nOdd === 1)) {
              return { "n": 1, "s": Z.Z1, "v": Z.Z1, "r": Z.Z1 };
            }
            var p1 = [Z.fromNum((-1)), Z.Z1];
            var bits = [];
            var c = nOdd;
            var _wbCap_39 = 32, _wbCnt_39 = 0;
            while ((c > 0)) {
              if (++_wbCnt_39 > _wbCap_39) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_39); }
              bits.push((c & 1));
              c = (((c) >>> 0) >>> (1));
            }
            var r0 = p1;
            var r1 = lemProjDouble(p1);
            for (var i = (bits.length - 2); i >= 1; i--) {
              if ((bits[i] === 0)) {
                r1 = lemProjDiffAdd(r0, r1, p1);
                r0 = lemProjDouble(r0);
              } else {
                r0 = lemProjDiffAdd(r0, r1, p1);
                r1 = lemProjDouble(r1);
              }
            }
            var rN = r0[0].mul(r1[0]).add(r0[1].mul(r1[1]).shl(1)).abs();
            var vN = r0[0].mul(r1[1]).sub(r0[1].mul(r1[0])).abs();
            var sN = isqrt(vN.sqr().sqr().shl(1).sub(rN.sqr().sqr()));
            return { "n": nOdd, "s": sN, "v": vN, "r": rN };
          }
          function polyZ2MulTrinom(poly, d, chi) {
            /* @dqf:L2923 [= MESH] */
            var Z = zintPort.ops;
            var outLen = (poly.length + (2 * d));
            var out = [];
            for (var k = 0; k < outLen; k++) {
              out.push([Z.Z0, Z.Z0]);
            }
            var midPair = [Z.Z0, Z.fromNum((-chi))];
            for (var i = 0; i < poly.length; i++) {
              var c = poly[i];
              if ((c[0].isZero() && c[1].isZero())) {
                continue;
              }
              out[i] = [out[i][0].add(c[0]), out[i][1].add(c[1])];
              var mid = mulZ2(c, midPair);
              out[(i + d)] = [out[(i + d)][0].add(mid[0]), out[(i + d)][1].add(mid[1])];
              out[(i + (2 * d))] = [out[(i + (2 * d))][0].add(c[0]), out[(i + (2 * d))][1].add(c[1])];
            }
            return out;
          }
          function polyZ2DivTrinom(poly, d, chi) {
            /* @dqf:L2946 [= MESH] */
            var Z = zintPort.ops;
            var degNum = (poly.length - 1);
            if ((degNum < (2 * d))) {
              throw new Error("polyZ2DivTrinom: degree < 2*d.");
            }
            var rem = [];
            for (var i = 0; i < poly.length; i++) {
              rem.push([poly[i][0], poly[i][1]]);
            }
            var qLen = ((degNum - (2 * d)) + 1);
            var quo = [];
            for (var qk = 0; qk < qLen; qk++) {
              quo.push([Z.Z0, Z.Z0]);
            }
            var midPair = [Z.Z0, Z.fromNum((-chi))];
            for (var deg = degNum; deg >= (2 * d); deg--) {
              var lead = rem[deg];
              var qi = (deg - (2 * d));
              quo[qi] = lead;
              if (((!lead[0].isZero()) || (!lead[1].isZero()))) {
                rem[qi] = [rem[qi][0].sub(lead[0]), rem[qi][1].sub(lead[1])];
                var mid = mulZ2(lead, midPair);
                rem[(qi + d)] = [rem[(qi + d)][0].sub(mid[0]), rem[(qi + d)][1].sub(mid[1])];
                rem[deg] = [Z.Z0, Z.Z0];
              }
            }
            for (var r = 0; r < (2 * d); r++) {
              if (((!rem[r][0].isZero()) || (!rem[r][1].isZero()))) {
                throw new Error("polyZ2DivTrinom: non-zero cyclotomic remainder.");
              }
            }
            return quo;
          }
          function mobiusOddInt(nIn) {
            /* @dqf:L2983 [= MESH] */
            var n = cleanZero(Math.trunc(nIn));
            if ((n === 1)) {
              return 1;
            }
            var cnt = 0;
            var d = 3;
            var _wbCap_40 = 1024, _wbCnt_40 = 0;
            while (((d * d) <= n)) {
              if (++_wbCnt_40 > _wbCap_40) { throw new RangeError("dqf.prime_wire: WHILE_BOUNDED exceeded cap " + _wbCap_40); }
              if (((n % d) === 0)) {
                n = truncDivV3(n, d);
                if (((n % d) === 0)) {
                  return 0;
                }
                cnt = (cnt + 1);
              }
              d = (d + 2);
            }
            if ((n > 1)) {
              cnt = (cnt + 1);
            }
            return (((cnt & 1) === 0) ? 1 : (-1));
          }
          function synthesizePsi8M(mOddIn) {
            /* @dqf:L3008 [= MESH] */
            var Z = zintPort.ops;
            var mOdd = assertSafeNonNegZeroInt(mOddIn, "synthesizePsi8M.mOdd");
            if ((((mOdd < 1) || (mOdd > 105)) || ((mOdd & 1) === 0))) {
              throw new RangeError("synthesizePsi8M: mOdd must be odd in [1..105].");
            }
            var poly = [[Z.Z1, Z.Z0]];
            var denDivs = [];
            for (var d = 1; d <= mOdd; d += 2) {
              if (((mOdd % d) !== 0)) {
                continue;
              }
              var mu = mobiusOddInt(truncDivV3(mOdd, d));
              if ((mu === 0)) {
                continue;
              }
              var r8 = (d & 7);
              var chi = (((r8 === 1) || (r8 === 7)) ? 1 : (-1));
              if ((mu === 1)) {
                poly = polyZ2MulTrinom(poly, d, chi);
              } else {
                denDivs.push([d, chi]);
              }
            }
            for (var di = 0; di < denDivs.length; di++) {
              poly = polyZ2DivTrinom(poly, denDivs[di][0], denDivs[di][1]);
            }
            return { "mOdd": mOdd, "cycOrder": (8 * mOdd), "degPsi": (poly.length - 1), "degPhi": (2 * (poly.length - 1)), "coeffs": poly };
          }
          function evalPhi8M(mOddIn, yValIn) {
            /* @dqf:L3046 [= MESH] */
            var Z = zintPort.ops;
            var syn = synthesizePsi8M(mOddIn);
            var Y = Z.from(yValIn);
            var aAcc = Z.Z0;
            var bAcc = Z.Z0;
            var yPow = Z.Z1;
            for (var k = 0; k < syn.coeffs.length; k++) {
              var c = syn.coeffs[k];
              if ((!c[0].isZero())) {
                aAcc = aAcc.add(c[0].mul(yPow));
              }
              if ((!c[1].isZero())) {
                bAcc = bAcc.add(c[1].mul(yPow));
              }
              if (((k + 1) < syn.coeffs.length)) {
                yPow = yPow.mul(Y);
              }
            }
            aAcc = aAcc.abs();
            bAcc = bAcc.abs();
            var phiVal = normZ2([aAcc, bAcc]);
            return { "mOdd": syn.mOdd, "cycOrder": syn.cycOrder, "degPhi": syn.degPhi, "trackA": aAcc, "trackB": bAcc, "phi": phiVal, "inCanonicalCone": Boolean((bAcc.gt(Z.Z0) && bAcc.shl(1).lt(aAcc))) };
          }
          function packSecDaecPrime48(innerHdrIn, exp13In, step12In) {
            /* @dqf:L3081 [= MESH] */
            var Ecc = ecc48Port.ops;
            if (((!Ecc) || ((typeof (Ecc.packSecDaec48)) !== "function"))) {
              throw new Error("packSecDaecPrime48 requires wire.fermat_ecc48 brick.");
            }
            var innerHdr = assertSafeNonNegZeroInt(innerHdrIn, "packSecDaecPrime48.innerHdr");
            var exp13 = assertSafeNonNegZeroInt(exp13In, "packSecDaecPrime48.exp13");
            var step12 = assertSafeNonNegZeroInt(step12In, "packSecDaecPrime48.step12");
            if (((((((innerHdr < 48) || (innerHdr > 78)) || (exp13 < 1)) || (exp13 > 8191)) || (step12 < 0)) || (step12 > 4095))) {
              throw new RangeError("packSecDaecPrime48: innerHdr in [0x30..0x4E], exp13 in [1..8191], step12 in [0..4095].");
            }
            var hdr6 = ((innerHdr - 48) & 63);
            var payload31 = (((hdr6 * 33554432) + (((exp13) | 0) << (12))) + step12);
            return Ecc.packSecDaec48(payload31);
          }
          function decodeSecDaecPayload31(payload31) {
            /* @dqf:L3099 [= MESH] */
            var p31 = assertSafeNonNegZeroInt(payload31, "decodeSecDaecPayload31.payload31");
            var hdr6 = (cleanZero(Math.trunc((p31) / 33554432)) & 63);
            var rem25 = (p31 - (hdr6 * 33554432));
            var exp13 = ((((rem25) >>> 0) >>> (12)) & 8191);
            var step12 = (rem25 & 4095);
            var innerHdr = (48 + hdr6);
            var innerWire = packSpecialFormWire(innerHdr, exp13, step12, 1);
            var dec = decodeDescriptor(innerWire, 0);
            return { "innerHdr": innerHdr, "exp13": exp13, "step12": step12, "decoded": dec };
          }
          function decodeSecDaecPrime48(raw6) {
            /* @dqf:L3118 [= MESH] */
            var h = healSecDaecPrime48(raw6);
            if ((!h.clean)) {
              throw new Error("0x57 SEC-DAEC48 syndrome mismatch");
            }
            return h.decoded;
          }
          function healSecDaecPrime48(raw6) {
            /* @dqf:L3128 [? DAMPER] */
            var Ecc = ecc48Port.ops;
            if (((!Ecc) || ((typeof (Ecc.healSecDaec48)) !== "function"))) {
              throw new Error("healSecDaecPrime48 requires wire.fermat_ecc48 brick.");
            }
            var res = Ecc.healSecDaec48(raw6);
            if ((!res.ok)) {
              throw new Error("Unrecoverable >2-bit burst fault on 0x57 SEC-DAEC48 wire.");
            }
            var unpack = decodeSecDaecPayload31(res.payload31);
            return { "ok": true, "clean": res.clean, "healed": res.healed, "status": res.status, "burstWidth": res.width, "bitPos": res.pos, "healedBytes": res.frame, "innerHdr": unpack.innerHdr, "exp13": unpack.exp13, "step12": unpack.step12, "decoded": unpack.decoded };
          }
          function packSpecialFormWire(hdrIn, expIn, stepIn, optExtra) {
            /* @dqf:L3155 [= MESH] */
            var Z = zintPort.ops;
            var hdr = (cleanZero(Math.trunc(hdrIn)) & 255);
            if ((hdr === 79)) {
              var nLem = cleanZero(Math.trunc(((expIn >= 3) ? expIn : stepIn)));
              if ((((nLem < 3) || (nLem > 27)) || ((nLem & 1) === 0))) {
                throw new RangeError("packSpecialFormWire(0x4F): nOdd must be odd in [3..27].");
              }
              var lem = evalLemniscateOdd(nLem);
              var tag4F = computeChiral16Tag(lem.s, lem.v);
              return new Uint8Array([((((tag4F) | 0) >> (8)) & 255), (tag4F & 255), 79, nLem]);
            }
            if ((hdr === 87)) {
              var innerH = ((optExtra !== undefined) ? cleanZero(Math.trunc(optExtra)) : 49);
              return packSecDaecPrime48(innerH, cleanZero(Math.trunc(expIn)), cleanZero(Math.trunc(stepIn)));
            }
            var exp = Math.max(1, cleanZero(Math.trunc(expIn)));
            var step = Math.max(0, cleanZero(Math.trunc(stepIn)));
            if ((hdr === 64)) {
              var kVal = (513 + (2 * step));
              var tagP = computeChiral16Tag(kVal, exp);
              if ((tagP === 54529)) {
                tagP = 54531;
              }
              return new Uint8Array([((((tagP) | 0) >> (8)) & 255), (tagP & 255), 64].concat(encodeUleb128(exp), encodeUleb128(step)));
            }
            if (((hdr >= 68) && (hdr <= 77))) {
              var rIdx = (hdr - 68);
              var qOdd = (((step & 1) === 1) ? step : (step + 1));
              var aR = L05_AR[rIdx];
              var bR = L05_BR[rIdx];
              var aL = Z.fromNum((3 * qOdd)).shl(exp).add(aR);
              var bL = Z.fromNum(bR);
              var tagL = computeChiral16Tag(aL, bL);
              return new Uint8Array([((((tagL) | 0) >> (8)) & 255), (tagL & 255), hdr].concat(encodeUleb128(exp), encodeUleb128(qOdd)));
            }
            if ((hdr === 78)) {
              var rPair = ((optExtra !== undefined) ? clampIntV3(cleanZero(Math.trunc(optExtra)), 0, 4) : 1);
              var qOddT = (((step & 1) === 1) ? step : (step + 1));
              var aRT = Math.abs(L05_AR[((rPair * 2) + 1)]);
              var bRT = L05_BR[((rPair * 2) + 1)];
              var xmT = Z.fromNum((3 * qOddT)).shl(exp);
              var aMinT = xmT.sub(aRT);
              var aPlsT = xmT.add(aRT);
              var bZT = Z.fromNum(bRT);
              var tagT = ((computeChiral16Tag(aMinT, bZT) ^ ((Math.imul(computeChiral16Tag(aPlsT, bZT), 257) + (rPair * 40503)) & 65535)) & 65535);
              var packedExp = ((((exp) | 0) << (3)) | rPair);
              return new Uint8Array([((((tagT) | 0) >> (8)) & 255), (tagT & 255), 78].concat(encodeUleb128(packedExp), encodeUleb128(qOddT)));
            }
            if ((((hdr === 49) || (hdr === 52)) || (hdr === 53))) {
              var mSol = ((hdr === 49) ? 0 : ((hdr === 52) ? 4 : 6));
              var kBase = ((hdr === 49) ? 513 : 3);
              var kSol = (kBase + (2 * step));
              var Y = Z.fromNum(kSol).shl(exp);
              for (var sq = 0; sq < mSol; sq++) {
                Y = Y.sqr();
              }
              var y2 = Y.sqr();
              var y3 = y2.mul(Y);
              var y4 = y2.sqr();
              var aSol = y4.add(y2).add(Z.Z1);
              var bSol = y3.add(Y);
              var tagS = computeChiral16Tag(aSol, bSol);
              return new Uint8Array([((((tagS) | 0) >> (8)) & 255), (tagS & 255), hdr].concat(encodeUleb128(exp), encodeUleb128(step)));
            }
            if ((hdr === 54)) {
              var k40 = (513 + (2 * step));
              var Y40 = Z.fromNum(k40).shl(exp);
              var y2_40 = Y40.sqr();
              var y4_40 = y2_40.sqr();
              var y6_40 = y4_40.mul(y2_40);
              var y7_40 = y6_40.mul(Y40);
              var y8_40 = y4_40.sqr();
              var trA40 = y8_40.add(y6_40).sub(y4_40).add(y2_40).add(Z.Z1);
              var trB40 = y7_40.add(Y40);
              var tag40 = computeChiral16Tag(trA40, trB40);
              return new Uint8Array([((((tag40) | 0) >> (8)) & 255), (tag40 & 255), 54].concat(encodeUleb128(exp), encodeUleb128(step)));
            }
            if ((hdr === 55)) {
              var k120 = (513 + (2 * step));
              var Y120 = Z.fromNum(k120).shl(exp);
              var y2_12 = Y120.sqr();
              var y4_12 = y2_12.sqr();
              var y6_12 = y4_12.mul(y2_12);
              var y8_12 = y4_12.sqr();
              var y10_12 = y8_12.mul(y2_12);
              var y12_12 = y8_12.mul(y4_12);
              var y14_12 = y12_12.mul(y2_12);
              var y16_12 = y8_12.sqr();
              var trA120 = y16_12.add(y14_12).add(y12_12.shl(1)).add(y10_12.mulSmall(3)).add(y8_12.mulSmall(3)).add(y6_12.mulSmall(3)).add(y4_12.shl(1)).add(y2_12).add(Z.Z1);
              var trB120 = y14_12.add(y12_12).add(y10_12.shl(1)).add(y8_12.shl(1)).add(y6_12.shl(1)).add(y4_12.shl(1)).add(y2_12).add(Z.Z1).mul(Y120);
              var tag120 = computeChiral16Tag(trA120, trB120);
              return new Uint8Array([((((tag120) | 0) >> (8)) & 255), (tag120 & 255), 55].concat(encodeUleb128(exp), encodeUleb128(step)));
            }
            if ((hdr === 56)) {
              var k38 = (513 + (2 * step));
              var Y38 = Z.fromNum(k38).shl(exp);
              var y2_38 = Y38.sqr();
              var y3_38 = y2_38.mul(Y38);
              var y4_38 = y2_38.sqr();
              var y5_38 = y4_38.mul(Y38);
              var y6_38 = y4_38.mul(y2_38);
              var u3_38 = y6_38.add(y4_38).add(y2_38).add(Z.Z1);
              var v3_38 = y5_38.add(y3_38).add(Y38);
              var tag38 = computeChiral16Tag(u3_38, v3_38);
              return new Uint8Array([((((tag38) | 0) >> (8)) & 255), (tag38 & 255), 56].concat(encodeUleb128(exp), encodeUleb128(step)));
            }
            if ((hdr === 57)) {
              var k8 = (513 + (2 * step));
              var Y8 = Z.fromNum(k8).shl(exp);
              var y2_8 = Y8.sqr();
              var trA8 = y2_8.add(Z.Z1);
              var trB8 = Y8;
              var tag8 = computeChiral16Tag(trA8, trB8);
              return new Uint8Array([((((tag8) | 0) >> (8)) & 255), (tag8 & 255), 57].concat(encodeUleb128(exp), encodeUleb128(step)));
            }
            throw new RangeError(("packSpecialFormWire: unsupported header 0x" + hdr.toString(16)));
          }
          function verifyCompiledBrick() {
            var Z = zintPort.ops;
            var nExp = 64;
            var foundSt = (-1);
            var foundK = 0;
            for (var st = 0; st < 64; st++) {
              var k = (513 + (2 * st));
              var cand = Z.fromNum(k).shl(nExp).add(Z.Z1);
              if (certifyPrime(cand, false)) {
                foundSt = st;
                foundK = k;
                break;
              }
            }
            if (!((foundSt >= 0))) return false;
            var w = encodePrimeWireSpec({ "kVal": foundK, "nExp": nExp });
            var bad = Uint8Array.from(w);
            bad[(w.length - 1)] = (bad[(w.length - 1)] ^ 2);
            var healed = healSisoWireBlob(bad);
            var dcF = stepZ2DcFwdZ([0, 0], 17);
            var dcR = stepZ2DcRevZ(dcF, 17);
            if (!(((dcR && dcR[0].isZero()) && dcR[1].isZero()))) return false;
            if (!(((healed.flippedByte === (w.length - 1)) && (healed.decoded.kVal === foundK)))) return false;
            var nex97 = extractProthTripleNexus(3, 5);
            if (!((((((((nex97.proven && (nex97.witness === 5)) && nex97.trackZ2[0].eq(13)) && nex97.trackZ2[1].eq(6)) && nex97.gaussZi[0].eq(9)) && nex97.gaussZi[1].eq(4)) && nex97.pellZsqrtM2[0].eq(5)) && nex97.pellZsqrtM2[1].eq(6)))) return false;
            var pep257 = provePhi8Pepin(4);
            if (!(((pep257.proven && pep257.usedZeroSearchS59) && pep257.prime.eq(257)))) return false;
            var co3 = coModulusPowSolinasBa(3, 4, 7, 19);
            if (!(co3.value.eq(modPow(7, 19, co3.modulusNk)))) return false;
            var wN3 = packSpecialFormWire(56, 33, 34, 0);
            var badTagN3 = Uint8Array.from(wN3);
            badTagN3[0] = (badTagN3[0] ^ 16);
            var healTagN3 = healSisoWireBlob(badTagN3);
            if (!(((healTagN3.fastTagHeal && (healTagN3.flippedByte === 0)) && (healTagN3.flippedBit === 4)))) return false;
            var kN3 = (513 + (2 * 34));
            var fN3 = Z.fromNum(kN3).shl(33).sqr().sqr();
            var pockN3 = provePocklingtonShared(healTagN3.decoded.prime, fN3, [2].concat(factorSmallOddInt(kN3)));
            if (!((pockN3.proven && (pockN3.sharedCofactorCalls === 1)))) return false;
            var wLuc = packSpecialFormWire(72, 246, 63, 0);
            var dLuc = decodeDescriptor(wLuc, 0);
            var fLuc = Z.fromNum((3 * 63)).shl(247);
            var lucRes = proveMorrisonLucasShared(dLuc.prime, fLuc, [2, 3].concat(factorSmallOddInt(63)));
            if (!((lucRes.proven && (lucRes.sharedCofactorCalls === 1)))) return false;
            var wTwin = packSpecialFormWire(78, 118, 225, 1);
            var badTwin = Uint8Array.from(wTwin);
            badTwin[3] = (badTwin[3] ^ 4);
            var healTwin = healSisoWireBlob(badTwin);
            if (!((healTwin.decoded.twinPrime && (healTwin.decoded.tStep === 225)))) return false;
            var wLem7 = packSpecialFormWire(79, 7, 7, 0);
            if (!((wLem7.length === 4))) return false;
            var badLem7 = Uint8Array.from(wLem7);
            badLem7[2] = (badLem7[2] ^ 2);
            var healLem7 = healSisoWireBlob(badLem7);
            if (!(healLem7.decoded.dualPrimeV.eq(2165017))) return false;
            var phi56 = evalPhi8M(7, 2);
            if (!((((phi56.trackA.eq(4789) && phi56.trackB.eq(1890)) && phi56.phi.eq(15790321)) && phi56.inCanonicalCone))) return false;
            if (ecc48Port.ops) {
              var w57 = packSpecialFormWire(87, 54, 20, 49);
              var burst57 = Uint8Array.from(w57);
              burst57[1] = (burst57[1] ^ 12);
              var h57 = healSecDaecPrime48(burst57);
              if (!(((((h57.ok && h57.healed) && (h57.burstWidth === 2)) && (h57.exp13 === 54)) && (h57.step12 === 20)))) return false;
            }
            return true;
          }
          var _opsObj = {
            PHASE_LABELS: PHASE_LABELS,
            computeChiral16Tag: computeChiral16Tag,
            setWorkerHook: setWorkerHook,
            emitHook: emitHook,
            u64ToHex16: u64ToHex16,
            hex64ToPair: hex64ToPair,
            pairBit64: pairBit64,
            hex64Bit: hex64Bit,
            pyMod: pyMod,
            bitLength: bitLength,
            ctzBig: ctzBig,
            isqrt: isqrt,
            gcdBig: gcdBig,
            modInv: modInv,
            createMontCtx: createMontCtx,
            modPow: modPow,
            sqrtModPNum: sqrtModPNum,
            mulZ2: mulZ2,
            normZ2: normZ2,
            normSplitQuat: normSplitQuat,
            reduceToTrack: reduceToTrack,
            divmodZ2: divmodZ2,
            beamBaseX: beamBaseX,
            spinLockAxial: spinLockAxial,
            spinLockOrthZ: spinLockOrthZ,
            spinPinKeystone: spinPinKeystone,
            encodeUleb128: encodeUleb128,
            decodeUleb128: decodeUleb128,
            bytesToHex: bytesToHex,
            hexToBytes: hexToBytes,
            packDescriptor: packDescriptor,
            decodeDescriptor: decodeDescriptor,
            packMersenneMode3: packMersenneMode3,
            decodeMersenneMode3: decodeMersenneMode3,
            jacobiSym: jacobiSym,
            solinasTrinomialPow: solinasTrinomialPow,
            certifyPrime: certifyPrime,
            healSisoWireBlob: healSisoWireBlob,
            fractalProdRemFilter: fractalProdRemFilter,
            resolveCycSieveLimit: resolveCycSieveLimit,
            injectSharedCyc24Pack: injectSharedCyc24Pack,
            getCyc24RootPack: getCyc24RootPack,
            extract6RingMasksFromBlk: extract6RingMasksFromBlk,
            factorSmallOddInt: factorSmallOddInt,
            cmpZ2Num: cmpZ2Num,
            satAtLeastPreload: satAtLeastPreload,
            satAtLeastGearUp: satAtLeastGearUp,
            dcZ2ToCenti: dcZ2ToCenti,
            stepZ2DcFwdZ: stepZ2DcFwdZ,
            stepZ2DcRevZ: stepZ2DcRevZ,
            selectQrNonResidue: selectQrNonResidue,
            cornacchiaDecompose: cornacchiaDecompose,
            extractProthTripleNexus: extractProthTripleNexus,
            provePhi8Pepin: provePhi8Pepin,
            coModulusPowSolinasBa: coModulusPowSolinasBa,
            provePocklingtonShared: provePocklingtonShared,
            proveMorrisonLucasShared: proveMorrisonLucasShared,
            evalLemniscateOdd: evalLemniscateOdd,
            synthesizePsi8M: synthesizePsi8M,
            evalPhi8M: evalPhi8M,
            packSecDaecPrime48: packSecDaecPrime48,
            decodeSecDaecPrime48: decodeSecDaecPrime48,
            healSecDaecPrime48: healSecDaecPrime48,
            packSpecialFormWire: packSpecialFormWire,
            WasmALU: ensurePrimeTables().wasmAlu,
            ProthNTT: ensurePrimeTables().prothNtt,
            NafRho: ensurePrimeTables().nafCompat,
            ZInt: ensurePrimeTables().ZInt,
            Z0: ensurePrimeTables().Z0,
            Z1: ensurePrimeTables().Z1,
            Z2: ensurePrimeTables().Z2,
            Z_M1: ensurePrimeTables().Z_M1,
            SMALL_Z: ensurePrimeTables().SMALL_Z,
            zFrom: zintPort.ops.from,
            zFromNum: zintPort.ops.fromNum,
            zFromDec: zintPort.ops.fromDec,
            zFromHex: zintPort.ops.fromHex,
            zShl1: zintPort.ops.shl1,
            modPowSafe53: zintPort.ops.modPowSafe53,
            modInvNum: zintPort.ops.modInvNum,
            isqrt53: z2Port.ops.isqrt53,
            silverStepExact: z2Port.ops.silverStepExact,
            ALL_8_KEYSTONES: ensurePrimeTables().all8Keystones,
            TOTAL_P_DRUM: ensurePrimeTables().totalPDrum,
            ODD_PRIMES: ensurePrimeTables().oddPrimes,
            SPLIT_16K: ensurePrimeTables().split16k,
            GUARD_SPLIT: ensurePrimeTables().guardSplit,
            GUARD_SEC: ensurePrimeTables().guardSec,
            PLL_64: ensurePrimeTables().pll64
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodePrimeWireSpec,
            decode: decodePrimeWireBytes,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_prime_kernel);
      if (_compiledOpsRef && _compiledOpsRef["WasmALU"] !== undefined) DQF["WasmALU"] = _compiledOpsRef["WasmALU"];
      if (_compiledOpsRef && _compiledOpsRef["ProthNTT"] !== undefined) DQF["ProthNTT"] = _compiledOpsRef["ProthNTT"];
      if (_compiledOpsRef && _compiledOpsRef["NafRho"] !== undefined) DQF["NafRho"] = _compiledOpsRef["NafRho"];
      if (_compiledOpsRef && _compiledOpsRef["ZInt"] !== undefined) DQF["ZInt"] = _compiledOpsRef["ZInt"];
      if (_compiledOpsRef && _compiledOpsRef["Z0"] !== undefined) DQF["Z0"] = _compiledOpsRef["Z0"];
      if (_compiledOpsRef && _compiledOpsRef["Z1"] !== undefined) DQF["Z1"] = _compiledOpsRef["Z1"];
      if (_compiledOpsRef && _compiledOpsRef["Z2"] !== undefined) DQF["Z2"] = _compiledOpsRef["Z2"];
      if (_compiledOpsRef && _compiledOpsRef["Z_M1"] !== undefined) DQF["Z_M1"] = _compiledOpsRef["Z_M1"];
      if (_compiledOpsRef && _compiledOpsRef["SMALL_Z"] !== undefined) DQF["SMALL_Z"] = _compiledOpsRef["SMALL_Z"];
      if (_compiledOpsRef && _compiledOpsRef["zFrom"] !== undefined) DQF["zFrom"] = _compiledOpsRef["zFrom"];
      if (_compiledOpsRef && _compiledOpsRef["zFromNum"] !== undefined) DQF["zFromNum"] = _compiledOpsRef["zFromNum"];
      if (_compiledOpsRef && _compiledOpsRef["zFromDec"] !== undefined) DQF["zFromDec"] = _compiledOpsRef["zFromDec"];
      if (_compiledOpsRef && _compiledOpsRef["zFromHex"] !== undefined) DQF["zFromHex"] = _compiledOpsRef["zFromHex"];
      if (_compiledOpsRef && _compiledOpsRef["zShl1"] !== undefined) DQF["zShl1"] = _compiledOpsRef["zShl1"];
      if (_compiledOpsRef && _compiledOpsRef["u64ToHex16"] !== undefined) DQF["u64ToHex16"] = _compiledOpsRef["u64ToHex16"];
      if (_compiledOpsRef && _compiledOpsRef["hex64ToPair"] !== undefined) DQF["hex64ToPair"] = _compiledOpsRef["hex64ToPair"];
      if (_compiledOpsRef && _compiledOpsRef["pairBit64"] !== undefined) DQF["pairBit64"] = _compiledOpsRef["pairBit64"];
      if (_compiledOpsRef && _compiledOpsRef["hex64Bit"] !== undefined) DQF["hex64Bit"] = _compiledOpsRef["hex64Bit"];
      if (_compiledOpsRef && _compiledOpsRef["PHASE_LABELS"] !== undefined) DQF["PHASE_LABELS"] = _compiledOpsRef["PHASE_LABELS"];
      if (_compiledOpsRef && _compiledOpsRef["ALL_8_KEYSTONES"] !== undefined) DQF["ALL_8_KEYSTONES"] = _compiledOpsRef["ALL_8_KEYSTONES"];
      if (_compiledOpsRef && _compiledOpsRef["TOTAL_P_DRUM"] !== undefined) DQF["TOTAL_P_DRUM"] = _compiledOpsRef["TOTAL_P_DRUM"];
      if (_compiledOpsRef && _compiledOpsRef["ODD_PRIMES"] !== undefined) DQF["ODD_PRIMES"] = _compiledOpsRef["ODD_PRIMES"];
      if (_compiledOpsRef && _compiledOpsRef["SPLIT_16K"] !== undefined) DQF["SPLIT_16K"] = _compiledOpsRef["SPLIT_16K"];
      if (_compiledOpsRef && _compiledOpsRef["GUARD_SPLIT"] !== undefined) DQF["GUARD_SPLIT"] = _compiledOpsRef["GUARD_SPLIT"];
      if (_compiledOpsRef && _compiledOpsRef["GUARD_SEC"] !== undefined) DQF["GUARD_SEC"] = _compiledOpsRef["GUARD_SEC"];
      if (_compiledOpsRef && _compiledOpsRef["PLL_64"] !== undefined) DQF["PLL_64"] = _compiledOpsRef["PLL_64"];
      if (_compiledOpsRef && _compiledOpsRef["setWorkerHook"] !== undefined) DQF["setWorkerHook"] = _compiledOpsRef["setWorkerHook"];
      if (_compiledOpsRef && _compiledOpsRef["emitHook"] !== undefined) DQF["emitHook"] = _compiledOpsRef["emitHook"];
      if (_compiledOpsRef && _compiledOpsRef["extract6RingMasksFromBlk"] !== undefined) DQF["extract6RingMasksFromBlk"] = _compiledOpsRef["extract6RingMasksFromBlk"];
      if (_compiledOpsRef && _compiledOpsRef["pyMod"] !== undefined) DQF["pyMod"] = _compiledOpsRef["pyMod"];
      if (_compiledOpsRef && _compiledOpsRef["bitLength"] !== undefined) DQF["bitLength"] = _compiledOpsRef["bitLength"];
      if (_compiledOpsRef && _compiledOpsRef["ctzBig"] !== undefined) DQF["ctzBig"] = _compiledOpsRef["ctzBig"];
      if (_compiledOpsRef && _compiledOpsRef["isqrt"] !== undefined) DQF["isqrt"] = _compiledOpsRef["isqrt"];
      if (_compiledOpsRef && _compiledOpsRef["gcdBig"] !== undefined) DQF["gcdBig"] = _compiledOpsRef["gcdBig"];
      if (_compiledOpsRef && _compiledOpsRef["modInv"] !== undefined) DQF["modInv"] = _compiledOpsRef["modInv"];
      if (_compiledOpsRef && _compiledOpsRef["modPow"] !== undefined) DQF["modPow"] = _compiledOpsRef["modPow"];
      if (_compiledOpsRef && _compiledOpsRef["modPowSafe53"] !== undefined) DQF["modPowSafe53"] = _compiledOpsRef["modPowSafe53"];
      if (_compiledOpsRef && _compiledOpsRef["modInvNum"] !== undefined) DQF["modInvNum"] = _compiledOpsRef["modInvNum"];
      if (_compiledOpsRef && _compiledOpsRef["sqrtModPNum"] !== undefined) DQF["sqrtModPNum"] = _compiledOpsRef["sqrtModPNum"];
      if (_compiledOpsRef && _compiledOpsRef["mulZ2"] !== undefined) DQF["mulZ2"] = _compiledOpsRef["mulZ2"];
      if (_compiledOpsRef && _compiledOpsRef["normZ2"] !== undefined) DQF["normZ2"] = _compiledOpsRef["normZ2"];
      if (_compiledOpsRef && _compiledOpsRef["normSplitQuat"] !== undefined) DQF["normSplitQuat"] = _compiledOpsRef["normSplitQuat"];
      if (_compiledOpsRef && _compiledOpsRef["reduceToTrack"] !== undefined) DQF["reduceToTrack"] = _compiledOpsRef["reduceToTrack"];
      if (_compiledOpsRef && _compiledOpsRef["divmodZ2"] !== undefined) DQF["divmodZ2"] = _compiledOpsRef["divmodZ2"];
      if (_compiledOpsRef && _compiledOpsRef["computeChiral16Tag"] !== undefined) DQF["computeChiral16Tag"] = _compiledOpsRef["computeChiral16Tag"];
      if (_compiledOpsRef && _compiledOpsRef["beamBaseX"] !== undefined) DQF["beamBaseX"] = _compiledOpsRef["beamBaseX"];
      if (_compiledOpsRef && _compiledOpsRef["spinLockAxial"] !== undefined) DQF["spinLockAxial"] = _compiledOpsRef["spinLockAxial"];
      if (_compiledOpsRef && _compiledOpsRef["spinLockOrthZ"] !== undefined) DQF["spinLockOrthZ"] = _compiledOpsRef["spinLockOrthZ"];
      if (_compiledOpsRef && _compiledOpsRef["spinPinKeystone"] !== undefined) DQF["spinPinKeystone"] = _compiledOpsRef["spinPinKeystone"];
      if (_compiledOpsRef && _compiledOpsRef["encodeUleb128"] !== undefined) DQF["encodeUleb128"] = _compiledOpsRef["encodeUleb128"];
      if (_compiledOpsRef && _compiledOpsRef["decodeUleb128"] !== undefined) DQF["decodeUleb128"] = _compiledOpsRef["decodeUleb128"];
      if (_compiledOpsRef && _compiledOpsRef["bytesToHex"] !== undefined) DQF["bytesToHex"] = _compiledOpsRef["bytesToHex"];
      if (_compiledOpsRef && _compiledOpsRef["hexToBytes"] !== undefined) DQF["hexToBytes"] = _compiledOpsRef["hexToBytes"];
      if (_compiledOpsRef && _compiledOpsRef["packDescriptor"] !== undefined) DQF["packDescriptor"] = _compiledOpsRef["packDescriptor"];
      if (_compiledOpsRef && _compiledOpsRef["decodeDescriptor"] !== undefined) DQF["decodeDescriptor"] = _compiledOpsRef["decodeDescriptor"];
      if (_compiledOpsRef && _compiledOpsRef["packMersenneMode3"] !== undefined) DQF["packMersenneMode3"] = _compiledOpsRef["packMersenneMode3"];
      if (_compiledOpsRef && _compiledOpsRef["decodeMersenneMode3"] !== undefined) DQF["decodeMersenneMode3"] = _compiledOpsRef["decodeMersenneMode3"];
      if (_compiledOpsRef && _compiledOpsRef["jacobiSym"] !== undefined) DQF["jacobiSym"] = _compiledOpsRef["jacobiSym"];
      if (_compiledOpsRef && _compiledOpsRef["createMontCtx"] !== undefined) DQF["createMontCtx"] = _compiledOpsRef["createMontCtx"];
      if (_compiledOpsRef && _compiledOpsRef["solinasTrinomialPow"] !== undefined) DQF["solinasTrinomialPow"] = _compiledOpsRef["solinasTrinomialPow"];
      if (_compiledOpsRef && _compiledOpsRef["certifyPrime"] !== undefined) DQF["certifyPrime"] = _compiledOpsRef["certifyPrime"];
      if (_compiledOpsRef && _compiledOpsRef["healSisoWireBlob"] !== undefined) DQF["healSisoWireBlob"] = _compiledOpsRef["healSisoWireBlob"];
      if (_compiledOpsRef && _compiledOpsRef["fractalProdRemFilter"] !== undefined) DQF["fractalProdRemFilter"] = _compiledOpsRef["fractalProdRemFilter"];
      if (_compiledOpsRef && _compiledOpsRef["resolveCycSieveLimit"] !== undefined) DQF["resolveCycSieveLimit"] = _compiledOpsRef["resolveCycSieveLimit"];
      if (_compiledOpsRef && _compiledOpsRef["getCyc24RootPack"] !== undefined) DQF["getCyc24RootPack"] = _compiledOpsRef["getCyc24RootPack"];
      if (_compiledOpsRef && _compiledOpsRef["injectSharedCyc24Pack"] !== undefined) DQF["injectSharedCyc24Pack"] = _compiledOpsRef["injectSharedCyc24Pack"];
      if (_compiledOpsRef && _compiledOpsRef["factorSmallOddInt"] !== undefined) DQF["factorSmallOddInt"] = _compiledOpsRef["factorSmallOddInt"];
      if (_compiledOpsRef && _compiledOpsRef["packSpecialFormWire"] !== undefined) DQF["packSpecialFormWire"] = _compiledOpsRef["packSpecialFormWire"];
      if (_compiledOpsRef && _compiledOpsRef["selectQrNonResidue"] !== undefined) DQF["selectQrNonResidue"] = _compiledOpsRef["selectQrNonResidue"];
      if (_compiledOpsRef && _compiledOpsRef["cornacchiaDecompose"] !== undefined) DQF["cornacchiaDecompose"] = _compiledOpsRef["cornacchiaDecompose"];
      if (_compiledOpsRef && _compiledOpsRef["extractProthTripleNexus"] !== undefined) DQF["extractProthTripleNexus"] = _compiledOpsRef["extractProthTripleNexus"];
      if (_compiledOpsRef && _compiledOpsRef["provePhi8Pepin"] !== undefined) DQF["provePhi8Pepin"] = _compiledOpsRef["provePhi8Pepin"];
      if (_compiledOpsRef && _compiledOpsRef["coModulusPowSolinasBa"] !== undefined) DQF["coModulusPowSolinasBa"] = _compiledOpsRef["coModulusPowSolinasBa"];
      if (_compiledOpsRef && _compiledOpsRef["provePocklingtonShared"] !== undefined) DQF["provePocklingtonShared"] = _compiledOpsRef["provePocklingtonShared"];
      if (_compiledOpsRef && _compiledOpsRef["proveMorrisonLucasShared"] !== undefined) DQF["proveMorrisonLucasShared"] = _compiledOpsRef["proveMorrisonLucasShared"];
      if (_compiledOpsRef && _compiledOpsRef["evalLemniscateOdd"] !== undefined) DQF["evalLemniscateOdd"] = _compiledOpsRef["evalLemniscateOdd"];
      if (_compiledOpsRef && _compiledOpsRef["synthesizePsi8M"] !== undefined) DQF["synthesizePsi8M"] = _compiledOpsRef["synthesizePsi8M"];
      if (_compiledOpsRef && _compiledOpsRef["evalPhi8M"] !== undefined) DQF["evalPhi8M"] = _compiledOpsRef["evalPhi8M"];
      if (_compiledOpsRef && _compiledOpsRef["packSecDaecPrime48"] !== undefined) DQF["packSecDaecPrime48"] = _compiledOpsRef["packSecDaecPrime48"];
      if (_compiledOpsRef && _compiledOpsRef["decodeSecDaecPrime48"] !== undefined) DQF["decodeSecDaecPrime48"] = _compiledOpsRef["decodeSecDaecPrime48"];
      if (_compiledOpsRef && _compiledOpsRef["healSecDaecPrime48"] !== undefined) DQF["healSecDaecPrime48"] = _compiledOpsRef["healSecDaecPrime48"];
      if (_compiledOpsRef && _compiledOpsRef["isqrt53"] !== undefined) DQF["isqrt53"] = _compiledOpsRef["isqrt53"];
      if (_compiledOpsRef && _compiledOpsRef["cmpZ2Num"] !== undefined) DQF["cmpZ2Num"] = _compiledOpsRef["cmpZ2Num"];
      if (_compiledOpsRef && _compiledOpsRef["satAtLeastPreload"] !== undefined) DQF["satAtLeastPreload"] = _compiledOpsRef["satAtLeastPreload"];
      if (_compiledOpsRef && _compiledOpsRef["satAtLeastGearUp"] !== undefined) DQF["satAtLeastGearUp"] = _compiledOpsRef["satAtLeastGearUp"];
      if (_compiledOpsRef && _compiledOpsRef["silverStepExact"] !== undefined) DQF["silverStepExact"] = _compiledOpsRef["silverStepExact"];
      if (_compiledOpsRef && _compiledOpsRef["dcZ2ToCenti"] !== undefined) DQF["dcZ2ToCenti"] = _compiledOpsRef["dcZ2ToCenti"];
      if (_compiledOpsRef && _compiledOpsRef["stepZ2DcFwdZ"] !== undefined) DQF["stepZ2DcFwdZ"] = _compiledOpsRef["stepZ2DcFwdZ"];
      if (_compiledOpsRef && _compiledOpsRef["stepZ2DcRevZ"] !== undefined) DQF["stepZ2DcRevZ"] = _compiledOpsRef["stepZ2DcRevZ"];
    })();

    return DQF;
  }

  install_prime_kernel._dqfInstallId = "install_prime_kernel";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_prime_kernel);
  }
  if (root && root.DQF) {
    root.DQF.install_prime_kernel = install_prime_kernel;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_prime_kernel: install_prime_kernel };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
