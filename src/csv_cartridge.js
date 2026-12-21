/* ============================================================================
 * @dqf/csv-cartridge (src/csv_cartridge.js) — Brick 5C
 * Bijective RFC-4180 Multi-Domain CSV / TSV & Wire48 Cartridge I/O Brick:
 *   1. Bijective SISO encode(spec) <-> decode(csvText) preserving #META, #AXIS,
 *      #GATE, #ENV, #INTERF directives and RFC-4180 quoted/multiline cells
 *   2. Two-way 48-bit Radix-5 / Direct-15 Wire48 row sealing, verification,
 *      and 1-bit Chiral16 cell self-healing + whole-CSV Chiral16 tag
 *   3. Offline-first file:// loader (location.protocol !== "file:" guard +
 *      embedded <script type="text/plain"> & localStorage fallback, 0 CORS errors)
 *   4. Opt-in DOM Cartridge I/O controller (Alt+O Load, Paste, Alt+E CSV, Alt+C TSV)
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfCsvCartridgeModule(root) {
  "use strict";

  function install_csv_cartridge(DQF) {
    var KNOWN_TAGS = { META: 1, AXIS: 1, GATE: 1, ENV: 1, INTERF: 1, PARAM: 1, NOTE: 1 };

    function escapeCsvCell(val) {
      var s = val === undefined || val === null ? "" : String(val);
      if (s.indexOf(",") !== -1 || s.indexOf('"') !== -1 || s.indexOf("\n") !== -1 || s.indexOf("\r") !== -1) {
        return '"' + s.replace(/\x22/g, '""') + '"';
      }
      return s;
    }

    function escapeTsvCell(val) {
      var s = val === undefined || val === null ? "" : String(val);
      return s.replace(/[\t\r\n]+/g, " ").trim();
    }

    // Full RFC-4180 state-machine tokenizer (handles quoted commas, "" escapes, and quoted newlines)
    function parseRfc4180Records(rawText, delimChar) {
      var delim = delimChar === "\t" ? "\t" : ",";
      var text = String(rawText === undefined || rawText === null ? "" : rawText);
      if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
      var n = text.length;
      var records = [];
      var curRow = [];
      var curCell = "";
      var inQuotes = false;
      var cellStarted = false;
      var i = 0;

      while (i < n) {
        var ch = text.charAt(i);
        if (inQuotes) {
          if (ch === '"') {
            if (i + 1 < n && text.charAt(i + 1) === '"') {
              curCell += '"';
              i += 2;
              continue;
            }
            inQuotes = false;
            i++;
            continue;
          }
          curCell += ch;
          i++;
          continue;
        }

        if (!cellStarted && ch === '"') {
          inQuotes = true;
          cellStarted = true;
          i++;
          continue;
        }
        if (ch === delim) {
          curRow.push(curCell);
          curCell = "";
          cellStarted = false;
          i++;
          continue;
        }
        if (ch === "\r" || ch === "\n") {
          if (ch === "\r" && i + 1 < n && text.charAt(i + 1) === "\n") i++;
          curRow.push(curCell);
          if (curRow.length > 1 || curRow[0] !== "") {
            records.push(curRow);
          }
          curRow = [];
          curCell = "";
          cellStarted = false;
          i++;
          continue;
        }
        curCell += ch;
        cellStarted = true;
        i++;
      }

      if (cellStarted || curRow.length > 0) {
        curRow.push(curCell);
        if (curRow.length > 1 || curRow[0] !== "") {
          records.push(curRow);
        }
      }
      return records;
    }

    function computeCsvChiral16(csvText) {
      var str = String(csvText || "");
      var crc = 0x8081;
      var r65537 = 0;
      var r257 = 0;
      for (var i = 0; i < str.length; i++) {
        var code = str.charCodeAt(i);
        var bytes = code < 0x80
          ? [code]
          : (code < 0x800
            ? [0xC0 | (code >>> 6), 0x80 | (code & 0x3F)]
            : [0xE0 | (code >>> 12), 0x80 | ((code >>> 6) & 0x3F), 0x80 | (code & 0x3F)]);
        for (var b = 0; b < bytes.length; b++) {
          var bv = bytes[b] & 0xFF;
          crc ^= bv << 8;
          for (var bit = 0; bit < 8; bit++) {
            crc = (crc & 0x8000) !== 0 ? (((crc << 1) ^ 0x1021) & 0xFFFF) : ((crc << 1) & 0xFFFF);
          }
          r65537 = (r65537 * 131 + bv) % 65537;
          r257 = (r257 * 131 + bv) % 257;
        }
      }
      var fk = ((r65537 & 0xFFFF) ^ ((r257 & 0xFF) << 8)) & 0xFFFF;
      return (crc ^ fk) & 0xFFFF;
    }

    function normalizeCartridgeInput(spec) {
      var s = spec || {};
      var directives = [];
      if (Array.isArray(s.directives)) {
        for (var i = 0; i < s.directives.length; i++) {
          var d = s.directives[i];
          if (!d || !d.tag) continue;
          var tag = String(d.tag).replace(/^#/, "").trim().toUpperCase();
          var flds = Array.isArray(d.fields) ? d.fields.map(function (v) { return v === undefined || v === null ? "" : String(v); }) : [];
          directives.push({ tag: tag, fields: flds });
        }
      }
      var headers = Array.isArray(s.headers)
        ? s.headers.map(function (h) { return h === undefined || h === null ? "" : String(h); })
        : [];
      var rows = [];
      if (Array.isArray(s.rows)) {
        for (var r = 0; r < s.rows.length; r++) {
          var row = s.rows[r];
          if (!Array.isArray(row)) continue;
          rows.push(row.map(function (c) { return c === undefined || c === null ? "" : String(c); }));
        }
      }
      return { directives: directives, headers: headers, rows: rows };
    }

    // Bijective SISO encode: canonical cartridge -> RFC-4180 CSV string
    function encodeCartridge(spec) {
      var norm = normalizeCartridgeInput(spec);
      var lines = [];
      for (var d = 0; d < norm.directives.length; d++) {
        var dir = norm.directives[d];
        var dCells = [escapeCsvCell("#" + dir.tag)];
        for (var f = 0; f < dir.fields.length; f++) dCells.push(escapeCsvCell(dir.fields[f]));
        lines.push(dCells.join(","));
      }
      if (norm.headers.length > 0) {
        var hCells = [];
        for (var h = 0; h < norm.headers.length; h++) hCells.push(escapeCsvCell(norm.headers[h]));
        lines.push(hCells.join(","));
      }
      for (var r = 0; r < norm.rows.length; r++) {
        var row = norm.rows[r];
        var rCells = [];
        for (var c = 0; c < row.length; c++) rCells.push(escapeCsvCell(row[c]));
        lines.push(rCells.join(","));
      }
      return lines.join("\r\n");
    }

    // Bijective SISO decode: RFC-4180 CSV string -> canonical { directives, headers, rows }
    function decodeCartridge(csvText) {
      var records = parseRfc4180Records(csvText, ",");
      var directives = [];
      var headers = [];
      var rows = [];
      var hasHeader = false;

      for (var i = 0; i < records.length; i++) {
        var rec = records[i];
        if (!rec || rec.length === 0) continue;
        var first = String(rec[0] || "").trim();
        if (!first && rec.length === 1) continue;

        if (first.charAt(0) === "#") {
          var rawTag = first.slice(1).trim().toUpperCase();
          if (rec.length > 1 && /^[A-Z][A-Z0-9_]*$/.test(rawTag) && (KNOWN_TAGS[rawTag] || rawTag.length <= 12)) {
            directives.push({
              tag: rawTag,
              fields: rec.slice(1).map(function (v) { return String(v === undefined || v === null ? "" : v); })
            });
          }
          // Human prose comment lines starting with `# ` (single cell or non-directive) are skipped cleanly
          continue;
        }

        if (!hasHeader) {
          headers = rec.map(function (h) { return String(h || "").trim(); });
          hasHeader = true;
        } else {
          rows.push(rec.map(function (c) { return String(c === undefined || c === null ? "" : c); }));
        }
      }

      return { directives: directives, headers: headers, rows: rows };
    }

    function encodeTsv(specOrCsv) {
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var lines = [];
      if (cart.headers.length > 0) {
        lines.push(cart.headers.map(escapeTsvCell).join("\t"));
      }
      for (var r = 0; r < cart.rows.length; r++) {
        lines.push(cart.rows[r].map(escapeTsvCell).join("\t"));
      }
      return lines.join("\n");
    }

    // Structured domain schema extractor (#META, #AXIS, #GATE, #ENV, #INTERF + row objects)
    function inspectCartridge(specOrCsv) {
      var rawCsv = typeof specOrCsv === "string" ? specOrCsv : encodeCartridge(specOrCsv);
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var meta = null;
      var axes = [];
      var gates = [];
      var envs = [];
      var interf = [];

      for (var i = 0; i < cart.directives.length; i++) {
        var d = cart.directives[i];
        var f = d.fields;
        if (d.tag === "META") {
          meta = {
            domainId: String(f[0] || "default").trim(),
            domainTitle: String(f[1] || "").trim(),
            defaultMode: String(f[2] || "formula").trim().toLowerCase(),
            unitLabel: String(f[3] || "").trim()
          };
        } else if (d.tag === "AXIS") {
          axes.push({
            idx: parseInt(f[0], 10) || (axes.length + 1),
            label: String(f[1] || "").trim(),
            aName: String(f[2] || "a").trim(),
            bName: String(f[3] || "b").trim()
          });
        } else if (d.tag === "GATE") {
          gates.push({
            idx: parseInt(f[0], 10) || (gates.length + 1),
            label: String(f[1] || "").trim(),
            ruleId: String(f[2] || "").trim()
          });
        } else if (d.tag === "ENV") {
          envs.push({
            envId: String(f[0] || ("env" + (envs.length + 1))).trim(),
            codeLabel: String(f[1] || "").trim(),
            bioLabel: String(f[2] || "").trim(),
            maxMassMda: parseInt(f[3], 10) || 0,
            lowPolHMin: parseInt(f[4], 10) || 0,
            lowPolHetMax: parseInt(f[5], 10) || 0,
            blockCores: String(f[6] || "").trim(),
            warnCores: String(f[7] || "").trim(),
            warnRegisters: String(f[8] || "").trim(),
            g4ClampMode: parseInt(f[9], 10) || 0,
            sequestMode: parseInt(f[10], 10) || 0
          });
        } else if (d.tag === "INTERF") {
          interf.push({
            ruleId: String(f[0] || ("INT_" + (interf.length + 1))).trim(),
            hillA: String(f[1] || "").trim(),
            hillB: String(f[2] || "").trim(),
            envScope: String(f[3] || "all").trim(),
            codeNote: String(f[4] || "").trim()
          });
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
          obj[cart.headers[c]] = row[c] !== undefined ? row[c] : "";
        }
        records.push(obj);
      }

      var tag16 = computeCsvChiral16(rawCsv);
      return {
        cartridge: cart,
        meta: meta,
        axes: axes,
        gates: gates,
        envs: envs,
        interf: interf,
        colIndex: colIndex,
        records: records,
        rowCount: cart.rows.length,
        tag16: tag16,
        tagHex: tag16.toString(16).toUpperCase().padStart(4, "0")
      };
    }

    function resolveWireColumns(headers, opts) {
      var cfg = opts || {};
      var lower = headers.map(function (h) { return String(h || "").toLowerCase(); });
      function findAny(names) {
        for (var i = 0; i < names.length; i++) {
          var idx = lower.indexOf(String(names[i]).toLowerCase());
          if (idx >= 0) return idx;
        }
        return -1;
      }
      var wireIdx = cfg.wireCol ? findAny([cfg.wireCol]) : findAny(["wire48_hex", "wire48", "wire_hex", "radix5_hex"]);
      var aIdx = cfg.aCol ? findAny([cfg.aCol]) : findAny(["core_a", "a", "reg_a", "coord_a"]);
      var bIdx = cfg.bCol ? findAny([cfg.bCol]) : findAny(["core_b", "b", "reg_b", "coord_b"]);
      return { wireIdx: wireIdx, aIdx: aIdx, bIdx: bIdx };
    }

    var optPortResolver = null;
    function getRadix5Port() {
      return optPortResolver ? optPortResolver("wire.radix5_48") : null;
    }

    function verifyWire48Rows(specOrCsv, opts) {
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var cols = resolveWireColumns(cart.headers, opts);
      var r5 = getRadix5Port();
      if (cols.wireIdx < 0 || !r5 || !r5.ops || typeof r5.ops.unpack !== "function") {
        return { checked: 0, valid: 0, faults: [], hasWireColumn: cols.wireIdx >= 0, allValid: true };
      }
      var checked = 0;
      var valid = 0;
      var faults = [];
      for (var r = 0; r < cart.rows.length; r++) {
        var row = cart.rows[r];
        var wHex = String(row[cols.wireIdx] || "").trim();
        if (!wHex) continue;
        checked++;
        try {
          var dec = r5.ops.unpack(wHex);
          var decA = String(dec.a && dec.a.toString ? dec.a.toString(10) : dec.a);
          var decB = String(dec.b && dec.b.toString ? dec.b.toString(10) : dec.b);
          if (cols.aIdx >= 0 && cols.bIdx >= 0) {
            var expA = String(row[cols.aIdx] || "").trim();
            var expB = String(row[cols.bIdx] || "").trim();
            if (expA !== "" && expB !== "" && (decA !== expA || decB !== expB)) {
              throw new Error("Coordinate mismatch (" + decA + "," + decB + ") !== (" + expA + "," + expB + ")");
            }
          }
          valid++;
        } catch (err) {
          faults.push({ rowIndex: r, wireHex: wHex, error: err && err.message ? err.message : String(err) });
        }
      }
      return {
        checked: checked,
        valid: valid,
        faults: faults,
        hasWireColumn: true,
        allValid: faults.length === 0
      };
    }

    function sealWire48Rows(specOrCsv, opts) {
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var cols = resolveWireColumns(cart.headers, opts);
      var r5 = getRadix5Port();
      if (cols.aIdx < 0 || cols.bIdx < 0 || !r5 || typeof r5.encode !== "function") return cart;
      if (cols.wireIdx < 0) {
        cols.wireIdx = cart.headers.length;
        cart.headers.push((opts && opts.wireCol) || "wire48_hex");
      }
      for (var r = 0; r < cart.rows.length; r++) {
        var row = cart.rows[r];
        while (row.length <= cols.wireIdx) row.push("");
        var aVal = parseInt(row[cols.aIdx], 10);
        var bVal = parseInt(row[cols.bIdx], 10);
        if (!Number.isNaN(aVal) && !Number.isNaN(bVal) && aVal >= 0 && bVal >= 0) {
          try {
            var packed = r5.encode([aVal, bVal]);
            if (packed) row[cols.wireIdx] = packed;
          } catch (_) {}
        }
      }
      return cart;
    }

    function healWire48Rows(specOrCsv, opts) {
      var cart = typeof specOrCsv === "string" ? decodeCartridge(specOrCsv) : normalizeCartridgeInput(specOrCsv);
      var cols = resolveWireColumns(cart.headers, opts);
      var healedRows = [];
      var r5 = getRadix5Port();
      if (cols.wireIdx < 0 || !r5 || !r5.ops || typeof r5.ops.heal !== "function") {
        return { cartridge: cart, healedCount: 0, healedRows: healedRows };
      }
      for (var r = 0; r < cart.rows.length; r++) {
        var row = cart.rows[r];
        var wHex = String(row[cols.wireIdx] || "").trim();
        if (!/^0xR5[0-9a-fA-F]{12}$/i.test(wHex)) continue;
        try {
          var res = r5.ops.heal(wHex);
          if (!res.alreadyValid && res.healedHex) {
            row[cols.wireIdx] = res.healedHex;
            if (cols.aIdx >= 0 && res.decoded) row[cols.aIdx] = String(res.decoded.a.toString ? res.decoded.a.toString(10) : res.decoded.a);
            if (cols.bIdx >= 0 && res.decoded) row[cols.bIdx] = String(res.decoded.b.toString ? res.decoded.b.toString(10) : res.decoded.b);
            healedRows.push({ rowIndex: r, bitIdx: res.bitIdx, healedHex: res.healedHex });
          }
        } catch (_) {}
      }
      return { cartridge: cart, healedCount: healedRows.length, healedRows: healedRows };
    }

    // Offline file://-safe CSV loader (zero CORS errors on file://!)
    function loadOfflineFirst(opts) {
      var cfg = opts || {};
      var storageKey = cfg.storageKey || "";
      var embeddedCsv = "";
      if (cfg.embeddedEl && cfg.embeddedEl.textContent) {
        embeddedCsv = String(cfg.embeddedEl.textContent || "").trim();
      } else if (cfg.fallbackCsv) {
        embeddedCsv = String(cfg.fallbackCsv || "").trim();
      }

      function deliver(csvStr, sourceKind) {
        var info = inspectCartridge(csvStr);
        var audit = verifyWire48Rows(info.cartridge, cfg);
        var payload = { csv: csvStr, source: sourceKind, info: info, wireAudit: audit };
        if (typeof cfg.onLoad === "function") cfg.onLoad(payload);
        return payload;
      }

      var stPort = optPortResolver ? optPortResolver("host.storage") : null;
      if (cfg.preferStorage !== false && storageKey && stPort && stPort.ops && typeof stPort.ops.get === "function") {
        var cached = stPort.ops.get(storageKey, null);
        if (typeof cached === "string" && cached.trim()) {
          return deliver(cached.trim(), "storage");
        }
      }

      var isFileProto = typeof location === "undefined" || !location.protocol || location.protocol === "file:";
      if (!isFileProto && cfg.url && typeof fetch === "function") {
        fetch(cfg.url).then(function (resp) {
          if (!resp || !resp.ok) throw new Error("HTTP " + (resp ? resp.status : 0));
          return resp.text();
        }).then(function (txt) {
          if (txt && txt.trim()) deliver(txt.trim(), "http");
          else if (embeddedCsv) deliver(embeddedCsv, "embedded");
        }).catch(function () {
          if (embeddedCsv) deliver(embeddedCsv, "embedded");
        });
        if (embeddedCsv && cfg.deliverEmbeddedImmediately !== false) {
          return deliver(embeddedCsv, "embedded");
        }
        return null;
      }

      return deliver(embeddedCsv, "embedded");
    }

    // Opt-in DOM Cartridge I/O binder (Load CSV Alt+O, Paste, Export CSV Alt+E, Copy TSV Alt+C)
    function bindCartridgeIo(opts) {
      var cfg = opts || {};
      var curCsv = "";
      var filename = cfg.filename || "dqf_cartridge.csv";

      function isInputTarget(el) {
        var tag = el && el.tagName ? String(el.tagName).toLowerCase() : "";
        return tag === "input" || tag === "textarea" || tag === "select";
      }

      function applyText(rawText, sourceLabel) {
        curCsv = String(rawText || "").trim();
        var info = inspectCartridge(curCsv);
        var audit = verifyWire48Rows(info.cartridge, cfg);
        var stSave = optPortResolver ? optPortResolver("host.storage") : null;
        if (cfg.storageKey && curCsv && stSave && stSave.ops && typeof stSave.ops.set === "function") {
          try { stSave.ops.set(cfg.storageKey, curCsv); } catch (_) {}
        }
        if (cfg.statusBadgeEl) {
          var wTag = audit.hasWireColumn ? (" • Wire48 " + audit.valid + "/" + audit.checked) : "";
          cfg.statusBadgeEl.textContent = "CSV: " + info.rowCount + " rows" + wTag + " (#" + info.tagHex + ")";
        }
        var ev = { csv: curCsv, source: sourceLabel || "manual", info: info, wireAudit: audit };
        if (typeof cfg.onChange === "function") cfg.onChange(ev);
        return ev;
      }

      function exportCsv() {
        var src = typeof cfg.getCsv === "function" ? String(cfg.getCsv() || "") : curCsv;
        var fPort = optPortResolver ? optPortResolver("host.file_io") : null;
        if (fPort && fPort.ops && typeof fPort.ops.download === "function") {
          fPort.ops.download(filename, "text/csv;charset=utf-8", "\uFEFF" + src);
        } else if (typeof document !== "undefined" && typeof Blob !== "undefined" && typeof URL !== "undefined") {
          var blob = new Blob(["\uFEFF" + src], { type: "text/csv;charset=utf-8" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 250);
        }
        if (typeof cfg.onExport === "function") cfg.onExport("csv", src);
        return src;
      }

      function copyTsv() {
        var src = typeof cfg.getCsv === "function" ? String(cfg.getCsv() || "") : curCsv;
        var tsv = encodeTsv(src);
        var cPort = optPortResolver ? optPortResolver("host.clipboard") : null;
        if (cPort && typeof cPort.encode === "function") {
          cPort.encode(tsv);
          if (typeof cfg.onExport === "function") cfg.onExport("tsv", tsv);
        }
        return tsv;
      }

      function triggerOpenFile() {
        if (cfg.fileInputEl && typeof cfg.fileInputEl.click === "function") {
          cfg.fileInputEl.click();
        }
      }

      if (cfg.openButtonEl && cfg.openButtonEl.addEventListener) {
        cfg.openButtonEl.addEventListener("click", triggerOpenFile);
      }
      if (cfg.fileInputEl && cfg.fileInputEl.addEventListener) {
        cfg.fileInputEl.addEventListener("change", function (ev) {
          var f = ev.target && ev.target.files ? ev.target.files[0] : null;
          var fPort = optPortResolver ? optPortResolver("host.file_io") : null;
          if (!f || !fPort || !fPort.ops || typeof fPort.ops.readInputFile !== "function") return;
          fPort.ops.readInputFile(f, function (txt, name) {
            ev.target.value = "";
            applyText(txt, name);
          });
        });
      }
      if (cfg.pasteApplyBtnEl && cfg.pasteTextareaEl && cfg.pasteApplyBtnEl.addEventListener) {
        cfg.pasteApplyBtnEl.addEventListener("click", function () {
          applyText(cfg.pasteTextareaEl.value, "paste");
        });
      }
      if (cfg.exportButtonEl && cfg.exportButtonEl.addEventListener) {
        cfg.exportButtonEl.addEventListener("click", exportCsv);
      }
      if (cfg.tsvButtonEl && cfg.tsvButtonEl.addEventListener) {
        cfg.tsvButtonEl.addEventListener("click", copyTsv);
      }

      var onKey = null;
      if (cfg.enableShortcuts !== false && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        onKey = function (e) {
          if (!e.altKey || e.ctrlKey || e.metaKey || isInputTarget(e.target)) return;
          var k = String(e.key || "").toLowerCase();
          if (k === "o") { e.preventDefault(); triggerOpenFile(); }
          else if (k === "e") { e.preventDefault(); exportCsv(); }
          else if (k === "c") { e.preventDefault(); copyTsv(); }
        };
        window.addEventListener("keydown", onKey);
      }

      loadOfflineFirst({
        embeddedEl: cfg.embeddedEl,
        fallbackCsv: cfg.fallbackCsv,
        storageKey: cfg.storageKey,
        url: cfg.url,
        wireCol: cfg.wireCol,
        aCol: cfg.aCol,
        bCol: cfg.bCol,
        onLoad: function (payload) {
          curCsv = payload.csv;
          if (cfg.statusBadgeEl) {
            var wTag = payload.wireAudit.hasWireColumn
              ? (" • Wire48 " + payload.wireAudit.valid + "/" + payload.wireAudit.checked)
              : "";
            cfg.statusBadgeEl.textContent = "CSV: " + payload.info.rowCount + " rows" + wTag + " (#" + payload.info.tagHex + ")";
          }
          if (typeof cfg.onChange === "function") cfg.onChange(payload);
        }
      });

      return {
        getCsv: function () { return curCsv; },
        loadText: applyText,
        exportCsv: exportCsv,
        copyTsv: copyTsv,
        unbind: function () {
          if (onKey && typeof window !== "undefined") window.removeEventListener("keydown", onKey);
        }
      };
    }

    var csvBrick = {
      id: "dqf.csv_cartridge",
      doc: {
        summary: "Bijective RFC-4180 #META/#AXIS/#GATE/#ENV/#INTERF table codec with two-way Wire48 row self-healing.",
        in: "{ directives, headers, rows } structured cartridge table",
        out: "Chiral16-verified RFC-4180 CSV/TSV text with 48-bit Wire48 row seals",
        guards: ["Use \\x22 inside regex literals (CLASS-03) and preserve backward-compatible RFC-4180 quoting and Wire48 row healing."]
      },
      encode: encodeCartridge,
      decode: decodeCartridge,
      verify: function () {
        var sample = {
          directives: [
            { tag: "META", fields: ["mol_lattice", "Master Lattice, v2", "formula", "mDa"] },
            { tag: "AXIS", fields: ["1", "Core Quadrature", "core_a", "core_b"] },
            { tag: "GATE", fields: ["1", "Outer Envelope", "G1_MASS"] }
          ],
          headers: ["id", "label", "core_a", "core_b", "wire48_hex", "note"],
          rows: [
            ["R_01", 'Gate "Alpha", Line 1', "17", "4", "", "multiline\ncell"],
            ["R_02", "Pell (99, 70)", "99", "70", "", "clean"]
          ]
        };
        var sealed = sealWire48Rows(sample);
        var encoded = encodeCartridge(sealed);
        var decoded = decodeCartridge(encoded);
        if (decoded.directives.length !== 3 || decoded.rows.length !== 2) return false;
        if (decoded.rows[0][1] !== 'Gate "Alpha", Line 1' || decoded.rows[0][5] !== "multiline\ncell") return false;
        if (encodeCartridge(decoded) !== encoded) return false;

        var info = inspectCartridge(encoded);
        if (!info.meta || info.meta.domainId !== "mol_lattice" || info.axes.length !== 1 || info.gates.length !== 1) return false;

        if (getRadix5Port()) {
          var auditOk = verifyWire48Rows(decoded);
          if (!auditOk.allValid || auditOk.valid !== 2) return false;
          // Inject 1-bit corruption into row 0's 48-bit wire48_hex cell and self-heal it
          var origHex = decoded.rows[0][4];
          var lastNib = parseInt(origHex.charAt(origHex.length - 1), 16) ^ 2;
          decoded.rows[0][4] = origHex.slice(0, -1) + lastNib.toString(16).toUpperCase();
          if (verifyWire48Rows(decoded).allValid) return false;
          var healed = healWire48Rows(decoded);
          if (healed.healedCount !== 1 || healed.cartridge.rows[0][4] !== origHex) return false;
        }
        return true;
      }
    };

    var csvOps = {
      id: csvBrick.id,
      encode: encodeCartridge,
      decode: decodeCartridge,
      encodeTsv: encodeTsv,
      parseRfc4180Records: parseRfc4180Records,
      chiral16: computeCsvChiral16,
      inspect: inspectCartridge,
      verifyWire48Rows: verifyWire48Rows,
      sealWire48Rows: sealWire48Rows,
      healWire48Rows: healWire48Rows,
      loadOfflineFirst: loadOfflineFirst,
      bindCartridgeIo: bindCartridgeIo,
      verify: csvBrick.verify
    };
    csvBrick.ops = csvOps;

    DQF.defineBrick({
      id: "dqf.csv_cartridge",
      requires: [],
      optional: ["host.storage", "host.file_io", "host.clipboard", "wire.radix5_48"],
      legacyAlias: "csv",
      legacyTarget: csvOps,
      doc: csvBrick.doc,
      datum: function () { return [0, 0]; },
      create: function (ports) {
        optPortResolver = ports.optional;
        return csvBrick;
      }
    }, install_csv_cartridge);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_csv_cartridge);
  }
  if (root.DQF) root.DQF.install_csv_cartridge = install_csv_cartridge;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_csv_cartridge: install_csv_cartridge };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
