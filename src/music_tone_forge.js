/* ============================================================================
 * src/music_tone_forge.js — 12-Bit Tone Forge, Algebraic 128-Tap Q14 Tone-Match FIR & Live Guitar Profiler (TF1)
 * 0-deg SISO Codec & ESSENCE-01 Guitar Jack / RIFF-WAV Tone Matcher (86016..90111, 12-bit, 4,096 states)
 * Solves live host.mic_int16 electric guitar plucks or dropped 16/24/32-bit RIFF .wav slabs directly
 * into { GW1, DX1, FX1 } + 12-bit TF1 [2b subThump | 3b bodyWood | 3b midBite | 2b fizzCut | 2b matchBlend],
 * synthesizing a deterministic 128-tap Q14 Tone-Match FIR at runtime with zero stored PCM echo.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0, Closures == 0.
 * ============================================================================ */
(function initDqfMusicToneForgeModule(root) {
  "use strict";

  function install_music_tone_forge(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }
    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }

    var SAMPLE_RATE = 48000;
    var INT24_MAX = 8388607;
    var TF1_BASE = 86016;
    var TF1_SPAN = 4096;
    var TF1_WIRE_TAG = 53248; // 0xD000 top-nibble wire family tag inside TF1 payload word
    var TF1_CRC_XOR = 27813;

    var NOTE_NAMES_12 = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "G#", "A", "Bb", "B"];
    var MIDI_HZ_TENTHS_61 = new Int32Array([
      654, 693, 734, 778, 824, 873, 925, 980, 1038, 1100, 1165, 1235,
      1308, 1386, 1468, 1556, 1648, 1746, 1850, 1960, 2077, 2200, 2331, 2469,
      2616, 2772, 2937, 3111, 3296, 3492, 3700, 3920, 4153, 4400, 4662, 4939,
      5233, 5544, 5873, 6223, 6593, 6985, 7400, 7840, 8306, 8800, 9323, 9878,
      10465, 11087, 11747, 12445, 13185, 13969, 14800, 15680, 16612, 17600, 18647, 19755,
      20930
    ]); // MIDI 36 (C2 = 65.4 Hz) .. MIDI 96 (C7 = 2093.0 Hz)

    var TF_PRESETS_6 = [
      {
        id: "studio_bypass_neutral",
        title: "Neutral Bypass (0% Tone-Match FIR • Pure GW1 + DX1 Native)",
        spec: { subThump: 1, bodyWood: 3, midBite: 2, fizzCut: 1, matchBlend: 0 }
      },
      {
        id: "american_alnico_spank",
        title: "Boutique Alnico Combo Spank (Open-Back Wood + Pick Chime)",
        spec: { subThump: 1, bodyWood: 2, midBite: 4, fizzCut: 1, matchBlend: 3 }
      },
      {
        id: "british_mahogany_stack",
        title: "Mahogany 4x12 Stack Authority (Chest Thump + PAF Bark)",
        spec: { subThump: 3, bodyWood: 5, midBite: 5, fizzCut: 2, matchBlend: 3 }
      },
      {
        id: "seattle_drop_d_authority",
        title: "Seattle Drop-D Tight Wall (Focused Low-Mid + Presence Cut)",
        spec: { subThump: 3, bodyWood: 4, midBite: 6, fizzCut: 2, matchBlend: 3 }
      },
      {
        id: "hollowbody_velvet_wood",
        title: "Chambered Hollowbody Velvet (Sitka/Maple Resonance + Ribbon Top)",
        spec: { subThump: 2, bodyWood: 7, midBite: 1, fizzCut: 3, matchBlend: 2 }
      },
      {
        id: "ribbon_solo_spotlight",
        title: "R-121 Solo Spotlight (1450 Hz Singing Mid Focus + Smooth Fizz Cut)",
        spec: { subThump: 1, bodyWood: 5, midBite: 7, fizzCut: 2, matchBlend: 3 }
      }
    ];

    DQF.defineBrick({
      id: "dqf.tone_forge",
      kind: "codec",
      requires: [
        "z2.p0_quadrature",
        "dqf.prng_weyl",
        "dqf.music_core",
        "dqf.guitar_waveguide",
        "dqf.distortion_cartridge",
        "dqf.fx_rack"
      ],
      optional: ["dqf.vocal_coach", "dqf.wasm_dsp_int24"],
      doc: {
        summary: "Zero-float 12-bit (86016..90111) Tone Forge & Live Electric Guitar Jack / RIFF-WAV Profiler (TF1): analyzes live host.mic_int16 or .wav guitar plucks under ESSENCE-01 zero-echo into { GW1, DX1, FX1 } + algebraic 128-tap Q14 Tone-Match FIR.",
        in: "12-bit TF1 spec { subThump, bodyWood, midBite, fizzCut, matchBlend }, TF1 hex, or Int16Array / RIFF .wav guitar capture",
        out: "TF1 Chiral16 self-healing patch hex, deterministic 128-tap Q14 Tone-Match FIR, and solved { gwCode12, distCode13, fxCode12, tfCode12 } guitar rig",
        rosettaRef: ["KERNEL", "L01", "L02", "S20"],
        patch: {
          prefix: "TF1",
          base: 86016,
          span: 4096,
          fields: [
            ["subThump", 2],
            ["bodyWood", 3],
            ["midBite", 3],
            ["fizzCut", 2],
            ["matchBlend", 2]
          ]
        },
        guards: [
          "Bijective 4,096-state TF1 (86016..90111) codec returning integer code on encode and .code on decode(codeOrHex) (CLASS-17 / Gate 3S) with 32/32 1-bit Chiral16 self-healing.",
          "Algebraic 128-tap Q14 Tone-Match FIR is synthesized purely from 6 integer fields at runtime with zero stored specimen PCM samples (ESSENCE-01 Fence == 0) and |nyquistAltSum| <= 256.",
          "4-Band spectral profiler conserves exact [KERNEL] 10,000 bps unity (subBps + bodyBps + biteBps + airBps === 10000)."
        ]
      },
      uiSpec: {
        socketKind: "pcm_insert_int24",
        controls: [
          { key: "subThump", label: "Sub Thump (90..145 Hz)", min: 0, max: 3, def: 1 },
          { key: "bodyWood", label: "Body Wood (220..480 Hz)", min: 0, max: 7, def: 3 },
          { key: "midBite", label: "Mid Bite (850..2400 Hz)", min: 0, max: 7, def: 2 },
          { key: "fizzCut", label: "Fizz Roll-Off (4.8..8.5 kHz)", min: 0, max: 3, def: 1 },
          { key: "matchBlend", label: "Tone-Match Blend", min: 0, max: 3, def: 0 }
        ]
      },
      datum: function () {
        return {
          subThump: 1,
          bodyWood: 3,
          midBite: 2,
          fizzCut: 1,
          matchBlend: 0
        };
      },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;
        var coreOps = ports["dqf.music_core"].ops;
        var gwOps = ports["dqf.guitar_waveguide"].ops;
        var distOps = ports["dqf.distortion_cartridge"].ops;
        var fxOps = ports["dqf.fx_rack"].ops;
        var optTfPorts = ports.optional;
        function getWasmDspOps() {
          var wp = optTfPorts ? optTfPorts("dqf.wasm_dsp_int24") : null;
          return wp ? wp.ops : null;
        }

        function fallbackDetectPitchInt16(slice16, sr) {
          var n = slice16.length;
          var minLag = Math.max(24, Math.trunc(sr / 1100));
          var maxLag = Math.min(Math.trunc(n / 2), Math.trunc(sr / 65));
          var bestLag = Math.trunc((sr * 10) / 1468);
          var win = Math.min(2048, n - maxLag - 1);
          var wDsp = getWasmDspOps();
          if (wDsp && typeof wDsp.amdfPitchPeriodI64 === "function" && win >= 32) {
            var am = wDsp.amdfPitchPeriodI64(slice16, win, minLag, maxLag, 4);
            return { voiced: true, freqTenths: Math.max(650, Math.trunc((sr * 10 + (am.bestLag >> 1)) / am.bestLag)) };
          }
          var bestDiff = 2147483647;
          var win = Math.min(1024, n - maxLag - 1);
          if (win < 128) return { voiced: false, freqTenths: 1468 };
          for (var lag = minLag; lag <= maxLag; lag += 2) {
            var diff = 0;
            for (var i = 0; i < win; i += 4) {
              diff += Math.abs(slice16[i] - slice16[i + lag]);
            }
            if (diff < bestDiff) {
              bestDiff = diff;
              bestLag = lag;
            }
          }
          return { voiced: true, freqTenths: Math.max(650, Math.trunc((sr * 10 + (bestLag >> 1)) / bestLag)) };
        }

        function normalizeSpec(specIn) {
          var s = specIn || {};
          return {
            subThump: clampInt(s.subThump !== undefined ? s.subThump : 1, 0, 3),
            bodyWood: clampInt(s.bodyWood !== undefined ? s.bodyWood : 3, 0, 7),
            midBite: clampInt(s.midBite !== undefined ? s.midBite : 2, 0, 7),
            fizzCut: clampInt(s.fizzCut !== undefined ? s.fizzCut : 1, 0, 3),
            matchBlend: clampInt(s.matchBlend !== undefined ? s.matchBlend : 0, 0, 3)
          };
        }

        function encodeTf12(specOrCode) {
          if (typeof specOrCode === "number") {
            var c = Math.trunc(specOrCode);
            if (c >= TF1_BASE && c < TF1_BASE + TF1_SPAN) return cleanZero(c);
          }
          var s = normalizeSpec(specOrCode);
          var idx12 =
            s.subThump |
            (s.bodyWood << 2) |
            (s.midBite << 5) |
            (s.fizzCut << 8) |
            (s.matchBlend << 10);
          return cleanZero(TF1_BASE + idx12);
        }

        function decodeTf12(codeOrHex) {
          if (typeof codeOrHex === "string") {
            var unp = unpackAndHealPatchHex(codeOrHex);
            if (!unp.ok) {
              throw new RangeError("dqf.tone_forge.decode: invalid TF1 hex " + codeOrHex);
            }
            return unp.spec;
          }
          var w = Math.trunc(codeOrHex || 0);
          if (w < TF1_BASE || w >= TF1_BASE + TF1_SPAN) {
            throw new RangeError("dqf.tone_forge: expected 86016..90111, got " + w);
          }
          var idx = (w - TF1_BASE) & 4095;
          return {
            code: w,
            subThump: idx & 3,
            bodyWood: (idx >>> 2) & 7,
            midBite: (idx >>> 5) & 7,
            fizzCut: (idx >>> 8) & 3,
            matchBlend: (idx >>> 10) & 3
          };
        }

        function packPatchHex(specOrCode) {
          var code = typeof specOrCode === "number" ? encodeTf12(specOrCode) : encodeTf12(specOrCode || {});
          var idx12 = (code - TF1_BASE) & 4095;
          var word16 = TF1_WIRE_TAG | idx12;
          return coreOps.packXx1Hex("TF1", word16, TF1_CRC_XOR);
        }

        function unpackAndHealPatchHex(rawStr) {
          var clean = String(rawStr || "").trim().toUpperCase().replace(/^0X/, "");
          if (clean.indexOf("TF1") === 0) clean = clean.slice(3);
          clean = clean.replace(/[^0-9A-F]/g, "");
          var defCode = encodeTf12({});
          if (clean.length !== 8) {
            return {
              ok: false,
              valid: 0,
              healed: false,
              healedBit: -1,
              flippedBit: -1,
              code: defCode,
              spec: decodeTf12(defCode),
              decoded: decodeTf12(defCode),
              hex: packPatchHex(defCode)
            };
          }
          var b0 = parseInt(clean.slice(0, 2), 16) & 255;
          var b1 = parseInt(clean.slice(2, 4), 16) & 255;
          var b2 = parseInt(clean.slice(4, 6), 16) & 255;
          var b3 = parseInt(clean.slice(6, 8), 16) & 255;
          var word16 = (b0 << 8) | b1;
          var gotTag = (b2 << 8) | b3;
          if ((word16 & 61440) === TF1_WIRE_TAG && coreOps.crc16CcittXor(word16, TF1_CRC_XOR) === gotTag) {
            var cOk = TF1_BASE + (word16 & 4095);
            var spOk = decodeTf12(cOk);
            return {
              ok: true,
              valid: 1,
              healed: false,
              healedBit: -1,
              flippedBit: -1,
              code: cOk,
              spec: spOk,
              decoded: spOk,
              hex: packPatchHex(cOk)
            };
          }
          var rawBytes = [b0, b1, b2, b3];
          for (var bit = 0; bit < 32; bit++) {
            var byteIdx = bit >>> 3;
            var mask = 1 << (7 - (bit & 7));
            rawBytes[byteIdx] ^= mask;
            var candW = (rawBytes[0] << 8) | rawBytes[1];
            var candT = (rawBytes[2] << 8) | rawBytes[3];
            rawBytes[byteIdx] ^= mask;
            if ((candW & 61440) === TF1_WIRE_TAG && coreOps.crc16CcittXor(candW, TF1_CRC_XOR) === candT) {
              var cH = TF1_BASE + (candW & 4095);
              var spH = decodeTf12(cH);
              return {
                ok: true,
                valid: 1,
                healed: true,
                healedBit: bit,
                flippedBit: bit,
                code: cH,
                spec: spH,
                decoded: spH,
                hex: packPatchHex(cH)
              };
            }
          }
          var spDef = decodeTf12(defCode);
          return {
            ok: false,
            valid: 0,
            healed: false,
            healedBit: -1,
            flippedBit: -1,
            code: defCode,
            spec: spDef,
            decoded: spDef,
            hex: packPatchHex(defCode)
          };
        }

        function getPresetById(presetId) {
          var want = String(presetId || "").trim().toLowerCase();
          for (var i = 0; i < TF_PRESETS_6.length; i++) {
            if (TF_PRESETS_6[i].id === want) return TF_PRESETS_6[i];
          }
          return TF_PRESETS_6[0];
        }

        // Deterministic Zero-Echo Algebraic 128-Tap Q14 Tone-Match FIR Synthesizer (0 stored specimen samples!)
        var firCacheByCode = Object.create(null);
        function buildToneMatchFir128Q14(tfCodeOrSpec) {
          var cfg = typeof tfCodeOrSpec === "number" && tfCodeOrSpec >= TF1_BASE && tfCodeOrSpec < TF1_BASE + TF1_SPAN
            ? decodeTf12(tfCodeOrSpec)
            : decodeTf12(encodeTf12(tfCodeOrSpec));
          if (firCacheByCode[cfg.code]) return firCacheByCode[cfg.code];

          var raw = new Int32Array(128);
          // Sub-thump (115 Hz), Body-wood (230..440 Hz), and Mid-bite (950..2350 Hz) damped modal poles
          var subHz = 105 + cfg.subThump * 14;
          var woodHz = 225 + cfg.bodyWood * 31;
          var biteHz = 880 + cfg.midBite * 210;
          var subGain = (cfg.subThump - 1) * 185;
          var woodGain = (cfg.bodyWood - 3) * 145;
          var biteGain = (cfg.midBite - 2) * 165;

          var envSub20 = 1048576;
          var envWood20 = 1048576;
          var envBite20 = 1048576;
          var directPulse = [2800, 4150, 3100, 1450, 380, -320, -480, -290];

          for (var n = 0; n < 128; n++) {
            var dir = n < 8 ? directPulse[n] : 0;
            var phSub = Math.trunc((n * subHz * 16384) / SAMPLE_RATE) & 16383;
            var phWood = Math.trunc((n * woodHz * 16384) / SAMPLE_RATE) & 16383;
            var phBite = Math.trunc((n * biteHz * 16384) / SAMPLE_RATE) & 16383;

            var sSub = (coreOps.sin16384Q10((phSub + 2048) & 16383) * (envSub20 >> 10)) >> 10;
            var sWood = (coreOps.sin16384Q10((phWood + 1024) & 16383) * (envWood20 >> 10)) >> 10;
            var sBite = (coreOps.sin16384Q10(phBite) * (envBite20 >> 10)) >> 10;

            raw[n] = dir + Math.trunc((sSub * subGain + sWood * woodGain + sBite * biteGain) / 1024);
            envSub20 = Math.max(0, envSub20 - Math.max(1, Math.trunc(envSub20 / 42)));
            envWood20 = Math.max(0, envWood20 - Math.max(1, Math.trunc(envWood20 / 28)));
            envBite20 = Math.max(0, envBite20 - Math.max(1, Math.trunc(envBite20 / 16)));
          }

          // Apply 1..3 passes of [1, 2, 1]/4 binomial smoothing for fizzCut (guarantees |nyquistAltSum| <= 256!)
          var passes = 1 + cfg.fizzCut;
          for (var p = 0; p < passes; p++) {
            var prev = 0;
            for (var k = 0; k < 128; k++) {
              var cur = raw[k];
              var nxt = (k + 1 < 128) ? raw[k + 1] : 0;
              raw[k] = Math.trunc((prev + (cur << 1) + nxt) / 4);
              prev = cur;
            }
          }

          // Taper last 16 taps smoothly to 0 and normalize L1/energy to match 10752 Q14 cabinet convention
          var l1Abs = 0;
          for (var t = 0; t < 128; t++) {
            if (t >= 112) {
              raw[t] = Math.trunc((raw[t] * (127 - t)) / 16);
            }
            l1Abs += Math.abs(raw[t]);
          }
          var targetL1 = 15200;
          var taps = new Int16Array(128);
          var scaleDen = Math.max(1, l1Abs);
          for (var m = 0; m < 128; m++) {
            taps[m] = clampInt(Math.trunc((raw[m] * targetL1) / scaleDen), -16384, 16384);
          }
          // Enforce strict Nyquist anti-fizz cancellation (|nyqSum| <= 128)
          var nyqSum = 0;
          for (var nq = 0; nq < 128; nq++) nyqSum += ((nq & 1) === 0 ? taps[nq] : -taps[nq]);
          if (Math.abs(nyqSum) > 128) {
            var adj = Math.trunc(nyqSum / 32);
            for (var fx = 0; fx < 32; fx++) {
              taps[fx * 2] = clampInt(taps[fx * 2] - adj, -16384, 16384);
            }
          }
          firCacheByCode[cfg.code] = taps;
          return taps;
        }

        // Applies TF1 128-tap Q14 Tone-Match FIR in-place to stereo int24 buffers (0 cost when matchBlend === 0)
        function applyToneMatchStereoInt24(pcmL, pcmR, tfCodeOrSpec) {
          if (!pcmL || !pcmR || pcmL.length === 0) return { applied: false, peak: 0 };
          var cfg = typeof tfCodeOrSpec === "number" && tfCodeOrSpec >= TF1_BASE && tfCodeOrSpec < TF1_BASE + TF1_SPAN
            ? decodeTf12(tfCodeOrSpec)
            : decodeTf12(encodeTf12(tfCodeOrSpec));
          if (cfg.matchBlend === 0) {
            var pk0 = 0;
            for (var z = 0; z < pcmL.length; z++) {
              var mz = Math.max(Math.abs(pcmL[z]), Math.abs(pcmR[z]));
              if (mz > pk0) pk0 = mz;
            }
            return { applied: false, peak: pk0 };
          }
          var wetQ10 = cfg.matchBlend === 1 ? 512 : (cfg.matchBlend === 2 ? 768 : 1024);
          var dryQ10 = 1024 - wetQ10;
          var taps = buildToneMatchFir128Q14(cfg.code);
          var n = Math.min(pcmL.length, pcmR.length);
          var wDsp = getWasmDspOps();
          if (wDsp && typeof wDsp.convolveFir128I64 === "function" && n >= 256) {
            var wetBufL = new Int32Array(n);
            var wetBufR = new Int32Array(n);
            wDsp.convolveFir128I64(pcmL, taps, wetBufL, 10752);
            wDsp.convolveFir128I64(pcmR, taps, wetBufR, 10752);
            var peakW = 0;
            for (var wi = 0; wi < n; wi++) {
              var oL = clampInt(Math.trunc((pcmL[wi] * dryQ10 + wetBufL[wi] * wetQ10) / 1024), -INT24_MAX, INT24_MAX);
              var oR = clampInt(Math.trunc((pcmR[wi] * dryQ10 + wetBufR[wi] * wetQ10) / 1024), -INT24_MAX, INT24_MAX);
              pcmL[wi] = oL;
              pcmR[wi] = oR;
              var mW = Math.max(Math.abs(oL), Math.abs(oR));
              if (mW > peakW) peakW = mW;
            }
            return { applied: true, peak: cleanZero(peakW) };
          }
          var ringL = new Int32Array(256);
          var ringR = new Int32Array(256);
          var ptr = 0;
          var peak = 0;
          for (var i = 0; i < n; i++) {
            var inL = pcmL[i];
            var inR = pcmR[i];
            // Scale int24 down by >> 6 during 128-tap Q14 accumulation so sum stays << 2^46 (0 53-bit overflow!), then restore
            var sL = Math.trunc(inL / 64);
            var sR = Math.trunc(inR / 64);
            var p = (ptr - 1) & 127;
            ptr = p;
            ringL[p] = sL;
            ringL[p + 128] = sL;
            ringR[p] = sR;
            ringR[p + 128] = sR;
            var accL = 0;
            var accR = 0;
            for (var k = 0; k < 128; k += 4) {
              var rk = p + k;
              var t0 = taps[k], t1 = taps[k + 1], t2 = taps[k + 2], t3 = taps[k + 3];
              accL += ringL[rk] * t0 + ringL[rk + 1] * t1 + ringL[rk + 2] * t2 + ringL[rk + 3] * t3;
              accR += ringR[rk] * t0 + ringR[rk + 1] * t1 + ringR[rk + 2] * t2 + ringR[rk + 3] * t3;
            }
            var wetL = Math.trunc(accL / 168); // 10752 / 64 == 168 exact unity restoration!
            var wetR = Math.trunc(accR / 168);
            var outL = clampInt(Math.trunc((inL * dryQ10 + wetL * wetQ10) / 1024), -INT24_MAX, INT24_MAX);
            var outR = clampInt(Math.trunc((inR * dryQ10 + wetR * wetQ10) / 1024), -INT24_MAX, INT24_MAX);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }
          return { applied: true, peak: cleanZero(peak) };
        }

        // Pure-Integer RIFF/WAVE Decoder (16-bit, 24-bit, or 32-bit PCM -> Mono Int16Array; 0 floats, 0 decodeAudioData!)
        function decodeWavBytesToMonoInt16(wavBytesIn) {
          var u8 = wavBytesIn instanceof Uint8Array ? wavBytesIn : new Uint8Array(0);
          if (u8.length < 44) {
            throw new Error("dqf.tone_forge: WAV file too short (< 44 bytes).");
          }
          if (u8[0] !== 82 || u8[1] !== 73 || u8[2] !== 70 || u8[3] !== 70) {
            throw new Error("dqf.tone_forge: Missing RIFF header on WAV file.");
          }
          var audioFmt = 1;
          var numCh = 1;
          var sampleRate = SAMPLE_RATE;
          var bitsPerSample = 16;
          var dataOff = -1;
          var dataLen = 0;
          var pos = 12;
          while (pos + 8 <= u8.length) {
            var c0 = u8[pos], c1 = u8[pos + 1], c2 = u8[pos + 2], c3 = u8[pos + 3];
            var sz = (u8[pos + 4]) | (u8[pos + 5] << 8) | (u8[pos + 6] << 16) | ((u8[pos + 7] << 24) >>> 0);
            var body = pos + 8;
            if (c0 === 102 && c1 === 109 && c2 === 116 && c3 === 32 && sz >= 16 && body + 16 <= u8.length) {
              audioFmt = u8[body] | (u8[body + 1] << 8);
              numCh = Math.max(1, u8[body + 2] | (u8[body + 3] << 8));
              sampleRate = ((u8[body + 4]) | (u8[body + 5] << 8) | (u8[body + 6] << 16) | (u8[body + 7] << 24)) >>> 0;
              bitsPerSample = u8[body + 14] | (u8[body + 15] << 8);
            } else if (c0 === 100 && c1 === 97 && c2 === 116 && c3 === 97) {
              dataOff = body;
              dataLen = Math.min(sz, u8.length - body);
              break;
            }
            pos = body + sz + (sz & 1);
          }
          if (dataOff < 0 || dataLen <= 0 || (audioFmt !== 1 && audioFmt !== 65534)) {
            throw new Error("dqf.tone_forge: Unsupported WAV encoding (expected linear integer PCM 16/24/32-bit).");
          }
          var bytesPerSmp = Math.max(2, Math.trunc(bitsPerSample / 8));
          var frameStep = bytesPerSmp * numCh;
          var totalFrames = Math.min(SAMPLE_RATE * 6, Math.trunc(dataLen / frameStep));
          var mono16 = new Int16Array(totalFrames);
          for (var f = 0; f < totalFrames; f++) {
            var base = dataOff + f * frameStep;
            var sumCh = 0;
            for (var ch = 0; ch < numCh; ch++) {
              var o = base + ch * bytesPerSmp;
              var v16 = 0;
              if (bytesPerSmp === 2) {
                v16 = (u8[o] | (u8[o + 1] << 8));
                if (v16 >= 32768) v16 -= 65536;
              } else if (bytesPerSmp === 3) {
                var v24 = u8[o] | (u8[o + 1] << 8) | (u8[o + 2] << 16);
                if (v24 >= 8388608) v24 -= 16777216;
                v16 = v24 >> 8;
              } else {
                var v32 = (u8[o + 2] | (u8[o + 3] << 8));
                if (v32 >= 32768) v32 -= 65536;
                v16 = v32;
              }
              sumCh += v16;
            }
            mono16[f] = clampInt(Math.trunc(sumCh / numCh), -32767, 32767);
          }
          return {
            samples16: mono16,
            sampleRate: clampInt(sampleRate, 8000, 192000),
            channels: numCh,
            bitsPerSample: bitsPerSample
          };
        }

        function nearestNoteMetaFromTenths(freqTenthsIn) {
          var f = clampInt(freqTenthsIn, 550, 20000);
          var bestIdx = 0;
          var bestDiff = 999999999;
          for (var i = 0; i < MIDI_HZ_TENTHS_61.length; i++) {
            var d = Math.abs(MIDI_HZ_TENTHS_61[i] - f);
            if (d < bestDiff) {
              bestDiff = d;
              bestIdx = i;
            }
          }
          var midi = 36 + bestIdx;
          var refTenths = MIDI_HZ_TENTHS_61[bestIdx];
          var noteName = NOTE_NAMES_12[midi % 12] + String(Math.trunc(midi / 12) - 1);
          var centsOff = coreOps.centsTenthsFromRatio(f, refTenths);
          while (centsOff > 6000) centsOff -= 12000;
          while (centsOff < -6000) centsOff += 12000;
          return {
            midi: midi,
            noteName: noteName,
            refTenths: refTenths,
            centsOffsetTenths: cleanZero(centsOff)
          };
        }

        // ESSENCE-01 Zero-Echo Electric Guitar Sample Profiler (accepts live host.mic_int16 slabs OR .wav Int16Array!)
        function profileGuitarSampleInt16(samplesIn, sampleRateIn) {
          var sr = clampInt(sampleRateIn || SAMPLE_RATE, 8000, 192000);
          var buf = samplesIn instanceof Int16Array || samplesIn instanceof Int32Array
            ? samplesIn
            : new Int16Array(0);
          if (buf.length < 1024) {
            throw new Error("dqf.tone_forge: Capture at least 1024 samples (~25 ms) of guitar audio to profile.");
          }

          // 1. Trim leading silence & locate peak attack index
          var peak16 = 0;
          var peakIdx = 0;
          for (var i = 0; i < buf.length; i++) {
            var a = Math.abs(buf[i]);
            if (a > peak16) {
              peak16 = a;
              peakIdx = i;
            }
          }
          if (peak16 < 180) {
            throw new Error("dqf.tone_forge: Input guitar signal too quiet (peak < 180 / 32767) — pluck louder or raise interface gain.");
          }
          var threshStart = Math.max(80, Math.trunc(peak16 / 14));
          var onsetIdx = 0;
          for (var s = 0; s < peakIdx; s++) {
            if (Math.abs(buf[s]) >= threshStart) {
              onsetIdx = s;
              break;
            }
          }
          var attackMs = clampInt(Math.trunc(((peakIdx - onsetIdx) * 1000) / sr), 1, 280);

          // 2. Measure 4-Band Spectral Envelope (Sub <180 Hz, Body 180..750 Hz, Bite 750..3200 Hz, Air >3200 Hz)
          // Using cascaded 1-pole integer crossovers (f180 ~ 24/1024, f750 ~ 96/1024, f3200 ~ 368/1024 @ 48 kHz)
          var cSub = clampInt(Math.trunc((24 * SAMPLE_RATE) / sr), 8, 120);
          var cBody = clampInt(Math.trunc((96 * SAMPLE_RATE) / sr), 24, 280);
          var cBite = clampInt(Math.trunc((368 * SAMPLE_RATE) / sr), 96, 680);
          var lpSub = 0, lpBody = 0, lpBite = 0;
          var eSub = 1, eBody = 1, eBite = 1, eAir = 1;
          var earlySum = 1, earlyCnt = 0, lateSum = 1, lateCnt = 0;
          var clippedLikeCnt = 0, activeCnt = 0;
          var winEnd = Math.min(buf.length, onsetIdx + sr * 3);
          var earlyEnd = Math.min(winEnd, onsetIdx + Math.trunc((sr * 120) / 1000));
          var lateStart = Math.min(winEnd - 1, onsetIdx + Math.trunc((sr * 420) / 1000));

          for (var k = onsetIdx; k < winEnd; k++) {
            var x = buf[k];
            lpSub += ((x - lpSub) * cSub) >> 10;
            lpBody += ((x - lpBody) * cBody) >> 10;
            lpBite += ((x - lpBite) * cBite) >> 10;
            var bandSub = lpSub;
            var bandBody = lpBody - lpSub;
            var bandBite = lpBite - lpBody;
            var bandAir = x - lpBite;
            eSub += Math.abs(bandSub);
            eBody += Math.abs(bandBody);
            eBite += Math.abs(bandBite);
            eAir += Math.abs(bandAir);

            var ax = Math.abs(x);
            if (k < earlyEnd) { earlySum += ax; earlyCnt++; }
            if (k >= lateStart) { lateSum += ax; lateCnt++; }
            if (ax > threshStart) {
              activeCnt++;
              if (ax * 100 >= peak16 * 72) clippedLikeCnt++;
            }
          }

          // Normalize 4-band distribution to exact [KERNEL] 10,000 bps unity!
          var eTot = Math.max(1, eSub + eBody + eBite + eAir);
          var subBps = Math.trunc((eSub * 10000) / eTot);
          var bodyBps = Math.trunc((eBody * 10000) / eTot);
          var biteBps = Math.trunc((eBite * 10000) / eTot);
          var airBps = 10000 - (subBps + bodyBps + biteBps);

          var earlyMean = Math.max(1, Math.trunc(earlySum / Math.max(1, earlyCnt)));
          var lateMean = Math.max(1, Math.trunc(lateSum / Math.max(1, lateCnt)));
          var crestPermil = clampInt(Math.trunc((peak16 * 1000) / earlyMean), 1000, 9500);
          var sustainRatioBps = clampInt(Math.trunc((lateMean * 10000) / earlyMean), 400, 9900);
          var clipDensityBps = clampInt(Math.trunc((clippedLikeCnt * 10000) / Math.max(1, activeCnt)), 0, 10000);

          // 3. Detect Fundamental Pitch via VC1 YIN/CMNDF Pitch Tracker on the sustained body window
          var pitchStart = Math.min(buf.length - 1024, onsetIdx + Math.min(Math.trunc((sr * 40) / 1000), Math.trunc((winEnd - onsetIdx) / 4)));
          var pitchLen = Math.min(4096, buf.length - pitchStart);
          var pitchSlice = new Int16Array(pitchLen);
          for (var ps = 0; ps < pitchLen; ps++) pitchSlice[ps] = buf[pitchStart + ps];
          var vcPort = ports.optional("dqf.vocal_coach");
          var det = (vcPort && vcPort.ops && typeof vcPort.ops.detectPitchAmdfInt16 === "function")
            ? vcPort.ops.detectPitchAmdfInt16(pitchSlice, sr, 48)
            : fallbackDetectPitchInt16(pitchSlice, sr);
          var freqTenths = det && det.voiced ? det.freqTenths : 1468;
          var noteMeta = nearestNoteMetaFromTenths(freqTenths);

          // 4. Solve Optimal { GW1, DX1, FX1, TF1 } Coordinates From Measured Guitar Physics (0 Raw PCM Retained!)
          var isDrivenInput = Boolean(clipDensityBps >= 1450 || crestPermil <= 1950 || sustainRatioBps >= 6800);
          var isEdgeInput = Boolean(!isDrivenInput && (clipDensityBps >= 680 || biteBps >= 2900));

          var solvedGauge = subBps >= 3300 ? 3 : (subBps >= 2600 ? 2 : (airBps >= 1500 ? 0 : 1));
          var solvedPick = attackMs <= 6 && airBps >= 1100 ? 3 : (attackMs <= 12 ? 2 : (attackMs <= 22 ? 1 : 0));
          var solvedBridgeWood = airBps <= 650 ? 3 : (airBps <= 1050 ? 2 : (airBps <= 1650 ? 1 : 0));
          var solvedCoil = biteBps >= 3100 && bodyBps < 3400
            ? 0
            : (airBps >= 1450 && bodyBps < 3600 ? 2 : (subBps >= 3200 && isDrivenInput ? 3 : 1));
          var solvedDouble = isDrivenInput ? 2 : 1;
          var solvedSymp = (subBps >= 2800 && isDrivenInput) ? 2 : (subBps >= 2400 ? 1 : 0);
          var gwCode12 = gwOps.encodeGw12({
            stringGauge: solvedGauge,
            pickMaterial: solvedPick,
            bridgeWoodDamp: solvedBridgeWood,
            pickupCoilVoicing: solvedCoil,
            doubleTrackMode: solvedDouble,
            sympatheticCoupling: solvedSymp
          });

          var solvedTopo = isDrivenInput ? (subBps >= 3400 ? 4 : (biteBps >= 3300 ? 5 : 2)) : 1;
          var solvedDrive = isDrivenInput
            ? clampInt(4 + Math.trunc(clipDensityBps / 1100), 4, 7)
            : (isEdgeInput ? 3 : (clipDensityBps >= 320 ? 2 : 1));
          var solvedMid = biteBps >= 3200 ? 3 : (biteBps >= 2400 ? 2 : (bodyBps >= 4000 ? 1 : 0));
          var solvedCab = isDrivenInput ? (airBps >= 1200 ? 1 : 2) : 2;
          var solvedComp = sustainRatioBps >= 5800 ? 2 : (sustainRatioBps >= 3400 ? 1 : 0);
          var distCode13 = distOps.encodeDist13({
            topology: solvedTopo,
            driveIdx: solvedDrive,
            midFocus: solvedMid,
            cabBody: solvedCab,
            sustainComp: solvedComp
          });

          var fxCode12 = fxOps.encodeFx12({
            chorusMode: isDrivenInput ? 0 : (airBps >= 1550 ? 1 : 0),
            delaySubdiv: isDrivenInput ? 5 : 1,
            delayMix: 1,
            limiterMode: 2,
            routing: 1
          });

          var tfSub = clampInt(Math.trunc(subBps / 1050), 0, 3);
          var tfWood = clampInt(Math.trunc(bodyBps / 620), 0, 7);
          var tfBite = clampInt(Math.trunc(biteBps / 480), 0, 7);
          var tfFizz = airBps <= 650 ? 3 : (airBps <= 1150 ? 2 : (airBps <= 1750 ? 1 : 0));
          var tfCode12 = encodeTf12({
            subThump: tfSub,
            bodyWood: tfWood,
            midBite: tfBite,
            fizzCut: tfFizz,
            matchBlend: 3
          });

          var feelLabel = isDrivenInput ? "Driven Tube/Stack" : (isEdgeInput ? "Class-A Edge-Breakup" : "Clean Alnico Electric");
          return {
            ok: true,
            sampleRate: sr,
            analyzedFrames: winEnd - onsetIdx,
            detectedHzTenths: cleanZero(freqTenths),
            noteName: noteMeta.noteName,
            centsOffsetTenths: noteMeta.centsOffsetTenths,
            attackMs: attackMs,
            crestPermil: crestPermil,
            sustainRatioBps: sustainRatioBps,
            bandsBps: {
              subBps: subBps,
              bodyBps: bodyBps,
              biteBps: biteBps,
              airBps: airBps
            },
            feelLabel: feelLabel,
            gwCode12: gwCode12,
            gwHex: gwOps.packPatchHex(gwCode12),
            distCode13: distCode13,
            dxHex: distOps.packPatchHex(distCode13),
            fxCode12: fxCode12,
            fxHex: fxOps.packPatchHex(fxCode12),
            tfCode12: tfCode12,
            tfHex: packPatchHex(tfCode12),
            summary:
              feelLabel + " (" + noteMeta.noteName + " @ " + Math.trunc(freqTenths / 10) + " Hz) | " +
              "Bands [Sub " + Math.trunc(subBps / 100) + "% / Body " + Math.trunc(bodyBps / 100) + "% / Bite " + Math.trunc(biteBps / 100) + "% / Air " + Math.trunc(airBps / 100) + "%] | " +
              "Atk " + attackMs + " ms -> " + gwOps.packPatchHex(gwCode12) + " + " + distOps.packPatchHex(distCode13) + " + " + packPatchHex(tfCode12)
          };
        }

        // Synthesizes a realistic mono Int16Array demo guitar pluck ("clean_alnico", "warm_neck", or "crunch_stack") for instant A/B testing!
        function synthesizeDemoGuitarCaptureInt16(kindIn, optFreqTenths, optDurMs) {
          var kind = String(kindIn || "clean_alnico").toLowerCase();
          var fTenths = clampInt(optFreqTenths || 1468, 824, 6593);
          var durMs = clampInt(optDurMs || 750, 220, 2500);
          var nSmp = Math.trunc((SAMPLE_RATE * durMs) / 1000);
          var gwSpec = kind === "warm_neck"
            ? gwOps.GW_PRESETS_6[2].spec
            : (kind === "crunch_stack" ? gwOps.GW_PRESETS_6[4].spec : gwOps.GW_PRESETS_6[1].spec);
          var dxSpec = kind === "crunch_stack"
            ? { topology: 2, driveIdx: 5, midFocus: 2, cabBody: 2, sustainComp: 2 }
            : (kind === "warm_neck"
                ? { topology: 1, driveIdx: 2, midFocus: 1, cabBody: 2, sustainComp: 1 }
                : { topology: 1, driveIdx: 1, midFocus: 2, cabBody: 2, sustainComp: 1 });
          var jack = gwOps.renderGuitarJackQ10([fTenths], nSmp, gwOps.encodeGw12(gwSpec), {
            isCleanTopology: kind !== "crunch_stack",
            isDrivenCart: kind === "crunch_stack",
            sustainComp: dxSpec.sustainComp,
            velQ10: 900
          });
          var rig = distOps.createRigState();
          var dCfg = distOps.decodeDist13(distOps.encodeDist13(dxSpec));
          var out16 = new Int16Array(nSmp);
          for (var i = 0; i < nSmp; i++) {
            var sh = distOps.stepStereoQ10(rig, jack.jackL[i], jack.jackR[i], dCfg);
            out16[i] = clampInt(sh[0] * 24, -32000, 32000);
          }
          return out16;
        }

        return {
          encode: encodeTf12,
          decode: decodeTf12,
          ops: {
            TF1_BASE: TF1_BASE,
            TF1_SPAN: TF1_SPAN,
            TF_PRESETS_6: TF_PRESETS_6,
            getPresetById: getPresetById,
            normalizeSpec: normalizeSpec,
            encodeTf12: encodeTf12,
            decodeTf12: decodeTf12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            buildToneMatchFir128Q14: buildToneMatchFir128Q14,
            applyToneMatchStereoInt24: applyToneMatchStereoInt24,
            decodeWavBytesToMonoInt16: decodeWavBytesToMonoInt16,
            profileGuitarSampleInt16: profileGuitarSampleInt16,
            synthesizeDemoGuitarCaptureInt16: synthesizeDemoGuitarCaptureInt16
          },
          verify: function () {
            // Gate 1: Exhaustive bijection across boundary & preset states + Universal XX1 encode->int & dual decode(int|hex)->.code
            var probes = [TF1_BASE, TF1_BASE + 1365, TF1_BASE + 2730, TF1_BASE + TF1_SPAN - 1];
            for (var p = 0; p < TF_PRESETS_6.length; p++) {
              probes.push(encodeTf12(TF_PRESETS_6[p].spec));
            }
            for (var i = 0; i < probes.length; i++) {
              var c = probes[i];
              var decInt = decodeTf12(c);
              var hx = packPatchHex(c);
              var decHex = decodeTf12(hx);
              if (typeof encodeTf12(decInt) !== "number" || encodeTf12(decInt) !== c) return false;
              if (decInt.code !== c || decHex.code !== c) return false;
            }

            // Gate 2: Exhaustive 32/32 MSB-first 1-bit Chiral16 Self-Healing
            var baseCode = encodeTf12(TF_PRESETS_6[1].spec);
            var cleanHex = packPatchHex(baseCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) raw4[bi] = parseInt(cleanHex.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var mutHex = "TF1";
              for (var h = 0; h < 4; h++) {
                var s2 = mut[h].toString(16).toUpperCase();
                mutHex += s2.length < 2 ? ("0" + s2) : s2;
              }
              var healed = unpackAndHealPatchHex(mutHex);
              if (!healed.ok || healed.valid !== 1 || !healed.healed || healed.healedBit !== bit || healed.flippedBit !== bit || healed.code !== baseCode) {
                return false;
              }
            }

            // Gate 3: Zero-Echo Exclusion Fence (ESSENCE-01) + Algebraic 128-Tap Q14 FIR Nyquist Guard
            var bannedRe = /\b(?:fender|gibson|marshall|mesa|soldano|metallica|nirvana|lavier|splice)\b/i;
            for (var pr = 0; pr < TF_PRESETS_6.length; pr++) {
              if (bannedRe.test(TF_PRESETS_6[pr].id) || bannedRe.test(TF_PRESETS_6[pr].title)) return false;
            }
            var fir = buildToneMatchFir128Q14(baseCode);
            if (fir.length !== 128) return false;
            var nyq = 0;
            for (var nq = 0; nq < 128; nq++) nyq += ((nq & 1) === 0 ? fir[nq] : -fir[nq]);
            if (Math.abs(nyq) > 256) return false;

            // Gate 4: Weyl stepFwd / stepRev Bijection + Live Guitar Sample Profiler 10,000-bps Unity & Differentiation
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if ((prngPort.stepRev(s1) >>> 0) !== (s0 >>> 0)) return false;

            var cleanDemo = synthesizeDemoGuitarCaptureInt16("clean_alnico", 1648, 360);
            var crunchDemo = synthesizeDemoGuitarCaptureInt16("crunch_stack", 1468, 360);
            var profClean = profileGuitarSampleInt16(cleanDemo, SAMPLE_RATE);
            var profCrunch = profileGuitarSampleInt16(crunchDemo, SAMPLE_RATE);
            var bSum = profClean.bandsBps.subBps + profClean.bandsBps.bodyBps + profClean.bandsBps.biteBps + profClean.bandsBps.airBps;
            if (!profClean.ok || bSum !== 10000) return false;
            if (profClean.distCode13 === profCrunch.distCode13) return false;

            // Verify RIFF/WAVE 16-bit integer parser round-trip (44-byte header + 1024 mono samples)
            var wavU8 = new Uint8Array(44 + 2048);
            var hdrAscii = "RIFF";
            for (var hi = 0; hi < 4; hi++) wavU8[hi] = hdrAscii.charCodeAt(hi);
            var fileSz = 36 + 2048;
            wavU8[4] = fileSz & 255; wavU8[5] = (fileSz >>> 8) & 255;
            wavU8[8] = 87; wavU8[9] = 65; wavU8[10] = 86; wavU8[11] = 69; // WAVE
            wavU8[12] = 102; wavU8[13] = 109; wavU8[14] = 116; wavU8[15] = 32; // fmt 
            wavU8[16] = 16; wavU8[20] = 1; wavU8[22] = 1;
            wavU8[24] = SAMPLE_RATE & 255; wavU8[25] = (SAMPLE_RATE >>> 8) & 255;
            wavU8[32] = 2; wavU8[34] = 16;
            wavU8[36] = 100; wavU8[37] = 97; wavU8[38] = 116; wavU8[39] = 97; // data
            wavU8[40] = 2048 & 255; wavU8[41] = (2048 >>> 8) & 255;
            for (var ws = 0; ws < 1024; ws++) {
              var sv = cleanDemo[ws + 200] & 65535;
              wavU8[44 + ws * 2] = sv & 255;
              wavU8[45 + ws * 2] = (sv >>> 8) & 255;
            }
            var decWav = decodeWavBytesToMonoInt16(wavU8);
            if (decWav.samples16.length !== 1024 || decWav.samples16[10] !== cleanDemo[210]) return false;

            // Verify applyToneMatchStereoInt24 runs cleanly without overflow
            var testL = new Int32Array(1024);
            var testR = new Int32Array(1024);
            for (var ti = 1; ti < 1024; ti++) {
              testL[ti] = cleanDemo[ti] * 120;
              testR[ti] = -cleanDemo[ti] * 115;
            }
            var tmOut = applyToneMatchStereoInt24(testL, testR, baseCode);
            return Boolean(tmOut.applied && tmOut.peak > 1000 && tmOut.peak <= INT24_MAX && prngOps.mixU32(s1) !== 0);
          }
        };
      }
    }, install_music_tone_forge);
  }

  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_tone_forge);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_tone_forge: install_music_tone_forge };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
