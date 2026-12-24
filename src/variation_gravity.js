/* ============================================================================
 * @dqf/variation-gravity (src/variation_gravity.js) — Brick 4C (ARC-02 / ARC-03)
 * Reusable Zero-Float Bounded-Creativity, Topological Gravity, Register-Consonance,
 * FX-Style Motif Callback / Clue-Spike Limiter & Engagement Stabilizer Brick
 * (dqf.variation_gravity, VX1 40960..45055, 4,096 States, 32/32 1-Bit Chiral16 Heal).
 *
 * Bridges Music Lab composition laws (GX1/BX1 L01 [5858,2426,1005,711] gravity,
 * CLASS-12 consonance, FX1 (3,-2)% damped callback + lookahead limiter,
 * AMMANN_239 rhythm & [2426..4142 bps] band) into @dqf/bare-prose riddle
 * synthesis and multi-studio variation engines.
 *
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), DOM == 0, CLASS-01..22 compliant.
 * ============================================================================ */
(function initDqfVariationGravityModule(root) {
  "use strict";

  function install_variation_gravity(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_variation_gravity requires DQF.defineBrick.");
    }

    var CEIL_SQ53 = 94906265;
    var VX1_BASE = 40960;
    var VX1_SPAN = 4096;
    var VX1_LIMIT = 45056;
    var FLOOR_BPS = 2426;
    var CEILING_BPS = 4142;
    var WEYL_STRIDE_U32 = 2654435769;

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : cleanZero(n));
    }

    function popcount8(x) {
      var m = x & 255;
      var c = 0;
      while (m !== 0) {
        m &= (m - 1);
        c++;
      }
      return c;
    }

    // 16-bit reflected CRC (^ 54613 domain separator for VX1, 32/32 1-bit distinct syndromes)
    function crc16Vx1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 54613) & 65535;
    }

    function byteToHex2(bv) {
      var h = (bv & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    // Local 6-iter Ammann-Beenker [1 -> 1,0,1; 0 -> 1] fallback (239 steps, S17)
    function buildLocalAmmann239() {
      var word = [1];
      for (var it = 0; it < 6; it++) {
        var nxt = [];
        for (var i = 0; i < word.length; i++) {
          if (word[i] === 1) nxt.push(1, 0, 1);
          else nxt.push(1);
        }
        word = nxt;
      }
      return new Uint8Array(word);
    }

    DQF.defineBrick({
      id: "dqf.variation_gravity",
      legacyAlias: "variationGravity",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
      doc: {
        title: "12-Bit Bounded-Creativity, Topological Gravity & Prose Consonance Engine (VX1)",
        summary: "Bijective 12-bit VX1 Variation, Gravity & Prose Consonance Brick (40960..45055): steers phrase selection via L01 [5858,2426,1005,711] topological gravity, blocks bench-jargon rubs on human cast narratives, damps verbatim repeats, and stabilizes 3-act engagement in [2426..4142 bps].",
        in: "12-bit VX1 spec {freedomLevel, gravityPull, cadenceMode, rubGuard, delayEcho, limiterLook} or {beats, context, vxCode12, seedU32}",
        out: "Stabilized candidate selections, engagementBps receipt, reversible Weyl take state & 32-bit 1-bit self-healing VX1 patch hex",
        specRef: "PROC-02",
        rosettaRef: ["KERNEL", "L01", "L12", "S17", "S23", "S38"],
        patch: {
          prefix: "VX1",
          base: 40960,
          span: 4096,
          fields: [
            ["freedomLevel", 2],
            ["gravityPull", 2],
            ["cadenceMode", 3],
            ["rubGuard", 2],
            ["delayEcho", 2],
            ["limiterLook", 1]
          ]
        },
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.",
          "Echo code: c on decodeVx12 (CLASS-17), maintain 4096-state bijection across [40960..45055], and repair all 32/32 MSB-first 1-bit VX1 flips.",
          "Block bench-telemetry jargon rubs on human-cast narratives when rubGuard >= 1 (prose CLASS-12 equivalent) and preserve stepRev(stepFwd(s)) === s (CLASS-21)."
        ]
      },
      uiSpec: {
        socketKind: "prose_shaper",
        title: "VX1 Natural Prose & Creativity Shaper",
        patchPrefix: "VX1",
        controls: [
          { key: "freedomLevel", label: "Roam Freedom", kind: "select", offset: 0, min: 0, max: 3, def: 2, options: [[0, "0 - Top Lock"], [1, "1 - Top-2 Tight"], [2, "2 - Top-3 Balanced"], [3, "3 - Top-5 Wide"]] },
          { key: "gravityPull", label: "Topology Pull", kind: "range", offset: 1, min: 0, max: 3, def: 2 },
          { key: "cadenceMode", label: "Clause Cadence", kind: "select", offset: 2, min: 0, max: 7, def: 1, options: [[0, "0 - Short-Long-Short"], [1, "1 - Ammann-239"], [2, "2 - Odyssey Sweep"], [3, "3 - Crisp Noir"], [4, "4 - Flowing Stride"], [5, "5 - Ammann-Inv"], [6, "6 - Rising Build"], [7, "7 - Hook-Pivot-Close"]] },
          { key: "rubGuard", label: "Jargon Rub Guard", kind: "select", offset: 3, min: 0, max: 3, def: 2, options: [[0, "0 - Off (Bench OK)"], [1, "1 - Cast-Gated"], [2, "2 - Strict Physical"], [3, "3 - Genre-Strict"]] },
          { key: "delayEcho", label: "Act-3 Callback", kind: "select", offset: 4, min: 0, max: 3, def: 1, options: [[0, "0 - Dry"], [1, "1 - (3,-2)% Motif Echo"], [2, "2 - Wide Conjugate"], [3, "3 - Strong Anchor"]] },
          { key: "limiterLook", label: "Clue-Spike Limiter", kind: "select", offset: 5, min: 0, max: 1, def: 1, options: [[0, "0 - Bypass"], [1, "1 - Guard Back-to-Back"]] }
        ]
      },
      datum: function () {
        return {
          freedomLevel: 2,
          gravityPull: 2,
          cadenceMode: 1,
          rubGuard: 2,
          delayEcho: 1,
          limiterLook: 1
        };
      },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = (prngPort && prngPort.ops) ? prngPort.ops : {};
        var AMMANN = prngOps.AMMANN_239 || buildLocalAmmann239();

        var VX_PRESETS_4 = [
          {
            id: "natural_riddle_studio",
            label: "Natural Riddle Studio (Balanced Gravity + Human Consonance + Damped Act-3 Callback + Clue Limiter)",
            spec: { freedomLevel: 2, gravityPull: 2, cadenceMode: 1, rubGuard: 2, delayEcho: 1, limiterLook: 1 }
          },
          {
            id: "noir_thriller_tight",
            label: "Tight Noir / Heist (High Root Pull + Crisp Short Cadence + Zero-Spoiler Clamp)",
            spec: { freedomLevel: 1, gravityPull: 3, cadenceMode: 3, rubGuard: 2, delayEcho: 0, limiterLook: 1 }
          },
          {
            id: "sweeping_odyssey_arc",
            label: "Sweeping Odyssey Arc (Wide Roam + Let-Ring Subject Carry + Conjugate Callback)",
            spec: { freedomLevel: 3, gravityPull: 3, cadenceMode: 2, rubGuard: 2, delayEcho: 2, limiterLook: 1 }
          },
          {
            id: "ece_bench_literal",
            label: "Raw Engineering Bench (Locked Canonical + Technical Register Allowed)",
            spec: { freedomLevel: 0, gravityPull: 0, cadenceMode: 0, rubGuard: 0, delayEcho: 0, limiterLook: 0 }
          }
        ];

        // 2 + 2 + 3 + 2 + 2 + 1 == 12 bits -> exact 4096-state bijection [40960..45055]
        function encodeVx12(specIn) {
          if (typeof specIn === "number" && specIn >= VX1_BASE && specIn < VX1_LIMIT) {
            return Math.trunc(specIn);
          }
          var s = specIn || {};
          var free = clampInt(s.freedomLevel === undefined ? 2 : s.freedomLevel, 0, 3);
          var grav = clampInt(s.gravityPull === undefined ? 2 : s.gravityPull, 0, 3);
          var cad = clampInt(s.cadenceMode === undefined ? 1 : s.cadenceMode, 0, 7);
          var rub = clampInt(s.rubGuard === undefined ? 2 : s.rubGuard, 0, 3);
          var dly = clampInt(s.delayEcho === undefined ? 1 : s.delayEcho, 0, 3);
          var lim = clampInt(s.limiterLook === undefined ? 1 : s.limiterLook, 0, 1);
          var off12 = (free & 3) |
                      ((grav & 3) << 2) |
                      ((cad & 7) << 4) |
                      ((rub & 3) << 7) |
                      ((dly & 3) << 9) |
                      ((lim & 1) << 11);
          return VX1_BASE + off12;
        }

        function decodeVx12(codeIn) {
          var c = Math.trunc(codeIn);
          if (c < VX1_BASE || c >= VX1_LIMIT || c > CEIL_SQ53) {
            throw new RangeError("VX1 descriptor out of [40960..45055] range: " + c);
          }
          var off = c - VX1_BASE;
          return {
            code: c,
            freedomLevel: off & 3,
            gravityPull: (off >>> 2) & 3,
            cadenceMode: (off >>> 4) & 7,
            rubGuard: (off >>> 7) & 3,
            delayEcho: (off >>> 9) & 3,
            limiterLook: (off >>> 11) & 1
          };
        }

        function packVx1Hex(code12In) {
          var c = (typeof code12In === "object" && code12In !== null) ? encodeVx12(code12In) : Math.trunc(code12In);
          if (c < VX1_BASE || c >= VX1_LIMIT) {
            throw new RangeError("packVx1Hex expects code in [40960..45055].");
          }
          var tag = crc16Vx1(c);
          return "VX1" +
            byteToHex2((c >>> 8) & 255) +
            byteToHex2(c & 255) +
            byteToHex2((tag >>> 8) & 255) +
            byteToHex2(tag & 255);
        }

        function healVx1Hex(patchStr) {
          var clean = String(patchStr || "").trim().replace(/^VX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) {
            return { ok: false, code: VX1_BASE, decoded: decodeVx12(VX1_BASE), healedBit: -1, hex: "" };
          }
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) {
            buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16) & 255;
          }
          function checkBuf(b) {
            var w = ((b[0] << 8) | b[1]) & 65535;
            var t = ((b[2] << 8) | b[3]) & 65535;
            return w >= VX1_BASE && w < VX1_LIMIT && crc16Vx1(w) === t;
          }
          var healedBit = -1;
          if (!checkBuf(buf)) {
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = bit >>> 3;
              var mask = 1 << (7 - (bit & 7));
              buf[byteIdx] ^= mask;
              if (checkBuf(buf)) {
                healedBit = bit;
                break;
              }
              buf[byteIdx] ^= mask;
            }
            if (healedBit < 0) {
              var dVxF = decodeVx12(VX1_BASE);
              return { ok: false, valid: 0, healed: false, code: VX1_BASE, spec: dVxF, decoded: dVxF, healedBit: -1, flippedBit: -1, hex: "" };
            }
          }
          var validCode = ((buf[0] << 8) | buf[1]) & 65535;
          var dVxOk = decodeVx12(validCode);
          return {
            ok: true,
            valid: 1,
            healed: healedBit >= 0,
            code: validCode,
            spec: dVxOk,
            decoded: dVxOk,
            healedBit: healedBit,
            flippedBit: healedBit,
            hex: packVx1Hex(validCode)
          };
        }

        function mixLocalU32(u32In) {
          if (typeof prngOps.mixU32 === "function") return prngOps.mixU32(u32In >>> 0);
          var x = u32In >>> 0;
          x = (x ^ (x >>> 16)) >>> 0;
          x = Math.imul(x, 2146121005) >>> 0;
          x = (x ^ (x >>> 15)) >>> 0;
          x = Math.imul(x, 2221713035) >>> 0;
          return (x ^ (x >>> 16)) >>> 0;
        }

        // Datum-locked deterministic seed from passage (a, b) & Chiral16 tag16 (0 wire bytes)
        function deriveSeedU32(aIn, bIn, tag16In) {
          var a = Math.trunc(typeof aIn === "number" ? aIn : (aIn && aIn.toNumber ? aIn.toNumber() : 0));
          var b = Math.trunc(typeof bIn === "number" ? bIn : (bIn && bIn.toNumber ? bIn.toNumber() : 0));
          var tg = (Math.trunc(tag16In || 0) & 65535) >>> 0;
          var folded = (Math.imul(a | 0, 2246822519) ^ Math.imul(b | 0, 3266489917) ^ Math.imul(tg, 668265263)) >>> 0;
          return mixLocalU32(folded ^ WEYL_STRIDE_U32);
        }

        function stepTakeFwd(stateIn) {
          if (typeof stateIn === "number") {
            return typeof prngPort.stepFwd === "function"
              ? prngPort.stepFwd(stateIn >>> 0)
              : (((stateIn >>> 0) + WEYL_STRIDE_U32) >>> 0);
          }
          var s = stateIn || { seedU32: WEYL_STRIDE_U32, step: 0 };
          var nxt = typeof prngPort.stepFwd === "function"
            ? prngPort.stepFwd(s.seedU32 >>> 0)
            : (((s.seedU32 >>> 0) + WEYL_STRIDE_U32) >>> 0);
          return { seedU32: nxt, step: cleanZero(Math.trunc(s.step || 0) + 1) };
        }

        function stepTakeRev(stateIn) {
          if (typeof stateIn === "number") {
            return typeof prngPort.stepRev === "function"
              ? prngPort.stepRev(stateIn >>> 0)
              : (((stateIn >>> 0) - WEYL_STRIDE_U32) >>> 0);
          }
          var s = stateIn || { seedU32: WEYL_STRIDE_U32, step: 0 };
          var prv = typeof prngPort.stepRev === "function"
            ? prngPort.stepRev(s.seedU32 >>> 0)
            : (((s.seedU32 >>> 0) - WEYL_STRIDE_U32) >>> 0);
          return { seedU32: prv, step: cleanZero(Math.trunc(s.step || 0) - 1) };
        }

        // Prose CLASS-12 register-consonance check: blocks bench/legal jargon on human-cast stories
        function hasRegisterRub(cand, ctx, rubGuard) {
          if (rubGuard <= 0) return false;
          var reg = String((cand && cand.registerTag) || "physical");
          var hasHumanCast = Math.trunc((ctx && ctx.castFlag) || 0) > 0;
          if (rubGuard >= 2 && (reg === "bench" || reg === "legalese")) return true;
          if (rubGuard === 1 && hasHumanCast && (reg === "bench" || reg === "legalese")) return true;
          if (rubGuard === 3 && ctx && ctx.genreTag && cand && cand.genreTag && cand.genreTag !== ctx.genreTag) {
            return true;
          }
          return false;
        }

        // Target clause-length preference (0 = compact punch, 1 = flowing stride)
        function preferredClausePulse(cfg, seedU32, beatIdx) {
          var m = cfg.cadenceMode;
          if (m === 3) return 0;
          if (m === 4) return 1;
          if (m === 0) return beatIdx === 1 ? 1 : 0;
          if (m === 6) return beatIdx >= 1 ? 1 : 0;
          if (m === 7) return beatIdx === 1 ? 0 : 1;
          var aIdx = ((seedU32 >>> 0) + beatIdx * 17) % AMMANN.length;
          return m === 5 ? (AMMANN[aIdx] === 1 ? 0 : 1) : (AMMANN[aIdx] === 1 ? 1 : 0);
        }

        // Gravitational candidate picker using L01 [5858, 2426, 1005, 711] integer weights
        function selectWeightedSlot(candidates, contextIn, vxCode12In, seedU32In, beatIdxIn) {
          if (!Array.isArray(candidates) || candidates.length === 0) return null;
          var cfg = (typeof vxCode12In === "number" && vxCode12In >= VX1_BASE && vxCode12In < VX1_LIMIT)
            ? decodeVx12(vxCode12In)
            : decodeVx12(encodeVx12({}));

          var ctx = contextIn || {};
          var beatIdx = clampInt(beatIdxIn || 0, 0, 15);
          var seed = mixLocalU32(((seedU32In >>> 0) + Math.imul(beatIdx + 1, 1640531527)) >>> 0);
          var wL01 = (z2Ops && z2Ops.L01_WEIGHTS_BPS) ? z2Ops.L01_WEIGHTS_BPS : [5858, 2426, 1005, 711];
          var pullScale = 1 + cfg.gravityPull; // 1..4 integer pull amplifier
          var wantLong = preferredClausePulse(cfg, seed, beatIdx);
          var usedSigs = Array.isArray(ctx.usedSigs) ? ctx.usedSigs : [];
          var usedRoots = Array.isArray(ctx.usedRoots) ? ctx.usedRoots : [];
          var act1Motif = String(ctx.act1Motif || "");
          var prevClueBps = Math.trunc(ctx.prevClueBps || 0);

          var eligible = [];
          for (var i = 0; i < candidates.length; i++) {
            if (!hasRegisterRub(candidates[i], ctx, cfg.rubGuard)) {
              eligible.push({ idx: i, cand: candidates[i] });
            }
          }
          if (eligible.length === 0) {
            for (var fb = 0; fb < candidates.length; fb++) {
              eligible.push({ idx: fb, cand: candidates[fb] });
            }
          }

          var scored = [];
          for (var e = 0; e < eligible.length; e++) {
            var item = eligible[e];
            var c = item.cand || {};
            var topoHits = popcount8((c.topoMask || 0) & (ctx.topoMask || 0));
            var castHit = ((c.castMask || 0) !== 0 && ((c.castMask & (1 << (ctx.castFlag || 0))) !== 0)) ? 1 : 0;
            var lenPulse = (Math.trunc(c.wordCount || 6) >= 8) ? 1 : 0;
            var cadHit = (lenPulse === wantLong) ? 1 : 0;

            var gravScore = wL01[3]; // 711 bps base seed floor
            if (topoHits > 0) gravScore += Math.trunc(((wL01[0] + Math.min(2, topoHits - 1) * 600) * pullScale) / 3);
            if (castHit) gravScore += Math.trunc((wL01[1] * pullScale) / 3);
            if (cadHit) gravScore += wL01[2];

            // FX1 Delay / Anti-Clone penalty (exact sig OR shared verbRoot) & damped Act-3 callback bonus
            var sig = String(c.sig || c.id || item.idx);
            var vRoot = c.verbRoot ? String(c.verbRoot) : "";
            var hasRootEcho = Boolean(vRoot && usedRoots.indexOf(vRoot) >= 0);
            if (usedSigs.indexOf(sig) >= 0 || hasRootEcho) {
              gravScore = Math.max(100, gravScore - 5858);
            } else if (cfg.delayEcho >= 1 && beatIdx >= 2 && act1Motif && c.motifFamily === act1Motif) {
              gravScore += 1716 * cfg.delayEcho; // (3,-2)% damped callback resonance
            }

            // FX1 Lookahead Clue-Spike Limiter: prevent back-to-back >2500 bps giveaway hooks
            var clueBps = clampInt(c.clueBps || 1600, 200, 6000);
            if (cfg.limiterLook === 1 && prevClueBps >= 2500 && clueBps >= 2500) {
              gravScore = Math.max(120, gravScore - 3431);
            }

            scored.push({ idx: item.idx, cand: c, weight: Math.max(64, gravScore), sig: sig, verbRoot: vRoot, clueBps: clueBps });
          }

          scored.sort(function (x, y) {
            if (y.weight !== x.weight) return y.weight - x.weight;
            return x.idx - y.idx;
          });

          var poolCaps = [1, 2, 3, 5];
          var cap = Math.min(scored.length, poolCaps[cfg.freedomLevel]);
          if (cap <= 1) return scored[0];

          var totalW = 0;
          for (var k = 0; k < cap; k++) totalW += scored[k].weight;
          var draw = seed % totalW;
          var acc = 0;
          for (var pick = 0; pick < cap; pick++) {
            acc += scored[pick].weight;
            if (draw < acc) return scored[pick];
          }
          return scored[0];
        }

        // L01 [5858, 2426, 1005, 711] 3-Act prose engagement & spoiler-ceiling audit
        function scoreProseWindowBps(beatSigs, wordCounts, clueBpsArr, optVerbRoots) {
          var sigs = Array.isArray(beatSigs) ? beatSigs : [];
          var lens = Array.isArray(wordCounts) ? wordCounts : [];
          var clues = Array.isArray(clueBpsArr) ? clueBpsArr : [];
          var roots = Array.isArray(optVerbRoots) ? optVerbRoots : [];
          var n = sigs.length;
          if (n === 0) return { scoreBps: 0, cloneHits: 0, spoilerSpike: 0, inBand: false };

          var cloneHits = 0;
          var seen = Object.create(null);
          var seenRoots = Object.create(null);
          for (var i = 0; i < n; i++) {
            var k = String(sigs[i] || "");
            if (k && seen[k]) cloneHits++;
            if (k) seen[k] = 1;
            var rk = roots[i] ? String(roots[i]) : "";
            if (rk && seenRoots[rk]) cloneHits++;
            if (rk) seenRoots[rk] = 1;
          }
          var noveltyBps = cloneHits === 0 ? 3600 : Math.max(800, 3600 - cloneHits * 1600);

          var contourMoves = 0;
          for (var j = 1; j < lens.length; j++) {
            if (Math.abs(Math.trunc(lens[j]) - Math.trunc(lens[j - 1])) >= 2) contourMoves++;
          }
          var rhythmBps = Math.min(3900, 2100 + contourMoves * 850);

          var spoilerSpike = 0;
          var peakClue = 0;
          for (var c = 0; c < clues.length; c++) {
            var cb = Math.trunc(clues[c] || 1600);
            if (cb > peakClue) peakClue = cb;
            if (c > 0 && cb >= 2600 && Math.trunc(clues[c - 1] || 0) >= 2600) spoilerSpike++;
          }
          var clueContourBps = spoilerSpike > 0 ? 4800 : clampInt(peakClue + 900, 1800, 3800);
          var cadenceBps = n >= 3 ? 3400 : 2400;

          var w = (z2Ops && z2Ops.L01_WEIGHTS_BPS) ? z2Ops.L01_WEIGHTS_BPS : [5858, 2426, 1005, 711];
          var rawScore = Math.trunc(
            (noveltyBps * w[0] + rhythmBps * w[1] + clueContourBps * w[2] + cadenceBps * w[3]) / 10000
          );
          if (spoilerSpike > 0) rawScore = Math.max(rawScore, CEILING_BPS + 450);
          var scoreBps = clampInt(rawScore, 0, 10000);
          return {
            scoreBps: scoreBps,
            cloneHits: cloneHits,
            spoilerSpike: spoilerSpike,
            inBand: scoreBps >= FLOOR_BPS && scoreBps <= CEILING_BPS && cloneHits === 0 && spoilerSpike === 0
          };
        }

        // Multi-beat stabilizer: steps Weyl take rotor (up to 8 micro-rolls) until [2426..4142 bps] locks
        function stabilizeRiddlePlan(planSpec, vxCode12In, seedU32In) {
          var beats = (planSpec && Array.isArray(planSpec.beats)) ? planSpec.beats : [];
          var baseCtx = (planSpec && planSpec.context) || {};
          var vxCode = (typeof vxCode12In === "number" && vxCode12In >= VX1_BASE && vxCode12In < VX1_LIMIT)
            ? Math.trunc(vxCode12In)
            : encodeVx12(vxCode12In || {});
          var curState = { seedU32: (seedU32In === undefined ? WEYL_STRIDE_U32 : (seedU32In >>> 0)), step: 0 };
          var bestOut = null;

          for (var attempt = 0; attempt < 8; attempt++) {
            var picks = [];
            var sigs = [];
            var roots = [];
            var lens = [];
            var clues = [];
            var act1Motif = "";
            var prevClue = 0;

            for (var b = 0; b < beats.length; b++) {
              var slotPick = selectWeightedSlot(
                beats[b],
                {
                  topoMask: baseCtx.topoMask || 0,
                  castFlag: baseCtx.castFlag || 0,
                  genreTag: baseCtx.genreTag || "",
                  usedSigs: sigs,
                  usedRoots: roots,
                  act1Motif: act1Motif,
                  prevClueBps: prevClue
                },
                vxCode,
                curState.seedU32,
                b
              );
              if (slotPick) {
                picks.push(slotPick.idx);
                sigs.push(slotPick.sig);
                roots.push(slotPick.verbRoot || "");
                lens.push(Math.trunc((slotPick.cand && slotPick.cand.wordCount) || (b === 1 ? 10 : 7)));
                clues.push(slotPick.clueBps);
                if (b === 0 && slotPick.cand && slotPick.cand.motifFamily) {
                  act1Motif = String(slotPick.cand.motifFamily);
                }
                prevClue = slotPick.clueBps;
              } else {
                picks.push(0);
              }
            }

            var audit = scoreProseWindowBps(sigs, lens, clues, roots);
            var candidateOut = {
              picks: picks,
              seedU32: curState.seedU32,
              attemptsUsed: attempt + 1,
              vxCode12: vxCode,
              vxHex: packVx1Hex(vxCode),
              audit: audit
            };
            if (audit.inBand) return candidateOut;
            if (!bestOut || (audit.cloneHits < bestOut.audit.cloneHits)) {
              bestOut = candidateOut;
            }
            curState = stepTakeFwd(curState);
          }
          return bestOut;
        }

        function verifyVariationGravity() {
          // 1. Exhaustive 4,096 / 4,096 bijection & CLASS-17 .code parity across [40960..45055]
          for (var c = VX1_BASE; c < VX1_LIMIT; c++) {
            var dec = decodeVx12(c);
            if (dec.code !== c || encodeVx12(dec) !== c) return false;
          }
          // 2. Exhaustive 32 / 32 MSB-first 1-bit Chiral16 VX1 self-healing
          var refCode = VX1_BASE + 2202;
          var refHex = packVx1Hex(refCode);
          var raw4 = new Uint8Array(4);
          for (var bi = 0; bi < 4; bi++) {
            raw4[bi] = parseInt(refHex.slice(3 + bi * 2, 5 + bi * 2), 16);
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(raw4);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var badHex = "VX1" + byteToHex2(mut[0]) + byteToHex2(mut[1]) + byteToHex2(mut[2]) + byteToHex2(mut[3]);
            var healed = healVx1Hex(badHex);
            if (!healed.ok || healed.code !== refCode || healed.healedBit !== bit || healed.hex !== refHex) {
              return false;
            }
          }
          // 3. Reversible 16-step Weyl take stepper (0-bit drift, CLASS-21)
          var st0 = { seedU32: deriveSeedU32(17, 12, 23441), step: 0 };
          var cur = st0;
          for (var s = 0; s < 16; s++) cur = stepTakeFwd(cur);
          for (var r = 0; r < 16; r++) cur = stepTakeRev(cur);
          if (cur.seedU32 !== st0.seedU32 || cur.step !== 0) return false;

          // 4. Prose CLASS-12 consonance rub guard (blocks bench jargon on human cast)
          var rubPick = selectWeightedSlot(
            [
              { id: "bench_vec", sig: "vec", registerTag: "bench", topoMask: 2, castMask: 2, wordCount: 8, clueBps: 1800 },
              { id: "human_path", sig: "path", registerTag: "physical", topoMask: 2, castMask: 2, wordCount: 8, clueBps: 1800 }
            ],
            { topoMask: 2, castFlag: 1 },
            encodeVx12({ rubGuard: 2, freedomLevel: 0 }),
            st0.seedU32,
            0
          );
          if (!rubPick || rubPick.cand.id !== "human_path") return false;

          // 5. 3-Act anti-clone stabilization into [2426..4142 bps] & generative Weyl divergence
          var sampleSpec = {
            context: { topoMask: 2, castFlag: 1 },
            beats: [
              [
                { id: "a0", sig: "dup_open", registerTag: "physical", topoMask: 2, wordCount: 7, motifFamily: "road", clueBps: 1700 },
                { id: "a1", sig: "stride_open", registerTag: "physical", topoMask: 2, wordCount: 7, motifFamily: "road", clueBps: 1700 },
                { id: "a2", sig: "trail_open", registerTag: "physical", topoMask: 2, wordCount: 6, motifFamily: "road", clueBps: 1650 }
              ],
              [
                { id: "b0", sig: "dup_open", registerTag: "physical", topoMask: 2, wordCount: 11, clueBps: 1900 },
                { id: "b1", sig: "turn_mid", registerTag: "physical", topoMask: 2, wordCount: 11, clueBps: 1900 },
                { id: "b2", sig: "miles_mid", registerTag: "physical", topoMask: 2, wordCount: 10, clueBps: 1850 }
              ],
              [
                { id: "c0", sig: "home_close", registerTag: "physical", topoMask: 34, wordCount: 8, motifFamily: "road", clueBps: 1800 },
                { id: "c1", sig: "horizon_close", registerTag: "physical", topoMask: 34, wordCount: 9, motifFamily: "road", clueBps: 1750 }
              ]
            ]
          };
          var wideCode = encodeVx12({ freedomLevel: 3, gravityPull: 2, cadenceMode: 1, rubGuard: 2, delayEcho: 1, limiterLook: 1 });
          var planA = stabilizeRiddlePlan(sampleSpec, wideCode, st0.seedU32);
          if (!planA || !planA.audit || !planA.audit.inBand || planA.audit.cloneHits !== 0) return false;
          var diverged = false;
          var walk = st0;
          for (var w = 0; w < 6; w++) {
            walk = stepTakeFwd(walk);
            var planB = stabilizeRiddlePlan(sampleSpec, wideCode, walk.seedU32);
            if (!planB || !planB.audit || !planB.audit.inBand) return false;
            if (planB.picks.join(",") !== planA.picks.join(",")) diverged = true;
          }
          // 6. Cross-sentence verbRoot anti-echo guard (blocks "digs in" -> "dig in" stem echoes across distinct slot IDs)
          var rootGuardPick = selectWeightedSlot(
            [
              { id: "t2_dig", sig: "t2_dig", verbRoot: "dig_in", registerTag: "physical", topoMask: 12, wordCount: 16, clueBps: 1800 },
              { id: "t2_hold", sig: "t2_hold", verbRoot: "stand_locked", registerTag: "physical", topoMask: 12, wordCount: 16, clueBps: 1800 }
            ],
            { topoMask: 12, castFlag: 3, usedSigs: ["v02_rv"], usedRoots: ["dig_in"] },
            encodeVx12({ freedomLevel: 0, gravityPull: 2, rubGuard: 2 }),
            st0.seedU32,
            2
          );
          if (!rootGuardPick || rootGuardPick.cand.id !== "t2_hold") return false;
          return diverged;
        }

        return {
          encode: encodeVx12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return healVx1Hex(codeOrHex).decoded;
            return decodeVx12(codeOrHex);
          },
          stepFwd: stepTakeFwd,
          stepRev: stepTakeRev,
          ops: {
            VX1_BASE: VX1_BASE,
            VX1_SPAN: VX1_SPAN,
            PRESETS: VX_PRESETS_4,
            encodeVx12: encodeVx12,
            decodeVx12: decodeVx12,
            packVx1Hex: packVx1Hex,
            healVx1Hex: healVx1Hex,
            packPatchHex: packVx1Hex,
            unpackAndHealPatchHex: healVx1Hex,
            deriveSeedU32: deriveSeedU32,
            selectWeightedSlot: selectWeightedSlot,
            scoreProseWindowBps: scoreProseWindowBps,
            stabilizeRiddlePlan: stabilizeRiddlePlan
          },
          verify: verifyVariationGravity
        };
      }
    }, install_variation_gravity);
    return DQF;
  }

  install_variation_gravity._dqfInstallId = "install_variation_gravity";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_variation_gravity);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_variation_gravity(root.DQF);
  }
  if (root && root.DQF) {
    root.DQF.install_variation_gravity = install_variation_gravity;
  }
  if (typeof module === "object" && module && module.exports) {
    module.exports = { install_variation_gravity: install_variation_gravity };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
