/* @dqf-generated-from src/dqf/wire_ecc.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/wire_ecc.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/wire_ecc.cart.dqf
 * Bricks (3): wire.radix5_48, dqf.wire_ecc, pipe.pair_l02_radix5
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_wire_ecc(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0166221:15FF:085:16660";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var truncDivV3 = _v3.truncDivV3;
    var utf8EncodeV3 = _v3.utf8EncodeV3;
    var utf8DecodeV3 = _v3.utf8DecodeV3;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "wire.radix5_48",
        kind: "codec",
        requires: ["dqf.l02_tape"],
        optional: ["zint.uleb128"],
        pins: { in: "z2_pair", out: "utf8_wire" },
        doc: {
          summary: "Self-healing 48-bit 0xR5 FermatECC16 wire framer (radix5 <=13 hops, direct15, 4-quadrant signed_gap).",
          in: "[a, b] integer pair in Z[sqrt(2)]",
          out: "'0xR5XXXXXXXXXXXX' 48-bit hex frame with O(1) 48/48 single-bit fault repair",
          rosettaRef: ["KERNEL", "L02", "L10", "L12", "S23", "S38"],
          guards: ["Preserve 48/48 single-bit FermatECC16 syndrome repair across radix5, direct15, and 4-quadrant signed_gap sub-modes."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var l02Port = ports["dqf.l02_tape"];
          var _optRef_zintPort = null;
          function _getOpt_zintPort() {
            if (_optRef_zintPort !== null) return _optRef_zintPort;
            _optRef_zintPort = ports.optional("zint.uleb128");
            return _optRef_zintPort;
          }
          var zintPort = {
            get: _getOpt_zintPort,
            get ops() { var p = _getOpt_zintPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_zintPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_zintPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_zintPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_zintPort(); return p ? p.stepRev : null; }
          };
          var TWO16 = 65536;
          var L02_SIGNED_GAP_OFFSET = 2441500000;
          var SIGNED_GAP_SPAN = 10880;
          var SIGNED_GAP_BIAS = 5440;
          var L02_DIRECT_OFFSET = 2560000000;
          var DIRECT15_STRIDE_B = 32768;
          var DIRECT15_MAX_A = 52946;
          var DIRECT15_MAX_B = 32767;
          var R5_STATE = {"synMap": null};
          function buildCrc16Lut256(frameIn) {
            /* @dqf:L46 [= MESH] */
            var lut = new Array(256);
            for (var k = 0; k < 256; k++) {
              var c = (((k) | 0) << (8));
              for (var b = 0; b < 8; b++) {
                c = ((((c & 32768) !== 0) ? ((((c) | 0) << (1)) ^ 4129) : (((c) | 0) << (1))) & 65535);
              }
              lut[k] = c;
            }
            return lut;
          }
          function bytesToHexR5(bytes) {
            /* @dqf:L60 [= MESH] */
            var s = "";
            for (var i = 0; i < bytes.length; i++) {
              s = (s + (bytes[i] & 255).toString(16).padStart(2, "0"));
            }
            return s;
          }
          function stripR5Prefix(hexStr) {
            /* @dqf:L70 [= MESH] */
            var s = String((hexStr || "")).trim();
            if (((s.length >= 4) && (s.slice(0, 4).toUpperCase() === "0XR5"))) {
              return s.slice(4);
            }
            if (((s.length >= 2) && (s.slice(0, 2).toUpperCase() === "0X"))) {
              return s.slice(2);
            }
            return s;
          }
          function crc16CcittSliceR5(bytes, startIdx) {
            /* @dqf:L83 [= MESH] */
            var crc = 32897;
            for (var i = (startIdx || 0); i < bytes.length; i++) {
              crc = ((((((crc) | 0) << (8)) & 65535) ^ CRC16_LUT256[(((((crc) >>> 0) >>> (8)) ^ (bytes[i] & 255)) & 255)]) & 65535);
            }
            return ((crc) >>> 0);
          }
          function crc16Radix5(hi16, lo16, lspinBit) {
            /* @dqf:L93 [= MESH] */
            var c = crc16CcittSliceR5([((((hi16) >>> 0) >>> (8)) & 255), (hi16 & 255), ((((lo16) >>> 0) >>> (8)) & 255), (lo16 & 255)], 0);
            return ((((c & 65534) | (lspinBit & 1))) >>> 0);
          }
          function frameR5U32(u32, lsBit) {
            /* @dqf:L100 [= MESH] */
            var hi16 = (truncDivV3(u32, TWO16) & 65535);
            var lo16 = (u32 % TWO16);
            var tag16 = crc16Radix5(hi16, lo16, (lsBit & 1));
            return ("0xR5" + bytesToHexR5([((((hi16) >>> 0) >>> (8)) & 255), (hi16 & 255), ((((lo16) >>> 0) >>> (8)) & 255), (lo16 & 255), ((((tag16) >>> 0) >>> (8)) & 255), (tag16 & 255)]));
          }
          function getR5SyndromeMap(frameIn) {
            /* @dqf:L113 [= MESH] */
            if (R5_STATE.synMap) {
              return R5_STATE.synMap;
            }
            var mp = Object.create(null);
            var zeroTag = (crc16Radix5(0, 0, 0) & 65534);
            for (var bit = 0; bit < 48; bit++) {
              var bytes = [0, 0, 0, 0, 0, 0];
              var bp = (((bit) >>> 0) >>> (3));
              bytes[bp] = (bytes[bp] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var hi = ((((bytes[0]) | 0) << (8)) | bytes[1]);
              var lo = ((((bytes[2]) | 0) << (8)) | bytes[3]);
              var tg = ((((bytes[4]) | 0) << (8)) | bytes[5]);
              var syn = (((crc16Radix5(hi, lo, 0) ^ tg) ^ zeroTag) & 65534);
              if ((syn !== 0)) {
                mp[syn] = bit;
              }
            }
            R5_STATE.synMap = mp;
            return mp;
          }
          function packOps(ops, optLspin) {
            /* @dqf:L137 [= MESH] */
            var bodyLen = (((ops.length > 0) && (ops[(ops.length - 1)] === 7)) ? (ops.length - 1) : ops.length);
            if ((bodyLen > 13)) {
              return null;
            }
            var acc = 1;
            var lspin = 0;
            for (var i = 0; i < bodyLen; i++) {
              if ((ops[i] > 4)) {
                return null;
              }
              if ((ops[i] >= 3)) {
                lspin = (lspin + 1);
              }
              acc = ((acc * 5) + ops[i]);
            }
            return frameR5U32(acc, (((optLspin !== undefined) ? optLspin : lspin) & 1));
          }
          function packDirect15(aIn, bIn, optLspin) {
            /* @dqf:L158 [= MESH] */
            var L02 = l02Port.ops;
            var zLoc = zintPort.ops;
            var aNum = (((typeof (aIn)) === "number") ? cleanZero(Math.trunc(aIn)) : zLoc.from(aIn).toNumber());
            var bNum = (((typeof (bIn)) === "number") ? cleanZero(Math.trunc(bIn)) : zLoc.from(bIn).toNumber());
            if (((((aNum < 0) || (aNum > DIRECT15_MAX_A)) || (bNum < 0)) || (bNum > DIRECT15_MAX_B))) {
              return null;
            }
            var syr = L02.encodeFull(aNum, bNum, false);
            var bodyLen = (((syr.ops.length > 0) && (syr.ops[(syr.ops.length - 1)] === 7)) ? (syr.ops.length - 1) : syr.ops.length);
            if ((bodyLen <= 13)) {
              return packOps(syr.ops, syr.lspin);
            }
            var u32 = ((L02_DIRECT_OFFSET + (aNum * DIRECT15_STRIDE_B)) + bNum);
            return frameR5U32(u32, (((optLspin !== undefined) ? optLspin : syr.lspin) & 1));
          }
          function packSignedGap(aIn, bIn, optLspin) {
            /* @dqf:L177 [= MESH] */
            var L02 = l02Port.ops;
            var zLoc = zintPort.ops;
            var aNum = (((typeof (aIn)) === "number") ? cleanZero(Math.trunc(aIn)) : zLoc.from(aIn).toNumber());
            var bNum = (((typeof (bIn)) === "number") ? cleanZero(Math.trunc(bIn)) : zLoc.from(bIn).toNumber());
            if (((aNum >= 0) && (bNum >= 0))) {
              return null;
            }
            if (((((aNum < (-SIGNED_GAP_BIAS)) || (aNum >= SIGNED_GAP_BIAS)) || (bNum < (-SIGNED_GAP_BIAS))) || (bNum >= SIGNED_GAP_BIAS))) {
              return null;
            }
            var syr = L02.encodeFull(aNum, bNum, false);
            var bodyLen = (((syr.ops.length > 0) && (syr.ops[(syr.ops.length - 1)] === 7)) ? (syr.ops.length - 1) : syr.ops.length);
            if ((bodyLen <= 13)) {
              return packOps(syr.ops, syr.lspin);
            }
            var u32 = ((L02_SIGNED_GAP_OFFSET + ((aNum + SIGNED_GAP_BIAS) * SIGNED_GAP_SPAN)) + (bNum + SIGNED_GAP_BIAS));
            return frameR5U32(u32, (((optLspin !== undefined) ? optLspin : syr.lspin) & 1));
          }
          function unpackRadix5Bytes6(b) {
            /* @dqf:L199 [= MESH] */
            var L02 = l02Port.ops;
            var zLoc = zintPort.ops;
            if ((b.length !== 6)) {
              throw new Error("Radix-5 48-bit frame must be 6 bytes.");
            }
            var hi16 = ((((b[0]) | 0) << (8)) | b[1]);
            var lo16 = ((((b[2]) | 0) << (8)) | b[3]);
            var tag16 = ((((b[4]) | 0) << (8)) | b[5]);
            var cur = ((hi16 * TWO16) + lo16);
            if ((cur < 1)) {
              throw new Error("Invalid Radix-5 sentinel.");
            }
            if (((cur >= L02_SIGNED_GAP_OFFSET) && (cur < L02_DIRECT_OFFSET))) {
              var sRem = (cur - L02_SIGNED_GAP_OFFSET);
              if ((sRem >= (SIGNED_GAP_SPAN * SIGNED_GAP_SPAN))) {
                throw new Error("Out-of-range signed_gap 0xR5 coordinate.");
              }
              var aSig = (truncDivV3(sRem, SIGNED_GAP_SPAN) - SIGNED_GAP_BIAS);
              var bSig = ((sRem % SIGNED_GAP_SPAN) - SIGNED_GAP_BIAS);
              if (((aSig >= 0) && (bSig >= 0))) {
                throw new Error("Non-canonical signed_gap positive alias.");
              }
              var syrSig = L02.encodeFull(aSig, bSig, false);
              var sigHops = (((syrSig.ops.length > 0) && (syrSig.ops[(syrSig.ops.length - 1)] === 7)) ? (syrSig.ops.length - 1) : syrSig.ops.length);
              if ((sigHops <= 13)) {
                throw new Error("Non-canonical signed_gap alias (<=13 hops must use Radix-5 bank).");
              }
              var expSigTag = crc16Radix5(hi16, lo16, (syrSig.lspin & 1));
              if ((tag16 !== expSigTag)) {
                throw new Error("48-bit signed_gap Chiral16 CRC mismatch.");
              }
              return { "a": (zLoc ? zLoc.fromNum(aSig) : cleanZero(aSig)), "b": (zLoc ? zLoc.fromNum(bSig) : cleanZero(bSig)), "ops": syrSig.ops, "tag16": tag16, "mode": "signed_gap" };
            }
            if ((cur >= L02_DIRECT_OFFSET)) {
              var rem = (cur - L02_DIRECT_OFFSET);
              var aDir = truncDivV3(rem, DIRECT15_STRIDE_B);
              var bDir = (rem % DIRECT15_STRIDE_B);
              if ((aDir > DIRECT15_MAX_A)) {
                throw new Error("Out-of-range direct15 coordinate.");
              }
              var syrDir = L02.encodeFull(aDir, bDir, false);
              var dirHops = (((syrDir.ops.length > 0) && (syrDir.ops[(syrDir.ops.length - 1)] === 7)) ? (syrDir.ops.length - 1) : syrDir.ops.length);
              if ((dirHops <= 13)) {
                throw new Error("Non-canonical direct15 alias (<=13 hops must use Radix-5 bank).");
              }
              var expDirTag = crc16Radix5(hi16, lo16, (syrDir.lspin & 1));
              if ((tag16 !== expDirTag)) {
                throw new Error("48-bit direct15 Chiral16 CRC mismatch.");
              }
              return { "a": (zLoc ? zLoc.fromNum(aDir) : cleanZero(aDir)), "b": (zLoc ? zLoc.fromNum(bDir) : cleanZero(bDir)), "ops": syrDir.ops, "tag16": tag16, "mode": "direct15" };
            }
            var revOps = [];
            var lspin = 0;
            var _wbCap_1 = 32, _wbCnt_1 = 0;
            while ((cur > 1)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("wire.radix5_48: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var digit = (cur % 5);
              if ((digit >= 3)) {
                lspin = (lspin + 1);
              }
              revOps.push(digit);
              cur = cleanZero(Math.trunc((cur) / 5));
            }
            revOps.reverse();
            revOps.push(7);
            var expTag = crc16Radix5(hi16, lo16, (lspin & 1));
            if ((tag16 !== expTag)) {
              throw new Error("48-bit Radix-5 Chiral16 CRC mismatch.");
            }
            var dec = L02.decodeFull(revOps);
            if ((!dec.s38Canonical)) {
              throw new Error("48-bit Radix-5 S38 non-canonical fold.");
            }
            return { "a": dec.a, "b": dec.b, "ops": revOps, "tag16": tag16, "mode": "radix5" };
          }
          function parseR5Bytes6(hexStr) {
            /* @dqf:L288 [= MESH] */
            var clean = stripR5Prefix(hexStr);
            if ((clean.length !== 12)) {
              throw new Error("Radix-5 48-bit frame requires 12 hex digits.");
            }
            var b = new Uint8Array(6);
            for (var i = 0; i < 6; i++) {
              b[i] = parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16);
            }
            return b;
          }
          function tryFlipR5Bit(b, bit) {
            /* @dqf:L302 [? DAMPER] */
            var trial = Uint8Array.from(b);
            var bp = (((bit) >>> 0) >>> (3));
            trial[bp] = (trial[bp] ^ (((1) | 0) << ((7 - (bit & 7)))));
            var dec = null;
            var ok = false;
            try {
              dec = unpackRadix5Bytes6(trial);
              ok = true;
            } catch (errFlip) {
              ok = false;
            }
            if ((!ok)) {
              return null;
            }
            return { "alreadyValid": false, "healedHex": ("0xR5" + bytesToHexR5(trial)), "bitIdx": bit, "decoded": dec };
          }
          function unpack(hexStr) {
            /* @dqf:L322 [= MESH] */
            return unpackRadix5Bytes6(parseR5Bytes6(hexStr));
          }
          function heal(hexStr) {
            /* @dqf:L328 [? DAMPER] */
            var b = parseR5Bytes6(hexStr);
            var cleanOk = false;
            var okDec = null;
            try {
              okDec = unpackRadix5Bytes6(b);
              cleanOk = true;
            } catch (err0) {
              cleanOk = false;
            }
            if (cleanOk) {
              return { "alreadyValid": true, "healedHex": ("0xR5" + bytesToHexR5(b)), "bitIdx": (-1), "decoded": okDec };
            }
            var hi = ((((b[0]) | 0) << (8)) | b[1]);
            var lo = ((((b[2]) | 0) << (8)) | b[3]);
            var tg = ((((b[4]) | 0) << (8)) | b[5]);
            var syn = ((crc16Radix5(hi, lo, 0) ^ tg) & 65534);
            if ((syn === 0)) {
              var trial47 = Uint8Array.from(b);
              trial47[5] = (trial47[5] ^ 1);
              var dec47 = unpackRadix5Bytes6(trial47);
              return { "alreadyValid": false, "healedHex": ("0xR5" + bytesToHexR5(trial47)), "bitIdx": 47, "decoded": dec47 };
            }
            var map = getR5SyndromeMap();
            if ((map[syn] !== undefined)) {
              var hit1 = tryFlipR5Bit(b, map[syn]);
              if (hit1) {
                return hit1;
              }
            }
            for (var bit = 0; bit < 48; bit++) {
              var hit2 = tryFlipR5Bit(b, bit);
              if (hit2) {
                return hit2;
              }
            }
            throw new Error("Unrecoverable >1-bit fault in 48-bit Radix-5 frame.");
          }
          function encode(pair) {
            /* @dqf:L370 [% LEVER] */
            var L02 = l02Port.ops;
            var syr = L02.encodeFull(pair[0], pair[1], false);
            var h = packOps(syr.ops, syr.lspin);
            if (h) {
              return h;
            }
            var d15 = packDirect15(pair[0], pair[1], syr.lspin);
            if (d15) {
              return d15;
            }
            var sg = packSignedGap(pair[0], pair[1], syr.lspin);
            if (sg) {
              return sg;
            }
            throw new RangeError("L02 tape exceeds 13-hop Radix-5, direct15 (0..52946, 0..32767), and signed_gap ([-5440..5439]^2) 48-bit capacity.");
          }
          function decode(hexStr) {
            /* @dqf:L390 [% LEVER] */
            var r = unpack(hexStr);
            return [r.a, r.b];
          }
          var CRC16_LUT256 = buildCrc16Lut256();
          function verifyCompiledBrick() {
            var testVectors = [[17, 4, "radix5"], [4161, 520, "direct15"], [(-4161), 520, "signed_gap"]];
            for (var v = 0; v < testVectors.length; v++) {
              var tv = testVectors[v];
              var w = encode([tv[0], tv[1]]);
              var u = unpack(w);
              if (!((u.mode === tv[2]))) return false;
              var raw = w.slice(4);
              var bytes = new Uint8Array(6);
              for (var i = 0; i < 6; i++) {
                bytes[i] = parseInt(raw.slice((i * 2), ((i * 2) + 2)), 16);
              }
              for (var bit = 0; bit < 48; bit++) {
                var bad = Uint8Array.from(bytes);
                var bp = (((bit) >>> 0) >>> (3));
                bad[bp] = (bad[bp] ^ (((1) | 0) << ((7 - (bit & 7)))));
                var h = heal(("0xR5" + bytesToHexR5(bad)));
                if (!(((!h.alreadyValid) && (h.healedHex === w)))) return false;
              }
            }
            return true;
          }
          var _opsObj = {
            L02_DIRECT_OFFSET: L02_DIRECT_OFFSET,
            DIRECT15_MAX_A: DIRECT15_MAX_A,
            DIRECT15_MAX_B: DIRECT15_MAX_B,
            bytesToHexR5: bytesToHexR5,
            crc16CcittSliceR5: crc16CcittSliceR5,
            packOps: packOps,
            packDirect15: packDirect15,
            packSignedGap: packSignedGap,
            unpack: unpack,
            heal: heal,
            encode: encode,
            decode: decode
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encode,
            decode: decode,
            L02_DIRECT_OFFSET: L02_DIRECT_OFFSET,
            DIRECT15_MAX_A: DIRECT15_MAX_A,
            DIRECT15_MAX_B: DIRECT15_MAX_B,
            bytesToHexR5: bytesToHexR5,
            crc16CcittSliceR5: crc16CcittSliceR5,
            packOps: packOps,
            packDirect15: packDirect15,
            packSignedGap: packSignedGap,
            unpack: unpack,
            heal: heal,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_wire_ecc);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.wire_ecc",
        kind: "codec",
        requires: ["zint.uleb128", "dqf.nafrho", "dqf.l02_tape", "wire.lz62", "wire.lz62_bundle", "wire.radix5_48"],
        optional: ["dqf.s20_damper", "dqf.kinematic_lexicon", "dqf.bare_prose", "dqf.domain_skin"],
        legacyAlias: "wire",
        pins: { in: "utf8_text", out: "u8_wire" },
        doc: {
          summary: "5-rail Rosetta wire codec (0xD8-K, 0xD8-B, 0xD8, 0xD7, 0xD6), 1-bit Chiral16 healer & ZLQ-12 packet linter.",
          in: "source text string (bilingual LZ62, kinematic noun-verb, or bare prose)",
          out: "self-healing 0xD6..0xD8 hex wire & zero-letter ZLQ-12 symbolic packet",
          rosettaRef: ["KERNEL", "L01", "L02", "L05", "L12", "L12_EXT_4BAND", "S20", "S23", "S26", "S33", "S35", "S38", "S39", "S69"],
          guards: ["Preserve stateless wire compatibility across 0xD6..0xD8-B and 100% single-bit Chiral16 self-healing.", "Forbid [A-Za-z] letters inside pure ZLQ-12 [ ... ] packets and never strip *, ~, _, \\, |, %, or >>."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var zintPort = ports["zint.uleb128"];
          var nafPort = ports["dqf.nafrho"];
          var l02Port = ports["dqf.l02_tape"];
          var lz62Port = ports["wire.lz62"];
          var bundlePort = ports["wire.lz62_bundle"];
          var radix5Port = ports["wire.radix5_48"];
          var _optRef_s20Port = null;
          function _getOpt_s20Port() {
            if (_optRef_s20Port !== null) return _optRef_s20Port;
            _optRef_s20Port = ports.optional("dqf.s20_damper");
            return _optRef_s20Port;
          }
          var s20Port = {
            get: _getOpt_s20Port,
            get ops() { var p = _getOpt_s20Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_s20Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_s20Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_s20Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_s20Port(); return p ? p.stepRev : null; }
          };
          var _optRef_lexPort = null;
          function _getOpt_lexPort() {
            if (_optRef_lexPort !== null) return _optRef_lexPort;
            _optRef_lexPort = ports.optional("dqf.kinematic_lexicon");
            return _optRef_lexPort;
          }
          var lexPort = {
            get: _getOpt_lexPort,
            get ops() { var p = _getOpt_lexPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_lexPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_lexPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_lexPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_lexPort(); return p ? p.stepRev : null; }
          };
          var _optRef_barePort = null;
          function _getOpt_barePort() {
            if (_optRef_barePort !== null) return _optRef_barePort;
            _optRef_barePort = ports.optional("dqf.bare_prose");
            return _optRef_barePort;
          }
          var barePort = {
            get: _getOpt_barePort,
            get ops() { var p = _getOpt_barePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_barePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_barePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_barePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_barePort(); return p ? p.stepRev : null; }
          };
          var _optRef_skinPort = null;
          function _getOpt_skinPort() {
            if (_optRef_skinPort !== null) return _optRef_skinPort;
            _optRef_skinPort = ports.optional("dqf.domain_skin");
            return _optRef_skinPort;
          }
          var skinPort = {
            get: _getOpt_skinPort,
            get ops() { var p = _getOpt_skinPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_skinPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_skinPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_skinPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_skinPort(); return p ? p.stepRev : null; }
          };
          /* Rosetta clause bound: S69.Mod3Tuple_F4Erasure */
          var WIRE_STATE = {"customFrames": {}};
          var L05_AR_SUITE = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41];
          var L05_BR_SUITE = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29];
          var ROS_PRIMITIVES = {"0": {"code": 0, "kind": "sep", "sym": ";", "canon": "clause_break", "kin": "break", "tech": "clause_break", "gen": [1, 0], "desc": "Clause boundary separator"}, "1": {"code": 1, "kind": "noun", "sym": "_", "canon": "base", "kin": "base", "tech": "substrate_field", "gen": [2, -1], "desc": "Base datum floor / arena / medium / bus / channel"}, "2": {"code": 2, "kind": "noun", "sym": "#", "canon": "lattice", "kin": "lattice", "tech": "baseline_cycle", "gen": [3, 2], "desc": "Discrete gear lattice / order / rule / justice / cycle"}, "3": {"code": 3, "kind": "noun", "sym": "@", "canon": "anchor", "kin": "anchor", "tech": "state_anchor", "gen": [17, 12], "desc": "Agent / target / flywheel loop / persistent node / cell"}, "4": {"code": 4, "kind": "noun", "sym": "/", "canon": "wedge", "kin": "wedge", "tech": "adapter_hook", "gen": [4, 3], "desc": "45 deg undercut wedge / speech-act / tool / valve / codec"}, "5": {"code": 5, "kind": "noun", "sym": "^", "canon": "incline", "kin": "incline", "tech": "gain_ramp", "gen": [6, 4], "desc": "Stepped phase incline / menace / pressure / load climb"}, "6": {"code": 6, "kind": "noun", "sym": "~", "canon": "spectrum", "kin": "spectrum", "tech": "signal_stream", "gen": [9, 8], "desc": "Unisolated wave spectrum / flux / inequity / payload stream"}, "7": {"code": 7, "kind": "noun", "sym": ">", "canon": "gradient", "kin": "gradient", "tech": "vector_sequence", "gen": [15, 8], "desc": "Forward drive gradient / path / route / packet trajectory"}, "8": {"code": 8, "kind": "noun", "sym": "!", "canon": "breaker", "kin": "breaker", "tech": "commit_latch", "gen": [8, 6], "desc": "135 deg Tick-3 safety breaker / snap / verdict / signature"}, "9": {"code": 9, "kind": "noun", "sym": "|", "canon": "interface", "kin": "interface", "tech": "filter_gate", "gen": [12, 8], "desc": "0 deg flat interface wall / sides / threshold / gateway"}, "10": {"code": 10, "kind": "noun", "sym": "$", "canon": "becklin", "kin": "becklin", "tech": "drain_sink", "gen": [-4, 3], "desc": "Vertical -z Becklin exhaust / bleed / relief / void sink"}, "11": {"code": 11, "kind": "verb", "sym": "=", "canon": "mesh", "kin": "mesh", "tech": "transduce", "gen": [3, 2], "desc": "1:1 phase-lock mesh / blend / align / couple / encode / sync"}, "12": {"code": 12, "kind": "verb", "sym": "+", "canon": "torque", "kin": "torque", "tech": "construct", "gen": [6, 4], "desc": "90 deg orthogonal torque / pivot / build / write / escalate"}, "13": {"code": 13, "kind": "verb", "sym": "%", "canon": "lever", "kin": "lever", "tech": "actuate", "gen": [3, -2], "desc": "1716 bps pilot fulcrum lever / execute / drive / route / open"}, "14": {"code": 14, "kind": "verb", "sym": "?", "canon": "damper", "kin": "damper", "tech": "validate", "gen": [-4, 3], "desc": "2426 bps 8-tick cushion damper / guard / buffer / verify / query"}, "15": {"code": 15, "kind": "verb", "sym": "-", "canon": "diverge", "kin": "diverge", "tech": "compress", "gen": [-7, 5], "desc": "180 deg diverge / clamp / beset / block / strip / shed / bleed"}};
          var AFFIX_PACK = {"ADJ_PREFIXES": "quasi-|pseudo-|semi-|multi-|non-|anti-|pre-|post-|sub-|hyper-|ultra-|self-|cross-|co-", "ADJ_SUF6": "ical|ious|eous|able|ible|less|like", "ADJ_SUF5": "ous|ish|ive|ful", "LY_NOUNS": "family|supply|reply|ally|assembly|anomaly", "AL_IC_NOUNS": "signal|terminal|channel|journal|material|metal|animal|capital|hospital|arrival|proposal|refusal|approval|removal|trial|denial|burial|panic|traffic|fabric|metric|topic|logic|music|public|republic", "AGENT_SUF": "er|or|ist|ian|ant|ent"};
          var TION_RULES_RAW = [[8, "snap_breaker", "rupt|plos|fract|collis|destruct"], [5, "phase_incline", "escal|tens|press|accumul|amplif"], [4, "speech_wedge", "declar|proclam|instruct|translat|convers|adapt|inject|actuat"], [7, "drive_gradient", "direct|project|traject|transmis|migr|navig"], [6, "wave_spectrum", "oscill|fluctu|vibr|radiat|distort"], [2, "order_lattice", "regul|constitut|organiz|synchron|calibr"], [10, "exhaust_becklin", "dissip|evacu|exhaust|deplet|reduct"], [9, "barrier_interface", "restrict|prohibit|partit|separ|isol"]];
          var MENT_RULES_RAW = [[8, "snap_breaker", "judg|commit|lock|agree|settle"], [7, "drive_gradient", "move|advance|align"], [4, "tool_wedge", "instru|adjust|equip"]];
          var ITY_RULES_RAW = [[6, "shear_spectrum", "equit|injust|inequit|instabil|ambigu|complex|turbul"], [5, "pressure_incline", "intens|sever|grav|hostil|urgent|fierce"], [10, "exhaust_becklin", "dark|empti|void|quiet|still"]];
          var PREP_NOUN_ROLE = {"into": [7, "drive_gradient"], "onto": [7, "drive_gradient"], "toward": [7, "drive_gradient"], "towards": [7, "drive_gradient"], "through": [7, "drive_gradient"], "at": [9, "barrier_interface"], "before": [9, "barrier_interface"], "without": [9, "barrier_interface"], "against": [9, "barrier_interface"], "between": [9, "barrier_interface"], "across": [1, "datum_base"], "in": [1, "datum_base"], "on": [1, "datum_base"], "within": [1, "datum_base"], "inside": [1, "datum_base"], "under": [1, "datum_base"], "beneath": [1, "datum_base"], "with": [4, "oblique_wedge"], "via": [4, "oblique_wedge"], "by": [4, "oblique_wedge"]};
          var VERB_OBJ_ROLE = {"15": [10, "exhaust_becklin"], "13": [3, "target_anchor"], "11": [6, "wave_spectrum"], "12": [4, "tool_wedge"]};
          var WORD_SET_PACK = {"NEG_WORDS": "not|never|neither|nor|without|no|none|cannot|nobody|nothing", "COND_WORDS": "if|when|whenever|unless|provided|until|before|after|once", "WH_WORDS": "what|how|why|where|who|which|whom|whose", "DETERMINERS": "the|a|an|this|that|these|those|my|our|your|his|her|its|their|each|every|either|any|some|all|both|many|most|few|several|such|another|other", "KEPT_PREPS": "of|on|in|at|by|with|from|into|onto|across|through|under|underneath|beneath|over|between|around|against|toward|towards|via|for|to|upon|throughout|amid|amidst|near", "CONNECTORS": "to|into|onto|from|at|in|on|by|for|with|via|about|across|through|under|underneath|beneath|over|above|below|between|around|against|among|within|inside|outside|behind|beside|along|alongside|during|since|upon|throughout|amid|amidst|near|toward|towards|while|although|though|instead|than|then|and|or|but|so|that|because|as|the|a|an|this|these|those|its|their|theirs|our|ours|your|yours|my|mine|his|her|hers|he|him|she|they|them|it|there|here|all|both|each|every|any|some|many|most|few|other|another|such|own|else|am|is|are|was|were|be|been|being|do|does|did|have|has|had|shall|may|might|must|can|could|would|should|will|back|up|down|out|off|aside|of", "MODIFIERS": "incoming|edge|non-critical|oblique|pilot|excess|normal-incidence|asynchronous|cryptographic|untrusted|mutual|shared|raw|prior|automated|operational|kinematic|reversible|noisy|horizontal|localized|electric-field|magnetic|non-volatile|zero-letter|redundant|intense|biblical|quasi-biblical|pulp|philosophical|righteous|selfish|evil|weak|blessed|great|furious|single|working|heavy|heavy-metal|plain|narrow|open|closed|cramped|warm|brief|final|early|hostile|quiet|fierce|permanent|equal|rival|opposite|antiparallel|strict|frontal|baseline|api|session|one|two|three|four|five|six|seven|eight|nine|ten|first|second|third", "IRREG_PARTICIPLES": "bent|broken|lost|stolen|frozen|woven|torn|worn|hidden|written|driven|fallen|sworn|shaken|taken|drawn"};
          var COLLAB_WORDS = {"you": "peer_anchor", "we": "dyad_anchor", "us": "dyad_anchor", "i": "origin_anchor", "me": "origin_anchor"};
          var VERB_GROUPS = ["11::mesh", "11:blend:blend|mix|combine", "11:fuse:fuse|merge", "11:weave:weave|wove", "11:bind:bind|bound|tie|knit", "11:link:link", "11:couple:couple|join|unite|codraft|co-draft|collaborate", "11:align:align|match|agree|nod", "11:sync:sync|synchronize", "11:lock:lock|engage", "11:transduce:translate|transduce|convert", "11:encode:encode", "11:decode:decode|unpack", "11:map:map", "11:parse:parse", "11:exchange:exchange|trade", "11:share:share", "12::torque", "12:pivot:pivot|turn|swing|swung|redirect|detour", "12:steer:steer", "12:rotate:rotate", "12:twist:twist", "12:shift:shift", "12:cross:cross", "12:build:build|built|create|make|made|construct|design", "12:assemble:assemble|compile", "12:commit:write|wrote|written", "12:add:add", "12:mount:mount|install", "12:deploy:deploy", "12:stage:place|set|put|lay|laid|stage", "12:climb:climb|rise|rose|escalate", "12:exceed:exceed", "12:emit:emit", "13::lever", "13:actuate:actuate|use", "13:apply:apply", "13:execute:run|ran|execute|perform", "13:strike:strike|struck|hit|fire|shoot|shot|smite", "13:launch:launch", "13:drive:drive|drove|push|press|thrust|force|pound|hammer", "13:project:bark|declare|speak|spoke", "13:deliver:deliver", "13:guide:lead|led", "13:advance:walk|step|march|move", "13:slip:slip|slide|slid|thread", "13:nudge:nudge", "13:pry:pry|pried", "13:unlatch:unlatch", "13:open:open|unlock|loosen", "13:release:release|free", "13:route:route|forward|transmit|switch", "13:bypass:bypass", "13:dispatch:send|sent", "13:inject:inject", "13:expose:expose|reveal|uncover|admit", "13:trigger:trigger", "13:sort:sort", "13:seek:seek|want", "13:repair:fix|heal|repair", "13:probe:sample", "14::damper", "14:cushion:cushion|soften", "14:absorb:absorb", "14:buffer:buffer|queue", "14:shield:shield|protect", "14:guard:guard|shepherd", "14:hold:hold|held|keep|kept|anchor", "14:retain:retain|remember|know", "14:preserve:preserve", "14:store:store", "14:brace:brace", "14:settle:pause|settle|wait|rest|accept", "14:verify:validate|verify|check", "14:inspect:audit|inspect", "14:monitor:monitor|watch", "14:probe:test", "14:query:ask|query", "15::diverge", "15:beset:beset|surround|hem|siege|corner", "15:clamp:trap|jam|clamp|freeze|froze|seal", "15:block:block|bar|fortify|halt|stop|stall", "15:close:close|shut|slam", "15:reject:refuse|deny|reject", "15:compress:compress|pack", "15:reduce:reduce", "15:cut:cut", "15:yield:lower|yield", "15:shed:drop|shed", "15:strip:strip|scrub|peel", "15:prune:prune", "15:drain:clear|flush|drain", "15:bleed:bleed|bled|vent", "15:exit:exit|escape", "15:sink:collapse|fall|fell|sink|sank", "15:part:isolate|decouple|separate|split|part|quit|leave|left|depart", "15:sever:destroy|sever"];
          var NOUN_GROUPS = ["1:datum:base|floor|ground|earth|world|field|arena|medium|channel|channels|chamber|bus|track|browser|network|room|kitchen|hall|courtyard|corridor|water|strait|valley|desk|stage|foundation|substrate", "2:order:lattice|grid|matrix|order|orders|law|justice|truth|rule|rules|code|charter|policy|protocol|system|table", "2:cycle:clock|equilibrium|cycle|retries|loop|standby|tempo|rhythm|routine|schedule", "3:state:anchor|storage|record|records|node|nodes|module|register|cell|stack|project|tape|tapes|vault|vessel|vessels", "3:rotor:flywheel|rotor", "3:target:target|targets|goal|prize", "3:agent:man|men|woman|women|person|people|brother|brothers|shepherd|keeper|finder|custodian|captain|captains|crew|crews|chef|executive|executives|chief|operative|analyst|analysts|rival|rivals", "3:fixture:printer|compass|skiff|craft", "4:undercut:wedge", "4:speech:declaration|statement|speech|voice|quote|passage|sermon|verdict|lecture|proposal", "4:oblique:gesture|decoy|feint|probe|bypass|pulse", "4:tool:pin|key|blade|spoon|saucepan|towel|rosin|bow|tool|lever", "4:adapter:plugin|valve|transducer|codec|adapter", "5:phase:incline|ramp|slope|escalation", "5:pressure:pressure|menace|threat|danger|wrath|anger|fury|vengeance|tension|stress|strain|perfectionism|crisis", "5:load:throughput|load|surge|force|weight|power|burden", "6:wave:spectrum|payload|payloads|telemetry|log|logs|word|words|text|nonce|nonces|identifiers|current|spin|spins|pages|signal|signals|stream|wave|waves|wake|wakes|flux|ripple", "6:shear:chatter|commotion|distraction|alarm|inequity|inequities|tyranny|malice|chaos|evil|crosstalk", "7:drive:gradient|path|paths|way|road|course|route|line|trajectory|direction|advance|stride|wire|wires|packet|packets|strings|vector|vectors|thread|threads|feed|throttle", "8:snap:breaker|latch|signature|signatures|state|magnetization|snap|strike|breach|lockup|deadlock|jam|vote|deadline|merger|buyout|climax|shock|rupture", "9:barrier:interface|gateway|limit|limits|ceiling|clearance|schema|barrier|barriers|gate|gates|audits|side|sides|wall|walls|door|doors|doorway|turnstile|checkpoint|blockade|pass|threshold|edge|border|flank|front", "10:exhaust:becklin|heat|noise|sink|drain|exhaust|void|shadow|darkness|dust|ash|waste|loss|lull|silence|relief"];
          function buildCharFlags128(frameIn) {
            /* @dqf:L678 [= MESH] */
            var t = new Uint8Array(128);
            for (var c = 48; c <= 57; c++) {
              t[c] = 5;
            }
            for (var c = 65; c <= 90; c++) {
              t[c] = ((c <= 70) ? 6 : 2);
            }
            for (var c = 97; c <= 122; c++) {
              t[c] = ((c <= 102) ? 6 : 2);
            }
            for (var c = 9; c <= 13; c++) {
              t[c] = 8;
            }
            t[32] = 8;
            t[33] = 16;
            t[46] = 16;
            t[58] = 16;
            t[59] = 16;
            t[63] = 16;
            t[44] = 32;
            t[34] = 64;
            t[39] = 64;
            t[41] = 64;
            return t;
          }
          function charFlags(c) {
            /* @dqf:L700 [= MESH] */
            if (((c >= 0) && (c < 128))) {
              return CHAR_FLAGS_128[c];
            }
            if ((c === 160)) {
              return 8;
            }
            if (((c === 8217) || (c === 8221))) {
              return 64;
            }
            return 0;
          }
          function expandPipeListPack(packObj) {
            /* @dqf:L715 [= MESH] */
            var mp = Object.create(null);
            var ks = Object.keys(packObj);
            for (var i = 0; i < ks.length; i++) {
              var k = ks[i];
              mp[k] = packObj[k].split("|");
            }
            return mp;
          }
          function compileSubstrRules(rawRules) {
            /* @dqf:L727 [= MESH] */
            var out = new Array(rawRules.length);
            for (var i = 0; i < rawRules.length; i++) {
              var r = rawRules[i];
              out[i] = { "pair": [r[0], r[1]], "stems": r[2].split("|") };
            }
            return out;
          }
          function expandWordSetPack(packObj) {
            /* @dqf:L738 [= MESH] */
            var out = Object.create(null);
            var ks = Object.keys(packObj);
            for (var i = 0; i < ks.length; i++) {
              var k = ks[i];
              var ws = packObj[k].split("|");
              var mp = Object.create(null);
              for (var j = 0; j < ws.length; j++) {
                mp[ws[j]] = 1;
              }
              out[k] = mp;
            }
            return out;
          }
          function expandOpLex(groups, isVerb) {
            /* @dqf:L755 [= MESH] */
            var mp = Object.create(null);
            for (var i = 0; i < groups.length; i++) {
              var g = groups[i];
              var c1 = g.indexOf(":");
              var c2 = g.indexOf(":", (c1 + 1));
              var op = parseInt(g.slice(0, c1), 10);
              var sub = g.slice((c1 + 1), c2);
              var kin = ROS_PRIMITIVES[op].kin;
              var lbl = ((sub.length === 0) ? kin : (isVerb ? ((kin + "_") + sub) : ((sub + "_") + kin)));
              var pair = [op, lbl];
              var words = g.slice((c2 + 1)).split("|");
              for (var w = 0; w < words.length; w++) {
                mp[words[w]] = pair;
              }
            }
            return mp;
          }
          function bytesToHex(bytes) {
            /* @dqf:L776 [= MESH] */
            return radix5Port.ops.bytesToHexR5(bytes);
          }
          function hexToBytes(hexStr) {
            /* @dqf:L782 [= MESH] */
            var raw = String((hexStr || "")).trim();
            if (((raw.length >= 2) && (raw.slice(0, 2).toUpperCase() === "0X"))) {
              raw = raw.slice(2);
            }
            var clean = "";
            for (var i = 0; i < raw.length; i++) {
              var c = raw.charCodeAt(i);
              if ((((c <= 32) || (c === 95)) || (c === 160))) {
                continue;
              }
              if (((charFlags(c) & 4) === 0)) {
                throw new Error("Invalid hex wire string.");
              }
              clean = (clean + raw.charAt(i));
            }
            if (((clean.length < 4) || ((clean.length & 1) !== 0))) {
              throw new Error("Invalid hex wire string.");
            }
            var out = new Uint8Array((((clean.length) >>> 0) >>> (1)));
            for (var j = 0; j < out.length; j++) {
              out[j] = parseInt(clean.slice((j * 2), ((j * 2) + 2)), 16);
            }
            return out;
          }
          function crc16CcittSlice(bytes, startIdx) {
            /* @dqf:L810 [= MESH] */
            return radix5Port.ops.crc16CcittSliceR5(bytes, startIdx);
          }
          function computeWireSyndrome16(baseChiral16, tailBytes, startIdx) {
            /* @dqf:L816 [= MESH] */
            return ((((baseChiral16 ^ crc16CcittSlice(tailBytes, startIdx)) & 65535)) >>> 0);
          }
          function isAsciiLetter(c) {
            /* @dqf:L822 [= MESH] */
            return ((charFlags(c) & 2) !== 0);
          }
          function isAsciiDigit(c) {
            /* @dqf:L828 [= MESH] */
            return ((charFlags(c) & 1) !== 0);
          }
          function isWsCode(c) {
            /* @dqf:L834 [= MESH] */
            return ((charFlags(c) & 8) !== 0);
          }
          function lastNonQuoteCode(tok) {
            /* @dqf:L840 [= MESH] */
            var s = String((tok || ""));
            var idx = (s.length - 1);
            var _wbCap_1 = 65536, _wbCnt_1 = 0;
            while ((idx >= 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var c = s.charCodeAt(idx);
              if (((charFlags(c) & 64) !== 0)) {
                idx = (idx - 1);
                continue;
              }
              return c;
            }
            return (-1);
          }
          function hasTrailBreakOrComma(tok) {
            /* @dqf:L856 [= MESH] */
            var c = lastNonQuoteCode(tok);
            return ((c >= 0) && ((charFlags(c) & 48) !== 0));
          }
          function hasTrailClauseBreak(tok) {
            /* @dqf:L863 [= MESH] */
            var c = lastNonQuoteCode(tok);
            return ((c >= 0) && ((charFlags(c) & 16) !== 0));
          }
          function hasTrailComma(tok) {
            /* @dqf:L870 [= MESH] */
            return (lastNonQuoteCode(tok) === 44);
          }
          function hasTrailQuestion(tok, allowSpaceBeforeQuote) {
            /* @dqf:L876 [= MESH] */
            var s = String((tok || ""));
            var idx = (s.length - 1);
            var _wbCap_2 = 4096, _wbCnt_2 = 0;
            while (((idx >= 0) && ((charFlags(s.charCodeAt(idx)) & 64) !== 0))) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              idx = (idx - 1);
            }
            if (allowSpaceBeforeQuote) {
              var _wbCap_3 = 4096, _wbCnt_3 = 0;
              while (((idx >= 0) && ((charFlags(s.charCodeAt(idx)) & 8) !== 0))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                idx = (idx - 1);
              }
            }
            return ((idx >= 0) && (s.charCodeAt(idx) === 63));
          }
          function hasAnyTrailPunct(tok) {
            /* @dqf:L892 [= MESH] */
            var s = String((tok || ""));
            return ((s.length > 0) && ((charFlags(s.charCodeAt((s.length - 1))) & 112) !== 0));
          }
          function splitWordsWs(clean) {
            /* @dqf:L899 [= MESH] */
            if ((!clean)) {
              return [];
            }
            var out = [];
            var i = 0;
            var n = clean.length;
            var _wbCap_4 = 1048576, _wbCnt_4 = 0;
            while ((i < n)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              var _wbCap_5 = 1048576, _wbCnt_5 = 0;
              while (((i < n) && ((charFlags(clean.charCodeAt(i)) & 8) !== 0))) {
                if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                i = (i + 1);
              }
              if ((i >= n)) {
                break;
              }
              var start = i;
              var _wbCap_6 = 1048576, _wbCnt_6 = 0;
              while (((i < n) && ((charFlags(clean.charCodeAt(i)) & 8) === 0))) {
                if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                i = (i + 1);
              }
              out.push(clean.slice(start, i));
            }
            return out;
          }
          function stripPunct(sIn) {
            /* @dqf:L924 [= MESH] */
            var s = String((sIn || ""));
            var lo = 0;
            var hi = s.length;
            var _wbCap_7 = 4096, _wbCnt_7 = 0;
            while (((lo < hi) && ((charFlags(s.charCodeAt(lo)) & 3) === 0))) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              lo = (lo + 1);
            }
            var _wbCap_8 = 4096, _wbCnt_8 = 0;
            while ((hi > lo)) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              var c = s.charCodeAt((hi - 1));
              if ((((((charFlags(c) & 3) !== 0) || (c === 39)) || (c === 8217)) || (c === 45))) {
                break;
              }
              hi = (hi - 1);
            }
            return s.slice(lo, hi);
          }
          function peelPossessive(w) {
            /* @dqf:L943 [= MESH] */
            var n = w.length;
            if ((n >= 2)) {
              var cPrev = w.charCodeAt((n - 2));
              var cLast = w.charCodeAt((n - 1));
              if ((((cPrev === 39) || (cPrev === 8217)) && ((cLast === 115) || (cLast === 83)))) {
                return { "stem": w.slice(0, (n - 2)), "poss": true };
              }
              if ((((n > 3) && ((cPrev === 115) || (cPrev === 83))) && ((cLast === 39) || (cLast === 8217)))) {
                return { "stem": w.slice(0, (n - 1)), "poss": true };
              }
            }
            return { "stem": w, "poss": false };
          }
          function hasAnyPrefix(s, list) {
            /* @dqf:L960 [= MESH] */
            for (var i = 0; i < list.length; i++) {
              var p = list[i];
              if (((s.length >= p.length) && (s.slice(0, p.length) === p))) {
                return true;
              }
            }
            return false;
          }
          function hasAnySuffix(s, list) {
            /* @dqf:L972 [= MESH] */
            for (var i = 0; i < list.length; i++) {
              var sf = list[i];
              if (((s.length >= sf.length) && (s.slice((s.length - sf.length)) === sf))) {
                return true;
              }
            }
            return false;
          }
          function hasAnySubstr(s, list) {
            /* @dqf:L984 [= MESH] */
            for (var i = 0; i < list.length; i++) {
              if ((s.indexOf(list[i]) >= 0)) {
                return true;
              }
            }
            return false;
          }
          function isAllDigits(s) {
            /* @dqf:L995 [= MESH] */
            if ((!s.length)) {
              return false;
            }
            for (var i = 0; i < s.length; i++) {
              if ((!isAsciiDigit(s.charCodeAt(i)))) {
                return false;
              }
            }
            return true;
          }
          function isLikelyAdjectiveOrAdverb(lw) {
            /* @dqf:L1009 [= MESH] */
            if ((isAllDigits(lw) || MODIFIERS[lw])) {
              return true;
            }
            var lexMod = lexPort.ops;
            if (lexMod) {
              var lr = lexMod.resolveCompositional(lw);
              if ((lr.code >= 0)) {
                var ld = lexMod.decode(lr.code);
                return (ld.tap === lexMod.TAP_MOD);
              }
            }
            if (((NOUN_LEX[lw] || VERB_LEX[lw]) || CONNECTORS[lw])) {
              return false;
            }
            if (((lw.indexOf("-") > 0) && hasAnyPrefix(lw, AFFIXES.ADJ_PREFIXES))) {
              return true;
            }
            if (((lw.length >= 6) && hasAnySuffix(lw, AFFIXES.ADJ_SUF6))) {
              return true;
            }
            if (((lw.length >= 5) && hasAnySuffix(lw, AFFIXES.ADJ_SUF5))) {
              return true;
            }
            if ((((lw.length >= 6) && (lw.slice((lw.length - 2)) === "ly")) && (!hasAnySuffix(lw, AFFIXES.LY_NOUNS)))) {
              return true;
            }
            if ((((lw.length >= 7) && ((lw.slice((lw.length - 2)) === "al") || (lw.slice((lw.length - 2)) === "ic"))) && (!hasAnySuffix(lw, AFFIXES.AL_IC_NOUNS)))) {
              return true;
            }
            return false;
          }
          function lookupVerb(lw, prevLw, prevWasPoss, hasPendingMod) {
            /* @dqf:L1044 [= MESH] */
            if (((((((((!lw) || (lw.length < 3)) || prevWasPoss) || CONNECTORS[lw]) || NEG_WORDS[lw]) || COND_WORDS[lw]) || WH_WORDS[lw]) || COLLAB_WORDS[lw])) {
              return null;
            }
            var passiveAux = (((((((((prevLw === "is") || (prevLw === "are")) || (prevLw === "was")) || (prevLw === "were")) || (prevLw === "be")) || (prevLw === "been")) || (prevLw === "being")) || (prevLw === "get")) || (prevLw === "got"));
            if ((DETERMINERS[prevLw] || (hasPendingMod && (!passiveAux)))) {
              return null;
            }
            if ((MODIFIERS[lw] && (!VERB_LEX[lw]))) {
              return null;
            }
            if (VERB_LEX[lw]) {
              if (((KEPT_PREPS[prevLw] && (prevLw !== "to")) && NOUN_LEX[lw])) {
                return null;
              }
              return VERB_LEX[lw];
            }
            if (((lw.length > 4) && (lw.slice((lw.length - 3)) === "ing"))) {
              if (NOUN_LEX[lw]) {
                return null;
              }
              var b1 = lw.slice(0, (lw.length - 3));
              if (VERB_LEX[b1]) {
                return VERB_LEX[b1];
              }
              if (VERB_LEX[(b1 + "e")]) {
                return VERB_LEX[(b1 + "e")];
              }
              if ((((b1.length > 2) && (b1.charAt((b1.length - 1)) === b1.charAt((b1.length - 2)))) && VERB_LEX[b1.slice(0, (b1.length - 1))])) {
                return VERB_LEX[b1.slice(0, (b1.length - 1))];
              }
            }
            if (((lw.length > 4) && (lw.slice((lw.length - 2)) === "ed"))) {
              var b2 = lw.slice(0, (lw.length - 2));
              if (VERB_LEX[b2]) {
                return VERB_LEX[b2];
              }
              if (VERB_LEX[lw.slice(0, (lw.length - 1))]) {
                return VERB_LEX[lw.slice(0, (lw.length - 1))];
              }
              if (((b2.slice((b2.length - 1)) === "i") && VERB_LEX[(b2.slice(0, (b2.length - 1)) + "y")])) {
                return VERB_LEX[(b2.slice(0, (b2.length - 1)) + "y")];
              }
              if ((((b2.length > 2) && (b2.charAt((b2.length - 1)) === b2.charAt((b2.length - 2)))) && VERB_LEX[b2.slice(0, (b2.length - 1))])) {
                return VERB_LEX[b2.slice(0, (b2.length - 1))];
              }
            }
            if ((((!KEPT_PREPS[prevLw]) && (lw.length > 4)) && (lw.slice((lw.length - 2)) === "es"))) {
              if (VERB_LEX[lw.slice(0, (lw.length - 2))]) {
                return VERB_LEX[lw.slice(0, (lw.length - 2))];
              }
              if (((lw.slice((lw.length - 3)) === "ies") && VERB_LEX[(lw.slice(0, (lw.length - 3)) + "y")])) {
                return VERB_LEX[(lw.slice(0, (lw.length - 3)) + "y")];
              }
            }
            if (((((!KEPT_PREPS[prevLw]) && (lw.length > 3)) && (lw.slice((lw.length - 1)) === "s")) && (lw.slice((lw.length - 2)) !== "ss"))) {
              var sStem = lw.slice(0, (lw.length - 1));
              if ((VERB_LEX[sStem] && (!NOUN_LEX[lw]))) {
                return VERB_LEX[sStem];
              }
            }
            return null;
          }
          function lookupNounLex(lw) {
            /* @dqf:L1110 [= MESH] */
            if (NOUN_LEX[lw]) {
              return NOUN_LEX[lw];
            }
            if ((((lw.length > 4) && (lw.slice((lw.length - 3)) === "ies")) && NOUN_LEX[(lw.slice(0, (lw.length - 3)) + "y")])) {
              return NOUN_LEX[(lw.slice(0, (lw.length - 3)) + "y")];
            }
            if ((((lw.length > 4) && (lw.slice((lw.length - 2)) === "es")) && NOUN_LEX[lw.slice(0, (lw.length - 2))])) {
              return NOUN_LEX[lw.slice(0, (lw.length - 2))];
            }
            if (((((lw.length > 3) && (lw.slice((lw.length - 1)) === "s")) && (lw.slice((lw.length - 2)) !== "ss")) && NOUN_LEX[lw.slice(0, (lw.length - 1))])) {
              return NOUN_LEX[lw.slice(0, (lw.length - 1))];
            }
            return null;
          }
          function matchSubstrRule(lw, rules) {
            /* @dqf:L1128 [= MESH] */
            for (var i = 0; i < rules.length; i++) {
              if (hasAnySubstr(lw, rules[i].stems)) {
                return rules[i].pair;
              }
            }
            return null;
          }
          function classifyNoun(lw, isProperOrPoss, isNominalizedAdj, prep, lastVerbOp) {
            /* @dqf:L1139 [= MESH] */
            var direct = lookupNounLex(lw);
            if (direct) {
              return direct;
            }
            if (isNominalizedAdj) {
              return [3, "group_anchor"];
            }
            if (isProperOrPoss) {
              return [3, "agent_anchor"];
            }
            if (((lw.length >= 4) && ((lw.slice((lw.length - 4)) === "tion") || (lw.slice((lw.length - 4)) === "sion")))) {
              var hitT = matchSubstrRule(lw, TION_RULES);
              if (hitT) {
                return hitT;
              }
            }
            if (((lw.length >= 4) && (lw.slice((lw.length - 4)) === "ment"))) {
              var hitM = matchSubstrRule(lw, MENT_RULES);
              if (hitM) {
                return hitM;
              }
            }
            if ((((lw.length >= 3) && (lw.slice((lw.length - 3)) === "ity")) || ((lw.length >= 4) && (lw.slice((lw.length - 4)) === "ness")))) {
              var hitI = matchSubstrRule(lw, ITY_RULES);
              return (hitI || [2, "order_lattice"]);
            }
            if (((lw.length >= 5) && hasAnySuffix(lw, AFFIXES.AGENT_SUF))) {
              return [3, "agent_anchor"];
            }
            if ((prep && PREP_NOUN_ROLE[prep])) {
              return PREP_NOUN_ROLE[prep];
            }
            if (VERB_OBJ_ROLE[lastVerbOp]) {
              return VERB_OBJ_ROLE[lastVerbOp];
            }
            return [3, "state_anchor"];
          }
          function hasFiniteVerbAheadInClause(rawWords, startIdx) {
            /* @dqf:L1180 [= MESH] */
            var Lex = lexPort.ops;
            var lim = Math.min((rawWords.length - 1), (startIdx + 7));
            for (var j = startIdx; j <= lim; j++) {
              var tok = rawWords[j];
              var p = peelPossessive(stripPunct(tok));
              var nlw = p.stem.toLowerCase();
              if (nlw) {
                if ((((((((((((((((((((nlw === "is") || (nlw === "are")) || (nlw === "was")) || (nlw === "were")) || (nlw === "has")) || (nlw === "have")) || (nlw === "had")) || (nlw === "can")) || (nlw === "will")) || (nlw === "shall")) || (nlw === "must")) || (nlw === "should")) || (nlw === "may")) || (nlw === "might")) || (nlw === "could")) || (nlw === "would")) || (nlw === "do")) || (nlw === "does")) || (nlw === "did"))) {
                  return true;
                }
                if (((((!CONNECTORS[nlw]) && (!COND_WORDS[nlw])) && (!NEG_WORDS[nlw])) && (!WH_WORDS[nlw]))) {
                  if (Lex) {
                    var lr = Lex.resolveCompositional(nlw);
                    if ((lr.code >= 0)) {
                      var ld = Lex.decode(lr.code);
                      if ((ld.tap === Lex.TAP_VERB)) {
                        return true;
                      }
                      if ((ld.tap === Lex.TAP_DUAL)) {
                        var prevTok = ((j > 0) ? peelPossessive(stripPunct(rawWords[(j - 1)])).stem.toLowerCase() : "");
                        var nxtTok = (((j + 1) < rawWords.length) ? peelPossessive(stripPunct(rawWords[(j + 1)])).stem.toLowerCase() : "");
                        if (((!DETERMINERS[prevTok]) && ((DETERMINERS[nxtTok] || lr.inflectedVerb) || lr.pluralNoun))) {
                          return true;
                        }
                      }
                    }
                  } else if (VERB_LEX[nlw]) {
                    return true;
                  }
                }
              }
              if (hasTrailBreakOrComma(tok)) {
                return false;
              }
            }
            return false;
          }
          function isNextWordHeadNoun(rawWords, idx, curOrig, curIsPlural, clauseHasVerb, activePrep) {
            /* @dqf:L1225 [= MESH] */
            if (((curIsPlural || hasTrailBreakOrComma(curOrig)) || ((idx + 1) >= rawWords.length))) {
              return false;
            }
            var nxtOrig = rawWords[(idx + 1)];
            var nxtPeel = peelPossessive(stripPunct(nxtOrig));
            if (nxtPeel.poss) {
              return false;
            }
            var nlw = nxtPeel.stem.toLowerCase();
            if (((((((!nlw) || CONNECTORS[nlw]) || NEG_WORDS[nlw]) || COND_WORDS[nlw]) || WH_WORDS[nlw]) || COLLAB_WORDS[nlw])) {
              return false;
            }
            if (isLikelyAdjectiveOrAdverb(nlw)) {
              return false;
            }
            var Lex = lexPort.ops;
            if (Lex) {
              var nRes = Lex.resolveCompositional(nlw);
              if ((nRes.code >= 0)) {
                var nd = Lex.decode(nRes.code);
                if ((((nd.tap === Lex.TAP_MOD) || (nd.tap === Lex.TAP_PHATIC)) || (nd.tap === Lex.TAP_CONN))) {
                  return false;
                }
                if (((nd.tap === Lex.TAP_VERB) || nRes.inflectedVerb)) {
                  return false;
                }
                if ((((!clauseHasVerb) && (!activePrep)) && (nd.tap === Lex.TAP_DUAL))) {
                  var nxtHasBrk = hasTrailBreakOrComma(nxtOrig);
                  var afterLw = (((!nxtHasBrk) && ((idx + 2) < rawWords.length)) ? peelPossessive(stripPunct(rawWords[(idx + 2)])).stem.toLowerCase() : "");
                  if ((afterLw && (DETERMINERS[afterLw] || COLLAB_WORDS[afterLw]))) {
                    return false;
                  }
                  if ((nRes.pluralNoun && (!hasFiniteVerbAheadInClause(rawWords, (idx + 2))))) {
                    return false;
                  }
                }
                return (nd.nounOp >= 1);
              }
            }
            if (lookupNounLex(nlw)) {
              return true;
            }
            return false;
          }
          function hasFollowingNominalHead(rawWords, idx) {
            /* @dqf:L1276 [= MESH] */
            var Lex = lexPort.ops;
            var lim = Math.min((rawWords.length - 1), (idx + 4));
            for (var j = (idx + 1); j <= lim; j++) {
              var tok = rawWords[j];
              var hasBrk = hasTrailBreakOrComma(tok);
              var p = peelPossessive(stripPunct(tok));
              var nlw = p.stem.toLowerCase();
              if ((!nlw)) {
                if (hasBrk) {
                  return false;
                }
                continue;
              }
              if (((((CONNECTORS[nlw] || COND_WORDS[nlw]) || NEG_WORDS[nlw]) || WH_WORDS[nlw]) || COLLAB_WORDS[nlw])) {
                return false;
              }
              if (Lex) {
                var lr = Lex.resolveCompositional(nlw);
                if ((lr.code >= 0)) {
                  var ld = Lex.decode(lr.code);
                  if ((ld.tap === Lex.TAP_MOD)) {
                    if (hasBrk) {
                      return false;
                    }
                    continue;
                  }
                  if (((ld.tap === Lex.TAP_PHATIC) || (ld.tap === Lex.TAP_CONN))) {
                    return false;
                  }
                  if ((ld.tap === Lex.TAP_VERB)) {
                    if ((((((!hasBrk) && lr.inflectedVerb) && (nlw.length >= 2)) && (nlw.slice((nlw.length - 2)) === "ed")) && (j < (idx + 4)))) {
                      continue;
                    }
                    return false;
                  }
                  return true;
                }
              }
              if ((!isLikelyAdjectiveOrAdverb(nlw))) {
                return true;
              }
              if (hasBrk) {
                return false;
              }
            }
            return false;
          }
          function packSyracuseWireD6(ops, baseChiral16, isKinematicStream) {
            /* @dqf:L1327 [= MESH] */
            var hdrLen = ((ops.length & 32767) | (isKinematicStream ? 32768 : 0));
            var bytes = [214, 0, 0, ((((hdrLen) >>> 0) >>> (8)) & 255), (hdrLen & 255)];
            var bitBuf = 0;
            var bitLen = 0;
            for (var i = 0; i < ops.length; i++) {
              bitBuf = ((((bitBuf) | 0) << (3)) | (ops[i] & 7));
              bitLen = (bitLen + 3);
              var _wbCap_9 = 8, _wbCnt_9 = 0;
              while ((bitLen >= 8)) {
                if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                bitLen = (bitLen - 8);
                bytes.push(((((bitBuf) >>> 0) >>> (bitLen)) & 255));
              }
            }
            if ((bitLen > 0)) {
              bytes.push(((((bitBuf) | 0) << ((8 - bitLen))) & 255));
            }
            var tag16 = computeWireSyndrome16(baseChiral16, bytes, 3);
            bytes[1] = ((((tag16) >>> 0) >>> (8)) & 255);
            bytes[2] = (tag16 & 255);
            return ("0x" + bytesToHex(bytes));
          }
          function packRosettaWireD7D8(hdrByte, aTrack, bTrack, baseChiral16, flagsByte, payloadU8) {
            /* @dqf:L1351 [= MESH] */
            var Z = zintPort.ops;
            var bytes = [(hdrByte & 255), 0, 0, (flagsByte & 255)];
            var aEnc = Z.ulebBrick.encode(aTrack);
            var bEnc = Z.ulebBrick.encode(bTrack);
            for (var i = 0; i < aEnc.length; i++) {
              bytes.push(aEnc[i]);
            }
            for (var j = 0; j < bEnc.length; j++) {
              bytes.push(bEnc[j]);
            }
            var pLen = (payloadU8 ? payloadU8.length : 0);
            var lenEnc = Z.ulebBrick.encode(Z.fromNum(pLen));
            for (var k = 0; k < lenEnc.length; k++) {
              bytes.push(lenEnc[k]);
            }
            if ((pLen > 0)) {
              var bLow = bTrack.low32();
              for (var m = 0; m < pLen; m++) {
                var shift = ((m & 3) * 4);
                var mask = ((((((bLow) >>> 0) >>> (shift)) & 90) ^ (Math.imul(m, 17) & 255)) & 255);
                bytes.push(((payloadU8[m] ^ mask) & 255));
              }
            }
            var tag16 = computeWireSyndrome16(baseChiral16, bytes, 3);
            bytes[1] = ((((tag16) >>> 0) >>> (8)) & 255);
            bytes[2] = (tag16 & 255);
            return ("0x" + bytesToHex(bytes));
          }
          function formatZ12CarrierLines(u8, tag16, modeDigitIn, sealVal) {
            /* @dqf:L1383 [= MESH] */
            if (((!u8) || (!u8.length))) {
              return [];
            }
            var tuples = [];
            for (var i = 0; i < u8.length; i += 2) {
              var b0 = (u8[i] & 255);
              var b1 = (((i + 1) < u8.length) ? (u8[(i + 1)] & 255) : 0);
              tuples.push((((("(" + (b0 + (2 * b1))) + ",") + (b0 - b1)) + ")"));
            }
            var lines = [];
            var modeDigit = (((typeof (modeDigitIn)) === "boolean") ? (modeDigitIn ? 1 : 0) : (cleanZero(Math.trunc((modeDigitIn || 0))) & 7));
            for (var base = 0; base < tuples.length; base += 10) {
              var slice = tuples.slice(base, (base + 10));
              var g1 = slice.slice(0, 5).join(" -> ");
              var g2 = slice.slice(5, 10).join(" -> ");
              var body = (g2 ? ((g1 + " : ") + g2) : g1);
              if (((base + 10) >= tuples.length)) {
                lines.push((((((((((("[ \\ " + body) + " : @ (") + u8.length) + ",") + tag16) + ") + (") + modeDigit) + ",") + sealVal) + ") -> # @ (0,0) . ]"));
              } else {
                lines.push((("[ \\ " + body) + " -> \\ $ (0,0) ]"));
              }
            }
            return lines;
          }
          function encodeZeroLetterCarrierLines(u8, tag16, modeDigitIn) {
            /* @dqf:L1411 [= MESH] */
            return formatZ12CarrierLines(u8, tag16, modeDigitIn, 0);
          }
          function computePartitionBps(skinCnt, connCnt, modCnt, kernCnt) {
            /* @dqf:L1417 [= MESH] */
            var tot = (((skinCnt + connCnt) + modCnt) + kernCnt);
            if ((tot <= 0)) {
              return { "skin": 5858, "conn": 2426, "mod": 1005, "kern": 711, "sum": 10000 };
            }
            var sB = truncDivV3((skinCnt * 10000), tot);
            var cB = truncDivV3((connCnt * 10000), tot);
            var mB = truncDivV3((modCnt * 10000), tot);
            var kB = (10000 - ((sB + cB) + mB));
            return { "skin": sB, "conn": cB, "mod": mB, "kern": kB, "sum": (((sB + cB) + mB) + kB) };
          }
          function rosettaResFormatInSkin(skinId) {
            /* @dqf:L1431 [= MESH] */
            var ctx = (this);
            var skOps = skinPort.ops;
            return (skOps ? skOps.formatStream(ctx.seqCodes, ctx.seqSubs, skinId) : ctx.functionalText);
          }
          function rosettaResFormatBareProse(profileId, optVxSpec) {
            /* @dqf:L1439 [= MESH] */
            var ctx = (this);
            var bpObj = ctx._bpInfo;
            return ((bpObj && ((typeof (bpObj.formatInProfile)) === "function")) ? bpObj.formatInProfile(profileId, optVxSpec) : ctx.bareProseText);
          }
          function streamResFormatInSkinEmpty(frameIn) {
            /* @dqf:L1447 [= MESH] */
            return "";
          }
          function streamResFormatInSkin(skinId) {
            /* @dqf:L1453 [= MESH] */
            var ctx = (this);
            var skOps = skinPort.ops;
            return (skOps ? skOps.formatStream(ctx.codes, ctx.subs, skinId) : ctx.classified);
          }
          function encodeTextToRosetta(rawText, railMode, optOpts) {
            /* @dqf:L1461 [= MESH] */
            var Z = zintPort.ops;
            var Naf = nafPort.ops;
            var L02 = l02Port.ops;
            var Lex = lexPort.ops;
            var lzOps = lz62Port.ops;
            var encOpts = ((optOpts && ((typeof (optOpts)) === "object")) ? optOpts : Object.create(null));
            var mode = (railMode || "lz62_bilingual");
            var keepSpeech = (mode !== "syracuse_gate");
            var isKinematicTextRail = (mode === "kinematic_text");
            var isBareProseRail = (mode === "bare_prose");
            var includeText = (((mode === "lz62_bilingual") || isKinematicTextRail) || isBareProseRail);
            var clean = String((rawText || "")).trim();
            var rawU8 = utf8EncodeV3(clean);
            var rawWords = splitWordsWs(clean);
            var isQuestion = hasTrailQuestion(clean, true);
            var firstRaw = (rawWords.length ? peelPossessive(stripPunct(rawWords[0])) : { "stem": "", "poss": false });
            var firstLw = firstRaw.stem.toLowerCase();
            var firstNextLw = (((rawWords.length > 1) && (!hasAnyTrailPunct(rawWords[0]))) ? peelPossessive(stripPunct(rawWords[1])).stem.toLowerCase() : "");
            var firstLexHit = ((((!firstRaw.poss) && (!CONNECTORS[firstLw])) && Lex) ? Lex.classifyInContext("", firstLw, firstNextLw, { "atClauseStart": true }) : null);
            var isImperative = (((!isQuestion) && (!firstRaw.poss)) && ((Boolean(lookupVerb(firstLw, "", false, false)) || Boolean(((firstLexHit && firstLexHit.matched) && (firstLexHit.kind === "verb")))) || (firstLw === "please")));
            var hasNeg = false;
            var hasCond = false;
            var hasCollab = false;
            var visualTokens = [];
            var nouns = [];
            var verbs = [];
            var seq = [];
            var skinCnt = 0;
            var connCnt = 0;
            var modCnt = 0;
            var kernCnt = 0;
            var prevLw = "";
            var prevWasPoss = false;
            var activePrep = "";
            var activeConj = "";
            var lastVerbOp = 0;
            var pendingMod = [];
            var atClauseStart = true;
            var clauseHasVerb = false;
            var subjectSeen = false;
            var inDetNP = false;
            var afterConj = false;
            var inCondSubClause = false;
            var i = 0;
            var _wbCap_10 = 262144, _wbCnt_10 = 0;
            while ((i < rawWords.length)) {
              if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
              var orig = rawWords[i];
              var endsQ = hasTrailQuestion(orig, false);
              var clauseBrk = hasTrailClauseBreak(orig);
              var subComma = hasTrailComma(orig);
              var stripped = stripPunct(orig);
              var peeled = peelPossessive(stripped);
              var w = peeled.stem;
              var isPoss = peeled.poss;
              var lw = w.toLowerCase();
              if ((!w)) {
                if (clauseBrk) {
                  seq.push({ "op": 0, "subRole": 0, "kind": "sep", "label": ";", "kin": ";", "sym": ";" });
                  prevLw = "";
                  prevWasPoss = false;
                  activeConj = "";
                  clauseHasVerb = false;
                  subjectSeen = false;
                  inDetNP = false;
                  afterConj = false;
                  atClauseStart = true;
                }
                i = (i + 1);
                continue;
              }
              if ((keepSpeech && NEG_WORDS[lw])) {
                hasNeg = true;
                modCnt = (modCnt + 1);
                var nLbl = ((lw === "without") ? "without_diverge" : "negate_diverge");
                visualTokens.push({ "raw": orig, "role": "speech", "tag": (("DIVERGE: " + nLbl) + " [-]") });
                verbs.push({ "src": stripped, "kin": "diverge", "role": nLbl, "subRole": 1, "sym": "-", "gen": "(-7,5)" });
                seq.push({ "op": 15, "subRole": 1, "kind": "verb", "kin": "diverge", "label": nLbl, "src": stripped, "sym": "-", "prep": activePrep, "conj": activeConj, "speech": true, "word": lw });
                activePrep = "";
                activeConj = "";
                inDetNP = false;
                afterConj = false;
                prevLw = lw;
                prevWasPoss = false;
                atClauseStart = false;
                if (clauseBrk) {
                  seq.push({ "op": 0, "subRole": 0, "kind": "sep", "label": ";", "kin": ";", "sym": ";" });
                  prevLw = "";
                  clauseHasVerb = false;
                  subjectSeen = false;
                  atClauseStart = true;
                }
                i = (i + 1);
                continue;
              }
              if ((keepSpeech && COND_WORDS[lw])) {
                hasCond = true;
                modCnt = (modCnt + 1);
                var cLbl = ((lw === "unless") ? "unless_interface" : ((lw === "before") ? "before_interface" : ((lw === "after") ? "after_interface" : "if_interface")));
                visualTokens.push({ "raw": orig, "role": "speech", "tag": (("INTERFACE: " + cLbl) + " [|]") });
                nouns.push({ "src": stripped, "kin": "interface", "role": cLbl, "subRole": 3, "sym": "|", "gen": "(12,8)" });
                seq.push({ "op": 9, "subRole": 3, "kind": "noun", "kin": "interface", "label": cLbl, "src": stripped, "sym": "|", "prep": lw, "conj": activeConj, "speech": true, "word": lw });
                prevLw = "";
                prevWasPoss = false;
                activePrep = "";
                activeConj = "";
                pendingMod = [];
                clauseHasVerb = false;
                subjectSeen = false;
                inDetNP = false;
                afterConj = false;
                inCondSubClause = true;
                atClauseStart = false;
                if (clauseBrk) {
                  seq.push({ "op": 0, "subRole": 0, "kind": "sep", "label": ";", "kin": ";", "sym": ";" });
                  inCondSubClause = false;
                  atClauseStart = true;
                }
                i = (i + 1);
                continue;
              }
              if ((keepSpeech && WH_WORDS[lw])) {
                isQuestion = true;
                modCnt = (modCnt + 1);
                visualTokens.push({ "raw": orig, "role": "speech", "tag": (("DAMPER: query_" + lw) + " [?]") });
                verbs.push({ "src": stripped, "kin": "damper", "role": ("query_" + lw), "subRole": 5, "sym": "?", "gen": "(-4,3)" });
                seq.push({ "op": 14, "subRole": 5, "kind": "verb", "kin": "damper", "label": "damper_query", "src": stripped, "sym": "?", "prep": "", "conj": activeConj, "speech": true, "word": lw });
                activeConj = "";
                inDetNP = false;
                afterConj = false;
                prevLw = lw;
                prevWasPoss = false;
                atClauseStart = false;
                i = (i + 1);
                continue;
              }
              if ((keepSpeech && COLLAB_WORDS[lw])) {
                hasCollab = true;
                modCnt = (modCnt + 1);
                var agLbl = COLLAB_WORDS[lw];
                visualTokens.push({ "raw": orig, "role": "speech", "tag": (("ANCHOR: " + agLbl) + " [@]") });
                nouns.push({ "src": stripped, "kin": "anchor", "role": agLbl, "subRole": 1, "sym": "@", "gen": "(17,12)" });
                seq.push({ "op": 3, "subRole": 1, "kind": "noun", "kin": "anchor", "label": agLbl, "src": stripped, "sym": "@", "prep": "", "conj": activeConj, "agency": true });
                subjectSeen = true;
                inDetNP = false;
                afterConj = false;
                activeConj = "";
                prevLw = lw;
                prevWasPoss = false;
                atClauseStart = false;
                i = (i + 1);
                continue;
              }
              var perfOrPassAux = ((((((((((prevLw === "have") || (prevLw === "has")) || (prevLw === "had")) || (prevLw === "is")) || (prevLw === "are")) || (prevLw === "was")) || (prevLw === "were")) || (prevLw === "be")) || (prevLw === "been")) || (prevLw === "being"));
              var rawLexComp = ((((!isPoss) && (!CONNECTORS[lw])) && Lex) ? Lex.resolveCompositional(lw) : null);
              var isEdOrIrregParticiple = ((((lw.length > 4) && (lw.slice((lw.length - 2)) === "ed")) && (((!rawLexComp) || (rawLexComp.code < 0)) || rawLexComp.inflectedVerb)) || Boolean(IRREG_PARTICIPLES[lw]));
              var isParticipleMod = ((((((!isPoss) && (!perfOrPassAux)) && (prevLw !== "to")) && isEdOrIrregParticiple) && hasFollowingNominalHead(rawWords, i)) && ((((inDetNP || DETERMINERS[prevLw]) || KEPT_PREPS[prevLw]) || (lastVerbOp > 0)) || (pendingMod.length > 0)));
              var nextOrig = (((i + 1) < rawWords.length) ? rawWords[(i + 1)] : "");
              var nextHasBrk = hasTrailBreakOrComma(nextOrig);
              var nextLw = ((((!clauseBrk) && (!subComma)) && nextOrig) ? peelPossessive(stripPunct(nextOrig)).stem.toLowerCase() : "");
              var afterNextLw = (((((!clauseBrk) && (!subComma)) && (!nextHasBrk)) && ((i + 2) < rawWords.length)) ? peelPossessive(stripPunct(rawWords[(i + 2)])).stem.toLowerCase() : "");
              var nextLexComp = (((nextLw && (!CONNECTORS[nextLw])) && Lex) ? Lex.resolveCompositional(nextLw) : null);
              var nextLexDesc = ((nextLexComp && (nextLexComp.code >= 0)) ? Lex.decode(nextLexComp.code) : null);
              var nextIsVerb = Boolean((nextLexDesc && ((nextLexDesc.tap === Lex.TAP_VERB) || (((nextLexDesc.tap === Lex.TAP_DUAL) && afterNextLw) && (DETERMINERS[afterNextLw] || COLLAB_WORDS[afterNextLw])))));
              var nextStartsArg = Boolean(((nextLw && (!nextIsVerb)) && ((DETERMINERS[nextLw] || COLLAB_WORDS[nextLw]) || ((((!CONNECTORS[nextLw]) && (!COND_WORDS[nextLw])) && (!NEG_WORDS[nextLw])) && (!WH_WORDS[nextLw])))));
              var activeNPNow = Boolean(((inDetNP || prevWasPoss) || ((pendingMod.length > 0) && (!perfOrPassAux))));
              var lexHit = (((((!isParticipleMod) && (!isPoss)) && (!CONNECTORS[lw])) && Lex) ? Lex.classifyInContext(prevLw, lw, nextLw, { "prevWasPoss": prevWasPoss, "inNounPhrase": activeNPNow, "hasPendingMod": (pendingMod.length > 0), "passiveAux": perfOrPassAux, "atClauseStart": atClauseStart, "subjectSeen": subjectSeen, "clauseHasVerb": clauseHasVerb, "afterConj": afterConj, "nextIsVerb": nextIsVerb, "nextStartsArg": nextStartsArg }) : null);
              if (((lexHit && lexHit.matched) && (lexHit.kind === "verb"))) {
                kernCnt = (kernCnt + 1);
                pendingMod = [];
                var lvOp = lexHit.op;
                var lvName = lexHit.label;
                var lvMeta = ROS_PRIMITIVES[lvOp];
                var lvRaw = (lexHit.consumedNext ? ((orig + " ") + nextOrig) : orig);
                var lvSrc = (lexHit.consumedNext ? ((stripped + " ") + stripPunct(nextOrig)) : stripped);
                if (lexHit.consumedNext) {
                  i = (i + 1);
                  endsQ = hasTrailQuestion(nextOrig, false);
                  clauseBrk = hasTrailClauseBreak(nextOrig);
                  subComma = hasTrailComma(nextOrig);
                }
                visualTokens.push({ "raw": lvRaw, "role": "verb", "tag": (((((lvMeta.kin.toUpperCase() + " (") + lvName) + ") [") + lvMeta.sym) + "]") });
                verbs.push({ "src": lvSrc, "kin": lvMeta.kin, "role": lvName, "subRole": lexHit.subRole, "motionId": lexHit.motionId, "sym": lvMeta.sym, "gen": (((("(" + lvMeta.gen[0]) + ",") + lvMeta.gen[1]) + ")") });
                seq.push({ "op": lvOp, "subRole": lexHit.subRole, "kind": "verb", "kin": lvMeta.kin, "label": lvName, "src": lvSrc, "sym": lvMeta.sym, "prep": activePrep, "conj": activeConj, "commaAfter": subComma, "verbIdx": (verbs.length - 1), "wordIdx": i });
                lastVerbOp = lvOp;
                clauseHasVerb = true;
                inDetNP = false;
                afterConj = false;
                activePrep = "";
                activeConj = "";
                prevLw = lw;
                prevWasPoss = false;
                atClauseStart = false;
                if ((endsQ && keepSpeech)) {
                  seq.push({ "op": 14, "subRole": 5, "kind": "verb", "kin": "damper", "label": "query_latch", "sym": "?", "queryTail": true });
                }
                if (clauseBrk) {
                  seq.push({ "op": 0, "subRole": 0, "kind": "sep", "label": ";", "kin": ";", "sym": ";" });
                  prevLw = "";
                  lastVerbOp = 0;
                  clauseHasVerb = false;
                  subjectSeen = false;
                  atClauseStart = true;
                }
                i = (i + 1);
                continue;
              }
              var vHit = ((isParticipleMod || ((Lex && lexHit) && lexHit.matched)) ? null : lookupVerb(lw, prevLw, (prevWasPoss || activeNPNow), (pendingMod.length > 0)));
              if (vHit) {
                kernCnt = (kernCnt + 1);
                pendingMod = [];
                var vOp = vHit[0];
                var vName = vHit[1];
                var vMeta = ROS_PRIMITIVES[vOp];
                visualTokens.push({ "raw": orig, "role": "verb", "tag": (((((vMeta.kin.toUpperCase() + " (") + vName) + ") [") + vMeta.sym) + "]") });
                verbs.push({ "src": stripped, "kin": vMeta.kin, "role": vName, "subRole": 0, "sym": vMeta.sym, "gen": (((("(" + vMeta.gen[0]) + ",") + vMeta.gen[1]) + ")") });
                seq.push({ "op": vOp, "subRole": 0, "kind": "verb", "kin": vMeta.kin, "label": vName, "src": stripped, "sym": vMeta.sym, "prep": activePrep, "conj": activeConj, "commaAfter": subComma, "verbIdx": (verbs.length - 1), "wordIdx": i });
                lastVerbOp = vOp;
                clauseHasVerb = true;
                inDetNP = false;
                afterConj = false;
                activePrep = "";
                activeConj = "";
                prevLw = lw;
                prevWasPoss = false;
                atClauseStart = false;
                if ((endsQ && keepSpeech)) {
                  seq.push({ "op": 14, "subRole": 5, "kind": "verb", "kin": "damper", "label": "query_latch", "sym": "?", "queryTail": true });
                }
                if (clauseBrk) {
                  seq.push({ "op": 0, "subRole": 0, "kind": "sep", "label": ";", "kin": ";", "sym": ";" });
                  prevLw = "";
                  lastVerbOp = 0;
                  clauseHasVerb = false;
                  subjectSeen = false;
                  atClauseStart = true;
                }
                i = (i + 1);
                continue;
              }
              if (((!isPoss) && CONNECTORS[lw])) {
                connCnt = (connCnt + 1);
                if (DETERMINERS[lw]) {
                  inDetNP = true;
                  afterConj = false;
                } else if (KEPT_PREPS[lw]) {
                  activePrep = lw;
                  inDetNP = false;
                  afterConj = false;
                } else if (((((lw === "while") || (lw === "although")) || (lw === "though")) || (lw === "because"))) {
                  activeConj = lw;
                  inDetNP = false;
                  afterConj = false;
                  clauseHasVerb = false;
                  subjectSeen = false;
                } else if ((((lw === "and") || (lw === "or")) || (lw === "but"))) {
                  activeConj = lw;
                  inDetNP = false;
                  afterConj = true;
                }
                visualTokens.push({ "raw": orig, "role": "skin", "tag": "(-4,3)? connector" });
                prevLw = lw;
                prevWasPoss = false;
                atClauseStart = false;
                if ((endsQ && keepSpeech)) {
                  seq.push({ "op": 14, "subRole": 5, "kind": "verb", "kin": "damper", "label": "query_latch", "sym": "?", "queryTail": true });
                }
                if (clauseBrk) {
                  seq.push({ "op": 0, "subRole": 0, "kind": "sep", "label": ";", "kin": ";", "sym": ";" });
                  prevLw = "";
                  pendingMod = [];
                  activeConj = "";
                  lastVerbOp = 0;
                  clauseHasVerb = false;
                  subjectSeen = false;
                  inDetNP = false;
                  afterConj = false;
                  atClauseStart = true;
                }
                i = (i + 1);
                continue;
              }
              var curIsPluralNoun = Boolean((((lexHit && lexHit.pluralNoun) || (rawLexComp && rawLexComp.pluralNoun)) || ((((((!lexHit) && (lw.length > 3)) && (lw.slice((lw.length - 1)) === "s")) && (lw.slice((lw.length - 2)) !== "ss")) && (lw.slice((lw.length - 2)) !== "us")) && (lw.slice((lw.length - 2)) !== "is"))));
              var likelyMod = ((!isPoss) && ((isParticipleMod || ((lexHit && lexHit.matched) && (lexHit.kind === "mod"))) || isLikelyAdjectiveOrAdverb(lw)));
              var hasHeadAhead = (likelyMod ? hasFollowingNominalHead(rawWords, i) : false);
              var isNounAdjunct = (((!isPoss) && (!likelyMod)) && isNextWordHeadNoun(rawWords, i, orig, curIsPluralNoun, clauseHasVerb, activePrep));
              if (((likelyMod && hasHeadAhead) || isNounAdjunct)) {
                if (isNounAdjunct) {
                  skinCnt = (skinCnt + 1);
                } else {
                  modCnt = (modCnt + 1);
                }
                pendingMod.push(w);
                afterConj = false;
                visualTokens.push({ "raw": orig, "role": (isNounAdjunct ? "skin" : "mod"), "tag": (isNounAdjunct ? "(2,-1)\\ noun adjunct" : "(10,-7)? modifier") });
                prevLw = lw;
                prevWasPoss = false;
                atClauseStart = false;
                i = (i + 1);
                continue;
              }
              if (((lexHit && lexHit.matched) && (lexHit.kind === "phatic"))) {
                connCnt = (connCnt + 1);
                visualTokens.push({ "raw": orig, "role": "skin", "tag": "(-4,3)? phatic pulse" });
                prevLw = lw;
                prevWasPoss = false;
                atClauseStart = false;
                if (clauseBrk) {
                  seq.push({ "op": 0, "subRole": 0, "kind": "sep", "label": ";", "kin": ";", "sym": ";" });
                  prevLw = "";
                  clauseHasVerb = false;
                  subjectSeen = false;
                  inDetNP = false;
                  afterConj = false;
                  atClauseStart = true;
                }
                i = (i + 1);
                continue;
              }
              skinCnt = (skinCnt + 1);
              var hasLexNoun = Boolean(((lexHit && lexHit.matched) && (lexHit.kind === "noun")));
              if ((hasLexNoun || lookupNounLex(lw))) {
                kernCnt = (kernCnt + 1);
              }
              var isUpperCap = (((w.length > 0) && (w.charCodeAt(0) >= 65)) && (w.charCodeAt(0) <= 90));
              var isProperCap = (((!atClauseStart) && isUpperCap) || isPoss);
              var nHit = ((((!isProperCap) && (!(likelyMod && (!hasHeadAhead)))) && hasLexNoun) ? [lexHit.op, lexHit.label, lexHit.subRole] : classifyNoun(lw, isProperCap, (likelyMod && (!hasHeadAhead)), activePrep, lastVerbOp));
              var nOp = nHit[0];
              var nName = nHit[1];
              var nSub = ((nHit[2] !== undefined) ? nHit[2] : ((nName === "agent_anchor") ? 1 : ((nName === "target_anchor") ? 4 : ((nName === "group_anchor") ? 5 : 0))));
              var nMeta = ROS_PRIMITIVES[nOp];
              subjectSeen = true;
              if ((afterConj && (!activePrep))) {
                clauseHasVerb = false;
              }
              inDetNP = isPoss;
              afterConj = false;
              var compSrc = (pendingMod.length ? ((pendingMod.join(" ") + " ") + stripped) : stripped);
              visualTokens.push({ "raw": orig, "role": "noun", "tag": (((((nMeta.kin + " (") + nName) + ") [") + nMeta.sym) + "]") });
              nouns.push({ "src": compSrc, "kin": nMeta.kin, "role": nName, "subRole": nSub, "sym": nMeta.sym, "gen": (((("(" + nMeta.gen[0]) + ",") + nMeta.gen[1]) + ")") });
              seq.push({ "op": nOp, "subRole": nSub, "kind": "noun", "kin": nMeta.kin, "label": nName, "src": stripped, "sym": nMeta.sym, "prep": activePrep, "conj": activeConj, "poss": isPoss, "commaAfter": subComma, "nounIdx": (nouns.length - 1), "wordIdx": i });
              pendingMod = [];
              activePrep = "";
              activeConj = "";
              lastVerbOp = 0;
              prevLw = lw;
              prevWasPoss = isPoss;
              atClauseStart = false;
              if ((endsQ && keepSpeech)) {
                seq.push({ "op": 14, "subRole": 5, "kind": "verb", "kin": "damper", "label": "query_latch", "sym": "?", "queryTail": true });
              }
              if (clauseBrk) {
                seq.push({ "op": 0, "subRole": 0, "kind": "sep", "label": ";", "kin": ";", "sym": ";" });
                prevLw = "";
                prevWasPoss = false;
                clauseHasVerb = false;
                subjectSeen = false;
                inCondSubClause = false;
                atClauseStart = true;
              } else if (subComma) {
                prevLw = "";
                prevWasPoss = false;
                if (inCondSubClause) {
                  inCondSubClause = false;
                  clauseHasVerb = false;
                  subjectSeen = false;
                  atClauseStart = true;
                }
              }
              i = (i + 1);
            }
            var _wbCap_11 = 4096, _wbCnt_11 = 0;
            while (((seq.length > 0) && (seq[(seq.length - 1)].op === 0))) {
              if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
              seq.pop();
            }
            var totalSeqLen = seq.length;
            var capped = seq.slice(0, 64);
            var truncatedOps = Math.max(0, (totalSeqLen - capped.length));
            var cappedNouns = nouns;
            var cappedVerbs = verbs;
            var cappedRawText = clean;
            var cappedWordCount = rawWords.length;
            if ((truncatedOps > 0)) {
              var maxNounIdx = (-1);
              var maxVerbIdx = (-1);
              var maxWordIdx = 0;
              for (var cs = 0; cs < capped.length; cs++) {
                if ((((typeof (capped[cs].nounIdx)) === "number") && (capped[cs].nounIdx > maxNounIdx))) {
                  maxNounIdx = capped[cs].nounIdx;
                }
                if ((((typeof (capped[cs].verbIdx)) === "number") && (capped[cs].verbIdx > maxVerbIdx))) {
                  maxVerbIdx = capped[cs].verbIdx;
                }
                if ((((typeof (capped[cs].wordIdx)) === "number") && (capped[cs].wordIdx > maxWordIdx))) {
                  maxWordIdx = capped[cs].wordIdx;
                }
              }
              cappedNouns = ((maxNounIdx >= 0) ? nouns.slice(0, (maxNounIdx + 1)) : []);
              cappedVerbs = ((maxVerbIdx >= 0) ? verbs.slice(0, (maxVerbIdx + 1)) : []);
              cappedWordCount = Math.min(rawWords.length, (maxWordIdx + 1));
              cappedRawText = rawWords.slice(0, cappedWordCount).join(" ");
            }
            var partBps = computePartitionBps(skinCnt, connCnt, modCnt, kernCnt);
            var speechLabel = (isQuestion ? (hasCollab ? "Collab Query (?)" : "Direct Query (?)") : (isImperative ? "Directive (!)" : (hasCond ? "Conditional Gate (|)" : (hasNeg ? "Negated Guard (!=)" : "Declarative Spec"))));
            var clauses = [[]];
            for (var s = 0; s < capped.length; s++) {
              if ((capped[s].op === 0)) {
                if (clauses[(clauses.length - 1)].length) {
                  clauses.push([]);
                }
              } else {
                clauses[(clauses.length - 1)].push(capped[s]);
              }
            }
            var kinSents = [];
            var funcSents = [];
            var mappedSents = [];
            var dslParts = [];
            var z12BodyLines = [];
            for (var ci = 0; ci < clauses.length; ci++) {
              var cl = clauses[ci];
              if ((!cl.length)) {
                continue;
              }
              var kTokens = [];
              var fTokens = [];
              var mTokens = [];
              var dTokens = [];
              var zTokens = [];
              var qTail = false;
              for (var k = 0; k < cl.length; k++) {
                var it = cl[k];
                if (it.queryTail) {
                  qTail = true;
                  dTokens.push("damper?(?)");
                  zTokens.push("?");
                  continue;
                }
                var pmCur = (ROS_PRIMITIVES[it.op] || ROS_PRIMITIVES[3]);
                var kinWord = pmCur.kin;
                var cleanLbl = it.label.split("_").join(" ");
                var commaTail = (it.commaAfter ? "," : "");
                var conjLead = (it.conj ? (it.conj + " ") : "");
                if ((it.speech || it.agency)) {
                  var spKin = (it.word ? (((((("[" + it.word) + " ") + pmCur.sym) + " ") + kinWord) + "]") : (((("[" + kinWord) + " ") + pmCur.sym) + "]"));
                  kTokens.push((conjLead + spKin));
                  fTokens.push((((conjLead + "[") + cleanLbl) + "]"));
                  mTokens.push((((((((conjLead + "[") + (it.src || cleanLbl)) + "->") + kinWord) + "(") + pmCur.sym) + ")]"));
                  dTokens.push((((kinWord + "(") + pmCur.sym) + ")"));
                  var gm0 = pmCur.gen;
                  zTokens.push(((it.kind === "verb") ? it.sym : (((((it.sym + "(") + gm0[0]) + ",") + gm0[1]) + ")")));
                } else if ((it.kind === "verb")) {
                  var vPrep = (conjLead + ((it.prep === "to") ? "to " : (it.prep ? (it.prep + " ") : "")));
                  kTokens.push(((vPrep + kinWord.toUpperCase()) + commaTail));
                  fTokens.push(((vPrep + cleanLbl.toUpperCase()) + commaTail));
                  mTokens.push((((((((vPrep + (it.src || kinWord)) + "->") + kinWord.toUpperCase()) + "(") + pmCur.sym) + ")") + commaTail));
                  dTokens.push((((kinWord + "(") + pmCur.sym) + ")"));
                  zTokens.push(it.sym);
                } else {
                  var nPrep = (conjLead + (it.prep ? (it.prep + " ") : ""));
                  var possTail = (it.poss ? "'s" : "");
                  kTokens.push((((nPrep + kinWord) + possTail) + commaTail));
                  fTokens.push((((nPrep + cleanLbl) + possTail) + commaTail));
                  mTokens.push((((((((nPrep + (it.src || kinWord)) + "->") + kinWord) + "(") + pmCur.sym) + ")") + commaTail));
                  dTokens.push((((kinWord + "(") + pmCur.sym) + ")"));
                  var gm = pmCur.gen;
                  zTokens.push((((((it.sym + "(") + gm[0]) + ",") + gm[1]) + ")"));
                }
              }
              var endMark = (qTail ? "?" : ".");
              kinSents.push((kTokens.join(" ") + endMark));
              funcSents.push((fTokens.join(" ") + endMark));
              mappedSents.push((mTokens.join(" ") + endMark));
              dslParts.push(dTokens.join(" -> "));
              var segCount = Math.min(4, Math.max(1, zTokens.length));
              var perSeg = truncDivV3(((zTokens.length + segCount) - 1), segCount);
              var segs = [];
              var zc = 0;
              var _wbCap_12 = 64, _wbCnt_12 = 0;
              while ((zc < zTokens.length)) {
                if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
                segs.push(zTokens.slice(zc, (zc + perSeg)).join(" -> "));
                zc = (zc + perSeg);
              }
              z12BodyLines.push((("[ " + segs.slice(0, 4).join(" : ")) + (qTail ? " ? ]" : " . ]")));
            }
            var kinematicText = (kinSents.length ? kinSents.join(" ") : "No kinematic tokens entered.");
            var functionalText = (funcSents.length ? funcSents.join(" ") : "No kinematic tokens entered.");
            var mappedText = (mappedSents.length ? mappedSents.join(" ") : "No kinematic tokens entered.");
            var bpOps = barePort.ops;
            var bpInfo = ((bpOps && ((typeof (bpOps.synthesizeFromRosetta)) === "function")) ? bpOps.synthesizeFromRosetta({ "rawText": cappedRawText, "wordCount": cappedWordCount, "nouns": cappedNouns, "verbs": cappedVerbs, "profile": encOpts.proseProfile, "vxCode12": encOpts.vxCode12, "seedU32": encOpts.vxSeedU32 }) : { "prose": kinematicText, "vxProse": kinematicText, "vxCode12": 0, "vxHex": "", "vxSeedU32": 0, "vxEngagementBps": 0, "tier": ((clean.length > 0) ? 1 : 0), "circuit": "P0", "vessel": "A", "terminal": "T1", "castFlag": 0, "topoMask": 2, "verbCodes": [], "motionCodes": [], "dcBondCenti": 45, "dcStrainCenti": 50, "propHint": "shared tactile anchor", "topologyAddr": "[P0 | Vessel A | T1]", "exclusionFence": [], "motionVerbs": [] });
            var bareProseText = bpInfo.prose;
            var useDualNibble = (mode !== "syracuse_gate");
            var nibbles = (useDualNibble ? Z.Z2 : Z.Z1);
            var rotorA = 1;
            var rotorB = 0;
            var kinVecA = 0;
            var kinVecB = 0;
            var loadOps = 0;
            var reliefOps = 0;
            for (var si = 0; si < capped.length; si++) {
              var opId = (capped[si].op & 15);
              var subId = (useDualNibble ? ((capped[si].subRole || 0) & 15) : 0);
              if (useDualNibble) {
                nibbles = nibbles.shl(8).add(Z.fromNum(((((opId) | 0) << (4)) | subId)));
              } else {
                nibbles = nibbles.shl(4).add(Z.fromNum(opId));
              }
              var gv = ROS_PRIMITIVES[opId].gen;
              if ((opId > 0)) {
                kinVecA = (kinVecA + gv[0]);
                kinVecB = (kinVecB + gv[1]);
                if ((((((opId === 5) || (opId === 6)) || (opId === 8)) || (opId === 9)) || ((opId === 15) && (subId !== 2)))) {
                  loadOps = (loadOps + 2);
                } else if (((((opId === 7) || (opId === 11)) || (opId === 12)) || ((opId === 13) && (subId < 3)))) {
                  loadOps = (loadOps + 1);
                }
                if (((((((opId === 1) || (opId === 10)) || ((opId === 4) && (subId !== 1))) || (opId === 14)) || ((opId === 13) && (subId >= 3))) || ((opId === 15) && (subId === 2)))) {
                  reliefOps = (reliefOps + 2);
                }
              }
              var nextRA = cleanZero((((((rotorA * gv[0]) + ((2 * rotorB) * gv[1]))) % 65537) + 65537) % 65537);
              var nextRB = cleanZero((((((rotorA * gv[1]) + (rotorB * gv[0]))) % 65537) + 65537) % 65537);
              rotorA = nextRA;
              rotorB = nextRB;
              if ((subId > 0)) {
                var sG0 = (subId + 2);
                var sRA = cleanZero((((((rotorA * sG0) + (2 * rotorB))) % 65537) + 65537) % 65537);
                var sRB = cleanZero(((((rotorA + (rotorB * sG0))) % 65537) + 65537) % 65537);
                rotorA = sRA;
                rotorB = sRB;
              }
            }
            var aTrack = nibbles.shl(1).add(Z.Z1);
            var bTrack = Z.fromNum(rotorA).mulSmall(257).add(Z.fromNum(rotorB));
            var normVal = Z.normZ2([aTrack, bTrack]);
            var syr = L02.encodeFull(aTrack, bTrack, false);
            var rev = L02.decodeFull(syr.ops);
            var bijectionOk = (rev.a.eq(aTrack) && rev.b.eq(bTrack));
            var carrierSourceText = (isBareProseRail ? ((clean.length > 0) ? bareProseText : "") : (isKinematicTextRail ? ((clean.length > 0) ? kinematicText : "") : clean));
            var carrierSourceU8 = utf8EncodeV3(carrierSourceText);
            var lzInfo = { "compressed": false, "dict": [], "body": carrierSourceText, "savedBytes": 0 };
            var payloadU8 = null;
            if ((includeText && (carrierSourceText.length > 0))) {
              lzInfo = lzOps.pack(carrierSourceText);
              payloadU8 = utf8EncodeV3(lzInfo.body);
            }
            var textModeFlags = (isBareProseRail ? 128 : (isKinematicTextRail ? 160 : (includeText ? 32 : 0)));
            var flagsByte = (((((((isQuestion ? 1 : 0) | (isImperative ? 2 : 0)) | (hasNeg ? 4 : 0)) | (hasCond ? 8 : 0)) | (hasCollab ? 16 : 0)) | (lzInfo.compressed ? 64 : 0)) | textModeFlags);
            var baseChiral16 = Naf.tag16(aTrack, bTrack);
            var hexWire = ((mode === "syracuse_gate") ? packSyracuseWireD6(syr.ops, baseChiral16, true) : packRosettaWireD7D8((includeText ? 216 : 215), aTrack, bTrack, baseChiral16, flagsByte, payloadU8));
            var wBytesOut = hexToBytes(hexWire);
            var tag16 = ((((((wBytesOut[1]) | 0) << (8)) | wBytesOut[2])) >>> 0);
            var preloadUsed = (((capped.length === 0) || (rawWords.length === 0)) ? 0 : loadOps);
            var preloadCap = (((capped.length === 0) || (rawWords.length === 0)) ? 1 : Math.max(1, (cleanZero(Math.trunc(((rawWords.length * 3)) / 2)) + reliefOps)));
            var preloadBps = ((preloadUsed <= 0) ? 0 : Math.min(10000, truncDivV3(((preloadUsed * 10000) + cleanZero(Math.trunc((preloadCap) / 2))), preloadCap)));
            var pllOps = s20Port.ops;
            var l12Info = null;
            var arrowCh = String.fromCharCode(8658);
            var bulletCh = String.fromCharCode(8226);
            if ((preloadUsed <= 0)) {
              l12Info = { "band": 0, "sym": "\\-$->#0", "label": (("#@(0,0) [0 bps] " + arrowCh) + " \\-$->#0 (Datum Equilibrium)"), "preloadBps": 0, "kinVec": [0, 0] };
            } else if ((pllOps && ((typeof (pllOps.evaluateL12Preload)) === "function"))) {
              var rawL12 = pllOps.evaluateL12Preload(preloadUsed, preloadCap);
              l12Info = { "band": rawL12.band, "sym": rawL12.sym, "label": (((((((((rawL12.label + " ") + bulletCh) + " ") + preloadBps) + " bps (") + preloadUsed) + "/") + preloadCap) + ")"), "preloadBps": preloadBps, "kinVec": [kinVecA, kinVecB] };
            } else {
              l12Info = { "band": 0, "sym": "\\-$->#0", "label": (((("L12 Nominal " + bulletCh) + " ") + preloadBps) + " bps"), "preloadBps": preloadBps, "kinVec": [kinVecA, kinVecB] };
            }
            var z12Lines = [];
            if ((keepSpeech && (clean.length > 0))) {
              var lead = (isQuestion ? "?" : (isImperative ? "!" : "_"));
              var ag = (hasCollab ? "8' == (0,0) == &," : "1 = _ (0,0)");
              var ng = (hasNeg ? " & != (0,0)" : "");
              z12Lines.push(((((((((((("[ " + lead) + " (") + rawWords.length) + ",") + tag16) + ") * (2,0) : ") + ag) + ng) + " => # 0 ") + (isQuestion ? "?" : ".")) + " ]"));
            }
            for (var zb = 0; zb < z12BodyLines.length; zb++) {
              z12Lines.push(z12BodyLines[zb]);
            }
            if (((includeText && payloadU8) && (payloadU8.length > 0))) {
              var cModeDigit = (((lzInfo.compressed ? 1 : 0) | (isKinematicTextRail ? 2 : 0)) | (isBareProseRail ? 4 : 0));
              var cLines = encodeZeroLetterCarrierLines(payloadU8, tag16, cModeDigit);
              for (var clI = 0; clI < cLines.length; clI++) {
                z12Lines.push(cLines[clI]);
              }
            }
            if ((!z12Lines.length)) {
              z12Lines.push("[ (0,0) == 0 => # @ (0,0) . ]");
            }
            var seqCodes = [];
            var seqSubs = [];
            for (var qIdx = 0; qIdx < capped.length; qIdx++) {
              seqCodes.push((capped[qIdx].op & 15));
              seqSubs.push((useDualNibble ? ((capped[qIdx].subRole || 0) & 15) : 0));
            }
            return { "mode": mode, "isKinematicTextRail": isKinematicTextRail, "isBareProseRail": isBareProseRail, "speechLabel": speechLabel, "flagsByte": flagsByte, "rawText": clean, "carrierSourceText": carrierSourceText, "carrierSourceByteLen": carrierSourceU8.length, "wordCount": rawWords.length, "rawByteLen": rawU8.length, "payloadByteLen": (payloadU8 ? payloadU8.length : 0), "lzInfo": lzInfo, "partBps": partBps, "visualTokens": visualTokens, "nouns": cappedNouns, "verbs": cappedVerbs, "totalSeqLen": totalSeqLen, "cappedSeqLen": capped.length, "truncatedOps": truncatedOps, "seqCodes": seqCodes, "seqSubs": seqSubs, "formatInSkin": rosettaResFormatInSkin, "kinematicText": kinematicText, "functionalText": functionalText, "mappedText": mappedText, "bareProseText": bareProseText, "vxProseText": (bpInfo.vxProse || bareProseText), "bareProse": { "text": bareProseText, "vxProse": (bpInfo.vxProse || bareProseText), "vxCode12": (bpInfo.vxCode12 || 0), "vxHex": (bpInfo.vxHex || ""), "vxSeedU32": (bpInfo.vxSeedU32 || 0), "vxEngagementBps": (bpInfo.vxEngagementBps || 0), "circuit": (bpInfo.circuit || "P0"), "vessel": (bpInfo.vessel || "A"), "terminal": (bpInfo.terminal || "T1"), "castFlag": (bpInfo.castFlag || 0), "topoMask": (bpInfo.topoMask || 2), "motionCodes": ((bpInfo.motionCodes || bpInfo.verbCodes) || []), "dcBondCenti": ((bpInfo.dcBondCenti !== undefined) ? bpInfo.dcBondCenti : 45), "dcStrainCenti": ((bpInfo.dcStrainCenti !== undefined) ? bpInfo.dcStrainCenti : 50), "propHint": (bpInfo.propHint || "shared tactile anchor") }, "_bpInfo": (bpInfo || null), "formatBareProse": rosettaResFormatBareProse, "topologyAddr": bpInfo.topologyAddr, "exclusionFence": bpInfo.exclusionFence, "bareMotionVerbs": bpInfo.motionVerbs, "bareTier": bpInfo.tier, "dslText": (dslParts.length ? dslParts.join(" ; ") : String.fromCharCode(8212)), "aTrack": aTrack, "bTrack": bTrack, "normVal": normVal, "syr": syr, "bijectionOk": bijectionOk, "tag16": tag16, "tagHex": tag16.toString(16).toUpperCase().padStart(4, "0"), "hexWire": hexWire, "wireByteLen": wBytesOut.length, "kinVec": [cleanZero(kinVecA), cleanZero(kinVecB)], "preloadUsed": preloadUsed, "preloadCap": preloadCap, "preloadBps": preloadBps, "l12Info": l12Info, "z12Packet": z12Lines.join("\n") };
          }
          function decodeKinematicStreamFromAB(aIn, bIn, optSkin) {
            /* @dqf:L2278 [= MESH] */
            var Z = zintPort.ops;
            var Lex = lexPort.ops;
            var a = Z.from(aIn);
            var b = Z.from(bIn);
            if (((!a.isOdd()) || a.le(Z.Z1))) {
              return { "phaseVerified": false, "codes": [], "subs": [], "dsl": "", "functional": "", "kinematic": "", "classified": "", "skinned": "", "formatInSkin": streamResFormatInSkinEmpty };
            }
            var nibbles = a.shr(1);
            var bl = nibbles.bitLength();
            var rem4 = (bl & 3);
            var codes = [];
            var subs = [];
            var Z3 = Z.fromNum(3);
            if ((rem4 === 2)) {
              var _wbCap_13 = 4096, _wbCnt_13 = 0;
              while (nibbles.gt(Z3)) {
                if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                var byte8 = (nibbles.low32() & 255);
                codes.push(((((byte8) >>> 0) >>> (4)) & 15));
                subs.push((byte8 & 15));
                nibbles = nibbles.shr(8);
              }
              if ((!nibbles.eq(Z.Z2))) {
                return { "phaseVerified": false, "codes": [], "subs": [], "dsl": "", "functional": "", "kinematic": "", "classified": "" };
              }
            } else if ((rem4 === 1)) {
              var _wbCap_14 = 4096, _wbCnt_14 = 0;
              while (nibbles.gt(Z.Z1)) {
                if (++_wbCnt_14 > _wbCap_14) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_14); }
                codes.push((nibbles.low32() & 15));
                subs.push(0);
                nibbles = nibbles.shr(4);
              }
            } else {
              return { "phaseVerified": false, "codes": [], "subs": [], "dsl": "", "functional": "", "kinematic": "", "classified": "" };
            }
            codes.reverse();
            subs.reverse();
            var rA = 1;
            var rB = 0;
            var dslItems = [];
            var funcItems = [];
            var classItems = [];
            for (var i = 0; i < codes.length; i++) {
              var opId = codes[i];
              var subId = subs[i];
              var pm = (ROS_PRIMITIVES[opId] || ROS_PRIMITIVES[0]);
              var gv = pm.gen;
              var nA = cleanZero((((((rA * gv[0]) + ((2 * rB) * gv[1]))) % 65537) + 65537) % 65537);
              var nB = cleanZero((((((rA * gv[1]) + (rB * gv[0]))) % 65537) + 65537) % 65537);
              rA = nA;
              rB = nB;
              if ((subId > 0)) {
                var sG0 = (subId + 2);
                var sA = cleanZero((((((rA * sG0) + (2 * rB))) % 65537) + 65537) % 65537);
                var sB = cleanZero(((((rA + (rB * sG0))) % 65537) + 65537) % 65537);
                rA = sA;
                rB = sB;
              }
              if ((opId === 0)) {
                dslItems.push(";");
                funcItems.push(";");
                classItems.push(";");
              } else {
                var kLbl = (pm.kin || pm.canon);
                var gloss = ((Lex && (rem4 === 2)) ? Lex.reverseGloss(opId, subId) : ((pm.kind === "verb") ? kLbl.toUpperCase() : kLbl));
                var roleTag = ((Lex && (rem4 === 2)) ? Lex.subRoleLabel(opId, subId) : kLbl);
                dslItems.push((((roleTag + "(") + pm.sym) + ")"));
                funcItems.push(((pm.kind === "verb") ? kLbl.toUpperCase() : kLbl.split("_").join(" ")));
                classItems.push(((pm.kind === "verb") ? gloss : (((("[" + gloss) + " ") + pm.sym) + "]")));
              }
            }
            var expB = Z.fromNum(rA).mulSmall(257).add(Z.fromNum(rB));
            var kinJoined = funcItems.join(" ").split(" ;").join(";");
            var clsJoined = classItems.join(" ").split(" ;").join(";");
            var skOps0 = skinPort.ops;
            var skinText = (skOps0 ? skOps0.formatStream(codes, subs, (optSkin || "rosetta")) : clsJoined);
            return { "phaseVerified": expB.eq(b), "dualNibble": (rem4 === 2), "codes": codes, "subs": subs, "dsl": dslItems.join(" -> ").split("-> ; ->").join(" ; "), "functional": kinJoined, "kinematic": kinJoined, "classified": clsJoined, "skinned": skinText, "formatInSkin": streamResFormatInSkin };
          }
          function decodeUlebNum(bytes, pos) {
            /* @dqf:L2380 [= MESH] */
            var p = (pos || 0);
            var val = 0;
            var mult = 1;
            var _wbCap_15 = 16, _wbCnt_15 = 0;
            while (true) {
              if (++_wbCnt_15 > _wbCap_15) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_15); }
              if ((p >= bytes.length)) {
                throw new Error("Truncated ULEB128");
              }
              var b = bytes[p];
              p = (p + 1);
              val = (val + ((b & 127) * mult));
              if (((b & 128) === 0)) {
                return [val, p];
              }
              mult = (mult * 128);
            }
            return [val, p];
          }
          function decodeSuiteFrameBytes(blob) {
            /* @dqf:L2401 [= MESH] */
            var Z = zintPort.ops;
            var Naf = nafPort.ops;
            if ((((blob.length >= 4) && (blob[0] === 3)) && (blob[(blob.length - 1)] === 158))) {
              var m1 = decodeUlebNum(blob, 1);
              var m2 = decodeUlebNum(blob, m1[1]);
              if (((m1[0] === 1) && (m2[1] === (blob.length - 1)))) {
                var expP = (m2[0] + 2);
                return { "kind": "Suite_Mersenne_Mode3(0x03)", "tag16": 926, "a": Z.fromNum(expP), "b": Z.Z1, "norm": Z.fromNum(expP), "summary": (((((("Mersenne Mode-3 Exponent Wire: M_" + expP) + " = 2^") + expP) + " - 1 (") + blob.length) + " B wire)") };
              }
            }
            if ((blob.length < 5)) {
              throw new Error("Frame shorter than 5 bytes.");
            }
            var tag16 = ((((blob[0]) | 0) << (8)) | blob[1]);
            var hdr = blob[2];
            var u1 = decodeUlebNum(blob, 3);
            var p1 = u1[0];
            var u2 = decodeUlebNum(blob, u1[1]);
            var p2 = u2[0];
            if ((u2[1] !== blob.length)) {
              throw new Error("Trailing bytes in suite descriptor.");
            }
            if ((hdr === 64)) {
              if (((p1 < 8) || (p1 > 131072))) {
                throw new Error("Out-of-range 0x40 Proth exponent.");
              }
              var kP = ((tag16 !== 54529) ? (513 + (2 * p2)) : p2);
              if ((tag16 !== 54529)) {
                var expT = Naf.tag16(kP, p1);
                if ((expT === 54529)) {
                  expT = 54531;
                }
                if ((expT !== tag16)) {
                  throw new Error("0x40 Proth Chiral16 mismatch.");
                }
              }
              var nProth = Z.fromNum(kP).shl(p1).add(Z.Z1);
              return { "kind": "Proth_0x40", "tag16": tag16, "a": Z.fromNum(kP), "b": Z.fromNum(p1), "norm": nProth, "summary": (((((("Proth Prime Frame: " + kP) + " * 2^") + p1) + " + 1 (") + nProth.bitLength()) + " bits)") };
            }
            if (((hdr >= 68) && (hdr <= 77))) {
              if ((((p1 < 4) || (p1 > 65536)) || (p2 < 1))) {
                throw new Error("Out-of-range L05 Pell exponent.");
              }
              var rIdx = (hdr - 68);
              var aR = L05_AR_SUITE[rIdx];
              var bR = L05_BR_SUITE[rIdx];
              var aL = Z.fromNum((3 * p2)).shl(p1).add(Z.fromNum(aR));
              var bL = Z.fromNum(bR);
              if ((Naf.tag16(aL, bL) !== tag16)) {
                throw new Error("Rosetta L05 Chiral16 mismatch.");
              }
              var nL = Z.normZ2([aL, bL]);
              return { "kind": ("Rosetta_L05_0x" + hdr.toString(16)), "tag16": tag16, "a": aL, "b": bL, "norm": nL, "summary": (((((("Rosetta L05 10-Rail Pell Frame (q=" + p2) + ", m=") + p1) + ", ") + nL.bitLength()) + " bits)") };
            }
            if ((hdr === 56)) {
              if (((p1 < 1) || (p1 > 32768))) {
                throw new Error("Out-of-range 0x38 exponent.");
              }
              var k38 = (513 + (2 * p2));
              var Y = Z.fromNum(k38).shl(p1);
              var y2 = Y.sqr();
              var y3 = y2.mul(Y);
              var y4 = y2.sqr();
              var y5 = y4.mul(Y);
              var y6 = y4.mul(y2);
              var u3 = y6.add(y4).add(y2).add(Z.Z1);
              var v3 = y5.add(y3).add(Y);
              if ((Naf.tag16(u3, v3) !== tag16)) {
                throw new Error("0x38 RevTape Ba3 Chiral16 mismatch.");
              }
              var n3 = Z.normZ2([u3, v3]);
              return { "kind": "RevTape_Ba3_0x38", "tag16": tag16, "a": u3, "b": v3, "norm": n3, "summary": (((((("S39 Reverse B(a)^(-3) Solinas Frame (" + k38) + "*2^") + p1) + ", ") + n3.bitLength()) + " bits)") };
            }
            if ((hdr === 55)) {
              if (((p1 < 1) || (p1 > 32768))) {
                throw new Error("Out-of-range 0x37 exponent.");
              }
              var k12 = (513 + (2 * p2));
              var Y12 = Z.fromNum(k12).shl(p1);
              var q2 = Y12.sqr();
              var q4 = q2.sqr();
              var q6 = q4.mul(q2);
              var q8 = q4.sqr();
              var q10 = q8.mul(q2);
              var q12 = q8.mul(q4);
              var q14 = q12.mul(q2);
              var q16 = q8.sqr();
              var trA = q16.add(q14).add(q12.shl(1)).add(q10.mulSmall(3)).add(q8.mulSmall(3)).add(q6.mulSmall(3)).add(q4.shl(1)).add(q2).add(Z.Z1);
              var trB = q14.add(q12).add(q10.shl(1)).add(q8.shl(1)).add(q6.shl(1)).add(q4.shl(1)).add(q2).add(Z.Z1).mul(Y12);
              if ((Naf.tag16(trA, trB) !== tag16)) {
                throw new Error("0x37 Phi120 Chiral16 mismatch.");
              }
              var n120 = Z.normZ2([trA, trB]);
              return { "kind": "Pentadecet_Phi120_0x37", "tag16": tag16, "a": trA, "b": trB, "norm": n120, "summary": (((((("S26 Pentadecet Phi_120 Frame (" + k12) + "*2^") + p1) + ", ") + n120.bitLength()) + " bits)") };
            }
            if ((hdr === 54)) {
              if (((p1 < 1) || (p1 > 32768))) {
                throw new Error("Out-of-range 0x36 exponent.");
              }
              var k40 = (513 + (2 * p2));
              var Y40 = Z.fromNum(k40).shl(p1);
              var w2 = Y40.sqr();
              var w4 = w2.sqr();
              var w6 = w4.mul(w2);
              var w7 = w6.mul(Y40);
              var w8 = w4.sqr();
              var a40 = w8.add(w6).sub(w4).add(w2).add(Z.Z1);
              var b40 = w7.add(Y40);
              if ((Naf.tag16(a40, b40) !== tag16)) {
                throw new Error("0x36 Phi40 Chiral16 mismatch.");
              }
              var n40 = Z.normZ2([a40, b40]);
              return { "kind": "SilverGolden_Phi40_0x36", "tag16": tag16, "a": a40, "b": b40, "norm": n40, "summary": (((((("S26 Silver-Golden Phi_40 Frame (" + k40) + "*2^") + p1) + ", ") + n40.bitLength()) + " bits)") };
            }
            if (((hdr >= 48) && (hdr <= 53))) {
              var YS = null;
              if ((hdr === 48)) {
                if (((p1 < 2) || (p1 > 4096))) {
                  throw new Error("Out-of-range 0x30 exponent.");
                }
                YS = Z.shl1((p1 - 1)).add(Z.fromNum((2 + (p2 * 2))));
              } else if (((hdr === 50) || (hdr === 51))) {
                var sqT = ((hdr === 50) ? 4 : 6);
                if (((p1 < 1) || (p1 > (((4096) | 0) >> (sqT))))) {
                  throw new Error("Out-of-range 0x32/0x33 exponent.");
                }
                YS = Z.shl1(p1).add(Z.fromNum((2 + (p2 * 2))));
                for (var it1 = 0; it1 < sqT; it1++) {
                  YS = YS.sqr();
                }
              } else {
                var mSol = ((hdr === 49) ? 0 : ((hdr === 52) ? 4 : 6));
                if (((p1 < 1) || (p1 > (((4096) | 0) >> (mSol))))) {
                  throw new Error("Out-of-range Solinas exponent.");
                }
                var kB = ((hdr === 49) ? 513 : 3);
                YS = Z.fromNum((kB + (2 * p2))).shl(p1);
                for (var it2 = 0; it2 < mSol; it2++) {
                  YS = YS.sqr();
                }
              }
              var s2 = YS.sqr();
              var s3 = s2.mul(YS);
              var s4 = s2.sqr();
              var aS = s4.add(s2).add(Z.Z1);
              var bS = s3.add(YS);
              if ((Naf.tag16(aS, bS) !== tag16)) {
                throw new Error("Cyclotomic Chiral16 mismatch.");
              }
              var nS = Z.normZ2([aS, bS]);
              return { "kind": ("Cyclotomic_0x" + hdr.toString(16)), "tag16": tag16, "a": aS, "b": bS, "norm": nS, "summary": (((("Cyclotomic Solinas Frame 0x" + hdr.toString(16)) + " (") + nS.bitLength()) + " bits)") };
            }
            if (((hdr === 32) || (hdr === 33))) {
              if (((p1 < 16) || (p1 > 131072))) {
                throw new Error("Out-of-range 0x20/0x21 Rim target_bits.");
              }
              var halfB = (((p1) >>> 0) >>> (1));
              var kGen = (halfB - 1);
              var aRm = ((hdr === 33) ? Z.shl1((kGen + 1)).sub(Z.Z1) : Z.shl1((kGen + 1)).add(Z.Z1));
              var bRm = Z.shl1(kGen).sub(Z.fromNum(p2));
              if (((bRm.le(Z.Z0) || bRm.shl(1).ge(aRm)) || (!Z.gcd(aRm, bRm).eq(Z.Z1)))) {
                throw new Error("Non-canonical 15:8 Rim Track.");
              }
              if ((Naf.tag16(aRm, bRm) !== tag16)) {
                throw new Error("15:8 Rim Chiral16 mismatch.");
              }
              var nRm = Z.normZ2([aRm, bRm]);
              return { "kind": ((hdr === 33) ? "Rim158_Mersenne_0x21" : "Rim158_Fermat_0x20"), "tag16": tag16, "a": aRm, "b": bRm, "norm": nRm, "summary": (((("15:8 Rim Frame (" + nRm.bitLength()) + " bits, t=") + p2) + ")") };
            }
            throw new Error(("Unsupported wire header 0x" + hdr.toString(16).toUpperCase()));
          }
          function registerFrame(hdrByte, codecObj) {
            /* @dqf:L2633 [= MESH] */
            WIRE_STATE.customFrames[(hdrByte & 255)] = codecObj;
          }
          function unpackAnyWireBytes(bytes) {
            /* @dqf:L2639 [= MESH] */
            var Z = zintPort.ops;
            var Naf = nafPort.ops;
            var L02 = l02Port.ops;
            var lzOps = lz62Port.ops;
            if (((!bytes) || (bytes.length < 4))) {
              throw new Error("Wire too short.");
            }
            var hdr = bytes[0];
            if (WIRE_STATE.customFrames[hdr]) {
              return WIRE_STATE.customFrames[hdr].decode(bytes);
            }
            if ((hdr === 214)) {
              if ((bytes.length < 5)) {
                throw new Error("0xD6 wire < 5 bytes.");
              }
              var tag0 = ((((bytes[1]) | 0) << (8)) | bytes[2]);
              var rawHdrLen = ((((bytes[3]) | 0) << (8)) | bytes[4]);
              var hasStreamFlag = ((rawHdrLen & 32768) !== 0);
              var gateLen = (rawHdrLen & 32767);
              var neededBytes = (5 + cleanZero(Math.trunc((((gateLen * 3) + 7)) / 8)));
              if ((((gateLen <= 0) || (gateLen > 16384)) || (neededBytes !== bytes.length))) {
                throw new Error("Invalid 0xD6 gate count or frame length.");
              }
              var ops = [];
              var bitBuf = 0;
              var bitLen = 0;
              for (var i = 5; i < bytes.length; i++) {
                if ((ops.length >= gateLen)) {
                  break;
                }
                bitBuf = ((((bitBuf) | 0) << (8)) | bytes[i]);
                bitLen = (bitLen + 8);
                var _wbCap_16 = 8, _wbCnt_16 = 0;
                while (((bitLen >= 3) && (ops.length < gateLen))) {
                  if (++_wbCnt_16 > _wbCap_16) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_16); }
                  bitLen = (bitLen - 3);
                  var gOp = ((((bitBuf) >>> 0) >>> (bitLen)) & 7);
                  if (((ops.length < (gateLen - 1)) && (gOp > 4))) {
                    throw new Error((("Illegal interior opcode P" + gOp) + " in canonical L02 0xD6 stream."));
                  }
                  ops.push(gOp);
                }
              }
              if (((bitLen > 0) && ((bitBuf & ((((1) | 0) << (bitLen)) - 1)) !== 0))) {
                throw new Error("Corrupted trailing padding bit in 0xD6 wire.");
              }
              if ((ops[(ops.length - 1)] !== 7)) {
                throw new Error("Missing terminal P7 (#@(0,0)) sentinel.");
              }
              var dec0 = L02.decodeFull(ops);
              if ((!dec0.s38Canonical)) {
                throw new Error("S38 Zone-II' non-canonical contraction fold in 0xD6 wire.");
              }
              var stream0 = decodeKinematicStreamFromAB(dec0.a, dec0.b);
              if ((hasStreamFlag && (!stream0.phaseVerified))) {
                throw new Error("Fermat-65537 Z[sqrt(2)] phase rotor mismatch on 0xD6 stream.");
              }
              var calcTag0 = computeWireSyndrome16(Naf.tag16(dec0.a, dec0.b), bytes, 3);
              if ((calcTag0 !== tag0)) {
                throw new Error((((("0xD6 Chiral16 mismatch (wire #" + tag0.toString(16).toUpperCase().padStart(4, "0")) + " != calc #") + calcTag0.toString(16).toUpperCase().padStart(4, "0")) + ")."));
              }
              return { "frameKind": "0xD6 (L02 3-Bit Gate-Walk Wire)", "tag16": tag0, "flags": (hasStreamFlag ? 1 : 0), "a": dec0.a, "b": dec0.b, "opsCount": ops.length, "exactText": null, "stream": stream0, "suiteSummary": null };
            }
            if (((hdr === 215) || (hdr === 216))) {
              if ((bytes.length < 6)) {
                throw new Error("0xD7/0xD8 wire < 6 bytes.");
              }
              var tag1 = ((((bytes[1]) | 0) << (8)) | bytes[2]);
              var flags = bytes[3];
              var da = Z.ulebBrick.decodeAt(bytes, 4);
              var db = Z.ulebBrick.decodeAt(bytes, da.next);
              var dLen = Z.ulebBrick.decodeAt(bytes, db.next);
              var pLen = dLen.val.toNumber();
              if (((pLen < 0) || ((dLen.next + pLen) !== bytes.length))) {
                throw new Error("0xD7/0xD8 payload byte length mismatch.");
              }
              var aT = da.val;
              var bT = db.val;
              var stream1 = decodeKinematicStreamFromAB(aT, bT);
              if ((!stream1.phaseVerified)) {
                throw new Error("Fermat-65537 Z[sqrt(2)] phase rotor mismatch.");
              }
              var calcTag1 = computeWireSyndrome16(Naf.tag16(aT, bT), bytes, 3);
              if ((calcTag1 !== tag1)) {
                throw new Error((((("Chiral16 syndrome mismatch (wire #" + tag1.toString(16).toUpperCase().padStart(4, "0")) + " != calc #") + calcTag1.toString(16).toUpperCase().padStart(4, "0")) + ")."));
              }
              var exactText = null;
              if ((pLen > 0)) {
                var payloadU8 = new Uint8Array(pLen);
                var bLow = bT.low32();
                for (var m = 0; m < pLen; m++) {
                  var shift = ((m & 3) * 4);
                  var mask = ((((((bLow) >>> 0) >>> (shift)) & 90) ^ (Math.imul(m, 17) & 255)) & 255);
                  payloadU8[m] = ((bytes[(dLen.next + m)] ^ mask) & 255);
                }
                var packedStr = utf8DecodeV3(payloadU8, true);
                exactText = lzOps.unpack(packedStr, ((flags & 64) !== 0));
              }
              var syr1 = L02.encodeFull(aT, bT, false);
              var isKinCarrier = ((hdr === 216) && ((flags & 160) === 160));
              var isBareCarrier = ((hdr === 216) && ((flags & 160) === 128));
              var fKind1 = ((hdr === 216) ? (isBareCarrier ? (((flags & 64) !== 0) ? "0xD8-B (Blind Bare-Prose LZ62 Wire)" : "0xD8-B (Blind Bare-Prose UTF-8 Wire)") : (isKinCarrier ? (((flags & 64) !== 0) ? "0xD8-K (Kinematic Noun-Verb LZ62 Wire)" : "0xD8-K (Kinematic Noun-Verb UTF-8 Wire)") : (((flags & 64) !== 0) ? "0xD8 (Lossless DQF-LZ62 Bilingual)" : "0xD8 (Lossless UTF-8 Bilingual)"))) : "0xD7 (Compact 4-Bit Kinematic Nouns & Verbs)");
              return { "frameKind": fKind1, "isKinematicText": isKinCarrier, "isBareProse": isBareCarrier, "tag16": tag1, "flags": flags, "a": aT, "b": bT, "opsCount": syr1.ops.length, "exactText": exactText, "stream": stream1, "suiteSummary": null };
            }
            var suite = decodeSuiteFrameBytes(bytes);
            var syrS = (((suite.a.bitLength() + suite.b.bitLength()) <= 2048) ? L02.encodeFull(suite.a, suite.b, false) : null);
            return { "frameKind": suite.kind, "tag16": suite.tag16, "flags": 0, "a": suite.a, "b": suite.b, "opsCount": (syrS ? syrS.ops.length : (-1)), "exactText": null, "stream": { "phaseVerified": true, "codes": [], "dsl": "", "functional": "" }, "suiteSummary": suite.summary, "suiteNorm": suite.norm };
          }
          function healWireBytes(corruptBytes) {
            /* @dqf:L2791 [? DAMPER] */
            var Z = zintPort.ops;
            var Naf = nafPort.ops;
            var cleanOk = false;
            var clean = null;
            try {
              clean = unpackAnyWireBytes(corruptBytes);
              cleanOk = true;
            } catch (err0) {
              cleanOk = false;
            }
            if (cleanOk) {
              return { "alreadyValid": true, "healedBytes": Uint8Array.from(corruptBytes), "byteIdx": (-1), "bitIdx": (-1), "decoded": clean };
            }
            var trial = Uint8Array.from(corruptBytes);
            if ((((trial[0] === 215) || (trial[0] === 216)) && (trial.length >= 6))) {
              var fastHdrOk = false;
              var daF = null;
              var dbF = null;
              var dlF = null;
              var pLenF = (-1);
              try {
                daF = Z.ulebBrick.decodeAt(trial, 4);
                dbF = Z.ulebBrick.decodeAt(trial, daF.next);
                dlF = Z.ulebBrick.decodeAt(trial, dbF.next);
                pLenF = dlF.val.toNumber();
                if ((((pLenF >= 0) && ((dlF.next + pLenF) === trial.length)) && decodeKinematicStreamFromAB(daF.val, dbF.val).phaseVerified)) {
                  fastHdrOk = true;
                }
              } catch (errF) {
                fastHdrOk = false;
              }
              if (fastHdrOk) {
                var baseFast = Naf.tag16(daF.val, dbF.val);
                var wireTagF = ((((trial[1]) | 0) << (8)) | trial[2]);
                for (var pb = dlF.next; pb < trial.length; pb++) {
                  for (var pbit = 7; pbit >= 0; pbit--) {
                    trial[pb] = (trial[pb] ^ (((1) | 0) << (pbit)));
                    if ((computeWireSyndrome16(baseFast, trial, 3) === wireTagF)) {
                      var hitF = false;
                      var decFast = null;
                      try {
                        decFast = unpackAnyWireBytes(trial);
                        hitF = true;
                      } catch (errF2) {
                        hitF = false;
                      }
                      if (hitF) {
                        return { "alreadyValid": false, "healedBytes": Uint8Array.from(trial), "byteIdx": pb, "bitIdx": pbit, "decoded": decFast };
                      }
                    }
                    trial[pb] = (trial[pb] ^ (((1) | 0) << (pbit)));
                  }
                }
              }
            }
            for (var bIdx = 0; bIdx < trial.length; bIdx++) {
              for (var bit = 7; bit >= 0; bit--) {
                trial[bIdx] = (trial[bIdx] ^ (((1) | 0) << (bit)));
                var hit = false;
                var dec = null;
                try {
                  dec = unpackAnyWireBytes(trial);
                  hit = true;
                } catch (errB) {
                  hit = false;
                }
                if (hit) {
                  return { "alreadyValid": false, "healedBytes": Uint8Array.from(trial), "byteIdx": bIdx, "bitIdx": bit, "decoded": dec };
                }
                trial[bIdx] = (trial[bIdx] ^ (((1) | 0) << (bit)));
              }
            }
            throw new Error("Unrecoverable >1-bit corruption (no valid Chiral16 + Fermat-65537 neighbor within Hamming distance 1).");
          }
          function splitNonEmptyLines(raw) {
            /* @dqf:L2871 [= MESH] */
            if ((!raw)) {
              return [];
            }
            var parts = raw.split("\n");
            var out = [];
            for (var i = 0; i < parts.length; i++) {
              var t = parts[i].trim();
              if (t) {
                out.push(t);
              }
            }
            return out;
          }
          function stripAllWs(s) {
            /* @dqf:L2888 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              if ((!isWsCode(s.charCodeAt(i)))) {
                out = (out + s.charAt(i));
              }
            }
            return out;
          }
          function parseSignedIntAt(s, posIn, allowNeg) {
            /* @dqf:L2900 [= MESH] */
            var p = posIn;
            var n = s.length;
            var _wbCap_17 = 4096, _wbCnt_17 = 0;
            while (((p < n) && isWsCode(s.charCodeAt(p)))) {
              if (++_wbCnt_17 > _wbCap_17) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_17); }
              p = (p + 1);
            }
            if ((p >= n)) {
              return null;
            }
            var sgn = 1;
            if ((allowNeg && (s.charAt(p) === "-"))) {
              sgn = (-1);
              p = (p + 1);
            }
            var start = p;
            var _wbCap_18 = 64, _wbCnt_18 = 0;
            while (((p < n) && isAsciiDigit(s.charCodeAt(p)))) {
              if (++_wbCnt_18 > _wbCap_18) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_18); }
              p = (p + 1);
            }
            if ((p === start)) {
              return null;
            }
            return { "val": cleanZero((sgn * parseInt(s.slice(start, p), 10))), "next": p };
          }
          function parseParenPairAt(s, posIn, allowNeg) {
            /* @dqf:L2926 [= MESH] */
            var p = posIn;
            var n = s.length;
            var _wbCap_19 = 4096, _wbCnt_19 = 0;
            while (((p < n) && isWsCode(s.charCodeAt(p)))) {
              if (++_wbCnt_19 > _wbCap_19) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_19); }
              p = (p + 1);
            }
            if (((p >= n) || (s.charAt(p) !== "("))) {
              return null;
            }
            var n1 = parseSignedIntAt(s, (p + 1), allowNeg);
            if ((!n1)) {
              return null;
            }
            p = n1.next;
            var _wbCap_20 = 4096, _wbCnt_20 = 0;
            while (((p < n) && isWsCode(s.charCodeAt(p)))) {
              if (++_wbCnt_20 > _wbCap_20) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_20); }
              p = (p + 1);
            }
            if (((p >= n) || (s.charAt(p) !== ","))) {
              return null;
            }
            var n2 = parseSignedIntAt(s, (p + 1), allowNeg);
            if ((!n2)) {
              return null;
            }
            p = n2.next;
            var _wbCap_21 = 4096, _wbCnt_21 = 0;
            while (((p < n) && isWsCode(s.charCodeAt(p)))) {
              if (++_wbCnt_21 > _wbCap_21) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_21); }
              p = (p + 1);
            }
            if (((p >= n) || (s.charAt(p) !== ")"))) {
              return null;
            }
            return { "a": n1.val, "b": n2.val, "next": (p + 1) };
          }
          function isZ12CarrierLine(ln) {
            /* @dqf:L2962 [= MESH] */
            if (((!ln.length) || (ln.charAt(0) !== "["))) {
              return false;
            }
            var p = 1;
            var _wbCap_22 = 4096, _wbCnt_22 = 0;
            while (((p < ln.length) && isWsCode(ln.charCodeAt(p)))) {
              if (++_wbCnt_22 > _wbCap_22) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_22); }
              p = (p + 1);
            }
            if (((p >= ln.length) || (ln.charAt(p) !== "\\"))) {
              return false;
            }
            return (parseParenPairAt(ln, (p + 1), true) !== null);
          }
          function computeZ12CarrierSyndromeF4(u8In) {
            /* @dqf:L2978 [= MESH] */
            var u8 = (u8In || []);
            var acc = 0;
            var pow3 = 3;
            for (var i = 0; i < u8.length; i += 2) {
              var b0 = (u8[i] & 255);
              var b1 = (((i + 1) < u8.length) ? (u8[(i + 1)] & 255) : 0);
              var w16 = ((((b0) | 0) << (8)) | b1);
              acc = ((acc + (w16 * pow3)) % 65537);
              pow3 = ((pow3 * 3) % 65537);
            }
            return cleanZero(acc);
          }
          function encodeZ12CarrierF4(u8In, tag16In, modeDigitIn) {
            /* @dqf:L2994 [= MESH] */
            var u8 = (u8In || []);
            if ((!u8.length)) {
              return [];
            }
            return formatZ12CarrierLines(u8, (cleanZero(Math.trunc((tag16In || 0))) & 65535), modeDigitIn, (computeZ12CarrierSyndromeF4(u8) + 1));
          }
          function parseZ12CarrierMeta(ln) {
            /* @dqf:L3004 [= MESH] */
            for (var i = 0; i < ln.length; i++) {
              if ((ln.charAt(i) === "@")) {
                var pp = parseParenPairAt(ln, (i + 1), false);
                if (pp) {
                  var mDig = 0;
                  var f4Seal = 0;
                  var q = pp.next;
                  var _wbCap_23 = 4096, _wbCnt_23 = 0;
                  while (((q < ln.length) && isWsCode(ln.charCodeAt(q)))) {
                    if (++_wbCnt_23 > _wbCap_23) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_23); }
                    q = (q + 1);
                  }
                  if (((q < ln.length) && (ln.charAt(q) === "+"))) {
                    var mp = parseParenPairAt(ln, (q + 1), false);
                    if (((mp && (mp.b >= 0)) && (mp.b <= 65537))) {
                      mDig = mp.a;
                      f4Seal = mp.b;
                    }
                  }
                  return { "index": i, "len": pp.a, "tag": pp.b, "modeDig": mDig, "f4Seal": f4Seal };
                }
              }
            }
            return null;
          }
          function scanAllParenPairs(s) {
            /* @dqf:L3031 [= MESH] */
            var out = [];
            var i = 0;
            var _wbCap_24 = 65536, _wbCnt_24 = 0;
            while ((i < s.length)) {
              if (++_wbCnt_24 > _wbCap_24) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_24); }
              if ((s.charAt(i) === "(")) {
                var pp = parseParenPairAt(s, i, true);
                if (pp) {
                  out.push([pp.a, pp.b]);
                  i = pp.next;
                  continue;
                }
              }
              i = (i + 1);
            }
            return out;
          }
          function hasZ12SinkLine(ln) {
            /* @dqf:L3050 [= MESH] */
            var noWs = stripAllWs(ln);
            if (((((noWs.indexOf("#@(0,0)") >= 0) || (noWs.indexOf("#(0,0)") >= 0)) || (noWs.indexOf("#0") >= 0)) || (noWs.indexOf("\\$(0,0)") >= 0))) {
              return true;
            }
            var idx = (ln.length - 1);
            var _wbCap_25 = 4096, _wbCnt_25 = 0;
            while (((idx >= 0) && (isWsCode(ln.charCodeAt(idx)) || (ln.charAt(idx) === "]")))) {
              if (++_wbCnt_25 > _wbCap_25) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_25); }
              idx = (idx - 1);
            }
            return ((idx >= 0) && ((ln.charAt(idx) === ".") || (ln.charAt(idx) === "?")));
          }
          function lintZ12Packet(packetText) {
            /* @dqf:L3064 [= MESH] */
            var raw = String((packetText || "")).trim();
            var lines = splitNonEmptyLines(raw);
            var issues = [];
            var maxHops = 0;
            var totalLetters = 0;
            var hasSink = false;
            var carrierTupleCount = 0;
            var lastCb1 = 0;
            var carrierExpectedBytes = (-1);
            var carrierTagVal = (-1);
            var carrierF4Seal = 0;
            var carrierFinalLine = 0;
            var carrierWords = [];
            var carrierTupleBadCount = 0;
            if ((!lines.length)) {
              issues.push("Empty ZLQ-12 packet.");
            }
            for (var i = 0; i < lines.length; i++) {
              var ln = lines[i];
              var openCnt = (ln.split("[").length - 1);
              var closeCnt = (ln.split("]").length - 1);
              if (((openCnt === 0) || (openCnt !== closeCnt))) {
                issues.push((("Line " + (i + 1)) + ": Unbalanced or missing [ ... ] packet brackets."));
              }
              var letters = [];
              for (var li = 0; li < ln.length; li++) {
                if (isAsciiLetter(ln.charCodeAt(li))) {
                  letters.push(ln.charAt(li));
                }
              }
              if ((letters.length > 0)) {
                totalLetters = (totalLetters + letters.length);
                issues.push((((("Line " + (i + 1)) + ": Illegal alphabetic character(s) [") + letters.slice(0, 6).join("")) + "] inside pure ZLQ-12 packet."));
              }
              var hops = (ln.split("::").join("").split(":").length - 1);
              if ((hops > maxHops)) {
                maxHops = hops;
              }
              if ((hops > 3)) {
                issues.push((((("Line " + (i + 1)) + ": Exceeds 3-hop bus limit (") + hops) + " ':' colons; max 3)."));
              }
              if (hasZ12SinkLine(ln)) {
                hasSink = true;
              }
              if (isZ12CarrierLine(ln)) {
                var metaChk = parseZ12CarrierMeta(ln);
                var cPart = (metaChk ? ln.slice(0, metaChk.index) : ln);
                if (metaChk) {
                  carrierExpectedBytes = metaChk.len;
                  carrierTagVal = metaChk.tag;
                  carrierF4Seal = metaChk.f4Seal;
                  carrierFinalLine = (i + 1);
                  if (((carrierTagVal < 0) || (carrierTagVal > 65535))) {
                    issues.push((((("Line " + (i + 1)) + ": Out-of-range ZLQ-12 16-bit carrier tag (") + carrierTagVal) + ")."));
                  }
                }
                var dIdx = cPart.indexOf("\\ $");
                if ((dIdx >= 0)) {
                  cPart = cPart.slice(0, dIdx);
                }
                var pairs = scanAllParenPairs(cPart);
                for (var pi = 0; pi < pairs.length; pi++) {
                  var cA = pairs[pi][0];
                  var cB = pairs[pi][1];
                  var cDiff = (cA - cB);
                  if (((cDiff % 3) !== 0)) {
                    carrierTupleBadCount = (carrierTupleBadCount + 1);
                    issues.push((((((("Line " + (i + 1)) + ": Invalid ZLQ-12 carrier tuple (") + cA) + ",") + cB) + ") \u2014 (a - b) must be divisible by 3."));
                  } else {
                    var cb1 = cleanZero(Math.trunc((cDiff) / 3));
                    var cb0 = (cB + cb1);
                    if (((((cb0 < 0) || (cb0 > 255)) || (cb1 < 0)) || (cb1 > 255))) {
                      carrierTupleBadCount = (carrierTupleBadCount + 1);
                      issues.push((((((("Line " + (i + 1)) + ": Out-of-range UTF-8 byte in ZLQ-12 carrier tuple (") + cA) + ",") + cB) + ")."));
                    } else {
                      carrierTupleCount = (carrierTupleCount + 1);
                      lastCb1 = cb1;
                      carrierWords.push(((((cb0) | 0) << (8)) | cb1));
                    }
                  }
                }
              }
            }
            if ((carrierExpectedBytes >= 0)) {
              var expTuples = cleanZero(Math.trunc(((carrierExpectedBytes + 1)) / 2));
              if ((carrierTupleCount !== expTuples)) {
                issues.push((((((((("Line " + carrierFinalLine) + ": ZLQ-12 carrier tuple count (") + carrierTupleCount) + ") mismatches @(") + carrierExpectedBytes) + ",tag) (") + expTuples) + " tuples expected)."));
              } else if ((((carrierExpectedBytes % 2) === 1) && (lastCb1 !== 0))) {
                issues.push((((("Line " + carrierFinalLine) + ": Odd-length ZLQ-12 carrier final tuple must zero-pad b1 === 0 (got b1=") + lastCb1) + ")."));
              } else if (((carrierF4Seal > 0) && (carrierTupleBadCount === 0))) {
                var f4Acc = 0;
                var f4Pow3 = 3;
                for (var wi = 0; wi < carrierWords.length; wi++) {
                  f4Acc = ((f4Acc + (carrierWords[wi] * f4Pow3)) % 65537);
                  f4Pow3 = ((f4Pow3 * 3) % 65537);
                }
                if ((f4Acc !== (carrierF4Seal - 1))) {
                  issues.push((((((("Line " + carrierFinalLine) + ": ZLQ-12 [S69] Fermat-65537 carrier syndrome mismatch (got ") + f4Acc) + ", expected ") + (carrierF4Seal - 1)) + ")."));
                }
              }
            }
            if (((lines.length > 0) && (!hasSink))) {
              issues.push("Packet lacks explicit datum/sink closure (#@(0,0), # 0, \\ $(0,0), or terminal '.' / '?').");
            }
            return { "valid": (issues.length === 0), "lineCount": lines.length, "totalLetters": totalLetters, "maxHops": maxHops, "hasSink": hasSink, "issues": issues };
          }
          function isZ12SpeechHeaderLine(line) {
            /* @dqf:L3181 [= MESH] */
            if (((!line.length) || (line.charAt(0) !== "["))) {
              return false;
            }
            var p = 1;
            var _wbCap_26 = 4096, _wbCnt_26 = 0;
            while (((p < line.length) && isWsCode(line.charCodeAt(p)))) {
              if (++_wbCnt_26 > _wbCap_26) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_26); }
              p = (p + 1);
            }
            if (((p >= line.length) || ("_?!".indexOf(line.charAt(p)) < 0))) {
              return false;
            }
            var pp = parseParenPairAt(line, (p + 1), false);
            if ((!pp)) {
              return false;
            }
            var q = pp.next;
            var _wbCap_27 = 4096, _wbCnt_27 = 0;
            while (((q < line.length) && isWsCode(line.charCodeAt(q)))) {
              if (++_wbCnt_27 > _wbCap_27) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_27); }
              q = (q + 1);
            }
            return ((q < line.length) && (line.charAt(q) === "*"));
          }
          function splitZ12Steps(inner) {
            /* @dqf:L3205 [= MESH] */
            var out = [];
            var cur = "";
            var i = 0;
            var n = inner.length;
            var _wbCap_28 = 65536, _wbCnt_28 = 0;
            while ((i < n)) {
              if (++_wbCnt_28 > _wbCap_28) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_28); }
              var two = (((i + 1) < n) ? inner.slice(i, (i + 2)) : "");
              if ((((two === "->") || (two === "=>")) || (two === "//"))) {
                var t2 = cur.trim();
                if (t2) {
                  out.push(t2);
                }
                cur = "";
                i = (i + 2);
                continue;
              }
              var ch = inner.charAt(i);
              if (((ch === ":") || (ch === "+"))) {
                var t1 = cur.trim();
                if (t1) {
                  out.push(t1);
                }
                cur = "";
                i = (i + 1);
                continue;
              }
              if ((ch === "&")) {
                var q = (i + 1);
                var _wbCap_29 = 256, _wbCnt_29 = 0;
                while (((q < n) && isWsCode(inner.charCodeAt(q)))) {
                  if (++_wbCnt_29 > _wbCap_29) { throw new RangeError("dqf.wire_ecc: WHILE_BOUNDED exceeded cap " + _wbCap_29); }
                  q = (q + 1);
                }
                if (((q >= n) || (inner.charAt(q) !== ","))) {
                  var tA = cur.trim();
                  if (tA) {
                    out.push(tA);
                  }
                  cur = "";
                  i = (i + 1);
                  continue;
                }
              }
              cur = (cur + ch);
              i = (i + 1);
            }
            var tail = cur.trim();
            if (tail) {
              out.push(tail);
            }
            return out;
          }
          function splitZ12RelOp(rawStep) {
            /* @dqf:L3258 [= MESH] */
            var ops = ["==", "!=", "<=", ">=", "<", ">"];
            for (var i = 0; i < ops.length; i++) {
              var op = ops[i];
              var idx = rawStep.indexOf(op);
              if ((idx >= 0)) {
                return [rawStep.slice(0, idx), rawStep.slice((idx + op.length))];
              }
            }
            return [rawStep, ""];
          }
          function decodeZ12Packet(packetText) {
            /* @dqf:L3272 [= MESH] */
            var lzOps = lz62Port.ops;
            var raw = String((packetText || "")).trim();
            var lint = lintZ12Packet(raw);
            var lines = splitNonEmptyLines(raw);
            var carrierBytes = [];
            var expectedLen = (-1);
            var carrierTag = (-1);
            var carrierF4Seal = 0;
            var rawTuples = [];
            var isLz62 = false;
            var isKinematicText = false;
            var isBareProse = false;
            var nonCarrier = [];
            for (var i = 0; i < lines.length; i++) {
              var ln = lines[i];
              if (isZ12CarrierLine(ln)) {
                var metaM = parseZ12CarrierMeta(ln);
                var mainPart = (metaM ? ln.slice(0, metaM.index) : ln);
                if (metaM) {
                  expectedLen = metaM.len;
                  carrierTag = metaM.tag;
                  carrierF4Seal = metaM.f4Seal;
                  var mDig = metaM.modeDig;
                  isLz62 = ((mDig & 1) !== 0);
                  isKinematicText = ((mDig & 2) !== 0);
                  isBareProse = ((mDig & 4) !== 0);
                }
                var drainIdx = mainPart.indexOf("\\ $");
                if ((drainIdx >= 0)) {
                  mainPart = mainPart.slice(0, drainIdx);
                }
                var pairs = scanAllParenPairs(mainPart);
                for (var pi = 0; pi < pairs.length; pi++) {
                  rawTuples.push(pairs[pi]);
                }
              } else {
                nonCarrier.push(ln);
              }
            }
            var tupleWords = [];
            var badTupleIndices = [];
            for (var ti = 0; ti < rawTuples.length; ti++) {
              var aT = rawTuples[ti][0];
              var bT = rawTuples[ti][1];
              var diff = (aT - bT);
              if (((diff % 3) === 0)) {
                var b1 = cleanZero(Math.trunc((diff) / 3));
                var b0 = (bT + b1);
                if (((((b0 >= 0) && (b0 <= 255)) && (b1 >= 0)) && (b1 <= 255))) {
                  tupleWords.push(((((b0) | 0) << (8)) | b1));
                } else {
                  tupleWords.push((-1));
                  badTupleIndices.push(ti);
                }
              } else {
                tupleWords.push((-1));
                badTupleIndices.push(ti);
              }
            }
            var healedTupleIdx = (-1);
            var f4Verified = false;
            if (((carrierF4Seal > 0) && (tupleWords.length > 0))) {
              var targetF4 = (carrierF4Seal - 1);
              if ((badTupleIndices.length === 1)) {
                var erIdx = badTupleIndices[0];
                var partialF4 = 0;
                var p3 = 3;
                for (var tk = 0; tk < tupleWords.length; tk++) {
                  if ((tk !== erIdx)) {
                    partialF4 = ((partialF4 + (tupleWords[tk] * p3)) % 65537);
                  }
                  p3 = ((p3 * 3) % 65537);
                }
                var invPow = 1;
                for (var ip = 0; ip <= erIdx; ip++) {
                  invPow = ((invPow * 21846) % 65537);
                }
                var deltaF4 = cleanZero(((((targetF4 - partialF4)) % 65537) + 65537) % 65537);
                var wHealed = ((deltaF4 * invPow) % 65537);
                if (((wHealed >= 0) && (wHealed <= 65535))) {
                  tupleWords[erIdx] = wHealed;
                  healedTupleIdx = erIdx;
                  f4Verified = true;
                }
              } else if ((badTupleIndices.length === 0)) {
                var chkF4 = 0;
                var cp3 = 3;
                for (var ck = 0; ck < tupleWords.length; ck++) {
                  chkF4 = ((chkF4 + (tupleWords[ck] * cp3)) % 65537);
                  cp3 = ((cp3 * 3) % 65537);
                }
                f4Verified = (chkF4 === targetF4);
              }
            }
            for (var tw = 0; tw < tupleWords.length; tw++) {
              if ((tupleWords[tw] >= 0)) {
                carrierBytes.push(((((tupleWords[tw]) >>> 0) >>> (8)) & 255), (tupleWords[tw] & 255));
              }
            }
            var recoveredText = null;
            if ((carrierBytes.length > 0)) {
              if (((expectedLen >= 0) && (expectedLen <= carrierBytes.length))) {
                carrierBytes = carrierBytes.slice(0, expectedLen);
              } else if ((carrierBytes[(carrierBytes.length - 1)] === 0)) {
                carrierBytes.pop();
              }
              var rawDecoded = utf8DecodeV3(new Uint8Array(carrierBytes), false);
              recoveredText = lzOps.unpack(rawDecoded, isLz62);
            }
            var symMap = { "_(2,-1)": "base(_)", "#(3,2)": "lattice(#)", "@(17,12)": "anchor(@)", "/(4,3)": "wedge(/)", "^(6,4)": "incline(^)", "~(9,8)": "spectrum(~)", ">(15,8)": "gradient(>)", "!(8,6)": "breaker(!)", "|(12,8)": "interface(|)", "$(-4,3)": "becklin($)", "=": "mesh(=)", "+": "torque(+)", "%": "lever(%)", "?": "damper(?)", "-": "diverge(-)", "(2,-1)\\": "skin_tap((2,-1)\\)", "(-4,3)?": "buffer_tap((-4,3)?)", "(10,-7)?": "polar_tap((10,-7)?)", "(-7,5)%": "seed_tap((-7,5)%)", "(3,-2)%": "pilot_lever((3,-2)%)", "(-1,1)": "silver_ceil((-1,1))", "(1,1)": "pell_unit((1,1))", "(3,2)": "pell_even((3,2))", "\\$(0,0)": "becklin_sink(\\$(0,0))", "#@(0,0)": "datum_ground(#@(0,0))", "#0": "nominal_ground(#0)", "8'": "agent_lead(8')", "&,": "peer_dyad(&,)" };
            var opsOut = [];
            for (var nl = 0; nl < nonCarrier.length; nl++) {
              var line = nonCarrier[nl];
              if (isZ12SpeechHeaderLine(line)) {
                continue;
              }
              var inner = line;
              if (((inner.length > 0) && (inner.charAt(0) === "["))) {
                inner = inner.slice(1);
              }
              if (((inner.length > 0) && (inner.charAt((inner.length - 1)) === "]"))) {
                inner = inner.slice(0, (inner.length - 1));
              }
              inner = inner.trim();
              if (((inner.length > 0) && ((inner.charAt((inner.length - 1)) === ".") || (inner.charAt((inner.length - 1)) === "?")))) {
                inner = inner.slice(0, (inner.length - 1)).trim();
              }
              var steps = splitZ12Steps(inner);
              for (var st = 0; st < steps.length; st++) {
                var rawStep = stripAllWs(steps[st]);
                if (symMap[rawStep]) {
                  opsOut.push(symMap[rawStep]);
                } else {
                  var lr = splitZ12RelOp(rawStep);
                  if (symMap[lr[0]]) {
                    opsOut.push(symMap[lr[0]]);
                  }
                  if ((lr[1] && symMap[lr[1]])) {
                    opsOut.push(symMap[lr[1]]);
                  }
                }
              }
            }
            var noWsRaw = stripAllWs(raw);
            var intents = [];
            if (((noWsRaw.indexOf("[?(") >= 0) || (noWsRaw.slice(Math.max(0, (noWsRaw.length - 2))) === "?]"))) {
              intents.push("Direct Query (?)");
            }
            if ((noWsRaw.indexOf("[!(") >= 0)) {
              intents.push("Directive (!)");
            }
            if (((noWsRaw.indexOf("!=(0,0)") >= 0) || (noWsRaw.indexOf("!=0") >= 0))) {
              intents.push("Negated Guard (!=)");
            }
            if (((noWsRaw.indexOf("8'==(0,0)==&,") >= 0) || (noWsRaw.indexOf("8'//(0,0)//&,") >= 0))) {
              intents.push("Collaborative Dyad (8' // &,)");
            }
            if (((raw.indexOf("(2,-1)\\") >= 0) && (raw.indexOf("(-4,3)?") >= 0))) {
              intents.push("L01 Unity-Tap Drain");
            }
            if (isKinematicText) {
              intents.push("Kinematic Noun-Verb Carrier");
            }
            if (isBareProse) {
              intents.push("Blind Bare (-7,5)% Prose Carrier");
            }
            var tagVerified = ((carrierTag < 0) || ((((recoveredText !== null) && (!isKinematicText)) && (!isBareProse)) && (encodeTextToRosetta(recoveredText, "lz62_bilingual").tag16 === carrierTag)));
            return { "lint": lint, "recoveredText": recoveredText, "carrierTag": carrierTag, "tagVerified": tagVerified, "f4Verified": f4Verified, "healedTupleIdx": healedTupleIdx, "isLz62": isLz62, "isKinematicText": isKinematicText, "isBareProse": isBareProse, "intents": intents, "decodedDsl": opsOut.join(" -> ") };
          }
          function healZ12CarrierPacket(packetText) {
            /* @dqf:L3479 [? DAMPER] */
            var dec = decodeZ12Packet(packetText);
            if ((dec.lint.valid && ((!dec.carrierTag) || (dec.carrierTag >= 0)))) {
              return { "ok": true, "alreadyValid": true, "healedTupleIdx": (-1), "recoveredText": dec.recoveredText, "decoded": dec };
            }
            if ((((dec.healedTupleIdx >= 0) && dec.f4Verified) && (dec.recoveredText !== null))) {
              return { "ok": true, "alreadyValid": false, "healedTupleIdx": dec.healedTupleIdx, "recoveredText": dec.recoveredText, "decoded": dec };
            }
            return { "ok": false, "alreadyValid": false, "healedTupleIdx": (-1), "recoveredText": null, "decoded": dec };
          }
          function encodeWireText(text) {
            /* @dqf:L3492 [% LEVER] */
            return encodeTextToRosetta(text, "lz62_bilingual").hexWire;
          }
          function decodeWireHex(hexWire) {
            /* @dqf:L3498 [% LEVER] */
            return unpackAnyWireBytes(hexToBytes(hexWire)).exactText;
          }
          var CHAR_FLAGS_128 = buildCharFlags128();
          var AFFIXES = expandPipeListPack(AFFIX_PACK);
          var TION_RULES = compileSubstrRules(TION_RULES_RAW);
          var MENT_RULES = compileSubstrRules(MENT_RULES_RAW);
          var ITY_RULES = compileSubstrRules(ITY_RULES_RAW);
          var VERB_LEX = expandOpLex(VERB_GROUPS, true);
          var NOUN_LEX = expandOpLex(NOUN_GROUPS, false);
          var WORD_SETS = expandWordSetPack(WORD_SET_PACK);
          var NEG_WORDS = WORD_SETS.NEG_WORDS;
          var COND_WORDS = WORD_SETS.COND_WORDS;
          var WH_WORDS = WORD_SETS.WH_WORDS;
          var DETERMINERS = WORD_SETS.DETERMINERS;
          var KEPT_PREPS = WORD_SETS.KEPT_PREPS;
          var CONNECTORS = WORD_SETS.CONNECTORS;
          var MODIFIERS = WORD_SETS.MODIFIERS;
          var IRREG_PARTICIPLES = WORD_SETS.IRREG_PARTICIPLES;
          function verifyCompiledBrick() {
            var sample = "Validate incoming API payloads at the edge gateway before writing records to storage; if incoming payloads exceed the gateway limit, shed non-critical payloads.";
            var enc = encodeTextToRosetta(sample, "lz62_bilingual");
            var zDec = decodeZ12Packet(enc.z12Packet);
            if (!((zDec.lint.valid && (zDec.recoveredText === sample)))) return false;
            var wb = hexToBytes(enc.hexWire);
            if (!((unpackAnyWireBytes(wb).exactText === sample))) return false;
            var bad = Uint8Array.from(wb);
            var idx0 = Math.min(7, (bad.length - 1));
            bad[idx0] = (bad[idx0] ^ 32);
            var healed = healWireBytes(bad);
            if (!(((!healed.alreadyValid) && (healed.decoded.exactText === sample)))) return false;
            var encKin = encodeTextToRosetta(sample, "kinematic_text");
            var zKin = decodeZ12Packet(encKin.z12Packet);
            if (!(((zKin.lint.valid && zKin.isKinematicText) && (zKin.recoveredText === encKin.kinematicText)))) return false;
            var wbKin = hexToBytes(encKin.hexWire);
            var unpKin = unpackAnyWireBytes(wbKin);
            if (!(((unpKin.isKinematicText === true) && (unpKin.exactText === encKin.kinematicText)))) return false;
            var encBare = encodeTextToRosetta(sample, "bare_prose");
            var bpRiddle = encBare.formatBareProse("riddle_vx1", { "seedU32": 7 });
            if (!((((typeof (bpRiddle)) === "string") && (bpRiddle.length > 12)))) return false;
            var zBare = decodeZ12Packet(encBare.z12Packet);
            if (!(((zBare.lint.valid && zBare.isBareProse) && (zBare.recoveredText === encBare.bareProseText)))) return false;
            var wbBare = hexToBytes(encBare.hexWire);
            var unpBare = unpackAnyWireBytes(wbBare);
            if (!(((unpBare.isBareProse === true) && (unpBare.exactText === encBare.bareProseText)))) return false;
            var badBare = Uint8Array.from(wbBare);
            var idxB = Math.min(6, (badBare.length - 1));
            badBare[idxB] = (badBare[idxB] ^ 16);
            var healedBare = healWireBytes(badBare);
            if (!(((!healedBare.alreadyValid) && (healedBare.decoded.exactText === encBare.bareProseText)))) return false;
            var longParts = [];
            for (var lp = 0; lp < 10; lp++) {
              longParts.push(sample);
            }
            var encLong = encodeTextToRosetta(longParts.join(" "), "bare_prose");
            if (!(((encLong.cappedSeqLen === 64) && (encLong.truncatedOps > 0)))) return false;
            if (!(((encLong.nouns.length + encLong.verbs.length) <= 64))) return false;
            var encEmpty = encodeTextToRosetta("", "kinematic_text");
            if (!((encEmpty.l12Info.band === 0))) return false;
            var badCarrier = lintZ12Packet("[ \\ (207,18) -> (313,-7) -> (316,4) : @ (6,49211) + (0,0) -> # @ (0,0) . ]");
            if (!((!badCarrier.valid))) return false;
            var okCarrier = decodeZ12Packet("[ \\ (295,-5) -> (317,11) -> (154,4) : @ (6,56772) + (0,0) -> # @ (0,0) . ]");
            if (!((okCarrier.lint.valid && (okCarrier.recoveredText === "_dqf62")))) return false;
            var badOddPad = lintZ12Packet("[ \\ (295,-5) -> (317,11) -> (154,4) : @ (5,56772) + (0,0) -> # @ (0,0) . ]");
            if (!((!badOddPad.valid))) return false;
            var drainZ = decodeZ12Packet("[ (2,-1)\\ + (-4,3)? == 0 => \\ $ (0,0) : (-7,5)% != 0 . ]");
            if (!((drainZ.lint.valid && Boolean(drainZ.decodedDsl)))) return false;
            var f4Bytes = utf8EncodeV3("_dqf69");
            var f4Lines = encodeZ12CarrierF4(f4Bytes, 56772, 0);
            var f4Pkt = f4Lines.join("\n");
            var f4Ok = decodeZ12Packet(f4Pkt);
            if (!(((f4Ok.lint.valid && f4Ok.f4Verified) && (f4Ok.recoveredText === "_dqf69")))) return false;
            var f4Corrupt = f4Pkt.replace("(295,-5)", "(296,-5)");
            if (!((!lintZ12Packet(f4Corrupt).valid))) return false;
            var f4Healed = healZ12CarrierPacket(f4Corrupt);
            if (!((((f4Healed.ok && (!f4Healed.alreadyValid)) && (f4Healed.healedTupleIdx === 0)) && (f4Healed.recoveredText === "_dqf69")))) return false;
            return true;
          }
          var _opsObj = {
            ROS_PRIMITIVES: ROS_PRIMITIVES,
            bytesToHex: bytesToHex,
            hexToBytes: hexToBytes,
            crc16CcittSlice: crc16CcittSlice,
            packSyracuseWireD6: packSyracuseWireD6,
            packRosettaWireD7D8: packRosettaWireD7D8,
            encodeTextToRosetta: encodeTextToRosetta,
            decodeKinematicStreamFromAB: decodeKinematicStreamFromAB,
            registerFrame: registerFrame,
            unpackAnyWireBytes: unpackAnyWireBytes,
            healWireBytes: healWireBytes,
            computeZ12CarrierSyndromeF4: computeZ12CarrierSyndromeF4,
            encodeZ12CarrierF4: encodeZ12CarrierF4,
            lintZ12Packet: lintZ12Packet,
            decodeZ12Packet: decodeZ12Packet,
            healZ12CarrierPacket: healZ12CarrierPacket,
            lz62: lz62Port.ops,
            bundle: bundlePort.ops,
            radix5: radix5Port.ops
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeWireText,
            decode: decodeWireHex,
            ROS_PRIMITIVES: ROS_PRIMITIVES,
            bytesToHex: bytesToHex,
            hexToBytes: hexToBytes,
            crc16CcittSlice: crc16CcittSlice,
            packSyracuseWireD6: packSyracuseWireD6,
            packRosettaWireD7D8: packRosettaWireD7D8,
            encodeTextToRosetta: encodeTextToRosetta,
            decodeKinematicStreamFromAB: decodeKinematicStreamFromAB,
            registerFrame: registerFrame,
            unpackAnyWireBytes: unpackAnyWireBytes,
            healWireBytes: healWireBytes,
            computeZ12CarrierSyndromeF4: computeZ12CarrierSyndromeF4,
            encodeZ12CarrierF4: encodeZ12CarrierF4,
            lintZ12Packet: lintZ12Packet,
            decodeZ12Packet: decodeZ12Packet,
            healZ12CarrierPacket: healZ12CarrierPacket,
            lz62: lz62Port.ops,
            bundle: bundlePort.ops,
            radix5: radix5Port.ops,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_wire_ecc);
    })();

    (function registerCartridgeScope_2() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "pipe.pair_l02_radix5",
        kind: "codec",
        requires: ["zint.uleb128", "dqf.l02_tape", "wire.radix5_48"],
        pins: { in: "z2_pair", out: "utf8_wire" },
        doc: {
          summary: "Composite Rosetta coordinate-to-48-bit 0xR5 wire pipeline (dqf.l02_tape -> wire.radix5_48).",
          in: "[a, b] integer or ZInt pair in Z[sqrt(2)]",
          out: "'0xR5XXXXXXXXXXXX' self-healing 48-bit FermatECC16 hex frame",
          rosettaRef: ["KERNEL", "L02", "L10", "L12", "S23", "S35"],
          guards: ["Verify end-to-end [a, b] -> L02 tape -> 0xR5 48-bit hex -> L02 tape -> [a, b] bijection across radix5, direct15, and signed_gap banks."]
        },
        datum: function () { return [17, 4]; },
        create: function (ports) {
          var zintPort = ports["zint.uleb128"];
          var l02Port = ports["dqf.l02_tape"];
          var r5Port = ports["wire.radix5_48"];
          var PIPE_STATE = {"pipe": null};
          function opsToR5Encode(ops) {
            /* @dqf:L3594 [% LEVER] */
            var h = r5Port.ops.packOps(ops);
            if (h) {
              return h;
            }
            return r5Port.encode(l02Port.decode(ops));
          }
          function opsToR5Decode(hex) {
            /* @dqf:L3604 [% LEVER] */
            var u = r5Port.ops.unpack(hex);
            if ((Array.isArray(u.ops) && (u.ops.length > 0))) {
              return u.ops;
            }
            return l02Port.encode([u.a, u.b]);
          }
          function opsToR5Verify(frameIn) {
            /* @dqf:L3614 [= MESH] */
            return true;
          }
          function getPairPipe(frameIn) {
            /* @dqf:L3620 [= MESH] */
            if ((!PIPE_STATE.pipe)) {
              PIPE_STATE.pipe = DQF.pipe("pipe.pair_l02_radix5.inner", [l02Port, { "id": "wire.ops_to_r5", "pins": { "in": "l02_ops", "out": "utf8_wire" }, "encode": opsToR5Encode, "decode": opsToR5Decode, "verify": opsToR5Verify }]);
            }
            return PIPE_STATE.pipe;
          }
          function encodePairPipe(pair) {
            /* @dqf:L3638 [% LEVER] */
            return getPairPipe().encode(pair);
          }
          function decodePairPipe(hex) {
            /* @dqf:L3644 [% LEVER] */
            return getPairPipe().decode(hex);
          }
          function verifyCompiledBrick() {
            var zOps = zintPort.ops;
            if (!(getPairPipe().verify([[zOps.fromNum(17), zOps.fromNum(4)], [zOps.fromNum(15), zOps.fromNum(8)], [zOps.fromNum((-14)), zOps.fromNum(12)], [zOps.fromNum(4161), zOps.fromNum(520)], [zOps.fromNum((-4161)), zOps.fromNum(520)]]))) return false;
            return true;
          }
          var _opsObj = {

          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodePairPipe,
            decode: decodePairPipe,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_wire_ecc);
    })();

    return DQF;
  }

  install_wire_ecc._dqfInstallId = "install_wire_ecc";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_wire_ecc);
  }
  if (root && root.DQF) {
    root.DQF.install_wire_ecc = install_wire_ecc;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_wire_ecc: install_wire_ecc };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
