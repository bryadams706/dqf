/* @dqf-generated-from src/dqf/music_full_band.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_full_band.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_full_band.cart.dqf
 * Bricks (1): dqf.full_band_kit
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_full_band(DQF) {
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
        id: "dqf.full_band_kit",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        legacyAlias: "fullBandKit",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit KX1 Full-Band Articulation & Stereo Wall Brick (49152..53247): coordinates 3-layer stereo double-tracked guitar walls, chord-rake rolls, swells/harmonics/chucks, 15 ms snare flams, thick room snares, 5-articulation hi-hats, 3-zone ride roar/bell, and Q20 big-room toms.",
          in: "12-bit KX1 spec {guitarWallMode, snareFlamRoom, hatArticMode, rideWashMode, tomKickWeight, roomGlueLevel} or bar articulation query",
          out: "Bijective KX1 integer [49152..53247], 32-bit 1-bit self-healing KX1 hex, zero-echo scrubbed rig metadata & deterministic per-bar articulation cues",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23"],
          title: "12-Bit Full-Band Stereo Wall, Drum Articulation & Room-Depth Cartridge (KX1)",
          specRef: "ESSENCE-01",
          patch: {"prefix": "KX1", "base": 49152, "span": 4096, "fields": [["guitarWallMode", 2], ["snareFlamRoom", 2], ["hatArticMode", 2], ["rideWashMode", 2], ["tomKickWeight", 2], ["roomGlueLevel", 2]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeKx12 (CLASS-17), maintain 4096-state bijection across [49152..53247], and repair all 32/32 MSB-first 1-bit KX1 flips.", "Scrub all external pack/artist names at the Exclusion Fence (ESSENCE-01) and preserve L01 3-layer spectral separation across Strum, Center-Harmony & Octave-Lead."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "KX1 Full-Band Wall & Articulation", "patchPrefix": "KX1", "controls": [{"key": "guitarWallMode", "label": "Guitar Stereo Wall", "kind": "select", "min": 0, "max": 3, "def": 3, "options": ["0: Single Track", "1: True L/R Double Wall", "2: 3-Layer + Rake Roll", "3: Full Wall + Swell/Harm/Chuck"]}, {"key": "snareFlamRoom", "label": "Snare Flam & Room", "kind": "select", "min": 0, "max": 3, "def": 2, "options": ["0: Dry Single", "1: Entry/Fill Flams", "2: Thick Room + Flams", "3: Arena Flam + Snares-Off"]}, {"key": "hatArticMode", "label": "Hi-Hat Vocabulary", "kind": "select", "min": 0, "max": 3, "def": 3, "options": ["0: Closed/Open", "1: +Foot Pedal Chick", "2: +Heavy Bark & Pedal", "3: Full 5-Artic + Open-Close"]}, {"key": "rideWashMode", "label": "Ride Cymbal Zones", "kind": "select", "min": 0, "max": 3, "def": 3, "options": ["0: 20in Tip", "1: 22in Wide Crash-Ride", "2: Wild Shoulder + Bell", "3: Full 3-Zone Dynamic"]}, {"key": "tomKickWeight", "label": "Kick & Tom Weight", "kind": "select", "min": 0, "max": 3, "def": 3, "options": ["0: Classic Tight", "1: Sub-Click Rock Kick", "2: Q20 Big-Room Toms", "3: Full Sub-Kick + Big Toms"]}, {"key": "roomGlueLevel", "label": "Studio Room Glue", "kind": "select", "min": 0, "max": 3, "def": 2, "options": ["0: Booth (950 bps)", "1: Wood Room (1450 bps)", "2: Wide Overhead (1950 bps)", "3: Arena (-4,3)? (2426 bps)"]}]},
        datum: function () { return {"guitarWallMode": 3, "snareFlamRoom": 2, "hatArticMode": 3, "rideWashMode": 3, "tomKickWeight": 3, "roomGlueLevel": 2}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var CEIL_SQ53 = 94906265;
          var KX1_BASE = 49152;
          var KX1_SPAN = 4096;
          var KX1_LIMIT = 53248;
          var ROOM_WET_BPS_4 = [950, 1450, 1950, 2426];
          var KX_PRESETS_6 = [{"id": "full_studio_wall", "label": "Full Studio Band Wall (3-Layer L/R+Center Guitars, Flams, 5-Artic Hats, Shoulder Ride & Big-Room Toms)", "spec": {"guitarWallMode": 3, "snareFlamRoom": 2, "hatArticMode": 3, "rideWashMode": 3, "tomKickWeight": 3, "roomGlueLevel": 2}}, {"id": "heavy_grunge_arena", "label": "Heavy Grunge / Arena Wall (Wide L/R Fuzz Wall, Arena Room Snare Flams, Bark Hats & (-4,3)? 2426 bps Room)", "spec": {"guitarWallMode": 3, "snareFlamRoom": 3, "hatArticMode": 2, "rideWashMode": 3, "tomKickWeight": 3, "roomGlueLevel": 3}}, {"id": "tight_metal_precision", "label": "Tight Heavy Metal Precision (Double-Track Chug Wall, Click-to-50Hz Kick, Crisp Flams & Bell Ride)", "spec": {"guitarWallMode": 2, "snareFlamRoom": 1, "hatArticMode": 2, "rideWashMode": 2, "tomKickWeight": 3, "roomGlueLevel": 1}}, {"id": "warm_vintage_pocket", "label": "Warm Vintage Funk / Indie Pocket (15in Warm Hats, Open-Close Choke, Pedal Chick & 42ms Funk Chucks)", "spec": {"guitarWallMode": 3, "snareFlamRoom": 1, "hatArticMode": 3, "rideWashMode": 1, "tomKickWeight": 2, "roomGlueLevel": 1}}, {"id": "ambient_swell_postrock", "label": "Atmospheric Swell & Bell Harmonics (680ms Stereo Volume Swells, 12th-Fret Harmonics & 22in Crash-Ride)", "spec": {"guitarWallMode": 3, "snareFlamRoom": 3, "hatArticMode": 1, "rideWashMode": 3, "tomKickWeight": 2, "roomGlueLevel": 3}}, {"id": "classic_dry_bypass", "label": "Classic Dry Single-Track Kit (Legacy Pre-KX1 Voicing)", "spec": {"guitarWallMode": 0, "snareFlamRoom": 0, "hatArticMode": 0, "rideWashMode": 0, "tomKickWeight": 0, "roomGlueLevel": 0}}];
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L126 [= MESH] */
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
            /* @dqf:L142 [= MESH] */
            return (((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90))) || ((cc >= 97) && (cc <= 122))) || (cc === 95));
          }
          function hasAnyWordCiV3(text, words) {
            /* @dqf:L147 [= MESH] */
            var low = String((text || "")).toLowerCase();
            var n = low.length;
            for (var w = 0; w < words.length; w++) {
              var pat = words[w];
              var m = pat.length;
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (n - m))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.full_band_kit: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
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
            /* @dqf:L171 [= MESH] */
            var low = String((text || "")).toLowerCase();
            for (var i = 0; i < subs.length; i++) {
              if ((low.indexOf(subs[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function clampInt(v, lo, hi) {
            /* @dqf:L182 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function crc16Kx1(word16) {
            /* @dqf:L188 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 61909) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L202 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function encodeKx12(specIn) {
            /* @dqf:L208 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= KX1_BASE)) && (specIn < KX1_LIMIT))) {
              return cleanZero(Math.trunc(specIn));
            }
            var s = (specIn || {});
            var gw = clampInt(((s.guitarWallMode === undefined) ? 3 : s.guitarWallMode), 0, 3);
            var sf = clampInt(((s.snareFlamRoom === undefined) ? 2 : s.snareFlamRoom), 0, 3);
            var ha = clampInt(((s.hatArticMode === undefined) ? 3 : s.hatArticMode), 0, 3);
            var rw = clampInt(((s.rideWashMode === undefined) ? 3 : s.rideWashMode), 0, 3);
            var tk = clampInt(((s.tomKickWeight === undefined) ? 3 : s.tomKickWeight), 0, 3);
            var rg = clampInt(((s.roomGlueLevel === undefined) ? 2 : s.roomGlueLevel), 0, 3);
            var off12 = ((((((gw & 3) | ((((sf & 3)) | 0) << (2))) | ((((ha & 3)) | 0) << (4))) | ((((rw & 3)) | 0) << (6))) | ((((tk & 3)) | 0) << (8))) | ((((rg & 3)) | 0) << (10)));
            return (KX1_BASE + off12);
          }
          function decodeKx12(codeIn) {
            /* @dqf:L224 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("KX1 descriptor out of [49152..53247] range: " + String(codeIn)));
            }
            var c = cleanZero(Math.trunc(codeIn));
            if ((((c < KX1_BASE) || (c >= KX1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("KX1 descriptor out of [49152..53247] range: " + c));
            }
            var off = (c - KX1_BASE);
            var rg = ((((off) >>> 0) >>> (10)) & 3);
            return { "code": c, "guitarWallMode": (off & 3), "snareFlamRoom": ((((off) >>> 0) >>> (2)) & 3), "hatArticMode": ((((off) >>> 0) >>> (4)) & 3), "rideWashMode": ((((off) >>> 0) >>> (6)) & 3), "tomKickWeight": ((((off) >>> 0) >>> (8)) & 3), "roomGlueLevel": rg, "roomWetBps": ROOM_WET_BPS_4[rg] };
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L238 [= MESH] */
            var c = ((((typeof (codeOrSpec)) === "object") && (codeOrSpec !== null)) ? encodeKx12(codeOrSpec) : cleanZero(Math.trunc(codeOrSpec)));
            if (((c < KX1_BASE) || (c >= KX1_LIMIT))) {
              throw new RangeError("packPatchHex expects KX1 code in [49152..53247].");
            }
            var tag = crc16Kx1(c);
            return (((("KX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function unpackAndHealPatchHex__checkBuf(_ctx_unpackAndHealPatchHex, b) {
            /* @dqf:L248 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= KX1_BASE) && (w < KX1_LIMIT)) && (crc16Kx1(w) === t));
          }
          function unpackAndHealPatchHex(patchStr) {
            /* @dqf:L255 [= MESH] */
            var _ctx_unpackAndHealPatchHex = {};
            var clean = extractCleanPatchHex8(patchStr, "KX1");
            if ((clean.length !== 8)) {
              var d0 = encodeKx12(KX_PRESETS_6[0].spec);
              var dec0 = decodeKx12(d0);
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
              var df = encodeKx12(KX_PRESETS_6[0].spec);
              var decF = decodeKx12(df);
              return { "ok": false, "valid": 0, "healed": false, "code": df, "spec": decF, "decoded": decF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
            }
            var word = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var decW = decodeKx12(word);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": word, "spec": decW, "decoded": decW, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(word) };
          }
          function getPresetById(idIn) {
            /* @dqf:L291 [= MESH] */
            var key = String((idIn || ""));
            for (var i = 0; i < KX_PRESETS_6.length; i++) {
              if ((KX_PRESETS_6[i].id === key)) {
                return KX_PRESETS_6[i];
              }
            }
            return KX_PRESETS_6[0];
          }
          function resolveAutoKx12ForGenre(genreIdIn, ampProfileIn) {
            /* @dqf:L302 [= MESH] */
            var gid = String((genreIdIn || ""));
            var ap = cleanZero(Math.trunc(((ampProfileIn === undefined) ? 1 : ampProfileIn)));
            if (((((gid === "synth_outrun") || (gid === "chip_arcade")) || (ap === 4)) || (ap === 5))) {
              return encodeKx12({ "guitarWallMode": 1, "snareFlamRoom": 1, "hatArticMode": 1, "rideWashMode": 1, "tomKickWeight": 1, "roomGlueLevel": 1 });
            }
            if (((gid === "modal_funk_jazz") || (gid === "chicago_blues"))) {
              return encodeKx12(KX_PRESETS_6[3].spec);
            }
            if (((gid === "apc_duplex12") || (gid === "dqf_orbital_ji"))) {
              return encodeKx12(KX_PRESETS_6[4].spec);
            }
            if ((gid === "pumpkins_dream")) {
              return encodeKx12(KX_PRESETS_6[1].spec);
            }
            return encodeKx12(KX_PRESETS_6[0].spec);
          }
          function peelSpecimenEssence(rawDescIn) {
            /* @dqf:L321 [= MESH] */
            var s = String((rawDescIn || "")).toLowerCase();
            var gw = (hasAnyWordCiV3(s, ["harmony", "strum", "double", "wall", "swell", "harmonic", "chuck"]) ? 3 : (hasAnyWordCiV3(s, ["chord", "roll"]) ? 2 : 1));
            var sf = (hasAnyWordCiV3(s, ["flam", "sizzle", "thick", "big"]) ? (hasAnyWordCiV3(s, ["off"]) ? 3 : 2) : 1);
            var ha = (hasAnyWordCiV3(s, ["open_close", "open-close", "warm", "bark", "pedal"]) ? 3 : 2);
            var rw = (hasAnyWordCiV3(s, ["shoulder", "crash_ride", "zing", "bell"]) ? 3 : 1);
            var tk = (hasAnyWordCiV3(s, ["floor", "rack", "metal", "heavy"]) ? 3 : 2);
            var rg = (hasAnyWordCiV3(s, ["arena", "big", "room", "wet"]) ? 2 : 1);
            var code = encodeKx12({ "guitarWallMode": gw, "snareFlamRoom": sf, "hatArticMode": ha, "rideWashMode": rw, "tomKickWeight": tk, "roomGlueLevel": rg });
            return { "kxCode12": code, "kxHex": packPatchHex(code), "unityPartitionBps": [5858, 2426, 1005, 711], "decoded": decodeKx12(code) };
          }
          function planBarArticulation(kxCodeIn, barCtxIn, seedU32In) {
            /* @dqf:L334 [= MESH] */
            var cfg = (((((typeof (kxCodeIn)) === "number") && (kxCodeIn >= KX1_BASE)) && (kxCodeIn < KX1_LIMIT)) ? decodeKx12(kxCodeIn) : decodeKx12(encodeKx12((kxCodeIn || KX_PRESETS_6[0].spec))));
            var ctx = (barCtxIn || {});
            var barIdx = Math.max(0, cleanZero(Math.trunc((ctx.barIdx || 0))));
            var secKind = String((ctx.secKind || "verse1"));
            var isLoud = Boolean(ctx.loud);
            var isEntry = Boolean(ctx.isSectionEntry);
            var isEnd = Boolean(ctx.isSectionEnd);
            var pulses = Math.max(4, cleanZero(Math.trunc((ctx.pulses || 8))));
            var mix = prngPort.ops.mixU32((((((seedU32In) >>> 0) ^ ((barIdx + 1) * 2246822519))) >>> 0));
            var useFlamOnBackbeat = false;
            var flamPulse = (-1);
            if ((cfg.snareFlamRoom >= 1)) {
              if ((isEnd && (pulses >= 6))) {
                useFlamOnBackbeat = true;
                flamPulse = (pulses - 2);
              } else if (((isLoud && isEntry) && (pulses >= 8))) {
                useFlamOnBackbeat = true;
                flamPulse = 6;
              } else if (((((cfg.snareFlamRoom >= 2) && isLoud) && (((barIdx + (mix & 1)) & 3) === 3)) && (pulses >= 8))) {
                useFlamOnBackbeat = true;
                flamPulse = 6;
              }
            }
            var hatAccentPulse = (-1);
            var hatAccentKind = "hat_o";
            if ((cfg.hatArticMode >= 2)) {
              var candSlot = ((((((mix) >>> 0) >>> (3)) & 1) === 0) ? (pulses - 1) : Math.max(1, (cleanZero(Math.trunc((pulses) / 2)) - 1)));
              hatAccentPulse = candSlot;
              hatAccentKind = (((cfg.hatArticMode === 3) && (((barIdx + (((mix) >>> 0) >>> (5))) & 1) === 0)) ? "hat_open_close" : "hat_bark");
            }
            var pedalChickMask = 0;
            if ((cfg.hatArticMode >= 1)) {
              for (var p = 0; p < Math.min(16, pulses); p++) {
                if ((isLoud ? ((p & 1) === 1) : ((p & 1) === 0))) {
                  pedalChickMask = (pedalChickMask | (((1) | 0) << (p)));
                }
              }
            }
            var useAmbientSwell = Boolean(((((cfg.guitarWallMode === 3) && (!isLoud)) && (((secKind === "intro") || (secKind === "bridge")) || (secKind === "breakdown"))) && ((barIdx & 1) === 0)));
            var useBellHarmonic = Boolean((((cfg.guitarWallMode === 3) && (!isLoud)) && (((barIdx + ((((mix) >>> 0) >>> (7)) & 1)) & 1) === 1)));
            var useChordRake = Boolean(((cfg.guitarWallMode >= 2) && (isEntry || ((barIdx & 1) === 0))));
            return { "kxCode12": cfg.code, "doubleTrackWall": (cfg.guitarWallMode >= 1), "centerMidHarmony": (cfg.guitarWallMode >= 2), "octaveLiftLead": ((cfg.guitarWallMode >= 2) && isLoud), "useChordRake": useChordRake, "rakeStepSamples": (672 + ((((mix) >>> 0) >>> (9)) & 127)), "useAmbientSwell": useAmbientSwell, "useBellHarmonic": useBellHarmonic, "useFunkChuck": (cfg.guitarWallMode === 3), "snareProfileOverride": (((cfg.snareFlamRoom >= 2) && isLoud) ? 4 : (-1)), "useSnaresOffQuiet": Boolean((((cfg.snareFlamRoom === 3) && (!isLoud)) && (secKind === "breakdown"))), "useFlam": useFlamOnBackbeat, "flamPulse": flamPulse, "hatAccentPulse": hatAccentPulse, "hatAccentKind": hatAccentKind, "useWarm15Hat": Boolean(((cfg.hatArticMode === 3) && (!isLoud))), "pedalChickMask": pedalChickMask, "chorusRideVoice": ((cfg.rideWashMode >= 2) ? "ride_shoulder" : "ride"), "rideBellMask": ((cfg.rideWashMode >= 2) ? (1 | (((1) | 0) << (Math.max(2, (cleanZero(Math.trunc((pulses) / 2)) - 1))))) : 0), "kickVoice": ((((cfg.tomKickWeight === 1) || (cfg.tomKickWeight === 3)) && isLoud) ? "kick_metal" : "kick"), "useBigRoomToms": (cfg.tomKickWeight >= 2), "roomWetBps": cfg.roomWetBps };
          }
          function decodeKx12OrHex(codeOrHex) {
            /* @dqf:L380 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeKx12(codeOrHex);
          }
          function verifyCompiledBrick() {
            for (var c = KX1_BASE; c < KX1_LIMIT; c++) {
              var dec = decodeKx12(c);
              if (!((!((dec.code !== c) || (encodeKx12(dec) !== c))))) return false;
            }
            var refCode = encodeKx12(KX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("KX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = unpackAndHealPatchHex(badHex);
              if (!((!(((((!healed.ok) || (!healed.healed)) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var peeled = peelSpecimenEssence("SentinelArtist PackBrand snare_flam_hard sizzle_thick_big hat_open_close harmony strum");
            var ser = JSON.stringify(peeled);
            if (!((!hasAnySubCiV3(ser, ["sentinelartist", "packbrand"])))) return false;
            if (!((!((((peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1]) + peeled.unityPartitionBps[2]) + peeled.unityPartitionBps[3]) !== 10000)))) return false;
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (!((!(prngPort.stepRev(s1) !== s0)))) return false;
            var planA = planBarArticulation(refCode, { "barIdx": 3, "secKind": "chorus1", "loud": true, "pulses": 8 }, s0);
            var diverged = false;
            var cur = s0;
            for (var w = 0; w < 8; w++) {
              cur = prngPort.stepFwd(cur);
              var planB = planBarArticulation(refCode, { "barIdx": 3, "secKind": "chorus1", "loud": true, "pulses": 8 }, cur);
              if ((((planB.hatAccentPulse !== planA.hatAccentPulse) || (planB.rakeStepSamples !== planA.rakeStepSamples)) || (planB.useFlam !== planA.useFlam))) {
                diverged = true;
              }
            }
            if (!((diverged && (CEIL_SQ53 === 94906265)))) return false;
            return true;
          }
          var _opsObj = {
            KX1_BASE: KX1_BASE,
            KX1_SPAN: KX1_SPAN,
            ROOM_WET_BPS_4: ROOM_WET_BPS_4,
            KX_PRESETS_6: KX_PRESETS_6,
            encodeKx12: encodeKx12,
            decodeKx12: decodeKx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            resolveAutoKx12ForGenre: resolveAutoKx12ForGenre,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarArticulation: planBarArticulation
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeKx12,
            decode: decodeKx12OrHex,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_full_band);
    })();

    return DQF;
  }

  install_music_full_band._dqfInstallId = "install_music_full_band";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_full_band);
  }
  if (root && root.DQF) {
    root.DQF.install_music_full_band = install_music_full_band;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_full_band: install_music_full_band };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
