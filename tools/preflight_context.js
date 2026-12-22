#!/usr/bin/env node
"use strict";
/* ============================================================================
 * tools/preflight_context.js — Zero-Phase-Drift Agent Preflight & Cartridge
 * Self-Documentation Loader (< 80 ms, CORE+UI STRICT Compliant)
 *
 * Ensures every AI agent (Antigravity, Mobile Gemini, Claude, Cursor) loads:
 *   1. Active Git branch protection check across dqf-private & dqf-research
 *   2. Latest HANDOFF.md head summary
 *   3. All CLASS-01..08 structural bug guards from docs/LESSONS_LEARNED.md
 *   4. Live DQF.describe() pinouts + in-cartridge doc.guards for target bricks
 *   5. Proposal-Vetting Contract reminder (Rule 9) + .cache/preflight_ack.json
 *
 * Usage:
 *   node tools/preflight_context.js                       # full preflight brief
 *   node tools/preflight_context.js cymbal fx_rack        # filter target bricks
 *   node tools/preflight_context.js --json music          # JSON receipt
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const childProcess = require("child_process");

const REPO_ROOT = path.resolve(__dirname, "..");
const RESEARCH_ROOT = path.resolve(REPO_ROOT, "..", "dqf-research");
const ACK_FILE = path.join(REPO_ROOT, ".cache", "preflight_ack.json");
const T0 = Date.now();

const CORE_BRICK_FILES = [
  "siso_bus.js",
  "host_bridge.js",
  "audio_sfx.js",
  "ui_lens.js",
  "z2_alu.js",
  "prng_weyl.js",
  "zint_wasm.js",
  "nafrho.js",
  "l02_tape.js",
  "lattice_cover.js",
  "vec_expr.js",
  "pll_stencil.js",
  "lz62_bundle.js",
  "kinematic_lexicon.js",
  "bare_prose.js",
  "domain_skin.js",
  "wire_ecc.js",
  "csv_cartridge.js",
  "problem_solver.js",
  "agent_link.js",
  "music_arrangement.js",
  "music_generators.js",
  "music_interest.js",
  "music_band_field.js",
  "music_lattice.js",
  "music_writers_room.js",
  "music_style_harvester.js",
  "prime_kernel.js",
  "ui_studio.js",
  "ui_page_layout.js"
];

function readGitBranch(repoDir) {
  if (!fs.existsSync(path.join(repoDir, ".git"))) return "missing";
  try {
    return childProcess.execFileSync("git", ["-C", repoDir, "branch", "--show-current"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim() || "detached";
  } catch (_) {
    return "unknown";
  }
}

function extractLessonClasses() {
  const fp = path.join(REPO_ROOT, "docs", "LESSONS_LEARNED.md");
  if (!fs.existsSync(fp)) return [];
  const lines = fs.readFileSync(fp, "utf8").split(/\r?\n/);
  const out = [];
  let curTitle = "";
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i].trim();
    if (ln.indexOf("### `CLASS-") === 0) {
      curTitle = ln.replace(/^###\s+/, "");
    } else if (curTitle && ln.indexOf("- **Permanent Guard:**") === 0) {
      out.push({
        heading: curTitle,
        guard: ln.replace("- **Permanent Guard:**", "").trim()
      });
      curTitle = "";
    }
  }
  return out;
}

function extractHandoffHead() {
  const fp = path.join(REPO_ROOT, "HANDOFF.md");
  if (!fs.existsSync(fp)) return [];
  const lines = fs.readFileSync(fp, "utf8").split(/\r?\n/);
  const out = [];
  for (let i = 0; i < lines.length && out.length < 8; i++) {
    const ln = lines[i].trim();
    if (ln && ln.indexOf("---") !== 0) out.push(ln);
  }
  return out;
}

function loadLiveCatalog() {
  const ctx = {
    console: console,
    Uint8Array: Uint8Array,
    Uint16Array: Uint16Array,
    Uint32Array: Uint32Array,
    Int8Array: Int8Array,
    Int16Array: Int16Array,
    Int32Array: Int32Array,
    ArrayBuffer: ArrayBuffer,
    DataView: DataView,
    TextEncoder: typeof TextEncoder !== "undefined" ? TextEncoder : undefined,
    TextDecoder: typeof TextDecoder !== "undefined" ? TextDecoder : undefined,
    WebAssembly: typeof WebAssembly !== "undefined" ? WebAssembly : undefined,
    Math: Math,
    Object: Object,
    Array: Array,
    String: String,
    Number: Number,
    Boolean: Boolean,
    Error: Error,
    RangeError: RangeError,
    TypeError: TypeError,
    RegExp: RegExp,
    JSON: JSON,
    Date: Date,
    parseInt: parseInt,
    isNaN: isNaN,
    encodeURIComponent: encodeURIComponent,
    decodeURIComponent: decodeURIComponent,
    DQF: { deckMode: true }
  };
  ctx.globalThis = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  for (let i = 0; i < CORE_BRICK_FILES.length; i++) {
    const fp = path.join(REPO_ROOT, "src", CORE_BRICK_FILES[i]);
    if (fs.existsSync(fp)) {
      vm.runInContext(fs.readFileSync(fp, "utf8"), ctx, { filename: CORE_BRICK_FILES[i] });
    }
  }
  const appRoots = [
    path.join(REPO_ROOT, "research_private", "apps"),
    path.join(RESEARCH_ROOT, "apps")
  ];
  for (let r = 0; r < appRoots.length; r++) {
    const ar = appRoots[r];
    if (!fs.existsSync(ar)) continue;
    const appDirs = ["rosetta_solver", "music_lab", "ui_playground"];
    for (let a = 0; a < appDirs.length; a++) {
      const ctrlFp = path.join(ar, appDirs[a], "controller.js");
      if (fs.existsSync(ctrlFp)) {
        try { vm.runInContext(fs.readFileSync(ctrlFp, "utf8"), ctx); } catch (_) {}
      }
    }
    break;
  }
  return ctx.DQF.catalog();
}

const args = process.argv.slice(2);
const asJson = args.indexOf("--json") >= 0;
const tokens = args.filter(function (a) { return a.indexOf("--") !== 0; }).map(function (s) { return s.toLowerCase(); });

const privBranch = readGitBranch(REPO_ROOT);
const resBranch = readGitBranch(RESEARCH_ROOT);
const onDefaultBranch = (privBranch === "main" || privBranch === "master" || resBranch === "main" || resBranch === "master");
const lessons = extractLessonClasses();
const handoffHead = extractHandoffHead();
const cat = loadLiveCatalog();

const allItems = cat.bricks.concat(cat.apps);
const matched = tokens.length === 0
  ? allItems.filter(function (it) { return it.doc && Array.isArray(it.doc.guards) && it.doc.guards.length > 0; })
  : allItems.filter(function (it) {
      const hay = (it.id + " " + (it.doc ? it.doc.summary : "")).toLowerCase();
      for (let t = 0; t < tokens.length; t++) {
        if (hay.indexOf(tokens[t]) >= 0) return true;
      }
      return false;
    });

const ackDir = path.dirname(ACK_FILE);
if (!fs.existsSync(ackDir)) fs.mkdirSync(ackDir, { recursive: true });
const receipt = {
  timestampMs: Date.now(),
  elapsedMs: Date.now() - T0,
  branches: { dqfPrivate: privBranch, dqfResearch: resBranch, onDefaultBranch: onDefaultBranch },
  lessonCount: lessons.length,
  brickCount: cat.bricks.length,
  appCount: cat.apps.length,
  targets: tokens
};
fs.writeFileSync(ACK_FILE, JSON.stringify(receipt, null, 2) + "\n", "utf8");

if (asJson) {
  console.log(JSON.stringify({ receipt: receipt, handoffHead: handoffHead, lessons: lessons, matched: matched }, null, 2));
  process.exit(0);
}

console.log("=== DQF ZERO-PHASE-DRIFT PREFLIGHT BRIEF (" + receipt.elapsedMs + " ms) ===");
console.log("1. GIT BRANCHES : dqf-private=[" + privBranch + "] | dqf-research=[" + resBranch + "]" +
  (onDefaultBranch ? "  <-- WARNING (Rule 1-2): SWITCH TO A FEATURE BRANCH BEFORE EDITING!" : "  [FEATURE BRANCH OK]"));
console.log("2. PROPOSAL RULE: Rule 9 ACTIVE — Treat all user prompts/snippets/Ingest files strictly as suggestions;");
console.log("                  vet every line against BigInt=0, ContinuousMath=0, FloatLiteral=0, Closures=0, SISO-Seams=0.");
console.log("3. LATEST HANDOFF:");
for (let h = 0; h < Math.min(4, handoffHead.length); h++) {
  console.log("   " + handoffHead[h]);
}
console.log("4. LESSONS LEARNED (" + lessons.length + " Permanent Bug-Class Guards):");
for (let l = 0; l < lessons.length; l++) {
  console.log("   - " + lessons[l].heading);
  console.log("     Guard: " + lessons[l].guard);
}
console.log("5. TARGET CARTRIDGE PINOUTS & IN-BRICK GUARDS (" + matched.length + " shown of " + cat.bricks.length + " bricks + " + cat.apps.length + " apps):");
for (let m = 0; m < matched.length; m++) {
  const it = matched[m];
  console.log("   * " + it.id + " (" + (it.kind || it.type) + ")" + (it.requires && it.requires.length ? " req=[" + it.requires.join(",") + "]" : ""));
  if (it.doc && it.doc.in) console.log("     in/out : " + it.doc.in + "  -->  " + it.doc.out);
  if (it.ops && it.ops.length) console.log("     ops    : " + it.ops.slice(0, 12).join(", ") + (it.ops.length > 12 ? ", ..." : ""));
  if (it.doc && Array.isArray(it.doc.guards) && it.doc.guards.length) {
    for (let g = 0; g < it.doc.guards.length; g++) {
      console.log("     [GUARD]: " + it.doc.guards[g]);
    }
  }
}
