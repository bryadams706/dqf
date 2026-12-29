/* @dqf-generated-from src/dqf/feedback_seal.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/feedback_seal.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/feedback_seal.cart.dqf
 * Bricks (1): dqf.feedback_seal
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_feedback_seal(DQF) {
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
        id: "dqf.feedback_seal",
        kind: "codec",
        requires: [],
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Keyed 14-bit (327680..344063) 32-bit Chiral16-sealed 6-section thumbs Keep/Tweak & feature-request testing feedback codec.",
          in: "{ votes: number[6] (-1|0|1), hasNotes: boolean, hasFeature: boolean }",
          out: "Keyed FBK1 integer code (327680..344063) & 'FBK1' + 8-hex-char self-healing feedback packet (32/32 1-bit repair)",
          rosettaRef: ["KERNEL", "S23"],
          patch: {"prefix": "FBK1", "base": 327680, "span": 16384, "fields": [["v0", 2], ["v1", 2], ["v2", 2], ["v3", 2], ["v4", 2], ["v5", 2], ["hasNotes", 1], ["hasFeature", 1]]},
          guards: ["Repair all 32/32 single-bit flips in FBK1 hex packets and reject out-of-keyway integer codes outside 327680..344063."]
        },
        uiSpec: {"socketKind": "telemetry_seal", "patchPrefix": "FBK1", "controls": [{"key": "v0", "label": "Section 1 Vote", "bits": 2, "min": 0, "max": 2, "def": 0, "options": ["0: Neutral", "1: Keep (+1)", "2: Tweak (-1)"]}, {"key": "v1", "label": "Section 2 Vote", "bits": 2, "min": 0, "max": 2, "def": 0, "options": ["0: Neutral", "1: Keep (+1)", "2: Tweak (-1)"]}, {"key": "v2", "label": "Section 3 Vote", "bits": 2, "min": 0, "max": 2, "def": 0, "options": ["0: Neutral", "1: Keep (+1)", "2: Tweak (-1)"]}, {"key": "hasNotes", "label": "Has Notes Flag", "bits": 1, "min": 0, "max": 1, "def": 0}, {"key": "hasFeature", "label": "Has Feature Req", "bits": 1, "min": 0, "max": 1, "def": 0}]},
        datum: function () { return {"votes": [0, 0, 0, 0, 0, 0], "hasNotes": false, "hasFeature": false}; },
        create: function (ports) {
          var FBK1_BASE = 327680;
          var FBK1_SPAN = 16384;
          var FBK1_LIMIT = 344064;
          var FBK1_ALLOWED_KEYS = {"code": 1, "votes": 1, "v0": 1, "v1": 1, "v2": 1, "v3": 1, "v4": 1, "v5": 1, "hasNotes": 1, "hasFeature": 1, "healedBit": 1};
          function crc16ChiralFbk2(b0, b1) {
            /* @dqf:L71 [= MESH] */
            var crc = 65535;
            var pair = [(b0 & 255), (b1 & 255)];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((pair[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc ^ 32897) & 65535);
          }
          function byteHex2Fbk(v) {
            /* @dqf:L89 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function encodeFbk14(specIn) {
            /* @dqf:L96 [= MESH] */
            if (((typeof (specIn)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(specIn, "FBK1.encode");
              if (((cNum < FBK1_BASE) || (cNum >= FBK1_LIMIT))) {
                throw new RangeError((("dqf.feedback_seal: out-of-keyway FBK1 code " + specIn) + " (expected 327680..344063)"));
              }
              return cNum;
            }
            if (((specIn === undefined) || (specIn === null))) {
              return FBK1_BASE;
            }
            if ((((typeof (specIn)) !== "object") || Array.isArray(specIn))) {
              throw new TypeError("dqf.feedback_seal: expected FBK1 spec object or integer code (CLASS-39)");
            }
            var ks = Object.keys(specIn);
            for (var ki = 0; ki < ks.length; ki++) {
              var kn = ks[ki];
              if ((!Object.prototype.hasOwnProperty.call(FBK1_ALLOWED_KEYS, kn))) {
                throw new TypeError((("dqf.feedback_seal: unknown FBK1 spec field '" + kn) + "' (CLASS-39)"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(specIn, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(specIn.code, "FBK1.encode.code");
              if (((cOnly < FBK1_BASE) || (cOnly >= FBK1_LIMIT))) {
                throw new RangeError(("dqf.feedback_seal: out-of-keyway FBK1 code " + cOnly));
              }
              return cOnly;
            }
            var word14 = 0;
            var hasVotesArr = (Object.prototype.hasOwnProperty.call(specIn, "votes") && (specIn.votes !== undefined));
            if (hasVotesArr) {
              if ((!Array.isArray(specIn.votes))) {
                throw new TypeError("dqf.feedback_seal: votes must be an integer array");
              }
              if ((specIn.votes.length > 6)) {
                throw new RangeError("dqf.feedback_seal: votes array length exceeds 6");
              }
              for (var i = 0; i < specIn.votes.length; i++) {
                var v = assertSafeNonNegZeroInt(specIn.votes[i], "FBK1.votes");
                if (((v < (-1)) || (v > 1))) {
                  throw new RangeError((("dqf.feedback_seal: vote entry " + v) + " outside [-1..1]"));
                }
                var c2 = ((v > 0) ? 1 : ((v < 0) ? 2 : 0));
                word14 = (word14 | (((c2) | 0) << ((i * 2))));
              }
            } else {
              for (var j = 0; j < 6; j++) {
                var vk = ("v" + j);
                if ((Object.prototype.hasOwnProperty.call(specIn, vk) && (specIn[vk] !== undefined))) {
                  var vc = assertSafeNonNegZeroInt(specIn[vk], ("FBK1." + vk));
                  if (((vc < 0) || (vc > 2))) {
                    throw new RangeError((((("dqf.feedback_seal: " + vk) + "=") + vc) + " outside [0..2]"));
                  }
                  word14 = (word14 | (((vc) | 0) << ((j * 2))));
                }
              }
            }
            if ((Object.prototype.hasOwnProperty.call(specIn, "hasNotes") && (specIn.hasNotes !== undefined))) {
              if (((typeof (specIn.hasNotes)) === "number")) {
                var hn = assertSafeNonNegZeroInt(specIn.hasNotes, "FBK1.hasNotes");
                if (((hn < 0) || (hn > 1))) {
                  throw new RangeError("dqf.feedback_seal: hasNotes must be 0 or 1");
                }
                if ((hn === 1)) {
                  word14 = (word14 | 4096);
                }
              } else if (((typeof (specIn.hasNotes)) === "boolean")) {
                if (specIn.hasNotes) {
                  word14 = (word14 | 4096);
                }
              } else {
                throw new TypeError("dqf.feedback_seal: hasNotes must be boolean or 0|1");
              }
            }
            if ((Object.prototype.hasOwnProperty.call(specIn, "hasFeature") && (specIn.hasFeature !== undefined))) {
              if (((typeof (specIn.hasFeature)) === "number")) {
                var hf = assertSafeNonNegZeroInt(specIn.hasFeature, "FBK1.hasFeature");
                if (((hf < 0) || (hf > 1))) {
                  throw new RangeError("dqf.feedback_seal: hasFeature must be 0 or 1");
                }
                if ((hf === 1)) {
                  word14 = (word14 | 8192);
                }
              } else if (((typeof (specIn.hasFeature)) === "boolean")) {
                if (specIn.hasFeature) {
                  word14 = (word14 | 8192);
                }
              } else {
                throw new TypeError("dqf.feedback_seal: hasFeature must be boolean or 0|1");
              }
            }
            return (FBK1_BASE + (word14 & 16383));
          }
          function decodeFbk14(codeIn) {
            /* @dqf:L196 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "FBK1.decode");
            if (((w < FBK1_BASE) || (w >= FBK1_LIMIT))) {
              throw new RangeError((("dqf.feedback_seal: out-of-keyway FBK1 code " + codeIn) + " (expected 327680..344063)"));
            }
            var word14 = ((w - FBK1_BASE) & 16383);
            var votes = [];
            var c2s = [];
            for (var s = 0; s < 6; s++) {
              var c2 = ((((word14) >>> 0) >>> ((s * 2))) & 3);
              var normC2 = ((c2 === 3) ? 0 : c2);
              c2s.push(normC2);
              votes.push(((normC2 === 1) ? 1 : ((normC2 === 2) ? (-1) : 0)));
            }
            return { "code": w, "votes": votes, "v0": c2s[0], "v1": c2s[1], "v2": c2s[2], "v3": c2s[3], "v4": c2s[4], "v5": c2s[5], "hasNotes": Boolean((word14 & 4096)), "hasFeature": Boolean((word14 & 8192)), "healedBit": (-1) };
          }
          function packFbkPatchHex(codeOrSpec) {
            /* @dqf:L227 [= MESH] */
            var code = (((typeof (codeOrSpec)) === "number") ? encodeFbk14(codeOrSpec) : encodeFbk14((codeOrSpec || {})));
            decodeFbk14(code);
            var word16 = ((code - FBK1_BASE) & 16383);
            var p0 = ((((word16) >>> 0) >>> (8)) & 255);
            var p1 = (word16 & 255);
            var tag = crc16ChiralFbk2(p0, p1);
            return (((("FBK1" + byteHex2Fbk(p0)) + byteHex2Fbk(p1)) + byteHex2Fbk(((((tag) >>> 0) >>> (8)) & 255))) + byteHex2Fbk((tag & 255)));
          }
          function encodeFeedbackSeal(spec) {
            /* @dqf:L239 [= MESH] */
            return packFbkPatchHex(spec);
          }
          function checkFbkBuf(b) {
            /* @dqf:L245 [= MESH] */
            var wChk = (((((b[0]) | 0) << (8)) | b[1]) & 65535);
            if ((wChk >= 16384)) {
              return false;
            }
            var wantTag = (((((b[2]) | 0) << (8)) | b[3]) & 65535);
            if ((crc16ChiralFbk2(b[0], b[1]) !== wantTag)) {
              return false;
            }
            for (var s = 0; s < 6; s++) {
              if ((((((wChk) >>> 0) >>> ((s * 2))) & 3) === 3)) {
                return false;
              }
            }
            return true;
          }
          function unpackAndHealFbkPatchHex(codeStr) {
            /* @dqf:L264 [= MESH] */
            if (((typeof (codeStr)) !== "string")) {
              throw new TypeError("dqf.feedback_seal: expected FBK1 patch string (CLASS-39)");
            }
            var rawUp = codeStr.trim().toUpperCase();
            if ((rawUp.slice(0, 2) === "0X")) {
              rawUp = rawUp.slice(2);
            }
            if ((rawUp.slice(0, 4) !== "FBK1")) {
              throw new RangeError("dqf.feedback_seal: expected FBK1 prefix");
            }
            var rest = rawUp.slice(4);
            var hexDigits = "";
            for (var ci = 0; ci < rest.length; ci++) {
              var cc = rest.charCodeAt(ci);
              var isHex = (((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)));
              if (isHex) {
                hexDigits = (hexDigits + rest.charAt(ci));
              } else if ((((cc !== 45) && (cc !== 32)) && (cc !== 95))) {
                throw new RangeError("dqf.feedback_seal: invalid hex character in FBK1 wire");
              }
            }
            if ((hexDigits.length !== 8)) {
              throw new RangeError("dqf.feedback_seal: expected 8 hex digits after FBK1");
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(hexDigits.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!checkFbkBuf(buf))) {
              for (var bit = 0; bit < 32; bit++) {
                var bIdx = (((bit) >>> 0) >>> (3));
                var mask = (((1) | 0) << ((7 - (bit & 7))));
                buf[bIdx] = (buf[bIdx] ^ mask);
                if (checkFbkBuf(buf)) {
                  healedBit = bit;
                  break;
                }
                buf[bIdx] = (buf[bIdx] ^ mask);
              }
              if ((healedBit < 0)) {
                throw new RangeError("dqf.feedback_seal: unrecoverable >1-bit Chiral16 fault");
              }
            }
            var word14 = (((((buf[0]) | 0) << (8)) | buf[1]) & 16383);
            var code = (FBK1_BASE + word14);
            var dec = decodeFbk14(code);
            dec.healedBit = healedBit;
            var hex = packFbkPatchHex(code);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "healedBit": healedBit, "flippedBit": healedBit, "code": code, "spec": dec, "decoded": dec, "hex": hex };
          }
          function decodeFeedbackSeal(codeOrStr) {
            /* @dqf:L329 [= MESH] */
            if (((typeof (codeOrStr)) === "string")) {
              return unpackAndHealFbkPatchHex(codeOrStr).spec;
            }
            return decodeFbk14(codeOrStr);
          }
          function verifyCompiledBrick() {
            var sample = { "votes": [1, 0, (-1), 1, (-1), 0], "hasNotes": true, "hasFeature": true };
            var code0 = encodeFbk14(sample);
            var dec0 = decodeFbk14(code0);
            if (!(((dec0.code === code0) && (encodeFbk14(dec0) === code0)))) return false;
            var hex = encodeFeedbackSeal(sample);
            var raw = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              raw[i] = (parseInt(hex.slice((4 + (i * 2)), (6 + (i * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var s = (((("FBK1" + byteHex2Fbk(mut[0])) + byteHex2Fbk(mut[1])) + byteHex2Fbk(mut[2])) + byteHex2Fbk(mut[3]));
              var dec = decodeFeedbackSeal(s);
              if (!((((((dec.healedBit === bit) && (dec.votes[0] === 1)) && (dec.votes[2] === (-1))) && dec.hasNotes) && dec.hasFeature))) return false;
            }
            var badRange = false;
            try {
              encodeFbk14(344064);
            } catch (e1) {
              badRange = (e1 instanceof RangeError);
            }
            if (!(badRange)) return false;
            var badNegZ = false;
            try {
              decodeFbk14((-1 * 0));
            } catch (e2) {
              badNegZ = (e2 instanceof RangeError);
            }
            if (!(badNegZ)) return false;
            var badNaN = false;
            try {
              encodeFbk14(NaN);
            } catch (e3) {
              badNaN = (e3 instanceof RangeError);
            }
            if (!(badNaN)) return false;
            var badKey = false;
            try {
              encodeFbk14({ "foreignKey": 1 });
            } catch (e4) {
              badKey = (e4 instanceof TypeError);
            }
            if (!(badKey)) return false;
            var badPrefix = false;
            try {
              unpackAndHealFbkPatchHex("ZZ900000000");
            } catch (e5) {
              badPrefix = (e5 instanceof RangeError);
            }
            if (!(badPrefix)) return false;
            return true;
          }
          var _opsObj = {
            FBK1_BASE: FBK1_BASE,
            FBK1_SPAN: FBK1_SPAN,
            FBK1_LIMIT: FBK1_LIMIT,
            encodeFbk14: encodeFbk14,
            decodeFbk14: decodeFbk14,
            packPatchHex: packFbkPatchHex,
            encodeFeedbackSeal: encodeFeedbackSeal,
            unpackAndHealPatchHex: unpackAndHealFbkPatchHex,
            decodeFeedbackSeal: decodeFeedbackSeal
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeFbk14,
            decode: decodeFeedbackSeal,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_feedback_seal);
    })();

    return DQF;
  }

  install_feedback_seal._dqfInstallId = "install_feedback_seal";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_feedback_seal);
  }
  if (root && root.DQF) {
    root.DQF.install_feedback_seal = install_feedback_seal;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_feedback_seal: install_feedback_seal };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
