/* @dqf-generated-from src/dqf/music_song_producer.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_song_producer.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_song_producer.cart.dqf
 * Bricks (1): dqf.song_producer
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_song_producer(DQF) {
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
        id: "dqf.song_producer",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.s20_damper", "dqf.music_lattice", "dqf.gravity_cartridge", "dqf.genre_cartridge"],
        legacyAlias: "songProducer",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit (16384..20479) Staged Multi-Track Song Producer (Drum+Bass -> Rhythm -> Lead), L02 stepRev (Psi_d) Backward Destination Stitch & Pre-Release S20 4142 bps / CLASS-12 QA Auto-Fixer with 32-bit 1-bit self-healing PX1 hex codes.",
          in: "{ passCount, drumBassGravity, rhythmGravity, leadGravityRole, fillStitchMode, qaStrictness }",
          out: "12-bit domain-tagged integer descriptor (16384..20479) + PX1 Chiral16/CRC16 patch hex + produced multi-track SongPlan with QA receipt",
          rosettaRef: ["KERNEL", "L01", "L02", "S20", "S23", "S38"],
          patch: {"prefix": "PX1", "base": 16384, "span": 4096, "fields": [["passCount", 2], ["drumBassGravity", 2], ["rhythmGravity", 2], ["leadGravityRole", 2], ["fillStitchMode", 2], ["qaStrictness", 2]]},
          guards: ["Preserve exact L01 section pulse sums (sum(mvtBoundaries) === targetPulses) and zero [A-Za-z] letters in ZLQ-12 packets across all 4096 PX1 states.", "Enforce S20 4142 bps rhythmic density ceiling and CLASS-12 zero-detune consonance before release when passCount >= 2."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "PX1 Multi-Pass Song Producer & QA", "patchPrefix": "PX1", "controls": [{"key": "passCount", "label": "Producer Passes", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 2}, {"key": "drumBassGravity", "label": "Drum+Bass Lock", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "rhythmGravity", "label": "Rhythm Pocket", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "leadGravityRole", "label": "Lead Role", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "fillStitchMode", "label": "Psi_d Stitch", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "qaStrictness", "label": "S20 QA Guard", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}]},
        datum: function () { return {"passCount": 2, "drumBassGravity": 0, "rhythmGravity": 0, "leadGravityRole": 0, "fillStitchMode": 0, "qaStrictness": 1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var s20Port = ports["dqf.s20_damper"];
          var mPort = ports["dqf.music_lattice"];
          var gravPort = ports["dqf.gravity_cartridge"];
          var genrePort = ports["dqf.genre_cartridge"];
          var FILL_TAGS_8 = ["Tick-3 Fill !", "Psi_d Swell !", "AMMANN 3:2 !", "L01 Accel !", "Chug Build !", "Pick-Scrape !", "Linear 3x !", "Fdbk Bloom !"];
          var PRODUCER_PRESETS_6 = [{"id": "full_band_producer", "title": "3-Pass Full Band Producer + Dynamic Fill Arc + 4142 bps QA", "spec": {"passCount": 2, "drumBassGravity": 0, "rhythmGravity": 0, "leadGravityRole": 0, "fillStitchMode": 0, "qaStrictness": 1}}, {"id": "call_response_air", "title": "Deep Lead <-> Keys Call & Response + 3600 bps Open Air", "spec": {"passCount": 3, "drumBassGravity": 0, "rhythmGravity": 0, "leadGravityRole": 1, "fillStitchMode": 0, "qaStrictness": 2}}, {"id": "tight_riff_machine", "title": "Drum+Bass+Guitar Unison Riff Lock + Arena 3:2 / Accel Fills", "spec": {"passCount": 2, "drumBassGravity": 0, "rhythmGravity": 1, "leadGravityRole": 2, "fillStitchMode": 3, "qaStrictness": 1}}, {"id": "psi_reverse_cinematic", "title": "Psi_d StepRev Walking Bass + Open Wall + Reverse Swells", "spec": {"passCount": 2, "drumBassGravity": 3, "rhythmGravity": 2, "leadGravityRole": 1, "fillStitchMode": 2, "qaStrictness": 2}}, {"id": "funk_push_pocket", "title": "Syncopated Funk Bass Push + Off-Beat Upstrokes + Call/Resp", "spec": {"passCount": 3, "drumBassGravity": 1, "rhythmGravity": 3, "leadGravityRole": 0, "fillStitchMode": 0, "qaStrictness": 1}}, {"id": "raw_1pass_bypass", "title": "1-Pass Raw Streaming Draft (A/B Bypass Producer & QA)", "spec": {"passCount": 0, "drumBassGravity": 0, "rhythmGravity": 0, "leadGravityRole": 0, "fillStitchMode": 1, "qaStrictness": 0}}];
          var PX1_ALLOWED_KEYS = {"code": 1, "passCount": 1, "drumBassGravity": 1, "rhythmGravity": 1, "leadGravityRole": 1, "fillStitchMode": 1, "qaStrictness": 1};
          function checkPxFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L119 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("PX1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.song_producer.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeProducer12(specIn) {
            /* @dqf:L132 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(specIn, "PX1.encode");
              if (((cNum < 16384) || (cNum >= 20480))) {
                throw new RangeError(("dqf.song_producer.encode: expected 16384..20479, got " + cNum));
              }
              return cleanZero(cNum);
            }
            if (((specIn === undefined) || (specIn === null))) {
              return cleanZero(((16384 | 2) | (((1) | 0) << (10))));
            }
            if ((((typeof (specIn)) !== "object") || Array.isArray(specIn))) {
              throw new TypeError("dqf.song_producer.encode: expected PX1 spec object or integer code");
            }
            var ks = Object.keys(specIn);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(PX1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.song_producer.encode: unknown PX1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specIn.code, "PX1.encode.code");
              if (((cOnly < 16384) || (cOnly >= 20480))) {
                throw new RangeError(("dqf.song_producer.encode: expected 16384..20479, got " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var pc = checkPxFieldInt(specIn, "passCount", 2, 3);
            var db = checkPxFieldInt(specIn, "drumBassGravity", 0, 3);
            var rg = checkPxFieldInt(specIn, "rhythmGravity", 0, 3);
            var lg = checkPxFieldInt(specIn, "leadGravityRole", 0, 3);
            var fs = checkPxFieldInt(specIn, "fillStitchMode", 0, 3);
            var qa = checkPxFieldInt(specIn, "qaStrictness", 1, 3);
            return cleanZero(((((((16384 | pc) | (((db) | 0) << (2))) | (((rg) | 0) << (4))) | (((lg) | 0) << (6))) | (((fs) | 0) << (8))) | (((qa) | 0) << (10))));
          }
          function decodeProducer12(codeIn) {
            /* @dqf:L170 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "PX1.decode");
            if (((w < 16384) || (w >= 20480))) {
              throw new RangeError(("dqf.song_producer.decode: expected 16384..20479, got " + codeIn));
            }
            var v = (w & 4095);
            return { "code": w, "passCount": (v & 3), "drumBassGravity": ((((v) >>> 0) >>> (2)) & 3), "rhythmGravity": ((((v) >>> 0) >>> (4)) & 3), "leadGravityRole": ((((v) >>> 0) >>> (6)) & 3), "fillStitchMode": ((((v) >>> 0) >>> (8)) & 3), "qaStrictness": ((((v) >>> 0) >>> (10)) & 3) };
          }
          function crc16Px(code16) {
            /* @dqf:L189 [= MESH] */
            var crc = 65535;
            var arr = [((((code16) >>> 0) >>> (8)) & 255), (code16 & 255)];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((arr[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc ^ 27961) & 65535);
          }
          function byteToHex2Px(v) {
            /* @dqf:L207 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8Px(s) {
            /* @dqf:L214 [= MESH] */
            if ((s.length !== 8)) {
              return false;
            }
            for (var i = 0; i < 8; i++) {
              var cc = s.charCodeAt(i);
              var ok = (((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function stripAlnumPx(s) {
            /* @dqf:L226 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90)))) {
                out = (out + s.charAt(i));
              }
            }
            return out;
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L239 [= MESH] */
            var c = encodeProducer12(codeOrSpec);
            var tag = crc16Px(c);
            return (((("PX1" + byteToHex2Px(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2Px((c & 255))) + byteToHex2Px(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Px((tag & 255)));
          }
          function unpackAndHealPatchHex(hexIn) {
            /* @dqf:L251 [= MESH] */
            if (((typeof (hexIn)) !== "string")) {
              throw new TypeError("PX1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var s = stripAlnumPx(hexIn.trim().toUpperCase());
            if ((s.slice(0, 3) === "PX1")) {
              s = s.slice(3);
            }
            if ((!isHex8Px(s))) {
              throw new RangeError("Invalid PX1 producer patch hex (expected PX1 + 8 hex digits).");
            }
            var bytes = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              bytes[i] = (parseInt(s.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var c0 = (((((bytes[0]) | 0) << (8)) | bytes[1]) & 65535);
            var t0 = (((((bytes[2]) | 0) << (8)) | bytes[3]) & 65535);
            if ((((c0 >= 16384) && (c0 < 20480)) && (crc16Px(c0) === t0))) {
              var decP0 = decodeProducer12(c0);
              return { "ok": true, "valid": 1, "healed": false, "code": c0, "spec": decP0, "decoded": decP0, "healedBit": (-1), "flippedBit": (-1), "hex": packPatchHex(c0) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(bytes);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var cm = (((((mut[0]) | 0) << (8)) | mut[1]) & 65535);
              var tm = (((((mut[2]) | 0) << (8)) | mut[3]) & 65535);
              if ((((cm >= 16384) && (cm < 20480)) && (crc16Px(cm) === tm))) {
                var decPm = decodeProducer12(cm);
                return { "ok": true, "valid": 1, "healed": true, "code": cm, "spec": decPm, "decoded": decPm, "healedBit": bit, "flippedBit": bit, "hex": packPatchHex(cm) };
              }
            }
            throw new RangeError("Unrecoverable multi-bit corruption in PX1 producer patch.");
          }
          function decodePxPrimary(codeOrHex) {
            /* @dqf:L286 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeProducer12(codeOrHex);
          }
          function getPresetById(id) {
            /* @dqf:L295 [= MESH] */
            for (var i = 0; i < PRODUCER_PRESETS_6.length; i++) {
              if ((PRODUCER_PRESETS_6[i].id === id)) {
                return PRODUCER_PRESETS_6[i];
              }
            }
            return PRODUCER_PRESETS_6[0];
          }
          function circDist12000Px(a, b) {
            /* @dqf:L306 [= MESH] */
            var d = Math.abs((a - b));
            return ((d < (12000 - d)) ? d : (12000 - d));
          }
          function toNumPlainPx(v) {
            /* @dqf:L313 [= MESH] */
            if (((typeof (v)) === "number")) {
              return cleanZero(Math.trunc(v));
            }
            return (parseInt(String(v), 10) || 0);
          }
          function chordHasRubWithRatio(chStage, ratioPair) {
            /* @dqf:L320 [= MESH] */
            var mOps = mPort.ops;
            var ch = (chStage || { "rootNum": 1, "rootDen": 1, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] });
            var ivs = ((Array.isArray(ch.intervals) && (ch.intervals.length > 0)) ? ch.intervals : [[1, 1], (ch.minor ? [6, 5] : [5, 4]), [3, 2]]);
            var foldN = mOps.foldOctaveRatio(ratioPair[0], ratioPair[1]);
            var nc = mOps.centsTenthsFromRatio(foldN[0], foldN[1]);
            for (var i = 0; i < ivs.length; i++) {
              var cf = mOps.foldOctaveRatio(((ch.rootNum || 1) * ivs[i][0]), ((ch.rootDen || 1) * ivs[i][1]));
              var cc = mOps.centsTenthsFromRatio(cf[0], cf[1]);
              var cd = circDist12000Px(nc, cc);
              var above = (((nc - cc) + 12000) % 12000);
              if ((((cd >= 160) && (cd <= 890)) || ((above >= 450) && (above <= 1380)))) {
                return true;
              }
            }
            return false;
          }
          function measureBarLoadBps(ph, barNotes, mainPad) {
            /* @dqf:L342 [= MESH] */
            var bLen = Math.max(4, cleanZero(Math.trunc((ph.pulses || 8))));
            var activeMask = ((ph.stemMask4 === undefined) ? 15 : (ph.stemMask4 & 15));
            var leadHits = 0;
            var shortLeadHits = 0;
            for (var i = 0; i < barNotes.length; i++) {
              leadHits = (leadHits + 1);
              if (((barNotes[i].durPulses || 1) === 1)) {
                shortLeadHits = (shortLeadHits + 1);
              }
            }
            var rhyHits = 0;
            var accM = (mainPad ? cleanZero(Math.trunc((mainPad.l02AccentMask || 0))) : 0);
            var chgM = (mainPad ? cleanZero(Math.trunc((mainPad.l02ChugMask || 0))) : 0);
            if (((activeMask & 2) !== 0)) {
              if ((mainPad && (mainPad.rhythmCompRole === "open_wall"))) {
                rhyHits = 2;
              } else {
                if (((accM > 0) || (chgM > 0))) {
                  var unionM = (accM | chgM);
                  for (var b = 0; b < bLen; b++) {
                    if ((((((unionM) >>> 0) >>> (b)) & 1) === 1)) {
                      rhyHits = (rhyHits + 1);
                    }
                  }
                } else {
                  rhyHits = (ph.loud ? Math.max(2, cleanZero(Math.trunc((bLen) / 2))) : Math.max(2, cleanZero(Math.trunc((bLen) / 3))));
                }
              }
            }
            var bassHits = (((activeMask & 4) !== 0) ? ((accM > 0) ? Math.max(2, rhyHits) : Math.max(2, cleanZero(Math.trunc(((bLen * 2)) / 3)))) : 0);
            var drumHits = (((activeMask & 8) !== 0) ? Math.max(2, cleanZero(Math.trunc(((bLen * 3)) / 4))) : 0);
            var rawUnits = (((((shortLeadHits * 2) + (leadHits - shortLeadHits)) + rhyHits) + cleanZero(Math.trunc((bassHits) / 2))) + cleanZero(Math.trunc((drumHits) / 2)));
            return cleanZero(Math.min(10000, truncDivV3((rawUnits * 10000), (bLen * 4))));
          }
          function produceSongPlan(planObj, producerCodeIn, optGenreCode29) {
            /* @dqf:L380 [= MESH] */
            if ((((!planObj) || (!Array.isArray(planObj.phrases))) || (!Array.isArray(planObj.events)))) {
              return planObj;
            }
            var l02Ops = l02Port.ops;
            var mOps = mPort.ops;
            var genreOps = genrePort.ops;
            var pCode = encodeProducer12(((producerCodeIn === undefined) ? 16898 : producerCodeIn));
            var cfg = decodeProducer12(pCode);
            var phrases = planObj.phrases;
            var events = planObj.events;
            var gCode29 = cleanZero(Math.trunc(((optGenreCode29 !== undefined) ? optGenreCode29 : (planObj.genreCode29 || 0))));
            var gCfg = ((gCode29 > 0) ? genreOps.decodeCartridge29(gCode29) : null);
            var degs = (gCfg ? genreOps.extractScaleDegrees(gCfg.scaleMask18) : [{ "ratio": [1, 1], "centsTenths": 0 }, { "ratio": [9, 8], "centsTenths": 2039 }, { "ratio": [5, 4], "centsTenths": 3863 }, { "ratio": [3, 2], "centsTenths": 7020 }]);
            var nDeg = Math.max(1, degs.length);
            var notesByPh = [];
            var padsByPh = [];
            for (var pInit = 0; pInit < phrases.length; pInit++) {
              notesByPh.push([]);
              padsByPh.push([]);
            }
            for (var eIdx = 0; eIdx < events.length; eIdx++) {
              var ev0 = events[eIdx];
              var pIdx0 = cleanZero(Math.trunc((ev0.phraseIdx || 0)));
              if (((pIdx0 >= 0) && (pIdx0 < phrases.length))) {
                if ((ev0.kind === "riff_note")) {
                  notesByPh[pIdx0].push(ev0);
                } else {
                  if ((ev0.kind === "chord_pad")) {
                    padsByPh[pIdx0].push(ev0);
                  }
                }
              }
            }
            if (((cfg.passCount === 0) || (!planObj.useCyclicRiff))) {
              var rawMaxLoad = 0;
              for (var rp = 0; rp < phrases.length; rp++) {
                var ld0 = measureBarLoadBps(phrases[rp], notesByPh[rp], (padsByPh[rp][0] || null));
                if ((ld0 > rawMaxLoad)) {
                  rawMaxLoad = ld0;
                }
              }
              planObj.producerCode12 = pCode;
              planObj.producerQa = { "producerCode12": pCode, "passes": 1, "reverseAnchors": 0, "pocketLocks": 0, "fillUpgrades": 0, "callResponseRests": 0, "mudThinned": 0, "registerLifts": 0, "cliffSmoothed": 0, "clashRepairs": 0, "peakLoadBps": rawMaxLoad, "totalFixes": 0, "summary": (("1-Pass Raw Draft \u2022 Peak " + rawMaxLoad) + " bps (QA Bypass)") };
              return planObj;
            }
            var reverseAnchors = 0;
            var pocketLocks = 0;
            var fillUpgrades = 0;
            var callResponseRests = 0;
            var mudThinned = 0;
            var registerLifts = 0;
            var cliffSmoothed = 0;
            var clashRepairs = 0;
            var removedEvents = 0;
            for (var p1 = 0; p1 < phrases.length; p1++) {
              var ph1 = phrases[p1];
              var bLen1 = Math.max(4, cleanZero(Math.trunc((ph1.pulses || 8))));
              var mainPad1 = (padsByPh[p1][0] || null);
              var notes1 = notesByPh[p1];
              var fullMask1 = ((((1) | 0) << (bLen1)) - 1);
              var midSlot1 = floorShr1(bLen1);
              var baseAcc = (cleanZero(Math.trunc((ph1.l02AccentMask || 0))) & fullMask1);
              var baseChg = (cleanZero(Math.trunc((ph1.l02ChugMask || 0))) & fullMask1);
              if ((baseAcc === 0)) {
                baseAcc = (1 | (((1) | 0) << (midSlot1)));
              }
              if ((cfg.drumBassGravity === 0)) {
                baseAcc = (baseAcc | 1);
                pocketLocks = (pocketLocks + 1);
              } else {
                if ((cfg.drumBassGravity === 1)) {
                  var pushMid = Math.max(1, (midSlot1 - 1));
                  var pushEnd = Math.max(2, (bLen1 - 1));
                  baseAcc = ((((baseAcc & ((((1) | 0) << (midSlot1)) ^ (-1))) | 1) | (((1) | 0) << (pushMid))) | (((1) | 0) << (pushEnd)));
                  pocketLocks = (pocketLocks + 1);
                } else {
                  if (((cfg.drumBassGravity === 2) && (!ph1.isFillBar))) {
                    baseAcc = (1 | (((1) | 0) << (midSlot1)));
                    if ((!ph1.loud)) {
                      baseChg = 0;
                    }
                    pocketLocks = (pocketLocks + 1);
                  } else {
                    if ((cfg.drumBassGravity === 3)) {
                      if (mainPad1) {
                        mainPad1.psiBassWalk = true;
                      }
                      pocketLocks = (pocketLocks + 1);
                    }
                  }
                }
              }
              ph1.l02AccentMask = cleanZero((baseAcc & fullMask1));
              ph1.l02ChugMask = cleanZero(((baseChg & (ph1.l02AccentMask ^ (-1))) & fullMask1));
              if (mainPad1) {
                mainPad1.l02AccentMask = ph1.l02AccentMask;
                mainPad1.l02ChugMask = ph1.l02ChugMask;
              }
              var ansMask1 = ((ph1.l02AccentMask ^ (-1)) & fullMask1);
              var compRole1 = "pocket_answer";
              if ((cfg.rhythmGravity === 1)) {
                compRole1 = "unison_lock";
              } else {
                if ((cfg.rhythmGravity === 2)) {
                  compRole1 = "open_wall";
                  ph1.l02ChugMask = 0;
                  if (mainPad1) {
                    mainPad1.l02ChugMask = 0;
                  }
                } else {
                  if ((cfg.rhythmGravity === 3)) {
                    compRole1 = "upstroke_off";
                  }
                }
              }
              if (mainPad1) {
                mainPad1.rhythmCompRole = compRole1;
                mainPad1.rhythmAnswerMask = cleanZero(ansMask1);
              }
              var isLyricBar = ((notes1.length > 0) && Boolean(notes1[0].lyricProsody));
              if (((!isLyricBar) && (notes1.length > 0))) {
                var wantCallResp = (((cfg.passCount >= 2) || (cfg.leadGravityRole === 0)) || (cfg.leadGravityRole === 1));
                if ((((wantCallResp && (!ph1.loud)) && (!ph1.isFillBar)) && (notes1.length >= ((cfg.passCount === 3) ? 3 : 4)))) {
                  var hasRhyBedHere = ((((ph1.stemMask4 === undefined) ? 15 : ph1.stemMask4) & 2) !== 0);
                  var maxVerseDrops = ((hasRhyBedHere && (notes1.length >= 5)) ? 2 : 1);
                  var stopDrops = false;
                  for (var vd = 0; vd < maxVerseDrops; vd++) {
                    if ((!stopDrops)) {
                      var candDrop = (-1);
                      for (var stepNi = 0; stepNi < (notes1.length - 1); stepNi++) {
                        var ni = ((notes1.length - 1) - stepNi);
                        if ((candDrop < 0)) {
                          var rn = notes1[ni];
                          var rp = cleanZero(Math.trunc((rn.relPulse || 0)));
                          if ((((((rn.durPulses || 1) === 1) && (rp >= midSlot1)) && (!rn.anticipateNext)) && ((((((ansMask1) >>> 0) >>> (rp)) & 1) === 1) || (rp >= (bLen1 - 3))))) {
                            candDrop = ni;
                          }
                        }
                      }
                      if ((candDrop < 1)) {
                        stopDrops = true;
                      } else {
                        var prevN = notes1[(candDrop - 1)];
                        var dropN = notes1[candDrop];
                        if (((prevN && (!prevN.palm)) && ((prevN.relPulse + prevN.durPulses) === dropN.relPulse))) {
                          prevN.durPulses = Math.min(3, (prevN.durPulses + 1));
                        }
                        dropN._removedByProducer = true;
                        notes1.splice(candDrop, 1);
                        removedEvents = (removedEvents + 1);
                        callResponseRests = (callResponseRests + 1);
                      }
                    }
                  }
                }
                if ((((((cfg.leadGravityRole === 1) || (cfg.qaStrictness === 3)) && ph1.loud) && (String((ph1.secKind || "")).indexOf("chorus") === 0)) && (!ph1.isFillBar))) {
                  var firstN = notes1[0];
                  if (((firstN && (cleanZero(Math.trunc((firstN.relPulse || 0))) === 0)) && (!firstN.palm))) {
                    if ((((notes1.length >= 2) && (cleanZero(Math.trunc((notes1[1].relPulse || 0))) === 1)) && ((notes1[1].durPulses || 1) === 1))) {
                      notes1[1]._removedByProducer = true;
                      notes1.splice(1, 1);
                      removedEvents = (removedEvents + 1);
                    }
                    if (((((firstN.durPulses || 1) < 2) && (bLen1 >= 4)) && ((notes1.length < 2) || (cleanZero(Math.trunc((notes1[1].relPulse || 99))) >= 2)))) {
                      firstN.durPulses = 2;
                    }
                  }
                } else {
                  if ((((cfg.leadGravityRole === 2) && (!ph1.loud)) && (!ph1.isFillBar))) {
                    for (var ui = 1; ui < notes1.length; ui++) {
                      var un = notes1[ui];
                      var urp = cleanZero(Math.trunc((un.relPulse || 0)));
                      if (((((urp > 0) && ((urp + 1) < bLen1)) && (((((ph1.l02AccentMask) >>> 0) >>> (urp)) & 1) === 0)) && (((((ph1.l02AccentMask) >>> 0) >>> ((urp - 1))) & 1) === 1))) {
                        var prevEnd = (notes1[(ui - 1)].relPulse + (notes1[(ui - 1)].durPulses || 1));
                        if ((prevEnd <= (urp - 1))) {
                          un.relPulse = (urp - 1);
                          un.pulse = (ph1.startPulse + un.relPulse);
                          pocketLocks = (pocketLocks + 1);
                        }
                      }
                    }
                  }
                }
              }
            }
            if ((phrases.length >= 2)) {
              for (var stepP2 = 0; stepP2 < (phrases.length - 1); stepP2++) {
                var p2 = ((phrases.length - 2) - stepP2);
                var ph2 = phrases[p2];
                var nxtPh2 = phrases[(p2 + 1)];
                var mainPad2 = (padsByPh[p2][0] || null);
                var notes2 = notesByPh[p2];
                var nxtNotes2 = notesByPh[(p2 + 1)];
                var isSecBoundary = Boolean((ph2.isSectionEndBar || (ph2.secKind !== nxtPh2.secKind)));
                if (isSecBoundary) {
                  if (((cfg.fillStitchMode !== 1) && (!planObj.fillExplicit))) {
                    var nxtKind = String((nxtPh2.secKind || ""));
                    var chosenTr = (ph2.transitionMode || 0);
                    if ((cfg.fillStitchMode === 0)) {
                      if ((nxtKind === "chorus1")) {
                        chosenTr = 0;
                      } else {
                        if ((nxtKind === "prechorus")) {
                          chosenTr = 4;
                        } else {
                          if ((nxtKind === "chorus2")) {
                            chosenTr = (((p2 & 1) === 0) ? 5 : 1);
                          } else {
                            if (((nxtKind === "verse1") || (nxtKind === "verse2"))) {
                              chosenTr = 6;
                            } else {
                              if (((nxtKind === "bridge") || (nxtKind === "breakdown"))) {
                                chosenTr = 2;
                              } else {
                                if (((nxtKind === "chorus3") || (nxtKind === "climax"))) {
                                  chosenTr = 7;
                                } else {
                                  if ((nxtKind === "outro")) {
                                    chosenTr = 3;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      if ((cfg.fillStitchMode === 2)) {
                        chosenTr = ((nxtKind === "chorus1") ? 0 : (((nxtKind === "chorus3") || (nxtKind === "climax")) ? 7 : 1));
                      } else {
                        if ((cfg.fillStitchMode === 3)) {
                          chosenTr = ((nxtKind === "chorus1") ? 0 : ((nxtKind === "prechorus") ? 4 : (((p2 & 1) === 0) ? 2 : 3)));
                        }
                      }
                    }
                    if ((chosenTr !== ph2.transitionMode)) {
                      ph2.transitionMode = chosenTr;
                      if (mainPad2) {
                        mainPad2.transitionMode = chosenTr;
                      }
                      fillUpgrades = (fillUpgrades + 1);
                    }
                    var bLen2 = Math.max(4, cleanZero(Math.trunc((ph2.pulses || 8))));
                    var hasAnticPad = (padsByPh[p2].length > 1);
                    if ((((((chosenTr === 0) || (chosenTr === 5)) && nxtPh2.loud) && (nxtKind.indexOf("chorus") === 0)) && (bLen2 >= 4))) {
                      var wantDrop = ((chosenTr === 5) ? 1 : 2);
                      ph2.stopTimeDrop = wantDrop;
                      if (mainPad2) {
                        mainPad2.stopTimeDrop = wantDrop;
                        mainPad2.durPulses = Math.max(2, (bLen2 - wantDrop));
                      }
                      var n2Len = notes2.length;
                      for (var stepVd = 0; stepVd < n2Len; stepVd++) {
                        var vdIdx = ((n2Len - 1) - stepVd);
                        var vn = notes2[vdIdx];
                        if ((!vn.lyricProsody)) {
                          if ((vn.relPulse >= (bLen2 - wantDrop))) {
                            vn._removedByProducer = true;
                            notes2.splice(vdIdx, 1);
                            removedEvents = (removedEvents + 1);
                          } else {
                            if (((vn.relPulse + vn.durPulses) > (bLen2 - wantDrop))) {
                              vn.durPulses = Math.max(1, ((bLen2 - wantDrop) - vn.relPulse));
                            }
                          }
                        }
                      }
                    } else {
                      if ((((chosenTr !== 0) && (chosenTr !== 5)) && (ph2.stopTimeDrop > 0))) {
                        ph2.stopTimeDrop = 0;
                        if (mainPad2) {
                          mainPad2.stopTimeDrop = (hasAnticPad ? 1 : 0);
                          mainPad2.durPulses = Math.max(2, (bLen2 - (hasAnticPad ? 1 : 0)));
                        }
                      }
                    }
                    if (ph2.isFillBar) {
                      ph2.dir = (FILL_TAGS_8[(chosenTr & 7)] || "Tick-3 Fill !");
                    }
                  }
                  if (((notes2.length > 0) && (!(notes2[0] && notes2[0].lyricProsody)))) {
                    var lastLead2 = notes2[(notes2.length - 1)];
                    if ((lastLead2 && (!lastLead2.palm))) {
                      var nxtCh = (nxtPh2.chordStage || { "rootNum": 1, "rootDen": 1 });
                      var targetRatio = (((nxtNotes2.length > 0) && nxtNotes2[0].ratio) ? nxtNotes2[0].ratio : [(nxtCh.rootNum || 1), (nxtCh.rootDen || 1)]);
                      var revOp = ((p2 & 3) + 1);
                      var tOps = l02Ops.encodeFull((targetRatio[0] || 1), (targetRatio[1] || 1), false).ops;
                      var revRes = l02Ops.decodeFull([revOp].concat(tOps));
                      var revA = (toNumPlainPx(revRes.a) || 3);
                      var revB = (toNumPlainPx(revRes.b) || 2);
                      var revDegIdx = (gCfg ? genreOps.quantizePairToScale([revA, revB], gCfg.scaleMask18).degIdx : 0);
                      var targetFold = mOps.foldOctaveRatio((targetRatio[0] || 1), (targetRatio[1] || 1));
                      var targetCents = mOps.centsTenthsFromRatio(targetFold[0], targetFold[1]);
                      var bestLaunch = (degs[revDegIdx] || degs[0]);
                      var bestLaunchScore = (-99999);
                      for (var dl = 0; dl < nDeg; dl++) {
                        var candD = degs[dl];
                        if ((!chordHasRubWithRatio(ph2.chordStage, candD.ratio))) {
                          var distToTarget = circDist12000Px(candD.centsTenths, targetCents);
                          var distToRev = (Math.abs((dl - revDegIdx)) * 180);
                          var sc = ((2400 - Math.abs((distToTarget - 1900))) - distToRev);
                          if ((distToTarget < 120)) {
                            sc = (sc - 500);
                          }
                          if ((sc > bestLaunchScore)) {
                            bestLaunchScore = sc;
                            bestLaunch = candD;
                          }
                        }
                      }
                      lastLead2.ratio = [bestLaunch.ratio[0], bestLaunch.ratio[1]];
                      if (((ph2.transitionMode === 3) && (ph2.secKind !== "intro"))) {
                        lastLead2.transitionSlide = true;
                        lastLead2.octaveMul = 2;
                        lastLead2.graceFromRatio = [degs[0].ratio[0], degs[0].ratio[1]];
                      }
                      reverseAnchors = (reverseAnchors + 1);
                    }
                  }
                }
              }
            }
            var maxBarLoadBps = 0;
            var loadCeiling = ((cfg.qaStrictness >= 2) ? 3600 : 4142);
            if ((cfg.passCount >= 2)) {
              for (var p3 = 0; p3 < phrases.length; p3++) {
                var ph3 = phrases[p3];
                var mainPad3 = (padsByPh[p3][0] || null);
                var notes3 = notesByPh[p3];
                var isLyric3 = ((notes3.length > 0) && Boolean(notes3[0].lyricProsody));
                var loadHere = measureBarLoadBps(ph3, notes3, mainPad3);
                if ((((((cfg.qaStrictness >= 1) && (!ph3.isFillBar)) && (!isLyric3)) && (loadHere > loadCeiling)) && (notes3.length >= 4))) {
                  var mIdx = (notes3.length - 1);
                  var _wbCap_1 = 64, _wbCnt_1 = 0;
                  while ((((mIdx >= 1) && (loadHere > loadCeiling)) && (notes3.length > 2))) {
                    if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.song_producer: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                    var nCur = notes3[mIdx];
                    var nPrv = notes3[(mIdx - 1)];
                    if ((((((nCur.durPulses || 1) === 1) && ((nPrv.durPulses || 1) === 1)) && (!nPrv.palm)) && ((nPrv.relPulse + 1) === nCur.relPulse))) {
                      nPrv.durPulses = 2;
                      nCur._removedByProducer = true;
                      notes3.splice(mIdx, 1);
                      removedEvents = (removedEvents + 1);
                      mudThinned = (mudThinned + 1);
                      loadHere = measureBarLoadBps(ph3, notes3, mainPad3);
                    }
                    mIdx = (mIdx - 1);
                  }
                }
                if ((loadHere > maxBarLoadBps)) {
                  maxBarLoadBps = loadHere;
                }
                var mask4Here = ((ph3.stemMask4 === undefined) ? 15 : (ph3.stemMask4 & 15));
                if ((((((cfg.qaStrictness >= 2) && ph3.loud) && (mask4Here === 15)) && (!isLyric3)) && (notes3.length > 0))) {
                  var hasUpper = false;
                  var bestHookNote = null;
                  for (var ri = 0; ri < notes3.length; ri++) {
                    var rNote = notes3[ri];
                    var rc = (mOps.centsTenthsFromRatio(rNote.ratio[0], rNote.ratio[1]) + (((rNote.octaveMul || 1) > 1) ? 12000 : 0));
                    if ((rc >= 3600)) {
                      hasUpper = true;
                    }
                    if (((!rNote.palm) && ((!bestHookNote) || ((rNote.durPulses || 1) > (bestHookNote.durPulses || 1))))) {
                      bestHookNote = rNote;
                    }
                  }
                  if (((!hasUpper) && bestHookNote)) {
                    bestHookNote.octaveMul = 2;
                    registerLifts = (registerLifts + 1);
                  }
                }
              }
              var prevMelodicNote = null;
              for (var p4 = 0; p4 < phrases.length; p4++) {
                var ph4 = phrases[p4];
                var notes4 = notesByPh[p4];
                for (var qi = 0; qi < notes4.length; qi++) {
                  var qEv = notes4[qi];
                  if ((!qEv._removedByProducer)) {
                    var qCh = ((qEv.chordStage || ph4.chordStage) || { "rootNum": 1, "rootDen": 1 });
                    var resolvedR = mOps.resolveMelodicRatioWithGravity(qEv.ratio, qCh, cleanZero(Math.trunc((qEv.relPulse || 0))), (qEv.durPulses || 1), Boolean(qEv.palm));
                    if (((!qEv.palm) && chordHasRubWithRatio(qCh, resolvedR))) {
                      qEv.ratio = [(qCh.rootNum || 1), (qCh.rootDen || 1)];
                      resolvedR = mOps.foldOctaveRatio(qEv.ratio[0], qEv.ratio[1]);
                      clashRepairs = (clashRepairs + 1);
                    }
                    if (qEv.harmonyRatio) {
                      var hValid = mOps.resolveHarmonyRatioWithGravity(resolvedR, qEv.harmonyRatio, qCh);
                      if ((!hValid)) {
                        qEv.harmonyRatio = null;
                        clashRepairs = (clashRepairs + 1);
                      }
                    }
                    if (((!qEv.palm) && (!qEv.lyricProsody))) {
                      var curAbsC = (mOps.centsTenthsFromRatio(resolvedR[0], resolvedR[1]) + (((qEv.octaveMul || 1) > 1) ? 12000 : 0));
                      if ((prevMelodicNote && (cfg.qaStrictness >= 1))) {
                        var roleStr = String((qEv.role || ""));
                        var intentionalOct = ((((roleStr.indexOf("octave") >= 0) || (roleStr.indexOf("peak") >= 0)) || (roleStr.indexOf("slide") >= 0)) || (roleStr.indexOf("pinch") >= 0));
                        if (((((!intentionalOct) && ((qEv.durPulses || 1) === 1)) && ((qEv.octaveMul || 1) > 1)) && ((curAbsC - prevMelodicNote.absCents) > 13500))) {
                          qEv.octaveMul = 1;
                          curAbsC = (curAbsC - 12000);
                          cliffSmoothed = (cliffSmoothed + 1);
                        }
                      }
                      prevMelodicNote = { "absCents": curAbsC };
                    }
                  }
                }
              }
            } else {
              for (var mp = 0; mp < phrases.length; mp++) {
                var mLd = measureBarLoadBps(phrases[mp], notesByPh[mp], (padsByPh[mp][0] || null));
                if ((mLd > maxBarLoadBps)) {
                  maxBarLoadBps = mLd;
                }
              }
            }
            if ((removedEvents > 0)) {
              var kept = [];
              for (var ke = 0; ke < events.length; ke++) {
                if ((!events[ke]._removedByProducer)) {
                  kept.push(events[ke]);
                }
              }
              planObj.events = kept;
            }
            var activePasses = ((cfg.passCount === 1) ? 2 : 3);
            var totalFixes = ((((((reverseAnchors + fillUpgrades) + callResponseRests) + mudThinned) + registerLifts) + cliffSmoothed) + clashRepairs);
            planObj.producerCode12 = pCode;
            planObj.producerQa = { "producerCode12": pCode, "passes": activePasses, "reverseAnchors": cleanZero(reverseAnchors), "pocketLocks": cleanZero(pocketLocks), "fillUpgrades": cleanZero(fillUpgrades), "callResponseRests": cleanZero(callResponseRests), "mudThinned": cleanZero(mudThinned), "registerLifts": cleanZero(registerLifts), "cliffSmoothed": cleanZero(cliffSmoothed), "clashRepairs": cleanZero(clashRepairs), "peakLoadBps": cleanZero(maxBarLoadBps), "totalFixes": cleanZero(totalFixes), "summary": (((((((((activePasses + "-Pass Phi<->Psi \u2022 ") + reverseAnchors) + " Psi_d Anchors \u2022 ") + fillUpgrades) + " Arc Fills \u2022 Peak ") + maxBarLoadBps) + " bps \u2022 ") + ((((mudThinned + callResponseRests) + registerLifts) + cliffSmoothed) + clashRepairs)) + " QA Polishes") };
            return planObj;
          }
          function verifyCompiledBrick() {
            for (var c = 16384; c < 20480; c++) {
              var d = decodeProducer12(c);
              if (!(((d.code === c) && (encodeProducer12(d) === c)))) return false;
            }
            var pSample = encodeProducer12(PRODUCER_PRESETS_6[0].spec);
            var pxHex = packPatchHex(pSample);
            var rawB = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              rawB[bi] = (parseInt(pxHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(rawB);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var bad = (((("PX1" + byteToHex2Px(mut[0])) + byteToHex2Px(mut[1])) + byteToHex2Px(mut[2])) + byteToHex2Px(mut[3]));
              var healed = unpackAndHealPatchHex(bad);
              if (!((((healed.healedBit === bit) && (healed.code === pSample)) && (healed.hex === pxHex)))) return false;
            }
            var genreOps = genrePort.ops;
            var mockG = genreOps.encodeCartridge29(genreOps.GENRE_LIBRARY_9[0]);
            var mockPlan = { "useCyclicRiff": true, "genreCode29": mockG, "phrases": [{ "idx": 1, "secKind": "verse1", "loud": false, "pulses": 8, "startPulse": 0, "isFillBar": true, "isSectionEndBar": true, "transitionMode": 0, "stopTimeDrop": 0, "stemMask4": 15, "l02AccentMask": 9, "l02ChugMask": 4, "chordStage": { "rootNum": 8, "rootDen": 5, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] }, "dir": "Tick-3 Fill !" }, { "idx": 2, "secKind": "chorus1", "loud": true, "pulses": 8, "startPulse": 8, "isFillBar": false, "isSectionEndBar": false, "transitionMode": 0, "stopTimeDrop": 0, "stemMask4": 15, "l02AccentMask": 17, "l02ChugMask": 0, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] }, "dir": "Phi_s L_rad" }], "events": [{ "kind": "riff_note", "phraseIdx": 0, "pulse": 0, "relPulse": 0, "durPulses": 2, "ratio": [1, 1], "octaveMul": 1, "palm": false, "chordStage": { "rootNum": 8, "rootDen": 5, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "kind": "riff_note", "phraseIdx": 0, "pulse": 4, "relPulse": 4, "durPulses": 2, "ratio": [3, 2], "octaveMul": 1, "palm": false, "chordStage": { "rootNum": 8, "rootDen": 5, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "kind": "chord_pad", "phraseIdx": 0, "pulse": 0, "durPulses": 8, "isFillBar": true, "isSectionEndBar": true, "stopTimeDrop": 0, "chordStage": { "rootNum": 8, "rootDen": 5, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] } }, { "kind": "riff_note", "phraseIdx": 1, "pulse": 8, "relPulse": 0, "durPulses": 2, "ratio": [3, 2], "octaveMul": 1, "palm": false, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }, { "kind": "chord_pad", "phraseIdx": 1, "pulse": 8, "durPulses": 8, "isFillBar": false, "isSectionEndBar": false, "stopTimeDrop": 0, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }] };
            produceSongPlan(mockPlan, pSample, mockG);
            if (!((((mockPlan.producerQa && (mockPlan.producerQa.passes === 3)) && (mockPlan.producerQa.reverseAnchors >= 1)) && (mockPlan.phrases[0].stopTimeDrop === 2)))) return false;
            var badCode = false;
            try {
              encodeProducer12(20480);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodePxPrimary((-1 * 0));
            } catch (e2) {
              badNegZ = (e2 instanceof RangeError);
            }
            if (!(badNegZ)) return false;
            var badHex = false;
            try {
              unpackAndHealPatchHex("ZZ900000000");
            } catch (e3) {
              badHex = (e3 instanceof RangeError);
            }
            if (!(badHex)) return false;
            return true;
          }
          var _opsObj = {
            PRODUCER_PRESETS_6: PRODUCER_PRESETS_6,
            encodeProducer12: encodeProducer12,
            decodeProducer12: decodeProducer12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            measureBarLoadBps: measureBarLoadBps,
            produceSongPlan: produceSongPlan
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeProducer12,
            decode: decodePxPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_song_producer);
    })();

    return DQF;
  }

  install_music_song_producer._dqfInstallId = "install_music_song_producer";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_song_producer);
  }
  if (root && root.DQF) {
    root.DQF.install_music_song_producer = install_music_song_producer;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_song_producer: install_music_song_producer };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
