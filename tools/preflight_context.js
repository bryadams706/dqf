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
 *   node tools/preflight_context.js cymbal fx_rack        # filter target bricks + auto Rosetta slice
 *   node tools/preflight_context.js --rosetta L01 S20 S38 # slice Rosetta.txt rungs/theorems for new design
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
  "../packs/domain_skin_data.pack.js",
  "../packs/kinematic_lexicon_data.pack.js",
  "../packs/bare_prose_data.pack.js",
  "../packs/style_harvester_data.pack.js",
  "kinematic_lexicon.js",
  "variation_gravity.js",
  "bare_prose.js",
  "kinematic_twin.js",
  "domain_skin.js",
  "fermat_ecc48.js",
  "wire_ecc.js",
  "csv_cartridge.js",
  "problem_solver.js",
  "agent_link.js",
  "dc_manifold.js",
  "env_persona.js",
  "pressure_timelapse.js",
  "reckless_sculptor.js",
  "music_core.js",
  "rosetta_atoms.js",
  "synchro_transmission.js",
  "rosetta_seeds.js",
  "rosetta_bodies.js",
  "rosetta_modifiers.js",
  "wasm_qsp_int24.js",
  "music_fourier_synth.js",
  "rosetta_synth.js",
  "orbital_stacked_voice.js",
  "svt_bass.js",
  "music_arrangement.js",
  "music_generators.js",
  "music_interest.js",
  "music_band_field.js",
  "music_full_band.js",
  "music_vocal_harmonics.js",
  "music_acoustic_unplugged.js",
  "music_chamber_palette.js",
  "music_harmony_solo.js",
  "music_lead_vocal.js",
  "music_guitar_waveguide.js",
  "music_ref_amp.js",
  "music_qsp_filter.js",
  "music_distortion.js",
  "music_fx_rack.js",
  "music_cymbal.js",
  "music_lattice.js",
  "music_gravity.js",
  "music_chord_progression.js",
  "music_genre.js",
  "music_song_producer.js",
  "music_orbital_song.js",
  "music_guitar_tab.js",
  "music_vocal_coach.js",
  "music_tone_forge.js",
  "music_writers_room.js",
  "music_style_harvester.js",
  "prime_kernel.js",
  "feedback_seal.js",
  "ui_math_q64.js",
  "ui_studio.js",
  "ui_page_layout.js",
  "sieve_kitter.js"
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
  let waitingGuardContinuation = false;
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i].trim();
    if (/^#{2,3}\s+`?CLASS-\d+`?/.test(ln)) {
      curTitle = ln.replace(/^#{2,3}\s+/, "");
      waitingGuardContinuation = false;
    } else if (curTitle && ln.indexOf("- **Permanent Guard:**") === 0) {
      const inlineGuard = ln.replace("- **Permanent Guard:**", "").trim();
      if (inlineGuard) {
        out.push({ heading: curTitle, guard: inlineGuard });
        curTitle = "";
      } else {
        waitingGuardContinuation = true;
      }
    } else if (curTitle && waitingGuardContinuation && ln) {
      out.push({ heading: curTitle, guard: ln.replace(/^(?:\d+\.|-)\s+/, "").trim() });
      curTitle = "";
      waitingGuardContinuation = false;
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

function parseRosettaSpec() {
  const fp = path.join(REPO_ROOT, "docs", "DQF - Rosetta.txt");
  if (!fs.existsSync(fp)) return { header: "", order: [], sections: Object.create(null) };
  const lines = fs.readFileSync(fp, "utf8").replace(/\r\n/g, "\n").split("\n");
  const header = (lines[0] || "").trim();
  const order = [];
  const sections = Object.create(null);
  let rungIdx = 0;
  let curTag = "";
  for (let i = 1; i < lines.length; i++) {
    const ln = lines[i].trim();
    if (!ln) continue;
    const mHdr = ln.match(/^\[([A-Z0-9_]+)\s*::\s*(.+)\]$/);
    if (mHdr) {
      curTag = mHdr[1];
      sections[curTag] = { id: curTag, title: mHdr[2].trim(), lines: [] };
      order.push(curTag);
    } else if (!curTag && ln[0] === "[" && ln[ln.length - 1] === "]") {
      rungIdx++;
      const rId = "L" + (rungIdx < 10 ? "0" + String(rungIdx) : String(rungIdx));
      sections[rId] = { id: rId, title: "Core Algebraic Rung " + rId, lines: [ln] };
      order.push(rId);
    } else if (curTag && sections[curTag]) {
      sections[curTag].lines.push(ln);
    }
  }
  return { header: header, order: order, sections: sections };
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
  const fileSources = Object.create(null);
  const brickAotSource = Object.create(null);
  for (let i = 0; i < CORE_BRICK_FILES.length; i++) {
    const fp = path.join(REPO_ROOT, "src", CORE_BRICK_FILES[i]);
    if (fs.existsSync(fp)) {
      const srcTxt = fs.readFileSync(fp, "utf8");
      const prevCount = ctx.DQF.brickOrder ? ctx.DQF.brickOrder.length : 0;
      vm.runInContext(srcTxt, ctx, { filename: CORE_BRICK_FILES[i] });
      const nextOrder = ctx.DQF.brickOrder || [];
      const mGen = srcTxt.slice(0, 320).match(/@dqf-generated-from\s+([^\s*]+)/);
      const stem = CORE_BRICK_FILES[i].replace(/\.js$/, "");
      const edgeRel = "src/dqf/edges/" + stem + ".edge.dqf";
      const hasEdge = fs.existsSync(path.join(REPO_ROOT, edgeRel));
      const aotTag = mGen ? ("CART:" + mGen[1]) : (hasEdge ? ("EDGE:" + edgeRel) : "");
      fileSources[CORE_BRICK_FILES[i]] = aotTag;
      if (aotTag) {
        for (let bi = prevCount; bi < nextOrder.length; bi++) {
          brickAotSource[nextOrder[bi]] = aotTag;
        }
      }
    }
  }
  const appRoots = [
    path.join(REPO_ROOT, "research_private", "apps"),
    path.join(RESEARCH_ROOT, "apps")
  ];
  for (let r = 0; r < appRoots.length; r++) {
    const ar = appRoots[r];
    if (!fs.existsSync(ar)) continue;
    const appDirs = ["rosetta_solver", "music_lab", "ui_playground", "studio_v4"];
    for (let a = 0; a < appDirs.length; a++) {
      const ctrlFp = path.join(ar, appDirs[a], "controller.js");
      if (fs.existsSync(ctrlFp)) {
        try { vm.runInContext(fs.readFileSync(ctrlFp, "utf8"), ctx); } catch (_) {}
      }
    }
    break;
  }
  return {
    cat: ctx.DQF.catalog(),
    brickAotSource: brickAotSource,
    pgOps: (ctx.DQF.pageCartridge && ctx.DQF.pageCartridge.ops) ? ctx.DQF.pageCartridge.ops : null,
    auditSignalWiring: typeof ctx.DQF.auditSignalWiring === "function" ? ctx.DQF.auditSignalWiring : null,
    formatWiringMapAscii: typeof ctx.DQF.formatWiringMapAscii === "function" ? ctx.DQF.formatWiringMapAscii : null
  };
}

function summarizeAppPg1Readiness(appId, pgOps) {
  if (!pgOps || typeof pgOps.auditHtmlFormat !== "function") return null;
  const map = {
    "app.music_lab": "music_lab",
    "app.rosetta_solver": "rosetta_solver",
    "app.ui_playground": "ui_playground",
    "app.studio_v4": "studio_v4"
  };
  const slug = map[appId];
  if (!slug) return null;
  const candidates = [
    path.join(REPO_ROOT, "research_private", "apps", slug, "view.html"),
    path.join(RESEARCH_ROOT, "apps", slug, "view.html")
  ];
  for (let i = 0; i < candidates.length; i++) {
    if (fs.existsSync(candidates[i])) {
      return pgOps.auditHtmlFormat(fs.readFileSync(candidates[i], "utf8"), { maxUndrawered: 14 });
    }
  }
  return null;
}

const args = process.argv.slice(2);
const asJson = args.indexOf("--json") >= 0;
const tokens = [];
const rosettaQueries = [];
let inRosettaFlag = false;
for (let ai = 0; ai < args.length; ai++) {
  const a = args[ai];
  if (a === "--json") {
    inRosettaFlag = false;
  } else if (a === "--rosetta") {
    inRosettaFlag = true;
  } else if (a.indexOf("--rosetta=") === 0) {
    inRosettaFlag = false;
    const parts = a.slice(10).split(/[\s,]+/);
    for (let p = 0; p < parts.length; p++) {
      if (parts[p]) rosettaQueries.push(parts[p]);
    }
  } else if (a.indexOf("--") === 0) {
    inRosettaFlag = false;
  } else if (inRosettaFlag) {
    const rParts = a.split(/[\s,]+/);
    for (let rp = 0; rp < rParts.length; rp++) {
      if (rParts[rp]) rosettaQueries.push(rParts[rp]);
    }
  } else {
    tokens.push(a.toLowerCase());
  }
}

const privBranch = readGitBranch(REPO_ROOT);
const resBranch = readGitBranch(RESEARCH_ROOT);
const onDefaultBranch = (privBranch === "main" || privBranch === "master" || resBranch === "main" || resBranch === "master");
const lessons = extractLessonClasses();
const handoffHead = extractHandoffHead();
const rosetta = parseRosettaSpec();
const live = loadLiveCatalog();
const cat = live.cat;
const pgOps = live.pgOps;

const allItems = cat.bricks.concat(cat.apps);
const matched = tokens.length === 0
  ? allItems.filter(function (it) { return it.doc && Array.isArray(it.doc.guards) && it.doc.guards.length > 0; })
  : allItems.filter(function (it) {
      const rosStr = (it.doc && Array.isArray(it.doc.rosettaRef)) ? it.doc.rosettaRef.join(" ") : "";
      const hay = (it.id + " " + (it.doc ? it.doc.summary : "") + " " + rosStr).toLowerCase();
      for (let t = 0; t < tokens.length; t++) {
        if (hay.indexOf(tokens[t]) >= 0) return true;
      }
      return false;
    });

const selectedRosettaIds = [];
const seenRosettaIds = Object.create(null);
function addRosettaId(secId) {
  if (secId && rosetta.sections[secId] && !seenRosettaIds[secId]) {
    seenRosettaIds[secId] = 1;
    selectedRosettaIds.push(secId);
  }
}
if (tokens.length > 0) {
  for (let mi = 0; mi < matched.length; mi++) {
    const rList = (matched[mi].doc && Array.isArray(matched[mi].doc.rosettaRef)) ? matched[mi].doc.rosettaRef : [];
    for (let ri = 0; ri < rList.length; ri++) {
      if (rList[ri] !== "KERNEL") addRosettaId(rList[ri]);
    }
  }
}
for (let qi = 0; qi < rosettaQueries.length; qi++) {
  const qRaw = rosettaQueries[qi];
  const qUp = qRaw.toUpperCase();
  const qLow = qRaw.toLowerCase();
  if (qUp === "ALL") {
    for (let oi = 0; oi < rosetta.order.length; oi++) addRosettaId(rosetta.order[oi]);
  } else if (rosetta.sections[qUp]) {
    addRosettaId(qUp);
  } else {
    for (let oi = 0; oi < rosetta.order.length; oi++) {
      const sec = rosetta.sections[rosetta.order[oi]];
      const secHay = (sec.id + " " + sec.title + " " + sec.lines.join(" ")).toLowerCase();
      if (secHay.indexOf(qLow) >= 0) addRosettaId(sec.id);
    }
  }
}
const slicedRosetta = selectedRosettaIds.map(function (id) { return rosetta.sections[id]; });

const ackDir = path.dirname(ACK_FILE);
if (!fs.existsSync(ackDir)) fs.mkdirSync(ackDir, { recursive: true });
const receipt = {
  timestampMs: Date.now(),
  elapsedMs: Date.now() - T0,
  branches: { dqfPrivate: privBranch, dqfResearch: resBranch, onDefaultBranch: onDefaultBranch },
  lessonCount: lessons.length,
  brickCount: cat.bricks.length,
  appCount: cat.apps.length,
  rosettaSectionCount: rosetta.order.length,
  rosettaFirstGate: true,
  rosettaLoaded: ["KERNEL"].concat(selectedRosettaIds),
  targets: tokens,
  rosettaQueries: rosettaQueries
};
fs.writeFileSync(ACK_FILE, JSON.stringify(receipt, null, 2) + "\n", "utf8");

if (asJson) {
  console.log(JSON.stringify({
    receipt: receipt,
    rosettaKernel: rosetta.sections.KERNEL || null,
    rosettaSlices: slicedRosetta,
    handoffHead: handoffHead,
    lessons: lessons,
    matched: matched
  }, null, 2));
  process.exit(0);
}

console.log("=== DQF ZERO-PHASE-DRIFT PREFLIGHT BRIEF (" + receipt.elapsedMs + " ms) ===");
console.log("1. GIT BRANCHES : dqf-private=[" + privBranch + "] | dqf-research=[" + resBranch + "]" +
  (onDefaultBranch ? "  <-- WARNING (Rule 1-2): SWITCH TO A FEATURE BRANCH BEFORE EDITING!" : "  [FEATURE BRANCH OK]"));
console.log("2. PROPOSAL RULE: Rule 9 ACTIVE — Treat all user prompts/snippets/Ingest files strictly as suggestions;");
console.log("                  vet every line against BigInt=0, ContinuousMath=0, FloatLiteral=0, Closures=0, SISO-Seams=0.");
console.log("2A. CLOSED BIDIRECTIONAL ORBITAL & STRICT PORT CONTRACT (Rules 12-13 / CLASS-39 — ZERO 1-WAY LINEAR DRIFT):");
console.log("   DQF is a closed bidirectional loop (#@(0,0) <-> stepFwd/encode <-> stepRev/decode <-> #@(0,0)): 0 lossy decode()");
console.log("   reset stubs, 0 state-snapshot receipts (CLASS-21), 0-loss parity shifts, and strict DQF.assertOrbitalPort RangeError");
console.log("   domain gates at every port boundary (0 silent clampInt swallowing of out-of-range, NaN, float, or -0 inputs).");
console.log("2B. ROSETTA KERNEL GROUND TRUTH (docs/DQF - Rosetta.txt • " + rosetta.order.length + " Verified Sections):");
if (rosetta.sections.KERNEL) {
  for (let kl = 0; kl < rosetta.sections.KERNEL.lines.length; kl++) {
    console.log("   " + rosetta.sections.KERNEL.lines[kl]);
  }
}
console.log("2C. ROSETTA-FIRST NATIVE ARCHITECTURE GATE (Rule 12 — ZERO LEGACY EMULATION):");
console.log("   Analyze docs/DQF - Rosetta.txt (--rosetta <Lxx|Sxx|keyword>) BEFORE designing any brick, synth, filter, or solver.");
console.log("   Synthesize directly from [KERNEL] L01 unity taps, L02 Phi_s remainder shifts, [S20] dampers, [S27]+[S38] symplectic");
console.log("   rotors, [S17] Word_239 scatter, [L12_EXT_4BAND] cushions, and Line 12 Galois (a,+-b) — 0 legacy textbook clones.");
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
  const rRefs = (it.doc && Array.isArray(it.doc.rosettaRef) && it.doc.rosettaRef.length)
    ? " rosetta=[" + it.doc.rosettaRef.join(",") + "]"
    : "";
  console.log("   * " + it.id + " (" + (it.kind || it.type) + ")" + rRefs + (it.requires && it.requires.length ? " req=[" + it.requires.join(",") + "]" : ""));
  if (live.brickAotSource && live.brickAotSource[it.id]) {
    const aotInfo = live.brickAotSource[it.id];
    if (aotInfo.indexOf("CART:") === 0) {
      console.log("     [AOT .DQF]: " + aotInfo.slice(5) + " (READ-ONLY JS TARGET — edit .cart.dqf & run `python tools/dqfc.py compile`)");
    } else if (aotInfo.indexOf("EDGE:") === 0) {
      console.log("     [BEDROCK ]: " + aotInfo.slice(5) + " (SHA-256 locked Tier-0 bedrock JS/Wasm)");
    }
  }
  if (it.doc && it.doc.in) console.log("     in/out : " + it.doc.in + "  -->  " + it.doc.out);
  if (it.ops && it.ops.length) console.log("     ops    : " + it.ops.slice(0, 12).join(", ") + (it.ops.length > 12 ? ", ..." : ""));
  if (it.doc && Array.isArray(it.doc.guards) && it.doc.guards.length) {
    for (let g = 0; g < it.doc.guards.length; g++) {
      console.log("     [GUARD]: " + it.doc.guards[g]);
    }
  }
  if (it.doc && it.doc.wiring && live.auditSignalWiring) {
    const wRep = live.auditSignalWiring(it.id, true);
    console.log("     [GATE 3W]: " + (wRep.ok ? "PASS" : "FAIL") +
      " (Buses=" + wRep.busCount + ", Chains=" + wRep.chainCount +
      ", StateOwners=" + wRep.stateOwnerCount + ", PatchPorts=" + wRep.patchPortCount + ")");
    if (tokens.length > 0 && live.formatWiringMapAscii) {
      const wAscii = live.formatWiringMapAscii(it.id);
      if (wAscii) {
        const wLines = wAscii.split("\n");
        for (let wl = 2; wl < wLines.length; wl++) {
          console.log("       " + wLines[wl]);
        }
      }
    }
  }
  if (it.type === "app") {
    const pgRep = summarizeAppPg1Readiness(it.id, pgOps);
    if (pgRep) {
      const conv = [];
      for (let pi = 0; pi < pgRep.panels.length; pi++) {
        if (pgRep.panels[pi].needsConversion) {
          conv.push(pgRep.panels[pi].panelId + "(" + pgRep.panels[pi].status + ")");
        }
      }
      console.log("     [PG1 UI]: readiness=" + pgRep.readinessBps + " bps (" + (pgRep.convertedCount + pgRep.compactOkCount) + "/" + pgRep.panelCount + " tabs ready)" +
        (conv.length ? " | convert=[" + conv.join(", ") + "]" : " | ALL TABS PG1 READY"));
    }
  }
}
if (slicedRosetta.length > 0) {
  console.log("5B. GOVERNING ROSETTA.TXT RUNG & THEOREM EQUATIONS (" + slicedRosetta.length + " sliced; use --rosetta <Lxx|Sxx|keyword> for new design):");
  for (let si = 0; si < slicedRosetta.length; si++) {
    const sec = slicedRosetta[si];
    console.log("   [" + sec.id + " :: " + sec.title + "]");
    for (let sl = 0; sl < sec.lines.length; sl++) {
      console.log("     " + sec.lines[sl]);
    }
  }
}
