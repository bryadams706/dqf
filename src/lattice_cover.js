/* @dqf-generated-from src/dqf/lattice_cover.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/lattice_cover.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/lattice_cover.cart.dqf
 * Bricks (1): dqf.lattice_cover
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_lattice_cover(DQF) {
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
        id: "dqf.lattice_cover",
        kind: "codec",
        requires: ["dqf.l02_tape"],
        legacyAlias: "cover",
        pins: { in: "lattice_query", out: "lattice_cover_set" },
        doc: {
          summary: "Minkowski Z[sqrt(2)] bilinear coupling evaluator & minimal k<=4 gate-cover coalition solver.",
          in: "{ targetMask, candidates: [{ id, a, b, mask }] }",
          out: "canonical minimal coalition cover descriptor & disjunctive gate-rail score",
          rosettaRef: ["KERNEL", "L01", "L02", "L11", "S08", "S27", "S47", "S74"],
          guards: ["Bound coalition search to k <= 4 with deterministic tie-breaking on minimum Minkowski norm and lexical candidate IDs."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var l02Port = ports["dqf.l02_tape"];
          var ROSETTA_CEIL_SQ53 = 94906265;
          var ROSETTA_CEIL_B_NORM53 = 67108863;
          var ROSETTA_CEIL_MUL53 = 54794158;
          var ROSETTA_S47_CEIL4_53 = 562;
          function rosettaEllipticSim2Bps(a1In, b1In, a2In, b2In) {
            var a1 = Math.trunc(a1In || 0), b1 = Math.trunc(b1In || 0);
            var a2 = Math.trunc(a2In || 0), b2 = Math.trunc(b2In || 0);
            if ((a1 === 0 && b1 === 0) || (a2 === 0 && b2 === 0)) return 0;
            while ((a1 % 2 === 0) && (b1 % 2 === 0)) { a1 = a1 / 2; b1 = b1 / 2; }
            while ((a2 % 2 === 0) && (b2 % 2 === 0)) { a2 = a2 / 2; b2 = b2 / 2; }
            while (Math.abs(a1) > 562 || Math.abs(b1) > 562) { a1 = floorShr1(a1); b1 = floorShr1(b1); }
            while (Math.abs(a2) > 562 || Math.abs(b2) > 562) { a2 = floorShr1(a2); b2 = floorShr1(b2); }
            var e1 = a1 * a1 + 2 * b1 * b1;
            var e2 = a2 * a2 + 2 * b2 * b2;
            if (e1 <= 0 || e2 <= 0) return 0;
            var ep = a1 * a2 + 2 * b1 * b2;
            return cleanZero(Math.floor((10000 * ep * ep) / (e1 * e2)));
          }
          /* Rosetta clause bound: S74.BalancedP0P6_Coalition */
          var CEIL_SQ53 = 94906265;
          var CEIL_B_NORM53 = 67108863;
          var CEIL_MUL53 = 54794158;
          var KEYSTONE_PRIMES = [7, 17, 23, 31, 41, 47, 71, 73];
          var SMALL_PRIMES = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113];
          function isKeystonePrime(p) {
            /* @dqf:L44 [= MESH] */
            for (var i = 0; i < KEYSTONE_PRIMES.length; i++) {
              if ((KEYSTONE_PRIMES[i] === p)) {
                return true;
              }
            }
            return false;
          }
          function factorKeystones(normIn) {
            /* @dqf:L55 [= MESH] */
            var normVal = cleanZero(Math.trunc(normIn));
            if ((normVal === 0)) {
              return { "pins": [], "text": "0 (Null Cone)" };
            }
            var signStr = ((normVal > 0) ? "+" : "-");
            var rem = Math.abs(normVal);
            var parts = [];
            var pinsHit = [];
            var p2 = 0;
            var _wbCap_1 = 64, _wbCnt_1 = 0;
            while ((((rem & 1) === 0) && (rem > 0))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.lattice_cover: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              p2 = (p2 + 1);
              rem = cleanZero(Math.trunc((rem) / 2));
            }
            if ((p2 > 0)) {
              parts.push(((p2 === 1) ? "2" : ("2^" + p2)));
            }
            for (var i = 0; i < SMALL_PRIMES.length; i++) {
              var pr = SMALL_PRIMES[i];
              var cnt = 0;
              var _wbCap_2 = 64, _wbCnt_2 = 0;
              while (((rem % pr) === 0)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.lattice_cover: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                cnt = (cnt + 1);
                rem = truncDivV3(rem, pr);
              }
              if ((cnt > 0)) {
                var isK = isKeystonePrime(pr);
                if (isK) {
                  pinsHit.push(pr);
                }
                parts.push(((isK ? (("*" + pr) + "*") : String(pr)) + ((cnt > 1) ? ("^" + cnt) : "")));
              }
            }
            if ((rem > 1)) {
              parts.push(String(rem));
            }
            return { "pins": pinsHit, "text": (signStr + parts.join(" * ")) };
          }
          function scoreGatesBps(gateStates) {
            /* @dqf:L95 [= MESH] */
            var n = (gateStates ? gateStates.length : 0);
            if ((n <= 0)) {
              return { "bps": 0, "taps": [], "band": "red", "passCnt": 0, "warnCnt": 0, "hasBlock": false, "mask": 0 };
            }
            var fullTap = truncDivV3(10000, n);
            var warnTap = cleanZero(Math.trunc(((fullTap * 4142)) / 10000));
            var taps = [];
            var sum = 0;
            var passCnt = 0;
            var warnCnt = 0;
            var hasBlock = false;
            var mask = 0;
            for (var i = 0; i < n; i++) {
              var st = (((typeof (gateStates[i])) === "string") ? gateStates[i] : gateStates[i].st);
              if ((st === "pass")) {
                var tp = (((i === (n - 1)) && (passCnt === (n - 1))) ? (10000 - sum) : fullTap);
                taps.push(tp);
                sum = (sum + tp);
                passCnt = (passCnt + 1);
                if ((i < 30)) {
                  mask = (mask | (((1) | 0) << (i)));
                }
              } else if ((st === "warn")) {
                taps.push(warnTap);
                sum = (sum + warnTap);
                warnCnt = (warnCnt + 1);
              } else if ((st === "block")) {
                taps.push(0);
                hasBlock = true;
              } else {
                taps.push(0);
              }
            }
            var greenPassMin = Math.max(1, (n - 1));
            var band = ((hasBlock || (sum < fullTap)) ? "red" : (((passCnt >= greenPassMin) && (sum >= (fullTap * greenPassMin))) ? "green" : "amber"));
            return { "bps": sum, "taps": taps, "band": band, "passCnt": passCnt, "warnCnt": warnCnt, "hasBlock": hasBlock, "mask": (hasBlock ? (-1) : mask) };
          }
          function formatMaskBits(mask, prefix) {
            /* @dqf:L146 [= MESH] */
            var pfx = (prefix || "G");
            var m = ((mask) | 0);
            if ((m <= 0)) {
              return "0";
            }
            var tags = [];
            for (var b = 0; b < 30; b++) {
              if (((m & (((1) | 0) << (b))) !== 0)) {
                tags.push((pfx + (b + 1)));
              }
            }
            return tags.join("+");
          }
          function gateRank(st) {
            /* @dqf:L163 [= MESH] */
            if ((st === "pass")) {
              return 2;
            }
            if ((st === "warn")) {
              return 1;
            }
            return 0;
          }
          function joinGateRails(memberGateArrays, opts) {
            /* @dqf:L175 [= MESH] */
            var cfg = (opts || {});
            var rails = (Array.isArray(memberGateArrays) ? memberGateArrays : []);
            if (((!rails.length) || (!Array.isArray(rails[0])))) {
              return { "gates": [], "score": scoreGatesBps([]) };
            }
            var stickyMap = Object.create(null);
            var stickyList = (cfg.stickyBlockGates || []);
            for (var s = 0; s < stickyList.length; s++) {
              stickyMap[cleanZero(Math.trunc(stickyList[s]))] = 1;
            }
            var gateCount = rails[0].length;
            var joined = [];
            for (var gi = 0; gi < gateCount; gi++) {
              var bestRank = (-1);
              var bestSt = "off";
              var winnerIdx = 0;
              var passCnt = 0;
              var warnCnt = 0;
              var blockCnt = 0;
              var firstBlockIdx = (-1);
              var gateId = ("G" + (gi + 1));
              for (var mi = 0; mi < rails.length; mi++) {
                var cell = ((rails[mi] && (rails[mi][gi] !== undefined)) ? rails[mi][gi] : "off");
                var st = (((typeof (cell)) === "string") ? cell : String((cell.st || "off")));
                if (((((typeof (cell)) === "object") && cell) && cell.id)) {
                  gateId = String(cell.id);
                }
                if ((st === "block")) {
                  blockCnt = (blockCnt + 1);
                  if ((firstBlockIdx < 0)) {
                    firstBlockIdx = mi;
                  }
                } else {
                  if ((st === "pass")) {
                    passCnt = (passCnt + 1);
                  } else if ((st === "warn")) {
                    warnCnt = (warnCnt + 1);
                  }
                  var rk = gateRank(st);
                  if ((rk > bestRank)) {
                    bestRank = rk;
                    bestSt = st;
                    winnerIdx = mi;
                  }
                }
              }
              if (((blockCnt > 0) && (stickyMap[gi] || (bestRank <= 0)))) {
                bestSt = "block";
                winnerIdx = firstBlockIdx;
              }
              joined.push({ "index": gi, "id": gateId, "st": bestSt, "winnerIndex": winnerIdx, "passCount": passCnt, "warnCount": warnCnt, "blockCount": blockCnt });
            }
            return { "railCount": rails.length, "gates": joined, "score": scoreGatesBps(joined) };
          }
          function synthesizeBalancedPair(aIn, bIn) {
            /* @dqf:L250 [= MESH] */
            var a = assertSafeNonNegZeroInt(aIn, "lattice_cover.synthesizeBalancedPair.a");
            var b = assertSafeNonNegZeroInt(bIn, "lattice_cover.synthesizeBalancedPair.b");
            if (((Math.abs(a) > CEIL_MUL53) || (Math.abs(b) > cleanZero(Math.trunc((CEIL_MUL53) / 2))))) {
              throw new RangeError("53-bit balanced coalition ceiling exceeded in synthesizeBalancedPair.");
            }
            var z1 = [cleanZero(a), cleanZero(b)];
            var z2 = [cleanZero((2 * b)), cleanZero(a)];
            var sumP = [cleanZero((a + (2 * b))), cleanZero((a + b))];
            var diffP = [cleanZero(((2 * b) - a)), cleanZero((a - b))];
            var n1 = cleanZero(((a * a) - ((2 * b) * b)));
            return { "z1": z1, "z2": z2, "norm1": n1, "norm2": cleanZero(((-2) * n1)), "crosstalk": cleanZero(((z1[0] * z2[0]) - ((2 * z1[1]) * z2[1]))), "sumPair": sumP, "sumNorm": cleanZero(((sumP[0] * sumP[0]) - ((2 * sumP[1]) * sumP[1]))), "diffPair": diffP, "diffNorm": cleanZero(((diffP[0] * diffP[0]) - ((2 * diffP[1]) * diffP[1]))) };
          }
          function normalizeCandidate(raw, idx, L02) {
            /* @dqf:L276 [= MESH] */
            var a = cleanZero(Math.trunc(((raw.a !== undefined) ? raw.a : (raw.pair ? raw.pair[0] : 0))));
            var b = cleanZero(Math.trunc(((raw.b !== undefined) ? raw.b : (raw.pair ? raw.pair[1] : 0))));
            if (((Math.abs(a) > CEIL_SQ53) || (Math.abs(b) > CEIL_B_NORM53))) {
              throw new RangeError((((("53-bit norm ceiling (a<=94,906,265, b<=67,108,863) exceeded in lattice_cover candidate (" + a) + ",") + b) + ")."));
            }
            var mask = (raw.blocked ? (-1) : ((raw.mask) | 0));
            if ((raw.gates && (raw.mask === undefined))) {
              var gs = scoreGatesBps(raw.gates);
              mask = gs.mask;
            }
            var norm = ((a * a) - ((2 * b) * b));
            var syr = (L02 ? L02.encodeFull(a, b, false) : { "crcV2": 0, "dSnap": 0, "lRad": 0 });
            var kf = factorKeystones(norm);
            var basalHits = ((raw.basalHits !== undefined) ? cleanZero(Math.trunc(raw.basalHits)) : (((L02 && ((typeof (L02.isBasal44)) === "function")) && L02.isBasal44(a, b)) ? 1 : 0));
            return { "id": String(((raw.id !== undefined) ? raw.id : ("C" + idx))), "a": a, "b": b, "mask": mask, "norm": norm, "crcV2": syr.crcV2, "dSnap": syr.dSnap, "lRad": (syr.crcV2 + (2 * syr.dSnap)), "pins": kf.pins, "factorsText": kf.text, "basalHits": basalHits, "warnCount": cleanZero(Math.trunc((raw.warnCount || 0))), "cost": cleanZero(Math.trunc(((raw.cost !== undefined) ? raw.cost : (Math.abs(a) + Math.abs(b))))) };
          }
          function evaluateCompositeBundle(membersIn, opts) {
            /* @dqf:L312 [= MESH] */
            var cfg = (opts || {});
            var L02 = l02Port.ops;
            var rawList = (Array.isArray(membersIn) ? membersIn : []);
            var members = [];
            var gateRails = [];
            var allHaveGates = (rawList.length > 0);
            var sumA = 0;
            var sumB = 0;
            var unionMask = 0;
            var hasNeg = false;
            var hasPos = false;
            var pinCounts = Object.create(null);
            var sharedPins = [];
            for (var i = 0; i < rawList.length; i++) {
              var normItem = normalizeCandidate(rawList[i], i, L02);
              members.push(normItem);
              sumA = (sumA + normItem.a);
              sumB = (sumB + normItem.b);
              if ((normItem.mask > 0)) {
                unionMask = (unionMask | normItem.mask);
              }
              if ((normItem.norm < 0)) {
                hasNeg = true;
              }
              if ((normItem.norm > 0)) {
                hasPos = true;
              }
              for (var p = 0; p < normItem.pins.length; p++) {
                var kp = normItem.pins[p];
                pinCounts[kp] = ((pinCounts[kp] || 0) + 1);
              }
              if (Array.isArray(rawList[i].gates)) {
                gateRails.push(rawList[i].gates);
              } else {
                allHaveGates = false;
              }
            }
            if (((Math.abs(sumA) > CEIL_SQ53) || (Math.abs(sumB) > CEIL_B_NORM53))) {
              throw new RangeError("53-bit norm ceiling (a<=94,906,265, b<=67,108,863) exceeded in evaluateCompositeBundle sum.");
            }
            var crosstalkSum = 0;
            for (var cp = 0; cp < members.length; cp++) {
              for (var cq = (cp + 1); cq < members.length; cq++) {
                if (((((Math.abs(members[cp].a) <= CEIL_MUL53) && (Math.abs(members[cq].a) <= CEIL_MUL53)) && (Math.abs(members[cp].b) <= CEIL_MUL53)) && (Math.abs(members[cq].b) <= CEIL_MUL53))) {
                  crosstalkSum = (crosstalkSum + Math.abs(((members[cp].a * members[cq].a) - ((2 * members[cp].b) * members[cq].b))));
                } else {
                  crosstalkSum = (crosstalkSum + 1);
                }
              }
            }
            for (var k = 0; k < KEYSTONE_PRIMES.length; k++) {
              var prm = KEYSTONE_PRIMES[k];
              if (((pinCounts[prm] || 0) >= 2)) {
                sharedPins.push(prm);
              }
            }
            var sumNorm = ((sumA * sumA) - ((2 * sumB) * sumB));
            var sumSyr = (L02 ? L02.encodeFull(sumA, sumB, false) : { "crcV2": 0, "dSnap": 0, "lRad": 0 });
            var sumKf = factorKeystones(sumNorm);
            var joinedRails = (allHaveGates ? joinGateRails(gateRails, cfg) : null);
            if ((joinedRails && (joinedRails.score.mask >= 0))) {
              unionMask = joinedRails.score.mask;
            }
            return { "k": members.length, "members": members, "sumPair": [cleanZero(sumA), cleanZero(sumB)], "sumNorm": cleanZero(sumNorm), "sumGate": [sumSyr.crcV2, sumSyr.dSnap], "sumLrad": (sumSyr.crcV2 + (2 * sumSyr.dSnap)), "sumKeystones": sumKf, "unionMask": ((joinedRails && joinedRails.score.hasBlock) ? (-1) : unionMask), "straddle": Boolean((hasNeg && hasPos)), "crosstalkSum": cleanZero(crosstalkSum), "zeroCrosstalk": (crosstalkSum === 0), "sharedPins": sharedPins, "railJoin": joinedRails };
          }
          function hasPairConflict(items, conflictMap) {
            /* @dqf:L401 [= MESH] */
            for (var p = 0; p < items.length; p++) {
              for (var q = (p + 1); q < items.length; q++) {
                if (conflictMap[((items[p].id + "||") + items[q].id)]) {
                  return true;
                }
              }
            }
            return false;
          }
          function buildCoverSol(indices, pool, targetMask, targetSumDsnap, conflictMap, L02) {
            /* @dqf:L414 [= MESH] */
            var k = indices.length;
            var sumA = 0;
            var sumB = 0;
            var sumCost = 0;
            var warnCnt = 0;
            var sumLrad = 0;
            var sumAbsNorm = 0;
            var basalCnt = 0;
            var hasNeg = false;
            var hasPos = false;
            var pinCounts = Object.create(null);
            var sharedPins = [];
            var items = [];
            var ids = [];
            for (var t = 0; t < k; t++) {
              var it = pool[indices[t]];
              items.push(it);
              ids.push(it.id);
              sumA = (sumA + it.a);
              sumB = (sumB + it.b);
              sumCost = (sumCost + it.cost);
              warnCnt = (warnCnt + it.warnCount);
              sumLrad = (sumLrad + it.lRad);
              sumAbsNorm = (sumAbsNorm + Math.abs(it.norm));
              basalCnt = (basalCnt + it.basalHits);
              if ((it.norm < 0)) {
                hasNeg = true;
              }
              if ((it.norm > 0)) {
                hasPos = true;
              }
              for (var pi = 0; pi < it.pins.length; pi++) {
                var pv = it.pins[pi];
                pinCounts[pv] = ((pinCounts[pv] || 0) + 1);
              }
            }
            for (var pk = 0; pk < KEYSTONE_PRIMES.length; pk++) {
              var kp = KEYSTONE_PRIMES[pk];
              if (((pinCounts[kp] || 0) >= 2)) {
                sharedPins.push(kp);
              }
            }
            var sumSyr = (((L02 && (Math.abs(sumA) <= CEIL_SQ53)) && (Math.abs(sumB) <= CEIL_B_NORM53)) ? L02.encodeFull(sumA, sumB, false) : { "crcV2": 0, "dSnap": (-1) });
            var sumConeMatch = (sumSyr.dSnap === targetSumDsnap);
            var straddle = Boolean((hasNeg && hasPos));
            var conflicted = hasPairConflict(items, conflictMap);
            var crosstalkSum = 0;
            for (var cp = 0; cp < items.length; cp++) {
              for (var cq = (cp + 1); cq < items.length; cq++) {
                if (((((Math.abs(items[cp].a) <= CEIL_MUL53) && (Math.abs(items[cq].a) <= CEIL_MUL53)) && (Math.abs(items[cp].b) <= CEIL_MUL53)) && (Math.abs(items[cq].b) <= CEIL_MUL53))) {
                  crosstalkSum = (crosstalkSum + Math.abs(((items[cp].a * items[cq].a) - ((2 * items[cp].b) * items[cq].b))));
                } else {
                  crosstalkSum = (crosstalkSum + 1);
                }
              }
            }
            var sumNorm53 = (((Math.abs(sumA) <= CEIL_SQ53) && (Math.abs(sumB) <= CEIL_B_NORM53)) ? cleanZero(((sumA * sumA) - ((2 * sumB) * sumB))) : 0);
            return { "k": k, "ids": ids, "items": items, "unionMask": targetMask, "sumA": cleanZero(sumA), "sumB": cleanZero(sumB), "sumNorm": sumNorm53, "sumPair": [cleanZero(sumA), cleanZero(sumB)], "sumGate": [sumSyr.crcV2, sumSyr.dSnap], "sumConeMatch": sumConeMatch, "straddle": straddle, "crosstalkSum": cleanZero(crosstalkSum), "zeroCrosstalk": (crosstalkSum === 0), "sharedPins": sharedPins, "sumLrad": sumLrad, "sumAbsNorm": sumAbsNorm, "basalCnt": basalCnt, "warnCnt": warnCnt, "sumCost": sumCost, "conflicted": conflicted };
          }
          function compareCoverSols(u, v, rankMode) {
            /* @dqf:L506 [= MESH] */
            if ((u.k !== v.k)) {
              return (u.k - v.k);
            }
            if ((u.conflicted !== v.conflicted)) {
              return (u.conflicted ? 1 : (-1));
            }
            if ((rankMode === "lrad")) {
              if ((u.sumLrad !== v.sumLrad)) {
                return (u.sumLrad - v.sumLrad);
              }
              if ((u.sumAbsNorm !== v.sumAbsNorm)) {
                return (u.sumAbsNorm - v.sumAbsNorm);
              }
              return (u.sumCost - v.sumCost);
            }
            if ((rankMode === "cost")) {
              if ((u.sumCost !== v.sumCost)) {
                return (u.sumCost - v.sumCost);
              }
              if ((u.sumLrad !== v.sumLrad)) {
                return (u.sumLrad - v.sumLrad);
              }
              return (u.sumAbsNorm - v.sumAbsNorm);
            }
            if ((rankMode === "crosstalk")) {
              if ((u.crosstalkSum !== v.crosstalkSum)) {
                return (u.crosstalkSum - v.crosstalkSum);
              }
            }
            if ((u.straddle !== v.straddle)) {
              return (u.straddle ? (-1) : 1);
            }
            if ((u.sumConeMatch !== v.sumConeMatch)) {
              return (u.sumConeMatch ? (-1) : 1);
            }
            if ((u.sharedPins.length !== v.sharedPins.length)) {
              return (v.sharedPins.length - u.sharedPins.length);
            }
            if ((u.warnCnt !== v.warnCnt)) {
              return (u.warnCnt - v.warnCnt);
            }
            if ((u.zeroCrosstalk !== v.zeroCrosstalk)) {
              return (u.zeroCrosstalk ? (-1) : 1);
            }
            if ((u.sumLrad !== v.sumLrad)) {
              return (u.sumLrad - v.sumLrad);
            }
            if ((u.basalCnt !== v.basalCnt)) {
              return (v.basalCnt - u.basalCnt);
            }
            if ((u.sumAbsNorm !== v.sumAbsNorm)) {
              return (u.sumAbsNorm - v.sumAbsNorm);
            }
            return (u.sumCost - v.sumCost);
          }
          function solveBitmaskCover(opts) {
            /* @dqf:L565 [= MESH] */
            var cfg = (opts || {});
            var L02 = l02Port.ops;
            var targetMask = ((((cfg.targetMask !== undefined) ? cfg.targetMask : 15)) | 0);
            if ((targetMask <= 0)) {
              throw new RangeError("targetMask must be a positive integer bitmask.");
            }
            var minimalOnly = (cfg.minimalOnly !== false);
            var rankMode = (cfg.rankMode || "rosetta");
            var targetSumDsnap = ((cfg.targetSumDsnap !== undefined) ? cleanZero(Math.trunc(cfg.targetSumDsnap)) : 4);
            var maxK = clampIntV3((cfg.maxK || 3), 1, 4);
            var requireAnchor = Boolean(((cfg.requireAnchor && (cfg.anchorId !== undefined)) && (cfg.anchorId !== null)));
            var anchorId = (requireAnchor ? String(cfg.anchorId) : "");
            var conflictMap = Object.create(null);
            var rawConflicts = (cfg.conflicts || []);
            for (var ci = 0; ci < rawConflicts.length; ci++) {
              var pair = rawConflicts[ci];
              if ((pair && (pair.length >= 2))) {
                var kAB = ((String(pair[0]) + "||") + String(pair[1]));
                var kBA = ((String(pair[1]) + "||") + String(pair[0]));
                conflictMap[kAB] = 1;
                conflictMap[kBA] = 1;
              }
            }
            var rawList = (cfg.candidates || []);
            var pool = [];
            var seenIds = Object.create(null);
            if (requireAnchor) {
              var foundAnchor = null;
              for (var ai = 0; ai < rawList.length; ai++) {
                var candA = normalizeCandidate(rawList[ai], ai, L02);
                if ((candA.id === anchorId)) {
                  foundAnchor = candA;
                  break;
                }
              }
              if (((!foundAnchor) || (foundAnchor.mask < 0))) {
                return { "anchorBlocked": true, "targetMask": targetMask, "counts": [0, 0, 0], "minK": 0, "solutions": [] };
              }
              foundAnchor.effMask = (foundAnchor.mask & targetMask);
              seenIds[foundAnchor.id] = 1;
              pool.push(foundAnchor);
            }
            for (var i = 0; i < rawList.length; i++) {
              var c = normalizeCandidate(rawList[i], i, L02);
              if ((seenIds[c.id] || (c.mask < 0))) {
                continue;
              }
              var eff = (c.mask & targetMask);
              if ((eff === 0)) {
                continue;
              }
              c.effMask = eff;
              seenIds[c.id] = 1;
              pool.push(c);
            }
            var sols = [];
            var c1 = 0;
            var c2 = 0;
            var c3 = 0;
            var c4 = 0;
            var n = pool.length;
            for (var i1 = 0; i1 < n; i1++) {
              if ((requireAnchor && (i1 !== 0))) {
                continue;
              }
              if ((pool[i1].effMask === targetMask)) {
                sols.push(buildCoverSol([i1], pool, targetMask, targetSumDsnap, conflictMap, L02));
                c1 = (c1 + 1);
              }
            }
            if ((maxK >= 2)) {
              for (var a = 0; a < n; a++) {
                if ((requireAnchor && (a !== 0))) {
                  break;
                }
                var ma = pool[a].effMask;
                if ((minimalOnly && (ma === targetMask))) {
                  continue;
                }
                for (var b = (a + 1); b < n; b++) {
                  var mb = pool[b].effMask;
                  if ((minimalOnly && (mb === targetMask))) {
                    continue;
                  }
                  var mab = (ma | mb);
                  if ((mab === targetMask)) {
                    if ((((!minimalOnly) || ((requireAnchor && (a === 0)) && (ma === 0))) || ((mab !== ma) && (mab !== mb)))) {
                      sols.push(buildCoverSol([a, b], pool, targetMask, targetSumDsnap, conflictMap, L02));
                      c2 = (c2 + 1);
                    }
                  }
                }
              }
            }
            if ((maxK >= 3)) {
              for (var x = 0; x < n; x++) {
                if ((requireAnchor && (x !== 0))) {
                  break;
                }
                var mx = pool[x].effMask;
                if ((minimalOnly && (mx === targetMask))) {
                  continue;
                }
                for (var y = (x + 1); y < n; y++) {
                  var my = pool[y].effMask;
                  if ((minimalOnly && (my === targetMask))) {
                    continue;
                  }
                  var mxy = (mx | my);
                  if ((minimalOnly && (mxy === targetMask))) {
                    continue;
                  }
                  if (((minimalOnly && (!requireAnchor)) && ((mxy === mx) || (mxy === my)))) {
                    continue;
                  }
                  for (var z = (y + 1); z < n; z++) {
                    var mz = pool[z].effMask;
                    if (((mxy | mz) !== targetMask)) {
                      continue;
                    }
                    if (minimalOnly) {
                      var dropXOk = (((requireAnchor && (x === 0)) && (mx === 0)) ? ((((my | mz) === targetMask) && (my !== targetMask)) && (mz !== targetMask)) : ((my | mz) !== targetMask));
                      if ((((!dropXOk) || ((mx | mz) === targetMask)) || (mxy === targetMask))) {
                        continue;
                      }
                    }
                    sols.push(buildCoverSol([x, y, z], pool, targetMask, targetSumDsnap, conflictMap, L02));
                    c3 = (c3 + 1);
                  }
                }
              }
            }
            if ((maxK >= 4)) {
              for (var x4 = 0; x4 < n; x4++) {
                if ((requireAnchor && (x4 !== 0))) {
                  break;
                }
                var mx4 = pool[x4].effMask;
                if ((minimalOnly && (mx4 === targetMask))) {
                  continue;
                }
                for (var y4 = (x4 + 1); y4 < n; y4++) {
                  var my4 = pool[y4].effMask;
                  if ((minimalOnly && (my4 === targetMask))) {
                    continue;
                  }
                  var mxy4 = (mx4 | my4);
                  if ((minimalOnly && (mxy4 === targetMask))) {
                    continue;
                  }
                  for (var z4 = (y4 + 1); z4 < n; z4++) {
                    var mz4 = pool[z4].effMask;
                    if ((minimalOnly && (mz4 === targetMask))) {
                      continue;
                    }
                    var mxyz4 = (mxy4 | mz4);
                    if ((minimalOnly && (mxyz4 === targetMask))) {
                      continue;
                    }
                    for (var w4 = (z4 + 1); w4 < n; w4++) {
                      var mw4 = pool[w4].effMask;
                      if (((mxyz4 | mw4) !== targetMask)) {
                        continue;
                      }
                      if (minimalOnly) {
                        var sub3A = (((my4 | mz4) | mw4) === targetMask);
                        var sub3B = (((mx4 | mz4) | mw4) === targetMask);
                        var sub3C = (((mx4 | my4) | mw4) === targetMask);
                        var dropAnch4Ok = (((requireAnchor && (x4 === 0)) && (mx4 === 0)) ? (((sub3A && ((my4 | mz4) !== targetMask)) && ((my4 | mw4) !== targetMask)) && ((mz4 | mw4) !== targetMask)) : (!sub3A));
                        if (((((!dropAnch4Ok) || sub3B) || sub3C) || (mxyz4 === targetMask))) {
                          continue;
                        }
                      }
                      sols.push(buildCoverSol([x4, y4, z4, w4], pool, targetMask, targetSumDsnap, conflictMap, L02));
                      c4 = (c4 + 1);
                    }
                  }
                }
              }
            }
            for (var si = 1; si < sols.length; si++) {
              var curSol = sols[si];
              var sj = (si - 1);
              var _wbCap_3 = 65536, _wbCnt_3 = 0;
              while (((sj >= 0) && (compareCoverSols(curSol, sols[sj], rankMode) < 0))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.lattice_cover: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                sols[(sj + 1)] = sols[sj];
                sj = (sj - 1);
              }
              sols[(sj + 1)] = curSol;
            }
            var minK = ((c1 > 0) ? 1 : ((c2 > 0) ? 2 : ((c3 > 0) ? 3 : ((c4 > 0) ? 4 : 0))));
            return { "anchorBlocked": false, "targetMask": targetMask, "counts": ((maxK >= 4) ? [c1, c2, c3, c4] : [c1, c2, c3]), "minK": minK, "solutions": sols };
          }
          function encodeCoverSpec(problemSpec) {
            /* @dqf:L780 [% LEVER] */
            var res = solveBitmaskCover(problemSpec);
            if ((!res.solutions.length)) {
              throw new Error(("No valid bitmask cover exists for targetMask=" + res.targetMask));
            }
            var top = res.solutions[0];
            var members = [];
            for (var i = 0; i < top.items.length; i++) {
              var it = top.items[i];
              members.push({ "id": it.id, "a": it.a, "b": it.b, "mask": it.effMask });
            }
            return { "targetMask": res.targetMask, "k": top.k, "ids": top.ids, "members": members, "straddle": top.straddle, "sumConeMatch": top.sumConeMatch, "sharedPins": top.sharedPins };
          }
          function decodeCoverWitness(witness) {
            /* @dqf:L804 [% LEVER] */
            var unionMask = 0;
            var sumA = 0;
            var sumB = 0;
            var list = ((witness && witness.members) ? witness.members : []);
            for (var i = 0; i < list.length; i++) {
              unionMask = (unionMask | ((list[i].mask) | 0));
              sumA = (sumA + cleanZero(Math.trunc(list[i].a)));
              sumB = (sumB + cleanZero(Math.trunc(list[i].b)));
            }
            return { "unionMask": unionMask, "sumPair": [cleanZero(sumA), cleanZero(sumB)], "k": list.length };
          }
          function verifyCompiledBrick() {
            var spec = { "targetMask": 15, "candidates": [{ "id": "R_A", "a": 5, "b": 4, "mask": 3 }, { "id": "R_C", "a": 9, "b": 2, "mask": 12 }, { "id": "R_B", "a": 21, "b": 14, "mask": 12 }, { "id": "R_RED", "a": 3, "b": 2, "mask": 1 }] };
            var res = solveBitmaskCover(spec);
            if (!((((res.minK === 2) && (res.counts[1] === 2)) && (res.counts[2] === 0)))) return false;
            var best = res.solutions[0];
            if (!((best.ids.join("+") === "R_A+R_B"))) return false;
            if (!(((best.straddle && best.sumConeMatch) && (best.sharedPins[0] === 7)))) return false;
            var w = encodeCoverSpec(spec);
            var d = decodeCoverWitness(w);
            if (!((((d.unionMask === 15) && (d.sumPair[0] === 26)) && (d.sumPair[1] === 18)))) return false;
            var sc = scoreGatesBps(["pass", "pass", "pass", "pass"]);
            var scWarn = scoreGatesBps(["pass", "warn", "off", "off"]);
            if (!(((sc.bps === 10000) && (scWarn.bps === 3535)))) return false;
            var jr = joinGateRails([["pass", "block", "warn", "off"], ["off", "pass", "off", "pass"]]);
            if (!((((jr.score.bps === 8535) && (!jr.score.hasBlock)) && (jr.gates[1].st === "pass")))) return false;
            var jrSticky = joinGateRails([["block", "pass", "pass", "pass"], ["pass", "pass", "pass", "pass"]], { "stickyBlockGates": [0] });
            if (!((jrSticky.score.hasBlock && (jrSticky.gates[0].st === "block")))) return false;
            var comp = evaluateCompositeBundle([{ "id": "R_A", "a": 5, "b": 4, "gates": ["pass", "pass", "block", "off"] }, { "id": "R_B", "a": 21, "b": 14, "gates": ["off", "off", "pass", "pass"] }]);
            if (!((((((comp.sumPair[0] === 26) && (comp.sumPair[1] === 18)) && comp.straddle) && (comp.unionMask === 15)) && (comp.railJoin.score.bps === 10000)))) return false;
            var bal = synthesizeBalancedPair(17, 12);
            if (!((((((((bal.z2[0] === 24) && (bal.z2[1] === 17)) && (bal.crosstalk === 0)) && (bal.sumPair[0] === 41)) && (bal.sumPair[1] === 29)) && (bal.sumNorm === (-1))) && (bal.diffNorm === (-1))))) return false;
            var k4Res = solveBitmaskCover({ "targetMask": 15, "maxK": 4, "candidates": [{ "id": "Q1", "a": 17, "b": 12, "mask": 1 }, { "id": "Q2", "a": 24, "b": 17, "mask": 2 }, { "id": "Q3", "a": 7, "b": 5, "mask": 4 }, { "id": "Q4", "a": 10, "b": 7, "mask": 8 }] });
            if (!((((k4Res.minK === 4) && (k4Res.counts[3] === 1)) && (k4Res.solutions[0].k === 4)))) return false;
            var bad67M = false;
            try {
              evaluateCompositeBundle([{ "id": "B_OVF", "a": 1, "b": 70000000, "mask": 1 }]);
            } catch (eb) {
              bad67M = (eb instanceof RangeError);
            }
            if (!(bad67M)) return false;
            return true;
          }
          var _opsObj = {
            KEYSTONE_PRIMES: KEYSTONE_PRIMES,
            factorKeystones: factorKeystones,
            scoreGatesBps: scoreGatesBps,
            formatMaskBits: formatMaskBits,
            joinGateRails: joinGateRails,
            synthesizeBalancedPair: synthesizeBalancedPair,
            evaluateCompositeBundle: evaluateCompositeBundle,
            solveBitmaskCover: solveBitmaskCover
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeCoverSpec,
            decode: decodeCoverWitness,
            KEYSTONE_PRIMES: KEYSTONE_PRIMES,
            factorKeystones: factorKeystones,
            scoreGatesBps: scoreGatesBps,
            formatMaskBits: formatMaskBits,
            joinGateRails: joinGateRails,
            synthesizeBalancedPair: synthesizeBalancedPair,
            evaluateCompositeBundle: evaluateCompositeBundle,
            solveBitmaskCover: solveBitmaskCover,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_lattice_cover);
    })();

    return DQF;
  }

  install_lattice_cover._dqfInstallId = "install_lattice_cover";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_lattice_cover);
  }
  if (root && root.DQF) {
    root.DQF.install_lattice_cover = install_lattice_cover;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_lattice_cover: install_lattice_cover };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
