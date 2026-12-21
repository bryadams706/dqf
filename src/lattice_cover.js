/* ============================================================================
 * @dqf/lattice-cover (src/lattice_cover.js) — Brick 3C
 * Pure Computer-Architecture Bitwise Minimum Set-Cover Solver (k <= 3) &
 * Orthogonal Z[sqrt(2)] Lattice Ranker:
 *   1. Keystone Split-Prime Norm Factorizer ({7, 17, 23, 31, 41, 47, 71, 73})
 *   2. Gate-Proportional 10,000-bps Scorer (Silver-Ratio 1,035-bps Partial Credit)
 *   3. Exact Irredundant Bitmask Cover Solver (Fault Syndromes, Test Vectors, LUTs)
 *      ranked by Null-Cone Straddling, D_snap Closure, Shared Keystones & L_rad.
 * Requires: @dqf/l02-tape (works in both 53-bit-only and ZInt builds).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfLatticeCoverModule(root) {
  "use strict";

  function install_lattice_cover(DQF) {
    var CEIL_SQ53 = 94906265;
    var KEYSTONE_PRIMES = [7, 17, 23, 31, 41, 47, 71, 73];
    var SMALL_PRIMES = [
      3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
      53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113
    ];

    function isKeystonePrime(p) {
      for (var i = 0; i < KEYSTONE_PRIMES.length; i++) {
        if (KEYSTONE_PRIMES[i] === p) return true;
      }
      return false;
    }

    // Trial factorize integer Z[sqrt(2)] norm and extract Keystone split-prime pins (p == +-1 mod 8)
    function factorKeystones(normIn) {
      var normVal = Math.trunc(normIn);
      if (normVal === 0) return { pins: [], text: "0 (Null Cone)" };
      var signStr = normVal > 0 ? "+" : "-";
      var rem = Math.abs(normVal);
      var parts = [];
      var pinsHit = [];
      var p2 = 0;
      while ((rem & 1) === 0 && rem > 0) {
        p2++;
        rem = Math.trunc(rem / 2);
      }
      if (p2 > 0) parts.push(p2 === 1 ? "2" : ("2^" + p2));
      for (var i = 0; i < SMALL_PRIMES.length; i++) {
        var pr = SMALL_PRIMES[i];
        var cnt = 0;
        while (rem % pr === 0) {
          cnt++;
          rem = Math.trunc(rem / pr);
        }
        if (cnt > 0) {
          var isK = isKeystonePrime(pr);
          if (isK) pinsHit.push(pr);
          parts.push((isK ? ("*" + pr + "*") : String(pr)) + (cnt > 1 ? ("^" + cnt) : ""));
        }
      }
      if (rem > 1) parts.push(String(rem));
      return { pins: pinsHit, text: signStr + parts.join(" * ") };
    }

    // Strict Gate-Proportional 10,000-bps Scorer over N-gate status arrays ("pass" | "warn" | "block" | "off")
    // For 4 gates: pass = 2,500 bps (4 * 2,500 == 10,000 bps == (1,0)), warn = 1,035 bps (round(2500 * (-1,1)))
    function scoreGatesBps(gateStates) {
      var n = gateStates ? gateStates.length : 0;
      if (n <= 0) return { bps: 0, taps: [], band: "red", passCnt: 0, warnCnt: 0, hasBlock: false, mask: 0 };
      var fullTap = Math.trunc(10000 / n);
      var warnTap = Math.trunc((fullTap * 4142) / 10000);
      var taps = [];
      var sum = 0, passCnt = 0, warnCnt = 0, hasBlock = false, mask = 0;
      for (var i = 0; i < n; i++) {
        var st = typeof gateStates[i] === "string" ? gateStates[i] : gateStates[i].st;
        if (st === "pass") {
          var tp = (i === n - 1 && passCnt === n - 1) ? (10000 - sum) : fullTap;
          taps.push(tp);
          sum += tp;
          passCnt++;
          if (i < 30) mask |= (1 << i);
        } else if (st === "warn") {
          taps.push(warnTap);
          sum += warnTap;
          warnCnt++;
        } else if (st === "block") {
          taps.push(0);
          hasBlock = true;
        } else {
          taps.push(0);
        }
      }
      var greenPassMin = Math.max(1, n - 1);
      var band = (hasBlock || sum < fullTap)
        ? "red"
        : ((passCnt >= greenPassMin && sum >= fullTap * greenPassMin) ? "green" : "amber");
      return {
        bps: sum,
        taps: taps,
        band: band,
        passCnt: passCnt,
        warnCnt: warnCnt,
        hasBlock: hasBlock,
        mask: hasBlock ? -1 : mask
      };
    }

    function formatMaskBits(mask, prefix) {
      var pfx = prefix || "G";
      var m = mask | 0;
      if (m <= 0) return "0";
      var tags = [];
      for (var b = 0; b < 30; b++) {
        if ((m & (1 << b)) !== 0) tags.push(pfx + (b + 1));
      }
      return tags.join("+");
    }

    // Disjunctive Multi-Rail Gate Lattice Join: off (0) < warn (1) < pass (2)
    // Unblocked partner rails rescue gates blocked on another rail, except indices in opts.stickyBlockGates.
    function gateRank(st) {
      if (st === "pass") return 2;
      if (st === "warn") return 1;
      return 0;
    }

    function joinGateRails(memberGateArrays, opts) {
      var cfg = opts || {};
      var rails = Array.isArray(memberGateArrays) ? memberGateArrays : [];
      if (!rails.length || !Array.isArray(rails[0])) {
        return { gates: [], score: scoreGatesBps([]) };
      }
      var stickyMap = Object.create(null);
      var stickyList = cfg.stickyBlockGates || [];
      for (var s = 0; s < stickyList.length; s++) stickyMap[Math.trunc(stickyList[s])] = 1;

      var gateCount = rails[0].length;
      var joined = [];
      for (var gi = 0; gi < gateCount; gi++) {
        var bestRank = -1;
        var bestSt = "off";
        var winnerIdx = 0;
        var passCnt = 0, warnCnt = 0, blockCnt = 0, firstBlockIdx = -1;
        var gateId = "G" + (gi + 1);

        for (var mi = 0; mi < rails.length; mi++) {
          var cell = rails[mi] && rails[mi][gi] !== undefined ? rails[mi][gi] : "off";
          var st = typeof cell === "string" ? cell : String(cell.st || "off");
          if (typeof cell === "object" && cell && cell.id) gateId = String(cell.id);
          if (st === "block") {
            blockCnt++;
            if (firstBlockIdx < 0) firstBlockIdx = mi;
          } else {
            if (st === "pass") passCnt++;
            else if (st === "warn") warnCnt++;
            var rk = gateRank(st);
            if (rk > bestRank) {
              bestRank = rk;
              bestSt = st;
              winnerIdx = mi;
            }
          }
        }

        if (blockCnt > 0 && (stickyMap[gi] || bestRank <= 0)) {
          bestSt = "block";
          winnerIdx = firstBlockIdx;
        }

        joined.push({
          index: gi,
          id: gateId,
          st: bestSt,
          winnerIndex: winnerIdx,
          passCount: passCnt,
          warnCount: warnCnt,
          blockCount: blockCnt
        });
      }

      return {
        railCount: rails.length,
        gates: joined,
        score: scoreGatesBps(joined)
      };
    }

    var l02OpsRef = null;

    function evaluateCompositeBundle(membersIn, opts) {
      var cfg = opts || {};
      var L02 = l02OpsRef;
      var rawList = Array.isArray(membersIn) ? membersIn : [];
      var members = [];
      var gateRails = [];
      var allHaveGates = rawList.length > 0;
      var sumA = 0, sumB = 0, unionMask = 0;
      var hasNeg = false, hasPos = false;
      var pinCounts = Object.create(null);
      var sharedPins = [];

      for (var i = 0; i < rawList.length; i++) {
        var normItem = normalizeCandidate(rawList[i], i, L02);
        members.push(normItem);
        sumA += normItem.a;
        sumB += normItem.b;
        if (normItem.mask > 0) unionMask |= normItem.mask;
        if (normItem.norm < 0) hasNeg = true;
        if (normItem.norm > 0) hasPos = true;
        for (var p = 0; p < normItem.pins.length; p++) {
          var kp = normItem.pins[p];
          pinCounts[kp] = (pinCounts[kp] || 0) + 1;
        }
        if (Array.isArray(rawList[i].gates)) gateRails.push(rawList[i].gates);
        else allHaveGates = false;
      }

      if (Math.abs(sumA) > CEIL_SQ53 || Math.abs(sumB) > CEIL_SQ53) {
        throw new RangeError("53-bit ceiling 94,906,265 exceeded in evaluateCompositeBundle sum.");
      }

      for (var k = 0; k < KEYSTONE_PRIMES.length; k++) {
        var prime = KEYSTONE_PRIMES[k];
        if ((pinCounts[prime] || 0) >= 2) sharedPins.push(prime);
      }

      var sumNorm = sumA * sumA - 2 * sumB * sumB;
      var sumSyr = L02 ? L02.encodeFull(sumA, sumB, false) : { crcV2: 0, dSnap: 0, lRad: 0 };
      var sumKf = factorKeystones(sumNorm);
      var joinedRails = allHaveGates ? joinGateRails(gateRails, cfg) : null;
      if (joinedRails && joinedRails.score.mask >= 0) {
        unionMask = joinedRails.score.mask;
      }

      return {
        k: members.length,
        members: members,
        sumPair: [sumA, sumB],
        sumNorm: sumNorm,
        sumGate: [sumSyr.crcV2, sumSyr.dSnap],
        sumLrad: sumSyr.crcV2 + 2 * sumSyr.dSnap,
        sumKeystones: sumKf,
        unionMask: joinedRails && joinedRails.score.hasBlock ? -1 : unionMask,
        straddle: Boolean(hasNeg && hasPos),
        sharedPins: sharedPins,
        railJoin: joinedRails
      };
    }

    function normalizeCandidate(raw, idx, L02) {
      var a = Math.trunc(raw.a !== undefined ? raw.a : (raw.pair ? raw.pair[0] : 0));
      var b = Math.trunc(raw.b !== undefined ? raw.b : (raw.pair ? raw.pair[1] : 0));
      if (Math.abs(a) > CEIL_SQ53 || Math.abs(b) > CEIL_SQ53) {
        throw new RangeError("53-bit ceiling 94,906,265 exceeded in lattice_cover candidate (" + a + "," + b + ").");
      }
      var mask = raw.blocked ? -1 : (raw.mask | 0);
      if (raw.gates && raw.mask === undefined) {
        var gs = scoreGatesBps(raw.gates);
        mask = gs.mask;
      }
      var norm = a * a - 2 * b * b;
      var syr = L02 ? L02.encodeFull(a, b, false) : { crcV2: 0, dSnap: 0, lRad: 0 };
      var kf = factorKeystones(norm);
      var basalHits = raw.basalHits !== undefined
        ? Math.trunc(raw.basalHits)
        : ((L02 && typeof L02.isBasal44 === "function" && L02.isBasal44(a, b)) ? 1 : 0);
      return {
        id: String(raw.id !== undefined ? raw.id : ("C" + idx)),
        a: a,
        b: b,
        mask: mask,
        norm: norm,
        crcV2: syr.crcV2,
        dSnap: syr.dSnap,
        lRad: syr.crcV2 + 2 * syr.dSnap,
        pins: kf.pins,
        factorsText: kf.text,
        basalHits: basalHits,
        warnCount: Math.trunc(raw.warnCount || 0),
        cost: Math.trunc(raw.cost !== undefined ? raw.cost : (Math.abs(a) + Math.abs(b)))
      };
    }

    // Exact Irredundant Bitwise Set-Cover Solver (k = 1..3) with Rosetta L12/S08 Orthogonal Lattice Ranking
    function solveBitmaskCover(opts) {
      var cfg = opts || {};
      var L02 = l02OpsRef;
      var targetMask = (cfg.targetMask !== undefined ? cfg.targetMask : 15) | 0;
      if (targetMask <= 0) throw new RangeError("targetMask must be a positive integer bitmask.");
      var minimalOnly = cfg.minimalOnly !== false;
      var rankMode = cfg.rankMode || "rosetta"; // "rosetta" | "lrad" | "cost"
      var targetSumDsnap = cfg.targetSumDsnap !== undefined ? Math.trunc(cfg.targetSumDsnap) : 4;
      var maxK = Math.min(3, Math.max(1, Math.trunc(cfg.maxK || 3)));
      var requireAnchor = Boolean(cfg.requireAnchor && cfg.anchorId !== undefined && cfg.anchorId !== null);
      var anchorId = requireAnchor ? String(cfg.anchorId) : "";

      var conflictMap = Object.create(null);
      var rawConflicts = cfg.conflicts || [];
      for (var ci = 0; ci < rawConflicts.length; ci++) {
        var pair = rawConflicts[ci];
        if (pair && pair.length >= 2) {
          var kAB = String(pair[0]) + "||" + String(pair[1]);
          var kBA = String(pair[1]) + "||" + String(pair[0]);
          conflictMap[kAB] = 1;
          conflictMap[kBA] = 1;
        }
      }

      var rawList = cfg.candidates || [];
      var pool = [];
      var seenIds = Object.create(null);

      // Place anchor at pool[0] when requireAnchor is active
      if (requireAnchor) {
        var foundAnchor = null;
        for (var ai = 0; ai < rawList.length; ai++) {
          var candA = normalizeCandidate(rawList[ai], ai, L02);
          if (candA.id === anchorId) { foundAnchor = candA; break; }
        }
        if (!foundAnchor || foundAnchor.mask < 0) {
          return { anchorBlocked: true, targetMask: targetMask, counts: [0, 0, 0], minK: 0, solutions: [] };
        }
        foundAnchor.effMask = foundAnchor.mask & targetMask;
        seenIds[foundAnchor.id] = 1;
        pool.push(foundAnchor);
      }

      for (var i = 0; i < rawList.length; i++) {
        var c = normalizeCandidate(rawList[i], i, L02);
        if (seenIds[c.id]) continue;
        if (c.mask < 0) continue;
        var eff = c.mask & targetMask;
        if (eff === 0) continue;
        c.effMask = eff;
        seenIds[c.id] = 1;
        pool.push(c);
      }

      var sols = [];
      var c1 = 0, c2 = 0, c3 = 0;
      var n = pool.length;

      function hasPairConflict(items) {
        for (var p = 0; p < items.length; p++) {
          for (var q = p + 1; q < items.length; q++) {
            if (conflictMap[items[p].id + "||" + items[q].id]) return true;
          }
        }
        return false;
      }

      function pushSol(indices) {
        var k = indices.length;
        var sumA = 0, sumB = 0, sumCost = 0, warnCnt = 0;
        var sumLrad = 0, sumAbsNorm = 0, basalCnt = 0;
        var hasNeg = false, hasPos = false;
        var pinCounts = Object.create(null);
        var sharedPins = [];
        var items = [];
        var ids = [];

        for (var t = 0; t < k; t++) {
          var it = pool[indices[t]];
          items.push(it);
          ids.push(it.id);
          sumA += it.a;
          sumB += it.b;
          sumCost += it.cost;
          warnCnt += it.warnCount;
          sumLrad += it.lRad;
          sumAbsNorm += Math.abs(it.norm);
          basalCnt += it.basalHits;
          if (it.norm < 0) hasNeg = true;
          if (it.norm > 0) hasPos = true;
          for (var pi = 0; pi < it.pins.length; pi++) {
            var pv = it.pins[pi];
            pinCounts[pv] = (pinCounts[pv] || 0) + 1;
          }
        }
        for (var pk = 0; pk < KEYSTONE_PRIMES.length; pk++) {
          var kp = KEYSTONE_PRIMES[pk];
          if ((pinCounts[kp] || 0) >= 2) sharedPins.push(kp);
        }

        var sumSyr = (L02 && Math.abs(sumA) <= CEIL_SQ53 && Math.abs(sumB) <= CEIL_SQ53)
          ? L02.encodeFull(sumA, sumB, false)
          : { crcV2: 0, dSnap: -1 };
        var sumConeMatch = (sumSyr.dSnap === targetSumDsnap);
        var straddle = Boolean(hasNeg && hasPos);
        var conflicted = hasPairConflict(items);

        if (k === 1) c1++;
        else if (k === 2) c2++;
        else c3++;

        sols.push({
          k: k,
          ids: ids,
          items: items,
          unionMask: targetMask,
          sumPair: [sumA, sumB],
          sumGate: [sumSyr.crcV2, sumSyr.dSnap],
          sumConeMatch: sumConeMatch,
          straddle: straddle,
          sharedPins: sharedPins,
          sumLrad: sumLrad,
          sumAbsNorm: sumAbsNorm,
          basalCnt: basalCnt,
          warnCnt: warnCnt,
          sumCost: sumCost,
          conflicted: conflicted
        });
      }

      // k = 1
      for (var i1 = 0; i1 < n; i1++) {
        if (requireAnchor && i1 !== 0) continue;
        if (pool[i1].effMask === targetMask) pushSol([i1]);
      }

      // k = 2
      if (maxK >= 2) {
        for (var a = 0; a < n; a++) {
          if (requireAnchor && a !== 0) break;
          var ma = pool[a].effMask;
          if (minimalOnly && ma === targetMask) continue;
          for (var b = a + 1; b < n; b++) {
            var mb = pool[b].effMask;
            if (minimalOnly && mb === targetMask) continue;
            var mab = ma | mb;
            if (mab === targetMask) {
              if (!minimalOnly || (requireAnchor && a === 0 && ma === 0) || (mab !== ma && mab !== mb)) {
                pushSol([a, b]);
              }
            }
          }
        }
      }

      // k = 3
      if (maxK >= 3) {
        for (var x = 0; x < n; x++) {
          if (requireAnchor && x !== 0) break;
          var mx = pool[x].effMask;
          if (minimalOnly && mx === targetMask) continue;
          for (var y = x + 1; y < n; y++) {
            var my = pool[y].effMask;
            if (minimalOnly && my === targetMask) continue;
            var mxy = mx | my;
            if (minimalOnly && mxy === targetMask) continue;
            if (minimalOnly && !requireAnchor && (mxy === mx || mxy === my)) continue;
            for (var z = y + 1; z < n; z++) {
              var mz = pool[z].effMask;
              if ((mxy | mz) !== targetMask) continue;
              if (minimalOnly) {
                var dropXOk = (requireAnchor && x === 0 && mx === 0)
                  ? ((my | mz) === targetMask && my !== targetMask && mz !== targetMask)
                  : ((my | mz) !== targetMask);
                if (!dropXOk) continue;
                if ((mx | mz) === targetMask) continue;
                if (mxy === targetMask) continue;
              }
              pushSol([x, y, z]);
            }
          }
        }
      }

      sols.sort(function (u, v) {
        if (u.k !== v.k) return u.k - v.k;
        if (u.conflicted !== v.conflicted) return u.conflicted ? 1 : -1;

        if (rankMode === "lrad") {
          if (u.sumLrad !== v.sumLrad) return u.sumLrad - v.sumLrad;
          if (u.sumAbsNorm !== v.sumAbsNorm) return u.sumAbsNorm - v.sumAbsNorm;
          return u.sumCost - v.sumCost;
        }
        if (rankMode === "cost") {
          if (u.sumCost !== v.sumCost) return u.sumCost - v.sumCost;
          if (u.sumLrad !== v.sumLrad) return u.sumLrad - v.sumLrad;
          return u.sumAbsNorm - v.sumAbsNorm;
        }
        // Default "rosetta": Orthogonal Z[sqrt(2)] Lattice Ranking
        if (u.straddle !== v.straddle) return u.straddle ? -1 : 1;
        if (u.sumConeMatch !== v.sumConeMatch) return u.sumConeMatch ? -1 : 1;
        if (u.sharedPins.length !== v.sharedPins.length) return v.sharedPins.length - u.sharedPins.length;
        if (u.warnCnt !== v.warnCnt) return u.warnCnt - v.warnCnt;
        if (u.sumLrad !== v.sumLrad) return u.sumLrad - v.sumLrad;
        if (u.basalCnt !== v.basalCnt) return v.basalCnt - u.basalCnt;
        if (u.sumAbsNorm !== v.sumAbsNorm) return u.sumAbsNorm - v.sumAbsNorm;
        return u.sumCost - v.sumCost;
      });

      var minK = c1 > 0 ? 1 : (c2 > 0 ? 2 : (c3 > 0 ? 3 : 0));
      return {
        anchorBlocked: false,
        targetMask: targetMask,
        counts: [c1, c2, c3],
        minK: minK,
        solutions: sols
      };
    }

    var coverOps = {
      KEYSTONE_PRIMES: KEYSTONE_PRIMES,
      factorKeystones: factorKeystones,
      scoreGatesBps: scoreGatesBps,
      formatMaskBits: formatMaskBits,
      joinGateRails: joinGateRails,
      evaluateCompositeBundle: evaluateCompositeBundle,
      solveBitmaskCover: solveBitmaskCover
    };

    function encodeCoverSpec(problemSpec) {
      var res = solveBitmaskCover(problemSpec);
      if (!res.solutions.length) throw new Error("No valid bitmask cover exists for targetMask=" + res.targetMask);
      var top = res.solutions[0];
      return {
        targetMask: res.targetMask,
        k: top.k,
        ids: top.ids,
        members: top.items.map(function (it) { return { id: it.id, a: it.a, b: it.b, mask: it.effMask }; }),
        straddle: top.straddle,
        sumConeMatch: top.sumConeMatch,
        sharedPins: top.sharedPins
      };
    }

    function decodeCoverWitness(witness) {
      var unionMask = 0, sumA = 0, sumB = 0;
      var list = witness && witness.members ? witness.members : [];
      for (var i = 0; i < list.length; i++) {
        unionMask |= (list[i].mask | 0);
        sumA += Math.trunc(list[i].a);
        sumB += Math.trunc(list[i].b);
      }
      return { unionMask: unionMask, sumPair: [sumA, sumB], k: list.length };
    }

    DQF.defineBrick({
      id: "dqf.lattice_cover",
      requires: ["dqf.l02_tape"],
      legacyAlias: "cover",
      doc: {
        summary: "Minkowski Z[sqrt(2)] bilinear coupling evaluator & minimal k<=4 gate-cover coalition solver.",
        in: "{ targetMask, candidates: [{ id, a, b, mask }] }",
        out: "canonical minimal coalition cover descriptor & disjunctive gate-rail score",
        guards: [
          "Bound coalition search to k <= 4 with deterministic tie-breaking on minimum Minkowski norm and lexical candidate IDs."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        l02OpsRef = ports["dqf.l02_tape"].ops;
        return {
          ops: coverOps,
          KEYSTONE_PRIMES: KEYSTONE_PRIMES,
          factorKeystones: factorKeystones,
          scoreGatesBps: scoreGatesBps,
          formatMaskBits: formatMaskBits,
          joinGateRails: joinGateRails,
          evaluateCompositeBundle: evaluateCompositeBundle,
          solveBitmaskCover: solveBitmaskCover,
          encode: encodeCoverSpec,
          decode: decodeCoverWitness,
          verify: function () {
            var spec = {
              targetMask: 15,
              candidates: [
                { id: "R_A", a: 5, b: 4, mask: 3 },
                { id: "R_C", a: 9, b: 2, mask: 12 },
                { id: "R_B", a: 21, b: 14, mask: 12 },
                { id: "R_RED", a: 3, b: 2, mask: 1 }
              ]
            };
            var res = solveBitmaskCover(spec);
            if (res.minK !== 2 || res.counts[1] !== 2 || res.counts[2] !== 0) return false;
            var best = res.solutions[0];
            if (best.ids.join("+") !== "R_A+R_B") return false;
            if (!best.straddle || !best.sumConeMatch || best.sharedPins[0] !== 7) return false;
            var w = encodeCoverSpec(spec);
            var d = decodeCoverWitness(w);
            if (d.unionMask !== 15 || d.sumPair[0] !== 26 || d.sumPair[1] !== 18) return false;
            var sc = scoreGatesBps(["pass", "pass", "pass", "pass"]);
            var scWarn = scoreGatesBps(["pass", "warn", "off", "off"]);
            if (sc.bps !== 10000 || scWarn.bps !== 3535) return false;
            var jr = joinGateRails([
              ["pass", "block", "warn", "off"],
              ["off", "pass", "off", "pass"]
            ]);
            if (jr.score.bps !== 8535 || jr.score.hasBlock || jr.gates[1].st !== "pass") return false;
            var jrSticky = joinGateRails([
              ["block", "pass", "pass", "pass"],
              ["pass", "pass", "pass", "pass"]
            ], { stickyBlockGates: [0] });
            if (!jrSticky.score.hasBlock || jrSticky.gates[0].st !== "block") return false;
            var comp = evaluateCompositeBundle([
              { id: "R_A", a: 5, b: 4, gates: ["pass", "pass", "block", "off"] },
              { id: "R_B", a: 21, b: 14, gates: ["off", "off", "pass", "pass"] }
            ]);
            return comp.sumPair[0] === 26 && comp.sumPair[1] === 18 && comp.straddle && comp.unionMask === 15 && comp.railJoin.score.bps === 10000;
          }
        };
      }
    }, install_lattice_cover);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_lattice_cover);
  }
  if (root.DQF) root.DQF.install_lattice_cover = install_lattice_cover;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_lattice_cover: install_lattice_cover };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
