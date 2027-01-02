/* @dqf-generated-from src/dqf/music_vocal_harmonics.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_vocal_harmonics.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_vocal_harmonics.cart.dqf
 * Bricks (1): dqf.vocal_harmonics
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_vocal_harmonics(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0083932:4742:156:15097";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var euclidModV3 = _v3.euclidModV3;
    var clampIntV3 = _v3.clampIntV3;
    var isSafeIntV3 = _v3.isSafeIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.vocal_harmonics",
        kind: "codec",
        requires: ["dqf.prng_weyl", "dqf.music_core", "dqf.base_glottis", "dqf.vocal_tract_l2"],
        legacyAlias: "vocalHarmonics",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit LX1 Vocal, Gang-Choir & Kinetic Formant Brick (32768..36863): synthesizes chest-rich Gospel/Soul Ooh chorus cushions, staggered Stadium Gang Ahh shouts, aspirated breath/scoop + 2950 Hz Singer's-Formant OO->EE hooks, wide Haas formant chops, and kinetic 16th-note pulse beds strictly through dqf.base_glottis -> dqf.vocal_tract_l2 and [S89] s27_svf_chamber with zero static wavetables.",
          in: "12-bit LX1 spec {vocalRole, vowelTimbre, ensembleWidth, breathAndScoop, syllabicPulse, bandBlend} or {freqTenthsArr, durationMs, lxCode12}",
          out: "Bijective LX1 integer [32768..36863], 32-bit 1-bit self-healing LX1 hex, zero-echo scrubbed vocal essence & 48 kHz signed int24 stereo PCM",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S19", "S20", "S23", "S27", "S36", "S38", "S89"],
          title: "12-Bit Climax Choir, Gang-Vocal & Kinetic Formant Cartridge (LX1)",
          specRef: "ESSENCE-01",
          patch: {"prefix": "LX1", "base": 32768, "span": 4096, "fields": [["vocalRole", 2], ["vowelTimbre", 2], ["ensembleWidth", 2], ["breathAndScoop", 2], ["syllabicPulse", 2], ["bandBlend", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeLx12 (CLASS-17), maintain 4096-state bijection across [32768..36863], and repair all 32/32 MSB-first 1-bit LX1 flips.", "Route choir voices strictly through dqf.base_glottis -> dqf.vocal_tract_l2 (CLASS-50 lip radiation) + [S89] s27_svf_chamber with zero static wavetables, multiplicative cents ensemble detuning (CLASS-23), and 0 un-carried IIR poles."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "LX1 Climax Choir, Gang Vocals & Formants", "patchPrefix": "LX1", "controls": [{"key": "vocalRole", "label": "Chorus & Song Role", "kind": "select", "offset": 0, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off (Pure Guitar Band)"], [1, "1 - Climax & Chorus-2 Cushion"], [2, "2 - All Choruses + Gang Shouts"], [3, "3 - Full Song + Hook Chops"]]}, {"key": "vowelTimbre", "label": "Vowel & Formant Body", "kind": "select", "offset": 1, "min": 0, "max": 3, "def": 0, "options": [[0, "0 - Gospel/Soul Ooh Pad"], [1, "1 - Stadium Gang Ahh Crowd"], [2, "2 - Dark-Pop Ohh->Ahh Diphthong"], [3, "3 - Belted 2950 Hz Ring"]]}, {"key": "ensembleWidth", "label": "Stereo Ensemble", "kind": "select", "offset": 2, "min": 0, "max": 3, "def": 2, "options": [[0, "0 - Focused Center"], [1, "1 - Tight Double"], [2, "2 - 3-Part Triad (2584 bps)"], [3, "3 - Wide Edge Haas (5037 bps)"]]}, {"key": "breathAndScoop", "label": "Breath, Scoop & Vib", "kind": "select", "offset": 3, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Tight Dry Onset"], [1, "1 - Chest Breath + Late Vib"], [2, "2 - Soul Breath + -35c Scoop"], [3, "3 - Q20 Wet Swell"]]}, {"key": "syllabicPulse", "label": "Syllabic Pulse Gate", "kind": "select", "offset": 4, "min": 0, "max": 3, "def": 0, "options": [[0, "0 - Legato Pad"], [1, "1 - Lyric Phrase Cadence"], [2, "2 - Anthemic Beat-1/3 Chant"], [3, "3 - Kinetic 16th Pluck"]]}, {"key": "bandBlend", "label": "Band Mix Level", "kind": "select", "offset": 5, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Tucked Glue (24%)"], [1, "1 - Balanced Backing (36%)"], [2, "2 - Stadium Chorus Lift (50%)"], [3, "3 - Front Hook Feature (68%)"]]}]},
        datum: function () { return {"vocalRole": 1, "vowelTimbre": 0, "ensembleWidth": 2, "breathAndScoop": 1, "syllabicPulse": 0, "bandBlend": 1}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.s27_svf_chamber` (alias: `svfChamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_SVFCHAMBER_R = 54794158;
          var CHAMBER_SVFCHAMBER_MAX = 109588316;
          var CHAMBER_SVFCHAMBER_FUSE = 4294967295;
          function orbFwd_svfChamber_0_s1(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wx = bus[inOff + 0];
            var Wbp = bus[inOff + 1];
            var Wlp = bus[inOff + 2];
            var WrD = bus[inOff + 3];
            var WrBp = bus[inOff + 4];
            var WrLp = bus[inOff + 5];
            var Wf = bus[inOff + 6];
            var Wq = bus[inOff + 7];
            if (Wx === 4294967295 || Wx > 109588316 || Wbp === 4294967295 || Wbp > 109588316 || Wlp === 4294967295 || Wlp > 109588316 || WrD === 4294967295 || WrD > 109588316 || WrBp === 4294967295 || WrBp > 109588316 || WrLp === 4294967295 || WrLp > 109588316 || Wf === 4294967295 || Wf > 109588316 || Wq === 4294967295 || Wq > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var WbpH = (R + floorDivPow2V3(Wbp - R, 1024));
            var WbpL = (R + euclidModV3(Wbp - R, 1024));
            var WsD = (((R + cleanZero((Wq - R) * (WbpL - R))) + WrD) - R);
            var WqDL = (R + floorDivPow2V3(WsD - R, 1024));
            var WdH = (R + cleanZero((Wq - R) * (WbpH - R)));
            var Wdamp = ((WdH + WqDL) - R);
            var Whp0 = (((Wx - Wlp) + R) - (Wdamp - R));
            if (!(((((WrD >= R) && (WrD <= (R + 1023))) && ((Wq >= R) && (Wq <= (R + 1024)))) && ((Whp0 >= 0) && (Whp0 <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var WbpH = (R + floorDivPow2V3(Wbp - R, 1024));
            var WbpL = (R + euclidModV3(Wbp - R, 1024));
            var WsD = (((R + cleanZero((Wq - R) * (WbpL - R))) + WrD) - R);
            var WqDL = (R + floorDivPow2V3(WsD - R, 1024));
            var WrDNext = (R + euclidModV3(WsD - R, 1024));
            var WdH = (R + cleanZero((Wq - R) * (WbpH - R)));
            var Wdamp = ((WdH + WqDL) - R);
            var _o0 = (((Wx - Wlp) + R) - (Wdamp - R));
            var _o1 = Wbp;
            var _o2 = Wlp;
            var _o3 = WrDNext;
            var _o4 = WrBp;
            var _o5 = WrLp;
            var _o6 = Wf;
            var _o7 = Wq;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX || _o3 < 0 || _o3 > RAIL_MAX || _o4 < 0 || _o4 > RAIL_MAX || _o5 < 0 || _o5 > RAIL_MAX || _o6 < 0 || _o6 > RAIL_MAX || _o7 < 0 || _o7 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            bus[outOff + 3] = _o3;
            bus[outOff + 4] = _o4;
            bus[outOff + 5] = _o5;
            bus[outOff + 6] = _o6;
            bus[outOff + 7] = _o7;
            return true;
          }
          function orbRev_svfChamber_0_s1(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Whp = bus[outOff + 0];
            var Wbp1 = bus[outOff + 1];
            var Wlp1 = bus[outOff + 2];
            var WrD1 = bus[outOff + 3];
            var WrBp1 = bus[outOff + 4];
            var WrLp1 = bus[outOff + 5];
            var Wf1 = bus[outOff + 6];
            var Wq1 = bus[outOff + 7];
            if (Whp === 4294967295 || Whp > 109588316 || Wbp1 === 4294967295 || Wbp1 > 109588316 || Wlp1 === 4294967295 || Wlp1 > 109588316 || WrD1 === 4294967295 || WrD1 > 109588316 || WrBp1 === 4294967295 || WrBp1 > 109588316 || WrLp1 === 4294967295 || WrLp1 > 109588316 || Wf1 === 4294967295 || Wf1 > 109588316 || Wq1 === 4294967295 || Wq1 > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WbpHR = (R + floorDivPow2V3(Wbp1 - R, 1024));
            var WbpLR = (R + euclidModV3(Wbp1 - R, 1024));
            var WpLR = (R + cleanZero((Wq1 - R) * (WbpLR - R)));
            var WnumR = (((WpLR + 1023) - WrD1) + R);
            var WqDLR = (R + floorDivPow2V3(WnumR - R, 1024));
            var WdHR = (R + cleanZero((Wq1 - R) * (WbpHR - R)));
            var WdampR = ((WdHR + WqDLR) - R);
            var WxPrev = (((Whp + Wlp1) - R) + (WdampR - R));
            if (!(((((WrD1 >= R) && (WrD1 <= (R + 1023))) && ((Wq1 >= R) && (Wq1 <= (R + 1024)))) && ((WxPrev >= 0) && (WxPrev <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WbpHR = (R + floorDivPow2V3(Wbp1 - R, 1024));
            var WbpLR = (R + euclidModV3(Wbp1 - R, 1024));
            var WpLR = (R + cleanZero((Wq1 - R) * (WbpLR - R)));
            var WnumR = (((WpLR + 1023) - WrD1) + R);
            var WqDLR = (R + floorDivPow2V3(WnumR - R, 1024));
            var WrDPrev = (((R + (((WqDLR - R) * 1024) + (WrD1 - R))) - WpLR) + R);
            var WdHR = (R + cleanZero((Wq1 - R) * (WbpHR - R)));
            var WdampR = ((WdHR + WqDLR) - R);
            var _i0 = (((Whp + Wlp1) - R) + (WdampR - R));
            var _i1 = Wbp1;
            var _i2 = Wlp1;
            var _i3 = WrDPrev;
            var _i4 = WrBp1;
            var _i5 = WrLp1;
            var _i6 = Wf1;
            var _i7 = Wq1;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX || _i3 < 0 || _i3 > RAIL_MAX || _i4 < 0 || _i4 > RAIL_MAX || _i5 < 0 || _i5 > RAIL_MAX || _i6 < 0 || _i6 > RAIL_MAX || _i7 < 0 || _i7 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            bus[inOff + 3] = _i3;
            bus[inOff + 4] = _i4;
            bus[inOff + 5] = _i5;
            bus[inOff + 6] = _i6;
            bus[inOff + 7] = _i7;
            return true;
          }
          function orbFwd_svfChamber_1_s2(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Whp = bus[inOff + 0];
            var Wbp1 = bus[inOff + 1];
            var Wlp1 = bus[inOff + 2];
            var WrD1 = bus[inOff + 3];
            var WrBp1 = bus[inOff + 4];
            var WrLp1 = bus[inOff + 5];
            var Wf1 = bus[inOff + 6];
            var Wq1 = bus[inOff + 7];
            if (Whp === 4294967295 || Whp > 109588316 || Wbp1 === 4294967295 || Wbp1 > 109588316 || Wlp1 === 4294967295 || Wlp1 > 109588316 || WrD1 === 4294967295 || WrD1 > 109588316 || WrBp1 === 4294967295 || WrBp1 > 109588316 || WrLp1 === 4294967295 || WrLp1 > 109588316 || Wf1 === 4294967295 || Wf1 > 109588316 || Wq1 === 4294967295 || Wq1 > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var WhpH = (R + floorDivPow2V3(Whp - R, 1024));
            var WhpL = (R + euclidModV3(Whp - R, 1024));
            var WsBp = (((R + cleanZero((Wf1 - R) * (WhpL - R))) + WrBp1) - R);
            var WqBpL = (R + floorDivPow2V3(WsBp - R, 1024));
            var WdBpH = (R + cleanZero((Wf1 - R) * (WhpH - R)));
            var WbpNext = (((Wbp1 + WdBpH) - R) + (WqBpL - R));
            if (!(((((WrBp1 >= R) && (WrBp1 <= (R + 1023))) && ((Wf1 >= R) && (Wf1 <= (R + 1024)))) && ((WbpNext >= 0) && (WbpNext <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var WhpH = (R + floorDivPow2V3(Whp - R, 1024));
            var WhpL = (R + euclidModV3(Whp - R, 1024));
            var WsBp = (((R + cleanZero((Wf1 - R) * (WhpL - R))) + WrBp1) - R);
            var WqBpL = (R + floorDivPow2V3(WsBp - R, 1024));
            var WrBpNext = (R + euclidModV3(WsBp - R, 1024));
            var WdBpH = (R + cleanZero((Wf1 - R) * (WhpH - R)));
            var _o0 = Whp;
            var _o1 = (((Wbp1 + WdBpH) - R) + (WqBpL - R));
            var _o2 = Wlp1;
            var _o3 = WrD1;
            var _o4 = WrBpNext;
            var _o5 = WrLp1;
            var _o6 = Wf1;
            var _o7 = Wq1;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX || _o3 < 0 || _o3 > RAIL_MAX || _o4 < 0 || _o4 > RAIL_MAX || _o5 < 0 || _o5 > RAIL_MAX || _o6 < 0 || _o6 > RAIL_MAX || _o7 < 0 || _o7 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            bus[outOff + 3] = _o3;
            bus[outOff + 4] = _o4;
            bus[outOff + 5] = _o5;
            bus[outOff + 6] = _o6;
            bus[outOff + 7] = _o7;
            return true;
          }
          function orbRev_svfChamber_1_s2(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Whp2 = bus[outOff + 0];
            var Wbp2 = bus[outOff + 1];
            var Wlp2 = bus[outOff + 2];
            var WrD2 = bus[outOff + 3];
            var WrBp2 = bus[outOff + 4];
            var WrLp2 = bus[outOff + 5];
            var Wf2 = bus[outOff + 6];
            var Wq2 = bus[outOff + 7];
            if (Whp2 === 4294967295 || Whp2 > 109588316 || Wbp2 === 4294967295 || Wbp2 > 109588316 || Wlp2 === 4294967295 || Wlp2 > 109588316 || WrD2 === 4294967295 || WrD2 > 109588316 || WrBp2 === 4294967295 || WrBp2 > 109588316 || WrLp2 === 4294967295 || WrLp2 > 109588316 || Wf2 === 4294967295 || Wf2 > 109588316 || Wq2 === 4294967295 || Wq2 > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WhpHR = (R + floorDivPow2V3(Whp2 - R, 1024));
            var WhpLR = (R + euclidModV3(Whp2 - R, 1024));
            var WpBpLR = (R + cleanZero((Wf2 - R) * (WhpLR - R)));
            var WnumBpR = (((WpBpLR + 1023) - WrBp2) + R);
            var WqBpLR = (R + floorDivPow2V3(WnumBpR - R, 1024));
            var WdBpHR = (R + cleanZero((Wf2 - R) * (WhpHR - R)));
            var WbpPrev = (((Wbp2 - WdBpHR) + R) - (WqBpLR - R));
            if (!(((((WrBp2 >= R) && (WrBp2 <= (R + 1023))) && ((Wf2 >= R) && (Wf2 <= (R + 1024)))) && ((WbpPrev >= 0) && (WbpPrev <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WhpHR = (R + floorDivPow2V3(Whp2 - R, 1024));
            var WhpLR = (R + euclidModV3(Whp2 - R, 1024));
            var WpBpLR = (R + cleanZero((Wf2 - R) * (WhpLR - R)));
            var WnumBpR = (((WpBpLR + 1023) - WrBp2) + R);
            var WqBpLR = (R + floorDivPow2V3(WnumBpR - R, 1024));
            var WrBpPrev = (((R + (((WqBpLR - R) * 1024) + (WrBp2 - R))) - WpBpLR) + R);
            var WdBpHR = (R + cleanZero((Wf2 - R) * (WhpHR - R)));
            var _i0 = Whp2;
            var _i1 = (((Wbp2 - WdBpHR) + R) - (WqBpLR - R));
            var _i2 = Wlp2;
            var _i3 = WrD2;
            var _i4 = WrBpPrev;
            var _i5 = WrLp2;
            var _i6 = Wf2;
            var _i7 = Wq2;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX || _i3 < 0 || _i3 > RAIL_MAX || _i4 < 0 || _i4 > RAIL_MAX || _i5 < 0 || _i5 > RAIL_MAX || _i6 < 0 || _i6 > RAIL_MAX || _i7 < 0 || _i7 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            bus[inOff + 3] = _i3;
            bus[inOff + 4] = _i4;
            bus[inOff + 5] = _i5;
            bus[inOff + 6] = _i6;
            bus[inOff + 7] = _i7;
            return true;
          }
          function orbFwd_svfChamber_2_s3(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Whp2 = bus[inOff + 0];
            var Wbp2 = bus[inOff + 1];
            var Wlp2 = bus[inOff + 2];
            var WrD2 = bus[inOff + 3];
            var WrBp2 = bus[inOff + 4];
            var WrLp2 = bus[inOff + 5];
            var Wf2 = bus[inOff + 6];
            var Wq2 = bus[inOff + 7];
            if (Whp2 === 4294967295 || Whp2 > 109588316 || Wbp2 === 4294967295 || Wbp2 > 109588316 || Wlp2 === 4294967295 || Wlp2 > 109588316 || WrD2 === 4294967295 || WrD2 > 109588316 || WrBp2 === 4294967295 || WrBp2 > 109588316 || WrLp2 === 4294967295 || WrLp2 > 109588316 || Wf2 === 4294967295 || Wf2 > 109588316 || Wq2 === 4294967295 || Wq2 > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var Wbp2H = (R + floorDivPow2V3(Wbp2 - R, 1024));
            var Wbp2L = (R + euclidModV3(Wbp2 - R, 1024));
            var WsLp = (((R + cleanZero((Wf2 - R) * (Wbp2L - R))) + WrLp2) - R);
            var WqLpL = (R + floorDivPow2V3(WsLp - R, 1024));
            var WdLpH = (R + cleanZero((Wf2 - R) * (Wbp2H - R)));
            var WlpNext = (((Wlp2 + WdLpH) - R) + (WqLpL - R));
            if (!(((((WrLp2 >= R) && (WrLp2 <= (R + 1023))) && ((Wf2 >= R) && (Wf2 <= (R + 1024)))) && ((WlpNext >= 0) && (WlpNext <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            var Wbp2H = (R + floorDivPow2V3(Wbp2 - R, 1024));
            var Wbp2L = (R + euclidModV3(Wbp2 - R, 1024));
            var WsLp = (((R + cleanZero((Wf2 - R) * (Wbp2L - R))) + WrLp2) - R);
            var WqLpL = (R + floorDivPow2V3(WsLp - R, 1024));
            var WrLpNext = (R + euclidModV3(WsLp - R, 1024));
            var WdLpH = (R + cleanZero((Wf2 - R) * (Wbp2H - R)));
            var _o0 = Whp2;
            var _o1 = Wbp2;
            var _o2 = (((Wlp2 + WdLpH) - R) + (WqLpL - R));
            var _o3 = WrD2;
            var _o4 = WrBp2;
            var _o5 = WrLpNext;
            var _o6 = Wf2;
            var _o7 = Wq2;
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX || _o2 < 0 || _o2 > RAIL_MAX || _o3 < 0 || _o3 > RAIL_MAX || _o4 < 0 || _o4 > RAIL_MAX || _o5 < 0 || _o5 > RAIL_MAX || _o6 < 0 || _o6 > RAIL_MAX || _o7 < 0 || _o7 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              bus[outOff + 2] = FUSE;
              bus[outOff + 3] = FUSE;
              bus[outOff + 4] = FUSE;
              bus[outOff + 5] = FUSE;
              bus[outOff + 6] = FUSE;
              bus[outOff + 7] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            bus[outOff + 2] = _o2;
            bus[outOff + 3] = _o3;
            bus[outOff + 4] = _o4;
            bus[outOff + 5] = _o5;
            bus[outOff + 6] = _o6;
            bus[outOff + 7] = _o7;
            return true;
          }
          function orbRev_svfChamber_2_s3(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WhpO = bus[outOff + 0];
            var WbpO = bus[outOff + 1];
            var WlpO = bus[outOff + 2];
            var WrDO = bus[outOff + 3];
            var WrBpO = bus[outOff + 4];
            var WrLpO = bus[outOff + 5];
            var WfO = bus[outOff + 6];
            var WqO = bus[outOff + 7];
            if (WhpO === 4294967295 || WhpO > 109588316 || WbpO === 4294967295 || WbpO > 109588316 || WlpO === 4294967295 || WlpO > 109588316 || WrDO === 4294967295 || WrDO > 109588316 || WrBpO === 4294967295 || WrBpO > 109588316 || WrLpO === 4294967295 || WrLpO > 109588316 || WfO === 4294967295 || WfO > 109588316 || WqO === 4294967295 || WqO > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WbpOHR = (R + floorDivPow2V3(WbpO - R, 1024));
            var WbpOLR = (R + euclidModV3(WbpO - R, 1024));
            var WpLpLR = (R + cleanZero((WfO - R) * (WbpOLR - R)));
            var WnumLpR = (((WpLpLR + 1023) - WrLpO) + R);
            var WqLpLR = (R + floorDivPow2V3(WnumLpR - R, 1024));
            var WdLpHR = (R + cleanZero((WfO - R) * (WbpOHR - R)));
            var WlpPrev = (((WlpO - WdLpHR) + R) - (WqLpLR - R));
            if (!(((((WrLpO >= R) && (WrLpO <= (R + 1023))) && ((WfO >= R) && (WfO <= (R + 1024)))) && ((WlpPrev >= 0) && (WlpPrev <= 109588316))))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            var WbpOHR = (R + floorDivPow2V3(WbpO - R, 1024));
            var WbpOLR = (R + euclidModV3(WbpO - R, 1024));
            var WpLpLR = (R + cleanZero((WfO - R) * (WbpOLR - R)));
            var WnumLpR = (((WpLpLR + 1023) - WrLpO) + R);
            var WqLpLR = (R + floorDivPow2V3(WnumLpR - R, 1024));
            var WrLpPrev = (((R + (((WqLpLR - R) * 1024) + (WrLpO - R))) - WpLpLR) + R);
            var WdLpHR = (R + cleanZero((WfO - R) * (WbpOHR - R)));
            var _i0 = WhpO;
            var _i1 = WbpO;
            var _i2 = (((WlpO - WdLpHR) + R) - (WqLpLR - R));
            var _i3 = WrDO;
            var _i4 = WrBpO;
            var _i5 = WrLpPrev;
            var _i6 = WfO;
            var _i7 = WqO;
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX || _i3 < 0 || _i3 > RAIL_MAX || _i4 < 0 || _i4 > RAIL_MAX || _i5 < 0 || _i5 > RAIL_MAX || _i6 < 0 || _i6 > RAIL_MAX || _i7 < 0 || _i7 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              bus[inOff + 3] = FUSE;
              bus[inOff + 4] = FUSE;
              bus[inOff + 5] = FUSE;
              bus[inOff + 6] = FUSE;
              bus[inOff + 7] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            bus[inOff + 3] = _i3;
            bus[inOff + 4] = _i4;
            bus[inOff + 5] = _i5;
            bus[inOff + 6] = _i6;
            bus[inOff + 7] = _i7;
            return true;
          }
          function latchTailFuseFwd_svfChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 8; k++) bus[8 + k] = 4294967295; }
            if (fromStage <= 2) { for (var k = 0; k < 8; k++) bus[16 + k] = 4294967295; }
            if (fromStage <= 3) { for (var k = 0; k < 8; k++) bus[24 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_svfChamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 2) { for (var k = 0; k < 8; k++) bus[16 + k] = 4294967295; }
            if (fromStage >= 1) { for (var k = 0; k < 8; k++) bus[8 + k] = 4294967295; }
            if (fromStage >= 0) { for (var k = 0; k < 8; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_svfChamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 8) {
              throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.vocal_harmonics.svfChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.vocal_harmonics.svfChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
              latchTailFuseFwd_svfChamber(ch, 1);
              throw new RangeError("dqf.vocal_harmonics.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
              latchTailFuseFwd_svfChamber(ch, 2);
              throw new RangeError("dqf.vocal_harmonics.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
              latchTailFuseFwd_svfChamber(ch, 3);
              throw new RangeError("dqf.vocal_harmonics.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_FWD).");
            }
            return [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]];
          }
      
          function stepBusRev_svfChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.vocal_harmonics.svfChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.vocal_harmonics.svfChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[24 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
              latchHeadFuseRev_svfChamber(ch, 2);
              throw new RangeError("dqf.vocal_harmonics.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_REV).");
            }
            if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
              latchHeadFuseRev_svfChamber(ch, 1);
              throw new RangeError("dqf.vocal_harmonics.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_REV).");
            }
            if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
              latchHeadFuseRev_svfChamber(ch, 0);
              throw new RangeError("dqf.vocal_harmonics.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_svfChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.vocal_harmonics.svfChamber.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.vocal_harmonics.svfChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.vocal_harmonics.svfChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_svfChamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 8; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_svfChamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 8) {
              throw new RangeError("dqf.vocal_harmonics.svfChamber.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.vocal_harmonics.svfChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.vocal_harmonics.svfChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_svfChamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 8; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_svfChamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.vocal_harmonics.svfChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.vocal_harmonics.svfChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
                latchTailFuseFwd_svfChamber(ch, 2);
                throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
                latchTailFuseFwd_svfChamber(ch, 3);
                throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[24 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_svfChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.vocal_harmonics.svfChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.vocal_harmonics.svfChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[24 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
                latchHeadFuseRev_svfChamber(ch, 1);
                throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
                latchHeadFuseRev_svfChamber(ch, 0);
                throw new RangeError("dqf.vocal_harmonics.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              var bIn = f * 8;
              for (var j = 0; j < 8; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_svfChamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.s27_svf_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158)), (bus[6] === 4294967295 ? "BREAKER" : cleanZero(bus[6] - 54794158)), (bus[7] === 4294967295 ? "BREAKER" : cleanZero(bus[7] - 54794158))] },
            { stage: "s1", raw: [bus[8], bus[9], bus[10], bus[11], bus[12], bus[13], bus[14], bus[15]], delta: [(bus[8] === 4294967295 ? "BREAKER" : cleanZero(bus[8] - 54794158)), (bus[9] === 4294967295 ? "BREAKER" : cleanZero(bus[9] - 54794158)), (bus[10] === 4294967295 ? "BREAKER" : cleanZero(bus[10] - 54794158)), (bus[11] === 4294967295 ? "BREAKER" : cleanZero(bus[11] - 54794158)), (bus[12] === 4294967295 ? "BREAKER" : cleanZero(bus[12] - 54794158)), (bus[13] === 4294967295 ? "BREAKER" : cleanZero(bus[13] - 54794158)), (bus[14] === 4294967295 ? "BREAKER" : cleanZero(bus[14] - 54794158)), (bus[15] === 4294967295 ? "BREAKER" : cleanZero(bus[15] - 54794158))] },
            { stage: "s2", raw: [bus[16], bus[17], bus[18], bus[19], bus[20], bus[21], bus[22], bus[23]], delta: [(bus[16] === 4294967295 ? "BREAKER" : cleanZero(bus[16] - 54794158)), (bus[17] === 4294967295 ? "BREAKER" : cleanZero(bus[17] - 54794158)), (bus[18] === 4294967295 ? "BREAKER" : cleanZero(bus[18] - 54794158)), (bus[19] === 4294967295 ? "BREAKER" : cleanZero(bus[19] - 54794158)), (bus[20] === 4294967295 ? "BREAKER" : cleanZero(bus[20] - 54794158)), (bus[21] === 4294967295 ? "BREAKER" : cleanZero(bus[21] - 54794158)), (bus[22] === 4294967295 ? "BREAKER" : cleanZero(bus[22] - 54794158)), (bus[23] === 4294967295 ? "BREAKER" : cleanZero(bus[23] - 54794158))] },
            { stage: "s3", raw: [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]], delta: [(bus[24] === 4294967295 ? "BREAKER" : cleanZero(bus[24] - 54794158)), (bus[25] === 4294967295 ? "BREAKER" : cleanZero(bus[25] - 54794158)), (bus[26] === 4294967295 ? "BREAKER" : cleanZero(bus[26] - 54794158)), (bus[27] === 4294967295 ? "BREAKER" : cleanZero(bus[27] - 54794158)), (bus[28] === 4294967295 ? "BREAKER" : cleanZero(bus[28] - 54794158)), (bus[29] === 4294967295 ? "BREAKER" : cleanZero(bus[29] - 54794158)), (bus[30] === 4294967295 ? "BREAKER" : cleanZero(bus[30] - 54794158)), (bus[31] === 4294967295 ? "BREAKER" : cleanZero(bus[31] - 54794158))] }
              ]
            };
          }
      
          function createChamber_svfChamber() {
            var bus = new Uint32Array(32);
            for (var bi = 0; bi < 32; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_svfChamber,
              stepBusRev: pubStepBusRev_svfChamber,
              stepSignedFwd: pubStepSignedFwd_svfChamber,
              stepSignedRev: pubStepSignedRev_svfChamber,
              stepBlockFwd: pubStepBlockFwd_svfChamber,
              stepBlockRev: pubStepBlockRev_svfChamber,
              inspectBus: pubInspectBus_svfChamber
            };
          }
          function pubStepBusFwd_svfChamber(uIn) { return stepBusFwd_svfChamber(chamber_svfChamber, uIn); }
          function pubStepBusRev_svfChamber(uOut) { return stepBusRev_svfChamber(chamber_svfChamber, uOut); }
          function pubStepSignedFwd_svfChamber(sIn) { return stepSignedFwd_svfChamber(chamber_svfChamber, sIn); }
          function pubStepSignedRev_svfChamber(sOut) { return stepSignedRev_svfChamber(chamber_svfChamber, sOut); }
          function pubStepBlockFwd_svfChamber(inB, outB, nf) { return stepBlockFwd_svfChamber(chamber_svfChamber, inB, outB, nf); }
          function pubStepBlockRev_svfChamber(outB, inB, nf) { return stepBlockRev_svfChamber(chamber_svfChamber, outB, inB, nf); }
          function pubInspectBus_svfChamber() { return inspectBus_svfChamber(chamber_svfChamber); }
          var chamber_svfChamber = createChamber_svfChamber();
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var prngPort = ports["dqf.prng_weyl"];
          var corePort = ports["dqf.music_core"];
          var glottisPort = ports["dqf.base_glottis"];
          var tractPort = ports["dqf.vocal_tract_l2"];
          var CEIL_SQ53 = 94906265;
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var LX1_BASE = 32768;
          var LX1_SPAN = 4096;
          var LX1_LIMIT = 36864;
          var BLEND_PCT_4 = [24, 36, 50, 68];
          var SIDE_TARGET_BPS_4 = [240, 1440, 2584, 5037];
          var ECHO_PAN_CYCLE_4 = [-1, 0, 1, 0];
          var LX_TIMBRE_MICRO_4 = [126488676, 169336040, 231805699, 262019988];
          var LX_BREATH_MICRO_4 = [7373578, 14256168, 12194256, 35472956];
          var LX_WIDTH_MICRO_4 = [128, 336292, 604840, 945088];
          var LX_PRESETS_6 = [{"id": "climax_chorus_cushion", "label": "Climax & Chorus-2 Warm Ooh Cushion (Subtle Gospel Triad Tucked Under KX1 Guitars)", "spec": {"vocalRole": 1, "vowelTimbre": 0, "ensembleWidth": 2, "breathAndScoop": 1, "syllabicPulse": 0, "bandBlend": 1}}, {"id": "stadium_gang_anthem", "label": "Stadium Gang Ahh Chorus Shouts (5-Voice Staggered Crowd Unison + Beat-1/3 Chant)", "spec": {"vocalRole": 2, "vowelTimbre": 1, "ensembleWidth": 2, "breathAndScoop": 1, "syllabicPulse": 2, "bandBlend": 2}}, {"id": "gospel_soul_ooh_triad", "label": "Warm Gospel & Soul Ooh Harmony Pad (Chest-Rich 6634 bps 3-Part Stereo Swell)", "spec": {"vocalRole": 2, "vowelTimbre": 0, "ensembleWidth": 2, "breathAndScoop": 3, "syllabicPulse": 0, "bandBlend": 1}}, {"id": "dark_pop_breath_hook", "label": "Dark-Pop & Alt-Rock Breath Hook (Ohh->Ahh Diphthong, Soul Breath Adlib & -35c Scoop)", "spec": {"vocalRole": 3, "vowelTimbre": 2, "ensembleWidth": 1, "breathAndScoop": 2, "syllabicPulse": 1, "bandBlend": 2}}, {"id": "wide_kinetic_chop_arp", "label": "Wide Haas Formant Chops & Kinetic 16th Pulse (5037 bps Stereo Edges + 10957 bps Pluck)", "spec": {"vocalRole": 3, "vowelTimbre": 3, "ensembleWidth": 3, "breathAndScoop": 0, "syllabicPulse": 3, "bandBlend": 2}}, {"id": "pure_guitar_band_off", "label": "Off \u2014 Pure Instrumental Guitar Band (Zero Vocal/Formant Layering)", "spec": {"vocalRole": 0, "vowelTimbre": 0, "ensembleWidth": 0, "breathAndScoop": 0, "syllabicPulse": 0, "bandBlend": 0}}];
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L155 [= MESH] */
            var s = String((patchStr || "")).trim();
            if ((s.slice(0, 3).toUpperCase() === pfxUpper)) {
              s = s.slice(3);
            }
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))) || ((cc >= 97) && (cc <= 102)))) {
                out += s.charAt(i);
              }
            }
            return out;
          }
          function isWordCharCodeV3(cc) {
            /* @dqf:L172 [= MESH] */
            return (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95));
          }
          function hasAnyWordCiV3(text, words) {
            /* @dqf:L178 [= MESH] */
            var low = String((text || "")).toLowerCase();
            var n = low.length;
            for (var w = 0; w < words.length; w++) {
              var pat = words[w];
              var m = pat.length;
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (n - m))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.vocal_harmonics: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                var idx = low.indexOf(pat, pos);
                if ((idx < 0)) {
                  break;
                }
                var beforeOk = ((idx === 0) || (!isWordCharCodeV3(low.charCodeAt((idx - 1)))));
                var afterOk = (((idx + m) >= n) || (!isWordCharCodeV3(low.charCodeAt((idx + m)))));
                if ((beforeOk && afterOk)) {
                  return true;
                }
                pos = (idx + 1);
              }
            }
            return false;
          }
          function hasAnySubCiV3(text, subs) {
            /* @dqf:L203 [= MESH] */
            var low = String((text || "")).toLowerCase();
            for (var i = 0; i < subs.length; i++) {
              if ((low.indexOf(subs[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function clampInt(v, lo, hi) {
            /* @dqf:L215 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function phiCarryDivLxInto(numIn, denIn, remArr, slot) {
            /* @dqf:L222 [= MESH] */
            var den = Math.max(1, cleanZero(Math.trunc((denIn || 1))));
            var acc = (cleanZero(Math.trunc((numIn || 0))) + remArr[slot]);
            var q = truncDivV3(acc, den);
            remArr[slot] = cleanZero((acc - (q * den)));
            return cleanZero(q);
          }
          function stepS89PoleLxInto(xIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L232 [+ TORQUE] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            var lp = lpArr[slot];
            var r = remArr[slot];
            var alpha = clampIntV3(cleanZero(Math.trunc((alphaIn || 0))), 0, 1024);
            var e = (x - lp);
            var eH = (((e - (e & 1023)) / 1024) || 0);
            var eL = (e - (eH * 1024));
            var s = ((alpha * eL) + r);
            var qL = (((s - (s & 1023)) / 1024) || 0);
            remArr[slot] = cleanZero((s - (qL * 1024)));
            lpArr[slot] = cleanZero(((lp + (alpha * eH)) + qL));
            return cleanZero(e);
          }
          function stepS89PoleLxRevInto(eIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L249 [+ TORQUE] */
            var e = cleanZero(Math.trunc((eIn || 0)));
            var lpOut = lpArr[slot];
            var rOut = remArr[slot];
            var alpha = clampIntV3(cleanZero(Math.trunc((alphaIn || 0))), 0, 1024);
            var eH = (((e - (e & 1023)) / 1024) || 0);
            var eL = (e - (eH * 1024));
            var pL = (alpha * eL);
            var qL = floorDivPow2V3(((pL + 1023) - rOut), 1024);
            remArr[slot] = cleanZero((((qL * 1024) + rOut) - pL));
            var lpPrev = ((lpOut - (alpha * eH)) - qL);
            lpArr[slot] = cleanZero(lpPrev);
            return cleanZero((lpPrev + e));
          }
          function stepSvfChamberLxInto(xIn, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L266 [+ TORQUE] */
            var g = clampIntV3(cleanZero(Math.trunc((fQ10 || 0))), 8, 420);
            var k = clampIntV3(cleanZero(Math.trunc((qQ10 || 0))), 220, 900);
            svfBlk8[0] = clampIntV3(cleanZero(Math.trunc((xIn || 0))), (-INT24_MAX), INT24_MAX);
            svfBlk8[1] = st6[0];
            svfBlk8[2] = st6[1];
            svfBlk8[3] = st6[2];
            svfBlk8[4] = st6[3];
            svfBlk8[5] = st6[4];
            svfBlk8[6] = g;
            svfBlk8[7] = k;
            stepBlockFwd_svfChamber(chamber_svfChamber, svfBlk8, svfBlk8, 1);
            st6[5] = svfBlk8[0];
            st6[0] = svfBlk8[1];
            st6[1] = svfBlk8[2];
            st6[2] = svfBlk8[3];
            st6[3] = svfBlk8[4];
            st6[4] = svfBlk8[5];
            return st6;
          }
          function stepSvfChamberLxRevInto(hpOut, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L289 [+ TORQUE] */
            var g = clampIntV3(cleanZero(Math.trunc((fQ10 || 0))), 8, 420);
            var k = clampIntV3(cleanZero(Math.trunc((qQ10 || 0))), 220, 900);
            svfBlk8[0] = cleanZero(Math.trunc((hpOut || 0)));
            svfBlk8[1] = st6[0];
            svfBlk8[2] = st6[1];
            svfBlk8[3] = st6[2];
            svfBlk8[4] = st6[3];
            svfBlk8[5] = st6[4];
            svfBlk8[6] = g;
            svfBlk8[7] = k;
            stepBlockRev_svfChamber(chamber_svfChamber, svfBlk8, svfBlk8, 1);
            st6[0] = svfBlk8[1];
            st6[1] = svfBlk8[2];
            st6[2] = svfBlk8[3];
            st6[3] = svfBlk8[4];
            st6[4] = svfBlk8[5];
            return cleanZero(svfBlk8[0]);
          }
          function measureWindowHfSlopeLx(buf, startIdxIn, endIdxIn) {
            /* @dqf:L311 [= MESH] */
            var n = ((buf && ((typeof (buf.length)) === "number")) ? buf.length : 0);
            var sIdx = clampIntV3(startIdxIn, 1, Math.max(1, (n - 1)));
            var eIdx = clampIntV3(endIdxIn, sIdx, n);
            var sumDiff = 0;
            var sumAbs = 0;
            for (var i = sIdx; i < eIdx; i++) {
              var cur = cleanZero(Math.trunc((buf[i] || 0)));
              var prev = cleanZero(Math.trunc((buf[(i - 1)] || 0)));
              sumDiff += Math.abs((cur - prev));
              sumAbs += Math.abs(cur);
            }
            if ((sumAbs <= 0)) {
              return 0;
            }
            return cleanZero(truncDivV3((sumDiff * 10000), sumAbs));
          }
          function crc16Lx1(word16) {
            /* @dqf:L331 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 59733) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L346 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function encodeLx12(specIn) {
            /* @dqf:L353 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= LX1_BASE)) && (specIn < LX1_LIMIT))) {
              return cleanZero(Math.trunc(specIn));
            }
            var s = (specIn || {});
            var vr = clampInt(((s.vocalRole === undefined) ? 1 : s.vocalRole), 0, 3);
            var vt = clampInt(((s.vowelTimbre === undefined) ? 0 : s.vowelTimbre), 0, 3);
            var ew = clampInt(((s.ensembleWidth === undefined) ? 2 : s.ensembleWidth), 0, 3);
            var bs = clampInt(((s.breathAndScoop === undefined) ? 1 : s.breathAndScoop), 0, 3);
            var sp = clampInt(((s.syllabicPulse === undefined) ? 0 : s.syllabicPulse), 0, 3);
            var bb = clampInt(((s.bandBlend === undefined) ? 1 : s.bandBlend), 0, 3);
            var off12 = ((((((vr & 3) | ((((vt & 3)) | 0) << (2))) | ((((ew & 3)) | 0) << (4))) | ((((bs & 3)) | 0) << (6))) | ((((sp & 3)) | 0) << (8))) | ((((bb & 3)) | 0) << (10)));
            return (LX1_BASE + off12);
          }
          function decodeLx12(codeIn) {
            /* @dqf:L370 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("LX1 descriptor out of [32768..36863] range: " + String(codeIn)));
            }
            var c = cleanZero(Math.trunc(codeIn));
            if ((((c < LX1_BASE) || (c >= LX1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("LX1 descriptor out of [32768..36863] range: " + c));
            }
            var off = (c - LX1_BASE);
            var ew = ((((off) >>> 0) >>> (4)) & 3);
            var bb = ((((off) >>> 0) >>> (10)) & 3);
            return { "code": c, "vocalRole": (off & 3), "vowelTimbre": ((((off) >>> 0) >>> (2)) & 3), "ensembleWidth": ew, "breathAndScoop": ((((off) >>> 0) >>> (6)) & 3), "syllabicPulse": ((((off) >>> 0) >>> (8)) & 3), "bandBlend": bb, "blendPct": BLEND_PCT_4[bb], "sideTargetBps": SIDE_TARGET_BPS_4[ew] };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L396 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeLx12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < LX1_BASE) || (c >= LX1_LIMIT))) {
              throw new RangeError("packPatchHex expects LX1 code in [32768..36863].");
            }
            var tag = crc16Lx1(c);
            return (((("LX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, b) {
            /* @dqf:L407 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= LX1_BASE) && (w < LX1_LIMIT)) && (crc16Lx1(w) === t));
          }
          function unpackAndHealPatchHex(patchStr) {
            /* @dqf:L415 [= MESH] */
            var _ctx_unpackAndHealPatchHex = {};
            var clean = extractCleanPatchHex8(patchStr, "LX1");
            if ((clean.length !== 8)) {
              var d0 = encodeLx12(LX_PRESETS_6[0].spec);
              var dec0 = decodeLx12(d0);
              return { "ok": false, "valid": 0, "healed": false, "code": d0, "spec": dec0, "decoded": dec0, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, buf))) {
              for (var bit = 0; bit < 32; bit++) {
                var byteIdx = (((bit) >>> 0) >>> (3));
                var mask = (((1) | 0) << ((7 - (bit & 7))));
                buf[byteIdx] = (buf[byteIdx] ^ mask);
                if (unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, buf)) {
                  healedBit = bit;
                  break;
                }
                buf[byteIdx] = (buf[byteIdx] ^ mask);
              }
            }
            if ((!unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, buf))) {
              var df = encodeLx12(LX_PRESETS_6[0].spec);
              var decF = decodeLx12(df);
              return { "ok": false, "valid": 0, "healed": false, "code": df, "spec": decF, "decoded": decF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var word = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var decW = decodeLx12(word);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": word, "spec": decW, "decoded": decW, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(word) };
          }
          function getPresetById(idIn) {
            /* @dqf:L452 [= MESH] */
            var key = String((idIn || ""));
            for (var i = 0; i < LX_PRESETS_6.length; i++) {
              if ((LX_PRESETS_6[i].id === key)) {
                return LX_PRESETS_6[i];
              }
            }
            return LX_PRESETS_6[0];
          }
          function resolveAutoLx12ForGenre(genreIdIn) {
            /* @dqf:L464 [= MESH] */
            var gid = String((genreIdIn || ""));
            if ((gid === "chip_arcade")) {
              return encodeLx12(LX_PRESETS_6[5].spec);
            }
            if ((gid === "synth_outrun")) {
              return encodeLx12(LX_PRESETS_6[4].spec);
            }
            if (((gid === "modal_funk_jazz") || (gid === "chicago_blues"))) {
              return encodeLx12(LX_PRESETS_6[2].spec);
            }
            return encodeLx12(LX_PRESETS_6[0].spec);
          }
          function peelSpecimenEssence(rawDescIn) {
            /* @dqf:L480 [= MESH] */
            var s = String((rawDescIn || "")).toLowerCase();
            var isKinetic = hasAnyWordCiV3(s, ["arpeggio", "kinetic", "pluck", "chop", "trance", "future"]);
            var isGang = hasAnyWordCiV3(s, ["gang", "crowd", "chant", "power", "anthem", "nemesis"]);
            var isGospel = hasAnyWordCiV3(s, ["gospel", "ooh", "choir", "pad", "harmony", "silk"]);
            var isBreath = hasAnyWordCiV3(s, ["breath", "adlib", "soul", "dark", "wet", "ohh"]);
            var vr = (isKinetic ? 3 : (isGang ? 2 : 1));
            var vt = (isKinetic ? 3 : (isGang ? 1 : (isGospel ? 0 : (isBreath ? 2 : 3))));
            var ew = (isKinetic ? 3 : ((isGospel || isGang) ? 2 : 1));
            var bs = (hasAnyWordCiV3(s, ["wet", "swell"]) ? 3 : (isBreath ? 2 : (isKinetic ? 0 : 1)));
            var sp = (isKinetic ? 3 : (isGang ? 2 : (isGospel ? 0 : 1)));
            var bb = ((isGang || isKinetic) ? 2 : 1);
            var code = encodeLx12({ "vocalRole": vr, "vowelTimbre": vt, "ensembleWidth": ew, "breathAndScoop": bs, "syllabicPulse": sp, "bandBlend": bb });
            return { "lxCode12": code, "lxHex": packPatchHex(code), "unityPartitionBps": [5858, 2426, 1005, 711], "decoded": decodeLx12(code) };
          }
          function planBarVocalCue(lxCodeIn, barCtxIn, seedU32In) {
            /* @dqf:L498 [= MESH] */
            var cfg = (((((typeof (lxCodeIn)) === "number") && (lxCodeIn >= LX1_BASE)) && (lxCodeIn < LX1_LIMIT)) ? decodeLx12(lxCodeIn) : decodeLx12(encodeLx12((lxCodeIn || LX_PRESETS_6[0].spec))));
            var ctx = (barCtxIn || {});
            var barIdx = Math.max(0, cleanZero(Math.trunc((ctx.barIdx || 0))));
            var secKind = String((ctx.secKind || "verse1"));
            var isLoud = Boolean(ctx.loud);
            var isEntry = Boolean(ctx.isSectionEntry);
            var isEnd = Boolean(ctx.isSectionEnd);
            var pulses = Math.max(4, cleanZero(Math.trunc((ctx.pulses || 8))));
            var mix = prngPort.ops.mixU32((((((seedU32In) >>> 0) ^ ((barIdx + 1) * 2654435761))) >>> 0));
            if ((cfg.vocalRole === 0)) {
              return { "active": false, "lxCode12": cfg.code, "gainPct": 0, "pulseMask": 0, "effectiveTimbre": cfg.vowelTimbre, "gangShout": false };
            }
            var isClimaxLike = (((secKind === "climax") || (secKind === "chorus2")) || (secKind === "chorus3"));
            var isAnyChorus = ((isClimaxLike || (secKind === "chorus1")) || (isLoud && (secKind === "outro")));
            var isPreOrBridge = (((secKind === "prechorus") || (secKind === "bridge")) || (secKind === "breakdown"));
            var lvActiveInBar = Boolean(ctx.lvActiveInBar);
            var lvBreathingTail = Boolean(ctx.lvBreathingTail);
            if ((lvActiveInBar && ((secKind === "verse1") || (secKind === "verse2")))) {
              return { "active": false, "lxCode12": cfg.code, "gainPct": 0, "pulseMask": 0, "effectiveTimbre": cfg.vowelTimbre, "gangShout": false, "callResponseEcho": false };
            }
            var active = false;
            if ((cfg.vocalRole === 1)) {
              active = Boolean(((isClimaxLike || (lvBreathingTail && isAnyChorus)) || (((secKind === "outro") && isLoud) && ((barIdx & 1) === 0))));
            } else if ((cfg.vocalRole === 2)) {
              active = Boolean((isAnyChorus || ((secKind === "prechorus") && (isEnd || lvActiveInBar))));
            } else {
              active = Boolean(((isAnyChorus || isPreOrBridge) || (((barIdx + (mix & 1)) & 1) === 0)));
            }
            if ((!active)) {
              return { "active": false, "lxCode12": cfg.code, "gainPct": 0, "pulseMask": 0, "effectiveTimbre": cfg.vowelTimbre, "gangShout": false, "callResponseEcho": false };
            }
            var gangShout = Boolean(((cfg.vowelTimbre === 1) || ((((cfg.vocalRole >= 2) && isClimaxLike) && ((isEntry || ((barIdx & 1) === 0)) || lvBreathingTail)) && (cfg.syllabicPulse !== 3))));
            var effectiveTimbre = (((gangShout && (cfg.vowelTimbre === 0)) && (cfg.vocalRole >= 2)) ? 1 : cfg.vowelTimbre);
            var pulseMask = 0;
            var maxP = Math.min(16, pulses);
            var callResponseEcho = Boolean(((lvBreathingTail && isAnyChorus) && (maxP >= 4)));
            if ((callResponseEcho && (cfg.syllabicPulse !== 0))) {
              pulseMask = ((((1) | 0) << ((maxP - 2))) | (((1) | 0) << ((maxP - 1))));
            } else if ((cfg.syllabicPulse === 0)) {
              pulseMask = 1;
            } else if ((cfg.syllabicPulse === 1)) {
              pulseMask = (1 | (((1) | 0) << (Math.max(2, cleanZero(Math.trunc((maxP) / 2))))));
              if (((((((mix) >>> 0) >>> (3)) & 1) === 1) && (maxP >= 6))) {
                pulseMask = (pulseMask | (((1) | 0) << ((maxP - 2))));
              }
            } else if ((cfg.syllabicPulse === 2)) {
              pulseMask = (1 | (((1) | 0) << (Math.max(2, cleanZero(Math.trunc((maxP) / 2))))));
              if (((isEnd && (maxP >= 8)) && (((((mix) >>> 0) >>> (5)) & 1) === 1))) {
                pulseMask = (pulseMask | (((1) | 0) << ((maxP - 2))));
              }
            } else {
              for (var p = 0; p < maxP; p++) {
                if ((((p & 1) === 0) || (((((mix) >>> 0) >>> ((p & 7))) & 1) === 1))) {
                  pulseMask = (pulseMask | (((1) | 0) << (p)));
                }
              }
            }
            var secBoost = ((secKind === "climax") ? 112 : ((secKind === "chorus1") ? 90 : (isLoud ? 100 : 78)));
            var lvDuck = ((lvActiveInBar && (!callResponseEcho)) ? 84 : (callResponseEcho ? 108 : 100));
            var gainPct = clampInt(cleanZero(Math.trunc((((cfg.blendPct * secBoost) * lvDuck)) / 10000)), 10, 78);
            var echoPanSign = (callResponseEcho ? ECHO_PAN_CYCLE_4[(((barIdx % 4) + 4) % 4)] : 0);
            if (((ctx.barLoadBps !== undefined) && (cleanZero(Math.trunc(ctx.barLoadBps)) >= 4142))) {
              echoPanSign = 0;
            }
            return { "active": true, "lxCode12": cfg.code, "effectiveTimbre": ((callResponseEcho && (cfg.syllabicPulse === 0)) ? 1 : effectiveTimbre), "ensembleWidth": (callResponseEcho ? Math.max(2, cfg.ensembleWidth) : cfg.ensembleWidth), "breathAndScoop": cfg.breathAndScoop, "syllabicPulse": ((callResponseEcho && (cfg.syllabicPulse === 0)) ? 2 : cfg.syllabicPulse), "gangShout": gangShout, "callResponseEcho": callResponseEcho, "panSign": echoPanSign, "pulseMask": ((callResponseEcho && (cfg.syllabicPulse === 0)) ? ((((1) | 0) << ((maxP - 2))) | (((1) | 0) << ((maxP - 1)))) : pulseMask), "pulses": maxP, "gainPct": gainPct, "onsetScatterIdx": ((((mix) >>> 0) >>> (8)) & 7) };
          }
          function renderVocalCueInt24(freqTenthsArr, durationMsIn, lxCodeIn, barCueIn, gainBpsIn, seedU32In) {
            /* @dqf:L582 [= MESH] */
            var coreOps = corePort.ops;
            var cfg = (((((typeof (lxCodeIn)) === "number") && (lxCodeIn >= LX1_BASE)) && (lxCodeIn < LX1_LIMIT)) ? decodeLx12(lxCodeIn) : decodeLx12(encodeLx12((lxCodeIn || LX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 600), 60, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if (((nIn === 0) || (cfg.vocalRole === 0))) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var cue = (barCueIn || null);
            var vt = ((cue && (cue.effectiveTimbre !== undefined)) ? clampInt(cue.effectiveTimbre, 0, 3) : cfg.vowelTimbre);
            var ew = ((cue && (cue.ensembleWidth !== undefined)) ? clampInt(cue.ensembleWidth, 0, 3) : cfg.ensembleWidth);
            var bs = ((cue && (cue.breathAndScoop !== undefined)) ? clampInt(cue.breathAndScoop, 0, 3) : cfg.breathAndScoop);
            var sp = ((cue && (cue.syllabicPulse !== undefined)) ? clampInt(cue.syllabicPulse, 0, 3) : cfg.syllabicPulse);
            var isGang = Boolean(((cue && cue.gangShout) || (vt === 1)));
            var gainBps = clampInt((gainBpsIn || 7600), 800, 9800);
            var timbreMicro = LX_TIMBRE_MICRO_4[vt];
            var vStart = ((cue && (cue.vowelStart !== undefined)) ? clampInt(cue.vowelStart, 0, 5) : (timbreMicro & 7));
            var vEnd = ((cue && (cue.vowelEnd !== undefined)) ? clampInt(cue.vowelEnd, 0, 5) : ((((timbreMicro) >>> 0) >>> (3)) & 7));
            var pressedQ10 = (((((timbreMicro) >>> 0) >>> (6)) & 255) * 8);
            var singerRingQ10 = (((((timbreMicro) >>> 0) >>> (14)) & 255) * 8);
            var airGainQ10 = (((((timbreMicro) >>> 0) >>> (22)) & 127) * 4);
            var breathMicro = LX_BREATH_MICRO_4[bs];
            var breathQ10 = ((breathMicro & 127) * 4);
            var scoopMagCents = ((((breathMicro) >>> 0) >>> (7)) & 63);
            var tremorCents = ((((breathMicro) >>> 0) >>> (13)) & 31);
            var baseAtkMs = ((((breathMicro) >>> 0) >>> (18)) & 255);
            var widthMicro = LX_WIDTH_MICRO_4[ew];
            var sideGainQ10 = (widthMicro & 1023);
            var haasTap = ((((widthMicro) >>> 0) >>> (10)) & 63);
            var detCents = ((((widthMicro) >>> 0) >>> (16)) & 31);
            var voiceFreqs = [];
            for (var vi = 0; vi < nIn; vi++) {
              var fT = Math.max(400, cleanZero(Math.trunc((freqTenthsArr[vi] || 2200))));
              var _wbCap_2 = 1048576, _wbCnt_2 = 0;
              while ((fT < 1750)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.vocal_harmonics: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                fT = (fT * 2);
              }
              var _wbCap_3 = 1048576, _wbCnt_3 = 0;
              while ((fT > 7200)) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.vocal_harmonics: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              voiceFreqs.push(clampIntV3(fT, 400, 14000));
            }
            if ((isGang && (voiceFreqs.length < 3))) {
              var octFt = (voiceFreqs[0] * 2);
              if ((octFt <= 7200)) {
                voiceFreqs.push(octFt);
              }
            }
            var nV = voiceFreqs.length;
            var onsetDelay = new Int32Array(nV);
            var voiceBuses = new Array(nV);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ (((cfg.code * 40503)) >>> 0))) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            var atkMsEff = ((sp === 3) ? 5 : (isGang ? 24 : baseAtkMs));
            var atkSamples = Math.max(64, cleanZero(Math.trunc(((SAMPLE_RATE * atkMsEff)) / 1000)));
            for (var k = 0; k < nV; k++) {
              rng = prngPort.stepFwd(rng);
              var mixK = prngPort.ops.mixU32(rng);
              var delaySmp = (isGang ? ((k * 320) + ((((mixK) >>> 0) >>> (9)) & 127)) : 0);
              onsetDelay[k] = delaySmp;
              var remLen = Math.max(128, (nSamples - delaySmp));
              var detSign = (((k & 1) === 1) ? 1 : (-1));
              var effDet = ((k === 0) ? 0 : (detSign * detCents));
              var vFreqT = clampIntV3(cleanZero(Math.trunc(((voiceFreqs[k] * (1731 + effDet))) / 1731)), 400, 14000);
              var vSalt = (((rng ^ ((k + 1) * 7919))) >>> 0);
              if ((vSalt === 0)) {
                vSalt = 2654435769;
              }
              var gBusV = glottisPort.encode({ "frameTag": "BASE_GLOTTIS_CMD", "freqTenths": vFreqT, "nSamples": remLen, "sampleRate": SAMPLE_RATE, "scoopCents": cleanZero((-scoopMagCents)), "tremorDepthCents": tremorCents, "pressedQ10": pressedQ10, "breathGainQ10": breathQ10, "attackSamples": atkSamples, "gainQ10": 1024, "saltU32": vSalt });
              voiceBuses[k] = tractPort.encode({ "frameTag": "VOCAL_TRACT_CMD", "glottalBus": gBusV, "freqTenths": vFreqT, "nSamples": remLen, "sampleRate": SAMPLE_RATE, "vowelStart": vStart, "vowelEnd": vEnd, "morphStartBps": 2600, "morphEndBps": 7400, "singerRingQ10": singerRingQ10, "scoopCents": cleanZero((-scoopMagCents)), "tremorDepthCents": tremorCents, "breathGainQ10": breathQ10, "gainQ10": 1024 });
            }
            var pulses = ((cue && cue.pulses) ? clampInt(cue.pulses, 1, 16) : ((sp === 3) ? 8 : ((sp >= 1) ? 4 : 1)));
            var pulseMask = ((cue && cue.pulseMask) ? cue.pulseMask : ((sp === 0) ? 1 : 65535));
            var pulseSamples = (((cue && cue.pulseMs) && (cue.pulseMs > 0)) ? Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * cleanZero(Math.trunc(cue.pulseMs)))) / 1000))) : Math.max(256, truncDivV3(nSamples, pulses)));
            var tailFade = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * 26)) / 1000)));
            var tauPluck = ((sp === 3) ? Math.max(900, cleanZero(Math.trunc(((pulseSamples * 42)) / 100))) : Math.max(2400, cleanZero(Math.trunc(((pulseSamples * 85)) / 100))));
            var tauBreath = ((bs === 2) ? 1350 : 920);
            var env20 = ((sp === 0) ? 1048576 : 0);
            var breathEnv20 = ((bs === 2) ? 1048576 : ((bs === 1) ? 620000 : ((bs === 3) ? 480000 : 0)));
            var airSt6 = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var dcLp2 = [0, 0];
            var remChoir5 = [0, 0, 0, 0, 0];
            var haasLen = 32;
            var haasRing = new Int32Array(haasLen);
            var haasPtr = 0;
            var normDiv = (1024 + ((nV - 1) * 620));
            var curSlot = (-1);
            var slotAge = 0;
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var slot = ((sp === 0) ? 0 : Math.min((pulses - 1), truncDivV3(i, pulseSamples)));
              if ((slot !== curSlot)) {
                curSlot = slot;
                slotAge = 0;
                if ((((((pulseMask) >>> 0) >>> (slot)) & 1) === 1)) {
                  env20 = 1048576;
                  if (((bs >= 1) && (sp >= 1))) {
                    breathEnv20 = ((bs === 2) ? 960000 : 480000);
                  }
                }
              } else {
                slotAge += 1;
              }
              if ((sp === 3)) {
                env20 = coreOps.stepEnvQ20(env20, tauPluck);
              } else if ((sp >= 1)) {
                if ((((((pulseMask) >>> 0) >>> (curSlot)) & 1) === 0)) {
                  env20 = coreOps.stepEnvQ20(env20, 960);
                } else if ((slotAge > cleanZero(Math.trunc(((pulseSamples * 74)) / 100)))) {
                  env20 = coreOps.stepEnvQ20(env20, 1200);
                }
              }
              var slotAtk10 = ((slotAge < atkSamples) ? truncDivV3((slotAge * 1024), atkSamples) : 1024);
              var envQ10 = ((sp === 0) ? 1024 : (((((((env20) >>> 0) >>> (10)) * slotAtk10)) | 0) >> (10)));
              var sumL24 = 0;
              var sumR24 = 0;
              for (var v = 0; v < nV; v++) {
                if ((i < onsetDelay[v])) {
                  continue;
                }
                var vIdxLocal = (i - onsetDelay[v]);
                var vBus = voiceBuses[v];
                if ((vIdxLocal >= vBus.railA.length)) {
                  continue;
                }
                var vMid = vBus.railA[vIdxLocal];
                var vSide = cleanZero(Math.trunc(((vBus.railB[vIdxLocal] * sideGainQ10)) / 1024));
                var panDir = ((v === 0) ? 0 : (((v & 1) === 1) ? 1 : (-1)));
                var panSpread = cleanZero(Math.trunc(((vMid * (panDir * sideGainQ10))) / 3072));
                sumL24 += ((vMid + vSide) + panSpread);
                sumR24 += ((vMid - vSide) - panSpread);
              }
              var vowL24 = truncDivV3((sumL24 * 1024), normDiv);
              var vowR24 = truncDivV3((sumR24 * 1024), normDiv);
              if (((breathEnv20 > 2048) && (i > 0))) {
                rng = prngPort.stepFwd(rng);
                var bMix = prngPort.ops.mixU32(rng);
                var noise24 = (((bMix & 4095) - 2048) * 512);
                stepSvfChamberLxInto(noise24, airSt6, svfBlk8, 360, 420);
                var airRamp10 = ((i < 64) ? cleanZero(Math.trunc(((i * 1024)) / 64)) : 1024);
                var airAmp10 = (((((((breathEnv20) >>> 0) >>> (10)) * airRamp10)) | 0) >> (10));
                var airL24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((airSt6[0] * airAmp10)) / 1024)) * airGainQ10)) / 1024));
                var airR24 = ((ew >= 2) ? cleanZero((-airL24)) : airL24);
                vowL24 += airL24;
                vowR24 += airR24;
                breathEnv20 = coreOps.stepEnvQ20(breathEnv20, tauBreath);
              }
              if ((haasTap > 0)) {
                haasRing[haasPtr] = vowR24;
                var tapIdx = (((haasPtr - haasTap) + haasLen) & (haasLen - 1));
                var delayedR = haasRing[tapIdx];
                haasPtr = ((haasPtr + 1) & (haasLen - 1));
                if ((ew === 3)) {
                  vowR24 = delayedR;
                } else {
                  var haasDiff = (delayedR - vowR24);
                  vowR24 = (vowR24 + phiCarryDivLxInto((haasDiff * 604), 1024, remChoir5, 2));
                }
              }
              var dcOutL = stepS89PoleLxInto(vowL24, dcLp2, remChoir5, 0, 6);
              var dcOutR = stepS89PoleLxInto(vowR24, dcLp2, remChoir5, 1, 6);
              var satL24 = (isGang ? truncDivV3((dcOutL * 5400000), (3600000 + Math.abs(dcOutL))) : dcOutL);
              var satR24 = (isGang ? truncDivV3((dcOutR * 5400000), (3600000 + Math.abs(dcOutR))) : dcOutR);
              var shapedL24 = cleanZero(Math.trunc(((satL24 * envQ10)) / 1024));
              var shapedR24 = cleanZero(Math.trunc(((satR24 * envQ10)) / 1024));
              var endEnv10 = (((nSamples - i) < tailFade) ? truncDivV3(((nSamples - i) * 1024), tailFade) : 1024);
              var cuePanSign = ((cue && (cue.panSign !== undefined)) ? cleanZero(Math.trunc(cue.panSign)) : 0);
              var panLQ10 = ((cuePanSign > 0) ? 640 : 1024);
              var panRQ10 = ((cuePanSign < 0) ? 640 : 1024);
              var rawL24 = phiCarryDivLxInto((cleanZero(Math.trunc(((shapedL24 * endEnv10)) / 1024)) * gainBps), 10000, remChoir5, 3);
              var rawR24 = phiCarryDivLxInto((cleanZero(Math.trunc(((shapedR24 * endEnv10)) / 1024)) * gainBps), 10000, remChoir5, 4);
              var outL = clampInt(cleanZero(Math.trunc(((rawL24 * panLQ10)) / 1024)), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(cleanZero(Math.trunc(((rawR24 * panRQ10)) / 1024)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            pcmL[0] = 0;
            pcmR[0] = 0;
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function decodeLx12OrHex(codeOrHex) {
            /* @dqf:L818 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeLx12(codeOrHex);
          }
          function verifyCompiledBrick() {
            var dChamber_svfChamber = chamber_svfChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_svfChamber = chamber_svfChamber.stepBusRev(dChamber_svfChamber);
            if (!DQF.deepEq(bChamber_svfChamber, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_svfChamber = false;
            try { chamber_svfChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_svfChamber = ef instanceof RangeError; }
            if (!threwFuse_svfChamber || chamber_svfChamber.inspectBus().tripped !== 1) return false;
            for (var c = LX1_BASE; c < LX1_LIMIT; c++) {
              var dec = decodeLx12(c);
              if (!((!((dec.code !== c) || (encodeLx12(dec) !== c))))) return false;
            }
            var refCode = encodeLx12(LX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("LX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = unpackAndHealPatchHex(badHex);
              if (!((!(((((!healed.ok) || (!healed.healed)) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var peeled = peelSpecimenEssence("SentinelSinger PackVendor ring_the_alarm dont_fade_away gang power gospel ooh harmony");
            var ser = JSON.stringify(peeled);
            if (!((!hasAnySubCiV3(ser, ["sentinelsinger", "packvendor", "ring_the_alarm", "dont_fade_away"])))) return false;
            if (!((!((((peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1]) + peeled.unityPartitionBps[2]) + peeled.unityPartitionBps[3]) !== 10000)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((!(prngPort.stepRev(s1) !== s0)))) return false;
            var gangCode = encodeLx12(LX_PRESETS_6[1].spec);
            var kinCode = encodeLx12(LX_PRESETS_6[4].spec);
            var cueA = planBarVocalCue(kinCode, { "barIdx": 2, "secKind": "chorus2", "loud": true, "pulses": 8 }, s0);
            var diverged = false;
            var cur = s0;
            for (var w = 0; w < 8; w++) {
              cur = prngPort.stepFwd(cur);
              var cueB = planBarVocalCue(kinCode, { "barIdx": 2, "secKind": "chorus2", "loud": true, "pulses": 8 }, cur);
              if (((cueB.pulseMask !== cueA.pulseMask) || (cueB.onsetScatterIdx !== cueA.onsetScatterIdx))) {
                diverged = true;
              }
            }
            var pcmO = renderVocalCueInt24([2200, 2750, 3300], 240, refCode, null, 7600, s0);
            var pcmG = renderVocalCueInt24([2200, 3300], 240, gangCode, null, 7600, s1);
            if (!((!(((!pcmO) || (pcmO.peak <= 50000)) || (pcmO.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmG) || (pcmG.peak <= 50000)) || (pcmG.peak > INT24_MAX))))) return false;
            if (!((((pcmO.pcmL[0] === 0) && (pcmO.pcmR[0] === 0)) && ((pcmG.pcmL[0] === 0) && (pcmG.pcmR[0] === 0))))) return false;
            var pcmBelt = renderVocalCueInt24([2200], 240, kinCode, { "effectiveTimbre": 3, "ensembleWidth": 0, "breathAndScoop": 0, "syllabicPulse": 0 }, 7600, s0);
            var nBelt = pcmBelt.pcmL.length;
            var earlyHfLx = measureWindowHfSlopeLx(pcmBelt.pcmL, 240, cleanZero(Math.trunc((nBelt) / 4)));
            var lateHfLx = measureWindowHfSlopeLx(pcmBelt.pcmL, cleanZero(Math.trunc(((nBelt * 3)) / 4)), nBelt);
            if (!(((pcmBelt.pcmL[0] === 0) && (pcmBelt.pcmR[0] === 0)))) return false;
            if (!(((earlyHfLx > 200) && (lateHfLx >= (earlyHfLx + 180))))) return false;
            var revStLx = [0, 0, 0, 0, 0, 0];
            var revBlkLx = new Int32Array(8);
            var hpHistLx = new Int32Array(32);
            var xHistLx = new Int32Array(32);
            var poleLpLx = [0];
            var poleRemLx = [0];
            var poleEHistLx = new Int32Array(32);
            for (var rli = 0; rli < 32; rli++) {
              var xSampleLx = (((rli * 3917) - 52000) * 17);
              xHistLx[rli] = xSampleLx;
              stepSvfChamberLxInto(xSampleLx, revStLx, revBlkLx, 360, 420);
              hpHistLx[rli] = revStLx[5];
              poleEHistLx[rli] = stepS89PoleLxInto(xSampleLx, poleLpLx, poleRemLx, 0, 6);
            }
            for (var rlj = 31; rlj >= 0; rlj--) {
              var xRecLx = stepSvfChamberLxRevInto(hpHistLx[rlj], revStLx, revBlkLx, 360, 420);
              var xPoleRecLx = stepS89PoleLxRevInto(poleEHistLx[rlj], poleLpLx, poleRemLx, 0, 6);
              if (!(((xRecLx === xHistLx[rlj]) && (xPoleRecLx === xHistLx[rlj])))) return false;
            }
            if (!((((((revStLx[0] === 0) && (revStLx[1] === 0)) && (revStLx[2] === 0)) && (poleLpLx[0] === 0)) && (poleRemLx[0] === 0)))) return false;
            if (!((diverged && (CEIL_SQ53 === 94906265)))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_svfChamber,
            stepBusRev: pubStepBusRev_svfChamber,
            stepBlockFwd: pubStepBlockFwd_svfChamber,
            stepBlockRev: pubStepBlockRev_svfChamber,
            inspectBus: pubInspectBus_svfChamber,
            LX1_BASE: LX1_BASE,
            LX1_SPAN: LX1_SPAN,
            BLEND_PCT_4: BLEND_PCT_4,
            SIDE_TARGET_BPS_4: SIDE_TARGET_BPS_4,
            LX_PRESETS_6: LX_PRESETS_6,
            encodeLx12: encodeLx12,
            decodeLx12: decodeLx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            resolveAutoLx12ForGenre: resolveAutoLx12ForGenre,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarVocalCue: planBarVocalCue,
            renderVocalCueInt24: renderVocalCueInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeLx12,
            decode: decodeLx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_vocal_harmonics);
    })();

    return DQF;
  }

  install_music_vocal_harmonics._dqfInstallId = "install_music_vocal_harmonics";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_vocal_harmonics);
  }
  if (root && root.DQF) {
    root.DQF.install_music_vocal_harmonics = install_music_vocal_harmonics;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_vocal_harmonics: install_music_vocal_harmonics };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
