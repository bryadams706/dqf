/* @dqf-generated-from src/dqf/music_writers_room.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_writers_room.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_writers_room.cart.dqf
 * Bricks (1): dqf.writers_room
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_writers_room(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0076301:0868:098:37070";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.writers_room",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.music_lattice", "dqf.genre_cartridge", "dqf.chord_progression", "dqf.interest_scanner"],
        optional: ["dqf.reckless_sculptor"],
        legacyAlias: "writersRoom",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Symbolic < 2 ms Z[sqrt(2)] riff/melody tournament engine (WX1 36864..40959): auditions 4..16 candidate hooks via 4-role Band Coalition voting, harmonizes CX1 chords & call-and-response rhythm pockets around a winning top-line melody, derives Verse DNA via L02 contraction, and exposes Take A..D finalists + Hook/Verse locks.",
          in: "12-bit WX1 descriptor (36864..40959), spec { writingMode, poolSizeIdx, activeTakeIdx, contrastStrictness, melodyContourBias, lockMask2 }, or tournament request { seedU32, writersRoomCode12, genreCode29, barLen, ... }",
          out: "Bijective WX1 descriptor / 32-bit 1-bit self-healing WX1XXXXXXXX patch hex & WritersRoomPlan { takes, chorusSeed, verseSeed, prechorusSeed, bridgeSeed, melodyProgCode16, verseProgCode16, pocketMask8, summary }",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S23", "S38", "S56", "S75", "S89"],
          title: "12-Bit Songwriters' Room, 4-Role Band Jam & Melody-First Harmonizer (WX1)",
          specRef: "PROC-02",
          patch: {"prefix": "WX1", "base": 36864, "span": 4096, "fields": [["writingMode", 2], ["poolSizeIdx", 2], ["activeTakeIdx", 2], ["contrastStrictness", 2], ["melodyContourBias", 2], ["lockMask2", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, DOM == 0 (Worker-safe).", "Echo code: w on decodeWx12 (CLASS-17) and repair all 32/32 single-bit flips in WX1 patch hex.", "Reject < 140-cent chord-to-melody semitone rubs during Melody-First counter-harmonization (CLASS-12)."]
        },
        uiSpec: {"socketKind": "music_shaper", "controls": [{"key": "writingMode", "label": "Songwriting Process", "kind": "select", "min": 0, "max": 3, "def": 3, "options": ["0: Off (Single Seed)", "1: 4-Role Band Jam", "2: Chorus-First L02 DNA", "3: Melody-First Harmonizer"]}, {"key": "poolSizeIdx", "label": "Audition Pool", "kind": "select", "min": 0, "max": 3, "def": 2, "options": ["4 Takes", "8 Takes", "12 Takes", "16 Takes"]}, {"key": "activeTakeIdx", "label": "Finalist Take", "kind": "select", "min": 0, "max": 3, "def": 0, "options": ["Take A (#1)", "Take B (#2)", "Take C (#3)", "Take D (#4)"]}, {"key": "contrastStrictness", "label": "Verse/Chorus Contrast", "kind": "range", "min": 0, "max": 3, "def": 2}, {"key": "melodyContourBias", "label": "Top-Line Arch", "kind": "select", "min": 0, "max": 3, "def": 0, "options": ["Balanced 3+1 Arch", "Wide Anthem Leap", "Tight Stepwise", "Octave Call-Answer"]}, {"key": "lockMask2", "label": "Section Locks", "kind": "select", "min": 0, "max": 3, "def": 0, "options": ["Unlocked", "Lock Hook", "Lock Verse", "Lock Hook+Verse"]}]},
        datum: function () { return {"writingMode": 3, "poolSizeIdx": 2, "activeTakeIdx": 0, "contrastStrictness": 2, "melodyContourBias": 0, "lockMask2": 0}; },
        create: function (ports) {
          // --- Enclosed `BASE` Chamber `dqf.base.s56_funnel_chamber` (alias: `s56Chamber`, rail: `u27_mul_rail`, R=54794158) ---
          var CHAMBER_S56CHAMBER_R = 54794158;
          var CHAMBER_S56CHAMBER_MAX = 109588316;
          var CHAMBER_S56CHAMBER_FUSE = 4294967295;
          function orbFwd_s56Chamber_0_s56(bus, inOff, outOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wc = bus[inOff + 0];
            var Wd = bus[inOff + 1];
            var Wtau = bus[inOff + 2];
            if (Wc === 4294967295 || Wc > 109588316 || Wd === 4294967295 || Wd > 109588316 || Wtau === 4294967295 || Wtau > 109588316) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            var Wdc = (Wc - R);
            var Wdd = (Wd - R);
            var Wdtau = (Wtau - R);
            var Wsum = (Wdc + Wdd);
            var Wa1 = (((((Wsum * 4) * 2) - 3) + Wdtau) + R);
            var Wb1 = ((((Wdc * 4) + ((Wdd * 4) * 2)) - 2) + R);
            if (!((((((((Wc >= (R + 1)) && (Wc <= (R + 6849269))) && ((Wd >= (R + 1)) && (Wd <= (R + 6849269)))) && (Wsum <= 6849270)) && ((Wtau >= (R - 1)) && (Wtau <= (R + 1)))) && ((Wa1 >= 0) && (Wa1 <= 109588316))) && ((Wb1 >= 0) && (Wb1 <= 109588316))))) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            var Wdc = (Wc - R);
            var Wdd = (Wd - R);
            var Wdtau = (Wtau - R);
            var Wsum = (Wdc + Wdd);
            var _o0 = (((((Wsum * 4) * 2) - 3) + Wdtau) + R);
            var _o1 = ((((Wdc * 4) + ((Wdd * 4) * 2)) - 2) + R);
            if (_o0 < 0 || _o0 > RAIL_MAX || _o1 < 0 || _o1 > RAIL_MAX) {
              bus[outOff + 0] = FUSE;
              bus[outOff + 1] = FUSE;
              return false;
            }
            bus[outOff + 0] = _o0;
            bus[outOff + 1] = _o1;
            return true;
          }
          function orbRev_s56Chamber_0_s56(bus, outOff, inOff) {
            var R = 54794158, RAIL_MAX = 109588316, FUSE = 4294967295;
            var Wa = bus[outOff + 0];
            var Wb = bus[outOff + 1];
            if (Wa === 4294967295 || Wa > 109588316 || Wb === 4294967295 || Wb > 109588316) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            var WdA = (Wa - R);
            var WdB = (Wb - R);
            var WaP2 = (Wa + 2);
            var WbP2 = (Wb + 2);
            var Wb0 = ((WaP2 & 1) ^ (R & 1));
            var Wq1 = cleanZero(((WaP2 - Wb0)) >> 1);
            var Wb1 = ((Wq1 & 1) ^ (R & 1));
            var Wq2 = cleanZero(((Wq1 - Wb1)) >> 1);
            var Wb2 = ((Wq2 & 1) ^ (R & 1));
            var WremA = (((Wb2 * 4) + (Wb1 * 2)) + Wb0);
            var Wbb0 = ((WbP2 & 1) ^ (R & 1));
            var Wqb1 = cleanZero(((WbP2 - Wbb0)) >> 1);
            var Wbb1 = ((Wqb1 & 1) ^ (R & 1));
            var WdtauR = (WremA - 5);
            var WnumC = (((WdA - WdtauR) - WdB) + 1);
            var WnumD = ((((WdB * 2) - WdA) + WdtauR) + 1);
            if (!(((((((((WdA >= 12) && (WdB >= 10)) && ((WremA >= 4) && (WremA <= 6))) && (Wbb0 === 0)) && (Wbb1 === 1)) && (WnumC >= 4)) && (WnumD >= 8)) && (((WdA + 3) - WdtauR) <= 54794160)))) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            var WdA = (Wa - R);
            var WdB = (Wb - R);
            var WaP2 = (Wa + 2);
            var Wb0 = ((WaP2 & 1) ^ (R & 1));
            var Wq1 = cleanZero(((WaP2 - Wb0)) >> 1);
            var Wb1 = ((Wq1 & 1) ^ (R & 1));
            var Wq2 = cleanZero(((Wq1 - Wb1)) >> 1);
            var Wb2 = ((Wq2 & 1) ^ (R & 1));
            var WremA = (((Wb2 * 4) + (Wb1 * 2)) + Wb0);
            var WdtauR = (WremA - 5);
            var WnumC = (((WdA - WdtauR) - WdB) + 1);
            var WnumD = ((((WdB * 2) - WdA) + WdtauR) + 1);
            var _i0 = (cleanZero((cleanZero((WnumC) >> 1)) >> 1) + R);
            var _i1 = (cleanZero((cleanZero((cleanZero((WnumD) >> 1)) >> 1)) >> 1) + R);
            var _i2 = (WdtauR + R);
            if (_i0 < 0 || _i0 > RAIL_MAX || _i1 < 0 || _i1 > RAIL_MAX || _i2 < 0 || _i2 > RAIL_MAX) {
              bus[inOff + 0] = FUSE;
              bus[inOff + 1] = FUSE;
              bus[inOff + 2] = FUSE;
              return false;
            }
            bus[inOff + 0] = _i0;
            bus[inOff + 1] = _i1;
            bus[inOff + 2] = _i2;
            return true;
          }
          function latchTailFuseFwd_s56Chamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage <= 1) { for (var k = 0; k < 2; k++) bus[3 + k] = 4294967295; }
          }
      
          function latchHeadFuseRev_s56Chamber(ch, fromStage) {
            var bus = ch.bus;
            ch.tripped = 1;
            if (fromStage >= 0) { for (var k = 0; k < 3; k++) bus[0 + k] = 4294967295; }
          }
      
          function stepBusFwd_s56Chamber(ch, unsignedIn) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedIn) || unsignedIn.length !== 3) {
              throw new RangeError("dqf.writers_room.s56Chamber.stepBusFwd: expected 3-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 3; i++) {
              var v = assertSafeNonNegZeroInt(unsignedIn[i], "dqf.writers_room.s56Chamber.in[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchTailFuseFwd_s56Chamber(ch, 1);
                throw new RangeError("dqf.writers_room.s56Chamber: BULKHEAD_IN clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[i] = v;
            }
            ch.tripped = 0;
            if (!orbFwd_s56Chamber_0_s56(bus, 0, 3)) {
              latchTailFuseFwd_s56Chamber(ch, 1);
              throw new RangeError("dqf.writers_room.s56Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s56 (OP_FWD).");
            }
            return [bus[3], bus[4]];
          }
      
          function stepBusRev_s56Chamber(ch, unsignedOut) {
            var bus = ch.bus;
            if (!Array.isArray(unsignedOut) || unsignedOut.length !== 2) {
              throw new RangeError("dqf.writers_room.s56Chamber.stepBusRev: expected 2-wire array on u27_mul_rail.");
            }
            for (var i = 0; i < 2; i++) {
              var v = assertSafeNonNegZeroInt(unsignedOut[i], "dqf.writers_room.s56Chamber.out[" + i + "]");
              if (v < 0 || v > 109588316) {
                latchHeadFuseRev_s56Chamber(ch, 0);
                throw new RangeError("dqf.writers_room.s56Chamber: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..109588316].");
              }
              bus[3 + i] = v;
            }
            ch.tripped = 0;
            if (!orbRev_s56Chamber_0_s56(bus, 3, 0)) {
              latchHeadFuseRev_s56Chamber(ch, 0);
              throw new RangeError("dqf.writers_room.s56Chamber: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage s56 (OP_REV).");
            }
            return [bus[0], bus[1], bus[2]];
          }
      
          function stepSignedFwd_s56Chamber(ch, signedIn) {
            if (!Array.isArray(signedIn) || signedIn.length !== 3) {
              throw new RangeError("dqf.writers_room.s56Chamber.stepSignedFwd: expected 3-element signed vector.");
            }
            var uIn = [];
            for (var i = 0; i < 3; i++) {
              var s = assertSafeNonNegZeroInt(signedIn[i], "dqf.writers_room.s56Chamber.signedIn[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchTailFuseFwd_s56Chamber(ch, 1);
                throw new RangeError("dqf.writers_room.s56Chamber: signed input " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uIn.push(s + 54794158);
            }
            var uOut = stepBusFwd_s56Chamber(ch, uIn);
            var sOut = [];
            for (var j = 0; j < 2; j++) sOut.push(cleanZero(uOut[j] - 54794158));
            return sOut;
          }
      
          function stepSignedRev_s56Chamber(ch, signedOut) {
            if (!Array.isArray(signedOut) || signedOut.length !== 2) {
              throw new RangeError("dqf.writers_room.s56Chamber.stepSignedRev: expected 2-element signed vector.");
            }
            var uOut = [];
            for (var i = 0; i < 2; i++) {
              var s = assertSafeNonNegZeroInt(signedOut[i], "dqf.writers_room.s56Chamber.signedOut[" + i + "]");
              if (s < -54794158 || s > 54794158) {
                latchHeadFuseRev_s56Chamber(ch, 0);
                throw new RangeError("dqf.writers_room.s56Chamber: signed output " + s + " exceeds u27_mul_rail +-R (54794158).");
              }
              uOut.push(s + 54794158);
            }
            var uIn = stepBusRev_s56Chamber(ch, uOut);
            var sIn = [];
            for (var j = 0; j < 3; j++) sIn.push(cleanZero(uIn[j] - 54794158));
            return sIn;
          }
      
          function stepBlockFwd_s56Chamber(ch, inBuf, outBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.writers_room.s56Chamber.stepBlockFwd.nFrames");
            if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {
              throw new TypeError("dqf.writers_room.s56Chamber.stepBlockFwd: expected Int32Array inBuf and outBuf.");
            }
            if (nf < 0 || inBuf.length < nf * 3 || outBuf.length < nf * 2) {
              throw new RangeError("dqf.writers_room.s56Chamber.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");
            }
            if (inBuf === outBuf && 3 !== 2 && nf > 1) {
              throw new RangeError("dqf.writers_room.s56Chamber.stepBlockFwd: in-place aliasing requires matching in/out arity (3 !== 2).");
            }
            var totIn = nf * 3;
            for (var vi = 0; vi < totIn; vi++) {
              var sv = inBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchTailFuseFwd_s56Chamber(ch, 1);
                throw new RangeError("dqf.writers_room.s56Chamber.stepBlockFwd: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = 0; f < nf; f++) {
              var bIn = f * 3;
              for (var i = 0; i < 3; i++) bus[i] = inBuf[bIn + i] + 54794158;
              if (!orbFwd_s56Chamber_0_s56(bus, 0, 3)) {
                latchTailFuseFwd_s56Chamber(ch, 1);
                throw new RangeError("dqf.writers_room.s56Chamber.stepBlockFwd: [!] BREAKER fuse tripped at stage s56 (frame " + f + ").");
              }
              var bOut = f * 2;
              for (var j = 0; j < 2; j++) outBuf[bOut + j] = cleanZero(bus[3 + j] - 54794158);
            }
            return nf;
          }
      
          function stepBlockRev_s56Chamber(ch, outBuf, inBuf, nFrames) {
            var bus = ch.bus;
            var nf = assertSafeNonNegZeroInt(nFrames, "dqf.writers_room.s56Chamber.stepBlockRev.nFrames");
            if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {
              throw new TypeError("dqf.writers_room.s56Chamber.stepBlockRev: expected Int32Array outBuf and inBuf.");
            }
            if (nf < 0 || outBuf.length < nf * 2 || inBuf.length < nf * 3) {
              throw new RangeError("dqf.writers_room.s56Chamber.stepBlockRev: buffer length underflow for " + nf + " frame(s).");
            }
            if (outBuf === inBuf && 3 !== 2 && nf > 1) {
              throw new RangeError("dqf.writers_room.s56Chamber.stepBlockRev: in-place aliasing requires matching in/out arity (2 !== 3).");
            }
            var totOut = nf * 2;
            for (var vi = 0; vi < totOut; vi++) {
              var sv = outBuf[vi];
              if (sv < -54794158 || sv > 54794158) {
                latchHeadFuseRev_s56Chamber(ch, 0);
                throw new RangeError("dqf.writers_room.s56Chamber.stepBlockRev: signed sample " + sv + " exceeds u27_mul_rail +-R (54794158).");
              }
            }
            ch.tripped = 0;
            for (var f = nf - 1; f >= 0; f--) {
              var bOut = f * 2;
              for (var i = 0; i < 2; i++) bus[3 + i] = outBuf[bOut + i] + 54794158;
              if (!orbRev_s56Chamber_0_s56(bus, 3, 0)) {
                latchHeadFuseRev_s56Chamber(ch, 0);
                throw new RangeError("dqf.writers_room.s56Chamber.stepBlockRev: [!] BREAKER fuse tripped at stage s56 (frame " + f + ").");
              }
              var bIn = f * 3;
              for (var j = 0; j < 3; j++) inBuf[bIn + j] = cleanZero(bus[j] - 54794158);
            }
            return nf;
          }
      
          function inspectBus_s56Chamber(ch) {
            var bus = ch.bus;
            return {
              chamberId: "dqf.base.s56_funnel_chamber",
              rail: "u27_mul_rail",
              railR: 54794158,
              railMax: 109588316,
              railFuse: 4294967295,
              tripped: ch.tripped,
              stages: [
                  { stage: "IN", raw: [bus[0], bus[1], bus[2]], delta: [(bus[0] === 4294967295 ? "BREAKER" : cleanZero(bus[0] - 54794158)), (bus[1] === 4294967295 ? "BREAKER" : cleanZero(bus[1] - 54794158)), (bus[2] === 4294967295 ? "BREAKER" : cleanZero(bus[2] - 54794158))] },
            { stage: "s56", raw: [bus[3], bus[4]], delta: [(bus[3] === 4294967295 ? "BREAKER" : cleanZero(bus[3] - 54794158)), (bus[4] === 4294967295 ? "BREAKER" : cleanZero(bus[4] - 54794158))] }
              ]
            };
          }
      
          function createChamber_s56Chamber() {
            var bus = new Uint32Array(5);
            for (var bi = 0; bi < 5; bi++) bus[bi] = 54794158;
            return {
              bus: bus,
              tripped: 0,
              stepBusFwd: pubStepBusFwd_s56Chamber,
              stepBusRev: pubStepBusRev_s56Chamber,
              stepSignedFwd: pubStepSignedFwd_s56Chamber,
              stepSignedRev: pubStepSignedRev_s56Chamber,
              stepBlockFwd: pubStepBlockFwd_s56Chamber,
              stepBlockRev: pubStepBlockRev_s56Chamber,
              inspectBus: pubInspectBus_s56Chamber
            };
          }
          function pubStepBusFwd_s56Chamber(uIn) { return stepBusFwd_s56Chamber(chamber_s56Chamber, uIn); }
          function pubStepBusRev_s56Chamber(uOut) { return stepBusRev_s56Chamber(chamber_s56Chamber, uOut); }
          function pubStepSignedFwd_s56Chamber(sIn) { return stepSignedFwd_s56Chamber(chamber_s56Chamber, sIn); }
          function pubStepSignedRev_s56Chamber(sOut) { return stepSignedRev_s56Chamber(chamber_s56Chamber, sOut); }
          function pubStepBlockFwd_s56Chamber(inB, outB, nf) { return stepBlockFwd_s56Chamber(chamber_s56Chamber, inB, outB, nf); }
          function pubStepBlockRev_s56Chamber(outB, inB, nf) { return stepBlockRev_s56Chamber(chamber_s56Chamber, outB, inB, nf); }
          function pubInspectBus_s56Chamber() { return inspectBus_s56Chamber(chamber_s56Chamber); }
          var chamber_s56Chamber = createChamber_s56Chamber();
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var prngPort = ports["dqf.prng_weyl"];
          var mPort = ports["dqf.music_lattice"];
          var genrePort = ports["dqf.genre_cartridge"];
          var progPort = ports["dqf.chord_progression"];
          var interestPort = ports["dqf.interest_scanner"];
          var _optRef_rxPort = null;
          function _getOpt_rxPort() {
            if (_optRef_rxPort !== null) return _optRef_rxPort;
            _optRef_rxPort = ports.optional("dqf.reckless_sculptor");
            return _optRef_rxPort;
          }
          var rxPort = {
            get: _getOpt_rxPort,
            get ops() { var p = _getOpt_rxPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_rxPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_rxPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_rxPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_rxPort(); return p ? p.stepRev : null; }
          };
          /* Rosetta clause bound: S56.IsoLradTritFunnel */
          /* Rosetta clause bound: S75.TritUnpack_RumerSpoof */
          /* Rosetta clause bound: S89.LiftingPole_ShearSVF */
          var CEIL_SQ53 = 94906265;
          var CEIL_CHAMBER_SUM_WX = 6849270;
          var CEIL_CHAMBER_R_WX = 54794158;
          var CEIL_CHAMBER_A8_WX = 54794160;
          var WX_BASE = 36864;
          var WX_SPAN = 4096;
          var WX_LIMIT = 40960;
          var WX_CRC_XOR = 39449;
          var HOOK_METER_MAP_17 = [-1, -1, -1, -1, -1, -1, 11, 5, -1, -1, -1, -1, 11, -1, -1, -1, -1];
          var HOOK_CONTOUR_POOL_4 = [[0, 1, 2, 3, 4, 7, 8, 9], [1, 7], [6], [10]];
          var HOOK_CONTOUR_SHIFT_4 = [4, 3, 0, 0];
          var CONTOUR_WEIGHTS_4X5 = [[650, 350, 0, 0, 0], [0, 0, 550, 0, 0], [0, 0, -200, 420, 0], [400, 0, 0, 0, 700]];
          var WX1_ALLOWED_KEYS = {"code": 1, "__brickId": 1, "writingMode": 1, "poolSizeIdx": 1, "activeTakeIdx": 1, "contrastStrictness": 1, "melodyContourBias": 1, "lockMask2": 1, "modeName": 1, "modeLabel": 1, "poolSize": 1, "takeLabel": 1, "minContrastBits": 1, "contourName": 1, "lockChorus": 1, "lockVerse": 1};
          var MODE_NAMES_4 = ["off", "band_coalition", "chorus_first", "melody_first"];
          var MODE_LABELS_4 = ["Off (Single Riff Seed)", "4-Role Band Riff Jam", "Chorus-First -> L02 Verse DNA", "Melody-First -> Write Band Around Hook"];
          var POOL_SIZES_4 = [4, 8, 12, 16];
          var TAKE_LABELS_4 = ["Take A", "Take B", "Take C", "Take D"];
          var CONTOUR_NAMES_4 = ["balanced_arch", "wide_anthem", "stepwise_vocal", "octave_call"];
          var WRITERS_PRESETS_6 = [{"id": "melody_first_12", "title": "Melody-First + Write Band Around Hook (12 Takes)", "spec": {"writingMode": 3, "poolSizeIdx": 2, "activeTakeIdx": 0, "contrastStrictness": 2, "melodyContourBias": 0, "lockMask2": 0}}, {"id": "anthem_leap_16", "title": "Soaring Chorus Leap + Counter-Harmony (16 Takes)", "spec": {"writingMode": 3, "poolSizeIdx": 3, "activeTakeIdx": 0, "contrastStrictness": 3, "melodyContourBias": 1, "lockMask2": 0}}, {"id": "chorus_dna_12", "title": "Chorus-First Hook -> L02 Contracted Verse (12 Takes)", "spec": {"writingMode": 2, "poolSizeIdx": 2, "activeTakeIdx": 0, "contrastStrictness": 2, "melodyContourBias": 0, "lockMask2": 0}}, {"id": "band_coalition_12", "title": "4-Role Band Jam Tournament (Drums/Bass/Gtr/Prod)", "spec": {"writingMode": 1, "poolSizeIdx": 2, "activeTakeIdx": 0, "contrastStrictness": 2, "melodyContourBias": 0, "lockMask2": 0}}, {"id": "stepwise_vocal_12", "title": "Intimate Stepwise Vocal Hook + Spacious Pocket", "spec": {"writingMode": 3, "poolSizeIdx": 2, "activeTakeIdx": 0, "contrastStrictness": 2, "melodyContourBias": 2, "lockMask2": 0}}, {"id": "single_seed_off", "title": "Direct Single-Seed Bypass (Classic Mode)", "spec": {"writingMode": 0, "poolSizeIdx": 0, "activeTakeIdx": 0, "contrastStrictness": 0, "melodyContourBias": 0, "lockMask2": 0}}];
          var HARVESTED_HOOK_ARCHETYPES_12 = [{"id": "seattle_sigh_leap", "label": "Stepwise Sigh -> Chorus Leap", "gateMask8": 149, "idealOnsets": 4, "leapBonus": 420, "stepBonus": 360, "octBonus": 450}, {"id": "anthem_fifth_sustain", "label": "Anthem 5th-to-3rd Sustain", "gateMask8": 145, "idealOnsets": 3, "leapBonus": 520, "stepBonus": 260, "octBonus": 350}, {"id": "syncopated_call_stab", "label": "Syncopated Call & Band Stab", "gateMask8": 173, "idealOnsets": 5, "leapBonus": 340, "stepBonus": 380, "octBonus": 300}, {"id": "shoegaze_add9_bell", "label": "Floating Add9 Bell Arch", "gateMask8": 169, "idealOnsets": 4, "leapBonus": 300, "stepBonus": 440, "octBonus": 620}, {"id": "baritone_pedal_climb", "label": "Baritone Pedal -> Upper 3rd", "gateMask8": 165, "idealOnsets": 4, "leapBonus": 480, "stepBonus": 310, "octBonus": 380}, {"id": "aksak_223_hook", "label": "Aksak 2+2+3 Odd-Meter Hook", "gateMask8": 85, "idealOnsets": 4, "leapBonus": 390, "stepBonus": 390, "octBonus": 320}, {"id": "phrygian_tension_drop", "label": "Phrygian Tension -> Tonic Lock", "gateMask8": 153, "idealOnsets": 4, "leapBonus": 310, "stepBonus": 460, "octBonus": 240}, {"id": "postgrunge_pickup_tag", "label": "Beat-4 Pickup -> Downbeat Hook", "gateMask8": 209, "idealOnsets": 4, "leapBonus": 460, "stepBonus": 340, "octBonus": 480}, {"id": "septimal_blues_cry", "label": "Septimal 7:4 Cry & Fall", "gateMask8": 171, "idealOnsets": 4, "leapBonus": 440, "stepBonus": 350, "octBonus": 280}, {"id": "funk_offbeat_answer", "label": "16th Off-Beat Pocket Answer", "gateMask8": 218, "idealOnsets": 5, "leapBonus": 320, "stepBonus": 410, "octBonus": 360}, {"id": "octave_chime_cascade", "label": "Octave Chime Cascade", "gateMask8": 181, "idealOnsets": 5, "leapBonus": 400, "stepBonus": 330, "octBonus": 720}, {"id": "duplex_12_8_soar", "label": "12/8 Compound Soaring Arch", "gateMask8": 149, "idealOnsets": 4, "leapBonus": 500, "stepBonus": 360, "octBonus": 540}];
          function clampInt(v, lo, hi) {
            /* @dqf:L272 [= MESH] */
            var n = cleanZero(Math.trunc(v));
            return ((n < lo) ? lo : ((n > hi) ? hi : n));
          }
          function popcount8(maskIn) {
            /* @dqf:L278 [= MESH] */
            var m = (maskIn & 255);
            var c = 0;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((m !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.writers_room: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              c += (m & 1);
              m = (((m) >>> 0) >>> (1));
            }
            return c;
          }
          function popcount16(maskIn) {
            /* @dqf:L289 [= MESH] */
            var m = (maskIn & 65535);
            var c = 0;
            var _wbCap_2 = 64, _wbCnt_2 = 0;
            while ((m !== 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.writers_room: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              m = (m & (m - 1));
              c = (c + 1);
            }
            return c;
          }
          function crc16WxBytes(bytes, len) {
            /* @dqf:L300 [= MESH] */
            var crc = 32897;
            for (var i = 0; i < len; i++) {
              crc = (crc ^ ((((bytes[i] & 255)) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                crc = ((crc & 32768) ? (((((crc) | 0) << (1)) ^ 4129) & 65535) : ((((crc) | 0) << (1)) & 65535));
              }
            }
            return ((crc ^ WX_CRC_XOR) & 65535);
          }
          function toHexByte(b) {
            /* @dqf:L312 [= MESH] */
            var h = (b & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8UpperWx(s) {
            /* @dqf:L318 [= MESH] */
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
          function formatRomanSummary4Wx(pal, indices4) {
            /* @dqf:L332 [= MESH] */
            var parts = [];
            for (var i = 0; i < indices4.length; i++) {
              parts.push(pal[indices4[i]].roman);
            }
            return parts.join(" -> ");
          }
          function decodeWx12OrHex(codeOrHex) {
            /* @dqf:L341 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeWx12(codeOrHex);
          }
          function checkWxFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L349 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("WX1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.writers_room.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return cleanZero(n);
          }
          function encodeWx12(specIn) {
            /* @dqf:L361 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(specIn, "WX1.encode");
              if (((cNum < WX_BASE) || (cNum >= WX_LIMIT))) {
                throw new RangeError((("dqf.writers_room.encode: out-of-keyway WX1 code " + specIn) + " (expected 36864..40959)"));
              }
              return cleanZero(cNum);
            }
            if (((specIn === undefined) || (specIn === null))) {
              return 37011;
            }
            if ((((typeof (specIn)) !== "object") || Array.isArray(specIn))) {
              throw new TypeError("dqf.writers_room.encode: expected WX1 spec object or integer code");
            }
            var ks = Object.keys(specIn);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(WX1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.writers_room.encode: unknown WX1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specIn.code, "WX1.encode.code");
              if (((cOnly < WX_BASE) || (cOnly >= WX_LIMIT))) {
                throw new RangeError(("dqf.writers_room.encode: out-of-keyway WX1 code " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var mode = checkWxFieldInt(specIn, "writingMode", 3, 3);
            var pool = checkWxFieldInt(specIn, "poolSizeIdx", 2, 3);
            var take = checkWxFieldInt(specIn, "activeTakeIdx", 0, 3);
            var cont = checkWxFieldInt(specIn, "contrastStrictness", 2, 3);
            var arch = checkWxFieldInt(specIn, "melodyContourBias", 0, 3);
            var lock = checkWxFieldInt(specIn, "lockMask2", 0, 3);
            return cleanZero(((((((WX_BASE | mode) | (((pool) | 0) << (2))) | (((take) | 0) << (4))) | (((cont) | 0) << (6))) | (((arch) | 0) << (8))) | (((lock) | 0) << (10))));
          }
          function decodeWx12(codeIn) {
            /* @dqf:L398 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "WX1.decode");
            if ((((w < WX_BASE) || (w >= WX_LIMIT)) || (w > CEIL_SQ53))) {
              throw new RangeError(("Invalid 12-bit WX1 Writers' Room code: " + codeIn));
            }
            var raw = (w - WX_BASE);
            var writingMode = (raw & 3);
            var poolSizeIdx = ((((raw) >>> 0) >>> (2)) & 3);
            var activeTakeIdx = ((((raw) >>> 0) >>> (4)) & 3);
            var contrastStrictness = ((((raw) >>> 0) >>> (6)) & 3);
            var melodyContourBias = ((((raw) >>> 0) >>> (8)) & 3);
            var lockMask2 = ((((raw) >>> 0) >>> (10)) & 3);
            return { "code": w, "writingMode": writingMode, "modeName": MODE_NAMES_4[writingMode], "modeLabel": MODE_LABELS_4[writingMode], "poolSizeIdx": poolSizeIdx, "poolSize": POOL_SIZES_4[poolSizeIdx], "activeTakeIdx": activeTakeIdx, "takeLabel": TAKE_LABELS_4[activeTakeIdx], "contrastStrictness": contrastStrictness, "minContrastBits": (contrastStrictness + 1), "melodyContourBias": melodyContourBias, "contourName": CONTOUR_NAMES_4[melodyContourBias], "lockMask2": lockMask2, "lockChorus": ((lockMask2 & 1) !== 0), "lockVerse": ((lockMask2 & 2) !== 0) };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L414 [= MESH] */
            var w = encodeWx12(codeOrSpec);
            var b = new Uint8Array(2);
            b[0] = ((((w) >>> 0) >>> (8)) & 255);
            b[1] = (w & 255);
            var tag = crc16WxBytes(b, 2);
            return (((("WX1" + toHexByte(b[0])) + toHexByte(b[1])) + toHexByte(((((tag) >>> 0) >>> (8)) & 255))) + toHexByte((tag & 255)));
          }
          function unpackAndHealPatchHex__checkValid(_ctx_unpackAndHealPatchHex, arr) {
            /* @dqf:L424 [= MESH] */
            var code = (((((arr[0]) | 0) << (8)) | arr[1]) & 65535);
            if (((code < WX_BASE) || (code >= (WX_BASE + WX_SPAN)))) {
              return null;
            }
            var gotTag = (((((arr[2]) | 0) << (8)) | arr[3]) & 65535);
            var expTag = crc16WxBytes(arr, 2);
            return ((gotTag === expTag) ? code : null);
          }
          function unpackAndHealPatchHex(hexIn) {
            /* @dqf:L435 [= MESH] */
            if (((typeof (hexIn)) !== "string")) {
              throw new TypeError("WX1.unpackAndHealPatchHex: expected string wire (CLASS-39).");
            }
            var _ctx_unpackAndHealPatchHex = {};
            var s = String((hexIn || "")).trim().toUpperCase();
            if ((((s.slice(0, 3) !== "WX1") || (s.length !== 11)) || (!isHex8UpperWx(s.slice(3))))) {
              throw new RangeError(("Malformed WX1 patch hex: " + hexIn));
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(s.slice((3 + (i * 2)), (5 + (i * 2))), 16) & 255);
            }
            var direct = unpackAndHealPatchHex__checkValid(_ctx_unpackAndHealPatchHex, buf);
            if ((direct !== null)) {
              var dSpec0 = decodeWx12(direct);
              return { "ok": true, "valid": 1, "healed": false, "code": direct, "spec": dSpec0, "decoded": dSpec0, "alreadyValid": true, "healedBit": (-1), "flippedBit": (-1), "hex": packPatchHex(direct) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var trial = Uint8Array.from(buf);
              trial[(((bit) >>> 0) >>> (3))] = (trial[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var healedCode = unpackAndHealPatchHex__checkValid(_ctx_unpackAndHealPatchHex, trial);
              if ((healedCode !== null)) {
                var dSpecH = decodeWx12(healedCode);
                return { "ok": true, "valid": 1, "healed": true, "code": healedCode, "spec": dSpecH, "decoded": dSpecH, "alreadyValid": false, "healedBit": bit, "flippedBit": bit, "hex": packPatchHex(healedCode) };
              }
            }
            throw new RangeError(("Unrecoverable multi-bit fault in WX1 patch hex: " + hexIn));
          }
          function expandIsoLradSiblings(seedPairIn, depthKIn) {
            /* @dqf:L467 [= MESH] */
            if (((!Array.isArray(seedPairIn)) || (seedPairIn.length < 2))) {
              throw new TypeError("dqf.writers_room.expandIsoLradSiblings: expected [a, b] pair.");
            }
            var depthK = ((depthKIn === undefined) ? 1 : assertSafeNonNegZeroInt(depthKIn, "WX1.expandIsoLradSiblings.depthK"));
            if (((depthK < 1) || (depthK > 3))) {
              throw new RangeError("dqf.writers_room.expandIsoLradSiblings: depthK must be in [1..3].");
            }
            var c0 = Math.max(1, Math.abs(assertSafeNonNegZeroInt(seedPairIn[0], "WX1.isoA")));
            var d0 = Math.max(1, Math.abs(assertSafeNonNegZeroInt(seedPairIn[1], "WX1.isoB")));
            var cur = [[c0, d0]];
            for (var lv = 0; lv < depthK; lv++) {
              var nxt = [];
              for (var idx = 0; idx < cur.length; idx++) {
                var bp = cur[idx];
                var ca = bp[0];
                var cb = bp[1];
                if (((ca + cb) <= CEIL_CHAMBER_SUM_WX)) {
                  nxt.push(stepSignedFwd_s56Chamber(chamber_s56Chamber, [ca, cb, (-1)]));
                  nxt.push(stepSignedFwd_s56Chamber(chamber_s56Chamber, [ca, cb, 0]));
                  nxt.push(stepSignedFwd_s56Chamber(chamber_s56Chamber, [ca, cb, 1]));
                } else if (((ca + cb) <= 11863283)) {
                  nxt.push([cleanZero((((8 * ca) + (8 * cb)) - 4)), cleanZero((((4 * ca) + (8 * cb)) - 2))]);
                  nxt.push([cleanZero((((8 * ca) + (8 * cb)) - 3)), cleanZero((((4 * ca) + (8 * cb)) - 2))]);
                  nxt.push([cleanZero((((8 * ca) + (8 * cb)) - 2)), cleanZero((((4 * ca) + (8 * cb)) - 2))]);
                }
              }
              cur = nxt;
            }
            return cur;
          }
          function unwindIsoLradSibling(pairIn) {
            /* @dqf:L500 [= MESH] */
            if (((!Array.isArray(pairIn)) || (pairIn.length < 2))) {
              throw new TypeError("dqf.writers_room.unwindIsoLradSibling: expected [A, B] pair.");
            }
            var a = assertSafeNonNegZeroInt(pairIn[0], "WX1.unwindA");
            var b = assertSafeNonNegZeroInt(pairIn[1], "WX1.unwindB");
            if (((((a < 12) || (b < 10)) || (a > CEIL_SQ53)) || (b > CEIL_SQ53))) {
              throw new RangeError("dqf.writers_room.unwindIsoLradSibling: [A, B] outside valid [S56] funnel range.");
            }
            var remA = (a % 8);
            if ((((remA < 4) || (remA > 6)) || ((b % 4) !== 2))) {
              throw new RangeError("dqf.writers_room.unwindIsoLradSibling: [A, B] residue mismatch.");
            }
            var tau = cleanZero((remA - 5));
            var numC = (((a - tau) - b) + 1);
            var numD = ((((2 * b) - a) + tau) + 1);
            if (((((numC < 4) || ((numC % 4) !== 0)) || (numD < 8)) || ((numD % 8) !== 0))) {
              throw new RangeError("dqf.writers_room.unwindIsoLradSibling: non-integral preimage.");
            }
            if ((((a <= CEIL_CHAMBER_R_WX) && (b <= CEIL_CHAMBER_R_WX)) && (((a + 3) - tau) <= CEIL_CHAMBER_A8_WX))) {
              var rev3 = stepSignedRev_s56Chamber(chamber_s56Chamber, [a, b]);
              return { "pair": [cleanZero(rev3[0]), cleanZero(rev3[1])], "trit": cleanZero(rev3[2]) };
            }
            return { "pair": [cleanZero(Math.trunc((numC) / 4)), cleanZero(Math.trunc((numD) / 8))], "trit": tau };
          }
          function selectHookArchetype(contourBias, barLen, seedU32) {
            /* @dqf:L527 [= MESH] */
            var mIdx = (((barLen >= 0) && (barLen <= 16)) ? HOOK_METER_MAP_17[barLen] : (-1));
            if ((mIdx >= 0)) {
              return HARVESTED_HOOK_ARCHETYPES_12[mIdx];
            }
            var cb = clampInt(contourBias, 0, 3);
            var cPool = HOOK_CONTOUR_POOL_4[cb];
            return HARVESTED_HOOK_ARCHETYPES_12[cPool[((((seedU32) >>> 0) >>> (HOOK_CONTOUR_SHIFT_4[cb])) % cPool.length)]];
          }
          function getPresetById(id) {
            /* @dqf:L538 [= MESH] */
            for (var i = 0; i < WRITERS_PRESETS_6.length; i++) {
              if ((WRITERS_PRESETS_6[i].id === id)) {
                return WRITERS_PRESETS_6[i];
              }
            }
            return WRITERS_PRESETS_6[0];
          }
          function sanitizeCandidatePair(aIn, bIn) {
            /* @dqf:L548 [= MESH] */
            var a = cleanZero(clampInt((aIn || 7), (-64), 64));
            var b = cleanZero(clampInt((bIn || 5), (-45), 45));
            if (((a === 0) && (b === 0))) {
              a = 7;
              b = 5;
            }
            if ((Math.abs(a) === Math.abs(b))) {
              a = ((a >= 0) ? (a + 2) : (a - 2));
            }
            if ((b === 0)) {
              b = ((a >= 0) ? 3 : (-3));
            }
            if ((a === 0)) {
              a = ((b >= 0) ? 5 : (-5));
            }
            return [cleanZero(a), cleanZero(b)];
          }
          function buildCandidatePool__pushUnique(_ctx_buildCandidatePool, p, seenMap, outArr) {
            /* @dqf:L568 [= MESH] */
            var sp = sanitizeCandidatePair(p[0], p[1]);
            var k = ((sp[0] + ",") + sp[1]);
            if ((!seenMap[k])) {
              seenMap[k] = 1;
              outArr.push(sp);
            }
          }
          function buildCandidatePool(seedU32In, poolSizeIn, baseSeedIn) {
            /* @dqf:L578 [= MESH] */
            var _ctx_buildCandidatePool = {};
            var poolSize = clampInt((poolSizeIn || 12), 4, 16);
            var seen = Object.create(null);
            var out = [];
            if ((Array.isArray(baseSeedIn) && (baseSeedIn.length >= 2))) {
              buildCandidatePool__pushUnique(_ctx_buildCandidatePool, baseSeedIn, seen, out);
              buildCandidatePool__pushUnique(_ctx_buildCandidatePool, z2Port.ops.conj(sanitizeCandidatePair(baseSeedIn[0], baseSeedIn[1])), seen, out);
            }
            var rootSeed = ((seedU32In === undefined) ? 2654435769 : ((seedU32In) >>> 0));
            var startPair = (prngPort.ops.deriveKeystoneSeed(rootSeed, 0, 0) & 15);
            for (var slot = 0; slot < 16; slot++) {
              if ((out.length >= poolSize)) {
                break;
              }
              var idx16 = ((startPair + (slot * 5)) & 15);
              var cSeed = (1 + (idx16 & 3));
              var dSeed = (1 + ((((idx16) >>> 0) >>> (2)) & 3));
              var ks = prngPort.ops.deriveKeystoneSeed(rootSeed, (slot & 7), slot);
              var sib3 = expandIsoLradSiblings([cSeed, dSeed], 1);
              var pickPair = sib3[(ks % 3)];
              var q = ((slot + (((ks) >>> 0) >>> (4))) & 3);
              var sgnA = (((q & 1) === 0) ? 1 : (-1));
              var sgnB = (((q & 2) === 0) ? 1 : (-1));
              buildCandidatePool__pushUnique(_ctx_buildCandidatePool, [(sgnA * pickPair[0]), (sgnB * pickPair[1])], seen, out);
            }
            return out;
          }
          function circDistCentsTenths(c1, c2) {
            /* @dqf:L608 [= MESH] */
            var d = (Math.abs((c1 - c2)) % 12000);
            return ((d <= 6000) ? d : (12000 - d));
          }
          function evaluateCandidateForSection__pickAnchorRatio(_ctx_evaluateCandidateForSection, bNotes) {
            /* @dqf:L614 [= MESH] */
            var bestR = [1, 1];
            var bestDur = (-1);
            for (var k = 0; k < bNotes.length; k++) {
              var bn = bNotes[k];
              if (bn.palm) {
                continue;
              }
              var wDur = ((cleanZero(Math.trunc((bn.durPulses || 1))) * 10) + ((bn.relPulse === 0) ? 8 : 0));
              if (((wDur > bestDur) && Array.isArray(bn.ratio))) {
                bestDur = wDur;
                bestR = [bn.ratio[0], bn.ratio[1]];
              }
            }
            return bestR;
          }
          function evaluateCandidateForSection(seedPair, opts) {
            /* @dqf:L632 [= MESH] */
            var _ctx_evaluateCandidateForSection = {};
            var code29 = opts.genreCode29;
            var barLen = Math.max(4, cleanZero(Math.trunc((opts.barLen || 8))));
            var pocket8 = ((opts.pocketMask8 || 181) & 255);
            var grav16 = cleanZero(Math.trunc((opts.gravityCode16 || 0)));
            var contourBias = cleanZero(Math.trunc((opts.melodyContourBias || 0)));
            var secRole = (opts.secRole || "chorus");
            var refCh = (opts.refChord || { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] });
            var riffSec = ((secRole === "chorus") ? "chorus1" : ((secRole === "prechorus") ? "verse2" : "verse1"));
            var bar0 = genrePort.ops.buildRiffBarNotes(seedPair, code29, 0, riffSec, pocket8, [3, 2], barLen, grav16, refCh);
            var bar1 = genrePort.ops.buildRiffBarNotes(seedPair, code29, 1, riffSec, pocket8, [4, 3], barLen, grav16, refCh);
            var bar2 = genrePort.ops.buildRiffBarNotes(seedPair, code29, 2, riffSec, pocket8, [8, 5], barLen, grav16, refCh);
            var bar3 = genrePort.ops.buildRiffBarNotes(seedPair, code29, 3, riffSec, pocket8, [1, 1], barLen, grav16, refCh);
            var notes01 = bar0.notes.concat(bar1.notes);
            var gate16 = 0;
            var activePulses0 = 0;
            for (var i = 0; i < bar0.notes.length; i++) {
              var rn0 = bar0.notes[i];
              var rp16 = clampInt((rn0.relPulse || 0), 0, 15);
              gate16 = (gate16 | (((1) | 0) << (rp16)));
              if ((!rn0.palm)) {
                activePulses0 += Math.max(1, cleanZero(Math.trunc((rn0.durPulses || 1))));
              }
            }
            var gate8 = (gate16 & 255);
            var pitchCents = [];
            var uniqMap = Object.create(null);
            var uniqCount = 0;
            var nonRootLong = 0;
            var octavePops = 0;
            for (var n = 0; n < notes01.length; n++) {
              var nt = notes01[n];
              if (nt.palm) {
                continue;
              }
              var r = (Array.isArray(nt.ratio) ? nt.ratio : [1, 1]);
              var ct = (mPort.ops.centsTenthsFromRatio(r[0], r[1]) + (((nt.octaveMul || 1) > 1) ? 12000 : 0));
              pitchCents.push(ct);
              var rk = ((((r[0] + ":") + r[1]) + ":") + (nt.octaveMul || 1));
              if ((!uniqMap[rk])) {
                uniqMap[rk] = 1;
                uniqCount += 1;
              }
              if (((!((r[0] === 1) && (r[1] === 1))) && ((nt.durPulses || 1) >= 2))) {
                nonRootLong += 1;
              }
              if (((nt.octaveMul || 1) > 1)) {
                octavePops += 1;
              }
            }
            var leapCount = 0;
            var stepCount = 0;
            var archResolutions = 0;
            var prevDelta = 0;
            for (var p = 1; p < pitchCents.length; p++) {
              var d = (pitchCents[p] - pitchCents[(p - 1)]);
              var ad = Math.abs(d);
              if ((ad >= 2600)) {
                leapCount += 1;
              } else if (((ad >= 700) && (ad <= 2500))) {
                stepCount += 1;
              }
              if (((((Math.abs(prevDelta) >= 2600) && (ad >= 700)) && (ad <= 2500)) && (((prevDelta > 0) && (d < 0)) || ((prevDelta < 0) && (d > 0))))) {
                archResolutions += 1;
              }
              if ((ad > 0)) {
                prevDelta = d;
              }
            }
            var varietyScore = (((uniqCount >= 3) && (uniqCount <= 5)) ? 3400 : ((uniqCount === 2) ? 1900 : ((uniqCount >= 6) ? 2500 : 400)));
            var breathPulses = Math.max(0, (barLen - activePulses0));
            var breathScore = (((breathPulses >= 1) && (breathPulses <= 3)) ? 2000 : ((breathPulses === 0) ? 900 : 1300));
            var archScore = Math.min(2800, (((archResolutions * 1200) + (stepCount * 320)) + (Math.min(2, leapCount) * 450)));
            var cw = CONTOUR_WEIGHTS_4X5[clampInt(contourBias, 0, 3)];
            var contourBonus = Math.min(1600, ((((archResolutions * cw[0]) + (nonRootLong * cw[1])) + (leapCount * cw[2])) + ((stepCount * cw[3]) + (octavePops * cw[4]))));
            var hookArch = (opts.hookArchetype || HARVESTED_HOOK_ARCHETYPES_12[0]);
            var archGateMatch = (8 - popcount8(((gate8 ^ hookArch.gateMask8) & 255)));
            var archFitBonus = Math.min(750, (((archGateMatch * 75) + ((leapCount > 0) ? cleanZero(Math.trunc((hookArch.leapBonus) / 4)) : 0)) + ((stepCount > 0) ? cleanZero(Math.trunc((hookArch.stepBonus) / 4)) : 0)));
            var craftySnapAdj = 0;
            if (((rxPort.ops && ((typeof (rxPort.ops.scoreCraftySnapBps)) === "function")) && (pitchCents.length >= 2))) {
              var refRF = mPort.ops.foldOctaveRatio((refCh.rootNum || 1), (refCh.rootDen || 1));
              var ref3F = mPort.ops.foldOctaveRatio(((refCh.rootNum || 1) * (refCh.minor ? 6 : 5)), ((refCh.rootDen || 1) * (refCh.minor ? 5 : 4)));
              var ref5F = mPort.ops.foldOctaveRatio(((refCh.rootNum || 1) * 3), ((refCh.rootDen || 1) * 2));
              var refTriadC = [mPort.ops.centsTenthsFromRatio(refRF[0], refRF[1]), mPort.ops.centsTenthsFromRatio(ref3F[0], ref3F[1]), mPort.ops.centsTenthsFromRatio(ref5F[0], ref5F[1])];
              var hasDrone = (((gate8 & 1) !== 0) ? 1 : 0);
              var hasHemi = (((gate8 & 9) === 9) ? 1 : 0);
              for (var sp = 0; sp < (pitchCents.length - 1); sp++) {
                var cOut = (((pitchCents[sp] % 12000) + 12000) % 12000);
                var dT0 = circDistCentsTenths(cOut, refTriadC[0]);
                var dT1 = circDistCentsTenths(cOut, refTriadC[1]);
                var dT2 = circDistCentsTenths(cOut, refTriadC[2]);
                var minTriad = Math.min(dT0, Math.min(dT1, dT2));
                if ((minTriad >= 450)) {
                  var cRes1 = (((pitchCents[(sp + 1)] % 12000) + 12000) % 12000);
                  var sn1 = rxPort.ops.scoreCraftySnapBps({ "outsideCents": cOut, "resolveCents": cRes1, "chordTonesCents": refTriadC, "datumLocked": 1, "pedalDroneActive": hasDrone, "hopsToSnap": 1, "hemiolaDownbeatLock": hasHemi });
                  if (sn1.accepted) {
                    craftySnapAdj = Math.min(650, (craftySnapAdj + cleanZero(Math.trunc((sn1.snapBps) / 10))));
                  } else if (((sp + 2) < pitchCents.length)) {
                    var cRes2 = (((pitchCents[(sp + 2)] % 12000) + 12000) % 12000);
                    var sn2 = rxPort.ops.scoreCraftySnapBps({ "outsideCents": cOut, "resolveCents": cRes2, "chordTonesCents": refTriadC, "datumLocked": 1, "pedalDroneActive": hasDrone, "hopsToSnap": 2, "hemiolaDownbeatLock": hasHemi });
                    if (sn2.accepted) {
                      craftySnapAdj = Math.min(650, (craftySnapAdj + cleanZero(Math.trunc((sn2.snapBps) / 12))));
                    }
                  }
                }
              }
              var cTail = (((pitchCents[(pitchCents.length - 1)] % 12000) + 12000) % 12000);
              var tailMin = Math.min(circDistCentsTenths(cTail, refTriadC[0]), Math.min(circDistCentsTenths(cTail, refTriadC[1]), circDistCentsTenths(cTail, refTriadC[2])));
              if ((tailMin >= 850)) {
                craftySnapAdj = (craftySnapAdj - 360);
              }
            }
            var melodyHookBps = clampInt((((((varietyScore + breathScore) + archScore) + contourBonus) + archFitBonus) + craftySnapAdj), 0, 10000);
            var pocket16 = (((opts.pocketMask16 !== undefined) ? (cleanZero(Math.trunc(opts.pocketMask16)) & 65535) : ((barLen > 8) ? (pocket8 | (((pocket8) | 0) << (8))) : pocket8)) & ((((1) | 0) << (Math.min(16, barLen))) - 1));
            var onsets = ((barLen > 8) ? popcount16(gate16) : popcount8(gate8));
            var hasDownbeatOrPush = (((gate16 & 1) !== 0) || ((gate16 & 8) !== 0));
            var backbeatClutter = ((((gate16 & 4) !== 0) && ((gate16 & 64) !== 0)) && (onsets >= (barLen - 1)));
            var pocketOverlap = ((barLen > 8) ? popcount16((gate16 & pocket16)) : popcount8((gate8 & pocket8)));
            var pocketLockBps = clampInt(((((hasDownbeatOrPush ? 3600 : 1400) + (((onsets >= 3) && (onsets <= 6)) ? 3200 : 1500)) + Math.min(2400, (pocketOverlap * 600))) - (backbeatClutter ? 1600 : 0)), 0, 10000);
            var harmonicColorBps = clampInt(((2400 + (nonRootLong * 1450)) + (Math.min(3, uniqCount) * 950)), 0, 10000);
            var eng0 = interestPort.ops.scanBarEngagementBps({ "pulses": barLen, "isFillBar": false, "loud": (secRole === "chorus") }, bar0.notes, "", (secRole === "chorus"));
            var targetBps = ((secRole === "chorus") ? 4142 : ((secRole === "prechorus") ? 3431 : 2426));
            var envDist = Math.abs((eng0.scoreBps - targetBps));
            var sectionEnvelopeBps = clampInt((9200 - cleanZero(Math.trunc(((envDist * 22)) / 10))), 0, 10000);
            if (((secRole === "prechorus") && (pitchCents.length >= 2))) {
              var firstHalfAvg = pitchCents[0];
              var lastNoteC = pitchCents[(pitchCents.length - 1)];
              if ((lastNoteC > firstHalfAvg)) {
                sectionEnvelopeBps = clampInt((sectionEnvelopeBps + 1200), 0, 10000);
              }
            }
            var anchors4 = [evaluateCandidateForSection__pickAnchorRatio(_ctx_evaluateCandidateForSection, bar0.notes), evaluateCandidateForSection__pickAnchorRatio(_ctx_evaluateCandidateForSection, bar1.notes), evaluateCandidateForSection__pickAnchorRatio(_ctx_evaluateCandidateForSection, bar2.notes), evaluateCandidateForSection__pickAnchorRatio(_ctx_evaluateCandidateForSection, bar3.notes)];
            var w = (opts.melodyFirst ? [5858, 1716, 1421, 1005] : [2426, 3431, 1717, 2426]);
            var hookAdj = Math.max(0, (melodyHookBps + cleanZero(Math.trunc((opts.hookBonusBps || 0)))));
            var pockAdj = Math.max(0, (pocketLockBps + cleanZero(Math.trunc((opts.pocketBonusBps || 0)))));
            var totalBps = cleanZero(Math.trunc((((((hookAdj * w[0]) + (pockAdj * w[1])) + (harmonicColorBps * w[2])) + (sectionEnvelopeBps * w[3]))) / 10000));
            return { "seed": [seedPair[0], seedPair[1]], "totalBps": totalBps, "melodyHookBps": melodyHookBps, "pocketLockBps": pocketLockBps, "harmonicColorBps": harmonicColorBps, "sectionEnvelopeBps": sectionEnvelopeBps, "gateMask8": (gate8 & 255), "gateMask16": (gate16 & 65535), "anchors4": anchors4 };
          }
          function harmonizeMelodyToRoman4(anchors4, scaleMask18, seedU32) {
            /* @dqf:L793 [= MESH] */
            var pal = progPort.ops.ROMAN_PALETTE_16;
            var hasMin3 = ((scaleMask18 & (((1) | 0) << (5))) !== 0);
            var hasMaj3 = ((scaleMask18 & (((1) | 0) << (6))) !== 0);
            var hasPhryg = ((scaleMask18 & (((1) | 0) << (1))) !== 0);
            var hasLead7 = ((scaleMask18 & (((1) | 0) << (16))) !== 0);
            var isMinorKey = Boolean((hasMin3 && (!hasMaj3)));
            var minorCore = (hasLead7 ? [0, 5, 8, 9, 11, 12, 13, 15] : [0, 5, 8, 9, 11, 13, 15]);
            var majorCore = (hasLead7 ? [1, 3, 9, 12, 14] : [1, 9, 12, 14, 15]);
            var allowedIdx = (isMinorKey ? (hasPhryg ? [2].concat(minorCore) : minorCore) : majorCore);
            var chosen4 = [(isMinorKey ? 0 : 1), (isMinorKey ? 13 : 9), (isMinorKey ? 5 : 14), (isMinorKey ? 15 : 12)];
            for (var b = 0; b < 4; b++) {
              var melR = ((anchors4 && anchors4[b]) ? anchors4[b] : [1, 1]);
              var melFold = mPort.ops.foldOctaveRatio(melR[0], melR[1]);
              var melCents = mPort.ops.centsTenthsFromRatio(melFold[0], melFold[1]);
              var bestIdx = allowedIdx[0];
              var bestScore = (-999999);
              for (var ci = 0; ci < allowedIdx.length; ci++) {
                var cIdx = allowedIdx[ci];
                var ch = pal[cIdx];
                if ((!ch)) {
                  continue;
                }
                var rFold = mPort.ops.foldOctaveRatio(ch.rootNum, ch.rootDen);
                var t3Fold = mPort.ops.foldOctaveRatio((ch.rootNum * (ch.minor ? 6 : 5)), (ch.rootDen * (ch.minor ? 5 : 4)));
                var t5Fold = mPort.ops.foldOctaveRatio((ch.rootNum * 3), (ch.rootDen * 2));
                var t9Fold = mPort.ops.foldOctaveRatio((ch.rootNum * 9), (ch.rootDen * 8));
                var cRoot = mPort.ops.centsTenthsFromRatio(rFold[0], rFold[1]);
                var cThird = mPort.ops.centsTenthsFromRatio(t3Fold[0], t3Fold[1]);
                var cFifth = mPort.ops.centsTenthsFromRatio(t5Fold[0], t5Fold[1]);
                var cNinth = mPort.ops.centsTenthsFromRatio(t9Fold[0], t9Fold[1]);
                var dRoot = circDistCentsTenths(melCents, cRoot);
                var dThird = circDistCentsTenths(melCents, cThird);
                var dFifth = circDistCentsTenths(melCents, cFifth);
                var dNinth = circDistCentsTenths(melCents, cNinth);
                var sc = 0;
                if ((dThird <= 240)) {
                  sc += 1120;
                } else if ((dFifth <= 240)) {
                  sc += 980;
                } else if ((dRoot <= 240)) {
                  sc += (((b === 0) || (b === 3)) ? 910 : 640);
                } else if ((dNinth <= 240)) {
                  sc += 720;
                } else {
                  sc += 180;
                }
                var minTriadDist = Math.min(dRoot, Math.min(dThird, dFifth));
                if (((minTriadDist >= 150) && (minTriadDist <= 1380))) {
                  sc -= 2800;
                }
                if (((((dRoot >= 5620) && (dRoot <= 6380)) || ((dThird >= 5620) && (dThird <= 6380))) || ((dFifth >= 5620) && (dFifth <= 6380)))) {
                  sc -= 2200;
                }
                if (((cIdx === 2) && (dRoot > 180))) {
                  sc -= 1050;
                }
                if ((((b === 0) && (cIdx !== (isMinorKey ? 0 : 1))) && ((dThird <= 240) || (dFifth <= 240)))) {
                  sc += 190;
                }
                if (((b > 0) && (cIdx !== chosen4[(b - 1)]))) {
                  sc += 360;
                  var prevCh = pal[chosen4[(b - 1)]];
                  if (prevCh) {
                    var prevRFold = mPort.ops.foldOctaveRatio(prevCh.rootNum, prevCh.rootDen);
                    var prevRC = mPort.ops.centsTenthsFromRatio(prevRFold[0], prevRFold[1]);
                    var drPrev = circDistCentsTenths(cRoot, prevRC);
                    var d3Prev = circDistCentsTenths(cThird, prevRC);
                    var d5Prev = circDistCentsTenths(cFifth, prevRC);
                    var minPrevRub = Math.min(drPrev, Math.min(d3Prev, d5Prev));
                    if ((((minPrevRub >= 150) && (minPrevRub <= 1350)) && (cIdx !== (isMinorKey ? 0 : 1)))) {
                      sc -= 2200;
                    }
                  }
                } else if ((b > 0)) {
                  sc -= 420;
                }
                if (((b === 3) && (cIdx !== chosen4[0]))) {
                  sc += 180;
                }
                var tie = (prngPort.ops.mixU32((((((seedU32) >>> 0) ^ (((b + 1) * 2246822519) + (cIdx * 3266489917)))) >>> 0)) & 127);
                sc += tie;
                if ((sc > bestScore)) {
                  bestScore = sc;
                  bestIdx = cIdx;
                }
              }
              chosen4[b] = bestIdx;
            }
            var homeIdx = (isMinorKey ? 0 : 1);
            var v1 = ((chosen4[1] !== homeIdx) ? chosen4[1] : (isMinorKey ? 13 : 14));
            var v2 = ((chosen4[2] !== v1) ? chosen4[2] : (isMinorKey ? 5 : 9));
            var v3 = ((chosen4[3] !== homeIdx) ? chosen4[3] : (isMinorKey ? 15 : 12));
            var verse4 = [homeIdx, v1, homeIdx, v3];
            if (((verse4[0] === chosen4[0]) && (verse4[1] === chosen4[1]))) {
              verse4 = [homeIdx, v2, v1, v3];
            }
            return { "chorusIndices4": chosen4, "chorusProgCode16": progPort.ops.encodeCustomProg16(chosen4), "chorusSummary": formatRomanSummary4Wx(pal, chosen4), "verseIndices4": verse4, "verseProgCode16": progPort.ops.encodeCustomProg16(verse4), "verseSummary": formatRomanSummary4Wx(pal, verse4) };
          }
          function buildCallResponsePocket8(melodyGate8, basePocket8) {
            /* @dqf:L894 [= MESH] */
            var mGate = (melodyGate8 & 255);
            var gaps = ((mGate ^ (-1)) & 255);
            var resp = 1;
            if ((((mGate & 8) !== 0) || ((gaps & 8) !== 0))) {
              resp = (resp | ((basePocket8 & 8) || 8));
            }
            if (((mGate & 16) !== 0)) {
              resp = (resp | 16);
            }
            if (((gaps & 32) !== 0)) {
              resp = (resp | 32);
            }
            if (((gaps & 128) !== 0)) {
              resp = (resp | 128);
            }
            if ((((gaps & 2) !== 0) && (popcount8(resp) < 4))) {
              resp = (resp | 2);
            }
            if ((popcount8(resp) < 3)) {
              resp = (resp | ((basePocket8 & 255) | 9));
            }
            return (resp & 255);
          }
          function runWritersRoomTournament(optsIn) {
            /* @dqf:L920 [= MESH] */
            var o = (optsIn || {});
            var cfg = decodeWx12(((o.writersRoomCode12 !== undefined) ? o.writersRoomCode12 : encodeWx12({ "writingMode": o.writingMode, "poolSizeIdx": o.poolSizeIdx, "activeTakeIdx": o.activeTakeIdx, "contrastStrictness": o.contrastStrictness, "melodyContourBias": o.melodyContourBias, "lockMask2": o.lockMask2 })));
            var baseRiff = sanitizeCandidatePair((((o.baseRiffSeed && o.baseRiffSeed[0]) !== undefined) ? o.baseRiffSeed[0] : 7), (((o.baseRiffSeed && o.baseRiffSeed[1]) !== undefined) ? o.baseRiffSeed[1] : 5));
            var basePocket8 = (((o.pocketMask8 === undefined) ? 181 : cleanZero(Math.trunc(o.pocketMask8))) & 255);
            if ((cfg.writingMode === 0)) {
              var pellOff = z2Port.ops.mul(baseRiff, [1, 1]);
              return { "active": false, "code": cfg.code, "wx1Hex": packPatchHex(cfg.code), "modeName": cfg.modeName, "takes": [{ "takeIdx": 0, "takeLabel": "Take A", "seed": baseRiff, "scoreBps": 0, "gateMask8": basePocket8, "gateMask16": basePocket8 }], "activeTakeIdx": 0, "chorusSeed": baseRiff, "verseSeed": baseRiff, "prechorusSeed": baseRiff, "bridgeSeed": sanitizeCandidatePair(pellOff[0], pellOff[1]), "pocketMask8": basePocket8, "melodyProgCode16": (-1), "melodyProgIndices4": null, "verseProgCode16": (-1), "verseProgIndices4": null, "melodyProgSummary": "", "summary": "Writers' Room Off (Direct Seed)" };
            }
            var code29 = cleanZero(Math.trunc((o.genreCode29 || 271092897)));
            var genreCfg = ((code29 > 0) ? genrePort.ops.decodeCartridge29(code29) : { "scaleMask18": 36001, "voicingMode": 1 });
            var barLen = Math.max(4, cleanZero(Math.trunc((o.barLen || 8))));
            var grav16 = cleanZero(Math.trunc((o.gravityCode16 || 0)));
            var rawSeedU32 = ((o.seedU32 === undefined) ? 2654435769 : ((cleanZero(Math.trunc(o.seedU32))) >>> 0));
            var mutSaltU32 = ((o.mutationSaltU32 === undefined) ? 0 : ((cleanZero(Math.trunc(o.mutationSaltU32))) >>> 0));
            var seedU32 = ((((rawSeedU32 ^ mutSaltU32)) >>> 0) || 2654435769);
            var hookBonusBps = cleanZero(Math.trunc((o.hookBonusBps || 0)));
            var pocketBonusBps = cleanZero(Math.trunc((o.pocketBonusBps || 0)));
            var contrastBonusExtra = cleanZero(Math.trunc((o.contrastBonusBps || 0)));
            var isMelodyFirst = (cfg.writingMode === 3);
            var isChorusFirst = ((cfg.writingMode === 2) || (cfg.writingMode === 3));
            var activeHookArch = selectHookArchetype(cfg.melodyContourBias, barLen, seedU32);
            var pool = buildCandidatePool(seedU32, cfg.poolSize, baseRiff);
            var chorusRanked = [];
            for (var i = 0; i < pool.length; i++) {
              var evC = evaluateCandidateForSection(pool[i], { "genreCode29": code29, "barLen": barLen, "pocketMask8": basePocket8, "gravityCode16": grav16, "melodyContourBias": cfg.melodyContourBias, "hookArchetype": activeHookArch, "hookBonusBps": hookBonusBps, "pocketBonusBps": pocketBonusBps, "secRole": "chorus", "melodyFirst": isMelodyFirst });
              chorusRanked.push(evC);
            }
            for (var cri = 1; cri < chorusRanked.length; cri++) {
              var curCr = chorusRanked[cri];
              var crj = (cri - 1);
              var _wbCap_3 = 1048576, _wbCnt_3 = 0;
              while (((crj >= 0) && ((chorusRanked[crj].totalBps < curCr.totalBps) || ((chorusRanked[crj].totalBps === curCr.totalBps) && (Math.abs(chorusRanked[crj].seed[0]) > Math.abs(curCr.seed[0])))))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.writers_room: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                chorusRanked[(crj + 1)] = chorusRanked[crj];
                crj -= 1;
              }
              chorusRanked[(crj + 1)] = curCr;
            }
            var takes = [];
            var maxTakes = Math.min(4, chorusRanked.length);
            for (var t = 0; t < maxTakes; t++) {
              takes.push({ "takeIdx": t, "takeLabel": TAKE_LABELS_4[t], "seed": [chorusRanked[t].seed[0], chorusRanked[t].seed[1]], "scoreBps": chorusRanked[t].totalBps, "melodyHookBps": chorusRanked[t].melodyHookBps, "pocketLockBps": chorusRanked[t].pocketLockBps, "gateMask8": chorusRanked[t].gateMask8, "anchors4": chorusRanked[t].anchors4 });
            }
            var selTakeIdx = Math.min((takes.length - 1), cfg.activeTakeIdx);
            var winningChorusObj = takes[selTakeIdx];
            var chorusSeed = [winningChorusObj.seed[0], winningChorusObj.seed[1]];
            var chorusGate8 = winningChorusObj.gateMask8;
            var chorusAnchors4 = winningChorusObj.anchors4;
            if (((cfg.lockChorus && Array.isArray(o.lockedChorusSeed)) && (o.lockedChorusSeed.length >= 2))) {
              chorusSeed = sanitizeCandidatePair(o.lockedChorusSeed[0], o.lockedChorusSeed[1]);
              var lockedEval = evaluateCandidateForSection(chorusSeed, { "genreCode29": code29, "barLen": barLen, "pocketMask8": basePocket8, "gravityCode16": grav16, "melodyContourBias": cfg.melodyContourBias, "secRole": "chorus", "melodyFirst": isMelodyFirst });
              chorusGate8 = lockedEval.gateMask8;
              chorusAnchors4 = lockedEval.anchors4;
            }
            var versePool = pool.slice();
            var dnaSeedKey = "";
            if (isChorusFirst) {
              var l02Step1 = l02Port.stepFwd(chorusSeed).next;
              var dnaPair = sanitizeCandidatePair(l02Step1[0], l02Step1[1]);
              if (((dnaPair[0] === chorusSeed[0]) && (dnaPair[1] === chorusSeed[1]))) {
                dnaPair = sanitizeCandidatePair(z2Port.ops.conj(chorusSeed)[0], z2Port.ops.conj(chorusSeed)[1]);
              }
              dnaSeedKey = ((dnaPair[0] + ",") + dnaPair[1]);
              versePool.unshift(dnaPair);
            }
            var bestVerseSeed = sanitizeCandidatePair(z2Port.ops.conj(chorusSeed)[0], z2Port.ops.conj(chorusSeed)[1]);
            var bestVerseScore = (-999999);
            var bestVerseContrast = 0;
            for (var vi = 0; vi < versePool.length; vi++) {
              var vc = versePool[vi];
              if ((((vc[0] === chorusSeed[0]) && (vc[1] === chorusSeed[1])) && (versePool.length > 1))) {
                continue;
              }
              var evV = evaluateCandidateForSection(vc, { "genreCode29": code29, "barLen": barLen, "pocketMask8": basePocket8, "gravityCode16": grav16, "melodyContourBias": cfg.melodyContourBias, "secRole": "verse", "melodyFirst": false });
              var hd = popcount8(((evV.gateMask8 ^ chorusGate8) & 255));
              var contrastBonus = (((hd >= cfg.minContrastBits) ? (hd * 260) : ((-900) * (cfg.minContrastBits - hd))) + ((hd >= 2) ? contrastBonusExtra : 0));
              var dnaBonus = ((isChorusFirst && (((vc[0] + ",") + vc[1]) === dnaSeedKey)) ? 620 : 0);
              var vTotal = ((evV.totalBps + contrastBonus) + dnaBonus);
              if ((vTotal > bestVerseScore)) {
                bestVerseScore = vTotal;
                bestVerseSeed = [vc[0], vc[1]];
                bestVerseContrast = hd;
              }
            }
            if (((cfg.lockVerse && Array.isArray(o.lockedVerseSeed)) && (o.lockedVerseSeed.length >= 2))) {
              bestVerseSeed = sanitizeCandidatePair(o.lockedVerseSeed[0], o.lockedVerseSeed[1]);
            }
            var bestPreSeed = bestVerseSeed;
            var bestPreScore = (-999999);
            for (var pi = 0; pi < pool.length; pi++) {
              var pc = pool[pi];
              if ((((pc[0] === chorusSeed[0]) && (pc[1] === chorusSeed[1])) || ((pc[0] === bestVerseSeed[0]) && (pc[1] === bestVerseSeed[1])))) {
                continue;
              }
              var evP = evaluateCandidateForSection(pc, { "genreCode29": code29, "barLen": barLen, "pocketMask8": basePocket8, "gravityCode16": grav16, "melodyContourBias": cfg.melodyContourBias, "secRole": "prechorus", "melodyFirst": isMelodyFirst });
              if ((evP.totalBps > bestPreScore)) {
                bestPreScore = evP.totalBps;
                bestPreSeed = [pc[0], pc[1]];
              }
            }
            var rawBridge = z2Port.ops.mul(chorusSeed, [1, 1]);
            var bridgeSeed = sanitizeCandidatePair(rawBridge[0], rawBridge[1]);
            var melodyHarmony = null;
            var outPocket8 = basePocket8;
            if (isMelodyFirst) {
              melodyHarmony = harmonizeMelodyToRoman4(chorusAnchors4, genreCfg.scaleMask18, (seedU32 ^ (selTakeIdx * 2654435769)));
              outPocket8 = buildCallResponsePocket8(chorusGate8, basePocket8);
            }
            var summaryTxt = ((((((((((((((((((cfg.takeLabel + "/") + pool.length) + " \u2022 Hook (") + chorusSeed[0]) + ",") + chorusSeed[1]) + ") ") + winningChorusObj.scoreBps) + " bps [") + activeHookArch.label) + "]") + " \u2022 Verse (") + bestVerseSeed[0]) + ",") + bestVerseSeed[1]) + ") HD=") + bestVerseContrast) + (melodyHarmony ? ((" \u2022 Chords [" + melodyHarmony.chorusSummary) + "]") : ""));
            return { "active": true, "code": cfg.code, "wx1Hex": packPatchHex(cfg.code), "modeName": cfg.modeName, "modeLabel": cfg.modeLabel, "hookArchetypeId": activeHookArch.id, "hookArchetypeLabel": activeHookArch.label, "poolSize": pool.length, "activeTakeIdx": selTakeIdx, "takeLabel": TAKE_LABELS_4[selTakeIdx], "takes": takes, "chorusSeed": chorusSeed, "verseSeed": bestVerseSeed, "prechorusSeed": bestPreSeed, "bridgeSeed": bridgeSeed, "contrastBits": bestVerseContrast, "pocketMask8": outPocket8, "melodyProgCode16": (melodyHarmony ? melodyHarmony.chorusProgCode16 : (-1)), "melodyProgIndices4": (melodyHarmony ? melodyHarmony.chorusIndices4 : null), "melodyProgSummary": (melodyHarmony ? melodyHarmony.chorusSummary : ""), "verseProgCode16": (melodyHarmony ? melodyHarmony.verseProgCode16 : (-1)), "verseProgIndices4": (melodyHarmony ? melodyHarmony.verseIndices4 : null), "verseProgSummary": (melodyHarmony ? melodyHarmony.verseSummary : ""), "summary": summaryTxt };
          }
          function verifyCompiledBrick() {
            var dChamber_s56Chamber = chamber_s56Chamber.stepBusFwd([54794172, 54794178, 54794158]);
            var bChamber_s56Chamber = chamber_s56Chamber.stepBusRev(dChamber_s56Chamber);
            if (!DQF.deepEq(bChamber_s56Chamber, [54794172, 54794178, 54794158])) return false;
            var threwFuse_s56Chamber = false;
            try { chamber_s56Chamber.stepBusFwd([4294967295, 54794158, 54794158]); } catch (ef) { threwFuse_s56Chamber = ef instanceof RangeError; }
            if (!threwFuse_s56Chamber || chamber_s56Chamber.inspectBus().tripped !== 1) return false;
            for (var c = WX_BASE; c < (WX_BASE + WX_SPAN); c++) {
              var dec = decodeWx12(c);
              if (!((!((dec.code !== c) || (encodeWx12(dec) !== c))))) return false;
            }
            var sampleCode = encodeWx12(WRITERS_PRESETS_6[0].spec);
            var hex0 = packPatchHex(sampleCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = (parseInt(hex0.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var fl = Uint8Array.from(raw4);
              fl[(((bit) >>> 0) >>> (3))] = (fl[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var flHex = (((("WX1" + toHexByte(fl[0])) + toHexByte(fl[1])) + toHexByte(fl[2])) + toHexByte(fl[3]));
              var healed = unpackAndHealPatchHex(flHex);
              if (!((!((healed.alreadyValid || (healed.code !== sampleCode)) || (healed.hex !== hex0))))) return false;
            }
            var gCode = genrePort.ops.encodeCartridge29(genrePort.ops.GENRE_LIBRARY_9[0]);
            var trnA = runWritersRoomTournament({ "seedU32": 2654435769, "writersRoomCode12": sampleCode, "genreCode29": gCode, "barLen": 8, "baseRiffSeed": [7, 5], "pocketMask8": 181 });
            if (!((!((((!trnA.active) || (trnA.takes.length < 3)) || (trnA.melodyProgCode16 < 0)) || (trnA.verseProgCode16 < 0))))) return false;
            if (!((!((trnA.chorusSeed[0] === trnA.verseSeed[0]) && (trnA.chorusSeed[1] === trnA.verseSeed[1]))))) return false;
            var codeTakeB = encodeWx12({ "writingMode": 3, "poolSizeIdx": 2, "activeTakeIdx": 1, "contrastStrictness": 2, "melodyContourBias": 0, "lockMask2": 0 });
            var trnB = runWritersRoomTournament({ "seedU32": 2654435769, "writersRoomCode12": codeTakeB, "genreCode29": gCode, "barLen": 8, "baseRiffSeed": [7, 5], "pocketMask8": 181 });
            if (!((!((trnB.chorusSeed[0] !== trnA.takes[1].seed[0]) || (trnB.chorusSeed[1] !== trnA.takes[1].seed[1]))))) return false;
            var sNext = prngPort.stepFwd(2654435769);
            var codeLockHook = encodeWx12({ "writingMode": 3, "poolSizeIdx": 2, "activeTakeIdx": 0, "contrastStrictness": 2, "melodyContourBias": 0, "lockMask2": 1 });
            var trnLocked = runWritersRoomTournament({ "seedU32": sNext, "writersRoomCode12": codeLockHook, "genreCode29": gCode, "barLen": 8, "lockedChorusSeed": trnA.chorusSeed });
            if (!(Boolean((((((HARVESTED_HOOK_ARCHETYPES_12.length === 12) && Boolean(trnA.hookArchetypeId)) && (trnLocked.chorusSeed[0] === trnA.chorusSeed[0])) && (trnLocked.chorusSeed[1] === trnA.chorusSeed[1])) && (CEIL_SQ53 === 94906265))))) return false;
            var trnOff = runWritersRoomTournament({ "writingMode": 0, "baseRiffSeed": [7, 5] });
            if (!(((trnOff.bridgeSeed[0] === 17) && (trnOff.bridgeSeed[1] === 12)))) return false;
            var trn128 = runWritersRoomTournament({ "seedU32": 2654435769, "writersRoomCode12": sampleCode, "genreCode29": gCode, "barLen": 12, "baseRiffSeed": [7, 5], "pocketMask8": 181 });
            if (!((trn128.active && (trn128.takes.length >= 3)))) return false;
            if (!(((encodeWx12(null) === 37011) && (WX_CRC_XOR === 39449)))) return false;
            var isoSibs = expandIsoLradSiblings([3, 2], 1);
            if (!((((((isoSibs.length === 3) && (isoSibs[0][0] === 36)) && (isoSibs[1][0] === 37)) && (isoSibs[2][0] === 38)) && (isoSibs[0][1] === 26)))) return false;
            for (var isi = 0; isi < 3; isi++) {
              var unw = unwindIsoLradSibling(isoSibs[isi]);
              if (!((((unw.pair[0] === 3) && (unw.pair[1] === 2)) && (unw.trit === (isi - 1))))) return false;
            }
            var mixoHarm = harmonizeMelodyToRoman4([[1, 1], [4, 3], [3, 2], [16, 9]], 10313, 2654435769);
            for (var mhi = 0; mhi < 4; mhi++) {
              if (!(((mixoHarm.chorusIndices4[mhi] !== 6) && (mixoHarm.chorusIndices4[mhi] !== 13)))) return false;
              if (!(((mixoHarm.verseIndices4[mhi] !== 6) && (mixoHarm.verseIndices4[mhi] !== 13)))) return false;
            }
            var badWxRange = false;
            try {
              encodeWx12(40960);
            } catch (ew1) {
              badWxRange = (ew1 instanceof RangeError);
            }
            if (!(badWxRange)) return false;
            var badWxForeign = false;
            try {
              encodeWx12({ "unknownDial": 1 });
            } catch (ew2) {
              badWxForeign = (ew2 instanceof TypeError);
            }
            if (!(badWxForeign)) return false;
            return true;
          }
          var _opsObj = {
            stepBusFwd: pubStepBusFwd_s56Chamber,
            stepBusRev: pubStepBusRev_s56Chamber,
            stepBlockFwd: pubStepBlockFwd_s56Chamber,
            stepBlockRev: pubStepBlockRev_s56Chamber,
            inspectBus: pubInspectBus_s56Chamber,
            WX_BASE: WX_BASE,
            WX_SPAN: WX_SPAN,
            WRITERS_PRESETS_6: WRITERS_PRESETS_6,
            HARVESTED_HOOK_ARCHETYPES_12: HARVESTED_HOOK_ARCHETYPES_12,
            encodeWx12: encodeWx12,
            decodeWx12: decodeWx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            expandIsoLradSiblings: expandIsoLradSiblings,
            unwindIsoLradSibling: unwindIsoLradSibling,
            getPresetById: getPresetById,
            harmonizeMelodyToRoman4: harmonizeMelodyToRoman4,
            buildCallResponsePocket8: buildCallResponsePocket8,
            runWritersRoomTournament: runWritersRoomTournament
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeWx12,
            decode: decodeWx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_writers_room);
    })();

    return DQF;
  }

  install_music_writers_room._dqfInstallId = "install_music_writers_room";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_writers_room);
  }
  if (root && root.DQF) {
    root.DQF.install_music_writers_room = install_music_writers_room;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_writers_room: install_music_writers_room };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
