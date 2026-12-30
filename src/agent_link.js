/* @dqf-generated-from src/dqf/agent_link.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/agent_link.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/agent_link.cart.dqf
 * Bricks (2): dqf.agent_turn, wire.agent_0xdb
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_agent_link(DQF) {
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
        id: "dqf.agent_turn",
        kind: "stepper",
        requires: ["dqf.s20_damper"],
        legacyAlias: "agentTurn",
        pins: { in: "agent_turn_in", out: "agent_turn_bundle" },
        doc: {
          summary: "Reversible multi-agent turn stepper with causal prevTag16 chaining, Tick-3 breaker & zero-snapshot S20 rollback.",
          in: "{ state, tokens, amp, addGateMask, commitDatum }",
          out: "{ state, receipt } causal agent turn bundle (stepRev rewinds hop & S20 DC register bit-for-bit)",
          rosettaRef: ["KERNEL", "S20", "S38"],
          guards: ["Trip Tick-3 (135 deg) breaker after > 3 unanchored hops without commitDatum and restore exact prevTag16 + S20 DC on stepRev."]
        },
        datum: function () { return {"hop": 0, "prevTag16": 0, "dc": [0, 0], "preloadCap": 8388607, "gateMask": 0}; },
        create: function (ports) {
          var pllPort = ports["dqf.s20_damper"];
          var INT24_PRELOAD_CAP_T = 8388607;
          var MAX_GATE_MASK_T = 1073741823;
          var MAX_DC50_T = 1125899906842623;
          function datumTurn(frameIn) {
            /* @dqf:L41 [= MESH] */
            return { "hop": 0, "prevTag16": 0, "dc": [0, 0], "preloadCap": INT24_PRELOAD_CAP_T, "gateMask": 0 };
          }
          function clampAmp20Turn(v) {
            /* @dqf:L53 [= MESH] */
            var n = assertSafeNonNegZeroInt(v, "agent_turn.amp");
            if (((n < (-20)) || (n > 20))) {
              throw new RangeError((("dqf.agent_turn: amp=" + n) + " outside [-20..20]"));
            }
            return cleanZero(n);
          }
          function toSafeDcIntTurn(v) {
            /* @dqf:L63 [= MESH] */
            if (((typeof (v)) === "number")) {
              var n = assertSafeNonNegZeroInt(v, "agent_turn.dc");
              if ((Math.abs(n) > MAX_DC50_T)) {
                throw new RangeError("0xDB S20 DC limb exceeds 50-bit linear envelope.");
              }
              return cleanZero(n);
            }
            if ((v && ((typeof (v.bitLength)) === "function"))) {
              if ((v.bitLength() > 50)) {
                throw new RangeError("0xDB S20 DC limb exceeds 50-bit linear envelope.");
              }
              return cleanZero(cleanZero(Math.trunc(v.toNumber())));
            }
            var parsed = parseInt(String((v || "0")), 10);
            return (Number.isNaN(parsed) ? 0 : cleanZero(parsed));
          }
          function normalizeTurnState(stIn) {
            /* @dqf:L83 [= MESH] */
            var st = (stIn || datumTurn());
            if ((((typeof (st)) !== "object") || Array.isArray(st))) {
              throw new TypeError("dqf.agent_turn: state must be an object");
            }
            var dcArr = (Array.isArray(st.dc) ? st.dc : [0, 0]);
            var hopVal = ((st.hop !== undefined) ? assertSafeNonNegZeroInt(st.hop, "agent_turn.hop") : 0);
            if ((hopVal < 0)) {
              throw new RangeError("dqf.agent_turn: hop cannot be negative");
            }
            var pTag = ((st.prevTag16 !== undefined) ? assertSafeNonNegZeroInt(st.prevTag16, "agent_turn.prevTag16") : 0);
            if (((pTag < 0) || (pTag > 65535))) {
              throw new RangeError("dqf.agent_turn: prevTag16 outside [0..65535]");
            }
            var capVal = ((st.preloadCap !== undefined) ? assertSafeNonNegZeroInt(st.preloadCap, "agent_turn.preloadCap") : INT24_PRELOAD_CAP_T);
            if ((capVal <= 0)) {
              capVal = INT24_PRELOAD_CAP_T;
            }
            var gmVal = ((st.gateMask !== undefined) ? assertSafeNonNegZeroInt(st.gateMask, "agent_turn.gateMask") : 0);
            if (((gmVal < 0) || (gmVal > MAX_GATE_MASK_T))) {
              throw new RangeError("dqf.agent_turn: gateMask outside 30-bit bounds");
            }
            return { "hop": hopVal, "prevTag16": (pTag & 65535), "dc": [toSafeDcIntTurn(dcArr[0]), toSafeDcIntTurn(dcArr[1])], "preloadCap": capVal, "gateMask": (gmVal & MAX_GATE_MASK_T) };
          }
          function stepTurnFwd(input) {
            /* @dqf:L116 [? DAMPER] */
            if (((((input === undefined) || (input === null)) || ((typeof (input)) !== "object")) || Array.isArray(input))) {
              throw new TypeError("dqf.agent_turn.stepFwd requires an input object");
            }
            var pllOps = pllPort.ops;
            var st = normalizeTurnState(input.state);
            var amp = ((input.amp !== undefined) ? clampAmp20Turn(input.amp) : 0);
            var commitAnchor = Boolean((input.commitAnchor || input.commitDatum));
            var addMask = 0;
            if ((input.addGateMask !== undefined)) {
              var rawMask = assertSafeNonNegZeroInt(input.addGateMask, "agent_turn.addGateMask");
              if (((rawMask < 0) || (rawMask > MAX_GATE_MASK_T))) {
                throw new RangeError("dqf.agent_turn: addGateMask outside 30-bit bounds");
              }
              addMask = (rawMask & MAX_GATE_MASK_T);
            }
            var fwd = pllOps.stepDcFwd({ "dc": st.dc, "amp": amp });
            var nextDc = [toSafeDcIntTurn(fwd.dc[0]), toSafeDcIntTurn(fwd.dc[1])];
            if ((!commitAnchor)) {
              var wd = pllOps.phaseWatchdog135(st.hop, nextDc[0], nextDc[1], st.preloadCap);
              if (wd.tripped) {
                throw new RangeError((("Agent Turn Blocked: " + wd.reason) + " (require #@(0,0) commitAnchor or stepRev rollback)"));
              }
            }
            var nextHop = (commitAnchor ? 0 : (st.hop + 1));
            var nextTag16 = st.prevTag16;
            if ((input.wireTag16 !== undefined)) {
              var wTag = assertSafeNonNegZeroInt(input.wireTag16, "agent_turn.wireTag16");
              if (((wTag < 0) || (wTag > 65535))) {
                throw new RangeError("dqf.agent_turn: wireTag16 outside [0..65535]");
              }
              nextTag16 = (wTag & 65535);
            }
            var nextGateMask = ((st.gateMask | addMask) & MAX_GATE_MASK_T);
            return { "state": { "hop": nextHop, "prevTag16": nextTag16, "dc": nextDc, "preloadCap": st.preloadCap, "gateMask": nextGateMask }, "receipt": { "dHop": (nextHop - st.hop), "dTag16": (nextTag16 - st.prevTag16), "addedBits": (nextGateMask ^ st.gateMask), "amp": amp } };
          }
          function stepTurnRev(bundle) {
            /* @dqf:L173 [? DAMPER] */
            if (((((!bundle) || ((typeof (bundle)) !== "object")) || (!bundle.state)) || (!bundle.receipt))) {
              throw new TypeError("stepTurnRev requires { state, receipt }.");
            }
            var pllOps = pllPort.ops;
            var st = normalizeTurnState(bundle.state);
            var rc = bundle.receipt;
            var amp = clampAmp20Turn(((rc.amp !== undefined) ? rc.amp : 0));
            var rev = pllOps.stepDcRev({ "dc": st.dc, "amp": amp });
            var prevHop = ((rc.dHop !== undefined) ? (st.hop - assertSafeNonNegZeroInt(rc.dHop, "receipt.dHop")) : assertSafeNonNegZeroInt((rc.prevHop || 0), "receipt.prevHop"));
            var prevTag = ((rc.dTag16 !== undefined) ? ((st.prevTag16 - assertSafeNonNegZeroInt(rc.dTag16, "receipt.dTag16")) & 65535) : (assertSafeNonNegZeroInt((rc.prevTag16 || 0), "receipt.prevTag16") & 65535));
            var prevMask = ((rc.addedBits !== undefined) ? ((st.gateMask ^ assertSafeNonNegZeroInt(rc.addedBits, "receipt.addedBits")) & MAX_GATE_MASK_T) : (assertSafeNonNegZeroInt((rc.prevGateMask || 0), "receipt.prevGateMask") & MAX_GATE_MASK_T));
            return { "hop": Math.max(0, prevHop), "prevTag16": prevTag, "dc": [toSafeDcIntTurn(rev.dc[0]), toSafeDcIntTurn(rev.dc[1])], "preloadCap": st.preloadCap, "gateMask": prevMask };
          }
          function verifyCompiledBrick() {
            var st0 = datumTurn();
            var t1 = stepTurnFwd({ "state": st0, "amp": 12, "addGateMask": 3 });
            var t2 = stepTurnFwd({ "state": t1.state, "amp": (-8), "addGateMask": 4 });
            var t3 = stepTurnFwd({ "state": t2.state, "amp": 15, "addGateMask": 8 });
            if (!(((t3.state.hop === 3) && (t3.state.gateMask === 15)))) return false;
            var trippedHop4 = false;
            try {
              stepTurnFwd({ "state": t3.state, "amp": 5, "commitAnchor": false });
            } catch (e1) {
              trippedHop4 = (e1 instanceof RangeError);
            }
            if (!(trippedHop4)) return false;
            var tCommit = stepTurnFwd({ "state": t3.state, "amp": 0, "commitAnchor": true });
            if (!((tCommit.state.hop === 0))) return false;
            var r2 = stepTurnRev(t3);
            var r1 = stepTurnRev({ "state": r2, "receipt": t2.receipt });
            var r0 = stepTurnRev({ "state": r1, "receipt": t1.receipt });
            if (!(((((r0.dc[0] === 0) && (r0.dc[1] === 0)) && (r0.hop === 0)) && (r0.gateMask === 0)))) return false;
            var badAmp = false;
            try {
              stepTurnFwd({ "state": st0, "amp": 25 });
            } catch (e2) {
              badAmp = (e2 instanceof RangeError);
            }
            if (!(badAmp)) return false;
            return true;
          }
          var _opsObj = {
            datum: datumTurn,
            stepFwd: stepTurnFwd,
            stepRev: stepTurnRev
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepTurnFwd,
            stepRev: stepTurnRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_agent_link);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "wire.agent_0xdb",
        kind: "codec",
        requires: ["dqf.agent_turn", "dqf.l02_tape", "dqf.s20_damper"],
        optional: ["zint.uleb128", "dqf.nafrho", "dqf.lattice_cover", "dqf.kinematic_lexicon", "dqf.bare_prose", "dqf.domain_skin", "dqf.wire_ecc"],
        legacyAlias: "agentLink",
        pins: { in: "agent_0xdb_spec", out: "utf8_wire" },
        doc: {
          summary: "Isolated 0xDB Duplex Inter-Agent wire codec with temporal/negation sub-role recovery, 1-bit heal & ZLQ-12 packets.",
          in: "15-opcode causal agent turn descriptor (uncapped >64-opcode multi-segment)",
          out: "0xDB Chiral16 hex segment frame(s) & zero-letter ZLQ-12 causal packet",
          rosettaRef: ["KERNEL", "S20", "S23"],
          guards: ["Preserve >64-op multi-segment reassembly, 100% 1-bit Chiral16 healing, and 0 [A-Za-z] letters in ZLQ-12 causal packets."]
        },
        datum: function () { return {"hop": 0, "prevTag16": 0, "segIdx": 0, "segCount": 1, "amp": 0, "dc": [0, 0], "gateMask": 0, "commitAnchor": false, "isQuestion": false, "isDirective": false, "hasNeg": false, "hasCond": false, "blindFence": true, "tokens": []}; },
        create: function (ports) {
          var turnPort = ports["dqf.agent_turn"];
          var l02Port = ports["dqf.l02_tape"];
          var pllPort = ports["dqf.s20_damper"];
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
          var _optRef_nafPort = null;
          function _getOpt_nafPort() {
            if (_optRef_nafPort !== null) return _optRef_nafPort;
            _optRef_nafPort = ports.optional("dqf.nafrho");
            return _optRef_nafPort;
          }
          var nafPort = {
            get: _getOpt_nafPort,
            get ops() { var p = _getOpt_nafPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_nafPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_nafPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_nafPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_nafPort(); return p ? p.stepRev : null; }
          };
          var _optRef_coverPort = null;
          function _getOpt_coverPort() {
            if (_optRef_coverPort !== null) return _optRef_coverPort;
            _optRef_coverPort = ports.optional("dqf.lattice_cover");
            return _optRef_coverPort;
          }
          var coverPort = {
            get: _getOpt_coverPort,
            get ops() { var p = _getOpt_coverPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_coverPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_coverPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_coverPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_coverPort(); return p ? p.stepRev : null; }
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
          var _optRef_bpPort = null;
          function _getOpt_bpPort() {
            if (_optRef_bpPort !== null) return _optRef_bpPort;
            _optRef_bpPort = ports.optional("dqf.bare_prose");
            return _optRef_bpPort;
          }
          var bpPort = {
            get: _getOpt_bpPort,
            get ops() { var p = _getOpt_bpPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_bpPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_bpPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_bpPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_bpPort(); return p ? p.stepRev : null; }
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
          var _optRef_wirePort = null;
          function _getOpt_wirePort() {
            if (_optRef_wirePort !== null) return _optRef_wirePort;
            _optRef_wirePort = ports.optional("dqf.wire_ecc");
            return _optRef_wirePort;
          }
          var wirePort = {
            get: _getOpt_wirePort,
            get ops() { var p = _getOpt_wirePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_wirePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_wirePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_wirePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_wirePort(); return p ? p.stepRev : null; }
          };
          var HDR_AGENT_DB = 219;
          var INT24_PRELOAD_CAP = 8388607;
          var MAX_SEG_OPS = 64;
          var MAX_SEG_COUNT = 15;
          var MAX_GATE_MASK = 1073741823;
          var MAX_DC50 = 1125899906842623;
          var DB_REG_STATE = {"registered": 0};
          var EXT_GLOSS_9 = {"0": "frontal-wall", "1": "threshold-gate", "2": "ceiling-limit", "3": "IF-guard", "4": "UNLESS-guard", "5": "BEFORE-guard", "6": "AFTER-guard", "7": "UNTIL-guard"};
          var EXT_GLOSS_15 = {"0": "CLAMP", "1": "BLOCK", "2": "VENT", "3": "DECOUPLE", "4": "STRIP", "5": "YIELD", "6": "NOT", "7": "WITHOUT"};
          var COND_WORD_SUB = {"if": 3, "when": 3, "whenever": 3, "provided": 3, "once": 3, "whether": 3, "unless": 4, "before": 5, "prior": 5, "after": 6, "until": 7, "till": 7};
          var NEG_WORD_SUB = {"not": 6, "never": 6, "neither": 6, "nor": 6, "no": 6, "none": 6, "cannot": 6, "cant": 6, "don't": 6, "dont": 6, "nobody": 6, "nothing": 6, "without": 7};
          function ensureDbRegistered(frameIn) {
            /* @dqf:L323 [= MESH] */
            var wOps = wirePort.ops;
            if (((wOps && (DB_REG_STATE.registered === 0)) && ((typeof (wOps.registerFrame)) === "function"))) {
              DB_REG_STATE.registered = 1;
              wOps.registerFrame(HDR_AGENT_DB, { "encode": encodeSegmentFrame, "decode": unpackSegmentBytes });
            }
            return wOps;
          }
          function toSafeDcIntDb(v) {
            /* @dqf:L337 [= MESH] */
            if (((typeof (v)) === "number")) {
              var n = assertSafeNonNegZeroInt(v, "wire.agent_0xdb.dc");
              if ((Math.abs(n) > MAX_DC50)) {
                throw new RangeError("0xDB S20 DC limb exceeds 50-bit linear envelope.");
              }
              return cleanZero(n);
            }
            if ((v && ((typeof (v.bitLength)) === "function"))) {
              if ((v.bitLength() > 50)) {
                throw new RangeError("0xDB S20 DC limb exceeds 50-bit linear envelope.");
              }
              return cleanZero(cleanZero(Math.trunc(v.toNumber())));
            }
            var parsed = parseInt(String((v || "0")), 10);
            return (Number.isNaN(parsed) ? 0 : cleanZero(parsed));
          }
          function normalizeTokensListDb(rawTokens) {
            /* @dqf:L357 [= MESH] */
            var list = (Array.isArray(rawTokens) ? rawTokens : []);
            var out = [];
            for (var i = 0; i < list.length; i++) {
              var t = (list[i] || {});
              var opVal = ((t.op !== undefined) ? assertSafeNonNegZeroInt(t.op, "0xDB.token.op") : 0);
              var subVal = ((t.subRole !== undefined) ? assertSafeNonNegZeroInt(t.subRole, "0xDB.token.subRole") : 0);
              if (((((opVal < 0) || (opVal > 15)) || (subVal < 0)) || (subVal > 15))) {
                throw new RangeError("0xDB token nibble out of 0..15 bounds");
              }
              out.push({ "op": (opVal & 15), "subRole": (subVal & 15) });
            }
            return out;
          }
          function packTokensToAB(tokensIn) {
            /* @dqf:L374 [= MESH] */
            var Z = zintPort.ops;
            var Wire = ensureDbRegistered();
            if (((!Z) || (!Wire))) {
              throw new Error("@dqf/agent-link wire packing requires @dqf/zint-wasm and @dqf/wire-ecc.");
            }
            var tokens = normalizeTokensListDb(tokensIn);
            if ((tokens.length > MAX_SEG_OPS)) {
              throw new RangeError((("Single 0xDB segment accepts 0.." + MAX_SEG_OPS) + " kinematic tokens."));
            }
            var nibbles = Z.Z2;
            var rotorA = 1;
            var rotorB = 0;
            for (var i = 0; i < tokens.length; i++) {
              var opId = (tokens[i].op & 15);
              var subId = (tokens[i].subRole & 15);
              nibbles = nibbles.shl(8).add(Z.fromNum(((((opId) | 0) << (4)) | subId)));
              var pm = (Wire.ROS_PRIMITIVES[opId] || Wire.ROS_PRIMITIVES[0]);
              var gv = pm.gen;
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
            return [aTrack, bTrack];
          }
          function formatAgentTokensInSkin(codes, subs, optSkinId) {
            /* @dqf:L412 [= MESH] */
            var Wire = ensureDbRegistered();
            var Lex = lexPort.ops;
            var Skin = skinPort.ops;
            var skinId = ((optSkinId || (Skin && Skin.DEFAULT_SKIN)) || "rosetta");
            var useSkin = Boolean((Skin && (skinId !== "rosetta")));
            var items = [];
            for (var i = 0; i < codes.length; i++) {
              var opId = (codes[i] & 15);
              var subId = ((subs[i] || 0) & 15);
              var subKey = String(subId);
              if ((opId === 0)) {
                items.push(";");
              } else {
                var pm = ((Wire && Wire.ROS_PRIMITIVES[opId]) || { "kind": "noun", "kin": "anchor", "sym": "@" });
                var gloss = "";
                if ((((opId === 9) && (subId >= 3)) && Object.prototype.hasOwnProperty.call(EXT_GLOSS_9, subKey))) {
                  gloss = EXT_GLOSS_9[subKey];
                } else if ((((opId === 15) && (subId >= 6)) && Object.prototype.hasOwnProperty.call(EXT_GLOSS_15, subKey))) {
                  gloss = EXT_GLOSS_15[subKey];
                } else if ((useSkin && ((typeof (Skin.subGloss)) === "function"))) {
                  gloss = ((pm.kind === "verb") ? Skin.subGloss(opId, subId, skinId).toUpperCase() : Skin.subGloss(opId, subId, skinId));
                } else if (((opId === 9) && Object.prototype.hasOwnProperty.call(EXT_GLOSS_9, subKey))) {
                  gloss = EXT_GLOSS_9[subKey];
                } else if (((opId === 15) && Object.prototype.hasOwnProperty.call(EXT_GLOSS_15, subKey))) {
                  gloss = EXT_GLOSS_15[subKey];
                } else if (Lex) {
                  gloss = Lex.reverseGloss(opId, subId);
                } else {
                  gloss = ((pm.kind === "verb") ? pm.kin.toUpperCase() : pm.kin);
                }
                items.push(((pm.kind === "verb") ? gloss : (((("[" + gloss) + " ") + pm.sym) + "]")));
              }
            }
            return items.join(" ").split(" ;").join(";");
          }
          function streamFormatInSkinDb(skinId) {
            /* @dqf:L451 [= MESH] */
            var ctx = (this);
            return (ctx._metaPrefix + formatAgentTokensInSkin(ctx.codes, ctx.subs, skinId));
          }
          function turnFormatInSkinDb(skinId) {
            /* @dqf:L458 [= MESH] */
            var ctx = (this);
            return formatAgentTokensInSkin(ctx._codes, ctx._subs, skinId);
          }
          function renderAgentGloss(codes, subs) {
            /* @dqf:L465 [= MESH] */
            var Wire = ensureDbRegistered();
            var dslItems = [];
            var tokens = [];
            for (var i = 0; i < codes.length; i++) {
              var opId = (codes[i] & 15);
              var subId = ((subs[i] || 0) & 15);
              tokens.push({ "op": opId, "subRole": subId });
              if ((opId === 0)) {
                dslItems.push(";");
              } else {
                var pm = ((Wire && Wire.ROS_PRIMITIVES[opId]) || { "kin": "anchor", "sym": "@" });
                dslItems.push((((((pm.kin + "(") + pm.sym) + ":") + subId) + ")"));
              }
            }
            return { "tokens": tokens, "gloss": formatAgentTokensInSkin(codes, subs, "rosetta"), "dsl": dslItems.join(" -> ").split("-> ; ->").join(" ; ") };
          }
          function computeDbTag16(baseChiral16, bytes) {
            /* @dqf:L489 [= MESH] */
            var Wire = ensureDbRegistered();
            var crc = Wire.crc16CcittSlice(bytes, 3);
            var r65537 = 0;
            var r257 = 0;
            for (var i = 3; i < bytes.length; i++) {
              var b = (bytes[i] & 255);
              r65537 = (((r65537 * 131) + b) % 65537);
              r257 = (((r257 * 131) + b) % 257);
            }
            var fk = (((r65537 & 65535) ^ ((((r257 & 255)) | 0) << (8))) & 65535);
            return (((((baseChiral16 ^ crc) ^ fk) & 65535)) >>> 0);
          }
          function normalizeSegmentSpec(spec) {
            /* @dqf:L505 [= MESH] */
            if (((((spec === undefined) || (spec === null)) || ((typeof (spec)) !== "object")) || Array.isArray(spec))) {
              throw new TypeError("wire.agent_0xdb.encode expects a segment spec object");
            }
            var hop = ((spec.hop !== undefined) ? assertSafeNonNegZeroInt(spec.hop, "0xDB.hop") : 0);
            if (((hop < 0) || (hop > 3))) {
              throw new RangeError((("0xDB Tick-3 (135 deg) violation: hop (" + hop) + ") outside 0..3."));
            }
            var segIdx = ((spec.segIdx !== undefined) ? assertSafeNonNegZeroInt(spec.segIdx, "0xDB.segIdx") : 0);
            var segCount = ((spec.segCount !== undefined) ? assertSafeNonNegZeroInt(spec.segCount, "0xDB.segCount") : 1);
            if (((((segCount < 1) || (segCount > MAX_SEG_COUNT)) || (segIdx < 0)) || (segIdx >= segCount))) {
              throw new RangeError((((("Invalid 0xDB segment bounds (" + segIdx) + ":") + segCount) + ")."));
            }
            var amp = ((spec.amp !== undefined) ? assertSafeNonNegZeroInt(spec.amp, "0xDB.amp") : 0);
            if (((amp < (-20)) || (amp > 20))) {
              throw new RangeError((("0xDB S20 amplitude (" + amp) + ") outside signed int24 input rail -20..+20."));
            }
            var dcPair = (Array.isArray(spec.dc) ? spec.dc : [0, 0]);
            var dcA = toSafeDcIntDb(dcPair[0]);
            var dcB = toSafeDcIntDb(dcPair[1]);
            var gateMask = ((spec.gateMask !== undefined) ? assertSafeNonNegZeroInt(spec.gateMask, "0xDB.gateMask") : 0);
            if (((gateMask < 0) || (gateMask > MAX_GATE_MASK))) {
              throw new RangeError("0xDB gateMask out of 30-bit bounds.");
            }
            var pTag = ((spec.prevTag16 !== undefined) ? assertSafeNonNegZeroInt(spec.prevTag16, "0xDB.prevTag16") : 0);
            if (((pTag < 0) || (pTag > 65535))) {
              throw new RangeError("0xDB prevTag16 out of 16-bit bounds.");
            }
            return { "hop": hop, "prevTag16": (pTag & 65535), "segIdx": segIdx, "segCount": segCount, "amp": cleanZero(amp), "dc": [dcA, dcB], "gateMask": gateMask, "commitAnchor": Boolean(spec.commitAnchor), "isQuestion": Boolean(spec.isQuestion), "isDirective": Boolean(spec.isDirective), "hasNeg": Boolean(spec.hasNeg), "hasCond": Boolean(spec.hasCond), "blindFence": Boolean(spec.blindFence), "tokens": normalizeTokensListDb(spec.tokens) };
          }
          function encodeSegmentFrame(specIn) {
            /* @dqf:L553 [= MESH] */
            var Z = zintPort.ops;
            var Naf = nafPort.ops;
            var Wire = ensureDbRegistered();
            if ((((!Z) || (!Naf)) || (!Wire))) {
              throw new Error("@dqf/agent-link requires zint, nafrho, and wire_ecc.");
            }
            var s = normalizeSegmentSpec(specIn);
            var ab = packTokensToAB(s.tokens);
            var aTrack = ab[0];
            var bTrack = ab[1];
            var hopFlags = ((((((((((s.hop & 3)) | 0) << (6)) | ((((s.commitAnchor ? 1 : 0)) | 0) << (5))) | ((((s.isQuestion ? 1 : 0)) | 0) << (4))) | ((((s.isDirective ? 1 : 0)) | 0) << (3))) | ((((s.hasNeg ? 1 : 0)) | 0) << (2))) | ((((s.hasCond ? 1 : 0)) | 0) << (1))) | (s.blindFence ? 1 : 0));
            var segByte = ((((((s.segIdx & 15)) | 0) << (4)) | (s.segCount & 15)) & 255);
            var ampByte = ((s.amp + 20) & 255);
            var bytes = [HDR_AGENT_DB, 0, 0, (hopFlags & 255), ((((s.prevTag16) >>> 0) >>> (8)) & 255), (s.prevTag16 & 255), segByte, ampByte];
            var fields = [Z.ulebBrick.encode(Z.fromNum(s.dc[0])), Z.ulebBrick.encode(Z.fromNum(s.dc[1])), Z.ulebBrick.encode(Z.fromNum(s.gateMask)), Z.ulebBrick.encode(aTrack), Z.ulebBrick.encode(bTrack)];
            for (var f = 0; f < fields.length; f++) {
              var u8 = fields[f];
              for (var k = 0; k < u8.length; k++) {
                bytes.push(u8[k]);
              }
            }
            var baseChiral = Naf.tag16(aTrack, bTrack);
            var tag16 = computeDbTag16(baseChiral, bytes);
            bytes[1] = ((((tag16) >>> 0) >>> (8)) & 255);
            bytes[2] = (tag16 & 255);
            return ("0x" + Wire.bytesToHex(bytes));
          }
          function unpackSegmentBytes(bytes) {
            /* @dqf:L608 [= MESH] */
            var Z = zintPort.ops;
            var Naf = nafPort.ops;
            var L02 = l02Port.ops;
            var Wire = ensureDbRegistered();
            if ((((!bytes) || (bytes.length < 13)) || (bytes[0] !== HDR_AGENT_DB))) {
              throw new RangeError("Invalid 0xDB Duplex Agent-Bus header or frame length.");
            }
            var wireTag16 = ((((((bytes[1]) | 0) << (8)) | bytes[2])) >>> 0);
            var hopFlags = (bytes[3] & 255);
            var prevTag16 = ((((((bytes[4]) | 0) << (8)) | bytes[5])) >>> 0);
            var segByte = (bytes[6] & 255);
            var ampByte = (bytes[7] & 255);
            var segIdx = ((((segByte) >>> 0) >>> (4)) & 15);
            var segCount = (segByte & 15);
            if (((segCount < 1) || (segIdx >= segCount))) {
              throw new RangeError("Corrupted 0xDB segment counter byte.");
            }
            if ((ampByte > 40)) {
              throw new RangeError("Corrupted 0xDB S20 amplitude byte (> 40).");
            }
            var amp = cleanZero((ampByte - 20));
            var dDcA = Z.ulebBrick.decodeAt(bytes, 8);
            var dDcB = Z.ulebBrick.decodeAt(bytes, dDcA.next);
            var dMask = Z.ulebBrick.decodeAt(bytes, dDcB.next);
            var dATrack = Z.ulebBrick.decodeAt(bytes, dMask.next);
            var dBTrack = Z.ulebBrick.decodeAt(bytes, dATrack.next);
            if ((dBTrack.next !== bytes.length)) {
              throw new RangeError("Trailing byte mismatch in 0xDB frame.");
            }
            if ((dMask.val.isNeg() || (dMask.val.bitLength() > 30))) {
              throw new RangeError("Out-of-bounds 0xDB capability gateMask.");
            }
            var dcAInt = toSafeDcIntDb(dDcA.val);
            var dcBInt = toSafeDcIntDb(dDcB.val);
            var aT = dATrack.val;
            var bT = dBTrack.val;
            var stream = Wire.decodeKinematicStreamFromAB(aT, bT);
            if (((!stream.phaseVerified) || (!stream.dualNibble))) {
              throw new RangeError("Fermat-65537 Z[sqrt(2)] phase rotor mismatch on 0xDB frame.");
            }
            if ((stream.codes.length > MAX_SEG_OPS)) {
              throw new RangeError("0xDB segment exceeds 64-opcode ceiling.");
            }
            var calcTag16 = computeDbTag16(Naf.tag16(aT, bT), bytes);
            if ((calcTag16 !== wireTag16)) {
              throw new RangeError((((("0xDB Chiral16 mismatch (wire #" + wireTag16.toString(16).toUpperCase().padStart(4, "0")) + " != calc #") + calcTag16.toString(16).toUpperCase().padStart(4, "0")) + ")."));
            }
            var hop = ((((hopFlags) >>> 0) >>> (6)) & 3);
            var commitAnchor = (((((hopFlags) >>> 0) >>> (5)) & 1) !== 0);
            var isQuestion = (((((hopFlags) >>> 0) >>> (4)) & 1) !== 0);
            var isDirective = (((((hopFlags) >>> 0) >>> (3)) & 1) !== 0);
            var hasNeg = (((((hopFlags) >>> 0) >>> (2)) & 1) !== 0);
            var hasCond = (((((hopFlags) >>> 0) >>> (1)) & 1) !== 0);
            var blindFence = ((hopFlags & 1) !== 0);
            var gateMask = dMask.val.toNumber();
            var ag = renderAgentGloss(stream.codes, stream.subs);
            var syr = ((((aT.bitLength() + bT.bitLength()) <= 2048) && L02) ? L02.encodeFull(aT, bT, false) : null);
            var coverOps = coverPort.ops;
            var maskLbl = ((coverOps && ((typeof (coverOps.formatMaskBits)) === "function")) ? coverOps.formatMaskBits(gateMask, "G") : ("0x" + gateMask.toString(16).toUpperCase()));
            var prevHex = prevTag16.toString(16).toUpperCase().padStart(4, "0");
            var codesCopy = copyIntArray(stream.codes);
            var subsCopy = copyIntArray(stream.subs);
            var bulletCh = String.fromCharCode(8226);
            var metaPrefix = ((((((((((((("[prev:#" + prevHex) + " | hop:") + hop) + (commitAnchor ? "->#@(0,0)" : ":3")) + " | dc:(") + dcAInt) + ",") + dcBInt) + ") | amp:") + amp) + " | gates:") + maskLbl) + "] ");
            return { "frameKind": (((((((((("0xDB (Agent-Link Causal SISO " + bulletCh) + " Hop ") + hop) + ":3 ") + bulletCh) + " Seg ") + (segIdx + 1)) + ":") + segCount) + ")"), "tag16": wireTag16, "prevTag16": prevTag16, "hop": hop, "commitAnchor": commitAnchor, "isQuestion": isQuestion, "isDirective": isDirective, "hasNeg": hasNeg, "hasCond": hasCond, "blindFence": blindFence, "segIdx": segIdx, "segCount": segCount, "amp": amp, "dc": [dcAInt, dcBInt], "gateMask": gateMask, "a": aT, "b": bT, "opsCount": (syr ? syr.ops.length : (-1)), "exactText": null, "suiteSummary": null, "tokens": ag.tokens, "agentGloss": ag.gloss, "agentDsl": ag.dsl, "canonicalSpec": { "hop": hop, "prevTag16": prevTag16, "segIdx": segIdx, "segCount": segCount, "amp": amp, "dc": [dcAInt, dcBInt], "gateMask": gateMask, "commitAnchor": commitAnchor, "isQuestion": isQuestion, "isDirective": isDirective, "hasNeg": hasNeg, "hasCond": hasCond, "blindFence": blindFence, "tokens": ag.tokens }, "stream": { "phaseVerified": true, "dualNibble": true, "codes": codesCopy, "subs": subsCopy, "_metaPrefix": metaPrefix, "dsl": ag.dsl, "functional": stream.functional, "kinematic": stream.kinematic, "classified": (metaPrefix + ag.gloss), "formatInSkin": streamFormatInSkinDb } };
          }
          function unpackSegmentHex(hexOrBytes) {
            /* @dqf:L745 [= MESH] */
            if ((hexOrBytes instanceof Uint8Array)) {
              return unpackSegmentBytes(hexOrBytes);
            }
            if (((typeof (hexOrBytes)) !== "string")) {
              throw new TypeError("wire.agent_0xdb.decode expects a hex string or Uint8Array");
            }
            var Wire = ensureDbRegistered();
            return unpackSegmentBytes(Wire.hexToBytes(hexOrBytes));
          }
          function decodeSegmentCanonical(hexOrBytes) {
            /* @dqf:L758 [= MESH] */
            return unpackSegmentHex(hexOrBytes).canonicalSpec;
          }
          function splitWhitespaceWordsDb(txt) {
            /* @dqf:L764 [= MESH] */
            var s = String((txt || ""));
            var words = [];
            var n = s.length;
            var i = 0;
            var _wbCap_1 = 65536, _wbCnt_1 = 0;
            while ((i < n)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var _wbCap_2 = 65536, _wbCnt_2 = 0;
              while (((i < n) && (s.charCodeAt(i) <= 32))) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                i = (i + 1);
              }
              if ((i >= n)) {
                break;
              }
              var s0 = i;
              var _wbCap_3 = 65536, _wbCnt_3 = 0;
              while (((i < n) && (s.charCodeAt(i) > 32))) {
                if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                i = (i + 1);
              }
              words.push(s.slice(s0, i));
            }
            return words;
          }
          function splitTextIntoSafeChunks(cleanText) {
            /* @dqf:L787 [= MESH] */
            var s = String((cleanText || ""));
            var clauses = [];
            var cur = "";
            var n = s.length;
            var i = 0;
            var _wbCap_4 = 65536, _wbCnt_4 = 0;
            while ((i < n)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              var cc = s.charCodeAt(i);
              var isTerm = ((((cc === 46) || (cc === 59)) || (cc === 33)) || (cc === 63));
              if (isTerm) {
                var _wbCap_5 = 1024, _wbCnt_5 = 0;
                while (((i < n) && ((((s.charCodeAt(i) === 46) || (s.charCodeAt(i) === 59)) || (s.charCodeAt(i) === 33)) || (s.charCodeAt(i) === 63)))) {
                  if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                  cur = (cur + s.charAt(i));
                  i = (i + 1);
                }
                if (((i >= n) || (s.charCodeAt(i) <= 32))) {
                  var _wbCap_6 = 4096, _wbCnt_6 = 0;
                  while (((i < n) && (s.charCodeAt(i) <= 32))) {
                    if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                    i = (i + 1);
                  }
                  if (cur.trim()) {
                    clauses.push(cur.trim());
                  }
                  cur = "";
                }
              } else {
                cur = (cur + s.charAt(i));
                i = (i + 1);
              }
            }
            if (cur.trim()) {
              clauses.push(cur.trim());
            }
            var safeChunks = [];
            for (var c = 0; c < clauses.length; c++) {
              var words = splitWhitespaceWordsDb(clauses[c]);
              if ((words.length <= 28)) {
                safeChunks.push(clauses[c]);
              } else {
                for (var w = 0; w < words.length; w += 24) {
                  safeChunks.push(words.slice(w, (w + 24)).join(" "));
                }
              }
            }
            return safeChunks;
          }
          function endsWithQuestionDb(clean) {
            /* @dqf:L835 [= MESH] */
            var i = (clean.length - 1);
            var _wbCap_7 = 65536, _wbCnt_7 = 0;
            while ((i >= 0)) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              var cc = clean.charCodeAt(i);
              if (((((((cc <= 32) || (cc === 34)) || (cc === 39)) || (cc === 41)) || (cc === 8221)) || (cc === 8217))) {
                i = (i - 1);
              } else {
                return (cc === 63);
              }
            }
            return false;
          }
          function stripOuterNonAlphaQuoteDb(rawWord) {
            /* @dqf:L850 [= MESH] */
            var s = String((rawWord || ""));
            var lo = 0;
            var hi = s.length;
            var _wbCap_8 = 1024, _wbCnt_8 = 0;
            while ((lo < hi)) {
              if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
              var c0 = s.charCodeAt(lo);
              var ok0 = ((((c0 >= 65) && (c0 <= 90)) || ((c0 >= 97) && (c0 <= 122))) || (c0 === 39));
              if (ok0) {
                break;
              }
              lo = (lo + 1);
            }
            var _wbCap_9 = 1024, _wbCnt_9 = 0;
            while ((hi > lo)) {
              if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
              var c1 = s.charCodeAt((hi - 1));
              var ok1 = ((((c1 >= 65) && (c1 <= 90)) || ((c1 >= 97) && (c1 <= 122))) || (c1 === 39));
              if (ok1) {
                break;
              }
              hi = (hi - 1);
            }
            return s.slice(lo, hi).toLowerCase();
          }
          function extractAgentTokens(rawText) {
            /* @dqf:L871 [= MESH] */
            var Wire = ensureDbRegistered();
            var clean = String((rawText || "")).trim();
            if ((((!clean) || (!Wire)) || ((typeof (Wire.encodeTextToRosetta)) !== "function"))) {
              return { "tokens": [], "isQuestion": false, "isDirective": false, "hasNeg": false, "hasCond": false };
            }
            var isQuestion = endsWithQuestionDb(clean);
            var isDirective = false;
            var hasNeg = false;
            var hasCond = false;
            var allTokens = [];
            var chunks = splitTextIntoSafeChunks(clean);
            for (var c = 0; c < chunks.length; c++) {
              var chRes = Wire.encodeTextToRosetta(chunks[c], "kinematic_uleb");
              if (((c === 0) && ((chRes.flagsByte & 2) !== 0))) {
                isDirective = true;
              }
              if (((chRes.flagsByte & 1) !== 0)) {
                isQuestion = true;
              }
              if (((chRes.flagsByte & 4) !== 0)) {
                hasNeg = true;
              }
              if (((chRes.flagsByte & 8) !== 0)) {
                hasCond = true;
              }
              var condSpeechWords = [];
              var negSpeechWords = [];
              for (var v = 0; v < chRes.visualTokens.length; v++) {
                var vt = chRes.visualTokens[v];
                if ((vt.role === "speech")) {
                  var sw = stripOuterNonAlphaQuoteDb(vt.raw);
                  if (Object.prototype.hasOwnProperty.call(COND_WORD_SUB, sw)) {
                    condSpeechWords.push(sw);
                  } else if (Object.prototype.hasOwnProperty.call(NEG_WORD_SUB, sw)) {
                    negSpeechWords.push(sw);
                  }
                }
              }
              var condCursor = 0;
              var negCursor = 0;
              for (var k = 0; k < chRes.seqCodes.length; k++) {
                var opId = (chRes.seqCodes[k] & 15);
                var subId = ((chRes.seqSubs[k] || 0) & 15);
                if ((((opId === 9) && (subId === 3)) && (condCursor < condSpeechWords.length))) {
                  var sw9 = condSpeechWords[condCursor];
                  condCursor = (condCursor + 1);
                  subId = COND_WORD_SUB[sw9];
                  hasCond = true;
                } else if ((((opId === 15) && (subId === 1)) && (negCursor < negSpeechWords.length))) {
                  var sw15 = negSpeechWords[negCursor];
                  negCursor = (negCursor + 1);
                  subId = NEG_WORD_SUB[sw15];
                  hasNeg = true;
                }
                allTokens.push({ "op": opId, "subRole": subId });
              }
              if ((((c < (chunks.length - 1)) && (allTokens.length > 0)) && (allTokens[(allTokens.length - 1)].op !== 0))) {
                allTokens.push({ "op": 0, "subRole": 0 });
              }
            }
            var _wbCap_10 = 4096, _wbCnt_10 = 0;
            while (((allTokens.length > 0) && (allTokens[(allTokens.length - 1)].op === 0))) {
              if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
              allTokens.pop();
            }
            return { "tokens": allTokens, "isQuestion": isQuestion, "isDirective": isDirective, "hasNeg": hasNeg, "hasCond": hasCond };
          }
          function packFlags7Db(seg) {
            /* @dqf:L943 [= MESH] */
            return (((((((((seg.commitAnchor ? 1 : 0)) | 0) << (5)) | ((((seg.isQuestion ? 1 : 0)) | 0) << (4))) | ((((seg.isDirective ? 1 : 0)) | 0) << (3))) | ((((seg.hasNeg ? 1 : 0)) | 0) << (2))) | ((((seg.hasCond ? 1 : 0)) | 0) << (1))) | (seg.blindFence ? 1 : 0));
          }
          function encodeZ12TurnPacket(unpackedSegments) {
            /* @dqf:L954 [= MESH] */
            var lines = [];
            for (var i = 0; i < unpackedSegments.length; i++) {
              var seg = unpackedSegments[i];
              var fl7 = packFlags7Db(seg);
              lines.push((((((((((((((((((((("[ @ (" + seg.hop) + ",") + seg.prevTag16) + ") -> (") + seg.dc[0]) + ",") + seg.dc[1]) + ") : (") + seg.amp) + ",") + seg.gateMask) + ") => # (") + seg.segIdx) + ",") + seg.segCount) + ") : (") + seg.tag16) + ",") + fl7) + ") -> # @ (0,0) . ]"));
              lines.push((((((((("[ / (" + seg.a.toString(10)) + ",") + seg.b.toString(10)) + ") : @ (") + seg.segIdx) + ",") + seg.tag16) + ") -> # @ (0,0) . ]"));
            }
            return lines.join("\n");
          }
          function extractParenPairsZ12(lineStr) {
            /* @dqf:L974 [= MESH] */
            var pairs = [];
            var n = lineStr.length;
            var i = 0;
            var _wbCap_11 = 65536, _wbCnt_11 = 0;
            while ((i < n)) {
              if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("wire.agent_0xdb: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
              var openIdx = lineStr.indexOf("(", i);
              if ((openIdx < 0)) {
                break;
              }
              var closeIdx = lineStr.indexOf(")", (openIdx + 1));
              if ((closeIdx < 0)) {
                break;
              }
              var inner = lineStr.slice((openIdx + 1), closeIdx);
              var commaIdx = inner.indexOf(",");
              if ((commaIdx > 0)) {
                pairs.push([inner.slice(0, commaIdx).trim(), inner.slice((commaIdx + 1)).trim()]);
              }
              i = (closeIdx + 1);
            }
            return pairs;
          }
          function decodeZ12TurnPacket(z12Text) {
            /* @dqf:L995 [= MESH] */
            var Wire = ensureDbRegistered();
            var Z = zintPort.ops;
            if (((!Wire) || (!Z))) {
              throw new Error("decodeZ12Turn requires @dqf/wire-ecc and @dqf/zint-wasm.");
            }
            var lint = Wire.lintZ12Packet(z12Text);
            if ((!lint.valid)) {
              throw new RangeError(("ZLQ-12 Lint Failure: " + lint.issues.join("; ")));
            }
            var rawLines = String((z12Text || "")).split("\n");
            var headers = [];
            var tracks = Object.create(null);
            for (var li = 0; li < rawLines.length; li++) {
              var ln = rawLines[li].trim();
              if (((ln.length >= 8) && (ln.charAt(0) === "["))) {
                var bodyLead = ln.slice(1).trim();
                var pairs = extractParenPairsZ12(ln);
                if (((bodyLead.charAt(0) === "@") && (pairs.length >= 5))) {
                  headers.push({ "hop": parseInt(pairs[0][0], 10), "prevTag16": parseInt(pairs[0][1], 10), "dc": [parseInt(pairs[1][0], 10), parseInt(pairs[1][1], 10)], "amp": parseInt(pairs[2][0], 10), "gateMask": parseInt(pairs[2][1], 10), "segIdx": parseInt(pairs[3][0], 10), "segCount": parseInt(pairs[3][1], 10), "tag16": parseInt(pairs[4][0], 10), "flags7": parseInt(pairs[4][1], 10) });
                } else if (((bodyLead.charAt(0) === "/") && (pairs.length >= 2))) {
                  var tSeg = parseInt(pairs[1][0], 10);
                  tracks[String(tSeg)] = { "a": Z.fromDec(pairs[0][0]), "b": Z.fromDec(pairs[0][1]), "tag16": parseInt(pairs[1][1], 10) };
                }
              }
            }
            if ((!headers.length)) {
              throw new RangeError("Missing @dqf/agent-link causal ZLQ-12 header line.");
            }
            var frames = [];
            for (var i = 0; i < headers.length; i++) {
              var h = headers[i];
              var tr = tracks[String(h.segIdx)];
              if (((!tr) || (tr.tag16 !== h.tag16))) {
                throw new RangeError((("Missing or mismatched ZLQ-12 track line for segment " + h.segIdx) + "."));
              }
              var st = Wire.decodeKinematicStreamFromAB(tr.a, tr.b);
              if (((!st.phaseVerified) || (!st.dualNibble))) {
                throw new RangeError("Fermat-65537 phase rotor mismatch in ZLQ-12 agent track.");
              }
              var segTokens = [];
              for (var k = 0; k < st.codes.length; k++) {
                segTokens.push({ "op": (st.codes[k] & 15), "subRole": ((st.subs[k] || 0) & 15) });
              }
              var rebuiltHex = encodeSegmentFrame({ "hop": h.hop, "prevTag16": h.prevTag16, "segIdx": h.segIdx, "segCount": h.segCount, "amp": h.amp, "dc": h.dc, "gateMask": h.gateMask, "commitAnchor": (((((h.flags7) >>> 0) >>> (5)) & 1) !== 0), "isQuestion": (((((h.flags7) >>> 0) >>> (4)) & 1) !== 0), "isDirective": (((((h.flags7) >>> 0) >>> (3)) & 1) !== 0), "hasNeg": (((((h.flags7) >>> 0) >>> (2)) & 1) !== 0), "hasCond": (((((h.flags7) >>> 0) >>> (1)) & 1) !== 0), "blindFence": ((h.flags7 & 1) !== 0), "tokens": segTokens });
              var unp = unpackSegmentHex(rebuiltHex);
              if ((unp.tag16 !== h.tag16)) {
                throw new RangeError((("ZLQ-12 causal Chiral16 mismatch on segment " + h.segIdx) + "."));
              }
              frames.push(rebuiltHex);
            }
            var received = receiveTurn(frames, headers[0].prevTag16);
            received.lint = lint;
            received.frames = frames;
            return received;
          }
          function sendTurn(rawTextOrTokens, turnState, opts) {
            /* @dqf:L1085 [= MESH] */
            var cfg = (opts || {});
            var parsed = (Array.isArray(rawTextOrTokens) ? { "tokens": normalizeTokensListDb(rawTextOrTokens), "isQuestion": false, "isDirective": false, "hasNeg": false, "hasCond": false } : extractAgentTokens(rawTextOrTokens));
            var allTokens = parsed.tokens;
            var totalLen = allTokens.length;
            if ((totalLen > (MAX_SEG_OPS * MAX_SEG_COUNT))) {
              throw new RangeError((("Agent plan (" + totalLen) + " opcodes) exceeds 15-segment 960-opcode envelope."));
            }
            var segCount = ((totalLen === 0) ? 1 : truncDivV3(((totalLen + MAX_SEG_OPS) - 1), MAX_SEG_OPS));
            var rawAmp = ((cfg.amp !== undefined) ? cleanZero(Math.trunc(cfg.amp)) : Math.min(20, Math.max(1, totalLen)));
            var amp = clampIntV3(rawAmp, (-20), 20);
            var commitAnchor = Boolean(cfg.commitAnchor);
            var blindFence = (cfg.blindFence !== false);
            var bpOps = bpPort.ops;
            var fenceTokens = ((((blindFence && ((typeof (rawTextOrTokens)) === "string")) && bpOps) && ((typeof (bpOps.collectExclusionFence)) === "function")) ? bpOps.collectExclusionFence(rawTextOrTokens, []) : []);
            var tOps = turnPort.ops;
            var initSt = (((turnState && ((typeof (turnState)) === "object")) && (!Array.isArray(turnState))) ? turnState : tOps.datum());
            var prevTagBefore = (initSt.prevTag16 || 0);
            var stepped = turnPort.stepFwd({ "state": initSt, "amp": amp, "commitAnchor": commitAnchor, "addGateMask": (cfg.addGateMask || 0) });
            var frames = [];
            var unpackedSegs = [];
            var chainPrevTag = prevTagBefore;
            var lastTag16 = chainPrevTag;
            for (var sIdx = 0; sIdx < segCount; sIdx++) {
              var slice = allTokens.slice((sIdx * MAX_SEG_OPS), ((sIdx + 1) * MAX_SEG_OPS));
              var hex = encodeSegmentFrame({ "hop": stepped.state.hop, "prevTag16": chainPrevTag, "segIdx": sIdx, "segCount": segCount, "amp": amp, "dc": stepped.state.dc, "gateMask": stepped.state.gateMask, "commitAnchor": commitAnchor, "isQuestion": parsed.isQuestion, "isDirective": parsed.isDirective, "hasNeg": parsed.hasNeg, "hasCond": parsed.hasCond, "blindFence": blindFence, "tokens": slice });
              var unp = unpackSegmentHex(hex);
              frames.push(hex);
              unpackedSegs.push(unp);
              chainPrevTag = unp.tag16;
              lastTag16 = unp.tag16;
            }
            stepped.state.prevTag16 = lastTag16;
            stepped.receipt.dTag16 = (lastTag16 - prevTagBefore);
            var allCodes = [];
            var allSubs = [];
            for (var t = 0; t < allTokens.length; t++) {
              allCodes.push(allTokens[t].op);
              allSubs.push(allTokens[t].subRole);
            }
            return { "frames": frames, "state": stepped.state, "receipt": stepped.receipt, "tag16": lastTag16, "tagHex": lastTag16.toString(16).toUpperCase().padStart(4, "0"), "prevTag16": prevTagBefore, "prevTagHex": prevTagBefore.toString(16).toUpperCase().padStart(4, "0"), "segCount": segCount, "tokenCount": totalLen, "tokens": allTokens, "_codes": allCodes, "_subs": allSubs, "gloss": formatAgentTokensInSkin(allCodes, allSubs, "rosetta"), "formatInSkin": turnFormatInSkinDb, "fencedTokens": fenceTokens, "z12Packet": encodeZ12TurnPacket(unpackedSegs) };
          }
          function receiveTurn(framesIn, expectedPrevTag16) {
            /* @dqf:L1177 [= MESH] */
            var list = (Array.isArray(framesIn) ? framesIn : [framesIn]);
            if ((!list.length)) {
              throw new RangeError("Empty 0xDB frame list.");
            }
            var combinedTokens = [];
            var allCodes = [];
            var allSubs = [];
            var curPrev = expectedPrevTag16;
            var first = null;
            var last = null;
            for (var i = 0; i < list.length; i++) {
              var dec = unpackSegmentHex(list[i]);
              if ((i === 0)) {
                first = dec;
              }
              last = dec;
              if (((dec.segIdx !== i) || (dec.segCount !== list.length))) {
                throw new RangeError((((("Out-of-order or incomplete 0xDB segment (" + dec.segIdx) + ":") + dec.segCount) + ")."));
              }
              if ((((curPrev !== undefined) && (curPrev !== null)) && (dec.prevTag16 !== (((curPrev) >>> 0) & 65535)))) {
                throw new RangeError((((("Broken causal Chiral16 chain at segment " + i) + " (expected #") + (((curPrev) >>> 0) & 65535).toString(16).toUpperCase().padStart(4, "0")) + ")."));
              }
              curPrev = dec.tag16;
              for (var t = 0; t < dec.tokens.length; t++) {
                combinedTokens.push(dec.tokens[t]);
                allCodes.push(dec.tokens[t].op);
                allSubs.push(dec.tokens[t].subRole);
              }
            }
            return { "hop": last.hop, "commitAnchor": last.commitAnchor, "prevTag16": first.prevTag16, "tag16": last.tag16, "tagHex": last.tag16.toString(16).toUpperCase().padStart(4, "0"), "dc": last.dc, "amp": last.amp, "gateMask": last.gateMask, "segCount": list.length, "tokens": combinedTokens, "_codes": allCodes, "_subs": allSubs, "gloss": formatAgentTokensInSkin(allCodes, allSubs, "rosetta"), "formatInSkin": turnFormatInSkinDb };
          }
          function routeCoalition(agentRoster, targetMask, opts) {
            /* @dqf:L1233 [= MESH] */
            var coverOps = coverPort.ops;
            if ((!coverOps)) {
              throw new Error("routeCoalition requires @dqf/lattice-cover.");
            }
            var cfg = (opts || {});
            return coverOps.solveBitmaskCover({ "candidates": agentRoster, "targetMask": targetMask, "maxK": (cfg.maxK || 3), "minimalOnly": (cfg.minimalOnly !== false), "rankMode": (cfg.rankMode || "rosetta"), "conflicts": (cfg.conflicts || []) });
          }
          var wOps = wirePort.ops;
          if ((wOps && ((typeof (wOps.registerFrame)) === "function"))) {
            DB_REG_STATE.registered = 1;
            wOps.registerFrame(HDR_AGENT_DB, { "encode": encodeSegmentFrame, "decode": unpackSegmentBytes });
          }
          function verifyCompiledBrick() {
            var Z = zintPort.ops;
            var Wire = ensureDbRegistered();
            if (((!Z) || (!Wire))) {
              return true;
            }
            var sampleSpec = { "hop": 2, "prevTag16": 10863, "segIdx": 0, "segCount": 1, "amp": (-7), "dc": [30, (-20)], "gateMask": 11, "commitAnchor": false, "isQuestion": false, "isDirective": true, "hasNeg": true, "hasCond": true, "blindFence": true, "tokens": [{ "op": 14, "subRole": 0 }, { "op": 6, "subRole": 2 }, { "op": 9, "subRole": 5 }, { "op": 15, "subRole": 7 }] };
            var hexSample = encodeSegmentFrame(sampleSpec);
            var recSpec = decodeSegmentCanonical(hexSample);
            if (!(DQF.deepEq(recSpec, sampleSpec))) return false;
            var datum0 = turnPort.ops.datum();
            var txBefore = sendTurn("Validate incoming API payloads before writing records without exposing keys.", datum0, { "addGateMask": 3 });
            var txAfter = sendTurn("Validate incoming API payloads after writing records; do not expose keys.", datum0, { "addGateMask": 3 });
            if (!((txBefore.tag16 !== txAfter.tag16))) return false;
            var rxBefore = receiveTurn(txBefore.frames, 0);
            var rxAfter = receiveTurn(txAfter.frames, 0);
            if (!(((rxBefore.gloss.indexOf("BEFORE-guard") >= 0) && (rxBefore.gloss.indexOf("WITHOUT") >= 0)))) return false;
            if (!(((rxAfter.gloss.indexOf("AFTER-guard") >= 0) && (rxAfter.gloss.indexOf("NOT") >= 0)))) return false;
            var txWh = sendTurn("Inspect which gateway drops packets after writing records without exposing keys.", datum0, { "addGateMask": 3 });
            var rxWh = receiveTurn(txWh.frames, 0);
            if (!(((rxWh.gloss.indexOf("AFTER-guard") >= 0) && (rxWh.gloss.indexOf("WITHOUT") >= 0)))) return false;
            var longTokens = [];
            for (var k = 0; k < 75; k++) {
              longTokens.push({ "op": ((k % 15) + 1), "subRole": (k & 3) });
            }
            var txMulti = sendTurn(longTokens, txBefore.state, { "amp": 9, "addGateMask": 12 });
            if (!(((txMulti.segCount === 2) && (txMulti.frames.length === 2)))) return false;
            var rxMulti = receiveTurn(txMulti.frames, txBefore.tag16);
            if (!(((rxMulti.tokens.length === 75) && (rxMulti.tokens[74].op === longTokens[74].op)))) return false;
            var zMulti = decodeZ12TurnPacket(txMulti.z12Packet);
            if (!(((zMulti.lint.valid && (zMulti.tokens.length === 75)) && (zMulti.tag16 === txMulti.tag16)))) return false;
            var rawBytes = Wire.hexToBytes(txBefore.frames[0]);
            for (var bIdx = 0; bIdx < rawBytes.length; bIdx++) {
              for (var bit = 7; bit >= 0; bit--) {
                var corrupt = Uint8Array.from(rawBytes);
                corrupt[bIdx] = (corrupt[bIdx] ^ (((1) | 0) << (bit)));
                var healed = Wire.healWireBytes(corrupt);
                if (!((!healed.alreadyValid))) return false;
                if (!((Wire.bytesToHex(healed.healedBytes) === Wire.bytesToHex(rawBytes)))) return false;
              }
            }
            return true;
          }
          var _opsObj = {
            HDR_AGENT_DB: HDR_AGENT_DB,
            INT24_PRELOAD_CAP: INT24_PRELOAD_CAP,
            MAX_SEG_OPS: MAX_SEG_OPS,
            MAX_SEG_COUNT: MAX_SEG_COUNT,
            formatInSkin: formatAgentTokensInSkin,
            unpackBytes: unpackSegmentBytes,
            unpack: unpackSegmentHex,
            extractTokens: extractAgentTokens,
            encodeZ12Turn: encodeZ12TurnPacket,
            decodeZ12Turn: decodeZ12TurnPacket,
            sendTurn: sendTurn,
            receiveTurn: receiveTurn,
            routeCoalition: routeCoalition
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeSegmentFrame,
            decode: decodeSegmentCanonical,
            HDR_AGENT_DB: HDR_AGENT_DB,
            INT24_PRELOAD_CAP: INT24_PRELOAD_CAP,
            MAX_SEG_OPS: MAX_SEG_OPS,
            MAX_SEG_COUNT: MAX_SEG_COUNT,
            formatInSkin: formatAgentTokensInSkin,
            unpackBytes: unpackSegmentBytes,
            unpack: unpackSegmentHex,
            extractTokens: extractAgentTokens,
            encodeZ12Turn: encodeZ12TurnPacket,
            decodeZ12Turn: decodeZ12TurnPacket,
            sendTurn: sendTurn,
            receiveTurn: receiveTurn,
            routeCoalition: routeCoalition,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_agent_link);
    })();

    return DQF;
  }

  install_agent_link._dqfInstallId = "install_agent_link";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_agent_link);
  }
  if (root && root.DQF) {
    root.DQF.install_agent_link = install_agent_link;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_agent_link: install_agent_link };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
