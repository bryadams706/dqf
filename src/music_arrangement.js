/* @dqf-generated-from src/dqf/music_arrangement.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_arrangement.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_arrangement.cart.dqf
 * Bricks (1): dqf.guitar_arranger
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_arrangement(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0081112:F465:069:52057";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var truncDivV3 = _v3.truncDivV3;
    var isSafeIntV3 = _v3.isSafeIntV3;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.guitar_arranger",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape", "dqf.music_core"],
        legacyAlias: "guitarArranger",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit AX1 Guitar Arranger & 8-Mode Fill Cartridge (20480..24575): polyphonic let-ring verse arpeggios, 8-bar A-A'-A-B guitarist phrase arc with ascending low-to-high string-chug risers, and 8 zero-float DQF drum/guitar transitions.",
          in: "12-bit AX1 spec {verseArpMode, phraseArc8Mode, fillEngineMode, chugBuildLevel, flareStyle} or chord/bar schedule",
          out: "Polyphonic let-ring string schedules (.wav/.mid aligned), 8-bar riff/chug risers, and int24 pick-scrape / feedback-bloom transition buffers",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S23", "S38"],
          title: "12-Bit Polyphonic Let-Ring Arranger & 8-Mode Fill Engine (AX1)",
          l1: "Replaces static block chords with picked let-ring strings across {{conn_tap}} while enforcing {{preload_4142}} headroom.",
          eq: "code12 = 20480 | arp | (arc << 3) | (fill << 5) | (chug << 8) | (flare << 10)",
          l3: "Applies an 8-bar A-A'-A-B phrase arc with Bar-2/6 flares, Bar-4 walkups, and Bar-8 string-chug risers sealed via {{ecc_chiral16}}.",
          patch: {"prefix": "AX1", "base": 20480, "span": 4096, "fields": [["verseArpMode", 3], ["phraseArc8Mode", 2], ["fillEngineMode", 3], ["chugBuildLevel", 2], ["flareStyle", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)", "CLASS-01: split multi-factor Q10 scaling into staged >> 10 shifts (zero >> 20 Int32 wraps)", "CLASS-02: use Q20 (1048576) envelope state on feedback bloom tails > 250 ms", "CLASS-12: filter open pedal-drone strings and sus2/sus4 flares against 150..1350 cent-tenth rubs", "Click-free onset/tail: pcmL[0] === 0 && pcmR[0] === 0 and 0 < peak <= 8388607"]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "AX1 Guitar Arranger & Fill Shaper", "patchPrefix": "AX1", "controls": [{"key": "verseArpMode", "label": "Verse Picking", "kind": "select", "offset": 0, "def": 0, "options": [[0, "Auto by Genre"], [1, "Grunge Cross-Pick"], [2, "Pedal-Drone 1:1/3:2"], [3, "Pell 4-String Roll"], [4, "Palm-Damped 8ths"], [5, "Travis Inside-Out"], [6, "Aksak 3+3+2"], [7, "Block Sustain"]]}, {"key": "phraseArc8Mode", "label": "Phrase Arc", "kind": "select", "offset": 1, "def": 0, "options": [[0, "8-Bar Guitarist Arc"], [1, "4-Bar Anthem Arc"], [2, "8-Bar Double-Build"], [3, "Classic 3+1 Loop"]]}, {"key": "fillEngineMode", "label": "Transition Fill", "kind": "select", "offset": 2, "def": 4, "options": [[0, "Stop-Time Vacuum"], [1, "Reverse B20 Swell"], [2, "Ammann 3:2 Stabs"], [3, "L01 Accelerando"], [4, "8th Snare + Chug"], [5, "Karplus Pick-Scrape"], [6, "Linear Triplet"], [7, "Feedback Bloom"]]}, {"key": "chugBuildLevel", "label": "Bar-8 Chug Riser", "kind": "range", "offset": 3, "min": 0, "max": 3, "def": 2}]},
        datum: function () { return {"verseArpMode": 0, "phraseArc8Mode": 0, "fillEngineMode": 4, "chugBuildLevel": 2, "flareStyle": 0}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var l02Port = ports["dqf.l02_tape"];
          var corePort = ports["dqf.music_core"];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var CEIL_SQ53 = 94906265;
          var PELL_SQ2_NUM = 19601;
          var PELL_SQ2_DEN = 13860;
          var HELIX_SIN_Q64 = [0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024];
          var VERSE_ARP_NAMES_8 = ["Auto by Genre (Let-Ring Guitar Pick)", "Grunge / Alt Cross-Pick [0-1-2-3-1-3-2-1]", "Open Pedal-Drone Shimmer (Home 1:1 & 3:2)", "Pell Rising 4-String Roll + Breathing Hold", "Palm-Damped Pop-Rock 8th Pick", "Unplugged Travis Inside-Out [0-2-1-3-0-2-1-2]", "Aksak 3+3+2 Baritone Cross-Accent", "Block Sustain Pad (1-Chord Hold)"];
          var PHRASE_ARC_NAMES_4 = ["8-Bar Guitarist Arc (1,3,5,7 Basic | 2,6 Flare | 4 Tie | 8 High-Chug Riser)", "4-Bar Anthem Arc (1,3 Basic | 2 Flare | 4 High-Chug Riser)", "8-Bar Progressive Double-Build (2,6 Flare + 2-Bar Chug Climb)", "Classic 3+1 Riff Loop (Minimal Flare)"];
          var FILL_MODE_NAMES_8 = ["0 - Stop-Time Vacuum (4142 bps) + 135-Deg L-C-R Toms", "1 - Psi_d Reverse B20 Swell + Chiral Wedge", "2 - AMMANN_239 3:2 Metric Shear Unison Stabs", "3 - L01 Geometric Accelerando + Neck Slide", "4 - 8th Snare + Floor-Tom + Climbing String-Chug Build", "5 - Karplus Bridge Pick-Scrape + Stereo Flam Choke", "6 - Linear Grohl/Bonham Triplet Crossover (H-H-F)", "7 - Cabinet-Feedback Harmonic Bloom (H2/H3 Swell)"];
          var ARRANGER_PRESETS_6 = {"seattle_verse_let_ring": {"id": "seattle_verse_let_ring", "label": "Seattle Quiet/Loud (Cross-Pick Verse + 8-Bar High-Chug Riser)", "verseArpMode": 1, "phraseArc8Mode": 0, "fillEngineMode": 4, "chugBuildLevel": 2, "flareStyle": 0}, "siamese_drone_shimmer": {"id": "siamese_drone_shimmer", "label": "Siamese Drone Shimmer (Open 1:1/3:2 Arp + Feedback Bloom)", "verseArpMode": 2, "phraseArc8Mode": 0, "fillEngineMode": 7, "chugBuildLevel": 3, "flareStyle": 1}, "unplugged_pell_travis": {"id": "unplugged_pell_travis", "label": "Unplugged Acoustic Fingerpick (Travis Arp + Linear Triplets)", "verseArpMode": 5, "phraseArc8Mode": 0, "fillEngineMode": 6, "chugBuildLevel": 1, "flareStyle": 1}, "arena_scrape_anthem": {"id": "arena_scrape_anthem", "label": "Arena Punk/Rock Launch (Palm 8th Arp + Pick-Scrape Choke)", "verseArpMode": 4, "phraseArc8Mode": 1, "fillEngineMode": 5, "chugBuildLevel": 3, "flareStyle": 2}, "baritone_aksak_prog": {"id": "baritone_aksak_prog", "label": "Baritone 3+3+2 Odd-Pocket (Aksak Let-Ring + 3:2 Shear)", "verseArpMode": 6, "phraseArc8Mode": 2, "fillEngineMode": 2, "chugBuildLevel": 2, "flareStyle": 3}, "classic_block_pad": {"id": "classic_block_pad", "label": "Classic Block Sustain (1-Chord Pad + Stop-Time Toms)", "verseArpMode": 7, "phraseArc8Mode": 3, "fillEngineMode": 0, "chugBuildLevel": 0, "flareStyle": 0}};
          function sin256(step) {
            /* @dqf:L205 [= MESH] */
            var idx = (((cleanZero(Math.trunc(step)) % 256) + 256) & 255);
            var q = (((idx) >>> 0) >>> (6));
            var r = (idx & 63);
            if ((q === 0)) {
              return HELIX_SIN_Q64[r];
            }
            if ((q === 1)) {
              return HELIX_SIN_Q64[(64 - r)];
            }
            if ((q === 2)) {
              return (-HELIX_SIN_Q64[r]);
            }
            return (-HELIX_SIN_Q64[(64 - r)]);
          }
          function sin16384(phase14) {
            /* @dqf:L222 [= MESH] */
            var p = (phase14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var s0 = sin256(idx);
            var s1 = sin256((idx + 1));
            return (s0 + cleanZero(Math.trunc((((s1 - s0) * frac)) / 64)));
          }
          function gcdInt(aIn, bIn) {
            /* @dqf:L232 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc(aIn)));
            var b = Math.abs(cleanZero(Math.trunc(bIn)));
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return (a || 1);
          }
          function foldOctaveRatio(numIn, denIn) {
            /* @dqf:L244 [= MESH] */
            var num = Math.abs(cleanZero(Math.trunc(numIn)));
            var den = Math.abs(cleanZero(Math.trunc(denIn)));
            if (((num === 0) || (den === 0))) {
              return [0, 1];
            }
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while ((num < den)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              num = (num * 2);
            }
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while ((num >= (2 * den))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              den = (den * 2);
            }
            var g = gcdInt(num, den);
            return [truncDivV3(num, g), truncDivV3(den, g)];
          }
          function centsTenthsFromRatio(numIn, denIn) {
            /* @dqf:L261 [= MESH] */
            var f = foldOctaveRatio(numIn, denIn);
            if (((f[0] === 0) || (f[0] === f[1]))) {
              return 0;
            }
            var x = truncDivV3((f[0] * 65536), f[1]);
            var bits = 0;
            for (var k = 0; k < 14; k++) {
              x = cleanZero(Math.trunc(((x * x)) / 65536));
              bits = (((bits) | 0) << (1));
              if ((x >= 131072)) {
                x = (((x) | 0) >> (1));
                bits = (bits | 1);
              }
            }
            return cleanZero(Math.trunc((((bits * 12000) + 8192)) / 16384));
          }
          function circCentsTenthsBetweenFreqs(fAIn, fBIn) {
            /* @dqf:L280 [= MESH] */
            var fA = Math.max(10, cleanZero(Math.trunc((fAIn || 10))));
            var fB = Math.max(10, cleanZero(Math.trunc((fBIn || 10))));
            var ct = centsTenthsFromRatio(fA, fB);
            var d = (Math.abs(ct) % 12000);
            return ((d > 6000) ? (12000 - d) : d);
          }
          function hasHarshSemitoneRub(candTenths, refTenthsArr) {
            /* @dqf:L289 [= MESH] */
            if ((!Array.isArray(refTenthsArr))) {
              return false;
            }
            for (var i = 0; i < refTenthsArr.length; i++) {
              var rF = refTenthsArr[i];
              if (((!rF) || (rF <= 0))) {
                continue;
              }
              var dist = circCentsTenthsBetweenFreqs(candTenths, rF);
              if (((dist >= 150) && (dist <= 1400))) {
                return true;
              }
            }
            return false;
          }
          function floorDivPow2(val, divPow2) {
            /* @dqf:L307 [= MESH] */
            var q = truncDivV3(val, divPow2);
            return (((val < 0) && ((val % divPow2) !== 0)) ? (q - 1) : q);
          }
          function stepDcBlockQ18(xIn, accQ18) {
            /* @dqf:L313 [= MESH] */
            return corePort.ops.stepDcBlockQ18(xIn, accQ18);
          }
          function crc16Ax1(word16) {
            /* @dqf:L318 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 42273) & 65535);
          }
          function toHex8Upper(u32) {
            /* @dqf:L332 [= MESH] */
            var h = ((u32) >>> 0).toString(16).toUpperCase();
            var _wbCap_4 = 1048576, _wbCnt_4 = 0;
            while ((h.length < 8)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              h = ("0" + h);
            }
            return h;
          }
          function isHex8UpperAx(s) {
            /* @dqf:L341 [= MESH] */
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
          function sortAscIntsAx(arr) {
            /* @dqf:L355 [= MESH] */
            for (var i = 1; i < arr.length; i++) {
              var cur = arr[i];
              var j = (i - 1);
              var _wbCap_5 = 1048576, _wbCnt_5 = 0;
              while (((j >= 0) && (arr[j] > cur))) {
                if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                arr[(j + 1)] = arr[j];
                j -= 1;
              }
              arr[(j + 1)] = cur;
            }
            return arr;
          }
          function decodeAx12OrHex(codeOrHex) {
            /* @dqf:L369 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeAx12(codeOrHex);
          }
          function encodeAx12(specIn) {
            /* @dqf:L377 [= MESH] */
            var s = (specIn || {});
            var arp = Math.max(0, Math.min(7, cleanZero(Math.trunc(((s.verseArpMode === undefined) ? 0 : s.verseArpMode)))));
            var arc = Math.max(0, Math.min(3, cleanZero(Math.trunc(((s.phraseArc8Mode === undefined) ? 0 : s.phraseArc8Mode)))));
            var fil = Math.max(0, Math.min(7, cleanZero(Math.trunc(((s.fillEngineMode === undefined) ? 4 : s.fillEngineMode)))));
            var chg = Math.max(0, Math.min(3, cleanZero(Math.trunc(((s.chugBuildLevel === undefined) ? 2 : s.chugBuildLevel)))));
            var flr = Math.max(0, Math.min(3, cleanZero(Math.trunc(((s.flareStyle === undefined) ? 0 : s.flareStyle)))));
            var bits12 = ((((arp | (((arc) | 0) << (3))) | (((fil) | 0) << (5))) | (((chg) | 0) << (8))) | (((flr) | 0) << (10)));
            return (20480 | (bits12 & 4095));
          }
          function decodeAx12(codeIn) {
            /* @dqf:L389 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("dqf.guitar_arranger.decode: expected 12-bit AX1 word in [20480..24575], got " + String(codeIn)));
            }
            var w = cleanZero(Math.trunc(codeIn));
            if (((w < 20480) || (w >= 24576))) {
              throw new RangeError(("dqf.guitar_arranger.decode: expected 12-bit AX1 word in [20480..24575], got " + String(codeIn)));
            }
            var bits = (w & 4095);
            var arp = (bits & 7);
            var arc = ((((bits) >>> 0) >>> (3)) & 3);
            var fil = ((((bits) >>> 0) >>> (5)) & 7);
            var chg = ((((bits) >>> 0) >>> (8)) & 3);
            var flr = ((((bits) >>> 0) >>> (10)) & 3);
            return { "code": w, "verseArpMode": arp, "verseArpName": VERSE_ARP_NAMES_8[arp], "phraseArc8Mode": arc, "phraseArcName": PHRASE_ARC_NAMES_4[arc], "fillEngineMode": fil, "fillEngineName": FILL_MODE_NAMES_8[fil], "chugBuildLevel": chg, "flareStyle": flr };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L407 [= MESH] */
            var code16 = (((typeof (codeOrSpec)) === "number") ? cleanZero(Math.trunc(codeOrSpec)) : encodeAx12(codeOrSpec));
            decodeAx12(code16);
            var tag = crc16Ax1(code16);
            var u32 = (((((((code16 & 65535)) | 0) << (16)) | (tag & 65535))) >>> 0);
            return ("AX1" + toHex8Upper(u32));
          }
          function unpackAndHealPatchHex(rawHex) {
            /* @dqf:L416 [= MESH] */
            var clean = String((rawHex || "")).trim().toUpperCase();
            if ((clean.slice(0, 2) === "0X")) {
              clean = clean.slice(2);
            }
            if ((clean.indexOf("AX1") === 0)) {
              clean = clean.slice(3);
            }
            if ((!isHex8UpperAx(clean))) {
              throw new Error("AX1 patch expected AX1 + 8 hex digits");
            }
            var u32 = ((parseInt(clean, 16)) >>> 0);
            var w0 = ((((u32) >>> 0) >>> (16)) & 65535);
            var t0 = (u32 & 65535);
            if ((((w0 >= 20480) && (w0 < 24576)) && (crc16Ax1(w0) === t0))) {
              var d0 = decodeAx12(w0);
              return { "ok": true, "valid": 1, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": w0, "spec": d0, "decoded": d0, "hex": ("AX1" + toHex8Upper(u32)) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var mask = (((((1) | 0) << ((31 - bit)))) >>> 0);
              var cand = (((u32 ^ mask)) >>> 0);
              var cw = ((((cand) >>> 0) >>> (16)) & 65535);
              var ct = (cand & 65535);
              if ((((cw >= 20480) && (cw < 24576)) && (crc16Ax1(cw) === ct))) {
                var dc = decodeAx12(cw);
                return { "ok": true, "valid": 1, "healed": true, "healedBit": bit, "flippedBit": bit, "code": cw, "spec": dc, "decoded": dc, "hex": ("AX1" + toHex8Upper(cand)) };
              }
            }
            throw new Error("Unrecoverable multi-bit corruption in AX1 patch hex");
          }
          function resolveEffectiveVerseArpMode(arpSettingIn, genreIdIn, usePedalDrone, timeSigIn, optSeedU32) {
            /* @dqf:L448 [= MESH] */
            var m = cleanZero(Math.trunc((Number(arpSettingIn) || 0)));
            if (((m >= 1) && (m <= 7))) {
              return m;
            }
            var gid = String((genreIdIn || "grunge_seattle"));
            var ts = String((timeSigIn || "4_4"));
            if ((((gid === "synth_outrun") || (gid === "chip_arcade")) || (gid === "classic_l02"))) {
              return 7;
            }
            if (usePedalDrone) {
              return 2;
            }
            if (((((ts === "7_8") || (ts === "5_4")) || (gid === "apc_duplex12")) || (gid === "grunge_odd7"))) {
              return 6;
            }
            var sU32 = ((optSeedU32 === undefined) ? 0 : ((cleanZero(Math.trunc(optSeedU32))) >>> 0));
            if ((sU32 > 0)) {
              var h = prngPort.ops.mixU32((((sU32 ^ 19349663)) >>> 0));
              if ((gid === "punk_skate")) {
                var punkPool = [1, 4, 2, 5];
                return punkPool[(h % punkPool.length)];
              }
              if (((gid === "alt_indie90s") || (gid === "modal_funk_jazz"))) {
                var altPool = [5, 1, 2, 3, 1];
                return altPool[(h % altPool.length)];
              }
              if (((gid === "staind_baritone") || (gid === "grunge_sludge"))) {
                var barPool = [2, 1, 5, 3, 2];
                return barPool[(h % barPool.length)];
              }
              var rockPool = [1, 2, 5, 3, 1, 5];
              return rockPool[(h % rockPool.length)];
            }
            if ((gid === "alt_indie90s")) {
              return 5;
            }
            if ((gid === "punk_skate")) {
              return 4;
            }
            if ((gid === "dqf_orbital_ji")) {
              return 3;
            }
            return 1;
          }
          function buildLetRingArpEvents(optsIn) {
            /* @dqf:L495 [= MESH] */
            var o = (optsIn || {});
            var vl = (o.vlPad || { "bassTenths": 1470, "voiceTenths": [2205, 2940, 3675] });
            var durPulses = Math.max(1, cleanZero(Math.trunc((o.durPulses || 8))));
            var pulseMs = Math.max(40, cleanZero(Math.trunc((o.pulseMs || 240))));
            var padTailMs = Math.max(0, cleanZero(Math.trunc(((o.padTailMs === undefined) ? 70 : o.padTailMs))));
            var tonicTenths = Math.max(320, cleanZero(Math.trunc((o.tonicTenths || 1470))));
            var usePedalDrone = Boolean(o.usePedalDrone);
            var effMode = resolveEffectiveVerseArpMode(o.verseArpMode, o.genreId, usePedalDrone, o.timeSig, o.generatorSeedU32);
            if ((effMode === 7)) {
              return [];
            }
            var vt = ((Array.isArray(vl.voiceTenths) && (vl.voiceTenths.length > 0)) ? vl.voiceTenths : [2205, 2940, 3675]);
            var s0 = Math.max(320, cleanZero(Math.trunc((vl.bassTenths || tonicTenths))));
            var rawPool = [];
            for (var vi = 0; vi < vt.length; vi++) {
              var vCand = cleanZero(Math.trunc((vt[vi] || 0)));
              if ((vCand > 0)) {
                rawPool.push(vCand);
              }
            }
            var fifthFromBass = cleanZero(Math.trunc(((s0 * 3)) / 2));
            if ((!hasHarshSemitoneRub(fifthFromBass, [s0].concat(rawPool)))) {
              rawPool.push(fifthFromBass);
            }
            rawPool.push((s0 * 2));
            var lifted = [];
            for (var li = 0; li < rawPool.length; li++) {
              var fc = rawPool[li];
              var _wbCap_6 = 1048576, _wbCnt_6 = 0;
              while ((fc <= s0)) {
                if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                fc = (fc * 2);
              }
              var _wbCap_7 = 1048576, _wbCnt_7 = 0;
              while ((fc > 13200)) {
                if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                fc = cleanZero(Math.trunc((fc) / 2));
              }
              if ((fc > s0)) {
                lifted.push(fc);
              }
            }
            sortAscIntsAx(lifted);
            var strCands = [s0];
            var si = 0;
            var _wbCap_8 = 1048576, _wbCnt_8 = 0;
            while (((si < lifted.length) && (strCands.length < 4))) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              var sc = lifted[si];
              var topSoFar = strCands[(strCands.length - 1)];
              var _wbCap_9 = 1048576, _wbCnt_9 = 0;
              while (((sc <= (topSoFar + cleanZero(Math.trunc((topSoFar) / 14)))) && ((sc * 2) <= 13200))) {
                if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                sc = (sc * 2);
              }
              if (((sc > (topSoFar + cleanZero(Math.trunc((topSoFar) / 14)))) && (!hasHarshSemitoneRub(sc, strCands)))) {
                strCands.push(sc);
                sortAscIntsAx(strCands);
              }
              si += 1;
            }
            var fillStep = 0;
            var _wbCap_10 = 1048576, _wbCnt_10 = 0;
            while (((strCands.length < 4) && (fillStep < 8))) {
              if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
              var baseTone = strCands[(fillStep % strCands.length)];
              var lastTop = strCands[(strCands.length - 1)];
              var octCand = (baseTone * 2);
              var _wbCap_11 = 1048576, _wbCnt_11 = 0;
              while (((octCand <= (lastTop + cleanZero(Math.trunc((lastTop) / 14)))) && ((octCand * 2) <= 14080))) {
                if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                octCand = (octCand * 2);
              }
              if ((((octCand > lastTop) && (octCand <= 14080)) && (!hasHarshSemitoneRub(octCand, strCands)))) {
                strCands.push(octCand);
              } else {
                var safeOct = (s0 * 2);
                var _wbCap_12 = 1048576, _wbCnt_12 = 0;
                while (((safeOct <= lastTop) && ((safeOct * 2) <= 14080))) {
                  if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
                  safeOct = (safeOct * 2);
                }
                strCands.push(safeOct);
              }
              fillStep += 1;
            }
            var s1 = strCands[1];
            var s2 = strCands[2];
            var s3 = strCands[3];
            var allChordRef = [s0, s1, s2, s3].concat(vt);
            if (((effMode === 2) || usePedalDrone)) {
              var homeFifth = (tonicTenths * 3);
              var homeOct = (tonicTenths * 4);
              var _wbCap_13 = 1048576, _wbCnt_13 = 0;
              while ((homeFifth <= (s1 + cleanZero(Math.trunc((s1) / 14))))) {
                if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                homeFifth = (homeFifth * 2);
              }
              var _wbCap_14 = 1048576, _wbCnt_14 = 0;
              while (((homeFifth > (s3 + 1200)) && (cleanZero(Math.trunc((homeFifth) / 2)) > s1))) {
                if (++_wbCnt_14 > _wbCap_14) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_14); }
                homeFifth = cleanZero(Math.trunc((homeFifth) / 2));
              }
              if ((!hasHarshSemitoneRub(homeFifth, allChordRef))) {
                s2 = homeFifth;
                allChordRef = [s0, s1, s2, s3].concat(vt);
              }
              var _wbCap_15 = 1048576, _wbCnt_15 = 0;
              while ((homeOct <= (s2 + cleanZero(Math.trunc((s2) / 14))))) {
                if (++_wbCnt_15 > _wbCap_15) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_15); }
                homeOct = (homeOct * 2);
              }
              var _wbCap_16 = 1048576, _wbCnt_16 = 0;
              while (((homeOct > 13200) && (cleanZero(Math.trunc((homeOct) / 2)) > s2))) {
                if (++_wbCnt_16 > _wbCap_16) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_16); }
                homeOct = cleanZero(Math.trunc((homeOct) / 2));
              }
              if ((!hasHarshSemitoneRub(homeOct, [s0, s1, s2].concat(vt)))) {
                s3 = homeOct;
                allChordRef = [s0, s1, s2, s3].concat(vt);
              }
            }
            var strings4 = [s0, s1, s2, s3];
            var barIn8 = (Math.max(0, cleanZero(Math.trunc((o.barIn8 || 0)))) & 7);
            if ((((barIn8 === 1) || (barIn8 === 5)) && (effMode !== 4))) {
              var add9Cand = cleanZero(Math.trunc(((s0 * 9)) / 4));
              var _wbCap_17 = 1048576, _wbCnt_17 = 0;
              while ((add9Cand <= (s2 + cleanZero(Math.trunc((s2) / 14))))) {
                if (++_wbCnt_17 > _wbCap_17) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_17); }
                add9Cand = (add9Cand * 2);
              }
              var _wbCap_18 = 1048576, _wbCnt_18 = 0;
              while (((add9Cand > 13200) && (cleanZero(Math.trunc((add9Cand) / 2)) > s2))) {
                if (++_wbCnt_18 > _wbCap_18) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_18); }
                add9Cand = cleanZero(Math.trunc((add9Cand) / 2));
              }
              if ((!hasHarshSemitoneRub(add9Cand, [s0, s1, s2].concat(vt)))) {
                strings4 = [s0, s1, s2, add9Cand];
              }
            }
            var PAT_CROSS_8 = [0, 1, 2, 3, 1, 3, 2, 1];
            var PAT_DRONE_8 = [0, 2, 3, 2, 1, 3, 2, 3];
            var PAT_PELL_8 = [0, 1, 2, 3, 1, 2, 3, 1];
            var PAT_STRUM_A_8 = [0, (-1), 1, 2, (-1), 2, 0, 1];
            var PAT_STRUM_B_8 = [0, (-1), 1, (-1), 0, 2, (-1), 3];
            var PAT_TRAVIS_8 = [0, 2, 1, 3, 0, 2, 1, 2];
            var PAT_AKSAK_8 = [0, 1, 3, 0, 2, 3, 1, 2];
            var pat = PAT_CROSS_8;
            if ((effMode === 2)) {
              pat = PAT_DRONE_8;
            } else if ((effMode === 3)) {
              pat = PAT_PELL_8;
            } else if ((effMode === 4)) {
              pat = (((barIn8 & 1) === 1) ? PAT_STRUM_A_8 : PAT_STRUM_B_8);
            } else if ((effMode === 5)) {
              pat = PAT_TRAVIS_8;
            } else if ((effMode === 6)) {
              pat = PAT_AKSAK_8;
            }
            var fastSkipOdd = Boolean((o.bpm && (o.bpm > 250)));
            var effChordTail = (o.chordChangesNextBar ? 0 : padTailMs);
            var events = [];
            for (var p = 0; p < durPulses; p++) {
              if ((fastSkipOdd && ((p & 1) === 1))) {
                continue;
              }
              var sIdx = pat[(p % pat.length)];
              if ((sIdx < 0)) {
                continue;
              }
              var isStrumChordMode = (effMode === 4);
              var nextSameStrP = durPulses;
              for (var np = (p + 1); np < durPulses; np++) {
                if ((fastSkipOdd && ((np & 1) === 1))) {
                  continue;
                }
                var nxtIdx = pat[(np % pat.length)];
                if ((nxtIdx === sIdx)) {
                  nextSameStrP = np;
                  break;
                }
              }
              var isRePicked = (nextSameStrP < durPulses);
              var maxRingPulses = (nextSameStrP - p);
              var holdPulses = maxRingPulses;
              var allowDottedArp = Boolean((((((!fastSkipOdd) && ((!o.bpm) || (o.bpm <= 185))) && (durPulses >= 8)) && ((barIn8 & 1) === 1)) && (((effMode === 1) || (effMode === 2)) || (effMode === 5))));
              var off12 = ((allowDottedArp && ((p === 3) || (((p === 5) && (durPulses >= 8)) && (nextSameStrP > (p + 1))))) ? 6 : 0);
              var offMs = ((off12 > 0) ? cleanZero(Math.trunc(((off12 * pulseMs)) / 12)) : 0);
              var hold12 = Math.max(6, ((holdPulses * 12) - off12));
              var spanMs = cleanZero(Math.trunc(((hold12 * pulseMs)) / 12));
              var durMs = (isRePicked ? Math.max(44, (spanMs - 4)) : (o.chordChangesNextBar ? Math.max(44, (spanMs - 6)) : (spanMs + effChordTail)));
              if ((o.chordChangesNextBar && ((((p * pulseMs) + offMs) + durMs) > (durPulses * pulseMs)))) {
                durMs = Math.max(36, (((durPulses * pulseMs) - (p * pulseMs)) - offMs));
              }
              var isDownbeat = (p === 0);
              var isGroupAccent = ((effMode === 6) ? (((p === 0) || (p === 3)) || (p === 6)) : ((p & 1) === 0));
              var velQ10 = (isDownbeat ? 950 : ((off12 > 0) ? 785 : (isGroupAccent ? 850 : 755)));
              var pan = (isStrumChordMode ? (((p & 1) === 1) ? 1 : (-1)) : ((sIdx === 0) ? 0 : (((sIdx & 1) === 1) ? (-1) : 1)));
              var isBellChime = Boolean((((((!isStrumChordMode) && ((barIn8 === 3) || (barIn8 === 7))) && (p === (durPulses - 1))) && (sIdx >= 2)) && ((((effMode === 1) || (effMode === 2)) || (effMode === 3)) || (effMode === 5))));
              var outFreqT = (isBellChime ? ((strings4[sIdx] <= 2940) ? (strings4[sIdx] * 2) : strings4[sIdx]) : strings4[sIdx]);
              var chordVoices = (isStrumChordMode ? ((sIdx === 0) ? [strings4[0], strings4[1], strings4[2], strings4[3]] : [strings4[1], strings4[2], strings4[3]]) : [outFreqT]);
              events.push({ "relPulse": p, "off12": off12, "hold12": hold12, "stringIdx": sIdx, "freqTenths": outFreqT, "voicesTenths": chordVoices, "holdPulses": holdPulses, "durMs": durMs, "velQ10": (isBellChime ? 680 : velQ10), "gainPct": (isStrumChordMode ? (isDownbeat ? 39 : ((sIdx === 0) ? 35 : 26)) : (isBellChime ? 23 : (isDownbeat ? 38 : (isGroupAccent ? 33 : 28)))), "pan": pan, "damped": false, "strumChord": isStrumChordMode, "bellHarmonic": isBellChime, "isUpstroke": ((off12 > 0) ? true : ((p & 1) === 1)) });
            }
            return events;
          }
          function buildUpperNeckChordTones4(chIn) {
            /* @dqf:L677 [= MESH] */
            var ch = (chIn || { "rootNum": 1, "rootDen": 1, "minor": true });
            var rNum = Math.max(1, cleanZero(Math.trunc((ch.rootNum || 1))));
            var rDen = Math.max(1, cleanZero(Math.trunc((ch.rootDen || 1))));
            var rootR = foldOctaveRatio(rNum, rDen);
            var isPow = (ch.quality === "pow5");
            var thIv = (ch.minor ? [6, 5] : (isPow ? [3, 2] : [5, 4]));
            var thirdR = foldOctaveRatio((rNum * thIv[0]), (rDen * thIv[1]));
            var fifthR = foldOctaveRatio((rNum * 3), (rDen * 2));
            var refHz = [truncDivV3((1000 * rootR[0]), rootR[1]), truncDivV3((1000 * thirdR[0]), thirdR[1]), truncDivV3((1000 * fifthR[0]), fifthR[1])];
            if (Array.isArray(ch.intervals)) {
              for (var ci = 0; ci < ch.intervals.length; ci++) {
                var ivF = foldOctaveRatio((rNum * ch.intervals[ci][0]), (rDen * ch.intervals[ci][1]));
                refHz.push(truncDivV3((1000 * ivF[0]), ivF[1]));
              }
            }
            if (hasHarshSemitoneRub(truncDivV3((1000 * thirdR[0]), thirdR[1]), refHz)) {
              thirdR = fifthR;
            }
            var cand9 = foldOctaveRatio((rNum * 9), (rDen * 8));
            var cand4 = foldOctaveRatio((rNum * 4), (rDen * 3));
            var colorR = rootR;
            var colorOctBonus = 1;
            if ((!hasHarshSemitoneRub(truncDivV3((1000 * cand9[0]), cand9[1]), refHz))) {
              colorR = cand9;
              colorOctBonus = 1;
            } else if ((!hasHarshSemitoneRub(truncDivV3((1000 * cand4[0]), cand4[1]), refHz))) {
              colorR = cand4;
              colorOctBonus = 0;
            }
            var chordTriad = ((isPow || ((thirdR[0] === fifthR[0]) && (thirdR[1] === fifthR[1]))) ? [rootR, fifthR] : [rootR, thirdR, fifthR]);
            return { "tones4": [rootR, fifthR, thirdR, colorR], "oct4": [1, 1, 2, 2], "chordRatios": chordTriad };
          }
          function buildUpperNeckLeadFillNotes(optsIn) {
            /* @dqf:L722 [= MESH] */
            var o = (optsIn || {});
            var availP = Math.max(1, cleanZero(Math.trunc((o.availPulses || 8))));
            var halfSplitP = Math.max(0, cleanZero(Math.trunc((o.halfSplitP || 0))));
            var coveredMask = cleanZero(Math.trunc((o.coveredMask || 0)));
            var barIdx = Math.max(0, cleanZero(Math.trunc((o.barIdx || 0))));
            var isLoud = Boolean(o.isLoud);
            var forceFullBar = Boolean(o.forceFullBar);
            var seedU32 = ((cleanZero(Math.trunc((o.seedU32 || 2654435769)))) >>> 0);
            var hBar = prngPort.ops.mixU32((((seedU32 ^ Math.imul((barIdx + 1), 2246822519))) >>> 0));
            var chA = (o.chordStage || { "rootNum": 1, "rootDen": 1, "minor": true });
            var chB = (o.splitChordStage || chA);
            var packA = buildUpperNeckChordTones4(chA);
            var packB = ((halfSplitP > 0) ? buildUpperNeckChordTones4(chB) : packA);
            var PAT_UP_A = [0, 1, 2, 3, 2, 1, 3, 2];
            var PAT_UP_B = [0, 2, 1, 3, 1, 2, 3, 1];
            var PAT_UP_C = [1, 2, 3, 1, 0, 2, 3, 2];
            var patPick = (((hBar & 3) === 0) ? PAT_UP_A : (((hBar & 1) === 1) ? PAT_UP_B : PAT_UP_C));
            var out = [];
            if (forceFullBar) {
              if (isLoud) {
                var halfLoudP = Math.max(2, cleanZero(Math.trunc((availP) / 2)));
                out.push({ "relPulse": 0, "durPulses": Math.min(availP, halfLoudP), "ratio": packA.tones4[0], "octaveMul": 1, "upperChordRatios": packA.chordRatios, "role": "upper_neck_chord", "gate": 2, "palm": false, "ch1TuckGainPct": 30 });
                if ((halfLoudP < availP)) {
                  var pkLoud2 = (((halfSplitP > 0) && (halfLoudP >= halfSplitP)) ? packB : packA);
                  out.push({ "relPulse": halfLoudP, "durPulses": (availP - halfLoudP), "ratio": pkLoud2.tones4[0], "octaveMul": 1, "upperChordRatios": pkLoud2.chordRatios, "role": "upper_neck_chord", "gate": 2, "palm": false, "ch1TuckGainPct": 30 });
                }
                return out;
              }
              var useChordAndArpMix = Boolean(((availP >= 4) && ((barIdx & 3) === 3)));
              if (useChordAndArpMix) {
                var halfP = Math.max(2, cleanZero(Math.trunc((availP) / 2)));
                out.push({ "relPulse": 0, "durPulses": Math.min(2, halfP), "ratio": packA.tones4[0], "octaveMul": 1, "upperChordRatios": packA.chordRatios, "role": "upper_neck_chord", "gate": 2, "palm": false, "ch1TuckGainPct": (isLoud ? 40 : 32) });
                for (var p1 = 2; p1 < halfP; p1++) {
                  var s1 = patPick[(p1 % patPick.length)];
                  out.push({ "relPulse": p1, "durPulses": 1, "ratio": packA.tones4[s1], "octaveMul": packA.oct4[s1], "upperChordRatios": null, "role": "upper_neck_arp", "gate": 0, "palm": false, "ch1TuckGainPct": (isLoud ? 38 : 30) });
                }
                if ((halfP < availP)) {
                  var remHalf = (availP - halfP);
                  var pk2 = (((halfSplitP > 0) && (halfP >= halfSplitP)) ? packB : packA);
                  if ((remHalf >= 3)) {
                    out.push({ "relPulse": halfP, "durPulses": 2, "ratio": pk2.tones4[0], "octaveMul": 1, "upperChordRatios": pk2.chordRatios, "role": "upper_neck_chord", "gate": 2, "palm": false, "ch1TuckGainPct": (isLoud ? 40 : 32) });
                    for (var p2 = (halfP + 2); p2 < availP; p2++) {
                      var s2 = patPick[(p2 % patPick.length)];
                      out.push({ "relPulse": p2, "durPulses": 1, "ratio": pk2.tones4[s2], "octaveMul": pk2.oct4[s2], "upperChordRatios": null, "role": "upper_neck_arp", "gate": 0, "palm": false, "ch1TuckGainPct": (isLoud ? 38 : 30) });
                    }
                  } else {
                    for (var p2b = halfP; p2b < availP; p2b++) {
                      var s2b = patPick[(p2b % patPick.length)];
                      out.push({ "relPulse": p2b, "durPulses": 1, "ratio": pk2.tones4[s2b], "octaveMul": pk2.oct4[s2b], "upperChordRatios": null, "role": "upper_neck_arp", "gate": 0, "palm": false, "ch1TuckGainPct": (isLoud ? 38 : 30) });
                    }
                  }
                }
                return out;
              }
              for (var p = 0; p < availP; p++) {
                var pk = (((halfSplitP > 0) && (p >= halfSplitP)) ? packB : packA);
                var sIdx = patPick[(p % patPick.length)];
                out.push({ "relPulse": p, "durPulses": 1, "ratio": pk.tones4[sIdx], "octaveMul": pk.oct4[sIdx], "upperChordRatios": null, "role": "upper_neck_arp", "gate": 0, "palm": false, "ch1TuckGainPct": (isLoud ? 38 : 30) });
              }
              return out;
            }
            var coveredCnt = 0;
            for (var cp = 0; cp < Math.min(16, availP); cp++) {
              if ((((((coveredMask) >>> 0) >>> (cp)) & 1) === 1)) {
                coveredCnt += 1;
              }
            }
            var minGapReq = ((coveredCnt <= 2) ? 1 : 2);
            var curP = 0;
            var _wbCap_19 = 64, _wbCnt_19 = 0;
            while ((curP < availP)) {
              if (++_wbCnt_19 > _wbCap_19) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_19); }
              if (((curP < 16) && (((((coveredMask) >>> 0) >>> (curP)) & 1) === 1))) {
                curP += 1;
              } else {
                var gEnd = (curP + 1);
                var _wbCap_20 = 64, _wbCnt_20 = 0;
                while (((gEnd < availP) && ((gEnd >= 16) || (((((coveredMask) >>> 0) >>> (gEnd)) & 1) === 0)))) {
                  if (++_wbCnt_20 > _wbCap_20) { throw new RangeError("dqf.guitar_arranger: WHILE_BOUNDED exceeded cap " + _wbCap_20); }
                  gEnd += 1;
                }
                var gLen = (gEnd - curP);
                if ((gLen >= minGapReq)) {
                  var pkG = (((halfSplitP > 0) && (curP >= halfSplitP)) ? packB : packA);
                  var preferArpHere = Boolean((!isLoud));
                  if (preferArpHere) {
                    for (var gp = curP; gp < gEnd; gp++) {
                      var pkStep = (((halfSplitP > 0) && (gp >= halfSplitP)) ? packB : packA);
                      var gs = patPick[(gp % patPick.length)];
                      out.push({ "relPulse": gp, "durPulses": 1, "ratio": pkStep.tones4[gs], "octaveMul": pkStep.oct4[gs], "upperChordRatios": null, "role": "upper_neck_arp", "gate": 0, "palm": false, "ch1TuckGainPct": (isLoud ? 38 : 30) });
                    }
                  } else {
                    out.push({ "relPulse": curP, "durPulses": gLen, "ratio": pkG.tones4[0], "octaveMul": 1, "upperChordRatios": pkG.chordRatios, "role": "upper_neck_chord", "gate": 2, "palm": false, "ch1TuckGainPct": (isLoud ? 27 : 23) });
                  }
                }
                curP = gEnd;
              }
            }
            return out;
          }
          function apply8BarGuitarPhraseArc(optsIn) {
            /* @dqf:L923 [= MESH] */
            var o = (optsIn || {});
            var srcNotes = (Array.isArray(o.barNotes) ? o.barNotes : []);
            var barLen = Math.max(2, cleanZero(Math.trunc((o.barLen || 8))));
            var barIn8 = (Math.max(0, cleanZero(Math.trunc((o.barIn8 || 0)))) & 7);
            var arcMode = Math.max(0, Math.min(3, cleanZero(Math.trunc(((o.phraseArc8Mode === undefined) ? 0 : o.phraseArc8Mode)))));
            var chugLevel = Math.max(0, Math.min(3, cleanZero(Math.trunc(((o.chugBuildLevel === undefined) ? 2 : o.chugBuildLevel)))));
            var flareStyle = Math.max(0, Math.min(3, cleanZero(Math.trunc(((o.flareStyle === undefined) ? 0 : o.flareStyle)))));
            var isPreSectionTransition = Boolean((o.isSectionEndBar && o.leadsIntoLoud));
            var chStage = (o.chordStage || { "rootNum": 1, "rootDen": 1, "minor": true });
            var nextStage = (o.nextChordStage || chStage);
            var role = "basic_a";
            if ((arcMode === 3)) {
              role = (isPreSectionTransition ? "tie_b1" : "basic_a");
            } else if ((arcMode === 1)) {
              var b4 = (barIn8 & 3);
              if ((isPreSectionTransition || (b4 === 3))) {
                role = "riser_b2";
              } else if ((b4 === 1)) {
                role = "flare_ap";
              }
            } else if ((arcMode === 2)) {
              if (((isPreSectionTransition || (barIn8 === 7)) || (barIn8 === 6))) {
                role = "riser_b2";
              } else if (((barIn8 === 1) || (barIn8 === 5))) {
                role = "flare_ap";
              } else if ((barIn8 === 3)) {
                role = "tie_b1";
              }
            } else if ((isPreSectionTransition || (barIn8 === 7))) {
              role = "riser_b2";
            } else if (((barIn8 === 1) || (barIn8 === 5))) {
              role = "flare_ap";
            } else if ((barIn8 === 3)) {
              role = "tie_b1";
            }
            var notes = [];
            for (var i = 0; i < srcNotes.length; i++) {
              var n0 = srcNotes[i];
              var baseOct = ((n0.octaveMul || n0.octMul) || 1);
              notes.push({ "relPulse": n0.relPulse, "durPulses": n0.durPulses, "ratio": [n0.ratio[0], n0.ratio[1]], "octaveMul": baseOct, "octMul": baseOct, "accent": Boolean(n0.accent), "role": (n0.role || "pocket"), "gate": ((n0.gate !== undefined) ? n0.gate : 0), "palm": Boolean(n0.palm), "lyricProsody": Boolean(n0.lyricProsody), "anticipateNext": Boolean(n0.anticipateNext), "transitionSlide": Boolean(n0.transitionSlide), "graceFromRatio": (n0.graceFromRatio ? [n0.graceFromRatio[0], n0.graceFromRatio[1]] : null), "harmonyRatio": (n0.harmonyRatio ? [n0.harmonyRatio[0], n0.harmonyRatio[1]] : null), "chugRiserStep": (-1) });
            }
            var chRootNum = (chStage.rootNum || 1);
            var chRootDen = (chStage.rootDen || 1);
            var barHasMinorThird = false;
            for (var bti = 0; bti < notes.length; bti++) {
              if ((((!notes[bti].palm) && (notes[bti].ratio[0] === 6)) && (notes[bti].ratio[1] === 5))) {
                barHasMinorThird = true;
                break;
              }
            }
            var isOpenPowerStage = (chStage.quality === "pow5");
            var effMinorThird = Boolean((chStage.minor || (isOpenPowerStage && barHasMinorThird)));
            var thirdNum = (effMinorThird ? 6 : (isOpenPowerStage ? 4 : 5));
            var thirdDen = (effMinorThird ? 5 : (isOpenPowerStage ? 3 : 4));
            var refTriad = [1000, truncDivV3((1000 * thirdNum), thirdDen), 1500];
            if ((Array.isArray(chStage.intervals) && (chStage.intervals.length > 0))) {
              refTriad = [];
              for (var rti = 0; rti < chStage.intervals.length; rti++) {
                var ivF = foldOctaveRatio(chStage.intervals[rti][0], chStage.intervals[rti][1]);
                refTriad.push(truncDivV3((1000 * ivF[0]), ivF[1]));
              }
            }
            if (((role === "flare_ap") && (notes.length > 0))) {
              var halfBar = cleanZero(Math.trunc((barLen) / 2));
              var effFlare = ((flareStyle === 0) ? ((barIn8 === 5) ? 2 : 1) : flareStyle);
              for (var fi = (notes.length - 1); fi >= 0; fi--) {
                var fn = notes[fi];
                if ((fn.relPulse < halfBar)) {
                  break;
                }
                if ((effFlare === 1)) {
                  var susCand = ((barIn8 === 1) ? [9, 8] : [4, 3]);
                  var susF = truncDivV3((1000 * susCand[0]), susCand[1]);
                  var targetThird = (hasHarshSemitoneRub(truncDivV3((1000 * thirdNum), thirdDen), refTriad) ? [3, 2] : [thirdNum, thirdDen]);
                  if ((!hasHarshSemitoneRub(susF, refTriad))) {
                    fn.graceFromRatio = foldOctaveRatio((susCand[0] * chRootNum), (susCand[1] * chRootDen));
                    fn.ratio = foldOctaveRatio((targetThird[0] * chRootNum), (targetThird[1] * chRootDen));
                    fn.palm = false;
                    fn.gate = 3;
                    fn.accent = true;
                    fn.role = "bar2_sus_flare";
                  }
                } else if ((effFlare === 2)) {
                  var bend89Ok = (!hasHarshSemitoneRub(cleanZero(Math.trunc(((1000 * 8)) / 9)), refTriad));
                  fn.graceFromRatio = (bend89Ok ? foldOctaveRatio((8 * chRootNum), (9 * chRootDen)) : null);
                  fn.ratio = foldOctaveRatio((1 * chRootNum), (1 * chRootDen));
                  fn.octaveMul = 2;
                  fn.octMul = 2;
                  fn.palm = false;
                  fn.obliquePedalBend = bend89Ok;
                  fn.accent = true;
                  fn.role = "bar6_doublestop_flare";
                } else {
                  var harmRel = (hasHarshSemitoneRub(1500, refTriad) ? [1, 1] : [3, 2]);
                  fn.ratio = foldOctaveRatio((harmRel[0] * chRootNum), (harmRel[1] * chRootDen));
                  fn.graceFromRatio = null;
                  fn.octaveMul = 2;
                  fn.octMul = 2;
                  fn.palm = false;
                  fn.pinchHarmonic = true;
                  fn.durPulses = Math.max(1, Math.min(2, (barLen - fn.relPulse)));
                  fn.accent = true;
                  fn.role = "harmonic_chime_flare";
                }
                break;
              }
            } else if (((role === "tie_b1") && (notes.length > 0))) {
              var lastTie = notes[(notes.length - 1)];
              var relTie = (((nextStage.rootNum !== chStage.rootNum) || (nextStage.rootDen !== chStage.rootDen)) ? [9, 8] : [3, 2]);
              if (hasHarshSemitoneRub(truncDivV3((1000 * relTie[0]), relTie[1]), refTriad)) {
                relTie = (hasHarshSemitoneRub(1500, refTriad) ? [1, 1] : [3, 2]);
              }
              lastTie.ratio = (lastTie.palm ? relTie : foldOctaveRatio((relTie[0] * chRootNum), (relTie[1] * chRootDen)));
              lastTie.graceFromRatio = null;
              lastTie.octaveMul = 1;
              lastTie.octMul = 1;
              lastTie.accent = true;
              lastTie.role = "bar4_walkup_tie";
            } else if (((role === "riser_b2") && (chugLevel > 0))) {
              var startRiserP = (isPreSectionTransition ? 0 : cleanZero(Math.trunc((barLen) / 2)));
              var kept = [];
              for (var ki = 0; ki < notes.length; ki++) {
                if ((notes[ki].relPulse < startRiserP)) {
                  if (((notes[ki].relPulse + notes[ki].durPulses) > startRiserP)) {
                    notes[ki].durPulses = Math.max(1, (startRiserP - notes[ki].relPulse));
                  }
                  kept.push(notes[ki]);
                }
              }
              var CLIMB_LADDER_8 = [{ "ratio": [1, 1], "octMul": 1 }, { "ratio": [1, 1], "octMul": 1 }, { "ratio": [3, 2], "octMul": 1 }, { "ratio": [3, 2], "octMul": 1 }, { "ratio": [1, 1], "octMul": 2 }, { "ratio": [9, 8], "octMul": 2 }, { "ratio": [thirdNum, thirdDen], "octMul": 2 }, { "ratio": [3, 2], "octMul": 2 }];
              var spanP = Math.max(1, (barLen - startRiserP));
              for (var rp = startRiserP; rp < barLen; rp++) {
                var stepIdx = Math.min(7, truncDivV3(((rp - startRiserP) * 8), spanP));
                var rung = CLIMB_LADDER_8[stepIdx];
                var candF = truncDivV3((1000 * rung.ratio[0]), rung.ratio[1]);
                var relRung = (hasHarshSemitoneRub(candF, refTriad) ? (hasHarshSemitoneRub(1500, refTriad) ? [1, 1] : [3, 2]) : [rung.ratio[0], rung.ratio[1]]);
                var isStepPalm = (stepIdx <= 4);
                var useRatio = (isStepPalm ? relRung : foldOctaveRatio((relRung[0] * chRootNum), (relRung[1] * chRootDen)));
                kept.push({ "relPulse": rp, "durPulses": 1, "ratio": useRatio, "octaveMul": rung.octMul, "octMul": rung.octMul, "palm": isStepPalm, "gate": ((stepIdx >= 6) ? 2 : 0), "accent": ((stepIdx >= 4) || ((rp & 1) === 0)), "role": ((stepIdx >= 6) ? "octave_pop" : "fill"), "lyricProsody": false, "anticipateNext": false, "transitionSlide": false, "graceFromRatio": null, "harmonyRatio": null, "chugRiserStep": stepIdx });
              }
              notes = kept;
            }
            var chugSteps = [];
            if (((role === "riser_b2") && (chugLevel > 0))) {
              for (var cp = 0; cp < barLen; cp++) {
                var cProg = Math.min(7, truncDivV3((cp * 8), barLen));
                var waveStage = ((cProg <= 2) ? "palm" : ((cProg <= 4) ? "palm_high" : ((cProg <= 6) ? "half_open" : "open_launch")));
                if (((chugLevel === 1) && (waveStage === "open_launch"))) {
                  waveStage = "half_open";
                }
                chugSteps.push({ "relPulse": cp, "stageIdx": cProg, "waveStage": waveStage, "gainBoostPct": (100 + (cProg * ((chugLevel >= 3) ? 6 : 4))) });
              }
            }
            return { "barRole": role, "notes": notes, "chugRiserSteps": chugSteps };
          }
          function resolveSectionFillMode8(fillSettingIn, secIdxIn, totalSecsIn, leadsIntoLoud, fallbackGxMode) {
            /* @dqf:L1081 [= MESH] */
            var fs = cleanZero(Math.trunc(Number(fillSettingIn)));
            if ((((!Number.isNaN(fs)) && (fs >= 0)) && (fs <= 7))) {
              return fs;
            }
            var sIdx = Math.max(0, cleanZero(Math.trunc((secIdxIn || 0))));
            var tot = Math.max(1, cleanZero(Math.trunc((totalSecsIn || 4))));
            if ((((sIdx + 2) >= tot) && leadsIntoLoud)) {
              return 7;
            }
            if (leadsIntoLoud) {
              var loudCycle = [4, 5, 1, 3];
              return loudCycle[((sIdx + Math.max(0, cleanZero(Math.trunc((fallbackGxMode || 0))))) & 3)];
            }
            var midCycle = [0, 6, 2, 4];
            return midCycle[(sIdx & 3)];
          }
          function buildClimbingBuildDrumHits(barPulses, dScalePct) {
            /* @dqf:L1100 [= MESH] */
            var len = Math.max(2, cleanZero(Math.trunc((barPulses || 8))));
            var sc = Math.max(40, Math.min(140, cleanZero(Math.trunc((dScalePct || 100)))));
            var startP = ((len >= 8) ? cleanZero(Math.trunc((len) / 2)) : Math.max(0, (len - 4)));
            var span = Math.max(1, (len - startP));
            var hits = [];
            for (var p = startP; p < len; p++) {
              var idx = (p - startP);
              var velBase = (48 + truncDivV3((idx * 28), span));
              var isFinal = (p === (len - 1));
              hits.push({ "relPulse": p, "subOffsetDiv": 0, "voices": (isFinal ? ["kick", "snare", "tom_lo", "hat_o"] : ["kick", "snare", "tom_lo"]), "velPct": cleanZero(Math.trunc(((velBase * sc)) / 100)) });
              if ((idx >= (span - 2))) {
                hits.push({ "relPulse": p, "subOffsetDiv": 2, "voices": ["ghost"], "velPct": cleanZero(Math.trunc((((velBase - 8) * sc)) / 100)) });
              }
            }
            return hits;
          }
          function buildLinearCrossoverDrumHits(barPulses, dScalePct) {
            /* @dqf:L1119 [= MESH] */
            var len = Math.max(2, cleanZero(Math.trunc((barPulses || 8))));
            var sc = Math.max(40, Math.min(140, cleanZero(Math.trunc((dScalePct || 100)))));
            var startP = Math.max(0, (len - 4));
            var PATTERN_6 = [{ "v": "tom_hi", "vel": 60 }, { "v": "tom_mid", "vel": 58 }, { "v": "kick", "vel": 66 }, { "v": "snare", "vel": 68 }, { "v": "tom_lo", "vel": 66 }, { "v": "snare", "vel": 74 }];
            var hits = [];
            var pSpan = (len - startP);
            var nGroups = ((pSpan >= 4) ? 2 : 1);
            for (var g = 0; g < nGroups; g++) {
              var baseP = (startP + (g * 2));
              for (var sub = 0; sub < 3; sub++) {
                var pat = PATTERN_6[((g * 3) + sub)];
                var numPulses3 = (sub * 2);
                hits.push({ "relPulse": (baseP + cleanZero(Math.trunc((numPulses3) / 3))), "tripletNumer": (numPulses3 % 3), "voices": [pat.v], "velPct": cleanZero(Math.trunc(((pat.vel * sc)) / 100)) });
              }
            }
            return hits;
          }
          function synthPickScrapeInt24(durationMsIn, gainBpsIn) {
            /* @dqf:L1139 [= MESH] */
            var durMs = Math.max(120, Math.min(1600, cleanZero(Math.trunc((durationMsIn || 360)))));
            var gainBps = Math.max(500, Math.min(10000, cleanZero(Math.trunc((gainBpsIn || 7200)))));
            var totalSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(totalSamples);
            var pcmR = new Int32Array(totalSamples);
            var ring = new Int32Array(256);
            var wPtr = 0;
            var seedU32 = 2463534242;
            var bpState = 0;
            var lpState = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var peak = 0;
            var peakScale = cleanZero(Math.trunc(((INT24_MAX * gainBps)) / 14500));
            for (var i = 0; i < totalSamples; i++) {
              var progQ10 = truncDivV3((i * 1024), totalSamples);
              var dlyLen = (22 + cleanZero(Math.trunc(((162 * progQ10)) / 1024)));
              var raspPeriod = (900 + cleanZero(Math.trunc(((1100 * progQ10)) / 1024)));
              var isWindingTick = ((i % raspPeriod) < 42);
              seedU32 = prngPort.ops.mixU32(((((seedU32 + 2654435769) + i)) >>> 0));
              var nzQ10 = ((seedU32 & 2047) - 1024);
              var excQ10 = (isWindingTick ? nzQ10 : (((nzQ10) | 0) >> (3)));
              var rPtr = (((wPtr - dlyLen) + 256) & 255);
              var fb = ring[rPtr];
              lpState = cleanZero(Math.trunc((((lpState * 420) + (fb * 604))) / 1024));
              var nextComb = Math.max((-2048), Math.min(2048, (excQ10 + cleanZero(Math.trunc(((lpState * 870)) / 1024)))));
              ring[wPtr] = nextComb;
              wPtr = ((wPtr + 1) & 255);
              bpState = cleanZero(Math.trunc((((bpState * 560) + (nextComb * 464))) / 1024));
              var asym = (bpState + 84);
              var satQ10 = (truncDivV3((asym * 1680), (920 + Math.abs(asym))) - 72);
              var atk10 = ((i < 64) ? cleanZero(Math.trunc(((i * 1024)) / 64)) : 1024);
              var tail10 = ((((totalSamples - 1) - i) < 128) ? cleanZero(Math.trunc(((((totalSamples - 1) - i) * 1024)) / 128)) : 1024);
              var env10 = ((((atk10 * tail10)) | 0) >> (10));
              var panR10 = (320 + cleanZero(Math.trunc(((460 * progQ10)) / 1024)));
              var panL10 = (1100 - cleanZero(Math.trunc(((460 * progQ10)) / 1024)));
              var sigL10 = ((((((((satQ10 * env10)) | 0) >> (10)) * panL10)) | 0) >> (10));
              var sigR10 = ((((((((satQ10 * env10)) | 0) >> (10)) * panR10)) | 0) >> (10));
              var dcL = stepDcBlockQ18(sigL10, dcAccL);
              var dcR = stepDcBlockQ18(sigR10, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var outL = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcL[0] * peakScale)) / 1024)))));
              var outR = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcR[0] * peakScale)) / 1024)))));
              pcmL[i] = outL;
              pcmR[i] = outR;
              var m = Math.max(Math.abs(outL), Math.abs(outR));
              if ((m > peak)) {
                peak = m;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak, "sampleRate": SAMPLE_RATE };
          }
          function synthFeedbackBloomInt24(freqTenthsIn, durationMsIn, gainBpsIn) {
            /* @dqf:L1195 [= MESH] */
            var fTenths = Math.max(550, Math.min(8800, cleanZero(Math.trunc((freqTenthsIn || 1470)))));
            var durMs = Math.max(160, Math.min(2400, cleanZero(Math.trunc((durationMsIn || 480)))));
            var gainBps = Math.max(500, Math.min(10000, cleanZero(Math.trunc((gainBpsIn || 7000)))));
            var totalSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000)));
            var pcmL = new Int32Array(totalSamples);
            var pcmR = new Int32Array(totalSamples);
            var inc1Q10 = Math.max(16, truncDivV3(((fTenths * 16384) * 1024), (SAMPLE_RATE * 10)));
            var inc2Q10 = (inc1Q10 * 2);
            var inc3Q10 = cleanZero(Math.trunc(((inc1Q10 * 3)) / 2));
            var ph1Q10 = 0;
            var ph2Q10 = 0;
            var ph3Q10 = 0;
            var bloomQ20 = 0;
            var targetQ20 = 1048576;
            var riseStepQ20 = Math.max(4, truncDivV3(targetQ20, Math.max(64, cleanZero(Math.trunc(((totalSamples * 72)) / 100)))));
            var cabLpL = 0;
            var cabLpR = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var peak = 0;
            var peakScale = cleanZero(Math.trunc(((INT24_MAX * gainBps)) / 15000));
            for (var i = 0; i < totalSamples; i++) {
              if ((bloomQ20 < targetQ20)) {
                bloomQ20 = Math.min(targetQ20, (bloomQ20 + riseStepQ20));
              }
              var bloom10 = (((bloomQ20) | 0) >> (10));
              var fund10 = (1024 - cleanZero(Math.trunc(((bloom10 * 640)) / 1024)));
              var vibStep = ((((i) >>> 0) >>> (7)) & 255);
              var vibMod = ((bloom10 > 360) ? cleanZero(Math.trunc(((inc2Q10 * sin256(vibStep))) / 92000)) : 0);
              ph1Q10 = ((ph1Q10 + inc1Q10) & 16777215);
              ph2Q10 = (((ph2Q10 + inc2Q10) + vibMod) & 16777215);
              ph3Q10 = (((ph3Q10 + inc3Q10) - vibMod) & 16777215);
              var s1 = sin16384(((((ph1Q10) >>> 0) >>> (10)) & 16383));
              var s2 = sin16384(((((ph2Q10) >>> 0) >>> (10)) & 16383));
              var s3 = sin16384(((((ph3Q10) >>> 0) >>> (10)) & 16383));
              var s2R = sin16384((((((ph2Q10) >>> 0) >>> (10)) + 1800) & 16383));
              var rawL = (((((s1 * fund10)) | 0) >> (10)) + (((((((((s2 * 640) + (s3 * 420))) | 0) >> (10)) * bloom10)) | 0) >> (10)));
              var rawR = (((((s1 * fund10)) | 0) >> (10)) + (((((((((s2R * 640) + (s3 * 420))) | 0) >> (10)) * bloom10)) | 0) >> (10)));
              var tubeL = truncDivV3((rawL * 1560), (960 + Math.abs(rawL)));
              var tubeR = truncDivV3((rawR * 1560), (960 + Math.abs(rawR)));
              cabLpL += (((((tubeL - cabLpL) * 360)) | 0) >> (10));
              cabLpR += (((((tubeR - cabLpR) * 360)) | 0) >> (10));
              var atk10 = ((i < 64) ? cleanZero(Math.trunc(((i * 1024)) / 64)) : 1024);
              var tail10 = ((((totalSamples - 1) - i) < 96) ? cleanZero(Math.trunc(((((totalSamples - 1) - i) * 1024)) / 96)) : 1024);
              var env10 = ((((atk10 * tail10)) | 0) >> (10));
              var envL = ((((cabLpL * env10)) | 0) >> (10));
              var envR = ((((cabLpR * env10)) | 0) >> (10));
              var dcL = stepDcBlockQ18(envL, dcAccL);
              var dcR = stepDcBlockQ18(envR, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var outL = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcL[0] * peakScale)) / 1024)))));
              var outR = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcR[0] * peakScale)) / 1024)))));
              pcmL[i] = outL;
              pcmR[i] = outR;
              var m = Math.max(Math.abs(outL), Math.abs(outR));
              if ((m > peak)) {
                peak = m;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak, "sampleRate": SAMPLE_RATE };
          }
          function synthFretChuckInt24(isElectricIn, gainBpsIn) {
            /* @dqf:L1260 [= MESH] */
            var isElec = Boolean(isElectricIn);
            var totalSamples = cleanZero(Math.trunc(((SAMPLE_RATE * 54)) / 1000));
            var pcmL = new Int32Array(totalSamples);
            var pcmR = new Int32Array(totalSamples);
            var gainBps = Math.max(1000, Math.min(10000, cleanZero(Math.trunc((gainBpsIn || 7400)))));
            var peakScale = cleanZero(Math.trunc(((INT24_MAX * gainBps)) / 12800));
            var hitOffsets = [16, 352, 688, 992];
            var rng = 198491317;
            var envStr14 = 0;
            var envWood14 = 16384;
            var prevN = 0;
            var bp1 = 0;
            var lp1 = 0;
            var woodPh = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var peak = 0;
            var haasRing = new Int32Array(16);
            for (var i = 0; i < totalSamples; i++) {
              for (var h = 0; h < 4; h++) {
                if ((i === hitOffsets[h])) {
                  envStr14 = (16384 - (h * 1500));
                }
              }
              rng = (((rng + 2654435769)) >>> 0);
              var mixed = prngPort.ops.mixU32(rng);
              var wQ10 = ((mixed & 2047) - 1024);
              var hpQ10 = (wQ10 - prevN);
              prevN = wQ10;
              var fCut = (isElec ? 310 : 390);
              var highSvf = ((hpQ10 - lp1) - ((((420 * bp1)) | 0) >> (10)));
              bp1 = Math.max((-1536), Math.min(1536, (bp1 + ((((fCut * highSvf)) | 0) >> (10)))));
              lp1 = Math.max((-1536), Math.min(1536, (lp1 + ((((fCut * bp1)) | 0) >> (10)))));
              woodPh = ((woodPh + truncDivV3(((isElec ? 268 : 214) * 16384), SAMPLE_RATE)) & 16383);
              var woodThump = ((((sin16384(woodPh) * (((envWood14) | 0) >> (4)))) | 0) >> (10));
              var scratch = ((((bp1 * (((envStr14) | 0) >> (4)))) | 0) >> (10));
              var rawM = (((((scratch * (isElec ? 740 : 820)) + (woodThump * (isElec ? 340 : 440)))) | 0) >> (10));
              if (isElec) {
                rawM = truncDivV3((rawM * 1480), (960 + Math.abs(rawM)));
              }
              var atk10 = ((i < 16) ? cleanZero(Math.trunc(((i * 1024)) / 16)) : 1024);
              var tail10 = ((((totalSamples - 1) - i) < 96) ? cleanZero(Math.trunc(((((totalSamples - 1) - i) * 1024)) / 96)) : 1024);
              var env10 = ((((atk10 * tail10)) | 0) >> (10));
              var sigL = ((((rawM * env10)) | 0) >> (10));
              haasRing[(i & 15)] = sigL;
              var sigR = (((((sigL * 780)) | 0) >> (10)) + ((((haasRing[((i - 9) & 15)] * 244)) | 0) >> (10)));
              var dcL = stepDcBlockQ18(sigL, dcAccL);
              var dcR = stepDcBlockQ18(sigR, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var outL = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcL[0] * peakScale)) / 1024)))));
              var outR = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcR[0] * peakScale)) / 1024)))));
              pcmL[i] = outL;
              pcmR[i] = outR;
              var m = Math.max(Math.abs(outL), Math.abs(outR));
              if ((m > peak)) {
                peak = m;
              }
              envStr14 = ((((envStr14 * 15820)) | 0) >> (14));
              envWood14 = ((((envWood14 * 16060)) | 0) >> (14));
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak, "sampleRate": SAMPLE_RATE };
          }
          function synthBellHarmonicInt24(freqTenthsIn, durMsIn, gainBpsIn) {
            /* @dqf:L1326 [= MESH] */
            var fTenths = Math.max(550, Math.min(24000, cleanZero(Math.trunc((freqTenthsIn || 2940)))));
            var durMs = Math.max(180, Math.min(2600, cleanZero(Math.trunc((durMsIn || 680)))));
            var totalSamples = cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000));
            var pcmL = new Int32Array(totalSamples);
            var pcmR = new Int32Array(totalSamples);
            var gainBps = Math.max(1000, Math.min(10000, cleanZero(Math.trunc((gainBpsIn || 7200)))));
            var peakScale = cleanZero(Math.trunc(((INT24_MAX * gainBps)) / 15200));
            var inc1 = Math.max(8, truncDivV3((fTenths * 16777216), (SAMPLE_RATE * 10)));
            var inc2 = Math.min(6000000, (inc1 * 2));
            var ph1 = 0;
            var ph2 = 4096;
            var envMain20 = 1048576;
            var envOvertone20 = 1048576;
            var tauMain = Math.max(4800, cleanZero(Math.trunc(((totalSamples * 58)) / 100)));
            var tauOver = Math.max(2400, cleanZero(Math.trunc(((totalSamples * 28)) / 100)));
            var haasRing = new Int32Array(32);
            var dcAccL = 0;
            var dcAccR = 0;
            var peak = 0;
            for (var i = 0; i < totalSamples; i++) {
              ph1 = ((ph1 + inc1) & 16777215);
              ph2 = ((ph2 + inc2) & 16777215);
              var s1 = sin16384(((((ph1) >>> 0) >>> (10)) & 16383));
              var s2 = sin16384(((((ph2) >>> 0) >>> (10)) & 16383));
              var eMain10 = (((envMain20) | 0) >> (10));
              var eOver10 = (((envOvertone20) | 0) >> (10));
              var bell = (((((((((s1 * 810)) | 0) >> (10)) * eMain10) + (((((s2 * 260)) | 0) >> (10)) * eOver10))) | 0) >> (10));
              var atk10 = ((i < 144) ? cleanZero(Math.trunc(((i * 1024)) / 144)) : 1024);
              var end10 = ((((totalSamples - 1) - i) < 256) ? cleanZero(Math.trunc(((((totalSamples - 1) - i) * 1024)) / 256)) : 1024);
              var win10 = ((((atk10 * end10)) | 0) >> (10));
              var sigL = ((((bell * win10)) | 0) >> (10));
              haasRing[(i & 31)] = sigL;
              var sigR = (((((sigL * 810)) | 0) >> (10)) + ((((haasRing[((i - 23) & 31)] * 260)) | 0) >> (10)));
              var dcL = stepDcBlockQ18(sigL, dcAccL);
              var dcR = stepDcBlockQ18(sigR, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var outL = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcL[0] * peakScale)) / 1024)))));
              var outR = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcR[0] * peakScale)) / 1024)))));
              pcmL[i] = outL;
              pcmR[i] = outR;
              var m = Math.max(Math.abs(outL), Math.abs(outR));
              if ((m > peak)) {
                peak = m;
              }
              if ((envMain20 > 0)) {
                envMain20 -= Math.max(1, truncDivV3(envMain20, tauMain));
              }
              if ((envOvertone20 > 0)) {
                envOvertone20 -= Math.max(1, truncDivV3(envOvertone20, tauOver));
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak, "sampleRate": SAMPLE_RATE };
          }
          function synthAmbientVolumeSwellInt24(voicesTenthsIn, durMsIn, gainBpsIn) {
            /* @dqf:L1383 [= MESH] */
            var rawV = ((Array.isArray(voicesTenthsIn) && (voicesTenthsIn.length > 0)) ? voicesTenthsIn : [1470, 2205, 2940]);
            var nV = Math.min(4, rawV.length);
            var durMs = Math.max(360, Math.min(3600, cleanZero(Math.trunc((durMsIn || 1100)))));
            var totalSamples = cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000));
            var crestIdx = Math.max(2400, cleanZero(Math.trunc(((totalSamples * 58)) / 100)));
            var pcmL = new Int32Array(totalSamples);
            var pcmR = new Int32Array(totalSamples);
            var gainBps = Math.max(1000, Math.min(10000, cleanZero(Math.trunc((gainBpsIn || 7000)))));
            var peakScale = cleanZero(Math.trunc(((INT24_MAX * gainBps)) / 15600));
            var incs = new Int32Array(nV);
            var phs = new Int32Array(nV);
            for (var v = 0; v < nV; v++) {
              var ft = Math.max(450, Math.min(18000, cleanZero(Math.trunc((rawV[v] || 1470)))));
              incs[v] = Math.max(8, truncDivV3((ft * 16777216), (SAMPLE_RATE * 10)));
              phs[v] = ((v * 3917) & 16777215);
            }
            var apL = new Int32Array(149);
            var apR = new Int32Array(263);
            var pL = 0;
            var pR = 0;
            var tailEnv20 = 1048576;
            var tailTau = Math.max(4800, cleanZero(Math.trunc((((totalSamples - crestIdx) * 68)) / 100)));
            var lpL = 0;
            var lpR = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var lfoPh = 0;
            var peak = 0;
            for (var i = 0; i < totalSamples; i++) {
              lfoPh = ((lfoPh + 29) & 16777215);
              var vibShift = (((sin16384(((((lfoPh) >>> 0) >>> (10)) & 16383))) | 0) >> (4));
              var sumL = 0;
              var sumR = 0;
              for (var k = 0; k < nV; k++) {
                var incK = (incs[k] + (((k & 1) === 0) ? vibShift : (-vibShift)));
                phs[k] = ((phs[k] + incK) & 16777215);
                var p14 = ((((phs[k]) >>> 0) >>> (10)) & 16383);
                var h1 = sin16384(p14);
                var h2 = sin16384(((p14 * 2) & 16383));
                var rawTone = ((k === 0) ? ((((((h1 * 720) + (h2 * 224)) + (sin16384(((p14 * 3) & 16383)) * 80))) | 0) >> (10)) : (((((h1 * 790) + (h2 * 234))) | 0) >> (10)));
                var tone = truncDivV3((rawTone * 1240), (980 + Math.abs(rawTone)));
                if (((k & 1) === 0)) {
                  sumL += tone;
                  sumR += ((((tone * 720)) | 0) >> (10));
                } else {
                  sumR += tone;
                  sumL += ((((tone * 720)) | 0) >> (10));
                }
              }
              var satL = truncDivV3(sumL, nV);
              var satR = truncDivV3(sumR, nV);
              var swell10 = 1024;
              if ((i <= crestIdx)) {
                var lin10 = truncDivV3((i * 1024), crestIdx);
                swell10 = ((((lin10 * lin10)) | 0) >> (10));
              } else {
                tailEnv20 = Math.max(0, (tailEnv20 - Math.max(1, truncDivV3(tailEnv20, tailTau))));
                swell10 = (((tailEnv20) | 0) >> (10));
              }
              var end10 = ((((totalSamples - 1) - i) < 320) ? cleanZero(Math.trunc(((((totalSamples - 1) - i) * 1024)) / 320)) : 1024);
              var env10 = ((((swell10 * end10)) | 0) >> (10));
              var inSL = ((((satL * env10)) | 0) >> (10));
              var inSR = ((((satR * env10)) | 0) >> (10));
              var dL = apL[pL];
              var vL = Math.max((-16384), Math.min(16384, (inSL + ((((dL * 560)) | 0) >> (10)))));
              apL[pL] = vL;
              pL += 1;
              if ((pL === 149)) {
                pL = 0;
              }
              var diffL = (dL - ((((vL * 560)) | 0) >> (10)));
              var dR = apR[pR];
              var vR = Math.max((-16384), Math.min(16384, (inSR + ((((dR * 560)) | 0) >> (10)))));
              apR[pR] = vR;
              pR += 1;
              if ((pR === 263)) {
                pR = 0;
              }
              var diffR = (dR - ((((vR * 560)) | 0) >> (10)));
              lpL += (((((diffL - lpL) * 420)) | 0) >> (10));
              lpR += (((((diffR - lpR) * 420)) | 0) >> (10));
              var mixL = (((((inSL * 660) + (lpL * 480))) | 0) >> (10));
              var mixR = (((((inSR * 660) + (lpR * 480))) | 0) >> (10));
              var dcL = stepDcBlockQ18(mixL, dcAccL);
              var dcR = stepDcBlockQ18(mixR, dcAccR);
              dcAccL = dcL[1];
              dcAccR = dcR[1];
              var outL = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcL[0] * peakScale)) / 1024)))));
              var outR = ((i === 0) ? 0 : Math.max((-INT24_MAX), Math.min(INT24_MAX, cleanZero(Math.trunc(((dcR[0] * peakScale)) / 1024)))));
              pcmL[i] = outL;
              pcmR[i] = outR;
              var m = Math.max(Math.abs(outL), Math.abs(outR));
              if ((m > peak)) {
                peak = m;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak, "sampleRate": SAMPLE_RATE };
          }
          function verifyCompiledBrick() {
            var total = 0;
            for (var c = 20480; c < 24576; c++) {
              var dec = decodeAx12(c);
              var re = encodeAx12(dec);
              if (!((!(re !== c)))) return false;
              total += 1;
            }
            if (!((!(total !== 4096)))) return false;
            var defHex = packPatchHex(ARRANGER_PRESETS_6.seattle_verse_let_ring);
            var rawU32 = ((parseInt(defHex.slice(3), 16)) >>> 0);
            for (var b = 0; b < 32; b++) {
              var corHex = ("AX1" + toHex8Upper((((rawU32 ^ (((((1) | 0) << ((31 - b)))) >>> 0))) >>> 0)));
              var healed = unpackAndHealPatchHex(corHex);
              if (!((!(((!healed.healed) || (healed.healedBit !== b)) || (healed.hex !== defHex))))) return false;
            }
            var clashChord = { "bassTenths": 1568, "voiceTenths": [2352, 3136, 3920] };
            for (var m = 1; m <= 6; m++) {
              var evs = buildLetRingArpEvents({ "vlPad": clashChord, "durPulses": 8, "pulseMs": 240, "padTailMs": 70, "tonicTenths": 1470, "verseArpMode": m, "usePedalDrone": (m === 2) });
              if (!((!(evs.length < 4)))) return false;
              if (!((!((m !== 4) && (evs[0].durMs < 460))))) return false;
              var strEndMs = [(-1), (-1), (-1), (-1)];
              for (var si = 0; si < evs.length; si++) {
                var eNow = evs[si];
                var startMs = (eNow.relPulse * 240);
                if (!((!((!eNow.damped) && (strEndMs[eNow.stringIdx] > startMs))))) return false;
                strEndMs[eNow.stringIdx] = (startMs + eNow.durMs);
              }
              if ((m === 2)) {
                var refAll = [clashChord.bassTenths].concat(clashChord.voiceTenths);
                for (var ei = 0; ei < evs.length; ei++) {
                  if (!((!hasHarshSemitoneRub(evs[ei].freqTenths, refAll)))) return false;
                }
              }
            }
            var dupChords = [{ "bassTenths": 926, "voiceTenths": [926, 1390, 1853] }, { "bassTenths": 926, "voiceTenths": [1853, 1853, 2780] }, { "bassTenths": 868, "voiceTenths": [1737, 2085, 2606] }];
            for (var dci = 0; dci < dupChords.length; dci++) {
              var dcVl = dupChords[dci];
              var dcRef = [dcVl.bassTenths].concat(dcVl.voiceTenths);
              for (var dm = 1; dm <= 6; dm++) {
                for (var db8 = 0; db8 <= 1; db8++) {
                  var dEvs = buildLetRingArpEvents({ "vlPad": dcVl, "durPulses": 7, "pulseMs": 254, "padTailMs": 120, "tonicTenths": 1390, "verseArpMode": dm, "usePedalDrone": (dm === 2), "barIn8": db8, "chordChangesNextBar": true });
                  for (var dei = 0; dei < dEvs.length; dei++) {
                    if (!((!hasHarshSemitoneRub(dEvs[dei].freqTenths, dcRef)))) return false;
                    var vChk = (Array.isArray(dEvs[dei].voicesTenths) ? dEvs[dei].voicesTenths : [dEvs[dei].freqTenths]);
                    if (!((!((dm === 4) && (vChk.length < 3))))) return false;
                    for (var vci = 0; vci < vChk.length; vci++) {
                      if (!((!hasHarshSemitoneRub(vChk[vci], dcRef)))) return false;
                    }
                    if (!((!((!dEvs[dei].damped) && (((dEvs[dei].relPulse * 254) + dEvs[dei].durMs) > (7 * 254)))))) return false;
                  }
                }
              }
            }
            var dummyBar = [{ "relPulse": 0, "durPulses": 2, "ratio": [1, 1], "octMul": 1, "accent": true }, { "relPulse": 2, "durPulses": 2, "ratio": [3, 2], "octMul": 1, "accent": false }, { "relPulse": 4, "durPulses": 2, "ratio": [1, 1], "octMul": 1, "accent": true }, { "relPulse": 6, "durPulses": 2, "ratio": [6, 5], "octMul": 1, "accent": false }];
            var bar2 = apply8BarGuitarPhraseArc({ "barNotes": dummyBar, "barIn8": 1, "barLen": 8, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true } });
            var bar8 = apply8BarGuitarPhraseArc({ "barNotes": dummyBar, "barIn8": 7, "barLen": 8, "isSectionEndBar": true, "leadsIntoLoud": true, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true } });
            if (!((!(((bar2.barRole !== "flare_ap") || (bar8.barRole !== "riser_b2")) || (bar8.chugRiserSteps.length !== 8))))) return false;
            var scr = synthPickScrapeInt24(260, 7200);
            var blm = synthFeedbackBloomInt24(1470, 360, 7000);
            if (!((!((((scr.pcmL[0] !== 0) || (scr.pcmR[0] !== 0)) || (scr.peak <= 100000)) || (scr.peak > INT24_MAX))))) return false;
            if (!((!((((blm.pcmL[0] !== 0) || (blm.pcmR[0] !== 0)) || (blm.peak <= 100000)) || (blm.peak > INT24_MAX))))) return false;
            var chk = synthFretChuckInt24(true, 7400);
            if (!((!((((chk.pcmL[0] !== 0) || (chk.pcmR[0] !== 0)) || (chk.peak <= 100000)) || (chk.peak > INT24_MAX))))) return false;
            var bh = synthBellHarmonicInt24(2940, 420, 7200);
            if (!((!((((bh.pcmL[0] !== 0) || (bh.pcmR[0] !== 0)) || (bh.peak <= 100000)) || (bh.peak > INT24_MAX))))) return false;
            var swl = synthAmbientVolumeSwellInt24([1470, 2205, 2940], 680, 7000);
            if (!((!((((swl.pcmL[0] !== 0) || (swl.pcmR[0] !== 0)) || (swl.peak <= 100000)) || (swl.peak > INT24_MAX))))) return false;
            var hiWrapChk = stepDcBlockQ18(12000000, (-700000000));
            if (!((!((hiWrapChk[1] <= (-700000000)) || (hiWrapChk[1] >= 0))))) return false;
            var dcRelax = [0, (-180)];
            for (var dr = 0; dr < 256; dr++) {
              dcRelax = stepDcBlockQ18(0, dcRelax[1]);
            }
            if (!((!((dcRelax[0] !== 0) || (dcRelax[1] !== 0))))) return false;
            return true;
          }
          var _opsObj = {
            VERSE_ARP_NAMES_8: VERSE_ARP_NAMES_8,
            PHRASE_ARC_NAMES_4: PHRASE_ARC_NAMES_4,
            FILL_MODE_NAMES_8: FILL_MODE_NAMES_8,
            ARRANGER_PRESETS_6: ARRANGER_PRESETS_6,
            hasHarshSemitoneRub: hasHarshSemitoneRub,
            encodeAx12: encodeAx12,
            decodeAx12: decodeAx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            resolveEffectiveVerseArpMode: resolveEffectiveVerseArpMode,
            buildLetRingArpEvents: buildLetRingArpEvents,
            buildUpperNeckLeadFillNotes: buildUpperNeckLeadFillNotes,
            apply8BarGuitarPhraseArc: apply8BarGuitarPhraseArc,
            resolveSectionFillMode8: resolveSectionFillMode8,
            buildClimbingBuildDrumHits: buildClimbingBuildDrumHits,
            buildLinearCrossoverDrumHits: buildLinearCrossoverDrumHits,
            synthPickScrapeInt24: synthPickScrapeInt24,
            synthFeedbackBloomInt24: synthFeedbackBloomInt24,
            synthFretChuckInt24: synthFretChuckInt24,
            synthBellHarmonicInt24: synthBellHarmonicInt24,
            synthAmbientVolumeSwellInt24: synthAmbientVolumeSwellInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeAx12,
            decode: decodeAx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_arrangement);
    })();

    return DQF;
  }

  install_music_arrangement._dqfInstallId = "install_music_arrangement";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_arrangement);
  }
  if (root && root.DQF) {
    root.DQF.install_music_arrangement = install_music_arrangement;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_arrangement: install_music_arrangement };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
