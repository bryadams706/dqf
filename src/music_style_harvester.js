/* @dqf-generated-from src/dqf/music_style_harvester.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_style_harvester.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_style_harvester.cart.dqf
 * Bricks (1): dqf.style_harvester
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_style_harvester(DQF) {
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
        id: "dqf.style_harvester",
        kind: "codec",
        requires: ["wire.pack_style_harvester", "z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape", "dqf.guitar_arranger", "dqf.gravity_baseline", "dqf.macro_song_form", "dqf.music_lattice", "dqf.genre_cartridge", "dqf.chord_progression", "dqf.distortion_cartridge", "dqf.fx_rack", "dqf.cymbal_cartridge", "dqf.gravity_cartridge", "dqf.song_producer", "dqf.midi_ji"],
        optional: ["wire.lz62_bundle", "wire.radix5_48"],
        legacyAlias: "styleHarvester",
        pins: { in: "style_source", out: "style_rig_v1" },
        doc: {
          summary: "Zero-float Exclusion-Fence (.mid / Roman-Chord / ASCII-Tab) style peeler, bounded Inverse-L02 progression miner, MX1 1-bit self-healing style descriptor & 36-Rig 6-Pack Style Atlas.",
          in: "Uint8Array .mid bytes, decoded { bpm, ppq, notes }, chord/ASCII-tab text, or StyleRig / MX1 hex string",
          out: "Zero-melody StyleRig integer envelope { mx1Hex, sx1Hex, genreId, tonicHz, bpm, timeSig, macroForm, progSeed, verseCx1, chorusCx1, genre29, dist13, fx12, cym12, grav16, prod12, arr12, base12, pocketMask8 }",
          rosettaRef: ["KERNEL", "L01", "L02", "S08", "S31", "S37", "S38"],
          title: "16-Bit Exclusion-Fence Music Style Harvester & 6-Pack Atlas (MX1)",
          l1: "Peels {{skin_tap}} melodies, titles, and lyrics at the Exclusion Fence while extracting pure-integer harmonic, rhythmic, and guitar-voicing descriptors.",
          eq: "code16 = genreIdx | (formIdx << 4) | (meterIdx << 8) | (arpIdx << 11) | (minorFlag << 14) | (highGainFlag << 15)",
          l3: "Runs bidirectional Phi_s/Psi_d + [S31] (4,4) + 4-bar cyclic-rotation Inverse-L02 preimage search and packs 6 toggleable era/technique Style Atlas packs + MX1R lossless rig wires sealed via {{ecc_chiral16}}.",
          specRef: "docs/DQF_DESIGN_PRINCIPLES.md",
          patch: {"prefix": "MX1", "base": 262144, "span": 65536, "fields": [["genreIdx", 4], ["formIdx", 4], ["meterIdx", 3], ["arpIdx", 3], ["minorFlag", 1], ["highGainFlag", 1]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)", "Exclusion Fence ((-7,5)%): strip all proper nouns, lyrics, and raw MIDI note sequences; emit strictly key-normalized integer cartridge codes", "Bound Inverse-L02 preimage search to CRC_v2 + D_snap <= 7 and D_snap <= 5 so lookup builds in < 15 ms and fits 48-bit 0xR5 wire", "Consume 180-deg Chiral16-sealed data.style_harvester Native Pack with zero regexes; CLASS-09: zero Extended_Pictographic emojis; CLASS-17: decodeMx16/decodeSx16 must return code: w"]
        },
        uiSpec: {"socketKind": "music_shaper", "controls": [{"key": "genreIdx", "label": "Style Genre", "bits": 4, "min": 0, "max": 12, "def": 0, "options": ["0: Seattle Grunge", "1: Siamese Dream", "2: Duplex 12/8", "3: Baritone Drop", "4: Sludge Doom", "5: Odd 7/8", "6: Alt Indie 90s", "7: Chicago Blues", "8: Modal Funk", "9: Orbital JI", "10: Outrun", "11: Chip Arcade", "12: Silver-Pell"]}, {"key": "formIdx", "label": "Macro Form", "bits": 4, "min": 0, "max": 13, "def": 0, "options": ["0: Quiet/Loud", "1: Tease Slam", "2: Post-Grunge Hook", "3: Nu Hybrid Drop", "4: Baritone Trio", "5: Sludge Harmony", "6: Funk Alt", "7: Pop Modern", "8: Chorus First", "9: Post Arch", "10: 12-Bar Blues", "11: AABA 32", "12: Build Drop", "13: Arcade Loop"]}, {"key": "meterIdx", "label": "Meter", "bits": 3, "min": 0, "max": 5, "def": 0, "options": ["0: 4/4", "1: 6/8", "2: 7/8", "3: 3/4", "4: 5/4", "5: 12/8"]}, {"key": "arpIdx", "label": "Verse Arp", "bits": 3, "min": 0, "max": 7, "def": 1}, {"key": "minorFlag", "label": "Minor Mode", "bits": 1, "min": 0, "max": 1, "def": 1, "options": ["0: Major", "1: Minor"]}, {"key": "highGainFlag", "label": "High Gain", "bits": 1, "min": 0, "max": 1, "def": 1, "options": ["0: Clean/Edge", "1: High-Gain Stack"]}]},
        datum: function () { return {"schema": "DQF-STYLE-RIG-V1", "id": "pnw_seattle_quiet_loud", "title": "Seattle Quiet/Loud Drop-D", "packId": "pack_pnw_grunge", "mx1Code16": 311808, "mx1Hex": "MX1C2009C9F", "sx1Code16": 311808, "sx1Hex": "MX1C2009C9F", "tonicHz": 147, "isMinor": 1, "bpm": 118, "timeSig": "4_4", "macroForm": "quiet_loud", "genreId": "grunge_seattle", "progSeed": [-27, -17], "verseCx1": -1, "chorusCx1": 198989, "riffSeed": [7, 5], "pocketMask8": 181, "grooveMode": "iso_lrad_counter"}; },
        create: function (ports) {
          var packStyle = ports["wire.pack_style_harvester"];
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var l02Port = ports["dqf.l02_tape"];
          var arrPort = ports["dqf.guitar_arranger"];
          var basePort = ports["dqf.gravity_baseline"];
          var macroPort = ports["dqf.macro_song_form"];
          var mPort = ports["dqf.music_lattice"];
          var genrePort = ports["dqf.genre_cartridge"];
          var progPort = ports["dqf.chord_progression"];
          var distPort = ports["dqf.distortion_cartridge"];
          var fxPort = ports["dqf.fx_rack"];
          var cymPort = ports["dqf.cymbal_cartridge"];
          var gravPort = ports["dqf.gravity_cartridge"];
          var prodPort = ports["dqf.song_producer"];
          var midiPort = ports["dqf.midi_ji"];
          var _optRef_bundlePort = null;
          function _getOpt_bundlePort() {
            if (_optRef_bundlePort !== null) return _optRef_bundlePort;
            _optRef_bundlePort = ports.optional("wire.lz62_bundle");
            return _optRef_bundlePort;
          }
          var bundlePort = {
            get: _getOpt_bundlePort,
            get ops() { var p = _getOpt_bundlePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_bundlePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_bundlePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_bundlePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_bundlePort(); return p ? p.stepRev : null; }
          };
          var _optRef_radix5Port = null;
          function _getOpt_radix5Port() {
            if (_optRef_radix5Port !== null) return _optRef_radix5Port;
            _optRef_radix5Port = ports.optional("wire.radix5_48");
            return _optRef_radix5Port;
          }
          var radix5Port = {
            get: _getOpt_radix5Port,
            get ops() { var p = _getOpt_radix5Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_radix5Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_radix5Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_radix5Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_radix5Port(); return p ? p.stepRev : null; }
          };
          var MX1_BASE = 262144;
          var MX1_LIMIT = 327680;
          var STUDIO_KEYS_17 = [110, 117, 124, 132, 139, 147, 156, 165, 176, 185, 198, 208, 220, 234, 264, 297, 440];
          var PC_TO_TONIC_HZ_12 = [132, 139, 147, 156, 165, 176, 185, 198, 208, 110, 117, 124];
          var MINOR_PROFILE_12 = [6, 1, 3, 5, 1, 4, 1, 5, 4, 2, 4, 2];
          var MAJOR_PROFILE_12 = [6, 1, 3, 1, 5, 4, 1, 5, 1, 4, 2, 3];
          var SEMI_TO_ROMAN_MINOR_12 = [0, 2, 3, 5, 6, 8, 10, 11, 13, 14, 15, 6];
          var SEMI_TO_ROMAN_MAJOR_12 = [1, 2, 4, 5, 7, 9, 10, 12, 13, 14, 15, 7];
          var METER_LIST_6 = ["4_4", "6_8", "7_8", "3_4", "5_4", "12_8"];
          var GENRE_IDS_12 = ["grunge_seattle", "pumpkins_dream", "apc_duplex12", "staind_baritone", "grunge_sludge", "grunge_odd7", "alt_indie90s", "chicago_blues", "modal_funk_jazz", "dqf_orbital_ji", "synth_outrun", "chip_arcade", "dqf_silver_pell"];
          var FORM_IDS_14 = ["quiet_loud", "tease_slam", "postgrunge_hook", "nu_hybrid_drop", "baritone_trio", "sludge_doom_harmony", "funk_alt_dynamic", "pop_modern", "chorus_first", "post_arch", "blues_12bar", "aaba_32", "build_drop", "arcade_loop"];
          var NOTE_NAME_TO_PC = {"C": 0, "C#": 1, "DB": 1, "D": 2, "D#": 3, "EB": 3, "E": 4, "F": 5, "F#": 6, "GB": 6, "G": 7, "G#": 8, "AB": 8, "A": 9, "A#": 10, "BB": 10, "B": 11};
          var ROMAN_TOKEN_MAP = {"i": 0, "I": 1, "bII": 2, "N6": 2, "ii": 3, "ii\u00b0": 3, "II": 4, "bIII": 5, "iii": 6, "III": 7, "iv": 8, "IV": 9, "#IV": 10, "#IV\u00b0": 10, "bV": 10, "v": 11, "V": 12, "V7": 12, "bVI": 13, "vi": 14, "VI": 14, "bVII": 15, "VII": 15};
          var EMBEDDED_STYLE_PACKS_6 = [];
          var MX_CACHE = {"invProg": null};
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L198 [= MESH] */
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
            /* @dqf:L214 [= MESH] */
            return (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95));
          }
          function hasAnyWordCiV3(text, words) {
            /* @dqf:L219 [= MESH] */
            var low = String((text || "")).toLowerCase();
            var n = low.length;
            for (var w = 0; w < words.length; w++) {
              var pat = words[w];
              var m = pat.length;
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (n - m))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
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
            /* @dqf:L243 [= MESH] */
            var low = String((text || "")).toLowerCase();
            for (var i = 0; i < subs.length; i++) {
              if ((low.indexOf(subs[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function extractCleanMxHex8(hexStr) {
            /* @dqf:L254 [= MESH] */
            var s = String((hexStr || "")).trim();
            var p3 = s.slice(0, 3).toUpperCase();
            if (((p3 === "MX1") || (p3 === "SX1"))) {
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
          function isMxOrSxHex11(raw) {
            /* @dqf:L271 [= MESH] */
            var s = String((raw || ""));
            if ((s.length !== 11)) {
              return false;
            }
            var p3 = s.slice(0, 3).toUpperCase();
            if (((p3 !== "MX1") && (p3 !== "SX1"))) {
              return false;
            }
            for (var i = 3; i < 11; i++) {
              var cc = s.charCodeAt(i);
              if ((!((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))) || ((cc >= 97) && (cc <= 102))))) {
                return false;
              }
            }
            return true;
          }
          function sanitizeStyleIdMx(raw) {
            /* @dqf:L290 [= MESH] */
            var s = String((raw || "peeled_style"));
            var out = "";
            var i = 0;
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while (((i < s.length) && (out.length < 48))) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var cc = s.charCodeAt(i);
              if (((((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95)) || (cc === 45))) {
                out += s.charAt(i);
              } else {
                out += "_";
              }
              i += 1;
            }
            return (out || "peeled_style");
          }
          function isAllowedChordSuffixMx(suf) {
            /* @dqf:L307 [= MESH] */
            return ((((((((((suf === "") || (suf === "5")) || (suf === "7")) || (suf === "m7")) || (suf === "maj7")) || (suf === "sus2")) || (suf === "sus4")) || (suf === "add9")) || (suf === "dim")) || (suf === "\u00b0"));
          }
          function parseChordToken(tok) {
            /* @dqf:L312 [= MESH] */
            var s = String((tok || "")).trim();
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while (((s.length > 0) && ((s.charAt(0) === "(") || (s.charAt(0) === "[")))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              s = s.slice(1);
            }
            var _wbCap_4 = 1048576, _wbCnt_4 = 0;
            while ((s.length > 0)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              var lc = s.charAt((s.length - 1));
              if (((((lc === ")") || (lc === "]")) || (lc === ",")) || (lc === ";"))) {
                s = s.slice(0, (-1));
              } else {
                break;
              }
            }
            if ((!s)) {
              return null;
            }
            var romBases = ["bIII", "bVII", "#IV\u00b0", "ii\u00b0", "#IV", "bII", "bVI", "iii", "III", "VII", "bV", "ii", "II", "iv", "IV", "vi", "VI", "V7", "i", "I", "v", "V"];
            for (var rb = 0; rb < romBases.length; rb++) {
              var candB = romBases[rb];
              if ((s.indexOf(candB) === 0)) {
                var sufR = s.slice(candB.length);
                if (isAllowedChordSuffixMx(sufR)) {
                  var idxR = ROMAN_TOKEN_MAP[candB];
                  if ((idxR !== undefined)) {
                    if (((candB === "V") && (sufR === "7"))) {
                      idxR = 12;
                    }
                    return { "kind": "roman", "romanIdx": idxR, "suffix": sufR };
                  }
                }
              }
            }
            var mainPart = s;
            var slashIdx = s.indexOf("/");
            if ((slashIdx > 0)) {
              var bassPart = s.slice((slashIdx + 1));
              if (((bassPart.length < 1) || (bassPart.length > 2))) {
                return null;
              }
              var bc0 = bassPart.charCodeAt(0);
              if ((!((bc0 >= 65) && (bc0 <= 71)))) {
                return null;
              }
              if ((((bassPart.length === 2) && (bassPart.charAt(1) !== "#")) && (bassPart.charAt(1) !== "b"))) {
                return null;
              }
              mainPart = s.slice(0, slashIdx);
            }
            var c0 = mainPart.charCodeAt(0);
            if ((!((c0 >= 65) && (c0 <= 71)))) {
              return null;
            }
            var pos = 1;
            var accCh = "";
            if (((pos < mainPart.length) && ((mainPart.charAt(pos) === "#") || (mainPart.charAt(pos) === "b")))) {
              accCh = mainPart.charAt(pos);
              pos += 1;
            }
            var rootKey = (mainPart.charAt(0) + accCh).toUpperCase();
            var pc = NOTE_NAME_TO_PC[rootKey];
            if ((pc === undefined)) {
              return null;
            }
            var rest = mainPart.slice(pos);
            var hasMinPrefix = false;
            if ((rest.slice(0, 3) === "min")) {
              hasMinPrefix = true;
              rest = rest.slice(3);
            } else if ((rest.charAt(0) === "-")) {
              hasMinPrefix = true;
              rest = rest.slice(1);
            } else if (((rest.charAt(0) === "m") && (rest.slice(0, 3) !== "maj"))) {
              hasMinPrefix = true;
              rest = rest.slice(1);
            }
            if ((!isAllowedChordSuffixMx(rest))) {
              return null;
            }
            var isMin = Boolean((((hasMinPrefix || (rest === "m7")) || (rest === "dim")) || (rest === "\u00b0")));
            var isDom7 = ((rest === "7") && (!isMin));
            return { "kind": "named", "pc": pc, "isMinor": isMin, "isPower5": (rest === "5"), "isDom7": isDom7, "suffix": rest };
          }
          function splitLinesCrLfMx(text) {
            /* @dqf:L396 [= MESH] */
            var raw = String((text || "")).split("\n");
            for (var i = 0; i < raw.length; i++) {
              var ln = raw[i];
              if (((ln.length > 0) && (ln.charCodeAt((ln.length - 1)) === 13))) {
                raw[i] = ln.slice(0, (-1));
              }
            }
            return raw;
          }
          function splitWsMx(text) {
            /* @dqf:L408 [= MESH] */
            var s = String((text || ""));
            var out = [];
            var cur = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((cc <= 32)) {
                if ((cur.length > 0)) {
                  out.push(cur);
                  cur = "";
                }
              } else {
                cur += s.charAt(i);
              }
            }
            if ((cur.length > 0)) {
              out.push(cur);
            }
            return out;
          }
          function splitChordDelimsMx(bodyL) {
            /* @dqf:L430 [= MESH] */
            var s = String((bodyL || ""));
            var out = [];
            var cur = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              var isDel = ((((((((cc <= 32) || (cc === 124)) || (cc === 45)) || (cc === 62)) || (cc === 8211)) || (cc === 8212)) || (cc === 44)) || (cc === 47));
              if (isDel) {
                if ((cur.length > 0)) {
                  out.push(cur);
                  cur = "";
                }
              } else {
                cur += s.charAt(i);
              }
            }
            if ((cur.length > 0)) {
              out.push(cur);
            }
            return out;
          }
          function isDigits2Or3Mx(s) {
            /* @dqf:L453 [= MESH] */
            if ((((!s) || (s.length < 2)) || (s.length > 3))) {
              return false;
            }
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((cc < 48) || (cc > 57))) {
                return false;
              }
            }
            return true;
          }
          function extractBpmFromTextMx(text) {
            /* @dqf:L467 [= MESH] */
            var toks = splitChordDelimsMx(String((text || "")).split(":").join(" ").split("=").join(" "));
            for (var i = 0; i < toks.length; i++) {
              var t = toks[i];
              var up = t.toUpperCase();
              if ((((up === "BPM") && (i > 0)) && isDigits2Or3Mx(toks[(i - 1)]))) {
                return clampInt(parseInt(toks[(i - 1)], 10), 40, 800);
              }
              if ((((up.length >= 5) && (up.slice((-3)) === "BPM")) && isDigits2Or3Mx(up.slice(0, (-3))))) {
                return clampInt(parseInt(up.slice(0, (-3)), 10), 40, 800);
              }
              if ((((up === "TEMPO") && ((i + 1) < toks.length)) && isDigits2Or3Mx(toks[(i + 1)]))) {
                return clampInt(parseInt(toks[(i + 1)], 10), 40, 800);
              }
            }
            return 0;
          }
          function extractTimeSigMx(text) {
            /* @dqf:L486 [= MESH] */
            var cands = ["12/8", "7/8", "6/8", "5/4", "3/4", "4/4"];
            var s = String((text || ""));
            for (var c = 0; c < cands.length; c++) {
              var pat = cands[c];
              var idx = s.indexOf(pat);
              if ((idx >= 0)) {
                var bOk = ((idx === 0) || (!isWordCharCodeV3(s.charCodeAt((idx - 1)))));
                var aOk = (((idx + pat.length) >= s.length) || (!isWordCharCodeV3(s.charCodeAt((idx + pat.length)))));
                if ((bOk && aOk)) {
                  return pat.split("/").join("_");
                }
              }
            }
            return "";
          }
          function matchDropKeyMx(lowText, noteLower) {
            /* @dqf:L504 [= MESH] */
            var pos = 0;
            var _wbCap_5 = 1048576, _wbCnt_5 = 0;
            while ((pos < lowText.length)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              var idx = lowText.indexOf("drop", pos);
              if ((idx < 0)) {
                return false;
              }
              var k = (idx + 4);
              var _wbCap_6 = 1048576, _wbCnt_6 = 0;
              while (((k < lowText.length) && ((lowText.charCodeAt(k) <= 32) || (lowText.charAt(k) === "-")))) {
                if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                k += 1;
              }
              if ((lowText.slice(k, (k + noteLower.length)) === noteLower)) {
                var endIdx = (k + noteLower.length);
                if ((noteLower.slice((-1)) === "#")) {
                  return true;
                }
                var nextCh = ((endIdx < lowText.length) ? lowText.charCodeAt(endIdx) : 0);
                if (((!isWordCharCodeV3(nextCh)) && (lowText.charAt(endIdx) !== "#"))) {
                  return true;
                }
              }
              pos = (idx + 4);
            }
            return false;
          }
          function extractExplicitTuningHzMx(text) {
            /* @dqf:L531 [= MESH] */
            var low = String((text || "")).toLowerCase();
            if (matchDropKeyMx(low, "c#")) {
              return 139;
            }
            if (matchDropKeyMx(low, "c")) {
              return 132;
            }
            if (matchDropKeyMx(low, "b")) {
              return 124;
            }
            if ((matchDropKeyMx(low, "a") || (low.indexOf("baritone") >= 0))) {
              return 110;
            }
            if (matchDropKeyMx(low, "d")) {
              return 147;
            }
            if ((((low.indexOf("eb standard") >= 0) || (low.indexOf("half-step") >= 0)) || (low.indexOf("half step") >= 0))) {
              return 156;
            }
            if ((low.indexOf("e standard") >= 0)) {
              return 165;
            }
            return 0;
          }
          function isPmMarkerLineMx(ln) {
            /* @dqf:L558 [= MESH] */
            if ((((!ln) || (ln.length < 3)) || (ln.slice(0, 2).toUpperCase() !== "PM"))) {
              return false;
            }
            var c2 = ln.charAt(2);
            return ((((c2 === "-") || (c2 === ".")) || (c2 === "|")) || (ln.charCodeAt(2) <= 32));
          }
          function countPmDashCharsMx(ln) {
            /* @dqf:L567 [= MESH] */
            var cnt = 0;
            for (var i = 0; i < ln.length; i++) {
              var ch = ln.charAt(i);
              if ((((((ch === "-") || (ch === ".")) || (ch === "x")) || (ch === "X")) || (ch === "*"))) {
                cnt += 1;
              }
            }
            return cnt;
          }
          function parseTabStaffLineMx(ln) {
            /* @dqf:L579 [= MESH] */
            if (((!ln) || (ln.length < 10))) {
              return null;
            }
            var c0 = ln.charAt(0);
            if (("eEBGDAaCcFf".indexOf(c0) < 0)) {
              return null;
            }
            var pos = 1;
            if (((pos < ln.length) && ((ln.charAt(pos) === "#") || (ln.charAt(pos) === "b")))) {
              pos += 1;
            }
            var sName = ln.slice(0, pos);
            var _wbCap_7 = 1048576, _wbCnt_7 = 0;
            while (((pos < ln.length) && (ln.charCodeAt(pos) <= 32))) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              pos += 1;
            }
            if (((pos >= ln.length) || (ln.charAt(pos) !== "|"))) {
              return null;
            }
            pos += 1;
            var endPos = pos;
            var _wbCap_8 = 1048576, _wbCnt_8 = 0;
            while ((endPos < ln.length)) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              var ch = ln.charAt(endPos);
              var cc = ln.charCodeAt(endPos);
              var ok = (((cc <= 32) || ((cc >= 48) && (cc <= 57))) || ("-hHpPsSbB/\\~xX*|".indexOf(ch) >= 0));
              if ((!ok)) {
                break;
              }
              endPos += 1;
            }
            var body = ln.slice(pos, endPos);
            if (((body.length > 0) && (body.charAt((body.length - 1)) === "|"))) {
              body = body.slice(0, (-1));
            }
            if (((body.length < 8) || (body.indexOf("-") < 0))) {
              return null;
            }
            var noteHits = 0;
            var flareHits = 0;
            var slideBendHits = 0;
            var muteHits = 0;
            var inDig = false;
            for (var i = 0; i < body.length; i++) {
              var bc = body.charAt(i);
              var bcc = body.charCodeAt(i);
              if (((bcc >= 48) && (bcc <= 57))) {
                if ((!inDig)) {
                  noteHits += 1;
                  inDig = true;
                }
              } else {
                inDig = false;
                if (("hHpP".indexOf(bc) >= 0)) {
                  flareHits += 1;
                } else if (("bB/\\~".indexOf(bc) >= 0)) {
                  slideBendHits += 1;
                } else if (((bc === "x") || (bc === "X"))) {
                  muteHits += 1;
                }
              }
            }
            return { "str": sName, "body": body, "noteHits": noteHits, "flareHits": flareHits, "slideBendHits": slideBendHits, "muteHits": muteHits };
          }
          function isHeaderMetaLineMx(rawL) {
            /* @dqf:L644 [= MESH] */
            var low = String((rawL || "")).toLowerCase();
            var keys = ["artist", "title", "song", "tuning", "tempo", "key", "meter", "author", "album"];
            for (var i = 0; i < keys.length; i++) {
              var k = keys[i];
              if ((low.indexOf(k) === 0)) {
                var p = k.length;
                var _wbCap_9 = 1048576, _wbCnt_9 = 0;
                while (((p < low.length) && (low.charCodeAt(p) <= 32))) {
                  if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                  p += 1;
                }
                if (((p < low.length) && ((low.charAt(p) === ":") || (low.charAt(p) === "=")))) {
                  return true;
                }
              }
            }
            return false;
          }
          function parseSectionHeaderLineMx(rawL) {
            /* @dqf:L663 [= MESH] */
            var s = String((rawL || "")).trim();
            if ((!s)) {
              return null;
            }
            var hadBracket = false;
            if ((s.charAt(0) === "[")) {
              hadBracket = true;
              s = s.slice(1).trim();
            }
            var low = s.toLowerCase();
            var prefixes = ["pre-chorus", "pre chorus", "prechorus", "breakdown", "intro", "verse", "chorus", "hook", "bridge", "solo", "outro", "pre"];
            for (var i = 0; i < prefixes.length; i++) {
              var pf = prefixes[i];
              if ((low.indexOf(pf) === 0)) {
                var pos = pf.length;
                if (((pf === "verse") || (pf === "chorus"))) {
                  var _wbCap_10 = 1048576, _wbCnt_10 = 0;
                  while (((pos < s.length) && (s.charCodeAt(pos) <= 32))) {
                    if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                    pos += 1;
                  }
                  var _wbCap_11 = 1048576, _wbCnt_11 = 0;
                  while ((((pos < s.length) && (s.charCodeAt(pos) >= 48)) && (s.charCodeAt(pos) <= 57))) {
                    if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                    pos += 1;
                  }
                }
                var tag = s.slice(0, pos).trim().toLowerCase();
                var _wbCap_12 = 1048576, _wbCnt_12 = 0;
                while (((pos < s.length) && (s.charCodeAt(pos) <= 32))) {
                  if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
                  pos += 1;
                }
                var closedBracket = false;
                if (((pos < s.length) && (s.charAt(pos) === "]"))) {
                  closedBracket = true;
                  pos += 1;
                  var _wbCap_13 = 1048576, _wbCnt_13 = 0;
                  while (((pos < s.length) && (s.charCodeAt(pos) <= 32))) {
                    if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                    pos += 1;
                  }
                }
                var hasSep = false;
                if (((pos < s.length) && (((s.charAt(pos) === ":") || (s.charAt(pos) === "=")) || (s.charAt(pos) === "-")))) {
                  hasSep = true;
                  pos += 1;
                }
                if ((hadBracket && closedBracket)) {
                  return { "sec": tag, "body": s.slice(pos).trim() };
                }
                if (((!hadBracket) && (hasSep || (pos === s.length)))) {
                  return { "sec": tag, "body": s.slice(pos).trim() };
                }
              }
            }
            return null;
          }
          function scrubDropTuningTagsMx(bodyL) {
            /* @dqf:L716 [= MESH] */
            var toks = splitWsMx(bodyL);
            var out = [];
            for (var i = 0; i < toks.length; i++) {
              var low = toks[i].toLowerCase();
              if (((low.indexOf("drop-") === 0) || (low === "drop"))) {
                continue;
              }
              out.push(toks[i]);
            }
            return out.join(" ");
          }
          function scanChordTextFlagsMx(text) {
            /* @dqf:L730 [= MESH] */
            var toks = splitChordDelimsMx(text);
            var hasSusAdd9 = false;
            var hasPower5 = false;
            var hasDom7 = false;
            for (var i = 0; i < toks.length; i++) {
              var p = parseChordToken(toks[i]);
              if ((!p)) {
                continue;
              }
              if ((((p.suffix === "sus2") || (p.suffix === "sus4")) || (p.suffix === "add9"))) {
                hasSusAdd9 = true;
              }
              if (((p.kind === "named") && p.isPower5)) {
                hasPower5 = true;
              }
              if ((((p.kind === "named") && p.isDom7) || (((p.kind === "roman") && (p.romanIdx === 12)) && (toks[i].indexOf("7") >= 0)))) {
                hasDom7 = true;
              }
            }
            return { "hasSusAdd9": hasSusAdd9, "hasPower5": hasPower5, "hasDom7": hasDom7 };
          }
          function hasDadaNoteTokenMx(text) {
            /* @dqf:L754 [= MESH] */
            var toks = splitWsMx(text);
            for (var i = 0; i < toks.length; i++) {
              var t = toks[i];
              if ((((((t.indexOf("distorted") === 0) || (t.indexOf("clean") === 0)) || (t.indexOf("leads") === 0)) && (t.indexOf(":note:s") > 0)) && (t.indexOf(":f") > 0))) {
                return true;
              }
            }
            return false;
          }
          function populateEmbeddedStylePacks6(frameIn) {
            /* @dqf:L766 [= MESH] */
            var d = (DQF.getData ? DQF.getData("data.style_harvester") : null);
            if (((!d) || (!Array.isArray(d.RAW_STYLE_PACKS_6)))) {
              throw new Error("dqf.style_harvester: missing data.style_harvester Native Pack.");
            }
            EMBEDDED_STYLE_PACKS_6.length = 0;
            var rawPacks = d.RAW_STYLE_PACKS_6;
            for (var p = 0; p < rawPacks.length; p++) {
              var rp = rawPacks[p];
              var builtStyles = [];
              for (var s = 0; s < rp.styles.length; s++) {
                builtStyles.push(buildCompleteStyleRig(rp.styles[s]));
              }
              EMBEDDED_STYLE_PACKS_6.push({ "id": rp.id, "title": rp.title, "era": rp.era, "styles": builtStyles });
            }
          }
          function cleanZero(x) {
            /* @dqf:L784 [= MESH] */
            return ((x === 0) ? 0 : x);
          }
          function clampInt(v, lo, hi) {
            /* @dqf:L789 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : n));
          }
          function snapStudioTonicHz(hzIn) {
            /* @dqf:L795 [= MESH] */
            var target = clampInt((hzIn || 147), 100, 460);
            var best = 147;
            var bestDiff = 99999;
            for (var i = 0; i < STUDIO_KEYS_17.length; i++) {
              var d = Math.abs((STUDIO_KEYS_17[i] - target));
              if ((d < bestDiff)) {
                bestDiff = d;
                best = STUDIO_KEYS_17[i];
              }
            }
            return best;
          }
          function fromMxPayload16(u16) {
            /* @dqf:L810 [= MESH] */
            return cleanZero((MX1_BASE + (cleanZero(Math.trunc((u16 || 0))) & 65535)));
          }
          function encodeSx16(specIn) {
            /* @dqf:L815 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = cleanZero(Math.trunc(specIn));
              if (((cNum < MX1_BASE) || (cNum >= MX1_LIMIT))) {
                throw new RangeError((("dqf.style_harvester: out-of-keyway MX1 code " + specIn) + " (expected 262144..327679)"));
              }
              return cleanZero(cNum);
            }
            var s = (specIn || {});
            var gIdx = clampInt(((s.genreIdx !== undefined) ? s.genreIdx : GENRE_IDS_12.indexOf(String((s.genreId || "grunge_seattle")))), 0, 15);
            var fIdx = clampInt(((s.formIdx !== undefined) ? s.formIdx : FORM_IDS_14.indexOf(String((s.macroForm || "quiet_loud")))), 0, 15);
            var mIdx = clampInt(((s.meterIdx !== undefined) ? s.meterIdx : METER_LIST_6.indexOf(String((s.timeSig || "4_4")))), 0, 7);
            var aIdx = clampInt(((s.arpIdx !== undefined) ? s.arpIdx : 1), 0, 7);
            var minF = ((s.minorFlag !== undefined) ? (s.minorFlag ? 1 : 0) : ((s.isMinor === 0) ? 0 : 1));
            var hiGF = ((s.highGainFlag !== undefined) ? (s.highGainFlag ? 1 : 0) : 1);
            return cleanZero((MX1_BASE + ((((((gIdx & 15) | ((((fIdx & 15)) | 0) << (4))) | ((((mIdx & 7)) | 0) << (8))) | ((((aIdx & 7)) | 0) << (11))) | ((((minF & 1)) | 0) << (14))) | ((((hiGF & 1)) | 0) << (15)))));
          }
          function decodeSx16(codeIn) {
            /* @dqf:L834 [= MESH] */
            var w = cleanZero(Math.trunc(((codeIn === undefined) ? (-1) : codeIn)));
            if ((((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn))) || (w < MX1_BASE)) || (w >= MX1_LIMIT))) {
              throw new RangeError((("dqf.style_harvester: out-of-keyway MX1 code " + codeIn) + " (expected 262144..327679)"));
            }
            var p16 = ((w - MX1_BASE) & 65535);
            var gIdx = (p16 & 15);
            var fIdx = ((((p16) >>> 0) >>> (4)) & 15);
            var mIdx = ((((p16) >>> 0) >>> (8)) & 7);
            var aIdx = ((((p16) >>> 0) >>> (11)) & 7);
            var minF = ((((p16) >>> 0) >>> (14)) & 1);
            var hiGF = ((((p16) >>> 0) >>> (15)) & 1);
            return { "code": w, "genreIdx": gIdx, "formIdx": fIdx, "meterIdx": mIdx, "arpIdx": aIdx, "minorFlag": minF, "highGainFlag": hiGF, "genreId": GENRE_IDS_12[(gIdx % GENRE_IDS_12.length)], "macroForm": FORM_IDS_14[(fIdx % FORM_IDS_14.length)], "timeSig": METER_LIST_6[(mIdx % METER_LIST_6.length)] };
          }
          function crc16Sx1(b0, b1) {
            /* @dqf:L850 [= MESH] */
            var crc = 65535;
            var arr = [(b0 & 255), (b1 & 255)];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((arr[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                crc = ((crc & 32768) ? (((((crc) | 0) << (1)) ^ 4129) & 65535) : ((((crc) | 0) << (1)) & 65535));
              }
            }
            return ((crc ^ 29525) & 65535);
          }
          function packStyleHex(codeOrSpec) {
            /* @dqf:L863 [= MESH] */
            var w = (((typeof (codeOrSpec)) === "number") ? cleanZero(Math.trunc(codeOrSpec)) : encodeSx16(codeOrSpec));
            decodeSx16(w);
            var p16 = ((w - MX1_BASE) & 65535);
            var b0 = ((((p16) >>> 0) >>> (8)) & 255);
            var b1 = (p16 & 255);
            var tag = crc16Sx1(b0, b1);
            var bytes = [b0, b1, ((((tag) >>> 0) >>> (8)) & 255), (tag & 255)];
            var out = "MX1";
            for (var i = 0; i < 4; i++) {
              out += bytes[i].toString(16).toUpperCase().padStart(2, "0");
            }
            return out;
          }
          function unpackAndHealStyleHex__valid(_ctx_unpackAndHealStyleHex, b) {
            /* @dqf:L879 [= MESH] */
            return (crc16Sx1(b[0], b[1]) === ((((b[2]) | 0) << (8)) | b[3]));
          }
          function unpackAndHealStyleHex(hexStr) {
            /* @dqf:L884 [= MESH] */
            var _ctx_unpackAndHealStyleHex = {};
            var clean = extractCleanMxHex8(hexStr);
            if ((clean.length !== 8)) {
              throw new Error("dqf.style_harvester: expected 8 hex digits after MX1 (or legacy SX1).");
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16);
            }
            var healedBit = (-1);
            if ((!unpackAndHealStyleHex__valid(_ctx_unpackAndHealStyleHex, buf))) {
              for (var bit = 0; bit < 32; bit++) {
                buf[(((bit) >>> 0) >>> (3))] = (buf[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
                if (unpackAndHealStyleHex__valid(_ctx_unpackAndHealStyleHex, buf)) {
                  healedBit = bit;
                  break;
                }
                buf[(((bit) >>> 0) >>> (3))] = (buf[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              }
              if ((healedBit < 0)) {
                throw new Error("dqf.style_harvester: unrecoverable >1-bit MX1 fault.");
              }
            }
            var wOk = (MX1_BASE + (((((buf[0]) | 0) << (8)) | buf[1]) & 65535));
            var decOk = decodeSx16(wOk);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": wOk, "spec": decOk, "decoded": decOk, "healedBit": healedBit, "flippedBit": healedBit, "hex": packStyleHex(wOk) };
          }
          function getInverseL02ProgIndex(frameIn) {
            /* @dqf:L914 [= MESH] */
            if (MX_CACHE.invProg) {
              return MX_CACHE.invProg;
            }
            var byKey = Object.create(null);
            var byDuplexKey = Object.create(null);
            var byDyadKey = Object.create(null);
            var list = [];
            var lib8 = (progPort.ops.PROGRESSION_LIBRARY_8 || []);
            for (var p = 0; p < lib8.length; p++) {
              var ps = lib8[p].seed;
              registerCandidateSeed(ps[0], ps[1], byKey, byDuplexKey, byDyadKey, list);
            }
            var S31_SEEDS_8 = [[4, 3], [5, 4], [6, 5], [7, 5], [9, 4], [7, 6], [11, 5], [9, 7]];
            for (var s31 = 0; s31 < S31_SEEDS_8.length; s31++) {
              var sc = S31_SEEDS_8[s31][0];
              var sd = S31_SEEDS_8[s31][1];
              var zIso = (((4 * sc) + (8 * sd)) - 2);
              registerCandidateSeed((((8 * sc) + (8 * sd)) - 4), zIso, byKey, byDuplexKey, byDyadKey, list);
              registerCandidateSeed((((8 * sc) + (8 * sd)) - 3), zIso, byKey, byDuplexKey, byDyadKey, list);
              registerCandidateSeed((((8 * sc) + (8 * sd)) - 2), zIso, byKey, byDuplexKey, byDyadKey, list);
            }
            for (var d = 1; d <= 4; d++) {
              for (var c = 0; c <= 4; c++) {
                if (((c + d) > 6)) {
                  continue;
                }
                var census = l02Port.ops.expandPreimages(c, d);
                var coords = ((census && Array.isArray(census.all)) ? census.all : (Array.isArray(census) ? census : []));
                for (var k = 0; k < coords.length; k++) {
                  var pair = coords[k];
                  if (((Math.abs(pair[0]) > 4096) || (Math.abs(pair[1]) > 4096))) {
                    continue;
                  }
                  registerCandidateSeed(pair[0], pair[1], byKey, byDuplexKey, byDyadKey, list);
                }
              }
            }
            MX_CACHE.invProg = { "byKey": byKey, "byDuplexKey": byDuplexKey, "byDyadKey": byDyadKey, "entries": list };
            return MX_CACHE.invProg;
          }
          function registerCandidateSeed(a, b, byKey, byDuplexKey, byDyadKey, list) {
            /* @dqf:L957 [= MESH] */
            if (((a === 0) && (b === 0))) {
              return;
            }
            var comp = progPort.ops.compileChordProgression([a, b], 0);
            var chs = (comp.chords || []);
            if (((chs.length < 2) || (chs.length > 6))) {
              return;
            }
            var idxs = [];
            for (var i = 0; i < chs.length; i++) {
              idxs.push(progPort.ops.findNearestRomanPaletteIdx(chs[i]));
            }
            var absNorm = Math.abs(z2Port.ops.norm53(a, b));
            var seedPair = [cleanZero(a), cleanZero(b)];
            if ((chs.length === 2)) {
              var dKeyFwd = ((idxs[0] + ",") + idxs[1]);
              if (((!byDyadKey[dKeyFwd]) || (absNorm < byDyadKey[dKeyFwd].absNorm))) {
                byDyadKey[dKeyFwd] = { "seed": seedPair, "orbitDir": "Phi_s", "absNorm": absNorm };
              }
              var dKeyRev = ((idxs[1] + ",") + idxs[0]);
              if (((!byDyadKey[dKeyRev]) || (absNorm < byDyadKey[dKeyRev].absNorm))) {
                byDyadKey[dKeyRev] = { "seed": seedPair, "orbitDir": "Psi_d", "absNorm": absNorm };
              }
              return;
            }
            var key = idxs.join(",");
            var existing = byKey[key];
            if (((!existing) || (absNorm < existing.absNorm))) {
              var rec = { "seed": seedPair, "indices": idxs, "absNorm": absNorm, "summary": comp.summary };
              byKey[key] = rec;
              list.push(rec);
            }
            var nLen = idxs.length;
            for (var dir = 0; dir <= 1; dir++) {
              var dirArr = ((dir === 0) ? idxs : idxs.slice().reverse());
              var dirLbl = ((dir === 0) ? "Phi_s" : "Psi_d");
              for (var rot = 0; rot < nLen; rot++) {
                var rotIdxs = [];
                for (var r = 0; r < nLen; r++) {
                  rotIdxs.push(dirArr[((rot + r) % nLen)]);
                }
                var rKey = rotIdxs.join(",");
                var pen = ((dir * 2) + ((rot === 0) ? 0 : 1));
                var curDup = byDuplexKey[rKey];
                if ((((!curDup) || (pen < curDup.penalty)) || ((pen === curDup.penalty) && (absNorm < curDup.absNorm)))) {
                  byDuplexKey[rKey] = { "seed": seedPair, "orbitDir": dirLbl, "phaseRot": rot, "indices": rotIdxs, "absNorm": absNorm, "penalty": pen, "baseSummary": comp.summary };
                }
              }
            }
          }
          function mineInverseL02Progression(romanIndicesIn) {
            /* @dqf:L1010 [= MESH] */
            var raw = ((Array.isArray(romanIndicesIn) && (romanIndicesIn.length > 0)) ? romanIndicesIn : [13, 5, 9, 0]);
            var idxs = [];
            for (var i = 0; i < raw.length; i++) {
              idxs.push(clampInt(raw[i], 0, 15));
            }
            var pad4 = [idxs[0], idxs[(1 % idxs.length)], idxs[(2 % idxs.length)], idxs[(3 % idxs.length)]];
            var cx1Code = progPort.ops.encodeCustomProg16(pad4);
            var cx1Hex = progPort.ops.packProgPatchHex(cx1Code);
            var idxDb = getInverseL02ProgIndex();
            var joinedKey = idxs.join(",");
            var exactRec = idxDb.byKey[joinedKey];
            if (exactRec) {
              return { "exactL02": 1, "orbitDir": "Phi_s", "phaseRot": 0, "progSeed": [exactRec.seed[0], exactRec.seed[1]], "cx1Code16": cx1Code, "cx1Hex": cx1Hex, "indices": idxs, "summary": exactRec.summary };
            }
            var dupRec = idxDb.byDuplexKey[joinedKey];
            if (dupRec) {
              var dupComp = progPort.ops.compileCustomRomanProgression(pad4, 0);
              return { "exactL02": 1, "orbitDir": dupRec.orbitDir, "phaseRot": dupRec.phaseRot, "progSeed": [dupRec.seed[0], dupRec.seed[1]], "cx1Code16": cx1Code, "cx1Hex": cx1Hex, "indices": idxs, "summary": dupComp.summary };
            }
            var bestSeed = [(-27), (-17)];
            var bestDist = 999999;
            var entries = idxDb.entries;
            for (var e = 0; e < entries.length; e++) {
              var cand = entries[e];
              var lenDiff = (Math.abs((cand.indices.length - idxs.length)) * 4);
              var cmpLen = Math.min(cand.indices.length, idxs.length);
              var dSum = lenDiff;
              for (var j = 0; j < cmpLen; j++) {
                if ((cand.indices[j] !== idxs[j])) {
                  dSum += (((j === 0) || (j === (cmpLen - 1))) ? 3 : 2);
                }
              }
              if (((dSum < bestDist) || ((dSum === bestDist) && (cand.absNorm < Math.abs(z2Port.ops.norm53(bestSeed[0], bestSeed[1])))))) {
                bestDist = dSum;
                bestSeed = [cand.seed[0], cand.seed[1]];
              }
            }
            var dyadOpen = (idxDb.byDyadKey[((pad4[0] + ",") + pad4[1])] || null);
            var dyadClose = (idxDb.byDyadKey[((pad4[2] + ",") + pad4[3])] || null);
            var cxComp = progPort.ops.compileCustomRomanProgression(pad4, 0);
            return { "exactL02": 0, "orbitDir": "Duplex2Arc", "phaseRot": 0, "duplexExact": ((dyadOpen && dyadClose) ? 1 : 0), "duplexSeeds": [(dyadOpen ? [dyadOpen.seed[0], dyadOpen.seed[1]] : bestSeed), (dyadClose ? [dyadClose.seed[0], dyadClose.seed[1]] : bestSeed)], "progSeed": (dyadClose ? [dyadClose.seed[0], dyadClose.seed[1]] : bestSeed), "cx1Code16": cx1Code, "cx1Hex": cx1Hex, "indices": pad4, "summary": cxComp.summary };
          }
          function findGenreObj(genreId) {
            /* @dqf:L1055 [= MESH] */
            var lib = (genrePort.ops.GENRE_LIBRARY_9 || []);
            for (var i = 0; i < lib.length; i++) {
              if ((lib[i].id === genreId)) {
                return lib[i];
              }
            }
            return lib[0];
          }
          function findPresetCode(list, id, encFn) {
            /* @dqf:L1066 [= MESH] */
            for (var i = 0; i < list.length; i++) {
              var it = list[i];
              if ((it.id === id)) {
                return encFn((it.spec || it));
              }
            }
            var fb = list[0];
            return encFn((fb.spec || fb));
          }
          function normalizeFxPresetId(rawId, genreId) {
            /* @dqf:L1078 [= MESH] */
            var s = String((rawId || ""));
            if (((s === "cathedral_prog") || (s === "siamese_phaser_wall"))) {
              return "lush_cathedral";
            }
            if ((s === "seattle_glue")) {
              return "tight_slap_arena";
            }
            if (s) {
              return s;
            }
            if (((genreId === "apc_duplex12") || (genreId === "pumpkins_dream"))) {
              return "lush_cathedral";
            }
            if ((((genreId === "grunge_seattle") || (genreId === "grunge_sludge")) || (genreId === "staind_baritone"))) {
              return "tight_slap_arena";
            }
            return "studio_pocket";
          }
          function normalizeProdPresetId(rawId, genreId) {
            /* @dqf:L1099 [= MESH] */
            var s = String((rawId || ""));
            if ((s === "band_3pass_release")) {
              return "full_band_producer";
            }
            if (s) {
              return s;
            }
            if ((genreId === "modal_funk_jazz")) {
              return "funk_push_pocket";
            }
            if (((genreId === "apc_duplex12") || (genreId === "pumpkins_dream"))) {
              return "psi_reverse_cinematic";
            }
            return "full_band_producer";
          }
          function buildCompleteStyleRig(cfgIn) {
            /* @dqf:L1117 [= MESH] */
            var c = (cfgIn || {});
            var genreId = ((GENRE_IDS_12.indexOf(String((c.genreId || ""))) >= 0) ? String(c.genreId) : "grunge_seattle");
            var gBase = findGenreObj(genreId);
            var tonicHz = snapStudioTonicHz(((c.tonicHz || gBase.tonicHz) || 147));
            var bpm = clampInt(((c.bpm || gBase.defaultBpm) || 118), 40, 800);
            var timeSig = ((METER_LIST_6.indexOf(String((c.timeSig || ""))) >= 0) ? String(c.timeSig) : "4_4");
            var macroForm = ((FORM_IDS_14.indexOf(String((c.macroForm || ""))) >= 0) ? String(c.macroForm) : "quiet_loud");
            var isMinor = ((c.isMinor === 0) ? 0 : 1);
            var genre29 = ((((typeof (c.genre29)) === "number") && (c.genre29 > 0)) ? cleanZero(Math.trunc(c.genre29)) : genrePort.ops.encodeCartridge29({ "scaleMask18": (c.scaleMask18 || gBase.scaleMask18), "voicingMode": ((c.voicingMode !== undefined) ? c.voicingMode : gBase.voicingMode), "ampProfile": ((c.ampProfile !== undefined) ? c.ampProfile : gBase.ampProfile), "drumGroove": ((c.drumGroove !== undefined) ? c.drumGroove : gBase.drumGroove), "flairLevel": ((c.flairLevel !== undefined) ? c.flairLevel : gBase.flairLevel) }));
            var distPresetId = String((c.distPreset || ((genreId === "pumpkins_dream") ? "siamese_lead" : (((genreId === "chicago_blues") || (genreId === "modal_funk_jazz")) ? "silver_tube" : ((genreId === "grunge_sludge") ? "tight_modern" : "chebyshev_sing")))));
            var dist13 = (((((typeof (c.dist13)) === "number") && (c.dist13 >= 4096)) && (c.dist13 < 12288)) ? cleanZero(Math.trunc(c.dist13)) : findPresetCode(distPort.ops.DISTORTION_PRESETS_6, distPresetId, distPort.encode));
            var fxPresetId = normalizeFxPresetId(c.fxPreset, genreId);
            var fx12 = (((((typeof (c.fx12)) === "number") && (c.fx12 >= 8192)) && (c.fx12 < 12288)) ? cleanZero(Math.trunc(c.fx12)) : findPresetCode(fxPort.ops.FX_PRESETS_6, fxPresetId, fxPort.encode));
            var cymPresetId = String((c.cymPreset || ((genreId === "grunge_sludge") ? "dark_hammer_20" : ((genreId === "pumpkins_dream") ? "siamese_swell_19" : "seattle_b20_16"))));
            var cym12 = (((((typeof (c.cym12)) === "number") && (c.cym12 >= 12288)) && (c.cym12 < 16384)) ? cleanZero(Math.trunc(c.cym12)) : findPresetCode(cymPort.ops.CYMBAL_PRESETS_6, cymPresetId, cymPort.encode));
            var grav16 = (((((typeof (c.grav16)) === "number") && (c.grav16 >= 131072)) && (c.grav16 < 196608)) ? cleanZero(Math.trunc(c.grav16)) : (((((typeof (c.grav16)) === "number") && (c.grav16 >= 0)) && (c.grav16 <= 65535)) ? gravPort.ops.fromPayload16(c.grav16) : gravPort.ops.encodeGravity16({ "wellA": clampInt(((c.wellA !== undefined) ? c.wellA : 3), 0, 7), "pullA": clampInt(((c.pullA !== undefined) ? c.pullA : 2), 0, 3), "wellB": clampInt(((c.wellB !== undefined) ? c.wellB : 1), 0, 7), "pullB": clampInt(((c.pullB !== undefined) ? c.pullB : 2), 0, 3), "topology": clampInt(((c.topology !== undefined) ? c.topology : 3), 0, 3), "balance": 2, "transitionMode": clampInt(((c.transitionMode !== undefined) ? c.transitionMode : 0), 0, 3) })));
            var prodPresetId = normalizeProdPresetId(c.prodPreset, genreId);
            var prod12 = (((((typeof (c.prod12)) === "number") && (c.prod12 >= 16384)) && (c.prod12 < 20480)) ? cleanZero(Math.trunc(c.prod12)) : findPresetCode(prodPort.ops.PRODUCER_PRESETS_6, prodPresetId, prodPort.ops.encodeProducer12));
            var arr12 = (((((typeof (c.arr12)) === "number") && (c.arr12 >= 20480)) && (c.arr12 < 24576)) ? cleanZero(Math.trunc(c.arr12)) : arrPort.ops.encodeAx12({ "verseArpMode": clampInt(((c.verseArpMode !== undefined) ? c.verseArpMode : 0), 0, 7), "phraseArc8Mode": clampInt(((c.phraseArc8Mode !== undefined) ? c.phraseArc8Mode : 0), 0, 3), "fillEngineMode": clampInt(((c.fillEngineMode !== undefined) ? c.fillEngineMode : 4), 0, 7), "chugBuildLevel": clampInt(((c.chugBuildLevel !== undefined) ? c.chugBuildLevel : 2), 0, 3), "flareStyle": clampInt(((c.flareStyle !== undefined) ? c.flareStyle : 0), 0, 1) }));
            var arrDec = arrPort.ops.decodeAx12(arr12);
            var base12 = (((((typeof (c.base12)) === "number") && (c.base12 >= 24576)) && (c.base12 < 28672)) ? cleanZero(Math.trunc(c.base12)) : basePort.ops.encodeBx12({ "doubleKickMode": clampInt(((c.doubleKickMode !== undefined) ? c.doubleKickMode : 1), 0, 3), "chorusCymbalEnergy": clampInt(((c.chorusCymbalEnergy !== undefined) ? c.chorusCymbalEnergy : 2), 0, 3), "interestFloorMode": clampInt(((c.interestFloorMode !== undefined) ? c.interestFloorMode : 2), 0, 3), "generatorMask3": 7, "partFreedomLevel": 2 }));
            var progSeed = ((Array.isArray(c.progSeed) && (c.progSeed.length === 2)) ? [cleanZero(cleanZero(Math.trunc(c.progSeed[0]))), cleanZero(cleanZero(Math.trunc(c.progSeed[1])))] : [(-27), (-17)]);
            if (((progSeed[0] === 0) && (progSeed[1] === 0))) {
              progSeed = [(-27), (-17)];
            }
            var verseCx1 = (((((typeof (c.verseCx1)) === "number") && (c.verseCx1 >= 196608)) && (c.verseCx1 < 262144)) ? cleanZero(Math.trunc(c.verseCx1)) : (((((typeof (c.verseCx1)) === "number") && (c.verseCx1 >= 0)) && (c.verseCx1 <= 65535)) ? progPort.ops.fromPayload16(c.verseCx1) : (-1)));
            var chorusCx1 = (((((typeof (c.chorusCx1)) === "number") && (c.chorusCx1 >= 196608)) && (c.chorusCx1 < 262144)) ? cleanZero(Math.trunc(c.chorusCx1)) : (((((typeof (c.chorusCx1)) === "number") && (c.chorusCx1 >= 0)) && (c.chorusCx1 <= 65535)) ? progPort.ops.fromPayload16(c.chorusCx1) : (-1)));
            var riffSeed = ((Array.isArray(c.riffSeed) && (c.riffSeed.length === 2)) ? [(clampInt(c.riffSeed[0], (-256), 256) || 7), (clampInt(c.riffSeed[1], (-256), 256) || 5)] : [7, 5]);
            var pocketMask8 = clampInt(((c.pocketMask8 || gBase.defaultPocket8) || 181), 1, 255);
            var grooveMode = String((c.grooveMode || "iso_lrad_counter"));
            var highGainFlag = ((distPort.decode(dist13).driveIdx >= 4) ? 1 : 0);
            var sx1Code16 = encodeSx16({ "genreId": genreId, "macroForm": macroForm, "timeSig": timeSig, "arpIdx": arrDec.verseArpMode, "minorFlag": isMinor, "highGainFlag": highGainFlag });
            var sx1Hex = packStyleHex(sx1Code16);
            var activeCxCode = ((chorusCx1 >= 0) ? chorusCx1 : ((verseCx1 >= 0) ? verseCx1 : progPort.ops.encodeCustomProg16([13, 5, 9, 0])));
            return { "schema": "DQF-STYLE-RIG-V1", "id": sanitizeStyleIdMx(c.id), "title": String((c.title || "Harvested Guitar Band Style")).slice(0, 72), "packId": String((c.packId || "custom_peeled")), "code": sx1Code16, "mx1Code16": sx1Code16, "mx1Hex": sx1Hex, "sx1Code16": sx1Code16, "sx1Hex": sx1Hex, "tonicHz": tonicHz, "isMinor": isMinor, "bpm": bpm, "timeSig": timeSig, "macroForm": macroForm, "genreId": genreId, "progSeed": progSeed, "verseCx1": verseCx1, "chorusCx1": chorusCx1, "cx1Hex": progPort.ops.packProgPatchHex(activeCxCode), "riffSeed": riffSeed, "pocketMask8": pocketMask8, "grooveMode": grooveMode, "genre29": genre29, "dist13": dist13, "dx1Hex": distPort.ops.packPatchHex(dist13), "fx12": fx12, "fx1Hex": fxPort.ops.packPatchHex(fx12), "cym12": cym12, "cy1Hex": cymPort.ops.packPatchHex(cym12), "grav16": grav16, "gx1Hex": gravPort.ops.packPatchHex(grav16), "prod12": prod12, "px1Hex": prodPort.ops.packPatchHex(prod12), "arr12": arr12, "ax1Hex": arrPort.ops.packPatchHex(arr12), "base12": base12, "bx1Hex": basePort.ops.packPatchHex(base12), "metrics": { "barCount": clampInt((c.barCount || 8), 1, 512), "letRingBps": clampInt((c.letRingBps || 0), 0, 10000), "palmMuteBps": clampInt((c.palmMuteBps || 0), 0, 10000), "quietDensityBps": clampInt((c.quietDensityBps || 2200), 0, 10000), "loudDensityBps": clampInt((c.loudDensityBps || 5800), 0, 10000), "tripletKickBps": clampInt((c.tripletKickBps || 0), 0, 10000), "exactL02Match": (c.exactL02Match ? 1 : 0) } };
          }
          function inferHomeKeyFromNamedChords(namedList) {
            /* @dqf:L1156 [= MESH] */
            var hist = new Int32Array(12);
            var minHint = new Int32Array(12);
            for (var i = 0; i < namedList.length; i++) {
              var ch = namedList[i];
              var w = ((i === 0) ? 5 : ((i === (namedList.length - 1)) ? 4 : 2));
              hist[ch.pc] += w;
              if (ch.isMinor) {
                minHint[ch.pc] += w;
              }
            }
            var bestPc = namedList[0].pc;
            var bestMinor = (namedList[0].isMinor ? 1 : 0);
            var bestScore = (-1);
            for (var root = 0; root < 12; root++) {
              var scMin = ((hist[root] * 4) + (minHint[root] * 5));
              var scMaj = ((hist[root] * 4) + ((hist[root] - minHint[root]) * 3));
              for (var s = 0; s < 12; s++) {
                var pcS = ((root + s) % 12);
                scMin += (hist[pcS] * MINOR_PROFILE_12[s]);
                scMaj += (hist[pcS] * MAJOR_PROFILE_12[s]);
              }
              if (((scMin >= scMaj) && (scMin > bestScore))) {
                bestScore = scMin;
                bestPc = root;
                bestMinor = 1;
              } else if (((scMaj > scMin) && (scMaj > bestScore))) {
                bestScore = scMaj;
                bestPc = root;
                bestMinor = 0;
              }
            }
            return { "tonicPc": bestPc, "isMinor": bestMinor, "tonicHz": PC_TO_TONIC_HZ_12[bestPc] };
          }
          function toRomanIndicesMx(listIn, inferredKey, isMinorBox) {
            /* @dqf:L1192 [= MESH] */
            var out = [];
            for (var k = 0; k < listIn.length; k++) {
              var item = listIn[k];
              if ((item.kind === "roman")) {
                out.push(item.romanIdx);
                if (((k === 0) && (item.romanIdx === 1))) {
                  isMinorBox[0] = 0;
                }
              } else {
                var semi = ((((item.pc - inferredKey.tonicPc) % 12) + 12) % 12);
                if ((item.isDom7 && (semi === 7))) {
                  out.push(12);
                } else if (item.isMinor) {
                  out.push(SEMI_TO_ROMAN_MINOR_12[semi]);
                } else if (item.isPower5) {
                  out.push((inferredKey.isMinor ? ((semi === 0) ? 0 : SEMI_TO_ROMAN_MAJOR_12[semi]) : SEMI_TO_ROMAN_MAJOR_12[semi]));
                } else {
                  out.push(SEMI_TO_ROMAN_MAJOR_12[semi]);
                }
              }
            }
            return out;
          }
          function peelChordOrTabText(rawTextIn) {
            /* @dqf:L1218 [= MESH] */
            var text = String((rawTextIn || ""));
            var lines = splitLinesCrLfMx(text);
            var bpm = extractBpmFromTextMx(text);
            var timeSig = extractTimeSigMx(text);
            var explicitTonicHz = extractExplicitTuningHzMx(text);
            var tabLines = [];
            var pmChars = 0;
            var totalTabCols = 0;
            var flareHits = 0;
            var slideBendHits = 0;
            var noteHits = 0;
            for (var li = 0; li < lines.length; li++) {
              var ln = lines[li].trim();
              if (isPmMarkerLineMx(ln)) {
                pmChars += countPmDashCharsMx(ln);
                continue;
              }
              var mTab = parseTabStaffLineMx(ln);
              if (mTab) {
                tabLines.push({ "str": mTab.str, "body": mTab.body });
                totalTabCols += mTab.body.length;
                noteHits += mTab.noteHits;
                flareHits += mTab.flareHits;
                slideBendHits += mTab.slideBendHits;
                pmChars += (mTab.muteHits * 2);
              }
            }
            if (((!explicitTonicHz) && (tabLines.length >= 6))) {
              var lowStr = tabLines[5].str.toUpperCase();
              if ((lowStr === "D")) {
                explicitTonicHz = 147;
              } else if ((lowStr === "C#")) {
                explicitTonicHz = 139;
              } else if ((lowStr === "C")) {
                explicitTonicHz = 132;
              } else if ((lowStr === "B")) {
                explicitTonicHz = 124;
              } else if ((lowStr === "A")) {
                explicitTonicHz = 110;
              } else if ((lowStr === "EB")) {
                explicitTonicHz = 156;
              } else if ((lowStr === "E")) {
                explicitTonicHz = 165;
              }
            }
            var stackedCols = 0;
            var singleStrCols = 0;
            var activeCols = 0;
            var stringOrder = [];
            if ((tabLines.length >= 6)) {
              var minCols = tabLines[0].body.length;
              for (var sIdx = 1; sIdx < 6; sIdx++) {
                if ((tabLines[sIdx].body.length < minCols)) {
                  minCols = tabLines[sIdx].body.length;
                }
              }
              for (var col = 0; col < minCols; col++) {
                var hitCount = 0;
                var hitStr = (-1);
                for (var st = 0; st < 6; st++) {
                  var chC = tabLines[st].body.charAt(col);
                  var prevC = ((col > 0) ? tabLines[st].body.charAt((col - 1)) : "-");
                  if ((((chC >= "0") && (chC <= "9")) && (!((prevC >= "0") && (prevC <= "9"))))) {
                    hitCount += 1;
                    hitStr = (5 - st);
                  }
                }
                if ((hitCount > 0)) {
                  activeCols += 1;
                  if ((hitCount >= 2)) {
                    stackedCols += 1;
                  } else {
                    singleStrCols += 1;
                    if ((stringOrder.length < 16)) {
                      stringOrder.push(hitStr);
                    }
                  }
                }
              }
            }
            var letRingBps = ((activeCols > 0) ? truncDivV3((singleStrCols * 10000), activeCols) : 4500);
            var hasPalmCue = (hasAnySubCiV3(text, ["palm", "chug"]) || hasAnyWordCiV3(text, ["pm"]));
            var palmMuteBps = ((totalTabCols > 0) ? Math.min(10000, truncDivV3((pmChars * 60000), Math.max(1, totalTabCols))) : (hasPalmCue ? 4200 : 1200));
            var secChords = { "verse": [], "chorus": [], "bridge": [], "all": [] };
            var seenSections = [];
            var curSec = "all";
            var flags = scanChordTextFlagsMx(text);
            var hasSusAdd9 = flags.hasSusAdd9;
            var hasPower5 = flags.hasPower5;
            var hasDom7 = flags.hasDom7;
            for (var i = 0; i < lines.length; i++) {
              var rawL = lines[i].trim();
              if ((((!rawL) || isPmMarkerLineMx(rawL)) || (parseTabStaffLineMx(rawL) !== null))) {
                continue;
              }
              var mSec = parseSectionHeaderLineMx(rawL);
              var bodyL = rawL;
              if (mSec) {
                var sk = mSec.sec;
                seenSections.push(sk);
                if (((sk.indexOf("verse") === 0) || (sk.indexOf("intro") === 0))) {
                  curSec = "verse";
                } else if (((sk.indexOf("chorus") === 0) || (sk.indexOf("hook") === 0))) {
                  curSec = "chorus";
                } else if ((((sk.indexOf("bridge") === 0) || (sk.indexOf("solo") === 0)) || (sk.indexOf("pre") === 0))) {
                  curSec = "bridge";
                } else {
                  curSec = "all";
                }
                bodyL = (mSec.body || "");
              } else if (isHeaderMetaLineMx(rawL)) {
                continue;
              }
              bodyL = scrubDropTuningTagsMx(bodyL);
              var rawToks = splitChordDelimsMx(bodyL);
              for (var t = 0; t < rawToks.length; t++) {
                var parsed = parseChordToken(rawToks[t]);
                if (parsed) {
                  secChords.all.push(parsed);
                  if ((curSec !== "all")) {
                    secChords[curSec].push(parsed);
                  }
                }
              }
            }
            var namedOnly = [];
            for (var n = 0; n < secChords.all.length; n++) {
              if ((secChords.all[n].kind === "named")) {
                namedOnly.push(secChords.all[n]);
              }
            }
            var inferredKey = ((namedOnly.length > 0) ? inferHomeKeyFromNamedChords(namedOnly) : { "tonicPc": 2, "isMinor": 1, "tonicHz": (explicitTonicHz || 147) });
            var tonicHz = ((explicitTonicHz || inferredKey.tonicHz) || 147);
            var isMinorBox = [inferredKey.isMinor];
            var allRom = toRomanIndicesMx(secChords.all, inferredKey, isMinorBox);
            var verseRom = toRomanIndicesMx(secChords.verse, inferredKey, isMinorBox);
            var chorusRom = toRomanIndicesMx(secChords.chorus, inferredKey, isMinorBox);
            var isMinor = isMinorBox[0];
            if ((allRom.length === 0)) {
              allRom = [13, 5, 9, 0];
            }
            var primaryRom = ((chorusRom.length >= 2) ? chorusRom : ((verseRom.length >= 2) ? verseRom : allRom));
            var mined = mineInverseL02Progression(primaryRom);
            var verseCx1 = ((verseRom.length >= 2) ? progPort.ops.encodeCustomProg16([verseRom[0], verseRom[(1 % verseRom.length)], verseRom[(2 % verseRom.length)], verseRom[(3 % verseRom.length)]]) : (-1));
            var chorusCx1 = (((chorusRom.length >= 2) || (!mined.exactL02)) ? mined.cx1Code16 : (-1));
            if ((!timeSig)) {
              timeSig = "4_4";
            }
            var genreId = "grunge_seattle";
            if (((timeSig === "7_8") || (timeSig === "5_4"))) {
              genreId = "grunge_odd7";
            } else if ((timeSig === "12_8")) {
              genreId = "apc_duplex12";
            } else if (((hasDom7 && (primaryRom.indexOf(9) >= 0)) && (primaryRom.indexOf(12) >= 0))) {
              genreId = "chicago_blues";
            } else if ((tonicHz <= 124)) {
              genreId = "staind_baritone";
            } else if ((((palmMuteBps >= 4800) || (primaryRom.indexOf(2) >= 0)) || (primaryRom.indexOf(10) >= 0))) {
              genreId = "grunge_sludge";
            } else if (((tonicHz === 156) || (hasSusAdd9 && (letRingBps < 4500)))) {
              genreId = "pumpkins_dream";
            } else if (((!isMinor) && (letRingBps >= 5500))) {
              genreId = "alt_indie90s";
            }
            var macroForm = "quiet_loud";
            var secJoin = seenSections.join(",");
            if ((genreId === "chicago_blues")) {
              macroForm = "blues_12bar";
            } else if ((secJoin.indexOf("breakdown") >= 0)) {
              macroForm = "nu_hybrid_drop";
            } else if (((seenSections.length > 0) && (seenSections[0].indexOf("chorus") === 0))) {
              macroForm = "chorus_first";
            } else if (((secJoin.indexOf("pre") >= 0) && ((secJoin.indexOf("hook") >= 0) || (secJoin.indexOf("post") >= 0)))) {
              macroForm = "postgrunge_hook";
            } else if (((tonicHz <= 132) && (palmMuteBps >= 3500))) {
              macroForm = "baritone_trio";
            } else if ((genreId === "pumpkins_dream")) {
              macroForm = "tease_slam";
            } else if ((genreId === "grunge_sludge")) {
              macroForm = "sludge_doom_harmony";
            }
            var verseArpMode = ((letRingBps >= 6000) ? (hasSusAdd9 ? 3 : 1) : ((palmMuteBps >= 5000) ? 5 : 2));
            if (((((stringOrder.length >= 4) && (stringOrder[0] === 0)) && (stringOrder[1] >= 2)) && (stringOrder[2] === 1))) {
              verseArpMode = 4;
            }
            var chugBuildLevel = ((palmMuteBps >= 5000) ? 3 : ((palmMuteBps >= 2500) ? 2 : 1));
            var phraseArc8Mode = (((flareHits + slideBendHits) >= 3) ? 2 : 1);
            var wellA = (hasSusAdd9 ? 2 : ((primaryRom.indexOf(2) >= 0) ? 4 : 3));
            var wellB = (hasPower5 ? 1 : 0);
            return buildCompleteStyleRig({ "id": ((("peeled_" + genreId) + "_") + tonicHz), "title": (((((("Peeled " + timeSig.split("_").join("/")) + " Style (") + tonicHz) + " Hz \u2022 ") + mined.summary) + ")"), "packId": "custom_peeled", "genreId": genreId, "tonicHz": tonicHz, "isMinor": isMinor, "bpm": ((bpm || findGenreObj(genreId).defaultBpm) || 118), "timeSig": timeSig, "macroForm": macroForm, "progSeed": mined.progSeed, "verseCx1": verseCx1, "chorusCx1": chorusCx1, "verseArpMode": verseArpMode, "phraseArc8Mode": phraseArc8Mode, "chugBuildLevel": chugBuildLevel, "flareStyle": ((slideBendHits > flareHits) ? 1 : 0), "wellA": wellA, "wellB": wellB, "topology": 3, "barCount": Math.max(4, allRom.length), "letRingBps": letRingBps, "palmMuteBps": palmMuteBps, "quietDensityBps": ((letRingBps >= 5000) ? 2100 : 2800), "loudDensityBps": ((hasPower5 || (palmMuteBps >= 3500)) ? 6400 : 4900), "exactL02Match": mined.exactL02 });
          }
          function peelMidiBytes(u8OrDecoded) {
            /* @dqf:L1412 [= MESH] */
            var dec = ((u8OrDecoded && Array.isArray(u8OrDecoded.notes)) ? u8OrDecoded : midiPort.ops.decodeMidiJi(u8OrDecoded));
            var notes = (dec.notes || []);
            var ppq = Math.max(1, cleanZero(Math.trunc((dec.ppq || 240))));
            var bpm = clampInt((dec.bpm || 120), 40, 800);
            var tsNum = cleanZero(Math.trunc((dec.timeSigNum || 4)));
            var tsDen = cleanZero(Math.trunc((dec.timeSigDen || 4)));
            var timeSig = "4_4";
            var pulsesPerBar = 8;
            if (((tsNum === 7) && (tsDen === 8))) {
              timeSig = "7_8";
              pulsesPerBar = 7;
            } else if (((tsNum === 6) && (tsDen === 8))) {
              timeSig = "6_8";
              pulsesPerBar = 6;
            } else if (((tsNum === 12) && (tsDen === 8))) {
              timeSig = "12_8";
              pulsesPerBar = 12;
            } else if (((tsNum === 3) && (tsDen === 4))) {
              timeSig = "3_4";
              pulsesPerBar = 6;
            } else if (((tsNum === 5) && (tsDen === 4))) {
              timeSig = "5_4";
              pulsesPerBar = 10;
            }
            var pulseTicks = ((tsDen === 8) ? Math.max(1, cleanZero(Math.trunc((ppq) / 2))) : Math.max(1, cleanZero(Math.trunc((ppq) / 2))));
            var barTicks = Math.max(1, (pulsesPerBar * pulseTicks));
            if ((notes.length === 0)) {
              return buildCompleteStyleRig({ "id": "peeled_empty_midi", "bpm": bpm, "timeSig": timeSig });
            }
            var pcHist = new Int32Array(12);
            var bassHist = new Int32Array(12);
            var maxTick = 1;
            for (var i = 0; i < notes.length; i++) {
              var endT = (notes[i].startTick + notes[i].durTicks);
              if ((endT > maxTick)) {
                maxTick = endT;
              }
            }
            var totalBars = clampInt(truncDivV3(((maxTick + barTicks) - 1), barTicks), 1, 512);
            var lowestMidiPitch = 127;
            for (var ni = 0; ni < notes.length; ni++) {
              var nt = notes[ni];
              if (nt.isDrum) {
                continue;
              }
              var pc = (((nt.midiNote % 12) + 12) % 12);
              var durWeight = clampInt(truncDivV3((nt.durTicks * 4), Math.max(1, pulseTicks)), 1, 16);
              pcHist[pc] += durWeight;
              if ((nt.midiNote < lowestMidiPitch)) {
                lowestMidiPitch = nt.midiNote;
              }
              var isBassNote = ((nt.midiNote <= 52) || ((nt.program >= 32) && (nt.program <= 39)));
              if (isBassNote) {
                var relBarTick = (nt.startTick % barTicks);
                var onDownbeat = (relBarTick < Math.max(12, cleanZero(Math.trunc((pulseTicks) / 2))));
                var inFinalBars = (nt.startTick >= Math.max(0, ((totalBars - 2) * barTicks)));
                bassHist[pc] += (durWeight * (inFinalBars ? 4 : (onDownbeat ? 3 : 1)));
              }
            }
            var bestPc = 2;
            var bestMinor = 1;
            var bestKeyScore = (-1);
            for (var root = 0; root < 12; root++) {
              var baseAnchor = ((bassHist[root] * 5) + (pcHist[root] * 3));
              var scMin = (baseAnchor + (pcHist[((root + 3) % 12)] * 4));
              var scMaj = (baseAnchor + (pcHist[((root + 4) % 12)] * 4));
              for (var s = 0; s < 12; s++) {
                var idxPc = ((root + s) % 12);
                scMin += (pcHist[idxPc] * MINOR_PROFILE_12[s]);
                scMaj += (pcHist[idxPc] * MAJOR_PROFILE_12[s]);
              }
              if (((scMin >= scMaj) && (scMin > bestKeyScore))) {
                bestKeyScore = scMin;
                bestPc = root;
                bestMinor = 1;
              } else if (((scMaj > scMin) && (scMaj > bestKeyScore))) {
                bestKeyScore = scMaj;
                bestPc = root;
                bestMinor = 0;
              }
            }
            var tonicHz = PC_TO_ROMAN_TONIC(bestPc, lowestMidiPitch);
            var barRoman = new Int32Array(totalBars);
            var barDensity = new Int32Array(totalBars);
            var barStemMask = new Int32Array(totalBars);
            var kickSlotHits = new Int32Array(8);
            var snareHits = 0;
            var openHatRideHits = 0;
            var tripletKickHits = 0;
            var totalKickHits = 0;
            var prevKickTick = (-99999);
            var overlapNotes = 0;
            var shortMuteNotes = 0;
            var pitchedCount = 0;
            var bendInflections = 0;
            var gmDistHints = 0;
            var gmCleanHints = 0;
            var quietStrongDegHist = new Int32Array(12);
            var loudStrongDegHist = new Int32Array(12);
            var barBuckets = [];
            for (var b = 0; b < totalBars; b++) {
              barBuckets.push([]);
            }
            for (var k = 0; k < notes.length; k++) {
              var bIdx = clampInt(truncDivV3(notes[k].startTick, barTicks), 0, (totalBars - 1));
              barBuckets[bIdx].push(notes[k]);
            }
            for (var bi = 0; bi < totalBars; bi++) {
              var bucket = barBuckets[bi];
              var barPcW = new Int32Array(12);
              var barBassPc = (-1);
              var barBassMax = 0;
              var stemM = 0;
              var pitchEndPrev = (-1);
              for (var m = 0; m < bucket.length; m++) {
                var ev = bucket[m];
                if (ev.isDrum) {
                  stemM = (stemM | 8);
                  var dn = (ev.drumNote || ev.midiNote);
                  var relSlot8 = clampInt(truncDivV3(((ev.startTick % barTicks) * 8), barTicks), 0, 7);
                  if (((dn === 35) || (dn === 36))) {
                    totalKickHits += 1;
                    kickSlotHits[relSlot8] += 1;
                    var dtKick = (ev.startTick - prevKickTick);
                    if (((dtKick > 10) && (dtKick <= cleanZero(Math.trunc(((pulseTicks * 3)) / 4))))) {
                      tripletKickHits += 1;
                    }
                    prevKickTick = ev.startTick;
                  } else if ((((dn === 37) || (dn === 38)) || (dn === 40))) {
                    snareHits += 1;
                  } else if (((((((dn === 46) || (dn === 49)) || (dn === 51)) || (dn === 52)) || (dn === 55)) || (dn === 57))) {
                    openHatRideHits += 1;
                  }
                  continue;
                }
                pitchedCount += 1;
                if (((ev.bend14 !== undefined) && (Math.abs((ev.bend14 - 8192)) > 220))) {
                  bendInflections += 1;
                }
                if (((ev.program >= 29) && (ev.program <= 31))) {
                  gmDistHints += 1;
                } else if (((ev.program >= 24) && (ev.program <= 27))) {
                  gmCleanHints += 1;
                }
                var pClass = (((ev.midiNote % 12) + 12) % 12);
                barPcW[pClass] += clampInt(truncDivV3((ev.durTicks * 2), Math.max(1, pulseTicks)), 1, 12);
                if (((ev.midiNote <= 50) || ((ev.program >= 32) && (ev.program <= 39)))) {
                  stemM = (stemM | 4);
                  var bw = (((ev.startTick % barTicks) < pulseTicks) ? 4 : 2);
                  if ((bw > barBassMax)) {
                    barBassMax = bw;
                    barBassPc = pClass;
                  }
                } else {
                  if ((ev.midiNote >= 64)) {
                    stemM = (stemM | 1);
                  } else {
                    stemM = (stemM | 2);
                  }
                  if ((ev.startTick < (pitchEndPrev - cleanZero(Math.trunc((pulseTicks) / 4))))) {
                    overlapNotes += 1;
                  }
                  if ((ev.durTicks <= cleanZero(Math.trunc(((pulseTicks * 3)) / 5)))) {
                    shortMuteNotes += 1;
                  }
                  if (((ev.startTick + ev.durTicks) > pitchEndPrev)) {
                    pitchEndPrev = (ev.startTick + ev.durTicks);
                  }
                }
              }
              barStemMask[bi] = stemM;
              barDensity[bi] = clampInt(truncDivV3((bucket.length * 10000), Math.max(1, (pulsesPerBar * 4))), 0, 10000);
              var rootPc = ((barBassPc >= 0) ? barBassPc : bestPc);
              if ((barBassPc < 0)) {
                var topW = (-1);
                for (var p = 0; p < 12; p++) {
                  if ((barPcW[p] > topW)) {
                    topW = barPcW[p];
                    rootPc = p;
                  }
                }
              }
              var hasMin3 = barPcW[((rootPc + 3) % 12)];
              var hasMaj3 = barPcW[((rootPc + 4) % 12)];
              var hasFlat7 = barPcW[((rootPc + 10) % 12)];
              var semiRel = ((((rootPc - bestPc) % 12) + 12) % 12);
              var chIsMin = ((hasMin3 > hasMaj3) ? 1 : ((hasMaj3 > hasMin3) ? 0 : ((semiRel === 0) ? bestMinor : 0)));
              if ((((!chIsMin) && (semiRel === 7)) && (hasFlat7 > 0))) {
                barRoman[bi] = 12;
              } else if (chIsMin) {
                barRoman[bi] = SEMI_TO_ROMAN_MINOR_12[semiRel];
              } else {
                barRoman[bi] = SEMI_TO_ROMAN_MAJOR_12[semiRel];
              }
              var isLoudBar = (barDensity[bi] >= 3800);
              for (var q = 0; q < bucket.length; q++) {
                var mn = bucket[q];
                if ((mn.isDrum || (mn.midiNote <= 50))) {
                  continue;
                }
                var relDeg12 = (((((mn.midiNote % 12) - rootPc) % 12) + 12) % 12);
                if (isLoudBar) {
                  loudStrongDegHist[relDeg12] += 1;
                } else {
                  quietStrongDegHist[relDeg12] += 1;
                }
              }
            }
            var quietSeq = [];
            var loudSeq = [];
            var quietSum = 0;
            var quietCnt = 0;
            var loudSum = 0;
            var loudCnt = 0;
            for (var sbi = 0; sbi < totalBars; sbi++) {
              if ((barDensity[sbi] < 3600)) {
                quietSum += barDensity[sbi];
                quietCnt += 1;
                if ((quietSeq.length < 8)) {
                  quietSeq.push(barRoman[sbi]);
                }
              } else {
                loudSum += barDensity[sbi];
                loudCnt += 1;
                if ((loudSeq.length < 8)) {
                  loudSeq.push(barRoman[sbi]);
                }
              }
            }
            var allBarRom = [];
            for (var ari = 0; ari < Math.min(8, totalBars); ari++) {
              allBarRom.push(barRoman[ari]);
            }
            var primarySeq = compress4BarCycle(((loudSeq.length >= 2) ? loudSeq : allBarRom));
            var verseSeq = ((quietSeq.length >= 2) ? compress4BarCycle(quietSeq) : []);
            var minedMidi = mineInverseL02Progression(primarySeq);
            var pocket8 = 0;
            var kickThresh = Math.max(1, cleanZero(Math.trunc((totalBars) / 4)));
            for (var sl = 0; sl < 8; sl++) {
              if ((kickSlotHits[sl] >= kickThresh)) {
                pocket8 = (pocket8 | (((1) | 0) << (sl)));
              }
            }
            if (((pocket8 & 1) === 0)) {
              pocket8 = (pocket8 | 1);
            }
            var letRingBpsM = ((pitchedCount > 0) ? truncDivV3((overlapNotes * 10000), pitchedCount) : 3500);
            var palmMuteBpsM = ((pitchedCount > 0) ? truncDivV3((shortMuteNotes * 10000), pitchedCount) : 1800);
            var tripletKickBps = ((totalKickHits > 0) ? truncDivV3((tripletKickHits * 10000), totalKickHits) : 0);
            var quietAvg = ((quietCnt > 0) ? truncDivV3(quietSum, quietCnt) : 2200);
            var loudAvg = ((loudCnt > 0) ? truncDivV3(loudSum, loudCnt) : 5600);
            var genreM = "grunge_seattle";
            if (((timeSig === "7_8") || (timeSig === "5_4"))) {
              genreM = "grunge_odd7";
            } else if ((timeSig === "12_8")) {
              genreM = "apc_duplex12";
            } else if ((tonicHz <= 124)) {
              genreM = "staind_baritone";
            } else if (((gmCleanHints > (gmDistHints * 2)) && (!bestMinor))) {
              genreM = "alt_indie90s";
            } else if ((palmMuteBpsM >= 4500)) {
              genreM = "grunge_sludge";
            } else if (((loudAvg >= 6500) && (letRingBpsM >= 4000))) {
              genreM = "pumpkins_dream";
            }
            var macroM = "quiet_loud";
            if ((((loudCnt > 0) && (quietCnt > 0)) && ((loudAvg - quietAvg) >= 2600))) {
              macroM = ((barDensity[0] >= 4200) ? "chorus_first" : "quiet_loud");
            } else if (((palmMuteBpsM >= 4200) && (tripletKickBps >= 1200))) {
              macroM = "nu_hybrid_drop";
            } else if ((tonicHz <= 132)) {
              macroM = "baritone_trio";
            } else if ((quietCnt >= (loudCnt * 2))) {
              macroM = "post_arch";
            } else {
              macroM = "postgrunge_hook";
            }
            var wellAM = pickGravityWellFromHist12(quietStrongDegHist, 3);
            var wellBM = pickGravityWellFromHist12(loudStrongDegHist, 1);
            return buildCompleteStyleRig({ "id": ((("peeled_midi_" + genreM) + "_") + bpm), "title": (((((("Peeled MIDI Style (" + bpm) + " BPM \u2022 ") + timeSig.split("_").join("/")) + " \u2022 ") + minedMidi.summary) + ")"), "packId": "custom_peeled", "genreId": genreM, "tonicHz": tonicHz, "isMinor": bestMinor, "bpm": bpm, "timeSig": timeSig, "macroForm": macroM, "progSeed": minedMidi.progSeed, "verseCx1": ((verseSeq.length >= 2) ? progPort.ops.encodeCustomProg16([verseSeq[0], verseSeq[(1 % verseSeq.length)], verseSeq[(2 % verseSeq.length)], verseSeq[(3 % verseSeq.length)]]) : (-1)), "chorusCx1": (minedMidi.exactL02 ? (-1) : minedMidi.cx1Code16), "pocketMask8": pocket8, "verseArpMode": ((letRingBpsM >= 4500) ? 1 : ((palmMuteBpsM >= 4500) ? 5 : 2)), "phraseArc8Mode": ((bendInflections >= 4) ? 2 : 1), "chugBuildLevel": ((palmMuteBpsM >= 4200) ? 3 : ((palmMuteBpsM >= 2000) ? 2 : 1)), "doubleKickMode": ((tripletKickBps >= 1800) ? 3 : ((tripletKickBps >= 600) ? 2 : 1)), "chorusCymbalEnergy": ((openHatRideHits >= (totalBars * 2)) ? 3 : 2), "wellA": wellAM, "wellB": wellBM, "topology": 3, "barCount": totalBars, "letRingBps": letRingBpsM, "palmMuteBps": palmMuteBpsM, "quietDensityBps": quietAvg, "loudDensityBps": loudAvg, "tripletKickBps": tripletKickBps, "exactL02Match": minedMidi.exactL02 });
          }
          function PC_TO_ROMAN_TONIC(pc, lowestMidi) {
            /* @dqf:L1696 [= MESH] */
            var baseHz = PC_TO_TONIC_HZ_12[(pc % 12)];
            if (((lowestMidi <= 37) && (baseHz >= 147))) {
              return snapStudioTonicHz(((cleanZero(Math.trunc((baseHz) / 2)) < 110) ? 110 : baseHz));
            }
            if (((lowestMidi >= 55) && (baseHz <= 147))) {
              return snapStudioTonicHz((baseHz * 2));
            }
            return baseHz;
          }
          function compress4BarCycle(seq) {
            /* @dqf:L1708 [= MESH] */
            if (((!seq) || (seq.length === 0))) {
              return [13, 5, 9, 0];
            }
            if ((seq.length <= 4)) {
              return seq;
            }
            if ((((seq.length >= 8) && (seq[0] === seq[1])) && (seq[2] === seq[3]))) {
              return [seq[0], seq[2], seq[4], seq[6]];
            }
            return [seq[0], seq[1], seq[2], seq[3]];
          }
          function pickGravityWellFromHist12(hist12, fallbackWell) {
            /* @dqf:L1722 [= MESH] */
            if ((!hist12)) {
              return fallbackWell;
            }
            var deg2 = hist12[2];
            var deg1 = hist12[1];
            var deg34 = (hist12[3] + hist12[4]);
            var deg07 = (hist12[0] + hist12[7]);
            if (((deg1 > deg2) && ((deg1 * 3) > deg07))) {
              return 4;
            }
            if ((((deg2 * 2) >= deg34) && (deg2 > 0))) {
              return 2;
            }
            if ((deg34 >= deg07)) {
              return 1;
            }
            return ((deg07 > 0) ? 3 : fallbackWell);
          }
          function getActiveStylesFromMask(packMask6In, customStylesIn) {
            /* @dqf:L1743 [= MESH] */
            var mask = (((packMask6In === undefined) || (packMask6In === null)) ? 63 : (cleanZero(Math.trunc(packMask6In)) & 63));
            var out = [];
            for (var p = 0; p < EMBEDDED_STYLE_PACKS_6.length; p++) {
              if (((mask & (((1) | 0) << (p))) === 0)) {
                continue;
              }
              var stArr = EMBEDDED_STYLE_PACKS_6[p].styles;
              for (var s = 0; s < stArr.length; s++) {
                out.push(stArr[s]);
              }
            }
            if (Array.isArray(customStylesIn)) {
              for (var c = 0; c < customStylesIn.length; c++) {
                if ((customStylesIn[c] && ((typeof (customStylesIn[c])) === "object"))) {
                  out.push(buildCompleteStyleRig(customStylesIn[c]));
                }
              }
            }
            return out;
          }
          function exportAtlasPackJson(packMask6In, customStylesIn) {
            /* @dqf:L1766 [= MESH] */
            var active = getActiveStylesFromMask(packMask6In, customStylesIn);
            var payload = { "schema": "DQF-STYLE-ATLAS-V1", "packMask6": (((packMask6In === undefined) || (packMask6In === null)) ? 63 : (cleanZero(Math.trunc(packMask6In)) & 63)), "styleCount": active.length, "styles": active };
            var bPort = bundlePort;
            if (((bPort && bPort.ops) && ((typeof (bPort.ops.pack)) === "function"))) {
              payload.sealedBundle = bPort.ops.pack({ "styles": active });
            }
            return payload;
          }
          function importAtlasPackJson(rawObjOrStr) {
            /* @dqf:L1777 [= MESH] */
            var obj = (((typeof (rawObjOrStr)) === "string") ? JSON.parse(rawObjOrStr) : rawObjOrStr);
            if (((!obj) || ((typeof (obj)) !== "object"))) {
              throw new Error("dqf.style_harvester: invalid Style Atlas JSON payload.");
            }
            var bPort = bundlePort;
            var list = [];
            if ((((obj.sealedBundle && ((typeof (obj.sealedBundle)) === "object")) && bPort) && ((typeof (bPort.decode)) === "function"))) {
              var unp = bPort.decode(obj.sealedBundle);
              if ((unp && Array.isArray(unp.styles))) {
                list = unp.styles;
              }
            } else if (Array.isArray(obj.styles)) {
              list = obj.styles;
            } else if (Array.isArray(obj.entries)) {
              list = obj.entries;
            } else if (((((obj.schema === "DQF-STYLE-RIG-V1") || obj.genreId) || obj.mx1Hex) || obj.sx1Hex)) {
              list = [obj];
            }
            var out = [];
            for (var i = 0; i < list.length; i++) {
              out.push(buildCompleteStyleRig(list[i]));
            }
            return out;
          }
          function flushDadaTickSlice(acc) {
            /* @dqf:L1804 [= MESH] */
            var pulse8 = Math.min(7, cleanZero(Math.trunc((((acc.tickInBar * 8) + 240)) / 3840)));
            if ((acc.chordSliceMidis.length > 0)) {
              acc.pocketHits8[pulse8] += 1;
              if ((acc.chordSliceMidis.length >= 3)) {
                acc.letRingMultiHits += 1;
              }
              if (((acc.chordSliceMidis.length === 2) && (Math.abs((acc.chordSliceMidis[0] - acc.chordSliceMidis[1])) === 12))) {
                acc.octaveDyadHits += 1;
              }
              if ((acc.chordSliceStrings.length === 1)) {
                var curStr = acc.chordSliceStrings[0];
                if ((acc.prevSingleStr >= 0)) {
                  if ((curStr > acc.prevSingleStr)) {
                    acc.ascPickSteps += 1;
                  } else if ((curStr < acc.prevSingleStr)) {
                    acc.descPickSteps += 1;
                  }
                }
                acc.prevSingleStr = curStr;
              }
            }
            if ((acc.sliceHasKick && acc.sliceHasTom)) {
              acc.floorTomWithKick += 1;
            }
            if ((acc.sliceHasKick && ((acc.tickInBar % 480) !== 0))) {
              acc.kickSubdivHits += 1;
              if (((acc.tickInBar % 320) === 0)) {
                acc.tripletKickHits += 1;
              }
            }
            acc.chordSliceMidis.length = 0;
            acc.chordSliceStrings.length = 0;
            acc.sliceHasKick = false;
            acc.sliceHasTom = false;
          }
          function peelDadaGpTokens(tokenText) {
            /* @dqf:L1842 [= MESH] */
            var STD_TUNING_6 = [64, 59, 55, 50, 45, 40];
            var lines = splitWsMx(tokenText);
            var acc = { "bpm": 120, "downtuneSemis": 0, "tickInBar": 0, "barCount": 0, "totalGuitarNotes": 0, "palmHits": 0, "distortedHits": 0, "cleanHits": 0, "octaveDyadHits": 0, "letRingMultiHits": 0, "ascPickSteps": 0, "descPickSteps": 0, "prevSingleStr": (-1), "floorTomWithKick": 0, "kickSubdivHits": 0, "tripletKickHits": 0, "pocketHits8": new Int32Array(8), "pcHist12": new Int32Array(12), "barRootMidis": [], "curBarLowestMidi": 999, "chordSliceMidis": [], "chordSliceStrings": [], "sliceHasKick": false, "sliceHasTom": false };
            for (var i = 0; i < lines.length; i++) {
              var tok = lines[i];
              if ((!tok)) {
                continue;
              }
              if ((tok === "new_measure")) {
                flushDadaTickSlice(acc);
                if ((acc.curBarLowestMidi < 999)) {
                  acc.barRootMidis.push(acc.curBarLowestMidi);
                }
                acc.curBarLowestMidi = 999;
                acc.prevSingleStr = (-1);
                acc.tickInBar = 0;
                acc.barCount += 1;
              } else if (((tok.indexOf("tempo:") === 0) || (tok.indexOf("bfx:tempo_change:") === 0))) {
                var tParts = tok.split(":");
                var parsedBpm = parseInt(tParts[(tParts.length - 1)], 10);
                if ((((!Number.isNaN(parsedBpm)) && (parsedBpm >= 40)) && (parsedBpm <= 800))) {
                  acc.bpm = parsedBpm;
                }
              } else if ((tok.indexOf("downtune:") === 0)) {
                var dtVal = parseInt(tok.split(":")[1], 10);
                if ((!Number.isNaN(dtVal))) {
                  acc.downtuneSemis = Math.max((-12), Math.min(12, dtVal));
                }
              } else if ((tok.indexOf("wait:") === 0)) {
                flushDadaTickSlice(acc);
                var wTicks = (parseInt(tok.slice(5), 10) || 0);
                acc.tickInBar += Math.max(0, wTicks);
              } else if ((tok === "nfx:palm_mute")) {
                acc.palmHits += 1;
              } else if ((tok.indexOf("drums:note:") === 0)) {
                var gmNote = (parseInt(tok.slice(11), 10) || 0);
                if (((gmNote === 35) || (gmNote === 36))) {
                  acc.sliceHasKick = true;
                }
                if (((((gmNote === 41) || (gmNote === 43)) || (gmNote === 45)) || (gmNote === 47))) {
                  acc.sliceHasTom = true;
                }
              } else if (((((tok.indexOf("distorted") === 0) || (tok.indexOf("clean") === 0)) || (tok.indexOf("leads") === 0)) || (tok.indexOf("bass:note:") === 0))) {
                var parts = tok.split(":");
                if (((parts.length >= 4) && (parts[1] === "note"))) {
                  var isBassTok = (parts[0] === "bass");
                  var maxStr = (isBassTok ? 4 : 6);
                  var sNum = (parseInt(parts[2].slice(1), 10) || maxStr);
                  var fret = (parseInt(parts[3].slice(1), 10) || 0);
                  if (isBassTok) {
                    var BASS_TUNING_4 = [43, 38, 33, 28];
                    var bIdx = clampInt((sNum - 1), 0, 3);
                    var bMidi = ((BASS_TUNING_4[bIdx] + fret) + acc.downtuneSemis);
                    if ((bMidi < acc.curBarLowestMidi)) {
                      acc.curBarLowestMidi = bMidi;
                    }
                  } else {
                    var sIdx = (sNum - 1);
                    if (((sIdx >= 0) && (sIdx < 6))) {
                      var dqfStrIdx = (5 - sIdx);
                      var midiPitch = ((STD_TUNING_6[sIdx] + fret) + acc.downtuneSemis);
                      acc.chordSliceMidis.push(midiPitch);
                      acc.chordSliceStrings.push(dqfStrIdx);
                      acc.pcHist12[(((midiPitch % 12) + 12) % 12)] += 1;
                      if ((midiPitch < acc.curBarLowestMidi)) {
                        acc.curBarLowestMidi = midiPitch;
                      }
                      acc.totalGuitarNotes += 1;
                      if ((tok.indexOf("clean") === 0)) {
                        acc.cleanHits += 1;
                      } else {
                        acc.distortedHits += 1;
                      }
                    }
                  }
                }
              }
            }
            flushDadaTickSlice(acc);
            if ((acc.curBarLowestMidi < 999)) {
              acc.barRootMidis.push(acc.curBarLowestMidi);
            }
            var effBars = Math.max(1, acc.barCount);
            var pocketMask8 = 1;
            var threshold = Math.max(1, cleanZero(Math.trunc((effBars) / 3)));
            for (var p = 0; p < 8; p++) {
              if ((acc.pocketHits8[p] >= threshold)) {
                pocketMask8 = (pocketMask8 | (((1) | 0) << (p)));
              }
            }
            var palmBps = ((acc.totalGuitarNotes > 0) ? truncDivV3((acc.palmHits * 10000), acc.totalGuitarNotes) : 0);
            var octBps = ((acc.totalGuitarNotes > 0) ? truncDivV3((acc.octaveDyadHits * 20000), acc.totalGuitarNotes) : 0);
            var verseArpMode = ((palmBps >= 3500) ? 5 : ((acc.letRingMultiHits > effBars) ? 7 : ((acc.descPickSteps > acc.ascPickSteps) ? 3 : 1)));
            var chugLevel = ((palmBps >= 5000) ? 3 : ((palmBps >= 2000) ? 2 : 1));
            var doubleKickMode = ((acc.tripletKickHits >= 1) ? 3 : ((acc.kickSubdivHits >= 2) ? 2 : ((acc.floorTomWithKick >= 1) ? 1 : 0)));
            var dominantPc = 2;
            var bestPcHits = (-1);
            for (var pc = 0; pc < 12; pc++) {
              if ((acc.pcHist12[pc] > bestPcHits)) {
                bestPcHits = acc.pcHist12[pc];
                dominantPc = pc;
              }
            }
            var PC_TO_STUDIO_HZ = [132, 139, 147, 156, 165, 176, 185, 198, 208, 110, 117, 124];
            var tonicHz = snapStudioTonicHz((PC_TO_STUDIO_HZ[dominantPc] || 147));
            var minorVotes = ((acc.pcHist12[((dominantPc + 3) % 12)] + acc.pcHist12[((dominantPc + 8) % 12)]) + acc.pcHist12[((dominantPc + 10) % 12)]);
            var majorVotes = ((acc.pcHist12[((dominantPc + 4) % 12)] + acc.pcHist12[((dominantPc + 9) % 12)]) + acc.pcHist12[((dominantPc + 11) % 12)]);
            var isMinor = ((minorVotes >= majorVotes) ? 1 : 0);
            var romanSeq = [];
            var br = 0;
            var _wbCap_14 = 1048576, _wbCnt_14 = 0;
            while (((br < acc.barRootMidis.length) && (romanSeq.length < 4))) {
              if (++_wbCnt_14 > _wbCap_14) { throw new RangeError("dqf.style_harvester: WHILE_BOUNDED exceeded cap " + _wbCap_14); }
              var semiRel = ((((acc.barRootMidis[br] - dominantPc) % 12) + 12) % 12);
              romanSeq.push((isMinor ? SEMI_TO_ROMAN_MINOR_12[semiRel] : SEMI_TO_ROMAN_MAJOR_12[semiRel]));
              br += 1;
            }
            if ((romanSeq.length === 0)) {
              romanSeq = (isMinor ? [0, 13, 5, 15] : [1, 11, 14, 7]);
            }
            var minedProg = mineInverseL02Progression(romanSeq);
            var genreId = ((acc.downtuneSemis <= (-3)) ? "staind_baritone" : (((octBps >= 3000) && (acc.distortedHits > acc.cleanHits)) ? "pumpkins_dream" : ((acc.cleanHits > acc.distortedHits) ? "alt_indie90s" : "grunge_seattle")));
            var histOut = [];
            for (var hi = 0; hi < 12; hi++) {
              histOut.push(acc.pcHist12[hi]);
            }
            var rig = buildCompleteStyleRig({ "id": ((("dadagp_peel_" + tonicHz) + "_") + acc.bpm), "title": (((("Peeled GuitarPro Token Rig (" + tonicHz) + " Hz \u2022 ") + acc.bpm) + " BPM)"), "genreId": genreId, "tonicHz": tonicHz, "bpm": acc.bpm, "timeSig": "4_4", "macroForm": ((palmBps >= 3500) ? "nu_hybrid_drop" : ((octBps >= 3000) ? "tease_slam" : "quiet_loud")), "isMinor": isMinor, "progSeed": minedProg.progSeed, "chorusCx1": minedProg.cx1Code16, "pocketMask8": (pocketMask8 & 255), "verseArpMode": verseArpMode, "phraseArc8Mode": ((effBars >= 8) ? 0 : 1), "fillEngineMode": ((acc.floorTomWithKick > 0) ? 4 : 0), "chugBuildLevel": chugLevel, "flareStyle": ((octBps >= 2500) ? 1 : 0), "doubleKickMode": doubleKickMode });
            rig.peelTelemetry = { "bars": effBars, "palmBps": palmBps, "octaveBps": octBps, "ascPickSteps": acc.ascPickSteps, "descPickSteps": acc.descPickSteps, "pcHist12": histOut };
            return rig;
          }
          function packFullRigWire(rigIn) {
            /* @dqf:L1973 [= MESH] */
            var rig = buildCompleteStyleRig((rigIn || {}));
            var compact = { "i": rig.id, "g": rig.genreId, "t": rig.tonicHz, "m": rig.isMinor, "b": rig.bpm, "s": rig.timeSig, "f": rig.macroForm, "p": rig.progSeed, "v": rig.verseCx1, "c": rig.chorusCx1, "r": rig.riffSeed, "k": rig.pocketMask8, "g29": rig.genre29, "d13": rig.dist13, "f12": rig.fx12, "y12": rig.cym12, "v16": rig.grav16, "p12": rig.prod12, "a12": rig.arr12, "b12": rig.base12 };
            var bPort = bundlePort;
            if ((bPort && ((typeof (bPort.encode)) === "function"))) {
              var sealed = bPort.encode(compact);
              return ("MX1R:" + JSON.stringify(sealed));
            }
            return ("MX1J:" + JSON.stringify(compact));
          }
          function unpackFullRigWire(wireStr) {
            /* @dqf:L1985 [= MESH] */
            var s = String((wireStr || "")).trim();
            var compact = null;
            if ((s.indexOf("MX1R:") === 0)) {
              var bPort = bundlePort;
              if (((!bPort) || ((typeof (bPort.decode)) !== "function"))) {
                throw new Error("dqf.style_harvester: wire.lz62_bundle required to decode MX1R wire.");
              }
              var desc = JSON.parse(s.slice(5));
              compact = bPort.decode(desc);
            } else if ((s.indexOf("MX1J:") === 0)) {
              compact = JSON.parse(s.slice(5));
            } else {
              throw new Error("dqf.style_harvester: expected MX1R: or MX1J: full-rig wire prefix.");
            }
            return buildCompleteStyleRig({ "id": compact.i, "genreId": compact.g, "tonicHz": compact.t, "isMinor": compact.m, "bpm": compact.b, "timeSig": compact.s, "macroForm": compact.f, "progSeed": compact.p, "verseCx1": compact.v, "chorusCx1": compact.c, "riffSeed": compact.r, "pocketMask8": compact.k, "genre29": compact.g29, "dist13": compact.d13, "fx12": compact.f12, "cym12": compact.y12, "grav16": compact.v16, "prod12": compact.p12, "arr12": compact.a12, "base12": compact.b12 });
          }
          function encodeStyleSource(input) {
            /* @dqf:L2004 [= MESH] */
            if (((typeof (input)) === "number")) {
              return encodeSx16(decodeSx16(input));
            }
            if ((input instanceof Uint8Array)) {
              return peelMidiBytes(input);
            }
            if (Array.isArray(input)) {
              return peelMidiBytes(new Uint8Array(input));
            }
            if (((typeof (input)) === "string")) {
              var trimmed = input.trim();
              if (((trimmed.indexOf("MX1R:") === 0) || (trimmed.indexOf("MX1J:") === 0))) {
                return unpackFullRigWire(trimmed);
              }
              if (isMxOrSxHex11(trimmed)) {
                return decodeStyleTarget(trimmed);
              }
              if ((((trimmed.indexOf("new_measure") >= 0) || (trimmed.indexOf("wait:") >= 0)) || hasDadaNoteTokenMx(trimmed))) {
                return peelDadaGpTokens(trimmed);
              }
              return peelChordOrTabText(trimmed);
            }
            if ((input && ((typeof (input)) === "object"))) {
              if ((input.midiBytes instanceof Uint8Array)) {
                return peelMidiBytes(input.midiBytes);
              }
              if ((Array.isArray(input.notes) && ((typeof (input.ppq)) === "number"))) {
                return peelMidiBytes(input);
              }
              if (((typeof (input.chordOrTabText)) === "string")) {
                return peelChordOrTabText(input.chordOrTabText);
              }
              if (((((input.genreIdx !== undefined) && (input.formIdx !== undefined)) && (input.meterIdx !== undefined)) && (input.id === undefined))) {
                return encodeSx16(input);
              }
              return buildCompleteStyleRig(input);
            }
            return buildCompleteStyleRig({});
          }
          function decodeStyleTarget(rigOrHex) {
            /* @dqf:L2046 [= MESH] */
            if (((typeof (rigOrHex)) === "string")) {
              var s = rigOrHex.trim();
              if (((s.indexOf("MX1R:") === 0) || (s.indexOf("MX1J:") === 0))) {
                return unpackFullRigWire(s);
              }
              if (isMxOrSxHex11(s)) {
                var healed = unpackAndHealStyleHex(s);
                var d = healed.decoded;
                return buildCompleteStyleRig({ "id": ("mx1_" + healed.hex.toLowerCase()), "title": (((("Healed MX1 Style (" + d.genreId) + " \u2022 ") + d.macroForm) + ")"), "genreId": d.genreId, "macroForm": d.macroForm, "timeSig": d.timeSig, "isMinor": d.minorFlag, "verseArpMode": d.arpIdx, "distPreset": (d.highGainFlag ? "chebyshev_sing" : "silver_tube") });
              }
              if ((s.charAt(0) === "{")) {
                return buildCompleteStyleRig(JSON.parse(s));
              }
              return peelChordOrTabText(s);
            }
            if (((typeof (rigOrHex)) === "number")) {
              var dec16 = decodeSx16(rigOrHex);
              var numRig = buildCompleteStyleRig({ "genreId": dec16.genreId, "macroForm": dec16.macroForm, "timeSig": dec16.timeSig, "isMinor": dec16.minorFlag, "verseArpMode": dec16.arpIdx, "distPreset": (dec16.highGainFlag ? "chebyshev_sing" : "silver_tube") });
              numRig.code = dec16.code;
              return numRig;
            }
            return buildCompleteStyleRig((rigOrHex || {}));
          }
          populateEmbeddedStylePacks6();
          function verifyCompiledBrick() {
            var sxSample = encodeSx16({ "genreId": "apc_duplex12", "macroForm": "post_arch", "timeSig": "12_8", "arpIdx": 3, "minorFlag": 1, "highGainFlag": 1 });
            var sxDec = decodeSx16(sxSample);
            if (!((!((((sxDec.code !== sxSample) || (sxDec.genreId !== "apc_duplex12")) || (sxDec.timeSig !== "12_8")) || (sxDec.arpIdx !== 3))))) return false;
            var sxHex = packStyleHex(sxSample);
            if (!((!(sxHex.slice(0, 3) !== "MX1")))) return false;
            if (!((!(unpackAndHealStyleHex(("SX1" + sxHex.slice(3))).code !== sxSample)))) return false;
            var rawBytes = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              rawBytes[bi] = parseInt(sxHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              rawBytes[(((bit) >>> 0) >>> (3))] = (rawBytes[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var mutHex = "MX1";
              for (var h = 0; h < 4; h++) {
                mutHex += rawBytes[h].toString(16).toUpperCase().padStart(2, "0");
              }
              var healed = unpackAndHealStyleHex(mutHex);
              rawBytes[(((bit) >>> 0) >>> (3))] = (rawBytes[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              if (!((!((healed.code !== sxSample) || (healed.healedBit !== bit))))) return false;
            }
            var preIdxDb = getInverseL02ProgIndex();
            if (!((!((!preIdxDb) || (preIdxDb.entries.length <= 16))))) return false;
            var dadaSpec = "artist:Secret_GP_Artist tempo:120 new_measure distorted0:note:s5:f0 nfx:palm_mute wait:480 distorted0:note:s5:f3 distorted0:note:s3:f5 bass:note:s3:f3 drums:note:35 drums:note:43 wait:480 clean0:note:s6:f0 wait:480 clean0:note:s4:f2 wait:480 clean0:note:s2:f3 wait:480";
            var peeledGp = encodeStyleSource(dadaSpec);
            if (!((!(((((peeledGp.bpm !== 120) || (!peeledGp.peelTelemetry)) || (peeledGp.peelTelemetry.ascPickSteps < 2)) || (peeledGp.peelTelemetry.octaveBps <= 0)) || (JSON.stringify(peeledGp).indexOf("Secret_GP") >= 0))))) return false;
            var minedG = mineInverseL02Progression([13, 5, 8, 1]);
            var minedP = mineInverseL02Progression([4, 15, 13, 0]);
            var minedAnthem = mineInverseL02Progression([1, 12, 14, 9]);
            var minedS31 = mineInverseL02Progression([9, 12, 7, 1]);
            if (!((!((minedG.exactL02 !== 1) || (!Array.isArray(minedG.progSeed)))))) return false;
            if (!((!((minedP.exactL02 !== 1) || (!Array.isArray(minedP.progSeed)))))) return false;
            if (!((!((minedAnthem.exactL02 !== 1) || (minedS31.exactL02 !== 1))))) return false;
            var dadaMajIv = "tempo:124 new_measure clean0:note:s5:f3 clean0:note:s3:f5 clean0:note:s2:f5 wait:1920 new_measure clean0:note:s6:f1 wait:1920 new_measure clean0:note:s6:f3 wait:1920 new_measure clean0:note:s5:f3 wait:1920";
            var peeledMajIv = peelDadaGpTokens(dadaMajIv);
            var majDec4 = progPort.ops.decodeCustomProg16(peeledMajIv.chorusCx1);
            if (!((!((!Array.isArray(majDec4)) || (majDec4[1] !== 9))))) return false;
            var sampleSheet = ["Artist: Secret Band Name - Never Echo This Title | Drop-D | 118 BPM | 7/8", "Verse: Dm - Bb - Gm - Dm", "Chorus: Bb - F - Gm - Dm", "PM------------", "e|-------0-----------|", "B|-----3---3---------|", "G|---2-------2-------|", "D|-0-----------0-2h3-|", "A|-0-----------------|", "D|-0-----------------|"].join("\n");
            var peeledTxt = peelChordOrTabText(sampleSheet);
            if (!((!(((peeledTxt.tonicHz !== 147) || (peeledTxt.bpm !== 118)) || (peeledTxt.timeSig !== "7_8"))))) return false;
            if (!((!(((peeledTxt.verseCx1 < 0) || (peeledTxt.chorusCx1 < 0)) || (peeledTxt.verseCx1 === peeledTxt.chorusCx1))))) return false;
            if (!((!(JSON.stringify(peeledTxt).indexOf("Secret Band") >= 0)))) return false;
            var fullWire = packFullRigWire(peeledTxt);
            var fullRound = decodeStyleTarget(fullWire);
            if (!((!(((((((fullRound.tonicHz !== peeledTxt.tonicHz) || (fullRound.bpm !== peeledTxt.bpm)) || (fullRound.timeSig !== peeledTxt.timeSig)) || (fullRound.verseCx1 !== peeledTxt.verseCx1)) || (fullRound.chorusCx1 !== peeledTxt.chorusCx1)) || (fullRound.progSeed[0] !== peeledTxt.progSeed[0])) || (fullRound.progSeed[1] !== peeledTxt.progSeed[1]))))) return false;
            if ((fullWire.indexOf("MX1R:") === 0)) {
              var badDesc = JSON.parse(fullWire.slice(5));
              badDesc.tag16 = ((badDesc.tag16 === "#0000") ? "#FFFF" : "#0000");
              var tamperedThrew = false;
              try {
                decodeStyleTarget(("MX1R:" + JSON.stringify(badDesc)));
              } catch (_eTamper) {
                tamperedThrew = true;
              }
              if (!((!(!tamperedThrew)))) return false;
            }
            var midiBytes = midiPort.ops.encodeMidiJi({ "bpm": 132, "ppq": 240, "notes": [{ "startTick": 0, "durTicks": 480, "freqTenths": 1470, "vel": 96 }, { "startTick": 0, "durTicks": 360, "freqTenths": 2940, "vel": 82 }, { "startTick": 120, "durTicks": 360, "freqTenths": 3528, "vel": 80 }, { "startTick": 480, "durTicks": 480, "freqTenths": 2352, "vel": 94 }, { "startTick": 0, "durTicks": 60, "isDrum": true, "drumNote": 36, "vel": 100 }, { "startTick": 240, "durTicks": 60, "isDrum": true, "drumNote": 38, "vel": 100 }] });
            var peeledMid = peelMidiBytes(midiBytes);
            if (!((!((peeledMid.bpm !== 132) || (peeledMid.notes !== undefined))))) return false;
            var all37 = getActiveStylesFromMask(63, []);
            if (!((!(all37.length !== 37)))) return false;
            var hasSilverPell = false;
            for (var r = 0; r < all37.length; r++) {
              var rig = all37[r];
              if (!((!(((rig.genre29 <= 0) || (rig.arr12 < 20480)) || (rig.base12 < 24576))))) return false;
              if (((rig.id === "dqf_silver_pell_odyssey") && (rig.genreId === "dqf_silver_pell"))) {
                hasSilverPell = true;
              }
            }
            if (!((!(!hasSilverPell)))) return false;
            var expAtlas = exportAtlasPackJson(3, []);
            var impAtlas = importAtlasPackJson({ "sealedBundle": expAtlas.sealedBundle, "styles": expAtlas.styles });
            if (!((!((impAtlas.length !== 12) || (impAtlas[0].id !== "pnw_seattle_quiet_loud"))))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            var s2 = prngPort.stepFwd(s1);
            if (!((!((prngPort.stepRev(s2) !== s1) || (prngPort.stepRev(s1) !== s0))))) return false;
            var form1 = macroPort.ops.resolveAutoMacroForm(peeledTxt.genreId, genrePort.ops.decodeCartridge29(peeledTxt.genre29), s1);
            var form2 = macroPort.ops.resolveAutoMacroForm(peeledTxt.genreId, genrePort.ops.decodeCartridge29(peeledTxt.genre29), prngPort.ops.mixU32((s2 ^ 1513922103)));
            var hPlan1 = macroPort.ops.resolveSectionHarmonyPlan(peeledTxt.progSeed, "chorus1", true, form1, 8, "l01_unity", s1);
            var hPlan2 = macroPort.ops.resolveSectionHarmonyPlan(peeledTxt.progSeed, "chorus1", true, form2, 8, "l01_unity", (s2 ^ 374761393));
            var diverged = (((form1 !== form2) || ((hPlan1.progSeed[0] !== hPlan2.progSeed[0]) || (hPlan1.progSeed[1] !== hPlan2.progSeed[1]))) || (hPlan1.harmonicRhythmMode !== hPlan2.harmonicRhythmMode));
            if (!((!(!diverged)))) return false;
            return true;
          }
          var _opsObj = {
            METER_LIST_6: METER_LIST_6,
            GENRE_IDS_12: GENRE_IDS_12,
            FORM_IDS_14: FORM_IDS_14,
            EMBEDDED_STYLE_PACKS_6: EMBEDDED_STYLE_PACKS_6,
            fromMxPayload16: fromMxPayload16,
            encodeSx16: encodeSx16,
            decodeSx16: decodeSx16,
            packStyleHex: packStyleHex,
            unpackAndHealStyleHex: unpackAndHealStyleHex,
            mineInverseL02Progression: mineInverseL02Progression,
            buildCompleteStyleRig: buildCompleteStyleRig,
            peelChordOrTabText: peelChordOrTabText,
            peelMidiBytes: peelMidiBytes,
            getActiveStylesFromMask: getActiveStylesFromMask,
            exportAtlasPackJson: exportAtlasPackJson,
            importAtlasPackJson: importAtlasPackJson,
            peelDadaGpTokens: peelDadaGpTokens,
            packFullRigWire: packFullRigWire,
            unpackFullRigWire: unpackFullRigWire,
            encodeMx16: encodeSx16,
            decodeMx16: decodeSx16,
            fromPayload16: fromMxPayload16,
            packPatchHex: packStyleHex,
            unpackAndHealPatchHex: unpackAndHealStyleHex
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeStyleSource,
            decode: decodeStyleTarget,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_style_harvester);
    })();

    return DQF;
  }

  install_music_style_harvester._dqfInstallId = "install_music_style_harvester";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_style_harvester);
  }
  if (root && root.DQF) {
    root.DQF.install_music_style_harvester = install_music_style_harvester;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_style_harvester: install_music_style_harvester };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
