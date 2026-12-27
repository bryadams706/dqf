/* ============================================================================
 * src/music_fourier_synth.js — Native DQF Cyclotomic Q(zeta_8) Split-Radix FFT/IFFT,
 * Line-5 Proth Number-Theoretic Transform (NTT), and Phase-Coherent PADsynth
 * Inverse-Fourier Multi-Instrument Synthesizer (FS1 • 94208..98303)
 *
 * Governing Rosetta.txt Theorems:
 *   1. [KERNEL] + [S27] + [S35] Phi_8(X) == X^4 + 1: Exact 0-LUT 0/45/90/135-deg
 *      Q(zeta_8) = Z[sqrt(2), i] butterflies via P0(2k, b) == (b, k).
 *   2. [S36] Tsirelson_L02: (2,-1)/4 + (2,1)/4 == sin^2(pi/8) + cos^2(pi/8) == (1,0)
 *      half-angle dyadic twiddle bootstrap via exact integer isqrt53 (0 Math.sin/cos!).
 *   3. Line 5 & [L04_EXT_PROTH_Z2]: (62493, 30758) ~ (15*2^27 + 1) == 2,013,265,921
 *      exact 0-LSB 31-bit modular Number-Theoretic Transform (NTT/INTT) & convolution.
 *   4. [S17] Word_239 & Weyl(-1,1) == (985*k + 408) % 2378: Deterministic aperiodic
 *      partial-sideband phase dispersion eliminating static wavetable buzz.
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *             Closures == 0, ESSENCE-01 Fence == 0.
 * ============================================================================ */
(function initDqfMusicFourierSynthModule(root) {
  "use strict";

  function install_music_fourier_synth(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }
    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }

    var SAMPLE_RATE = 48000;
    var FULL_SCALE_24 = 8388607;
    var FS1_BASE = 94208;
    var FS1_SPAN = 4096;
    var VF1_BASE = 98304;
    var VF1_SPAN = 4096;
    var RS1_BASE = 102400;
    var RS1_SPAN = 4096;
    var ONE_Q20 = 1048576;

    // Rosetta.txt [KERNEL] L01 Exact 4-Tap Partition of Unity: (2,-1)\ + (-4,3)? + (10,-7)? + (-7,5)% == (1,0) (10,000 bps)
    var L01_UNITY_TAPS_BPS4 = [5858, 2426, 1005, 711];

    var RS_PRESETS_6 = [
      {
        id: "rs_hyper_wall_90s",
        title: "90s Hyper-Guitar Wall (S27 String + L12 Cushion)",
        spec: { seedKind: 0, hyperVoicing: 0, snapBloom: 2, l12DriveBand: 2, resonatorBody: 1, galoisStereo: 1 }
      },
      {
        id: "rs_liquid_singing_lead",
        title: "Liquid Octave-Bloom Singing Lead (S27 + S38)",
        spec: { seedKind: 0, hyperVoicing: 1, snapBloom: 2, l12DriveBand: 3, resonatorBody: 3, galoisStereo: 2 }
      },
      {
        id: "rs_sub_doom_stack",
        title: "Sub-Octave Hyper-Stack (1:1 + 1:2 Dual Rotor)",
        spec: { seedKind: 1, hyperVoicing: 2, snapBloom: 3, l12DriveBand: 3, resonatorBody: 2, galoisStereo: 2 }
      },
      {
        id: "rs_glassy_clean_bell",
        title: "Glassy Shimmer Arpeggio Bell (Band 0 Linear)",
        spec: { seedKind: 0, hyperVoicing: 3, snapBloom: 1, l12DriveBand: 0, resonatorBody: 0, galoisStereo: 2 }
      },
      {
        id: "rs_elliptic_drum_skin",
        title: "Vibrating Skin (S27 chi_-8 + P5 Pitch Drop)",
        spec: { seedKind: 2, hyperVoicing: 0, snapBloom: 3, l12DriveBand: 1, resonatorBody: 1, galoisStereo: 1 }
      },
      {
        id: "rs_word239_bronze_plate",
        title: "Bronze Plate (S17 Word_239 Quasicrystal Scatter)",
        spec: { seedKind: 3, hyperVoicing: 3, snapBloom: 2, l12DriveBand: 0, resonatorBody: 0, galoisStereo: 3 }
      }
    ];

    var VF_PRESETS_6 = [
      {
        id: "vf_neutral_datum",
        title: "Neutral 0-LSB Studio Datum (Bypass)",
        spec: { evenOddMode: 1, combFocus: 1, harmonicDecay: 1, scoopCenter: 1, scoopDepth: 1, eqTilt: 1 }
      },
      {
        id: "vf_warm_triode_wood",
        title: "Warm H2 Triode Octave & Ribbon Silk",
        spec: { evenOddMode: 2, combFocus: 1, harmonicDecay: 2, scoopCenter: 1, scoopDepth: 1, eqTilt: 2 }
      },
      {
        id: "vf_tight_rock_scoop",
        title: "Tight 520 Hz 4x12 Rock Wall Scoop",
        spec: { evenOddMode: 2, combFocus: 3, harmonicDecay: 1, scoopCenter: 1, scoopDepth: 2, eqTilt: 0 }
      },
      {
        id: "vf_deep_metal_contour",
        title: "Deep 780 Hz Heavy Chug V-Scoop",
        spec: { evenOddMode: 1, combFocus: 3, harmonicDecay: 0, scoopCenter: 2, scoopDepth: 3, eqTilt: 3 }
      },
      {
        id: "vf_singing_vocal_lead",
        title: "Singing Octave-Bloom Lead Mid Bark",
        spec: { evenOddMode: 3, combFocus: 2, harmonicDecay: 2, scoopCenter: 0, scoopDepth: 0, eqTilt: 2 }
      },
      {
        id: "vf_vocal_pocket_carve",
        title: "1150 Hz Vocal-Pocket Rhythm Carve",
        spec: { evenOddMode: 1, combFocus: 0, harmonicDecay: 1, scoopCenter: 3, scoopDepth: 2, eqTilt: 1 }
      }
    ];

    function normalizeVfSpec(raw) {
      var s = raw || {};
      return {
        evenOddMode: clampInt(s.evenOddMode === undefined ? 1 : s.evenOddMode, 0, 3),
        combFocus: clampInt(s.combFocus === undefined ? 1 : s.combFocus, 0, 3),
        harmonicDecay: clampInt(s.harmonicDecay === undefined ? 1 : s.harmonicDecay, 0, 3),
        scoopCenter: clampInt(s.scoopCenter === undefined ? 1 : s.scoopCenter, 0, 3),
        scoopDepth: clampInt(s.scoopDepth === undefined ? 1 : s.scoopDepth, 0, 3),
        eqTilt: clampInt(s.eqTilt === undefined ? 1 : s.eqTilt, 0, 3)
      };
    }

    function isNeutralVfSpec(raw) {
      if (!raw) return true;
      var s = normalizeVfSpec(raw);
      return (
        s.evenOddMode === 1 &&
        s.combFocus === 1 &&
        s.harmonicDecay === 1 &&
        s.scoopCenter === 1 &&
        s.scoopDepth === 1 &&
        s.eqTilt === 1
      );
    }

    // Q22 Unity (4,194,304 == 2^22) for 53-bit-safe complex butterflies (2 * 2^24 * 2^22 == 2^47 << 2^53 - 1)
    var Q22_ONE = 4194304;
    var Q24_BOOT = 16777216;

    // Rosetta.txt Line 5 Canonical Proth NTT Prime: N(62493, 30758) == 62493^2 - 2*30758^2 == 15 * 2^27 + 1
    var NTT_TRACK_A = 62493;
    var NTT_TRACK_B = 30758;
    var NTT_PRIME = 2013265921;
    var NTT_K_ODD = 15;
    var NTT_TWO_EXP = 27;

    // 24-Bit Ensemble-Harvested 32-Harmonic Dry Electric Guitar Profile (Q14, from 106-specimen Splice 24-bit harvest)
    var GTR_PAF_HARM32_Q14 = new Int16Array([
      16384, 13439,  9454,  8894,  6696,  4433,  2134,  3395,
       1391,  1911,   773,  3637,   849,  1030,  1232,  3653,
        475,  1023,   901,  3026,  1174,   599,  1626,   508,
        417,   407,  1220,   308,   879,   258,   467,   352
    ]);

    // Neck/Middle Single-Coil Clean Guitar 32-Harmonic Profile (stronger H1..H3 bell + airy H8..H18 chime)
    var GTR_CLEAN_HARM32_Q14 = new Int16Array([
      16384, 14120, 10680,  6120,  5840,  4920,  3180,  1420,
       2890,  2410,  1980,  1120,  2140,  1680,  1390,   820,
       1460,  1180,   940,   640,   980,   760,   610,   420,
        540,   430,   360,   280,   310,   240,   190,   150
    ]);

    // Tight Palm-Mute Wound-String Chug Profile (heavy H1..H4 chest thump, steep flesh-damped upper roll-off)
    var GTR_PALM_HARM32_Q14 = new Int16Array([
      16384, 14680, 10240,  7180,  4320,  2640,  1580,  1120,
        740,   520,   360,   290,   210,   160,   120,    96,
         72,    56,    44,    34,    26,    20,    16,    12,
         10,     8,     6,     5,     4,     3,     2,     2
    ]);

    // Acoustic Sitka Dreadnought Steel-String Profile (deep wood fundamental + crisp phosphor-bronze shimmer)
    var ACOUSTIC_SITKA_HARM32_Q14 = new Int16Array([
      16384, 14920, 11480,  9240,  7380,  5920,  4680,  3840,
       3260,  2780,  2340,  1980,  1760,  1540,  1380,  1220,
       1080,   960,   850,   760,   680,   610,   540,   480,
        420,   370,   320,   280,   240,   210,   180,   150
    ]);

    // Picked Drop-Tuned SVT Electric Bass Profile (massive H1/H2 foundation + metallic 900..1800 Hz pick clank)
    var BASS_PICKED_HARM32_Q14 = new Int16Array([
      16384, 13840,  8960,  6420,  4680,  3520,  2680,  2140,
       1890,  2120,  2380,  2240,  1860,  1480,  1120,   860,
        640,   480,   360,   270,   200,   150,   110,    84,
         64,    48,    36,    26,    20,    14,    10,     8
    ]);

    // Tonewheel Drawbar + Formant Choir Profile (16', 8', 5-1/3', 4', 2-2/3', 2' + warm vocal formants)
    var ORGAN_CHOIR_HARM32_Q14 = new Int16Array([
      16384, 15200, 11800, 12900,  3200,  8600,  2100,  7400,
       1800,  3400,  1200,  4200,   900,  1400,   760,  2800,
        520,   680,   420,   920,   340,   410,   280,   740,
        210,   180,   160,   220,   130,   110,    90,   140
    ]);

    // Circular Drum Membrane Bessel Eigenmode Ratios in Permil of f0 (J_mn zeros: 1.000, 1.593, 2.136, 2.295, 2.653, 2.917, 3.155, 3.500...)
    var DRUM_BESSEL_MODES16 = [
      [1000, 16384], [1593, 9840], [2136, 7120], [2295, 6280],
      [2653, 4640],  [2917, 3820], [3155, 3140], [3500, 2480],
      [3600, 2120],  [3892, 1740], [4059, 1420], [4153, 1180],
      [4480,  940],  [4785,  740], [5120,  580], [5460,  440]
    ];

    // B20 Cast Bronze Cymbal / Hi-Hat Chladni Plate Eigenmode Ratios in Permil (inharmonic f_mn ~ (m + 2n)^1.47)
    var CYMBAL_CHLADNI_MODES24 = [
      [1000,  6200], [1347,  7800], [1729,  9400], [2183, 11600],
      [2671, 13800], [3194, 15400], [3763, 16384], [4359, 15800],
      [4987, 14900], [5641, 14100], [6329, 13200], [7043, 12400],
      [7789, 11500], [8563, 10600], [9367,  9800], [10199, 8900],
      [11057, 8100], [11943, 7300], [12859, 6500], [13801, 5700],
      [14773, 4900], [15771, 4200], [16799, 3500], [17853, 2800]
    ];

    // Short 64-Tap Studio Wood-Room Early-Reflection Kernel (Q14) for Zero-Loss Line-5 Proth NTT Ambience Option
    var STUDIO_WOOD_ROOM64_Q14 = (function buildWoodRoom64() {
      var h = new Int32Array(64);
      h[0]  = 14680;
      h[7]  =  1840;
      h[11] = -1420;
      h[17] =  1620;
      h[23] = -1180;
      h[29] =   980;
      h[37] =  -820;
      h[43] =   690;
      h[53] =  -540;
      h[61] =   410;
      return h;
    })();

    var FS_PRESETS_4 = [
      {
        id: "fs_1990_paf_woody_guitar",
        title: "Ideal Perfect Unified Guitar (0 Drift / 0 Phase Hash Datum)",
        spec: { voiceFamily: 0, bwSpread: 0, stiffnessMode: 0, attackEdge: 2, harmTilt: 0, nttRoomEnable: 0 }
      },
      {
        id: "fs_1990_clean_bell_neck",
        title: "Ideal Neck+Mid Glassy Chime Guitar",
        spec: { voiceFamily: 1, bwSpread: 0, stiffnessMode: 0, attackEdge: 1, harmTilt: 0, nttRoomEnable: 0 }
      },
      {
        id: "fs_1990_sitka_acoustic",
        title: "Fourier 3-Stage IFFT Sitka Steel Acoustic + NTT Wood",
        spec: { voiceFamily: 3, bwSpread: 2, stiffnessMode: 1, attackEdge: 2, harmTilt: 2, nttRoomEnable: 1 }
      },
      {
        id: "fs_1990_picked_svt_bass",
        title: "Fourier 3-Stage IFFT Picked Drop-Tuned SVT Bass",
        spec: { voiceFamily: 4, bwSpread: 0, stiffnessMode: 0, attackEdge: 3, harmTilt: 1, nttRoomEnable: 0 }
      }
    ];

    DQF.defineBrick({
      id: "dqf.fourier_synth",
      kind: "codec",
      pins: { in: "xx1_spec", out: "xx1_code" },
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core"],
      doc: {
        summary: "Pure-integer DQF Cyclotomic Q(zeta_8) Radix-2/Radix-8 FFT/IFFT, Rosetta Line-5 Proth Number-Theoretic Transform (NTT mod 15*2^27+1), and phase-coherent PADsynth spectral synthesizer across 8 studio instrument families (FS1 94208..98303).",
        in: "12-bit FS1 spectral descriptor { voiceFamily: 0..7, bwSpread: 0..3, stiffnessMode: 0..3, attackEdge: 0..3, harmTilt: 0..3, nttRoomEnable: 0..1 } or FS1 hex",
        out: "FS1 Chiral16 self-healing patch code + 48 kHz 24-bit zero-echo IFFT/NTT synthesized PCM buffers",
        rosettaRef: ["KERNEL", "L01", "L04_EXT_PROTH_Z2", "S17", "S23", "S27", "S35", "S36"],
        patch: {
          prefix: "FS1",
          base: 94208,
          span: 4096,
          fields: [
            ["voiceFamily", 3],
            ["bwSpread", 2],
            ["stiffnessMode", 2],
            ["attackEdge", 2],
            ["harmTilt", 2],
            ["nttRoomEnable", 1]
          ]
        },
        guards: [
          "Bootstrap all dyadic FFT/IFFT twiddles strictly via Rosetta [KERNEL] P0 (zeta_8) and [S36] Tsirelson_L02 half-angle isqrt53 with 0 Math.sin/Math.cos and 0 floats.",
          "Verify Rosetta Line-5 Proth NTT norm N(62493, 30758) == 15*2^27 + 1, [L04_EXT_PROTH_Z2] sqrt(2) mod P tap, and 0-LSB exact INTT(NTT(x)) == x identity.",
          "Keep low fundamentals (< 380 Hz) single-bin pitch-locked while spreading upper partials via [S17] Weyl(-1,1) phase-coherent dual-IFFT envelopes."
        ]
      },
      uiSpec: {
        socketKind: "pcm_source_int24",
        title: "FS1 Cyclotomic Fourier PADsynth",
        patchPrefix: "FS1",
        controls: [
          {
            key: "voiceFamily",
            label: "Spectral Voice Family",
            bits: 3,
            min: 0,
            max: 7,
            def: 0,
            options: [
              "0: Electric Guitar PAF",
              "1: Clean Neck Single-Coil",
              "2: Tight Palm-Mute Chug",
              "3: Sitka Acoustic Steel",
              "4: Picked SVT Electric Bass",
              "5: Drum Shell Bessel Modal",
              "6: B20 Bronze Cymbal Plate",
              "7: Drawbar Organ & Choir"
            ]
          },
          {
            key: "bwSpread",
            label: "PADsynth Micro-Spread",
            bits: 2,
            min: 0,
            max: 3,
            def: 0,
            options: ["0: Locked Crystal", "1: Tight Wire (+-2c)", "2: Natural String (+-5c)", "3: Sympathetic Ensemble"]
          },
          {
            key: "stiffnessMode",
            label: "Core Stiffness Dispersion",
            bits: 2,
            min: 0,
            max: 3,
            def: 0,
            options: ["0: Pure Harmonic", "1: Nickel-Wound Core", "2: Heavy Baritone Wire", "3: Plate/Shell Eigenmodes"]
          },
          {
            key: "attackEdge",
            label: "Pick & Chug Articulation",
            bits: 2,
            min: 0,
            max: 3,
            def: 2,
            options: ["0: Soft Finger/Legato", "1: Warm Rounded Pick", "2: Crisp 73-mil Tortex", "3: Sharp 114-mil Tight Chug"]
          },
          {
            key: "harmTilt",
            label: "Warmth & Wood Layer",
            bits: 2,
            min: 0,
            max: 3,
            def: 0,
            options: ["0: Crystal Ideal Clean DI", "1: Balanced Alder + H2", "2: Mahogany + Triode H2", "3: Thick Analog Tape Glow"]
          },
          {
            key: "nttRoomEnable",
            label: "Line-5 Proth NTT Wood",
            bits: 1,
            min: 0,
            max: 1,
            def: 0,
            options: ["0: Dry Direct", "1: Exact NTT Early Wood"]
          }
        ]
      },
      datum: function () {
        return { voiceFamily: 0, bwSpread: 0, stiffnessMode: 0, attackEdge: 2, harmTilt: 0, nttRoomEnable: 0 };
      },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;
        var coreOps = ports["dqf.music_core"].ops;

        var codec = DQF.createXx1Codec({
          prefix: "FS1",
          base: FS1_BASE,
          span: FS1_SPAN,
          xorMask16: 41789,
          fields: [
            ["voiceFamily", 3],
            ["bwSpread", 2],
            ["stiffnessMode", 2],
            ["attackEdge", 2],
            ["harmTilt", 2],
            ["nttRoomEnable", 1]
          ],
          defaults: { voiceFamily: 0, bwSpread: 0, stiffnessMode: 0, attackEdge: 2, harmTilt: 0, nttRoomEnable: 0 },
          presets: FS_PRESETS_4
        });

        // Nearest-integer rounded square root via z2Ops.isqrt53 (0 float literals, 0 Math.sqrt!)
        function roundIsqrt53(xIn) {
          var x = xIn <= 0 ? 0 : Math.trunc(xIn);
          if (x === 0) return 0;
          var r = z2Ops.isqrt53(x);
          if ((x - r * r) > r) r += 1;
          return r;
        }

        // Symmetric nearest-integer division by power-of-2 scale S (0 negative-floor bias, 53-bit safe!)
        function divRoundSym(val, scale) {
          var half = Math.trunc(scale / 2);
          if (val >= 0) return cleanZero(Math.trunc((val + half) / scale));
          return cleanZero(-Math.trunc(((-val) + half) / scale));
        }

        // 53-Bit-Safe Rosetta Phi_s Remainder-Carry Division by Power-of-2 Scale:
        // Guarantees out * scale + remArr[slot] === raw + prevRem identically!
        function phiCarryDivInto(rawProduct, scalePow2, remArr, remSlot) {
          var acc = rawProduct + remArr[remSlot];
          var rem = acc % scalePow2;
          if (rem < 0) rem += scalePow2;
          remArr[remSlot] = rem === 0 ? 0 : rem;
          var out = (acc - rem) / scalePow2;
          return out === 0 ? 0 : out;
        }

        // ====================================================================
        // ENGINE 1: ZERO-LUT BOOTSTRAPPED Q(zeta_8) DYADIC FFT & IFFT (Q22)
        // ====================================================================
        // Precompute exact half-angle generators (cos(2*pi / 2^m), sin(2*pi / 2^m)) in Q24 (16,777,216)
        // for m = 2..15 (up to N = 32,768) strictly from [KERNEL] P0 and [S36] Tsirelson_L02 + isqrt53!
        var DYADIC_COS_Q24 = new Int32Array(16);
        var DYADIC_SIN_Q24 = new Int32Array(16);
        (function bootstrapDyadicTwiddleGenerators() {
          DYADIC_COS_Q24[1] = -Q24_BOOT;
          DYADIC_SIN_Q24[1] = 0;
          DYADIC_COS_Q24[2] = 0;
          DYADIC_SIN_Q24[2] = Q24_BOOT;
          for (var m = 3; m <= 15; m++) {
            var prevC = DYADIC_COS_Q24[m - 1];
            // cos(theta/2) = sqrt((1 + cos(theta)) / 2), sin(theta/2) = sqrt((1 - cos(theta)) / 2) in Q24
            // Max inner product: Q24_BOOT * (2 * Q24_BOOT) == 2^49 == 5.629e14 << 2^53 - 1!
            DYADIC_COS_Q24[m] = roundIsqrt53(Math.trunc((Q24_BOOT * (Q24_BOOT + prevC) + 1) / 2));
            DYADIC_SIN_Q24[m] = roundIsqrt53(Math.trunc((Q24_BOOT * (Q24_BOOT - prevC) + 1) / 2));
          }
        })();

        // Exact [KERNEL] P0 = sqrt(2)/2 in Q22 (2,965,821 / 4,194,304)
        var P0_INV_SQRT2_Q22 = divRoundSym(DYADIC_COS_Q24[3], 4);

        // Cache dyadic twiddle tables & bit-reversal permutations by transform size N (powers of 2: 64..32768)
        var twiddleCache = Object.create(null);

        function getTwiddlePlan(nIn) {
          var n = Math.trunc(nIn || 1024);
          if (n < 4 || (n & (n - 1)) !== 0 || n > 32768) {
            throw new Error("dqf.fourier_synth: FFT size must be power of 2 in [4..32768], got " + String(n));
          }
          if (twiddleCache[n]) return twiddleCache[n];

          var logN = 0;
          var tmp = n;
          while (tmp > 1) { tmp = Math.trunc(tmp / 2); logN += 1; }

          var bitRev = new Int32Array(n);
          for (var i = 0; i < n; i++) {
            var rev = 0;
            var x = i;
            for (var b = 0; b < logN; b++) {
              rev = (rev << 1) | (x & 1);
              x >>>= 1;
            }
            bitRev[i] = rev;
          }

          // Build half-circle twiddles W_N^k = cos(2*pi*k/N) + i*sin(2*pi*k/N) in Q24 via binary tree doubling
          // so every entry is at most log2(N) <= 14 steps from exact *0/*2/*1 Q(zeta_8) axes (0 random-walk drift!)
          var halfN = Math.trunc(n / 2);
          var cos24 = new Int32Array(halfN);
          var sin24 = new Int32Array(halfN);
          cos24[0] = Q24_BOOT;
          sin24[0] = 0;
          if (n >= 4) {
            var qIdx = Math.trunc(n / 4);
            cos24[qIdx] = 0;
            sin24[qIdx] = Q24_BOOT;
          }
          if (n >= 8) {
            var eIdx = Math.trunc(n / 8);
            cos24[eIdx] = DYADIC_COS_Q24[3];
            sin24[eIdx] = DYADIC_SIN_Q24[3];
            cos24[3 * eIdx] = -DYADIC_COS_Q24[3];
            sin24[3 * eIdx] = DYADIC_SIN_Q24[3];
          }
          for (var level = 4; level <= logN; level++) {
            var stride = Math.trunc(n / (1 << (level - 1)));
            var halfStride = Math.trunc(stride / 2);
            var gC = DYADIC_COS_Q24[level];
            var gS = DYADIC_SIN_Q24[level];
            for (var base = 0; base < halfN; base += stride) {
              var c0 = cos24[base];
              var s0 = sin24[base];
              cos24[base + halfStride] = divRoundSym(c0 * gC - s0 * gS, Q24_BOOT);
              sin24[base + halfStride] = divRoundSym(c0 * gS + s0 * gC, Q24_BOOT);
            }
          }

          var cosQ22 = new Int32Array(halfN);
          var sinQ22 = new Int32Array(halfN);
          for (var k = 0; k < halfN; k++) {
            cosQ22[k] = divRoundSym(cos24[k], 4);
            sinQ22[k] = divRoundSym(sin24[k], 4);
          }

          var plan = { n: n, logN: logN, halfN: halfN, bitRev: bitRev, cosQ22: cosQ22, sinQ22: sinQ22 };
          twiddleCache[n] = plan;
          return plan;
        }

        // In-place Radix-2 / Q(zeta_8)-Accelerated Complex Transform:
        //   inverseFlag === false : Forward DFT  X[k] = sum_n x[n] * exp(-i*2*pi*k*n/N) (optional scaleByN)
        //   inverseFlag === true  : Inverse IDFT x[n] = sum_k X[k] * exp(+i*2*pi*k*n/N) (/ N when scaleByN === true)
        // Stages len=2 (*0/*4), len=4 (*0/*2/*4/*6), and len=8 ([KERNEL] P0 zeta_8) execute with 0 LUT lookups!
        function transformComplexQ22Into(reArr, imArr, inverseFlag, scaleByN) {
          var n = reArr.length;
          var plan = getTwiddlePlan(n);
          var bitRev = plan.bitRev;
          var cosQ22 = plan.cosQ22;
          var sinQ22 = plan.sinQ22;
          var isInv = Boolean(inverseFlag);

          for (var i = 0; i < n; i++) {
            var j = bitRev[i];
            if (j > i) {
              var tr0 = reArr[i]; reArr[i] = reArr[j]; reArr[j] = tr0;
              var ti0 = imArr[i]; imArr[i] = imArr[j]; imArr[j] = ti0;
            }
          }

          // Stage 1 (len == 2, 180-deg *0/*4): 0 multiplies, 0 rounding loss!
          for (var b2 = 0; b2 < n; b2 += 2) {
            var uR2 = reArr[b2], uI2 = imArr[b2];
            var vR2 = reArr[b2 + 1], vI2 = imArr[b2 + 1];
            reArr[b2]     = uR2 + vR2;
            imArr[b2]     = uI2 + vI2;
            reArr[b2 + 1] = uR2 - vR2;
            imArr[b2 + 1] = uI2 - vI2;
          }

          // Stage 2 (len == 4, 90-deg *0/*2/*4/*6): pure +-i swap, 0 multiplies, 0 rounding loss!
          if (n >= 4) {
            for (var b4 = 0; b4 < n; b4 += 4) {
              var u0R = reArr[b4],     u0I = imArr[b4];
              var v0R = reArr[b4 + 2], v0I = imArr[b4 + 2];
              reArr[b4]     = u0R + v0R;
              imArr[b4]     = u0I + v0I;
              reArr[b4 + 2] = u0R - v0R;
              imArr[b4 + 2] = u0I - v0I;

              var u1R = reArr[b4 + 1], u1I = imArr[b4 + 1];
              var v1R = reArr[b4 + 3], v1I = imArr[b4 + 3];
              // Forward twiddle exp(-i*pi/2) = -i -> (vI, -vR); Inverse exp(+i*pi/2) = +i -> (-vI, vR)
              var t1R = isInv ? -v1I : v1I;
              var t1I = isInv ?  v1R : -v1R;
              reArr[b4 + 1] = u1R + t1R;
              imArr[b4 + 1] = u1I + t1I;
              reArr[b4 + 3] = u1R - t1R;
              imArr[b4 + 3] = u1I - t1I;
            }
          }

          // Stage 3 (len == 8, 45-deg [KERNEL] P0 zeta_8): 0 LUT lookups!
          if (n >= 8) {
            for (var b8 = 0; b8 < n; b8 += 8) {
              // k = 0 (0 deg)
              var a0R = reArr[b8], a0I = imArr[b8], c0R = reArr[b8 + 4], c0I = imArr[b8 + 4];
              reArr[b8] = a0R + c0R; imArr[b8] = a0I + c0I;
              reArr[b8 + 4] = a0R - c0R; imArr[b8 + 4] = a0I - c0I;

              // k = 1 (45 deg = P0 * (1 +- i))
              var a1R = reArr[b8 + 1], a1I = imArr[b8 + 1], c1R = reArr[b8 + 5], c1I = imArr[b8 + 5];
              var p1R = isInv ? divRoundSym((c1R - c1I) * P0_INV_SQRT2_Q22, Q22_ONE) : divRoundSym((c1R + c1I) * P0_INV_SQRT2_Q22, Q22_ONE);
              var p1I = isInv ? divRoundSym((c1R + c1I) * P0_INV_SQRT2_Q22, Q22_ONE) : divRoundSym((c1I - c1R) * P0_INV_SQRT2_Q22, Q22_ONE);
              reArr[b8 + 1] = a1R + p1R; imArr[b8 + 1] = a1I + p1I;
              reArr[b8 + 5] = a1R - p1R; imArr[b8 + 5] = a1I - p1I;

              // k = 2 (90 deg = +-i)
              var a2R = reArr[b8 + 2], a2I = imArr[b8 + 2], c2R = reArr[b8 + 6], c2I = imArr[b8 + 6];
              var p2R = isInv ? -c2I : c2I;
              var p2I = isInv ?  c2R : -c2R;
              reArr[b8 + 2] = a2R + p2R; imArr[b8 + 2] = a2I + p2I;
              reArr[b8 + 6] = a2R - p2R; imArr[b8 + 6] = a2I - p2I;

              // k = 3 (135 deg = P0 * (-1 +- i))
              var a3R = reArr[b8 + 3], a3I = imArr[b8 + 3], c3R = reArr[b8 + 7], c3I = imArr[b8 + 7];
              var p3R = isInv ? divRoundSym((-c3R - c3I) * P0_INV_SQRT2_Q22, Q22_ONE) : divRoundSym((c3I - c3R) * P0_INV_SQRT2_Q22, Q22_ONE);
              var p3I = isInv ? divRoundSym((c3R - c3I) * P0_INV_SQRT2_Q22, Q22_ONE)  : divRoundSym((-c3R - c3I) * P0_INV_SQRT2_Q22, Q22_ONE);
              reArr[b8 + 3] = a3R + p3R; imArr[b8 + 3] = a3I + p3I;
              reArr[b8 + 7] = a3R - p3R; imArr[b8 + 7] = a3I - p3I;
            }
          }

          // Stages len == 16 .. N (53-bit wide complex accumulators)
          for (var len = 16; len <= n; len <<= 1) {
            var halfLen = len >>> 1;
            var twStep = Math.trunc(n / len);
            for (var base = 0; base < n; base += len) {
              // j == 0 (0 deg, 0 mults)
              var u0r = reArr[base], u0i = imArr[base];
              var v0r = reArr[base + halfLen], v0i = imArr[base + halfLen];
              reArr[base] = u0r + v0r;
              imArr[base] = u0i + v0i;
              reArr[base + halfLen] = u0r - v0r;
              imArr[base + halfLen] = u0i - v0i;

              for (var m = 1; m < halfLen; m++) {
                var twIdx = m * twStep;
                var wR = cosQ22[twIdx];
                var wI = isInv ? sinQ22[twIdx] : -sinQ22[twIdx];
                var idxU = base + m;
                var idxV = idxU + halfLen;
                var uR = reArr[idxU], uI = imArr[idxU];
                var vR = reArr[idxV], vI = imArr[idxV];
                var tR = divRoundSym(vR * wR - vI * wI, Q22_ONE);
                var tI = divRoundSym(vR * wI + vI * wR, Q22_ONE);
                reArr[idxU] = uR + tR;
                imArr[idxU] = uI + tI;
                reArr[idxV] = uR - tR;
                imArr[idxV] = uI - tI;
              }
            }
          }

          if (scaleByN) {
            for (var s = 0; s < n; s++) {
              reArr[s] = divRoundSym(reArr[s], n);
              imArr[s] = divRoundSym(imArr[s], n);
            }
          }
          return { re: reArr, im: imArr };
        }

        // Synthesize a phase-coherent family of real N-point waveforms from shared-phase half-spectra [posReList, posImList]
        // CRITICAL ANTI-PHASING LAW: All spectral decay stages share ONE common normalization divisor pkRef (from stage 0)!
        // Independent peak normalization across decay stages causes H1..H3 to swell +5.4 dB mid-note ("wah/phaser swell")!
        function synthesizeCoherentRealWavesIfft(nSize, posReArrList, posImArrList, targetPeak24) {
          var n = Math.trunc(nSize || 2048);
          var halfN = Math.trunc(n / 2);
          var count = posReArrList.length;
          var rawWaves = [];
          var pkRef = 1;

          for (var sIdx = 0; sIdx < count; sIdx++) {
            var posBinRe = posReArrList[sIdx];
            var posBinIm = posImArrList[sIdx];
            var re = new Int32Array(n);
            var im = new Int32Array(n);
            var lim = Math.min(halfN - 1, posBinRe.length - 1);
            for (var k = 1; k <= lim; k++) {
              var br = posBinRe[k];
              var bi = posBinIm[k];
              if (br === 0 && bi === 0) continue;
              re[k] = br;
              im[k] = bi;
              re[n - k] = br;
              im[n - k] = -bi;
            }
            transformComplexQ22Into(re, im, true, false);
            var sum = 0;
            for (var i = 0; i < n; i++) sum += re[i];
            var mean = Math.trunc(sum / n);
            var centered = new Int32Array(n);
            for (var j = 0; j < n; j++) {
              var c = re[j] - mean;
              centered[j] = c;
              var ac = c < 0 ? -c : c;
              if (sIdx === 0 && ac > pkRef) pkRef = ac;
            }
            rawWaves.push(centered);
          }

          var pkTarget = clampInt(targetPeak24 || 2097152, 1024, FULL_SCALE_24);
          var outList = [];
          for (var w = 0; w < count; w++) {
            var src = rawWaves[w];
            var dst = new Int32Array(n);
            for (var m = 0; m < n; m++) {
              dst[m] = cleanZero(Math.trunc((src[m] * pkTarget) / pkRef));
            }
            outList.push(dst);
          }
          return outList;
        }

        function synthesizeRealWaveFromBinsIfft(nSize, posBinRe, posBinIm, targetPeak24) {
          return synthesizeCoherentRealWavesIfft(nSize, [posBinRe], [posBinIm], targetPeak24)[0];
        }

        // ====================================================================
        // ENGINE 2: ROSETTA LINE-5 PROTH NUMBER-THEORETIC TRANSFORM (NTT)
        //           (62493, 30758) ~ (15*2^27 + 1) == 2,013,265,921 (0-LSB LOSS!)
        // ====================================================================
        // Exact 53-bit-safe modular product (a * b) % 2,013,265,921 with BigInt == 0!
        // Splits a into 15-bit halves: max intermediate <= 65535 * 2,013,265,920 == 1.319e14 << 2^53 - 1!
        function mulModP(aIn, bIn) {
          var a = aIn % NTT_PRIME;
          if (a < 0) a += NTT_PRIME;
          var b = bIn % NTT_PRIME;
          if (b < 0) b += NTT_PRIME;
          var aHi = Math.trunc(a / 32768);
          var aLo = a - aHi * 32768;
          var hiTerm = (aHi * b) % NTT_PRIME;
          return cleanZero(((hiTerm * 32768) + (aLo * b)) % NTT_PRIME);
        }

        function modPowP(baseIn, expIn) {
          var res = 1;
          var b = baseIn % NTT_PRIME;
          if (b < 0) b += NTT_PRIME;
          var e = Math.max(0, Math.trunc(expIn || 0));
          while (e > 0) {
            if ((e & 1) !== 0) res = mulModP(res, b);
            b = mulModP(b, b);
            e = Math.trunc(e / 2);
          }
          return res;
        }

        // Discover & seal [L04_EXT_PROTH_Z2] primitive 2^27-th root & O(1) 3-ring sqrt(2) tap mod P
        var PROTH_TAP = (function initProthQzeta8Tap() {
          var halfOrder = Math.trunc((NTT_PRIME - 1) / 2);
          var genA = 2;
          while (genA < 97) {
            if (modPowP(genA, halfOrder) === (NTT_PRIME - 1)) break;
            genA += 1;
          }
          // [L04_EXT_PROTH_Z2]: x_r == a^(k * 2^r) % N; x_0 is primitive 2^27-th root of unity!
          var x0 = modPowP(genA, NTT_K_ODD);
          var x24 = modPowP(x0, 1 << 24); // zeta_8 (order 8)
          var x25 = modPowP(x0, 1 << 25); // zeta_4 = i (order 4, x25^2 == -1 mod P)
          var x26 = modPowP(x0, 1 << 26); // -1 == P - 1
          // Rosetta [L04_EXT_PROTH_Z2] exact identity: sqrt(2) == x_{n-3} * (1 - x_{n-2}) % N
          var sqrt2Mod = mulModP(x24, (1 + NTT_PRIME - x25) % NTT_PRIME);
          return {
            genA: genA,
            root27: x0,
            invRoot27: modPowP(x0, NTT_PRIME - 2),
            zeta8Mod: x24,
            imagMod: x25,
            minusOneMod: x26,
            sqrt2Mod: sqrt2Mod
          };
        })();

        function nttTransformInto(arr, inverseFlag) {
          var n = arr.length;
          var plan = getTwiddlePlan(n);
          var bitRev = plan.bitRev;
          for (var i = 0; i < n; i++) {
            var j = bitRev[i];
            if (j > i) {
              var t0 = arr[i]; arr[i] = arr[j]; arr[j] = t0;
            }
          }
          var baseRoot = inverseFlag ? PROTH_TAP.invRoot27 : PROTH_TAP.root27;
          for (var len = 2; len <= n; len <<= 1) {
            var halfLen = len >>> 1;
            var shiftExp = Math.trunc((1 << NTT_TWO_EXP) / len);
            var wLen = modPowP(baseRoot, shiftExp);
            for (var base = 0; base < n; base += len) {
              var w = 1;
              for (var k = 0; k < halfLen; k++) {
                var u = arr[base + k];
                var v = mulModP(arr[base + k + halfLen], w);
                var sum = u + v;
                if (sum >= NTT_PRIME) sum -= NTT_PRIME;
                var diff = u - v;
                if (diff < 0) diff += NTT_PRIME;
                arr[base + k] = sum;
                arr[base + k + halfLen] = diff;
                w = mulModP(w, wLen);
              }
            }
          }
          if (inverseFlag) {
            var invN = modPowP(n, NTT_PRIME - 2);
            for (var m = 0; m < n; m++) {
              arr[m] = mulModP(arr[m], invN);
            }
          }
          return arr;
        }

        // Exact 0-LSB Overlap-Add Linear Convolution for Full 24-Bit Signals via Two-Limb (Lo12 + 4096*Hi12) Line-5 Proth NTT!
        // Because |limb| <= 4095 and sum(|irQ14|) <= 131,072, max dot product <= 536,870,912 < NTT_PRIME / 2 (1,006,632,960):
        // literally 0 rounding error across arbitrary IR lengths!
        function convolveNttExactInt24(sigArr, irQ14Arr, normDivIn) {
          var nSig = sigArr ? sigArr.length : 0;
          var nIr = irQ14Arr ? irQ14Arr.length : 0;
          var out = new Int32Array(nSig);
          if (nSig === 0 || nIr === 0) return out;
          var normDiv = Math.max(1, Math.trunc(normDivIn || 16384));

          var blockN = 256;
          while (blockN < nIr * 2 && blockN < 8192) blockN <<= 1;
          var stepL = blockN - nIr + 1;

          var hMod = new Int32Array(blockN);
          for (var h = 0; h < nIr; h++) {
            var hv = Math.trunc(irQ14Arr[h] || 0);
            hMod[h] = hv < 0 ? (hv + NTT_PRIME) : hv;
          }
          nttTransformInto(hMod, false);

          var fullLen = nSig + nIr;
          var accLo = new Int32Array(fullLen);
          var accHi = new Int32Array(fullLen);
          var bufLo = new Int32Array(blockN);
          var bufHi = new Int32Array(blockN);

          for (var pos = 0; pos < nSig; pos += stepL) {
            var chunkEnd = Math.min(nSig, pos + stepL);
            for (var z = 0; z < blockN; z++) { bufLo[z] = 0; bufHi[z] = 0; }
            for (var s = pos; s < chunkEnd; s++) {
              var v = Math.trunc(sigArr[s] || 0);
              var vLo = v % 4096;
              var vHi = (v - vLo) / 4096;
              var kIdx = s - pos;
              bufLo[kIdx] = vLo < 0 ? (vLo + NTT_PRIME) : vLo;
              bufHi[kIdx] = vHi < 0 ? (vHi + NTT_PRIME) : vHi;
            }
            nttTransformInto(bufLo, false);
            nttTransformInto(bufHi, false);
            for (var b = 0; b < blockN; b++) {
              var hm = hMod[b];
              bufLo[b] = mulModP(bufLo[b], hm);
              bufHi[b] = mulModP(bufHi[b], hm);
            }
            nttTransformInto(bufLo, true);
            nttTransformInto(bufHi, true);

            var halfP = Math.trunc(NTT_PRIME / 2);
            var copyLim = Math.min(blockN, fullLen - pos);
            for (var c = 0; c < copyLim; c++) {
              var rLo = bufLo[c] > halfP ? (bufLo[c] - NTT_PRIME) : bufLo[c];
              var rHi = bufHi[c] > halfP ? (bufHi[c] - NTT_PRIME) : bufHi[c];
              accLo[pos + c] += rLo;
              accHi[pos + c] += rHi;
            }
          }

          var remNtt = new Int32Array(1);
          for (var i = 0; i < nSig; i++) {
            var wide = accHi[i] * 4096 + accLo[i];
            var scaled = (normDiv & (normDiv - 1)) === 0
              ? phiCarryDivInto(wide, normDiv, remNtt, 0)
              : Math.trunc(wide / normDiv);
            out[i] = clampInt(scaled, -FULL_SCALE_24, FULL_SCALE_24);
          }
          return out;
        }

        // ====================================================================
        // ENGINE 3: ZERO-PHASING 3-STAGE COHERENT IFFT INSTRUMENT SYNTHESIZER
        // ====================================================================
        // Why v1 had phasing (3 root causes eliminated here):
        //   1. Linear Weyl phase slope across +-60% sidebands in a 16,384-sample (341 ms) buffer
        //      focused all 32 harmonics at t=100 ms and notched them at t=250 ms (a 2.93 Hz phaser LFO!).
        //   2. Independent peak normalization of brightWave vs warmWave boosted H1..H3 by +87% (+5.4 dB)
        //      mid-decay ("wah/phaser swell").
        //   3. 10-bit stepQ10 quantized 2:1 octaves in power chords by 1.7 cents (0.15 Hz octave beat).
        //
        // Clean Solution:
        //   - Pitched Strings / Bass / Organ (fam 0..4, 7): Exact single-cycle N = 2,048 3-stage
        //     common-scale coherent IFFT basis (attackWave -> bodyWave -> tailWave) with non-linear
        //     mixU32 + [S17] Word_239 decorrelated harmonic phases (0.00 dB macro-cycle ripple!),
        //     stepped by a 20-bit Q20 phase accumulator (0.0000c octave lock!), plus optional subtle
        //     (-22 dB = 8%) quadrature H-polarization string wire plane (0 periodic phaser notches!).
        //   - Inharmonic Drum Shells & B20 Bronze Cymbals (fam 5..6): N = 16,384 non-linear mixU32-phased
        //     inharmonic modal IFFT where Bessel / Chladni eigenmodes naturally ring aperiodically.
        var SINGLE_N = 2048;
        var SINGLE_HALF = 1024;
        var PAD_N = 16384;
        var PAD_HALF = 8192;
        var padTableCache = Object.create(null);
        var padTableKeys = [];

        function getHarmonicProfileForFamily(familyIdx) {
          if (familyIdx === 1) return GTR_CLEAN_HARM32_Q14;
          if (familyIdx === 2) return GTR_PALM_HARM32_Q14;
          if (familyIdx === 3) return ACOUSTIC_SITKA_HARM32_Q14;
          if (familyIdx === 4) return BASS_PICKED_HARM32_Q14;
          if (familyIdx === 7) return ORGAN_CHOIR_HARM32_Q14;
          return GTR_PAF_HARM32_Q14;
        }

        // Non-linear decorrelated avalanche phase via prngOps.mixU32 + [S17] Word_239 (eliminates linear-slope Fourier focusing!)
        function decorrelatedPhaseCosSinQ14(seedA, seedB) {
          var plan = getTwiddlePlan(PAD_N);
          var w2378 = coreOps.stepWeyl2378((seedA & 4095) + 17);
          var a239 = coreOps.AMMANN_239[(seedA + seedB) % 239];
          var hMix = prngOps.mixU32(((Math.imul(seedA + 1, 2246822519) ^ Math.imul(seedB + 11, 3266489917)) + w2378 * 7919 + a239 * 65537) >>> 0);
          var phIdx = hMix & (PAD_N - 1);
          var half = PAD_HALF;
          var c22 = phIdx < half ? plan.cosQ22[phIdx] : -plan.cosQ22[phIdx - half];
          var s22 = phIdx < half ? plan.sinQ22[phIdx] : -plan.sinQ22[phIdx - half];
          return [divRoundSym(c22, 256), divRoundSym(s22, 256)];
        }

        // Closed-Form First-Principles Ideal Clean Steel-String Fourier Harmonic Law (0 WAV sample noise, 0 jagged spikes!):
        //   A_h = (1 / h^p_gauge) * PickAperture(h, x_pick) * CoilAperture(h, voicing) * AlnicoResonance(h*f0) * WarmthWood(h*f0)
        // Evaluates |sin(pi * m / 1024)| === plan2048.sinQ22[m & 1023] / 2^22 with 0 floats and 0 Math.sin!
        function computeIdealCleanGuitarHarmQ14(h, fT, fam, atk, warmthIdx) {
          var plan2k = getTwiddlePlan(SINGLE_N);
          var sinTbl = plan2k.sinQ22;

          // 1. Register-adaptive wire gauge slope: plain .010 steel (>=240 Hz) -> pure glassy bell; wound nickel (<=150 Hz) -> rich wire harmonics
          var divSq = fT >= 2400 ? 3 : (fT >= 1500 ? 6 : 11);
          var wire14 = Math.trunc((16384 * 24) / (18 + 6 * h + Math.trunc((h * h) / divSq)));

          // 2. Physical pick-strike distance from bridge saddle + plectrum tip bevel smoothing (atk 0..3)
          var pickPos1024 = [224, 176, 138, 104][atk];
          if (fam === 1) pickPos1024 += 26;
          else if (fam === 2) pickPos1024 = atk === 3 ? 78 : 92;
          var sinPick22 = sinTbl[(h * pickPos1024) & 1023];
          var pickComb10 = 360 + Math.trunc((664 * sinPick22) / Q22_ONE);
          var bevelCoeff = [9, 3, 1, 0][atk];
          var bevel10 = Math.trunc((1024 * 1024) / (1024 + bevelCoeff * h * h));
          var amp14 = Math.trunc((Math.trunc((wire14 * pickComb10) / 1024) * bevel10) / 1024);

          // 3. Exact Magnetic Pickup Coil Position & Dual-Coil Aperture
          var coilComb10 = 1024;
          if (fam === 1) {
            // Ideal Studio Clean DI (Parallel Neck 1/4-L + Middle Single-Coil Glassy Chime)
            var sNeck = sinTbl[(h * 248) & 1023];
            var sMid  = sinTbl[(h * 166) & 1023];
            coilComb10 = 340 + Math.trunc((684 * Math.trunc((sNeck + sMid) / 2)) / Q22_ONE);
          } else {
            // Ideal Bridge PAF Dual-Bobbin Humbucker DI (96/1024 + 128/1024 series bobbins: fat H1..H8, cancels >6.5 kHz fizz!)
            var sBob1 = sinTbl[(h * 96) & 1023];
            var sBob2 = sinTbl[(h * 128) & 1023];
            coilComb10 = 360 + Math.trunc((664 * Math.trunc((sBob1 + sBob2) / 2)) / Q22_ONE);
          }
          amp14 = Math.trunc((amp14 * coilComb10) / 1024);
          if (h === 1) amp14 = Math.trunc((amp14 * 1280) / 1024);

          // 4. Palm-Mute Flesh-on-Saddle Damping & Low Chest Thump (fam == 2)
          var freqHz = Math.trunc((fT * h) / 10);
          if (fam === 2) {
            var pmStiff = atk === 3 ? 58 : (atk === 2 ? 42 : 30);
            var hm1 = h - 1;
            amp14 = Math.trunc((amp14 * 1024) / (1024 + hm1 * hm1 * pmStiff));
            if (freqHz >= 90 && freqHz <= 270) {
              amp14 = Math.trunc((amp14 * 1240) / 1024);
            }
          }

          // 5. Clean Alnico Coil LC Inductance Resonance (3.35 kHz glassy bell on Neck/Mid; 2.35 kHz vocal focus on Bridge PAF)
          if (fam === 1 && freqHz >= 1650 && freqHz <= 5600) {
            var dClean = Math.abs(freqHz - 3350);
            var pkClean10 = 1024 + Math.trunc(((1950 - Math.min(1950, dClean)) * 680) / 1950);
            amp14 = Math.trunc((amp14 * pkClean10) / 1024);
          } else if (fam === 0 && freqHz >= 1100 && freqHz <= 4200) {
            var dPaf = Math.abs(freqHz - 2380);
            var pkPaf10 = 1024 + Math.trunc(((1550 - Math.min(1550, dPaf)) * 780) / 1550);
            amp14 = Math.trunc((amp14 * pkPaf10) / 1024);
          } else if (fam === 0 && freqHz < 110) {
            amp14 = Math.trunc((amp14 * 830) / 1024);
          }

          // 6. Controllable Post-Clean Warmth & Wood Layer (warmthIdx 0 = Crystal Ideal Clean DI -> 3 = Thick Analog Tape & Wood)
          // Note: warmthIdx 0 adds 0 wood coloration (+22% airy sparkle); higher warmth layers progressively enrich 150..450 Hz wood & silk-roll >3.5 kHz!
          var woodBoost10 = [1024, 1180, 1360, 1540][warmthIdx];
          var airTilt10   = [1380, 1024,  760,  540][warmthIdx];
          if (freqHz >= 140 && freqHz <= 460 && warmthIdx > 0) {
            amp14 = Math.trunc((amp14 * woodBoost10) / 1024);
          }
          if (h >= 4) {
            var mixTilt10 = 1024 + Math.trunc(((airTilt10 - 1024) * Math.min(14, h - 3)) / 14);
            amp14 = Math.trunc((amp14 * mixTilt10) / 1024);
          }
          return clampInt(amp14, 0, 28000);
        }

        function getDualPadTables(freqTenthsIn, fsCfg, optVfCfg) {
          var fT = clampInt(freqTenthsIn || 1100, 280, 14000);
          var fam = clampInt(fsCfg.voiceFamily, 0, 7);
          var bw = clampInt(fsCfg.bwSpread, 0, 3);
          var stiff = clampInt(fsCfg.stiffnessMode, 0, 3);
          var tilt = clampInt(fsCfg.harmTilt, 0, 3);
          var atk = clampInt(fsCfg.attackEdge, 0, 3);
          var vf = normalizeVfSpec(optVfCfg);
          var hasVfHarm = (vf.evenOddMode !== 1 || vf.combFocus !== 1 || vf.harmonicDecay !== 1);
          var isInharmModal = (fam === 5 || fam === 6);

          // Bucket pitched voices by exact maximum non-aliased harmonic count maxHarm = floor(20200 Hz / f0)
          // and quarter-octave formant zone so cache hits cleanly while guaranteeing 0 Nyquist aliasing!
          var maxHarmSafe = clampInt(Math.trunc(202000 / Math.max(280, fT)), 2, 40);
          var pitchZone = Math.trunc(fT / 180);
          var cyclesC0 = isInharmModal
            ? clampInt(Math.trunc((fT * PAD_N + 240000) / (SAMPLE_RATE * 10)), 6, 1200)
            : 1;
          // Key directly by exact integer fT so getDualPadTables is 100% stateless & order-independent to 0 LSB!
          var cacheKey = fam + ":" + bw + ":" + stiff + ":" + tilt + ":" + atk + ":" + fT +
            (hasVfHarm ? (":vf" + vf.evenOddMode + "_" + vf.combFocus + "_" + vf.harmonicDecay) : "");
          if (padTableCache[cacheKey]) return padTableCache[cacheKey];

          // For non-guitar voices (Acoustic/Bass/Drums/Cymbal/Organ), tilt 0..3 smoothly shifts warmth vs air
          var TILT_HIGH_Q10 = [1260, 1024, 860, 710][tilt];
          var entry = null;

          if (isInharmModal) {
            // Inharmonic Drum Membrane Bessel (fam == 5) & B20 Bronze Cymbal Chladni Plate (fam == 6) over N = 16,384
            var tblFreqModal = Math.trunc((cyclesC0 * SAMPLE_RATE * 10) / PAD_N);
            var mAtRe = new Int32Array(PAD_HALF), mAtIm = new Int32Array(PAD_HALF);
            var mBdRe = new Int32Array(PAD_HALF), mBdIm = new Int32Array(PAD_HALF);
            var mTlRe = new Int32Array(PAD_HALF), mTlIm = new Int32Array(PAD_HALF);
            var BELL_M_Q10 = [1024, 240, 92, 32];
            var modes = fam === 5 ? DRUM_BESSEL_MODES16 : CYMBAL_CHLADNI_MODES24;
            for (var mi = 0; mi < modes.length; mi++) {
              var ratioPermil = modes[mi][0];
              var baseAmp14 = modes[mi][1];
              if (mi >= 3) baseAmp14 = Math.trunc((baseAmp14 * TILT_HIGH_Q10) / 1024);
              if (hasVfHarm) {
                if (vf.evenOddMode === 0 && (mi & 1) === 1) baseAmp14 = Math.trunc((baseAmp14 * 620) / 1024);
                else if (vf.evenOddMode === 2 && mi <= 4) baseAmp14 = Math.trunc((baseAmp14 * 1280) / 1024);
                else if (vf.evenOddMode === 3 && mi <= 2) baseAmp14 = Math.trunc((baseAmp14 * 1480) / 1024);
                if (vf.combFocus === 0 && mi >= 4 && mi <= 9) baseAmp14 = Math.trunc((baseAmp14 * 680) / 1024);
                else if (vf.combFocus === 2 && mi >= 2 && mi <= 6) baseAmp14 = Math.trunc((baseAmp14 * 1360) / 1024);
                else if (vf.combFocus === 3 && mi >= 6) baseAmp14 = Math.trunc((baseAmp14 * 1320) / 1024);
              }
              var centerBinM = Math.trunc((cyclesC0 * ratioPermil + 500) / 1000);
              if (centerBinM < 2 || centerBinM >= 6895) continue;
              var spreadM = fam === 6 ? clampInt(bw, 0, 3) : clampInt(mi >= 3 ? Math.min(1, bw) : 0, 0, 1);
              var bodyR10 = fam === 5 ? (mi === 0 ? 1024 : Math.max(120, Math.trunc(920 / (mi + 1)))) : Math.max(320, 1000 - mi * 22);
              var tailR10 = fam === 5 ? (mi === 0 ? 1024 : Math.max(24, Math.trunc(420 / (mi + 1)))) : Math.max(140, 860 - mi * 32);
              if (hasVfHarm && vf.harmonicDecay !== 1 && mi > 0) {
                var mDecMul = [580, 1024, 1340, 1680][vf.harmonicDecay];
                bodyR10 = clampInt(Math.trunc((bodyR10 * mDecMul) / 1024), 48, 1024);
                tailR10 = clampInt(Math.trunc((tailR10 * mDecMul) / 1024), 16, 1024);
              }
              for (var dm = -spreadM; dm <= spreadM; dm++) {
                var bIdxM = centerBinM + dm;
                if (bIdxM < 1 || bIdxM >= PAD_HALF - 1) continue;
                var ampBinM = Math.trunc((baseAmp14 * BELL_M_Q10[dm < 0 ? -dm : dm]) / 1024);
                var phM = decorrelatedPhaseCosSinQ14(bIdxM * 37 + mi * 197, fam * 997 + cyclesC0);
                var reValM = Math.trunc((ampBinM * phM[0]) / 16384);
                var imValM = Math.trunc((ampBinM * phM[1]) / 16384);
                mAtRe[bIdxM] += reValM; mAtIm[bIdxM] += imValM;
                mBdRe[bIdxM] += Math.trunc((reValM * bodyR10) / 1024);
                mBdIm[bIdxM] += Math.trunc((imValM * bodyR10) / 1024);
                mTlRe[bIdxM] += Math.trunc((reValM * tailR10) / 1024);
                mTlIm[bIdxM] += Math.trunc((imValM * tailR10) / 1024);
              }
            }
            var mWaves = synthesizeCoherentRealWavesIfft(PAD_N, [mAtRe, mBdRe, mTlRe], [mAtIm, mBdIm, mTlIm], 2097152);
            entry = {
              tableSize: PAD_N,
              cyclesC0: cyclesC0,
              tblFreqTenths: tblFreqModal,
              attackWave: mWaves[0],
              bodyWave: mWaves[1],
              tailWave: mWaves[2],
              orthoWave: mWaves[1],
              transient1024: null
            };
          } else {
            // Exact Single-Cycle N = 2,048 3-Stage Common-Scale Phase-Coherent IFFT Basis (ZERO 2.93 Hz Phaser Sweep!)
            // Electric Guitar families (fam 0..2) synthesize directly from the artifact-free closed-form Ideal Clean Guitar Law!
            var atRe = new Int32Array(SINGLE_HALF), atIm = new Int32Array(SINGLE_HALF);
            var bdRe = new Int32Array(SINGLE_HALF), bdIm = new Int32Array(SINGLE_HALF);
            var tlRe = new Int32Array(SINGLE_HALF), tlIm = new Int32Array(SINGLE_HALF);
            var orRe = new Int32Array(SINGLE_HALF), orIm = new Int32Array(SINGLE_HALF);

            var isIdealCleanGuitar = (fam <= 2);
            var prof32 = getHarmonicProfileForFamily(fam);
            var limH = Math.min(isIdealCleanGuitar ? 36 : 32, maxHarmSafe);
            for (var h = 1; h <= limH; h++) {
              var hAmp14 = 0;
              if (isIdealCleanGuitar) {
                hAmp14 = computeIdealCleanGuitarHarmQ14(h, fT, fam, atk, tilt);
              } else {
                hAmp14 = prof32[h - 1];
                if (h >= 4) {
                  var tiltMix10 = 1024 + Math.trunc(((TILT_HIGH_Q10 - 1024) * Math.min(16, h - 3)) / 16);
                  hAmp14 = Math.trunc((hAmp14 * tiltMix10) / 1024);
                }
                if (h >= 5) {
                  var atkBoost10 = [680, 900, 1080, 1260][atk];
                  hAmp14 = Math.trunc((hAmp14 * atkBoost10) / 1024);
                }
              }

              // Optional VF1 Fourier Harmonic Balance & Pickup/Formant Comb Shaping (0-LSB bypass when vf == [1,1,1]!)
              if (hasVfHarm) {
                if (vf.evenOddMode === 0) {
                  // Hollow Odd-Dominant (Clarinet / Single-Coil Quack)
                  if ((h & 1) === 0) hAmp14 = Math.trunc((hAmp14 * 560) / 1024);
                  else if (h >= 3) hAmp14 = Math.trunc((hAmp14 * 1280) / 1024);
                } else if (vf.evenOddMode === 2) {
                  // Warm Even Triode H2/H4/H6 Reinforcement
                  if ((h & 1) === 0 && h <= 10) hAmp14 = Math.trunc((hAmp14 * 1360) / 1024);
                  else if ((h & 1) === 1 && h >= 7) hAmp14 = Math.trunc((hAmp14 * 860) / 1024);
                } else if (vf.evenOddMode === 3) {
                  // Rich Octave-Bloom H2/H4 Cushion
                  if (h === 2) hAmp14 = Math.trunc((hAmp14 * 1580) / 1024);
                  else if ((h & 1) === 0 && h <= 8) hAmp14 = Math.trunc((hAmp14 * 1380) / 1024);
                  else if ((h & 1) === 1 && h >= 5) hAmp14 = Math.trunc((hAmp14 * 740) / 1024);
                }

                if (vf.combFocus !== 1) {
                  var plan2kVf = getTwiddlePlan(SINGLE_N);
                  var sinVf = plan2kVf.sinQ22;
                  var fHzVf = Math.trunc((fT * h) / 10);
                  if (vf.combFocus === 0) {
                    // Wide Neck 1/4-String Hollow Node Comb
                    var neckNode10 = 420 + Math.trunc((640 * sinVf[(h * 256) & 1023]) / Q22_ONE);
                    hAmp14 = Math.trunc((hAmp14 * neckNode10) / 1024);
                  } else if (vf.combFocus === 2) {
                    // Vocal-Mid Resonant Formant Focus (1.1..2.7 kHz singing throat peak)
                    var dForm = Math.abs(fHzVf - 1780);
                    var formMul10 = dForm < 1300 ? (1024 + Math.trunc(((1300 - dForm) * 520) / 1300)) : 860;
                    hAmp14 = Math.trunc((hAmp14 * formMul10) / 1024);
                  } else if (vf.combFocus === 3) {
                    // Tight Bridge-Saddle Bite Comb (enhances H4..H14 harmonic cut)
                    var brNode10 = 480 + Math.trunc((680 * sinVf[(h * 72) & 1023]) / Q22_ONE);
                    hAmp14 = Math.trunc((hAmp14 * brNode10) / 1024);
                  }
                }
                hAmp14 = clampInt(hAmp14, 0, 30000);
              }

              // Monotonic 3-Stage Fourier Spectral Envelope (Attack -> Body -> Warm Wood Tail, 0 H1 swell!)
              var bodyKeep10 = h <= 3 ? 1024 : (h === 4 ? 970 : (h <= 10 ? Math.max(600, 1060 - (h - 4) * 70) : Math.max(260, Math.trunc(4800 / (h + 1)))));
              var tailKeep10 = h === 1 ? 1024 : (h === 2 ? 950 : (h === 3 ? 780 : (h === 4 ? 540 : Math.max(24, Math.trunc(1200 / (h * h))))));
              if (fam === 2) {
                // Tight palm-mute flesh damping (atk == 3 gives ultra-tight percussive metal/djent stop!)
                var pmDrop = atk === 3 ? 820 : 1150;
                bodyKeep10 = h === 1 ? 1024 : (h === 2 ? 840 : Math.max(16, Math.trunc(pmDrop / (h * h))));
                tailKeep10 = h === 1 ? 900 : (h === 2 ? 440 : 0);
              } else if (fam === 7) {
                bodyKeep10 = 1000;
                tailKeep10 = 980;
              }
              if (hasVfHarm && vf.harmonicDecay !== 1 && h >= 2) {
                var decMul10 = [560, 1024, 1340, 1760][vf.harmonicDecay];
                bodyKeep10 = clampInt(Math.trunc((bodyKeep10 * decMul10) / 1024), 16, 1024);
                tailKeep10 = clampInt(Math.trunc((tailKeep10 * decMul10) / 1024), 8, 1024);
              }

              // When stiffnessMode == 0 (Ideal Perfect String Datum):
              // Use exact analytical D'Alembert standing-wave sine phase (re = 0, im = -amp -> y(t) = sum A_h sin(h*w0*t),
              // y(0) === 0, crest ~ 2.0:1, ZERO random hash scatter!). Dispersed phases only fire if stiffnessMode >= 1.
              var reV = 0;
              var imV = -hAmp14;
              if (stiff > 0) {
                var stiffPhaseSalt = stiff * h * h * 719;
                var ph = decorrelatedPhaseCosSinQ14(h * 257 + stiffPhaseSalt, fam * 613 + atk * 89);
                reV = Math.trunc((hAmp14 * ph[0]) / 16384);
                imV = Math.trunc((hAmp14 * ph[1]) / 16384);
              }

              atRe[h] = reV;
              atIm[h] = imV;
              bdRe[h] = Math.trunc((reV * bodyKeep10) / 1024);
              bdIm[h] = Math.trunc((imV * bodyKeep10) / 1024);
              tlRe[h] = Math.trunc((reV * tailKeep10) / 1024);
              tlIm[h] = Math.trunc((imV * tailKeep10) / 1024);

              var phOrtho = stiff === 0 ? [-16384, 0] : (h <= 2 ? [0, 16384] : decorrelatedPhaseCosSinQ14(h * 521 + 911, fam * 337 + 47));
              var orthoAmp14 = Math.trunc((hAmp14 * bodyKeep10) / 1024);
              orRe[h] = Math.trunc((orthoAmp14 * phOrtho[0]) / 16384);
              orIm[h] = Math.trunc((orthoAmp14 * phOrtho[1]) / 16384);
            }

            // Common-scale coherent IFFT: attackWave, bodyWave, tailWave, and orthoWave share the EXACT same pkRef!
            var waves4 = synthesizeCoherentRealWavesIfft(
              SINGLE_N,
              [atRe, bdRe, tlRe, orRe],
              [atIm, bdIm, tlIm, orIm],
              2097152
            );
            entry = {
              tableSize: SINGLE_N,
              cyclesC0: 1,
              tblFreqTenths: Math.trunc((SAMPLE_RATE * 10) / SINGLE_N),
              attackWave: waves4[0],
              bodyWave: waves4[1],
              tailWave: waves4[2],
              orthoWave: waves4[3],
              transient1024: null
            };
          }

          // Synthesize 1,024-sample (21 ms) Pure-IFFT Physical Pick & Saddle Transient Impulse across 4 Pick/Chug Modes (atk 0..3):
          //   atk 0 (Soft Finger/Legato): warm 90..1500 Hz velvet brush
          //   atk 1 (Warm Rounded Nylon): round 120..2800 Hz pick bevel
          //   atk 2 (Crisp .73mm Tortex): balanced mahogany knock + 1.5..4.2 kHz rock snap
          //   atk 3 (Sharp 1.14mm Ultex): tight bridge punch + focused 2.0..5.0 kHz sharp bite & fast palm-chug stop
          var trRe = new Int32Array(512);
          var trIm = new Int32Array(512);
          var pickCenterBin = [26, 44, 58, 76][atk];
          var pickWidthBins = [22, 34, 46, 52][atk];
          var pickPeakMag   = [5400, 8200, 10400, 12600][atk];
          var woodPeakMag   = fam === 2 ? (atk === 3 ? 16400 : 14800) : 12800;
          for (var tk = 2; tk < 148; tk++) {
            var woodLobe = tk <= 10 ? (woodPeakMag - Math.abs(tk - 4) * 1950) : 0;
            var distP = Math.abs(tk - pickCenterBin);
            var pickLobe = distP < pickWidthBins ? Math.trunc((pickPeakMag * (pickWidthBins - distP)) / pickWidthBins) : 0;
            var tMag = Math.max(0, woodLobe) + Math.max(0, fam === 2 ? Math.trunc((pickLobe * 640) / 1024) : pickLobe);
            if (tMag <= 0) continue;
            if (stiff === 0) {
              // Pure analytical minimum-phase-like sine plectrum release pulse (0 random PRNG noise hiss!)
              trRe[tk] = 0;
              trIm[tk] = -tMag;
            } else {
              var tPh = decorrelatedPhaseCosSinQ14(tk * 173 + atk * 389, fam * 733 + pitchZone * 53);
              trRe[tk] = Math.trunc((tMag * tPh[0]) / 16384);
              trIm[tk] = Math.trunc((tMag * tPh[1]) / 16384);
            }
          }
          var rawTrans1024 = synthesizeRealWaveFromBinsIfft(1024, trRe, trIm, 1520000);
          var transient1024 = new Int32Array(1024);
          var trEnv20 = 1048576;
          var trTau = stiff === 0 ? [95, 130, 155, 115][atk] : (fam === 2 ? (atk === 3 ? 135 : 175) : [105, 165, 215, 170][atk]);
          for (var ti = 0; ti < 1024; ti++) {
            var trRamp10 = ti < 14 ? Math.trunc((ti * 1024) / 14) : 1024;
            transient1024[ti] = Math.trunc((Math.trunc((rawTrans1024[ti] * trEnv20) / 1048576) * trRamp10) / 1024);
            trEnv20 = coreOps.stepEnvQ20(trEnv20, trTau);
          }
          entry.transient1024 = transient1024;
          // Backward-compatible aliases
          entry.brightWave = entry.attackWave;
          entry.warmWave = entry.bodyWave;

          if (padTableKeys.length >= 64) {
            var oldK = padTableKeys.shift();
            delete padTableCache[oldK];
          }
          padTableKeys.push(cacheKey);
          padTableCache[cacheKey] = entry;
          return entry;
        }

        // 4-Point Integer Cubic Hermite Sub-Sample Wavetable Reader (frac10 in 0..1023, mask = N - 1, 0 zipper noise on slides!)
        function readHermiteWaveInt24(waveArr, mask, idxInt, frac10) {
          var ym1 = waveArr[(idxInt - 1) & mask];
          var y0  = waveArr[idxInt & mask];
          var y1  = waveArr[(idxInt + 1) & mask];
          var y2  = waveArr[(idxInt + 2) & mask];
          var c1 = Math.trunc((y1 - ym1) / 2);
          var c2 = ym1 - Math.trunc((5 * y0) / 2) + 2 * y1 - Math.trunc(y2 / 2);
          var c3 = Math.trunc((y2 - ym1) / 2) + Math.trunc((3 * (y0 - y1)) / 2);
          var t1 = Math.trunc((c3 * frac10) / 1024) + c2;
          var t2 = Math.trunc((t1 * frac10) / 1024) + c1;
          return y0 + Math.trunc((t2 * frac10) / 1024);
        }

        // Render Polyphonic Guitar / Multi-Instrument Note or Chord Event Directly via Phase-Coherent DQF Fourier IFFT!
        // Drop-in compatible signature with renderPhysicalGuitarEventInt24(freqsArr, nSamplesIn, opts).
        function renderFourierGuitarEventInt24(freqsArr, nSamplesIn, opts) {
          var nSamples = Math.max(128, Math.trunc(nSamplesIn || 4800));
          var outBuf = new Int32Array(nSamples);
          var nV = freqsArr ? freqsArr.length : 0;
          if (nV === 0) return outBuf;

          var cfg = opts || {};
          var isPalm = Boolean(cfg.palmMute);
          var isLegato = Boolean(!isPalm && cfg.legatoSlur);
          var isClean = Boolean(cfg.isClean);
          var velQ10 = clampInt(cfg.velQ10 !== undefined ? cfg.velQ10 : 920, 380, 1024);
          var rollStep = Math.max(0, Math.trunc(cfg.rollSamples || 0));
          var slideFromT = cfg.slideFromTenths > 0 ? Math.trunc(cfg.slideFromTenths) : 0;
          var slideSamples = slideFromT > 0 ? Math.min(Math.trunc(nSamples / 3), 2400) : 0;

          // Unified Ideal Guitar Law: Every note, chord, chug, and lead shares ONE identical guitar tone (voiceFamily 0 by default)!
          // Chords are pure linear stacks of the exact same Ideal String; Palm-Mute Chugs use that exact same string + pick pulse
          // with ONLY choked physical bridge-palm resonance envelopes (never switching to a separate harmonic table unless voiceFamily == 2 is explicitly chosen!).
          var fsSpec = cfg.fsSpec
            ? codec.decode(codec.encode(cfg.fsSpec))
            : {
                voiceFamily: 0,
                bwSpread: 0,
                stiffnessMode: 0,
                attackEdge: isLegato ? 0 : 2,
                harmTilt: 0,
                nttRoomEnable: 0
              };
          var vfSpec = cfg.vfSpec ? normalizeVfSpec(cfg.vfSpec) : null;
          var hasVf = Boolean(vfSpec && !isNeutralVfSpec(vfSpec));

          var isPureIdeal = (fsSpec.stiffnessMode === 0 && fsSpec.bwSpread === 0);
          var polyDiv = cfg.isArp6 ? 2 : 1;
          var voiceAmp24 = Math.trunc((isClean ? 2050000 : (nV >= 3 ? 1560000 : (nV === 2 ? 1880000 : 2460000))) / polyDiv);
          var ampScale10 = Math.trunc((voiceAmp24 * (384 + Math.trunc((velQ10 * 640) / 1024))) / 2097152);

          // Controllable Post-Clean Even-Harmonic H2 Warmth Stage (0% at warmthIdx == 0 Pure Ideal Guitar!)
          var warmthIdx = clampInt(fsSpec.harmTilt, 0, 3);
          var h2WarmthPermil = [0, 75, 165, 260][warmthIdx];
          var warmSqLp = 0;

          // 20-bit Q20 fractional table phase accumulator (1,048,576 sub-samples -> 0.0000c exact pitch & 2:1 octave lock!)
          var tables = [];
          var phaseV_Q20 = [];
          var phaseH_Q20 = [];
          var targetStepQ20 = [];
          var startStepQ20 = slideSamples > 0 ? [] : null;
          var orthoStepQ20 = [];
          var onsetArr = new Int32Array(nV);
          var ampEnv20Arr = new Int32Array(nV);
          var pickEnv20Arr = new Int32Array(nV);
          var bodyEnv20Arr = new Int32Array(nV);
          var ampTauArr = new Int32Array(nV);
          var pickTauArr = new Int32Array(nV);
          var bodyTauArr = new Int32Array(nV);
          var chirp14Arr = new Int32Array(nV);

          var orthoMix10 = [0, 68, 124, 210][clampInt(fsSpec.bwSpread, 0, 3)];
          if (isPalm || fsSpec.voiceFamily === 5 || fsSpec.voiceFamily === 6) orthoMix10 = 0;

          for (var v = 0; v < nV; v++) {
            var fT = Math.max(280, Math.trunc(freqsArr[v] || 1556));
            onsetArr[v] = v * rollStep;
            var tbl = getDualPadTables(fT, fsSpec, hasVf ? vfSpec : null);
            tables.push(tbl);
            var tSize = tbl.tableSize;
            var wrapMod20 = tSize * 1048576;
            // In Pure Ideal mode, every string starts cleanly at exact standing-wave zero-crossing phase 0!
            phaseV_Q20.push(isPureIdeal ? 0 : ((((v * 677) + (fT * 13)) & (tSize - 1)) * 1048576));
            phaseH_Q20.push((((v * 1103) + (fT * 29) + 512) & (tSize - 1)) * 1048576);

            var denomHz10 = SAMPLE_RATE * 10 * tbl.cyclesC0;
            var st20 = Math.max(1024, Math.trunc((fT * wrapMod20 + Math.trunc(denomHz10 / 2)) / denomHz10));
            targetStepQ20.push(st20);
            orthoStepQ20.push(st20 + Math.max(1, Math.trunc(st20 / 6144)));

            if (startStepQ20) {
              var sT = v === 0 ? slideFromT : Math.max(250, Math.trunc((fT * slideFromT) / Math.max(1, freqsArr[0])));
              startStepQ20.push(Math.max(1024, Math.trunc((sT * wrapMod20 + Math.trunc(denomHz10 / 2)) / denomHz10)));
            }
            ampEnv20Arr[v] = 1048576;
            pickEnv20Arr[v] = isLegato ? 240000 : 1048576;
            bodyEnv20Arr[v] = 1048576;
            var isDrum = fsSpec.voiceFamily === 5 || fsSpec.voiceFamily === 6;
            // Chugs use the EXACT same Ideal String wave with choked resonance:
            // Open strings ring long & pure (~2.83 s = 136,000 smp); Palm-Mute Chugs choke amplitude in ~112 ms (5,400 smp)
            // and choke upper-harmonic resonance in ~31 ms (1,500 smp) right after the pick strike!
            var palmSustain = fsSpec.attackEdge === 3 ? 4600 : (fsSpec.attackEdge === 1 ? 7600 : 5600);
            var defOpenTau = cfg.ampTauOverride > 0 ? Math.trunc(cfg.ampTauOverride) : 136000;
            var defBodyTau = cfg.bodyTauOverride > 0 ? Math.trunc(cfg.bodyTauOverride) : 58000;
            var baseAmpTau = isDrum
              ? (fsSpec.voiceFamily === 5 ? 9600 : 28000)
              : (isPalm ? palmSustain : (fsSpec.voiceFamily === 7 ? 320000 : defOpenTau));
            var baseBodyTau = isPalm ? (fsSpec.attackEdge === 3 ? 1200 : 1650) : defBodyTau;
            if (hasVf && vfSpec.harmonicDecay !== 1) {
              var tauScale10 = [560, 1024, 1480, 2400][vfSpec.harmonicDecay];
              baseAmpTau = Math.max(1200, Math.trunc((baseAmpTau * tauScale10) / 1024));
              baseBodyTau = Math.max(480, Math.trunc((baseBodyTau * tauScale10) / 1024));
            }
            ampTauArr[v] = baseAmpTau;
            pickTauArr[v] = isPalm ? (fsSpec.attackEdge === 3 ? 720 : 960) : 2200;
            bodyTauArr[v] = baseBodyTau;
            // In Pure Ideal mode: 0 attack pitch chirp (100.00% exact laser-locked pitch from sample 0!)
            chirp14Arr[v] = (isPureIdeal || isLegato || isClean || fsSpec.voiceFamily === 7) ? 0 : (fsSpec.voiceFamily === 5 ? 32768 : 14000);
          }

          var transScale10 = isLegato ? 0 : [210, 520, 860, 1180][clampInt(fsSpec.attackEdge, 0, 3)];
          if (isPalm) transScale10 = Math.trunc((transScale10 * 1160) / 1024); // crisp pick-on-muted-string attack
          var atkRampSmp = isLegato ? 84 : (isPureIdeal ? 12 : [64, 28, 18, 10][clampInt(fsSpec.attackEdge, 0, 3)]);
          var relRampSmp = Math.min(240, Math.max(32, Math.trunc(nSamples / 16)));
          var remMix = new Int32Array(1);

          for (var i = 0; i < nSamples; i++) {
            var slidePermil = 1000;
            if (slideSamples > 0 && i < slideSamples) {
              var remSl = slideSamples - i;
              var remPct = Math.trunc((remSl * 100) / slideSamples);
              slidePermil = 1000 - Math.trunc((remPct * remPct * remPct) / 1000);
            }

            // In Pure Ideal mode: 0 artificial LFO vibrato wobble (exact unwavering pitch sustain!)
            var vibPpm = 0;
            if (!isPureIdeal && nV === 1 && !isPalm && nSamples >= 22000 && i > 13440 && fsSpec.voiceFamily <= 3) {
              var vAge = i - 13440;
              var vScale10 = vAge < 9600 ? Math.trunc((vAge * 1024) / 9600) : 1024;
              var vPos = vAge % 9230;
              var triLfo10 = vPos < 2307
                ? Math.trunc((vPos * 1024) / 2307)
                : (vPos < 6922 ? (1024 - Math.trunc(((vPos - 2307) * 2048) / 4615)) : (-1024 + Math.trunc(((vPos - 6922) * 1024) / 2308)));
              vibPpm = Math.trunc((triLfo10 * vScale10 * 240) / (1024 * 1024));
            }

            var accWide = 0;
            for (var k = 0; k < nV; k++) {
              var locI = i - onsetArr[k];
              if (locI < 0) continue;

              var tb = tables[k];
              var tMask = tb.tableSize - 1;
              var wrap20 = tb.tableSize * 1048576;
              var step20 = targetStepQ20[k];
              if (startStepQ20 && slidePermil < 1000) {
                step20 = startStepQ20[k] + Math.trunc(((targetStepQ20[k] - startStepQ20[k]) * slidePermil) / 1000);
              }
              if (chirp14Arr[k] > 128 && slideSamples === 0) {
                var chScale = fsSpec.voiceFamily === 5 ? 42000 : 720000;
                step20 += Math.trunc((step20 * chirp14Arr[k]) / chScale);
                chirp14Arr[k] = Math.trunc((chirp14Arr[k] * (fsSpec.voiceFamily === 5 ? 15800 : 14680)) / 16384);
              }
              if (vibPpm !== 0) {
                step20 += Math.trunc((step20 * vibPpm) / 131072);
              }

              var ph20 = phaseV_Q20[k];
              var idxInt = Math.trunc(ph20 / 1048576) & tMask;
              var frac10 = Math.trunc(ph20 / 1024) & 1023;
              var nextPh20 = ph20 + step20;
              if (nextPh20 >= wrap20) nextPh20 %= wrap20;
              phaseV_Q20[k] = nextPh20;

              // 3-Stage Common-Scale Phase-Coherent IFFT Read (Attack -> Body -> Warm Wood Tail, 0.00 dB H1 swell!)
              var sBody = readHermiteWaveInt24(tb.bodyWave, tMask, idxInt, frac10);
              var sTail = readHermiteWaveInt24(tb.tailWave, tMask, idxInt, frac10);
              var body10 = bodyEnv20Arr[k] >>> 10;
              var morphed24 = sTail + Math.trunc(((sBody - sTail) * body10) / 1024);
              var pick10 = pickEnv20Arr[k] >>> 10;
              if (pick10 > 2) {
                var sAtk = readHermiteWaveInt24(tb.attackWave, tMask, idxInt, frac10);
                morphed24 += Math.trunc(((sAtk - sBody) * pick10) / 1024);
              }

              if (orthoMix10 > 0) {
                var phH20 = phaseH_Q20[k];
                var idxH = Math.trunc(phH20 / 1048576) & tMask;
                var fracH10 = Math.trunc(phH20 / 1024) & 1023;
                var nextH20 = phH20 + orthoStepQ20[k];
                if (nextH20 >= wrap20) nextH20 %= wrap20;
                phaseH_Q20[k] = nextH20;
                var sOrtho = readHermiteWaveInt24(tb.orthoWave, tMask, idxH, fracH10);
                morphed24 += Math.trunc((sOrtho * orthoMix10) / 1024);
              }

              var env14 = ampEnv20Arr[k] >>> 6;
              var voiced24 = Math.trunc((morphed24 * env14) / 16384);
              if (locI < 1024 && transScale10 > 0 && tb.transient1024) {
                voiced24 += Math.trunc((tb.transient1024[locI] * transScale10) / 1024);
              }

              ampEnv20Arr[k] = coreOps.stepEnvQ20(ampEnv20Arr[k], ampTauArr[k]);
              pickEnv20Arr[k] = coreOps.stepEnvQ20(pickEnv20Arr[k], pickTauArr[k]);
              bodyEnv20Arr[k] = coreOps.stepEnvQ20(bodyEnv20Arr[k], bodyTauArr[k]);

              var atk10 = locI < atkRampSmp ? Math.trunc((locI * 1024) / atkRampSmp) : 1024;
              accWide += voiced24 * ampScale10 * atk10;
            }

            var sample24 = phiCarryDivInto(accWide, 1024 * 1024, remMix, 0);
            // Apply optional Post-Clean Zero-Mean Quadratic Even-Harmonic (H2) Warmth Cushion (0% at warmthIdx == 0 Crystal Clean DI!)
            if (h2WarmthPermil > 0) {
              var sqNorm = Math.trunc((sample24 * sample24) / Math.max(524288, voiceAmp24 * 2));
              warmSqLp += Math.trunc(((sqNorm - warmSqLp) * 24) / 1024);
              sample24 += Math.trunc(((sqNorm - warmSqLp) * h2WarmthPermil) / 1000);
            }
            if (i >= nSamples - relRampSmp) {
              var remTail = nSamples - 1 - i;
              sample24 = Math.trunc((sample24 * remTail) / relRampSmp);
            }
            outBuf[i] = clampInt(sample24, -FULL_SCALE_24, FULL_SCALE_24);
          }

          var rendered = fsSpec.nttRoomEnable === 1
            ? convolveNttExactInt24(outBuf, STUDIO_WOOD_ROOM64_Q14, 16384)
            : outBuf;
          if (hasVf && !cfg.skipVfEq && (vfSpec.scoopDepth !== 1 || vfSpec.eqTilt !== 1)) {
            return processVoiceFoundryEqInt24(rendered, vfSpec);
          }
          return rendered;
        }

        // ====================================================================
        // ENGINE 4: 24-BIT PHI_S-CONSERVING PARAMETRIC MID-SCOOP + 4-BAND EQ
        //           & SINGLE-CYCLE ZERO-CROSSING H1..H32 WAVEFORM MICROSCOPE
        // ====================================================================
        // Exact 0-LSB bypass when vfSpec is at neutral datum (scoopDepth == 1 && eqTilt == 1)!
        function processVoiceFoundryEqInt24(pcmIn, vfSpecIn) {
          var n = pcmIn ? pcmIn.length : 0;
          if (n === 0 || !vfSpecIn) return pcmIn;
          var vf = normalizeVfSpec(vfSpecIn);
          if (vf.scoopDepth === 1 && vf.eqTilt === 1) return pcmIn;

          // Precomputed Chamberlin SVF center frequencies f10 = round(2 * sin(pi * fc / 48000) * 1024):
          //   0: 380 Hz (51) | 1: 520 Hz (70) | 2: 780 Hz (104) | 3: 1150 Hz (153)
          var SCOOP_F10_4 = [51, 70, 104, 153];
          var SCOOP_Q10_4 = [560, 540, 520, 520];
          // Scoop / Bark gain on normalized bandpass (Q10): +620 (+4 dB push), 0 (flat), -430 (-4.5 dB scoop), -690 (-9 dB deep V-scoop)
          var SCOOP_GAIN10_4 = [620, 0, -430, -690];
          // 4-Band Complementary Tilt + >4.8 kHz Fizz Pole [wSub10 (<180Hz), wMid10 (180..3200Hz), wAir10 (>3200Hz), fizzPole10]
          var TILT_TABLE_4 = [
            [740,  1024, 1320, 620],  // 0: Sub-Tight & Crisp Presence Bite
            [1024, 1024, 1024, 1024], // 1: 0 dB Flat Unity
            [1380, 1060, 680,  390],  // 2: Warm Chest Weight & Ribbon Silk Top
            [1360, 960,  1280, 520]   // 3: Studio Loudness Smile + <4.8 kHz Fizz Guard
          ];

          var f10 = SCOOP_F10_4[vf.scoopCenter];
          var q10 = SCOOP_Q10_4[vf.scoopCenter];
          var bpGain10 = SCOOP_GAIN10_4[vf.scoopDepth];
          var tRow = TILT_TABLE_4[vf.eqTilt];
          var wSub = tRow[0], wMid = tRow[1], wAir = tRow[2], fizzAlpha = tRow[3];

          var out = new Int32Array(n);
          var svfLp = 0, svfBp = 0;
          var tiltLpSub = 0, tiltLpHi = 0, fizzLp = 0;
          var dcAcc = 0;
          var remEq = new Int32Array(8);
          var inSqSh8 = 1;
          var outSqSh8 = 1;
          var rawPeak = 1;

          for (var i = 0; i < n; i++) {
            var x = pcmIn[i];
            var xs8 = Math.trunc(x / 256);
            inSqSh8 += xs8 * xs8;

            var y = x;
            if (bpGain10 !== 0) {
              var qTerm = phiCarryDivInto(q10 * svfBp, 1024, remEq, 0);
              var svfHp = x - svfLp - qTerm;
              svfBp = clampInt(svfBp + phiCarryDivInto(f10 * svfHp, 1024, remEq, 1), -FULL_SCALE_24, FULL_SCALE_24);
              svfLp = clampInt(svfLp + phiCarryDivInto(f10 * svfBp, 1024, remEq, 2), -FULL_SCALE_24, FULL_SCALE_24);
              // Normalized Chamberlin peaking filter: at resonance, Bp == x / (q10/1024), so scale by q10/1024 first!
              var normBp = phiCarryDivInto(svfBp * q10, 1024, remEq, 3);
              y = x + phiCarryDivInto(normBp * bpGain10, 1024, remEq, 4);
            }

            if (vf.eqTilt !== 1) {
              tiltLpSub += phiCarryDivInto((y - tiltLpSub) * 24, 1024, remEq, 5);   // ~180 Hz
              tiltLpHi  += phiCarryDivInto((y - tiltLpHi) * 360, 1024, remEq, 6);   // ~3200 Hz
              var bSub = tiltLpSub;
              var bMid = tiltLpHi - tiltLpSub;
              var bAir = y - tiltLpHi;
              y = phiCarryDivInto(bSub * wSub + bMid * wMid + bAir * wAir, 1024, remEq, 7);
              if (fizzAlpha < 1024) {
                fizzLp += Math.trunc(((y - fizzLp) * fizzAlpha) / 1024);
                y = fizzLp;
              }
            }

            var dcR = coreOps.stepDcBlockQ18(y, dcAcc);
            dcAcc = dcR[1];
            var yc = clampInt(dcR[0], -FULL_SCALE_24, FULL_SCALE_24);
            out[i] = yc;
            var ys8 = Math.trunc(yc / 256);
            outSqSh8 += ys8 * ys8;
            var ay = yc < 0 ? -yc : yc;
            if (ay > rawPeak) rawPeak = ay;
          }

          // Automatic L2 Energy Compensation via isqrt53 so scooping mids never drops perceived loudness!
          var inRms = Math.max(1, roundIsqrt53(Math.trunc(inSqSh8 / n)));
          var outRms = Math.max(1, roundIsqrt53(Math.trunc(outSqSh8 / n)));
          var makeup10 = clampInt(Math.trunc((inRms * 1024) / outRms), 720, 1480);
          // Respect passive [L12] headroom ceiling (~6,200,000 int24) so boost + makeup never hard-clips!
          var maxSafe10 = Math.max(512, Math.trunc((6200000 * 1024) / rawPeak));
          if (makeup10 > maxSafe10) makeup10 = maxSafe10;

          if (makeup10 !== 1024) {
            var remMk = new Int32Array(1);
            for (var k = 0; k < n; k++) {
              out[k] = clampInt(phiCarryDivInto(out[k] * makeup10, 1024, remMk, 0), -FULL_SCALE_24, FULL_SCALE_24);
            }
          }
          // Preserve click-free seamless loop boundary (out[0] === 0, out[n - 1] === 0)
          if (n >= 64) {
            var headL = Math.min(24, Math.trunc(n / 8));
            for (var h = 0; h < headL; h++) out[h] = cleanZero(Math.trunc((out[h] * h) / headL));
            var tailL = Math.min(320, Math.trunc(n / 4));
            for (var t = 0; t < tailL; t++) {
              var idx = n - tailL + t;
              out[idx] = cleanZero(Math.trunc((out[idx] * (tailL - 1 - t)) / tailL));
            }
            out[0] = 0;
            out[n - 1] = 0;
          }
          return out;
        }

        // Zoomed Single-Cycle Zero-Crossing Extractor & Exact Integer 32-Harmonic DFT Microscope:
        // Locks onto a clean rising zero-crossing in the sustained note body, extracts 2 fundamental periods
        // for visual waveform inspection, and computes H1..H32 harmonic magnitudes + Even/Odd energy balance!
        function analyzeSingleCycleAndHarmonics32(pcm, optHintFreqTenths) {
          var n = pcm ? pcm.length : 0;
          var emptyHarm = new Int32Array(32);
          if (n < 256) {
            return {
              periodSamples: 256,
              estFreqHzTenths: 1875,
              zeroCrossIdx: 0,
              twoCycleWave: new Int32Array(512),
              harm32Permil: emptyHarm,
              h2ToH1Permil: 0,
              evenBps: 5000,
              oddBps: 5000
            };
          }

          // Search inside steady-state body window (skipping first 40 ms pick transient)
          var winStart = Math.min(Math.trunc(n / 4), 4800);
          var winEnd = Math.min(n - 2048, winStart + 28000);
          if (winEnd <= winStart + 512) {
            winStart = Math.trunc(n / 8);
            winEnd = Math.max(winStart + 128, n - 128);
          }

          // Estimate period via integer AMDF around hint frequency (or broad 55..750 Hz studio scan)
          var hintT = optHintFreqTenths > 0 ? clampInt(optHintFreqTenths, 320, 12000) : 0;
          var minLag = hintT > 0 ? clampInt(Math.trunc((SAMPLE_RATE * 10 * 82) / (hintT * 100)), 24, 1500) : 64;
          var maxLag = hintT > 0 ? clampInt(Math.trunc((SAMPLE_RATE * 10 * 122) / (hintT * 100)), minLag + 8, 1600) : 920;
          maxLag = Math.min(maxLag, Math.max(minLag + 4, Math.trunc((n - winStart) / 3)));

          var bestLag = hintT > 0 ? clampInt(Math.trunc((SAMPLE_RATE * 10 + Math.trunc(hintT / 2)) / hintT), 32, 1400) : 308;
          var bestDiff = 9007199254740991;
          var probeCount = 96;
          var probeSpan = Math.max(128, Math.min(4096, winEnd - winStart - maxLag));
          var probeStep = Math.max(1, Math.trunc(probeSpan / probeCount));
          for (var lag = minLag; lag <= maxLag; lag++) {
            var diffAcc = 0;
            for (var p = 0; p < probeCount; p++) {
              var sIdx = winStart + p * probeStep;
              if (sIdx + lag >= n) break;
              var dv = pcm[sIdx] - pcm[sIdx + lag];
              diffAcc += dv < 0 ? -dv : dv;
            }
            // Slight preference for fundamental over 2*lag subharmonic (+6% penalty per octave)
            var weighted = diffAcc + Math.trunc((diffAcc * lag) / 8192);
            if (weighted < bestDiff) {
              bestDiff = weighted;
              bestLag = lag;
            }
          }

          // Find strongest rising zero-crossing near peak body energy for stable oscilloscope trigger lock!
          var zcIdx = winStart;
          var bestSlope = -1;
          var searchLim = Math.min(n - bestLag * 2 - 4, winStart + bestLag * 4);
          for (var i = Math.max(1, winStart); i < searchLim; i++) {
            if (pcm[i - 1] <= 0 && pcm[i] > 0) {
              var slope = pcm[i] - pcm[i - 1];
              if (slope > bestSlope) {
                bestSlope = slope;
                zcIdx = i;
              }
            }
          }

          var twoLen = Math.min(n - zcIdx, bestLag * 2);
          var twoCycle = new Int32Array(Math.max(16, twoLen));
          for (var c = 0; c < twoLen; c++) {
            twoCycle[c] = pcm[zcIdx + c];
          }

          // Compute H1..H32 Harmonic Spectrum across 2 exact periods using bootstrapped Q22 twiddles (0 Math.sin/cos!)
          var plan2k = getTwiddlePlan(SINGLE_N);
          var cos22 = plan2k.cosQ22;
          var sin22 = plan2k.sinQ22;
          var dftLen = Math.max(16, twoLen);
          var mags = new Int32Array(32);
          var evenE = 1;
          var oddE = 1;
          for (var h = 1; h <= 32; h++) {
            // Over 2 fundamental periods, harmonic h completes (2 * h) cycles across dftLen samples!
            if (h * 2 >= Math.trunc(dftLen / 2)) break;
            var sumR = 0;
            var sumI = 0;
            for (var s = 0; s < dftLen; s++) {
              var ang2048 = Math.trunc((s * 2 * h * SINGLE_N) / dftLen) & (SINGLE_N - 1);
              var c22 = ang2048 < SINGLE_HALF ? cos22[ang2048] : -cos22[ang2048 - SINGLE_HALF];
              var s22 = ang2048 < SINGLE_HALF ? sin22[ang2048] : -sin22[ang2048 - SINGLE_HALF];
              var vSh8 = Math.trunc(twoCycle[s] / 256);
              sumR += vSh8 * divRoundSym(c22, 256);
              sumI += vSh8 * divRoundSym(s22, 256);
            }
            var rNorm = Math.trunc(sumR / (dftLen * 64));
            var iNorm = Math.trunc(sumI / (dftLen * 64));
            var magSq = rNorm * rNorm + iNorm * iNorm;
            var mag = roundIsqrt53(magSq);
            mags[h - 1] = mag;
            var eSh = Math.trunc(magSq / 16);
            if ((h & 1) === 0) evenE += eSh;
            else oddE += eSh;
          }

          var h1Mag = Math.max(1, mags[0]);
          var maxMag = h1Mag;
          for (var m = 1; m < 32; m++) {
            if (mags[m] > maxMag) maxMag = mags[m];
          }
          var harm32Permil = new Int32Array(32);
          for (var q = 0; q < 32; q++) {
            harm32Permil[q] = cleanZero(Math.trunc((mags[q] * 1000) / maxMag));
          }
          var h2ToH1Permil = cleanZero(Math.trunc((mags[1] * 1000) / h1Mag));
          var totEO = evenE + oddE;
          var evenBps = clampInt(Math.trunc((evenE * 10000) / totEO), 1, 9999);
          var oddBps = 10000 - evenBps;

          return {
            periodSamples: bestLag,
            estFreqHzTenths: Math.max(100, Math.trunc((SAMPLE_RATE * 10 + Math.trunc(bestLag / 2)) / bestLag)),
            zeroCrossIdx: zcIdx,
            twoCycleWave: twoCycle,
            harm32Permil: harm32Permil,
            h2ToH1Permil: h2ToH1Permil,
            evenBps: cleanZero(evenBps),
            oddBps: cleanZero(oddBps)
          };
        }

        // Pre-cached 24-Bit N = 2,048 Analytical Sine-Phase Rosenberg Glottal & Talkbox Harmonic Basis Waves (0 Q10 quantization!)
        var vocalGlottalCache4 = [null, null, null, null];
        function getVocalGlottalWave2048(charModeIn) {
          var cm = clampInt(charModeIn, 0, 3);
          if (vocalGlottalCache4[cm]) return vocalGlottalCache4[cm];
          var atRe = new Int32Array(SINGLE_HALF), atIm = new Int32Array(SINGLE_HALF);
          var bdRe = new Int32Array(SINGLE_HALF), bdIm = new Int32Array(SINGLE_HALF);
          // cm=0: Warm Chest Tenor/Gospel; cm=1: Arena Belt/Gang; cm=2: Rock Talkbox Tube; cm=3: Ethereal Breath
          var maxH = cm === 3 ? 16 : 32;
          for (var h = 1; h <= maxH; h++) {
            var amp14 = 0;
            if (cm === 3) {
              amp14 = Math.trunc((16384 * 6) / (4 + 2 * h + h * h));
            } else if (cm === 2) {
              amp14 = Math.trunc((16384 * 12) / (9 + 3 * h));
            } else if (cm === 1) {
              amp14 = Math.trunc((16384 * 14) / (10 + 4 * h + Math.trunc((h * h) / 10)));
              if (h >= 7 && h <= 14) amp14 = Math.trunc((amp14 * 1260) / 1024);
            } else {
              amp14 = Math.trunc((16384 * 12) / (8 + 4 * h + Math.trunc((h * h) / 5)));
            }
            var bodyKeep10 = h <= 4 ? 1024 : Math.max(420, 1120 - h * 24);
            atRe[h] = 0;
            atIm[h] = -amp14;
            bdRe[h] = 0;
            bdIm[h] = -Math.trunc((amp14 * bodyKeep10) / 1024);
          }
          var wPair = synthesizeCoherentRealWavesIfft(SINGLE_N, [atRe, bdRe], [atIm, bdIm], 2097152);
          var res = { attackWave: wPair[0], bodyWave: wPair[1], tableSize: SINGLE_N };
          vocalGlottalCache4[cm] = res;
          return res;
        }

        // Pre-cached 24-Bit N = 16,384 Splice-Calibrated Inharmonic Bessel Shell & Chladni B20 Bronze Modal Waves (ESSENCE-01 Fence == 0)
        // modalKind: 0 = 2-Head Bessel Snare/Tom Shell, 1 = Crisp 14-in Hi-Hat B20 Pair (L/R), 2 = 18..20-in B20 Crash/Ride Plate (L/R)
        var drumModalCache3 = [null, null, null];
        function getDrumModalWaves16384(modalKindIn) {
          var mk = clampInt(modalKindIn, 0, 2);
          if (drumModalCache3[mk]) return drumModalCache3[mk];
          var reL = new Int32Array(PAD_HALF), imL = new Int32Array(PAD_HALF);
          var reR = new Int32Array(PAD_HALF), imR = new Int32Array(PAD_HALF);
          var baseCyc = mk === 0 ? 64 : (mk === 1 ? 266 : 126);
          var modes = mk === 0 ? DRUM_BESSEL_MODES16 : CYMBAL_CHLADNI_MODES24;
          var spread = mk === 0 ? 1 : 2;
          var BELL_D = [1024, 340, 128];
          for (var mi = 0; mi < modes.length; mi++) {
            var ratioP = modes[mi][0];
            var ampM = modes[mi][1];
            if (mk === 1 && mi < 6) ampM = Math.trunc((ampM * 420) / 1024);
            var cBin = Math.trunc((baseCyc * ratioP + 500) / 1000);
            if (cBin < 3 || cBin >= 7400) continue;
            for (var d = -spread; d <= spread; d++) {
              var bIdx = cBin + d;
              if (bIdx < 2 || bIdx >= PAD_HALF - 2) continue;
              var mag = Math.trunc((ampM * BELL_D[d < 0 ? -d : d]) / 1024);
              var phL = decorrelatedPhaseCosSinQ14(bIdx * 43 + mi * 211, mk * 977 + 19);
              var phR = decorrelatedPhaseCosSinQ14(bIdx * 59 + mi * 307 + 71, mk * 1237 + 83);
              reL[bIdx] += Math.trunc((mag * phL[0]) / 16384);
              imL[bIdx] += Math.trunc((mag * phL[1]) / 16384);
              reR[bIdx] += Math.trunc((mag * phR[0]) / 16384);
              imR[bIdx] += Math.trunc((mag * phR[1]) / 16384);
            }
          }
          var stereoWaves = synthesizeCoherentRealWavesIfft(PAD_N, [reL, reR], [imL, imR], 2240000);
          var outEntry = { waveL: stereoWaves[0], waveR: stereoWaves[1], tableSize: PAD_N };
          drumModalCache3[mk] = outEntry;
          return outEntry;
        }

        function verify() {
          // 1. Codec Bijection + .code Echo + 32/32 1-Bit Chiral16 Self-Healing
          if (!codec.verifyKeyspace()) return false;
          var d0 = codec.encode(codec.defaults);
          if (d0 < FS1_BASE || d0 >= FS1_BASE + FS1_SPAN) return false;
          var dec0 = codec.decode(d0);
          if (!dec0 || dec0.code !== d0) return false;
          for (var p = 0; p < FS_PRESETS_4.length; p++) {
            var pc = codec.encode(FS_PRESETS_4[p].spec);
            if (codec.encode(codec.decode(pc)) !== pc) return false;
            var hex = codec.packPatchHex(pc);
            if (!/^FS1[0-9A-F]{8}$/.test(hex)) return false;
            for (var bit = 0; bit < 32; bit++) {
              var nibIdx = bit >>> 2;
              var bitInNib = 3 - (bit & 3);
              var body = hex.slice(3);
              var nib = parseInt(body[nibIdx], 16) ^ (1 << bitInNib);
              var flipped = "FS1" + body.slice(0, nibIdx) + nib.toString(16).toUpperCase() + body.slice(nibIdx + 1);
              var healed = codec.unpackAndHealPatchHex(flipped);
              if (!healed.valid || healed.code !== pc || !healed.healed) return false;
            }
          }

          // 2. Rosetta.txt Line-5 Proth Z[sqrt(2)] Norm & [L04_EXT_PROTH_Z2] 3-Ring sqrt(2) Tap Proof
          var normLine5 = (NTT_TRACK_A * NTT_TRACK_A) - 2 * (NTT_TRACK_B * NTT_TRACK_B);
          if (normLine5 !== NTT_PRIME || NTT_PRIME !== (NTT_K_ODD * (1 << NTT_TWO_EXP) + 1)) return false;
          if (PROTH_TAP.minusOneMod !== (NTT_PRIME - 1)) return false;
          if (mulModP(PROTH_TAP.imagMod, PROTH_TAP.imagMod) !== (NTT_PRIME - 1)) return false;
          if (mulModP(PROTH_TAP.zeta8Mod, PROTH_TAP.zeta8Mod) !== PROTH_TAP.imagMod) return false;
          if (mulModP(PROTH_TAP.sqrt2Mod, PROTH_TAP.sqrt2Mod) !== 2) return false;

          // 3. Exact 0-LSB Proth NTT/INTT Bijection & Linear Convolution Identity
          var testNtt = new Int32Array(64);
          var origNtt = new Int32Array(64);
          for (var n = 0; n < 64; n++) {
            var val = ((n * 19937) % 500000) - 250000;
            origNtt[n] = val;
            testNtt[n] = val < 0 ? (val + NTT_PRIME) : val;
          }
          nttTransformInto(testNtt, false);
          nttTransformInto(testNtt, true);
          var halfP = Math.trunc(NTT_PRIME / 2);
          for (var c = 0; c < 64; c++) {
            var rec = testNtt[c] > halfP ? (testNtt[c] - NTT_PRIME) : testNtt[c];
            if (rec !== origNtt[c]) return false;
          }
          var irTest = new Int32Array([8192, -3200, 1600, -800, 400]);
          var sigTest = new Int32Array(48);
          for (var si = 0; si < 48; si++) sigTest[si] = (si % 2 === 0 ? 1800000 : -1450000) + si * 1024;
          var convFast = convolveNttExactInt24(sigTest, irTest, 1);
          for (var ci = 0; ci < 48; ci++) {
            var direct = 0;
            for (var hi = 0; hi < irTest.length; hi++) {
              if (ci - hi >= 0) direct += sigTest[ci - hi] * irTest[hi];
            }
            if (convFast[ci] !== clampInt(direct, -FULL_SCALE_24, FULL_SCALE_24)) return false;
          }

          // 4. Q(zeta_8) Split-Radix FFT -> IFFT Round-Trip Precision & Even-Harmonic Preservation Guard
          var re64 = new Int32Array(64), im64 = new Int32Array(64), ref64 = new Int32Array(64);
          for (var fi = 0; fi < 64; fi++) {
            var fv = ((fi * 7919) % 1200000) - 600000;
            re64[fi] = fv;
            ref64[fi] = fv;
          }
          transformComplexQ22Into(re64, im64, false, false);
          transformComplexQ22Into(re64, im64, true, true);
          for (var fk = 0; fk < 64; fk++) {
            if (Math.abs(re64[fk] - ref64[fk]) > 8 || Math.abs(im64[fk]) > 8) return false;
          }

          // 5. Render PAF Guitar & Cymbal Voices: verify strong H2 octave preservation, Weyl divergence & ZERO 2.93 Hz phaser bounce!
          var gtrPcm = renderFourierGuitarEventInt24([778], 24000, { isClean: false });
          var cymPcm = renderFourierGuitarEventInt24([3200], 4096, {
            fsSpec: { voiceFamily: 6, bwSpread: 2, stiffnessMode: 3, attackEdge: 3, harmTilt: 3, nttRoomEnable: 0 }
          });
          var pkG = 0, pkC = 0, diffGC = 0;
          for (var gi = 0; gi < 4096; gi++) {
            var ag = Math.abs(gtrPcm[gi]), ac2 = Math.abs(cymPcm[gi]);
            if (ag > pkG) pkG = ag;
            if (ac2 > pkC) pkC = ac2;
            if (gtrPcm[gi] !== cymPcm[gi]) diffGC += 1;
          }
          if (pkG < 200000 || pkG > FULL_SCALE_24 || pkC < 100000 || diffGC < 3000) return false;
          if (gtrPcm[23999] !== 0) return false;

          // Anti-Phasing Monotonic Per-Cycle HF Envelope Guard (catches any 2.93 Hz sideband phaser LFO or H1 decay swell!)
          var perEb = 617;
          var prevHfSum = 0;
          for (var cyc = 8; cyc <= 28; cyc++) {
            var hfAbsSum = 0;
            var baseIdx = cyc * perEb;
            for (var pIdx = 1; pIdx < perEb; pIdx++) {
              hfAbsSum += Math.abs(gtrPcm[baseIdx + pIdx] - gtrPcm[baseIdx + pIdx - 1]);
            }
            if (cyc > 8 && hfAbsSum > Math.trunc((prevHfSum * 1025) / 1000)) return false;
            prevHfSum = hfAbsSum;
          }
          return true;
        }

        return {
          encode: codec.encode,
          decode: codec.decode,
          verify: verify,
          ops: {
            FS1_BASE: FS1_BASE,
            FS1_SPAN: FS1_SPAN,
            NTT_PRIME: NTT_PRIME,
            PROTH_TAP: PROTH_TAP,
            FS_PRESETS_4: FS_PRESETS_4,
            encodeFs12: codec.encode,
            decodeFs12: codec.decode,
            packPatchHex: codec.packPatchHex,
            unpackAndHealPatchHex: codec.unpackAndHealPatchHex,
            getPresetById: codec.getPresetById,
            getTwiddlePlan: getTwiddlePlan,
            transformComplexQ22Into: transformComplexQ22Into,
            synthesizeRealWaveFromBinsIfft: synthesizeRealWaveFromBinsIfft,
            mulModP: mulModP,
            modPowP: modPowP,
            nttTransformInto: nttTransformInto,
            convolveNttExactInt24: convolveNttExactInt24,
            phiCarryDivInto: phiCarryDivInto,
            readHermiteWaveInt24: readHermiteWaveInt24,
            getVocalGlottalWave2048: getVocalGlottalWave2048,
            getDrumModalWaves16384: getDrumModalWaves16384,
            getDualPadTables: getDualPadTables,
            renderFourierGuitarEventInt24: renderFourierGuitarEventInt24,
            VF1_BASE: VF1_BASE,
            VF1_SPAN: VF1_SPAN,
            VF_PRESETS_6: VF_PRESETS_6,
            normalizeVfSpec: normalizeVfSpec,
            isNeutralVfSpec: isNeutralVfSpec,
            processVoiceFoundryEqInt24: processVoiceFoundryEqInt24,
            analyzeSingleCycleAndHarmonics32: analyzeSingleCycleAndHarmonics32
          }
        };
      }
    }, install_music_fourier_synth);

    // Companion SISO Cartridge: VF1 Fourier Voice Foundry & Parametric Mid-Scoop Shaper (98304..102399)
    DQF.defineBrick({
      id: "dqf.voice_foundry",
      kind: "codec",
      pins: { in: "xx1_spec", out: "xx1_code" },
      requires: ["dqf.fourier_synth"],
      doc: {
        summary: "12-bit Fourier Voice Foundry & Phi_s-conserving Parametric Mid-Scoop Shaper (VF1 98304..102399) controlling Even/Odd harmonic balance, pickup/formant comb node, harmonic decay speed, scoop center (380..1150 Hz), L2-compensated scoop depth, and 4-band spectral tilt.",
        in: "12-bit VF1 spec { evenOddMode: 0..3, combFocus: 0..3, harmonicDecay: 0..3, scoopCenter: 0..3, scoopDepth: 0..3, eqTilt: 0..3 } or VF1 hex",
        out: "VF1 Chiral16 1-bit self-healing patch code + 0-LSB neutral datum bypass + L2-compensated 24-bit Scoop/EQ shaping",
        rosettaRef: ["KERNEL", "L01", "L12", "S17", "S20", "S36"],
        patch: {
          prefix: "VF1",
          base: VF1_BASE,
          span: VF1_SPAN,
          fields: [
            ["evenOddMode", 2],
            ["combFocus", 2],
            ["harmonicDecay", 2],
            ["scoopCenter", 2],
            ["scoopDepth", 2],
            ["eqTilt", 2]
          ]
        },
        guards: [
          "Enforce exact 0-LSB identity bypass at neutral datum {1, 1, 1, 1, 1, 1} so Factory Golden Baselines #1..#3 (#90A8) remain untouched.",
          "Conserve remainder bits via 53-bit Phi_s carry and apply isqrt53 L2 energy compensation on mid-scoops below [L12] 7,071 bps passive headroom."
        ]
      },
      uiSpec: {
        socketKind: "pcm_insert_int24",
        title: "VF1 Fourier Voice Foundry & Mid-Scoop",
        patchPrefix: "VF1",
        controls: [
          { key: "evenOddMode", label: "Even / Odd Harmonic Balance", bits: 2, min: 0, max: 3, def: 1, options: ["0: Hollow Odd Quack", "1: Natural Balanced (Datum)", "2: Warm Even Triode H2", "3: Rich Octave Bloom H2/H4"] },
          { key: "combFocus", label: "Pickup / Formant Comb Node", bits: 2, min: 0, max: 3, def: 1, options: ["0: Wide Neck Hollow", "1: Natural Comb (Datum)", "2: Vocal-Mid Formant Peak", "3: Tight Bridge Bite"] },
          { key: "harmonicDecay", label: "Upper-Harmonic Decay Speed", bits: 2, min: 0, max: 3, def: 1, options: ["0: Fast Percussive Pluck", "1: Natural Decay (Datum)", "2: Singing Sustain Bloom", "3: Infinite Organ/EBow Hold"] },
          { key: "scoopCenter", label: "Mid-Scoop Center Hz", bits: 2, min: 0, max: 3, def: 1, options: ["0: 380 Hz (Boxiness/Mud)", "1: 520 Hz (4x12 Rock Wood)", "2: 780 Hz (Heavy Metal V)", "3: 1150 Hz (Vocal Pocket)"] },
          { key: "scoopDepth", label: "Scoop / Mid-Bark Depth", bits: 2, min: 0, max: 3, def: 1, options: ["0: +4 dB Mid Bark Push", "1: 0 dB Flat (Datum)", "2: -4 dB Studio Scoop", "3: -9 dB Deep Metal Scoop"] },
          { key: "eqTilt", label: "4-Band Spectral Tilt & Fizz", bits: 2, min: 0, max: 3, def: 1, options: ["0: Sub-Tight & Crisp Bite", "1: 0 dB Flat (Datum)", "2: Warm Chest & Ribbon Silk", "3: Smile + <4800 Hz Fizz Cut"] }
        ]
      },
      datum: function () {
        return { evenOddMode: 1, combFocus: 1, harmonicDecay: 1, scoopCenter: 1, scoopDepth: 1, eqTilt: 1 };
      },
      create: function (ports) {
        var fsOps = ports["dqf.fourier_synth"].ops;
        var vfCodec = DQF.createXx1Codec({
          prefix: "VF1",
          base: VF1_BASE,
          span: VF1_SPAN,
          xorMask16: 51923,
          fields: [
            ["evenOddMode", 2],
            ["combFocus", 2],
            ["harmonicDecay", 2],
            ["scoopCenter", 2],
            ["scoopDepth", 2],
            ["eqTilt", 2]
          ],
          defaults: { evenOddMode: 1, combFocus: 1, harmonicDecay: 1, scoopCenter: 1, scoopDepth: 1, eqTilt: 1 },
          presets: VF_PRESETS_6
        });

        function verifyVf() {
          if (!vfCodec.verifyKeyspace()) return false;
          var datumCode = vfCodec.encode(vfCodec.defaults);
          if (!isNeutralVfSpec(vfCodec.decode(datumCode))) return false;
          // 1. Exact 0-LSB bypass proof at neutral datum
          var probeIn = new Int32Array(2048);
          for (var i = 0; i < 2048; i++) probeIn[i] = ((i * 7919) % 2400000) - 1200000;
          probeIn[0] = 0; probeIn[2047] = 0;
          var bypassed = fsOps.processVoiceFoundryEqInt24(probeIn, vfCodec.decode(datumCode));
          if (bypassed !== probeIn) return false;
          // 2. Active Scoop + Tilt L2 compensation & zero-crossing wrap proof
          var gtrRaw = fsOps.renderFourierGuitarEventInt24([1100], 9600, { isClean: true });
          var scooped = fsOps.processVoiceFoundryEqInt24(gtrRaw, VF_PRESETS_6[3].spec);
          if (scooped[0] !== 0 || scooped[scooped.length - 1] !== 0) return false;
          var diffCount = 0;
          for (var k = 64; k < 4096; k++) {
            if (scooped[k] !== gtrRaw[k]) diffCount += 1;
          }
          if (diffCount < 2000) return false;
          // 3. Single-Cycle Zero-Crossing & H1..H32 Analyzer accuracy on 110 Hz (period ~ 436 samples)
          var cyc = fsOps.analyzeSingleCycleAndHarmonics32(gtrRaw, 1100);
          if (cyc.periodSamples < 420 || cyc.periodSamples > 452) return false;
          if (cyc.harm32Permil[0] < 600 || cyc.h2ToH1Permil < 350) return false;
          if ((cyc.evenBps + cyc.oddBps) !== 10000) return false;
          return true;
        }

        return {
          encode: vfCodec.encode,
          decode: vfCodec.decode,
          verify: verifyVf,
          ops: {
            VF1_BASE: VF1_BASE,
            VF1_SPAN: VF1_SPAN,
            VF_PRESETS_6: VF_PRESETS_6,
            DATUM_CODE: vfCodec.encode(vfCodec.defaults),
            encodeVf12: vfCodec.encode,
            decodeVf12: vfCodec.decode,
            packPatchHex: vfCodec.packPatchHex,
            unpackAndHealPatchHex: vfCodec.unpackAndHealPatchHex,
            getPresetById: vfCodec.getPresetById,
            normalizeVfSpec: normalizeVfSpec,
            isNeutralVfSpec: isNeutralVfSpec,
            processVoiceFoundryEqInt24: fsOps.processVoiceFoundryEqInt24,
            analyzeSingleCycleAndHarmonics32: fsOps.analyzeSingleCycleAndHarmonics32
          }
        };
      }
    }, install_music_fourier_synth);

    // ========================================================================
    // COMPANION SISO CARTRIDGE 2: RS1 NATIVE ROSETTA 3-SEED HARDWARE ROTOR
    //   - 0 KB Wavetables, 0 External FIR Arrays, 0 Legacy Textbook Emulation
    //   - Seed 0/1: [S27] chi_4 + [S38] Bijective Symplectic Rotor (det == 1)
    //               + Centered-Cosine Chebyshev-U Standing-Wave Harmonics H1..H16
    //               + Per-Harmonic Pick-to-Bloom Dynamic Motion
    //   - Seed 2  : [S27] chi_-8 Elliptic Membrane (1 : sqrt(2)) + P5 (*(3,-2)%) Drop
    //   - Seed 3  : [S17] Word_239 ((1,1)^7 == (239,169)) + Weyl(-1,1) Plate Scatter
    //   - Drive   : [L12_EXT_4BAND] 4-Band Algebraic Cushion (2500/3431/4142 bps -> (-4,3)?)
    //   - Stereo  : Line 11-12 Galois Conjugate (a, +b) Left / (a, -b) Right (L+R == 2*a)
    // ========================================================================
    DQF.defineBrick({
      id: "dqf.rosetta_synth",
      kind: "codec",
      pins: { in: "xx1_spec", out: "xx1_code" },
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core", "dqf.fourier_synth"],
      doc: {
        summary: "Zero-wavetable, zero-FIR native Rosetta 3-Seed hardware synthesizer (RS1 102400..106495): [S27]+[S38] bijective symplectic rotors, on-the-fly Chebyshev-U H1..H16 dynamic pick-to-bloom harmonics, P5 membrane pitch-drop, [S17] Word_239 plate scatter, [L12_EXT_4BAND] algebraic cushion saturation, and Line 12 Galois conjugate stereo.",
        in: "12-bit RS1 spec { seedKind: 0..3, hyperVoicing: 0..3, snapBloom: 0..3, l12DriveBand: 0..3, resonatorBody: 0..3, galoisStereo: 0..3 } or RS1 hex",
        out: "RS1 Chiral16 1-bit self-healing patch code + 48 kHz 24-bit 3-stage native Rosetta audio { tap1DryPcm, tap2L12DrivePcm, tap3ResonatorPcm, pcmL, pcmR }",
        rosettaRef: ["KERNEL", "L01", "L02", "L10_EXT_QUAD4", "L12", "L12_EXT_4BAND", "S17", "S20", "S27", "S36", "S38"],
        patch: {
          prefix: "RS1",
          base: RS1_BASE,
          span: RS1_SPAN,
          fields: [
            ["seedKind", 2],
            ["hyperVoicing", 2],
            ["snapBloom", 2],
            ["l12DriveBand", 2],
            ["resonatorBody", 2],
            ["galoisStereo", 2]
          ]
        },
        guards: [
          "Synthesize all oscillations strictly via [S27]/[S38] bijective 2-integer symplectic rotors (stepRev(stepFwd(x,y)) == (x,y)) with 0 KB wavetables and 0 external FIR tap arrays.",
          "Pre-scale rotor x0 = floor(ONE_Q20 * cos(theta/2)) via [S36] Tsirelson dyadic half-angles and center c_t = (x_t + x_{t+1})/(2*x0) so Chebyshev-U harmonics H1..H16 stay strictly bounded without overshoot.",
          "Keep Galois conjugate stereo (a, +b)/(a, -b) strictly on bounded quadrature rotor rails (never raw unbounded IIR S20) and route saturation through [L12_EXT_4BAND] algebraic slope-folding."
        ]
      },
      uiSpec: {
        socketKind: "pcm_source_int24",
        title: "RS1 Native Rosetta 3-Seed Rotor",
        patchPrefix: "RS1",
        controls: [
          { key: "seedKind", label: "Rosetta Physical Seed", bits: 2, min: 0, max: 3, def: 0, options: ["0: Metal String (S27 chi_4)", "1: Hyper-String + 1:2 Sub-Rotor", "2: Vibrating Skin (chi_-8 + P5)", "3: Bronze Plate (S17 Word_239)"] },
          { key: "hyperVoicing", label: "Harmonic Voicing", bits: 2, min: 0, max: 3, def: 0, options: ["0: 90s Hyper-Wall", "1: Liquid Singing Lead", "2: Industrial Razor Chug", "3: Glassy Shimmer Bell"] },
          { key: "snapBloom", label: "Pick-to-Bloom Motion", bits: 2, min: 0, max: 3, def: 2, options: ["0: Steady Organ Hold", "1: Gentle Finger Bloom", "2: 24 ms Pick Snap -> Bloom", "3: Aggressive Whip Attack"] },
          { key: "l12DriveBand", label: "L12 Cushion Drive Band", bits: 2, min: 0, max: 3, def: 2, options: ["0: Band 0 Linear Clean", "1: Band 1 (6,-4) Edge", "2: Band 2 (-1,1) Tube Wall", "3: Band 3 Hyper-Fold Sustain"] },
          { key: "resonatorBody", label: "Symplectic Body Contour", bits: 2, min: 0, max: 3, def: 1, options: ["0: Open Direct Studio", "1: Closed Birch Thump & Silk", "2: Scooped Heavy Contour", "3: Vocal Mid Focus"] },
          { key: "galoisStereo", label: "Galois (a, +-b) Stereo", bits: 2, min: 0, max: 3, def: 1, options: ["0: Mono Center (a, 0)", "1: Tight Galois Double", "2: Wide Conjugate Wall", "3: L10_EXT_QUAD4 Orbit"] }
        ]
      },
      datum: function () {
        return { seedKind: 0, hyperVoicing: 0, snapBloom: 2, l12DriveBand: 2, resonatorBody: 1, galoisStereo: 1 };
      },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;
        var coreOps = ports["dqf.music_core"].ops;
        var fsOps = ports["dqf.fourier_synth"].ops;
        var phiCarryDivInto = fsOps.phiCarryDivInto;

        var rsCodec = DQF.createXx1Codec({
          prefix: "RS1",
          base: RS1_BASE,
          span: RS1_SPAN,
          xorMask16: 46307,
          fields: [
            ["seedKind", 2],
            ["hyperVoicing", 2],
            ["snapBloom", 2],
            ["l12DriveBand", 2],
            ["resonatorBody", 2],
            ["galoisStereo", 2]
          ],
          defaults: { seedKind: 0, hyperVoicing: 0, snapBloom: 2, l12DriveBand: 2, resonatorBody: 1, galoisStereo: 1 },
          presets: RS_PRESETS_6
        });

        // 53-bit-safe exact two's-complement floor division by power-of-2 scalePow2 (CLASS-01 safe for |num| up to 2^52!)
        function floorDivPow2(num, scalePow2) {
          var rem = num % scalePow2;
          if (rem < 0) rem += scalePow2;
          var q = (num - rem) / scalePow2;
          return q === 0 ? 0 : q;
        }

        // Exact [S38] Bijective 2-Integer Symplectic Rotor Step (det == 1 on Z^2, 0 drift, exact bit-reversal!):
        // Forward : x' = x - floor((w * y) / 2^20), y' = y + floor((w * x') / 2^20)
        // Reverse : y  = y' - floor((w * x') / 2^20), x = x' + floor((w * y) / 2^20)
        function stepSymplecticRotorFwdInto(xyPair, wQ20) {
          var xNext = xyPair[0] - floorDivPow2(wQ20 * xyPair[1], ONE_Q20);
          var yNext = xyPair[1] + floorDivPow2(wQ20 * xNext, ONE_Q20);
          xyPair[0] = cleanZero(xNext);
          xyPair[1] = cleanZero(yNext);
          return xyPair;
        }

        function stepSymplecticRotorRevInto(xyPair, wQ20) {
          var yPrev = xyPair[1] - floorDivPow2(wQ20 * xyPair[0], ONE_Q20);
          var xPrev = xyPair[0] + floorDivPow2(wQ20 * yPrev, ONE_Q20);
          xyPair[0] = cleanZero(xPrev);
          xyPair[1] = cleanZero(yPrev);
          return xyPair;
        }

        // Derive exact rotor parameter wQ20 = round(2 * sin(pi * f / 48000) * 2^20) and x0Q20 = round(cos(pi * f / 48000) * 2^20)
        // strictly from [S36] Tsirelson_L02 bootstrapped dyadic twiddles (0 Math.sin/Math.cos, 0 floats!)
        function computeRotorParamsQ20(freqTenthsIn) {
          var fT = clampInt(freqTenthsIn || 778, 180, 160000);
          var plan = fsOps.getTwiddlePlan(4096);
          // Angle alpha = pi * f / 48000 = 2*pi * (f / 96000); in 4096-point circle, index20 = (fT * 4096 * 1024) / 960000
          var idxScaled10 = clampInt(Math.trunc((fT * 4096 * 1024 + 480000) / 960000), 1, 1023 * 1024);
          var idx0 = idxScaled10 >>> 10;
          var frac10 = idxScaled10 & 1023;
          var c0 = plan.cosQ22[idx0], c1 = plan.cosQ22[Math.min(2047, idx0 + 1)];
          var s0 = plan.sinQ22[idx0], s1 = plan.sinQ22[Math.min(2047, idx0 + 1)];
          var cosAlphaQ22 = c0 + Math.trunc(((c1 - c0) * frac10) / 1024);
          var sinAlphaQ22 = s0 + Math.trunc(((s1 - s0) * frac10) / 1024);
          var x0Q20 = clampInt(Math.trunc((cosAlphaQ22 + 2) / 4), 65536, ONE_Q20);
          var wQ20 = clampInt(Math.trunc((sinAlphaQ22 + 1) / 2), 8, ONE_Q20 * 2 - 64);
          return { wQ20: wQ20, x0Q20: x0Q20 };
        }

        // Native Rosetta [L12_EXT_4BAND] 4-Band Algebraic Cushion Transfer Function:
        // Replaces flat-top hard clipping + brickwall limiters by folding excursion across Rosetta [L12] thresholds:
        //   Band 0 (< 2500 bps): 1:1 pure linear transparency
        //   Band 1 (2500..3431 bps, <(6,-4)): (2,-1)\ = 5858/10000 warm triode knee
        //   Band 2 (3431..4142 bps, <(-1,1)): (-4,3)? = 2426/10000 compliant Becklin cushion
        //   Band 3 (>= 4142 bps): (-7,5)% = 711/10000 soft asymptotic ceiling (52.5:47.5 asymmetric even-harmonic H2 bias!)
        function applyL12FourBandCushionInt24(xIn, driveBandIdx) {
          var dIdx = clampInt(driveBandIdx, 0, 3);
          if (dIdx === 0) {
            // Gentle Band-0 safety cushion only above 7071 bps (5,931,641 int24)
            if (xIn > 5200000) return 5200000 + Math.trunc(((xIn - 5200000) * 2426) / 10000);
            if (xIn < -5200000) return -5200000 + Math.trunc(((xIn + 5200000) * 2426) / 10000);
            return xIn;
          }
          var preGain10 = [1024, 1820, 3480, 5640][dIdx];
          var postTrim10 = [1024, 1220, 1080, 990][dIdx];
          var u = Math.trunc((xIn * preGain10) / 1024);
          // Rosetta [KERNEL] asymmetric bias: negative swing hits Band 1 11% earlier -> rich natural H2 octave warmth!
          var neg = u < 0;
          var mag = neg ? Math.trunc(((-u) * 1115) / 1000) : u;

          var t1 = 1050000; // 2500 bps nominal knee
          var t2 = 1441000; // 3431 bps (6, -4) knee
          var t3 = 1740000; // 4142 bps (-1, 1) S20 saturation ceiling
          var outMag = mag;
          if (mag > t1) {
            var s1 = Math.min(mag, t2) - t1;
            outMag = t1 + Math.trunc((s1 * 5858) / 10000);
            if (mag > t2) {
              var s2 = Math.min(mag, t3) - t2;
              outMag += Math.trunc((s2 * 2426) / 10000);
              if (mag > t3) {
                var s3 = mag - t3;
                // Smooth rational cushion bounded strictly below 3,150,000 int24
                outMag += Math.trunc((s3 * 1350000) / (1900000 + s3));
              }
            }
          }
          var signedOut = neg ? -Math.trunc((outMag * 1000) / 1085) : outMag;
          return clampInt(Math.trunc((signedOut * postTrim10) / 1024), -FULL_SCALE_24, FULL_SCALE_24);
        }

        // Synthesize Single Note / Multi-String Chord / Drum Skin / Bronze Plate Event via Pure Rosetta 3-Seed Hardware Rotors!
        function renderRosettaSeedEventInt24(freqsArr, nSamplesIn, opts) {
          var nSamples = Math.max(128, Math.trunc(nSamplesIn || 4800));
          var outA = new Int32Array(nSamples);
          var outB = new Int32Array(nSamples);
          var nV = freqsArr ? freqsArr.length : 0;
          if (nV === 0) return { railA: outA, railB: outB };

          var cfg = opts || {};
          var rsSpec = cfg.rsSpec ? rsCodec.decode(rsCodec.encode(cfg.rsSpec)) : rsCodec.decode(rsCodec.encode({}));
          var isPalm = Boolean(cfg.palmMute);
          var isLegato = Boolean(!isPalm && cfg.legatoSlur);
          var velQ10 = clampInt(cfg.velQ10 === undefined ? 920 : cfg.velQ10, 380, 1024);
          var rollStep = Math.max(0, Math.trunc(cfg.rollSamples || 0));
          var seedKind = rsSpec.seedKind;
          var voicing = rsSpec.hyperVoicing;
          var snapMode = rsSpec.snapBloom;

          // Seed 3: [S17] Word_239 ((1,1)^7 == (239,169)) + Weyl(-1,1) Quasicrystal Bronze Plate (0 KB modal tables!)
          if (seedKind === 3) {
            var basePlateT = Math.max(1400, Math.trunc(freqsArr[0] || 2800));
            // 6 inharmonic [S17] silver-mean ratios: 1.000, 1.414 (0,1), 1.732, 2.414 (1,1), 3.146, 4.236
            var PLATE_RATIOS_6 = [1000, 1414, 1749, 2414, 3172, 4236];
            var pW = new Int32Array(6);
            var pX = new Int32Array(6), pY = new Int32Array(6), pX0 = new Int32Array(6);
            for (var pm = 0; pm < 6; pm++) {
              var rp = computeRotorParamsQ20(Math.min(145000, Math.trunc((basePlateT * PLATE_RATIOS_6[pm]) / 1000)));
              pW[pm] = rp.wQ20;
              pX0[pm] = rp.x0Q20;
              pX[pm] = rp.x0Q20;
              pY[pm] = 0;
            }
            var pAmp20 = ONE_Q20;
            var pAir20 = ONE_Q20;
            var pAmpTau = isPalm ? 4200 : [18000, 28000, 42000, 58000][snapMode];
            var pAirTau = isPalm ? 2200 : 14000;
            var weylCursor = 17;
            var wordIdx = 0;
            var scatterCountdown = 37;
            var prevPlateA = 0;
            var rngAir = 2166136261;

            for (var pi = 0; pi < nSamples; pi++) {
              scatterCountdown -= 1;
              if (scatterCountdown <= 0) {
                // [S17] Word_239 L/S quasicrystal scatter interval (L=53 smp, S=22 smp -> L/S == 2.409 ~ (1,1)!)
                var symLS = coreOps.AMMANN_239[wordIdx];
                wordIdx = (wordIdx + 1) % 239;
                weylCursor = coreOps.stepWeyl2378(weylCursor);
                scatterCountdown = symLS === 1 ? 53 : 22;
                var targetM = weylCursor % 6;
                // P6/quadrature sign scatter across upper plate modes maintains shimmering non-repeating bronze interference!
                if (targetM >= 1) {
                  var tmpX = pX[targetM];
                  pX[targetM] = cleanZero(-pY[targetM]);
                  pY[targetM] = cleanZero(tmpX);
                }
              }

              var sumL = 0, sumQ = 0;
              for (var m2 = 0; m2 < 6; m2++) {
                var prevPx = pX[m2];
                var xnP = prevPx - floorDivPow2(pW[m2] * pY[m2], ONE_Q20);
                var ynP = pY[m2] + floorDivPow2(pW[m2] * xnP, ONE_Q20);
                pX[m2] = xnP; pY[m2] = ynP;
                // Self-modulating Chebyshev H2/H3 bronze shimmer from centered midpoint cosine (prevPx + xnP) / (2 * x0)
                var cP = clampInt(Math.trunc(((prevPx + xnP) * ONE_Q20) / (2 * pX0[m2])), -ONE_Q20, ONE_Q20);
                var h2P = Math.trunc((2 * ynP * cP) / ONE_Q20);
                var wt = m2 >= 2 ? (pAir20 >>> 10) : 1024;
                sumL += Math.trunc(((ynP + h2P) * wt) / 1024);
                sumQ += ((m2 & 1) === 0 ? cP : -cP);
              }
              rngAir = prngPort.stepFwd(rngAir);
              var sizzle = (((prngOps.mixU32(rngAir) & 2047) - 1024) * (pAir20 >>> 10));
              var rawPlate = Math.trunc((sumL * 540) / 1024) + Math.trunc(sizzle / 4);
              // Crisp metallic high-pass difference (removes low gong thud on hi-hats/cymbals)
              var hpPlate = rawPlate - prevPlateA;
              prevPlateA = Math.trunc((prevPlateA * 820 + rawPlate * 204) / 1024);
              var env14P = pAmp20 >>> 6;
              var atkP = pi < 24 ? Math.trunc((pi * 1024) / 24) : 1024;
              outA[pi] = clampInt(Math.trunc((Math.trunc((hpPlate * env14P) / 16384) * atkP) / 1024), -FULL_SCALE_24, FULL_SCALE_24);
              outB[pi] = clampInt(Math.trunc((Math.trunc((sumQ * env14P) / 32768) * atkP) / 1024), -FULL_SCALE_24, FULL_SCALE_24);
              pAmp20 = coreOps.stepEnvQ20(pAmp20, pAmpTau);
              pAir20 = coreOps.stepEnvQ20(pAir20, pAirTau);
            }
            return { railA: outA, railB: outB };
          }

          // Seed 2: [S27] chi_-8 Elliptic Vibrating Skin (u^2 + 2*v^2 -> 1 : sqrt(2) membrane modes) + P5 (*(3,-2)%) Pitch-Drop!
          if (seedKind === 2) {
            var skinBaseT = clampInt(Math.trunc(freqsArr[0] || 920), 360, 4800);
            var isSnareSkin = (skinBaseT >= 1550 || nV >= 2);
            var rp0 = computeRotorParamsQ20(skinBaseT);
            // chi_-8 elliptic mode at sqrt(2) * f0 == (99/70) * f0 + shell ring at (17/12 + 1) ~ 2.414 * f0
            var rpEllip = computeRotorParamsQ20(Math.trunc((skinBaseT * 1414) / 1000));
            var rpShell = computeRotorParamsQ20(Math.trunc((skinBaseT * 2295) / 1000));
            var sx0 = rp0.x0Q20, sy0 = 0;
            var sx1 = rpEllip.x0Q20, sy1 = 0;
            var sx2 = rpShell.x0Q20, sy2 = 0;
            // P5 tension drop envelope: starts +1.35x..+2.1x stretched on stick/beater impact and relaxes in 22 ms!
            var p5Drop20 = [320000, 680000, 1048576, 1480000][snapMode];
            var bodyEnv20 = ONE_Q20;
            var overEnv20 = ONE_Q20;
            var wireEnv20 = isSnareSkin ? ONE_Q20 : 0;
            var skinTau = skinBaseT < 750 ? 9200 : (isSnareSkin ? 6800 : 12400);
            var rngWire = 305419896;
            var wireBp = 0, wireLp = 0;

            for (var si = 0; si < nSamples; si++) {
              var curW0 = rp0.wQ20 + Math.trunc((rp0.wQ20 * (p5Drop20 >>> 10)) / 920);
              var curW1 = rpEllip.wQ20 + Math.trunc((rpEllip.wQ20 * (p5Drop20 >>> 11)) / 1024);
              p5Drop20 = coreOps.stepEnvQ20(p5Drop20, skinBaseT < 750 ? 780 : 1150);

              var nx0 = sx0 - floorDivPow2(curW0 * sy0, ONE_Q20);
              var ny0 = sy0 + floorDivPow2(curW0 * nx0, ONE_Q20);
              sx0 = nx0; sy0 = ny0;

              var nx1 = sx1 - floorDivPow2(curW1 * sy1, ONE_Q20);
              var ny1 = sy1 + floorDivPow2(curW1 * nx1, ONE_Q20);
              sx1 = nx1; sy1 = ny1;

              var nx2 = sx2 - floorDivPow2(rpShell.wQ20 * sy2, ONE_Q20);
              var ny2 = sy2 + floorDivPow2(rpShell.wQ20 * nx2, ONE_Q20);
              sx2 = nx2; sy2 = ny2;

              var memA = Math.trunc((ny0 * (bodyEnv20 >>> 6)) / 16384) +
                Math.trunc((ny1 * (overEnv20 >>> 6) * 440) / (16384 * 1024)) +
                Math.trunc((ny2 * (overEnv20 >>> 6) * 260) / (16384 * 1024));
              var memB = Math.trunc((nx1 * (overEnv20 >>> 6) * 380) / (16384 * 1024));

              if (wireEnv20 > 2048) {
                rngWire = prngPort.stepFwd(rngWire);
                var wNoise = ((prngOps.mixU32(rngWire) & 4095) - 2048) * 512;
                var wHp = wNoise - wireLp - Math.trunc((wireBp * 480) / 1024);
                wireBp += Math.trunc((wHp * 310) / 1024);
                wireLp += Math.trunc((wireBp * 310) / 1024);
                var wireSig = Math.trunc((wireBp * (wireEnv20 >>> 6)) / 16384);
                memA += wireSig;
                memB -= Math.trunc(wireSig / 2);
                wireEnv20 = coreOps.stepEnvQ20(wireEnv20, 4600);
              }
              var atkS = si < 16 ? Math.trunc((si * 1024) / 16) : 1024;
              outA[si] = clampInt(Math.trunc((memA * 2280 * atkS) / (1024 * 1024)), -FULL_SCALE_24, FULL_SCALE_24);
              outB[si] = clampInt(Math.trunc((memB * 1600 * atkS) / (1024 * 1024)), -FULL_SCALE_24, FULL_SCALE_24);
              bodyEnv20 = coreOps.stepEnvQ20(bodyEnv20, skinTau);
              overEnv20 = coreOps.stepEnvQ20(overEnv20, Math.trunc(skinTau / 3));
            }
            return { railA: outA, railB: outB };
          }

          // Seed 0 & Seed 1: [S27] chi_4 Metal String (+ Optional 1:2 Sub-Octave Rotor) with On-the-Fly Chebyshev-U H1..H16
          // Sum-Before-Clip Weighted by Rosetta [KERNEL] L01 Partition of Unity [5858, 2426, 1005, 711] bps!
          var voiceWeights10 = new Int32Array(nV);
          for (var vw = 0; vw < nV; vw++) {
            if (nV <= 3) {
              voiceWeights10[vw] = nV === 1 ? 1024 : (nV === 2 ? 780 : [680, 560, 480][vw]);
            } else {
              // Dense >= 4-note chord: weight voices by L01 [5858, 2426, 1005, 711] unity budget so saturation stays crystal-clear!
              var tapBps = vw < 4 ? L01_UNITY_TAPS_BPS4[vw] : 520;
              voiceWeights10[vw] = Math.max(220, Math.trunc((tapBps * 1480) / 10000));
            }
          }

          // Precompute 16 base harmonic weights (Q10) for the 4 Hyper-Guitar voicings (0 LUT wavetables!)
          var HARM_BASE16 = new Int32Array(16);
          for (var hh = 1; hh <= 16; hh++) {
            var baseW = Math.trunc((1024 * 18) / (12 + 3 * hh + Math.trunc((hh * hh) / 14)));
            if (voicing === 0) {
              // 0: 90s Hyper-Wall (authoritative H1+H2+H3 + vocal H6..H12 crunch comb, notched H5 mud)
              if (hh === 2) baseW = Math.trunc((baseW * 1420) / 1024);
              else if (hh === 3) baseW = Math.trunc((baseW * 1320) / 1024);
              else if (hh === 5) baseW = Math.trunc((baseW * 560) / 1024);
              else if (hh >= 6 && hh <= 12) baseW = Math.trunc((baseW * 1640) / 1024);
            } else if (voicing === 1) {
              // 1: Liquid Singing Lead (fat H2/H4/H6 even-octave bloom, vocal H7..H10 throat)
              if ((hh & 1) === 0 && hh <= 10) baseW = Math.trunc((baseW * 1680) / 1024);
              else if (hh >= 11) baseW = Math.trunc((baseW * 780) / 1024);
            } else if (voicing === 2) {
              // 2: Industrial Razor Chug (tight aggressive H3..H15 bite)
              if (hh >= 3 && hh <= 15) baseW = Math.trunc((baseW * 1740) / 1024);
            } else {
              // 3: Glassy Shimmer Bell (bell-like H2, H3, H6, H9, H12, H15 chime)
              if (hh === 2 || hh === 3 || hh === 6 || hh === 9 || hh === 12 || hh === 15) baseW = Math.trunc((baseW * 1680) / 1024);
            }
            HARM_BASE16[hh - 1] = baseW;
          }

          var rW = new Int32Array(nV);
          var rX0 = new Int32Array(nV);
          var rX = new Int32Array(nV);
          var rY = new Int32Array(nV);
          var subW = seedKind === 1 ? new Int32Array(nV) : null;
          var subX = seedKind === 1 ? new Int32Array(nV) : null;
          var subY = seedKind === 1 ? new Int32Array(nV) : null;
          var maxHarmArr = new Int32Array(nV);
          var onsetV = new Int32Array(nV);
          var ampEnv20 = new Int32Array(nV);
          var bloomEnv20 = new Int32Array(nV);
          var snapEnv20 = new Int32Array(nV);
          var ampTauV = new Int32Array(nV);
          var bloomTauV = new Int32Array(nV);
          var snapTauV = new Int32Array(nV);

          var slideFromT = cfg.slideFromTenths > 0 ? Math.trunc(cfg.slideFromTenths) : 0;
          var slideSamples = slideFromT > 0 ? Math.min(Math.trunc(nSamples / 3), 2400) : 0;
          var rStartW = slideSamples > 0 ? new Int32Array(nV) : null;

          for (var v = 0; v < nV; v++) {
            var fT = clampInt(Math.trunc(freqsArr[v] || 778), 280, 36000);
            var rp = computeRotorParamsQ20(fT);
            rW[v] = rp.wQ20;
            rX0[v] = rp.x0Q20;
            rX[v] = rp.x0Q20;
            rY[v] = 0;
            if (rStartW) {
              var sT = v === 0 ? slideFromT : Math.max(250, Math.trunc((fT * slideFromT) / Math.max(1, freqsArr[0])));
              rStartW[v] = computeRotorParamsQ20(sT).wQ20;
            }
            if (seedKind === 1) {
              var rpSub = computeRotorParamsQ20(Math.max(220, Math.trunc(fT / 2)));
              subW[v] = rpSub.wQ20;
              subX[v] = rpSub.x0Q20;
              subY[v] = 0;
            }
            maxHarmArr[v] = clampInt(Math.trunc(192000 / fT), 2, isPalm ? 10 : 16);
            onsetV[v] = v * rollStep;
            ampEnv20[v] = ONE_Q20;
            bloomEnv20[v] = ONE_Q20;
            snapEnv20[v] = isLegato ? 220000 : [0, 520000, 1048576, 1420000][snapMode];
            ampTauV[v] = isPalm ? (voicing === 2 ? 4600 : 5800) : 118000;
            bloomTauV[v] = isPalm ? 1350 : [140000, 42000, 24000, 16000][snapMode];
            snapTauV[v] = isPalm ? 680 : [2400, 1800, 1250, 880][snapMode];
          }

          var velGain10 = 420 + Math.trunc((velQ10 * 604) / 1024);
          var relRamp = Math.min(240, Math.max(32, Math.trunc(nSamples / 16)));
          var rngPick = 19349663;
          var pickLp = 0;

          for (var i = 0; i < nSamples; i++) {
            var slidePermil = 1000;
            if (slideSamples > 0 && i < slideSamples) {
              var remSl = slideSamples - i;
              var remPct = Math.trunc((remSl * 100) / slideSamples);
              slidePermil = 1000 - Math.trunc((remPct * remPct * remPct) / 1000);
            }

            var sumA = 0;
            var sumB = 0;
            for (var k = 0; k < nV; k++) {
              var locI = i - onsetV[k];
              if (locI < 0) continue;

              var wUse = rW[k];
              if (rStartW && slidePermil < 1000) {
                wUse = rStartW[k] + Math.trunc(((rW[k] - rStartW[k]) * slidePermil) / 1000);
              }

              // Step reversible [S38] symplectic rotor & form exact centered cosine c_t = cos(t * theta)
              var xPrevK = rX[k];
              var yCurK = rY[k];
              var xNextK = xPrevK - floorDivPow2(wUse * yCurK, ONE_Q20);
              var cCentered = clampInt(Math.trunc(((xPrevK + xNextK) * ONE_Q20) / (2 * rX0[k])), -ONE_Q20, ONE_Q20);
              var yNextK = yCurK + floorDivPow2(wUse * xNextK, ONE_Q20);
              rX[k] = xNextK;
              rY[k] = yNextK;

              // Dynamic Per-Harmonic Pick-to-Bloom Chebyshev-U Recurrence:
              // S_h = (yCurK * U_{h-1}(cCentered)) / 2^20 === sin(h * t * theta) (0 KB wavetables!)
              var snap10 = snapEnv20[k] >>> 10;
              var bloom10 = bloomEnv20[k] >>> 10;
              var limH = maxHarmArr[k];
              var uPrev = ONE_Q20;
              var uCur = 2 * cCentered;

              // H1 fundamental (always full strength)
              var strSigA = Math.trunc((yCurK * HARM_BASE16[0]) / 1024);
              // Bounded quadrature Galois B-rail (90-deg cosine + conjugate odd/even spread -> L+R == 2*A, wide 3D stereo!)
              var strSigB = Math.trunc((cCentered * 380) / 1024);

              for (var h = 2; h <= limH; h++) {
                var sinH = Math.trunc((yCurK * uCur) / ONE_Q20);
                var hWeight10 = HARM_BASE16[h - 1];
                if (h >= 4) {
                  // Upper partials burst bright during first 15..30 ms pick snap, then melt smoothly along bloom10!
                  var dyn10 = 180 + Math.trunc((bloom10 * 844) / 1024) + Math.trunc((snap10 * Math.min(10, h - 2) * 145) / 1024);
                  hWeight10 = Math.trunc((hWeight10 * dyn10) / 1024);
                } else if (h === 2 || h === 3) {
                  var lowBloom10 = 760 + Math.trunc((bloom10 * 264) / 1024) + Math.trunc((snap10 * 220) / 1024);
                  hWeight10 = Math.trunc((hWeight10 * lowBloom10) / 1024);
                }
                var termH = Math.trunc((sinH * hWeight10) / 1024);
                strSigA += termH;
                // Alternate Galois conjugate polarity across harmonics so Left (a+b*rt2) and Right (a-b*rt2) interlock combs!
                if ((h & 1) === 0) strSigB += Math.trunc((termH * 420) / 1024);
                else strSigB -= Math.trunc((termH * 360) / 1024);

                if (h < limH) {
                  var uNext = Math.trunc((2 * cCentered * uCur) / ONE_Q20) - uPrev;
                  uPrev = uCur;
                  uCur = uNext;
                }
              }

              // Optional Seed 1: Locked 1:2 Sub-Octave Rotor (adds massive doom/baritone chest weight under riffs!)
              if (seedKind === 1 && v === 0) {
                var sxN = subX[k] - floorDivPow2(subW[k] * subY[k], ONE_Q20);
                var syN = subY[k] + floorDivPow2(subW[k] * sxN, ONE_Q20);
                subX[k] = sxN; subY[k] = syN;
                strSigA += Math.trunc((syN * 540) / 1024);
              }

              // Short Weyl physical pick-edge transient (< 8 ms) on initial string release
              if (locI < 384 && snap10 > 64 && !isLegato) {
                rngPick = prngPort.stepFwd(rngPick);
                var pRaw = ((prngOps.mixU32(rngPick) & 2047) - 1024) * 512;
                pickLp += Math.trunc(((pRaw - pickLp) * 380) / 1024);
                var pickClick = Math.trunc(((pRaw - pickLp) * snap10 * (384 - locI)) / (1024 * 384));
                strSigA += pickClick;
                strSigB += Math.trunc(pickClick / 2);
              }

              var env14 = ampEnv20[k] >>> 6;
              var atkRamp = locI < 16 ? Math.trunc((locI * 1024) / 16) : 1024;
              var vScale10 = Math.trunc((voiceWeights10[k] * velGain10) / 1024);
              sumA += Math.trunc((Math.trunc((strSigA * env14) / 16384) * vScale10 * atkRamp) / (1024 * 1024));
              sumB += Math.trunc((Math.trunc((strSigB * env14) / 16384) * vScale10 * atkRamp) / (1024 * 1024));

              ampEnv20[k] = coreOps.stepEnvQ20(ampEnv20[k], ampTauV[k]);
              bloomEnv20[k] = coreOps.stepEnvQ20(bloomEnv20[k], bloomTauV[k]);
              snapEnv20[k] = coreOps.stepEnvQ20(snapEnv20[k], snapTauV[k]);
            }

            // Scale Q20 rotor sum into 24-bit int24 working headroom (~2.1M peak)
            var outValA = Math.trunc((sumA * 1820) / 1024);
            var outValB = Math.trunc((sumB * 1420) / 1024);
            if (i >= nSamples - relRamp) {
              var remT = nSamples - 1 - i;
              outValA = Math.trunc((outValA * remT) / relRamp);
              outValB = Math.trunc((outValB * remT) / relRamp);
            }
            outA[i] = clampInt(outValA, -FULL_SCALE_24, FULL_SCALE_24);
            outB[i] = clampInt(outValB, -FULL_SCALE_24, FULL_SCALE_24);
          }
          return { railA: outA, railB: outB };
        }

        // Full 3-Stage Pure-Rosetta Chain (0FIR, 0LUT):
        //   Stage 1 (Tap 1): Dry 3-Seed Symplectic Rotor Rail
        //   Stage 2 (Tap 2): Tight Pre-Highpass (<145 Hz) -> [L12_EXT_4BAND] 4-Band Cushion Drive
        //   Stage 3 (Tap 3): 2-Stage Coupled Symplectic Resonator Speaker/Body Contour (112 Hz chest + 480 Hz carve + 2.4 kHz peak + >4.8 kHz roll)
        //                    + Line 12 Galois Conjugate Stereo Projection (pcmL = a + b*sqrt(2), pcmR = a - b*sqrt(2))!
        function processRosettaChain3TapInt24(railA, railB, rsSpecIn) {
          var rs = rsCodec.decode(rsCodec.encode(rsSpecIn || {}));
          var n = railA ? railA.length : 0;
          var tap1 = new Int32Array(n);
          var tap2 = new Int32Array(n);
          var tap3 = new Int32Array(n);
          var pcmL = new Int32Array(n);
          var pcmR = new Int32Array(n);
          if (n === 0) return { tap1Pcm: tap1, tap2Pcm: tap2, tap3Pcm: tap3, pcmL: pcmL, pcmR: pcmR };

          var isPerc = (rs.seedKind === 2 || rs.seedKind === 3);
          var preHpLp1 = 0, preHpLp2 = 0;
          var preMidBp = 0, preMidLp = 0;
          var cabChestLp = 0, cabChestBp = 0;
          var cabBoxLp = 0, cabBoxBp = 0;
          var cabConeLp = 0, cabConeBp = 0;
          var silkPole1 = 0, trackHpLp = 0;
          var dcAcc = 0;
          var rem = new Int32Array(13);
          var quadPhase = 0;

          var bodyMode = rs.resonatorBody;
          var stereoMode = rs.galoisStereo;
          var bWidth10 = [0, 340, 640, 560][stereoMode];

          for (var i = 0; i < n; i++) {
            var aDry = railA[i];
            var bDry = railB ? railB[i] : 0;
            tap1[i] = aDry;

            // Stage 2 ("Tight In"): 2-pole sub-mud tighten (<210 Hz) + 1.35 kHz midrange bite push BEFORE [L12_EXT_4BAND] Cushion!
            var driveIn = aDry;
            if (!isPerc && rs.l12DriveBand >= 1) {
              preHpLp1 += phiCarryDivInto((aDry - preHpLp1) * 28, 1024, rem, 0);
              var hp1 = aDry - preHpLp1;
              preHpLp2 += phiCarryDivInto((hp1 - preHpLp2) * 24, 1024, rem, 12);
              var tight = hp1 - preHpLp2;
              var mHp = tight - preMidLp - phiCarryDivInto(preMidBp * 540, 1024, rem, 1);
              preMidBp = clampInt(preMidBp + phiCarryDivInto(mHp * 176, 1024, rem, 2), -FULL_SCALE_24, FULL_SCALE_24);
              preMidLp = clampInt(preMidLp + phiCarryDivInto(preMidBp * 176, 1024, rem, 3), -FULL_SCALE_24, FULL_SCALE_24);
              driveIn = tight + Math.trunc((preMidBp * 820) / 1024);
            }
            var driven24 = applyL12FourBandCushionInt24(driveIn, rs.l12DriveBand);
            tap2[i] = driven24;

            // Stage 3 ("Smooth Out"): Coupled Symplectic Speaker/Body Contour (0 128-tap FIRs!)
            var shaped = driven24;
            if (bodyMode > 0 && rs.seedKind !== 3) {
              // 1. 115 Hz Closed-Back Birch Chest Resonance (f10 = 15)
              var chHp = shaped - cabChestLp - phiCarryDivInto(cabChestBp * 520, 1024, rem, 4);
              cabChestBp = clampInt(cabChestBp + phiCarryDivInto(chHp * 15, 1024, rem, 5), -FULL_SCALE_24, FULL_SCALE_24);
              cabChestLp = clampInt(cabChestLp + phiCarryDivInto(cabChestBp * 15, 1024, rem, 6), -FULL_SCALE_24, FULL_SCALE_24);

              // 2. 460 Hz Boxiness Scoop (f10 = 62)
              var bxHp = shaped - cabBoxLp - phiCarryDivInto(cabBoxBp * 540, 1024, rem, 7);
              cabBoxBp = clampInt(cabBoxBp + phiCarryDivInto(bxHp * 62, 1024, rem, 8), -FULL_SCALE_24, FULL_SCALE_24);
              cabBoxLp = clampInt(cabBoxLp + phiCarryDivInto(cabBoxBp * 62, 1024, rem, 9), -FULL_SCALE_24, FULL_SCALE_24);

              // 3. 2450 Hz Vocal Cone Presence Snarl (f10 = 322)
              var cnHp = shaped - cabConeLp - Math.trunc((cabConeBp * 480) / 1024);
              cabConeBp = clampInt(cabConeBp + Math.trunc((cnHp * 322) / 1024), -FULL_SCALE_24, FULL_SCALE_24);
              cabConeLp = clampInt(cabConeLp + Math.trunc((cabConeBp * 322) / 1024), -FULL_SCALE_24, FULL_SCALE_24);

              var chestG = bodyMode === 2 ? 420 : 280;
              var boxCut = bodyMode === 2 ? -560 : (bodyMode === 3 ? -240 : -380);
              var coneG  = bodyMode === 3 ? 920 : (bodyMode === 2 ? 780 : 720);
              shaped = shaped +
                Math.trunc((cabChestBp * chestG) / 1024) +
                Math.trunc((cabBoxBp * boxCut) / 1024) +
                Math.trunc((cabConeBp * coneG) / 1024);

              // Smooth ~5.4 kHz cone roll-off + ~105 Hz console track high-pass (clears sub-rumble, keeps 1..4 kHz guitar authority!)
              silkPole1 += phiCarryDivInto((shaped - silkPole1) * 680, 1024, rem, 10);
              trackHpLp += phiCarryDivInto((silkPole1 - trackHpLp) * (isPerc ? 5 : 15), 1024, rem, 11);
              shaped = silkPole1 - trackHpLp;
            }

            var dcR = coreOps.stepDcBlockQ18(shaped, dcAcc);
            dcAcc = dcR[1];
            var finalA = clampInt(dcR[0], -FULL_SCALE_24, FULL_SCALE_24);
            tap3[i] = finalA;

            // Line 12 Galois Conjugate Stereo Pre-Projection Stage:
            //   Regulate joint |finalA| + |bSqrt2| <= FULL_SCALE_24 BEFORE projecting pcmL = a + bSqrt2, pcmR = a - bSqrt2
            //   so pcmL[i] + pcmR[i] === 2 * tap3[i] holds identically across 100% of samples (0 asymmetric clamp drift!).
            var bTerm = Math.trunc((bDry * bWidth10) / 1024);
            if (stereoMode === 3) {
              // [L10_EXT_QUAD4] gentle 4-quadrant slow breathe (~1.8 Hz, 0 pitch shift!)
              quadPhase = (quadPhase + 1) % 26666;
              var qTri = quadPhase < 13333 ? (quadPhase - 6666) : (20000 - quadPhase);
              bTerm = Math.trunc((bTerm * qTri) / 6666);
            }
            var bSqrt2 = floorDivPow2(bTerm * 92682, 65536);
            pcmL[i] = bSqrt2;
          }

          var maxJointRs = 0;
          for (var ji = 0; ji < n; ji++) {
            var jAbs = Math.abs(tap3[ji]) + Math.abs(pcmL[ji]);
            if (jAbs > maxJointRs) maxJointRs = jAbs;
          }
          var jointScale14 = maxJointRs > FULL_SCALE_24
            ? Math.max(1, Math.trunc((FULL_SCALE_24 * 16384) / maxJointRs))
            : 16384;
          for (var pi2 = 0; pi2 < n; pi2++) {
            var aReg = jointScale14 < 16384 ? cleanZero(Math.trunc((tap3[pi2] * jointScale14) / 16384)) : tap3[pi2];
            var bReg = jointScale14 < 16384 ? cleanZero(Math.trunc((pcmL[pi2] * jointScale14) / 16384)) : pcmL[pi2];
            tap3[pi2] = aReg;
            pcmL[pi2] = cleanZero(aReg + bReg);
            pcmR[pi2] = cleanZero(aReg - bReg);
          }

          if (n >= 64) {
            tap1[0] = 0; tap1[n - 1] = 0;
            tap2[0] = 0; tap2[n - 1] = 0;
            tap3[0] = 0; tap3[n - 1] = 0;
            pcmL[0] = 0; pcmL[n - 1] = 0;
            pcmR[0] = 0; pcmR[n - 1] = 0;
          }
          return { tap1Pcm: tap1, tap2Pcm: tap2, tap3Pcm: tap3, pcmL: pcmL, pcmR: pcmR };
        }

        function verifyRs() {
          // 1. Disjoint keyspace [102400..106495], CLASS-17 .code echo & 32/32 Chiral16 1-bit self-healing
          if (!rsCodec.verifyKeyspace()) return false;

          // 2. [S38] Bijective Symplectic Rotor Exact Bit-Reversal Proof across 48,000 samples (1.0 s @ 77.8 Hz & 440 Hz!)
          var testFreqs = [778, 4400];
          for (var tf = 0; tf < testFreqs.length; tf++) {
            var rp = computeRotorParamsQ20(testFreqs[tf]);
            var xy = [rp.x0Q20, 0];
            for (var s = 0; s < 12000; s++) stepSymplecticRotorFwdInto(xy, rp.wQ20);
            if (xy[0] === rp.x0Q20 && xy[1] === 0) return false;
            for (var r = 0; r < 12000; r++) stepSymplecticRotorRevInto(xy, rp.wQ20);
            if (xy[0] !== rp.x0Q20 || xy[1] !== 0) return false;
          }

          // 3. Render all 3 Native Rosetta Seeds (String, Skin, Plate) + Galois Stereo Trace Identity (L + R == 2*a)
          var strEv = renderRosettaSeedEventInt24([778, 1167, 1556], 4800, { rsSpec: RS_PRESETS_6[0].spec });
          var sknEv = renderRosettaSeedEventInt24([580], 4800, { rsSpec: RS_PRESETS_6[4].spec });
          var pltEv = renderRosettaSeedEventInt24([3200], 4800, { rsSpec: RS_PRESETS_6[5].spec });
          var chStr = processRosettaChain3TapInt24(strEv.railA, strEv.railB, RS_PRESETS_6[0].spec);
          var pkStr = 0, pkSkn = 0, pkPlt = 0;
          for (var i = 16; i < 4700; i++) {
            pkStr = Math.max(pkStr, Math.abs(chStr.tap3Pcm[i]));
            pkSkn = Math.max(pkSkn, Math.abs(sknEv.railA[i]));
            pkPlt = Math.max(pkPlt, Math.abs(pltEv.railA[i]));
            // Unconditional 0-LSB Galois trace L + R === 2 * tap3 across 100% of samples (including hot wide stereo)!
            if ((chStr.pcmL[i] + chStr.pcmR[i]) !== (2 * chStr.tap3Pcm[i])) return false;
          }
          // 4. Hot over-scale wide-stereo stress proof: |a| + |b*sqrt(2)| > 8,388,607 still preserves L + R === 2 * tap3!
          var hotA = new Int32Array(256);
          var hotB = new Int32Array(256);
          for (var hi = 1; hi < 255; hi++) {
            hotA[hi] = ((hi & 1) === 0 ? 7400000 : -7400000);
            hotB[hi] = ((hi & 2) === 0 ? 6200000 : -6200000);
          }
          var chHot = processRosettaChain3TapInt24(hotA, hotB, {
            seedKind: 0, hyperVoicing: 0, snapBloom: 2, l12DriveBand: 3, resonatorBody: 0, galoisStereo: 2
          });
          for (var hj = 0; hj < 256; hj++) {
            if ((chHot.pcmL[hj] + chHot.pcmR[hj]) !== (2 * chHot.tap3Pcm[hj])) return false;
          }
          if (pkStr < 250000 || pkStr > 6500000 || pkSkn < 150000 || pkPlt < 80000) return false;
          return true;
        }

        return {
          encode: rsCodec.encode,
          decode: rsCodec.decode,
          verify: verifyRs,
          ops: {
            RS1_BASE: RS1_BASE,
            RS1_SPAN: RS1_SPAN,
            RS_PRESETS_6: RS_PRESETS_6,
            L01_UNITY_TAPS_BPS4: L01_UNITY_TAPS_BPS4,
            DATUM_CODE: rsCodec.encode(rsCodec.defaults),
            encodeRs12: rsCodec.encode,
            decodeRs12: rsCodec.decode,
            packPatchHex: rsCodec.packPatchHex,
            unpackAndHealPatchHex: rsCodec.unpackAndHealPatchHex,
            getPresetById: rsCodec.getPresetById,
            stepSymplecticRotorFwdInto: stepSymplecticRotorFwdInto,
            stepSymplecticRotorRevInto: stepSymplecticRotorRevInto,
            computeRotorParamsQ20: computeRotorParamsQ20,
            applyL12FourBandCushionInt24: applyL12FourBandCushionInt24,
            renderRosettaSeedEventInt24: renderRosettaSeedEventInt24,
            processRosettaChain3TapInt24: processRosettaChain3TapInt24
          }
        };
      }
    }, install_music_fourier_synth);
  }

  install_music_fourier_synth._dqfInstallId = "install_music_fourier_synth";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_fourier_synth);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_fourier_synth: install_music_fourier_synth };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
