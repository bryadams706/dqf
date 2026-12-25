/* ============================================================================
 * src/music_ref_amp.js — Clean-Sheet Single-Wire 1990 Half-Step Reference Guitar
 * Rig & Locked Acoustic Baseline Vault (ML-29 Rung 1 • RA1 • 90112..94207)
 *
 * Physical Topology (Zero Domino Cascades, Zero Pre-Clipper Narrow Bandpasses,
 * Zero Bus Compressor, Zero Brickwall Limiter):
 *   Tap 1 (Raw String Jack)  : GW1 Pitch-Locked Mono Steel String (Eb 78 Hz / Drop Db 69 Hz)
 *                              with CLASS-27 same-string re-pick damping
 *   Tap 2 (Post-EL34 Preamp) : 1st-order RC coupling cap -> 2x oversampled asymmetric
 *                              39k cold-clipper EL34 tube stage -> [1,2,1]>>2 decimation
 *                              -> complementary energy-normalized 3-band passive tone stack
 *   Tap 3 (Post-4x12 Cab)    : Single L2-energy-normalized 128-tap Q14 25W M-cone 4x12
 *                              cabinet convolution via inline i64 Wasm (dqf.wasm_dsp_int24)
 *                              -> #@(0, 0) Q18 zero-deadband DC output blocker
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

    // 12-equal-step JI-anchored fret ratios [num, den] for frets 0..12
    var FRET_RATIOS_13 = [
      [1, 1], [16, 15], [9, 8], [6, 5], [5, 4], [4, 3], [45, 32],
      [3, 2], [8, 5], [5, 3], [16, 9], [15, 8], [2, 1]
    ];

    // 8 Preamp Gain Gears (Q10 input drive into cold-clipper) + Inverse Energy Trim (Q10)
    // Calibrated so Tap 2 RMS/Peak stays bounded in ~1.7M..2.7M int24 across clean -> high gain (0 volume jump!)
    var PREAMP_DRIVE_Q10_8 = [460, 760, 1280, 2150, 3450, 5200, 7400, 10200];
    var PREAMP_TRIM_Q10_8  = [1780, 1480, 1240, 1060, 955, 885, 840, 805];

    // Complementary 3-Band Passive Tone Stack Weights [wLow (<215Hz), wMid (215..1150Hz), wHigh (>1150Hz)] in Q10
    // Calibrated against 12-specimen 1990 half-step studio acoustic reference ([2378, 3046, 3769, 807] bps isolated guitar target)
    var MID_CONTOUR_WEIGHTS_4 = [
      [1090, 790, 1210],  // 0: Tight Scoop (tight low thump + aggressive pick edge)
      [1024, 1024, 1024], // 1: Studio Flat Unity (low + mid + high === tubeSample)
      [830, 1070, 1245],  // 2: 1990 Woody M-Cone Snarl (Datum — vocal 1..3.5 kHz bark, cleared sub for SVT bass)
      [790, 1185, 1190]   // 3: Singing Lead Push (thick vocal sustain & harmonic bloom)
    ];

    // Empirical Zero-Echo 1990 12-Specimen Physical Room & Cabinet Targets (10,000 bps L01-conserving, ESSENCE-01 Fence == 0)
    var REF_TARGET_ISOLATED_GUITAR_BPS4 = [2378, 3046, 3769, 807];
    var REF_TARGET_FULL_QUARTET_BPS4    = [5188, 2532, 1956, 323];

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
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_core", "dqf.wasm_dsp_int24", "dqf.guitar_waveguide"],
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
        var coreOps = ports["dqf.music_core"].ops;
        var wdspOps = ports["dqf.wasm_dsp_int24"].ops;
        var gwOps = ports["dqf.guitar_waveguide"].ops;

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
          var rat = FRET_RATIOS_13[semi];
          var mulOct = 1 << Math.min(4, octs);
          return Math.trunc((openT * mulOct * rat[0] + (rat[1] >> 1)) / rat[1]);
        }

        // Build 4 isolated diagnostic musical guitar phrases (in samples at 48 kHz)
        // stringGroup: 0 = low wound chug/power strings, 1..4 = polyphonic let-ring strings (CLASS-27 re-pick damping!)
        function buildDiagnosticPhraseEvents(phraseIdxIn, tuningIdxIn, optMaxSamples) {
          var pIdx = clampInt(phraseIdxIn, 0, 3);
          var tIdx = clampInt(tuningIdxIn, 0, 3);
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
            var p1Fret6 = isDrop ? 0 : 0;
            var p1Fret5 = isDrop ? 0 : 2;
            var p1Fret4 = isDrop ? 0 : 2;
            var chords = [
              { t: 0,      d: 44000, freqs: [f(6, p1Fret6), f(5, p1Fret5), f(4, p1Fret4)], vel: 940 },
              { t: 43200,  d: 44000, freqs: isDrop ? [f(6, 1), f(5, 1), f(4, 1)] : [f(5, 3), f(4, 5), f(3, 5)], vel: 920 },
              { t: 86400,  d: 44000, freqs: isDrop ? [f(6, 5), f(5, 5), f(4, 5)] : [f(6, 3), f(5, 5), f(4, 5)], vel: 930 },
              { t: 129600, d: 52000, freqs: [f(6, p1Fret6), f(5, p1Fret5), f(4, p1Fret4)], vel: 960 }
            ];
            for (var c = 0; c < chords.length; c++) {
              evs.push({
                startSample: chords[c].t,
                durSamples: chords[c].d,
                freqs: chords[c].freqs,
                stringGroup: 0,
                palmMute: false,
                velQ10: chords[c].vel,
                rollSamples: 480 // 10 ms natural downstroke pick roll across 3 wound strings
              });
            }
            return clampPhrase({ totalSamples: 184000, events: evs, label: "Sustained 3-String Power Wall" });
          }

          if (pIdx === 2) {
            // Phrase 2: Syncopated Palm-Mute Low-String Chugs -> Wide-Open Power Slam (~3.5 s, tests CLASS-27 & 0 pumping!)
            var eighth = 11200; // ~107 BPM heavy pocket
            var rootChord = isDrop ? [f(6, 0), f(5, 0)] : [f(6, 0), f(5, 2)];
            var flat2Chord = isDrop ? [f(6, 1), f(5, 1)] : [f(6, 1), f(5, 3)];
            var fourthChord = isDrop ? [f(6, 3), f(5, 3), f(4, 3)] : [f(6, 3), f(5, 5), f(4, 5)];
            var pattern = [
              { p: 0,  dur: 9600,  pm: true,  fr: rootChord,   vel: 900 },
              { p: 1,  dur: 9600,  pm: true,  fr: rootChord,   vel: 840 },
              { p: 2,  dur: 21600, pm: false, fr: flat2Chord,  vel: 960 },
              { p: 4,  dur: 9600,  pm: true,  fr: rootChord,   vel: 910 },
              { p: 5,  dur: 9600,  pm: true,  fr: rootChord,   vel: 850 },
              { p: 6,  dur: 9600,  pm: true,  fr: rootChord,   vel: 920 },
              { p: 7,  dur: 24000, pm: false, fr: fourthChord, vel: 980 },
              { p: 9,  dur: 9600,  pm: true,  fr: rootChord,   vel: 900 },
              { p: 10, dur: 9600,  pm: true,  fr: rootChord,   vel: 860 },
              { p: 11, dur: 44000, pm: false, fr: [rootChord[0], rootChord[1], isDrop ? f(4, 0) : f(4, 2)], vel: 990 }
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
                rollSamples: pt.pm ? 140 : 380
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

        // Synthesize Tap 1: Raw Mono Steel-String Jack in int24 with CLASS-27 Same-String Re-Pick Damping
        function synthTap1RawStringInt24(cfg, optMaxSamples) {
          var phrase = buildDiagnosticPhraseEvents(cfg.phraseIdx, cfg.tuningMode, optMaxSamples);
          var nTot = phrase.totalSamples;
          var isClean = cfg.preampGain <= 2;
          var gwCode = gwOps.encodeGw12({
            stringGauge: (cfg.tuningMode === 1 || cfg.tuningMode === 3) ? 3 : 2,
            pickMaterial: isClean ? 1 : 2,
            bridgeWoodDamp: cfg.phraseIdx === 3 ? 2 : 1,
            pickupCoilVoicing: isClean ? 1 : 0,
            doubleTrackMode: 0,
            sympatheticCoupling: isClean ? 0 : 1
          });

          // Separate per-stringGroup lanes (0..5) so re-picking the SAME string group damps the old note in 3 ms (144 smp),
          // while open cross-string arpeggios ring freely across all 6 strings!
          var groupBufs = [null, null, null, null, null, null];
          var evs = phrase.events;
          for (var i = 0; i < evs.length; i++) {
            var ev = evs[i];
            var grp = clampInt(ev.stringGroup || 0, 0, 5);
            if (!groupBufs[grp]) groupBufs[grp] = new Int32Array(nTot);
            var lane = groupBufs[grp];
            var stSmp = clampInt(ev.startSample, 0, nTot - 128);
            var durSmp = Math.min(ev.durSamples, nTot - stSmp);

            // CLASS-27: 144-sample (3 ms) palm/pick mute of prior vibration on this string group before new pick strike
            var fadeLen = Math.min(144, nTot - stSmp);
            for (var fd = 0; fd < fadeLen; fd++) {
              lane[stSmp + fd] = Math.trunc((lane[stSmp + fd] * (fadeLen - fd)) / fadeLen);
            }
            for (var clr = stSmp + fadeLen; clr < nTot; clr++) {
              if (lane[clr] === 0 && clr > stSmp + 2048) break;
              lane[clr] = 0;
            }

            var jack = gwOps.renderGuitarJackQ10(ev.freqs, durSmp, gwCode, {
              palmMute: ev.palmMute,
              legatoSlur: Boolean(ev.legatoSlur),
              slideFromTenths: ev.slideFromTenths || 0,
              isCleanTopology: isClean,
              isDrivenCart: !isClean,
              sustainComp: isClean ? 1 : 2,
              velQ10: ev.velQ10,
              rollSamples: ev.rollSamples || 0,
              pickupMode: isClean ? 1 : 0
            });
            var jL = jack.jackL;
            // Scale Q10 jack to fixed dry headroom (~1,750,000..2,450,000 int24 across mono, dyad, triad & 6-string polyphonic arpeggios, 0 Tap-1 clipping!)
            var polyDiv = cfg.phraseIdx === 0 ? 3 : 1;
            var baseScale = isClean ? 1080 : (ev.freqs.length >= 3 ? 1120 : (ev.freqs.length === 2 ? 1280 : 1380));
            var dryScale = Math.max(240, Math.trunc(baseScale / polyDiv));
            for (var s = 0; s < durSmp; s++) {
              lane[stSmp + s] += jL[s] * dryScale;
            }
          }

          var tap1 = new Int32Array(nTot);
          var dcAcc1 = 0;
          for (var n = 0; n < nTot; n++) {
            var sumV = 0;
            for (var g = 0; g < 6; g++) {
              if (groupBufs[g]) sumV += groupBufs[g][n];
            }
            var dcR1 = coreOps.stepDcBlockQ18(sumV, dcAcc1);
            dcAcc1 = dcR1[1];
            tap1[n] = clampInt(dcR1[0], -FULL_SCALE_24, FULL_SCALE_24);
          }
          applyZeroCrossingLoopWrapInt24(tap1);
          return { pcm: tap1, phraseLabel: phrase.label, gwCode12: gwCode };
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

        // Asymmetric 39k Cold-Clipper EL34 Tube Transfer Function on Q10-scaled grid signal
        // Warm triode compression on + grid, tighter cold-cathode saturation on - grid -> 2nd + 3rd tube harmonics, 0 -> 0 exact
        function shapeColdClipperEl34Q10(uIn, isCleanMode) {
          var u = Math.trunc(uIn || 0);
          if (u === 0) return 0;
          if (isCleanMode) {
            return u >= 0
              ? Math.trunc((u * 1380) / (1320 + Math.abs(u)))
              : Math.trunc((u * 1340) / (1280 + Math.abs(u)));
          }
          if (u >= 0) {
            return Math.trunc((u * 1520) / (860 + u));
          }
          return Math.trunc((u * 1290) / (740 - u));
        }

        // Synthesize Tap 2: Single Asymmetric EL34 Preamp + Passive Complementary 3-Band Tone Stack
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
          var hpAlpha10 = gIdx >= 4 ? 21 : (gIdx >= 2 ? 14 : 9);
          var brightShelf10 = gIdx >= 3 ? 520 : 220;
          var cplLp = 0;
          var brtLp = 0;
          var prevGridQ10 = 0;
          var prevClipped = 0;
          var prevPrevClipped = 0;

          // Complementary 1st-order passive crossover states: low (<215 Hz, alpha=28/1024), high (>1150 Hz, alpha=148/1024)
          var toneLpLow = 0;
          var toneLpMidHi = 0;
          var postTubeDcAcc = 0;

          for (var i = 0; i < n; i++) {
            var x24 = tap1Pcm[i];
            cplLp += Math.trunc(((x24 - cplLp) * hpAlpha10) / 1024);
            var hp24 = x24 - cplLp;
            brtLp += Math.trunc(((hp24 - brtLp) * 240) / 1024);
            var bright24 = hp24 + Math.trunc(((hp24 - brtLp) * brightShelf10) / 1024);

            // Convert int24 (~1,850,000 peak) to Q10 tube grid (~1024 nominal) and apply preamp drive
            var gridBaseQ10 = Math.trunc(bright24 / 1800);
            var curGridQ10 = Math.trunc((gridBaseQ10 * driveQ10) / 1024);
            var midGridQ10 = (prevGridQ10 + curGridQ10) >> 1;
            prevGridQ10 = curGridQ10;

            // 2x oversampled cold-clipper evaluation + [1, 2, 1] >> 2 linear-phase Nyquist-null decimation
            var cHalf = shapeColdClipperEl34Q10(midGridQ10, isClean);
            var cFull = shapeColdClipperEl34Q10(curGridQ10, isClean);
            var decQ10 = (prevPrevClipped + 2 * cHalf + cFull) >> 2;
            prevPrevClipped = cHalf;
            prevClipped = cFull;
            void prevClipped;

            // Scale back to int24 with inverse-gain energy compensation
            var rawTube24 = Math.trunc((decQ10 * 1850 * trimQ10) / 1024);
            var dcTubeR = coreOps.stepDcBlockQ18(rawTube24, postTubeDcAcc);
            postTubeDcAcc = dcTubeR[1];
            var centered24 = dcTubeR[0];

            // Complementary 3-band passive tone stack: low + mid + high === centered24 identically at [1024, 1024, 1024]!
            toneLpLow += Math.trunc(((centered24 - toneLpLow) * 28) / 1024);
            toneLpMidHi += Math.trunc(((centered24 - toneLpMidHi) * 148) / 1024);
            var bLow = toneLpLow;
            var bMid = toneLpMidHi - toneLpLow;
            var bHi = centered24 - toneLpMidHi;
            var shaped24 = Math.trunc((bLow * wLow) / 1024) + Math.trunc((bMid * wMid) / 1024) + Math.trunc((bHi * wHi) / 1024);
            tap2[i] = clampInt(shaped24, -FULL_SCALE_24, FULL_SCALE_24);
          }
          applyZeroCrossingLoopWrapInt24(tap2);
          return tap2;
        }

        // Synthesize Tap 3: Single 128-Tap Q14 4x12 Speaker Cabinet Convolution (Wasm i64) + Console 90 Hz Track HPF + #@(0,0) Q18 DC Block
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
          var hpTrackAlpha10 = cabIdx === 3 ? 8 : 13; // ~96 Hz SSL guitar-channel high-pass clears sub mud for Rung 3 SVT bass
          for (var i = 0; i < n; i++) {
            var rawCab = conv[i];
            consoleHpLp += Math.trunc(((rawCab - consoleHpLp) * hpTrackAlpha10) / 1024);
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

            if ((i & 7) === 0) {
              var b0 = v & 255;
              var b1 = (v >>> 8) & 255;
              var b2 = (v >>> 16) & 255;
              fnv = Math.imul(fnv ^ b0, 16777619) >>> 0;
              fnv = Math.imul(fnv ^ b1, 16777619) >>> 0;
              fnv = Math.imul(fnv ^ b2, 16777619) >>> 0;
              crc ^= (b1 << 8);
              for (var bit = 0; bit < 8; bit++) {
                crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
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

        function renderRung1PhraseInt24(specOrCode, optMaxSamples) {
          var code = typeof specOrCode === "number" ? codec.encode(specOrCode) : codec.encode(specOrCode || {});
          var cfg = codec.decode(code);
          var t1 = synthTap1RawStringInt24(cfg, optMaxSamples);
          var tap2 = processTap2El34PreampInt24(t1.pcm, cfg);
          var tap3 = processTap3CabinetInt24(tap2, cfg);
          var activePcm = cfg.tapPoint === 1 ? tap2 : tap3;
          return {
            code: code,
            patchHex: codec.packPatchHex(code),
            spec: cfg,
            phraseLabel: t1.phraseLabel,
            tuningLabel: TUNING_LABELS_4[cfg.tuningMode],
            gwCode12: t1.gwCode12,
            activePcm: activePcm,
            tap1StringPcm: t1.pcm,
            tap2TubePcm: tap2,
            tap3CabPcm: tap3,
            tap1Telem: measureTapTelemetryInt24(t1.pcm),
            tap2Telem: measureTapTelemetryInt24(tap2),
            tap3Telem: measureTapTelemetryInt24(tap3)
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
            getPresetById: codec.getPresetById,
            encodeRa12: codec.encode,
            decodeRa12: codec.decode,
            packPatchHex: codec.packPatchHex,
            unpackAndHealPatchHex: codec.unpackAndHealPatchHex,
            stringFretTenths: stringFretTenths,
            buildDiagnosticPhraseEvents: buildDiagnosticPhraseEvents,
            measureTapTelemetryInt24: measureTapTelemetryInt24,
            renderRung1PhraseInt24: renderRung1PhraseInt24,
            buildBaselineSnapshot: buildBaselineSnapshot,
            getFactoryBaselines: getFactoryBaselines,
            diffAgainstBaseline: diffAgainstBaseline
          },
          verify: function () {
            // 1. Disjoint keyway [90112..94207], CLASS-17 .code echo & 32/32 Chiral16 1-bit healing
            if (!codec.verifyKeyspace()) return false;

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
