/* @dqf-generated-from src/dqf/music_interest.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_interest.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_interest.cart.dqf
 * Bricks (2): dqf.channel_interest, dqf.interest_scanner
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_interest(DQF) {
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
        id: "dqf.channel_interest",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.s20_damper", "dqf.prng_weyl"],
        legacyAlias: "channelInterest",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit Multi-Channel Interest & S20 Preference Learning Cartridge (IX1 61440..65535): controls Rhythm/Groove, Chord/Tone Motion, Melody/Hook, Section Arrangement/Contrast, and Fill Intensity (0..3 each) coupled to Bennett-reversible S20 squeeze-film +/- listener ratings across Band, Drums, Bass, Rhythm Gtr 1, and Lead Gtr 2.",
          in: "12-bit IX1 descriptor [61440..65535], spec { rhythmLevel, chordToneLevel, melodyHookLevel, arrangementLevel, fillLevel, learnCoupling }, or listener vote { vote, axis, part, secKind, barInterestBps }",
          out: "Bijective IX1 code + 32/32 1-bit self-healing IX1XXXXXXXX patch hex + S20-biased channel levels + Chiral16-sealed [DQF-IX1-FEEDBACK] training packet",
          rosettaRef: ["KERNEL", "L01", "S20", "S38"],
          title: "12-Bit 5-Channel Interest Mixer & S20 Ear-Trainer Learning Cartridge (IX1)",
          specRef: "PROC-AUDIO-STUDIO",
          patch: {"prefix": "IX1", "base": 61440, "span": 4096, "fields": [["rhythmLevel", 2], ["chordToneLevel", 2], ["melodyHookLevel", 2], ["arrangementLevel", 2], ["fillLevel", 2], ["learnCoupling", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, DOM == 0 (Worker-safe).", "Echo code: w on decodeIx12 (CLASS-17), maintain 4096-state bijection across [61440..65535], and repair all 32/32 MSB-first 1-bit IX1 flips.", "Bound all S20 preference accumulators strictly inside (-1,1) == 4142 bps and preserve Bennett stepRev reversibility (Rosetta S20/S38)."]
        },
        uiSpec: {"title": "IX1 5-Channel Interest Mixer & S20 Auto-Learn", "patchPrefix": "IX1", "socketKind": "music_shaper", "controls": [{"key": "rhythmLevel", "label": "1. Rhythm & Groove", "kind": "select", "def": 2, "options": [[0, "0: Straight Tight"], [1, "1: Pocket Walk"], [2, "2: Dotted Groove"], [3, "3: Cranked Sync"]]}, {"key": "chordToneLevel", "label": "2. Chords & Tone", "kind": "select", "def": 2, "options": [[0, "0: Pure Triads"], [1, "1: Sus/Add9 Color"], [2, "2: Strum+Arp Move"], [3, "3: Cranked Voicing"]]}, {"key": "melodyHookLevel", "label": "3. Melody & Hook", "kind": "select", "def": 2, "options": [[0, "0: Minimal Motif"], [1, "1: Call & Resp"], [2, "2: Singing Hooks"], [3, "3: Cranked Flares"]]}, {"key": "arrangementLevel", "label": "4. Arrangement Arch", "kind": "select", "def": 2, "options": [[0, "0: Steady Loop"], [1, "1: Basic V->C"], [2, "2: V1->V2 + HookMem"], [3, "3: Dramatic Drops"]]}, {"key": "fillLevel", "label": "5. Fills & Pickups", "kind": "select", "def": 2, "options": [[0, "0: Minimal"], [1, "1: Section Ends"], [2, "2: Studio Fills"], [3, "3: Arena Showcase"]]}, {"key": "learnCoupling", "label": "6. S20 Auto-Learn", "kind": "select", "def": 2, "options": [[0, "0: Manual Locked"], [1, "1: Gentle +-1"], [2, "2: Active Trainer"], [3, "3: Bold Explore"]]}]},
        datum: function () { return {"rhythmLevel": 2, "chordToneLevel": 2, "melodyHookLevel": 2, "arrangementLevel": 2, "fillLevel": 2, "learnCoupling": 2}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var s20Port = ports["dqf.s20_damper"];
          var prngPort = ports["dqf.prng_weyl"];
          var CEIL_SQ53 = 94906265;
          var IX1_BASE = 61440;
          var IX1_SPAN = 4096;
          var IX1_LIMIT = 65536;
          var IX1_CRC_XOR = 63127;
          var IX_PRESETS_6 = [{"id": "dynamic_studio_band", "label": "Dynamic Studio Album (Balanced 5-Ch Interest + Active S20 Learn)", "spec": {"rhythmLevel": 2, "chordToneLevel": 2, "melodyHookLevel": 2, "arrangementLevel": 2, "fillLevel": 2, "learnCoupling": 2}}, {"id": "riff_and_hook_showcase", "label": "Riff & Hook Showcase (Soaring Melody + Vivid Verse->Chorus Contrast)", "spec": {"rhythmLevel": 2, "chordToneLevel": 2, "melodyHookLevel": 3, "arrangementLevel": 3, "fillLevel": 2, "learnCoupling": 2}}, {"id": "storyteller_verse_build", "label": "Storyteller Verse Build (Rich Chord Motion + 4-Bar Arch + Tasteful Fills)", "spec": {"rhythmLevel": 1, "chordToneLevel": 3, "melodyHookLevel": 2, "arrangementLevel": 3, "fillLevel": 1, "learnCoupling": 2}}, {"id": "cranked_arena_energy", "label": "Cranked Arena Showcase (High Syncopation, Flares, Harmonies & Fills)", "spec": {"rhythmLevel": 3, "chordToneLevel": 3, "melodyHookLevel": 3, "arrangementLevel": 3, "fillLevel": 3, "learnCoupling": 2}}, {"id": "tight_pocket_minimal", "label": "Tight Pocket Band (Locked Straight Groove, Sparse Lead, Clean Fills)", "spec": {"rhythmLevel": 1, "chordToneLevel": 1, "melodyHookLevel": 1, "arrangementLevel": 2, "fillLevel": 1, "learnCoupling": 1}}, {"id": "manual_flat_baseline", "label": "Manual Locked Baseline (Bypass Auto-Learn Nudges \u2022 Pure Manual Dials)", "spec": {"rhythmLevel": 1, "chordToneLevel": 1, "melodyHookLevel": 1, "arrangementLevel": 1, "fillLevel": 1, "learnCoupling": 0}}];
          function cleanZeroInt(x) {
            /* @dqf:L115 [= MESH] */
            return ((x === 0) ? 0 : x);
          }
          function clampIxInt(v, lo, hi) {
            /* @dqf:L120 [= MESH] */
            var n = cleanZero(Math.trunc((Number(v) || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : n));
          }
          function keepAlphaNumUpperIx(raw) {
            /* @dqf:L126 [= MESH] */
            var s = String((raw || "")).trim().toUpperCase();
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90)))) {
                out += s.charAt(i);
              }
            }
            return out;
          }
          function isHex8UpperIx(s) {
            /* @dqf:L139 [= MESH] */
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
          function isHex4CiIx(s) {
            /* @dqf:L153 [= MESH] */
            if (((!s) || (s.length !== 4))) {
              return false;
            }
            for (var i = 0; i < 4; i++) {
              var cc = s.charCodeAt(i);
              if ((!((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))) || ((cc >= 97) && (cc <= 102))))) {
                return false;
              }
            }
            return true;
          }
          function stripCrLfPipeIx(raw) {
            /* @dqf:L167 [= MESH] */
            var s = String((raw || ""));
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc !== 10) && (cc !== 13)) && (cc !== 124))) {
                out += s.charAt(i);
              }
            }
            return out;
          }
          function keepSafeIdCharsIx(raw) {
            /* @dqf:L180 [= MESH] */
            var s = String((raw || ""));
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95)) || (cc === 45))) {
                out += s.charAt(i);
              }
            }
            return out;
          }
          function collapseCrLfToSpaceIx(raw) {
            /* @dqf:L193 [= MESH] */
            var s = String((raw || ""));
            var out = "";
            var inBr = false;
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((cc === 10) || (cc === 13))) {
                if ((!inBr)) {
                  out += " ";
                  inBr = true;
                }
              } else {
                out += s.charAt(i);
                inBr = false;
              }
            }
            return out;
          }
          function startsWithDigitsPipeIx(ln) {
            /* @dqf:L213 [= MESH] */
            if (((!ln) || (ln.length < 2))) {
              return false;
            }
            var i = 0;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((i < ln.length)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.channel_interest: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var cc = ln.charCodeAt(i);
              if (((cc >= 48) && (cc <= 57))) {
                i += 1;
              } else {
                break;
              }
            }
            return (((i > 0) && (i < ln.length)) && (ln.charCodeAt(i) === 124));
          }
          function decodeIx12OrHex(codeOrHex) {
            /* @dqf:L230 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeIx12(codeOrHex);
          }
          function crc16Ix1(word16) {
            /* @dqf:L238 [= MESH] */
            var crc = 65535;
            var b0 = ((((word16) >>> 0) >>> (8)) & 255);
            var b1 = (word16 & 255);
            var bytes = [b0, b1];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((bytes[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                crc = (((crc & 32768) !== 0) ? (((((crc) | 0) << (1)) ^ 4129) & 65535) : ((((crc) | 0) << (1)) & 65535));
              }
            }
            return ((crc ^ IX1_CRC_XOR) & 65535);
          }
          function byteToHex2(v) {
            /* @dqf:L253 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function hex4(v) {
            /* @dqf:L259 [= MESH] */
            var h = (v & 65535).toString(16).toUpperCase();
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while ((h.length < 4)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.channel_interest: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              h = ("0" + h);
            }
            return h;
          }
          function computePacketTag16(strIn) {
            /* @dqf:L268 [= MESH] */
            var s = String((strIn || ""));
            var crc = 47806;
            for (var i = 0; i < s.length; i++) {
              crc = (crc ^ ((((s.charCodeAt(i) & 255)) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                crc = (((crc & 32768) !== 0) ? (((((crc) | 0) << (1)) ^ 4129) & 65535) : ((((crc) | 0) << (1)) & 65535));
              }
            }
            return ((crc ^ 21930) & 65535);
          }
          function encodeIx12(specIn) {
            /* @dqf:L281 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= IX1_BASE)) && (specIn < IX1_LIMIT))) {
              return cleanZeroInt(cleanZero(Math.trunc(specIn)));
            }
            var s = (specIn || {});
            var rL = clampIxInt(((s.rhythmLevel === undefined) ? 2 : s.rhythmLevel), 0, 3);
            var cL = clampIxInt(((s.chordToneLevel === undefined) ? 2 : s.chordToneLevel), 0, 3);
            var mL = clampIxInt(((s.melodyHookLevel === undefined) ? 2 : s.melodyHookLevel), 0, 3);
            var aL = clampIxInt(((s.arrangementLevel === undefined) ? 2 : s.arrangementLevel), 0, 3);
            var fL = clampIxInt(((s.fillLevel === undefined) ? 2 : s.fillLevel), 0, 3);
            var lC = clampIxInt(((s.learnCoupling === undefined) ? 2 : s.learnCoupling), 0, 3);
            var pay = (((((rL | (((cL) | 0) << (2))) | (((mL) | 0) << (4))) | (((aL) | 0) << (6))) | (((fL) | 0) << (8))) | (((lC) | 0) << (10)));
            return cleanZeroInt((IX1_BASE | pay));
          }
          function decodeIx12(codeIn) {
            /* @dqf:L297 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("dqf.channel_interest.decodeIx12: expected 61440..65535, got " + String(codeIn)));
            }
            var w = cleanZero(Math.trunc(codeIn));
            if (((w < IX1_BASE) || (w >= IX1_LIMIT))) {
              throw new RangeError(("dqf.channel_interest.decodeIx12: expected 61440..65535, got " + codeIn));
            }
            var pay = (w - IX1_BASE);
            return { "code": w, "rhythmLevel": (pay & 3), "chordToneLevel": ((((pay) >>> 0) >>> (2)) & 3), "melodyHookLevel": ((((pay) >>> 0) >>> (4)) & 3), "arrangementLevel": ((((pay) >>> 0) >>> (6)) & 3), "fillLevel": ((((pay) >>> 0) >>> (8)) & 3), "learnCoupling": ((((pay) >>> 0) >>> (10)) & 3) };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L310 [= MESH] */
            var c = encodeIx12(codeOrSpec);
            var tag = crc16Ix1(c);
            return (((("IX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function unpackAndHealPatchHex(hexIn) {
            /* @dqf:L317 [= MESH] */
            var s = keepAlphaNumUpperIx(hexIn);
            if ((s.slice(0, 3) === "IX1")) {
              s = s.slice(3);
            }
            if ((!isHex8UpperIx(s))) {
              throw new Error("Invalid IX1 patch hex (expected IX1 + 8 hex digits).");
            }
            var bytes = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              bytes[i] = parseInt(s.slice((i * 2), ((i * 2) + 2)), 16);
            }
            var c0 = (((((bytes[0]) | 0) << (8)) | bytes[1]) & 65535);
            var t0 = (((((bytes[2]) | 0) << (8)) | bytes[3]) & 65535);
            if ((((c0 >= IX1_BASE) && (c0 < IX1_LIMIT)) && (crc16Ix1(c0) === t0))) {
              var dec0 = decodeIx12(c0);
              return { "ok": true, "valid": 1, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": c0, "spec": dec0, "decoded": dec0, "hex": packPatchHex(c0) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(bytes);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var cm = (((((mut[0]) | 0) << (8)) | mut[1]) & 65535);
              var tm = (((((mut[2]) | 0) << (8)) | mut[3]) & 65535);
              if ((((cm >= IX1_BASE) && (cm < IX1_LIMIT)) && (crc16Ix1(cm) === tm))) {
                var decM = decodeIx12(cm);
                return { "ok": true, "valid": 1, "healed": true, "healedBit": bit, "flippedBit": bit, "code": cm, "spec": decM, "decoded": decM, "hex": packPatchHex(cm) };
              }
            }
            throw new Error("Unrecoverable multi-bit corruption in IX1 patch hex.");
          }
          function getPresetById(idIn) {
            /* @dqf:L349 [= MESH] */
            var s = String((idIn || ""));
            for (var i = 0; i < IX_PRESETS_6.length; i++) {
              if ((IX_PRESETS_6[i].id === s)) {
                return IX_PRESETS_6[i];
              }
            }
            return IX_PRESETS_6[0];
          }
          function createEmptyTasteState(frameIn) {
            /* @dqf:L360 [= MESH] */
            return { "version": 1, "voteCount": 0, "posCount": 0, "negCount": 0, "mutationSaltU32": 0, "s20": { "rhythm": [0, 0], "chordTone": [0, 0], "melodyHook": [0, 0], "arrangement": [0, 0], "fill": [0, 0] }, "partBias": { "band": [0, 0, 0], "drums": [0, 0, 0], "bass": [0, 0, 0], "rhythm1": [0, 0, 0], "lead2": [0, 0, 0], "harm": [0, 0, 0], "vocals": [0, 0, 0] }, "secBias": { "intro": [0, 0, 0], "verse": [0, 0, 0], "chorus": [0, 0, 0], "bridge": [0, 0, 0], "outro": [0, 0, 0] }, "log": [] };
          }
          function normalizeSecBucket(secKindIn) {
            /* @dqf:L365 [= MESH] */
            var sk = String((secKindIn || "song")).toLowerCase();
            if ((sk.indexOf("intro") === 0)) {
              return "intro";
            }
            if ((((sk.indexOf("verse") === 0) || (sk === "prechorus")) || (sk === "breakdown"))) {
              return "verse";
            }
            if ((((sk.indexOf("chorus") === 0) || (sk === "postchorus")) || (sk === "climax"))) {
              return "chorus";
            }
            if ((sk.indexOf("bridge") === 0)) {
              return "bridge";
            }
            if ((sk.indexOf("outro") === 0)) {
              return "outro";
            }
            return "verse";
          }
          function normalizePartId(partIn) {
            /* @dqf:L386 [= MESH] */
            var p = String((partIn || "band")).toLowerCase();
            if (((((((p === "drums") || (p === "bass")) || (p === "rhythm1")) || (p === "lead2")) || (p === "harm")) || (p === "vocals"))) {
              return p;
            }
            return "band";
          }
          function normalizeAxisId(axisIn) {
            /* @dqf:L395 [= MESH] */
            var a = String((axisIn || "tone")).toLowerCase();
            if (((a === "arr") || (a === "arrangement"))) {
              return "arr";
            }
            if (((a === "rhy") || (a === "rhythm"))) {
              return "rhy";
            }
            return "tone";
          }
          function s20PairToLevelDelta(pairIn, boldMode) {
            /* @dqf:L407 [= MESH] */
            var a = cleanZero(Math.trunc(((pairIn && pairIn[0]) || 0)));
            var b = cleanZero(Math.trunc(((pairIn && pairIn[1]) || 0)));
            if (((a === 0) && (b === 0))) {
              return 0;
            }
            var lim = (boldMode ? 2 : 1);
            if ((z2Port.ops.cmpZ2(a, b, 8, 0) >= 0)) {
              return lim;
            }
            if ((z2Port.ops.cmpZ2(a, b, 3, 0) >= 0)) {
              return 1;
            }
            if ((z2Port.ops.cmpZ2(a, b, (-8), 0) <= 0)) {
              return (-lim);
            }
            if ((z2Port.ops.cmpZ2(a, b, (-3), 0) <= 0)) {
              return (-1);
            }
            return 0;
          }
          function recordTasteVote__impulseForLevel(_ctx_recordTasteVote, lvl, sgn, bBps) {
            /* @dqf:L430 [= MESH] */
            if ((sgn > 0)) {
              return ((lvl >= 2) ? 10 : ((lvl === 0) ? (-8) : 6));
            }
            return (((lvl >= 3) || (bBps >= 3650)) ? (-20) : 20);
          }
          function recordTasteVote(stateIn, voteSpecIn) {
            /* @dqf:L438 [= MESH] */
            var _ctx_recordTasteVote = {};
            var base = ((stateIn && stateIn.s20) ? JSON.parse(JSON.stringify(stateIn)) : createEmptyTasteState());
            var v = (voteSpecIn || {});
            var sign = ((Number(v.vote) >= 0) ? 1 : (-1));
            var axis = normalizeAxisId(v.axis);
            var part = normalizePartId(v.part);
            var secB = normalizeSecBucket(v.secKind);
            var axisIdx = ((axis === "arr") ? 0 : ((axis === "tone") ? 1 : 2));
            var curIx = decodeIx12(((v.ixCode12 !== undefined) ? v.ixCode12 : IX1_BASE));
            var barBps = clampIxInt(((v.barInterestBps === undefined) ? 2600 : v.barInterestBps), 0, 10000);
            if ((axis === "rhy")) {
              base.s20.rhythm = s20Port.stepFwd({ "dc": base.s20.rhythm, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.rhythmLevel, sign, barBps) }).dc;
              if (((part === "drums") || (part === "band"))) {
                base.s20.fill = s20Port.stepFwd({ "dc": base.s20.fill, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.fillLevel, sign, barBps) }).dc;
              }
            } else if ((axis === "tone")) {
              if ((((part === "lead2") || (part === "harm")) || (part === "vocals"))) {
                base.s20.melodyHook = s20Port.stepFwd({ "dc": base.s20.melodyHook, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.melodyHookLevel, sign, barBps) }).dc;
              } else if (((part === "rhythm1") || (part === "bass"))) {
                base.s20.chordTone = s20Port.stepFwd({ "dc": base.s20.chordTone, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.chordToneLevel, sign, barBps) }).dc;
              } else {
                base.s20.chordTone = s20Port.stepFwd({ "dc": base.s20.chordTone, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.chordToneLevel, sign, barBps) }).dc;
                base.s20.melodyHook = s20Port.stepFwd({ "dc": base.s20.melodyHook, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.melodyHookLevel, sign, barBps) }).dc;
              }
            } else {
              base.s20.arrangement = s20Port.stepFwd({ "dc": base.s20.arrangement, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.arrangementLevel, sign, barBps) }).dc;
              if ((secB === "verse")) {
                base.s20.chordTone = s20Port.stepFwd({ "dc": base.s20.chordTone, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.chordToneLevel, sign, barBps) }).dc;
              } else if ((secB === "chorus")) {
                base.s20.melodyHook = s20Port.stepFwd({ "dc": base.s20.melodyHook, "amp": recordTasteVote__impulseForLevel(_ctx_recordTasteVote, curIx.melodyHookLevel, sign, barBps) }).dc;
              }
            }
            if ((!Array.isArray(base.partBias[part]))) {
              base.partBias[part] = [0, 0, 0];
            }
            base.partBias[part][axisIdx] = clampIxInt((base.partBias[part][axisIdx] + sign), (-12), 12);
            base.secBias[secB][axisIdx] = clampIxInt((base.secBias[secB][axisIdx] + sign), (-12), 12);
            base.voteCount = (cleanZero(Math.trunc((base.voteCount || 0))) + 1);
            if ((sign > 0)) {
              base.posCount = (cleanZero(Math.trunc((base.posCount || 0))) + 1);
            } else {
              base.negCount = (cleanZero(Math.trunc((base.negCount || 0))) + 1);
              base.mutationSaltU32 = prngPort.ops.mixU32((((((base.mutationSaltU32) >>> 0) ^ (((base.voteCount * 2654435761)) >>> 0))) >>> 0));
            }
            var row = { "seq": base.voteCount, "ts": stripCrLfPipeIx((v.isoTime || "2026-12-23T00:00:00Z")), "vote": sign, "axis": axis, "part": part, "sec": keepSafeIdCharsIx((v.secKind || "song")), "bar": clampIxInt((v.barIdx || 1), 1, 999), "bps": barBps, "genre": keepSafeIdCharsIx((v.genreId || "grunge_seattle")), "hz": clampIxInt((v.tonicHz || 147), 40, 880), "bpm": clampIxInt((v.bpm || 120), 40, 800), "riff": [cleanZero(Math.trunc(((v.riffSeed && v.riffSeed[0]) || 7))), cleanZero(Math.trunc(((v.riffSeed && v.riffSeed[1]) || 5)))], "prog": [cleanZero(Math.trunc(((v.progSeed && v.progSeed[0]) || (-27)))), cleanZero(Math.trunc(((v.progSeed && v.progSeed[1]) || (-17))))], "ix1": packPatchHex(curIx.code), "patches": stripCrLfPipeIx((v.patchBundle || "")) };
            if ((!Array.isArray(base.log))) {
              base.log = [];
            }
            base.log.push(row);
            if ((base.log.length > 64)) {
              base.log = base.log.slice((base.log.length - 64));
            }
            return base;
          }
          function resolveEffectiveInterestProfile(ixCodeIn, tasteStateIn) {
            /* @dqf:L495 [= MESH] */
            var baseCfg = decodeIx12(((ixCodeIn !== undefined) ? ixCodeIn : encodeIx12(IX_PRESETS_6[0].spec)));
            var ts = ((tasteStateIn && tasteStateIn.s20) ? tasteStateIn : null);
            if ((((!ts) || (baseCfg.learnCoupling === 0)) || ((ts.voteCount || 0) === 0))) {
              return { "baseCode": baseCfg.code, "effectiveCode": baseCfg.code, "effectiveHex": packPatchHex(baseCfg.code), "rhythmLevel": baseCfg.rhythmLevel, "chordToneLevel": baseCfg.chordToneLevel, "melodyHookLevel": baseCfg.melodyHookLevel, "arrangementLevel": baseCfg.arrangementLevel, "fillLevel": baseCfg.fillLevel, "learnCoupling": baseCfg.learnCoupling, "writersHookBonusBps": 0, "writersPocketBonusBps": 0, "writersContrastBonusBps": 0, "mutationSaltU32": 0 };
            }
            var bold = (baseCfg.learnCoupling === 3);
            var rEff = clampIxInt((baseCfg.rhythmLevel + s20PairToLevelDelta(ts.s20.rhythm, bold)), 0, 3);
            var cEff = clampIxInt((baseCfg.chordToneLevel + s20PairToLevelDelta(ts.s20.chordTone, bold)), 0, 3);
            var mEff = clampIxInt((baseCfg.melodyHookLevel + s20PairToLevelDelta(ts.s20.melodyHook, bold)), 0, 3);
            var aEff = clampIxInt((baseCfg.arrangementLevel + s20PairToLevelDelta(ts.s20.arrangement, bold)), 0, 3);
            var fEff = clampIxInt((baseCfg.fillLevel + s20PairToLevelDelta(ts.s20.fill, bold)), 0, 3);
            var effCode = encodeIx12({ "rhythmLevel": rEff, "chordToneLevel": cEff, "melodyHookLevel": mEff, "arrangementLevel": aEff, "fillLevel": fEff, "learnCoupling": baseCfg.learnCoupling });
            return { "baseCode": baseCfg.code, "effectiveCode": effCode, "effectiveHex": packPatchHex(effCode), "rhythmLevel": rEff, "chordToneLevel": cEff, "melodyHookLevel": mEff, "arrangementLevel": aEff, "fillLevel": fEff, "learnCoupling": baseCfg.learnCoupling, "writersHookBonusBps": ((mEff - 1) * 180), "writersPocketBonusBps": ((rEff - 1) * 180), "writersContrastBonusBps": ((aEff - 1) * 200), "mutationSaltU32": ((ts.mutationSaltU32) >>> 0) };
          }
          function formatFeedbackPacket(tasteStateIn, optMeta) {
            /* @dqf:L512 [= MESH] */
            var ts = ((tasteStateIn && tasteStateIn.s20) ? tasteStateIn : createEmptyTasteState());
            var meta = (optMeta || {});
            var eff = resolveEffectiveInterestProfile(meta.ixCode12, ts);
            var bodyLines = [("STUDIO=" + String((meta.studioVersion || "DQF_Music_Lab_3.7.56"))), ((((("VOTES=" + cleanZero(Math.trunc((ts.voteCount || 0)))) + " POS=") + cleanZero(Math.trunc((ts.posCount || 0)))) + " NEG=") + cleanZero(Math.trunc((ts.negCount || 0)))), ((("IX1_BASE=" + packPatchHex(eff.baseCode)) + " IX1_LEARNED=") + eff.effectiveHex), (((((((((((((((((((("S20_RHY=(" + ts.s20.rhythm[0]) + ",") + ts.s20.rhythm[1]) + ") S20_TONE=(") + ts.s20.chordTone[0]) + ",") + ts.s20.chordTone[1]) + ") S20_MEL=(") + ts.s20.melodyHook[0]) + ",") + ts.s20.melodyHook[1]) + ") S20_ARR=(") + ts.s20.arrangement[0]) + ",") + ts.s20.arrangement[1]) + ") S20_FILL=(") + ts.s20.fill[0]) + ",") + ts.s20.fill[1]) + ")"), ((((((((((((("PART_BIAS=band:" + (ts.partBias.band || [0, 0, 0]).join("/")) + ",drums:") + (ts.partBias.drums || [0, 0, 0]).join("/")) + ",bass:") + (ts.partBias.bass || [0, 0, 0]).join("/")) + ",rhythm1:") + (ts.partBias.rhythm1 || [0, 0, 0]).join("/")) + ",lead2:") + (ts.partBias.lead2 || [0, 0, 0]).join("/")) + ",harm:") + (ts.partBias.harm || [0, 0, 0]).join("/")) + ",vocals:") + (ts.partBias.vocals || [0, 0, 0]).join("/")), ((((((((("SEC_BIAS=intro:" + ts.secBias.intro.join("/")) + ",verse:") + ts.secBias.verse.join("/")) + ",chorus:") + ts.secBias.chorus.join("/")) + ",bridge:") + ts.secBias.bridge.join("/")) + ",outro:") + ts.secBias.outro.join("/")), "COLUMNS=seq|ts|vote|axis|part|sec|bar|bps|genre|hz|bpm|riff|prog|ix1|patches"];
            var rows = (Array.isArray(ts.log) ? ts.log : []);
            var startIdx = Math.max(0, (rows.length - 32));
            for (var i = startIdx; i < rows.length; i++) {
              var r = rows[i];
              bodyLines.push([r.seq, r.ts, ((r.vote > 0) ? "+1" : "-1"), r.axis, r.part, r.sec, r.bar, r.bps, r.genre, r.hz, r.bpm, (((("(" + r.riff[0]) + ",") + r.riff[1]) + ")"), (((("(" + r.prog[0]) + ",") + r.prog[1]) + ")"), r.ix1, (r.patches || "-")].join("|"));
            }
            if ((meta.note && String(meta.note).trim())) {
              bodyLines.push(("NOTE=" + collapseCrLfToSpaceIx(meta.note).trim()));
            }
            var corePayload = bodyLines.join("\n");
            var tag16 = computePacketTag16(corePayload);
            return (((("[DQF-IX1-FEEDBACK v1 TAG16=0x" + hex4(tag16)) + "]\n") + corePayload) + "\n[/DQF-IX1-FEEDBACK]");
          }
          function parseFeedbackPacket(textIn) {
            /* @dqf:L532 [= MESH] */
            var raw = String((textIn || ""));
            var hdrPfx = "[DQF-IX1-FEEDBACK v1 TAG16=0x";
            var ftrTag = "[/DQF-IX1-FEEDBACK]";
            var hIdx = raw.indexOf(hdrPfx);
            if ((hIdx < 0)) {
              return { "ok": false, "reason": "Missing [DQF-IX1-FEEDBACK v1] envelope" };
            }
            var tagStart = (hIdx + hdrPfx.length);
            var tagHex4 = raw.slice(tagStart, (tagStart + 4));
            if (((!isHex4CiIx(tagHex4)) || (raw.charAt((tagStart + 4)) !== "]"))) {
              return { "ok": false, "reason": "Missing [DQF-IX1-FEEDBACK v1] envelope" };
            }
            var bodyStart = (tagStart + 5);
            if ((raw.charAt(bodyStart) === "\r")) {
              bodyStart += 1;
            }
            if ((raw.charAt(bodyStart) !== "\n")) {
              return { "ok": false, "reason": "Missing [DQF-IX1-FEEDBACK v1] envelope" };
            }
            bodyStart += 1;
            var fIdx = raw.indexOf(ftrTag, bodyStart);
            if ((fIdx < 0)) {
              return { "ok": false, "reason": "Missing [DQF-IX1-FEEDBACK v1] envelope" };
            }
            var bodyEnd = fIdx;
            if (((bodyEnd > bodyStart) && (raw.charAt((bodyEnd - 1)) === "\n"))) {
              bodyEnd -= 1;
            }
            if (((bodyEnd > bodyStart) && (raw.charAt((bodyEnd - 1)) === "\r"))) {
              bodyEnd -= 1;
            }
            var expTag = (parseInt(tagHex4, 16) & 65535);
            var normBody = raw.slice(bodyStart, bodyEnd).split("\r\n").join("\n");
            var gotTag = computePacketTag16(normBody);
            if ((gotTag !== expTag)) {
              return { "ok": false, "reason": ((("TAG16 integrity mismatch: expected 0x" + hex4(expTag)) + ", got 0x") + hex4(gotTag)) };
            }
            var lines = normBody.split("\n");
            var parsedRows = [];
            var ixLearned = "";
            for (var i = 0; i < lines.length; i++) {
              var ln = lines[i].trim();
              if ((ln.indexOf("IX1_BASE=") === 0)) {
                var lrnIdx = ln.indexOf("IX1_LEARNED=IX1");
                if ((lrnIdx >= 0)) {
                  var candHex = ln.slice((lrnIdx + 12), (lrnIdx + 23));
                  if (((candHex.length === 11) && isHex8UpperIx(candHex.slice(3)))) {
                    ixLearned = candHex;
                  }
                }
              } else if (startsWithDigitsPipeIx(ln)) {
                var cols = ln.split("|");
                if ((cols.length >= 14)) {
                  parsedRows.push({ "seq": (parseInt(cols[0], 10) || 0), "vote": ((cols[2] === "+1") ? 1 : (-1)), "axis": cols[3], "part": cols[4], "sec": cols[5], "bar": (parseInt(cols[6], 10) || 1), "bps": (parseInt(cols[7], 10) || 0), "genre": cols[8], "hz": (parseInt(cols[9], 10) || 147), "bpm": (parseInt(cols[10], 10) || 120), "ix1": cols[13] });
                }
              }
            }
            return { "ok": true, "tag16": gotTag, "ixLearnedHex": ixLearned, "rows": parsedRows };
          }
          function verifyCompiledBrick() {
            for (var c = IX1_BASE; c < IX1_LIMIT; c++) {
              var d = decodeIx12(c);
              if (!((!((d.code !== c) || (encodeIx12(d) !== c))))) return false;
            }
            var refCode = encodeIx12(IX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("IX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var h = unpackAndHealPatchHex(badHex);
              if (!((!(((((!h.ok) || (!h.healed)) || (h.healedBit !== bit)) || (h.code !== refCode)) || (h.hex !== refHex))))) return false;
            }
            var st0 = createEmptyTasteState();
            st0 = recordTasteVote(st0, { "vote": (-1), "axis": "tone", "part": "rhythm1", "secKind": "verse1", "barIdx": 2, "barInterestBps": 2100, "ixCode12": refCode, "genreId": "grunge_seattle", "tonicHz": 147, "bpm": 118 });
            st0 = recordTasteVote(st0, { "vote": (-1), "axis": "arr", "part": "band", "secKind": "verse1", "barIdx": 3, "barInterestBps": 2200, "ixCode12": refCode, "genreId": "grunge_seattle", "tonicHz": 147, "bpm": 118 });
            var prof = resolveEffectiveInterestProfile(refCode, st0);
            if (!((!(((prof.chordToneLevel <= 2) || (prof.arrangementLevel <= 2)) || (prof.mutationSaltU32 === 0))))) return false;
            var pkt = formatFeedbackPacket(st0, { "ixCode12": refCode, "studioVersion": "DQF_Music_Lab_3.7.56" });
            var parsed = parseFeedbackPacket(pkt);
            if (!((!(((!parsed.ok) || (parsed.rows.length !== 2)) || (parsed.rows[0].part !== "rhythm1"))))) return false;
            var tampered = pkt.split("grunge_seattle").join("grunge_tamper");
            if (!((!parseFeedbackPacket(tampered).ok))) return false;
            return true;
          }
          var _opsObj = {
            IX1_BASE: IX1_BASE,
            IX1_SPAN: IX1_SPAN,
            IX_PRESETS_6: IX_PRESETS_6,
            encodeIx12: encodeIx12,
            decodeIx12: decodeIx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            createEmptyTasteState: createEmptyTasteState,
            recordTasteVote: recordTasteVote,
            resolveEffectiveInterestProfile: resolveEffectiveInterestProfile,
            formatFeedbackPacket: formatFeedbackPacket,
            parseFeedbackPacket: parseFeedbackPacket
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeIx12,
            decode: decodeIx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_interest);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.interest_scanner",
        kind: "stepper",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.gravity_baseline", "dqf.part_generators", "dqf.channel_interest"],
        legacyAlias: "interestScanner",
        pins: { in: "song_plan_v3", out: "interest_report" },
        doc: {
          summary: "Continuous zero-float musical interest scanner: scores 8-bar engagement in basis points and injects allowed BX1 generator micro-variations (double-kick triplets, chorus cymbal shimmer, octave/flare lifts) between the 2426 bps floor and 4142 bps S20 ceiling.",
          in: "{ planObj, baselineCode12, seedU32 }",
          out: "Engagement-stabilized song plan with pure-integer interestReport telemetry",
          rosettaRef: ["KERNEL", "L01", "S20", "S38"],
          specRef: "PROC-AUDIO-STUDIO",
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)", "Never introduce sub-140-cent harmonic rubs when lifting static bars (CLASS-12: stick to 2:1 octave or 3:2 chord fifth)"]
        },
        datum: function () { return [2426, 4142]; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var bxPort = ports["dqf.gravity_baseline"];
          var genPort = ports["dqf.part_generators"];
          var ixPort = ports["dqf.channel_interest"];
          var CEIL_SQ53 = 94906265;
          function notesSignature(notes) {
            /* @dqf:L650 [= MESH] */
            if (((!Array.isArray(notes)) || (notes.length === 0))) {
              return "empty";
            }
            var parts = [];
            for (var i = 0; i < notes.length; i++) {
              var n = notes[i];
              parts.push((((((((n.relPulse || 0) + ":") + (n.ratio ? n.ratio[0] : 1)) + "/") + (n.ratio ? n.ratio[1] : 1)) + "x") + (n.octaveMul || 1)));
            }
            return parts.join(",");
          }
          function scanBarEngagementBps(ph, barNotes, prevSig, hasExtraPerc) {
            /* @dqf:L663 [= MESH] */
            var bLen = Math.max(4, cleanZero(Math.trunc(((ph && ph.pulses) || 8))));
            var nCnt = (Array.isArray(barNotes) ? barNotes.length : 0);
            var syncHits = 0;
            var pitchSpread = 0;
            var hasOctOrFlare = 0;
            for (var i = 0; i < nCnt; i++) {
              var n = barNotes[i];
              if ((((n.relPulse || 0) & 1) === 1)) {
                syncHits += 1;
              }
              if (((((n.octaveMul || 1) > 1) || n.graceFromRatio) || n.harmonyRatio)) {
                hasOctOrFlare = 1;
              }
              if ((((i > 0) && barNotes[(i - 1)].ratio) && n.ratio)) {
                if (((n.ratio[0] !== barNotes[(i - 1)].ratio[0]) || (n.ratio[1] !== barNotes[(i - 1)].ratio[1]))) {
                  pitchSpread += 1;
                }
              }
            }
            var curSig = notesSignature(barNotes);
            var noveltyBps = (((curSig !== prevSig) && (curSig !== "empty")) ? 3400 : 1200);
            var rhythmBps = Math.min(4000, truncDivV3((((nCnt * 420) + (syncHits * 520)) * 8), bLen));
            var contourBps = Math.min(3600, ((pitchSpread * 720) + (hasOctOrFlare ? 1100 : 0)));
            var percBps = ((((ph && ph.isFillBar) ? 3800 : 1400) + (hasExtraPerc ? 1400 : 0)) + ((ph && ph.loud) ? 700 : 0));
            var w = (z2Port.ops.L01_WEIGHTS_BPS || [5858, 2426, 1005, 711]);
            var weighted = cleanZero(Math.trunc((((((rhythmBps * w[0]) + (noveltyBps * w[1])) + (contourBps * w[2])) + (percBps * w[3]))) / 10000));
            return { "scoreBps": Math.max(0, Math.min(10000, weighted)), "sig": curSig };
          }
          function cloneJsonVal(v) {
            /* @dqf:L694 [= MESH] */
            if ((v === undefined)) {
              return undefined;
            }
            return JSON.parse(JSON.stringify(v));
          }
          function stabilizeSongInterest(planObj, bxCode12In, seedU32In, optIxCode12) {
            /* @dqf:L702 [= MESH] */
            if ((((!planObj) || (!Array.isArray(planObj.phrases))) || (!Array.isArray(planObj.events)))) {
              return planObj;
            }
            var bxCode = (((((typeof (bxCode12In)) === "number") && (bxCode12In >= 24576)) && (bxCode12In < 28672)) ? cleanZero(Math.trunc(bxCode12In)) : 25488);
            var bxCfg = bxPort.ops.decodeBx12(bxCode);
            var hasIxArg = ((((typeof (optIxCode12)) === "number") && (optIxCode12 >= ixPort.ops.IX1_BASE)) && (optIxCode12 < (ixPort.ops.IX1_BASE + ixPort.ops.IX1_SPAN)));
            var ixCfg = (hasIxArg ? ixPort.ops.decodeIx12(optIxCode12) : { "code": 0, "rhythmLevel": 2, "chordToneLevel": 2, "melodyHookLevel": 2, "arrangementLevel": 2, "fillLevel": 2, "learnCoupling": 2 });
            var seedU32 = ((seedU32In === undefined) ? 2654435769 : ((seedU32In) >>> 0));
            var hadBaseline = Object.prototype.hasOwnProperty.call(planObj, "baselineCode12");
            var prevBaseline = planObj.baselineCode12;
            var hadReport = Object.prototype.hasOwnProperty.call(planObj, "interestReport");
            var prevReport = cloneJsonVal(planObj.interestReport);
            var phraseDiffs = [];
            var noteDiffs = [];
            var phrases = planObj.phrases;
            var notesByPh = [];
            var padsByPh = [];
            var noteGlobalIdxByPh = [];
            for (var p = 0; p < phrases.length; p++) {
              notesByPh.push([]);
              padsByPh.push([]);
              noteGlobalIdxByPh.push([]);
            }
            for (var e = 0; e < planObj.events.length; e++) {
              var ev = planObj.events[e];
              var pIdx = cleanZero(Math.trunc((ev.phraseIdx || 0)));
              if (((pIdx >= 0) && (pIdx < phrases.length))) {
                if ((ev.kind === "riff_note")) {
                  notesByPh[pIdx].push(ev);
                  noteGlobalIdxByPh[pIdx].push(e);
                } else if ((ev.kind === "chord_pad")) {
                  padsByPh[pIdx].push(ev);
                }
              }
            }
            var rawFloorBps = bxCfg.interestFloorBps;
            var ixSum4 = (((ixCfg.rhythmLevel + ixCfg.chordToneLevel) + ixCfg.melodyHookLevel) + ixCfg.fillLevel);
            var floorBps = (((rawFloorBps > 0) && hasIxArg) ? Math.min(3431, Math.max(1650, (rawFloorBps + ((ixSum4 - 8) * 145)))) : rawFloorBps);
            var leadContract = bxPort.ops.getPartBaselineContract(bxCode, "lead");
            var liftsApplied = 0;
            var chorusCymbalBoosts = 0;
            var doubleKickTripletBars = 0;
            var minBps = 10000;
            var maxBps = 0;
            var sumBps = 0;
            var prevSig = "";
            var repeatStreak = 0;
            for (var i = 0; i < phrases.length; i++) {
              var ph = phrases[i];
              var pNotes = notesByPh[i];
              var mainPad = (padsByPh[i][0] || null);
              var isSecEntry = ((i === 0) || (phrases[(i - 1)].secKind !== ph.secKind));
              var phKeys = ["doubleKickHits", "tribalTomHits", "dualEntryCrash", "chorusSizzleMode", "extraCymbalHits", "interestBps"];
              var phPrev = Object.create(null);
              var phExisted = Object.create(null);
              for (var pk = 0; pk < phKeys.length; pk++) {
                var pKey = phKeys[pk];
                phExisted[pKey] = Object.prototype.hasOwnProperty.call(ph, pKey);
                if (phExisted[pKey]) {
                  phPrev[pKey] = cloneJsonVal(ph[pKey]);
                }
              }
              phraseDiffs.push({ "idx": i, "existed": phExisted, "prev": phPrev });
              var percPlan = genPort.ops.genPercussiveBarPlan({ "baselineCode12": bxCode, "barPulses": (ph.pulses || 8), "barIdx": i, "secKind": (ph.secKind || "verse1"), "isLoud": Boolean(ph.loud), "isSecEntry": isSecEntry, "isFillBar": Boolean(ph.isFillBar), "genreId": (planObj.genreId || "grunge_seattle"), "bpm": (planObj.bpm || 124) });
              ph.doubleKickHits = ((ixCfg.fillLevel === 0) ? [] : percPlan.doubleKickHits);
              ph.tribalTomHits = ((ixCfg.fillLevel === 0) ? [] : (percPlan.tribalTomHits || []));
              ph.dualEntryCrash = ((ixCfg.arrangementLevel === 0) ? false : percPlan.dualEntryCrash);
              ph.chorusSizzleMode = percPlan.chorusSizzleMode;
              ph.extraCymbalHits = ((ixCfg.fillLevel === 0) ? [] : percPlan.extraCymbalHits);
              if ((percPlan.dualEntryCrash || (percPlan.extraCymbalHits.length > 0))) {
                chorusCymbalBoosts += 1;
              }
              for (var dki = 0; dki < percPlan.doubleKickHits.length; dki++) {
                if ((percPlan.doubleKickHits[dki].subDenom === 3)) {
                  doubleKickTripletBars += 1;
                  break;
                }
              }
              var hasPercEnergy = (((percPlan.doubleKickHits.length > 0) || (percPlan.extraCymbalHits.length > 0)) || (percPlan.tribalTomHits && (percPlan.tribalTomHits.length > 0)));
              var scan = scanBarEngagementBps(ph, pNotes, prevSig, hasPercEnergy);
              if (((scan.sig === prevSig) && (scan.sig !== "empty"))) {
                repeatStreak += 1;
              } else {
                repeatStreak = 0;
              }
              if (((((floorBps > 0) && planObj.useCyclicRiff) && (ph.secKind !== "intro")) && ((scan.scoreBps < floorBps) || (repeatStreak >= 2)))) {
                seedU32 = prngPort.stepFwd(seedU32);
                if (((((ixCfg.melodyHookLevel >= 1) && leadContract.allowRegisterLift) && (pNotes.length > 0)) && (!(pNotes[0] && pNotes[0].lyricProsody)))) {
                  var lastLocalIdx = (pNotes.length - 1);
                  var targetN = pNotes[lastLocalIdx];
                  if (((!targetN.palm) && ((targetN.octaveMul || 1) === 1))) {
                    noteDiffs.push({ "evIdx": noteGlobalIdxByPh[i][lastLocalIdx], "hadOct": Object.prototype.hasOwnProperty.call(targetN, "octaveMul"), "prevOct": targetN.octaveMul, "hadRole": Object.prototype.hasOwnProperty.call(targetN, "role"), "prevRole": targetN.role, "hadHarm": Object.prototype.hasOwnProperty.call(targetN, "harmonyRatio"), "prevHarm": (targetN.harmonyRatio ? [targetN.harmonyRatio[0], targetN.harmonyRatio[1]] : null) });
                    targetN.octaveMul = 2;
                    targetN.role = "octave_pop";
                    if ((((ixCfg.melodyHookLevel >= 3) && ph.loud) && (!targetN.harmonyRatio))) {
                      targetN.harmonyRatio = [3, 2];
                    }
                    liftsApplied += 1;
                  } else if ((((((ixCfg.fillLevel >= 2) && (ph.doubleKickHits.length === 0)) && ((planObj.bpm || 124) <= 230)) && ((ph.pulses || 8) >= 6)) && ((ph.loud || ph.isSectionEndBar) || (ixCfg.fillLevel === 3)))) {
                    var tp = Math.max(1, ((ph.pulses || 8) - 2));
                    ph.doubleKickHits = [{ "relPulse": tp, "subNumer": 1, "subDenom": 3, "rightFoot": true, "velPct": (ph.loud ? 56 : 46) }, { "relPulse": tp, "subNumer": 2, "subDenom": 3, "rightFoot": false, "velPct": (ph.loud ? 59 : 49) }];
                    doubleKickTripletBars += 1;
                    liftsApplied += 1;
                  }
                } else if (((((ixCfg.fillLevel >= 1) && mainPad) && ph.loud) && (ph.extraCymbalHits.length === 0))) {
                  ph.extraCymbalHits = [{ "relPulse": 0, "kind": "crash_accent", "velPct": 46 }];
                  chorusCymbalBoosts += 1;
                  liftsApplied += 1;
                }
                scan = scanBarEngagementBps(ph, pNotes, prevSig, ((ph.doubleKickHits.length > 0) || (ph.extraCymbalHits.length > 0)));
                repeatStreak = 0;
              }
              ph.interestBps = scan.scoreBps;
              prevSig = scan.sig;
              if ((scan.scoreBps < minBps)) {
                minBps = scan.scoreBps;
              }
              if ((scan.scoreBps > maxBps)) {
                maxBps = scan.scoreBps;
              }
              sumBps += scan.scoreBps;
            }
            var avgBps = ((phrases.length > 0) ? truncDivV3(sumBps, phrases.length) : 0);
            if ((minBps > maxBps)) {
              minBps = 0;
            }
            planObj.baselineCode12 = bxCode;
            planObj.interestReport = { "baselineCode12": bxCode, "floorBps": floorBps, "minBarBps": minBps, "avgBarBps": avgBps, "maxBarBps": maxBps, "liftsApplied": liftsApplied, "chorusCymbalBoosts": chorusCymbalBoosts, "doubleKickTripletBars": doubleKickTripletBars, "summary": (((((((("Interest " + avgBps) + " bps \u2022 ") + doubleKickTripletBars) + " 3-Let Kick Bars \u2022 ") + chorusCymbalBoosts) + " Cym Layers \u2022 ") + liftsApplied) + " Lifts") };
            planObj.interestReceipt = { "hadBaseline": hadBaseline, "prevBaseline": prevBaseline, "hadReport": hadReport, "prevReport": prevReport, "phraseDiffs": phraseDiffs, "noteDiffs": noteDiffs };
            return planObj;
          }
          function unapplySongInterest(planObj, optReceipt) {
            /* @dqf:L836 [= MESH] */
            if ((((!planObj) || (!Array.isArray(planObj.phrases))) || (!Array.isArray(planObj.events)))) {
              return planObj;
            }
            var rc = (optReceipt || planObj.interestReceipt);
            if ((!rc)) {
              return planObj;
            }
            var nd = (Array.isArray(rc.noteDiffs) ? rc.noteDiffs : []);
            for (var ni = (nd.length - 1); ni >= 0; ni--) {
              var dN = nd[ni];
              var ev = planObj.events[dN.evIdx];
              if ((!ev)) {
                continue;
              }
              if (dN.hadOct) {
                ev.octaveMul = dN.prevOct;
              } else {
                (delete (ev)["octaveMul"]);
              }
              if (dN.hadRole) {
                ev.role = dN.prevRole;
              } else {
                (delete (ev)["role"]);
              }
              if (Object.prototype.hasOwnProperty.call(dN, "hadHarm")) {
                if (dN.hadHarm) {
                  ev.harmonyRatio = dN.prevHarm;
                } else {
                  (delete (ev)["harmonyRatio"]);
                }
              }
            }
            var pd = (Array.isArray(rc.phraseDiffs) ? rc.phraseDiffs : []);
            var phKeys = ["doubleKickHits", "tribalTomHits", "dualEntryCrash", "chorusSizzleMode", "extraCymbalHits", "interestBps"];
            for (var pi = 0; pi < pd.length; pi++) {
              var dP = pd[pi];
              var ph = planObj.phrases[dP.idx];
              if ((!ph)) {
                continue;
              }
              for (var pk = 0; pk < phKeys.length; pk++) {
                var pKey = phKeys[pk];
                if ((dP.existed && dP.existed[pKey])) {
                  ph[pKey] = cloneJsonVal(dP.prev[pKey]);
                } else {
                  (delete (ph)[pKey]);
                }
              }
            }
            if (rc.hadBaseline) {
              planObj.baselineCode12 = rc.prevBaseline;
            } else {
              (delete (planObj)["baselineCode12"]);
            }
            if (rc.hadReport) {
              planObj.interestReport = cloneJsonVal(rc.prevReport);
            } else {
              (delete (planObj)["interestReport"]);
            }
            (delete (planObj)["interestReceipt"]);
            return planObj;
          }
          function stepInterestFwd(input) {
            /* @dqf:L901 [= MESH] */
            var isObj = Boolean(((input && ((typeof (input)) === "object")) && (!Array.isArray(input))));
            var s = (Array.isArray(input) ? input : ((isObj && Array.isArray(input.state)) ? input.state : [2426, 4142]));
            var prev0 = cleanZero(Math.trunc(((s[0] === undefined) ? 2426 : s[0])));
            var ceil = Math.max(1, cleanZero(Math.trunc(((s[1] === undefined) ? 4142 : s[1]))));
            var stepD = cleanZero(Math.trunc(((isObj && (input.deltaBps !== undefined)) ? input.deltaBps : 250)));
            var next0 = Math.max(0, Math.min(ceil, (prev0 + stepD)));
            return { "state": [((next0 === 0) ? 0 : next0), ceil], "receipt": { "deltaApplied": (((next0 - prev0) === 0) ? 0 : (next0 - prev0)) } };
          }
          function stepInterestRev(bundleOrPair) {
            /* @dqf:L912 [= MESH] */
            if (((((bundleOrPair && ((typeof (bundleOrPair)) === "object")) && (!Array.isArray(bundleOrPair))) && Array.isArray(bundleOrPair.state)) && bundleOrPair.receipt)) {
              var cur0 = cleanZero(Math.trunc((bundleOrPair.state[0] || 0)));
              var ceil = Math.max(1, cleanZero(Math.trunc(((bundleOrPair.state[1] === undefined) ? 4142 : bundleOrPair.state[1]))));
              var dApp = cleanZero(Math.trunc((bundleOrPair.receipt.deltaApplied || 0)));
              var prev0 = (cur0 - dApp);
              return [((prev0 === 0) ? 0 : prev0), ceil];
            }
            var s = (Array.isArray(bundleOrPair) ? bundleOrPair : [2676, 4142]);
            var fb0 = Math.max(0, (cleanZero(Math.trunc(s[0])) - 250));
            return [((fb0 === 0) ? 0 : fb0), Math.max(1, cleanZero(Math.trunc(((s[1] === undefined) ? 4142 : s[1]))))];
          }
          function verifyCompiledBrick() {
            var fClampHi = stepInterestFwd([4100, 4142]);
            var rClampHi = stepInterestRev(fClampHi);
            if (!((!((((fClampHi.state[0] !== 4142) || (fClampHi.receipt.deltaApplied !== 42)) || (rClampHi[0] !== 4100)) || (rClampHi[1] !== 4142))))) return false;
            var fClampLo = stepInterestFwd({ "state": [90, 4142], "deltaBps": (-250) });
            var rClampLo = stepInterestRev(fClampLo);
            if (!((!((((fClampLo.state[0] !== 0) || (fClampLo.receipt.deltaApplied !== (-90))) || (rClampLo[0] !== 90)) || (rClampLo[1] !== 4142))))) return false;
            var bx = bxPort.ops.encodeBx12({ "doubleKickMode": 3, "chorusCymbalEnergy": 2, "partFreedomLevel": 2, "interestFloorMode": 3, "generatorMask3": 7 });
            var mock = { "useCyclicRiff": true, "bpm": 124, "genreId": "grunge_seattle", "phrases": [{ "idx": 1, "secKind": "verse1", "loud": false, "pulses": 8, "isFillBar": false }, { "idx": 2, "secKind": "verse1", "loud": false, "pulses": 8, "isFillBar": false }, { "idx": 3, "secKind": "chorus1", "loud": true, "pulses": 8, "isFillBar": false }], "events": [{ "kind": "riff_note", "phraseIdx": 0, "relPulse": 0, "durPulses": 2, "ratio": [1, 1], "octaveMul": 1, "palm": false }, { "kind": "riff_note", "phraseIdx": 1, "relPulse": 0, "durPulses": 2, "ratio": [1, 1], "octaveMul": 1, "palm": false }, { "kind": "riff_note", "phraseIdx": 2, "relPulse": 0, "durPulses": 2, "ratio": [3, 2], "octaveMul": 1, "palm": false }, { "kind": "chord_pad", "phraseIdx": 2, "durPulses": 8, "loud": true }] };
            var snapBefore = JSON.stringify(mock);
            stabilizeSongInterest(mock, bx, 17);
            var reportOk = Boolean(((((mock.interestReport && mock.interestReceipt) && (mock.interestReport.doubleKickTripletBars >= 1)) && (mock.interestReport.chorusCymbalBoosts >= 1)) && (mock.interestReport.liftsApplied >= 1)));
            unapplySongInterest(mock);
            if (!(Boolean(((reportOk && (JSON.stringify(mock) === snapBefore)) && (CEIL_SQ53 === 94906265))))) return false;
            return true;
          }
          var _opsObj = {
            scanBarEngagementBps: scanBarEngagementBps,
            stabilizeSongInterest: stabilizeSongInterest,
            unapplySongInterest: unapplySongInterest
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepInterestFwd,
            stepRev: stepInterestRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_interest);
    })();

    return DQF;
  }

  install_music_interest._dqfInstallId = "install_music_interest";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_interest);
  }
  if (root && root.DQF) {
    root.DQF.install_music_interest = install_music_interest;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_interest: install_music_interest };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
