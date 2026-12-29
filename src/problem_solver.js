/* @dqf-generated-from src/dqf/problem_solver.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/problem_solver.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/problem_solver.cart.dqf
 * Bricks (1): dqf.problem_solver
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_problem_solver(DQF) {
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
        id: "dqf.problem_solver",
        kind: "codec",
        requires: ["z2.p0_quadrature"],
        optional: ["dqf.domain_skin", "dqf.wire_ecc", "wire.radix5_48"],
        pins: { in: "force_pins", out: "z2_pair" },
        doc: {
          summary: "Dual-Thread Inversion (3:2 -> 4:3) 4-pin kinematic force extractor, 4142 bps DropGate & L12 T0..T3 solver.",
          in: "{ drive, barrier, coupling, returnGround, clash180 } 4-pin spec (or English problem text)",
          out: "48-bit 0xR5 force frame & 7-skin L12 T0..T3 engineering prescription",
          rosettaRef: ["KERNEL", "L01", "L10", "L12", "S20"],
          guards: ["Enforce (-1,1) == 4142 bps saturation threshold and ensure T0..T3 prescription strictly lowers post-solve preload bps."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var _optRef_skinPort = null;
          function _getOpt_skinPort() {
            if (_optRef_skinPort !== null) return _optRef_skinPort;
            _optRef_skinPort = ports.optional("dqf.domain_skin");
            return _optRef_skinPort;
          }
          var skinPort = {
            get: _getOpt_skinPort,
            get ops() { var p = _getOpt_skinPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_skinPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_skinPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_skinPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_skinPort(); return p ? p.stepRev : null; }
          };
          var _optRef_wirePort = null;
          function _getOpt_wirePort() {
            if (_optRef_wirePort !== null) return _optRef_wirePort;
            _optRef_wirePort = ports.optional("dqf.wire_ecc");
            return _optRef_wirePort;
          }
          var wirePort = {
            get: _getOpt_wirePort,
            get ops() { var p = _getOpt_wirePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_wirePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_wirePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_wirePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_wirePort(); return p ? p.stepRev : null; }
          };
          var _optRef_r5Port = null;
          function _getOpt_r5Port() {
            if (_optRef_r5Port !== null) return _optRef_r5Port;
            _optRef_r5Port = ports.optional("wire.radix5_48");
            return _optRef_r5Port;
          }
          var r5Port = {
            get: _getOpt_r5Port,
            get ops() { var p = _getOpt_r5Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_r5Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_r5Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_r5Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_r5Port(); return p ? p.stepRev : null; }
          };
          var SILVER_CEILING_BPS = 4142;
          var CUSHION_GEAR_BPS = 3431;
          var PILOT_FULCRUM_BPS = 1716;
          var LAMINAR_FLOOR_BPS = 2500;
          var SATURATION_BPS = 7071;
          var SYM_TO_OP = {"_": 1, "#": 2, "@": 3, "/": 4, "^": 5, "~": 6, ">": 7, "!": 8, "|": 9, "$": 10, "=": 11, "+": 12, "%": 13, "?": 14, "-": 15};
          var CLAUSE_CONJ_WORDS = {"while": 1, "whereas": 1, "but": 1, "unless": 1, "although": 1, "though": 1};
          var NEG_CUE_WORDS = {"lack": 1, "lacks": 1, "lacking": 1, "without": 1, "no": 1, "neither": 1, "nor": 1, "cannot": 1, "cant": 1, "missing": 1, "starved": 1, "single-pipe": 1, "blocks": 1, "blocking": 1, "blocked": 1};
          var LOCK_CUE_WORDS = {"lock": 1, "locks": 1, "locked": 1, "locking": 1, "lock-in": 1, "deadlock": 1, "contention": 1, "jam": 1, "jammed": 1, "standoff": 1, "clamp": 1, "bottleneck": 1};
          var CONTRAST_CUE_WORDS = {"while": 1, "whereas": 1, "but": 1, "versus": 1, "vs": 1, "against": 1, "without": 1, "neither": 1, "nor": 1, "cannot": 1, "blocked": 1, "blocking": 1, "deadlock": 1, "contention": 1, "jammed": 1, "standoff": 1, "lock-in": 1, "sole-source": 1, "exclusive": 1, "all-or-nothing": 1};
          var URGENCY_CUE_WORDS = {"ceiling": 1, "limit": 1, "limits": 1, "deadline": 1, "urgent": 1, "peak": 1, "exceeds": 1, "saturates": 1, "overheating": 1, "starving": 1, "stalling": 1, "redlining": 1, "rapidly": 1, "severe": 1};
          var LACKS_PREFIX_WORDS = {"lack": 1, "lacks": 1, "lacking": 1, "without": 1, "no": 1, "missing": 1, "starved": 1, "single-pipe": 1};
          var LACKS_TARGET_WORDS = {"backup": 1, "fallback": 1, "secondary": 1, "relief": 1, "exhaust": 1, "vent": 1, "bleed": 1, "bypass": 1, "drain": 1, "buffer": 1, "channel": 1, "path": 1, "rail": 1};
          var PIN_ALLOWED_KEYS = {"drive": 1, "barrier": 1, "coupling": 1, "ground": 1, "returnGround": 1, "clash180": 1};
          function toPlainIntSolver(v) {
            /* @dqf:L84 [= MESH] */
            if (((typeof (v)) === "number")) {
              return cleanZero(Math.trunc(v));
            }
            if ((v && ((typeof (v.toNumber)) === "function"))) {
              return cleanZero(Math.trunc(v.toNumber()));
            }
            var p = parseInt(String((v || "0")), 10);
            return (Number.isNaN(p) ? 0 : cleanZero(Math.trunc(p)));
          }
          function ratioBpsExactSolver(num, den) {
            /* @dqf:L97 [= MESH] */
            var z2Ops = z2Port.ops;
            if ((z2Ops && ((typeof (z2Ops.ratioBps)) === "function"))) {
              return clampIntV3(z2Ops.ratioBps(Math.max(0, num), Math.max(1, den)), 0, 10000);
            }
            var d = Math.max(1, cleanZero(Math.trunc(den)));
            var n = Math.max(0, cleanZero(Math.trunc(num)));
            return clampIntV3(truncDivV3(((n * 10000) + cleanZero(Math.trunc((d) / 2))), d), 0, 10000);
          }
          function normalizePins(raw) {
            /* @dqf:L109 [= MESH] */
            if ((((Array.isArray(raw) && (raw.length === 2)) && (raw[0] === 0)) && (raw[1] === 0))) {
              return { "drive": 1, "barrier": 1, "coupling": 0, "ground": 1, "clash180": 0 };
            }
            var p = (raw || {});
            var gSrc = ((p.ground !== undefined) ? p.ground : p.returnGround);
            return { "drive": clampIntV3(((p.drive !== undefined) ? toPlainIntSolver(p.drive) : 16), 1, 64), "barrier": clampIntV3(((p.barrier !== undefined) ? toPlainIntSolver(p.barrier) : 16), 1, 64), "coupling": clampIntV3(((p.coupling !== undefined) ? toPlainIntSolver(p.coupling) : 12), 0, 63), "ground": clampIntV3(((gSrc !== undefined) ? toPlainIntSolver(gSrc) : 12), 1, 64), "clash180": (p.clash180 ? 1 : 0) };
          }
          function encodePinsPair(spec) {
            /* @dqf:L126 [= MESH] */
            if (Array.isArray(spec)) {
              if ((spec.length !== 2)) {
                throw new RangeError("dqf.problem_solver.encode: pair datum requires length 2");
              }
              var a0 = assertSafeNonNegZeroInt(spec[0], "solver.encode[0]");
              var b0 = assertSafeNonNegZeroInt(spec[1], "solver.encode[1]");
              if (((((a0 < 0) || (a0 > 8191)) || (b0 < 0)) || (b0 > 4095))) {
                throw new RangeError((((("dqf.problem_solver.encode: out-of-range register [" + a0) + ", ") + b0) + "]"));
              }
              return [a0, b0];
            }
            if (((spec !== undefined) && (spec !== null))) {
              if (((typeof (spec)) !== "object")) {
                throw new TypeError("dqf.problem_solver.encode: expected 4-pin spec object");
              }
              var ks = Object.keys(spec);
              for (var ki = 0; ki < ks.length; ki++) {
                var kn = ks[ki];
                if ((!Object.prototype.hasOwnProperty.call(PIN_ALLOWED_KEYS, kn))) {
                  throw new TypeError((("dqf.problem_solver.encode: unknown pin field '" + kn) + "'"));
                }
                var kv = spec[kn];
                if (((kv !== undefined) && ((typeof (kv)) !== "boolean"))) {
                  var iv = assertSafeNonNegZeroInt(kv, ("solver.encode." + kn));
                  if ((((((kn === "drive") || (kn === "barrier")) || (kn === "ground")) || (kn === "returnGround")) && ((iv < 1) || (iv > 64)))) {
                    throw new RangeError((((("dqf.problem_solver.encode: " + kn) + "=") + iv) + " outside [1..64]"));
                  }
                  if (((kn === "coupling") && ((iv < 0) || (iv > 63)))) {
                    throw new RangeError((("dqf.problem_solver.encode: coupling=" + iv) + " outside [0..63]"));
                  }
                  if (((kn === "clash180") && ((iv < 0) || (iv > 1)))) {
                    throw new RangeError((("dqf.problem_solver.encode: clash180=" + iv) + " outside [0..1]"));
                  }
                }
              }
            }
            var p = normalizePins(spec);
            var dBits = ((p.drive - 1) & 63);
            var bBits = ((p.barrier - 1) & 63);
            var cBits = (p.coupling & 63);
            var gBits = ((p.ground - 1) & 63);
            var a = ((((((p.clash180 & 1)) | 0) << (12)) | (((dBits) | 0) << (6))) | bBits);
            var b = ((((cBits) | 0) << (6)) | gBits);
            return [a, b];
          }
          function decodePinsPair(pair) {
            /* @dqf:L175 [= MESH] */
            if (((!Array.isArray(pair)) || (pair.length < 2))) {
              throw new TypeError("DQF.solver.decode expects an [a, b] coordinate pair.");
            }
            var a = ((pair[0] && ((typeof (pair[0].toNumber)) === "function")) ? cleanZero(Math.trunc(pair[0].toNumber())) : assertSafeNonNegZeroInt(pair[0], "solver.decode[0]"));
            var b = ((pair[1] && ((typeof (pair[1].toNumber)) === "function")) ? cleanZero(Math.trunc(pair[1].toNumber())) : assertSafeNonNegZeroInt(pair[1], "solver.decode[1]"));
            if (((((a < 0) || (a > 8191)) || (b < 0)) || (b > 4095))) {
              throw new RangeError((((("Out-of-range problem-solver register (" + a) + ", ") + b) + ")."));
            }
            return { "drive": (((((a) >>> 0) >>> (6)) & 63) + 1), "barrier": ((a & 63) + 1), "coupling": ((((b) >>> 0) >>> (6)) & 63), "ground": ((b & 63) + 1), "clash180": ((((a) >>> 0) >>> (12)) & 1) };
          }
          function isWordCharSolver(cc) {
            /* @dqf:L199 [= MESH] */
            return ((((cc >= 97) && (cc <= 122)) || ((cc >= 48) && (cc <= 57))) || (cc === 45));
          }
          function tokenizeWordsWithSpans(txt) {
            /* @dqf:L205 [= MESH] */
            var low = String((txt || "")).toLowerCase();
            var out = [];
            var n = low.length;
            var i = 0;
            var _wbCap_1 = 65536, _wbCnt_1 = 0;
            while ((i < n)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.problem_solver: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var cc = low.charCodeAt(i);
              if ((!isWordCharSolver(cc))) {
                i = (i + 1);
              } else {
                var start = i;
                var _wbCap_2 = 4096, _wbCnt_2 = 0;
                while (((i < n) && isWordCharSolver(low.charCodeAt(i)))) {
                  if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.problem_solver: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                  i = (i + 1);
                }
                out.push({ "w": low.slice(start, i), "start": start, "end": i });
              }
            }
            return out;
          }
          function splitSubClausesSolver(raw) {
            /* @dqf:L227 [= MESH] */
            var low = String((raw || "")).toLowerCase();
            var clauses = [];
            var curWords = [];
            var n = low.length;
            var i = 0;
            var _wbCap_3 = 65536, _wbCnt_3 = 0;
            while ((i < n)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.problem_solver: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              var cc = low.charCodeAt(i);
              if ((((((cc === 46) || (cc === 59)) || (cc === 44)) || (cc === 33)) || (cc === 63))) {
                if ((curWords.length > 0)) {
                  clauses.push(curWords);
                  curWords = [];
                }
                i = (i + 1);
              } else if ((!isWordCharSolver(cc))) {
                i = (i + 1);
              } else {
                var s0 = i;
                var _wbCap_4 = 4096, _wbCnt_4 = 0;
                while (((i < n) && isWordCharSolver(low.charCodeAt(i)))) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.problem_solver: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  i = (i + 1);
                }
                var w = low.slice(s0, i);
                if (Object.prototype.hasOwnProperty.call(CLAUSE_CONJ_WORDS, w)) {
                  if ((curWords.length > 0)) {
                    clauses.push(curWords);
                    curWords = [];
                  }
                } else {
                  curWords.push(w);
                }
              }
            }
            if ((curWords.length > 0)) {
              clauses.push(curWords);
            }
            return clauses;
          }
          function checkLacksReturnCueSolver(raw) {
            /* @dqf:L267 [= MESH] */
            var low = String((raw || "")).toLowerCase();
            var spans = tokenizeWordsWithSpans(low);
            for (var i = 0; i < spans.length; i++) {
              if (Object.prototype.hasOwnProperty.call(LACKS_PREFIX_WORDS, spans[i].w)) {
                var pEnd = spans[i].end;
                for (var j = (i + 1); j < spans.length; j++) {
                  var dist = (spans[j].start - pEnd);
                  if ((dist > 44)) {
                    break;
                  }
                  var between = low.slice(pEnd, spans[j].start);
                  if ((((between.indexOf(".") >= 0) || (between.indexOf(";") >= 0)) || (between.indexOf(",") >= 0))) {
                    break;
                  }
                  if (Object.prototype.hasOwnProperty.call(LACKS_TARGET_WORDS, spans[j].w)) {
                    return true;
                  }
                }
              }
            }
            return false;
          }
          function pushUniqueWord6(arr, word) {
            /* @dqf:L293 [= MESH] */
            var clean = String((word || "")).trim();
            if (((clean && (arr.indexOf(clean) < 0)) && (arr.length < 6))) {
              arr.push(clean);
            }
            return arr;
          }
          function extractPinsFromText(problemText) {
            /* @dqf:L303 [= MESH] */
            var raw = String((problemText || "")).trim();
            var driveWords = [];
            var barrierWords = [];
            var couplingWords = [];
            var groundWords = [];
            var driveHits = 0;
            var barrierHits = 0;
            var couplingHits = 0;
            var groundHits = 0;
            var tx = null;
            var wireOps = wirePort.ops;
            if (((raw && wireOps) && ((typeof (wireOps.encodeTextToRosetta)) === "function"))) {
              tx = wireOps.encodeTextToRosetta(raw, "kinematic_text");
              var nouns = (Array.isArray(tx.nouns) ? tx.nouns : []);
              var verbs = (Array.isArray(tx.verbs) ? tx.verbs : []);
              var negatedReliefTokens = Object.create(null);
              var subClauses = splitSubClausesSolver(raw);
              for (var sci = 0; sci < subClauses.length; sci++) {
                var scWords = subClauses[sci];
                var hasNegInClause = false;
                for (var swi = 0; swi < scWords.length; swi++) {
                  if (Object.prototype.hasOwnProperty.call(NEG_CUE_WORDS, scWords[swi])) {
                    hasNegInClause = true;
                    break;
                  }
                }
                if (hasNegInClause) {
                  for (var swk = 0; swk < scWords.length; swk++) {
                    negatedReliefTokens[scWords[swk]] = 1;
                  }
                }
              }
              for (var ni = 0; ni < nouns.length; ni++) {
                var nn = nouns[ni];
                var nOp = (Object.prototype.hasOwnProperty.call(SYM_TO_OP, nn.sym) ? SYM_TO_OP[nn.sym] : 3);
                var phraseSpans = tokenizeWordsWithSpans(nn.src);
                var hasLockWord = false;
                for (var pwi = 0; pwi < phraseSpans.length; pwi++) {
                  if (Object.prototype.hasOwnProperty.call(LOCK_CUE_WORDS, phraseSpans[pwi].w)) {
                    hasLockWord = true;
                    break;
                  }
                }
                var isNegRelief = false;
                if ((phraseSpans.length > 0)) {
                  var lastW = phraseSpans[(phraseSpans.length - 1)].w;
                  isNegRelief = Boolean(negatedReliefTokens[lastW]);
                }
                if (hasLockWord) {
                  couplingHits = (couplingHits + 2);
                  pushUniqueWord6(couplingWords, nn.src);
                } else if (((nOp === 7) || (nOp === 5))) {
                  driveHits = (driveHits + 2);
                  pushUniqueWord6(driveWords, nn.src);
                } else if (((nOp === 9) || (nOp === 2))) {
                  barrierHits = (barrierHits + 2);
                  pushUniqueWord6(barrierWords, nn.src);
                } else if (((nOp === 8) || (nOp === 6))) {
                  couplingHits = (couplingHits + 2);
                  pushUniqueWord6(couplingWords, nn.src);
                } else if (((((nOp === 1) || (nOp === 10)) || ((nOp === 4) && (nn.subRole !== 1))) && (!isNegRelief))) {
                  groundHits = (groundHits + 2);
                  pushUniqueWord6(groundWords, nn.src);
                }
              }
              for (var vi = 0; vi < verbs.length; vi++) {
                var vv = verbs[vi];
                var vOp = (Object.prototype.hasOwnProperty.call(SYM_TO_OP, vv.sym) ? SYM_TO_OP[vv.sym] : 13);
                var vSpans = tokenizeWordsWithSpans(vv.src);
                var vNegRelief = false;
                if ((vSpans.length > 0)) {
                  vNegRelief = Boolean(negatedReliefTokens[vSpans[(vSpans.length - 1)].w]);
                }
                if (((vOp === 11) || (vOp === 12))) {
                  driveHits = (driveHits + 2);
                  pushUniqueWord6(driveWords, vv.src);
                } else if ((vOp === 13)) {
                  if (((vv.subRole >= 3) && (!vNegRelief))) {
                    groundHits = (groundHits + 2);
                    pushUniqueWord6(groundWords, vv.src);
                  } else {
                    driveHits = (driveHits + 2);
                    pushUniqueWord6(driveWords, vv.src);
                  }
                } else if ((vOp === 14)) {
                  barrierHits = (barrierHits + 2);
                  pushUniqueWord6(barrierWords, vv.src);
                } else if ((vOp === 15)) {
                  if (((vv.subRole === 2) && (!vNegRelief))) {
                    groundHits = (groundHits + 2);
                    pushUniqueWord6(groundWords, vv.src);
                  } else {
                    couplingHits = (couplingHits + 2);
                    pushUniqueWord6(couplingWords, vv.src);
                  }
                }
              }
            }
            var allSpans = tokenizeWordsWithSpans(raw);
            var contrastCues = 0;
            var urgencyCues = 0;
            for (var asi = 0; asi < allSpans.length; asi++) {
              var aw = allSpans[asi].w;
              if (Object.prototype.hasOwnProperty.call(CONTRAST_CUE_WORDS, aw)) {
                contrastCues = (contrastCues + 1);
              }
              if (Object.prototype.hasOwnProperty.call(URGENCY_CUE_WORDS, aw)) {
                urgencyCues = (urgencyCues + 1);
              }
            }
            var lacksReturnCue = checkLacksReturnCueSolver(raw);
            var dEff = ((driveHits <= 6) ? (driveHits * 2) : (12 + (driveHits - 6)));
            var bEff = ((barrierHits <= 6) ? (barrierHits * 2) : (12 + (barrierHits - 6)));
            var cEff = ((couplingHits <= 6) ? (couplingHits * 2) : (12 + (couplingHits - 6)));
            var gEff = ((groundHits <= 6) ? (groundHits * 2) : (12 + (groundHits - 6)));
            var driveVal = clampIntV3(((8 + (dEff * 2)) + (urgencyCues * 3)), 4, 60);
            var barrierVal = clampIntV3(((8 + (bEff * 2)) + (urgencyCues * 4)), 4, 60);
            var couplingVal = clampIntV3(((4 + cleanZero(Math.trunc(((cEff * 5)) / 2))) + (contrastCues * 6)), 0, 62);
            var rawGround = ((8 + cleanZero(Math.trunc(((gEff * 3)) / 2))) - (lacksReturnCue ? 8 : 0));
            var groundVal = clampIntV3(rawGround, 2, 56);
            var clash180 = ((((contrastCues >= 1) && (((couplingHits >= 1) || (barrierHits >= 1)) || lacksReturnCue)) || ((driveVal >= 20) && (couplingVal >= 22))) ? 1 : 0);
            var pinObservedMask = ((((((driveHits > 0) || (urgencyCues > 0)) ? 1 : 0) | (((barrierHits > 0) || (urgencyCues > 0)) ? 2 : 0)) | (((couplingHits > 0) || (contrastCues > 0)) ? 4 : 0)) | (((groundHits > 0) || lacksReturnCue) ? 8 : 0));
            return { "pins": { "drive": driveVal, "barrier": barrierVal, "coupling": couplingVal, "ground": groundVal, "clash180": clash180 }, "pinObservedMask": pinObservedMask, "terms": { "drive": driveWords, "barrier": barrierWords, "coupling": couplingWords, "ground": groundWords }, "transduced": tx };
          }
          function pinsFromMeasuredRatios(specIn) {
            /* @dqf:L460 [= MESH] */
            var s = (specIn || {});
            var demand = Math.max(1, toPlainIntSolver(((s.demand !== undefined) ? s.demand : 100)));
            var capacity = Math.max(1, toPlainIntSolver(((s.capacity !== undefined) ? s.capacity : 100)));
            var lockBps = clampIntV3(((s.lockShareBps !== undefined) ? toPlainIntSolver(s.lockShareBps) : 0), 0, 10000);
            var exhaustCap = Math.max(0, toPlainIntSolver(((s.exhaustCap !== undefined) ? s.exhaustCap : cleanZero(Math.trunc((capacity) / 2)))));
            var maxRef = Math.max(Math.max(demand, capacity), Math.max(exhaustCap, 1));
            var drivePin = clampIntV3(truncDivV3((((demand * 52) + maxRef) - 1), maxRef), 1, 64);
            var barrierPin = clampIntV3(truncDivV3((((capacity * 48) + maxRef) - 1), maxRef), 1, 64);
            var couplingPin = clampIntV3(cleanZero(Math.trunc((((lockBps * 63) + 5000)) / 10000)), 0, 63);
            var groundPin = clampIntV3(Math.max(1, truncDivV3((((exhaustCap * 52) + maxRef) - 1), maxRef)), 1, 64);
            var clashBit = ((s.bidirectional || ((demand > capacity) && (couplingPin >= 24))) ? 1 : 0);
            return { "pins": { "drive": drivePin, "barrier": barrierPin, "coupling": couplingPin, "ground": groundPin, "clash180": clashBit }, "pinObservedMask": 15, "terms": { "drive": [("measured:" + demand)], "barrier": [("rating:" + capacity)], "coupling": [(("lock:" + lockBps) + "bps")], "ground": [("relief:" + exhaustCap)] } };
          }
          function skinNounSolver(opId, subIdx, skinId, fallback) {
            /* @dqf:L492 [= MESH] */
            var sk = skinPort.ops;
            if ((sk && ((typeof (sk.subGloss)) === "function"))) {
              return sk.subGloss(opId, subIdx, skinId);
            }
            return fallback;
          }
          function skinTermSolver(termId, skinId, fallback) {
            /* @dqf:L502 [= MESH] */
            var sk = skinPort.ops;
            if ((sk && ((typeof (sk.term)) === "function"))) {
              return sk.term(termId, skinId);
            }
            return fallback;
          }
          function buildObservabilityProbe(maskIn, pins, skinId) {
            /* @dqf:L512 [= MESH] */
            var mask = clampIntV3(((maskIn === undefined) ? 15 : toPlainIntSolver(maskIn)), 0, 15);
            var pinLabels4 = ["Drive", "Barrier", "Coupling", "Return"];
            var observedPins = [];
            var unobservedPins = [];
            for (var bit = 0; bit < 4; bit++) {
              if (((mask & (((1) | 0) << (bit))) !== 0)) {
                observedPins.push(pinLabels4[bit]);
              } else {
                unobservedPins.push(pinLabels4[bit]);
              }
            }
            var tWall = skinNounSolver(9, 0, skinId, "serial barrier");
            var tLock = skinNounSolver(8, 0, skinId, "shared lock");
            var tSink = skinNounSolver(10, 0, skinId, "exhaust sink");
            var tDrive = skinNounSolver(7, 0, skinId, "peak inflow");
            var question = "";
            if ((mask === 15)) {
              question = "All 4 force pins were directly observed in the input topology.";
            } else if ((mask === 0)) {
              question = (((((("No explicit force primitives detected \u2014 state the active demand (" + tDrive) + "), limiting constraint (") + tWall) + "), and relief path (") + tSink) + ").");
            } else if ((((mask & 1) !== 0) && ((mask & 6) === 0))) {
              question = (((("Symptom load is stated while bottleneck/lock utilization is unobserved \u2014 what shared pool, " + tWall) + ", or downstream ") + tLock) + " sits serially in the path?");
            } else if ((((mask & 3) === 3) && ((mask & 4) === 0))) {
              question = (("Inflow and threshold are stated without an explicit lock \u2014 what coupling (" + tLock) + ") prevents shedding, batching, or queuing excess load?");
            } else if ((((mask & 6) !== 0) && ((mask & 8) === 0))) {
              question = (("Contention is stated without an explicit return/relief path \u2014 where does rejected energy, heat, rollback state, or overflow traffic currently drain (" + tSink) + ")?");
            } else if (((mask & 1) === 0)) {
              question = (("Constraint topology is stated without inflow rate \u2014 what peak burst, duty cycle, or demand (" + tDrive) + ") drives the system toward saturation?");
            } else {
              question = (("Unobserved pin(s) [" + unobservedPins.join(", ")) + "] defaulted to baseline floor \u2014 measure or specify them if hidden interactions remain.");
            }
            return { "mask": mask, "fullyObserved": (mask === 15), "observedCount": observedPins.length, "observedPins": observedPins, "unobservedPins": unobservedPins, "diagnosticQuestion": question };
          }
          function solveProblem(inputSpec, opts) {
            /* @dqf:L556 [? DAMPER] */
            var cfg = (opts || {});
            var skOps = skinPort.ops;
            var skinId = ((cfg.skin || (skOps && skOps.DEFAULT_SKIN)) || "rosetta");
            var extracted = null;
            var pins = null;
            if (((typeof (inputSpec)) === "string")) {
              extracted = extractPinsFromText(inputSpec);
              pins = extracted.pins;
            } else if ((inputSpec && inputSpec.pins)) {
              extracted = inputSpec;
              pins = normalizePins(inputSpec.pins);
            } else {
              pins = normalizePins(inputSpec);
            }
            if (cfg.overridePins) {
              pins = normalizePins({ "drive": ((cfg.overridePins.drive !== undefined) ? cfg.overridePins.drive : pins.drive), "barrier": ((cfg.overridePins.barrier !== undefined) ? cfg.overridePins.barrier : pins.barrier), "coupling": ((cfg.overridePins.coupling !== undefined) ? cfg.overridePins.coupling : pins.coupling), "ground": ((cfg.overridePins.ground !== undefined) ? cfg.overridePins.ground : pins.ground), "clash180": ((cfg.overridePins.clash180 !== undefined) ? cfg.overridePins.clash180 : pins.clash180) });
            }
            var terms = ((extracted && extracted.terms) || { "drive": [], "barrier": [], "coupling": [], "ground": [] });
            var pinObservedMask = ((cfg.pinObservedMask !== undefined) ? clampIntV3(cfg.pinObservedMask, 0, 15) : ((extracted && ((typeof (extracted.pinObservedMask)) === "number")) ? clampIntV3(extracted.pinObservedMask, 0, 15) : 15));
            var observabilityProbe = buildObservabilityProbe(pinObservedMask, pins, skinId);
            var regPair = encodePinsPair(pins);
            var r5Enc = r5Port.encode;
            var wire48 = (((typeof (r5Enc)) === "function") ? r5Enc(regPair) : "");
            var z2Ops = z2Port.ops;
            var loadBefore = (((pins.drive * 2) + (pins.coupling * 3)) + (pins.clash180 ? (pins.barrier * 2) : 0));
            var capBefore = (((pins.barrier * 2) + (pins.ground * 2)) + pins.drive);
            var beforeBps = ratioBpsExactSolver(loadBefore, capBefore);
            var residualCoupling = cleanZero(Math.trunc((pins.coupling) / 6));
            var loadAfter = ((pins.drive * 2) + residualCoupling);
            var capAfter = (((pins.barrier * 2) + (pins.ground * 3)) + (pins.drive * 2));
            var afterBps = ratioBpsExactSolver(loadAfter, capAfter);
            var reliefBps = Math.max(0, (beforeBps - afterBps));
            var zBefore = [((pins.barrier + (pins.coupling * 2)) + (pins.clash180 ? pins.drive : 0)), (pins.drive + pins.coupling)];
            var baseDecoupled = [(pins.drive + pins.ground), pins.drive];
            var zAfter = ((z2Ops && ((typeof (z2Ops.mul)) === "function")) ? z2Ops.mul(baseDecoupled, [3, (-2)]) : [((baseDecoupled[0] * 3) - (4 * baseDecoupled[1])), (((-2) * baseDecoupled[0]) + (3 * baseDecoupled[1]))]);
            var normBefore = ((zBefore[0] * zBefore[0]) - ((2 * zBefore[1]) * zBefore[1]));
            var normAfter = ((zAfter[0] * zAfter[0]) - ((2 * zAfter[1]) * zAfter[1]));
            var overCeilingBefore = ((z2Ops && ((typeof (z2Ops.cmpZ2)) === "function")) ? (z2Ops.cmpZ2(loadBefore, 0, (-capBefore), capBefore) >= 0) : (beforeBps > SILVER_CEILING_BPS));
            var overCeilingAfter = ((z2Ops && ((typeof (z2Ops.cmpZ2)) === "function")) ? (z2Ops.cmpZ2(loadAfter, 0, (-capAfter), capAfter) >= 0) : (afterBps > SILVER_CEILING_BPS));
            var overCushionBefore = ((z2Ops && ((typeof (z2Ops.cmpZ2)) === "function")) ? (z2Ops.cmpZ2(loadBefore, 0, (6 * capBefore), ((-4) * capBefore)) >= 0) : (beforeBps >= CUSHION_GEAR_BPS));
            var overCushionAfter = ((z2Ops && ((typeof (z2Ops.cmpZ2)) === "function")) ? (z2Ops.cmpZ2(loadAfter, 0, (6 * capAfter), ((-4) * capAfter)) >= 0) : (afterBps >= CUSHION_GEAR_BPS));
            var overHalfNullBefore = ((((z2Ops && ((typeof (z2Ops.cmpZ2)) === "function")) && (loadBefore <= 47453132)) && (capBefore <= 94906265)) ? (z2Ops.cmpZ2((2 * loadBefore), 0, 0, capBefore) >= 0) : (((2 * loadBefore) * loadBefore) >= (capBefore * capBefore)));
            var streakBefore = ((overCeilingBefore && pins.clash180) ? 3 : (overCeilingBefore ? 2 : ((beforeBps > LAMINAR_FLOOR_BPS) ? 1 : 0)));
            var tripped135 = (streakBefore >= 3);
            var tapsBefore = [pins.drive, (pins.clash180 ? (-pins.coupling) : pins.coupling), pins.barrier, (pins.clash180 ? (-(pins.drive + pins.coupling)) : pins.drive), pins.coupling, pins.barrier, (pins.clash180 ? (-pins.barrier) : pins.ground), pins.coupling];
            var tapsAfter = [pins.drive, cleanZero(Math.trunc((pins.drive) / 2)), pins.ground, cleanZero(Math.trunc((pins.ground) / 2)), residualCoupling, 0, 0, 0];
            var recommendedGate = "T1";
            if (((overHalfNullBefore && (pins.ground <= 10)) || overCeilingAfter)) {
              recommendedGate = "T3";
            } else if (((!pins.clash180) && (((pins.ground >= pins.barrier) && (pins.coupling >= pins.drive)) || ((!overCushionBefore) && ((4 * loadAfter) < capAfter))))) {
              recommendedGate = "T0";
            } else if (((!pins.clash180) && (((pins.barrier > (pins.drive + pins.ground)) || overCeilingBefore) || overCushionAfter))) {
              recommendedGate = "T2";
            } else if (((pins.clash180 || overCeilingBefore) || ((4 * loadBefore) >= capBefore))) {
              recommendedGate = "T1";
            } else {
              recommendedGate = "T0";
            }
            var tGround = skinNounSolver(1, 0, skinId, "return ground");
            var tSink = skinNounSolver(10, 0, skinId, "exhaust sink");
            var tWedge = skinNounSolver(4, 0, skinId, "pilot bypass");
            var tDrive = skinNounSolver(7, 0, skinId, "forward drive");
            var tWall = skinNounSolver(9, 0, skinId, "barrier wall");
            var tLock = skinNounSolver(8, 0, skinId, "rigid lock");
            var tLoop = skinNounSolver(3, 1, skinId, "cyclic buffer");
            var tCeiling = skinTermSolver("preload_4142", skinId, "4142 bps preload ceiling");
            var tWatchdog = skinTermSolver("watchdog_135", skinId, "Tick-3 135 deg breaker");
            var dFocus = (terms.drive.length ? (("'" + terms.drive.slice(0, 3).join(", ")) + "'") : tDrive);
            var bFocus = (terms.barrier.length ? (("'" + terms.barrier.slice(0, 3).join(", ")) + "'") : tWall);
            var cFocus = (terms.coupling.length ? (("'" + terms.coupling.slice(0, 3).join(", ")) + "'") : tLock);
            var gFocus = (terms.ground.length ? (("'" + terms.ground.slice(0, 3).join(", ")) + "'") : ((tGround + " / ") + tSink));
            var steps = [{ "step": 1, "code": "4:3_INVERT", "title": (("Dual-Thread Inversion & Counterfactual DropGate Probe (" + tGround) + ")"), "body": (((((((((("Stop pushing " + dFocus) + " head-on into ") + bFocus) + ". Invert onto the passive 4:3 return substrate (") + gFocus) + ") and evaluate the counterfactual DropGate constraint-removal probe on ") + cFocus) + " (removing rigid coupling sheds ") + reliefBps) + " bps of parasitic clamping load before adding parts, while norm-preserving *(3,-2) [N=+1] steps the decoupled load vector down cleanly).") }, { "step": 2, "code": "PRELOAD_4142", "title": (((((("Preload & Singularity Audit (" + beforeBps) + " -> ") + afterBps) + " bps vs ") + tCeiling) + ")"), "body": ((((((overCeilingBefore ? (((("Coupled load (" + beforeBps) + " bps) exceeds the 4142 bps ceiling") + (tripped135 ? ((" and trips " + tWatchdog) + " (180 deg head-on channel clash)") : "")) + ".") : ((("Coupled load (" + beforeBps) + " bps) sits inside the 4142 bps envelope") + (pins.clash180 ? " but suffers 180 deg bidirectional channel contention." : "."))) + " Subtracting rigid coupling drops preload to ") + afterBps) + " bps (") + ((afterBps <= LAMINAR_FLOOR_BPS) ? "Laminar Drain <= 2500 bps" : ((afterBps < CUSHION_GEAR_BPS) ? "Octave-Latch Band < 3431 bps (6,-4)" : "Squeeze-Film Cushion < 4142 bps (-1,1)"))) + ").") }, { "step": 3, "code": "ORTHO_1716", "title": (("90 deg Orthogonal Axis Split (+) & 1716 bps Pilot (" + tWedge) + ")"), "body": (((((("Decouple active " + dFocus) + " (0 deg rail) from validation/evacuation/recovery (") + tSink) + " on an independent 90 deg rail), and test an isolated ~17% (1716 bps) ") + tWedge) + " tranche before full cutover.") }];
            var terminals = { "T0": { "id": "T0", "title": "T0 \u2014 Return-Thread Subtraction (Drain to #@(0,0))", "summary": (((((("Unbundle " + cFocus) + " and let excess load vent directly into existing ") + gFocus) + " (") + tSink) + ") with zero new components.") }, "T1": { "id": "T1", "title": "T1 \u2014 90 deg Orthogonal Split + 1716 bps Pilot", "summary": (((("Separate " + dFocus) + " from conflicting traffic onto orthogonal channels (+) and prove throughput on a bounded ~17% (") + tWedge) + ") pilot slice first.") }, "T2": { "id": "T2", "title": "T2 \u2014 Buffered Bulkhead & Tick-3 Shear Guard", "summary": (((((("Ring-fence " + bFocus) + " behind a bounded ") + tLoop) + " cap and trip ") + tWatchdog) + " below 4142 bps while qualifying a parallel secondary rail.") }, "T3": { "id": "T3", "title": "T3 \u2014 Clean Parallel Substrate Cutover", "summary": (((((((("Current carrier around " + bFocus) + " is saturated (") + beforeBps) + " bps); stand up an unencumbered parallel ") + tGround) + " rail and cut over atomically (") + tLock) + ").") } };
            return { "pins": pins, "pinObservedMask": pinObservedMask, "observabilityProbe": observabilityProbe, "terms": terms, "skin": skinId, "regPair": regPair, "wire48": wire48, "beforeBps": beforeBps, "afterBps": afterBps, "reliefBps": reliefBps, "overCeilingBefore": overCeilingBefore, "overCeilingAfter": overCeilingAfter, "streakBefore": streakBefore, "tripped135": tripped135, "zBefore": zBefore, "zAfter": zAfter, "normBefore": normBefore, "normAfter": normAfter, "tapsBefore": tapsBefore, "tapsAfter": tapsAfter, "recommendedGate": recommendedGate, "steps": steps, "terminals": terminals };
          }
          function verifyCompiledBrick() {
            var vectors = [{ "drive": 1, "barrier": 1, "coupling": 0, "ground": 1, "clash180": 0 }, { "drive": 28, "barrier": 36, "coupling": 42, "ground": 14, "clash180": 1 }, { "drive": 64, "barrier": 64, "coupling": 63, "ground": 64, "clash180": 1 }];
            for (var i = 0; i < vectors.length; i++) {
              var v = vectors[i];
              var enc = encodePinsPair(v);
              var dec = decodePinsPair(enc);
              if (!((((((dec.drive === v.drive) && (dec.barrier === v.barrier)) && (dec.coupling === v.coupling)) && (dec.ground === v.ground)) && (dec.clash180 === v.clash180)))) return false;
            }
            var audit = solveProblem({ "drive": 30, "barrier": 28, "coupling": 44, "ground": 18, "clash180": 1 }, { "skin": "simple" });
            if (!((audit.overCeilingBefore && audit.tripped135))) return false;
            if (!((((audit.afterBps < audit.beforeBps) && (!audit.overCeilingAfter)) && (audit.recommendedGate === "T1")))) return false;
            var subAudit = solveProblem({ "drive": 10, "barrier": 12, "coupling": 26, "ground": 24, "clash180": 0 }, { "skin": "ece" });
            if (!((subAudit.recommendedGate === "T0"))) return false;
            var t2Audit = solveProblem({ "drive": 12, "barrier": 34, "coupling": 20, "ground": 14, "clash180": 0 }, { "skin": "mech" });
            if (!((t2Audit.recommendedGate === "T2"))) return false;
            var vendorAudit = solveProblem("Sole-source supplier demands an exclusive multi-year lock-in hike while urgent sprint delivery lacks a qualified backup channel.", { "skin": "cs" });
            if (!((vendorAudit.recommendedGate === "T3"))) return false;
            var partialAudit = solveProblem("Checkout latency spikes hard during noon traffic bursts.", { "skin": "cs" });
            if (!(((partialAudit.observabilityProbe && (partialAudit.pinObservedMask !== 15)) && (partialAudit.observabilityProbe.unobservedPins.length >= 1)))) return false;
            var ratioSpec = pinsFromMeasuredRatios({ "demand": 420, "capacity": 250, "lockShareBps": 6800, "exhaustCap": 90, "bidirectional": 1 });
            var ratioAudit = solveProblem(ratioSpec, { "skin": "ece" });
            if (!((((ratioAudit.pinObservedMask === 15) && ratioAudit.observabilityProbe.fullyObserved) && ratioAudit.overCeilingBefore))) return false;
            var badDec = false;
            try {
              decodePinsPair([8192, 0]);
            } catch (e1) {
              badDec = (e1 instanceof RangeError);
            }
            if (!(badDec)) return false;
            var badForeign = false;
            try {
              encodePinsPair({ "foreignKey": 1 });
            } catch (e2) {
              badForeign = (e2 instanceof TypeError);
            }
            if (!(badForeign)) return false;
            return true;
          }
          var _opsObj = {
            SILVER_CEILING_BPS: SILVER_CEILING_BPS,
            CUSHION_GEAR_BPS: CUSHION_GEAR_BPS,
            PILOT_FULCRUM_BPS: PILOT_FULCRUM_BPS,
            LAMINAR_FLOOR_BPS: LAMINAR_FLOOR_BPS,
            SATURATION_BPS: SATURATION_BPS,
            normalizePins: normalizePins,
            encode: encodePinsPair,
            decode: decodePinsPair,
            extractPins: extractPinsFromText,
            pinsFromRatios: pinsFromMeasuredRatios,
            solve: solveProblem
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodePinsPair,
            decode: decodePinsPair,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_problem_solver);
      if (_compiledOpsRef && _registeredBrick) _compiledOpsRef["id"] = _registeredBrick["id"];
      if (_compiledOpsRef && _registeredBrick) _compiledOpsRef["verify"] = _registeredBrick["verify"];
      if (typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("solver", _compiledOpsRef);
    })();

    return DQF;
  }

  install_problem_solver._dqfInstallId = "install_problem_solver";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_problem_solver);
  }
  if (root && root.DQF) {
    root.DQF.install_problem_solver = install_problem_solver;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_problem_solver: install_problem_solver };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
