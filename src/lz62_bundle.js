/* ============================================================================
 * @dqf/lz62-bundle (src/lz62_bundle.js) — Brick 4A
 * Standalone SISO Pure-Integer DQF-LZ62 62-Slot Dictionary Text Compressor
 * & Tree-Leaf Static Table/Manual Bundler with Dual CRC16-CCITT ^ Fermat-(257, 65537)
 * Chiral16 Boot-Integrity Seal. Zero external brick dependencies.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
(function initDqfLz62BundleModule(root) {
  "use strict";

  function install_lz62_bundle(DQF) {
    var LZ62_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    function crc16CcittBytes(bytes, startIdx) {
      var crc = 0x8081;
      for (var i = startIdx || 0; i < bytes.length; i++) {
        crc ^= ((bytes[i] & 0xFF) << 8);
        for (var b = 0; b < 8; b++) {
          crc = (crc & 0x8000) ? (((crc << 1) ^ 0x1021) & 0xFFFF) : ((crc << 1) & 0xFFFF);
        }
      }
      return crc >>> 0;
    }

    function packDqfLz62(rawStr) {
      var src = String(rawStr || "");
      if (src.length < 24) return { compressed: false, dict: [], body: src, savedBytes: 0 };
      var esc = src.replace(/~/g, "~~");
      var counts = Object.create(null);
      var wordTokens = [];
      var singleRx = /[A-Za-z0-9_-]{3,20}/g;
      var m;
      while ((m = singleRx.exec(esc)) !== null) {
        var w = m[0];
        if (w.length >= 4) counts[w] = (counts[w] || 0) + 1;
        wordTokens.push({ w: w, start: m.index, end: m.index + w.length });
      }
      for (var bi = 0; bi + 1 < wordTokens.length; bi++) {
        var tA = wordTokens[bi], tB = wordTokens[bi + 1];
        if (tB.start === tA.end + 1 && esc.charAt(tA.end) === " ") {
          var bg = tA.w + " " + tB.w;
          if (bg.length >= 8 && bg.length <= 28) counts[bg] = (counts[bg] || 0) + 1;
        }
      }
      var cands = [], keys = Object.keys(counts);
      for (var i = 0; i < keys.length; i++) {
        var kw = keys[i], fq = counts[kw];
        if (fq < 2) continue;
        var gain = (kw.length - 2) * fq - (kw.length + 2);
        if (gain > 2) cands.push({ word: kw, gain: gain });
      }
      if (!cands.length) return { compressed: false, dict: [], body: src, savedBytes: 0 };
      cands.sort(function (x, y) { return y.gain - x.gain; });

      var dict = [], body = esc;
      for (var c = 0; c < cands.length && dict.length < 62; c++) {
        var target = cands[c].word;
        var parts = body.split(target);
        var hits = parts.length - 1;
        var realGain = (target.length - 2) * hits - (target.length + 1);
        if (realGain > 1) {
          var slotChar = LZ62_CHARS.charAt(dict.length);
          dict.push(target);
          body = parts.join("~" + slotChar);
        }
      }
      if (!dict.length) return { compressed: false, dict: [], body: src, savedBytes: 0 };
      var packed = dict.join("\x1F") + "\x1E" + body;
      var rawBytes = new TextEncoder().encode(src).length;
      var packedBytes = new TextEncoder().encode(packed).length;
      if (packedBytes >= rawBytes) return { compressed: false, dict: [], body: src, savedBytes: 0 };
      return { compressed: true, dict: dict, body: packed, savedBytes: rawBytes - packedBytes };
    }

    // Stage-3 LZ62 v2: Mines words, bigrams, trigrams & punctuation/phrase spans (4..36 chars) with greedy re-scoring
    function packDqfLz62V2(rawStr) {
      var src = String(rawStr || "");
      if (src.length < 24) return { compressed: false, dict: [], body: src, savedBytes: 0 };
      var esc = src.replace(/~/g, "~~");
      var counts = Object.create(null);
      var wordTokens = [];
      var singleRx = /[A-Za-z0-9_/-]{3,24}/g;
      var m;
      while ((m = singleRx.exec(esc)) !== null) {
        var w = m[0];
        if (w.length >= 4) counts[w] = (counts[w] || 0) + 1;
        wordTokens.push({ w: w, start: m.index, end: m.index + w.length });
      }
      for (var bi = 0; bi + 1 < wordTokens.length; bi++) {
        var tA = wordTokens[bi], tB = wordTokens[bi + 1];
        var sep1 = esc.slice(tA.end, tB.start);
        if (sep1.length >= 1 && sep1.length <= 3 && !/[\r\n~]/.test(sep1)) {
          var bg = tA.w + sep1 + tB.w;
          if (bg.length >= 7 && bg.length <= 32) counts[bg] = (counts[bg] || 0) + 1;
          if (bi + 2 < wordTokens.length) {
            var tC = wordTokens[bi + 2];
            var sep2 = esc.slice(tB.end, tC.start);
            if (sep2.length >= 1 && sep2.length <= 3 && !/[\r\n~]/.test(sep2)) {
              var tg = bg + sep2 + tC.w;
              if (tg.length >= 11 && tg.length <= 36) counts[tg] = (counts[tg] || 0) + 1;
            }
          }
        }
      }
      var cands = [], keys = Object.keys(counts);
      for (var i = 0; i < keys.length; i++) {
        var kw = keys[i], fq = counts[kw];
        if (fq < 2) continue;
        var gain = (kw.length - 2) * fq - (kw.length + 3);
        if (gain > 2) cands.push({ word: kw, gain: gain });
      }
      if (!cands.length) return { compressed: false, dict: [], body: src, savedBytes: 0 };
      cands.sort(function (x, y) { return y.gain !== x.gain ? (y.gain - x.gain) : (x.word < y.word ? -1 : 1); });

      var dict = [], body = esc;
      var pool = cands.slice(0, 240);
      while (dict.length < 62 && pool.length > 0) {
        var bestIdx = -1, bestGain = 1;
        var scanLim = Math.min(pool.length, 48);
        for (var p = 0; p < scanLim; p++) {
          var candW = pool[p].word;
          if (candW.indexOf("~") >= 0 && candW.indexOf("~~") < 0) continue;
          var hits = body.split(candW).length - 1;
          var rg = (candW.length - 2) * hits - (candW.length + 2);
          if (rg > bestGain) {
            bestGain = rg;
            bestIdx = p;
          }
        }
        if (bestIdx < 0) break;
        var chosen = pool.splice(bestIdx, 1)[0].word;
        var slotChar = LZ62_CHARS.charAt(dict.length);
        dict.push(chosen);
        body = body.split(chosen).join("~" + slotChar);
      }
      if (!dict.length) return { compressed: false, dict: [], body: src, savedBytes: 0 };
      var packed = dict.join("\x1F") + "\x1E" + body;
      var rawBytes = new TextEncoder().encode(src).length;
      var packedBytes = new TextEncoder().encode(packed).length;
      if (packedBytes >= rawBytes) return { compressed: false, dict: [], body: src, savedBytes: 0 };
      return { compressed: true, dict: dict, body: packed, savedBytes: rawBytes - packedBytes };
    }

    function expandLz62WithDict(body, dict) {
      var out = "", i = 0;
      while (i < body.length) {
        var ch = body.charAt(i);
        if (ch === "~" && i + 1 < body.length) {
          var nxt = body.charAt(i + 1);
          if (nxt === "~") { out += "~"; i += 2; continue; }
          var slot = LZ62_CHARS.indexOf(nxt);
          if (slot >= 0 && slot < dict.length) { out += dict[slot]; i += 2; continue; }
        }
        out += ch;
        i++;
      }
      return out;
    }

    function unpackDqfLz62(packedStr, isCompressed) {
      if (!isCompressed) return packedStr;
      var sepIdx = packedStr.indexOf("\x1E");
      if (sepIdx < 0) throw new Error("Malformed DQF-LZ62 header.");
      var dictPart = packedStr.slice(0, sepIdx);
      var body = packedStr.slice(sepIdx + 1);
      var dict = dictPart ? dictPart.split("\x1F") : [];
      return expandLz62WithDict(body, dict);
    }

    function computeBundleChiral16Bytes(u8) {
      var crc = crc16CcittBytes(u8, 0);
      var r65537 = 0, r257 = 0;
      for (var i = 0; i < u8.length; i++) {
        var b = u8[i] & 0xFF;
        r65537 = (r65537 * 131 + b) % 65537;
        r257 = (r257 * 131 + b) % 257;
      }
      var fk = ((r65537 & 0xFFFF) ^ ((r257 & 0xFF) << 8)) & 0xFFFF;
      return ((crc ^ fk) & 0xFFFF) >>> 0;
    }

    function computeBundleChiral16(rawText) {
      return computeBundleChiral16Bytes(new TextEncoder().encode(String(rawText || "")));
    }

    function collectTreeStrings(node, outArr) {
      if (typeof node === "string") { outArr.push(node); return; }
      if (Array.isArray(node)) {
        for (var i = 0; i < node.length; i++) collectTreeStrings(node[i], outArr);
        return;
      }
      if (node && typeof node === "object") {
        var ks = Object.keys(node);
        for (var k = 0; k < ks.length; k++) collectTreeStrings(node[ks[k]], outArr);
      }
    }

    function mapTreeStrings(node, fn) {
      if (typeof node === "string") return fn(node);
      if (Array.isArray(node)) {
        var arr = new Array(node.length);
        for (var i = 0; i < node.length; i++) arr[i] = mapTreeStrings(node[i], fn);
        return arr;
      }
      if (node && typeof node === "object") {
        var obj = {};
        var ks = Object.keys(node);
        for (var k = 0; k < ks.length; k++) obj[ks[k]] = mapTreeStrings(node[ks[k]], fn);
        return obj;
      }
      return node;
    }

    function packDqfBundle(valueObj) {
      var rawJson = JSON.stringify(valueObj);
      var rawU8 = new TextEncoder().encode(rawJson);
      var tag16 = computeBundleChiral16Bytes(rawU8);
      var leaves = [];
      collectTreeStrings(valueObj, leaves);
      var lz = packDqfLz62(leaves.join("\n"));
      var dictOut = [];
      if (lz.compressed) {
        var sep = lz.body.indexOf("\x1E");
        dictOut = (sep >= 0 && lz.body.slice(0, sep)) ? lz.body.slice(0, sep).split("\x1F") : [];
      }
      var packedTree = dictOut.length > 0
        ? mapTreeStrings(valueObj, function (s) {
            var cur = s.replace(/~/g, "~~");
            for (var di = 0; di < dictOut.length; di++) {
              cur = cur.split(dictOut[di]).join("~" + LZ62_CHARS.charAt(di));
            }
            return cur;
          })
        : valueObj;
      var bundle = { v: 1, tag16: tag16, rawB: rawU8.length, d: dictOut, t: packedTree };
      var packB = new TextEncoder().encode(JSON.stringify(bundle)).length;
      if (packB >= rawU8.length && dictOut.length > 0) {
        bundle.d = [];
        bundle.t = valueObj;
        packB = new TextEncoder().encode(JSON.stringify(bundle)).length;
      }
      bundle.packB = packB;
      bundle.savedBps = rawU8.length > packB
        ? Math.trunc(((rawU8.length - packB) * 10000 + Math.trunc(rawU8.length / 2)) / rawU8.length)
        : 0;
      return bundle;
    }

    function collectObjectKeys(node, counts) {
      if (Array.isArray(node)) {
        for (var i = 0; i < node.length; i++) collectObjectKeys(node[i], counts);
        return;
      }
      if (node && typeof node === "object") {
        var ks = Object.keys(node);
        for (var k = 0; k < ks.length; k++) {
          var key = ks[k];
          if (key.length >= 3) counts[key] = (counts[key] || 0) + 1;
          collectObjectKeys(node[key], counts);
        }
      }
    }

    function internTreeKeys(node, keyMap) {
      if (Array.isArray(node)) {
        var arr = new Array(node.length);
        for (var i = 0; i < node.length; i++) arr[i] = internTreeKeys(node[i], keyMap);
        return arr;
      }
      if (node && typeof node === "object") {
        var out = {};
        var ks = Object.keys(node);
        for (var k = 0; k < ks.length; k++) {
          var origK = ks[k];
          var mappedK = keyMap[origK] !== undefined
            ? ("$" + LZ62_CHARS.charAt(keyMap[origK]))
            : (origK.charAt(0) === "$" ? ("$" + origK) : origK);
          out[mappedK] = internTreeKeys(node[origK], keyMap);
        }
        return out;
      }
      return node;
    }

    function restoreTreeKeys(node, keyTable) {
      if (Array.isArray(node)) {
        var arr = new Array(node.length);
        for (var i = 0; i < node.length; i++) arr[i] = restoreTreeKeys(node[i], keyTable);
        return arr;
      }
      if (node && typeof node === "object") {
        var out = {};
        var ks = Object.keys(node);
        for (var k = 0; k < ks.length; k++) {
          var mk = ks[k];
          var origK = mk;
          if (mk.charAt(0) === "$") {
            if (mk.charAt(1) === "$") {
              origK = mk.slice(1);
            } else if (mk.length === 2) {
              var idx = LZ62_CHARS.indexOf(mk.charAt(1));
              if (idx >= 0 && idx < keyTable.length) origK = keyTable[idx];
            }
          }
          out[origK] = restoreTreeKeys(node[mk], keyTable);
        }
        return out;
      }
      return node;
    }

    function packDqfBundleV2(valueObj) {
      var rawJson = JSON.stringify(valueObj);
      var rawU8 = new TextEncoder().encode(rawJson);
      var tag16 = computeBundleChiral16Bytes(rawU8);
      var keyCounts = Object.create(null);
      collectObjectKeys(valueObj, keyCounts);
      var keyCands = [];
      var kNames = Object.keys(keyCounts);
      for (var ki = 0; ki < kNames.length; ki++) {
        var kn = kNames[ki], kf = keyCounts[kn];
        var kg = (kn.length - 2) * kf - (kn.length + 4);
        if (kf >= 2 && kg > 2) keyCands.push({ key: kn, gain: kg });
      }
      keyCands.sort(function (a, b) { return b.gain !== a.gain ? (b.gain - a.gain) : (a.key < b.key ? -1 : 1); });
      var keyTable = [];
      var keyMap = Object.create(null);
      for (var kj = 0; kj < keyCands.length && keyTable.length < 62; kj++) {
        keyMap[keyCands[kj].key] = keyTable.length;
        keyTable.push(keyCands[kj].key);
      }

      var leaves = [];
      collectTreeStrings(valueObj, leaves);
      var lz = packDqfLz62V2(leaves.join("\n"));
      var dictOut = [];
      if (lz.compressed) {
        var sep = lz.body.indexOf("\x1E");
        dictOut = (sep >= 0 && lz.body.slice(0, sep)) ? lz.body.slice(0, sep).split("\x1F") : [];
      }
      var treeStrMapped = dictOut.length > 0
        ? mapTreeStrings(valueObj, function (s) {
            var cur = s.replace(/~/g, "~~");
            for (var di = 0; di < dictOut.length; di++) {
              cur = cur.split(dictOut[di]).join("~" + LZ62_CHARS.charAt(di));
            }
            return cur;
          })
        : valueObj;
      var packedTree = keyTable.length > 0 ? internTreeKeys(treeStrMapped, keyMap) : treeStrMapped;
      var bundle = { v: 2, tag16: tag16, rawB: rawU8.length, k: keyTable, d: dictOut, t: packedTree };
      var packB = new TextEncoder().encode(JSON.stringify(bundle)).length;
      if (packB >= rawU8.length && (dictOut.length > 0 || keyTable.length > 0)) {
        return packDqfBundle(valueObj);
      }
      bundle.packB = packB;
      bundle.savedBps = rawU8.length > packB
        ? Math.trunc(((rawU8.length - packB) * 10000 + Math.trunc(rawU8.length / 2)) / rawU8.length)
        : 0;
      return bundle;
    }

    function unpackDqfBundle(bundle) {
      if (!bundle || typeof bundle !== "object" || bundle.t === undefined) {
        throw new Error("Invalid DQF-LZ62 bundle descriptor.");
      }
      var keyTable = (bundle.v >= 2 && Array.isArray(bundle.k)) ? bundle.k : [];
      var unkeyedTree = keyTable.length > 0 ? restoreTreeKeys(bundle.t, keyTable) : bundle.t;
      var dict = Array.isArray(bundle.d) ? bundle.d : [];
      var restored = dict.length > 0
        ? mapTreeStrings(unkeyedTree, function (s) { return expandLz62WithDict(s, dict); })
        : unkeyedTree;
      var rawJson = JSON.stringify(restored);
      var rawU8 = new TextEncoder().encode(rawJson);
      var expTag = computeBundleChiral16Bytes(rawU8);
      if (expTag !== (bundle.tag16 >>> 0)) {
        throw new Error("DQF-LZ62 bundle Chiral16 boot seal mismatch (#" +
          (bundle.tag16 >>> 0).toString(16).toUpperCase().padStart(4, "0") +
          " != #" + expTag.toString(16).toUpperCase().padStart(4, "0") + ").");
      }
      return {
        value: restored,
        tagOk: true,
        tag16: expTag,
        rawBytes: rawU8.length,
        packedBytes: bundle.packB || rawU8.length,
        savedBps: bundle.savedBps || 0
      };
    }

    var lz62Brick = DQF.defineBrick({
      id: "wire.lz62",
      requires: [],
      legacyAlias: "lz62",
      doc: {
        summary: "Deterministic 62-slot dictionary string compressor (DQF-LZ62).",
        in: "UTF-8 string payload",
        out: "1-char compression flag + LZ62 dictionary-packed body string",
        guards: ["Escape literal '~' as '~~' before 62-slot token substitution so unpack is 100% lossless on arbitrary UTF-8."]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          ops: { pack: packDqfLz62, packV2: packDqfLz62V2, unpack: unpackDqfLz62, expandWithDict: expandLz62WithDict },
          pack: packDqfLz62,
          packV2: packDqfLz62V2,
          unpack: unpackDqfLz62,
          expandWithDict: expandLz62WithDict,
          encode: function (text) {
            var r = packDqfLz62(text);
            return (r.compressed ? "1" : "0") + r.body;
          },
          decode: function (wireStr) {
            var s = String(wireStr || "");
            return unpackDqfLz62(s.slice(1), s.charAt(0) === "1");
          },
          verify: function () {
            var msg = "Validate incoming payloads at the gateway; if incoming payloads exceed the gateway limit, shed incoming payloads ~100%.";
            var p = packDqfLz62(msg);
            return p.compressed && unpackDqfLz62(p.body, true) === msg;
          }
        };
      }
    }, install_lz62_bundle);

    var bundleBrick = DQF.defineBrick({
      id: "wire.lz62_bundle",
      requires: [],
      legacyAlias: "bundle",
      doc: {
        summary: "Chiral16-sealed JSON dictionary bundle codec (CRC16 ^ Fermat-65537 integrity tag).",
        in: "JSON-serializable object tree",
        out: "{ _dqfBundle: 'LZ62v1', tag16, dict, data } sealed bundle",
        guards: ["Repack tag16 via build_standalone.py or bundle.pack whenever static app data changes so boot Chiral16 check passes."]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          ops: { computeTag16: computeBundleChiral16, pack: packDqfBundle, packV2: packDqfBundleV2, unpack: unpackDqfBundle },
          computeTag16: computeBundleChiral16,
          pack: packDqfBundle,
          packV2: packDqfBundleV2,
          unpack: unpackDqfBundle,
          encode: packDqfBundle,
          decode: function (b) { return unpackDqfBundle(b).value; },
          verify: function () {
            var sampleObj = {
              t1: { title: "Syracuse L02 Gate", eq: "Chiral16 == CRC16 ^ Fermat65537", note: "Syracuse L02 Gate bijective contraction walk" },
              t2: { title: "NafRho Sparse Shell", eq: "Chiral16 == CRC16 ^ Fermat65537", note: "Syracuse L02 Gate non-adjacent shell verify" }
            };
            var packed = packDqfBundle(sampleObj);
            var unpacked = unpackDqfBundle(packed);
            var v2Items = [
              { title: "Syracuse L02 Gate", equation: "Chiral16 == CRC16 ^ Fermat65537", summary: "Syracuse L02 Gate bijective contraction walk" },
              { title: "NafRho Sparse Shell", equation: "Chiral16 == CRC16 ^ Fermat65537", summary: "Syracuse L02 Gate non-adjacent shell verify" },
              { title: "S20 Squeeze Damper", equation: "Chiral16 == CRC16 ^ Fermat65537", summary: "Syracuse L02 Gate 24-bit sliding FIR damper" }
            ];
            var packedV2 = packDqfBundleV2(v2Items);
            var unpackedV2 = unpackDqfBundle(packedV2);
            return (
              unpacked.tagOk &&
              JSON.stringify(unpacked.value) === JSON.stringify(sampleObj) &&
              unpackedV2.tagOk &&
              packedV2.v === 2 &&
              Array.isArray(packedV2.k) &&
              packedV2.k.length >= 2 &&
              packedV2.packB < packedV2.rawB &&
              JSON.stringify(unpackedV2.value) === JSON.stringify(v2Items)
            );
          }
        };
      }
    }, install_lz62_bundle);

    if (!Object.prototype.hasOwnProperty.call(DQF, "wire")) {
      DQF.setLegacyAlias("wire", { lz62: lz62Brick, bundle: bundleBrick });
    }
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_lz62_bundle);
  }
  if (root.DQF) root.DQF.install_lz62_bundle = install_lz62_bundle;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_lz62_bundle: install_lz62_bundle };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
