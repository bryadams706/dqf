/* ============================================================================
 * @dqf/l02-tape (src/l02_tape.js) — Brick 3
 * Bijective SISO 4-Quadrant L02 (P0..P7) Syracuse State Machine &
 * S38 Dual-Wedge Mirror Zone-II' Forced-Sign Grammar Verifier.
 * Dual-Engine: 53-bit exact fast path (<= 94,906,265) + ZInt arbitrary-bit path.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfL02TapeModule(root) {
  "use strict";

  function install_l02_tape(DQF) {
    var CEIL_SQ53 = 94906265;
    var zintPortResolver = null;
    function getZInt() {
      var zp = zintPortResolver ? zintPortResolver("zint.uleb128") : null;
      return zp ? zp.ops : null;
    }

    function floorShr1Num(n) {
      var v = Math.trunc(n);
      if ((v & 1) === 0) return Math.trunc(v / 2);
      return Math.trunc((v - 1) / 2);
    }

    // Fast zero-ZInt 53-bit L02 step primitives (used by 53-bit mode & finite preimage tree enumerator)
    function stepFwd53Raw(aIn, bIn) {
      if (Math.abs(aIn) > CEIL_SQ53 || Math.abs(bIn) > CEIL_SQ53) {
        throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 stepFwd53Raw.");
      }
      if (aIn === 0 && bIn === 0) return [7, 0, 0];
      if ((aIn & 1) === 0) return [0, bIn, floorShr1Num(aIn)];
      var aNeg = aIn < 0 ? 1 : 0;
      var bLe0 = bIn <= 0 ? 1 : 0;
      var s = 1 - 2 * (aNeg ^ bLe0);
      var d0 = 1 ^ (bIn & 1);
      var op = 1 + (1 - s) + d0;
      var c = s * bIn - floorShr1Num(aIn);
      var d = floorShr1Num(s * aIn - bIn + 1);
      return [op, c, d];
    }

    function stepRev53Raw(op, c53, d53) {
      if (Math.abs(c53) > CEIL_SQ53 || Math.abs(d53) > CEIL_SQ53) {
        throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 stepRev53Raw.");
      }
      if (op === 0) return [2 * d53, c53];
      if (op >= 1 && op <= 4) {
        var idx = op - 1, s = idx < 2 ? 1 : -1, d0 = idx & 1;
        var u = 2 * c53 - 1, v = 2 * d53 - d0;
        return [u + 2 * v * s, u * s + v];
      }
      if (op === 5) return [3 * c53 + 4 * d53, 2 * c53 + 3 * d53];
      if (op === 6) return [c53 + 2 * d53, c53 + d53];
      if (op === 7) return [0, 0];
      throw new Error("Illegal L02 opcode P" + op);
    }

    function s38ForcedSign53(c, d, d0) {
      var u = 2 * c - 1;
      var v = 2 * d - d0;
      if (v === 0) return 0;
      var uPos = u > 0, vPos = v > 0;
      var au = Math.abs(u), av = Math.abs(v), av2 = 2 * av;
      if (uPos === vPos) {
        if (uPos && au >= av && au < av2) return 1;
        if (!uPos && au > av && au < av2) return 1;
      } else {
        if (!uPos && au >= av && au < av2) return -1;
        if (uPos && au > av && au < av2) return -1;
      }
      return 0;
    }

    function s38ForcedSignZ(cIn, dIn, d0) {
      var Z = getZInt();
      var c = Z.from(cIn), d = Z.from(dIn);
      var u = c.shl(1).sub(Z.Z1);
      var v = d.shl(1).sub(d0 === 1 ? Z.Z1 : Z.Z0);
      if (v.isZero()) return 0;
      var uPos = u.isPos(), vPos = v.isPos();
      var au = u.abs(), av = v.abs(), av2 = av.shl(1);
      if (uPos === vPos) {
        if (uPos && au.ge(av) && au.lt(av2)) return 1;
        if (!uPos && au.gt(av) && au.lt(av2)) return 1;
      } else {
        if (!uPos && au.ge(av) && au.lt(av2)) return -1;
        if (uPos && au.gt(av) && au.lt(av2)) return -1;
      }
      return 0;
    }

    // Single forward step (a, b) -> { op, next: [c, d], note }
    function stepFwd(pair) {
      var aIn = pair[0], bIn = pair[1];
      var Z = getZInt();
      if (!Z && typeof aIn === "number" && typeof bIn === "number") {
        if (Math.abs(aIn) > CEIL_SQ53 || Math.abs(bIn) > CEIL_SQ53) {
          throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 stepFwd — attach zint_wasm brick.");
        }
        if (aIn === 0 && bIn === 0) return { op: 7, next: [0, 0], note: "P7: #@(0,0) Datum Ground" };
        if ((aIn & 1) === 0) {
          return { op: 0, next: [bIn, floorShr1Num(aIn)], note: "P0: /(0,1) -> (b, a>>1)" };
        }
        var aNeg53 = aIn < 0 ? 1 : 0;
        var bLe0_53 = bIn <= 0 ? 1 : 0;
        var s53 = 1 - 2 * (aNeg53 ^ bLe0_53);
        var d0_53 = 1 ^ (bIn & 1);
        var op53 = 1 + (1 - s53) + d0_53;
        var c53 = s53 * bIn - floorShr1Num(aIn);
        var d53 = floorShr1Num(s53 * aIn - bIn + 1);
        return { op: op53, next: [c53, d53], note: "P" + op53 + ": Φ_{" + (s53 > 0 ? "+1" : "-1") + "} (d0=" + d0_53 + ")" };
      }

      if (!Z) throw new RangeError("Non-number input in L02 stepFwd requires zint_wasm brick.");
      var a = Z.from(aIn), b = Z.from(bIn);
      if (a.isZero() && b.isZero()) return { op: 7, next: [Z.Z0, Z.Z0], note: "P7: #@(0,0) Datum Ground" };
      if (!a.isOdd()) {
        return { op: 0, next: [b, a.shr(1)], note: "P0: /(0,1) -> (b, a>>1)" };
      }
      var aNeg = a.isNeg() ? 1 : 0;
      var bLe0 = (b.isNeg() || b.isZero()) ? 1 : 0;
      var sNum = 1 - 2 * (aNeg ^ bLe0);
      var d0 = 1 ^ (b.isOdd() ? 1 : 0);
      var opCode = 1 + (1 - sNum) + d0;
      var sb = sNum < 0 ? b.neg() : b;
      var sa = sNum < 0 ? a.neg() : a;
      var c = sb.sub(a.shr(1));
      var d = sa.sub(b).add(Z.Z1).shr(1);
      return { op: opCode, next: [c, d], note: "P" + opCode + ": Φ_{" + (sNum > 0 ? "+1" : "-1") + "} (d0=" + d0 + ")" };
    }

    // Single reverse step (op, [c, d]) or SISO bundle ({ op, next }) -> { prev: [a, b], s38Ok: boolean }
    function stepRev(op, pair) {
      if (op && typeof op === "object" && pair === undefined) {
        pair = op.next || op.pair;
        op = op.op;
      }
      var Z = getZInt();
      if (!Z && typeof pair[0] === "number" && typeof pair[1] === "number") {
        var c53 = pair[0], d53 = pair[1];
        if (Math.abs(c53) > CEIL_SQ53 || Math.abs(d53) > CEIL_SQ53) {
          throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 stepRev — attach zint_wasm brick.");
        }
        if (op === 0) return { prev: [2 * d53, c53], s38Ok: true };
        if (op >= 1 && op <= 4) {
          var idx53 = op - 1, s53 = idx53 < 2 ? 1 : -1, d0_53 = idx53 & 1;
          var f53 = s38ForcedSign53(c53, d53, d0_53);
          var u53 = 2 * c53 - 1, v53 = 2 * d53 - d0_53;
          return { prev: [u53 + 2 * v53 * s53, u53 * s53 + v53], s38Ok: (f53 === 0 || f53 === s53) };
        }
        if (op === 5) return { prev: [3 * c53 + 4 * d53, 2 * c53 + 3 * d53], s38Ok: true };
        if (op === 6) return { prev: [c53 + 2 * d53, c53 + d53], s38Ok: true };
        if (op === 7) return { prev: [0, 0], s38Ok: true };
        throw new Error("Illegal L02 opcode P" + op);
      }

      if (!Z) throw new RangeError("Non-number input in L02 stepRev requires zint_wasm brick.");
      var c = Z.from(pair[0]), d = Z.from(pair[1]);
      if (op === 0) return { prev: [d.shl(1), c], s38Ok: true };
      if (op >= 1 && op <= 4) {
        var idx = op - 1, sNum = idx < 2 ? 1 : -1, d0 = idx & 1;
        var forced = s38ForcedSignZ(c, d, d0);
        var u = c.shl(1).sub(Z.Z1);
        var v = d.shl(1).sub(d0 === 1 ? Z.Z1 : Z.Z0);
        var prod = Z.mulZ2([u, v], [Z.Z1, Z.fromNum(sNum)]);
        return { prev: prod, s38Ok: (forced === 0 || forced === sNum) };
      }
      if (op === 5) return { prev: Z.mulZ2([c, d], [Z.fromNum(3), Z.Z2]), s38Ok: true };
      if (op === 6) return { prev: Z.mulZ2([c, d], [Z.Z1, Z.Z1]), s38Ok: true };
      if (op === 7) return { prev: [Z.Z0, Z.Z0], s38Ok: true };
      throw new Error("Illegal L02 opcode P" + op);
    }

    function encodeFull(aIn, bIn, recordTrace) {
      var Z = getZInt();
      var use53 = !Z && typeof aIn === "number" && typeof bIn === "number";
      var cur = use53 ? [Math.trunc(aIn), Math.trunc(bIn)] : [Z.from(aIn), Z.from(bIn)];
      if (use53 && (Math.abs(cur[0]) > CEIL_SQ53 || Math.abs(cur[1]) > CEIL_SQ53)) {
        throw new RangeError("53-bit ceiling 94,906,265 exceeded in L02 encode — attach zint_wasm brick.");
      }
      var ops = [];
      var trace = recordTrace ? [] : null;
      var crcV2 = 0, dSnap = 0, lspin = 0;
      var zeroTouches = [];
      var oddCore = null;
      var guard = 0;

      function isZeroPair(p) {
        return use53 ? (p[0] === 0 && p[1] === 0) : (p[0].isZero() && p[1].isZero());
      }
      function isOddFirst(p) {
        return use53 ? ((p[0] & 1) !== 0) : p[0].isOdd();
      }
      function isOneAxisZero(p) {
        if (use53) return (p[0] === 0 || p[1] === 0) && !(p[0] === 0 && p[1] === 0);
        return (p[0].isZero() || p[1].isZero()) && !(p[0].isZero() && p[1].isZero());
      }

      while (!isZeroPair(cur) && guard < 16384) {
        if (!oddCore && isOddFirst(cur)) oddCore = [cur[0], cur[1]];
        guard++;
        var before = cur;
        var st = stepFwd(cur);
        cur = st.next;
        ops.push(st.op);
        if (st.op === 0) crcV2++;
        else if (st.op >= 1 && st.op <= 4) {
          dSnap++;
          if (st.op >= 3) lspin++;
        }
        if (trace && trace.length < 256) {
          trace.push({ step: guard, op: "P" + st.op, before: before, after: cur, note: st.note });
        }
        if (isOneAxisZero(cur) && zeroTouches.length < 4) {
          zeroTouches.push("@(" + cur[0].toString(10) + "," + cur[1].toString(10) + ")");
        }
      }
      ops.push(7);
      if (trace) {
        var zZero = use53 ? [0, 0] : [Z.Z0, Z.Z0];
        trace.push({ step: guard + 1, op: "P7", before: zZero, after: zZero, note: "P7: #@(0,0) Datum Ground" });
      }
      if (!oddCore) oddCore = use53 ? [0, 0] : [Z.Z0, Z.Z0];
      return {
        ops: ops,
        crcV2: crcV2,
        dSnap: dSnap,
        lRad: crcV2 + 2 * dSnap,
        lspin: lspin,
        oddCore: oddCore,
        zeroTouches: zeroTouches,
        reachedZero: isZeroPair(cur),
        trace: trace
      };
    }

    function decodeFull(opsIn) {
      var list = Array.isArray(opsIn) ? opsIn.slice() : opsIn.ops.slice();
      if (list.length > 0 && list[list.length - 1] === 7) list.pop();
      var Z = getZInt();
      var use53 = !Z;
      var cur = use53 ? [0, 0] : [Z.Z0, Z.Z0];
      var s38Violations = 0;
      var unitOps = 0;
      for (var i = list.length - 1; i >= 0; i--) {
        var opCode = list[i];
        if (opCode >= 5) unitOps++;
        var r = stepRev(opCode, cur);
        if (!r.s38Ok) s38Violations++;
        cur = r.prev;
      }
      return {
        a: cur[0],
        b: cur[1],
        pair: cur,
        s38ZoneOk: s38Violations === 0,
        s38Canonical: (s38Violations === 0 && unitOps === 0),
        s38Violations: s38Violations,
        unitOps: unitOps
      };
    }

    function formatCompact(ops) {
      if (!ops || !ops.length) return "[P7]";
      var parts = [], i = 0;
      while (i < ops.length) {
        var op = ops[i], run = 1;
        while (i + run < ops.length && ops[i + run] === op) run++;
        if (run >= 4) {
          parts.push("P" + op + "^" + run);
        } else {
          for (var k = 0; k < run; k++) parts.push("P" + op);
        }
        i += run;
      }
      return "[" + parts.join(", ") + "]";
    }

    function parseText(raw) {
      var s = String(raw || "").trim();
      if (!s) throw new Error("Empty L02 tape input.");
      var tokens = s.replace(/^\[|\]$/g, "").split(/[\s,;]+/).filter(Boolean);
      var ops = [];
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i].replace(/#.*$/, "");
        if (!t) continue;
        var m = /^P?([0-7])(?:\^(\d+))?$/i.exec(t);
        if (!m) throw new Error("Unrecognized L02 opcode token: " + tokens[i]);
        var code = parseInt(m[1], 10);
        var count = m[2] ? parseInt(m[2], 10) : 1;
        if (count < 1 || count > 16384) throw new Error("Opcode repeat count out of bounds: " + count);
        for (var c = 0; c < count; c++) ops.push(code);
      }
      if (!ops.length) throw new Error("No P0..P7 opcodes found.");
      if (ops[ops.length - 1] !== 7) ops.push(7);
      return ops;
    }

    // ---- Inverse L02 Preimage Tree Enumerator & Nearest-Gate Lattice Solver ----
    var _preimageCache = Object.create(null);

    function expandPreimages(targetCrcIn, targetDsnapIn) {
      var targetCrc = Math.trunc(targetCrcIn);
      var targetDsnap = Math.trunc(targetDsnapIn);
      if (targetCrc < 0 || targetDsnap < 0 || targetCrc + targetDsnap > 14) {
        throw new RangeError("L02 preimage tree depth must satisfy 0 <= CRC_v2 + D_snap <= 14.");
      }
      var cacheKey = targetCrc + ":" + targetDsnap;
      if (_preimageCache[cacheKey]) return _preimageCache[cacheKey];

      var states = [[0, 0, 0, 0]];
      var totalSteps = targetCrc + targetDsnap;
      for (var depth = 0; depth < totalSteps; depth++) {
        var nextMap = Object.create(null);
        var nextList = [];
        for (var i = 0; i < states.length; i++) {
          var s = states[i];
          var ca = s[0], cb = s[1], g = s[2], d = s[3];
          if (g < targetCrc) {
            var p0 = stepRev53Raw(0, ca, cb);
            if (p0[0] !== 0 || p0[1] !== 0) {
              var fw0 = stepFwd53Raw(p0[0], p0[1]);
              if (fw0[0] === 0 && fw0[1] === ca && fw0[2] === cb) {
                var k0 = p0[0] + "," + p0[1] + "," + (g + 1) + "," + d;
                if (!nextMap[k0]) { nextMap[k0] = 1; nextList.push([p0[0], p0[1], g + 1, d]); }
              }
            }
          }
          if (d < targetDsnap) {
            for (var op = 1; op <= 4; op++) {
              var px = stepRev53Raw(op, ca, cb);
              var fwx = stepFwd53Raw(px[0], px[1]);
              if (fwx[0] === op && fwx[1] === ca && fwx[2] === cb) {
                var kx = px[0] + "," + px[1] + "," + g + "," + (d + 1);
                if (!nextMap[kx]) { nextMap[kx] = 1; nextList.push([px[0], px[1], g, d + 1]); }
              }
            }
          }
        }
        states = nextList;
      }

      var unique = Object.create(null);
      var all = [];
      for (var j = 0; j < states.length; j++) {
        if (states[j][2] === targetCrc && states[j][3] === targetDsnap) {
          var uk = states[j][0] + "," + states[j][1];
          if (!unique[uk]) { unique[uk] = 1; all.push([states[j][0], states[j][1]]); }
        }
      }

      var orderedCone = [];
      for (var m = 0; m < all.length; m++) {
        if (all[m][0] >= all[m][1] && all[m][1] >= 1) orderedCone.push([all[m][0], all[m][1]]);
      }
      orderedCone.sort(function (x, y) { return x[0] !== y[0] ? (x[0] - y[0]) : (x[1] - y[1]); });

      var evenEven = [];
      var basalWindow = [];
      var basalSet = Object.create(null);
      for (var c = 0; c < orderedCone.length; c++) {
        var pa = orderedCone[c][0], pb = orderedCone[c][1];
        if ((pa & 1) === 0 && (pb & 1) === 0) evenEven.push([pa, pb]);
        if (pa >= 5 && pa <= 39 && pb >= 1 && pb <= 7) {
          basalWindow.push([pa, pb]);
          basalSet[pa + "," + pb] = 1;
        }
      }

      var census = {
        targetCrc: targetCrc,
        targetDsnap: targetDsnap,
        lRad: targetCrc + 2 * targetDsnap,
        all: all,
        orderedCone: orderedCone,
        evenEven: evenEven,
        basalWindow: basalWindow,
        basalSet: basalSet
      };
      _preimageCache[cacheKey] = census;
      return census;
    }

    function rankNearestSubset(a0, b0, pairs, limit) {
      var cap = Math.max(1, Math.trunc(limit || 5));
      var scored = [];
      for (var i = 0; i < pairs.length; i++) {
        var pa = pairs[i][0], pb = pairs[i][1];
        var da = pa - a0, db = pb - b0;
        if (Math.abs(da) > CEIL_SQ53 || Math.abs(db) > CEIL_SQ53 || Math.abs(pa) > CEIL_SQ53 || Math.abs(pb) > CEIL_SQ53) {
          throw new RangeError("53-bit ceiling 94,906,265 exceeded in solveNearestGate.");
        }
        var dist2 = da * da + db * db;
        var norm = pa * pa - 2 * pb * pb;
        scored.push({ a: pa, b: pb, da: da, db: db, dist2: dist2, norm: norm });
      }
      scored.sort(function (x, y) {
        if (x.dist2 !== y.dist2) return x.dist2 - y.dist2;
        var ax = Math.abs(x.norm), ay = Math.abs(y.norm);
        if (ax !== ay) return ax - ay;
        return x.a !== y.a ? (x.a - y.a) : (x.b - y.b);
      });
      return scored.slice(0, cap);
    }

    function solveNearestGate(aIn, bIn, opts) {
      var cfg = opts || {};
      var a0 = Math.trunc(typeof aIn === "number" ? aIn : Number(aIn));
      var b0 = Math.trunc(typeof bIn === "number" ? bIn : Number(bIn));
      if (Math.abs(a0) > CEIL_SQ53 || Math.abs(b0) > CEIL_SQ53) {
        throw new RangeError("53-bit ceiling 94,906,265 exceeded in solveNearestGate.");
      }
      var tCrc = cfg.targetCrc !== undefined ? cfg.targetCrc : 4;
      var tDsnap = cfg.targetDsnap !== undefined ? cfg.targetDsnap : 4;
      var lim = cfg.limit || 5;
      var census = expandPreimages(tCrc, tDsnap);
      return {
        origin: [a0, b0],
        targetGate: [census.targetCrc, census.targetDsnap],
        censusCounts: {
          all: census.all.length,
          orderedCone: census.orderedCone.length,
          evenEven: census.evenEven.length,
          basalWindow: census.basalWindow.length
        },
        nearestAll: rankNearestSubset(a0, b0, census.all, lim),
        nearestOrdered: rankNearestSubset(a0, b0, census.orderedCone, lim),
        nearestEvenEven: rankNearestSubset(a0, b0, census.evenEven, lim),
        nearestBasal: rankNearestSubset(a0, b0, census.basalWindow, lim)
      };
    }

    // ---- Register Collision & Rho=(0,1) Scale-Octave Radar ----
    function toSafe53OrNull(val) {
      if (typeof val === "number") {
        if (!Number.isInteger(val) || Math.abs(val) > CEIL_SQ53) return null;
        return val;
      }
      if (val && typeof val.toString === "function") {
        var s = val.toString(10);
        if (s.length <= 8) {
          var parsed = parseInt(s, 10);
          if (Math.abs(parsed) <= CEIL_SQ53) return parsed;
        }
      }
      return null;
    }

    function pairKeyStr(p) {
      return p[0].toString(10) + "," + p[1].toString(10);
    }

    function computeNormKey(aIn, bIn, a53, b53) {
      if (a53 !== null && b53 !== null) {
        var n53 = a53 * a53 - 2 * b53 * b53;
        return { val: n53, str: String(n53), negStr: n53 === 0 ? "0" : String(-n53), isZero: n53 === 0 };
      }
      var Z = getZInt();
      if (Z) {
        var nz = Z.normZ2([aIn, bIn]);
        return { val: nz, str: nz.toString(10), negStr: nz.neg().toString(10), isZero: nz.isZero() };
      }
      throw new RangeError("53-bit ceiling 94,906,265 exceeded in scanCollisions — attach zint_wasm brick.");
    }

    function formatRhoScaleTag(diffCrc) {
      if (diffCrc === 2) return "(2,0)x Binary Octave";
      if (diffCrc === -2) return "1/2x Binary Half-Octave";
      if (diffCrc === 1) return "(0,1)x Rho Partner";
      if (diffCrc === -1) return "1/(0,1) Rho Partner";
      return "Rho^" + diffCrc + " Core Partner";
    }

    function scanCollisions(pairIn, refBank, opts) {
      var cfg = opts || {};
      var aIn = pairIn[0], bIn = pairIn[1];
      var a53 = toSafe53OrNull(aIn), b53 = toSafe53OrNull(bIn);
      var enc = encodeFull(aIn, bIn, false);
      var originKey = (a53 !== null ? String(a53) : aIn.toString(10)) + "," + (b53 !== null ? String(b53) : bIn.toString(10));
      var coreKey = pairKeyStr(enc.oddCore);
      var coreNonZero = coreKey !== "0,0";
      var normInfo = computeNormKey(aIn, bIn, a53, b53);
      var basalSet = cfg.checkBasal44 === false ? null : expandPreimages(4, 4).basalSet;
      var inBasal = Boolean(basalSet && a53 !== null && b53 !== null && basalSet[a53 + "," + b53]);
      var excludeId = cfg.excludeId !== undefined && cfg.excludeId !== null ? String(cfg.excludeId) : null;

      var list = Array.isArray(refBank) ? refBank : [];
      var hits = [];
      var counts = { iso_twin: 0, rho_octave: 0, norm_conjugate: 0, shared_basal44: 0 };

      for (var i = 0; i < list.length; i++) {
        var ref = list[i];
        if (!ref) continue;
        var refId = String(ref.id !== undefined ? ref.id : ("R" + i));
        if (excludeId !== null && refId === excludeId) continue;
        var ra = ref.a !== undefined ? ref.a : (ref.pair ? ref.pair[0] : 0);
        var rb = ref.b !== undefined ? ref.b : (ref.pair ? ref.pair[1] : 0);
        var ra53 = toSafe53OrNull(ra), rb53 = toSafe53OrNull(rb);
        var refKey = (ra53 !== null ? String(ra53) : ra.toString(10)) + "," + (rb53 !== null ? String(rb53) : rb.toString(10));
        var rEnc = encodeFull(ra, rb, false);
        var rNorm = computeNormKey(ra, rb, ra53, rb53);
        var isExact = (originKey === refKey);

        if (isExact) {
          counts.iso_twin++;
          hits.push({
            kind: "iso_twin",
            id: refId,
            label: ref.label || refId,
            pair: [ra, rb],
            crcV2: rEnc.crcV2,
            dSnap: rEnc.dSnap,
            diffCrc: 0,
            norm: rNorm.val,
            tag: "Exact Register Twin"
          });
          continue;
        }

        if (coreNonZero && pairKeyStr(rEnc.oddCore) === coreKey) {
          var diff = enc.crcV2 - rEnc.crcV2;
          counts.rho_octave++;
          hits.push({
            kind: "rho_octave",
            id: refId,
            label: ref.label || refId,
            pair: [ra, rb],
            crcV2: rEnc.crcV2,
            dSnap: rEnc.dSnap,
            diffCrc: diff,
            norm: rNorm.val,
            tag: formatRhoScaleTag(diff)
          });
        }

        if (!normInfo.isZero && rNorm.str === normInfo.negStr) {
          counts.norm_conjugate++;
          hits.push({
            kind: "norm_conjugate",
            id: refId,
            label: ref.label || refId,
            pair: [ra, rb],
            crcV2: rEnc.crcV2,
            dSnap: rEnc.dSnap,
            diffCrc: enc.crcV2 - rEnc.crcV2,
            norm: rNorm.val,
            tag: "Opposite-Sign Norm Conjugate"
          });
        }

        if (inBasal && ra53 !== null && rb53 !== null && basalSet[ra53 + "," + rb53]) {
          counts.shared_basal44++;
          hits.push({
            kind: "shared_basal44",
            id: refId,
            label: ref.label || refId,
            pair: [ra, rb],
            crcV2: rEnc.crcV2,
            dSnap: rEnc.dSnap,
            diffCrc: enc.crcV2 - rEnc.crcV2,
            norm: rNorm.val,
            tag: "Shared Basal (4,4) Stencil"
          });
        }
      }

      return {
        origin: [aIn, bIn],
        crcV2: enc.crcV2,
        dSnap: enc.dSnap,
        oddCore: enc.oddCore,
        norm: normInfo.val,
        isBasal44: inBasal,
        counts: counts,
        hits: hits
      };
    }

    // Bijective SISO Contract via DQF.defineBrick: encode([a, b]) -> opsArray, decode(opsArray) -> [a, b]
    function isBasal44Fn(a, b) {
      return Boolean(expandPreimages(4, 4).basalSet[Math.trunc(a) + "," + Math.trunc(b)]);
    }
    function s38ForcedSignFn(c, d, d0) {
      return getZInt() ? s38ForcedSignZ(c, d, d0) : s38ForcedSign53(c, d, d0);
    }

    DQF.defineBrick({
      id: "dqf.l02_tape",
      requires: [],
      optional: ["zint.uleb128"],
      legacyAlias: "l02",
      doc: {
        summary: "Bidirectional L02 (P0..P7) Syracuse contraction codec & S38 division-free preimage stepper.",
        in: "[a, b] coordinate in Z[sqrt(2)]",
        out: "number[] P0..P7 opcode tape to #@(0,0) (decode replays exact [a, b] from origin)",
        guards: [
          "Use floor-by-2 arithmetic across all 4 quadrants (never Math.trunc(x/2) on negative odd values) and preserve S38 Zone-II' bijection."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        zintPortResolver = ports.optional;
        return {
          stepFwd: stepFwd,
          stepRev: stepRev,
          encodeFull: encodeFull,
          decodeFull: decodeFull,
          encode: function (pair) { return encodeFull(pair[0], pair[1], false).ops; },
          decode: function (ops) { return decodeFull(ops).pair; },
          format: formatCompact,
          parse: parseText,
          expandPreimages: expandPreimages,
          solveNearestGate: solveNearestGate,
          scanCollisions: scanCollisions,
          isBasal44: isBasal44Fn,
          s38ForcedSign: s38ForcedSignFn,
          ops: {
            encodeFull: encodeFull,
            decodeFull: decodeFull,
            format: formatCompact,
            parse: parseText,
            expandPreimages: expandPreimages,
            solveNearestGate: solveNearestGate,
            scanCollisions: scanCollisions,
            isBasal44: isBasal44Fn,
            s38ForcedSign: s38ForcedSignFn
          },
          verify: function () {
            var s08 = encodeFull(17, 4, false);
            if (s08.ops.join(",") !== "2,0,4,2,3,7" || s08.crcV2 !== 1 || s08.dSnap !== 4) return false;
            var s09 = encodeFull(255, 127, false);
            if (s09.crcV2 !== 13 || s09.dSnap !== 2) return false;
            var s10 = encodeFull(4161, 520, false);
            if (s10.crcV2 !== 8 || s10.dSnap !== 9) return false;
            var c44 = expandPreimages(4, 4);
            if (c44.all.length !== 2762 || c44.orderedCone.length !== 351 || c44.evenEven.length !== 94 || c44.basalWindow.length !== 31) return false;
            var b0 = c44.basalWindow[0], b1 = c44.basalWindow[1];
            var radar = scanCollisions([14, 10], [
              { id: "R_ISO", a: 14, b: 10 },
              { id: "R_CORE", a: 7, b: 5 },
              { id: "R_RHO", a: 10, b: 7 },
              { id: "R_CONJ", a: 2, b: 0 }
            ]);
            if (radar.counts.iso_twin !== 1 || radar.counts.rho_octave !== 2 || radar.counts.norm_conjugate !== 1) return false;
            var bRadar = scanCollisions(b0, [{ id: "R_BASAL", a: b1[0], b: b1[1] }]);
            if (bRadar.counts.shared_basal44 !== 1) return false;
            var quads = [[-14, 12], [38, -25], [-38, 25], [-17, -4], [0, -9], [-15, 0], [-99, 70], [-1, 1], [-7, 5]];
            var Z = getZInt();
            for (var i = 0; i < quads.length; i++) {
              var qa = quads[i][0], qb = quads[i][1];
              var enc = encodeFull(qa, qb, false);
              var dec = decodeFull(enc.ops);
              var okEq = Z ? (dec.a.eq(qa) && dec.b.eq(qb)) : (dec.a === qa && dec.b === qb);
              if (!enc.reachedZero || !okEq || !dec.s38Canonical) return false;
            }
            return true;
          }
        };
      }
    }, install_l02_tape);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_l02_tape);
  }
  if (root.DQF) root.DQF.install_l02_tape = install_l02_tape;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_l02_tape: install_l02_tape };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
