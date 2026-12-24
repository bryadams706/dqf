/* ============================================================================
 * @dqf/audio-sfx (src/audio_sfx.js) — Lightweight Reusable Sound & Ambient SISO Pack
 * Drop-in Zero-Float 48 kHz Stereo int24 UI/Game/Timer Sound Effects Cartridge
 * (dqf.sfx_cartridge, SX1 Chiral16 1-bit self-healing patch code) and Zero-Storage
 * Just-Intonation Generative Background Loop Cartridge (dqf.ambient_loop).
 *
 * Mount alongside `src/siso_bus.js` + `src/host_bridge.js` (`host.pcm_int24`) to add
 * tactile wooden board audio, Rhodes confirmation chimes, workout bells, and ambient
 * background music to ANY DQF application without importing the 299 KB song studio.
 *
 * Zero-Closure Factory (Worker-safe, Strict Base _ + Interface | SISO Seams).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfAudioSfxModule(root) {
  "use strict";

  function install_audio_sfx(DQF) {
    var SAMPLE_RATE = 48000;
    var INT24_MAX = 8388607;

    function cleanZero(x) { return x === 0 ? 0 : x; }

    function clampInt(v, lo, hi) {
      var n = Math.trunc(v);
      return n < lo ? lo : (n > hi ? hi : n);
    }

    // Self-contained quarter-wave integer sine LUT (Q10 = 1024, 0 Math.sin)
    var HELIX_SIN_Q64 = new Int32Array([
         0,   25,   50,   75,  100,  125,  150,  175,
       200,  224,  249,  273,  297,  321,  345,  369,
       392,  415,  438,  460,  483,  505,  526,  548,
       569,  590,  610,  630,  650,  669,  688,  706,
       724,  742,  759,  775,  792,  807,  822,  837,
       851,  865,  878,  891,  903,  915,  926,  936,
       946,  955,  964,  972,  980,  987,  993,  999,
      1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024
    ]);

    function sin256(step) {
      var idx = ((Math.trunc(step) % 256) + 256) & 255;
      var q = idx >>> 6, r = idx & 63;
      if (q === 0) return HELIX_SIN_Q64[r];
      if (q === 1) return HELIX_SIN_Q64[64 - r];
      if (q === 2) return -HELIX_SIN_Q64[r];
      return -HELIX_SIN_Q64[64 - r];
    }

    function sin16384(phase14) {
      var p = phase14 & 16383;
      var idx = p >>> 6;
      var frac = p & 63;
      var s0 = sin256(idx);
      var s1 = sin256(idx + 1);
      return s0 + Math.trunc(((s1 - s0) * frac) / 64);
    }

    // Invertible 32-bit xorshift step fallback when dqf.prng_weyl is not mounted
    function stepXorshift32(u32In) {
      var x = (u32In >>> 0) || 2463534242;
      x = (x ^ (x << 13)) >>> 0;
      x = (x ^ (x >>> 17)) >>> 0;
      x = (x ^ (x << 5)) >>> 0;
      return x >>> 0;
    }

    // Dual CRC16-CCITT ^ Fermat-(257, 65537) Chiral16 tag for 32-bit SX1 patch healing
    function computeSfxTag16(u16Payload) {
      var w = u16Payload & 65535;
      var b0 = (w >>> 8) & 255;
      var b1 = w & 255;
      var crc = 32897;
      var bytes = [83, 88, b0, b1];
      for (var i = 0; i < 4; i++) {
        crc ^= (bytes[i] << 8);
        for (var b = 0; b < 8; b++) {
          crc = (crc & 32768) !== 0 ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
        }
      }
      var fermat = ((w * 257 + 19601) % 65537) & 65535;
      return (crc ^ fermat) & 65535;
    }

    // Pure linear-gain 256-sample (5333 us) convex-hull lookahead peak limiter
    function limitStereoInt24(mixL, mixR, gainBpsIn) {
      var n = mixL ? mixL.length : 0;
      if (n === 0) return 0;
      var gBps = clampInt(gainBpsIn || 7600, 500, 9800);
      var targetPeak = Math.trunc((INT24_MAX * gBps) / 10000);
      var rawPeak = 0;
      for (var i = 0; i < n; i++) {
        var m = Math.max(Math.abs(mixL[i]), Math.abs(mixR[i]));
        if (m > rawPeak) rawPeak = m;
      }
      if (rawPeak === 0) return 0;
      if (rawPeak <= targetPeak) return cleanZero(rawPeak);

      var LOOK = 256;
      var HOLD = 680;
      var dlyL = new Int32Array(512);
      var dlyR = new Int32Array(512);
      var ringReq = new Int32Array(512);
      var bMin = new Int32Array(32);
      for (var k = 0; k < 512; k++) ringReq[k] = 16384;
      for (var b = 0; b < 32; b++) bMin[b] = 16384;
      var gain14 = 16384, holdLeft = 0, outPeak = 0;
      var total = n + LOOK;

      for (var t = 0; t < total; t++) {
        var xL = 0, xR = 0, req14 = 16384;
        if (t < n) {
          xL = mixL[t];
          xR = mixR[t];
          var mag = Math.max(Math.abs(xL), Math.abs(xR));
          req14 = mag > targetPeak ? Math.max(256, Math.trunc((targetPeak * 16384) / mag)) : 16384;
        }
        var wIdx = t & 511;
        dlyL[wIdx] = xL;
        dlyR[wIdx] = xR;
        ringReq[wIdx] = req14;
        var bIn = (t >>> 4) & 31;
        if ((t & 15) === 0 || req14 < bMin[bIn]) bMin[bIn] = req14;

        var outIdx = t - LOOK;
        var s0 = outIdx > 0 ? outIdx : 0;
        var frontEnd = Math.min(t, s0 | 15);
        var winMin14 = 16384;
        var maxStepDn = 0;

        for (var f = s0; f <= frontEnd; f++) {
          var rf = ringReq[f & 511];
          if (rf < winMin14) winMin14 = rf;
          if (rf < gain14) {
            var remF = Math.max(1, f - outIdx + 1);
            var stF = Math.trunc((gain14 - rf + remF - 1) / remF);
            if (stF > maxStepDn) maxStepDn = stF;
          }
        }
        for (var blk = frontEnd + 1; blk <= t; blk += 16) {
          var rb = bMin[(blk >>> 4) & 31];
          if (rb < winMin14) winMin14 = rb;
          if (rb < gain14) {
            var remB = Math.max(1, blk - outIdx + 1);
            var stB = Math.trunc((gain14 - rb + remB - 1) / remB);
            if (stB > maxStepDn) maxStepDn = stB;
          }
        }

        if (maxStepDn > 0) {
          gain14 = Math.max(winMin14, gain14 - maxStepDn);
          holdLeft = HOLD;
        } else if (winMin14 <= gain14 + 32 && gain14 < 16384) {
          holdLeft = HOLD;
        } else if (holdLeft > 0) {
          holdLeft--;
        } else if (gain14 < 16384) {
          var stepUp = Math.max(1, (16384 - gain14) >> 11);
          gain14 = Math.min(winMin14, Math.min(16384, gain14 + stepUp));
        }

        if (outIdx >= 0) {
          var rIdx = outIdx & 511;
          var oldReq = ringReq[rIdx];
          var eff14 = gain14 <= oldReq ? gain14 : oldReq;
          var yL = clampInt(Math.trunc((dlyL[rIdx] * eff14) / 16384), -targetPeak, targetPeak);
          var yR = clampInt(Math.trunc((dlyR[rIdx] * eff14) / 16384), -targetPeak, targetPeak);
          mixL[outIdx] = yL;
          mixR[outIdx] = yR;
          var ym = Math.max(Math.abs(yL), Math.abs(yR));
          if (ym > outPeak) outPeak = ym;
        }
      }
      return cleanZero(outPeak);
    }

    // Additively mix an FM Rhodes / Grand Piano / Bell Just-Intonation tone into stereo Int32Array
    function mixHarmonicNoteInt24(mixL, mixR, startSample, durMs, freqTenths, ampInt24, timbre, panDir) {
      var nTotal = mixL.length;
      if (startSample >= nTotal) return;
      var frames = Math.max(64, Math.trunc((SAMPLE_RATE * durMs) / 1000));
      var endS = Math.min(nTotal, startSample + frames);
      var count = endS - startSample;
      var inc24 = Math.max(16, Math.trunc((freqTenths * 16777216) / (SAMPLE_RATE * 10)));
      var ph1 = 0, ph2 = 0, ph3 = 0, phBell = 0;
      var envBody14 = 16384, envTine14 = 16384;
      var bodyMul14 = timbre === "bell" ? 16372 : (timbre === "pluck" ? 16358 : 16375);
      var tineMul14 = timbre === "bell" ? 16340 : 16295;
      var haasL = panDir > 0 ? 14 : 0;
      var haasR = panDir < 0 ? 14 : 0;
      var gL10 = panDir > 0 ? 840 : 1024;
      var gR10 = panDir < 0 ? 840 : 1024;

      for (var i = 0; i < count; i++) {
        var atk10 = i < 24 ? Math.trunc((i * 1024) / 24) : 1024;
        var rel10 = (count - i) < 160 ? Math.trunc(((count - i) * 1024) / 160) : 1024;
        var win10 = (atk10 * rel10) >> 10;

        ph1 = (ph1 + inc24) & 16777215;
        ph2 = (ph2 + (inc24 * 2)) & 16777215;
        ph3 = (ph3 + (inc24 * 3)) & 16777215;
        phBell = (phBell + (inc24 * 7)) & 16777215;

        var s1 = sin16384((ph1 >>> 10) & 16383);
        var s2 = sin16384((ph2 >>> 10) & 16383);
        var s3 = sin16384((ph3 >>> 10) & 16383);
        var sB = sin16384((phBell >>> 10) & 16383);

        var eBody10 = envBody14 >> 4;
        var eTine10 = envTine14 >> 4;
        var rawQ10 = 0;
        if (timbre === "piano") {
          rawQ10 = (((s1 * 640 + s2 * 250 + s3 * 110) >> 10) * eBody10 >> 10) + (((sB * 180) >> 10) * eTine10 >> 10);
        } else if (timbre === "bell") {
          var s175 = sin16384((((ph1 * 7) >>> 12)) & 16383); // exact 7:4 Keystone chime overtone
          rawQ10 = (((s1 * 560 + s175 * 420) >> 10) * eBody10 >> 10) + (((sB * 240) >> 10) * eTine10 >> 10);
        } else if (timbre === "pluck") {
          rawQ10 = (((s1 * 520 + s2 * 340 + s3 * 180) >> 10) * eBody10 >> 10) + (((s3 * 220) >> 10) * eTine10 >> 10);
        } else {
          // Warm FM Electric Rhodes Tine + Reed
          var fmPhase = ((ph1 >>> 10) + (((s2 * eTine10) >> 11))) & 16383;
          var reed = sin16384(fmPhase);
          rawQ10 = (((reed * 720 + s2 * 190) >> 10) * eBody10 >> 10) + (((sB * 150) >> 10) * eTine10 >> 10);
        }

        var sample24 = Math.trunc(((rawQ10 * win10 >> 10) * ampInt24) / 1024);
        var idxL = startSample + i + haasL;
        var idxR = startSample + i + haasR;
        if (idxL < nTotal) mixL[idxL] += (sample24 * gL10) >> 10;
        if (idxR < nTotal) mixR[idxR] += (sample24 * gR10) >> 10;

        envBody14 = (envBody14 * bodyMul14) >> 14;
        envTine14 = (envTine14 * tineMul14) >> 14;
      }
    }

    // Additively mix an acoustic Staunton rosewood / felt-mallet percussive knock into stereo Int32Array
    function mixWoodKnockInt24(mixL, mixR, startSample, durMs, pitchHz, snapQ10, ampInt24, rngSeed) {
      var nTotal = mixL.length;
      if (startSample >= nTotal) return;
      var frames = Math.max(48, Math.trunc((SAMPLE_RATE * durMs) / 1000));
      var endS = Math.min(nTotal, startSample + frames);
      var count = endS - startSample;
      var ph24 = 0, bp = 0, lp = 0, feltLp = 0;
      var envSnap14 = 16384, envBody14 = 16384;
      var rng = (rngSeed >>> 0) || 1513922103;
      var svfFQ10 = clampInt(Math.trunc((pitchHz * 64) / 180), 48, 360);

      for (var i = 0; i < count; i++) {
        var atk10 = i < 20 ? Math.trunc((i * 1024) / 20) : 1024;
        var rel10 = (count - i) < 96 ? Math.trunc(((count - i) * 1024) / 96) : 1024;
        rng = stepXorshift32(rng);
        var whiteQ10 = ((rng >>> 9) & 2047) - 1024;
        var hp = whiteQ10 - lp - ((340 * bp) >> 10);
        bp = clampInt(bp + ((svfFQ10 * hp) >> 10), -1536, 1536);
        lp = clampInt(lp + ((svfFQ10 * bp) >> 10), -1536, 1536);
        feltLp = feltLp + ((140 * (lp - feltLp)) >> 10);

        var eSnap10 = envSnap14 >> 4;
        var eBody10 = envBody14 >> 4;
        var fNow = pitchHz + ((pitchHz * eSnap10) >> 10);
        ph24 = (ph24 + Math.trunc((fNow * 16777216) / SAMPLE_RATE)) & 16777215;
        var bodySin = sin16384((ph24 >>> 10) & 16383);
        var mode2Sin = sin16384((ph24 >>> 9) & 16383); // 2:1 rosewood cavity overtone

        var woodModal = ((bodySin * 620 + mode2Sin * 260) >> 10) * eBody10 >> 10;
        var malletClick = (((feltLp * 640 + bp * snapQ10) >> 10) * eSnap10) >> 10;
        var rawQ10 = (((woodModal + malletClick) * atk10) >> 10) * rel10 >> 10;
        var sample24 = Math.trunc((rawQ10 * ampInt24) / 1024);

        mixL[startSample + i] += sample24;
        mixR[startSample + i] += sample24;
        envSnap14 = (envSnap14 * 16120) >> 14;
        envBody14 = (envBody14 * 16292) >> 14;
      }
    }

    var TONIC_TENTHS_8 = [2200, 2475, 2640, 2970, 3300, 3520, 3960, 4400];
    var GAIN_BPS_8 = [2800, 3800, 4800, 5800, 6800, 7600, 8400, 9200];

    var CUE_LIBRARY_16 = [
      { idx: 0,  id: "ui_tick",        group: "ui",       title: "Tactile Rosewood Tick",      durMs: 24  },
      { idx: 1,  id: "ui_confirm",     group: "ui",       title: "Rhodes 1:1->3:2 Confirm",    durMs: 175 },
      { idx: 2,  id: "wire_heal",      group: "ui",       title: "Chiral16 4:5:6 Wire Heal",   durMs: 230 },
      { idx: 3,  id: "fault_thud",     group: "ui",       title: "Tick-3 135-deg Guard Thud",  durMs: 145 },
      { idx: 4,  id: "tab_glide",      group: "ui",       title: "9:8->3:2 View Glide",        durMs: 120 },
      { idx: 5,  id: "chess_move",     group: "chess",    title: "Staunton Piece Settle",      durMs: 72  },
      { idx: 6,  id: "chess_capture",  group: "chess",    title: "Dual-Piece Capture Snap",    durMs: 95  },
      { idx: 7,  id: "chess_castle",   group: "chess",    title: "King+Rook Castle Knock",     durMs: 175 },
      { idx: 8,  id: "chess_check",    group: "chess",    title: "3:2->2:1 Bronze Check Bell", durMs: 195 },
      { idx: 9,  id: "chess_victory",  group: "chess",    title: "4:5:6:8 Checkmate Fanfare",  durMs: 490 },
      { idx: 10, id: "chess_defeat",   group: "chess",    title: "15:12:10 Minor Cadence",     durMs: 420 },
      { idx: 11, id: "timer_count",    group: "wellness", title: "Woodblock Countdown Tick",   durMs: 54  },
      { idx: 12, id: "timer_rest",     group: "wellness", title: "5:4->1:1 Warm Rest Exhale",  durMs: 260 },
      { idx: 13, id: "timer_complete", group: "wellness", title: "4-Step Workout Complete",    durMs: 520 },
      { idx: 14, id: "level_up",       group: "wellness", title: "Pell (1,1)->(17,12) Climb",  durMs: 360 },
      { idx: 15, id: "coin_pin",       group: "ui",       title: "7:4 Keystone Bell Ping",     durMs: 190 }
    ];

    // ---- 1. Brick Registration: dqf.sfx_cartridge ----
    var sfxBrick = DQF.defineBrick({
      id: "dqf.sfx_cartridge",
      requires: [],
      optional: ["host.pcm_int24", "dqf.prng_weyl"],
      legacyAlias: "sfx",
      doc: {
        title: "11-Bit Tactile UI, Board-Game & Timer SFX Cartridge (SX1)",
        summary: "Bijective 10-bit (1024-state) zero-float 48 kHz stereo int24 UI, Board-Game & Timer SFX cartridge with SX1 Chiral16 1-bit self-healing patch codes.",
        in: "{ cueId (or cueIdx 0..15), tonicIdx: 0..7, gainIdx: 0..7 } or 11-bit code (2048..3071)",
        out: "{ pcmL: Int32Array, pcmR: Int32Array, peak, cueId, code11 } & 1-call cached host.pcm_int24 playback",
        l1: "Synthesizes zero-float 48 kHz stereo UI, chess, and wellness cues bounded by {{s20_fir}} and 32x16 lookahead limiting.",
        eq: "code11 = 2048 | cueIdx | (tonicIdx << 4) | (gainIdx << 7)",
        l3: "Seals 1,024 cue/tonic/gain states into SX1 {{ecc_chiral16}} patch strings with 32/32 single-bit self-healing.",
        patch: {
          prefix: "SX1",
          base: 2048,
          span: 1024,
          fields: [
            ["cueIdx", 4],
            ["tonicIdx", 3],
            ["gainIdx", 3]
          ]
        },
        guards: [
          "Keep HELIX_SIN_Q64 identical across bricks (Gate 1), preserve 32x16 block-slope limiter parity (CLASS-04), and keep pcmL[0] === 0."
        ]
      },
      uiSpec: {
        socketKind: "audio_fx_shaper",
        title: "SX1 Tactile Audio Cue Cartridge",
        patchPrefix: "SX1",
        controls: [
          { key: "cueIdx", label: "SFX Cue", kind: "select", offset: 0, def: 1, options: [[0, "Rosewood Tick"], [1, "Rhodes 1:1->3:2 Confirm"], [2, "Chiral16 4:5:6 Heal"], [3, "Tick-3 Guard Thud"], [4, "9:8->3:2 View Glide"], [5, "Staunton Piece Settle"]] },
          { key: "tonicIdx", label: "Tonic Register", kind: "range", offset: 1, min: 0, max: 7, def: 3 },
          { key: "gainIdx", label: "Output Level", kind: "range", offset: 2, min: 0, max: 7, def: 5 }
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var cueCache = Object.create(null);
        var cueCacheKeys = [];

        function resolveCueIdx(idOrIdx) {
          if (typeof idOrIdx === "number") return clampInt(idOrIdx, 0, 15);
          var s = String(idOrIdx || "ui_tick").trim().toLowerCase();
          for (var i = 0; i < CUE_LIBRARY_16.length; i++) {
            if (CUE_LIBRARY_16[i].id === s) return i;
          }
          return 0;
        }

        function encodeSfx11(specIn) {
          if (typeof specIn === "number" && specIn >= 2048 && specIn < 3072) {
            return cleanZero(Math.trunc(specIn));
          }
          var s = (typeof specIn === "string" || typeof specIn === "number")
            ? { cueId: specIn }
            : (specIn || {});
          var cIdx = s.cueIdx !== undefined ? clampInt(s.cueIdx, 0, 15) : resolveCueIdx(s.cueId);
          var tIdx = clampInt(s.tonicIdx !== undefined ? s.tonicIdx : 2, 0, 7); // default 264 Hz (C4 JI)
          var gIdx = clampInt(s.gainIdx !== undefined ? s.gainIdx : 5, 0, 7);  // default 7600 bps
          return cleanZero(2048 | cIdx | (tIdx << 4) | (gIdx << 7));
        }

        function decodeSfx11(codeIn) {
          var w = Math.trunc(codeIn || 0);
          if (w < 2048 || w >= 3072) {
            throw new RangeError("dqf.sfx_cartridge: invalid 11-bit descriptor " + w);
          }
          var cIdx = w & 15;
          var tIdx = (w >>> 4) & 7;
          var gIdx = (w >>> 7) & 7;
          return {
            code: w,
            cueIdx: cIdx,
            cueId: CUE_LIBRARY_16[cIdx].id,
            title: CUE_LIBRARY_16[cIdx].title,
            tonicIdx: tIdx,
            tonicTenths: TONIC_TENTHS_8[tIdx],
            gainIdx: gIdx,
            gainBps: GAIN_BPS_8[gIdx]
          };
        }

        function packPatchHex(specOrCode) {
          var code11 = (typeof specOrCode === "number" && specOrCode >= 2048 && specOrCode < 3072)
            ? Math.trunc(specOrCode)
            : encodeSfx11(specOrCode);
          var tag16 = computeSfxTag16(code11);
          var hi = ((code11 >>> 8) & 255).toString(16).toUpperCase().padStart(2, "0");
          var lo = (code11 & 255).toString(16).toUpperCase().padStart(2, "0");
          var th = ((tag16 >>> 8) & 255).toString(16).toUpperCase().padStart(2, "0");
          var tl = (tag16 & 255).toString(16).toUpperCase().padStart(2, "0");
          return "SX1" + hi + lo + th + tl;
        }

        function unpackAndHealPatchHex(hexIn) {
          var raw = String(hexIn || "").trim().toUpperCase();
          if (raw.length !== 11 || raw.slice(0, 3) !== "SX1" || !/^[0-9A-F]{8}$/.test(raw.slice(3))) {
            throw new Error("dqf.sfx_cartridge: expected 11-char SX1xxxxxxxx hex code.");
          }
          var bytes = new Uint8Array(4);
          for (var i = 0; i < 4; i++) bytes[i] = parseInt(raw.slice(3 + i * 2, 5 + i * 2), 16);

          function tryBytes(arr) {
            var code = ((arr[0] << 8) | arr[1]) & 65535;
            var tag = ((arr[2] << 8) | arr[3]) & 65535;
            if (code >= 2048 && code < 3072 && computeSfxTag16(code) === tag) return code;
            return -1;
          }

          var direct = tryBytes(bytes);
          if (direct >= 0) {
            var decD = decodeSfx11(direct);
            return { ok: true, valid: 1, healed: false, healedBit: -1, flippedBit: -1, code: direct, code11: direct, spec: decD, decoded: decD, hex: packPatchHex(direct) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(bytes);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var healed = tryBytes(mut);
            if (healed >= 0) {
              var decH = decodeSfx11(healed);
              return { ok: true, valid: 1, healed: true, healedBit: bit, flippedBit: bit, code: healed, code11: healed, spec: decH, decoded: decH, hex: packPatchHex(healed) };
            }
          }
          throw new Error("dqf.sfx_cartridge: uncorrectable multi-bit fault in " + raw);
        }

        function renderCueInt24(cueOrSpec, optOverrides) {
          var code11 = (typeof cueOrSpec === "number" && cueOrSpec >= 2048 && cueOrSpec < 3072)
            ? Math.trunc(cueOrSpec)
            : encodeSfx11(optOverrides ? {
              cueId: (cueOrSpec && cueOrSpec.cueId !== undefined) ? cueOrSpec.cueId : cueOrSpec,
              tonicIdx: optOverrides.tonicIdx !== undefined ? optOverrides.tonicIdx : (cueOrSpec && cueOrSpec.tonicIdx),
              gainIdx: optOverrides.gainIdx !== undefined ? optOverrides.gainIdx : (cueOrSpec && cueOrSpec.gainIdx)
            } : cueOrSpec);

          if (cueCache[code11]) return cueCache[code11];

          var dec = decodeSfx11(code11);
          var meta = CUE_LIBRARY_16[dec.cueIdx];
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * meta.durMs) / 1000));
          var mixL = new Int32Array(nSamples);
          var mixR = new Int32Array(nSamples);
          var f0 = dec.tonicTenths * 2; // 528 Hz default C5 reference for crisp mobile speaker projection
          var msToS = function (ms) { return Math.trunc((SAMPLE_RATE * ms) / 1000); };

          if (dec.cueIdx === 0) {
            // 0: ui_tick — crisp 24 ms tactile switch tick
            mixWoodKnockInt24(mixL, mixR, 0, 22, 640, 240, 4800000, 1779033703);
          } else if (dec.cueIdx === 1) {
            // 1: ui_confirm — 1:1 -> 3:2 FM Rhodes confirmation chime
            mixHarmonicNoteInt24(mixL, mixR, 0, 130, f0, 4200000, "rhodes", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(48), 125, Math.trunc((f0 * 3) / 2), 4600000, "rhodes", 1);
          } else if (dec.cueIdx === 2) {
            // 2: wire_heal — 4:5:6 Chiral16 1-bit heal arpeggio
            mixHarmonicNoteInt24(mixL, mixR, 0, 150, f0, 3800000, "bell", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(42), 150, Math.trunc((f0 * 5) / 4), 4000000, "bell", 0);
            mixHarmonicNoteInt24(mixL, mixR, msToS(84), 145, Math.trunc((f0 * 3) / 2), 4400000, "bell", 1);
          } else if (dec.cueIdx === 3) {
            // 3: fault_thud — damped 16:15 -> 1:1 low Tick-3 135-deg warning thud
            mixWoodKnockInt24(mixL, mixR, 0, 75, 135, 140, 5200000, 3144134277);
            mixHarmonicNoteInt24(mixL, mixR, 0, 135, Math.trunc((dec.tonicTenths * 16) / 15), 3400000, "rhodes", 0);
          } else if (dec.cueIdx === 4) {
            // 4: tab_glide — silky 9:8 -> 3:2 view glide
            mixHarmonicNoteInt24(mixL, mixR, 0, 80, Math.trunc((f0 * 9) / 8), 3400000, "pluck", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(32), 85, Math.trunc((f0 * 3) / 2), 3800000, "pluck", 1);
          } else if (dec.cueIdx === 5) {
            // 5: chess_move — Staunton rosewood piece-settle knock
            mixWoodKnockInt24(mixL, mixR, 0, 68, 210, 220, 5600000, 1013904242);
          } else if (dec.cueIdx === 6) {
            // 6: chess_capture — Dual-piece wooden clack + heavy board thump
            mixWoodKnockInt24(mixL, mixR, 0, 42, 420, 380, 5200000, 2773480762);
            mixWoodKnockInt24(mixL, mixR, msToS(14), 78, 165, 240, 6000000, 1359893119);
          } else if (dec.cueIdx === 7) {
            // 7: chess_castle — Sequential King + Rook double rosewood knock
            mixWoodKnockInt24(mixL, mixR, 0, 64, 198, 210, 5400000, 1013904242);
            mixWoodKnockInt24(mixL, mixR, msToS(82), 68, 236, 250, 5600000, 2600822924);
          } else if (dec.cueIdx === 8) {
            // 8: chess_check — 3:2 -> 2:1 B20 bronze + FM Rhodes alert bell
            mixWoodKnockInt24(mixL, mixR, 0, 45, 310, 260, 3600000, 1779033703);
            mixHarmonicNoteInt24(mixL, mixR, 0, 140, Math.trunc((f0 * 3) / 2), 4200000, "bell", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(46), 145, f0 * 2, 4600000, "bell", 1);
          } else if (dec.cueIdx === 9) {
            // 9: chess_victory — 4:5:6:8 Grand Piano + FM Rhodes Just-Intonation Checkmate fanfare
            var cBase = dec.tonicTenths;
            mixHarmonicNoteInt24(mixL, mixR, 0, 440, cBase, 3800000, "piano", 0);
            mixHarmonicNoteInt24(mixL, mixR, msToS(55), 410, Math.trunc((cBase * 5) / 4), 3800000, "rhodes", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(110), 370, Math.trunc((cBase * 3) / 2), 4100000, "rhodes", 1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(165), 320, cBase * 2, 4600000, "piano", 0);
          } else if (dec.cueIdx === 10) {
            // 10: chess_defeat — solemn 3:2 -> 6:5 -> 1:1 minor cadence
            var mBase = dec.tonicTenths;
            mixHarmonicNoteInt24(mixL, mixR, 0, 240, Math.trunc((mBase * 3) / 2), 3600000, "rhodes", 1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(95), 260, Math.trunc((mBase * 6) / 5), 3800000, "rhodes", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(190), 225, mBase, 4200000, "piano", 0);
          } else if (dec.cueIdx === 11) {
            // 11: timer_count — crisp 880 Hz woodblock countdown tick
            mixWoodKnockInt24(mixL, mixR, 0, 46, 520, 180, 4600000, 950546653);
            mixHarmonicNoteInt24(mixL, mixR, 0, 48, 8800, 2600000, "pluck", 0);
          } else if (dec.cueIdx === 12) {
            // 12: timer_rest — gentle 5:4 -> 1:1 warm FM Rhodes exhale bell
            mixHarmonicNoteInt24(mixL, mixR, 0, 170, Math.trunc((f0 * 5) / 4), 3800000, "rhodes", 1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(80), 175, f0, 4000000, "rhodes", -1);
          } else if (dec.cueIdx === 13) {
            // 13: timer_complete — uplifting 1:1 -> 5:4 -> 3:2 -> 2:1 Rhodes + bell flourish
            mixHarmonicNoteInt24(mixL, mixR, 0, 360, f0, 3600000, "rhodes", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(75), 340, Math.trunc((f0 * 5) / 4), 3800000, "rhodes", 1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(150), 310, Math.trunc((f0 * 3) / 2), 4000000, "rhodes", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(225), 290, f0 * 2, 4500000, "bell", 1);
          } else if (dec.cueIdx === 14) {
            // 14: level_up — Pell (1,1) -> (3,2) -> (7,5) -> (17,12) ascending shimmer
            mixHarmonicNoteInt24(mixL, mixR, 0, 180, f0, 3500000, "pluck", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(55), 180, Math.trunc((f0 * 7) / 5), 3700000, "pluck", 1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(110), 180, Math.trunc((f0 * 3) / 2), 3900000, "bell", -1);
            mixHarmonicNoteInt24(mixL, mixR, msToS(165), 190, f0 * 2, 4300000, "bell", 1);
          } else {
            // 15: coin_pin — 7:4 Keystone B20 harmonic bell ping
            mixHarmonicNoteInt24(mixL, mixR, 0, 185, Math.trunc((f0 * 7) / 4), 4400000, "bell", 0);
          }

          var pk = limitStereoInt24(mixL, mixR, dec.gainBps);
          var built = {
            code11: code11,
            cueId: dec.cueId,
            title: dec.title,
            sampleRate: SAMPLE_RATE,
            pcmL: mixL,
            pcmR: mixR,
            peak: pk
          };
          if (cueCacheKeys.length >= 32) {
            var oldK = cueCacheKeys.shift();
            delete cueCache[oldK];
          }
          cueCacheKeys.push(code11);
          cueCache[code11] = built;
          return built;
        }

        function playCue(cueOrSpec, optOverrides) {
          var pcmPort = ports.optional("host.pcm_int24");
          var rendered = renderCueInt24(cueOrSpec, optOverrides);
          if (!pcmPort || !pcmPort.ops || typeof pcmPort.ops.playInt24 !== "function") {
            return { played: false, cueId: rendered.cueId, peak: rendered.peak };
          }
          var ok = pcmPort.ops.playInt24(rendered.pcmL, rendered.pcmR, SAMPLE_RATE);
          return { played: Boolean(ok), cueId: rendered.cueId, peak: rendered.peak, code11: rendered.code11 };
        }

        function stopAll() {
          var pcmPort = ports.optional("host.pcm_int24");
          if (pcmPort && pcmPort.ops && typeof pcmPort.ops.stopAll === "function") {
            return pcmPort.ops.stopAll();
          }
          return false;
        }

        return {
          encode: encodeSfx11,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeSfx11(codeOrHex);
          },
          ops: {
            SAMPLE_RATE: SAMPLE_RATE,
            INT24_MAX: INT24_MAX,
            CUE_LIBRARY_16: CUE_LIBRARY_16,
            TONIC_TENTHS_8: TONIC_TENTHS_8,
            GAIN_BPS_8: GAIN_BPS_8,
            encodeSfx11: encodeSfx11,
            decodeSfx11: decodeSfx11,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            mixHarmonicNoteInt24: mixHarmonicNoteInt24,
            mixWoodKnockInt24: mixWoodKnockInt24,
            limitStereoInt24: limitStereoInt24,
            renderCueInt24: renderCueInt24,
            playCue: playCue,
            stopAll: stopAll
          },
          verify: function () {
            // 1. Exhaustive 1,024-state bijection check (16 cues x 8 tonics x 8 gains)
            var total = 0;
            for (var c = 0; c < 16; c++) {
              for (var t = 0; t < 8; t++) {
                for (var g = 0; g < 8; g++) {
                  var w = encodeSfx11({ cueIdx: c, tonicIdx: t, gainIdx: g });
                  var d = decodeSfx11(w);
                  if (d.cueIdx !== c || d.tonicIdx !== t || d.gainIdx !== g) return false;
                  total++;
                }
              }
            }
            if (total !== 1024) return false;

            // 2. Exhaustive 32/32 single-bit SX1 Chiral16 patch self-healing check
            var sxHex = packPatchHex({ cueId: "chess_victory", tonicIdx: 2, gainIdx: 5 });
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) raw[bi] = parseInt(sxHex.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw);
              mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var bad = "SX1";
              for (var h = 0; h < 4; h++) bad += mut[h].toString(16).toUpperCase().padStart(2, "0");
              var healed = unpackAndHealPatchHex(bad);
              if (healed.healedBit !== bit || healed.hex !== sxHex) return false;
            }

            // 3. Render all 16 cues and verify 0 clipping, click-free sample-0 onset, and non-zero energy
            for (var k = 0; k < 16; k++) {
              var ren = renderCueInt24({ cueIdx: k, tonicIdx: 2, gainIdx: 5 });
              if (!ren.pcmL.length || ren.pcmL[0] !== 0 || ren.peak <= 500000 || ren.peak >= INT24_MAX) return false;
            }
            return true;
          }
        };
      }
    }, install_audio_sfx);

    // ---- 2. Brick Registration: dqf.ambient_loop (Zero-Storage Just-Intonation Background Music Cartridge) ----
    var MOOD_LIBRARY_4 = [
      {
        idx: 0,
        id: "calm_focus",
        title: "Calm Focus (Rhodes I-vi-IV-V)",
        timbre: "rhodes",
        chords: [[1, 1, 5, 4, 3, 2], [5, 6, 1, 1, 5, 4], [4, 3, 5, 3, 2, 1], [3, 2, 15, 8, 9, 4]]
      },
      {
        idx: 1,
        id: "zen_garden",
        title: "Zen Garden (L01 Pentatonic Pluck)",
        timbre: "pluck",
        chords: [[1, 1, 9, 8, 3, 2], [5, 4, 3, 2, 5, 3], [4, 3, 3, 2, 2, 1], [3, 2, 5, 3, 9, 4]]
      },
      {
        idx: 2,
        id: "tactical_pulse",
        title: "Tactical Pulse (Chess / Solver i-bVI-bIII-bVII)",
        timbre: "rhodes",
        chords: [[1, 1, 6, 5, 3, 2], [4, 5, 1, 1, 6, 5], [6, 5, 3, 2, 9, 5], [9, 10, 9, 8, 27, 20]]
      },
      {
        idx: 3,
        id: "orbital_drift",
        title: "Orbital Drift (Septimal 7:4 Keystone Bell)",
        timbre: "bell",
        chords: [[1, 1, 7, 6, 3, 2], [4, 3, 3, 2, 7, 4], [3, 2, 7, 4, 9, 4], [7, 6, 7, 5, 7, 4]]
      }
    ];
    var LOOP_STEP_MS_4 = [340, 280, 230, 190];
    var LOOP_TONICS_4 = [1980, 2200, 2640, 2970];

    var ambientBrick = DQF.defineBrick({
      id: "dqf.ambient_loop",
      requires: ["dqf.sfx_cartridge"],
      optional: ["host.pcm_int24"],
      legacyAlias: "ambient",
      doc: {
        summary: "Bijective 7-bit (128-state) zero-storage generative Just-Intonation background music loop cartridge for games, timers & studios.",
        in: "{ moodId (or moodIdx 0..3), tempoIdx: 0..3, tonicIdx: 0..3, pulseOn: bool } or 8-bit code (256..383)",
        out: "Seamless zero-crossing 4-bar 48 kHz stereo int24 ambient loop & repeatable timer/AudioBuffer transport",
        guards: [
          "Ensure loop boundaries cross fade to 0 at sample 0 and n-1 and clear active loop timers inside cartridge destroy/teardown."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        var sfxOps = ports["dqf.sfx_cartridge"].ops;
        var loopTimer = null;
        var loopActive = false;

        function resolveMoodIdx(idOrIdx) {
          if (typeof idOrIdx === "number") return clampInt(idOrIdx, 0, 3);
          var s = String(idOrIdx || "calm_focus").trim().toLowerCase();
          for (var i = 0; i < MOOD_LIBRARY_4.length; i++) {
            if (MOOD_LIBRARY_4[i].id === s) return i;
          }
          return 0;
        }

        function encodeAmbient8(specIn) {
          var s = (typeof specIn === "string" || typeof specIn === "number")
            ? { moodId: specIn }
            : (specIn || {});
          var mIdx = s.moodIdx !== undefined ? clampInt(s.moodIdx, 0, 3) : resolveMoodIdx(s.moodId);
          var tpIdx = clampInt(s.tempoIdx !== undefined ? s.tempoIdx : 1, 0, 3);
          var tnIdx = clampInt(s.tonicIdx !== undefined ? s.tonicIdx : 2, 0, 3);
          var pulse = s.pulseOn ? 1 : 0;
          return cleanZero(256 | mIdx | (tpIdx << 2) | (tnIdx << 4) | (pulse << 6));
        }

        function decodeAmbient8(codeIn) {
          var w = Math.trunc(codeIn || 0);
          if (w < 256 || w >= 384) {
            throw new RangeError("dqf.ambient_loop: invalid 8-bit descriptor " + w);
          }
          var mIdx = w & 3;
          var tpIdx = (w >>> 2) & 3;
          var tnIdx = (w >>> 4) & 3;
          var pulse = ((w >>> 6) & 1) === 1;
          return {
            moodIdx: mIdx,
            moodId: MOOD_LIBRARY_4[mIdx].id,
            title: MOOD_LIBRARY_4[mIdx].title,
            tempoIdx: tpIdx,
            stepMs: LOOP_STEP_MS_4[tpIdx],
            tonicIdx: tnIdx,
            tonicTenths: LOOP_TONICS_4[tnIdx],
            pulseOn: pulse
          };
        }

        function renderLoopInt24(moodOrSpec, optBars) {
          var code8 = (typeof moodOrSpec === "number" && moodOrSpec >= 256 && moodOrSpec < 384)
            ? Math.trunc(moodOrSpec)
            : encodeAmbient8(moodOrSpec);
          var dec = decodeAmbient8(code8);
          var mood = MOOD_LIBRARY_4[dec.moodIdx];
          var bars = clampInt(optBars || 4, 1, 8);
          var stepsPerBar = 4;
          var totalSteps = bars * stepsPerBar;
          var durMs = totalSteps * dec.stepMs;
          var totalSamples = Math.trunc((SAMPLE_RATE * durMs) / 1000);
          var stepSamples = Math.trunc((SAMPLE_RATE * dec.stepMs) / 1000);
          var mixL = new Int32Array(totalSamples);
          var mixR = new Int32Array(totalSamples);

          for (var b = 0; b < bars; b++) {
            var ch = mood.chords[b & 3];
            var barStart = b * stepsPerBar * stepSamples;
            var fRoot = Math.trunc((dec.tonicTenths * ch[0]) / ch[1]);
            var fThird = Math.trunc((dec.tonicTenths * ch[2]) / ch[3]);
            var fFifth = Math.trunc((dec.tonicTenths * ch[4]) / ch[5]);

            // Warm sustained chord root + stereo-spread arpeggio droplets
            sfxOps.mixHarmonicNoteInt24(mixL, mixR, barStart, dec.stepMs * 4, fRoot, 2400000, mood.timbre, 0);
            sfxOps.mixHarmonicNoteInt24(mixL, mixR, barStart + stepSamples, dec.stepMs * 3, fThird, 2100000, mood.timbre, -1);
            sfxOps.mixHarmonicNoteInt24(mixL, mixR, barStart + stepSamples * 2, dec.stepMs * 2, fFifth, 2200000, mood.timbre, 1);
            sfxOps.mixHarmonicNoteInt24(mixL, mixR, barStart + stepSamples * 3, dec.stepMs, fThird * 2, 1700000, mood.timbre, 0);

            if (dec.pulseOn || dec.moodIdx === 2) {
              sfxOps.mixWoodKnockInt24(mixL, mixR, barStart, 38, 170, 140, 2100000, 1513922103 + b * 73);
              sfxOps.mixWoodKnockInt24(mixL, mixR, barStart + stepSamples * 2, 28, 380, 170, 1500000, 2654435769 + b * 37);
            }
          }

          // Smooth 192-sample zero-crossing head/tail taper so consecutive loop passes never click
          var fadeN = Math.min(192, Math.trunc(totalSamples / 8));
          for (var f = 0; f < fadeN; f++) {
            var w10 = Math.trunc((f * 1024) / fadeN);
            mixL[f] = (mixL[f] * w10) >> 10;
            mixR[f] = (mixR[f] * w10) >> 10;
            var eIdx = totalSamples - 1 - f;
            mixL[eIdx] = (mixL[eIdx] * w10) >> 10;
            mixR[eIdx] = (mixR[eIdx] * w10) >> 10;
          }

          var pk = sfxOps.limitStereoInt24(mixL, mixR, 5800);
          return {
            code8: code8,
            moodId: dec.moodId,
            title: dec.title,
            durMs: durMs,
            sampleRate: SAMPLE_RATE,
            pcmL: mixL,
            pcmR: mixR,
            peak: pk
          };
        }

        function stopLoop() {
          loopActive = false;
          if (loopTimer !== null) {
            clearTimeout(loopTimer);
            loopTimer = null;
          }
          var pcmPort = ports.optional("host.pcm_int24");
          if (pcmPort && pcmPort.ops && typeof pcmPort.ops.stopAll === "function") {
            pcmPort.ops.stopAll();
          }
          return true;
        }

        function playLoop(moodOrSpec, optRepeat) {
          stopLoop();
          var pcmPort = ports.optional("host.pcm_int24");
          var clip = renderLoopInt24(moodOrSpec, 4);
          if (!pcmPort || !pcmPort.ops || typeof pcmPort.ops.playInt24 !== "function") {
            return { playing: false, moodId: clip.moodId, durMs: clip.durMs };
          }
          loopActive = Boolean(optRepeat);
          function schedulePass() {
            pcmPort.ops.playInt24(clip.pcmL, clip.pcmR, SAMPLE_RATE, function () {
              if (!loopActive) return;
              loopTimer = setTimeout(function () {
                if (loopActive) schedulePass();
              }, Math.max(100, clip.durMs - 24));
            });
          }
          schedulePass();
          return { playing: true, moodId: clip.moodId, title: clip.title, durMs: clip.durMs, repeat: loopActive };
        }

        return {
          encode: encodeAmbient8,
          decode: decodeAmbient8,
          ops: {
            MOOD_LIBRARY_4: MOOD_LIBRARY_4,
            encodeAmbient8: encodeAmbient8,
            decodeAmbient8: decodeAmbient8,
            renderLoopInt24: renderLoopInt24,
            playLoop: playLoop,
            stopLoop: stopLoop,
            isPlaying: function () { return loopActive; }
          },
          verify: function () {
            var count = 0;
            for (var m = 0; m < 4; m++) {
              for (var tp = 0; tp < 4; tp++) {
                for (var tn = 0; tn < 4; tn++) {
                  for (var p = 0; p < 2; p++) {
                    var c = encodeAmbient8({ moodIdx: m, tempoIdx: tp, tonicIdx: tn, pulseOn: p === 1 });
                    var d = decodeAmbient8(c);
                    if (d.moodIdx !== m || d.tempoIdx !== tp || d.tonicIdx !== tn || d.pulseOn !== (p === 1)) return false;
                    count++;
                  }
                }
              }
            }
            if (count !== 128) return false;
            var lp = renderLoopInt24({ moodId: "tactical_pulse", tempoIdx: 2, pulseOn: true }, 2);
            if (!lp.pcmL.length || lp.pcmL[0] !== 0 || lp.pcmL[lp.pcmL.length - 1] !== 0) return false;
            if (lp.peak <= 500000 || lp.peak >= INT24_MAX) return false;
            return true;
          }
        };
      }
    }, install_audio_sfx);

    return {
      sfx: sfxBrick,
      ambient: ambientBrick
    };
  }

  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_audio_sfx);
  }
  if (root && root.DQF) {
    root.DQF.install_audio_sfx = install_audio_sfx;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_audio_sfx: install_audio_sfx };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
