/* @dqf-generated-from src/dqf/variation_gravity.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/variation_gravity.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/variation_gravity.cart.dqf
 * Bricks (1): dqf.variation_gravity
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_variation_gravity(DQF) {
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
        id: "dqf.variation_gravity",
        kind: "duplex",
        requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
        legacyAlias: "variationGravity",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 12-bit VX1 Variation, Gravity & Prose Consonance Brick (40960..45055): steers phrase selection via L01 [5858,2426,1005,711] topological gravity, blocks bench-jargon rubs on human cast narratives, damps verbatim repeats, and stabilizes 3-act engagement in [2426..4142 bps].",
          in: "12-bit VX1 spec {freedomLevel, gravityPull, cadenceMode, rubGuard, delayEcho, limiterLook} or {beats, context, vxCode12, seedU32}",
          out: "Stabilized candidate selections, engagementBps receipt, reversible Weyl take state & 32-bit 1-bit self-healing VX1 patch hex",
          rosettaRef: ["KERNEL", "L01", "L12", "S17", "S23", "S38"],
          title: "12-Bit Bounded-Creativity, Topological Gravity & Prose Consonance Engine (VX1)",
          specRef: "PROC-02",
          patch: {"prefix": "VX1", "base": 40960, "span": 4096, "fields": [["freedomLevel", 2], ["gravityPull", 2], ["cadenceMode", 3], ["rubGuard", 2], ["delayEcho", 2], ["limiterLook", 1]]},
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.", "Echo code: c on decodeVx12 (CLASS-17), maintain 4096-state bijection across [40960..45055], and repair all 32/32 MSB-first 1-bit VX1 flips.", "Block bench-telemetry jargon rubs on human-cast narratives when rubGuard >= 1 (prose CLASS-12 equivalent) and preserve stepRev(stepFwd(s)) === s (CLASS-21)."]
        },
        uiSpec: {"socketKind": "prose_shaper", "title": "VX1 Natural Prose & Creativity Shaper", "patchPrefix": "VX1", "controls": [{"key": "freedomLevel", "label": "Roam Freedom", "kind": "select", "offset": 0, "min": 0, "max": 3, "def": 2, "options": [[0, "0 - Top Lock"], [1, "1 - Top-2 Tight"], [2, "2 - Top-3 Balanced"], [3, "3 - Top-5 Wide"]]}, {"key": "gravityPull", "label": "Topology Pull", "kind": "range", "offset": 1, "min": 0, "max": 3, "def": 2}, {"key": "cadenceMode", "label": "Clause Cadence", "kind": "select", "offset": 2, "min": 0, "max": 7, "def": 1, "options": [[0, "0 - Short-Long-Short"], [1, "1 - Ammann-239"], [2, "2 - Odyssey Sweep"], [3, "3 - Crisp Noir"], [4, "4 - Flowing Stride"], [5, "5 - Ammann-Inv"], [6, "6 - Rising Build"], [7, "7 - Hook-Pivot-Close"]]}, {"key": "rubGuard", "label": "Jargon Rub Guard", "kind": "select", "offset": 3, "min": 0, "max": 3, "def": 2, "options": [[0, "0 - Off (Bench OK)"], [1, "1 - Cast-Gated"], [2, "2 - Strict Physical"], [3, "3 - Genre-Strict"]]}, {"key": "delayEcho", "label": "Act-3 Callback", "kind": "select", "offset": 4, "min": 0, "max": 3, "def": 1, "options": [[0, "0 - Dry"], [1, "1 - (3,-2)% Motif Echo"], [2, "2 - Wide Conjugate"], [3, "3 - Strong Anchor"]]}, {"key": "limiterLook", "label": "Clue-Spike Limiter", "kind": "select", "offset": 5, "min": 0, "max": 1, "def": 1, "options": [[0, "0 - Bypass"], [1, "1 - Guard Back-to-Back"]]}]},
        datum: function () { return {"freedomLevel": 2, "gravityPull": 2, "cadenceMode": 1, "rubGuard": 2, "delayEcho": 1, "limiterLook": 1}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
          var CEIL_SQ53 = 94906265;
          var VX1_BASE = 40960;
          var VX1_SPAN = 4096;
          var VX1_LIMIT = 45056;
          var FLOOR_BPS = 2426;
          var CEILING_BPS = 4142;
          var WEYL_STRIDE_U32 = 2654435769;
          var PRESETS = [{"id": "natural_riddle_studio", "label": "Natural Riddle Studio (Balanced Gravity + Human Consonance + Damped Act-3 Callback + Clue Limiter)", "spec": {"freedomLevel": 2, "gravityPull": 2, "cadenceMode": 1, "rubGuard": 2, "delayEcho": 1, "limiterLook": 1}}, {"id": "noir_thriller_tight", "label": "Tight Noir / Heist (High Root Pull + Crisp Short Cadence + Zero-Spoiler Clamp)", "spec": {"freedomLevel": 1, "gravityPull": 3, "cadenceMode": 3, "rubGuard": 2, "delayEcho": 0, "limiterLook": 1}}, {"id": "sweeping_odyssey_arc", "label": "Sweeping Odyssey Arc (Wide Roam + Let-Ring Subject Carry + Conjugate Callback)", "spec": {"freedomLevel": 3, "gravityPull": 3, "cadenceMode": 2, "rubGuard": 2, "delayEcho": 2, "limiterLook": 1}}, {"id": "ece_bench_literal", "label": "Raw Engineering Bench (Locked Canonical + Technical Register Allowed)", "spec": {"freedomLevel": 0, "gravityPull": 0, "cadenceMode": 0, "rubGuard": 0, "delayEcho": 0, "limiterLook": 0}}];
          function clampInt(v, lo, hi) {
            /* @dqf:L123 [= MESH] */
            var n = cleanZero(Math.trunc((v || 0)));
            return ((n < lo) ? lo : ((n > hi) ? hi : cleanZero(n)));
          }
          function popcount8(x) {
            /* @dqf:L129 [= MESH] */
            var m = (x & 255);
            var c = 0;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((m !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.variation_gravity: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              m = (m & (m - 1));
              c += 1;
            }
            return c;
          }
          function crc16Vx1(word16) {
            /* @dqf:L140 [= MESH] */
            var crc = 65535;
            var w = (word16 & 65535);
            for (var b = 0; b < 16; b++) {
              var bit = (((((w) >>> 0) >>> (b)) ^ crc) & 1);
              crc = (((crc) >>> 0) >>> (1));
              if (bit) {
                crc = (crc ^ 40961);
              }
            }
            return ((crc ^ 54613) & 65535);
          }
          function byteToHex2(bv) {
            /* @dqf:L154 [= MESH] */
            var h = (bv & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function buildLocalAmmann239(frameIn) {
            /* @dqf:L160 [= MESH] */
            var word = [1];
            for (var it = 0; it < 6; it++) {
              var nxt = [];
              for (var i = 0; i < word.length; i++) {
                if ((word[i] === 1)) {
                  nxt.push(1, 0, 1);
                } else {
                  nxt.push(1);
                }
              }
              word = nxt;
            }
            return new Uint8Array(word);
          }
          function encodeVx12(specIn) {
            /* @dqf:L177 [= MESH] */
            if (((((typeof (specIn)) === "number") && (specIn >= VX1_BASE)) && (specIn < VX1_LIMIT))) {
              return cleanZero(Math.trunc(specIn));
            }
            var s = (specIn || {});
            var free = clampInt(((s.freedomLevel === undefined) ? 2 : s.freedomLevel), 0, 3);
            var grav = clampInt(((s.gravityPull === undefined) ? 2 : s.gravityPull), 0, 3);
            var cad = clampInt(((s.cadenceMode === undefined) ? 1 : s.cadenceMode), 0, 7);
            var rub = clampInt(((s.rubGuard === undefined) ? 2 : s.rubGuard), 0, 3);
            var dly = clampInt(((s.delayEcho === undefined) ? 1 : s.delayEcho), 0, 3);
            var lim = clampInt(((s.limiterLook === undefined) ? 1 : s.limiterLook), 0, 1);
            var off12 = ((((((free & 3) | ((((grav & 3)) | 0) << (2))) | ((((cad & 7)) | 0) << (4))) | ((((rub & 3)) | 0) << (7))) | ((((dly & 3)) | 0) << (9))) | ((((lim & 1)) | 0) << (11)));
            return (VX1_BASE + off12);
          }
          function extractCleanPatchHex8(patchStr, pfxUpper) {
            /* @dqf:L193 [= MESH] */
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
          function decodeVx12(codeIn) {
            /* @dqf:L209 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError(("VX1 descriptor must be an integer in [40960..45055]: " + String(codeIn)));
            }
            var c = cleanZero(Math.trunc(codeIn));
            if ((((c < VX1_BASE) || (c >= VX1_LIMIT)) || (c > CEIL_SQ53))) {
              throw new RangeError(("VX1 descriptor out of [40960..45055] range: " + c));
            }
            var off = (c - VX1_BASE);
            return { "code": c, "freedomLevel": (off & 3), "gravityPull": ((((off) >>> 0) >>> (2)) & 3), "cadenceMode": ((((off) >>> 0) >>> (4)) & 7), "rubGuard": ((((off) >>> 0) >>> (7)) & 3), "delayEcho": ((((off) >>> 0) >>> (9)) & 3), "limiterLook": ((((off) >>> 0) >>> (11)) & 1) };
          }
          function packVx1Hex(code12In) {
            /* @dqf:L222 [= MESH] */
            var c = ((((typeof (code12In)) === "object") && (code12In !== null)) ? encodeVx12(code12In) : cleanZero(Math.trunc(code12In)));
            if (((c < VX1_BASE) || (c >= VX1_LIMIT))) {
              throw new RangeError("packVx1Hex expects code in [40960..45055].");
            }
            var tag = crc16Vx1(c);
            return (((("VX1" + byteToHex2(((((c) >>> 0) >>> (8)) & 255))) + byteToHex2((c & 255))) + byteToHex2(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2((tag & 255)));
          }
          function healVx1Hex__checkBuf(_ctx_healVx1Hex, b) {
            /* @dqf:L232 [= MESH] */
            var w = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            var t = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            return (((w >= VX1_BASE) && (w < VX1_LIMIT)) && (crc16Vx1(w) === t));
          }
          function healVx1Hex(patchStr) {
            /* @dqf:L239 [= MESH] */
            var _ctx_healVx1Hex = {};
            var clean = extractCleanPatchHex8(patchStr, "VX1");
            if ((clean.length !== 8)) {
              return { "ok": false, "code": VX1_BASE, "decoded": decodeVx12(VX1_BASE), "healedBit": (-1), "hex": "" };
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!healVx1Hex__checkBuf(_ctx_healVx1Hex, buf))) {
              for (var bit = 0; bit < 32; bit++) {
                var byteIdx = (((bit) >>> 0) >>> (3));
                var mask = (((1) | 0) << ((7 - (bit & 7))));
                buf[byteIdx] = (buf[byteIdx] ^ mask);
                if (healVx1Hex__checkBuf(_ctx_healVx1Hex, buf)) {
                  healedBit = bit;
                  break;
                }
                buf[byteIdx] = (buf[byteIdx] ^ mask);
              }
              if ((healedBit < 0)) {
                var dVxF = decodeVx12(VX1_BASE);
                return { "ok": false, "valid": 0, "healed": false, "code": VX1_BASE, "spec": dVxF, "decoded": dVxF, "healedBit": (-1), "flippedBit": (-1), "hex": "" };
              }
            }
            var validCode = (((((buf[0]) | 0) << (8)) | buf[1]) & 65535);
            var dVxOk = decodeVx12(validCode);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": validCode, "spec": dVxOk, "decoded": dVxOk, "healedBit": healedBit, "flippedBit": healedBit, "hex": packVx1Hex(validCode) };
          }
          function mixLocalU32(u32In) {
            /* @dqf:L272 [= MESH] */
            if (((typeof (prngPort.ops.mixU32)) === "function")) {
              return prngPort.ops.mixU32(((u32In) >>> 0));
            }
            var x = ((u32In) >>> 0);
            x = (((x ^ (((x) >>> 0) >>> (16)))) >>> 0);
            x = ((Math.imul(x, 2146121005)) >>> 0);
            x = (((x ^ (((x) >>> 0) >>> (15)))) >>> 0);
            x = ((Math.imul(x, 2221713035)) >>> 0);
            return (((x ^ (((x) >>> 0) >>> (16)))) >>> 0);
          }
          function deriveSeedU32(aIn, bIn, tag16In) {
            /* @dqf:L285 [= MESH] */
            var a = cleanZero(Math.trunc((((typeof (aIn)) === "number") ? aIn : ((aIn && aIn.toNumber) ? aIn.toNumber() : 0))));
            var b = cleanZero(Math.trunc((((typeof (bIn)) === "number") ? bIn : ((bIn && bIn.toNumber) ? bIn.toNumber() : 0))));
            var tg = (((cleanZero(Math.trunc((tag16In || 0))) & 65535)) >>> 0);
            var folded = ((((Math.imul(((a) | 0), 2246822519) ^ Math.imul(((b) | 0), 3266489917)) ^ Math.imul(tg, 668265263))) >>> 0);
            return mixLocalU32((folded ^ WEYL_STRIDE_U32));
          }
          function stepTakeFwd(stateIn) {
            /* @dqf:L294 [= MESH] */
            if (((typeof (stateIn)) === "number")) {
              return (((typeof (prngPort.stepFwd)) === "function") ? prngPort.stepFwd(((stateIn) >>> 0)) : (((((stateIn) >>> 0) + WEYL_STRIDE_U32)) >>> 0));
            }
            var s = (stateIn || { "seedU32": WEYL_STRIDE_U32, "step": 0 });
            var nxt = (((typeof (prngPort.stepFwd)) === "function") ? prngPort.stepFwd(((s.seedU32) >>> 0)) : (((((s.seedU32) >>> 0) + WEYL_STRIDE_U32)) >>> 0));
            return { "seedU32": nxt, "step": cleanZero((cleanZero(Math.trunc((s.step || 0))) + 1)) };
          }
          function stepTakeRev(stateIn) {
            /* @dqf:L304 [= MESH] */
            if (((typeof (stateIn)) === "number")) {
              return (((typeof (prngPort.stepRev)) === "function") ? prngPort.stepRev(((stateIn) >>> 0)) : (((((stateIn) >>> 0) - WEYL_STRIDE_U32)) >>> 0));
            }
            var s = (stateIn || { "seedU32": WEYL_STRIDE_U32, "step": 0 });
            var prv = (((typeof (prngPort.stepRev)) === "function") ? prngPort.stepRev(((s.seedU32) >>> 0)) : (((((s.seedU32) >>> 0) - WEYL_STRIDE_U32)) >>> 0));
            return { "seedU32": prv, "step": cleanZero((cleanZero(Math.trunc((s.step || 0))) - 1)) };
          }
          function hasRegisterRub(cand, ctx, rubGuard) {
            /* @dqf:L314 [= MESH] */
            if ((rubGuard <= 0)) {
              return false;
            }
            var reg = String(((cand && cand.registerTag) || "physical"));
            var hasHumanCast = (cleanZero(Math.trunc(((ctx && ctx.castFlag) || 0))) > 0);
            if (((rubGuard >= 2) && ((reg === "bench") || (reg === "legalese")))) {
              return true;
            }
            if ((((rubGuard === 1) && hasHumanCast) && ((reg === "bench") || (reg === "legalese")))) {
              return true;
            }
            if (((((((rubGuard === 3) && ctx) && ctx.genreTag) && cand) && cand.genreTag) && (cand.genreTag !== ctx.genreTag))) {
              return true;
            }
            return false;
          }
          function preferredClausePulse(cfg, seedU32, beatIdx) {
            /* @dqf:L333 [= MESH] */
            var m = cfg.cadenceMode;
            if ((m === 3)) {
              return 0;
            }
            if ((m === 4)) {
              return 1;
            }
            if ((m === 0)) {
              return ((beatIdx === 1) ? 1 : 0);
            }
            if ((m === 6)) {
              return ((beatIdx >= 1) ? 1 : 0);
            }
            if ((m === 7)) {
              return ((beatIdx === 1) ? 0 : 1);
            }
            var aIdx = ((((seedU32) >>> 0) + (beatIdx * 17)) % prngPort.ops.AMMANN_239.length);
            return ((m === 5) ? ((prngPort.ops.AMMANN_239[aIdx] === 1) ? 0 : 1) : ((prngPort.ops.AMMANN_239[aIdx] === 1) ? 1 : 0));
          }
          function selectWeightedSlot(candidates, contextIn, vxCode12In, seedU32In, beatIdxIn) {
            /* @dqf:L355 [= MESH] */
            if (((!Array.isArray(candidates)) || (candidates.length === 0))) {
              return null;
            }
            var cfg = (((((typeof (vxCode12In)) === "number") && (vxCode12In >= VX1_BASE)) && (vxCode12In < VX1_LIMIT)) ? decodeVx12(vxCode12In) : decodeVx12(encodeVx12({})));
            var ctx = (contextIn || {});
            var beatIdx = clampInt((beatIdxIn || 0), 0, 15);
            var seed = mixLocalU32((((((seedU32In) >>> 0) + Math.imul((beatIdx + 1), 1640531527))) >>> 0));
            var wL01 = ((z2Port.ops && z2Port.ops.L01_WEIGHTS_BPS) ? z2Port.ops.L01_WEIGHTS_BPS : [5858, 2426, 1005, 711]);
            var pullScale = (1 + cfg.gravityPull);
            var wantLong = preferredClausePulse(cfg, seed, beatIdx);
            var usedSigs = (Array.isArray(ctx.usedSigs) ? ctx.usedSigs : []);
            var usedRoots = (Array.isArray(ctx.usedRoots) ? ctx.usedRoots : []);
            var act1Motif = String((ctx.act1Motif || ""));
            var prevClueBps = cleanZero(Math.trunc((ctx.prevClueBps || 0)));
            var eligible = [];
            for (var i = 0; i < candidates.length; i++) {
              if ((!hasRegisterRub(candidates[i], ctx, cfg.rubGuard))) {
                eligible.push({ "idx": i, "cand": candidates[i] });
              }
            }
            if ((eligible.length === 0)) {
              for (var fb = 0; fb < candidates.length; fb++) {
                eligible.push({ "idx": fb, "cand": candidates[fb] });
              }
            }
            var scored = [];
            for (var e = 0; e < eligible.length; e++) {
              var item = eligible[e];
              var c = (item.cand || {});
              var topoHits = popcount8(((c.topoMask || 0) & (ctx.topoMask || 0)));
              var castHit = ((((c.castMask || 0) !== 0) && ((c.castMask & (((1) | 0) << ((ctx.castFlag || 0)))) !== 0)) ? 1 : 0);
              var lenPulse = ((cleanZero(Math.trunc((c.wordCount || 6))) >= 8) ? 1 : 0);
              var cadHit = ((lenPulse === wantLong) ? 1 : 0);
              var gravScore = wL01[3];
              if ((topoHits > 0)) {
                gravScore += cleanZero(Math.trunc((((wL01[0] + (Math.min(2, (topoHits - 1)) * 600)) * pullScale)) / 3));
              }
              if (castHit) {
                gravScore += cleanZero(Math.trunc(((wL01[1] * pullScale)) / 3));
              }
              if (cadHit) {
                gravScore += wL01[2];
              }
              var sig = String(((c.sig || c.id) || item.idx));
              var vRoot = (c.verbRoot ? String(c.verbRoot) : "");
              var hasRootEcho = Boolean((vRoot && (usedRoots.indexOf(vRoot) >= 0)));
              if (((usedSigs.indexOf(sig) >= 0) || hasRootEcho)) {
                gravScore = Math.max(100, (gravScore - 5858));
              } else if (((((cfg.delayEcho >= 1) && (beatIdx >= 2)) && act1Motif) && (c.motifFamily === act1Motif))) {
                gravScore += (1716 * cfg.delayEcho);
              }
              var clueBps = clampInt((c.clueBps || 1600), 200, 6000);
              if ((((cfg.limiterLook === 1) && (prevClueBps >= 2500)) && (clueBps >= 2500))) {
                gravScore = Math.max(120, (gravScore - 3431));
              }
              scored.push({ "idx": item.idx, "cand": c, "weight": Math.max(64, gravScore), "sig": sig, "verbRoot": vRoot, "clueBps": clueBps });
            }
            for (var si = 1; si < scored.length; si++) {
              var curItem = scored[si];
              var sj = (si - 1);
              var _wbCap_2 = 1048576, _wbCnt_2 = 0;
              while (((sj >= 0) && ((scored[sj].weight < curItem.weight) || ((scored[sj].weight === curItem.weight) && (scored[sj].idx > curItem.idx))))) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.variation_gravity: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                scored[(sj + 1)] = scored[sj];
                sj -= 1;
              }
              scored[(sj + 1)] = curItem;
            }
            var poolCaps = [1, 2, 3, 5];
            var cap = Math.min(scored.length, poolCaps[cfg.freedomLevel]);
            if ((cap <= 1)) {
              return scored[0];
            }
            var totalW = 0;
            for (var k = 0; k < cap; k++) {
              totalW += scored[k].weight;
            }
            var draw = (seed % totalW);
            var acc = 0;
            for (var pick = 0; pick < cap; pick++) {
              acc += scored[pick].weight;
              if ((draw < acc)) {
                return scored[pick];
              }
            }
            return scored[0];
          }
          function scoreProseWindowBps(beatSigs, wordCounts, clueBpsArr, optVerbRoots) {
            /* @dqf:L443 [= MESH] */
            var sigs = (Array.isArray(beatSigs) ? beatSigs : []);
            var lens = (Array.isArray(wordCounts) ? wordCounts : []);
            var clues = (Array.isArray(clueBpsArr) ? clueBpsArr : []);
            var roots = (Array.isArray(optVerbRoots) ? optVerbRoots : []);
            var n = sigs.length;
            if ((n === 0)) {
              return { "scoreBps": 0, "cloneHits": 0, "spoilerSpike": 0, "inBand": false };
            }
            var cloneHits = 0;
            var seen = Object.create(null);
            var seenRoots = Object.create(null);
            for (var i = 0; i < n; i++) {
              var k = String((sigs[i] || ""));
              if ((k && seen[k])) {
                cloneHits += 1;
              }
              if (k) {
                seen[k] = 1;
              }
              var rk = (roots[i] ? String(roots[i]) : "");
              if ((rk && seenRoots[rk])) {
                cloneHits += 1;
              }
              if (rk) {
                seenRoots[rk] = 1;
              }
            }
            var noveltyBps = ((cloneHits === 0) ? 3600 : Math.max(800, (3600 - (cloneHits * 1600))));
            var contourMoves = 0;
            for (var j = 1; j < lens.length; j++) {
              if ((Math.abs((cleanZero(Math.trunc(lens[j])) - cleanZero(Math.trunc(lens[(j - 1)])))) >= 2)) {
                contourMoves += 1;
              }
            }
            var rhythmBps = Math.min(3900, (2100 + (contourMoves * 850)));
            var spoilerSpike = 0;
            var peakClue = 0;
            for (var c = 0; c < clues.length; c++) {
              var cb = cleanZero(Math.trunc((clues[c] || 1600)));
              if ((cb > peakClue)) {
                peakClue = cb;
              }
              if ((((c > 0) && (cb >= 2600)) && (cleanZero(Math.trunc((clues[(c - 1)] || 0))) >= 2600))) {
                spoilerSpike += 1;
              }
            }
            var clueContourBps = ((spoilerSpike > 0) ? 4800 : clampInt((peakClue + 900), 1800, 3800));
            var cadenceBps = ((n >= 3) ? 3400 : 2400);
            var w = ((z2Port.ops && z2Port.ops.L01_WEIGHTS_BPS) ? z2Port.ops.L01_WEIGHTS_BPS : [5858, 2426, 1005, 711]);
            var rawScore = cleanZero(Math.trunc((((((noveltyBps * w[0]) + (rhythmBps * w[1])) + (clueContourBps * w[2])) + (cadenceBps * w[3]))) / 10000));
            if ((spoilerSpike > 0)) {
              rawScore = Math.max(rawScore, (CEILING_BPS + 450));
            }
            var scoreBps = clampInt(rawScore, 0, 10000);
            return { "scoreBps": scoreBps, "cloneHits": cloneHits, "spoilerSpike": spoilerSpike, "inBand": ((((scoreBps >= FLOOR_BPS) && (scoreBps <= CEILING_BPS)) && (cloneHits === 0)) && (spoilerSpike === 0)) };
          }
          function stabilizeRiddlePlan(planSpec, vxCode12In, seedU32In) {
            /* @dqf:L502 [= MESH] */
            var beats = ((planSpec && Array.isArray(planSpec.beats)) ? planSpec.beats : []);
            var baseCtx = ((planSpec && planSpec.context) || {});
            var vxCode = (((((typeof (vxCode12In)) === "number") && (vxCode12In >= VX1_BASE)) && (vxCode12In < VX1_LIMIT)) ? cleanZero(Math.trunc(vxCode12In)) : encodeVx12((vxCode12In || {})));
            var curState = { "seedU32": ((seedU32In === undefined) ? WEYL_STRIDE_U32 : ((seedU32In) >>> 0)), "step": 0 };
            var bestOut = null;
            for (var attempt = 0; attempt < 8; attempt++) {
              var picks = [];
              var sigs = [];
              var roots = [];
              var lens = [];
              var clues = [];
              var act1Motif = "";
              var prevClue = 0;
              for (var b = 0; b < beats.length; b++) {
                var slotPick = selectWeightedSlot(beats[b], { "topoMask": (baseCtx.topoMask || 0), "castFlag": (baseCtx.castFlag || 0), "genreTag": (baseCtx.genreTag || ""), "usedSigs": sigs, "usedRoots": roots, "act1Motif": act1Motif, "prevClueBps": prevClue }, vxCode, curState.seedU32, b);
                if (slotPick) {
                  picks.push(slotPick.idx);
                  sigs.push(slotPick.sig);
                  roots.push((slotPick.verbRoot || ""));
                  lens.push(cleanZero(Math.trunc(((slotPick.cand && slotPick.cand.wordCount) || ((b === 1) ? 10 : 7)))));
                  clues.push(slotPick.clueBps);
                  if ((((b === 0) && slotPick.cand) && slotPick.cand.motifFamily)) {
                    act1Motif = String(slotPick.cand.motifFamily);
                  }
                  prevClue = slotPick.clueBps;
                } else {
                  picks.push(0);
                }
              }
              var audit = scoreProseWindowBps(sigs, lens, clues, roots);
              var candidateOut = { "picks": picks, "seedU32": curState.seedU32, "attemptsUsed": (attempt + 1), "vxCode12": vxCode, "vxHex": packVx1Hex(vxCode), "audit": audit };
              if (audit.inBand) {
                return candidateOut;
              }
              if (((!bestOut) || (audit.cloneHits < bestOut.audit.cloneHits))) {
                bestOut = candidateOut;
              }
              curState = stepTakeFwd(curState);
            }
            return bestOut;
          }
          function decodeVx12OrHex(codeOrHex) {
            /* @dqf:L546 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              var h = healVx1Hex(codeOrHex);
              if ((!h.ok)) {
                throw new RangeError(("Invalid VX1 patch hex: " + codeOrHex));
              }
              return h.decoded;
            }
            return decodeVx12(codeOrHex);
          }
          function verifyCompiledBrick() {
            for (var c = VX1_BASE; c < VX1_LIMIT; c++) {
              var dec = decodeVx12(c);
              if (!((!((dec.code !== c) || (encodeVx12(dec) !== c))))) return false;
            }
            var refCode = (VX1_BASE + 2202);
            var refHex = packVx1Hex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw4[bi] = parseInt(refHex.slice((3 + (bi * 2)), (5 + (bi * 2))), 16);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[(((bit) >>> 0) >>> (3))] = (mut[(((bit) >>> 0) >>> (3))] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var badHex = (((("VX1" + byteToHex2(mut[0])) + byteToHex2(mut[1])) + byteToHex2(mut[2])) + byteToHex2(mut[3]));
              var healed = healVx1Hex(badHex);
              if (!((!((((!healed.ok) || (healed.code !== refCode)) || (healed.healedBit !== bit)) || (healed.hex !== refHex))))) return false;
            }
            var st0 = { "seedU32": deriveSeedU32(17, 12, 23441), "step": 0 };
            var cur = st0;
            for (var s = 0; s < 16; s++) {
              cur = stepTakeFwd(cur);
            }
            for (var r = 0; r < 16; r++) {
              cur = stepTakeRev(cur);
            }
            if (!((!((cur.seedU32 !== st0.seedU32) || (cur.step !== 0))))) return false;
            var rubPick = selectWeightedSlot([{ "id": "bench_vec", "sig": "vec", "registerTag": "bench", "topoMask": 2, "castMask": 2, "wordCount": 8, "clueBps": 1800 }, { "id": "human_path", "sig": "path", "registerTag": "physical", "topoMask": 2, "castMask": 2, "wordCount": 8, "clueBps": 1800 }], { "topoMask": 2, "castFlag": 1 }, encodeVx12({ "rubGuard": 2, "freedomLevel": 0 }), st0.seedU32, 0);
            if (!((!((!rubPick) || (rubPick.cand.id !== "human_path"))))) return false;
            var sampleSpec = { "context": { "topoMask": 2, "castFlag": 1 }, "beats": [[{ "id": "a0", "sig": "dup_open", "registerTag": "physical", "topoMask": 2, "wordCount": 7, "motifFamily": "road", "clueBps": 1700 }, { "id": "a1", "sig": "stride_open", "registerTag": "physical", "topoMask": 2, "wordCount": 7, "motifFamily": "road", "clueBps": 1700 }, { "id": "a2", "sig": "trail_open", "registerTag": "physical", "topoMask": 2, "wordCount": 6, "motifFamily": "road", "clueBps": 1650 }], [{ "id": "b0", "sig": "dup_open", "registerTag": "physical", "topoMask": 2, "wordCount": 11, "clueBps": 1900 }, { "id": "b1", "sig": "turn_mid", "registerTag": "physical", "topoMask": 2, "wordCount": 11, "clueBps": 1900 }, { "id": "b2", "sig": "miles_mid", "registerTag": "physical", "topoMask": 2, "wordCount": 10, "clueBps": 1850 }], [{ "id": "c0", "sig": "home_close", "registerTag": "physical", "topoMask": 34, "wordCount": 8, "motifFamily": "road", "clueBps": 1800 }, { "id": "c1", "sig": "horizon_close", "registerTag": "physical", "topoMask": 34, "wordCount": 9, "motifFamily": "road", "clueBps": 1750 }]] };
            var wideCode = encodeVx12({ "freedomLevel": 3, "gravityPull": 2, "cadenceMode": 1, "rubGuard": 2, "delayEcho": 1, "limiterLook": 1 });
            var planA = stabilizeRiddlePlan(sampleSpec, wideCode, st0.seedU32);
            if (!((!((((!planA) || (!planA.audit)) || (!planA.audit.inBand)) || (planA.audit.cloneHits !== 0))))) return false;
            var diverged = false;
            var walk = st0;
            for (var w = 0; w < 6; w++) {
              walk = stepTakeFwd(walk);
              var planB = stabilizeRiddlePlan(sampleSpec, wideCode, walk.seedU32);
              if (!((!(((!planB) || (!planB.audit)) || (!planB.audit.inBand))))) return false;
              if ((planB.picks.join(",") !== planA.picks.join(","))) {
                diverged = true;
              }
            }
            var rootGuardPick = selectWeightedSlot([{ "id": "t2_dig", "sig": "t2_dig", "verbRoot": "dig_in", "registerTag": "physical", "topoMask": 12, "wordCount": 16, "clueBps": 1800 }, { "id": "t2_hold", "sig": "t2_hold", "verbRoot": "stand_locked", "registerTag": "physical", "topoMask": 12, "wordCount": 16, "clueBps": 1800 }], { "topoMask": 12, "castFlag": 3, "usedSigs": ["v02_rv"], "usedRoots": ["dig_in"] }, encodeVx12({ "freedomLevel": 0, "gravityPull": 2, "rubGuard": 2 }), st0.seedU32, 2);
            if (!((!((!rootGuardPick) || (rootGuardPick.cand.id !== "t2_hold"))))) return false;
            if (!(diverged)) return false;
            return true;
          }
          var _opsObj = {
            VX1_BASE: VX1_BASE,
            VX1_SPAN: VX1_SPAN,
            PRESETS: PRESETS,
            encodeVx12: encodeVx12,
            decodeVx12: decodeVx12,
            packVx1Hex: packVx1Hex,
            healVx1Hex: healVx1Hex,
            deriveSeedU32: deriveSeedU32,
            selectWeightedSlot: selectWeightedSlot,
            scoreProseWindowBps: scoreProseWindowBps,
            stabilizeRiddlePlan: stabilizeRiddlePlan,
            packPatchHex: packVx1Hex,
            unpackAndHealPatchHex: healVx1Hex
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeVx12,
            decode: decodeVx12OrHex,
            stepFwd: stepTakeFwd,
            stepRev: stepTakeRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_variation_gravity);
    })();

    return DQF;
  }

  install_variation_gravity._dqfInstallId = "install_variation_gravity";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_variation_gravity);
  }
  if (root && root.DQF) {
    root.DQF.install_variation_gravity = install_variation_gravity;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_variation_gravity: install_variation_gravity };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
