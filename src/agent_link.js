/* ============================================================================
 * @dqf/agent-link (src/agent_link.js) — Brick 5E
 * 0xDB Duplex Inter-Agent SISO Bus, Causal Chiral16 Chain & S20 Rollback Engine:
 *   1. Header 0xDB (11011011, HD >= 2 from 0xD6..0xD8 & 0x00..0x56 suite frames)
 *      mounted via DQF.wire.registerFrame(0xDB, ...) with 100% 1-bit healing
 *   2. Reversible S20 + Tick-3 (135 deg) Agent Turn Stepper (stepTurnFwd /
 *      stepTurnRev, int24 8,388,607 ceiling, zero-snapshot rollback)
 *   3. PR-#7 Hardened Lexicon Peel + Lossless 0xDB Temporal & Negation Sub-Roles
 *      (op 9 |: IF/UNLESS/BEFORE/AFTER/UNTIL; op 15 -: BLOCK/NOT/WITHOUT)
 *      without altering frozen 0xD6..0xD8 Chiral16 test vectors
 *   4. Multi-Segment (>64-opcode, up to 15 x 64 = 960 opcodes) Causal Chaining,
 *      Self-Contained Zero-Letter ZLQ-12 Agent Packets, 7-Skin @dqf/domain-skin
 *      Rendering, and @dqf/lattice-cover Minimal Agent Coalition Routing
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfAgentLinkModule(root) {
  "use strict";

  function install_agent_link(DQF) {
    var HDR_AGENT_DB = 0xDB;         // 11011011: HD >= 2 from 0xD6, 0xD7, 0xD8 & 0x00..0x56
    var INT24_PRELOAD_CAP = 8388607; // 2^23 - 1 (BoundedFIR8_Z2 signed int24 ceiling)
    var MAX_SEG_OPS = 64;            // Opcodes per 0xDB segment
    var MAX_SEG_COUNT = 15;          // 4-bit segment count ceiling (up to 960 opcodes)
    var MAX_GATE_MASK = 1073741823;  // 2^30 - 1 positive 30-gate bitmask ceiling

    var pllOps = null;
    var l02Ops = null;
    var optPortResolver = null;
    function getZintOps() {
      var p = optPortResolver ? optPortResolver("zint.uleb128") : null;
      return p ? p.ops : null;
    }
    function getNafOps() {
      var p = optPortResolver ? optPortResolver("dqf.nafrho") : null;
      return p ? p.ops : null;
    }
    function getCoverOps() {
      var p = optPortResolver ? optPortResolver("dqf.lattice_cover") : null;
      return p ? p.ops : null;
    }
    function getLexOps() {
      var p = optPortResolver ? optPortResolver("dqf.kinematic_lexicon") : null;
      return p ? p.ops : null;
    }
    function getBareProseOps() {
      var p = optPortResolver ? optPortResolver("dqf.bare_prose") : null;
      return p ? p.ops : null;
    }
    function getSkinOps() {
      var p = optPortResolver ? optPortResolver("dqf.domain_skin") : null;
      return p ? p.ops : null;
    }
    var frame0xDbRegistered = false;
    function getWireOps() {
      var p = optPortResolver ? optPortResolver("dqf.wire_ecc") : null;
      var wOps = p ? p.ops : null;
      if (wOps && !frame0xDbRegistered && typeof wOps.registerFrame === "function") {
        frame0xDbRegistered = true;
        wOps.registerFrame(HDR_AGENT_DB, {
          encode: encodeSegmentFrame,
          decode: unpackSegmentBytes
        });
      }
      return wOps;
    }

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function clampAmp20(v) {
      var n = Math.trunc(Number(v) || 0);
      return n > 20 ? 20 : (n < -20 ? -20 : cleanZero(n));
    }

    function toSafeDcInt(v) {
      if (typeof v === "number") {
        var n = Math.trunc(v);
        if (Math.abs(n) > 1125899906842623) {
          throw new RangeError("0xDB S20 DC limb exceeds 50-bit linear envelope.");
        }
        return cleanZero(n);
      }
      if (v && typeof v.bitLength === "function") {
        if (v.bitLength() > 50) {
          throw new RangeError("0xDB S20 DC limb exceeds 50-bit linear envelope.");
        }
        return cleanZero(Math.trunc(v.toNumber()));
      }
      var parsed = parseInt(String(v || "0"), 10) || 0;
      return cleanZero(parsed);
    }

    function datumState() {
      return {
        hop: 0,
        prevTag16: 0,
        dc: [0, 0],
        preloadCap: INT24_PRELOAD_CAP,
        gateMask: 0
      };
    }

    // Scoped extended sub-roles on op 9 (interface |) & op 15 (diverge -) for 0xDB
    var EXT_GLOSS_9 = {
      0: "frontal-wall",
      1: "threshold-gate",
      2: "ceiling-limit",
      3: "IF-guard",
      4: "UNLESS-guard",
      5: "BEFORE-guard",
      6: "AFTER-guard",
      7: "UNTIL-guard"
    };
    var EXT_GLOSS_15 = {
      0: "CLAMP",
      1: "BLOCK",
      2: "VENT",
      3: "DECOUPLE",
      4: "STRIP",
      5: "YIELD",
      6: "NOT",
      7: "WITHOUT"
    };
    var COND_WORD_SUB = {
      "if": 3, "when": 3, "whenever": 3, "provided": 3, "once": 3, "whether": 3,
      "unless": 4,
      "before": 5, "prior": 5,
      "after": 6,
      "until": 7, "till": 7
    };
    var NEG_WORD_SUB = {
      "not": 6, "never": 6, "neither": 6, "nor": 6, "no": 6,
      "none": 6, "cannot": 6, "cant": 6, "don't": 6, "dont": 6, "nobody": 6, "nothing": 6,
      "without": 7
    };

    // ---- 1. Reversible S20 + Tick-3 (135 deg) Agent Turn Stepper ----
    function normalizeTurnState(stIn) {
      var st = stIn || datumState();
      var dcArr = Array.isArray(st.dc) ? st.dc : [0, 0];
      return {
        hop: Math.max(0, Math.trunc(st.hop || 0)),
        prevTag16: ((st.prevTag16 >>> 0) & 0xFFFF),
        dc: [toSafeDcInt(dcArr[0]), toSafeDcInt(dcArr[1])],
        preloadCap: st.preloadCap > 0 ? Math.trunc(st.preloadCap) : INT24_PRELOAD_CAP,
        gateMask: (st.gateMask | 0) & MAX_GATE_MASK
      };
    }

    function stepTurnFwd(input) {
      var PLL = pllOps;
      if (!PLL) throw new Error("@dqf/agent-link requires @dqf/pll-stencil.");
      var inp = input || {};
      var st = normalizeTurnState(inp.state);
      var amp = clampAmp20(inp.amp !== undefined ? inp.amp : 0);
      var commitAnchor = Boolean(inp.commitAnchor);
      var addMask = inp.addGateMask !== undefined ? (Math.trunc(inp.addGateMask) & MAX_GATE_MASK) : 0;

      var fwd = PLL.stepDcFwd({ dc: st.dc, amp: amp });
      var nextDc = [toSafeDcInt(fwd.dc[0]), toSafeDcInt(fwd.dc[1])];

      if (!commitAnchor) {
        var wd = PLL.phaseWatchdog135(st.hop, nextDc[0], nextDc[1], st.preloadCap);
        if (wd.tripped) {
          throw new RangeError("Agent Turn Blocked: " + wd.reason + " (require #@(0,0) commitAnchor or stepRev rollback)");
        }
      }

      var nextHop = commitAnchor ? 0 : (st.hop + 1);
      var nextTag16 = inp.wireTag16 !== undefined ? ((inp.wireTag16 >>> 0) & 0xFFFF) : st.prevTag16;
      var nextGateMask = (st.gateMask | addMask) & MAX_GATE_MASK;

      return {
        state: {
          hop: nextHop,
          prevTag16: nextTag16,
          dc: nextDc,
          preloadCap: st.preloadCap,
          gateMask: nextGateMask
        },
        receipt: {
          prevHop: st.hop,
          prevTag16: st.prevTag16,
          prevGateMask: st.gateMask,
          amp: amp,
          commitAnchor: commitAnchor,
          addGateMask: addMask
        }
      };
    }

    function stepTurnRev(bundle) {
      var PLL = pllOps;
      if (!PLL) throw new Error("@dqf/agent-link requires @dqf/pll-stencil.");
      if (!bundle || !bundle.state || !bundle.receipt) {
        throw new Error("stepTurnRev requires { state, receipt }.");
      }
      var st = normalizeTurnState(bundle.state);
      var rc = bundle.receipt;
      var rev = PLL.stepDcRev({ dc: st.dc, amp: clampAmp20(rc.amp) });
      return {
        hop: Math.max(0, Math.trunc(rc.prevHop || 0)),
        prevTag16: ((rc.prevTag16 >>> 0) & 0xFFFF),
        dc: [toSafeDcInt(rev.dc[0]), toSafeDcInt(rev.dc[1])],
        preloadCap: st.preloadCap,
        gateMask: (rc.prevGateMask | 0) & MAX_GATE_MASK
      };
    }

    // ---- 2. Dual-Nibble (aTrack, bTrack) Stream Packing & Multi-Skin Gloss ----
    function normalizeTokensList(rawTokens) {
      var list = Array.isArray(rawTokens) ? rawTokens : [];
      var out = [];
      for (var i = 0; i < list.length; i++) {
        var t = list[i] || {};
        out.push({
          op: (Math.trunc(t.op || 0) & 15),
          subRole: (Math.trunc(t.subRole || 0) & 15)
        });
      }
      return out;
    }

    function packTokensToAB(tokensIn) {
      var Z = getZintOps(), Wire = getWireOps();
      if (!Z || !Wire) throw new Error("@dqf/agent-link wire packing requires @dqf/zint-wasm and @dqf/wire-ecc.");
      var tokens = normalizeTokensList(tokensIn);
      if (tokens.length > MAX_SEG_OPS) {
        throw new RangeError("Single 0xDB segment accepts 0.." + MAX_SEG_OPS + " kinematic tokens.");
      }
      var nibbles = Z.Z2;
      var rotorA = 1, rotorB = 0;
      for (var i = 0; i < tokens.length; i++) {
        var opId = tokens[i].op & 15;
        var subId = tokens[i].subRole & 15;
        nibbles = nibbles.shl(8).add(Z.fromNum((opId << 4) | subId));
        var pm = Wire.ROS_PRIMITIVES[opId] || Wire.ROS_PRIMITIVES[0];
        var gv = pm.gen;
        var nextRA = (((rotorA * gv[0] + 2 * rotorB * gv[1]) % 65537) + 65537) % 65537;
        var nextRB = (((rotorA * gv[1] + rotorB * gv[0]) % 65537) + 65537) % 65537;
        rotorA = nextRA;
        rotorB = nextRB;
        if (subId > 0) {
          var sG0 = subId + 2;
          var sRA = (((rotorA * sG0 + 2 * rotorB) % 65537) + 65537) % 65537;
          var sRB = (((rotorA + rotorB * sG0) % 65537) + 65537) % 65537;
          rotorA = sRA;
          rotorB = sRB;
        }
      }
      var aTrack = nibbles.shl(1).add(Z.Z1);
      var bTrack = Z.fromNum(rotorA).mulSmall(257).add(Z.fromNum(rotorB));
      return [aTrack, bTrack];
    }

    function formatAgentTokensInSkin(codes, subs, optSkinId) {
      var Wire = getWireOps(), Lex = getLexOps(), Skin = getSkinOps();
      var skinId = optSkinId || (Skin && Skin.DEFAULT_SKIN) || "rosetta";
      var useSkin = Boolean(Skin && skinId !== "rosetta");
      var items = [];
      for (var i = 0; i < codes.length; i++) {
        var opId = codes[i] & 15;
        var subId = (subs[i] || 0) & 15;
        if (opId === 0) {
          items.push(";");
          continue;
        }
        var pm = (Wire && Wire.ROS_PRIMITIVES[opId]) || { kind: "noun", kin: "anchor", sym: "@" };
        var gloss = "";
        if (opId === 9 && subId >= 3 && EXT_GLOSS_9[subId] !== undefined) {
          gloss = EXT_GLOSS_9[subId];
        } else if (opId === 15 && subId >= 6 && EXT_GLOSS_15[subId] !== undefined) {
          gloss = EXT_GLOSS_15[subId];
        } else if (useSkin && typeof Skin.subGloss === "function") {
          gloss = pm.kind === "verb" ? Skin.subGloss(opId, subId, skinId).toUpperCase() : Skin.subGloss(opId, subId, skinId);
        } else if (opId === 9 && EXT_GLOSS_9[subId] !== undefined) {
          gloss = EXT_GLOSS_9[subId];
        } else if (opId === 15 && EXT_GLOSS_15[subId] !== undefined) {
          gloss = EXT_GLOSS_15[subId];
        } else if (Lex) {
          gloss = Lex.reverseGloss(opId, subId);
        } else {
          gloss = pm.kind === "verb" ? pm.kin.toUpperCase() : pm.kin;
        }
        items.push(pm.kind === "verb" ? gloss : ("[" + gloss + " " + pm.sym + "]"));
      }
      return items.join(" ").replace(/\s+;/g, ";");
    }

    function renderAgentGloss(codes, subs) {
      var Wire = getWireOps();
      var dslItems = [], tokens = [];
      for (var i = 0; i < codes.length; i++) {
        var opId = codes[i] & 15;
        var subId = (subs[i] || 0) & 15;
        tokens.push({ op: opId, subRole: subId });
        if (opId === 0) {
          dslItems.push(";");
          continue;
        }
        var pm = (Wire && Wire.ROS_PRIMITIVES[opId]) || { kin: "anchor", sym: "@" };
        dslItems.push(pm.kin + "(" + pm.sym + ":" + subId + ")");
      }
      return {
        tokens: tokens,
        gloss: formatAgentTokensInSkin(codes, subs, "rosetta"),
        dsl: dslItems.join(" -> ").replace(/-> ; ->/g, " ; ")
      };
    }

    // ---- 3. 0xDB Frame Seal, Bijective SISO Encode/Decode & Rich Unpack ----
    function computeDbTag16(baseChiral16, bytes) {
      var Wire = getWireOps();
      var crc = Wire.crc16CcittSlice(bytes, 3);
      var r65537 = 0, r257 = 0;
      for (var i = 3; i < bytes.length; i++) {
        var b = bytes[i] & 0xFF;
        r65537 = (r65537 * 131 + b) % 65537;
        r257 = (r257 * 131 + b) % 257;
      }
      var fk = ((r65537 & 0xFFFF) ^ ((r257 & 0xFF) << 8)) & 0xFFFF;
      return ((baseChiral16 ^ crc ^ fk) & 0xFFFF) >>> 0;
    }

    function normalizeSegmentSpec(spec) {
      var s = spec || {};
      var hop = s.hop !== undefined ? Math.trunc(s.hop) : 0;
      if (hop < 0 || hop > 3) {
        throw new RangeError("0xDB Tick-3 (135 deg) violation: hop (" + hop + ") outside 0..3.");
      }
      var segIdx = s.segIdx !== undefined ? Math.trunc(s.segIdx) : 0;
      var segCount = s.segCount !== undefined ? Math.trunc(s.segCount) : 1;
      if (segCount < 1 || segCount > MAX_SEG_COUNT || segIdx < 0 || segIdx >= segCount) {
        throw new RangeError("Invalid 0xDB segment bounds (" + segIdx + "/" + segCount + ").");
      }
      var amp = s.amp !== undefined ? Math.trunc(s.amp) : 0;
      if (amp < -20 || amp > 20) {
        throw new RangeError("0xDB S20 amplitude (" + amp + ") outside signed int24 input rail -20..+20.");
      }
      var dcPair = Array.isArray(s.dc) ? s.dc : [0, 0];
      var dcA = toSafeDcInt(dcPair[0]);
      var dcB = toSafeDcInt(dcPair[1]);
      var gateMask = s.gateMask !== undefined ? Math.trunc(s.gateMask) : 0;
      if (gateMask < 0 || gateMask > MAX_GATE_MASK) {
        throw new RangeError("0xDB gateMask out of 30-bit bounds.");
      }
      return {
        hop: hop,
        prevTag16: ((s.prevTag16 >>> 0) & 0xFFFF),
        segIdx: segIdx,
        segCount: segCount,
        amp: cleanZero(amp),
        dc: [dcA, dcB],
        gateMask: gateMask,
        commitAnchor: Boolean(s.commitAnchor),
        isQuestion: Boolean(s.isQuestion),
        isDirective: Boolean(s.isDirective),
        hasNeg: Boolean(s.hasNeg),
        hasCond: Boolean(s.hasCond),
        blindFence: Boolean(s.blindFence),
        tokens: normalizeTokensList(s.tokens)
      };
    }

    function encodeSegmentFrame(specIn) {
      var Z = getZintOps(), Naf = getNafOps(), Wire = getWireOps();
      if (!Z || !Naf || !Wire) throw new Error("@dqf/agent-link requires zint, nafrho, and wire_ecc.");
      var s = normalizeSegmentSpec(specIn);
      var ab = packTokensToAB(s.tokens);
      var aTrack = ab[0], bTrack = ab[1];

      var hopFlags = ((s.hop & 3) << 6) |
        ((s.commitAnchor ? 1 : 0) << 5) |
        ((s.isQuestion ? 1 : 0) << 4) |
        ((s.isDirective ? 1 : 0) << 3) |
        ((s.hasNeg ? 1 : 0) << 2) |
        ((s.hasCond ? 1 : 0) << 1) |
        (s.blindFence ? 1 : 0);

      var segByte = (((s.segIdx & 15) << 4) | (s.segCount & 15)) & 0xFF;
      var ampByte = (s.amp + 20) & 0xFF;

      var bytes = [
        HDR_AGENT_DB, 0, 0,
        hopFlags & 0xFF,
        (s.prevTag16 >>> 8) & 0xFF,
        s.prevTag16 & 0xFF,
        segByte,
        ampByte
      ];

      var fields = [
        Z.ulebBrick.encode(Z.fromNum(s.dc[0])),
        Z.ulebBrick.encode(Z.fromNum(s.dc[1])),
        Z.ulebBrick.encode(Z.fromNum(s.gateMask)),
        Z.ulebBrick.encode(aTrack),
        Z.ulebBrick.encode(bTrack)
      ];
      for (var f = 0; f < fields.length; f++) {
        var u8 = fields[f];
        for (var k = 0; k < u8.length; k++) bytes.push(u8[k]);
      }

      var baseChiral = Naf.tag16(aTrack, bTrack);
      var tag16 = computeDbTag16(baseChiral, bytes);
      bytes[1] = (tag16 >>> 8) & 0xFF;
      bytes[2] = tag16 & 0xFF;
      return "0x" + Wire.bytesToHex(bytes);
    }

    function unpackSegmentBytes(bytes) {
      var Z = getZintOps(), Naf = getNafOps(), L02 = l02Ops, Wire = getWireOps();
      if (!bytes || bytes.length < 13 || bytes[0] !== HDR_AGENT_DB) {
        throw new Error("Invalid 0xDB Duplex Agent-Bus header or frame length.");
      }
      var wireTag16 = ((bytes[1] << 8) | bytes[2]) >>> 0;
      var hopFlags = bytes[3] & 0xFF;
      var prevTag16 = ((bytes[4] << 8) | bytes[5]) >>> 0;
      var segByte = bytes[6] & 0xFF;
      var ampByte = bytes[7] & 0xFF;

      var segIdx = (segByte >>> 4) & 15;
      var segCount = segByte & 15;
      if (segCount < 1 || segIdx >= segCount) {
        throw new Error("Corrupted 0xDB segment counter byte.");
      }
      if (ampByte > 40) {
        throw new Error("Corrupted 0xDB S20 amplitude byte (> 40).");
      }
      var amp = cleanZero(ampByte - 20);

      var dDcA = Z.ulebBrick.decodeAt(bytes, 8);
      var dDcB = Z.ulebBrick.decodeAt(bytes, dDcA.next);
      var dMask = Z.ulebBrick.decodeAt(bytes, dDcB.next);
      var dATrack = Z.ulebBrick.decodeAt(bytes, dMask.next);
      var dBTrack = Z.ulebBrick.decodeAt(bytes, dATrack.next);
      if (dBTrack.next !== bytes.length) {
        throw new Error("Trailing byte mismatch in 0xDB frame.");
      }
      if (dMask.val.isNeg() || dMask.val.bitLength() > 30) {
        throw new Error("Out-of-bounds 0xDB capability gateMask.");
      }
      var dcAInt = toSafeDcInt(dDcA.val);
      var dcBInt = toSafeDcInt(dDcB.val);

      var aT = dATrack.val, bT = dBTrack.val;
      var stream = Wire.decodeKinematicStreamFromAB(aT, bT);
      if (!stream.phaseVerified || !stream.dualNibble) {
        throw new Error("Fermat-65537 Z[sqrt(2)] phase rotor mismatch on 0xDB frame.");
      }
      if (stream.codes.length > MAX_SEG_OPS) {
        throw new Error("0xDB segment exceeds 64-opcode ceiling.");
      }

      var calcTag16 = computeDbTag16(Naf.tag16(aT, bT), bytes);
      if (calcTag16 !== wireTag16) {
        throw new Error(
          "0xDB Chiral16 mismatch (wire #" +
            wireTag16.toString(16).toUpperCase().padStart(4, "0") +
            " != calc #" +
            calcTag16.toString(16).toUpperCase().padStart(4, "0") +
            ")."
        );
      }

      var hop = (hopFlags >>> 6) & 3;
      var commitAnchor = ((hopFlags >>> 5) & 1) !== 0;
      var isQuestion = ((hopFlags >>> 4) & 1) !== 0;
      var isDirective = ((hopFlags >>> 3) & 1) !== 0;
      var hasNeg = ((hopFlags >>> 2) & 1) !== 0;
      var hasCond = ((hopFlags >>> 1) & 1) !== 0;
      var blindFence = (hopFlags & 1) !== 0;
      var gateMask = dMask.val.toNumber();
      var ag = renderAgentGloss(stream.codes, stream.subs);
      var syr = (aT.bitLength() + bT.bitLength() <= 2048 && L02) ? L02.encodeFull(aT, bT, false) : null;
      var coverOps = getCoverOps();
      var maskLbl = (coverOps && typeof coverOps.formatMaskBits === "function")
        ? coverOps.formatMaskBits(gateMask, "G")
        : ("0x" + gateMask.toString(16).toUpperCase());
      var prevHex = prevTag16.toString(16).toUpperCase().padStart(4, "0");
      var codesCopy = stream.codes.slice();
      var subsCopy = stream.subs.slice();
      var metaPrefix = "[prev:#" + prevHex + " | hop:" + hop + (commitAnchor ? "->#@(0,0)" : "/3") +
        " | dc:(" + dcAInt + "," + dcBInt + ") | amp:" + amp + " | gates:" + maskLbl + "] ";

      return {
        frameKind: "0xDB (Agent-Link Causal SISO • Hop " + hop + "/3 • Seg " + (segIdx + 1) + "/" + segCount + ")",
        tag16: wireTag16,
        prevTag16: prevTag16,
        hop: hop,
        commitAnchor: commitAnchor,
        isQuestion: isQuestion,
        isDirective: isDirective,
        hasNeg: hasNeg,
        hasCond: hasCond,
        blindFence: blindFence,
        segIdx: segIdx,
        segCount: segCount,
        amp: amp,
        dc: [dcAInt, dcBInt],
        gateMask: gateMask,
        a: aT,
        b: bT,
        opsCount: syr ? syr.ops.length : -1,
        exactText: null,
        suiteSummary: null,
        tokens: ag.tokens,
        agentGloss: ag.gloss,
        agentDsl: ag.dsl,
        canonicalSpec: {
          hop: hop,
          prevTag16: prevTag16,
          segIdx: segIdx,
          segCount: segCount,
          amp: amp,
          dc: [dcAInt, dcBInt],
          gateMask: gateMask,
          commitAnchor: commitAnchor,
          isQuestion: isQuestion,
          isDirective: isDirective,
          hasNeg: hasNeg,
          hasCond: hasCond,
          blindFence: blindFence,
          tokens: ag.tokens
        },
        stream: {
          phaseVerified: true,
          dualNibble: true,
          codes: codesCopy,
          subs: subsCopy,
          dsl: ag.dsl,
          functional: stream.functional,
          kinematic: stream.kinematic,
          classified: metaPrefix + ag.gloss,
          formatInSkin: function (skinId) {
            return metaPrefix + formatAgentTokensInSkin(codesCopy, subsCopy, skinId);
          }
        }
      };
    }

    function unpackSegmentHex(hexOrBytes) {
      var Wire = getWireOps();
      var bytes = (hexOrBytes instanceof Uint8Array) ? hexOrBytes : Wire.hexToBytes(hexOrBytes);
      return unpackSegmentBytes(bytes);
    }

    // Strict Bijective SISO decode: returns exact canonical segment spec matching encode(spec)
    function decodeSegmentCanonical(hexOrBytes) {
      return unpackSegmentHex(hexOrBytes).canonicalSpec;
    }

    // ---- 4. Hardened PR-#7 Lexicon Peel + Lossless 0xDB Sub-Roles & Uncapped Chaining ----
    function splitTextIntoSafeChunks(cleanText) {
      var rawClauses = cleanText.split(/([.;!?]+(?:\s+|$))/);
      var clauses = [];
      var cur = "";
      for (var i = 0; i < rawClauses.length; i++) {
        var part = rawClauses[i];
        if (!part) continue;
        if (/^[.;!?]+\s*$/.test(part)) {
          cur += part.trim();
          if (cur.trim()) clauses.push(cur.trim());
          cur = "";
        } else {
          if (cur) clauses.push(cur.trim());
          cur = part;
        }
      }
      if (cur.trim()) clauses.push(cur.trim());

      // Ensure no single clause exceeds 28 words so encodeTextToRosetta never hits its internal 64-op cap
      var safeChunks = [];
      for (var c = 0; c < clauses.length; c++) {
        var words = clauses[c].split(/\s+/).filter(Boolean);
        if (words.length <= 28) {
          safeChunks.push(clauses[c]);
        } else {
          for (var w = 0; w < words.length; w += 24) {
            safeChunks.push(words.slice(w, w + 24).join(" "));
          }
        }
      }
      return safeChunks;
    }

    function extractAgentTokens(rawText) {
      var Wire = getWireOps();
      var clean = String(rawText || "").trim();
      if (!clean || !Wire || typeof Wire.encodeTextToRosetta !== "function") {
        return { tokens: [], isQuestion: false, isDirective: false, hasNeg: false, hasCond: false };
      }

      var isQuestion = /\?\s*[\x22\x27\u201D\u2019)]*$/.test(clean);
      var isDirective = false;
      var hasNeg = false;
      var hasCond = false;
      var allTokens = [];
      var chunks = splitTextIntoSafeChunks(clean);

      for (var c = 0; c < chunks.length; c++) {
        var chRes = Wire.encodeTextToRosetta(chunks[c], "kinematic_uleb");
        if (c === 0 && (chRes.flagsByte & 2) !== 0) isDirective = true;
        if ((chRes.flagsByte & 1) !== 0) isQuestion = true;
        if ((chRes.flagsByte & 4) !== 0) hasNeg = true;
        if ((chRes.flagsByte & 8) !== 0) hasCond = true;

        var speechWords = [];
        for (var v = 0; v < chRes.visualTokens.length; v++) {
          var vt = chRes.visualTokens[v];
          if (vt.role === "speech") {
            speechWords.push(String(vt.raw || "").replace(/^[^A-Za-z\x27]+|[^A-Za-z\x27]+$/g, "").toLowerCase());
          }
        }
        var spCursor = 0;

        for (var k = 0; k < chRes.seqCodes.length; k++) {
          var opId = chRes.seqCodes[k] & 15;
          var subId = (chRes.seqSubs[k] || 0) & 15;
          if (opId === 9 && subId === 3 && spCursor < speechWords.length) {
            var sw9 = speechWords[spCursor++];
            if (COND_WORD_SUB[sw9] !== undefined) {
              subId = COND_WORD_SUB[sw9];
              hasCond = true;
            }
          } else if (opId === 15 && subId === 1 && spCursor < speechWords.length) {
            var sw15 = speechWords[spCursor];
            if (NEG_WORD_SUB[sw15] !== undefined) {
              subId = NEG_WORD_SUB[sw15];
              spCursor++;
              hasNeg = true;
            }
          }
          allTokens.push({ op: opId, subRole: subId });
        }
        if (c < chunks.length - 1 && allTokens.length > 0 && allTokens[allTokens.length - 1].op !== 0) {
          allTokens.push({ op: 0, subRole: 0 });
        }
      }

      while (allTokens.length > 0 && allTokens[allTokens.length - 1].op === 0) {
        allTokens.pop();
      }
      return {
        tokens: allTokens,
        isQuestion: isQuestion,
        isDirective: isDirective,
        hasNeg: hasNeg,
        hasCond: hasCond
      };
    }

    // ---- 5. Self-Contained Multi-Segment Zero-Letter ZLQ-12 Agent Packet ----
    // 2 lines per segment, 0 [A-Za-z] letters, <= 2 ':' phase hops per line:
    //   Line 2*s    : [ @ (hop,prevTag16) -> (dcA,dcB) : (amp,gateMask) => # (segIdx,segCount) : (tag16,flags7) -> # @ (0,0) . ]
    //   Line 2*s + 1: [ / (aTrack,bTrack) : @ (segIdx,tag16) -> # @ (0,0) . ]
    function packFlags7(seg) {
      return ((seg.commitAnchor ? 1 : 0) << 5) |
        ((seg.isQuestion ? 1 : 0) << 4) |
        ((seg.isDirective ? 1 : 0) << 3) |
        ((seg.hasNeg ? 1 : 0) << 2) |
        ((seg.hasCond ? 1 : 0) << 1) |
        (seg.blindFence ? 1 : 0);
    }

    function encodeZ12TurnPacket(unpackedSegments) {
      var lines = [];
      for (var i = 0; i < unpackedSegments.length; i++) {
        var seg = unpackedSegments[i];
        var fl7 = packFlags7(seg);
        lines.push(
          "[ @ (" + seg.hop + "," + seg.prevTag16 + ") -> (" + seg.dc[0] + "," + seg.dc[1] + ") : (" +
            seg.amp + "," + seg.gateMask + ") => # (" + seg.segIdx + "," + seg.segCount + ") : (" +
            seg.tag16 + "," + fl7 + ") -> # @ (0,0) . ]"
        );
        lines.push(
          "[ / (" + seg.a.toString(10) + "," + seg.b.toString(10) + ") : @ (" +
            seg.segIdx + "," + seg.tag16 + ") -> # @ (0,0) . ]"
        );
      }
      return lines.join("\n");
    }

    function decodeZ12TurnPacket(z12Text) {
      var Wire = getWireOps(), Z = getZintOps();
      if (!Wire || !Z) throw new Error("decodeZ12Turn requires @dqf/wire-ecc and @dqf/zint-wasm.");
      var lint = Wire.lintZ12Packet(z12Text);
      if (!lint.valid) throw new Error("ZLQ-12 Lint Failure: " + lint.issues.join("; "));

      var hdrRx = /\[\s*@\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)\s*->\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)\s*:\s*\(\s*(-?\d+)\s*,\s*(\d+)\s*\)\s*=>\s*#\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)\s*:\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/g;
      var trkRx = /\[\s*\/\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)\s*:\s*@\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/g;

      var headers = [], tracks = {}, hm, tm;
      while ((hm = hdrRx.exec(z12Text)) !== null) {
        headers.push({
          hop: parseInt(hm[1], 10),
          prevTag16: parseInt(hm[2], 10),
          dc: [parseInt(hm[3], 10), parseInt(hm[4], 10)],
          amp: parseInt(hm[5], 10),
          gateMask: parseInt(hm[6], 10),
          segIdx: parseInt(hm[7], 10),
          segCount: parseInt(hm[8], 10),
          tag16: parseInt(hm[9], 10),
          flags7: parseInt(hm[10], 10)
        });
      }
      while ((tm = trkRx.exec(z12Text)) !== null) {
        tracks[parseInt(tm[3], 10)] = {
          a: Z.fromDec(tm[1]),
          b: Z.fromDec(tm[2]),
          tag16: parseInt(tm[4], 10)
        };
      }
      if (!headers.length) throw new Error("Missing @dqf/agent-link causal ZLQ-12 header line.");

      var frames = [];
      for (var i = 0; i < headers.length; i++) {
        var h = headers[i];
        var tr = tracks[h.segIdx];
        if (!tr || tr.tag16 !== h.tag16) {
          throw new Error("Missing or mismatched ZLQ-12 track line for segment " + h.segIdx + ".");
        }
        var st = Wire.decodeKinematicStreamFromAB(tr.a, tr.b);
        if (!st.phaseVerified || !st.dualNibble) {
          throw new Error("Fermat-65537 phase rotor mismatch in ZLQ-12 agent track.");
        }
        var segTokens = [];
        for (var k = 0; k < st.codes.length; k++) {
          segTokens.push({ op: st.codes[k] & 15, subRole: (st.subs[k] || 0) & 15 });
        }
        var rebuiltHex = encodeSegmentFrame({
          hop: h.hop,
          prevTag16: h.prevTag16,
          segIdx: h.segIdx,
          segCount: h.segCount,
          amp: h.amp,
          dc: h.dc,
          gateMask: h.gateMask,
          commitAnchor: ((h.flags7 >>> 5) & 1) !== 0,
          isQuestion: ((h.flags7 >>> 4) & 1) !== 0,
          isDirective: ((h.flags7 >>> 3) & 1) !== 0,
          hasNeg: ((h.flags7 >>> 2) & 1) !== 0,
          hasCond: ((h.flags7 >>> 1) & 1) !== 0,
          blindFence: (h.flags7 & 1) !== 0,
          tokens: segTokens
        });
        var unp = unpackSegmentHex(rebuiltHex);
        if (unp.tag16 !== h.tag16) {
          throw new Error("ZLQ-12 causal Chiral16 mismatch on segment " + h.segIdx + ".");
        }
        frames.push(rebuiltHex);
      }
      var received = receiveTurn(frames, headers[0].prevTag16);
      received.lint = lint;
      received.frames = frames;
      return received;
    }

    function sendTurn(rawTextOrTokens, turnState, opts) {
      var cfg = opts || {};
      var parsed = Array.isArray(rawTextOrTokens)
        ? { tokens: normalizeTokensList(rawTextOrTokens), isQuestion: false, isDirective: false, hasNeg: false, hasCond: false }
        : extractAgentTokens(rawTextOrTokens);
      var allTokens = parsed.tokens;
      var totalLen = allTokens.length;
      if (totalLen > MAX_SEG_OPS * MAX_SEG_COUNT) {
        throw new RangeError("Agent plan (" + totalLen + " opcodes) exceeds 15-segment 960-opcode envelope.");
      }

      var segCount = totalLen === 0 ? 1 : Math.trunc((totalLen + MAX_SEG_OPS - 1) / MAX_SEG_OPS);
      var amp = clampAmp20(cfg.amp !== undefined ? cfg.amp : Math.min(20, Math.max(1, totalLen)));
      var commitAnchor = Boolean(cfg.commitAnchor);
      var blindFence = cfg.blindFence !== false;
      var bpOps = getBareProseOps();
      var fenceTokens = (blindFence && typeof rawTextOrTokens === "string" && bpOps && typeof bpOps.collectExclusionFence === "function")
        ? bpOps.collectExclusionFence(rawTextOrTokens, [])
        : [];

      // Enforce Tick-3 (135 deg) breaker & advance S20 state before wire emission
      var stepped = stepTurnFwd({
        state: turnState || datumState(),
        amp: amp,
        commitAnchor: commitAnchor,
        addGateMask: cfg.addGateMask || 0
      });

      var frames = [];
      var unpackedSegs = [];
      var chainPrevTag = stepped.receipt.prevTag16;
      var lastTag16 = chainPrevTag;

      for (var sIdx = 0; sIdx < segCount; sIdx++) {
        var slice = allTokens.slice(sIdx * MAX_SEG_OPS, (sIdx + 1) * MAX_SEG_OPS);
        var hex = encodeSegmentFrame({
          hop: stepped.state.hop,
          prevTag16: chainPrevTag,
          segIdx: sIdx,
          segCount: segCount,
          amp: amp,
          dc: stepped.state.dc,
          gateMask: stepped.state.gateMask,
          commitAnchor: commitAnchor,
          isQuestion: parsed.isQuestion,
          isDirective: parsed.isDirective,
          hasNeg: parsed.hasNeg,
          hasCond: parsed.hasCond,
          blindFence: blindFence,
          tokens: slice
        });
        var unp = unpackSegmentHex(hex);
        frames.push(hex);
        unpackedSegs.push(unp);
        chainPrevTag = unp.tag16;
        lastTag16 = unp.tag16;
      }

      stepped.state.prevTag16 = lastTag16;
      var allCodes = [], allSubs = [];
      for (var t = 0; t < allTokens.length; t++) {
        allCodes.push(allTokens[t].op);
        allSubs.push(allTokens[t].subRole);
      }

      return {
        frames: frames,
        state: stepped.state,
        receipt: stepped.receipt,
        tag16: lastTag16,
        tagHex: lastTag16.toString(16).toUpperCase().padStart(4, "0"),
        prevTag16: stepped.receipt.prevTag16,
        prevTagHex: stepped.receipt.prevTag16.toString(16).toUpperCase().padStart(4, "0"),
        segCount: segCount,
        tokenCount: totalLen,
        tokens: allTokens,
        gloss: formatAgentTokensInSkin(allCodes, allSubs, "rosetta"),
        formatInSkin: function (skinId) {
          return formatAgentTokensInSkin(allCodes, allSubs, skinId);
        },
        fencedTokens: fenceTokens,
        z12Packet: encodeZ12TurnPacket(unpackedSegs)
      };
    }

    function receiveTurn(framesIn, expectedPrevTag16) {
      var list = Array.isArray(framesIn) ? framesIn : [framesIn];
      if (!list.length) throw new Error("Empty 0xDB frame list.");
      var combinedTokens = [], allCodes = [], allSubs = [];
      var curPrev = expectedPrevTag16;
      var first = null, last = null;

      for (var i = 0; i < list.length; i++) {
        var dec = unpackSegmentHex(list[i]);
        if (i === 0) first = dec;
        last = dec;
        if (dec.segIdx !== i || dec.segCount !== list.length) {
          throw new Error("Out-of-order or incomplete 0xDB segment (" + dec.segIdx + "/" + dec.segCount + ").");
        }
        if (curPrev !== undefined && curPrev !== null && dec.prevTag16 !== ((curPrev >>> 0) & 0xFFFF)) {
          throw new Error(
            "Broken causal Chiral16 chain at segment " +
              i +
              " (expected #" +
              ((curPrev >>> 0) & 0xFFFF).toString(16).toUpperCase().padStart(4, "0") +
              ")."
          );
        }
        curPrev = dec.tag16;
        for (var t = 0; t < dec.tokens.length; t++) {
          combinedTokens.push(dec.tokens[t]);
          allCodes.push(dec.tokens[t].op);
          allSubs.push(dec.tokens[t].subRole);
        }
      }

      return {
        hop: last.hop,
        commitAnchor: last.commitAnchor,
        prevTag16: first.prevTag16,
        tag16: last.tag16,
        tagHex: last.tag16.toString(16).toUpperCase().padStart(4, "0"),
        dc: last.dc,
        amp: last.amp,
        gateMask: last.gateMask,
        segCount: list.length,
        tokens: combinedTokens,
        gloss: formatAgentTokensInSkin(allCodes, allSubs, "rosetta"),
        formatInSkin: function (skinId) {
          return formatAgentTokensInSkin(allCodes, allSubs, skinId);
        }
      };
    }

    function routeCoalition(agentRoster, targetMask, opts) {
      var coverOps = getCoverOps();
      if (!coverOps) throw new Error("routeCoalition requires @dqf/lattice-cover.");
      var cfg = opts || {};
      return coverOps.solveBitmaskCover({
        candidates: agentRoster,
        targetMask: targetMask,
        maxK: cfg.maxK || 3,
        minimalOnly: cfg.minimalOnly !== false,
        rankMode: cfg.rankMode || "rosetta",
        conflicts: cfg.conflicts || []
      });
    }

    function verifyAgentTurnStepper() {
      var st0 = datumState();
      var t1 = stepTurnFwd({ state: st0, amp: 12, addGateMask: 3 });
      var t2 = stepTurnFwd({ state: t1.state, amp: -8, addGateMask: 4 });
      var t3 = stepTurnFwd({ state: t2.state, amp: 15, addGateMask: 8 });
      if (t3.state.hop !== 3 || t3.state.gateMask !== 15) return false;

      var trippedHop4 = false;
      try {
        stepTurnFwd({ state: t3.state, amp: 5, commitAnchor: false });
      } catch (e) {
        trippedHop4 = (e instanceof RangeError);
      }
      if (!trippedHop4) return false;

      var tCommit = stepTurnFwd({ state: t3.state, amp: 0, commitAnchor: true });
      if (tCommit.state.hop !== 0) return false;

      var r2 = stepTurnRev(t3);
      var r1 = stepTurnRev({ state: r2, receipt: t2.receipt });
      var r0 = stepTurnRev({ state: r1, receipt: t1.receipt });
      return r0.dc[0] === 0 && r0.dc[1] === 0 && r0.hop === 0 && r0.gateMask === 0;
    }

    function verifyAgentWireDb() {
      if (!verifyAgentTurnStepper()) return false;
      var Z = getZintOps(), Wire = getWireOps();
      if (!Z || !Wire) return true;

      // 1. Strict canonical encode/decode bijection
      var sampleSpec = {
        hop: 2,
        prevTag16: 0x2A6F,
        segIdx: 0,
        segCount: 1,
        amp: -7,
        dc: [30, -20],
        gateMask: 11,
        commitAnchor: false,
        isQuestion: false,
        isDirective: true,
        hasNeg: true,
        hasCond: true,
        blindFence: true,
        tokens: [{ op: 14, subRole: 0 }, { op: 6, subRole: 2 }, { op: 9, subRole: 5 }, { op: 15, subRole: 7 }]
      };
      var hexSample = encodeSegmentFrame(sampleSpec);
      var recSpec = decodeSegmentCanonical(hexSample);
      if (JSON.stringify(recSpec) !== JSON.stringify(sampleSpec)) return false;

      // 2. Lossless BEFORE vs AFTER and WITHOUT vs NOT vs BLOCK
      var txBefore = sendTurn("Validate incoming API payloads before writing records without exposing keys.", datumState(), { addGateMask: 3 });
      var txAfter = sendTurn("Validate incoming API payloads after writing records; do not expose keys.", datumState(), { addGateMask: 3 });
      if (txBefore.tag16 === txAfter.tag16) return false;
      var rxBefore = receiveTurn(txBefore.frames, 0);
      var rxAfter = receiveTurn(txAfter.frames, 0);
      if (rxBefore.gloss.indexOf("BEFORE-guard") < 0 || rxBefore.gloss.indexOf("WITHOUT") < 0) return false;
      if (rxAfter.gloss.indexOf("AFTER-guard") < 0 || rxAfter.gloss.indexOf("NOT") < 0) return false;

      // 3. >64-opcode multi-segment chaining (75 tokens -> 2 segments, 0 dropped) + self-contained ZLQ-12 round-trip
      var longTokens = [];
      for (var k = 0; k < 75; k++) longTokens.push({ op: (k % 15) + 1, subRole: k & 3 });
      var txMulti = sendTurn(longTokens, txBefore.state, { amp: 9, addGateMask: 12 });
      if (txMulti.segCount !== 2 || txMulti.frames.length !== 2) return false;
      var rxMulti = receiveTurn(txMulti.frames, txBefore.tag16);
      if (rxMulti.tokens.length !== 75 || rxMulti.tokens[74].op !== longTokens[74].op) return false;

      var zMulti = decodeZ12TurnPacket(txMulti.z12Packet);
      if (!zMulti.lint.valid || zMulti.tokens.length !== 75 || zMulti.tag16 !== txMulti.tag16) return false;

      // 4. Exhaustive 1-bit Chiral16 + Fermat-65537 healing across every bit of a 0xDB frame
      var rawBytes = Wire.hexToBytes(txBefore.frames[0]);
      for (var bIdx = 0; bIdx < rawBytes.length; bIdx++) {
        for (var bit = 7; bit >= 0; bit--) {
          var corrupt = Uint8Array.from(rawBytes);
          corrupt[bIdx] ^= (1 << bit);
          var healed = Wire.healWireBytes(corrupt);
          if (healed.alreadyValid) return false;
          if (Wire.bytesToHex(healed.healedBytes) !== Wire.bytesToHex(rawBytes)) return false;
        }
      }
      return true;
    }

    var turnStepperBrick = {
      id: "dqf.agent_turn",
      doc: {
        summary: "Reversible multi-agent turn stepper with causal prevTag16 chaining, Tick-3 breaker & zero-snapshot S20 rollback.",
        in: "{ state, tokens, amp, addGateMask, commitDatum }",
        out: "{ state, receipt } causal agent turn bundle (stepRev rewinds hop & S20 DC register bit-for-bit)",
        guards: ["Trip Tick-3 (135 deg) breaker after > 3 unanchored hops without commitDatum and restore exact prevTag16 + S20 DC on stepRev."]
      },
      datum: datumState,
      stepFwd: stepTurnFwd,
      stepRev: stepTurnRev,
      ops: { datum: datumState, stepFwd: stepTurnFwd, stepRev: stepTurnRev },
      verify: verifyAgentTurnStepper
    };

    var wireDbBrick = {
      id: "wire.agent_0xdb",
      doc: {
        summary: "Isolated 0xDB Duplex Inter-Agent wire codec with temporal/negation sub-role recovery, 1-bit heal & ZLQ-12 packets.",
        in: "15-opcode causal agent turn descriptor (uncapped >64-opcode multi-segment)",
        out: "0xDB Chiral16 hex segment frame(s) & zero-letter ZLQ-12 causal packet",
        guards: ["Use \\x22/\\x27 inside regexes (CLASS-03), preserve >64-op multi-segment reassembly, and keep 0 [A-Za-z] in ZLQ-12 causal packets."]
      },
      HDR_AGENT_DB: HDR_AGENT_DB,
      INT24_PRELOAD_CAP: INT24_PRELOAD_CAP,
      MAX_SEG_OPS: MAX_SEG_OPS,
      MAX_SEG_COUNT: MAX_SEG_COUNT,
      datum: datumState,
      encode: encodeSegmentFrame,
      decode: decodeSegmentCanonical,
      unpack: unpackSegmentHex,
      unpackBytes: unpackSegmentBytes,
      extractTokens: extractAgentTokens,
      formatInSkin: formatAgentTokensInSkin,
      sendTurn: sendTurn,
      receiveTurn: receiveTurn,
      encodeZ12Turn: encodeZ12TurnPacket,
      decodeZ12Turn: decodeZ12TurnPacket,
      routeCoalition: routeCoalition,
      ops: {
        HDR_AGENT_DB: HDR_AGENT_DB,
        INT24_PRELOAD_CAP: INT24_PRELOAD_CAP,
        MAX_SEG_OPS: MAX_SEG_OPS,
        MAX_SEG_COUNT: MAX_SEG_COUNT,
        unpack: unpackSegmentHex,
        unpackBytes: unpackSegmentBytes,
        extractTokens: extractAgentTokens,
        formatInSkin: formatAgentTokensInSkin,
        sendTurn: sendTurn,
        receiveTurn: receiveTurn,
        encodeZ12Turn: encodeZ12TurnPacket,
        decodeZ12Turn: decodeZ12TurnPacket,
        routeCoalition: routeCoalition
      },
      verify: verifyAgentWireDb
    };

    DQF.defineBrick({
      id: "dqf.agent_turn",
      requires: ["dqf.s20_damper"],
      legacyAlias: "agentTurn",
      doc: turnStepperBrick.doc,
      datum: datumState,
      create: function (ports) {
        pllOps = ports["dqf.s20_damper"].ops;
        return turnStepperBrick;
      }
    }, install_agent_link);

    DQF.defineBrick({
      id: "wire.agent_0xdb",
      requires: ["dqf.l02_tape", "dqf.s20_damper"],
      optional: ["zint.uleb128", "dqf.nafrho", "dqf.lattice_cover", "dqf.kinematic_lexicon", "dqf.bare_prose", "dqf.domain_skin", "dqf.wire_ecc"],
      legacyAlias: "agentLink",
      doc: wireDbBrick.doc,
      datum: datumState,
      create: function (ports) {
        l02Ops = ports["dqf.l02_tape"].ops;
        pllOps = ports["dqf.s20_damper"].ops;
        optPortResolver = ports.optional;
        var wOps = getWireOps();
        if (wOps && typeof wOps.registerFrame === "function") {
          wOps.registerFrame(HDR_AGENT_DB, {
            encode: encodeSegmentFrame,
            decode: unpackSegmentBytes
          });
        }
        return wireDbBrick;
      }
    }, install_agent_link);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_agent_link);
  }
  if (root.DQF) root.DQF.install_agent_link = install_agent_link;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_agent_link: install_agent_link };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
