/* @dqf-generated-from src/dqf/kinematic_lexicon.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/kinematic_lexicon.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/kinematic_lexicon.cart.dqf
 * Bricks (1): dqf.kinematic_lexicon
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_kinematic_lexicon(DQF) {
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
        id: "dqf.kinematic_lexicon",
        kind: "codec",
        requires: ["wire.pack_kinematic_lexicon"],
        optional: ["wire.lz62_bundle"],
        legacyAlias: "lexicon",
        pins: { in: "lex_descriptor", out: "u32_lex_word" },
        doc: {
          summary: "29-bit Int32 10-Noun / 5-Verb kinematic stem classifier (1,889 built-in + 6-pack 7,801-stem Master Atlas).",
          in: "English token / sentence stream",
          out: "classified 15-opcode + 68-sub-role kinematic token descriptors",
          rosettaRef: ["KERNEL", "L01", "L02", "S23", "S33", "S38"],
          guards: ["Recompute subsetMask dynamically in applySubsetMask so live lexicon subset toggles reflect immediately in stats and classification.", "Consume 180-deg Chiral16-sealed data.kinematic_lexicon Native Pack with zero closures and zero regexes."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var packLex = ports["wire.pack_kinematic_lexicon"];
          var _optRef_lz62Port = null;
          function _getOpt_lz62Port() {
            if (_optRef_lz62Port !== null) return _optRef_lz62Port;
            _optRef_lz62Port = ports.optional("wire.lz62_bundle");
            return _optRef_lz62Port;
          }
          var lz62Port = {
            get: _getOpt_lz62Port,
            get ops() { var p = _getOpt_lz62Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_lz62Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_lz62Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_lz62Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_lz62Port(); return p ? p.stepRev : null; }
          };
          var TAP_NOUN = 0;
          var TAP_CONN = 1;
          var TAP_MOD = 2;
          var TAP_VERB = 3;
          var TAP_DUAL = 4;
          var TAP_PHATIC = 5;
          var TOPO_STEALTH = 1;
          var TOPO_TRANSIT = 2;
          var TOPO_HAZARD = 4;
          var TOPO_CLAMP = 8;
          var TOPO_PURSUIT = 16;
          var TOPO_RESON = 32;
          var TOPO_DRAIN = 64;
          var TOPO_RUPTURE = 128;
          var CAST_NONE = 0;
          var CAST_DYAD = 1;
          var CAST_CREW = 2;
          var CAST_RIVAL = 3;
          var SUBROLE_TABLE = {"1": ["datum_base", "enclosure_room", "bus_medium", "terrain_span"], "2": ["order_lattice", "cycle_clock", "policy_rule", "ledger_grid"], "3": ["state_anchor", "agent_anchor", "rotor_anchor", "fixture_prop", "target_anchor", "group_anchor"], "4": ["tool_wedge", "speech_wedge", "adapter_wedge", "oblique_wedge"], "5": ["phase_incline", "pressure_incline", "load_incline", "thermal_incline"], "6": ["wave_spectrum", "shear_spectrum", "payload_spectrum", "lexical_spectrum"], "7": ["drive_gradient", "transit_gradient", "wire_gradient", "intent_gradient"], "8": ["snap_breaker", "commit_breaker", "rupture_breaker", "deadline_breaker"], "9": ["barrier_interface", "gate_interface", "limit_interface", "if_interface"], "10": ["exhaust_becklin", "thermal_becklin", "void_becklin", "relief_becklin"], "11": ["mesh_align", "mesh_couple", "mesh_transduce", "mesh_sync"], "12": ["torque_pivot", "torque_build", "torque_commit", "torque_climb"], "13": ["lever_actuate", "lever_drive", "lever_route", "lever_open", "lever_slip", "lever_repair"], "14": ["damper_verify", "damper_buffer", "damper_hold", "damper_shield", "damper_settle", "damper_query"], "15": ["diverge_clamp", "diverge_block", "diverge_drain", "diverge_part", "diverge_strip", "diverge_yield"]};
          var REVERSE_GLOSS = {"1": ["baseline-floor", "bounded-chamber", "shared-channel", "open-terrain"], "2": ["order-lattice", "cycle-clock", "rule-protocol", "schedule-grid"], "3": ["state-node", "active-agent", "flywheel-rotor", "physical-fixture", "marked-target", "collective-group"], "4": ["hand-tool", "spoken-wedge", "valve-adapter", "oblique-probe"], "5": ["gain-ramp", "rising-menace", "load-surge", "thermal-climb"], "6": ["signal-wave", "crosstalk-shear", "data-payload", "token-stream"], "7": ["forward-path", "transit-route", "carrier-wire", "target-vector"], "8": ["safety-latch", "atomic-commit", "terminal-snap", "hard-deadline"], "9": ["frontal-wall", "threshold-gate", "ceiling-limit", "branch-guard"], "10": ["drain-sink", "excess-heat", "quiet-void", "pressure-vent"], "11": ["ALIGN", "COUPLE", "TRANSDUCE", "SYNC"], "12": ["PIVOT", "CONSTRUCT", "COMMIT", "ESCALATE"], "13": ["ACTUATE", "DRIVE", "ROUTE", "UNLATCH", "SLIP", "REPAIR"], "14": ["VERIFY", "BUFFER", "RETAIN", "SHIELD", "SETTLE", "QUERY"], "15": ["CLAMP", "BLOCK", "VENT", "DECOUPLE", "STRIP", "YIELD"]};
          var DETERMINER_SET = {"the": 1, "a": 1, "an": 1, "this": 1, "that": 1, "these": 1, "those": 1, "my": 1, "our": 1, "your": 1, "his": 1, "her": 1, "its": 1, "their": 1, "each": 1, "every": 1, "either": 1, "neither": 1, "any": 1, "some": 1, "all": 1, "both": 1, "many": 1, "most": 1, "few": 1, "several": 1, "another": 1};
          var MODAL_OR_INF_SET = {"to": 1, "can": 1, "could": 1, "will": 1, "would": 1, "shall": 1, "should": 1, "may": 1, "might": 1, "must": 1, "do": 1, "does": 1, "did": 1, "please": 1, "not": 1, "never": 1};
          var PREP_NON_TO = {"of": 1, "on": 1, "in": 1, "at": 1, "by": 1, "with": 1, "from": 1, "into": 1, "onto": 1, "across": 1, "through": 1, "under": 1, "beneath": 1, "over": 1, "between": 1, "around": 1, "against": 1, "toward": 1, "towards": 1, "via": 1, "for": 1, "without": 1, "inside": 1, "within": 1, "outside": 1, "along": 1, "underneath": 1, "upon": 1, "throughout": 1, "amid": 1, "amidst": 1, "near": 1};
          var FINITE_AUX_NEXT = {"is": 1, "are": 1, "was": 1, "were": 1, "has": 1, "have": 1, "had": 1, "can": 1, "will": 1, "must": 1, "shall": 1, "should": 1, "may": 1, "of": 1};
          var LEX_STATE = {"stems": {}, "dualVerbSub": {}, "coreLocked": {}, "phrasals": {}, "irregulars": {}, "customOverlayCount": 0, "activeAtlas": null, "enabledAtlasPacks": {}, "flatMask": 0, "flatCount": 0, "flatOffsets32": [], "flatLens8": [], "flatCodes32": [], "flatDualSub8": [], "flatArenaU8": []};
          function packDesc(spec) {
            /* @dqf:L101 [= MESH] */
            if (((typeof (spec)) === "number")) {
              if ((((!isSafeIntV3(spec)) || (spec < 0)) || (spec > 536870911))) {
                throw new RangeError("dqf.kinematic_lexicon.encode: 29-bit descriptor out of [0..536870911].");
              }
              return cleanZero(((spec) | 0));
            }
            if (((!spec) || ((typeof (spec)) !== "object"))) {
              throw new TypeError("dqf.kinematic_lexicon.encode: expected descriptor object or datum array.");
            }
            if (Array.isArray(spec)) {
              return 0;
            }
            var s = spec;
            var w = (((((((s.tap & 7) | ((((s.nounOp & 15)) | 0) << (3))) | ((((s.verbOp & 15)) | 0) << (7))) | ((((s.motionId & 31)) | 0) << (11))) | ((((s.subRole & 7)) | 0) << (16))) | ((((s.topoMask & 255)) | 0) << (19))) | ((((s.castFlag & 3)) | 0) << (27)));
            return cleanZero(((w) | 0));
          }
          function unpackDesc(code) {
            /* @dqf:L120 [= MESH] */
            if ((((((typeof (code)) !== "number") || (!isSafeIntV3(code))) || (code < 0)) || (code > 536870911))) {
              throw new RangeError("dqf.kinematic_lexicon.decode: expected 29-bit integer descriptor in [0..536870911].");
            }
            var w = ((code) | 0);
            return { "tap": (w & 7), "nounOp": ((((w) >>> 0) >>> (3)) & 15), "verbOp": ((((w) >>> 0) >>> (7)) & 15), "motionId": ((((w) >>> 0) >>> (11)) & 31), "subRole": ((((w) >>> 0) >>> (16)) & 7), "topoMask": ((((w) >>> 0) >>> (19)) & 255), "castFlag": ((((w) >>> 0) >>> (27)) & 3) };
          }
          function foldAscii(s) {
            /* @dqf:L129 [= MESH] */
            var str = String((s || ""));
            var out = "";
            for (var i = 0; i < str.length; i++) {
              var cc = str.charCodeAt(i);
              if (((cc >= 224) && (cc <= 229))) {
                out += "a";
              } else if (((cc >= 232) && (cc <= 235))) {
                out += "e";
              } else if (((cc >= 236) && (cc <= 239))) {
                out += "i";
              } else if (((cc >= 242) && (cc <= 246))) {
                out += "o";
              } else if (((cc >= 249) && (cc <= 252))) {
                out += "u";
              } else if ((cc === 231)) {
                out += "c";
              } else if ((cc === 241)) {
                out += "n";
              } else {
                out += str.charAt(i);
              }
            }
            return out;
          }
          function fnv1aStemAscii(str) {
            /* @dqf:L156 [= MESH] */
            var h = 2166136261;
            for (var i = 0; i < str.length; i++) {
              h = (h ^ (str.charCodeAt(i) & 255));
              h = ((Math.imul(h, 16777619)) >>> 0);
            }
            return ((h) >>> 0);
          }
          function rebuildFlatStemTable(frameIn) {
            /* @dqf:L166 [= MESH] */
            var stems = LEX_STATE.stems;
            var dualVerbSub = LEX_STATE.dualVerbSub;
            var keys = Object.keys(stems);
            var n = keys.length;
            LEX_STATE.flatCount = n;
            if ((n === 0)) {
              LEX_STATE.flatMask = 0;
              LEX_STATE.flatOffsets32 = new Int32Array(0);
              LEX_STATE.flatLens8 = new Uint8Array(0);
              LEX_STATE.flatCodes32 = new Int32Array(0);
              LEX_STATE.flatDualSub8 = new Uint8Array(0);
              LEX_STATE.flatArenaU8 = new Uint8Array(0);
              return;
            }
            var cap = 64;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((cap < (n * 2))) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.kinematic_lexicon: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              cap = (((cap) | 0) << (1));
            }
            var mask = (cap - 1);
            var totalBytes = 0;
            for (var i = 0; i < n; i++) {
              totalBytes += Math.min(255, keys[i].length);
            }
            var offsets = new Int32Array(cap);
            var lens = new Uint8Array(cap);
            var codes = new Int32Array(cap);
            var duals = new Uint8Array(cap);
            var arena = new Uint8Array(totalBytes);
            for (var s = 0; s < cap; s++) {
              codes[s] = (-1);
            }
            var writePos = 0;
            for (var k = 0; k < n; k++) {
              var w = keys[k];
              var wLen = Math.min(255, w.length);
              if ((wLen === 0)) {
                continue;
              }
              var off = writePos;
              for (var c = 0; c < wLen; c++) {
                arena[writePos] = (w.charCodeAt(c) & 255);
                writePos = (writePos + 1);
              }
              var slot = (fnv1aStemAscii(w) & mask);
              var _wbCap_2 = 1048576, _wbCnt_2 = 0;
              while ((codes[slot] !== (-1))) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.kinematic_lexicon: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                slot = ((slot + 1) & mask);
              }
              offsets[slot] = off;
              lens[slot] = wLen;
              codes[slot] = ((stems[w]) | 0);
              duals[slot] = ((dualVerbSub[w] !== undefined) ? (dualVerbSub[w] & 7) : 255);
            }
            LEX_STATE.flatMask = mask;
            LEX_STATE.flatOffsets32 = offsets;
            LEX_STATE.flatLens8 = lens;
            LEX_STATE.flatCodes32 = codes;
            LEX_STATE.flatDualSub8 = duals;
            LEX_STATE.flatArenaU8 = arena;
          }
          function lookupFlatStem(w) {
            /* @dqf:L228 [= MESH] */
            var len = (w ? w.length : 0);
            if ((((len === 0) || (len > 255)) || (LEX_STATE.flatCount === 0))) {
              return (-1);
            }
            var mask = LEX_STATE.flatMask;
            var flatCodes32 = LEX_STATE.flatCodes32;
            var flatLens8 = LEX_STATE.flatLens8;
            var flatOffsets32 = LEX_STATE.flatOffsets32;
            var flatArenaU8 = LEX_STATE.flatArenaU8;
            var slot = (fnv1aStemAscii(w) & mask);
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while (true) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.kinematic_lexicon: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              var code = flatCodes32[slot];
              if ((code === (-1))) {
                return (-1);
              }
              if ((flatLens8[slot] === len)) {
                var off = flatOffsets32[slot];
                var eq = true;
                for (var i = 0; i < len; i++) {
                  if ((flatArenaU8[(off + i)] !== (w.charCodeAt(i) & 255))) {
                    eq = false;
                    break;
                  }
                }
                if (eq) {
                  return code;
                }
              }
              slot = ((slot + 1) & mask);
            }
            return (-1);
          }
          function packFlatTrie(frameIn) {
            /* @dqf:L263 [= MESH] */
            if ((LEX_STATE.flatCount !== Object.keys(LEX_STATE.stems).length)) {
              rebuildFlatStemTable();
            }
            return { "format": "dqf.lexicon.flat_v1", "stemCount": LEX_STATE.flatCount, "capacity": ((LEX_STATE.flatMask > 0) ? (LEX_STATE.flatMask + 1) : 0), "arenaBytes": LEX_STATE.flatArenaU8.length, "offsets": new Int32Array(LEX_STATE.flatOffsets32), "lens": new Uint8Array(LEX_STATE.flatLens8), "codes": new Int32Array(LEX_STATE.flatCodes32), "dualSub": new Uint8Array(LEX_STATE.flatDualSub8), "arena": new Uint8Array(LEX_STATE.flatArenaU8) };
          }
          function loadFlatTrie(flatObj) {
            /* @dqf:L271 [= MESH] */
            if (((((!flatObj) || (flatObj.format !== "dqf.lexicon.flat_v1")) || (!flatObj.codes)) || (!flatObj.arena))) {
              throw new Error("Invalid dqf.lexicon.flat_v1 binary stem table.");
            }
            var cap = flatObj.codes.length;
            if (((cap < 2) || ((cap & (cap - 1)) !== 0))) {
              throw new Error("dqf.lexicon.flat_v1 capacity must be a power of 2.");
            }
            LEX_STATE.flatMask = (cap - 1);
            LEX_STATE.flatCount = cleanZero(Math.trunc((flatObj.stemCount || 0)));
            LEX_STATE.flatOffsets32 = new Int32Array(flatObj.offsets);
            LEX_STATE.flatLens8 = new Uint8Array(flatObj.lens);
            LEX_STATE.flatCodes32 = new Int32Array(flatObj.codes);
            LEX_STATE.flatDualSub8 = new Uint8Array(flatObj.dualSub);
            LEX_STATE.flatArenaU8 = new Uint8Array(flatObj.arena);
            var nextStems = Object.create(null);
            var nextDual = Object.create(null);
            for (var s = 0; s < cap; s++) {
              var code = LEX_STATE.flatCodes32[s];
              if ((code === (-1))) {
                continue;
              }
              var off = LEX_STATE.flatOffsets32[s];
              var len = LEX_STATE.flatLens8[s];
              var chars = "";
              for (var i = 0; i < len; i++) {
                chars += String.fromCharCode(LEX_STATE.flatArenaU8[(off + i)]);
              }
              nextStems[chars] = code;
              if ((LEX_STATE.flatDualSub8[s] !== 255)) {
                nextDual[chars] = LEX_STATE.flatDualSub8[s];
              }
            }
            LEX_STATE.stems = nextStems;
            LEX_STATE.dualVerbSub = nextDual;
            return stats();
          }
          function mergeStemEntry(w, spec, fromOverlay) {
            /* @dqf:L310 [= MESH] */
            if ((!w)) {
              return;
            }
            var stems = LEX_STATE.stems;
            var dualVerbSub = LEX_STATE.dualVerbSub;
            var coreLocked = LEX_STATE.coreLocked;
            if ((fromOverlay && coreLocked[w])) {
              return;
            }
            var tap = (spec.tap & 7);
            var nOp = (spec.nounOp & 15);
            var vOp = (spec.verbOp & 15);
            var mot = (spec.motionId & 31);
            var sub = (spec.subRole & 7);
            var topo = (spec.topoMask & 255);
            var cast = (spec.castFlag & 3);
            if ((stems[w] === undefined)) {
              stems[w] = packDesc(spec);
              if ((tap === TAP_DUAL)) {
                dualVerbSub[w] = ((spec.verbSub !== undefined) ? (spec.verbSub & 7) : sub);
              }
              return;
            }
            if ((((tap === TAP_MOD) || (tap === TAP_PHATIC)) || (tap === TAP_CONN))) {
              return;
            }
            var prev = unpackDesc(stems[w]);
            if ((((prev.tap === TAP_MOD) || (prev.tap === TAP_PHATIC)) || (prev.tap === TAP_CONN))) {
              stems[w] = packDesc(spec);
              if ((tap === TAP_DUAL)) {
                dualVerbSub[w] = ((spec.verbSub !== undefined) ? (spec.verbSub & 7) : sub);
              }
              return;
            }
            if ((((prev.tap === TAP_NOUN) && (tap === TAP_VERB)) && (vOp >= 11))) {
              dualVerbSub[w] = sub;
              stems[w] = packDesc({ "tap": TAP_DUAL, "nounOp": prev.nounOp, "verbOp": vOp, "motionId": (mot || prev.motionId), "subRole": prev.subRole, "topoMask": (prev.topoMask | topo), "castFlag": (prev.castFlag || cast) });
              return;
            }
            if ((((prev.tap === TAP_VERB) && (tap === TAP_NOUN)) && (nOp >= 1))) {
              dualVerbSub[w] = prev.subRole;
              stems[w] = packDesc({ "tap": TAP_DUAL, "nounOp": nOp, "verbOp": prev.verbOp, "motionId": (prev.motionId || mot), "subRole": sub, "topoMask": (prev.topoMask | topo), "castFlag": (cast || prev.castFlag) });
              return;
            }
            if ((tap === TAP_DUAL)) {
              stems[w] = packDesc({ "tap": TAP_DUAL, "nounOp": (nOp || prev.nounOp), "verbOp": (vOp || prev.verbOp), "motionId": (mot || prev.motionId), "subRole": sub, "topoMask": (prev.topoMask | topo), "castFlag": (cast || prev.castFlag) });
              if ((spec.verbSub !== undefined)) {
                dualVerbSub[w] = (spec.verbSub & 7);
              }
              return;
            }
            stems[w] = packDesc({ "tap": prev.tap, "nounOp": (prev.nounOp || nOp), "verbOp": (prev.verbOp || vOp), "motionId": (prev.motionId || mot), "subRole": prev.subRole, "topoMask": (prev.topoMask | topo), "castFlag": (prev.castFlag || cast) });
          }
          function loadBuiltInCore(frameIn) {
            /* @dqf:L366 [= MESH] */
            var core = (DQF.getData ? DQF.getData("data.kinematic_lexicon") : null);
            if ((!core)) {
              throw new Error("dqf.kinematic_lexicon: missing data.kinematic_lexicon Native Pack.");
            }
            var nextStems = Object.create(null);
            var nextDual = Object.create(null);
            var nextLocked = Object.create(null);
            var nextPhrasals = Object.create(null);
            var nextIrreg = Object.create(null);
            var sKeys = Object.keys(core.stems);
            for (var i = 0; i < sKeys.length; i++) {
              var sk = sKeys[i];
              nextStems[sk] = ((core.stems[sk]) | 0);
              nextLocked[sk] = 1;
            }
            var dKeys = Object.keys(core.dualVerbSub);
            for (var d = 0; d < dKeys.length; d++) {
              var dk = dKeys[d];
              nextDual[dk] = ((core.dualVerbSub[dk]) | 0);
            }
            var pKeys = Object.keys(core.phrasals);
            for (var p = 0; p < pKeys.length; p++) {
              var pk = pKeys[p];
              nextPhrasals[pk] = ((core.phrasals[pk]) | 0);
            }
            var iKeys = Object.keys(core.irregulars);
            for (var r = 0; r < iKeys.length; r++) {
              var ik = iKeys[r];
              nextIrreg[ik] = core.irregulars[ik];
            }
            LEX_STATE.stems = nextStems;
            LEX_STATE.dualVerbSub = nextDual;
            LEX_STATE.coreLocked = nextLocked;
            LEX_STATE.phrasals = nextPhrasals;
            LEX_STATE.irregulars = nextIrreg;
            rebuildFlatStemTable();
          }
          function hasSibilantEsSuffix(lw) {
            /* @dqf:L406 [= MESH] */
            if ((lw.length <= 4)) {
              return false;
            }
            var t3 = lw.slice((-3));
            if (((t3 === "xes") || (t3 === "zes"))) {
              return true;
            }
            var t4 = lw.slice((-4));
            return (((t4 === "shes") || (t4 === "ches")) || (t4 === "sses"));
          }
          function resolveStem(rawLw) {
            /* @dqf:L419 [= MESH] */
            var lw = foldAscii(String((rawLw || "")).toLowerCase());
            if ((!lw)) {
              return { "stem": "", "code": (-1), "inflectedVerb": false, "pluralNoun": false };
            }
            var irregulars = LEX_STATE.irregulars;
            if (irregulars[lw]) {
              var ir = irregulars[lw];
              var irCode = lookupFlatStem(ir);
              if ((irCode !== (-1))) {
                return { "stem": ir, "code": irCode, "inflectedVerb": (ir !== lw), "pluralNoun": false };
              }
              return { "stem": ir, "code": (-1), "inflectedVerb": (ir !== lw), "pluralNoun": false };
            }
            var directCode = lookupFlatStem(lw);
            if ((directCode !== (-1))) {
              return { "stem": lw, "code": directCode, "inflectedVerb": false, "pluralNoun": false };
            }
            if (((lw.length > 4) && (lw.slice((-3)) === "ing"))) {
              var b1 = lw.slice(0, (-3));
              var cB1 = lookupFlatStem(b1);
              if ((cB1 !== (-1))) {
                return { "stem": b1, "code": cB1, "inflectedVerb": true, "pluralNoun": false };
              }
              var cB1e = lookupFlatStem((b1 + "e"));
              if ((cB1e !== (-1))) {
                return { "stem": (b1 + "e"), "code": cB1e, "inflectedVerb": true, "pluralNoun": false };
              }
              if (((b1.length > 2) && (b1.charAt((b1.length - 1)) === b1.charAt((b1.length - 2))))) {
                var cB1d = lookupFlatStem(b1.slice(0, (-1)));
                if ((cB1d !== (-1))) {
                  return { "stem": b1.slice(0, (-1)), "code": cB1d, "inflectedVerb": true, "pluralNoun": false };
                }
              }
            }
            if (((lw.length > 3) && (lw.slice((-2)) === "ed"))) {
              var b2 = lw.slice(0, (-2));
              var cB2 = lookupFlatStem(b2);
              if ((cB2 !== (-1))) {
                return { "stem": b2, "code": cB2, "inflectedVerb": true, "pluralNoun": false };
              }
              var cEd1 = lookupFlatStem(lw.slice(0, (-1)));
              if ((cEd1 !== (-1))) {
                return { "stem": lw.slice(0, (-1)), "code": cEd1, "inflectedVerb": true, "pluralNoun": false };
              }
              if ((b2.slice((-1)) === "i")) {
                var cB2y = lookupFlatStem((b2.slice(0, (-1)) + "y"));
                if ((cB2y !== (-1))) {
                  return { "stem": (b2.slice(0, (-1)) + "y"), "code": cB2y, "inflectedVerb": true, "pluralNoun": false };
                }
              }
              if (((b2.length > 2) && (b2.charAt((b2.length - 1)) === b2.charAt((b2.length - 2))))) {
                var cB2d = lookupFlatStem(b2.slice(0, (-1)));
                if ((cB2d !== (-1))) {
                  return { "stem": b2.slice(0, (-1)), "code": cB2d, "inflectedVerb": true, "pluralNoun": false };
                }
              }
            }
            if (((lw.length > 4) && (lw.slice((-3)) === "ies"))) {
              var yStem = (lw.slice(0, (-3)) + "y");
              var cYs = lookupFlatStem(yStem);
              if ((cYs !== (-1))) {
                return { "stem": yStem, "code": cYs, "inflectedVerb": false, "pluralNoun": true };
              }
            }
            var sibilantEs = hasSibilantEsSuffix(lw);
            if (((((!sibilantEs) && (lw.length > 3)) && (lw.slice((-1)) === "s")) && (lw.slice((-2)) !== "ss"))) {
              var sStem0 = lw.slice(0, (-1));
              var cS0 = lookupFlatStem(sStem0);
              if ((cS0 !== (-1))) {
                return { "stem": sStem0, "code": cS0, "inflectedVerb": false, "pluralNoun": true };
              }
            }
            if (((lw.length > 4) && (lw.slice((-2)) === "es"))) {
              var esStem = lw.slice(0, (-2));
              var cEs = lookupFlatStem(esStem);
              if ((cEs !== (-1))) {
                return { "stem": esStem, "code": cEs, "inflectedVerb": false, "pluralNoun": true };
              }
            }
            if (((sibilantEs && (lw.length > 3)) && (lw.slice((-1)) === "s"))) {
              var sStem1 = lw.slice(0, (-1));
              if ((LEX_STATE.stems[sStem1] !== undefined)) {
                return { "stem": sStem1, "code": LEX_STATE.stems[sStem1], "inflectedVerb": false, "pluralNoun": true };
              }
            }
            return { "stem": lw, "code": (-1), "inflectedVerb": false, "pluralNoun": false };
          }
          function resolveCompositional(rawLw) {
            /* @dqf:L509 [= MESH] */
            var lw = foldAscii(String((rawLw || "")).toLowerCase());
            var direct = resolveStem(lw);
            if ((direct.code >= 0)) {
              return direct;
            }
            if ((lw.indexOf("-") > 0)) {
              var parts = lw.split("-");
              var head = parts[(parts.length - 1)];
              if ((head && (head.length >= 3))) {
                var hRes = resolveStem(head);
                if ((hRes.code >= 0)) {
                  return hRes;
                }
              }
            }
            var invPrefixes = ["un", "de", "dis"];
            for (var pi = 0; pi < invPrefixes.length; pi++) {
              var pfx = invPrefixes[pi];
              if (((lw.length >= (pfx.length + 4)) && (lw.slice(0, pfx.length) === pfx))) {
                var base = resolveStem(lw.slice(pfx.length));
                if ((base.code >= 0)) {
                  var d = unpackDesc(base.code);
                  if ((((d.verbOp === 11) || (d.verbOp === 12)) || (d.tap === TAP_DUAL))) {
                    return { "stem": lw, "inflectedVerb": base.inflectedVerb, "pluralNoun": false, "code": packDesc({ "tap": TAP_VERB, "nounOp": 0, "verbOp": ((pfx === "un") ? 13 : 15), "motionId": ((pfx === "un") ? 11 : 16), "subRole": 3, "topoMask": d.topoMask, "castFlag": 0 }) };
                  }
                }
              }
            }
            if (((lw.length >= 6) && (lw.slice(0, 2) === "re"))) {
              var rBase = resolveStem(lw.slice(2));
              if ((rBase.code >= 0)) {
                return rBase;
              }
            }
            if (((lw.length >= 8) && (lw.slice(0, 4) === "over"))) {
              var oBase = resolveStem(lw.slice(4));
              if ((oBase.code >= 0)) {
                var od = unpackDesc(oBase.code);
                od.topoMask = (od.topoMask | (TOPO_CLAMP | TOPO_HAZARD));
                return { "stem": lw, "code": packDesc(od), "inflectedVerb": oBase.inflectedVerb, "pluralNoun": oBase.pluralNoun };
              }
            }
            if (((lw.length >= 6) && (lw.slice(0, 2) === "co"))) {
              var cBase = resolveStem(lw.slice(2));
              if ((cBase.code >= 0)) {
                var cd = unpackDesc(cBase.code);
                cd.topoMask = (cd.topoMask | TOPO_RESON);
                return { "stem": lw, "code": packDesc(cd), "inflectedVerb": cBase.inflectedVerb, "pluralNoun": cBase.pluralNoun };
              }
            }
            return direct;
          }
          function subRoleLabel(opId, subIdx) {
            /* @dqf:L564 [= MESH] */
            var list = SUBROLE_TABLE[opId];
            if (((!list) || (!list.length))) {
              return "state_anchor";
            }
            return list[((subIdx < list.length) ? subIdx : 0)];
          }
          function reverseGloss(opId, subIdx) {
            /* @dqf:L573 [= MESH] */
            var list = REVERSE_GLOSS[opId];
            if (((!list) || (!list.length))) {
              return "node";
            }
            return list[((subIdx < list.length) ? subIdx : 0)];
          }
          function classifyInContext(prevLw, curLw, nextLw, ctx) {
            /* @dqf:L582 [= MESH] */
            var opts = (ctx || {});
            var pLw = foldAscii(String((prevLw || "")).toLowerCase());
            var cLw = foldAscii(String((curLw || "")).toLowerCase());
            var nLw = foldAscii(String((nextLw || "")).toLowerCase());
            var inNP = Boolean((((opts.inNounPhrase || opts.prevWasPoss) || DETERMINER_SET[pLw]) || (opts.hasPendingMod && (!opts.passiveAux))));
            if (((!inNP) && nLw)) {
              var baseCur = resolveStem(cLw);
              var candStem = (baseCur.stem || cLw);
              var phKey = ((candStem + "_") + nLw);
              if ((LEX_STATE.phrasals[phKey] !== undefined)) {
                var phD = unpackDesc(LEX_STATE.phrasals[phKey]);
                return { "matched": true, "consumedNext": true, "kind": "verb", "op": phD.verbOp, "subRole": phD.subRole, "label": subRoleLabel(phD.verbOp, phD.subRole), "motionId": phD.motionId, "topoMask": phD.topoMask, "castFlag": (phD.castFlag || 0), "tap": TAP_VERB };
              }
            }
            var res = resolveCompositional(cLw);
            if ((res.code < 0)) {
              return { "matched": false };
            }
            var d = unpackDesc(res.code);
            if ((((d.tap === TAP_MOD) || (d.tap === TAP_PHATIC)) || (d.tap === TAP_CONN))) {
              return { "matched": true, "consumedNext": false, "kind": ((d.tap === TAP_MOD) ? "mod" : ((d.tap === TAP_PHATIC) ? "phatic" : "conn")), "op": 0, "subRole": 0, "label": "", "motionId": 0, "topoMask": d.topoMask, "castFlag": d.castFlag, "tap": d.tap };
            }
            var chooseVerb = (d.tap === TAP_VERB);
            if ((d.tap === TAP_VERB)) {
              if ((inNP && (!res.inflectedVerb))) {
                return { "matched": false };
              }
            } else if ((d.tap === TAP_DUAL)) {
              var nounVotes = 0;
              var verbVotes = 0;
              if (inNP) {
                nounVotes += 4;
              }
              if ((opts.prevWasPoss || DETERMINER_SET[pLw])) {
                nounVotes += 3;
              }
              if ((PREP_NON_TO[pLw] && (!res.inflectedVerb))) {
                nounVotes += 3;
              }
              if ((FINITE_AUX_NEXT[nLw] || opts.nextIsVerb)) {
                nounVotes += 3;
              }
              if (((((opts.clauseHasVerb && (!MODAL_OR_INF_SET[pLw])) && (!opts.passiveAux)) && (!res.inflectedVerb)) && (!opts.afterConj))) {
                nounVotes += 2;
              }
              if (MODAL_OR_INF_SET[pLw]) {
                verbVotes += 5;
              }
              if ((opts.atClauseStart && (!DETERMINER_SET[nLw]))) {
                verbVotes += 2;
              }
              if (((!inNP) && (DETERMINER_SET[nLw] || opts.nextStartsArg))) {
                verbVotes += 3;
              }
              if ((res.inflectedVerb && (!inNP))) {
                verbVotes += 3;
              }
              if (((((!inNP) && opts.subjectSeen) && (!opts.clauseHasVerb)) && (!PREP_NON_TO[pLw]))) {
                verbVotes += 3;
              }
              if ((((!inNP) && opts.afterConj) && ((DETERMINER_SET[nLw] || opts.nextStartsArg) || res.inflectedVerb))) {
                verbVotes += 3;
              }
              chooseVerb = (verbVotes > nounVotes);
            }
            if ((chooseVerb && (d.verbOp >= 11))) {
              var vSub = (((d.tap === TAP_DUAL) && (LEX_STATE.dualVerbSub[res.stem] !== undefined)) ? LEX_STATE.dualVerbSub[res.stem] : d.subRole);
              return { "matched": true, "consumedNext": false, "kind": "verb", "op": d.verbOp, "subRole": vSub, "label": subRoleLabel(d.verbOp, vSub), "motionId": d.motionId, "topoMask": d.topoMask, "castFlag": d.castFlag, "tap": TAP_VERB, "pluralNoun": false, "inflectedVerb": Boolean(res.inflectedVerb) };
            }
            return { "matched": true, "consumedNext": false, "kind": "noun", "op": (d.nounOp || 3), "subRole": d.subRole, "label": subRoleLabel((d.nounOp || 3), d.subRole), "motionId": d.motionId, "topoMask": d.topoMask, "castFlag": d.castFlag, "tap": TAP_NOUN, "pluralNoun": Boolean(res.pluralNoun), "inflectedVerb": Boolean(res.inflectedVerb) };
          }
          function applyRawTable(tableObj, allowCoreOverride) {
            /* @dqf:L656 [= MESH] */
            if (((!tableObj) || ((typeof (tableObj)) !== "object"))) {
              return;
            }
            var fromOverlay = (!allowCoreOverride);
            var stems = LEX_STATE.stems;
            var coreLocked = LEX_STATE.coreLocked;
            if ((tableObj.stems && ((typeof (tableObj.stems)) === "object"))) {
              var sKeys = Object.keys(tableObj.stems);
              for (var i = 0; i < sKeys.length; i++) {
                var k = foldAscii(sKeys[i].toLowerCase().trim());
                var val = tableObj.stems[sKeys[i]];
                if ((!k)) {
                  continue;
                }
                if (((fromOverlay && (k.length > 4)) && (k.slice((-3)) === "ing"))) {
                  var gBase = k.slice(0, (-3));
                  if (((coreLocked[gBase] || coreLocked[(gBase + "e")]) || (((gBase.length > 2) && (gBase.charAt((gBase.length - 1)) === gBase.charAt((gBase.length - 2)))) && coreLocked[gBase.slice(0, (-1))]))) {
                    continue;
                  }
                }
                var specObj = (((typeof (val)) === "number") ? unpackDesc(((val) | 0)) : val);
                var existed = (stems[k] !== undefined);
                mergeStemEntry(k, specObj, fromOverlay);
                if (((!existed) && (stems[k] !== undefined))) {
                  LEX_STATE.customOverlayCount = (LEX_STATE.customOverlayCount + 1);
                }
              }
            }
            if ((tableObj.phrasals && ((typeof (tableObj.phrasals)) === "object"))) {
              var pKeys = Object.keys(tableObj.phrasals);
              for (var p = 0; p < pKeys.length; p++) {
                var pk = foldAscii(pKeys[p].toLowerCase().trim());
                var pv = tableObj.phrasals[pKeys[p]];
                if (pk) {
                  LEX_STATE.phrasals[pk] = (((typeof (pv)) === "number") ? ((pv) | 0) : packDesc(pv));
                }
              }
            }
            if ((tableObj.irregulars && ((typeof (tableObj.irregulars)) === "object"))) {
              var iKeys = Object.keys(tableObj.irregulars);
              for (var r = 0; r < iKeys.length; r++) {
                var ik = foldAscii(iKeys[r].toLowerCase().trim());
                if (ik) {
                  LEX_STATE.irregulars[ik] = foldAscii(String(tableObj.irregulars[iKeys[r]]).toLowerCase().trim());
                }
              }
            }
            rebuildFlatStemTable();
          }
          function getAtlasPacks(frameIn) {
            /* @dqf:L708 [= MESH] */
            var activeAtlas = LEX_STATE.activeAtlas;
            if (((!activeAtlas) || (!activeAtlas.packs))) {
              return [];
            }
            var order = (Array.isArray(activeAtlas.packOrder) ? activeAtlas.packOrder : Object.keys(activeAtlas.packs));
            var out = [];
            for (var i = 0; i < order.length; i++) {
              var pid = order[i];
              var pk = activeAtlas.packs[pid];
              if ((!pk)) {
                continue;
              }
              out.push({ "id": pid, "title": (pk.title || pid), "category": (pk.category || "domain"), "description": (pk.description || ""), "stemCount": (pk.stems ? Object.keys(pk.stems).length : 0), "phrasalCount": (pk.phrasals ? Object.keys(pk.phrasals).length : 0), "irregularCount": (pk.irregulars ? Object.keys(pk.irregulars).length : 0), "enabled": Boolean(LEX_STATE.enabledAtlasPacks[pid]) });
            }
            return out;
          }
          function stats(frameIn) {
            /* @dqf:L727 [= MESH] */
            var ap = getAtlasPacks();
            var enabledCnt = 0;
            for (var i = 0; i < ap.length; i++) {
              if (ap[i].enabled) {
                enabledCnt += 1;
              }
            }
            var activeAtlas = LEX_STATE.activeAtlas;
            return { "stemCount": Object.keys(LEX_STATE.stems).length, "phrasalCount": Object.keys(LEX_STATE.phrasals).length, "irregularCount": Object.keys(LEX_STATE.irregulars).length, "customOverlayCount": LEX_STATE.customOverlayCount, "hasAtlas": (activeAtlas !== null), "atlasTitle": (activeAtlas ? (activeAtlas.title || "DQF Master Lexicon Atlas") : ""), "atlasTotalPacks": ap.length, "atlasEnabledPacks": enabledCnt };
          }
          function rebuildFromActiveAtlas(frameIn) {
            /* @dqf:L740 [= MESH] */
            LEX_STATE.customOverlayCount = 0;
            loadBuiltInCore();
            var activeAtlas = LEX_STATE.activeAtlas;
            if ((activeAtlas && activeAtlas.packs)) {
              var order = (Array.isArray(activeAtlas.packOrder) ? activeAtlas.packOrder : Object.keys(activeAtlas.packs));
              for (var i = 0; i < order.length; i++) {
                var pid = order[i];
                if ((LEX_STATE.enabledAtlasPacks[pid] && activeAtlas.packs[pid])) {
                  applyRawTable(activeAtlas.packs[pid], false);
                }
              }
            }
            return stats();
          }
          function setAtlasPacks(packIdsArray) {
            /* @dqf:L757 [= MESH] */
            var activeAtlas = LEX_STATE.activeAtlas;
            if (((!activeAtlas) || (!activeAtlas.packs))) {
              return stats();
            }
            var nextEn = Object.create(null);
            var arr = (Array.isArray(packIdsArray) ? packIdsArray : []);
            for (var i = 0; i < arr.length; i++) {
              var pid = String((arr[i] || ""));
              if (activeAtlas.packs[pid]) {
                nextEn[pid] = 1;
              }
            }
            LEX_STATE.enabledAtlasPacks = nextEn;
            return rebuildFromActiveAtlas();
          }
          function exportExternalBundle(frameIn) {
            /* @dqf:L775 [= MESH] */
            var payload = { "format": "dqf.kinematic_lexicon.v1", "stems": LEX_STATE.stems, "phrasals": LEX_STATE.phrasals, "irregulars": LEX_STATE.irregulars };
            var bEnc = lz62Port.encode;
            if (((typeof (bEnc)) === "function")) {
              return bEnc(payload);
            }
            return payload;
          }
          function loadExternalBundle(bundleOrObj, mergeMode, optEnabledPacks) {
            /* @dqf:L785 [= MESH] */
            var data = bundleOrObj;
            var bOps = lz62Port.ops;
            if ((((((data && ((typeof (data)) === "object")) && ((data.v === 1) || (data.v === 2))) && (data.t !== undefined)) && bOps) && ((typeof (bOps.unpack)) === "function"))) {
              data = bOps.unpack(data).value;
            }
            if ((((data && ((typeof (data)) === "object")) && data.packs) && ((typeof (data.packs)) === "object"))) {
              LEX_STATE.activeAtlas = data;
              var initIds = (Array.isArray(optEnabledPacks) ? optEnabledPacks : (Array.isArray(data.defaultPacks) ? data.defaultPacks : Object.keys(data.packs)));
              return setAtlasPacks(initIds);
            }
            if ((((!data) || ((typeof (data)) !== "object")) || (!data.stems))) {
              throw new Error("Invalid external DQF lexicon JSON (expected stems or packs table).");
            }
            if ((!mergeMode)) {
              LEX_STATE.activeAtlas = null;
              LEX_STATE.enabledAtlasPacks = Object.create(null);
              LEX_STATE.stems = Object.create(null);
              LEX_STATE.dualVerbSub = Object.create(null);
              LEX_STATE.coreLocked = Object.create(null);
              LEX_STATE.phrasals = Object.create(null);
              LEX_STATE.irregulars = Object.create(null);
              LEX_STATE.customOverlayCount = 0;
            }
            applyRawTable(data, true);
            return stats();
          }
          function resetToBuiltIn(frameIn) {
            /* @dqf:L814 [= MESH] */
            LEX_STATE.activeAtlas = null;
            LEX_STATE.enabledAtlasPacks = Object.create(null);
            LEX_STATE.customOverlayCount = 0;
            loadBuiltInCore();
            return stats();
          }
          loadBuiltInCore();
          function verifyCompiledBrick() {
            var sample = { "tap": TAP_DUAL, "nounOp": 4, "verbOp": 15, "motionId": 5, "subRole": 2, "topoMask": (TOPO_CLAMP | TOPO_HAZARD), "castFlag": CAST_RIVAL };
            var packed = packDesc(sample);
            var unp = unpackDesc(packed);
            if (!((!(((((((unp.tap !== sample.tap) || (unp.nounOp !== 4)) || (unp.verbOp !== 15)) || (unp.motionId !== 5)) || (unp.subRole !== 2)) || (unp.topoMask !== 12)) || (unp.castFlag !== 3))))) return false;
            var st = stats();
            if (!((!(((st.stemCount < 1100) || (st.phrasalCount < 80)) || (st.irregularCount < 100))))) return false;
            var flatSnap = packFlatTrie();
            if (!((!(((flatSnap.stemCount !== st.stemCount) || (lookupFlatStem("valve") !== LEX_STATE.stems.valve)) || (lookupFlatStem("__nonexistent_dqf_stem__") !== (-1)))))) return false;
            var ph = classifyInContext("to", "bleed", "off", {});
            var td = classifyInContext("to", "touch", "down", {});
            if (!((!((((!ph.matched) || (!ph.consumedNext)) || (ph.op !== 15)) || (ph.motionId !== 13))))) return false;
            if (!((!((((!td.matched) || (!td.consumedNext)) || (td.op !== 11)) || (td.motionId !== 1))))) return false;
            var asNoun = classifyInContext("the", "clamp", "of", {});
            var asVerb = classifyInContext("to", "clamp", "the", {});
            var impOpen = classifyInContext("", "open", "the", { "atClauseStart": true });
            var recObj = classifyInContext("writing", "records", "to", { "clauseHasVerb": true });
            var bendNP = classifyInContext("mountain", "bend", "while", { "inNounPhrase": true });
            var drainN = classifyInContext("open", "drain", "and", { "inNounPhrase": true });
            var drainV = classifyInContext("valves", "drain", "heat", { "subjectSeen": true, "clauseHasVerb": false, "nextStartsArg": true });
            if (!((!((asNoun.kind !== "noun") || (asNoun.op !== 4))))) return false;
            if (!((!((asVerb.kind !== "verb") || (asVerb.op !== 15))))) return false;
            if (!((!(((impOpen.kind !== "verb") || (impOpen.op !== 13)) || (impOpen.subRole !== 3))))) return false;
            if (!((!((recObj.kind !== "noun") || (recObj.op !== 3))))) return false;
            if (!((!((bendNP.kind !== "noun") || (bendNP.op !== 4))))) return false;
            if (!((!(((drainN.kind !== "noun") || (drainN.op !== 10)) || (drainN.subRole !== 0))))) return false;
            if (!((!(((drainV.kind !== "verb") || (drainV.op !== 15)) || (drainV.subRole !== 2))))) return false;
            var comp = classifyInContext("the", "spool-valve", "at", {});
            var prefUn = classifyInContext("to", "unweld", "the", {});
            var prefDe = classifyInContext("to", "deconstruct", "the", {});
            var directUnc = classifyInContext("to", "uncouple", "the", {});
            if (!((!(((!comp.matched) || (comp.op !== 4)) || (comp.subRole !== 2))))) return false;
            if (!((!((((!prefUn.matched) || (prefUn.kind !== "verb")) || (prefUn.op !== 13)) || (prefUn.motionId !== 11))))) return false;
            if (!((!((((!prefDe.matched) || (prefDe.kind !== "verb")) || (prefDe.op !== 15)) || (prefDe.motionId !== 16))))) return false;
            if (!((!((((!directUnc.matched) || (directUnc.kind !== "verb")) || (directUnc.op !== 15)) || (directUnc.motionId !== 16))))) return false;
            if (!((!((resolveStem("lit").stem !== "light") || (resolveStem("rode").stem !== "ride"))))) return false;
            if ((!st.hasAtlas)) {
              var miniAtlas = { "format": "dqf.kinematic_lexicon.atlas.v1", "packOrder": ["p_chem", "p_scifi"], "defaultPacks": ["p_chem"], "packs": { "p_chem": { "title": "Chem", "stems": { "__test_enantiomer__": packDesc({ "tap": TAP_NOUN, "nounOp": 2, "subRole": 0 }) } }, "p_scifi": { "title": "SciFi", "stems": { "__test_hyperdrive__": packDesc({ "tap": TAP_NOUN, "nounOp": 3, "subRole": 2 }) } } } };
              loadExternalBundle(miniAtlas, true);
              if (((resolveStem("__test_enantiomer__").code < 0) || (resolveStem("__test_hyperdrive__").code >= 0))) {
                resetToBuiltIn();
                if (!(false)) return false;
              }
              setAtlasPacks(["p_scifi"]);
              if (((resolveStem("__test_enantiomer__").code >= 0) || (resolveStem("__test_hyperdrive__").code < 0))) {
                resetToBuiltIn();
                if (!(false)) return false;
              }
              resetToBuiltIn();
              if (!((!(stats().stemCount !== st.stemCount)))) return false;
            }
            if ((lz62Port.ops && (!stats().hasAtlas))) {
              var bnd = exportExternalBundle();
              var beforeCnt = st.stemCount;
              loadExternalBundle(bnd, true);
              if (!((!(stats().stemCount !== beforeCnt)))) return false;
              LEX_STATE.customOverlayCount = 0;
            }
            return true;
          }
          var _opsObj = {
            TAP_NOUN: TAP_NOUN,
            TAP_CONN: TAP_CONN,
            TAP_MOD: TAP_MOD,
            TAP_VERB: TAP_VERB,
            TAP_DUAL: TAP_DUAL,
            TAP_PHATIC: TAP_PHATIC,
            TOPO_STEALTH: TOPO_STEALTH,
            TOPO_TRANSIT: TOPO_TRANSIT,
            TOPO_HAZARD: TOPO_HAZARD,
            TOPO_CLAMP: TOPO_CLAMP,
            TOPO_PURSUIT: TOPO_PURSUIT,
            TOPO_RESON: TOPO_RESON,
            TOPO_DRAIN: TOPO_DRAIN,
            TOPO_RUPTURE: TOPO_RUPTURE,
            SUBROLE_TABLE: SUBROLE_TABLE,
            REVERSE_GLOSS: REVERSE_GLOSS,
            lookupFlatStem: lookupFlatStem,
            packFlatTrie: packFlatTrie,
            loadFlatTrie: loadFlatTrie,
            resolveStem: resolveStem,
            resolveCompositional: resolveCompositional,
            subRoleLabel: subRoleLabel,
            reverseGloss: reverseGloss,
            classifyInContext: classifyInContext,
            stats: stats,
            encode: packDesc,
            decode: unpackDesc,
            atlasPacks: getAtlasPacks,
            setAtlasPacks: setAtlasPacks,
            exportBundle: exportExternalBundle,
            loadBundle: loadExternalBundle,
            resetBuiltIn: resetToBuiltIn
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: packDesc,
            decode: unpackDesc,
            TAP_NOUN: TAP_NOUN,
            TAP_CONN: TAP_CONN,
            TAP_MOD: TAP_MOD,
            TAP_VERB: TAP_VERB,
            TAP_DUAL: TAP_DUAL,
            TAP_PHATIC: TAP_PHATIC,
            TOPO_STEALTH: TOPO_STEALTH,
            TOPO_TRANSIT: TOPO_TRANSIT,
            TOPO_HAZARD: TOPO_HAZARD,
            TOPO_CLAMP: TOPO_CLAMP,
            TOPO_PURSUIT: TOPO_PURSUIT,
            TOPO_RESON: TOPO_RESON,
            TOPO_DRAIN: TOPO_DRAIN,
            TOPO_RUPTURE: TOPO_RUPTURE,
            SUBROLE_TABLE: SUBROLE_TABLE,
            REVERSE_GLOSS: REVERSE_GLOSS,
            lookupFlatStem: lookupFlatStem,
            packFlatTrie: packFlatTrie,
            loadFlatTrie: loadFlatTrie,
            resolveStem: resolveStem,
            resolveCompositional: resolveCompositional,
            subRoleLabel: subRoleLabel,
            reverseGloss: reverseGloss,
            classifyInContext: classifyInContext,
            stats: stats,
            atlasPacks: getAtlasPacks,
            setAtlasPacks: setAtlasPacks,
            exportBundle: exportExternalBundle,
            loadBundle: loadExternalBundle,
            resetBuiltIn: resetToBuiltIn,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_kinematic_lexicon);
    })();

    return DQF;
  }

  install_kinematic_lexicon._dqfInstallId = "install_kinematic_lexicon";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_kinematic_lexicon);
  }
  if (root && root.DQF) {
    root.DQF.install_kinematic_lexicon = install_kinematic_lexicon;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_kinematic_lexicon: install_kinematic_lexicon };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
