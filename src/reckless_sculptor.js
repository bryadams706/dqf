/* @dqf-generated-from src/dqf/reckless_sculptor.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/reckless_sculptor.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/reckless_sculptor.cart.dqf
 * Bricks (2): dqf.reckless_sculptor_orbit, dqf.reckless_sculptor
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_reckless_sculptor(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0087343:B317:141:44871";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var truncDivV3 = _v3.truncDivV3;
    var clampIntV3 = _v3.clampIntV3;
    var isSafeIntV3 = _v3.isSafeIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;
    var assertOrbitalPort = DQF.assertOrbitalPort;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.reckless_sculptor_orbit",
        kind: "stepper",
        requires: [],
        pins: { in: "reckless_sculpt_frame", out: "reckless_sculpt_frame" },
        doc: {
          summary: "Reversible 2-stage Keystone-Lock & [S19] 7/12 Damped-I Sculptor stepper: pins an immutable reckless spark slot while chiseling surrounding 3-bit slot nibbles toward quarter-wave bridge targets with pure XOR/delta 0-LSB receipts.",
          in: "RECKLESS_SCULPT_FRAME { frameTag: 'RECKLESS_SCULPT_FRAME', stage, relaxI, rx1Code, keystoneSlot, slotCount, picksPacked, bridgePacked, rubMask8 }",
          out: "{ state: RECKLESS_SCULPT_FRAME, receipt: RECKLESS_SCULPT_RECEIPT } where stepRev(stepFwd(x)) === x to 0 LSB with pure state-coupled delta/XOR receipts",
          rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S19", "S20", "S38", "S89"],
          guards: ["Never mutate the locked keystoneSlot during stage 0..2 sculpting passes; only surrounding unlocked slots chisel toward bridgePacked (ROSETTA-FIRST).", "Emit pure transition delta receipts { dStage, dRelax, xorPacked, xorRub8 } with zero full-state snapshots and strict ASSERT_PORT RangeError/TypeError boundaries (CLASS-21 / CLASS-39)."]
        },
        datum: function () { return {"frameTag": "RECKLESS_SCULPT_FRAME", "stage": 0, "relaxI": 2400, "rx1Code": 129447, "keystoneSlot": 0, "slotCount": 3, "picksPacked": 1, "bridgePacked": 73, "rubMask8": 6}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.rx1_sculpt_chamber` (alias: `rx1Chamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_RX1CHAMBER_R = 54794158;
          var CHAMBER_RX1CHAMBER_MAX = 109588316;
          var CHAMBER_RX1CHAMBER_FUSE = 4294967295;
          function orbFwd_rx1Chamber_0_s19(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wstage = bus[inOff + 0];
            var Wrelax = bus[inOff + 1];
            var Wpicks = bus[inOff + 2];
            var Wrub = bus[inOff + 3];
            var WdStage = bus[inOff + 4];
            var WdRelax = bus[inOff + 5];
            var WxorPicks = bus[inOff + 6];
            var WxorRub = bus[inOff + 7];
            if (Wstage === 4294967295 || Wstage > 109588316 || Wrelax === 4294967295 || Wrelax > 109588316 || Wpicks === 4294967295 || Wpicks > 109588316 || Wrub === 4294967295 || Wrub > 109588316 || WdStage === 4294967295 || WdStage > 109588316 || WdRelax === 4294967295 || WdRelax > 109588316 || WxorPicks === 4294967295 || WxorPicks > 109588316 || WxorRub === 4294967295 || WxorRub > 109588316) {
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
            var Wst1 = ((Wstage + WdStage) - R);
            var Wrl1 = ((Wrelax - WdRelax) + R);
            if (!((((((((((((Wstage >= (R - 64)) && (Wstage <= (R + 64))) && ((WdStage >= (R - 64)) && (WdStage <= (R + 64)))) && ((Wst1 >= (R - 64)) && (Wst1 <= (R + 64)))) && ((Wrelax >= (R - 4800)) && (Wrelax <= (R + 4800)))) && ((WdRelax >= (R - 4800)) && (WdRelax <= (R + 4800)))) && ((Wrl1 >= (R - 4800)) && (Wrl1 <= (R + 4800)))) && ((Wpicks >= (R - 16777216)) && (Wpicks <= (R + 16777215)))) && ((WxorPicks >= (R - 16777216)) && (WxorPicks <= (R + 16777215)))) && ((Wrub >= (R - 256)) && (Wrub <= (R + 255)))) && ((WxorRub >= (R - 256)) && (WxorRub <= (R + 255)))))) {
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
            var Xp0 = ((Wpicks - R) + 16777216);
            var Mp0 = ((WxorPicks - R) + 16777216);
            var Bx0 = ((Xp0 & 1) ^ (R & 1));
            var Bm0 = ((Mp0 & 1) ^ (R & 1));
            var Xo0 = (((Xp0 + Mp0) & 1) ^ (R & 1));
            var Xp1 = cleanZero(((Xp0 - Bx0)) >> 1);
            var Mp1 = cleanZero(((Mp0 - Bm0)) >> 1);
            var Bx1 = ((Xp1 & 1) ^ (R & 1));
            var Bm1 = ((Mp1 & 1) ^ (R & 1));
            var Xo1 = (((Xp1 + Mp1) & 1) ^ (R & 1));
            var Xp2 = cleanZero(((Xp1 - Bx1)) >> 1);
            var Mp2 = cleanZero(((Mp1 - Bm1)) >> 1);
            var Bx2 = ((Xp2 & 1) ^ (R & 1));
            var Bm2 = ((Mp2 & 1) ^ (R & 1));
            var Xo2 = (((Xp2 + Mp2) & 1) ^ (R & 1));
            var Xp3 = cleanZero(((Xp2 - Bx2)) >> 1);
            var Mp3 = cleanZero(((Mp2 - Bm2)) >> 1);
            var Bx3 = ((Xp3 & 1) ^ (R & 1));
            var Bm3 = ((Mp3 & 1) ^ (R & 1));
            var Xo3 = (((Xp3 + Mp3) & 1) ^ (R & 1));
            var Xp4 = cleanZero(((Xp3 - Bx3)) >> 1);
            var Mp4 = cleanZero(((Mp3 - Bm3)) >> 1);
            var Bx4 = ((Xp4 & 1) ^ (R & 1));
            var Bm4 = ((Mp4 & 1) ^ (R & 1));
            var Xo4 = (((Xp4 + Mp4) & 1) ^ (R & 1));
            var Xp5 = cleanZero(((Xp4 - Bx4)) >> 1);
            var Mp5 = cleanZero(((Mp4 - Bm4)) >> 1);
            var Bx5 = ((Xp5 & 1) ^ (R & 1));
            var Bm5 = ((Mp5 & 1) ^ (R & 1));
            var Xo5 = (((Xp5 + Mp5) & 1) ^ (R & 1));
            var Xp6 = cleanZero(((Xp5 - Bx5)) >> 1);
            var Mp6 = cleanZero(((Mp5 - Bm5)) >> 1);
            var Bx6 = ((Xp6 & 1) ^ (R & 1));
            var Bm6 = ((Mp6 & 1) ^ (R & 1));
            var Xo6 = (((Xp6 + Mp6) & 1) ^ (R & 1));
            var Xp7 = cleanZero(((Xp6 - Bx6)) >> 1);
            var Mp7 = cleanZero(((Mp6 - Bm6)) >> 1);
            var Bx7 = ((Xp7 & 1) ^ (R & 1));
            var Bm7 = ((Mp7 & 1) ^ (R & 1));
            var Xo7 = (((Xp7 + Mp7) & 1) ^ (R & 1));
            var Xp8 = cleanZero(((Xp7 - Bx7)) >> 1);
            var Mp8 = cleanZero(((Mp7 - Bm7)) >> 1);
            var Bx8 = ((Xp8 & 1) ^ (R & 1));
            var Bm8 = ((Mp8 & 1) ^ (R & 1));
            var Xo8 = (((Xp8 + Mp8) & 1) ^ (R & 1));
            var Xp9 = cleanZero(((Xp8 - Bx8)) >> 1);
            var Mp9 = cleanZero(((Mp8 - Bm8)) >> 1);
            var Bx9 = ((Xp9 & 1) ^ (R & 1));
            var Bm9 = ((Mp9 & 1) ^ (R & 1));
            var Xo9 = (((Xp9 + Mp9) & 1) ^ (R & 1));
            var Xp10 = cleanZero(((Xp9 - Bx9)) >> 1);
            var Mp10 = cleanZero(((Mp9 - Bm9)) >> 1);
            var Bx10 = ((Xp10 & 1) ^ (R & 1));
            var Bm10 = ((Mp10 & 1) ^ (R & 1));
            var Xo10 = (((Xp10 + Mp10) & 1) ^ (R & 1));
            var Xp11 = cleanZero(((Xp10 - Bx10)) >> 1);
            var Mp11 = cleanZero(((Mp10 - Bm10)) >> 1);
            var Bx11 = ((Xp11 & 1) ^ (R & 1));
            var Bm11 = ((Mp11 & 1) ^ (R & 1));
            var Xo11 = (((Xp11 + Mp11) & 1) ^ (R & 1));
            var Xp12 = cleanZero(((Xp11 - Bx11)) >> 1);
            var Mp12 = cleanZero(((Mp11 - Bm11)) >> 1);
            var Bx12 = ((Xp12 & 1) ^ (R & 1));
            var Bm12 = ((Mp12 & 1) ^ (R & 1));
            var Xo12 = (((Xp12 + Mp12) & 1) ^ (R & 1));
            var Xp13 = cleanZero(((Xp12 - Bx12)) >> 1);
            var Mp13 = cleanZero(((Mp12 - Bm12)) >> 1);
            var Bx13 = ((Xp13 & 1) ^ (R & 1));
            var Bm13 = ((Mp13 & 1) ^ (R & 1));
            var Xo13 = (((Xp13 + Mp13) & 1) ^ (R & 1));
            var Xp14 = cleanZero(((Xp13 - Bx13)) >> 1);
            var Mp14 = cleanZero(((Mp13 - Bm13)) >> 1);
            var Bx14 = ((Xp14 & 1) ^ (R & 1));
            var Bm14 = ((Mp14 & 1) ^ (R & 1));
            var Xo14 = (((Xp14 + Mp14) & 1) ^ (R & 1));
            var Xp15 = cleanZero(((Xp14 - Bx14)) >> 1);
            var Mp15 = cleanZero(((Mp14 - Bm14)) >> 1);
            var Bx15 = ((Xp15 & 1) ^ (R & 1));
            var Bm15 = ((Mp15 & 1) ^ (R & 1));
            var Xo15 = (((Xp15 + Mp15) & 1) ^ (R & 1));
            var Xp16 = cleanZero(((Xp15 - Bx15)) >> 1);
            var Mp16 = cleanZero(((Mp15 - Bm15)) >> 1);
            var Bx16 = ((Xp16 & 1) ^ (R & 1));
            var Bm16 = ((Mp16 & 1) ^ (R & 1));
            var Xo16 = (((Xp16 + Mp16) & 1) ^ (R & 1));
            var Xp17 = cleanZero(((Xp16 - Bx16)) >> 1);
            var Mp17 = cleanZero(((Mp16 - Bm16)) >> 1);
            var Bx17 = ((Xp17 & 1) ^ (R & 1));
            var Bm17 = ((Mp17 & 1) ^ (R & 1));
            var Xo17 = (((Xp17 + Mp17) & 1) ^ (R & 1));
            var Xp18 = cleanZero(((Xp17 - Bx17)) >> 1);
            var Mp18 = cleanZero(((Mp17 - Bm17)) >> 1);
            var Bx18 = ((Xp18 & 1) ^ (R & 1));
            var Bm18 = ((Mp18 & 1) ^ (R & 1));
            var Xo18 = (((Xp18 + Mp18) & 1) ^ (R & 1));
            var Xp19 = cleanZero(((Xp18 - Bx18)) >> 1);
            var Mp19 = cleanZero(((Mp18 - Bm18)) >> 1);
            var Bx19 = ((Xp19 & 1) ^ (R & 1));
            var Bm19 = ((Mp19 & 1) ^ (R & 1));
            var Xo19 = (((Xp19 + Mp19) & 1) ^ (R & 1));
            var Xp20 = cleanZero(((Xp19 - Bx19)) >> 1);
            var Mp20 = cleanZero(((Mp19 - Bm19)) >> 1);
            var Bx20 = ((Xp20 & 1) ^ (R & 1));
            var Bm20 = ((Mp20 & 1) ^ (R & 1));
            var Xo20 = (((Xp20 + Mp20) & 1) ^ (R & 1));
            var Xp21 = cleanZero(((Xp20 - Bx20)) >> 1);
            var Mp21 = cleanZero(((Mp20 - Bm20)) >> 1);
            var Bx21 = ((Xp21 & 1) ^ (R & 1));
            var Bm21 = ((Mp21 & 1) ^ (R & 1));
            var Xo21 = (((Xp21 + Mp21) & 1) ^ (R & 1));
            var Xp22 = cleanZero(((Xp21 - Bx21)) >> 1);
            var Mp22 = cleanZero(((Mp21 - Bm21)) >> 1);
            var Bx22 = ((Xp22 & 1) ^ (R & 1));
            var Bm22 = ((Mp22 & 1) ^ (R & 1));
            var Xo22 = (((Xp22 + Mp22) & 1) ^ (R & 1));
            var Xp23 = cleanZero(((Xp22 - Bx22)) >> 1);
            var Mp23 = cleanZero(((Mp22 - Bm22)) >> 1);
            var Bx23 = ((Xp23 & 1) ^ (R & 1));
            var Xo23 = (((Xp23 + Mp23) & 1) ^ (R & 1));
            var Xp24 = cleanZero(((Xp23 - Bx23)) >> 1);
            var Ac23 = ((Xp24 * 2) + Xo23);
            var Ac22 = ((Ac23 * 2) + Xo22);
            var Ac21 = ((Ac22 * 2) + Xo21);
            var Ac20 = ((Ac21 * 2) + Xo20);
            var Ac19 = ((Ac20 * 2) + Xo19);
            var Ac18 = ((Ac19 * 2) + Xo18);
            var Ac17 = ((Ac18 * 2) + Xo17);
            var Ac16 = ((Ac17 * 2) + Xo16);
            var Ac15 = ((Ac16 * 2) + Xo15);
            var Ac14 = ((Ac15 * 2) + Xo14);
            var Ac13 = ((Ac14 * 2) + Xo13);
            var Ac12 = ((Ac13 * 2) + Xo12);
            var Ac11 = ((Ac12 * 2) + Xo11);
            var Ac10 = ((Ac11 * 2) + Xo10);
            var Ac9 = ((Ac10 * 2) + Xo9);
            var Ac8 = ((Ac9 * 2) + Xo8);
            var Ac7 = ((Ac8 * 2) + Xo7);
            var Ac6 = ((Ac7 * 2) + Xo6);
            var Ac5 = ((Ac6 * 2) + Xo5);
            var Ac4 = ((Ac5 * 2) + Xo4);
            var Ac3 = ((Ac4 * 2) + Xo3);
            var Ac2 = ((Ac3 * 2) + Xo2);
            var Ac1 = ((Ac2 * 2) + Xo1);
            var Ac0 = ((Ac1 * 2) + Xo0);
            var Xr0 = ((Wrub - R) + 256);
            var Mr0 = ((WxorRub - R) + 256);
            var Rx0 = ((Xr0 & 1) ^ (R & 1));
            var Rm0 = ((Mr0 & 1) ^ (R & 1));
            var Ro0 = (((Xr0 + Mr0) & 1) ^ (R & 1));
            var Xr1 = cleanZero(((Xr0 - Rx0)) >> 1);
            var Mr1 = cleanZero(((Mr0 - Rm0)) >> 1);
            var Rx1 = ((Xr1 & 1) ^ (R & 1));
            var Rm1 = ((Mr1 & 1) ^ (R & 1));
            var Ro1 = (((Xr1 + Mr1) & 1) ^ (R & 1));
            var Xr2 = cleanZero(((Xr1 - Rx1)) >> 1);
            var Mr2 = cleanZero(((Mr1 - Rm1)) >> 1);
            var Rx2 = ((Xr2 & 1) ^ (R & 1));
            var Rm2 = ((Mr2 & 1) ^ (R & 1));
            var Ro2 = (((Xr2 + Mr2) & 1) ^ (R & 1));
            var Xr3 = cleanZero(((Xr2 - Rx2)) >> 1);
            var Mr3 = cleanZero(((Mr2 - Rm2)) >> 1);
            var Rx3 = ((Xr3 & 1) ^ (R & 1));
            var Rm3 = ((Mr3 & 1) ^ (R & 1));
            var Ro3 = (((Xr3 + Mr3) & 1) ^ (R & 1));
            var Xr4 = cleanZero(((Xr3 - Rx3)) >> 1);
            var Mr4 = cleanZero(((Mr3 - Rm3)) >> 1);
            var Rx4 = ((Xr4 & 1) ^ (R & 1));
            var Rm4 = ((Mr4 & 1) ^ (R & 1));
            var Ro4 = (((Xr4 + Mr4) & 1) ^ (R & 1));
            var Xr5 = cleanZero(((Xr4 - Rx4)) >> 1);
            var Mr5 = cleanZero(((Mr4 - Rm4)) >> 1);
            var Rx5 = ((Xr5 & 1) ^ (R & 1));
            var Rm5 = ((Mr5 & 1) ^ (R & 1));
            var Ro5 = (((Xr5 + Mr5) & 1) ^ (R & 1));
            var Xr6 = cleanZero(((Xr5 - Rx5)) >> 1);
            var Mr6 = cleanZero(((Mr5 - Rm5)) >> 1);
            var Rx6 = ((Xr6 & 1) ^ (R & 1));
            var Rm6 = ((Mr6 & 1) ^ (R & 1));
            var Ro6 = (((Xr6 + Mr6) & 1) ^ (R & 1));
            var Xr7 = cleanZero(((Xr6 - Rx6)) >> 1);
            var Mr7 = cleanZero(((Mr6 - Rm6)) >> 1);
            var Rx7 = ((Xr7 & 1) ^ (R & 1));
            var Ro7 = (((Xr7 + Mr7) & 1) ^ (R & 1));
            var Xr8 = cleanZero(((Xr7 - Rx7)) >> 1);
            var Ar7 = ((Xr8 * 2) + Ro7);
            var Ar6 = ((Ar7 * 2) + Ro6);
            var Ar5 = ((Ar6 * 2) + Ro5);
            var Ar4 = ((Ar5 * 2) + Ro4);
            var Ar3 = ((Ar4 * 2) + Ro3);
            var Ar2 = ((Ar3 * 2) + Ro2);
            var Ar1 = ((Ar2 * 2) + Ro1);
            var Ar0 = ((Ar1 * 2) + Ro0);
            var _o0 = ((Wstage + WdStage) - R);
            var _o1 = ((Wrelax - WdRelax) + R);
            var _o2 = ((Ac0 - 16777216) + R);
            var _o3 = ((Ar0 - 256) + R);
            var _o4 = WdStage;
            var _o5 = WdRelax;
            var _o6 = WxorPicks;
            var _o7 = WxorRub;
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
          function orbRev_rx1Chamber_0_s19(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var WstageO = bus[outOff + 0];
            var WrelaxO = bus[outOff + 1];
            var WpicksO = bus[outOff + 2];
            var WrubO = bus[outOff + 3];
            var WdStageO = bus[outOff + 4];
            var WdRelaxO = bus[outOff + 5];
            var WxorPicksO = bus[outOff + 6];
            var WxorRubO = bus[outOff + 7];
            if (WstageO === 4294967295 || WstageO > 109588316 || WrelaxO === 4294967295 || WrelaxO > 109588316 || WpicksO === 4294967295 || WpicksO > 109588316 || WrubO === 4294967295 || WrubO > 109588316 || WdStageO === 4294967295 || WdStageO > 109588316 || WdRelaxO === 4294967295 || WdRelaxO > 109588316 || WxorPicksO === 4294967295 || WxorPicksO > 109588316 || WxorRubO === 4294967295 || WxorRubO > 109588316) {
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
            var Wst0 = ((WstageO - WdStageO) + R);
            var Wrl0 = ((WrelaxO + WdRelaxO) - R);
            if (!((((((((((((WstageO >= (R - 64)) && (WstageO <= (R + 64))) && ((WdStageO >= (R - 64)) && (WdStageO <= (R + 64)))) && ((Wst0 >= (R - 64)) && (Wst0 <= (R + 64)))) && ((WrelaxO >= (R - 4800)) && (WrelaxO <= (R + 4800)))) && ((WdRelaxO >= (R - 4800)) && (WdRelaxO <= (R + 4800)))) && ((Wrl0 >= (R - 4800)) && (Wrl0 <= (R + 4800)))) && ((WpicksO >= (R - 16777216)) && (WpicksO <= (R + 16777215)))) && ((WxorPicksO >= (R - 16777216)) && (WxorPicksO <= (R + 16777215)))) && ((WrubO >= (R - 256)) && (WrubO <= (R + 255)))) && ((WxorRubO >= (R - 256)) && (WxorRubO <= (R + 255)))))) {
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
            var Xp0 = ((WpicksO - R) + 16777216);
            var Mp0 = ((WxorPicksO - R) + 16777216);
            var Bx0 = ((Xp0 & 1) ^ (R & 1));
            var Bm0 = ((Mp0 & 1) ^ (R & 1));
            var Xo0 = (((Xp0 + Mp0) & 1) ^ (R & 1));
            var Xp1 = cleanZero(((Xp0 - Bx0)) >> 1);
            var Mp1 = cleanZero(((Mp0 - Bm0)) >> 1);
            var Bx1 = ((Xp1 & 1) ^ (R & 1));
            var Bm1 = ((Mp1 & 1) ^ (R & 1));
            var Xo1 = (((Xp1 + Mp1) & 1) ^ (R & 1));
            var Xp2 = cleanZero(((Xp1 - Bx1)) >> 1);
            var Mp2 = cleanZero(((Mp1 - Bm1)) >> 1);
            var Bx2 = ((Xp2 & 1) ^ (R & 1));
            var Bm2 = ((Mp2 & 1) ^ (R & 1));
            var Xo2 = (((Xp2 + Mp2) & 1) ^ (R & 1));
            var Xp3 = cleanZero(((Xp2 - Bx2)) >> 1);
            var Mp3 = cleanZero(((Mp2 - Bm2)) >> 1);
            var Bx3 = ((Xp3 & 1) ^ (R & 1));
            var Bm3 = ((Mp3 & 1) ^ (R & 1));
            var Xo3 = (((Xp3 + Mp3) & 1) ^ (R & 1));
            var Xp4 = cleanZero(((Xp3 - Bx3)) >> 1);
            var Mp4 = cleanZero(((Mp3 - Bm3)) >> 1);
            var Bx4 = ((Xp4 & 1) ^ (R & 1));
            var Bm4 = ((Mp4 & 1) ^ (R & 1));
            var Xo4 = (((Xp4 + Mp4) & 1) ^ (R & 1));
            var Xp5 = cleanZero(((Xp4 - Bx4)) >> 1);
            var Mp5 = cleanZero(((Mp4 - Bm4)) >> 1);
            var Bx5 = ((Xp5 & 1) ^ (R & 1));
            var Bm5 = ((Mp5 & 1) ^ (R & 1));
            var Xo5 = (((Xp5 + Mp5) & 1) ^ (R & 1));
            var Xp6 = cleanZero(((Xp5 - Bx5)) >> 1);
            var Mp6 = cleanZero(((Mp5 - Bm5)) >> 1);
            var Bx6 = ((Xp6 & 1) ^ (R & 1));
            var Bm6 = ((Mp6 & 1) ^ (R & 1));
            var Xo6 = (((Xp6 + Mp6) & 1) ^ (R & 1));
            var Xp7 = cleanZero(((Xp6 - Bx6)) >> 1);
            var Mp7 = cleanZero(((Mp6 - Bm6)) >> 1);
            var Bx7 = ((Xp7 & 1) ^ (R & 1));
            var Bm7 = ((Mp7 & 1) ^ (R & 1));
            var Xo7 = (((Xp7 + Mp7) & 1) ^ (R & 1));
            var Xp8 = cleanZero(((Xp7 - Bx7)) >> 1);
            var Mp8 = cleanZero(((Mp7 - Bm7)) >> 1);
            var Bx8 = ((Xp8 & 1) ^ (R & 1));
            var Bm8 = ((Mp8 & 1) ^ (R & 1));
            var Xo8 = (((Xp8 + Mp8) & 1) ^ (R & 1));
            var Xp9 = cleanZero(((Xp8 - Bx8)) >> 1);
            var Mp9 = cleanZero(((Mp8 - Bm8)) >> 1);
            var Bx9 = ((Xp9 & 1) ^ (R & 1));
            var Bm9 = ((Mp9 & 1) ^ (R & 1));
            var Xo9 = (((Xp9 + Mp9) & 1) ^ (R & 1));
            var Xp10 = cleanZero(((Xp9 - Bx9)) >> 1);
            var Mp10 = cleanZero(((Mp9 - Bm9)) >> 1);
            var Bx10 = ((Xp10 & 1) ^ (R & 1));
            var Bm10 = ((Mp10 & 1) ^ (R & 1));
            var Xo10 = (((Xp10 + Mp10) & 1) ^ (R & 1));
            var Xp11 = cleanZero(((Xp10 - Bx10)) >> 1);
            var Mp11 = cleanZero(((Mp10 - Bm10)) >> 1);
            var Bx11 = ((Xp11 & 1) ^ (R & 1));
            var Bm11 = ((Mp11 & 1) ^ (R & 1));
            var Xo11 = (((Xp11 + Mp11) & 1) ^ (R & 1));
            var Xp12 = cleanZero(((Xp11 - Bx11)) >> 1);
            var Mp12 = cleanZero(((Mp11 - Bm11)) >> 1);
            var Bx12 = ((Xp12 & 1) ^ (R & 1));
            var Bm12 = ((Mp12 & 1) ^ (R & 1));
            var Xo12 = (((Xp12 + Mp12) & 1) ^ (R & 1));
            var Xp13 = cleanZero(((Xp12 - Bx12)) >> 1);
            var Mp13 = cleanZero(((Mp12 - Bm12)) >> 1);
            var Bx13 = ((Xp13 & 1) ^ (R & 1));
            var Bm13 = ((Mp13 & 1) ^ (R & 1));
            var Xo13 = (((Xp13 + Mp13) & 1) ^ (R & 1));
            var Xp14 = cleanZero(((Xp13 - Bx13)) >> 1);
            var Mp14 = cleanZero(((Mp13 - Bm13)) >> 1);
            var Bx14 = ((Xp14 & 1) ^ (R & 1));
            var Bm14 = ((Mp14 & 1) ^ (R & 1));
            var Xo14 = (((Xp14 + Mp14) & 1) ^ (R & 1));
            var Xp15 = cleanZero(((Xp14 - Bx14)) >> 1);
            var Mp15 = cleanZero(((Mp14 - Bm14)) >> 1);
            var Bx15 = ((Xp15 & 1) ^ (R & 1));
            var Bm15 = ((Mp15 & 1) ^ (R & 1));
            var Xo15 = (((Xp15 + Mp15) & 1) ^ (R & 1));
            var Xp16 = cleanZero(((Xp15 - Bx15)) >> 1);
            var Mp16 = cleanZero(((Mp15 - Bm15)) >> 1);
            var Bx16 = ((Xp16 & 1) ^ (R & 1));
            var Bm16 = ((Mp16 & 1) ^ (R & 1));
            var Xo16 = (((Xp16 + Mp16) & 1) ^ (R & 1));
            var Xp17 = cleanZero(((Xp16 - Bx16)) >> 1);
            var Mp17 = cleanZero(((Mp16 - Bm16)) >> 1);
            var Bx17 = ((Xp17 & 1) ^ (R & 1));
            var Bm17 = ((Mp17 & 1) ^ (R & 1));
            var Xo17 = (((Xp17 + Mp17) & 1) ^ (R & 1));
            var Xp18 = cleanZero(((Xp17 - Bx17)) >> 1);
            var Mp18 = cleanZero(((Mp17 - Bm17)) >> 1);
            var Bx18 = ((Xp18 & 1) ^ (R & 1));
            var Bm18 = ((Mp18 & 1) ^ (R & 1));
            var Xo18 = (((Xp18 + Mp18) & 1) ^ (R & 1));
            var Xp19 = cleanZero(((Xp18 - Bx18)) >> 1);
            var Mp19 = cleanZero(((Mp18 - Bm18)) >> 1);
            var Bx19 = ((Xp19 & 1) ^ (R & 1));
            var Bm19 = ((Mp19 & 1) ^ (R & 1));
            var Xo19 = (((Xp19 + Mp19) & 1) ^ (R & 1));
            var Xp20 = cleanZero(((Xp19 - Bx19)) >> 1);
            var Mp20 = cleanZero(((Mp19 - Bm19)) >> 1);
            var Bx20 = ((Xp20 & 1) ^ (R & 1));
            var Bm20 = ((Mp20 & 1) ^ (R & 1));
            var Xo20 = (((Xp20 + Mp20) & 1) ^ (R & 1));
            var Xp21 = cleanZero(((Xp20 - Bx20)) >> 1);
            var Mp21 = cleanZero(((Mp20 - Bm20)) >> 1);
            var Bx21 = ((Xp21 & 1) ^ (R & 1));
            var Bm21 = ((Mp21 & 1) ^ (R & 1));
            var Xo21 = (((Xp21 + Mp21) & 1) ^ (R & 1));
            var Xp22 = cleanZero(((Xp21 - Bx21)) >> 1);
            var Mp22 = cleanZero(((Mp21 - Bm21)) >> 1);
            var Bx22 = ((Xp22 & 1) ^ (R & 1));
            var Bm22 = ((Mp22 & 1) ^ (R & 1));
            var Xo22 = (((Xp22 + Mp22) & 1) ^ (R & 1));
            var Xp23 = cleanZero(((Xp22 - Bx22)) >> 1);
            var Mp23 = cleanZero(((Mp22 - Bm22)) >> 1);
            var Bx23 = ((Xp23 & 1) ^ (R & 1));
            var Xo23 = (((Xp23 + Mp23) & 1) ^ (R & 1));
            var Xp24 = cleanZero(((Xp23 - Bx23)) >> 1);
            var Ac23 = ((Xp24 * 2) + Xo23);
            var Ac22 = ((Ac23 * 2) + Xo22);
            var Ac21 = ((Ac22 * 2) + Xo21);
            var Ac20 = ((Ac21 * 2) + Xo20);
            var Ac19 = ((Ac20 * 2) + Xo19);
            var Ac18 = ((Ac19 * 2) + Xo18);
            var Ac17 = ((Ac18 * 2) + Xo17);
            var Ac16 = ((Ac17 * 2) + Xo16);
            var Ac15 = ((Ac16 * 2) + Xo15);
            var Ac14 = ((Ac15 * 2) + Xo14);
            var Ac13 = ((Ac14 * 2) + Xo13);
            var Ac12 = ((Ac13 * 2) + Xo12);
            var Ac11 = ((Ac12 * 2) + Xo11);
            var Ac10 = ((Ac11 * 2) + Xo10);
            var Ac9 = ((Ac10 * 2) + Xo9);
            var Ac8 = ((Ac9 * 2) + Xo8);
            var Ac7 = ((Ac8 * 2) + Xo7);
            var Ac6 = ((Ac7 * 2) + Xo6);
            var Ac5 = ((Ac6 * 2) + Xo5);
            var Ac4 = ((Ac5 * 2) + Xo4);
            var Ac3 = ((Ac4 * 2) + Xo3);
            var Ac2 = ((Ac3 * 2) + Xo2);
            var Ac1 = ((Ac2 * 2) + Xo1);
            var Ac0 = ((Ac1 * 2) + Xo0);
            var Xr0 = ((WrubO - R) + 256);
            var Mr0 = ((WxorRubO - R) + 256);
            var Rx0 = ((Xr0 & 1) ^ (R & 1));
            var Rm0 = ((Mr0 & 1) ^ (R & 1));
            var Ro0 = (((Xr0 + Mr0) & 1) ^ (R & 1));
            var Xr1 = cleanZero(((Xr0 - Rx0)) >> 1);
            var Mr1 = cleanZero(((Mr0 - Rm0)) >> 1);
            var Rx1 = ((Xr1 & 1) ^ (R & 1));
            var Rm1 = ((Mr1 & 1) ^ (R & 1));
            var Ro1 = (((Xr1 + Mr1) & 1) ^ (R & 1));
            var Xr2 = cleanZero(((Xr1 - Rx1)) >> 1);
            var Mr2 = cleanZero(((Mr1 - Rm1)) >> 1);
            var Rx2 = ((Xr2 & 1) ^ (R & 1));
            var Rm2 = ((Mr2 & 1) ^ (R & 1));
            var Ro2 = (((Xr2 + Mr2) & 1) ^ (R & 1));
            var Xr3 = cleanZero(((Xr2 - Rx2)) >> 1);
            var Mr3 = cleanZero(((Mr2 - Rm2)) >> 1);
            var Rx3 = ((Xr3 & 1) ^ (R & 1));
            var Rm3 = ((Mr3 & 1) ^ (R & 1));
            var Ro3 = (((Xr3 + Mr3) & 1) ^ (R & 1));
            var Xr4 = cleanZero(((Xr3 - Rx3)) >> 1);
            var Mr4 = cleanZero(((Mr3 - Rm3)) >> 1);
            var Rx4 = ((Xr4 & 1) ^ (R & 1));
            var Rm4 = ((Mr4 & 1) ^ (R & 1));
            var Ro4 = (((Xr4 + Mr4) & 1) ^ (R & 1));
            var Xr5 = cleanZero(((Xr4 - Rx4)) >> 1);
            var Mr5 = cleanZero(((Mr4 - Rm4)) >> 1);
            var Rx5 = ((Xr5 & 1) ^ (R & 1));
            var Rm5 = ((Mr5 & 1) ^ (R & 1));
            var Ro5 = (((Xr5 + Mr5) & 1) ^ (R & 1));
            var Xr6 = cleanZero(((Xr5 - Rx5)) >> 1);
            var Mr6 = cleanZero(((Mr5 - Rm5)) >> 1);
            var Rx6 = ((Xr6 & 1) ^ (R & 1));
            var Rm6 = ((Mr6 & 1) ^ (R & 1));
            var Ro6 = (((Xr6 + Mr6) & 1) ^ (R & 1));
            var Xr7 = cleanZero(((Xr6 - Rx6)) >> 1);
            var Mr7 = cleanZero(((Mr6 - Rm6)) >> 1);
            var Rx7 = ((Xr7 & 1) ^ (R & 1));
            var Ro7 = (((Xr7 + Mr7) & 1) ^ (R & 1));
            var Xr8 = cleanZero(((Xr7 - Rx7)) >> 1);
            var Ar7 = ((Xr8 * 2) + Ro7);
            var Ar6 = ((Ar7 * 2) + Ro6);
            var Ar5 = ((Ar6 * 2) + Ro5);
            var Ar4 = ((Ar5 * 2) + Ro4);
            var Ar3 = ((Ar4 * 2) + Ro3);
            var Ar2 = ((Ar3 * 2) + Ro2);
            var Ar1 = ((Ar2 * 2) + Ro1);
            var Ar0 = ((Ar1 * 2) + Ro0);
            var _i0 = ((WstageO - WdStageO) + R);
            var _i1 = ((WrelaxO + WdRelaxO) - R);
            var _i2 = ((Ac0 - 16777216) + R);
            var _i3 = ((Ar0 - 256) + R);
            var _i4 = WdStageO;
            var _i5 = WdRelaxO;
            var _i6 = WxorPicksO;
            var _i7 = WxorRubO;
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
          function latchTailFuseFwd_rx1Chamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 8; k++) bus[8 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_rx1Chamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 8; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_rx1Chamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 8) {
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBusFwd: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.reckless_sculptor_orbit.rx1Chamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_rx1Chamber(ch, 1);
                throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_rx1Chamber_0_s19(bus, 0, 8)) {
              latchTailFuseFwd_rx1Chamber(ch, 1);
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s19 (OP_FWD).");
            }
            return [bus[8], bus[9], bus[10], bus[11], bus[12], bus[13], bus[14], bus[15]];
          }
      
          function stepBusRev_rx1Chamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 8) {
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBusRev: expected 8-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 8; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.reckless_sculptor_orbit.rx1Chamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_rx1Chamber(ch, 0);
                throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[8 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_rx1Chamber_0_s19(bus, 8, 0)) {
              latchHeadFuseRev_rx1Chamber(ch, 0);
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s19 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]];
          }
      
          function stepSignedFwd_rx1Chamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 8) {
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepSignedFwd: expected 8-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.reckless_sculptor_orbit.rx1Chamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_rx1Chamber(ch, 1);
                throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_rx1Chamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 8; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_rx1Chamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 8) {
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepSignedRev: expected 8-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 8; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.reckless_sculptor_orbit.rx1Chamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_rx1Chamber(ch, 0);
                throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_rx1Chamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 8; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_rx1Chamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 8 || outBuf.length < nf * 8) {
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockFwd: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totIn = nf * 8;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_rx1Chamber(ch, 1);
                throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 8;
              for (var i = 0; i < 8; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_rx1Chamber_0_s19(bus, 0, 8)) {
                latchTailFuseFwd_rx1Chamber(ch, 1);
                throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s19 (frame " + f + ").");
              }
              var bOut = f * 8;
              for (var j = 0; j < 8; j++) outBuf[bOut + j] = cleanZero(bus[8 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_rx1Chamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 8 || inBuf.length < nf * 8) {
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 8 !== 8 && nf > 1) {
              throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockRev: in-place aliasing requires matching in/out arity (8 !== 8).");
            }
            var totOut = nf * 8;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_rx1Chamber(ch, 0);
                throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 8;
              for (var i = 0; i < 8; i++) bus[8 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_rx1Chamber_0_s19(bus, 8, 0)) {
                latchHeadFuseRev_rx1Chamber(ch, 0);
                throw new RangeError("dqf.reckless_sculptor_orbit.rx1Chamber.stepBlockRev: [!] BREAKER fuse tripped at stage s19 (frame " + f + ").");
              }
              var bIn = f * 8;
              for (var j = 0; j < 8; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_rx1Chamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.rx1_sculpt_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2], bus[3], bus[4], bus[5], bus[6], bus[7]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158)), (bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158)), (bus[5] === 4294967295 ? "BREAKER" : cleanZero(bus[5] - 54794158)), (bus[6] === 4294967295 ? "BREAKER" : cleanZero(bus[6] - 54794158)), (bus[7] === 4294967295 ? "BREAKER" : cleanZero(bus[7] - 54794158))] },
            { stage: "s19", raw: [bus[8], bus[9], bus[10], bus[11], bus[12], bus[13], bus[14], bus[15]], delta: [(bus[8] === 4294967295 ? "BREAKER" : cleanZero(bus[8] - 54794158)), (bus[9] === 4294967295 ? "BREAKER" : cleanZero(bus[9] - 54794158)), (bus[10] === 4294967295 ? "BREAKER" : cleanZero(bus[10] - 54794158)), (bus[11] === 4294967295 ? "BREAKER" : cleanZero(bus[11] - 54794158)), (bus[12] === 4294967295 ? "BREAKER" : cleanZero(bus[12] - 54794158)), (bus[13] === 4294967295 ? "BREAKER" : cleanZero(bus[13] - 54794158)), (bus[14] === 4294967295 ? "BREAKER" : cleanZero(bus[14] - 54794158)), (bus[15] === 4294967295 ? "BREAKER" : cleanZero(bus[15] - 54794158))] }
              ]
            };
          }
      
          function createChamber_rx1Chamber() {
            var bus = new Uint32Array(16);
            for (var bi = 0; bi < 16; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_rx1Chamber,
              stepBusRev: pubStepBusRev_rx1Chamber,
              stepSignedFwd: pubStepSignedFwd_rx1Chamber,
              stepSignedRev: pubStepSignedRev_rx1Chamber,
              stepBlockFwd: pubStepBlockFwd_rx1Chamber,
              stepBlockRev: pubStepBlockRev_rx1Chamber,
              inspectBus: pubInspectBus_rx1Chamber
            };
          }
          function pubStepBusFwd_rx1Chamber(uIn) { return stepBusFwd_rx1Chamber(chamber_rx1Chamber, uIn); }
          function pubStepBusRev_rx1Chamber(uOut) { return stepBusRev_rx1Chamber(chamber_rx1Chamber, uOut); }
          function pubStepSignedFwd_rx1Chamber(sIn) { return stepSignedFwd_rx1Chamber(chamber_rx1Chamber, sIn); }
          function pubStepSignedRev_rx1Chamber(sOut) { return stepSignedRev_rx1Chamber(chamber_rx1Chamber, sOut); }
          function pubStepBlockFwd_rx1Chamber(inB, outB, nf) { return stepBlockFwd_rx1Chamber(chamber_rx1Chamber, inB, outB, nf); }
          function pubStepBlockRev_rx1Chamber(outB, inB, nf) { return stepBlockRev_rx1Chamber(chamber_rx1Chamber, outB, inB, nf); }
          function pubInspectBus_rx1Chamber() { return inspectBus_rx1Chamber(chamber_rx1Chamber); }
          var chamber_rx1Chamber = createChamber_rx1Chamber();
          /* Rosetta clause bound: S19.Damped_7_12 */
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var RX1_ORBIT_BASE = 126976;
          var RX1_ORBIT_LIMIT = 131071;
          var CHISEL_STAGE_MICRO_3 = [938, 767, 511];
          var SCHEMA_RECKLESS_SCULPT_FRAME = {"stage": {"kind": "int", "min": 0, "max": 3, "required": true}, "relaxI": {"kind": "int", "min": 1, "max": 4800, "required": true}, "rx1Code": {"kind": "int", "min": 126976, "max": 131071, "required": true}, "keystoneSlot": {"kind": "int", "min": -1, "max": 7, "required": true}, "slotCount": {"kind": "int", "min": 1, "max": 8, "required": true}, "picksPacked": {"kind": "int", "min": 0, "max": 16777215, "required": true}, "bridgePacked": {"kind": "int", "min": 0, "max": 16777215, "required": true}, "rubMask8": {"kind": "int", "min": 0, "max": 255, "required": true}};
          var SCHEMA_RECKLESS_SCULPT_RECEIPT = {"dStage": {"kind": "int", "min": 0, "max": 1, "required": true}, "dRelax": {"kind": "int", "min": 0, "max": 4800, "required": true}, "xorPacked": {"kind": "int", "min": 0, "max": 16777215, "required": true}, "xorRub8": {"kind": "int", "min": 0, "max": 255, "required": true}};
          function stepRecklessSculptFwd(frameIn) {
            /* @dqf:L71 [? DAMPER] */
            assertOrbitalPort("dqf.reckless_sculptor_orbit", frameIn, "RECKLESS_SCULPT_FRAME", SCHEMA_RECKLESS_SCULPT_FRAME);
            var f = frameIn;
            if ((f.keystoneSlot >= f.slotCount)) {
              throw new RangeError("dqf.reckless_sculptor_orbit.stepFwd: keystoneSlot exceeds slotCount.");
            }
            if ((f.stage >= 3)) {
              var coastOut = stepSignedFwd_rx1Chamber(chamber_rx1Chamber, [f.stage, f.relaxI, f.picksPacked, f.rubMask8, 0, 0, 0, 0]);
              return { "state": { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": cleanZero(coastOut[0]), "relaxI": cleanZero(coastOut[1]), "rx1Code": f.rx1Code, "keystoneSlot": f.keystoneSlot, "slotCount": f.slotCount, "picksPacked": cleanZero(coastOut[2]), "bridgePacked": f.bridgePacked, "rubMask8": cleanZero(coastOut[3]) }, "receipt": { "frameTag": "RECKLESS_SCULPT_RECEIPT", "dStage": 0, "dRelax": 0, "xorPacked": 0, "xorRub8": 0 } };
            }
            var nextRelax = Math.max(1, cleanZero(Math.trunc(((7 * f.relaxI)) / 12)));
            var dRelax = cleanZero((f.relaxI - nextRelax));
            var off12 = (f.rx1Code - RX1_ORBIT_BASE);
            var bridgePull = ((((off12) >>> 0) >>> (6)) & 3);
            var targetPicks = f.picksPacked;
            var targetRub = f.rubMask8;
            var mc = CHISEL_STAGE_MICRO_3[clampIntV3(f.stage, 0, 2)];
            var minPull = ((((mc) >>> 0) >>> (8)) & 3);
            for (var s = 0; s < f.slotCount; s++) {
              var bitS = (((1) | 0) << (s));
              if ((s === f.keystoneSlot)) {
                targetRub = (targetRub & (255 ^ bitS));
                continue;
              }
              var shift3 = (s * 3);
              var curNib = ((((targetPicks) >>> 0) >>> (shift3)) & 7);
              var brNib = ((((f.bridgePacked) >>> 0) >>> (shift3)) & 7);
              var hasRub = ((targetRub & bitS) !== 0);
              var doChisel = (((mc & bitS) !== 0) && (hasRub || ((bridgePull >= minPull) && (curNib !== brNib))));
              if (doChisel) {
                var clrMask = (16777215 ^ (((7) | 0) << (shift3)));
                targetPicks = ((targetPicks & clrMask) | (((brNib) | 0) << (shift3)));
                targetRub = (targetRub & (255 ^ bitS));
              }
            }
            var xorPacked = cleanZero(((f.picksPacked ^ targetPicks) & 16777215));
            var xorRub8 = cleanZero(((f.rubMask8 ^ targetRub) & 255));
            var chOut = stepSignedFwd_rx1Chamber(chamber_rx1Chamber, [f.stage, f.relaxI, f.picksPacked, f.rubMask8, 1, dRelax, xorPacked, xorRub8]);
            return { "state": { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": cleanZero(chOut[0]), "relaxI": cleanZero(chOut[1]), "rx1Code": f.rx1Code, "keystoneSlot": f.keystoneSlot, "slotCount": f.slotCount, "picksPacked": cleanZero(chOut[2]), "bridgePacked": f.bridgePacked, "rubMask8": cleanZero(chOut[3]) }, "receipt": { "frameTag": "RECKLESS_SCULPT_RECEIPT", "dStage": 1, "dRelax": dRelax, "xorPacked": xorPacked, "xorRub8": xorRub8 } };
          }
          function stepRecklessSculptRev(bundleIn) {
            /* @dqf:L156 [% LEVER] */
            if (((((!bundleIn) || ((typeof (bundleIn)) !== "object")) || (!bundleIn.state)) || (!bundleIn.receipt))) {
              throw new TypeError("dqf.reckless_sculptor_orbit.stepRev expects { state, receipt }.");
            }
            assertOrbitalPort("dqf.reckless_sculptor_orbit", bundleIn.state, "RECKLESS_SCULPT_FRAME", SCHEMA_RECKLESS_SCULPT_FRAME);
            assertOrbitalPort("dqf.reckless_sculptor_orbit", bundleIn.receipt, "RECKLESS_SCULPT_RECEIPT", SCHEMA_RECKLESS_SCULPT_RECEIPT);
            var st = bundleIn.state;
            var rc = bundleIn.receipt;
            if ((st.stage < rc.dStage)) {
              throw new RangeError("dqf.reckless_sculptor_orbit.stepRev: stage underflow below datum 0.");
            }
            var prevRelax = cleanZero((st.relaxI + rc.dRelax));
            if (((prevRelax < 1) || (prevRelax > 4800))) {
              throw new RangeError("dqf.reckless_sculptor_orbit.stepRev: reconstructed relaxI out of [1..4800].");
            }
            var chPrev = stepSignedRev_rx1Chamber(chamber_rx1Chamber, [st.stage, st.relaxI, st.picksPacked, st.rubMask8, rc.dStage, rc.dRelax, rc.xorPacked, rc.xorRub8]);
            return { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": cleanZero(chPrev[0]), "relaxI": cleanZero(chPrev[1]), "rx1Code": st.rx1Code, "keystoneSlot": st.keystoneSlot, "slotCount": st.slotCount, "picksPacked": cleanZero((chPrev[2] & 16777215)), "bridgePacked": st.bridgePacked, "rubMask8": cleanZero((chPrev[3] & 255)) };
          }
          function verifyCompiledBrick() {
            var dChamber_rx1Chamber = chamber_rx1Chamber.stepBusFwd([54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]);
            var bChamber_rx1Chamber = chamber_rx1Chamber.stepBusRev(dChamber_rx1Chamber);
            if (!DQF.deepEq(bChamber_rx1Chamber, [54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158])) return false;
            var threwFuse_rx1Chamber = false;
            try { chamber_rx1Chamber.stepBusFwd([4294967295, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158, 54794158]); } catch (ef) { threwFuse_rx1Chamber = ef instanceof RangeError; }
            if (!threwFuse_rx1Chamber || chamber_rx1Chamber.inspectBus().tripped !== 1) return false;
            var f0 = { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": 0, "relaxI": 2400, "rx1Code": 129447, "keystoneSlot": 0, "slotCount": 3, "picksPacked": 1, "bridgePacked": 73, "rubMask8": 6 };
            var s1 = stepRecklessSculptFwd(f0);
            if (!(((((s1.state.stage === 1) && (s1.state.relaxI === 1400)) && (s1.state.picksPacked === 9)) && (s1.state.rubMask8 === 4)))) return false;
            var s2 = stepRecklessSculptFwd(s1.state);
            if (!(((((s2.state.stage === 2) && (s2.state.relaxI === 816)) && (s2.state.picksPacked === 73)) && (s2.state.rubMask8 === 0)))) return false;
            var r1 = stepRecklessSculptRev({ "state": s2.state, "receipt": s2.receipt });
            if (!(DQF.deepEq(r1, s1.state))) return false;
            var r0 = stepRecklessSculptRev({ "state": r1, "receipt": s1.receipt });
            if (!(DQF.deepEq(r0, f0))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_rx1Chamber,
            stepBusRev: pubStepBusRev_rx1Chamber,
            stepBlockFwd: pubStepBlockFwd_rx1Chamber,
            stepBlockRev: pubStepBlockRev_rx1Chamber,
            inspectBus: pubInspectBus_rx1Chamber,
            RX1_ORBIT_BASE: RX1_ORBIT_BASE,
            stepRecklessSculptFwd: stepRecklessSculptFwd,
            stepRecklessSculptRev: stepRecklessSculptRev
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepRecklessSculptFwd,
            stepRev: stepRecklessSculptRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_reckless_sculptor);
    })();

    (function registerCartridgeScope_1() {
      var RX1_PRESETS = [
      {
            "id": "reckless_keystone_bridge",
            "title": "Reckless Spark + Peak Keystone Lock + 2-Pass Quarter-Wave Sculpt (Default)",
            "label": "Reckless Spark + Peak Keystone Lock + 2-Pass Quarter-Wave Sculpt (Default)",
            "spec": {
                  "recklessHeat": 3,
                  "keystoneMode": 1,
                  "sculptDepth": 2,
                  "bridgePull": 2,
                  "gritFloor": 1,
                  "antiCliche": 2
            }
      },
      {
            "id": "crafty_pedal_snap",
            "title": "Crafty #@(0, 0) Pedal Snap + Tight Voice-Led Return + Live Grit",
            "label": "Crafty #@(0, 0) Pedal Snap + Tight Voice-Led Return + Live Grit",
            "spec": {
                  "recklessHeat": 2,
                  "keystoneMode": 2,
                  "sculptDepth": 2,
                  "bridgePull": 2,
                  "gritFloor": 2,
                  "antiCliche": 1
            }
      },
      {
            "id": "cathedral_seam_weld",
            "title": "Full 3-Pass Quarter-Wave Seam Weld + Mid-Arch Keystone Pivot",
            "label": "Full 3-Pass Quarter-Wave Seam Weld + Mid-Arch Keystone Pivot",
            "spec": {
                  "recklessHeat": 2,
                  "keystoneMode": 3,
                  "sculptDepth": 3,
                  "bridgePull": 3,
                  "gritFloor": 0,
                  "antiCliche": 1
            }
      },
      {
            "id": "raw_garage_lightning",
            "title": "Uncut 1-Pass Garage Ignition + Opening Riff Lock",
            "label": "Uncut 1-Pass Garage Ignition + Opening Riff Lock",
            "spec": {
                  "recklessHeat": 3,
                  "keystoneMode": 0,
                  "sculptDepth": 1,
                  "bridgePull": 1,
                  "gritFloor": 3,
                  "antiCliche": 3
            }
      }
];
      var RX1_SPEC_SCHEMA = {"code": {"kind": "int", "min": 126976, "max": 131071}, "recklessHeat": {"kind": "int", "min": 0, "max": 3}, "keystoneMode": {"kind": "int", "min": 0, "max": 3}, "sculptDepth": {"kind": "int", "min": 0, "max": 3}, "bridgePull": {"kind": "int", "min": 0, "max": 3}, "gritFloor": {"kind": "int", "min": 0, "max": 3}, "antiCliche": {"kind": "int", "min": 0, "max": 3}};
      var RX1_UI_SPEC = {
      "socketKind": "prose_shaper",
      "patchPrefix": "RX1",
      "controls": [
            {
                  "key": "recklessHeat",
                  "label": "Ignition Heat",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 3,
                  "options": [
                        [
                              0,
                              "0: Safe Greedy"
                        ],
                        [
                              1,
                              "1: Warm Explore"
                        ],
                        [
                              2,
                              "2: Bold Tail"
                        ],
                        [
                              3,
                              "3: Full Reckless Spark"
                        ]
                  ]
            },
            {
                  "key": "keystoneMode",
                  "label": "Keystone Lock",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Opening Anchor"
                        ],
                        [
                              1,
                              "1: Peak Spark Lock"
                        ],
                        [
                              2,
                              "2: Cadence Landing"
                        ],
                        [
                              3,
                              "3: Mid-Arch Pivot"
                        ]
                  ]
            },
            {
                  "key": "sculptDepth",
                  "label": "Chisel Passes",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Raw Draft (0 Pass)"
                        ],
                        [
                              1,
                              "1: Coarse Chisel (1 Pass)"
                        ],
                        [
                              2,
                              "2: Bridge Sculpt (2 Pass)"
                        ],
                        [
                              3,
                              "3: Full Polish (3 Pass)"
                        ]
                  ]
            },
            {
                  "key": "bridgePull",
                  "label": "Quarter-Wave Pull",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Hard Cut"
                        ],
                        [
                              1,
                              "1: Rub Only"
                        ],
                        [
                              2,
                              "2: Quarter-Wave Bridge"
                        ],
                        [
                              3,
                              "3: Full Seam Weld"
                        ]
                  ]
            },
            {
                  "key": "gritFloor",
                  "label": "Grit Preserve",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 1,
                  "options": [
                        [
                              0,
                              "0: Clean Studio"
                        ],
                        [
                              1,
                              "1: Keep 711 bps Bite"
                        ],
                        [
                              2,
                              "2: Raw Live Edge"
                        ],
                        [
                              3,
                              "3: Uncut Garage"
                        ]
                  ]
            },
            {
                  "key": "antiCliche",
                  "label": "Anti-Cliche Veto",
                  "kind": "select",
                  "min": 0,
                  "max": 3,
                  "def": 2,
                  "options": [
                        [
                              0,
                              "0: Off"
                        ],
                        [
                              1,
                              "1: Mild Tail Boost"
                        ],
                        [
                              2,
                              "2: Veto Top-1 Safe Pick"
                        ],
                        [
                              3,
                              "3: Wild Underdog"
                        ]
                  ]
            }
      ],
      "title": "RX1 Reckless Ignition & Keystone Sculptor"
};
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.reckless_sculptor",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.reckless_sculptor_orbit"],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit RX1 Reckless Ignition, Keystone Sculptor, Two-Sided Quarter-Wave Bridge & #@(0, 0) Crafty Snap Cartridge (126976..131071): separates high-heat generative spark ignition from [S19] 7/12 keystone-locked chiseling, enforces [L12] two-sided ingress+egress impedance bridges, and scores datum-locked musical tension snaps.",
          in: "12-bit RX1 spec { recklessHeat, keystoneMode, sculptDepth, bridgePull, gritFloor, antiCliche } or RX1XXXXXXXX patch hex",
          out: "Bijective RX1 code (126976..131071), 32/32 1-bit self-healing RX1XXXXXXXX patch hex, reversible sculpt trajectories, quarter-wave bridge audits & crafty-snap scores",
          rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S17", "S19", "S23", "S38", "S89"],
          patch: {"prefix": "RX1", "base": 126976, "span": 4096, "fields": [["recklessHeat", 2], ["keystoneMode", 2], ["sculptDepth", 2], ["bridgePull", 2], ["gritFloor", 2], ["antiCliche", 2]]},
          guards: ["Evaluate BOTH ingress (Z_home -> Z_wild) and egress (Z_wild -> Z_return) reflection ratios against [L12] 3431/4142 bps cushions before admitting an excursion (ROSETTA-FIRST).", "Veto any outside melodic note whose resolution shifts the home #@(0, 0) datum, exceeds the Tick-3 3-hop watchdog, or jumps > 2450 cent-tenths in a panic bailout leap (CLASS-39)."]
        },
        uiSpec: RX1_UI_SPEC,
        create: function (ports) {
          var UI_LAYOUT_L01 = {"mode": "L01_4TAP", "splitsBps4": [5858, 2426, 1005, 711], "bgHex8": "#050912FF", "fgHex8": "#E2E8F0FF"};
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var orbitPort = ports["dqf.reckless_sculptor_orbit"];
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var CEIL_SQ53_RX = 94906265;
          var LAMINAR_SEAM_CEIL_BPS = 3431;
          var REDLINE_SEAM_CEIL_BPS = 4142;
          var RELAX_HEAT_4 = [600, 1200, 1800, 2400];
          var KEYSTONE_SLOT_MICRO_4X9 = [[0, 0, 0, 0, 0, 0, 0, 0, 0], [-1, -1, -1, -1, -1, -1, -1, -1, -1], [0, 0, 1, 2, 3, 4, 5, 6, 7], [0, 0, 1, 1, 2, 2, 3, 3, 4]];
          var rawRX1Codec = DQF.createXx1Codec({
            prefix: "RX1",
            base: 126976,
            span: 4096,
            xorMask16: 51893,
            fields: [["recklessHeat", 2], ["keystoneMode", 2], ["sculptDepth", 2], ["bridgePull", 2], ["gritFloor", 2], ["antiCliche", 2]],
            defaults: {"recklessHeat": 3, "keystoneMode": 1, "sculptDepth": 2, "bridgePull": 2, "gritFloor": 1, "antiCliche": 2},
            presets: RX1_PRESETS
          });
          function encodeRX1Strict(input) {
            if (typeof input === "number") {
              var n = assertSafeNonNegZeroInt(input, "RX1.encode");
              if (n < 126976 || n > 131071) {
                throw new RangeError("RX1.encode: code " + n + " outside [126976..131071] (CLASS-35).");
              }
              return n;
            }
            if (input === undefined || input === null) {
              return rawRX1Codec.encode(RX1_PRESETS[0].spec);
            }
            if (typeof input !== "object" || Array.isArray(input)) {
              throw new TypeError("RX1.encode: expected spec object or integer code (CLASS-39).");
            }
            assertOrbitalPort("dqf.reckless_sculptor", input, "RX1_SPEC", RX1_SPEC_SCHEMA);
            if (typeof input.code === "number" && Object.keys(input).length === 1) {
              return cleanZero(input.code);
            }
            return rawRX1Codec.encode(input);
          }
          function unpackAndHealRX1Strict(hexIn) {
            if (typeof hexIn !== "string") {
              throw new TypeError("RX1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (trimmed.slice(0, 3) !== "RX1" || trimmed.length !== 11) {
              throw new RangeError("RX1.unpackAndHealPatchHex: invalid RX1 prefix or frame length (CLASS-35/39).");
            }
            return rawRX1Codec.unpackAndHealPatchHex(trimmed);
          }
          function decodeRX1Strict(codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackAndHealRX1Strict(codeOrHex).spec;
            }
            var c = assertSafeNonNegZeroInt(codeOrHex, "RX1.decode");
            if (c < 126976 || c > 131071) {
              throw new RangeError("RX1.decode: code " + c + " outside [126976..131071] (CLASS-35).");
            }
            return rawRX1Codec.decode(c);
          }
          function packRX1HexStrict(specOrCode) {
            return rawRX1Codec.packPatchHex(encodeRX1Strict(specOrCode));
          }
          function assertSafePosIntRx(val, label, maxVal) {
            /* @dqf:L278 [= MESH] */
            if (((((typeof (val)) !== "number") || (!isSafeIntV3(val))) || Object.is(val, -0))) {
              throw new RangeError((("dqf.reckless_sculptor: " + label) + " must be a safe non-float integer."));
            }
            if (((val < 1) || (val > maxVal))) {
              throw new RangeError((((("dqf.reckless_sculptor: " + label) + " out of [1..") + String(maxVal)) + "]."));
            }
            return cleanZero(val);
          }
          function assertCents12000Rx(val, label) {
            /* @dqf:L290 [= MESH] */
            if (((((typeof (val)) !== "number") || (!isSafeIntV3(val))) || Object.is(val, -0))) {
              throw new RangeError((("dqf.reckless_sculptor: " + label) + " must be an integer cent-tenths value."));
            }
            if (((val < 0) || (val > 12000))) {
              throw new RangeError((("dqf.reckless_sculptor: " + label) + " out of [0..12000] cent-tenths."));
            }
            return ((val === 12000) ? 0 : cleanZero(val));
          }
          function circDist12000Rx(cA, cB) {
            /* @dqf:L302 [= MESH] */
            var d = (Math.abs((cA - cB)) % 12000);
            return ((d > 6000) ? cleanZero((12000 - d)) : cleanZero(d));
          }
          function encodeRx12(specOrCode) {
            /* @dqf:L309 [= MESH] */
            return encodeRX1Strict(specOrCode);
          }
          function decodeRx12(codeOrHex) {
            /* @dqf:L313 [= MESH] */
            var d = decodeRX1Strict(codeOrHex);
            return { "code": d.code, "recklessHeat": d.recklessHeat, "keystoneMode": d.keystoneMode, "sculptDepth": d.sculptDepth, "bridgePull": d.bridgePull, "gritFloor": d.gritFloor, "antiCliche": d.antiCliche, "initRelaxI": RELAX_HEAT_4[d.recklessHeat] };
          }
          function packRx1Hex(specOrCode) {
            /* @dqf:L329 [= MESH] */
            return packRX1HexStrict(encodeRX1Strict(specOrCode));
          }
          function healRx1Hex(rawHex) {
            /* @dqf:L333 [= MESH] */
            return unpackAndHealRX1Strict(rawHex);
          }
          function packPicks3(picksArr) {
            /* @dqf:L337 [= MESH] */
            if ((((!Array.isArray(picksArr)) || (picksArr.length < 1)) || (picksArr.length > 8))) {
              throw new RangeError("dqf.reckless_sculptor.packPicks3 expects 1..8 slot indices in [0..7].");
            }
            var acc = 0;
            for (var i = 0; i < picksArr.length; i++) {
              var v = picksArr[i];
              if (((((((typeof (v)) !== "number") || (!isSafeIntV3(v))) || Object.is(v, -0)) || (v < 0)) || (v > 7))) {
                throw new RangeError("dqf.reckless_sculptor.packPicks3: slot pick out of [0..7].");
              }
              acc = (acc | ((((v & 7)) | 0) << ((i * 3))));
            }
            return cleanZero(acc);
          }
          function unpackPicks3(packedIn, slotCount) {
            /* @dqf:L354 [= MESH] */
            if (((((((typeof (packedIn)) !== "number") || (!isSafeIntV3(packedIn))) || Object.is(packedIn, -0)) || (packedIn < 0)) || (packedIn > 16777215))) {
              throw new RangeError("dqf.reckless_sculptor.unpackPicks3: packedIn out of [0..16777215].");
            }
            var n = assertSafePosIntRx(slotCount, "slotCount", 8);
            var out = [];
            for (var i = 0; i < n; i++) {
              out.push(((((packedIn) >>> 0) >>> ((i * 3))) & 7));
            }
            return out;
          }
          function igniteRecklessDraft(slotsIn, seedU32, rx1In) {
            /* @dqf:L368 [= MESH] */
            if ((((!Array.isArray(slotsIn)) || (slotsIn.length < 1)) || (slotsIn.length > 8))) {
              throw new RangeError("dqf.reckless_sculptor.igniteRecklessDraft expects 1..8 slot candidate arrays.");
            }
            var cfg = (((rx1In === undefined) || (rx1In === null)) ? decodeRx12(encodeRX1Strict({})) : ((((typeof (rx1In)) === "string") || ((typeof (rx1In)) === "number")) ? decodeRx12(rx1In) : decodeRx12(encodeRX1Strict(rx1In))));
            var nSlots = slotsIn.length;
            var curSeed = (((cleanZero(Math.trunc(((seedU32 === undefined) ? 2654435769 : seedU32)))) >>> 0) >>> (0));
            var rawPicks = [];
            var sparkScores = [];
            for (var s = 0; s < nSlots; s++) {
              var cands = slotsIn[s];
              if ((((!Array.isArray(cands)) || (cands.length < 1)) || (cands.length > 8))) {
                throw new RangeError("dqf.reckless_sculptor.igniteRecklessDraft: each slot requires 1..8 candidates.");
              }
              curSeed = prngPort.stepFwd(curSeed);
              var bestSafeIdx = 0;
              var bestSafeVal = (-999999);
              var bestSparkIdx = 0;
              var bestSparkVal = (-999999);
              for (var ci = 0; ci < cands.length; ci++) {
                var item = cands[ci];
                var baseBps = (((typeof (item)) === "number") ? cleanZero(Math.trunc(item)) : cleanZero(Math.trunc(((item && item.safeBps) || 5000))));
                var sparkBps = (((typeof (item)) === "number") ? (baseBps + ((ci > 0) ? ((cfg.antiCliche * 900) + (cfg.recklessHeat * 450)) : 0)) : (cleanZero(Math.trunc(((item && item.sparkBps) || baseBps))) + ((ci > 0) ? (cfg.antiCliche * 650) : 0)));
                if ((baseBps > bestSafeVal)) {
                  bestSafeVal = baseBps;
                  bestSafeIdx = ci;
                }
                if ((sparkBps > bestSparkVal)) {
                  bestSparkVal = sparkBps;
                  bestSparkIdx = ci;
                }
              }
              var chosenIdx = ((cfg.recklessHeat === 0) ? bestSafeIdx : (((cfg.recklessHeat >= 2) || ((curSeed & 1) === 1)) ? bestSparkIdx : bestSafeIdx));
              rawPicks.push(chosenIdx);
              sparkScores.push(((cfg.recklessHeat >= 2) ? bestSparkVal : bestSafeVal));
            }
            var ksMicro = KEYSTONE_SLOT_MICRO_4X9[clampIntV3(cfg.keystoneMode, 0, 3)][nSlots];
            var ksSlot = ((ksMicro >= 0) ? ksMicro : 0);
            if ((ksMicro < 0)) {
              var topSpark = (-999999);
              for (var k = 0; k < nSlots; k++) {
                if ((sparkScores[k] > topSpark)) {
                  topSpark = sparkScores[k];
                  ksSlot = k;
                }
              }
            }
            var ksPick = rawPicks[ksSlot];
            var ksItem = slotsIn[ksSlot][ksPick];
            var ksReg = (((ksItem && ((typeof (ksItem)) === "object")) && (ksItem.reg !== undefined)) ? cleanZero(Math.trunc(ksItem.reg)) : ksPick);
            var bridgePicks = [];
            var rubMask = 0;
            for (var s2 = 0; s2 < nSlots; s2++) {
              if ((s2 === ksSlot)) {
                bridgePicks.push(ksPick);
                continue;
              }
              var cands2 = slotsIn[s2];
              var curP = rawPicks[s2];
              var curObj = cands2[curP];
              var curReg = (((curObj && ((typeof (curObj)) === "object")) && (curObj.reg !== undefined)) ? cleanZero(Math.trunc(curObj.reg)) : curP);
              if ((curReg !== ksReg)) {
                rubMask = (rubMask | (((1) | 0) << (s2)));
              }
              var bestBrIdx = curP;
              var bestBrScore = (-999999);
              for (var bi = 0; bi < cands2.length; bi++) {
                var bObj = cands2[bi];
                var bReg = (((bObj && ((typeof (bObj)) === "object")) && (bObj.reg !== undefined)) ? cleanZero(Math.trunc(bObj.reg)) : bi);
                var bBase = (((typeof (bObj)) === "number") ? cleanZero(Math.trunc(bObj)) : cleanZero(Math.trunc(((bObj && bObj.safeBps) || 5000))));
                var alignBonus = ((bReg === ksReg) ? 4500 : (-2500));
                if (((bBase + alignBonus) > bestBrScore)) {
                  bestBrScore = (bBase + alignBonus);
                  bestBrIdx = bi;
                }
              }
              bridgePicks.push(bestBrIdx);
            }
            return { "frameTag": "RECKLESS_SCULPT_FRAME", "stage": 0, "relaxI": cfg.initRelaxI, "rx1Code": cfg.code, "keystoneSlot": ksSlot, "slotCount": nSlots, "picksPacked": packPicks3(rawPicks), "bridgePacked": packPicks3(bridgePicks), "rubMask8": cleanZero((rubMask & 255)) };
          }
          function stepSculptFwd(frameIn) {
            /* @dqf:L470 [? DAMPER] */
            return orbitPort.stepFwd(frameIn);
          }
          function stepSculptRev(bundleIn) {
            /* @dqf:L474 [% LEVER] */
            return orbitPort.stepRev(bundleIn);
          }
          function runRecklessSculptOrbit(slotsIn, seedU32, rx1In) {
            /* @dqf:L478 [? DAMPER] */
            var cfg = (((rx1In === undefined) || (rx1In === null)) ? decodeRx12(encodeRX1Strict({})) : ((((typeof (rx1In)) === "string") || ((typeof (rx1In)) === "number")) ? decodeRx12(rx1In) : decodeRx12(encodeRX1Strict(rx1In))));
            var f0 = igniteRecklessDraft(slotsIn, seedU32, cfg.code);
            var cur = f0;
            var receipts = [];
            for (var passIdx = 0; passIdx < cfg.sculptDepth; passIdx++) {
              var stp = orbitPort.stepFwd(cur);
              cur = stp.state;
              receipts.push(stp.receipt);
            }
            return { "rx1Code": cfg.code, "rx1Hex": packRX1HexStrict(cfg.code), "keystoneSlot": f0.keystoneSlot, "initialFrame": f0, "finalFrame": cur, "receipts": receipts, "initialPicks": unpackPicks3(f0.picksPacked, f0.slotCount), "finalPicks": unpackPicks3(cur.picksPacked, cur.slotCount) };
          }
          function seamReflectionBps(zLeftIn, zRightIn) {
            /* @dqf:L504 [= MESH] */
            var zL = assertSafePosIntRx(zLeftIn, "zLeft", CEIL_SQ53_RX);
            var zR = assertSafePosIntRx(zRightIn, "zRight", CEIL_SQ53_RX);
            return cleanZero(truncDivV3((Math.abs((zR - zL)) * 10000), (zL + zR)));
          }
          function findQuarterWaveBridge(zLeftIn, zRightIn, candidatesIn) {
            /* @dqf:L512 [= MESH] */
            var zL = assertSafePosIntRx(zLeftIn, "zLeft", CEIL_SQ53_RX);
            var zR = assertSafePosIntRx(zRightIn, "zRight", CEIL_SQ53_RX);
            if (((!Array.isArray(candidatesIn)) || (candidatesIn.length < 1))) {
              throw new RangeError("dqf.reckless_sculptor.findQuarterWaveBridge expects a non-empty candidates array.");
            }
            var zIdeal = Math.max(1, z2Port.ops.isqrt53((zL * zR)));
            var bestIdx = 0;
            var bestId = "";
            var bestZ = zIdeal;
            var bestInBps = 10000;
            var bestOutBps = 10000;
            var bestMaxBps = 10001;
            for (var i = 0; i < candidatesIn.length; i++) {
              var item = candidatesIn[i];
              var cz = (((typeof (item)) === "number") ? assertSafePosIntRx(item, "candidateZ", CEIL_SQ53_RX) : assertSafePosIntRx((item && item.z), "candidate.z", CEIL_SQ53_RX));
              var cid = (((item && ((typeof (item)) === "object")) && (item.id !== undefined)) ? String(item.id) : ("cand_" + String(i)));
              var gIn = seamReflectionBps(zL, cz);
              var gOut = seamReflectionBps(cz, zR);
              var gMax = Math.max(gIn, gOut);
              if (((gMax < bestMaxBps) || ((gMax === bestMaxBps) && (Math.abs((cz - zIdeal)) < Math.abs((bestZ - zIdeal)))))) {
                bestIdx = i;
                bestId = cid;
                bestZ = cz;
                bestInBps = gIn;
                bestOutBps = gOut;
                bestMaxBps = gMax;
              }
            }
            return { "zIdeal": zIdeal, "bestIndex": bestIdx, "bestId": bestId, "bestZ": bestZ, "ingressGammaBps": bestInBps, "egressGammaBps": bestOutBps, "maxGammaBps": bestMaxBps, "laminarOk": (bestMaxBps <= LAMINAR_SEAM_CEIL_BPS) };
          }
          function scoreTransitionSeamBps(ingLeftZ, bridgeInZ, bridgeOutZ, egRightZ, optCeilBps) {
            /* @dqf:L559 [= MESH] */
            var ceilBps = ((optCeilBps === undefined) ? LAMINAR_SEAM_CEIL_BPS : assertSafePosIntRx(optCeilBps, "ceilingBps", 10000));
            var gIn = seamReflectionBps(ingLeftZ, bridgeInZ);
            var gOut = seamReflectionBps(bridgeOutZ, egRightZ);
            var gMax = Math.max(gIn, gOut);
            return { "accepted": ((gIn <= ceilBps) && (gOut <= ceilBps)), "ingressGammaBps": gIn, "egressGammaBps": gOut, "maxGammaBps": gMax, "ceilingBps": ceilBps, "seamScoreBps": Math.max(0, (10000 - gMax)) };
          }
          function auditionBridgedExcursion(homeInZ, wildZ, homeOutZ, bridgeCandsIn, safeFallbackId, optCeilBps) {
            /* @dqf:L578 [? DAMPER] */
            var ceilBps = ((optCeilBps === undefined) ? LAMINAR_SEAM_CEIL_BPS : assertSafePosIntRx(optCeilBps, "ceilingBps", 10000));
            var zHomeIn = assertSafePosIntRx(homeInZ, "homeInZ", CEIL_SQ53_RX);
            var zWild = assertSafePosIntRx(wildZ, "wildZ", CEIL_SQ53_RX);
            var zHomeOut = assertSafePosIntRx(homeOutZ, "homeOutZ", CEIL_SQ53_RX);
            var fallbackId = String((safeFallbackId || "safe_home"));
            var directIn = seamReflectionBps(zHomeIn, zWild);
            var directOut = seamReflectionBps(zWild, zHomeOut);
            if (((directIn <= ceilBps) && (directOut <= ceilBps))) {
              return { "accepted": true, "vetoed": false, "mode": "direct_excursion", "selectedId": "wild_excursion", "ingressBridgeId": "", "egressBridgeId": "", "ingressGammaBps": directIn, "egressGammaBps": directOut, "maxGammaBps": Math.max(directIn, directOut) };
            }
            var cands = (Array.isArray(bridgeCandsIn) ? bridgeCandsIn : []);
            if ((cands.length === 0)) {
              return { "accepted": false, "vetoed": true, "mode": ((directIn > ceilBps) ? "veto_unbridged_ingress" : "veto_unbridged_egress"), "selectedId": fallbackId, "ingressBridgeId": "", "egressBridgeId": "", "ingressGammaBps": directIn, "egressGammaBps": directOut, "maxGammaBps": Math.max(directIn, directOut) };
            }
            var brIn = findQuarterWaveBridge(zHomeIn, zWild, cands);
            var brOut = findQuarterWaveBridge(zWild, zHomeOut, cands);
            var inOk = (brIn.maxGammaBps <= ceilBps);
            var outOk = (brOut.maxGammaBps <= ceilBps);
            if ((inOk && outOk)) {
              return { "accepted": true, "vetoed": false, "mode": "quarter_wave_bridged", "selectedId": "wild_excursion", "ingressBridgeId": brIn.bestId, "egressBridgeId": brOut.bestId, "ingressGammaBps": brIn.maxGammaBps, "egressGammaBps": brOut.maxGammaBps, "maxGammaBps": Math.max(brIn.maxGammaBps, brOut.maxGammaBps) };
            }
            return { "accepted": false, "vetoed": true, "mode": ((!inOk) ? "veto_unbridged_ingress" : "veto_unbridged_egress"), "selectedId": fallbackId, "ingressBridgeId": brIn.bestId, "egressBridgeId": brOut.bestId, "ingressGammaBps": brIn.maxGammaBps, "egressGammaBps": brOut.maxGammaBps, "maxGammaBps": Math.max(brIn.maxGammaBps, brOut.maxGammaBps) };
          }
          function scoreCraftySnapBps(snapIn) {
            /* @dqf:L651 [? DAMPER] */
            if (((!snapIn) || ((typeof (snapIn)) !== "object"))) {
              throw new TypeError("dqf.reckless_sculptor.scoreCraftySnapBps expects a snap specification object.");
            }
            var outC = assertCents12000Rx(snapIn.outsideCents, "outsideCents");
            var resC = assertCents12000Rx(snapIn.resolveCents, "resolveCents");
            var tones = snapIn.chordTonesCents;
            if ((((!Array.isArray(tones)) || (tones.length < 1)) || (tones.length > 8))) {
              throw new RangeError("dqf.reckless_sculptor.scoreCraftySnapBps requires 1..8 chordTonesCents.");
            }
            var datumLocked = ((snapIn.datumLocked === undefined) ? 1 : (snapIn.datumLocked ? 1 : 0));
            if ((datumLocked === 0)) {
              return { "accepted": false, "snapBps": 0, "kind": "veto_datum_shift", "stepCents": circDist12000Rx(outC, resC), "targetDistCents": 0 };
            }
            var hops = ((snapIn.hopsToSnap === undefined) ? 1 : assertSafePosIntRx(snapIn.hopsToSnap, "hopsToSnap", 16));
            if ((hops > 3)) {
              return { "accepted": false, "snapBps": 0, "kind": "veto_tick3_overrun", "stepCents": circDist12000Rx(outC, resC), "targetDistCents": 0 };
            }
            var minTargetDist = 12000;
            for (var ti = 0; ti < tones.length; ti++) {
              var tc = assertCents12000Rx(tones[ti], "chordToneCents");
              var d = circDist12000Rx(resC, tc);
              if ((d < minTargetDist)) {
                minTargetDist = d;
              }
            }
            var stepCents = circDist12000Rx(outC, resC);
            if ((minTargetDist > 350)) {
              return { "accepted": false, "snapBps": 0, "kind": "veto_unresolved_target", "stepCents": stepCents, "targetDistCents": minTargetDist };
            }
            if ((stepCents > 2450)) {
              return { "accepted": false, "snapBps": 0, "kind": "veto_bailout_leap", "stepCents": stepCents, "targetDistCents": minTargetDist };
            }
            var hemiBonus = (snapIn.hemiolaDownbeatLock ? 711 : 0);
            var hopTrim = ((hops - 1) * 280);
            if ((stepCents <= 120)) {
              var reframeOk = true;
              if ((Array.isArray(snapIn.prevChordTonesCents) && (snapIn.prevChordTonesCents.length > 0))) {
                var prevMin = 12000;
                for (var pi = 0; pi < snapIn.prevChordTonesCents.length; pi++) {
                  var pc = assertCents12000Rx(snapIn.prevChordTonesCents[pi], "prevChordToneCents");
                  var pd = circDist12000Rx(outC, pc);
                  if ((pd < prevMin)) {
                    prevMin = pd;
                  }
                }
                reframeOk = (prevMin > 350);
              }
              if ((!reframeOk)) {
                return { "accepted": false, "snapBps": 0, "kind": "neutral_static_consonance", "stepCents": stepCents, "targetDistCents": minTargetDist };
              }
              var reframeScore = Math.max(1005, ((((4568 - cleanZero(Math.trunc(((stepCents * 3)) / 2))) - minTargetDist) - hopTrim) + hemiBonus));
              return { "accepted": true, "snapBps": cleanZero(reframeScore), "kind": "common_tone_reframe", "stepCents": stepCents, "targetDistCents": minTargetDist };
            }
            if (snapIn.pedalDroneActive) {
              var basePedal = ((stepCents <= 1350) ? (4142 - cleanZero(Math.trunc((Math.abs((stepCents - 1100))) / 8))) : (3680 - cleanZero(Math.trunc((Math.abs((stepCents - 2040))) / 10))));
              var pedalScore = Math.max(1005, (((basePedal - cleanZero(Math.trunc((minTargetDist) / 2))) - hopTrim) + hemiBonus));
              return { "accepted": true, "snapBps": cleanZero(pedalScore), "kind": "pedal_drone_tendency_snap", "stepCents": stepCents, "targetDistCents": minTargetDist };
            }
            var baseTight = ((stepCents <= 1350) ? 3431 : 2850);
            var tightScore = Math.max(711, (((baseTight - cleanZero(Math.trunc((minTargetDist) / 2))) - hopTrim) + hemiBonus));
            return { "accepted": true, "snapBps": cleanZero(tightScore), "kind": "tight_voice_lead_snap", "stepCents": stepCents, "targetDistCents": minTargetDist };
          }
          function verifyCompiledBrick() {
            if (!rawRX1Codec.verifyKeyspace()) return false;
            var firewallChecks = [
              function () { encodeRX1Strict(131072); },
              function () { decodeRX1Strict((126976 * 2 + 1) / 2); },
              function () { decodeRX1Strict(-1 * 0); },
              function () { unpackAndHealRX1Strict("ZZ900000000"); },
              function () { encodeRX1Strict({ foreignKey: 1 }); }
            ];
            for (var fi = 0; fi < firewallChecks.length; fi++) {
              var threw = false;
              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }
              if (!threw) return false;
            }
            for (var c = 126976; c < 131072; c++) {
              var dec = decodeRX1Strict(c);
              if (!(((dec.code === c) && (encodeRX1Strict(dec) === c)))) return false;
            }
            var refCode = encodeRX1Strict({});
            if (!((refCode === 129447))) return false;
            var refHex = packRX1HexStrict(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = (parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw4);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("RX1" + mut[0].toString(16).toUpperCase().padStart(2, "0")) + mut[1].toString(16).toUpperCase().padStart(2, "0")) + mut[2].toString(16).toUpperCase().padStart(2, "0")) + mut[3].toString(16).toUpperCase().padStart(2, "0"));
              var healed = unpackAndHealRX1Strict(badHex);
              if (!((healed.code === refCode))) return false;
            }
            var slots3 = [[{ "safeBps": 7200, "sparkBps": 6800, "reg": 0 }, { "safeBps": 5400, "sparkBps": 9400, "reg": 1 }], [{ "safeBps": 8800, "sparkBps": 8600, "reg": 0 }, { "safeBps": 7600, "sparkBps": 7200, "reg": 1 }], [{ "safeBps": 8700, "sparkBps": 8500, "reg": 0 }, { "safeBps": 7500, "sparkBps": 7100, "reg": 1 }]];
            var orb = runRecklessSculptOrbit(slots3, 17, refCode);
            if (!((orb.keystoneSlot === 0))) return false;
            if (!((((orb.initialPicks[0] === 1) && (orb.initialPicks[1] === 0)) && (orb.initialPicks[2] === 0)))) return false;
            if (!((((orb.finalPicks[0] === 1) && (orb.finalPicks[1] === 1)) && (orb.finalPicks[2] === 1)))) return false;
            if (!(((orb.finalFrame.rubMask8 === 0) && (orb.finalFrame.relaxI < orb.initialFrame.relaxI)))) return false;
            var unw = orb.finalFrame;
            for (var ri = (orb.receipts.length - 1); ri >= 0; ri--) {
              unw = stepSculptRev({ "state": unw, "receipt": orb.receipts[ri] });
            }
            if (!(DQF.deepEq(unw, orb.initialFrame))) return false;
            if (!((seamReflectionBps(1000, 4000) === 6000))) return false;
            var qwb = findQuarterWaveBridge(1000, 4000, [{ "id": "too_low", "z": 1200 }, { "id": "quarter_wave_2000", "z": 2000 }, { "id": "too_high", "z": 3500 }]);
            if (!((((((qwb.zIdeal === 2000) && (qwb.bestId === "quarter_wave_2000")) && (qwb.ingressGammaBps === 3333)) && (qwb.egressGammaBps === 3333)) && qwb.laminarOk))) return false;
            var bridgedOk = auditionBridgedExcursion(1000, 4000, 1000, [{ "id": "qw_2000", "z": 2000 }], "safe_verse", 3431);
            if (!(((bridgedOk.accepted && (!bridgedOk.vetoed)) && (bridgedOk.mode === "quarter_wave_bridged")))) return false;
            var egressTrap = auditionBridgedExcursion(1000, 4000, 300, [{ "id": "qw_2000", "z": 2000 }], "safe_verse", 3431);
            if (!(((((!egressTrap.accepted) && egressTrap.vetoed) && (egressTrap.mode === "veto_unbridged_egress")) && (egressTrap.selectedId === "safe_verse")))) return false;
            var triadMin = [0, 3156, 7020];
            var sShift = scoreCraftySnapBps({ "outsideCents": 1100, "resolveCents": 0, "chordTonesCents": triadMin, "datumLocked": 0 });
            if (!((((!sShift.accepted) && (sShift.kind === "veto_datum_shift")) && (sShift.snapBps === 0)))) return false;
            var sBail = scoreCraftySnapBps({ "outsideCents": 6100, "resolveCents": 0, "chordTonesCents": triadMin, "datumLocked": 1 });
            if (!((((!sBail.accepted) && (sBail.kind === "veto_bailout_leap")) && (sBail.snapBps === 0)))) return false;
            var sPedal = scoreCraftySnapBps({ "outsideCents": 1100, "resolveCents": 0, "chordTonesCents": triadMin, "datumLocked": 1, "pedalDroneActive": 1, "hopsToSnap": 1 });
            if (!(((sPedal.accepted && (sPedal.kind === "pedal_drone_tendency_snap")) && (sPedal.snapBps === 4142)))) return false;
            var sReframe = scoreCraftySnapBps({ "outsideCents": 7020, "resolveCents": 7020, "prevChordTonesCents": [1960, 5116, 8980], "chordTonesCents": triadMin, "datumLocked": 1 });
            if (!(((sReframe.accepted && (sReframe.kind === "common_tone_reframe")) && (sReframe.snapBps === 4568)))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            UI_LAYOUT_L01: UI_LAYOUT_L01,
            LAMINAR_SEAM_CEIL_BPS: LAMINAR_SEAM_CEIL_BPS,
            REDLINE_SEAM_CEIL_BPS: REDLINE_SEAM_CEIL_BPS,
            RX1_BASE: 126976,
            RX1_SPAN: 4096,
            DATUM_CODE: encodeRX1Strict(RX1_PRESETS[0].spec),
            PRESETS: RX1_PRESETS,
            packPatchHex: packRX1HexStrict,
            unpackAndHealPatchHex: unpackAndHealRX1Strict,
            getPresetById: rawRX1Codec.getPresetById,
            RX_PRESETS_4: RX1_PRESETS,
            encodeRx12: encodeRx12,
            decodeRx12: decodeRx12,
            packRx1Hex: packRx1Hex,
            healRx1Hex: healRx1Hex,
            packPicks3: packPicks3,
            unpackPicks3: unpackPicks3,
            igniteRecklessDraft: igniteRecklessDraft,
            stepSculptFwd: stepSculptFwd,
            stepSculptRev: stepSculptRev,
            runRecklessSculptOrbit: runRecklessSculptOrbit,
            seamReflectionBps: seamReflectionBps,
            findQuarterWaveBridge: findQuarterWaveBridge,
            scoreTransitionSeamBps: scoreTransitionSeamBps,
            auditionBridgedExcursion: auditionBridgedExcursion,
            scoreCraftySnapBps: scoreCraftySnapBps
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: function () { return encodeRX1Strict(RX1_PRESETS[0].spec); },
            encode: encodeRX1Strict,
            decode: decodeRX1Strict,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_reckless_sculptor);
    })();

    return DQF;
  }

  install_reckless_sculptor._dqfInstallId = "install_reckless_sculptor";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_reckless_sculptor);
  }
  if (root && root.DQF) {
    root.DQF.install_reckless_sculptor = install_reckless_sculptor;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_reckless_sculptor: install_reckless_sculptor };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
