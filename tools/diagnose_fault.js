#!/usr/bin/env node
"use strict";
/* ============================================================================
 * tools/diagnose_fault.js — Automated Root-Cause Investigator, Class-Wide
 * Bug-Pattern Scanner & Live SISO Cartridge Wiring CLI
 *
 * Modes:
 *   node tools/diagnose_fault.js                  # Root-cause DAG + 7-class scan
 *   node tools/diagnose_fault.js --ui-format      # PG1 3-zone UI format & conversion scorecard
 *   node tools/diagnose_fault.js --wiring         # Live cartridge wiring for all apps
 *   node tools/diagnose_fault.js --wiring music   # Filter to matching HTML app
 *   node tools/diagnose_fault.js --mermaid music  # Print Mermaid flowchart TD
 *   node tools/diagnose_fault.js --json           # Machine-readable JSON receipt
 *
 * HARD DQF INVARIANTS FOR THIS SCRIPT:
 *   FloatLiteral == 0, ContinuousMath == 0, BigInt == 0, ExternalDeps == 0
 *   (Node stdlib fs, path, vm only; \x22 and \x27 inside regex literals).
 * ============================================================================ */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const REPO_ROOT = path.resolve(__dirname, "..");
const RESEARCH_ROOT = path.resolve(REPO_ROOT, "..", "dqf-research");
const T0_MS = Date.now();

const KERNEL_LOAD_ORDER = [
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

function walkFilesByExt(dirPath, ext, outList) {
  if (!fs.existsSync(dirPath)) return outList;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (let i = 0; i < entries.length; i++) {
    const ent = entries[i];
    const full = path.join(dirPath, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === "node_modules" || ent.name === ".git" || ent.name === ".cache") continue;
      walkFilesByExt(full, ext, outList);
    } else if (ent.isFile() && ent.name.endsWith(ext)) {
      outList.push(full);
    }
  }
  return outList;
}

function makeStubDomSandbox(jsonScriptsById) {
  function makeStubEl(tag, idOpt) {
    const attrs = Object.create(null);
    const classes = new Set();
    const el = {
      nodeType: 1,
      isConnected: true,
      tagName: String(tag || "DIV").toUpperCase(),
      id: idOpt || "",
      value: "",
      checked: false,
      disabled: false,
      textContent: "",
      innerHTML: "",
      style: Object.create(null),
      dataset: Object.create(null),
      children: [],
      parentNode: null,
      options: [],
      selectedIndex: 0,
      width: 640,
      height: 240,
      classList: {
        add: function () { for (let i = 0; i < arguments.length; i++) classes.add(arguments[i]); },
        remove: function () { for (let i = 0; i < arguments.length; i++) classes.delete(arguments[i]); },
        toggle: function (c, f) {
          if (f === undefined) { if (classes.has(c)) { classes.delete(c); return false; } classes.add(c); return true; }
          if (f) classes.add(c); else classes.delete(c);
          return Boolean(f);
        },
        contains: function (c) { return classes.has(c); }
      },
      setAttribute: function (k, v) { attrs[k] = String(v); if (k === "id") this.id = String(v); },
      getAttribute: function (k) { return attrs[k] !== undefined ? attrs[k] : null; },
      removeAttribute: function (k) { delete attrs[k]; },
      hasAttribute: function (k) { return attrs[k] !== undefined; },
      appendChild: function (c) { if (c) c.parentNode = this; this.children.push(c); return c; },
      removeChild: function (c) { if (c) c.parentNode = null; return c; },
      cloneNode: function () { return makeStubEl(this.tagName, this.id); },
      addEventListener: function () {},
      removeEventListener: function () {},
      querySelector: function () { return null; },
      querySelectorAll: function () { return []; },
      closest: function () { return null; },
      focus: function () {},
      select: function () {},
      click: function () {},
      getBoundingClientRect: function () { return { left: 0, top: 0, right: 320, bottom: 36, width: 320, height: 36 }; },
      getContext: function () {
        return {
          fillStyle: "", strokeStyle: "", lineWidth: 1, font: "", textAlign: "left",
          fillRect: function () {}, strokeRect: function () {}, clearRect: function () {},
          beginPath: function () {}, moveTo: function () {}, lineTo: function () {},
          arc: function () {}, closePath: function () {}, stroke: function () {}, fill: function () {},
          fillText: function () {}, setLineDash: function () {}, save: function () {}, restore: function () {}
        };
      }
    };
    el.content = { cloneNode: function () { return makeStubEl("FRAGMENT", ""); } };
    return el;
  }

  const byId = Object.create(null);
  const jsonIds = Object.keys(jsonScriptsById || {});
  for (let i = 0; i < jsonIds.length; i++) {
    const id = jsonIds[i];
    const sEl = makeStubEl("SCRIPT", id);
    sEl.textContent = jsonScriptsById[id];
    byId[id] = sEl;
  }

  const doc = {
    head: makeStubEl("HEAD", ""),
    body: makeStubEl("BODY", ""),
    documentElement: { clientWidth: 1280, scrollWidth: 1280, clientHeight: 800 },
    createElement: function (tag) { return makeStubEl(tag, ""); },
    createElementNS: function (_ns, tag) { return makeStubEl(tag, ""); },
    createDocumentFragment: function () { return makeStubEl("FRAGMENT", ""); },
    getElementById: function (id) {
      if (!byId[id]) byId[id] = makeStubEl("DIV", id);
      return byId[id];
    },
    querySelector: function () { return makeStubEl("HEADER", ""); },
    querySelectorAll: function () { return []; },
    addEventListener: function () {},
    removeEventListener: function () {}
  };

  const sb = {
    console: console,
    document: doc,
    navigator: { clipboard: { writeText: function () { return Promise.resolve(); } } },
    location: { href: "file:///dqf_diagnose.html", hash: "", search: "" },
    localStorage: {
      _m: Object.create(null),
      getItem: function (k) { return this._m[k] !== undefined ? this._m[k] : null; },
      setItem: function (k, v) { this._m[k] = String(v); },
      removeItem: function (k) { delete this._m[k]; }
    },
    TextEncoder: typeof TextEncoder !== "undefined" ? TextEncoder : undefined,
    TextDecoder: typeof TextDecoder !== "undefined" ? TextDecoder : undefined,
    WebAssembly: typeof WebAssembly !== "undefined" ? WebAssembly : undefined,
    getComputedStyle: function () {
      return { display: "block", visibility: "visible", opacity: "1", position: "static", pointerEvents: "auto" };
    },
    requestAnimationFrame: function () { return 1; },
    cancelAnimationFrame: function () {},
    addEventListener: function () {},
    removeEventListener: function () {},
    setTimeout: function () { return 1; },
    clearTimeout: function () {},
    setInterval: function () { return 1; },
    clearInterval: function () {}
  };
  sb.window = sb;
  sb.globalThis = sb;
  sb.self = sb;
  vm.createContext(sb);
  return sb;
}

function stripJsStringsAndCommentsAndScanRegex(code, relFile, findings) {
  const out = [];
  const n = code.length;
  let i = 0;
  let line = 1;
  let prevSig = "(";
  let lastWord = "";

  function canStartRegex(ch, word) {
    if (word === "return" || word === "throw" || word === "case" || word === "typeof" || word === "void" || word === "delete" || word === "in" || word === "of") {
      return true;
    }
    return "([{:;,=!?&|+-*~^%<>".indexOf(ch) >= 0;
  }

  while (i < n) {
    const ch = code.charCodeAt(i);
    const nx = i + 1 < n ? code.charCodeAt(i + 1) : 0;
    if (ch === 10) {
      line++;
      out.push("\n");
      i++;
      continue;
    }
    if (ch === 47 && nx === 47) {
      i += 2;
      while (i < n && code.charCodeAt(i) !== 10) i++;
      continue;
    }
    if (ch === 47 && nx === 42) {
      i += 2;
      while (i + 1 < n && !(code.charCodeAt(i) === 42 && code.charCodeAt(i + 1) === 47)) {
        if (code.charCodeAt(i) === 10) { line++; out.push("\n"); }
        i++;
      }
      i += 2;
      continue;
    }
    if (ch === 34 || ch === 39 || ch === 96) {
      const q = ch;
      i++;
      while (i < n) {
        const c2 = code.charCodeAt(i++);
        if (c2 === 10) { line++; out.push("\n"); }
        if (c2 === 92) {
          if (i < n && code.charCodeAt(i) === 10) { line++; out.push("\n"); }
          i++;
          continue;
        }
        if (c2 === q) break;
      }
      out.push(" \x22\x22 ");
      prevSig = "\x22";
      lastWord = "";
      continue;
    }
    if (ch === 47 && nx !== 61 && canStartRegex(prevSig, lastWord)) {
      const rxLine = line;
      i++;
      let inClass = false;
      while (i < n) {
        const rc = code.charCodeAt(i++);
        if (rc === 10) { line++; break; }
        if (rc === 92) { i++; continue; }
        if (rc === 91) { inClass = true; continue; }
        if (rc === 93) { inClass = false; continue; }
        if (rc === 34 || rc === 39) {
          findings.push({
            bugClass: "CLASS-03 [REGEX_RAW_QUOTE_PARITY]",
            file: relFile,
            line: rxLine,
            detail: "Unescaped quote inside /regex/ literal (use \\x22 or \\x27 so browser stripJsCommentsAndStrings keeps parity)."
          });
        }
        if (rc === 47 && !inClass) break;
      }
      while (i < n && /[a-z]/i.test(code.charAt(i))) i++;
      out.push(" 0 ");
      prevSig = "/";
      lastWord = "";
      continue;
    }
    const cStr = code.charAt(i++);
    out.push(cStr);
    if (/[A-Za-z0-9_$]/.test(cStr)) {
      lastWord += cStr;
      prevSig = cStr;
    } else if (!/\s/.test(cStr)) {
      prevSig = cStr;
      lastWord = "";
    }
  }
  return out.join("");
}

function runSixClassPreventativeScan() {
  const findings = [];
  const jsFiles = [];
  walkFilesByExt(path.join(REPO_ROOT, "src"), ".js", jsFiles);
  walkFilesByExt(path.join(RESEARCH_ROOT, "apps"), ".js", jsFiles);

  const highShiftRe = /\([^()\n]*\*[^()\n]*\*[^()\n]*\)\s*>>>?\s*(?:1[6-9]|2[0-9]|3[01])\b|\(\s*\([^()\n]*\*[^()\n]*\)\s*\*\s*[A-Za-z0-9_$]+\s*\)\s*>>>?\s*(?:1[6-9]|2[0-9]|3[01])\b/g;
  const reEntrantVerifyRe = /verify\s*:\s*function\s*\([^)]*\)\s*\{[\s\S]{0,1600}?\binspectWiringTopology\s*\(\s*\)/g;

  for (let i = 0; i < jsFiles.length; i++) {
    const fp = jsFiles[i];
    const rel = path.relative(REPO_ROOT, fp).replace(/\\/g, "/");
    const raw = fs.readFileSync(fp, "utf8");
    const stripped = stripJsStringsAndCommentsAndScanRegex(raw, rel, findings);

    let mShift;
    highShiftRe.lastIndex = 0;
    while ((mShift = highShiftRe.exec(stripped)) !== null) {
      const ln = stripped.slice(0, mShift.index).split("\n").length;
      findings.push({
        bugClass: "CLASS-01 [32-BIT_SHIFT_OVERFLOW]",
        file: rel,
        line: ln,
        detail: "Multi-factor product before >> 16..31 can wrap Int32 sign bit: " + mShift[0].trim()
      });
    }

    if (rel.indexOf("src/") === 0) {
      if (/\p{Extended_Pictographic}/u.test(raw)) {
        const linesRaw = raw.split(/\r?\n/);
        for (let eln = 0; eln < linesRaw.length; eln++) {
          if (/\p{Extended_Pictographic}/u.test(linesRaw[eln])) {
            findings.push({
              bugClass: "CLASS-09 [SHARED_SRC_EMOJI_LEAK]",
              file: rel,
              line: eln + 1,
              detail: "Extended_Pictographic emoji in shared src/*.js leaks into zero-emoji IEEE Application Notes AN-01..AN-03."
            });
            break;
          }
        }
      }
      let mRe;
      reEntrantVerifyRe.lastIndex = 0;
      while ((mRe = reEntrantVerifyRe.exec(stripped)) !== null) {
        const ln = stripped.slice(0, mRe.index).split("\n").length;
        findings.push({
          bugClass: "CLASS-07 [RE_ENTRANCY_VERIFY_LOOP]",
          file: rel,
          line: ln,
          detail: "Brick verify() calls inspectWiringTopology() without optRunVerify=false (recursive verify loop risk)."
        });
      }
      if (/function\s+norm53\s*\([\s\S]{0,160}?guardSq53\s*\(/.test(stripped)) {
        findings.push({
          bugClass: "CLASS-10 [NORM53_B_LIMB_PARITY_LOSS]",
          file: rel,
          line: 1,
          detail: "norm53 guards with CEIL_SQ53 (94,906,265) instead of CEIL_B_NORM53 (67,108,863), allowing 2*b^2 > 2^53 - 1 odd->even parity loss."
        });
      }
    }
  }

  // Scan declarative view.html partials for CLASS-05 UI Mount Drift
  const htmlViews = [];
  walkFilesByExt(path.join(RESEARCH_ROOT, "apps"), ".html", htmlViews);
  const btnTagRe = /<button\b([^>]*)>/gi;
  const docTitleRe = /<[a-z0-9-]+\b[^>]*\bdata-doc\s*=\s*[\x22\x27][^\x22\x27]+[\x22\x27][^>]*\btitle\s*=\s*[\x22\x27]/gi;

  for (let h = 0; h < htmlViews.length; h++) {
    const fp = htmlViews[h];
    const rel = path.relative(REPO_ROOT, fp).replace(/\\/g, "/");
    const html = fs.readFileSync(fp, "utf8");
    let mb;
    btnTagRe.lastIndex = 0;
    while ((mb = btnTagRe.exec(html)) !== null) {
      if (!/\btype\s*=\s*[\x22\x27]/i.test(mb[1])) {
        const ln = html.slice(0, mb.index).split("\n").length;
        findings.push({
          bugClass: "CLASS-05 [UI_MOUNT_DRIFT]",
          file: rel,
          line: ln,
          detail: "<button> missing explicit type=\x22button\x22 attribute."
        });
      }
    }
    let md;
    docTitleRe.lastIndex = 0;
    while ((md = docTitleRe.exec(html)) !== null) {
      const ln = html.slice(0, md.index).split("\n").length;
      findings.push({
        bugClass: "CLASS-05 [UI_MOUNT_DRIFT]",
        file: rel,
        line: ln,
        detail: "[data-doc] host carries native title=\x22...\x22 attribute (causes double white browser tooltip over 1-2-3 spring whisper)."
      });
    }
  }

  return findings;
}

function loadHeadlessKernelSandbox(optSkip53Heavy) {
  const sb = makeStubDomSandbox({});
  sb.DQF = {};
  const skipSet = optSkip53Heavy
    ? { "zint_wasm.js": 1, "vec_expr.js": 1, "wire_ecc.js": 1, "prime_kernel.js": 1 }
    : Object.create(null);
  for (let i = 0; i < KERNEL_LOAD_ORDER.length; i++) {
    if (skipSet[KERNEL_LOAD_ORDER[i]]) continue;
    const fp = path.join(REPO_ROOT, "src", KERNEL_LOAD_ORDER[i]);
    if (!fs.existsSync(fp)) continue;
    const code = fs.readFileSync(fp, "utf8");
    vm.runInContext(code, sb, { filename: KERNEL_LOAD_ORDER[i] });
  }
  return sb;
}

function inspectUiFormatReadiness(filterTok, optSb) {
  const sb = optSb || loadHeadlessKernelSandbox();
  const tok = String(filterTok || "").trim().toLowerCase();
  const pgOps = (sb.DQF && sb.DQF.pageCartridge && sb.DQF.pageCartridge.ops) ? sb.DQF.pageCartridge.ops : null;
  if (!pgOps || typeof pgOps.auditHtmlFormat !== "function") {
    return [];
  }
  const targets = [
    { label: "app.music_lab (apps/music_lab/view.html)", fp: path.join(RESEARCH_ROOT, "apps", "music_lab", "view.html"), maxUndrawered: 14 },
    { label: "app.rosetta_solver (apps/rosetta_solver/view.html)", fp: path.join(RESEARCH_ROOT, "apps", "rosetta_solver", "view.html"), maxUndrawered: 14 },
    { label: "app.ui_playground (apps/ui_playground/view.html)", fp: path.join(RESEARCH_ROOT, "apps", "ui_playground", "view.html"), maxUndrawered: 14 },
    { label: "app.studio_v4 (apps/studio_v4/view.html)", fp: path.join(RESEARCH_ROOT, "apps", "studio_v4", "view.html"), maxUndrawered: 14 },
    { label: "dqf_chess.html (Archetype 2: Board & Coach)", fp: path.join(RESEARCH_ROOT, "web", "dqf_chess.html"), maxUndrawered: 24 },
    { label: "dqf_nourish_move.html (Archetype 3: Daily Planner)", fp: path.join(RESEARCH_ROOT, "web", "dqf_nourish_move.html"), maxUndrawered: 24 },
    { label: "dqf_orbital_planner.html (Archetype 3: Daily Planner)", fp: path.join(RESEARCH_ROOT, "web", "dqf_orbital_planner.html"), maxUndrawered: 24 },
    { label: "dqf_kinematic_trainer.html (Archetype 7: Guided Step Flow)", fp: path.join(RESEARCH_ROOT, "web", "dqf_kinematic_trainer.html"), maxUndrawered: 24 }
  ];
  const out = [];
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    if (!fs.existsSync(t.fp)) continue;
    if (tok && t.label.toLowerCase().indexOf(tok) < 0) continue;
    const html = fs.readFileSync(t.fp, "utf8");
    const rep = pgOps.auditHtmlFormat(html, { maxUndrawered: t.maxUndrawered });
    out.push({
      target: t.label,
      file: path.relative(REPO_ROOT, t.fp).replace(/\\/g, "/"),
      report: rep
    });
  }
  return out;
}

function inspectKernelTopologyHeadless() {
  const sb = loadHeadlessKernelSandbox(false);
  const topo = sb.DQF.ui.inspectWiringTopology("", true);
  if (typeof sb.DQF.buildMinimalWorkerSource === "function" && typeof sb.DQF.catalog === "function") {
    const cat = sb.DQF.catalog();
    const sb53 = loadHeadlessKernelSandbox(true);
    const optWireTargets = { "zint.uleb128": 1, "dqf.wire_ecc": 1, "wire.radix5_48": 1, "wire.rosetta_10x5": 1, "wire.agent_0xdb": 1 };
    for (let b = 0; b < cat.bricks.length; b++) {
      const entry = cat.bricks[b];
      const bid = entry.id;
      const wSrc = sb.DQF.buildMinimalWorkerSource([bid]);
      if (wSrc.indexOf(bid) < 0 && topo.rootCauses.indexOf(bid) < 0) {
        topo.rootCauses.push(bid + " [CLASS-19 missing defineBrick optInstallerFn]");
      }
      const optList = Array.isArray(entry.optional) ? entry.optional : [];
      let touchesWireOrZint = false;
      for (let oi = 0; oi < optList.length; oi++) {
        if (optWireTargets[optList[oi]]) {
          touchesWireOrZint = true;
          break;
        }
      }
      if (touchesWireOrZint && sb53.DQF && sb53.DQF.bricks && sb53.DQF.bricks[bid] && typeof sb53.DQF.bricks[bid].verify === "function") {
        let ok53 = false;
        let err53 = "";
        try {
          ok53 = sb53.DQF.bricks[bid].verify() !== false;
        } catch (e53) {
          ok53 = false;
          err53 = String(e53 && e53.message ? e53.message : e53);
        }
        if (!ok53) {
          topo.rootCauses.push(bid + " [CLASS-53 53-bit optional-wire/zint fallback failure" + (err53 ? ": " + err53 : "") + "]");
        }
      }
    }
  }
  topo._sb = sb;
  return topo;
}

function inspectCompiledAppWiring(filterTok) {
  const tok = String(filterTok || "").trim().toLowerCase();
  const apps = [
    path.join(RESEARCH_ROOT, "web", "dqf_music_lab.html"),
    path.join(RESEARCH_ROOT, "web", "rosetta_solver.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_ui_playground.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_deck.html")
  ];
  const scriptRe = /<script(\b[^>]*)>([\s\S]*?)<\/script>/gi;
  const reports = [];

  for (let i = 0; i < apps.length; i++) {
    const fp = apps[i];
    if (!fs.existsSync(fp)) continue;
    const base = path.basename(fp);
    if (tok && base.toLowerCase().indexOf(tok) < 0) continue;
    const html = fs.readFileSync(fp, "utf8");
    const jsonById = Object.create(null);
    const execScripts = [];
    let m;
    scriptRe.lastIndex = 0;
    while ((m = scriptRe.exec(html)) !== null) {
      const attrs = m[1] || "";
      const body = m[2] || "";
      if (/application\/json/i.test(attrs)) {
        const mId = attrs.match(/\bid\s*=\s*[\x22\x27]([^\x22\x27]+)[\x22\x27]/i);
        if (mId) jsonById[mId[1]] = body;
      } else {
        execScripts.push(body);
      }
    }
    const sb = makeStubDomSandbox(jsonById);
    for (let s = 0; s < execScripts.length; s++) {
      vm.runInContext(execScripts[s], sb, { filename: base + "#s" + s });
    }
    if (sb.DQF && sb.DQF.ui && typeof sb.DQF.ui.inspectWiringTopology === "function") {
      if (sb.DQF.deckMode && Array.isArray(sb.DQF.appOrder)) {
        for (let a = 0; a < sb.DQF.appOrder.length; a++) {
          const aid = sb.DQF.appOrder[a];
          sb.DQF.mountApp(aid, sb.document.getElementById("deckStage"));
          const snap = sb.DQF.ui.inspectWiringTopology(aid, false);
          reports.push({ file: base, appId: aid, snap: snap });
        }
      } else {
        const snap = sb.DQF.ui.inspectWiringTopology("", false);
        reports.push({ file: base, appId: snap.appId, snap: snap });
      }
    }
  }
  return reports;
}

function main() {
  const argv = process.argv.slice(2);
  let mode = "investigate";
  let filterTok = "";
  let asJson = false;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--wiring") {
      mode = "wiring";
      if (argv[i + 1] && argv[i + 1].indexOf("--") !== 0) filterTok = argv[++i];
    } else if (a === "--mermaid") {
      mode = "mermaid";
      if (argv[i + 1] && argv[i + 1].indexOf("--") !== 0) filterTok = argv[++i];
    } else if (a === "--ui-format") {
      mode = "ui_format";
      if (argv[i + 1] && argv[i + 1].indexOf("--") !== 0) filterTok = argv[++i];
    } else if (a === "--probe-seams") {
      mode = "probe_seams";
      if (argv[i + 1] && argv[i + 1].indexOf("--") !== 0) filterTok = argv[++i];
    } else if (a === "--json") {
      asJson = true;
    }
  }

  if (mode === "probe_seams") {
    const sb = loadHeadlessKernelSandbox();
    const uiOps = (sb && sb.DQF && sb.DQF.ui) ? sb.DQF.ui : null;
    if (!uiOps || typeof uiOps.probeAllSeams !== "function") {
      console.error("[DQF SEAM PROBE FAIL] DQF.ui.probeAllSeams unavailable.");
      process.exit(1);
    }
    const rep = uiOps.probeAllSeams(filterTok || "app.music_lab");
    if (asJson) {
      console.log(JSON.stringify(rep, null, 2));
    } else {
      console.log("[DQF GATE 3S LIVE SEAM PROBE] " + rep.passCount + "/" + rep.totalSeams + " PASS (" + rep.elapsedMs + " ms)");
      for (let s = 0; s < rep.seams.length; s++) {
        const it = rep.seams[s];
        console.log("  [" + (it.ok ? "PASS" : "FAIL") + "] " + it.seamId.padEnd(26, " ") + " (" + it.port + ") -> " + it.status);
      }
    }
    if (!rep.ok) process.exit(1);
    return;
  }

  if (mode === "ui_format") {
    const uiReps = inspectUiFormatReadiness(filterTok, null);
    let hardViolations = 0;
    let totalConvertTabs = 0;
    for (let u = 0; u < uiReps.length; u++) {
      hardViolations += uiReps[u].report.hardIssues.length;
      totalConvertTabs += uiReps[u].report.needsConversionCount;
    }
    if (asJson) {
      console.log(JSON.stringify({ ok: hardViolations === 0, hardViolations: hardViolations, conversionCandidates: totalConvertTabs, apps: uiReps }, null, 2));
      if (hardViolations > 0) process.exit(1);
      return;
    }
    console.log("[DQF PG1 UI FORMAT & CONVERSION READINESS SCORECARD]");
    for (let u = 0; u < uiReps.length; u++) {
      const item = uiReps[u];
      const r = item.report;
      console.log("  * " + item.target + " -> readiness=" + r.readinessBps + " bps (" + (r.convertedCount + r.compactOkCount) + "/" + r.panelCount + " panels ready, " + r.needsConversionCount + " convert candidate(s))");
      for (let p = 0; p < r.panels.length; p++) {
        const pan = r.panels[p];
        const zStr = "Z1=" + pan.zones.z1 + ",Z2=" + pan.zones.z2 + ",Z3=" + pan.zones.z3;
        console.log("      [" + pan.status + "] " + pan.panelId + " (" + zStr + " | undrawered=" + pan.undraweredControls + "/" + pan.totalControls + " ctrls | drawers=" + pan.drawerCount + " | hexOut=" + pan.exposedHexInputs + ")");
        for (let rc = 0; rc < pan.recommendations.length; rc++) {
          console.log("        -> " + pan.recommendations[rc]);
        }
      }
    }
    if (hardViolations > 0) process.exit(1);
    return;
  }

  if (mode === "wiring" || mode === "mermaid") {
    const reps = inspectCompiledAppWiring(filterTok);
    if (asJson) {
      console.log(JSON.stringify(reps, null, 2));
      return;
    }
    for (let r = 0; r < reps.length; r++) {
      const it = reps[r];
      console.log("=== " + it.file + " :: " + it.appId + " ===");
      console.log(mode === "mermaid" ? it.snap.mermaidFlowchart : it.snap.asciiSchematic);
      console.log("");
    }
    return;
  }

  const kernelTopo = inspectKernelTopologyHeadless();
  const classFindings = runSixClassPreventativeScan();
  if (kernelTopo._sb && kernelTopo._sb.DQF && typeof kernelTopo._sb.DQF.auditSignalWiring === "function") {
    const sigCheck = kernelTopo._sb.DQF.auditSignalWiring("", true);
    if (!sigCheck.ok && Array.isArray(sigCheck.faults)) {
      for (let sf = 0; sf < sigCheck.faults.length; sf++) {
        const fl = sigCheck.faults[sf];
        classFindings.push({
          bugClass: "CLASS-31 [" + fl.code + "]",
          file: fl.entityId,
          line: 1,
          detail: fl.detail
        });
      }
    }
  }
  if (kernelTopo._sb && kernelTopo._sb.DQF && kernelTopo._sb.DQF.bricks) {
    const bricksLive = kernelTopo._sb.DQF.bricks;
    const dqfRoot = path.join(REPO_ROOT, "src", "dqf");
    function walkDqfUnits(dir) {
      let acc = [];
      if (!fs.existsSync(dir)) return acc;
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (let ei = 0; ei < entries.length; ei++) {
        const fp = path.join(dir, entries[ei].name);
        if (entries[ei].isDirectory()) acc = acc.concat(walkDqfUnits(fp));
        else if (entries[ei].name.endsWith(".dqf")) acc.push(fp);
      }
      return acc;
    }
    const dqfUnits = walkDqfUnits(dqfRoot);
    for (let ui = 0; ui < dqfUnits.length; ui++) {
      const uPath = dqfUnits[ui];
      const uRel = path.relative(REPO_ROOT, uPath);
      const uTxt = fs.readFileSync(uPath, "utf8");
      const portToBrick = Object.create(null);
      const wRe = /\/\s*wedge\s+([A-Za-z_]\w*)\s*=\s*bind\(\x22([^\x22]+)\x22/g;
      let wm;
      while ((wm = wRe.exec(uTxt)) !== null) {
        portToBrick[wm[1]] = wm[2];
      }
      const aliasToBrick = Object.create(null);
      const aRe = /\bLET\s+([A-Za-z_]\w*)\s*=[^\n;]*?\b([A-Za-z_]\w*)\.ops\b(?!\s*\.)/g;
      let am;
      while ((am = aRe.exec(uTxt)) !== null) {
        if (portToBrick[am[2]]) aliasToBrick[am[1]] = portToBrick[am[2]];
      }
      const uLines = uTxt.split(/\r?\n/);
      for (let li = 0; li < uLines.length; li++) {
        const rawLn = uLines[li].split("--")[0];
        for (const pVar of Object.keys(portToBrick)) {
          const bId = portToBrick[pVar];
          const bObj = bricksLive[bId];
          if (!bObj) continue;
          const pCallRe = new RegExp("\\b" + pVar + "\\.ops\\.([A-Za-z_]\\w*)\\s*\\(", "g");
          let pm;
          while ((pm = pCallRe.exec(rawLn)) !== null) {
            if (typeof (bObj.ops && bObj.ops[pm[1]]) !== "function") {
              classFindings.push({
                bugClass: "CLASS-65 [DEAD_PORT_OPS_CALL]",
                file: uRel,
                line: li + 1,
                detail: pVar + ".ops." + pm[1] + "() missing on bound brick '" + bId + "'"
              });
            }
          }
        }
        for (const aVar of Object.keys(aliasToBrick)) {
          const bId = aliasToBrick[aVar];
          const bObj = bricksLive[bId];
          if (!bObj) continue;
          const aCallRe = new RegExp("(?<!\\?\\s*" + aVar + "\\.\\w+\\s*\\([\\s\\S]{0,40})\\b" + aVar + "\\.([A-Za-z_]\\w*)\\s*\\(", "g");
          let cm;
          while ((cm = aCallRe.exec(rawLn)) !== null) {
            const fnName = cm[1];
            const guardRe = new RegExp("\\b" + aVar + "\\." + fnName + "\\b");
            const beforeCall = rawLn.slice(0, cm.index);
            if (guardRe.test(beforeCall)) continue;
            if (typeof (bObj.ops && bObj.ops[fnName]) !== "function") {
              classFindings.push({
                bugClass: "CLASS-65 [DEAD_PORT_OPS_CALL]",
                file: uRel,
                line: li + 1,
                detail: aVar + "." + fnName + "() missing on bound brick '" + bId + "'"
              });
            }
          }
        }
      }
    }
  }
  const uiFormatChecks = inspectUiFormatReadiness("", kernelTopo._sb);
  for (let u = 0; u < uiFormatChecks.length; u++) {
    const ur = uiFormatChecks[u];
    for (let h = 0; h < ur.report.hardIssues.length; h++) {
      classFindings.push({
        bugClass: "CLASS-20 [PG1_ZONE_VIOLATION]",
        file: ur.file,
        line: 1,
        detail: ur.report.hardIssues[h]
      });
    }
  }
  const ok = (kernelTopo.rootCauses.length === 0 && classFindings.length === 0);
  const dtMs = Date.now() - T0_MS;

  if (asJson) {
    console.log(JSON.stringify({
      ok: ok,
      elapsedMs: dtMs,
      brickCount: kernelTopo.brickCount,
      passCount: kernelTopo.passCount,
      rootCauses: kernelTopo.rootCauses,
      classFindings: classFindings
    }, null, 2));
  } else {
    console.log("[DQF AUTO-INVESTIGATE & ROOT-CAUSE SCAN (" + dtMs + " ms)]");
    console.log("  • Topological SISO Kernel DAG : " + kernelTopo.passCount + "/" + kernelTopo.brickCount + " PASS (Root-Cause Faults: " + (kernelTopo.rootCauses.length ? kernelTopo.rootCauses.join(", ") : "0") + ")");
    console.log("  • 6-Class Preventative Linter : " + (classFindings.length === 0 ? "0 issues across src/ & apps/ ✓" : (classFindings.length + " finding(s)!")));
    for (let f = 0; f < classFindings.length; f++) {
      const fn = classFindings[f];
      console.log("    [" + fn.bugClass + "] " + fn.file + ":" + fn.line + " -> " + fn.detail);
    }
  }

  if (!ok) process.exit(1);
}

main();
