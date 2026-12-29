/* @dqf-generated-from src/dqf/domain_skin.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/domain_skin.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/domain_skin.cart.dqf
 * Bricks (1): dqf.domain_skin
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_domain_skin(DQF) {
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
        id: "dqf.domain_skin",
        kind: "codec",
        requires: ["wire.pack_domain_skin"],
        optional: ["host.storage"],
        legacyAlias: "skin",
        pins: { in: "skin_term_key", out: "utf8_text" },
        doc: {
          summary: "828-coordinate bijective 9-skin audience vocabulary translator (simple, mech, ece, cs, chem, nt, rosetta, music, layout) with {{term}} & {{op:k:s}} instruction interpolation.",
          in: "{ skin, op, subRole } or canonical data-dqf-term identifier or tokenized {{term}}/{{op:k:s}} prose",
          out: "target-discipline terminology label (with allowedSkins front-door lock)",
          rosettaRef: ["KERNEL", "L01", "L02", "S20", "S23", "S38"],
          guards: ["Keep all 9 skins bijectively collision-free across 15 opcodes + 68 sub-roles and lock outward AN-01..03 front doors to single-discipline allowedSkins.", "Consume 180-deg data.domain_skin Native Pack and route DOM listeners strictly through host.storage.ops.mountSkinDomAdapter (DOM == 0, Closures == 0)."]
        },
        datum: function () { return {"cat": 0, "id": 1, "sub": 0, "skin": "rosetta"}; },
        create: function (ports) {
          var packSkin = ports["wire.pack_domain_skin"];
          var _optRef_storagePort = null;
          function _getOpt_storagePort() {
            if (_optRef_storagePort !== null) return _optRef_storagePort;
            _optRef_storagePort = ports.optional("host.storage");
            return _optRef_storagePort;
          }
          var storagePort = {
            get: _getOpt_storagePort,
            get ops() { var p = _getOpt_storagePort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_storagePort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_storagePort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_storagePort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_storagePort(); return p ? p.stepRev : null; }
          };
          var DEFAULT_SKIN = "rosetta";
          var SKIN_IDS = ["simple", "mech", "ece", "cs", "chem", "nt", "rosetta", "music", "layout"];
          var SKIN_ORDER = ["simple", "mech", "ece", "cs", "chem", "nt", "rosetta", "music", "layout"];
          var SKIN_META = {"simple": {"idx": 0, "id": "simple", "short": "Simple", "title": "Plain Physical (Everyday)"}, "mech": {"idx": 1, "id": "mech", "short": "Mechanical", "title": "Mechanical & Hydrostatic"}, "ece": {"idx": 2, "id": "ece", "short": "Electrical", "title": "Electrical / DSP / FPGA"}, "cs": {"idx": 3, "id": "cs", "short": "Computer", "title": "Computer Systems & Netcode"}, "chem": {"idx": 4, "id": "chem", "short": "Chemistry", "title": "Chemistry & Valence Orbit"}, "nt": {"idx": 5, "id": "nt", "short": "Number Theory", "title": "Algebraic Number Theory"}, "rosetta": {"idx": 6, "id": "rosetta", "short": "Rosetta", "title": "Canonical DQF Rosetta"}, "music": {"idx": 7, "id": "music", "short": "Music", "title": "Music & Acoustic Studio"}, "layout": {"idx": 8, "id": "layout", "short": "UI Layout", "title": "UI & Page Architecture"}};
          var OP_SYMBOLS = ["", "_", "#", "@", "/", "^", "~", ">", "!", "|", "$", "=", "+", "%", "?", "-"];
          var OP_GENS = [[1, 0], [2, -1], [3, 2], [17, 12], [4, 3], [6, 4], [9, 8], [15, 8], [8, 6], [12, 8], [-4, 3], [3, 2], [6, 4], [3, -2], [-4, 3], [-7, 5]];
          var TERM_ORDER = ["skin_tap", "conn_tap", "mod_tap", "kern_tap", "l02_codec", "p0_glide", "p1_p4_snap", "p5_p6_unit", "p7_datum", "crc_v2", "d_snap", "l_rad", "norm_z2", "s20_fir", "preload_4142", "watchdog_135", "rewind_s38", "ecc_chiral16", "wire_d6", "wire_d7", "wire_d8", "wire_d8k", "wire_d8b", "zlq12_bus"];
          function getSkinPackTables(frameIn) {
            /* @dqf:L61 [= MESH] */
            var d = (DQF.getData ? DQF.getData("data.domain_skin") : null);
            if ((!d)) {
              throw new Error("dqf.domain_skin: missing data.domain_skin Native Pack.");
            }
            return d;
          }
          function resolveSkinIndex(skinIn) {
            /* @dqf:L70 [= MESH] */
            if (((typeof (skinIn)) === "number")) {
              if ((!isSafeIntV3(skinIn))) {
                return 6;
              }
              var n = ((skinIn) | 0);
              return (((n >= 0) && (n < SKIN_ORDER.length)) ? n : 6);
            }
            var key = String((skinIn || "rosetta")).toLowerCase().trim();
            if (SKIN_META[key]) {
              return SKIN_META[key].idx;
            }
            return 6;
          }
          function resolveSkinIndexStrict(skinIn) {
            /* @dqf:L86 [= MESH] */
            if ((skinIn === undefined)) {
              return 6;
            }
            if (((typeof (skinIn)) === "number")) {
              if ((((!isSafeIntV3(skinIn)) || (skinIn < 0)) || (skinIn >= SKIN_ORDER.length))) {
                throw new RangeError((("dqf.domain_skin: skin index out of [0.." + (SKIN_ORDER.length - 1)) + "] (CLASS-39)."));
              }
              return ((skinIn) | 0);
            }
            if (((typeof (skinIn)) === "string")) {
              var key = skinIn.toLowerCase().trim();
              if ((!SKIN_META[key])) {
                throw new RangeError((("dqf.domain_skin: unknown skin id '" + skinIn) + "' (CLASS-39)."));
              }
              return SKIN_META[key].idx;
            }
            throw new TypeError("dqf.domain_skin: skin must be string id or integer index.");
          }
          function skinIdFromIndex(idx) {
            /* @dqf:L107 [= MESH] */
            var i = ((idx) | 0);
            return (((i >= 0) && (i < SKIN_ORDER.length)) ? SKIN_ORDER[i] : "rosetta");
          }
          function opLabel(opId, skinIn) {
            /* @dqf:L113 [= MESH] */
            var d = getSkinPackTables();
            var op = ((opId) | 0);
            var sIdx = resolveSkinIndex(skinIn);
            var row = d.OP_NAMES[op];
            if ((!row)) {
              return d.OP_NAMES[3][sIdx];
            }
            return row[sIdx];
          }
          function subGloss(opId, subRole, skinIn) {
            /* @dqf:L125 [= MESH] */
            var d = getSkinPackTables();
            var op = ((opId) | 0);
            var sIdx = resolveSkinIndex(skinIn);
            var mat = d.SUB_GLOSS[op];
            if (((!mat) || (!mat.length))) {
              return opLabel(3, sIdx);
            }
            var sub = ((subRole) | 0);
            if (((sub < 0) || (sub >= mat.length))) {
              sub = 0;
            }
            return mat[sub][sIdx];
          }
          function formatToken(opId, subRole, skinIn, bracketNouns) {
            /* @dqf:L141 [= MESH] */
            var op = ((opId) | 0);
            if (((op <= 0) || (op > 15))) {
              return ";";
            }
            var g = subGloss(op, subRole, skinIn);
            var sym = OP_SYMBOLS[op];
            if ((op >= 11)) {
              return g;
            }
            return ((bracketNouns === false) ? g : (((("[" + g) + " ") + sym) + "]"));
          }
          function formatStream(codes, subs, skinIn) {
            /* @dqf:L155 [= MESH] */
            var cArr = (Array.isArray(codes) ? codes : []);
            var sArr = (Array.isArray(subs) ? subs : []);
            var sIdx = resolveSkinIndex(skinIn);
            var out = [];
            for (var i = 0; i < cArr.length; i++) {
              var op = ((cArr[i]) | 0);
              var sub = ((((i < sArr.length) ? sArr[i] : 0)) | 0);
              if ((op === 0)) {
                if ((out.length > 0)) {
                  out[(out.length - 1)] = (out[(out.length - 1)] + ";");
                } else {
                  out.push(";");
                }
              } else {
                out.push(formatToken(op, sub, sIdx, true));
              }
            }
            return out.join(" ");
          }
          function term(termKeyOrIdx, skinIn) {
            /* @dqf:L177 [= MESH] */
            var d = getSkinPackTables();
            var sIdx = resolveSkinIndex(skinIn);
            var key = (((typeof (termKeyOrIdx)) === "number") ? (TERM_ORDER[((termKeyOrIdx) | 0)] || "") : String((termKeyOrIdx || "")).trim());
            var row = d.TERM_TABLE[key];
            if ((!row)) {
              return key;
            }
            return row[sIdx];
          }
          function isInterpTokenValid(tok) {
            /* @dqf:L189 [= MESH] */
            if (((!tok) || (tok.length === 0))) {
              return false;
            }
            for (var i = 0; i < tok.length; i++) {
              var cc = tok.charCodeAt(i);
              var ok = ((((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95)) || (cc === 58));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function interpolate(strIn, skinIn) {
            /* @dqf:L204 [= MESH] */
            if ((((typeof (strIn)) !== "string") || (strIn.indexOf("{{") < 0))) {
              return String((((strIn === undefined) || (strIn === null)) ? "" : strIn));
            }
            var sIdx = resolveSkinIndex(skinIn);
            var out = "";
            var pos = 0;
            var n = strIn.length;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((pos < n)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.domain_skin: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var openIdx = strIn.indexOf("{{", pos);
              if ((openIdx < 0)) {
                out += strIn.slice(pos);
                break;
              }
              out += strIn.slice(pos, openIdx);
              var closeIdx = strIn.indexOf("}}", (openIdx + 2));
              if ((closeIdx < 0)) {
                out += strIn.slice(openIdx);
                break;
              }
              var tok = strIn.slice((openIdx + 2), closeIdx).trim();
              if ((!isInterpTokenValid(tok))) {
                out += "{";
                pos = (openIdx + 1);
                continue;
              }
              if ((tok.indexOf("op:") === 0)) {
                var parts = tok.split(":");
                var opN = (parseInt(parts[1], 10) || 0);
                if (((opN >= 1) && (opN <= 15))) {
                  if (((parts.length >= 3) && (parts[2] !== ""))) {
                    out += subGloss(opN, (parseInt(parts[2], 10) || 0), sIdx);
                  } else {
                    out += opLabel(opN, sIdx);
                  }
                } else {
                  out += tok;
                }
              } else {
                out += term(tok, sIdx);
              }
              pos = (closeIdx + 2);
            }
            return out;
          }
          function encodeCoord(spec) {
            /* @dqf:L251 [= MESH] */
            if ((((!spec) || ((typeof (spec)) !== "object")) || Array.isArray(spec))) {
              throw new TypeError("dqf.domain_skin.encode: expected coordinate spec object (CLASS-39).");
            }
            var d = getSkinPackTables();
            var s = spec;
            var sIdx = resolveSkinIndexStrict(s.skin);
            var cat = ((((s.cat === 1) || (s.cat === "term")) || (s.term !== undefined)) ? 1 : 0);
            if ((((((s.cat !== undefined) && (s.cat !== 0)) && (s.cat !== 1)) && (s.cat !== "term")) && (s.cat !== "op"))) {
              throw new RangeError("dqf.domain_skin.encode: cat must be 0 or 1 (CLASS-39).");
            }
            var idNum = 0;
            var subNum = 0;
            if ((cat === 1)) {
              if (((typeof (s.term)) === "string")) {
                idNum = ((d.TERM_INDEX[s.term] !== undefined) ? d.TERM_INDEX[s.term] : (-1));
              } else {
                if ((!isSafeIntV3(s.id))) {
                  throw new RangeError("dqf.domain_skin.encode: term id must be integer.");
                }
                idNum = ((s.id) | 0);
              }
              if (((idNum < 0) || (idNum >= TERM_ORDER.length))) {
                throw new RangeError(("Unknown @dqf/domain-skin term id: " + String((s.term || s.id))));
              }
              if (((s.sub !== undefined) && (s.sub !== 0))) {
                throw new RangeError("dqf.domain_skin.encode: term sub must be 0.");
              }
            } else {
              var rawOp = ((s.op !== undefined) ? s.op : s.id);
              if ((((typeof (rawOp)) !== "number") || (!isSafeIntV3(rawOp)))) {
                throw new RangeError("dqf.domain_skin.encode: op/id must be integer.");
              }
              idNum = ((rawOp) | 0);
              if (((idNum < 1) || (idNum > 15))) {
                throw new RangeError(("Out-of-range @dqf/domain-skin opId: " + idNum));
              }
              var maxSub = d.SUB_GLOSS[idNum].length;
              var rawSub = ((s.subRole !== undefined) ? s.subRole : ((s.sub !== undefined) ? s.sub : 0));
              if ((((typeof (rawSub)) !== "number") || (!isSafeIntV3(rawSub)))) {
                throw new RangeError("dqf.domain_skin.encode: subRole must be integer.");
              }
              subNum = ((rawSub) | 0);
              if (((subNum < 0) || (subNum >= maxSub))) {
                throw new RangeError(((("Out-of-range subRole " + subNum) + " for op ") + idNum));
              }
            }
            var packed = (((((((sIdx & 15)) | 0) << (12)) | ((((cat & 3)) | 0) << (10))) | ((((idNum & 63)) | 0) << (4))) | (subNum & 15));
            return cleanZero(((((packed) | 0) << (1)) | 1));
          }
          function decodeCoord(codeIn) {
            /* @dqf:L303 [= MESH] */
            if ((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn)))) {
              throw new RangeError("Invalid @dqf/domain-skin odd sentinel code.");
            }
            var code = ((codeIn) | 0);
            if ((((code !== codeIn) || ((code & 1) !== 1)) || (code < 1))) {
              throw new RangeError("Invalid @dqf/domain-skin odd sentinel code.");
            }
            var d = getSkinPackTables();
            var packed = (((code) >>> 0) >>> (1));
            var sIdx = ((((packed) >>> 0) >>> (12)) & 15);
            var cat = ((((packed) >>> 0) >>> (10)) & 3);
            var idNum = ((((packed) >>> 0) >>> (4)) & 63);
            var subNum = (packed & 15);
            if ((sIdx >= SKIN_ORDER.length)) {
              throw new RangeError("Out-of-range skin index in domain_skin decode.");
            }
            var sId = SKIN_ORDER[sIdx];
            if ((cat === 1)) {
              if (((idNum >= TERM_ORDER.length) || (subNum !== 0))) {
                throw new RangeError("Invalid term coordinate in domain_skin decode.");
              }
              return { "cat": 1, "id": idNum, "sub": 0, "skin": sId };
            }
            if (((((cat !== 0) || (idNum < 1)) || (idNum > 15)) || (subNum >= d.SUB_GLOSS[idNum].length))) {
              throw new RangeError("Invalid opcode/subRole coordinate in domain_skin decode.");
            }
            return { "cat": 0, "id": idNum, "sub": subNum, "skin": sId };
          }
          function describeCoord(codeOrSpec) {
            /* @dqf:L334 [= MESH] */
            var dPack = getSkinPackTables();
            var code = (((typeof (codeOrSpec)) === "number") ? decodeCoord(codeOrSpec) : decodeCoord(encodeCoord(codeOrSpec)));
            var d = code;
            var sIdx = resolveSkinIndex(d.skin);
            if ((d.cat === 1)) {
              var tKey = TERM_ORDER[d.id];
              return { "cat": 1, "id": d.id, "sub": 0, "skinIdx": sIdx, "skin": d.skin, "key": tKey, "symbol": "", "text": dPack.TERM_TABLE[tKey][sIdx] };
            }
            return { "cat": 0, "id": d.id, "sub": d.sub, "skinIdx": sIdx, "skin": d.skin, "key": dPack.SUB_GLOSS[d.id][d.sub][6], "symbol": OP_SYMBOLS[d.id], "gen": OP_GENS[d.id], "opName": dPack.OP_NAMES[d.id][sIdx], "text": dPack.SUB_GLOSS[d.id][d.sub][sIdx] };
          }
          function resolveDomTermText(tk, activeSkin) {
            /* @dqf:L347 [= MESH] */
            var dPack = getSkinPackTables();
            if (((!tk) || (!dPack.TERM_TABLE[tk]))) {
              return null;
            }
            return dPack.TERM_TABLE[tk][resolveSkinIndex(activeSkin)];
          }
          function resolveDomOpText(opAttr, subAttr, activeSkin) {
            /* @dqf:L356 [= MESH] */
            if ((((subAttr !== null) && (subAttr !== undefined)) && (subAttr !== ""))) {
              return subGloss(opAttr, ((Number(subAttr)) | 0), activeSkin);
            }
            return opLabel(opAttr, activeSkin);
          }
          function getSkinShortLabel(skinId) {
            /* @dqf:L364 [= MESH] */
            return (SKIN_META[skinId] ? SKIN_META[skinId].short : String((skinId || "Rosetta")));
          }
          function domSkinGetSkin(frameIn) {
            /* @dqf:L369 [= MESH] */
            var selfObj = (this);
            return selfObj._st.activeSkin;
          }
          function domSkinGetMeta(frameIn) {
            /* @dqf:L375 [= MESH] */
            var selfObj = (this);
            return SKIN_META[selfObj._st.activeSkin];
          }
          function domSkinAllowed(frameIn) {
            /* @dqf:L381 [= MESH] */
            var selfObj = (this);
            return selfObj._st.allowed.slice();
          }
          function domSkinRefresh(rootEl) {
            /* @dqf:L387 [= MESH] */
            var selfObj = (this);
            var st = selfObj._st;
            if ((st.adapter && ((typeof (st.adapter.applyToDom)) === "function"))) {
              return st.adapter.applyToDom(rootEl);
            }
            return st.activeSkin;
          }
          function domSkinSetSkin(nextId, silent) {
            /* @dqf:L397 [= MESH] */
            var selfObj = (this);
            var st = selfObj._st;
            var cand = String((nextId || "")).toLowerCase().trim();
            if ((st.allowed.indexOf(cand) === (-1))) {
              return st.activeSkin;
            }
            st.activeSkin = cand;
            var stOps = storagePort.ops;
            if (((st.storageKey && stOps) && ((typeof (stOps.set)) === "function"))) {
              stOps.set(st.storageKey, st.activeSkin);
            }
            if ((st.adapter && ((typeof (st.adapter.applyToDom)) === "function"))) {
              st.adapter.applyToDom();
            }
            if (((!silent) && ((typeof (st.onChange)) === "function"))) {
              st.onChange(st.activeSkin, SKIN_META[st.activeSkin]);
            }
            return st.activeSkin;
          }
          function domSkinCycle(frameIn) {
            /* @dqf:L419 [= MESH] */
            var selfObj = (this);
            var st = selfObj._st;
            var curPos = st.allowed.indexOf(st.activeSkin);
            var nextPos = ((curPos + 1) % st.allowed.length);
            return selfObj.setSkin(st.allowed[nextPos], false);
          }
          function domSkinUnbind(frameIn) {
            /* @dqf:L428 [= MESH] */
            var selfObj = (this);
            var st = selfObj._st;
            if ((st.adapter && ((typeof (st.adapter.unbind)) === "function"))) {
              st.adapter.unbind();
            }
          }
          function bindDomSkin(opts) {
            /* @dqf:L437 [= MESH] */
            var cfg = (opts || {});
            var allowed = [];
            if ((Array.isArray(cfg.allowedSkins) && (cfg.allowedSkins.length > 0))) {
              for (var ai = 0; ai < cfg.allowedSkins.length; ai++) {
                var ak = cfg.allowedSkins[ai];
                if (SKIN_META[ak]) {
                  allowed.push(ak);
                }
              }
            }
            if ((allowed.length === 0)) {
              allowed = SKIN_ORDER.slice();
            }
            var storageKey = ((cfg.storageKey === null) ? "" : String((cfg.storageKey || "dqf_domain_skin_v1")));
            var activeSkin = ((cfg.defaultSkin && (allowed.indexOf(cfg.defaultSkin) !== (-1))) ? cfg.defaultSkin : allowed[0]);
            var stOps = storagePort.ops;
            if (((storageKey && stOps) && ((typeof (stOps.get)) === "function"))) {
              var saved = stOps.get(storageKey, null);
              if ((((typeof (saved)) === "string") && (allowed.indexOf(saved) !== (-1)))) {
                activeSkin = saved;
              }
            }
            var optRows = [];
            for (var oi = 0; oi < allowed.length; oi++) {
              var sid = allowed[oi];
              optRows.push({ "id": sid, "label": ((SKIN_META[sid].short + " \u2014 ") + SKIN_META[sid].title) });
            }
            var stateRec = { "activeSkin": activeSkin, "allowed": allowed, "storageKey": storageKey, "onChange": (((typeof (cfg.onChange)) === "function") ? cfg.onChange : null), "adapter": null };
            var ctrl = { "_st": stateRec, "getSkin": domSkinGetSkin, "getMeta": domSkinGetMeta, "allowedSkins": domSkinAllowed, "setSkin": domSkinSetSkin, "cycle": domSkinCycle, "refresh": domSkinRefresh, "unbind": domSkinUnbind };
            if ((stOps && ((typeof (stOps.mountSkinDomAdapter)) === "function"))) {
              stateRec.adapter = stOps.mountSkinDomAdapter({ "ctrl": ctrl, "selectEl": cfg.selectEl, "badgeEl": cfg.badgeEl, "populateSelect": cfg.populateSelect, "shortcutKey": cfg.shortcutKey, "options": optRows, "resolveTerm": resolveDomTermText, "resolveOp": resolveDomOpText, "getShort": getSkinShortLabel });
              stateRec.adapter.applyToDom();
            }
            return ctrl;
          }
          function verifyCompiledBrick() {
            var dPack = getSkinPackTables();
            var skinLen = SKIN_ORDER.length;
            var count = 0;
            for (var s = 0; s < skinLen; s++) {
              var sid = SKIN_ORDER[s];
              for (var op = 1; op <= 15; op++) {
                var rows = dPack.SUB_GLOSS[op];
                if (!((!(((!rows) || (!dPack.OP_NAMES[op])) || (dPack.OP_NAMES[op].length !== skinLen))))) return false;
                for (var sub = 0; sub < rows.length; sub++) {
                  if (!((!((rows[sub].length !== skinLen) || (!rows[sub][s]))))) return false;
                  var c0 = encodeCoord({ "cat": 0, "id": op, "sub": sub, "skin": sid });
                  var d0 = decodeCoord(c0);
                  var info0 = describeCoord(c0);
                  if (!((!(((((d0.cat !== 0) || (d0.id !== op)) || (d0.sub !== sub)) || (d0.skin !== sid)) || (info0.text !== rows[sub][s]))))) return false;
                  count += 1;
                }
              }
              for (var ti = 0; ti < TERM_ORDER.length; ti++) {
                var tk = TERM_ORDER[ti];
                if (!((!(((!dPack.TERM_TABLE[tk]) || (dPack.TERM_TABLE[tk].length !== skinLen)) || (!dPack.TERM_TABLE[tk][s]))))) return false;
                var c1 = encodeCoord({ "cat": 1, "id": ti, "sub": 0, "skin": sid });
                var d1 = decodeCoord(c1);
                var info1 = describeCoord(c1);
                if (!((!((((((d1.cat !== 1) || (d1.id !== ti)) || (d1.sub !== 0)) || (d1.skin !== sid)) || (info1.key !== tk)) || (info1.text !== dPack.TERM_TABLE[tk][s]))))) return false;
                count += 1;
              }
            }
            if (!((!(count !== 828)))) return false;
            var tpl = "Clamps {{preload_4142}} across {{op:9:1}} into {{op:10:0}}.";
            if (!((!(interpolate(tpl, "ece") === interpolate(tpl, "mech"))))) return false;
            if (!((!(interpolate(tpl, "music").indexOf("noise-gate") < 0)))) return false;
            var locked = bindDomSkin({ "allowedSkins": ["ece", "simple"], "defaultSkin": "ece", "storageKey": null, "shortcutKey": false });
            locked.setSkin("chem", true);
            if (!((!(locked.getSkin() !== "ece")))) return false;
            locked.cycle();
            if (!((!(locked.getSkin() !== "simple")))) return false;
            var threwBad = false;
            try {
              decodeCoord(2);
            } catch (e1) {
              threwBad = (e1 instanceof RangeError);
            }
            if (!((!(!threwBad)))) return false;
            return true;
          }
          var _opsObj = {
            DEFAULT_SKIN: DEFAULT_SKIN,
            SKIN_IDS: SKIN_IDS,
            SKIN_ORDER: SKIN_ORDER,
            SKIN_META: SKIN_META,
            OP_SYMBOLS: OP_SYMBOLS,
            OP_GENS: OP_GENS,
            TERM_ORDER: TERM_ORDER,
            resolveSkinIndex: resolveSkinIndex,
            skinIdFromIndex: skinIdFromIndex,
            opLabel: opLabel,
            subGloss: subGloss,
            formatToken: formatToken,
            formatStream: formatStream,
            term: term,
            interpolate: interpolate,
            bindDomSkin: bindDomSkin,
            describe: describeCoord,
            encode: encodeCoord,
            decode: decodeCoord
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeCoord,
            decode: decodeCoord,
            DEFAULT_SKIN: DEFAULT_SKIN,
            SKIN_IDS: SKIN_IDS,
            SKIN_ORDER: SKIN_ORDER,
            SKIN_META: SKIN_META,
            OP_SYMBOLS: OP_SYMBOLS,
            OP_GENS: OP_GENS,
            TERM_ORDER: TERM_ORDER,
            resolveSkinIndex: resolveSkinIndex,
            skinIdFromIndex: skinIdFromIndex,
            opLabel: opLabel,
            subGloss: subGloss,
            formatToken: formatToken,
            formatStream: formatStream,
            term: term,
            interpolate: interpolate,
            bindDomSkin: bindDomSkin,
            describe: describeCoord,
            describe: describeCoord,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_domain_skin);
    })();

    return DQF;
  }

  install_domain_skin._dqfInstallId = "install_domain_skin";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_domain_skin);
  }
  if (root && root.DQF) {
    root.DQF.install_domain_skin = install_domain_skin;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_domain_skin: install_domain_skin };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
