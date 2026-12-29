/* @dqf-generated-from src/dqf/csv_cartridge.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/csv_cartridge.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/csv_cartridge.cart.dqf
 * Bricks (1): dqf.csv_cartridge
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_csv_cartridge(DQF) {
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
        id: "dqf.csv_cartridge",
        kind: "codec",
        requires: [],
        optional: ["host.storage", "host.file_io", "host.clipboard", "wire.radix5_48"],
        pins: { in: "csv_table", out: "utf8_text" },
        doc: {
          summary: "Bijective RFC-4180 #META/#AXIS/#GATE/#ENV/#INTERF table codec with two-way Wire48 row self-healing.",
          in: "{ directives, headers, rows } structured cartridge table",
          out: "Chiral16-verified RFC-4180 CSV/TSV text with 48-bit Wire48 row seals",
          rosettaRef: ["KERNEL", "L01", "S23", "S33", "S38"],
          guards: ["Preserve backward-compatible RFC-4180 quoting and Wire48 row 1-bit healing with zero regexes (CLASS-03).", "Route browser DOM & HTTP file operations strictly through host.file_io / host.storage / host.clipboard edge adapters (DOM == 0, Closures == 0)."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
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
          var _optRef_fileIoPort = null;
          function _getOpt_fileIoPort() {
            if (_optRef_fileIoPort !== null) return _optRef_fileIoPort;
            _optRef_fileIoPort = ports.optional("host.file_io");
            return _optRef_fileIoPort;
          }
          var fileIoPort = {
            get: _getOpt_fileIoPort,
            get ops() { var p = _getOpt_fileIoPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_fileIoPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_fileIoPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_fileIoPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_fileIoPort(); return p ? p.stepRev : null; }
          };
          var _optRef_clipboardPort = null;
          function _getOpt_clipboardPort() {
            if (_optRef_clipboardPort !== null) return _optRef_clipboardPort;
            _optRef_clipboardPort = ports.optional("host.clipboard");
            return _optRef_clipboardPort;
          }
          var clipboardPort = {
            get: _getOpt_clipboardPort,
            get ops() { var p = _getOpt_clipboardPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_clipboardPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_clipboardPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_clipboardPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_clipboardPort(); return p ? p.stepRev : null; }
          };
          var _optRef_radix5Port = null;
          function _getOpt_radix5Port() {
            if (_optRef_radix5Port !== null) return _optRef_radix5Port;
            _optRef_radix5Port = ports.optional("wire.radix5_48");
            return _optRef_radix5Port;
          }
          var radix5Port = {
            get: _getOpt_radix5Port,
            get ops() { var p = _getOpt_radix5Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_radix5Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_radix5Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_radix5Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_radix5Port(); return p ? p.stepRev : null; }
          };
          var KNOWN_TAGS = {"META": 1, "AXIS": 1, "GATE": 1, "ENV": 1, "INTERF": 1, "PARAM": 1, "NOTE": 1};
          function escapeCsvCell(val) {
            /* @dqf:L22 [= MESH] */
            var s = (((val === undefined) || (val === null)) ? "" : String(val));
            if (((((s.indexOf(",") !== (-1)) || (s.indexOf("\"") !== (-1))) || (s.indexOf("\n") !== (-1))) || (s.indexOf("\r") !== (-1)))) {
              return (("\"" + s.split("\"").join("\"\"")) + "\"");
            }
            return s;
          }
          function escapeTsvCell(val) {
            /* @dqf:L31 [= MESH] */
            var s = (((val === undefined) || (val === null)) ? "" : String(val));
            var out = "";
            var inWs = false;
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc === 9) || (cc === 10)) || (cc === 13))) {
                if ((!inWs)) {
                  out += " ";
                  inWs = true;
                }
              } else {
                out += s.charAt(i);
                inWs = false;
              }
            }
            return out.trim();
          }
          function isUpperIdentTag(s) {
            /* @dqf:L51 [= MESH] */
            if (((!s) || (s.length === 0))) {
              return false;
            }
            var c0 = s.charCodeAt(0);
            if (((c0 < 65) || (c0 > 90))) {
              return false;
            }
            for (var i = 1; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              var ok = ((((cc >= 65) && (cc <= 90)) || ((cc >= 48) && (cc <= 57))) || (cc === 95));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function is0xR5Frame16(wHex) {
            /* @dqf:L70 [= MESH] */
            if (((!wHex) || (wHex.length !== 16))) {
              return false;
            }
            if ((wHex.slice(0, 4).toUpperCase() !== "0XR5")) {
              return false;
            }
            for (var i = 4; i < 16; i++) {
              var cc = wHex.charCodeAt(i);
              var ok = ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70))) || ((cc >= 97) && (cc <= 102)));
              if ((!ok)) {
                return false;
              }
            }
            return true;
          }
          function parseRfc4180Records(rawText, delimChar) {
            /* @dqf:L88 [= MESH] */
            var delim = ((delimChar === "\t") ? "\t" : ",");
            var text = String((((rawText === undefined) || (rawText === null)) ? "" : rawText));
            if (((text.length > 0) && (text.charCodeAt(0) === 65279))) {
              text = text.slice(1);
            }
            var n = text.length;
            var records = [];
            var curRow = [];
            var curCell = "";
            var inQuotes = false;
            var cellStarted = false;
            var i = 0;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((i < n)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.csv_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var ch = text.charAt(i);
              if (inQuotes) {
                if ((ch === "\"")) {
                  if ((((i + 1) < n) && (text.charAt((i + 1)) === "\""))) {
                    curCell += "\"";
                    i += 2;
                    continue;
                  }
                  inQuotes = false;
                  i += 1;
                  continue;
                }
                curCell += ch;
                i += 1;
                continue;
              }
              if (((!cellStarted) && (ch === "\""))) {
                inQuotes = true;
                cellStarted = true;
                i += 1;
                continue;
              }
              if ((ch === delim)) {
                curRow.push(curCell);
                curCell = "";
                cellStarted = false;
                i += 1;
                continue;
              }
              if (((ch === "\r") || (ch === "\n"))) {
                if ((((ch === "\r") && ((i + 1) < n)) && (text.charAt((i + 1)) === "\n"))) {
                  i += 1;
                }
                curRow.push(curCell);
                if (((curRow.length > 1) || (curRow[0] !== ""))) {
                  records.push(curRow);
                }
                curRow = [];
                curCell = "";
                cellStarted = false;
                i += 1;
                continue;
              }
              curCell += ch;
              cellStarted = true;
              i += 1;
            }
            if ((cellStarted || (curRow.length > 0))) {
              curRow.push(curCell);
              if (((curRow.length > 1) || (curRow[0] !== ""))) {
                records.push(curRow);
              }
            }
            return records;
          }
          function computeCsvChiral16(csvText) {
            /* @dqf:L159 [= MESH] */
            var str = String((csvText || ""));
            var crc = 32897;
            var r65537 = 0;
            var r257 = 0;
            for (var i = 0; i < str.length; i++) {
              var code = str.charCodeAt(i);
              var bytes = ((code < 128) ? [code] : ((code < 2048) ? [(192 | (((code) >>> 0) >>> (6))), (128 | (code & 63))] : [(224 | (((code) >>> 0) >>> (12))), (128 | ((((code) >>> 0) >>> (6)) & 63)), (128 | (code & 63))]));
              for (var b = 0; b < bytes.length; b++) {
                var bv = (bytes[b] & 255);
                crc = (crc ^ (((bv) | 0) << (8)));
                for (var bit = 0; bit < 8; bit++) {
                  crc = (((crc & 32768) !== 0) ? (((((crc) | 0) << (1)) ^ 4129) & 65535) : ((((crc) | 0) << (1)) & 65535));
                }
                r65537 = (((r65537 * 131) + bv) % 65537);
                r257 = (((r257 * 131) + bv) % 257);
              }
            }
            var fk = (((r65537 & 65535) ^ ((((r257 & 255)) | 0) << (8))) & 65535);
            return ((crc ^ fk) & 65535);
          }
          function normalizeCartridgeInput(spec) {
            /* @dqf:L182 [= MESH] */
            var s = (spec || {});
            var directives = [];
            if (Array.isArray(s.directives)) {
              for (var i = 0; i < s.directives.length; i++) {
                var d = s.directives[i];
                if (((!d) || (!d.tag))) {
                  continue;
                }
                var rawT = String(d.tag);
                if ((rawT.charAt(0) === "#")) {
                  rawT = rawT.slice(1);
                }
                var tag = rawT.trim().toUpperCase();
                var flds = [];
                if (Array.isArray(d.fields)) {
                  for (var fi = 0; fi < d.fields.length; fi++) {
                    var fv = d.fields[fi];
                    flds.push((((fv === undefined) || (fv === null)) ? "" : String(fv)));
                  }
                }
                directives.push({ "tag": tag, "fields": flds });
              }
            }
            var headers = [];
            if (Array.isArray(s.headers)) {
              for (var hi = 0; hi < s.headers.length; hi++) {
                var hv = s.headers[hi];
                headers.push((((hv === undefined) || (hv === null)) ? "" : String(hv)));
              }
            }
            var rows = [];
            if (Array.isArray(s.rows)) {
              for (var r = 0; r < s.rows.length; r++) {
                var row = s.rows[r];
                if ((!Array.isArray(row))) {
                  continue;
                }
                var rCopy = [];
                for (var ci = 0; ci < row.length; ci++) {
                  var cv = row[ci];
                  rCopy.push((((cv === undefined) || (cv === null)) ? "" : String(cv)));
                }
                rows.push(rCopy);
              }
            }
            return { "directives": directives, "headers": headers, "rows": rows };
          }
          function encodeCartridge(spec) {
            /* @dqf:L232 [= MESH] */
            if (((spec === null) || ((typeof (spec)) !== "object"))) {
              throw new TypeError("dqf.csv_cartridge.encode: expected structured table object or datum array.");
            }
            var norm = normalizeCartridgeInput(spec);
            var lines = [];
            for (var d = 0; d < norm.directives.length; d++) {
              var dir = norm.directives[d];
              var dCells = [escapeCsvCell(("#" + dir.tag))];
              for (var f = 0; f < dir.fields.length; f++) {
                dCells.push(escapeCsvCell(dir.fields[f]));
              }
              lines.push(dCells.join(","));
            }
            if ((norm.headers.length > 0)) {
              var hCells = [];
              for (var h = 0; h < norm.headers.length; h++) {
                hCells.push(escapeCsvCell(norm.headers[h]));
              }
              lines.push(hCells.join(","));
            }
            for (var r = 0; r < norm.rows.length; r++) {
              var row = norm.rows[r];
              var rCells = [];
              for (var c = 0; c < row.length; c++) {
                rCells.push(escapeCsvCell(row[c]));
              }
              lines.push(rCells.join(","));
            }
            return lines.join("\r\n");
          }
          function decodeCartridge(csvText) {
            /* @dqf:L265 [= MESH] */
            if (((typeof (csvText)) !== "string")) {
              throw new TypeError("dqf.csv_cartridge.decode: expected RFC-4180 CSV string.");
            }
            var records = parseRfc4180Records(csvText, ",");
            var directives = [];
            var headers = [];
            var rows = [];
            var hasHeader = false;
            for (var i = 0; i < records.length; i++) {
              var rec = records[i];
              if (((!rec) || (rec.length === 0))) {
                continue;
              }
              var first = String((rec[0] || "")).trim();
              if (((!first) && (rec.length === 1))) {
                continue;
              }
              if ((first.charAt(0) === "#")) {
                var rawTag = first.slice(1).trim().toUpperCase();
                if ((((rec.length > 1) && isUpperIdentTag(rawTag)) && (KNOWN_TAGS[rawTag] || (rawTag.length <= 12)))) {
                  var rest = [];
                  for (var ri = 1; ri < rec.length; ri++) {
                    var rv = rec[ri];
                    rest.push(String((((rv === undefined) || (rv === null)) ? "" : rv)));
                  }
                  directives.push({ "tag": rawTag, "fields": rest });
                }
                continue;
              }
              if ((!hasHeader)) {
                var hList = [];
                for (var hi = 0; hi < rec.length; hi++) {
                  hList.push(String((rec[hi] || "")).trim());
                }
                headers = hList;
                hasHeader = true;
              } else {
                var rList = [];
                for (var ci = 0; ci < rec.length; ci++) {
                  var cv = rec[ci];
                  rList.push(String((((cv === undefined) || (cv === null)) ? "" : cv)));
                }
                rows.push(rList);
              }
            }
            return { "directives": directives, "headers": headers, "rows": rows };
          }
          function encodeTsv(specOrCsv) {
            /* @dqf:L315 [= MESH] */
            var cart = (((typeof (specOrCsv)) === "string") ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv));
            var lines = [];
            if ((cart.headers.length > 0)) {
              var hTsv = [];
              for (var h = 0; h < cart.headers.length; h++) {
                hTsv.push(escapeTsvCell(cart.headers[h]));
              }
              lines.push(hTsv.join("\t"));
            }
            for (var r = 0; r < cart.rows.length; r++) {
              var row = cart.rows[r];
              var rTsv = [];
              for (var c = 0; c < row.length; c++) {
                rTsv.push(escapeTsvCell(row[c]));
              }
              lines.push(rTsv.join("\t"));
            }
            return lines.join("\n");
          }
          function inspectCartridge(specOrCsv) {
            /* @dqf:L337 [= MESH] */
            var rawCsv = (((typeof (specOrCsv)) === "string") ? specOrCsv : encodeCartridge(specOrCsv));
            var cart = (((typeof (specOrCsv)) === "string") ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv));
            var meta = null;
            var axes = [];
            var gates = [];
            var envs = [];
            var interf = [];
            for (var i = 0; i < cart.directives.length; i++) {
              var d = cart.directives[i];
              var f = d.fields;
              if ((d.tag === "META")) {
                meta = { "domainId": String((f[0] || "default")).trim(), "domainTitle": String((f[1] || "")).trim(), "defaultMode": String((f[2] || "formula")).trim().toLowerCase(), "unitLabel": String((f[3] || "")).trim() };
              } else if ((d.tag === "AXIS")) {
                axes.push({ "idx": (parseInt(f[0], 10) || (axes.length + 1)), "label": String((f[1] || "")).trim(), "aName": String((f[2] || "a")).trim(), "bName": String((f[3] || "b")).trim() });
              } else if ((d.tag === "GATE")) {
                gates.push({ "idx": (parseInt(f[0], 10) || (gates.length + 1)), "label": String((f[1] || "")).trim(), "ruleId": String((f[2] || "")).trim() });
              } else if ((d.tag === "ENV")) {
                envs.push({ "envId": String((f[0] || ("env" + (envs.length + 1)))).trim(), "codeLabel": String((f[1] || "")).trim(), "bioLabel": String((f[2] || "")).trim(), "maxMassMda": (parseInt(f[3], 10) || 0), "lowPolHMin": (parseInt(f[4], 10) || 0), "lowPolHetMax": (parseInt(f[5], 10) || 0), "blockCores": String((f[6] || "")).trim(), "warnCores": String((f[7] || "")).trim(), "warnRegisters": String((f[8] || "")).trim(), "g4ClampMode": (parseInt(f[9], 10) || 0), "sequestMode": (parseInt(f[10], 10) || 0) });
              } else if ((d.tag === "INTERF")) {
                interf.push({ "ruleId": String((f[0] || ("INT_" + (interf.length + 1)))).trim(), "hillA": String((f[1] || "")).trim(), "hillB": String((f[2] || "")).trim(), "envScope": String((f[3] || "all")).trim(), "codeNote": String((f[4] || "")).trim() });
              }
            }
            var colIndex = {};
            for (var h = 0; h < cart.headers.length; h++) {
              colIndex[cart.headers[h].toLowerCase()] = h;
            }
            var records = [];
            for (var r = 0; r < cart.rows.length; r++) {
              var row = cart.rows[r];
              var obj = {};
              for (var c = 0; c < cart.headers.length; c++) {
                obj[cart.headers[c]] = ((row[c] !== undefined) ? row[c] : "");
              }
              records.push(obj);
            }
            var tag16 = computeCsvChiral16(rawCsv);
            return { "cartridge": cart, "meta": meta, "axes": axes, "gates": gates, "envs": envs, "interf": interf, "colIndex": colIndex, "records": records, "rowCount": cart.rows.length, "tag16": tag16, "tagHex": tag16.toString(16).toUpperCase().padStart(4, "0") };
          }
          function findAnyHeaderIdx(lowerHeaders, names) {
            /* @dqf:L378 [= MESH] */
            for (var i = 0; i < names.length; i++) {
              var idx = lowerHeaders.indexOf(String(names[i]).toLowerCase());
              if ((idx >= 0)) {
                return idx;
              }
            }
            return (-1);
          }
          function resolveWireColumns(headers, opts) {
            /* @dqf:L389 [= MESH] */
            var cfg = (opts || {});
            var lower = [];
            for (var i = 0; i < headers.length; i++) {
              lower.push(String((headers[i] || "")).toLowerCase());
            }
            var wireIdx = (cfg.wireCol ? findAnyHeaderIdx(lower, [cfg.wireCol]) : findAnyHeaderIdx(lower, ["wire48_hex", "wire48", "wire_hex", "radix5_hex"]));
            var aIdx = (cfg.aCol ? findAnyHeaderIdx(lower, [cfg.aCol]) : findAnyHeaderIdx(lower, ["core_a", "a", "reg_a", "coord_a"]));
            var bIdx = (cfg.bCol ? findAnyHeaderIdx(lower, [cfg.bCol]) : findAnyHeaderIdx(lower, ["core_b", "b", "reg_b", "coord_b"]));
            return { "wireIdx": wireIdx, "aIdx": aIdx, "bIdx": bIdx };
          }
          function verifyWire48Rows(specOrCsv, opts) {
            /* @dqf:L402 [= MESH] */
            var cart = (((typeof (specOrCsv)) === "string") ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv));
            var cols = resolveWireColumns(cart.headers, opts);
            var r5Ops = radix5Port.ops;
            if ((((cols.wireIdx < 0) || (!r5Ops)) || ((typeof (r5Ops.unpack)) !== "function"))) {
              return { "checked": 0, "valid": 0, "faults": [], "hasWireColumn": (cols.wireIdx >= 0), "allValid": true };
            }
            var checked = 0;
            var valid = 0;
            var faults = [];
            for (var r = 0; r < cart.rows.length; r++) {
              var row = cart.rows[r];
              var wHex = String((row[cols.wireIdx] || "")).trim();
              if ((!wHex)) {
                continue;
              }
              checked += 1;
              try {
                var dec = r5Ops.unpack(wHex);
                var decA = String(((dec.a && dec.a.toString) ? dec.a.toString(10) : dec.a));
                var decB = String(((dec.b && dec.b.toString) ? dec.b.toString(10) : dec.b));
                if (((cols.aIdx >= 0) && (cols.bIdx >= 0))) {
                  var expA = String((row[cols.aIdx] || "")).trim();
                  var expB = String((row[cols.bIdx] || "")).trim();
                  if ((((expA !== "") && (expB !== "")) && ((decA !== expA) || (decB !== expB)))) {
                    throw new Error((((((((("Coordinate mismatch (" + decA) + ",") + decB) + ") !== (") + expA) + ",") + expB) + ")"));
                  }
                }
                valid += 1;
              } catch (err) {
                faults.push({ "rowIndex": r, "wireHex": wHex, "error": ((err && err.message) ? err.message : String(err)) });
              }
            }
            return { "checked": checked, "valid": valid, "faults": faults, "hasWireColumn": true, "allValid": (faults.length === 0) };
          }
          function sealWire48Rows(specOrCsv, opts) {
            /* @dqf:L439 [= MESH] */
            var cart = (((typeof (specOrCsv)) === "string") ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv));
            var cols = resolveWireColumns(cart.headers, opts);
            var r5Enc = radix5Port.encode;
            if ((((cols.aIdx < 0) || (cols.bIdx < 0)) || ((typeof (r5Enc)) !== "function"))) {
              return cart;
            }
            if ((cols.wireIdx < 0)) {
              cols.wireIdx = cart.headers.length;
              cart.headers.push(((opts && opts.wireCol) || "wire48_hex"));
            }
            for (var r = 0; r < cart.rows.length; r++) {
              var row = cart.rows[r];
              var _wbCap_2 = 1048576, _wbCnt_2 = 0;
              while ((row.length <= cols.wireIdx)) {
                if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.csv_cartridge: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                row.push("");
              }
              var aVal = parseInt(row[cols.aIdx], 10);
              var bVal = parseInt(row[cols.bIdx], 10);
              if (((((!Number.isNaN(aVal)) && (!Number.isNaN(bVal))) && (aVal >= 0)) && (bVal >= 0))) {
                try {
                  var packed = r5Enc([aVal, bVal]);
                  if (packed) {
                    row[cols.wireIdx] = packed;
                  }
                } catch (_e) {
                }
              }
            }
            return cart;
          }
          function healWire48Rows(specOrCsv, opts) {
            /* @dqf:L471 [= MESH] */
            var cart = (((typeof (specOrCsv)) === "string") ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv));
            var cols = resolveWireColumns(cart.headers, opts);
            var healedRows = [];
            var r5Ops = radix5Port.ops;
            if ((((cols.wireIdx < 0) || (!r5Ops)) || ((typeof (r5Ops.heal)) !== "function"))) {
              return { "cartridge": cart, "healedCount": 0, "healedRows": healedRows };
            }
            for (var r = 0; r < cart.rows.length; r++) {
              var row = cart.rows[r];
              var wHex = String((row[cols.wireIdx] || "")).trim();
              if ((!is0xR5Frame16(wHex))) {
                continue;
              }
              try {
                var res = r5Ops.heal(wHex);
                if (((!res.alreadyValid) && res.healedHex)) {
                  row[cols.wireIdx] = res.healedHex;
                  if (((cols.aIdx >= 0) && res.decoded)) {
                    row[cols.aIdx] = String((res.decoded.a.toString ? res.decoded.a.toString(10) : res.decoded.a));
                  }
                  if (((cols.bIdx >= 0) && res.decoded)) {
                    row[cols.bIdx] = String((res.decoded.b.toString ? res.decoded.b.toString(10) : res.decoded.b));
                  }
                  healedRows.push({ "rowIndex": r, "bitIdx": res.bitIdx, "healedHex": res.healedHex });
                }
              } catch (_e) {
              }
            }
            return { "cartridge": cart, "healedCount": healedRows.length, "healedRows": healedRows };
          }
          function deliverCsvPayload(csvStr, sourceKind, cfg) {
            /* @dqf:L504 [= MESH] */
            var info = inspectCartridge(csvStr);
            var audit = verifyWire48Rows(info.cartridge, cfg);
            var payload = { "csv": csvStr, "source": sourceKind, "info": info, "wireAudit": audit };
            if (((typeof (cfg.onLoad)) === "function")) {
              cfg.onLoad(payload);
            }
            return payload;
          }
          function onHttpCsvText(txt, ctxRec) {
            /* @dqf:L515 [= MESH] */
            if ((txt && txt.trim())) {
              deliverCsvPayload(txt.trim(), "http", ctxRec.cfg);
            } else if (ctxRec.embeddedCsv) {
              deliverCsvPayload(ctxRec.embeddedCsv, "embedded", ctxRec.cfg);
            }
          }
          function onHttpCsvFail(ctxRec) {
            /* @dqf:L524 [= MESH] */
            if (ctxRec.embeddedCsv) {
              deliverCsvPayload(ctxRec.embeddedCsv, "embedded", ctxRec.cfg);
            }
          }
          function loadOfflineFirst(opts) {
            /* @dqf:L531 [= MESH] */
            var cfg = (opts || {});
            var storageKey = (cfg.storageKey || "");
            var embeddedCsv = "";
            if ((cfg.embeddedEl && cfg.embeddedEl.textContent)) {
              embeddedCsv = String((cfg.embeddedEl.textContent || "")).trim();
            } else if (cfg.fallbackCsv) {
              embeddedCsv = String((cfg.fallbackCsv || "")).trim();
            }
            var stOps = storagePort.ops;
            if (((((cfg.preferStorage !== false) && storageKey) && stOps) && ((typeof (stOps.get)) === "function"))) {
              var cached = stOps.get(storageKey, null);
              if ((((typeof (cached)) === "string") && cached.trim())) {
                return deliverCsvPayload(cached.trim(), "storage", cfg);
              }
            }
            var fOps = fileIoPort.ops;
            if (((cfg.url && fOps) && ((typeof (fOps.fetchOfflineText)) === "function"))) {
              var started = fOps.fetchOfflineText(cfg.url, onHttpCsvText, onHttpCsvFail, { "cfg": cfg, "embeddedCsv": embeddedCsv });
              if (started) {
                if ((embeddedCsv && (cfg.deliverEmbeddedImmediately !== false))) {
                  return deliverCsvPayload(embeddedCsv, "embedded", cfg);
                }
                return null;
              }
            }
            return deliverCsvPayload(embeddedCsv, "embedded", cfg);
          }
          function csvIoGetCsv(frameIn) {
            /* @dqf:L561 [= MESH] */
            var selfObj = (this);
            return selfObj._st.curCsv;
          }
          function csvIoLoadText(rawText, sourceLabel) {
            /* @dqf:L567 [= MESH] */
            var selfObj = (this);
            var st = selfObj._st;
            var cfg = st.cfg;
            st.curCsv = String((rawText || "")).trim();
            var info = inspectCartridge(st.curCsv);
            var audit = verifyWire48Rows(info.cartridge, cfg);
            var stOps = storagePort.ops;
            if ((((cfg.storageKey && st.curCsv) && stOps) && ((typeof (stOps.set)) === "function"))) {
              stOps.set(cfg.storageKey, st.curCsv);
            }
            if ((st.adapter && ((typeof (st.adapter.setBadgeText)) === "function"))) {
              var wTag = (audit.hasWireColumn ? (((" \u2022 Wire48 " + audit.valid) + "/") + audit.checked) : "");
              st.adapter.setBadgeText((((((("CSV: " + info.rowCount) + " rows") + wTag) + " (#") + info.tagHex) + ")"));
            }
            var ev = { "csv": st.curCsv, "source": (sourceLabel || "manual"), "info": info, "wireAudit": audit };
            if (((typeof (cfg.onChange)) === "function")) {
              cfg.onChange(ev);
            }
            return ev;
          }
          function csvIoExportCsv(frameIn) {
            /* @dqf:L590 [= MESH] */
            var selfObj = (this);
            var st = selfObj._st;
            var cfg = st.cfg;
            var src = (((typeof (cfg.getCsv)) === "function") ? String((cfg.getCsv() || "")) : st.curCsv);
            var fOps = fileIoPort.ops;
            if ((fOps && ((typeof (fOps.download)) === "function"))) {
              fOps.download(st.filename, "text/csv;charset=utf-8", ("\ufeff" + src));
            }
            if (((typeof (cfg.onExport)) === "function")) {
              cfg.onExport("csv", src);
            }
            return src;
          }
          function csvIoCopyTsv(frameIn) {
            /* @dqf:L606 [= MESH] */
            var selfObj = (this);
            var st = selfObj._st;
            var cfg = st.cfg;
            var src = (((typeof (cfg.getCsv)) === "function") ? String((cfg.getCsv() || "")) : st.curCsv);
            var tsv = encodeTsv(src);
            var clipEnc = clipboardPort.encode;
            if (((typeof (clipEnc)) === "function")) {
              clipEnc(tsv);
              if (((typeof (cfg.onExport)) === "function")) {
                cfg.onExport("tsv", tsv);
              }
            }
            return tsv;
          }
          function csvIoUnbind(frameIn) {
            /* @dqf:L623 [= MESH] */
            var selfObj = (this);
            var st = selfObj._st;
            if ((st.adapter && ((typeof (st.adapter.unbind)) === "function"))) {
              st.adapter.unbind();
            }
          }
          function bindCartridgeIo(opts) {
            /* @dqf:L632 [= MESH] */
            var cfg = (opts || {});
            var stateRec = { "cfg": cfg, "curCsv": "", "filename": (cfg.filename || "dqf_cartridge.csv"), "adapter": null };
            var ctrl = { "_st": stateRec, "getCsv": csvIoGetCsv, "loadText": csvIoLoadText, "exportCsv": csvIoExportCsv, "copyTsv": csvIoCopyTsv, "unbind": csvIoUnbind };
            var fOps = fileIoPort.ops;
            if ((fOps && ((typeof (fOps.mountCsvIoDomAdapter)) === "function"))) {
              stateRec.adapter = fOps.mountCsvIoDomAdapter({ "ctrl": ctrl, "openButtonEl": cfg.openButtonEl, "fileInputEl": cfg.fileInputEl, "pasteApplyBtnEl": cfg.pasteApplyBtnEl, "pasteTextareaEl": cfg.pasteTextareaEl, "exportButtonEl": cfg.exportButtonEl, "tsvButtonEl": cfg.tsvButtonEl, "statusBadgeEl": cfg.statusBadgeEl, "enableShortcuts": cfg.enableShortcuts });
            }
            var bootPayload = loadOfflineFirst({ "embeddedEl": cfg.embeddedEl, "fallbackCsv": cfg.fallbackCsv, "storageKey": cfg.storageKey, "url": cfg.url, "wireCol": cfg.wireCol, "aCol": cfg.aCol, "bCol": cfg.bCol });
            if (bootPayload) {
              stateRec.curCsv = bootPayload.csv;
              if ((stateRec.adapter && ((typeof (stateRec.adapter.setBadgeText)) === "function"))) {
                var wTag = (bootPayload.wireAudit.hasWireColumn ? (((" \u2022 Wire48 " + bootPayload.wireAudit.valid) + "/") + bootPayload.wireAudit.checked) : "");
                stateRec.adapter.setBadgeText((((((("CSV: " + bootPayload.info.rowCount) + " rows") + wTag) + " (#") + bootPayload.info.tagHex) + ")"));
              }
              if (((typeof (cfg.onChange)) === "function")) {
                cfg.onChange(bootPayload);
              }
            }
            return ctrl;
          }
          function verifyCompiledBrick() {
            var sample = { "directives": [{ "tag": "META", "fields": ["mol_lattice", "Master Lattice, v2", "formula", "mDa"] }, { "tag": "AXIS", "fields": ["1", "Core Quadrature", "core_a", "core_b"] }, { "tag": "GATE", "fields": ["1", "Outer Envelope", "G1_MASS"] }], "headers": ["id", "label", "core_a", "core_b", "wire48_hex", "note"], "rows": [["R_01", "Gate \"Alpha\", Line 1", "17", "4", "", "multiline\ncell"], ["R_02", "Pell (99, 70)", "99", "70", "", "clean"]] };
            var sealed = sealWire48Rows(sample);
            var encoded = encodeCartridge(sealed);
            var decoded = decodeCartridge(encoded);
            if (!((!((decoded.directives.length !== 3) || (decoded.rows.length !== 2))))) return false;
            if (!((!((decoded.rows[0][1] !== "Gate \"Alpha\", Line 1") || (decoded.rows[0][5] !== "multiline\ncell"))))) return false;
            if (!((!(encodeCartridge(decoded) !== encoded)))) return false;
            var info = inspectCartridge(encoded);
            if (!((!((((!info.meta) || (info.meta.domainId !== "mol_lattice")) || (info.axes.length !== 1)) || (info.gates.length !== 1))))) return false;
            if (radix5Port.ops) {
              var auditOk = verifyWire48Rows(decoded);
              if (!((!((!auditOk.allValid) || (auditOk.valid !== 2))))) return false;
              var origHex = decoded.rows[0][4];
              var lastNib = (parseInt(origHex.charAt((origHex.length - 1)), 16) ^ 2);
              decoded.rows[0][4] = (origHex.slice(0, (-1)) + lastNib.toString(16).toUpperCase());
              if (!((!verifyWire48Rows(decoded).allValid))) return false;
              var healed = healWire48Rows(decoded);
              if (!((!((healed.healedCount !== 1) || (healed.cartridge.rows[0][4] !== origHex))))) return false;
            }
            return true;
          }
          var _opsObj = {
            parseRfc4180Records: parseRfc4180Records,
            encodeTsv: encodeTsv,
            verifyWire48Rows: verifyWire48Rows,
            sealWire48Rows: sealWire48Rows,
            healWire48Rows: healWire48Rows,
            loadOfflineFirst: loadOfflineFirst,
            bindCartridgeIo: bindCartridgeIo,
            encode: encodeCartridge,
            decode: decodeCartridge,
            chiral16: computeCsvChiral16,
            inspect: inspectCartridge
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeCartridge,
            decode: decodeCartridge,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_csv_cartridge);
      if (_compiledOpsRef && _registeredBrick) _compiledOpsRef["id"] = _registeredBrick["id"];
      if (_compiledOpsRef && _registeredBrick) _compiledOpsRef["verify"] = _registeredBrick["verify"];
      if (typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("csv", _compiledOpsRef);
    })();

    return DQF;
  }

  install_csv_cartridge._dqfInstallId = "install_csv_cartridge";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_csv_cartridge);
  }
  if (root && root.DQF) {
    root.DQF.install_csv_cartridge = install_csv_cartridge;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_csv_cartridge: install_csv_cartridge };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
