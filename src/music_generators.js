/* @dqf-generated-from src/dqf/music_generators.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_generators.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_generators.cart.dqf
 * Bricks (2): dqf.gravity_baseline, dqf.part_generators
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_generators(DQF) {
    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }
    var assertOrbitalPort = DQF.assertOrbitalPort;

    function floorShr1(x) {
      return ((x - (x & 1)) / 2) || 0;
    }

    function floorDivPow2V3(num, scalePow2) {
      var rem = scalePow2 <= 1073741824 ? (num & (scalePow2 - 1)) : (((num % scalePow2) + scalePow2) % scalePow2);
      return ((num - rem) / scalePow2) || 0;
    }

    function floorDivPosV3(num, divPos) {
      if (divPos <= 0) throw new RangeError('dqfc.v3 FLOOR_DIV requires positive divisor, got ' + divPos);
      var rem = num % divPos;
      if (rem < 0) rem += divPos;
      return ((num - rem) / divPos) || 0;
    }

    function truncDivV3(a, b) {
      if (b === 0) throw new RangeError('dqfc.v3 TRUNC_DIV division by zero');
      return cleanZero(Math.trunc(a / b));
    }

    function euclidModV3(a, m) {
      if (m <= 0) throw new RangeError('dqfc.v3 EUCLID_MOD requires positive modulus');
      if (m <= 1073741824 && (m & (m - 1)) === 0) return a & (m - 1);
      var r = a % m;
      return (r < 0 ? (r + m) : r) || 0;
    }

    function clampIntV3(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return cleanZero(n < lo ? lo : (n > hi ? hi : n));
    }

    function isSafeIntV3(val) {
      return typeof val === "number" && Number.isSafeInteger(val) && !Object.is(val, -0);
    }

    function assertSafeNonNegZeroInt(val, label) {
      if (typeof val !== "number" || !Number.isSafeInteger(val) || Object.is(val, -0)) {
        throw new RangeError(label + ": expected safe non-(-0) integer, got " + String(val) + " (CLASS-39).");
      }
      return cleanZero(val);
    }

    function copyIntArray(vec) {
      var out = [];
      for (var i = 0; i < vec.length; i++) {
        out.push(assertSafeNonNegZeroInt(vec[i], "dqf vector[" + i + "]"));
      }
      return out;
    }

    function utf8EncodeV3(s) {
      var str = String(s === undefined || s === null ? "" : s);
      if (typeof TextEncoder !== "undefined") { return new TextEncoder().encode(str); }
      var bytes = [];
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i);
        if (c < 128) { bytes.push(c); }
        else if (c < 2048) { bytes.push(192 | (c >>> 6), 128 | (c & 63)); }
        else if (c >= 55296 && c <= 56319 && i + 1 < str.length) {
          var c2 = str.charCodeAt(i + 1);
          if (c2 >= 56320 && c2 <= 57343) {
            var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);
            bytes.push(240 | (cp >>> 18), 128 | ((cp >>> 12) & 63), 128 | ((cp >>> 6) & 63), 128 | (cp & 63));
            i++;
          } else { bytes.push(239, 191, 189); }
        } else if (c >= 56320 && c <= 57343) { bytes.push(239, 191, 189); }
        else { bytes.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63)); }
      }
      return new Uint8Array(bytes);
    }
    function utf8DecodeV3(u8, strict) {
      if (typeof TextDecoder !== "undefined") {
        return strict ? new TextDecoder("utf-8", { fatal: true }).decode(u8) : new TextDecoder("utf-8").decode(u8);
      }
      var out = "";
      var len = u8 ? u8.length : 0;
      var i = 0;
      while (i < len) {
        var b0 = u8[i] & 255;
        if (b0 < 128) { out += String.fromCharCode(b0); i++; }
        else if (b0 >= 194 && b0 <= 223) {
          if (i + 1 >= len || (u8[i + 1] & 192) !== 128) {
            if (strict) throw new TypeError("Invalid 2-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 31) << 6) | (u8[i + 1] & 63)); i += 2; }
        } else if (b0 >= 224 && b0 <= 239) {
          var b1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var b2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          if (i + 2 >= len || (b1 & 192) !== 128 || (b2 & 192) !== 128 || (b0 === 224 && b1 < 160) || (b0 === 237 && b1 >= 160)) {
            if (strict) throw new TypeError("Invalid 3-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 15) << 12) | ((b1 & 63) << 6) | (b2 & 63)); i += 3; }
        } else if (b0 >= 240 && b0 <= 244) {
          var q1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var q2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          var q3 = i + 3 < len ? (u8[i + 3] & 255) : 0;
          if (i + 3 >= len || (q1 & 192) !== 128 || (q2 & 192) !== 128 || (q3 & 192) !== 128 || (b0 === 240 && q1 < 144) || (b0 === 244 && q1 >= 144)) {
            if (strict) throw new TypeError("Invalid 4-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else {
            var cp4 = (((b0 & 7) << 18) | ((q1 & 63) << 12) | ((q2 & 63) << 6) | (q3 & 63)) - 65536;
            out += String.fromCharCode(55296 + (cp4 >>> 10), 56320 + (cp4 & 1023)); i += 4;
          }
        } else {
          if (strict) throw new TypeError("Invalid UTF-8 lead byte.");
          out += "\uFFFD"; i++;
        }
      }
      return out;
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.gravity_baseline",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        legacyAlias: "gravityBaseline",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit BX1 Per-Part Gravity Baseline Cartridge (24576..28671): defines allowed and encouraged generator dimensions per part, double-kick pedal triplets/gallops, chorus B20 cymbal layering, and interest floor.",
          in: "12-bit BX1 spec {doubleKickMode, chorusCymbalEnergy, partFreedomLevel, interestFloorMode, generatorMask3}",
          out: "Per-part allowed/encouraged baseline contracts & 32-bit 1-bit self-healing BX1 patch hex",
          rosettaRef: ["KERNEL", "L01", "S17", "S23"],
          title: "12-Bit Per-Part Gravity Baseline & Twin-Pedal Cartridge (BX1)",
          l1: "Shapes per-part {{mod_tap}} generator freedom, twin-pedal double-kick triplets, and chorus bronze wash without dictating fixed loops.",
          eq: "code12 = 24576 | doubleKick | (cymbal << 3) | (freedom << 5) | (interest << 7) | (genMask << 9)",
          l3: "Maintains 4,096-state bijection across [24576..28671] with 32/32 1-bit {{ecc_chiral16}} self-healing.",
          specRef: "PROC-AUDIO-STUDIO",
          patch: {"prefix": "BX1", "base": 24576, "span": 4096, "fields": [["doubleKickMode", 3], ["chorusCymbalEnergy", 2], ["partFreedomLevel", 2], ["interestFloorMode", 2], ["generatorMask3", 3]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)", "Maintain 4096-state bijection across [24576..28671] and 32/32 MSB-first 1-bit BX1 healing"]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "BX1 Gravity Baseline & Twin-Kick", "patchPrefix": "BX1", "controls": [{"key": "doubleKickMode", "label": "Double-Kick Mode", "kind": "select", "offset": 0, "def": 0, "options": [[0, "Auto Twin-Pedal"], [1, "Single Studio Pocket"], [2, "16th Pre-Snare"], [3, "3-Let Triplet Burst"], [4, "Iron Gallop 16ths"], [5, "Ammann 3+3+2"], [6, "Chorus Arena Slam"], [7, "Tribal Tom + Kick"]]}, {"key": "chorusCymbalEnergy", "label": "Chorus Bronze", "kind": "select", "offset": 1, "def": 2, "options": [[0, "Single Beat-1 Crash"], [1, "Rich Chorus Bronze"], [2, "Arena Shimmer"], [3, "Cathedral B20 Wash"]]}, {"key": "partFreedomLevel", "label": "Part Freedom", "kind": "range", "offset": 2, "min": 0, "max": 3, "def": 1}, {"key": "interestFloorMode", "label": "Interest Floor", "kind": "range", "offset": 3, "min": 0, "max": 3, "def": 2}]},
        datum: function () { return {"doubleKickMode": 0, "chorusCymbalEnergy": 2, "partFreedomLevel": 1, "interestFloorMode": 2, "generatorMask3": 7}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var DOUBLE_KICK_NAMES_8 = ["0 - Auto by Genre (Dynamic Twin-Pedal)", "1 - Single-Pedal Studio Pocket", "2 - Twin-Pedal 16th Pre-Snare Pickups", "3 - Double-Kick Triplet Bursts (3-Let L-R-L)", "4 - Iron Gallop 16ths (1-e-& Drive)", "5 - AMMANN_239 3+3+2 Quasicrystal Twin-Kick", "6 - Chorus-Only Arena Twin-Pedal Slam", "7 - Tribal Tom + Twin-Kick Gladiator"];
          var CHORUS_CYMBAL_NAMES_4 = ["0 - Single Beat-1 Crash", "1 - Rich Chorus Bronze (Dual Crash + Open-Hat/Ride Sizzle)", "2 - High-Energy Arena Shimmer (Dual Crash + Mid Splash/China + Sizzle)", "3 - Cathedral B20 Wash (Dual Crash + Syncopated Push Crashes)"];
          var BASELINE_PRESETS_6 = [{"id": "seattle_dynamic_band", "label": "Seattle Dynamic Band (Auto Twin-Kick + Arena Chorus Shimmer + 2426 bps Interest)", "spec": {"doubleKickMode": 0, "chorusCymbalEnergy": 2, "partFreedomLevel": 1, "interestFloorMode": 2, "generatorMask3": 7}}, {"id": "double_kick_triplet_driver", "label": "Double-Bass Triplet Driver (3-Let L-R-L Twin-Pedal + High Chorus Bronze)", "spec": {"doubleKickMode": 3, "chorusCymbalEnergy": 2, "partFreedomLevel": 2, "interestFloorMode": 2, "generatorMask3": 7}}, {"id": "siamese_cymbal_cathedral", "label": "Siamese B20 Cathedral (Chorus Twin-Pedal + Cathedral B20 Wash + Tone/FX Morph)", "spec": {"doubleKickMode": 6, "chorusCymbalEnergy": 3, "partFreedomLevel": 2, "interestFloorMode": 2, "generatorMask3": 7}}, {"id": "iron_gallop_thrash", "label": "Tribal Tom & Twin-Kick Gladiator (2-Head Bessel Toms + 3-Let Kick + Ghost Snare)", "spec": {"doubleKickMode": 7, "chorusCymbalEnergy": 2, "partFreedomLevel": 2, "interestFloorMode": 3, "generatorMask3": 7}}, {"id": "prog_aksak_explorer", "label": "3+3+2 Quasicrystal Explorer (AMMANN Twin-Kick + High Adventure Jam)", "spec": {"doubleKickMode": 5, "chorusCymbalEnergy": 2, "partFreedomLevel": 3, "interestFloorMode": 3, "generatorMask3": 7}}, {"id": "tight_pocket_minimal", "label": "Locked Single-Pedal Studio Baseline (Strict Anchor + Standard Crash)", "spec": {"doubleKickMode": 1, "chorusCymbalEnergy": 1, "partFreedomLevel": 0, "interestFloorMode": 1, "generatorMask3": 1}}];
          function crc16Bx1(word16) {
            /* @dqf:L105 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 46419) & 65535);
          }
          function toHex8Upper(u32) {
            /* @dqf:L119 [= MESH] */
            var h = ((u32) >>> 0).toString(16).toUpperCase();
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((h.length < 8)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.gravity_baseline: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              h = ("0" + h);
            }
            return h;
          }
          function isHex8UpperBx(s) {
            /* @dqf:L128 [= MESH] */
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
          function decodeBx12OrHex(codeOrHex) {
            /* @dqf:L142 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeBx12(codeOrHex);
          }
          function encodeBx12(specIn) {
            /* @dqf:L150 [= MESH] */
            var s = (specIn || {});
            var dk = Math.max(0, Math.min(7, cleanZero(Math.trunc(((s.doubleKickMode === undefined) ? 0 : s.doubleKickMode)))));
            var cy = Math.max(0, Math.min(3, cleanZero(Math.trunc(((s.chorusCymbalEnergy === undefined) ? 2 : s.chorusCymbalEnergy)))));
            var fr = Math.max(0, Math.min(3, cleanZero(Math.trunc(((s.partFreedomLevel === undefined) ? 1 : s.partFreedomLevel)))));
            var fl = Math.max(0, Math.min(3, cleanZero(Math.trunc(((s.interestFloorMode === undefined) ? 2 : s.interestFloorMode)))));
            var gm = Math.max(0, Math.min(7, cleanZero(Math.trunc(((s.generatorMask3 === undefined) ? 7 : s.generatorMask3)))));
            var bits12 = ((((dk | (((cy) | 0) << (3))) | (((fr) | 0) << (5))) | (((fl) | 0) << (7))) | (((gm) | 0) << (9)));
            return (24576 | (bits12 & 4095));
          }
          function decodeBx12(codeIn) {
            /* @dqf:L162 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("dqf.gravity_baseline.decode: expected BX1 word in [24576..28671], got " + String(codeIn)));
            }
            var w = cleanZero(Math.trunc(codeIn));
            if (((w < 24576) || (w >= 28672))) {
              throw new RangeError(("dqf.gravity_baseline.decode: expected BX1 word in [24576..28671], got " + String(codeIn)));
            }
            var bits = (w & 4095);
            var dk = (bits & 7);
            var cy = ((((bits) >>> 0) >>> (3)) & 3);
            var fr = ((((bits) >>> 0) >>> (5)) & 3);
            var fl = ((((bits) >>> 0) >>> (7)) & 3);
            var gm = ((((bits) >>> 0) >>> (9)) & 7);
            var floorBps = ((fl === 0) ? 0 : ((fl === 1) ? 2000 : ((fl === 2) ? 2426 : 3000)));
            return { "code": w, "doubleKickMode": dk, "doubleKickName": DOUBLE_KICK_NAMES_8[dk], "chorusCymbalEnergy": cy, "chorusCymbalName": CHORUS_CYMBAL_NAMES_4[cy], "partFreedomLevel": fr, "interestFloorMode": fl, "interestFloorBps": floorBps, "generatorMask3": gm };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L181 [= MESH] */
            var code16 = (((typeof (codeOrSpec)) === "number") ? cleanZero(Math.trunc(codeOrSpec)) : encodeBx12(codeOrSpec));
            decodeBx12(code16);
            var tag = crc16Bx1(code16);
            var u32 = (((((((code16 & 65535)) | 0) << (16)) | (tag & 65535))) >>> 0);
            return ("BX1" + toHex8Upper(u32));
          }
          function unpackAndHealPatchHex(rawHex) {
            /* @dqf:L190 [= MESH] */
            var clean = String((rawHex || "")).trim().toUpperCase();
            if ((clean.slice(0, 2) === "0X")) {
              clean = clean.slice(2);
            }
            if ((clean.indexOf("BX1") === 0)) {
              clean = clean.slice(3);
            }
            if ((!isHex8UpperBx(clean))) {
              throw new Error("BX1 patch expected BX1 + 8 hex digits");
            }
            var u32 = ((parseInt(clean, 16)) >>> 0);
            var w0 = ((((u32) >>> 0) >>> (16)) & 65535);
            var t0 = (u32 & 65535);
            if ((((w0 >= 24576) && (w0 < 28672)) && (crc16Bx1(w0) === t0))) {
              var d0 = decodeBx12(w0);
              return { "ok": true, "valid": 1, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": w0, "spec": d0, "decoded": d0, "hex": ("BX1" + toHex8Upper(u32)) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var mask = (((((1) | 0) << ((31 - bit)))) >>> 0);
              var cand = (((u32 ^ mask)) >>> 0);
              var cw = ((((cand) >>> 0) >>> (16)) & 65535);
              var ct = (cand & 65535);
              if ((((cw >= 24576) && (cw < 28672)) && (crc16Bx1(cw) === ct))) {
                var dc = decodeBx12(cw);
                return { "ok": true, "valid": 1, "healed": true, "healedBit": bit, "flippedBit": bit, "code": cw, "spec": dc, "decoded": dc, "hex": ("BX1" + toHex8Upper(cand)) };
              }
            }
            throw new Error("Unrecoverable multi-bit corruption in BX1 patch hex");
          }
          function getPresetById(pid) {
            /* @dqf:L222 [= MESH] */
            for (var i = 0; i < BASELINE_PRESETS_6.length; i++) {
              if ((BASELINE_PRESETS_6[i].id === pid)) {
                return BASELINE_PRESETS_6[i];
              }
            }
            return BASELINE_PRESETS_6[0];
          }
          function getPartBaselineContract(codeOrSpec, partName) {
            /* @dqf:L232 [= MESH] */
            var cfg = (((typeof (codeOrSpec)) === "number") ? decodeBx12(codeOrSpec) : decodeBx12(encodeBx12(codeOrSpec)));
            var p = String((partName || "lead"));
            var frScale = (5858 + (cfg.partFreedomLevel * 1380));
            var allowRhy = ((cfg.generatorMask3 & 1) !== 0);
            var allowTon = ((cfg.generatorMask3 & 2) !== 0);
            var allowArr = ((cfg.generatorMask3 & 4) !== 0);
            if ((p === "drum")) {
              return { "part": "drum", "allowDoubleKick": (allowRhy && (cfg.doubleKickMode !== 1)), "allowChorusCymbalLayer": (allowRhy && (cfg.chorusCymbalEnergy > 0)), "allowFillGenerator": allowArr, "encouragedSyncopationBps": Math.min(10000, cleanZero(Math.trunc(((frScale * 72)) / 100))) };
            }
            if ((p === "bass")) {
              return { "part": "bass", "allowWalkupPassing": (allowRhy && (cfg.partFreedomLevel >= 1)), "allowOctavePop": (allowRhy && (cfg.partFreedomLevel >= 2)), "lockKickDownbeatBps": (10000 - (cfg.partFreedomLevel * 800)), "encouragedMotionBps": Math.min(10000, cleanZero(Math.trunc(((frScale * 58)) / 100))) };
            }
            if ((p === "rhythm")) {
              return { "part": "rhythm", "allowLetRingArp": allowArr, "allow8BarChugRiser": allowArr, "allowToneFxMorph": allowTon, "encouragedAccentBps": Math.min(10000, cleanZero(Math.trunc(((frScale * 78)) / 100))) };
            }
            return { "part": "lead", "allowToneFxMorph": allowTon, "allowRegisterLift": allowArr, "allowGraceFlare": (allowRhy && (cfg.partFreedomLevel >= 1)), "encouragedHookGravityBps": (8200 - (cfg.partFreedomLevel * 600)) };
          }
          function verifyCompiledBrick() {
            for (var c = 24576; c < 28672; c++) {
              if (!((!(encodeBx12(decodeBx12(c)) !== c)))) return false;
            }
            var sample = encodeBx12(BASELINE_PRESETS_6[1].spec);
            var hx = packPatchHex(sample);
            var rawU = ((parseInt(hx.slice(3), 16)) >>> 0);
            for (var b = 0; b < 32; b++) {
              var bad = ("BX1" + toHex8Upper((((rawU ^ (((((1) | 0) << ((31 - b)))) >>> 0))) >>> 0)));
              var h = unpackAndHealPatchHex(bad);
              if (!((!(((!h.healed) || (h.healedBit !== b)) || (h.hex !== hx))))) return false;
            }
            var dc = getPartBaselineContract(sample, "drum");
            if (!(Boolean(((dc && dc.allowDoubleKick) && dc.allowChorusCymbalLayer)))) return false;
            return true;
          }
          var _opsObj = {
            DOUBLE_KICK_NAMES_8: DOUBLE_KICK_NAMES_8,
            CHORUS_CYMBAL_NAMES_4: CHORUS_CYMBAL_NAMES_4,
            BASELINE_PRESETS_6: BASELINE_PRESETS_6,
            encodeBx12: encodeBx12,
            decodeBx12: decodeBx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            getPartBaselineContract: getPartBaselineContract
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeBx12,
            decode: decodeBx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_generators);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.part_generators",
        kind: "stepper",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape", "dqf.gravity_baseline"],
        legacyAlias: "partGenerators",
        pins: { in: "part_gen_frame", out: "part_gen_frame" },
        doc: {
          summary: "10-dimension reversible zero-float studio generator suite (Rhythm, Tone+FX, Percussive/Double-Kick Triplets/Chorus Cymbals, Arrangement, Fill, Accent, TimeSig, Key, Progression, Tempo) governed by BX1 per-part gravity baselines.",
          in: "32-bit Weyl generator seed + BX1 baseline code + section/genre context",
          out: "Deterministic zero-float generator schedules, DX1/FX1 tone morphs, twin-pedal double-kick triplet bursts & chorus cymbal energy layers",
          rosettaRef: ["KERNEL", "L02", "S17", "S38"],
          specRef: "PROC-AUDIO-STUDIO",
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)", "Invertible stepRev(stepFwd(seed)) === seed via dqf.prng_weyl across all 32-bit states"]
        },
        datum: function () { return 2654435769; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var l02Port = ports["dqf.l02_tape"];
          var bxPort = ports["dqf.gravity_baseline"];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var CEIL_SQ53 = 94906265;
          var STUDIO_KEYS_17 = [110, 117, 124, 132, 139, 147, 156, 165, 176, 185, 198, 208, 220, 234, 264, 297, 440];
          var METERS_6 = ["4_4", "3_4", "6_8", "7_8", "5_4", "12_8"];
          function genRhythm(seedU32, barLenIn, freedomIn) {
            /* @dqf:L297 [= MESH] */
            var h = prngPort.ops.mixU32(((seedU32) >>> 0));
            var barLen = Math.max(4, Math.min(16, cleanZero(Math.trunc((barLenIn || 8)))));
            var fr = Math.max(0, Math.min(3, cleanZero(Math.trunc(((freedomIn === undefined) ? 1 : freedomIn)))));
            var pocket8 = ((((((h) >>> 0) >>> (3)) & 126) | 129) & 255);
            if ((fr === 0)) {
              pocket8 = 181;
            }
            var amm = prngPort.ops.buildAmmannWord((2 + (fr & 1)));
            var accentMask = 1;
            for (var p = 1; p < barLen; p++) {
              if (amm[((p + (h & 7)) % amm.length)]) {
                accentMask = (accentMask | (((1) | 0) << (p)));
              }
            }
            return { "pocket8": pocket8, "accentMask": accentMask, "syncopateBass": Boolean(((fr >= 1) && (((((h) >>> 0) >>> (11)) & 1) === 1))) };
          }
          function genTone(seedU32, baseDistCode13, baseFxCode12, secKindIn, bxCode12) {
            /* @dqf:L316 [= MESH] */
            var bx = bxPort.ops.decodeBx12((((bxCode12 >= 24576) && (bxCode12 < 28672)) ? bxCode12 : 25488));
            var dCode = (((baseDistCode13 >= 4096) && (baseDistCode13 < 8192)) ? cleanZero(Math.trunc(baseDistCode13)) : 7082);
            var fCode = (((baseFxCode12 >= 8192) && (baseFxCode12 < 10240)) ? cleanZero(Math.trunc(baseFxCode12)) : 9013);
            if (((bx.generatorMask3 & 2) === 0)) {
              return { "distCode13": dCode, "fxCode12": fCode, "phaserMode": 0 };
            }
            var sec = String((secKindIn || "verse1"));
            var h = prngPort.ops.mixU32((((seedU32 ^ 1513922103)) >>> 0));
            var dBits = (dCode & 4095);
            var topo = (dBits & 7);
            var drv = ((((dBits) >>> 0) >>> (3)) & 7);
            var mid = ((((dBits) >>> 0) >>> (6)) & 3);
            var cab = ((((dBits) >>> 0) >>> (8)) & 3);
            var cmp = ((((dBits) >>> 0) >>> (10)) & 3);
            var fBits = (fCode & 2047);
            var cho = (fBits & 3);
            var dlySub = ((((fBits) >>> 0) >>> (2)) & 7);
            var dlyMix = ((((fBits) >>> 0) >>> (5)) & 3);
            var lim = ((((fBits) >>> 0) >>> (7)) & 3);
            var rtg = ((((fBits) >>> 0) >>> (9)) & 3);
            if ((((sec === "intro") || (sec === "verse1")) || (sec === "breakdown"))) {
              drv = Math.min(2, drv);
              if (((cho === 0) && (bx.partFreedomLevel >= 1))) {
                cho = (1 + (h & 1));
              }
            } else if (((sec === "bridge") || (sec === "climax"))) {
              drv = Math.min(7, (drv + 1));
              mid = Math.min(3, (mid + 1));
              if (((dlySub === 0) && (bx.partFreedomLevel >= 1))) {
                dlySub = 5;
                dlyMix = 1;
              }
            } else if ((sec.indexOf("chorus") === 0)) {
              drv = Math.max(4, drv);
              cmp = Math.max(2, cmp);
            }
            var nextDist = (4096 | ((((topo | (((drv) | 0) << (3))) | (((mid) | 0) << (6))) | (((cab) | 0) << (8))) | (((cmp) | 0) << (10))));
            var nextFx = (8192 | ((((cho | (((dlySub) | 0) << (2))) | (((dlyMix) | 0) << (5))) | (((lim) | 0) << (7))) | (((rtg) | 0) << (9))));
            var phaserM = (((sec === "bridge") && (bx.partFreedomLevel >= 2)) ? (1 + (h & 1)) : 0);
            return { "distCode13": nextDist, "fxCode12": nextFx, "phaserMode": phaserM };
          }
          function genPercussiveBarPlan(optsIn) {
            /* @dqf:L360 [= MESH] */
            var o = (optsIn || {});
            var bx = (((((typeof (o.baselineCode12)) === "number") && (o.baselineCode12 >= 24576)) && (o.baselineCode12 < 28672)) ? bxPort.ops.decodeBx12(o.baselineCode12) : bxPort.ops.decodeBx12(25488));
            var barPulses = Math.max(4, cleanZero(Math.trunc((o.barPulses || 8))));
            var barIdx = Math.max(0, cleanZero(Math.trunc((o.barIdx || 0))));
            var sec = String((o.secKind || "verse1"));
            var isLoud = Boolean(o.isLoud);
            var isSecEntry = Boolean(o.isSecEntry);
            var isBarEnd = Boolean((o.isFillBar || ((barIdx & 3) === 3)));
            var gid = String((o.genreId || "grunge_seattle"));
            var bpm = Math.max(40, Math.min(800, cleanZero(Math.trunc((o.bpm || 124)))));
            var dkMode = bx.doubleKickMode;
            if (((bx.generatorMask3 & 1) === 0)) {
              dkMode = 1;
            } else if ((dkMode === 0)) {
              if (((((((!isLoud) || (sec === "intro")) || (sec === "verse1")) || (sec === "verse2")) || (sec === "prechorus")) || (sec === "breakdown"))) {
                dkMode = 1;
              } else if ((gid === "grunge_sludge")) {
                dkMode = ((((sec === "bridge") || (sec === "climax")) || (sec === "chorus3")) ? (((barIdx & 1) === 0) ? 3 : 4) : 2);
              } else if ((gid === "grunge_odd7")) {
                dkMode = ((((sec === "bridge") || (sec === "climax")) || (sec === "chorus3")) ? 5 : 1);
              } else if ((((gid === "staind_baritone") || (gid === "apc_duplex12")) && (((sec === "climax") || (sec === "bridge")) || ((sec === "chorus3") && isBarEnd)))) {
                dkMode = 6;
              } else {
                dkMode = 1;
              }
            } else if (((dkMode === 6) && (!isLoud))) {
              dkMode = 1;
            }
            var doubleKickHits = [];
            var barIn4 = (barIdx & 3);
            var allowKickTriplet = (bpm <= 148);
            if (((dkMode > 1) && (bpm <= 210))) {
              var midSnareP = cleanZero(Math.trunc((barPulses) / 2));
              var lateSnareP = Math.max(2, (barPulses - 2));
              if (((dkMode === 2) || (dkMode === 7))) {
                var preP = Math.max(1, (lateSnareP - 1));
                if (((barIn4 === 0) || (barIn4 === 2))) {
                  doubleKickHits.push({ "relPulse": 0, "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": (isLoud ? 57 : 48) });
                  doubleKickHits.push({ "relPulse": preP, "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": (isLoud ? 56 : 47) });
                } else if (((barIn4 === 3) || isBarEnd)) {
                  doubleKickHits.push({ "relPulse": Math.max(1, (barPulses - 2)), "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": 56 });
                  doubleKickHits.push({ "relPulse": (barPulses - 1), "subNumer": 0, "subDenom": 2, "rightFoot": false, "velPct": 59 });
                  doubleKickHits.push({ "relPulse": (barPulses - 1), "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": 62 });
                } else {
                  doubleKickHits.push({ "relPulse": preP, "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": (isLoud ? 54 : 46) });
                }
              }
              if (((dkMode === 3) || (dkMode === 7))) {
                if (((!allowKickTriplet) || (((barIn4 === 2) && (dkMode === 3)) && (barPulses >= 8)))) {
                  doubleKickHits.push({ "relPulse": 0, "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": 58 });
                  doubleKickHits.push({ "relPulse": 1, "subNumer": 0, "subDenom": 2, "rightFoot": false, "velPct": 60 });
                  doubleKickHits.push({ "relPulse": 1, "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": 57 });
                } else {
                  var tripP = (isBarEnd ? Math.max(1, (barPulses - 2)) : Math.max(1, (midSnareP - 1)));
                  doubleKickHits.push({ "relPulse": tripP, "subNumer": 0, "subDenom": 3, "rightFoot": false, "velPct": (isLoud ? 62 : 54) });
                  doubleKickHits.push({ "relPulse": tripP, "subNumer": 1, "subDenom": 3, "rightFoot": true, "velPct": (isLoud ? 57 : 49) });
                  doubleKickHits.push({ "relPulse": tripP, "subNumer": 2, "subDenom": 3, "rightFoot": false, "velPct": (isLoud ? 60 : 52) });
                }
                if ((((allowKickTriplet && (dkMode === 7)) && (barPulses >= 8)) && ((barIdx & 1) === 1))) {
                  var tripP2 = (barPulses - 1);
                  doubleKickHits.push({ "relPulse": tripP2, "subNumer": 1, "subDenom": 3, "rightFoot": true, "velPct": 58 });
                  doubleKickHits.push({ "relPulse": tripP2, "subNumer": 2, "subDenom": 3, "rightFoot": false, "velPct": 61 });
                }
              } else if ((dkMode === 4)) {
                var galSlots = ((barPulses >= 8) ? ((barIn4 === 3) ? [0, 3, 5, 7] : [0, 3, 5]) : [0, Math.max(1, (barPulses - 2))]);
                for (var gi = 0; gi < galSlots.length; gi++) {
                  var gp = galSlots[gi];
                  if ((gp < barPulses)) {
                    doubleKickHits.push({ "relPulse": gp, "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": 55 });
                  }
                }
              } else if ((dkMode === 5)) {
                var ammW = prngPort.ops.AMMANN_239;
                for (var ap = 0; ap < barPulses; ap++) {
                  if ((ammW[(((barIdx * barPulses) + ap) % 32)] && ((ap % 3) === 1))) {
                    if (allowKickTriplet) {
                      doubleKickHits.push({ "relPulse": ap, "subNumer": 1, "subDenom": 3, "rightFoot": true, "velPct": 55 });
                      doubleKickHits.push({ "relPulse": ap, "subNumer": 2, "subDenom": 3, "rightFoot": false, "velPct": 58 });
                    } else {
                      doubleKickHits.push({ "relPulse": ap, "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": 56 });
                    }
                  }
                }
              } else if (((dkMode === 6) && isLoud)) {
                var chTripP = (barPulses - 1);
                if ((allowKickTriplet && (isBarEnd || (barIn4 === 3)))) {
                  doubleKickHits.push({ "relPulse": chTripP, "subNumer": 1, "subDenom": 3, "rightFoot": true, "velPct": 58 });
                  doubleKickHits.push({ "relPulse": chTripP, "subNumer": 2, "subDenom": 3, "rightFoot": false, "velPct": 62 });
                } else if ((isBarEnd || ((barIdx & 1) === 1))) {
                  doubleKickHits.push({ "relPulse": chTripP, "subNumer": 1, "subDenom": 2, "rightFoot": true, "velPct": 56 });
                }
              }
            }
            var cyEnergy = (((bx.generatorMask3 & 1) !== 0) ? bx.chorusCymbalEnergy : 0);
            var dualEntryCrash = Boolean(((isLoud && isSecEntry) && (cyEnergy >= 1)));
            var extraCymbalHits = [];
            var chorusSizzleMode = "standard";
            if ((isLoud && (cyEnergy >= 1))) {
              chorusSizzleMode = (((((sec === "chorus2") || (sec === "chorus3")) || (sec === "climax")) || (cyEnergy === 3)) ? "ride_and_open_shimmer" : "sloshy_open_hats");
              if ((((cyEnergy >= 2) && (!isSecEntry)) && ((barIdx & 3) === 2))) {
                extraCymbalHits.push({ "relPulse": 0, "kind": "crash_accent", "velPct": 48 });
              }
              if ((((cyEnergy === 3) && (barPulses >= 8)) && ((barIdx & 1) === 1))) {
                extraCymbalHits.push({ "relPulse": Math.min((barPulses - 2), 5), "kind": "crash_accent", "velPct": 44 });
              }
            }
            var tribalTomHits = [];
            var useTribalPocket = Boolean(((bpm <= 148) && (((dkMode === 7) && (!isLoud)) || ((dkMode === 5) && (sec === "breakdown")))));
            if (useTribalPocket) {
              tribalTomHits.push({ "relPulse": Math.min((barPulses - 1), 3), "subNumer": 0, "subDenom": 1, "kind": "tom_lo", "velPct": 46 });
              if (((barPulses >= 8) && ((barIdx & 1) === 1))) {
                tribalTomHits.push({ "relPulse": 7, "subNumer": 0, "subDenom": 1, "kind": "tom_mid", "velPct": 44 });
              }
            } else if ((((((((((dkMode === 1) && ((bx.generatorMask3 & 1) !== 0)) && (bpm <= 164)) && (barPulses >= 7)) && (!o.isFillBar)) && (sec !== "intro")) && (sec !== "outro")) && (gid !== "synth_outrun")) && (gid !== "chip_arcade"))) {
              if (((barIn4 === 0) || (barIn4 === 2))) {
                if (((bpm <= 152) && (isLoud || (barIn4 === 2)))) {
                  tribalTomHits.push({ "relPulse": 1, "subNumer": 1, "subDenom": 2, "kind": "kick", "velPct": (isLoud ? 52 : 44) });
                } else {
                  tribalTomHits.push({ "relPulse": 1, "subNumer": 1, "subDenom": 2, "kind": "ghost", "velPct": (isLoud ? 30 : 26) });
                }
              } else {
                tribalTomHits.push({ "relPulse": 3, "subNumer": 1, "subDenom": 2, "kind": "ghost", "velPct": (isLoud ? 32 : 27) });
              }
            }
            return { "doubleKickMode": dkMode, "doubleKickHits": doubleKickHits, "tribalTomHits": tribalTomHits, "dualEntryCrash": dualEntryCrash, "chorusSizzleMode": chorusSizzleMode, "extraCymbalHits": extraCymbalHits };
          }
          function genArrangement(seedU32, secKindIn, freedomIn) {
            /* @dqf:L489 [= MESH] */
            var h = prngPort.ops.mixU32((((seedU32 ^ 2246822519)) >>> 0));
            var fr = Math.max(0, Math.min(3, cleanZero(Math.trunc(((freedomIn === undefined) ? 1 : freedomIn)))));
            var sec = String((secKindIn || "verse1"));
            var arpMode = ((sec === "breakdown") ? 3 : ((fr === 0) ? 1 : (1 + (h % 6))));
            return { "verseArpMode": arpMode, "phraseArc8Mode": ((fr >= 2) ? 2 : 0), "chugBuildLevel": Math.min(3, (1 + fr)) };
          }
          function genFill(seedU32, secIdx, totalSecs, leadsIntoLoud) {
            /* @dqf:L498 [= MESH] */
            var h = prngPort.ops.mixU32((((seedU32 + (secIdx * 2654435769))) >>> 0));
            if ((((secIdx + 2) >= totalSecs) && leadsIntoLoud)) {
              return 7;
            }
            var loudPool = [0, 4, 5, 1, 3, 7];
            var midPool = [6, 2, 4, 0];
            return (leadsIntoLoud ? loudPool[(h % loudPool.length)] : midPool[(h % midPool.length)]);
          }
          function genAccent(seedU32, barPulses, timeSigIn) {
            /* @dqf:L509 [= MESH] */
            var len = Math.max(4, cleanZero(Math.trunc((barPulses || 8))));
            var ts = String((timeSigIn || "4_4"));
            var curveQ10 = [];
            for (var p = 0; p < len; p++) {
              var isStrong = ((p === 0) || ((ts === "7_8") ? ((p === 3) || (p === 5)) : ((ts === "6_8") ? (p === 3) : (((p & 3) === 0) || (p === 3)))));
              curveQ10.push((isStrong ? 980 : (((p & 1) === 0) ? 860 : 770)));
            }
            return curveQ10;
          }
          function genTimeSig(seedU32, genreDrumGroove, freedomIn) {
            /* @dqf:L521 [= MESH] */
            if ((genreDrumGroove === 6)) {
              return "12_8";
            }
            if ((genreDrumGroove === 3)) {
              return "7_8";
            }
            var fr = Math.max(0, Math.min(3, cleanZero(Math.trunc((freedomIn || 0)))));
            if ((fr <= 1)) {
              return "4_4";
            }
            var h = prngPort.ops.mixU32(((seedU32) >>> 0));
            return METERS_6[(h % ((fr === 2) ? 4 : METERS_6.length))];
          }
          function genKey(seedU32, lowBaritone) {
            /* @dqf:L537 [= MESH] */
            var h = prngPort.ops.mixU32(((seedU32) >>> 0));
            var pool = (lowBaritone ? STUDIO_KEYS_17.slice(0, 7) : STUDIO_KEYS_17.slice(3, 13));
            return pool[(h % pool.length)];
          }
          function genProgression(seedU32) {
            /* @dqf:L544 [= MESH] */
            var h = prngPort.ops.mixU32((((seedU32 ^ 3266489917)) >>> 0));
            var a = (-((h & 31) + 7));
            var b = ((((((h) >>> 0) >>> (6)) & 1) ? 1 : (-1)) * (((((h) >>> 0) >>> (7)) & 23) + 5));
            if ((Math.abs(a) === Math.abs(b))) {
              a -= 2;
            }
            var tr = l02Port.ops.encodeFull(a, b, false);
            return { "seed": [a, b], "lRad": tr.lRad };
          }
          function genTempo(seedU32, baseBpmIn, freedomIn) {
            /* @dqf:L556 [= MESH] */
            var base = Math.max(40, Math.min(800, cleanZero(Math.trunc((baseBpmIn || 124)))));
            var fr = Math.max(0, Math.min(3, cleanZero(Math.trunc((freedomIn || 1)))));
            var h = prngPort.ops.mixU32((((seedU32 ^ 668265263)) >>> 0));
            var span = (fr * 8);
            var delta = ((span > 0) ? ((h % ((span * 2) + 1)) - span) : 0);
            return Math.max(40, Math.min(800, (base + delta)));
          }
          function stepPartGenFwd(u32) {
            /* @dqf:L566 [= MESH] */
            return prngPort.stepFwd(((u32) >>> 0));
          }
          function stepPartGenRev(u32) {
            /* @dqf:L571 [= MESH] */
            return prngPort.stepRev(((u32) >>> 0));
          }
          function verifyCompiledBrick() {
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((!(prngPort.stepRev(s1) !== s0)))) return false;
            var bxTrip = bxPort.ops.encodeBx12({ "doubleKickMode": 3, "chorusCymbalEnergy": 2, "partFreedomLevel": 2, "interestFloorMode": 2, "generatorMask3": 7 });
            var pPlan = genPercussiveBarPlan({ "baselineCode12": bxTrip, "barPulses": 8, "barIdx": 3, "secKind": "chorus1", "isLoud": true, "isSecEntry": true, "bpm": 124 });
            var hasTriplet = false;
            for (var i = 0; i < pPlan.doubleKickHits.length; i++) {
              if ((pPlan.doubleKickHits[i].subDenom === 3)) {
                hasTriplet = true;
              }
            }
            var tMorph = genTone(s1, 7082, 9013, "bridge", bxTrip);
            if (!(Boolean(((((((((((hasTriplet && pPlan.dualEntryCrash) && (tMorph.distCode13 >= 4096)) && (tMorph.distCode13 < 8192)) && (tMorph.fxCode12 >= 8192)) && (tMorph.fxCode12 < 10240)) && (genKey(s1, true) >= 110)) && (genTempo(s1, 124, 2) >= 40)) && (SAMPLE_RATE === 48000)) && (INT24_MAX === 8388607)) && (CEIL_SQ53 === 94906265))))) return false;
            return true;
          }
          var _opsObj = {
            genRhythm: genRhythm,
            genTone: genTone,
            genPercussiveBarPlan: genPercussiveBarPlan,
            genArrangement: genArrangement,
            genFill: genFill,
            genAccent: genAccent,
            genTimeSig: genTimeSig,
            genKey: genKey,
            genProgression: genProgression,
            genTempo: genTempo
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepPartGenFwd,
            stepRev: stepPartGenRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_generators);
    })();

    return DQF;
  }

  install_music_generators._dqfInstallId = "install_music_generators";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_generators);
  }
  if (root && root.DQF) {
    root.DQF.install_music_generators = install_music_generators;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_generators: install_music_generators };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
