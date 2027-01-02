/* @dqf-generated-from src/dqf/music_acoustic_unplugged.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_acoustic_unplugged.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_acoustic_unplugged.cart.dqf
 * Bricks (1): dqf.acoustic_unplugged
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_acoustic_unplugged(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0096540:A295:094:19914";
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
        id: "dqf.acoustic_unplugged",
        kind: "codec",
        requires: ["dqf.prng_weyl", "dqf.music_core", "dqf.base_string", "dqf.poly_string_deck"],
        legacyAlias: "acousticUnplugged",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit YX1 Acoustic Unplugged & Dynamic Contrast Brick (53248..57343): synthesizes dual-chamber 104 Hz Helmholtz + 218 Hz Sitka spruce acoustic dreadnought strums, chuggy open-5ths rock acoustic, fingerpicked steel, nylon bell harmonics, 12-string 2:1 octave jangle, felt noir soft piano, and wide 3781 bps mosh-pit chug contrast strictly through dqf.poly_string_deck / dqf.base_string and [S89] s27_svf_chamber with zero static wavetables.",
          in: "12-bit YX1 spec {unpluggedRole, acousticBody, jangleAndCourse, noirKeysBlend, heavyContrastMode, micWoodAir} or bar synthesis request",
          out: "Bijective YX1 integer [53248..57343], 32-bit 1-bit self-healing YX1 hex, zero-echo scrubbed instrument essence & 48 kHz signed int24 stereo PCM",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S21", "S23", "S27", "S31", "S33", "S36", "S38", "S89"],
          title: "12-Bit Acoustic Unplugged Dreadnought, Felt-Noir Piano, Jangle & Mosh-Pit Contrast Cartridge (YX1)",
          specRef: "ESSENCE-01",
          patch: {"prefix": "YX1", "base": 53248, "span": 4096, "fields": [["unpluggedRole", 2], ["acousticBody", 2], ["jangleAndCourse", 2], ["noirKeysBlend", 2], ["heavyContrastMode", 2], ["micWoodAir", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeYx12 (CLASS-17), maintain 4096-state bijection across [53248..57343], and repair all 32/32 MSB-first 1-bit YX1 flips.", "Route string/piano voices strictly through dqf.poly_string_deck / dqf.base_string + [S89] s27_svf_chamber (104 Hz Helmholtz + 218 Hz Sitka plate, earlyHfBps >= 2 * lateHfBps, 0 wavetable/FIR LUTs, 0 un-carried IIR poles, 2:1 integer octave courses CLASS-23)."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "YX1 Acoustic Unplugged, Felt Noir & Moshpit Contrast", "patchPrefix": "YX1", "controls": [{"key": "unpluggedRole", "label": "Unplugged Section Role", "kind": "select", "offset": 0, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off (All-Electric Band)"], [1, "1 - Intro & Breakdown Acoustic -> Slam"], [2, "2 - Acoustic Verse & Bridge -> Chorus"], [3, "3 - Full Unplugged Session"]]}, {"key": "acousticBody", "label": "Acoustic Wood & Pick", "kind": "select", "offset": 1, "min": 0, "max": 3, "def": 0, "options": [[0, "0 - Sitka Dreadnought Strum"], [1, "1 - Chuggy Open-5ths Acoustic"], [2, "2 - Fingerpicked Wildflowers"], [3, "3 - Warm Nylon & Bell Harmonics"]]}, {"key": "jangleAndCourse", "label": "Jangle & 12-String", "kind": "select", "offset": 2, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Pure 6-String"], [1, "1 - Jangly Bronze Chime"], [2, "2 - 12-String 2:1 Octave Shimmer"], [3, "3 - Double-Track Stereo Acoustic"]]}, {"key": "noirKeysBlend", "label": "Felt Noir Soft Piano", "kind": "select", "offset": 3, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Off"], [1, "1 - Subtle Intro/Bridge Felt Piano"], [2, "2 - Soft Felt Cushion"], [3, "3 - Noir Piano + Acoustic Duet"]]}, {"key": "heavyContrastMode", "label": "Loud Chorus & Moshpit", "kind": "select", "offset": 4, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Smooth KX1 Chorus"], [1, "1 - Quiet->Loud Wall Slam"], [2, "2 - +Mosh-Pit Wide Chugs (3781 bps)"], [3, "3 - Max Unplugged-to-Moshpit Arc"]]}, {"key": "micWoodAir", "label": "Soundhole & Tape Air", "kind": "select", "offset": 5, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Dry Close-Mic"], [1, "1 - Soundhole + Neck Stereo"], [2, "2 - Warm Slowcore Tape"], [3, "3 - Live Unplugged Room"]]}]},
        datum: function () { return {"unpluggedRole": 1, "acousticBody": 0, "jangleAndCourse": 1, "noirKeysBlend": 1, "heavyContrastMode": 1, "micWoodAir": 1}; },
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
              throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.acoustic_unplugged.svfChamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
              latchTailFuseFwd_svfChamber(ch, 1);
              throw new RangeError("dqf.acoustic_unplugged.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
              latchTailFuseFwd_svfChamber(ch, 2);
              throw new RangeError("dqf.acoustic_unplugged.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_FWD).");
            }
            if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
              latchTailFuseFwd_svfChamber(ch, 3);
              throw new RangeError("dqf.acoustic_unplugged.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_FWD).");
            }
            return [bus[24], bus[25], bus[26], bus[27], bus[28], bus[29], bus[30], bus[31]];
          }
      
          function stepBusRev_svfChamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.acoustic_unplugged.svfChamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[24 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
              latchHeadFuseRev_svfChamber(ch, 2);
              throw new RangeError("dqf.acoustic_unplugged.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s3 (OP_REV).");
            }
            if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
              latchHeadFuseRev_svfChamber(ch, 1);
              throw new RangeError("dqf.acoustic_unplugged.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s2 (OP_REV).");
            }
            if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
              latchHeadFuseRev_svfChamber(ch, 0);
              throw new RangeError("dqf.acoustic_unplugged.svfChamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s1 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_svfChamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.acoustic_unplugged.svfChamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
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
              throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.acoustic_unplugged.svfChamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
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
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.acoustic_unplugged.svfChamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.acoustic_unplugged.svfChamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_svfChamber_0_s1(bus, 0, 8)) {
                latchTailFuseFwd_svfChamber(ch, 1);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_1_s2(bus, 8, 16)) {
                latchTailFuseFwd_svfChamber(ch, 2);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbFwd_svfChamber_2_s3(bus, 16, 24)) {
                latchTailFuseFwd_svfChamber(ch, 3);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[24 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_svfChamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.acoustic_unplugged.svfChamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.acoustic_unplugged.svfChamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[24 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_svfChamber_2_s3(bus, 24, 16)) {
                latchHeadFuseRev_svfChamber(ch, 2);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s3 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_1_s2(bus, 16, 8)) {
                latchHeadFuseRev_svfChamber(ch, 1);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s2 (frame " + f + ").");
              }
              if (!orbRev_svfChamber_0_s1(bus, 8, 0)) {
                latchHeadFuseRev_svfChamber(ch, 0);
                throw new RangeError("dqf.acoustic_unplugged.svfChamber.stepBlockRev: [!] BREAKER fuse tripped at stage s1 (frame " + f + ").");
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
          var stringPort = ports["dqf.base_string"];
          var polyPort = ports["dqf.poly_string_deck"];
          var CEIL_SQ53 = 94906265;
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var YX1_BASE = 53248;
          var YX1_SPAN = 4096;
          var YX1_LIMIT = 57344;
          var YX_BODY_MICRO_4 = [440730901, 273023892, 503579782, 587335975];
          var YX_RESON_MICRO_4 = [399361870, 441468879, 367761230, 430716621];
          var YX_AIR_MICRO_4 = [756858880, 1427784646, 1217496006, 1763165643];
          var YX_PRESETS_6 = [{"id": "intro_unplugged_slam", "label": "Intro & Breakdown Sitka Dreadnought -> Electric Chorus Slam (Default)", "spec": {"unpluggedRole": 1, "acousticBody": 0, "jangleAndCourse": 1, "noirKeysBlend": 0, "heavyContrastMode": 1, "micWoodAir": 1}}, {"id": "grunge_chuggy_5ths_arc", "label": "90s Grunge Chuggy Open-5ths Acoustic Verse -> Wide Mosh-Pit & Fuzz Chorus Slam", "spec": {"unpluggedRole": 2, "acousticBody": 1, "jangleAndCourse": 3, "noirKeysBlend": 0, "heavyContrastMode": 3, "micWoodAir": 1}}, {"id": "wildflowers_12string_jangle", "label": "Fingerpicked Steel & 12-String Octave Jangle Verse + Soft Felt Piano Bridge", "spec": {"unpluggedRole": 2, "acousticBody": 2, "jangleAndCourse": 2, "noirKeysBlend": 2, "heavyContrastMode": 1, "micWoodAir": 1}}, {"id": "nylon_harmonics_noir_duet", "label": "Warm Nylon Arpeggiated Harmonics & Felt Noir Soft Piano Duet", "spec": {"unpluggedRole": 3, "acousticBody": 3, "jangleAndCourse": 0, "noirKeysBlend": 3, "heavyContrastMode": 0, "micWoodAir": 2}}, {"id": "unplugged_live_session", "label": "Full Unplugged Live Wood Room Session (Double-Tracked Sitka Dreadnought + Felt Piano)", "spec": {"unpluggedRole": 3, "acousticBody": 0, "jangleAndCourse": 3, "noirKeysBlend": 2, "heavyContrastMode": 0, "micWoodAir": 3}}, {"id": "all_electric_bypass", "label": "Off \u2014 All-Electric Guitar Band (Zero Acoustic / Felt-Piano Substitution)", "spec": {"unpluggedRole": 0, "acousticBody": 0, "jangleAndCourse": 0, "noirKeysBlend": 0, "heavyContrastMode": 0, "micWoodAir": 0}}];
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L152 [= MESH] */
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
            /* @dqf:L169 [= MESH] */
            return (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95));
          }
          function hasAnyWordCiV3(text, words) {
            /* @dqf:L175 [= MESH] */
            var low = String((text || "")).toLowerCase();
            var n = low.length;
            for (var w = 0; w < words.length; w++) {
              var pat = words[w];
              var m = pat.length;
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (n - m))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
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
            /* @dqf:L200 [= MESH] */
            var low = String((text || "")).toLowerCase();
            for (var i = 0; i < subs.length; i++) {
              if ((low.indexOf(subs[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function clampInt(v, lo, hi) {
            /* @dqf:L212 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function phiCarryDivYxInto(numIn, denIn, remArr, slot) {
            /* @dqf:L219 [= MESH] */
            var den = Math.max(1, cleanZero(Math.trunc((denIn || 1))));
            var acc = (cleanZero(Math.trunc((numIn || 0))) + remArr[slot]);
            var q = truncDivV3(acc, den);
            remArr[slot] = cleanZero((acc - (q * den)));
            return cleanZero(q);
          }
          function stepS89PoleYxInto(xIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L229 [+ TORQUE] */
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
          function stepS89PoleYxRevInto(eIn, lpArr, remArr, slot, alphaIn) {
            /* @dqf:L246 [+ TORQUE] */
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
          function stepSvfChamberYxInto(xIn, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L263 [+ TORQUE] */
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
          function stepSvfChamberYxRevInto(hpOut, st6, svfBlk8, fQ10, qQ10) {
            /* @dqf:L286 [+ TORQUE] */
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
          function measureWindowHfSlopeYx(buf, startIdxIn, endIdxIn) {
            /* @dqf:L308 [= MESH] */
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
          function crc16Yx1(word16) {
            /* @dqf:L328 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 57941) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L343 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function encodeYx12(specIn) {
            /* @dqf:L350 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= YX1_BASE)) && (specIn < YX1_LIMIT))) {
              return cleanZero(Math.trunc(specIn));
            }
            var s = (specIn || {});
            var ur = clampInt(((s.unpluggedRole === undefined) ? 1 : s.unpluggedRole), 0, 3);
            var ab = clampInt(((s.acousticBody === undefined) ? 0 : s.acousticBody), 0, 3);
            var jc = clampInt(((s.jangleAndCourse === undefined) ? 1 : s.jangleAndCourse), 0, 3);
            var nk = clampInt(((s.noirKeysBlend === undefined) ? 1 : s.noirKeysBlend), 0, 3);
            var hc = clampInt(((s.heavyContrastMode === undefined) ? 1 : s.heavyContrastMode), 0, 3);
            var mw = clampInt(((s.micWoodAir === undefined) ? 1 : s.micWoodAir), 0, 3);
            var off12 = ((((((ur & 3) | ((((ab & 3)) | 0) << (2))) | ((((jc & 3)) | 0) << (4))) | ((((nk & 3)) | 0) << (6))) | ((((hc & 3)) | 0) << (8))) | ((((mw & 3)) | 0) << (10)));
            return (YX1_BASE + off12);
          }
          function decodeYx12(codeIn) {
            /* @dqf:L367 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("YX1 descriptor out of [53248..57343] range: " + String(codeIn)));
            }
            var c = cleanZero(Math.trunc(codeIn));
            if ((((c < YX1_BASE) || (c >= YX1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("YX1 descriptor out of [53248..57343] range: " + c));
            }
            var off = (c - YX1_BASE);
            return { "code": c, "unpluggedRole": (off & 3), "acousticBody": ((((off) >>> 0) >>> (2)) & 3), "jangleAndCourse": ((((off) >>> 0) >>> (4)) & 3), "noirKeysBlend": ((((off) >>> 0) >>> (6)) & 3), "heavyContrastMode": ((((off) >>> 0) >>> (8)) & 3), "micWoodAir": ((((off) >>> 0) >>> (10)) & 3) };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L389 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeYx12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < YX1_BASE) || (c >= YX1_LIMIT))) {
              throw new RangeError("packPatchHex expects YX1 code in [53248..57343].");
            }
            var tag = crc16Yx1(c);
            return (((("YX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, b) {
            /* @dqf:L400 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= YX1_BASE) && (w < YX1_LIMIT)) && (crc16Yx1(w) === t));
          }
          function unpackAndHealPatchHex(patchStr) {
            /* @dqf:L408 [= MESH] */
            var _ctx_unpackAndHealPatchHex = {};
            var clean = extractCleanPatchHex8(patchStr, "YX1");
            if ((clean.length !== 8)) {
              var d0 = encodeYx12(YX_PRESETS_6[0].spec);
              var dec0 = decodeYx12(d0);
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
              var df = encodeYx12(YX_PRESETS_6[0].spec);
              var decF = decodeYx12(df);
              return { "ok": false, "valid": 0, "healed": false, "code": df, "spec": decF, "decoded": decF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var word = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var decW = decodeYx12(word);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": word, "spec": decW, "decoded": decW, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(word) };
          }
          function getPresetById(idIn) {
            /* @dqf:L445 [= MESH] */
            var key = String((idIn || ""));
            for (var i = 0; i < YX_PRESETS_6.length; i++) {
              if ((YX_PRESETS_6[i].id === key)) {
                return YX_PRESETS_6[i];
              }
            }
            return YX_PRESETS_6[0];
          }
          function peelSpecimenEssence(rawDescIn) {
            /* @dqf:L457 [= MESH] */
            var s = String((rawDescIn || "")).toLowerCase();
            var isChug5 = hasAnyWordCiV3(s, ["chuggy", "open5ths", "5ths", "power"]);
            var isFinger = hasAnyWordCiV3(s, ["wildflowers", "picking", "fingerstyle", "finger"]);
            var isNylon = hasAnyWordCiV3(s, ["nylon", "harmonic", "harmonics"]);
            var isJangle = hasAnyWordCiV3(s, ["jangly", "12string", "indie", "chime"]);
            var isNoir = hasAnyWordCiV3(s, ["noir", "soft_piano", "felt"]);
            var isMosh = hasAnyWordCiV3(s, ["moshpit", "mosh", "cityofchaos"]);
            var code = encodeYx12({ "unpluggedRole": ((isNylon && isNoir) ? 3 : ((isChug5 || isFinger) ? 2 : 1)), "acousticBody": (isNylon ? 3 : (isFinger ? 2 : (isChug5 ? 1 : 0))), "jangleAndCourse": (isJangle ? 2 : (isChug5 ? 3 : 1)), "noirKeysBlend": (isNoir ? 3 : 1), "heavyContrastMode": (isMosh ? 3 : 1), "micWoodAir": (hasAnyWordCiV3(s, ["slowcore", "tape"]) ? 2 : 1) });
            return { "yxCode12": code, "yxHex": packPatchHex(code), "unityPartitionBps": [5858, 2426, 1005, 711], "decoded": decodeYx12(code) };
          }
          function planBarUnpluggedCue(yxCodeIn, barCtxIn, seedU32In) {
            /* @dqf:L478 [= MESH] */
            var cfg = (((((typeof (yxCodeIn)) === "number") && (yxCodeIn >= YX1_BASE)) && (yxCodeIn < YX1_LIMIT)) ? decodeYx12(yxCodeIn) : decodeYx12(encodeYx12((yxCodeIn || YX_PRESETS_6[0].spec))));
            var ctx = (barCtxIn || {});
            var barIdx = Math.max(0, cleanZero(Math.trunc((ctx.barIdx || 0))));
            var secKind = String((ctx.secKind || "verse1"));
            var isLoud = Boolean(ctx.loud);
            var isEnd = Boolean(ctx.isSectionEnd);
            var pulses = Math.max(4, cleanZero(Math.trunc((ctx.pulses || 8))));
            var mix = prngPort.ops.mixU32((((((seedU32In) >>> 0) ^ ((barIdx + 1) * 1597334677))) >>> 0));
            if ((((cfg.unpluggedRole === 0) && (cfg.heavyContrastMode < 2)) && (cfg.noirKeysBlend === 0))) {
              return { "active": false, "yxCode12": cfg.code, "useAcoustic": false, "replaceElectricRhythm": false, "useFeltPiano": false, "useMoshpitChug": false, "acousticGainPct": 0, "pianoGainPct": 0, "moshGainPct": 0, "strumPatternMask": 0 };
            }
            var isIntroOrOutQuiet = ((!isLoud) && (((secKind === "intro") || (secKind === "breakdown")) || (secKind === "outro")));
            var isQuietVerseOrBridge = ((!isLoud) && ((((secKind === "verse1") || (secKind === "verse2")) || (secKind === "bridge")) || (secKind === "prechorus")));
            var useAcoustic = false;
            if ((cfg.unpluggedRole === 1)) {
              useAcoustic = isIntroOrOutQuiet;
            } else if ((cfg.unpluggedRole === 2)) {
              useAcoustic = Boolean((isIntroOrOutQuiet || isQuietVerseOrBridge));
            } else if ((cfg.unpluggedRole === 3)) {
              useAcoustic = true;
            }
            var replaceElectricRhythm = Boolean((useAcoustic && ((!isLoud) || (cfg.unpluggedRole === 3))));
            var useFeltPiano = false;
            if ((cfg.noirKeysBlend === 1)) {
              useFeltPiano = Boolean(((!isLoud) && ((((secKind === "intro") || (secKind === "bridge")) || (secKind === "breakdown")) || (secKind === "outro"))));
            } else if ((cfg.noirKeysBlend === 2)) {
              useFeltPiano = Boolean(((!isLoud) || (cfg.unpluggedRole === 3)));
            } else if ((cfg.noirKeysBlend === 3)) {
              useFeltPiano = Boolean((((!isLoud) || (secKind === "bridge")) || (cfg.unpluggedRole === 3)));
            }
            var useMoshpitChug = Boolean((((cfg.unpluggedRole !== 3) && (cfg.heavyContrastMode >= 2)) && (((isLoud && ((secKind === "breakdown") || (secKind === "bridge"))) || ((secKind === "prechorus") && isEnd)) || (((cfg.heavyContrastMode === 3) && isLoud) && ((barIdx & 3) === 0)))));
            var maxP = Math.min(16, pulses);
            var strumMask = 0;
            var chugMask = 0;
            if ((cfg.acousticBody === 1)) {
              var midB = Math.max(2, cleanZero(Math.trunc((maxP) / 2)));
              strumMask = (1 | (((1) | 0) << (midB)));
              if (((((((mix) >>> 0) >>> (2)) & 1) === 1) && (maxP >= 7))) {
                strumMask = (strumMask | (((1) | 0) << ((maxP - 2))));
              }
              for (var cp = 0; cp < maxP; cp++) {
                if ((((((strumMask) >>> 0) >>> (cp)) & 1) === 0)) {
                  chugMask = (chugMask | (((1) | 0) << (cp)));
                }
              }
            } else if (((cfg.acousticBody === 2) || (cfg.acousticBody === 3))) {
              for (var fp = 0; fp < maxP; fp++) {
                strumMask = (strumMask | (((1) | 0) << (fp)));
              }
            } else {
              strumMask = ((1 | (((1) | 0) << (2))) | (((1) | 0) << (3)));
              if ((maxP >= 6)) {
                strumMask = (strumMask | (((1) | 0) << (5)));
              }
              if ((maxP >= 8)) {
                strumMask = (strumMask | ((((((mix) >>> 0) >>> (4)) & 1) === 1) ? ((((1) | 0) << (6)) | (((1) | 0) << (7))) : (((1) | 0) << (6))));
              }
            }
            var acousticGainPct = (useAcoustic ? (replaceElectricRhythm ? 46 : 30) : 0);
            var pianoGainPct = (useFeltPiano ? ((cfg.noirKeysBlend === 3) ? 34 : ((cfg.noirKeysBlend === 2) ? 24 : 18)) : 0);
            var moshGainPct = (useMoshpitChug ? ((cfg.heavyContrastMode === 3) ? 44 : 36) : 0);
            return { "active": Boolean(((useAcoustic || useFeltPiano) || useMoshpitChug)), "yxCode12": cfg.code, "useAcoustic": useAcoustic, "replaceElectricRhythm": replaceElectricRhythm, "useFeltPiano": useFeltPiano, "useMoshpitChug": useMoshpitChug, "acousticBody": cfg.acousticBody, "jangleAndCourse": cfg.jangleAndCourse, "micWoodAir": cfg.micWoodAir, "pulses": maxP, "strumPatternMask": strumMask, "chugPatternMask": chugMask, "rakeJitterIdx": ((((mix) >>> 0) >>> (7)) & 7), "acousticGainPct": acousticGainPct, "pianoGainPct": pianoGainPct, "moshGainPct": moshGainPct };
          }
          function mixRailBusIntoStereoYx(busIn, dstMid, dstSide, startIdx, maxSamples, sideScaleQ10, panOffsetQ10) {
            /* @dqf:L573 [= MESH] */
            if (((!busIn) || (!busIn.railA))) {
              return;
            }
            var srcA = busIn.railA;
            var srcB = (busIn.railB ? busIn.railB : srcA);
            var nSrc = srcA.length;
            var copyLen = Math.min(nSrc, Math.max(0, (maxSamples - startIdx)));
            for (var i = 0; i < copyLen; i++) {
              var dst = (startIdx + i);
              var mVal = cleanZero(Math.trunc((srcA[i]) / 4));
              var sRaw = cleanZero(Math.trunc(((cleanZero(Math.trunc((srcB[i]) / 4)) * sideScaleQ10)) / 1024));
              var sPan = cleanZero(Math.trunc(((mVal * panOffsetQ10)) / 1024));
              dstMid[dst] = cleanZero((dstMid[dst] + mVal));
              dstSide[dst] = cleanZero(((dstSide[dst] + sRaw) + sPan));
            }
          }
          function renderAcousticCueInt24(freqTenthsArr, durationMsIn, yxCodeIn, barCueIn, gainBpsIn, seedU32In) {
            /* @dqf:L593 [= MESH] */
            var cfg = (((((typeof (yxCodeIn)) === "number") && (yxCodeIn >= YX1_BASE)) && (yxCodeIn < YX1_LIMIT)) ? decodeYx12(yxCodeIn) : decodeYx12(encodeYx12((yxCodeIn || YX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 800), 80, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(5, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var cue = (barCueIn || null);
            var bodyMode = ((cue && (cue.acousticBody !== undefined)) ? clampInt(cue.acousticBody, 0, 3) : cfg.acousticBody);
            var jangle = ((cue && (cue.jangleAndCourse !== undefined)) ? clampInt(cue.jangleAndCourse, 0, 3) : cfg.jangleAndCourse);
            var airMode = ((cue && (cue.micWoodAir !== undefined)) ? clampInt(cue.micWoodAir, 0, 3) : cfg.micWoodAir);
            var gainBps = clampInt((gainBpsIn || 7800), 800, 9800);
            var bodyMicro = YX_BODY_MICRO_4[bodyMode];
            var basePluckNode = (bodyMicro & 15);
            var baseDampSlope = ((((bodyMicro) >>> 0) >>> (4)) & 3);
            var atkSmp = Math.max(8, ((((bodyMicro) >>> 0) >>> (6)) & 63));
            var basePickAir = (((((bodyMicro) >>> 0) >>> (12)) & 255) * 4);
            var rakeBase = ((((bodyMicro) >>> 0) >>> (20)) & 1023);
            var resonMicro = YX_RESON_MICRO_4[bodyMode];
            var helmFQ10 = (resonMicro & 63);
            var plateFQ10 = ((((resonMicro) >>> 0) >>> (6)) & 63);
            var helmGainQ10 = ((((resonMicro) >>> 0) >>> (12)) & 511);
            var plateGainQ10 = ((((resonMicro) >>> 0) >>> (21)) & 511);
            var airMicro = YX_AIR_MICRO_4[airMode];
            var haasTapL = (airMicro & 63);
            var haasTapR = ((((airMicro) >>> 0) >>> (6)) & 63);
            var woodAlphaQ10 = ((((airMicro) >>> 0) >>> (12)) & 1023);
            var sideWidthQ10 = ((((airMicro) >>> 0) >>> (22)) & 511);
            var strFreqs = [];
            for (var si = 0; si < nIn; si++) {
              var fT = Math.max(550, cleanZero(Math.trunc((freqTenthsArr[si] || 1470))));
              var _wbCap_2 = 1048576, _wbCnt_2 = 0;
              while ((fT > 6800)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              strFreqs.push(clampIntV3(fT, 200, 24000));
              if (((((jangle === 2) && (si < 2)) && ((fT * 2) <= 11200)) && (strFreqs.length < 12))) {
                strFreqs.push((fT * 2));
              }
            }
            var nV = strFreqs.length;
            var chugFreqs = [];
            var nChug = Math.min(3, nV);
            for (var ci = 0; ci < nChug; ci++) {
              chugFreqs.push(strFreqs[ci]);
            }
            var pulses = ((cue && cue.pulses) ? clampInt(cue.pulses, 1, 16) : 8);
            var pulseSamples = (((cue && cue.pulseMs) && (cue.pulseMs > 0)) ? Math.max(512, cleanZero(Math.trunc(((SAMPLE_RATE * cleanZero(Math.trunc(cue.pulseMs)))) / 1000))) : Math.max(512, truncDivV3(nSamples, pulses)));
            var strumMask = ((cue && (cue.strumPatternMask !== undefined)) ? cue.strumPatternMask : 65535);
            var chugMask = ((cue && (cue.chugPatternMask !== undefined)) ? cue.chugPatternMask : 0);
            var effPluckNode = ((jangle === 1) ? Math.max(2, (basePluckNode - 2)) : basePluckNode);
            var effDampSlope = ((jangle === 1) ? 0 : baseDampSlope);
            var effPickAir = clampIntV3(((jangle >= 1) ? (basePickAir + 80) : basePickAir), 0, 1536);
            var wireMid = new Int32Array(nSamples);
            var wireSide = new Int32Array(nSamples);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ (((cfg.code * 40503)) >>> 0))) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            var strumSpan = Math.min(32000, Math.max(1024, (pulseSamples * 2)));
            var noteSpan = Math.min(24000, Math.max(1024, cleanZero(Math.trunc(((pulseSamples * 3)) / 2))));
            var chugSpan = Math.min(8400, Math.max(768, pulseSamples));
            for (var slot = 0; slot < pulses; slot++) {
              var slotStart = (slot * pulseSamples);
              if ((slotStart >= nSamples)) {
                break;
              }
              rng = prngPort.stepFwd(rng);
              var slotSalt = (((prngPort.ops.mixU32(rng)) >>> 0) || 2654435769);
              var isOpenStrum = (((((strumMask) >>> 0) >>> (slot)) & 1) === 1);
              var isBridgeChug = (((((chugMask) >>> 0) >>> (slot)) & 1) === 1);
              var isDownbeat = (slot === 0);
              var isAccentSlot = ((slot === 0) || (slot === cleanZero(Math.trunc((pulses) / 2))));
              var strokeVel10 = (isDownbeat ? 1000 : (isAccentSlot ? 860 : (((slot & 1) === 0) ? 770 : 660)));
              if (((bodyMode === 2) || (bodyMode === 3))) {
                if (isOpenStrum) {
                  var pickIdx = ((slot + ((((slot) >>> 0) >>> (2)) & 1)) % nV);
                  var pickPan = (((slot & 1) === 0) ? 140 : (-140));
                  var pickBus = stringPort.encode({ "frameTag": "BASE_STRING_CMD", "freqTenths": strFreqs[pickIdx], "nSamples": noteSpan, "sampleRate": SAMPLE_RATE, "pluckNode": effPluckNode, "dampingSlope": effDampSlope, "attackSamples": atkSmp, "attackTau": 1500, "sustainTau": ((bodyMode === 3) ? 42000 : 54000), "pickAirGainQ10": effPickAir, "cissStrokeDir": (((slot & 1) === 0) ? 1 : (-1)), "gainQ10": strokeVel10, "saltU32": slotSalt });
                  mixRailBusIntoStereoYx(pickBus, wireMid, wireSide, slotStart, nSamples, sideWidthQ10, pickPan);
                  if (((bodyMode === 3) && ((strFreqs[pickIdx] * 2) <= 18000))) {
                    var bellBus = stringPort.encode({ "frameTag": "BASE_STRING_CMD", "freqTenths": (strFreqs[pickIdx] * 2), "nSamples": cleanZero(Math.trunc((noteSpan) / 2)), "sampleRate": SAMPLE_RATE, "pluckNode": 8, "dampingSlope": 2, "attackSamples": 28, "attackTau": 1800, "sustainTau": 32000, "pickAirGainQ10": 64, "cissStrokeDir": 1, "gainQ10": 260, "saltU32": (((slotSalt ^ 65537)) >>> 0) });
                    mixRailBusIntoStereoYx(bellBus, wireMid, wireSide, slotStart, nSamples, sideWidthQ10, (-pickPan));
                  }
                  if (((slot === 0) && (nV > 1))) {
                    var thumbBus = stringPort.encode({ "frameTag": "BASE_STRING_CMD", "freqTenths": strFreqs[0], "nSamples": strumSpan, "sampleRate": SAMPLE_RATE, "pluckNode": 6, "dampingSlope": 1, "attackSamples": atkSmp, "attackTau": 1680, "sustainTau": 48000, "pickAirGainQ10": cleanZero(Math.trunc((effPickAir) / 2)), "cissStrokeDir": 1, "gainQ10": 920, "saltU32": (((slotSalt ^ 40503)) >>> 0) });
                    mixRailBusIntoStereoYx(thumbBus, wireMid, wireSide, slotStart, nSamples, 128, 0);
                  }
                }
              } else if (isOpenStrum) {
                var isUpStrum = ((slot & 1) === 1);
                var effRake = (isUpStrum ? cleanZero(Math.trunc(((rakeBase * 3)) / 4)) : rakeBase);
                var chordBus = polyPort.encode({ "frameTag": "POLY_STRING_CMD", "voiceFreqsTenths": strFreqs, "nSamples": strumSpan, "sampleRate": SAMPLE_RATE, "rakeSamples": effRake, "strumDir": (isUpStrum ? (-1) : 1), "voicingMode": ((jangle === 1) ? 0 : 1), "pluckNode": effPluckNode, "dampingSlope": effDampSlope, "attackSamples": atkSmp, "pickAirGainQ10": effPickAir, "gainQ10": strokeVel10, "saltU32": slotSalt });
                mixRailBusIntoStereoYx(chordBus, wireMid, wireSide, slotStart, nSamples, sideWidthQ10, 0);
                if (((jangle === 3) && ((slotStart + 16) < nSamples))) {
                  var dblBus = polyPort.encode({ "frameTag": "POLY_STRING_CMD", "voiceFreqsTenths": strFreqs, "nSamples": strumSpan, "sampleRate": SAMPLE_RATE, "rakeSamples": (effRake + 28), "strumDir": (isUpStrum ? 1 : (-1)), "voicingMode": 1, "pluckNode": Math.min(9, (effPluckNode + 1)), "dampingSlope": effDampSlope, "attackSamples": atkSmp, "pickAirGainQ10": effPickAir, "gainQ10": cleanZero(Math.trunc(((strokeVel10 * 680)) / 1024)), "saltU32": (((slotSalt ^ 2654435761)) >>> 0) });
                  mixRailBusIntoStereoYx(dblBus, wireMid, wireSide, (slotStart + 16), nSamples, 512, (isUpStrum ? (-180) : 180));
                }
              } else if (isBridgeChug) {
                var chugBus = polyPort.encode({ "frameTag": "POLY_STRING_CMD", "voiceFreqsTenths": chugFreqs, "nSamples": chugSpan, "sampleRate": SAMPLE_RATE, "rakeSamples": 140, "strumDir": 1, "voicingMode": 1, "pluckNode": 3, "dampingSlope": 3, "attackSamples": 10, "pickAirGainQ10": Math.min(1536, (effPickAir + 140)), "gainQ10": cleanZero(Math.trunc(((strokeVel10 * 840)) / 1024)), "saltU32": slotSalt });
                mixRailBusIntoStereoYx(chugBus, wireMid, wireSide, slotStart, nSamples, sideWidthQ10, 0);
              }
            }
            var helmSt6 = [0, 0, 0, 0, 0, 0];
            var plateSt6 = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var bodyHaasL = new Int32Array(64);
            var bodyHaasR = new Int32Array(64);
            var haasPtr = 0;
            var poleLp4 = [0, 0, 0, 0];
            var remYx8 = [0, 0, 0, 0, 0, 0, 0, 0];
            var tailFade = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * 18)) / 1000)));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var wMid = wireMid[i];
              var wSide = wireSide[i];
              var wL = (wMid + wSide);
              var wR = (wMid - wSide);
              stepSvfChamberYxInto(wMid, helmSt6, svfBlk8, helmFQ10, 380);
              stepSvfChamberYxInto(wMid, plateSt6, svfBlk8, plateFQ10, 400);
              var helmRes = cleanZero(Math.trunc(((helmSt6[0] * helmGainQ10)) / 1024));
              var plateRes = cleanZero(Math.trunc(((plateSt6[0] * plateGainQ10)) / 1024));
              var bodyCore = (helmRes + plateRes);
              var bodyL = bodyCore;
              var bodyR = bodyCore;
              if ((haasTapR > 0)) {
                bodyHaasL[haasPtr] = bodyCore;
                bodyHaasR[haasPtr] = plateRes;
                bodyL = bodyHaasL[(((haasPtr - haasTapL) + 64) & 63)];
                bodyR = (helmRes + bodyHaasR[(((haasPtr - haasTapR) + 64) & 63)]);
                haasPtr = ((haasPtr + 1) & 63);
              }
              var rawMixL = (wL + bodyL);
              var rawMixR = (wR + bodyR);
              stepS89PoleYxInto(rawMixL, poleLp4, remYx8, 0, woodAlphaQ10);
              stepS89PoleYxInto(rawMixR, poleLp4, remYx8, 1, woodAlphaQ10);
              var woodDiffL = (poleLp4[0] - rawMixL);
              var woodDiffR = (poleLp4[1] - rawMixR);
              var mixInL = (rawMixL + phiCarryDivYxInto((woodDiffL * 5858), 10000, remYx8, 4));
              var mixInR = (rawMixR + phiCarryDivYxInto((woodDiffR * 5858), 10000, remYx8, 5));
              var dcOutL = stepS89PoleYxInto(mixInL, poleLp4, remYx8, 2, 6);
              var dcOutR = stepS89PoleYxInto(mixInR, poleLp4, remYx8, 3, 6);
              var endEnv10 = (((nSamples - i) < tailFade) ? truncDivV3(((nSamples - i) * 1024), tailFade) : 1024);
              var scaledL = cleanZero(Math.trunc(((dcOutL * endEnv10)) / 1024));
              var scaledR = cleanZero(Math.trunc(((dcOutR * endEnv10)) / 1024));
              var outL = clampInt(phiCarryDivYxInto((scaledL * gainBps), 3600, remYx8, 6), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(phiCarryDivYxInto((scaledR * gainBps), 3600, remYx8, 7), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderFeltNoirPianoInt24(freqTenthsArr, durationMsIn, yxCodeIn, gainBpsIn, seedU32In) {
            /* @dqf:L851 [= MESH] */
            var coreOps = corePort.ops;
            var cfg = (((((typeof (yxCodeIn)) === "number") && (yxCodeIn >= YX1_BASE)) && (yxCodeIn < YX1_LIMIT)) ? decodeYx12(yxCodeIn) : decodeYx12(encodeYx12((yxCodeIn || YX_PRESETS_6[0].spec))));
            var durMs = clampInt((durationMsIn || 900), 100, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nIn = (Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0);
            if ((nIn === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var gainBps = clampInt((gainBpsIn || 7400), 800, 9800);
            var rng = ((((((seedU32In || 2654435769)) >>> 0) ^ 918273645)) >>> 0);
            if ((rng === 0)) {
              rng = 2654435769;
            }
            var feltTau = ((cfg.micWoodAir === 2) ? 98000 : 84000);
            var rawLBuf = new Int32Array(nSamples);
            var rawRBuf = new Int32Array(nSamples);
            for (var vi = 0; vi < nIn; vi++) {
              var fT = Math.max(650, cleanZero(Math.trunc((freqTenthsArr[vi] || 2200))));
              var _wbCap_3 = 1048576, _wbCnt_3 = 0;
              while ((fT > 5600)) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                fT = cleanZero(Math.trunc((fT) / 2));
              }
              fT = clampIntV3(fT, 200, 24000);
              var onsetSmp = (vi * 540);
              if ((onsetSmp >= nSamples)) {
                continue;
              }
              var remLen = Math.max(128, (nSamples - onsetSmp));
              rng = prngPort.stepFwd(rng);
              var vSalt = ((((rng ^ ((vi + 1) * 32771))) >>> 0) || 2654435769);
              var keyBus = stringPort.encode({ "frameTag": "BASE_STRING_CMD", "freqTenths": fT, "nSamples": remLen, "sampleRate": SAMPLE_RATE, "pluckNode": 7, "dampingSlope": 3, "attackSamples": 320, "attackTau": 2400, "sustainTau": feltTau, "pickAirGainQ10": 48, "cissStrokeDir": (((vi & 1) === 0) ? 1 : (-1)), "gainQ10": 960, "saltU32": vSalt });
              var spreadMag = ((vi === 0) ? 0 : (64 + (cleanZero(Math.trunc(((vi + 1)) / 2)) * 36)));
              var spread = (((vi & 1) === 1) ? spreadMag : (-spreadMag));
              var pL = (768 - spread);
              var pR = (768 + spread);
              var copyK = Math.min(keyBus.railA.length, (nSamples - onsetSmp));
              for (var ki = 0; ki < copyK; ki++) {
                var sVal = cleanZero(Math.trunc((keyBus.railA[ki]) / 4));
                rawLBuf[(onsetSmp + ki)] = cleanZero((rawLBuf[(onsetSmp + ki)] + cleanZero(Math.trunc(((sVal * pL)) / 1024))));
                rawRBuf[(onsetSmp + ki)] = cleanZero((rawRBuf[(onsetSmp + ki)] + cleanZero(Math.trunc(((sVal * pR)) / 1024))));
              }
            }
            var normDiv = (1024 + ((nIn - 1) * 380));
            var feltHammerEnv20 = 1048576;
            var feltStL = [0, 0, 0, 0, 0, 0];
            var feltStR = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var dcLp2 = [0, 0];
            var remNoir4 = [0, 0, 0, 0];
            var tailFade = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * 32)) / 1000)));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var inL = truncDivV3((rawLBuf[i] * 1024), normDiv);
              var inR = truncDivV3((rawRBuf[i] * 1024), normDiv);
              var feltCut = (68 + (((((((feltHammerEnv20) >>> 0) >>> (10)) * 52)) | 0) >> (10)));
              stepSvfChamberYxInto(inL, feltStL, svfBlk8, feltCut, 540);
              stepSvfChamberYxInto(inR, feltStR, svfBlk8, (feltCut + 2), 540);
              feltHammerEnv20 = coreOps.stepEnvQ20(feltHammerEnv20, 6800);
              var dcOutL = stepS89PoleYxInto(feltStL[1], dcLp2, remNoir4, 0, 6);
              var dcOutR = stepS89PoleYxInto(feltStR[1], dcLp2, remNoir4, 1, 6);
              var endEnv10 = (((nSamples - i) < tailFade) ? truncDivV3(((nSamples - i) * 1024), tailFade) : 1024);
              var endL = cleanZero(Math.trunc(((dcOutL * endEnv10)) / 1024));
              var endR = cleanZero(Math.trunc(((dcOutR * endEnv10)) / 1024));
              var outL = clampInt(phiCarryDivYxInto((endL * gainBps), 6400, remNoir4, 2), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(phiCarryDivYxInto((endR * gainBps), 6400, remNoir4, 3), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderMoshpitChugBarInt24(rootTenthsIn, durationMsIn, pulsesIn, yxCodeIn, gainBpsIn, seedU32In) {
            /* @dqf:L948 [= MESH] */
            var coreOps = corePort.ops;
            var durMs = clampInt((durationMsIn || 800), 80, 12000);
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var rootT = Math.max(650, cleanZero(Math.trunc((rootTenthsIn || 1470))));
            var _wbCap_4 = 1048576, _wbCnt_4 = 0;
            while ((rootT > 2200)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              rootT = cleanZero(Math.trunc((rootT) / 2));
            }
            var _wbCap_5 = 1048576, _wbCnt_5 = 0;
            while ((rootT < 730)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.acoustic_unplugged: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              rootT = (rootT * 2);
            }
            var fifthT = cleanZero(Math.trunc(((rootT * 3)) / 2));
            var octT = (rootT * 2);
            var pulses = clampInt((pulsesIn || 8), 2, 16);
            var pulseSamples = Math.max(384, truncDivV3(nSamples, pulses));
            var gainBps = clampInt((gainBpsIn || 7800), 800, 9800);
            var mix = (((prngPort.ops.mixU32(((((seedU32In || 2654435769)) >>> 0) ^ 741852963))) >>> 0) || 2654435769);
            var hitMask = ((1 | (((1) | 0) << (1))) | (((1) | 0) << (3)));
            if ((pulses >= 6)) {
              hitMask = (hitMask | ((((1) | 0) << (4)) | (((1) | 0) << (5))));
            }
            if (((pulses >= 8) && ((mix & 1) === 1))) {
              hitMask = (hitMask | (((1) | 0) << (6)));
            }
            var slugLen = Math.min(9600, Math.max(512, pulseSamples));
            var slugBus = polyPort.encode({ "frameTag": "POLY_STRING_CMD", "voiceFreqsTenths": [rootT, fifthT, octT], "nSamples": slugLen, "sampleRate": SAMPLE_RATE, "rakeSamples": 72, "strumDir": 1, "voicingMode": 1, "pluckNode": 3, "dampingSlope": 2, "attackSamples": 10, "pickAirGainQ10": 420, "gainQ10": 1024, "saltU32": mix });
            var thStL = [0, 0, 0, 0, 0, 0];
            var thStR = [0, 0, 0, 0, 0, 0];
            var biteStL = [0, 0, 0, 0, 0, 0];
            var biteStR = [0, 0, 0, 0, 0, 0];
            var svfBlk8 = new Int32Array(8);
            var poleLp8 = [0, 0, 0, 0, 0, 0, 0, 0];
            var remMosh10 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
            var env20 = 0;
            var curSlot = (-1);
            var slotAge = 0;
            var gateCut = Math.min((pulseSamples - 48), cleanZero(Math.trunc(((SAMPLE_RATE * 72)) / 1000)));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var slot = Math.min((pulses - 1), truncDivV3(i, pulseSamples));
              if ((slot !== curSlot)) {
                curSlot = slot;
                slotAge = 0;
                env20 = ((((((hitMask) >>> 0) >>> (slot)) & 1) === 1) ? 1048576 : 0);
              } else {
                slotAge += 1;
              }
              if ((slotAge > gateCut)) {
                env20 = coreOps.stepEnvQ20(env20, 180);
              } else {
                env20 = coreOps.stepEnvQ20(env20, 2600);
              }
              if (((env20 <= 512) || (slotAge >= slugLen))) {
                pcmL[i] = 0;
                pcmR[i] = 0;
                continue;
              }
              var atk10 = ((slotAge < 48) ? cleanZero(Math.trunc(((slotAge * 1024)) / 48)) : 1024);
              var env10 = (((((((env20) >>> 0) >>> (10)) * atk10)) | 0) >> (10));
              var sMid = cleanZero(Math.trunc((slugBus.railA[slotAge]) / 4));
              var sSide = cleanZero(Math.trunc((slugBus.railB[slotAge]) / 3));
              var inL = (sMid + sSide);
              var inR = (sMid - sSide);
              var tightL = stepS89PoleYxInto(inL, poleLp8, remMosh10, 0, 32);
              var tightR = stepS89PoleYxInto(inR, poleLp8, remMosh10, 1, 32);
              var drvL = cleanZero(Math.trunc(((tightL * 6)) / 1));
              var drvR = cleanZero(Math.trunc(((tightR * 6)) / 1));
              var clipL = truncDivV3((drvL * 4200000), (1800000 + Math.abs(drvL)));
              var clipR = truncDivV3((drvR * 4200000), (1800000 + Math.abs(drvR)));
              stepSvfChamberYxInto(clipL, thStL, svfBlk8, 16, 400);
              stepSvfChamberYxInto(clipR, thStR, svfBlk8, 17, 400);
              stepSvfChamberYxInto(clipL, biteStL, svfBlk8, 268, 440);
              stepSvfChamberYxInto(clipR, biteStR, svfBlk8, 276, 440);
              var thL = cleanZero(Math.trunc(((thStL[0] * 460)) / 1024));
              var btL = cleanZero(Math.trunc(((biteStL[0] * 380)) / 1024));
              var thR = cleanZero(Math.trunc(((thStR[0] * 460)) / 1024));
              var btR = cleanZero(Math.trunc(((biteStR[0] * 380)) / 1024));
              var cabInL = ((clipL + thL) + btL);
              var cabInR = ((clipR + thR) + btR);
              stepS89PoleYxInto(cabInL, poleLp8, remMosh10, 2, 430);
              stepS89PoleYxInto(poleLp8[2], poleLp8, remMosh10, 3, 430);
              stepS89PoleYxInto(cabInR, poleLp8, remMosh10, 4, 430);
              stepS89PoleYxInto(poleLp8[4], poleLp8, remMosh10, 5, 430);
              var dcOutL = stepS89PoleYxInto(poleLp8[3], poleLp8, remMosh10, 6, 6);
              var dcOutR = stepS89PoleYxInto(poleLp8[5], poleLp8, remMosh10, 7, 6);
              var gatedL = cleanZero(Math.trunc(((dcOutL * env10)) / 1024));
              var gatedR = cleanZero(Math.trunc(((dcOutR * env10)) / 1024));
              var outL = clampInt(phiCarryDivYxInto((gatedL * gainBps), 8400, remMosh10, 8), (-INT24_MAX), INT24_MAX);
              var outR = clampInt(phiCarryDivYxInto((gatedR * gainBps), 8400, remMosh10, 9), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outL;
              pcmR[i] = outR;
              var mag = Math.max(Math.abs(outL), Math.abs(outR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function decodeYx12OrHex(codeOrHex) {
            /* @dqf:L1068 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeYx12(codeOrHex);
          }
          function verifyCompiledBrick() {
            var dChamber_svfChamber = chamber_svfChamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_svfChamber = chamber_svfChamber.stepBusRev(dChamber_svfChamber);
            if (!DQF.deepEq(bChamber_svfChamber, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_svfChamber = false;
            try { chamber_svfChamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_svfChamber = ef instanceof RangeError; }
            if (!threwFuse_svfChamber || chamber_svfChamber.inspectBus().tripped !== 1) return false;
            for (var c = YX1_BASE; c < YX1_LIMIT; c++) {
              var dec = decodeYx12(c);
              if (!((!((dec.code !== c) || (encodeYx12(dec) !== c))))) return false;
            }
            var refCode = encodeYx12(YX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("YX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = unpackAndHealPatchHex(badHex);
              if (!((!(((((!healed.ok) || (!healed.healed)) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var peeled = peelSpecimenEssence("RedJon DylanKidd OrlaSecret EnigmaBeats chuggyopen5ths wildflowers nylon noir moshpit");
            var ser = JSON.stringify(peeled);
            if (!((!hasAnySubCiV3(ser, ["redjon", "dylankidd", "orlasecret", "enigmabeats"])))) return false;
            if (!((!((((peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1]) + peeled.unityPartitionBps[2]) + peeled.unityPartitionBps[3]) !== 10000)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((!(prngPort.stepRev(s1) !== s0)))) return false;
            var chugCode = encodeYx12(YX_PRESETS_6[1].spec);
            var cueA = planBarUnpluggedCue(refCode, { "barIdx": 1, "secKind": "intro", "loud": false, "pulses": 8 }, s0);
            var diverged = false;
            var cur = s0;
            for (var w = 0; w < 8; w++) {
              cur = prngPort.stepFwd(cur);
              var cueB = planBarUnpluggedCue(refCode, { "barIdx": 1, "secKind": "intro", "loud": false, "pulses": 8 }, cur);
              if (((cueB.strumPatternMask !== cueA.strumPatternMask) || (cueB.rakeJitterIdx !== cueA.rakeJitterIdx))) {
                diverged = true;
              }
            }
            var pcmAc = renderAcousticCueInt24([1470, 2205, 2940], 240, chugCode, null, 7800, s0);
            var pcmNoir = renderFeltNoirPianoInt24([1470, 1838, 2205], 240, refCode, 7400, s1);
            var pcmMosh = renderMoshpitChugBarInt24(1470, 240, 4, chugCode, 7800, s0);
            if (!((!(((!pcmAc) || (pcmAc.peak <= 50000)) || (pcmAc.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmNoir) || (pcmNoir.peak <= 50000)) || (pcmNoir.peak > INT24_MAX))))) return false;
            if (!((!(((!pcmMosh) || (pcmMosh.peak <= 50000)) || (pcmMosh.peak > INT24_MAX))))) return false;
            var gridCue = { "pulses": 4, "pulseMs": 120, "strumPatternMask": 5, "chugPatternMask": 0, "acousticBody": 1, "jangleAndCourse": 1, "micWoodAir": 0 };
            var pcmGridExact = renderAcousticCueInt24([1470, 2205, 2940], 480, chugCode, gridCue, 7800, s0);
            var pcmGridTail = renderAcousticCueInt24([1470, 2205, 2940], 640, chugCode, gridCue, 7800, s0);
            var beat3Sample = (2 * cleanZero(Math.trunc(((SAMPLE_RATE * 120)) / 1000)));
            if (!((!(pcmGridExact.pcmL[(beat3Sample + 64)] !== pcmGridTail.pcmL[(beat3Sample + 64)])))) return false;
            var decayCue = { "pulses": 1, "pulseMs": 320, "strumPatternMask": 1, "chugPatternMask": 0, "acousticBody": 0, "jangleAndCourse": 0, "micWoodAir": 0 };
            var pcmDecay = renderAcousticCueInt24([824, 1236, 1648], 320, refCode, decayCue, 7800, s0);
            var nDec = pcmDecay.pcmL.length;
            var earlyHfYx = measureWindowHfSlopeYx(pcmDecay.pcmL, 1, 1600);
            var lateHfYx = measureWindowHfSlopeYx(pcmDecay.pcmL, cleanZero(Math.trunc(((nDec * 3)) / 5)), (nDec - 900));
            if (!(((lateHfYx > 0) && (earlyHfYx >= (2 * lateHfYx))))) return false;
            var jangleCode = encodeYx12(YX_PRESETS_6[2].spec);
            var pcm12 = renderAcousticCueInt24([1320, 1980, 2640], 240, jangleCode, null, 7800, s0);
            if (!(((pcm12.peak > 50000) && (pcm12.peak <= INT24_MAX)))) return false;
            var stereoCue = planBarUnpluggedCue(refCode, { "barIdx": 0, "secKind": "intro", "loud": false, "pulses": 8 }, s0);
            stereoCue.pulseMs = 240;
            var pcmSitka = renderAcousticCueInt24([1320, 1980, 2640, 3300], 1920, refCode, stereoCue, 7800, s0);
            var absSumL = 0;
            var absSumR = 0;
            for (var siBal = 0; siBal < pcmSitka.pcmL.length; siBal += 4) {
              absSumL += Math.abs(pcmSitka.pcmL[siBal]);
              absSumR += Math.abs(pcmSitka.pcmR[siBal]);
            }
            if (!(((absSumL > 0) && (absSumR > 0)))) return false;
            if (!((((absSumR * 100) >= (absSumL * 82)) && ((absSumL * 100) >= (absSumR * 82))))) return false;
            var revStYx = [0, 0, 0, 0, 0, 0];
            var revBlkYx = new Int32Array(8);
            var hpHistYx = new Int32Array(32);
            var xHistYx = new Int32Array(32);
            var poleLpYx = [0];
            var poleRemYx = [0];
            var poleEHistYx = new Int32Array(32);
            for (var ryi = 0; ryi < 32; ryi++) {
              var xSmpYx = (((ryi * 4129) - 58000) * 15);
              xHistYx[ryi] = xSmpYx;
              stepSvfChamberYxInto(xSmpYx, revStYx, revBlkYx, 29, 400);
              hpHistYx[ryi] = revStYx[5];
              poleEHistYx[ryi] = stepS89PoleYxInto(xSmpYx, poleLpYx, poleRemYx, 0, 420);
            }
            for (var ryj = 31; ryj >= 0; ryj--) {
              var xRecYx = stepSvfChamberYxRevInto(hpHistYx[ryj], revStYx, revBlkYx, 29, 400);
              var xPoleRecYx = stepS89PoleYxRevInto(poleEHistYx[ryj], poleLpYx, poleRemYx, 0, 420);
              if (!(((xRecYx === xHistYx[ryj]) && (xPoleRecYx === xHistYx[ryj])))) return false;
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
            YX1_BASE: YX1_BASE,
            YX1_SPAN: YX1_SPAN,
            YX_PRESETS_6: YX_PRESETS_6,
            encodeYx12: encodeYx12,
            decodeYx12: decodeYx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarUnpluggedCue: planBarUnpluggedCue,
            renderAcousticCueInt24: renderAcousticCueInt24,
            renderFeltNoirPianoInt24: renderFeltNoirPianoInt24,
            renderMoshpitChugBarInt24: renderMoshpitChugBarInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeYx12,
            decode: decodeYx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_acoustic_unplugged);
    })();

    return DQF;
  }

  install_music_acoustic_unplugged._dqfInstallId = "install_music_acoustic_unplugged";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_acoustic_unplugged);
  }
  if (root && root.DQF) {
    root.DQF.install_music_acoustic_unplugged = install_music_acoustic_unplugged;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_acoustic_unplugged: install_music_acoustic_unplugged };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
