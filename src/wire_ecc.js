/* ============================================================================
 * @dqf/wire-ecc (src/wire_ecc.js) — Brick 4
 * Pluggable Stateless Wire Codec Registry, 48-Bit Radix-5 Reverse-Pop Framer,
 * Pure-Integer DQF-LZ62 Dictionary Compressor, 0x03..0x4D Suite Frame Decoder,
 * 15-Opcode Rosetta Block-A / Zero-Letter ZLQ-12 Transducer & 1-Bit Self-Healer.
 * Requires: @dqf/z2-alu, @dqf/zint-wasm, @dqf/nafrho, @dqf/l02-tape.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfWireEccModule(root) {
  "use strict";

  function install_wire_ecc(DQF) {
    var TWO16 = 65536;
    var Z = null;
    var Naf = null;
    var L02 = null;
    var lz62Brick = null;
    var bundleBrick = null;
    var packDqfLz62 = null;
    var unpackDqfLz62 = null;
    var r5OptResolver = null;
    var wireOptResolver = null;

    function getR5Zint() {
      if (Z) return Z;
      var zp = r5OptResolver ? r5OptResolver("zint.uleb128") : null;
      return zp ? zp.ops : null;
    }
    function getLexOps() {
      var lp = wireOptResolver ? wireOptResolver("dqf.kinematic_lexicon") : null;
      return lp ? lp.ops : null;
    }
    function getBareProseOps() {
      var bp = wireOptResolver ? wireOptResolver("dqf.bare_prose") : null;
      return bp ? bp.ops : null;
    }
    function getPllOps() {
      var pp = wireOptResolver ? wireOptResolver("dqf.s20_damper") : null;
      return pp ? pp.ops : null;
    }
    function getSkinOps() {
      var sp = wireOptResolver ? wireOptResolver("dqf.domain_skin") : null;
      return sp ? sp.ops : null;
    }

    function bytesToHex(bytes) {
      var s = "";
      for (var i = 0; i < bytes.length; i++) s += (bytes[i] & 0xFF).toString(16).padStart(2, "0");
      return s;
    }

    function hexToBytes(hexStr) {
      var clean = String(hexStr || "").trim().replace(/^0x/i, "").replace(/[\s_]/g, "");
      if (clean.length < 4 || (clean.length & 1) !== 0 || !/^[0-9a-fA-F]+$/.test(clean)) {
        throw new Error("Invalid hex wire string.");
      }
      var out = new Uint8Array(clean.length >>> 1);
      for (var i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
      return out;
    }

    // Pure-integer CRC16-CCITT (poly 0x1021, HD=4 up to 32,751 bits)
    function crc16CcittSlice(bytes, startIdx) {
      var crc = 0x8081;
      for (var i = startIdx || 0; i < bytes.length; i++) {
        crc ^= ((bytes[i] & 0xFF) << 8);
        for (var b = 0; b < 8; b++) {
          crc = (crc & 0x8000) ? (((crc << 1) ^ 0x1021) & 0xFFFF) : ((crc << 1) & 0xFFFF);
        }
      }
      return crc >>> 0;
    }

    function computeWireSyndrome16(baseChiral16, tailBytes, startIdx) {
      return ((baseChiral16 ^ crc16CcittSlice(tailBytes, startIdx)) & 0xFFFF) >>> 0;
    }

    // ---- Sub-Brick 4A: Delegate DQF-LZ62 & Bundle Seal to @dqf/lz62-bundle ----
    // Bound via DQF.defineBrick requires: ["wire.lz62", "wire.lz62_bundle"] below.

    // ---- Sub-Brick 4B: 48-Bit Radix-5 + direct15 Hybrid Frame (48/48 Single-Bit Self-Heal) ----
    // Lower u32 [1 .. 2,441,406,249]: <= 13 P0..P4 hops across all 4 quadrants.
    // Mid-gap u32 [2,441,500,000 .. 2,559,874,399]: > 13 hops signed_gap non-positive quadrants ([-5440..5439]^2, a < 0 || b < 0).
    // Upper u32 [2,560,000,000 .. 4,294,967,295]: > 13 hops direct15 positive cone (0 <= a <= 52,946, 0 <= b <= 32,767).
    var L02_SIGNED_GAP_OFFSET = 2441500000;
    var SIGNED_GAP_SPAN = 10880;
    var SIGNED_GAP_BIAS = 5440;
    var L02_DIRECT_OFFSET = 2560000000;
    var DIRECT15_STRIDE_B = 32768;
    var DIRECT15_MAX_A = 52946;
    var DIRECT15_MAX_B = 32767;

    function crc16Radix5(hi16, lo16, lspinBit) {
      var b = [(hi16 >>> 8) & 0xFF, hi16 & 0xFF, (lo16 >>> 8) & 0xFF, lo16 & 0xFF];
      var c = crc16CcittSlice(b, 0);
      return ((c & 0xFFFE) | (lspinBit & 1)) >>> 0;
    }

    // Boot-generated 48-entry single-bit syndrome table for O(1) 48-bit healing
    var _r5SyndromeMap = null;
    function getR5SyndromeMap() {
      if (_r5SyndromeMap) return _r5SyndromeMap;
      _r5SyndromeMap = Object.create(null);
      var zeroTag = crc16Radix5(0, 0, 0) & 0xFFFE;
      for (var bit = 0; bit < 48; bit++) {
        var bytes = [0, 0, 0, 0, 0, 0];
        bytes[bit >>> 3] ^= (1 << (7 - (bit & 7)));
        var hi = (bytes[0] << 8) | bytes[1];
        var lo = (bytes[2] << 8) | bytes[3];
        var tg = (bytes[4] << 8) | bytes[5];
        var syn = ((crc16Radix5(hi, lo, 0) ^ tg ^ zeroTag) & 0xFFFE);
        if (syn !== 0) _r5SyndromeMap[syn] = bit;
      }
      return _r5SyndromeMap;
    }

    function packRadix5Frame48(ops, optLspin) {
      var bodyLen = ops.length > 0 && ops[ops.length - 1] === 7 ? ops.length - 1 : ops.length;
      if (bodyLen > 13) return null;
      var acc = 1, lspin = 0;
      for (var i = 0; i < bodyLen; i++) {
        if (ops[i] > 4) return null;
        if (ops[i] >= 3) lspin++;
        acc = acc * 5 + ops[i];
      }
      var lsBit = (optLspin !== undefined ? optLspin : lspin) & 1;
      var hi16 = Math.trunc(acc / TWO16) & 0xFFFF;
      var lo16 = acc % TWO16;
      var tag16 = crc16Radix5(hi16, lo16, lsBit);
      var bytes = [(hi16 >>> 8) & 0xFF, hi16 & 0xFF, (lo16 >>> 8) & 0xFF, lo16 & 0xFF, (tag16 >>> 8) & 0xFF, tag16 & 0xFF];
      return "0xR5" + bytesToHex(bytes);
    }

    function packDirect15Frame48(aIn, bIn, optLspin) {
      var zLoc = getR5Zint();
      var aNum = typeof aIn === "number" ? Math.trunc(aIn) : zLoc.from(aIn).toNumber();
      var bNum = typeof bIn === "number" ? Math.trunc(bIn) : zLoc.from(bIn).toNumber();
      if (aNum < 0 || aNum > DIRECT15_MAX_A || bNum < 0 || bNum > DIRECT15_MAX_B) return null;
      var syr = L02.encodeFull(aNum, bNum, false);
      var bodyLen = syr.ops.length > 0 && syr.ops[syr.ops.length - 1] === 7 ? syr.ops.length - 1 : syr.ops.length;
      if (bodyLen <= 13) return packRadix5Frame48(syr.ops, syr.lspin);
      var u32 = L02_DIRECT_OFFSET + aNum * DIRECT15_STRIDE_B + bNum;
      var lsBit = (optLspin !== undefined ? optLspin : syr.lspin) & 1;
      var hi16 = Math.trunc(u32 / TWO16) & 0xFFFF;
      var lo16 = u32 % TWO16;
      var tag16 = crc16Radix5(hi16, lo16, lsBit);
      var bytes = [(hi16 >>> 8) & 0xFF, hi16 & 0xFF, (lo16 >>> 8) & 0xFF, lo16 & 0xFF, (tag16 >>> 8) & 0xFF, tag16 & 0xFF];
      return "0xR5" + bytesToHex(bytes);
    }

    function packSignedGapFrame48(aIn, bIn, optLspin) {
      var zLoc = getR5Zint();
      var aNum = typeof aIn === "number" ? Math.trunc(aIn) : zLoc.from(aIn).toNumber();
      var bNum = typeof bIn === "number" ? Math.trunc(bIn) : zLoc.from(bIn).toNumber();
      if (aNum >= 0 && bNum >= 0) return null;
      if (aNum < -SIGNED_GAP_BIAS || aNum >= SIGNED_GAP_BIAS || bNum < -SIGNED_GAP_BIAS || bNum >= SIGNED_GAP_BIAS) return null;
      var syr = L02.encodeFull(aNum, bNum, false);
      var bodyLen = syr.ops.length > 0 && syr.ops[syr.ops.length - 1] === 7 ? syr.ops.length - 1 : syr.ops.length;
      if (bodyLen <= 13) return packRadix5Frame48(syr.ops, syr.lspin);
      var u32 = L02_SIGNED_GAP_OFFSET + (aNum + SIGNED_GAP_BIAS) * SIGNED_GAP_SPAN + (bNum + SIGNED_GAP_BIAS);
      var lsBit = (optLspin !== undefined ? optLspin : syr.lspin) & 1;
      var hi16 = Math.trunc(u32 / TWO16) & 0xFFFF;
      var lo16 = u32 % TWO16;
      var tag16 = crc16Radix5(hi16, lo16, lsBit);
      var bytes = [(hi16 >>> 8) & 0xFF, hi16 & 0xFF, (lo16 >>> 8) & 0xFF, lo16 & 0xFF, (tag16 >>> 8) & 0xFF, tag16 & 0xFF];
      return "0xR5" + bytesToHex(bytes);
    }

    function unpackRadix5Bytes6(b) {
      var zLoc = getR5Zint();
      if (b.length !== 6) throw new Error("Radix-5 48-bit frame must be 6 bytes.");
      var hi16 = (b[0] << 8) | b[1];
      var lo16 = (b[2] << 8) | b[3];
      var tag16 = (b[4] << 8) | b[5];
      var cur = hi16 * TWO16 + lo16;
      if (cur < 1) throw new Error("Invalid Radix-5 sentinel.");
      if (cur >= L02_SIGNED_GAP_OFFSET && cur < L02_DIRECT_OFFSET) {
        var sRem = cur - L02_SIGNED_GAP_OFFSET;
        if (sRem >= SIGNED_GAP_SPAN * SIGNED_GAP_SPAN) throw new Error("Out-of-range signed_gap 0xR5 coordinate.");
        var aSig = Math.trunc(sRem / SIGNED_GAP_SPAN) - SIGNED_GAP_BIAS;
        var bSig = (sRem % SIGNED_GAP_SPAN) - SIGNED_GAP_BIAS;
        if (aSig >= 0 && bSig >= 0) throw new Error("Non-canonical signed_gap positive alias.");
        var syrSig = L02.encodeFull(aSig, bSig, false);
        var sigHops = syrSig.ops.length > 0 && syrSig.ops[syrSig.ops.length - 1] === 7 ? syrSig.ops.length - 1 : syrSig.ops.length;
        if (sigHops <= 13) throw new Error("Non-canonical signed_gap alias (<=13 hops must use Radix-5 bank).");
        var expSigTag = crc16Radix5(hi16, lo16, syrSig.lspin & 1);
        if (tag16 !== expSigTag) throw new Error("48-bit signed_gap Chiral16 CRC mismatch.");
        return {
          a: zLoc ? zLoc.fromNum(aSig) : aSig,
          b: zLoc ? zLoc.fromNum(bSig) : bSig,
          ops: syrSig.ops,
          tag16: tag16,
          mode: "signed_gap"
        };
      }
      if (cur >= L02_DIRECT_OFFSET) {
        var rem = cur - L02_DIRECT_OFFSET;
        var aDir = Math.trunc(rem / DIRECT15_STRIDE_B);
        var bDir = rem % DIRECT15_STRIDE_B;
        if (aDir > DIRECT15_MAX_A) throw new Error("Out-of-range direct15 coordinate.");
        var syrDir = L02.encodeFull(aDir, bDir, false);
        var dirHops = syrDir.ops.length > 0 && syrDir.ops[syrDir.ops.length - 1] === 7 ? syrDir.ops.length - 1 : syrDir.ops.length;
        if (dirHops <= 13) throw new Error("Non-canonical direct15 alias (<=13 hops must use Radix-5 bank).");
        var expDirTag = crc16Radix5(hi16, lo16, syrDir.lspin & 1);
        if (tag16 !== expDirTag) throw new Error("48-bit direct15 Chiral16 CRC mismatch.");
        return {
          a: zLoc ? zLoc.fromNum(aDir) : aDir,
          b: zLoc ? zLoc.fromNum(bDir) : bDir,
          ops: syrDir.ops,
          tag16: tag16,
          mode: "direct15"
        };
      }
      var revOps = [], lspin = 0;
      while (cur > 1) {
        var digit = cur % 5;
        if (digit >= 3) lspin++;
        revOps.push(digit);
        cur = Math.trunc(cur / 5);
      }
      revOps.reverse();
      revOps.push(7);
      var expTag = crc16Radix5(hi16, lo16, lspin & 1);
      if (tag16 !== expTag) throw new Error("48-bit Radix-5 Chiral16 CRC mismatch.");
      var dec = L02.decodeFull(revOps);
      if (!dec.s38Canonical) throw new Error("48-bit Radix-5 S38 non-canonical fold.");
      return { a: dec.a, b: dec.b, ops: revOps, tag16: tag16, mode: "radix5" };
    }

    function unpackRadix5Frame48(hexStr) {
      var clean = String(hexStr || "").trim().replace(/^0xR5/i, "").replace(/^0x/i, "");
      if (clean.length !== 12) throw new Error("Radix-5 48-bit frame requires 12 hex digits.");
      var b = new Uint8Array(6);
      for (var i = 0; i < 6; i++) b[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
      return unpackRadix5Bytes6(b);
    }

    function healRadix5Frame48(hexStr) {
      var clean = String(hexStr || "").trim().replace(/^0xR5/i, "").replace(/^0x/i, "");
      if (clean.length !== 12) throw new Error("Radix-5 48-bit frame requires 12 hex digits.");
      var b = new Uint8Array(6);
      for (var i = 0; i < 6; i++) b[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
      try {
        var okDec = unpackRadix5Bytes6(b);
        return { alreadyValid: true, healedHex: "0xR5" + bytesToHex(b), bitIdx: -1, decoded: okDec };
      } catch (_) {}

      // Try O(1) syndrome table first, then fallback 48-bit scan (covers lspin LSB bit 47 too!)
      var hi = (b[0] << 8) | b[1], lo = (b[2] << 8) | b[3], tg = (b[4] << 8) | b[5];
      var syn = (crc16Radix5(hi, lo, 0) ^ tg) & 0xFFFE;
      var map = getR5SyndromeMap();
      if (syn === 0) {
        // Only bit 47 (lspin LSB) differs!
        var trial47 = Uint8Array.from(b);
        trial47[5] ^= 1;
        var dec47 = unpackRadix5Bytes6(trial47);
        return { alreadyValid: false, healedHex: "0xR5" + bytesToHex(trial47), bitIdx: 47, decoded: dec47 };
      }
      if (map[syn] !== undefined) {
        var candBit = map[syn];
        var trial = Uint8Array.from(b);
        trial[candBit >>> 3] ^= (1 << (7 - (candBit & 7)));
        try {
          var dec = unpackRadix5Bytes6(trial);
          return { alreadyValid: false, healedHex: "0xR5" + bytesToHex(trial), bitIdx: candBit, decoded: dec };
        } catch (_) {}
      }
      for (var bit = 0; bit < 48; bit++) {
        var t2 = Uint8Array.from(b);
        t2[bit >>> 3] ^= (1 << (7 - (bit & 7)));
        try {
          var d2 = unpackRadix5Bytes6(t2);
          return { alreadyValid: false, healedHex: "0xR5" + bytesToHex(t2), bitIdx: bit, decoded: d2 };
        } catch (_) {}
      }
      throw new Error("Unrecoverable >1-bit fault in 48-bit Radix-5 frame.");
    }

    var radix5Brick = {
      id: "wire.radix5_48",
      doc: {
        summary: "Self-healing 48-bit 0xR5 FermatECC16 wire framer (radix5 <=13 hops, direct15, 4-quadrant signed_gap).",
        in: "[a, b] integer pair in Z[sqrt(2)]",
        out: "'0xR5XXXXXXXXXXXX' 48-bit hex frame with O(1) 48/48 single-bit fault repair",
        guards: ["Preserve 48/48 single-bit FermatECC16 syndrome repair across radix5, direct15, and 4-quadrant signed_gap sub-modes."]
      },
      L02_DIRECT_OFFSET: L02_DIRECT_OFFSET,
      DIRECT15_MAX_A: DIRECT15_MAX_A,
      DIRECT15_MAX_B: DIRECT15_MAX_B,
      encode: function (pair) {
        var syr = L02.encodeFull(pair[0], pair[1], false);
        var h = packRadix5Frame48(syr.ops, syr.lspin);
        if (h) return h;
        var d15 = packDirect15Frame48(pair[0], pair[1], syr.lspin);
        if (d15) return d15;
        var sg = packSignedGapFrame48(pair[0], pair[1], syr.lspin);
        if (sg) return sg;
        throw new RangeError("L02 tape exceeds 13-hop Radix-5, direct15 (0..52946, 0..32767), and signed_gap ([-5440..5439]^2) 48-bit capacity.");
      },
      decode: function (hexStr) {
        var r = unpackRadix5Frame48(hexStr);
        return [r.a, r.b];
      },
      packOps: packRadix5Frame48,
      packDirect15: packDirect15Frame48,
      packSignedGap: packSignedGapFrame48,
      unpack: unpackRadix5Frame48,
      heal: healRadix5Frame48,
      ops: {
        encode: function (pair) { return radix5Brick.encode(pair); },
        decode: function (hexStr) { return radix5Brick.decode(hexStr); },
        packOps: packRadix5Frame48,
        packDirect15: packDirect15Frame48,
        packSignedGap: packSignedGapFrame48,
        unpack: unpackRadix5Frame48,
        heal: healRadix5Frame48
      },
      verify: function () {
        var testVectors = [
          [17, 4, "radix5"],
          [4161, 520, "direct15"],   // 17 L02 hops (>13) -> exercises direct15 upper u32 bank!
          [-4161, 520, "signed_gap"] // 17 L02 hops (>13) signed Utonal -> exercises signed_gap mid-u32 bank!
        ];
        for (var v = 0; v < testVectors.length; v++) {
          var tv = testVectors[v];
          var w = radix5Brick.encode([tv[0], tv[1]]);
          var u = unpackRadix5Frame48(w);
          if (u.mode !== tv[2]) return false;
          var raw = w.slice(4);
          var bytes = new Uint8Array(6);
          for (var i = 0; i < 6; i++) bytes[i] = parseInt(raw.slice(i * 2, i * 2 + 2), 16);
          // Verify 48/48 single-bit repairs across both radix5 and direct15 banks!
          for (var bit = 0; bit < 48; bit++) {
            var bad = Uint8Array.from(bytes);
            bad[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var h = healRadix5Frame48("0xR5" + bytesToHex(bad));
            if (h.alreadyValid || h.healedHex !== w) return false;
          }
        }
        return true;
      }
    };

    // ---- Sub-Brick 4C: 15-Opcode Rosetta Block-A & Zero-Letter ZLQ-12 Kinematic Transducer ----
    var ROS_PRIMITIVES = {
      0:  { code: 0,  kind: "sep",  sym: ";", canon: "clause_break", kin: "break",     tech: "clause_break",    gen: [1, 0],   desc: "Clause boundary separator" },
      1:  { code: 1,  kind: "noun", sym: "_", canon: "base",         kin: "base",      tech: "substrate_field", gen: [2, -1],  desc: "Base datum floor / arena / medium / bus / channel" },
      2:  { code: 2,  kind: "noun", sym: "#", canon: "lattice",      kin: "lattice",   tech: "baseline_cycle",  gen: [3, 2],   desc: "Discrete gear lattice / order / rule / justice / cycle" },
      3:  { code: 3,  kind: "noun", sym: "@", canon: "anchor",       kin: "anchor",    tech: "state_anchor",    gen: [17, 12], desc: "Agent / target / flywheel loop / persistent node / cell" },
      4:  { code: 4,  kind: "noun", sym: "/", canon: "wedge",        kin: "wedge",     tech: "adapter_hook",    gen: [4, 3],   desc: "45 deg undercut wedge / speech-act / tool / valve / codec" },
      5:  { code: 5,  kind: "noun", sym: "^", canon: "incline",      kin: "incline",   tech: "gain_ramp",       gen: [6, 4],   desc: "Stepped phase incline / menace / pressure / load climb" },
      6:  { code: 6,  kind: "noun", sym: "~", canon: "spectrum",     kin: "spectrum",  tech: "signal_stream",   gen: [9, 8],   desc: "Unisolated wave spectrum / flux / inequity / payload stream" },
      7:  { code: 7,  kind: "noun", sym: ">", canon: "gradient",     kin: "gradient",  tech: "vector_sequence", gen: [15, 8],  desc: "Forward drive gradient / path / route / packet trajectory" },
      8:  { code: 8,  kind: "noun", sym: "!", canon: "breaker",      kin: "breaker",   tech: "commit_latch",    gen: [8, 6],   desc: "135 deg Tick-3 safety breaker / snap / verdict / signature" },
      9:  { code: 9,  kind: "noun", sym: "|", canon: "interface",    kin: "interface", tech: "filter_gate",     gen: [12, 8],  desc: "0 deg flat interface wall / sides / threshold / gateway" },
      10: { code: 10, kind: "noun", sym: "$", canon: "becklin",      kin: "becklin",   tech: "drain_sink",      gen: [-4, 3],  desc: "Vertical -z Becklin exhaust / bleed / relief / void sink" },
      11: { code: 11, kind: "verb", sym: "=", canon: "mesh",         kin: "mesh",      tech: "transduce",       gen: [3, 2],   desc: "1:1 phase-lock mesh / blend / align / couple / encode / sync" },
      12: { code: 12, kind: "verb", sym: "+", canon: "torque",       kin: "torque",    tech: "construct",       gen: [6, 4],   desc: "90 deg orthogonal torque / pivot / build / write / escalate" },
      13: { code: 13, kind: "verb", sym: "%", canon: "lever",        kin: "lever",     tech: "actuate",         gen: [3, -2],  desc: "1716 bps pilot fulcrum lever / execute / drive / route / open" },
      14: { code: 14, kind: "verb", sym: "?", canon: "damper",       kin: "damper",    tech: "validate",        gen: [-4, 3],  desc: "2426 bps 8-tick cushion damper / guard / buffer / verify / query" },
      15: { code: 15, kind: "verb", sym: "-", canon: "diverge",      kin: "diverge",   tech: "compress",        gen: [-7, 5],  desc: "180 deg diverge / clamp / beset / block / strip / shed / bleed" }
    };

    var VERB_LEX = {
      // 11: MESH (=) — 1:1 lock, blend, align, couple, transduce, synchronize
      "mesh":[11,"mesh"],"blend":[11,"mesh_blend"],"mix":[11,"mesh_blend"],"fuse":[11,"mesh_fuse"],
      "merge":[11,"mesh_fuse"],"weave":[11,"mesh_weave"],"wove":[11,"mesh_weave"],"bind":[11,"mesh_bind"],
      "bound":[11,"mesh_bind"],"tie":[11,"mesh_bind"],"knit":[11,"mesh_bind"],"link":[11,"mesh_link"],
      "couple":[11,"mesh_couple"],"join":[11,"mesh_couple"],"combine":[11,"mesh_blend"],"unite":[11,"mesh_couple"],
      "align":[11,"mesh_align"],"match":[11,"mesh_align"],"sync":[11,"mesh_sync"],"synchronize":[11,"mesh_sync"],
      "lock":[11,"mesh_lock"],"engage":[11,"mesh_lock"],"translate":[11,"mesh_transduce"],"transduce":[11,"mesh_transduce"],
      "convert":[11,"mesh_transduce"],"encode":[11,"mesh_encode"],"decode":[11,"mesh_decode"],"unpack":[11,"mesh_decode"],
      "map":[11,"mesh_map"],"parse":[11,"mesh_parse"],"exchange":[11,"mesh_exchange"],"trade":[11,"mesh_exchange"],
      "share":[11,"mesh_share"],"agree":[11,"mesh_align"],"nod":[11,"mesh_align"],"codraft":[11,"mesh_couple"],
      "co-draft":[11,"mesh_couple"],"collaborate":[11,"mesh_couple"],
      // 12: TORQUE (+) — 90 deg pivot, turn, construct, write, mount, escalate
      "torque":[12,"torque"],"pivot":[12,"torque_pivot"],"turn":[12,"torque_pivot"],"steer":[12,"torque_steer"],
      "rotate":[12,"torque_rotate"],"swing":[12,"torque_pivot"],"swung":[12,"torque_pivot"],"twist":[12,"torque_twist"],
      "redirect":[12,"torque_pivot"],"shift":[12,"torque_shift"],"detour":[12,"torque_pivot"],"cross":[12,"torque_cross"],
      "build":[12,"torque_build"],"built":[12,"torque_build"],"create":[12,"torque_build"],"make":[12,"torque_build"],
      "made":[12,"torque_build"],"construct":[12,"torque_build"],"assemble":[12,"torque_assemble"],"compile":[12,"torque_assemble"],
      "write":[12,"torque_commit"],"wrote":[12,"torque_commit"],"written":[12,"torque_commit"],"add":[12,"torque_add"],
      "mount":[12,"torque_mount"],"install":[12,"torque_mount"],"deploy":[12,"torque_deploy"],"place":[12,"torque_stage"],
      "set":[12,"torque_stage"],"put":[12,"torque_stage"],"lay":[12,"torque_stage"],"laid":[12,"torque_stage"],
      "climb":[12,"torque_climb"],"rise":[12,"torque_climb"],"rose":[12,"torque_climb"],"escalate":[12,"torque_climb"],
      "exceed":[12,"torque_exceed"],"emit":[12,"torque_emit"],"design":[12,"torque_build"],"stage":[12,"torque_stage"],
      // 13: LEVER (%) — 1716 bps pilot fulcrum, execute, strike, drive, route, open, unlatch
      "lever":[13,"lever"],"actuate":[13,"lever_actuate"],"use":[13,"lever_actuate"],"apply":[13,"lever_apply"],
      "run":[13,"lever_execute"],"ran":[13,"lever_execute"],"execute":[13,"lever_execute"],"perform":[13,"lever_execute"],
      "strike":[13,"lever_strike"],"struck":[13,"lever_strike"],"hit":[13,"lever_strike"],"fire":[13,"lever_strike"],
      "shoot":[13,"lever_strike"],"shot":[13,"lever_strike"],"smite":[13,"lever_strike"],"launch":[13,"lever_launch"],
      "drive":[13,"lever_drive"],"drove":[13,"lever_drive"],"push":[13,"lever_drive"],"press":[13,"lever_drive"],
      "thrust":[13,"lever_drive"],"force":[13,"lever_drive"],"pound":[13,"lever_drive"],"hammer":[13,"lever_drive"],
      "bark":[13,"lever_project"],"declare":[13,"lever_project"],"speak":[13,"lever_project"],"spoke":[13,"lever_project"],
      "deliver":[13,"lever_deliver"],"lead":[13,"lever_guide"],"led":[13,"lever_guide"],"walk":[13,"lever_advance"],
      "step":[13,"lever_advance"],"march":[13,"lever_advance"],"move":[13,"lever_advance"],"slip":[13,"lever_slip"],
      "slide":[13,"lever_slip"],"slid":[13,"lever_slip"],"thread":[13,"lever_slip"],"nudge":[13,"lever_nudge"],
      "pry":[13,"lever_pry"],"pried":[13,"lever_pry"],"unlatch":[13,"lever_unlatch"],"open":[13,"lever_open"],
      "unlock":[13,"lever_open"],"loosen":[13,"lever_open"],"release":[13,"lever_release"],"free":[13,"lever_release"],
      "route":[13,"lever_route"],"bypass":[13,"lever_bypass"],"send":[13,"lever_dispatch"],"sent":[13,"lever_dispatch"],
      "forward":[13,"lever_route"],"transmit":[13,"lever_route"],"inject":[13,"lever_inject"],"expose":[13,"lever_expose"],
      "reveal":[13,"lever_expose"],"uncover":[13,"lever_expose"],"admit":[13,"lever_expose"],"trigger":[13,"lever_trigger"],
      "switch":[13,"lever_route"],"sort":[13,"lever_sort"],"seek":[13,"lever_seek"],"want":[13,"lever_seek"],
      "fix":[13,"lever_repair"],"heal":[13,"lever_repair"],"repair":[13,"lever_repair"],"sample":[13,"lever_probe"],
      // 14: DAMPER (?) — 2426 bps 8-tick cushion, guard, hold, buffer, verify, query
      "damper":[14,"damper"],"cushion":[14,"damper_cushion"],"absorb":[14,"damper_absorb"],"soften":[14,"damper_cushion"],
      "buffer":[14,"damper_buffer"],"queue":[14,"damper_buffer"],"shield":[14,"damper_shield"],"protect":[14,"damper_shield"],
      "guard":[14,"damper_guard"],"shepherd":[14,"damper_guard"],"hold":[14,"damper_hold"],"held":[14,"damper_hold"],
      "keep":[14,"damper_hold"],"kept":[14,"damper_hold"],"retain":[14,"damper_retain"],"preserve":[14,"damper_preserve"],
      "store":[14,"damper_store"],"anchor":[14,"damper_hold"],"brace":[14,"damper_brace"],"pause":[14,"damper_settle"],
      "settle":[14,"damper_settle"],"wait":[14,"damper_settle"],"rest":[14,"damper_settle"],"accept":[14,"damper_settle"],
      "validate":[14,"damper_verify"],"verify":[14,"damper_verify"],"check":[14,"damper_verify"],"audit":[14,"damper_inspect"],
      "inspect":[14,"damper_inspect"],"monitor":[14,"damper_monitor"],"watch":[14,"damper_monitor"],"test":[14,"damper_probe"],
      "ask":[14,"damper_query"],"query":[14,"damper_query"],"remember":[14,"damper_retain"],"know":[14,"damper_retain"],
      // 15: DIVERGE (-) — 180 deg clamp, beset, block, surround, strip, shed, bleed, part
      "diverge":[15,"diverge"],"beset":[15,"diverge_beset"],"surround":[15,"diverge_beset"],"hem":[15,"diverge_beset"],
      "siege":[15,"diverge_beset"],"corner":[15,"diverge_beset"],"trap":[15,"diverge_clamp"],"jam":[15,"diverge_clamp"],
      "clamp":[15,"diverge_clamp"],"block":[15,"diverge_block"],"bar":[15,"diverge_block"],"fortify":[15,"diverge_block"],
      "halt":[15,"diverge_block"],"stop":[15,"diverge_block"],"stall":[15,"diverge_block"],"freeze":[15,"diverge_clamp"],
      "froze":[15,"diverge_clamp"],"seal":[15,"diverge_clamp"],"close":[15,"diverge_close"],"shut":[15,"diverge_close"],
      "slam":[15,"diverge_close"],"refuse":[15,"diverge_reject"],"deny":[15,"diverge_reject"],"reject":[15,"diverge_reject"],
      "compress":[15,"diverge_compress"],"pack":[15,"diverge_compress"],"reduce":[15,"diverge_reduce"],"cut":[15,"diverge_cut"],
      "lower":[15,"diverge_yield"],"yield":[15,"diverge_yield"],"drop":[15,"diverge_shed"],"shed":[15,"diverge_shed"],
      "strip":[15,"diverge_strip"],"scrub":[15,"diverge_strip"],"prune":[15,"diverge_prune"],"peel":[15,"diverge_strip"],
      "clear":[15,"diverge_drain"],"flush":[15,"diverge_drain"],"drain":[15,"diverge_drain"],"bleed":[15,"diverge_bleed"],
      "bled":[15,"diverge_bleed"],"vent":[15,"diverge_bleed"],"exit":[15,"diverge_exit"],"escape":[15,"diverge_exit"],
      "collapse":[15,"diverge_sink"],"fall":[15,"diverge_sink"],"fell":[15,"diverge_sink"],"sink":[15,"diverge_sink"],
      "sank":[15,"diverge_sink"],"isolate":[15,"diverge_part"],"decouple":[15,"diverge_part"],"separate":[15,"diverge_part"],
      "split":[15,"diverge_part"],"part":[15,"diverge_part"],"quit":[15,"diverge_part"],"leave":[15,"diverge_part"],
      "left":[15,"diverge_part"],"depart":[15,"diverge_part"],"destroy":[15,"diverge_sever"],"sever":[15,"diverge_sever"]
    };

    var NOUN_LEX = {
      // 1: BASE (_) — Datum floor, arena, medium, container, world
      "base":[1,"datum_base"],"floor":[1,"datum_base"],"ground":[1,"datum_base"],"earth":[1,"datum_base"],
      "world":[1,"datum_base"],"field":[1,"datum_base"],"arena":[1,"datum_base"],"medium":[1,"datum_base"],
      "channel":[1,"datum_base"],"channels":[1,"datum_base"],"chamber":[1,"datum_base"],"bus":[1,"datum_base"],
      "track":[1,"datum_base"],"browser":[1,"datum_base"],"network":[1,"datum_base"],"room":[1,"datum_base"],
      "kitchen":[1,"datum_base"],"hall":[1,"datum_base"],"courtyard":[1,"datum_base"],"corridor":[1,"datum_base"],
      "water":[1,"datum_base"],"strait":[1,"datum_base"],"valley":[1,"datum_base"],"desk":[1,"datum_base"],
      "stage":[1,"datum_base"],"foundation":[1,"datum_base"],"substrate":[1,"datum_base"],
      // 2: LATTICE (#) — Discrete gear grid, law, justice, order, rule, clock, rhythm
      "lattice":[2,"order_lattice"],"grid":[2,"order_lattice"],"matrix":[2,"order_lattice"],"order":[2,"order_lattice"],
      "orders":[2,"order_lattice"],"law":[2,"order_lattice"],"justice":[2,"order_lattice"],"truth":[2,"order_lattice"],
      "rule":[2,"order_lattice"],"rules":[2,"order_lattice"],"code":[2,"order_lattice"],"charter":[2,"order_lattice"],
      "policy":[2,"order_lattice"],"protocol":[2,"order_lattice"],"system":[2,"order_lattice"],"clock":[2,"cycle_lattice"],
      "equilibrium":[2,"cycle_lattice"],"cycle":[2,"cycle_lattice"],"retries":[2,"cycle_lattice"],"loop":[2,"cycle_lattice"],
      "standby":[2,"cycle_lattice"],"tempo":[2,"cycle_lattice"],"rhythm":[2,"cycle_lattice"],"routine":[2,"cycle_lattice"],
      "table":[2,"order_lattice"],"schedule":[2,"cycle_lattice"],
      // 3: ANCHOR / LOOP (@) — Agent, target, person, flywheel, node, cell, storage
      "anchor":[3,"state_anchor"],"flywheel":[3,"rotor_anchor"],"rotor":[3,"rotor_anchor"],"storage":[3,"state_anchor"],
      "record":[3,"state_anchor"],"records":[3,"state_anchor"],"node":[3,"state_anchor"],"nodes":[3,"state_anchor"],
      "module":[3,"state_anchor"],"register":[3,"state_anchor"],"cell":[3,"state_anchor"],"stack":[3,"state_anchor"],
      "project":[3,"state_anchor"],"tape":[3,"state_anchor"],"tapes":[3,"state_anchor"],"vault":[3,"state_anchor"],
      "target":[3,"target_anchor"],"targets":[3,"target_anchor"],"goal":[3,"target_anchor"],"prize":[3,"target_anchor"],
      "man":[3,"agent_anchor"],"men":[3,"agent_anchor"],"woman":[3,"agent_anchor"],"women":[3,"agent_anchor"],
      "person":[3,"agent_anchor"],"people":[3,"agent_anchor"],"brother":[3,"agent_anchor"],"brothers":[3,"agent_anchor"],
      "shepherd":[3,"agent_anchor"],"keeper":[3,"agent_anchor"],"finder":[3,"agent_anchor"],"custodian":[3,"agent_anchor"],
      "captain":[3,"agent_anchor"],"captains":[3,"agent_anchor"],"crew":[3,"agent_anchor"],"crews":[3,"agent_anchor"],
      "chef":[3,"agent_anchor"],"executive":[3,"agent_anchor"],"executives":[3,"agent_anchor"],"chief":[3,"agent_anchor"],
      "operative":[3,"agent_anchor"],"analyst":[3,"agent_anchor"],"analysts":[3,"agent_anchor"],"rival":[3,"agent_anchor"],
      "rivals":[3,"agent_anchor"],"vessel":[3,"state_anchor"],"vessels":[3,"state_anchor"],"printer":[3,"fixture_anchor"],
      "compass":[3,"fixture_anchor"],"skiff":[3,"fixture_anchor"],"craft":[3,"fixture_anchor"],
      // 4: WEDGE (/) — 45 deg undercut probe, speech-act, declaration, tool, valve, codec
      "wedge":[4,"undercut_wedge"],"declaration":[4,"speech_wedge"],"statement":[4,"speech_wedge"],"speech":[4,"speech_wedge"],
      "voice":[4,"speech_wedge"],"quote":[4,"speech_wedge"],"passage":[4,"speech_wedge"],"sermon":[4,"speech_wedge"],
      "verdict":[4,"speech_wedge"],"lecture":[4,"speech_wedge"],"proposal":[4,"speech_wedge"],"gesture":[4,"oblique_wedge"],
      "decoy":[4,"oblique_wedge"],"feint":[4,"oblique_wedge"],"probe":[4,"oblique_wedge"],"pin":[4,"tool_wedge"],
      "key":[4,"tool_wedge"],"blade":[4,"tool_wedge"],"spoon":[4,"tool_wedge"],"saucepan":[4,"tool_wedge"],
      "towel":[4,"tool_wedge"],"rosin":[4,"tool_wedge"],"bow":[4,"tool_wedge"],"plugin":[4,"adapter_wedge"],
      "valve":[4,"adapter_wedge"],"bypass":[4,"oblique_wedge"],"transducer":[4,"adapter_wedge"],"codec":[4,"adapter_wedge"],
      "tool":[4,"tool_wedge"],"pulse":[4,"oblique_wedge"],"adapter":[4,"adapter_wedge"],"lever":[4,"tool_wedge"],
      // 5: INCLINE (^) — Stepped phase climb, menace, threat, pressure, tension, load
      "incline":[5,"phase_incline"],"ramp":[5,"phase_incline"],"slope":[5,"phase_incline"],"pressure":[5,"pressure_incline"],
      "throughput":[5,"load_incline"],"load":[5,"load_incline"],"menace":[5,"pressure_incline"],"threat":[5,"pressure_incline"],
      "danger":[5,"pressure_incline"],"wrath":[5,"pressure_incline"],"anger":[5,"pressure_incline"],"fury":[5,"pressure_incline"],
      "vengeance":[5,"pressure_incline"],"tension":[5,"pressure_incline"],"stress":[5,"pressure_incline"],"strain":[5,"pressure_incline"],
      "surge":[5,"load_incline"],"escalation":[5,"phase_incline"],"perfectionism":[5,"pressure_incline"],"crisis":[5,"pressure_incline"],
      "force":[5,"load_incline"],"weight":[5,"load_incline"],"power":[5,"load_incline"],"burden":[5,"load_incline"],
      // 6: SPECTRUM (~) — Unisolated wave sum, inequity, chatter, crosstalk, payload, flux
      "spectrum":[6,"wave_spectrum"],"payload":[6,"wave_spectrum"],"payloads":[6,"wave_spectrum"],"telemetry":[6,"wave_spectrum"],
      "log":[6,"wave_spectrum"],"logs":[6,"wave_spectrum"],"word":[6,"wave_spectrum"],"words":[6,"wave_spectrum"],
      "text":[6,"wave_spectrum"],"nonce":[6,"wave_spectrum"],"nonces":[6,"wave_spectrum"],"identifiers":[6,"wave_spectrum"],
      "current":[6,"wave_spectrum"],"spin":[6,"wave_spectrum"],"spins":[6,"wave_spectrum"],"pages":[6,"wave_spectrum"],
      "signal":[6,"wave_spectrum"],"signals":[6,"wave_spectrum"],"stream":[6,"wave_spectrum"],"wave":[6,"wave_spectrum"],
      "waves":[6,"wave_spectrum"],"wake":[6,"wave_spectrum"],"wakes":[6,"wave_spectrum"],"flux":[6,"wave_spectrum"],
      "chatter":[6,"shear_spectrum"],"commotion":[6,"shear_spectrum"],"distraction":[6,"shear_spectrum"],"alarm":[6,"shear_spectrum"],
      "inequity":[6,"shear_spectrum"],"inequities":[6,"shear_spectrum"],"tyranny":[6,"shear_spectrum"],"malice":[6,"shear_spectrum"],
      "chaos":[6,"shear_spectrum"],"evil":[6,"shear_spectrum"],"ripple":[6,"wave_spectrum"],"crosstalk":[6,"shear_spectrum"],
      // 7: GRADIENT (>) — Forward drive head, path, trajectory, route, wire, packet
      "gradient":[7,"drive_gradient"],"path":[7,"drive_gradient"],"paths":[7,"drive_gradient"],"way":[7,"drive_gradient"],
      "road":[7,"drive_gradient"],"course":[7,"drive_gradient"],"route":[7,"drive_gradient"],"line":[7,"drive_gradient"],
      "trajectory":[7,"drive_gradient"],"direction":[7,"drive_gradient"],"advance":[7,"drive_gradient"],"stride":[7,"drive_gradient"],
      "wire":[7,"drive_gradient"],"wires":[7,"drive_gradient"],"packet":[7,"drive_gradient"],"packets":[7,"drive_gradient"],
      "strings":[7,"drive_gradient"],"vector":[7,"drive_gradient"],"vectors":[7,"drive_gradient"],"thread":[7,"drive_gradient"],
      "threads":[7,"drive_gradient"],"feed":[7,"drive_gradient"],"throttle":[7,"drive_gradient"],
      // 8: BREAKER (!) — 135 deg Tick-3 safety snap, lock, signature, deadline, breach
      "breaker":[8,"snap_breaker"],"latch":[8,"snap_breaker"],"signature":[8,"snap_breaker"],"signatures":[8,"snap_breaker"],
      "state":[8,"snap_breaker"],"magnetization":[8,"snap_breaker"],"snap":[8,"snap_breaker"],"strike":[8,"snap_breaker"],
      "breach":[8,"snap_breaker"],"lockup":[8,"snap_breaker"],"deadlock":[8,"snap_breaker"],"jam":[8,"snap_breaker"],
      "vote":[8,"snap_breaker"],"deadline":[8,"snap_breaker"],"merger":[8,"snap_breaker"],"buyout":[8,"snap_breaker"],
      "climax":[8,"snap_breaker"],"shock":[8,"snap_breaker"],"rupture":[8,"snap_breaker"],
      // 9: INTERFACE (|) — 0 deg flat barrier wall, sides, edge, doorway, gateway, threshold
      "interface":[9,"barrier_interface"],"gateway":[9,"barrier_interface"],"limit":[9,"barrier_interface"],"limits":[9,"barrier_interface"],
      "ceiling":[9,"barrier_interface"],"clearance":[9,"barrier_interface"],"schema":[9,"barrier_interface"],"barrier":[9,"barrier_interface"],
      "barriers":[9,"barrier_interface"],"gate":[9,"barrier_interface"],"gates":[9,"barrier_interface"],"audits":[9,"barrier_interface"],
      "side":[9,"barrier_interface"],"sides":[9,"barrier_interface"],"wall":[9,"barrier_interface"],"walls":[9,"barrier_interface"],
      "door":[9,"barrier_interface"],"doors":[9,"barrier_interface"],"doorway":[9,"barrier_interface"],"turnstile":[9,"barrier_interface"],
      "checkpoint":[9,"barrier_interface"],"blockade":[9,"barrier_interface"],"pass":[9,"barrier_interface"],"threshold":[9,"barrier_interface"],
      "edge":[9,"barrier_interface"],"border":[9,"barrier_interface"],"flank":[9,"barrier_interface"],"front":[9,"barrier_interface"],
      // 10: BECKLIN ($) — Vertical -z exhaust shaft, bleed, heat, darkness, relief, void
      "becklin":[10,"exhaust_becklin"],"heat":[10,"exhaust_becklin"],"noise":[10,"exhaust_becklin"],"sink":[10,"exhaust_becklin"],
      "drain":[10,"exhaust_becklin"],"exhaust":[10,"exhaust_becklin"],"void":[10,"exhaust_becklin"],"shadow":[10,"exhaust_becklin"],
      "darkness":[10,"exhaust_becklin"],"dust":[10,"exhaust_becklin"],"ash":[10,"exhaust_becklin"],"waste":[10,"exhaust_becklin"],
      "loss":[10,"exhaust_becklin"],"lull":[10,"exhaust_becklin"],"silence":[10,"exhaust_becklin"],"relief":[10,"exhaust_becklin"]
    };

    var NEG_WORDS = { "not":1,"never":1,"neither":1,"nor":1,"without":1,"no":1,"none":1,"cannot":1,"nobody":1,"nothing":1 };
    var COND_WORDS = { "if":1,"when":1,"whenever":1,"unless":1,"provided":1,"until":1,"before":1,"after":1,"once":1 };
    var WH_WORDS = { "what":1,"how":1,"why":1,"where":1,"who":1,"which":1,"whom":1,"whose":1 };
    var COLLAB_WORDS = { "you":"peer_anchor","we":"dyad_anchor","us":"dyad_anchor","i":"origin_anchor","me":"origin_anchor" };
    var DETERMINERS = {
      "the":1,"a":1,"an":1,"this":1,"that":1,"these":1,"those":1,"my":1,"our":1,"your":1,"his":1,"her":1,"its":1,"their":1,
      "each":1,"every":1,"either":1,"any":1,"some":1,"all":1,"both":1,"many":1,"most":1,"few":1,"several":1,"such":1,"another":1,"other":1
    };
    var KEPT_PREPS = {
      "of":1,"on":1,"in":1,"at":1,"by":1,"with":1,"from":1,"into":1,"onto":1,"across":1,"through":1,
      "under":1,"underneath":1,"beneath":1,"over":1,"between":1,"around":1,"against":1,"toward":1,"towards":1,
      "via":1,"for":1,"to":1,"upon":1,"throughout":1,"amid":1,"amidst":1,"near":1
    };
    var CONNECTORS = {
      "to":1,"into":1,"onto":1,"from":1,"at":1,"in":1,"on":1,"by":1,"for":1,"with":1,"via":1,"about":1,
      "across":1,"through":1,"under":1,"underneath":1,"beneath":1,"over":1,"above":1,"below":1,"between":1,"around":1,"against":1,"among":1,
      "within":1,"inside":1,"outside":1,"behind":1,"beside":1,"along":1,"alongside":1,"during":1,"since":1,"upon":1,"throughout":1,"amid":1,"amidst":1,"near":1,
      "toward":1,"towards":1,"while":1,"although":1,"though":1,"instead":1,"than":1,
      "then":1,"and":1,"or":1,"but":1,"so":1,"that":1,"because":1,"as":1,"the":1,"a":1,"an":1,
      "this":1,"these":1,"those":1,"its":1,"their":1,"theirs":1,"our":1,"ours":1,"your":1,"yours":1,"my":1,"mine":1,
      "his":1,"her":1,"hers":1,"he":1,"him":1,"she":1,"they":1,"them":1,"it":1,"there":1,"here":1,
      "all":1,"both":1,"each":1,"every":1,"any":1,"some":1,"many":1,"most":1,"few":1,"other":1,"another":1,"such":1,"own":1,"else":1,
      "am":1,"is":1,"are":1,"was":1,"were":1,"be":1,"been":1,"being":1,"do":1,"does":1,"did":1,"have":1,"has":1,"had":1,"shall":1,
      "may":1,"might":1,"must":1,"can":1,"could":1,"would":1,"should":1,"will":1,"back":1,"up":1,"down":1,"out":1,"off":1,"aside":1,"of":1
    };
    var MODIFIERS = {
      "incoming":1,"edge":1,"non-critical":1,"oblique":1,"pilot":1,"excess":1,"normal-incidence":1,
      "asynchronous":1,"cryptographic":1,"untrusted":1,"mutual":1,"shared":1,"raw":1,"prior":1,
      "automated":1,"operational":1,"kinematic":1,"reversible":1,"noisy":1,"horizontal":1,
      "localized":1,"electric-field":1,"magnetic":1,"non-volatile":1,"zero-letter":1,"redundant":1,
      "intense":1,"biblical":1,"quasi-biblical":1,"pulp":1,"philosophical":1,"righteous":1,"selfish":1,
      "evil":1,"weak":1,"blessed":1,"great":1,"furious":1,"single":1,"working":1,"heavy":1,"heavy-metal":1,
      "plain":1,"narrow":1,"open":1,"closed":1,"cramped":1,"warm":1,"brief":1,"final":1,"early":1,"hostile":1,
      "quiet":1,"fierce":1,"permanent":1,"equal":1,"rival":1,"opposite":1,"antiparallel":1,"strict":1,"frontal":1,
      "baseline":1,"api":1,"session":1,"one":1,"two":1,"three":1,"four":1,"five":1,"six":1,"seven":1,"eight":1,
      "nine":1,"ten":1,"first":1,"second":1,"third":1
    };

    var IRREG_PARTICIPLES = {
      "bent":1,"broken":1,"lost":1,"stolen":1,"frozen":1,"woven":1,"torn":1,"worn":1,
      "hidden":1,"written":1,"driven":1,"fallen":1,"sworn":1,"shaken":1,"taken":1,"drawn":1
    };

    function hasFiniteVerbAheadInClause(rawWords, startIdx) {
      var Lex = getLexOps();
      for (var j = startIdx; j < rawWords.length && j <= startIdx + 7; j++) {
        var tok = rawWords[j];
        var p = peelPossessive(stripPunct(tok));
        var nlw = p.stem.toLowerCase();
        if (nlw) {
          if (nlw === "is" || nlw === "are" || nlw === "was" || nlw === "were" ||
              nlw === "has" || nlw === "have" || nlw === "had" || nlw === "can" ||
              nlw === "will" || nlw === "shall" || nlw === "must" || nlw === "should" ||
              nlw === "may" || nlw === "might" || nlw === "could" || nlw === "would" ||
              nlw === "do" || nlw === "does" || nlw === "did") {
            return true;
          }
          if (!CONNECTORS[nlw] && !COND_WORDS[nlw] && !NEG_WORDS[nlw] && !WH_WORDS[nlw]) {
            if (Lex) {
              var lr = Lex.resolveCompositional(nlw);
              if (lr.code >= 0) {
                var ld = Lex.decode(lr.code);
                if (ld.tap === Lex.TAP_VERB) return true;
                if (ld.tap === Lex.TAP_DUAL) {
                  var prevTok = j > 0 ? peelPossessive(stripPunct(rawWords[j - 1])).stem.toLowerCase() : "";
                  var nxtTok = (j + 1 < rawWords.length) ? peelPossessive(stripPunct(rawWords[j + 1])).stem.toLowerCase() : "";
                  if (!DETERMINERS[prevTok] && (DETERMINERS[nxtTok] || lr.inflectedVerb || lr.pluralNoun)) return true;
                }
              }
            } else if (VERB_LEX[nlw]) {
              return true;
            }
          }
        }
        if (/[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(tok)) return false;
      }
      return false;
    }

    function isNextWordHeadNoun(rawWords, idx, curOrig, curIsPlural, clauseHasVerb, activePrep) {
      if (curIsPlural) return false;
      if (/[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(curOrig)) return false;
      if (idx + 1 >= rawWords.length) return false;
      var nxtOrig = rawWords[idx + 1];
      var nxtPeel = peelPossessive(stripPunct(nxtOrig));
      if (nxtPeel.poss) return false;
      var nlw = nxtPeel.stem.toLowerCase();
      if (!nlw || CONNECTORS[nlw] || NEG_WORDS[nlw] || COND_WORDS[nlw] || WH_WORDS[nlw] || COLLAB_WORDS[nlw]) return false;
      if (isLikelyAdjectiveOrAdverb(nlw)) return false;

      var Lex = getLexOps();
      if (Lex) {
        var nRes = Lex.resolveCompositional(nlw);
        if (nRes.code >= 0) {
          var nd = Lex.decode(nRes.code);
          if (nd.tap === Lex.TAP_MOD || nd.tap === Lex.TAP_PHATIC || nd.tap === Lex.TAP_CONN) return false;
          if (nd.tap === Lex.TAP_VERB || nRes.inflectedVerb) return false;
          if (!clauseHasVerb && !activePrep && nd.tap === Lex.TAP_DUAL) {
            var nxtHasBrk = /[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(nxtOrig);
            var afterLw = (!nxtHasBrk && idx + 2 < rawWords.length)
              ? peelPossessive(stripPunct(rawWords[idx + 2])).stem.toLowerCase()
              : "";
            if (afterLw && (DETERMINERS[afterLw] || COLLAB_WORDS[afterLw])) return false;
            if (nRes.pluralNoun && !hasFiniteVerbAheadInClause(rawWords, idx + 2)) return false;
          }
          return nd.nounOp >= 1;
        }
      }
      if (lookupNounLex(nlw)) return true;
      return false;
    }

    function stripPunct(s) {
      return String(s || "").replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9\x27\u2019-]+$/g, "");
    }

    function peelPossessive(w) {
      if (/(?:\x27s|\u2019s)$/i.test(w)) return { stem: w.slice(0, -2), poss: true };
      if (/(?:s\x27|s\u2019)$/i.test(w) && w.length > 3) return { stem: w.slice(0, -1), poss: true };
      return { stem: w, poss: false };
    }

    function isLikelyAdjectiveOrAdverb(lw) {
      if (/^\d+$/.test(lw)) return true;
      if (MODIFIERS[lw]) return true;
      var lexMod = getLexOps();
      if (lexMod) {
        var lr = lexMod.resolveCompositional(lw);
        if (lr.code >= 0) {
          var ld = lexMod.decode(lr.code);
          return ld.tap === lexMod.TAP_MOD;
        }
      }
      if (NOUN_LEX[lw] || VERB_LEX[lw] || CONNECTORS[lw]) return false;
      if (lw.indexOf("-") > 0 && /^(?:quasi|pseudo|semi|multi|non|anti|pre|post|sub|hyper|ultra|self|cross|co)-/.test(lw)) return true;
      if (lw.length >= 6 && /(?:ical|ious|eous|able|ible|less|like)$/.test(lw)) return true;
      if (lw.length >= 5 && /(?:ous|ish|ive|ful)$/.test(lw)) return true;
      if (lw.length >= 6 && /ly$/.test(lw) && !/(?:family|supply|reply|ally|assembly|anomaly)$/.test(lw)) return true;
      if (lw.length >= 7 && /(?:al|ic)$/.test(lw) && !/(?:signal|terminal|channel|journal|material|metal|animal|capital|hospital|arrival|proposal|refusal|approval|removal|trial|denial|burial|panic|traffic|fabric|metric|topic|logic|music|public|republic)$/.test(lw)) return true;
      return false;
    }

    function hasFollowingNominalHead(rawWords, idx) {
      var Lex = getLexOps();
      for (var j = idx + 1; j < rawWords.length && j <= idx + 4; j++) {
        var tok = rawWords[j];
        var hasBrk = /[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(tok);
        var p = peelPossessive(stripPunct(tok));
        var nlw = p.stem.toLowerCase();
        if (!nlw) {
          if (hasBrk) return false;
          continue;
        }
        if (CONNECTORS[nlw] || COND_WORDS[nlw] || NEG_WORDS[nlw] || WH_WORDS[nlw] || COLLAB_WORDS[nlw]) return false;
        if (Lex) {
          var lr = Lex.resolveCompositional(nlw);
          if (lr.code >= 0) {
            var ld = Lex.decode(lr.code);
            if (ld.tap === Lex.TAP_MOD) {
              if (hasBrk) return false;
              continue;
            }
            if (ld.tap === Lex.TAP_PHATIC || ld.tap === Lex.TAP_CONN) return false;
            if (ld.tap === Lex.TAP_VERB) {
              if (!hasBrk && lr.inflectedVerb && nlw.slice(-2) === "ed" && j < idx + 4) continue;
              return false;
            }
            return true;
          }
        }
        if (!isLikelyAdjectiveOrAdverb(nlw)) return true;
        if (hasBrk) return false;
      }
      return false;
    }

    function lookupVerb(lw, prevLw, prevWasPoss, hasPendingMod) {
      if (!lw || lw.length < 3 || prevWasPoss || CONNECTORS[lw] || NEG_WORDS[lw] || COND_WORDS[lw] || WH_WORDS[lw] || COLLAB_WORDS[lw]) return null;
      var passiveAux = (prevLw === "is" || prevLw === "are" || prevLw === "was" || prevLw === "were" || prevLw === "be" || prevLw === "been" || prevLw === "being" || prevLw === "get" || prevLw === "got");
      if (DETERMINERS[prevLw] || (hasPendingMod && !passiveAux)) return null;
      if (MODIFIERS[lw] && !VERB_LEX[lw]) return null;

      if (VERB_LEX[lw]) {
        // Disambiguate noun/verb homographs after prepositions unless -ing gerund
        if (KEPT_PREPS[prevLw] && prevLw !== "to" && NOUN_LEX[lw]) return null;
        return VERB_LEX[lw];
      }
      if (lw.length > 4 && lw.slice(-3) === "ing") {
        if (NOUN_LEX[lw]) return null;
        var b1 = lw.slice(0, -3);
        if (VERB_LEX[b1]) return VERB_LEX[b1];
        if (VERB_LEX[b1 + "e"]) return VERB_LEX[b1 + "e"];
        if (b1.length > 2 && b1.charAt(b1.length - 1) === b1.charAt(b1.length - 2) && VERB_LEX[b1.slice(0, -1)]) {
          return VERB_LEX[b1.slice(0, -1)];
        }
      }
      if (lw.length > 4 && lw.slice(-2) === "ed") {
        var b2 = lw.slice(0, -2);
        if (VERB_LEX[b2]) return VERB_LEX[b2];
        if (VERB_LEX[lw.slice(0, -1)]) return VERB_LEX[lw.slice(0, -1)];
        if (b2.slice(-1) === "i" && VERB_LEX[b2.slice(0, -1) + "y"]) return VERB_LEX[b2.slice(0, -1) + "y"];
        if (b2.length > 2 && b2.charAt(b2.length - 1) === b2.charAt(b2.length - 2) && VERB_LEX[b2.slice(0, -1)]) {
          return VERB_LEX[b2.slice(0, -1)];
        }
      }
      if (!KEPT_PREPS[prevLw] && lw.length > 4 && lw.slice(-2) === "es") {
        if (VERB_LEX[lw.slice(0, -2)]) return VERB_LEX[lw.slice(0, -2)];
        if (lw.slice(-3) === "ies" && VERB_LEX[lw.slice(0, -3) + "y"]) return VERB_LEX[lw.slice(0, -3) + "y"];
      }
      if (!KEPT_PREPS[prevLw] && lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss") {
        var sStem = lw.slice(0, -1);
        if (VERB_LEX[sStem] && !NOUN_LEX[lw]) return VERB_LEX[sStem];
      }
      return null;
    }

    function lookupNounLex(lw) {
      if (NOUN_LEX[lw]) return NOUN_LEX[lw];
      if (lw.length > 4 && lw.slice(-3) === "ies" && NOUN_LEX[lw.slice(0, -3) + "y"]) return NOUN_LEX[lw.slice(0, -3) + "y"];
      if (lw.length > 4 && lw.slice(-2) === "es" && NOUN_LEX[lw.slice(0, -2)]) return NOUN_LEX[lw.slice(0, -2)];
      if (lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss" && NOUN_LEX[lw.slice(0, -1)]) return NOUN_LEX[lw.slice(0, -1)];
      return null;
    }

    function classifyNoun(lw, isProperOrPoss, isNominalizedAdj, prep, lastVerbOp) {
      var direct = lookupNounLex(lw);
      if (direct) return direct;
      if (isNominalizedAdj) return [3, "group_anchor"];
      if (isProperOrPoss) return [3, "agent_anchor"];
      // Morphological noun geometry
      if (/(?:tion|sion)$/.test(lw)) {
        if (/(?:rupt|plos|fract|collis|destruct)/.test(lw)) return [8, "snap_breaker"];
        if (/(?:escal|tens|press|accumul|amplif)/.test(lw)) return [5, "phase_incline"];
        if (/(?:declar|proclam|instruct|translat|convers|adapt|inject|actuat)/.test(lw)) return [4, "speech_wedge"];
        if (/(?:direct|project|traject|transmis|migr|navig)/.test(lw)) return [7, "drive_gradient"];
        if (/(?:oscill|fluctu|vibr|radiat|distort)/.test(lw)) return [6, "wave_spectrum"];
        if (/(?:regul|constitut|organiz|synchron|calibr)/.test(lw)) return [2, "order_lattice"];
        if (/(?:dissip|evacu|exhaust|deplet|reduct)/.test(lw)) return [10, "exhaust_becklin"];
        if (/(?:restrict|prohibit|partit|separ|isol)/.test(lw)) return [9, "barrier_interface"];
      }
      if (/(?:ment)$/.test(lw)) {
        if (/(?:judg|commit|lock|agree|settle)/.test(lw)) return [8, "snap_breaker"];
        if (/(?:move|advance|align)/.test(lw)) return [7, "drive_gradient"];
        if (/(?:instru|adjust|equip)/.test(lw)) return [4, "tool_wedge"];
      }
      if (/(?:ity|ness)$/.test(lw)) {
        if (/(?:equit|injust|inequit|instabil|ambigu|complex|turbul)/.test(lw)) return [6, "shear_spectrum"];
        if (/(?:intens|sever|grav|hostil|urgent|fierce)/.test(lw)) return [5, "pressure_incline"];
        if (/(?:dark|empti|void|quiet|still)/.test(lw)) return [10, "exhaust_becklin"];
        return [2, "order_lattice"];
      }
      if (/(?:er|or|ist|ian|ant|ent)$/.test(lw) && lw.length >= 5) return [3, "agent_anchor"];
      // Local preposition geometry
      if (prep === "into" || prep === "onto" || prep === "toward" || prep === "towards" || prep === "through") return [7, "drive_gradient"];
      if (prep === "at" || prep === "before" || prep === "without" || prep === "against" || prep === "between") return [9, "barrier_interface"];
      if (prep === "across" || prep === "in" || prep === "on" || prep === "within" || prep === "inside" || prep === "under" || prep === "beneath") return [1, "datum_base"];
      if (prep === "with" || prep === "via" || prep === "by") return [4, "oblique_wedge"];
      // Immediate post-verb direct object fallback (decays after 1 noun!)
      if (lastVerbOp === 15) return [10, "exhaust_becklin"];
      if (lastVerbOp === 13) return [3, "target_anchor"];
      if (lastVerbOp === 11) return [6, "wave_spectrum"];
      if (lastVerbOp === 12) return [4, "tool_wedge"];
      return [3, "state_anchor"];
    }

    function packSyracuseWireD6(ops, baseChiral16, isKinematicStream) {
      var hdrLen = (ops.length & 0x7FFF) | (isKinematicStream ? 0x8000 : 0);
      var bytes = [0xD6, 0, 0, (hdrLen >>> 8) & 0xFF, hdrLen & 0xFF];
      var bitBuf = 0, bitLen = 0;
      for (var i = 0; i < ops.length; i++) {
        bitBuf = (bitBuf << 3) | (ops[i] & 7);
        bitLen += 3;
        while (bitLen >= 8) {
          bitLen -= 8;
          bytes.push((bitBuf >>> bitLen) & 0xFF);
        }
      }
      if (bitLen > 0) bytes.push((bitBuf << (8 - bitLen)) & 0xFF);
      var tag16 = computeWireSyndrome16(baseChiral16, bytes, 3);
      bytes[1] = (tag16 >>> 8) & 0xFF;
      bytes[2] = tag16 & 0xFF;
      return "0x" + bytesToHex(bytes);
    }

    function packRosettaWireD7D8(hdrByte, aTrack, bTrack, baseChiral16, flagsByte, payloadU8) {
      var bytes = [hdrByte & 0xFF, 0, 0, flagsByte & 0xFF];
      var aEnc = Z.ulebBrick.encode(aTrack);
      var bEnc = Z.ulebBrick.encode(bTrack);
      for (var i = 0; i < aEnc.length; i++) bytes.push(aEnc[i]);
      for (var j = 0; j < bEnc.length; j++) bytes.push(bEnc[j]);
      var pLen = payloadU8 ? payloadU8.length : 0;
      var lenEnc = Z.ulebBrick.encode(Z.fromNum(pLen));
      for (var k = 0; k < lenEnc.length; k++) bytes.push(lenEnc[k]);
      if (pLen > 0) {
        var bLow = bTrack.low32();
        for (var m = 0; m < pLen; m++) {
          var shift = (m & 3) * 4;
          var mask = (((bLow >>> shift) & 0x5A) ^ (Math.imul(m, 17) & 0xFF)) & 0xFF;
          bytes.push((payloadU8[m] ^ mask) & 0xFF);
        }
      }
      var tag16 = computeWireSyndrome16(baseChiral16, bytes, 3);
      bytes[1] = (tag16 >>> 8) & 0xFF;
      bytes[2] = tag16 & 0xFF;
      return "0x" + bytesToHex(bytes);
    }

    function encodeZeroLetterCarrierLines(u8, tag16, modeDigitIn) {
      if (!u8 || !u8.length) return [];
      var tuples = [];
      for (var i = 0; i < u8.length; i += 2) {
        var b0 = u8[i], b1 = (i + 1 < u8.length) ? u8[i + 1] : 0;
        tuples.push("(" + (b0 + 2 * b1) + "," + (b0 - b1) + ")");
      }
      var lines = [];
      var perLine = 10;
      var modeDigit = typeof modeDigitIn === "boolean" ? (modeDigitIn ? 1 : 0) : (Math.trunc(modeDigitIn || 0) & 7);
      for (var base = 0; base < tuples.length; base += perLine) {
        var slice = tuples.slice(base, base + perLine);
        var g1 = slice.slice(0, 5).join(" -> "), g2 = slice.slice(5, 10).join(" -> ");
        var body = g2 ? (g1 + " : " + g2) : g1;
        if (base + perLine >= tuples.length) {
          lines.push("[ \\ " + body + " : @ (" + u8.length + "," + tag16 + ") + (" + modeDigit + ",0) -> # @ (0,0) . ]");
        } else {
          lines.push("[ \\ " + body + " -> \\ $ (0,0) ]");
        }
      }
      return lines;
    }

    function computePartitionBps(skinCnt, connCnt, modCnt, kernCnt) {
      var tot = skinCnt + connCnt + modCnt + kernCnt;
      if (tot <= 0) return { skin: 5858, conn: 2426, mod: 1005, kern: 711, sum: 10000 };
      var sB = Math.trunc((skinCnt * 10000) / tot);
      var cB = Math.trunc((connCnt * 10000) / tot);
      var mB = Math.trunc((modCnt * 10000) / tot);
      var kB = 10000 - (sB + cB + mB);
      return { skin: sB, conn: cB, mod: mB, kern: kB, sum: sB + cB + mB + kB };
    }

    function encodeTextToRosetta(rawText, railMode, optOpts) {
      var encOpts = (optOpts && typeof optOpts === "object") ? optOpts : Object.create(null);
      var mode = railMode || "lz62_bilingual";
      var keepSpeech = (mode !== "syracuse_gate");
      var isKinematicTextRail = (mode === "kinematic_text");
      var isBareProseRail = (mode === "bare_prose");
      var includeText = (mode === "lz62_bilingual" || isKinematicTextRail || isBareProseRail);

      var clean = String(rawText || "").trim();
      var rawU8 = new TextEncoder().encode(clean);
      var rawWords = clean ? clean.split(/\s+/) : [];

      var isQuestion = /\?\s*[\x22\x27\u201D\u2019)]*$/.test(clean);
      var firstRaw = rawWords.length ? peelPossessive(stripPunct(rawWords[0])) : { stem: "", poss: false };
      var firstLw = firstRaw.stem.toLowerCase();
      var firstNextLw = (rawWords.length > 1 && !/[.;:!?,\x22\x27\u201D\u2019)]+$/.test(rawWords[0]))
        ? peelPossessive(stripPunct(rawWords[1])).stem.toLowerCase()
        : "";
      var Lex = getLexOps();
      var firstLexHit = (!firstRaw.poss && !CONNECTORS[firstLw] && Lex)
        ? Lex.classifyInContext("", firstLw, firstNextLw, { atClauseStart: true })
        : null;
      var isImperative = !isQuestion && !firstRaw.poss && (
        Boolean(lookupVerb(firstLw, "", false, false)) ||
        Boolean(firstLexHit && firstLexHit.matched && firstLexHit.kind === "verb") ||
        firstLw === "please"
      );
      var hasNeg = false, hasCond = false, hasCollab = false;

      var visualTokens = [], nouns = [], verbs = [], seq = [];
      var skinCnt = 0, connCnt = 0, modCnt = 0, kernCnt = 0;
      var prevLw = "", prevWasPoss = false, activePrep = "", activeConj = "", lastVerbOp = 0, pendingMod = [];
      var atClauseStart = true, clauseHasVerb = false, subjectSeen = false, inDetNP = false, afterConj = false, inCondSubClause = false;

      for (var i = 0; i < rawWords.length; i++) {
        var orig = rawWords[i];
        var endsQ = /\?[\x22\x27\u201D\u2019)]*$/.test(orig);
        var clauseBrk = /[.;:!?][\x22\x27\u201D\u2019)]*$/.test(orig);
        var subComma = /,[\x22\x27\u201D\u2019)]*$/.test(orig);
        var stripped = stripPunct(orig);
        var peeled = peelPossessive(stripped);
        var w = peeled.stem;
        var isPoss = peeled.poss;
        var lw = w.toLowerCase();
        if (!w) {
          if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; prevWasPoss = false; activeConj = ""; clauseHasVerb = false; subjectSeen = false; inDetNP = false; afterConj = false; atClauseStart = true; }
          continue;
        }

        if (keepSpeech && NEG_WORDS[lw]) {
          hasNeg = true; modCnt++;
          var nLbl = lw === "without" ? "without_diverge" : "negate_diverge";
          visualTokens.push({ raw: orig, role: "speech", tag: "DIVERGE: " + nLbl + " [-]" });
          verbs.push({ src: stripped, kin: "diverge", role: nLbl, subRole: 1, sym: "-", gen: "(-7,5)" });
          seq.push({ op: 15, subRole: 1, kind: "verb", kin: "diverge", label: nLbl, src: stripped, sym: "-", prep: activePrep, conj: activeConj, speech: true, word: lw });
          activePrep = ""; activeConj = ""; inDetNP = false; afterConj = false;
          prevLw = lw; prevWasPoss = false; atClauseStart = false;
          if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; clauseHasVerb = false; subjectSeen = false; atClauseStart = true; }
          continue;
        }
        if (keepSpeech && COND_WORDS[lw]) {
          hasCond = true; modCnt++;
          var cLbl = lw === "unless" ? "unless_interface" : (lw === "before" ? "before_interface" : (lw === "after" ? "after_interface" : "if_interface"));
          visualTokens.push({ raw: orig, role: "speech", tag: "INTERFACE: " + cLbl + " [|]" });
          nouns.push({ src: stripped, kin: "interface", role: cLbl, subRole: 3, sym: "|", gen: "(12,8)" });
          seq.push({ op: 9, subRole: 3, kind: "noun", kin: "interface", label: cLbl, src: stripped, sym: "|", prep: lw, conj: activeConj, speech: true, word: lw });
          prevLw = ""; prevWasPoss = false; activePrep = ""; activeConj = ""; pendingMod = []; clauseHasVerb = false; subjectSeen = false; inDetNP = false; afterConj = false; inCondSubClause = true; atClauseStart = false;
          if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); inCondSubClause = false; atClauseStart = true; }
          continue;
        }
        if (keepSpeech && WH_WORDS[lw]) {
          isQuestion = true; modCnt++;
          visualTokens.push({ raw: orig, role: "speech", tag: "DAMPER: query_" + lw + " [?]" });
          verbs.push({ src: stripped, kin: "damper", role: "query_" + lw, subRole: 5, sym: "?", gen: "(-4,3)" });
          seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "damper_query", src: stripped, sym: "?", prep: "", conj: activeConj, speech: true, word: lw });
          activeConj = ""; inDetNP = false; afterConj = false; prevLw = lw; prevWasPoss = false; atClauseStart = false;
          continue;
        }
        if (keepSpeech && COLLAB_WORDS[lw]) {
          hasCollab = true; modCnt++;
          var agLbl = COLLAB_WORDS[lw];
          visualTokens.push({ raw: orig, role: "speech", tag: "ANCHOR: " + agLbl + " [@]" });
          nouns.push({ src: stripped, kin: "anchor", role: agLbl, subRole: 1, sym: "@", gen: "(17,12)" });
          seq.push({ op: 3, subRole: 1, kind: "noun", kin: "anchor", label: agLbl, src: stripped, sym: "@", prep: "", conj: activeConj, agency: true });
          subjectSeen = true; inDetNP = false; afterConj = false; activeConj = ""; prevLw = lw; prevWasPoss = false; atClauseStart = false;
          continue;
        }

        var perfOrPassAux = (prevLw === "have" || prevLw === "has" || prevLw === "had" || prevLw === "is" || prevLw === "are" || prevLw === "was" || prevLw === "were" || prevLw === "be" || prevLw === "been" || prevLw === "being");
        var rawLexComp = (!isPoss && !CONNECTORS[lw] && Lex) ? Lex.resolveCompositional(lw) : null;
        var isEdOrIrregParticiple = (
          (lw.length > 4 && lw.slice(-2) === "ed" && (!rawLexComp || rawLexComp.code < 0 || rawLexComp.inflectedVerb)) ||
          Boolean(IRREG_PARTICIPLES[lw])
        );
        var isParticipleMod = !isPoss && !perfOrPassAux && prevLw !== "to" && isEdOrIrregParticiple &&
          hasFollowingNominalHead(rawWords, i) &&
          (inDetNP || DETERMINERS[prevLw] || KEPT_PREPS[prevLw] || lastVerbOp > 0 || pendingMod.length > 0);
        var nextOrig = (i + 1 < rawWords.length) ? rawWords[i + 1] : "";
        var nextHasBrk = /[,.;:!?][\x22\x27\u201D\u2019)]*$/.test(nextOrig);
        var nextLw = (!clauseBrk && !subComma && nextOrig) ? peelPossessive(stripPunct(nextOrig)).stem.toLowerCase() : "";
        var afterNextLw = (!clauseBrk && !subComma && !nextHasBrk && (i + 2 < rawWords.length))
          ? peelPossessive(stripPunct(rawWords[i + 2])).stem.toLowerCase()
          : "";
        var nextLexComp = (nextLw && !CONNECTORS[nextLw] && Lex) ? Lex.resolveCompositional(nextLw) : null;
        var nextLexDesc = (nextLexComp && nextLexComp.code >= 0) ? Lex.decode(nextLexComp.code) : null;
        var nextIsVerb = Boolean(
          nextLexDesc && (
            nextLexDesc.tap === Lex.TAP_VERB ||
            (nextLexDesc.tap === Lex.TAP_DUAL && afterNextLw && (DETERMINERS[afterNextLw] || COLLAB_WORDS[afterNextLw]))
          )
        );
        var nextStartsArg = Boolean(
          nextLw && !nextIsVerb && (
            DETERMINERS[nextLw] ||
            COLLAB_WORDS[nextLw] ||
            (!CONNECTORS[nextLw] && !COND_WORDS[nextLw] && !NEG_WORDS[nextLw] && !WH_WORDS[nextLw])
          )
        );
        var activeNPNow = Boolean(inDetNP || prevWasPoss || (pendingMod.length > 0 && !perfOrPassAux));
        var lexHit = (!isParticipleMod && !isPoss && !CONNECTORS[lw] && Lex)
          ? Lex.classifyInContext(prevLw, lw, nextLw, {
              prevWasPoss: prevWasPoss,
              inNounPhrase: activeNPNow,
              hasPendingMod: pendingMod.length > 0,
              passiveAux: perfOrPassAux,
              atClauseStart: atClauseStart,
              subjectSeen: subjectSeen,
              clauseHasVerb: clauseHasVerb,
              afterConj: afterConj,
              nextIsVerb: nextIsVerb,
              nextStartsArg: nextStartsArg
            })
          : null;

        if (lexHit && lexHit.matched && lexHit.kind === "verb") {
          kernCnt++; pendingMod = [];
          var lvOp = lexHit.op, lvName = lexHit.label, lvMeta = ROS_PRIMITIVES[lvOp];
          var lvRaw = lexHit.consumedNext ? (orig + " " + nextOrig) : orig;
          var lvSrc = lexHit.consumedNext ? (stripped + " " + stripPunct(nextOrig)) : stripped;
          if (lexHit.consumedNext) {
            i++;
            endsQ = /\?[\x22\x27\u201D\u2019)]*$/.test(nextOrig);
            clauseBrk = /[.;:!?][\x22\x27\u201D\u2019)]*$/.test(nextOrig);
            subComma = /,[\x22\x27\u201D\u2019)]*$/.test(nextOrig);
          }
          visualTokens.push({ raw: lvRaw, role: "verb", tag: lvMeta.kin.toUpperCase() + " (" + lvName + ") [" + lvMeta.sym + "]" });
          verbs.push({ src: lvSrc, kin: lvMeta.kin, role: lvName, subRole: lexHit.subRole, motionId: lexHit.motionId, sym: lvMeta.sym, gen: "(" + lvMeta.gen[0] + "," + lvMeta.gen[1] + ")" });
          seq.push({ op: lvOp, subRole: lexHit.subRole, kind: "verb", kin: lvMeta.kin, label: lvName, src: lvSrc, sym: lvMeta.sym, prep: activePrep, conj: activeConj, commaAfter: subComma, verbIdx: verbs.length - 1, wordIdx: i });
          lastVerbOp = lvOp; clauseHasVerb = true; inDetNP = false; afterConj = false; activePrep = ""; activeConj = ""; prevLw = lw; prevWasPoss = false; atClauseStart = false;
          if (endsQ && keepSpeech) seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "query_latch", sym: "?", queryTail: true });
          if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; lastVerbOp = 0; clauseHasVerb = false; subjectSeen = false; atClauseStart = true; }
          continue;
        }

        // Single Lexical Authority: only fall back to minimal lookupVerb when kinematic_lexicon is absent or had no match
        var vHit = (isParticipleMod || (Lex && lexHit && lexHit.matched))
          ? null
          : lookupVerb(lw, prevLw, prevWasPoss || activeNPNow, pendingMod.length > 0);
        if (vHit) {
          kernCnt++; pendingMod = [];
          var vOp = vHit[0], vName = vHit[1], vMeta = ROS_PRIMITIVES[vOp];
          visualTokens.push({ raw: orig, role: "verb", tag: vMeta.kin.toUpperCase() + " (" + vName + ") [" + vMeta.sym + "]" });
          verbs.push({ src: stripped, kin: vMeta.kin, role: vName, subRole: 0, sym: vMeta.sym, gen: "(" + vMeta.gen[0] + "," + vMeta.gen[1] + ")" });
          seq.push({ op: vOp, subRole: 0, kind: "verb", kin: vMeta.kin, label: vName, src: stripped, sym: vMeta.sym, prep: activePrep, conj: activeConj, commaAfter: subComma, verbIdx: verbs.length - 1, wordIdx: i });
          lastVerbOp = vOp; clauseHasVerb = true; inDetNP = false; afterConj = false; activePrep = ""; activeConj = ""; prevLw = lw; prevWasPoss = false; atClauseStart = false;
          if (endsQ && keepSpeech) seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "query_latch", sym: "?", queryTail: true });
          if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; lastVerbOp = 0; clauseHasVerb = false; subjectSeen = false; atClauseStart = true; }
          continue;
        }
        if (!isPoss && CONNECTORS[lw]) {
          connCnt++;
          if (DETERMINERS[lw]) {
            inDetNP = true;
            afterConj = false;
          } else if (KEPT_PREPS[lw]) {
            activePrep = lw;
            inDetNP = false;
            afterConj = false;
          } else if (lw === "while" || lw === "although" || lw === "though" || lw === "because") {
            activeConj = lw;
            inDetNP = false;
            afterConj = false;
            clauseHasVerb = false;
            subjectSeen = false;
          } else if (lw === "and" || lw === "or" || lw === "but") {
            activeConj = lw;
            inDetNP = false;
            afterConj = true;
          }
          visualTokens.push({ raw: orig, role: "skin", tag: "(-4,3)? connector" });
          prevLw = lw; prevWasPoss = false; atClauseStart = false;
          if (endsQ && keepSpeech) seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "query_latch", sym: "?", queryTail: true });
          if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; pendingMod = []; activeConj = ""; lastVerbOp = 0; clauseHasVerb = false; subjectSeen = false; inDetNP = false; afterConj = false; atClauseStart = true; }
          continue;
        }

        var curIsPluralNoun = Boolean(
          (lexHit && lexHit.pluralNoun) ||
          (rawLexComp && rawLexComp.pluralNoun) ||
          (!lexHit && lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss" && lw.slice(-2) !== "us" && lw.slice(-2) !== "is")
        );
        var likelyMod = !isPoss && (isParticipleMod || (lexHit && lexHit.matched && lexHit.kind === "mod") || isLikelyAdjectiveOrAdverb(lw));
        var hasHeadAhead = likelyMod ? hasFollowingNominalHead(rawWords, i) : false;
        var isNounAdjunct = !isPoss && !likelyMod && isNextWordHeadNoun(rawWords, i, orig, curIsPluralNoun, clauseHasVerb, activePrep);
        if ((likelyMod && hasHeadAhead) || isNounAdjunct) {
          if (isNounAdjunct) skinCnt++; else modCnt++;
          pendingMod.push(w);
          afterConj = false;
          visualTokens.push({ raw: orig, role: isNounAdjunct ? "skin" : "mod", tag: isNounAdjunct ? "(2,-1)\\ noun adjunct" : "(10,-7)? modifier" });
          prevLw = lw; prevWasPoss = false; atClauseStart = false;
          continue;
        }

        if (lexHit && lexHit.matched && lexHit.kind === "phatic") {
          connCnt++;
          visualTokens.push({ raw: orig, role: "skin", tag: "(-4,3)? phatic pulse" });
          prevLw = lw; prevWasPoss = false; atClauseStart = false;
          if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; clauseHasVerb = false; subjectSeen = false; inDetNP = false; afterConj = false; atClauseStart = true; }
          continue;
        }

        skinCnt++;
        var hasLexNoun = Boolean(lexHit && lexHit.matched && lexHit.kind === "noun");
        if (hasLexNoun || lookupNounLex(lw)) kernCnt++;
        var isProperCap = (!atClauseStart && /^[A-Z]/.test(w)) || isPoss;
        var nHit = (!isProperCap && !(likelyMod && !hasHeadAhead) && hasLexNoun)
          ? [lexHit.op, lexHit.label, lexHit.subRole]
          : classifyNoun(lw, isProperCap, likelyMod && !hasHeadAhead, activePrep, lastVerbOp);
        var nOp = nHit[0], nName = nHit[1];
        var nSub = nHit[2] !== undefined ? nHit[2] : (nName === "agent_anchor" ? 1 : (nName === "target_anchor" ? 4 : (nName === "group_anchor" ? 5 : 0)));
        var nMeta = ROS_PRIMITIVES[nOp];
        subjectSeen = true;
        if (afterConj && !activePrep) clauseHasVerb = false;
        inDetNP = isPoss;
        afterConj = false;
        var compSrc = pendingMod.length ? (pendingMod.join(" ") + " " + stripped) : stripped;
        visualTokens.push({ raw: orig, role: "noun", tag: nMeta.kin + " (" + nName + ") [" + nMeta.sym + "]" });
        nouns.push({ src: compSrc, kin: nMeta.kin, role: nName, subRole: nSub, sym: nMeta.sym, gen: "(" + nMeta.gen[0] + "," + nMeta.gen[1] + ")" });
        seq.push({
          op: nOp,
          subRole: nSub,
          kind: "noun",
          kin: nMeta.kin,
          label: nName,
          src: stripped,
          sym: nMeta.sym,
          prep: activePrep,
          conj: activeConj,
          poss: isPoss,
          commaAfter: subComma,
          nounIdx: nouns.length - 1,
          wordIdx: i
        });
        pendingMod = [];
        activePrep = "";
        activeConj = "";
        lastVerbOp = 0;
        prevLw = lw;
        prevWasPoss = isPoss;
        atClauseStart = false;
        if (endsQ && keepSpeech) seq.push({ op: 14, subRole: 5, kind: "verb", kin: "damper", label: "query_latch", sym: "?", queryTail: true });
        if (clauseBrk) { seq.push({ op: 0, subRole: 0, kind: "sep", label: ";", kin: ";", sym: ";" }); prevLw = ""; prevWasPoss = false; clauseHasVerb = false; subjectSeen = false; inCondSubClause = false; atClauseStart = true; }
        else if (subComma) {
          prevLw = ""; prevWasPoss = false;
          if (inCondSubClause) { inCondSubClause = false; clauseHasVerb = false; subjectSeen = false; atClauseStart = true; }
        }
      }

      while (seq.length > 0 && seq[seq.length - 1].op === 0) seq.pop();
      var totalSeqLen = seq.length;
      var capped = seq.slice(0, 64);
      var truncatedOps = Math.max(0, totalSeqLen - capped.length);
      var cappedNouns = nouns;
      var cappedVerbs = verbs;
      var cappedRawText = clean;
      var cappedWordCount = rawWords.length;
      if (truncatedOps > 0) {
        var maxNounIdx = -1, maxVerbIdx = -1, maxWordIdx = 0;
        for (var cs = 0; cs < capped.length; cs++) {
          if (typeof capped[cs].nounIdx === "number" && capped[cs].nounIdx > maxNounIdx) maxNounIdx = capped[cs].nounIdx;
          if (typeof capped[cs].verbIdx === "number" && capped[cs].verbIdx > maxVerbIdx) maxVerbIdx = capped[cs].verbIdx;
          if (typeof capped[cs].wordIdx === "number" && capped[cs].wordIdx > maxWordIdx) maxWordIdx = capped[cs].wordIdx;
        }
        cappedNouns = maxNounIdx >= 0 ? nouns.slice(0, maxNounIdx + 1) : [];
        cappedVerbs = maxVerbIdx >= 0 ? verbs.slice(0, maxVerbIdx + 1) : [];
        cappedWordCount = Math.min(rawWords.length, maxWordIdx + 1);
        cappedRawText = rawWords.slice(0, cappedWordCount).join(" ");
      }
      var partBps = computePartitionBps(skinCnt, connCnt, modCnt, kernCnt);

      var speechLabel = isQuestion
        ? (hasCollab ? "Collab Query (?)" : "Direct Query (?)")
        : (isImperative ? "Directive (!)" : (hasCond ? "Conditional Gate (|)" : (hasNeg ? "Negated Guard (!=)" : "Declarative Spec")));

      var clauses = [[]];
      for (var s = 0; s < capped.length; s++) {
        if (capped[s].op === 0) { if (clauses[clauses.length - 1].length) clauses.push([]); }
        else clauses[clauses.length - 1].push(capped[s]);
      }

      var kinSents = [], funcSents = [], mappedSents = [], dslParts = [], z12BodyLines = [];
      for (var ci = 0; ci < clauses.length; ci++) {
        var cl = clauses[ci];
        if (!cl.length) continue;
        var kTokens = [], fTokens = [], mTokens = [], dTokens = [], zTokens = [], qTail = false;
        for (var k = 0; k < cl.length; k++) {
          var it = cl[k];
          if (it.queryTail) { qTail = true; dTokens.push("damper?(?)"); zTokens.push("?"); continue; }
          var pmCur = ROS_PRIMITIVES[it.op] || ROS_PRIMITIVES[3];
          var kinWord = pmCur.kin;
          var cleanLbl = it.label.replace(/_/g, " ");
          var commaTail = it.commaAfter ? "," : "";
          var conjLead = it.conj ? (it.conj + " ") : "";

          if (it.speech || it.agency) {
            var spKin = it.word ? ("[" + it.word + " " + pmCur.sym + " " + kinWord + "]") : ("[" + kinWord + " " + pmCur.sym + "]");
            kTokens.push(conjLead + spKin);
            fTokens.push(conjLead + "[" + cleanLbl + "]");
            mTokens.push(conjLead + "[" + (it.src || cleanLbl) + "->" + kinWord + "(" + pmCur.sym + ")]");
            dTokens.push(kinWord + "(" + pmCur.sym + ")");
            var gm0 = pmCur.gen;
            zTokens.push(it.kind === "verb" ? it.sym : (it.sym + "(" + gm0[0] + "," + gm0[1] + ")"));
          } else if (it.kind === "verb") {
            var vPrep = conjLead + (it.prep === "to" ? "to " : (it.prep ? (it.prep + " ") : ""));
            kTokens.push(vPrep + kinWord.toUpperCase() + commaTail);
            fTokens.push(vPrep + cleanLbl.toUpperCase() + commaTail);
            mTokens.push(vPrep + (it.src || kinWord) + "->" + kinWord.toUpperCase() + "(" + pmCur.sym + ")" + commaTail);
            dTokens.push(kinWord + "(" + pmCur.sym + ")");
            zTokens.push(it.sym);
          } else {
            var nPrep = conjLead + (it.prep ? (it.prep + " ") : "");
            var possTail = it.poss ? "'s" : "";
            kTokens.push(nPrep + kinWord + possTail + commaTail);
            fTokens.push(nPrep + cleanLbl + possTail + commaTail);
            mTokens.push(nPrep + (it.src || kinWord) + "->" + kinWord + "(" + pmCur.sym + ")" + commaTail);
            dTokens.push(kinWord + "(" + pmCur.sym + ")");
            var gm = pmCur.gen;
            zTokens.push(it.sym + "(" + gm[0] + "," + gm[1] + ")");
          }
        }
        var endMark = qTail ? "?" : ".";
        kinSents.push(kTokens.join(" ") + endMark);
        funcSents.push(fTokens.join(" ") + endMark);
        mappedSents.push(mTokens.join(" ") + endMark);
        dslParts.push(dTokens.join(" -> "));

        var segCount = Math.min(4, Math.max(1, zTokens.length));
        var perSeg = Math.trunc((zTokens.length + segCount - 1) / segCount);
        var segs = [];
        for (var zc = 0; zc < zTokens.length; zc += perSeg) segs.push(zTokens.slice(zc, zc + perSeg).join(" -> "));
        z12BodyLines.push("[ " + segs.slice(0, 4).join(" : ") + (qTail ? " ? ]" : " . ]"));
      }

      var kinematicText = kinSents.length ? kinSents.join(" ") : "No kinematic tokens entered.";
      var functionalText = funcSents.length ? funcSents.join(" ") : "No kinematic tokens entered.";
      var mappedText = mappedSents.length ? mappedSents.join(" ") : "No kinematic tokens entered.";

      var bpOps = getBareProseOps();
      var bpInfo = (bpOps && typeof bpOps.synthesizeFromRosetta === "function")
        ? bpOps.synthesizeFromRosetta({
            rawText: cappedRawText,
            wordCount: cappedWordCount,
            nouns: cappedNouns,
            verbs: cappedVerbs,
            profile: encOpts.proseProfile,
            vxCode12: encOpts.vxCode12,
            seedU32: encOpts.vxSeedU32
          })
        : {
            prose: kinematicText,
            vxProse: kinematicText,
            vxCode12: 0,
            vxHex: "",
            vxSeedU32: 0,
            vxEngagementBps: 0,
            tier: clean.length > 0 ? 1 : 0,
            circuit: "P0",
            vessel: "A",
            terminal: "T1",
            castFlag: 0,
            topoMask: 2,
            verbCodes: [],
            motionCodes: [],
            dcBondCenti: 45,
            dcStrainCenti: 50,
            propHint: "shared tactile anchor",
            topologyAddr: "[P0 | Vessel A | T1]",
            exclusionFence: [],
            motionVerbs: []
          };
      var bareProseText = bpInfo.prose;

      var useDualNibble = (mode !== "syracuse_gate");
      var nibbles = useDualNibble ? Z.Z2 : Z.Z1;
      var rotorA = 1, rotorB = 0;
      var kinVecA = 0, kinVecB = 0;
      var loadOps = 0, reliefOps = 0;
      for (var si = 0; si < capped.length; si++) {
        var opId = capped[si].op & 15;
        var subId = useDualNibble ? ((capped[si].subRole || 0) & 15) : 0;
        if (useDualNibble) {
          nibbles = nibbles.shl(8).add(Z.fromNum((opId << 4) | subId));
        } else {
          nibbles = nibbles.shl(4).add(Z.fromNum(opId));
        }
        var gv = ROS_PRIMITIVES[opId].gen;
        if (opId > 0) {
          kinVecA += gv[0];
          kinVecB += gv[1];
          if (opId === 5 || opId === 6 || opId === 8 || opId === 9 || (opId === 15 && subId !== 2)) {
            loadOps += 2;
          } else if (opId === 7 || opId === 11 || opId === 12 || (opId === 13 && subId < 3)) {
            loadOps += 1;
          }
          if (opId === 1 || opId === 10 || (opId === 4 && subId !== 1) || opId === 14 || (opId === 13 && subId >= 3) || (opId === 15 && subId === 2)) {
            reliefOps += 2;
          }
        }
        var nextRA = (((rotorA * gv[0] + 2 * rotorB * gv[1]) % 65537) + 65537) % 65537;
        var nextRB = (((rotorA * gv[1] + rotorB * gv[0]) % 65537) + 65537) % 65537;
        rotorA = nextRA; rotorB = nextRB;
        if (subId > 0) {
          var sG0 = subId + 2;
          var sRA = (((rotorA * sG0 + 2 * rotorB) % 65537) + 65537) % 65537;
          var sRB = (((rotorA + rotorB * sG0) % 65537) + 65537) % 65537;
          rotorA = sRA; rotorB = sRB;
        }
      }
      var aTrack = nibbles.shl(1).add(Z.Z1);
      var bTrack = Z.fromNum(rotorA).mulSmall(257).add(Z.fromNum(rotorB));
      var normVal = Z.normZ2([aTrack, bTrack]);

      var syr = L02.encodeFull(aTrack, bTrack, false);
      var rev = L02.decodeFull(syr.ops);
      var bijectionOk = rev.a.eq(aTrack) && rev.b.eq(bTrack);

      var carrierSourceText = isBareProseRail
        ? (clean.length > 0 ? bareProseText : "")
        : (isKinematicTextRail ? (clean.length > 0 ? kinematicText : "") : clean);
      var carrierSourceU8 = new TextEncoder().encode(carrierSourceText);
      var lzInfo = { compressed: false, dict: [], body: carrierSourceText, savedBytes: 0 };
      var payloadU8 = null;
      if (includeText && carrierSourceText.length > 0) {
        lzInfo = packDqfLz62(carrierSourceText);
        payloadU8 = new TextEncoder().encode(lzInfo.body);
      }

      // Flag bits (5 & 7 on 0xD8): 32 => Bilingual UTF-8, 160 (32|128) => 0xD8-K Kinematic Text, 128 => 0xD8-B Bare Prose
      var textModeFlags = isBareProseRail ? 128 : (isKinematicTextRail ? 160 : (includeText ? 32 : 0));
      var flagsByte = (isQuestion ? 1 : 0) | (isImperative ? 2 : 0) | (hasNeg ? 4 : 0) |
                      (hasCond ? 8 : 0) | (hasCollab ? 16 : 0) |
                      (lzInfo.compressed ? 64 : 0) | textModeFlags;

      var baseChiral16 = Naf.tag16(aTrack, bTrack);
      var hexWire = (mode === "syracuse_gate")
        ? packSyracuseWireD6(syr.ops, baseChiral16, true)
        : packRosettaWireD7D8(includeText ? 0xD8 : 0xD7, aTrack, bTrack, baseChiral16, flagsByte, payloadU8);
      var wBytesOut = hexToBytes(hexWire);
      var tag16 = ((wBytesOut[1] << 8) | wBytesOut[2]) >>> 0;

      var preloadUsed = (capped.length === 0 || rawWords.length === 0) ? 0 : loadOps;
      var preloadCap = (capped.length === 0 || rawWords.length === 0)
        ? 1
        : Math.max(1, Math.trunc((rawWords.length * 3) / 2) + reliefOps);
      var preloadBps = preloadUsed <= 0
        ? 0
        : Math.min(10000, Math.trunc((preloadUsed * 10000 + Math.trunc(preloadCap / 2)) / preloadCap));

      var pllOps = getPllOps();
      var l12Info;
      if (preloadUsed <= 0) {
        l12Info = { band: 0, sym: "\\-$->#0", label: "#@(0,0) [0 bps] ⇒ \\-$->#0 (Datum Equilibrium)", preloadBps: 0, kinVec: [0, 0] };
      } else if (pllOps && typeof pllOps.evaluateL12Preload === "function") {
        var rawL12 = pllOps.evaluateL12Preload(preloadUsed, preloadCap);
        l12Info = {
          band: rawL12.band,
          sym: rawL12.sym,
          label: rawL12.label + " • " + preloadBps + " bps (" + preloadUsed + "/" + preloadCap + ")",
          preloadBps: preloadBps,
          kinVec: [kinVecA, kinVecB]
        };
      } else {
        l12Info = { band: 0, sym: "\\-$->#0", label: "L12 Nominal • " + preloadBps + " bps", preloadBps: preloadBps, kinVec: [kinVecA, kinVecB] };
      }

      var z12Lines = [];
      if (keepSpeech && clean.length > 0) {
        var lead = isQuestion ? "?" : (isImperative ? "!" : "_");
        var ag = hasCollab ? "8' == (0,0) == &," : "1 = _ (0,0)";
        var ng = hasNeg ? " & != (0,0)" : "";
        z12Lines.push("[ " + lead + " (" + rawWords.length + "," + tag16 + ") * (2,0) : " + ag + ng + " => # 0 " + (isQuestion ? "?" : ".") + " ]");
      }
      for (var zb = 0; zb < z12BodyLines.length; zb++) z12Lines.push(z12BodyLines[zb]);
      if (includeText && payloadU8 && payloadU8.length > 0) {
        var cModeDigit = (lzInfo.compressed ? 1 : 0) | (isKinematicTextRail ? 2 : 0) | (isBareProseRail ? 4 : 0);
        var cLines = encodeZeroLetterCarrierLines(payloadU8, tag16, cModeDigit);
        for (var clI = 0; clI < cLines.length; clI++) z12Lines.push(cLines[clI]);
      }
      if (!z12Lines.length) z12Lines.push("[ (0,0) == 0 => # @ (0,0) . ]");

      var seqCodes = [], seqSubs = [];
      for (var qIdx = 0; qIdx < capped.length; qIdx++) {
        seqCodes.push(capped[qIdx].op & 15);
        seqSubs.push(useDualNibble ? ((capped[qIdx].subRole || 0) & 15) : 0);
      }

      return {
        mode: mode,
        isKinematicTextRail: isKinematicTextRail,
        isBareProseRail: isBareProseRail,
        speechLabel: speechLabel,
        flagsByte: flagsByte,
        rawText: clean,
        carrierSourceText: carrierSourceText,
        carrierSourceByteLen: carrierSourceU8.length,
        wordCount: rawWords.length,
        rawByteLen: rawU8.length,
        payloadByteLen: payloadU8 ? payloadU8.length : 0,
        lzInfo: lzInfo,
        partBps: partBps,
        visualTokens: visualTokens,
        nouns: cappedNouns,
        verbs: cappedVerbs,
        totalSeqLen: totalSeqLen,
        cappedSeqLen: capped.length,
        truncatedOps: truncatedOps,
        seqCodes: seqCodes,
        seqSubs: seqSubs,
        formatInSkin: function (skinId) {
          var skOps = getSkinOps();
          return skOps ? skOps.formatStream(seqCodes, seqSubs, skinId) : functionalText;
        },
        kinematicText: kinematicText,
        functionalText: functionalText,
        mappedText: mappedText,
        bareProseText: bareProseText,
        vxProseText: bpInfo.vxProse || bareProseText,
        bareProse: {
          text: bareProseText,
          vxProse: bpInfo.vxProse || bareProseText,
          vxCode12: bpInfo.vxCode12 || 0,
          vxHex: bpInfo.vxHex || "",
          vxSeedU32: bpInfo.vxSeedU32 || 0,
          vxEngagementBps: bpInfo.vxEngagementBps || 0,
          circuit: bpInfo.circuit || "P0",
          vessel: bpInfo.vessel || "A",
          terminal: bpInfo.terminal || "T1",
          castFlag: bpInfo.castFlag || 0,
          topoMask: bpInfo.topoMask || 2,
          motionCodes: bpInfo.motionCodes || bpInfo.verbCodes || [],
          dcBondCenti: bpInfo.dcBondCenti !== undefined ? bpInfo.dcBondCenti : 45,
          dcStrainCenti: bpInfo.dcStrainCenti !== undefined ? bpInfo.dcStrainCenti : 50,
          propHint: bpInfo.propHint || "shared tactile anchor"
        },
        formatBareProse: function (profileId, optVxSpec) {
          return (bpInfo && typeof bpInfo.formatInProfile === "function")
            ? bpInfo.formatInProfile(profileId, optVxSpec)
            : bareProseText;
        },
        topologyAddr: bpInfo.topologyAddr,
        exclusionFence: bpInfo.exclusionFence,
        bareMotionVerbs: bpInfo.motionVerbs,
        bareTier: bpInfo.tier,
        dslText: dslParts.length ? dslParts.join(" ; ") : "—",
        aTrack: aTrack,
        bTrack: bTrack,
        normVal: normVal,
        syr: syr,
        bijectionOk: bijectionOk,
        tag16: tag16,
        tagHex: tag16.toString(16).toUpperCase().padStart(4, "0"),
        hexWire: hexWire,
        wireByteLen: wBytesOut.length,
        kinVec: [kinVecA, kinVecB],
        preloadUsed: preloadUsed,
        preloadCap: preloadCap,
        preloadBps: preloadBps,
        l12Info: l12Info,
        z12Packet: z12Lines.join("\n")
      };
    }

    function decodeKinematicStreamFromAB(aIn, bIn, optSkin) {
      var a = Z.from(aIn), b = Z.from(bIn);
      if (!a.isOdd() || a.le(Z.Z1)) {
        return {
          phaseVerified: false, codes: [], subs: [], dsl: "", functional: "", kinematic: "", classified: "", skinned: "",
          formatInSkin: function () { return ""; }
        };
      }
      var nibbles = a.shr(1);
      var bl = nibbles.bitLength();
      var rem4 = bl & 3;
      var codes = [], subs = [];
      var Z3 = Z.fromNum(3);

      if (rem4 === 2) {
        while (nibbles.gt(Z3)) {
          var byte8 = nibbles.low32() & 255;
          codes.push((byte8 >>> 4) & 15);
          subs.push(byte8 & 15);
          nibbles = nibbles.shr(8);
        }
        if (!nibbles.eq(Z.Z2)) {
          return { phaseVerified: false, codes: [], subs: [], dsl: "", functional: "", kinematic: "", classified: "" };
        }
      } else if (rem4 === 1) {
        while (nibbles.gt(Z.Z1)) {
          codes.push(nibbles.low32() & 15);
          subs.push(0);
          nibbles = nibbles.shr(4);
        }
      } else {
        return { phaseVerified: false, codes: [], subs: [], dsl: "", functional: "", kinematic: "", classified: "" };
      }
      codes.reverse();
      subs.reverse();

      var rA = 1, rB = 0, dslItems = [], funcItems = [], classItems = [];
      var Lex = getLexOps();
      for (var i = 0; i < codes.length; i++) {
        var opId = codes[i], subId = subs[i];
        var pm = ROS_PRIMITIVES[opId] || ROS_PRIMITIVES[0], gv = pm.gen;
        var nA = (((rA * gv[0] + 2 * rB * gv[1]) % 65537) + 65537) % 65537;
        var nB = (((rA * gv[1] + rB * gv[0]) % 65537) + 65537) % 65537;
        rA = nA; rB = nB;
        if (subId > 0) {
          var sG0 = subId + 2;
          var sA = (((rA * sG0 + 2 * rB) % 65537) + 65537) % 65537;
          var sB = (((rA + rB * sG0) % 65537) + 65537) % 65537;
          rA = sA; rB = sB;
        }
        if (opId === 0) {
          dslItems.push(";");
          funcItems.push(";");
          classItems.push(";");
        } else {
          var kLbl = pm.kin || pm.canon;
          var gloss = (Lex && rem4 === 2) ? Lex.reverseGloss(opId, subId) : (pm.kind === "verb" ? kLbl.toUpperCase() : kLbl);
          var roleTag = (Lex && rem4 === 2) ? Lex.subRoleLabel(opId, subId) : kLbl;
          dslItems.push(roleTag + "(" + pm.sym + ")");
          funcItems.push(pm.kind === "verb" ? kLbl.toUpperCase() : kLbl.replace(/_/g, " "));
          classItems.push(pm.kind === "verb" ? gloss : ("[" + gloss + " " + pm.sym + "]"));
        }
      }
      var expB = Z.fromNum(rA).mulSmall(257).add(Z.fromNum(rB));
      var kinJoined = funcItems.join(" ").replace(/\s+;/g, ";");
      var clsJoined = classItems.join(" ").replace(/\s+;/g, ";");
      var skOps0 = getSkinOps();
      var skinText = skOps0 ? skOps0.formatStream(codes, subs, optSkin || "rosetta") : clsJoined;
      return {
        phaseVerified: expB.eq(b),
        dualNibble: rem4 === 2,
        codes: codes,
        subs: subs,
        dsl: dslItems.join(" -> ").replace(/-> ; ->/g, " ; "),
        functional: kinJoined,
        kinematic: kinJoined,
        classified: clsJoined,
        skinned: skinText,
        formatInSkin: function (skinId) {
          var skOps1 = getSkinOps();
          return skOps1 ? skOps1.formatStream(codes, subs, skinId) : clsJoined;
        }
      };
    }

    // ---- Sub-Brick 4D: Stateless Suite Frame Decoder (0x03, 0x20..0x21, 0x30..0x38, 0x40, 0x44..0x4D) ----
    function decodeUlebNum(bytes, pos) {
      var p = pos || 0, val = 0, mult = 1;
      while (true) {
        if (p >= bytes.length) throw new Error("Truncated ULEB128");
        var b = bytes[p++];
        val += (b & 0x7F) * mult;
        if ((b & 0x80) === 0) return [val, p];
        mult *= 128;
      }
    }

    function decodeSuiteFrameBytes(blob) {
      if (blob.length >= 4 && blob[0] === 0x03 && blob[blob.length - 1] === 0x9E) {
        var m1 = decodeUlebNum(blob, 1), m2 = decodeUlebNum(blob, m1[1]);
        if (m1[0] === 1 && m2[1] === blob.length - 1) {
          var expP = m2[0] + 2;
          return { kind: "Suite_Mersenne_Mode3(0x03)", tag16: 0x039E, a: Z.fromNum(expP), b: Z.Z1, norm: Z.fromNum(expP), summary: "Mersenne Mode-3 Exponent Wire: M_" + expP + " = 2^" + expP + " - 1 (" + blob.length + " B wire)" };
        }
      }
      if (blob.length < 5) throw new Error("Frame shorter than 5 bytes.");
      var tag16 = (blob[0] << 8) | blob[1], hdr = blob[2];
      var u1 = decodeUlebNum(blob, 3), p1 = u1[0];
      var u2 = decodeUlebNum(blob, u1[1]), p2 = u2[0];
      if (u2[1] !== blob.length) throw new Error("Trailing bytes in suite descriptor.");

      if (hdr === 0x40) {
        if (p1 < 8 || p1 > 131072) throw new Error("Out-of-range 0x40 Proth exponent.");
        var kP = (tag16 !== 0xD501) ? (513 + 2 * p2) : p2;
        if (tag16 !== 0xD501) {
          var expT = Naf.tag16(kP, p1);
          if (expT === 0xD501) expT = 0xD503;
          if (expT !== tag16) throw new Error("0x40 Proth Chiral16 mismatch.");
        }
        var nProth = Z.fromNum(kP).shl(p1).add(Z.Z1);
        return { kind: "Proth_0x40", tag16: tag16, a: Z.fromNum(kP), b: Z.fromNum(p1), norm: nProth, summary: "Proth Prime Frame: " + kP + " * 2^" + p1 + " + 1 (" + nProth.bitLength() + " bits)" };
      }
      if (hdr >= 0x44 && hdr <= 0x4D) {
        if (p1 < 4 || p1 > 65536 || p2 < 1) throw new Error("Out-of-range L05 Pell exponent.");
        var rIdx = hdr - 0x44;
        var aR = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41][rIdx], bR = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29][rIdx];
        var aL = Z.fromNum(3 * p2).shl(p1).add(Z.fromNum(aR)), bL = Z.fromNum(bR);
        if (Naf.tag16(aL, bL) !== tag16) throw new Error("Rosetta L05 Chiral16 mismatch.");
        var nL = Z.normZ2([aL, bL]);
        return { kind: "Rosetta_L05_0x" + hdr.toString(16), tag16: tag16, a: aL, b: bL, norm: nL, summary: "Rosetta L05 10-Rail Pell Frame (q=" + p2 + ", m=" + p1 + ", " + nL.bitLength() + " bits)" };
      }
      if (hdr === 0x38) {
        if (p1 < 1 || p1 > 32768) throw new Error("Out-of-range 0x38 exponent.");
        var k38 = 513 + 2 * p2, Y = Z.fromNum(k38).shl(p1);
        var y2 = Y.sqr(), y3 = y2.mul(Y), y4 = y2.sqr(), y5 = y4.mul(Y), y6 = y4.mul(y2);
        var u3 = y6.add(y4).add(y2).add(Z.Z1), v3 = y5.add(y3).add(Y);
        if (Naf.tag16(u3, v3) !== tag16) throw new Error("0x38 RevTape Ba3 Chiral16 mismatch.");
        var n3 = Z.normZ2([u3, v3]);
        return { kind: "RevTape_Ba3_0x38", tag16: tag16, a: u3, b: v3, norm: n3, summary: "S39 Reverse B(a)^(-3) Solinas Frame (" + k38 + "*2^" + p1 + ", " + n3.bitLength() + " bits)" };
      }
      if (hdr === 0x37) {
        if (p1 < 1 || p1 > 32768) throw new Error("Out-of-range 0x37 exponent.");
        var k12 = 513 + 2 * p2, Y12 = Z.fromNum(k12).shl(p1);
        var q2 = Y12.sqr(), q4 = q2.sqr(), q6 = q4.mul(q2), q8 = q4.sqr();
        var q10 = q8.mul(q2), q12 = q8.mul(q4), q14 = q12.mul(q2), q16 = q8.sqr();
        var trA = q16.add(q14).add(q12.shl(1)).add(q10.mulSmall(3)).add(q8.mulSmall(3)).add(q6.mulSmall(3)).add(q4.shl(1)).add(q2).add(Z.Z1);
        var trB = q14.add(q12).add(q10.shl(1)).add(q8.shl(1)).add(q6.shl(1)).add(q4.shl(1)).add(q2).add(Z.Z1).mul(Y12);
        if (Naf.tag16(trA, trB) !== tag16) throw new Error("0x37 Phi120 Chiral16 mismatch.");
        var n120 = Z.normZ2([trA, trB]);
        return { kind: "Pentadecet_Phi120_0x37", tag16: tag16, a: trA, b: trB, norm: n120, summary: "S26 Pentadecet Phi_120 Frame (" + k12 + "*2^" + p1 + ", " + n120.bitLength() + " bits)" };
      }
      if (hdr === 0x36) {
        if (p1 < 1 || p1 > 32768) throw new Error("Out-of-range 0x36 exponent.");
        var k40 = 513 + 2 * p2, Y40 = Z.fromNum(k40).shl(p1);
        var w2 = Y40.sqr(), w4 = w2.sqr(), w6 = w4.mul(w2), w7 = w6.mul(Y40), w8 = w4.sqr();
        var a40 = w8.add(w6).sub(w4).add(w2).add(Z.Z1), b40 = w7.add(Y40);
        if (Naf.tag16(a40, b40) !== tag16) throw new Error("0x36 Phi40 Chiral16 mismatch.");
        var n40 = Z.normZ2([a40, b40]);
        return { kind: "SilverGolden_Phi40_0x36", tag16: tag16, a: a40, b: b40, norm: n40, summary: "S26 Silver-Golden Phi_40 Frame (" + k40 + "*2^" + p1 + ", " + n40.bitLength() + " bits)" };
      }
      if (hdr >= 0x30 && hdr <= 0x35) {
        var YS;
        if (hdr === 0x30) {
          if (p1 < 2 || p1 > 4096) throw new Error("Out-of-range 0x30 exponent.");
          YS = Z.shl1(p1 - 1).add(Z.fromNum(2 + p2 * 2));
        } else if (hdr === 0x32 || hdr === 0x33) {
          var sqT = hdr === 0x32 ? 4 : 6;
          if (p1 < 1 || p1 > (4096 >> sqT)) throw new Error("Out-of-range 0x32/0x33 exponent.");
          YS = Z.shl1(p1).add(Z.fromNum(2 + p2 * 2));
          for (var it1 = 0; it1 < sqT; it1++) YS = YS.sqr();
        } else {
          var mSol = hdr === 0x31 ? 0 : (hdr === 0x34 ? 4 : 6);
          if (p1 < 1 || p1 > (4096 >> mSol)) throw new Error("Out-of-range Solinas exponent.");
          var kB = hdr === 0x31 ? 513 : 3;
          YS = Z.fromNum(kB + 2 * p2).shl(p1);
          for (var it2 = 0; it2 < mSol; it2++) YS = YS.sqr();
        }
        var s2 = YS.sqr(), s3 = s2.mul(YS), s4 = s2.sqr();
        var aS = s4.add(s2).add(Z.Z1), bS = s3.add(YS);
        if (Naf.tag16(aS, bS) !== tag16) throw new Error("Cyclotomic Chiral16 mismatch.");
        var nS = Z.normZ2([aS, bS]);
        return { kind: "Cyclotomic_0x" + hdr.toString(16), tag16: tag16, a: aS, b: bS, norm: nS, summary: "Cyclotomic Solinas Frame 0x" + hdr.toString(16) + " (" + nS.bitLength() + " bits)" };
      }
      if (hdr === 0x20 || hdr === 0x21) {
        if (p1 < 16 || p1 > 131072) throw new Error("Out-of-range 0x20/0x21 Rim target_bits.");
        var halfB = p1 >>> 1, kGen = halfB - 1;
        var aRm = (hdr === 0x21) ? Z.shl1(kGen + 1).sub(Z.Z1) : Z.shl1(kGen + 1).add(Z.Z1);
        var bRm = Z.shl1(kGen).sub(Z.fromNum(p2));
        if (bRm.le(Z.Z0) || bRm.shl(1).ge(aRm) || !Z.gcd(aRm, bRm).eq(Z.Z1)) throw new Error("Non-canonical 15:8 Rim Track.");
        if (Naf.tag16(aRm, bRm) !== tag16) throw new Error("15:8 Rim Chiral16 mismatch.");
        var nRm = Z.normZ2([aRm, bRm]);
        return { kind: hdr === 0x21 ? "Rim158_Mersenne_0x21" : "Rim158_Fermat_0x20", tag16: tag16, a: aRm, b: bRm, norm: nRm, summary: "15:8 Rim Frame (" + nRm.bitLength() + " bits, t=" + p2 + ")" };
      }
      throw new Error("Unsupported wire header 0x" + hdr.toString(16).toUpperCase());
    }

    // ---- Pluggable Custom Frame Registry + Universal Wire Decoder & Healer ----
    var customFrames = Object.create(null);
    function registerFrame(hdrByte, codecObj) {
      customFrames[hdrByte & 0xFF] = codecObj;
    }

    function unpackAnyWireBytes(bytes) {
      if (!bytes || bytes.length < 4) throw new Error("Wire too short.");
      var hdr = bytes[0];
      if (customFrames[hdr]) return customFrames[hdr].decode(bytes);

      if (hdr === 0xD6) {
        if (bytes.length < 5) throw new Error("0xD6 wire < 5 bytes.");
        var tag0 = (bytes[1] << 8) | bytes[2];
        var rawHdrLen = (bytes[3] << 8) | bytes[4];
        var hasStreamFlag = (rawHdrLen & 0x8000) !== 0;
        var gateLen = rawHdrLen & 0x7FFF;
        var neededBytes = 5 + Math.trunc((gateLen * 3 + 7) / 8);
        if (gateLen <= 0 || gateLen > 16384 || neededBytes !== bytes.length) {
          throw new Error("Invalid 0xD6 gate count or frame length.");
        }
        var ops = [], bitBuf = 0, bitLen = 0;
        for (var i = 5; i < bytes.length && ops.length < gateLen; i++) {
          bitBuf = (bitBuf << 8) | bytes[i];
          bitLen += 8;
          while (bitLen >= 3 && ops.length < gateLen) {
            bitLen -= 3;
            var gOp = (bitBuf >>> bitLen) & 7;
            if (ops.length < gateLen - 1 && gOp > 4) {
              throw new Error("Illegal interior opcode P" + gOp + " in canonical L02 0xD6 stream.");
            }
            ops.push(gOp);
          }
        }
        if (bitLen > 0 && ((bitBuf & ((1 << bitLen) - 1)) !== 0)) throw new Error("Corrupted trailing padding bit in 0xD6 wire.");
        if (ops[ops.length - 1] !== 7) throw new Error("Missing terminal P7 (#@(0,0)) sentinel.");
        var dec0 = L02.decodeFull(ops);
        if (!dec0.s38Canonical) throw new Error("S38 Zone-II' non-canonical contraction fold in 0xD6 wire.");
        var stream0 = decodeKinematicStreamFromAB(dec0.a, dec0.b);
        if (hasStreamFlag && !stream0.phaseVerified) throw new Error("Fermat-65537 Z[√2] phase rotor mismatch on 0xD6 stream.");
        var calcTag0 = computeWireSyndrome16(Naf.tag16(dec0.a, dec0.b), bytes, 3);
        if (calcTag0 !== tag0) {
          throw new Error("0xD6 Chiral16 mismatch (wire #" + tag0.toString(16).toUpperCase().padStart(4, "0") + " != calc #" + calcTag0.toString(16).toUpperCase().padStart(4, "0") + ").");
        }
        return { frameKind: "0xD6 (L02 3-Bit Gate-Walk Wire)", tag16: tag0, flags: hasStreamFlag ? 1 : 0, a: dec0.a, b: dec0.b, opsCount: ops.length, exactText: null, stream: stream0, suiteSummary: null };
      }

      if (hdr === 0xD7 || hdr === 0xD8) {
        if (bytes.length < 6) throw new Error("0xD7/0xD8 wire < 6 bytes.");
        var tag1 = (bytes[1] << 8) | bytes[2], flags = bytes[3];
        var da = Z.ulebBrick.decodeAt(bytes, 4);
        var db = Z.ulebBrick.decodeAt(bytes, da.next);
        var dLen = Z.ulebBrick.decodeAt(bytes, db.next);
        var pLen = dLen.val.toNumber();
        if (pLen < 0 || dLen.next + pLen !== bytes.length) throw new Error("0xD7/0xD8 payload byte length mismatch.");
        var aT = da.val, bT = db.val;
        var stream1 = decodeKinematicStreamFromAB(aT, bT);
        if (!stream1.phaseVerified) throw new Error("Fermat-65537 Z[√2] phase rotor mismatch.");
        var calcTag1 = computeWireSyndrome16(Naf.tag16(aT, bT), bytes, 3);
        if (calcTag1 !== tag1) {
          throw new Error("Chiral16 syndrome mismatch (wire #" + tag1.toString(16).toUpperCase().padStart(4, "0") + " != calc #" + calcTag1.toString(16).toUpperCase().padStart(4, "0") + ").");
        }
        var exactText = null;
        if (pLen > 0) {
          var payloadU8 = new Uint8Array(pLen), bLow = bT.low32();
          for (var m = 0; m < pLen; m++) {
            var shift = (m & 3) * 4;
            var mask = (((bLow >>> shift) & 0x5A) ^ (Math.imul(m, 17) & 0xFF)) & 0xFF;
            payloadU8[m] = (bytes[dLen.next + m] ^ mask) & 0xFF;
          }
          var packedStr = new TextDecoder("utf-8", { fatal: true }).decode(payloadU8);
          exactText = unpackDqfLz62(packedStr, (flags & 64) !== 0);
        }
        var syr1 = L02.encodeFull(aT, bT, false);
        var isKinCarrier = (hdr === 0xD8) && ((flags & 160) === 160);
        var isBareCarrier = (hdr === 0xD8) && ((flags & 160) === 128);
        var fKind1 = hdr === 0xD8
          ? (isBareCarrier
            ? ((flags & 64) ? "0xD8-B (Blind Bare-Prose LZ62 Wire)" : "0xD8-B (Blind Bare-Prose UTF-8 Wire)")
            : (isKinCarrier
              ? ((flags & 64) ? "0xD8-K (Kinematic Noun-Verb LZ62 Wire)" : "0xD8-K (Kinematic Noun-Verb UTF-8 Wire)")
              : ((flags & 64) ? "0xD8 (Lossless DQF-LZ62 Bilingual)" : "0xD8 (Lossless UTF-8 Bilingual)")))
          : "0xD7 (Compact 4-Bit Kinematic Nouns & Verbs)";
        return {
          frameKind: fKind1,
          isKinematicText: isKinCarrier,
          isBareProse: isBareCarrier,
          tag16: tag1, flags: flags, a: aT, b: bT, opsCount: syr1.ops.length, exactText: exactText, stream: stream1, suiteSummary: null
        };
      }

      var suite = decodeSuiteFrameBytes(bytes);
      var syrS = suite.a.bitLength() + suite.b.bitLength() <= 2048 ? L02.encodeFull(suite.a, suite.b, false) : null;
      return { frameKind: suite.kind, tag16: suite.tag16, flags: 0, a: suite.a, b: suite.b, opsCount: syrS ? syrS.ops.length : -1, exactText: null, stream: { phaseVerified: true, codes: [], dsl: "", functional: "" }, suiteSummary: suite.summary, suiteNorm: suite.norm };
    }

    function healWireBytes(corruptBytes) {
      try {
        var clean = unpackAnyWireBytes(corruptBytes);
        return { alreadyValid: true, healedBytes: Uint8Array.from(corruptBytes), byteIdx: -1, bitIdx: -1, decoded: clean };
      } catch (_) {}

      var trial = Uint8Array.from(corruptBytes);
      if ((trial[0] === 0xD7 || trial[0] === 0xD8) && trial.length >= 6) {
        try {
          var daF = Z.ulebBrick.decodeAt(trial, 4);
          var dbF = Z.ulebBrick.decodeAt(trial, daF.next);
          var dlF = Z.ulebBrick.decodeAt(trial, dbF.next);
          var pLenF = dlF.val.toNumber();
          if (pLenF >= 0 && dlF.next + pLenF === trial.length && decodeKinematicStreamFromAB(daF.val, dbF.val).phaseVerified) {
            var baseFast = Naf.tag16(daF.val, dbF.val);
            var wireTagF = (trial[1] << 8) | trial[2];
            for (var pb = dlF.next; pb < trial.length; pb++) {
              for (var pbit = 7; pbit >= 0; pbit--) {
                trial[pb] ^= (1 << pbit);
                if (computeWireSyndrome16(baseFast, trial, 3) === wireTagF) {
                  try {
                    var decFast = unpackAnyWireBytes(trial);
                    return { alreadyValid: false, healedBytes: Uint8Array.from(trial), byteIdx: pb, bitIdx: pbit, decoded: decFast };
                  } catch (_) {}
                }
                trial[pb] ^= (1 << pbit);
              }
            }
          }
        } catch (_) {}
      }

      for (var bIdx = 0; bIdx < trial.length; bIdx++) {
        for (var bit = 7; bit >= 0; bit--) {
          trial[bIdx] ^= (1 << bit);
          try {
            var dec = unpackAnyWireBytes(trial);
            return { alreadyValid: false, healedBytes: Uint8Array.from(trial), byteIdx: bIdx, bitIdx: bit, decoded: dec };
          } catch (_) {}
          trial[bIdx] ^= (1 << bit);
        }
      }
      throw new Error("Unrecoverable >1-bit corruption (no valid Chiral16 + Fermat-65537 neighbor within Hamming distance 1).");
    }

    // ---- Zero-Letter ZLQ-12 Hardware Linter & Packet Unpacker ----
    function lintZ12Packet(packetText) {
      var raw = String(packetText || "").trim();
      var lines = raw ? raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean) : [];
      var issues = [], maxHops = 0, totalLetters = 0, hasSink = false;
      var carrierTupleCount = 0, lastCb1 = 0, carrierExpectedBytes = -1, carrierFinalLine = 0;
      if (!lines.length) issues.push("Empty ZLQ-12 packet.");
      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i];
        var openCnt = (ln.match(/\[/g) || []).length, closeCnt = (ln.match(/\]/g) || []).length;
        if (openCnt === 0 || openCnt !== closeCnt) issues.push("Line " + (i + 1) + ": Unbalanced or missing [ ... ] packet brackets.");
        var letters = ln.match(/[A-Za-z]/g);
        if (letters && letters.length > 0) {
          totalLetters += letters.length;
          issues.push("Line " + (i + 1) + ": Illegal alphabetic character(s) [" + letters.slice(0, 6).join("") + "] inside pure ZLQ-12 packet.");
        }
        var hops = (ln.replace(/::/g, "").match(/:/g) || []).length;
        if (hops > maxHops) maxHops = hops;
        if (hops > 3) issues.push("Line " + (i + 1) + ": Exceeds 3-hop bus limit (" + hops + " ':' colons; max 3).");
        if (/#\s*@?\s*\(0,0\)|#\s*0|\\\s*\$\s*\(0,0\)|[.?][\s\]]*$/.test(ln)) hasSink = true;
        if (/^\[\s*\\\s*\(-?\d+\s*,\s*-?\d+\)/.test(ln)) {
          var metaChk = /@\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/.exec(ln);
          var cPart = metaChk ? ln.slice(0, metaChk.index) : ln;
          if (metaChk) {
            carrierExpectedBytes = parseInt(metaChk[1], 10);
            carrierFinalLine = i + 1;
          }
          var dIdx = cPart.indexOf("\\ $");
          if (dIdx >= 0) cPart = cPart.slice(0, dIdx);
          var cRx = /\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g, cMatch;
          while ((cMatch = cRx.exec(cPart)) !== null) {
            var cA = parseInt(cMatch[1], 10), cB = parseInt(cMatch[2], 10);
            var cDiff = cA - cB;
            if ((cDiff % 3) !== 0) {
              issues.push("Line " + (i + 1) + ": Invalid ZLQ-12 carrier tuple (" + cA + "," + cB + ") — (a - b) must be divisible by 3.");
            } else {
              var cb1 = Math.trunc(cDiff / 3), cb0 = cB + cb1;
              if (cb0 < 0 || cb0 > 255 || cb1 < 0 || cb1 > 255) {
                issues.push("Line " + (i + 1) + ": Out-of-range UTF-8 byte in ZLQ-12 carrier tuple (" + cA + "," + cB + ").");
              } else {
                carrierTupleCount++;
                lastCb1 = cb1;
              }
            }
          }
        }
      }
      if (carrierExpectedBytes >= 0) {
        var expTuples = Math.trunc((carrierExpectedBytes + 1) / 2);
        if (carrierTupleCount !== expTuples) {
          issues.push("Line " + carrierFinalLine + ": ZLQ-12 carrier tuple count (" + carrierTupleCount + ") mismatches @(" + carrierExpectedBytes + ",tag) (" + expTuples + " tuples expected).");
        } else if ((carrierExpectedBytes % 2) === 1 && lastCb1 !== 0) {
          issues.push("Line " + carrierFinalLine + ": Odd-length ZLQ-12 carrier final tuple must zero-pad b1 === 0 (got b1=" + lastCb1 + ").");
        }
      }
      if (lines.length > 0 && !hasSink) issues.push("Packet lacks explicit datum/sink closure (#@(0,0), # 0, \\ $(0,0), or terminal '.' / '?').");
      return { valid: issues.length === 0, lineCount: lines.length, totalLetters: totalLetters, maxHops: maxHops, hasSink: hasSink, issues: issues };
    }

    function decodeZ12Packet(packetText) {
      var raw = String(packetText || "").trim();
      var lint = lintZ12Packet(raw);
      var lines = raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      var carrierBytes = [], expectedLen = -1, carrierTag = -1, isLz62 = false, isKinematicText = false, isBareProse = false, nonCarrier = [];

      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i];
        if (/^\[\s*\\\s*\(-?\d+\s*,\s*-?\d+\)/.test(ln)) {
          var metaM = /@\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)(?:\s*\+\s*\(\s*(\d+)\s*,\s*0\s*\))?/.exec(ln);
          var mainPart = metaM ? ln.slice(0, metaM.index) : ln;
          if (metaM) {
            expectedLen = parseInt(metaM[1], 10);
            carrierTag = parseInt(metaM[2], 10);
            var mDig = parseInt(metaM[3] || "0", 10);
            isLz62 = (mDig & 1) !== 0;
            isKinematicText = (mDig & 2) !== 0;
            isBareProse = (mDig & 4) !== 0;
          }
          var drainIdx = mainPart.indexOf("\\ $");
          if (drainIdx >= 0) mainPart = mainPart.slice(0, drainIdx);
          var rx = /\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g, pm;
          while ((pm = rx.exec(mainPart)) !== null) {
            var aT = parseInt(pm[1], 10), bT = parseInt(pm[2], 10), diff = aT - bT;
            if ((diff % 3) === 0) {
              var b1 = Math.trunc(diff / 3), b0 = bT + b1;
              if (b0 >= 0 && b0 <= 255 && b1 >= 0 && b1 <= 255) carrierBytes.push(b0, b1);
            }
          }
        } else nonCarrier.push(ln);
      }

      var recoveredText = null;
      if (carrierBytes.length > 0) {
        if (expectedLen >= 0 && expectedLen <= carrierBytes.length) carrierBytes = carrierBytes.slice(0, expectedLen);
        else if (carrierBytes[carrierBytes.length - 1] === 0) carrierBytes.pop();
        var rawDecoded = new TextDecoder("utf-8").decode(new Uint8Array(carrierBytes));
        recoveredText = unpackDqfLz62(rawDecoded, isLz62);
      }

      var symMap = {
        "_(2,-1)": "base(_)", "#(3,2)": "lattice(#)", "@(17,12)": "anchor(@)",
        "/(4,3)": "wedge(/)", "^(6,4)": "incline(^)", "~(9,8)": "spectrum(~)",
        ">(15,8)": "gradient(>)", "!(8,6)": "breaker(!)", "|(12,8)": "interface(|)",
        "$(-4,3)": "becklin($)", "=": "mesh(=)", "+": "torque(+)",
        "%": "lever(%)", "?": "damper(?)", "-": "diverge(-)",
        "(2,-1)\\": "skin_tap((2,-1)\\)", "(-4,3)?": "buffer_tap((-4,3)?)",
        "(10,-7)?": "polar_tap((10,-7)?)", "(-7,5)%": "seed_tap((-7,5)%)",
        "(3,-2)%": "pilot_lever((3,-2)%)", "(-1,1)": "silver_ceil((-1,1))",
        "(1,1)": "pell_unit((1,1))", "(3,2)": "pell_even((3,2))",
        "\\$(0,0)": "becklin_sink(\\$(0,0))", "#@(0,0)": "datum_ground(#@(0,0))",
        "#0": "nominal_ground(#0)", "8\x27": "agent_lead(8\x27)", "&,": "peer_dyad(&,)"
      };
      var opsOut = [];
      for (var nl = 0; nl < nonCarrier.length; nl++) {
        var line = nonCarrier[nl];
        if (/^\[\s*[_?!]\s*\(\d+\s*,\s*\d+\)\s*\*/.test(line)) continue;
        var inner = line.replace(/^\[|\]$/g, "").replace(/[.?]\s*$/, "").trim();
        var steps = inner.split(/\s*(?:->|:|=>|\/\/|\+|&(?!\s*,))\s*/);
        for (var st = 0; st < steps.length; st++) {
          var rawStep = steps[st].replace(/\s+/g, "");
          if (symMap[rawStep]) {
            opsOut.push(symMap[rawStep]);
          } else {
            var lhs = rawStep.split(/(?:==|!=|<=|>=|<|>)/)[0];
            var rhs = rawStep.split(/(?:==|!=|<=|>=|<|>)/)[1] || "";
            if (symMap[lhs]) opsOut.push(symMap[lhs]);
            if (rhs && symMap[rhs]) opsOut.push(symMap[rhs]);
          }
        }
      }

      var intents = [];
      if (/\[\s*\?\s*\(/.test(raw) || /\?\s*\]$/.test(raw)) intents.push("Direct Query (?)");
      if (/\[\s*!\s*\(/.test(raw)) intents.push("Directive (!)");
      if (/!=\s*(?:\(0,0\)|0)/.test(raw)) intents.push("Negated Guard (!=)");
      if (/8\x27\s*(?:==|\/\/)\s*\(0,0\)\s*(?:==|\/\/)\s*&,/.test(raw)) intents.push("Collaborative Dyad (8\x27 // &,)");
      if (/\(2,-1\)\\/.test(raw) && /\(-4,3\)\?/.test(raw)) intents.push("L01 Unity-Tap Drain");
      if (isKinematicText) intents.push("Kinematic Noun-Verb Carrier");
      if (isBareProse) intents.push("Blind Bare (-7,5)% Prose Carrier");

      return { lint: lint, recoveredText: recoveredText, carrierTag: carrierTag, isLz62: isLz62, isKinematicText: isKinematicText, isBareProse: isBareProse, intents: intents, decodedDsl: opsOut.join(" -> ") };
    }

    // Bijective SISO Wire Brick: encode(text) -> 0xD8 wire hex, decode(wireHex) -> exact text
    var wireBrick = {
      id: "dqf.wire_ecc",
      doc: {
        summary: "5-rail Rosetta wire codec (0xD8-K, 0xD8-B, 0xD8, 0xD7, 0xD6), 1-bit Chiral16 healer & ZLQ-12 packet linter.",
        in: "source text string (bilingual LZ62, kinematic noun-verb, or bare prose)",
        out: "self-healing 0xD6..0xD8 hex wire & zero-letter ZLQ-12 symbolic packet",
        guards: [
          "Preserve stateless wire compatibility across 0xD6..0xD8-B and 100% single-bit Chiral16 self-healing.",
          "Forbid [A-Za-z] letters inside pure ZLQ-12 [ ... ] packets and never strip *, ~, _, \\, |, %, or >>."
        ]
      },
      ROS_PRIMITIVES: ROS_PRIMITIVES,
      bytesToHex: bytesToHex,
      hexToBytes: hexToBytes,
      crc16CcittSlice: crc16CcittSlice,
      lz62: lz62Brick,
      bundle: bundleBrick,
      radix5: radix5Brick,
      registerFrame: registerFrame,
      packSyracuseWireD6: packSyracuseWireD6,
      packRosettaWireD7D8: packRosettaWireD7D8,
      encodeTextToRosetta: encodeTextToRosetta,
      decodeKinematicStreamFromAB: decodeKinematicStreamFromAB,
      unpackAnyWireBytes: unpackAnyWireBytes,
      healWireBytes: healWireBytes,
      lintZ12Packet: lintZ12Packet,
      decodeZ12Packet: decodeZ12Packet,
      encode: function (text) { return encodeTextToRosetta(text, "lz62_bilingual").hexWire; },
      decode: function (hexWire) { return unpackAnyWireBytes(hexToBytes(hexWire)).exactText; },
      verify: function () {
        var sample = "Validate incoming API payloads at the edge gateway before writing records to storage; if incoming payloads exceed the gateway limit, shed non-critical payloads.";
        var enc = encodeTextToRosetta(sample, "lz62_bilingual");
        var zDec = decodeZ12Packet(enc.z12Packet);
        if (!zDec.lint.valid || zDec.recoveredText !== sample) return false;
        var wb = hexToBytes(enc.hexWire);
        if (unpackAnyWireBytes(wb).exactText !== sample) return false;
        var bad = Uint8Array.from(wb);
        bad[Math.min(7, bad.length - 1)] ^= 0x20;
        var healed = healWireBytes(bad);
        if (healed.alreadyValid || healed.decoded.exactText !== sample) return false;

        var encKin = encodeTextToRosetta(sample, "kinematic_text");
        var zKin = decodeZ12Packet(encKin.z12Packet);
        if (!zKin.lint.valid || !zKin.isKinematicText || zKin.recoveredText !== encKin.kinematicText) return false;
        var wbKin = hexToBytes(encKin.hexWire);
        var unpKin = unpackAnyWireBytes(wbKin);
        if (unpKin.isKinematicText !== true || unpKin.exactText !== encKin.kinematicText) return false;

        var encBare = encodeTextToRosetta(sample, "bare_prose");
        var zBare = decodeZ12Packet(encBare.z12Packet);
        if (!zBare.lint.valid || !zBare.isBareProse || zBare.recoveredText !== encBare.bareProseText) return false;
        var wbBare = hexToBytes(encBare.hexWire);
        var unpBare = unpackAnyWireBytes(wbBare);
        if (unpBare.isBareProse !== true || unpBare.exactText !== encBare.bareProseText) return false;
        var badBare = Uint8Array.from(wbBare);
        badBare[Math.min(6, badBare.length - 1)] ^= 0x10;
        var healedBare = healWireBytes(badBare);
        if (healedBare.alreadyValid || healedBare.decoded.exactText !== encBare.bareProseText) return false;

        // Verify > 64-opcode frame cap aligns capped nouns/verbs/0xD8-B carrier with (aTrack, bTrack) and flags truncatedOps > 0
        var longParts = [];
        for (var lp = 0; lp < 10; lp++) longParts.push(sample);
        var encLong = encodeTextToRosetta(longParts.join(" "), "bare_prose");
        if (encLong.cappedSeqLen !== 64 || encLong.truncatedOps <= 0) return false;
        if (encLong.nouns.length + encLong.verbs.length > 64) return false;

        // Verify empty #@(0,0) Datum evaluates to L12 Band 0 (\-$->#0) and broken mod-3 ZLQ-12 carrier tuples fail hardware lint
        var encEmpty = encodeTextToRosetta("", "kinematic_text");
        if (encEmpty.l12Info.band !== 0) return false;
        var badCarrier = lintZ12Packet("[ \\ (207,18) -> (313,-7) -> (316,4) : @ (6,49211) + (0,0) -> # @ (0,0) . ]");
        if (badCarrier.valid) return false;
        var okCarrier = decodeZ12Packet("[ \\ (295,-5) -> (317,11) -> (154,4) : @ (6,56772) + (0,0) -> # @ (0,0) . ]");
        if (!okCarrier.lint.valid || okCarrier.recoveredText !== "_dqf62") return false;
        var badOddPad = lintZ12Packet("[ \\ (295,-5) -> (317,11) -> (154,4) : @ (5,56772) + (0,0) -> # @ (0,0) . ]");
        if (badOddPad.valid) return false;
        var drainZ = decodeZ12Packet("[ (2,-1)\\ + (-4,3)? == 0 => \\ $ (0,0) : (-7,5)% != 0 . ]");
        if (!drainZ.lint.valid || !drainZ.decodedDsl) return false;
        return true;
      }
    };

    DQF.defineBrick({
      id: "wire.radix5_48",
      requires: ["dqf.l02_tape"],
      optional: ["zint.uleb128"],
      doc: radix5Brick.doc,
      datum: function () { return [0, 0]; },
      create: function (ports) {
        L02 = ports["dqf.l02_tape"].ops;
        r5OptResolver = ports.optional;
        return radix5Brick;
      }
    }, install_wire_ecc);

    wireBrick.ops = {
      ROS_PRIMITIVES: ROS_PRIMITIVES,
      radix5: radix5Brick,
      registerFrame: registerFrame,
      crc16CcittSlice: crc16CcittSlice,
      packSyracuseWireD6: packSyracuseWireD6,
      packRosettaWireD7D8: packRosettaWireD7D8,
      encodeTextToRosetta: encodeTextToRosetta,
      decodeKinematicStreamFromAB: decodeKinematicStreamFromAB,
      unpackAnyWireBytes: unpackAnyWireBytes,
      healWireBytes: healWireBytes,
      hexToBytes: hexToBytes,
      bytesToHex: bytesToHex,
      decodeZ12Packet: decodeZ12Packet,
      lintZ12Packet: lintZ12Packet
    };

    DQF.defineBrick({
      id: "dqf.wire_ecc",
      requires: ["zint.uleb128", "dqf.nafrho", "dqf.l02_tape", "wire.lz62", "wire.lz62_bundle", "wire.radix5_48"],
      optional: ["dqf.s20_damper", "dqf.kinematic_lexicon", "dqf.bare_prose", "dqf.domain_skin"],
      legacyAlias: "wire",
      doc: wireBrick.doc,
      datum: function () { return [0, 0]; },
      create: function (ports) {
        Z = ports["zint.uleb128"].ops;
        Naf = ports["dqf.nafrho"].ops;
        L02 = ports["dqf.l02_tape"].ops;
        var lz62Port = ports["wire.lz62"];
        var bundlePort = ports["wire.lz62_bundle"];
        lz62Brick = lz62Port.ops;
        bundleBrick = bundlePort.ops;
        packDqfLz62 = lz62Brick.pack;
        unpackDqfLz62 = lz62Brick.unpack;
        wireBrick.lz62 = lz62Brick;
        wireBrick.bundle = bundleBrick;
        wireOptResolver = ports.optional;
        return wireBrick;
      }
    }, install_wire_ecc);

    DQF.defineBrick({
      id: "pipe.pair_l02_radix5",
      pins: { in: "z2_pair", out: "utf8_wire" },
      requires: ["zint.uleb128", "dqf.l02_tape", "wire.radix5_48"],
      doc: {
        summary: "Composite Rosetta coordinate-to-48-bit 0xR5 wire pipeline (dqf.l02_tape -> wire.radix5_48).",
        in: "[a, b] integer or ZInt pair in Z[sqrt(2)]",
        out: "'0xR5XXXXXXXXXXXX' self-healing 48-bit FermatECC16 hex frame",
        rosettaRef: ["L02", "S35"],
        guards: ["Verify end-to-end [a, b] -> L02 tape -> 0xR5 48-bit hex -> L02 tape -> [a, b] bijection across radix5, direct15, and signed_gap banks."]
      },
      datum: function () { return [17, 4]; },
      create: function (ports) {
        var zOps = ports["zint.uleb128"].ops;
        var l02P = ports["dqf.l02_tape"];
        var r5P = ports["wire.radix5_48"];
        var pairPipe = DQF.pipe("pipe.pair_l02_radix5.inner", [
          l02P,
          {
            id: "wire.ops_to_r5",
            pins: { in: "l02_ops", out: "utf8_wire" },
            encode: function (ops) {
              var h = r5P.ops.packOps(ops);
              if (h) return h;
              return r5P.encode(l02P.decode(ops));
            },
            decode: function (hex) {
              var u = r5P.ops.unpack(hex);
              if (Array.isArray(u.ops) && u.ops.length > 0) return u.ops;
              return l02P.encode([u.a, u.b]);
            },
            verify: function () { return true; }
          }
        ]);
        return {
          encode: pairPipe.encode,
          decode: pairPipe.decode,
          ops: {},
          verify: function () {
            return pairPipe.verify([
              [zOps.fromNum(17), zOps.fromNum(4)],
              [zOps.fromNum(15), zOps.fromNum(8)],
              [zOps.fromNum(-14), zOps.fromNum(12)],
              [zOps.fromNum(4161), zOps.fromNum(520)],
              [zOps.fromNum(-4161), zOps.fromNum(520)]
            ]);
          }
        };
      }
    }, install_wire_ecc);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_wire_ecc);
  }
  if (root.DQF) root.DQF.install_wire_ecc = install_wire_ecc;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_wire_ecc: install_wire_ecc };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
