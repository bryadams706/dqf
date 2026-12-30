/* @dqf-generated-from src/dqf/edges/host_bridge.edge.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/edges/host_bridge.edge.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Compiled Bedrock EDGE) from src/dqf/edges/host_bridge.edge.dqf
 * Bricks (8): host.storage, host.clipboard, host.file_io, host.pcm_int24, host.mic_int16, host.entropy, host.ext_chat_bridge, host.vision_peel
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_host_bridge(DQF) {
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

    var INT24_MAX = 8388607;
    var DEFAULT_SR = 48000;
    var INT16_MAX = 32767;
    var INT16_MIN = -32768;
    var DEFAULT_SEED_U32 = 2654435769;
    /* @dqf-extern-host L28 ALLOW [window] */
    function hostLocalStorageGet(k) {
      try {
      if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(k);
      }
      } catch (_e) {}
      return null;
    }

    /* @dqf-extern-host L37 ALLOW [window] */
    function hostLocalStorageSet(k, v) {
      try {
      if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(k, v);
      return 1;
      }
      } catch (_e) {}
      return 0;
    }

    /* @dqf-extern-host L47 ALLOW [window] */
    function hostLocalStorageRemove(k) {
      try {
      if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(k);
      return 1;
      }
      } catch (_e) {}
      return 0;
    }

    /* @dqf-extern-host L57 ALLOW [Date] */
    function hostNowMs() {
      return Date.now();
    }

    /* @dqf-extern-host L61 ALLOW [window, globalThis] */
    function hostPostExtChatEnvelope(envObj) {
      try {
      if (typeof window !== "undefined" && typeof window.postMessage === "function") {
      window.postMessage(envObj, "*");
      return 1;
      }
      } catch (_e) {}
      return 0;
    }

    /* @dqf-extern-host L71 ALLOW [globalThis] */
    function hostPushExtChatInbox(envObj) {
      if (typeof globalThis !== "undefined" && globalThis) {
      if (!Array.isArray(globalThis.__dqfExtChatInbox)) globalThis.__dqfExtChatInbox = [];
      globalThis.__dqfExtChatInbox.push(envObj);
      return globalThis.__dqfExtChatInbox.length;
      }
      return 0;
    }

    /* @dqf-extern-host L80 ALLOW [globalThis] */
    function hostShiftExtChatInbox() {
      if (typeof globalThis !== "undefined" && globalThis && Array.isArray(globalThis.__dqfExtChatInbox) && globalThis.__dqfExtChatInbox.length > 0) {
      return globalThis.__dqfExtChatInbox.shift();
      }
      return null;
    }

    /* @dqf-extern-host L87 ALLOW [Uint8Array] */
    function hostZeroByteBuffer(u8Buf) {
      if (u8Buf && typeof u8Buf.fill === "function") {
      u8Buf.fill(0);
      return 1;
      }
      return 0;
    }

    /* @dqf-extern-host L95 ALLOW [URL] */
    function hostRevokeBlobUri(uriStr) {
      try {
      if (typeof URL !== "undefined" && typeof URL.revokeObjectURL === "function" && uriStr) {
      URL.revokeObjectURL(uriStr);
      return 1;
      }
      } catch (_e) {}
      return 0;
    }

    /* @dqf-extern-host L105 ALLOW [window] */
    function hostHistoryReplaceHash(nextHash) {
      try {
      if (typeof window !== "undefined" && window.history && typeof window.history.replaceState === "function") {
      window.history.replaceState(null, "", nextHash);
      return 1;
      }
      } catch (_e) {}
      return 0;
    }

    /* @dqf-extern-host L115 ALLOW [window] */
    function hostReadWindowHash(fallbackHash) {
      if (typeof window !== "undefined" && window.location && typeof window.location.hash === "string" && window.location.hash.length > 1) {
      return window.location.hash;
      }
      return fallbackHash;
    }

    /* @dqf-extern-host L122 ALLOW [window] */
    function hostSetWindowHref(uri) {
      try {
      if (typeof window !== "undefined" && window.location) {
      window.location.href = uri;
      return 1;
      }
      } catch (_e) {}
      return 0;
    }

    /* @dqf-extern-host L132 ALLOW [document] */
    function hostHasDocument() {
      return typeof document !== "undefined" && Boolean(document);
    }

    /* @dqf-extern-host L136 ALLOW [document] */
    function hostGetDocumentScope(rootEl) {
      if (typeof document === "undefined" || !document) return null;
      return rootEl || document;
    }

    /* @dqf-extern-host L141 ALLOW [document] */
    function hostSetBodyAttr(attrName, attrVal) {
      if (typeof document !== "undefined" && document && document.body && typeof document.body.setAttribute === "function") {
      document.body.setAttribute(attrName, attrVal);
      }
    }

    /* @dqf-extern-host L147 ALLOW [document] */
    function hostCreateOptionEl(valStr, lblStr) {
      if (typeof document === "undefined" || !document) return null;
      var opt = document.createElement("option");
      opt.value = valStr;
      opt.textContent = lblStr;
      return opt;
    }

    /* @dqf-extern-host L155 ALLOW [window] */
    function hostAddWindowKeyListener(fn) {
      if (typeof window !== "undefined" && window && typeof window.addEventListener === "function") {
      window.addEventListener("keydown", fn);
      return 1;
      }
      return 0;
    }

    /* @dqf-extern-host L163 ALLOW [window] */
    function hostRemoveWindowKeyListener(fn) {
      if (typeof window !== "undefined" && window && typeof window.removeEventListener === "function") {
      window.removeEventListener("keydown", fn);
      return 1;
      }
      return 0;
    }

    /* @dqf-extern-host L171 ALLOW [navigator, document] */
    function hostWriteClipboard(txt, noopFn) {
      if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try { var pr = navigator.clipboard.writeText(txt); if (pr && typeof pr.catch === "function") pr.catch(noopFn); return 1; } catch (_e) {}
      }
      if (typeof document !== "undefined" && document && document.body) {
      try {
      var ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); return 1;
      } catch (_e2) {}
      }
      return 0;
    }

    /* @dqf-extern-host L184 ALLOW [Blob, URL] */
    function hostCreateBlobUrl(contentOrBytes, mime) {
      if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) return "";
      var blob = new Blob([contentOrBytes], { type: mime || "application/octet-stream" });
      return URL.createObjectURL(blob);
    }

    /* @dqf-extern-host L190 ALLOW [URL] */
    function hostRevokeBlobUrl(url) {
      if (!url || typeof URL === "undefined" || typeof URL.revokeObjectURL !== "function") return false;
      try { URL.revokeObjectURL(url); return true; } catch (_e) { return false; }
    }

    /* @dqf-extern-host L195 ALLOW [document] */
    function hostClickDownloadLink(url, filename) {
      if (typeof document === "undefined" || !document || !document.body) return false;
      var a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return true;
    }

    /* @dqf-extern-host L206 ALLOW [setTimeout] */
    function hostSetTimeout(fn, delayMs) {
      if (typeof setTimeout === "function") {
      setTimeout(fn, delayMs);
      return 1;
      }
      return 0;
    }

    /* @dqf-extern-host L214 ALLOW [FileReader] */
    function hostNewFileReader() {
      if (typeof FileReader === "undefined") return null;
      return new FileReader();
    }

    /* @dqf-extern-host L219 ALLOW [navigator] */
    function hostTryNavigatorShare(titleStr, textStr, onFallbackFn) {
      if (typeof navigator === "undefined" || !navigator || typeof navigator.share !== "function") return false;
      try {
      var pr = navigator.share({ title: titleStr, text: textStr });
      if (pr && typeof pr.catch === "function") pr.catch(onFallbackFn);
      return true;
      } catch (_e) { return false; }
    }

    /* @dqf-extern-host L228 ALLOW [location, fetch] */
    function hostCanFetchHttp() {
      if (typeof location === "undefined" || !location || !location.protocol || location.protocol === "file:") return false;
      return typeof fetch === "function";
    }

    /* @dqf-extern-host L233 ALLOW [fetch] */
    function hostFetchStart(urlStr, onRespFn, onErrFn) {
      fetch(urlStr).then(onRespFn).catch(onErrFn);
      return true;
    }

    /* @dqf-extern-host L238 ALLOW [globalThis] */
    function hostEnsureAudioCtx(curCtx) {
      var ctx = curCtx;
      if (!ctx) {
      var AC = (typeof globalThis !== "undefined" && (globalThis.AudioContext || globalThis.webkitAudioContext)) || null;
      if (AC) { try { ctx = new AC(); } catch (_e) { ctx = null; } }
      }
      if (ctx && ctx.state === "suspended") { try { ctx.resume(); } catch (_e2) {} }
      return ctx;
    }

    /* @dqf-extern-host L248 ALLOW [globalThis] */
    function hostHasAudioCtxCtor() {
      return Boolean(typeof globalThis !== "undefined" && (globalThis.AudioContext || globalThis.webkitAudioContext));
    }

    /* @dqf-extern-host L252 ALLOW [globalThis] */
    function hostAudioAnchorBaseSec(nowSec, curBaseSec, anchored, startFrame, sr) {
      if (!anchored || (curBaseSec + (startFrame / sr)) < nowSec) {
      return nowSec + (3600 / sr) - (startFrame / sr);
      }
      return curBaseSec;
    }

    /* @dqf-extern-host L259 ALLOW [globalThis] */
    function hostAudioStartAt(src, baseTimeSec, startFrame, sr) {
      src.start(baseTimeSec + (startFrame / sr));
    }

    /* @dqf-extern-host L263 ALLOW [globalThis] */
    function hostAudioQueuedAheadMs(ctx, baseTimeSec, scheduledFrames, sr) {
      var endSec = baseTimeSec + (scheduledFrames / sr);
      var remMs = Math.trunc((endSec - ctx.currentTime) * 1000);
      return remMs > 0 ? remMs : 0;
    }

    /* @dqf-extern-host L269 ALLOW [globalThis] */
    function hostAudioPlayedFrames(ctx, baseTimeSec, scheduledFrames, sr) {
      var elapSec = ctx.currentTime - baseTimeSec;
      if (elapSec <= 0) return 0;
      var est = Math.trunc(elapSec * sr);
      return est > scheduledFrames ? scheduledFrames : est;
    }

    /* @dqf-extern-host L276 ALLOW [globalThis] */
    function hostRequestUserMediaAudio(onStreamFn, onErrFn) {
      var nav = (typeof globalThis !== "undefined" && globalThis.navigator) ? globalThis.navigator : null;
      var AC = (typeof globalThis !== "undefined" && (globalThis.AudioContext || globalThis.webkitAudioContext)) || null;
      if (!nav || !nav.mediaDevices || typeof nav.mediaDevices.getUserMedia !== "function" || !AC) return false;
      nav.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(onStreamFn).catch(onErrFn);
      return true;
    }

    /* @dqf-extern-host L284 ALLOW [globalThis] */
    function hostQuantizeAudioSample16(ch0, idx) {
      return Math.trunc(ch0[idx] * 32767);
    }

    /* @dqf-extern-host L288 ALLOW [crypto] */
    function hostCryptoRandomU32() {
      if (typeof crypto !== "undefined" && crypto && typeof crypto.getRandomValues === "function") {
      try { var buf = new Uint32Array(1); crypto.getRandomValues(buf); return buf[0]; } catch (_e) {}
      }
      return 0;
    }

    /* @dqf-extern-host L295 ALLOW [globalThis] */
    function hostSafeStopObj(obj) {
      if (obj && typeof obj.stop === "function") {
      try { obj.stop(); return 1; } catch (_e) {}
      }
      return 0;
    }

    /* @dqf-extern-host L302 ALLOW [globalThis] */
    function hostSafeDisconnectObj(obj, clearProc) {
      if (!obj) return 0;
      try {
      if (clearProc) obj.onaudioprocess = null;
      if (typeof obj.disconnect === "function") obj.disconnect();
      return 1;
      } catch (_e) {}
      return 0;
    }

    var memKv = Object.create(null);
    var lastClipText = "";
    var sharedAudioCtx = null;
    var activePcmSources = [];
    var activePcmStreams = [];
    var pcmGeneration = 0;
    var pcmAudioBufCache = Object.create(null);
    var pcmAudioBufKeys = [];
    var activeMicSessions = [];
    var fallbackEntropyCursor = 2654435769;

    function hostNoop() {
      /* @dqf:L327 [= MESH] */
      return 0;
    }

    function utf8Bytes(strIn) {
      /* @dqf:L331 [= MESH] */
      return utf8EncodeV3(String((strIn || "")));
    }

    function computeHostChiral16(strIn) {
      /* @dqf:L337 [= MESH] */
      var bytes = utf8Bytes(strIn);
      var crc = 32897;
      var r65537 = 0;
      var r257 = 0;
      for (var i = 0; i < bytes.length; i++) {
        var bv = (bytes[i] & 255);
        crc = (crc ^ (((bv) | 0) << (8)));
        for (var b = 0; b < 8; b++) {
          if (((crc & 32768) !== 0)) {
            crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
          } else {
            crc = ((((crc) | 0) << (1)) & 65535);
          }
        }
        r65537 = (((r65537 * 131) + bv) % 65537);
        r257 = (((r257 * 131) + bv) % 257);
      }
      var fk = (((r65537 & 65535) ^ ((((r257 & 255)) | 0) << (8))) & 65535);
      return ((((crc ^ fk) & 65535)) >>> 0);
    }

    function rawStorageWrite(key, rawStr) {
      /* @dqf:L361 [= MESH] */
      var k = String((key || ""));
      memKv[k] = rawStr;
      hostLocalStorageSet(k, rawStr);
    }

    function rawStorageRead(key) {
      /* @dqf:L369 [= MESH] */
      var k = String((key || ""));
      var v = hostLocalStorageGet(k);
      if (((v !== null) && (v !== undefined))) {
        return v;
      }
      return ((memKv[k] !== undefined) ? memKv[k] : null);
    }

    function rawStorageRemove(key) {
      /* @dqf:L380 [= MESH] */
      var k = String((key || ""));
      (delete (memKv)[k]);
      hostLocalStorageRemove(k);
    }

    function sanitizeParamName(rawName) {
      /* @dqf:L388 [= MESH] */
      var s = String((rawName || "dqf"));
      var parts = [];
      for (var i = 0; i < s.length; i++) {
        var cc = s.charCodeAt(i);
        if (((((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95)) || (cc === 45))) {
          parts.push(String.fromCharCode(cc));
        }
      }
      var out = parts.join("");
      return ((out.length > 0) ? out : "dqf");
    }

    function sanitizeMailAddr(rawTo) {
      /* @dqf:L403 [= MESH] */
      var s = String((rawTo || ""));
      var parts = [];
      for (var i = 0; i < s.length; i++) {
        var cc = s.charCodeAt(i);
        if (((((cc !== 10) && (cc !== 13)) && (cc !== 60)) && (cc !== 62))) {
          parts.push(String.fromCharCode(cc));
        }
      }
      return parts.join("").trim();
    }

    function sanitizeMailSubj(rawSubj) {
      /* @dqf:L417 [= MESH] */
      var s = String((rawSubj || "[DQF-IX1-FEEDBACK] Studio Ratings"));
      var parts = [];
      var prevNl = false;
      for (var i = 0; i < s.length; i++) {
        var cc = s.charCodeAt(i);
        if (((cc === 10) || (cc === 13))) {
          if ((!prevNl)) {
            parts.push(" ");
            prevNl = true;
          }
        } else {
          parts.push(String.fromCharCode(cc));
          prevNl = false;
        }
      }
      return parts.join("").trim();
    }

    function drawHardwareEntropyU32(optDryRun) {
      /* @dqf:L438 [= MESH] */
      if ((!optDryRun)) {
        var hw = ((hostCryptoRandomU32()) >>> 0);
        if ((hw !== 0)) {
          return hw;
        }
      }
      var x = ((fallbackEntropyCursor) >>> 0);
      if ((x === 0)) {
        x = 2654435769;
      }
      x = (((x ^ (((x) | 0) << (13)))) >>> 0);
      x = (((x ^ (((x) >>> 0) >>> (17)))) >>> 0);
      x = (((x ^ (((x) | 0) << (5)))) >>> 0);
      fallbackEntropyCursor = ((x) >>> 0);
      return ((fallbackEntropyCursor !== 0) ? fallbackEntropyCursor : 2654435769);
    }

    function clampInt24(v) {
      /* @dqf:L458 [= MESH] */
      var n = cleanZero(Math.trunc((v || 0)));
      if ((n > INT24_MAX)) {
        return INT24_MAX;
      }
      if ((n < (-INT24_MAX))) {
        return (-INT24_MAX);
      }
      return cleanZero(n);
    }

    function encodeWav24StereoBytes(leftSamples, rightSamples, sampleRateIn) {
      /* @dqf:L467 [= MESH] */
      var sr = Math.max(8000, cleanZero(Math.trunc((sampleRateIn || DEFAULT_SR))));
      var nFrames = (leftSamples ? leftSamples.length : 0);
      var rArr = ((rightSamples && (rightSamples.length === nFrames)) ? rightSamples : leftSamples);
      var numCh = 2;
      var bytesPerSample = 3;
      var blockAlign = (numCh * bytesPerSample);
      var byteRate = (sr * blockAlign);
      var dataSize = (nFrames * blockAlign);
      var buf = new ArrayBuffer((44 + dataSize));
      var view = new DataView(buf);
      var u8 = new Uint8Array(buf);
      var riff = "RIFF____WAVEfmt ";
      for (var c = 0; c < 16; c++) {
        u8[c] = riff.charCodeAt(c);
      }
      view.setUint32(4, (36 + dataSize), true);
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, numCh, true);
      view.setUint32(24, sr, true);
      view.setUint32(28, byteRate, true);
      view.setUint16(32, blockAlign, true);
      view.setUint16(34, 24, true);
      u8[36] = 100;
      u8[37] = 97;
      u8[38] = 116;
      u8[39] = 97;
      view.setUint32(40, dataSize, true);
      var wp = 44;
      var peak = 0;
      for (var i = 0; i < nFrames; i++) {
        var sL = clampInt24(leftSamples[i]);
        var sR = clampInt24(rArr[i]);
        var mag = Math.max(Math.abs(sL), Math.abs(sR));
        if ((mag > peak)) {
          peak = mag;
        }
        if ((sL < 0)) {
          sL = (sL + 16777216);
        }
        if ((sR < 0)) {
          sR = (sR + 16777216);
        }
        u8[wp] = (sL & 255);
        u8[(wp + 1)] = ((((sL) >>> 0) >>> (8)) & 255);
        u8[(wp + 2)] = ((((sL) >>> 0) >>> (16)) & 255);
        u8[(wp + 3)] = (sR & 255);
        u8[(wp + 4)] = ((((sR) >>> 0) >>> (8)) & 255);
        u8[(wp + 5)] = ((((sR) >>> 0) >>> (16)) & 255);
        wp = (wp + 6);
      }
      return { "wavBytes": u8, "buffer": buf, "peakInt24": peak, "frames": nFrames, "sampleRate": sr };
    }

    function decodeWav24StereoBytes(u8In) {
      /* @dqf:L519 [= MESH] */
      var u8 = ((u8In instanceof Uint8Array) ? u8In : new Uint8Array(u8In));
      if ((u8.length < 44)) {
        throw new Error("host.pcm_int24: WAV shorter than 44-byte header.");
      }
      var sr = (((((u8[24] | (((u8[25]) | 0) << (8))) | (((u8[26]) | 0) << (16))) | (((u8[27]) | 0) << (24)))) >>> 0);
      var dataSize = (((((u8[40] | (((u8[41]) | 0) << (8))) | (((u8[42]) | 0) << (16))) | (((u8[43]) | 0) << (24)))) >>> 0);
      var nFrames = cleanZero(Math.trunc((dataSize) / 6));
      var left = new Int32Array(nFrames);
      var right = new Int32Array(nFrames);
      var rp = 44;
      for (var i = 0; i < nFrames; i++) {
        var uL = ((((u8[rp] | (((u8[(rp + 1)]) | 0) << (8))) | (((u8[(rp + 2)]) | 0) << (16)))) >>> 0);
        var uR = ((((u8[(rp + 3)] | (((u8[(rp + 4)]) | 0) << (8))) | (((u8[(rp + 5)]) | 0) << (16)))) >>> 0);
        left[i] = ((uL >= 8388608) ? (uL - 16777216) : uL);
        right[i] = ((uR >= 8388608) ? (uR - 16777216) : uR);
        rp = (rp + 6);
      }
      return { "left": left, "right": right, "sampleRate": sr, "frames": nFrames };
    }

    function fingerprintPcmInt24(lArr, rArr, srIn) {
      /* @dqf:L542 [= MESH] */
      var sr = Math.max(8000, cleanZero(Math.trunc((srIn || DEFAULT_SR))));
      var n = (lArr ? lArr.length : 0);
      var r = ((rArr && (rArr.length === n)) ? rArr : lArr);
      var r65 = ((sr + n) % 65537);
      var r257 = ((sr ^ n) % 257);
      var rawS = Math.max(1, cleanZero(Math.trunc((n) / 131)));
      var stride = (((rawS & 1) === 0) ? (rawS + 1) : rawS);
      var i = 0;
      var _wbCap_1 = (n + 1), _wbCnt_1 = 0;
      while ((i < n)) {
        if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("host_bridge: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
        var vL = (((clampInt24(lArr[i]) + 8388608)) >>> 0);
        var vR = (((clampInt24(r[i]) + 8388608)) >>> 0);
        r65 = ((((r65 * 131) + (vL & 65535)) + ((((vR & 255)) | 0) << (8))) % 65537);
        r257 = ((((r257 * 131) + (((vL) >>> 0) >>> (16))) + (vR & 255)) % 257);
        i = (i + stride);
      }
      if ((n > 1)) {
        var fL = (((clampInt24(lArr[(n - 1)]) + 8388608)) >>> 0);
        var fR = (((clampInt24(r[(n - 1)]) + 8388608)) >>> 0);
        r65 = ((((r65 * 131) + (fL & 65535)) + ((((fR & 255)) | 0) << (8))) % 65537);
        r257 = ((((r257 * 131) + (((fL) >>> 0) >>> (16))) + (fR & 255)) % 257);
      }
      return ((((((String(sr) + ":") + String(n)) + ":") + String(r65)) + ":") + String(r257));
    }

    function clampInt16(v) {
      /* @dqf:L569 [= MESH] */
      var n = cleanZero(Math.trunc((v || 0)));
      if ((n > INT16_MAX)) {
        return INT16_MAX;
      }
      if ((n < INT16_MIN)) {
        return INT16_MIN;
      }
      return cleanZero(n);
    }

    function packInt16MonoBytes(samplesIn, sampleRateIn) {
      /* @dqf:L578 [= MESH] */
      var sr = Math.max(8000, cleanZero(Math.trunc((sampleRateIn || DEFAULT_SR))));
      var n = (samplesIn ? samplesIn.length : 0);
      var u8 = new Uint8Array((8 + (n * 2)));
      var dv = new DataView(u8.buffer);
      dv.setUint32(0, ((sr) >>> 0), true);
      dv.setUint32(4, ((n) >>> 0), true);
      var peak = 0;
      var wp = 8;
      for (var i = 0; i < n; i++) {
        var s = clampInt16(samplesIn[i]);
        var av = Math.abs(s);
        if ((av > peak)) {
          peak = av;
        }
        var u = ((s < 0) ? (s + 65536) : s);
        u8[wp] = (u & 255);
        u8[(wp + 1)] = ((((u) >>> 0) >>> (8)) & 255);
        wp = (wp + 2);
      }
      return { "pcmBytes": u8, "frames": n, "sampleRate": sr, "peakInt16": peak };
    }

    function unpackInt16MonoBytes(bytesIn) {
      /* @dqf:L601 [= MESH] */
      var u8 = ((bytesIn instanceof Uint8Array) ? bytesIn : new Uint8Array((bytesIn || 0)));
      if ((u8.length < 8)) {
        return { "samples": new Int16Array(0), "sampleRate": DEFAULT_SR, "frames": 0 };
      }
      var sr = (((((u8[0] | (((u8[1]) | 0) << (8))) | (((u8[2]) | 0) << (16))) | (((u8[3]) | 0) << (24)))) >>> 0);
      var rawN = (((((u8[4] | (((u8[5]) | 0) << (8))) | (((u8[6]) | 0) << (16))) | (((u8[7]) | 0) << (24)))) >>> 0);
      var n = Math.min(rawN, cleanZero(Math.trunc(((u8.length - 8)) / 2)));
      var out = new Int16Array(n);
      var rp = 8;
      for (var i = 0; i < n; i++) {
        var u = ((u8[rp] | (((u8[(rp + 1)]) | 0) << (8))) & 65535);
        out[i] = ((u >= 32768) ? (u - 65536) : u);
        rp = (rp + 2);
      }
      return { "samples": out, "sampleRate": sr, "frames": n };
    }

    function fingerprintMicInt16(samplesIn, srIn) {
      /* @dqf:L621 [= MESH] */
      var sr = Math.max(8000, cleanZero(Math.trunc((srIn || DEFAULT_SR))));
      var n = (samplesIn ? samplesIn.length : 0);
      var r65 = ((sr + n) % 65537);
      var r257 = ((sr ^ n) % 257);
      var rawS = Math.max(1, cleanZero(Math.trunc((n) / 131)));
      var stride = (((rawS & 1) === 0) ? (rawS + 1) : rawS);
      var i = 0;
      var _wbCap_2 = (n + 1), _wbCnt_2 = 0;
      while ((i < n)) {
        if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("host_bridge: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
        var v = (((clampInt16(samplesIn[i]) + 32768)) >>> 0);
        r65 = (((r65 * 131) + v) % 65537);
        r257 = ((((r257 * 131) + (v & 255)) + (((v) >>> 0) >>> (8))) % 257);
        i = (i + stride);
      }
      if ((n > 1)) {
        var fnVal = (((clampInt16(samplesIn[(n - 1)]) + 32768)) >>> 0);
        r65 = (((r65 * 131) + fnVal) % 65537);
        r257 = (((r257 * 131) + (fnVal & 255)) % 257);
      }
      return ((((((String(sr) + ":") + String(n)) + ":") + String(r65)) + ":") + String(r257));
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "host.storage",
        kind: "codec",
        requires: [],
        optional: ["wire.lz62_bundle", "wire.lz62"],
        pins: { in: "host_kv_frame", out: "host_kv_frame" },
        doc: {
          summary: "Chiral16-sealed key-value persistence edge (localStorage with file:// & Node Map fallback).",
          in: "{ key, value } JSON-serializable record",
          out: "Chiral16 envelope '#XXXX|<payload>' (decode(key) -> { ok, found, value })",
          rosettaRef: ["KERNEL", "L01", "S23"],
          guards: ["Route all localStorage persistence through host.storage (never raw localStorage in feature bricks); fall back cleanly on file:// or headless Node."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var _optRef_bundleOpt = null;
          function _getOpt_bundleOpt() {
            if (_optRef_bundleOpt !== null) return _optRef_bundleOpt;
            _optRef_bundleOpt = ports.optional("wire.lz62_bundle");
            return _optRef_bundleOpt;
          }
          var bundleOpt = {
            get: _getOpt_bundleOpt,
            get ops() { var p = _getOpt_bundleOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_bundleOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_bundleOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_bundleOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_bundleOpt(); return p ? p.stepRev : null; }
          };
          var _optRef_lzOpt = null;
          function _getOpt_lzOpt() {
            if (_optRef_lzOpt !== null) return _optRef_lzOpt;
            _optRef_lzOpt = ports.optional("wire.lz62");
            return _optRef_lzOpt;
          }
          var lzOpt = {
            get: _getOpt_lzOpt,
            get ops() { var p = _getOpt_lzOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_lzOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_lzOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_lzOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_lzOpt(); return p ? p.stepRev : null; }
          };
          function encodeKv(spec) {
            /* @dqf:L680 [= MESH] */
            if ((((!spec) || ((typeof (spec.key)) !== "string")) || (!spec.key))) {
              throw new Error("host.storage.encode requires non-empty string 'key'.");
            }
            var val = ((spec.value === undefined) ? null : spec.value);
            var jsonVal = JSON.stringify(val);
            var tag16 = computeHostChiral16(jsonVal);
            var bp = bundleOpt.get();
            var packedPayload = ((bp && ((typeof (bp.encode)) === "function")) ? bp.encode(val) : null);
            var envelopeObj = { "v": 1, "key": spec.key, "tag16": tag16, "lz62": (packedPayload !== null), "payload": ((packedPayload !== null) ? packedPayload : val) };
            var rawEnvelope = JSON.stringify(envelopeObj);
            rawStorageWrite(spec.key, rawEnvelope);
            return { "key": spec.key, "tag16": tag16, "raw": rawEnvelope };
          }
          function decodeKv(keyOrPacket) {
            /* @dqf:L703 [= MESH] */
            var key = "";
            var raw = null;
            if (((typeof (keyOrPacket)) === "string")) {
              key = keyOrPacket;
              raw = rawStorageRead(key);
            } else if ((keyOrPacket && ((typeof (keyOrPacket)) === "object"))) {
              key = String((keyOrPacket.key || ""));
              raw = (((typeof (keyOrPacket.raw)) === "string") ? keyOrPacket.raw : rawStorageRead(key));
            }
            if (((raw === null) || (raw === undefined))) {
              return { "key": key, "value": null, "tag16": 0, "found": false };
            }
            var env = null;
            var parseOk = true;
            try {
              env = JSON.parse(raw);
            } catch (_e) {
              parseOk = false;
            }
            if ((!parseOk)) {
              return { "key": key, "value": raw, "tag16": computeHostChiral16(JSON.stringify(raw)), "legacy": true };
            }
            if (((((!env) || ((typeof (env)) !== "object")) || (env.v !== 1)) || (env.tag16 === undefined))) {
              return { "key": key, "value": env, "tag16": computeHostChiral16(JSON.stringify(env)), "legacy": true };
            }
            var bp = bundleOpt.get();
            var recovered = (((env.lz62 && bp) && ((typeof (bp.decode)) === "function")) ? bp.decode(env.payload) : env.payload);
            var expTag = computeHostChiral16(JSON.stringify(recovered));
            if ((((env.tag16) >>> 0) !== expTag)) {
              throw new Error((("host.storage: Chiral16 integrity mismatch on key '" + key) + "'."));
            }
            return { "key": (env.key || key), "value": recovered };
          }
          function setKv(key, value) {
            /* @dqf:L740 [= MESH] */
            return encodeKv({ "key": key, "value": value });
          }
          function getKv(key, fallbackVal) {
            /* @dqf:L746 [= MESH] */
            try {
              var res = decodeKv(key);
              if ((res && (res.found === false))) {
                return ((fallbackVal !== undefined) ? fallbackVal : null);
              }
              return res.value;
            } catch (_e) {
              return ((fallbackVal !== undefined) ? fallbackVal : null);
            }
          }
          function writeUrlHash(rigVal, optParamName, optDryRun) {
            /* @dqf:L760 [= MESH] */
            var pName = sanitizeParamName(optParamName);
            var jsonStr = JSON.stringify(((rigVal === undefined) ? null : rigVal));
            var tag16 = computeHostChiral16(jsonStr);
            var tagHex = (tag16).toString(16).toUpperCase().padStart(4, "0");
            var lp = lzOpt.get();
            var isLz = Boolean((lp && ((typeof (lp.encode)) === "function")));
            var bodyStr = (isLz ? ("L:" + lp.encode(jsonStr)) : ("J:" + jsonStr));
            var token = ((tagHex + "|") + bodyStr);
            var nextHash = ((("#" + pName) + "=") + encodeURIComponent(token));
            if ((!optDryRun)) {
              memUrlHash = nextHash;
              var nowMs = hostNowMs();
              if ((((nowMs - lastHashWriteMs) >= 80) || (lastHashWriteMs === 0))) {
                lastHashWriteMs = nowMs;
                hostHistoryReplaceHash(nextHash);
              }
            }
            return { "hash": nextHash, "tag16": tag16, "lz62": isLz };
          }
          function readUrlHash(optParamName, optRawHash) {
            /* @dqf:L783 [= MESH] */
            var pName = sanitizeParamName(optParamName);
            var rawH = (((typeof (optRawHash)) === "string") ? optRawHash : hostReadWindowHash(memUrlHash));
            if (((!rawH) || (rawH.length < 3))) {
              return { "found": false, "value": null, "tag16": 0 };
            }
            var body = ((rawH.charAt(0) === "#") ? rawH.slice(1) : rawH);
            var parts = body.split("&");
            var prefix = (pName + "=");
            var encodedTok = "";
            for (var i = 0; i < parts.length; i++) {
              if ((parts[i].indexOf(prefix) === 0)) {
                encodedTok = parts[i].slice(prefix.length);
                break;
              }
            }
            if ((!encodedTok)) {
              return { "found": false, "value": null, "tag16": 0 };
            }
            var tok = decodeURIComponent(encodedTok);
            var barIdx = tok.indexOf("|");
            if ((barIdx !== 4)) {
              throw new Error("host.storage.readUrlHash: malformed Chiral16 hash envelope.");
            }
            var gotTag = ((parseInt(tok.slice(0, 4), 16)) >>> 0);
            var paySpec = tok.slice(5);
            var jsonOut = "";
            if ((paySpec.indexOf("L:") === 0)) {
              var lp = lzOpt.get();
              if (((!lp) || ((typeof (lp.decode)) !== "function"))) {
                throw new Error("host.storage.readUrlHash: wire.lz62 required to unpack L: hash.");
              }
              jsonOut = lp.decode(paySpec.slice(2));
            } else if ((paySpec.indexOf("J:") === 0)) {
              jsonOut = paySpec.slice(2);
            } else {
              throw new Error("host.storage.readUrlHash: unknown hash payload mode.");
            }
            if ((computeHostChiral16(jsonOut) !== gotTag)) {
              throw new Error("host.storage.readUrlHash: Chiral16 integrity mismatch on URL hash.");
            }
            return { "found": true, "value": JSON.parse(jsonOut), "tag16": gotTag };
          }
          function skinCurSkin(c) {
            /* @dqf:L830 [= MESH] */
            if ((c.ctrl && ((typeof (c.ctrl.getSkin)) === "function"))) {
              return c.ctrl.getSkin();
            }
            var getFn = c.cfg.getSkin;
            return (((typeof (getFn)) === "function") ? getFn() : "rosetta");
          }
          function skinApplyToDomCtx(c, rootEl) {
            /* @dqf:L840 [= MESH] */
            var activeSkin = skinCurSkin(c);
            if ((!hostHasDocument())) {
              return activeSkin;
            }
            var scope = hostGetDocumentScope(rootEl);
            hostSetBodyAttr("data-dqf-skin", activeSkin);
            if ((scope && ((typeof (scope.querySelectorAll)) === "function"))) {
              var termNodes = scope.querySelectorAll("[data-dqf-term]");
              var resTermFn = c.cfg.resolveTerm;
              for (var i = 0; i < termNodes.length; i++) {
                var tk = termNodes[i].getAttribute("data-dqf-term");
                if ((tk && ((typeof (resTermFn)) === "function"))) {
                  var tv = resTermFn(tk, activeSkin);
                  if (((tv !== null) && (tv !== undefined))) {
                    termNodes[i].textContent = tv;
                  }
                }
              }
              var opNodes = scope.querySelectorAll("[data-dqf-op]");
              var resOpFn = c.cfg.resolveOp;
              for (var j = 0; j < opNodes.length; j++) {
                var opAttr = cleanZero(Math.trunc((Number((opNodes[j].getAttribute("data-dqf-op") || "0")) || 0)));
                var subAttr = opNodes[j].getAttribute("data-dqf-sub");
                if ((((opAttr >= 1) && (opAttr <= 15)) && ((typeof (resOpFn)) === "function"))) {
                  opNodes[j].textContent = resOpFn(opAttr, subAttr, activeSkin);
                }
              }
            }
            if ((c.cfg.selectEl && (c.cfg.selectEl.value !== activeSkin))) {
              c.cfg.selectEl.value = activeSkin;
            }
            var shortFn = c.cfg.getShort;
            if ((c.cfg.badgeEl && ((typeof (shortFn)) === "function"))) {
              c.cfg.badgeEl.textContent = ("Skin: " + shortFn(activeSkin));
            }
            return activeSkin;
          }
          function onSkinSelectChange(frameIn) {
            /* @dqf:L881 [= MESH] */
            var c = (this);
            var selVal = (c.cfg.selectEl ? c.cfg.selectEl.value : "rosetta");
            if ((c.ctrl && ((typeof (c.ctrl.setSkin)) === "function"))) {
              c.ctrl.setSkin(selVal, false);
            } else if (((typeof (c.cfg.onSelect)) === "function")) {
              var fn = c.cfg.onSelect;
              fn(selVal);
            }
          }
          function onSkinBadgeClick(frameIn) {
            /* @dqf:L894 [= MESH] */
            var c = (this);
            if ((c.ctrl && ((typeof (c.ctrl.cycle)) === "function"))) {
              c.ctrl.cycle();
            } else if (((typeof (c.cfg.onCycle)) === "function")) {
              var fn = c.cfg.onCycle;
              fn();
            }
          }
          function onSkinWindowKey(e) {
            /* @dqf:L906 [= MESH] */
            var c = (this);
            if ((((!e.altKey) || e.ctrlKey) || e.metaKey)) {
              return;
            }
            if ((String((e.key || "")).toLowerCase() === c.targetKey)) {
              e.preventDefault();
              if ((c.ctrl && ((typeof (c.ctrl.cycle)) === "function"))) {
                c.ctrl.cycle();
              } else if (((typeof (c.cfg.onCycle)) === "function")) {
                var fn = c.cfg.onCycle;
                fn();
              }
            }
          }
          function skinMethodApplyToDom(rootEl) {
            /* @dqf:L924 [= MESH] */
            return skinApplyToDomCtx((this)._ctx, rootEl);
          }
          function skinMethodUnbind(frameIn) {
            /* @dqf:L930 [= MESH] */
            var c = (this)._ctx;
            if (c.keyHandler) {
              hostRemoveWindowKeyListener(c.keyHandler);
              c.keyHandler = null;
            }
          }
          function mountSkinDomAdapter(specIn) {
            /* @dqf:L940 [= MESH] */
            var cfg = (specIn || {});
            var ctx = { "cfg": cfg, "ctrl": (cfg.ctrl || null), "targetKey": String((cfg.shortcutKey || "s")).toLowerCase(), "keyHandler": null };
            if ((cfg.selectEl && ((typeof (cfg.selectEl.addEventListener)) === "function"))) {
              if ((((cfg.populateSelect !== false) && hostHasDocument()) && Array.isArray(cfg.options))) {
                var _wbCap_1 = 256, _wbCnt_1 = 0;
                while (Boolean(cfg.selectEl.firstChild)) {
                  if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("host.storage: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
                  cfg.selectEl.removeChild(cfg.selectEl.firstChild);
                }
                for (var si = 0; si < cfg.options.length; si++) {
                  var oRec = cfg.options[si];
                  var opt = hostCreateOptionEl(oRec.id, oRec.label);
                  if (opt) {
                    cfg.selectEl.appendChild(opt);
                  }
                }
                cfg.selectEl.value = skinCurSkin(ctx);
              }
              cfg.selectEl.addEventListener("change", onSkinSelectChange.bind(ctx));
            }
            if ((cfg.badgeEl && ((typeof (cfg.badgeEl.addEventListener)) === "function"))) {
              cfg.badgeEl.addEventListener("click", onSkinBadgeClick.bind(ctx));
            }
            if ((cfg.shortcutKey !== false)) {
              var kh = onSkinWindowKey.bind(ctx);
              if ((hostAddWindowKeyListener(kh) === 1)) {
                ctx.keyHandler = kh;
              }
            }
            return { "_ctx": ctx, "applyToDom": skinMethodApplyToDom, "unbind": skinMethodUnbind };
          }
          var memUrlHash = "";
          var lastHashWriteMs = 0;
          function verifyCompiledBrick() {
            var k = "__dqf_host_storage_selfcheck__";
            var sample = { "skin": "ece", "taps": [5858, 2426, 1005, 711], "pair": [24, 17] };
            var pkt = encodeKv({ "key": k, "value": sample });
            var dec = decodeKv(pkt);
            var tamperCaught = false;
            try {
              var badObj = JSON.parse(pkt.raw);
              badObj.tag16 = (((badObj.tag16 ^ 1)) >>> 0);
              decodeKv({ "key": k, "raw": JSON.stringify(badObj) });
            } catch (_e) {
              tamperCaught = true;
            }
            rawStorageRemove(k);
            var miss = decodeKv(k);
            var hPkt = writeUrlHash({ "skin": "music", "slots": ["AX1528028C0", "PG170489A4B"] }, "dqf", true);
            var hDec = readUrlHash("dqf", hPkt.hash);
            var hashTamperCaught = false;
            try {
              var flipCh = ((hPkt.hash.indexOf("#dqf=0") === 0) ? ("#dqf=1" + hPkt.hash.slice(6)) : ("#dqf=0" + hPkt.hash.slice(6)));
              readUrlHash("dqf", flipCh);
            } catch (_e2) {
              hashTamperCaught = true;
            }
            memUrlHash = "";
            return Boolean((((((((tamperCaught && hashTamperCaught) && (hDec.found === true)) && hDec.value) && (hDec.value.skin === "music")) && (miss.found === false)) && (dec.key === k)) && (JSON.stringify(dec.value) === JSON.stringify(sample))));
            return true;
          }
          var _opsObj = {
            set: setKv,
            get: getKv,
            writeUrlHash: writeUrlHash,
            readUrlHash: readUrlHash,
            mountSkinDomAdapter: mountSkinDomAdapter,
            computeTag16: computeHostChiral16,
            remove: rawStorageRemove,
            drawEntropyU32: drawHardwareEntropyU32
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeKv,
            decode: decodeKv,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_host_bridge);
      if (!Object.prototype.hasOwnProperty.call(DQF, "host") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("host", {});
      if (DQF["host"]) DQF["host"]["storage"] = _registeredBrick;
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "host.clipboard",
        kind: "codec",
        requires: [],
        pins: { in: "utf8_text", out: "utf8_text" },
        doc: {
          summary: "Platform clipboard edge adapter with headless dryRun support.",
          in: "string text (or { text, dryRun })",
          out: "{ ok, length, tag16 } receipt (decode() -> last copied string)",
          rosettaRef: ["KERNEL"],
          guards: ["Verify Chiral16 tag16 on decode and pass { dryRun: true } inside headless verify() tests."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          function encodeClip(textIn, opts) {
            /* @dqf:L1044 [= MESH] */
            var txt = String((((textIn === undefined) || (textIn === null)) ? "" : textIn));
            var dryRun = Boolean((opts && opts.dryRun));
            lastClipText = txt;
            if ((!dryRun)) {
              hostWriteClipboard(txt, hostNoop);
            }
            return { "text": txt, "tag16": computeHostChiral16(txt), "byteLen": utf8Bytes(txt).length };
          }
          function decodeClip(packet) {
            /* @dqf:L1056 [= MESH] */
            if (((!packet) || ((typeof (packet.text)) !== "string"))) {
              throw new Error("host.clipboard.decode requires sealed clipboard packet.");
            }
            if ((((packet.tag16) >>> 0) !== computeHostChiral16(packet.text))) {
              throw new Error("host.clipboard: Chiral16 mismatch.");
            }
            return packet.text;
          }
          function lastClip(frameIn) {
            /* @dqf:L1068 [= MESH] */
            return lastClipText;
          }
          function verifyCompiledBrick() {
            var prev = lastClipText;
            var p = encodeClip("[ @ (1,0) -> # @ (0,0) . ]", { "dryRun": true });
            var back = decodeClip(p);
            lastClipText = prev;
            return (back === "[ @ (1,0) -> # @ (0,0) . ]");
            return true;
          }
          var _opsObj = {
            copy: encodeClip,
            last: lastClip
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeClip,
            decode: decodeClip,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_host_bridge);
      if (!Object.prototype.hasOwnProperty.call(DQF, "host") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("host", {});
      if (DQF["host"]) DQF["host"]["clipboard"] = _registeredBrick;
    })();

    (function registerCartridgeScope_2() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "host.file_io",
        kind: "codec",
        requires: [],
        pins: { in: "file_blob_spec", out: "file_blob_spec" },
        doc: {
          summary: "Offline Blob download & byte-envelope file edge adapter.",
          in: "{ filename, content, mimeType, dryRun }",
          out: "{ ok, filename, byteLength, tag16 } file receipt",
          rosettaRef: ["KERNEL"],
          guards: ["Encapsulate Blob/URL.createObjectURL strictly inside host.file_io with headless dryRun verification."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          function encodeFile(spec) {
            /* @dqf:L1107 [= MESH] */
            if ((((!spec) || ((typeof (spec.filename)) !== "string")) || (!spec.filename))) {
              throw new Error("host.file_io.encode requires 'filename'.");
            }
            var mime = String((spec.mime || "text/plain;charset=utf-8"));
            var content = String(((spec.content === undefined) ? "" : spec.content));
            return { "filename": spec.filename, "mime": mime, "content": content, "tag16": computeHostChiral16(((spec.filename + "\n") + content)), "byteLen": utf8Bytes(content).length };
          }
          function decodeFile(pkt) {
            /* @dqf:L1124 [= MESH] */
            if ((((!pkt) || ((typeof (pkt.filename)) !== "string")) || ((typeof (pkt.content)) !== "string"))) {
              throw new Error("host.file_io.decode requires file envelope.");
            }
            var exp = computeHostChiral16(((pkt.filename + "\n") + pkt.content));
            if ((((pkt.tag16) >>> 0) !== exp)) {
              throw new Error("host.file_io: Chiral16 file integrity mismatch.");
            }
            return { "filename": pkt.filename, "mime": pkt.mime, "content": pkt.content };
          }
          function onDelayedRevokeUrl(frameIn) {
            /* @dqf:L1137 [= MESH] */
            hostRevokeBlobUrl((this).url);
          }
          function triggerDownload(filename, mime, contentOrBytes) {
            /* @dqf:L1143 [= MESH] */
            if ((!hostHasDocument())) {
              return false;
            }
            var url = hostCreateBlobUrl(contentOrBytes, (mime || "application/octet-stream"));
            if ((!url)) {
              return false;
            }
            var ok = hostClickDownloadLink(url, filename);
            hostSetTimeout(onDelayedRevokeUrl.bind({ "url": url }), 250);
            return ok;
          }
          function onFileReaderTextDone(frameIn) {
            /* @dqf:L1158 [= MESH] */
            var job = (this);
            var cbFn = job.cb;
            if (((typeof (cbFn)) === "function")) {
              cbFn(String((job.rdr.result || "")), job.name);
            }
          }
          function onFileReaderBytesDone(frameIn) {
            /* @dqf:L1168 [= MESH] */
            var job = (this);
            var cbFn = job.cb;
            if (((typeof (cbFn)) === "function")) {
              var u8 = (job.rdr.result ? new Uint8Array(job.rdr.result) : new Uint8Array(0));
              cbFn(u8, job.name);
            }
          }
          function readInputFile(fileObj, cb) {
            /* @dqf:L1179 [= MESH] */
            if ((!fileObj)) {
              return false;
            }
            var rdr = hostNewFileReader();
            if ((!rdr)) {
              return false;
            }
            rdr.onload = onFileReaderTextDone.bind({ "rdr": rdr, "cb": cb, "name": (fileObj.name || "file") });
            rdr.readAsText(fileObj);
            return true;
          }
          function readInputBytes(fileObj, cb) {
            /* @dqf:L1190 [= MESH] */
            if ((!fileObj)) {
              return false;
            }
            var rdr = hostNewFileReader();
            if ((!rdr)) {
              return false;
            }
            rdr.onload = onFileReaderBytesDone.bind({ "rdr": rdr, "cb": cb, "name": (fileObj.name || "file.mid") });
            rdr.readAsArrayBuffer(fileObj);
            return true;
          }
          function createWorkerUrl(jsSource) {
            /* @dqf:L1201 [= MESH] */
            return hostCreateBlobUrl(String((jsSource || "")), "application/javascript");
          }
          function revokeWorkerUrl(url) {
            /* @dqf:L1207 [= MESH] */
            return hostRevokeBlobUrl(url);
          }
          function openMailto(specIn) {
            /* @dqf:L1213 [= MESH] */
            var sp = (specIn || {});
            var toAddr = sanitizeMailAddr(sp.to);
            var subj = sanitizeMailSubj(sp.subject);
            var rawBody = String(((sp.body === undefined) ? "" : sp.body));
            var maxChars = Math.max(240, cleanZero(Math.trunc((sp.maxBodyChars || 1750))));
            var clipped = ((rawBody.length > maxChars) ? (rawBody.slice(0, maxChars) + "\n...[full packet copied to clipboard]") : rawBody);
            var uri = ((((("mailto:" + encodeURIComponent(toAddr)) + "?subject=") + encodeURIComponent(subj)) + "&body=") + encodeURIComponent(clipped));
            var dry = Boolean(sp.dryRun);
            if ((!dry)) {
              hostSetWindowHref(uri);
            }
            return { "ok": true, "uriLength": uri.length, "truncated": (rawBody.length > maxChars), "tag16": computeHostChiral16(((subj + "\n") + rawBody)) };
          }
          function onShareFallbackDownload(frameIn) {
            /* @dqf:L1237 [= MESH] */
            var job = (this);
            triggerDownload(job.fname, job.mime, job.text);
          }
          function shareOrDownloadText(specIn) {
            /* @dqf:L1244 [= MESH] */
            var sp = (specIn || {});
            var fname = String((sp.filename || "dqf_feedback.txt"));
            var title = String((sp.title || fname));
            var text = String(((sp.text === undefined) ? "" : sp.text));
            var mime = String((sp.mime || "text/plain;charset=utf-8"));
            var dry = Boolean(sp.dryRun);
            var tag = computeHostChiral16(((fname + "\n") + text));
            if (dry) {
              return { "ok": true, "mode": "dry_run", "filename": fname, "byteLen": utf8Bytes(text).length, "tag16": tag };
            }
            var fbFn = onShareFallbackDownload.bind({ "fname": fname, "mime": mime, "text": text });
            if (hostTryNavigatorShare(title, text, fbFn)) {
              return { "ok": true, "mode": "web_share", "filename": fname, "byteLen": utf8Bytes(text).length, "tag16": tag };
            }
            var dlOk = triggerDownload(fname, mime, text);
            return { "ok": dlOk, "mode": "download", "filename": fname, "byteLen": utf8Bytes(text).length, "tag16": tag };
          }
          function onFetchTextDone(txt) {
            /* @dqf:L1265 [= MESH] */
            var job = (this);
            var okFn = job.onTextCb;
            if (((typeof (okFn)) === "function")) {
              okFn(String((txt || "")), job.optCtx);
            }
          }
          function onFetchFailed(frameIn) {
            /* @dqf:L1275 [= MESH] */
            var job = (this);
            var failFn = job.onFailCb;
            if (((typeof (failFn)) === "function")) {
              failFn(job.optCtx);
            }
          }
          function onFetchResp(resp) {
            /* @dqf:L1285 [= MESH] */
            var job = (this);
            if (((!resp) || (!resp.ok))) {
              throw new Error(("HTTP " + String((resp ? resp.status : 0))));
            }
            resp.text().then(onFetchTextDone.bind(job)).catch(onFetchFailed.bind(job));
          }
          function fetchOfflineText(urlIn, onTextCb, onFailCb, optCtx) {
            /* @dqf:L1295 [= MESH] */
            if (((!urlIn) || (!hostCanFetchHttp()))) {
              return false;
            }
            var job = { "onTextCb": onTextCb, "onFailCb": onFailCb, "optCtx": optCtx };
            return hostFetchStart(String(urlIn), onFetchResp.bind(job), onFetchFailed.bind(job));
          }
          function isCsvInputTarget(el) {
            /* @dqf:L1306 [= MESH] */
            var tag = ((el && el.tagName) ? String(el.tagName).toLowerCase() : "");
            return (((tag === "input") || (tag === "textarea")) || (tag === "select"));
          }
          function csvRunApply(c, txt, srcName) {
            /* @dqf:L1313 [= MESH] */
            if ((c.ctrl && ((typeof (c.ctrl.loadText)) === "function"))) {
              c.ctrl.loadText(txt, srcName);
            } else if (((typeof (c.cfg.onApplyText)) === "function")) {
              var fn = c.cfg.onApplyText;
              fn(txt, srcName);
            }
          }
          function csvRunExport(c) {
            /* @dqf:L1324 [= MESH] */
            if ((c.ctrl && ((typeof (c.ctrl.exportCsv)) === "function"))) {
              c.ctrl.exportCsv();
            } else if (((typeof (c.cfg.onExportCsv)) === "function")) {
              var fn = c.cfg.onExportCsv;
              fn();
            }
          }
          function csvRunCopyTsv(c) {
            /* @dqf:L1335 [= MESH] */
            if ((c.ctrl && ((typeof (c.ctrl.copyTsv)) === "function"))) {
              c.ctrl.copyTsv();
            } else if (((typeof (c.cfg.onCopyTsv)) === "function")) {
              var fn = c.cfg.onCopyTsv;
              fn();
            }
          }
          function onCsvOpenClick(frameIn) {
            /* @dqf:L1346 [= MESH] */
            var c = (this);
            if ((c.cfg.fileInputEl && ((typeof (c.cfg.fileInputEl.click)) === "function"))) {
              c.cfg.fileInputEl.click();
            }
          }
          function onCsvFileLoaded(txt, name) {
            /* @dqf:L1355 [= MESH] */
            var job = (this);
            if (job.inputEl) {
              job.inputEl.value = "";
            }
            csvRunApply(job.ctx, txt, name);
          }
          function onCsvFileInputChange(ev) {
            /* @dqf:L1365 [= MESH] */
            var c = (this);
            var f = (((ev && ev.target) && ev.target.files) ? ev.target.files[0] : null);
            if ((!f)) {
              return;
            }
            readInputFile(f, onCsvFileLoaded.bind({ "ctx": c, "inputEl": ev.target }));
          }
          function onCsvPasteClick(frameIn) {
            /* @dqf:L1374 [= MESH] */
            var c = (this);
            csvRunApply(c, c.cfg.pasteTextareaEl.value, "paste");
          }
          function onCsvExportClick(frameIn) {
            /* @dqf:L1381 [= MESH] */
            csvRunExport((this));
          }
          function onCsvTsvClick(frameIn) {
            /* @dqf:L1385 [= MESH] */
            csvRunCopyTsv((this));
          }
          function onCsvWindowKey(e) {
            /* @dqf:L1389 [= MESH] */
            var c = (this);
            if (((((!e.altKey) || e.ctrlKey) || e.metaKey) || isCsvInputTarget(e.target))) {
              return;
            }
            var k = String((e.key || "")).toLowerCase();
            if ((k === "o")) {
              e.preventDefault();
              if ((c.cfg.fileInputEl && ((typeof (c.cfg.fileInputEl.click)) === "function"))) {
                c.cfg.fileInputEl.click();
              }
            } else if ((k === "e")) {
              e.preventDefault();
              csvRunExport(c);
            } else if ((k === "c")) {
              e.preventDefault();
              csvRunCopyTsv(c);
            }
          }
          function csvMethodSetBadgeText(txt) {
            /* @dqf:L1411 [= MESH] */
            var c = (this)._ctx;
            if (c.cfg.statusBadgeEl) {
              c.cfg.statusBadgeEl.textContent = String((txt || ""));
            }
          }
          function csvMethodUnbind(frameIn) {
            /* @dqf:L1420 [= MESH] */
            var c = (this)._ctx;
            if (c.onKey) {
              hostRemoveWindowKeyListener(c.onKey);
              c.onKey = null;
            }
          }
          function mountCsvIoDomAdapter(specIn) {
            /* @dqf:L1430 [= MESH] */
            var cfg = (specIn || {});
            var ctx = { "cfg": cfg, "ctrl": (cfg.ctrl || null), "onKey": null };
            if ((cfg.openButtonEl && cfg.openButtonEl.addEventListener)) {
              cfg.openButtonEl.addEventListener("click", onCsvOpenClick.bind(ctx));
            }
            if ((cfg.fileInputEl && cfg.fileInputEl.addEventListener)) {
              cfg.fileInputEl.addEventListener("change", onCsvFileInputChange.bind(ctx));
            }
            if (((cfg.pasteApplyBtnEl && cfg.pasteTextareaEl) && cfg.pasteApplyBtnEl.addEventListener)) {
              cfg.pasteApplyBtnEl.addEventListener("click", onCsvPasteClick.bind(ctx));
            }
            if ((cfg.exportButtonEl && cfg.exportButtonEl.addEventListener)) {
              cfg.exportButtonEl.addEventListener("click", onCsvExportClick.bind(ctx));
            }
            if ((cfg.tsvButtonEl && cfg.tsvButtonEl.addEventListener)) {
              cfg.tsvButtonEl.addEventListener("click", onCsvTsvClick.bind(ctx));
            }
            if ((cfg.enableShortcuts !== false)) {
              var kh = onCsvWindowKey.bind(ctx);
              if ((hostAddWindowKeyListener(kh) === 1)) {
                ctx.onKey = kh;
              }
            }
            var wrap = { "_ctx": ctx };
            return { "_ctx": ctx, "setBadgeText": csvMethodSetBadgeText.bind(wrap), "unbind": csvMethodUnbind.bind(wrap) };
          }
          function verifyCompiledBrick() {
            var env = encodeFile({ "filename": "test.csv", "mime": "text/csv", "content": "A,B\n17,12" });
            var dec = decodeFile(env);
            var mRes = openMailto({ "to": "bryadams706@gmail.com", "subject": "[DQF-IX1-FEEDBACK] Test", "body": "IX1FAAA0000", "dryRun": true });
            var sRes = shareOrDownloadText({ "filename": "ix1.txt", "title": "IX1", "text": "IX1FAAA0000", "dryRun": true });
            return Boolean((((((dec.filename === "test.csv") && (dec.content === "A,B\n17,12")) && mRes.ok) && (mRes.uriLength > 24)) && sRes.ok));
            return true;
          }
          var _opsObj = {
            download: triggerDownload,
            readInputFile: readInputFile,
            readInputBytes: readInputBytes,
            createWorkerUrl: createWorkerUrl,
            revokeWorkerUrl: revokeWorkerUrl,
            openMailto: openMailto,
            shareOrDownloadText: shareOrDownloadText,
            fetchOfflineText: fetchOfflineText,
            mountCsvIoDomAdapter: mountCsvIoDomAdapter
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeFile,
            decode: decodeFile,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_host_bridge);
      if (!Object.prototype.hasOwnProperty.call(DQF, "host") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("host", {});
      if (DQF["host"]) DQF["host"]["fileIo"] = _registeredBrick;
    })();

    (function registerCartridgeScope_3() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "host.pcm_int24",
        kind: "stepper",
        requires: [],
        pins: { in: "pcm_int24_48k", out: "pcm_int24_48k" },
        doc: {
          summary: "Zero-float 48 kHz signed 24-bit stereo RIFF/WAVE audio hardware edge stepper.",
          in: "{ cursor, sampleRate, pcmL: Int32Array, pcmR: Int32Array, play }",
          out: "{ state, receipt: { wavBytes: Uint8Array, tag16 } } (stepRev stops playback & restores int24 PCM)",
          rosettaRef: ["KERNEL", "L01"],
          guards: ["Feed WebAudio via decodeAudioData on 48 kHz 24-bit RIFF/WAVE bytes (0 JS Float32Array buffers) and use odd coprime stride in fingerprintPcmInt24."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          function stopAllInt24(frameIn) {
            /* @dqf:L1509 [= MESH] */
            pcmGeneration = (((pcmGeneration + 1)) >>> 0);
            var _wbCap_1 = 1024, _wbCnt_1 = 0;
            while ((activePcmStreams.length > 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("host.pcm_int24: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var strm = activePcmStreams.pop();
              hostSafeStopObj(strm);
            }
            var _wbCap_2 = 4096, _wbCnt_2 = 0;
            while ((activePcmSources.length > 0)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("host.pcm_int24: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              var node = activePcmSources.pop();
              hostSafeStopObj(node);
            }
            return true;
          }
          function onSlabSourceEnded(frameIn) {
            /* @dqf:L1525 [= MESH] */
            var job = (this);
            var st = job.st;
            var si = st.streamSources.indexOf(job.src);
            if ((si >= 0)) {
              st.streamSources.splice(si, 1);
            }
            var gi = activePcmSources.indexOf(job.src);
            if ((gi >= 0)) {
              activePcmSources.splice(gi, 1);
            }
            if ((job.endFrame > st.completedFrames)) {
              st.completedFrames = job.endFrame;
            }
            var endFn = job.onEndedFn;
            if ((((!st.closed) && (st.myGen === pcmGeneration)) && ((typeof (endFn)) === "function"))) {
              endFn(st.completedFrames);
            }
          }
          function onSlabBufferDecoded(audioBuf) {
            /* @dqf:L1543 [= MESH] */
            var job = (this);
            var st = job.st;
            if ((st.closed || (st.myGen !== pcmGeneration))) {
              return;
            }
            var nowSec = st.ctx.currentTime;
            st.baseTimeSec = hostAudioAnchorBaseSec(nowSec, st.baseTimeSec, st.baseAnchored, job.startFrame, st.sr);
            st.baseAnchored = true;
            var src = st.ctx.createBufferSource();
            src.buffer = audioBuf;
            src.connect(st.ctx.destination);
            st.streamSources.push(src);
            activePcmSources.push(src);
            src.onended = onSlabSourceEnded.bind({ "st": st, "src": src, "endFrame": (job.startFrame + job.nFrames), "onEndedFn": job.onEndedFn });
            hostAudioStartAt(src, st.baseTimeSec, job.startFrame, st.sr);
          }
          function streamMethodScheduledFrames(frameIn) {
            /* @dqf:L1568 [= MESH] */
            return (this)._st.scheduledFrames;
          }
          function streamMethodCompletedFrames(frameIn) {
            /* @dqf:L1571 [= MESH] */
            return (this)._st.completedFrames;
          }
          function streamMethodPushSlabInt24(leftSamples, rightSamples, optOnEndedFn) {
            /* @dqf:L1574 [= MESH] */
            var st = (this)._st;
            if ((((st.closed || (st.myGen !== pcmGeneration)) || (!leftSamples)) || (!leftSamples.length))) {
              return false;
            }
            var nFrames = leftSamples.length;
            var rArr = ((rightSamples && (rightSamples.length === nFrames)) ? rightSamples : leftSamples);
            var packed = encodeWav24StereoBytes(leftSamples, rArr, st.sr);
            var myStartFrame = st.scheduledFrames;
            st.scheduledFrames = (st.scheduledFrames + nFrames);
            if ((!st.ctx)) {
              st.completedFrames = st.scheduledFrames;
              if (((typeof (optOnEndedFn)) === "function")) {
                optOnEndedFn(st.completedFrames);
              }
              return true;
            }
            st.ctx.decodeAudioData(packed.buffer, onSlabBufferDecoded.bind({ "st": st, "startFrame": myStartFrame, "nFrames": nFrames, "onEndedFn": optOnEndedFn }));
            return true;
          }
          function streamMethodQueuedAheadMs(frameIn) {
            /* @dqf:L1601 [= MESH] */
            var st = (this)._st;
            if ((st.closed || (st.scheduledFrames === 0))) {
              return 0;
            }
            if (((!st.ctx) || (!st.baseAnchored))) {
              return truncDivV3(((st.scheduledFrames - st.completedFrames) * 1000), st.sr);
            }
            return hostAudioQueuedAheadMs(st.ctx, st.baseTimeSec, st.scheduledFrames, st.sr);
          }
          function streamMethodPlayedFrames(frameIn) {
            /* @dqf:L1611 [= MESH] */
            var st = (this)._st;
            if (((st.closed || (!st.ctx)) || (!st.baseAnchored))) {
              return st.completedFrames;
            }
            return hostAudioPlayedFrames(st.ctx, st.baseTimeSec, st.scheduledFrames, st.sr);
          }
          function streamMethodStop(frameIn) {
            /* @dqf:L1620 [= MESH] */
            var api = (this);
            var st = api._st;
            if (st.closed) {
              return false;
            }
            st.closed = true;
            var idxMe = activePcmStreams.indexOf(api);
            if ((idxMe >= 0)) {
              activePcmStreams.splice(idxMe, 1);
            }
            var _wbCap_3 = 4096, _wbCnt_3 = 0;
            while ((st.streamSources.length > 0)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("host.pcm_int24: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              var s = st.streamSources.pop();
              var gi = activePcmSources.indexOf(s);
              if ((gi >= 0)) {
                activePcmSources.splice(gi, 1);
              }
              hostSafeStopObj(s);
            }
            return true;
          }
          function createInt24HardwareStream(sampleRateIn) {
            /* @dqf:L1638 [= MESH] */
            var sr = Math.max(8000, cleanZero(Math.trunc((sampleRateIn || DEFAULT_SR))));
            sharedAudioCtx = hostEnsureAudioCtx(sharedAudioCtx);
            var ctx = sharedAudioCtx;
            var st = { "sr": sr, "ctx": ctx, "myGen": pcmGeneration, "baseTimeSec": 0, "baseAnchored": false, "scheduledFrames": 0, "completedFrames": 0, "streamSources": [], "closed": false };
            var streamApi = { "_st": st, "isHeadless": (!ctx), "scheduledFrames": null, "completedFrames": null, "pushSlabInt24": null, "queuedAheadMs": null, "playedFrames": null, "stop": null };
            streamApi.scheduledFrames = streamMethodScheduledFrames.bind(streamApi);
            streamApi.completedFrames = streamMethodCompletedFrames.bind(streamApi);
            streamApi.pushSlabInt24 = streamMethodPushSlabInt24.bind(streamApi);
            streamApi.queuedAheadMs = streamMethodQueuedAheadMs.bind(streamApi);
            streamApi.playedFrames = streamMethodPlayedFrames.bind(streamApi);
            streamApi.stop = streamMethodStop.bind(streamApi);
            activePcmStreams.push(streamApi);
            return streamApi;
          }
          function playHandleStop(frameIn) {
            /* @dqf:L1676 [= MESH] */
            var h = (this);
            h.stopped = true;
            if (h.src) {
              var sNode = h.src;
              h.src = null;
              var sIdx = activePcmSources.indexOf(sNode);
              if ((sIdx >= 0)) {
                activePcmSources.splice(sIdx, 1);
              }
              hostSafeStopObj(sNode);
            }
          }
          function onOneShotSourceEnded(frameIn) {
            /* @dqf:L1690 [= MESH] */
            var job = (this);
            if ((job.handle.src === job.src)) {
              job.handle.src = null;
            }
            var idx = activePcmSources.indexOf(job.src);
            if ((idx >= 0)) {
              activePcmSources.splice(idx, 1);
            }
          }
          function startOneShotDecodedBuffer(job, audioBuf) {
            /* @dqf:L1701 [= MESH] */
            if ((job.handle.stopped || (!sharedAudioCtx))) {
              return;
            }
            var src = sharedAudioCtx.createBufferSource();
            src.buffer = audioBuf;
            if (job.optLoop) {
              src.loop = true;
            }
            src.connect(sharedAudioCtx.destination);
            job.handle.src = src;
            activePcmSources.push(src);
            src.onended = onOneShotSourceEnded.bind({ "handle": job.handle, "src": src });
            src.start();
            var stFn = job.optOnStartFn;
            if (((typeof (stFn)) === "function")) {
              stFn(hostNowMs());
            }
          }
          function onOneShotDecoded(decoded) {
            /* @dqf:L1719 [= MESH] */
            var job = (this);
            if ((job.canCache && (!pcmAudioBufCache[job.cacheKey]))) {
              if ((pcmAudioBufKeys.length >= 48)) {
                var evicted = pcmAudioBufKeys.shift();
                (delete (pcmAudioBufCache)[evicted]);
              }
              pcmAudioBufKeys.push(job.cacheKey);
              pcmAudioBufCache[job.cacheKey] = decoded;
            }
            if (((job.myGen !== pcmGeneration) || job.handle.stopped)) {
              return;
            }
            startOneShotDecodedBuffer(job, decoded);
          }
          function playInt24HardwareEdge(leftSamples, rightSamples, sampleRateIn, optOnStartFn, optLoop) {
            /* @dqf:L1737 [= MESH] */
            if ((((!hostHasAudioCtxCtor()) || (!leftSamples)) || (!leftSamples.length))) {
              return false;
            }
            sharedAudioCtx = hostEnsureAudioCtx(sharedAudioCtx);
            if ((!sharedAudioCtx)) {
              return false;
            }
            var sr = Math.max(8000, cleanZero(Math.trunc((sampleRateIn || DEFAULT_SR))));
            var rArr = ((rightSamples && (rightSamples.length === leftSamples.length)) ? rightSamples : leftSamples);
            var canCache = (leftSamples.length <= 96000);
            var cacheKey = (canCache ? fingerprintPcmInt24(leftSamples, rArr, sr) : "");
            var handle = { "ok": true, "stopped": false, "src": null, "stop": null };
            handle.stop = playHandleStop.bind(handle);
            var job = { "handle": handle, "optOnStartFn": optOnStartFn, "optLoop": Boolean(optLoop), "canCache": canCache, "cacheKey": cacheKey, "myGen": pcmGeneration };
            if ((canCache && pcmAudioBufCache[cacheKey])) {
              startOneShotDecodedBuffer(job, pcmAudioBufCache[cacheKey]);
              return handle;
            }
            var packed = encodeWav24StereoBytes(leftSamples, rArr, sr);
            sharedAudioCtx.decodeAudioData(packed.buffer, onOneShotDecoded.bind(job));
            return handle;
          }
          function stepPcmInt24Fwd(input) {
            /* @dqf:L1775 [= MESH] */
            var cur = cleanZero(Math.trunc(((input && input.cursor) || 0)));
            var sr = cleanZero(Math.trunc(((input && input.sampleRate) || DEFAULT_SR)));
            var lIn = ((input && input.left) ? input.left : new Int32Array(0));
            var rIn = ((input && input.right) ? input.right : lIn);
            var packed = encodeWav24StereoBytes(lIn, rIn, sr);
            return { "state": { "cursor": (cur + packed.frames), "sampleRate": packed.sampleRate, "peakInt24": packed.peakInt24, "wavBytes": packed.wavBytes }, "receipt": { "prevCursor": cur, "sampleRate": packed.sampleRate, "wavBytes": packed.wavBytes } };
          }
          function stepPcmInt24Rev(bundle) {
            /* @dqf:L1798 [= MESH] */
            var rc = bundle.receipt;
            var unpacked = decodeWav24StereoBytes(rc.wavBytes);
            return { "cursor": rc.prevCursor, "sampleRate": rc.sampleRate, "left": unpacked.left, "right": unpacked.right };
          }
          function verifyCompiledBrick() {
            var blkL = Int32Array.from([0, 414200, (-8388607), 8388607]);
            var blkR = Int32Array.from([(-171600), 0, 8388607, (-8388607)]);
            var fp1 = fingerprintPcmInt24(blkL, blkR, 48000);
            var fp2 = fingerprintPcmInt24(blkR, blkL, 48000);
            if (((!fp1) || (fp1 === fp2))) {
              return false;
            }
            var fwd = stepPcmInt24Fwd({ "cursor": 128, "sampleRate": 48000, "left": blkL, "right": blkR });
            if (((fwd.state.cursor !== 132) || (fwd.state.peakInt24 !== 8388607))) {
              return false;
            }
            var rev = stepPcmInt24Rev(fwd);
            if (((rev.cursor !== 128) || (rev.left.length !== 4))) {
              return false;
            }
            for (var i = 0; i < 4; i++) {
              if (((rev.left[i] !== blkL[i]) || (rev.right[i] !== blkR[i]))) {
                return false;
              }
            }
            var strm = createInt24HardwareStream(48000);
            var slabA = new Int32Array(2400);
            var slabB = new Int32Array(2400);
            slabA[0] = 320000;
            slabB[2399] = (-320000);
            if (((!strm.pushSlabInt24(slabA, slabB, null)) || (!strm.pushSlabInt24(slabB, slabA, null)))) {
              return false;
            }
            if ((strm.scheduledFrames() !== 4800)) {
              return false;
            }
            strm.stop();
            return true;
            return true;
          }
          var _opsObj = {
            stopAll: stopAllInt24,
            createInt24Stream: createInt24HardwareStream,
            playInt24: playInt24HardwareEdge,
            INT24_MAX: INT24_MAX,
            SAMPLE_RATE: DEFAULT_SR,
            clampInt24: clampInt24,
            encodeWav24Bytes: encodeWav24StereoBytes,
            decodeWav24Bytes: decodeWav24StereoBytes,
            fingerprintPcm: fingerprintPcmInt24
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepPcmInt24Fwd,
            stepRev: stepPcmInt24Rev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_host_bridge);
      if (!Object.prototype.hasOwnProperty.call(DQF, "host") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("host", {});
      if (DQF["host"]) DQF["host"]["pcmInt24"] = _registeredBrick;
    })();

    (function registerCartridgeScope_4() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "host.mic_int16",
        kind: "stepper",
        requires: [],
        pins: { in: "pcm_int16_48k", out: "pcm_int16_48k" },
        doc: {
          summary: "Zero-float 48 kHz signed 16-bit mono microphone hardware capture edge stepper.",
          in: "{ cursor, sampleRate, samples: Int16Array }",
          out: "{ state, receipt: { pcmBytes: Uint8Array } } (stepRev restores exact Int16Array mic slab)",
          rosettaRef: ["KERNEL", "S20"],
          guards: ["Quantize WebAudio microphone input once at the host.mic_int16 boundary via Math.trunc(sample * 32767) into Int16Array so downstream SISO bricks see 0 floats."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          function dryMicStopTrue(frameIn) {
            /* @dqf:L1868 [= MESH] */
            return true;
          }
          function dryMicStopFalse(frameIn) {
            /* @dqf:L1871 [= MESH] */
            return false;
          }
          function stopAllMicStreams(frameIn) {
            /* @dqf:L1875 [= MESH] */
            var _wbCap_1 = 256, _wbCnt_1 = 0;
            while ((activeMicSessions.length > 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("host.mic_int16: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var sess = activeMicSessions.pop();
              hostSafeStopObj(sess);
            }
            return true;
          }
          function micSessionIsActive(frameIn) {
            /* @dqf:L1885 [= MESH] */
            return (!(this)._ms.closed);
          }
          function micSessionStop(frameIn) {
            /* @dqf:L1889 [= MESH] */
            var handle = (this);
            var ms = handle._ms;
            if (ms.closed) {
              return false;
            }
            ms.closed = true;
            var idx = activeMicSessions.indexOf(handle);
            if ((idx >= 0)) {
              activeMicSessions.splice(idx, 1);
            }
            if (ms.procNode) {
              hostSafeDisconnectObj(ms.procNode, true);
              ms.procNode = null;
            }
            if (ms.srcNode) {
              hostSafeDisconnectObj(ms.srcNode, false);
              ms.srcNode = null;
            }
            if (ms.muteGain) {
              hostSafeDisconnectObj(ms.muteGain, false);
              ms.muteGain = null;
            }
            if ((ms.mediaStream && ((typeof (ms.mediaStream.getTracks)) === "function"))) {
              var trks = ms.mediaStream.getTracks();
              for (var t = 0; t < trks.length; t++) {
                hostSafeStopObj(trks[t]);
              }
            }
            ms.mediaStream = null;
            var stFn = ms.onState;
            if (((typeof (stFn)) === "function")) {
              stFn({ "ok": true, "status": "stopped" });
            }
            return true;
          }
          function onMicAudioProcess(ev) {
            /* @dqf:L1924 [= MESH] */
            var ms = (this);
            var slabFn = ms.onSlab;
            if ((ms.closed || ((typeof (slabFn)) !== "function"))) {
              return;
            }
            var ch0 = ev.inputBuffer.getChannelData(0);
            var len = ch0.length;
            var slab16 = new Int16Array(len);
            var pk = 0;
            var sumA = 0;
            for (var k = 0; k < len; k++) {
              var q = clampInt16(hostQuantizeAudioSample16(ch0, k));
              slab16[k] = q;
              var aq = Math.abs(q);
              if ((aq > pk)) {
                pk = aq;
              }
              sumA = (sumA + aq);
            }
            ms.frameCursor = (ms.frameCursor + len);
            slabFn({ "slab16": slab16, "sampleRate": ms.srActual, "frameCursor": ms.frameCursor, "peak16": pk, "meanAbs16": ((len > 0) ? truncDivV3(sumA, len) : 0) });
          }
          function onMicStreamReady(stream) {
            /* @dqf:L1954 [= MESH] */
            var ms = (this);
            if (ms.closed) {
              var tEarly = stream.getTracks();
              for (var e = 0; e < tEarly.length; e++) {
                hostSafeStopObj(tEarly[e]);
              }
              return;
            }
            ms.mediaStream = stream;
            sharedAudioCtx = hostEnsureAudioCtx(sharedAudioCtx);
            var ctx = sharedAudioCtx;
            if ((!ctx)) {
              ms.handle.stop();
              return;
            }
            ms.srActual = Math.max(8000, cleanZero(Math.trunc((ctx.sampleRate || DEFAULT_SR))));
            ms.srcNode = ctx.createMediaStreamSource(stream);
            ms.procNode = ctx.createScriptProcessor(ms.slabFrames, 1, 1);
            ms.muteGain = ctx.createGain();
            ms.muteGain.gain.value = 0;
            ms.procNode.onaudioprocess = onMicAudioProcess.bind(ms);
            ms.srcNode.connect(ms.procNode);
            ms.procNode.connect(ms.muteGain);
            ms.muteGain.connect(ctx.destination);
            var stFn = ms.onState;
            if (((typeof (stFn)) === "function")) {
              stFn({ "ok": true, "status": "listening", "sampleRate": ms.srActual, "slabFrames": ms.slabFrames });
            }
          }
          function onMicStreamDenied(err) {
            /* @dqf:L1987 [= MESH] */
            var ms = (this);
            ms.closed = true;
            var idxE = activeMicSessions.indexOf(ms.handle);
            if ((idxE >= 0)) {
              activeMicSessions.splice(idxE, 1);
            }
            var stFn = ms.onState;
            if (((typeof (stFn)) === "function")) {
              stFn({ "ok": false, "status": "denied", "reason": String(((err && err.message) || "Mic permission declined")) });
            }
          }
          function openMicStreamHardwareEdge(optsIn) {
            /* @dqf:L2000 [= MESH] */
            var o = (optsIn || {});
            var slabFrames = ((((o.slabFrames === 1024) || (o.slabFrames === 2048)) || (o.slabFrames === 4096)) ? o.slabFrames : 2048);
            var onSlab = (((typeof (o.onSlab)) === "function") ? o.onSlab : null);
            var onState = (((typeof (o.onState)) === "function") ? o.onState : null);
            if (o.dryRun) {
              var drySlab = new Int16Array(slabFrames);
              drySlab[0] = 0;
              drySlab[1] = 8192;
              drySlab[2] = (-8192);
              if (onSlab) {
                onSlab({ "slab16": drySlab, "sampleRate": DEFAULT_SR, "frameCursor": slabFrames, "peak16": 8192, "meanAbs16": 8 });
              }
              return { "ok": true, "dryRun": true, "slabFrames": slabFrames, "stop": dryMicStopTrue };
            }
            var ms = { "closed": false, "slabFrames": slabFrames, "onSlab": onSlab, "onState": onState, "mediaStream": null, "srcNode": null, "procNode": null, "muteGain": null, "frameCursor": 0, "srActual": DEFAULT_SR, "handle": null };
            var sessionHandle = { "_ms": ms, "ok": true, "isActive": null, "stop": null };
            sessionHandle.isActive = micSessionIsActive.bind(sessionHandle);
            sessionHandle.stop = micSessionStop.bind(sessionHandle);
            ms.handle = sessionHandle;
            if ((!hostRequestUserMediaAudio(onMicStreamReady.bind(ms), onMicStreamDenied.bind(ms)))) {
              if (onState) {
                onState({ "ok": false, "status": "unsupported", "reason": "Microphone capture unavailable in this host; use Demo Voice Take." });
              }
              return { "ok": false, "status": "unsupported", "stop": dryMicStopFalse };
            }
            activeMicSessions.push(sessionHandle);
            return sessionHandle;
          }
          function stepMicInt16Fwd(input) {
            /* @dqf:L2049 [= MESH] */
            var cur = cleanZero(Math.trunc(((input && input.cursor) || 0)));
            var sr = cleanZero(Math.trunc(((input && input.sampleRate) || DEFAULT_SR)));
            var rawS = ((input && input.samples) ? input.samples : new Int16Array(0));
            var sArr = ((rawS instanceof Int16Array) ? rawS : Int16Array.from(rawS));
            var packed = packInt16MonoBytes(sArr, sr);
            return { "state": { "cursor": (cur + packed.frames), "sampleRate": packed.sampleRate, "peakInt16": packed.peakInt16, "pcmBytes": packed.pcmBytes }, "receipt": { "prevCursor": cur, "sampleRate": packed.sampleRate, "pcmBytes": packed.pcmBytes } };
          }
          function stepMicInt16Rev(bundle) {
            /* @dqf:L2072 [= MESH] */
            var rc = bundle.receipt;
            var unpacked = unpackInt16MonoBytes(rc.pcmBytes);
            return { "cursor": rc.prevCursor, "sampleRate": rc.sampleRate, "samples": unpacked.samples };
          }
          function onVerifyDryMicSlab(sObj) {
            /* @dqf:L2084 [= MESH] */
            var box = (this);
            if (((sObj && sObj.slab16) && (sObj.slab16.length === 2048))) {
              box.got = 1;
            }
          }
          function verifyCompiledBrick() {
            var blk = Int16Array.from([0, 14142, (-32768), 32767]);
            var fp1 = fingerprintMicInt16(blk, 48000);
            var fp2 = fingerprintMicInt16(Int16Array.from([32767, (-32768), 14142, 0]), 48000);
            if (((!fp1) || (fp1 === fp2))) {
              return false;
            }
            var fwd = stepMicInt16Fwd({ "cursor": 2048, "sampleRate": 48000, "samples": blk });
            if (((fwd.state.cursor !== 2052) || (fwd.state.peakInt16 !== 32768))) {
              return false;
            }
            var rev = stepMicInt16Rev(fwd);
            if (((rev.cursor !== 2048) || (rev.samples.length !== 4))) {
              return false;
            }
            for (var i = 0; i < 4; i++) {
              if ((rev.samples[i] !== blk[i])) {
                return false;
              }
            }
            var dryBox = { "got": 0 };
            var dryHandle = openMicStreamHardwareEdge({ "slabFrames": 2048, "dryRun": true, "onSlab": onVerifyDryMicSlab.bind(dryBox) });
            return Boolean(((dryHandle && dryHandle.ok) && (dryBox.got === 1)));
            return true;
          }
          var _opsObj = {
            stopAllMic: stopAllMicStreams,
            openMicStream: openMicStreamHardwareEdge,
            INT16_MAX: INT16_MAX,
            SAMPLE_RATE: DEFAULT_SR,
            clampInt16: clampInt16,
            packInt16Bytes: packInt16MonoBytes,
            unpackInt16Bytes: unpackInt16MonoBytes,
            fingerprintMicInt16: fingerprintMicInt16
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepMicInt16Fwd,
            stepRev: stepMicInt16Rev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_host_bridge);
      if (!Object.prototype.hasOwnProperty.call(DQF, "host") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("host", {});
      if (DQF["host"]) DQF["host"]["micInt16"] = _registeredBrick;
    })();

    (function registerCartridgeScope_5() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "host.entropy",
        kind: "codec",
        requires: [],
        pins: { in: "u32_seed", out: "u32_seed" },
        doc: {
          summary: "Hardware WebCrypto Uint32 entropy edge adapter with deterministic dryRun/headless fallback (CLASS-19).",
          in: "optional fallback uint32 seed (or { dryRun })",
          out: "non-zero uint32 seed in [1..4294967295]",
          rosettaRef: ["KERNEL", "S17"],
          guards: ["Isolate all crypto.getRandomValues hardware calls inside host.entropy so 0-deg math bricks remain pure deterministic functions of #@(0,0) / 2654435769 (CLASS-19 / PRNG-01)."]
        },
        create: function (ports) {
          function makeEntropyDatum(frameIn) {
            /* @dqf:L2141 [= MESH] */
            return 2654435769;
          }
          function encodeEntropy(optIn) {
            /* @dqf:L2145 [= MESH] */
            var dry = Boolean(((optIn && ((typeof (optIn)) === "object")) && optIn.dryRun));
            return drawHardwareEntropyU32(dry);
          }
          function decodeEntropy(u32In) {
            /* @dqf:L2152 [= MESH] */
            var v = ((cleanZero(Math.trunc((Number(u32In) || 0)))) >>> 0);
            return ((v === 0) ? 2654435769 : v);
          }
          function verifyCompiledBrick() {
            var a = drawHardwareEntropyU32(true);
            var b = drawHardwareEntropyU32(true);
            return ((((((((((typeof (a)) === "number") && ((typeof (b)) === "number")) && (a > 0)) && (a <= 4294967295)) && (b > 0)) && (b <= 4294967295)) && (a !== b)) && (decodeEntropy(0) === 2654435769)) && (decodeEntropy(a) === a));
            return true;
          }
          var _opsObj = {
            DEFAULT_SEED_U32: DEFAULT_SEED_U32,
            drawU32: drawHardwareEntropyU32
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: makeEntropyDatum,
            encode: encodeEntropy,
            decode: decodeEntropy,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_host_bridge);
      if (!Object.prototype.hasOwnProperty.call(DQF, "host") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("host", {});
      if (DQF["host"]) DQF["host"]["entropy"] = _registeredBrick;
    })();

    (function registerCartridgeScope_6() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "host.ext_chat_bridge",
        kind: "codec",
        requires: [],
        pins: { in: "ext_chat_envelope", out: "ext_chat_wire" },
        doc: {
          summary: "Leaf-fenced MV3 browser-extension & Two-AI chat postMessage host bridge with Chiral16 envelope sealing and headless loopback queue.",
          in: "{ roleSlot: 0|1, hop: 0..3, prevTag16, tag16, dmCode12, wireHex, z12Packet }",
          out: "Chiral16-sealed MV3 bridge JSON wire string (decode verifies envelope tag16 & fields)",
          rosettaRef: ["KERNEL", "S20", "S23"],
          guards: ["Confine window.postMessage and MV3 content-script relay syscalls strictly to leaf EXTERN_HOST hooks with deterministic headless Node loopback."]
        },
        create: function (ports) {
          var EXT_CHAT_CHANNEL_ID = "DQF_EXT_CHAT_BRIDGE_V1";
          var EXT_CHAT_DM1_DEFAULT = 116409;
          function crc16ExtChatStr(sIn) {
            /* @dqf:L2206 [= MESH] */
            var s = String((sIn || ""));
            var crc = 32897;
            for (var i = 0; i < s.length; i++) {
              var b = (s.charCodeAt(i) & 255);
              crc = (crc ^ (((b) | 0) << (8)));
              for (var bit = 0; bit < 8; bit++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return (((crc & 65535)) >>> 0);
          }
          function makeExtChatDatum(frameIn) {
            /* @dqf:L2225 [= MESH] */
            return { "roleSlot": 0, "hop": 0, "prevTag16": 0, "tag16": 0, "dmCode12": EXT_CHAT_DM1_DEFAULT, "wireHex": "0xDB0000", "z12Packet": "[ (0,0) == 0 => # @ (0,0) . ]" };
          }
          function normalizeExtChatSpec(specIn) {
            /* @dqf:L2239 [= MESH] */
            if ((((!specIn) || ((typeof (specIn)) !== "object")) || Array.isArray(specIn))) {
              throw new TypeError("host.ext_chat_bridge.encode expects an envelope spec object.");
            }
            var roleSlot = ((specIn.roleSlot !== undefined) ? assertSafeNonNegZeroInt(specIn.roleSlot, "ext_chat_bridge.roleSlot") : 0);
            if (((roleSlot < 0) || (roleSlot > 1))) {
              throw new RangeError("host.ext_chat_bridge: roleSlot outside [0..1].");
            }
            var hop = ((specIn.hop !== undefined) ? assertSafeNonNegZeroInt(specIn.hop, "ext_chat_bridge.hop") : 0);
            if (((hop < 0) || (hop > 3))) {
              throw new RangeError("host.ext_chat_bridge: hop outside [0..3].");
            }
            var prevTag16 = ((specIn.prevTag16 !== undefined) ? assertSafeNonNegZeroInt(specIn.prevTag16, "ext_chat_bridge.prevTag16") : 0);
            var tag16 = ((specIn.tag16 !== undefined) ? assertSafeNonNegZeroInt(specIn.tag16, "ext_chat_bridge.tag16") : 0);
            if (((((prevTag16 < 0) || (prevTag16 > 65535)) || (tag16 < 0)) || (tag16 > 65535))) {
              throw new RangeError("host.ext_chat_bridge: tag16 outside [0..65535].");
            }
            var dmCode12 = ((specIn.dmCode12 !== undefined) ? assertSafeNonNegZeroInt(specIn.dmCode12, "ext_chat_bridge.dmCode12") : EXT_CHAT_DM1_DEFAULT);
            if (((dmCode12 < 114688) || (dmCode12 > 118783))) {
              throw new RangeError("host.ext_chat_bridge: dmCode12 outside DM1 [114688..118783].");
            }
            var wireHex = String((specIn.wireHex || ""));
            var z12Packet = String((specIn.z12Packet || ""));
            var bodyKey = [roleSlot, hop, prevTag16, tag16, dmCode12, wireHex, z12Packet].join("|");
            var seal16 = crc16ExtChatStr(bodyKey);
            return { "channel": EXT_CHAT_CHANNEL_ID, "roleSlot": roleSlot, "hop": hop, "prevTag16": prevTag16, "tag16": tag16, "dmCode12": dmCode12, "wireHex": wireHex, "z12Packet": z12Packet, "seal16": seal16 };
          }
          function encodeExtChatEnvelope(specIn) {
            /* @dqf:L2279 [= MESH] */
            return JSON.stringify(normalizeExtChatSpec(specIn));
          }
          function decodeExtChatEnvelope(wireJsonIn) {
            /* @dqf:L2285 [= MESH] */
            var obj = (((typeof (wireJsonIn)) === "string") ? JSON.parse(wireJsonIn) : wireJsonIn);
            if ((((!obj) || ((typeof (obj)) !== "object")) || (obj.channel !== EXT_CHAT_CHANNEL_ID))) {
              throw new RangeError("host.ext_chat_bridge.decode: invalid channel or envelope JSON.");
            }
            var norm = normalizeExtChatSpec(obj);
            if (((obj.seal16 !== undefined) && (assertSafeNonNegZeroInt(obj.seal16, "ext_chat_bridge.seal16") !== norm.seal16))) {
              throw new RangeError("host.ext_chat_bridge.decode: Chiral16 envelope seal mismatch.");
            }
            return { "roleSlot": norm.roleSlot, "hop": norm.hop, "prevTag16": norm.prevTag16, "tag16": norm.tag16, "dmCode12": norm.dmCode12, "wireHex": norm.wireHex, "z12Packet": norm.z12Packet, "seal16": norm.seal16 };
          }
          function pushExtChatLoopbackEdge(specIn) {
            /* @dqf:L2308 [= MESH] */
            var norm = normalizeExtChatSpec(specIn);
            return hostPushExtChatInbox(norm);
          }
          function postExtChatEnvelopeEdge(specIn, optLoopback) {
            /* @dqf:L2315 [= MESH] */
            var norm = normalizeExtChatSpec(specIn);
            var posted = hostPostExtChatEnvelope(norm);
            if ((optLoopback || (posted === 0))) {
              hostPushExtChatInbox(norm);
            }
            return { "ok": true, "postedWindow": posted, "seal16": norm.seal16, "envelope": norm };
          }
          function drainExtChatInboxEdge(maxItemsIn) {
            /* @dqf:L2326 [= MESH] */
            var cap = clampIntV3(cleanZero(Math.trunc((maxItemsIn || 16))), 1, 64);
            var out = [];
            for (var i = 0; i < cap; i++) {
              var nxt = hostShiftExtChatInbox();
              if ((!nxt)) {
                break;
              }
              out.push(decodeExtChatEnvelope(nxt));
            }
            return out;
          }
          function buildMv3BridgeManifestSpec(frameIn) {
            /* @dqf:L2341 [= MESH] */
            return { "manifestVersion": 3, "channel": EXT_CHAT_CHANNEL_ID, "dmKeywayBase": 114688, "dmKeywayLimit": 118783, "maxUnanchoredHops": 3, "permissions": ["activeTab", "clipboardWrite", "storage"] };
          }
          function verifyCompiledBrick() {
            drainExtChatInboxEdge(64);
            var d0 = makeExtChatDatum();
            var w0 = encodeExtChatEnvelope(d0);
            var r0 = decodeExtChatEnvelope(w0);
            if (((r0.dmCode12 !== EXT_CHAT_DM1_DEFAULT) || (r0.wireHex !== d0.wireHex))) {
              return false;
            }
            var pRes = postExtChatEnvelopeEdge(d0, true);
            var inbox = drainExtChatInboxEdge(8);
            return Boolean(((pRes.ok && (inbox.length >= 1)) && (inbox[0].seal16 === pRes.seal16)));
            return true;
          }
          var _opsObj = {
            pushExtChatLoopbackEdge: pushExtChatLoopbackEdge,
            postExtChatEnvelopeEdge: postExtChatEnvelopeEdge,
            drainExtChatInboxEdge: drainExtChatInboxEdge,
            buildMv3BridgeManifestSpec: buildMv3BridgeManifestSpec,
            CHANNEL_ID: EXT_CHAT_CHANNEL_ID,
            postEnvelope: postExtChatEnvelopeEdge,
            pushLoopback: pushExtChatLoopbackEdge,
            drainInbox: drainExtChatInboxEdge,
            mv3ManifestSpec: buildMv3BridgeManifestSpec
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: makeExtChatDatum,
            encode: encodeExtChatEnvelope,
            decode: decodeExtChatEnvelope,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_host_bridge);
      if (!Object.prototype.hasOwnProperty.call(DQF, "host") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("host", {});
      if (DQF["host"]) DQF["host"]["extChatBridge"] = _registeredBrick;
    })();

    (function registerCartridgeScope_7() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "host.vision_peel",
        kind: "codec",
        requires: [],
        optional: ["dqf.env_persona"],
        pins: { in: "vision_frame_packet", out: "vision_peel_wire" },
        doc: {
          summary: "Quarantined ephemeral JPEG APP1..APP15/COM EXIF/GPS stripper & Exclusion-Fenced tag-to-15-Op capability peeler; zeroes raw image Uint8Array buffers immediately after peel.",
          in: "{ frameId, detectedTags, strippedByteCount } or peelAndWipeFrame({ imageBytes, objectUri, detectedTags, prevState })",
          out: "Chiral16-sealed vision peel receipt JSON (decode verifies seal16; raw image bytes are wiped to 0 in memory and never persisted)",
          rosettaRef: ["KERNEL", "L01", "S20", "S23"],
          guards: ["Strip JPEG APP1..APP15 (0xFFE1..0xFFEF) and COM (0xFFFE) metadata segments in pure integer byte logic and zero raw Uint8Array buffers via leaf hostZeroByteBuffer before returning (CLASS-19 / ESSENCE-01)."]
        },
        create: function (ports) {
          var _optRef_personaOpt = null;
          function _getOpt_personaOpt() {
            if (_optRef_personaOpt !== null) return _optRef_personaOpt;
            _optRef_personaOpt = ports.optional("dqf.env_persona");
            return _optRef_personaOpt;
          }
          var personaOpt = {
            get: _getOpt_personaOpt,
            get ops() { var p = _getOpt_personaOpt(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_personaOpt(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_personaOpt(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_personaOpt(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_personaOpt(); return p ? p.stepRev : null; }
          };
          function crc16VisionPeelStr(sIn) {
            /* @dqf:L2396 [= MESH] */
            var s = String((sIn || ""));
            var crc = 32897;
            for (var i = 0; i < s.length; i++) {
              var b = (s.charCodeAt(i) & 255);
              crc = (crc ^ (((b) | 0) << (8)));
              for (var bit = 0; bit < 8; bit++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return (((crc & 65535)) >>> 0);
          }
          function makeVisionPeelDatum(frameIn) {
            /* @dqf:L2415 [= MESH] */
            return { "frameId": 0, "strippedByteCount": 0, "fencedDropped": 0, "ex1Code": 124522, "unionCapMask": 0 };
          }
          function normalizeVisionReceiptSpec(specIn) {
            /* @dqf:L2427 [= MESH] */
            if ((((!specIn) || ((typeof (specIn)) !== "object")) || Array.isArray(specIn))) {
              throw new TypeError("host.vision_peel.encode expects a peel receipt object.");
            }
            var frameId = ((specIn.frameId !== undefined) ? assertSafeNonNegZeroInt(specIn.frameId, "vision_peel.frameId") : 0);
            var strippedByteCount = ((specIn.strippedByteCount !== undefined) ? assertSafeNonNegZeroInt(specIn.strippedByteCount, "vision_peel.strippedByteCount") : 0);
            var fencedDropped = ((specIn.fencedDropped !== undefined) ? assertSafeNonNegZeroInt(specIn.fencedDropped, "vision_peel.fencedDropped") : 0);
            var ex1Code = ((specIn.ex1Code !== undefined) ? assertSafeNonNegZeroInt(specIn.ex1Code, "vision_peel.ex1Code") : 124522);
            var unionCapMask = ((specIn.unionCapMask !== undefined) ? assertSafeNonNegZeroInt(specIn.unionCapMask, "vision_peel.unionCapMask") : 0);
            if ((((((((frameId < 0) || (strippedByteCount < 0)) || (fencedDropped < 0)) || (ex1Code < 122880)) || (ex1Code > 126975)) || (unionCapMask < 0)) || (unionCapMask > 1023))) {
              throw new RangeError("host.vision_peel: receipt field out of domain bounds.");
            }
            var bodyKey = [frameId, strippedByteCount, fencedDropped, ex1Code, unionCapMask].join("|");
            var seal16 = crc16VisionPeelStr(bodyKey);
            return { "channel": "DQF_VISION_PEEL_V1", "frameId": frameId, "strippedByteCount": strippedByteCount, "fencedDropped": fencedDropped, "ex1Code": ex1Code, "unionCapMask": unionCapMask, "seal16": seal16 };
          }
          function encodeVisionReceipt(specIn) {
            /* @dqf:L2454 [= MESH] */
            return JSON.stringify(normalizeVisionReceiptSpec(specIn));
          }
          function decodeVisionReceipt(wireIn) {
            /* @dqf:L2460 [= MESH] */
            var obj = (((typeof (wireIn)) === "string") ? JSON.parse(wireIn) : wireIn);
            if ((((!obj) || ((typeof (obj)) !== "object")) || (obj.channel !== "DQF_VISION_PEEL_V1"))) {
              throw new RangeError("host.vision_peel.decode: invalid channel or receipt JSON.");
            }
            var norm = normalizeVisionReceiptSpec(obj);
            if (((obj.seal16 !== undefined) && (assertSafeNonNegZeroInt(obj.seal16, "vision_peel.seal16") !== norm.seal16))) {
              throw new RangeError("host.vision_peel.decode: Chiral16 receipt seal mismatch.");
            }
            return { "frameId": norm.frameId, "strippedByteCount": norm.strippedByteCount, "fencedDropped": norm.fencedDropped, "ex1Code": norm.ex1Code, "unionCapMask": norm.unionCapMask, "seal16": norm.seal16 };
          }
          function stripJpegExifBytesEdge(srcIn) {
            /* @dqf:L2482 [= MESH] */
            if ((((!srcIn) || ((typeof (srcIn.length)) !== "number")) || (srcIn.length < 4))) {
              return new Uint8Array(0);
            }
            if ((((srcIn[0] & 255) !== 255) || ((srcIn[1] & 255) !== 216))) {
              return Uint8Array.from(srcIn);
            }
            var out = [255, 216];
            var n = srcIn.length;
            var pos = 2;
            var _wbCap_1 = 16777216, _wbCnt_1 = 0;
            while (((pos + 1) < n)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("host.vision_peel: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              if (((srcIn[pos] & 255) !== 255)) {
                for (var rest = pos; rest < n; rest++) {
                  out.push((srcIn[rest] & 255));
                }
                break;
              }
              var marker = (srcIn[(pos + 1)] & 255);
              if (((marker === 217) || (marker === 218))) {
                for (var scan = pos; scan < n; scan++) {
                  out.push((srcIn[scan] & 255));
                }
                break;
              }
              if (((pos + 3) >= n)) {
                break;
              }
              var segLen = (((((srcIn[(pos + 2)] & 255)) | 0) << (8)) | (srcIn[(pos + 3)] & 255));
              if (((segLen < 2) || (((pos + 2) + segLen) > n))) {
                break;
              }
              if ((!(((marker >= 225) && (marker <= 239)) || (marker === 254)))) {
                for (var k = pos; k < ((pos + 2) + segLen); k++) {
                  out.push((srcIn[k] & 255));
                }
              }
              pos = ((pos + 2) + segLen);
            }
            return new Uint8Array(out);
          }
          function peelAndWipeFrameEdge(framePacket) {
            /* @dqf:L2526 [- DIVERGE] */
            var pkt = (framePacket || {});
            var rawBytes = (pkt.imageBytes || null);
            var stripped = (rawBytes ? stripJpegExifBytesEdge(rawBytes) : new Uint8Array(0));
            var strippedLen = stripped.length;
            var wipedRaw = (rawBytes ? hostZeroByteBuffer(rawBytes) : 0);
            var wipedStrip = hostZeroByteBuffer(stripped);
            if (pkt.objectUri) {
              hostRevokeBlobUri(String(pkt.objectUri));
            }
            var tags = (Array.isArray(pkt.detectedTags) ? pkt.detectedTags : []);
            var pOps = personaOpt.ops;
            var harvested = ((pOps && ((typeof (pOps.harvestObservations)) === "function")) ? pOps.harvestObservations(tags, pkt.prevState) : { "ex1Code": 124522, "ex1Hex": "", "unionCapMask": 0, "fencedDropped": 0, "inventory": [] });
            return { "wipedRaw": wipedRaw, "wipedStrip": wipedStrip, "strippedByteCount": strippedLen, "harvested": harvested };
          }
          function verifyCompiledBrick() {
            var d0 = makeVisionPeelDatum();
            var w0 = encodeVisionReceipt(d0);
            var r0 = decodeVisionReceipt(w0);
            if ((r0.ex1Code !== 124522)) {
              return false;
            }
            var jpg = new Uint8Array([255, 216, 255, 225, 0, 6, 71, 80, 83, 49, 255, 224, 0, 4, 74, 70, 255, 217]);
            var cleanJpg = stripJpegExifBytesEdge(jpg);
            if ((((cleanJpg.length !== 10) || (cleanJpg[2] !== 255)) || (cleanJpg[3] !== 224))) {
              return false;
            }
            var peelRes = peelAndWipeFrameEdge({ "imageBytes": jpg, "detectedTags": [{ "stem": "locking-cord", "op": 7, "capMask": 1, "reachTier": 0, "modularFlag": 1 }] });
            return Boolean((((((peelRes.wipedRaw === 1) && (peelRes.wipedStrip === 1)) && (jpg[0] === 0)) && (jpg[6] === 0)) && (peelRes.strippedByteCount === 10)));
            return true;
          }
          var _opsObj = {
            stripJpegExifBytesEdge: stripJpegExifBytesEdge,
            peelAndWipeFrameEdge: peelAndWipeFrameEdge,
            stripJpegExifBytes: stripJpegExifBytesEdge,
            peelAndWipeFrame: peelAndWipeFrameEdge
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            datum: makeVisionPeelDatum,
            encode: encodeVisionReceipt,
            decode: decodeVisionReceipt,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_host_bridge);
      if (!Object.prototype.hasOwnProperty.call(DQF, "host") && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias("host", {});
      if (DQF["host"]) DQF["host"]["visionPeel"] = _registeredBrick;
    })();

    return DQF;
  }

  install_host_bridge._dqfInstallId = "install_host_bridge";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_host_bridge);
  }
  if (root && root.DQF) {
    root.DQF.install_host_bridge = install_host_bridge;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_host_bridge: install_host_bridge };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
