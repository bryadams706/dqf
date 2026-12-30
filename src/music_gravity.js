/* @dqf-generated-from src/dqf/music_gravity.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_gravity.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_gravity.cart.dqf
 * Bricks (1): dqf.gravity_cartridge
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_gravity(DQF) {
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
        id: "dqf.gravity_cartridge",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.music_lattice"],
        legacyAlias: "gravityCartridge",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 16-bit Dual-Well Potential-Field Attractor (Single / Parallel / Series / Verse-Chorus Split) & 4-Mode DQF Transition Cartridge with 32-bit 1-bit self-healing GX1 hex codes.",
          in: "{ wellA, pullA, wellB, pullB, topology, balance, transitionMode }",
          out: "16-bit integer gravity descriptor (131072..196607) + GX1 Chiral16/CRC16 self-healing patch hex",
          rosettaRef: ["KERNEL", "L01", "S17", "S20", "S23"],
          patch: {"prefix": "GX1", "base": 131072, "span": 65536, "fields": [["wellA", 3], ["pullA", 2], ["wellB", 3], ["pullB", 2], ["topology", 2], ["balance", 2], ["transitionMode", 2]]},
          guards: ["Keep gravity strictly non-dictating (kineticScore >= 1400 at pull=0 so distinct L02 seeds retain distinct melodic trajectories).", "Enforce CLASS-12 avoid-rub penalty (-4000 on +45..+138c upper-b9 and 16..89c micro-detune collisions) across all 65536 GX1 states."]
        },
        uiSpec: {"socketKind": "music_shaper", "title": "GX1 Dual-Well Melodic & Pocket Gravity", "patchPrefix": "GX1", "controls": [{"key": "wellA", "label": "Gravity Well A", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 0}, {"key": "pullA", "label": "Well A Pull", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "wellB", "label": "Gravity Well B", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 2}, {"key": "pullB", "label": "Well B Pull", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 1}, {"key": "topology", "label": "Well Topology", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "balance", "label": "A/B Split", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}, {"key": "transitionMode", "label": "Section Stitch", "kind": "range", "bits": 2, "min": 0, "max": 3, "def": 0}]},
        datum: function () { return {"wellA": 0, "pullA": 0, "wellB": 0, "pullB": 0, "topology": 0, "balance": 0, "transitionMode": 0}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var mPort = ports["dqf.music_lattice"];
          var ROSETTA_S20_CANCEL8_A = 860928;
          var ROSETTA_S20_CANCEL8_B = -608768;
          var GX1_BASE = 131072;
          var GX1_LIMIT = 196608;
          var PULL_Q10_4 = [256, 512, 768, 1024];
          var BAL_WEIGHTS_4 = [[5858, 4142], [5000, 5000], [7500, 2500], [2500, 7500]];
          var GRAVITY_WELLS_8 = [{"id": 0, "key": "neutral", "title": "0 - Neutral L02 (Raw Orbit)"}, {"id": 1, "key": "anthem_hook", "title": "1 - Anthem Hook (3rd/5th + Sustain)"}, {"id": 2, "key": "pedal_drone", "title": "2 - Pedal Drone (1:1 / 3:2 Anchor)"}, {"id": 3, "key": "dream_add9", "title": "3 - Dream Add9 / Sus (9:8 & 5:3)"}, {"id": 4, "key": "phrygian_dark", "title": "4 - Phrygian Tension (16:15 & #11)"}, {"id": 5, "key": "pell_arch", "title": "5 - Climbing Pell Arch (*(1,1) Lift)"}, {"id": 6, "key": "sync_push", "title": "6 - Syncopated Push (1p Early Lean)"}, {"id": 7, "key": "sparse_breath", "title": "7 - Sparse Breathing (Open Space)"}];
          var GRAVITY_PRESETS_8 = [{"id": "seattle_quiet_loud", "title": "Seattle Quiet/Loud (Verse Drone | Chorus Hook + Stop-Time)", "spec": {"wellA": 2, "pullA": 2, "wellB": 1, "pullB": 3, "topology": 3, "balance": 0, "transitionMode": 0}}, {"id": "siamese_dream_swell", "title": "Siamese Dream Swell (Add9 || Pell Arch + Psi_d Rev Cymbal)", "spec": {"wellA": 3, "pullA": 3, "wellB": 5, "pullB": 2, "topology": 1, "balance": 0, "transitionMode": 1}}, {"id": "ammann_hemiola_shear", "title": "Polyrhythm Shear (Drone || Phrygian + AMMANN 3:2 Stabs)", "spec": {"wellA": 2, "pullA": 3, "wellB": 4, "pullB": 2, "topology": 1, "balance": 2, "transitionMode": 2}}, {"id": "cascade_push_hook", "title": "Series Push -> Hook (Sync Push -> Anthem + L01 Accel Slide)", "spec": {"wellA": 6, "pullA": 2, "wellB": 1, "pullB": 3, "topology": 2, "balance": 0, "transitionMode": 3}}, {"id": "sludge_phrygian_well", "title": "Dark Sludge Cascade (Phrygian -> Drone + AMMANN 3:2 Stabs)", "spec": {"wellA": 4, "pullA": 3, "wellB": 2, "pullB": 2, "topology": 2, "balance": 0, "transitionMode": 2}}, {"id": "unplugged_ballad_air", "title": "Unplugged Air (Sparse Verse | Add9 Chorus + Psi_d Rev Swell)", "spec": {"wellA": 7, "pullA": 3, "wellB": 3, "pullB": 2, "topology": 3, "balance": 1, "transitionMode": 1}}, {"id": "outrun_riser_arch", "title": "Horizon Riser (Sync Push || Pell Arch + L01 Geometric Roll)", "spec": {"wellA": 6, "pullA": 2, "wellB": 5, "pullB": 3, "topology": 1, "balance": 1, "transitionMode": 3}}, {"id": "neutral_raw_l02", "title": "Bypass / Neutral Raw L02 (#@(0,0) Zero Extra Gravity)", "spec": {"wellA": 0, "pullA": 0, "wellB": 0, "pullB": 0, "topology": 0, "balance": 0, "transitionMode": 0}}];
          var GX1_ALLOWED_KEYS = {"code": 1, "__brickId": 1, "wellA": 1, "pullA": 1, "wellB": 1, "pullB": 1, "topology": 1, "balance": 1, "transitionMode": 1};
          function fromPayload16(u16) {
            /* @dqf:L149 [= MESH] */
            return cleanZero((GX1_BASE + (cleanZero(Math.trunc((u16 || 0))) & 65535)));
          }
          function checkGxFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L155 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("GX1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.gravity_cartridge.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeGravity16(specIn) {
            /* @dqf:L168 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(specIn, "GX1.encode");
              if (((cNum < GX1_BASE) || (cNum >= GX1_LIMIT))) {
                throw new RangeError((("dqf.gravity_cartridge.encode: out-of-keyway GX1 code " + specIn) + " (expected 131072..196607)"));
              }
              return cleanZero(cNum);
            }
            if (((specIn === undefined) || (specIn === null))) {
              return GX1_BASE;
            }
            if ((((typeof (specIn)) !== "object") || Array.isArray(specIn))) {
              throw new TypeError("dqf.gravity_cartridge.encode: expected GX1 spec object or integer code");
            }
            var ks = Object.keys(specIn);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(GX1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.gravity_cartridge.encode: unknown GX1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specIn.code, "GX1.encode.code");
              if (((cOnly < GX1_BASE) || (cOnly >= GX1_LIMIT))) {
                throw new RangeError(("dqf.gravity_cartridge.encode: out-of-keyway GX1 code " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var wA = checkGxFieldInt(specIn, "wellA", 0, 7);
            var pA = checkGxFieldInt(specIn, "pullA", 0, 3);
            var wB = checkGxFieldInt(specIn, "wellB", 0, 7);
            var pB = checkGxFieldInt(specIn, "pullB", 0, 3);
            var tp = checkGxFieldInt(specIn, "topology", 0, 3);
            var bl = checkGxFieldInt(specIn, "balance", 0, 3);
            var tr = checkGxFieldInt(specIn, "transitionMode", 0, 3);
            return cleanZero((GX1_BASE + (((((((wA | (((pA) | 0) << (3))) | (((wB) | 0) << (5))) | (((pB) | 0) << (8))) | (((tp) | 0) << (10))) | (((bl) | 0) << (12))) | (((tr) | 0) << (14))) & 65535)));
          }
          function decodeGravity16(codeIn) {
            /* @dqf:L207 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "GX1.decode");
            if (((w < GX1_BASE) || (w >= GX1_LIMIT))) {
              throw new RangeError(("dqf.gravity_cartridge.decode: expected 131072..196607, got " + codeIn));
            }
            var p16 = ((w - GX1_BASE) & 65535);
            return { "code": w, "wellA": (p16 & 7), "pullA": ((((p16) >>> 0) >>> (3)) & 3), "wellB": ((((p16) >>> 0) >>> (5)) & 7), "pullB": ((((p16) >>> 0) >>> (8)) & 3), "topology": ((((p16) >>> 0) >>> (10)) & 3), "balance": ((((p16) >>> 0) >>> (12)) & 3), "transitionMode": ((((p16) >>> 0) >>> (14)) & 3) };
          }
          function crc16Gx(code16) {
            /* @dqf:L227 [= MESH] */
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
            return ((crc ^ 19785) & 65535);
          }
          function byteToHex2Gx(v) {
            /* @dqf:L245 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function isHex8Gx(s) {
            /* @dqf:L252 [= MESH] */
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
          function stripAlnumGx(s) {
            /* @dqf:L264 [= MESH] */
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
            /* @dqf:L277 [= MESH] */
            var c = (((typeof (codeOrSpec)) === "number") ? encodeGravity16(codeOrSpec) : encodeGravity16((codeOrSpec || {})));
            var p16 = ((c - GX1_BASE) & 65535);
            var tag = crc16Gx(p16);
            return (((("GX1" + byteToHex2Gx(((((p16) >>> 0) >>> (8)) & 255))) + byteToHex2Gx((p16 & 255))) + byteToHex2Gx(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Gx((tag & 255)));
          }
          function unpackAndHealPatchHex(hexIn) {
            /* @dqf:L290 [= MESH] */
            if (((typeof (hexIn)) !== "string")) {
              throw new TypeError("GX1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var s = stripAlnumGx(hexIn.trim().toUpperCase());
            if ((s.slice(0, 3) === "GX1")) {
              s = s.slice(3);
            }
            if ((!isHex8Gx(s))) {
              throw new RangeError("Invalid GX1 gravity patch hex (expected GX1 + 8 hex digits).");
            }
            var bytes = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              bytes[i] = (parseInt(s.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var c0 = (((((bytes[0]) | 0) << (8)) | bytes[1]) & 65535);
            var t0 = (((((bytes[2]) | 0) << (8)) | bytes[3]) & 65535);
            if ((crc16Gx(c0) === t0)) {
              var k0 = (GX1_BASE + c0);
              var decG0 = decodeGravity16(k0);
              return { "ok": true, "valid": 1, "healed": false, "code": k0, "spec": decG0, "decoded": decG0, "healedBit": (-1), "flippedBit": (-1), "hex": packPatchHex(k0) };
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(bytes);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var cm = (((((mut[0]) | 0) << (8)) | mut[1]) & 65535);
              var tm = (((((mut[2]) | 0) << (8)) | mut[3]) & 65535);
              if ((crc16Gx(cm) === tm)) {
                var km = (GX1_BASE + cm);
                var decGm = decodeGravity16(km);
                return { "ok": true, "valid": 1, "healed": true, "code": km, "spec": decGm, "decoded": decGm, "healedBit": bit, "flippedBit": bit, "hex": packPatchHex(km) };
              }
            }
            throw new RangeError("Unrecoverable multi-bit corruption in GX1 gravity patch.");
          }
          function decodeGxPrimary(codeOrHex) {
            /* @dqf:L329 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeGravity16(codeOrHex);
          }
          function getPresetById(id) {
            /* @dqf:L338 [= MESH] */
            for (var i = 0; i < GRAVITY_PRESETS_8.length; i++) {
              if ((GRAVITY_PRESETS_8[i].id === id)) {
                return GRAVITY_PRESETS_8[i];
              }
            }
            return GRAVITY_PRESETS_8[0];
          }
          function getAmmannHemiolaMask(barLenIn) {
            /* @dqf:L349 [= MESH] */
            var bl = clampIntV3(cleanZero(Math.trunc((barLenIn || 8))), 4, 16);
            if ((bl === 12)) {
              return [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0];
            }
            if ((bl === 10)) {
              return [1, 0, 0, 1, 0, 0, 1, 0, 1, 0];
            }
            if ((bl === 7)) {
              return [1, 0, 0, 1, 0, 1, 0];
            }
            if ((bl === 6)) {
              return [1, 0, 1, 0, 1, 0];
            }
            var mask = [];
            for (var i = 0; i < bl; i++) {
              mask.push((((((i === 0) || (i === 3)) || (i === 6)) || ((bl > 8) && ((i % 3) === 0))) ? 1 : 0));
            }
            return mask;
          }
          function resolveActiveField(codeOrSpec, sectionKind, isLoudSec) {
            /* @dqf:L364 [= MESH] */
            var d = (((typeof (codeOrSpec)) === "number") ? decodeGravity16((((codeOrSpec >= GX1_BASE) && (codeOrSpec < GX1_LIMIT)) ? cleanZero(Math.trunc(codeOrSpec)) : GX1_BASE)) : decodeGravity16(encodeGravity16(codeOrSpec)));
            var pA10 = ((d.wellA === 0) ? 0 : PULL_Q10_4[d.pullA]);
            var pB10 = ((d.wellB === 0) ? 0 : PULL_Q10_4[d.pullB]);
            var bw = (BAL_WEIGHTS_4[d.balance] || BAL_WEIGHTS_4[0]);
            var sk = String((sectionKind || ""));
            var loudNow = Boolean(((((isLoudSec || (sk === "chorus1")) || (sk === "chorus2")) || (sk === "chorus3")) || (sk === "climax")));
            if ((d.topology === 0)) {
              return { "mode": ((pA10 === 0) ? "neutral" : "single"), "wellA": d.wellA, "pullA10": pA10, "wellB": 0, "pullB10": 0, "wA": 10000, "wB": 0, "transitionMode": d.transitionMode };
            }
            if ((d.topology === 3)) {
              var useB = loudNow;
              var actW = (useB ? d.wellB : d.wellA);
              var actP = (useB ? pB10 : pA10);
              return { "mode": ((actP === 0) ? "neutral" : "split"), "wellA": actW, "pullA10": actP, "wellB": 0, "pullB10": 0, "wA": 10000, "wB": 0, "isSplitChorus": useB, "transitionMode": d.transitionMode };
            }
            return { "mode": ((d.topology === 2) ? "series" : "parallel"), "wellA": d.wellA, "pullA10": pA10, "wellB": d.wellB, "pullB10": pB10, "wA": bw[0], "wB": bw[1], "transitionMode": d.transitionMode };
          }
          function applySinglePocketBias(hitArr, wellType, pull10, barInCycle, barLen, isFillBar, seedA, seedB) {
            /* @dqf:L406 [= MESH] */
            if ((((wellType === 0) || (pull10 <= 0)) || isFillBar)) {
              return 0;
            }
            var prngOps = prngPort.ops;
            var seedTag = ((((Math.abs((seedA || 7)) * 37) + (Math.abs((seedB || 5)) * 17)) + (barInCycle * 41)) & 1023);
            if ((wellType === 1)) {
              hitArr[0] = 1;
              if (((barLen >= 6) && (pull10 >= 512))) {
                hitArr[1] = 0;
              }
              var midB = floorShr1(barLen);
              if (((((barLen >= 8) && (pull10 >= 768)) && (hitArr[midB] === 1)) && (hitArr[(midB + 1)] === 1))) {
                hitArr[(midB + 1)] = 0;
              }
            } else {
              if ((wellType === 2)) {
                hitArr[0] = 1;
                if (((barLen >= 6) && (pull10 >= 512))) {
                  hitArr[floorShr1(barLen)] = 1;
                }
              } else {
                if ((wellType === 3)) {
                  hitArr[0] = 1;
                  if (((barLen >= 7) && (pull10 >= 512))) {
                    hitArr[1] = 0;
                    if (((pull10 >= 768) && (barLen >= 8))) {
                      hitArr[2] = 0;
                    }
                  }
                } else {
                  if ((wellType === 6)) {
                    var midP = floorShr1(barLen);
                    if (((((barLen >= 6) && (midP >= 2)) && (hitArr[midP] === 1)) && (pull10 >= 512))) {
                      hitArr[(midP - 1)] = 1;
                      if ((pull10 >= 768)) {
                        hitArr[midP] = 0;
                      }
                    }
                    if ((barLen >= 6)) {
                      hitArr[(barLen - 1)] = 1;
                      if (((pull10 >= 512) && (barLen >= 7))) {
                        hitArr[(barLen - 2)] = 0;
                      }
                    }
                  } else {
                    if ((wellType === 7)) {
                      var activeCnt = 0;
                      for (var c = 0; c < barLen; c++) {
                        if ((hitArr[c] !== 0)) {
                          activeCnt = (activeCnt + 1);
                        }
                      }
                      for (var stepBack = 0; stepBack < (barLen - 1); stepBack++) {
                        var t = ((barLen - 1) - stepBack);
                        if ((activeCnt > 2)) {
                          var wGate = cleanZero(Math.trunc(((prngOps.weyl2378((313 + seedTag), t) * 1024)) / 2378));
                          if ((((hitArr[t] === 1) && (t !== floorShr1(barLen))) && (wGate < pull10))) {
                            hitArr[t] = 0;
                            activeCnt = (activeCnt - 1);
                          }
                        }
                      }
                      hitArr[0] = 1;
                    }
                  }
                }
              }
            }
            return 1;
          }
          function biasRhythmPocket(hitArrIn, fieldIn, barInCycle, barLen, isFillBar, seedA, seedB) {
            /* @dqf:L466 [= MESH] */
            var out = hitArrIn.slice(0);
            var f = (fieldIn || { "mode": "neutral", "transitionMode": 0 });
            if ((isFillBar && (f.transitionMode === 2))) {
              return getAmmannHemiolaMask(barLen);
            }
            if ((f.mode === "neutral")) {
              return out;
            }
            if ((f.mode === "series")) {
              applySinglePocketBias(out, f.wellA, f.pullA10, barInCycle, barLen, isFillBar, seedA, seedB);
              applySinglePocketBias(out, f.wellB, f.pullB10, barInCycle, barLen, isFillBar, seedA, seedB);
              return out;
            }
            if ((f.mode === "parallel")) {
              var effPA = cleanZero(Math.trunc(((f.pullA10 * f.wA)) / 10000));
              var effPB = cleanZero(Math.trunc(((f.pullB10 * f.wB)) / 10000));
              if ((effPA >= effPB)) {
                applySinglePocketBias(out, f.wellB, effPB, barInCycle, barLen, isFillBar, seedA, seedB);
                applySinglePocketBias(out, f.wellA, effPA, barInCycle, barLen, isFillBar, seedA, seedB);
              } else {
                applySinglePocketBias(out, f.wellA, effPA, barInCycle, barLen, isFillBar, seedA, seedB);
                applySinglePocketBias(out, f.wellB, effPB, barInCycle, barLen, isFillBar, seedA, seedB);
              }
              return out;
            }
            applySinglePocketBias(out, f.wellA, f.pullA10, barInCycle, barLen, isFillBar, seedA, seedB);
            return out;
          }
          function circCentsDistGx(a, b) {
            /* @dqf:L496 [= MESH] */
            var d = Math.abs((a - b));
            return ((d < (12000 - d)) ? d : (12000 - d));
          }
          function evalSingleWellPotential10(wellType, candDeg, nDeg, prevDeg, relPulse, barLen, barInCycle, degCents, relToRootCents, isChordTone) {
            /* @dqf:L503 [= MESH] */
            if ((wellType === 0)) {
              return 0;
            }
            var isStrong = ((relPulse === 0) || (relPulse === floorShr1(barLen)));
            if ((wellType === 1)) {
              var d3 = Math.min(circCentsDistGx(relToRootCents, 3863), circCentsDistGx(relToRootCents, 3156));
              var d5 = circCentsDistGx(relToRootCents, 7020);
              var score1 = (isChordTone ? 440 : (-120));
              if (((d3 < 240) || (d5 < 240))) {
                score1 = (score1 + (isStrong ? 520 : 280));
              }
              if (((barInCycle === 2) && (candDeg >= cleanZero(Math.trunc((nDeg) / 2))))) {
                score1 = (score1 + 240);
              }
              return clampIntV3(score1, (-600), 1024);
            }
            if ((wellType === 2)) {
              var homeRootD = circCentsDistGx(degCents, 0);
              var homeFifthD = circCentsDistGx(degCents, 7020);
              var score2 = 0;
              if ((homeRootD < 180)) {
                score2 = (score2 + 760);
              } else {
                if ((homeFifthD < 180)) {
                  score2 = (score2 + 680);
                }
              }
              if ((candDeg === prevDeg)) {
                score2 = (score2 + 260);
              }
              return clampIntV3(score2, (-600), 1024);
            }
            if ((wellType === 3)) {
              var dAdd9 = Math.min(circCentsDistGx(relToRootCents, 2039), circCentsDistGx(degCents, 2039));
              var dSixth = Math.min(circCentsDistGx(relToRootCents, 8844), circCentsDistGx(degCents, 8844));
              var dMaj3 = circCentsDistGx(relToRootCents, 3863);
              var dMaj7 = circCentsDistGx(relToRootCents, 10883);
              var score3 = 0;
              if ((circCentsDistGx(relToRootCents, 0) < 120)) {
                score3 = (score3 - 380);
              }
              if ((dAdd9 < 260)) {
                score3 = (score3 + 920);
              } else {
                if ((dSixth < 260)) {
                  score3 = (score3 + 820);
                } else {
                  if (((dMaj3 < 240) || (dMaj7 < 240))) {
                    score3 = (score3 + 560);
                  }
                }
              }
              return clampIntV3(score3, (-600), 1024);
            }
            if ((wellType === 4)) {
              if (((barInCycle === 3) && (relPulse >= (barLen - 2)))) {
                return (((circCentsDistGx(degCents, 0) < 180) || (circCentsDistGx(degCents, 7020) < 180)) ? 940 : (-200));
              }
              var db2 = circCentsDistGx(degCents, 1117);
              var dTri = circCentsDistGx(degCents, 5950);
              var db6 = circCentsDistGx(degCents, 8137);
              if (((!isStrong) && (((db2 < 320) || (dTri < 360)) || (db6 < 280)))) {
                return 920;
              }
              if ((isStrong && isChordTone)) {
                return 480;
              }
              return 0;
            }
            if ((wellType === 5)) {
              var totSlots = Math.max(1, ((4 * barLen) - 1));
              var curSlot = Math.min(totSlots, (((barInCycle & 3) * barLen) + relPulse));
              var targetDeg = truncDivV3(((curSlot * Math.max(0, (nDeg - 1))) + floorShr1(totSlots)), totSlots);
              var score5 = (900 - (Math.abs((candDeg - targetDeg)) * 310));
              if ((isStrong && isChordTone)) {
                score5 = (score5 + 120);
              }
              return clampIntV3(score5, (-600), 1024);
            }
            if ((wellType === 6)) {
              var leap = Math.abs((candDeg - prevDeg));
              var score6 = 0;
              if ((((relPulse & 1) === 1) && (leap >= 2))) {
                score6 = (score6 + 660);
              }
              if (((relPulse === (barLen - 1)) && isChordTone)) {
                score6 = (score6 + 520);
              }
              return clampIntV3(score6, (-600), 1024);
            }
            if ((wellType === 7)) {
              var score7 = 0;
              if ((candDeg <= prevDeg)) {
                score7 = ((score7 + 480) - ((prevDeg - candDeg) * 90));
              } else {
                score7 = (score7 - 180);
              }
              if (isChordTone) {
                score7 = (score7 + 340);
              }
              return clampIntV3(score7, (-600), 1024);
            }
            return 0;
          }
          function scoreCandidateAroundGx(degs, nDeg, refDeg, prevDeg, relPulse, barLen, barInCycle, rootCents, chordCents, f, modeTag) {
            /* @dqf:L585 [= MESH] */
            var bestD = refDeg;
            var bestScore = (-999999);
            for (var d = 0; d < nDeg; d++) {
              var rawStep = Math.abs((d - refDeg));
              var circStep = ((rawStep < (nDeg - rawStep)) ? rawStep : (nDeg - rawStep));
              var kin = (1400 - (circStep * 420));
              var dc = degs[d].centsTenths;
              var relRoot = (((dc - rootCents) + 12000) % 12000);
              var isCt = false;
              var rubPenalty = 0;
              for (var k = 0; k < chordCents.length; k++) {
                var cDist = circCentsDistGx(dc, chordCents[k]);
                var above = (((dc - chordCents[k]) + 12000) % 12000);
                if ((cDist <= 150)) {
                  isCt = true;
                }
                if ((((cDist >= 160) && (cDist <= 890)) || ((above >= 450) && (above <= 1380)))) {
                  rubPenalty = 4000;
                }
              }
              var pot = 0;
              if ((modeTag === "stageA")) {
                var vA = evalSingleWellPotential10(f.wellA, d, nDeg, prevDeg, relPulse, barLen, barInCycle, dc, relRoot, isCt);
                pot = floorDivPow2V3((f.pullA10 * vA), 1024);
              } else {
                if ((modeTag === "stageB")) {
                  var vB = evalSingleWellPotential10(f.wellB, d, nDeg, prevDeg, relPulse, barLen, barInCycle, dc, relRoot, isCt);
                  pot = floorDivPow2V3((f.pullB10 * vB), 1024);
                } else {
                  if ((modeTag === "parallel")) {
                    var pVA = floorDivPow2V3((f.pullA10 * evalSingleWellPotential10(f.wellA, d, nDeg, prevDeg, relPulse, barLen, barInCycle, dc, relRoot, isCt)), 1024);
                    var pVB = floorDivPow2V3((f.pullB10 * evalSingleWellPotential10(f.wellB, d, nDeg, prevDeg, relPulse, barLen, barInCycle, dc, relRoot, isCt)), 1024);
                    pot = cleanZero(Math.trunc((((f.wA * pVA) + (f.wB * pVB))) / 10000));
                  }
                }
              }
              var tot = ((kin + pot) - rubPenalty);
              if ((tot > bestScore)) {
                bestScore = tot;
                bestD = d;
              }
            }
            return bestD;
          }
          function pullScaleDegreeStep(degs, proposedDegIn, prevDegIn, relPulse, barLen, barInCycle, optChStage, fieldIn) {
            /* @dqf:L631 [= MESH] */
            var nDeg = (Array.isArray(degs) ? degs.length : 0);
            if ((nDeg <= 1)) {
              return 0;
            }
            var propDeg = clampIntV3(cleanZero(Math.trunc((proposedDegIn || 0))), 0, (nDeg - 1));
            var prevDeg = clampIntV3(((prevDegIn === undefined) ? propDeg : cleanZero(Math.trunc(prevDegIn))), 0, (nDeg - 1));
            var f = (fieldIn || { "mode": "neutral" });
            if ((f.mode === "neutral")) {
              return propDeg;
            }
            var mOps = mPort.ops;
            var ch = (optChStage || { "rootNum": 1, "rootDen": 1, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] });
            var rootFold = mOps.foldOctaveRatio((ch.rootNum || 1), (ch.rootDen || 1));
            var rootCents = mOps.centsTenthsFromRatio(rootFold[0], rootFold[1]);
            var ivs = ((Array.isArray(ch.intervals) && (ch.intervals.length > 0)) ? ch.intervals : [[1, 1], (ch.minor ? [6, 5] : [5, 4]), [3, 2]]);
            var chordCents = [];
            for (var ci = 0; ci < ivs.length; ci++) {
              var cf = mOps.foldOctaveRatio(((ch.rootNum || 1) * ivs[ci][0]), ((ch.rootDen || 1) * ivs[ci][1]));
              chordCents.push(mOps.centsTenthsFromRatio(cf[0], cf[1]));
            }
            if ((f.mode === "series")) {
              var midDeg = ((f.pullA10 > 0) ? scoreCandidateAroundGx(degs, nDeg, propDeg, prevDeg, relPulse, barLen, barInCycle, rootCents, chordCents, f, "stageA") : propDeg);
              return ((f.pullB10 > 0) ? scoreCandidateAroundGx(degs, nDeg, midDeg, prevDeg, relPulse, barLen, barInCycle, rootCents, chordCents, f, "stageB") : midDeg);
            }
            if ((f.mode === "parallel")) {
              return scoreCandidateAroundGx(degs, nDeg, propDeg, prevDeg, relPulse, barLen, barInCycle, rootCents, chordCents, f, "parallel");
            }
            return scoreCandidateAroundGx(degs, nDeg, propDeg, prevDeg, relPulse, barLen, barInCycle, rootCents, chordCents, f, "stageA");
          }
          function verifyCompiledBrick() {
            for (var code = GX1_BASE; code < GX1_LIMIT; code++) {
              var dec = decodeGravity16(code);
              if (!(((dec.code === code) && (encodeGravity16(dec) === code)))) return false;
            }
            var sampleCode = encodeGravity16(GRAVITY_PRESETS_8[1].spec);
            var gxHex = packPatchHex(sampleCode);
            var rawB = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              rawB[bi] = (parseInt(gxHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(rawB);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var bad = (((("GX1" + byteToHex2Gx(mut[0])) + byteToHex2Gx(mut[1])) + byteToHex2Gx(mut[2])) + byteToHex2Gx(mut[3]));
              var healed = unpackAndHealPatchHex(bad);
              if (!((((healed.healedBit === bit) && (healed.code === sampleCode)) && (healed.hex === gxHex)))) return false;
            }
            var mockDegs = [{ "ratio": [1, 1], "centsTenths": 0 }, { "ratio": [9, 8], "centsTenths": 2039 }, { "ratio": [5, 4], "centsTenths": 3863 }, { "ratio": [4, 3], "centsTenths": 4980 }, { "ratio": [3, 2], "centsTenths": 7020 }, { "ratio": [5, 3], "centsTenths": 8844 }, { "ratio": [15, 8], "centsTenths": 10883 }];
            var chMaj = { "rootNum": 1, "rootDen": 1, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] };
            var fNeut = resolveActiveField(0, "verse1", false);
            if (!((pullScaleDegreeStep(mockDegs, 1, 0, 1, 8, 0, chMaj, fNeut) === 1))) return false;
            if (!((pullScaleDegreeStep(mockDegs, 5, 0, 1, 8, 0, chMaj, fNeut) === 5))) return false;
            var fDream = resolveActiveField({ "wellA": 3, "pullA": 3, "wellB": 0, "pullB": 0, "topology": 0, "balance": 0, "transitionMode": 0 }, "chorus1", true);
            var pulledDream = pullScaleDegreeStep(mockDegs, 0, 0, 0, 8, 0, chMaj, fDream);
            if (!(((pulledDream !== 0) && (pulledDream !== 3)))) return false;
            var pAB = resolveActiveField({ "wellA": 2, "pullA": 3, "wellB": 3, "pullB": 3, "topology": 1, "balance": 1, "transitionMode": 0 }, "verse1", false);
            var pBA = resolveActiveField({ "wellA": 3, "pullA": 3, "wellB": 2, "pullB": 3, "topology": 1, "balance": 1, "transitionMode": 0 }, "verse1", false);
            for (var pd = 0; pd < mockDegs.length; pd++) {
              if (!((pullScaleDegreeStep(mockDegs, pd, 0, 1, 8, 0, chMaj, pAB) === pullScaleDegreeStep(mockDegs, pd, 0, 1, 8, 0, chMaj, pBA)))) return false;
            }
            var sPedalPush = resolveActiveField({ "wellA": 2, "pullA": 3, "wellB": 6, "pullB": 3, "topology": 2, "balance": 0, "transitionMode": 0 }, "verse1", false);
            var sPushPedal = resolveActiveField({ "wellA": 6, "pullA": 3, "wellB": 2, "pullB": 3, "topology": 2, "balance": 0, "transitionMode": 0 }, "verse1", false);
            var basePock = [1, 1, 0, 0, 0, 0, 1, 0];
            var pockA = biasRhythmPocket(basePock, sPedalPush, 0, 8, false, 7, 5);
            var pockB = biasRhythmPocket(basePock, sPushPedal, 0, 8, false, 7, 5);
            if (!((pockA.join(",") !== pockB.join(",")))) return false;
            var fSludge = resolveActiveField(GRAVITY_PRESETS_8[4].spec, "verse1", false);
            var pockSludge = biasRhythmPocket([0, 0, 1, 0, 0, 0, 1, 0], fSludge, 0, 8, false, 7, 5);
            if (!(((pockSludge[0] === 1) && (pockSludge[4] === 1)))) return false;
            if (!((getAmmannHemiolaMask(8).join(",") === "1,0,0,1,0,0,1,0"))) return false;
            var badCode = false;
            try {
              encodeGravity16(196608);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeGxPrimary((-1 * 0));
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
            GRAVITY_WELLS_8: GRAVITY_WELLS_8,
            GRAVITY_PRESETS_8: GRAVITY_PRESETS_8,
            fromPayload16: fromPayload16,
            encodeGravity16: encodeGravity16,
            decodeGravity16: decodeGravity16,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            getAmmannHemiolaMask: getAmmannHemiolaMask,
            resolveActiveField: resolveActiveField,
            biasRhythmPocket: biasRhythmPocket,
            pullScaleDegreeStep: pullScaleDegreeStep
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeGravity16,
            decode: decodeGxPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_gravity);
    })();

    return DQF;
  }

  install_music_gravity._dqfInstallId = "install_music_gravity";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_gravity);
  }
  if (root && root.DQF) {
    root.DQF.install_music_gravity = install_music_gravity;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_gravity: install_music_gravity };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
