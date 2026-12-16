#!/usr/bin/env node
"use strict";
/* ============================================================================
 * Reproducible Single-File Builder for DQF Standalone Mobile/Desktop Suite
 * Assembles DQF_v12.30_Standalone_Suite.html directly from modular web/ sources:
 *   - dqf_core.js + dqf_engines.js
 *   - ladder.html + foundry.html + vault.html + fuzzer.html
 * ============================================================================ */
const fs = require("fs");
const path = require("path");

const dir = __dirname;
const coreJs = fs.readFileSync(path.join(dir, "dqf_core.js"), "utf8").trim();
const engJs = fs.readFileSync(path.join(dir, "dqf_engines.js"), "utf8").trim();

// Extract SHARED_CSS array from dqf_engines.js
const vm = require("vm");
let sharedCss = "";
{
  const m = engJs.match(/var SHARED_CSS = \[[\s\S]*?\]\.join\("\\n"\);/);
  if (m) {
    const c = {};
    vm.createContext(c);
    vm.runInContext(m[0] + "\nthis.out = SHARED_CSS;", c);
    sharedCss = c.out;
  }
}

function readPage(fname) {
  const html = fs.readFileSync(path.join(dir, fname), "utf8");
  const stMatch = html.match(/<style>([\s\S]*?)<\/style>/);
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  const scMatches = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  const inlineJs = scMatches[scMatches.length - 1][1].trim();
  return {
    css: stMatch ? stMatch[1].trim() : "",
    main: mainMatch ? mainMatch[1] : "",
    js: inlineJs
  };
}

const pLad = readPage("ladder.html");
const pFnd = readPage("foundry.html");
const pVlt = readPage("vault.html");
const pFuz = readPage("fuzzer.html");

const routerJs = "(function installSingleFileRouter() {\n  var S = window.DQFSuite;\n  if (!S) return;\n  var SUBTITLES = {\n    ladder: { f: \"Phase-Locked Prime & State Walker\", t: \"DQF \" + S.version + \" Standalone — Lean Ladder Walker (WasmALU + NafRho, Antiparallel Duplex & 0x38)\" },\n    foundry: { f: \"Single Prime Generator & Proof Inspector\", t: \"DQF \" + S.version + \" Standalone — Single Prime Foundry (WasmALU + NafRho, Φ120, Φ40 & 0x38)\" },\n    vault: { f: \"Packet Error Healer, Ledger & 3D Orbit Scope\", t: \"DQF \" + S.version + \" Standalone — Vault, Chiral16 ECC & Phase Scope (0x00..0x4D)\" },\n    fuzzer: { f: \"Automated Multi-Engine Benchmark Harness\", t: \"DQF \" + S.version + \" Standalone — Autonomous Matrix Fuzzer (WasmALU)\" }\n  };\n  var origBoot = S.bootHeaderAndCore;\n  var sharedCtx = null;\n  var booting = false;\n  var pendingCallbacks = [];\n\n  function ensureHeaderAndSharedContext() {\n    if (sharedCtx || booting) return;\n    booting = true;\n    origBoot(\"foundry\", SUBTITLES.foundry.f, function (ctx) {\n      sharedCtx = ctx;\n      var $ = ctx.$;\n      var origLogRun = ctx.vaultMgr.logRun;\n      ctx.vaultMgr.logRun = function (res, opts) {\n        var r = origLogRun.apply(ctx.vaultMgr, arguments);\n        ctx.refreshNavCount();\n        window.dispatchEvent(new CustomEvent(\"dqf-vault-refresh\"));\n        return r;\n      };\n      var navLinks = document.querySelectorAll(\"header nav.tabs a.nav-link\");\n      var tabOrder = [\"ladder\", \"foundry\", \"vault\", \"fuzzer\"];\n      for (var i = 0; i < navLinks.length && i < tabOrder.length; i++) {\n        (function (link, tabId) {\n          link.href = \"#\" + tabId;\n          link.setAttribute(\"data-tab-id\", tabId);\n          link.addEventListener(\"click\", function (ev) {\n            ev.preventDefault();\n            window.switchDQFTab(tabId);\n          });\n        })(navLinks[i], tabOrder[i]);\n      }\n      window.switchDQFTab = function (tabId, optWire) {\n        for (var j = 0; j < tabOrder.length; j++) {\n          var id = tabOrder[j];\n          var mainEl = $(\"dqf-page-\" + id);\n          if (mainEl) mainEl.classList.toggle(\"hidden\", id !== tabId);\n        }\n        var links = document.querySelectorAll(\"header nav.tabs a.nav-link\");\n        for (var k = 0; k < links.length; k++) {\n          links[k].classList.toggle(\"active\", links[k].getAttribute(\"data-tab-id\") === tabId);\n        }\n        var stObj = SUBTITLES[tabId];\n        if (stObj) {\n          if ($(\"hdrPageFriendly\")) $(\"hdrPageFriendly\").textContent = stObj.f;\n          if ($(\"hdrPageTech\")) $(\"hdrPageTech\").textContent = stObj.t;\n        }\n        if (tabId === \"vault\") {\n          window.dispatchEvent(new CustomEvent(\"dqf-vault-refresh\", { detail: optWire ? { wire: optWire } : null }));\n        }\n        window.scrollTo({ top: 0, behavior: \"smooth\" });\n      };\n      document.addEventListener(\"click\", function (ev) {\n        var a = ev.target && ev.target.closest ? ev.target.closest(\"[data-switch-tab]\") : null;\n        if (!a) return;\n        ev.preventDefault();\n        var targetTab = a.getAttribute(\"data-switch-tab\");\n        var wJump = a.getAttribute(\"data-wire-jump\") || null;\n        window.switchDQFTab(targetTab, wJump);\n      });\n      while (pendingCallbacks.length > 0) {\n        var cb = pendingCallbacks.shift();\n        try { cb(sharedCtx); } catch (err) { console.error(err); }\n      }\n      window.switchDQFTab(\"ladder\");\n    });\n  }\n\n  S.bootHeaderAndCore = function (pageId, subtitle, onReady) {\n    if (sharedCtx) {\n      onReady(sharedCtx);\n    } else {\n      pendingCallbacks.push(onReady);\n      ensureHeaderAndSharedContext();\n    }\n  };\n})();";

const outHtml = `<!DOCTYPE html>
<html lang="en" style="background:#050912;color:#e2e8f0;">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DQF v12.46 — Discrete Register, NafRho &amp; WasmALU Standalone Suite</title>
  <style id="dqfSharedCss">
${sharedCss}
${pFnd.css}
${pVlt.css}
${pFuz.css}
  </style>
  <script>
${coreJs}
  </script>
  <script>
${engJs}
  </script>
  <script>
${routerJs}
  </script>
</head>
<body>
  <div id="dqfHeaderMount"></div>

  <main id="dqf-page-ladder" class="wrap hidden" style="margin-top:14px;">${pLad.main}</main>

  <main id="dqf-page-foundry" class="wrap" style="margin-top:14px;">${pFnd.main}</main>

  <main id="dqf-page-vault" class="wrap hidden" style="margin-top:14px;">${pVlt.main}</main>

  <main id="dqf-page-fuzzer" class="wrap hidden" style="margin-top:14px;">${pFuz.main}</main>

  <script>
${pLad.js}
  </script>
  <script>
${pFnd.js}
  </script>
  <script>
${pVlt.js}
  </script>
  <script>
${pFuz.js}
  </script>
</body>
</html>
`;

const outPath = path.join(dir, "DQF_v12.30_Standalone_Suite.html");
fs.writeFileSync(outPath, outHtml, "utf8");
console.log("Built", outPath, "(" + outHtml.length + " bytes)");
