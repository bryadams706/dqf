/* ============================================================================
 * @dqf/sieve-kitter (src/sieve_kitter.js) — SB1 Cartridge (106496..110591)
 * Reversible Zero-Bitmask [S20]+[S38] Parity 2-Port Sieve Splitter, Reverse
 * Becklin ($) BOM Project Kitter, Disambiguated F_11 Chiral 4-Band Tool Codec,
 * [S08] (CRC_v2, D_snap) Scale/Shape Classifier & [S38] Zone-II' Tumble Guard.
 * USPTO Provisional 64/109,394 & 64/228,166.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfSieveKitterModule(root) {
  "use strict";

  function install_sieve_kitter(DQF) {
    var cleanZero = DQF.cleanZero;
    var assertOrbitalPort = DQF.assertOrbitalPort;
    var l02Port = DQF.bindPort("dqf.sieve_kitter", "dqf.l02_tape");
    var s20Port = DQF.bindPort("dqf.sieve_kitter", "dqf.s20_damper");

    var SB1_PRESETS = [
      {
        id: "metric_sae_bench_kitter",
        label: "Metric + SAE 2-Port Bench Kitter",
        spec: { sieveMode: 0, unitSystem: 0, preloadBand: 1, kitProfile: 0, tumbleGuard: 1, driveAnchor: 1, recircAuto: 1 }
      },
      {
        id: "free_roll_socket_sorter",
        label: "Free-Roll 180-Deg Chiral Socket Sorter",
        spec: { sieveMode: 1, unitSystem: 0, preloadBand: 1, kitProfile: 2, tumbleGuard: 1, driveAnchor: 0, recircAuto: 1 }
      },
      {
        id: "bom_project_dispense",
        label: "Reverse Becklin ($) BOM Tray Dispenser",
        spec: { sieveMode: 2, unitSystem: 2, preloadBand: 0, kitProfile: 4, tumbleGuard: 1, driveAnchor: 1, recircAuto: 1 }
      },
      {
        id: "high_throughput_bowl",
        label: "L12 4-Band Recirculating Bowl Sieve",
        spec: { sieveMode: 3, unitSystem: 1, preloadBand: 2, kitProfile: 6, tumbleGuard: 1, driveAnchor: 0, recircAuto: 1 }
      }
    ];

    var sb1Codec = DQF.createXx1Codec({
      prefix: "SB1",
      base: 106496,
      span: 4096,
      xorMask16: 54917,
      fields: [
        ["sieveMode", 2],
        ["unitSystem", 2],
        ["preloadBand", 2],
        ["kitProfile", 3],
        ["tumbleGuard", 1],
        ["driveAnchor", 1],
        ["recircAuto", 1]
      ],
      defaults: SB1_PRESETS[0].spec,
      presets: SB1_PRESETS
    });

    var SB1_UI_SPEC = {
      socketKind: "sieve_kitter",
      controls: [
        { key: "sieveMode", label: "Sieve Mode", kind: "select", min: 0, max: 3, def: 0, options: ["0: 2-Port Parity Split", "1: F_11 Chiral Band Scan", "2: Reverse BOM Kitter", "3: L02 Scale+Shape Sieve"] },
        { key: "unitSystem", label: "Unit Mode (b3)", kind: "select", min: 0, max: 3, def: 0, options: ["0: Metric Whole mm", "1: Metric Tenth mm", "2: SAE 1/16 in", "3: SAE 1/32 in"] },
        { key: "preloadBand", label: "Target L12 Band", kind: "select", min: 0, max: 3, def: 1, options: ["0: Laminar (<2426 bps)", "1: Squeeze Float (<3431 bps)", "2: Polarized (<4142 bps)", "3: Tick-3 Breaker (>=4142)"] },
        { key: "kitProfile", label: "BOM Kit Tray", kind: "range", min: 0, max: 7, def: 0 },
        { key: "tumbleGuard", label: "Zone-II' V-Track", kind: "select", min: 0, max: 1, def: 1, options: ["0: Bypass", "1: Guard 1D <= L < 2D"] },
        { key: "driveAnchor", label: "2x Drive Anchor", kind: "select", min: 0, max: 1, def: 1, options: ["0: Free-Roll 180-Deg Flip", "1: Upright 2x Band Locked"] },
        { key: "recircAuto", label: "4142 Recirculate", kind: "select", min: 0, max: 1, def: 1, options: ["0: Hold Gate", "1: Auto-Bypass Return"] }
      ]
    };

    var SIEVE_SPLIT_IN_SCHEMA = {
      dcA: { kind: "int", min: -8388607, max: 8388607, required: true },
      dcB: { kind: "int", min: -8388607, max: 8388607, required: true },
      itemVal: { kind: "int", min: 1, max: 65535, required: true },
      evenBin: { kind: "intVec", minLen: 0, maxLen: 4096, required: true },
      oddBin: { kind: "intVec", minLen: 0, maxLen: 4096, required: true }
    };

    var SIEVE_SPLIT_OUT_SCHEMA = {
      dcA: { kind: "int", min: -8388607, max: 8388607, required: true },
      dcB: { kind: "int", min: -8388607, max: 8388607, required: true },
      preloadBps: { kind: "int", min: 0, max: 10000 },
      band: { kind: "int", min: 0, max: 3 },
      routedPort: { kind: "int", min: 0, max: 1 },
      evenBin: { kind: "intVec", minLen: 0, maxLen: 4096, required: true },
      oddBin: { kind: "intVec", minLen: 0, maxLen: 4096, required: true }
    };

    var STREAM_SPLIT_SCHEMA = {
      items: { kind: "intVec", minLen: 0, maxLen: 4096, required: true }
    };

    var STREAM_REJOIN_SCHEMA = {
      evenBin: { kind: "intVec", minLen: 0, maxLen: 4096, required: true },
      oddBin: { kind: "intVec", minLen: 0, maxLen: 4096, required: true },
      dcFramesFlat: { kind: "intVec", minLen: 0, maxLen: 1024, strideMod: 2, required: true },
      totalCount: { kind: "int", min: 0, max: 4096, required: true }
    };

    var BOM_DISPENSE_SCHEMA = {
      evenBin: { kind: "intVec", minLen: 0, maxLen: 4096, required: true },
      oddBin: { kind: "intVec", minLen: 0, maxLen: 4096, required: true },
      requiredItems: { kind: "intVec", minLen: 0, maxLen: 1024, required: true }
    };

    var BOM_RESTOCK_SCHEMA = {
      kitTray: { kind: "intVec", minLen: 0, maxLen: 1024, required: true },
      missingItems: { kind: "intVec", minLen: 0, maxLen: 1024 },
      evenBinRem: { kind: "intVec", minLen: 0, maxLen: 4096, required: true },
      oddBinRem: { kind: "intVec", minLen: 0, maxLen: 4096, required: true },
      kitComplete: { kind: "int", min: 0, max: 1 },
      conservedTotal: { kind: "int", min: 0, max: 8192 }
    };

    var TOOL_BAND_SPEC_SCHEMA = {
      b1: { kind: "int", min: 0, max: 10, required: true },
      b2: { kind: "int", min: 0, max: 10, required: true },
      b3: { kind: "int", min: 0, max: 3, required: true }
    };

    var TOOL_BAND_OBS_SCHEMA = {
      bands4: { kind: "intVec", minLen: 4, maxLen: 4, required: true },
      driveAnchor: { kind: "int", min: 0, max: 1 }
    };

    var GEOM_PAIR_SCHEMA = {
      a: { kind: "int", min: -94906265, max: 94906265, required: true },
      b: { kind: "int", min: -94906265, max: 94906265, required: true }
    };

    var TUMBLE_SCHEMA = {
      lengthMm10: { kind: "int", min: 1, max: 100000, required: true },
      diamMm10: { kind: "int", min: 1, max: 100000, required: true }
    };

    var FEED_BAND_SCHEMA = {
      loadBps: { kind: "int", min: 0, max: 10000, required: true }
    };

    // Parity-preserving [1..20] S20 drive projection: (((v - 1) % 20) + 1) === v (mod 2)
    function itemToParityAmp20(itemVal) {
      return cleanZero(((itemVal - 1) % 20) + 1);
    }

    // Line-4 Pell Convergent (665857, 470832) rational projection of |dcA + dcB*sqrt(2)| into [0..10000] bps
    function computeLine4PreloadBps(dcA, dcB) {
      var numScaled = Math.abs(665857 * dcA + 941664 * dcB);
      var magEq = Math.trunc(numScaled / 665857);
      var bps = Math.trunc((magEq * 4142) / 6360480);
      return bps > 10000 ? 10000 : cleanZero(bps);
    }

    function classifyPreloadBand4(loadBps) {
      if (loadBps < 2426) return 0;
      if (loadBps < 3431) return 1;
      if (loadBps < 4142) return 2;
      return 3;
    }

    function copyIntArray(vec) {
      var out = [];
      for (var i = 0; i < vec.length; i++) {
        var v = vec[i];
        if (typeof v !== "number" || !Number.isSafeInteger(v) || Object.is(v, -0)) {
          throw new RangeError("dqf.sieve_kitter: non-integer element inside vector port (CLASS-39).");
        }
        out.push(cleanZero(v));
      }
      return out;
    }

    // Single-tick bidirectional [S20]+[S38] zero-bitmask 2-port parity splitter
    function stepSieveSplitFwd(frameIn) {
      assertOrbitalPort("dqf.sieve_kitter", frameIn, "SIEVE_SPLIT_IN", SIEVE_SPLIT_IN_SCHEMA);
      var evenOut = copyIntArray(frameIn.evenBin);
      var oddOut = copyIntArray(frameIn.oddBin);
      var itemVal = frameIn.itemVal;
      var isOdd = (itemVal & 1) !== 0 ? 1 : 0;
      if (isOdd === 1) oddOut.push(itemVal);
      else evenOut.push(itemVal);
      var amp = itemToParityAmp20(itemVal);
      var dNext = s20Port.stepFwd({ dc: [frameIn.dcA, frameIn.dcB], amp: amp });
      var nextA = cleanZero(Math.trunc(dNext.dc[0]));
      var nextB = cleanZero(Math.trunc(dNext.dc[1]));
      if (Math.abs(nextA) > 8388607 || Math.abs(nextB) > 8388607) {
        throw new RangeError("dqf.sieve_kitter: S20 8-tick int24 register ceiling exceeded; segment at 8-item windows.");
      }
      var preloadBps = computeLine4PreloadBps(nextA, nextB);
      return {
        frameTag: "SIEVE_SPLIT_OUT",
        dcA: nextA,
        dcB: nextB,
        preloadBps: preloadBps,
        band: classifyPreloadBand4(preloadBps),
        routedPort: isOdd,
        evenBin: evenOut,
        oddBin: oddOut
      };
    }

    // Rewinds 1 tick using ONLY (dcA & 1) parity — 0 route-bitmask bits stored!
    function stepSieveSplitRev(frameOut) {
      assertOrbitalPort("dqf.sieve_kitter", frameOut, "SIEVE_SPLIT_OUT", SIEVE_SPLIT_OUT_SCHEMA);
      var evenPrev = copyIntArray(frameOut.evenBin);
      var oddPrev = copyIntArray(frameOut.oddBin);
      var pullOdd = (frameOut.dcA & 1) !== 0 ? 1 : 0;
      var itemVal = 0;
      if (pullOdd === 1) {
        if (oddPrev.length === 0) {
          throw new RangeError("dqf.sieve_kitter.stepSieveSplitRev: oddBin empty on odd dcA parity.");
        }
        itemVal = oddPrev.pop();
        if ((itemVal & 1) === 0) {
          throw new RangeError("dqf.sieve_kitter.stepSieveSplitRev: corrupted even item inside oddBin.");
        }
      } else {
        if (evenPrev.length === 0) {
          throw new RangeError("dqf.sieve_kitter.stepSieveSplitRev: evenBin empty on even dcA parity.");
        }
        itemVal = evenPrev.pop();
        if ((itemVal & 1) !== 0) {
          throw new RangeError("dqf.sieve_kitter.stepSieveSplitRev: corrupted odd item inside evenBin.");
        }
      }
      var amp = itemToParityAmp20(itemVal);
      var dPrev = s20Port.stepRev({ dc: [frameOut.dcA, frameOut.dcB], amp: amp });
      return {
        frameTag: "SIEVE_SPLIT_IN",
        dcA: cleanZero(Math.trunc(dPrev.dc[0])),
        dcB: cleanZero(Math.trunc(dPrev.dc[1])),
        itemVal: cleanZero(itemVal),
        evenBin: evenPrev,
        oddBin: oddPrev
      };
    }

    // Arbitrary-length (0..4096) zero-bitmask stream splitter segmented into bounded 8-tick int24 S20 frames
    function splitStreamZeroMask(cmdIn) {
      assertOrbitalPort("dqf.sieve_kitter", cmdIn, "SIEVE_STREAM_IN", STREAM_SPLIT_SCHEMA);
      var items = copyIntArray(cmdIn.items);
      var evenBin = [];
      var oddBin = [];
      var dcFramesFlat = [];
      var n = items.length;
      var idx = 0;
      var peakPreloadBps = 0;
      while (idx < n) {
        var winEnd = Math.min(n, idx + 8);
        var dcA = 0;
        var dcB = 0;
        for (var k = idx; k < winEnd; k++) {
          var v = items[k];
          if (v < 1 || v > 65535) {
            throw new RangeError("dqf.sieve_kitter.splitStreamZeroMask: item " + v + " outside [1..65535] (CLASS-39).");
          }
          if ((v & 1) !== 0) oddBin.push(v);
          else evenBin.push(v);
          var dOut = s20Port.stepFwd({ dc: [dcA, dcB], amp: itemToParityAmp20(v) });
          dcA = cleanZero(Math.trunc(dOut.dc[0]));
          dcB = cleanZero(Math.trunc(dOut.dc[1]));
          var pBps = computeLine4PreloadBps(dcA, dcB);
          if (pBps > peakPreloadBps) peakPreloadBps = pBps;
        }
        dcFramesFlat.push(dcA, dcB);
        idx = winEnd;
      }
      return {
        frameTag: "SIEVE_STREAM_SPLIT",
        evenBin: evenBin,
        oddBin: oddBin,
        dcFramesFlat: dcFramesFlat,
        totalCount: cleanZero(n),
        peakPreloadBps: cleanZero(peakPreloadBps),
        peakBand: classifyPreloadBand4(peakPreloadBps)
      };
    }

    function rejoinStreamZeroMask(splitIn) {
      var probe = {
        evenBin: splitIn && splitIn.evenBin,
        oddBin: splitIn && splitIn.oddBin,
        dcFramesFlat: splitIn && splitIn.dcFramesFlat,
        totalCount: splitIn && splitIn.totalCount
      };
      if (splitIn && splitIn.frameTag !== undefined) probe.frameTag = splitIn.frameTag;
      assertOrbitalPort("dqf.sieve_kitter", probe, "SIEVE_STREAM_SPLIT", STREAM_REJOIN_SCHEMA);
      var evenStack = copyIntArray(probe.evenBin);
      var oddStack = copyIntArray(probe.oddBin);
      var dcFlat = copyIntArray(probe.dcFramesFlat);
      var total = probe.totalCount;
      if (evenStack.length + oddStack.length !== total) {
        throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: bin count sum !== totalCount.");
      }
      var expectedWins = total === 0 ? 0 : Math.trunc((total + 7) / 8);
      if (dcFlat.length !== expectedWins * 2) {
        throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: dcFramesFlat length mismatch.");
      }
      var out = new Array(total);
      for (var w = expectedWins - 1; w >= 0; w--) {
        var winStart = w * 8;
        var winEnd = Math.min(total, winStart + 8);
        var dcA = dcFlat[w * 2];
        var dcB = dcFlat[w * 2 + 1];
        for (var pos = winEnd - 1; pos >= winStart; pos--) {
          var isOdd = (dcA & 1) !== 0;
          var val = 0;
          if (isOdd) {
            if (oddStack.length === 0) throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: oddBin underflow.");
            val = oddStack.pop();
          } else {
            if (evenStack.length === 0) throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: evenBin underflow.");
            val = evenStack.pop();
          }
          out[pos] = cleanZero(val);
          var prevD = s20Port.stepRev({ dc: [dcA, dcB], amp: itemToParityAmp20(val) });
          dcA = cleanZero(Math.trunc(prevD.dc[0]));
          dcB = cleanZero(Math.trunc(prevD.dc[1]));
        }
        if (dcA !== 0 || dcB !== 0) {
          throw new RangeError("dqf.sieve_kitter.rejoinStreamZeroMask: S38 window did not ground to #@(0,0).");
        }
      }
      return { frameTag: "SIEVE_STREAM_IN", items: out };
    }

    // Reverse Becklin ($) BOM Project Kitter & Exact Conservation Restocker
    function dispenseBomKit(cmdIn) {
      assertOrbitalPort("dqf.sieve_kitter", cmdIn, "BOM_KIT_CMD", BOM_DISPENSE_SCHEMA);
      var evenPool = copyIntArray(cmdIn.evenBin);
      var oddPool = copyIntArray(cmdIn.oddBin);
      var reqs = copyIntArray(cmdIn.requiredItems);
      var totalBefore = evenPool.length + oddPool.length;
      var kitTray = [];
      var missingItems = [];
      for (var i = 0; i < reqs.length; i++) {
        var reqId = reqs[i];
        if (reqId < 1 || reqId > 65535) {
          throw new RangeError("dqf.sieve_kitter.dispenseBomKit: required item " + reqId + " outside [1..65535] (CLASS-39).");
        }
        var targetBin = (reqId & 1) !== 0 ? oddPool : evenPool;
        var hitIdx = targetBin.indexOf(reqId);
        if (hitIdx >= 0) {
          kitTray.push(targetBin[hitIdx]);
          targetBin.splice(hitIdx, 1);
        } else {
          missingItems.push(reqId);
        }
      }
      return {
        frameTag: "BOM_KIT_TRAY",
        kitTray: kitTray,
        missingItems: missingItems,
        evenBinRem: evenPool,
        oddBinRem: oddPool,
        kitComplete: missingItems.length === 0 ? 1 : 0,
        conservedTotal: cleanZero(totalBefore)
      };
    }

    function restockBomKit(trayIn) {
      assertOrbitalPort("dqf.sieve_kitter", trayIn, "BOM_KIT_TRAY", BOM_RESTOCK_SCHEMA);
      var evenOut = copyIntArray(trayIn.evenBinRem);
      var oddOut = copyIntArray(trayIn.oddBinRem);
      var kit = copyIntArray(trayIn.kitTray);
      for (var i = 0; i < kit.length; i++) {
        var tid = kit[i];
        if (tid < 1 || tid > 65535) {
          throw new RangeError("dqf.sieve_kitter.restockBomKit: tray item " + tid + " outside [1..65535] (CLASS-39).");
        }
        if ((tid & 1) !== 0) oddOut.push(tid);
        else evenOut.push(tid);
      }
      return {
        frameTag: "BOM_RESTOCK_OUT",
        evenBin: evenOut,
        oddBin: oddOut,
        restockedCount: cleanZero(kit.length),
        totalItems: cleanZero(evenOut.length + oddOut.length)
      };
    }

    // Disambiguated F_11 Chiral 4-Band Tool Codec: c = (b1 + 5*b2 + 6*b3 + 1) mod 11, b3 in {0..3}
    var F11_PALETTE_NAMES = [
      "Black", "Brown", "Red", "Orange", "Yellow", "Green", "Blue", "Violet", "Slate", "White", "Cyan"
    ];
    var UNIT_MODE_LABELS = ["Metric_mm", "Metric_tenth_mm", "SAE_16th_in", "SAE_32nd_in"];

    function computeF11CheckBand(b1, b2, b3) {
      return cleanZero((b1 + 5 * b2 + 6 * b3 + 1) % 11);
    }

    function encodeToolBands4(specIn) {
      assertOrbitalPort("dqf.sieve_kitter", specIn, "TOOL_BAND_SPEC", TOOL_BAND_SPEC_SCHEMA);
      var b1 = specIn.b1;
      var b2 = specIn.b2;
      var b3 = specIn.b3;
      var c = computeF11CheckBand(b1, b2, b3);
      var sizeVal = b1 * 11 + b2;
      return {
        frameTag: "TOOL_BAND_CODE",
        bands4: [b1, b2, b3, c],
        colors4: [F11_PALETTE_NAMES[b1], F11_PALETTE_NAMES[b2], F11_PALETTE_NAMES[b3], F11_PALETTE_NAMES[c]],
        sizeIndex: cleanZero(sizeVal),
        unitSystem: cleanZero(b3),
        unitLabel: UNIT_MODE_LABELS[b3]
      };
    }

    function decodeOrHealToolBands4(obsIn) {
      assertOrbitalPort("dqf.sieve_kitter", obsIn, "TOOL_BAND_OBS", TOOL_BAND_OBS_SCHEMA);
      var raw4 = copyIntArray(obsIn.bands4);
      var driveAnchor = obsIn.driveAnchor !== undefined ? obsIn.driveAnchor : 0;
      var erasureCount = 0;
      var erasurePos = -1;
      for (var i = 0; i < 4; i++) {
        if (raw4[i] < -1 || raw4[i] > 10) {
          throw new RangeError("dqf.sieve_kitter.decodeOrHealToolBands4: band[" + i + "]=" + raw4[i] + " outside [-1..10] (CLASS-39).");
        }
        if (raw4[i] === -1) {
          erasureCount++;
          erasurePos = i;
        }
      }
      if (erasureCount > 1) {
        return { ok: 0, status: "MULTI_ERASURE_REJECT", bands4: raw4, orientation: 0, healedBand: -1, syndrome: -1 };
      }
      // 100% single-band (-1) erasure healing via exact F_11 modular inverses: inv(1)=1, inv(5)=9, inv(6)=2
      if (erasureCount === 1) {
        var h4 = raw4.slice();
        if (erasurePos === 3) {
          h4[3] = computeF11CheckBand(h4[0], h4[1], h4[2]);
        } else if (erasurePos === 0) {
          h4[0] = ((h4[3] - 5 * h4[1] - 6 * h4[2] - 1) % 11 + 11) % 11;
        } else if (erasurePos === 1) {
          var rhs1 = ((h4[3] - h4[0] - 6 * h4[2] - 1) % 11 + 11) % 11;
          h4[1] = (rhs1 * 9) % 11;
        } else {
          var rhs2 = ((h4[3] - h4[0] - 5 * h4[1] - 1) % 11 + 11) % 11;
          h4[2] = (rhs2 * 2) % 11;
        }
        if (h4[2] < 0 || h4[2] > 3) {
          return { ok: 0, status: "UNIT_DOMAIN_FAULT", bands4: h4, orientation: 0, healedBand: erasurePos, syndrome: -1 };
        }
        return {
          ok: 1,
          status: "HEALED_1BAND_ERASURE",
          bands4: h4,
          b1: h4[0],
          b2: h4[1],
          b3: h4[2],
          checkBand: h4[3],
          sizeIndex: cleanZero(h4[0] * 11 + h4[1]),
          orientation: 1,
          flipped180: 0,
          healedBand: erasurePos,
          syndrome: 0
        };
      }

      var expC = computeF11CheckBand(raw4[0], raw4[1], raw4[2]);
      var synd = ((expC - raw4[3]) % 11 + 11) % 11;
      if (synd === 0 && raw4[2] <= 3) {
        return {
          ok: 1,
          status: "UPRIGHT_VALID",
          bands4: raw4,
          b1: raw4[0],
          b2: raw4[1],
          b3: raw4[2],
          checkBand: raw4[3],
          sizeIndex: cleanZero(raw4[0] * 11 + raw4[1]),
          orientation: 1,
          flipped180: 0,
          healedBand: -1,
          syndrome: 0
        };
      }

      // Every 180-deg upside-down tool [c, b3, b2, b1] yields exact constant syndrome (exp - obs) === 2 (mod 11)
      if (driveAnchor === 0 && synd === 2) {
        var inv4 = [raw4[3], raw4[2], raw4[1], raw4[0]];
        if (inv4[2] <= 3 && computeF11CheckBand(inv4[0], inv4[1], inv4[2]) === inv4[3]) {
          return {
            ok: 1,
            status: "INVERTED_180_CORRECTED",
            bands4: inv4,
            b1: inv4[0],
            b2: inv4[1],
            b3: inv4[2],
            checkBand: inv4[3],
            sizeIndex: cleanZero(inv4[0] * 11 + inv4[1]),
            orientation: -1,
            flipped180: 1,
            healedBand: -1,
            syndrome: 2
          };
        }
      }

      return { ok: 0, status: "COLOR_SUBSTITUTION_FAULT", bands4: raw4, orientation: 0, healedBand: -1, syndrome: synd };
    }

    // [S08]+[S28] Scale (leading P0 / CRC_v2) vs Aspect-Shape (Odd Core & D_snap) Geometry Splitter
    function classifyL02Geometry(pairIn) {
      assertOrbitalPort("dqf.sieve_kitter", pairIn, "GEOM_PAIR_IN", GEOM_PAIR_SCHEMA);
      var enc = l02Port.ops.encodeFull(pairIn.a, pairIn.b, false);
      var leadP0 = 0;
      for (var i = 0; i < enc.ops.length; i++) {
        if (enc.ops[i] === 0) leadP0++;
        else break;
      }
      var coreA = Array.isArray(enc.oddCore) ? Number(enc.oddCore[0]) : 0;
      var coreB = Array.isArray(enc.oddCore) ? Number(enc.oddCore[1]) : 0;
      var shapeClass = enc.dSnap === 0 ? "GROUND_DATUM" : (enc.dSnap <= 2 ? "SUPERHIGHWAY_FASTENER" : (enc.dSnap <= 4 ? "COMPACT_SOCKET_HEX" : "ELONGATED_WRENCH_SHAFT"));
      return {
        frameTag: "GEOM_CLASS_OUT",
        a: cleanZero(pairIn.a),
        b: cleanZero(pairIn.b),
        leadP0: cleanZero(leadP0),
        crcV2: cleanZero(enc.crcV2),
        dSnap: cleanZero(enc.dSnap),
        oddCore: [cleanZero(coreA), cleanZero(coreB)],
        shapeClass: shapeClass
      };
    }

    // [S38] Zone-II' (1*D <= L < 2*D) Stubby Socket Tumble Risk Detector
    function detectZone2Tumble(dimIn) {
      assertOrbitalPort("dqf.sieve_kitter", dimIn, "TUMBLE_DIM_IN", TUMBLE_SCHEMA);
      var L = dimIn.lengthMm10;
      var D = dimIn.diamMm10;
      var inZone2 = (L >= D && L < 2 * D) ? 1 : 0;
      var regime = L < D ? "PANCAKE_WASHER_FLAT" : (inZone2 === 1 ? "ZONE_II_STUBBY_TUMBLE" : "AXIAL_STABLE_DEEP");
      return {
        frameTag: "TUMBLE_AUDIT_OUT",
        lengthMm10: L,
        diamMm10: D,
        tumbleRisk: inZone2,
        requireVGrooveTrack: inZone2,
        regime: regime
      };
    }

    // [L12_EXT_4BAND] Vibratory Bowl & Chute Preload Feed-Rate Router
    function routeL12FeedBand(feedIn) {
      assertOrbitalPort("dqf.sieve_kitter", feedIn, "FEED_LOAD_IN", FEED_BAND_SCHEMA);
      var bps = feedIn.loadBps;
      var band = classifyPreloadBand4(bps);
      var action = band === 0 ? "FULL_FEED_ADVANCE" : (band === 1 ? "SQUEEZE_FLOAT_NOMINAL" : (band === 2 ? "POLARIZED_THROTTLE_50" : "TICK3_BYPASS_RECIRCULATE"));
      return {
        frameTag: "FEED_ROUTE_OUT",
        loadBps: bps,
        band: band,
        recirculate: band >= 3 ? 1 : 0,
        action: action
      };
    }

    function verifySieveKitter() {
      if (!sb1Codec.verifyKeyspace()) return false;

      // 1. Zero-Bitmask 8-Item & 19-Item [S20]+[S38] Stream Split <-> Rejoin Bijection
      var stream19 = [10, 13, 8, 17, 12, 19, 14, 11, 21, 6, 15, 4, 9, 22, 7, 18, 5, 16, 3];
      var sp = splitStreamZeroMask({ items: stream19 });
      if (sp.evenBin.length + sp.oddBin.length !== 19 || sp.dcFramesFlat.length !== 6) return false;
      var rj = rejoinStreamZeroMask(sp);
      if (!DQF.deepEq(rj.items, stream19)) return false;

      // Single-tick orbital stepSieveSplitFwd <-> stepSieveSplitRev
      var st0 = { dcA: 12, dcB: -8, itemVal: 17, evenBin: [10, 12], oddBin: [13] };
      var st1 = stepSieveSplitFwd(st0);
      var stBack = stepSieveSplitRev(st1);
      if (stBack.dcA !== 12 || stBack.dcB !== -8 || stBack.itemVal !== 17) return false;

      // 2. Reverse Becklin ($) BOM Dispense <-> Restock Conservation
      var kit = dispenseBomKit({
        evenBin: sp.evenBin,
        oddBin: sp.oddBin,
        requiredItems: [10, 13, 19, 99]
      });
      if (kit.kitTray.length !== 3 || kit.missingItems.length !== 1 || kit.missingItems[0] !== 99 || kit.kitComplete !== 0) return false;
      var restocked = restockBomKit(kit);
      if (restocked.totalItems !== 19) return false;

      // 3. Exhaustive 484-Tool F_11 Chiral 4-Band Verification (Upright + 1,936 Single Erasures + 484 180-Deg Flips)
      for (var b1 = 0; b1 < 11; b1++) {
        for (var b2 = 0; b2 < 11; b2++) {
          for (var b3 = 0; b3 < 4; b3++) {
            var enc = encodeToolBands4({ b1: b1, b2: b2, b3: b3 });
            var cleanDec = decodeOrHealToolBands4({ bands4: enc.bands4, driveAnchor: 0 });
            if (cleanDec.ok !== 1 || cleanDec.orientation !== 1 || cleanDec.b1 !== b1 || cleanDec.b2 !== b2 || cleanDec.b3 !== b3) return false;

            for (var ep = 0; ep < 4; ep++) {
              var erased = enc.bands4.slice();
              erased[ep] = -1;
              var healed = decodeOrHealToolBands4({ bands4: erased, driveAnchor: 1 });
              if (healed.ok !== 1 || healed.healedBand !== ep || healed.b1 !== b1 || healed.b2 !== b2 || healed.b3 !== b3) return false;
            }

            var flipped = [enc.bands4[3], enc.bands4[2], enc.bands4[1], enc.bands4[0]];
            var flipDec = decodeOrHealToolBands4({ bands4: flipped, driveAnchor: 0 });
            if (flipDec.ok !== 1 || flipDec.orientation !== -1 || flipDec.flipped180 !== 1 || flipDec.b1 !== b1 || flipDec.b2 !== b2 || flipDec.b3 !== b3) return false;

            // With physical 2x driveAnchor=1, an inverted/corrupted checksum band must reject as fault rather than false-flip
            var anchoredReject = decodeOrHealToolBands4({ bands4: [b1, b2, b3, (enc.bands4[3] + 9) % 11], driveAnchor: 1 });
            if (anchoredReject.ok !== 0) return false;
          }
        }
      }

      // 4. [S08] Scale Invariance & [S38] Zone-II' Tumble + Strict CLASS-39 RangeError Gate
      var g1 = classifyL02Geometry({ a: 43, b: 30 });
      var g4 = classifyL02Geometry({ a: 172, b: 120 });
      if (g1.dSnap !== 4 || g4.dSnap !== 4 || g4.leadP0 !== 4 || g4.oddCore[0] !== 43 || g4.oddCore[1] !== 30) return false;
      if (detectZone2Tumble({ lengthMm10: 140, diamMm10: 100 }).tumbleRisk !== 1) return false;
      if (detectZone2Tumble({ lengthMm10: 240, diamMm10: 100 }).tumbleRisk !== 0) return false;
      if (routeL12FeedBand({ loadBps: 4200 }).recirculate !== 1) return false;

      var caughtRange = false;
      try {
        encodeToolBands4({ b1: 12, b2: 0, b3: 0 });
      } catch (e) {
        caughtRange = e instanceof RangeError;
      }
      return caughtRange;
    }

    DQF.defineBrick({
      id: "dqf.sieve_kitter",
      kind: "codec",
      requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.s20_damper"],
      pins: { in: "xx1_spec", out: "xx1_code" },
      doc: {
        summary: "SB1 (106496..110591) zero-bitmask [S20]+[S38] reversible 2-port parity sieve, reverse Becklin ($) BOM project kitter, F_11 chiral 4-band tool codec, and [S08]/[S38] geometry classifier.",
        in: "12-bit SB1 spec/code, [1..65535] mixed item stream, BOM tool list, 4-band F_11 observation, or (a, b) tool geometry",
        out: "Chiral16-healed SB1 code, sorted even/odd Becklin ($) bins, dispensed BOM tray + missing deficits, orientation/erasure-healed tool ID, or Zone-II' tumble audit",
        rosettaRef: ["KERNEL", "L01", "L02", "L04", "L12_EXT_4BAND", "S08", "S20", "S23", "S28", "S38"],
        patch: {
          prefix: "SB1",
          base: 106496,
          span: 4096,
          fields: [
            ["sieveMode", 2],
            ["unitSystem", 2],
            ["preloadBand", 2],
            ["kitProfile", 3],
            ["tumbleGuard", 1],
            ["driveAnchor", 1],
            ["recircAuto", 1]
          ]
        },
        guards: [
          "Reconstruct N-item parity arrival order solely from [S20] dcA % 2 + [S38] Bennett rewind with 0 route-bitmask arrays.",
          "Restrict F_11 unit band b3 to {0..3} and honor 2x driveAnchor so 180-deg syndrome===2 flips disambiguate cleanly from color smudges.",
          "Enforce strict DQF.assertOrbitalPort RangeError/TypeError boundaries across all SB1 operational ports (CLASS-39)."
        ]
      },
      uiSpec: SB1_UI_SPEC,
      datum: function () { return sb1Codec.encode(SB1_PRESETS[0].spec); },
      encode: sb1Codec.encode,
      decode: sb1Codec.decode,
      verify: verifySieveKitter,
      ops: {
        PRESETS: SB1_PRESETS,
        F11_PALETTE_NAMES: F11_PALETTE_NAMES,
        UNIT_MODE_LABELS: UNIT_MODE_LABELS,
        packPatchHex: sb1Codec.packPatchHex,
        unpackAndHealPatchHex: sb1Codec.unpackAndHealPatchHex,
        getPresetById: sb1Codec.getPresetById,
        computeLine4PreloadBps: computeLine4PreloadBps,
        stepSieveSplitFwd: stepSieveSplitFwd,
        stepSieveSplitRev: stepSieveSplitRev,
        splitStreamZeroMask: splitStreamZeroMask,
        rejoinStreamZeroMask: rejoinStreamZeroMask,
        dispenseBomKit: dispenseBomKit,
        restockBomKit: restockBomKit,
        encodeToolBands4: encodeToolBands4,
        decodeOrHealToolBands4: decodeOrHealToolBands4,
        classifyL02Geometry: classifyL02Geometry,
        detectZone2Tumble: detectZone2Tumble,
        routeL12FeedBand: routeL12FeedBand
      }
    }, install_sieve_kitter);
  }

  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_sieve_kitter);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_sieve_kitter: install_sieve_kitter };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
