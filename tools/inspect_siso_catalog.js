#!/usr/bin/env node
/* ============================================================================
 * tools/inspect_siso_catalog.js — Live Self-Contained SISO Brick Inspector
 * Queries DQF.describe(portId) & DQF.catalog() directly from the live bricks
 * so zero separate global markdown catalog ever needs manual maintenance.
 * Usage:
 *   node tools/inspect_siso_catalog.js              # list all 30 SISO bricks
 *   node tools/inspect_siso_catalog.js <portId>     # inspect one brick pinout
 *   node tools/inspect_siso_catalog.js --json       # machine-readable JSON
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const REPO_ROOT = path.resolve(__dirname, "..");
const ctx = {
  console,
  Uint8Array,
  Uint16Array,
  Uint32Array,
  Int8Array,
  Int16Array,
  Int32Array,
  ArrayBuffer,
  DataView,
  WebAssembly: typeof WebAssembly !== "undefined" ? WebAssembly : undefined,
  Math,
  Object,
  Array,
  String,
  Number,
  Boolean,
  Error,
  RangeError,
  TypeError,
  RegExp,
  JSON,
  Date,
  parseInt,
  isNaN,
  encodeURIComponent,
  decodeURIComponent
};
ctx.globalThis = ctx;
vm.createContext(ctx);

vm.runInContext(fs.readFileSync(path.join(REPO_ROOT, "web", "dqf_core.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(REPO_ROOT, "src", "ui_studio.js"), "utf8"), ctx);

const args = process.argv.slice(2);
const asJson = args.indexOf("--json") >= 0;
const filterId = args.filter(function (a) { return a.indexOf("--") !== 0; })[0] || "";

const D = ctx.DQF;
if (filterId) {
  const item = D.describe(filterId);
  if (!item) {
    console.error("Unknown SISO port/app ID: " + filterId);
    process.exit(1);
  }
  console.log(JSON.stringify(item, null, 2));
  process.exit(0);
}

const cat = D.catalog();
if (asJson) {
  console.log(JSON.stringify(cat, null, 2));
  process.exit(0);
}

console.log("[DQF LIVE SISO CATALOG — " + cat.bricks.length + " Self-Documenting Bricks]");
for (let i = 0; i < cat.bricks.length; i++) {
  const b = cat.bricks[i];
  const reqStr = b.requires.length ? (" req=[" + b.requires.join(",") + "]") : "";
  const optStr = b.optional.length ? (" opt=[" + b.optional.join(",") + "]") : "";
  const opsStr = b.ops.length ? (" ops={" + b.ops.join(", ") + "}") : "";
  console.log("");
  console.log("• " + b.id + " (" + b.kind + ")" + reqStr + optStr);
  console.log("  summary : " + b.doc.summary);
  console.log("  in      : " + b.doc.in);
  console.log("  out     : " + b.doc.out);
  if (opsStr) console.log(" " + opsStr);
}
