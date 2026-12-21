/* ============================================================================
 * @dqf/vec-expr (src/vec_expr.js) — Brick 3D (Optional Symbolic Compiler)
 * Stack-Based Nested Symbolic Linear-Combination Vector Parser &
 * Exact Z[sqrt(2)] Basis Projector:
 *   - Normalizes Unicode subscripts (U+2080..U+2089) & math operators (−, ×, ·)
 *   - Parses nested (...) and [...] groups with pre- and post-multipliers,
 *     signed +/- integer combinations, and ";"-delimited multi-rail bundles
 *   - Bijective canonical formatter: encode(expr) <-> decode(countsMap)
 *   - Projects symbolic counts onto exact (a, b) registers (53-bit & ZInt)
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfVecExprModule(root) {
  "use strict";

  function install_vec_expr(DQF) {
    var MAX_SAFE_INT = 9007199254740991;

    function normalizeExpr(rawIn) {
      var src = String(rawIn === undefined || rawIn === null ? "" : rawIn);
      var out = [];
      for (var i = 0; i < src.length; i++) {
        var code = src.charCodeAt(i);
        if (code >= 8320 && code <= 8329) {
          out.push(String.fromCharCode(48 + (code - 8320)));
        } else if (code === 8722 || code === 8211 || code === 8212) {
          out.push("-");
        } else if (code === 215) {
          out.push("*");
        } else if (code === 183 || code === 8226) {
          out.push("+");
        } else {
          out.push(src.charAt(i));
        }
      }
      return out.join("").trim();
    }

    function splitRails(rawIn) {
      var norm = normalizeExpr(rawIn);
      if (!norm) return [];
      var parts = norm.split(";");
      var rails = [];
      for (var i = 0; i < parts.length; i++) {
        var t = parts[i].trim();
        if (t) rails.push(t);
      }
      return rails;
    }

    function isDigitCode(c) { return c >= 48 && c <= 57; }
    function isAlphaCode(c) { return (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95; }
    function isIdentBodyCode(c) { return isAlphaCode(c) || isDigitCode(c); }
    function isSpaceCode(c) { return c === 32 || c === 9 || c === 10 || c === 13; }

    function sortedBasisKeysDesc(basisMap) {
      if (!basisMap || typeof basisMap !== "object") return null;
      var keys = Object.keys(basisMap);
      keys.sort(function (x, y) {
        if (y.length !== x.length) return y.length - x.length;
        return x < y ? -1 : (x > y ? 1 : 0);
      });
      return keys;
    }

    function addCountSafe(map, key, delta) {
      if (delta === 0) return;
      var next = (map[key] || 0) + delta;
      if (Math.abs(next) > MAX_SAFE_INT) {
        throw new RangeError("53-bit integer overflow in symbolic vector count for '" + key + "'.");
      }
      if (next === 0) delete map[key];
      else map[key] = next;
    }

    function parseCounts(rawExpr, opts) {
      var cfg = opts || {};
      var allowNegative = Boolean(cfg.allowNegative);
      var basisMap = cfg.basisMap || null;
      var basisKeys = sortedBasisKeysDesc(basisMap);
      var s = normalizeExpr(rawExpr);
      if (!s) {
        if (cfg.allowEmpty) return Object.create(null);
        throw new Error("Empty symbolic vector expression.");
      }
      if (s === "0") return Object.create(null);

      var len = s.length;
      var pos = 0;

      function skipWs() {
        while (pos < len && isSpaceCode(s.charCodeAt(pos))) pos++;
      }

      function readIntAt() {
        var start = pos;
        while (pos < len && isDigitCode(s.charCodeAt(pos))) pos++;
        if (pos === start) return null;
        var val = parseInt(s.slice(start, pos), 10);
        if (!Number.isInteger(val) || val > MAX_SAFE_INT) {
          throw new RangeError("Multiplier exceeds 53-bit safe integer ceiling.");
        }
        return val;
      }

      function matchBasisKeyAt() {
        if (!basisKeys) return null;
        for (var i = 0; i < basisKeys.length; i++) {
          var k = basisKeys[i];
          if (s.slice(pos, pos + k.length) === k) {
            var nextPos = pos + k.length;
            if (nextPos < len) {
              var nc = s.charCodeAt(nextPos);
              // Prevent splitting an identifier token in half unless trailing part is digits or another valid basis key
              if (isAlphaCode(nc)) {
                var tailMatches = false;
                for (var j = 0; j < basisKeys.length; j++) {
                  var kj = basisKeys[j];
                  if (s.slice(nextPos, nextPos + kj.length) === kj) { tailMatches = true; break; }
                }
                if (!tailMatches) continue;
              }
            }
            pos = nextPos;
            return k;
          }
        }
        return null;
      }

      function readSymbolAt() {
        var bk = matchBasisKeyAt();
        if (bk !== null) return bk;
        if (basisMap) {
          var badStart = pos;
          while (pos < len && isIdentBodyCode(s.charCodeAt(pos))) pos++;
          throw new Error("Unknown basis register '" + s.slice(badStart, pos) + "'.");
        }
        if (pos >= len || !isAlphaCode(s.charCodeAt(pos))) return null;
        var start = pos;
        pos++;
        while (pos < len && isIdentBodyCode(s.charCodeAt(pos))) pos++;
        return s.slice(start, pos);
      }

      // Explicit stack frames: { map, sign, leadMult, openChar }
      var stack = [{ map: Object.create(null), sign: 1, leadMult: 1, openChar: "" }];
      var curSign = 1;
      var pendingMult = null;
      var expectOperand = true;

      while (pos < len) {
        skipWs();
        if (pos >= len) break;
        var ch = s.charAt(pos);
        var cc = s.charCodeAt(pos);

        if (ch === "+" || ch === "-") {
          if (pendingMult !== null) {
            throw new Error("Unexpected sign '" + ch + "' after multiplier at index " + pos + ".");
          }
          if (ch === "-") curSign = -curSign;
          pos++;
          expectOperand = true;
          continue;
        }

        if (isDigitCode(cc)) {
          var num = readIntAt();
          skipWs();
          if (pos < len && s.charAt(pos) === "*") {
            pos++;
            skipWs();
          }
          pendingMult = pendingMult === null ? num : (pendingMult * num);
          if (pendingMult > MAX_SAFE_INT) throw new RangeError("Multiplier product exceeds 53-bit ceiling.");
          expectOperand = true;
          continue;
        }

        if (ch === "(" || ch === "[") {
          var gMult = pendingMult === null ? 1 : pendingMult;
          stack.push({
            map: Object.create(null),
            sign: curSign,
            leadMult: gMult,
            openChar: ch
          });
          curSign = 1;
          pendingMult = null;
          expectOperand = true;
          pos++;
          continue;
        }

        if (ch === ")" || ch === "]") {
          if (expectOperand || pendingMult !== null) {
            throw new Error("Trailing operator before '" + ch + "' at index " + pos + ".");
          }
          if (stack.length <= 1) {
            throw new Error("Unmatched closing '" + ch + "' at index " + pos + ".");
          }
          var top = stack.pop();
          var expectedClose = top.openChar === "(" ? ")" : "]";
          if (ch !== expectedClose) {
            throw new Error("Mismatched bracket: opened '" + top.openChar + "' but closed '" + ch + "'.");
          }
          pos++;
          skipWs();
          var postMult = 1;
          if (pos < len && s.charAt(pos) === "*") {
            pos++;
            skipWs();
            var pmStar = readIntAt();
            if (pmStar === null) throw new Error("Expected integer multiplier after '*' at index " + pos + ".");
            postMult = pmStar;
          } else if (pos < len && isDigitCode(s.charCodeAt(pos))) {
            postMult = readIntAt();
          }
          var totalGroupMult = top.sign * top.leadMult * postMult;
          if (Math.abs(totalGroupMult) > MAX_SAFE_INT) {
            throw new RangeError("Group multiplier exceeds 53-bit safe integer ceiling.");
          }
          var parentMap = stack[stack.length - 1].map;
          var gKeys = Object.keys(top.map);
          for (var gi = 0; gi < gKeys.length; gi++) {
            var gk = gKeys[gi];
            var prod = top.map[gk] * totalGroupMult;
            if (Math.abs(prod) > MAX_SAFE_INT) throw new RangeError("53-bit count overflow on '" + gk + "'.");
            addCountSafe(parentMap, gk, prod);
          }
          curSign = 1;
          pendingMult = null;
          expectOperand = false;
          continue;
        }

        if (isAlphaCode(cc)) {
          var sym = readSymbolAt();
          if (!sym) throw new Error("Expected basis register symbol at index " + pos + ".");
          var lead = pendingMult === null ? 1 : pendingMult;
          var trail = 1;
          // Support trailing count when basisMap matched prefix or after '*'
          if (basisMap && pos < len && isDigitCode(s.charCodeAt(pos))) {
            trail = readIntAt();
          } else {
            skipWs();
            if (pos < len && s.charAt(pos) === "*") {
              var savePos = pos;
              pos++;
              skipWs();
              if (pos < len && isDigitCode(s.charCodeAt(pos))) {
                trail = readIntAt();
              } else {
                pos = savePos;
              }
            }
          }
          var netCoeff = curSign * lead * trail;
          if (Math.abs(netCoeff) > MAX_SAFE_INT) {
            throw new RangeError("Term coefficient exceeds 53-bit safe integer ceiling.");
          }
          addCountSafe(stack[stack.length - 1].map, sym, netCoeff);
          curSign = 1;
          pendingMult = null;
          expectOperand = false;
          continue;
        }

        throw new Error("Unexpected character '" + ch + "' in vector expression at index " + pos + ".");
      }

      if (stack.length !== 1) {
        throw new Error("Unclosed '" + stack[stack.length - 1].openChar + "' in vector expression.");
      }
      if (expectOperand || pendingMult !== null) {
        throw new Error("Incomplete trailing operator or multiplier in vector expression.");
      }

      var result = stack[0].map;
      var rKeys = Object.keys(result);
      var clean = {};
      rKeys.sort();
      for (var ri = 0; ri < rKeys.length; ri++) {
        var rk = rKeys[ri];
        var cnt = result[rk];
        if (cnt < 0 && !allowNegative) {
          throw new RangeError("Negative net count (" + cnt + ") for '" + rk + "' (pass allowNegative: true for signed vectors).");
        }
        if (cnt !== 0) clean[rk] = cnt;
      }
      return clean;
    }

    function formatCanonical(countsMap) {
      if (!countsMap || typeof countsMap !== "object") return "0";
      var keys = Object.keys(countsMap).filter(function (k) { return Math.trunc(countsMap[k]) !== 0; });
      if (!keys.length) return "0";
      keys.sort();
      var parts = [];
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = Math.trunc(countsMap[k]);
        var absV = Math.abs(v);
        var mag = absV === 1 ? k : (absV + "*" + k);
        if (i === 0) {
          parts.push(v < 0 ? ("-" + mag) : mag);
        } else {
          parts.push((v < 0 ? "- " : "+ ") + mag);
        }
      }
      return parts.join(" ");
    }

    var z2OpsRef = null;
    var getZintOps = function () { return null; };

    function scaleZ2Pair(pair, coeff) {
      var a = pair[0], b = pair[1];
      var Z = getZintOps();
      if (Z && (typeof a !== "number" || typeof b !== "number")) {
        var cz = Z.from(coeff);
        return [Z.from(a).mul(cz), Z.from(b).mul(cz)];
      }
      var pa = a * coeff, pb = b * coeff;
      if (Math.abs(pa) <= MAX_SAFE_INT && Math.abs(pb) <= MAX_SAFE_INT) return [pa, pb];
      if (Z) {
        var cz2 = Z.from(coeff);
        return [Z.from(a).mul(cz2), Z.from(b).mul(cz2)];
      }
      throw new RangeError("53-bit scaling overflow in vec_expr.evaluateZ2 — attach zint_wasm brick.");
    }

    function addZ2Pairs(p, q) {
      if (z2OpsRef && typeof z2OpsRef.add === "function") return z2OpsRef.add(p, q);
      var sa = p[0] + q[0], sb = p[1] + q[1];
      if (Math.abs(sa) > MAX_SAFE_INT || Math.abs(sb) > MAX_SAFE_INT) {
        throw new RangeError("53-bit sum overflow in vec_expr.evaluateZ2 — attach z2_alu / zint_wasm brick.");
      }
      return [sa, sb];
    }

    function evaluateSingleRailZ2(railExpr, basisMap, opts) {
      if (!basisMap || typeof basisMap !== "object") {
        throw new Error("evaluateZ2 requires a symbol-to-(a, b) basisMap.");
      }
      var cfg = opts || {};
      var counts = parseCounts(railExpr, {
        basisMap: basisMap,
        allowNegative: cfg.allowNegative !== undefined ? Boolean(cfg.allowNegative) : false,
        allowEmpty: Boolean(cfg.allowEmpty)
      });
      var keys = Object.keys(counts);
      var acc = [0, 0];
      var totalAbsWeight = 0;
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var cnt = counts[k];
        var entry = basisMap[k];
        var pair = Array.isArray(entry) ? entry : [entry.a, entry.b];
        acc = addZ2Pairs(acc, scaleZ2Pair(pair, cnt));
        totalAbsWeight += Math.abs(cnt);
      }
      return {
        canonical: formatCanonical(counts),
        counts: counts,
        pair: acc,
        totalAbsWeight: totalAbsWeight
      };
    }

    function evaluateZ2(rawExpr, basisMap, opts) {
      var railsRaw = splitRails(rawExpr);
      if (!railsRaw.length) {
        var singleEmpty = evaluateSingleRailZ2("", basisMap, opts);
        return {
          canonical: singleEmpty.canonical,
          counts: singleEmpty.counts,
          pair: singleEmpty.pair,
          totalAbsWeight: 0,
          rails: []
        };
      }
      var rails = [];
      var sumPair = [0, 0];
      var netCounts = {};
      var totalAbsWeight = 0;
      for (var i = 0; i < railsRaw.length; i++) {
        var r = evaluateSingleRailZ2(railsRaw[i], basisMap, opts);
        rails.push(r);
        sumPair = addZ2Pairs(sumPair, r.pair);
        totalAbsWeight += r.totalAbsWeight;
        var rk = Object.keys(r.counts);
        for (var j = 0; j < rk.length; j++) {
          addCountSafe(netCounts, rk[j], r.counts[rk[j]]);
        }
      }
      return {
        canonical: rails.map(function (x) { return x.canonical; }).join(" ; "),
        counts: netCounts,
        pair: sumPair,
        totalAbsWeight: totalAbsWeight,
        rails: rails
      };
    }

    var vecExprOps = {
      normalizeExpr: normalizeExpr,
      splitRails: splitRails,
      parseCounts: parseCounts,
      formatCanonical: formatCanonical,
      evaluateZ2: evaluateZ2
    };

    function encodeVecExpr(expr) { return parseCounts(expr, { allowNegative: true }); }
    function decodeVecCounts(countsMap) { return formatCanonical(countsMap); }

    DQF.defineBrick({
      id: "dqf.vec_expr",
      requires: ["z2.p0_quadrature"],
      optional: ["zint.uleb128"],
      legacyAlias: "vecExpr",
      doc: {
        summary: "Exact zero-float Z[sqrt(2)] algebraic vector expression parser & canonical serializer.",
        in: "algebraic Z[sqrt(2)] expression string (e.g. '(3,2)*(1,1)^2 + (-1,1)')",
        out: "canonical evaluated Z[sqrt(2)] expression & rail counts",
        guards: [
          "Auto-promote intermediate products exceeding CEIL_SQ53 (94,906,265) to zint.uleb128 when attached; forbid float literals."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        z2OpsRef = ports["z2.p0_quadrature"].ops;
        getZintOps = function () {
          var zp = ports.optional("zint.uleb128");
          return zp ? zp.ops : null;
        };
        return {
          ops: vecExprOps,
          normalizeExpr: normalizeExpr,
          splitRails: splitRails,
          parseCounts: parseCounts,
          formatCanonical: formatCanonical,
          evaluateZ2: evaluateZ2,
          encode: encodeVecExpr,
          decode: decodeVecCounts,
          verify: function () {
            var basis = { R_A: [5, 4], R_B: [21, 14], R_0: [1, 0] };
            var expr1 = "2*[R_A + (R_B)\u2082] \u2212 R_A";
            var ev1 = evaluateZ2(expr1, basis);
            if (ev1.counts.R_A !== 1 || ev1.counts.R_B !== 4) return false;
            if (ev1.pair[0] !== 89 || ev1.pair[1] !== 60) return false;
            var signed = encodeVecExpr("3*(R_A - 2*R_B) - R_0");
            var canon = decodeVecCounts(signed);
            var rt = encodeVecExpr(canon);
            if (rt.R_0 !== -1 || rt.R_A !== 3 || rt.R_B !== -6) return false;
            var multi = evaluateZ2("R_A2R_0 ; R_B", basis);
            if (multi.rails.length !== 2 || multi.pair[0] !== 32 || multi.pair[1] !== 22) return false;
            var caughtNeg = false;
            try {
              parseCounts("R_A - 2*R_A", { basisMap: basis });
            } catch (_) {
              caughtNeg = true;
            }
            return caughtNeg;
          }
        };
      }
    }, install_vec_expr);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_vec_expr);
  }
  if (root.DQF) root.DQF.install_vec_expr = install_vec_expr;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_vec_expr: install_vec_expr };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
