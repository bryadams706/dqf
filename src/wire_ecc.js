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
    var Z = DQF.zint;
    var Naf = DQF.nafrho;
    var L02 = DQF.l02;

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
    if (!DQF.lz62 || !DQF.bundle) {
      throw new Error("@dqf/wire-ecc requires @dqf/lz62-bundle (install_lz62_bundle) loaded first.");
    }
    var lz62Brick = DQF.lz62;
    var bundleBrick = DQF.bundle;
    var packDqfLz62 = lz62Brick.pack;
    var unpackDqfLz62 = lz62Brick.unpack;

    // ---- Sub-Brick 4B: 48-Bit Radix-5 + direct15 Hybrid Frame (48/48 Single-Bit Self-Heal) ----
    // Lower u32 [1 .. 2,441,406,249]: <= 13 P0..P4 hops across all 4 quadrants.
    // Upper u32 [2,560,000,000 .. 4,294,967,295]: > 13 hops direct15 positive cone (0 <= a <= 52,946, 0 <= b <= 32,767).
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
      var aNum = typeof aIn === "number" ? Math.trunc(aIn) : Z.from(aIn).toNumber();
      var bNum = typeof bIn === "number" ? Math.trunc(bIn) : Z.from(bIn).toNumber();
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

    function unpackRadix5Bytes6(b) {
      if (b.length !== 6) throw new Error("Radix-5 48-bit frame must be 6 bytes.");
      var hi16 = (b[0] << 8) | b[1];
      var lo16 = (b[2] << 8) | b[3];
      var tag16 = (b[4] << 8) | b[5];
      var cur = hi16 * TWO16 + lo16;
      if (cur < 1) throw new Error("Invalid Radix-5 sentinel.");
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
          a: Z ? Z.fromNum(aDir) : aDir,
          b: Z ? Z.fromNum(bDir) : bDir,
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
      L02_DIRECT_OFFSET: L02_DIRECT_OFFSET,
      DIRECT15_MAX_A: DIRECT15_MAX_A,
      DIRECT15_MAX_B: DIRECT15_MAX_B,
      encode: function (pair) {
        var syr = L02.encodeFull(pair[0], pair[1], false);
        var h = packRadix5Frame48(syr.ops, syr.lspin);
        if (h) return h;
        var d15 = packDirect15Frame48(pair[0], pair[1], syr.lspin);
        if (d15) return d15;
        throw new RangeError("L02 tape exceeds 13-hop Radix-5 and direct15 (0..52946, 0..32767) 48-bit capacity.");
      },
      decode: function (hexStr) {
        var r = unpackRadix5Frame48(hexStr);
        return [r.a, r.b];
      },
      packOps: packRadix5Frame48,
      packDirect15: packDirect15Frame48,
      unpack: unpackRadix5Frame48,
      heal: healRadix5Frame48,
      verify: function () {
        var testVectors = [
          [17, 4, "radix5"],
          [4161, 520, "direct15"] // 17 L02 hops (>13) -> exercises direct15 upper u32 bank!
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

    // ---- Sub-Brick 4C: 15-Opcode Rosetta Block-A & Zero-Letter ZLQ-12 Transducer ----
    var ROS_PRIMITIVES = {
      0:  { code: 0,  kind: "sep",  sym: ";", canon: "clause_break",    gen: [1, 0],   desc: "Clause boundary separator" },
      1:  { code: 1,  kind: "noun", sym: "_", canon: "substrate_field", gen: [2, -1],  desc: "Base medium / bus / channel / environment" },
      2:  { code: 2,  kind: "noun", sym: "#", canon: "baseline_cycle",  gen: [3, 2],   desc: "Steady-state clock / equilibrium / loop" },
      3:  { code: 3,  kind: "noun", sym: "@", canon: "state_anchor",    gen: [17, 12], desc: "Persistent register / cell / storage / node" },
      4:  { code: 4,  kind: "noun", sym: "/", canon: "adapter_hook",    gen: [4, 3],   desc: "45° oblique transducer / codec / valve / tool" },
      5:  { code: 5,  kind: "noun", sym: "^", canon: "gain_ramp",       gen: [6, 4],   desc: "Escalating load / pressure / bit-depth climb" },
      6:  { code: 6,  kind: "noun", sym: "~", canon: "signal_stream",   gen: [9, 8],   desc: "Incoming payload / token flux / current / telemetry" },
      7:  { code: 7,  kind: "noun", sym: ">", canon: "vector_sequence", gen: [15, 8],  desc: "Directed wire / packet / output trajectory" },
      8:  { code: 8,  kind: "noun", sym: "!", canon: "commit_latch",    gen: [8, 6],   desc: "Atomic lock / signature / non-volatile snap" },
      9:  { code: 9,  kind: "noun", sym: "|", canon: "filter_gate",     gen: [12, 8],  desc: "Threshold guard / gateway / barrier / ceiling" },
      10: { code: 10, kind: "noun", sym: "$", canon: "drain_sink",      gen: [-4, 3],  desc: "Zero-diff clearance / bleed / shed sink" },
      11: { code: 11, kind: "verb", sym: "=", canon: "transduce",       gen: [3, 2],   desc: "Translate / encode / decode / synchronize (*0↔*1)" },
      12: { code: 12, kind: "verb", sym: "+", canon: "construct",       gen: [6, 4],   desc: "Build / write / couple / assemble (*0→*2)" },
      13: { code: 13, kind: "verb", sym: "%", canon: "actuate",         gen: [3, -2],  desc: "Route / inject / open / trigger (1716 bps pilot)" },
      14: { code: 14, kind: "verb", sym: "?", canon: "validate",        gen: [-4, 3],  desc: "Verify / inspect / query / buffer / queue" },
      15: { code: 15, kind: "verb", sym: "-", canon: "compress",        gen: [-7, 5],  desc: "Strip / shed / bleed / negate / clamp" }
    };

    var VERB_LEX = {
      "build":[12,"construct"],"create":[12,"construct"],"make":[12,"construct"],"construct":[12,"construct"],
      "assemble":[12,"assemble"],"compile":[12,"assemble"],"write":[12,"commit"],"writing":[12,"commit"],
      "add":[12,"couple"],"couple":[12,"couple"],"join":[12,"couple"],"combine":[12,"couple"],
      "mount":[12,"mount"],"install":[12,"mount"],"deploy":[12,"deploy"],"climb":[12,"escalate"],
      "climbs":[12,"escalate"],"exceed":[12,"escalate"],"exceeds":[12,"escalate"],"emit":[12,"emit"],
      "work":[12,"collaborate"],"collaborate":[12,"collaborate"],"design":[12,"architect"],
      "use":[13,"actuate"],"apply":[13,"apply"],"run":[13,"execute"],"execute":[13,"execute"],
      "route":[13,"route"],"send":[13,"dispatch"],"forward":[13,"route"],"transmit":[13,"route"],
      "inject":[13,"inject"],"injecting":[13,"inject"],"open":[13,"unlatch"],"unlock":[13,"unlatch"],
      "expose":[13,"uncover"],"trigger":[13,"trigger"],"rotate":[13,"pivot"],"rotates":[13,"pivot"],
      "switch":[13,"route"],"sort":[13,"route"],"want":[13,"seek"],"fix":[13,"repair"],"heal":[13,"repair"],
      "translate":[11,"transduce"],"transduce":[11,"transduce"],"convert":[11,"transduce"],
      "encode":[11,"encode"],"decode":[11,"decode"],"unpack":[11,"decode"],"map":[11,"map"],
      "parse":[11,"parse"],"align":[11,"align"],"sync":[11,"synchronize"],"synchronize":[11,"synchronize"],
      "exchange":[11,"reciprocate"],"lock":[11,"phase_lock"],"locks":[11,"phase_lock"],"match":[11,"align"],
      "validate":[14,"validate"],"verify":[14,"verify"],"check":[14,"validate"],"audit":[14,"inspect"],
      "inspect":[14,"inspect"],"monitor":[14,"monitor"],"queue":[14,"buffer"],"buffer":[14,"buffer"],
      "store":[14,"buffer"],"retain":[14,"retain"],"keep":[14,"retain"],"ask":[14,"inquire"],
      "query":[14,"inquire"],"guard":[14,"guard"],"preserve":[14,"preserve"],
      "compress":[15,"compress"],"pack":[15,"compress"],"reduce":[15,"compress"],"strip":[15,"strip"],
      "stripped":[15,"strip"],"scrub":[15,"strip"],"prune":[15,"prune"],"shed":[15,"shed"],
      "drop":[15,"shed"],"clear":[15,"drain"],"flush":[15,"drain"],"drain":[15,"drain"],
      "bleed":[15,"bleed"],"vent":[15,"bleed"],"collapse":[15,"drain"],"collapses":[15,"drain"],
      "isolate":[15,"decouple"],"decouple":[15,"decouple"],"block":[15,"clamp"],"clamp":[15,"clamp"],
      "close":[15,"clamp"],"closing":[15,"clamp"]
    };

    var NOUN_LEX = {
      "channel":[1,"substrate_field"],"chamber":[1,"substrate_field"],"bus":[1,"substrate_field"],
      "track":[1,"substrate_field"],"browser":[1,"substrate_field"],"network":[1,"substrate_field"],
      "clock":[2,"baseline_cycle"],"equilibrium":[2,"baseline_cycle"],"cycle":[2,"baseline_cycle"],
      "retries":[2,"baseline_cycle"],"loop":[2,"baseline_cycle"],"standby":[2,"baseline_cycle"],
      "storage":[3,"state_anchor"],"record":[3,"state_anchor"],"records":[3,"state_anchor"],
      "node":[3,"state_anchor"],"nodes":[3,"state_anchor"],"module":[3,"state_anchor"],
      "register":[3,"state_anchor"],"cell":[3,"state_anchor"],"stack":[3,"state_anchor"],
      "project":[3,"state_anchor"],"tape":[3,"state_anchor"],"tapes":[3,"state_anchor"],
      "plugin":[4,"adapter_hook"],"valve":[4,"adapter_hook"],"bypass":[4,"adapter_hook"],
      "transducer":[4,"adapter_hook"],"codec":[4,"adapter_hook"],"tool":[4,"adapter_hook"],
      "pulse":[4,"adapter_hook"],"torque":[4,"adapter_hook"],
      "pressure":[5,"gain_ramp"],"throughput":[5,"gain_ramp"],"load":[5,"gain_ramp"],
      "payload":[6,"signal_stream"],"payloads":[6,"signal_stream"],"telemetry":[6,"signal_stream"],
      "log":[6,"signal_stream"],"logs":[6,"signal_stream"],"word":[6,"signal_stream"],
      "words":[6,"signal_stream"],"text":[6,"signal_stream"],"nonce":[6,"signal_stream"],
      "nonces":[6,"signal_stream"],"identifiers":[6,"signal_stream"],"current":[6,"signal_stream"],
      "spin":[6,"signal_stream"],"spins":[6,"signal_stream"],"pages":[6,"signal_stream"],
      "wire":[7,"vector_sequence"],"wires":[7,"vector_sequence"],"packet":[7,"vector_sequence"],
      "packets":[7,"vector_sequence"],"strings":[7,"vector_sequence"],"vector":[7,"vector_sequence"],
      "thread":[7,"vector_sequence"],
      "signature":[8,"commit_latch"],"signatures":[8,"commit_latch"],"state":[8,"commit_latch"],
      "magnetization":[8,"commit_latch"],
      "gateway":[9,"filter_gate"],"limit":[9,"filter_gate"],"ceiling":[9,"filter_gate"],
      "clearance":[9,"filter_gate"],"schema":[9,"filter_gate"],"barrier":[9,"filter_gate"],
      "gate":[9,"filter_gate"],"audits":[9,"filter_gate"],
      "heat":[10,"drain_sink"],"noise":[10,"drain_sink"],"sink":[10,"drain_sink"],"drain":[10,"drain_sink"]
    };

    var NEG_WORDS = { "not":1,"never":1,"neither":1,"nor":1,"without":1,"no":1,"none":1,"cannot":1 };
    var COND_WORDS = { "if":1,"when":1,"whenever":1,"unless":1,"provided":1,"until":1,"before":1 };
    var WH_WORDS = { "what":1,"how":1,"why":1,"where":1,"who":1,"which":1 };
    var COLLAB_WORDS = { "you":"peer_node","we":"shared_dyad","us":"shared_dyad","i":"origin_node" };
    var CONNECTORS = {
      "to":1,"into":1,"onto":1,"from":1,"at":1,"in":1,"on":1,"by":1,"for":1,"with":1,"via":1,
      "across":1,"through":1,"under":1,"beneath":1,"toward":1,"towards":1,"after":1,"while":1,
      "then":1,"and":1,"or":1,"but":1,"so":1,"that":1,"because":1,"as":1,"the":1,"a":1,"an":1,
      "this":1,"these":1,"those":1,"its":1,"their":1,"our":1,"your":1,"am":1,"is":1,"are":1,
      "was":1,"were":1,"be":1,"been":1,"do":1,"does":1,"did":1,"have":1,"has":1,"shall":1,
      "may":1,"must":1,"can":1,"could":1,"would":1,"should":1,"will":1,"back":1,"of":1
    };
    var MODIFIERS = {
      "incoming":1,"edge":1,"non-critical":1,"oblique":1,"pilot":1,"excess":1,"normal-incidence":1,
      "asynchronous":1,"cryptographic":1,"untrusted":1,"mutual":1,"shared":1,"raw":1,"prior":1,
      "automated":1,"operational":1,"kinematic":1,"reversible":1,"noisy":1,"horizontal":1,
      "localized":1,"electric-field":1,"magnetic":1,"non-volatile":1,"zero-letter":1,"redundant":1
    };

    function stripPunct(s) { return String(s || "").replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9-]+$/g, ""); }

    function lookupVerb(lw, prevLw) {
      if (!lw || lw.length < 3 || CONNECTORS[lw] || MODIFIERS[lw] || NEG_WORDS[lw] || COND_WORDS[lw] || WH_WORDS[lw] || COLLAB_WORDS[lw]) return null;
      var modalPrev = (prevLw === "" || prevLw === "to" || prevLw === "do" || prevLw === "shall" || prevLw === "may" || prevLw === "will" || prevLw === "must" || prevLw === "can" || prevLw === "and" || prevLw === "you" || prevLw === "we");
      if (!modalPrev && (prevLw === "the" || prevLw === "a" || prevLw === "an") && NOUN_LEX[lw]) return null;
      if (VERB_LEX[lw]) return VERB_LEX[lw];
      if (lw.length > 5 && lw.slice(-3) === "ing") {
        var b1 = lw.slice(0, -3);
        if (VERB_LEX[b1]) return VERB_LEX[b1];
        if (VERB_LEX[b1 + "e"]) return VERB_LEX[b1 + "e"];
      }
      if (lw.length > 4 && lw.slice(-2) === "ed") {
        var b2 = lw.slice(0, -2);
        if (VERB_LEX[b2]) return VERB_LEX[b2];
        if (VERB_LEX[lw.slice(0, -1)]) return VERB_LEX[lw.slice(0, -1)];
      }
      if (lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss") {
        if (VERB_LEX[lw.slice(0, -1)]) return VERB_LEX[lw.slice(0, -1)];
      }
      return null;
    }

    function classifyNoun(lw, prep, lastVerbOp) {
      if (NOUN_LEX[lw]) return NOUN_LEX[lw];
      if (prep === "into" || prep === "onto" || prep === "toward") return [7, "vector_sequence"];
      if (prep === "at" || prep === "before" || prep === "without") return [9, "filter_gate"];
      if (prep === "across" || prep === "in" || prep === "on") return [1, "substrate_field"];
      if (prep === "with" || prep === "via" || prep === "by") return [4, "adapter_hook"];
      if (lastVerbOp === 15) return [10, "drain_sink"];
      if (lastVerbOp === 11 || lastVerbOp === 13) return [6, "signal_stream"];
      if (lastVerbOp === 12) return [4, "adapter_hook"];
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

    function encodeZeroLetterCarrierLines(u8, tag16, isLz62) {
      if (!u8 || !u8.length) return [];
      var tuples = [];
      for (var i = 0; i < u8.length; i += 2) {
        var b0 = u8[i], b1 = (i + 1 < u8.length) ? u8[i + 1] : 0;
        tuples.push("(" + (b0 + 2 * b1) + "," + (b0 - b1) + ")");
      }
      var lines = [], perLine = 10, modeDigit = isLz62 ? 1 : 0;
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

    function encodeTextToRosetta(rawText, railMode) {
      var mode = railMode || "lz62_bilingual";
      var keepSpeech = (mode !== "syracuse_gate");
      var includeText = (mode === "lz62_bilingual");

      var clean = String(rawText || "").trim();
      var rawU8 = new TextEncoder().encode(clean);
      var rawWords = clean ? clean.split(/\s+/) : [];

      var isQuestion = /\?\s*[\x22\x27)]*$/.test(clean);
      var firstLw = rawWords.length ? stripPunct(rawWords[0]).toLowerCase() : "";
      var isImperative = !isQuestion && (Boolean(lookupVerb(firstLw, "")) || firstLw === "please");
      var hasNeg = false, hasCond = false, hasCollab = false;

      var visualTokens = [], nouns = [], verbs = [], seq = [];
      var skinCnt = 0, connCnt = 0, modCnt = 0, kernCnt = 0;
      var prevLw = "", activePrep = "", lastVerbOp = 0, pendingMod = [];

      for (var i = 0; i < rawWords.length; i++) {
        var orig = rawWords[i];
        var endsQ = /\?[\x22\x27)]*$/.test(orig);
        var clauseBrk = /[.;!?][\x22\x27)]*$/.test(orig);
        var w = stripPunct(orig), lw = w.toLowerCase();
        if (!w) continue;

        if (keepSpeech && NEG_WORDS[lw]) {
          hasNeg = true; modCnt++;
          var nLbl = lw === "without" ? "exclude_guard" : "negate_polarity";
          visualTokens.push({ raw: orig, role: "speech", tag: nLbl + " [-]" });
          verbs.push({ src: w, role: nLbl, sym: "-", gen: "(-7,5)" });
          seq.push({ op: 15, kind: "verb", label: nLbl, sym: "-", prep: activePrep, speech: true });
          if (lw === "without") activePrep = "without";
          prevLw = lw;
          if (clauseBrk) { seq.push({ op: 0, kind: "sep", label: ";", sym: ";" }); prevLw = ""; }
          continue;
        }
        if (keepSpeech && COND_WORDS[lw]) {
          hasCond = true; modCnt++;
          var cLbl = lw === "unless" ? "unless_gate" : (lw === "before" ? "pre_gate" : "if_gate");
          visualTokens.push({ raw: orig, role: "speech", tag: cLbl + " [|]" });
          nouns.push({ src: w, role: cLbl, sym: "|", gen: "(12,8)" });
          seq.push({ op: 9, kind: "noun", label: cLbl, sym: "|", prep: "if", speech: true });
          prevLw = lw;
          continue;
        }
        if (keepSpeech && WH_WORDS[lw]) {
          isQuestion = true; modCnt++;
          visualTokens.push({ raw: orig, role: "speech", tag: "query_" + lw + " [?]" });
          verbs.push({ src: w, role: "query_" + lw, sym: "?", gen: "(-4,3)" });
          seq.push({ op: 14, kind: "verb", label: "inquire", sym: "?", prep: "", speech: true });
          prevLw = lw;
          continue;
        }
        if (keepSpeech && COLLAB_WORDS[lw]) {
          hasCollab = true; modCnt++;
          var agLbl = COLLAB_WORDS[lw];
          visualTokens.push({ raw: orig, role: "speech", tag: agLbl + " [@]" });
          nouns.push({ src: w, role: agLbl, sym: "@", gen: "(17,12)" });
          seq.push({ op: 3, kind: "noun", label: agLbl, sym: "@", prep: "", agency: true });
          prevLw = lw;
          continue;
        }

        var vHit = lookupVerb(lw, prevLw);
        if (vHit) {
          kernCnt++; pendingMod = [];
          var vOp = vHit[0], vName = vHit[1], vMeta = ROS_PRIMITIVES[vOp];
          visualTokens.push({ raw: orig, role: "verb", tag: vName + " [" + vMeta.sym + "]" });
          verbs.push({ src: w, role: vName, sym: vMeta.sym, gen: "(" + vMeta.gen[0] + "," + vMeta.gen[1] + ")" });
          seq.push({ op: vOp, kind: "verb", label: vName, sym: vMeta.sym, prep: activePrep });
          lastVerbOp = vOp; activePrep = ""; prevLw = lw;
          if (endsQ && keepSpeech) seq.push({ op: 14, kind: "verb", label: "query_latch", sym: "?", queryTail: true });
          if (clauseBrk) { seq.push({ op: 0, kind: "sep", label: ";", sym: ";" }); prevLw = ""; }
          continue;
        }
        if (CONNECTORS[lw]) {
          connCnt++;
          if (lw === "into" || lw === "onto" || lw === "at" || lw === "across" || lw === "with" || lw === "via" || lw === "toward" || lw === "in" || lw === "on" || lw === "for") activePrep = lw;
          visualTokens.push({ raw: orig, role: "skin", tag: "connector" });
          prevLw = lw;
          if (endsQ && keepSpeech) seq.push({ op: 14, kind: "verb", label: "query_latch", sym: "?", queryTail: true });
          if (clauseBrk) { seq.push({ op: 0, kind: "sep", label: ";", sym: ";" }); prevLw = ""; pendingMod = []; }
          continue;
        }
        if (MODIFIERS[lw]) {
          modCnt++; pendingMod.push(w);
          visualTokens.push({ raw: orig, role: "mod", tag: "(10,-7)? modifier" });
          prevLw = lw;
          continue;
        }

        skinCnt++;
        if (NOUN_LEX[lw]) kernCnt++;
        var nHit = classifyNoun(lw, activePrep, lastVerbOp);
        var nOp = nHit[0], nName = nHit[1], nMeta = ROS_PRIMITIVES[nOp];
        var compSrc = pendingMod.length ? (pendingMod.join(" ") + " " + w) : w;
        visualTokens.push({ raw: orig, role: "noun", tag: nName + " [" + nMeta.sym + "]" });
        nouns.push({ src: compSrc, role: nName, sym: nMeta.sym, gen: "(" + nMeta.gen[0] + "," + nMeta.gen[1] + ")" });
        seq.push({ op: nOp, kind: "noun", label: nName, sym: nMeta.sym, prep: activePrep });
        pendingMod = []; activePrep = ""; prevLw = lw;
        if (endsQ && keepSpeech) seq.push({ op: 14, kind: "verb", label: "query_latch", sym: "?", queryTail: true });
        if (clauseBrk) { seq.push({ op: 0, kind: "sep", label: ";", sym: ";" }); prevLw = ""; }
      }

      while (seq.length > 0 && seq[seq.length - 1].op === 0) seq.pop();
      var capped = seq.slice(0, 64);
      var partBps = computePartitionBps(skinCnt, connCnt, modCnt, kernCnt);

      var speechLabel = isQuestion
        ? (hasCollab ? "Collab Query (?)" : "Direct Query (?)")
        : (isImperative ? "Directive (!)" : (hasCond ? "Conditional Gate (|)" : (hasNeg ? "Negated Guard (!=)" : "Declarative Spec")));

      var clauses = [[]];
      for (var s = 0; s < capped.length; s++) {
        if (capped[s].op === 0) { if (clauses[clauses.length - 1].length) clauses.push([]); }
        else clauses[clauses.length - 1].push(capped[s]);
      }

      var funcSents = [], dslParts = [], z12BodyLines = [];
      for (var ci = 0; ci < clauses.length; ci++) {
        var cl = clauses[ci];
        if (!cl.length) continue;
        var fTokens = [], dTokens = [], zTokens = [], qTail = false;
        for (var k = 0; k < cl.length; k++) {
          var it = cl[k];
          if (it.queryTail) { qTail = true; dTokens.push("?(query)"); zTokens.push("?"); continue; }
          var cleanLbl = it.label.replace(/_/g, " ");
          if (it.speech || it.agency) {
            fTokens.push("[" + cleanLbl + "]");
            dTokens.push(it.label + "(" + it.sym + ")");
            var gm0 = ROS_PRIMITIVES[it.op].gen;
            zTokens.push(it.kind === "verb" ? it.sym : (it.sym + "(" + gm0[0] + "," + gm0[1] + ")"));
          } else if (it.kind === "verb") {
            fTokens.push(cleanLbl.toUpperCase());
            dTokens.push(it.label + "(" + it.sym + ")");
            zTokens.push(it.sym);
          } else {
            fTokens.push((it.prep ? (it.prep + " ") : "") + cleanLbl);
            dTokens.push(it.label + "(" + it.sym + ")");
            var gm = ROS_PRIMITIVES[it.op].gen;
            zTokens.push(it.sym + "(" + gm[0] + "," + gm[1] + ")");
          }
        }
        funcSents.push(fTokens.join(" ") + (qTail ? "?" : "."));
        dslParts.push(dTokens.join(" -> "));

        var segCount = Math.min(4, Math.max(1, zTokens.length));
        var perSeg = Math.trunc((zTokens.length + segCount - 1) / segCount);
        var segs = [];
        for (var zc = 0; zc < zTokens.length; zc += perSeg) segs.push(zTokens.slice(zc, zc + perSeg).join(" -> "));
        z12BodyLines.push("[ " + segs.slice(0, 4).join(" : ") + (qTail ? " ? ]" : " . ]"));
      }

      var nibbles = Z.Z1, rotorA = 1, rotorB = 0;
      for (var si = 0; si < capped.length; si++) {
        var opId = capped[si].op & 15;
        nibbles = nibbles.shl(4).add(Z.fromNum(opId));
        var gv = ROS_PRIMITIVES[opId].gen;
        var nextRA = (((rotorA * gv[0] + 2 * rotorB * gv[1]) % 65537) + 65537) % 65537;
        var nextRB = (((rotorA * gv[1] + rotorB * gv[0]) % 65537) + 65537) % 65537;
        rotorA = nextRA; rotorB = nextRB;
      }
      var aTrack = nibbles.shl(1).add(Z.Z1);
      var bTrack = Z.fromNum(rotorA).mulSmall(257).add(Z.fromNum(rotorB));
      var normVal = Z.normZ2([aTrack, bTrack]);

      var syr = L02.encodeFull(aTrack, bTrack, false);
      var rev = L02.decodeFull(syr.ops);
      var bijectionOk = rev.a.eq(aTrack) && rev.b.eq(bTrack);

      var lzInfo = { compressed: false, dict: [], body: clean, savedBytes: 0 };
      var payloadU8 = null;
      if (includeText && clean.length > 0) {
        lzInfo = packDqfLz62(clean);
        payloadU8 = new TextEncoder().encode(lzInfo.body);
      }

      var flagsByte = (isQuestion ? 1 : 0) | (isImperative ? 2 : 0) | (hasNeg ? 4 : 0) |
                      (hasCond ? 8 : 0) | (hasCollab ? 16 : 0) | (includeText ? 32 : 0) |
                      (lzInfo.compressed ? 64 : 0);

      var baseChiral16 = Naf.tag16(aTrack, bTrack);
      var hexWire = (mode === "syracuse_gate")
        ? packSyracuseWireD6(syr.ops, baseChiral16, true)
        : packRosettaWireD7D8(includeText ? 0xD8 : 0xD7, aTrack, bTrack, baseChiral16, flagsByte, payloadU8);
      var wBytesOut = hexToBytes(hexWire);
      var tag16 = ((wBytesOut[1] << 8) | wBytesOut[2]) >>> 0;

      var l12Info = DQF.pll ? DQF.pll.evaluateL12Band(aTrack, bTrack) : { band: 0, sym: "\\-$->#0", label: "L12 Nominal" };

      var z12Lines = [];
      if (keepSpeech && clean.length > 0) {
        var lead = isQuestion ? "?" : (isImperative ? "!" : "_");
        var ag = hasCollab ? "8' == (0,0) == &," : "1 = _ (0,0)";
        var ng = hasNeg ? " & != (0,0)" : "";
        z12Lines.push("[ " + lead + " (" + rawWords.length + "," + tag16 + ") * (2,0) : " + ag + ng + " => # 0 " + (isQuestion ? "?" : ".") + " ]");
      }
      for (var zb = 0; zb < z12BodyLines.length; zb++) z12Lines.push(z12BodyLines[zb]);
      if (includeText && payloadU8 && payloadU8.length > 0) {
        var cLines = encodeZeroLetterCarrierLines(payloadU8, tag16, lzInfo.compressed);
        for (var clI = 0; clI < cLines.length; clI++) z12Lines.push(cLines[clI]);
      }
      if (!z12Lines.length) z12Lines.push("[ (0,0) == 0 => # @ (0,0) . ]");

      return {
        mode: mode,
        speechLabel: speechLabel,
        flagsByte: flagsByte,
        rawText: clean,
        wordCount: rawWords.length,
        rawByteLen: rawU8.length,
        payloadByteLen: payloadU8 ? payloadU8.length : 0,
        lzInfo: lzInfo,
        partBps: partBps,
        visualTokens: visualTokens,
        nouns: nouns,
        verbs: verbs,
        functionalText: funcSents.length ? funcSents.join(" ") : "No kinematic tokens entered.",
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
        l12Info: l12Info,
        z12Packet: z12Lines.join("\n")
      };
    }

    function decodeKinematicStreamFromAB(aIn, bIn) {
      var a = Z.from(aIn), b = Z.from(bIn);
      if (!a.isOdd() || a.le(Z.Z1)) return { phaseVerified: false, codes: [], dsl: "", functional: "" };
      var nibbles = a.shr(1), codes = [];
      while (nibbles.gt(Z.Z1)) {
        codes.push(nibbles.low32() & 15);
        nibbles = nibbles.shr(4);
      }
      codes.reverse();

      var rA = 1, rB = 0, dslItems = [], funcItems = [];
      for (var i = 0; i < codes.length; i++) {
        var opId = codes[i], pm = ROS_PRIMITIVES[opId] || ROS_PRIMITIVES[0], gv = pm.gen;
        var nA = (((rA * gv[0] + 2 * rB * gv[1]) % 65537) + 65537) % 65537;
        var nB = (((rA * gv[1] + rB * gv[0]) % 65537) + 65537) % 65537;
        rA = nA; rB = nB;
        if (opId === 0) { dslItems.push(";"); funcItems.push(";"); }
        else {
          dslItems.push(pm.canon + "(" + pm.sym + ")");
          funcItems.push(pm.kind === "verb" ? pm.canon.toUpperCase() : pm.canon.replace(/_/g, " "));
        }
      }
      var expB = Z.fromNum(rA).mulSmall(257).add(Z.fromNum(rB));
      return {
        phaseVerified: expB.eq(b),
        codes: codes,
        dsl: dslItems.join(" -> ").replace(/-> ; ->/g, " ; "),
        functional: funcItems.join(" ").replace(/\s+;/g, ";")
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
        var rIdx = hdr - 0x44;
        var aR = [-1, 1, -3, 3, -7, 7, -17, 17, -41, 41][rIdx], bR = [1, 1, 2, 2, 5, 5, 12, 12, 29, 29][rIdx];
        var aL = Z.fromNum(3 * p2).shl(p1).add(Z.fromNum(aR)), bL = Z.fromNum(bR);
        if (Naf.tag16(aL, bL) !== tag16) throw new Error("Rosetta L05 Chiral16 mismatch.");
        var nL = Z.normZ2([aL, bL]);
        return { kind: "Rosetta_L05_0x" + hdr.toString(16), tag16: tag16, a: aL, b: bL, norm: nL, summary: "Rosetta L05 10-Rail Pell Frame (q=" + p2 + ", m=" + p1 + ", " + nL.bitLength() + " bits)" };
      }
      if (hdr === 0x38) {
        var k38 = 513 + 2 * p2, Y = Z.fromNum(k38).shl(p1);
        var y2 = Y.sqr(), y3 = y2.mul(Y), y4 = y2.sqr(), y5 = y4.mul(Y), y6 = y4.mul(y2);
        var u3 = y6.add(y4).add(y2).add(Z.Z1), v3 = y5.add(y3).add(Y);
        if (Naf.tag16(u3, v3) !== tag16) throw new Error("0x38 RevTape Ba3 Chiral16 mismatch.");
        var n3 = Z.normZ2([u3, v3]);
        return { kind: "RevTape_Ba3_0x38", tag16: tag16, a: u3, b: v3, norm: n3, summary: "S39 Reverse B(a)^(-3) Solinas Frame (" + k38 + "*2^" + p1 + ", " + n3.bitLength() + " bits)" };
      }
      if (hdr === 0x37) {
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
        var k40 = 513 + 2 * p2, Y40 = Z.fromNum(k40).shl(p1);
        var w2 = Y40.sqr(), w4 = w2.sqr(), w6 = w4.mul(w2), w7 = w6.mul(Y40), w8 = w4.sqr();
        var a40 = w8.add(w6).sub(w4).add(w2).add(Z.Z1), b40 = w7.add(Y40);
        if (Naf.tag16(a40, b40) !== tag16) throw new Error("0x36 Phi40 Chiral16 mismatch.");
        var n40 = Z.normZ2([a40, b40]);
        return { kind: "SilverGolden_Phi40_0x36", tag16: tag16, a: a40, b: b40, norm: n40, summary: "S26 Silver-Golden Phi_40 Frame (" + k40 + "*2^" + p1 + ", " + n40.bitLength() + " bits)" };
      }
      if (hdr >= 0x30 && hdr <= 0x35) {
        var YS;
        if (hdr === 0x30) YS = Z.shl1(p1 - 1).add(Z.fromNum(2 + p2 * 2));
        else if (hdr === 0x32 || hdr === 0x33) {
          YS = Z.shl1(p1).add(Z.fromNum(2 + p2 * 2));
          var sqT = hdr === 0x32 ? 4 : 6;
          for (var it1 = 0; it1 < sqT; it1++) YS = YS.sqr();
        } else {
          var mSol = hdr === 0x31 ? 0 : (hdr === 0x34 ? 4 : 6);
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
        return {
          frameKind: hdr === 0xD8 ? ((flags & 64) ? "0xD8 (Lossless DQF-LZ62 Bilingual)" : "0xD8 (Lossless UTF-8 Bilingual)") : "0xD7 (Compact Kinematic ULEB128)",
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
        if (/#\s*@?\s*\(0,0\)|#\s*0|\\\s*\$\s*\(0,0\)|\.[\s\]]*$/.test(ln)) hasSink = true;
      }
      if (lines.length > 0 && !hasSink) issues.push("Packet lacks explicit datum/sink closure (#@(0,0), # 0, \\ $(0,0), or terminal '.').");
      return { valid: issues.length === 0, lineCount: lines.length, totalLetters: totalLetters, maxHops: maxHops, hasSink: hasSink, issues: issues };
    }

    function decodeZ12Packet(packetText) {
      var raw = String(packetText || "").trim();
      var lint = lintZ12Packet(raw);
      var lines = raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      var carrierBytes = [], expectedLen = -1, carrierTag = -1, isLz62 = false, nonCarrier = [];

      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i];
        if (/^\[\s*\\\s*\(-?\d+\s*,\s*-?\d+\)/.test(ln)) {
          var metaM = /@\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)(?:\s*\+\s*\(\s*(\d+)\s*,\s*0\s*\))?/.exec(ln);
          var mainPart = metaM ? ln.slice(0, metaM.index) : ln;
          if (metaM) {
            expectedLen = parseInt(metaM[1], 10);
            carrierTag = parseInt(metaM[2], 10);
            isLz62 = metaM[3] === "1";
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
        "_(2,-1)": "substrate_field(_)", "#(3,2)": "baseline_cycle(#)", "@(17,12)": "state_anchor(@)",
        "/(4,3)": "adapter_hook(/)", "^(6,4)": "gain_ramp(^)", "~(9,8)": "signal_stream(~)",
        ">(15,8)": "vector_sequence(>)", "!(8,6)": "commit_latch(!)", "|(12,8)": "filter_gate(|)",
        "$(-4,3)": "drain_sink($)", "=": "transduce(=)", "+": "construct(+)",
        "%": "actuate(%)", "?": "validate/query(?)", "-": "compress/negate(-)"
      };
      var opsOut = [];
      for (var nl = 0; nl < nonCarrier.length; nl++) {
        var line = nonCarrier[nl];
        if (/^\[\s*[_?!]\s*\(\d+\s*,\s*\d+\)\s*\*/.test(line)) continue;
        var inner = line.replace(/^\[|\]$/g, "").replace(/[.?]\s*$/, "").trim();
        var steps = inner.split(/\s*(?:->|:)\s*/);
        for (var st = 0; st < steps.length; st++) {
          var tok = steps[st].replace(/\s+/g, "");
          if (symMap[tok]) opsOut.push(symMap[tok]);
        }
      }

      var intents = [];
      if (/\[\s*\?\s*\(/.test(raw) || /\?\s*\]$/.test(raw)) intents.push("Direct Query (?)");
      if (/\[\s*!\s*\(/.test(raw)) intents.push("Directive (!)");
      if (/!=\s*\(0,0\)/.test(raw)) intents.push("Negated Guard (!=)");
      if (/8\x27\s*==\s*\(0,0\)\s*==\s*&,/.test(raw)) intents.push("Collaborative Dyad (8' == &,)");

      return { lint: lint, recoveredText: recoveredText, carrierTag: carrierTag, isLz62: isLz62, intents: intents, decodedDsl: opsOut.join(" -> ") };
    }

    // Bijective SISO Wire Brick: encode(text) -> 0xD8 wire hex, decode(wireHex) -> exact text
    var wireBrick = {
      id: "dqf.wire_ecc",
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
        return !healed.alreadyValid && healed.decoded.exactText === sample;
      }
    };

    DQF.wire = wireBrick;
    if (typeof DQF.registerBrick === "function") {
      DQF.registerBrick(radix5Brick, install_wire_ecc);
      DQF.registerBrick(wireBrick, install_wire_ecc);
    }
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
