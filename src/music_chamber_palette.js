/* @dqf-generated-from src/dqf/music_chamber_palette.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_chamber_palette.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_chamber_palette.cart.dqf
 * Bricks (1): dqf.chamber_rock_palette
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_chamber_palette(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0102124:C3E0:234:33826";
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
        id: "dqf.chamber_rock_palette",
        kind: "codec",
        requires: ["dqf.prng_weyl", "dqf.music_core", "dqf.osc_rotor", "dqf.base_string", "dqf.svt_bass"],
        legacyAlias: "chamberRockPalette",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit ZX1 Chamber-Rock Palette Brick (57344..61439): synthesizes 2-part rosin cello harmony & 4-voice bowed/pizzicato chamber quartet ([S76] [P4,P4,P0] stick-slip limit-cycle + dqf.base_string), Hammond B3 Chebyshev tonewheel drawbars ([S36] dqf.osc_rotor + quadrature [S27] Doppler Leslie horn), SV1 picked/palm-muted 8th rock bass (Pass-62 < 135 Hz excursion guard), and syncopated clean palm-mute / banjo membrane plucks with zero static wavetables.",
          in: "12-bit ZX1 spec {celloMode, hammondMode, bassArticMode, pluckTextureMode, sectionStaging, stereoRoomDepth} or bar synthesis request",
          out: "Bijective ZX1 integer [57344..61439], 32-bit 1-bit self-healing ZX1 hex, zero-echo scrubbed essence & 48 kHz signed int24 stereo PCM",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S21", "S23", "S27", "S33", "S36", "S38", "S44", "S50", "S51", "S76", "S88", "S89"],
          title: "12-Bit Chamber Cello, Hammond B3 Rotary Organ, Picked Rock Bass & Syncopated Pluck Cartridge (ZX1)",
          specRef: "ESSENCE-01",
          patch: {"prefix": "ZX1", "base": 57344, "span": 4096, "fields": [["celloMode", 2], ["hammondMode", 2], ["bassArticMode", 2], ["pluckTextureMode", 2], ["sectionStaging", 2], ["stereoRoomDepth", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeZx12 (CLASS-17), maintain 4096-state bijection across [57344..61439], and repair all 32/32 MSB-first 1-bit ZX1 flips.", "Route cello, B3, picked bass, and plucks strictly through dqf.base_string, dqf.osc_rotor, dqf.svt_bass (SV1), and [S89] s27_svf_chamber with zero static wavetables, 0 un-carried IIR poles, and picked/palm-muted bass < 135 Hz sub-energy <= unity fingered baseline (Pass 62 excursion guard)."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "ZX1 Chamber Cello, Hammond B3, Picked Bass & Pluck", "patchPrefix": "ZX1", "controls": [{"key": "celloMode", "label": "Chamber & Solo Cello", "kind": "select", "offset": 0, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off"], [1, "1 - Rosin 2-Part Cello Harmony (Bridge/Outro)"], [2, "2 - 4-Voice Chamber Cello Quartet"], [3, "3 - Pizzicato Verse -> Bowed Quartet"]]}, {"key": "hammondMode", "label": "Hammond B3 & Leslie", "kind": "select", "offset": 1, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off"], [1, "1 - Warm Chorale B3 Cushion"], [2, "2 - Fast Rotary Leslie Rock B3"], [3, "3 - Overdriven B3 + Key-Click"]]}, {"key": "bassArticMode", "label": "Rock Bass Articulation", "kind": "select", "offset": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Classic Fingered SVT"], [1, "1 - Verse Palm-Mute 8ths -> Chorus Pick"], [2, "2 - Bright Plectrum Alt-Rock Bass"], [3, "3 - Gritty Drop-Rock Pick Bass"]]}, {"key": "pluckTextureMode", "label": "Syncopated Pluck & Twang", "kind": "select", "offset": 3, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off"], [1, "1 - Clean Palm-Mute Chord Pulse"], [2, "2 - Shimmer Chorus Hook Pick"], [3, "3 - Resonant Membrane Banjo Pluck"]]}, {"key": "sectionStaging", "label": "Ensemble Staging Arc", "kind": "select", "offset": 4, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Subtle Intro/Bridge/Outro Accents"], [1, "1 - Dynamic Song Arc (Default)"], [2, "2 - Lush 90s Chamber-Rock Wall"], [3, "3 - Full Studio Ensemble"]]}, {"key": "stereoRoomDepth", "label": "Quartet & Leslie Stage", "kind": "select", "offset": 5, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Close-Mic Studio"], [1, "1 - Wide Quartet & Leslie (4900 bps)"], [2, "2 - Warm Tape Chamber"], [3, "3 - Concert Wood Hall"]]}]},
        datum: function () { return {"celloMode": 1, "hammondMode": 1, "bassArticMode": 1, "pluckTextureMode": 1, "sectionStaging": 1, "stereoRoomDepth": 1}; },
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
              throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.chamber_rock_palette.svfChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
              latchTailFuseFwd_svfChamber(ch, 1);
              throw new RangeError("dqf.chamber_rock_palette.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
              latchTailFuseFwd_svfChamber(ch, 2);
              throw new RangeError("dqf.chamber_rock_palette.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
              latchTailFuseFwd_svfChamber(ch, 3);
              throw new RangeError("dqf.chamber_rock_palette.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_FWD).");
            }
            return [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]];
          }
      
          function stepBusRev_svfChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.chamber_rock_palette.svfChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[24 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
              latchHeadFuseRev_svfChamber(ch, 2);
              throw new RangeError("dqf.chamber_rock_palette.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_REV).");
            }
            if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
              latchHeadFuseRev_svfChamber(ch, 1);
              throw new RangeError("dqf.chamber_rock_palette.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_REV).");
            }
            if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
              latchHeadFuseRev_svfChamber(ch, 0);
              throw new RangeError("dqf.chamber_rock_palette.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_svfChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.chamber_rock_palette.svfChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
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
              throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.chamber_rock_palette.svfChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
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
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.chamber_rock_palette.svfChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.chamber_rock_palette.svfChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
                latchTailFuseFwd_svfChamber(ch, 2);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
                latchTailFuseFwd_svfChamber(ch, 3);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[24 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_svfChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.chamber_rock_palette.svfChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.chamber_rock_palette.svfChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[24 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
                latchHeadFuseRev_svfChamber(ch, 1);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
                latchHeadFuseRev_svfChamber(ch, 0);
                throw new RangeError("dqf.chamber_rock_palette.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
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
          var stringPort = ports["dqf.base_string"];
          var svPort = ports["dqf.svt_bass"];
          var CEIL_SQ53 = 94906265;
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var ZX1_BASE = 57344;
          var ZX1_SPAN = 4096;
          var ZX1_LIMIT = 61440;
          var ZX_S76_STICK3_A = [3, 4, -3];
          var ZX_S76_STICK3_B = [2, 3, -2];
          var ZX_CELLO_MICRO_4 = [8390181, 1216501814, 1484438582, 8914981];
          var ZX_B3_DRAWBAR_MICRO_4 = [1205638, 1205638, 5535365, 7767942];
          var ZX_BASS_SVSPEC_4 = [584, 549, 617, 891];
          var ZX_BASS_TRIM_4 = [100664256, 100991736, 145195808, 164151856];
          var ZX_PLUCK_MICRO_4 = [882053668, 882053668, 841816067, 546839442];
          var ZX_PLUCK_TAU_4 = [13500, 13500, 10200, 4100];
          var PLUCK_MASKS_4 = [149, 73, 165, 85];
          var ZX_PRESETS_6 = [{"id": "dynamic_90s_chamber_rock", "label": "Dynamic 90s Alt-Rock Arc (Verse Palm-Mute Bass & Pluck + Chorus B3 Glue + Bridge/Outro Cello)", "spec": {"celloMode": 1, "hammondMode": 1, "bassArticMode": 1, "pluckTextureMode": 1, "sectionStaging": 1, "stereoRoomDepth": 1}}, {"id": "tonight_cello_quartet_wall", "label": "Soaring 4-Voice Chamber Cello Quartet & Pizzicato Verse + Chorus Hook Pick", "spec": {"celloMode": 3, "hammondMode": 0, "bassArticMode": 2, "pluckTextureMode": 2, "sectionStaging": 2, "stereoRoomDepth": 3}}, {"id": "leslie_b3_gritty_pick_rock", "label": "Fast Rotary Leslie Hammond B3 Organ + Gritty Picked Rock Bass & Chorus Shimmer", "spec": {"celloMode": 0, "hammondMode": 3, "bassArticMode": 3, "pluckTextureMode": 2, "sectionStaging": 2, "stereoRoomDepth": 1}}, {"id": "acoustic_roots_cello_banjo", "label": "Unplugged Roots Crossover (2-Part Cello Harmony + Resonant Banjo Pluck + Warm Chorale B3)", "spec": {"celloMode": 1, "hammondMode": 1, "bassArticMode": 1, "pluckTextureMode": 3, "sectionStaging": 2, "stereoRoomDepth": 2}}, {"id": "tight_plectrum_palm_groove", "label": "Tight Guitar/Bass Pocket (Verse Palm-Mute 8ths -> Chorus Pick Bass + Clean Palm-Mute Plucks, 0 Synth/Organ)", "spec": {"celloMode": 0, "hammondMode": 0, "bassArticMode": 1, "pluckTextureMode": 1, "sectionStaging": 1, "stereoRoomDepth": 0}}, {"id": "raw_four_piece_bypass", "label": "Off \u2014 Raw 4-Piece Guitar/Bass/Drums Only (Zero Cello, Hammond, or Extra Pluck Layers)", "spec": {"celloMode": 0, "hammondMode": 0, "bassArticMode": 0, "pluckTextureMode": 0, "sectionStaging": 0, "stereoRoomDepth": 0}}];
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L166 [= MESH] */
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
            /* @dqf:L183 [= MESH] */
            return (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95));
          }
          function hasAnyWordCiV3(text, words) {
            /* @dqf:L189 [= MESH] */
            var low = String((text || "")).toLowerCase();
            var n = low.length;
            for (var w = 0; w < words.length; w++) {
              var pat = words[w];
              var m = pat.length;
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (n - m))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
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
            /* @dqf:L214 [= MESH] */
            var low = String((text || "")).toLowerCase();
            for (var i = 0; i < subs.length; i++) {
              if ((low.indexOf(subs[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function clampInt(v, lo, hi) {
            /* @dqf:L226 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function phiCarryDivZxInto(numIn, denIn, remArr, slot) {
            /* @dqf:L233 [= MESH] */
            var den = Math.max(1, cleanZero(Math.trunc((denIn || 1))));
            var acc = (cleanZero(Math.trunc((numIn || 0))) + remArr[slot]);
            var q = truncDivV3(acc, den);
            remArr[slot] = cleanZero((acc - (q * den)));
            return cleanZero(q);
          }
          function stepS89PoleZxInto(xIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L243 [+ TORQUE] */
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
          function stepS89PoleZxRevInto(eIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L260 [+ TORQUE] */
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
          function stepSvfChamberZxInto(xIn, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L277 [+ TORQUE] */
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
          function stepSvfChamberZxRevInto(hpOut, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L300 [+ TORQUE] */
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
          function measureSub135EnergyZx(pcmIn) {
            /* @dqf:L322 [= MESH] */
            var n = ((pcmIn && ((typeof (pcmIn.length)) === "number")) ? pcmIn.length : 0);
            var lp2 = [0, 0];
            var rem2 = [0, 0];
            var sumSq = 0;
            for (var i = 0; i < n; i++) {
              stepS89PoleZxInto(pcmIn[i], lp2, rem2, 0, 18);
              stepS89PoleZxInto(lp2[0], lp2, rem2, 1, 18);
              var sub10 = floorDivPow2V3(lp2[1], 4096);
              sumSq += (sub10 * sub10);
            }
            return cleanZero(sumSq);
          }
          function crc16Zx1(word16) {
            /* @dqf:L338 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 60917) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L353 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function encodeZx12(specIn) {
            /* @dqf:L360 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= ZX1_BASE)) && (specIn < ZX1_LIMIT))) {
              return cleanZero(Math.trunc(specIn));
            }
            var s = (specIn || {});
            var cm = clampInt(((s.celloMode === undefined) ? 1 : s.celloMode), 0, 3);
            var hm = clampInt(((s.hammondMode === undefined) ? 1 : s.hammondMode), 0, 3);
            var bm = clampInt(((s.bassArticMode === undefined) ? 1 : s.bassArticMode), 0, 3);
            var pm = clampInt(((s.pluckTextureMode === undefined) ? 1 : s.pluckTextureMode), 0, 3);
            var st = clampInt(((s.sectionStaging === undefined) ? 1 : s.sectionStaging), 0, 3);
            var sr = clampInt(((s.stereoRoomDepth === undefined) ? 1 : s.stereoRoomDepth), 0, 3);
            var off12 = ((((((cm & 3) | ((((hm & 3)) | 0) << (2))) | ((((bm & 3)) | 0) << (4))) | ((((pm & 3)) | 0) << (6))) | ((((st & 3)) | 0) << (8))) | ((((sr & 3)) | 0) << (10)));
            return (ZX1_BASE + off12);
          }
          function decodeZx12(codeIn) {
            /* @dqf:L377 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("ZX1 descriptor out of [57344..61439] range: " + String(codeIn)));
            }
            var c = cleanZero(Math.trunc(codeIn));
            if ((((c < ZX1_BASE) || (c >= ZX1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("ZX1 descriptor out of [57344..61439] range: " + c));
            }
            var off = (c - ZX1_BASE);
            return { "code": c, "celloMode": (off & 3), "hammondMode": ((((off) >>> 0) >>> (2)) & 3), "bassArticMode": ((((off) >>> 0) >>> (4)) & 3), "pluckTextureMode": ((((off) >>> 0) >>> (6)) & 3), "sectionStaging": ((((off) >>> 0) >>> (8)) & 3), "stereoRoomDepth": ((((off) >>> 0) >>> (10)) & 3) };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L399 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeZx12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < ZX1_BASE) || (c >= ZX1_LIMIT))) {
              throw new RangeError("packPatchHex expects ZX1 code in [57344..61439].");
            }
            var tag = crc16Zx1(c);
            return (((("ZX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, b) {
            /* @dqf:L410 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= ZX1_BASE) && (w < ZX1_LIMIT)) && (crc16Zx1(w) === t));
          }
          function unpackAndHealPatchHex(patchStr) {
            /* @dqf:L418 [= MESH] */
            var _ctx_unpackAndHealPatchHex = {};
            var clean = extractCleanPatchHex8(patchStr, "ZX1");
            if ((clean.length !== 8)) {
              var d0 = encodeZx12(ZX_PRESETS_6[0].spec);
              var dec0 = decodeZx12(d0);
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
              var df = encodeZx12(ZX_PRESETS_6[0].spec);
              var decF = decodeZx12(df);
              return { "ok": false, "valid": 0, "healed": false, "code": df, "spec": decF, "decoded": decF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var word = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var decW = decodeZx12(word);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": word, "spec": decW, "decoded": decW, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(word) };
          }
          function getPresetById(idIn) {
            /* @dqf:L455 [= MESH] */
            var key = String((idIn || ""));
            for (var i = 0; i < ZX_PRESETS_6.length; i++) {
              if ((ZX_PRESETS_6[i].id === key)) {
                return ZX_PRESETS_6[i];
              }
            }
            return ZX_PRESETS_6[0];
          }
          function peelSpecimenEssence(rawDescIn) {
            /* @dqf:L467 [= MESH] */
            var s = String((rawDescIn || "")).toLowerCase();
            var hasPizz = hasAnyWordCiV3(s, ["pizz", "pizzicato"]);
            var hasQuartet = hasAnyWordCiV3(s, ["fourvoices", "ensemble", "doubled", "quartet"]);
            var hasCello = ((hasPizz || hasQuartet) || hasAnyWordCiV3(s, ["cello", "bowed", "strings"]));
            var hasHammond = hasAnyWordCiV3(s, ["hammond", "organ", "leslie", "drawbar"]);
            var hasDropBass = hasAnyWordCiV3(s, ["dropdirty", "gritty", "overdrive_bass"]);
            var hasPickBass = hasAnyWordCiV3(s, ["picked", "pickedclassic", "palm_muted_eighths", "plectrum"]);
            var hasBanjo = hasAnyWordCiV3(s, ["banjo", "twang"]);
            var hasChorusPick = hasAnyWordCiV3(s, ["chorus_pick", "hook_pick"]);
            var hasPalmPluck = hasAnyWordCiV3(s, ["palm_mutes", "pluck", "clean_chords"]);
            var code = encodeZx12({ "celloMode": (hasPizz ? 3 : (hasQuartet ? 2 : (hasCello ? 1 : 0))), "hammondMode": (hasHammond ? (hasAnyWordCiV3(s, ["hardchords", "riff"]) ? 3 : 2) : 1), "bassArticMode": (hasDropBass ? 3 : (hasPickBass ? 2 : 1)), "pluckTextureMode": (hasBanjo ? 3 : (hasChorusPick ? 2 : (hasPalmPluck ? 1 : 0))), "sectionStaging": ((hasQuartet || hasHammond) ? 2 : 1), "stereoRoomDepth": (hasQuartet ? 3 : (hasHammond ? 1 : 1)) });
            return { "zxCode12": code, "zxHex": packPatchHex(code), "unityPartitionBps": [5858, 2426, 1005, 711], "decoded": decodeZx12(code) };
          }
          function planBarChamberCue(zxCodeIn, barCtxIn, seedU32In) {
            /* @dqf:L491 [= MESH] */
            var cfg = (((((typeof (zxCodeIn)) === "number") && (zxCodeIn >= ZX1_BASE)) && (zxCodeIn < ZX1_LIMIT)) ? decodeZx12(zxCodeIn) : decodeZx12(encodeZx12((zxCodeIn || ZX_PRESETS_6[0].spec))));
            var ctx = (barCtxIn || {});
            var barIdx = Math.max(0, cleanZero(Math.trunc((ctx.barIdx || 0))));
            var secKind = String((ctx.secKind || "verse1"));
            var isLoud = Boolean(ctx.loud);
            var pulses = Math.max(4, cleanZero(Math.trunc((ctx.pulses || 8))));
            var outroStage = String((ctx.outroStage || "none"));
            var introStage = String((ctx.introStage || "none"));
            var mix = prngPort.ops.mixU32((((((seedU32In) >>> 0) ^ ((barIdx + 1) * 2246822519))) >>> 0));
            if (((((cfg.celloMode === 0) && (cfg.hammondMode === 0)) && (cfg.bassArticMode === 0)) && (cfg.pluckTextureMode === 0))) {
              return { "active": false, "zxCode12": cfg.code, "useCello": false, "celloPizz": false, "useHammond": false, "leslieFast": false, "bassArtic": 0, "usePluck": false, "celloGainPct": 0, "hammondGainPct": 0, "pluckGainPct": 0, "pluckMask": 0 };
            }
            var isIntro = (secKind === "intro");
            var isVerse = ((secKind === "verse1") || (secKind === "verse2"));
            var isPre = (secKind === "prechorus");
            var isBridgeOrBreak = ((secKind === "bridge") || (secKind === "breakdown"));
            var isClimaxChorus = (((secKind === "chorus2") || (secKind === "chorus3")) || (secKind === "climax"));
            var isAnyChorus = (isLoud && (((secKind === "chorus1") || isClimaxChorus) || (secKind === "postchorus")));
            var isOutro = (secKind === "outro");
            var isChokeOutro = ((outroStage === "riff_breakdown_choke") || (outroStage === "syncopated_chug_tag"));
            var useCello = false;
            var celloPizz = false;
            if (((cfg.celloMode > 0) && (!isChokeOutro))) {
              if ((((introStage === "cello_noir_swell") || (outroStage === "chamber_cello_fade")) || (outroStage === "quiet_clean_deconstruct"))) {
                useCello = true;
              } else if ((((cfg.celloMode === 3) && isVerse) && (!isLoud))) {
                useCello = ((cfg.sectionStaging >= 2) || ((barIdx & 1) === 0));
                celloPizz = true;
              } else if (((isBridgeOrBreak || isOutro) || ((isIntro && (!isLoud)) && (cfg.sectionStaging >= 1)))) {
                useCello = true;
              } else if ((isClimaxChorus && (cfg.sectionStaging >= 1))) {
                useCello = true;
              } else if ((isAnyChorus && (cfg.sectionStaging >= 2))) {
                useCello = true;
              }
            }
            var useHammond = false;
            if (((cfg.hammondMode > 0) && (!isChokeOutro))) {
              if (((outroStage === "organ_tube_letring") || (outroStage === "pedal_drone_fade"))) {
                useHammond = true;
              } else if ((cfg.sectionStaging === 0)) {
                useHammond = (isBridgeOrBreak || isClimaxChorus);
              } else if ((cfg.sectionStaging === 1)) {
                useHammond = ((isClimaxChorus || (isBridgeOrBreak && isLoud)) || (isPre && ((barIdx & 1) === 1)));
              } else {
                useHammond = (((isAnyChorus || isBridgeOrBreak) || isPre) || (isOutro && (outroStage !== "quiet_clean_deconstruct")));
              }
            }
            var leslieFast = Boolean(((cfg.hammondMode >= 2) && (isLoud || isClimaxChorus)));
            var bassArtic = cfg.bassArticMode;
            if ((cfg.bassArticMode === 1)) {
              bassArtic = (isLoud ? 2 : 1);
            }
            var usePluck = false;
            if (((cfg.pluckTextureMode > 0) && (!isChokeOutro))) {
              if ((cfg.pluckTextureMode === 2)) {
                usePluck = (isAnyChorus || (isPre && (cfg.sectionStaging >= 2)));
              } else if ((cfg.pluckTextureMode === 3)) {
                usePluck = (((!isLoud) && (((isIntro || isVerse) || isBridgeOrBreak) || isOutro)) || ((cfg.sectionStaging >= 3) && isAnyChorus));
              } else {
                usePluck = ((!isLoud) && ((isVerse || isPre) || isBridgeOrBreak));
              }
            }
            var pMask = PLUCK_MASKS_4[((((mix) >>> 0) >>> (3)) & 3)];
            if ((pulses > 8)) {
              pMask = (pMask | ((((pMask & 15)) | 0) << (8)));
            }
            return { "active": Boolean((((useCello || useHammond) || (bassArtic > 0)) || usePluck)), "zxCode12": cfg.code, "useCello": useCello, "celloPizz": celloPizz, "useHammond": useHammond, "leslieFast": leslieFast, "bassArtic": bassArtic, "usePluck": usePluck, "celloGainPct": (celloPizz ? 30 : (isLoud ? 26 : 32)), "hammondGainPct": (isLoud ? 25 : 22), "pluckGainPct": ((cfg.pluckTextureMode === 3) ? 26 : (isLoud ? 22 : 27)), "pluckMask": pMask };
          }
          function renderChamberCelloInt24(freqTenthsArr, durationMsIn, zxCodeIn, isPizzIn, gainBpsIn, seedU32In) {
            /* @dqf:L590 [= MESH] */
            var coreOps = corePort.ops;
            var oscOps = oscPort.ops;
            var cfg = (((((typeof (zxCodeIn)) === "number") && (zxCodeIn >= ZX1_BASE)) && (zxCodeIn < ZX1_LIMIT)) ? decodeZx12(zxCodeIn) : decodeZx12(encodeZx12((zxCodeIn || ZX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 900), 90, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var isPizz = Boolean(isPizzIn);
            var gainBps = clampInt((gainBpsIn || 7400), 800, 9800);
            var microIdx = (isPizz ? 3 : clampIntV3(((cfg.celloMode === 0) ? 1 : cfg.celloMode), 1, 2));
            var celloMicro = ZX_CELLO_MICRO_4[microIdx];
            var pluckNode = (celloMicro & 15);
            var dampSlope = ((((celloMicro) >>> 0) >>> (4)) & 3);
            var baseAtkSmp = ((((celloMicro) >>> 0) >>> (6)) & 4095);
            var bodyFQ10 = ((((celloMicro) >>> 0) >>> (18)) & 255);
            var rosinGainQ10 = (((((celloMicro) >>> 0) >>> (26)) & 31) * 8);
            var maxVoices = (((cfg.celloMode === 1) && (!isPizz)) ? Math.min(2, nIn) : nIn);
            var voiceBuses = new Array(maxVoices);
            var slipRotors = new Array(maxVoices);
            var s76State = new Int32Array(maxVoices);
            var panL = new Int32Array(maxVoices);
            var panR = new Int32Array(maxVoices);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 1357924681)) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            var effAtkSmp = (isPizz ? baseAtkSmp : Math.min(cleanZero(Math.trunc((nSamples) / 3)), baseAtkSmp));
            var susTau = (isPizz ? 14000 : 180000);
            for (var v = 0; v < maxVoices; v++) {
              var srcIdx = (((cfg.celloMode === 1) && (nIn > 2)) ? ((nIn - maxVoices) + v) : v);
              var fT = Math.max(680, cleanZero(Math.trunc((freqTenthsArr[srcIdx] || 1470))));
              if (((cfg.celloMode === 1) && (!isPizz))) {
                var _wbCap_2 = 1048576, _wbCnt_2 = 0;
                while ((fT < 1450)) {
                  if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                  fT = (fT * 2);
                }
                var _wbCap_3 = 1048576, _wbCnt_3 = 0;
                while ((fT > 4400)) {
                  if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                  fT = cleanZero(Math.trunc((fT) / 2));
                }
              } else {
                if (((v === 0) && (fT >= 1460))) {
                  fT = cleanZero(Math.trunc((fT) / 2));
                }
                var _wbCap_4 = 1048576, _wbCnt_4 = 0;
                while ((fT < 740)) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  fT = (fT * 2);
                }
                var _wbCap_5 = 1048576, _wbCnt_5 = 0;
                while ((fT > 3800)) {
                  if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                  fT = cleanZero(Math.trunc((fT) / 2));
                }
              }
              var detCents = (((!isPizz) && (cfg.stereoRoomDepth >= 1)) ? (((v & 1) === 0) ? (-4) : 4) : 0);
              var effFt = clampIntV3(cleanZero(Math.trunc(((fT * (1731 + detCents))) / 1731)), 300, 12000);
              rng = prngPort.stepFwd(rng);
              var vSalt = ((((rng ^ ((v + 1) * 40503))) >>> 0) || 2654435769);
              voiceBuses[v] = stringPort.encode({ "frameTag": "BASE_STRING_CMD", "freqTenths": effFt, "nSamples": nSamples, "sampleRate": SAMPLE_RATE, "pluckNode": pluckNode, "dampingSlope": dampSlope, "attackSamples": Math.max(12, effAtkSmp), "attackTau": (isPizz ? 1320 : Math.max(3600, (effAtkSmp * 2))), "sustainTau": susTau, "pickAirGainQ10": (isPizz ? 280 : 64), "cissStrokeDir": (((v & 1) === 0) ? 1 : (-1)), "gainQ10": 1024, "saltU32": vSalt });
              var slipRat = coreOps.hzTenthsToTickRatio((effFt * 3), SAMPLE_RATE);
              slipRotors[v] = oscOps.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": slipRat.ratioNum, "ratioDen": slipRat.ratioDen });
              s76State[v] = (v % 3);
              var seatPan = ((maxVoices === 1) ? 0 : ((v === 0) ? (-220) : ((v === 1) ? 220 : ((v === 2) ? (-340) : 340))));
              panL[v] = (740 - seatPan);
              panR[v] = (740 + seatPan);
            }
            var relSamples = (isPizz ? cleanZero(Math.trunc(((SAMPLE_RATE * 24)) / 1000)) : Math.min(cleanZero(Math.trunc((nSamples) / 3)), cleanZero(Math.trunc(((SAMPLE_RATE * 90)) / 1000))));
            var normDiv = (960 + ((maxVoices - 1) * 460));
            var bodyStL = [0, 0, 0, 0, 0, 0];
            var bodyStR = [0, 0, 0, 0, 0, 0];
            var bridgeStL = [0, 0, 0, 0, 0, 0];
            var bridgeStR = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var dcLp2 = [0, 0];
            var remCel4 = [0, 0, 0, 0];
            var env20 = 1048576;
            var bridgeFQ10 = (isPizz ? 92 : 126);
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var sumL = 0;
              var sumR = 0;
              for (var c = 0; c < maxVoices; c++) {
                var vBus = voiceBuses[c];
                var baseA = cleanZero(Math.trunc((vBus.railA[i]) / 4));
                var baseB = cleanZero(Math.trunc((vBus.railB[i]) / 6));
                if (((!isPizz) && (rosinGainQ10 > 0))) {
                  var prevRot = slipRotors[c];
                  var prevY = prevRot.y;
                  var nxtRot = oscPort.stepFwd(prevRot);
                  slipRotors[c] = nxtRot;
                  if (((prevY < 0) && (nxtRot.y >= 0))) {
                    s76State[c] = ((s76State[c] + 1) % 3);
                  }
                  var stIdx = s76State[c];
                  var stickA = ZX_S76_STICK3_A[stIdx];
                  var stickB = ZX_S76_STICK3_B[stIdx];
                  var rosinShear = cleanZero(Math.trunc((((baseA * stickA) * rosinGainQ10)) / 4096));
                  var rosinSide = cleanZero(Math.trunc((((baseB * stickB) * rosinGainQ10)) / 4096));
                  baseA += rosinShear;
                  baseB += rosinSide;
                }
                sumL += cleanZero(Math.trunc((((baseA + baseB) * panL[c])) / 1024));
                sumR += cleanZero(Math.trunc((((baseA - baseB) * panR[c])) / 1024));
              }
              var rawL = truncDivV3((sumL * 1024), normDiv);
              var rawR = truncDivV3((sumR * 1024), normDiv);
              stepSvfChamberZxInto(rawL, bodyStL, svfBlk8, bodyFQ10, 480);
              stepSvfChamberZxInto(rawR, bodyStR, svfBlk8, (bodyFQ10 + 1), 480);
              stepSvfChamberZxInto(rawL, bridgeStL, svfBlk8, bridgeFQ10, 580);
              stepSvfChamberZxInto(rawR, bridgeStR, svfBlk8, (bridgeFQ10 + 3), 580);
              var bLpL = cleanZero(Math.trunc(((bodyStL[1] * 680)) / 1024));
              var bBpL = cleanZero(Math.trunc(((bodyStL[0] * (isPizz ? 160 : 280))) / 1024));
              var brBpL = cleanZero(Math.trunc(((bridgeStL[0] * 240)) / 1024));
              var resL = ((bLpL + bBpL) + brBpL);
              var bLpR = cleanZero(Math.trunc(((bodyStR[1] * 680)) / 1024));
              var bBpR = cleanZero(Math.trunc(((bodyStR[0] * (isPizz ? 160 : 280))) / 1024));
              var brBpR = cleanZero(Math.trunc(((bridgeStR[0] * 240)) / 1024));
              var resR = ((bLpR + bBpR) + brBpR);
              if (isPizz) {
                env20 = coreOps.stepEnvQ20(env20, 8900);
              } else {
                env20 = Math.max(262144, coreOps.stepEnvQ20(env20, 160000));
              }
              var rel10 = (((nSamples - i) < relSamples) ? truncDivV3(((nSamples - i) * 1024), Math.max(1, relSamples)) : 1024);
              var env10 = (((((((env20) >>> 0) >>> (10)) * rel10)) | 0) >> (10));
              var dcOutL = stepS89PoleZxInto(resL, dcLp2, remCel4, 0, 6);
              var dcOutR = stepS89PoleZxInto(resR, dcLp2, remCel4, 1, 6);
              var shapedL = cleanZero(Math.trunc(((dcOutL * env10)) / 1024));
              var shapedR = cleanZero(Math.trunc(((dcOutR * env10)) / 1024));
              var outL = clampInt(phiCarryDivZxInto((shapedL * gainBps), 4400, remCel4, 2), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(phiCarryDivZxInto((shapedR * gainBps), 4400, remCel4, 3), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderHammondLeslieInt24(freqTenthsArr, durationMsIn, zxCodeIn, leslieFastIn, gainBpsIn, seedU32In) {
            /* @dqf:L757 [= MESH] */
            var coreOps = corePort.ops;
            var oscOps = oscPort.ops;
            var cfg = (((((typeof (zxCodeIn)) === "number") && (zxCodeIn >= ZX1_BASE)) && (zxCodeIn < ZX1_LIMIT)) ? decodeZx12(zxCodeIn) : decodeZx12(encodeZx12((zxCodeIn || ZX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 900), 90, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var gainBps = clampInt((gainBpsIn || 7200), 800, 9800);
            var drawMicro = ZX_B3_DRAWBAR_MICRO_4[cfg.hammondMode];
            var w16 = (drawMicro & 15);
            var w8 = ((((drawMicro) >>> 0) >>> (4)) & 15);
            var w53 = ((((drawMicro) >>> 0) >>> (8)) & 15);
            var w4 = ((((drawMicro) >>> 0) >>> (12)) & 15);
            var w223 = ((((drawMicro) >>> 0) >>> (16)) & 15);
            var w2 = ((((drawMicro) >>> 0) >>> (20)) & 15);
            var drawNorm = Math.max(8, (((((w16 + w8) + w53) + w4) + w223) + w2));
            var twRotors = new Array(nIn);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 2049581733)) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            for (var v = 0; v < nIn; v++) {
              var fT = Math.max(800, cleanZero(Math.trunc((freqTenthsArr[v] || 2200))));
              var _wbCap_6 = 1048576, _wbCnt_6 = 0;
              while ((fT < 1650)) {
                if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                fT = (fT * 2);
              }
              var _wbCap_7 = 1048576, _wbCnt_7 = 0;
              while ((fT > 6400)) {
                if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              var subFt = Math.max(400, cleanZero(Math.trunc((fT) / 2)));
              var twRat = coreOps.hzTenthsToTickRatio(subFt, SAMPLE_RATE);
              var twSt = oscOps.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": twRat.ratioNum, "ratioDen": twRat.ratioDen });
              rng = prngPort.stepFwd(rng);
              var warmSteps = (prngPort.ops.mixU32(rng) & 31);
              for (var ws = 0; ws < warmSteps; ws++) {
                twSt = oscPort.stepFwd(twSt);
              }
              twRotors[v] = twSt;
            }
            var fastHorn = Boolean((leslieFastIn || (cfg.hammondMode >= 2)));
            var hornHzTenths = (fastHorn ? 64 : 10);
            var hornRat = coreOps.hzTenthsToTickRatio(hornHzTenths, SAMPLE_RATE);
            var hornRot = oscOps.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": hornRat.ratioNum, "ratioDen": hornRat.ratioDen });
            var clickEnv20 = ((cfg.hammondMode === 3) ? 820000 : 380000);
            var dopplerRing = new Int32Array(64);
            var dopPtr = 0;
            var cabStL = [0, 0, 0, 0, 0, 0];
            var cabStR = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var woodLp4 = [0, 0, 0, 0];
            var remB3_6 = [0, 0, 0, 0, 0, 0];
            var atkSamples = cleanZero(Math.trunc(((SAMPLE_RATE * 14)) / 1000));
            var relSamples = Math.min(cleanZero(Math.trunc((nSamples) / 3)), cleanZero(Math.trunc(((SAMPLE_RATE * 46)) / 1000)));
            var chordNorm = (980 + ((nIn - 1) * 430));
            var dopplerDepth10 = (fastHorn ? (12 * 1024) : (4 * 1024));
            var cutSwing = (fastHorn ? 32 : 12);
            var amSwing = (fastHorn ? 180 : 68);
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var monoAcc = 0;
              for (var k = 0; k < nIn; k++) {
                var rSt = oscPort.stepFwd(twRotors[k]);
                twRotors[k] = rSt;
                var s1 = floorDivPow2V3(rSt.sinQ24, 16384);
                var c1 = floorDivPow2V3(rSt.cosQ24, 16384);
                var s2 = floorDivPow2V3(((2 * s1) * c1), 1024);
                var c2 = floorDivPow2V3(((c1 * c1) - (s1 * s1)), 1024);
                var s1c2 = (s1 * c2);
                var c1s2 = (c1 * s2);
                var s3 = floorDivPow2V3((s1c2 + c1s2), 1024);
                var s4 = floorDivPow2V3(((2 * s2) * c2), 1024);
                var c4 = floorDivPow2V3(((c2 * c2) - (s2 * s2)), 1024);
                var s4c2 = (s4 * c2);
                var c4s2 = (c4 * s2);
                var s6 = floorDivPow2V3((s4c2 + c4s2), 1024);
                var s8 = floorDivPow2V3(((2 * s4) * c4), 1024);
                var twSum = ((((((s1 * w16) + (s2 * w8)) + (s3 * w53)) + (s4 * w4)) + (s6 * w223)) + (s8 * w2));
                monoAcc += truncDivV3((twSum * 2400), drawNorm);
              }
              var normMono = truncDivV3((monoAcc * 1024), chordNorm);
              if ((clickEnv20 > 2048)) {
                rng = prngPort.stepFwd(rng);
                var clk = (((prngPort.ops.mixU32(rng) & 1023) - 512) * 3);
                normMono += ((((clk * (((clickEnv20) >>> 0) >>> (10)))) | 0) >> (10));
                clickEnv20 = coreOps.stepEnvQ20(clickEnv20, 260);
              }
              var sat = normMono;
              if ((cfg.hammondMode === 3)) {
                var driven = cleanZero(Math.trunc(((normMono * 7)) / 4));
                sat = truncDivV3((driven * 4600000), (2600000 + Math.abs(driven)));
              }
              dopplerRing[dopPtr] = sat;
              hornRot = oscPort.stepFwd(hornRot);
              var lfoSin10 = floorDivPow2V3(hornRot.sinQ24, 16384);
              var lfoCos10 = floorDivPow2V3(hornRot.cosQ24, 16384);
              var dL10 = clampIntV3(((24 * 1024) + cleanZero(Math.trunc(((dopplerDepth10 * lfoSin10)) / 1024))), 2048, (56 * 1024));
              var dR10 = clampIntV3(((24 * 1024) + cleanZero(Math.trunc(((dopplerDepth10 * lfoCos10)) / 1024))), 2048, (56 * 1024));
              var dIntL = (((dL10) >>> 0) >>> (10));
              var dFracL = (dL10 & 1023);
              var dIntR = (((dR10) >>> 0) >>> (10));
              var dFracR = (dR10 & 1023);
              var yL0 = dopplerRing[(((dopPtr - dIntL) + 64) & 63)];
              var yL1 = dopplerRing[(((dopPtr - (dIntL + 1)) + 64) & 63)];
              var yR0 = dopplerRing[(((dopPtr - dIntR) + 64) & 63)];
              var yR1 = dopplerRing[(((dopPtr - (dIntR + 1)) + 64) & 63)];
              var dopL = (yL0 + floorDivPow2V3(((yL1 - yL0) * dFracL), 1024));
              var dopR = (yR0 + floorDivPow2V3(((yR1 - yR0) * dFracR), 1024));
              dopPtr = ((dopPtr + 1) & 63);
              var cutL = (144 + cleanZero(Math.trunc(((lfoSin10 * cutSwing)) / 1024)));
              var cutR = (144 + cleanZero(Math.trunc(((lfoCos10 * cutSwing)) / 1024)));
              stepSvfChamberZxInto(dopL, cabStL, svfBlk8, cutL, 680);
              stepSvfChamberZxInto(dopR, cabStR, svfBlk8, cutR, 680);
              var amL = (848 + cleanZero(Math.trunc(((lfoSin10 * amSwing)) / 1024)));
              var amR = (848 + cleanZero(Math.trunc(((lfoCos10 * amSwing)) / 1024)));
              var hornL = cleanZero(Math.trunc((((cabStL[1] + cleanZero(Math.trunc(((cabStL[0] * 140)) / 1024))) * amL)) / 1024));
              var hornR = cleanZero(Math.trunc((((cabStR[1] + cleanZero(Math.trunc(((cabStR[0] * 140)) / 1024))) * amR)) / 1024));
              stepS89PoleZxInto(hornL, woodLp4, remB3_6, 0, 390);
              stepS89PoleZxInto(hornR, woodLp4, remB3_6, 1, 390);
              var dcOutL = stepS89PoleZxInto(woodLp4[0], woodLp4, remB3_6, 2, 6);
              var dcOutR = stepS89PoleZxInto(woodLp4[1], woodLp4, remB3_6, 3, 6);
              var atk10 = ((i < atkSamples) ? truncDivV3((i * 1024), Math.max(1, atkSamples)) : 1024);
              var rel10 = (((nSamples - i) < relSamples) ? truncDivV3(((nSamples - i) * 1024), Math.max(1, relSamples)) : 1024);
              var env10 = ((((atk10 * rel10)) | 0) >> (10));
              var shapedL = cleanZero(Math.trunc(((dcOutL * env10)) / 1024));
              var shapedR = cleanZero(Math.trunc(((dcOutR * env10)) / 1024));
              var outL = clampInt(phiCarryDivZxInto((shapedL * gainBps), 4800, remB3_6, 4), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(phiCarryDivZxInto((shapedR * gainBps), 4800, remB3_6, 5), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderPickedRockBassNoteInt24(freqTenthsIn, durationMsIn, articModeIn, gainBpsIn, seedU32In) {
            /* @dqf:L913 [= MESH] */
            var coreOps = corePort.ops;
            var oscOps = oscPort.ops;
            var durMs = clampInt((durationMsIn || 240), 40, 4000);
            var nSamples = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var artic = clampInt(((articModeIn === undefined) ? 2 : articModeIn), 0, 3);
            var gainBps = clampInt((gainBpsIn || 7400), 800, 9600);
            var fT = Math.max(360, cleanZero(Math.trunc((freqTenthsIn || 735))));
            var _wbCap_8 = 1048576, _wbCnt_8 = 0;
            while ((fT > 1480)) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              fT = cleanZero(Math.trunc((fT) / 2));
            }
            var _wbCap_9 = 1048576, _wbCnt_9 = 0;
            while ((fT < 380)) {
              if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
              fT = (fT * 2);
            }
            var svSpecMicro = ZX_BASS_SVSPEC_4[artic];
            var svCode = svPort.encode({ "ampTopology": (svSpecMicro & 3), "cabRecoil": ((((svSpecMicro) >>> 0) >>> (2)) & 3), "pickClank": ((((svSpecMicro) >>> 0) >>> (4)) & 3), "sustainGear": ((((svSpecMicro) >>> 0) >>> (6)) & 3), "tubeCushion": ((((svSpecMicro) >>> 0) >>> (8)) & 3), "stereoField": 0 });
            var trimMicro = ZX_BASS_TRIM_4[artic];
            var subTrimQ10 = (trimMicro & 1023);
            var clankBoostQ10 = ((((trimMicro) >>> 0) >>> (10)) & 1023);
            var clankFQ10 = ((((trimMicro) >>> 0) >>> (20)) & 255);
            var ratBass = coreOps.hzTenthsToTickRatio(fT, SAMPLE_RATE);
            var tunedBass = oscOps.tuneRotor({ "frameTag": "ROTOR_RATIO_CMD", "ratioNum": ratBass.ratioNum, "ratioDen": ratBass.ratioDen });
            var wCar = clampIntV3(tunedBass.wQ24, 16, 26000000);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 1773991245)) >>> 0);
            var hitPhase0 = (prngPort.ops.mixU32(rng) & 3);
            var strikeRes = svPort.stepFwd({ "frameTag": "SV1_ORBIT_STATE", "svCode": svCode, "wCar": wCar, "xc": 0, "yc": 0, "xb": 0, "yb": 0, "xm": 0, "ym": 0, "xe": 8388608, "ye": 0, "gearRem": 0, "strikerVel": 6291456, "hitPhase": hitPhase0, "ageTicks": 0, "tapLinear": 0, "outL": 0, "outR": 0, "outMid": 0 });
            var svSt = (strikeRes.state ? strikeRes.state : strikeRes);
            var clankSt6 = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var poleLp2 = [0, 0];
            var remBass3 = [0, 0, 0];
            var relSamples = Math.min(cleanZero(Math.trunc((nSamples) / 3)), cleanZero(Math.trunc(((SAMPLE_RATE * 16)) / 1000)));
            var env20 = 1048576;
            var envTau = ((artic === 1) ? 5600 : 28000);
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              if ((i > 0)) {
                svSt = svPort.stepFwd(svSt);
              }
              var rawMid = svSt.outMid;
              var midHigh = stepS89PoleZxInto(rawMid, poleLp2, remBass3, 0, 18);
              var subLow = cleanZero(Math.trunc(((poleLp2[0] * subTrimQ10)) / 1024));
              stepSvfChamberZxInto(midHigh, clankSt6, svfBlk8, clankFQ10, 360);
              var clankPresence = cleanZero(Math.trunc(((clankSt6[0] * clankBoostQ10)) / 1024));
              var combined = ((subLow + midHigh) + clankPresence);
              env20 = coreOps.stepEnvQ20(env20, envTau);
              var atk10 = ((i < 32) ? cleanZero(Math.trunc(((i * 1024)) / 32)) : 1024);
              var rel10 = (((nSamples - i) < relSamples) ? truncDivV3(((nSamples - i) * 1024), Math.max(1, relSamples)) : 1024);
              var env10 = (((((((((((env20) >>> 0) >>> (10)) * atk10)) | 0) >> (10)) * rel10)) | 0) >> (10));
              var dcOut = stepS89PoleZxInto(combined, poleLp2, remBass3, 1, 6);
              var shaped = cleanZero(Math.trunc(((dcOut * env10)) / 1024));
              var outS = clampInt(phiCarryDivZxInto((shaped * gainBps), 10000, remBass3, 2), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outS;
              pcmR[i] = outS;
              var mag = Math.abs(outS);
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderSyncopatedPluckBarInt24(freqTenthsArr, durationMsIn, pulsesIn, zxCodeIn, maskIn, gainBpsIn, seedU32In) {
            /* @dqf:L1014 [= MESH] */
            var coreOps = corePort.ops;
            var cfg = (((((typeof (zxCodeIn)) === "number") && (zxCodeIn >= ZX1_BASE)) && (zxCodeIn < ZX1_LIMIT)) ? decodeZx12(zxCodeIn) : decodeZx12(encodeZx12((zxCodeIn || ZX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 800), 90, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var mode = clampInt((cfg.pluckTextureMode || 1), 1, 3);
            var pulses = clampInt((pulsesIn || 8), 2, 16);
            var pulseSamples = Math.max(384, truncDivV3(nSamples, pulses));
            var gainBps = clampInt((gainBpsIn || 7200), 800, 9600);
            var hitMask = ((maskIn && (maskIn > 0)) ? cleanZero(Math.trunc(maskIn)) : 149);
            var pluckMicro = ZX_PLUCK_MICRO_4[mode];
            var pluckNode = (pluckMicro & 15);
            var dampSlope = ((((pluckMicro) >>> 0) >>> (4)) & 3);
            var pickAirQ10 = (((((pluckMicro) >>> 0) >>> (6)) & 255) * 4);
            var bodyCutQ10 = ((((pluckMicro) >>> 0) >>> (14)) & 255);
            var bodyQQ10 = (((((pluckMicro) >>> 0) >>> (22)) & 511) * 2);
            var tauDecay = ZX_PLUCK_TAU_4[mode];
            var noteLen = Math.min(19200, Math.max(512, (pulseSamples * 2)));
            var pluckBuses = new Array(nIn);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 991827365)) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            for (var v = 0; v < nIn; v++) {
              var fT = Math.max(1100, cleanZero(Math.trunc((freqTenthsArr[v] || 2200))));
              var _wbCap_10 = 1048576, _wbCnt_10 = 0;
              while ((fT < ((mode === 2) ? 2600 : 1800))) {
                if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                fT = (fT * 2);
              }
              var _wbCap_11 = 1048576, _wbCnt_11 = 0;
              while ((fT > 8800)) {
                if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.chamber_rock_palette: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              rng = prngPort.stepFwd(rng);
              var vSalt = ((((rng ^ ((v + 1) * 65537))) >>> 0) || 2654435769);
              pluckBuses[v] = stringPort.encode({ "frameTag": "BASE_STRING_CMD", "freqTenths": clampIntV3(fT, 400, 24000), "nSamples": noteLen, "sampleRate": SAMPLE_RATE, "pluckNode": pluckNode, "dampingSlope": dampSlope, "attackSamples": 12, "attackTau": ((mode === 3) ? 920 : 1500), "sustainTau": ((mode === 3) ? 9600 : 28000), "pickAirGainQ10": pickAirQ10, "cissStrokeDir": (((v & 1) === 0) ? 1 : (-1)), "gainQ10": 1024, "saltU32": vSalt });
            }
            var resStL = [0, 0, 0, 0, 0, 0];
            var resStR = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var dcLp2 = [0, 0];
            var remPlk4 = [0, 0, 0, 0];
            var env20 = 0;
            var snapEnv20 = 0;
            var curSlot = (-1);
            var slotAge = 0;
            var activeVoiceIdx = 0;
            var chordNorm = (980 + ((nIn - 1) * 440));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var slot = Math.min((pulses - 1), truncDivV3(i, pulseSamples));
              if ((slot !== curSlot)) {
                curSlot = slot;
                slotAge = 0;
                var fires = ((mode === 2) ? true : (((((hitMask) >>> 0) >>> (slot)) & 1) === 1));
                if (fires) {
                  env20 = 1048576;
                  snapEnv20 = 1048576;
                  activeVoiceIdx = ((slot + (rng & 3)) % nIn);
                }
              } else {
                slotAge += 1;
              }
              if (((env20 <= 512) || (slotAge >= noteLen))) {
                pcmL[i] = 0;
                pcmR[i] = 0;
                continue;
              }
              var sigL = 0;
              var sigR = 0;
              if (((mode === 2) || (mode === 3))) {
                var pBus = pluckBuses[activeVoiceIdx];
                var wVal = cleanZero(Math.trunc((pBus.railA[slotAge]) / 4));
                var panAlt = (((curSlot & 1) === 0) ? 180 : (-180));
                sigL = cleanZero(Math.trunc(((wVal * (740 + panAlt))) / 1024));
                sigR = cleanZero(Math.trunc(((wVal * (740 - panAlt))) / 1024));
              } else {
                var acc = 0;
                for (var c = 0; c < nIn; c++) {
                  acc += cleanZero(Math.trunc((pluckBuses[c].railA[slotAge]) / 4));
                }
                var normC = truncDivV3((acc * 1024), chordNorm);
                sigL = cleanZero(Math.trunc(((normC * 820)) / 1024));
                sigR = cleanZero(Math.trunc(((normC * 680)) / 1024));
              }
              var cutQ10 = ((mode === 2) ? bodyCutQ10 : (bodyCutQ10 + (((((((snapEnv20) >>> 0) >>> (10)) * 104)) | 0) >> (10))));
              stepSvfChamberZxInto(sigL, resStL, svfBlk8, cutQ10, bodyQQ10);
              stepSvfChamberZxInto(sigR, resStR, svfBlk8, (cutQ10 + 3), bodyQQ10);
              var bodyL = ((mode === 3) ? (resStL[0] + cleanZero(Math.trunc(((resStL[1] * 420)) / 1024))) : (resStL[1] + cleanZero(Math.trunc(((resStL[0] * 320)) / 1024))));
              var bodyR = ((mode === 3) ? (resStR[0] + cleanZero(Math.trunc(((resStR[1] * 420)) / 1024))) : (resStR[1] + cleanZero(Math.trunc(((resStR[0] * 320)) / 1024))));
              env20 = coreOps.stepEnvQ20(env20, tauDecay);
              snapEnv20 = coreOps.stepEnvQ20(snapEnv20, 1200);
              var dcOutL = stepS89PoleZxInto(bodyL, dcLp2, remPlk4, 0, 6);
              var dcOutR = stepS89PoleZxInto(bodyR, dcLp2, remPlk4, 1, 6);
              var env10 = (((env20) >>> 0) >>> (10));
              var shapedL = cleanZero(Math.trunc(((dcOutL * env10)) / 1024));
              var shapedR = cleanZero(Math.trunc(((dcOutR * env10)) / 1024));
              var outL = clampInt(phiCarryDivZxInto((shapedL * gainBps), 5200, remPlk4, 2), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(phiCarryDivZxInto((shapedR * gainBps), 5200, remPlk4, 3), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function decodeZx12OrHex(codeOrHex) {
            /* @dqf:L1153 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeZx12(codeOrHex);
          }
          function verifyCompiledBrick() {
            var dChamber_svfChamber = chamber_svfChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_svfChamber = chamber_svfChamber.stepBusRev(dChamber_svfChamber);
            if (!DQF.deepEq(bChamber_svfChamber, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_svfChamber = false;
            try { chamber_svfChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_svfChamber = ef instanceof RangeError; }
            if (!threwFuse_svfChamber || chamber_svfChamber.inspectBus().tripped !== 1) return false;
            for (var c = ZX1_BASE; c < ZX1_LIMIT; c++) {
              var dec = decodeZx12(c);
              if (!((!((dec.code !== c) || (encodeZx12(dec) !== c))))) return false;
            }
            var refCode = encodeZx12(ZX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("ZX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = unpackAndHealPatchHex(badHex);
              if (!((!(((((!healed.ok) || (!healed.healed)) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var peeled = peelSpecimenEssence("WillowCreek Aquamarine StarsAndPaisley Moonshine Mustang cello_pizz hammond pickedclassic banjo");
            var ser = JSON.stringify(peeled);
            if (!((!hasAnySubCiV3(ser, ["willowcreek", "aquamarine", "starsandpaisley", "moonshine", "mustang"])))) return false;
            if (!((!((((peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1]) + peeled.unityPartitionBps[2]) + peeled.unityPartitionBps[3]) !== 10000)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((!(prngPort.stepRev(s1) !== s0)))) return false;
            var cueA = planBarChamberCue(refCode, { "barIdx": 0, "secKind": "verse1", "loud": false, "pulses": 8 }, s0);
            var diverged = false;
            var cur = s0;
            for (var w = 0; w < 8; w++) {
              cur = prngPort.stepFwd(cur);
              var cueB = planBarChamberCue(refCode, { "barIdx": 0, "secKind": "verse1", "loud": false, "pulses": 8 }, cur);
              if ((cueB.pluckMask !== cueA.pluckMask)) {
                diverged = true;
              }
            }
            var pcmCello = renderChamberCelloInt24([1470, 1838, 2205], 220, refCode, false, 7400, s0);
            var pcmQuartet = renderChamberCelloInt24([735, 1102, 1470, 2205], 220, encodeZx12(ZX_PRESETS_6[1].spec), false, 7400, s0);
            var pcmB3Chorale = renderHammondLeslieInt24([1470, 1838, 2205], 160, refCode, false, 7200, s0);
            var pcmB3 = renderHammondLeslieInt24([1470, 1838, 2205], 220, encodeZx12(ZX_PRESETS_6[2].spec), true, 7200, s1);
            var pcmBass0 = renderPickedRockBassNoteInt24(735, 180, 0, 7400, s0);
            var pcmBass1 = renderPickedRockBassNoteInt24(735, 180, 1, 7400, s0);
            var pcmBass = renderPickedRockBassNoteInt24(735, 180, 2, 7400, s0);
            var pcmBass3 = renderPickedRockBassNoteInt24(735, 180, 3, 7400, s0);
            var pcmPluck = renderSyncopatedPluckBarInt24([1470, 2205, 2940], 220, 4, encodeZx12(ZX_PRESETS_6[3].spec), 149, 7200, s0);
            if (!((!(((!pcmCello) || (pcmCello.peak <= 50000)) || (pcmCello.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmQuartet) || (pcmQuartet.peak <= 50000)) || (pcmQuartet.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmB3Chorale) || (pcmB3Chorale.peak <= 50000)) || (pcmB3Chorale.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmB3) || (pcmB3.peak <= 50000)) || (pcmB3.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmBass) || (pcmBass.peak <= 50000)) || (pcmBass.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmPluck) || (pcmPluck.peak <= 50000)) || (pcmPluck.peak > INT24_MAX))))) return false;
            var eSub0 = measureSub135EnergyZx(pcmBass0.pcmL);
            var eSub1 = measureSub135EnergyZx(pcmBass1.pcmL);
            var eSub2 = measureSub135EnergyZx(pcmBass.pcmL);
            var eSub3 = measureSub135EnergyZx(pcmBass3.pcmL);
            if (!((((eSub0 > 0) && (eSub1 <= eSub0)) && ((eSub2 <= eSub0) && (eSub3 <= eSub0))))) return false;
            var revStZx = [0, 0, 0, 0, 0, 0];
            var revBlkZx = new Int32Array(8);
            var hpHistZx = new Int32Array(32);
            var xHistZx = new Int32Array(32);
            var poleLpZx = [0];
            var poleRemZx = [0];
            var poleEHistZx = new Int32Array(32);
            for (var rzi = 0; rzi < 32; rzi++) {
              var xSmpZx = (((rzi * 3571) - 49000) * 19);
              xHistZx[rzi] = xSmpZx;
              stepSvfChamberZxInto(xSmpZx, revStZx, revBlkZx, 144, 680);
              hpHistZx[rzi] = revStZx[5];
              poleEHistZx[rzi] = stepS89PoleZxInto(xSmpZx, poleLpZx, poleRemZx, 0, 18);
            }
            for (var rzj = 31; rzj >= 0; rzj--) {
              var xRecZx = stepSvfChamberZxRevInto(hpHistZx[rzj], revStZx, revBlkZx, 144, 680);
              var xPoleRecZx = stepS89PoleZxRevInto(poleEHistZx[rzj], poleLpZx, poleRemZx, 0, 18);
              if (!(((xRecZx === xHistZx[rzj]) && (xPoleRecZx === xHistZx[rzj])))) return false;
            }
            if (!((diverged && (CEIL_SQ53 === 94906265)))) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_svfChamber,
            stepBusRev: pubStepBusRev_svfChamber,
            stepBlockFwd: pubStepBlockFwd_svfChamber,
            stepBlockRev: pubStepBlockRev_svfChamber,
            inspectBus: pubInspectBus_svfChamber,
            ZX1_BASE: ZX1_BASE,
            ZX1_SPAN: ZX1_SPAN,
            ZX_PRESETS_6: ZX_PRESETS_6,
            encodeZx12: encodeZx12,
            decodeZx12: decodeZx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarChamberCue: planBarChamberCue,
            renderChamberCelloInt24: renderChamberCelloInt24,
            renderHammondLeslieInt24: renderHammondLeslieInt24,
            renderPickedRockBassNoteInt24: renderPickedRockBassNoteInt24,
            renderSyncopatedPluckBarInt24: renderSyncopatedPluckBarInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeZx12,
            decode: decodeZx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_chamber_palette);
    })();

    return DQF;
  }

  install_music_chamber_palette._dqfInstallId = "install_music_chamber_palette";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_chamber_palette);
  }
  if (root && root.DQF) {
    root.DQF.install_music_chamber_palette = install_music_chamber_palette;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_chamber_palette: install_music_chamber_palette };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
