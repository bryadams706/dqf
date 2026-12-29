/* @dqf-generated-from src/dqf/lz62_bundle.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/lz62_bundle.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/lz62_bundle.cart.dqf
 * Bricks (2): wire.lz62, wire.lz62_bundle
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_lz62_bundle(DQF) {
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
        id: "wire.lz62",
        kind: "codec",
        requires: [],
        legacyAlias: "lz62",
        pins: { in: "utf8_wire", out: "utf8_wire" },
        doc: {
          summary: "Deterministic 62-slot dictionary string compressor (DQF-LZ62).",
          in: "UTF-8 string payload",
          out: "1-char compression flag + LZ62 dictionary-packed body string",
          rosettaRef: ["KERNEL", "L02"],
          guards: ["Escape literal '~' as '~~' before 62-slot token substitution so unpack is 100% lossless on arbitrary UTF-8."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var LZ62_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
          function isLzWordCode(code, allowSlash) {
            /* @dqf:L33 [= MESH] */
            if (((((code >= 65) && (code <= 90)) || ((code >= 97) && (code <= 122))) || ((code >= 48) && (code <= 57)))) {
              return true;
            }
            if (((code === 95) || (code === 45))) {
              return true;
            }
            if ((allowSlash && (code === 47))) {
              return true;
            }
            return false;
          }
          function sortLzCands(cands, tieLex) {
            /* @dqf:L48 [= MESH] */
            for (var i = 1; i < cands.length; i++) {
              var cur = cands[i];
              var j = (i - 1);
              var _wbCap_1 = 65536, _wbCnt_1 = 0;
              while (((j >= 0) && ((cands[j].gain < cur.gain) || ((tieLex && (cands[j].gain === cur.gain)) && (cands[j].word > cur.word))))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("wire.lz62: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                cands[(j + 1)] = cands[j];
                j = (j - 1);
              }
              cands[(j + 1)] = cur;
            }
            return cands;
          }
          function pack(rawStr) {
            /* @dqf:L66 [= MESH] */
            var src = String((rawStr || ""));
            if ((src.length < 24)) {
              return { "compressed": false, "dict": [], "body": src, "savedBytes": 0 };
            }
            var esc = src.split("~").join("~~");
            var counts = Object.create(null);
            var wordTokens = [];
            var pos = 0;
            var _wbCap_2 = 2097152, _wbCnt_2 = 0;
            while ((pos < esc.length)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("wire.lz62: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              if ((!isLzWordCode(esc.charCodeAt(pos), false))) {
                pos = (pos + 1);
                continue;
              }
              var runEnd = (pos + 1);
              var _wbCap_3 = 32, _wbCnt_3 = 0;
              while ((((runEnd < esc.length) && ((runEnd - pos) < 20)) && isLzWordCode(esc.charCodeAt(runEnd), false))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("wire.lz62: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                runEnd = (runEnd + 1);
              }
              if (((runEnd - pos) >= 3)) {
                var w = esc.slice(pos, runEnd);
                if ((w.length >= 4)) {
                  counts[w] = ((counts[w] || 0) + 1);
                }
                wordTokens.push({ "w": w, "start": pos, "end": runEnd });
              }
              pos = runEnd;
            }
            for (var bi = 0; bi < (wordTokens.length - 1); bi++) {
              var tA = wordTokens[bi];
              var tB = wordTokens[(bi + 1)];
              if (((tB.start === (tA.end + 1)) && (esc.charAt(tA.end) === " "))) {
                var bg = ((tA.w + " ") + tB.w);
                if (((bg.length >= 8) && (bg.length <= 28))) {
                  counts[bg] = ((counts[bg] || 0) + 1);
                }
              }
            }
            var cands = [];
            var keys = Object.keys(counts);
            for (var i = 0; i < keys.length; i++) {
              var kw = keys[i];
              var fq = counts[kw];
              if ((fq < 2)) {
                continue;
              }
              var gain = (((kw.length - 2) * fq) - (kw.length + 2));
              if ((gain > 2)) {
                cands.push({ "word": kw, "gain": gain });
              }
            }
            if ((!cands.length)) {
              return { "compressed": false, "dict": [], "body": src, "savedBytes": 0 };
            }
            sortLzCands(cands, false);
            var dict = [];
            var body = esc;
            for (var c = 0; c < cands.length; c++) {
              if ((dict.length >= 62)) {
                break;
              }
              var target = cands[c].word;
              var parts = body.split(target);
              var hits = (parts.length - 1);
              var realGain = (((target.length - 2) * hits) - (target.length + 1));
              if ((realGain > 1)) {
                var slotChar = LZ62_CHARS.charAt(dict.length);
                dict.push(target);
                body = parts.join(("~" + slotChar));
              }
            }
            if ((!dict.length)) {
              return { "compressed": false, "dict": [], "body": src, "savedBytes": 0 };
            }
            var packed = ((dict.join(String.fromCharCode(31)) + String.fromCharCode(30)) + body);
            var rawBytes = utf8EncodeV3(src).length;
            var packedBytes = utf8EncodeV3(packed).length;
            if ((packedBytes >= rawBytes)) {
              return { "compressed": false, "dict": [], "body": src, "savedBytes": 0 };
            }
            return { "compressed": true, "dict": dict, "body": packed, "savedBytes": (rawBytes - packedBytes) };
          }
          function packV2(rawStr) {
            /* @dqf:L151 [= MESH] */
            var src = String((rawStr || ""));
            if ((src.length < 24)) {
              return { "compressed": false, "dict": [], "body": src, "savedBytes": 0 };
            }
            var esc = src.split("~").join("~~");
            var counts = Object.create(null);
            var wordTokens = [];
            var pos = 0;
            var _wbCap_4 = 2097152, _wbCnt_4 = 0;
            while ((pos < esc.length)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("wire.lz62: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              if ((!isLzWordCode(esc.charCodeAt(pos), true))) {
                pos = (pos + 1);
                continue;
              }
              var runEnd = (pos + 1);
              var _wbCap_5 = 32, _wbCnt_5 = 0;
              while ((((runEnd < esc.length) && ((runEnd - pos) < 24)) && isLzWordCode(esc.charCodeAt(runEnd), true))) {
                if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("wire.lz62: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                runEnd = (runEnd + 1);
              }
              if (((runEnd - pos) >= 3)) {
                var w = esc.slice(pos, runEnd);
                if ((w.length >= 4)) {
                  counts[w] = ((counts[w] || 0) + 1);
                }
                wordTokens.push({ "w": w, "start": pos, "end": runEnd });
              }
              pos = runEnd;
            }
            for (var bi = 0; bi < (wordTokens.length - 1); bi++) {
              var tA = wordTokens[bi];
              var tB = wordTokens[(bi + 1)];
              var sep1 = esc.slice(tA.end, tB.start);
              if ((((((sep1.length >= 1) && (sep1.length <= 3)) && (sep1.indexOf("\r") < 0)) && (sep1.indexOf("\n") < 0)) && (sep1.indexOf("~") < 0))) {
                var bg = ((tA.w + sep1) + tB.w);
                if (((bg.length >= 7) && (bg.length <= 32))) {
                  counts[bg] = ((counts[bg] || 0) + 1);
                }
                if (((bi + 2) < wordTokens.length)) {
                  var tC = wordTokens[(bi + 2)];
                  var sep2 = esc.slice(tB.end, tC.start);
                  if ((((((sep2.length >= 1) && (sep2.length <= 3)) && (sep2.indexOf("\r") < 0)) && (sep2.indexOf("\n") < 0)) && (sep2.indexOf("~") < 0))) {
                    var tg = ((bg + sep2) + tC.w);
                    if (((tg.length >= 11) && (tg.length <= 36))) {
                      counts[tg] = ((counts[tg] || 0) + 1);
                    }
                  }
                }
              }
            }
            var cands = [];
            var keys = Object.keys(counts);
            for (var i = 0; i < keys.length; i++) {
              var kw = keys[i];
              var fq = counts[kw];
              if ((fq < 2)) {
                continue;
              }
              var gain = (((kw.length - 2) * fq) - (kw.length + 3));
              if ((gain > 2)) {
                cands.push({ "word": kw, "gain": gain });
              }
            }
            if ((!cands.length)) {
              return { "compressed": false, "dict": [], "body": src, "savedBytes": 0 };
            }
            sortLzCands(cands, true);
            var dict = [];
            var body = esc;
            var pool = cands.slice(0, 240);
            var _wbCap_6 = 128, _wbCnt_6 = 0;
            while (((dict.length < 62) && (pool.length > 0))) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("wire.lz62: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              var bestIdx = (-1);
              var bestGain = 1;
              var scanLim = Math.min(pool.length, 48);
              for (var p = 0; p < scanLim; p++) {
                var candW = pool[p].word;
                if (((candW.indexOf("~") >= 0) && (candW.indexOf("~~") < 0))) {
                  continue;
                }
                var hits = (body.split(candW).length - 1);
                var rg = (((candW.length - 2) * hits) - (candW.length + 2));
                if ((rg > bestGain)) {
                  bestGain = rg;
                  bestIdx = p;
                }
              }
              if ((bestIdx < 0)) {
                break;
              }
              var chosen = pool.splice(bestIdx, 1)[0].word;
              var slotChar = LZ62_CHARS.charAt(dict.length);
              dict.push(chosen);
              body = body.split(chosen).join(("~" + slotChar));
            }
            if ((!dict.length)) {
              return { "compressed": false, "dict": [], "body": src, "savedBytes": 0 };
            }
            var packed = ((dict.join(String.fromCharCode(31)) + String.fromCharCode(30)) + body);
            var rawBytes = utf8EncodeV3(src).length;
            var packedBytes = utf8EncodeV3(packed).length;
            if ((packedBytes >= rawBytes)) {
              return { "compressed": false, "dict": [], "body": src, "savedBytes": 0 };
            }
            return { "compressed": true, "dict": dict, "body": packed, "savedBytes": (rawBytes - packedBytes) };
          }
          function expandWithDict(body, dict) {
            /* @dqf:L258 [= MESH] */
            var out = "";
            var i = 0;
            var _wbCap_7 = 2097152, _wbCnt_7 = 0;
            while ((i < body.length)) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("wire.lz62: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              var ch = body.charAt(i);
              if (((ch === "~") && ((i + 1) < body.length))) {
                var nxt = body.charAt((i + 1));
                if ((nxt === "~")) {
                  out = (out + "~");
                  i = (i + 2);
                  continue;
                }
                var slot = LZ62_CHARS.indexOf(nxt);
                if (((slot >= 0) && (slot < dict.length))) {
                  out = (out + dict[slot]);
                  i = (i + 2);
                  continue;
                }
              }
              out = (out + ch);
              i = (i + 1);
            }
            return out;
          }
          function unpack(packedStr, isCompressed) {
            /* @dqf:L285 [= MESH] */
            if ((!isCompressed)) {
              return packedStr;
            }
            var sepCh = String.fromCharCode(30);
            var sepIdx = packedStr.indexOf(sepCh);
            if ((sepIdx < 0)) {
              throw new Error("Malformed DQF-LZ62 header.");
            }
            var dictPart = packedStr.slice(0, sepIdx);
            var body = packedStr.slice((sepIdx + 1));
            var dict = (dictPart ? dictPart.split(String.fromCharCode(31)) : []);
            return expandWithDict(body, dict);
          }
          function encode(text) {
            /* @dqf:L302 [% LEVER] */
            var r = pack(text);
            return ((r.compressed ? "1" : "0") + r.body);
          }
          function decode(wireStr) {
            /* @dqf:L309 [% LEVER] */
            var s = String((wireStr || ""));
            return unpack(s.slice(1), (s.charAt(0) === "1"));
          }
          function verifyCompiledBrick() {
            var msg = "Validate incoming payloads at the gateway; if incoming payloads exceed the gateway limit, shed incoming payloads ~100%.";
            var p = pack(msg);
            if (!((p.compressed && (unpack(p.body, true) === msg)))) return false;
            if (!((decode(encode(msg)) === msg))) return false;
            return true;
          }
          var _opsObj = {
            pack: pack,
            packV2: packV2,
            expandWithDict: expandWithDict,
            unpack: unpack,
            encode: encode,
            decode: decode
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encode,
            decode: decode,
            pack: pack,
            packV2: packV2,
            expandWithDict: expandWithDict,
            unpack: unpack,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_lz62_bundle);
      if (!Object.prototype.hasOwnProperty.call(DQF, "wire") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("wire", {});
      if (DQF["wire"]) DQF["wire"]["lz62"] = _registeredBrick;
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "wire.lz62_bundle",
        kind: "codec",
        requires: ["wire.lz62"],
        legacyAlias: "bundle",
        pins: { in: "json_tree", out: "lz62_bundle" },
        doc: {
          summary: "Chiral16-sealed JSON dictionary bundle codec (CRC16 ^ Fermat-65537 integrity tag).",
          in: "JSON-serializable object tree",
          out: "{ _dqfBundle: 'LZ62v1', tag16, dict, data } sealed bundle",
          rosettaRef: ["KERNEL", "S23", "S33"],
          guards: ["Repack tag16 via build_standalone.py or bundle.pack whenever static app data changes so boot Chiral16 check passes."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var lz62Port = ports["wire.lz62"];
          var LZ62_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
          function crc16CcittBytes(bytes, startIdx) {
            /* @dqf:L351 [= MESH] */
            var crc = 32897;
            var sIdx = (startIdx || 0);
            for (var i = sIdx; i < bytes.length; i++) {
              crc = (crc ^ ((((bytes[i] & 255)) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc) >>> 0);
          }
          function computeBundleChiral16Bytes(u8) {
            /* @dqf:L369 [= MESH] */
            var crc = crc16CcittBytes(u8, 0);
            var r65537 = 0;
            var r257 = 0;
            for (var i = 0; i < u8.length; i++) {
              var b = (u8[i] & 255);
              r65537 = (((r65537 * 131) + b) % 65537);
              r257 = (((r257 * 131) + b) % 257);
            }
            var fk = (((r65537 & 65535) ^ ((((r257 & 255)) | 0) << (8))) & 65535);
            return ((((crc ^ fk) & 65535)) >>> 0);
          }
          function computeTag16(rawText) {
            /* @dqf:L384 [= MESH] */
            return computeBundleChiral16Bytes(utf8EncodeV3(String((rawText || ""))));
          }
          function collectTreeStrings(node, outArr) {
            /* @dqf:L390 [= MESH] */
            if (((typeof (node)) === "string")) {
              outArr.push(node);
              return;
            }
            if (Array.isArray(node)) {
              for (var i = 0; i < node.length; i++) {
                collectTreeStrings(node[i], outArr);
              }
              return;
            }
            if ((node && ((typeof (node)) === "object"))) {
              var ks = Object.keys(node);
              for (var k = 0; k < ks.length; k++) {
                collectTreeStrings(node[ks[k]], outArr);
              }
            }
          }
          function compressTreeStrings(node, dictOut) {
            /* @dqf:L411 [= MESH] */
            if (((typeof (node)) === "string")) {
              var cur = node.split("~").join("~~");
              for (var di = 0; di < dictOut.length; di++) {
                cur = cur.split(dictOut[di]).join(("~" + LZ62_CHARS.charAt(di)));
              }
              return cur;
            }
            if (Array.isArray(node)) {
              var arr = new Array(node.length);
              for (var i = 0; i < node.length; i++) {
                arr[i] = compressTreeStrings(node[i], dictOut);
              }
              return arr;
            }
            if ((node && ((typeof (node)) === "object"))) {
              var obj = {};
              var ks = Object.keys(node);
              for (var k = 0; k < ks.length; k++) {
                obj[ks[k]] = compressTreeStrings(node[ks[k]], dictOut);
              }
              return obj;
            }
            return node;
          }
          function expandTreeStrings(node, dict, lzOps) {
            /* @dqf:L439 [= MESH] */
            if (((typeof (node)) === "string")) {
              return lzOps.expandWithDict(node, dict);
            }
            if (Array.isArray(node)) {
              var arr = new Array(node.length);
              for (var i = 0; i < node.length; i++) {
                arr[i] = expandTreeStrings(node[i], dict, lzOps);
              }
              return arr;
            }
            if ((node && ((typeof (node)) === "object"))) {
              var obj = {};
              var ks = Object.keys(node);
              for (var k = 0; k < ks.length; k++) {
                obj[ks[k]] = expandTreeStrings(node[ks[k]], dict, lzOps);
              }
              return obj;
            }
            return node;
          }
          function pack(valueObj) {
            /* @dqf:L463 [% LEVER] */
            var lzOps = lz62Port.ops;
            var rawJson = JSON.stringify(valueObj);
            var rawU8 = utf8EncodeV3(rawJson);
            var tag16 = computeBundleChiral16Bytes(rawU8);
            var leaves = [];
            collectTreeStrings(valueObj, leaves);
            var lz = lzOps.pack(leaves.join("\n"));
            var dictOut = [];
            if (lz.compressed) {
              var sep = lz.body.indexOf(String.fromCharCode(30));
              dictOut = (((sep >= 0) && lz.body.slice(0, sep)) ? lz.body.slice(0, sep).split(String.fromCharCode(31)) : []);
            }
            var packedTree = ((dictOut.length > 0) ? compressTreeStrings(valueObj, dictOut) : valueObj);
            var bundle = { "v": 1, "tag16": tag16, "rawB": rawU8.length, "d": dictOut, "t": packedTree };
            var packB = utf8EncodeV3(JSON.stringify(bundle)).length;
            if (((packB >= rawU8.length) && (dictOut.length > 0))) {
              bundle.d = [];
              bundle.t = valueObj;
              packB = utf8EncodeV3(JSON.stringify(bundle)).length;
            }
            bundle.packB = packB;
            bundle.savedBps = ((rawU8.length > packB) ? truncDivV3((((rawU8.length - packB) * 10000) + cleanZero(Math.trunc((rawU8.length) / 2))), rawU8.length) : 0);
            return bundle;
          }
          function collectObjectKeys(node, counts) {
            /* @dqf:L493 [= MESH] */
            if (Array.isArray(node)) {
              for (var i = 0; i < node.length; i++) {
                collectObjectKeys(node[i], counts);
              }
              return;
            }
            if ((node && ((typeof (node)) === "object"))) {
              var ks = Object.keys(node);
              for (var k = 0; k < ks.length; k++) {
                var key = ks[k];
                if ((key.length >= 3)) {
                  counts[key] = ((counts[key] || 0) + 1);
                }
                collectObjectKeys(node[key], counts);
              }
            }
          }
          function internTreeKeys(node, keyMap) {
            /* @dqf:L514 [= MESH] */
            if (Array.isArray(node)) {
              var arr = new Array(node.length);
              for (var i = 0; i < node.length; i++) {
                arr[i] = internTreeKeys(node[i], keyMap);
              }
              return arr;
            }
            if ((node && ((typeof (node)) === "object"))) {
              var out = {};
              var ks = Object.keys(node);
              for (var k = 0; k < ks.length; k++) {
                var origK = ks[k];
                var mappedK = ((keyMap[origK] !== undefined) ? ("$" + LZ62_CHARS.charAt(keyMap[origK])) : ((origK.charAt(0) === "$") ? ("$" + origK) : origK));
                out[mappedK] = internTreeKeys(node[origK], keyMap);
              }
              return out;
            }
            return node;
          }
          function restoreTreeKeys(node, keyTable) {
            /* @dqf:L539 [= MESH] */
            if (Array.isArray(node)) {
              var arr = new Array(node.length);
              for (var i = 0; i < node.length; i++) {
                arr[i] = restoreTreeKeys(node[i], keyTable);
              }
              return arr;
            }
            if ((node && ((typeof (node)) === "object"))) {
              var out = {};
              var ks = Object.keys(node);
              for (var k = 0; k < ks.length; k++) {
                var mk = ks[k];
                var origK = mk;
                if ((mk.charAt(0) === "$")) {
                  if ((mk.charAt(1) === "$")) {
                    origK = mk.slice(1);
                  } else if ((mk.length === 2)) {
                    var idx = LZ62_CHARS.indexOf(mk.charAt(1));
                    if (((idx >= 0) && (idx < keyTable.length))) {
                      origK = keyTable[idx];
                    }
                  }
                }
                out[origK] = restoreTreeKeys(node[mk], keyTable);
              }
              return out;
            }
            return node;
          }
          function packV2(valueObj) {
            /* @dqf:L572 [= MESH] */
            var lzOps = lz62Port.ops;
            var rawJson = JSON.stringify(valueObj);
            var rawU8 = utf8EncodeV3(rawJson);
            var tag16 = computeBundleChiral16Bytes(rawU8);
            var keyCounts = Object.create(null);
            collectObjectKeys(valueObj, keyCounts);
            var keyCands = [];
            var kNames = Object.keys(keyCounts);
            for (var ki = 0; ki < kNames.length; ki++) {
              var kn = kNames[ki];
              var kf = keyCounts[kn];
              var kg = (((kn.length - 2) * kf) - (kn.length + 4));
              if (((kf >= 2) && (kg > 2))) {
                keyCands.push({ "key": kn, "gain": kg });
              }
            }
            for (var si = 1; si < keyCands.length; si++) {
              var curKc = keyCands[si];
              var sj = (si - 1);
              var _wbCap_1 = 65536, _wbCnt_1 = 0;
              while (((sj >= 0) && ((keyCands[sj].gain < curKc.gain) || ((keyCands[sj].gain === curKc.gain) && (keyCands[sj].key > curKc.key))))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("wire.lz62_bundle: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                keyCands[(sj + 1)] = keyCands[sj];
                sj = (sj - 1);
              }
              keyCands[(sj + 1)] = curKc;
            }
            var keyTable = [];
            var keyMap = Object.create(null);
            for (var kj = 0; kj < keyCands.length; kj++) {
              if ((keyTable.length >= 62)) {
                break;
              }
              keyMap[keyCands[kj].key] = keyTable.length;
              keyTable.push(keyCands[kj].key);
            }
            var leaves = [];
            collectTreeStrings(valueObj, leaves);
            var lz = lzOps.packV2(leaves.join("\n"));
            var dictOut = [];
            if (lz.compressed) {
              var sep = lz.body.indexOf(String.fromCharCode(30));
              dictOut = (((sep >= 0) && lz.body.slice(0, sep)) ? lz.body.slice(0, sep).split(String.fromCharCode(31)) : []);
            }
            var treeStrMapped = ((dictOut.length > 0) ? compressTreeStrings(valueObj, dictOut) : valueObj);
            var packedTree = ((keyTable.length > 0) ? internTreeKeys(treeStrMapped, keyMap) : treeStrMapped);
            var bundle = { "v": 2, "tag16": tag16, "rawB": rawU8.length, "k": keyTable, "d": dictOut, "t": packedTree };
            var packB = utf8EncodeV3(JSON.stringify(bundle)).length;
            if (((packB >= rawU8.length) && ((dictOut.length > 0) || (keyTable.length > 0)))) {
              return pack(valueObj);
            }
            bundle.packB = packB;
            bundle.savedBps = ((rawU8.length > packB) ? truncDivV3((((rawU8.length - packB) * 10000) + cleanZero(Math.trunc((rawU8.length) / 2))), rawU8.length) : 0);
            return bundle;
          }
          function unpack(bundle) {
            /* @dqf:L635 [= MESH] */
            if ((((!bundle) || ((typeof (bundle)) !== "object")) || (bundle.t === undefined))) {
              throw new Error("Invalid DQF-LZ62 bundle descriptor.");
            }
            var lzOps = lz62Port.ops;
            var keyTable = (((bundle.v >= 2) && Array.isArray(bundle.k)) ? bundle.k : []);
            var unkeyedTree = ((keyTable.length > 0) ? restoreTreeKeys(bundle.t, keyTable) : bundle.t);
            var dict = (Array.isArray(bundle.d) ? bundle.d : []);
            var restored = ((dict.length > 0) ? expandTreeStrings(unkeyedTree, dict, lzOps) : unkeyedTree);
            var rawJson = JSON.stringify(restored);
            var rawU8 = utf8EncodeV3(rawJson);
            var expTag = computeBundleChiral16Bytes(rawU8);
            var gotTag = ((bundle.tag16) >>> 0);
            if ((expTag !== gotTag)) {
              throw new Error((((("DQF-LZ62 bundle Chiral16 boot seal mismatch (#" + gotTag.toString(16).toUpperCase().padStart(4, "0")) + " != #") + expTag.toString(16).toUpperCase().padStart(4, "0")) + ")."));
            }
            return { "value": restored, "tagOk": true, "tag16": expTag, "rawBytes": rawU8.length, "packedBytes": (bundle.packB || rawU8.length), "savedBps": (bundle.savedBps || 0) };
          }
          function decodeBundleValue(b) {
            /* @dqf:L667 [% LEVER] */
            return unpack(b).value;
          }
          function verifyCompiledBrick() {
            var sampleObj = { "t1": { "title": "Syracuse L02 Gate", "eq": "Chiral16 == CRC16 ^ Fermat65537", "note": "Syracuse L02 Gate bijective contraction walk" }, "t2": { "title": "NafRho Sparse Shell", "eq": "Chiral16 == CRC16 ^ Fermat65537", "note": "Syracuse L02 Gate non-adjacent shell verify" } };
            var packed = pack(sampleObj);
            var unpacked = unpack(packed);
            var v2Items = [{ "title": "Syracuse L02 Gate", "equation": "Chiral16 == CRC16 ^ Fermat65537", "summary": "Syracuse L02 Gate bijective contraction walk" }, { "title": "NafRho Sparse Shell", "equation": "Chiral16 == CRC16 ^ Fermat65537", "summary": "Syracuse L02 Gate non-adjacent shell verify" }, { "title": "S20 Squeeze Damper", "equation": "Chiral16 == CRC16 ^ Fermat65537", "summary": "Syracuse L02 Gate 24-bit sliding FIR damper" }];
            var packedV2 = packV2(v2Items);
            var unpackedV2 = unpack(packedV2);
            if (!((unpacked.tagOk && (JSON.stringify(unpacked.value) === JSON.stringify(sampleObj))))) return false;
            if (!((((unpackedV2.tagOk && (packedV2.v === 2)) && Array.isArray(packedV2.k)) && (packedV2.k.length >= 2)))) return false;
            if (!(((packedV2.packB < packedV2.rawB) && (JSON.stringify(unpackedV2.value) === JSON.stringify(v2Items))))) return false;
            return true;
          }
          var _opsObj = {
            computeTag16: computeTag16,
            pack: pack,
            packV2: packV2,
            unpack: unpack
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: pack,
            decode: decodeBundleValue,
            computeTag16: computeTag16,
            pack: pack,
            packV2: packV2,
            unpack: unpack,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_lz62_bundle);
      if (!Object.prototype.hasOwnProperty.call(DQF, "wire") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("wire", {});
      if (DQF["wire"]) DQF["wire"]["bundle"] = _registeredBrick;
    })();

    return DQF;
  }

  install_lz62_bundle._dqfInstallId = "install_lz62_bundle";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_lz62_bundle);
  }
  if (root && root.DQF) {
    root.DQF.install_lz62_bundle = install_lz62_bundle;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_lz62_bundle: install_lz62_bundle };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
