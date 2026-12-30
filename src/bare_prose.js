/* @dqf-generated-from src/dqf/bare_prose.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/bare_prose.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/bare_prose.cart.dqf
 * Bricks (1): dqf.bare_prose
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_bare_prose(DQF) {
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
        id: "dqf.bare_prose",
        kind: "codec",
        requires: ["wire.pack_bare_prose", "z2.p0_quadrature", "dqf.prng_weyl", "dqf.s20_damper"],
        optional: ["zint.uleb128", "dqf.kinematic_lexicon", "dqf.wire_ecc", "dqf.variation_gravity"],
        legacyAlias: "bareProse",
        pins: { in: "prose_spec", out: "z2_pair" },
        doc: {
          summary: "Zero-echo Bare (-7,5)% kinematic narrative & 10-profile conjugate *(2,-1)\\ Domain/Genre prose synthesizer.",
          in: "15-opcode kinematic token stream (or raw passage)",
          out: "zero-echo Vessel A..D narrative prose & re-skinned domain/genre sentences",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23", "S38", "S71"],
          guards: ["Guarantee zero source-stem lexical echo in Bare (-7,5)% mode while preserving exact 15-opcode + T0..T3 kinematic circuit topology.", "Consume 180-deg Chiral16-sealed data.bare_prose Native Pack with zero closures and zero regexes."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var packBare = ports["wire.pack_bare_prose"];
          var z2Port = ports["z2.p0_quadrature"];
          var prngPort = ports["dqf.prng_weyl"];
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
          var _optRef_vxPort = null;
          function _getOpt_vxPort() {
            if (_optRef_vxPort !== null) return _optRef_vxPort;
            _optRef_vxPort = ports.optional("dqf.variation_gravity");
            return _optRef_vxPort;
          }
          var vxPort = {
            get: _getOpt_vxPort,
            get ops() { var p = _getOpt_vxPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_vxPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_vxPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_vxPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_vxPort(); return p ? p.stepRev : null; }
          };
          var CIRCUITS = ["P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7"];
          var VESSELS = ["A", "B", "C", "D"];
          var TERMINALS = ["T0", "T1", "T2", "T3"];
          var MOTION_VERBS = ["", "anchor", "brace", "press", "block", "clamp", "slip", "bypass", "nudge", "pivot", "place", "uncover", "yield", "vent", "settle", "align", "decouple", "shield", "retain"];
          var PROSE_PROFILE_META = {"bare": {"id": "bare", "short": "Bare (-7,5)%", "title": "Zero-Spoiler Blind Riddle Prose"}, "riddle_vx1": {"id": "riddle_vx1", "short": "VX1 Riddle", "title": "Natural Conjugated Let-Ring Riddle (VX1)"}, "simple": {"id": "simple", "short": "Simple", "title": "Plain Everyday Physical Prose"}, "mech": {"id": "mech", "short": "Mechanical", "title": "Mechanical & Hydraulic Prose"}, "ece": {"id": "ece", "short": "Electrical", "title": "Electrical / DSP / FPGA Prose"}, "cs": {"id": "cs", "short": "Computer", "title": "Computer / Distributed Systems Prose"}, "chem": {"id": "chem", "short": "Chemistry", "title": "Chemical & Membrane Kinetics Prose"}, "nt": {"id": "nt", "short": "Number Theory", "title": "Algebraic Lattice & Modular Sieve Prose"}, "sci_fi": {"id": "sci_fi", "short": "Sci-Fi", "title": "Orbital & Cybernetic Narrative Prose"}, "fantasy": {"id": "fantasy", "short": "Fantasy", "title": "Mythic Citadel & Arcane Narrative Prose"}, "modern_adventure": {"id": "modern_adventure", "short": "Adventure", "title": "Modern Field Thriller Narrative Prose"}, "music": {"id": "music", "short": "Music", "title": "Harmonic & Studio Arrangement Prose"}, "layout": {"id": "layout", "short": "UI Layout", "title": "Responsive Cockpit & Drawer Layout Prose"}};
          var BP_CACHE = {"data": null};
          function getZintOps(frameIn) {
            /* @dqf:L68 [= MESH] */
            return zintPort.ops;
          }
          function getLexOps(frameIn) {
            /* @dqf:L73 [= MESH] */
            return lexPort.ops;
          }
          function getWireOps(frameIn) {
            /* @dqf:L78 [= MESH] */
            return wirePort.ops;
          }
          function getVxOps(frameIn) {
            /* @dqf:L83 [= MESH] */
            return vxPort.ops;
          }
          function cutBeforeSubordinateConjBp(mainClause) {
            /* @dqf:L88 [= MESH] */
            var conjs = ["where", "while", "when", "because", "although", "though", "which", "after", "before"];
            var low = mainClause.toLowerCase();
            var best = mainClause.length;
            for (var c = 0; c < conjs.length; c++) {
              var w = conjs[c];
              var pos = 0;
              var _wbCap_1 = 1048576, _wbCnt_1 = 0;
              while ((pos <= (low.length - w.length))) {
                if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                var idx = low.indexOf(w, pos);
                if ((idx < 0)) {
                  break;
                }
                var okL = ((idx === 0) || (!isWordCharJsBp(low.charCodeAt((idx - 1)))));
                var okR = (((idx + w.length) >= low.length) || (!isWordCharJsBp(low.charCodeAt((idx + w.length)))));
                if ((okL && okR)) {
                  if ((idx < best)) {
                    best = idx;
                  }
                  break;
                }
                pos = (idx + 1);
              }
            }
            var cut = mainClause.slice(0, best);
            return (cut || mainClause);
          }
          function hasNotBecauseButBp(rawText) {
            /* @dqf:L116 [= MESH] */
            var norm = collapseWsBp(String((rawText || ""))).toLowerCase();
            var i1 = norm.indexOf("not because");
            if ((i1 < 0)) {
              return false;
            }
            var i2 = norm.indexOf("but because", (i1 + 11));
            return (i2 > i1);
          }
          function endsWithQuestionBp(rawText) {
            /* @dqf:L127 [= MESH] */
            var s = String((rawText || ""));
            var j = (s.length - 1);
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while ((j >= 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var cc = s.charCodeAt(j);
              if (((((((cc <= 32) || (cc === 34)) || (cc === 39)) || (cc === 8221)) || (cc === 8217)) || (cc === 41))) {
                j -= 1;
              } else {
                break;
              }
            }
            return ((j >= 0) && (s.charCodeAt(j) === 63));
          }
          function hasSemiColonOrBangBp(rawText) {
            /* @dqf:L142 [= MESH] */
            var s = String((rawText || ""));
            return (((s.indexOf(";") >= 0) || (s.indexOf(":") >= 0)) || (s.indexOf("!") >= 0));
          }
          function keepAlphaNumSpaceHyphenBp(s) {
            /* @dqf:L148 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((((cc >= 97) && (cc <= 122)) || ((cc >= 48) && (cc <= 57))) || (cc <= 32)) || (cc === 45))) {
                out += s.charAt(i);
              }
            }
            return out;
          }
          function evalComposeVxTakeEnv(env, optVxCode12, optSeedU32) {
            /* @dqf:L160 [= MESH] */
            if ((env.tier === 0)) {
              return { "prose": env.cleanProse, "vxCode12": cleanZero(Math.trunc((optVxCode12 || 0))), "vxHex": "", "seedU32": ((optSeedU32 === undefined) ? ((env.seed16) >>> 0) : ((optSeedU32) >>> 0)), "engagementBps": 0 };
            }
            var rawVx = composeVxBareProse(BP_CACHE.data.VX_PROSE_BANKS, getVxOps(), { "tier": env.tier, "isQuestion": env.isQuestion, "vessel": env.vessel, "terminal": env.terminal, "t3Mode": env.t3Mode, "motionCodes": env.vxActCodes, "topoMask": env.topoMaskNum, "castFlag": env.castFlagNum, "midCastShift": env.midCastShift, "isIndoor": env.isIndoor, "hasTactileProp": env.hasTactileProp, "pursuitHits": env.pursuitHits, "genreTag": ((env.ctx && env.ctx.genreTag) ? String(env.ctx.genreTag) : ""), "vxCode12": ((optVxCode12 !== undefined) ? optVxCode12 : env.ctx.vxCode12), "seedU32": ((optSeedU32 !== undefined) ? optSeedU32 : env.ctx.seedU32), "regA": (((typeof (env.topoPair[0])) === "number") ? env.topoPair[0] : ((env.topoPair[0] && env.topoPair[0].toNumber) ? env.topoPair[0].toNumber() : env.seed16)), "regB": (((typeof (env.topoPair[1])) === "number") ? env.topoPair[1] : ((env.topoPair[1] && env.topoPair[1].toNumber) ? env.topoPair[1].toNumber() : env.seed16)), "tag16": env.seed16 });
            rawVx.prose = scrubBannedProse(dedupeSentences(rawVx.prose));
            return rawVx;
          }
          function evalFormatInProfileEnv(env, profileId, optVxOverride) {
            /* @dqf:L170 [= MESH] */
            var pid = normalizeProseProfileId(profileId);
            var hasCustomSeed = Boolean((optVxOverride && (optVxOverride.seedU32 !== undefined)));
            if ((pid === "bare")) {
              if (((hasCustomSeed && (env.tier > 0)) && (!env.ctx._reseededBareGuard))) {
                var s32B = ((prngPort.ops && ((typeof (prngPort.ops.mixU32)) === "function")) ? prngPort.ops.mixU32(((((env.seed16 ^ ((optVxOverride.seedU32) >>> 0)) + 2654435769)) >>> 0)) : (((env.seed16 ^ ((optVxOverride.seedU32) >>> 0))) >>> 0));
                var subCtx = Object.create(null);
                var cKeys = Object.keys(env.ctx);
                for (var cki = 0; cki < cKeys.length; cki++) {
                  subCtx[cKeys[cki]] = env.ctx[cKeys[cki]];
                }
                subCtx.chiral16 = (((((s32B) >>> 0) >>> (16)) ^ (s32B & 65535)) & 65535);
                subCtx._reseededBareGuard = 1;
                return synthesizeFromRosetta(subCtx).bareProse;
              }
              return env.cleanProse;
            }
            if ((pid === "riddle_vx1")) {
              if ((optVxOverride && ((optVxOverride.vxCode12 !== undefined) || (optVxOverride.seedU32 !== undefined)))) {
                return evalComposeVxTakeEnv(env, optVxOverride.vxCode12, optVxOverride.seedU32).prose;
              }
              return env.vxDefault.prose;
            }
            return composeProfiledProse(pid, env.profileCtx, (hasCustomSeed ? ((optVxOverride.seedU32) >>> 0) : undefined));
          }
          function synMethodComposeVxTake(optVxCode12, optSeedU32) {
            /* @dqf:L197 [= MESH] */
            var selfObj = (this);
            return evalComposeVxTakeEnv(selfObj._synEnv, optVxCode12, optSeedU32);
          }
          function synMethodFormatInProfile(profileId, optVxOverride) {
            /* @dqf:L203 [= MESH] */
            var selfObj = (this);
            return evalFormatInProfileEnv(selfObj._synEnv, profileId, optVxOverride);
          }
          function splitDotSpacesBp(s) {
            /* @dqf:L209 [= MESH] */
            var str = String((s || ""));
            var out = [];
            var start = 0;
            var i = 0;
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while ((i < str.length)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              if ((((str.charAt(i) === ".") && ((i + 1) < str.length)) && (str.charCodeAt((i + 1)) <= 32))) {
                out.push(str.slice(start, i));
                i += 1;
                var _wbCap_4 = 1048576, _wbCnt_4 = 0;
                while (((i < str.length) && (str.charCodeAt(i) <= 32))) {
                  if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                  i += 1;
                }
                start = i;
              } else {
                i += 1;
              }
            }
            if ((start < str.length)) {
              out.push(str.slice(start));
            }
            return out;
          }
          function checkDyadSingularMismatchBp(prose) {
            /* @dqf:L233 [= MESH] */
            var low = prose.toLowerCase();
            var leads = ["two paired lives", "vulnerable companion"];
            for (var l = 0; l < leads.length; l++) {
              var idx = low.indexOf(leads[l]);
              if ((idx >= 0)) {
                var endIdx = (idx + leads[l].length);
                var stop = low.length;
                for (var k = endIdx; k < low.length; k++) {
                  var ch = low.charAt(k);
                  if ((((ch === ".") || (ch === ",")) || (ch === ";"))) {
                    stop = k;
                    break;
                  }
                }
                var span = low.slice(endIdx, stop);
                if (hasAnyWordPhraseCiBp(span, ["works", "moves", "seeks", "sets"])) {
                  return true;
                }
              }
            }
            return false;
          }
          function checkCustBeat1RuptureBp(beat1) {
            /* @dqf:L258 [= MESH] */
            var low = collapseWsBp(beat1).toLowerCase();
            var prefixes = ["work to ", "works to ", "move to ", "moves to ", "seek to ", "seeks to ", "set out to ", "sets out to "];
            var suffixes = ["sever", "break", "cut loose", "end the contested entanglement"];
            for (var p = 0; p < prefixes.length; p++) {
              for (var u = 0; u < suffixes.length; u++) {
                if ((low.indexOf((prefixes[p] + suffixes[u])) >= 0)) {
                  return true;
                }
              }
            }
            return false;
          }
          function pickDisjointIndex(seed16, slotIdx, bankLen) {
            /* @dqf:L273 [= MESH] */
            if ((prngPort.ops && ((typeof (prngPort.ops.pickDisjoint)) === "function"))) {
              return prngPort.ops.pickDisjoint(seed16, slotIdx, bankLen);
            }
            var n = cleanZero(Math.trunc((bankLen || 0)));
            if ((n <= 1)) {
              return 0;
            }
            var stride = 1;
            for (var i = 0; i < BP_CACHE.data.FALLBACK_STRIDES.length; i++) {
              if ((gcdFallback(BP_CACHE.data.FALLBACK_STRIDES[i], n) === 1)) {
                stride = BP_CACHE.data.FALLBACK_STRIDES[i];
                break;
              }
            }
            var off = (((seed16) >>> 0) % n);
            var st = (((cleanZero(Math.trunc((slotIdx || 0))) % n) + n) % n);
            return cleanZero(((off + Math.imul(st, stride)) % n));
          }
          function isAnimateNonPropPhrase(srcText) {
            /* @dqf:L294 [= MESH] */
            var ws = extractClauseWordsLower(srcText);
            if ((ws.length === 0)) {
              return false;
            }
            var last = ws[(ws.length - 1)];
            if (((ws.length >= 2) && (BP_CACHE.data.MECH_PROP_MODIFIER_SET[ws[0]] || BP_CACHE.data.MECH_PROP_MODIFIER_SET[last]))) {
              return false;
            }
            if (BP_CACHE.data.ANIMATE_NON_PROP_SET[last]) {
              return true;
            }
            for (var i = 0; i < ws.length; i++) {
              if (BP_CACHE.data.ANIMATE_NON_PROP_SET[ws[i]]) {
                return true;
              }
            }
            return false;
          }
          function isTactilePropNoun(nn) {
            /* @dqf:L315 [= MESH] */
            if ((!nn)) {
              return false;
            }
            var sym = (nn.sym || "@");
            var nr = String((nn.role || ""));
            var subR = ((nn.subRole !== undefined) ? cleanZero(Math.trunc(nn.subRole)) : (-1));
            var isPropRole = (nr ? Boolean(BP_CACHE.data.TACTILE_PROP_ROLES[nr]) : (((sym === "@") && ((subR === 2) || (subR === 3))) || ((sym === "/") && ((subR === 0) || (subR === 2)))));
            if ((!isPropRole)) {
              return false;
            }
            return (!isAnimateNonPropPhrase((nn.src || "")));
          }
          function computeSpanTactileProp(spanWords, nouns, fallbackProp) {
            /* @dqf:L330 [= MESH] */
            if (((!Array.isArray(nouns)) || (nouns.length === 0))) {
              return 0;
            }
            if (((!Array.isArray(spanWords)) || (spanWords.length === 0))) {
              return (fallbackProp ? 1 : 0);
            }
            var wordMap = Object.create(null);
            for (var w = 0; w < spanWords.length; w++) {
              wordMap[spanWords[w]] = 1;
            }
            var anySrcProvided = false;
            for (var i = 0; i < nouns.length; i++) {
              var nn = nouns[i];
              if ((!isTactilePropNoun(nn))) {
                continue;
              }
              var nWords = extractClauseWordsLower((nn.src || ""));
              if ((nWords.length === 0)) {
                continue;
              }
              anySrcProvided = true;
              var allInSpan = true;
              for (var k = 0; k < nWords.length; k++) {
                if ((!wordMap[nWords[k]])) {
                  allInSpan = false;
                  break;
                }
              }
              if (allInSpan) {
                return 1;
              }
            }
            return (anySrcProvided ? 0 : (fallbackProp ? 1 : 0));
          }
          function pickRotor(arr, seed16, slotIdx) {
            /* @dqf:L367 [= MESH] */
            return arr[pickDisjointIndex(seed16, slotIdx, arr.length)];
          }
          function verbPhrase(verbName, seed16, slotIdx, optFlags) {
            /* @dqf:L372 [= MESH] */
            var bank = BP_CACHE.data.MOTION_PHRASE_BANK[verbName];
            if (optFlags) {
              if ((((verbName === "nudge") || (verbName === "place")) && (!optFlags.hasTactileProp))) {
                bank = (BP_CACHE.data.MOTION_PHRASE_NEUTRAL_BANK[verbName] || bank);
              } else if (((verbName === "pivot") && optFlags.isIndoor)) {
                bank = (BP_CACHE.data.MOTION_PHRASE_NEUTRAL_BANK.pivot || bank);
              }
            }
            if ((!bank)) {
              return String((verbName || "pivot"));
            }
            return pickRotor(bank, seed16, slotIdx);
          }
          function pickDistinctVerb(candidates, fallbackList, usedMap) {
            /* @dqf:L388 [= MESH] */
            for (var i = 0; i < candidates.length; i++) {
              var c = candidates[i];
              if ((c && (!usedMap[c]))) {
                usedMap[c] = 1;
                return c;
              }
            }
            for (var j = 0; j < fallbackList.length; j++) {
              var f = fallbackList[j];
              if ((f && (!usedMap[f]))) {
                usedMap[f] = 1;
                return f;
              }
            }
            var last = ((candidates[0] || fallbackList[0]) || "pivot");
            usedMap[last] = 1;
            return last;
          }
          function computeTextSeed16(str) {
            /* @dqf:L409 [= MESH] */
            var s = String((str || ""));
            var crc = 32897;
            for (var i = 0; i < s.length; i++) {
              var b = (s.charCodeAt(i) & 255);
              crc = ((crc ^ (((b) | 0) << (8))) & 65535);
              for (var bit = 0; bit < 8; bit++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc) >>> 0);
          }
          function evalS20Fir8(ampsWindow) {
            /* @dqf:L427 [= MESH] */
            if ((pllPort.ops && ((typeof (pllPort.ops.dqf8TickDcZ2)) === "function"))) {
              return pllPort.ops.dqf8TickDcZ2(ampsWindow);
            }
            var start = Math.max(0, (ampsWindow.length - 8));
            var dcA = 0;
            var dcB = 0;
            for (var i = start; i < ampsWindow.length; i++) {
              var amp = cleanZero(Math.trunc(ampsWindow[i]));
              var na = (((4 * dcB) - (2 * dcA)) + (3 * amp));
              var nb = (((2 * dcA) - (2 * dcB)) - (2 * amp));
              dcA = na;
              dcB = nb;
            }
            return [cleanZero(dcA), cleanZero(dcB)];
          }
          function cmpZ2PairInt(a, b, c, d) {
            /* @dqf:L445 [= MESH] */
            if ((z2Port.ops && ((typeof (z2Port.ops.cmpZ2)) === "function"))) {
              return z2Port.ops.cmpZ2(a, b, c, d);
            }
            var da = (cleanZero(Math.trunc(a)) - cleanZero(Math.trunc(c)));
            var db = (cleanZero(Math.trunc(b)) - cleanZero(Math.trunc(d)));
            if (((da === 0) && (db === 0))) {
              return 0;
            }
            if (((da >= 0) && (db >= 0))) {
              return 1;
            }
            if (((da <= 0) && (db <= 0))) {
              return (-1);
            }
            var lhs = (da * da);
            var rhs = ((2 * db) * db);
            if ((lhs === rhs)) {
              return 0;
            }
            if ((da > 0)) {
              return ((lhs > rhs) ? 1 : (-1));
            }
            return ((lhs > rhs) ? (-1) : 1);
          }
          function clampAmp20(v) {
            /* @dqf:L472 [= MESH] */
            var n = cleanZero(Math.trunc(v));
            return ((n > 20) ? 20 : ((n < (-20)) ? (-20) : cleanZero(n)));
          }
          function isWordCoreCharBp(cc) {
            /* @dqf:L478 [= MESH] */
            return ((((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || ((cc >= 192) && (cc <= 591))) || (cc === 36));
          }
          function isWordCharJsBp(cc) {
            /* @dqf:L483 [= MESH] */
            return (((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95));
          }
          function stripEdgePunct(s) {
            /* @dqf:L488 [= MESH] */
            var str = String((s || ""));
            var n = str.length;
            var a = 0;
            var _wbCap_5 = 1048576, _wbCnt_5 = 0;
            while (((a < n) && (!isWordCoreCharBp(str.charCodeAt(a))))) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              a += 1;
            }
            var b = n;
            var _wbCap_6 = 1048576, _wbCnt_6 = 0;
            while ((b > a)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              var cc = str.charCodeAt((b - 1));
              if ((((isWordCoreCharBp(cc) || (cc === 39)) || (cc === 8217)) || (cc === 45))) {
                break;
              }
              b -= 1;
            }
            return str.slice(a, b);
          }
          function hasPossessiveTailBp(s) {
            /* @dqf:L507 [= MESH] */
            var n = s.length;
            if ((n < 2)) {
              return false;
            }
            var c0 = s.charCodeAt((n - 2));
            var c1 = s.charCodeAt((n - 1));
            var q0 = (((c0 === 39) || (c0 === 8217)) && ((c1 === 115) || (c1 === 83)));
            var q1 = (((c0 === 115) || (c0 === 83)) && ((c1 === 39) || (c1 === 8217)));
            return (q0 || q1);
          }
          function stripPossessiveTailBp(s) {
            /* @dqf:L520 [= MESH] */
            return (hasPossessiveTailBp(s) ? s.slice(0, (s.length - 2)) : s);
          }
          function foldAccentsAscii(s) {
            /* @dqf:L525 [= MESH] */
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
          function splitWsBp(s) {
            /* @dqf:L552 [= MESH] */
            var str = String((s || ""));
            var out = [];
            var n = str.length;
            var i = 0;
            var _wbCap_7 = 1048576, _wbCnt_7 = 0;
            while ((i < n)) {
              if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
              var _wbCap_8 = 1048576, _wbCnt_8 = 0;
              while (((i < n) && ((str.charCodeAt(i) <= 32) || (str.charCodeAt(i) === 160)))) {
                if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
                i += 1;
              }
              if ((i >= n)) {
                break;
              }
              var s0 = i;
              var _wbCap_9 = 1048576, _wbCnt_9 = 0;
              while ((((i < n) && (str.charCodeAt(i) > 32)) && (str.charCodeAt(i) !== 160))) {
                if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                i += 1;
              }
              out.push(str.slice(s0, i));
            }
            return out;
          }
          function collapseWsBp(s) {
            /* @dqf:L574 [= MESH] */
            return splitWsBp(s).join(" ");
          }
          function hasAnyWordPhraseCiBp(rawText, phrases) {
            /* @dqf:L579 [= MESH] */
            var norm = collapseWsBp(String((rawText || ""))).toLowerCase();
            if ((!norm)) {
              return false;
            }
            var nLen = norm.length;
            for (var p = 0; p < phrases.length; p++) {
              var ph = phrases[p].toLowerCase();
              var pLen = ph.length;
              if ((pLen === 0)) {
                continue;
              }
              var leftIsW = isWordCharJsBp(ph.charCodeAt(0));
              var rightIsW = isWordCharJsBp(ph.charCodeAt((pLen - 1)));
              var pos = 0;
              var _wbCap_10 = 1048576, _wbCnt_10 = 0;
              while ((pos <= (nLen - pLen))) {
                if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                var idx = norm.indexOf(ph, pos);
                if ((idx < 0)) {
                  break;
                }
                var okL = (((!leftIsW) || (idx === 0)) || (!isWordCharJsBp(norm.charCodeAt((idx - 1)))));
                var okR = (((!rightIsW) || ((idx + pLen) >= nLen)) || (!isWordCharJsBp(norm.charCodeAt((idx + pLen)))));
                if ((okL && okR)) {
                  return true;
                }
                pos = (idx + 1);
              }
            }
            return false;
          }
          function hasAnyWordPhraseCsBp(rawText, phrases) {
            /* @dqf:L611 [= MESH] */
            var norm = collapseWsBp(String((rawText || "")));
            if ((!norm)) {
              return false;
            }
            var nLen = norm.length;
            for (var p = 0; p < phrases.length; p++) {
              var ph = phrases[p];
              var pLen = ph.length;
              if ((pLen === 0)) {
                continue;
              }
              var leftIsW = isWordCharJsBp(ph.charCodeAt(0));
              var rightIsW = isWordCharJsBp(ph.charCodeAt((pLen - 1)));
              var pos = 0;
              var _wbCap_11 = 1048576, _wbCnt_11 = 0;
              while ((pos <= (nLen - pLen))) {
                if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                var idx = norm.indexOf(ph, pos);
                if ((idx < 0)) {
                  break;
                }
                var okL = (((!leftIsW) || (idx === 0)) || (!isWordCharJsBp(norm.charCodeAt((idx - 1)))));
                var okR = (((!rightIsW) || ((idx + pLen) >= nLen)) || (!isWordCharJsBp(norm.charCodeAt((idx + pLen)))));
                if ((okL && okR)) {
                  return true;
                }
                pos = (idx + 1);
              }
            }
            return false;
          }
          function stemTokenLower(rawWord) {
            /* @dqf:L643 [= MESH] */
            var w = foldAccentsAscii(stripPossessiveTailBp(stripEdgePunct(rawWord)).toLowerCase());
            if ((!w)) {
              return "";
            }
            if (BP_CACHE.data.STEM_TO_MOTION[w]) {
              return w;
            }
            if (((w.length > 4) && (w.slice((-3)) === "ing"))) {
              var b1 = w.slice(0, (-3));
              if (BP_CACHE.data.STEM_TO_MOTION[b1]) {
                return b1;
              }
              if (BP_CACHE.data.STEM_TO_MOTION[(b1 + "e")]) {
                return (b1 + "e");
              }
              if ((((b1.length > 2) && (b1.charAt((b1.length - 1)) === b1.charAt((b1.length - 2)))) && BP_CACHE.data.STEM_TO_MOTION[b1.slice(0, (-1))])) {
                return b1.slice(0, (-1));
              }
            }
            if (((w.length > 4) && (w.slice((-2)) === "ed"))) {
              var b2 = w.slice(0, (-2));
              if (BP_CACHE.data.STEM_TO_MOTION[b2]) {
                return b2;
              }
              if (BP_CACHE.data.STEM_TO_MOTION[w.slice(0, (-1))]) {
                return w.slice(0, (-1));
              }
              if (((b2.slice((-1)) === "i") && BP_CACHE.data.STEM_TO_MOTION[(b2.slice(0, (-1)) + "y")])) {
                return (b2.slice(0, (-1)) + "y");
              }
              if ((((b2.length > 2) && (b2.charAt((b2.length - 1)) === b2.charAt((b2.length - 2)))) && BP_CACHE.data.STEM_TO_MOTION[b2.slice(0, (-1))])) {
                return b2.slice(0, (-1));
              }
            }
            if (((w.length > 4) && (w.slice((-2)) === "es"))) {
              if (BP_CACHE.data.STEM_TO_MOTION[w.slice(0, (-2))]) {
                return w.slice(0, (-2));
              }
              if (((w.slice((-3)) === "ies") && BP_CACHE.data.STEM_TO_MOTION[(w.slice(0, (-3)) + "y")])) {
                return (w.slice(0, (-3)) + "y");
              }
            }
            if ((((w.length > 3) && (w.slice((-1)) === "s")) && (w.slice((-2)) !== "ss"))) {
              if (BP_CACHE.data.STEM_TO_MOTION[w.slice(0, (-1))]) {
                return w.slice(0, (-1));
              }
            }
            return w;
          }
          function isAsciiDigitsOnlyBp(s) {
            /* @dqf:L695 [= MESH] */
            if (((!s) || (s.length === 0))) {
              return false;
            }
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((cc < 48) || (cc > 57))) {
                return false;
              }
            }
            return true;
          }
          function isDegUnitWordBp(lw) {
            /* @dqf:L709 [= MESH] */
            return (((lw === "deg") || (lw === "degree")) || (lw === "degrees"));
          }
          function stripCoordPairsBp(s) {
            /* @dqf:L714 [= MESH] */
            var out = "";
            var i = 0;
            var n = s.length;
            var _wbCap_12 = 1048576, _wbCnt_12 = 0;
            while ((i < n)) {
              if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
              if ((s.charAt(i) === "(")) {
                var j = (i + 1);
                var _wbCap_13 = 1048576, _wbCnt_13 = 0;
                while (((j < n) && (s.charCodeAt(j) <= 32))) {
                  if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                  j += 1;
                }
                if (((j < n) && (s.charAt(j) === "-"))) {
                  j += 1;
                }
                var d1 = j;
                var _wbCap_14 = 1048576, _wbCnt_14 = 0;
                while ((((j < n) && (s.charCodeAt(j) >= 48)) && (s.charCodeAt(j) <= 57))) {
                  if (++_wbCnt_14 > _wbCap_14) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_14); }
                  j += 1;
                }
                if ((j > d1)) {
                  var _wbCap_15 = 1048576, _wbCnt_15 = 0;
                  while (((j < n) && (s.charCodeAt(j) <= 32))) {
                    if (++_wbCnt_15 > _wbCap_15) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_15); }
                    j += 1;
                  }
                  if (((j < n) && (s.charAt(j) === ","))) {
                    j += 1;
                    var _wbCap_16 = 1048576, _wbCnt_16 = 0;
                    while (((j < n) && (s.charCodeAt(j) <= 32))) {
                      if (++_wbCnt_16 > _wbCap_16) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_16); }
                      j += 1;
                    }
                    if (((j < n) && (s.charAt(j) === "-"))) {
                      j += 1;
                    }
                    var d2 = j;
                    var _wbCap_17 = 1048576, _wbCnt_17 = 0;
                    while ((((j < n) && (s.charCodeAt(j) >= 48)) && (s.charCodeAt(j) <= 57))) {
                      if (++_wbCnt_17 > _wbCap_17) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_17); }
                      j += 1;
                    }
                    if ((j > d2)) {
                      var _wbCap_18 = 1048576, _wbCnt_18 = 0;
                      while (((j < n) && (s.charCodeAt(j) <= 32))) {
                        if (++_wbCnt_18 > _wbCap_18) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_18); }
                        j += 1;
                      }
                      if (((j < n) && (s.charAt(j) === ")"))) {
                        i = (j + 1);
                        continue;
                      }
                    }
                  }
                }
              }
              out += s.charAt(i);
              i += 1;
            }
            return out;
          }
          function scrubBannedProse(text) {
            /* @dqf:L766 [= MESH] */
            var s0 = stripCoordPairsBp(String((text || "")));
            var out1 = "";
            var i = 0;
            var n = s0.length;
            var _wbCap_19 = 1048576, _wbCnt_19 = 0;
            while ((i < n)) {
              if (++_wbCnt_19 > _wbCap_19) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_19); }
              if (isWordCharJsBp(s0.charCodeAt(i))) {
                var w0 = i;
                var _wbCap_20 = 1048576, _wbCnt_20 = 0;
                while (((i < n) && isWordCharJsBp(s0.charCodeAt(i)))) {
                  if (++_wbCnt_20 > _wbCap_20) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_20); }
                  i += 1;
                }
                var word = s0.slice(w0, i);
                var lw = word.toLowerCase();
                if (BP_CACHE.data.BANNED_MAP[lw]) {
                  var rep = BP_CACHE.data.BANNED_MAP[lw];
                  var cFirst = word.charCodeAt(0);
                  if (((cFirst >= 65) && (cFirst <= 90))) {
                    out1 += (rep.charAt(0).toUpperCase() + rep.slice(1));
                  } else {
                    out1 += rep;
                  }
                } else {
                  out1 += word;
                }
              } else {
                out1 += s0.charAt(i);
                i += 1;
              }
            }
            var toks = splitWsBp(out1);
            var kept = [];
            var ti = 0;
            var _wbCap_21 = 1048576, _wbCnt_21 = 0;
            while ((ti < toks.length)) {
              if (++_wbCnt_21 > _wbCap_21) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_21); }
              var tCur = toks[ti];
              var leadP = "";
              var trailP = "";
              var a = 0;
              var _wbCap_22 = 1048576, _wbCnt_22 = 0;
              while ((((a < tCur.length) && (!isWordCharJsBp(tCur.charCodeAt(a)))) && (tCur.charAt(a) !== "-"))) {
                if (++_wbCnt_22 > _wbCap_22) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_22); }
                leadP += tCur.charAt(a);
                a += 1;
              }
              var b = tCur.length;
              var _wbCap_23 = 1048576, _wbCnt_23 = 0;
              while (((b > a) && (!isWordCharJsBp(tCur.charCodeAt((b - 1)))))) {
                if (++_wbCnt_23 > _wbCap_23) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_23); }
                trailP = (tCur.charAt((b - 1)) + trailP);
                b -= 1;
              }
              var coreCur = tCur.slice(a, b).toLowerCase();
              var hIdx = coreCur.lastIndexOf("-");
              if (((hIdx > 0) && isDegUnitWordBp(coreCur.slice((hIdx + 1))))) {
                var numPart = coreCur.slice(0, hIdx);
                if ((((numPart === "0") || (numPart === "180")) || (numPart === "zero"))) {
                  kept.push(((leadP + "head-on") + trailP));
                  ti += 1;
                  continue;
                }
                if ((((numPart === "forty-five") || (numPart === "ninety")) || isAsciiDigitsOnlyBp(numPart))) {
                  kept.push(((leadP + "sideways") + trailP));
                  ti += 1;
                  continue;
                }
              }
              if (((ti + 1) < toks.length)) {
                var tNxt = toks[(ti + 1)];
                var b2 = tNxt.length;
                var tr2 = "";
                var _wbCap_24 = 1048576, _wbCnt_24 = 0;
                while (((b2 > 0) && (!isWordCharJsBp(tNxt.charCodeAt((b2 - 1)))))) {
                  if (++_wbCnt_24 > _wbCap_24) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_24); }
                  tr2 = (tNxt.charAt((b2 - 1)) + tr2);
                  b2 -= 1;
                }
                var coreNxt = tNxt.slice(0, b2).toLowerCase();
                if (isDegUnitWordBp(coreNxt)) {
                  if ((((coreCur === "0") || (coreCur === "180")) || (coreCur === "zero"))) {
                    kept.push(((leadP + "head-on") + tr2));
                    ti += 2;
                    continue;
                  }
                  if ((((coreCur === "forty-five") || (coreCur === "ninety")) || isAsciiDigitsOnlyBp(coreCur))) {
                    kept.push(((leadP + "sideways") + tr2));
                    ti += 2;
                    continue;
                  }
                }
              }
              kept.push(tCur);
              ti += 1;
            }
            return kept.join(" ").trim();
          }
          function endsSentenceTokBp(orig) {
            /* @dqf:L856 [= MESH] */
            var j = (orig.length - 1);
            var _wbCap_25 = 1048576, _wbCnt_25 = 0;
            while ((j >= 0)) {
              if (++_wbCnt_25 > _wbCap_25) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_25); }
              var cc = orig.charCodeAt(j);
              if (((((((cc === 34) || (cc === 39)) || (cc === 8221)) || (cc === 8217)) || (cc === 41)) || (cc === 93))) {
                j -= 1;
              } else {
                break;
              }
            }
            if ((j < 0)) {
              return false;
            }
            var cEnd = orig.charCodeAt(j);
            return (((((cEnd === 46) || (cEnd === 33)) || (cEnd === 63)) || (cEnd === 58)) || (cEnd === 59));
          }
          function hasLeadQuoteBp(orig) {
            /* @dqf:L874 [= MESH] */
            if (((!orig) || (orig.length === 0))) {
              return false;
            }
            var cc = orig.charCodeAt(0);
            return (((((cc === 34) || (cc === 39)) || (cc === 8220)) || (cc === 8216)) || (cc === 40));
          }
          function hasDigitOrDollarPctBp(orig) {
            /* @dqf:L883 [= MESH] */
            for (var i = 0; i < orig.length; i++) {
              var cc = orig.charCodeAt(i);
              if (((((cc >= 48) && (cc <= 57)) || (cc === 36)) || (cc === 37))) {
                return true;
              }
            }
            return false;
          }
          function isAllCapsAcronymBp(stem) {
            /* @dqf:L894 [= MESH] */
            if (((!stem) || (stem.length < 2))) {
              return false;
            }
            for (var i = 0; i < stem.length; i++) {
              var cc = stem.charCodeAt(i);
              var ok = ((((cc >= 65) && (cc <= 90)) || ((cc >= 48) && (cc <= 57))) || (cc === 45));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function startsUpperAsciiBp(stem) {
            /* @dqf:L909 [= MESH] */
            if (((!stem) || (stem.length === 0))) {
              return false;
            }
            var cc = stem.charCodeAt(0);
            return ((cc >= 65) && (cc <= 90));
          }
          function collectExclusionFence(rawText, nouns) {
            /* @dqf:L918 [= MESH] */
            var fence = [];
            var seen = Object.create(null);
            var rawWords = splitWsBp(String((rawText || "")));
            var atStart = true;
            for (var i = 0; i < rawWords.length; i++) {
              var orig = rawWords[i];
              var endsSent = endsSentenceTokBp(orig);
              var quotesLead = hasLeadQuoteBp(orig);
              var clean = stripEdgePunct(orig);
              var stem = stripPossessiveTailBp(clean);
              var lw = stem.toLowerCase();
              if ((!stem)) {
                if (endsSent) {
                  atStart = true;
                }
                continue;
              }
              var isPoss = hasPossessiveTailBp(clean);
              var hasDigitOrSym = hasDigitOrDollarPctBp(orig);
              var isAllCapsAcronym = isAllCapsAcronymBp(stem);
              var isMidCap = (((!atStart) && (!quotesLead)) && startsUpperAsciiBp(stem));
              var isUncommonStartCap = ((((atStart || quotesLead) && startsUpperAsciiBp(stem)) && (!BP_CACHE.data.COMMON_STARTERS[lw])) && (!BP_CACHE.data.STEM_TO_MOTION[stemTokenLower(stem)]));
              if ((((((BP_CACHE.data.BANNED_MAP[lw] || hasDigitOrSym) || isAllCapsAcronym) || isMidCap) || isPoss) || isUncommonStartCap)) {
                if (((stem.length >= 2) && (!seen[lw]))) {
                  seen[lw] = 1;
                  fence.push(stem);
                }
              }
              atStart = endsSent;
            }
            var nList = (Array.isArray(nouns) ? nouns : []);
            for (var ni = 0; ni < nList.length; ni++) {
              var parts = splitWsBp(String((nList[ni].src || "")));
              for (var pi = 0; pi < parts.length; pi++) {
                var pw = parts[pi];
                var plw = pw.toLowerCase();
                if ((((pw.length >= 4) && (!BP_CACHE.data.COMMON_STARTERS[plw])) && (!BP_CACHE.data.PHATIC_SET[plw]))) {
                  var pClean = stripPossessiveTailBp(stripEdgePunct(pw));
                  var pKey = pClean.toLowerCase();
                  if (((pClean && (pClean.length >= 2)) && (!seen[pKey]))) {
                    seen[pKey] = 1;
                    fence.push(pClean);
                  }
                }
              }
            }
            return fence;
          }
          function mapVerbToMotion(vEntry) {
            /* @dqf:L969 [= MESH] */
            if (((vEntry && vEntry.motionId) && MOTION_VERBS[vEntry.motionId])) {
              return MOTION_VERBS[vEntry.motionId];
            }
            var stem = stemTokenLower((vEntry.src || ""));
            if ((stem && BP_CACHE.data.STEM_TO_MOTION[stem])) {
              return BP_CACHE.data.STEM_TO_MOTION[stem];
            }
            var role = String((vEntry.role || "")).toLowerCase();
            var roleParts = role.split("_");
            for (var i = (roleParts.length - 1); i >= 0; i--) {
              if (BP_CACHE.data.STEM_TO_MOTION[roleParts[i]]) {
                return BP_CACHE.data.STEM_TO_MOTION[roleParts[i]];
              }
            }
            var sym = (vEntry.sym || "");
            if ((sym === "=")) {
              return "align";
            }
            if ((sym === "+")) {
              return "pivot";
            }
            if ((sym === "%")) {
              return "nudge";
            }
            if ((sym === "?")) {
              return "brace";
            }
            if ((sym === "-")) {
              return "vent";
            }
            return "pivot";
          }
          function matchSentenceChunksBp(norm) {
            /* @dqf:L1004 [= MESH] */
            var out = [];
            var i = 0;
            var n = norm.length;
            var _wbCap_26 = 1048576, _wbCnt_26 = 0;
            while ((i < n)) {
              if (++_wbCnt_26 > _wbCap_26) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_26); }
              var _wbCap_27 = 1048576, _wbCnt_27 = 0;
              while (((i < n) && (((norm.charAt(i) === ".") || (norm.charAt(i) === "!")) || (norm.charAt(i) === "?")))) {
                if (++_wbCnt_27 > _wbCap_27) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_27); }
                i += 1;
              }
              if ((i >= n)) {
                break;
              }
              var s0 = i;
              var _wbCap_28 = 1048576, _wbCnt_28 = 0;
              while (((((i < n) && (norm.charAt(i) !== ".")) && (norm.charAt(i) !== "!")) && (norm.charAt(i) !== "?"))) {
                if (++_wbCnt_28 > _wbCap_28) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_28); }
                i += 1;
              }
              var _wbCap_29 = 1048576, _wbCnt_29 = 0;
              while (((i < n) && (((norm.charAt(i) === ".") || (norm.charAt(i) === "!")) || (norm.charAt(i) === "?")))) {
                if (++_wbCnt_29 > _wbCap_29) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_29); }
                i += 1;
              }
              out.push(norm.slice(s0, i));
            }
            return out;
          }
          function splitParagraphs(rawText) {
            /* @dqf:L1028 [= MESH] */
            var lines = String((rawText || "")).split("\n");
            var out = [];
            var cur = [];
            for (var i = 0; i < lines.length; i++) {
              var ln = lines[i].trim();
              if ((!ln)) {
                if ((cur.length > 0)) {
                  out.push(cur.join(" ").trim());
                  cur = [];
                }
              } else {
                cur.push(ln);
              }
            }
            if ((cur.length > 0)) {
              out.push(cur.join(" ").trim());
            }
            return out;
          }
          function splitClauses(rawText) {
            /* @dqf:L1050 [= MESH] */
            var norm = collapseWsBp(String((rawText || ""))).trim();
            if ((!norm)) {
              return [];
            }
            var matches = matchSentenceChunksBp(norm);
            if ((matches.length === 0)) {
              matches = [norm];
            }
            var out = [];
            for (var i = 0; i < matches.length; i++) {
              var sub = matches[i].split(";");
              for (var j = 0; j < sub.length; j++) {
                var s = sub[j].trim();
                if (s) {
                  out.push(s);
                }
              }
            }
            return out;
          }
          function splitSentences(rawText) {
            /* @dqf:L1073 [= MESH] */
            var paras = splitParagraphs(rawText);
            var sents = [];
            for (var p = 0; p < paras.length; p++) {
              var m = matchSentenceChunksBp(collapseWsBp(paras[p]));
              for (var i = 0; i < m.length; i++) {
                var st = m[i].trim();
                if (st) {
                  sents.push(st);
                }
              }
            }
            return sents;
          }
          function extractClauseWordsLower(clauseStr) {
            /* @dqf:L1089 [= MESH] */
            var raw = String((clauseStr || "")).trim();
            if ((!raw)) {
              return [];
            }
            var parts = splitWsBp(raw);
            var out = [];
            for (var i = 0; i < parts.length; i++) {
              var cl = foldAccentsAscii(stripPossessiveTailBp(stripEdgePunct(parts[i])).toLowerCase());
              if (cl) {
                out.push(cl);
              }
            }
            return out;
          }
          function extractSpanMotionVerbs(spanWords) {
            /* @dqf:L1106 [= MESH] */
            var found = [];
            for (var i = 0; i < spanWords.length; i++) {
              var w = spanWords[i];
              if ((BP_CACHE.data.COMMON_STARTERS[w] && (!BP_CACHE.data.STEM_TO_MOTION[w]))) {
                continue;
              }
              var st = stemTokenLower(w);
              var mv = (BP_CACHE.data.STEM_TO_MOTION[w] || (st ? BP_CACHE.data.STEM_TO_MOTION[st] : ""));
              var lexOps = getLexOps();
              if (((!mv) && lexOps)) {
                var lx = lexOps.resolveCompositional(w);
                if ((lx.code >= 0)) {
                  var ld = lexOps.decode(lx.code);
                  if ((((ld.tap === 3) || (ld.tap === 4)) && (ld.motionId > 0))) {
                    mv = MOTION_VERBS[ld.motionId];
                  }
                }
              }
              if ((mv && (found.indexOf(mv) === (-1)))) {
                found.push(mv);
              }
            }
            return found;
          }
          function extractActMotionVerbs(spanText, spanWords, ctxVerbs) {
            /* @dqf:L1133 [= MESH] */
            var ignoredIdx = Object.create(null);
            var ignoredTok = Object.create(null);
            var activeTok = Object.create(null);
            for (var i = 0; i < spanWords.length; i++) {
              if (((((i + 2) < spanWords.length) && BP_CACHE.data.BACKSTORY_PARTICIPLE_HEADS[spanWords[i]]) && BP_CACHE.data.BACKSTORY_PARTICIPLE_PREPS[spanWords[(i + 1)]])) {
                var pIdx = (i + 2);
                if (((((spanWords[pIdx] === "having") || (spanWords[pIdx] === "not")) || (spanWords[pIdx] === "being")) && ((pIdx + 1) < spanWords.length))) {
                  ignoredIdx[pIdx] = 1;
                  pIdx = (pIdx + 1);
                }
                ignoredIdx[pIdx] = 1;
                ignoredTok[spanWords[pIdx]] = 1;
                if ((((pIdx + 2) < spanWords.length) && (spanWords[(pIdx + 1)] === "and"))) {
                  ignoredIdx[(pIdx + 2)] = 1;
                  ignoredTok[spanWords[(pIdx + 2)]] = 1;
                }
              }
            }
            for (var j = 0; j < spanWords.length; j++) {
              if ((!ignoredIdx[j])) {
                activeTok[spanWords[j]] = 1;
              }
            }
            var found = [];
            var vList = (Array.isArray(ctxVerbs) ? ctxVerbs : []);
            var lowerSpan = String((spanText || "")).toLowerCase();
            for (var vi = 0; vi < vList.length; vi++) {
              var ve = vList[vi];
              var roleStr = String((ve.role || ""));
              if ((((roleStr === "negate_diverge") || (roleStr === "without_diverge")) || (roleStr.indexOf("query_") === 0))) {
                continue;
              }
              var vTok = foldAccentsAscii(stripPossessiveTailBp(stripEdgePunct((ve.src || ""))).toLowerCase());
              if ((!vTok)) {
                continue;
              }
              if (((!activeTok[vTok]) && (ignoredTok[vTok] || (lowerSpan.indexOf(vTok) === (-1))))) {
                continue;
              }
              var cmv = mapVerbToMotion(ve);
              if ((cmv && (found.indexOf(cmv) === (-1)))) {
                found.push(cmv);
              }
            }
            var filteredWords = [];
            for (var k = 0; k < spanWords.length; k++) {
              if ((!ignoredIdx[k])) {
                filteredWords.push(spanWords[k]);
              }
            }
            var lexFound = extractSpanMotionVerbs(filteredWords);
            for (var li = 0; li < lexFound.length; li++) {
              if ((found.indexOf(lexFound[li]) === (-1))) {
                found.push(lexFound[li]);
              }
            }
            return found;
          }
          function countSetHits(words, dict) {
            /* @dqf:L1194 [= MESH] */
            var cnt = 0;
            for (var i = 0; i < words.length; i++) {
              var w = words[i];
              var st = stemTokenLower(w);
              if ((dict[w] || (st && dict[st]))) {
                cnt += 1;
              }
            }
            return cnt;
          }
          function detectPrimarySubjectNumber(sentences) {
            /* @dqf:L1207 [= MESH] */
            if (((!Array.isArray(sentences)) || (sentences.length === 0))) {
              return "singular";
            }
            var s0 = String((sentences[0] || "")).trim();
            if ((!s0)) {
              return "singular";
            }
            var segs = s0.split(",");
            var mainIdx = 0;
            var _wbCap_30 = 1048576, _wbCnt_30 = 0;
            while ((mainIdx < (segs.length - 1))) {
              if (++_wbCnt_30 > _wbCap_30) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_30); }
              var fw = extractClauseWordsLower(segs[mainIdx]);
              if (((fw.length > 0) && BP_CACHE.data.INTRO_PREPS[fw[0]])) {
                mainIdx += 1;
              } else {
                break;
              }
            }
            var mainClause = segs.slice(mainIdx).join(" ");
            var subCut = cutBeforeSubordinateConjBp(mainClause);
            var words = extractClauseWordsLower(subCut);
            if ((words.length === 0)) {
              return "singular";
            }
            var subjWords = [];
            var verbWord = "";
            var i = 0;
            var _wbCap_31 = 1048576, _wbCnt_31 = 0;
            while (((i < words.length) && (i < 12))) {
              if (++_wbCnt_31 > _wbCap_31) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_31); }
              var w = words[i];
              if ((BP_CACHE.data.FINITE_AUX_SING[w] || BP_CACHE.data.FINITE_AUX_PLUR[w])) {
                verbWord = w;
                break;
              }
              if ((((((i > 0) && (w.length > 3)) && BP_CACHE.data.STEM_TO_MOTION[stemTokenLower(w)]) && (!BP_CACHE.data.SINGULAR_DETS[w])) && (!BP_CACHE.data.PLURAL_SUBJ_TOKENS[w]))) {
                verbWord = w;
                break;
              }
              subjWords.push(w);
              i += 1;
            }
            var hasAndInSubj = (subjWords.indexOf("and") > 0);
            for (var j = 0; j < subjWords.length; j++) {
              if (BP_CACHE.data.DUAL_SUBJ_TOKENS[subjWords[j]]) {
                return "dual";
              }
            }
            for (var k = 0; k < subjWords.length; k++) {
              if (BP_CACHE.data.PLURAL_SUBJ_TOKENS[subjWords[k]]) {
                return "plural";
              }
            }
            if (hasAndInSubj) {
              return "dual";
            }
            if (BP_CACHE.data.FINITE_AUX_PLUR[verbWord]) {
              return "plural";
            }
            if (BP_CACHE.data.FINITE_AUX_SING[verbWord]) {
              return "singular";
            }
            if (((subjWords.length > 0) && BP_CACHE.data.SINGULAR_DETS[subjWords[0]])) {
              return "singular";
            }
            if ((((verbWord && (verbWord.length > 3)) && (verbWord.slice((-1)) === "s")) && (verbWord.slice((-2)) !== "ss"))) {
              return "singular";
            }
            return "singular";
          }
          function filterOutBackstorySpanWords(spanWords) {
            /* @dqf:L1277 [= MESH] */
            var out = [];
            var skipLeft = 0;
            for (var i = 0; i < spanWords.length; i++) {
              var w = spanWords[i];
              if ((skipLeft > 0)) {
                if (BP_CACHE.data.BACKSTORY_STOP_CONJ[w]) {
                  skipLeft = 0;
                  out.push(w);
                } else {
                  skipLeft -= 1;
                }
                continue;
              }
              if (((((i + 2) < spanWords.length) && BP_CACHE.data.BACKSTORY_PARTICIPLE_HEADS[w]) && BP_CACHE.data.BACKSTORY_PARTICIPLE_PREPS[spanWords[(i + 1)]])) {
                skipLeft = 6;
                continue;
              }
              out.push(w);
            }
            return out;
          }
          function detectCastArchetype(earlyWords, transitHits, sentences) {
            /* @dqf:L1301 [= MESH] */
            var subjNum = detectPrimarySubjectNumber(sentences);
            var cleanEarly = filterOutBackstorySpanWords(earlyWords);
            var dyadHits = countSetHits(cleanEarly, BP_CACHE.data.DYAD_SET);
            var partnerHits = countSetHits(cleanEarly, BP_CACHE.data.BONDED_PARTNER_SET);
            var crewHits = countSetHits(cleanEarly, BP_CACHE.data.CREW_SET);
            var rivalHits = countSetHits(cleanEarly, BP_CACHE.data.RIVAL_SET);
            if ((subjNum === "dual")) {
              return "dyad";
            }
            if ((subjNum === "singular")) {
              if ((partnerHits > 0)) {
                return "dyad";
              }
              return ((transitHits > 0) ? "transit_operator" : "solitary");
            }
            if (((dyadHits > 0) && (dyadHits >= crewHits))) {
              return "dyad";
            }
            if (((rivalHits > 0) && (rivalHits >= crewHits))) {
              return "rivals";
            }
            if ((crewHits > 0)) {
              return "crew";
            }
            return ((transitHits > 0) ? "transit_operator" : "solitary");
          }
          function dedupeSentences(proseStr) {
            /* @dqf:L1330 [= MESH] */
            var sents = matchSentenceChunksBp(String((proseStr || "")));
            var seen = Object.create(null);
            var kept = [];
            for (var i = 0; i < sents.length; i++) {
              var s = sents[i].trim();
              if ((!s)) {
                continue;
              }
              var key = s.toLowerCase();
              if ((!seen[key])) {
                seen[key] = 1;
                kept.push(s);
              }
            }
            return kept.join(" ");
          }
          function hasCrossSentenceFourgramEcho(proseStr) {
            /* @dqf:L1349 [= MESH] */
            var sents = matchSentenceChunksBp(String((proseStr || "")));
            if ((sents.length < 2)) {
              return false;
            }
            var globalSeen = Object.create(null);
            for (var si = 0; si < sents.length; si++) {
              var words = extractClauseWordsLower(sents[si]);
              var localSeen = Object.create(null);
              var wi = 0;
              var _wbCap_32 = 1048576, _wbCnt_32 = 0;
              while (((wi + 3) < words.length)) {
                if (++_wbCnt_32 > _wbCap_32) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_32); }
                var gram = ((((((words[wi] + " ") + words[(wi + 1)]) + " ") + words[(wi + 2)]) + " ") + words[(wi + 3)]);
                if ((gram.length < 15)) {
                  wi += 1;
                  continue;
                }
                if (globalSeen[gram]) {
                  return true;
                }
                localSeen[gram] = 1;
                wi += 1;
              }
              var keys = Object.keys(localSeen);
              for (var ki = 0; ki < keys.length; ki++) {
                globalSeen[keys[ki]] = 1;
              }
            }
            return false;
          }
          function normalizeSpec(spec) {
            /* @dqf:L1380 [= MESH] */
            var s = (spec || {});
            var tier = Math.max(0, Math.min(2, cleanZero(Math.trunc((s.tier || 0)))));
            var cIdx = (((typeof (s.circuit)) === "number") ? (s.circuit & 7) : Math.max(0, CIRCUITS.indexOf(String((s.circuit || "P0")))));
            var vIdx = (((typeof (s.vessel)) === "number") ? (s.vessel & 3) : Math.max(0, VESSELS.indexOf(String((s.vessel || "A")))));
            var tIdx = (((typeof (s.terminal)) === "number") ? (s.terminal & 3) : Math.max(0, TERMINALS.indexOf(String((s.terminal || "T0")))));
            var rawCodes = (Array.isArray(s.verbCodes) ? s.verbCodes : []);
            var maxVerbs = (getZintOps() ? 16 : 8);
            var codes = [];
            var i = 0;
            var _wbCap_33 = 1048576, _wbCnt_33 = 0;
            while (((i < rawCodes.length) && (codes.length < maxVerbs))) {
              if (++_wbCnt_33 > _wbCap_33) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_33); }
              var item = rawCodes[i];
              var c = (((typeof (item)) === "string") ? (BP_CACHE.data.VERB_NAME_TO_CODE[item] || 0) : cleanZero(Math.trunc((item || 0))));
              if (((c >= 1) && (c <= 18))) {
                codes.push(c);
              }
              i += 1;
            }
            return { "tier": tier, "circuitIdx": cIdx, "vesselIdx": vIdx, "terminalIdx": tIdx, "circuit": CIRCUITS[cIdx], "vessel": VESSELS[vIdx], "terminal": TERMINALS[tIdx], "verbCodes": codes, "verbNames": verbNamesForCodes(codes) };
          }
          function stepRotor65537(rA, rB, g0, g1) {
            /* @dqf:L1402 [= MESH] */
            var pA = ((rA + 1) % 65537);
            var pB = ((65537 - ((rB + 1) % 65537)) % 65537);
            var nA = (((((pA * g0) + ((2 * pB) * g1)) % 65537) + 65537) % 65537);
            var nB = (((((pA * g1) + (pB * g0)) % 65537) + 65537) % 65537);
            return [cleanZero(nA), cleanZero(nB)];
          }
          function encodeTopologySpec(specIn) {
            /* @dqf:L1411 [= MESH] */
            if (((specIn === null) || ((typeof (specIn)) !== "object"))) {
              throw new TypeError("dqf.bare_prose.encode: expected topology spec object or datum array.");
            }
            var ns = normalizeSpec(specIn);
            var hdr9 = (((((((ns.tier & 3)) | 0) << (7)) | ((((ns.circuitIdx & 7)) | 0) << (4))) | ((((ns.vesselIdx & 3)) | 0) << (2))) | (ns.terminalIdx & 3));
            var rA = 1;
            var rB = 0;
            var hStep = stepRotor65537(rA, rB, ((hdr9 % 31) + 3), (((ns.circuitIdx + 1) * 2) + ns.vesselIdx));
            rA = hStep[0];
            rB = hStep[1];
            for (var i = 0; i < ns.verbCodes.length; i++) {
              var vc = ns.verbCodes[i];
              var gv = BP_CACHE.data.VERB_GENS[vc];
              var st = stepRotor65537(rA, rB, (gv[0] + vc), gv[1]);
              rA = st[0];
              rB = st[1];
            }
            var bNum = cleanZero(((rA * 257) + rB));
            var Z = getZintOps();
            if (Z) {
              var acc = Z.Z1.shl(9).add(Z.fromNum(hdr9));
              for (var j = 0; j < ns.verbCodes.length; j++) {
                acc = acc.shl(5).add(Z.fromNum(ns.verbCodes[j]));
              }
              var aZ = acc.shl(1).add(Z.Z1);
              return [aZ, Z.fromNum(bNum)];
            }
            var acc53 = (512 + hdr9);
            for (var k = 0; k < ns.verbCodes.length; k++) {
              acc53 = ((acc53 * 32) + ns.verbCodes[k]);
            }
            var a53 = ((acc53 * 2) + 1);
            return [cleanZero(a53), bNum];
          }
          function decodeTopologyPair(pair) {
            /* @dqf:L1448 [= MESH] */
            if (((!Array.isArray(pair)) || (pair.length < 2))) {
              throw new RangeError("Invalid bare_prose register pair.");
            }
            var codesRev = [];
            var hdr9 = 0;
            var bNum = 0;
            var Z = getZintOps();
            if (Z) {
              var a = Z.from(pair[0]);
              var b = Z.from(pair[1]);
              if (((!a.isOdd()) || a.lt(Z.fromNum(1025)))) {
                throw new Error("Invalid bare_prose sentinel in aTrack.");
              }
              bNum = b.toNumber();
              var cur = a.shr(1);
              var _wbCap_34 = 1048576, _wbCnt_34 = 0;
              while (cur.ge(Z.fromNum(1024))) {
                if (++_wbCnt_34 > _wbCap_34) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_34); }
                var vCode = (cur.low32() & 31);
                if (((vCode < 1) || (vCode > 18))) {
                  throw new Error((("Out-of-range motion verb code " + vCode) + " in bare_prose."));
                }
                codesRev.push(vCode);
                cur = cur.shr(5);
              }
              if ((cur.lt(Z.fromNum(512)) || cur.ge(Z.fromNum(1024)))) {
                throw new Error("Corrupted 9-bit bare_prose header sentinel.");
              }
              hdr9 = (cur.low32() & 511);
            } else {
              var aN = cleanZero(Math.trunc(pair[0]));
              var bN = cleanZero(Math.trunc(pair[1]));
              if ((((aN % 2) === 0) || (aN < 1025))) {
                throw new Error("Invalid 53-bit bare_prose sentinel.");
              }
              bNum = bN;
              var cur53 = cleanZero(Math.trunc(((aN - 1)) / 2));
              var _wbCap_35 = 1048576, _wbCnt_35 = 0;
              while ((cur53 >= 1024)) {
                if (++_wbCnt_35 > _wbCap_35) { throw new RangeError("dqf.bare_prose: WHILE_BOUNDED exceeded cap " + _wbCap_35); }
                var vc53 = (cur53 % 32);
                if (((vc53 < 1) || (vc53 > 18))) {
                  throw new Error("Out-of-range 53-bit motion verb code.");
                }
                codesRev.push(vc53);
                cur53 = cleanZero(Math.trunc((cur53) / 32));
              }
              if (((cur53 < 512) || (cur53 >= 1024))) {
                throw new Error("Corrupted 53-bit bare_prose header sentinel.");
              }
              hdr9 = (cur53 - 512);
            }
            codesRev.reverse();
            var tier = ((((hdr9) >>> 0) >>> (7)) & 3);
            var cIdx = ((((hdr9) >>> 0) >>> (4)) & 7);
            var vIdx = ((((hdr9) >>> 0) >>> (2)) & 3);
            var tIdx = (hdr9 & 3);
            if ((tier > 2)) {
              throw new Error(("Invalid bare_prose tier " + tier));
            }
            var rA = 1;
            var rB = 0;
            var hStep = stepRotor65537(rA, rB, ((hdr9 % 31) + 3), (((cIdx + 1) * 2) + vIdx));
            rA = hStep[0];
            rB = hStep[1];
            for (var i = 0; i < codesRev.length; i++) {
              var vcr = codesRev[i];
              var gv = BP_CACHE.data.VERB_GENS[vcr];
              var st = stepRotor65537(rA, rB, (gv[0] + vcr), gv[1]);
              rA = st[0];
              rB = st[1];
            }
            if ((cleanZero(((rA * 257) + rB)) !== bNum)) {
              throw new Error("Fermat-65537 phase-rotor mismatch in bare_prose decode.");
            }
            return { "tier": tier, "circuit": CIRCUITS[cIdx], "vessel": VESSELS[vIdx], "terminal": TERMINALS[tIdx], "verbCodes": codesRev };
          }
          function verbNamesForCodes(codes) {
            /* @dqf:L1524 [= MESH] */
            var list = (Array.isArray(codes) ? codes : []);
            var out = [];
            for (var i = 0; i < list.length; i++) {
              var c = cleanZero(Math.trunc((list[i] || 0)));
              if (((c >= 1) && (c < MOTION_VERBS.length))) {
                out.push(MOTION_VERBS[c]);
              }
            }
            return out;
          }
          function synthesizeFromRosetta(inputCtx) {
            /* @dqf:L1537 [= MESH] */
            var ctx = (inputCtx || {});
            if (((typeof (inputCtx)) === "string")) {
              var wOps = getWireOps();
              if ((wOps && ((typeof (wOps.encodeTextToRosetta)) === "function"))) {
                ctx = wOps.encodeTextToRosetta(inputCtx, "kinematic_uleb");
              } else {
                ctx = { "rawText": inputCtx, "wordCount": splitWsBp(inputCtx).length, "nouns": [], "verbs": [] };
              }
            }
            var rawText = String((ctx.rawText || "")).trim();
            var paragraphs = splitParagraphs(rawText);
            var sentences = splitSentences(rawText);
            var clauses = splitClauses(rawText);
            var allWords = extractClauseWordsLower(rawText);
            var wordCount = (((typeof (ctx.wordCount)) === "number") ? ctx.wordCount : allWords.length);
            var nouns = (Array.isArray(ctx.nouns) ? ctx.nouns : []);
            var verbs = (Array.isArray(ctx.verbs) ? ctx.verbs : []);
            var exclusionFence = collectExclusionFence(rawText, nouns);
            var seed16 = (((typeof (ctx.chiral16)) === "number") ? (ctx.chiral16 & 65535) : computeTextSeed16(rawText));
            var motionVerbs = [];
            var motionCodes = [];
            for (var i = 0; i < verbs.length; i++) {
              var ve = verbs[i];
              var roleStr = String((ve.role || ""));
              if ((((roleStr === "negate_diverge") || (roleStr === "without_diverge")) || (roleStr.indexOf("query_") === 0))) {
                continue;
              }
              var mvA = mapVerbToMotion(ve);
              if (((mvA && BP_CACHE.data.VERB_NAME_TO_CODE[mvA]) && (motionVerbs.indexOf(mvA) === (-1)))) {
                motionVerbs.push(mvA);
                motionCodes.push(BP_CACHE.data.VERB_NAME_TO_CODE[mvA]);
              }
            }
            var lexicalVerbs = extractSpanMotionVerbs(allWords);
            for (var lvi = 0; lvi < lexicalVerbs.length; lvi++) {
              var mvB = lexicalVerbs[lvi];
              if (((mvB && BP_CACHE.data.VERB_NAME_TO_CODE[mvB]) && (motionVerbs.indexOf(mvB) === (-1)))) {
                motionVerbs.push(mvB);
                motionCodes.push(BP_CACHE.data.VERB_NAME_TO_CODE[mvB]);
              }
            }
            var symCounts = Object.create(null);
            var hasSpeechWedge = false;
            var hasShearSpectrum = false;
            var hasOrderLattice = false;
            var hasTargetAnchor = false;
            var hasTactileProp = 0;
            var terrainSpanHits = 0;
            var enclosureRoomHits = 0;
            var busMediumHits = 0;
            var transitGradHits = 0;
            for (var ni = 0; ni < nouns.length; ni++) {
              var nn = nouns[ni];
              var sym = (nn.sym || "@");
              symCounts[sym] = ((symCounts[sym] || 0) + 1);
              var nr = String((nn.role || ""));
              if (isTactilePropNoun(nn)) {
                hasTactileProp = 1;
              }
              if ((nr === "speech_wedge")) {
                hasSpeechWedge = true;
              }
              if ((nr === "shear_spectrum")) {
                hasShearSpectrum = true;
              }
              if ((nr === "order_lattice")) {
                hasOrderLattice = true;
              }
              if ((nr === "target_anchor")) {
                hasTargetAnchor = true;
              }
              if ((nr === "terrain_span")) {
                terrainSpanHits += 1;
              }
              if ((nr === "enclosure_room")) {
                enclosureRoomHits += 1;
              }
              if ((nr === "bus_medium")) {
                busMediumHits += 1;
              }
              if ((nr === "transit_gradient")) {
                transitGradHits += 1;
              }
            }
            var hasNotBecauseBut = hasNotBecauseButBp(rawText);
            var hasContrast = (hasNotBecauseBut || hasAnyWordPhraseCiBp(rawText, ["instead of", "rather than", "neither", "without", "pretext"]));
            var hasIfWhen = hasAnyWordPhraseCiBp(rawText, ["if", "when", "whenever", "unless", "provided", "once"]);
            var hasBefore = hasAnyWordPhraseCiBp(rawText, ["before"]);
            var hasWhile = hasAnyWordPhraseCiBp(rawText, ["while", "meanwhile", "whereas", "against"]);
            var isQuestion = endsWithQuestionBp(rawText);
            var useThreeActArc = ((paragraphs.length >= 2) || (sentences.length >= 3));
            var tier = 2;
            if (((!rawText) || ((wordCount <= 6) && (motionVerbs.length === 0)))) {
              tier = 0;
            } else if ((((((!useThreeActArc) && (wordCount <= 14)) && (motionVerbs.length <= 2)) && (!hasSemiColonOrBangBp(rawText))) && (!hasNotBecauseBut))) {
              tier = 1;
            }
            var finalSentWords = ((sentences.length > 0) ? extractClauseWordsLower(sentences[(sentences.length - 1)]) : []);
            var finalClauseWords = ((clauses.length > 0) ? extractClauseWordsLower(clauses[(clauses.length - 1)]) : finalSentWords);
            var tailWords = ((finalSentWords.length >= 8) ? finalSentWords : ((clauses.length >= 2) ? extractClauseWordsLower(clauses.slice((clauses.length - 2)).join(" ")) : ((finalClauseWords.length > 0) ? finalClauseWords : allWords)));
            var pursuitHits = countSetHits(allWords, BP_CACHE.data.PURSUIT_SET);
            var clockStrainHits = countSetHits(allWords, BP_CACHE.data.CLOCK_STRAIN_SET);
            var terrainWeatherHits = countSetHits(allWords, BP_CACHE.data.TERRAIN_WEATHER_SET);
            var hazardHits = (clockStrainHits + terrainWeatherHits);
            var transitHits = countSetHits(allWords, BP_CACHE.data.TRANSIT_SET);
            var stealthHits = countSetHits(allWords, BP_CACHE.data.STEALTH_P1_SET);
            var pressureP6Hits = countSetHits(allWords, BP_CACHE.data.PRESSURE_P6_SET);
            var driftAllHits = countSetHits(allWords, BP_CACHE.data.TEMPORAL_DRIFT_SET);
            var strictGateHits = countSetHits(allWords, BP_CACHE.data.GATE_STRICT_SET);
            var tailHardRupture = countSetHits(tailWords, BP_CACHE.data.HARD_RUPTURE_SET);
            var tailDrift = countSetHits(tailWords, BP_CACHE.data.TEMPORAL_DRIFT_SET);
            var tailResonance = countSetHits(tailWords, BP_CACHE.data.RESONANCE_T1_SET);
            var tailSafeDrain = countSetHits(tailWords, BP_CACHE.data.SAFE_DRAIN_T0_SET);
            var tailCharged = countSetHits(tailWords, BP_CACHE.data.CHARGED_T2_SET);
            var bondTicks = [];
            var strainTicks = [];
            var clList = ((clauses.length > 0) ? clauses : (rawText ? [rawText] : []));
            var hasLateRecovery = (((tailResonance + tailSafeDrain) > 0) && (tailHardRupture === 0));
            for (var ci = 0; ci < clList.length; ci++) {
              var cw = extractClauseWordsLower(clList[ci]);
              var isLastCl = (ci === (clList.length - 1));
              var cHard = countSetHits(cw, BP_CACHE.data.HARD_RUPTURE_SET);
              var cDrift = countSetHits(cw, BP_CACHE.data.TEMPORAL_DRIFT_SET);
              var cRes = countSetHits(cw, BP_CACHE.data.RESONANCE_T1_SET);
              var cSafe = countSetHits(cw, BP_CACHE.data.SAFE_DRAIN_T0_SET);
              var cChg = countSetHits(cw, BP_CACHE.data.CHARGED_T2_SET);
              var cHaz = countSetHits(cw, BP_CACHE.data.HAZARD_ENV_SET);
              var cP6 = countSetHits(cw, BP_CACHE.data.PRESSURE_P6_SET);
              var hazBondDrag = (((!isLastCl) && hasLateRecovery) ? 0 : (((cHaz > 0) && (cHard > 0)) ? (-2) : 0));
              var endRecoveryBoost = (((isLastCl && ((cRes + cSafe) > 0)) && (cHard === 0)) ? 4 : 0);
              var bAmp = clampAmp20(((((((cRes * 8) + (cSafe * 3)) - (cHard * 11)) - (cDrift * 5)) + hazBondDrag) + endRecoveryBoost));
              var sAmp = clampAmp20((((((((cChg * 6) + (cP6 * 6)) + ((isLastCl && hasLateRecovery) ? 0 : (cHaz * 4))) + (cHard * 4)) - (cSafe * 8)) - (cRes * 3)) - endRecoveryBoost));
              bondTicks.push(bAmp, bAmp, bAmp);
              strainTicks.push(sAmp, sAmp, sAmp);
            }
            var dcBond = evalS20Fir8(bondTicks);
            var dcStrain = evalS20Fir8(strainTicks);
            var vessel = "B";
            var hasStrictCustodial = hasAnyWordPhraseCiBp(rawText, ["prison", "penitentiary", "cell", "cellblock", "asylum", "bunker", "submarine", "vault", "deliberation", "jury"]);
            var hasSoftStationWard = hasAnyWordPhraseCiBp(rawText, ["ward", "station"]);
            var hasPocketCue = hasAnyWordPhraseCiBp(rawText, ["barn", "cabin", "apartment", "loft", "rooftop", "cathedral", "church", "club", "diner", "restaurant", "tavern", "bar", "warehouse", "compound", "hideout", "corner", "trap", "posse", "mob", "margin", "pocket", "siege", "beset", "city"]);
            var gateIsDominant = ((strictGateHits > 0) && ((strictGateHits * 45) >= Math.max(1, wordCount)));
            var hasWideGeoLex = hasAnyWordPhraseCiBp(rawText, ["across", "ranch", "ranches", "valley", "road", "highway", "channel", "strait", "open", "network", "field", "fields", "land", "summit", "north", "country", "coast", "ocean", "sea", "jungle", "river", "desert", "wilderness", "frontier", "island", "shore", "miles", "overseas", "abroad", "homeward"]);
            var hasOpenRouteCue = ((((transitHits >= 2) || hasWideGeoLex) || ((terrainSpanHits > enclosureRoomHits) && ((terrainSpanHits + transitGradHits) >= 1))) || ((transitHits >= 1) && (((terrainSpanHits >= 1) || (transitGradHits >= 1)) || (driftAllHits >= 2))));
            var hasCustodialEnclosure = (hasStrictCustodial || (hasSoftStationWard && (!hasOpenRouteCue)));
            if ((gateIsDominant && (!transitHits))) {
              vessel = "B";
            } else if ((hasCustodialEnclosure && (pursuitHits <= 1))) {
              vessel = "A";
            } else if ((hasPocketCue || (((pressureP6Hits >= 2) && (pursuitHits > 0)) && (!hasOpenRouteCue)))) {
              vessel = "C";
            } else if (hasOpenRouteCue) {
              vessel = "D";
            } else if ((((enclosureRoomHits > 0) && (pursuitHits <= 1)) && (terrainSpanHits === 0))) {
              vessel = "A";
            } else if ((((wordCount <= 45) && (((symCounts["|"] || 0) > 0) || (busMediumHits > 0))) && ((hasBefore || hasIfWhen) || (stealthHits > 0)))) {
              vessel = "B";
            } else if (((((((((symCounts["^"] || 0) > 0) || (pressureP6Hits > 0)) || (pursuitHits > 0)) || (hazardHits > 0)) || (tailHardRupture > 0)) || (motionVerbs.indexOf("clamp") !== (-1))) || hasShearSpectrum)) {
              vessel = "C";
            } else if (((((driftAllHits > 0) || (transitHits > 0)) || (terrainSpanHits > 0)) || (transitGradHits > 0))) {
              vessel = "D";
            }
            var circuit = "P0";
            var terminal = "T2";
            var t3Mode = "none";
            if ((tier === 0)) {
              circuit = "P0";
              vessel = "A";
              terminal = "T0";
            } else {
              var scoreP = [2, (-1000), 0, 0, 0, 0, 0, 0];
              if (((motionVerbs.length <= 1) && (clList.length <= 1))) {
                scoreP[0] += 8;
              }
              var nonHazardStealth = (((((hazardHits > 0) && (stealthHits <= 1)) && hasAnyWordPhraseCiBp(rawText, ["slip", "slipped", "slipping"])) && (!hasAnyWordPhraseCiBp(rawText, ["bypass", "feint", "decoy", "sneak", "smuggle", "distract", "diversion"]))) ? 0 : stealthHits);
              if (((nonHazardStealth > 0) && ((nonHazardStealth * 60) >= Math.max(1, wordCount)))) {
                scoreP[1] = (((nonHazardStealth * 9) + (((symCounts["|"] || 0) > 0) ? 3 : 0)) + (((symCounts["~"] || 0) > 0) ? 2 : 0));
              }
              if ((hasIfWhen && (wordCount <= 60))) {
                scoreP[2] += 6;
              }
              if ((hasBefore && (wordCount <= 60))) {
                scoreP[2] += 3;
              }
              if (((transitHits > 0) && (hazardHits > 0))) {
                scoreP[2] += ((transitHits + hazardHits) * 4);
              }
              if (((tailSafeDrain > 0) && (wordCount <= 80))) {
                scoreP[2] += (tailSafeDrain * 3);
              }
              if (hasNotBecauseBut) {
                scoreP[3] += 18;
              }
              if ((hasContrast && (wordCount <= 80))) {
                scoreP[3] += 7;
              }
              if (((motionVerbs.indexOf("retain") !== (-1)) || (motionVerbs.indexOf("uncover") !== (-1)))) {
                scoreP[3] += 3;
              }
              if ((hasWhile && (wordCount <= 70))) {
                scoreP[4] += 5;
              }
              if ((((tailResonance > 0) && (transitHits === 0)) && (pursuitHits === 0))) {
                scoreP[4] += (tailResonance * 5);
              }
              if (((motionVerbs.indexOf("align") !== (-1)) && ((motionVerbs.indexOf("pivot") !== (-1)) || (motionVerbs.indexOf("brace") !== (-1))))) {
                scoreP[4] += 4;
              }
              if ((((driftAllHits > 0) && (tailHardRupture === 0)) && (pursuitHits === 0))) {
                scoreP[5] += (driftAllHits * 6);
              }
              if (((((motionVerbs.indexOf("decouple") !== (-1)) && (pressureP6Hits === 0)) && (hazardHits === 0)) && (pursuitHits === 0))) {
                scoreP[5] += 7;
              }
              if ((pressureP6Hits > 0)) {
                scoreP[6] += (pressureP6Hits * 6);
              }
              if ((pursuitHits > 0)) {
                scoreP[6] += (pursuitHits * 5);
              }
              if ((hasSpeechWedge && ((symCounts["^"] || 0) > 0))) {
                scoreP[6] += 7;
              }
              if (((tailHardRupture > 0) && (pressureP6Hits > 0))) {
                scoreP[6] += 8;
              }
              if ((((motionVerbs.length >= 3) && (tailHardRupture === 0)) && (nonHazardStealth === 0))) {
                scoreP[7] += 5;
              }
              if (hasAnyWordPhraseCiBp(rawText, ["step", "steps", "stage", "stages", "climb", "climbs", "ratchet", "sequence", "layer"])) {
                scoreP[7] += 5;
              }
              var pPriority = [6, 3, 5, 2, 1, 4, 7, 0];
              var bestP = 0;
              var bestPScore = (-9999);
              for (var pi = 0; pi < pPriority.length; pi++) {
                var candP = pPriority[pi];
                if ((scoreP[candP] > bestPScore)) {
                  bestPScore = scoreP[candP];
                  bestP = candP;
                }
              }
              circuit = CIRCUITS[bestP];
              var bondStronglyNeg = (cmpZ2PairInt(dcBond[0], dcBond[1], (-2), 0) <= 0);
              var bondModeratelyPos = (cmpZ2PairInt(dcBond[0], dcBond[1], 3, 0) >= 0);
              var strainDrainedOrCalm = (cmpZ2PairInt(dcStrain[0], dcStrain[1], 1, 0) <= 0);
              if (((tailHardRupture > 0) && (bondStronglyNeg || (tailHardRupture > (tailResonance + tailSafeDrain))))) {
                terminal = "T3";
                t3Mode = "hard";
              } else if (((((tailDrift > 0) && (tailHardRupture === 0)) && (tailDrift > tailResonance)) && (bondStronglyNeg || (circuit === "P5")))) {
                terminal = "T3";
                t3Mode = "drift";
              } else if ((((tailResonance > 0) && ((tailHardRupture === 0) || ((tailResonance + tailSafeDrain) > tailHardRupture))) && (bondModeratelyPos || (tailResonance >= 1)))) {
                terminal = "T1";
              } else if ((((tailSafeDrain > 0) && ((tailHardRupture === 0) || (tailSafeDrain >= tailHardRupture))) && (strainDrainedOrCalm || (tailSafeDrain > tailCharged)))) {
                terminal = "T0";
              } else if ((bondStronglyNeg && (!hasLateRecovery))) {
                terminal = "T3";
                t3Mode = (((tailDrift > 0) || ((driftAllHits > 0) && (pursuitHits === 0))) ? "drift" : "hard");
              } else if (((((strainDrainedOrCalm && (!isQuestion)) && (tailCharged === 0)) && (!hasNotBecauseBut)) && (circuit === "P2"))) {
                terminal = "T0";
              } else {
                terminal = "T2";
              }
            }
            var isOutdoorTransitHazard = ((pursuitHits === 0) && (((terrainWeatherHits > 0) || (transitHits >= 2)) || ((transitHits === 1) && (vessel === "D"))));
            var verbFlags = { "hasTactileProp": hasTactileProp, "isIndoor": ((((vessel === "A") || (vessel === "B")) && (transitHits === 0)) ? 1 : 0) };
            var vb = BP_CACHE.data.VESSEL_BANK[vessel];
            var vLead = pickRotor(vb.lead, seed16, 0);
            var vMid = pickRotor(vb.mid, seed16, 1);
            var vClose = pickRotor(vb.close, seed16, 2);
            var tailBankKey = ((terminal === "T3") ? ((t3Mode === "drift") ? "T3_DRIFT" : "T3_HARD") : terminal);
            var prose = "";
            if ((tier === 0)) {
              var t0Idle = ["An unloaded opening signal registers across a quiet baseline without introducing frontal resistance, settling immediately back to neutral equilibrium.", "A brief sub-threshold pulse crosses an uncontested floor with zero active preload, resting cleanly at baseline equilibrium.", "Across an idle boundary channel, a minimal contact marker registers without shear or lockup and settles at quiet equilibrium.", "A light baseline ping touches an open floor without contested load and returns directly to rest."];
              prose = (rawText ? pickRotor(t0Idle, seed16, 0) : "No active collision vector is loaded; the baseline field rests at quiet zero-preload equilibrium.");
            } else if ((tier === 1)) {
              var mv0 = (motionVerbs[0] || "pivot");
              var mv1 = ((motionVerbs[1] && (motionVerbs[1] !== mv0)) ? motionVerbs[1] : "");
              if (isQuestion) {
                prose = ((((vLead + ", a directed inquiry probes whether active agencies can ") + verbPhrase(mv0, seed16, 0, verbFlags)) + (mv1 ? (" and " + verbPhrase(mv1, seed16, 1, verbFlags)) : "")) + " before committing durable state.");
              } else if (mv1) {
                prose = (((((((vLead + ", an initiating vector moves to ") + verbPhrase(mv0, seed16, 0, verbFlags)) + " before acting to ") + verbPhrase(mv1, seed16, 1, verbFlags)) + ", clearing ") + vMid) + " without residual lockup.");
              } else {
                prose = (((vLead + ", a focused impulse acts to ") + verbPhrase(mv0, seed16, 0, verbFlags)) + " before settling cleanly onto the baseline floor.");
              }
            } else if (useThreeActArc) {
              var nSent = sentences.length;
              var cut1 = Math.max(1, cleanZero(Math.trunc((nSent) / 3)));
              var cut2 = Math.max((cut1 + 1), cleanZero(Math.trunc(((nSent * 2)) / 3)));
              if ((cut2 >= nSent)) {
                cut2 = Math.max(1, (nSent - 1));
              }
              var act1Span = sentences.slice(0, cut1).join(" ");
              var act2Span = sentences.slice(cut1, cut2).join(" ");
              var act3Span = sentences.slice(cut2).join(" ");
              var act1Words = extractClauseWordsLower(act1Span);
              var act2Words = extractClauseWordsLower(act2Span);
              var act3Words = extractClauseWordsLower(act3Span);
              var act1HardRupture = countSetHits(act1Words, BP_CACHE.data.HARD_RUPTURE_SET);
              var castKey = detectCastArchetype((act1Words.length ? act1Words : allWords), transitHits, sentences);
              var castSlot = pickDisjointIndex(seed16, 0, BP_CACHE.data.CAST_BANK[castKey].length);
              var castPhrase = BP_CACHE.data.CAST_BANK[castKey][castSlot];
              var castIsPlural = Boolean((BP_CACHE.data.CAST_PLURAL_MASK[castKey] && BP_CACHE.data.CAST_PLURAL_MASK[castKey][castSlot]));
              var act1Verbs = extractActMotionVerbs(act1Span, act1Words, verbs);
              var act2Verbs = extractActMotionVerbs(act2Span, act2Words, verbs);
              var act3Verbs = extractActMotionVerbs(act3Span, act3Words, verbs);
              var act1VerbFlags = { "hasTactileProp": computeSpanTactileProp(act1Words, nouns, hasTactileProp), "isIndoor": verbFlags.isIndoor };
              var act2VerbFlags = { "hasTactileProp": computeSpanTactileProp(act2Words, nouns, hasTactileProp), "isIndoor": verbFlags.isIndoor };
              var act3VerbFlags = { "hasTactileProp": computeSpanTactileProp(act3Words, nouns, hasTactileProp), "isIndoor": verbFlags.isIndoor };
              var usedVerbs = Object.create(null);
              var hasExplicitCounterHunt = hasAnyWordPhraseCiBp(rawText, ["avenge", "avenges", "avenging", "revenge", "vengeance", "hunts down", "hunting down"]);
              var earlyLossRevengeArc = (((act1HardRupture >= 2) && (nSent >= 4)) && hasExplicitCounterHunt);
              var act1CustodialLead = "";
              if (((!earlyLossRevengeArc) && (act1Verbs.indexOf("decouple") !== (-1)))) {
                for (var cvi = 0; cvi < act1Verbs.length; cvi++) {
                  if (BP_CACHE.data.CUSTODIAL_STABILIZE_VERBS[act1Verbs[cvi]]) {
                    act1CustodialLead = act1Verbs[cvi];
                    break;
                  }
                }
              }
              var vAct1 = pickDistinctVerb((earlyLossRevengeArc ? ["uncover", "anchor", act1Verbs[0]] : [act1CustodialLead, act1Verbs[0], motionVerbs[0]]), ["anchor", "press", "pivot"], usedVerbs);
              var vAct1b = "";
              if (((!earlyLossRevengeArc) && (((act1Verbs.indexOf("shield") !== (-1)) || (castKey === "dyad")) || (act1Verbs.length >= 2)))) {
                var cand1b = ((act1Verbs.indexOf("shield") !== (-1)) ? "shield" : (((act1Verbs[1] === "decouple") && act1CustodialLead) ? "" : act1Verbs[1]));
                vAct1b = pickDistinctVerb([cand1b, ((castKey === "dyad") ? "shield" : "")], ["brace", "retain"], usedVerbs);
              }
              var vAct2 = pickDistinctVerb([((((circuit === "P6") && (!earlyLossRevengeArc)) && (act2Verbs.indexOf("clamp") !== (-1))) ? "clamp" : ""), (earlyLossRevengeArc ? "press" : ""), (((transitHits > 0) && (act2Verbs.indexOf("pivot") !== (-1))) ? "pivot" : ""), act2Verbs[0], act2Verbs[1], motionVerbs[1]], [((circuit === "P6") ? "clamp" : ((circuit === "P1") ? "slip" : "pivot")), "nudge", "brace"], usedVerbs);
              var vAct3 = pickDistinctVerb([(((terminal === "T1") && (act3Verbs.indexOf("align") !== (-1))) ? "align" : ""), (((terminal === "T0") && (act3Verbs.indexOf("settle") !== (-1))) ? "settle" : ""), (((terminal === "T0") && (act3Verbs.indexOf("anchor") !== (-1))) ? "anchor" : ""), (((t3Mode === "drift") && (act3Verbs.indexOf("yield") !== (-1))) ? "yield" : ""), act3Verbs[(act3Verbs.length - 1)], act3Verbs[0]], [((terminal === "T3") ? "decouple" : ((terminal === "T1") ? "align" : ((terminal === "T0") ? "settle" : "brace"))), "retain", "vent"], usedVerbs);
              var beat1Templates = undefined;
              if (earlyLossRevengeArc) {
                beat1Templates = [(((((vLead + ", a brutal opening assault shatters ") + castPhrase) + ", leaving a returning survivor to ") + verbPhrase(vAct1, seed16, 0, act1VerbFlags)) + "."), (((((vLead + ", sudden violent rupture tears apart ") + castPhrase) + " before a revived counter-force rises to ") + verbPhrase(vAct1, seed16, 0, act1VerbFlags)) + "."), (((((("After an ambush violently severs " + castPhrase) + " inside ") + vMid) + ", a relentless returning agent emerges to ") + verbPhrase(vAct1, seed16, 0, act1VerbFlags)) + "."), (((((vLead + ", catastrophic early loss fractures ") + castPhrase) + " and sets a lone avenging vector in motion to ") + verbPhrase(vAct1, seed16, 0, act1VerbFlags)) + ".")];
              } else {
                var vWorks = (castIsPlural ? "work" : "works");
                var vMoves = (castIsPlural ? "move" : "moves");
                var vSeeks = (castIsPlural ? "seek" : "seeks");
                var vSetsOut = (castIsPlural ? "set out" : "sets out");
                var b1TailHorizon = ((vessel === "A") ? " under sustained internal watch" : " beneath an unforgiving outer horizon");
                var b1TailGround = ((vessel === "A") ? " across a tightly bounded floor" : " across shifting ground");
                beat1Templates = [((((((((vLead + ", ") + castPhrase) + " ") + vWorks) + " to ") + verbPhrase(vAct1, seed16, 0, act1VerbFlags)) + (vAct1b ? (" while acting to " + verbPhrase(vAct1b, seed16, 1, act1VerbFlags)) : " along a committed forward course")) + "."), ((((((((vLead + ", baseline momentum takes shape as ") + castPhrase) + " ") + vMoves) + " to ") + verbPhrase(vAct1, seed16, 0, act1VerbFlags)) + (vAct1b ? (" and " + verbPhrase(vAct1b, seed16, 1, act1VerbFlags)) : b1TailHorizon)) + "."), ((((((((vLead + ", an opening trajectory unfolds as ") + castPhrase) + " ") + vSeeks) + " to ") + verbPhrase(vAct1, seed16, 0, act1VerbFlags)) + (vAct1b ? (" while keeping readiness to " + verbPhrase(vAct1b, seed16, 1, act1VerbFlags)) : " without tripping early resistance")) + "."), ((((((((vLead + ", ") + castPhrase) + " ") + vSetsOut) + " to ") + verbPhrase(vAct1, seed16, 0, act1VerbFlags)) + (vAct1b ? (" while working to " + verbPhrase(vAct1b, seed16, 1, act1VerbFlags)) : b1TailGround)) + ".")];
              }
              var beat1 = pickRotor(beat1Templates, seed16, 0);
              var midPressureHits = (countSetHits(act2Words, BP_CACHE.data.PRESSURE_P6_SET) + pressureP6Hits);
              var midStealthHits = countSetHits(act2Words, BP_CACHE.data.STEALTH_P1_SET);
              var v2Phrase = verbPhrase(vAct2, seed16, 2, act2VerbFlags);
              var beat2Templates = undefined;
              if (earlyLossRevengeArc) {
                beat2Templates = [(("Methodically dismantling entrenched adversaries one tier at a time, the counter-campaign moves to " + v2Phrase) + " even when a counter-threat targets a remaining ally."), (("Advancing through the opposing hierarchy step by step, the returning force acts to " + v2Phrase) + " while shielding vulnerable bystanders caught in the crossfire."), (("As entrenched adversaries rally around a central instigator and seize leverage, the advancing counter-force refuses to stall, moving to " + v2Phrase) + "."), (("Cutting upward through the opposing network, sustained counter-pressure acts to " + v2Phrase) + " despite a desperate counter-clamp.")];
              } else if ((((circuit === "P6") || (midPressureHits >= 2)) && (pursuitHits > 0))) {
                beat2Templates = ((vessel === "D") ? [(("Midway across the exposed span, sudden converging pressure forces a hard defensive turn to " + v2Phrase) + " while active pursuers close the flanks."), (("Along the contested middle stretch, an escalating surge forces an urgent move to " + v2Phrase) + " as outside pursuers close the gap."), (("When acute cross-shear spikes along the open corridor, reactive force acts to " + v2Phrase) + " under converging pursuit."), (("An abrupt mid-journey shock compels the forward track to " + v2Phrase) + " while hostile chasers converge across the field.")] : [(("Midway through the arc, unintended over-force triggers an abrupt inward squeeze to " + v2Phrase) + ", drawing converging external pursuit."), (("As containment tightens, an escalating surge trips a hard inward lock to " + v2Phrase) + " while active pursuers close the perimeter."), (("When sudden panic spikes local preload past the safety limit, reactive force acts to " + v2Phrase) + " and draws outside pursuit."), (("An irreversible mid-course misstep acts to " + v2Phrase) + ", collapsing safe clearance as outside chasers converge.")]);
              } else if (isOutdoorTransitHazard) {
                beat2Templates = [(("Midway along the route, escalating environmental shear and a shrinking timing window force an urgent maneuver to " + v2Phrase) + "."), (("As surface traction falters under steepening grade and clock pressure, corrective control acts to " + v2Phrase) + " before the deadline expires."), (("Confronted by mechanical strain and severe weather shear, an active recovery stroke moves to " + v2Phrase) + " without losing forward registration."), (("When terrain hazards and a narrowing schedule threaten the run, coordinated steering acts to " + v2Phrase) + ".")];
              } else if ((((pursuitHits === 0) && (!isOutdoorTransitHazard)) && (clockStrainHits > 0))) {
                beat2Templates = [(("As the remaining timing window narrows inside the enclosure, mounting internal strain forces a focused move to " + v2Phrase) + "."), (("With scheduled hours running short and internal tension climbing, steady custodial control acts to " + v2Phrase) + " before the deadline closes."), (("Under a shrinking countdown and heavy procedural weight, a measured internal turn moves to " + v2Phrase) + " without breaking composure."), (("When late-hour strain tightens against the closing schedule, deliberate restraint acts to " + v2Phrase) + ".")];
              } else if (((circuit === "P6") || (midPressureHits >= 2))) {
                beat2Templates = ((vessel === "D") ? [(("Along the exposed middle stretch, an escalating surge forces a decisive move to " + v2Phrase) + " before narrowing margins stall the run."), (("Midway across the open span, acute cross-load spikes and compels the carrier to " + v2Phrase) + "."), (("Under mounting headwinds across the open track, unbuffered strain acts to " + v2Phrase) + " without losing forward footing."), (("Rising friction along the extended route compresses clearance, forcing active control to " + v2Phrase) + ".")] : [(("As containment tightens, an escalating surge trips a hard inward lock to " + v2Phrase) + ", narrowing the remaining safety margin."), (("Midway through the sequence, acute internal preload spikes and forces a decisive move to " + v2Phrase) + "."), (("Under mounting confinement, unbuffered pressure acts to " + v2Phrase) + " against the surrounding walls."), (("Rising internal friction compresses available room, compelling the trapped vector to " + v2Phrase) + ".")]);
              } else if (((circuit === "P1") && (midStealthHits > 0))) {
                beat2Templates = [(("Rather than contesting the rigid frontal barrier head-on, an oblique feint diverts scrutiny while a compact probe moves to " + v2Phrase) + "."), (("As surface distraction occupies the primary guard, a low-profile sideways pass threads underneath to " + v2Phrase) + "."), (("Side-stepping direct collision, a staged diversion opens just enough clearance to " + v2Phrase) + "."), (("While noisy foreground motion holds attention, an indirect maneuver slips laterally to " + v2Phrase) + ".")];
              } else if (((circuit === "P5") && (t3Mode === "drift"))) {
                beat2Templates = [(("Across the middle span, passing cycles gradually stretch the shared cadence and prompt the paired tracks to " + v2Phrase) + " along widening arcs."), (("Through successive seasons, diverging momentum softly shifts baseline alignment to " + v2Phrase) + " without abrupt collision."), (("As ongoing motion matures, natural phase drift nudges each trajectory to " + v2Phrase) + " onto its own lane."), (("Gradual distance accumulates across the middle phase, leading both paths to " + v2Phrase) + " without friction.")];
              } else if (((circuit === "P3") || hasContrast)) {
                beat2Templates = [(("At the hinge point, visible compliance diverges from quiet leverage as an asymmetric check acts to " + v2Phrase) + "."), (("Instead of forcing a blunt frontal exchange, a contrastive turn separates surface routine from underlying custody to " + v2Phrase) + "."), (("Mid-course friction exposes a hidden dependency, prompting an indirect move to " + v2Phrase) + " without surrendering leverage."), (("Beneath outward procedure, a quiet counter-lever steps in to " + v2Phrase) + ".")];
              } else {
                beat2Templates = [(("As mounting strain tests the middle stretch, converging paths adjust course to " + v2Phrase) + " before pressure reaches a breaking point."), (("Through the middle phase, rising directional shear compels the coupled tracks to " + v2Phrase) + " along an indirect rail."), (("Under mounting friction, a mid-course correction shifts laterally to " + v2Phrase) + "."), (("To keep rising strain from stalling forward progress, intermediate control moves to " + v2Phrase) + ".")];
              }
              var beat2 = pickRotor(beat2Templates, seed16, 1);
              var v3Phrase = verbPhrase(vAct3, seed16, 3, act3VerbFlags);
              var beat3Raw = pickRotor(BP_CACHE.data.ACT3_CLIMAX_BANK[tailBankKey], seed16, 2);
              var beat3 = beat3Raw.split("{V3}").join(v3Phrase).split("{CLOSE}").join(vClose);
              prose = dedupeSentences(((((beat1 + " ") + beat2) + " ") + beat3));
            } else {
              var usedCompact = Object.create(null);
              var vFirst = pickDistinctVerb([motionVerbs[0]], ["brace", "anchor"], usedCompact);
              var vSecond = pickDistinctVerb([motionVerbs[1]], [((terminal === "T0") ? "vent" : ((terminal === "T3") ? "decouple" : "pivot")), "nudge"], usedCompact);
              var vThird = pickDistinctVerb([motionVerbs[2]], [((terminal === "T0") ? "settle" : ((terminal === "T2") ? "clamp" : "align")), "retain"], usedCompact);
              var tailClosure = pickRotor(BP_CACHE.data.TERMINAL_TAILS[tailBankKey], seed16, 2);
              var p1f = verbPhrase(vFirst, seed16, 0, verbFlags);
              var p2f = verbPhrase(vSecond, seed16, 1, verbFlags);
              var p3f = verbPhrase(vThird, seed16, 3, verbFlags);
              if ((circuit === "P5")) {
                var p5PlacePhrase = (hasTactileProp ? "place a tangible token into custody" : verbPhrase("place", seed16, 1, verbFlags));
                var p5Bank = [((((vLead + ", prolonged holding tension stretches until shared cadence prepares to loosen at the boundary. Pausing to ") + ((motionVerbs.indexOf("place") !== (-1)) ? p5PlacePhrase : p2f)) + " without frontal dispute, the coupled tracks separate cleanly, ") + tailClosure), ((((((vLead + ", an outgrown tether strains across ") + vMid) + " as sustained coupling reaches its natural horizon. Stepping aside to ") + p2f) + ", the paired anchors release their hold without collision, ") + tailClosure), ((((vLead + ", accumulated proximity yields at the outer margin rather than forcing a rigid lockup. With a measured move to ") + p2f) + ", both paths part at the boundary, ") + tailClosure), ((((((vLead + ", long-held attachment reaches quiet completion across ") + vMid) + ". Acting gently to ") + p2f) + ", the paired trajectories part without impact, ") + tailClosure)];
                prose = pickRotor(p5Bank, seed16, 0);
              } else if (((hasSpeechWedge && ((symCounts["^"] || 0) > 0)) && (motionVerbs.indexOf("clamp") !== (-1)))) {
                var p6SpeechBank = [((((("Before executing an impending strike against " + (hasTargetAnchor ? "a marked target anchor" : "a stationary counter-anchor")) + ", an initiating agency projects a solemn oblique invocation that pairs") + (hasOrderLattice ? " strict structural order" : " formal cadence")) + " with rising directional pressure. Along the contested forward path, a lone upright figure stands hemmed in on every flank as asymmetric cross-currents clamp inward, ") + tailClosure), ((((vLead + ", a formal spoken framing precedes a decisive strike, binding measured cadence against mounting coercive load. Across ") + vMid) + ", a solitary traveler remains surrounded on every side as converging pressures tighten inward, ") + tailClosure), ((((("Prior to delivering a terminal blow against " + (hasTargetAnchor ? "a cornered target" : "an opposing anchor")) + ", an initiating voice fuses solemn doctrine with escalating threat. Within ") + vMid) + ", an upright path is besieged from all sides by encroaching shear, ") + tailClosure), ((((vLead + ", measured rhetorical authority frames an imminent strike while coercive pressure climbs. Across ") + vMid) + ", a lone principled path stands encircled by hostile shear, ") + tailClosure)];
                prose = pickRotor(p6SpeechBank, seed16, 0);
              } else if (hasNotBecauseBut) {
                var p3ContrastBank = [(((((vLead + ", a solitary custodian acts to ") + p1f) + " not for outward routine utility, but because asymmetric leverage rests in knowing how to ") + p2f) + ". By separating visible surface conduct from quiet procedural custody, the anchor preserves an indispensable standing floor without provoking a head-on clash."), (((((vLead + ", an operator maintains firm custody over a finicky physical mechanism not out of blind habit, but because exclusive recovery skill acts to ") + p2f) + ". Keeping true leverage understated beneath routine tasks, the guardian secures ") + vMid) + " across a charged standing floor."), (((((vLead + ", outward deference masks an asymmetric foothold as a lone anchor moves to ") + p1f) + " rather than surrender unique diagnostic control. Quiet mastery over the bottleneck keeps ") + vMid) + " balanced without open confrontation."), (((((vLead + ", routine surface upkeep conceals decisive leverage because only the stationed operator knows how to ") + p2f) + ". Holding that quiet advantage keeps ") + vMid) + " stable without a frontal dispute.")];
                prose = pickRotor(p3ContrastBank, seed16, 0);
              } else if (((circuit === "P2") && isOutdoorTransitHazard)) {
                var p2TransitBank = [((((((((vLead + ", a guiding transit operator steers through escalating environmental shear and a shrinking timing window to ") + p1f) + ". Recovering traction across ") + vMid) + " to ") + p2f) + ", the carrier completes the scheduled run, ") + tailClosure), ((((((vLead + ", mechanical and terrain hazards narrow the active clearance window while route control moves to ") + p1f) + ". Pivoting around peak shear to ") + p2f) + ", forward transit reaches safe harbor, ") + tailClosure), ((((((((vLead + ", steepening grade and deadline pressure test the carrier as onboard guidance acts to ") + p1f) + ". Stabilizing motion across ") + vMid) + " to ") + p2f) + ", the journey clears the hazard band, ") + tailClosure), ((((((vLead + ", severe route shear and a closing clock challenge the vehicle as the helm moves to ") + p1f) + ". Regaining clean control to ") + p2f) + ", the run finishes on time, ") + tailClosure)];
                prose = pickRotor(p2TransitBank, seed16, 0);
              } else if ((circuit === "P6")) {
                var p6Bank = [((((((((vLead + ", escalating pressure drives an inward squeeze as active forces move to ") + p1f) + ". As surrounding resistance closes off direct retreat across ") + vMid) + ", a sharp terminal impulse acts to ") + p2f) + ", ") + tailClosure), (((((((((vLead + ", tightening boundary load overwhelms local clearance when an unbuffered surge acts to ") + p1f) + ". ") + ((vessel === "D") ? "Pressed along " : "Caught inside ")) + vMid) + " with no room for gradual cooldown, the compressed vector moves to ") + p2f) + ", ") + tailClosure), ((((((((vLead + ", converging shear hems in the active track as rising preload acts to ") + p1f) + ". Under acute confinement across ") + vMid) + ", the final stroke triggers to ") + p2f) + ", ") + tailClosure), ((((((vLead + ", acute inward load compresses the available margin as contending forces act to ") + p1f) + ". With safe clearance exhausted, a decisive closing move acts to ") + p2f) + ", ") + tailClosure)];
                prose = pickRotor(p6Bank, seed16, 0);
              } else if (((circuit === "P2") && (hasIfWhen || hasBefore))) {
                var p2Bank = [((((((((vLead + ", arriving traffic must first ") + p1f) + " before verified state commits inward across ") + vMid) + ". Whenever rising load nears the ceiling, a protective detour acts to ") + p2f) + ", ") + tailClosure), ((((((vLead + ", a conditional threshold holds incoming impulses until an outer check acts to ") + p1f) + ". Once throughput approaches saturation, an overflow path triggers to ") + p2f) + ", ") + tailClosure), ((((((((vLead + ", staged boundary rules require every stream to ") + p1f) + " prior to durable entry. When peak demand climbs across ") + vMid) + ", secondary channels open to ") + p2f) + ", ") + tailClosure), ((((((vLead + ", guarded admission requires each vector to ") + p1f) + " before crossing inward. Under excess surge, an auxiliary vent opens to ") + p2f) + ", ") + tailClosure)];
                prose = pickRotor(p2Bank, seed16, 0);
              } else if ((circuit === "P1")) {
                var p1Bank = [((((((((vLead + ", surface diversion draws outer resistance away while a low-profile probe acts to ") + p1f) + ". Threading sideways around frontal blockage to ") + p2f) + ", the indirect pass clears ") + vMid) + ", ") + tailClosure), ((((((((vLead + ", an oblique feint occupies the rigid frontal guard as a compact bypass moves to ") + p1f) + ". Skirting direct collision across ") + vMid) + " to ") + p2f) + ", the lateral route crosses cleanly, ") + tailClosure), ((((((vLead + ", staged foreground motion deflects scrutiny from an under-threshold channel that acts to ") + p1f) + ". Slipping past the congested choke point to ") + p2f) + ", the maneuver completes its pass, ") + tailClosure), ((((((((vLead + ", an indirect decoy holds the main line busy while an angled runner moves to ") + p1f) + ". Clearing ") + vMid) + " laterally to ") + p2f) + ", the bypass succeeds without frontal clash, ") + tailClosure)];
                prose = pickRotor(p1Bank, seed16, 0);
              } else if (((circuit === "P3") && hasContrast)) {
                var p3Bank = [((((((((vLead + ", strict boundary rules forbid any agency to ") + p1f) + " without prior clearance across ") + vMid) + ". Provided an independent check steps in to ") + p2f) + ", local preload stays bounded, ") + tailClosure), ((((((((vLead + ", contrastive guardrails block unverified attempts to ") + p1f) + " inside ") + vMid) + ". Only after a scrubbed audit path acts to ") + p2f) + " does flow proceed, ") + tailClosure), ((((((vLead + ", direct actuation cannot ") + p1f) + " until outer constraints clear. Separating raw impulse from verified custody allows a secondary lever to ") + p2f) + ", ") + tailClosure), ((((((vLead + ", operational rules bar raw attempts to ") + p1f) + " ahead of verification. Once an isolated check moves to ") + p2f) + ", throughput stays within safe bounds, ") + tailClosure)];
                prose = pickRotor(p3Bank, seed16, 0);
              } else if ((circuit === "P4")) {
                var p4Bank = [((((((((((vLead + ", parallel active streams advance together as a primary carrier acts to ") + p1f) + " across ") + vMid) + ". While counter-balancing control moves to ") + p2f) + ", the coupled rails converge to ") + p3f) + ", ") + tailClosure), ((((((((vLead + ", initially separate vectors test the boundary as a counter-anchor steps in to ") + p1f) + ". Pivoting laterally to ") + p2f) + ", opposing motion shifts to ") + p3f) + ", ") + tailClosure), ((((((((((vLead + ", concurrent impulses share ") + vMid) + " while an initiating probe acts to ") + p1f) + ". Reciprocal steering moves to ") + p2f) + " and ") + p3f) + ", ") + tailClosure), ((((((((vLead + ", contending voices press along parallel tracks until a quiet counter-move acts to ") + p1f) + ". Adjusting angle to ") + p2f) + ", the group moves to ") + p3f) + ", ") + tailClosure)];
                prose = pickRotor(p4Bank, seed16, 0);
              } else if (isQuestion) {
                prose = (((((((vLead + ", a structured inquiry tests whether incoming vectors can ") + p1f) + " at the outer guard and ") + p2f) + " before committing durable state inside ") + vMid) + ".");
              } else {
                var p7Bank = [((((((((((vLead + ", stepped agencies first move to ") + p1f) + " while baseline preload stays below the lockup threshold. Building leverage stage by stage across ") + vMid) + ", subsequent strokes act to ") + p2f) + " and ") + p3f) + ", ") + tailClosure), ((((((((vLead + ", sequential impulses accumulate controlled momentum by acting first to ") + p1f) + ". Advancing across ") + vMid) + " without head-on stall, follow-on links move to ") + p2f) + ", ") + tailClosure), ((((((((vLead + ", an ordered progression establishes footing to ") + p1f) + " before climbing higher. Coupled intermediate steps then act to ") + p2f) + " and ") + p3f) + ", ") + tailClosure), ((((((((((vLead + ", layered actions ratchet forward by moving first to ") + p1f) + ". Extending reach across ") + vMid) + ", the next stages act to ") + p2f) + " and ") + p3f) + ", ") + tailClosure)];
                prose = pickRotor(p7Bank, seed16, 0);
              }
              prose = dedupeSentences(prose);
            }
            var cleanProse = scrubBannedProse(prose);
            var topoSpec = normalizeSpec({ "tier": tier, "circuit": circuit, "vessel": vessel, "terminal": terminal, "verbCodes": motionCodes });
            var topoPair = encodeTopologySpec(topoSpec);
            var resolvedCastKey = (useThreeActArc ? castKey : detectCastArchetype(allWords, transitHits, sentences));
            var castFlagNum = ((resolvedCastKey === "dyad") ? 1 : ((resolvedCastKey === "crew") ? 2 : ((resolvedCastKey === "rivals") ? 3 : 0)));
            var midCastShift = 0;
            if (((useThreeActArc && (castFlagNum === 0)) && (!earlyLossRevengeArc))) {
              var midLateText = ((act2Span + " ") + act3Span);
              var midLateLower = midLateText.toLowerCase();
              var midLateClean = filterOutBackstorySpanWords(act2Words.concat(act3Words));
              var midAllyNouns = countSetHits(midLateClean, BP_CACHE.data.ALLY_SHIFT_SET);
              var midCastVerbFlag = 0;
              for (var mvi = 0; mvi < verbs.length; mvi++) {
                var mve = verbs[mvi];
                var mvCf = cleanZero(Math.trunc(((mve && mve.castFlag) ? mve.castFlag : 0)));
                if (((mvCf === 1) || (mvCf === 2))) {
                  var mvSrc = String((mve.src || "")).trim().toLowerCase();
                  if ((mvSrc && (midLateLower.indexOf(mvSrc) !== (-1)))) {
                    if ((mvCf > midCastVerbFlag)) {
                      midCastVerbFlag = mvCf;
                    }
                  }
                }
              }
              var hasAlliancePhrase = hasAnyWordPhraseCiBp(midLateText, ["team up", "teams up", "teamed up", "teaming up", "join forces", "joins forces", "joined forces", "band together", "bands together", "banded together", "rally around", "rallied around", "side with", "sides with", "sided with", "bond with", "bonds with", "bonded with", "stand with", "stands with", "stood with", "stick with", "sticks with", "stuck with", "ally with", "allies with", "allied with", "befriend", "befriends", "befriended", "take in", "takes in", "took in", "shelter with", "shelters with", "newfound friend", "newfound friends", "newfound allies", "newfound companion", "newfound companions", "head off together", "heads off together", "headed off together", "set out together", "sets out together", "ride off together", "drive off together", "drives off together", "drove off together"]);
              if (((midCastVerbFlag === 2) || (hasAlliancePhrase && (midAllyNouns >= 2)))) {
                midCastShift = 2;
              } else if ((((midCastVerbFlag === 1) || hasAlliancePhrase) || (midAllyNouns >= 2))) {
                midCastShift = 1;
              }
            }
            var topoMaskNum = (((((((((midStealthHits > 0) ? 1 : 0) | ((transitHits > 0) ? 2 : 0)) | ((hazardHits > 0) ? 4 : 0)) | (((circuit === "P6") || (midPressureHits > 0)) ? 8 : 0)) | ((pursuitHits > 0) ? 16 : 0)) | ((terminal === "T1") ? 32 : 0)) | ((terminal === "T0") ? 64 : 0)) | (((terminal === "T3") && (t3Mode === "hard")) ? 128 : 0));
            if ((topoMaskNum === 0)) {
              topoMaskNum = ((vessel === "D") ? 2 : 8);
            }
            var dcBondCenti = ((pllPort.ops && ((typeof (pllPort.ops.dcZ2ToCenti)) === "function")) ? Math.max(0, Math.min(100, cleanZero((50 + cleanZero(Math.trunc((pllPort.ops.dcZ2ToCenti(dcBond[0], dcBond[1])) / 2)))))) : 45);
            var dcStrainCenti = ((pllPort.ops && ((typeof (pllPort.ops.dcZ2ToCenti)) === "function")) ? Math.max(0, Math.min(100, cleanZero((50 + cleanZero(Math.trunc((pllPort.ops.dcZ2ToCenti(dcStrain[0], dcStrain[1])) / 2)))))) : 50);
            var fenceLower = Object.create(null);
            for (var fli = 0; fli < exclusionFence.length; fli++) {
              fenceLower[String((exclusionFence[fli] || "")).toLowerCase()] = 1;
            }
            var peeledProps = [];
            for (var pni = 0; pni < nouns.length; pni++) {
              var candN = nouns[pni];
              if ((!isTactilePropNoun(candN))) {
                continue;
              }
              var pRaw = keepAlphaNumSpaceHyphenBp(String((candN.src || "")).trim().toLowerCase());
              if ((((!pRaw) || (pRaw.length < 3)) || fenceLower[pRaw])) {
                continue;
              }
              if ((peeledProps.indexOf(pRaw) === (-1))) {
                peeledProps.push(pRaw);
              }
              if ((peeledProps.length >= 2)) {
                break;
              }
            }
            var propHintStr = ((peeledProps.length > 0) ? peeledProps.join(" & ") : (verbFlags.isIndoor ? "guarded chamber threshold" : "contested route marker"));
            var vxActCodes = [];
            if (useThreeActArc) {
              if (BP_CACHE.data.VERB_NAME_TO_CODE[vAct1]) {
                vxActCodes.push(BP_CACHE.data.VERB_NAME_TO_CODE[vAct1]);
              }
              if (BP_CACHE.data.VERB_NAME_TO_CODE[vAct2]) {
                vxActCodes.push(BP_CACHE.data.VERB_NAME_TO_CODE[vAct2]);
              }
              if (BP_CACHE.data.VERB_NAME_TO_CODE[vAct3]) {
                vxActCodes.push(BP_CACHE.data.VERB_NAME_TO_CODE[vAct3]);
              }
            }
            if ((vxActCodes.length === 0)) {
              vxActCodes = topoSpec.verbCodes.slice(0, 3);
            }
            var profileCtx = { "rawText": rawText, "tier": tier, "circuit": circuit, "vessel": vessel, "terminal": terminal, "t3Mode": t3Mode, "tailBankKey": tailBankKey, "seed16": seed16, "isQuestion": isQuestion, "useThreeActArc": useThreeActArc, "hasIfWhen": hasIfWhen, "hasBefore": hasBefore, "hasContrast": hasContrast, "pursuitHits": pursuitHits, "hazardHits": hazardHits, "transitHits": transitHits, "motionVerbs": topoSpec.verbNames, "castKey": resolvedCastKey, "earlyLossRevengeArc": (useThreeActArc ? earlyLossRevengeArc : false), "vAct1": (useThreeActArc ? vAct1 : ""), "vAct1b": (useThreeActArc ? vAct1b : ""), "vAct2": (useThreeActArc ? vAct2 : ""), "vAct3": (useThreeActArc ? vAct3 : "") };
            var synEnv = { "tier": tier, "cleanProse": cleanProse, "seed16": seed16, "isQuestion": isQuestion, "vessel": vessel, "terminal": terminal, "t3Mode": t3Mode, "vxActCodes": vxActCodes, "topoMaskNum": topoMaskNum, "castFlagNum": castFlagNum, "midCastShift": midCastShift, "isIndoor": verbFlags.isIndoor, "hasTactileProp": hasTactileProp, "pursuitHits": pursuitHits, "ctx": ctx, "topoPair": topoPair, "profileCtx": profileCtx, "vxDefault": null };
            var vxDefault = evalComposeVxTakeEnv(synEnv, ctx.vxCode12, ctx.seedU32);
            synEnv.vxDefault = vxDefault;
            var requestedProfile = ((ctx && ctx.profile) ? normalizeProseProfileId(ctx.profile) : "bare");
            return { "_synEnv": synEnv, "prose": ((requestedProfile === "bare") ? cleanProse : evalFormatInProfileEnv(synEnv, requestedProfile, undefined)), "bareProse": cleanProse, "vxProse": vxDefault.prose, "vxCode12": vxDefault.vxCode12, "vxHex": vxDefault.vxHex, "vxSeedU32": vxDefault.seedU32, "vxEngagementBps": vxDefault.engagementBps, "composeVxTake": synMethodComposeVxTake, "profile": requestedProfile, "formatInProfile": synMethodFormatInProfile, "tier": tier, "circuit": circuit, "vessel": vessel, "terminal": terminal, "t3Mode": t3Mode, "castFlag": castFlagNum, "topoMask": topoMaskNum, "dcBondCenti": dcBondCenti, "dcStrainCenti": dcStrainCenti, "propHint": propHintStr, "s20Bond": dcBond, "s20Strain": dcStrain, "topologyAddr": (((((("[" + circuit) + " | Vessel ") + vessel) + " | ") + terminal) + "]"), "verbCodes": topoSpec.verbCodes, "motionCodes": vxActCodes, "motionVerbs": topoSpec.verbNames, "exclusionFence": exclusionFence, "pair": topoPair };
          }
          function filterIndoorAndPursuitPool(pool, isIndoor, pursuitHits, optVessel) {
            /* @dqf:L2037 [= MESH] */
            var out = [];
            for (var i = 0; i < pool.length; i++) {
              var c = pool[i];
              if ((c.requiresPursuit && (!(pursuitHits > 0)))) {
                continue;
              }
              if ((isIndoor && (c.motifFamily === "road"))) {
                continue;
              }
              if (((optVessel === "D") && (c.motifFamily === "room"))) {
                continue;
              }
              out.push(c);
            }
            return ((out.length > 0) ? out : pool);
          }
          function composeVxBareProse(banks, vxOps, spec) {
            /* @dqf:L2056 [= MESH] */
            var s = (spec || {});
            var vessel = (Object.prototype.hasOwnProperty.call(banks.OPENERS, s.vessel) ? s.vessel : "D");
            var terminal = (Object.prototype.hasOwnProperty.call(banks.TERMINAL_TAILS, s.terminal) ? s.terminal : "T1");
            var isIndoor = Boolean(s.isIndoor);
            var pursuitHits = cleanZero(Math.trunc((s.pursuitHits || 0)));
            var codes = ((Array.isArray(s.motionCodes) && (s.motionCodes.length > 0)) ? s.motionCodes : [3, 15, 18]);
            var v1 = filterIndoorAndPursuitPool((banks.VERB_BANKS[codes[0]] || banks.VERB_BANKS[3]), isIndoor, pursuitHits, vessel);
            var v2 = filterIndoorAndPursuitPool((banks.VERB_BANKS[((codes.length > 1) ? codes[1] : codes[0])] || banks.VERB_BANKS[15]), isIndoor, pursuitHits, vessel);
            var v3 = ((codes.length > 2) ? filterIndoorAndPursuitPool((banks.VERB_BANKS[codes[2]] || banks.VERB_BANKS[18]), isIndoor, pursuitHits, vessel) : null);
            var openerPool = filterIndoorAndPursuitPool(banks.OPENERS[vessel], isIndoor, pursuitHits, vessel);
            var hingePool = filterIndoorAndPursuitPool(banks.ACT2_HINGES, isIndoor, pursuitHits, vessel);
            var tailPool = filterIndoorAndPursuitPool(banks.TERMINAL_TAILS[terminal], isIndoor, pursuitHits, vessel);
            var topoMask = cleanZero(Math.trunc((s.topoMask || 2)));
            var castFlag = cleanZero(Math.trunc((s.castFlag || 0)));
            var midCastShift = ((((!Boolean(s.isQuestion)) && (cleanZero(Math.trunc((s.tier || 2))) >= 2)) && (castFlag === 0)) ? Math.max(0, Math.min(2, cleanZero(Math.trunc((s.midCastShift || 0))))) : 0);
            if ((midCastShift >= 1)) {
              var soloOpeners = [];
              for (var soi = 0; soi < openerPool.length; soi++) {
                if (((openerPool[soi].plural === 0) && ((openerPool[soi].castMask & 1) !== 0))) {
                  soloOpeners.push(openerPool[soi]);
                }
              }
              if ((soloOpeners.length > 0)) {
                openerPool = soloOpeners;
              }
              var soloV1 = [];
              for (var sv1 = 0; sv1 < v1.length; sv1++) {
                if (((v1[sv1].castMask & 1) !== 0)) {
                  soloV1.push(v1[sv1]);
                }
              }
              if ((soloV1.length > 0)) {
                v1 = soloV1;
              }
            }
            var effectiveCastFlag = ((midCastShift >= 1) ? midCastShift : castFlag);
            var vxCode12 = cleanZero(Math.trunc((s.vxCode12 || 0)));
            if (((!vxOps) || ((typeof (vxOps.stabilizeRiddlePlan)) !== "function"))) {
              var op0 = openerPool[Math.min((openerPool.length - 1), castFlag)];
              var p1 = (op0.plural ? v1[0].plText : v1[0].text);
              var p2 = ((op0.plural || (midCastShift >= 1)) ? v2[0].plText : v2[0].text);
              var fbCarry = (op0.plural ? "the counterparts " : ((midCastShift >= 1) ? "joined by newfound allies, they " : "the lone figure "));
              return { "prose": (((((((((op0.lead + " ") + p1) + ". ") + hingePool[0].lead) + " ") + fbCarry) + p2) + ". ") + tailPool[0].clause), "vxCode12": vxCode12, "vxHex": "", "seedU32": ((s.seedU32 === undefined) ? ((cleanZero(Math.trunc((s.tag16 || 0)))) >>> 0) : ((s.seedU32) >>> 0)), "engagementBps": 3000 };
            }
            var baseSeed = ((s.seedU32 !== undefined) ? ((s.seedU32) >>> 0) : vxOps.deriveSeedU32((s.regA || 0), (s.regB || 0), (s.tag16 || 0)));
            var beatList = (v3 ? [openerPool, v1, hingePool, v2, v3, tailPool] : [openerPool, v1, hingePool, v2, tailPool]);
            var plan = vxOps.stabilizeRiddlePlan({ "context": { "topoMask": topoMask, "castFlag": effectiveCastFlag, "genreTag": String((s.genreTag || "")) }, "beats": beatList }, ((vxCode12 > 0) ? vxCode12 : vxOps.encodeVx12({})), baseSeed);
            var picks = plan.picks;
            var op = openerPool[(picks[0] % openerPool.length)];
            var isPl = (op.plural === 1);
            var isPlAct2 = (isPl || (midCastShift >= 1));
            var act1Verb = v1[(picks[1] % v1.length)];
            var hinge2 = hingePool[(picks[2] % hingePool.length)];
            var act2VerbA = v2[(picks[3] % v2.length)];
            var carryRot = (((((((plan.seedU32) >>> 0) >>> (3)) + plan.vxCode12)) >>> 0) & 3);
            var plCarries = ((castFlag === 3) ? ["the rivals ", "both camps ", "neither side flinches as they ", "the contenders "] : ((castFlag === 2) ? ["they ", "the teammates ", "shoulder to shoulder, they ", "the companions "] : ["they ", "the two ", "side by side, they ", "both partners "]));
            var midShiftCarries = ["joined by newfound allies, they ", "teaming up with trusted company, they ", "side by side with new companions, they ", "newly joined allies "];
            var sgCarries = (isIndoor ? ["that lone lead ", "one steady hand ", "without backing down, the lead ", "holding poise, one quiet figure "] : ["the lone figure ", "that lone lead ", "without slowing down, the traveler ", "holding course, one steady hand "]);
            var pron = (isPl ? plCarries[carryRot] : ((midCastShift >= 1) ? midShiftCarries[carryRot] : sgCarries[carryRot]));
            if (Boolean(s.isQuestion)) {
              var qParts = op.lead.split(", ");
              var qScene = ((qParts.length > 1) ? qParts[0] : "At the decisive moment");
              var qSubj = ((qParts.length > 1) ? qParts.slice(1).join(", ") : op.lead.toLowerCase());
              var qHasSecond = Boolean(((codes.length > 1) && (act2VerbA.sig !== act1Verb.sig)));
              var qSecond = (qHasSecond ? (" and still " + act2VerbA.plText) : "");
              var qTemplates = [((((((qScene + ", can ") + qSubj) + " ") + act1Verb.plText) + qSecond) + " before the window closes?"), ((((((qScene + ", what does it take for ") + qSubj) + " to ") + act1Verb.plText) + (qHasSecond ? (" without failing to " + act2VerbA.plText) : " when pressure rises")) + "?"), (((((((("When push comes to shove " + qScene.charAt(0).toLowerCase()) + qScene.slice(1)) + ", can ") + qSubj) + " ") + act1Verb.plText) + qSecond) + " in time?"), ((((((qScene + ", is there still room for ") + qSubj) + " to ") + act1Verb.plText) + (qHasSecond ? (" while moving to " + act2VerbA.plText) : " cleanly")) + "?")];
              return { "prose": qTemplates[((((plan.seedU32) >>> 0) >>> (1)) & 3)], "vxCode12": plan.vxCode12, "vxHex": plan.vxHex, "seedU32": plan.seedU32, "engagementBps": (plan.audit ? plan.audit.scoreBps : 3100) };
            }
            if ((cleanZero(Math.trunc((s.tier || 2))) === 1)) {
              var hasT1Second = Boolean(((codes.length > 1) && (act2VerbA.sig !== act1Verb.sig)));
              var t1Act1 = (isPl ? act1Verb.plText : act1Verb.text);
              var t1Close = ((terminal === "T0") ? "keeping the space calm and unstrained." : ((terminal === "T2") ? "holding the line poised without giving ground." : ((terminal === "T3") ? "making a clean break before tension locks up." : "bringing the moment cleanly into stride.")));
              var t1Templates = (hasT1Second ? [((((((op.lead + " ") + t1Act1) + " before moving to ") + act2VerbA.plText) + ", ") + t1Close), ((((((op.lead + " ") + t1Act1) + ", then steps up to ") + act2VerbA.plText) + "\u2014") + t1Close), ((((((op.lead + " moves first to ") + act1Verb.plText) + " and ") + act2VerbA.plText) + ", ") + t1Close), ((((((op.lead + " ") + t1Act1) + " while staying ready to ") + act2VerbA.plText) + ", ") + t1Close)] : [((((op.lead + " ") + t1Act1) + ", ") + t1Close), ((((op.lead + " moves decisively to ") + act1Verb.plText) + ", ") + t1Close), ((((op.lead + " ") + t1Act1) + " without wasted motion, ") + t1Close), ((((op.lead + " takes a steady beat to ") + act1Verb.plText) + ", ") + t1Close)]);
              return { "prose": t1Templates[((((plan.seedU32) >>> 0) >>> (2)) & 3)], "vxCode12": plan.vxCode12, "vxHex": plan.vxHex, "seedU32": plan.seedU32, "engagementBps": (plan.audit ? plan.audit.scoreBps : 3000) };
            }
            var sent1 = (((op.lead + " ") + (isPl ? act1Verb.plText : act1Verb.text)) + ".");
            var sent2 = undefined;
            var tail = undefined;
            if (v3) {
              var act2VerbB = v3[(picks[4] % v3.length)];
              tail = tailPool[(picks[5] % tailPool.length)];
              var jPick = ((carryRot === 0) ? (" and " + (isPlAct2 ? act2VerbB.plText : act2VerbB.text)) : ((carryRot === 1) ? (" while moving to " + act2VerbB.plText) : ((carryRot === 2) ? (" before acting to " + act2VerbB.plText) : (" and " + (isPlAct2 ? act2VerbB.plText : act2VerbB.text)))));
              var joiner = ((act2VerbA.sig === act2VerbB.sig) ? "" : jPick);
              sent2 = (((((hinge2.lead + " ") + pron) + (isPlAct2 ? act2VerbA.plText : act2VerbA.text)) + joiner) + ".");
            } else {
              tail = tailPool[(picks[4] % tailPool.length)];
              sent2 = ((((hinge2.lead + " ") + pron) + (isPlAct2 ? act2VerbA.plText : act2VerbA.text)) + ".");
            }
            return { "prose": ((((sent1 + " ") + sent2) + " ") + tail.clause), "vxCode12": plan.vxCode12, "vxHex": plan.vxHex, "seedU32": plan.seedU32, "engagementBps": (plan.audit ? plan.audit.scoreBps : 3200) };
          }
          function normalizeProseProfileId(profileId) {
            /* @dqf:L2149 [= MESH] */
            var raw = String((profileId || "")).toLowerCase().trim();
            if (((((!raw) || (raw === "bare")) || (raw === "rosetta")) || (raw === "riddle"))) {
              return "bare";
            }
            if ((((raw === "riddle_vx1") || (raw === "vx1")) || (raw === "natural_riddle"))) {
              return "riddle_vx1";
            }
            if ((raw === "physics_ece")) {
              return "ece";
            }
            if ((raw === "chemistry")) {
              return "chem";
            }
            if ((raw === "general_narrative")) {
              return "simple";
            }
            return (BP_CACHE.data.PROSE_PROFILES[raw] ? raw : "bare");
          }
          function pickProfVerb(prof, verbName, seed16, slotIdx) {
            /* @dqf:L2170 [= MESH] */
            var list = (prof.verbs[verbName] || BP_CACHE.data.MOTION_PHRASE_BANK[verbName]);
            if (((!list) || (!list.length))) {
              return String((verbName || "pivot"));
            }
            return list[((((seed16) >>> 0) + Math.abs(cleanZero(Math.trunc((slotIdx || 0))))) % list.length)];
          }
          function composeProfiledProse(profileId, ctx, optSeedU32) {
            /* @dqf:L2179 [= MESH] */
            var prof = BP_CACHE.data.PROSE_PROFILES[profileId];
            if ((!prof)) {
              return "";
            }
            var vTuple = (prof.vessels[ctx.vessel] || prof.vessels.A);
            var vLead = vTuple[0];
            var vMid = vTuple[1].toLowerCase();
            var vClose = vTuple[2];
            var tm = prof.terms;
            var rawSeed = ((ctx.seed16) >>> 0);
            var seed16 = ((optSeedU32 !== undefined) ? ((prngPort.ops && ((typeof (prngPort.ops.mixU32)) === "function")) ? prngPort.ops.mixU32(((((rawSeed ^ ((optSeedU32) >>> 0)) + 2654435769)) >>> 0)) : ((((rawSeed ^ ((optSeedU32) >>> 0)) + 2654435769)) >>> 0)) : rawSeed);
            var rotShift = ((optSeedU32 !== undefined) ? ((((seed16) >>> 0) >>> (5)) & 7) : 0);
            if ((ctx.tier === 0)) {
              return (ctx.rawText ? tm.idle : (("No active input vector is loaded; " + vMid) + " rests at zero-preload equilibrium."));
            }
            var mVerbs = (ctx.motionVerbs || []);
            if ((ctx.tier === 1)) {
              var mv0 = (mVerbs[0] || "pivot");
              var mv1 = ((mVerbs[1] && (mVerbs[1] !== mv0)) ? mVerbs[1] : "");
              if (ctx.isQuestion) {
                return ((((((((vLead + ", a targeted check asks whether ") + tm.carrier) + " can ") + pickProfVerb(prof, mv0, seed16, rotShift)) + (mv1 ? (" and " + pickProfVerb(prof, mv1, seed16, (rotShift + 1))) : "")) + " before committing state ") + vClose) + ".");
              }
              if (mv1) {
                return (((((((((vLead + ", ") + tm.carrier) + " moves to ") + pickProfVerb(prof, mv0, seed16, rotShift)) + " before acting to ") + pickProfVerb(prof, mv1, seed16, (rotShift + 1))) + ", clearing ") + vMid) + " without lockup.");
              }
              return (((((((vLead + ", ") + tm.checker) + " acts to ") + pickProfVerb(prof, mv0, seed16, rotShift)) + " before returning cleanly to baseline ") + vClose) + ".");
            }
            var tailArr = (prof.tails[ctx.tailBankKey] || prof.tails.T0);
            var tailTxt = tailArr[((seed16 + rotShift) % tailArr.length)];
            if (ctx.useThreeActArc) {
              var cArr = (prof.cast[ctx.castKey] || prof.cast.solitary);
              var castSubj = cArr[(((((seed16) >>> 0) >>> (2)) + rotShift) % cArr.length)];
              var pA1 = pickProfVerb(prof, (ctx.vAct1 || "anchor"), seed16, rotShift);
              var pA1b = (ctx.vAct1b ? pickProfVerb(prof, ctx.vAct1b, seed16, (rotShift + 1)) : "");
              var pA2 = pickProfVerb(prof, (ctx.vAct2 || "pivot"), (seed16 + 1), (rotShift + 1));
              var pA3 = pickProfVerb(prof, (ctx.vAct3 || "settle"), (seed16 + 2), rotShift);
              var leadVerbs4 = ["works to ", "moves steadily to ", "steps forward to ", "commits early effort to "];
              var leadVerbPick = ((optSeedU32 !== undefined) ? leadVerbs4[((((seed16) >>> 0) >>> (4)) & 3)] : "works to ");
              var b1 = (ctx.earlyLossRevengeArc ? (((((vLead + ", an acute opening disruption fractures ") + castSubj) + ", prompting a determined recovery effort to ") + pA1) + ".") : (((((((vLead + ", ") + castSubj) + " ") + leadVerbPick) + pA1) + (pA1b ? (" while acting to " + pA1b) : ((" as " + tm.flow) + " engage"))) + "."));
              var b2 = undefined;
              if ((ctx.circuit === "P6")) {
                b2 = (((((((("Midway across " + vMid) + ", rising ") + tm.load) + " triggers an inward squeeze and forces ") + tm.carrier) + " to ") + pA2) + ".");
              } else if ((ctx.circuit === "P1")) {
                b2 = (((((((("Rather than contesting " + tm.guard) + " head-on across ") + vMid) + ", ") + tm.bypass) + " opens laterally to ") + pA2) + ".");
              } else if (((ctx.circuit === "P5") && (ctx.t3Mode === "drift"))) {
                b2 = (((((("Across " + vMid) + ", sustained operating cycles stretch shared coupling and nudge ") + tm.carrier) + " to ") + pA2) + " without abrupt clash.");
              } else if (((ctx.circuit === "P3") || ctx.hasContrast)) {
                b2 = (((((((("Across " + vMid) + ", ") + tm.guard) + " separates raw impulse from verified control while ") + tm.checker) + " steps in to ") + pA2) + ".");
              } else {
                b2 = (((((((((("As " + tm.load) + " climbs across ") + vMid) + ", ") + tm.checker) + " intervenes to ") + pA2) + " before ") + tm.peak) + ".");
              }
              var b3 = ((((("In the closing phase " + vClose) + ", final control acts to ") + pA3) + ", ") + tailTxt);
              return dedupeSentences(((((b1 + " ") + b2) + " ") + b3));
            }
            var usedC = Object.create(null);
            var vf1 = pickDistinctVerb([mVerbs[0]], ["brace", "anchor"], usedC);
            var vf2 = pickDistinctVerb([mVerbs[1]], [((ctx.terminal === "T0") ? "vent" : ((ctx.terminal === "T3") ? "decouple" : "pivot")), "nudge"], usedC);
            var vf3 = pickDistinctVerb([mVerbs[2]], [((ctx.terminal === "T0") ? "settle" : ((ctx.terminal === "T2") ? "clamp" : "align")), "retain"], usedC);
            var pf1 = pickProfVerb(prof, vf1, seed16, 0);
            var pf2 = pickProfVerb(prof, vf2, (seed16 + 1), 1);
            var pf3 = pickProfVerb(prof, vf3, (seed16 + 2), 0);
            var compactOut = undefined;
            if (ctx.isQuestion) {
              compactOut = (((((((((((vLead + ", a structured diagnostic tests whether ") + tm.flow) + " can ") + pf1) + " via ") + tm.checker) + " and ") + pf2) + " before committing state across ") + vMid) + ".");
            } else if (((ctx.circuit === "P2") && (ctx.hasIfWhen || ctx.hasBefore))) {
              compactOut = ((((((((((((((((vLead + ", ") + tm.guard) + " holds ") + tm.flow) + " until ") + tm.checker) + " acts to ") + pf1) + ". Once ") + tm.peak) + ", ") + tm.bypass) + " triggers to ") + pf2) + ", ") + tailTxt);
            } else if ((ctx.circuit === "P1")) {
              compactOut = ((((((((((((((vLead + ", ") + tm.guard) + " absorbs direct load while ") + tm.bypass) + " moves obliquely to ") + pf1) + ". Clearing ") + vMid) + " to ") + pf2) + ", ") + tm.carrier) + " completes the pass, ") + tailTxt);
            } else if ((ctx.circuit === "P6")) {
              compactOut = ((((((((((((vLead + ", escalating ") + tm.load) + " drives an inward squeeze as ") + tm.carrier) + " moves to ") + pf1) + ". With headroom exhausted across ") + vMid) + ", a decisive stroke triggers to ") + pf2) + ", ") + tailTxt);
            } else if ((ctx.circuit === "P5")) {
              compactOut = ((((((((((vLead + ", sustained coupling strains across ") + vMid) + " as ") + tm.load) + " reaches its horizon. Acting cleanly to ") + pf2) + " without frontal collision, ") + tm.carrier) + " releases the hold, ") + tailTxt);
            } else if (((ctx.circuit === "P3") && ctx.hasContrast)) {
              compactOut = ((((((((((((vLead + ", ") + tm.guard) + " blocks raw attempts to ") + pf1) + " ahead of clearance across ") + vMid) + ". Once ") + tm.checker) + " steps in to ") + pf2) + ", ") + tailTxt);
            } else if ((ctx.circuit === "P4")) {
              compactOut = ((((((((((((((vLead + ", parallel streams engage across ") + vMid) + " as ") + tm.carrier) + " moves to ") + pf1) + ". While ") + tm.checker) + " counter-steers to ") + pf2) + ", coupled tracks act to ") + pf3) + ", ") + tailTxt);
            } else {
              compactOut = ((((((((((((((vLead + ", ") + tm.carrier) + " first acts to ") + pf1) + " while ") + tm.load) + " stays bounded. Advancing across ") + vMid) + " to ") + pf2) + " and ") + pf3) + ", ") + tailTxt);
            }
            return dedupeSentences(compactOut);
          }
          BP_CACHE.data = (DQF.getData ? DQF.getData("data.bare_prose") : null);
          function verifyCompiledBrick() {
            var samples = [{ "tier": 0, "circuit": "P0", "vessel": "A", "terminal": "T0", "verbCodes": [] }, { "tier": 1, "circuit": "P1", "vessel": "B", "terminal": "T1", "verbCodes": [6, 7] }, { "tier": 2, "circuit": "P6", "vessel": "C", "terminal": "T3", "verbCodes": [3, 5, 17, 16] }];
            for (var i = 0; i < samples.length; i++) {
              var s = samples[i];
              var encPair = encodeTopologySpec(s);
              var dec = decodeTopologyPair(encPair);
              if (!((!((((dec.tier !== s.tier) || (dec.circuit !== s.circuit)) || (dec.vessel !== s.vessel)) || (dec.terminal !== s.terminal))))) return false;
              if (!((!(dec.verbCodes.join(",") !== s.verbCodes.join(","))))) return false;
            }
            var seenSingleW = Object.create(null);
            for (var vc1 = 1; vc1 <= 18; vc1++) {
              var p1 = encodeTopologySpec({ "tier": 1, "circuit": "P0", "vessel": "A", "terminal": "T0", "verbCodes": [vc1] });
              var w1 = (((typeof (p1[1])) === "number") ? p1[1] : p1[1].toNumber());
              if (!((!seenSingleW[w1]))) return false;
              seenSingleW[w1] = 1;
              for (var vc2 = (vc1 + 1); vc2 <= 18; vc2++) {
                var pab = encodeTopologySpec({ "tier": 1, "circuit": "P0", "vessel": "A", "terminal": "T0", "verbCodes": [vc1, vc2] });
                var pba = encodeTopologySpec({ "tier": 1, "circuit": "P0", "vessel": "A", "terminal": "T0", "verbCodes": [vc2, vc1] });
                var wab = (((typeof (pab[1])) === "number") ? pab[1] : pab[1].toNumber());
                var wba = (((typeof (pba[1])) === "number") ? pba[1] : pba[1].toNumber());
                if (!((wab !== wba))) return false;
              }
            }
            var dirty = "He wanted a 90 degrees wedge and feared the manifold click hiss relief at 180 degrees.";
            var scrubbed = scrubBannedProse(dirty);
            if (!((!hasAnyWordPhraseCiBp(scrubbed, ["wanted", "feared", "wedge", "manifold", "click", "hiss", "relief", "degrees"])))) return false;
            if (!((!((scrubbed.indexOf("sideways") === (-1)) || (scrubbed.indexOf("head-on") === (-1)))))) return false;
            var syn = synthesizeFromRosetta({ "rawText": "Jules's intense 25:17 declaration in Zurich before executing $1400 target Marcus, blending pulp justice with menace: The path is beset on all sides.", "wordCount": 24, "nouns": [{ "src": "Jules's", "sym": "@", "role": "agent_anchor" }, { "src": "declaration", "sym": "/", "role": "speech_wedge" }, { "src": "target", "sym": "@", "role": "target_anchor" }, { "src": "justice", "sym": "#", "role": "order_lattice" }, { "src": "menace", "sym": "^", "role": "pressure_incline" }, { "src": "path", "sym": ">", "role": "drive_gradient" }, { "src": "sides", "sym": "|", "role": "barrier_interface" }], "verbs": [{ "src": "executing", "sym": "%", "role": "lever_execute" }, { "src": "blending", "sym": "=", "role": "mesh_blend" }, { "src": "beset", "sym": "-", "role": "diverge_beset" }] });
            if (!((!hasAnyWordPhraseCiBp(syn.prose, ["Jules", "Zurich", "Marcus", "1400", "25"])))) return false;
            if (!((!((syn.exclusionFence.indexOf("Jules") === (-1)) || (syn.exclusionFence.indexOf("Zurich") === (-1)))))) return false;
            if (!((!((syn.circuit === "P1") || (syn.terminal === "T1"))))) return false;
            if (!((!hasCrossSentenceFourgramEcho(syn.prose)))) return false;
            var coop = synthesizeFromRosetta({ "rawText": "Validate incoming payloads at the threshold gate before committing records; once both peer nodes verify state, align and sync the shared ledger.", "wordCount": 22, "nouns": [{ "src": "gate", "sym": "|", "role": "barrier_interface" }], "verbs": [{ "src": "validate", "sym": "?", "role": "damper_check" }, { "src": "align", "sym": "=", "role": "mesh_align" }] });
            if (!((!((coop.terminal !== "T1") && (coop.terminal !== "T0"))))) return false;
            if (!((!hasCrossSentenceFourgramEcho(coop.prose)))) return false;
            var tragicArc = synthesizeFromRosetta({ "rawText": "Two displaced companions travel across open ranches pursuing a shared refuge where the caretaker shields his impulsive partner from trouble.\n\nInside a quiet barn, accidental panic makes a heavy grip clamp too hard and fatally crush a struggling visitor while an armed posse hunts him down. Before the converging mob can trap his friend, the custodian delivers a merciful shot that severs their bond forever.", "wordCount": 65, "nouns": [{ "src": "companions", "sym": "@", "role": "agent_anchor" }, { "src": "barn", "sym": "|", "role": "barrier_interface" }, { "src": "panic", "sym": "^", "role": "pressure_incline" }, { "src": "posse", "sym": "~", "role": "shear_spectrum" }], "verbs": [{ "src": "shields", "sym": "?", "role": "damper_shield" }, { "src": "clamp", "sym": "-", "role": "diverge_clamp" }, { "src": "severs", "sym": "-", "role": "diverge_sever" }] });
            if (!((!((((tragicArc.circuit !== "P6") && (tragicArc.circuit !== "P5")) || (tragicArc.terminal !== "T3")) || (tragicArc.t3Mode !== "hard"))))) return false;
            if (!((!hasCrossSentenceFourgramEcho(tragicArc.prose)))) return false;
            var transitSafe = synthesizeFromRosetta({ "rawText": "Guided by a watchful conductor aboard a midnight train, an uncertain traveler heads north along steep mountain tracks. Midway across cracked lake ice, a lost ticket and a snapped brake pin threaten the schedule.\n\nSteering across the ice before midnight, the train delivers a small gift and returns the traveler safely home, where he wakes to hear the silver bell ring and believes.", "wordCount": 64, "nouns": [{ "src": "train", "sym": ">", "role": "drive_gradient" }, { "src": "ice", "sym": "~", "role": "shear_spectrum" }], "verbs": [{ "src": "steering", "sym": "+", "role": "torque_steer" }, { "src": "returns", "sym": "=", "role": "mesh_return" }] });
            if (!((!((transitSafe.terminal !== "T0") && (transitSafe.terminal !== "T1"))))) return false;
            if (!((!hasAnyWordPhraseCiBp(transitSafe.prose, ["pursuit", "pursuers", "encirclement", "rupture"])))) return false;
            if (!((!hasCrossSentenceFourgramEcho(transitSafe.prose)))) return false;
            var earlyLossPlot = synthesizeFromRosetta({ "rawText": "In a crime-ravaged city, a young woman is mortally wounded while her musician fiance is shot and thrown to his death from their loft apartment window, and she soon dies at the hospital.\n\nOne year later, the slain partner revives and hunts down the gang members one by one across the city while healing a friend's pain. When the crime warlord abducts a young ally inside a church to seize his power, the returning fighter confronts and defeats the warlord on the rooftop before returning peacefully to his resting place beside his lost partner.", "wordCount": 95, "nouns": [{ "src": "city", "sym": "_", "role": "datum_base" }], "verbs": [{ "src": "hunts", "sym": "%", "role": "lever_hunt" }, { "src": "returning", "sym": "=", "role": "mesh_return" }] });
            if (!((!((earlyLossPlot.vessel === "B") || hasCrossSentenceFourgramEcho(earlyLossPlot.prose))))) return false;
            var soloVsCrowd = synthesizeFromRosetta({ "rawText": "A lone detective infiltrates an abandoned warehouse where gang members and corrupt company workers guard stolen crates. Moving floor by floor, he disables the alarms, confronts the syndicate leader, and secures the evidence before dawn.", "wordCount": 36, "nouns": [{ "src": "warehouse", "sym": "|", "role": "barrier_interface" }], "verbs": [{ "src": "confronts", "sym": "%", "role": "lever_press" }] });
            if (!((!hasAnyWordPhraseCiBp(soloVsCrowd.prose, ["multi-voice", "working crew", "peer agencies", "interconnected group"])))) return false;
            if (!((!hasCrossSentenceFourgramEcho(soloVsCrowd.prose)))) return false;
            for (var ds = 0; ds < 8; ds++) {
              var dyadDiner = synthesizeFromRosetta({ "rawText": "Two partners share a booth inside a crowded diner while trying to keep a volatile standoff calm. Midway through the confrontation, rising tension and a ticking clock force a methodical push against armed rivals. At the final threshold, mutual restraint uses a spoken warning to align a peaceful exit.", "wordCount": 49, "chiral16": ds, "nouns": [{ "src": "partners", "sym": "@", "role": "group_anchor" }, { "src": "diner", "sym": "_", "role": "enclosure_room" }, { "src": "warning", "sym": "/", "role": "speech_wedge" }], "verbs": [{ "src": "share", "sym": "=", "role": "mesh_align" }, { "src": "push", "sym": "+", "role": "torque_climb" }, { "src": "align", "sym": "=", "role": "mesh_align" }] });
              if (!((!((dyadDiner.vessel === "A") || hasCrossSentenceFourgramEcho(dyadDiner.prose))))) return false;
              if (!((!checkDyadSingularMismatchBp(dyadDiner.prose)))) return false;
            }
            var openArc = synthesizeFromRosetta({ "rawText": "Across wide country roads and coastal waters, a lone caretaker keeps a promised token safe while weaving through years of converging streams. During a jungle ambush, sudden enemy pressure forces an urgent move to pull wounded allies clear as hostile pursuers close in. Years later, quiet devotion preserves that core custody across the homeward floor.", "wordCount": 55, "nouns": [{ "src": "country", "sym": "_", "role": "terrain_span" }, { "src": "waters", "sym": "_", "role": "terrain_span" }, { "src": "caretaker", "sym": "@", "role": "agent_anchor" }], "verbs": [{ "src": "keeps", "sym": "?", "role": "damper_hold" }, { "src": "weaving", "sym": "%", "role": "lever_slip" }, { "src": "preserves", "sym": "?", "role": "damper_hold" }] });
            if (!((!((openArc.vessel !== "D") || hasCrossSentenceFourgramEcho(openArc.prose))))) return false;
            if (!((!hasAnyWordPhraseCiBp(openArc.prose, ["sealed enclosure", "self-contained vault", "self-contained chamber", "containment tightens", "surrounding walls", "slam shut"])))) return false;
            var profIds = ["simple", "mech", "ece", "cs", "chem", "nt", "sci_fi", "fantasy", "modern_adventure", "music", "layout"];
            var seenProse = Object.create(null);
            seenProse[coop.prose] = 1;
            for (var pi = 0; pi < profIds.length; pi++) {
              var pid = profIds[pi];
              var pCompact = coop.formatInProfile(pid);
              var pArc = openArc.formatInProfile(pid);
              if (!((!(((!pCompact) || (pCompact.length < 40)) || seenProse[pCompact])))) return false;
              if (!((!(hasCrossSentenceFourgramEcho(pCompact) || hasCrossSentenceFourgramEcho(pArc))))) return false;
              if (!((!(hasAnyWordPhraseCsBp(pCompact, ["Damaged", "Floodlit", "backupusters", "boldy"]) || hasAnyWordPhraseCsBp(pArc, ["Damaged", "Floodlit", "backupusters", "boldy"]))))) return false;
              if (!((!((pCompact.toLowerCase().indexOf("mexican standoff") >= 0) || (pArc.toLowerCase().indexOf("mexican standoff") >= 0))))) return false;
              seenProse[pCompact] = 1;
            }
            if (!((!(BP_CACHE.data.PROSE_PROFILES.modern_adventure.tails.T2[0].toLowerCase().indexOf("mexican standoff") >= 0)))) return false;
            for (var cs = 0; cs < 4; cs++) {
              var custArc = synthesizeFromRosetta({ "rawText": "On a prison cellblock before a midnight deadline, the head officer and his guards watch over an inmate convicted of killing two young sisters while offering a gentle gesture of mercy. When the inmate revives a pet mouse as the clock nears the scheduled hour, mounting pressure tests the wardens as they try to preserve calm inside the room. At the final threshold, prompting from the order forces the custodians to carry out the sentence and sever the bond.", "wordCount": 79, "chiral16": cs, "nouns": [{ "src": "cellblock", "sym": "_", "role": "enclosure_room", "subRole": 1 }, { "src": "guards", "sym": "@", "role": "group_anchor", "subRole": 5 }, { "src": "pet mouse", "sym": "@", "role": "fixture_prop", "subRole": 3 }, { "src": "prompting", "sym": "/", "role": "speech_wedge", "subRole": 1 }], "verbs": [{ "src": "watch over", "sym": "?", "role": "damper_shield" }, { "src": "offering", "sym": "%", "role": "lever_place" }, { "src": "revives", "sym": "%", "role": "lever_open" }, { "src": "preserve", "sym": "?", "role": "damper_hold" }, { "src": "sever", "sym": "-", "role": "diverge_cut" }] });
              if (!((!((custArc.vessel !== "A") || hasCrossSentenceFourgramEcho(custArc.prose))))) return false;
              if (!((!hasAnyWordPhraseCiBp(custArc.prose, ["vault", "deck", "route", "weather", "grade", "traction", "mechanical advantage", "vulnerable joint", "tangible token", "key physical piece", "wreckage", "outer horizon", "shifting ground", "steer sharply", "two paired lives"])))) return false;
              var custBeat1 = String((custArc.prose.split(".")[0] || ""));
              if (!((!checkCustBeat1RuptureBp(custBeat1)))) return false;
            }
            for (var ps = 0; ps < 4; ps++) {
              var perActArc = synthesizeFromRosetta({ "rawText": "Inside a quiet prison ward, a weary guard lights a brass lantern to steady his nerve. Rising onto his feet and gritting his teeth as a wild wolf howls outside, he uses calm restraint to keep the room peaceful. At dawn, the custodian offers forgiveness across the threshold to settle the vigil.", "wordCount": 53, "chiral16": ps, "nouns": [{ "src": "ward", "sym": "_", "role": "enclosure_room", "subRole": 1 }, { "src": "brass lantern", "sym": "@", "role": "fixture_prop", "subRole": 3 }, { "src": "feet", "sym": "@", "role": "fixture_prop", "subRole": 3 }, { "src": "teeth", "sym": "@", "role": "rotor_anchor", "subRole": 2 }, { "src": "wolf", "sym": "@", "role": "fixture_prop", "subRole": 3 }], "verbs": [{ "src": "lights", "sym": "%", "role": "lever_open" }, { "src": "uses", "sym": "%", "role": "lever_nudge" }, { "src": "offers", "sym": "%", "role": "lever_place" }] });
              if (!((!hasCrossSentenceFourgramEcho(perActArc.prose)))) return false;
              var perActSents = splitDotSpacesBp(perActArc.prose);
              var perActMidEnd = perActSents.slice(1).join(". ");
              if (!((!hasAnyWordPhraseCiBp(perActMidEnd, ["mechanical advantage", "vulnerable joint", "tangible token", "key physical piece", "precise contact point", "designated resting slot"])))) return false;
            }
            var vxRival = composeVxBareProse(BP_CACHE.data.VX_PROSE_BANKS, getVxOps(), { "vessel": "C", "terminal": "T2", "motionCodes": [17, 2, 3], "topoMask": 28, "castFlag": 3, "isIndoor": false, "pursuitHits": 1, "regA": 15, "regB": 8, "tag16": 12001 });
            var vxOdyssey = composeVxBareProse(BP_CACHE.data.VX_PROSE_BANKS, getVxOps(), { "vessel": "D", "terminal": "T1", "motionCodes": [3, 15, 18], "topoMask": 34, "castFlag": 1, "isIndoor": false, "pursuitHits": 0, "regA": 38, "regB": (-25), "tag16": 24002 });
            if (!((!(((!vxRival.prose) || (!vxOdyssey.prose)) || (vxRival.prose === vxOdyssey.prose))))) return false;
            if (!((!hasAnyWordPhraseCiBp(vxOdyssey.prose, ["dragnet", "pursuit", "pursuers", "chase", "chasers", "fugitive", "fugitives", "hunted"])))) return false;
            var vxSoloOpenT2 = composeVxBareProse(BP_CACHE.data.VX_PROSE_BANKS, getVxOps(), { "vessel": "D", "terminal": "T2", "motionCodes": [2, 4, 17], "topoMask": 13, "castFlag": 0, "isIndoor": false, "pursuitHits": 0, "regA": 17, "regB": 4, "tag16": 31003 });
            if (!((!hasAnyWordPhraseCiBp(vxSoloOpenT2.prose, ["defenders hold", "survivors abandon", "compromised shelter", "guarded doors", "dragnet", "pursuit", "pursuers", "chase", "fugitive"])))) return false;
            if (!((!hasAnyWordPhraseCiBp(((vxRival.prose + " ") + vxOdyssey.prose), ["interacting vectors", "lockup ceiling", "sets out to", "while working to", "wanted", "feared", "wedge", "manifold", "relief", "click", "hiss"])))) return false;
            if (!((!(hasCrossSentenceFourgramEcho(vxRival.prose) || hasCrossSentenceFourgramEcho(vxOdyssey.prose))))) return false;
            var qRes = synthesizeFromRosetta({ "rawText": "Can a lone operator bypass the blocked front door and vent pressure before midnight?", "wordCount": 14, "nouns": [{ "src": "operator", "sym": "@", "role": "agent_anchor" }, { "src": "door", "sym": "|", "role": "barrier_interface" }], "verbs": [{ "src": "bypass", "sym": "%", "role": "lever_bypass" }, { "src": "vent", "sym": "?", "role": "damper_vent" }] });
            var qVx = qRes.formatInProfile("riddle_vx1");
            if (!((!(qVx.indexOf("?") === (-1))))) return false;
            var seenVxTakes = Object.create(null);
            var seenSciTakes = Object.create(null);
            var uniqVx = 0;
            var uniqSci = 0;
            var rollS = 2654435769;
            for (var rt = 0; rt < 6; rt++) {
              rollS = (((rollS + 2654435769)) >>> 0);
              var tkV = openArc.formatInProfile("riddle_vx1", { "seedU32": rollS });
              var tkS = openArc.formatInProfile("sci_fi", { "seedU32": rollS });
              if ((!seenVxTakes[tkV])) {
                seenVxTakes[tkV] = 1;
                uniqVx += 1;
              }
              if ((!seenSciTakes[tkS])) {
                seenSciTakes[tkS] = 1;
                uniqSci += 1;
              }
            }
            if (!((!((uniqVx < 2) || (uniqSci < 2))))) return false;
            var vxBannedWords = ["wanted", "feared", "wedge", "wedged", "manifold", "relief", "click", "clicked", "hiss", "hissed", "wait", "interacting vectors", "lockup ceiling", "sets out to", "while working to"];
            var vxPursuitWords = ["dragnet", "pursuit", "pursuers", "chase", "chasers", "fugitive", "fugitives", "hunted", "runaway"];
            var opVessels = Object.keys(BP_CACHE.data.VX_PROSE_BANKS.OPENERS);
            for (var ovi = 0; ovi < opVessels.length; ovi++) {
              var opArr = BP_CACHE.data.VX_PROSE_BANKS.OPENERS[opVessels[ovi]];
              for (var oai = 0; oai < opArr.length; oai++) {
                if (!((!hasAnyWordPhraseCiBp(opArr[oai].lead, vxBannedWords)))) return false;
                if (!((!(hasAnyWordPhraseCiBp(opArr[oai].lead, vxPursuitWords) && (!opArr[oai].requiresPursuit))))) return false;
              }
            }
            var vKeys = Object.keys(BP_CACHE.data.VX_PROSE_BANKS.VERB_BANKS);
            for (var vki = 0; vki < vKeys.length; vki++) {
              var vArr = BP_CACHE.data.VX_PROSE_BANKS.VERB_BANKS[vKeys[vki]];
              for (var vai = 0; vai < vArr.length; vai++) {
                if (!((!(((!vArr[vai].verbRoot) || hasAnyWordPhraseCiBp(vArr[vai].text, vxBannedWords)) || hasAnyWordPhraseCiBp(vArr[vai].plText, vxBannedWords))))) return false;
                if (!((!hasAnyWordPhraseCsBp(vArr[vai].text, ["Dragnet"])))) return false;
                if (!((!((hasAnyWordPhraseCiBp(vArr[vai].text, vxPursuitWords) || hasAnyWordPhraseCiBp(vArr[vai].plText, vxPursuitWords)) && (!vArr[vai].requiresPursuit))))) return false;
              }
            }
            var tKeys = Object.keys(BP_CACHE.data.VX_PROSE_BANKS.TERMINAL_TAILS);
            for (var tki = 0; tki < tKeys.length; tki++) {
              var tArr = BP_CACHE.data.VX_PROSE_BANKS.TERMINAL_TAILS[tKeys[tki]];
              for (var tai = 0; tai < tArr.length; tai++) {
                if (!((!((!tArr[tai].verbRoot) || hasAnyWordPhraseCiBp(tArr[tai].clause, vxBannedWords))))) return false;
                if (!((!(hasAnyWordPhraseCiBp(tArr[tai].clause, vxPursuitWords) && (!tArr[tai].requiresPursuit))))) return false;
              }
            }
            for (var hi = 0; hi < BP_CACHE.data.VX_PROSE_BANKS.ACT2_HINGES.length; hi++) {
              if (!((!hasAnyWordPhraseCiBp(BP_CACHE.data.VX_PROSE_BANKS.ACT2_HINGES[hi].lead, vxBannedWords)))) return false;
              if (!((!(hasAnyWordPhraseCiBp(BP_CACHE.data.VX_PROSE_BANKS.ACT2_HINGES[hi].lead, vxPursuitWords) && (!BP_CACHE.data.VX_PROSE_BANKS.ACT2_HINGES[hi].requiresPursuit))))) return false;
            }
            var runawayAllyPlot = synthesizeFromRosetta((("After a lightning bolt sparks unexpected life inside Lab 5, prototype robot Number 5 rolls away across open countryside while Nova Robotics patrols give chase. " + "Taken in by Stephanie and Newton, he teams up with his newfound friends to fake out the military convoy using a decoy switch and escape the blockade. ") + "Cleared of pursuit at last, the trio drive off together to start over peacefully in the Montana countryside."));
            if (!((!((runawayAllyPlot.terminal !== "T1") && (runawayAllyPlot.terminal !== "T0"))))) return false;
            if (!((!hasAnyWordPhraseCiBp(runawayAllyPlot.vxProse, ["Stephanie", "Newton", "Montana", "Nova", "Number"])))) return false;
            var raSents = splitDotSpacesBp(runawayAllyPlot.vxProse);
            if (!((!(raSents.length < 3)))) return false;
            if (!((!(!hasAnyWordPhraseCiBp(raSents[1], ["newfound allies", "trusted company", "new companions", "newly joined allies"]))))) return false;
            if (!((!(hasAnyWordPhraseCiBp(runawayAllyPlot.vxProse, ["digs in"]) && hasAnyWordPhraseCiBp(runawayAllyPlot.vxProse, ["dig in"]))))) return false;
            if (!((!hasCrossSentenceFourgramEcho(runawayAllyPlot.vxProse)))) return false;
            if (!(((syn.tier === 2) && (syn.prose.length > 40)))) return false;
            return true;
          }
          var _opsObj = {
            CIRCUITS: CIRCUITS,
            VESSELS: VESSELS,
            TERMINALS: TERMINALS,
            MOTION_VERBS: MOTION_VERBS,
            PROSE_PROFILE_META: PROSE_PROFILE_META,
            evalS20Fir8: evalS20Fir8,
            scrubBannedProse: scrubBannedProse,
            collectExclusionFence: collectExclusionFence,
            hasCrossSentenceFourgramEcho: hasCrossSentenceFourgramEcho,
            verbNamesForCodes: verbNamesForCodes,
            synthesizeFromRosetta: synthesizeFromRosetta,
            composeVxBareProse: composeVxBareProse,
            normalizeProseProfileId: normalizeProseProfileId,
            VX_PROSE_BANKS: BP_CACHE.data.VX_PROSE_BANKS,
            encode: encodeTopologySpec,
            decode: decodeTopologyPair
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeTopologySpec,
            decode: decodeTopologyPair,
            CIRCUITS: CIRCUITS,
            VESSELS: VESSELS,
            TERMINALS: TERMINALS,
            MOTION_VERBS: MOTION_VERBS,
            PROSE_PROFILE_META: PROSE_PROFILE_META,
            evalS20Fir8: evalS20Fir8,
            scrubBannedProse: scrubBannedProse,
            collectExclusionFence: collectExclusionFence,
            hasCrossSentenceFourgramEcho: hasCrossSentenceFourgramEcho,
            verbNamesForCodes: verbNamesForCodes,
            synthesizeFromRosetta: synthesizeFromRosetta,
            composeVxBareProse: composeVxBareProse,
            normalizeProseProfileId: normalizeProseProfileId,
            VX_PROSE_BANKS: BP_CACHE.data.VX_PROSE_BANKS,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_bare_prose);
    })();

    return DQF;
  }

  install_bare_prose._dqfInstallId = "install_bare_prose";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_bare_prose);
  }
  if (root && root.DQF) {
    root.DQF.install_bare_prose = install_bare_prose;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_bare_prose: install_bare_prose };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
