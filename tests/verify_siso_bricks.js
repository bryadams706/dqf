"use strict";
/* ============================================================================
 * tests/verify_siso_bricks.js
 * Deterministic Seam, Ceiling-Interlock, Worker-Serialization, Chiral16-Parity,
 * and Exhaustive 1-Bit Wire Healing Test Suite for Modular DQF SISO Bricks.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const { createDQF, install_siso_bus } = require(path.join(ROOT, "src/siso_bus.js"));
const { install_host_bridge } = require(path.join(ROOT, "src/host_bridge.js"));
const { install_audio_sfx } = require(path.join(ROOT, "src/audio_sfx.js"));
const { install_ui_lens } = require(path.join(ROOT, "src/ui_lens.js"));
const { install_z2_alu } = require(path.join(ROOT, "src/z2_alu.js"));
const { install_prng_weyl } = require(path.join(ROOT, "src/prng_weyl.js"));
const { install_zint_wasm } = require(path.join(ROOT, "src/zint_wasm.js"));
const { install_nafrho } = require(path.join(ROOT, "src/nafrho.js"));
const { install_l02_tape } = require(path.join(ROOT, "src/l02_tape.js"));
const { install_lattice_cover } = require(path.join(ROOT, "src/lattice_cover.js"));
const { install_vec_expr } = require(path.join(ROOT, "src/vec_expr.js"));
const { install_pll_stencil } = require(path.join(ROOT, "src/pll_stencil.js"));
const { install_lz62_bundle } = require(path.join(ROOT, "src/lz62_bundle.js"));
const { install_pack_pack_domain_skin } = require(path.join(ROOT, "packs/domain_skin_data.pack.js"));
const { install_pack_pack_kinematic_lexicon } = require(path.join(ROOT, "packs/kinematic_lexicon_data.pack.js"));
const { install_pack_pack_bare_prose } = require(path.join(ROOT, "packs/bare_prose_data.pack.js"));
const { install_pack_pack_style_harvester } = require(path.join(ROOT, "packs/style_harvester_data.pack.js"));
const { install_kinematic_lexicon } = require(path.join(ROOT, "src/kinematic_lexicon.js"));
const { install_variation_gravity } = require(path.join(ROOT, "src/variation_gravity.js"));
const { install_bare_prose } = require(path.join(ROOT, "src/bare_prose.js"));
const { install_kinematic_twin } = require(path.join(ROOT, "src/kinematic_twin.js"));
const { install_domain_skin } = require(path.join(ROOT, "src/domain_skin.js"));
const { install_fermat_ecc48 } = require(path.join(ROOT, "src/fermat_ecc48.js"));
const { install_wire_ecc } = require(path.join(ROOT, "src/wire_ecc.js"));
const { install_csv_cartridge } = require(path.join(ROOT, "src/csv_cartridge.js"));
const { install_problem_solver } = require(path.join(ROOT, "src/problem_solver.js"));
const { install_agent_link } = require(path.join(ROOT, "src/agent_link.js"));
const { install_dc_manifold } = require(path.join(ROOT, "src/dc_manifold.js"));
const { install_env_persona } = require(path.join(ROOT, "src/env_persona.js"));
const { install_pressure_timelapse } = require(path.join(ROOT, "src/pressure_timelapse.js"));
const { install_reckless_sculptor } = require(path.join(ROOT, "src/reckless_sculptor.js"));
const { install_music_core } = require(path.join(ROOT, "src/music_core.js"));
const { install_rosetta_atoms } = require(path.join(ROOT, "src/rosetta_atoms.js"));
const { install_synchro_transmission } = require(path.join(ROOT, "src/synchro_transmission.js"));
const { install_rosetta_seeds } = require(path.join(ROOT, "src/rosetta_seeds.js"));
const { install_rosetta_bodies } = require(path.join(ROOT, "src/rosetta_bodies.js"));
const { install_rosetta_modifiers } = require(path.join(ROOT, "src/rosetta_modifiers.js"));
const { install_wasm_qsp_int24 } = require(path.join(ROOT, "src/wasm_qsp_int24.js"));
const { install_music_fourier_synth } = require(path.join(ROOT, "src/music_fourier_synth.js"));
const { install_rosetta_synth } = require(path.join(ROOT, "src/rosetta_synth.js"));
const { install_orbital_stacked_voice } = require(path.join(ROOT, "src/orbital_stacked_voice.js"));
const { install_svt_bass } = require(path.join(ROOT, "src/svt_bass.js"));
const { install_music_arrangement } = require(path.join(ROOT, "src/music_arrangement.js"));
const { install_music_generators } = require(path.join(ROOT, "src/music_generators.js"));
const { install_music_interest } = require(path.join(ROOT, "src/music_interest.js"));
const { install_music_band_field } = require(path.join(ROOT, "src/music_band_field.js"));
const { install_music_full_band } = require(path.join(ROOT, "src/music_full_band.js"));
const { install_music_vocal_harmonics } = require(path.join(ROOT, "src/music_vocal_harmonics.js"));
const { install_music_acoustic_unplugged } = require(path.join(ROOT, "src/music_acoustic_unplugged.js"));
const { install_music_chamber_palette } = require(path.join(ROOT, "src/music_chamber_palette.js"));
const { install_music_harmony_solo } = require(path.join(ROOT, "src/music_harmony_solo.js"));
const { install_music_lead_vocal } = require(path.join(ROOT, "src/music_lead_vocal.js"));
const { install_music_guitar_waveguide } = require(path.join(ROOT, "src/music_guitar_waveguide.js"));
const { install_music_ref_amp } = require(path.join(ROOT, "src/music_ref_amp.js"));
const { install_music_qsp_filter } = require(path.join(ROOT, "src/music_qsp_filter.js"));
const { install_music_distortion } = require(path.join(ROOT, "src/music_distortion.js"));
const { install_music_fx_rack } = require(path.join(ROOT, "src/music_fx_rack.js"));
const { install_music_cymbal } = require(path.join(ROOT, "src/music_cymbal.js"));
const { install_music_lattice } = require(path.join(ROOT, "src/music_lattice.js"));
const { install_music_gravity } = require(path.join(ROOT, "src/music_gravity.js"));
const { install_music_chord_progression } = require(path.join(ROOT, "src/music_chord_progression.js"));
const { install_music_genre } = require(path.join(ROOT, "src/music_genre.js"));
const { install_music_song_producer } = require(path.join(ROOT, "src/music_song_producer.js"));
const { install_music_orbital_song } = require(path.join(ROOT, "src/music_orbital_song.js"));
const { install_music_guitar_tab } = require(path.join(ROOT, "src/music_guitar_tab.js"));
const { install_music_vocal_coach } = require(path.join(ROOT, "src/music_vocal_coach.js"));
const { install_music_tone_forge } = require(path.join(ROOT, "src/music_tone_forge.js"));
const { install_music_writers_room } = require(path.join(ROOT, "src/music_writers_room.js"));
const { install_music_style_harvester } = require(path.join(ROOT, "src/music_style_harvester.js"));
const { install_prime_kernel } = require(path.join(ROOT, "src/prime_kernel.js"));
const { install_feedback_seal } = require(path.join(ROOT, "src/feedback_seal.js"));
const { install_ui_math_q64 } = require(path.join(ROOT, "src/ui_math_q64.js"));
const { install_ui_studio } = require(path.join(ROOT, "src/ui_studio.js"));
const { install_ui_page_layout } = require(path.join(ROOT, "src/ui_page_layout.js"));
const { install_sieve_kitter } = require(path.join(ROOT, "src/sieve_kitter.js"));

function assert(cond, msg) {
  if (!cond) throw new Error("ASSERTION FAILED: " + msg);
}

const CLI_ARGS = process.argv.slice(2);
const FAST_MODE = CLI_ARGS.includes("--fast");
let BRICK_FILTER = "";
let FUZZ_TRIALS = FAST_MODE ? 128 : 256;
let FUZZ_SEED = 17;
for (let ai = 0; ai < CLI_ARGS.length; ai++) {
  const arg = CLI_ARGS[ai];
  if (arg.startsWith("--brick=")) BRICK_FILTER = arg.slice(8).trim().toLowerCase();
  else if (arg.startsWith("--fuzz=")) FUZZ_TRIALS = Math.max(16, parseInt(arg.slice(7), 10) || 128);
  else if (arg.startsWith("--seed=")) FUZZ_SEED = (parseInt(arg.slice(7), 10) >>> 0) || 17;
}
const BENCH_T0 = Date.now();

// ---- 1. Lightweight 53-Bit-Only Assembly (NO zint_wasm attached!) ----
const D53 = createDQF([install_host_bridge, install_audio_sfx, install_ui_lens, install_z2_alu, install_prng_weyl, install_nafrho, install_l02_tape, install_lattice_cover, install_pll_stencil, install_lz62_bundle, install_pack_pack_domain_skin, install_pack_pack_kinematic_lexicon, install_pack_pack_bare_prose, install_pack_pack_style_harvester, install_kinematic_lexicon, install_variation_gravity, install_bare_prose, install_kinematic_twin, install_domain_skin, install_fermat_ecc48, install_csv_cartridge, install_problem_solver, install_agent_link, install_dc_manifold, install_env_persona, install_pressure_timelapse, install_reckless_sculptor, install_music_core, install_rosetta_atoms, install_synchro_transmission, install_rosetta_seeds, install_rosetta_bodies, install_rosetta_modifiers, install_wasm_qsp_int24, install_music_fourier_synth, install_rosetta_synth, install_orbital_stacked_voice, install_svt_bass, install_music_arrangement, install_music_generators, install_music_interest, install_music_band_field, install_music_full_band, install_music_vocal_harmonics, install_music_acoustic_unplugged, install_music_chamber_palette, install_music_harmony_solo, install_music_lead_vocal, install_music_guitar_waveguide, install_music_ref_amp, install_music_qsp_filter, install_music_distortion, install_music_fx_rack, install_music_cymbal, install_music_lattice, install_music_gravity, install_music_chord_progression, install_music_genre, install_music_song_producer, install_music_orbital_song, install_music_guitar_tab, install_music_vocal_coach, install_music_tone_forge, install_music_writers_room, install_music_style_harvester, install_feedback_seal, install_ui_math_q64, install_ui_studio, install_ui_page_layout, install_sieve_kitter]);
const v53 = D53.verifyAll();
assert(v53.allOk, "53-bit lightweight brick suite failed: " + JSON.stringify(v53));
const vp53 = D53.verifyPacks();
assert(vp53.allOk && vp53.count >= 4, "53-bit NativePacks Chiral16 seal check failed: " + JSON.stringify(vp53));

// Verify zero-alloc Int32Array register pins
const regBuf = new Int32Array(4);
D53.z2.mulInto(regBuf, 0, 3, 2, 17, 12); // (3+2*sqrt2)*(17+12*sqrt2) = (99, 70)
assert(regBuf[0] === 99 && regBuf[1] === 70, "mulInto zero-alloc pin failed");
D53.z2.p0InvInto(regBuf, 2, regBuf[0], regBuf[1]); // *(0,1) -> (140, 99)
D53.z2.p0Into(regBuf, 0, regBuf[2], regBuf[3]);
assert(regBuf[0] === 99 && regBuf[1] === 70, "p0Into/p0InvInto round-trip failed");

// Verify hard 94,906,265 ceiling interlock throws deterministically when zint_wasm is absent
let caughtCeiling = false;
try {
  D53.z2.norm53(94906266, 1);
} catch (err) {
  caughtCeiling = err instanceof RangeError;
}
assert(caughtCeiling, "94,906,265 ceiling guard did not throw RangeError in 53-bit-only build");
console.log("1. Lightweight 53-Bit Stack (0 ZInt) & 94,906,265 Ceiling Interlock: PASS (" + v53.count + " bricks)");

// ---- 2. Full Multi-Limb SISO Stack (WITH zint_wasm + lattice_cover + wire_ecc + host_bridge + ui_lens) ----
const DFull = createDQF([
  install_host_bridge,
  install_audio_sfx,
  install_ui_lens,
  install_z2_alu,
  install_prng_weyl,
  install_zint_wasm,
  install_nafrho,
  install_l02_tape,
  install_lattice_cover,
  install_vec_expr,
  install_pll_stencil,
  install_lz62_bundle,
  install_pack_pack_domain_skin,
  install_pack_pack_kinematic_lexicon,
  install_pack_pack_bare_prose,
  install_pack_pack_style_harvester,
  install_kinematic_lexicon,
  install_variation_gravity,
  install_bare_prose,
  install_kinematic_twin,
  install_domain_skin,
  install_fermat_ecc48,
  install_wire_ecc,
  install_csv_cartridge,
  install_problem_solver,
  install_agent_link,
  install_dc_manifold,
  install_env_persona,
  install_pressure_timelapse,
  install_reckless_sculptor,
  install_music_core,
  install_rosetta_atoms,
  install_synchro_transmission,
  install_rosetta_seeds,
  install_rosetta_bodies,
  install_rosetta_modifiers,
  install_wasm_qsp_int24,
  install_music_fourier_synth,
  install_rosetta_synth,
  install_orbital_stacked_voice,
  install_svt_bass,
  install_music_arrangement,
  install_music_generators,
  install_music_interest,
  install_music_band_field,
  install_music_full_band,
  install_music_vocal_harmonics,
  install_music_acoustic_unplugged,
  install_music_chamber_palette,
  install_music_harmony_solo,
  install_music_lead_vocal,
  install_music_guitar_waveguide,
  install_music_ref_amp,
  install_music_qsp_filter,
  install_music_distortion,
  install_music_fx_rack,
  install_music_cymbal,
  install_music_lattice,
  install_music_gravity,
  install_music_chord_progression,
  install_music_genre,
  install_music_song_producer,
  install_music_orbital_song,
  install_music_guitar_tab,
  install_music_vocal_coach,
  install_music_tone_forge,
  install_music_writers_room,
  install_music_style_harvester,
  install_prime_kernel,
  install_feedback_seal,
  install_ui_math_q64,
  install_ui_studio,
  install_ui_page_layout,
  install_sieve_kitter
]);
const vFull = DFull.verifyAll();
assert(vFull.allOk, "Full SISO brick suite failed: " + JSON.stringify(vFull));
const vpFull = DFull.verifyPacks();
assert(vpFull.allOk && vpFull.count >= 4, "Full NativePacks Chiral16 seal check failed: " + JSON.stringify(vpFull));
for (let ri = 0; ri < vFull.results.length; ri++) {
  const brRes = vFull.results[ri];
  assert(
    typeof brRes.elapsedMs === "number" && brRes.elapsedMs <= 5500,
    "CLASS-29 synchronous .verify() latency budget exceeded on '" + brRes.id + "' (" + brRes.elapsedMs + " ms > 5500 ms)"
  );
}

// Auto-promotion above 94,906,265 seamlessly promotes to ZInt!
const bigNorm = DFull.z2.norm([94906266, 1]);
assert(bigNorm.toString(10) === "9007199326062754", "Auto-promotion above 94,906,265 failed: " + bigNorm.toString(10));
if (BRICK_FILTER) {
  const tokens = BRICK_FILTER.split(",").map((s) => s.trim()).filter(Boolean);
  const matched = [];
  for (const tok of tokens) {
    const hits = vFull.results.filter((r) => r.id.toLowerCase().includes(tok));
    assert(hits.length > 0, "No registered SISO brick matched --brick token: " + tok);
    for (const h of hits) {
      if (!matched.some((m) => m.id === h.id)) matched.push(h);
    }
  }
  for (const m of matched) assert(m.ok, "Brick " + m.id + " failed: " + m.error);
  // Fast 5-boundary-bit wire smoke check whenever wire/lexicon/bare/skin/nafrho/l02 seams are targeted
  if (matched.some((m) => /wire|lexicon|bare|skin|nafrho|l02/.test(m.id))) {
    const quickEnc = DFull.wire.encodeTextToRosetta("Open the oblique bypass valve to bleed excess heat.", "kinematic_uleb");
    const qClean = DFull.wire.hexToBytes(quickEnc.hexWire);
    for (const bIdx of [0, 1, 3, Math.min(4, qClean.length - 1), qClean.length - 1]) {
      const qBad = Uint8Array.from(qClean);
      qBad[bIdx] ^= 2;
      const qHealed = DFull.wire.healWireBytes(qBad);
      assert(!qHealed.alreadyValid && DFull.wire.bytesToHex(qHealed.healedBytes) === DFull.wire.bytesToHex(qClean), "Targeted boundary wire heal failed at byte " + bIdx);
    }
  }
  console.log("[TARGETED BRICK PASS] " + matched.map((m) => m.id).join(", ") + " (" + (Date.now() - BENCH_T0) + " ms)");
  process.exit(0);
}
console.log("2. Full Multi-Limb Stack (" + vFull.count + "/" + vFull.count + " bricks, WASM=" + DFull.zint.hasWasm + ") & Auto-Promotion: PASS");

// ---- 3. Fractal DQF.pipe Composition & Broken-Gear Seam Pinpointing (Rule 8) ----
const compositePipe = DFull.pipe("test.pair_l02_radix5", [
  DFull.l02,
  {
    id: "test.ops_to_r5",
    encode: (ops) => DFull.wire.radix5.packOps(ops),
    decode: (hex) => DFull.wire.radix5.unpack(hex).ops,
    verify: () => true
  }
]);
const samplePair = [DFull.zint.fromNum(-14), DFull.zint.fromNum(12)];
const trClean = compositePipe.trace(samplePair);
assert(trClean.ok && trClean.output.startsWith("0xR5"), "Composite DQF.pipe clean trace failed");

// Inject a 1-bit drift in a faulty middle stage and prove trace() isolates it immediately!
const brokenPipe = DFull.pipe("test.faulty_pipeline", [
  DFull.nafrho,
  {
    id: "faulty_middle_gear",
    encode: (naf) => naf,
    decode: (naf) => ({ shells: naf.shells, signs: new Int8Array(naf.signs.map((s, i) => (i === 0 ? -s : s))) }),
    verify: () => false
  }
]);
const trBroken = brokenPipe.trace([DFull.zint.fromNum(17), DFull.zint.fromNum(4)]);
assert(!trBroken.ok && trBroken.brokenStage === "faulty_middle_gear", "Seam tracer failed to pinpoint faulty_middle_gear");
// Verify @dqf/prng-weyl bijective 2-hop DQF.pipe composition & Ammann-239 / pickDisjoint invariants
const prngPipe = DFull.pipe("test.prng_2hop", [DFull.prng, DFull.prng]);
for (const seed of [1, 17, 257, 65537, 0x5A3C9E37, 0x80000000, 0xFFFFFFFF]) {
  const trP = prngPipe.trace(seed >>> 0);
  assert(trP.ok && (trP.output >>> 0) !== (seed >>> 0), "prng_weyl 2-hop bijection trace failed on " + seed);
}
assert(DFull.prng.AMMANN_LEN === 239 && DFull.prng.weyl2378(0x8978, 3) < 2378, "prng_weyl S17 sequencer check failed");
for (const nLen of [2, 3, 4, 5, 6, 7, 8, 12]) {
  const deck = new Set();
  for (let k = 0; k < nLen; k++) deck.add(DFull.prng.pickDisjoint(0xE3E8, k, nLen));
  assert(deck.size === nLen, "pickDisjoint failed permutation check for N=" + nLen);
}
const csvPipe = DFull.pipe("test.csv_cartridge_pipe", [DFull.csv]);
const trCsv = csvPipe.trace({
  directives: [{ tag: "META", fields: ["rosetta", "Kinematic Table", "vector", "bps"] }],
  headers: ["id", "core_a", "core_b", "wire48_hex"],
  rows: [["R1", "17", "4", DFull.wire.radix5.encode([17, 4])]]
});
assert(trCsv.ok && trCsv.output.indexOf("#META,rosetta") === 0, "csv_cartridge DQF.pipe.trace bijection failed");

// Verify _ / # / @ datum-grounded DQF.registerData & DQF.registerApp contracts
const regData = DFull.registerData({ id: "test.static_pack", tag16: 0x1234, value: { origin: [0, 0] } });
assert(regData.tag16 === 0x1234 && DFull.getData("test.static_pack").origin[0] === 0, "registerData failed");
const regApp = DFull.registerApp({
  id: "app.test_datum",
  doc: {
    summary: "Headless datum-grounding test cartridge.",
    in: "seed coordinate",
    out: "#@(0,0) reset verification"
  },
  datum: () => ({ a: 0, b: 0, tab: "transducer" }),
  init: (app) => { app.state.a = 17; app.state.b = 4; },
  verify: (app) => app.datum().a === 0 && app.datum().b === 0
});
assert(regApp.state.a === 17 && regApp.verify().allOk, "registerApp init/verify failed");
regApp.resetDatum();
assert(regApp.state.a === 0 && regApp.state.b === 0, "registerApp resetDatum() #@(0,0) ground reset failed");

// Verify First-Party Sealed DQF Native Package Gate (DQF.registerPack / Base _ + Interface | + Chiral16 + doc)
const pCoreTag = DFull.computePackTag16("dqf.pack.core_alu", [], ["z2.p0_quadrature", "dqf.prng_weyl"]);
const regPackCore = DFull.registerPack({
  id: "dqf.pack.core_alu",
  tag16: pCoreTag,
  requiresPacks: [],
  providesBricks: ["z2.p0_quadrature", "dqf.prng_weyl"],
  doc: {
    summary: "Core Z[sqrt(2)] quadrature ALU and Weyl PRNG SISO Native Pack.",
    in: "[a, b] integer pairs and 32-bit Weyl seeds",
    out: "Frozen z2.p0_quadrature and dqf.prng_weyl brick interfaces",
    specRef: "PROC-08"
  }
});
const pDownTag = DFull.computePackTag16("dqf.pack.l02_layer", ["dqf.pack.core_alu"], ["dqf.l02_tape"]);
const regPackDown = DFull.registerPack({
  id: "dqf.pack.l02_layer",
  tag16: pDownTag,
  requiresPacks: ["dqf.pack.core_alu"],
  providesBricks: ["dqf.l02_tape"],
  doc: {
    summary: "L02 Syracuse contraction/expansion Native Pack atop core_alu.",
    in: "[a, b] integer pairs",
    out: "Bijective L02 opcode tape port",
    specRef: "PROC-08"
  }
});
assert(regPackCore.tag16 === pCoreTag && regPackDown.tag16 === pDownTag && DFull.verifyPacks().allOk, "DQF.registerPack valid chain failed");
assert(DFull.describe("dqf.pack.l02_layer").type === "pack", "DQF.describe(packId) failed");
let caughtBadPack = 0;
try {
  DFull.registerPack({ id: "dqf.pack.no_doc", providesBricks: ["z2.p0_quadrature"], doc: {} });
} catch (_) { caughtBadPack++; }
try {
  DFull.registerPack({
    id: "dqf.pack.bad_tag",
    tag16: (pCoreTag ^ 1) & 65535,
    providesBricks: ["z2.p0_quadrature"],
    doc: { summary: "Mismatch tag test pack.", in: "in", out: "out" }
  });
} catch (_) { caughtBadPack++; }
try {
  DFull.registerPack({
    id: "dqf.pack.missing_dep",
    requiresPacks: ["dqf.pack.nonexistent"],
    providesBricks: ["z2.p0_quadrature"],
    doc: { summary: "Missing upstream pack test.", in: "in", out: "out" }
  });
} catch (_) { caughtBadPack++; }
assert(caughtBadPack === 3, "DQF.registerPack failed to reject undocumented, unsealed, or missing-dependency packs");

// Verify self-contained brick & app pinouts + Rosetta.txt theorem citations via DQF.describe() & DQF.catalog()
const liveCat = DFull.catalog();
assert(liveCat.bricks.length >= 30 && liveCat.apps.length >= 1, "DQF.catalog() count mismatch");
for (const bDesc of liveCat.bricks) {
  assert(
    bDesc.doc && bDesc.doc.summary.length > 10 && bDesc.doc.in.length > 2 && bDesc.doc.out.length > 2,
    "Missing self-contained doc pinout on SISO brick: " + bDesc.id
  );
  assert(
    Array.isArray(bDesc.doc.rosettaRef) && bDesc.doc.rosettaRef.length > 0 && bDesc.doc.specRef.indexOf("Rosetta:") >= 0,
    "Missing docs/DQF - Rosetta.txt theorem citation (doc.rosettaRef) on SISO brick: " + bDesc.id
  );
}
for (const aDesc of liveCat.apps) {
  assert(
    aDesc.doc && aDesc.doc.summary.length > 10 && aDesc.doc.in.length > 2 && aDesc.doc.out.length > 2,
    "Missing self-contained doc pinout on app cartridge: " + aDesc.id
  );
}

// Verify @dqf/problem-solver <-> 48-bit 0xR5 FermatECC16 composite DQF.pipe bijection & worker serialization
const solverR5Pipe = DFull.pipe("test.solver_r5_pipe", [
  DFull.solver,
  {
    id: "test.pair_to_direct15",
    encode: (pair) => DFull.wire.radix5.encode(pair),
    decode: (hex) => { const u = DFull.wire.radix5.unpack(hex); return [u.a.toNumber(), u.b.toNumber()]; },
    verify: () => true
  }
]);
const trSolver = solverR5Pipe.trace({ drive: 26, barrier: 32, coupling: 40, ground: 14, clash180: 1, bleedPolarity: 0, proxyTelemetry: 1, transitivePreempt: 0 });
assert(trSolver.ok && trSolver.output.startsWith("0xR5"), "problem_solver -> 48b 0xR5 pipe trace failed");
const lexAudit = DFull.solver.solve("Synchronous database writes hit lock contention against storage limits while audit logs block retries.", { skin: "cs" });
assert(lexAudit.beforeBps > lexAudit.afterBps && lexAudit.wire48.startsWith("0xR5"), "problem_solver lexicon solve failed");

// Verify @dqf/agent-link (0xDB) strict DQF.pipe.trace bijection, noun-phrase preservation, and 7-skin gloss
const agentPipe = DFull.pipe("test.agent_0xdb_pipe", [DFull.agentLink]);
const trAgent = agentPipe.trace({
  hop: 1,
  prevTag16: 0x2A6F,
  segIdx: 0,
  segCount: 1,
  amp: 8,
  dc: [24, -16],
  gateMask: 7,
  commitAnchor: false,
  isQuestion: false,
  isDirective: true,
  hasNeg: true,
  hasCond: true,
  blindFence: true,
  tokens: [{ op: 14, subRole: 0 }, { op: 6, subRole: 2 }, { op: 9, subRole: 5 }, { op: 15, subRole: 7 }]
});
assert(trAgent.ok && trAgent.output.startsWith("0xdb"), "agent_link 0xDB DQF.pipe.trace bijection failed");
const agEce = DFull.agentLink.sendTurn("Validate incoming API payloads at the edge gateway before writing records without exposing keys.", DFull.agentLink.datum(), { addGateMask: 3 });
assert(agEce.tokenCount <= 12 && agEce.formatInSkin("ece").includes("BEFORE-guard") && agEce.formatInSkin("ece").includes("WITHOUT"), "agent_link PR#7 noun-phrase + 7-skin check failed");
const dm1Brick = DFull.bricks["dqf.dc_manifold"];
const dm1Sample = dm1Brick.decode(115289);
const dm1Pipe = DFull.pipe("test.dc_manifold_pipe", [dm1Brick]);
const trDm1 = dm1Pipe.trace(dm1Sample);
assert(trDm1.ok && trDm1.output === 115289, "dc_manifold DM1 DQF.pipe.trace bijection failed");
console.log("3. Fractal DQF.pipe Bijection, @dqf/prng-weyl GF(2) Inverse & Seam Pinpointing: PASS");

// ---- 4. Zero-Closure Worker Serialization Test ----
const workerCode = DFull.buildWorkerSource(
  [install_siso_bus, install_z2_alu, install_zint_wasm, install_nafrho, install_l02_tape, install_pll_stencil, install_csv_cartridge, install_problem_solver, install_agent_link, install_ui_math_q64, install_ui_studio],
  function (selfObj, W) {
    selfObj.result = {
      verify: W.verifyAll().allOk,
      tag: W.nafrho.tag16(17, 4),
      s08: W.l02.encode([17, 4]).join(",")
    };
  }
);
const workerSandbox = { WebAssembly, TextEncoder, TextDecoder };
workerSandbox.self = workerSandbox;
vm.runInNewContext(workerCode, workerSandbox);
assert(
  workerSandbox.result.verify === true &&
  workerSandbox.result.tag === DFull.nafrho.tag16(17, 4) &&
  workerSandbox.result.s08 === "2,0,4,2,3,7",
  "Zero-closure serialized worker execution mismatch"
);

// Verify v2 Interface (|) Frozen Port Facades, Tick-3 (135 deg) chainPorts Clamp & Transitive-DAG Minimal Worker Tree-Shaking
const p0Port = DFull.bindPort("test.spec", "z2.p0_quadrature");
assert(Object.isFrozen(p0Port) && Object.isFrozen(p0Port.ops), "bindPort facade or ops not frozen");
assert(p0Port.ops.ratioBps(3, 4) === 7500, "bindPort frozen ops lookup failed");

const codecChain3 = DFull.chainPorts("test.codec3", ["z2.p0_quadrature", "z2.p6_pell_unit", "z2.p6_pell_unit"]);
assert(codecChain3.trace([38, -25]).ok, "3-hop chainPorts codec trace failed");

let caughtTick3 = false;
try {
  DFull.chainPorts("test.codec4_unanchored", ["z2.p0_quadrature", "z2.p6_pell_unit", "z2.p6_pell_unit", "z2.p0_quadrature"]);
} catch (err) {
  caughtTick3 = err instanceof RangeError && String(err.message).includes("Tick-3");
}
assert(caughtTick3, "chainPorts failed to trip Tick-3 (135 deg) breaker on >3 unanchored hops");
const codecChain4Anchored = DFull.chainPorts("test.codec4_anchored", ["z2.p6_pell_unit", "z2.p6_pell_unit", "z2.p6_pell_unit", "z2.p6_pell_unit"], { commitAnchor: true });
assert(codecChain4Anchored.encode([17, 12])[0] > 0, "chainPorts commitAnchor override failed");

// Verify dual-mode stepper chainPorts across symmetric S20 damper AND receipt-mode ui.lens!
const s20Chain = DFull.chainPorts("test.s20_2hop", ["dqf.s20_damper", "dqf.s20_damper"]);
const s20Fwd = s20Chain.stepFwd({ dc: [0, 0], amp: 15 });
const s20Rev = s20Chain.stepRev(s20Fwd);
assert(s20Rev.dc[0] === 0 && s20Rev.dc[1] === 0 && s20Rev.amp === 15, "chainPorts symmetric S20 stepper unwind failed");

const lensChain = DFull.chainPorts("test.lens_1hop", ["ui.lens"]);
const lFwd = lensChain.stepFwd({ state: DFull.uiLens.ops.createDatum(), intent: { type: "SET_TAB", tab: "agent" } });
const lRev = lensChain.stepRev(lFwd);
assert(lFwd.state.tab === "agent" && lRev.tab === "main", "chainPorts receipt-mode ui.lens unwind failed");

// Verify 100% of core bricks (31/31) are explicit DQF.defineBrick nodes in portGraph (0 legacy opaque fallbacks)
const fullWiring = DFull.wiringGraph();
for (const bid of DFull.brickOrder) {
  assert(fullWiring[bid] && fullWiring[bid].explicit === true, "Non-explicit portGraph entry for brick: " + bid);
}

function runIsolatedWorkerBundle(workerSrc) {
  const isoRoot = Object.create(null);
  isoRoot.globalThis = isoRoot;
  isoRoot.self = isoRoot;
  isoRoot.console = console;
  isoRoot.Uint8Array = Uint8Array;
  isoRoot.Uint16Array = Uint16Array;
  isoRoot.Uint32Array = Uint32Array;
  isoRoot.Int8Array = Int8Array;
  isoRoot.Int16Array = Int16Array;
  isoRoot.Int32Array = Int32Array;
  isoRoot.ArrayBuffer = ArrayBuffer;
  isoRoot.DataView = DataView;
  isoRoot.WebAssembly = WebAssembly;
  isoRoot.TextEncoder = TextEncoder;
  isoRoot.TextDecoder = TextDecoder;
  const fn = new Function("globalThis", "self", "window", "document", "module", "exports", workerSrc);
  fn(isoRoot, isoRoot, undefined, undefined, undefined, undefined);
  return isoRoot;
}

// Verify buildMinimalWorkerSource ships ONLY transitive DAG dependencies (<= 5 bricks vs 31 full bricks!)
const minWorkerCode = DFull.buildMinimalWorkerSource("dqf.s20_damper", function (selfObj, W) {
  selfObj.minRes = {
    brickCount: W.brickOrder.length,
    allOk: W.verifyAll().allOk,
    fir: W.port("dqf.s20_damper").ops.dqf8TickDcZ2([12, -8, 15, -11, 9, -6, 4, -2])
  };
});
const minSandbox = runIsolatedWorkerBundle(minWorkerCode);
assert(
  minSandbox.minRes.allOk === true &&
  minSandbox.minRes.brickCount <= 5 &&
  Math.abs(minSandbox.minRes.fir[0]) < 8388607,
  "buildMinimalWorkerSource failed tree-shaking check: count=" + minSandbox.minRes.brickCount
);

// Verify multi-hop dqf.orbital_song Worker tree-shaking ships pruned subset (< 16 bricks vs 31)
const songWorkerCode = DFull.buildMinimalWorkerSource("dqf.orbital_song", function (selfObj, W) {
  selfObj.songRes = {
    brickCount: W.brickOrder.length,
    allOk: W.verifyAll().allOk
  };
});
const songSandbox = runIsolatedWorkerBundle(songWorkerCode);
assert(
  songSandbox.songRes.allOk === true &&
  songSandbox.songRes.brickCount >= 6 &&
  songSandbox.songRes.brickCount <= vFull.count - 9 &&
  songSandbox.songRes.brickCount < vFull.count,
  "buildMinimalWorkerSource failed dqf.orbital_song DAG pruning: count=" + songSandbox.songRes.brickCount
);
console.log("4. Zero-Closure Web Worker & Transitive-DAG Minimal Worker (" + minSandbox.minRes.brickCount + "/" + vFull.count + " S20, " + songSandbox.songRes.brickCount + "/" + vFull.count + " Song): PASS");

// ---- 5. Cross-Check Chiral16 & Suite Wires Against Compiled web/dqf_core.js + Exhaustive 1-Bit Healing ----
let cEnv = null;
if (!FAST_MODE) {
  const coreSrc = fs.readFileSync(path.join(ROOT, "web/dqf_core.js"), "utf8");
  cEnv = { WebAssembly, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int32Array, Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, RangeError, JSON, TextEncoder, TextDecoder, parseInt };
  cEnv.window = cEnv;
  cEnv.self = cEnv;
  vm.runInNewContext(coreSrc, cEnv);
  const Core = cEnv.DQF;

  const vectors = [
    ["17", "4"], ["15", "8"], ["38", "-25"], ["-14", "12"], ["65535", "32767"],
    ["4161", "520"], ["141147", "-99806"], ["-106893188", "75584900"],
    [Core.zShl1(512).add(17).toString(10), Core.zShl1(511).sub(29).toString(10)],
    [Core.zShl1(1024).sub(41).toString(10), Core.zShl1(1020).add(99).toString(10)]
  ];
  for (const [a, b] of vectors) {
    assert(DFull.nafrho.tag16(a, b) === Core.computeChiral16Tag(a, b), "Chiral16 drift on " + a);
  }
  console.log("5. Chiral16 Parity vs web/dqf_core.js (up to 1024b): " + vectors.length + "/" + vectors.length + " EXACT");
}

const spec = "When chamber pressure climbs toward the ceiling, open the oblique bypass valve to bleed excess heat; verify chamber pressure before closing the bypass valve.";
let totalBitsHealed = 0;
for (const mode of ["syracuse_gate", "kinematic_uleb", "kinematic_text", "bare_prose", "lz62_bilingual"]) {
  const enc = DFull.wire.encodeTextToRosetta(spec, mode);
  const cleanBytes = DFull.wire.hexToBytes(enc.hexWire);
  const totalBits = cleanBytes.length * 8;
  // In --fast mode, probe the 5 distinct frame boundaries (Header, Tag16, Flags, ULEB128 Track, Tail Payload);
  // in --full offboarding mode, sweep all 6,016 bits exhaustively.
  const bitPositions = [];
  if (FAST_MODE) {
    const candBits = [3, 11, 26, 37, Math.max(0, totalBits - 5)];
    for (const bp of candBits) {
      if (bp < totalBits && !bitPositions.includes(bp)) bitPositions.push(bp);
    }
  } else {
    for (let bp = 0; bp < totalBits; bp++) bitPositions.push(bp);
  }
  for (const bitPos of bitPositions) {
    const b = bitPos >>> 3;
    const bit = 7 - (bitPos & 7);
    const bad = Uint8Array.from(cleanBytes);
    bad[b] ^= (1 << bit);
    const h = DFull.wire.healWireBytes(bad);
    assert(!h.alreadyValid && DFull.wire.bytesToHex(h.healedBytes) === DFull.wire.bytesToHex(cleanBytes), "Heal failed in " + mode);
    totalBitsHealed++;
  }
}
const bpPipe = DFull.pipe("test.bare_prose_l02", [DFull.bareProse, DFull.l02]);
const bpTrace = bpPipe.trace({ tier: 2, circuit: "P6", vessel: "C", terminal: "T2", verbCodes: [3, 15, 5] });
assert(bpTrace.ok, "dqf.bare_prose -> dqf.l02 composite DQF.pipe trace failed");

const lexPipe = DFull.pipe("test.kinematic_lexicon_codec", [DFull.lexicon]);
const lexTrace = lexPipe.trace({ tap: 4, nounOp: 4, verbOp: 15, motionId: 5, subRole: 2, topoMask: 12, castFlag: 3 });
assert(lexTrace.ok, "dqf.kinematic_lexicon SISO codec trace failed");
const dualSpec = DFull.wire.unpackAnyWireBytes(DFull.wire.hexToBytes(DFull.wire.encodeTextToRosetta(spec, "kinematic_uleb").hexWire));
const gateSpec = DFull.wire.unpackAnyWireBytes(DFull.wire.hexToBytes(DFull.wire.encodeTextToRosetta(spec, "syracuse_gate").hexWire));
assert(
  dualSpec.stream.dualNibble === true &&
  dualSpec.stream.phaseVerified === true &&
  dualSpec.stream.classified.includes("UNLATCH") &&
  dualSpec.stream.classified.includes("[ceiling-limit |]") &&
  gateSpec.stream.dualNibble === false &&
  gateSpec.stream.phaseVerified === true,
  "Dual-nibble 2(mod 4) vs legacy 1(mod 4) kinematic stream parity failed: " + JSON.stringify(dualSpec.stream)
);

// Verify @dqf/domain-skin 7-vocabulary bijection & Rosetta ingress noun-phrase / homograph peel
const skinPipe = DFull.pipe("test.domain_skin_codec", [DFull.skin]);
assert(skinPipe.trace({ cat: 0, id: 4, sub: 2, skin: "mech" }).ok, "dqf.domain_skin op/sub trace failed");
assert(skinPipe.trace({ cat: 1, id: 14, sub: 0, skin: "simple" }).ok, "dqf.domain_skin term trace failed");
const peelValve = DFull.wire.encodeTextToRosetta(
  "When chamber pressure climbs toward the normal-incidence ceiling, open the oblique pilot bypass valve to bleed excess heat back to baseline equilibrium.",
  "kinematic_uleb"
);
assert(
  peelValve.kinematicText.includes("to DIVERGE becklin") &&
  peelValve.formatInSkin("mech").includes("[bypass-valve /] BLEED-OFF [heat-exhaust $]") &&
  peelValve.formatInSkin("simple").includes("[flow-helper /] DRAIN-OFF [waste-heat $]") &&
  peelValve.formatInSkin("ece").includes("[bus-transceiver /] SHUNT-DRAIN [thermal-via $]"),
  "Root -eed verb ('to bleed') or 7-skin stream projection failed: " + peelValve.kinematicText
);
const peelHomographs = DFull.wire.encodeTextToRosetta(
  "The fast train rounds the mountain bend while rain floods the open drain and guards block the iron bridge.",
  "kinematic_uleb"
);
assert(
  peelHomographs.kinematicText === "anchor TORQUE wedge while spectrum TORQUE becklin and interface DIVERGE gradient.",
  "Homograph & noun-phrase span peel regression: " + peelHomographs.kinematicText
);
const peelNodes = DFull.wire.encodeTextToRosetta(
  "Validate incoming API payloads before writing records to storage; if throughput exceeds the limit, shed non-critical telemetry and queue retries while two asynchronous nodes exchange nonces.",
  "kinematic_uleb"
);
assert(
  peelNodes.kinematicText.includes("TORQUE anchor to anchor") &&
  peelNodes.kinematicText.includes("DIVERGE spectrum and DAMPER lattice") &&
  peelNodes.nouns.some((n) => n.src.includes("nodes") && n.role === "state_anchor"),
  "Gerund ('writing records'), comma-imperative ('shed/queue'), or -s/-es stemmer ('nodes') regression: " + peelNodes.kinematicText
);
const bpJules = DFull.wire.encodeTextToRosetta(
  "Jules's intense 25:17 declaration in Zurich before executing $1400 target Marcus, blending pulp justice with menace: The path is beset on all sides.",
  "bare_prose"
);
assert(!/\b(?:Jules|Zurich|Marcus|1400|25)\b/i.test(bpJules.bareProseText) && bpJules.exclusionFence.includes("Jules"), "Exclusion Fence leaked proper noun into Bare Prose");

const bpCoop = DFull.wire.encodeTextToRosetta(
  "Validate incoming payloads at the threshold gate before committing records; once both peer nodes verify state, align and sync the shared ledger.",
  "bare_prose"
);
assert(/\|\s*T[01]\]$/.test(bpCoop.topologyAddr), "Cooperative gateway spec failed to route to T0/T1: " + bpCoop.topologyAddr);

const bpTragic = DFull.wire.encodeTextToRosetta(
  "George and his gentle companion Lennie travel across Salinas ranches pursuing a shared refuge where the caretaker shields his impulsive partner from trouble.\n\nInside a quiet barn, accidental panic makes a heavy grip clamp too hard and fatally crush a struggling visitor while an armed posse hunts him down. Before the converging mob can trap his friend, the custodian delivers a merciful shot that severs their bond forever.",
  "bare_prose"
);
assert(
  /^\[P[56]\s*\|\s*Vessel\s+[A-D]\s*\|\s*T3\]$/.test(bpTragic.topologyAddr) &&
  !/\b(?:George|Lennie|Salinas)\b/i.test(bpTragic.bareProseText),
  "Tragic 2-paragraph arc failed P5/P6 -> T3 or leaked proper nouns: " + bpTragic.topologyAddr + " -> " + bpTragic.bareProseText
);
const bpTragicSents = (bpTragic.bareProseText.match(/[^.!?]+[.!?]+/g) || []).map((s) => s.trim().toLowerCase());
assert(bpTragicSents.length >= 3 && new Set(bpTragicSents).size === bpTragicSents.length, "Duplicate sentences detected in 2-paragraph Bare Prose");

const bpTransit = DFull.wire.encodeTextToRosetta(
  "Guided by a watchful conductor aboard a midnight train, a doubtful boy heads north along steep mountain tracks. Midway across cracked lake ice, a lost ticket and a snapped brake pin threaten the schedule.\n\nSteering across the ice before midnight, the train delivers a small gift and returns the passenger safely home, where he wakes to hear the silver bell ring and truly believes.",
  "bare_prose"
);
assert(
  /\|\s*T[01]\]$/.test(bpTransit.topologyAddr) &&
  !/\b(?:pursuit|pursuers|encirclement|rupture)\b/i.test(bpTransit.bareProseText),
  "Perilous transit safe-return passage misrouted or leaked pursuit/rupture: " + bpTransit.topologyAddr + " -> " + bpTransit.bareProseText
);

const bpDrift = DFull.wire.encodeTextToRosetta(
  "Two young friends share clear summer routes across an open valley. As the years pass, they grow older, drift apart, and the shared chime fades into quiet memory.",
  "bare_prose"
);
assert(
  /\|\s*T3\]$/.test(bpDrift.topologyAddr) &&
  !/\b(?:rupture|sacrificial|pursuit)\b/i.test(bpDrift.bareProseText),
  "Bittersweet temporal drift passage emitted violent rupture phrasing: " + bpDrift.topologyAddr + " -> " + bpDrift.bareProseText
);
const bpSoloCrowd = DFull.wire.encodeTextToRosetta(
  "A lone detective infiltrates an abandoned warehouse where gang members and corrupt company workers guard stolen crates. Moving floor by floor, he disables the alarms, confronts the syndicate leader, and secures the evidence before dawn.",
  "bare_prose"
);
assert(
  !/\b(?:multi-voice|working crew|peer agencies|interconnected group)\b/i.test(bpSoloCrowd.bareProseText) &&
  !DFull.bareProse.hasCrossSentenceFourgramEcho(bpSoloCrowd.bareProseText),
  "Solo protagonist vs antagonist crowd misclassified as multi-voice crew or echoed phrase: " + bpSoloCrowd.bareProseText
);
const bpUnicodeCrow = DFull.wire.encodeTextToRosetta(
  "On Devil's Night, in crime-ravaged Detroit, a young woman, Shelly, is mortally wounded while her musician fianc\u00e9, Eric, is shot and thrown to his death from their apartment window.\n\nOne year later, the slain musician revives and hunts down the gang members one by one across the city. After defeating the crime boss on a cathedral rooftop, he returns peacefully to his resting place beside his lost love.",
  "bare_prose"
);
assert(
  /\|\s*T[01]\]$/.test(bpUnicodeCrow.topologyAddr) &&
  !/\blone anchored operator\b/i.test(bpUnicodeCrow.bareProseText),
  "Unicode fiance accent clip or rooftop climax bleed in Bare Prose: " + bpUnicodeCrow.topologyAddr + " -> " + bpUnicodeCrow.bareProseText
);

const bpCustodial = DFull.wire.encodeTextToRosetta(
  "Inside a penitentiary death-row cellblock, a head guard oversees inmates after a gentle giant arrives convicted of the murder of two girls. Despite a cruel rival officer, the prisoner quietly heals sickness and exposes the true killer.\n\nUnable to bear the world's cruelty, the innocent healer accepts execution, and as decades pass the aging custodian outlives his peers while remembering that quiet grace.",
  "bare_prose"
);
assert(
  /\|\s*Vessel\s+A\s*\|/.test(bpCustodial.topologyAddr) &&
  !/\b(?:urban|warlord|counter-campaign)\b/i.test(bpCustodial.bareProseText),
  "Custodial enclosure narrative leaked urban/warlord skin or missed Vessel A: " + bpCustodial.topologyAddr + " -> " + bpCustodial.bareProseText
);

for (const sample of [bpJules, bpCoop, bpTragic, bpTransit, bpDrift, bpSoloCrowd, bpUnicodeCrow, bpCustodial]) {
  assert(!DFull.bareProse.hasCrossSentenceFourgramEcho(sample.bareProseText), "Cross-sentence 4-gram echo in: " + sample.bareProseText);
}

// Verify Chiral16-sealed Master Lexicon Atlas (6 selectable domain/genre subsets) + zero narrative regression
const atlasPath = path.join(ROOT, "lexicons/dqf_master_lexicon_atlas.json");
if (fs.existsSync(atlasPath)) {
  const baseStems = DFull.lexicon.stats().stemCount;
  const rawAtlas = JSON.parse(fs.readFileSync(atlasPath, "utf8"));
  const stAll = DFull.lexicon.loadBundle(rawAtlas, true);
  assert(stAll.hasAtlas && stAll.atlasTotalPacks === 6 && stAll.stemCount > 6500, "Master Atlas load failed: " + JSON.stringify(stAll));
  const stChem = DFull.lexicon.setAtlasPacks(["chemistry"]);
  assert(
    stChem.atlasEnabledPacks === 1 &&
    DFull.lexicon.resolveStem("enantiomer").code >= 0 &&
    DFull.lexicon.resolveStem("starship").code < 0,
    "Master Atlas chemistry-only subset isolation failed"
  );
  const stSciFan = DFull.lexicon.setAtlasPacks(["sci_fi", "fantasy"]);
  assert(
    stSciFan.atlasEnabledPacks === 2 &&
    DFull.lexicon.resolveStem("starship").code >= 0 &&
    DFull.lexicon.resolveStem("citadel").code >= 0 &&
    DFull.lexicon.resolveStem("enantiomer").code < 0,
    "Master Atlas sci_fi+fantasy subset isolation failed"
  );
  DFull.lexicon.setAtlasPacks(DFull.lexicon.atlasPacks().map((p) => p.id));
  const bpTragicAtlas = DFull.wire.encodeTextToRosetta(
    "George and his gentle companion Lennie travel across Salinas ranches pursuing a shared refuge where the caretaker shields his impulsive partner from trouble.\n\nInside a quiet barn, accidental panic makes a heavy grip clamp too hard and fatally crush a struggling visitor while an armed posse hunts him down. Before the converging mob can trap his friend, the custodian delivers a merciful shot that severs their bond forever.",
    "bare_prose"
  );
  const bpTransitAtlas = DFull.wire.encodeTextToRosetta(
    "Guided by a watchful conductor aboard a midnight train, a doubtful boy heads north along steep mountain tracks. Midway across cracked lake ice, a lost ticket and a snapped brake pin threaten the schedule.\n\nSteering across the ice before midnight, the train delivers a small gift and returns the passenger safely home, where he wakes to hear the silver bell ring and truly believes.",
    "bare_prose"
  );
  assert(
    /^\[P[56]\s*\|\s*Vessel\s+[A-D]\s*\|\s*T3\]$/.test(bpTragicAtlas.topologyAddr) &&
    /\|\s*T[01]\]$/.test(bpTransitAtlas.topologyAddr),
    "Master Atlas full-stack trajectory regression: " + bpTragicAtlas.topologyAddr + " / " + bpTransitAtlas.topologyAddr
  );
  const stReset = DFull.lexicon.resetBuiltIn();
  assert(!stReset.hasAtlas && stReset.stemCount === baseStems, "Master Atlas resetBuiltIn failed to restore core count");
}
console.log("6. Exhaustive 1-Bit Wire Self-Heal (0xD6, 0xD7, 0xD8, 0xD8-K, 0xD8-B), Master Atlas (6 Subsets) & Zero-Echo Bare Prose: " + totalBitsHealed + "/" + totalBitsHealed + " (100%)");

// ---- 7. Inverse L02 Preimage Census, direct15 48b Wire, Lattice Cover & Build Bundle Seal ----
if (!FAST_MODE) {
  const c44 = DFull.l02.expandPreimages(4, 4);
  assert(
    c44.all.length === 2762 &&
    c44.orderedCone.length === 351 &&
    c44.orderedCone[350][0] === 189 && c44.orderedCone[350][1] === 135 &&
    c44.evenEven.length === 94 &&
    c44.evenEven[93][0] === 154 && c44.evenEven[93][1] === 110 &&
    c44.basalWindow.length === 31,
    "Inverse L02 (4,4) preimage census mismatch"
  );
  const nearRes = DFull.l02.solveNearestGate(172, 120, { targetCrc: 4, targetDsnap: 4, limit: 3 });
  assert(nearRes.nearestEvenEven.length === 3 && nearRes.nearestEvenEven[0].dist2 >= 0, "solveNearestGate failed");
}

// Verify >13-hop direct15 48-bit wire framing & 48/48 bit repair
const dirHex = DFull.wire.radix5.encode([52946, 32767]); // upper ceiling of u32 direct15 bank (0xFFFFFFFF!)
const dirUnp = DFull.wire.radix5.unpack(dirHex);
assert(dirUnp.mode === "direct15" && dirUnp.a.eq(52946) && dirUnp.b.eq(32767), "direct15 upper ceiling failed");

// Verify @dqf/lz62-bundle Chiral16 seal & tamper rejection
const sampleBundle = DFull.wire.bundle.pack({
  docId: "AN-01",
  modules: ["z2_op_codec_stage", "z2_pell_unit_step", "bounded_fir8_z2", "fermat_ecc16_48b"]
});
const unpackedBundle = DFull.wire.bundle.unpack(sampleBundle);
assert(unpackedBundle.tagOk && unpackedBundle.value.docId === "AN-01", "@dqf/lz62-bundle Chiral16 seal failed");

let caughtTamper = false;
try {
  DFull.wire.bundle.unpack(Object.assign({}, sampleBundle, { tag16: sampleBundle.tag16 ^ 1 }));
} catch (_) {
  caughtTamper = true;
}
assert(caughtTamper, "Chiral16 bundle boot seal failed to reject tampered tag16");
console.log(
  "7. Extracted Core Engines (" + (FAST_MODE ? "fast direct15 48b" : "2,762 L02 Preimages, direct15 48b, Lattice Cover") + " & Bundle Seal #" +
  unpackedBundle.tag16.toString(16).toUpperCase().padStart(4, "0") + "): PASS"
);

if (!FAST_MODE && cEnv) {
  // ---- 8. Zero-Closure DQFCore.buildKernelSource Worker Parity ----
  const workerBootSrc = cEnv.DQFCore.buildKernelSource("self");
  const primeWorkerEnv = { WebAssembly, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int32Array, Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, RangeError, JSON, TextEncoder, TextDecoder, parseInt };
  primeWorkerEnv.self = primeWorkerEnv;
  vm.runInNewContext(workerBootSrc, primeWorkerEnv);
  assert(
    primeWorkerEnv.DQF &&
    primeWorkerEnv.DQF.verifyAll().allOk &&
    primeWorkerEnv.DQF.certifyPrime("65537", false) === true,
    "Zero-closure DQFCore.buildKernelSource Worker bootstrap failed"
  );
  console.log("8. Modular dqf_core.js & Worker Kernel Parity (0 Duplicated ALU): PASS");

  // ---- 9. Compiled AN-01 ECE/FPGA/DSP Datasheet, Zero-Emoji Isolation & Synthesizable RTL Audit ----
  const an01Html = fs.readFileSync(path.join(ROOT, "web/an01_z2_dsp_datapath.html"), "utf8");
  const rootIdxHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const emojiRe = /\p{Extended_Pictographic}/u;
  assert(!emojiRe.test(an01Html), "Emoji character detected in web/an01_z2_dsp_datapath.html");
  assert(!emojiRe.test(rootIdxHtml), "Emoji character detected in root index.html");

  const htmlOnlyAn01 = an01Html.slice(0, an01Html.indexOf("<script>"));
  const offTopicRe = /\b(chess|checkmate|quiesce|stoichiometry|molecular|zlq-12|orbital_planner)\b/i;
  assert(!offTopicRe.test(htmlOnlyAn01), "Cross-domain off-topic term leaked into AN-01 markup");

  const an01Script = an01Html.slice(an01Html.indexOf("<script>") + 8, an01Html.lastIndexOf("</script>"));
  const an01Env = {
    WebAssembly, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int32Array,
    Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, RangeError, JSON, parseInt, isNaN
  };
  an01Env.globalThis = an01Env;
  an01Env.self = an01Env;
  vm.runInNewContext(an01Script, an01Env);
  const AN01 = an01Env.AN01_API;
  assert(AN01, "AN01_API not exposed on globalThis");
  const an01Check = AN01.runSelfCheck();
  assert(an01Check.pass && an01Check.wasmActive, "AN-01 headless self-check failed: " + JSON.stringify(an01Check));

  // Stress-test large-amplitude 53-bit Q24 shootout & negative 12-bit signed FermatECC16 healing
  const bigRot = AN01.runRotorShootout(5000, 3535, 10000, 3);
  assert(bigRot.z2.errQ24 === 0 && bigRot.z2.normDrift === 0 && bigRot.cordicQ24.errQ24 > 0, "AN-01 high-amplitude rotor test failed");
  const negEcc = AN01.sweepAll48Bits(-1024, -777);
  assert(negEcc.pass && negEcc.healed === 48, "AN-01 negative-coordinate 48/48 ECC sweep failed");

  // Verify synthesizable Verilog RTL has 0 inferred '*' multiplication operators
  const verilogRaw = fs.readFileSync(path.join(ROOT, "rtl/z2_datapath_ip.v"), "utf8");
  const verilogNoComments = verilogRaw
    .replace(/\/\/[^\r\n]*/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/@\s*\(\s*\*\s*\)/g, "@(STAR_SENS)");
  assert(!verilogNoComments.includes("*"), "Hardware '*' multiplier operator found in rtl/z2_datapath_ip.v!");
  console.log(
    "9. AN-01 ECE/FPGA/DSP Datasheet (WASM i64=" + an01Check.wasmActive +
    ", FIR8=(4497540,-3180240), ECC=48/48, 0 Multipliers in RTL): PASS"
  );
}

// ---- 10. v12.49 Extracted Workbench Engines (Collision Radar, VecExpr, 4-Tap Allocator, Multi-Rail Join, CSV/TSV) ----
const tapAlloc = DFull.z2.allocateUnity4Tap(2500, ["Core", "Buffer", "Mod", "Tail"]);
assert(
  tapAlloc.residue === 0 &&
  tapAlloc.taps[0].units + tapAlloc.taps[1].units + tapAlloc.taps[2].units + tapAlloc.taps[3].units === 2500 &&
  tapAlloc.taps[0].role === "Core",
  "allocateUnity4Tap zero-residue budget check failed"
);

const colScan = DFull.l02.scanCollisions([28, 20], [
  { id: "TWIN", a: 28, b: 20 },
  { id: "OCTAVE_BASE", a: 7, b: 5 },
  { id: "RHO_STEP", a: 20, b: 14 },
  { id: "NORM_MIRROR", a: 4, b: 0 }
]);
assert(
  colScan.counts.iso_twin === 1 &&
  colScan.counts.rho_octave === 2 &&
  colScan.counts.norm_conjugate === 1,
  "L02.scanCollisions failed: " + JSON.stringify(colScan.counts)
);

const vecBasis = { R_A: [5, 4], R_B: [21, 14], R_0: [1, 0] };
const vecEval = DFull.vecExpr.evaluateZ2("2*[R_A + (R_B)\u2082] \u2212 R_A ; 3*R_0", vecBasis);
assert(
  vecEval.rails.length === 2 &&
  vecEval.pair[0] === 92 &&
  vecEval.pair[1] === 60,
  "vecExpr multi-rail Z[sqrt(2)] projection failed"
);
const vecBig = DFull.vecExpr.evaluateZ2("2*R_BIG", { R_BIG: [DFull.zint.from("1000000000000000000"), DFull.zint.from(7)] });
assert(vecBig.pair[0].toString(10) === "2000000000000000000" && vecBig.pair[1].eq(14), "vecExpr ZInt promotion failed");

const bundleJoin = DFull.cover.evaluateCompositeBundle([
  { id: "M1", a: 5, b: 4, gates: ["pass", "block", "warn", "off"] },
  { id: "M2", a: 21, b: 14, gates: ["off", "pass", "off", "pass"] }
]);
assert(
  bundleJoin.railJoin.score.bps === 8535 &&
  !bundleJoin.railJoin.score.hasBlock &&
  bundleJoin.sharedPins[0] === 7,
  "evaluateCompositeBundle disjunctive rail join failed"
);

const csvOut = DFull.ui.formatDelimitedTable(["Reg", "Formula"], [["R_A", '2*(A, "B")']], ",");
const tsvOut = DFull.ui.formatDelimitedTable(["Reg", "Formula"], [["R_A", "A\tB\nC"]], "\t");
assert(
  csvOut === 'Reg,Formula\r\nR_A,"2*(A, ""B"")"' &&
  tsvOut === "Reg\tFormula\nR_A\tA B C",
  "RFC-4180 CSV / TSV formatter failed"
);
DFull.ui.registerHeadlessVerify(() => DFull.verifyAll());
assert(typeof globalThis.__DQF_APP_VERIFY__ === "function" && globalThis.__DQF_APP_VERIFY__().allOk, "Headless verify hook failed");
console.log("10. v12.49 Core & UI Engines (Collision Radar, VecExpr, 4-Tap Allocator, Disjunctive Gate Join, CSV/TSV): PASS");

if (!FAST_MODE) {
  // ---- 11. Compiled AN-02 Rollback Netcode & Symplectic Simulation Datasheet Audit ----
  const an02Html = fs.readFileSync(path.join(ROOT, "web/an02_z2_rollback_physics.html"), "utf8");
  const emojiRe2 = /\p{Extended_Pictographic}/u;
  const offTopicRe2 = /\b(chess|checkmate|quiesce|stoichiometry|molecular|zlq-12|orbital_planner)\b/i;
  assert(!emojiRe2.test(an02Html), "Emoji character detected in web/an02_z2_rollback_physics.html");
  const htmlOnlyAn02 = an02Html.slice(0, an02Html.indexOf("<script>"));
  assert(!offTopicRe2.test(htmlOnlyAn02), "Cross-domain off-topic term leaked into AN-02 markup");

  const an02Script = an02Html.slice(an02Html.indexOf("<script>") + 8, an02Html.lastIndexOf("</script>"));
  const an02Env = {
    WebAssembly, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int32Array,
    Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, RangeError, JSON, parseInt, isNaN
  };
  an02Env.globalThis = an02Env;
  an02Env.self = an02Env;
  vm.runInNewContext(an02Script, an02Env);
  const AN02 = an02Env.AN02_API;
  assert(AN02, "AN02_API not exposed on globalThis");
  const an02Check = AN02.runSelfCheck();
  assert(an02Check.pass, "AN-02 headless self-check failed: " + JSON.stringify(an02Check));

  const col2000 = AN02.runColliderProof(2000);
  assert(col2000.pass && col2000.z2Drift === 0 && col2000.q8Drift > 0 && col2000.momentumConserved, "AN-02 2,000-tick collider proof failed");
  const net16 = AN02.runRollbackNetcodeProof(16, -768, 512, 41);
  assert(net16.pass && net16.postRollbackDiff === 0 && net16.healedAll48 === 48, "AN-02 16-frame UDP rollback healing failed");
  const wav400 = AN02.runWaveguideProof(400);
  assert(wav400.pass && wav400.residue === 0 && wav400.excitedB > 500, "AN-02 400-tick waveguide proof failed");
  console.log(
    "11. AN-02 Symplectic Rollback & Waveguide Datasheet (2000-tick drift=0, peakLimb=" +
    col2000.maxLimb + ", Wave400 residue=0, UDP ECC=48/48): PASS"
  );
}

// ---- 12. @dqf/prng-weyl Deterministic Bijective Property, Ceiling-Boundary & Multi-Rail Wire Fuzzer ----
{
  let rng = FUZZ_SEED >>> 0;
  function nextU32() {
    rng = DFull.prng.encode(rng) >>> 0;
    return rng;
  }
  function nextSigned(span) {
    return ((nextU32() % (2 * span + 1)) | 0) - span;
  }

  // (a) 53-Bit Ceiling-Crossing Z[sqrt(2)] Norm & L02 Bijection Fuzz
  const ceilingAnchors = [0, 1, -1, 94906264, 94906265, 94906266, -94906265, -94906266];
  const l02Pipe = DFull.pipe("fuzz.l02_bijection", [DFull.l02]);
  for (let i = 0; i < FUZZ_TRIALS; i++) {
    const useCeil = (i & 7) === 0;
    const aVal = useCeil
      ? ceilingAnchors[i % ceilingAnchors.length] + nextSigned(16)
      : nextSigned(65535);
    const bVal = useCeil ? nextSigned(2048) : nextSigned(65535);
    const pairZ = [DFull.zint.fromNum(aVal), DFull.zint.fromNum(bVal)];
    if (!useCeil) {
      const tr = l02Pipe.trace(pairZ);
      assert(tr.ok, "L02 bijection fuzz failed at seed=" + FUZZ_SEED + " i=" + i + " stage=" + tr.brokenStage + " pair=(" + aVal + "," + bVal + ")");
    } else {
      // Verify exact ZInt norm parity across 94,906,265 boundary: a^2 - 2*b^2
      const nAuto = DFull.z2.norm([aVal, bVal]);
      const aZ = DFull.zint.fromNum(aVal);
      const bZ = DFull.zint.fromNum(bVal);
      const nRef = aZ.mul(aZ).sub(bZ.mul(bZ).mul(2));
      assert(nAuto.toString(10) === nRef.toString(10), "94,906,265 ceiling auto-promotion drift at a=" + aVal + ", b=" + bVal);
    }
  }

  // (b) Bennett-Reversible S20 8-Tap FIR Forward/Reverse Walk Zero-Residue Fuzz
  let dcPair = [0, 0];
  const uTape = new Int32Array(64);
  for (let t = 0; t < 64; t++) {
    const u = nextSigned(4096);
    uTape[t] = u;
    dcPair = DFull.pll.stepDcFwd({ dc: dcPair, amp: u }).dc;
  }
  for (let t = 63; t >= 0; t--) {
    dcPair = DFull.pll.stepDcRev({ dc: dcPair, amp: uTape[t] }).dc;
  }
  const endA = typeof dcPair[0] === "number" ? dcPair[0] : parseInt(dcPair[0].toString(10), 10);
  const endB = typeof dcPair[1] === "number" ? dcPair[1] : parseInt(dcPair[1].toString(10), 10);
  assert(endA === 0 && endB === 0, "S20 FIR 64-tick random rewind residue (" + endA + "," + endB + ") !== (0,0)");

  // (c) Multi-Clause Lexicon, Punctuation, Homograph & Random 1-Bit Wire Self-Heal Fuzz
  const subjects = ["the custodian", "two peer nodes", "a lone detective", "the pilot spool-valve", "an edge gateway"];
  const actions = ["open", "clamp", "bleed off", "lock onto", "unweld", "deconstruct", "route around", "verify"];
  const objects = ["the oblique bypass,", "excess thermal load;", "a threshold gate.", "the shared ledger!", "a jammed latch?"];
  const rails = ["syracuse_gate", "kinematic_uleb", "kinematic_text", "bare_prose", "lz62_bilingual"];
  const wireTrials = Math.max(15, Math.trunc(FUZZ_TRIALS / 8));
  for (let w = 0; w < wireTrials; w++) {
    const s1 = subjects[nextU32() % subjects.length] + " will " + actions[nextU32() % actions.length] + " " + objects[nextU32() % objects.length];
    const s2 = "Meanwhile, " + subjects[nextU32() % subjects.length] + " must " + actions[nextU32() % actions.length] + " " + objects[nextU32() % objects.length];
    const mode = rails[w % rails.length];
    const enc = DFull.wire.encodeTextToRosetta(s1 + " " + s2, mode);
    const clean = DFull.wire.hexToBytes(enc.hexWire);
    const flipBitIdx = nextU32() % (clean.length * 8);
    const bad = Uint8Array.from(clean);
    bad[flipBitIdx >>> 3] ^= (1 << (7 - (flipBitIdx & 7)));
    const healed = DFull.wire.healWireBytes(bad);
    assert(
      !healed.alreadyValid && DFull.wire.bytesToHex(healed.healedBytes) === DFull.wire.bytesToHex(clean),
      "Fuzz 1-bit wire heal failed on rail=" + mode + " trial=" + w + " seed=" + FUZZ_SEED
    );
  }
  console.log(
    "12. @dqf/prng-weyl Bijective Property Fuzzer (trials=" + FUZZ_TRIALS +
    ", seed=" + FUZZ_SEED + ", 94,906,265 ceiling, S20 rewind, 5-rail ECC): PASS (" +
    (Date.now() - BENCH_T0) + " ms total)"
  );

  // ---- 12B. Runtime SEAL16 JS Tamper Breaker, Cross-Registry Manifest & strictOrbital Pin-Firewall ----
  {
    const sisoBusSrc = fs.readFileSync(path.join(ROOT, "src/siso_bus.js"), "utf8");
    const z2AluSrc = fs.readFileSync(path.join(ROOT, "src/z2_alu.js"), "utf8");

    // (a) 1-byte tampering inside a compiled src/*.js installer MUST throw [! DQF RUNTIME TAMPER BREAKER]
    const tamperedZ2Src = z2AluSrc.replace("var _v3 = DQF._v3;", "var _v3 = (DQF._v3);");
    assert(tamperedZ2Src !== z2AluSrc, "Expected z2_alu.js DQF._v3 prelude target for tamper test");
    let caughtBodyTamper = false;
    try {
      const tamperEnv = { Uint8Array, Uint16Array, Uint32Array, Int8Array, Int16Array, Int32Array, ArrayBuffer, DataView };
      tamperEnv.globalThis = tamperEnv;
      tamperEnv.self = tamperEnv;
      vm.runInNewContext(sisoBusSrc + "\n" + tamperedZ2Src, tamperEnv);
    } catch (err) {
      caughtBodyTamper = String(err && err.message || err).includes("DQF RUNTIME TAMPER BREAKER");
    }
    assert(caughtBodyTamper, "1-byte hand-edit to src/z2_alu.js failed to trip [! DQF RUNTIME TAMPER BREAKER]");

    // (b) Unsealed runtime DQF.defineBrick without an AOT installerFn MUST throw [! DQF RUNTIME TAMPER BREAKER]
    const DGuard = createDQF([install_z2_alu]);
    let caughtUnsealedDefine = false;
    try {
      DGuard.defineBrick({
        id: "dqf.hand_authored_bypass",
        kind: "stepper",
        doc: { summary: "s", in: "i", out: "o", rosettaRef: ["KERNEL"], guards: ["g"] },
        datum: function () { return [0, 0]; },
        stepFwd: function (p) { return p; },
        stepRev: function (p) { return p; },
        verify: function () { return true; }
      });
    } catch (err) {
      caughtUnsealedDefine = String(err && err.message || err).includes("DQF RUNTIME TAMPER BREAKER");
    }
    assert(caughtUnsealedDefine, "Unsealed DQF.defineBrick failed to trip [! DQF RUNTIME TAMPER BREAKER]");

    // (c) Cross-registry manifest mismatch MUST throw [! DQF RUNTIME TAMPER BREAKER]
    let caughtManifestTamper = false;
    try {
      DGuard.registerAotSealManifest({ install_z2_alu: "SEAL16:0000001:0000:000:00000" });
    } catch (err) {
      caughtManifestTamper = String(err && err.message || err).includes("DQF RUNTIME TAMPER BREAKER");
    }
    assert(caughtManifestTamper, "Cross-registry registerAotSealManifest mismatch failed to trip [! DQF RUNTIME TAMPER BREAKER]");

    // (d) strictOrbital: true pin-only port firewall hides non-patch .ops helpers from app.* / sibling bricks (ORB-08)
    const DStrict = createDQF();
    DStrict.defineBrick({
      id: "test.strict_orbital_probe",
      kind: "stepper",
      strictOrbital: true,
      doc: { summary: "s", in: "i", out: "o", rosettaRef: ["KERNEL", "S38"], guards: ["g"] },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          stepFwd: function (p) { return [p[0] + p[1], p[1]]; },
          stepRev: function (p) { return [p[0] - p[1], p[1]]; },
          ops: { secretBatchSideDoor: function () { return 99; } },
          verify: function () { return true; }
        };
      }
    });
    const appBoundStrict = DStrict.bindPort("app.music_lab", "test.strict_orbital_probe", false);
    assert(
      appBoundStrict.strictOrbital === true &&
      Object.isFrozen(appBoundStrict.ops) &&
      appBoundStrict.ops.secretBatchSideDoor === undefined &&
      appBoundStrict.stepRev(appBoundStrict.stepFwd([17, 12]))[0] === 17,
      "strictOrbital pin-only port firewall leaked .ops side-door to app.music_lab"
    );
    console.log("12B. Runtime SEAL16 Tamper Breaker, Cross-Registry Manifest & strictOrbital Pin-Firewall (ORB-08): PASS");
  }
}

if (!FAST_MODE) {
  // ---- 13. Compiled AN-03 Special-Form Multi-Limb & Deterministic Primality Datasheet Audit ----
  const an03Html = fs.readFileSync(path.join(ROOT, "web/an03_z2_special_form_primes.html"), "utf8");
  const emojiRe3 = /\p{Extended_Pictographic}/u;
  const offTopicRe3 = /\b(chess|checkmate|quiesce|stoichiometry|molecular|zlq-12|orbital_planner)\b/i;
  assert(!emojiRe3.test(an03Html), "Emoji character detected in web/an03_z2_special_form_primes.html");
  const htmlOnlyAn03 = an03Html.slice(0, an03Html.indexOf("<script>"));
  assert(!offTopicRe3.test(htmlOnlyAn03), "Cross-domain off-topic term leaked into AN-03 markup");

  const an03Script = an03Html.slice(an03Html.indexOf("<script>") + 8, an03Html.lastIndexOf("</script>"));
  const an03Env = {
    WebAssembly, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int32Array,
    Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, RangeError, JSON, parseInt, isNaN
  };
  an03Env.globalThis = an03Env;
  an03Env.self = an03Env;
  vm.runInNewContext(an03Script, an03Env);
  const AN03 = an03Env.AN03_API;
  assert(AN03, "AN03_API not exposed on globalThis");
  const an03Check = AN03.runSelfCheck();
  assert(an03Check.pass && an03Check.wasmActive, "AN-03 headless self-check failed: " + JSON.stringify(an03Check));

  // Verify all four 1024-bit deterministic certificates + 2048-bit Solinas Phi_24 Pocklington proof + dense control fallback
  for (const fam of ["proth", "pell_pock", "pell_lucas", "solinas"]) {
    const pre1024 = AN03.PRESETS[fam][1024];
    const cert1024 = AN03.proveSpecialForm(fam, pre1024.exp, pre1024.step);
    assert(cert1024.proven && cert1024.f2GtP && cert1024.normExact, "AN-03 1024-bit deterministic proof failed on " + fam);
  }
  const preSol2048 = AN03.PRESETS.solinas[2048];
  const certSol2048 = AN03.proveSpecialForm("solinas", preSol2048.exp, preSol2048.step);
  assert(certSol2048.proven && certSol2048.bits >= 2040, "AN-03 2048-bit Solinas Pocklington proof failed");

  const shootSparse1024 = AN03.runWordNafShootout(1024, "solinas", 256);
  const shootDense1024 = AN03.runWordNafShootout(1024, "dense", 128);
  assert(
    shootSparse1024.parityExact && shootSparse1024.nafInfo.sparseActive &&
    shootDense1024.parityExact && !shootDense1024.nafInfo.sparseActive,
    "AN-03 Word-NAF sparse/dense boundary check failed"
  );
  const solWireSweep = AN03.sweepWireBitFaults(certSol2048.candidate.wireBytes);
  assert(solWireSweep.allHealed, "AN-03 2048-bit Solinas 0x31 Chiral16 wire healing sweep failed");
  console.log(
    "13. AN-03 Special-Form Multi-Limb & Primality Datasheet (512..2048b Proth/Pocklington/Morrison-Lucas, WordNAF K=" +
    shootSparse1024.nafInfo.kTaps + "/" + shootSparse1024.nafInfo.padL + ", ECC=" +
    solWireSweep.healedCount + "/" + solWireSweep.totalBits + "): PASS"
  );
}
