/* ============================================================================
 * src/music_core.js — Shared Zero-Closure Integer DSP, L10/L12/S17 Rosetta Laws & XX1 Envelope Core
 * 0-deg SISO Codec & Shared Music Math Brick (dqf.music_core)
 * Deduplicates HELIX_SIN_Q64, 14-step centsTenthsFromRatio, foldOctaveRatio, stepDcBlockQ18,
 * Rosetta [S17] 239-step Ammann-Beenker / Weyl(-1,1), [L10_EXT_QUAD4] 4-beat pan router,
 * [L12_EXT_4BAND] saturation classifier, and Universal XX1 Chiral16 heal receipts.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0, Closures == 0.
 * ============================================================================ */
(function initDqfMusicCoreModule(root) {
  "use strict";

  function install_music_core(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }
    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }

    var INT24_MAX = 8388607;

    // Canonical 65-entry Quarter-Wave Q10 Sine Table (0..64 -> 0..1024; 0-LSB identical to HELIX_SIN_Q64 across all bricks)
    var HELIX_SIN_QUAD65 = new Int16Array([
         0,   25,   50,   75,  100,  125,  150,  175,
       200,  224,  249,  273,  297,  321,  345,  369,
       392,  415,  438,  460,  483,  505,  526,  548,
       569,  590,  610,  630,  650,  669,  688,  706,
       724,  742,  759,  775,  792,  807,  822,  837,
       851,  865,  878,  891,  903,  915,  926,  936,
       946,  955,  964,  972,  980,  987,  993,  999,
      1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024
    ]);

    var HELIX_SIN_Q64 = new Int16Array(256);
    for (var qi = 0; qi < 256; qi++) {
      var qIdx = qi >>> 6;
      var qRem = qi & 63;
      var lk = (qIdx === 1 || qIdx === 3) ? (64 - qRem) : qRem;
      var mag = HELIX_SIN_QUAD65[lk];
      HELIX_SIN_Q64[qi] = qIdx >= 2 ? -mag : mag;
    }

    function sin256Q10(stepIn) {
      return HELIX_SIN_Q64[stepIn & 255];
    }

    function cos256Q10(stepIn) {
      return HELIX_SIN_Q64[(stepIn + 64) & 255];
    }

    function sin16384Q10(ph14In) {
      var p = ph14In & 16383;
      var idx = p >>> 6;
      var frac = p & 63;
      var s0 = sin256Q10(idx);
      var s1 = sin256Q10((idx + 1) & 255);
      return cleanZero(s0 + Math.trunc(((s1 - s0) * frac) / 64));
    }

    // Stability-guarded 2-pole Chamberlin SVF (fQ10 clamped in [8..420], qQ10 in [220..900])
    function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In, optClampAbs) {
      var lim = optClampAbs > 0 ? Math.trunc(optClampAbs) : 4096;
      var sig = Math.trunc(sigIn || 0);
      var fQ10 = clampInt(fQ10In || 128, 8, 420);
      var qQ10 = clampInt(qQ10In || 340, 220, 900);
      var bp0 = Math.trunc(stObj.bp || 0);
      var lp0 = Math.trunc(stObj.lp || 0);
      var hp = sig - lp0 - Math.trunc((qQ10 * bp0) / 1024);
      var bp1 = clampInt(bp0 + Math.trunc((fQ10 * hp) / 1024), -lim, lim);
      var lp1 = clampInt(lp0 + Math.trunc((fQ10 * bp1) / 1024), -lim, lim);
      stObj.hp = cleanZero(hp);
      stObj.bp = cleanZero(bp1);
      stObj.lp = cleanZero(lp1);
      return stObj;
    }

    function gcdInt(aIn, bIn) {
      var a = Math.abs(Math.trunc(aIn || 0));
      var b = Math.abs(Math.trunc(bIn || 0));
      while (b !== 0) {
        var t = a % b;
        a = b;
        b = t;
      }
      return a > 0 ? a : 1;
    }

    function foldOctaveRatio(numIn, denIn) {
      var n = Math.max(1, Math.abs(Math.trunc(numIn || 1)));
      var d = Math.max(1, Math.abs(Math.trunc(denIn || 1)));
      while (n < d) n *= 2;
      while (n >= d * 2) d *= 2;
      var g = gcdInt(n, d);
      return [Math.trunc(n / g), Math.trunc(d / g)];
    }

    // Layer-1..3 Music-Skin Periodicity Adapter -> Layer-0 Dimensionless Tick Ratio (CLASS-40: keeps Hz/sampleRate out of Layer 0)
    function hzTenthsToTickRatio(freqTenthsIn, sampleRateIn) {
      var sr = sampleRateIn === undefined ? 48000 : sampleRateIn;
      var fT = freqTenthsIn === undefined ? 4400 : freqTenthsIn;
      if (
        typeof fT !== "number" || !Number.isFinite(fT) || Math.trunc(fT) !== fT || Object.is(fT, -0) ||
        typeof sr !== "number" || !Number.isFinite(sr) || Math.trunc(sr) !== sr || Object.is(sr, -0)
      ) {
        throw new RangeError("dqf.music_core.hzTenthsToTickRatio: freqTenths and sampleRate must be exact safe non-(-0) integers (CLASS-39).");
      }
      if (sr < 8000 || sr > 192000) {
        throw new RangeError("dqf.music_core.hzTenthsToTickRatio: sampleRate=" + sr + " out of [8000..192000] (CLASS-39).");
      }
      var nyqGuardTenths = sr * 5 - 200;
      if (fT < 10 || fT > nyqGuardTenths) {
        throw new RangeError("dqf.music_core.hzTenthsToTickRatio: freqTenths=" + fT + " out of [10.." + nyqGuardTenths + "] (CLASS-39).");
      }
      var den = sr * 10;
      var g = gcdInt(fT, den);
      return {
        frameTag: "ROTOR_RATIO_CMD",
        ratioNum: Math.trunc(fT / g),
        ratioDen: Math.trunc(den / g)
      };
    }

    function hzToTickRatio(freqHzIn, sampleRateIn) {
      var sr = sampleRateIn === undefined ? 48000 : sampleRateIn;
      var hz = freqHzIn === undefined ? 440 : freqHzIn;
      if (typeof hz !== "number" || !Number.isFinite(hz) || Math.trunc(hz) !== hz || Object.is(hz, -0)) {
        throw new RangeError("dqf.music_core.hzToTickRatio: freqHz must be an exact safe non-(-0) integer (CLASS-39).");
      }
      return hzTenthsToTickRatio(hz * 10, sr);
    }

    // 14-Step Binary Shift-and-Square Integer Log2 -> Tenths of a Cent (0..12000, 0 Math.log!)
    function centsTenthsFromRatio(numIn, denIn) {
      var n = Math.max(1, Math.abs(Math.trunc(numIn || 1)));
      var d = Math.max(1, Math.abs(Math.trunc(denIn || 1)));
      var octs = 0;
      while (n < d) { n *= 2; octs -= 1; }
      while (n >= d * 2) { d *= 2; octs += 1; }
      var x = Math.trunc((n * 65536) / d);
      var frac = 0;
      for (var step = 0; step < 14; step++) {
        x = Math.trunc((x * x) / 65536);
        frac <<= 1;
        if (x >= 131072) {
          x >>= 1;
          frac |= 1;
        }
      }
      var inOct = Math.trunc((frac * 12000 + 8192) / 16384);
      return cleanZero(octs * 12000 + inOct);
    }

    function circCentsDist(cA, cB) {
      var mA = ((Math.trunc(cA || 0) % 12000) + 12000) % 12000;
      var mB = ((Math.trunc(cB || 0) % 12000) + 12000) % 12000;
      var diff = Math.abs(mA - mB);
      return diff > 6000 ? (12000 - diff) : diff;
    }

    function hasHarshSemitoneRub(cA, cB) {
      var d = circCentsDist(cA, cB);
      return d >= 160 && d <= 1380;
    }

    // 53-Bit-Safe Zero-Deadband Q18 1-Pole High-Pass DC Blocker (tau = 2048 samples @ 48 kHz => fc ~ 3.7 Hz, 0 Int32 wrap & 0 <=255 freeze!)
    function stepDcBlockQ18(sigIn, accQ18In) {
      var sig = Math.trunc(sigIn || 0);
      var acc = Math.trunc(accQ18In || 0);
      var diff18 = (sig * 256) - acc;
      var step = diff18 >= 0 ? Math.trunc((diff18 + 1024) / 2048) : -Math.trunc(((-diff18) + 1024) / 2048);
      if (step === 0 && diff18 !== 0) step = diff18 > 0 ? 1 : -1;
      var nextAcc = acc + step;
      var dcEst = nextAcc >= 0 ? Math.trunc((nextAcc + 128) / 256) : -Math.trunc(((-nextAcc) + 128) / 256);
      return [cleanZero(sig - dcEst), cleanZero(nextAcc)];
    }

    // Exciter 1 (CLASS-02): Long-Tail Q20 (1,048,576 == 1) Exponential Decay Stepper (0 <341 ms Q14 floor truncation!)
    function stepEnvQ20(env20In, tauSamplesIn) {
      var e = Math.max(0, Math.trunc(env20In || 0));
      if (e === 0) return 0;
      var tau = Math.max(1, Math.trunc(tauSamplesIn || 1024));
      var d = Math.max(1, Math.trunc(e / tau));
      return e > d ? cleanZero(e - d) : 0;
    }

    // Exciter 2 (CLASS-33): Exact Zero-Phase-Drift Symmetric 3-Tap Linear-Phase Wooden Bridge FIR ((b, 1024-2b, b) / 1024)
    function stepBridgeFir3SymQ10(rMinus1, r0, rPlus1, beta10In) {
      var b = clampInt(beta10In, 0, 384);
      var cW = 1024 - (b << 1);
      return cleanZero(Math.trunc((b * (Math.trunc(rMinus1 || 0) + Math.trunc(rPlus1 || 0)) + cW * Math.trunc(r0 || 0)) / 1024));
    }

    // Exciter 3 (CLASS-33): 1st-Order Thiran Fractional-Delay Allpass Coefficient & Step (deltaQ10 in [512..1535])
    function thiranCoeffQ10(deltaQ10In) {
      var d = clampInt(deltaQ10In, 128, 1920);
      return cleanZero(Math.trunc(((1024 - d) * 1024) / (1024 + d)));
    }

    function stepThiranAllpassQ10(brIn, prevBrIn, prevApIn, thCoeff10In) {
      var br = Math.trunc(brIn || 0);
      var pBr = Math.trunc(prevBrIn || 0);
      var pAp = Math.trunc(prevApIn || 0);
      var th = Math.trunc(thCoeff10In || 0);
      return cleanZero(pBr + Math.trunc((th * (br - pAp)) / 1024));
    }

    // Exciter 4: Zero-Float Piecewise-Cubic Rosenberg Glottal Flow Pulse & 256-Slot Zero-DC Carrier Builder
    function rosenbergGlottalQ10(phase256In, openQuotient256In) {
      var p = phase256In & 255;
      var oq = clampInt(openQuotient256In === undefined ? 154 : openQuotient256In, 64, 224);
      var rq = Math.max(16, Math.min(255 - oq, Math.trunc(oq / 3)));
      if (p < oq) {
        // Opening polynomial 3*u^2 - 2*u^3 scaled to Q10 (0..1024)
        var u10 = Math.trunc((p * 1024) / oq);
        var u2 = Math.trunc((u10 * u10) / 1024);
        var u3 = Math.trunc((u2 * u10) / 1024);
        return clampInt(3 * u2 - 2 * u3, -1024, 1024);
      }
      if (p < oq + rq) {
        // Sharp glottal return closure derivative (-1024..0)
        var r10 = Math.trunc(((p - oq) * 1024) / rq);
        var rem = 1024 - r10;
        return cleanZero(-Math.trunc((rem * rem) / 1024));
      }
      return 0;
    }

    function buildRosenbergTable256(openQuotient256In) {
      var raw = new Int32Array(256);
      var out = new Int32Array(256);
      var sum = 0;
      for (var i = 0; i < 256; i++) {
        var v = rosenbergGlottalQ10(i, openQuotient256In);
        raw[i] = v;
        sum += v;
      }
      var mean = Math.trunc(sum / 256);
      var sum2 = 0;
      for (var k = 0; k < 256; k++) {
        out[k] = clampInt(raw[k] - mean, -1024, 1024);
        sum2 += out[k];
      }
      var mean2 = Math.trunc(sum2 / 256);
      if (mean2 !== 0) {
        for (var j = 0; j < 256; j++) out[j] = clampInt(out[j] - mean2, -1024, 1024);
      }
      return out;
    }

    // Rosetta.txt [S17] Word_239: (L -> LSL, S -> L)^6 => len == 239 (169 L-hits + 70 S-rests == (1,1)^7)
    function buildAmmann239() {
      var seq = [1];
      for (var iter = 0; iter < 6; iter++) {
        var next = [];
        for (var i = 0; i < seq.length; i++) {
          if (seq[i] === 1) {
            next.push(1, 0, 1);
          } else {
            next.push(1);
          }
        }
        seq = next;
      }
      var out = new Uint8Array(seq.length);
      for (var k = 0; k < seq.length; k++) out[k] = seq[k];
      return out;
    }

    var AMMANN_239 = buildAmmann239();

    // Rosetta.txt [S17] Weyl(-1,1) == (985*k + 408) % 2378, O(1) Pell Involution Reverse (985*kNext + 2) % 2378 & 239-Step Projection
    function stepWeyl2378(stepK) {
      var k = Math.max(0, Math.trunc(stepK || 0));
      return cleanZero(((985 * (k % 2378)) + 408) % 2378);
    }

    function stepWeyl2378Rev(stepKNext) {
      var kn = ((Math.trunc(stepKNext || 0) % 2378) + 2378) % 2378;
      return cleanZero(((985 * kn) + 2) % 2378);
    }

    function stepWeyl239(stepK) {
      return cleanZero(Math.trunc((stepWeyl2378(stepK) * 239) / 2378));
    }

    // Rosetta.txt [L10_EXT_QUAD4]: 4-Beat Quadrature Phase-Velocity Pan Router {L(-1), C(0), R(+1), C(0)} when |DC_t| < (-1,1) (4142 bps)
    var QUAD4_TARGETS = [-1, 0, 1, 0];
    function quad4PanFromPhase(phraseIdxIn, barLoadBpsIn) {
      var load = Math.trunc(barLoadBpsIn === undefined ? 2600 : barLoadBpsIn);
      if (load >= 4142) return 0;
      var p = ((Math.trunc(phraseIdxIn || 0) % 4) + 4) % 4;
      return QUAD4_TARGETS[p];
    }

    // Rosetta.txt [L12] / [L12_EXT_4BAND]: 4-Band Saturation Classifier (<2426 (-4,3)? | <3431 (6,-4) | <4142 (-1,1) | >=4142)
    function evalL12PreloadBand(loadBpsIn) {
      var bps = Math.max(0, Math.trunc(loadBpsIn || 0));
      if (bps < 2426) return 0;
      if (bps < 3431) return 1;
      if (bps < 4142) return 2;
      return 3;
    }

    function crc16CcittXor(word16In, xorMask16In) {
      var w = word16In & 65535;
      var crc = 65535;
      var bytes = [(w >>> 8) & 255, w & 255];
      for (var i = 0; i < 2; i++) {
        crc ^= (bytes[i] << 8);
        for (var b = 0; b < 8; b++) {
          crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
        }
      }
      return (crc ^ (xorMask16In & 65535)) & 65535;
    }

    function byteToHex2(v) {
      var h = (v & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    function packXx1Hex(prefix3, word16In, xorMask16In) {
      var w = word16In & 65535;
      var tag = crc16CcittXor(w, xorMask16In);
      return (
        String(prefix3 || "XX1").toUpperCase() +
        byteToHex2((w >>> 8) & 255) +
        byteToHex2(w & 255) +
        byteToHex2((tag >>> 8) & 255) +
        byteToHex2(tag & 255)
      );
    }

    // Normalizes any brick's unpack/heal output to the Universal XX1 Cartridge Envelope Contract (Gate 3S)
    function normalizeHealReceipt(rawReceipt, fallbackCode, decodeFn, packFn) {
      var r = rawReceipt || {};
      var isOk = r.ok !== undefined ? Boolean(r.ok) : (r.valid !== undefined ? Boolean(r.valid) : typeof r.code === "number");
      var code = typeof r.code === "number" ? Math.trunc(r.code) : Math.trunc(fallbackCode || 0);
      var hb = typeof r.healedBit === "number"
        ? Math.trunc(r.healedBit)
        : (typeof r.flippedBit === "number" ? Math.trunc(r.flippedBit) : -1);
      var specObj = r.spec || r.decoded || (isOk && typeof decodeFn === "function" ? decodeFn(code) : { code: code });
      if (specObj && typeof specObj === "object" && specObj.code === undefined) {
        specObj.code = code;
      }
      var hexStr = typeof r.hex === "string" && r.hex.length >= 11
        ? r.hex
        : (typeof packFn === "function" ? packFn(code) : "");
      return {
        ok: isOk,
        valid: isOk ? 1 : 0,
        healed: Boolean(isOk && (r.healed || hb >= 0)),
        healedBit: isOk ? hb : -1,
        flippedBit: isOk ? hb : -1,
        code: code,
        spec: specObj,
        decoded: specObj,
        hex: hexStr
      };
    }

    // Pure-Integer 24-Bit Stereo PCM Seam Health Probe (0 floats, 0 emojis — CLASS-09 compliant)
    function probePcmSeamInt24(pcmL, pcmR, optStageId) {
      var stageId = String(optStageId || "pcm_stage");
      if (!pcmL || !pcmR || pcmL.length === 0 || pcmL.length !== pcmR.length) {
        return {
          stageId: stageId,
          ok: false,
          frames: 0,
          peak: 0,
          zeroStartOk: false,
          safeIntOk: false,
          clippedSamples: 0,
          dcMeanAbs: 0,
          status: "FAULT: EMPTY_OR_MISMATCHED_BUFFER"
        };
      }
      var n = pcmL.length;
      var peak = 0;
      var safeIntOk = true;
      var clipped = 0;
      var sumL = 0;
      var sumR = 0;
      var tailStart = n >= 1024 ? Math.trunc(n / 2) : 0;
      var tailLen = Math.max(1, n - tailStart);
      for (var i = 0; i < n; i++) {
        var vL = pcmL[i];
        var vR = pcmR[i];
        if (!Number.isSafeInteger(vL) || !Number.isSafeInteger(vR)) {
          safeIntOk = false;
          break;
        }
        var aL = Math.abs(vL);
        var aR = Math.abs(vR);
        if (aL > peak) peak = aL;
        if (aR > peak) peak = aR;
        if (aL > INT24_MAX || aR > INT24_MAX) clipped++;
        if (i >= tailStart) {
          sumL += vL;
          sumR += vR;
        }
      }
      var zeroStartOk = (pcmL[0] === 0 && pcmR[0] === 0);
      var dcMeanAbs = Math.max(Math.abs(Math.trunc(sumL / tailLen)), Math.abs(Math.trunc(sumR / tailLen)));
      var dcMax = 420000;
      var ok = Boolean(safeIntOk && clipped === 0 && peak > 0 && peak <= INT24_MAX && dcMeanAbs < dcMax);
      var status = !safeIntOk
        ? "FAULT: NON_INTEGER_SAMPLE"
        : (clipped > 0
            ? ("FAULT: INT24_OVERFLOW (" + clipped + ")")
            : (peak === 0
                ? "WARN: SILENT_ZERO_DROP"
                : (dcMeanAbs >= dcMax
                    ? ("FAULT: EXCESS_DC_OFFSET (" + dcMeanAbs + ")")
                    : ("PASS: peak=" + peak + " dc=" + dcMeanAbs))));
      return {
        stageId: stageId,
        ok: ok,
        frames: n,
        peak: cleanZero(peak),
        zeroStartOk: zeroStartOk,
        safeIntOk: safeIntOk,
        clippedSamples: clipped,
        dcMeanAbs: cleanZero(dcMeanAbs),
        status: status
      };
    }

    DQF.defineBrick({
      id: "dqf.music_core",
      kind: "codec",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
      doc: {
        summary: "Shared zero-closure integer DSP tables, 14-step binary-log2 cents, zero-deadband Q18 DC blocker, Rosetta [S17] 239-step Ammann/Weyl stepper, [L10_EXT_QUAD4] 4-beat panner, [L12_EXT_4BAND] saturation router & Universal XX1 heal/probe helpers.",
        in: "[num, den] integer pitch ratio or 24-bit PCM seam buffers",
        out: "Integer tenths-of-a-cent (0..12000) or normalized XX1 / PCM seam receipt",
        rosettaRef: ["KERNEL", "L01", "L02", "L10_EXT_QUAD4", "L12_EXT_4BAND", "S17", "S20"],
        guards: [
          "Exact 239-step Ammann-Beenker Word_239 ((1,1)^7 == (239, 169): 169 L-hits + 70 S-rests) and Weyl(-1,1) == (985*k + 408) % 2378.",
          "Zero-deadband stepDcBlockQ18 settles arbitrary constant integer offsets to 0 at #@(0,0) with zero <=255 truncation freeze.",
          "Zero emojis (CLASS-09) and zero float literals across all shared probe and receipt formatters."
        ]
      },
      datum: function () { return [1, 1]; },
      create: function () {
        return {
          encode: function (ratioPair) {
            var r = Array.isArray(ratioPair) ? ratioPair : [1, 1];
            return centsTenthsFromRatio(r[0], r[1]);
          },
          decode: function (centsIn) {
            var c = clampInt(centsIn, 0, 12000);
            return { code: c, centsTenths: c };
          },
          ops: {
            INT24_MAX: INT24_MAX,
            HELIX_SIN_QUAD65: HELIX_SIN_QUAD65,
            HELIX_SIN_Q64: HELIX_SIN_Q64,
            AMMANN_239: AMMANN_239,
            sin256Q10: sin256Q10,
            cos256Q10: cos256Q10,
            sin16384Q10: sin16384Q10,
            stepSvfQ10: stepSvfQ10,
            foldOctaveRatio: foldOctaveRatio,
            hzTenthsToTickRatio: hzTenthsToTickRatio,
            hzToTickRatio: hzToTickRatio,
            centsTenthsFromRatio: centsTenthsFromRatio,
            circCentsDist: circCentsDist,
            hasHarshSemitoneRub: hasHarshSemitoneRub,
            stepDcBlockQ18: stepDcBlockQ18,
            stepEnvQ20: stepEnvQ20,
            stepBridgeFir3SymQ10: stepBridgeFir3SymQ10,
            thiranCoeffQ10: thiranCoeffQ10,
            stepThiranAllpassQ10: stepThiranAllpassQ10,
            rosenbergGlottalQ10: rosenbergGlottalQ10,
            buildRosenbergTable256: buildRosenbergTable256,
            stepWeyl2378: stepWeyl2378,
            stepWeyl2378Rev: stepWeyl2378Rev,
            stepWeyl239: stepWeyl239,
            quad4PanFromPhase: quad4PanFromPhase,
            evalL12PreloadBand: evalL12PreloadBand,
            crc16CcittXor: crc16CcittXor,
            packXx1Hex: packXx1Hex,
            normalizeHealReceipt: normalizeHealReceipt,
            probePcmSeamInt24: probePcmSeamInt24
          },
          verify: function () {
            if (HELIX_SIN_Q64[0] !== 0 || HELIX_SIN_Q64[15] !== 369 || HELIX_SIN_Q64[56] !== 1004 || HELIX_SIN_Q64[64] !== 1024 || HELIX_SIN_Q64[192] !== -1024) return false;
            var hiDc = stepDcBlockQ18(12000000, -700000000);
            if (hiDc[1] <= -700000000) return false;
            if (centsTenthsFromRatio(3, 2) !== 7020 || centsTenthsFromRatio(2, 1) !== 12000) return false;
            var r440 = hzTenthsToTickRatio(4400, 48000);
            if (r440.frameTag !== "ROTOR_RATIO_CMD" || r440.ratioNum !== 11 || r440.ratioDen !== 1200) return false;
            var r1000 = hzToTickRatio(1000, 48000);
            if (r1000.ratioNum !== 1 || r1000.ratioDen !== 48) return false;
            if (AMMANN_239.length !== 239) return false;
            for (var wk = 0; wk < 2378; wk += 37) {
              if (stepWeyl2378Rev(stepWeyl2378(wk)) !== wk) return false;
            }
            var ones = 0;
            for (var i = 0; i < 239; i++) ones += AMMANN_239[i];
            if (ones !== 169) return false;
            if (stepWeyl2378(0) !== 408 || stepWeyl2378(1) !== 1393) return false;
            var acc = 0, out = 120;
            for (var n = 0; n < 16384; n++) {
              var st = stepDcBlockQ18(120, acc);
              out = st[0];
              acc = st[1];
            }
            if (out !== 0) return false;
            if (quad4PanFromPhase(0, 2400) !== -1 || quad4PanFromPhase(1, 2400) !== 0 || quad4PanFromPhase(2, 2400) !== 1 || quad4PanFromPhase(2, 4142) !== 0) {
              return false;
            }
            if (evalL12PreloadBand(0) !== 0 || evalL12PreloadBand(2600) !== 1 || evalL12PreloadBand(3500) !== 2 || evalL12PreloadBand(4142) !== 3) {
              return false;
            }
            var pL = new Int32Array([0, 12000, -12000, 4000]);
            var pR = new Int32Array([0, -11000, 11000, -3500]);
            var pr = probePcmSeamInt24(pL, pR, "self_test");
            if (stepEnvQ20(1048576, 48000) !== 1048555 || stepEnvQ20(1, 48000) !== 0) return false;
            if (stepBridgeFir3SymQ10(1000, 1000, 1000, 82) !== 1000) return false;
            if (thiranCoeffQ10(1024) !== 0 || stepThiranAllpassQ10(500, 420, 420, 0) !== 420) return false;
            var rosTbl = buildRosenbergTable256(154);
            var rosSum = 0, rosPeak = 0;
            for (var ri = 0; ri < 256; ri++) {
              rosSum += rosTbl[ri];
              if (Math.abs(rosTbl[ri]) > rosPeak) rosPeak = Math.abs(rosTbl[ri]);
            }
            if (Math.abs(rosSum) > 256 || rosPeak < 400) return false;
            return Boolean(pr.ok && pr.zeroStartOk && pr.peak === 12000);
          }
        };
      }
    }, install_music_core);
  }

  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_core);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_core: install_music_core };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
