/* @dqf-generated-from src/dqf/fermat_ecc48.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/fermat_ecc48.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/fermat_ecc48.cart.dqf
 * Bricks (2): wire.fermat_ecc48, dqf.q64_canvas
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_fermat_ecc48(DQF) {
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
        id: "wire.fermat_ecc48",
        kind: "codec",
        requires: [],
        pins: { in: "ecc48_frame_spec", out: "u8_wire6" },
        doc: {
          summary: "Single-cycle 48-bit {tag16, hdr8, a12, b12} Fermat-65537 syndrome hardware wire codec (48/48 1-bit repair parity with rtl/z2_datapath_ip.v) plus [S45] 64-byte Pohlig-Hellman SEC-DAEC Burst-2 wire healer (48/48 1-bit + 47/47 adjacent 2-bit wire bursts).",
          in: "{ hdr, a, b } signed 12-bit register spec (-2048..2047) or 31-bit unsigned payload [0..2147483647]",
          out: "6-byte (48-bit) Uint8Array hardware frame with 48/48 single-bit XOR recovery or [S45] SEC-DAEC 48/48 1-bit + 47/47 2-bit burst recovery",
          rosettaRef: ["KERNEL", "L04", "S23", "S35", "S45"],
          guards: ["Maintain bit-exact column generator parity (g = (g * 3) % 65537, popcount < 5 ^ 29155) with rtl/z2_datapath_ip.v and z2_reversible_physics.py (CLASS-34).", "Enforce [S45] signed coset polarity (log_3(2)==55296 >= 32768, log_3(4)==45056 >= 32768) and (foldBit, tag16[0]) seam verification so 48/48 1-bit flips and 47/47 adjacent 2-bit wire bursts heal with 0 lookup tables >64B."]
        },
        datum: function () { return {"hdr": 68, "a": 0, "b": 0}; },
        create: function (ports) {
          var ROSETTA_S45_F4 = 65537;
          var ROSETTA_S45_INV3 = 21846;
          var ROSETTA_S45_SQRT2 = 4080;
          var ROSETTA_S45_LOG3_2 = 55296;
          var ROSETTA_S45_LOG3_4 = 45056;
          function rosettaDlog3Mod65537(sIn) {
            var cur = ((sIn % 65537) + 65537) % 65537;
            if (cur === 0) return -1;
            var logAcc = 0;
            var bitWeight = 1;
            var invPow = 21846;
            for (var bit = 0; bit < 16; bit++) {
              var probe = cur;
              for (var s = 0; s < 15 - bit; s++) probe = (probe * probe) % 65537;
              if (probe === 65536) {
                logAcc = logAcc + bitWeight;
                cur = (cur * invPow) % 65537;
              }
              invPow = (invPow * invPow) % 65537;
              bitWeight = bitWeight * 2;
            }
            return cleanZero(logAcc);
          }
          var ECC_STATE = {"init": 0};
          function ensureEccTables48(frameIn) {
            /* @dqf:L33 [= MESH] */
            if ((ECC_STATE.init === 0)) {
              var cols = new Uint16Array(32);
              var synMap = Object.create(null);
              var g = 1;
              for (var i = 0; i < 32; i++) {
                g = ((g * 3) % 65537);
                var col = (((g ^ ((((g * 257)) >>> 0) >>> (8))) ^ (((40235) >>> 0) >>> ((i & 7)))) & 65535);
                var pc = 0;
                for (var k = 0; k < 16; k++) {
                  pc = (pc + ((((col) >>> 0) >>> (k)) & 1));
                }
                if ((pc < 5)) {
                  col = (col ^ 29155);
                }
                cols[i] = col;
              }
              for (var tb = 0; tb < 16; tb++) {
                synMap[(((1) | 0) << ((15 - tb)))] = tb;
              }
              for (var pb = 0; pb < 32; pb++) {
                synMap[cols[(31 - pb)]] = (16 + pb);
              }
              ECC_STATE.cols = cols;
              ECC_STATE.synMap = synMap;
              ECC_STATE.init = 1;
            }
            return ECC_STATE;
          }
          function getEccCols32(frameIn) {
            /* @dqf:L65 [= MESH] */
            return ensureEccTables48().cols;
          }
          function computeFermatTag16(b2, b3, b4, b5) {
            /* @dqf:L71 [= MESH] */
            var cols = ensureEccTables48().cols;
            var w = (((((((((b2 & 255)) | 0) << (24)) | ((((b3 & 255)) | 0) << (16))) | ((((b4 & 255)) | 0) << (8))) | (b5 & 255))) >>> 0);
            var s = 0;
            for (var i = 0; i < 32; i++) {
              if ((((((w) >>> 0) >>> (i)) & 1) === 1)) {
                s = (s ^ cols[i]);
              }
            }
            return (s & 65535);
          }
          function packEcc48(hdrIn, aIn, bIn) {
            /* @dqf:L85 [= MESH] */
            var hdr = (cleanZero(Math.trunc(((hdrIn === undefined) ? 68 : hdrIn))) & 255);
            var a = clampIntV3((aIn || 0), (-2048), 2047);
            var b = clampIntV3((bIn || 0), (-2048), 2047);
            var ua = (a & 4095);
            var ub = (b & 4095);
            var b2 = hdr;
            var b3 = ((((ua) >>> 0) >>> (4)) & 255);
            var b4 = (((((ua & 15)) | 0) << (4)) | ((((ub) >>> 0) >>> (8)) & 15));
            var b5 = (ub & 255);
            var tag = computeFermatTag16(b2, b3, b4, b5);
            return new Uint8Array([((((tag) >>> 0) >>> (8)) & 255), (tag & 255), b2, b3, b4, b5]);
          }
          function unpackPayload48(f6) {
            /* @dqf:L101 [= MESH] */
            if (((!f6) || (f6.length < 6))) {
              throw new RangeError("wire.fermat_ecc48: expected 6-byte frame.");
            }
            var ua = (((((f6[3] & 255)) | 0) << (4)) | ((((f6[4] & 255)) >>> 0) >>> (4)));
            var ub = (((((f6[4] & 15)) | 0) << (8)) | (f6[5] & 255));
            return { "hdr": (f6[2] & 255), "a": cleanZero((((ua & 2048) !== 0) ? (ua - 4096) : ua)), "b": cleanZero((((ub & 2048) !== 0) ? (ub - 4096) : ub)) };
          }
          function healEcc48(raw6) {
            /* @dqf:L116 [= MESH] */
            if (((!raw6) || (raw6.length < 6))) {
              return { "ok": false, "clean": false, "healed": false, "bitIndex": (-1), "healedBit": (-1), "syndrome": 0, "repaired": new Uint8Array(6), "frame": new Uint8Array(6), "decoded": null };
            }
            var st = ensureEccTables48();
            var rxTag = (((((raw6[0] & 255)) | 0) << (8)) | (raw6[1] & 255));
            var calcTag = computeFermatTag16(raw6[2], raw6[3], raw6[4], raw6[5]);
            var syn = ((rxTag ^ calcTag) & 65535);
            if ((syn === 0)) {
              var cleanCopy = new Uint8Array(raw6);
              var decClean = unpackPayload48(cleanCopy);
              return { "ok": true, "clean": true, "healed": false, "bitIndex": (-1), "healedBit": (-1), "syndrome": 0, "repaired": cleanCopy, "frame": cleanCopy, "decoded": decClean, "hdr": decClean.hdr, "a": decClean.a, "b": decClean.b };
            }
            var synMap = st.synMap;
            var bitIdx = ((synMap[syn] !== undefined) ? synMap[syn] : (-1));
            if ((bitIdx < 0)) {
              var badCopy = new Uint8Array(raw6);
              var decRaw = unpackPayload48(badCopy);
              return { "ok": false, "clean": false, "healed": false, "bitIndex": (-1), "healedBit": (-1), "syndrome": syn, "repaired": badCopy, "frame": badCopy, "decoded": null, "hdr": decRaw.hdr, "a": decRaw.a, "b": decRaw.b };
            }
            var out = new Uint8Array(raw6);
            var bPos = (((bitIdx) >>> 0) >>> (3));
            out[bPos] = (out[bPos] ^ (((1) | 0) << ((7 - (bitIdx & 7)))));
            var decHealed = unpackPayload48(out);
            return { "ok": true, "clean": false, "healed": true, "bitIndex": bitIdx, "healedBit": bitIdx, "syndrome": syn, "repaired": out, "frame": out, "decoded": decHealed, "hdr": decHealed.hdr, "a": decHealed.a, "b": decHealed.b };
          }
          function sweepAll48Bits(aIn, bIn, optHdr) {
            /* @dqf:L194 [= MESH] */
            var hdr = ((optHdr === undefined) ? 68 : (cleanZero(Math.trunc(optHdr)) & 255));
            var clean = packEcc48(hdr, aIn, bIn);
            var exp = unpackPayload48(clean);
            var healed = 0;
            for (var bit = 0; bit < 48; bit++) {
              var bad = new Uint8Array(clean);
              var bPos = (((bit) >>> 0) >>> (3));
              bad[bPos] = (bad[bPos] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var res = healEcc48(bad);
              if ((((((res.ok && (!res.clean)) && (res.bitIndex === bit)) && (res.decoded.hdr === exp.hdr)) && (res.decoded.a === exp.a)) && (res.decoded.b === exp.b))) {
                healed = (healed + 1);
              }
            }
            return { "total": 48, "healed": healed, "pass": (healed === 48) };
          }
          function encodeEcc48Spec(specIn) {
            /* @dqf:L213 [% LEVER] */
            var s = (specIn || {});
            var hdr = ((s.hdr === undefined) ? 68 : s.hdr);
            return packEcc48(hdr, (s.a || 0), (s.b || 0));
          }
          function decodeEcc48Bytes(raw6) {
            /* @dqf:L221 [% LEVER] */
            var h = healEcc48(raw6);
            if (((!h.ok) || (!h.decoded))) {
              throw new Error("wire.fermat_ecc48.decode: unrecoverable >1-bit fault.");
            }
            return h.decoded;
          }
          function dlog3Mod65537(sIn) {
            /* @dqf:L231 [= MESH] */
            var v = assertSafeNonNegZeroInt(sIn, "wire.fermat_ecc48.dlog3Mod65537.sIn");
            if (((v <= 0) || (v >= ROSETTA_S45_F4))) {
              throw new RangeError("wire.fermat_ecc48.dlog3Mod65537: residue must be in [1..65536].");
            }
            return rosettaDlog3Mod65537(v);
          }
          function getWireBit48LE(f6, wBit) {
            /* @dqf:L241 [= MESH] */
            return (((((f6[(((wBit) >>> 0) >>> (3))] & 255)) >>> 0) >>> ((wBit & 7))) & 1);
          }
          function flipWireBit48LE(f6, wBit) {
            /* @dqf:L247 [= MESH] */
            var bIdx = (((wBit) >>> 0) >>> (3));
            f6[bIdx] = ((f6[bIdx] ^ (((1) | 0) << ((wBit & 7)))) & 255);
            return f6;
          }
          function unpackSecDaecRaw48(f6) {
            /* @dqf:L255 [= MESH] */
            var wLo = ((((f6[0] & 255) | ((((f6[1] & 255)) | 0) << (8))) | ((((f6[2] & 255)) | 0) << (16))) | ((((f6[3] & 127)) | 0) << (24)));
            var fold = (((((f6[3] & 255)) >>> 0) >>> (7)) & 1);
            var tag = ((f6[4] & 255) | ((((f6[5] & 255)) | 0) << (8)));
            return { "payload31": cleanZero((wLo & 2147483647)), "foldBit": fold, "tag16": tag };
          }
          function packSecDaec48(payload31In) {
            /* @dqf:L264 [= MESH] */
            var p31 = assertSafeNonNegZeroInt(payload31In, "wire.fermat_ecc48.packSecDaec48.payload31");
            if (((p31 < 0) || (p31 > 2147483647))) {
              throw new RangeError("wire.fermat_ecc48.packSecDaec48: payload31 must be in [0..2147483647].");
            }
            var sum = 0;
            var col = 9;
            for (var j = 0; j < 31; j++) {
              if ((((((p31) >>> 0) >>> (j)) & 1) !== 0)) {
                sum = ((sum + col) % ROSETTA_S45_F4);
              }
              col = ((col * 3) % ROSETTA_S45_F4);
            }
            var fold = 0;
            if ((sum === 65536)) {
              fold = 1;
              sum = ((sum + col) % ROSETTA_S45_F4);
            }
            return new Uint8Array([(p31 & 255), ((((p31) >>> 0) >>> (8)) & 255), ((((p31) >>> 0) >>> (16)) & 255), (((((p31) >>> 0) >>> (24)) & 127) | (((fold) | 0) << (7))), (sum & 255), ((((sum) >>> 0) >>> (8)) & 255)]);
          }
          function verifySecDaecAdjacentDiff(raw6, rep6) {
            /* @dqf:L294 [= MESH] */
            var firstBit = (-1);
            var count = 0;
            for (var w = 0; w < 48; w++) {
              if ((getWireBit48LE(raw6, w) !== getWireBit48LE(rep6, w))) {
                if ((firstBit < 0)) {
                  firstBit = w;
                } else if (((w !== (firstBit + 1)) || (count >= 2))) {
                  return { "ok": false, "width": (-1), "pos": (-1) };
                }
                count = (count + 1);
              }
            }
            if (((count === 0) || (count > 2))) {
              return { "ok": false, "width": (-1), "pos": (-1) };
            }
            return { "ok": true, "width": count, "pos": firstBit };
          }
          function healSecDaec48(raw6) {
            /* @dqf:L315 [= MESH] */
            if (((!raw6) || (raw6.length < 6))) {
              throw new RangeError("wire.fermat_ecc48.healSecDaec48: expected 6-byte frame.");
            }
            var rx = unpackSecDaecRaw48(raw6);
            var calc = 0;
            var col = 9;
            for (var j = 0; j < 32; j++) {
              var bj = ((j === 31) ? rx.foldBit : ((((rx.payload31) >>> 0) >>> (j)) & 1));
              if ((bj !== 0)) {
                calc = ((calc + col) % ROSETTA_S45_F4);
              }
              col = ((col * 3) % ROSETTA_S45_F4);
            }
            var synd = ((((calc - rx.tag16) % ROSETTA_S45_F4) + ROSETTA_S45_F4) % ROSETTA_S45_F4);
            if ((synd === 0)) {
              var cleanCopy = new Uint8Array(raw6);
              return { "ok": true, "clean": true, "healed": false, "status": "CLEAN", "width": 0, "pos": (-1), "payload31": rx.payload31, "foldBit": rx.foldBit, "tag16": rx.tag16, "frame": cleanCopy };
            }
            var L = rosettaDlog3Mod65537(synd);
            var neg = ((L >= 32768) ? 1 : 0);
            var lMod = (L % 32768);
            var candWork = new Uint8Array(raw6);
            var candLabel = "";
            if (((lMod % 2048) <= 1)) {
              candLabel = "HEALED_TAG";
            } else if (((lMod === 10721) || (lMod === 14346))) {
              candLabel = "HEALED_SEAM_31_32";
            } else if (((lMod >= 2) && (lMod < 34))) {
              var idx1 = (lMod - 2);
              if ((getWireBit48LE(candWork, idx1) === (1 - neg))) {
                flipWireBit48LE(candWork, idx1);
                candLabel = "HEALED_1BIT";
              }
            } else if (((lMod >= 22530) && (lMod < 22561))) {
              var idxO = (lMod - 22530);
              var b0 = getWireBit48LE(candWork, idxO);
              var b1 = getWireBit48LE(candWork, (idxO + 1));
              if (((((neg === 1) && (b0 === 0)) && (b1 === 1)) || (((neg === 0) && (b0 === 1)) && (b1 === 0)))) {
                flipWireBit48LE(candWork, idxO);
                flipWireBit48LE(candWork, (idxO + 1));
                candLabel = "HEALED_BURST2_OPP";
              }
            } else if (((lMod >= 12290) && (lMod < 12321))) {
              var idxS = (lMod - 12290);
              var s0 = getWireBit48LE(candWork, idxS);
              var s1 = getWireBit48LE(candWork, (idxS + 1));
              if (((((neg === 1) && (s0 === 1)) && (s1 === 1)) || (((neg === 0) && (s0 === 0)) && (s1 === 0)))) {
                flipWireBit48LE(candWork, idxS);
                flipWireBit48LE(candWork, (idxS + 1));
                candLabel = "HEALED_BURST2_SAME";
              }
            }
            if ((candLabel !== "")) {
              var candDec = unpackSecDaecRaw48(candWork);
              var rep = packSecDaec48(candDec.payload31);
              var chk = verifySecDaecAdjacentDiff(raw6, rep);
              if (chk.ok) {
                var repDec = unpackSecDaecRaw48(rep);
                return { "ok": true, "clean": false, "healed": true, "status": candLabel, "width": chk.width, "pos": chk.pos, "payload31": repDec.payload31, "foldBit": repDec.foldBit, "tag16": repDec.tag16, "frame": rep };
              }
            }
            return { "ok": false, "clean": false, "healed": false, "status": "UNCORRECTABLE", "width": (-1), "pos": (-1), "payload31": rx.payload31, "foldBit": rx.foldBit, "tag16": rx.tag16, "frame": new Uint8Array(raw6) };
          }
          function sweepSecDaec48(payload31In) {
            /* @dqf:L415 [= MESH] */
            var clean = packSecDaec48(payload31In);
            var exp = unpackSecDaecRaw48(clean);
            var healed1 = 0;
            for (var b = 0; b < 48; b++) {
              var bad1 = new Uint8Array(clean);
              flipWireBit48LE(bad1, b);
              var h1 = healSecDaec48(bad1);
              if (((((((h1.ok && h1.healed) && (h1.width === 1)) && (h1.pos === b)) && (h1.payload31 === exp.payload31)) && (h1.foldBit === exp.foldBit)) && (h1.tag16 === exp.tag16))) {
                healed1 = (healed1 + 1);
              }
            }
            var healed2 = 0;
            for (var k = 0; k < 47; k++) {
              var bad2 = new Uint8Array(clean);
              flipWireBit48LE(bad2, k);
              flipWireBit48LE(bad2, (k + 1));
              var h2 = healSecDaec48(bad2);
              if (((((((h2.ok && h2.healed) && (h2.width === 2)) && (h2.pos === k)) && (h2.payload31 === exp.payload31)) && (h2.foldBit === exp.foldBit)) && (h2.tag16 === exp.tag16))) {
                healed2 = (healed2 + 1);
              }
            }
            return { "total1Bit": 48, "healed1Bit": healed1, "totalBurst2": 47, "healedBurst2": healed2, "pass": ((healed1 === 48) && (healed2 === 47)) };
          }
          function verifyCompiledBrick() {
            var pairs = [[15, 8], [512, (-256)], [(-2048), 2047], [0, 0]];
            for (var i = 0; i < pairs.length; i++) {
              var sw = sweepAll48Bits(pairs[i][0], pairs[i][1], 68);
              if (!((sw.pass && (sw.healed === 48)))) return false;
            }
            if (!(((dlog3Mod65537(2) === ROSETTA_S45_LOG3_2) && (dlog3Mod65537(4) === ROSETTA_S45_LOG3_4)))) return false;
            if (!((((ROSETTA_S45_SQRT2 * ROSETTA_S45_SQRT2) % ROSETTA_S45_F4) === 2))) return false;
            var secSamples = [0, 1, 2147483647, 1397969749, 561158907];
            for (var si = 0; si < secSamples.length; si++) {
              var sw2 = sweepSecDaec48(secSamples[si]);
              if (!(((sw2.pass && (sw2.healed1Bit === 48)) && (sw2.healedBurst2 === 47)))) return false;
            }
            var foldEnc = unpackSecDaecRaw48(packSecDaec48(561158907));
            if (!((foldEnc.foldBit === 1))) return false;
            var blockedRange = false;
            try {
              packSecDaec48((-1));
            } catch (eNeg) {
              blockedRange = (eNeg instanceof RangeError);
            }
            if (!(blockedRange)) return false;
            return true;
          }
          var _opsObj = {
            computeFermatTag16: computeFermatTag16,
            packEcc48: packEcc48,
            unpackPayload48: unpackPayload48,
            healEcc48: healEcc48,
            sweepAll48Bits: sweepAll48Bits,
            dlog3Mod65537: dlog3Mod65537,
            packSecDaec48: packSecDaec48,
            healSecDaec48: healSecDaec48,
            sweepSecDaec48: sweepSecDaec48,
            ECC_COLS: getEccCols32(),
            packFrame48: packEcc48,
            healFrame48: healEcc48
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeEcc48Spec,
            decode: decodeEcc48Bytes,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_fermat_ecc48);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.q64_canvas",
        kind: "stepper",
        requires: [],
        pins: { in: "angle_u8", out: "angle_u8" },
        doc: {
          summary: "Zero-DOM 256-step HELIX_SIN_Q64 quarter-wave rotor & 2D canvas polygon ring/dot primitive brick.",
          in: "discrete angle tick 0..255",
          out: "+90 deg stepped discrete angle ((ang + 64) & 255) & scale-1024 integer canvas geometry",
          rosettaRef: ["KERNEL", "L01", "S25"],
          guards: ["Keep HELIX_SIN_QUAD65 0-LSB identical across all bricks and free of DOM/window dependencies so AN-02 compiles without 241 KB ui_studio.js."]
        },
        datum: function () { return 0; },
        create: function (ports) {
          var HELIX_SIN_LIST65 = [0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024];
          var QUAD_CACHE = {"arr": null};
          function getHelixSinQuad65(frameIn) {
            /* @dqf:L506 [= MESH] */
            if ((!QUAD_CACHE.arr)) {
              QUAD_CACHE.arr = new Int32Array(HELIX_SIN_LIST65);
            }
            return QUAD_CACHE.arr;
          }
          function sin256(stepIn) {
            /* @dqf:L515 [= MESH] */
            var tbl = getHelixSinQuad65();
            var s = ((cleanZero(Math.trunc((stepIn || 0)))) & 255);
            var q = (((s) >>> 0) >>> (6));
            var r = (s & 63);
            if ((q === 0)) {
              return tbl[r];
            }
            if ((q === 1)) {
              return tbl[(64 - r)];
            }
            if ((q === 2)) {
              return cleanZero((-tbl[r]));
            }
            return cleanZero((-tbl[(64 - r)]));
          }
          function cos256(stepIn) {
            /* @dqf:L534 [= MESH] */
            return sin256(((cleanZero(Math.trunc((stepIn || 0))) + 64) & 255));
          }
          function polyRing256(ctx, cx, cy, rad, segments) {
            /* @dqf:L540 [= MESH] */
            var segs = Math.max(8, cleanZero(Math.trunc((segments || 16))));
            var step = Math.max(1, truncDivV3(256, segs));
            ctx.beginPath();
            for (var i = 0; i <= segs; i++) {
              var ang = (i * step);
              var px = (cx + cleanZero(Math.trunc(((rad * cos256(ang))) / 1024)));
              var py = (cy + cleanZero(Math.trunc(((rad * sin256(ang))) / 1024)));
              if ((i === 0)) {
                ctx.moveTo(px, py);
              } else {
                ctx.lineTo(px, py);
              }
            }
            ctx.stroke();
          }
          function polyDot(ctx, cx, cy, rad, fillStyle) {
            /* @dqf:L559 [= MESH] */
            ctx.fillStyle = fillStyle;
            ctx.beginPath();
            for (var i = 0; i < 12; i++) {
              var ang = cleanZero(Math.trunc(((i * 256)) / 12));
              var px = (cx + cleanZero(Math.trunc(((rad * cos256(ang))) / 1024)));
              var py = (cy + cleanZero(Math.trunc(((rad * sin256(ang))) / 1024)));
              if ((i === 0)) {
                ctx.moveTo(px, py);
              } else {
                ctx.lineTo(px, py);
              }
            }
            ctx.closePath();
            ctx.fill();
          }
          function stepAngleFwd(ang) {
            /* @dqf:L578 [% LEVER] */
            return ((cleanZero(Math.trunc((ang || 0))) + 64) & 255);
          }
          function stepAngleRev(ang) {
            /* @dqf:L584 [% LEVER] */
            return ((cleanZero(Math.trunc((ang || 0))) - 64) & 255);
          }
          function mockNoop(frameIn) {
            /* @dqf:L590 [= MESH] */
            return;
          }
          function mockMoveTo(frameIn) {
            /* @dqf:L596 [= MESH] */
            var c = (this);
            c.moves = (c.moves + 1);
          }
          function mockLineTo(frameIn) {
            /* @dqf:L603 [= MESH] */
            var c = (this);
            c.lines = (c.lines + 1);
          }
          function mockStroke(frameIn) {
            /* @dqf:L610 [= MESH] */
            var c = (this);
            c.stroked = (c.stroked + 1);
          }
          function mockFill(frameIn) {
            /* @dqf:L617 [= MESH] */
            var c = (this);
            c.filled = (c.filled + 1);
          }
          function verifyCompiledBrick() {
            if (!(((((sin256(0) === 0) && (sin256(64) === 1024)) && (sin256(128) === 0)) && (sin256(192) === (-1024))))) return false;
            if (!((((cos256(0) === 1024) && (cos256(64) === 0)) && (cos256(128) === (-1024))))) return false;
            var mockCtx = { "fillStyle": "", "moves": 0, "lines": 0, "stroked": 0, "filled": 0, "beginPath": mockNoop, "moveTo": mockMoveTo, "lineTo": mockLineTo, "closePath": mockNoop, "stroke": mockStroke, "fill": mockFill };
            polyRing256(mockCtx, 100, 100, 12, 16);
            polyDot(mockCtx, 100, 100, 8, "#22d3eeff");
            if (!(((((mockCtx.moves === 2) && (mockCtx.lines === 27)) && (mockCtx.stroked === 1)) && (mockCtx.filled === 1)))) return false;
            return true;
          }
          var _opsObj = {
            sin256: sin256,
            cos256: cos256,
            polyRing256: polyRing256,
            polyDot: polyDot,
            HELIX_SIN_Q64: getHelixSinQuad65()
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepAngleFwd,
            stepRev: stepAngleRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_fermat_ecc48);
    })();

    return DQF;
  }

  install_fermat_ecc48._dqfInstallId = "install_fermat_ecc48";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_fermat_ecc48);
  }
  if (root && root.DQF) {
    root.DQF.install_fermat_ecc48 = install_fermat_ecc48;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_fermat_ecc48: install_fermat_ecc48 };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
