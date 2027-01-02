#!/usr/bin/env node
/* ============================================================================
 * tools/probe_brick.js — Fast (~150 ms) Isolated SISO Cartridge Probe & Sandbox
 *
 * Boots ONLY a target SISO brick (and its minimal transitive `requires` DAG) or
 * an unintegrated prototype `--sandbox <file.js>` in a headless VM, verifies
 * zero-float runtime trees (`assertPureIntegerTree`), tests round-trip codecs /
 * steppers, and renders isolated QSP/Audio stimuli with clipped-sample telemetry
 * and optional 24-bit stereo RIFF `.wav` export.
 *
 * Usage:
 *   node tools/probe_brick.js                                  # list all bricks
 *   node tools/probe_brick.js dqf.fx_rack                      # ~150ms verify+pinout
 *   node tools/probe_brick.js dqf.l02_tape --step "[17,12]"    # stepFwd + stepRev
 *   node tools/probe_brick.js wire.radix5_48 --encode "[24,17]"# encode + decode
 *   node tools/probe_brick.js dqf.music_lattice --audio bass_svt --freq 734
 *   node tools/probe_brick.js dqf.fx_rack --audio twopeak73 --wav scratch/lim.wav
 *   node tools/probe_brick.js --sandbox scratch/my_brick.js    # audit+test prototype
 *
 * HARD DQF INVARIANTS:
 *   FloatLiteral == 0, ContinuousMath == 0, BigInt == 0, ExternalDeps == 0.
 * ============================================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const childProcess = require("child_process");

const REPO_ROOT = path.resolve(__dirname, "..");
const T0_MS = Date.now();

// Map each brick ID prefix/name to its defining `src/*.js` file for minimal ~150ms DAG loading
const BRICK_TO_FILE = {
  "host.storage": "host_bridge.js",
  "host.clipboard": "host_bridge.js",
  "host.file_io": "host_bridge.js",
  "host.pcm_int24": "host_bridge.js",
  "host.mic_int16": "host_bridge.js",
  "host.entropy": "host_bridge.js",
  "host.ext_chat_bridge": "host_bridge.js",
  "host.vision_peel": "host_bridge.js",
  "dqf.sfx_cartridge": "audio_sfx.js",
  "dqf.ambient_loop": "audio_sfx.js",
  "ui.lens": "ui_lens.js",
  "z2.p0_quadrature": "z2_alu.js",
  "z2.p6_pell_unit": "z2_alu.js",
  "dqf.prng_weyl": "prng_weyl.js",
  "zint.uleb128": "zint_wasm.js",
  "dqf.nafrho": "nafrho.js",
  "dqf.l02_tape": "l02_tape.js",
  "dqf.lattice_cover": "lattice_cover.js",
  "dqf.vec_expr": "vec_expr.js",
  "dqf.s20_damper": "pll_stencil.js",
  "wire.lz62": "lz62_bundle.js",
  "wire.lz62_bundle": "lz62_bundle.js",
  "wire.pack_domain_skin": "../packs/domain_skin_data.pack.js",
  "wire.pack_kinematic_lexicon": "../packs/kinematic_lexicon_data.pack.js",
  "wire.pack_bare_prose": "../packs/bare_prose_data.pack.js",
  "wire.pack_style_harvester": "../packs/style_harvester_data.pack.js",
  "dqf.kinematic_lexicon": "kinematic_lexicon.js",
  "dqf.variation_gravity": "variation_gravity.js",
  "dqf.bare_prose": "bare_prose.js",
  "dqf.kinematic_twin": "kinematic_twin.js",
  "dqf.domain_skin": "domain_skin.js",
  "wire.fermat_ecc48": "fermat_ecc48.js",
  "dqf.q64_canvas": "fermat_ecc48.js",
  "wire.radix5_48": "wire_ecc.js",
  "dqf.wire_ecc": "wire_ecc.js",
  "pipe.pair_l02_radix5": "wire_ecc.js",
  "dqf.csv_cartridge": "csv_cartridge.js",
  "dqf.problem_solver": "problem_solver.js",
  "dqf.agent_turn": "agent_link.js",
  "wire.agent_0xdb": "agent_link.js",
  "dqf.dc_manifold_orbit": "dc_manifold.js",
  "dqf.dc_manifold": "dc_manifold.js",
  "dqf.env_persona_orbit": "env_persona.js",
  "dqf.env_persona": "env_persona.js",
  "dqf.pressure_timelapse": "pressure_timelapse.js",
  "dqf.reckless_sculptor_orbit": "reckless_sculptor.js",
  "dqf.reckless_sculptor": "reckless_sculptor.js",
  "dqf.music_core": "music_core.js",
  "dqf.osc_rotor": "rosetta_atoms.js",
  "dqf.env_s20": "rosetta_atoms.js",
  "dqf.air_s17": "rosetta_atoms.js",
  "dqf.orbit_couple": "rosetta_atoms.js",
  "dqf.galois_dac": "rosetta_atoms.js",
  "dqf.orbital_wave_transducer": "rosetta_seeds.js",
  "dqf.sub_transient_air": "rosetta_seeds.js",
  "dqf.sub_periodic_attack": "rosetta_seeds.js",
  "dqf.sub_periodic_sustain": "rosetta_seeds.js",
  "dqf.sub_dual_decay": "rosetta_seeds.js",
  "dqf.base_string": "rosetta_seeds.js",
  "dqf.base_glottis": "rosetta_seeds.js",
  "dqf.base_membrane": "rosetta_seeds.js",
  "dqf.base_plate": "rosetta_seeds.js",
  "dqf.poly_string_deck": "rosetta_bodies.js",
  "dqf.vocal_tract_l2": "rosetta_bodies.js",
  "dqf.drum_shell_snare_l2": "rosetta_bodies.js",
  "dqf.bronze_cymbal_l2": "rosetta_bodies.js",
  "dqf.l12_amp_cabinet": "rosetta_modifiers.js",
  "dqf.s26_timber_room": "rosetta_modifiers.js",
  "dqf.s31_band_turnaround": "rosetta_modifiers.js",
  "dqf.wasm_qsp_int24": "wasm_qsp_int24.js",
  "dqf.guitar_arranger": "music_arrangement.js",
  "dqf.gravity_baseline": "music_generators.js",
  "dqf.part_generators": "music_generators.js",
  "dqf.channel_interest": "music_interest.js",
  "dqf.interest_scanner": "music_interest.js",
  "dqf.orbital_band_field": "music_band_field.js",
  "dqf.macro_song_form": "music_band_field.js",
  "dqf.full_band_kit": "music_full_band.js",
  "dqf.vocal_harmonics": "music_vocal_harmonics.js",
  "dqf.acoustic_unplugged": "music_acoustic_unplugged.js",
  "dqf.chamber_rock_palette": "music_chamber_palette.js",
  "dqf.harmony_solo": "music_harmony_solo.js",
  "dqf.lead_vocal": "music_lead_vocal.js",
  "dqf.guitar_waveguide": "music_guitar_waveguide.js",
  "dqf.guitar_tab": "music_guitar_tab.js",
  "dqf.vocal_coach": "music_vocal_coach.js",
  "dqf.tone_forge": "music_tone_forge.js",
  "dqf.fourier_synth": "music_fourier_synth.js",
  "dqf.voice_foundry": "music_fourier_synth.js",
  "dqf.rosetta_synth": "rosetta_synth.js",
  "dqf.orbital_stacked_voice": "orbital_stacked_voice.js",
  "dqf.svt_bass": "svt_bass.js",
  "dqf.ref_amp": "music_ref_amp.js",
  "dqf.writers_room": "music_writers_room.js",
  "dqf.style_harvester": "music_style_harvester.js",
  "dqf.qsp_filter": "music_qsp_filter.js",
  "dqf.distortion_cartridge": "music_distortion.js",
  "dqf.fx_rack": "music_fx_rack.js",
  "dqf.cymbal_cartridge": "music_cymbal.js",
  "dqf.music_lattice": "music_lattice.js",
  "dqf.gravity_cartridge": "music_gravity.js",
  "dqf.chord_progression": "music_chord_progression.js",
  "dqf.genre_cartridge": "music_genre.js",
  "dqf.riff_album": "music_genre.js",
  "dqf.song_producer": "music_song_producer.js",
  "dqf.orbital_song": "music_orbital_song.js",
  "dqf.midi_ji": "music_orbital_song.js",
  "dqf.prime_caliper": "prime_kernel.js",
  "dqf.prime_prover": "prime_kernel.js",
  "dqf.feedback_seal": "feedback_seal.js",
  "dqf.ui_math_q64": "ui_math_q64.js",
  "dqf.ui_q64_trig": "ui_studio.js",
  "dqf.page_cartridge": "ui_page_layout.js",
  "dqf.sieve_kitter": "sieve_kitter.js",
  "dqf.synchro_gear_frame": "synchro_transmission.js",
  "dqf.synchro_transmission": "synchro_transmission.js"
};

// Minimal static dependency order per file so single-brick loads never parse unneeded 300KB modules
const FILE_DEPS = {
  "siso_bus.js": [],
  "host_bridge.js": ["siso_bus.js"],
  "ui_lens.js": ["siso_bus.js"],
  "z2_alu.js": ["siso_bus.js"],
  "prng_weyl.js": ["siso_bus.js"],
  "zint_wasm.js": ["siso_bus.js"],
  "nafrho.js": ["siso_bus.js", "z2_alu.js", "zint_wasm.js"],
  "l02_tape.js": ["siso_bus.js", "z2_alu.js"],
  "lattice_cover.js": ["siso_bus.js", "z2_alu.js", "l02_tape.js"],
  "vec_expr.js": ["siso_bus.js", "z2_alu.js", "l02_tape.js"],
  "pll_stencil.js": ["siso_bus.js", "z2_alu.js"],
  "lz62_bundle.js": ["siso_bus.js"],
  "../packs/domain_skin_data.pack.js": ["siso_bus.js", "lz62_bundle.js"],
  "../packs/kinematic_lexicon_data.pack.js": ["siso_bus.js", "lz62_bundle.js"],
  "../packs/bare_prose_data.pack.js": ["siso_bus.js", "lz62_bundle.js"],
  "../packs/style_harvester_data.pack.js": ["siso_bus.js", "lz62_bundle.js"],
  "kinematic_lexicon.js": ["siso_bus.js", "lz62_bundle.js", "../packs/kinematic_lexicon_data.pack.js"],
  "variation_gravity.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js"],
  "bare_prose.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js", "pll_stencil.js", "lz62_bundle.js", "../packs/bare_prose_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "kinematic_lexicon.js", "variation_gravity.js"],
  "kinematic_twin.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "variation_gravity.js"],
  "domain_skin.js": ["siso_bus.js", "host_bridge.js", "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "kinematic_lexicon.js", "bare_prose.js"],
  "fermat_ecc48.js": ["siso_bus.js"],
  "wire_ecc.js": ["siso_bus.js", "z2_alu.js", "zint_wasm.js", "nafrho.js", "l02_tape.js", "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "kinematic_lexicon.js", "bare_prose.js", "domain_skin.js"],
  "csv_cartridge.js": ["siso_bus.js", "host_bridge.js", "wire_ecc.js"],
  "problem_solver.js": ["siso_bus.js", "z2_alu.js", "l02_tape.js", "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "domain_skin.js", "wire_ecc.js"],
  "agent_link.js": ["siso_bus.js", "z2_alu.js", "l02_tape.js", "pll_stencil.js", "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "kinematic_lexicon.js", "bare_prose.js", "domain_skin.js", "wire_ecc.js"],
  "dc_manifold.js": ["siso_bus.js", "host_bridge.js", "z2_alu.js", "zint_wasm.js", "nafrho.js", "l02_tape.js", "lattice_cover.js", "pll_stencil.js", "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "kinematic_lexicon.js", "bare_prose.js", "domain_skin.js", "wire_ecc.js", "agent_link.js"],
  "env_persona.js": ["siso_bus.js", "host_bridge.js", "z2_alu.js", "prng_weyl.js", "zint_wasm.js", "nafrho.js", "l02_tape.js", "lattice_cover.js", "pll_stencil.js", "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "kinematic_lexicon.js", "variation_gravity.js", "bare_prose.js", "domain_skin.js", "wire_ecc.js", "problem_solver.js"],
  "pressure_timelapse.js": ["siso_bus.js", "host_bridge.js", "z2_alu.js", "prng_weyl.js", "zint_wasm.js", "nafrho.js", "l02_tape.js", "lattice_cover.js", "pll_stencil.js", "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "kinematic_lexicon.js", "variation_gravity.js", "bare_prose.js", "domain_skin.js", "wire_ecc.js", "problem_solver.js", "env_persona.js"],
  "reckless_sculptor.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "variation_gravity.js"],
  "audio_sfx.js": ["siso_bus.js", "host_bridge.js", "prng_weyl.js"],
  "music_core.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js"],
  "rosetta_atoms.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js"],
  "rosetta_seeds.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js"],
  "rosetta_bodies.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js", "rosetta_seeds.js"],
  "rosetta_modifiers.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js", "rosetta_seeds.js", "rosetta_bodies.js"],
  "wasm_qsp_int24.js": ["siso_bus.js"],
  "music_arrangement.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js", "music_core.js"],
  "music_generators.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js"],
  "music_interest.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js", "pll_stencil.js", "music_generators.js"],
  "music_band_field.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js"],
  "music_full_band.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js"],
  "music_vocal_harmonics.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js", "rosetta_seeds.js", "rosetta_bodies.js"],
  "music_acoustic_unplugged.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js", "rosetta_seeds.js", "rosetta_bodies.js"],
  "music_chamber_palette.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js", "rosetta_seeds.js", "rosetta_bodies.js", "svt_bass.js"],
  "music_harmony_solo.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js", "pll_stencil.js", "music_core.js"],
  "music_lead_vocal.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js", "pll_stencil.js", "music_core.js", "rosetta_atoms.js", "rosetta_seeds.js", "rosetta_bodies.js", "music_harmony_solo.js"],
  "music_guitar_waveguide.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js"],
  "music_qsp_filter.js": ["siso_bus.js"],
  "music_distortion.js": ["siso_bus.js", "music_qsp_filter.js"],
  "music_fx_rack.js": ["siso_bus.js", "music_qsp_filter.js"],
  "music_cymbal.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js", "rosetta_seeds.js", "rosetta_bodies.js"],
  "music_lattice.js": ["siso_bus.js", "host_bridge.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js", "pll_stencil.js", "music_core.js", "rosetta_atoms.js", "synchro_transmission.js", "rosetta_seeds.js", "rosetta_bodies.js", "wasm_qsp_int24.js", "music_fourier_synth.js", "rosetta_synth.js", "orbital_stacked_voice.js", "svt_bass.js", "music_guitar_waveguide.js", "music_ref_amp.js", "music_qsp_filter.js", "music_distortion.js", "music_fx_rack.js", "music_cymbal.js"],
  "music_gravity.js": ["siso_bus.js", "prng_weyl.js", "music_lattice.js"],
  "music_chord_progression.js": ["siso_bus.js", "l02_tape.js", "music_qsp_filter.js", "music_lattice.js"],
  "music_genre.js": ["siso_bus.js", "wire_ecc.js", "music_lattice.js", "music_gravity.js"],
  "music_song_producer.js": ["siso_bus.js", "music_lattice.js", "music_gravity.js", "music_genre.js"],
  "music_orbital_song.js": ["siso_bus.js", "host_bridge.js", "z2_alu.js", "prng_weyl.js", "l02_tape.js", "pll_stencil.js", "wire_ecc.js", "music_core.js", "rosetta_atoms.js", "synchro_transmission.js", "rosetta_seeds.js", "rosetta_bodies.js", "wasm_qsp_int24.js", "music_fourier_synth.js", "rosetta_synth.js", "orbital_stacked_voice.js", "svt_bass.js", "music_arrangement.js", "music_generators.js", "music_interest.js", "music_band_field.js", "music_full_band.js", "music_vocal_harmonics.js", "music_acoustic_unplugged.js", "music_chamber_palette.js", "music_harmony_solo.js", "music_lead_vocal.js", "music_guitar_waveguide.js", "music_ref_amp.js", "music_qsp_filter.js", "music_distortion.js", "music_fx_rack.js", "music_cymbal.js", "music_lattice.js", "music_gravity.js", "music_chord_progression.js", "music_genre.js", "music_song_producer.js"],
  "music_guitar_tab.js": ["siso_bus.js", "music_orbital_song.js"],
  "music_vocal_coach.js": ["siso_bus.js", "music_orbital_song.js"],
  "music_tone_forge.js": ["siso_bus.js", "music_orbital_song.js", "music_vocal_coach.js"],
  "music_fourier_synth.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js"],
  "rosetta_synth.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js", "synchro_transmission.js"],
  "orbital_stacked_voice.js": ["siso_bus.js"],
  "svt_bass.js": ["siso_bus.js"],
  "music_ref_amp.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js", "synchro_transmission.js", "wasm_qsp_int24.js", "music_guitar_waveguide.js", "music_fourier_synth.js", "rosetta_synth.js", "orbital_stacked_voice.js", "svt_bass.js"],
  "music_writers_room.js": ["siso_bus.js", "variation_gravity.js", "reckless_sculptor.js", "music_orbital_song.js"],
  "music_style_harvester.js": ["siso_bus.js", "lz62_bundle.js", "../packs/style_harvester_data.pack.js", "music_orbital_song.js"],
  "prime_kernel.js": ["siso_bus.js", "z2_alu.js", "zint_wasm.js", "nafrho.js"],
  "feedback_seal.js": ["siso_bus.js"],
  "ui_math_q64.js": ["siso_bus.js"],
  "ui_studio.js": ["siso_bus.js", "host_bridge.js", "pll_stencil.js", "wire_ecc.js", "feedback_seal.js", "ui_math_q64.js"],
  "ui_page_layout.js": ["siso_bus.js", "z2_alu.js"],
  "sieve_kitter.js": ["siso_bus.js", "z2_alu.js", "l02_tape.js", "pll_stencil.js"],
  "synchro_transmission.js": ["siso_bus.js", "z2_alu.js", "prng_weyl.js", "music_core.js", "rosetta_atoms.js"]
};

const ALL_CORE_FILES = [
  "siso_bus.js", "host_bridge.js", "audio_sfx.js", "ui_lens.js",
  "z2_alu.js", "prng_weyl.js", "zint_wasm.js", "nafrho.js",
  "l02_tape.js", "lattice_cover.js", "vec_expr.js", "pll_stencil.js",
  "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "../packs/style_harvester_data.pack.js", "kinematic_lexicon.js", "variation_gravity.js", "bare_prose.js", "kinematic_twin.js", "domain_skin.js",
  "fermat_ecc48.js", "wire_ecc.js", "csv_cartridge.js", "problem_solver.js", "agent_link.js", "dc_manifold.js", "env_persona.js", "pressure_timelapse.js", "reckless_sculptor.js",
  "music_core.js", "rosetta_atoms.js", "synchro_transmission.js", "rosetta_seeds.js", "rosetta_bodies.js", "rosetta_modifiers.js", "wasm_qsp_int24.js", "music_fourier_synth.js", "rosetta_synth.js", "orbital_stacked_voice.js", "svt_bass.js", "music_arrangement.js", "music_generators.js", "music_interest.js", "music_band_field.js", "music_full_band.js", "music_vocal_harmonics.js", "music_acoustic_unplugged.js", "music_chamber_palette.js", "music_harmony_solo.js", "music_lead_vocal.js", "music_guitar_waveguide.js", "music_ref_amp.js", "music_qsp_filter.js", "music_distortion.js", "music_fx_rack.js", "music_cymbal.js", "music_lattice.js", "music_gravity.js", "music_chord_progression.js", "music_genre.js", "music_song_producer.js", "music_orbital_song.js", "music_guitar_tab.js", "music_vocal_coach.js", "music_tone_forge.js", "music_writers_room.js", "music_style_harvester.js", "prime_kernel.js", "feedback_seal.js", "ui_math_q64.js", "ui_studio.js", "ui_page_layout.js", "sieve_kitter.js"
];

function assertPureIntegerTree(val, label, seenOpt, depthOpt) {
  const depth = depthOpt || 0;
  if (depth > 20) return;
  if (typeof val === "number") {
    if (Number.isNaN(val) || !Number.isInteger(val)) {
      throw new Error("Runtime float/NaN leak at " + label + ": " + String(val));
    }
    return;
  }
  if (ArrayBuffer.isView(val)) {
    if (val instanceof Float32Array || val instanceof Float64Array) {
      throw new Error("Forbidden Float TypedArray at " + label);
    }
    return;
  }
  if (!val || typeof val !== "object") return;
  const seen = seenOpt || [];
  if (seen.indexOf(val) >= 0) return;
  seen.push(val);
  if (Array.isArray(val)) {
    for (let i = 0; i < val.length; i++) {
      assertPureIntegerTree(val[i], label + "[" + i + "]", seen, depth + 1);
    }
    return;
  }
  const keys = Object.keys(val);
  for (let k = 0; k < keys.length; k++) {
    const prop = keys[k];
    if (typeof val[prop] !== "function") {
      assertPureIntegerTree(val[prop], label + "." + prop, seen, depth + 1);
    }
  }
}

function makeHeadlessVm() {
  const ctx = {
    console: console,
    Math: Math,
    Date: Date,
    JSON: JSON,
    Object: Object,
    Array: Array,
    String: String,
    Number: Number,
    Boolean: Boolean,
    RegExp: RegExp,
    Error: Error,
    RangeError: RangeError,
    TypeError: TypeError,
    ArrayBuffer: ArrayBuffer,
    DataView: DataView,
    Int8Array: Int8Array,
    Uint8Array: Uint8Array,
    Int16Array: Int16Array,
    Uint16Array: Uint16Array,
    Int32Array: Int32Array,
    Uint32Array: Uint32Array,
    Float32Array: Float32Array,
    Float64Array: Float64Array,
    WebAssembly: typeof WebAssembly !== "undefined" ? WebAssembly : undefined,
    TextEncoder: typeof TextEncoder !== "undefined" ? TextEncoder : undefined,
    TextDecoder: typeof TextDecoder !== "undefined" ? TextDecoder : undefined,
    parseInt: parseInt,
    isNaN: isNaN,
    encodeURIComponent: encodeURIComponent,
    decodeURIComponent: decodeURIComponent,
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    DQF: {}
  };
  ctx.globalThis = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  return ctx;
}

function collectRequiredFiles(fileList) {
  const visited = Object.create(null);
  const ordered = [];
  function visit(fname) {
    if (visited[fname]) return;
    visited[fname] = 1;
    const deps = FILE_DEPS[fname] || ["siso_bus.js"];
    for (let i = 0; i < deps.length; i++) visit(deps[i]);
    ordered.push(fname);
  }
  for (let i = 0; i < fileList.length; i++) visit(fileList[i]);
  return ordered;
}

function parseArgs(argv) {
  const out = {
    brickId: "",
    brickIds: [],
    sandboxPath: "",
    encodeJson: "",
    decodeJson: "",
    stepJson: "",
    audioMode: "",
    freqTenths: 734,
    durMs: 420,
    driveIdx: 5,
    limiterMode: 2,
    cueId: "wire_heal",
    wavOut: "",
    orbitalLaws: false,
    asJson: false,
    listOnly: false
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--list") out.listOnly = true;
    else if (a === "--json") out.asJson = true;
    else if (a === "--orbital-laws") out.orbitalLaws = true;
    else if (a === "--sandbox" && argv[i + 1]) { out.sandboxPath = argv[++i]; }
    else if (a === "--encode" && argv[i + 1]) { out.encodeJson = argv[++i]; }
    else if (a === "--decode" && argv[i + 1]) { out.decodeJson = argv[++i]; }
    else if (a === "--step" && argv[i + 1]) { out.stepJson = argv[++i]; }
    else if (a === "--audio" && argv[i + 1]) { out.audioMode = argv[++i]; }
    else if (a === "--freq" && argv[i + 1]) { out.freqTenths = parseInt(argv[++i], 10) || 734; }
    else if (a === "--dur" && argv[i + 1]) { out.durMs = parseInt(argv[++i], 10) || 420; }
    else if (a === "--drive" && argv[i + 1]) { out.driveIdx = parseInt(argv[++i], 10) || 5; }
    else if (a === "--limiter" && argv[i + 1]) { out.limiterMode = parseInt(argv[++i], 10) || 2; }
    else if (a === "--cue" && argv[i + 1]) { out.cueId = argv[++i]; }
    else if (a === "--wav" && argv[i + 1]) { out.wavOut = argv[++i]; }
    else if (a.indexOf("--") !== 0) {
      if (!out.brickId) out.brickId = a;
      if (out.brickIds.indexOf(a) < 0) out.brickIds.push(a);
    }
  }
  return out;
}

function cloneOrbitalValue(v) {
  if (v === null || v === undefined || typeof v !== "object") return v;
  if (Array.isArray(v)) {
    const out = new Array(v.length);
    for (let i = 0; i < v.length; i++) out[i] = cloneOrbitalValue(v[i]);
    return out;
  }
  if (ArrayBuffer.isView(v)) {
    return new v.constructor(v);
  }
  const copy = Object.create(null);
  const keys = Object.keys(v);
  for (let k = 0; k < keys.length; k++) {
    copy[keys[k]] = cloneOrbitalValue(v[keys[k]]);
  }
  return copy;
}

function intBitWidth53(n) {
  if (typeof n !== "number" || !Number.isSafeInteger(n) || n === 0) return 1;
  let mag = n < 0 ? -n : n;
  let bits = 1;
  while (mag > 0) {
    mag = Math.trunc(mag / 2);
    bits += 1;
  }
  return bits;
}

function countOrbitalStateBits(v, depthOpt) {
  const depth = depthOpt || 0;
  if (depth > 16 || v === null || v === undefined) return 0;
  if (typeof v === "number") return intBitWidth53(v);
  if (typeof v === "boolean") return 1;
  if (typeof v === "string") return v.length * 8;
  if (ArrayBuffer.isView(v)) return v.byteLength * 8;
  if (Array.isArray(v)) {
    let sum = 0;
    for (let i = 0; i < v.length; i++) sum += countOrbitalStateBits(v[i], depth + 1);
    return sum;
  }
  if (typeof v === "object") {
    let sum = 0;
    const keys = Object.keys(v);
    for (let k = 0; k < keys.length; k++) sum += countOrbitalStateBits(v[keys[k]], depth + 1);
    return sum;
  }
  return 0;
}

function measureExcursionFromDatum(cur, datum, depthOpt) {
  const depth = depthOpt || 0;
  if (depth > 12 || cur === null || cur === undefined) return 0;
  if (typeof cur === "number") {
    const base = typeof datum === "number" ? datum : 0;
    return Math.abs(cur - base);
  }
  if (Array.isArray(cur) || ArrayBuffer.isView(cur)) {
    let acc = 0;
    for (let i = 0; i < cur.length; i++) {
      const bElem = (datum && (Array.isArray(datum) || ArrayBuffer.isView(datum)) && i < datum.length) ? datum[i] : 0;
      acc += measureExcursionFromDatum(cur[i], bElem, depth + 1);
    }
    return acc;
  }
  if (typeof cur === "object") {
    let acc = 0;
    const keys = Object.keys(cur);
    for (let k = 0; k < keys.length; k++) {
      const key = keys[k];
      const bSub = (datum && typeof datum === "object") ? datum[key] : 0;
      acc += measureExcursionFromDatum(cur[key], bSub, depth + 1);
    }
    return acc;
  }
  return 0;
}

function buildActiveOrbitalSeeds(br, d0) {
  if (br.orbitalSeeds && br.orbitalSeeds.seedA !== undefined && br.orbitalSeeds.seedB !== undefined) {
    return {
      seedA: cloneOrbitalValue(br.orbitalSeeds.seedA),
      seedB: cloneOrbitalValue(br.orbitalSeeds.seedB)
    };
  }
  if (Array.isArray(d0) && d0.length >= 2 && typeof d0[0] === "number" && typeof d0[1] === "number") {
    const a = d0.slice();
    const b = d0.slice();
    a[0] = d0[0] + 4096;
    b[0] = d0[0] - 2731;
    b[1] = d0[1] + 1365;
    return { seedA: a, seedB: b };
  }
  if (typeof d0 === "number") {
    return { seedA: d0 + 4096, seedB: d0 - 2731 };
  }
  if (d0 && typeof d0 === "object") {
    const a = cloneOrbitalValue(d0);
    const b = cloneOrbitalValue(d0);
    const prefKeys = ["a", "x", "pos", "amp", "load", "dc", "vec", "state"];
    let mutated = false;
    for (let p = 0; p < prefKeys.length; p++) {
      const pk = prefKeys[p];
      if (typeof a[pk] === "number") {
        a[pk] = a[pk] + 4096;
        b[pk] = b[pk] - 2731;
        mutated = true;
        break;
      }
      if (Array.isArray(a[pk]) && a[pk].length >= 1 && typeof a[pk][0] === "number") {
        a[pk][0] = a[pk][0] + 4096;
        b[pk][0] = b[pk][0] - 2731;
        mutated = true;
        break;
      }
    }
    if (!mutated) {
      const ks = Object.keys(a);
      for (let i = 0; i < ks.length; i++) {
        if (typeof a[ks[i]] === "number") {
          a[ks[i]] = a[ks[i]] + 4096;
          b[ks[i]] = b[ks[i]] - 2731;
          break;
        }
      }
    }
    return { seedA: a, seedB: b };
  }
  throw new Error("[ORB-01] Cannot derive active orbital seeds for '" + br.id + "'; declare `orbitalSeeds` on CARTRIDGE.");
}

function verifyOrbitalExecutionLaws(D, brickId) {
  const br = D.bricks[brickId];
  if (!br) throw new Error("[ORB] Unknown brick '" + brickId + "'");

  // Pin-only facade enforcement (ORB-08) when strictOrbital === true
  if (br.strictOrbital === true) {
    const extPort = D.bindPort("app.orbital_law_probe", brickId, false);
    if (!extPort || extPort.strictOrbital !== true) {
      throw new Error("[ORB-08 FAIL] '" + brickId + "' did not expose strictOrbital pin-only facade");
    }
    const allowedPatchKeys = ["DATUM_CODE", "PRESETS", "packPatchHex", "unpackAndHealPatchHex", "getPresetById"];
    const opKeys = Object.keys(extPort.ops || {});
    for (let k = 0; k < opKeys.length; k++) {
      if (allowedPatchKeys.indexOf(opKeys[k]) < 0) {
        throw new Error("[ORB-08 FAIL] '" + brickId + "' leaked non-pin side-door `.ops." + opKeys[k] + "`");
      }
    }
  }

  const hasStepper = typeof br.stepFwd === "function" || typeof br.stepRev === "function";
  if (!hasStepper) {
    if (typeof br.encode !== "function" || typeof br.decode !== "function") {
      throw new Error("[ORB-01 FAIL] '" + brickId + "' exposes neither paired (stepFwd & stepRev) nor (encode & decode)");
    }
    const dCodec = typeof br.datum === "function" ? br.datum() : 0;
    const dec0 = br.decode(dCodec);
    const enc0 = br.encode(dec0);
    if (!D.deepEq(enc0, dCodec)) {
      throw new Error("[ORB-09 FAIL] '" + brickId + "' failed codec datum round-trip encode(decode(datum)) === datum");
    }
    return { mode: "codec_pin_only", stepsVerified: 0, rewindDeltaLsb: 0 };
  }

  // Law 1: Paired stepFwd/stepRev & resting #@(0, 0) fixed point (ORB-01)
  if (typeof br.stepFwd !== "function" || typeof br.stepRev !== "function") {
    throw new Error("[ORB-01 FAIL] '" + brickId + "' must expose BOTH stepFwd() and stepRev()");
  }
  const d0 = typeof br.datum === "function" ? br.datum() : [0, 0];
  const d0Snap = cloneOrbitalValue(d0);
  const fwdDatum = br.stepFwd(cloneOrbitalValue(d0));
  const fwdDatumState = (fwdDatum && typeof fwdDatum === "object" && fwdDatum.state !== undefined && fwdDatum.receipt !== undefined)
    ? fwdDatum.state
    : fwdDatum;
  if (!D.deepEq(fwdDatumState, d0Snap)) {
    throw new Error("[ORB-01 FAIL] '" + brickId + "' ground datum #@(0, 0) is not a resting fixed point under stepFwd");
  }
  const revDatum = br.stepRev(cloneOrbitalValue(fwdDatum));
  if (!D.deepEq(revDatum, d0Snap)) {
    throw new Error("[ORB-01 FAIL] '" + brickId + "' ground datum #@(0, 0) drifted under stepRev(stepFwd(datum))");
  }

  // Law 2: Referential transparency / zero hidden module state (ORB-06)
  const seeds = buildActiveOrbitalSeeds(br, d0Snap);
  const runA1 = br.stepFwd(cloneOrbitalValue(seeds.seedA));
  br.stepFwd(cloneOrbitalValue(seeds.seedB));
  const runA2 = br.stepFwd(cloneOrbitalValue(seeds.seedA));
  if (!D.deepEq(runA1, runA2)) {
    throw new Error("[ORB-06 FAIL] '" + brickId + "' failed referential transparency (hidden mutable closure/module state detected)");
  }

  // Law 3: 0-LSB Left-Inverse + Surjective Right-Inverse & <25% Receipt Bit-Budget (ORB-03, ORB-05)
  const backA = br.stepRev(cloneOrbitalValue(runA1));
  if (!D.deepEq(backA, seeds.seedA)) {
    throw new Error("[ORB-03 FAIL] '" + brickId + "' failed Left-Inverse stepRev(stepFwd(seedA)) === seedA");
  }
  const reFwdA = br.stepFwd(cloneOrbitalValue(backA));
  if (!D.deepEq(reFwdA, runA1)) {
    throw new Error("[ORB-03 FAIL] '" + brickId + "' failed Surjective Right-Inverse stepFwd(stepRev(y)) === y");
  }
  const isReceiptBundle = Boolean(runA1 && typeof runA1 === "object" && runA1.state !== undefined && runA1.receipt !== undefined);
  let receiptBitsSample = 0;
  let stateBitsSample = 0;
  if (isReceiptBundle && runA1.receipt !== null) {
    stateBitsSample = countOrbitalStateBits(runA1.state);
    receiptBitsSample = countOrbitalStateBits(runA1.receipt);
    if (receiptBitsSample * 4 >= stateBitsSample) {
      throw new Error(
        "[ORB-05 FAIL] '" + brickId + "' receipt bit-width (" + receiptBitsSample +
        " b) >= 25% of state bit-width (" + stateBitsSample + " b) — full-state snapshot detected (CLASS-21)"
      );
    }
  }

  // Law 4: 4,096-Step True Orbit Persistence & 0-LSB LIFO Rewind (ORB-02, ORB-04, ORB-07)
  const N_ORBIT_STEPS = 4096;
  const WINDOW_STEPS = 256;
  let cur = cloneOrbitalValue(seeds.seedA);
  const receiptStack = [];
  let hasReceiptHistory = false;
  let eStart = 0;
  let eEnd = 0;
  for (let s = 0; s < N_ORBIT_STEPS; s++) {
    const out = br.stepFwd(cur);
    if (out && typeof out === "object" && out.state !== undefined && out.receipt !== undefined) {
      cur = out.state;
      receiptStack.push({ wrapped: 1, receipt: out.receipt });
      if (out.receipt !== null && countOrbitalStateBits(out.receipt) > 0) hasReceiptHistory = true;
    } else {
      cur = out;
      receiptStack.push({ wrapped: 0, receipt: null });
    }
    const exc = measureExcursionFromDatum(cur, d0Snap);
    if (s < WINDOW_STEPS) eStart += exc;
    if (s >= N_ORBIT_STEPS - WINDOW_STEPS) eEnd += exc;
  }
  if (!hasReceiptHistory) {
    if (eStart <= 0 || eEnd * 2 < eStart || eEnd > eStart * 2) {
      throw new Error(
        "[ORB-07 FAIL] '" + brickId + "' 0-receipt closed orbit failed 4,096-step energy persistence " +
        "(eStart=" + eStart + ", eEnd=" + eEnd + "; expected eEnd in [50%..200%] of eStart)"
      );
    }
  }
  for (let r = N_ORBIT_STEPS - 1; r >= 0; r--) {
    const rec = receiptStack[r];
    cur = rec.wrapped === 1 ? br.stepRev({ state: cur, receipt: rec.receipt }) : br.stepRev(cur);
  }
  if (!D.deepEq(cur, seeds.seedA)) {
    throw new Error("[ORB-07 FAIL] '" + brickId + "' drifted during 4,096-step LIFO rewind (non-0-LSB reversibility)");
  }

  return {
    mode: hasReceiptHistory ? "receipt_damped_orbit" : "pure_conservative_orbit",
    stepsVerified: N_ORBIT_STEPS,
    eStart: eStart,
    eEnd: eEnd,
    stateBits: stateBitsSample,
    receiptBits: receiptBitsSample,
    rewindDeltaLsb: 0
  };
}

function measurePcmTelemetry(pcmL, pcmR, targetCeil) {
  const n = pcmL.length;
  let peak = 0;
  let sumL = 0;
  let pinnedTotal = 0;
  let curRun = 0;
  let maxPinnedRun = 0;
  let maxStep = 0;
  let blockMaxSum = 0;
  let blockCnt = 0;

  for (let i = 0; i < n; i++) {
    const vL = pcmL[i];
    const vR = pcmR ? pcmR[i] : vL;
    const mag = Math.max(Math.abs(vL), Math.abs(vR));
    if (mag > peak) peak = mag;
    sumL += vL;
    if (targetCeil > 0 && mag >= targetCeil) {
      pinnedTotal++;
      curRun++;
      if (curRun > maxPinnedRun) maxPinnedRun = curRun;
    } else {
      curRun = 0;
    }
    if (i > 0) {
      const st = Math.max(Math.abs(vL - pcmL[i - 1]), pcmR ? Math.abs(vR - pcmR[i - 1]) : 0);
      if (st > maxStep) maxStep = st;
    }
  }
  for (let b = 0; b < n; b += 512) {
    const end = Math.min(n, b + 512);
    let bp = 0;
    for (let j = b; j < end; j++) {
      const m = Math.max(Math.abs(pcmL[j]), pcmR ? Math.abs(pcmR[j]) : 0);
      if (m > bp) bp = m;
    }
    if (bp > 16384) {
      blockMaxSum += bp;
      blockCnt++;
    }
  }
  const meanBody = blockCnt > 0 ? Math.max(1, Math.trunc(blockMaxSum / blockCnt)) : Math.max(1, peak);
  return {
    frames: n,
    peak: peak,
    targetCeil: targetCeil,
    pinnedTotal: pinnedTotal,
    maxPinnedRun: maxPinnedRun,
    dcMean: n > 0 ? Math.trunc(sumL / n) : 0,
    maxSampleStep: maxStep,
    crestPermil: peak > 0 ? Math.trunc((peak * 1000) / meanBody) : 0
  };
}

function runAudioStimulus(D, opts) {
  const M = D.bricks["dqf.music_lattice"] ? D.bricks["dqf.music_lattice"].ops : null;
  const FX = D.bricks["dqf.fx_rack"] ? D.bricks["dqf.fx_rack"].ops : null;
  const Dist = D.bricks["dqf.distortion_cartridge"] ? D.bricks["dqf.distortion_cartridge"].ops : null;
  const Sfx = D.bricks["dqf.sfx_cartridge"] ? D.bricks["dqf.sfx_cartridge"].ops : null;
  const Pcm = D.bricks["host.pcm_int24"] ? D.bricks["host.pcm_int24"].ops : null;

  const mode = opts.audioMode;
  const gainBps = 7800;
  const targetCeil = Math.trunc((8388607 * gainBps) / 10000);
  let pcmL = null;
  let pcmR = null;
  let label = mode;

  if (mode === "sfx" || (!M && Sfx)) {
    const rendered = Sfx.renderCueInt24({ cueId: opts.cueId, tonicIdx: 2, gainIdx: 6 });
    pcmL = rendered.pcmL;
    pcmR = rendered.pcmR;
    label = "dqf.sfx_cartridge(" + opts.cueId + ")";
  } else if (mode === "twopeak73" && M && FX) {
    pcmL = new Int32Array(4096);
    pcmR = new Int32Array(4096);
    const subAmp = Math.trunc((targetCeil * 135) / 100);
    const spikeAmp = Math.trunc((targetCeil * 210) / 100);
    for (let s = 0; s < 4096; s++) {
      const ph = Math.trunc((s * 73 * 16384) / 48000) & 16383;
      let v = Math.trunc((M.sin16384(ph) * subAmp) / 1024);
      if (s === 1659) v = spikeAmp;
      pcmL[s] = v;
      pcmR[s] = v;
    }
    FX.limitMasterBusInt24(pcmL, pcmR, gainBps, opts.limiterMode);
    label = "dqf.fx_rack.limitMasterBusInt24(twopeak73, mode=" + opts.limiterMode + ")";
  } else if (mode === "kick" || mode === "snare" || mode === "hat_c" || mode === "ride" || mode === "crash") {
    const dr = M.synthDrumVoiceInt24(mode, gainBps);
    pcmL = dr.pcmL;
    pcmR = dr.pcmR;
    label = "synthDrumVoiceInt24(" + mode + ")";
  } else if (M) {
    const dCode = Dist ? Dist.encodeDist13({ topology: 2, driveIdx: Math.max(0, Math.min(7, opts.driveIdx)), midFocus: 2, cabBody: 3, sustainComp: 2 }) : 7082;
    const vRes = M.renderVoicesInt24([opts.freqTenths], opts.durMs, mode, gainBps, 0, { velQ10: 960, distCode: dCode });
    pcmL = vRes.pcmL;
    pcmR = vRes.pcmR;
    label = "renderVoicesInt24(" + mode + ", freqTenths=" + opts.freqTenths + ", durMs=" + opts.durMs + ")";
  } else {
    throw new Error("Audio mode '" + mode + "' requires dqf.music_lattice or dqf.sfx_cartridge");
  }

  const metrics = measurePcmTelemetry(pcmL, pcmR, targetCeil);
  if (opts.wavOut && Pcm) {
    const outPath = path.resolve(REPO_ROOT, opts.wavOut);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const packed = Pcm.encodeWav24Bytes(pcmL, pcmR, 48000);
    fs.writeFileSync(outPath, Buffer.from(packed.wavBytes));
    metrics.wavFile = outPath;
    metrics.wavBytes = packed.wavBytes.length;
  }
  return { label: label, telemetry: metrics };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.sandboxPath) {
    const absSb = path.resolve(REPO_ROOT, opts.sandboxPath);
    if (!fs.existsSync(absSb)) {
      console.error("[DQF PROBE FAIL] Missing sandbox file: " + absSb);
      process.exit(1);
    }
    const pyCmd = process.platform === "win32" ? "python" : "python3";
    const aud = childProcess.spawnSync(
      pyCmd,
      [path.join(REPO_ROOT, "tools", "dqf_static_audit.py"), "--check-siso-seams", absSb],
      { cwd: REPO_ROOT, encoding: "utf8" }
    );
    if (aud.status !== 0) {
      console.error(aud.stdout || "");
      console.error(aud.stderr || "[DQF PROBE FAIL] Static zero-float / SISO-seam audit rejected sandbox file.");
      process.exit(1);
    }
  }

  const ctx = makeHeadlessVm();
  let filesToLoad = ALL_CORE_FILES.slice();
  // Auto-discover any newly compiled src/*.js modules (e.g. clean-room src/dqf/orbital/*.cart.dqf outputs)
  const diskSrcFiles = fs.readdirSync(path.join(REPO_ROOT, "src")).sort();
  for (let di = 0; di < diskSrcFiles.length; di++) {
    const df = diskSrcFiles[di];
    if (df.slice(-3) === ".js" && filesToLoad.indexOf(df) < 0) {
      filesToLoad.push(df);
    }
  }
  if (opts.brickIds.length > 0 && !opts.sandboxPath) {
    const seeds = [];
    let allMapped = true;
    for (let bi = 0; bi < opts.brickIds.length; bi++) {
      const tf = BRICK_TO_FILE[opts.brickIds[bi]];
      if (!tf) { allMapped = false; break; }
      if (seeds.indexOf(tf) < 0) seeds.push(tf);
    }
    if (allMapped && seeds.length > 0) {
      if (opts.audioMode && seeds.indexOf("host_bridge.js") < 0) seeds.unshift("host_bridge.js");
      filesToLoad = collectRequiredFiles(seeds);
    }
  }

  for (let i = 0; i < filesToLoad.length; i++) {
    const fp = path.join(REPO_ROOT, "src", filesToLoad[i]);
    if (fs.existsSync(fp)) {
      vm.runInContext(fs.readFileSync(fp, "utf8"), ctx, { filename: filesToLoad[i] });
    }
  }

  const preIds = ctx.DQF.brickOrder ? ctx.DQF.brickOrder.slice() : [];
  if (opts.sandboxPath) {
    const absSb = path.resolve(REPO_ROOT, opts.sandboxPath);
    vm.runInContext(fs.readFileSync(absSb, "utf8"), ctx, { filename: path.basename(absSb) });
    if (!opts.brickId && ctx.DQF.brickOrder.length > preIds.length) {
      opts.brickId = ctx.DQF.brickOrder[ctx.DQF.brickOrder.length - 1];
    }
  }

  const D = ctx.DQF;
  if (opts.listOnly || (!opts.brickId && !opts.audioMode)) {
    const cat = D.catalog();
    if (opts.asJson) {
      console.log(JSON.stringify(cat.bricks, null, 2));
    } else {
      console.log("[DQF SISO CARTRIDGE SOCKET CATALOG] (" + cat.bricks.length + " bricks)");
      for (let i = 0; i < cat.bricks.length; i++) {
        const b = cat.bricks[i];
        console.log(
          "  " + String(i + 1).padStart(2, "0") + ". " +
          b.id.padEnd(26, " ") + " [" + b.kind.padEnd(7, " ") + "] " +
          "reqs=" + (b.requires.length || 0) + " ops=" + (b.ops.length || 0) + " :: " + b.doc.summary
        );
      }
    }
    return;
  }

  const verifyTargets = opts.brickIds.length > 0
    ? opts.brickIds
    : [opts.brickId || (opts.audioMode === "sfx" ? "dqf.sfx_cartridge" : "dqf.music_lattice")];
  let verMs = 0;
  for (let ti = 0; ti < verifyTargets.length; ti++) {
    const tid = verifyTargets[ti];
    const br = D.bricks[tid];
    if (!br) {
      console.error("[DQF PROBE FAIL] Unknown SISO brick '" + tid + "'. Run with --list to see all IDs.");
      process.exit(1);
    }
    const td0 = typeof br.datum === "function" ? br.datum() : [0, 0];
    assertPureIntegerTree(td0, tid + ".datum()");
    const t0 = Date.now();
    const ok = Boolean(br.verify());
    if (ok && (br.strictOrbital === true || opts.orbitalLaws)) {
      verifyOrbitalExecutionLaws(D, tid);
    }
    verMs += (Date.now() - t0);
    if (!ok) {
      console.error("[DQF PROBE FAIL] " + tid + ".verify() returned false!");
      process.exit(1);
    }
  }

  const targetId = verifyTargets[0];
  const brick = D.bricks[targetId];
  const desc = D.describe(targetId);
  const d0 = typeof brick.datum === "function" ? brick.datum() : [0, 0];
  const verOk = true;

  const report = {
    id: targetId,
    kind: desc.kind,
    strictOrbital: Boolean(brick.strictOrbital),
    loadedFiles: filesToLoad.length,
    requires: desc.requires,
    optional: desc.optional,
    ops: desc.ops,
    datum: d0,
    verifyOk: verOk,
    verifyMs: verMs,
    doc: desc.doc
  };
  if (brick.strictOrbital === true || opts.orbitalLaws) {
    report.orbitalLaws = verifyOrbitalExecutionLaws(D, targetId);
  }

  if (opts.encodeJson) {
    const inp = JSON.parse(opts.encodeJson);
    const enc = brick.encode(inp);
    assertPureIntegerTree(enc, targetId + ".encode");
    const dec = typeof brick.decode === "function" ? brick.decode(enc) : null;
    if (dec !== null) assertPureIntegerTree(dec, targetId + ".decode");
    report.encodeProbe = { input: inp, encoded: enc, decodedRoundTrip: dec };
  }
  if (opts.decodeJson) {
    const inp = JSON.parse(opts.decodeJson);
    const dec = brick.decode(inp);
    assertPureIntegerTree(dec, targetId + ".decode");
    report.decodeProbe = { input: inp, decoded: dec };
  }
  if (opts.stepJson) {
    const inp = JSON.parse(opts.stepJson);
    const fwd = brick.stepFwd(inp);
    assertPureIntegerTree(fwd, targetId + ".stepFwd");
    let rev = null;
    if (typeof brick.stepRev === "function") {
      rev = (fwd && typeof fwd === "object" && fwd.op !== undefined && fwd.next !== undefined && brick.stepRev.length >= 2)
        ? brick.stepRev(fwd.op, fwd.next)
        : brick.stepRev(fwd);
    }
    if (rev !== null) assertPureIntegerTree(rev, targetId + ".stepRev");
    report.stepProbe = { input: inp, stepFwd: fwd, stepRev: rev };
  }
  if (opts.audioMode) {
    report.audioProbe = runAudioStimulus(D, opts);
  }

  report.totalMs = Date.now() - T0_MS;
  if (opts.asJson) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(
      "[DQF PROBE PASS] " + report.id + " [" + report.kind + "] • " +
      report.loadedFiles + " src file(s) • verify=" + report.verifyMs + " ms • total=" + report.totalMs + " ms"
    );
    console.log("  Summary : " + desc.doc.summary);
    console.log("  Requires: " + (desc.requires.length ? desc.requires.join(", ") : "(none — root leaf)"));
    console.log("  Ops     : " + (desc.ops.length ? desc.ops.join(", ") : "(codec/stepper only)"));
    if (report.encodeProbe) console.log("  Encode  : " + JSON.stringify(report.encodeProbe));
    if (report.decodeProbe) console.log("  Decode  : " + JSON.stringify(report.decodeProbe));
    if (report.stepProbe) console.log("  Step    : " + JSON.stringify(report.stepProbe));
    if (report.audioProbe) console.log("  Audio   : " + report.audioProbe.label + " -> " + JSON.stringify(report.audioProbe.telemetry));
  }
}

main();
