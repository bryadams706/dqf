/* ============================================================================
 * @dqf/z2-alu (src/z2_alu.js) — Brick 0
 * Exact 53-Bit Quadratic-Integer Register ALU over Z[sqrt(2)] ((a, b) = a + b*sqrt(2)).
 * Features:
 *   - Hard 53-Bit Square Ceiling Interlock: CEIL_SQ53 = 94,906,265 (94,906,265^2 <= 2^53 - 1)
 *   - Zero-Alloc Scalar & Int32Array Fast Pins for 10M+ Tick Hot Loops
 *   - Overflow-Proof 3-Limb (15-bit radix 32,768) Exact Norm-Sign Comparator cmpZ2
 *   - Exact 4-Tap Telescoping Partition of Unity ([5858, 2426, 1005, 711] == 10,000 bps)
 *   - Auto-Promotion Interlock to Brick 1 (DQF.zint) when |a| or |b| > CEIL_SQ53
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfZ2AluModule(root) {
  "use strict";

  function install_z2_alu(DQF) {
    var CEIL_SQ53 = 94906265;           // floor(sqrt(2^53 - 1)) — exact bound for a^2 <= 2^53 - 1
    var CEIL_B_NORM53 = 67108863;       // floor(sqrt((2^53 - 1) / 2)) = 2^26 - 1 — exact bound for 2*b^2 <= 2^53 - 1
    var CEIL_MUL53 = 54794158;          // floor(sqrt((2^53 - 1) / 3)) — uniform bound for |a*c| + 2*|b*d| <= 2^53 - 1
    var HALF_SAFE_INT53 = 4503599627370495; // floor((2^53 - 1) / 2) = 2^52 - 1 — exact bound for 2*(b*d) <= 2^53 - 1
    var MAX_SAFE_INT = 9007199254740991; // 2^53 - 1
    var CHUNK15 = 32768;                // 2^15 for 3-limb overflow-proof 53-bit squaring

    function cleanZero(x) { return x === 0 ? 0 : x; }

    function fitsSq53(a, b) {
      return (
        typeof a === "number" && typeof b === "number" &&
        Number.isInteger(a) && Number.isInteger(b) &&
        a >= -CEIL_SQ53 && a <= CEIL_SQ53 &&
        b >= -CEIL_SQ53 && b <= CEIL_SQ53
      );
    }

    function guardSq53(a, b) {
      if (!fitsSq53(a, b)) {
        throw new RangeError("53-bit square ceiling 94,906,265 exceeded (" + a + ", " + b + ") — attach zint_wasm brick.");
      }
    }

    function fitsNorm53(a, b) {
      return (
        typeof a === "number" && typeof b === "number" &&
        Number.isInteger(a) && Number.isInteger(b) &&
        a >= -CEIL_SQ53 && a <= CEIL_SQ53 &&
        b >= -CEIL_B_NORM53 && b <= CEIL_B_NORM53
      );
    }

    function guardNorm53(a, b) {
      if (!fitsNorm53(a, b)) {
        throw new RangeError(
          "53-bit norm ceiling exceeded (" + a + ", " + b + "): require |a| <= 94,906,265 and |b| <= 67,108,863 so 2*b^2 <= 2^53 - 1 — attach zint_wasm brick."
        );
      }
    }

    function fitsMul53(a, b, c, d) {
      if (!fitsSq53(a, b) || !fitsSq53(c, d)) return false;
      var bd = b * d;
      if (Math.abs(bd) > HALF_SAFE_INT53) return false;
      var ac = a * c;
      var twoBd = 2 * bd;
      if ((ac > 0 && twoBd > 0) || (ac < 0 && twoBd < 0)) {
        if (Math.abs(ac) > MAX_SAFE_INT - Math.abs(twoBd)) return false;
      }
      var ad = a * d;
      var bc = b * c;
      if ((ad > 0 && bc > 0) || (ad < 0 && bc < 0)) {
        if (Math.abs(ad) > MAX_SAFE_INT - Math.abs(bc)) return false;
      }
      return true;
    }

    function guardMul53(a, b, c, d) {
      if (!fitsMul53(a, b, c, d)) {
        throw new RangeError(
          "53-bit Z[sqrt(2)] product ceiling exceeded ((" + a + ", " + b + ") * (" + c + ", " + d + ")) — attach zint_wasm brick."
        );
      }
    }

    // ---- Zero-Allocation Scalar & Flat Int32Array Fast Pins (0 GC Pressure) ----
    function mulA(a, b, c, d) {
      guardMul53(a, b, c, d);
      return cleanZero(a * c + 2 * b * d);
    }
    function mulB(a, b, c, d) {
      guardMul53(a, b, c, d);
      return cleanZero(a * d + b * c);
    }
    function norm53(a, b) {
      guardNorm53(a, b);
      return cleanZero(a * a - 2 * (b * b));
    }

    function addInto(buf, off, a, b, c, d) {
      buf[off] = (a + c) | 0;
      buf[off + 1] = (b + d) | 0;
    }
    function subInto(buf, off, a, b, c, d) {
      buf[off] = (a - c) | 0;
      buf[off + 1] = (b - d) | 0;
    }
    function mulInto(buf, off, a, b, c, d) {
      buf[off] = (Math.imul(a, c) + (Math.imul(b, d) << 1)) | 0;
      buf[off + 1] = (Math.imul(a, d) + Math.imul(b, c)) | 0;
    }
    function p0Into(buf, off, aEven, b) {
      buf[off] = b | 0;
      buf[off + 1] = aEven >> 1;
    }
    function p0InvInto(buf, off, a, b) {
      buf[off] = (b << 1) | 0;
      buf[off + 1] = a | 0;
    }

    // ---- Pair Algebra with Automatic Promotion to Brick 1 (zint.uleb128) above CEIL_SQ53 ----
    var zintPortResolver = null;
    function getZInt() {
      var zp = zintPortResolver ? zintPortResolver("zint.uleb128") : null;
      return zp ? zp.ops : null;
    }

    function isZIntObj(x) {
      return Boolean(x && typeof x === "object" && x.d instanceof Uint32Array);
    }

    function add(p, q) {
      var a = p[0], b = p[1], c = q[0], d = q[1];
      if (!isZIntObj(a) && !isZIntObj(b) && !isZIntObj(c) && !isZIntObj(d)) {
        var sa = a + c, sb = b + d;
        if (Math.abs(sa) <= MAX_SAFE_INT && Math.abs(sb) <= MAX_SAFE_INT) return [sa, sb];
      }
      var Z = getZInt();
      if (Z) return [Z.from(a).add(Z.from(c)), Z.from(b).add(Z.from(d))];
      throw new RangeError("53-bit addition overflow — attach zint_wasm brick.");
    }

    function sub(p, q) {
      var a = p[0], b = p[1], c = q[0], d = q[1];
      if (!isZIntObj(a) && !isZIntObj(b) && !isZIntObj(c) && !isZIntObj(d)) {
        var da = a - c, db = b - d;
        if (Math.abs(da) <= MAX_SAFE_INT && Math.abs(db) <= MAX_SAFE_INT) return [da, db];
      }
      var Z = getZInt();
      if (Z) return [Z.from(a).sub(Z.from(c)), Z.from(b).sub(Z.from(d))];
      throw new RangeError("53-bit subtraction overflow — attach zint_wasm brick.");
    }

    function conj(p) {
      var a = p[0], b = p[1];
      if (isZIntObj(b)) return [a, b.neg()];
      return [a, b === 0 ? 0 : -b];
    }

    function mul(p, q) {
      var a = p[0], b = p[1], c = q[0], d = q[1];
      if (fitsMul53(a, b, c, d)) {
        return [cleanZero(a * c + 2 * b * d), cleanZero(a * d + b * c)];
      }
      var Z = getZInt();
      if (Z) return Z.mulZ2(p, q);
      guardMul53(a, b, c, d);
      return [0, 0];
    }

    function norm(p) {
      var a = p[0], b = p[1];
      if (fitsNorm53(a, b)) return cleanZero(a * a - 2 * (b * b));
      var Z = getZInt();
      if (Z) return Z.normZ2(p);
      guardNorm53(a, b);
      return 0;
    }

    function p0Step(p) {
      var a = p[0], b = p[1];
      if (isZIntObj(a) || isZIntObj(b)) {
        var Z = getZInt();
        var az = Z.from(a), bz = Z.from(b);
        if (az.isOdd()) throw new Error("p0Step requires even a.");
        return [bz, az.shr(1)];
      }
      if ((a & 1) !== 0) throw new Error("p0Step requires even a.");
      return [b, Math.trunc((a - (a < 0 ? (a & 1) : 0)) / 2)];
    }

    function p0InvStep(p) {
      var a = p[0], b = p[1];
      if (isZIntObj(a) || isZIntObj(b)) {
        var Z = getZInt();
        return [Z.from(b).shl(1), Z.from(a)];
      }
      var twoB = 2 * b;
      if (Math.abs(twoB) > MAX_SAFE_INT) {
        var Z2 = getZInt();
        if (Z2) return [Z2.from(b).shl(1), Z2.from(a)];
        throw new RangeError("53-bit p0InvStep overflow — attach zint_wasm brick.");
      }
      return [twoB, a];
    }

    // ---- Overflow-Proof 3-Limb (15-Bit Radix 32,768) Norm-Sign Comparator ----
    // Compares (a, b) vs (c, d) in Z[sqrt(2)] for ANY safe 53-bit integers (or ZInt pairs!)
    var _sqA = new Int32Array(8), _sqB = new Int32Array(8);
    function sqr53To15Limbs(magIn, shlOne, out) {
      var m = magIn;
      var x0 = m % CHUNK15; m = Math.trunc(m / CHUNK15);
      var x1 = m % CHUNK15; m = Math.trunc(m / CHUNK15);
      var x2 = m % CHUNK15;
      var x3 = Math.trunc(m / CHUNK15); // up to 8 bits for 53-bit integers
      var mulK = shlOne ? 2 : 1;
      var c0 = mulK * x0 * x0;
      var c1 = mulK * (2 * x0 * x1);
      var c2 = mulK * (2 * x0 * x2 + x1 * x1);
      var c3 = mulK * (2 * x0 * x3 + 2 * x1 * x2);
      var c4 = mulK * (2 * x1 * x3 + x2 * x2);
      var c5 = mulK * (2 * x2 * x3);
      var c6 = mulK * (x3 * x3);
      var raw = [c0, c1, c2, c3, c4, c5, c6, 0];
      var carry = 0;
      for (var i = 0; i < 8; i++) {
        var v = raw[i] + carry;
        out[i] = v % CHUNK15;
        carry = Math.trunc(v / CHUNK15);
      }
    }

    function cmpZ2(a, b, c, d) {
      if (isZIntObj(a) || isZIntObj(b) || isZIntObj(c) || isZIntObj(d)) {
        var Z = getZInt();
        var daZ = Z.from(a).sub(Z.from(c)), dbZ = Z.from(b).sub(Z.from(d));
        if (daZ.isZero() && dbZ.isZero()) return 0;
        if (!daZ.isNeg() && !dbZ.isNeg()) return 1;
        if (!daZ.isPos() && !dbZ.isPos()) return -1;
        var nZ = daZ.sqr().sub(dbZ.sqr().shl(1));
        if (nZ.isZero()) return 0;
        return daZ.isPos() ? (nZ.isPos() ? 1 : -1) : (nZ.isNeg() ? 1 : -1);
      }
      var da = a - c, db = b - d;
      if (da === 0 && db === 0) return 0;
      if (da >= 0 && db >= 0) return 1;
      if (da <= 0 && db <= 0) return -1;
      if (Math.abs(da) <= 67108863 && Math.abs(db) <= 67108863) {
        var nFast = da * da - 2 * db * db;
        if (nFast === 0) return 0;
        return da > 0 ? (nFast > 0 ? 1 : -1) : (nFast < 0 ? 1 : -1);
      }
      if (Math.abs(da) <= MAX_SAFE_INT && Math.abs(db) <= MAX_SAFE_INT) {
        sqr53To15Limbs(Math.abs(da), false, _sqA);
        sqr53To15Limbs(Math.abs(db), true, _sqB);
        var sgnNorm = 0;
        for (var k = 7; k >= 0; k--) {
          if (_sqA[k] !== _sqB[k]) { sgnNorm = _sqA[k] > _sqB[k] ? 1 : -1; break; }
        }
        if (sgnNorm === 0) return 0;
        return da > 0 ? sgnNorm : -sgnNorm;
      }
      var ZHi = getZInt();
      if (ZHi) return cmpZ2(ZHi.from(a), ZHi.from(b), ZHi.from(c), ZHi.from(d));
      throw new RangeError("cmpZ2 difference exceeds 53-bit integer range — attach zint_wasm brick.");
    }

    // ---- Hardware Bitwise Shift-Subtract Integer Square Root & Silver-Step ----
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

    function silverStepExact(span) {
      var sp = Math.max(0, Math.trunc(span));
      if (sp === 0) return 0;
      if (sp > 33554431) throw new RangeError("silverStepExact span > 33,554,431 exceeds 53-bit 8*span^2 bound.");
      var x = isqrt53(8 * sp * sp);
      return ((x + 1) >> 1) - sp;
    }

    function ratioBps(num, den) {
      var dRaw = Math.trunc(den);
      if (dRaw === 0) return 0;
      var nRaw = Math.trunc(num);
      if (nRaw === 0) return 0;
      var sgn = (nRaw < 0) !== (dRaw < 0) ? -1 : 1;
      var aN = Math.abs(nRaw), aD = Math.abs(dRaw);
      if (aN <= 900719925474 && aD <= MAX_SAFE_INT) {
        var halfD = Math.trunc(aD / 2);
        var prod = aN * 10000;
        if (prod <= MAX_SAFE_INT - halfD) {
          return cleanZero(sgn * Math.trunc((prod + halfD) / aD));
        }
      }
      var Z = getZInt();
      if (Z) {
        var zQ = Z.from(aN).mulSmall(10000).add(Z.from(aD).shr(1)).div(Z.from(aD));
        return cleanZero(sgn * zQ.toNumber());
      }
      throw new RangeError("ratioBps exceeded 53-bit integer product ceiling — attach zint_wasm brick.");
    }

    // Exact 4-Tap Telescoping Partition of Unity: (1,0) == (2,-1)\ + (-4,3)? + (10,-7)? + (-7,5)%
    // Basis-point taps [5858, 2426, 1005, 711] reconciled so sum == totalUnits with 0 drift!
    var UNITY_4TAPS = [
      { id: "tap0", label: "Primary (2,-1)", z2: [2, -1], bps: 5858 },
      { id: "tap1", label: "Buffer (-4,3)", z2: [-4, 3], bps: 2426 },
      { id: "tap2", label: "Modulator (10,-7)", z2: [10, -7], bps: 1005 },
      { id: "tap3", label: "Kernel (-7,5)", z2: [-7, 5], bps: 711 }
    ];

    function splitUnity4Tap(totalUnits) {
      var tot = Math.trunc(totalUnits);
      var t0 = Math.trunc((tot * 5858) / 10000);
      var t1 = Math.trunc((tot * 2426) / 10000);
      var t2 = Math.trunc((tot * 1005) / 10000);
      var t3 = tot - (t0 + t1 + t2);
      return [t0, t1, t2, t3];
    }

    function allocateUnity4Tap(totalUnits, optRoles) {
      var tot = Math.trunc(totalUnits);
      var half = tot >= 0 ? 5000 : -5000;
      var roles = Array.isArray(optRoles) ? optRoles : null;
      var used = 0;
      var taps = [];
      for (var i = 0; i < 4; i++) {
        var meta = UNITY_4TAPS[i];
        var units = (i < 3) ? Math.trunc((tot * meta.bps + half) / 10000) : (tot - used);
        if (i < 3) used += units;
        taps.push({
          id: meta.id,
          label: meta.label,
          role: (roles && roles[i] !== undefined) ? String(roles[i]) : meta.label,
          z2: [meta.z2[0], meta.z2[1]],
          bps: meta.bps,
          units: units
        });
      }
      return {
        totalUnits: tot,
        residue: tot - (taps[0].units + taps[1].units + taps[2].units + taps[3].units),
        taps: taps
      };
    }

    // ---- Bijective SISO Brick Registration via DQF.defineBrick (P0 & Pell Unit P6) ----
    var z2Ops = {
      CEIL_SQ53: CEIL_SQ53,
      CEIL_B_NORM53: CEIL_B_NORM53,
      CEIL_MUL53: CEIL_MUL53,
      MAX_SAFE_INT: MAX_SAFE_INT,
      fitsSq53: fitsSq53,
      guardSq53: guardSq53,
      fitsNorm53: fitsNorm53,
      guardNorm53: guardNorm53,
      fitsMul53: fitsMul53,
      guardMul53: guardMul53,
      mulA: mulA,
      mulB: mulB,
      norm53: norm53,
      addInto: addInto,
      subInto: subInto,
      mulInto: mulInto,
      p0Into: p0Into,
      p0InvInto: p0InvInto,
      add: add,
      sub: sub,
      mul: mul,
      conj: conj,
      norm: norm,
      p0Step: p0Step,
      p0InvStep: p0InvStep,
      cmpZ2: cmpZ2,
      isqrt53: isqrt53,
      silverStepExact: silverStepExact,
      ratioBps: ratioBps,
      UNITY_4TAPS: UNITY_4TAPS,
      splitUnity4Tap: splitUnity4Tap,
      allocateUnity4Tap: allocateUnity4Tap
    };

    var p0Brick = DQF.defineBrick({
      id: "z2.p0_quadrature",
      requires: [],
      optional: ["zint.uleb128"],
      doc: {
        summary: "Exact Z[sqrt(2)] quadratic-integer ALU, P0 wire-swap codec, cmpZ2 & L01 4-tap unity splitter.",
        in: "[2*k, b] even-a integer pair in Z[sqrt(2)]",
        out: "[b, k] P0 /(0,1) reduced pair (decode -> *(0,1) [2*b, a])",
        guards: [
          "Enforce all three 53-bit sub-ceilings: |a| <= 94,906,265 (a^2), |b| <= 67,108,863 (2*b^2 in norm53), and |b*d| <= 2^52-1 (2*b*d in mul, uniform <= 54,794,158) before auto-promoting via zint.uleb128 (CLASS-10).",
          "Sanitize -0 via cleanZero and use floorDiv253 (never 32-bit >> 1 on >31-bit coordinates).",
          "Preserve L01 4-tap unity conservation: [5858, 2426, 1005, 711] sums to 10,000 bps with 0 residue."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        zintPortResolver = ports.optional;
        return {
          encode: p0Step,
          decode: p0InvStep,
          ops: z2Ops,
          verify: function () {
            var r = p0InvStep(p0Step([38, -25]));
            if (r[0] !== 38 || r[1] !== -25) return false;
            var s = add(add([2, -1], [-4, 3]), add([10, -7], [-7, 5]));
            if (s[0] !== 1 || s[1] !== 0) return false;
            var bps = splitUnity4Tap(10000);
            if (bps[0] + bps[1] + bps[2] + bps[3] !== 10000) return false;
            var alloc = allocateUnity4Tap(1000);
            if (alloc.residue !== 0 || alloc.taps[0].units !== 586 || alloc.taps[1].units !== 243 || alloc.taps[2].units !== 101 || alloc.taps[3].units !== 70) return false;
            if (cmpZ2(94906265, 0, 0, 67108864) !== -1) return false;
            if (cmpZ2(94906265, 0, 0, 67108863) !== 1) return false;
            if (!fitsNorm53(94906265, 67108863) || fitsNorm53(1, 67108864)) return false;
            if (!fitsMul53(54794158, 54794158, 54794158, 54794158)) return false;
            if (fitsMul53(80000000, 80000000, 80000000, -60000000)) return false;
            var threwNormB = false;
            try { norm53(1, 67108865); } catch (e) { threwNormB = (e && e.name === "RangeError"); }
            if (!threwNormB) return false;
            if (silverStepExact(10000) !== 4142) return false;
            if (ratioBps(1500000000, 3000000000) !== 5000 || ratioBps(-1, 3) !== -3333) return false;
            return true;
          }
        };
      }
    }, install_z2_alu);

    var pellBrick = DQF.defineBrick({
      id: "z2.p6_pell_unit",
      requires: ["z2.p0_quadrature"],
      doc: {
        summary: "Bijective fundamental Pell / silver-unit Z[sqrt(2)] multiplier (*(-1,1) <-> *(1,1)).",
        in: "[a, b] integer pair in Z[sqrt(2)]",
        out: "[2*b - a, a - b] inverse unit product (decode -> [a + 2*b, a + b])",
        guards: [
          "Exact norm-inverting Pell unit N(-1,1) === -1: decode(encode([a,b])) === [a,b] with 0 drift."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          encode: function (p) { return mul(p, [-1, 1]); },
          decode: function (p) { return mul(p, [1, 1]); },
          verify: function () {
            var fwd = mul([17, 12], [-1, 1]);
            var rev = mul(fwd, [1, 1]);
            return fwd[0] === 7 && fwd[1] === 5 && rev[0] === 17 && rev[1] === 12;
          }
        };
      }
    }, install_z2_alu);

    z2Ops.p0Brick = p0Brick;
    z2Ops.pellBrick = pellBrick;
    DQF.setLegacyAlias("z2", z2Ops);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_z2_alu);
  }
  if (root.DQF) root.DQF.install_z2_alu = install_z2_alu;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_z2_alu: install_z2_alu };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
