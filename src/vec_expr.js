/* @dqf-generated-from src/dqf/vec_expr.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/vec_expr.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/vec_expr.cart.dqf
 * Bricks (1): dqf.vec_expr
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_vec_expr(DQF) {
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
        id: "dqf.vec_expr",
        kind: "codec",
        requires: ["z2.p0_quadrature"],
        optional: ["zint.uleb128"],
        legacyAlias: "vecExpr",
        pins: { in: "vec_expr_str", out: "z2_pair" },
        doc: {
          summary: "Exact zero-float Z[sqrt(2)] algebraic vector expression parser & canonical serializer.",
          in: "algebraic Z[sqrt(2)] expression string (e.g. '(3,2)*(1,1)^2 + (-1,1)')",
          out: "canonical evaluated Z[sqrt(2)] expression & rail counts",
          rosettaRef: ["KERNEL", "L01", "L10"],
          guards: ["Auto-promote intermediate products exceeding CEIL_SQ53 (94,906,265) to zint.uleb128 when attached; forbid float literals."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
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
          var MAX_SAFE_INT = 9007199254740991;
          function normalizeExpr(rawIn) {
            /* @dqf:L35 [= MESH] */
            var src = String((((rawIn === undefined) || (rawIn === null)) ? "" : rawIn));
            var out = [];
            for (var i = 0; i < src.length; i++) {
              var code = src.charCodeAt(i);
              if (((code >= 8320) && (code <= 8329))) {
                out.push(String.fromCharCode((48 + (code - 8320))));
              } else if ((((code === 8722) || (code === 8211)) || (code === 8212))) {
                out.push("-");
              } else if ((code === 215)) {
                out.push("*");
              } else if (((code === 183) || (code === 8226))) {
                out.push("+");
              } else {
                out.push(src.charAt(i));
              }
            }
            return out.join("").trim();
          }
          function splitRails(rawIn) {
            /* @dqf:L57 [= MESH] */
            var norm = normalizeExpr(rawIn);
            if ((!norm)) {
              return [];
            }
            var parts = norm.split(";");
            var rails = [];
            for (var i = 0; i < parts.length; i++) {
              var t = parts[i].trim();
              if (t) {
                rails.push(t);
              }
            }
            return rails;
          }
          function isDigitCode(c) {
            /* @dqf:L75 [= MESH] */
            return ((c >= 48) && (c <= 57));
          }
          function isAlphaCode(c) {
            /* @dqf:L81 [= MESH] */
            return ((((c >= 65) && (c <= 90)) || ((c >= 97) && (c <= 122))) || (c === 95));
          }
          function isIdentBodyCode(c) {
            /* @dqf:L87 [= MESH] */
            return (isAlphaCode(c) || isDigitCode(c));
          }
          function isSpaceCode(c) {
            /* @dqf:L93 [= MESH] */
            return ((((c === 32) || (c === 9)) || (c === 10)) || (c === 13));
          }
          function sortedBasisKeysDesc(basisMap) {
            /* @dqf:L99 [= MESH] */
            if (((!basisMap) || ((typeof (basisMap)) !== "object"))) {
              return null;
            }
            var keys = Object.keys(basisMap);
            for (var i = 1; i < keys.length; i++) {
              var cur = keys[i];
              var j = (i - 1);
              var _wbCap_1 = 4096, _wbCnt_1 = 0;
              while (((j >= 0) && ((keys[j].length < cur.length) || ((keys[j].length === cur.length) && (keys[j] > cur))))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.vec_expr: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                keys[(j + 1)] = keys[j];
                j = (j - 1);
              }
              keys[(j + 1)] = cur;
            }
            return keys;
          }
          function sortKeysAsc(keys) {
            /* @dqf:L118 [= MESH] */
            for (var i = 1; i < keys.length; i++) {
              var cur = keys[i];
              var j = (i - 1);
              var _wbCap_2 = 4096, _wbCnt_2 = 0;
              while (((j >= 0) && (keys[j] > cur))) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.vec_expr: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                keys[(j + 1)] = keys[j];
                j = (j - 1);
              }
              keys[(j + 1)] = cur;
            }
            return keys;
          }
          function addCountSafe(map, key, delta) {
            /* @dqf:L133 [= MESH] */
            if ((delta === 0)) {
              return;
            }
            var next = ((map[key] || 0) + delta);
            if ((Math.abs(next) > MAX_SAFE_INT)) {
              throw new RangeError((("53-bit integer overflow in symbolic vector count for '" + key) + "'."));
            }
            if ((next === 0)) {
              (delete (map)[key]);
            } else {
              map[key] = cleanZero(next);
            }
          }
          function skipWsCursor(st) {
            /* @dqf:L150 [= MESH] */
            var _wbCap_3 = 65536, _wbCnt_3 = 0;
            while (((st.pos < st.len) && isSpaceCode(st.s.charCodeAt(st.pos)))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.vec_expr: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              st.pos = (st.pos + 1);
            }
          }
          function readIntAtCursor(st) {
            /* @dqf:L158 [= MESH] */
            var start = st.pos;
            var _wbCap_4 = 65536, _wbCnt_4 = 0;
            while (((st.pos < st.len) && isDigitCode(st.s.charCodeAt(st.pos)))) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.vec_expr: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              st.pos = (st.pos + 1);
            }
            if ((st.pos === start)) {
              return null;
            }
            var val = parseInt(st.s.slice(start, st.pos), 10);
            if (((!Number.isInteger(val)) || (val > MAX_SAFE_INT))) {
              throw new RangeError("Multiplier exceeds 53-bit safe integer ceiling.");
            }
            return cleanZero(val);
          }
          function matchBasisKeyAtCursor(st) {
            /* @dqf:L175 [= MESH] */
            var basisKeys = st.basisKeys;
            if ((!basisKeys)) {
              return null;
            }
            for (var i = 0; i < basisKeys.length; i++) {
              var k = basisKeys[i];
              if ((st.s.slice(st.pos, (st.pos + k.length)) === k)) {
                var nextPos = (st.pos + k.length);
                if ((nextPos < st.len)) {
                  var nc = st.s.charCodeAt(nextPos);
                  if (isAlphaCode(nc)) {
                    var tailMatches = false;
                    for (var j = 0; j < basisKeys.length; j++) {
                      var kj = basisKeys[j];
                      if ((st.s.slice(nextPos, (nextPos + kj.length)) === kj)) {
                        tailMatches = true;
                        break;
                      }
                    }
                    if ((!tailMatches)) {
                      continue;
                    }
                  }
                }
                st.pos = nextPos;
                return k;
              }
            }
            return null;
          }
          function readSymbolAtCursor(st) {
            /* @dqf:L209 [= MESH] */
            var bk = matchBasisKeyAtCursor(st);
            if ((bk !== null)) {
              return bk;
            }
            if (st.basisMap) {
              var badStart = st.pos;
              var _wbCap_5 = 65536, _wbCnt_5 = 0;
              while (((st.pos < st.len) && isIdentBodyCode(st.s.charCodeAt(st.pos)))) {
                if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.vec_expr: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                st.pos = (st.pos + 1);
              }
              throw new Error((("Unknown basis register '" + st.s.slice(badStart, st.pos)) + "'."));
            }
            if (((st.pos >= st.len) || (!isAlphaCode(st.s.charCodeAt(st.pos))))) {
              return null;
            }
            var start = st.pos;
            st.pos = (st.pos + 1);
            var _wbCap_6 = 65536, _wbCnt_6 = 0;
            while (((st.pos < st.len) && isIdentBodyCode(st.s.charCodeAt(st.pos)))) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.vec_expr: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              st.pos = (st.pos + 1);
            }
            return st.s.slice(start, st.pos);
          }
          function parseCounts(rawExpr, opts) {
            /* @dqf:L234 [= MESH] */
            var cfg = (opts || {});
            var allowNegative = Boolean(cfg.allowNegative);
            var basisMap = (cfg.basisMap || null);
            var basisKeys = sortedBasisKeysDesc(basisMap);
            var s = normalizeExpr(rawExpr);
            if ((!s)) {
              if (cfg.allowEmpty) {
                return Object.create(null);
              }
              throw new Error("Empty symbolic vector expression.");
            }
            if ((s === "0")) {
              return Object.create(null);
            }
            var st = { "s": s, "len": s.length, "pos": 0, "basisKeys": basisKeys, "basisMap": basisMap };
            var stack = [{ "map": Object.create(null), "sign": 1, "leadMult": 1, "openChar": "" }];
            var curSign = 1;
            var pendingMult = null;
            var expectOperand = true;
            var _wbCap_7 = 65536, _wbCnt_7 = 0;
            while ((st.pos < st.len)) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.vec_expr: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              skipWsCursor(st);
              if ((st.pos >= st.len)) {
                break;
              }
              var ch = s.charAt(st.pos);
              var cc = s.charCodeAt(st.pos);
              if (((ch === "+") || (ch === "-"))) {
                if ((pendingMult !== null)) {
                  throw new Error((((("Unexpected sign '" + ch) + "' after multiplier at index ") + st.pos) + "."));
                }
                if ((ch === "-")) {
                  curSign = (-curSign);
                }
                st.pos = (st.pos + 1);
                expectOperand = true;
                continue;
              }
              if (isDigitCode(cc)) {
                var num = readIntAtCursor(st);
                skipWsCursor(st);
                if (((st.pos < st.len) && (s.charAt(st.pos) === "*"))) {
                  st.pos = (st.pos + 1);
                  skipWsCursor(st);
                }
                pendingMult = ((pendingMult === null) ? num : (pendingMult * num));
                if ((pendingMult > MAX_SAFE_INT)) {
                  throw new RangeError("Multiplier product exceeds 53-bit ceiling.");
                }
                expectOperand = true;
                continue;
              }
              if (((ch === "(") || (ch === "["))) {
                var gMult = ((pendingMult === null) ? 1 : pendingMult);
                stack.push({ "map": Object.create(null), "sign": curSign, "leadMult": gMult, "openChar": ch });
                curSign = 1;
                pendingMult = null;
                expectOperand = true;
                st.pos = (st.pos + 1);
                continue;
              }
              if (((ch === ")") || (ch === "]"))) {
                if ((expectOperand || (pendingMult !== null))) {
                  throw new Error((((("Trailing operator before '" + ch) + "' at index ") + st.pos) + "."));
                }
                if ((stack.length <= 1)) {
                  throw new Error((((("Unmatched closing '" + ch) + "' at index ") + st.pos) + "."));
                }
                var top = stack.pop();
                var expectedClose = ((top.openChar === "(") ? ")" : "]");
                if ((ch !== expectedClose)) {
                  throw new Error((((("Mismatched bracket: opened '" + top.openChar) + "' but closed '") + ch) + "'."));
                }
                st.pos = (st.pos + 1);
                skipWsCursor(st);
                var postMult = 1;
                if (((st.pos < st.len) && (s.charAt(st.pos) === "*"))) {
                  st.pos = (st.pos + 1);
                  skipWsCursor(st);
                  var pmStar = readIntAtCursor(st);
                  if ((pmStar === null)) {
                    throw new Error((("Expected integer multiplier after '*' at index " + st.pos) + "."));
                  }
                  postMult = pmStar;
                } else if (((st.pos < st.len) && isDigitCode(s.charCodeAt(st.pos)))) {
                  postMult = readIntAtCursor(st);
                }
                var totalGroupMult = ((top.sign * top.leadMult) * postMult);
                if ((Math.abs(totalGroupMult) > MAX_SAFE_INT)) {
                  throw new RangeError("Group multiplier exceeds 53-bit safe integer ceiling.");
                }
                var parentMap = stack[(stack.length - 1)].map;
                var gKeys = Object.keys(top.map);
                for (var gi = 0; gi < gKeys.length; gi++) {
                  var gk = gKeys[gi];
                  var prod = (top.map[gk] * totalGroupMult);
                  if ((Math.abs(prod) > MAX_SAFE_INT)) {
                    throw new RangeError((("53-bit count overflow on '" + gk) + "'."));
                  }
                  addCountSafe(parentMap, gk, prod);
                }
                curSign = 1;
                pendingMult = null;
                expectOperand = false;
                continue;
              }
              if (isAlphaCode(cc)) {
                var sym = readSymbolAtCursor(st);
                if ((!sym)) {
                  throw new Error((("Expected basis register symbol at index " + st.pos) + "."));
                }
                var lead = ((pendingMult === null) ? 1 : pendingMult);
                var trail = 1;
                if (((basisMap && (st.pos < st.len)) && isDigitCode(s.charCodeAt(st.pos)))) {
                  trail = readIntAtCursor(st);
                } else {
                  skipWsCursor(st);
                  if (((st.pos < st.len) && (s.charAt(st.pos) === "*"))) {
                    var savePos = st.pos;
                    st.pos = (st.pos + 1);
                    skipWsCursor(st);
                    if (((st.pos < st.len) && isDigitCode(s.charCodeAt(st.pos)))) {
                      trail = readIntAtCursor(st);
                    } else {
                      st.pos = savePos;
                    }
                  }
                }
                var netCoeff = ((curSign * lead) * trail);
                if ((Math.abs(netCoeff) > MAX_SAFE_INT)) {
                  throw new RangeError("Term coefficient exceeds 53-bit safe integer ceiling.");
                }
                addCountSafe(stack[(stack.length - 1)].map, sym, netCoeff);
                curSign = 1;
                pendingMult = null;
                expectOperand = false;
                continue;
              }
              throw new Error((((("Unexpected character '" + ch) + "' in vector expression at index ") + st.pos) + "."));
            }
            if ((stack.length !== 1)) {
              throw new Error((("Unclosed '" + stack[(stack.length - 1)].openChar) + "' in vector expression."));
            }
            if ((expectOperand || (pendingMult !== null))) {
              throw new Error("Incomplete trailing operator or multiplier in vector expression.");
            }
            var result = stack[0].map;
            var rKeys = sortKeysAsc(Object.keys(result));
            var clean = {};
            for (var ri = 0; ri < rKeys.length; ri++) {
              var rk = rKeys[ri];
              var cnt = result[rk];
              if (((cnt < 0) && (!allowNegative))) {
                throw new RangeError((((("Negative net count (" + cnt) + ") for '") + rk) + "' (pass allowNegative: true for signed vectors)."));
              }
              if ((cnt !== 0)) {
                clean[rk] = cleanZero(cnt);
              }
            }
            return clean;
          }
          function formatCanonical(countsMap) {
            /* @dqf:L419 [= MESH] */
            if (((!countsMap) || ((typeof (countsMap)) !== "object"))) {
              return "0";
            }
            var rawKeys = Object.keys(countsMap);
            var keys = [];
            for (var ki = 0; ki < rawKeys.length; ki++) {
              var rk = rawKeys[ki];
              if ((cleanZero(Math.trunc(countsMap[rk])) !== 0)) {
                keys.push(rk);
              }
            }
            if ((!keys.length)) {
              return "0";
            }
            sortKeysAsc(keys);
            var parts = [];
            for (var i = 0; i < keys.length; i++) {
              var k = keys[i];
              var v = cleanZero(Math.trunc(countsMap[k]));
              var absV = Math.abs(v);
              var mag = ((absV === 1) ? k : ((absV + "*") + k));
              if ((i === 0)) {
                parts.push(((v < 0) ? ("-" + mag) : mag));
              } else {
                parts.push((((v < 0) ? "- " : "+ ") + mag));
              }
            }
            return parts.join(" ");
          }
          function scaleZ2Pair(pair, coeff) {
            /* @dqf:L452 [= MESH] */
            var a = pair[0];
            var b = pair[1];
            var Z = zintPort.ops;
            if ((Z && (((typeof (a)) !== "number") || ((typeof (b)) !== "number")))) {
              var cz = Z.from(coeff);
              return [Z.from(a).mul(cz), Z.from(b).mul(cz)];
            }
            var pa = (a * coeff);
            var pb = (b * coeff);
            if (((Math.abs(pa) <= MAX_SAFE_INT) && (Math.abs(pb) <= MAX_SAFE_INT))) {
              return [cleanZero(pa), cleanZero(pb)];
            }
            if (Z) {
              var cz2 = Z.from(coeff);
              return [Z.from(a).mul(cz2), Z.from(b).mul(cz2)];
            }
            throw new RangeError("53-bit scaling overflow in vec_expr.evaluateZ2 \u2014 attach zint_wasm brick.");
          }
          function addZ2Pairs(p, q) {
            /* @dqf:L474 [= MESH] */
            var z2Ops = z2Port.ops;
            if ((z2Ops && ((typeof (z2Ops.add)) === "function"))) {
              return z2Ops.add(p, q);
            }
            var sa = (p[0] + q[0]);
            var sb = (p[1] + q[1]);
            if (((Math.abs(sa) > MAX_SAFE_INT) || (Math.abs(sb) > MAX_SAFE_INT))) {
              throw new RangeError("53-bit sum overflow in vec_expr.evaluateZ2 \u2014 attach z2_alu / zint_wasm brick.");
            }
            return [cleanZero(sa), cleanZero(sb)];
          }
          function evaluateSingleRailZ2(railExpr, basisMap, opts) {
            /* @dqf:L489 [= MESH] */
            if (((!basisMap) || ((typeof (basisMap)) !== "object"))) {
              throw new Error("evaluateZ2 requires a symbol-to-(a, b) basisMap.");
            }
            var cfg = (opts || {});
            var counts = parseCounts(railExpr, { "basisMap": basisMap, "allowNegative": ((cfg.allowNegative !== undefined) ? Boolean(cfg.allowNegative) : false), "allowEmpty": Boolean(cfg.allowEmpty) });
            var keys = Object.keys(counts);
            var acc = [0, 0];
            var totalAbsWeight = 0;
            for (var i = 0; i < keys.length; i++) {
              var k = keys[i];
              var cnt = counts[k];
              var entry = basisMap[k];
              var pair = (Array.isArray(entry) ? entry : [entry.a, entry.b]);
              acc = addZ2Pairs(acc, scaleZ2Pair(pair, cnt));
              totalAbsWeight = (totalAbsWeight + Math.abs(cnt));
            }
            return { "canonical": formatCanonical(counts), "counts": counts, "pair": acc, "totalAbsWeight": totalAbsWeight };
          }
          function evaluateZ2(rawExpr, basisMap, opts) {
            /* @dqf:L520 [= MESH] */
            var railsRaw = splitRails(rawExpr);
            if ((!railsRaw.length)) {
              var singleEmpty = evaluateSingleRailZ2("", basisMap, opts);
              return { "canonical": singleEmpty.canonical, "counts": singleEmpty.counts, "pair": singleEmpty.pair, "totalAbsWeight": 0, "rails": [] };
            }
            var rails = [];
            var canonParts = [];
            var sumPair = [0, 0];
            var netCounts = {};
            var totalAbsWeight = 0;
            for (var i = 0; i < railsRaw.length; i++) {
              var r = evaluateSingleRailZ2(railsRaw[i], basisMap, opts);
              rails.push(r);
              canonParts.push(r.canonical);
              sumPair = addZ2Pairs(sumPair, r.pair);
              totalAbsWeight = (totalAbsWeight + r.totalAbsWeight);
              var rk = Object.keys(r.counts);
              for (var j = 0; j < rk.length; j++) {
                addCountSafe(netCounts, rk[j], r.counts[rk[j]]);
              }
            }
            return { "canonical": canonParts.join(" ; "), "counts": netCounts, "pair": sumPair, "totalAbsWeight": totalAbsWeight, "rails": rails };
          }
          function encodeVecExpr(expr) {
            /* @dqf:L559 [% LEVER] */
            return parseCounts(expr, { "allowNegative": true });
          }
          function decodeVecCounts(countsMap) {
            /* @dqf:L565 [% LEVER] */
            return formatCanonical(countsMap);
          }
          function verifyCompiledBrick() {
            var basis = { "R_A": [5, 4], "R_B": [21, 14], "R_0": [1, 0] };
            var expr1 = (((("2*[R_A + (R_B)" + String.fromCharCode(8322)) + "] ") + String.fromCharCode(8722)) + " R_A");
            var ev1 = evaluateZ2(expr1, basis);
            if (!(((ev1.counts.R_A === 1) && (ev1.counts.R_B === 4)))) return false;
            if (!(((ev1.pair[0] === 89) && (ev1.pair[1] === 60)))) return false;
            var signed = encodeVecExpr("3*(R_A - 2*R_B) - R_0");
            var canon = decodeVecCounts(signed);
            var rt = encodeVecExpr(canon);
            if (!((((rt.R_0 === (-1)) && (rt.R_A === 3)) && (rt.R_B === (-6))))) return false;
            var multi = evaluateZ2("R_A2R_0 ; R_B", basis);
            if (!((((multi.rails.length === 2) && (multi.pair[0] === 32)) && (multi.pair[1] === 22)))) return false;
            var caughtNeg = false;
            try {
              parseCounts("R_A - 2*R_A", { "basisMap": basis });
            } catch (err) {
              caughtNeg = true;
            }
            if (!(caughtNeg)) return false;
            return true;
          }
          var _opsObj = {
            normalizeExpr: normalizeExpr,
            splitRails: splitRails,
            parseCounts: parseCounts,
            formatCanonical: formatCanonical,
            evaluateZ2: evaluateZ2
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeVecExpr,
            decode: decodeVecCounts,
            normalizeExpr: normalizeExpr,
            splitRails: splitRails,
            parseCounts: parseCounts,
            formatCanonical: formatCanonical,
            evaluateZ2: evaluateZ2,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_vec_expr);
    })();

    return DQF;
  }

  install_vec_expr._dqfInstallId = "install_vec_expr";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_vec_expr);
  }
  if (root && root.DQF) {
    root.DQF.install_vec_expr = install_vec_expr;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_vec_expr: install_vec_expr };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
