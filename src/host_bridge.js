/* ============================================================================
 * @dqf/host-bridge (src/host_bridge.js) — Edge SISO Host Capabilities Brick
 * Isolates browser, Node, Worker, and future native (Capacitor / Tauri) I/O
 * behind four formal Interface (|) SISO bricks on siso_bus.js:
 *   1. host.storage   (codec)   — Chiral16-sealed KV persistence + file:// & Node Map fallback
 *   2. host.clipboard (codec)   — Chiral16-sealed clipboard register + navigator.clipboard sink
 *   3. host.file_io   (codec)   — Chiral16-sealed Blob/file envelope + offline download/open
 *   4. host.pcm_int24 (stepper) — Signed int24 [-8388607..+8388607] 48 kHz RIFF/WAVE block sink
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfHostBridgeModule(root) {
  "use strict";

  function install_host_bridge(DQF) {
    var INT24_MAX = 8388607;
    var DEFAULT_SR = 48000;
    var memKv = Object.create(null);
    var lastClipText = "";
    var sharedAudioCtx = null;

    function utf8Bytes(str) {
      var s = String(str || "");
      if (typeof TextEncoder !== "undefined") {
        return new TextEncoder().encode(s);
      }
      var arr = [];
      for (var i = 0; i < s.length; i++) {
        var c = s.charCodeAt(i);
        if (c < 128) arr.push(c);
        else if (c < 2048) {
          arr.push(192 | (c >>> 6), 128 | (c & 63));
        } else {
          arr.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63));
        }
      }
      return new Uint8Array(arr);
    }

    // Dual CRC16-CCITT (^ 0x8081) XOR Fermat-(257, 65537) Chiral16 Seal
    function computeHostChiral16(str) {
      var bytes = utf8Bytes(str);
      var crc = 32897; // 0x8081
      var r65537 = 0;
      var r257 = 0;
      for (var i = 0; i < bytes.length; i++) {
        var bv = bytes[i] & 255;
        crc ^= (bv << 8);
        for (var b = 0; b < 8; b++) {
          crc = (crc & 32768) !== 0 ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
        }
        r65537 = (r65537 * 131 + bv) % 65537;
        r257 = (r257 * 131 + bv) % 257;
      }
      var fk = ((r65537 & 65535) ^ ((r257 & 255) << 8)) & 65535;
      return ((crc ^ fk) & 65535) >>> 0;
    }

    function getBrowserLocalStorage() {
      try {
        if (typeof window !== "undefined" && window.localStorage) {
          return window.localStorage;
        }
      } catch (_) {}
      return null;
    }

    function rawStorageWrite(key, rawStr) {
      var k = String(key || "");
      memKv[k] = rawStr;
      var ls = getBrowserLocalStorage();
      if (ls) {
        try { ls.setItem(k, rawStr); } catch (_) {}
      }
    }

    function rawStorageRead(key) {
      var k = String(key || "");
      var ls = getBrowserLocalStorage();
      if (ls) {
        try {
          var v = ls.getItem(k);
          if (v !== null && v !== undefined) return v;
        } catch (_) {}
      }
      return memKv[k] !== undefined ? memKv[k] : null;
    }

    function rawStorageRemove(key) {
      var k = String(key || "");
      delete memKv[k];
      var ls = getBrowserLocalStorage();
      if (ls) {
        try { ls.removeItem(k); } catch (_) {}
      }
    }

    // ---- 1. host.storage (Chiral16-Sealed KV Persistence Codec) ----
    var storageBrick = DQF.defineBrick({
      id: "host.storage",
      requires: [],
      optional: ["wire.lz62_bundle", "wire.lz62"],
      doc: {
        summary: "Chiral16-sealed key-value persistence edge (localStorage with file:// & Node Map fallback).",
        in: "{ key, value } JSON-serializable record",
        out: "Chiral16 envelope '#XXXX|<payload>' (decode(key) -> { ok, found, value })",
        guards: [
          "Route all localStorage persistence through host.storage (never raw localStorage in feature bricks); fall back cleanly on file:// or headless Node."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        function encodeKv(spec) {
          if (!spec || typeof spec.key !== "string" || !spec.key) {
            throw new Error("host.storage.encode requires non-empty string 'key'.");
          }
          var val = spec.value === undefined ? null : spec.value;
          var jsonVal = JSON.stringify(val);
          var tag16 = computeHostChiral16(jsonVal);
          var bundlePort = ports.optional("wire.lz62_bundle");
          var packedPayload = (bundlePort && typeof bundlePort.encode === "function")
            ? bundlePort.encode(val)
            : null;
          var envelopeObj = {
            v: 1,
            key: spec.key,
            tag16: tag16,
            lz62: packedPayload !== null,
            payload: packedPayload !== null ? packedPayload : val
          };
          var rawEnvelope = JSON.stringify(envelopeObj);
          rawStorageWrite(spec.key, rawEnvelope);
          return { key: spec.key, tag16: tag16, raw: rawEnvelope };
        }

        function decodeKv(keyOrPacket) {
          var key = "";
          var raw = null;
          if (typeof keyOrPacket === "string") {
            key = keyOrPacket;
            raw = rawStorageRead(key);
          } else if (keyOrPacket && typeof keyOrPacket === "object") {
            key = String(keyOrPacket.key || "");
            raw = typeof keyOrPacket.raw === "string" ? keyOrPacket.raw : rawStorageRead(key);
          }
          if (raw === null || raw === undefined) {
            return { key: key, value: null, tag16: 0, found: false };
          }
          var env = null;
          try {
            env = JSON.parse(raw);
          } catch (_) {
            return { key: key, value: raw, tag16: computeHostChiral16(JSON.stringify(raw)), legacy: true };
          }
          if (!env || typeof env !== "object" || env.v !== 1 || env.tag16 === undefined) {
            return { key: key, value: env, tag16: computeHostChiral16(JSON.stringify(env)), legacy: true };
          }
          var bundlePort = ports.optional("wire.lz62_bundle");
          var recovered = (env.lz62 && bundlePort && typeof bundlePort.decode === "function")
            ? bundlePort.decode(env.payload)
            : env.payload;
          var expTag = computeHostChiral16(JSON.stringify(recovered));
          if ((env.tag16 >>> 0) !== expTag) {
            throw new Error("host.storage: Chiral16 integrity mismatch on key '" + key + "'.");
          }
          return { key: env.key || key, value: recovered };
        }

        var memUrlHash = "";
        var lastHashWriteMs = 0;

        function writeUrlHash(rigVal, optParamName, optDryRun) {
          var pName = String(optParamName || "dqf").replace(/[^A-Za-z0-9_-]/g, "") || "dqf";
          var jsonStr = JSON.stringify(rigVal === undefined ? null : rigVal);
          var tag16 = computeHostChiral16(jsonStr);
          var tagHex = tag16.toString(16).toUpperCase();
          while (tagHex.length < 4) tagHex = "0" + tagHex;
          var lzPort = ports.optional("wire.lz62");
          var isLz = Boolean(lzPort && typeof lzPort.encode === "function");
          var bodyStr = isLz ? ("L:" + lzPort.encode(jsonStr)) : ("J:" + jsonStr);
          var token = tagHex + "|" + bodyStr;
          var nextHash = "#" + pName + "=" + encodeURIComponent(token);
          if (!optDryRun) {
            memUrlHash = nextHash;
            var nowMs = Date.now();
            if (typeof window !== "undefined" && window.history && typeof window.history.replaceState === "function") {
              if (nowMs - lastHashWriteMs >= 80 || lastHashWriteMs === 0) {
                lastHashWriteMs = nowMs;
                try { window.history.replaceState(null, "", nextHash); } catch (_) {}
              }
            }
          }
          return { hash: nextHash, tag16: tag16, lz62: isLz };
        }

        function readUrlHash(optParamName, optRawHash) {
          var pName = String(optParamName || "dqf").replace(/[^A-Za-z0-9_-]/g, "") || "dqf";
          var rawH = typeof optRawHash === "string"
            ? optRawHash
            : ((typeof window !== "undefined" && window.location && typeof window.location.hash === "string" && window.location.hash.length > 1)
                ? window.location.hash
                : memUrlHash);
          if (!rawH || rawH.length < 3) return { found: false, value: null, tag16: 0 };
          var body = rawH.charAt(0) === "#" ? rawH.slice(1) : rawH;
          var parts = body.split("&");
          var prefix = pName + "=";
          var encodedTok = "";
          for (var i = 0; i < parts.length; i++) {
            if (parts[i].indexOf(prefix) === 0) {
              encodedTok = parts[i].slice(prefix.length);
              break;
            }
          }
          if (!encodedTok) return { found: false, value: null, tag16: 0 };
          var tok = decodeURIComponent(encodedTok);
          var barIdx = tok.indexOf("|");
          if (barIdx !== 4) throw new Error("host.storage.readUrlHash: malformed Chiral16 hash envelope.");
          var gotTag = parseInt(tok.slice(0, 4), 16) >>> 0;
          var paySpec = tok.slice(5);
          var jsonOut = "";
          if (paySpec.indexOf("L:") === 0) {
            var lzPortR = ports.optional("wire.lz62");
            if (!lzPortR || typeof lzPortR.decode !== "function") {
              throw new Error("host.storage.readUrlHash: wire.lz62 required to unpack L: hash.");
            }
            jsonOut = lzPortR.decode(paySpec.slice(2));
          } else if (paySpec.indexOf("J:") === 0) {
            jsonOut = paySpec.slice(2);
          } else {
            throw new Error("host.storage.readUrlHash: unknown hash payload mode.");
          }
          if (computeHostChiral16(jsonOut) !== gotTag) {
            throw new Error("host.storage.readUrlHash: Chiral16 integrity mismatch on URL hash.");
          }
          return { found: true, value: JSON.parse(jsonOut), tag16: gotTag };
        }

        function mountSkinDomAdapter(specIn) {
          var cfg = specIn || {};
          var ctrl = cfg.ctrl || null;
          function curSkin() {
            if (ctrl && typeof ctrl.getSkin === "function") return ctrl.getSkin();
            return typeof cfg.getSkin === "function" ? cfg.getSkin() : "rosetta";
          }
          function applyToDom(rootEl) {
            var activeSkin = curSkin();
            if (typeof document === "undefined" || !document) return activeSkin;
            var scope = rootEl || document;
            if (document.body && typeof document.body.setAttribute === "function") {
              document.body.setAttribute("data-dqf-skin", activeSkin);
            }
            if (typeof scope.querySelectorAll === "function") {
              var termNodes = scope.querySelectorAll("[data-dqf-term]");
              for (var i = 0; i < termNodes.length; i++) {
                var tk = termNodes[i].getAttribute("data-dqf-term");
                if (tk && typeof cfg.resolveTerm === "function") {
                  var tv = cfg.resolveTerm(tk, activeSkin);
                  if (tv !== null && tv !== undefined) termNodes[i].textContent = tv;
                }
              }
              var opNodes = scope.querySelectorAll("[data-dqf-op]");
              for (var j = 0; j < opNodes.length; j++) {
                var opAttr = Math.trunc(Number(opNodes[j].getAttribute("data-dqf-op") || "0") || 0);
                var subAttr = opNodes[j].getAttribute("data-dqf-sub");
                if (opAttr >= 1 && opAttr <= 15 && typeof cfg.resolveOp === "function") {
                  opNodes[j].textContent = cfg.resolveOp(opAttr, subAttr, activeSkin);
                }
              }
            }
            if (cfg.selectEl && cfg.selectEl.value !== activeSkin) {
              cfg.selectEl.value = activeSkin;
            }
            if (cfg.badgeEl && typeof cfg.getShort === "function") {
              cfg.badgeEl.textContent = "Skin: " + cfg.getShort(activeSkin);
            }
            return activeSkin;
          }
          if (cfg.selectEl && typeof cfg.selectEl.addEventListener === "function") {
            if (cfg.populateSelect !== false && typeof document !== "undefined" && document && Array.isArray(cfg.options)) {
              while (cfg.selectEl.firstChild) cfg.selectEl.removeChild(cfg.selectEl.firstChild);
              for (var si = 0; si < cfg.options.length; si++) {
                var oRec = cfg.options[si];
                var opt = document.createElement("option");
                opt.value = oRec.id;
                opt.textContent = oRec.label;
                cfg.selectEl.appendChild(opt);
              }
              cfg.selectEl.value = curSkin();
            }
            cfg.selectEl.addEventListener("change", function () {
              if (ctrl && typeof ctrl.setSkin === "function") ctrl.setSkin(cfg.selectEl.value, false);
              else if (typeof cfg.onSelect === "function") cfg.onSelect(cfg.selectEl.value);
            });
          }
          if (cfg.badgeEl && typeof cfg.badgeEl.addEventListener === "function") {
            cfg.badgeEl.addEventListener("click", function () {
              if (ctrl && typeof ctrl.cycle === "function") ctrl.cycle();
              else if (typeof cfg.onCycle === "function") cfg.onCycle();
            });
          }
          var keyHandler = null;
          if (cfg.shortcutKey !== false && typeof window !== "undefined" && window && typeof window.addEventListener === "function") {
            var targetKey = String(cfg.shortcutKey || "s").toLowerCase();
            keyHandler = function (e) {
              if (!e.altKey || e.ctrlKey || e.metaKey) return;
              if (String(e.key || "").toLowerCase() === targetKey) {
                e.preventDefault();
                if (ctrl && typeof ctrl.cycle === "function") ctrl.cycle();
                else if (typeof cfg.onCycle === "function") cfg.onCycle();
              }
            };
            window.addEventListener("keydown", keyHandler);
          }
          return {
            applyToDom: applyToDom,
            unbind: function () {
              if (keyHandler && typeof window !== "undefined" && window && typeof window.removeEventListener === "function") {
                window.removeEventListener("keydown", keyHandler);
              }
            }
          };
        }

        return {
          encode: encodeKv,
          decode: decodeKv,
          ops: {
            computeTag16: computeHostChiral16,
            set: function (key, value) { return encodeKv({ key: key, value: value }); },
            get: function (key, fallbackVal) {
              try {
                var res = decodeKv(key);
                if (res && res.found === false) return fallbackVal !== undefined ? fallbackVal : null;
                return res.value;
              } catch (_) {
                return fallbackVal !== undefined ? fallbackVal : null;
              }
            },
            remove: rawStorageRemove,
            writeUrlHash: writeUrlHash,
            readUrlHash: readUrlHash,
            drawEntropyU32: drawHardwareEntropyU32,
            mountSkinDomAdapter: mountSkinDomAdapter
          },
          verify: function () {
            var k = "__dqf_host_storage_selfcheck__";
            var sample = { skin: "ece", taps: [5858, 2426, 1005, 711], pair: [24, 17] };
            var pkt = encodeKv({ key: k, value: sample });
            var dec = decodeKv(pkt);
            var tamperCaught = false;
            try {
              var badObj = JSON.parse(pkt.raw);
              badObj.tag16 = (badObj.tag16 ^ 1) >>> 0;
              decodeKv({ key: k, raw: JSON.stringify(badObj) });
            } catch (_) {
              tamperCaught = true;
            }
            rawStorageRemove(k);
            var miss = decodeKv(k);
            var hPkt = writeUrlHash({ skin: "music", slots: ["AX1528028C0", "PG170489A4B"] }, "dqf", true);
            var hDec = readUrlHash("dqf", hPkt.hash);
            var hashTamperCaught = false;
            try {
              var flipCh = hPkt.hash.indexOf("#dqf=0") === 0 ? "#dqf=1" + hPkt.hash.slice(6) : "#dqf=0" + hPkt.hash.slice(6);
              readUrlHash("dqf", flipCh);
            } catch (_) {
              hashTamperCaught = true;
            }
            memUrlHash = "";
            return Boolean(
              tamperCaught &&
              hashTamperCaught &&
              hDec.found === true &&
              hDec.value &&
              hDec.value.skin === "music" &&
              miss.found === false &&
              dec.key === k &&
              JSON.stringify(dec.value) === JSON.stringify(sample)
            );
          }
        };
      }
    }, install_host_bridge);

    // ---- 2. host.clipboard (Chiral16-Sealed Clipboard Codec) ----
    var clipboardBrick = DQF.defineBrick({
      id: "host.clipboard",
      requires: [],
      doc: {
        summary: "Platform clipboard edge adapter with headless dryRun support.",
        in: "string text (or { text, dryRun })",
        out: "{ ok, length, tag16 } receipt (decode() -> last copied string)",
        guards: [
          "Verify Chiral16 tag16 on decode and pass { dryRun: true } inside headless verify() tests."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        function encodeClip(textIn, opts) {
          var txt = String(textIn === undefined || textIn === null ? "" : textIn);
          var dryRun = Boolean(opts && opts.dryRun);
          lastClipText = txt;
          if (!dryRun) {
            if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
              try {
                var pr = navigator.clipboard.writeText(txt);
                if (pr && typeof pr.catch === "function") pr.catch(function () {});
              } catch (_) {}
            } else if (typeof document !== "undefined" && document.body) {
              try {
                var ta = document.createElement("textarea");
                ta.value = txt;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
              } catch (_) {}
            }
          }
          return { text: txt, tag16: computeHostChiral16(txt), byteLen: utf8Bytes(txt).length };
        }

        function decodeClip(packet) {
          if (!packet || typeof packet.text !== "string") {
            throw new Error("host.clipboard.decode requires sealed clipboard packet.");
          }
          if ((packet.tag16 >>> 0) !== computeHostChiral16(packet.text)) {
            throw new Error("host.clipboard: Chiral16 mismatch.");
          }
          return packet.text;
        }

        return {
          encode: encodeClip,
          decode: decodeClip,
          ops: {
            copy: encodeClip,
            last: function () { return lastClipText; }
          },
          verify: function () {
            var prev = lastClipText;
            var p = encodeClip("[ @ (1,0) -> # @ (0,0) . ]", { dryRun: true });
            var back = decodeClip(p);
            lastClipText = prev;
            return back === "[ @ (1,0) -> # @ (0,0) . ]";
          }
        };
      }
    }, install_host_bridge);

    // ---- 3. host.file_io (Chiral16-Sealed Offline File Envelope & Browser Download/Open) ----
    var fileIoBrick = DQF.defineBrick({
      id: "host.file_io",
      requires: [],
      doc: {
        summary: "Offline Blob download & byte-envelope file edge adapter.",
        in: "{ filename, content, mimeType, dryRun }",
        out: "{ ok, filename, byteLength, tag16 } file receipt",
        guards: [
          "Encapsulate Blob/URL.createObjectURL strictly inside host.file_io with headless dryRun verification."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        function encodeFile(spec) {
          if (!spec || typeof spec.filename !== "string" || !spec.filename) {
            throw new Error("host.file_io.encode requires 'filename'.");
          }
          var mime = String(spec.mime || "text/plain;charset=utf-8");
          var content = String(spec.content === undefined ? "" : spec.content);
          return {
            filename: spec.filename,
            mime: mime,
            content: content,
            tag16: computeHostChiral16(spec.filename + "\n" + content),
            byteLen: utf8Bytes(content).length
          };
        }

        function decodeFile(pkt) {
          if (!pkt || typeof pkt.filename !== "string" || typeof pkt.content !== "string") {
            throw new Error("host.file_io.decode requires file envelope.");
          }
          var exp = computeHostChiral16(pkt.filename + "\n" + pkt.content);
          if ((pkt.tag16 >>> 0) !== exp) {
            throw new Error("host.file_io: Chiral16 file integrity mismatch.");
          }
          return { filename: pkt.filename, mime: pkt.mime, content: pkt.content };
        }

        function triggerDownload(filename, mime, contentOrBytes) {
          if (typeof document === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) {
            return false;
          }
          var blob = new Blob([contentOrBytes], { type: mime || "application/octet-stream" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 250);
          return true;
        }

        function readInputFile(fileObj, cb) {
          if (!fileObj || typeof FileReader === "undefined") return false;
          var rdr = new FileReader();
          rdr.onload = function () {
            if (typeof cb === "function") cb(String(rdr.result || ""), fileObj.name || "file");
          };
          rdr.readAsText(fileObj);
          return true;
        }

        function readInputBytes(fileObj, cb) {
          if (!fileObj || typeof FileReader === "undefined") return false;
          var rdr = new FileReader();
          rdr.onload = function () {
            var u8 = rdr.result ? new Uint8Array(rdr.result) : new Uint8Array(0);
            if (typeof cb === "function") cb(u8, fileObj.name || "file.mid");
          };
          rdr.readAsArrayBuffer(fileObj);
          return true;
        }

        function createWorkerUrl(jsSource) {
          if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) {
            return "";
          }
          var blob = new Blob([String(jsSource || "")], { type: "application/javascript" });
          return URL.createObjectURL(blob);
        }

        function revokeWorkerUrl(url) {
          if (!url || typeof URL === "undefined" || typeof URL.revokeObjectURL !== "function") return false;
          try { URL.revokeObjectURL(url); return true; } catch (_) { return false; }
        }

        function openMailto(specIn) {
          var sp = specIn || {};
          var toAddr = String(sp.to || "").replace(/[\r\n<>]/g, "").trim();
          var subj = String(sp.subject || "[DQF-IX1-FEEDBACK] Studio Ratings").replace(/[\r\n]+/g, " ").trim();
          var rawBody = String(sp.body === undefined ? "" : sp.body);
          // Keep mailto: URI safely within cross-platform desktop/mobile mail-client URL limits
          var maxChars = Math.max(240, Math.trunc(sp.maxBodyChars || 1750));
          var clipped = rawBody.length > maxChars
            ? (rawBody.slice(0, maxChars) + "\n...[full packet copied to clipboard]")
            : rawBody;
          var uri = "mailto:" + encodeURIComponent(toAddr) +
            "?subject=" + encodeURIComponent(subj) +
            "&body=" + encodeURIComponent(clipped);
          var dry = Boolean(sp.dryRun);
          if (!dry && typeof window !== "undefined" && window.location) {
            try {
              window.location.href = uri;
            } catch (_) {}
          }
          return {
            ok: true,
            uriLength: uri.length,
            truncated: rawBody.length > maxChars,
            tag16: computeHostChiral16(subj + "\n" + rawBody)
          };
        }

        function shareOrDownloadText(specIn) {
          var sp = specIn || {};
          var fname = String(sp.filename || "dqf_feedback.txt");
          var title = String(sp.title || fname);
          var text = String(sp.text === undefined ? "" : sp.text);
          var mime = String(sp.mime || "text/plain;charset=utf-8");
          var dry = Boolean(sp.dryRun);
          var tag = computeHostChiral16(fname + "\n" + text);
          if (dry) {
            return { ok: true, mode: "dry_run", filename: fname, byteLen: utf8Bytes(text).length, tag16: tag };
          }
          if (typeof navigator !== "undefined" && navigator && typeof navigator.share === "function") {
            try {
              var pr = navigator.share({ title: title, text: text });
              if (pr && typeof pr.catch === "function") {
                pr.catch(function () {
                  triggerDownload(fname, mime, text);
                });
              }
              return { ok: true, mode: "web_share", filename: fname, byteLen: utf8Bytes(text).length, tag16: tag };
            } catch (_) {}
          }
          var dlOk = triggerDownload(fname, mime, text);
          return { ok: dlOk, mode: "download", filename: fname, byteLen: utf8Bytes(text).length, tag16: tag };
        }

        function fetchOfflineText(urlIn, onTextCb, onFailCb, optCtx) {
          var isFileProto = typeof location === "undefined" || !location || !location.protocol || location.protocol === "file:";
          if (isFileProto || !urlIn || typeof fetch !== "function") {
            return false;
          }
          fetch(String(urlIn)).then(function (resp) {
            if (!resp || !resp.ok) throw new Error("HTTP " + (resp ? resp.status : 0));
            return resp.text();
          }).then(function (txt) {
            if (typeof onTextCb === "function") onTextCb(String(txt || ""), optCtx);
          }).catch(function () {
            if (typeof onFailCb === "function") onFailCb(optCtx);
          });
          return true;
        }

        function mountCsvIoDomAdapter(specIn) {
          var cfg = specIn || {};
          var ctrl = cfg.ctrl || null;
          function isInputTarget(el) {
            var tag = el && el.tagName ? String(el.tagName).toLowerCase() : "";
            return tag === "input" || tag === "textarea" || tag === "select";
          }
          function triggerOpenFile() {
            if (cfg.fileInputEl && typeof cfg.fileInputEl.click === "function") {
              cfg.fileInputEl.click();
            }
          }
          function runApply(txt, srcName) {
            if (ctrl && typeof ctrl.loadText === "function") ctrl.loadText(txt, srcName);
            else if (typeof cfg.onApplyText === "function") cfg.onApplyText(txt, srcName);
          }
          function runExport() {
            if (ctrl && typeof ctrl.exportCsv === "function") ctrl.exportCsv();
            else if (typeof cfg.onExportCsv === "function") cfg.onExportCsv();
          }
          function runCopyTsv() {
            if (ctrl && typeof ctrl.copyTsv === "function") ctrl.copyTsv();
            else if (typeof cfg.onCopyTsv === "function") cfg.onCopyTsv();
          }
          if (cfg.openButtonEl && cfg.openButtonEl.addEventListener) {
            cfg.openButtonEl.addEventListener("click", triggerOpenFile);
          }
          if (cfg.fileInputEl && cfg.fileInputEl.addEventListener) {
            cfg.fileInputEl.addEventListener("change", function (ev) {
              var f = ev.target && ev.target.files ? ev.target.files[0] : null;
              if (!f) return;
              readInputFile(f, function (txt, name) {
                ev.target.value = "";
                runApply(txt, name);
              });
            });
          }
          if (cfg.pasteApplyBtnEl && cfg.pasteTextareaEl && cfg.pasteApplyBtnEl.addEventListener) {
            cfg.pasteApplyBtnEl.addEventListener("click", function () {
              runApply(cfg.pasteTextareaEl.value, "paste");
            });
          }
          if (cfg.exportButtonEl && cfg.exportButtonEl.addEventListener) {
            cfg.exportButtonEl.addEventListener("click", function () {
              runExport();
            });
          }
          if (cfg.tsvButtonEl && cfg.tsvButtonEl.addEventListener) {
            cfg.tsvButtonEl.addEventListener("click", function () {
              runCopyTsv();
            });
          }
          var onKey = null;
          if (cfg.enableShortcuts !== false && typeof window !== "undefined" && window && typeof window.addEventListener === "function") {
            onKey = function (e) {
              if (!e.altKey || e.ctrlKey || e.metaKey || isInputTarget(e.target)) return;
              var k = String(e.key || "").toLowerCase();
              if (k === "o") { e.preventDefault(); triggerOpenFile(); }
              else if (k === "e") { e.preventDefault(); runExport(); }
              else if (k === "c") { e.preventDefault(); runCopyTsv(); }
            };
            window.addEventListener("keydown", onKey);
          }
          return {
            setBadgeText: function (txt) {
              if (cfg.statusBadgeEl) cfg.statusBadgeEl.textContent = String(txt || "");
            },
            unbind: function () {
              if (onKey && typeof window !== "undefined" && window && typeof window.removeEventListener === "function") {
                window.removeEventListener("keydown", onKey);
              }
            }
          };
        }

        return {
          encode: encodeFile,
          decode: decodeFile,
          ops: {
            download: triggerDownload,
            openMailto: openMailto,
            shareOrDownloadText: shareOrDownloadText,
            readInputFile: readInputFile,
            readInputBytes: readInputBytes,
            createWorkerUrl: createWorkerUrl,
            revokeWorkerUrl: revokeWorkerUrl,
            fetchOfflineText: fetchOfflineText,
            mountCsvIoDomAdapter: mountCsvIoDomAdapter
          },
          verify: function () {
            var env = encodeFile({ filename: "test.csv", mime: "text/csv", content: "A,B\n17,12" });
            var dec = decodeFile(env);
            var mRes = openMailto({ to: "bryadams706@gmail.com", subject: "[DQF-IX1-FEEDBACK] Test", body: "IX1FAAA0000", dryRun: true });
            var sRes = shareOrDownloadText({ filename: "ix1.txt", title: "IX1", text: "IX1FAAA0000", dryRun: true });
            return Boolean(dec.filename === "test.csv" && dec.content === "A,B\n17,12" && mRes.ok && mRes.uriLength > 24 && sRes.ok);
          }
        };
      }
    }, install_host_bridge);

    // ---- 4. host.pcm_int24 (Zero-Float 48 kHz Signed int24 PCM Block Stepper & 24-Bit RIFF/WAVE Sink) ----
    function clampInt24(v) {
      var n = Math.trunc(v);
      if (n > INT24_MAX) return INT24_MAX;
      if (n < -INT24_MAX) return -INT24_MAX;
      return n === 0 ? 0 : n;
    }

    function encodeWav24StereoBytes(leftSamples, rightSamples, sampleRateIn) {
      var sr = Math.max(8000, Math.trunc(sampleRateIn || DEFAULT_SR));
      var nFrames = leftSamples ? leftSamples.length : 0;
      var rArr = rightSamples && rightSamples.length === nFrames ? rightSamples : leftSamples;
      var numCh = 2;
      var bytesPerSample = 3;
      var blockAlign = numCh * bytesPerSample;
      var byteRate = sr * blockAlign;
      var dataSize = nFrames * blockAlign;
      var buf = new ArrayBuffer(44 + dataSize);
      var view = new DataView(buf);
      var u8 = new Uint8Array(buf);
      var riff = "RIFF____WAVEfmt ";
      for (var c = 0; c < 16; c++) u8[c] = riff.charCodeAt(c);
      view.setUint32(4, 36 + dataSize, true);
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, numCh, true);
      view.setUint32(24, sr, true);
      view.setUint32(28, byteRate, true);
      view.setUint16(32, blockAlign, true);
      view.setUint16(34, 24, true);
      u8[36] = 100; u8[37] = 97; u8[38] = 116; u8[39] = 97;
      view.setUint32(40, dataSize, true);

      var wp = 44;
      var peak = 0;
      for (var i = 0; i < nFrames; i++) {
        var sL = clampInt24(leftSamples[i]);
        var sR = clampInt24(rArr[i]);
        var mag = Math.max(Math.abs(sL), Math.abs(sR));
        if (mag > peak) peak = mag;
        if (sL < 0) sL += 16777216;
        if (sR < 0) sR += 16777216;
        u8[wp] = sL & 255; u8[wp + 1] = (sL >>> 8) & 255; u8[wp + 2] = (sL >>> 16) & 255;
        u8[wp + 3] = sR & 255; u8[wp + 4] = (sR >>> 8) & 255; u8[wp + 5] = (sR >>> 16) & 255;
        wp += 6;
      }
      return { wavBytes: u8, buffer: buf, peakInt24: peak, frames: nFrames, sampleRate: sr };
    }

    function decodeWav24StereoBytes(u8In) {
      var u8 = u8In instanceof Uint8Array ? u8In : new Uint8Array(u8In);
      if (u8.length < 44) throw new Error("host.pcm_int24: WAV shorter than 44-byte header.");
      var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
      var sr = dv.getUint32(24, true);
      var dataSize = dv.getUint32(40, true);
      var nFrames = Math.trunc(dataSize / 6);
      var left = new Int32Array(nFrames);
      var right = new Int32Array(nFrames);
      var rp = 44;
      for (var i = 0; i < nFrames; i++) {
        var uL = (u8[rp] | (u8[rp + 1] << 8) | (u8[rp + 2] << 16)) >>> 0;
        var uR = (u8[rp + 3] | (u8[rp + 4] << 8) | (u8[rp + 5] << 16)) >>> 0;
        left[i] = uL >= 8388608 ? (uL - 16777216) : uL;
        right[i] = uR >= 8388608 ? (uR - 16777216) : uR;
        rp += 6;
      }
      return { left: left, right: right, sampleRate: sr, frames: nFrames };
    }

    var activePcmSources = [];
    var activePcmStreams = [];
    var pcmGeneration = 0;
    var pcmAudioBufCache = Object.create(null);
    var pcmAudioBufKeys = [];

    function fingerprintPcmInt24(lArr, rArr, srIn) {
      var sr = Math.max(8000, Math.trunc(srIn || DEFAULT_SR));
      var n = lArr ? lArr.length : 0;
      var r = (rArr && rArr.length === n) ? rArr : lArr;
      var r65 = (sr + n) % 65537;
      var r257 = (sr ^ n) % 257;
      var rawS = Math.max(1, Math.trunc(n / 131));
      var stride = (rawS & 1) === 0 ? (rawS + 1) : rawS;
      for (var i = 0; i < n; i += stride) {
        var vL = (clampInt24(lArr[i]) + 8388608) >>> 0;
        var vR = (clampInt24(r[i]) + 8388608) >>> 0;
        r65 = (r65 * 131 + (vL & 65535) + ((vR & 255) << 8)) % 65537;
        r257 = (r257 * 131 + (vL >>> 16) + (vR & 255)) % 257;
      }
      if (n > 1) {
        var fL = (clampInt24(lArr[n - 1]) + 8388608) >>> 0;
        var fR = (clampInt24(r[n - 1]) + 8388608) >>> 0;
        r65 = (r65 * 131 + (fL & 65535) + ((fR & 255) << 8)) % 65537;
        r257 = (r257 * 131 + (fL >>> 16) + (fR & 255)) % 257;
      }
      return sr + ":" + n + ":" + r65 + ":" + r257;
    }

    function stopAllInt24() {
      pcmGeneration = (pcmGeneration + 1) >>> 0;
      while (activePcmStreams.length > 0) {
        var strm = activePcmStreams.pop();
        try { strm.stop(); } catch (_) {}
      }
      while (activePcmSources.length > 0) {
        var node = activePcmSources.pop();
        try { node.stop(); } catch (_) {}
      }
      return true;
    }

    // Lookahead 24-Bit RIFF/WAVE Micro-Slab Hardware Streamer (2400 = 50 ms or 4800 = 100 ms exact divisors of 48000 Hz; 0 Float32Array, 0 float literals!)
    function createInt24HardwareStream(sampleRateIn) {
      var sr = Math.max(8000, Math.trunc(sampleRateIn || DEFAULT_SR));
      var AC = (typeof globalThis !== "undefined" && (globalThis.AudioContext || globalThis.webkitAudioContext)) || null;
      if (AC && !sharedAudioCtx) {
        try { sharedAudioCtx = new AC(); } catch (_) {}
      }
      var ctx = sharedAudioCtx || null;
      if (ctx && ctx.state === "suspended") {
        try { ctx.resume(); } catch (_) {}
      }
      var myGen = pcmGeneration;
      var baseTimeSec = 0;
      var baseAnchored = false;
      var scheduledFrames = 0;
      var completedFrames = 0;
      var streamSources = [];
      var closed = false;

      var streamApi = {
        isHeadless: !ctx,
        scheduledFrames: function () { return scheduledFrames; },
        completedFrames: function () { return completedFrames; },
        pushSlabInt24: function (leftSamples, rightSamples, optOnEndedFn) {
          if (closed || myGen !== pcmGeneration || !leftSamples || !leftSamples.length) return false;
          var nFrames = leftSamples.length;
          var rArr = (rightSamples && rightSamples.length === nFrames) ? rightSamples : leftSamples;
          var packed = encodeWav24StereoBytes(leftSamples, rArr, sr);
          var myStartFrame = scheduledFrames;
          scheduledFrames += nFrames;
          if (!ctx) {
            completedFrames = scheduledFrames;
            if (typeof optOnEndedFn === "function") optOnEndedFn(completedFrames);
            return true;
          }
          ctx.decodeAudioData(packed.buffer, function (audioBuf) {
            if (closed || myGen !== pcmGeneration) return;
            var nowSec = ctx.currentTime;
            // Anchor 3600 / 48000 s (75 ms) ahead on first slab or resync smoothly on background underrun (0 float literals!)
            if (!baseAnchored || (baseTimeSec + (myStartFrame / sr)) < nowSec) {
              baseTimeSec = nowSec + (3600 / sr) - (myStartFrame / sr);
              baseAnchored = true;
            }
            var src = ctx.createBufferSource();
            src.buffer = audioBuf;
            src.connect(ctx.destination);
            streamSources.push(src);
            activePcmSources.push(src);
            src.onended = function () {
              var si = streamSources.indexOf(src);
              if (si >= 0) streamSources.splice(si, 1);
              var gi = activePcmSources.indexOf(src);
              if (gi >= 0) activePcmSources.splice(gi, 1);
              if (myStartFrame + nFrames > completedFrames) {
                completedFrames = myStartFrame + nFrames;
              }
              if (!closed && myGen === pcmGeneration && typeof optOnEndedFn === "function") {
                optOnEndedFn(completedFrames);
              }
            };
            src.start(baseTimeSec + (myStartFrame / sr));
          });
          return true;
        },
        queuedAheadMs: function () {
          if (closed || scheduledFrames === 0) return 0;
          if (!ctx || !baseAnchored) return Math.trunc(((scheduledFrames - completedFrames) * 1000) / sr);
          var endSec = baseTimeSec + (scheduledFrames / sr);
          var remMs = Math.trunc((endSec - ctx.currentTime) * 1000);
          return remMs > 0 ? remMs : 0;
        },
        playedFrames: function () {
          if (closed) return completedFrames;
          if (!ctx || !baseAnchored) return completedFrames;
          var elapSec = ctx.currentTime - baseTimeSec;
          if (elapSec <= 0) return 0;
          var est = Math.trunc(elapSec * sr);
          return est > scheduledFrames ? scheduledFrames : est;
        },
        stop: function () {
          if (closed) return false;
          closed = true;
          var idxMe = activePcmStreams.indexOf(streamApi);
          if (idxMe >= 0) activePcmStreams.splice(idxMe, 1);
          while (streamSources.length > 0) {
            var s = streamSources.pop();
            var gi = activePcmSources.indexOf(s);
            if (gi >= 0) activePcmSources.splice(gi, 1);
            try { s.stop(); } catch (_) {}
          }
          return true;
        }
      };
      activePcmStreams.push(streamApi);
      return streamApi;
    }

    function playInt24HardwareEdge(leftSamples, rightSamples, sampleRateIn, optOnStartFn, optLoop) {
      var AC = (typeof globalThis !== "undefined" && (globalThis.AudioContext || globalThis.webkitAudioContext)) || null;
      if (!AC || !leftSamples || !leftSamples.length) return false;
      if (!sharedAudioCtx) {
        try { sharedAudioCtx = new AC(); } catch (_) { return false; }
      }
      if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
      var sr = Math.max(8000, Math.trunc(sampleRateIn || DEFAULT_SR));
      var rArr = (rightSamples && rightSamples.length === leftSamples.length) ? rightSamples : leftSamples;
      var canCache = leftSamples.length <= 96000;
      var cacheKey = canCache ? fingerprintPcmInt24(leftSamples, rArr, sr) : "";

      var handle = {
        ok: true,
        stopped: false,
        src: null,
        stop: function () {
          handle.stopped = true;
          if (handle.src) {
            var sNode = handle.src;
            handle.src = null;
            var sIdx = activePcmSources.indexOf(sNode);
            if (sIdx >= 0) activePcmSources.splice(sIdx, 1);
            try { sNode.stop(); } catch (_) {}
          }
        }
      };

      function startDecodedBuffer(audioBuf) {
        if (handle.stopped) return;
        var src = sharedAudioCtx.createBufferSource();
        src.buffer = audioBuf;
        if (optLoop) src.loop = true;
        src.connect(sharedAudioCtx.destination);
        handle.src = src;
        activePcmSources.push(src);
        src.onended = function () {
          if (handle.src === src) handle.src = null;
          var idx = activePcmSources.indexOf(src);
          if (idx >= 0) activePcmSources.splice(idx, 1);
        };
        src.start();
        if (typeof optOnStartFn === "function") optOnStartFn(Date.now());
      }

      if (canCache && pcmAudioBufCache[cacheKey]) {
        startDecodedBuffer(pcmAudioBufCache[cacheKey]);
        return handle;
      }
      var myGen = pcmGeneration;
      var packed = encodeWav24StereoBytes(leftSamples, rArr, sr);
      sharedAudioCtx.decodeAudioData(packed.buffer, function (decoded) {
        if (canCache && !pcmAudioBufCache[cacheKey]) {
          if (pcmAudioBufKeys.length >= 48) {
            var evicted = pcmAudioBufKeys.shift();
            delete pcmAudioBufCache[evicted];
          }
          pcmAudioBufKeys.push(cacheKey);
          pcmAudioBufCache[cacheKey] = decoded;
        }
        if (myGen !== pcmGeneration || handle.stopped) return;
        startDecodedBuffer(decoded);
      });
      return handle;
    }

    var pcmBrick = DQF.defineBrick({
      id: "host.pcm_int24",
      requires: [],
      doc: {
        summary: "Zero-float 48 kHz signed 24-bit stereo RIFF/WAVE audio hardware edge stepper.",
        in: "{ cursor, sampleRate, pcmL: Int32Array, pcmR: Int32Array, play }",
        out: "{ state, receipt: { wavBytes: Uint8Array, tag16 } } (stepRev stops playback & restores int24 PCM)",
        guards: [
          "Feed WebAudio via decodeAudioData on 48 kHz 24-bit RIFF/WAVE bytes (0 JS Float32Array buffers) and use odd coprime stride in fingerprintPcmInt24."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          stepFwd: function (input) {
            var cur = Math.trunc((input && input.cursor) || 0);
            var sr = Math.trunc((input && input.sampleRate) || DEFAULT_SR);
            var lIn = (input && input.left) || new Int32Array(0);
            var rIn = (input && input.right) || lIn;
            var packed = encodeWav24StereoBytes(lIn, rIn, sr);
            return {
              state: {
                cursor: cur + packed.frames,
                sampleRate: packed.sampleRate,
                peakInt24: packed.peakInt24,
                wavBytes: packed.wavBytes
              },
              receipt: {
                prevCursor: cur,
                sampleRate: packed.sampleRate,
                wavBytes: packed.wavBytes
              }
            };
          },
          stepRev: function (bundle) {
            var rc = bundle.receipt;
            var unpacked = decodeWav24StereoBytes(rc.wavBytes);
            return {
              cursor: rc.prevCursor,
              sampleRate: rc.sampleRate,
              left: unpacked.left,
              right: unpacked.right
            };
          },
          ops: {
            INT24_MAX: INT24_MAX,
            SAMPLE_RATE: DEFAULT_SR,
            clampInt24: clampInt24,
            encodeWav24Bytes: encodeWav24StereoBytes,
            decodeWav24Bytes: decodeWav24StereoBytes,
            fingerprintPcm: fingerprintPcmInt24,
            playInt24: playInt24HardwareEdge,
            createInt24Stream: createInt24HardwareStream,
            stopAll: stopAllInt24
          },
          verify: function () {
            var blkL = new Int32Array([0, 414200, -8388607, 8388607]);
            var blkR = new Int32Array([-171600, 0, 8388607, -8388607]);
            var fp1 = fingerprintPcmInt24(blkL, blkR, 48000);
            var fp2 = fingerprintPcmInt24(blkR, blkL, 48000);
            if (!fp1 || fp1 === fp2) return false;
            var fwd = pcmBrick.stepFwd({ cursor: 128, sampleRate: 48000, left: blkL, right: blkR });
            if (fwd.state.cursor !== 132 || fwd.state.peakInt24 !== 8388607) return false;
            var rev = pcmBrick.stepRev(fwd);
            if (rev.cursor !== 128 || rev.left.length !== 4) return false;
            for (var i = 0; i < 4; i++) {
              if (rev.left[i] !== blkL[i] || rev.right[i] !== blkR[i]) return false;
            }
            var strm = createInt24HardwareStream(48000);
            var slabA = new Int32Array(2400);
            var slabB = new Int32Array(2400);
            slabA[0] = 320000; slabB[2399] = -320000;
            if (!strm.pushSlabInt24(slabA, slabB) || !strm.pushSlabInt24(slabB, slabA)) return false;
            if (strm.scheduledFrames() !== 4800) return false;
            strm.stop();
            return true;
          }
        };
      }
    }, install_host_bridge);

    // ---- 5. host.mic_int16 (Zero-Float 48 kHz Signed Int16 Microphone Capture Edge Stepper) ----
    var INT16_MAX = 32767;
    var INT16_MIN = -32768;
    var activeMicSessions = [];

    function clampInt16(v) {
      var n = Math.trunc(v || 0);
      if (n > INT16_MAX) return INT16_MAX;
      if (n < INT16_MIN) return INT16_MIN;
      return n === 0 ? 0 : n;
    }

    function packInt16MonoBytes(samplesIn, sampleRateIn) {
      var sr = Math.max(8000, Math.trunc(sampleRateIn || DEFAULT_SR));
      var n = samplesIn ? samplesIn.length : 0;
      var u8 = new Uint8Array(8 + n * 2);
      var dv = new DataView(u8.buffer);
      dv.setUint32(0, sr >>> 0, true);
      dv.setUint32(4, n >>> 0, true);
      var peak = 0;
      var wp = 8;
      for (var i = 0; i < n; i++) {
        var s = clampInt16(samplesIn[i]);
        var av = s < 0 ? -s : s;
        if (av > peak) peak = av;
        var u = s < 0 ? (s + 65536) : s;
        u8[wp] = u & 255;
        u8[wp + 1] = (u >>> 8) & 255;
        wp += 2;
      }
      return { pcmBytes: u8, frames: n, sampleRate: sr, peakInt16: peak };
    }

    function unpackInt16MonoBytes(bytesIn) {
      var u8 = bytesIn instanceof Uint8Array ? bytesIn : new Uint8Array(bytesIn || 0);
      if (u8.length < 8) return { samples: new Int16Array(0), sampleRate: DEFAULT_SR, frames: 0 };
      var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
      var sr = dv.getUint32(0, true);
      var n = Math.min(dv.getUint32(4, true), Math.trunc((u8.length - 8) / 2));
      var out = new Int16Array(n);
      var rp = 8;
      for (var i = 0; i < n; i++) {
        var u = (u8[rp] | (u8[rp + 1] << 8)) & 65535;
        out[i] = u >= 32768 ? (u - 65536) : u;
        rp += 2;
      }
      return { samples: out, sampleRate: sr, frames: n };
    }

    function fingerprintMicInt16(samplesIn, srIn) {
      var sr = Math.max(8000, Math.trunc(srIn || DEFAULT_SR));
      var n = samplesIn ? samplesIn.length : 0;
      var r65 = (sr + n) % 65537;
      var r257 = (sr ^ n) % 257;
      var rawS = Math.max(1, Math.trunc(n / 131));
      var stride = (rawS & 1) === 0 ? (rawS + 1) : rawS;
      for (var i = 0; i < n; i += stride) {
        var v = (clampInt16(samplesIn[i]) + 32768) >>> 0;
        r65 = (r65 * 131 + v) % 65537;
        r257 = (r257 * 131 + (v & 255) + (v >>> 8)) % 257;
      }
      if (n > 1) {
        var fn = (clampInt16(samplesIn[n - 1]) + 32768) >>> 0;
        r65 = (r65 * 131 + fn) % 65537;
        r257 = (r257 * 131 + (fn & 255)) % 257;
      }
      return sr + ":" + n + ":" + r65 + ":" + r257;
    }

    function stopAllMicStreams() {
      while (activeMicSessions.length > 0) {
        var sess = activeMicSessions.pop();
        try { sess.stop(); } catch (_) {}
      }
      return true;
    }

    // Hardware getUserMedia -> pure Int16Array(2048) edge quantizer (0 downstream floats in SISO bricks!)
    function openMicStreamHardwareEdge(optsIn) {
      var o = optsIn || {};
      var slabFrames = (o.slabFrames === 1024 || o.slabFrames === 2048 || o.slabFrames === 4096) ? o.slabFrames : 2048;
      var onSlab = typeof o.onSlab === "function" ? o.onSlab : null;
      var onState = typeof o.onState === "function" ? o.onState : null;
      if (o.dryRun) {
        var drySlab = new Int16Array(slabFrames);
        drySlab[0] = 0; drySlab[1] = 8192; drySlab[2] = -8192;
        if (onSlab) onSlab({ slab16: drySlab, sampleRate: DEFAULT_SR, frameCursor: slabFrames, peak16: 8192, meanAbs16: 8 });
        return { ok: true, dryRun: true, slabFrames: slabFrames, stop: function () { return true; } };
      }
      var nav = (typeof globalThis !== "undefined" && globalThis.navigator) ? globalThis.navigator : null;
      var AC = (typeof globalThis !== "undefined" && (globalThis.AudioContext || globalThis.webkitAudioContext)) || null;
      if (!nav || !nav.mediaDevices || typeof nav.mediaDevices.getUserMedia !== "function" || !AC) {
        if (onState) onState({ ok: false, status: "unsupported", reason: "Microphone capture unavailable in this host; use Demo Voice Take." });
        return { ok: false, status: "unsupported", stop: function () { return false; } };
      }

      var closed = false;
      var mediaStream = null;
      var srcNode = null;
      var procNode = null;
      var muteGain = null;
      var frameCursor = 0;

      var sessionHandle = {
        ok: true,
        isActive: function () { return !closed; },
        stop: function () {
          if (closed) return false;
          closed = true;
          var idx = activeMicSessions.indexOf(sessionHandle);
          if (idx >= 0) activeMicSessions.splice(idx, 1);
          if (procNode) {
            try { procNode.onaudioprocess = null; procNode.disconnect(); } catch (_) {}
            procNode = null;
          }
          if (srcNode) {
            try { srcNode.disconnect(); } catch (_) {}
            srcNode = null;
          }
          if (muteGain) {
            try { muteGain.disconnect(); } catch (_) {}
            muteGain = null;
          }
          if (mediaStream && typeof mediaStream.getTracks === "function") {
            var trks = mediaStream.getTracks();
            for (var t = 0; t < trks.length; t++) {
              try { trks[t].stop(); } catch (_) {}
            }
          }
          mediaStream = null;
          if (onState) onState({ ok: true, status: "stopped" });
          return true;
        }
      };
      activeMicSessions.push(sessionHandle);

      nav.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        }
      }).then(function (stream) {
        if (closed) {
          var tEarly = stream.getTracks();
          for (var e = 0; e < tEarly.length; e++) { try { tEarly[e].stop(); } catch (_) {} }
          return;
        }
        mediaStream = stream;
        if (!sharedAudioCtx) {
          try { sharedAudioCtx = new AC(); } catch (_) {}
        }
        var ctx = sharedAudioCtx;
        if (!ctx) {
          sessionHandle.stop();
          return;
        }
        if (ctx.state === "suspended") {
          try { ctx.resume(); } catch (_) {}
        }
        var srActual = Math.max(8000, Math.trunc(ctx.sampleRate || DEFAULT_SR));
        srcNode = ctx.createMediaStreamSource(stream);
        procNode = ctx.createScriptProcessor(slabFrames, 1, 1);
        muteGain = ctx.createGain();
        muteGain.gain.value = 0;
        procNode.onaudioprocess = function (ev) {
          if (closed || !onSlab) return;
          var ch0 = ev.inputBuffer.getChannelData(0);
          var len = ch0.length;
          var slab16 = new Int16Array(len);
          var pk = 0;
          var sumA = 0;
          for (var k = 0; k < len; k++) {
            var q = clampInt16(Math.trunc(ch0[k] * INT16_MAX));
            slab16[k] = q;
            var aq = q < 0 ? -q : q;
            if (aq > pk) pk = aq;
            sumA += aq;
          }
          frameCursor += len;
          onSlab({
            slab16: slab16,
            sampleRate: srActual,
            frameCursor: frameCursor,
            peak16: pk,
            meanAbs16: len > 0 ? Math.trunc(sumA / len) : 0
          });
        };
        srcNode.connect(procNode);
        procNode.connect(muteGain);
        muteGain.connect(ctx.destination);
        if (onState) onState({ ok: true, status: "listening", sampleRate: srActual, slabFrames: slabFrames });
      }).catch(function (err) {
        closed = true;
        var idxE = activeMicSessions.indexOf(sessionHandle);
        if (idxE >= 0) activeMicSessions.splice(idxE, 1);
        if (onState) onState({ ok: false, status: "denied", reason: String((err && err.message) || "Mic permission declined") });
      });

      return sessionHandle;
    }

    var micBrick = DQF.defineBrick({
      id: "host.mic_int16",
      requires: [],
      doc: {
        summary: "Zero-float 48 kHz signed 16-bit mono microphone hardware capture edge stepper.",
        in: "{ cursor, sampleRate, samples: Int16Array }",
        out: "{ state, receipt: { pcmBytes: Uint8Array } } (stepRev restores exact Int16Array mic slab)",
        rosettaRef: ["KERNEL", "S20"],
        guards: [
          "Quantize WebAudio microphone input once at the host.mic_int16 boundary via Math.trunc(sample * 32767) into Int16Array so downstream SISO bricks see 0 floats."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          stepFwd: function (input) {
            var cur = Math.trunc((input && input.cursor) || 0);
            var sr = Math.trunc((input && input.sampleRate) || DEFAULT_SR);
            var rawS = (input && input.samples) || new Int16Array(0);
            var sArr = rawS instanceof Int16Array ? rawS : Int16Array.from(rawS);
            var packed = packInt16MonoBytes(sArr, sr);
            return {
              state: {
                cursor: cur + packed.frames,
                sampleRate: packed.sampleRate,
                peakInt16: packed.peakInt16,
                pcmBytes: packed.pcmBytes
              },
              receipt: {
                prevCursor: cur,
                sampleRate: packed.sampleRate,
                pcmBytes: packed.pcmBytes
              }
            };
          },
          stepRev: function (bundle) {
            var rc = bundle.receipt;
            var unpacked = unpackInt16MonoBytes(rc.pcmBytes);
            return {
              cursor: rc.prevCursor,
              sampleRate: rc.sampleRate,
              samples: unpacked.samples
            };
          },
          ops: {
            INT16_MAX: INT16_MAX,
            SAMPLE_RATE: DEFAULT_SR,
            clampInt16: clampInt16,
            packInt16Bytes: packInt16MonoBytes,
            unpackInt16Bytes: unpackInt16MonoBytes,
            fingerprintMicInt16: fingerprintMicInt16,
            openMicStream: openMicStreamHardwareEdge,
            stopAllMic: stopAllMicStreams
          },
          verify: function () {
            var blk = new Int16Array([0, 14142, -32768, 32767]);
            var fp1 = fingerprintMicInt16(blk, 48000);
            var fp2 = fingerprintMicInt16(new Int16Array([32767, -32768, 14142, 0]), 48000);
            if (!fp1 || fp1 === fp2) return false;
            var fwd = micBrick.stepFwd({ cursor: 2048, sampleRate: 48000, samples: blk });
            if (fwd.state.cursor !== 2052 || fwd.state.peakInt16 !== 32768) return false;
            var rev = micBrick.stepRev(fwd);
            if (rev.cursor !== 2048 || rev.samples.length !== 4) return false;
            for (var i = 0; i < 4; i++) {
              if (rev.samples[i] !== blk[i]) return false;
            }
            var dryGot = 0;
            var dryHandle = openMicStreamHardwareEdge({
              slabFrames: 2048,
              dryRun: true,
              onSlab: function (sObj) { if (sObj && sObj.slab16 && sObj.slab16.length === 2048) dryGot = 1; }
            });
            return Boolean(dryHandle && dryHandle.ok && dryGot === 1);
          }
        };
      }
    }, install_host_bridge);

    var fallbackEntropyCursor = 2654435769;
    function drawHardwareEntropyU32(optDryRun) {
      if (!optDryRun && typeof crypto !== "undefined" && crypto && typeof crypto.getRandomValues === "function") {
        try {
          var buf = new Uint32Array(1);
          crypto.getRandomValues(buf);
          var v = buf[0] >>> 0;
          if (v !== 0) return v;
        } catch (_) {}
      }
      var x = fallbackEntropyCursor >>> 0;
      if (x === 0) x = 2654435769;
      x = (x ^ (x << 13)) >>> 0;
      x = (x ^ (x >>> 17)) >>> 0;
      x = (x ^ (x << 5)) >>> 0;
      fallbackEntropyCursor = x >>> 0;
      return fallbackEntropyCursor || 2654435769;
    }

    var entropyBrick = DQF.defineBrick({
      id: "host.entropy",
      requires: [],
      doc: {
        summary: "Hardware WebCrypto Uint32 entropy edge adapter with deterministic dryRun/headless fallback (CLASS-19).",
        in: "optional fallback uint32 seed (or { dryRun })",
        out: "non-zero uint32 seed in [1..4294967295]",
        rosettaRef: ["KERNEL", "S17"],
        guards: [
          "Isolate all crypto.getRandomValues hardware calls inside host.entropy so 0-deg math bricks remain pure deterministic functions of #@(0,0) / 2654435769 (CLASS-19 / PRNG-01)."
        ]
      },
      datum: function () { return 2654435769; },
      create: function () {
        function encodeEntropy(optIn) {
          var dry = Boolean(optIn && typeof optIn === "object" && optIn.dryRun);
          return drawHardwareEntropyU32(dry);
        }
        function decodeEntropy(u32In) {
          var v = (Math.trunc(Number(u32In) || 0) >>> 0);
          return v === 0 ? 2654435769 : v;
        }
        return {
          encode: encodeEntropy,
          decode: decodeEntropy,
          ops: {
            DEFAULT_SEED_U32: 2654435769,
            drawU32: drawHardwareEntropyU32
          },
          verify: function () {
            var a = drawHardwareEntropyU32(true);
            var b = drawHardwareEntropyU32(true);
            return (
              typeof a === "number" &&
              typeof b === "number" &&
              a > 0 && a <= 4294967295 &&
              b > 0 && b <= 4294967295 &&
              a !== b &&
              decodeEntropy(0) === 2654435769 &&
              decodeEntropy(a) === a
            );
          }
        };
      }
    }, install_host_bridge);

    DQF.setLegacyAlias("host", {
      storage: storageBrick,
      clipboard: clipboardBrick,
      fileIo: fileIoBrick,
      pcmInt24: pcmBrick,
      micInt16: micBrick,
      entropy: entropyBrick
    });
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_host_bridge);
  }
  if (root.DQF) root.DQF.install_host_bridge = install_host_bridge;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_host_bridge: install_host_bridge };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
