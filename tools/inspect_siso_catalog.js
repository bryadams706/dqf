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
const args = process.argv.slice(2);
const asJson = args.indexOf("--json") >= 0;
const withApps = args.indexOf("--with-apps") >= 0;
const filterId = args.filter(function (a) { return a.indexOf("--") !== 0; })[0] || "";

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
  TextEncoder: typeof TextEncoder !== "undefined" ? TextEncoder : undefined,
  TextDecoder: typeof TextDecoder !== "undefined" ? TextDecoder : undefined,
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
  decodeURIComponent,
  DQF: { deckMode: true }
};
ctx.globalThis = ctx;
ctx.self = ctx;
vm.createContext(ctx);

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

for (let i = 0; i < CORE_BRICK_FILES.length; i++) {
  const fp = path.join(REPO_ROOT, "src", CORE_BRICK_FILES[i]);
  if (fs.existsSync(fp)) {
    vm.runInContext(fs.readFileSync(fp, "utf8"), ctx);
  }
}

if (withApps) {
  const appRoots = [
    path.join(REPO_ROOT, "research_private", "apps"),
    path.join(REPO_ROOT, "..", "dqf-research", "apps")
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
}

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
  if (Array.isArray(b.doc.guards) && b.doc.guards.length) {
    console.log("  guards  : " + b.doc.guards.join(" | "));
  }
  if (opsStr) console.log(" " + opsStr);
}
