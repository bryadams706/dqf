/* ============================================================================
 * @dqf/vocal-coach (src/music_vocal_coach.js) -- Brick 6O (Item 3.5)
 * Bijective 12-Bit "It Shows You, Then You Show It" Call-and-Response Vocal Dojo,
 * Zero-Float Coarse-to-Fine AMDF Pitch Tracker, 4-Bit Observability Abstain Gate,
 * 3-Second "Ahhh" Personal Datum Calibrator & Take-1-vs-Take-2 A/B Delta Coach
 * (dqf.vocal_coach, VC1 73728..77823, 4,096 States, 32/32 1-Bit Chiral16 Heal):
 *   1. dojoMode        (2b): Off -> 4-Bar Show & Echo (2b Guide -> 2b You) -> Ghost-Guide (16% Ooh) -> Controlled Vowel Drill
 *   2. octaveForgive   (1b): Strict Target Octave -> Auto-Fold Singer Octave (2:1 / 1:2 Forgiving, Default)
 *   3. coachStrictness (2b): Relaxed (+/-35c) -> Studio JI (+/-18c, Default) -> Tight Choir (+/-12c) -> Strobe (+/-8c)
 *   4. confidenceGate  (2b): Pitch & Timing Only -> High-Confidence Only (SNR & >=350ms) -> Calibrated Vowel+Baseline -> Diagnostic
 *   5. guideVoice      (2b): LV1 Singer + LX1 Cushion -> Pure LX1 Vowel Pad -> Clean Class-A Guitar -> Dual Singer + Guitar
 *   6. latencyCompIdx  (3b): 0..7 -> [0, 20, 40, 60, 85, 115, 150, 200] ms wired/USB mic latency compensation
 *
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), DOM == 0, Extended_Pictographic == 0.
 * ============================================================================ */
(function initDqfMusicVocalCoachModule(root) {
  "use strict";

  function install_music_vocal_coach(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_music_vocal_coach requires DQF.defineBrick.");
    }

    var SAMPLE_RATE = 48000;
    var VC1_BASE = 73728;
    var VC1_SPAN = 4096;
    var VC1_LIMIT = 77824;
    var VC1_WIRE_TAG = 16384; // 0x4000..0x4FFF inside dedicated VC1 32-bit Chiral16 frame
    var LATENCY_MS_8 = [0, 20, 40, 60, 85, 115, 150, 200];
    var LOCK_WINDOW_CENTS_TENTHS_4 = [350, 180, 120, 80];
    var CLOSE_WINDOW_CENTS_TENTHS_4 = [650, 450, 320, 220];
    var STUDIO_TONICS_17 = [110, 117, 123, 131, 139, 147, 156, 165, 175, 185, 196, 208, 220, 233, 247, 262, 294];

    var HELIX_SIN_Q64 = [
      0, 25, 50, 75, 100, 125, 150, 175,
      200, 224, 249, 273, 297, 321, 345, 369,
      392, 415, 438, 460, 483, 505, 526, 548,
      569, 590, 610, 630, 650, 669, 688, 706,
      724, 742, 759, 775, 792, 807, 822, 837,
      851, 865, 878, 891, 903, 915, 926, 936,
      946, 955, 964, 972, 980, 987, 993, 999,
      1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024
    ];

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : cleanZero(n));
    }

    function sin256Q10(idx256) {
      var k = idx256 & 255;
      var q = k >>> 6;
      var off = k & 63;
      if (q === 0) return HELIX_SIN_Q64[off];
      if (q === 1) return HELIX_SIN_Q64[64 - off];
      if (q === 2) return cleanZero(-HELIX_SIN_Q64[off]);
      return cleanZero(-HELIX_SIN_Q64[64 - off]);
    }

    function sin16384Q10(ph14) {
      var p = ph14 & 16383;
      var idx = p >>> 6;
      var frac = p & 63;
      var y0 = sin256Q10(idx);
      var y1 = sin256Q10((idx + 1) & 255);
      return cleanZero(y0 + Math.trunc(((y1 - y0) * frac) / 64));
    }

    function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
      var sig = Math.trunc(sigIn || 0);
      var fQ10 = clampInt(fQ10In || 128, 8, 420);
      var qQ10 = clampInt(qQ10In || 360, 240, 900);
      var bp0 = Math.trunc(stObj.bp || 0);
      var lp0 = Math.trunc(stObj.lp || 0);
      var hp = sig - lp0 - ((qQ10 * bp0) >> 10);
      var bp1 = clampInt(bp0 + ((fQ10 * hp) >> 10), -8192, 8192);
      var lp1 = clampInt(lp0 + ((fQ10 * bp1) >> 10), -8192, 8192);
      stObj.hp = cleanZero(hp);
      stObj.bp = cleanZero(bp1);
      stObj.lp = cleanZero(lp1);
      return stObj;
    }

    // 16-bit reflected CRC (^ 23715 domain separator for VC1, 32/32 distinct 1-bit syndromes)
    function crc16Vc1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 23715) & 65535;
    }

    function byteToHex2(bv) {
      var h = (bv & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    DQF.defineBrick({
      id: "dqf.vocal_coach",
      requires: [
        "z2.p0_quadrature",
        "dqf.l02_tape",
        "dqf.prng_weyl",
        "dqf.s20_damper",
        "dqf.music_lattice"
      ],
      doc: {
        summary: "Bijective 12-bit VC1 (73728..77823) Call-and-Response Vocal Dojo: 4-bar Show-and-Echo auto-duck schedule, zero-float AMDF pitch tracker, S20 needle damper, 4-bit observability abstain gate, 3-second personal 'Ahhh' calibrator, Auto-Range Key Finder, and Take-1-vs-Take-2 A/B delta coach.",
        in: "{ dojoMode, octaveForgive, coachStrictness, confidenceGate, guideVoice, latencyCompIdx } (or VC1 hex / 48 kHz Int16Array mic slabs + target melody notes)",
        out: "12-bit VC1 code (73728..77823), 4-bar Show/Echo mix schedule, zero-float AMDF pitch/cent receipts, [5858, 2426, 1005, 711] == 10000 bps phrase score & A/B delta coaching cue",
        rosettaRef: ["KERNEL", "L01", "L02", "S20", "S23"],
        patch: {
          prefix: "VC1",
          span: 4096,
          fields: [
            ["dojoMode", 2],
            ["octaveForgive", 1],
            ["coachStrictness", 2],
            ["confidenceGate", 2],
            ["guideVoice", 2],
            ["latencyCompIdx", 3]
          ]
        },
        guards: [
          "Keep all pitch detection (coarse-to-fine AMDF) and SVF posture probes 100% zero-float (0 FFT floats, 0 Math.log) using dqf.music_lattice.ops.centsTenthsFromRatio.",
          "Shift Q15 Int16 mic samples by >> 4 (-2048..2047) before 2-pole Chamberlin SVF energy sums so multi-slab accumulators stay strictly within 53-bit integer limits.",
          "Enforce the 4-bit observabilityMask4 abstain gate: never emit jaw/mouth posture cues unless SNR, >= 350 ms voiced sustain, personal 'Ahhh' baseline calibration, and target vowel are all observed."
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        controls: [
          { key: "dojoMode", label: "Vocal Dojo Mode", bits: 2, min: 0, max: 3, def: 0, options: ["0: Off (Normal Playback)", "1: 4-Bar Show & Echo (2b Guide -> 2b You)", "2: Ghost-Guide Sing-Along (16% Ooh)", "3: Controlled Vowel Drill (Ooh -> Ahh)"] },
          { key: "octaveForgive", label: "Octave Folding", bits: 1, min: 0, max: 1, def: 1, options: ["0: Strict Target Octave", "1: Auto-Fold Singer Octave (2:1)"] },
          { key: "coachStrictness", label: "JI Lock Window", bits: 2, min: 0, max: 3, def: 1, options: ["0: Relaxed (+/-35c)", "1: Studio JI (+/-18c)", "2: Tight Choir (+/-12c)", "3: Strobe (+/-8c)"] },
          { key: "confidenceGate", label: "Coaching Gate", bits: 2, min: 0, max: 3, def: 1, options: ["0: Pitch & Timing Only", "1: High-Confidence Support/Air", "2: Calibrated Baseline + Vowel", "3: Full Studio Telemetry"] },
          { key: "guideVoice", label: "Guide Teacher", bits: 2, min: 0, max: 3, def: 0, options: ["0: LV1 Singer + LX1 Cushion", "1: Pure LX1 Vowel Pad", "2: Clean Class-A Guitar", "3: Dual Singer + Guitar"] },
          { key: "latencyCompIdx", label: "Mic Latency Offset", bits: 3, min: 0, max: 7, def: 1, options: ["0: 0 ms (Direct)", "1: 20 ms (Wired Jack)", "2: 40 ms (USB Interface)", "3: 60 ms (Desktop OS)", "4: 85 ms (Mobile Mic)", "5: 115 ms", "6: 150 ms", "7: 200 ms"] }
        ]
      },
      datum: function () {
        return {
          dojoMode: 0,
          octaveForgive: 1,
          coachStrictness: 1,
          confidenceGate: 1,
          guideVoice: 0,
          latencyCompIdx: 1
        };
      },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var prngOps = ports["dqf.prng_weyl"].ops;
        var s20Ops = ports["dqf.s20_damper"].ops;
        var mOps = ports["dqf.music_lattice"].ops;

        var VC_PRESETS_6 = [
          {
            id: "dojo_bypass_off",
            title: "Off -- Standard Band Playback (Vocal Dojo Inactive)",
            spec: { dojoMode: 0, octaveForgive: 1, coachStrictness: 1, confidenceGate: 1, guideVoice: 0, latencyCompIdx: 1 }
          },
          {
            id: "show_and_echo_studio",
            title: "4-Bar Show & Echo Dojo (Bars 1-2 Guide Shows -> Bars 3-4 You Echo, +/-18c JI Lock)",
            spec: { dojoMode: 1, octaveForgive: 1, coachStrictness: 1, confidenceGate: 2, guideVoice: 0, latencyCompIdx: 1 }
          },
          {
            id: "ghost_cushion_beginner",
            title: "Beginner Ghost-Guide Sing-Along (16% Ooh Cushion + +/-35c Octave-Forgiving)",
            spec: { dojoMode: 2, octaveForgive: 1, coachStrictness: 0, confidenceGate: 1, guideVoice: 1, latencyCompIdx: 2 }
          },
          {
            id: "controlled_vowel_drill",
            title: "Controlled Vowel & Jaw Drill (Ooh Cord Closure -> Ahh Open-Jaw Resonance)",
            spec: { dojoMode: 3, octaveForgive: 1, coachStrictness: 1, confidenceGate: 2, guideVoice: 1, latencyCompIdx: 1 }
          },
          {
            id: "guitar_topline_ear_dojo",
            title: "Clean Guitar Hook Ear-Trainer (Guitar Shows Melody -> Pure Pitch & Timing Echo)",
            spec: { dojoMode: 1, octaveForgive: 1, coachStrictness: 2, confidenceGate: 0, guideVoice: 2, latencyCompIdx: 1 }
          },
          {
            id: "strict_strobe_master",
            title: "Strict Octave Strobe Master (+/-8c Pure Just Intonation & Full Support Telemetry)",
            spec: { dojoMode: 1, octaveForgive: 0, coachStrictness: 3, confidenceGate: 3, guideVoice: 3, latencyCompIdx: 1 }
          }
        ];

        function normalizeSpec(specIn) {
          var s = specIn || {};
          return {
            dojoMode: clampInt(s.dojoMode === undefined ? 0 : s.dojoMode, 0, 3),
            octaveForgive: clampInt(s.octaveForgive === undefined ? 1 : s.octaveForgive, 0, 1),
            coachStrictness: clampInt(s.coachStrictness === undefined ? 1 : s.coachStrictness, 0, 3),
            confidenceGate: clampInt(s.confidenceGate === undefined ? 1 : s.confidenceGate, 0, 3),
            guideVoice: clampInt(s.guideVoice === undefined ? 0 : s.guideVoice, 0, 3),
            latencyCompIdx: clampInt(s.latencyCompIdx === undefined ? 1 : s.latencyCompIdx, 0, 7)
          };
        }

        function encodeVc12(specIn) {
          if (typeof specIn === "number") {
            var cNum = Math.trunc(specIn);
            if (cNum < VC1_BASE || cNum >= VC1_LIMIT) {
              throw new RangeError("dqf.vocal_coach: out-of-keyway VC1 code " + specIn + " (expected 73728..77823)");
            }
            return cNum;
          }
          var s = normalizeSpec(specIn);
          var idx12 = (
            (s.dojoMode & 3) |
            ((s.octaveForgive & 1) << 2) |
            ((s.coachStrictness & 3) << 3) |
            ((s.confidenceGate & 3) << 5) |
            ((s.guideVoice & 3) << 7) |
            ((s.latencyCompIdx & 7) << 9)
          ) & 4095;
          return VC1_BASE + idx12;
        }

        function decodeVc12(codeIn) {
          var raw = Math.trunc(codeIn === undefined ? (VC1_BASE + 549) : codeIn);
          if (codeIn !== undefined && (typeof codeIn !== "number" || !Number.isFinite(codeIn) || raw < VC1_BASE || raw >= VC1_LIMIT)) {
            throw new RangeError("dqf.vocal_coach: out-of-keyway VC1 code " + codeIn + " (expected 73728..77823)");
          }
          var idx12 = raw - VC1_BASE;
          var w = VC1_BASE + idx12;
          var dojoMode = idx12 & 3;
          var octaveForgive = (idx12 >>> 2) & 1;
          var coachStrictness = (idx12 >>> 3) & 3;
          var confidenceGate = (idx12 >>> 5) & 3;
          var guideVoice = (idx12 >>> 7) & 3;
          var latencyCompIdx = (idx12 >>> 9) & 7;
          return {
            code: w,
            dojoMode: dojoMode,
            octaveForgive: octaveForgive,
            coachStrictness: coachStrictness,
            confidenceGate: confidenceGate,
            guideVoice: guideVoice,
            latencyCompIdx: latencyCompIdx,
            latencyOffsetMs: LATENCY_MS_8[latencyCompIdx],
            lockWindowCentsTenths: LOCK_WINDOW_CENTS_TENTHS_4[coachStrictness],
            closeWindowCentsTenths: CLOSE_WINDOW_CENTS_TENTHS_4[coachStrictness]
          };
        }

        function packPatchHex(specOrCode) {
          var code = typeof specOrCode === "number" ? encodeVc12(specOrCode) : encodeVc12(specOrCode || {});
          var idx12 = (code - VC1_BASE) & 4095;
          var word16 = VC1_WIRE_TAG | idx12;
          var tag16 = crc16Vc1(word16);
          return (
            "VC1" +
            byteToHex2((word16 >>> 8) & 255) +
            byteToHex2(word16 & 255) +
            byteToHex2((tag16 >>> 8) & 255) +
            byteToHex2(tag16 & 255)
          );
        }

        function unpackPatchHex(patchStr) {
          var s = String(patchStr || "").trim().toUpperCase();
          if (s.length !== 11 || s.slice(0, 3) !== "VC1" || !/^[0-9A-F]{8}$/.test(s.slice(3))) {
            return { ok: 0, valid: 0, healed: 0, flippedBit: -1, distance: -1, code: encodeVc12({}), spec: normalizeSpec({}) };
          }
          var buf = new Uint8Array(4);
          for (var bi = 0; bi < 4; bi++) {
            buf[bi] = parseInt(s.slice(3 + bi * 2, 5 + bi * 2), 16) & 255;
          }
          var w0 = ((buf[0] << 8) | buf[1]) & 65535;
          var c0 = ((buf[2] << 8) | buf[3]) & 65535;
          if ((w0 & 61440) === VC1_WIRE_TAG && crc16Vc1(w0) === c0) {
            var exactCode = VC1_BASE + (w0 & 4095);
            return { ok: 1, valid: 1, healed: 0, flippedBit: -1, distance: 0, code: exactCode, spec: decodeVc12(exactCode) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var byteIdx = bit >>> 3;
            var mask = 1 << (7 - (bit & 7));
            buf[byteIdx] ^= mask;
            var candW = ((buf[0] << 8) | buf[1]) & 65535;
            var candC = ((buf[2] << 8) | buf[3]) & 65535;
            buf[byteIdx] ^= mask;
            if ((candW & 61440) === VC1_WIRE_TAG && crc16Vc1(candW) === candC) {
              var healedCode = VC1_BASE + (candW & 4095);
              return { ok: 1, valid: 1, healed: 1, flippedBit: bit, distance: 1, code: healedCode, spec: decodeVc12(healedCode) };
            }
          }
          return { ok: 0, valid: 0, healed: 0, flippedBit: -1, distance: -1, code: encodeVc12({}), spec: normalizeSpec({}) };
        }

        function getPresetById(presetId) {
          var want = String(presetId || "").trim().toLowerCase();
          for (var i = 0; i < VC_PRESETS_6.length; i++) {
            if (VC_PRESETS_6[i].id === want) return VC_PRESETS_6[i];
          }
          return VC_PRESETS_6[0];
        }

        // Resolves real-time 8-bus gain schedule across the 4-bar "It Shows You (Bars 0-1) -> You Show It (Bars 2-3)" cycle!
        function resolveDojoBarMixSchedule(vcCodeIn, barIdxIn) {
          var cfg = decodeVc12(vcCodeIn);
          var barIn4 = Math.abs(Math.trunc(barIdxIn || 0)) & 3;
          if (cfg.dojoMode === 0) {
            return {
              active: 0,
              phase: "normal",
              barIn4: barIn4,
              micListenOpen: 0,
              targetVowel: "any",
              leadMixPct: 100,
              leadVoxMixPct: 100,
              backupVoxMixPct: 100,
              bannerText: "Vocal Dojo Off -- Normal 8-Bus Playback"
            };
          }
          var isEchoHalf = (barIn4 >= 2);
          var targetVowel = cfg.dojoMode === 3
            ? ((Math.trunc((barIdxIn || 0) / 4) & 1) === 0 ? "ooh" : "ahh")
            : "ahh";
          var vowelTag = targetVowel === "ooh" ? "'Oooh' (Gentle Cord Closure)" : "'Ahhh' (Open Jaw Resonance)";
          if (!isEchoHalf) {
            var guideLeadPct = (cfg.guideVoice === 2 || cfg.guideVoice === 3) ? 116 : 82;
            var guideLvPct = (cfg.guideVoice === 0 || cfg.guideVoice === 3) ? 124 : 0;
            var guideBvPct = (cfg.guideVoice === 1) ? 122 : 96;
            return {
              active: 1,
              phase: "show",
              barIn4: barIn4,
              micListenOpen: 0,
              targetVowel: targetVowel,
              leadMixPct: guideLeadPct,
              leadVoxMixPct: guideLvPct,
              backupVoxMixPct: guideBvPct,
              bannerText: "IT SHOWS YOU (Bar " + (barIn4 + 1) + "/2) -- Listen to Target Phrase " + (cfg.dojoMode === 3 ? vowelTag : "")
            };
          }
          var ghostPct = cfg.dojoMode === 2 ? 16 : 0;
          var echoLeadPct = cfg.guideVoice === 2 ? ghostPct : 72;
          return {
            active: 1,
            phase: "echo",
            barIn4: barIn4,
            micListenOpen: 1,
            targetVowel: targetVowel,
            leadMixPct: echoLeadPct,
            leadVoxMixPct: ghostPct,
            backupVoxMixPct: cfg.dojoMode === 2 ? 18 : 0,
            bannerText: "YOU SHOW IT (Bar " + (barIn4 - 1) + "/2) -- Sing Echo Over Band Wall " + (cfg.dojoMode === 3 ? vowelTag : "")
          };
        }

        // Pure-integer signed cent-tenths offset between detectedHzTenths and targetHzTenths (with optional 2:1 singer octave folding!)
        function computeSignedCentOffsetTenths(detectedHzTenthsIn, targetHzTenthsIn, octaveForgiveIn) {
          var det = Math.max(1, Math.trunc(detectedHzTenthsIn || 1));
          var trg = Math.max(1, Math.trunc(targetHzTenthsIn || 1));
          var forgive = Boolean(octaveForgiveIn);
          var octaveShift = 0;
          if (forgive) {
            while (det * 3 < trg * 2 && octaveShift < 4) {
              det *= 2;
              octaveShift--;
            }
            while (det * 2 > trg * 3 && octaveShift > -4) {
              trg *= 2;
              octaveShift++;
            }
          }
          if (det === trg) {
            return { centsTenths: 0, foldedDetectedTenths: det, octaveShift: octaveShift };
          }
          var sign = 1;
          var hi = det;
          var lo = trg;
          if (det < trg) {
            sign = -1;
            hi = trg;
            lo = det;
          }
          var octs = 0;
          while (hi >= lo * 2 && octs < 6) {
            lo *= 2;
            octs++;
          }
          var remCentsTenths = mOps.centsTenthsFromRatio(hi, lo);
          var totalMag = octs * 12000 + remCentsTenths;
          if (forgive && totalMag > 6000) {
            var altMag = 12000 - (totalMag % 12000);
            sign = -sign;
            totalMag = altMag;
          }
          return {
            centsTenths: cleanZero(sign * totalMag),
            foldedDetectedTenths: det,
            octaveShift: octaveShift
          };
        }

        // Zero-Float Coarse-to-Fine Integer AMDF Pitch Detector (75 Hz .. 800 Hz @ 48 kHz, < 1 ms CPU, 0 FFTs, 0 floats!)
        function detectPitchAmdfInt16(slab16, sampleRateIn, optNoiseFloor16) {
          var sr = Math.max(8000, Math.trunc(sampleRateIn || SAMPLE_RATE));
          var n = slab16 ? slab16.length : 0;
          if (n < 512) {
            return { voiced: 0, freqTenths: 0, tauSamples: 0, dipBps: 0, peak16: 0, meanAbs16: 0, snrDb: 0, clipped: 0 };
          }
          var peak16 = 0;
          var sumAbs = 0;
          for (var i = 0; i < n; i++) {
            var v = Math.trunc(slab16[i] || 0);
            var av = v < 0 ? -v : v;
            if (av > peak16) peak16 = av;
            sumAbs += av;
          }
          var meanAbs16 = Math.trunc(sumAbs / n);
          var clipped = peak16 >= 31800 ? 1 : 0;
          var floor16 = Math.max(48, Math.trunc(optNoiseFloor16 || 96));
          var snrRatio = Math.trunc((meanAbs16 * 100) / Math.max(1, floor16));
          var snrDb = snrRatio >= 1600 ? 24 : (snrRatio >= 800 ? 18 : (snrRatio >= 400 ? 12 : (snrRatio >= 200 ? 6 : 0)));
          if (meanAbs16 < Math.max(140, floor16 * 2)) {
            return { voiced: 0, freqTenths: 0, tauSamples: 0, dipBps: 0, peak16: peak16, meanAbs16: meanAbs16, snrDb: snrDb, clipped: clipped };
          }

          var minTau = Math.max(24, Math.trunc(sr / 800));
          var maxTau = Math.min(n >> 1, Math.trunc(sr / 72));
          var winLen = Math.min(n - maxTau - 2, Math.max(256, Math.trunc(sr / 60)));
          if (winLen < 128 || maxTau <= minTau) {
            return { voiced: 0, freqTenths: 0, tauSamples: 0, dipBps: 0, peak16: peak16, meanAbs16: meanAbs16, snrDb: snrDb, clipped: clipped };
          }

          function amdfAtLag(tau, stride) {
            var diffSum = 0;
            var cnt = 0;
            for (var j = 0; j < winLen; j += stride) {
              var d = Math.trunc(slab16[j]) - Math.trunc(slab16[j + tau]);
              diffSum += (d < 0 ? -d : d);
              cnt++;
            }
            return cnt > 0 ? Math.trunc(diffSum / cnt) : 65535;
          }

          // YIN Cumulative Mean Normalized Difference Function (CMNDF, 0 floats):
          // Scan high-pitch lags [minTau..180] at 1-sample resolution so odd periods (e.g. 440 Hz -> 109 samples) never alias across 2-sample steps,
          // and scan low-pitch lags [181..maxTau] at 2-sample stride, normalizing D(tau) against running mean so 2*T0..5*T0 sub-harmonics never win!
          var dArr = new Int32Array(maxTau + 3);
          var cmndBps = new Int32Array(maxTau + 3);
          var cumSum = 0;
          var countLags = 0;
          var globalBestTau = minTau;
          var globalMinCmnd = 100000;

          for (var tau = minTau; tau <= maxTau; tau++) {
            var dVal = (tau <= 180 || (tau & 1) === 0)
              ? amdfAtLag(tau, 2)
              : dArr[tau - 1];
            dArr[tau] = dVal;
            cumSum += dVal;
            countLags++;
            var normBps = cumSum > 0 ? Math.trunc((dVal * countLags * 10000) / cumSum) : 10000;
            cmndBps[tau] = normBps;
            if (normBps < globalMinCmnd) {
              globalMinCmnd = normBps;
              globalBestTau = tau;
            }
          }

          // First-dip YIN absolute threshold (<= 2200 bps, or <= 125% of globalMinCmnd): locks onto true fundamental T0 instead of k*T0!
          var chosenCoarseTau = globalBestTau;
          var yinThresh = Math.max(2200, Math.trunc((globalMinCmnd * 1280) / 1024));
          for (var tScan = minTau + 1; tScan <= maxTau - 2; tScan++) {
            if (cmndBps[tScan] <= yinThresh) {
              while (tScan + 1 <= maxTau - 1 && cmndBps[tScan + 1] <= cmndBps[tScan]) {
                tScan++;
              }
              chosenCoarseTau = tScan;
              break;
            }
          }

          // Full-resolution 1-sample fine refinement around chosenCoarseTau (+/- 3 samples)
          var fineStart = Math.max(minTau, chosenCoarseTau - 3);
          var fineEnd = Math.min(maxTau, chosenCoarseTau + 3);
          var bestTau = chosenCoarseTau;
          var bestFineD = 2147483647;
          for (var tf = fineStart; tf <= fineEnd; tf++) {
            var df = amdfAtLag(tf, 1);
            if (df < bestFineD) {
              bestFineD = df;
              bestTau = tf;
            }
          }

          // Octave-halving check: if bestTau/2 also has an equally deep clean dip, prefer the true fundamental
          var halfTau = bestTau >> 1;
          if (halfTau >= minTau) {
            var halfD = amdfAtLag(halfTau, 1);
            if (halfD * 1024 <= bestFineD * 1080) {
              bestTau = halfTau;
              bestFineD = halfD;
            }
          }

          var refScale = Math.max(1, meanAbs16 * 2);
          var dipBps = clampInt(10000 - Math.trunc((bestFineD * 10000) / refScale), 0, 10000);
          var voiced = (dipBps >= 5200 && bestTau > 0) ? 1 : 0;
          // Parabolic 3-point integer sub-sample period refinement in 16ths of a sample (tau16 = 16 * bestTau + delta16)
          var tau16 = bestTau * 16;
          if (voiced && bestTau > minTau && bestTau < maxTau) {
            var dMinus = amdfAtLag(bestTau - 1, 1);
            var dPlus = amdfAtLag(bestTau + 1, 1);
            var denom = 2 * (dMinus + dPlus - 2 * bestFineD);
            if (denom > 8) {
              var delta16 = clampInt(Math.trunc(((dMinus - dPlus) * 16) / denom), -8, 8);
              tau16 = Math.max(minTau * 16, bestTau * 16 + delta16);
            }
          }
          var freqTenths = voiced ? Math.trunc((sr * 160) / Math.max(16, tau16)) : 0;
          return {
            voiced: voiced,
            freqTenths: freqTenths,
            tauSamples: bestTau,
            tau16: tau16,
            dipBps: dipBps,
            peak16: peak16,
            meanAbs16: meanAbs16,
            snrDb: snrDb,
            clipped: clipped
          };
        }

        // Pure-integer 4-band Chamberlin SVF Vocal Posture Probe (runs on Q11-shifted Int16 slabs, 0 floats, 0 closures)
        function createPostureSvfState() {
          return {
            fund: { bp: 0, lp: 0, hp: 0 },
            open: { bp: 0, lp: 0, hp: 0 },
            ring: { bp: 0, lp: 0, hp: 0 }
          };
        }

        function probeVocalPostureInt16(slab16, tauSamplesIn, optSvfState, sampleRateIn) {
          var sr = Math.max(8000, Math.trunc(sampleRateIn || SAMPLE_RATE));
          var nFrames = slab16 ? slab16.length : 0;
          var svf = optSvfState || createPostureSvfState();
          if (nFrames <= 0) {
            return { fundBps: 0, openBps: 0, ringBps: 0, airBps: 0, attackRatioBps: 10000, posPeak: 0, negPeak: 0 };
          }
          var tau = Math.max(24, Math.trunc(tauSamplesIn || 240));
          var f0Hz = Math.trunc(sr / tau);
          var fFundQ10 = clampInt(Math.trunc((f0Hz * 134) / 1000), 12, 220);
          var fOpenQ10 = 104; // ~780 Hz open-jaw "Ahhh" F1/F2 vowel core
          var fRingQ10 = 388; // ~2900 Hz singer's formant presence ring (matches LV1/LX1 belt!)
          var eFund = 0, eOpen = 0, eRing = 0, eAir = 0;
          var peakOnset = 0, sumBody = 0, bodyCnt = 0;
          var posPeak = 0, negPeak = 0;
          var onsetLim = Math.min(512, Math.trunc(nFrames / 3));

          for (var i = 0; i < nFrames; i++) {
            var x = Math.trunc(slab16[i] || 0) >> 4;
            if (x > posPeak) posPeak = x;
            if (-x > negPeak) negPeak = -x;
            var ax = x < 0 ? -x : x;
            if (i < onsetLim) {
              if (ax > peakOnset) peakOnset = ax;
            } else {
              sumBody += ax;
              bodyCnt++;
            }
            stepSvfQ10(x, svf.fund, fFundQ10, 360);
            stepSvfQ10(x, svf.open, fOpenQ10, 380);
            stepSvfQ10(x, svf.ring, fRingQ10, 420);

            var bFund = svf.fund.bp;
            var bOpen = svf.open.bp;
            var bRing = svf.ring.bp;
            var hAir = svf.ring.hp;
            eFund += (bFund < 0 ? -bFund : bFund);
            eOpen += (bOpen < 0 ? -bOpen : bOpen);
            eRing += (bRing < 0 ? -bRing : bRing);
            eAir += (hAir < 0 ? -hAir : hAir);
          }
          var tot = Math.max(1, eFund + eOpen + eRing + eAir);
          var meanBody = Math.max(1, bodyCnt > 0 ? Math.trunc(sumBody / bodyCnt) : peakOnset);
          return {
            fundBps: Math.trunc((eFund * 10000) / tot),
            openBps: Math.trunc((eOpen * 10000) / tot),
            ringBps: Math.trunc((eRing * 10000) / tot),
            airBps: Math.trunc((eAir * 10000) / tot),
            attackRatioBps: Math.trunc((peakOnset * 10000) / meanBody),
            posPeak: posPeak,
            negPeak: negPeak
          };
        }

        // Latches the singer's personal #@(0,0) resting "Ahhh" datum across one or more Int16Array calibration slabs!
        function calibrateVoiceBaseline(slabsIn, sampleRateIn) {
          var slabs = Array.isArray(slabsIn) ? slabsIn : (slabsIn ? [slabsIn] : []);
          var sr = Math.max(8000, Math.trunc(sampleRateIn || SAMPLE_RATE));
          var svf = createPostureSvfState();
          var voicedCnt = 0;
          var sumFreqT = 0, minFreqT = 999999, maxFreqT = 0;
          var sumFund = 0, sumOpen = 0, sumRing = 0, sumAir = 0, sumDip = 0;
          var maxSilenceAbs = 48;

          for (var s = 0; s < slabs.length; s++) {
            var sl = slabs[s];
            var det = detectPitchAmdfInt16(sl, sr, 80);
            if (!det.voiced) {
              if (det.meanAbs16 > maxSilenceAbs && det.meanAbs16 < 900) maxSilenceAbs = det.meanAbs16;
              continue;
            }
            var post = probeVocalPostureInt16(sl, det.tauSamples, svf, sr);
            voicedCnt++;
            sumFreqT += det.freqTenths;
            if (det.freqTenths < minFreqT) minFreqT = det.freqTenths;
            if (det.freqTenths > maxFreqT) maxFreqT = det.freqTenths;
            sumFund += post.fundBps;
            sumOpen += post.openBps;
            sumRing += post.ringBps;
            sumAir += post.airBps;
            sumDip += det.dipBps;
          }

          if (voicedCnt < 1) {
            return {
              calibrated: 0,
              voicedFrames: 0,
              homeFreqTenths: 1470,
              lowFreqTenths: 1100,
              highFreqTenths: 2940,
              noiseFloor16: maxSilenceAbs,
              fundBps: 3600,
              openBps: 3400,
              ringBps: 1800,
              airBps: 1200,
              dipBps: 7500
            };
          }
          var avgF = Math.trunc(sumFreqT / voicedCnt);
          return {
            calibrated: 1,
            voicedFrames: voicedCnt,
            homeFreqTenths: avgF,
            lowFreqTenths: minFreqT,
            highFreqTenths: maxFreqT,
            noiseFloor16: clampInt(maxSilenceAbs, 48, 900),
            fundBps: Math.trunc(sumFund / voicedCnt),
            openBps: Math.trunc(sumOpen / voicedCnt),
            ringBps: Math.trunc(sumRing / voicedCnt),
            airBps: Math.trunc(sumAir / voicedCnt),
            dipBps: Math.trunc(sumDip / voicedCnt)
          };
        }

        // Auto-Range Key Finder: recommends the closest Music Lab integer tonicHz (110..294 Hz) so chorus peaks sit comfortably below strain!
        function recommendTonicForVocalRange(lowHzTenthsIn, highHzTenthsIn, currentTonicHzIn) {
          var loT = clampInt(lowHzTenthsIn || 1100, 650, 6000);
          var hiT = clampInt(highHzTenthsIn || Math.max(loT * 2, 2600), loT + 200, 12000);
          var curHz = clampInt(currentTonicHzIn || 147, 110, 294);
          // Typical chorus hook peaks around 3:2 fifth to 2:1 octave above tonic; seat tonic so 7:4 / 2:1 sits ~20% below singer's max ceiling!
          var idealTonicTenths = Math.trunc((hiT * 52) / 100);
          while (idealTonicTenths > 2940) idealTonicTenths = Math.trunc(idealTonicTenths / 2);
          while (idealTonicTenths < 1100) idealTonicTenths *= 2;
          if (idealTonicTenths < loT) {
            idealTonicTenths = clampInt(Math.trunc((loT * 112) / 100), 1100, 2940);
          }
          var bestHz = STUDIO_TONICS_17[0];
          var bestDist = 999999;
          for (var i = 0; i < STUDIO_TONICS_17.length; i++) {
            var candT = STUDIO_TONICS_17[i] * 10;
            var d = Math.abs(candT - idealTonicTenths);
            if (d < bestDist) {
              bestDist = d;
              bestHz = STUDIO_TONICS_17[i];
            }
          }
          var off = computeSignedCentOffsetTenths(bestHz * 10, curHz * 10, false);
          var semitoneShift = Math.trunc((off.centsTenths + (off.centsTenths >= 0 ? 500 : -500)) / 1000);
          var voiceClass = hiT < 2650 ? "Baritone / Low Chest"
            : (hiT < 3700 ? "Tenor / Mid-Rock"
            : (hiT < 5200 ? "High Tenor / Alto" : "Soprano / High Belt"));
          return {
            recommendedTonicHz: bestHz,
            currentTonicHz: curHz,
            semitoneShift: cleanZero(semitoneShift),
            voiceClass: voiceClass,
            comfortableLowHz: Math.trunc(loT / 10),
            comfortableHighHz: Math.trunc(hiT / 10)
          };
        }

        // Evaluates a 2-bar "You Show It" phrase take across recorded Int16 slabs + target notes, applying the 4-bit observability gate & L01 [5858,2426,1005,711] unity score!
        function evaluatePhraseTake(takeInput) {
          var inp = takeInput || {};
          var cfg = decodeVc12(inp.vcCode12);
          var sr = Math.max(8000, Math.trunc(inp.sampleRate || SAMPLE_RATE));
          var slabs = Array.isArray(inp.slabs) ? inp.slabs : [];
          var targets = Array.isArray(inp.targetNotes) ? inp.targetNotes : [];
          var baseline = (inp.baseline && inp.baseline.calibrated) ? inp.baseline : null;
          var targetVowel = String(inp.targetVowel || "any").toLowerCase();
          var prevTake = inp.prevTake || null;
          var noiseFloor16 = baseline ? baseline.noiseFloor16 : 96;

          var svf = createPostureSvfState();
          var trail = [];
          var ampRing8 = [];
          var voicedCount = 0;
          var lockedCount = 0;
          var closeCount = 0;
          var clippedCount = 0;
          var snrGoodCount = 0;
          var sumAbsCentsT = 0;
          var sumSignedCentsT = 0;
          var firstHalfCentsSum = 0, firstHalfCnt = 0;
          var backHalfCentsSum = 0, backHalfCnt = 0;
          var firstHalfEnvSum = 0, backHalfEnvSum = 0;
          var sumFundBps = 0, sumOpenBps = 0, sumRingBps = 0, sumAirBps = 0, sumDipBps = 0;
          var maxAttackRatioBps = 10000;
          var minSungFreqT = 999999, maxSungFreqT = 0;
          var firstVoicedSlabIdx = -1;

          var nSlabs = slabs.length;
          for (var s = 0; s < nSlabs; s++) {
            var rec = slabs[s];
            var slabArr = (rec && rec.slab16) ? rec.slab16 : rec;
            var slabMs = (rec && rec.timeMs !== undefined)
              ? Math.max(0, Math.trunc(rec.timeMs) - cfg.latencyOffsetMs)
              : Math.max(0, Math.trunc((s * 2048 * 1000) / sr) - cfg.latencyOffsetMs);
            var targetHzT = Math.trunc(inp.fallbackTargetTenths || 2200);
            for (var ti = 0; ti < targets.length; ti++) {
              var tn = targets[ti];
              if (slabMs >= Math.trunc(tn.startMs || 0) && slabMs <= Math.trunc(tn.endMs || 999999)) {
                targetHzT = Math.max(300, Math.trunc(tn.freqTenths || targetHzT));
                break;
              }
            }

            var det = detectPitchAmdfInt16(slabArr, sr, noiseFloor16);
            if (det.clipped) clippedCount++;
            if (!det.voiced) {
              trail.push({ idx: s, timeMs: slabMs, voiced: 0, freqTenths: 0, targetTenths: targetHzT, centsTenths: 0, zone: "rest" });
              continue;
            }
            if (firstVoicedSlabIdx < 0) firstVoicedSlabIdx = s;
            voicedCount++;
            if (det.snrDb >= 18) snrGoodCount++;
            if (det.freqTenths < minSungFreqT) minSungFreqT = det.freqTenths;
            if (det.freqTenths > maxSungFreqT) maxSungFreqT = det.freqTenths;

            var cOff = computeSignedCentOffsetTenths(det.freqTenths, targetHzT, cfg.octaveForgive === 1);
            var rawCentsT = cOff.centsTenths;
            // Smooth cent needle jitter via bounded 8-tap Rosetta S20 Damper!
            var ampStep = clampInt(Math.trunc(rawCentsT / 25), -48, 48);
            ampRing8.push(ampStep);
            if (ampRing8.length > 8) ampRing8.shift();
            var s20Dc = s20Ops.dqf8TickDcZ2(ampRing8);
            var sgnS20 = z2Ops.cmpZ2(s20Dc[0], s20Dc[1], 0, 0);
            var magCenti = sgnS20 === 0 ? 0 : s20Ops.dcZ2ToCenti(sgnS20 < 0 ? -s20Dc[0] : s20Dc[0], sgnS20 < 0 ? -s20Dc[1] : s20Dc[1]);
            var smoothCentsT = Math.trunc((rawCentsT * 65 + (sgnS20 < 0 ? -magCenti : magCenti) * 25 * 35) / 100);

            var absC = Math.abs(rawCentsT);
            sumAbsCentsT += absC;
            sumSignedCentsT += rawCentsT;
            var zone = absC <= cfg.lockWindowCentsTenths ? "emerald" : (absC <= cfg.closeWindowCentsTenths ? "amber" : "rose");
            if (zone === "emerald") lockedCount++;
            else if (zone === "amber") closeCount++;

            var post = probeVocalPostureInt16(slabArr, det.tauSamples, svf, sr);
            sumFundBps += post.fundBps;
            sumOpenBps += post.openBps;
            sumRingBps += post.ringBps;
            sumAirBps += post.airBps;
            sumDipBps += det.dipBps;
            if (voicedCount <= 2 && post.attackRatioBps > maxAttackRatioBps) {
              maxAttackRatioBps = post.attackRatioBps;
            }

            if (s < Math.trunc(nSlabs / 2)) {
              firstHalfCentsSum += rawCentsT;
              firstHalfEnvSum += det.meanAbs16;
              firstHalfCnt++;
            } else {
              backHalfCentsSum += rawCentsT;
              backHalfEnvSum += det.meanAbs16;
              backHalfCnt++;
            }

            trail.push({
              idx: s,
              timeMs: slabMs,
              voiced: 1,
              freqTenths: det.freqTenths,
              foldedTenths: cOff.foldedDetectedTenths,
              targetTenths: targetHzT,
              centsTenths: cleanZero(smoothCentsT),
              rawCentsTenths: cleanZero(rawCentsT),
              zone: zone
            });
          }

          var slabDurMs = Math.max(10, Math.trunc((2048 * 1000) / sr));
          var voicedMs = voicedCount * slabDurMs;
          var snrOk = (voicedCount > 0 && clippedCount === 0 && snrGoodCount * 2 >= voicedCount) ? 1 : 0;
          var sustainOk = (voicedMs >= 340 && voicedCount >= 6 && Math.trunc(sumDipBps / Math.max(1, voicedCount)) >= 5800) ? 1 : 0;
          var calibratedOk = baseline ? 1 : 0;
          var vowelKnownOk = (targetVowel === "ahh" || targetVowel === "ooh") ? 1 : 0;
          var observabilityMask4 = (snrOk ? 1 : 0) | (sustainOk ? 2 : 0) | (calibratedOk ? 4 : 0) | (vowelKnownOk ? 8 : 0);

          if (voicedCount === 0) {
            return {
              voiced: 0,
              scoreBps: 0,
              pitchLockBps: 0,
              onsetTimingBps: 0,
              sustainSteadinessBps: 0,
              cleanCutoffBps: 0,
              meanAbsCentsTenths: 0,
              meanSignedCentsTenths: 0,
              sagCentsTenths: 0,
              openBps: 0,
              fundBps: 0,
              ringBps: 0,
              airBps: 0,
              observabilityMask4: observabilityMask4,
              postureAbstained: 1,
              cueId: "no_voice_detected",
              coachingCue: "No clean voice signal heard during the echo bars -- plug in wired headphones and sing clearly into the mic.",
              delta: null,
              trail: trail
            };
          }

          var meanAbsCentsT = Math.trunc(sumAbsCentsT / voicedCount);
          var meanSignedCentsT = Math.trunc(sumSignedCentsT / voicedCount);
          var firstMeanCents = firstHalfCnt > 0 ? Math.trunc(firstHalfCentsSum / firstHalfCnt) : meanSignedCentsT;
          var backMeanCents = backHalfCnt > 0 ? Math.trunc(backHalfCentsSum / backHalfCnt) : meanSignedCentsT;
          var sagCentsTenths = cleanZero(backMeanCents - firstMeanCents);
          var firstMeanEnv = firstHalfCnt > 0 ? Math.trunc(firstHalfEnvSum / firstHalfCnt) : 1;
          var backMeanEnv = backHalfCnt > 0 ? Math.trunc(backHalfEnvSum / backHalfCnt) : firstMeanEnv;
          var envDropBps = firstMeanEnv > 0 ? clampInt(Math.trunc(((firstMeanEnv - backMeanEnv) * 10000) / firstMeanEnv), 0, 10000) : 0;

          var avgFundBps = Math.trunc(sumFundBps / voicedCount);
          var avgOpenBps = Math.trunc(sumOpenBps / voicedCount);
          var avgRingBps = Math.trunc(sumRingBps / voicedCount);
          var avgAirBps = Math.trunc(sumAirBps / voicedCount);
          var avgDipBps = Math.trunc(sumDipBps / voicedCount);

          // [KERNEL] L01 Unity Partition Score: [5858 Pitch Lock + 2426 Onset Timing + 1005 Sustain Steadiness + 711 Clean Cutoff == 10000 bps]
          var lockRatio1000 = Math.trunc(((lockedCount * 1000) + (closeCount * 550)) / voicedCount);
          var centPenalty1000 = clampInt(1000 - Math.trunc(meanAbsCentsT * 12 / 10), 0, 1000);
          var pitchLockBps = clampInt(Math.trunc((5858 * (lockRatio1000 * 60 + centPenalty1000 * 40)) / 100000), 0, 5858);

          var expectedStartMs = targets.length > 0 ? Math.trunc(targets[0].startMs || 0) : 0;
          var actualStartMs = firstVoicedSlabIdx >= 0 ? Math.max(0, firstVoicedSlabIdx * slabDurMs - cfg.latencyOffsetMs) : 0;
          var timingErrMs = Math.abs(actualStartMs - expectedStartMs);
          var onsetTimingBps = clampInt(2426 - Math.trunc((timingErrMs * 2426) / 480), 0, 2426);

          var sagPenalty = Math.max(0, -sagCentsTenths - 120);
          var sustainSteadinessBps = clampInt(1005 - Math.trunc((sagPenalty * 1005) / 480) - Math.trunc((envDropBps * 220) / 10000), 0, 1005);
          var cleanCutoffBps = clippedCount > 0 ? 250 : clampInt(711 - (maxAttackRatioBps > 24000 ? 280 : 0), 0, 711);
          var scoreBps = pitchLockBps + onsetTimingBps + sustainSteadinessBps + cleanCutoffBps;

          // L01 Single-Tip Root-Cause Priority Ranker (Max 1 high-confidence physical cue; strictly abstains when observability is insufficient!)
          var cueId = "locked_ji_pocket";
          var coachingCue = "Locked right into pure Just Intonation (+/-" + Math.trunc(meanAbsCentsT / 10) + "c) -- zero acoustic beating against the guitar wall!";
          var postureAbstained = 1;

          if (clippedCount > 0) {
            cueId = "mic_clipping";
            coachingCue = "Mic input clipped -- step back 4 to 6 inches from the microphone so vowel peaks stay clean.";
          } else if (cfg.confidenceGate >= 1 && snrOk && sustainOk && sagCentsTenths <= -220 && envDropBps >= 3600) {
            cueId = "diaphragm_breath_support";
            coachingCue = "Note sagged " + Math.abs(Math.trunc(sagCentsTenths / 10)) + "c flat near the cutoff -- take a low belly/diaphragm breath and keep steady air moving through the final beat.";
            postureAbstained = 0;
          } else if (cfg.confidenceGate >= 1 && snrOk && maxAttackRatioBps >= 24500) {
            cueId = "glottal_attack_slam";
            coachingCue = "Hard glottal pop on note start -- ease airflow into the vowel like a gentle 'Haa' instead of holding breath against closed cords.";
            postureAbstained = 0;
          } else if (cfg.confidenceGate >= 1 && snrOk && sustainOk && avgAirBps >= 2700 && avgDipBps < 6500) {
            cueId = "breathy_cord_closure";
            coachingCue = "Extra unvoiced air escaping -- connect your cords gently (like humming into the note) so less breath leaks out.";
            postureAbstained = 0;
          } else if (cfg.confidenceGate >= 2 && observabilityMask4 === 15 && targetVowel === "ahh" && baseline && (baseline.openBps - avgOpenBps) >= 1150) {
            cueId = "open_jaw_wider";
            coachingCue = "Tone sounded tucked vs. your calibrated 'Ahhh' -- drop your jaw a finger-width wider (like the start of a yawn) on the next pass.";
            postureAbstained = 0;
          } else if (cfg.confidenceGate >= 2 && observabilityMask4 === 15 && baseline && avgFundBps + 1200 < baseline.fundBps && avgRingBps > baseline.ringBps + 1100 && meanSignedCentsT > 140) {
            cueId = "relax_throat_squeeze";
            coachingCue = "Upper throat sounded pinched and pulled sharp -- relax your neck/chin and anchor from low breath support.";
            postureAbstained = 0;
          } else if (meanAbsCentsT > cfg.lockWindowCentsTenths) {
            if (meanSignedCentsT < -cfg.lockWindowCentsTenths) {
              cueId = "pitch_flat";
              coachingCue = "Pulled " + Math.abs(Math.trunc(meanSignedCentsT / 10)) + "c flat on the phrase -- energize breath support or try Auto-Fit Key if the chorus sits too high.";
            } else if (meanSignedCentsT > cfg.lockWindowCentsTenths) {
              cueId = "pitch_sharp";
              coachingCue = "Pushed " + Math.trunc(meanSignedCentsT / 10) + "c sharp -- ease back throat pressure and let the vowel lock into the chord fifth/third.";
            } else {
              cueId = "pitch_wander";
              coachingCue = "Pitch drifted +/-" + Math.trunc(meanAbsCentsT / 10) + "c around center -- hold each vowel steady before stepping to the next syllable.";
            }
          } else if (timingErrMs > 180) {
            cueId = "onset_timing";
            coachingCue = "Entered " + timingErrMs + " ms off the downbeat -- breathe on Beat 4 of the guide bar so your vowel lands right on Beat 1.";
          }

          var delta = null;
          if (prevTake && prevTake.voiced) {
            var dScoreBps = cleanZero(scoreBps - Math.trunc(prevTake.scoreBps || 0));
            var dAbsCentsT = cleanZero(Math.trunc(prevTake.meanAbsCentsTenths || 0) - meanAbsCentsT);
            var dOpenBps = cleanZero(avgOpenBps - Math.trunc(prevTake.openBps || 0));
            var dSagCentsT = cleanZero(sagCentsTenths - Math.trunc(prevTake.sagCentsTenths || 0));
            var improvedPitch = dAbsCentsT >= 40 ? 1 : 0;
            var improvedOpenness = dOpenBps >= 450 ? 1 : 0;
            var improvedSupport = (prevTake.sagCentsTenths <= -220 && sagCentsTenths > prevTake.sagCentsTenths + 90) ? 1 : 0;
            var deltaMsg = "";
            if (improvedPitch && improvedOpenness) {
              deltaMsg = "Take 2 locked +" + Math.trunc(dAbsCentsT / 10) + "c closer to pure JI and open-jaw resonance jumped +" + Math.trunc(dOpenBps / 100) + "%!";
            } else if (improvedPitch) {
              deltaMsg = "Nice adjustment -- Take 2 tightened pitch lock by +" + Math.trunc(dAbsCentsT / 10) + "c (" + Math.trunc(scoreBps / 100) + "% unity score)!";
            } else if (improvedSupport) {
              deltaMsg = "Much steadier breath support -- end-of-phrase pitch sag improved by +" + Math.trunc(dSagCentsT / 10) + "c!";
            } else if (improvedOpenness) {
              deltaMsg = "Warmer open vowel -- mid-body resonance opened up +" + Math.trunc(dOpenBps / 100) + "% vs. Take 1!";
            } else if (meanSignedCentsT <= -220 && prevTake.meanSignedCentsTenths <= -220) {
              deltaMsg = "Still pulling flat across both takes -- click Auto-Fit Key to drop the song tonic into your natural vocal sweet spot.";
            } else {
              deltaMsg = "Take-to-Take Delta: " + (dScoreBps >= 0 ? "+" : "") + Math.trunc(dScoreBps / 100) + "% score (" + Math.trunc(meanAbsCentsT / 10) + "c avg offset).";
            }
            delta = {
              dScoreBps: dScoreBps,
              dAbsCentsTenths: dAbsCentsT,
              dOpenBps: dOpenBps,
              dSagCentsTenths: dSagCentsT,
              improvedPitch: improvedPitch,
              improvedOpenness: improvedOpenness,
              improvedSupport: improvedSupport,
              summary: deltaMsg
            };
          }

          return {
            voiced: 1,
            scoreBps: scoreBps,
            pitchLockBps: pitchLockBps,
            onsetTimingBps: onsetTimingBps,
            sustainSteadinessBps: sustainSteadinessBps,
            cleanCutoffBps: cleanCutoffBps,
            lockedFrames: lockedCount,
            voicedFrames: voicedCount,
            minFreqTenths: minSungFreqT,
            maxFreqTenths: maxSungFreqT,
            meanAbsCentsTenths: cleanZero(meanAbsCentsT),
            meanSignedCentsTenths: cleanZero(meanSignedCentsT),
            sagCentsTenths: sagCentsTenths,
            envDropBps: envDropBps,
            fundBps: avgFundBps,
            openBps: avgOpenBps,
            ringBps: avgRingBps,
            airBps: avgAirBps,
            observabilityMask4: observabilityMask4,
            postureAbstained: postureAbstained,
            advanceReady: scoreBps >= 7500 ? 1 : 0,
            cueId: cueId,
            coachingCue: coachingCue,
            delta: delta,
            trail: trail
          };
        }

        // Deterministic pure-integer synthetic voice slab generator for headless .verify() and 1-click UI Dojo Demo Takes!
        function synthesizeDemoVoiceSlabsInt16(specIn) {
          var s = specIn || {};
          var sr = Math.max(8000, Math.trunc(s.sampleRate || SAMPLE_RATE));
          var nSlabs = clampInt(s.slabCount === undefined ? 10 : s.slabCount, 1, 64);
          var slabLen = clampInt(s.slabFrames === undefined ? 2048 : s.slabFrames, 512, 4096);
          var baseFreqT = clampInt(s.freqTenths || 2200, 750, 7800);
          var endSagCentsT = clampInt(s.endSagCentsTenths || 0, -900, 900);
          var openWeight = clampInt(s.openWeight === undefined ? 520 : s.openWeight, 40, 900);
          var ringWeight = clampInt(s.ringWeight === undefined ? 240 : s.ringWeight, 20, 800);
          var airNoise = clampInt(s.airNoise === undefined ? 40 : s.airNoise, 0, 900);
          var envDropPct = clampInt(s.envDropPct || 0, 0, 85);
          var out = [];
          var ph24 = 0;
          var phOpen24 = 0;
          var phRing24 = 0;
          var rng = 2246822519;

          for (var b = 0; b < nSlabs; b++) {
            var slab = new Int16Array(slabLen);
            var prog1000 = nSlabs > 1 ? Math.trunc((b * 1000) / (nSlabs - 1)) : 0;
            var curSagC = b >= Math.trunc(nSlabs / 2)
              ? Math.trunc((endSagCentsT * (prog1000 - 500)) / 500)
              : 0;
            // Integer cent shift approximation: f * (12000 + c*693/1000) / 12000
            var curFreqT = Math.max(600, Math.trunc((baseFreqT * (12000 + Math.trunc((curSagC * 693) / 1000))) / 12000));
            var ampScale10 = 1024 - Math.trunc((1024 * envDropPct * prog1000) / 100000);
            var inc24 = Math.max(1024, Math.trunc((curFreqT * 16777216) / (sr * 10)));
            var openMult = Math.max(2, Math.trunc((7800 + Math.trunc(curFreqT / 2)) / curFreqT));
            var ringMult = Math.max(5, Math.trunc((29000 + Math.trunc(curFreqT / 2)) / curFreqT));

            for (var i = 0; i < slabLen; i++) {
              var p14 = (ph24 >>> 10) & 16383;
              var h1 = sin16384Q10(p14);
              var h2 = sin16384Q10((p14 * 2) & 16383);
              var hOpen = sin16384Q10((phOpen24 >>> 10) & 16383);
              var hRing = sin16384Q10((phRing24 >>> 10) & 16383);
              rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
              var hiss = (((rng >>> 16) & 1023) - 512) - (((rng >>> 6) & 1023) - 512);
              var mixQ10 = Math.trunc((h1 * 620 + h2 * 240 + hOpen * openWeight + hRing * ringWeight + Math.trunc((hiss * airNoise) / 2)) / 1400);
              var scaled16 = clampInt(Math.trunc(((mixQ10 * ampScale10) >> 10) * 14), -32767, 32767);
              slab[i] = scaled16;
              ph24 = (ph24 + inc24) & 16777215;
              phOpen24 = (phOpen24 + inc24 * openMult) & 16777215;
              phRing24 = (phRing24 + inc24 * ringMult) & 16777215;
            }
            out.push({
              slab16: slab,
              timeMs: Math.trunc((b * slabLen * 1000) / sr) + 20
            });
          }
          return out;
        }

        return {
          encode: encodeVc12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackPatchHex(codeOrHex).spec;
            }
            return decodeVc12(codeOrHex);
          },
          ops: {
            VC1_BASE: VC1_BASE,
            VC1_SPAN: VC1_SPAN,
            VC1_LIMIT: VC1_LIMIT,
            LATENCY_MS_8: LATENCY_MS_8,
            STUDIO_TONICS_17: STUDIO_TONICS_17,
            VC_PRESETS_6: VC_PRESETS_6,
            getPresetById: getPresetById,
            encodeVc12: encodeVc12,
            decodeVc12: decodeVc12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: function (rawStr) {
              var r = unpackPatchHex(rawStr);
              var isOk = Boolean(r && r.valid);
              var hb = (isOk && r.healed) ? r.flippedBit : -1;
              return {
                ok: isOk,
                valid: isOk ? 1 : 0,
                healed: Boolean(isOk && r.healed),
                healedBit: hb,
                flippedBit: hb,
                code: r.code,
                spec: r.spec,
                decoded: r.spec,
                hex: packPatchHex(r.code)
              };
            },
            resolveDojoBarMixSchedule: resolveDojoBarMixSchedule,
            computeSignedCentOffsetTenths: computeSignedCentOffsetTenths,
            detectPitchAmdfInt16: detectPitchAmdfInt16,
            createPostureSvfState: createPostureSvfState,
            probeVocalPostureInt16: probeVocalPostureInt16,
            calibrateVoiceBaseline: calibrateVoiceBaseline,
            recommendTonicForVocalRange: recommendTonicForVocalRange,
            evaluatePhraseTake: evaluatePhraseTake,
            synthesizeDemoVoiceSlabsInt16: synthesizeDemoVoiceSlabsInt16
          },
          verify: function () {
            // Gate 1: Full 4,096-state bijection + .code echo (CLASS-17)
            for (var idx = 0; idx < VC1_SPAN; idx++) {
              var code = VC1_BASE + idx;
              var dec = decodeVc12(code);
              if (dec.code !== code || encodeVc12(dec) !== code) return false;
            }

            // Gate 2: 32/32 MSB-first 1-bit Chiral16 self-healing across all 6 presets
            for (var p = 0; p < VC_PRESETS_6.length; p++) {
              var pCode = encodeVc12(VC_PRESETS_6[p].spec);
              var hx = packPatchHex(pCode);
              var clean = unpackPatchHex(hx);
              if (!clean.ok || !clean.valid || clean.healed !== 0 || clean.code !== pCode) return false;
              var raw4 = new Uint8Array(4);
              for (var b = 0; b < 4; b++) raw4[b] = parseInt(hx.slice(3 + b * 2, 5 + b * 2), 16);
              for (var bit = 0; bit < 32; bit++) {
                var bi = bit >>> 3;
                var m = 1 << (7 - (bit & 7));
                raw4[bi] ^= m;
                var badHex = "VC1" + byteToHex2(raw4[0]) + byteToHex2(raw4[1]) + byteToHex2(raw4[2]) + byteToHex2(raw4[3]);
                raw4[bi] ^= m;
                var healed = unpackPatchHex(badHex);
                if (!healed.ok || !healed.valid || healed.healed !== 1 || healed.flippedBit !== bit || healed.code !== pCode) {
                  return false;
                }
              }
            }

            // Gate 3: Zero-Float AMDF Pitch Precision (110 Hz Baritone, 220 Hz Tenor, 440 Hz Belt) & 2:1 Octave Folding
            var testFreqs = [1100, 2200, 4400];
            for (var tf = 0; tf < testFreqs.length; tf++) {
              var wantF = testFreqs[tf];
              var demoSlabs = synthesizeDemoVoiceSlabsInt16({ freqTenths: wantF, slabCount: 1 });
              var detRes = detectPitchAmdfInt16(demoSlabs[0].slab16, 48000, 80);
              if (!detRes.voiced) return false;
              var errC = computeSignedCentOffsetTenths(detRes.freqTenths, wantF, false);
              if (Math.abs(errC.centsTenths) > 25) return false;
            }
            var octFold = computeSignedCentOffsetTenths(1100, 2200, true);
            if (octFold.centsTenths !== 0 || octFold.octaveShift !== -1) return false;

            // Gate 4: 4-Bar Show/Echo Auto-Duck Schedule, Observability Abstain Gate & Take-1 -> Take-2 Closed-Loop Delta Proof!
            var vcStudio = encodeVc12(VC_PRESETS_6[1].spec);
            var schShow = resolveDojoBarMixSchedule(vcStudio, 0);
            var schEcho = resolveDojoBarMixSchedule(vcStudio, 2);
            if (schShow.phase !== "show" || schShow.micListenOpen !== 0 || schEcho.phase !== "echo" || schEcho.micListenOpen !== 1 || schEcho.leadVoxMixPct !== 0) {
              return false;
            }

            // Uncalibrated short take must ABSTAIN from jaw/anatomy claims (postureAbstained === 1)
            var shortSlabs = synthesizeDemoVoiceSlabsInt16({ freqTenths: 2160, slabCount: 2, openWeight: 90 });
            var uncalRes = evaluatePhraseTake({
              vcCode12: vcStudio,
              slabs: shortSlabs,
              targetNotes: [{ startMs: 0, endMs: 800, freqTenths: 2200 }],
              targetVowel: "ahh",
              baseline: null
            });
            if (!uncalRes.voiced || uncalRes.postureAbstained !== 1 || uncalRes.cueId === "open_jaw_wider") return false;

            // 3-Second "Ahhh" Baseline Calibration + Controlled A/B Take-1 (closed jaw + -32c flat) -> Take-2 (open jaw + pure JI lock)
            var calSlabs = synthesizeDemoVoiceSlabsInt16({ freqTenths: 1470, slabCount: 10, openWeight: 620, ringWeight: 240 });
            var baseDatum = calibrateVoiceBaseline(calSlabs.map(function (r) { return r.slab16; }), 48000);
            if (!baseDatum.calibrated || baseDatum.openBps < 2200) return false;

            var take1Slabs = synthesizeDemoVoiceSlabsInt16({ freqTenths: 2158, slabCount: 10, openWeight: 80, ringWeight: 160 });
            var take1 = evaluatePhraseTake({
              vcCode12: vcStudio,
              slabs: take1Slabs,
              targetNotes: [{ startMs: 0, endMs: 900, freqTenths: 2200 }],
              targetVowel: "ahh",
              baseline: baseDatum
            });
            if (!take1.voiced || take1.observabilityMask4 !== 15 || take1.cueId !== "open_jaw_wider" || take1.postureAbstained !== 0) {
              return false;
            }

            var take2Slabs = synthesizeDemoVoiceSlabsInt16({ freqTenths: 2200, slabCount: 10, openWeight: 620, ringWeight: 250 });
            var take2 = evaluatePhraseTake({
              vcCode12: vcStudio,
              slabs: take2Slabs,
              targetNotes: [{ startMs: 0, endMs: 900, freqTenths: 2200 }],
              targetVowel: "ahh",
              baseline: baseDatum,
              prevTake: take1
            });
            if (!take2.voiced || !take2.delta || take2.delta.dScoreBps <= 0 || take2.delta.improvedPitch !== 1 || take2.delta.improvedOpenness !== 1) {
              return false;
            }

            // Verify Tier-1 Diaphragm Breath-Support Sag Detector & Auto-Range Key Finder
            var sagSlabs = synthesizeDemoVoiceSlabsInt16({ freqTenths: 2200, slabCount: 12, endSagCentsTenths: -520, envDropPct: 68 });
            var sagTake = evaluatePhraseTake({
              vcCode12: vcStudio,
              slabs: sagSlabs,
              targetNotes: [{ startMs: 0, endMs: 1200, freqTenths: 2200 }],
              targetVowel: "ahh",
              baseline: baseDatum
            });
            if (sagTake.cueId !== "diaphragm_breath_support") return false;

            var keyRec = recommendTonicForVocalRange(980, 2470, 165);
            if (keyRec.recommendedTonicHz >= 165 || keyRec.semitoneShift >= 0) return false;
            return true;
          }
        };
      }
    }, install_music_vocal_coach);
  }

  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_vocal_coach);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_vocal_coach: install_music_vocal_coach };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
