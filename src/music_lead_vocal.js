/* @dqf-generated-from src/dqf/music_lead_vocal.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_lead_vocal.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_lead_vocal.cart.dqf
 * Bricks (1): dqf.lead_vocal
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_lead_vocal(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0092646:CA75:004:14373";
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
        id: "dqf.lead_vocal",
        kind: "codec",
        requires: ["dqf.prng_weyl", "dqf.music_core", "dqf.osc_rotor", "dqf.base_glottis", "dqf.vocal_tract_l2", "dqf.harmony_solo"],
        legacyAlias: "leadVocal",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit LV1 Lead Vocal Synth Brick (69632..73727): drives Channel 7 syllable phrasing from Tab 3 Rosetta 15-opcode Noun/Verb streams or WX1 hooks through dqf.base_glottis (0-click closed-phase airflow) -> dqf.vocal_tract_l2 (4-formant remainder-carried tube + spherical-baffle lip radiation + Singer's Ring) and [S89] 3-shear SVF Talkbox/consonant/pocket-carve chambers (1100..2900 Hz) with zero static wavetables.",
          in: "12-bit LV1 spec {leadRole, vocalCharacter, prosodySource, articulation, breathPhrasing, mixPresence} or {plan, lvCode12, occupancyGrid}",
          out: "11-char LV1 Chiral16 patch hex (32/32 1-bit heal), Channel 7 syllable events + breathing bar masks, and 48 kHz signed int24 stereo vocal PCM",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S19", "S20", "S27", "S36", "S38", "S89"],
          title: "12-Bit Rosetta Prosody Lead Vocal, Talkbox & 2-Bar Breathing Cartridge (LV1)",
          patch: {"prefix": "LV1", "base": 69632, "span": 4096, "fields": [["leadRole", 2], ["vocalCharacter", 2], ["prosodySource", 2], ["articulation", 2], ["breathPhrasing", 2], ["mixPresence", 2]]},
          guards: ["Default leadRole=0 (Off) on pure instrumental band datum (CLASS-24), echo code: w in decodeLv12 (CLASS-17), and heal 32/32 MSB-first 1-bit flips.", "Drive prosody strictly from integer 15-opcode tokens and Z[sqrt(2)] ratios with zero raw lyric strings or artist names (ESSENCE-01).", "Route synthesis strictly through dqf.base_glottis -> dqf.vocal_tract_l2 (CLASS-50 lip radiation) and [S89] s27_svf_chamber with zero static wavetable LUTs, zero double-clipping (CLASS-31), and 0 un-carried IIR poles."]
        },
        uiSpec: {"socketKind": "music_shaper", "controls": [{"key": "leadRole", "label": "LV1 Lead Vocal Role", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: Off (Pure Band Default)", "1: Chorus Lead Hook", "2: Verse + Chorus Singer", "3: Full Prosody Showcase"]}, {"key": "vocalCharacter", "label": "Voice / Tube Timbre", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: Warm Alt-Rock Chest", "1: Gritty Arena Belt", "2: Rock Talkbox Tube", "3: Ethereal Dream Breath"]}, {"key": "prosodySource", "label": "Prosody Driver", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: Auto (Rosetta -> WX1)", "1: Rosetta 15-Op Noun/Verb", "2: WX1 Winning Hook", "3: Pentatonic Syncopation"]}, {"key": "articulation", "label": "Consonants & Scoop", "bits": 2, "min": 0, "max": 3, "def": 1, "options": ["0: Smooth Legato Vowels", "1: Plosive/Nasal + 5Hz Vib", "2: -35c Scoop + Consonants", "3: Staccato Syllables"]}, {"key": "breathPhrasing", "label": "Breathing Cadence", "bits": 2, "min": 0, "max": 3, "def": 0, "options": ["0: 2-Bar Phrase + 2p Breath", "1: 4-Bar Anthem Arch", "2: Half-Bar Call/Response", "3: Belted Climax Hold"]}, {"key": "mixPresence", "label": "Ch 7 Presence & Carve", "bits": 2, "min": 0, "max": 3, "def": 1, "options": ["0: Tucked Blend (76%)", "1: Balanced Pocket (96%)", "2: Forward Lead (114%)", "3: Spotlight + Carve (130%)"]}]},
        datum: function () { return {"leadRole": 0, "vocalCharacter": 0, "prosodySource": 0, "articulation": 1, "breathPhrasing": 0, "mixPresence": 1}; },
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
              throw new RangeError("dqf.lead_vocal.svfChamber.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.lead_vocal.svfChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.lead_vocal.svfChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
              latchTailFuseFwd_svfChamber(ch, 1);
              throw new RangeError("dqf.lead_vocal.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
              latchTailFuseFwd_svfChamber(ch, 2);
              throw new RangeError("dqf.lead_vocal.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
              latchTailFuseFwd_svfChamber(ch, 3);
              throw new RangeError("dqf.lead_vocal.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_FWD).");
            }
            return [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]];
          }
      
          function stepBusRev_svfChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.lead_vocal.svfChamber.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.lead_vocal.svfChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.lead_vocal.svfChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[24 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
              latchHeadFuseRev_svfChamber(ch, 2);
              throw new RangeError("dqf.lead_vocal.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_REV).");
            }
            if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
              latchHeadFuseRev_svfChamber(ch, 1);
              throw new RangeError("dqf.lead_vocal.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_REV).");
            }
            if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
              latchHeadFuseRev_svfChamber(ch, 0);
              throw new RangeError("dqf.lead_vocal.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_svfChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.lead_vocal.svfChamber.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.lead_vocal.svfChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.lead_vocal.svfChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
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
              throw new RangeError("dqf.lead_vocal.svfChamber.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.lead_vocal.svfChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.lead_vocal.svfChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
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
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.lead_vocal.svfChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.lead_vocal.svfChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
                latchTailFuseFwd_svfChamber(ch, 2);
                throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
                latchTailFuseFwd_svfChamber(ch, 3);
                throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[24 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_svfChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.lead_vocal.svfChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.lead_vocal.svfChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[24 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
                latchHeadFuseRev_svfChamber(ch, 1);
                throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
                latchHeadFuseRev_svfChamber(ch, 0);
                throw new RangeError("dqf.lead_vocal.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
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
          var oscPort = ports["dqf.osc_rotor"];
          var glottisPort = ports["dqf.base_glottis"];
          var tractPort = ports["dqf.vocal_tract_l2"];
          var hxPort = ports["dqf.harmony_solo"];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var LV1_BASE = 69632;
          var LV1_SPAN = 4096;
          var LV1_LIMIT = 73728;
          var LV1_WIRE_TAG = 8192;
          var PRESENCE_PCT_4 = [76, 96, 114, 130];
          var LV_VOWEL_MICRO_6 = [4875008, 5210689, 3367250, 8872547, 4694388, 3048133];
          var LV_CHORUS_VOWEL_3 = [0, 2, 5];
          var LV_CHAR_MICRO_4 = [153129552, 658184051, 1177619327, 320354864];
          var LV_TESS_MICRO_4 = [95029050, 108136600, 95029050, 95029050];
          var LV_PROSODY_MICRO_4 = [4266082, 24319328, 23360864, 33558092];
          var LV_PRESETS_6 = [{"id": "pure_instrumental_off", "title": "Off \u2014 Pure Instrumental Guitar Band (Default)", "spec": {"leadRole": 0, "vocalCharacter": 0, "prosodySource": 0, "articulation": 1, "breathPhrasing": 0, "mixPresence": 1}}, {"id": "alt_rock_rosetta_singer", "title": "Warm Alt-Rock Lead Singer (Verse + Chorus Prosody, 2-Bar Breathing & Guitar Carve)", "spec": {"leadRole": 2, "vocalCharacter": 0, "prosodySource": 0, "articulation": 1, "breathPhrasing": 0, "mixPresence": 1}}, {"id": "arena_belted_chorus_lead", "title": "Belted Arena Rock Chorus Lead (+2950 Hz Singer's Cut, -35c Scoop & LX1 Echoes)", "spec": {"leadRole": 1, "vocalCharacter": 1, "prosodySource": 2, "articulation": 2, "breathPhrasing": 0, "mixPresence": 2}}, {"id": "rock_talkbox_tube_hook", "title": "Rock Talkbox Mouth-Tube Lead (Articulated Vowel Formant Tube Driver)", "spec": {"leadRole": 2, "vocalCharacter": 2, "prosodySource": 0, "articulation": 1, "breathPhrasing": 2, "mixPresence": 2}}, {"id": "dream_ethereal_duet", "title": "Ethereal Dream-Rock Breath Vocal (Aspirated Glottal Vowel Glides)", "spec": {"leadRole": 2, "vocalCharacter": 3, "prosodySource": 0, "articulation": 0, "breathPhrasing": 1, "mixPresence": 1}}, {"id": "staccato_prosody_showcase", "title": "Rosetta 15-Op Syllable Prosody & Call-and-Response Showcase", "spec": {"leadRole": 3, "vocalCharacter": 1, "prosodySource": 1, "articulation": 3, "breathPhrasing": 2, "mixPresence": 3}}];
          function clampInt(v, lo, hi) {
            /* @dqf:L150 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function gcdInt(aIn, bIn) {
            /* @dqf:L157 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc((aIn || 1))));
            var b = Math.abs(cleanZero(Math.trunc((bIn || 1))));
            if ((a === 0)) {
              return (b || 1);
            }
            if ((b === 0)) {
              return (a || 1);
            }
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return (a || 1);
          }
          function foldOctaveRatioLocal(numIn, denIn) {
            /* @dqf:L176 [= MESH] */
            var n = Math.max(1, Math.abs(cleanZero(Math.trunc((numIn || 1)))));
            var d = Math.max(1, Math.abs(cleanZero(Math.trunc((denIn || 1)))));
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while (((n < d) && (n < 268435456))) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              n = (n * 2);
            }
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while (((n >= (2 * d)) && (d < 268435456))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              d = (d * 2);
            }
            var g = gcdInt(n, d);
            return [Math.max(1, truncDivV3(n, g)), Math.max(1, truncDivV3(d, g))];
          }
          function phiCarryDivLvInto(numIn, denIn, remArr, slot) {
            /* @dqf:L191 [= MESH] */
            var den = Math.max(1, cleanZero(Math.trunc((denIn || 1))));
            var acc = (cleanZero(Math.trunc((numIn || 0))) + remArr[slot]);
            var q = truncDivV3(acc, den);
            remArr[slot] = cleanZero((acc - (q * den)));
            return cleanZero(q);
          }
          function stepS89PoleLvInto(xIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L201 [+ TORQUE] */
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
          function stepS89PoleLvRevInto(eIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L218 [+ TORQUE] */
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
          function stepSvfChamberLvInto(xIn, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L235 [+ TORQUE] */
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
          function stepSvfChamberLvRevInto(hpOut, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L258 [+ TORQUE] */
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
          function measureWindowHfSlopeLv(buf, startIdxIn, endIdxIn) {
            /* @dqf:L280 [= MESH] */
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
          function crc16Lv1(word16) {
            /* @dqf:L300 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 52891) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L315 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8UpperLv(s) {
            /* @dqf:L322 [= MESH] */
            if (((!s) || (s.length !== 8))) {
              return false;
            }
            for (var i = 0; i < 8; i++) {
              var cc = s.charCodeAt(i);
              if ((!(((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))))) {
                return false;
              }
            }
            return true;
          }
          function hasBannedTokenLv(txt, list) {
            /* @dqf:L337 [= MESH] */
            var low = String((txt || "")).toLowerCase();
            for (var i = 0; i < list.length; i++) {
              if ((low.indexOf(list[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function decodeLv12OrHex(codeOrHex) {
            /* @dqf:L349 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackPatchHex(codeOrHex).spec;
            }
            return decodeLv12(codeOrHex);
          }
          function normalizeSpec(specIn) {
            /* @dqf:L358 [= MESH] */
            var s = (specIn || {});
            return { "leadRole": clampInt(((s.leadRole === undefined) ? 0 : s.leadRole), 0, 3), "vocalCharacter": clampInt(((s.vocalCharacter === undefined) ? 0 : s.vocalCharacter), 0, 3), "prosodySource": clampInt(((s.prosodySource === undefined) ? 0 : s.prosodySource), 0, 3), "articulation": clampInt(((s.articulation === undefined) ? 1 : s.articulation), 0, 3), "breathPhrasing": clampInt(((s.breathPhrasing === undefined) ? 0 : s.breathPhrasing), 0, 3), "mixPresence": clampInt(((s.mixPresence === undefined) ? 1 : s.mixPresence), 0, 3) };
          }
          function encodeLv12(specIn) {
            /* @dqf:L372 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = cleanZero(Math.trunc(specIn));
              if (((cNum < LV1_BASE) || (cNum >= LV1_LIMIT))) {
                throw new RangeError((("dqf.lead_vocal: out-of-keyway LV1 code " + specIn) + " (expected 69632..73727)"));
              }
              return cNum;
            }
            var s = normalizeSpec(specIn);
            var idx12 = (((((((s.leadRole & 3) | ((((s.vocalCharacter & 3)) | 0) << (2))) | ((((s.prosodySource & 3)) | 0) << (4))) | ((((s.articulation & 3)) | 0) << (6))) | ((((s.breathPhrasing & 3)) | 0) << (8))) | ((((s.mixPresence & 3)) | 0) << (10))) & 4095);
            return (LV1_BASE + idx12);
          }
          function decodeLv12(codeIn) {
            /* @dqf:L387 [= MESH] */
            var raw = cleanZero(Math.trunc(((codeIn === undefined) ? (LV1_BASE + 1088) : codeIn)));
            if (((codeIn !== undefined) && (((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn))) || (raw < LV1_BASE)) || (raw >= LV1_LIMIT)))) {
              throw new RangeError((("dqf.lead_vocal: out-of-keyway LV1 code " + codeIn) + " (expected 69632..73727)"));
            }
            var idx12 = (raw - LV1_BASE);
            var w = (LV1_BASE + idx12);
            var leadRole = (idx12 & 3);
            var vocalCharacter = ((((idx12) >>> 0) >>> (2)) & 3);
            var prosodySource = ((((idx12) >>> 0) >>> (4)) & 3);
            var articulation = ((((idx12) >>> 0) >>> (6)) & 3);
            var breathPhrasing = ((((idx12) >>> 0) >>> (8)) & 3);
            var mixPresence = ((((idx12) >>> 0) >>> (10)) & 3);
            return { "code": w, "leadRole": leadRole, "vocalCharacter": vocalCharacter, "prosodySource": prosodySource, "articulation": articulation, "breathPhrasing": breathPhrasing, "mixPresence": mixPresence, "presencePct": PRESENCE_PCT_4[mixPresence], "carveQ10": ((mixPresence === 3) ? 768 : 812) };
          }
          function packPatchHex(specOrCode) {
            /* @dqf:L415 [= MESH] */
            var code = (((typeof (specOrCode)) === "number") ? encodeLv12(specOrCode) : encodeLv12((specOrCode || {})));
            var idx12 = ((code - LV1_BASE) & 4095);
            var word16 = (LV1_WIRE_TAG | idx12);
            var tag16 = crc16Lv1(word16);
            return (((("LV1" + byteToHex2(((((word16) >>> 0) >>> (8)) & 255))) + byteToHex2((word16 & 255))) + byteToHex2(((((tag16) >>> 0) >>> (8)) & 255))) + byteToHex2((tag16 & 255)));
          }
          function unpackPatchHex(patchStr) {
            /* @dqf:L425 [= MESH] */
            var s = String((patchStr || "")).trim().toUpperCase();
            if ((((s.length !== 11) || (s.slice(0, 3) !== "LV1")) || (!isHex8UpperLv(s.slice(3))))) {
              return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": encodeLv12({}), "spec": normalizeSpec({}) };
            }
            var buf = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              buf[bi] = (parseInt(s.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            var w0 = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var c0 = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
            if ((((w0 & 61440) === LV1_WIRE_TAG) && (crc16Lv1(w0) === c0))) {
              var exactCode = (LV1_BASE + (w0 & 4095));
              return { "valid": 1, "healed": 0, "flippedBit": (-1), "distance": 0, "code": exactCode, "spec": decodeLv12(exactCode) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = (((bit) >>> 0) >>> (3));
              var mask = (((1) | 0) << ((7 - (bit & 7))));
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              var candW = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
              var candC = (((((buf[2]) | 0) << (8)) | buf[3]) & 65535);
              buf[byteIdx] = (buf[byteIdx] ^ mask);
              if ((((candW & 61440) === LV1_WIRE_TAG) && (crc16Lv1(candW) === candC))) {
                var healedCode = (LV1_BASE + (candW & 4095));
                return { "valid": 1, "healed": 1, "flippedBit": bit, "distance": 1, "code": healedCode, "spec": decodeLv12(healedCode) };
              }
            }
            return { "valid": 0, "healed": 0, "flippedBit": (-1), "distance": (-1), "code": encodeLv12({}), "spec": normalizeSpec({}) };
          }
          function unpackAndHealPatchHex(rawStr) {
            /* @dqf:L457 [= MESH] */
            var r = unpackPatchHex(rawStr);
            var isOk = Boolean((r && r.valid));
            return { "ok": isOk, "valid": (isOk ? 1 : 0), "healed": Boolean((isOk && r.healed)), "code": r.code, "spec": r.spec, "decoded": r.spec, "healedBit": ((isOk && r.healed) ? r.flippedBit : (-1)), "flippedBit": ((isOk && r.healed) ? r.flippedBit : (-1)), "hex": packPatchHex(r.code) };
          }
          function getPresetById(presetId) {
            /* @dqf:L475 [= MESH] */
            var want = String((presetId || "")).trim().toLowerCase();
            for (var i = 0; i < LV_PRESETS_6.length; i++) {
              if ((LV_PRESETS_6[i].id === want)) {
                return LV_PRESETS_6[i];
              }
            }
            return LV_PRESETS_6[0];
          }
          function circDistTenths(cA, cB) {
            /* @dqf:L487 [= MESH] */
            var diff = (Math.abs((cleanZero(Math.trunc((cA || 0))) - cleanZero(Math.trunc((cB || 0))))) % 12000);
            return ((diff > 6000) ? (12000 - diff) : diff);
          }
          function pickVocalChordSafeRatio(candRatio, chordStage, chordCents, stepChoice) {
            /* @dqf:L494 [= MESH] */
            var ch = (chordStage || { "rootNum": 1, "rootDen": 1, "minor": false });
            var rN = Math.max(1, cleanZero(Math.trunc((ch.rootNum || 1))));
            var rD = Math.max(1, cleanZero(Math.trunc((ch.rootDen || 1))));
            if ((Array.isArray(candRatio) && (candRatio.length >= 2))) {
              var foldedC = foldOctaveRatioLocal(candRatio[0], candRatio[1]);
              var cTenths = hxPort.ops.approxCentsTenthsRatio(foldedC[0], foldedC[1]);
              var clash = false;
              for (var ci = 0; ci < chordCents.length; ci++) {
                var d = circDistTenths(cTenths, chordCents[ci]);
                if (((d >= 160) && (d <= 1380))) {
                  clash = true;
                  break;
                }
              }
              if ((!clash)) {
                return foldedC;
              }
            }
            var pool = (ch.minor ? [[1, 1], [6, 5], [3, 2], [9, 8], [4, 3]] : [[1, 1], [5, 4], [3, 2], [9, 8], [5, 3]]);
            var idx = (Math.abs(cleanZero(Math.trunc((stepChoice || 0)))) % pool.length);
            for (var k = 0; k < pool.length; k++) {
              var rel = pool[((idx + k) % pool.length)];
              var home = foldOctaveRatioLocal((rN * rel[0]), (rD * rel[1]));
              var hC = hxPort.ops.approxCentsTenthsRatio(home[0], home[1]);
              var bad = false;
              for (var j = 0; j < chordCents.length; j++) {
                var dj = circDistTenths(hC, chordCents[j]);
                if (((dj >= 160) && (dj <= 1380))) {
                  bad = true;
                  break;
                }
              }
              if ((!bad)) {
                return home;
              }
            }
            return foldOctaveRatioLocal(rN, rD);
          }
          function planLeadVocalLayer(planIn, lvCode12In, optIxProfile) {
            /* @dqf:L536 [= MESH] */
            var plan = (planIn || {});
            var lvCfg = decodeLv12(lvCode12In);
            var grid = hxPort.ops.compileBarOccupancyGrid(plan);
            var barCount = grid.bars.length;
            var activeBarMask = new Uint8Array(barCount);
            var breathingTailMask = new Uint8Array(barCount);
            if ((((lvCfg.leadRole === 0) || (!Array.isArray(plan.phrases))) || (!Array.isArray(plan.events)))) {
              return { "active": 0, "lvCode12": lvCfg.code, "patchHex": packPatchHex(lvCfg.code), "syllableCount": 0, "activeBars": 0, "breathingBars": 0, "carveQ10": 1024, "activeBarMask": activeBarMask, "breathingTailMask": breathingTailMask };
            }
            var prosMicro = LV_PROSODY_MICRO_4[lvCfg.articulation];
            var consMode = ((((prosMicro) >>> 0) >>> (24)) & 3);
            var ixProf = (optIxProfile || {});
            var voxBias = ((ixProf.voxBias !== undefined) ? clampInt(ixProf.voxBias, (-24), 24) : 0);
            var lyricTokens = ((Array.isArray(plan.lyricTokens) && (plan.lyricTokens.length >= 2)) ? plan.lyricTokens : null);
            var useRosettaTokens = Boolean((lyricTokens && ((lvCfg.prosodySource === 0) || (lvCfg.prosodySource === 1))));
            var seedU32 = ((cleanZero(Math.trunc((plan.generatorSeedU32 || 2654435769)))) >>> 0);
            var hasBridgeSolo = new Uint8Array(barCount);
            var ch1HooksByBar = [];
            for (var z = 0; z < barCount; z++) {
              ch1HooksByBar.push([]);
            }
            for (var e0 = 0; e0 < plan.events.length; e0++) {
              var ev0 = plan.events[e0];
              if (((!ev0) || (ev0.kind !== "riff_note"))) {
                continue;
              }
              var bp0 = ((ev0.phraseIdx !== undefined) ? cleanZero(Math.trunc(ev0.phraseIdx)) : (-1));
              if (((bp0 < 0) || (bp0 >= barCount))) {
                continue;
              }
              if ((ev0.role === "hx_bridge_solo")) {
                hasBridgeSolo[bp0] = 1;
              } else if ((((!ev0.overdubChannel) || (ev0.overdubChannel === 1)) && (!ev0.palm))) {
                ch1HooksByBar[bp0].push(ev0);
              }
            }
            var tokCursor = 0;
            var curSec = "";
            var barInSec = 0;
            var addedSyllables = [];
            var activeBarsCnt = 0;
            var breathingBarsCnt = 0;
            for (var b = 0; b < barCount; b++) {
              var bar = grid.bars[b];
              var ph = (plan.phrases[b] || {});
              var sk = bar.secKind;
              if ((sk !== curSec)) {
                curSec = sk;
                barInSec = 0;
              } else {
                barInSec += 1;
              }
              if (((bar.stopTimeDrop > 0) || (hasBridgeSolo[b] === 1))) {
                continue;
              }
              if ((sk === "intro")) {
                continue;
              }
              if (((sk === "bridge") && (lvCfg.leadRole < 3))) {
                continue;
              }
              if (((sk === "outro") && (lvCfg.leadRole < 3))) {
                continue;
              }
              var isChorus = ((((sk === "chorus1") || (sk === "chorus2")) || (sk === "chorus3")) || (sk === "climax"));
              var isVerseOrPre = ((((sk === "verse1") || (sk === "verse2")) || (sk === "prechorus")) || (sk === "breakdown"));
              var roleAllows = ((lvCfg.leadRole === 1) ? isChorus : ((lvCfg.leadRole === 2) ? (isChorus || isVerseOrPre) : true));
              if ((!roleAllows)) {
                continue;
              }
              if (((((bar.stemMask8 & 64) === 0) && (!isChorus)) && (lvCfg.leadRole < 2))) {
                continue;
              }
              var bLen = bar.pulses;
              var takesBreathTail = false;
              if ((lvCfg.breathPhrasing === 0)) {
                takesBreathTail = ((barInSec & 1) === 1);
              } else if ((lvCfg.breathPhrasing === 1)) {
                takesBreathTail = ((barInSec & 3) === 3);
              } else if ((lvCfg.breathPhrasing === 2)) {
                takesBreathTail = true;
              } else {
                takesBreathTail = (((barInSec & 3) === 3) && (!isChorus));
              }
              var breathRestPulses = (takesBreathTail ? ((lvCfg.breathPhrasing === 2) ? Math.max(2, (cleanZero(Math.trunc((bLen) / 2)) - 1)) : 2) : (bar.isSectionEndBar ? 1 : 0));
              var singLimit = Math.max(2, (bLen - breathRestPulses));
              if (takesBreathTail) {
                breathingTailMask[b] = 1;
                breathingBarsCnt += 1;
              }
              var hooksHere = ch1HooksByBar[b];
              var pCursor = ((((isVerseOrPre && ((barInSec & 1) === 0)) && (lvCfg.prosodySource === 3)) && (bLen >= 6)) ? 1 : 0);
              var sylInBar = 0;
              var barMix = prngPort.ops.mixU32((((seedU32 ^ ((b + 1) * 2246822519))) >>> 0));
              var _wbCap_4 = 1048576, _wbCnt_4 = 0;
              while ((pCursor < singLimit)) {
                if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                var rem = (singLimit - pCursor);
                var tok = (useRosettaTokens ? lyricTokens[(tokCursor % lyricTokens.length)] : null);
                if (tok) {
                  tokCursor += 1;
                }
                var isNoun = (tok ? ((tok.kind === "noun") || ((tok.op >= 1) && (tok.op <= 10))) : ((sylInBar & 1) === 0));
                var opNum = (tok ? clampInt((tok.op || 1), 1, 15) : (((((barMix) >>> 0) >>> (((sylInBar * 3) & 15))) & 7) + 1));
                var durP = ((consMode === 2) ? 1 : (isNoun ? Math.min(rem, (((isChorus && (pCursor === 0)) && (rem >= 3)) ? 3 : Math.min(2, rem))) : Math.min(rem, (((rem >= 3) && ((opNum & 1) === 0)) ? 2 : 1))));
                if (((voxBias < (-8)) && (durP < rem))) {
                  durP = Math.min(rem, (durP + 1));
                }
                var candRatio = null;
                if (((tok && Array.isArray(tok.ratio)) && (lvCfg.prosodySource !== 2))) {
                  var chR = bar.chordStage;
                  candRatio = foldOctaveRatioLocal(((chR.rootNum || 1) * tok.ratio[0]), ((chR.rootDen || 1) * tok.ratio[1]));
                } else if (((hooksHere.length > 0) && (lvCfg.prosodySource !== 3))) {
                  var hk = hooksHere[(sylInBar % hooksHere.length)];
                  candRatio = hk.ratio;
                }
                var safeRatio = pickVocalChordSafeRatio(candRatio, bar.chordStage, bar.chordCents, ((opNum + sylInBar) + b));
                var vowelIdx = (isChorus ? LV_CHORUS_VOWEL_3[((opNum + sylInBar) % 3)] : (((opNum + b) + sylInBar) % 6));
                var dipNext = ((((LV_VOWEL_MICRO_6[vowelIdx]) >>> 0) >>> (21)) & 7);
                var nextVowelIdx = (((durP >= 2) && (((lvCfg.vocalCharacter === 2) || (lvCfg.vocalCharacter === 3)) || (!isNoun))) ? dipNext : vowelIdx);
                var consKind = 0;
                if ((consMode >= 1)) {
                  if ((((pCursor === 0) || (!isNoun)) || (consMode === 2))) {
                    consKind = ((((opNum + sylInBar) & 1) === 0) ? 1 : 2);
                  }
                }
                var hasIntakeBreath = Boolean(((sylInBar === 0) && ((barInSec === 0) || ((b > 0) && (breathingTailMask[(b - 1)] === 1)))));
                var useScoop = Boolean((((lvCfg.articulation === 2) || (((!isNoun) && (lvCfg.articulation >= 1)) && (durP >= 2))) && ((sylInBar === 0) || isChorus)));
                addedSyllables.push({ "kind": "lv_vocal_note", "overdubChannel": 7, "mvt": ph.mvt, "secKind": sk, "loud": Boolean(isChorus), "stemMask8": (bar.stemMask8 | 64), "phraseIdx": b, "pulse": (bar.startPulse + pCursor), "relPulse": pCursor, "durPulses": durP, "ratio": safeRatio, "vowelIdx": vowelIdx, "nextVowelIdx": nextVowelIdx, "consKind": consKind, "scoopOn": (useScoop ? 1 : 0), "intakeBreath": (hasIntakeBreath ? 1 : 0), "chordStage": bar.chordStage, "chordChangesNextBar": Boolean(bar.chordChangesNextBar), "lvGainPct": clampInt(cleanZero(Math.trunc((((isChorus ? 42 : 36) * lvCfg.presencePct)) / 100)), 20, 62) });
                sylInBar += 1;
                pCursor += durP;
                if (((((!isChorus) && (consMode === 2)) && ((pCursor + 1) < singLimit)) && ((sylInBar & 1) === 1))) {
                  pCursor += 1;
                }
              }
              if ((sylInBar > 0)) {
                activeBarMask[b] = 1;
                activeBarsCnt += 1;
              }
            }
            for (var sIdx = 0; sIdx < addedSyllables.length; sIdx++) {
              plan.events.push(addedSyllables[sIdx]);
            }
            for (var esi = 1; esi < plan.events.length; esi++) {
              var curEv = plan.events[esi];
              var rCur = ((curEv.kind === "chord_pad") ? 0 : ((curEv.kind === "hx_ear_candy") ? 1 : 2));
              var esj = (esi - 1);
              var _wbCap_5 = 1048576, _wbCnt_5 = 0;
              while ((esj >= 0)) {
                if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                var prevEv = plan.events[esj];
                var rPrev = ((prevEv.kind === "chord_pad") ? 0 : ((prevEv.kind === "hx_ear_candy") ? 1 : 2));
                if (((prevEv.pulse > curEv.pulse) || ((prevEv.pulse === curEv.pulse) && (rPrev > rCur)))) {
                  plan.events[(esj + 1)] = prevEv;
                  esj -= 1;
                } else {
                  break;
                }
              }
              plan.events[(esj + 1)] = curEv;
            }
            var activeBarList = [];
            var breathBarList = [];
            for (var bi2 = 0; bi2 < barCount; bi2++) {
              if (activeBarMask[bi2]) {
                activeBarList.push(bi2);
              }
              if (breathingTailMask[bi2]) {
                breathBarList.push(bi2);
              }
            }
            plan.lvCode12 = lvCfg.code;
            plan.leadVocalPlan = { "active": ((activeBarsCnt > 0) ? 1 : 0), "lvCode12": lvCfg.code, "syllableCount": addedSyllables.length, "activeBars": activeBarsCnt, "breathingBars": breathingBarsCnt, "carveQ10": lvCfg.carveQ10, "activeBarIndices": activeBarList, "breathingBarIndices": breathBarList };
            return { "active": ((activeBarsCnt > 0) ? 1 : 0), "lvCode12": lvCfg.code, "patchHex": packPatchHex(lvCfg.code), "syllableCount": addedSyllables.length, "activeBars": activeBarsCnt, "breathingBars": breathingBarsCnt, "carveQ10": lvCfg.carveQ10, "activeBarMask": activeBarMask, "breathingTailMask": breathingTailMask };
          }
          function renderLeadVocalSyllableInt24(sylSpec, pulseMsIn, lvCode12In, tonicHzIn, gainBpsIn, seedU32In) {
            /* @dqf:L760 [= MESH] */
            var coreOps = corePort.ops;
            var oscOps = oscPort.ops;
            var lvCfg = decodeLv12(lvCode12In);
            var syl = (sylSpec || {});
            var pulseMs = clampInt((pulseMsIn || 240), 35, 1500);
            var durP = clampInt((syl.durPulses || 1), 1, 16);
            var prosMicro = LV_PROSODY_MICRO_4[lvCfg.articulation];
            var gatePct = (prosMicro & 127);
            var relMs = ((((prosMicro) >>> 0) >>> (7)) & 63);
            var scoopMag = ((((prosMicro) >>> 0) >>> (13)) & 63);
            var tremorCents = ((((prosMicro) >>> 0) >>> (19)) & 31);
            var noteMs = clampInt((cleanZero(Math.trunc((((durP * pulseMs) * gatePct)) / 100)) + (syl.intakeBreath ? 24 : 0)), 55, 6000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * noteMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            if ((lvCfg.leadRole === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var charMicro = LV_CHAR_MICRO_4[lvCfg.vocalCharacter];
            var pressedQ10 = ((charMicro & 255) * 8);
            var breathGainQ10 = (((((charMicro) >>> 0) >>> (8)) & 127) * 8);
            var singerRingQ10 = (((((charMicro) >>> 0) >>> (15)) & 255) * 8);
            var atkMs = ((((charMicro) >>> 0) >>> (23)) & 63);
            var driveMode = ((((charMicro) >>> 0) >>> (29)) & 3);
            var tessMicro = LV_TESS_MICRO_4[lvCfg.vocalCharacter];
            var loTess = (tessMicro & 16383);
            var hiTess = ((((tessMicro) >>> 0) >>> (14)) & 16383);
            var tonicT = (clampInt((tonicHzIn || 147), 55, 880) * 10);
            var rat = (Array.isArray(syl.ratio) ? syl.ratio : [1, 1]);
            var freqT = Math.max(400, truncDivV3((tonicT * Math.max(1, cleanZero(Math.trunc((rat[0] || 1))))), Math.max(1, cleanZero(Math.trunc((rat[1] || 1))))));
            var _wbCap_6 = 1048576, _wbCnt_6 = 0;
            while ((freqT < loTess)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              freqT = (freqT * 2);
            }
            var _wbCap_7 = 1048576, _wbCnt_7 = 0;
            while ((freqT > hiTess)) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.lead_vocal: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              freqT = cleanZero(Math.trunc((freqT) / 2));
            }
            freqT = clampIntV3(freqT, 400, 14000);
            var gainBps = clampInt((gainBpsIn || 7800), 800, 9800);
            var intakeSamples = (syl.intakeBreath ? cleanZero(Math.trunc(((SAMPLE_RATE * 24)) / 1000)) : 0);
            var consKind = clampInt((syl.consKind || 0), 0, 2);
            var consSamples = ((consKind === 1) ? cleanZero(Math.trunc(((SAMPLE_RATE * 22)) / 1000)) : ((consKind === 2) ? cleanZero(Math.trunc(((SAMPLE_RATE * 30)) / 1000)) : 0));
            var vowelStart = Math.min(cleanZero(Math.trunc((nSamples) / 3)), (intakeSamples + cleanZero(Math.trunc((consSamples) / 2))));
            var voicedLen = Math.max(128, (nSamples - vowelStart));
            var atkSamples = Math.max(96, cleanZero(Math.trunc(((SAMPLE_RATE * atkMs)) / 1000)));
            var relSamples = Math.max(192, cleanZero(Math.trunc(((SAMPLE_RATE * relMs)) / 1000)));
            var vIdx0 = clampInt((syl.vowelIdx || 0), 0, 5);
            var vIdx1 = clampInt(((syl.nextVowelIdx === undefined) ? vIdx0 : syl.nextVowelIdx), 0, 5);
            var vMicro0 = LV_VOWEL_MICRO_6[vIdx0];
            var vMicro1 = LV_VOWEL_MICRO_6[vIdx1];
            var tractV0 = (vMicro0 & 7);
            var tractV1 = (vMicro1 & 7);
            var tb1A = ((((vMicro0) >>> 0) >>> (3)) & 511);
            var tb2A = ((((vMicro0) >>> 0) >>> (12)) & 511);
            var tb1B = ((((vMicro1) >>> 0) >>> (3)) & 511);
            var tb2B = ((((vMicro1) >>> 0) >>> (12)) & 511);
            var effScoop = ((syl.scoopOn || (lvCfg.articulation === 2)) ? cleanZero((-Math.max(20, scoopMag))) : cleanZero((-cleanZero(Math.trunc((scoopMag) / 2)))));
            var rng = (((((((seedU32In || 2654435769)) >>> 0) ^ (((lvCfg.code * 40503)) >>> 0)) ^ (freqT * 193))) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            var gBus = glottisPort.encode({ "frameTag": "BASE_GLOTTIS_CMD", "freqTenths": freqT, "nSamples": voicedLen, "sampleRate": SAMPLE_RATE, "scoopCents": effScoop, "tremorDepthCents": tremorCents, "pressedQ10": pressedQ10, "breathGainQ10": breathGainQ10, "attackSamples": atkSamples, "gainQ10": 1024, "saltU32": rng });
            if ((driveMode === 2)) {
              for (var gi = 0; gi < voicedLen; gi++) {
                var ga = gBus.railA[gi];
                var gb = gBus.railB[gi];
                gBus.railA[gi] = cleanZero(truncDivV3((ga * 6200000), (3200000 + Math.abs(ga))));
                gBus.railB[gi] = cleanZero(truncDivV3((gb * 6200000), (3200000 + Math.abs(gb))));
              }
            }
            var tBus = tractPort.encode({ "frameTag": "VOCAL_TRACT_CMD", "glottalBus": gBus, "freqTenths": freqT, "nSamples": voicedLen, "sampleRate": SAMPLE_RATE, "vowelStart": tractV0, "vowelEnd": tractV1, "morphStartBps": 2600, "morphEndBps": 7400, "singerRingQ10": singerRingQ10, "scoopCents": effScoop, "tremorDepthCents": tremorCents, "breathGainQ10": breathGainQ10, "gainQ10": 1024 });
            var nasRat = coreOps.hzTenthsToTickRatio(2800, SAMPLE_RATE);
            var nasRotor = ((consKind === 2) ? oscOps.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": nasRat.ratioNum, "ratioDen": nasRat.ratioDen }) : null);
            var consSt6 = [0, 0, 0, 0, 0, 0];
            var tbSt1 = [0, 0, 0, 0, 0, 0];
            var tbSt2 = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var dcLp2 = [0, 0];
            var dcRem4 = [0, 0, 0, 0];
            var env20 = 1048576;
            var tauSustain = Math.max(12000, (nSamples * 4));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var intakeSig24 = 0;
              if ((i < intakeSamples)) {
                rng = prngPort.stepFwd(rng);
                var nMixIn = prngPort.ops.mixU32(rng);
                var whiteIn24 = (((nMixIn & 4095) - 2048) * 512);
                stepSvfChamberLvInto(whiteIn24, consSt6, svfBlk8, 260, 440);
                var halfIn = Math.max(1, (((intakeSamples) | 0) >> (1)));
                var inWin = ((i < halfIn) ? truncDivV3((i * 1024), halfIn) : truncDivV3(((intakeSamples - i) * 1024), halfIn));
                intakeSig24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((consSt6[0] * inWin)) / 1024)) * 165)) / 1024));
              }
              var consSig24 = 0;
              var cAge = (i - intakeSamples);
              if ((((consKind > 0) && (cAge >= 0)) && (cAge < consSamples))) {
                var cAtk = ((cAge < 32) ? cleanZero(Math.trunc(((cAge * 1024)) / 32)) : 1024);
                var cDecay = truncDivV3(((consSamples - cAge) * 1024), Math.max(1, consSamples));
                var cEnv = ((((cAtk * cDecay)) | 0) >> (10));
                if ((consKind === 1)) {
                  rng = prngPort.stepFwd(rng);
                  var nMixC = prngPort.ops.mixU32(rng);
                  var whiteC24 = (((nMixC & 4095) - 2048) * 512);
                  stepSvfChamberLvInto(whiteC24, consSt6, svfBlk8, 392, 340);
                  var plosAir = (consSt6[0] + cleanZero(Math.trunc((consSt6[5]) / 2)));
                  consSig24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((plosAir * cEnv)) / 1024)) * 240)) / 1024));
                } else if (nasRotor) {
                  nasRotor = oscPort.stepFwd(nasRotor);
                  var nasSin10 = floorDivPow2V3(nasRotor.sinQ24, 16384);
                  consSig24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((nasSin10 * 2048) * cEnv)) / 1024)) * 310)) / 1024));
                }
              }
              var vAge = (i - vowelStart);
              var vowL24 = 0;
              var vowR24 = 0;
              if (((vAge >= 0) && (vAge < voicedLen))) {
                var midA = tBus.railA[vAge];
                var sideB = tBus.railB[vAge];
                if ((driveMode === 2)) {
                  var morph10 = Math.min(1024, truncDivV3((vAge * 1024), Math.max(1, voicedLen)));
                  var tbF1Cur = (tb1A + (((((tb1B - tb1A) * morph10)) | 0) >> (10)));
                  var tbF2Cur = (tb2A + (((((tb2B - tb2A) * morph10)) | 0) >> (10)));
                  var tbDriveIn = clampIntV3(cleanZero(Math.trunc((midA) / 2)), (-4000000), 4000000);
                  stepSvfChamberLvInto(tbDriveIn, tbSt1, svfBlk8, tbF1Cur, 300);
                  stepSvfChamberLvInto(tbDriveIn, tbSt2, svfBlk8, tbF2Cur, 320);
                  var tbPeak1 = cleanZero(Math.trunc(((tbSt1[0] * 460)) / 1024));
                  var tbPeak2 = cleanZero(Math.trunc(((tbSt2[0] * 520)) / 1024));
                  midA = ((cleanZero(Math.trunc(((midA * 700)) / 1024)) + tbPeak1) + tbPeak2);
                } else if ((driveMode === 1)) {
                  midA = truncDivV3((midA * 5600000), (3800000 + Math.abs(midA)));
                }
                env20 = Math.max(420000, coreOps.stepEnvQ20(env20, tauSustain));
                var sus10 = (((env20) >>> 0) >>> (10));
                var sideSpread = cleanZero(Math.trunc((sideB) / 3));
                vowL24 = cleanZero(Math.trunc((((midA + sideSpread) * sus10)) / 1024));
                vowR24 = cleanZero(Math.trunc((((midA - sideSpread) * sus10)) / 1024));
              }
              var sumL24 = ((vowL24 + consSig24) + intakeSig24);
              var sumR24 = ((vowR24 + consSig24) + intakeSig24);
              var dcOutL = stepS89PoleLvInto(sumL24, dcLp2, dcRem4, 0, 6);
              var dcOutR = stepS89PoleLvInto(sumR24, dcLp2, dcRem4, 1, 6);
              var rel10 = (((nSamples - i) < relSamples) ? truncDivV3(((nSamples - i) * 1024), relSamples) : 1024);
              var endL24 = cleanZero(Math.trunc(((dcOutL * rel10)) / 1024));
              var endR24 = cleanZero(Math.trunc(((dcOutR * rel10)) / 1024));
              var outL = clampInt(phiCarryDivLvInto((endL24 * gainBps), 10000, dcRem4, 2), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(phiCarryDivLvInto((endR24 * gainBps), 10000, dcRem4, 3), (-INT24_MAX), INT24_MAX);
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
          function applyVocalPocketCarveToRangeInt24(bufL, bufR, startSample, endSample, carveQ10In) {
            /* @dqf:L960 [= MESH] */
            if (((!bufL) || (!bufR))) {
              return;
            }
            var carveQ10 = clampInt(((carveQ10In === undefined) ? 812 : carveQ10In), 640, 1024);
            var dipWeightQ10 = (1024 - carveQ10);
            if ((dipWeightQ10 <= 0)) {
              return;
            }
            var s0 = Math.max(0, cleanZero(Math.trunc((startSample || 0))));
            var s1 = Math.min(bufL.length, Math.min(bufR.length, cleanZero(Math.trunc((endSample || 0)))));
            if ((s1 <= s0)) {
              return;
            }
            var carveStL = [0, 0, 0, 0, 0, 0];
            var carveStR = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var fadeLen = Math.min(384, Math.max(1, ((((s1 - s0)) | 0) >> (2))));
            for (var i = s0; i < s1; i++) {
              var xL = bufL[i];
              var xR = bufR[i];
              stepSvfChamberLvInto(xL, carveStL, svfBlk8, 242, 640);
              stepSvfChamberLvInto(xR, carveStR, svfBlk8, 242, 640);
              var win10 = 1024;
              if (((i - s0) < fadeLen)) {
                win10 = truncDivV3(((i - s0) * 1024), fadeLen);
              } else if (((s1 - i) < fadeLen)) {
                win10 = truncDivV3(((s1 - i) * 1024), fadeLen);
              }
              var effDip = ((((dipWeightQ10 * win10)) | 0) >> (10));
              bufL[i] = cleanZero((xL - floorDivPow2V3((carveStL[0] * effDip), 1024)));
              bufR[i] = cleanZero((xR - floorDivPow2V3((carveStR[0] * effDip), 1024)));
            }
          }
          function verifyCompiledBrick() {
            var dChamber_svfChamber = chamber_svfChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_svfChamber = chamber_svfChamber.stepBusRev(dChamber_svfChamber);
            if (!DQF.deepEq(bChamber_svfChamber, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_svfChamber = false;
            try { chamber_svfChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_svfChamber = ef instanceof RangeError; }
            if (!threwFuse_svfChamber || chamber_svfChamber.inspectBus().tripped !== 1) return false;
            if (!((!(LV_PRESETS_6[0].spec.leadRole !== 0)))) return false;
            for (var s = 0; s < LV1_SPAN; s += 19) {
              var code = (LV1_BASE + s);
              var dec = decodeLv12(code);
              if (!((!((dec.code !== code) || (encodeLv12(dec) !== code))))) return false;
            }
            if (!((!(decodeLv12((LV1_LIMIT - 1)).code !== (LV1_LIMIT - 1))))) return false;
            var probes = [LV1_BASE, (LV1_BASE + 1674), (LV1_LIMIT - 1)];
            for (var pi = 0; pi < probes.length; pi++) {
              var pCode = probes[pi];
              var hx = packPatchHex(pCode);
              if (!((!((hx.length !== 11) || (hx.slice(0, 3) !== "LV1"))))) return false;
              var clean = unpackPatchHex(hx);
              if (!((!(((!clean.valid) || (clean.healed !== 0)) || (clean.code !== pCode))))) return false;
              var raw4 = new Uint8Array(4);
              for (var b = 0; b < 4; b++) {
                raw4[b] = parseInt(hx.slice((3 + (b * 2)), (5 + (b * 2))), 16);
              }
              for (var bit = 0; bit < 32; bit++) {
                var bi = (((bit) >>> 0) >>> (3));
                var m = (((1) | 0) << ((7 - (bit & 7))));
                raw4[bi] = (raw4[bi] ^ m);
                var badHex = (((("LV1" + byteToHex2(raw4[0])) + byteToHex2(raw4[1])) + byteToHex2(raw4[2])) + byteToHex2(raw4[3]));
                raw4[bi] = (raw4[bi] ^ m);
                var healed = unpackPatchHex(badHex);
                if (!((!((((!healed.valid) || (healed.healed !== 1)) || (healed.flippedBit !== bit)) || (healed.code !== pCode))))) return false;
              }
            }
            var bannedTokens = ["metallica", "nirvana", "alice in chains", "smashing pumpkins", "linkin park", "chris cornell", "soundgarden", "bon jovi", "frampton"];
            for (var pr = 0; pr < LV_PRESETS_6.length; pr++) {
              if (!((!(hasBannedTokenLv(LV_PRESETS_6[pr].id, bannedTokens) || hasBannedTokenLv(LV_PRESETS_6[pr].title, bannedTokens))))) return false;
            }
            var mockPlan = { "barLen": 8, "generatorSeedU32": 2654435769, "lyricTokens": [{ "op": 3, "kind": "noun", "ratio": [1, 1] }, { "op": 12, "kind": "verb", "ratio": [3, 2] }, { "op": 6, "kind": "noun", "ratio": [6, 5] }, { "op": 14, "kind": "verb", "ratio": [9, 8] }], "phrases": [{ "idx": 1, "mvt": 0, "secKind": "verse1", "loud": false, "stemMask8": 79, "startPulse": 0, "pulses": 8, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }, { "idx": 2, "mvt": 0, "secKind": "verse1", "loud": false, "stemMask8": 79, "startPulse": 8, "pulses": 8, "chordStage": { "rootNum": 8, "rootDen": 5, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "idx": 3, "mvt": 0, "secKind": "prechorus", "loud": false, "stemMask8": 127, "startPulse": 16, "pulses": 8, "stopTimeDrop": 2, "chordStage": { "rootNum": 3, "rootDen": 2, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "idx": 4, "mvt": 1, "secKind": "chorus1", "loud": true, "stemMask8": 255, "startPulse": 24, "pulses": 8, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }, { "idx": 5, "mvt": 1, "secKind": "chorus1", "loud": true, "stemMask8": 255, "startPulse": 32, "pulses": 8, "chordStage": { "rootNum": 4, "rootDen": 3, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }], "events": [] };
            var singerCode = encodeLv12(LV_PRESETS_6[1].spec);
            var planned = planLeadVocalLayer(mockPlan, singerCode, { "voxBias": 0 });
            if (!((!(((!planned.active) || (planned.syllableCount < 6)) || (planned.breathingBars < 2))))) return false;
            for (var me = 0; me < mockPlan.events.length; me++) {
              var ev = mockPlan.events[me];
              if (!((!(ev.phraseIdx === 2)))) return false;
              if (!((!((ev.phraseIdx === 1) && ((ev.relPulse + ev.durPulses) > 6))))) return false;
            }
            var pcm = renderLeadVocalSyllableInt24(mockPlan.events[0], 200, singerCode, 147, 7800, 2654435769);
            if (!((!(((!pcm) || (pcm.peak <= 50000)) || (pcm.peak > INT24_MAX))))) return false;
            if (!(((pcm.pcmL[0] === 0) && (pcm.pcmR[0] === 0)))) return false;
            var pcmOoEe = renderLeadVocalSyllableInt24({ "durPulses": 2, "ratio": [3, 2], "vowelIdx": 4, "nextVowelIdx": 2, "consKind": 0, "scoopOn": 0, "intakeBreath": 0 }, 120, singerCode, 147, 7800, 2654435769);
            var nDiph = pcmOoEe.pcmL.length;
            var earlyHfLv = measureWindowHfSlopeLv(pcmOoEe.pcmL, 240, cleanZero(Math.trunc((nDiph) / 4)));
            var lateHfLv = measureWindowHfSlopeLv(pcmOoEe.pcmL, cleanZero(Math.trunc(((nDiph * 3)) / 4)), nDiph);
            if (!(((pcmOoEe.pcmL[0] === 0) && (pcmOoEe.pcmR[0] === 0)))) return false;
            if (!(((earlyHfLv > 200) && (lateHfLv >= (earlyHfLv + 180))))) return false;
            var revSt6 = [0, 0, 0, 0, 0, 0];
            var revBlk8 = new Int32Array(8);
            var hpHist = new Int32Array(32);
            var xHist = new Int32Array(32);
            var poleLp1 = [0];
            var poleRem1 = [0];
            var poleEHist = new Int32Array(32);
            for (var rti = 0; rti < 32; rti++) {
              var xSample = (((rti * 4721) - 65536) * 19);
              xHist[rti] = xSample;
              stepSvfChamberLvInto(xSample, revSt6, revBlk8, 242, 640);
              hpHist[rti] = revSt6[5];
              poleEHist[rti] = stepS89PoleLvInto(xSample, poleLp1, poleRem1, 0, 6);
            }
            for (var rtj = 31; rtj >= 0; rtj--) {
              var xRec = stepSvfChamberLvRevInto(hpHist[rtj], revSt6, revBlk8, 242, 640);
              var xPoleRec = stepS89PoleLvRevInto(poleEHist[rtj], poleLp1, poleRem1, 0, 6);
              if (!(((xRec === xHist[rtj]) && (xPoleRec === xHist[rtj])))) return false;
            }
            if (!((((((revSt6[0] === 0) && (revSt6[1] === 0)) && (revSt6[2] === 0)) && (poleLp1[0] === 0)) && (poleRem1[0] === 0)))) return false;
            var carveRat = corePort.ops.hzTenthsToTickRatio(18750, SAMPLE_RATE);
            var carveRot = oscPort.ops.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": carveRat.ratioNum, "ratioDen": carveRat.ratioDen });
            var testL = new Int32Array(2400);
            var testR = new Int32Array(2400);
            var beforeE = 0;
            var afterE = 0;
            for (var ti = 0; ti < 2400; ti++) {
              carveRot = oscPort.stepFwd(carveRot);
              var s1875 = (floorDivPow2V3(carveRot.sinQ24, 16384) * 4000);
              testL[ti] = s1875;
              testR[ti] = s1875;
              if (((ti >= 600) && (ti < 1800))) {
                beforeE += Math.abs(s1875);
              }
            }
            applyVocalPocketCarveToRangeInt24(testL, testR, 0, 2400, 812);
            for (var tj = 600; tj < 1800; tj++) {
              afterE += Math.abs(testL[tj]);
            }
            if (!((!(afterE >= beforeE)))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_svfChamber,
            stepBusRev: pubStepBusRev_svfChamber,
            stepBlockFwd: pubStepBlockFwd_svfChamber,
            stepBlockRev: pubStepBlockRev_svfChamber,
            inspectBus: pubInspectBus_svfChamber,
            LV1_BASE: LV1_BASE,
            LV1_SPAN: LV1_SPAN,
            LV_PRESETS_6: LV_PRESETS_6,
            normalizeSpec: normalizeSpec,
            encodeLv12: encodeLv12,
            decodeLv12: decodeLv12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            planLeadVocalLayer: planLeadVocalLayer,
            renderLeadVocalSyllableInt24: renderLeadVocalSyllableInt24,
            applyVocalPocketCarveToRangeInt24: applyVocalPocketCarveToRangeInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeLv12,
            decode: decodeLv12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_lead_vocal);
    })();

    return DQF;
  }

  install_music_lead_vocal._dqfInstallId = "install_music_lead_vocal";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_lead_vocal);
  }
  if (root && root.DQF) {
    root.DQF.install_music_lead_vocal = install_music_lead_vocal;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_lead_vocal: install_music_lead_vocal };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
