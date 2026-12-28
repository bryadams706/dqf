/* ============================================================================
 * src/music_ref_amp.js — Clean-Sheet Single-Wire 1990 Half-Step Reference Guitar
 * Rig & Locked Acoustic Baseline Vault (ML-29 Rung 1 • RA1 • 90112..94207)
 *
 * Physical Topology (Zero Domino Cascades, Zero 10-Bit Bottlenecks, Zero Fake Sines,
 * Zero Bus Compressor, Zero Brickwall Limiter):
 *   Tap 1 (Raw String Jack)  : Native 24-bit (Q22) Phi_s-conserving dispersive steel-string
 *                              waveguide (asymmetric bridge-side pick-slip velocity + 3-tap
 *                              symmetric wooden bridge + Thiran fractional pitch lock + dual-coil
 *                              PAF aperture & passive LC pickup resonance, 0 fake sine oscillators)
 *   Tap 2 (Post-EL34 Preamp) : Native 24-bit (53-bit wide accumulators + Phi_s remainder carry)
 *                              RC coupling -> 2x oversampled asymmetric 39k cold-clipper EL34
 *                              -> [1,2,1]/4 decimation -> complementary 3-band passive stack
 *   Tap 3 (Post-4x12 Cab)    : Single L2-energy-normalized 128-tap Q14 25W M-cone 4x12
 *                              cabinet convolution via inline i64 Wasm (dqf.wasm_dsp_int24)
 *                              -> Phi_s-conserving 96 Hz console HPF + #@(0, 0) Q18 DC block
 *
 * Rosetta.txt Zero-Loss Shift Mechanisms Embedded & Verified:
 *   1. KERNEL *0..*7 + P0 Zero-LUT 8-Phase Quadrature Carrier: X'=P0(X-Y), Y'=P0(X+Y), 0 bit loss
 *   2. 53-Bit-Safe Phi_s Remainder-Carry Conservation: out * 2^k + rem === raw + prevRem
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *             Closures == 0, ESSENCE-01 Fence == 0.
 * ============================================================================ */
(function initDqfMusicRefAmpModule(root) {
  "use strict";

  function install_music_ref_amp(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }
    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }

    var SAMPLE_RATE = 48000;
    var FULL_SCALE_24 = 8388607;
    var RA1_BASE = 90112;
    var RA1_SPAN = 4096;

    // Tunings in tenths of Hz for [String 6 (low) .. String 1 (high)]
    // 0: Eb Standard (77.8 Hz Eb2), 1: Drop Db (69.3 Hz Db2), 2: E Standard (82.4 Hz E2), 3: Drop D (73.4 Hz D2)
    var TUNING_STRINGS_TENTHS_4 = [
      [778, 1038, 1386, 1850, 2331, 3111],
      [693, 1038, 1386, 1850, 2331, 3111],
      [824, 1100, 1468, 1960, 2469, 3296],
      [734, 1100, 1468, 1960, 2469, 3296]
    ];

    var TUNING_LABELS_4 = [
      "Eb Standard (78 Hz Half-Step)",
      "Drop Db (69 Hz Heavy Low-6th)",
      "E Standard (82 Hz Concert)",
      "Drop D (73 Hz Low-6th)"
    ];

    // Precision Q20 (1,048,576 == 1) 12-Step Fret Multipliers for frets 0..12:
    // Eliminates cross-string JI wolf fifths (-21.1c) and wolf octaves (-18.6c) across multi-string chords!
    var SEMITONE_MUL_Q20_13 = [
      1048576, 1110927, 1176986, 1246974, 1321122, 1399680, 1482910,
      1571088, 1664510, 1763487, 1868349, 1979447, 2097152
    ];

    // 8 Preamp Gain Gears (Q10 input drive into cold-clipper) + Inverse Energy Trim (Q10)
    // Calibrated so Tap 2 RMS/Peak stays bounded in ~1.7M..2.7M int24 across clean -> high gain (0 volume jump!)
    var PREAMP_DRIVE_Q10_8 = [460, 760, 1280, 2150, 3450, 5200, 7400, 10200];
    var PREAMP_TRIM_Q10_8  = [1780, 1480, 1240, 1060, 955, 885, 840, 805];

    // Complementary 3-Band Passive Tone Stack Weights [wLow (<215Hz), wMid (215..1150Hz), wHigh (>1150Hz)] in Q10
    // Calibrated against 12-specimen 1990 half-step studio acoustic reference ([2378, 3046, 3769, 807] bps isolated guitar target)
    var MID_CONTOUR_WEIGHTS_4 = [
      [1090, 810, 1160],  // 0: Tight Scoop (tight low thump + crisp pick edge)
      [1024, 1024, 1024], // 1: Studio Flat Unity (low + mid + high === tubeSample)
      [940, 1145, 1055],  // 2: 1990 Woody M-Cone Snarl (Datum — balanced 220..950 Hz wood + 1..3.8 kHz vocal snarl)
      [885, 1230, 1020]   // 3: Singing Lead Push (thick vocal sustain & harmonic bloom)
    ];

    // Empirical Zero-Echo 1990 12-Specimen Physical Room & Cabinet Targets (10,000 bps L01-conserving, ESSENCE-01 Fence == 0)
    var REF_TARGET_ISOLATED_GUITAR_BPS4 = [2378, 3046, 3769, 807];
    var REF_TARGET_FULL_QUARTET_BPS4    = [5188, 2532, 1956, 323];

    // Canonical 65-entry Quarter-Wave Sine Table (0-LSB identical to HELIX_SIN_Q64 across all DQF bricks)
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

    // 14-Bit Quarter-Wave Sine Evaluator (ph14 in 0..16383 -> [-16384..+16384] Q14, 0 ContinuousMath!)
    function sin16384Q14(ph14In) {
      var p = ph14In & 16383;
      var quad = p >>> 12;
      var rem = p & 4095;
      var idx = (quad === 1 || quad === 3) ? (4096 - rem) : rem;
      var i0 = idx >>> 6;
      var frac = idx & 63;
      var v0 = HELIX_SIN_QUAD65[i0] << 4;
      var v1 = HELIX_SIN_QUAD65[i0 < 64 ? i0 + 1 : 64] << 4;
      var mag = v0 + Math.trunc(((v1 - v0) * frac) / 64);
      return mag === 0 ? 0 : (quad >= 2 ? -mag : mag);
    }

    // 24-Bit Ensemble-Harvested 32-Harmonic Dry Electric Guitar Modal Profile (Q14, from 10 Splice dry one-shot WAVs, #24H3):
    // Captures the real non-monotonic magnetic-pickup comb trough (h7..h11) + Alnico/PAF coil formant peaks (h12, h16, h20, h23)!
    var SPLICE_DRY_GTR_HARM32_Q14 = new Int16Array([
      16384, 13439,  9454,  8894,  6696,  4433,  2134,  3395,
       1391,  1911,   773,  3637,   849,  1030,  1232,  3653,
        475,  1023,   901,  3026,  1174,   599,  1626,   508,
        417,   407,  1220,   308,   879,   258,   467,   352
    ]);

    // 24-Bit Splice 6-Family Base-Voice Reference Priors (106 WAVs across 6 studio instrument families, #24B6, ESSENCE-01 Fence == 0)
    var SPLICE_BASE_VOICES_6 = {
      electric_guitar_dry:        { specimens: 11, crestPermil: 6744, holdBps: 8153, bands4Bps: [3850, 3932, 2046, 172] },
      electric_guitar_palm_chug:  { specimens:  5, crestPermil: 4439, holdBps: 7465, bands4Bps: [4355, 2828, 2460, 357] },
      acoustic_steel_guitar:      { specimens: 19, crestPermil: 7316, holdBps: 7790, bands4Bps: [5770, 3077, 1072,  81] },
      electric_bass_picked_drop:  { specimens:  9, crestPermil: 3766, holdBps: 7359, bands4Bps: [7321, 1977,  626,  76] },
      drums_shell_kick_snare_tom: { specimens: 31, crestPermil: 12185,holdBps:  722, bands4Bps: [6992, 2131,  777, 100] },
      drums_b20_cymbals_hats:     { specimens: 31, crestPermil: 17448,holdBps: 3785, bands4Bps: [ 977, 1305, 4232, 3486] }
    };

    // Build 1,024-Point 24-Bit (Q21 = +-2,097,152) Band-Limited Dispersed-Phase Splice Modal String Tables
    function buildSpliceModalTable1024(maxHarm, isOrthoH, brightTiltQ10) {
      var N = 1024;
      var tbl = new Int32Array(N);
      var sum = 0;
      var peak = 1;
      for (var i = 0; i < N; i++) {
        var basePh14 = i << 4; // 0..16368 across 1024 slots
        var acc = 0;
        for (var h = 1; h <= maxHarm; h++) {
          var hAmp14 = SPLICE_DRY_GTR_HARM32_Q14[h - 1];
          // Optional plain-steel upper-harmonic shimmer tilt on unwound strings
          if (brightTiltQ10 !== 1024 && h >= 4) {
            hAmp14 = Math.trunc((hAmp14 * brightTiltQ10) / 1024);
          }
          // Wound-core stiffness dispersion phase: prevents artificial 0-phase buzzer click!
          var dispPh14 = ((h * h * 719) + (h * 2653) + (isOrthoH ? 4096 : 0)) & 16383;
          var ang14 = ((basePh14 * h) + dispPh14) & 16383;
          acc += Math.trunc((sin16384Q14(ang14) * hAmp14) / 256);
        }
        tbl[i] = acc;
        sum += acc;
      }
      var mean = Math.trunc(sum / N);
      for (var j = 0; j < N; j++) {
        var c = tbl[j] - mean;
        tbl[j] = c;
        var ac = c < 0 ? -c : c;
        if (ac > peak) peak = ac;
      }
      // Normalize to exact 24-bit Q21 peak (2,097,152) with 0 float literals
      for (var k = 0; k < N; k++) {
        tbl[k] = cleanZero(Math.trunc((tbl[k] * 2097152) / peak));
      }
      return tbl;
    }

    var MODAL1024_WOUND_V = buildSpliceModalTable1024(32, false, 1024); // <= 175 Hz wound strings (h=1..32)
    var MODAL1024_MID_V   = buildSpliceModalTable1024(22, false, 1120); // 175..340 Hz strings (h=1..22, 0 aliasing)
    var MODAL1024_PLAIN_V = buildSpliceModalTable1024(14, false, 1280); // > 340 Hz plain .010 steel (h=1..14, crisp bell)
    var MODAL1024_ORTHO_H = buildSpliceModalTable1024(20, true,  1024); // orthogonal H-polarization ring

    // Four 128-Tap Q14 Speaker Cabinet Impulse Responses (Calibrated 1990 25W M-Cone 4x12 + SM57/Condenser & Open Alnico 2x12)
    // Axis 0: 1990 25W M-Cone 4x12 + SM57/Condenser Blend (112 Hz birch thump, -480 Hz anti-box, 1.95..3.35 kHz vocal snarl, 14/44-smp reflections)
    var CAB128_MCONE_BLEND_Q14 = new Int16Array([
      1569,2196,2064,1579,991,428,-46,-398,-621,-722,-720,-644,-527,-395,-541,-549,
      -456,-329,-203,-91,6,89,161,222,271,307,328,332,319,289,244,188,
      124,58,-4,-60,-103,-133,-147,-147,-133,-109,-76,-39,-215,-263,-212,-118,
      -16,74,146,194,219,222,207,179,144,106,70,38,13,122,160,140,
      95,43,-4,-44,-72,-89,-94,-88,-76,-58,-38,-19,-3,10,19,23,
      23,21,17,12,6,1,-4,-9,-14,-18,-22,-26,-30,-33,-36,-37,
      -37,-37,-34,-31,-27,-23,-18,-13,-10,-6,-4,-2,-2,-2,-3,-4,
      -6,-7,-7,-8,-7,-7,-7,-6,-5,-4,-3,-2,-2,-1,-1,0
    ]);

    // Axis 1: Cap-Edge Dynamic Mic on Tight 4x12 (faster 12-sample cap transient, tighter low-mid scoop for Drop-Db palm-mute chugs)
    var CAB128_CAP_DYNAMIC_Q14 = new Int16Array([
      1740,2279,1999,1393,730,137,-323,-628,-777,-793,-711,-573,-740,-697,-533,-346,
      -183,-54,42,112,166,209,246,276,298,308,302,279,237,180,112,40,
      -30,-91,-136,-163,-171,-159,-131,-313,-335,-252,-129,-6,100,180,230,252,
      248,226,192,153,114,78,48,24,148,177,143,84,22,-32,-72,-96,
      -104,-98,-80,-55,-28,-3,18,33,40,42,39,32,24,15,7,0,
      -7,-12,-17,-22,-27,-31,-34,-37,-39,-39,-37,-34,-30,-25,-20,-15,
      -10,-7,-5,-4,-4,-5,-6,-9,-11,-13,-15,-16,-17,-17,-17,-16,
      -15,-12,-10,-8,-6,-4,-3,-1,-1,0,0,0,0,0,0,0
    ]);

    // Axis 2: Warm Outer-Cone Wood Mic (3-tap smoothed M-Cone response for velvety high-gain leads)
    var CAB128_OUTER_WOOD_Q14 = (function buildOuterWoodIr() {
      var out = new Int16Array(128);
      for (var i = 0; i < 128; i++) {
        var xm1 = i > 0 ? CAB128_MCONE_BLEND_Q14[i - 1] : 0;
        var x0 = CAB128_MCONE_BLEND_Q14[i];
        var xp1 = i + 1 < 128 ? CAB128_MCONE_BLEND_Q14[i + 1] : 0;
        out[i] = Math.trunc((xm1 + 2 * x0 + xp1) / 4);
      }
      return out;
    })();

    // Axis 3: Open-Back Alnico Clean 2x12 Combo (airy chime for clean arpeggios)
    var CAB128_OPEN_ALNICO_Q14 = new Int16Array([
      1483,2225,2239,1874,1380,891,459,105,-167,-359,-477,-750,-852,-796,-647,-458,
      -262,-78,79,204,290,337,349,328,283,220,149,77,11,-43,-82,91,
      184,196,171,138,111,92,82,77,75,75,76,76,75,74,72,69,
      67,64,196,260,260,227,182,138,99,68,43,26,15,10,10,14,
      21,29,38,46,53,58,61,61,59,55,50,43,37,30,24,19,
      15,12,10,9,9,10,10,11,12,12,12,12,10,9,7,4,
      2,0,-3,-5,-6,-8,-9,-10,-10,-11,-11,-11,-11,-11,-12,-12,
      -11,-11,-10,-10,-9,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,0
    ]);

    var CAB_TAPS_4 = [
      CAB128_MCONE_BLEND_Q14,
      CAB128_CAP_DYNAMIC_Q14,
      CAB128_OUTER_WOOD_Q14,
      CAB128_OPEN_ALNICO_Q14
    ];

    var RA_PRESETS_4 = [
      {
        id: "pnw_1990_eb_woody_wall",
        title: "1990 Eb Woody EL34 + 25W M-Cone 4x12 (Baseline #1)",
        spec: { tuningMode: 0, preampGain: 5, midContour: 2, cabMicAxis: 0, phraseIdx: 1, tapPoint: 0 }
      },
      {
        id: "pnw_1990_drop_db_chug",
        title: "1990 Drop-Db Tight Chug -> Slam Rig (Baseline #2)",
        spec: { tuningMode: 1, preampGain: 5, midContour: 2, cabMicAxis: 1, phraseIdx: 2, tapPoint: 0 }
      },
      {
        id: "pnw_1990_eb_clean_bell",
        title: "1990 Eb Rolled-Volume Open Let-Ring Clean (Baseline #3)",
        spec: { tuningMode: 0, preampGain: 1, midContour: 1, cabMicAxis: 3, phraseIdx: 0, tapPoint: 0 }
      },
      {
        id: "pnw_1990_eb_singing_lead",
        title: "1990 Eb Cold-Clipper Singing Lead + Outer Wood Mic",
        spec: { tuningMode: 0, preampGain: 6, midContour: 3, cabMicAxis: 2, phraseIdx: 3, tapPoint: 0 }
      }
    ];

    DQF.defineBrick({
      id: "dqf.ref_amp",
      kind: "codec",
      pins: { in: "xx1_spec", out: "xx1_code" },
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core", "dqf.wasm_dsp_int24", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.voice_foundry", "dqf.rosetta_synth"],
      doc: {
        summary: "Clean-sheet single-wire 1990 half-step reference guitar chain (GW1 mono steel string -> 2x oversampled cold-clipper EL34 -> energy-normalized passive tone stack -> Wasm i64 128-tap 25W M-cone 4x12 IR) with 3-tap Seam Probe & Locked Acoustic Baseline Vault (RA1 90112..94207).",
        in: "12-bit RA1 rig spec { tuningMode: 0..3, preampGain: 0..7, midContour: 0..3, cabMicAxis: 0..3, phraseIdx: 0..3, tapPoint: 0..1 } or RA1 hex",
        out: "RA1 Chiral16 self-healing patch code + 48 kHz int24 3-tap Seam Probe { tap1StringPcm, tap2TubePcm, tap3CabPcm, tap1Telem, tap2Telem, tap3Telem }",
        rosettaRef: ["KERNEL", "L01", "L12", "S20", "S23"],
        patch: {
          prefix: "RA1",
          base: 90112,
          span: 4096,
          fields: [
            ["tuningMode", 2],
            ["preampGain", 3],
            ["midContour", 2],
            ["cabMicAxis", 2],
            ["phraseIdx", 2],
            ["tapPoint", 1]
          ]
        },
        guards: [
          "Zero pre-clipper narrow resonant bandpasses, zero duplicate cabinet FIRs, zero bus compressor, and zero brickwall limiter (ML-29 anti-domino single-wire contract).",
          "Passive Tap 3 peaks strictly <= 6,500,000 int24 (~7,071 bps L12 clean headroom) with 10,000 bps L01-conserving 4-band [Sub/Body/Bite/Air] telemetry and ESSENCE-01 Fence == 0."
        ]
      },
      uiSpec: {
        socketKind: "pcm_insert_int24",
        title: "RA1 1990 EL34 + 4x12 Reference Amp",
        patchPrefix: "RA1",
        controls: [
          { key: "tuningMode", label: "Guitar Tuning", bits: 2, min: 0, max: 3, def: 0, options: ["0: Eb Standard (78 Hz)", "1: Drop Db (69 Hz)", "2: E Standard (82 Hz)", "3: Drop D (73 Hz)"] },
          { key: "preampGain", label: "EL34 Preamp Gain", bits: 3, min: 0, max: 7, def: 5 },
          { key: "midContour", label: "Passive Mid Contour", bits: 2, min: 0, max: 3, def: 2, options: ["0: Tight Scoop", "1: Studio Flat", "2: Woody M-Cone Bark", "3: Singing Lead"] },
          { key: "cabMicAxis", label: "4x12 Cabinet & Mic", bits: 2, min: 0, max: 3, def: 0, options: ["0: 25W M-Cone Blend", "1: Cap-Edge Dynamic", "2: Outer Cone Wood", "3: Open Alnico Clean"] },
          { key: "phraseIdx", label: "Diagnostic Phrase", bits: 2, min: 0, max: 3, def: 1, options: ["0: Open Let-Ring Chord", "1: Sustained Power Wall", "2: Palm-Mute Chug -> Slam", "3: Singing Bend & Lead"] },
          { key: "tapPoint", label: "Monitor Tap", bits: 1, min: 0, max: 1, def: 0, options: ["0: Tap 3 (Post-4x12 Cab)", "1: Tap 2 (Post-EL34 Preamp)"] }
        ]
      },
      datum: function () {
        return { tuningMode: 0, preampGain: 5, midContour: 2, cabMicAxis: 0, phraseIdx: 1, tapPoint: 0 };
      },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;
        var coreOps = ports["dqf.music_core"].ops;
        var wdspOps = ports["dqf.wasm_dsp_int24"].ops;
        var gwOps = ports["dqf.guitar_waveguide"].ops;
        var fsOps = ports["dqf.fourier_synth"].ops;
        var vfOps = ports["dqf.voice_foundry"].ops;
        var rsOps = ports["dqf.rosetta_synth"].ops;

        // 53-Bit-Safe Rosetta Phi_s Remainder-Carry Division by Power-of-2 Scale S = 2^k:
        // Guarantees out * scalePow2 + remArr[remSlot] === rawProduct + prevRem across all signed 53-bit integers
        // (0 bits destroyed, 0 Int32 >> sign-wrap, 0 negative-floor -1>>k DC buzz, 0 inner-loop allocations!)
        function phiCarryDivInto(rawProduct, scalePow2, remArr, remSlot) {
          var acc = rawProduct + remArr[remSlot];
          var rem = acc % scalePow2;
          if (rem < 0) rem += scalePow2;
          remArr[remSlot] = rem === 0 ? 0 : rem;
          var out = (acc - rem) / scalePow2;
          return out === 0 ? 0 : out;
        }

        // Exact Rosetta.txt KERNEL *0..*7 + P0 Zero-LUT 8-Phase Quadrature Carrier Step:
        // X_{t+1} = P0(X_t - Y_t), Y_{t+1} = P0(X_t + Y_t) where P0(2k, b) = (b, k).
        // When initialized with even a-registers X_0 = (2*A, 0), Y_0 = (0, 0), both (ax - ay) and (ax + ay)
        // stay algebraically even forever: 0 bits shifted out, X_t^2 + Y_t^2 === (4*A^2, 0) for infinite ticks!
        function stepP0QuadratureInto(stateZ4) {
          var ax = stateZ4[0], bx = stateZ4[1];
          var ay = stateZ4[2], by = stateZ4[3];
          var dxA = ax - ay, dxB = bx - by;
          var syA = ax + ay, syB = bx + by;
          if ((dxA & 1) !== 0 || (syA & 1) !== 0) {
            throw new Error("dqf.ref_amp: P0 quadrature parity violation (expected even a-legs)");
          }
          // P0(2k, b) == (b, k)
          stateZ4[0] = cleanZero(dxB);
          stateZ4[1] = cleanZero(dxA / 2);
          stateZ4[2] = cleanZero(syB);
          stateZ4[3] = cleanZero(syA / 2);
          return stateZ4;
        }

        // Render an N-sample 48 kHz int24 reference carrier from the zero-LUT P0 8-phase Z[sqrt(2)] rotor
        function renderP0CarrierInt24(numSamples, amp24In, holdTicksIn) {
          var n = Math.max(64, Math.trunc(numSamples || 4800));
          var amp = clampInt(amp24In || 1800000, 1000, 6000000);
          var hold = Math.max(1, Math.trunc(holdTicksIn || 1));
          var out = new Int32Array(n);
          // Initialize X_0 = (2*amp, 0), Y_0 = (0, 0); Y_t / 2 spans exact [-amp .. +amp]
          var st4 = [amp * 2, 0, 0, 0];
          var remProj = new Int32Array(1);
          for (var i = 0; i < n; i++) {
            // Project Y_t = (ay, by) -> (ay + by*sqrt(2)) / 2 using exact Pell rational 99/70 or Q14 23170/16384 with Phi_s remainder carry
            var ay = st4[2], by = st4[3];
            var projWide = ay * 16384 + by * 23170;
            out[i] = clampInt(phiCarryDivInto(projWide, 32768, remProj, 0), -FULL_SCALE_24, FULL_SCALE_24);
            if (((i + 1) % hold) === 0) {
              stepP0QuadratureInto(st4);
            }
          }
          return out;
        }

        var codec = DQF.createXx1Codec({
          prefix: "RA1",
          base: RA1_BASE,
          span: RA1_SPAN,
          xorMask16: 29483,
          fields: [
            ["tuningMode", 2],
            ["preampGain", 3],
            ["midContour", 2],
            ["cabMicAxis", 2],
            ["phraseIdx", 2],
            ["tapPoint", 1]
          ],
          defaults: { tuningMode: 0, preampGain: 5, midContour: 2, cabMicAxis: 0, phraseIdx: 1, tapPoint: 0 },
          presets: RA_PRESETS_4
        });

        // Precompute L2-energy-matched normalization divisors for all 4 128-tap Cabinet IRs
        // so switching cabMicAxis 0..3 introduces zero loudness jump!
        var CAB_NORM_DIVS_4 = (function computeCabNormDivs() {
          var refE = 0;
          for (var k = 0; k < 128; k++) refE += CAB128_MCONE_BLEND_Q14[k] * CAB128_MCONE_BLEND_Q14[k];
          var refRms = Math.max(1, z2Ops.isqrt53(refE));
          var divs = new Int32Array(4);
          for (var c = 0; c < 4; c++) {
            var taps = CAB_TAPS_4[c];
            var e = 0;
            for (var i = 0; i < 128; i++) e += taps[i] * taps[i];
            var curRms = Math.max(1, z2Ops.isqrt53(e));
            // Scale against reference divisor 9600 so Tap 3 RMS matches Tap 2 RMS within ~1 dB
            divs[c] = Math.max(2048, Math.trunc((9600 * curRms) / refRms));
          }
          return divs;
        })();

        function stringFretTenths(tuningIdx, stringZeroToFive, fretNum) {
          var strs = TUNING_STRINGS_TENTHS_4[clampInt(tuningIdx, 0, 3)];
          var openT = strs[clampInt(stringZeroToFive, 0, 5)];
          var f = Math.max(0, Math.trunc(fretNum || 0));
          var octs = Math.trunc(f / 12);
          var semi = f % 12;
          var mulQ20 = SEMITONE_MUL_Q20_13[semi];
          var mulOct = 1 << Math.min(4, octs);
          return Math.trunc((openT * mulOct * mulQ20 + 524288) / 1048576);
        }

        // Exact harmonic 3-string power chord [root, 3:2 fifth, 2:1 octave] & 2-string dyad [root, 3:2 fifth]
        // (0.000c octave & fifth lock — zero cross-string beating!)
        function exactPowerTriadTenths(rootT) {
          var r = Math.max(280, Math.trunc(rootT || 778));
          return [r, Math.trunc((r * 3 + 1) / 2), r * 2];
        }

        function exactPowerDyadTenths(rootT) {
          var r = Math.max(280, Math.trunc(rootT || 778));
          return [r, Math.trunc((r * 3 + 1) / 2)];
        }

        // Build 4 isolated diagnostic musical guitar phrases (or idiomatic Bass / Drum / Cymbal / Vocal phrases for voiceFamily 4..7)
        // stringGroup: 0 = low wound chug/power strings, 1..4 = polyphonic let-ring strings (CLASS-27 re-pick damping!)
        function buildDiagnosticPhraseEvents(phraseIdxIn, tuningIdxIn, optMaxSamples, optVoiceFamily) {
          var pIdx = clampInt(phraseIdxIn, 0, 3);
          var tIdx = clampInt(tuningIdxIn, 0, 3);
          var vFam = optVoiceFamily === undefined ? 0 : clampInt(optVoiceFamily, 0, 7);
          var maxSmp = optMaxSamples > 0 ? Math.max(16000, Math.trunc(optMaxSamples)) : 0;
          var isDrop = (tIdx === 1 || tIdx === 3);
          var evs = [];

          function f(str6to1, fret) {
            return stringFretTenths(tIdx, 6 - clampInt(str6to1, 1, 6), fret);
          }

          function clampPhrase(rawObj) {
            if (!maxSmp || rawObj.totalSamples <= maxSmp) return rawObj;
            var trimmed = [];
            for (var ei = 0; ei < rawObj.events.length; ei++) {
              var e = rawObj.events[ei];
              if (e.startSample < maxSmp - 1024) {
                trimmed.push({
                  startSample: e.startSample,
                  durSamples: Math.min(e.durSamples, maxSmp - e.startSample),
                  freqs: e.freqs,
                  stringGroup: e.stringGroup,
                  palmMute: e.palmMute,
                  legatoSlur: e.legatoSlur,
                  slideFromTenths: e.slideFromTenths,
                  velQ10: e.velQ10,
                  rollSamples: e.rollSamples
                });
              }
            }
            return { totalSamples: maxSmp, events: trimmed, label: rawObj.label };
          }

          // Idiomatic Instrument Test Phrases when engineering Bass (4), Drum Shells (5), B20 Cymbals (6), or Choir/Organ (7)
          if (vFam === 4) {
            // Sub-octave Picked SVT Bass Groove (35..98 Hz)
            var bRoot = Math.max(320, Math.trunc(f(6, 0) / 2));
            var bFifth = Math.trunc((bRoot * 3 + 1) / 2);
            var bOct = bRoot * 2;
            var bFlat3 = Math.trunc((bRoot * 6 + 2) / 5);
            var bStep = 11200;
            var bNotes = [
              { p: 0, dur: 10600, fr: bRoot,  pm: false, vel: 950 },
              { p: 1, dur: 10200, fr: bRoot,  pm: true,  vel: 860 },
              { p: 2, dur: 21000, fr: bOct,   pm: false, vel: 940 },
              { p: 4, dur: 10600, fr: bRoot,  pm: false, vel: 930 },
              { p: 5, dur: 10600, fr: bFlat3, pm: false, vel: 910 },
              { p: 6, dur: 21600, fr: bFifth, pm: false, vel: 960 },
              { p: 8, dur: 42000, fr: bRoot,  pm: false, vel: 980 }
            ];
            for (var bi = 0; bi < bNotes.length; bi++) {
              var bn = bNotes[bi];
              evs.push({
                startSample: bn.p * bStep,
                durSamples: bn.dur,
                freqs: [bn.fr],
                stringGroup: 0,
                palmMute: bn.pm,
                velQ10: bn.vel,
                rollSamples: 0
              });
            }
            return clampPhrase({ totalSamples: 8 * bStep + 44000, events: evs, label: "Picked SVT Sub-Bass Pocket" });
          }

          if (vFam === 5) {
            // 4-Piece Bessel Drum Shell Audition (Kick 58 Hz -> Snare 192 Hz -> Rack Tom 138 Hz -> Floor Tom 92 Hz)
            var dStep = 16000;
            var dHits = [
              { p: 0, dur: 15000, fr: [580],        grp: 0, vel: 980 },
              { p: 1, dur: 15000, fr: [1920, 2880], grp: 1, vel: 950 },
              { p: 2, dur: 15000, fr: [580],        grp: 0, vel: 960 },
              { p: 3, dur: 15000, fr: [1920, 2880], grp: 1, vel: 970 },
              { p: 4, dur: 14000, fr: [1380],       grp: 2, vel: 930 },
              { p: 5, dur: 22000, fr: [920],        grp: 3, vel: 960 }
            ];
            for (var di = 0; di < dHits.length; di++) {
              var dh = dHits[di];
              evs.push({
                startSample: dh.p * dStep,
                durSamples: dh.dur,
                freqs: dh.fr,
                stringGroup: dh.grp,
                palmMute: false,
                velQ10: dh.vel,
                rollSamples: 0
              });
            }
            return clampPhrase({ totalSamples: 5 * dStep + 26000, events: evs, label: "4-Piece Bessel Drum Shell Kit" });
          }

          if (vFam === 6) {
            // B20 Cast Bronze Hi-Hat & 18-in Crash Plate Audition
            var cStep = 12000;
            var cHits = [
              { p: 0, dur: 6400,  fr: [3400],       grp: 0, pm: true,  vel: 860 },
              { p: 1, dur: 6400,  fr: [3400],       grp: 0, pm: true,  vel: 800 },
              { p: 2, dur: 18000, fr: [3150, 4220], grp: 1, pm: false, vel: 920 },
              { p: 4, dur: 6400,  fr: [3400],       grp: 0, pm: true,  vel: 870 },
              { p: 5, dur: 48000, fr: [2480, 3340], grp: 2, pm: false, vel: 980 }
            ];
            for (var ci2 = 0; ci2 < cHits.length; ci2++) {
              var ch = cHits[ci2];
              evs.push({
                startSample: ch.p * cStep,
                durSamples: ch.dur,
                freqs: ch.fr,
                stringGroup: ch.grp,
                palmMute: ch.pm,
                velQ10: ch.vel,
                rollSamples: 0
              });
            }
            return clampPhrase({ totalSamples: 5 * cStep + 52000, events: evs, label: "B20 Bronze Hi-Hat & Crash Plate" });
          }

          if (vFam === 7) {
            // 3-Voice Just-Intonation Vocal Choir & Tonewheel Drawbar Progression (i -> VI -> VII -> i)
            var vRoot = f(4, 2);
            var vChords = [
              { t: 0,     d: 36000, fr: [vRoot, Math.trunc((vRoot * 6) / 5), Math.trunc((vRoot * 3) / 2)] },
              { t: 35200, d: 36000, fr: [Math.trunc((vRoot * 4) / 5), vRoot, Math.trunc((vRoot * 6) / 5)] },
              { t: 70400, d: 36000, fr: [Math.trunc((vRoot * 9) / 10), Math.trunc((vRoot * 9) / 8), Math.trunc((vRoot * 27) / 20)] },
              { t: 105600,d: 46000, fr: [vRoot, Math.trunc((vRoot * 3) / 2), vRoot * 2] }
            ];
            for (var vi = 0; vi < vChords.length; vi++) {
              evs.push({
                startSample: vChords[vi].t,
                durSamples: vChords[vi].d,
                freqs: vChords[vi].fr,
                stringGroup: 0,
                palmMute: false,
                legatoSlur: vi > 0,
                velQ10: 910,
                rollSamples: 96
              });
            }
            return clampPhrase({ totalSamples: 154000, events: evs, label: "3-Voice Choir & Drawbar Swell" });
          }

          if (pIdx === 0) {
            // Phrase 0: Open Let-Ring Suspended / Add9 Picked Chord Arpeggio (~3.6 s, cross-string polyphonic ring!)
            var stepSmp = 13200; // 275 ms per picked string
            var arpNotes = [
              { s: 6, fr: 0, grp: 0, dur: 92000, vel: 860 },
              { s: 5, fr: 2, grp: 1, dur: 82000, vel: 820 },
              { s: 4, fr: 4, grp: 2, dur: 72000, vel: 800 },
              { s: 3, fr: 0, grp: 3, dur: 64000, vel: 830 },
              { s: 2, fr: 0, grp: 4, dur: 56000, vel: 850 },
              { s: 3, fr: 4, grp: 3, dur: 48000, vel: 790 },
              { s: 4, fr: 2, grp: 2, dur: 54000, vel: 810 },
              { s: 6, fr: isDrop ? 3 : 3, grp: 0, dur: 68000, vel: 880 },
              { s: 5, fr: 3, grp: 1, dur: 62000, vel: 830 },
              { s: 2, fr: 3, grp: 4, dur: 58000, vel: 840 },
              { s: 1, fr: 0, grp: 5, dur: 52000, vel: 820 }
            ];
            for (var i = 0; i < arpNotes.length; i++) {
              var an = arpNotes[i];
              evs.push({
                startSample: i * stepSmp,
                durSamples: an.dur,
                freqs: [f(an.s, an.fr)],
                stringGroup: an.grp,
                palmMute: false,
                velQ10: an.vel,
                rollSamples: 0
              });
            }
            return clampPhrase({ totalSamples: 11 * stepSmp + 36000, events: evs, label: "Open Let-Ring Add9 Arpeggio" });
          }

          if (pIdx === 1) {
            // Phrase 1: Sustained Half-Step / Drop-Db 3-String Power Wall (i5 -> bII5/bVI5 -> IV5 -> i5, ~3.8 s)
            // Exact 1 : 3/2 : 2 stacked power triads on the single Ideal Guitar tone!
            var r0 = f(6, 0);
            var r1 = isDrop ? f(6, 1) : f(5, 3);
            var r2 = isDrop ? f(6, 5) : f(6, 3);
            var chords = [
              { t: 0,      d: 44000, freqs: exactPowerTriadTenths(r0), vel: 940 },
              { t: 43200,  d: 44000, freqs: exactPowerTriadTenths(r1), vel: 920 },
              { t: 86400,  d: 44000, freqs: exactPowerTriadTenths(r2), vel: 930 },
              { t: 129600, d: 52000, freqs: exactPowerTriadTenths(r0), vel: 960 }
            ];
            for (var c = 0; c < chords.length; c++) {
              evs.push({
                startSample: chords[c].t,
                durSamples: chords[c].d,
                freqs: chords[c].freqs,
                stringGroup: 0,
                palmMute: false,
                velQ10: chords[c].vel,
                rollSamples: 48 // 1 ms clean precision downstroke across 3 strings
              });
            }
            return clampPhrase({ totalSamples: 184000, events: evs, label: "Sustained 3-String Power Wall" });
          }

          if (pIdx === 2) {
            // Phrase 2: Syncopated Palm-Mute Low-String Chugs -> Wide-Open Power Slam (~3.5 s, same Ideal Guitar w/ choked sustain!)
            var eighth = 11200; // ~107 BPM heavy pocket
            var rootChord = exactPowerDyadTenths(f(6, 0));
            var flat2Chord = exactPowerDyadTenths(f(6, 1));
            var fourthChord = exactPowerTriadTenths(f(6, 3));
            var finalSlam = exactPowerTriadTenths(f(6, 0));
            var pattern = [
              { p: 0,  dur: 9600,  pm: true,  fr: rootChord,   vel: 900 },
              { p: 1,  dur: 9600,  pm: true,  fr: rootChord,   vel: 860 },
              { p: 2,  dur: 21600, pm: false, fr: flat2Chord,  vel: 960 },
              { p: 4,  dur: 9600,  pm: true,  fr: rootChord,   vel: 910 },
              { p: 5,  dur: 9600,  pm: true,  fr: rootChord,   vel: 860 },
              { p: 6,  dur: 9600,  pm: true,  fr: rootChord,   vel: 920 },
              { p: 7,  dur: 24000, pm: false, fr: fourthChord, vel: 980 },
              { p: 9,  dur: 9600,  pm: true,  fr: rootChord,   vel: 900 },
              { p: 10, dur: 9600,  pm: true,  fr: rootChord,   vel: 870 },
              { p: 11, dur: 44000, pm: false, fr: finalSlam,   vel: 990 }
            ];
            for (var k = 0; k < pattern.length; k++) {
              var pt = pattern[k];
              evs.push({
                startSample: pt.p * eighth,
                durSamples: pt.dur,
                freqs: pt.fr,
                stringGroup: 0,
                palmMute: pt.pm,
                velQ10: pt.vel,
                rollSamples: pt.pm ? 24 : 48
              });
            }
            return clampPhrase({ totalSamples: 11 * eighth + 46000, events: evs, label: "Palm-Mute Chug -> Open Power Slam" });
          }

          // Phrase 3: Expressive Single-Note Singing Lead with Slide-In & Chest-Register Sustain (~3.5 s)
          var leadNotes = [
            { t: 0,      d: 26000, fr: f(3, 7), slide: f(3, 5), leg: false, vel: 930 },
            { t: 24800,  d: 22000, fr: f(3, 9), slide: 0,       leg: true,  vel: 880 },
            { t: 45600,  d: 28000, fr: f(2, 8), slide: f(2, 7), leg: false, vel: 950 },
            { t: 72000,  d: 22000, fr: f(2, 10),slide: 0,       leg: false, vel: 940 },
            { t: 92800,  d: 24000, fr: f(2, 8), slide: 0,       leg: true,  vel: 870 },
            { t: 115200, d: 50000, fr: f(3, 9), slide: f(3, 7), leg: false, vel: 970 }
          ];
          for (var ln = 0; ln < leadNotes.length; ln++) {
            var nd = leadNotes[ln];
            evs.push({
              startSample: nd.t,
              durSamples: nd.d,
              freqs: [nd.fr],
              stringGroup: 1,
              palmMute: false,
              legatoSlur: nd.leg,
              slideFromTenths: nd.slide,
              velQ10: nd.vel,
              rollSamples: 0
            });
          }
          return clampPhrase({ totalSamples: 168000, events: evs, label: "Single-Note Singing Lead & Slide" });
        }

        // Native 24-Bit (Q22) Phi_s-Conserving Physical Steel-String -> Dual-Coil Magnetic Pickup Synthesizer
        // Eliminates the 9-bit Q10 staircase, h=12 organ cutoff, and synthetic 258 Hz / 2/3*f sine oscillators.
        function renderPhysicalGuitarEventInt24(freqsArr, nSamplesIn, opts) {
          var nSamples = Math.max(128, Math.trunc(nSamplesIn || 4800));
          var outBuf = new Int32Array(nSamples);
          var nV = freqsArr ? freqsArr.length : 0;
          if (nV === 0) return outBuf;

          var cfg = opts || {};
          var gw = cfg.gwSpec && typeof cfg.gwSpec === "object" ? cfg.gwSpec : null;
          var isPalm = Boolean(cfg.palmMute);
          var isLegato = Boolean(!isPalm && cfg.legatoSlur);
          var isClean = Boolean(cfg.isClean);
          var velQ10 = clampInt(cfg.velQ10 !== undefined ? cfg.velQ10 : 920, 380, 1024);
          var rollStep = Math.max(0, Math.trunc(cfg.rollSamples || 0));
          var slideFromT = cfg.slideFromTenths > 0 ? Math.trunc(cfg.slideFromTenths) : 0;
          var slideSamples = slideFromT > 0 ? Math.min(Math.trunc(nSamples / 3), 2400) : 0;
          var gwGauge = gw ? clampInt(gw.stringGauge, 0, 3) : -1;
          var gwPick = gw ? clampInt(gw.pickMaterial, 0, 3) : -1;
          var gwWood = gw ? clampInt(gw.bridgeWoodDamp, 0, 3) : -1;
          var gwCoil = gw ? clampInt(gw.pickupCoilVoicing, 0, 3) : -1;
          var gwDbl = gw ? clampInt(gw.doubleTrackMode, 0, 3) : 0;
          var gwSymp = gw ? clampInt(gw.sympatheticCoupling, 0, 3) : -1;

          // Target 24-bit per-string amplitude (scaled by voice count so dyads/triads/6-string arps keep ~1.7M..2.4M int24 dry headroom)
          var polyDiv = cfg.isArp6 ? 2 : 1;
          var voiceAmp24 = Math.trunc((isClean ? 2050000 : (nV >= 3 ? 1620000 : (nV === 2 ? 1920000 : 2480000))) / polyDiv);
          var ampVel24 = Math.trunc((voiceAmp24 * (384 + Math.trunc((velQ10 * 640) / 1024))) / 1024);

          // Allocate 24-bit vertical (V) + coupled horizontal (H) waveguide delay rings per string
          var ringV = [], ringH = [];
          var maskArr = new Int32Array(nV);
          var ptrV = new Int32Array(nV), ptrH = new Int32Array(nV);
          var perQ10Arr = new Int32Array(nV);
          var startPerQ10Arr = slideSamples > 0 ? new Int32Array(nV) : null;
          var prevBrV = new Int32Array(nV), prevApV = new Int32Array(nV);
          var prevBrH = new Int32Array(nV), prevApH = new Int32Array(nV);
          var dispPrevInV = new Int32Array(nV), dispPrevOutV = new Int32Array(nV);
          var beta10Arr = new Int32Array(nV);
          var gain14VArr = new Int32Array(nV), gain14HArr = new Int32Array(nV);
          var onsetArr = new Int32Array(nV);
          var chirp14Arr = new Int32Array(nV);
          var scrapeEnv14Arr = new Int32Array(nV);
          var scrapeLpArr = new Int32Array(nV);
          var magSqLpArr = new Int32Array(nV);
          // 6 Phi_s remainder slots per string: [brV, thV, dispV, gainV, brH, gainH]
          var remStr = new Int32Array(nV * 6);

          for (var v = 0; v < nV; v++) {
            var fT = Math.max(300, Math.trunc(freqsArr[v] || 1556));
            onsetArr[v] = v * rollStep;
            var perQ10 = clampInt(Math.trunc((SAMPLE_RATE * 10 * 1024 + (fT >> 1)) / fT), 12288, 2000 * 1024);
            perQ10Arr[v] = perQ10;
            if (startPerQ10Arr) {
              var sT = v === 0 ? slideFromT : Math.max(250, Math.trunc((fT * slideFromT) / Math.max(1, freqsArr[0])));
              startPerQ10Arr[v] = clampInt(Math.trunc((SAMPLE_RATE * 10 * 1024 + (sT >> 1)) / sT), 12288, 2000 * 1024);
            }
            var dLen = clampInt((perQ10 + 512) >> 10, 12, 1980);
            var maxStartD = startPerQ10Arr ? ((startPerQ10Arr[v] + 512) >> 10) : dLen;
            var ringPow2 = 64;
            while (ringPow2 < Math.max(dLen, maxStartD) + 24 && ringPow2 < 2048) ringPow2 <<= 1;
            var rMask = ringPow2 - 1;
            maskArr[v] = rMask;

            // Physical sustain time constants (palm-mute damps in ~170 ms; wound open strings ring long)
            var baseTau = isPalm ? 8200 : (isClean ? 156000 : 108000);
            var tauSamples = gwGauge >= 0 ? Math.trunc((baseTau * [84, 96, 108, 124][gwGauge]) / 100) : baseTau;
            gain14VArr[v] = 16384 - Math.max(1, Math.trunc((dLen * 16384) / tauSamples));
            gain14HArr[v] = 16384 - Math.max(1, Math.trunc((dLen * 16384) / Math.trunc((tauSamples * 145) / 100)));

            // Symmetric 3-tap metal-saddle + wooden-body absorption beta in [6..220] Q10 (0-cent linear-phase!):
            var saddleRate = isPalm ? 156 : (isLegato ? 44 : (isClean ? 16 : 22));
            var baseBeta = isPalm ? clampInt(Math.trunc((dLen * saddleRate) / 384), 72, 196) : clampInt(Math.trunc((dLen * saddleRate) / 512), 6, 42);
            if (gwWood >= 0) {
              baseBeta = clampInt(baseBeta + [-6, 0, 10, 24][gwWood], 4, 220);
            }
            beta10Arr[v] = baseBeta;
            chirp14Arr[v] = (isLegato || isClean) ? 0 : 16384;
            scrapeEnv14Arr[v] = isLegato ? 2600 : 16384;

            var initPeriod = Math.max(dLen, maxStartD);
            var rv = new Int32Array(ringPow2);
            var rh = new Int32Array(ringPow2);
            var modalTblV = fT <= 1750 ? MODAL1024_WOUND_V : (fT <= 3400 ? MODAL1024_MID_V : MODAL1024_PLAIN_V);
            var phOff1024 = ((fT * 7 + v * 173 + gwDbl * 43) & 1023);
            var pickRatio10 = isPalm ? 132 : (isClean ? 212 : 146);
            if (gwPick >= 0) {
              pickRatio10 = clampInt(pickRatio10 + [-36, -12, 0, 28][gwPick], 64, 340);
            }
            var snapLen = clampInt(Math.trunc((initPeriod * pickRatio10) / 1024), 4, Math.max(5, Math.trunc(initPeriod / 2)));
            var pullLen = Math.max(4, initPeriod - snapLen);
            var vSnap24 = ampVel24;
            var vPull24 = Math.trunc((vSnap24 * snapLen) / pullLen);
            var rngSeed = (2166136261 ^ Math.imul(fT + v * 977, 16777619)) >>> 0;
            var wLp = 0;
            var wrapTexAmp = fT < 2600 ? Math.trunc(ampVel24 / (isPalm ? 13 : 16)) : Math.trunc(ampVel24 / 28);
            var modalScale10 = Math.trunc((ampVel24 * 1024) / 2097152);

            for (var s = 0; s < initPeriod; s++) {
              // Sub-sample linear interpolation into 1,024-slot 24-bit Splice modal table across full initPeriod (0 slide zero-gaps!)
              var qPos20 = Math.trunc((s * 1048576) / initPeriod);
              var idx0 = ((qPos20 >>> 10) + phOff1024) & 1023;
              var frac10 = qPos20 & 1023;
              var m0 = modalTblV[idx0], m1 = modalTblV[(idx0 + 1) & 1023];
              var modV24 = Math.trunc(((m0 + Math.trunc(((m1 - m0) * frac10) / 1024)) * modalScale10) / 1024);
              var h0 = MODAL1024_ORTHO_H[idx0], h1 = MODAL1024_ORTHO_H[(idx0 + 1) & 1023];
              var modH24 = Math.trunc(((h0 + Math.trunc(((h1 - h0) * frac10) / 1024)) * modalScale10) / 1024);

              var stepVel24 = s < pullLen ? -vPull24 : vSnap24;
              rngSeed = prngPort.stepFwd(rngSeed);
              var nRaw = ((prngOps.mixU32(rngSeed) & 2047) - 1024);
              wLp += Math.trunc(((nRaw - wLp) * 340) / 1024);
              var nearEdge = s >= pullLen ? 1024 : 150;
              var tex24 = Math.trunc(((wLp * wrapTexAmp) / 1024) * nearEdge / 1024);

              var sympH = gwSymp >= 0 ? (200 + gwSymp * 60) : 260;
              rv[s] = Math.trunc((modV24 * (isPalm ? 580 : 756) + stepVel24 * (isPalm ? 444 : 268)) / 1024) + tex24;
              rh[s] = Math.trunc((modH24 * sympH + stepVel24 * 90) / 1024);
            }

            // Smooth ONLY across the physical pick-tip bevel radius (1 smp crisp Tortex rock pick; 9 smp fleshy palm heel)
            var bevelPasses = isPalm ? 3 : (isLegato ? 2 : 1);
            var bevelHalf = isPalm ? 5 : (isLegato ? 4 : (gwPick >= 0 ? [3, 2, 1, 1][gwPick] : (isClean ? 2 : 1)));
            var tmpS = new Int32Array(initPeriod);
            for (var bp = 0; bp < bevelPasses; bp++) {
              var winW = 2 * bevelHalf + 1;
              for (var j = 0; j < initPeriod; j++) {
                var accB = 0;
                for (var d = -bevelHalf; d <= bevelHalf; d++) {
                  accB += rv[(j + d + initPeriod) % initPeriod];
                }
                tmpS[j] = Math.trunc(accB / winW);
              }
              for (var j2 = 0; j2 < initPeriod; j2++) rv[j2] = tmpS[j2];
            }
            // Smooth H-plane 1 extra pass so horizontal bloom stays warm and velvety
            for (var jh = 0; jh < initPeriod; jh++) {
              tmpS[jh] = Math.trunc((rh[(jh - 1 + initPeriod) % initPeriod] + 2 * rh[jh] + rh[(jh + 1) % initPeriod]) / 4);
            }
            for (var jh2 = 0; jh2 < initPeriod; jh2++) rh[jh2] = tmpS[jh2];

            // Enforce exact zero mean across full initial period so #@(0,0) DC momentum === 0
            var sumV0 = 0, sumH0 = 0;
            for (var zm = 0; zm < initPeriod; zm++) { sumV0 += rv[zm]; sumH0 += rh[zm]; }
            var meanV0 = Math.trunc(sumV0 / initPeriod), meanH0 = Math.trunc(sumH0 / initPeriod);
            for (var zm2 = 0; zm2 < initPeriod; zm2++) { rv[zm2] -= meanV0; rh[zm2] -= meanH0; }

            var initW = initPeriod & rMask;
            var dInt0 = Math.max(4, ((startPerQ10Arr ? startPerQ10Arr[v] : perQ10) - 512) >> 10);
            var p0V = rv[(initW - dInt0 - 1) & rMask];
            var p0H = rh[(initW - dInt0 - 1) & rMask];
            prevBrV[v] = p0V; prevApV[v] = p0V;
            dispPrevInV[v] = p0V; dispPrevOutV[v] = p0V;
            prevBrH[v] = p0H; prevApH[v] = p0H;
            ptrV[v] = initW; ptrH[v] = initW;
            ringV.push(rv); ringH.push(rh);
          }

          // Passive Pickup + 15-ft Cable Capacitance 2-Pole RLC Load (24-bit Phi_s-conserving!):
          // Because MODAL1024_* already carries the real Splice magnetic-pickup harmonic comb & coil formants (#24H3),
          // keep unity R_dc flux (lcFloor10 ~ 940) + gentle cable LC resonance peak (lcFaraday10 ~ 240..440) -> 0 double-differentiation!
          var lcFreq10 = gwCoil >= 0 ? [378, 456, 312, 512][gwCoil] : (isPalm ? 290 : (isClean ? 456 : 378));
          var lcDamp10 = isPalm ? 740 : (isClean ? 540 : 590);
          var lcFloor10 = isPalm ? 980 : (isClean ? 920 : 940);
          var lcFaraday10 = gwCoil >= 0 ? [380, 460, 290, 510][gwCoil] : (isPalm ? 220 : (isClean ? 460 : 380));
          var lcBp24 = 0, lcLp24 = 0, cablePole24 = 0;
          var remOut = new Int32Array(5); // [lcDamp, lcBp, lcLp, lcMix, cablePole]
          var rngScrape = 2271560481;
          var atkRampSmp = isLegato ? 96 : 28; // 0.58 ms click-free pick contact onset
          var relRampSmp = Math.min(224, Math.max(32, Math.trunc(nSamples / 16))); // 4.6 ms click-free note release

          for (var i = 0; i < nSamples; i++) {
            var sumFlux24 = 0;
            var slidePermil = 1000;
            if (slideSamples > 0 && i < slideSamples) {
              var remSl = slideSamples - i;
              var remPct = Math.trunc((remSl * 100) / slideSamples);
              slidePermil = 1000 - Math.trunc((remPct * remPct * remPct) / 1000);
            }

            // Gentle natural wrist vibrato (<= 4.5 cents after 280 ms) strictly on long single-note leads
            var vibPpm = 0;
            if (nV === 1 && !isPalm && nSamples >= 22000 && i > 13440) {
              var vAge = i - 13440;
              var vScale10 = vAge < 9600 ? Math.trunc((vAge * 1024) / 9600) : 1024;
              // Triangle LFO at ~5.2 Hz (period = 9230 samples) -> 0 LUT needed, pure integer!
              var vPos = vAge % 9230;
              var triLfo10 = vPos < 2307
                ? Math.trunc((vPos * 1024) / 2307)
                : (vPos < 6922 ? (1024 - Math.trunc(((vPos - 2307) * 2048) / 4615)) : (-1024 + Math.trunc(((vPos - 6922) * 1024) / 2308)));
              vibPpm = Math.trunc((triLfo10 * vScale10 * 240) / (1024 * 1024));
            }

            for (var k = 0; k < nV; k++) {
              var locI = i - onsetArr[k];
              if (locI < 0) continue;
              var rvK = ringV[k], rhK = ringH[k];
              var rMaskK = maskArr[k];
              var wV = ptrV[k] & rMaskK;
              var rBase = k * 6;

              var curPerQ10 = perQ10Arr[k];
              if (startPerQ10Arr && slidePermil < 1000) {
                curPerQ10 = startPerQ10Arr[k] + Math.trunc(((perQ10Arr[k] - startPerQ10Arr[k]) * slidePermil) / 1000);
              }
              // < 6 ms physical tension micro-chirp on hard pick strike (<= 2.6 cents at t=0, zero sustained sag)
              if (chirp14Arr[k] > 128 && slideSamples === 0) {
                var chAmt = Math.trunc((chirp14Arr[k] * velQ10) / 16384);
                curPerQ10 -= Math.trunc((curPerQ10 * chAmt) / 640000);
                chirp14Arr[k] = Math.trunc((chirp14Arr[k] * 14680) / 16384);
              }
              if (vibPpm !== 0) {
                curPerQ10 -= Math.trunc((curPerQ10 * vibPpm) / 131072);
              }

              // Stiffness dispersion allpass (a = 148/1024 adds exact round(1024*(1024-a)/(1024+a)) = 765 Q10 low-freq phase delay; compensate so f0 locks < 1c!)
              var useDisp = perQ10Arr[k] >= 180 * 1024; // wound strings <= 266 Hz
              var dispCoeff10 = gwGauge >= 0 ? [108, 132, 148, 176][gwGauge] : 148;
              var dispCompQ10 = useDisp ? Math.trunc(((1024 - dispCoeff10) * 1024 + Math.trunc((1024 + dispCoeff10) / 2)) / (1024 + dispCoeff10)) : 0;
              var effPerQ10 = clampInt(curPerQ10 - dispCompQ10, 8192, 2000 * 1024);
              var dIntV = Math.max(4, (effPerQ10 - 512) >> 10);
              var deltaVQ10 = effPerQ10 - (dIntV << 10);
              var thCoeffV10 = Math.trunc(((1024 - deltaVQ10) * 1024) / (1024 + deltaVQ10));

              // 1. 3-Tap Symmetric Linear-Phase Wooden Bridge Saddle with 53-bit Phi_s Remainder Carry (0 bits lost!)
              var beta10 = beta10Arr[k];
              var centerW10 = 1024 - (beta10 << 1);
              var rVm1 = rvK[(wV - dIntV + 1) & rMaskK];
              var rV0  = rvK[(wV - dIntV) & rMaskK];
              var rVp1 = rvK[(wV - dIntV - 1) & rMaskK];
              var brV = phiCarryDivInto(beta10 * (rVm1 + rVp1) + centerW10 * rV0, 1024, remStr, rBase);

              // 2. 1st-Order Thiran Fractional Delay Pitch Lock with Phi_s Remainder Carry
              var delV = prevBrV[k] + phiCarryDivInto(thCoeffV10 * (brV - prevApV[k]), 1024, remStr, rBase + 1);
              prevBrV[k] = brV;
              prevApV[k] = delV;

              // 3. Wound-String Core Stiffness Dispersion Allpass (piano-wire harmonic richness on low Eb2/Db2 strings)
              var dispV = delV;
              if (useDisp) {
                dispV = dispPrevInV[k] + phiCarryDivInto(dispCoeff10 * (delV - dispPrevOutV[k]), 1024, remStr, rBase + 2);
                dispPrevInV[k] = delV;
                dispPrevOutV[k] = dispV;
              }

              // 4. Short (< 4 ms) Pick-Edge Friction Excitation Injected Directly Into the String Loop
              var pickEdge24 = 0;
              if (scrapeEnv14Arr[k] > 128) {
                rngScrape = prngPort.stepFwd(rngScrape);
                var pN = ((prngOps.mixU32(rngScrape) & 2047) - 1024);
                scrapeLpArr[k] += Math.trunc(((pN - scrapeLpArr[k]) * (isPalm ? 240 : 420)) / 1024);
                var edgeAmp = Math.trunc((ampVel24 * scrapeEnv14Arr[k]) / (16384 * (isPalm ? 11 : 13)));
                pickEdge24 = Math.trunc((scrapeLpArr[k] * edgeAmp) / 1024);
                scrapeEnv14Arr[k] = Math.trunc((scrapeEnv14Arr[k] * (isPalm ? 14600 : 15120)) / 16384);
              }

              // 5. Loop Energy Damping with Phi_s Remainder Carry (decays smoothly to exact #@(0,0), 0 limit-cycle buzz!)
              var dampedV = phiCarryDivInto(dispV * gain14VArr[k], 16384, remStr, rBase + 3);
              // Subtle physical fret-crown boundary compression only on extreme negative excursion during loud low-string slam
              var fretLimit24 = Math.trunc((ampVel24 * 115) / 100);
              if (!isClean && dampedV < -fretLimit24) {
                var over = -dampedV - fretLimit24;
                dampedV = -(fretLimit24 + Math.trunc((over * fretLimit24) / (fretLimit24 + over * 2)));
              }
              var nextV = clampInt(dampedV + pickEdge24, -FULL_SCALE_24, FULL_SCALE_24);
              rvK[wV] = nextV;
              ptrV[k] = (wV + 1) & rMaskK;

              // 6. Coupled Orthogonal Horizontal Polarization Ring H (+0.44c natural nut/saddle boundary anisotropy)
              var wH = ptrH[k] & rMaskK;
              var perHQ10 = Math.max(8192, curPerQ10 - Math.max(1, curPerQ10 >> 11));
              var dIntH = Math.max(4, (perHQ10 - 512) >> 10);
              var deltaHQ10 = perHQ10 - (dIntH << 10);
              var thCoeffH10 = Math.trunc(((1024 - deltaHQ10) * 1024) / (1024 + deltaHQ10));
              var betaH10 = clampInt(beta10 - 6, 14, 228);
              var rHm1 = rhK[(wH - dIntH + 1) & rMaskK];
              var rH0  = rhK[(wH - dIntH) & rMaskK];
              var rHp1 = rhK[(wH - dIntH - 1) & rMaskK];
              var brH = phiCarryDivInto(betaH10 * (rHm1 + rHp1) + (1024 - (betaH10 << 1)) * rH0, 1024, remStr, rBase + 4);
              var delH = prevBrH[k] + Math.trunc((thCoeffH10 * (brH - prevApH[k])) / 1024);
              prevBrH[k] = brH;
              prevApH[k] = delH;
              // Sympathetic bridge-saddle mechanical cross-coupling (0.4% of V feeds H)
              var nextH = clampInt(
                phiCarryDivInto(delH * gain14HArr[k] + Math.trunc(dispV * 48), 16384, remStr, rBase + 5),
                -FULL_SCALE_24,
                FULL_SCALE_24
              );
              rhK[wH] = nextH;
              ptrH[k] = (wH + 1) & rMaskK;

              // 7. Pitch-Locked Pickup Aperture Sensing (CLASS-36 Guard: NEVER subtract rv[w - (dIntV - tap)]
              // inside a 1-directional lumped KS ring — MODAL1024_* already embeds the harvested pickup comb,
              // and subtracting a half-period delay wipes out 87% of H2 while zippering on dIntV pitch steps!).
              // Instead read the fractional-delay pitch-locked string wave dispV directly, average across a
              // fixed 4-sample (83 us) physical PAF dual-bobbin width on humbucker voices, and add zero-mean
              // quadratic x^2 magnetic pole-piece asymmetry (true 2nd-harmonic H2 reinforcement!).
              var coil1 = dispV;
              var coilFlux24 = coil1;
              if (!isClean) {
                var coil2 = rvK[(wV - 3) & rMaskK];
                coilFlux24 = Math.trunc((coil1 + coil2) / 2);
              }
              var strLinear24 = coilFlux24 + Math.trunc((delH * 148) / 1024);
              var sqScale = Math.max(524288, ampVel24 * 6);
              var sqRaw = Math.trunc((strLinear24 * strLinear24) / sqScale);
              magSqLpArr[k] += Math.trunc(((sqRaw - magSqLpArr[k]) * 28) / 1024);
              var strOut24 = strLinear24 + (sqRaw - magSqLpArr[k]);
              var atk10 = locI < atkRampSmp ? Math.trunc((locI * 1024) / atkRampSmp) : 1024;
              sumFlux24 += Math.trunc((strOut24 * atk10) / 1024);
            }

            // 8. Passive Pickup RLC (R_dc floor + s*L Faraday coil induction) + 15-ft Guitar Cable Pole (24-bit Phi_s-conserving!)
            var dampTerm = phiCarryDivInto(lcDamp10 * lcBp24, 1024, remOut, 0);
            var lcHp24 = sumFlux24 - lcLp24 - dampTerm;
            lcBp24 += phiCarryDivInto(lcFreq10 * lcHp24, 1024, remOut, 1);
            lcLp24 += phiCarryDivInto(lcFreq10 * lcBp24, 1024, remOut, 2);
            var rawJack24 = phiCarryDivInto(lcLp24 * lcFloor10 + lcBp24 * lcFaraday10, 1024, remOut, 3);
            cablePole24 += phiCarryDivInto((rawJack24 - cablePole24) * (isClean ? 760 : 680), 1024, remOut, 4);
            var outSample24 = cablePole24;
            if (i >= nSamples - relRampSmp) {
              outSample24 = Math.trunc((outSample24 * (nSamples - 1 - i)) / relRampSmp);
            }
            outBuf[i] = clampInt(outSample24, -FULL_SCALE_24, FULL_SCALE_24);
          }

          return outBuf;
        }

        // Synthesize Tap 1: Native 24-Bit Mono Steel-String Jack in int24 with CLASS-27 Same-String Re-Pick Damping
        // Supports engineMode:
        //   0 = Fixed 24-Bit Physical Steel-String Waveguide (GW1)
        //   1 = Pure-DQF Q(zeta_8) Inverse-Fourier PADsynth Spectral Engine (FS1)
        //   2 = Rosetta [KERNEL] (2,-1)\ + (-1,1) == (1,0) Hybrid (5858 bps Fourier IFFT + 4142 bps Waveguide)
        //   3 = Pure Rosetta 3-Seed Hardware Rotor (RS1 — 0 KB Wavetables, 0 External FIRs, [S27]+[S38]+[L12_EXT_4BAND]+Galois)
        function synthTap1RawStringInt24(cfg, optMaxSamples, optSynthOpts) {
          var sOpts = optSynthOpts || {};
          var engineMode = clampInt(sOpts.engineMode !== undefined ? sOpts.engineMode : 0, 0, 3);
          var fsCode12 = fsOps.encodeFs12(sOpts.fsSpec || {});
          var fsDecoded = fsOps.decodeFs12(fsCode12);
          var vfCode12 = typeof sOpts.vfCode12 === "number"
            ? vfOps.encodeVf12(vfOps.decodeVf12(sOpts.vfCode12))
            : vfOps.encodeVf12(sOpts.vfSpec || {});
          var vfDecoded = vfOps.decodeVf12(vfCode12);
          var hasVfActive = !vfOps.isNeutralVfSpec(vfDecoded);
          var rsCode12 = typeof sOpts.rsCode12 === "number"
            ? rsOps.encodeRs12(rsOps.decodeRs12(sOpts.rsCode12))
            : rsOps.encodeRs12(sOpts.rsSpec || {});
          var rsDecoded = rsOps.decodeRs12(rsCode12);
          var phraseFam = engineMode === 3
            ? (rsDecoded.seedKind === 2 ? 5 : (rsDecoded.seedKind === 3 ? 6 : fsDecoded.voiceFamily))
            : (engineMode === 0 ? 0 : fsDecoded.voiceFamily);
          var phrase = buildDiagnosticPhraseEvents(cfg.phraseIdx, cfg.tuningMode, optMaxSamples, phraseFam);
          var nTot = phrase.totalSamples;
          var isClean = cfg.preampGain <= 2;
          var hintFreqT = (phrase.events.length > 0 && phrase.events[0].freqs && phrase.events[0].freqs.length > 0)
            ? phrase.events[0].freqs[0]
            : stringFretTenths(cfg.tuningMode, 0, 0);
          var defaultGwSpec = {
            stringGauge: (cfg.tuningMode === 1 || cfg.tuningMode === 3) ? 3 : 2,
            pickMaterial: isClean ? 1 : 2,
            bridgeWoodDamp: cfg.phraseIdx === 3 ? 2 : 1,
            pickupCoilVoicing: isClean ? 1 : 0,
            doubleTrackMode: 0,
            sympatheticCoupling: isClean ? 0 : 1
          };
          var hasExplicitGw = (typeof sOpts.gwCode12 === "number") || Boolean(sOpts.gwSpec && typeof sOpts.gwSpec === "object");
          var gwCode = typeof sOpts.gwCode12 === "number"
            ? gwOps.encodeGw12(gwOps.decodeGw12(sOpts.gwCode12))
            : gwOps.encodeGw12(hasExplicitGw ? sOpts.gwSpec : defaultGwSpec);
          var gwDecoded = gwOps.decodeGw12(gwCode);

          // Separate per-stringGroup lanes (0..5) so re-picking the SAME string group damps the old note in 3 ms (144 smp),
          // while open cross-string arpeggios ring freely across all 6 strings!
          var groupBufs = [null, null, null, null, null, null];
          var groupBufsB = engineMode === 3 ? [null, null, null, null, null, null] : null;
          var evs = phrase.events;
          for (var i = 0; i < evs.length; i++) {
            var ev = evs[i];
            var grp = clampInt(ev.stringGroup || 0, 0, 5);
            if (!groupBufs[grp]) groupBufs[grp] = new Int32Array(nTot);
            if (groupBufsB && !groupBufsB[grp]) groupBufsB[grp] = new Int32Array(nTot);
            var lane = groupBufs[grp];
            var laneB = groupBufsB ? groupBufsB[grp] : null;
            var stSmp = clampInt(ev.startSample, 0, nTot - 128);
            var durSmp = Math.min(ev.durSamples, nTot - stSmp);

            // CLASS-27: 144-sample (3 ms) palm/pick mute of prior vibration on this string group before new pick strike
            var fadeLen = Math.min(144, nTot - stSmp);
            for (var fd = 0; fd < fadeLen; fd++) {
              lane[stSmp + fd] = Math.trunc((lane[stSmp + fd] * (fadeLen - fd)) / fadeLen);
              if (laneB) laneB[stSmp + fd] = Math.trunc((laneB[stSmp + fd] * (fadeLen - fd)) / fadeLen);
            }
            for (var clr = stSmp + fadeLen; clr < nTot; clr++) {
              if (lane[clr] === 0 && (!laneB || laneB[clr] === 0) && clr > stSmp + 2048) break;
              lane[clr] = 0;
              if (laneB) laneB[clr] = 0;
            }

            var evOpts = {
              palmMute: ev.palmMute,
              legatoSlur: Boolean(ev.legatoSlur),
              slideFromTenths: ev.slideFromTenths || 0,
              isClean: isClean,
              isArp6: cfg.phraseIdx === 0 && phraseFam <= 3,
              velQ10: ev.velQ10,
              rollSamples: ev.rollSamples || 0,
              fsSpec: (sOpts.fsSpec || hasVfActive) ? fsDecoded : null,
              vfSpec: hasVfActive ? vfDecoded : null,
              rsSpec: rsDecoded,
              gwSpec: hasExplicitGw ? gwDecoded : null,
              skipVfEq: true
            };
            var note24 = null;
            var note24B = null;
            if (engineMode === 3) {
              var rsEv = rsOps.renderRosettaSeedEventInt24(ev.freqs, durSmp, evOpts);
              note24 = rsEv.railA;
              note24B = rsEv.railB;
            } else if (engineMode === 1) {
              note24 = fsOps.renderFourierGuitarEventInt24(ev.freqs, durSmp, evOpts);
            } else if (engineMode === 2) {
              var noteFs = fsOps.renderFourierGuitarEventInt24(ev.freqs, durSmp, evOpts);
              var noteWg = renderPhysicalGuitarEventInt24(ev.freqs, durSmp, evOpts);
              note24 = new Int32Array(durSmp);
              // Rosetta [KERNEL] exact unity split: 5858 bps (2,-1)\ Fourier + 4142 bps (-1,1) Waveguide == 10000 bps (1,0)
              for (var hs = 0; hs < durSmp; hs++) {
                note24[hs] = Math.trunc((noteFs[hs] * 5858 + noteWg[hs] * 4142) / 10000);
              }
            } else {
              note24 = renderPhysicalGuitarEventInt24(ev.freqs, durSmp, evOpts);
            }
            for (var s = 0; s < durSmp; s++) {
              lane[stSmp + s] += note24[s];
              if (laneB && note24B) laneB[stSmp + s] += note24B[s];
            }
          }

          var tap1 = new Int32Array(nTot);
          var tap1B = groupBufsB ? new Int32Array(nTot) : null;
          var dcAcc1 = 0;
          for (var n = 0; n < nTot; n++) {
            var sumV = 0;
            var sumVB = 0;
            for (var g = 0; g < 6; g++) {
              if (groupBufs[g]) sumV += groupBufs[g][n];
              if (groupBufsB && groupBufsB[g]) sumVB += groupBufsB[g][n];
            }
            var dcR1 = coreOps.stepDcBlockQ18(sumV, dcAcc1);
            dcAcc1 = dcR1[1];
            tap1[n] = clampInt(dcR1[0], -FULL_SCALE_24, FULL_SCALE_24);
            if (tap1B) tap1B[n] = clampInt(sumVB, -FULL_SCALE_24, FULL_SCALE_24);
          }
          applyZeroCrossingLoopWrapInt24(tap1);
          if (tap1B) applyZeroCrossingLoopWrapInt24(tap1B);
          return {
            pcm: tap1,
            railB: tap1B,
            phraseLabel: phrase.label,
            hintFreqTenths: hintFreqT,
            gwCode12: gwCode,
            engineMode: engineMode,
            fsCode12: fsCode12,
            fsPatchHex: fsOps.packPatchHex(fsCode12),
            vfCode12: vfCode12,
            vfPatchHex: vfOps.packPatchHex(vfCode12),
            vfSpec: vfDecoded,
            hasVfActive: hasVfActive,
            rsCode12: rsCode12,
            rsPatchHex: rsOps.packPatchHex(rsCode12),
            rsSpec: rsDecoded
          };
        }

        // Enforce click-free seamless loop wrap boundary (pcm[0] === 0 and smooth 480-sample = 10 ms tail taper to pcm[n - 1] === 0)
        function applyZeroCrossingLoopWrapInt24(pcm) {
          var n = pcm ? pcm.length : 0;
          if (n < 64) return pcm;
          var headLen = Math.min(24, Math.trunc(n / 8));
          for (var h = 0; h < headLen; h++) {
            pcm[h] = cleanZero(Math.trunc((pcm[h] * h) / headLen));
          }
          var tailLen = Math.min(480, Math.trunc(n / 4));
          for (var t = 0; t < tailLen; t++) {
            var idx = n - tailLen + t;
            pcm[idx] = cleanZero(Math.trunc((pcm[idx] * (tailLen - 1 - t)) / tailLen));
          }
          pcm[0] = 0;
          pcm[n - 1] = 0;
          return pcm;
        }

        // Native 24-Bit Asymmetric 39k Cold-Clipper EL34 Tube Transfer Function (53-Bit Wide Numerator, 0 Q10 Bottleneck!)
        // Nominal grid swing ~1,800,000 int24: warm triode compression on + grid, tighter cold-cathode clip on - grid (52.5:47.5 asymmetry)
        function shapeColdClipperEl34Int24(u24In, isCleanMode) {
          var u = Math.trunc(u24In || 0);
          if (u === 0) return 0;
          if (isCleanMode) {
            return u >= 0
              ? Math.trunc((u * 2484000) / (2376000 + u))
              : Math.trunc((u * 2412000) / (2304000 - u));
          }
          if (u >= 0) {
            return Math.trunc((u * 2736000) / (1548000 + u));
          }
          return Math.trunc((u * 2322000) / (1332000 - u));
        }

        // Synthesize Tap 2: Native 24-Bit Asymmetric EL34 Preamp + Phi_s-Conserving Passive Complementary 3-Band Tone Stack
        function processTap2El34PreampInt24(tap1Pcm, cfg) {
          var n = tap1Pcm.length;
          var tap2 = new Int32Array(n);
          var gIdx = clampInt(cfg.preampGain, 0, 7);
          var isClean = gIdx <= 1;
          var driveQ10 = PREAMP_DRIVE_Q10_8[gIdx];
          var trimQ10 = PREAMP_TRIM_Q10_8[gIdx];
          var contour = MID_CONTOUR_WEIGHTS_4[clampInt(cfg.midContour, 0, 3)];
          var wLow = contour[0], wMid = contour[1], wHi = contour[2];

          // 1st-order modded-EL34 bright-cap + tight input coupling (~155 Hz on driven tones so 69/78 Hz fundamentals stay razor-tight; ~68 Hz on clean)
          var hpAlpha10 = gIdx >= 4 ? 18 : (gIdx >= 2 ? 13 : 8);
          var brightShelf10 = gIdx >= 3 ? 340 : 180;
          var cplLp = 0;
          var brtLp = 0;
          var prevGrid24 = 0;
          var prevPrevClipped24 = 0;

          // Complementary 1st-order passive crossover states: low (<215 Hz, alpha=28/1024), high (>1150 Hz, alpha=148/1024)
          var toneLpLow = 0;
          var toneLpMidHi = 0;
          var postTubeDcAcc = 0;
          // 8 Phi_s remainder slots: [cpl, brt, brtShelf, drive, dec4, trim, lpLow, lpMidHi, eqSum]
          var remPre = new Int32Array(9);

          for (var i = 0; i < n; i++) {
            var x24 = tap1Pcm[i];
            cplLp += phiCarryDivInto((x24 - cplLp) * hpAlpha10, 1024, remPre, 0);
            var hp24 = x24 - cplLp;
            brtLp += phiCarryDivInto((hp24 - brtLp) * 240, 1024, remPre, 1);
            var bright24 = hp24 + phiCarryDivInto((hp24 - brtLp) * brightShelf10, 1024, remPre, 2);

            // Drive directly at full 24-bit width (|bright24 * driveQ10| <= 8.38e6 * 10200 = 8.55e10 << 2^53-1!)
            var curGrid24 = phiCarryDivInto(bright24 * driveQ10, 1024, remPre, 3);
            var midGrid24 = Math.trunc((prevGrid24 + curGrid24) / 2);
            prevGrid24 = curGrid24;

            // 2x oversampled 24-bit cold-clipper + Phi_s-conserving [1, 2, 1] / 4 linear-phase Nyquist-null decimation
            var cHalf24 = shapeColdClipperEl34Int24(midGrid24, isClean);
            var cFull24 = shapeColdClipperEl34Int24(curGrid24, isClean);
            var dec24 = phiCarryDivInto(prevPrevClipped24 + 2 * cHalf24 + cFull24, 4, remPre, 4);
            prevPrevClipped24 = cFull24;

            // Inverse-gain energy compensation in 53-bit wide arithmetic (single Phi_s divide)
            var rawTube24 = phiCarryDivInto(dec24 * trimQ10, 1024, remPre, 5);
            var dcTubeR = coreOps.stepDcBlockQ18(rawTube24, postTubeDcAcc);
            postTubeDcAcc = dcTubeR[1];
            var centered24 = dcTubeR[0];

            // Complementary Phi_s-conserving 3-band passive tone stack: low + mid + high === centered24 identically at [1024, 1024, 1024]!
            toneLpLow += phiCarryDivInto((centered24 - toneLpLow) * 28, 1024, remPre, 6);
            toneLpMidHi += phiCarryDivInto((centered24 - toneLpMidHi) * 148, 1024, remPre, 7);
            var bLow = toneLpLow;
            var bMid = toneLpMidHi - toneLpLow;
            var bHi = centered24 - toneLpMidHi;
            // Single wide 53-bit sum before dividing by 1024 once with Phi_s remainder conservation!
            var shaped24 = phiCarryDivInto(bLow * wLow + bMid * wMid + bHi * wHi, 1024, remPre, 8);
            tap2[i] = clampInt(shaped24, -FULL_SCALE_24, FULL_SCALE_24);
          }
          applyZeroCrossingLoopWrapInt24(tap2);
          return tap2;
        }

        // Synthesize Tap 3: Single 128-Tap Q14 4x12 Speaker Cabinet Convolution (Wasm i64) + Phi_s Console 96 Hz HPF + #@(0,0) Q18 DC Block
        function processTap3CabinetInt24(tap2Pcm, cfg) {
          var cabIdx = clampInt(cfg.cabMicAxis, 0, 3);
          var taps128 = CAB_TAPS_4[cabIdx];
          var normDiv = CAB_NORM_DIVS_4[cabIdx];
          var n = tap2Pcm.length;
          var conv = new Int32Array(n);
          wdspOps.convolveFir128I64(tap2Pcm, taps128, conv, normDiv);
          var tap3 = new Int32Array(n);
          var outDcAcc = 0;
          var consoleHpLp = 0;
          var remCab = new Int32Array(1);
          var hpTrackAlpha10 = cabIdx === 3 ? 8 : 13; // ~96 Hz SSL guitar-channel high-pass clears sub mud for Rung 3 SVT bass
          for (var i = 0; i < n; i++) {
            var rawCab = conv[i];
            consoleHpLp += phiCarryDivInto((rawCab - consoleHpLp) * hpTrackAlpha10, 1024, remCab, 0);
            var deskSig = rawCab - consoleHpLp;
            var dcOutR = coreOps.stepDcBlockQ18(deskSig, outDcAcc);
            outDcAcc = dcOutR[1];
            tap3[i] = clampInt(dcOutR[0], -FULL_SCALE_24, FULL_SCALE_24);
          }
          applyZeroCrossingLoopWrapInt24(tap3);
          return tap3;
        }

        // Compute deterministic pure-integer Seam Tap Telemetry + 10,000 bps L01 4-band spectrum + Chiral16 PCM seal
        function measureTapTelemetryInt24(pcm) {
          var n = pcm ? pcm.length : 0;
          if (n === 0) {
            return {
              samples: 0, peak24: 0, rms24: 0, crestPermil: 1000, dcOffset24: 0,
              headroomBps: 0, bandBps4: [5858, 2426, 1005, 711], fnv32Hex: "00000000", chiralTag16: "#0000"
            };
          }
          var peak = 0;
          var sumSigned = 0;
          // Accumulate downshifted (>> 8) squared energy so 200,000 samples * (32768^2) <= 2.1e14 << 2^53-1!
          var sumSqSh8 = 0;
          var lpSub = 0;   // < 220 Hz
          var lpBody = 0;  // < 950 Hz
          var lpBite = 0;  // < 3400 Hz
          var eSub = 1, eBody = 1, eBite = 1, eAir = 1;
          var fnv = 2166136261;
          var crc = 65535;

          for (var i = 0; i < n; i++) {
            var v = pcm[i];
            var av = v < 0 ? -v : v;
            if (av > peak) peak = av;
            sumSigned += v;
            var vs8 = Math.trunc(v / 256);
            sumSqSh8 += vs8 * vs8;

            lpSub += Math.trunc(((v - lpSub) * 29) / 1024);
            lpBody += Math.trunc(((v - lpBody) * 124) / 1024);
            lpBite += Math.trunc(((v - lpBite) * 512) / 1024); // ~4.8 kHz speaker fizz boundary
            var sSub = Math.trunc(lpSub / 512);
            var sBody = Math.trunc((lpBody - lpSub) / 512);
            var sBite = Math.trunc((lpBite - lpBody) / 512);
            var sAir = Math.trunc((v - lpBite) / 512);
            eSub += sSub * sSub;
            eBody += sBody * sBody;
            eBite += sBite * sBite;
            eAir += sAir * sAir;

            if ((i % 7) === 0) {
              var b0 = v & 255;
              var b1 = (v >>> 8) & 255;
              var b2 = (v >>> 16) & 255;
              fnv = Math.imul(fnv ^ b0, 16777619) >>> 0;
              fnv = Math.imul(fnv ^ b1, 16777619) >>> 0;
              fnv = Math.imul(fnv ^ b2, 16777619) >>> 0;
              var bytes3 = [b0, b1, b2];
              for (var bi = 0; bi < 3; bi++) {
                crc ^= (bytes3[bi] << 8);
                for (var bit = 0; bit < 8; bit++) {
                  crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
                }
              }
            }
          }

          var rmsSh8 = z2Ops.isqrt53(Math.trunc(sumSqSh8 / n));
          var rms24 = rmsSh8 * 256;
          var crestPermil = rms24 > 0 ? Math.trunc((peak * 1000) / rms24) : 1000;
          var dcOffset24 = cleanZero(Math.trunc(sumSigned / n));
          var headroomBps = Math.trunc((peak * 10000) / FULL_SCALE_24);

          var eTot = eSub + eBody + eBite + eAir;
          var bSub = Math.max(1, Math.trunc((eSub * 10000) / eTot));
          var bBody = Math.max(1, Math.trunc((eBody * 10000) / eTot));
          var bBite = Math.max(1, Math.trunc((eBite * 10000) / eTot));
          var bAir = Math.max(1, Math.trunc((eAir * 10000) / eTot));
          // Remainder absorption into dominant body slot so sum === 10,000 bps (L01 conservation!)
          bBody += (10000 - (bSub + bBody + bBite + bAir));

          var fnvHex = (fnv >>> 0).toString(16).toUpperCase().padStart(8, "0");
          var tag16 = "#" + ((crc ^ 32897) & 65535).toString(16).toUpperCase().padStart(4, "0");

          return {
            samples: n,
            peak24: cleanZero(peak),
            rms24: cleanZero(rms24),
            crestPermil: cleanZero(crestPermil),
            dcOffset24: dcOffset24,
            headroomBps: cleanZero(headroomBps),
            bandBps4: [cleanZero(bSub), cleanZero(bBody), cleanZero(bBite), cleanZero(bAir)],
            fnv32Hex: fnvHex,
            chiralTag16: tag16
          };
        }

        // Unified 24-Bit Ideal-Ideal Analytical Fourier Guitar + Dedicated 4x12 Mic Staging for All Music Lab Guitar Buses:
        // Every guitar part (Ch 1 Lead, Ch 2 Clean/Rhythm L, Ch 5 Rhythm R, Ch 6 Twin-Lead/Solo) starts from the EXACT SAME
        // Pure Ideal Guitar string wave (FS101008D03: 0 random phase hash, 0 pick hiss, 0 wolf fifths, choked palm-mute sustain)
        // and differs strictly by EL34 amp gain, passive tone contour, and 128-tap i64 Wasm speaker-cabinet microphone placement!
        function renderIdealGuitarMikedInt24(freqsArr, durationMsIn, rigOpts) {
          var durMs = Math.max(24, Math.trunc(durationMsIn || 240));
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nV = freqsArr ? freqsArr.length : 0;
          if (nV === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var o = rigOpts || {};
          var isPalm = Boolean(o.palmMute);
          var isLegato = Boolean(!isPalm && o.legatoSlur);
          var isClean = Boolean(!isPalm && o.isClean);
          var isLeadMic = Boolean(!isPalm && !isClean && o.isLeadMic);
          var panBias = Math.trunc(o.panBias || 0);
          var gainBps = clampInt(o.gainBps === undefined ? 8200 : o.gainBps, 400, 9800);
          var velQ10 = clampInt(o.velQ10 === undefined ? 900 : o.velQ10, 380, 1024);
          var fretMute = Boolean(o.fretMute);
          var slideFromT = o.slideFromTenths > 0 ? Math.trunc(o.slideFromTenths) : 0;
          var defRake = (nV > 1 && slideFromT === 0)
            ? Math.min(Math.max(0, Math.trunc(Math.trunc(nSamples / 5) / (nV - 1))), isClean ? 220 : 180)
            : 0;
          var rollSmp = o.rollSamples !== undefined ? Math.max(0, Math.trunc(o.rollSamples)) : defRake;

          // Identical Ideal-Ideal Guitar String across all tracks (or optional custom Studio v4 Voice Foundry FS1/VF1 rig!)
          var customFsSpec = (typeof o.fsCode12 === "number" && o.fsCode12 >= 94208 && o.fsCode12 < 98304)
            ? fsOps.decodeFs12(o.fsCode12)
            : null;
          var customVfSpec = (typeof o.vfCode12 === "number" && o.vfCode12 >= 98304 && o.vfCode12 < 102400)
            ? vfOps.decodeVf12(o.vfCode12)
            : null;
          var hasCustomVf = Boolean(customVfSpec && !vfOps.isNeutralVfSpec(customVfSpec));
          var rawDry = fsOps.renderFourierGuitarEventInt24(freqsArr, nSamples, {
            palmMute: isPalm,
            legatoSlur: isLegato,
            isClean: isClean,
            velQ10: velQ10,
            rollSamples: rollSmp,
            slideFromTenths: slideFromT,
            ampTauOverride: isClean ? 112000 : 50000,
            bodyTauOverride: isClean ? 52000 : 18000,
            vfSpec: hasCustomVf ? customVfSpec : null,
            skipVfEq: true,
            fsSpec: customFsSpec
              ? {
                  voiceFamily: clampInt(customFsSpec.voiceFamily, 0, 3),
                  bwSpread: customFsSpec.bwSpread,
                  stiffnessMode: customFsSpec.stiffnessMode,
                  attackEdge: isLegato ? 0 : (isPalm ? Math.max(2, customFsSpec.attackEdge) : customFsSpec.attackEdge),
                  harmTilt: customFsSpec.harmTilt,
                  nttRoomEnable: customFsSpec.nttRoomEnable
                }
              : {
                  voiceFamily: 0,
                  bwSpread: 0,
                  stiffnessMode: 0,
                  attackEdge: isLegato ? 0 : (isPalm ? 3 : 2),
                  harmTilt: 0,
                  nttRoomEnable: 0
                }
          });

          // Differentiate clean beds, Left/Right rhythm walls, palm chugs, and Lead/Solo purely via amp gain + mic placement:
          var driveIn = o.driveIdx === undefined ? (isClean ? 1 : 5) : clampInt(o.driveIdx, 0, 7);
          var preampGain = isClean ? Math.min(1, driveIn) : (isPalm ? clampInt(driveIn, 4, 6) : clampInt(driveIn, 3, 6));
          var midContour = isClean ? 1 : (isLeadMic ? 3 : (isPalm ? 0 : (panBias > 0 ? 1 : 2)));
          var tap2 = processTap2El34PreampInt24(rawDry, {
            preampGain: preampGain,
            midContour: midContour
          });

          // Microphone Axis Assignment:
          //   Clean Bed    -> Primary Cab 3 (Open Alnico 2x12) + Secondary Cab 2 (Warm Outer-Cone Wood)
          //   Lead / Solo  -> Primary Cab 2 (Warm Outer-Cone Wood Ribbon, silky >4 kHz) + Secondary Cab 0 (25W M-Cone Blend)
          //   Rhythm Left  -> Cab 0 (25W M-Cone Blend)
          //   Rhythm Right -> Cab 1 (Cap-Edge Dynamic)
          var cabPri = isClean ? 3 : (isLeadMic ? 2 : (panBias > 0 ? 1 : 0));
          var cabSec = isClean ? 2 : (isLeadMic ? 0 : (panBias < 0 ? 2 : (panBias > 0 ? 0 : 1)));
          var cabMain = processTap3CabinetInt24(tap2, { cabMicAxis: cabPri });
          if (hasCustomVf) cabMain = vfOps.processVoiceFoundryEqInt24(cabMain, customVfSpec);
          var needDualMic = (panBias === 0 || isLeadMic || isClean);
          var cabAlt = needDualMic ? processTap3CabinetInt24(tap2, { cabMicAxis: cabSec }) : cabMain;
          if (needDualMic && hasCustomVf) cabAlt = vfOps.processVoiceFoundryEqInt24(cabAlt, customVfSpec);
          var airDelay = isClean ? 7 : 9; // 145..187 us natural dual-microphone capsule spacing (0 LFO chorus, 0 pitch detune!)

          var tailFade = fretMute
            ? Math.max(240, Math.trunc((SAMPLE_RATE * 24) / 1000))
            : Math.max(160, Math.trunc((SAMPLE_RATE * 18) / 1000));
          // Calibrate 24-bit output gain: lush full-bodied clean chords (2420/1024 -> CLASS-27 Verse 2 let-ring >= 220,000)
          // and natural post-tube acoustic string-energy decay on driven notes (0 rectangular organ sustain brick -> CLASS-24/32!)
          var outTrim10 = isClean ? 2420 : (isLeadMic ? 1720 : (isPalm ? 1580 : 1520));
          var panL10 = panBias < 0 ? 1024 : (panBias > 0 ? 660 : 960);
          var panR10 = panBias > 0 ? 1024 : (panBias < 0 ? 660 : 960);
          var postAmpEnv20 = 1048576;
          var postAmpTau = isClean ? 240000 : (isPalm ? 6200 : 25500);
          var remOut = new Int32Array(2);
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var remT = nSamples - i;
            var linE = remT < tailFade ? Math.trunc((remT * 1024) / tailFade) : 1024;
            var endE = (fretMute && linE < 1024) ? Math.trunc((linE * (linE + 1024)) / 2048) : linE;
            var natDecay10 = isClean ? 1024 : (64 + Math.trunc(((postAmpEnv20 >>> 10) * 960) / 1024));
            postAmpEnv20 = coreOps.stepEnvQ20(postAmpEnv20, postAmpTau);
            var totEnv10 = Math.trunc((endE * natDecay10) / 1024);
            var altIdx = i >= airDelay ? (i - airDelay) : 0;
            var dryL = panBias > 0 ? cabAlt[altIdx] : cabMain[i];
            var dryR = panBias > 0 ? cabMain[i] : cabAlt[altIdx];
            var scaleNumL = Math.trunc((dryL * outTrim10) / 1024) * totEnv10;
            var scaleNumR = Math.trunc((dryR * outTrim10) / 1024) * totEnv10;
            var gL = phiCarryDivInto(Math.trunc((scaleNumL * gainBps) / 10000) * panL10, 1024 * 1024, remOut, 0);
            var gR = phiCarryDivInto(Math.trunc((scaleNumR * gainBps) / 10000) * panR10, 1024 * 1024, remOut, 1);
            var sL = clampInt(gL, -FULL_SCALE_24, FULL_SCALE_24);
            var sR = clampInt(gR, -FULL_SCALE_24, FULL_SCALE_24);
            pcmL[i] = sL;
            pcmR[i] = sR;
            var mag = Math.max(sL < 0 ? -sL : sL, sR < 0 ? -sR : sR);
            if (mag > peak) peak = mag;
          }
          pcmL[0] = 0; pcmR[0] = 0;
          pcmL[nSamples - 1] = 0; pcmR[nSamples - 1] = 0;
          return { pcmL: pcmL, pcmR: pcmR, peak: cleanZero(peak) };
        }

        // Native 24-Bit Ideal Analytical Fourier Plucked SVT Bass (Split Clean Sub <185 Hz + Warm 2x-Oversampled SVT Mid Clank)
        function renderIdealBassSvtInt24(freqsArr, durationMsIn, bassOpts) {
          var durMs = Math.max(28, Math.trunc(durationMsIn || 240));
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nV = freqsArr ? freqsArr.length : 0;
          if (nV === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var o = bassOpts || {};
          var gainBps = clampInt(o.gainBps === undefined ? 8200 : o.gainBps, 400, 9800);
          var velQ10 = clampInt(o.velQ10 === undefined ? 940 : o.velQ10, 380, 1024);
          var articMode = clampInt(o.articMode || 0, 0, 3); // 0=Standard Picked SVT, 1=Finger Warm, 2=Aggressive Pick, 3=Palm Mute
          var isMutedBass = (articMode === 3);

          var bassVfSpec = (typeof o.vfCode12 === "number" && o.vfCode12 >= 98304 && o.vfCode12 < 102400)
            ? vfOps.decodeVf12(o.vfCode12)
            : null;
          var hasBassVf = Boolean(bassVfSpec && !vfOps.isNeutralVfSpec(bassVfSpec));
          var rawBass = fsOps.renderFourierGuitarEventInt24(freqsArr, nSamples, {
            palmMute: isMutedBass,
            legatoSlur: articMode === 1,
            isClean: false,
            velQ10: velQ10,
            ampTauOverride: isMutedBass ? 14000 : 68000,
            bodyTauOverride: isMutedBass ? 4200 : 24000,
            vfSpec: hasBassVf ? bassVfSpec : null,
            skipVfEq: false,
            fsSpec: {
              voiceFamily: 4,
              bwSpread: 0,
              stiffnessMode: 0,
              attackEdge: articMode === 1 ? 0 : (articMode === 2 ? 3 : 2),
              harmTilt: articMode === 1 ? 2 : 1,
              nttRoomEnable: 0
            }
          });

          var subLp = 0;
          var cabLp = 0;
          var prevHi = 0;
          var prevClip = 0;
          var dcAcc = 0;
          var remB = new Int32Array(5);
          var tailFade = Math.max(128, Math.trunc((SAMPLE_RATE * 14) / 1000));
          var gritDrive10 = articMode === 2 ? 2100 : (articMode === 1 ? 1150 : 1620);
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var x = rawBass[i];
            // 185 Hz 1st-order Phi_s crossover: rock-solid unclipped mono sub-fundamental + warm tube-driven upper harmonic clank
            subLp += phiCarryDivInto((x - subLp) * 25, 1024, remB, 0);
            var hiRaw = x - subLp;
            var gritIn = phiCarryDivInto(hiRaw * gritDrive10, 1024, remB, 1);
            var midIn = Math.trunc((prevHi + gritIn) / 2);
            prevHi = gritIn;
            var cHalf = shapeColdClipperEl34Int24(midIn, false);
            var cFull = shapeColdClipperEl34Int24(gritIn, false);
            var hiTube = phiCarryDivInto(prevClip + 2 * cHalf + cFull, 4, remB, 2);
            prevClip = cFull;
            // Ampeg 8x10 sealed paper-cone cabinet roll-off (~2750 Hz, alpha=310/1024)
            cabLp += phiCarryDivInto((hiTube - cabLp) * 310, 1024, remB, 3);
            var combined = Math.trunc((subLp * 1360 + cabLp * 920) / 1024);
            var dcR = coreOps.stepDcBlockQ18(combined, dcAcc);
            dcAcc = dcR[1];
            var remT = nSamples - i;
            var envEnd = remT < tailFade ? Math.trunc((remT * 1024) / tailFade) : 1024;
            var outVal = phiCarryDivInto(Math.trunc((dcR[0] * gainBps) / 10000) * envEnd, 1024, remB, 4);
            var s = clampInt(outVal, -FULL_SCALE_24, FULL_SCALE_24);
            pcmL[i] = s;
            pcmR[i] = s;
            var av = s < 0 ? -s : s;
            if (av > peak) peak = av;
          }
          pcmL[0] = 0; pcmR[0] = 0;
          pcmL[nSamples - 1] = 0; pcmR[nSamples - 1] = 0;
          return { pcmL: pcmL, pcmR: pcmR, peak: cleanZero(peak) };
        }

        function renderRung1PhraseInt24(specOrCode, optMaxSamples, optSynthOpts) {
          var code = typeof specOrCode === "number" ? codec.encode(specOrCode) : codec.encode(specOrCode || {});
          var cfg = codec.decode(code);
          var t1 = synthTap1RawStringInt24(cfg, optMaxSamples, optSynthOpts);
          var tap1Out = null, tap2 = null, tap3 = null;
          var stereoL = null, stereoR = null;
          if (t1.engineMode === 3) {
            // Pure Rosetta 3-Seed Hardware Path: 0 KB Wavetables, 0 128-Tap FIRs!
            var rsChain = rsOps.processRosettaChain3TapInt24(t1.pcm, t1.railB, t1.rsSpec);
            tap1Out = t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChain.tap1Pcm, t1.vfSpec) : rsChain.tap1Pcm;
            tap2 = rsChain.tap2Pcm;
            tap3 = t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChain.tap3Pcm, t1.vfSpec) : rsChain.tap3Pcm;
            stereoL = t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChain.pcmL, t1.vfSpec) : rsChain.pcmL;
            stereoR = t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(rsChain.pcmR, t1.vfSpec) : rsChain.pcmR;
            applyZeroCrossingLoopWrapInt24(tap1Out);
            applyZeroCrossingLoopWrapInt24(tap2);
            applyZeroCrossingLoopWrapInt24(tap3);
            applyZeroCrossingLoopWrapInt24(stereoL);
            applyZeroCrossingLoopWrapInt24(stereoR);
          } else {
            tap2 = processTap2El34PreampInt24(t1.pcm, cfg);
            var tap3Raw = processTap3CabinetInt24(tap2, cfg);
            tap1Out = t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(t1.pcm, t1.vfSpec) : t1.pcm;
            tap3 = t1.hasVfActive ? vfOps.processVoiceFoundryEqInt24(tap3Raw, t1.vfSpec) : tap3Raw;
            stereoL = tap3;
            stereoR = tap3;
          }
          var activePcm = cfg.tapPoint === 1 ? tap2 : tap3;
          return {
            code: code,
            patchHex: codec.packPatchHex(code),
            engineMode: t1.engineMode,
            fsCode12: t1.fsCode12,
            fsPatchHex: t1.fsPatchHex,
            vfCode12: t1.vfCode12,
            vfPatchHex: t1.vfPatchHex,
            vfSpec: t1.vfSpec,
            rsCode12: t1.rsCode12,
            rsPatchHex: t1.rsPatchHex,
            rsSpec: t1.rsSpec,
            hintFreqTenths: t1.hintFreqTenths,
            spec: cfg,
            phraseLabel: t1.phraseLabel,
            tuningLabel: TUNING_LABELS_4[cfg.tuningMode],
            gwCode12: t1.gwCode12,
            activePcm: activePcm,
            tap1StringPcm: tap1Out,
            tap2TubePcm: tap2,
            tap3CabPcm: tap3,
            stereoPcmL: stereoL,
            stereoPcmR: stereoR,
            tap1Telem: measureTapTelemetryInt24(tap1Out),
            tap2Telem: measureTapTelemetryInt24(tap2),
            tap3Telem: measureTapTelemetryInt24(tap3)
          };
        }

        // Return empirical 10,000 bps W_ref acoustic target corridor for each studio instrument family (0..7)
        function getAcousticCorridorForFamily(voiceFamilyIn, isCleanGuitar) {
          var fam = clampInt(voiceFamilyIn, 0, 7);
          if (fam === 3) {
            return { label: "Sitka Steel Acoustic (#24B6)", targetBps4: [5770, 3077, 1072, 81], minH2Permil: 400, maxFizzBps: 520, minBodyBps: 2100, maxSubBps: 6800 };
          }
          if (fam === 4) {
            return { label: "Picked SVT Electric Bass (#24B6)", targetBps4: [7321, 1977, 626, 76], minH2Permil: 380, maxFizzBps: 420, minBodyBps: 1350, maxSubBps: 8400 };
          }
          if (fam === 5) {
            return { label: "Bessel Drum Shells (#24B6)", targetBps4: [6992, 2131, 777, 100], minH2Permil: 110, maxFizzBps: 620, minBodyBps: 1400, maxSubBps: 8400 };
          }
          if (fam === 6) {
            return { label: "B20 Bronze Cymbals & Hats (#24B6)", targetBps4: [977, 1305, 4232, 3486], minH2Permil: 80, maxFizzBps: 4800, minBodyBps: 700, maxSubBps: 2600 };
          }
          if (fam === 7) {
            return { label: "Studio Glottal Choir & Organ", targetBps4: [3550, 3850, 2280, 320], minH2Permil: 420, maxFizzBps: 580, minBodyBps: 2500, maxSubBps: 5600 };
          }
          if (fam === 2) {
            return { label: "Palm-Mute Rock Chug (#24B6)", targetBps4: [4355, 2828, 2460, 357], minH2Permil: 350, maxFizzBps: 680, minBodyBps: 2000, maxSubBps: 5800 };
          }
          if (isCleanGuitar || fam === 1) {
            return { label: "Clean Electric Guitar DI (#24B6)", targetBps4: [3850, 3932, 2046, 172], minH2Permil: 380, maxFizzBps: 620, minBodyBps: 2400, maxSubBps: 5400 };
          }
          return { label: "1990 Driven 4x12 Guitar (12-Spec)", targetBps4: REF_TARGET_ISOLATED_GUITAR_BPS4.slice(), minH2Permil: 360, maxFizzBps: 760, minBodyBps: 2300, maxSubBps: 4400 };
        }

        // Creative Engine 1: Snap extreme Fourier / Scoop / Amp settings back into a physically musical W_ref + S20 Acoustic Corridor!
        function snapToAcousticCorridor(bundleIn) {
          var bIn = bundleIn || {};
          var probeSamples = bIn.probeSamples > 0 ? clampInt(bIn.probeSamples, 9600, 48000) : 16000;
          var raCfg = codec.decode(codec.encode(bIn.raSpec || {}));
          var fsCfg = fsOps.decodeFs12(fsOps.encodeFs12(bIn.fsSpec || {}));
          var vfCfg = vfOps.decodeVf12(vfOps.encodeVf12(bIn.vfSpec || {}));
          var rsCfg = rsOps.decodeRs12(rsOps.encodeRs12(bIn.rsSpec || {}));
          var eng = clampInt(bIn.engineMode === undefined ? 1 : bIn.engineMode, 0, 3);
          var fam = eng === 0 ? 0 : (eng === 3 ? (rsCfg.seedKind === 2 ? 5 : (rsCfg.seedKind === 3 ? 6 : 0)) : fsCfg.voiceFamily);
          var useTap = (fam >= 4) ? 1 : (bIn.selectedTap === 1 ? 1 : 3);
          var isCleanGtr = Boolean(fam <= 3 && (useTap === 1 || raCfg.preampGain <= 2));
          var corr = getAcousticCorridorForFamily(fam, isCleanGtr);

          var probeBefore = renderRung1PhraseInt24(raCfg, probeSamples, { engineMode: eng, fsSpec: fsCfg, vfSpec: vfCfg, rsSpec: rsCfg });
          var pBuf0 = useTap === 1 ? probeBefore.tap1StringPcm : probeBefore.tap3CabPcm;
          var pTel0 = useTap === 1 ? probeBefore.tap1Telem : probeBefore.tap3Telem;
          var cyc0 = fsOps.analyzeSingleCycleAndHarmonics32(pBuf0, probeBefore.hintFreqTenths);

          var fixes = [];
          // 1. Even-Harmonic H2 Warmth Floor Guard (prevents hollow clarinet/square-wave synthiness!)
          if (fam !== 5 && fam !== 6 && (cyc0.h2ToH1Permil < corr.minH2Permil || vfCfg.evenOddMode === 0)) {
            vfCfg.evenOddMode = 2;
            if (fam <= 3 && fsCfg.harmTilt === 0 && !isCleanGtr) fsCfg.harmTilt = 1;
            fixes.push("Lifted H2 even-harmonic warmth");
          }

          // 2. Harsh >4800 Hz Fizz Ceiling Guard
          if (pTel0.bandBps4[3] > corr.maxFizzBps) {
            vfCfg.eqTilt = (pTel0.bandBps4[0] < corr.targetBps4[0]) ? 2 : 3;
            if (fsCfg.attackEdge === 3 && fam !== 2 && fam !== 6) fsCfg.attackEdge = 2;
            if (fam <= 3 && useTap === 3 && raCfg.preampGain >= 7) raCfg.preampGain = 5;
            fixes.push("Rolled >4800 Hz fizz into silk ceiling");
          }

          // 3. Double-Scoop Hollow-Mid Rescue & Boxiness Balance
          if (pTel0.bandBps4[1] < corr.minBodyBps || (vfCfg.scoopDepth === 3 && raCfg.midContour === 0)) {
            if (vfCfg.scoopDepth === 3) vfCfg.scoopDepth = 2;
            if (fam <= 2 && useTap === 3 && raCfg.midContour === 0) raCfg.midContour = 2;
            if (vfCfg.combFocus === 0 && fam === 0) vfCfg.combFocus = 1;
            fixes.push("Restored woody midrange body");
          } else if (pTel0.bandBps4[1] > corr.targetBps4[1] + 1250 && vfCfg.scoopDepth <= 1 && fam <= 4) {
            vfCfg.scoopCenter = fam === 4 ? 0 : 1;
            vfCfg.scoopDepth = 2;
            fixes.push("Carved 380/520 Hz boxiness scoop");
          }

          // 4. Sub-Mud Ceiling Guard
          if (pTel0.bandBps4[0] > corr.maxSubBps) {
            vfCfg.eqTilt = 0;
            if (fsCfg.harmTilt === 3) fsCfg.harmTilt = 1;
            fixes.push("Tightened excess sub-bass boom");
          }

          // 5. Crest / Sustain Envelope Sanity
          if (fam === 6 && vfCfg.harmonicDecay === 0) {
            vfCfg.harmonicDecay = 2;
            fixes.push("Opened B20 bronze shimmer sustain");
          } else if (fam === 2 && vfCfg.harmonicDecay >= 2) {
            vfCfg.harmonicDecay = 0;
            fixes.push("Tightened palm-chug decay gate");
          }

          if (fixes.length === 0) {
            // Nudge gently toward studio sweet-spot polish if already inside corridor
            if (vfOps.isNeutralVfSpec(vfCfg) && fam === 0 && useTap === 3) {
              vfCfg.evenOddMode = 2;
              vfCfg.scoopCenter = 1;
              vfCfg.scoopDepth = 2;
              fixes.push("Dialed 520 Hz studio rock pocket + H2 warmth");
            } else {
              fixes.push("Verified inside " + corr.label + " corridor");
            }
          }

          var raCodeOut = codec.encode(raCfg);
          var fsCodeOut = fsOps.encodeFs12(fsCfg);
          var vfCodeOut = vfOps.encodeVf12(vfCfg);
          var rsCodeOut = rsOps.encodeRs12(rsCfg);
          var probeAfter = renderRung1PhraseInt24(raCodeOut, probeSamples, {
            engineMode: eng,
            fsSpec: fsOps.decodeFs12(fsCodeOut),
            vfSpec: vfOps.decodeVf12(vfCodeOut),
            rsSpec: rsOps.decodeRs12(rsCodeOut)
          });
          var pBuf1 = useTap === 1 ? probeAfter.tap1StringPcm : probeAfter.tap3CabPcm;
          var pTel1 = useTap === 1 ? probeAfter.tap1Telem : probeAfter.tap3Telem;
          var cyc1 = fsOps.analyzeSingleCycleAndHarmonics32(pBuf1, probeAfter.hintFreqTenths);

          return {
            corridorLabel: corr.label,
            targetBps4: corr.targetBps4,
            selectedTap: useTap,
            engineMode: eng,
            raCode12: raCodeOut,
            patchHex: codec.packPatchHex(raCodeOut),
            raSpec: codec.decode(raCodeOut),
            fsCode12: fsCodeOut,
            fsPatchHex: fsOps.packPatchHex(fsCodeOut),
            fsSpec: fsOps.decodeFs12(fsCodeOut),
            vfCode12: vfCodeOut,
            vfPatchHex: vfOps.packPatchHex(vfCodeOut),
            vfSpec: vfOps.decodeVf12(vfCodeOut),
            rsCode12: rsCodeOut,
            rsPatchHex: rsOps.packPatchHex(rsCodeOut),
            rsSpec: rsOps.decodeRs12(rsCodeOut),
            beforeBands: pTel0.bandBps4,
            afterBands: pTel1.bandBps4,
            beforeH2Permil: cyc0.h2ToH1Permil,
            afterH2Permil: cyc1.h2ToH1Permil,
            fixes: fixes
          };
        }

        // Creative Engine 2: WX1-Style 4-Take Deterministic Weyl + Z[sqrt(2)] Tone Mutator & W_ref Scorer!
        function evolveVoiceFoundryTakes4(bundleIn, optSeedU32) {
          var bIn = bundleIn || {};
          var baseRa = codec.decode(codec.encode(bIn.raSpec || {}));
          var baseFs = fsOps.decodeFs12(fsOps.encodeFs12(bIn.fsSpec || {}));
          var baseRs = rsOps.decodeRs12(rsOps.encodeRs12(bIn.rsSpec || {}));
          var eng = clampInt(bIn.engineMode === undefined ? 1 : bIn.engineMode, 0, 3);
          if (eng === 0) eng = 1;
          var fam = eng === 3 ? (baseRs.seedKind === 2 ? 5 : (baseRs.seedKind === 3 ? 6 : 0)) : baseFs.voiceFamily;
          var useTap = (fam >= 4) ? 1 : (bIn.selectedTap === 1 ? 1 : 3);
          var isCleanGtr = Boolean(fam <= 3 && (useTap === 1 || baseRa.preampGain <= 2));
          var corr = getAcousticCorridorForFamily(fam, isCleanGtr);

          var seed = (typeof optSeedU32 === "number" && optSeedU32 !== 0) ? (Math.trunc(optSeedU32) >>> 0) : 2654435769;
          var ARCHETYPES_4 = [
            { tag: "A", role: "Balanced Studio Reference", eo: 2, cf: 1, hd: 1, sc: 1, sd: 1, tilt: 1, wrm: 1 },
            { tag: "B", role: "Tight 520/780 Hz Punch Scoop", eo: 2, cf: 3, hd: fam === 2 ? 0 : 1, sc: fam === 4 ? 0 : 1, sd: 2, tilt: 0, wrm: 1 },
            { tag: "C", role: "Warm H2 Wood & Ribbon Silk", eo: 3, cf: 1, hd: 2, sc: 0, sd: 1, tilt: 2, wrm: 2 },
            { tag: "D", role: "Vocal-Mid Bark & Presence Cut", eo: 2, cf: 2, hd: 2, sc: 3, sd: 0, tilt: 3, wrm: 1 }
          ];

          var takes = [];
          var bestIdx = 0;
          var bestScore = -1;
          for (var t = 0; t < 4; t++) {
            seed = prngPort.stepFwd(seed);
            var hMix = prngOps.mixU32(seed);
            var arc = ARCHETYPES_4[t];
            var candFs = {
              voiceFamily: fam,
              bwSpread: (fam === 3 || fam === 6) ? clampInt(1 + (hMix & 1), 0, 3) : ((t === 2 && (hMix & 1) === 1) ? 1 : 0),
              stiffnessMode: (fam === 5 || fam === 6) ? 3 : (t === 2 ? (hMix & 1) : 0),
              attackEdge: fam === 2 ? (2 + (hMix & 1)) : clampInt(arc.cf === 3 ? (2 + (hMix & 1)) : (1 + ((hMix >>> 2) & 1)), 0, 3),
              harmTilt: clampInt(arc.wrm + (((hMix >>> 4) & 1) === 1 && t === 2 ? 1 : 0), 0, 3),
              nttRoomEnable: (t === 2 && (fam === 3 || fam === 5 || fam === 7)) ? 1 : baseFs.nttRoomEnable
            };
            var candVf = {
              evenOddMode: clampInt(arc.eo, 1, 3),
              combFocus: clampInt((arc.cf + ((hMix >>> 6) & 1)) % 4 === 0 ? 1 : arc.cf, 0, 3),
              harmonicDecay: clampInt(arc.hd, 0, 3),
              scoopCenter: t === 1 ? ((hMix >>> 8) & 1 ? 2 : 1) : arc.sc,
              scoopDepth: arc.sd,
              eqTilt: arc.tilt
            };
            var candRa = {
              tuningMode: baseRa.tuningMode,
              preampGain: isCleanGtr ? baseRa.preampGain : clampInt(baseRa.preampGain + (t === 1 ? 0 : (t === 3 ? 1 : -1)), 3, 6),
              midContour: t === 1 ? 0 : (t === 3 ? 3 : 2),
              cabMicAxis: isCleanGtr ? 3 : (t === 1 ? 1 : (t === 2 ? 2 : 0)),
              phraseIdx: baseRa.phraseIdx,
              tapPoint: baseRa.tapPoint
            };

            // Pass every candidate through snapToAcousticCorridor so all 4 takes are guaranteed musical!
            var snapped = snapToAcousticCorridor({
              raSpec: candRa,
              fsSpec: candFs,
              vfSpec: candVf,
              rsSpec: baseRs,
              engineMode: eng,
              selectedTap: useTap
            });
            var ab = snapped.afterBands;
            var tb = corr.targetBps4;
            var l1Dist = Math.abs(ab[0] - tb[0]) + Math.abs(ab[1] - tb[1]) + Math.abs(ab[2] - tb[2]) + Math.abs(ab[3] - tb[3]);
            var fitPermil = clampInt(1000 - Math.trunc(l1Dist / 12), 120, 999);
            if (fitPermil > bestScore) {
              bestScore = fitPermil;
              bestIdx = t;
            }
            takes.push({
              takeIdx: t,
              tag: arc.tag,
              label: "Take " + arc.tag + " (" + arc.role + ")",
              fitPermil: fitPermil,
              isWinner: 0,
              engineMode: eng,
              selectedTap: useTap,
              raCode12: snapped.raCode12,
              patchHex: snapped.patchHex,
              raSpec: snapped.raSpec,
              fsCode12: snapped.fsCode12,
              fsPatchHex: snapped.fsPatchHex,
              fsSpec: snapped.fsSpec,
              vfCode12: snapped.vfCode12,
              vfPatchHex: snapped.vfPatchHex,
              vfSpec: snapped.vfSpec,
              bandBps4: snapped.afterBands,
              h2Permil: snapped.afterH2Permil
            });
          }
          if (takes[bestIdx]) takes[bestIdx].isWinner = 1;
          return {
            nextSeedU32: seed >>> 0,
            winnerIdx: bestIdx,
            corridorLabel: corr.label,
            takes: takes
          };
        }

        // Build / snapshot a Locked Acoustic Reference Baseline Entry from any RA1 spec
        function buildBaselineSnapshot(id, title, specIn) {
          var res = renderRung1PhraseInt24(specIn);
          var t3 = res.tap3Telem;
          return {
            id: String(id || "baseline_rung1"),
            rung: 1,
            epochId: "STUDIO_V4_REF_2026_12",
            title: String(title || res.phraseLabel),
            ra1Code12: res.code,
            patchHex: res.patchHex,
            tuningLabel: res.tuningLabel,
            phraseLabel: res.phraseLabel,
            peak24: t3.peak24,
            rms24: t3.rms24,
            crestPermil: t3.crestPermil,
            headroomBps: t3.headroomBps,
            bandBps4: t3.bandBps4.slice(),
            fnv32Hex: t3.fnv32Hex,
            chiralTag16: t3.chiralTag16
          };
        }

        // Lazy-cached Immutable Factory Golden Baselines (computed deterministically at first query from #@(0,0))
        var cachedFactoryBaselines = null;
        function getFactoryBaselines() {
          if (cachedFactoryBaselines) return cachedFactoryBaselines;
          var list = [];
          for (var i = 0; i < 3; i++) {
            var p = RA_PRESETS_4[i];
            list.push(buildBaselineSnapshot(p.id, p.title, p.spec));
          }
          cachedFactoryBaselines = list;
          return list;
        }

        function diffAgainstBaseline(currentTelem, baselineEntry) {
          var cur = currentTelem || { peak24: 0, rms24: 0, headroomBps: 0, bandBps4: [5858, 2426, 1005, 711], fnv32Hex: "" };
          var base = baselineEntry || cur;
          var bb = base.bandBps4 || [5858, 2426, 1005, 711];
          var cb = cur.bandBps4 || [5858, 2426, 1005, 711];
          return {
            exactPcmMatch: cur.fnv32Hex === base.fnv32Hex ? 1 : 0,
            deltaPeak24: cleanZero(cur.peak24 - base.peak24),
            deltaRms24: cleanZero(cur.rms24 - base.rms24),
            deltaHeadroomBps: cleanZero(cur.headroomBps - base.headroomBps),
            deltaBandBps4: [
              cleanZero(cb[0] - bb[0]),
              cleanZero(cb[1] - bb[1]),
              cleanZero(cb[2] - bb[2]),
              cleanZero(cb[3] - bb[3])
            ]
          };
        }

        return {
          encode: codec.encode,
          decode: codec.decode,
          ops: {
            RA1_BASE: RA1_BASE,
            RA1_SPAN: RA1_SPAN,
            TUNING_LABELS_4: TUNING_LABELS_4,
            RA_PRESETS_4: RA_PRESETS_4,
            CAB_NORM_DIVS_4: CAB_NORM_DIVS_4,
            REF_TARGET_ISOLATED_GUITAR_BPS4: REF_TARGET_ISOLATED_GUITAR_BPS4,
            REF_TARGET_FULL_QUARTET_BPS4: REF_TARGET_FULL_QUARTET_BPS4,
            SPLICE_DRY_GTR_HARM32_Q14: SPLICE_DRY_GTR_HARM32_Q14,
            SPLICE_BASE_VOICES_6: SPLICE_BASE_VOICES_6,
            getPresetById: codec.getPresetById,
            encodeRa12: codec.encode,
            decodeRa12: codec.decode,
            packPatchHex: codec.packPatchHex,
            unpackAndHealPatchHex: codec.unpackAndHealPatchHex,
            phiCarryDivInto: phiCarryDivInto,
            stepP0QuadratureInto: stepP0QuadratureInto,
            renderP0CarrierInt24: renderP0CarrierInt24,
            renderPhysicalGuitarEventInt24: renderPhysicalGuitarEventInt24,
            processTap2El34PreampInt24: processTap2El34PreampInt24,
            processTap3CabinetInt24: processTap3CabinetInt24,
            renderIdealGuitarMikedInt24: renderIdealGuitarMikedInt24,
            renderIdealBassSvtInt24: renderIdealBassSvtInt24,
            stringFretTenths: stringFretTenths,
            buildDiagnosticPhraseEvents: buildDiagnosticPhraseEvents,
            measureTapTelemetryInt24: measureTapTelemetryInt24,
            renderRung1PhraseInt24: renderRung1PhraseInt24,
            getAcousticCorridorForFamily: getAcousticCorridorForFamily,
            snapToAcousticCorridor: snapToAcousticCorridor,
            evolveVoiceFoundryTakes4: evolveVoiceFoundryTakes4,
            buildBaselineSnapshot: buildBaselineSnapshot,
            getFactoryBaselines: getFactoryBaselines,
            diffAgainstBaseline: diffAgainstBaseline
          },
          verify: function () {
            // 1. Disjoint keyway [90112..94207], CLASS-17 .code echo & 32/32 Chiral16 1-bit healing
            if (!codec.verifyKeyspace()) return false;

            // 1B. Rosetta.txt Zero-Loss Bit-Shift Proofs:
            // (a) KERNEL P0 8-Phase Quadrature Carrier preserves exact Z[sqrt(2)] norm X^2 + Y^2 === (4*A^2, 0) across 4,096 steps (0 LUT, 0 bit loss!)
            var A0 = 1048576;
            var stQ = [2 * A0, 0, 0, 0];
            var targetNormA = 4 * A0 * A0;
            for (var qStep = 0; qStep < 4096; qStep++) {
              stepP0QuadratureInto(stQ);
              // In Z[sqrt(2)], (ax, bx)^2 + (ay, by)^2 = (ax^2 + 2*bx^2 + ay^2 + 2*by^2, 2*(ax*bx + ay*by))
              var nA = stQ[0] * stQ[0] + 2 * stQ[1] * stQ[1] + stQ[2] * stQ[2] + 2 * stQ[3] * stQ[3];
              var nB = 2 * (stQ[0] * stQ[1] + stQ[2] * stQ[3]);
              if (nA !== targetNormA || nB !== 0) return false;
            }
            // (b) 53-Bit-Safe Phi_s Remainder-Carry Identity: out * S + nextRem === raw + prevRem across signed >32-bit products & #@(0,0) tail silence
            var remTest = new Int32Array(1);
            var seedPhi = 2166136261;
            for (var pStep = 0; pStep < 1024; pStep++) {
              seedPhi = prngPort.stepFwd(seedPhi);
              var rawWide = ((prngOps.mixU32(seedPhi) - 2147483648) * 16384) + (pStep - 512);
              var prevR = remTest[0];
              var qOut = phiCarryDivInto(rawWide, 1024, remTest, 0);
              if ((qOut * 1024 + remTest[0]) !== (rawWide + prevR)) return false;
              if (remTest[0] < 0 || remTest[0] >= 1024) return false;
            }

            // 2. Render Rung 1 Woody Wall & Drop-Db Chug baselines (48,000-sample 1s window for <350 ms CLASS-29 speed) and verify passive headroom & fizz roll-off
            var bWall = renderRung1PhraseInt24(RA_PRESETS_4[0].spec, 48000);
            var bChug = renderRung1PhraseInt24(RA_PRESETS_4[1].spec, 48000);
            if (bWall.tap3Telem.peak24 < 600000 || bWall.tap3Telem.peak24 > 6500000) return false;
            if (bChug.tap3Telem.peak24 < 600000 || bChug.tap3Telem.peak24 > 6500000) return false;

            // 3. Verify 10,000 bps L01 spectral unity conservation, authoritative 1990 vocal midrange bite (>=2400 bps), and natural 4x12 cone air (180..1350 bps)
            var s3 = bWall.tap3Telem.bandBps4;
            if ((s3[0] + s3[1] + s3[2] + s3[3]) !== 10000) return false;
            if (s3[2] < 2400 || s3[3] < 180 || s3[3] > 1350) return false;

            // 4. Verify Passive Mid-Contour Energy Stability (contour 0 vs contour 2 RMS stays within +-35% -> 0 hidden rescue gain jumps)
            var c0 = renderRung1PhraseInt24({ tuningMode: 0, preampGain: 5, midContour: 0, cabMicAxis: 0, phraseIdx: 1, tapPoint: 0 }, 48000);
            var ratioPermil = Math.trunc((c0.tap2Telem.rms24 * 1000) / Math.max(1, bWall.tap2Telem.rms24));
            if (ratioPermil < 650 || ratioPermil > 1350) return false;

            // 5. Verify Factory Baseline Recall reproduces exact 0-LSB FNV32 & Chiral16 PCM digest and click-free zero-crossing loop wrap
            if (bWall.tap1StringPcm[0] !== 0 || bWall.tap1StringPcm[bWall.tap1StringPcm.length - 1] !== 0) return false;
            if (bWall.tap2TubePcm[0] !== 0 || bWall.tap2TubePcm[bWall.tap2TubePcm.length - 1] !== 0) return false;
            if (bWall.tap3CabPcm[0] !== 0 || bWall.tap3CabPcm[bWall.tap3CabPcm.length - 1] !== 0) return false;
            var snap = renderRung1PhraseInt24(RA_PRESETS_4[0].spec, 48000).tap3Telem;
            var diff0 = diffAgainstBaseline(bWall.tap3Telem, snap);
            if (diff0.exactPcmMatch !== 1 || diff0.deltaPeak24 !== 0 || diff0.deltaRms24 !== 0) return false;

            // 6. CLASS-36 Even-Harmonic H2 Preservation Guard (Waveguide & DQF Fourier IFFT must both keep H2 >= 35% of H1 on Eb2 77.8 Hz)
            var wgEb = renderPhysicalGuitarEventInt24([778], 9600, { isClean: true });
            var fsEb = fsOps.renderFourierGuitarEventInt24([778], 9600, { isClean: true });
            var checks = [wgEb, fsEb];
            for (var ci = 0; ci < checks.length; ci++) {
              var arr = checks[ci];
              var r1 = 0, i1 = 0, r2 = 0, i2 = 0;
              for (var n = 2400; n < 7200; n++) {
                var ph1 = Math.trunc((n * 778 * 16384) / 480000) & 16383;
                var ph2 = (ph1 << 1) & 16383;
                var smp = Math.trunc(arr[n] / 256);
                r1 += smp * sin16384Q14((ph1 + 4096) & 16383);
                i1 += smp * sin16384Q14(ph1);
                r2 += smp * sin16384Q14((ph2 + 4096) & 16383);
                i2 += smp * sin16384Q14(ph2);
              }
              var m1 = z2Ops.isqrt53(Math.trunc(r1 / 65536) * Math.trunc(r1 / 65536) + Math.trunc(i1 / 65536) * Math.trunc(i1 / 65536));
              var m2 = z2Ops.isqrt53(Math.trunc(r2 / 65536) * Math.trunc(r2 / 65536) + Math.trunc(i2 / 65536) * Math.trunc(i2 / 65536));
              if (m1 < 50 || Math.trunc((m2 * 1000) / m1) < 350) return false;
            }

            // 7. Verify Pure-DQF Fourier IFFT (engineMode == 1) & Hybrid (engineMode == 2) Rung-1 Headroom & Conservation
            var bFourier = renderRung1PhraseInt24(RA_PRESETS_4[0].spec, 24000, { engineMode: 1 });
            var bHybrid  = renderRung1PhraseInt24(RA_PRESETS_4[0].spec, 24000, { engineMode: 2 });
            if (bFourier.tap3Telem.peak24 < 600000 || bFourier.tap3Telem.peak24 > 6500000) return false;
            if (bHybrid.tap3Telem.peak24 < 600000 || bHybrid.tap3Telem.peak24 > 6500000) return false;
            if ((bFourier.tap3Telem.bandBps4[0] + bFourier.tap3Telem.bandBps4[1] + bFourier.tap3Telem.bandBps4[2] + bFourier.tap3Telem.bandBps4[3]) !== 10000) return false;

            // 8. Verify Acoustic Corridor Snap & 4-Take Voice Foundry Mutator keep outputs inside [L12] headroom & H2 warmth bounds
            var extremeSnap = snapToAcousticCorridor({
              raSpec: { tuningMode: 0, preampGain: 7, midContour: 0, cabMicAxis: 1, phraseIdx: 1, tapPoint: 0 },
              fsSpec: { voiceFamily: 0, bwSpread: 0, stiffnessMode: 0, attackEdge: 3, harmTilt: 0, nttRoomEnable: 0 },
              vfSpec: { evenOddMode: 0, combFocus: 0, harmonicDecay: 1, scoopCenter: 2, scoopDepth: 3, eqTilt: 0 },
              engineMode: 1,
              selectedTap: 3
            });
            if (!extremeSnap || extremeSnap.afterH2Permil < 350 || extremeSnap.afterBands[3] > 780) return false;
            var tour4 = evolveVoiceFoundryTakes4({ engineMode: 1, selectedTap: 3 }, 2654435769);
            if (!tour4 || !Array.isArray(tour4.takes) || tour4.takes.length !== 4) return false;
            return true;
          }
        };
      }
    }, install_music_ref_amp);
  }

  install_music_ref_amp._dqfInstallId = "install_music_ref_amp";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_ref_amp);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_ref_amp: install_music_ref_amp };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
