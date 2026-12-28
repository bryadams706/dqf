/* ============================================================================
 * @dqf/siso-bus (src/siso_bus.js) — Base (_) Router & Interface (|) Port Gate v2
 * Fractal Conjugate SISO Cartridge Registry, Frozen Port Dependency Injection,
 * Tick-3 (135 deg) Chain Breaker, Transitive-DAG Minimal Worker Compiler,
 * Bijective Pipeline Composer (DQF.pipe), and Multi-Cartridge Deck Mounter.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.
 * ============================================================================ */
(function initDqfSisoBusModule(root) {
  "use strict";

  function install_siso_bus(DQF) {
    var bricks = Object.create(null);
    var brickOrder = [];
    var dataPacks = Object.create(null);
    var dataOrder = [];
    var nativePacks = Object.create(null);
    var packOrder = [];
    var apps = Object.create(null);
    var appOrder = [];
    var installers = [install_siso_bus];

    // v2 Interface (|) Port Isolation Tables
    var portGraph = Object.create(null);      // id -> { hard: [...], opt: [...], explicit: bool }
    var portInstallers = Object.create(null); // id -> installerFn
    var facadeCache = Object.create(null);    // id -> frozen port facade
    var mountedCleanup = null;

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function freezeShallow(obj) {
      return Object.freeze ? Object.freeze(obj) : obj;
    }

    function unpackDocIfSealed(rawDoc) {
      if (!rawDoc || typeof rawDoc !== "object") return Object.create(null);
      if (rawDoc._dqfBundle === "LZ62v1" || ((rawDoc.v === 1 || rawDoc.v === 2) && rawDoc.t !== undefined)) {
        var bPort = bricks["wire.lz62_bundle"];
        if (bPort && bPort.ops && typeof bPort.ops.unpack === "function") {
          return bPort.ops.unpack(rawDoc).value || Object.create(null);
        }
      }
      return rawDoc;
    }

    // Canonical docs/DQF - Rosetta.txt section mapping across all 51 SISO bricks & 3 studio apps (Closures == 0)
    var ROSETTA_ENTITY_REFS = {
      "host.storage": ["KERNEL", "S23"],
      "host.clipboard": ["KERNEL"],
      "host.file_io": ["KERNEL"],
      "host.pcm_int24": ["KERNEL", "S20"],
      "host.mic_int16": ["KERNEL", "S20"],
      "host.entropy": ["KERNEL", "S17"],
      "dqf.sfx_cartridge": ["KERNEL", "L01", "S20"],
      "dqf.ambient_loop": ["KERNEL", "L02", "S17"],
      "ui.lens": ["KERNEL", "L02", "S38"],
      "z2.p0_quadrature": ["KERNEL", "L01", "L02", "L10"],
      "z2.p6_pell_unit": ["KERNEL", "L04", "L09", "L10"],
      "dqf.prng_weyl": ["KERNEL", "S17"],
      "zint.uleb128": ["KERNEL", "L04", "S23"],
      "dqf.nafrho": ["L01", "L02", "L10"],
      "dqf.l02_tape": ["L02", "L10", "L12", "S08", "S09", "S10", "S37", "S38"],
      "dqf.lattice_cover": ["L01", "L11", "S27"],
      "dqf.vec_expr": ["KERNEL", "L01", "L10"],
      "dqf.s20_damper": ["L12", "L10_EXT_QUAD4", "L12_EXT_4BAND", "S15", "S18", "S20", "S38"],
      "wire.lz62": ["KERNEL", "L02"],
      "wire.lz62_bundle": ["KERNEL", "S23", "S33"],
      "dqf.kinematic_lexicon": ["KERNEL", "L01", "L10"],
      "dqf.variation_gravity": ["KERNEL", "L01", "L12", "S17", "S23", "S38"],
      "dqf.bare_prose": ["KERNEL", "L01", "S17", "S20"],
      "dqf.kinematic_twin": ["KERNEL", "L01", "L02", "S20", "S23", "S38"],
      "dqf.domain_skin": ["KERNEL", "L01"],
      "wire.radix5_48": ["L10", "L12", "S23"],
      "wire.fermat_ecc48": ["KERNEL", "L04", "S23", "S35"],
      "dqf.q64_canvas": ["KERNEL", "L01", "S25"],
      "dqf.wire_ecc": ["KERNEL", "L12", "S23", "S33"],
      "dqf.csv_cartridge": ["KERNEL", "L01", "S23"],
      "dqf.problem_solver": ["KERNEL", "L01", "L10", "L12", "S20"],
      "dqf.agent_turn": ["KERNEL", "S20", "S38"],
      "wire.agent_0xdb": ["KERNEL", "S20", "S23"],
      "dqf.guitar_arranger": ["KERNEL", "L01", "L02", "S17"],
      "dqf.gravity_baseline": ["KERNEL", "L01", "S17", "S23"],
      "dqf.part_generators": ["KERNEL", "L02", "S17", "S38"],
      "dqf.interest_scanner": ["KERNEL", "L01", "L12", "S20"],
      "dqf.orbital_band_field": ["KERNEL", "L01", "L02", "L12"],
      "dqf.macro_song_form": ["KERNEL", "L01", "L12"],
      "dqf.full_band_kit": ["KERNEL", "L01", "L02", "S17", "S20", "S23"],
      "dqf.dsp_filter": ["KERNEL", "L01", "S20"],
      "dqf.distortion_cartridge": ["KERNEL", "L01", "S23"],
      "dqf.fx_rack": ["KERNEL", "L01", "S20", "S23"],
      "dqf.cymbal_cartridge": ["KERNEL", "L01", "S17", "S23"],
      "dqf.music_lattice": ["KERNEL", "L01", "L02", "S08", "S20"],
      "dqf.gravity_cartridge": ["KERNEL", "L01", "S20", "S23"],
      "dqf.genre_cartridge": ["KERNEL", "L01", "L02", "S17"],
      "dqf.chord_progression": ["L02", "L12", "S08", "S23"],
      "dqf.song_producer": ["KERNEL", "L01", "L02", "S20", "S38"],
      "dqf.orbital_song": ["KERNEL", "L01", "L02", "L12", "S20"],
      "dqf.midi_ji": ["KERNEL", "L02"],
      "dqf.riff_album": ["KERNEL", "S23"],
      "dqf.writers_room": ["KERNEL", "L01", "L02", "S17", "S23"],
      "dqf.style_harvester": ["KERNEL", "L01", "L02", "S23"],
      "dqf.music_core": ["KERNEL", "L01", "L02", "L10_EXT_QUAD4", "L12_EXT_4BAND", "S17", "S20"],
      "dqf.channel_interest": ["KERNEL", "L01", "L12", "S20", "S23"],
      "dqf.vocal_harmonics": ["KERNEL", "L01", "L02", "S20", "S23"],
      "dqf.acoustic_unplugged": ["KERNEL", "L01", "L02", "S20", "S23"],
      "dqf.chamber_rock_palette": ["KERNEL", "L01", "L02", "S20", "S23"],
      "dqf.harmony_solo": ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"],
      "dqf.lead_vocal": ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"],
      "dqf.guitar_waveguide": ["KERNEL", "L01", "L02", "S20", "S23"],
      "dqf.guitar_tab": ["KERNEL", "L01", "L02", "S23"],
      "dqf.vocal_coach": ["KERNEL", "L01", "L02", "L12", "S20", "S23"],
      "dqf.tone_forge": ["KERNEL", "L01", "L02", "S20", "S23"],
      "dqf.fourier_synth": ["KERNEL", "L01", "L04_EXT_PROTH_Z2", "S17", "S23", "S27", "S35", "S36"],
      "dqf.voice_foundry": ["KERNEL", "L01", "L12", "S17", "S20", "S36"],
      "dqf.rosetta_synth": ["KERNEL", "L01", "L02", "L04", "L10_EXT_QUAD4", "L12", "L12_EXT_4BAND", "S17", "S20", "S26", "S27", "S34", "S36", "S38"],
      "dqf.osc_rotor": ["KERNEL", "S27", "S36", "S38"],
      "dqf.env_s20": ["KERNEL", "L01", "L12_EXT_4BAND", "S19", "S20", "S38"],
      "dqf.air_s17": ["KERNEL", "S17"],
      "dqf.orbit_couple": ["KERNEL", "L01", "S17", "S21", "S26", "S27", "S33", "S34", "S36", "S38"],
      "dqf.galois_dac": ["KERNEL", "L01", "L10_EXT_QUAD4", "L12"],
      "dqf.orbital_wave_transducer": ["KERNEL", "L01", "S17", "S19", "S20", "S21", "S26", "S33", "S34", "S36", "S38"],
      "dqf.sub_transient_air": ["KERNEL", "L01", "S17"],
      "dqf.sub_periodic_attack": ["KERNEL", "L01", "S21", "S27", "S33", "S34", "S36", "S38"],
      "dqf.sub_periodic_sustain": ["KERNEL", "L01", "S21", "S27", "S33", "S34", "S36", "S38"],
      "dqf.sub_dual_decay": ["KERNEL", "L01", "S20", "S38"],
      "dqf.base_string": ["KERNEL", "L01", "S20", "S21", "S33", "S36", "S38"],
      "dqf.base_glottis": ["KERNEL", "L01", "S17", "S19", "S20", "S36", "S38"],
      "dqf.base_membrane": ["KERNEL", "L01", "S19", "S20", "S34", "S36", "S38"],
      "dqf.base_plate": ["KERNEL", "L01", "S17", "S20", "S26", "S34", "S36", "S38"],
      "dqf.poly_string_deck": ["KERNEL", "L01", "L12", "S20", "S21", "S31", "S33", "S36", "S38"],
      "dqf.vocal_tract_l2": ["KERNEL", "L01", "L12", "S17", "S19", "S20", "S36", "S38"],
      "dqf.drum_shell_snare_l2": ["KERNEL", "L01", "S17", "S19", "S20", "S34", "S36", "S38"],
      "dqf.bronze_cymbal_l2": ["KERNEL", "L01", "S17", "S20", "S26", "S34", "S36", "S38"],
      "dqf.l12_amp_cabinet": ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S20", "S36", "S38"],
      "dqf.s26_timber_room": ["KERNEL", "L01", "L10_EXT_QUAD4", "L12", "S20", "S26"],
      "dqf.s31_band_turnaround": ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S20", "S26", "S31", "S38"],
      "dqf.ref_amp": ["KERNEL", "L01", "L12", "S20", "S23"],
      "dqf.wasm_dsp_int24": ["KERNEL", "L01", "S20"],
      "dqf.prime_wire": ["L03", "L04", "L05", "L06", "L11", "L12", "L04_EXT_PROTH_Z2", "S09", "S10", "S11", "S16", "S23", "S26", "S34", "S35", "S37", "S39"],
      "dqf.feedback_seal": ["KERNEL", "S23"],
      "dqf.ui_q64_trig": ["KERNEL", "L01", "S25"],
      "dqf.page_cartridge": ["KERNEL", "L01", "S23"],
      "dqf.sieve_kitter": ["KERNEL", "L01", "L02", "L04", "L12_EXT_4BAND", "S08", "S20", "S23", "S28", "S32", "S38"],
      "pipe.pair_l02_radix5": ["KERNEL", "L02", "L10", "L12", "S23"],
      "app.rosetta_solver": ["KERNEL", "L01", "L02", "L12", "S08", "S20", "S38"],
      "app.music_lab": ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"],
      "app.ui_playground": ["KERNEL", "L01", "S20", "S23"],
      "app.studio_v4": ["KERNEL", "L01", "L04", "L12", "L12_EXT_4BAND", "S17", "S20", "S26", "S27", "S31", "S34", "S36", "S38"]
    };

    var ROSETTA_TOKEN_RE = /\b(?:KERNEL|L0[1-9]|L1[0-2]|L04_EXT_PROTH_Z2|L10_EXT_QUAD4|L12_EXT_4BAND|S0[89]|S[1-3][0-9])\b/g;

    function extractRosettaRefs(d, optEntityId) {
      var out = [];
      var seen = Object.create(null);
      function pushTok(tok) {
        var t = String(tok || "").trim().toUpperCase();
        if (!t || seen[t]) return;
        seen[t] = 1;
        out.push(t);
      }
      if (Array.isArray(d.rosettaRef)) {
        for (var i = 0; i < d.rosettaRef.length; i++) pushTok(d.rosettaRef[i]);
      } else if (typeof d.rosettaRef === "string" && d.rosettaRef) {
        var parts = d.rosettaRef.split(/[\s,|;]+/);
        for (var p = 0; p < parts.length; p++) pushTok(parts[p]);
      }
      if (typeof d.specRef === "string" && d.specRef) {
        var mList = d.specRef.match(ROSETTA_TOKEN_RE);
        if (mList) {
          for (var m = 0; m < mList.length; m++) pushTok(mList[m]);
        }
      }
      if (out.length === 0) {
        var defaults = optEntityId && ROSETTA_ENTITY_REFS[optEntityId];
        if (Array.isArray(defaults)) {
          for (var k = 0; k < defaults.length; k++) pushTok(defaults[k]);
        }
      }
      return out;
    }

    // Canonical Machine-Checked Cartridge Pin Keyways across all 66 SISO bricks (CLASS-35: 0 runtime DSP overhead)
    var BRICK_CANONICAL_PINS = {
      "host.storage": { in: "host_kv_frame", out: "host_kv_frame" },
      "host.clipboard": { in: "utf8_text", out: "utf8_text" },
      "host.file_io": { in: "file_blob_spec", out: "file_blob_spec" },
      "host.pcm_int24": { in: "pcm_int24_48k", out: "pcm_int24_48k" },
      "host.mic_int16": { in: "pcm_int16_48k", out: "pcm_int16_48k" },
      "host.entropy": { in: "u32_seed", out: "u32_seed" },
      "dqf.sfx_cartridge": { in: "xx1_spec", out: "xx1_code" },
      "dqf.ambient_loop": { in: "ambient_tick", out: "ambient_tick" },
      "ui.lens": { in: "lens_frame", out: "lens_frame" },
      "z2.p0_quadrature": { in: "z2_pair", out: "z2_pair" },
      "z2.p6_pell_unit": { in: "z2_pair", out: "z2_pair" },
      "dqf.prng_weyl": { in: "u32_seed", out: "u32_seed" },
      "zint.uleb128": { in: "zint_limbs", out: "u8_wire" },
      "dqf.nafrho": { in: "z2_pair", out: "nafrho_packet" },
      "dqf.l02_tape": { in: "z2_pair", out: "l02_ops" },
      "dqf.lattice_cover": { in: "lattice_query", out: "lattice_cover_set" },
      "dqf.vec_expr": { in: "vec_expr_str", out: "z2_pair" },
      "dqf.s20_damper": { in: "s20_frame", out: "s20_frame" },
      "wire.lz62": { in: "utf8_wire", out: "utf8_wire" },
      "wire.lz62_bundle": { in: "json_tree", out: "lz62_bundle" },
      "dqf.kinematic_lexicon": { in: "lex_descriptor", out: "u32_lex_word" },
      "dqf.variation_gravity": { in: "xx1_spec", out: "xx1_code" },
      "dqf.bare_prose": { in: "prose_spec", out: "z2_pair" },
      "dqf.kinematic_twin": { in: "xx1_spec", out: "xx1_code" },
      "dqf.domain_skin": { in: "skin_term_key", out: "utf8_text" },
      "wire.radix5_48": { in: "z2_pair", out: "utf8_wire" },
      "wire.fermat_ecc48": { in: "ecc48_frame_spec", out: "u8_wire6" },
      "dqf.q64_canvas": { in: "angle_u8", out: "angle_u8" },
      "dqf.wire_ecc": { in: "utf8_text", out: "u8_wire" },
      "dqf.csv_cartridge": { in: "csv_table", out: "utf8_text" },
      "dqf.problem_solver": { in: "solver_pins4", out: "z2_pair" },
      "dqf.agent_turn": { in: "agent_turn_frame", out: "agent_turn_frame" },
      "wire.agent_0xdb": { in: "agent_0xdb_spec", out: "utf8_wire" },
      "dqf.music_core": { in: "ratio_pair", out: "cents_tenths" },
      "dqf.guitar_arranger": { in: "xx1_spec", out: "xx1_code" },
      "dqf.gravity_baseline": { in: "xx1_spec", out: "xx1_code" },
      "dqf.part_generators": { in: "part_gen_frame", out: "part_gen_frame" },
      "dqf.channel_interest": { in: "xx1_spec", out: "xx1_code" },
      "dqf.interest_scanner": { in: "song_plan_v3", out: "interest_report" },
      "dqf.orbital_band_field": { in: "band_bar_frame", out: "band_bar_frame" },
      "dqf.macro_song_form": { in: "macro_form_spec", out: "macro_form_bars" },
      "dqf.full_band_kit": { in: "xx1_spec", out: "xx1_code" },
      "dqf.vocal_harmonics": { in: "xx1_spec", out: "xx1_code" },
      "dqf.acoustic_unplugged": { in: "xx1_spec", out: "xx1_code" },
      "dqf.chamber_rock_palette": { in: "xx1_spec", out: "xx1_code" },
      "dqf.harmony_solo": { in: "xx1_spec", out: "xx1_code" },
      "dqf.lead_vocal": { in: "xx1_spec", out: "xx1_code" },
      "dqf.guitar_waveguide": { in: "xx1_spec", out: "xx1_code" },
      "dqf.dsp_filter": { in: "dsp_svf_frame", out: "dsp_svf_frame" },
      "dqf.distortion_cartridge": { in: "xx1_spec", out: "xx1_code" },
      "dqf.fx_rack": { in: "xx1_spec", out: "xx1_code" },
      "dqf.cymbal_cartridge": { in: "xx1_spec", out: "xx1_code" },
      "dqf.music_lattice": { in: "z2_pair", out: "l02_orbit" },
      "dqf.gravity_cartridge": { in: "xx1_spec", out: "xx1_code" },
      "dqf.genre_cartridge": { in: "genre29_spec", out: "genre29_code" },
      "dqf.chord_progression": { in: "z2_or_cx1_spec", out: "chord_prog_or_cx1" },
      "dqf.song_producer": { in: "xx1_spec", out: "xx1_code" },
      "dqf.orbital_song": { in: "song_plan_spec", out: "song_plan_v3" },
      "dqf.midi_ji": { in: "midi_ji_spec", out: "u8_smf_bytes" },
      "dqf.riff_album": { in: "riff_album_obj", out: "utf8_json" },
      "dqf.guitar_tab": { in: "xx1_spec", out: "xx1_code" },
      "dqf.vocal_coach": { in: "xx1_spec", out: "xx1_code" },
      "dqf.tone_forge": { in: "xx1_spec", out: "xx1_code" },
      "dqf.fourier_synth": { in: "xx1_spec", out: "xx1_code" },
      "dqf.voice_foundry": { in: "xx1_spec", out: "xx1_code" },
      "dqf.rosetta_synth": { in: "xx1_spec", out: "xx1_code" },
      "dqf.osc_rotor": { in: "rotor_state_frame", out: "rotor_state_frame" },
      "dqf.env_s20": { in: "env_s20_frame", out: "env_s20_frame" },
      "dqf.air_s17": { in: "air_s17_frame", out: "air_s17_frame" },
      "dqf.orbit_couple": { in: "orbit_couple_state", out: "orbit_couple_state" },
      "dqf.galois_dac": { in: "z2_rail_bus", out: "pcm_int24_48k" },
      "dqf.orbital_wave_transducer": { in: "orbital_wave_state", out: "orbital_wave_state" },
      "dqf.sub_transient_air": { in: "transient_air_cmd", out: "pcm_rail_int24" },
      "dqf.sub_periodic_attack": { in: "periodic_attack_cmd", out: "z2_rail_bus" },
      "dqf.sub_periodic_sustain": { in: "periodic_sustain_cmd", out: "z2_rail_bus" },
      "dqf.sub_dual_decay": { in: "dual_decay_cmd", out: "z2_rail_bus" },
      "dqf.base_string": { in: "base_string_cmd", out: "clean_string_bus" },
      "dqf.base_glottis": { in: "base_glottis_cmd", out: "glottal_source_bus" },
      "dqf.base_membrane": { in: "base_membrane_cmd", out: "membrane_source_bus" },
      "dqf.base_plate": { in: "base_plate_cmd", out: "plate_source_bus" },
      "dqf.poly_string_deck": { in: "poly_string_cmd", out: "poly_string_bus" },
      "dqf.vocal_tract_l2": { in: "vocal_tract_cmd", out: "vocal_voice_bus" },
      "dqf.drum_shell_snare_l2": { in: "drum_shell_cmd", out: "drum_kit_voice_bus" },
      "dqf.bronze_cymbal_l2": { in: "bronze_cymbal_cmd", out: "cymbal_voice_bus" },
      "dqf.l12_amp_cabinet": { in: "l12_amp_cmd", out: "z2_rail_bus" },
      "dqf.s26_timber_room": { in: "s26_room_cmd", out: "z2_rail_bus" },
      "dqf.s31_band_turnaround": { in: "s31_turnaround_cmd", out: "z2_rail_bus" },
      "dqf.ref_amp": { in: "xx1_spec", out: "xx1_code" },
      "dqf.wasm_dsp_int24": { in: "fir128_spec", out: "pcm_int24_48k" },
      "dqf.writers_room": { in: "xx1_spec", out: "xx1_code" },
      "dqf.style_harvester": { in: "style_source", out: "style_rig_v1" },
      "dqf.prime_wire": { in: "prime_wire_spec", out: "u8_wire" },
      "dqf.feedback_seal": { in: "xx1_spec", out: "xx1_code" },
      "dqf.ui_q64_trig": { in: "angle_u8", out: "angle_u8" },
      "dqf.page_cartridge": { in: "xx1_spec", out: "xx1_code" },
      "dqf.sieve_kitter": { in: "xx1_spec", out: "xx1_code" },
      "pipe.pair_l02_radix5": { in: "z2_pair", out: "utf8_wire" }
    };

    var KEYED_CALLER_RE = /^(?:dqf|z2|zint|wire|host|ui|app|pipe|chain|loop|worker|tool|test|pack)\.[A-Za-z0-9_.-]+$/;

    function normalizePins(rawPins, optEntityId) {
      var defP = optEntityId && BRICK_CANONICAL_PINS[optEntityId] ? BRICK_CANONICAL_PINS[optEntityId] : null;
      var inTok = (rawPins && typeof rawPins.in === "string" && rawPins.in.trim())
        ? rawPins.in.trim()
        : (defP ? defP.in : "");
      var outTok = (rawPins && typeof rawPins.out === "string" && rawPins.out.trim())
        ? rawPins.out.trim()
        : (defP ? defP.out : "");
      if (!inTok && !outTok) return null;
      return freezeShallow({ in: inTok, out: outTok });
    }

    function assertKeyedSeam(upStage, downStage, seamLabel) {
      var upP = upStage && upStage.pins;
      var dnP = downStage && downStage.pins;
      if (!upP || !dnP || !upP.out || !dnP.in) return true;
      if (upP.out !== dnP.in) {
        throw new Error(
          "SISO Keyway Mismatch at " + String(seamLabel || "seam") + ": '" +
          String(upStage.id || "upstream") + "' emits [" + upP.out + "] into '" +
          String(downStage.id || "downstream") + "' expecting [" + dnP.in + "] (CLASS-35)."
        );
      }
      return true;
    }

    // Typed SISO Frame & Key-Whitelist Ingress Firewall (CLASS-35 / CLASS-37: rejects foreign instrument/bus keys at ingress)
    function assertFrameContract(brickId, frameObj, expectedTag, allowedKeys) {
      var bId = String(brickId || "dqf.brick");
      var expTag = String(expectedTag || "SISO_FRAME");
      if (!frameObj || typeof frameObj !== "object" || Array.isArray(frameObj)) {
        throw new TypeError("SISO Frame Ingress Fault at '" + bId + "': expected [" + expTag + "] object frame (CLASS-35).");
      }
      if (frameObj.frameTag !== undefined && frameObj.frameTag !== expTag) {
        throw new TypeError(
          "SISO Frame Tag Mismatch at '" + bId + "': expected [" + expTag + "], got [" + String(frameObj.frameTag) + "] (CLASS-35)."
        );
      }
      if (Array.isArray(allowedKeys)) {
        var fKeys = Object.keys(frameObj);
        for (var i = 0; i < fKeys.length; i++) {
          var k = fKeys[i];
          if (k === "frameTag") continue;
          if (allowedKeys.indexOf(k) < 0) {
            throw new TypeError(
              "SISO Ingress Firewall at '" + bId + "': rejected foreign key '" + k + "' outside [" + expTag + "] schema (CLASS-35)."
            );
          }
        }
      }
      return frameObj;
    }

    function isSafeNonNegZeroInt(v) {
      return typeof v === "number" && Number.isSafeInteger(v) && !Object.is(v, -0);
    }

    function isTypedIntegerView(v) {
      if (!v || typeof ArrayBuffer === "undefined" || !ArrayBuffer.isView(v)) return false;
      if (typeof Float32Array !== "undefined" && v instanceof Float32Array) return false;
      if (typeof Float64Array !== "undefined" && v instanceof Float64Array) return false;
      return typeof v.length === "number";
    }

    // Strict Orbital SISO Ingress Schema & Integer Domain Gate (CLASS-35 / CLASS-39: 0 silent clampInt coercion)
    function assertOrbitalPort(brickId, frameObj, expectedTag, fieldSpecs) {
      var bId = String(brickId || "dqf.brick");
      var allowedKeys = (fieldSpecs && typeof fieldSpecs === "object") ? Object.keys(fieldSpecs) : null;
      assertFrameContract(bId, frameObj, expectedTag, allowedKeys);
      if (!fieldSpecs || typeof fieldSpecs !== "object") return frameObj;
      for (var i = 0; i < allowedKeys.length; i++) {
        var key = allowedKeys[i];
        var spec = fieldSpecs[key];
        if (!spec || typeof spec !== "object") continue;
        var val = frameObj[key];
        if (val === undefined) {
          if (spec.required) {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': missing required field '" + key + "' (CLASS-39)."
            );
          }
          continue;
        }
        var kind = spec.kind || "int";
        if (kind === "int") {
          if (!isSafeNonNegZeroInt(val)) {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': field '" + key + "' must be a safe non-(-0) integer, got " +
              (Object.is(val, -0) ? "-0" : String(val)) + " (CLASS-39)."
            );
          }
          if (spec.min !== undefined && val < spec.min) {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': field '" + key + "'=" + val +
              " below domain [" + spec.min + ".." + (spec.max === undefined ? "inf" : spec.max) + "] (CLASS-39)."
            );
          }
          if (spec.max !== undefined && val > spec.max) {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': field '" + key + "'=" + val +
              " above domain [" + (spec.min === undefined ? "-inf" : spec.min) + ".." + spec.max + "] (CLASS-39)."
            );
          }
          if (Array.isArray(spec.values) && spec.values.indexOf(val) < 0) {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': field '" + key + "'=" + val +
              " outside allowed set [" + spec.values.join(",") + "] (CLASS-39)."
            );
          }
        } else if (kind === "unity4") {
          var isVec4 = (Array.isArray(val) || isTypedIntegerView(val)) && val.length === 4;
          if (!isVec4) {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': field '" + key + "' must be a 4-tap L01 unity tuple (CLASS-39)."
            );
          }
          var sum4 = 0;
          for (var u = 0; u < 4; u++) {
            var tap = val[u];
            if (!isSafeNonNegZeroInt(tap) || tap < 0 || tap > 10000) {
              throw new RangeError(
                "SISO Orbital Port Gate at '" + bId + "': unity tap " + u + " in '" + key + "' invalid (" + String(tap) + ") (CLASS-39)."
              );
            }
            sum4 += tap;
          }
          if (sum4 !== 10000) {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': '" + key + "' sum=" + sum4 + " !== 10000 bps [KERNEL] unity (CLASS-39)."
            );
          }
        } else if (kind === "intVec") {
          if (isTypedIntegerView(val)) {
            if (spec.minLen !== undefined && val.length < spec.minLen) {
              throw new RangeError("SISO Orbital Port Gate at '" + bId + "': '" + key + "' length < " + spec.minLen + " (CLASS-39).");
            }
            if (spec.maxLen !== undefined && val.length > spec.maxLen) {
              throw new RangeError("SISO Orbital Port Gate at '" + bId + "': '" + key + "' length > " + spec.maxLen + " (CLASS-39).");
            }
            if (spec.strideMod && (val.length % spec.strideMod) !== 0) {
              throw new RangeError("SISO Orbital Port Gate at '" + bId + "': '" + key + "' length must be multiple of " + spec.strideMod + " (CLASS-39).");
            }
            if (spec.elemMin !== undefined || spec.elemMax !== undefined) {
              for (var ti = 0; ti < val.length; ti++) {
                var tv = val[ti];
                if ((spec.elemMin !== undefined && tv < spec.elemMin) || (spec.elemMax !== undefined && tv > spec.elemMax)) {
                  throw new RangeError("SISO Orbital Port Gate at '" + bId + "': '" + key + "[" + ti + "]'=" + tv + " out of domain (CLASS-39).");
                }
              }
            }
          } else if (Array.isArray(val)) {
            if (spec.minLen !== undefined && val.length < spec.minLen) {
              throw new RangeError("SISO Orbital Port Gate at '" + bId + "': '" + key + "' length < " + spec.minLen + " (CLASS-39).");
            }
            if (spec.maxLen !== undefined && val.length > spec.maxLen) {
              throw new RangeError("SISO Orbital Port Gate at '" + bId + "': '" + key + "' length > " + spec.maxLen + " (CLASS-39).");
            }
            if (spec.strideMod && (val.length % spec.strideMod) !== 0) {
              throw new RangeError("SISO Orbital Port Gate at '" + bId + "': '" + key + "' length must be multiple of " + spec.strideMod + " (CLASS-39).");
            }
            for (var ai = 0; ai < val.length; ai++) {
              var av = val[ai];
              if (!isSafeNonNegZeroInt(av)) {
                throw new RangeError(
                  "SISO Orbital Port Gate at '" + bId + "': '" + key + "[" + ai + "]' must be a safe non-(-0) integer (CLASS-39)."
                );
              }
              if ((spec.elemMin !== undefined && av < spec.elemMin) || (spec.elemMax !== undefined && av > spec.elemMax)) {
                throw new RangeError(
                  "SISO Orbital Port Gate at '" + bId + "': '" + key + "[" + ai + "]'=" + av + " out of domain (CLASS-39)."
                );
              }
            }
          } else {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': field '" + key + "' must be an integer vector (Int32Array/Array) (CLASS-39)."
            );
          }
        } else if (kind === "frame") {
          if (!val || typeof val !== "object" || Array.isArray(val)) {
            throw new RangeError(
              "SISO Orbital Port Gate at '" + bId + "': field '" + key + "' must be a frame object (CLASS-39)."
            );
          }
        }
      }
      return frameObj;
    }

    function assertValidCallerId(callerId) {
      if (typeof callerId !== "string") {
        throw new Error("SISO Keyed Caller Fault: bindPort requires an explicit namespaced callerId string (CLASS-35).");
      }
      var c = callerId.trim();
      if (!c || c === "dqf.anonymous") {
        throw new Error("SISO Keyed Caller Fault: anonymous callerId '" + callerId + "' is forbidden (CLASS-35).");
      }
      if (bricks[c] || apps[c] || portGraph[c] || KEYED_CALLER_RE.test(c)) {
        return c;
      }
      throw new Error("SISO Keyed Caller Fault: unauthenticated non-namespaced callerId '" + c + "' rejected (CLASS-35).");
    }

    var EXCLUSIVE_WIRING_ROLES = {
      cabinet_ir: 1,
      console_eq: 1,
      bus_comp: 1,
      master_limiter: 1,
      dc_output_block: 1,
      ecc_frame_seal: 1
    };

    function normalizeWiringSpec(rawW) {
      if (!rawW || typeof rawW !== "object") return null;
      var buses = [];
      if (Array.isArray(rawW.buses)) {
        for (var b = 0; b < rawW.buses.length; b++) {
          var rb = rawW.buses[b];
          if (!rb || typeof rb !== "object") continue;
          var bPorts = [];
          if (Array.isArray(rb.ports)) {
            for (var bp = 0; bp < rb.ports.length; bp++) {
              if (rb.ports[bp]) bPorts.push(String(rb.ports[bp]));
            }
          }
          buses.push(freezeShallow({
            ch: typeof rb.ch === "number" ? cleanZero(Math.trunc(rb.ch)) : (b + 1),
            bit: typeof rb.bit === "number" ? cleanZero(Math.trunc(rb.bit)) : (1 << b),
            id: String(rb.id || ("ch" + (b + 1))),
            label: String(rb.label || rb.id || ("Ch " + (b + 1))),
            ports: freezeShallow(bPorts),
            role: String(rb.role || "")
          }));
        }
      }
      var chains = [];
      if (Array.isArray(rawW.chains)) {
        for (var c = 0; c < rawW.chains.length; c++) {
          var rc = rawW.chains[c];
          if (!rc || typeof rc !== "object") continue;
          var fRoles = [];
          if (Array.isArray(rc.forbidRoles)) {
            for (var fr = 0; fr < rc.forbidRoles.length; fr++) {
              if (rc.forbidRoles[fr]) fRoles.push(String(rc.forbidRoles[fr]));
            }
          }
          var stages = [];
          if (Array.isArray(rc.stages)) {
            for (var s = 0; s < rc.stages.length; s++) {
              var rs = rc.stages[s];
              if (!rs || typeof rs !== "object") continue;
              var sRole = String(rs.role || "transform");
              var oRoles = [];
              if (Array.isArray(rs.ownsRoles)) {
                for (var orIdx = 0; orIdx < rs.ownsRoles.length; orIdx++) {
                  if (rs.ownsRoles[orIdx]) oRoles.push(String(rs.ownsRoles[orIdx]));
                }
              }
              stages.push(freezeShallow({
                id: String(rs.id || ("s" + (s + 1))),
                role: sRole,
                ownsRoles: freezeShallow(oRoles),
                port: String(rs.port || ""),
                optionalPort: rs.optionalPort ? 1 : 0,
                exclusive: (rs.exclusive || EXCLUSIVE_WIRING_ROLES[sRole]) ? 1 : 0,
                attenuated: rs.attenuated ? 1 : 0,
                inPin: typeof rs.inPin === "string" ? rs.inPin.trim() : "",
                outPin: typeof rs.outPin === "string" ? rs.outPin.trim() : "",
                notes: String(rs.notes || "")
              }));
            }
          }
          chains.push(freezeShallow({
            id: String(rc.id || ("chain_" + (c + 1))),
            label: String(rc.label || rc.id || ("Chain " + (c + 1))),
            domain: String(rc.domain || "int32"),
            forbidRoles: freezeShallow(fRoles),
            stages: freezeShallow(stages)
          }));
        }
      }
      var owners = [];
      if (Array.isArray(rawW.stateOwners)) {
        for (var o = 0; o < rawW.stateOwners.length; o++) {
          var ro = rawW.stateOwners[o];
          if (!ro || typeof ro !== "object") continue;
          owners.push(freezeShallow({
            key: String(ro.key || ""),
            owner: String(ro.owner || ""),
            port: String(ro.port || ""),
            optionalPort: ro.optionalPort ? 1 : 0,
            syncSeam: String(ro.syncSeam || "")
          }));
        }
      }
      var patchPorts = [];
      if (Array.isArray(rawW.patchPorts)) {
        for (var p = 0; p < rawW.patchPorts.length; p++) {
          var rp = rawW.patchPorts[p];
          if (!rp || typeof rp !== "object") continue;
          patchPorts.push(freezeShallow({
            prefix: String(rp.prefix || ""),
            port: String(rp.port || ""),
            optionalPort: rp.optionalPort ? 1 : 0,
            urlHash: rp.urlHash === 0 ? 0 : 1,
            resetDatum: rp.resetDatum === 0 ? 0 : 1
          }));
        }
      }
      return freezeShallow({
        buses: freezeShallow(buses),
        chains: freezeShallow(chains),
        stateOwners: freezeShallow(owners),
        patchPorts: freezeShallow(patchPorts)
      });
    }

    function normalizeDoc(rawDoc, optEntityId) {
      var d = unpackDocIfSealed(rawDoc);
      var gArr = [];
      if (Array.isArray(d.guards)) {
        for (var i = 0; i < d.guards.length; i++) {
          if (d.guards[i]) gArr.push(String(d.guards[i]));
        }
      }
      var rArr = extractRosettaRefs(d, optEntityId);
      var rawSpecRef = typeof d.specRef === "string" ? d.specRef : "";
      var finalSpecRef = rawSpecRef;
      if (rArr.length > 0) {
        var rosTag = "Rosetta:" + rArr.join(",");
        if (!rawSpecRef) {
          finalSpecRef = rosTag;
        } else if (rawSpecRef.indexOf("Rosetta:") === -1) {
          finalSpecRef = rawSpecRef + " | " + rosTag;
        }
      }
      return freezeShallow({
        title: typeof d.title === "string" ? d.title : "",
        short: typeof d.short === "string" ? d.short : "",
        summary: typeof d.summary === "string" ? d.summary : "",
        in: typeof d.in === "string" ? d.in : "",
        out: typeof d.out === "string" ? d.out : "",
        l1: typeof d.l1 === "string" ? d.l1 : "",
        l2: typeof d.l2 === "string" ? d.l2 : "",
        eq: typeof d.eq === "string" ? d.eq : "",
        l3: (typeof d.l3 === "string" || Array.isArray(d.l3)) ? d.l3 : "",
        patch: (d.patch && typeof d.patch === "object") ? d.patch : null,
        wiring: (d.wiring && typeof d.wiring === "object") ? normalizeWiringSpec(d.wiring) : null,
        skinHints: (d.skinHints && typeof d.skinHints === "object") ? d.skinHints : null,
        specRef: finalSpecRef,
        rosettaRef: freezeShallow(rArr),
        guards: freezeShallow(gArr)
      });
    }

    function deepEq(a, b) {
      if (a === b) return true;
      if (!a || !b) return false;
      if (typeof a.eq === "function") return Boolean(a.eq(b));
      if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i++) if (!deepEq(a[i], b[i])) return false;
        return true;
      }
      if (ArrayBuffer.isView(a) && ArrayBuffer.isView(b)) {
        if (a.length !== b.length) return false;
        for (var j = 0; j < a.length; j++) if (a[j] !== b[j]) return false;
        return true;
      }
      return JSON.stringify(a) === JSON.stringify(b);
    }

    // Validates Bijective Codec ({ id, encode, decode, verify }) or Reversible Stepper ({ id, stepFwd, stepRev, verify })
    function assertSisoBrick(brick) {
      if (!brick || typeof brick.id !== "string" || !brick.id) {
        throw new Error("SISO brick missing string 'id'.");
      }
      var isCodec = (typeof brick.encode === "function" && typeof brick.decode === "function");
      var isStepper = (typeof brick.stepFwd === "function" && typeof brick.stepRev === "function");
      if (!isCodec && !isStepper) {
        throw new Error("SISO brick '" + brick.id + "' must expose (encode & decode) or (stepFwd & stepRev).");
      }
      if (typeof brick.verify !== "function") {
        throw new Error("SISO brick '" + brick.id + "' must expose deterministic verify().");
      }
      if (typeof brick.datum !== "function") {
        brick.datum = function () { return [0, 0]; };
      }
      return brick;
    }

    function makeFrozenPortFacade(brick) {
      if (facadeCache[brick.id]) return facadeCache[brick.id];
      var isCodec = (typeof brick.encode === "function" && typeof brick.decode === "function");
      var isStepper = (typeof brick.stepFwd === "function" && typeof brick.stepRev === "function");
      var rawOps = (brick.ops && typeof brick.ops === "object") ? brick.ops : Object.create(null);
      var opsCopy = Object.create(null);
      var opKeys = Object.keys(rawOps);
      for (var i = 0; i < opKeys.length; i++) {
        opsCopy[opKeys[i]] = rawOps[opKeys[i]];
      }
      var resolvedPins = normalizePins(brick.pins, brick.id);
      if (resolvedPins && !brick.pins) brick.pins = resolvedPins;
      var facade = freezeShallow({
        id: brick.id,
        kind: isCodec && isStepper ? "duplex" : (isCodec ? "codec" : "stepper"),
        pins: resolvedPins,
        datum: typeof brick.datum === "function" ? brick.datum : function () { return [0, 0]; },
        encode: isCodec ? brick.encode : null,
        decode: isCodec ? brick.decode : null,
        stepFwd: isStepper ? brick.stepFwd : null,
        stepRev: isStepper ? brick.stepRev : null,
        ops: freezeShallow(opsCopy),
        doc: normalizeDoc(brick.doc, brick.id),
        uiSpec: (brick.uiSpec && typeof brick.uiSpec === "object") ? brick.uiSpec : null,
        verify: brick.verify
      });
      facadeCache[brick.id] = facade;
      return facade;
    }

    function recordBrickMeta(brick, optInstallerFn, isExplicit) {
      delete facadeCache[brick.id];
      if (typeof optInstallerFn === "function") {
        portInstallers[brick.id] = optInstallerFn;
      }
      if (!portGraph[brick.id] || isExplicit || Array.isArray(brick.requires) || Array.isArray(brick.optional)) {
        portGraph[brick.id] = {
          hard: Array.isArray(brick.requires) ? brick.requires.slice() : [],
          opt: Array.isArray(brick.optional) ? brick.optional.slice() : [],
          explicit: Boolean(isExplicit || Array.isArray(brick.requires) || Array.isArray(brick.optional))
        };
      }
    }

    function applyPatchPortFirewall(brick) {
      if (!brick || brick._xx1FirewallApplied) return;
      var normD = brick.doc ? normalizeDoc(brick.doc, brick.id) : null;
      var pSpec = normD && normD.patch;
      if (!pSpec || typeof pSpec.prefix !== "string" || !pSpec.prefix) return;
      if (!Number.isSafeInteger(pSpec.base) || !Number.isSafeInteger(pSpec.span) || pSpec.span <= 0) return;
      var pPrefix = pSpec.prefix.trim().toUpperCase();
      var pBase = pSpec.base;
      var pSpan = pSpec.span;
      var pMax = pBase + pSpan - 1;

      if (typeof brick.encode === "function") {
        var origEnc = brick.encode;
        brick.encode = function (arg0) {
          if (typeof arg0 === "number") {
            if (!isSafeNonNegZeroInt(arg0) || arg0 < pBase || arg0 > pMax) {
              throw new RangeError(
                brick.id + ".encode (" + pPrefix + "): integer code " + (Object.is(arg0, -0) ? "-0" : String(arg0)) +
                " outside keyway [" + pBase + ".." + pMax + "] or non-integer (CLASS-35/39)."
              );
            }
          }
          return origEnc.apply(this, arguments);
        };
      }
      if (typeof brick.decode === "function") {
        var origDec = brick.decode;
        brick.decode = function (arg0) {
          if (typeof arg0 === "number") {
            if (!isSafeNonNegZeroInt(arg0) || arg0 < pBase || arg0 > pMax) {
              throw new RangeError(
                brick.id + ".decode (" + pPrefix + "): integer code " + (Object.is(arg0, -0) ? "-0" : String(arg0)) +
                " outside keyway [" + pBase + ".." + pMax + "] or non-integer (CLASS-35/39)."
              );
            }
          } else if (typeof arg0 === "string") {
            var cleanD = arg0.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
            if (cleanD.length > 8 && cleanD.slice(0, pPrefix.length) !== pPrefix) {
              throw new RangeError(
                brick.id + ".decode (" + pPrefix + "): foreign patch prefix in '" + arg0 + "' (CLASS-35)."
              );
            }
          }
          return origDec.apply(this, arguments);
        };
      }
      if (brick.ops && typeof brick.ops === "object") {
        var healKeys = ["unpackAndHealPatchHex", "unpackAndHealStyleHex", "healVx1Hex"];
        for (var hi = 0; hi < healKeys.length; hi++) {
          var hk = healKeys[hi];
          if (typeof brick.ops[hk] === "function") {
            (function wrapHeal(fnName, origHeal) {
              brick.ops[fnName] = function (hexArg) {
                if (typeof hexArg === "string") {
                  var cleanH = hexArg.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
                  if (cleanH.length > 8 && cleanH.slice(0, pPrefix.length) !== pPrefix) {
                    throw new RangeError(
                      brick.id + "." + fnName + ": expected prefix " + pPrefix + ", got '" + hexArg + "' (CLASS-35)."
                    );
                  }
                }
                return origHeal.apply(this, arguments);
              };
            })(hk, brick.ops[hk]);
          }
        }
      }
      brick._xx1FirewallApplied = true;
    }

    function registerBrick(brick, optInstallerFn, optRequires) {
      if (Array.isArray(optRequires) && !Array.isArray(brick.requires)) {
        brick.requires = optRequires.slice();
      }
      assertSisoBrick(brick);
      applyPatchPortFirewall(brick);
      var bPins = normalizePins(brick.pins, brick.id);
      if (bPins) brick.pins = bPins;
      if (!bricks[brick.id]) brickOrder.push(brick.id);
      bricks[brick.id] = brick;
      recordBrickMeta(brick, optInstallerFn, false);
      if (typeof optInstallerFn === "function" && installers.indexOf(optInstallerFn) < 0) {
        installers.push(optInstallerFn);
      }
      return brick;
    }

    function bindPort(callerId, targetId, isOptional) {
      var caller = assertValidCallerId(callerId);
      if (!portGraph[caller]) {
        portGraph[caller] = { hard: [], opt: [], explicit: true };
      }
      var list = isOptional ? portGraph[caller].opt : portGraph[caller].hard;
      if (list.indexOf(targetId) < 0) list.push(targetId);
      var target = bricks[targetId];
      if (!target) {
        if (isOptional) return null;
        throw new Error("SISO Interface Fault: '" + caller + "' missing required port '" + targetId + "'.");
      }
      return makeFrozenPortFacade(target);
    }

    // Strict SISO Brick Factory: injects ONLY declared `requires` & epoch-cached `optional` frozen facades
    function defineBrick(spec, optInstallerFn) {
      if (!spec || typeof spec.id !== "string" || !spec.id) {
        throw new Error("DQF.defineBrick requires a non-empty string 'id'.");
      }
      var hardList = Array.isArray(spec.requires) ? spec.requires.slice() : [];
      var optList = Array.isArray(spec.optional) ? spec.optional.slice() : [];
      portGraph[spec.id] = { hard: hardList.slice(), opt: optList.slice(), explicit: true };

      var ports = Object.create(null);
      for (var i = 0; i < hardList.length; i++) {
        ports[hardList[i]] = bindPort(spec.id, hardList[i], false);
      }

      // 1-slot integer epoch cache for O(1) optional port resolution (handles z2_alu -> zint_wasm boot order & D53)
      var optCache = Object.create(null);
      var cachedEpoch = -1;
      ports.optional = function (optId) {
        if (optList.indexOf(optId) < 0) {
          throw new Error("SISO Interface Fault: '" + spec.id + "' did not declare optional port '" + optId + "'.");
        }
        if (cachedEpoch !== brickOrder.length) {
          optCache = Object.create(null);
          cachedEpoch = brickOrder.length;
        }
        if (optCache[optId] !== undefined) return optCache[optId];
        var resolved = bricks[optId] ? makeFrozenPortFacade(bricks[optId]) : null;
        optCache[optId] = resolved;
        return resolved;
      };

      var built = typeof spec.create === "function" ? spec.create(ports) : spec;
      built.id = spec.id;
      built.requires = hardList;
      built.optional = optList;
      if (spec.doc && !built.doc) {
        built.doc = spec.doc;
      }
      if (spec.uiSpec && !built.uiSpec) {
        built.uiSpec = spec.uiSpec;
      }
      if (spec.pins && !built.pins) {
        built.pins = spec.pins;
      }
      var normBuiltPins = normalizePins(built.pins, spec.id);
      if (normBuiltPins) built.pins = normBuiltPins;
      if (typeof spec.datum === "function" && typeof built.datum !== "function") {
        built.datum = spec.datum;
      }
      recordBrickMeta(built, optInstallerFn, true);
      var registered = registerBrick(built, optInstallerFn);
      if (typeof spec.legacyAlias === "string" && spec.legacyAlias) {
        DQF[spec.legacyAlias] = typeof spec.legacyTarget === "object" && spec.legacyTarget !== null
          ? spec.legacyTarget
          : registered;
      }
      return registered;
    }

    function setLegacyAlias(aliasName, valueObj) {
      if (typeof aliasName === "string" && aliasName) {
        DQF[aliasName] = valueObj;
      }
      return valueObj;
    }

    function useInstaller(installerFn) {
      if (typeof installerFn !== "function") throw new Error("Expected brick installer function.");
      if (installers.indexOf(installerFn) < 0) installers.push(installerFn);
      installerFn(DQF);
      return DQF;
    }

    // Fractal SISO Pipeline Composer: chains [s_0, s_1, ..., s_{k-1}] into a single Bijective SISO Brick!
    function pipe(pipeId, stages, eqFn) {
      if (!Array.isArray(stages) || stages.length === 0) {
        throw new Error("DQF.pipe('" + pipeId + "') requires >= 1 SISO stages.");
      }
      for (var i = 0; i < stages.length; i++) {
        var st = stages[i];
        if (!st || typeof st.encode !== "function" || typeof st.decode !== "function") {
          throw new Error("DQF.pipe('" + pipeId + "') stage " + i + " must expose encode() & decode().");
        }
        if (i > 0) {
          assertKeyedSeam(stages[i - 1], st, "DQF.pipe('" + pipeId + "')[" + (i - 1) + "->" + i + "]");
        }
      }
      var cmpEq = eqFn || deepEq;

      function encode(input) {
        var cur = input;
        for (var k = 0; k < stages.length; k++) cur = stages[k].encode(cur);
        return cur;
      }

      function decode(wire) {
        var cur = wire;
        for (var k = stages.length - 1; k >= 0; k--) cur = stages[k].decode(cur);
        return cur;
      }

      function trace(input) {
        var fwdStates = [input];
        var cur = input;
        for (var k = 0; k < stages.length; k++) {
          cur = stages[k].encode(cur);
          fwdStates.push(cur);
        }
        var revCur = cur;
        var seams = [];
        var brokenStage = null;
        for (var r = stages.length - 1; r >= 0; r--) {
          var afterEncode = revCur;
          revCur = stages[r].decode(afterEncode);
          var expectedBefore = fwdStates[r];
          var ok = cmpEq(revCur, expectedBefore);
          if (!ok && brokenStage === null) brokenStage = stages[r].id || ("stage_" + r);
          seams.unshift({
            index: r,
            stageId: stages[r].id || ("stage_" + r),
            ok: ok,
            input: expectedBefore,
            encoded: afterEncode,
            decoded: revCur
          });
        }
        return {
          pipeId: pipeId,
          ok: brokenStage === null,
          brokenStage: brokenStage,
          output: fwdStates[fwdStates.length - 1],
          recovered: revCur,
          seams: seams
        };
      }

      function verify(sampleInputs) {
        for (var k = 0; k < stages.length; k++) {
          if (typeof stages[k].verify === "function" && !stages[k].verify()) {
            return false;
          }
        }
        if (Array.isArray(sampleInputs)) {
          for (var s = 0; s < sampleInputs.length; s++) {
            var tr = trace(sampleInputs[s]);
            if (!tr.ok) return false;
          }
        }
        return true;
      }

      var stageNames = [];
      for (var sn = 0; sn < stages.length; sn++) stageNames.push(stages[sn].id || ("stage_" + sn));
      var firstDoc = normalizeDoc(stages[0].doc);
      var lastDoc = normalizeDoc(stages[stages.length - 1].doc);
      var firstPins = stages[0].pins || normalizePins(null, stages[0].id);
      var lastPins = stages[stages.length - 1].pins || normalizePins(null, stages[stages.length - 1].id);
      var pipePins = (firstPins && lastPins && firstPins.in && lastPins.out)
        ? freezeShallow({ in: firstPins.in, out: lastPins.out })
        : null;
      return assertSisoBrick({
        id: pipeId,
        pins: pipePins,
        doc: {
          summary: "Composite SISO codec pipeline (" + stageNames.join(" -> ") + ").",
          in: firstDoc.in || "stage_0 input",
          out: lastDoc.out || "final wire output",
          guards: ["Verify bijective stage-by-stage decode(encode(x)) === x across all composed stages."]
        },
        stages: stages.slice(),
        encode: encode,
        decode: decode,
        trace: trace,
        verify: verify
      });
    }

    // Tick-3 (135 deg) Guarded Port Chain Composer (supports Codec pipes AND Dual-Mode Steppers)
    function chainPorts(chainId, portIds, opts) {
      var cfg = opts || {};
      if (!Array.isArray(portIds) || portIds.length === 0) {
        throw new Error("DQF.chainPorts('" + chainId + "') requires >= 1 port id.");
      }
      if (!cfg.commitAnchor && portIds.length > 3) {
        throw new RangeError("Tick-3 (135 deg) SISO Breaker: '" + chainId + "' exceeds 3 unanchored hops (" + portIds.length + ").");
      }
      var stages = [];
      var allCodec = true;
      var allStepper = true;
      for (var i = 0; i < portIds.length; i++) {
        var st = bindPort(chainId, portIds[i], false);
        stages.push(st);
        if (!st.encode || !st.decode) allCodec = false;
        if (!st.stepFwd || !st.stepRev) allStepper = false;
      }
      if (allCodec && cfg.mode !== "stepper") {
        return pipe(chainId, stages, cfg.eqFn);
      }
      if (!allStepper) {
        throw new Error("DQF.chainPorts('" + chainId + "') mixes incompatible codec and stepper ports.");
      }
      for (var si = 1; si < stages.length; si++) {
        assertKeyedSeam(stages[si - 1], stages[si], "DQF.chainPorts('" + chainId + "')[" + (si - 1) + "->" + si + "]");
      }
      var chainPins = (stages[0].pins && stages[stages.length - 1].pins)
        ? freezeShallow({ in: stages[0].pins.in, out: stages[stages.length - 1].pins.out })
        : null;
      var stepperChain = {
        id: chainId,
        pins: chainPins,
        doc: {
          summary: "Guarded Tick-3 (135 deg) SISO stepper chain (" + portIds.join(" -> ") + ").",
          in: stages[0].doc.in || "seed state",
          out: "{ state, receipt } reversible bundle",
          guards: ["Enforce Tick-3 (135 deg) <= 3 unanchored hops unless commitAnchor is explicitly set."]
        },
        stages: stages.slice(),
        datum: stages[0].datum,
        stepFwd: function (seed) {
          var cur = seed;
          var receipts = [];
          for (var k = 0; k < stages.length; k++) {
            var out = stages[k].stepFwd(cur);
            if (out && typeof out === "object" && out.receipt !== undefined && out.state !== undefined) {
              receipts.push({ mode: "receipt", receipt: out.receipt });
              cur = out.state;
            } else {
              receipts.push({ mode: "symmetric" });
              cur = out;
            }
          }
          return { state: cur, receipt: receipts };
        },
        stepRev: function (bundle) {
          var cur = bundle && bundle.state !== undefined ? bundle.state : bundle;
          var receipts = (bundle && Array.isArray(bundle.receipt)) ? bundle.receipt : [];
          for (var r = stages.length - 1; r >= 0; r--) {
            var rc = receipts[r];
            cur = (rc && rc.mode === "receipt")
              ? stages[r].stepRev({ state: cur, receipt: rc.receipt })
              : stages[r].stepRev(cur);
          }
          return cur;
        },
        verify: function () {
          for (var k = 0; k < stages.length; k++) {
            if (!stages[k].verify()) return false;
          }
          return true;
        }
      };
      return assertSisoBrick(stepperChain);
    }

    // Rosetta [S20] + [L12_EXT_4BAND] + [S38] Closed-Loop Duplex Plant-Damper Combinator (CLASS-21 state-coupled delta receipts)
    function duplexLoop(loopId, specIn) {
      var cfg = specIn || {};
      var id = String(loopId || "").trim();
      if (!id) throw new Error("DQF.duplexLoop requires a non-empty loopId.");
      var plantId = String(cfg.plantPortId || cfg.plant || "").trim();
      var damperId = String(cfg.damperPortId || cfg.damper || "dqf.s20_damper").trim();
      if (!plantId) throw new Error("DQF.duplexLoop('" + id + "') requires plantPortId.");
      var plantPort = bindPort(id, plantId, false);
      var damperPort = bindPort(id, damperId, false);
      if (!plantPort.stepFwd || !plantPort.stepRev) {
        throw new Error("DQF.duplexLoop('" + id + "') plant '" + plantId + "' must expose stepFwd() & stepRev().");
      }
      if (!damperPort.stepFwd || !damperPort.stepRev) {
        throw new Error("DQF.duplexLoop('" + id + "') damper '" + damperId + "' must expose stepFwd() & stepRev().");
      }
      var maxAmp = Math.max(1, Math.min(20, Math.trunc(cfg.maxAmp || 20)));
      // S20 peak steady-state |DC_a| at maxAmp == 20 is 4,497,540 (int24 bounded); scale linearly for sub-20 caps
      var satCapA = Math.max(1, Math.trunc((4497540 * maxAmp) / 20));
      var customAmpFn = typeof cfg.ampFromState === "function" ? cfg.ampFromState : null;

      function defaultAmpProject(plantSt) {
        var raw = 0;
        if (typeof plantSt === "number") raw = plantSt;
        else if (Array.isArray(plantSt) && plantSt.length > 0) raw = Number(plantSt[0]) || 0;
        else if (plantSt && typeof plantSt === "object") {
          raw = Number(plantSt.amp !== undefined ? plantSt.amp : (plantSt.load !== undefined ? plantSt.load : 0)) || 0;
        }
        var t = Math.trunc(raw);
        if (t > maxAmp) return maxAmp;
        if (t < -maxAmp) return -maxAmp;
        return cleanZero(t);
      }

      var plantDatumFn = typeof plantPort.datum === "function" ? plantPort.datum : function () { return 0; };
      var loopBrick = {
        id: id,
        requires: [plantId, damperId],
        pins: freezeShallow({ in: "duplex_loop_frame", out: "duplex_loop_frame" }),
        doc: {
          summary: "Closed-loop S20/L12 reversible plant-damper duplex (" + plantId + " <-> " + damperId + ").",
          in: "{ plantState, dc: [a, b], amp }",
          out: "{ state: { plantState, dc, band, loadBps, autoFresh }, receipt: { plantMode, plantReceipt, amp } }",
          rosettaRef: ["L12_EXT_4BAND", "S20", "S38"],
          guards: [
            "Enforce CLASS-21 state-coupled Bennett stepRev(stepFwd(x)) === x without storing full plantState or dc snapshots in receipt.",
            "Classify S20 preload across Rosetta [L12_EXT_4BAND] thresholds (<2426 | <3431 | <4142 | >=4142 autoFresh)."
          ]
        },
        datum: function () {
          return { plantState: plantDatumFn(), dc: [0, 0], amp: 0 };
        },
        stepFwd: function (frameIn) {
          var f = (frameIn && typeof frameIn === "object" && frameIn.plantState !== undefined)
            ? frameIn
            : { plantState: frameIn !== undefined ? frameIn : plantDatumFn(), dc: [0, 0] };
          var dc0 = Array.isArray(f.dc) && f.dc.length >= 2
            ? [cleanZero(Math.trunc(f.dc[0] || 0)), cleanZero(Math.trunc(f.dc[1] || 0))]
            : [0, 0];
          var pOut = plantPort.stepFwd(f.plantState);
          var plantMode = 0;
          var nextPlant = pOut;
          var plantReceipt = null;
          if (pOut && typeof pOut === "object" && pOut.state !== undefined && pOut.receipt !== undefined) {
            plantMode = 1;
            nextPlant = pOut.state;
            plantReceipt = pOut.receipt;
          }
          var ampVal = f.amp !== undefined
            ? Math.max(-maxAmp, Math.min(maxAmp, Math.trunc(f.amp || 0)))
            : (customAmpFn ? Math.max(-maxAmp, Math.min(maxAmp, Math.trunc(customAmpFn(nextPlant, f.plantState) || 0))) : defaultAmpProject(nextPlant));
          var dOut = damperPort.stepFwd({ dc: dc0, amp: ampVal });
          var nextDc = (dOut && Array.isArray(dOut.dc)) ? [cleanZero(Math.trunc(dOut.dc[0])), cleanZero(Math.trunc(dOut.dc[1]))] : [0, 0];
          var loadBps = Math.min(10000, Math.trunc((Math.abs(nextDc[0]) * 4142) / satCapA));
          var band = loadBps < 2426 ? 0 : (loadBps < 3431 ? 1 : (loadBps < 4142 ? 2 : 3));
          return {
            state: {
              plantState: nextPlant,
              dc: nextDc,
              band: band,
              loadBps: cleanZero(loadBps),
              autoFresh: band >= 3 ? 1 : 0
            },
            receipt: {
              plantMode: plantMode,
              plantReceipt: plantReceipt,
              amp: cleanZero(ampVal)
            }
          };
        },
        stepRev: function (bundleIn) {
          var b = bundleIn || {};
          var st = b.state || b;
          var rc = b.receipt || { plantMode: 0, plantReceipt: null, amp: 0 };
          var dc1 = Array.isArray(st.dc) ? [Math.trunc(st.dc[0] || 0), Math.trunc(st.dc[1] || 0)] : [0, 0];
          var prevD = damperPort.stepRev({ dc: dc1, amp: Math.trunc(rc.amp || 0) });
          var prevDc = (prevD && Array.isArray(prevD.dc)) ? [cleanZero(Math.trunc(prevD.dc[0])), cleanZero(Math.trunc(prevD.dc[1]))] : [0, 0];
          var prevPlant = rc.plantMode === 1
            ? plantPort.stepRev({ state: st.plantState, receipt: rc.plantReceipt })
            : plantPort.stepRev(st.plantState);
          return {
            plantState: prevPlant,
            dc: prevDc,
            amp: cleanZero(Math.trunc(rc.amp || 0))
          };
        },
        verify: function () {
          if (!plantPort.verify() || !damperPort.verify()) return false;
          var d0 = loopBrick.datum();
          var fw0 = plantPort.stepFwd(d0.plantState);
          var pCanon = (fw0 && typeof fw0 === "object" && fw0.state !== undefined && fw0.receipt !== undefined)
            ? plantPort.stepRev(fw0)
            : plantPort.stepRev(fw0);
          var sample = { plantState: pCanon, dc: [17, -12], amp: 9 };
          var fwd = loopBrick.stepFwd(sample);
          if (!fwd || !fwd.receipt || fwd.receipt.dc !== undefined) return false;
          var rev = loopBrick.stepRev(fwd);
          return deepEq(rev, sample);
        }
      };
      if (cfg.register) {
        return registerBrick(loopBrick);
      }
      return assertSisoBrick(loopBrick);
    }

    // Closed-Feedback Orbital Duplex Combinator (CLK_alpha forward plant <-> CLK_beta (3,-2)% 1716 bps S20 pilot return into plant state; 0-LSB reversible)
    function duplexOrbit(orbitId, specIn) {
      var id = String(orbitId || "loop.duplex_orbit");
      var cfg = specIn || {};
      var rawPlant = cfg.plant !== undefined ? cfg.plant : cfg.plantPortId;
      var rawDamper = cfg.damper !== undefined ? cfg.damper : cfg.damperPortId;
      var plantId = typeof rawPlant === "string" ? rawPlant : (rawPlant && rawPlant.id);
      var damperId = typeof rawDamper === "string" ? rawDamper : ((rawDamper && rawDamper.id) || "dqf.s20_damper");
      var plantPort = typeof rawPlant === "string" ? bindPort(id, rawPlant) : makeFrozenPortFacade(assertSisoBrick(rawPlant));
      var damperPort = typeof rawDamper === "string" ? bindPort(id, rawDamper) : (rawDamper ? makeFrozenPortFacade(assertSisoBrick(rawDamper)) : bindPort(id, damperId));
      var plantFwdFn = typeof plantPort.stepFwd === "function" ? plantPort.stepFwd : (typeof plantPort.encode === "function" ? plantPort.encode : null);
      var plantRevFn = typeof plantPort.stepRev === "function" ? plantPort.stepRev : (typeof plantPort.decode === "function" ? plantPort.decode : null);
      if (!plantFwdFn || !plantRevFn) {
        throw new Error("DQF.duplexOrbit('" + id + "'): plant '" + String(plantId || "inline") + "' must expose stepFwd/stepRev or encode/decode.");
      }
      if (typeof damperPort.stepFwd !== "function" || typeof damperPort.stepRev !== "function") {
        throw new Error("DQF.duplexOrbit('" + id + "'): damper '" + String(damperId || "inline") + "' must expose stepFwd and stepRev.");
      }
      var maxAmp = Math.max(1, Math.min(20, Math.trunc(cfg.maxAmp || 20)));
      var satCapA = Math.max(1, Math.trunc(cfg.satCapA || 4497540));
      var feedbackDiv = Math.max(1, Math.trunc(cfg.feedbackDiv || 64));
      var feedbackCap = Math.max(1, Math.trunc(cfg.feedbackCap || 4142));
      var customAmpFn = typeof cfg.ampFromState === "function" ? cfg.ampFromState : null;
      var customFbFwd = typeof cfg.feedbackFwd === "function" ? cfg.feedbackFwd : null;
      var customFbRev = typeof cfg.feedbackRev === "function" ? cfg.feedbackRev : null;
      if ((customFbFwd && !customFbRev) || (!customFbFwd && customFbRev)) {
        throw new Error("DQF.duplexOrbit('" + id + "'): feedbackFwd and feedbackRev must both be supplied as an invertible pair.");
      }

      var ORBIT_IN_SCHEMA = {
        plantState: { kind: "any", required: true },
        dc: { kind: "intVec", minLen: 2, maxLen: 2, required: true },
        amp: { kind: "int", min: -maxAmp, max: maxAmp }
      };

      function computePilotKick(dcPair) {
        var da = Math.trunc(dcPair[0] || 0);
        var db = Math.trunc(dcPair[1] || 0);
        // [KERNEL] (3, -2) * (da, db) in Z[sqrt(2)] -> a-leg = 3*da - 4*db, scaled by 1716/10000 pilot share and clamped at Tick-3 4142 ceiling
        var pilotLegA = 3 * da - 4 * db;
        var kick = Math.trunc((pilotLegA * 1716) / (10000 * feedbackDiv));
        if (kick > feedbackCap) kick = feedbackCap;
        else if (kick < -feedbackCap) kick = -feedbackCap;
        return cleanZero(kick);
      }

      function defaultFeedbackFwd(midSt, kick, dcPair) {
        if (customFbFwd) return customFbFwd(midSt, kick, dcPair);
        if (typeof midSt === "number") return cleanZero(Math.trunc(midSt) - kick);
        if (Array.isArray(midSt) && midSt.length >= 2 && typeof midSt[0] === "number" && typeof midSt[1] === "number") {
          var copyArr = midSt.slice();
          copyArr[0] = cleanZero(Math.trunc(copyArr[0]) - kick);
          return copyArr;
        }
        if (midSt && typeof midSt === "object") {
          var outObj = Object.assign({}, midSt);
          if (typeof outObj.x === "number") outObj.x = cleanZero(Math.trunc(outObj.x) - kick);
          else if (typeof outObj.pos === "number") outObj.pos = cleanZero(Math.trunc(outObj.pos) - kick);
          else if (typeof outObj.load === "number") outObj.load = cleanZero(Math.trunc(outObj.load) - kick);
          return outObj;
        }
        return midSt;
      }

      function defaultFeedbackRev(nextSt, kick, dcPair) {
        if (customFbRev) return customFbRev(nextSt, kick, dcPair);
        if (typeof nextSt === "number") return cleanZero(Math.trunc(nextSt) + kick);
        if (Array.isArray(nextSt) && nextSt.length >= 2 && typeof nextSt[0] === "number" && typeof nextSt[1] === "number") {
          var copyArr = nextSt.slice();
          copyArr[0] = cleanZero(Math.trunc(copyArr[0]) + kick);
          return copyArr;
        }
        if (nextSt && typeof nextSt === "object") {
          var outObj = Object.assign({}, nextSt);
          if (typeof outObj.x === "number") outObj.x = cleanZero(Math.trunc(outObj.x) + kick);
          else if (typeof outObj.pos === "number") outObj.pos = cleanZero(Math.trunc(outObj.pos) + kick);
          else if (typeof outObj.load === "number") outObj.load = cleanZero(Math.trunc(outObj.load) + kick);
          return outObj;
        }
        return nextSt;
      }

      function defaultAmpProjectOrbit(plantSt) {
        var raw = 0;
        if (typeof plantSt === "number") raw = plantSt;
        else if (Array.isArray(plantSt) && plantSt.length > 0) raw = Number(plantSt[0]) || 0;
        else if (plantSt && typeof plantSt === "object") {
          raw = Number(plantSt.amp !== undefined ? plantSt.amp : (plantSt.load !== undefined ? plantSt.load : (plantSt.x !== undefined ? plantSt.x : 0))) || 0;
        }
        var t = Math.trunc(raw);
        if (t > maxAmp) return maxAmp;
        if (t < -maxAmp) return -maxAmp;
        return cleanZero(t);
      }

      var plantDatumFn = typeof plantPort.datum === "function" ? plantPort.datum : function () { return [0, 0]; };
      var reqList = [];
      if (plantId) reqList.push(plantId);
      if (damperId && reqList.indexOf(damperId) < 0) reqList.push(damperId);

      var orbitBrick = {
        id: id,
        requires: reqList,
        pins: freezeShallow({ in: "duplex_orbit_frame", out: "duplex_orbit_frame" }),
        doc: {
          summary: "Closed-feedback CLK_alpha/CLK_beta reversible S20/L12 orbital loop (" + String(plantId || "plant") + " <-> " + String(damperId || "damper") + ").",
          in: "{ plantState, dc: [a, b], amp? }",
          out: "{ state: { plantState, dc, pilotKick, band, loadBps, autoFresh }, receipt: { plantMode, plantReceipt, amp } }",
          rosettaRef: ["KERNEL", "L01", "L12_EXT_4BAND", "S20", "S38"],
          guards: [
            "Feed [KERNEL] (3,-2)% (1716 bps) S20 pilot return directly back into plantState on CLK_beta while preserving 0-LSB stepRev(stepFwd(x)) === x with 0 state snapshots (CLASS-21 / CLASS-41).",
            "Reject out-of-domain amp, floats, NaN, or -0 at ingress via DQF.assertOrbitalPort (CLASS-39)."
          ]
        },
        datum: function () {
          return { plantState: plantDatumFn(), dc: [0, 0], amp: 0 };
        },
        stepFwd: function (frameIn) {
          assertOrbitalPort(id, frameIn, "DUPLEX_ORBIT_IN", ORBIT_IN_SCHEMA);
          var dc0 = [cleanZero(frameIn.dc[0]), cleanZero(frameIn.dc[1])];
          var pOut = plantFwdFn(frameIn.plantState);
          var plantMode = 0;
          var midPlant = pOut;
          var plantReceipt = null;
          if (pOut && typeof pOut === "object" && pOut.state !== undefined && pOut.receipt !== undefined) {
            plantMode = 1;
            midPlant = pOut.state;
            plantReceipt = pOut.receipt;
          }
          var ampVal = frameIn.amp !== undefined
            ? cleanZero(frameIn.amp)
            : (customAmpFn ? Math.max(-maxAmp, Math.min(maxAmp, Math.trunc(customAmpFn(midPlant, frameIn.plantState) || 0))) : defaultAmpProjectOrbit(midPlant));
          var dOut = damperPort.stepFwd({ dc: dc0, amp: ampVal });
          var nextDc = (dOut && Array.isArray(dOut.dc)) ? [cleanZero(Math.trunc(dOut.dc[0])), cleanZero(Math.trunc(dOut.dc[1]))] : [0, 0];
          var pilotKick = computePilotKick(nextDc);
          var nextPlant = defaultFeedbackFwd(midPlant, pilotKick, nextDc);
          var loadBps = Math.min(10000, Math.trunc((Math.abs(nextDc[0]) * 4142) / satCapA));
          var band = loadBps < 2426 ? 0 : (loadBps < 3431 ? 1 : (loadBps < 4142 ? 2 : 3));
          return {
            state: {
              plantState: nextPlant,
              dc: nextDc,
              pilotKick: pilotKick,
              band: band,
              loadBps: cleanZero(loadBps),
              autoFresh: band >= 3 ? 1 : 0
            },
            receipt: {
              plantMode: plantMode,
              plantReceipt: plantReceipt,
              amp: cleanZero(ampVal)
            }
          };
        },
        stepRev: function (bundleIn) {
          if (!bundleIn || typeof bundleIn !== "object") {
            throw new TypeError("DQF.duplexOrbit('" + id + "').stepRev expects { state, receipt } bundle.");
          }
          var st = bundleIn.state || bundleIn;
          var rc = bundleIn.receipt || { plantMode: 0, plantReceipt: null, amp: 0 };
          if (!Array.isArray(st.dc) || st.dc.length !== 2 || !isSafeNonNegZeroInt(rc.amp) || rc.amp < -maxAmp || rc.amp > maxAmp) {
            throw new RangeError("DQF.duplexOrbit('" + id + "').stepRev invalid dc or amp domain (CLASS-39).");
          }
          var dc1 = [cleanZero(Math.trunc(st.dc[0])), cleanZero(Math.trunc(st.dc[1]))];
          var pilotKick = computePilotKick(dc1);
          var midPlant = defaultFeedbackRev(st.plantState, pilotKick, dc1);
          var prevD = damperPort.stepRev({ dc: dc1, amp: rc.amp });
          var prevDc = (prevD && Array.isArray(prevD.dc)) ? [cleanZero(Math.trunc(prevD.dc[0])), cleanZero(Math.trunc(prevD.dc[1]))] : [0, 0];
          var prevPlant = rc.plantMode === 1
            ? plantRevFn({ state: midPlant, receipt: rc.plantReceipt })
            : plantRevFn(midPlant);
          return {
            plantState: prevPlant,
            dc: prevDc,
            amp: cleanZero(rc.amp)
          };
        },
        verify: function () {
          if (!plantPort.verify() || !damperPort.verify()) return false;
          var d0 = orbitBrick.datum();
          var fw0 = plantFwdFn(d0.plantState);
          var pCanon = (fw0 && typeof fw0 === "object" && fw0.state !== undefined && fw0.receipt !== undefined)
            ? plantRevFn(fw0)
            : plantRevFn(fw0);
          var sample = { plantState: pCanon, dc: [320, -180], amp: 11 };
          var fwd = orbitBrick.stepFwd(sample);
          if (!fwd || !fwd.receipt || fwd.receipt.dc !== undefined || fwd.receipt.plantState !== undefined) return false;
          var rev = orbitBrick.stepRev(fwd);
          return deepEq(rev, sample);
        }
      };
      if (cfg.register) {
        return registerBrick(orbitBrick);
      }
      return assertSisoBrick(orbitBrick);
    }

    // Universal Table-Driven XX1 Cartridge Codec Factory (CMP-01 Track 1: CLASS-17 .code + CLASS-34 32/32 Heal + CLASS-35 Disjoint Keyway)
    function createXx1Codec(specIn) {
      var s = specIn || {};
      var prefix = String(s.prefix || "XX1").trim().toUpperCase();
      var base = Math.trunc(s.base || 0);
      var span = Math.max(1, Math.trunc(s.span || 4096));
      var xorMask16 = (s.xorMask16 !== undefined ? Math.trunc(s.xorMask16) : 27961) & 65535;
      var rawFields = Array.isArray(s.fields) ? s.fields : [];
      var fields = [];
      var bitOffset = 0;
      for (var fi = 0; fi < rawFields.length; fi++) {
        var rf = rawFields[fi];
        var fname = String(rf[0] || ("f" + fi));
        var fbits = Math.max(1, Math.min(24, Math.trunc(rf[1] || 1)));
        var fmax = (1 << fbits) - 1;
        fields.push({ name: fname, bits: fbits, shift: bitOffset, mask: fmax });
        bitOffset += fbits;
      }
      var defaults = (s.defaults && typeof s.defaults === "object") ? s.defaults : Object.create(null);
      var presets = Array.isArray(s.presets) ? s.presets.slice() : [];
      var highBase = (base + span) > 65536;

      function crc16Xx1(word16In) {
        var w = word16In & 65535;
        var crc = 65535;
        var b0 = (w >>> 8) & 255;
        var b1 = w & 255;
        for (var bi = 0; bi < 2; bi++) {
          crc ^= ((bi === 0 ? b0 : b1) << 8);
          for (var bit = 0; bit < 8; bit++) {
            crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
          }
        }
        return ((crc ^ xorMask16) & 65535) >>> 0;
      }

      function hexByte2(v) {
        var h = (v & 255).toString(16).toUpperCase();
        return h.length < 2 ? ("0" + h) : h;
      }

      function encode(input) {
        if (typeof input === "number") {
          if (!isSafeNonNegZeroInt(input) || input < base || input >= base + span) {
            throw new RangeError(
              prefix + ".encode: integer code " + (Object.is(input, -0) ? "-0" : String(input)) +
              " outside keyway [" + base + ".." + (base + span - 1) + "] or non-integer (CLASS-35/39)."
            );
          }
          return cleanZero(input);
        }
        var obj = (input && typeof input === "object") ? input : defaults;
        if (typeof obj.code === "number" && Object.keys(obj).length === 1) {
          if (!isSafeNonNegZeroInt(obj.code) || obj.code < base || obj.code >= base + span) {
            throw new RangeError(
              prefix + ".encode: obj.code " + (Object.is(obj.code, -0) ? "-0" : String(obj.code)) +
              " outside keyway [" + base + ".." + (base + span - 1) + "] (CLASS-35/39)."
            );
          }
          return cleanZero(obj.code);
        }
        var rel = 0;
        for (var i = 0; i < fields.length; i++) {
          var fd = fields[i];
          var rawV = obj[fd.name] !== undefined ? obj[fd.name] : (defaults[fd.name] !== undefined ? defaults[fd.name] : 0);
          var cl = Math.trunc(rawV || 0);
          if (cl < 0) cl = 0;
          else if (cl > fd.mask) cl = fd.mask;
          rel |= (cl << fd.shift);
        }
        rel = rel >>> 0;
        if (rel >= span) rel = rel % span;
        return cleanZero(base + rel);
      }

      function decodeInt(codeIn) {
        if (typeof codeIn !== "number" || !isSafeNonNegZeroInt(codeIn) || codeIn < base || codeIn >= base + span) {
          throw new RangeError(
            prefix + ".decode: integer code " + (Object.is(codeIn, -0) ? "-0" : String(codeIn)) +
            " outside keyway [" + base + ".." + (base + span - 1) + "] or non-integer (CLASS-35/39)."
          );
        }
        var c = cleanZero(codeIn);
        var rel = (c - base) >>> 0;
        var out = { code: cleanZero(c) };
        for (var i = 0; i < fields.length; i++) {
          var fd = fields[i];
          out[fd.name] = cleanZero((rel >>> fd.shift) & fd.mask);
        }
        return out;
      }

      function packPatchHex(specOrCode) {
        var c = encode(specOrCode);
        var w16 = highBase ? ((c - base) & 65535) : (c & 65535);
        var tag = crc16Xx1(w16);
        return (
          prefix +
          hexByte2((w16 >>> 8) & 255) +
          hexByte2(w16 & 255) +
          hexByte2((tag >>> 8) & 255) +
          hexByte2(tag & 255)
        );
      }

      function word16ToCode(w16) {
        var cand = highBase ? (base + (w16 & 65535)) : (w16 & 65535);
        return (cand >= base && cand < base + span) ? cand : -1;
      }

      function unpackAndHealPatchHex(hexIn) {
        var raw = String(hexIn || "").trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
        if (raw.slice(0, prefix.length) === prefix) raw = raw.slice(prefix.length);
        if (raw.length !== 8 || /[^0-9A-F]/.test(raw)) {
          throw new Error("Invalid " + prefix + " patch hex (expected " + prefix + " + 8 hex digits).");
        }
        var bytes = new Uint8Array(4);
        for (var i = 0; i < 4; i++) bytes[i] = parseInt(raw.slice(i * 2, i * 2 + 2), 16);
        var w0 = ((bytes[0] << 8) | bytes[1]) & 65535;
        var t0 = ((bytes[2] << 8) | bytes[3]) & 65535;
        var c0 = word16ToCode(w0);
        if (c0 >= 0 && crc16Xx1(w0) === t0) {
          var dec0 = decodeInt(c0);
          return { ok: true, valid: 1, healed: false, healedBit: -1, flippedBit: -1, code: c0, spec: dec0, decoded: dec0, hex: packPatchHex(c0) };
        }
        for (var bit = 0; bit < 32; bit++) {
          var mut = new Uint8Array(bytes);
          mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
          var wm = ((mut[0] << 8) | mut[1]) & 65535;
          var tm = ((mut[2] << 8) | mut[3]) & 65535;
          var cm = word16ToCode(wm);
          if (cm >= 0 && crc16Xx1(wm) === tm) {
            var decM = decodeInt(cm);
            return { ok: true, valid: 1, healed: true, healedBit: bit, flippedBit: bit, code: cm, spec: decM, decoded: decM, hex: packPatchHex(cm) };
          }
        }
        throw new Error("Unrecoverable multi-bit corruption in " + prefix + " patch.");
      }

      function decode(codeOrHex) {
        if (typeof codeOrHex === "string") {
          return unpackAndHealPatchHex(codeOrHex).spec;
        }
        return decodeInt(codeOrHex);
      }

      function getPresetById(id) {
        for (var i = 0; i < presets.length; i++) {
          if (presets[i] && presets[i].id === id) return presets[i];
        }
        return presets.length > 0 ? presets[0] : null;
      }

      function verifyKeyspace() {
        var step = span <= 8192 ? 1 : Math.max(1, Math.trunc(span / 4096));
        for (var c = base; c < base + span; c += step) {
          var dec = decodeInt(c);
          if (dec.code !== c || encode(dec) !== c) return false;
        }
        var lastC = base + span - 1;
        if (encode(decodeInt(lastC)) !== lastC) return false;
        var rejectedLow = false;
        try { decodeInt(base - 1); } catch (_) { rejectedLow = true; }
        if (!rejectedLow) return false;
        var rejectedHigh = false;
        try { decodeInt(base + span); } catch (_) { rejectedHigh = true; }
        if (!rejectedHigh) return false;
        var sampleCode = presets.length > 0 && presets[0].spec ? encode(presets[0].spec) : base;
        var cleanHex = packPatchHex(sampleCode);
        var pLen = prefix.length;
        var rawB = new Uint8Array(4);
        for (var bi = 0; bi < 4; bi++) rawB[bi] = parseInt(cleanHex.slice(pLen + bi * 2, pLen + 2 + bi * 2), 16);
        for (var bit = 0; bit < 32; bit++) {
          var mut = new Uint8Array(rawB);
          mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
          var bad = prefix + hexByte2(mut[0]) + hexByte2(mut[1]) + hexByte2(mut[2]) + hexByte2(mut[3]);
          var h = unpackAndHealPatchHex(bad);
          if (!h.ok || !h.healed || h.healedBit !== bit || h.code !== sampleCode || h.hex !== cleanHex) return false;
        }
        return true;
      }

      return {
        prefix: prefix,
        base: base,
        span: span,
        xorMask16: xorMask16,
        fields: fields,
        presets: presets,
        encode: encode,
        decode: decode,
        packPatchHex: packPatchHex,
        unpackAndHealPatchHex: unpackAndHealPatchHex,
        getPresetById: getPresetById,
        verifyKeyspace: verifyKeyspace
      };
    }

    function hasBrick(id) {
      return Boolean(id && bricks[id]);
    }

    function isVerifyPass(res) {
      if (res === true) return true;
      if (res && typeof res === "object") return res.ok === true;
      return false;
    }

    function verifyBrick(id) {
      var b = id ? bricks[id] : null;
      if (!b || typeof b.verify !== "function") return false;
      return isVerifyPass(b.verify());
    }

    function verifyAll() {
      var t0 = Date.now();
      var results = [];
      var allOk = true;
      for (var i = 0; i < brickOrder.length; i++) {
        var id = brickOrder[i];
        var b = bricks[id];
        var ok = false;
        var errMsg = "";
        var bt0 = Date.now();
        try {
          var vRes = b.verify();
          ok = isVerifyPass(vRes);
          if (!ok && vRes && typeof vRes === "object" && vRes.reason) {
            errMsg = String(vRes.reason);
          }
        } catch (err) {
          ok = false;
          errMsg = err && err.message ? err.message : String(err);
        }
        var bElapsed = Date.now() - bt0;
        if (!ok) allOk = false;
        results.push({ id: id, ok: ok, elapsedMs: bElapsed, error: errMsg });
      }
      return { allOk: allOk, elapsedMs: Date.now() - t0, count: results.length, results: results };
    }

    // Zero-Closure Self-Contained Worker Source Generator (DQF_DESIGN_PRINCIPLES Sec 3.2)
    function buildWorkerSource(optInstallerList, workerMainFn) {
      var list = optInstallerList || installers;
      var chunks = ['"use strict";', 'var DQF = {}; if (typeof self !== "undefined" && self) self.DQF = DQF;'];
      for (var i = 0; i < list.length; i++) {
        chunks.push("(" + list[i].toString() + ")(DQF);");
      }
      if (typeof workerMainFn === "function") {
        chunks.push("(" + workerMainFn.toString() + ")(self, DQF);");
      }
      return chunks.join("\n");
    }

    // Transitive-DAG Minimal Worker Tree-Shaker (falls back safely to full installers if any node is unannotated)
    function buildMinimalWorkerSource(rootPortIds, workerMainFn) {
      var visited = Object.create(null);
      var hitLegacyOpaque = false;
      var ordered = [install_siso_bus];

      function visit(pid) {
        if (visited[pid]) return;
        visited[pid] = 1;
        var node = portGraph[pid];
        if (!node || !node.explicit) {
          hitLegacyOpaque = true;
          return;
        }
        var inst = portInstallers[pid];
        var coBricks = [pid];
        if (typeof inst === "function") {
          for (var b = 0; b < brickOrder.length; b++) {
            var sib = brickOrder[b];
            if (sib !== pid && portInstallers[sib] === inst) {
              visited[sib] = 1;
              coBricks.push(sib);
            }
          }
        }
        for (var c1 = 0; c1 < coBricks.length; c1++) {
          var n1 = portGraph[coBricks[c1]];
          if (!n1 || !n1.explicit) {
            hitLegacyOpaque = true;
            return;
          }
          for (var i = 0; i < n1.hard.length; i++) visit(n1.hard[i]);
        }
        if (typeof inst === "function" && ordered.indexOf(inst) < 0) {
          ordered.push(inst);
        }
        for (var c2 = 0; c2 < coBricks.length; c2++) {
          var n2 = portGraph[coBricks[c2]];
          for (var j = 0; j < n2.opt.length; j++) {
            if (bricks[n2.opt[j]]) visit(n2.opt[j]);
          }
        }
      }

      var roots = Array.isArray(rootPortIds) ? rootPortIds : [rootPortIds];
      for (var r = 0; r < roots.length; r++) visit(roots[r]);
      return buildWorkerSource(hitLegacyOpaque ? installers : ordered, workerMainFn);
    }

    function wiringGraph() {
      var snap = Object.create(null);
      var keys = Object.keys(portGraph);
      for (var i = 0; i < keys.length; i++) {
        snap[keys[i]] = {
          hard: portGraph[keys[i]].hard.slice(),
          opt: portGraph[keys[i]].opt.slice(),
          explicit: portGraph[keys[i]].explicit
        };
      }
      return snap;
    }

    // 180-deg Chiral16 Data Cartridge Registry (DQF.registerData / DQF.getData)
    function registerData(spec) {
      if (!spec || typeof spec.id !== "string" || !spec.id) {
        throw new Error("DQF.registerData requires a non-empty string 'id'.");
      }
      var val = spec.value;
      var tag16 = spec.tag16 !== undefined ? (spec.tag16 & 0xFFFF) : 0;
      var rawB = 0;
      var packB = 0;
      if (spec.bundle !== undefined && spec.bundle !== null) {
        var bPort = bricks["wire.lz62_bundle"];
        var unpacker = (bPort && bPort.ops && typeof bPort.ops.unpack === "function")
          ? bPort.ops.unpack
          : ((DQF.bundle && typeof DQF.bundle.unpack === "function")
              ? DQF.bundle.unpack
              : (DQF.wire && DQF.wire.bundle && typeof DQF.wire.bundle.unpack === "function" ? DQF.wire.bundle.unpack : null));
        if (!unpacker) {
          throw new Error("DQF.registerData('" + spec.id + "') bundle unpacking requires @dqf/lz62-bundle.");
        }
        var unpacked = unpacker(spec.bundle);
        val = unpacked.value;
        tag16 = unpacked.tag16 & 0xFFFF;
        rawB = unpacked.rawB || 0;
        packB = unpacked.packB || 0;
        if (spec.tag16 !== undefined && (spec.tag16 & 0xFFFF) !== tag16) {
          throw new Error("DQF.registerData('" + spec.id + "') Chiral16 mismatch: expected " + (spec.tag16 & 0xFFFF) + ", got " + tag16);
        }
      }
      var rec = { id: spec.id, tag16: tag16, value: val, rawB: rawB, packB: packB };
      if (!dataPacks[spec.id]) dataOrder.push(spec.id);
      dataPacks[spec.id] = rec;
      return rec;
    }

    function getData(id) {
      return dataPacks[id] ? dataPacks[id].value : undefined;
    }

    // Deterministic Zero-Closure Chiral16 Manifest Tag for First-Party Sealed DQF Native Packages (Base _ + Interface |)
    function computePackTag16(packId, requiresPacks, providesBricks) {
      var reqs = Array.isArray(requiresPacks) ? requiresPacks.slice() : [];
      var provs = Array.isArray(providesBricks) ? providesBricks.slice() : [];
      var sig = "DQFPACK1|" + String(packId || "") + "|req:" + reqs.join(",") + "|out:" + provs.join(",");
      var crc = 32897;
      var r65537 = 0;
      var r257 = 0;
      for (var i = 0; i < sig.length; i++) {
        var bv = sig.charCodeAt(i) & 255;
        crc ^= (bv << 8);
        for (var bit = 0; bit < 8; bit++) {
          if ((crc & 32768) !== 0) crc = ((crc << 1) ^ 4129) & 65535;
          else crc = (crc << 1) & 65535;
        }
        r65537 = (r65537 * 131 + bv) % 65537;
        r257 = (r257 * 131 + bv) % 257;
      }
      var fk = ((r65537 & 65535) ^ ((r257 & 255) << 8)) & 65535;
      return cleanZero((crc ^ fk) & 65535);
    }

    // First-Party Sealed DQF Native Package Gate: Base (_) + Explicit Interface (|) + Self-Documenting doc + Chiral16 tag16
    function registerPack(spec) {
      if (!spec || typeof spec.id !== "string" || !spec.id) {
        throw new Error("DQF.registerPack requires a non-empty string 'id'.");
      }
      var normDoc = normalizeDoc(spec.doc);
      if (!normDoc.summary || !normDoc.in || !normDoc.out) {
        throw new Error("SISO Pack Doc Fault: '" + spec.id + "' must embed self-documenting doc { summary, in, out }.");
      }
      var reqPacks = Array.isArray(spec.requiresPacks) ? spec.requiresPacks.slice() : [];
      for (var r = 0; r < reqPacks.length; r++) {
        if (!nativePacks[reqPacks[r]]) {
          throw new Error("SISO Pack Interface Fault: '" + spec.id + "' missing required upstream pack '" + reqPacks[r] + "'.");
        }
      }
      if (typeof spec.install === "function") {
        useInstaller(spec.install);
      }
      var provBricks = Array.isArray(spec.providesBricks) ? spec.providesBricks.slice() : [];
      if (provBricks.length === 0) {
        throw new Error("SISO Pack Interface Fault: '" + spec.id + "' must declare >= 1 exported brick in providesBricks.");
      }
      for (var p = 0; p < provBricks.length; p++) {
        if (!bricks[provBricks[p]]) {
          throw new Error("SISO Pack Interface Fault: '" + spec.id + "' did not mount declared brick '" + provBricks[p] + "'.");
        }
      }
      var expectedTag16 = computePackTag16(spec.id, reqPacks, provBricks);
      if (spec.tag16 !== undefined && ((spec.tag16 & 65535) !== expectedTag16)) {
        throw new Error("SISO Pack Chiral16 Fault: '" + spec.id + "' expected tag16 " + expectedTag16 + ", got " + (spec.tag16 & 65535) + ".");
      }
      var rec = freezeShallow({
        id: spec.id,
        tag16: expectedTag16,
        requiresPacks: freezeShallow(reqPacks),
        providesBricks: freezeShallow(provBricks),
        doc: normDoc
      });
      if (!nativePacks[spec.id]) packOrder.push(spec.id);
      nativePacks[spec.id] = rec;
      return rec;
    }

    function verifyPacks() {
      var results = [];
      var allOk = true;
      for (var i = 0; i < packOrder.length; i++) {
        var pid = packOrder[i];
        var pk = nativePacks[pid];
        var ok = true;
        var errMsg = "";
        if (!pk || !pk.doc || !pk.doc.summary || !pk.doc.in || !pk.doc.out) {
          ok = false;
          errMsg = "missing self-documenting doc";
        }
        if (ok) {
          for (var r = 0; r < pk.requiresPacks.length; r++) {
            if (!nativePacks[pk.requiresPacks[r]]) {
              ok = false;
              errMsg = "missing upstream pack " + pk.requiresPacks[r];
              break;
            }
          }
        }
        if (ok) {
          for (var b = 0; b < pk.providesBricks.length; b++) {
            if (!bricks[pk.providesBricks[b]]) {
              ok = false;
              errMsg = "unmounted brick " + pk.providesBricks[b];
              break;
            }
          }
        }
        if (ok && pk.tag16 !== computePackTag16(pk.id, pk.requiresPacks, pk.providesBricks)) {
          ok = false;
          errMsg = "Chiral16 tag16 drift";
        }
        if (!ok) allOk = false;
        results.push({ id: pid, ok: ok, tag16: pk ? pk.tag16 : 0, error: errMsg });
      }
      return { allOk: allOk, count: results.length, results: results };
    }

    // _ / # / @ Datum-Grounded Application Shell Registry & Deck Mounter
    function registerApp(spec) {
      if (!spec || typeof spec.id !== "string" || !spec.id) {
        throw new Error("DQF.registerApp requires a non-empty string 'id'.");
      }
      if (typeof spec.datum !== "function") {
        throw new Error("DQF.registerApp('" + spec.id + "') requires a datum() #@(0,0) ground-state factory.");
      }
      var app = {
        id: spec.id,
        title: String(spec.title || spec.id),
        doc: normalizeDoc(spec.doc, spec.id),
        state: spec.datum(),
        actions: spec.actions || Object.create(null),
        datum: spec.datum,
        initFn: typeof spec.init === "function" ? spec.init : null,
        destroy: typeof spec.destroy === "function" ? spec.destroy : null,
        mount: typeof spec.mount === "function" ? spec.mount : null,
        resetDatum: function () {
          app.state = spec.datum();
          if (typeof spec.onDatumReset === "function") spec.onDatumReset(app.state, app);
          return app.state;
        },
        pinMap: function () {
          if (typeof spec.pinMap === "function") return spec.pinMap(app);
          if (DQF.ui && typeof DQF.ui.pinMap === "function") return DQF.ui.pinMap();
          return [];
        },
        verify: function () {
          var base = verifyAll();
          var appOk = true;
          var appErr = "";
          try {
            var dProbe = spec.datum();
            if (!dProbe || typeof dProbe !== "object") appOk = false;
            else if (typeof spec.verify === "function") appOk = Boolean(spec.verify(app));
          } catch (err) {
            appOk = false;
            appErr = err && err.message ? err.message : String(err);
          }
          var results = base.results.slice();
          results.push({ id: spec.id, ok: appOk, error: appErr });
          return {
            allOk: Boolean(base.allOk && appOk),
            appId: spec.id,
            appOk: appOk,
            elapsedMs: base.elapsedMs,
            count: results.length,
            results: results
          };
        }
      };

      if (!apps[spec.id]) appOrder.push(spec.id);
      apps[spec.id] = app;

      if (!DQF.deckMode) {
        DQF.activeApp = app;
        if (DQF.ui && typeof DQF.ui.registerHeadlessVerify === "function") {
          DQF.ui.registerHeadlessVerify(app.verify);
        }
        if (spec.autoInit !== false && app.initFn) {
          var td = app.initFn(app, typeof document !== "undefined" ? document : null);
          if (typeof td === "function") {
            mountedCleanup = td;
          }
        }
      }
      return app;
    }

    function mountApp(appId, stageEl) {
      var app = apps[appId];
      if (!app) throw new Error("DQF.mountApp: unknown cartridge '" + appId + "'.");
      if (typeof mountedCleanup === "function") {
        mountedCleanup();
        mountedCleanup = null;
      }
      if (stageEl && typeof document !== "undefined") {
        var tpl = document.getElementById("tpl-app-" + appId);
        if (tpl && tpl.content) {
          stageEl.innerHTML = "";
          stageEl.appendChild(tpl.content.cloneNode(true));
        }
      }
      app.state = app.datum();
      DQF.activeApp = app;
      if (DQF.ui && typeof DQF.ui.registerHeadlessVerify === "function") {
        DQF.ui.registerHeadlessVerify(app.verify);
      }
      var scope = (DQF.ui && typeof DQF.ui.beginMountScope === "function") ? DQF.ui.beginMountScope() : null;
      var teardown = null;
      var scopeCleanup = null;
      try {
        if (typeof app.mount === "function") {
          teardown = app.mount(stageEl, app);
        } else if (typeof app.initFn === "function") {
          teardown = app.initFn(app, stageEl || (typeof document !== "undefined" ? document : null));
        }
      } finally {
        scopeCleanup = scope ? scope.end() : null;
      }
      mountedCleanup = function () {
        if (typeof scopeCleanup === "function") scopeCleanup();
        if (typeof teardown === "function") teardown();
        else if (typeof app.destroy === "function") app.destroy(app);
      };
      return app;
    }

    function describe(id) {
      if (bricks[id]) {
        var fac = makeFrozenPortFacade(bricks[id]);
        var node = portGraph[id] || { hard: [], opt: [] };
        return freezeShallow({
          id: id,
          type: "brick",
          kind: fac.kind,
          pins: fac.pins,
          requires: freezeShallow(node.hard.slice()),
          optional: freezeShallow(node.opt.slice()),
          ops: freezeShallow(Object.keys(fac.ops)),
          doc: fac.doc,
          uiSpec: fac.uiSpec
        });
      }
      if (apps[id]) {
        var a = apps[id];
        return freezeShallow({
          id: id,
          type: "app",
          title: a.title,
          actions: freezeShallow(Object.keys(a.actions || {})),
          doc: a.doc || normalizeDoc(null)
        });
      }
      if (dataPacks[id]) {
        var dp = dataPacks[id];
        return freezeShallow({
          id: id,
          type: "data",
          tag16: dp.tag16,
          rawB: dp.rawB,
          packB: dp.packB
        });
      }
      if (nativePacks[id]) {
        var np = nativePacks[id];
        return freezeShallow({
          id: id,
          type: "pack",
          tag16: np.tag16,
          requiresPacks: np.requiresPacks,
          providesBricks: np.providesBricks,
          doc: np.doc
        });
      }
      return null;
    }

    function catalog() {
      var bList = [];
      var aList = [];
      var dList = [];
      var pList = [];
      for (var i = 0; i < brickOrder.length; i++) bList.push(describe(brickOrder[i]));
      for (var j = 0; j < appOrder.length; j++) aList.push(describe(appOrder[j]));
      for (var k = 0; k < dataOrder.length; k++) dList.push(describe(dataOrder[k]));
      for (var m = 0; m < packOrder.length; m++) pList.push(describe(packOrder[m]));
      return { bricks: bList, apps: aList, data: dList, packs: pList };
    }

    function exportAgentBrief(optAppId) {
      var targetId = optAppId || (DQF.activeApp ? DQF.activeApp.id : (appOrder.length > 0 ? appOrder[0] : ""));
      var appMeta = targetId && apps[targetId] ? describe(targetId) : null;
      var vRes = verifyAll();
      var pRes = verifyPacks();
      var cat = catalog();
      return {
        schema: "DQF-AGENT-BRIEF-V1",
        invariants: {
          nativeBigInt: 0,
          ContinuousMath: 0,
          FloatLiteral: 0,
          ExternalDeps: 0,
          ThirdPartyDeps: 0,
          NativePacksSealed: pRes.allOk ? 1 : 0,
          Closures: 0,
          SISOSeams: 0
        },
        ceilings53: {
          sq53: 94906265,
          bNorm53: 67108863,
          uniformMul53: 54794158,
          maxSafeInt: 9007199254740991
        },
        activeApp: appMeta,
        verifyAllOk: (vRes.allOk && pRes.allOk) ? 1 : 0,
        verifiedBrickCount: vRes.count,
        verifiedPackCount: pRes.count,
        bricks: cat.bricks,
        packs: cat.packs
      };
    }

    function auditWiringSpec(entityId, rawSpec, optStrictPorts) {
      var w = (rawSpec && rawSpec.chains && rawSpec.buses) ? normalizeWiringSpec(rawSpec) : normalizeWiringSpec(rawSpec);
      var strictPorts = (optStrictPorts !== false);
      var faults = [];
      var eid = String(entityId || "anonymous");
      if (!w) {
        return {
          entityId: eid,
          ok: false,
          busCount: 0,
          chainCount: 0,
          stageCount: 0,
          stateOwnerCount: 0,
          patchPortCount: 0,
          faultCount: 1,
          faults: [{ entityId: eid, chainId: "", code: "MISSING_WIRING_SPEC", detail: "No doc.wiring spec provided" }]
        };
      }

      function checkPortRef(portId, isOptional, ctxLabel, chainId) {
        if (!portId || !strictPorts) return;
        if (!bricks[portId] && !isOptional) {
          faults.push({
            entityId: eid,
            chainId: chainId || "",
            code: "UNKNOWN_WIRING_PORT",
            detail: ctxLabel + " references unmounted SISO brick '" + portId + "'"
          });
        }
      }

      var seenBusCh = Object.create(null);
      for (var b = 0; b < w.buses.length; b++) {
        var bus = w.buses[b];
        if (seenBusCh[bus.ch]) {
          faults.push({
            entityId: eid,
            chainId: "bus:" + bus.id,
            code: "DUPLICATE_BUS_CHANNEL",
            detail: "Duplicate bus channel number " + bus.ch + " on '" + bus.id + "'"
          });
        }
        seenBusCh[bus.ch] = 1;
        for (var bp = 0; bp < bus.ports.length; bp++) {
          checkPortRef(bus.ports[bp], true, "Bus Ch " + bus.ch + " (" + bus.id + ")", "bus:" + bus.id);
        }
      }

      var totalStages = 0;
      for (var c = 0; c < w.chains.length; c++) {
        var ch = w.chains[c];
        var forbidSet = Object.create(null);
        for (var fr = 0; fr < ch.forbidRoles.length; fr++) {
          forbidSet[ch.forbidRoles[fr]] = 1;
        }
        var exclSeen = Object.create(null);
        var roleSeen = Object.create(null);
        var preClipUnattenBp = 0;
        var clipSeen = 0;
        if (ch.stages.length === 0) {
          faults.push({
            entityId: eid,
            chainId: ch.id,
            code: "EMPTY_SIGNAL_CHAIN",
            detail: "Chain '" + ch.id + "' declares 0 stages"
          });
        }
        for (var s = 0; s < ch.stages.length; s++) {
          var st = ch.stages[s];
          totalStages++;
          checkPortRef(st.port, st.optionalPort === 1, "Stage '" + st.id + "'", ch.id);
          if (forbidSet[st.role]) {
            faults.push({
              entityId: eid,
              chainId: ch.id,
              code: "FORBIDDEN_STAGE_ROLE",
              detail: "Chain '" + ch.id + "' forbids role '" + st.role + "' at stage '" + st.id + "' (CLASS-31)"
            });
          }
          if (exclSeen[st.role] && exclSeen[st.role] !== st.id) {
            faults.push({
              entityId: eid,
              chainId: ch.id,
              code: "DUPLICATE_EXCLUSIVE_STAGE",
              detail: "Exclusive/owned stage role '" + st.role + "' duplicated in chain '" + ch.id + "' ('" + exclSeen[st.role] + "' vs '" + st.id + "', CLASS-31)"
            });
          } else if (st.exclusive === 1) {
            if (roleSeen[st.role] && roleSeen[st.role] !== st.id) {
              faults.push({
                entityId: eid,
                chainId: ch.id,
                code: "DUPLICATE_EXCLUSIVE_STAGE",
                detail: "Exclusive stage role '" + st.role + "' duplicated in chain '" + ch.id + "' ('" + roleSeen[st.role] + "' vs '" + st.id + "', CLASS-31)"
              });
            }
            exclSeen[st.role] = st.id;
          }
          if (Array.isArray(st.ownsRoles)) {
            for (var owIdx = 0; owIdx < st.ownsRoles.length; owIdx++) {
              var ownedR = st.ownsRoles[owIdx];
              if (forbidSet[ownedR]) {
                faults.push({
                  entityId: eid,
                  chainId: ch.id,
                  code: "FORBIDDEN_STAGE_ROLE",
                  detail: "Chain '" + ch.id + "' forbids owned role '" + ownedR + "' inside composite stage '" + st.id + "' (CLASS-31)"
                });
              }
              var priorOwner = exclSeen[ownedR] || roleSeen[ownedR];
              if (priorOwner && priorOwner !== st.id) {
                faults.push({
                  entityId: eid,
                  chainId: ch.id,
                  code: "DUPLICATE_EXCLUSIVE_STAGE",
                  detail: "Composite stage '" + st.id + "' already owns role '" + ownedR + "' internally; collides with '" + priorOwner + "' in chain '" + ch.id + "' (CLASS-31)"
                });
              } else {
                exclSeen[ownedR] = st.id;
              }
            }
          }
          if (!roleSeen[st.role]) roleSeen[st.role] = st.id;
          if (s > 0 && ch.stages[s - 1].outPin && st.inPin && ch.stages[s - 1].outPin !== st.inPin) {
            faults.push({
              entityId: eid,
              chainId: ch.id,
              code: "STAGE_PIN_KEYWAY_MISMATCH",
              detail: "Stage '" + ch.stages[s - 1].id + "' emits [" + ch.stages[s - 1].outPin + "] into '" + st.id + "' expecting [" + st.inPin + "] (CLASS-35)"
            });
          }
          if (st.role === "narrow_bp" && st.attenuated === 0 && clipSeen === 0) {
            preClipUnattenBp++;
          }
          if (st.role === "high_gain_clip") {
            clipSeen = 1;
            if (preClipUnattenBp >= 3) {
              faults.push({
                entityId: eid,
                chainId: ch.id,
                code: "RESONATOR_STACK_OVERFLOW",
                detail: "Chain '" + ch.id + "' stacks " + preClipUnattenBp + " un-attenuated narrow_bp resonators before '" + st.id + "' (max 2, CLASS-31)"
              });
            }
          }
        }
      }

      for (var o = 0; o < w.stateOwners.length; o++) {
        var ow = w.stateOwners[o];
        var validOwner = (ow.owner === "worker" || ow.owner === "main" || ow.owner === "host_edge");
        if (!ow.key || !validOwner || !ow.syncSeam) {
          faults.push({
            entityId: eid,
            chainId: "state:" + ow.key,
            code: "INVALID_STATE_OWNER",
            detail: "State owner '" + ow.key + "' must specify owner in {worker,main,host_edge} and non-empty syncSeam"
          });
        }
        checkPortRef(ow.port, ow.optionalPort === 1, "StateOwner '" + ow.key + "'", "state:" + ow.key);
      }

      var seenPatchPfx = Object.create(null);
      for (var p = 0; p < w.patchPorts.length; p++) {
        var pp = w.patchPorts[p];
        if (!pp.prefix || seenPatchPfx[pp.prefix]) {
          faults.push({
            entityId: eid,
            chainId: "patch:" + pp.prefix,
            code: "DUPLICATE_OR_EMPTY_PATCH_PREFIX",
            detail: "Duplicate or empty patchPorts prefix '" + pp.prefix + "'"
          });
        }
        seenPatchPfx[pp.prefix] = 1;
        checkPortRef(pp.port, pp.optionalPort === 1, "PatchPort '" + pp.prefix + "'", "patch:" + pp.prefix);
      }

      return {
        entityId: eid,
        ok: faults.length === 0,
        busCount: w.buses.length,
        chainCount: w.chains.length,
        stageCount: totalStages,
        stateOwnerCount: w.stateOwners.length,
        patchPortCount: w.patchPorts.length,
        faultCount: faults.length,
        faults: faults
      };
    }

    function auditSignalWiring(optTargetId, optStrictPorts) {
      var strictPorts = (optStrictPorts !== false);
      var targets = [];
      if (typeof optTargetId === "string" && optTargetId) {
        var dSingle = describe(optTargetId);
        if (dSingle && dSingle.doc && dSingle.doc.wiring) {
          targets.push({ id: dSingle.id, wiring: dSingle.doc.wiring });
        }
      } else {
        for (var i = 0; i < brickOrder.length; i++) {
          var bd = describe(brickOrder[i]);
          if (bd && bd.doc && bd.doc.wiring) targets.push({ id: bd.id, wiring: bd.doc.wiring });
        }
        for (var j = 0; j < appOrder.length; j++) {
          var ad = describe(appOrder[j]);
          if (ad && ad.doc && ad.doc.wiring) targets.push({ id: ad.id, wiring: ad.doc.wiring });
        }
      }
      var reports = [];
      var allFaults = [];
      var chainSum = 0;
      var busSum = 0;
      var ownerSum = 0;
      var patchSum = 0;
      for (var t = 0; t < targets.length; t++) {
        var rep = auditWiringSpec(targets[t].id, targets[t].wiring, strictPorts);
        reports.push(rep);
        chainSum += rep.chainCount;
        busSum += rep.busCount;
        ownerSum += rep.stateOwnerCount;
        patchSum += rep.patchPortCount;
        for (var f = 0; f < rep.faults.length; f++) allFaults.push(rep.faults[f]);
      }
      return {
        ok: allFaults.length === 0,
        entityCount: reports.length,
        busCount: busSum,
        chainCount: chainSum,
        stateOwnerCount: ownerSum,
        patchPortCount: patchSum,
        faultCount: allFaults.length,
        faults: allFaults,
        reports: reports
      };
    }

    function formatWiringMapAscii(targetId) {
      var descObj = describe(targetId);
      if (!descObj || !descObj.doc || !descObj.doc.wiring) return "";
      var w = descObj.doc.wiring;
      var aud = auditWiringSpec(descObj.id, w, true);
      var lines = [
        "[DQF SIGNAL-CHAIN & STATE-OWNER WIRING MAP :: " + descObj.id + "]",
        "Gate 3W Audit : " + (aud.ok ? "PASS" : ("FAIL (" + aud.faultCount + " fault(s))")) +
          " | Buses=" + aud.busCount + " | Chains=" + aud.chainCount +
          " | StateOwners=" + aud.stateOwnerCount + " | PatchPorts=" + aud.patchPortCount
      ];
      if (w.buses.length > 0) {
        lines.push("Signal Buses  :");
        for (var b = 0; b < w.buses.length; b++) {
          var bus = w.buses[b];
          lines.push(
            "  [Ch " + bus.ch + " | bit " + bus.bit + "] " + bus.label +
            (bus.ports.length ? (" <- " + bus.ports.join(" + ")) : "") +
            (bus.role ? (" (" + bus.role + ")") : "")
          );
        }
      }
      if (w.chains.length > 0) {
        lines.push("Stage Chains  :");
        for (var c = 0; c < w.chains.length; c++) {
          var ch = w.chains[c];
          var arrows = [];
          for (var s = 0; s < ch.stages.length; s++) {
            var st = ch.stages[s];
            var flags = [];
            if (st.exclusive) flags.push("1x");
            if (st.attenuated) flags.push("atten");
            arrows.push(st.id + "[" + st.role + (flags.length ? (":" + flags.join(",")) : "") + "]");
          }
          lines.push(
            "  * " + ch.label + " (" + ch.domain + ")" +
            (ch.forbidRoles.length ? (" [forbid: " + ch.forbidRoles.join(",") + "]") : "") + ":"
          );
          lines.push("      " + arrows.join(" -> "));
        }
      }
      if (w.stateOwners.length > 0) {
        lines.push("State Owners  :");
        for (var o = 0; o < w.stateOwners.length; o++) {
          var ow = w.stateOwners[o];
          lines.push("  * " + ow.key + " [" + ow.owner.toUpperCase() + (ow.port ? (" @ " + ow.port) : "") + "] <-> " + ow.syncSeam);
        }
      }
      if (w.patchPorts.length > 0) {
        var pTags = [];
        for (var p = 0; p < w.patchPorts.length; p++) {
          var pp = w.patchPorts[p];
          pTags.push(pp.prefix + "->" + pp.port);
        }
        lines.push("Patch Wires   : " + pTags.join(", "));
      }
      if (!aud.ok) {
        for (var f = 0; f < aud.faults.length; f++) {
          var fl = aud.faults[f];
          lines.push("  ! FAULT [" + fl.code + "] " + fl.chainId + ": " + fl.detail);
        }
      }
      return lines.join("\n");
    }

    var bricksReadOnlyView = typeof Proxy === "function"
      ? new Proxy(bricks, {
          set: function () {
            throw new TypeError("SISO Sealed Brick Table: mutate bricks strictly via DQF.defineBrick (CLASS-35).");
          },
          deleteProperty: function () {
            throw new TypeError("SISO Sealed Brick Table: deleting registered SISO bricks is forbidden (CLASS-35).");
          },
          defineProperty: function () {
            throw new TypeError("SISO Sealed Brick Table: defining raw properties on DQF.bricks is forbidden (CLASS-35).");
          }
        })
      : bricks;
    if (Object.defineProperty) {
      Object.defineProperty(DQF, "bricks", {
        get: function () { return bricksReadOnlyView; },
        set: function () {
          throw new TypeError("SISO Sealed Brick Table: overwriting DQF.bricks is forbidden (CLASS-35).");
        },
        enumerable: true,
        configurable: false
      });
    } else {
      DQF.bricks = bricksReadOnlyView;
    }
    DQF.brickOrder = brickOrder;
    DQF.data = dataPacks;
    DQF.dataOrder = dataOrder;
    DQF.packs = nativePacks;
    DQF.packOrder = packOrder;
    DQF.apps = apps;
    DQF.appOrder = appOrder;
    DQF.activeApp = DQF.activeApp || null;
    DQF.deckMode = Boolean(DQF.deckMode);
    DQF.installers = installers;
    DQF.cleanZero = cleanZero;
    DQF.deepEq = deepEq;
    DQF.assertSisoBrick = assertSisoBrick;
    DQF.assertKeyedSeam = assertKeyedSeam;
    DQF.assertFrameContract = assertFrameContract;
    DQF.assertOrbitalPort = assertOrbitalPort;
    DQF.assertValidCallerId = assertValidCallerId;
    DQF.isVerifyPass = isVerifyPass;
    DQF.registerBrick = registerBrick;
    DQF.bindPort = bindPort;
    DQF.port = function (targetId) { return bindPort("dqf.bus", targetId, false); };
    DQF.defineBrick = defineBrick;
    DQF.setLegacyAlias = setLegacyAlias;
    DQF.chainPorts = chainPorts;
    DQF.duplexLoop = duplexLoop;
    DQF.duplexOrbit = duplexOrbit;
    DQF.createXx1Codec = createXx1Codec;
    DQF.wiringGraph = wiringGraph;
    DQF.describe = describe;
    DQF.getBrickDoc = function (id) { return bricks[id] ? makeFrozenPortFacade(bricks[id]).doc : null; };
    DQF.catalog = catalog;
    DQF.auditWiringSpec = auditWiringSpec;
    DQF.auditSignalWiring = auditSignalWiring;
    DQF.formatWiringMapAscii = formatWiringMapAscii;
    DQF.exportAgentBrief = exportAgentBrief;
    DQF.registerData = registerData;
    DQF.getData = getData;
    DQF.computePackTag16 = computePackTag16;
    DQF.registerPack = registerPack;
    DQF.verifyPacks = verifyPacks;
    DQF.registerApp = registerApp;
    DQF.mountApp = mountApp;
    DQF.use = useInstaller;
    DQF.pipe = pipe;
    DQF.hasBrick = hasBrick;
    DQF.verifyBrick = verifyBrick;
    DQF.verifyAll = verifyAll;
    DQF.buildWorkerSource = buildWorkerSource;
    DQF.buildMinimalWorkerSource = buildMinimalWorkerSource;
    return DQF;
  }

  function createDQF(optInstallers) {
    var DQF = {};
    install_siso_bus(DQF);
    if (Array.isArray(optInstallers)) {
      for (var i = 0; i < optInstallers.length; i++) DQF.use(optInstallers[i]);
    }
    return DQF;
  }

  root.DQF = root.DQF || {};
  install_siso_bus(root.DQF);
  root.DQF.install_siso_bus = install_siso_bus;
  root.DQF.createDQF = createDQF;

  // ---- Zero-Closure Modular Worker Bootstrap & DQFCore Bridge ----
  function getCoreInstallers() {
    var D = root.DQF;
    if (D && Array.isArray(D.installers) && D.installers.length > 0) {
      return D.installers.filter(function (fn) {
        return fn.name !== "install_ui_studio";
      });
    }
    return [install_siso_bus];
  }

  function buildCoreKernelSource(targetGlobalExpr) {
    var tgt = targetGlobalExpr || "self";
    var list = getCoreInstallers();
    var lines = ["var __dqfObj = " + tgt + ".DQF || {}; " + tgt + ".DQF = __dqfObj;"];
    for (var i = 0; i < list.length; i++) {
      lines.push("(" + list[i].toString() + ")(__dqfObj);");
    }
    return lines.join("\n");
  }

  function installCoreKernel(env) {
    var target = env || root;
    var dObj = target.DQF || {};
    target.DQF = dObj;
    var list = getCoreInstallers();
    for (var i = 0; i < list.length; i++) list[i](dObj);
    return dObj;
  }

  function fmtScaled2IntCore(num, den) {
    var scaled = Math.trunc((num * 100 + Math.trunc(den / 2)) / Math.max(1, den));
    return Math.trunc(scaled / 100) + "." + String(scaled % 100).padStart(2, "0");
  }

  function fmtScaled1IntCore(num, den) {
    var scaled = Math.trunc((num * 10 + Math.trunc(den / 2)) / Math.max(1, den));
    return Math.trunc(scaled / 10) + "." + String(scaled % 10);
  }

  function buildCoreWorkerSource(expInstallerFn) {
    return (
      '"use strict";\n' +
      buildCoreKernelSource("self") + '\n' +
      (expInstallerFn ? '(' + expInstallerFn.toString() + ')(self.DQF);\n' : '') +
      '(function(){\n' +
      '  var D = self.DQF;\n' +
      '  self.onmessage = function(e){\n' +
      '    var d = e.data || {}, taskId = d.taskId;\n' +
      '    try {\n' +
      '      if (d.cmd === "ping") { self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
      '      if (d.cmd === "build_sieve") {\n' +
      '        var t0 = Date.now(), pk = D.getCyc24RootPack(d.limit);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { limit: pk.limit, count: pk.count, ms: Date.now() - t0, pack: pk.data.slice(0, pk.count * 5) } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "inject_sieve") { D.injectSharedCyc24Pack(d.limit, d.pack); self.postMessage({ type: "done", taskId: taskId, result: { ok: true } }); return; }\n' +
      '      if (d.cmd === "call") {\n' +
      '        var lastP = Date.now();\n' +
      '        D.setWorkerHook(function(step, mrs, sec, ringMasks){\n' +
      '          var now = Date.now();\n' +
      '          if (now - lastP >= 38) { lastP = now; self.postMessage({ type: "prog", taskId: taskId, step: step, mrs: mrs, sec: sec, ringMasks: ringMasks || null }); }\n' +
      '        });\n' +
      '        var res = D[d.fn].apply(D, d.args || []);\n' +
      '        D.setWorkerHook(null);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: res });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "upgrade_bpsw") {\n' +
      '        var tu = Date.now(), okU = D.certifyPrime(D.zFromDec(d.primeStr), false);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { ok: okU, ms: Date.now() - tu } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "decode_wire") {\n' +
      '        var rawW = D.hexToBytes(d.hex);\n' +
      '        if (rawW[0] === 0x03 && rawW[rawW.length - 1] === 0x9E) {\n' +
      '          var m3 = D.decodeMersenneMode3(rawW);\n' +
      '          var ratio10 = Math.trunc((m3.exponent * 10) / Math.max(1, m3.payloadBits));\n' +
      '          self.postMessage({ type: "done", taskId: taskId, result: { text: "[MODE-3 MERSENNE VERIFIED ✓]\\nExponent P : " + m3.exponent.toLocaleString() + " (~" + m3.approxDigits.toLocaleString() + " digits)\\nPayload    : " + m3.payloadBits + " bits (" + Math.trunc(ratio10 / 10) + "." + (ratio10 % 10) + ":1)" } });\n' +
      '          return;\n' +
      '        }\n' +
      '        var dec = null, lErr = null;\n' +
      '        for (var s = 0; s < 16; s++) { try { dec = D.decodeDescriptor(rawW, s); break; } catch (ex) { if (s === 0) lErr = ex; } }\n' +
      '        if (!dec) throw (lErr || new Error("Chiral16 Mismatch"));\n' +
      '        var cOk = D.certifyPrime(dec.prime, dec.targetBits >= 4096);\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { text: "[STATELESS WIRE & CHIRAL16 VERIFIED ✓]\\nFrame   : " + dec.frameType + "\\nSize    : " + dec.targetBits + " bits | Step t = " + dec.tStep + "\\nTag16   : 0x" + dec.tag16.toString(16).padStart(4, "0").toUpperCase() + " | Certified Prime: " + cOk + "\\nPrime p : " + dec.prime.toString(10) } });\n' +
      '        return;\n' +
      '      }\n' +
      '      if (d.cmd === "heal_wire") {\n' +
      '        var h = D.healSisoWireBlob(new Uint8Array(d.bytes));\n' +
      '        self.postMessage({ type: "done", taskId: taskId, result: { healedHex: D.bytesToHex(h.healedBytes), flippedByte: h.flippedByte, flippedBit: h.flippedBit } });\n' +
      '        return;\n' +
      '      }\n' +
      '      throw new Error("Unknown cmd: " + d.cmd);\n' +
      '    } catch (err) {\n' +
      '      D.setWorkerHook(null);\n' +
      '      self.postMessage({ type: "err", taskId: taskId, error: err && err.message ? err.message : String(err) });\n' +
      '    }\n' +
      '  };\n' +
      '})();\n'
    );
  }

  function createCoreVaultManager() {
    var D = root.DQF;
    var storePort = (D && typeof D.bindPort === "function") ? D.bindPort("dqf.prime_vault", "host.storage", true) : null;
    var vault = [], logMode = "all_runs", seq = 0;
    function syncFromStorage() {
      if (storePort && storePort.ops) {
        var savedList = storePort.ops.get("dqf_prime_vault_v72", null);
        if (Array.isArray(savedList)) {
          vault = savedList;
          if (vault.length > seq) seq = vault.length;
        }
        var sm = storePort.ops.get("dqf_vault_log_mode_v72", "");
        if (sm === "all_runs" || sm === "best_bump" || sm === "strict") logMode = sm;
      }
      return vault;
    }
    syncFromStorage();

    function save() {
      if (storePort && storePort.ops) {
        storePort.ops.set("dqf_prime_vault_v72", vault);
      }
    }
    function setMode(m) {
      logMode = m;
      if (storePort && storePort.ops) storePort.ops.set("dqf_vault_log_mode_v72", m);
    }
    function getMode() { return logMode; }
    function getList() { return vault; }
    function clear() { vault = []; save(); }

    function formatMs(ms) {
      if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return "—";
      var msInt = Math.round(ms);
      if (msInt === 0) return "0 ms";
      return msInt >= 1000 ? (fmtScaled2IntCore(msInt, 1000) + " s") : (msInt + " ms");
    }
    function formatKbps(bps) {
      if (typeof bps !== "number" || !Number.isFinite(bps) || bps <= 0) return "—";
      var bInt = Math.round(bps);
      return bInt >= 1000 ? (fmtScaled1IntCore(bInt, 1000) + " kb/s") : (bInt + " b/s");
    }
    function telemetry(res) {
      var bits = Number(res.bits) || (res.primeStr && /^[0-9]+$/.test(String(res.primeStr)) && D && D.zFromDec ? D.zFromDec(res.primeStr).bitLength() : 0);
      var digits = Number(res.digits) || (res.primeStr ? String(res.primeStr).length : 0);
      var wBits = Number(res.wireBits) || (res.wireHex ? (String(res.wireHex).replace(/^0x/i, "").length >> 1) * 8 : 48) || 48;
      var hasT = typeof res.wallMs === "number" && Number.isFinite(res.wallMs) && res.wallMs >= 0;
      var wallMs = hasT ? Math.max(1, Math.round(res.wallMs)) : null;
      var mrCalls = (typeof res.mrCalls === "number" && res.mrCalls > 0) ? Math.round(res.mrCalls) : null;
      var msPerMr = (wallMs !== null && mrCalls !== null) ? Math.max(1, Math.round(wallMs / mrCalls)) : null;
      var bitsPerSec = (wallMs !== null && bits > 0) ? Math.trunc((bits * 1000) / wallMs) : null;
      var digitsPerSec = (wallMs !== null && digits > 0) ? Math.trunc((digits * 1000) / wallMs) : null;
      var wireRatio = (bits > 0 && wBits > 0) ? Math.trunc(bits / wBits) : null;
      return { bits: bits, digits: digits, wireBits: wBits, wallMs: wallMs, mrCalls: mrCalls, msPerMr: msPerMr, bitsPerSec: bitsPerSec, digitsPerSec: digitsPerSec, wireRatio: wireRatio };
    }

    function logRun(res, opts) {
      if (!res || !res.primeStr) return;
      var o = opts || {}; if (o.skipVault) return;
      if (!o._batchSyncDone) syncFromStorage();
      var cleanHex = String(res.wireHex || "").replace(/^0x/i, "");
      var tm = telemetry(res), mode = o.forceMode || logMode;
      var nowStr = (res.time && o.keepTime) ? res.time : new Date().toLocaleTimeString();
      var exIdx = -1;
      for (var i = 0; i < vault.length; i++) if (vault[i].primeStr === res.primeStr) { exIdx = i; break; }

      if (mode === "all_runs" && !o.isImportDedup) {
        var ph = 0; for (var j = 0; j < vault.length; j++) if (vault[j].primeStr === res.primeStr) ph++;
        vault.unshift({
          runId: ++seq, hits: ph + 1, time: nowStr, bits: tm.bits, digits: tm.digits,
          wallMs: tm.wallMs, mrCalls: tm.mrCalls, msPerMr: tm.msPerMr, bitsPerSec: tm.bitsPerSec, digitsPerSec: tm.digitsPerSec,
          wireRatio: tm.wireRatio, sector: res.sector, phase: res.phase, wireHex: cleanHex, wireBits: tm.wireBits,
          tag16: res.tag16 || 0, tStep: res.tStep || 0, is2D: Boolean(res.is2D), isProven: Boolean(res.isProven),
          fastCert: Boolean(res.fastCert), coordsStr: res.coordsStr || [], freeSqrt2Str: res.freeSqrt2Str || null,
          ringMasks: res.ringMasks || null, gateEdgeStr: res.gateEdgeStr || null,
          primeStr: res.primeStr, primePreview: res.primeStr.slice(0, 26)
        });
        if (vault.length > 500) vault.pop();
        save(); return;
      }
      if (exIdx < 0) {
        vault.unshift({
          runId: ++seq, hits: res.hits || 1, time: nowStr, bits: tm.bits, digits: tm.digits,
          wallMs: tm.wallMs, mrCalls: tm.mrCalls, msPerMr: tm.msPerMr, bitsPerSec: tm.bitsPerSec, digitsPerSec: tm.digitsPerSec,
          wireRatio: tm.wireRatio, sector: res.sector, phase: res.phase, wireHex: cleanHex, wireBits: tm.wireBits,
          tag16: res.tag16 || 0, tStep: res.tStep || 0, is2D: Boolean(res.is2D), isProven: Boolean(res.isProven),
          fastCert: Boolean(res.fastCert), coordsStr: res.coordsStr || [], freeSqrt2Str: res.freeSqrt2Str || null,
          ringMasks: res.ringMasks || null, gateEdgeStr: res.gateEdgeStr || null,
          primeStr: res.primeStr, primePreview: res.primeStr.slice(0, 26)
        });
        if (vault.length > 500) vault.pop();
      } else {
        var ex = vault[exIdx]; ex.hits = (ex.hits || 1) + 1;
        if (tm.wallMs !== null && (!ex.wallMs || (mode === "best_bump" && tm.wallMs < ex.wallMs) || o.isCertUpgrade)) {
          ex.wallMs = tm.wallMs; ex.mrCalls = tm.mrCalls; ex.msPerMr = tm.msPerMr; ex.bitsPerSec = tm.bitsPerSec;
        }
        if (ex.fastCert && res.fastCert === false) ex.fastCert = false;
        if (!ex.isProven && res.isProven) ex.isProven = true;
        if (mode === "best_bump" && exIdx > 0) { ex.time = nowStr; vault.splice(exIdx, 1); vault.unshift(ex); }
      }
      save();
    }

    function deduplicate() {
      syncFromStorage();
      var before = vault.length, uniq = [], seen = {};
      for (var i = 0; i < vault.length; i++) {
        var v = vault[i]; if (!v || !v.primeStr) continue;
        if (seen[v.primeStr] === undefined) { v.hits = v.hits || 1; seen[v.primeStr] = uniq.length; uniq.push(v); }
        else {
          var ex = uniq[seen[v.primeStr]]; ex.hits = (ex.hits || 1) + (v.hits || 1);
          if (v.wallMs && (!ex.wallMs || v.wallMs < ex.wallMs)) { ex.wallMs = v.wallMs; ex.mrCalls = v.mrCalls; ex.msPerMr = v.msPerMr; ex.bitsPerSec = v.bitsPerSec; }
          if (!ex.isProven && v.isProven) ex.isProven = true;
        }
      }
      vault = uniq; save(); return before - uniq.length;
    }

    function exportTxt() {
      var hdr = "=========================================================================\nDQF-V12_48 ZERO-BIGINT MODULAR SISO PRIME VAULT & SIEVE-GATE LEDGER\nExported : " + new Date().toLocaleString() + "\nCaptured : " + vault.length + " Primes\n=========================================================================\n\n";
      return hdr + vault.map(function (v, idx) {
        var tm = telemetry(v), cert = v.isProven ? "100% PROVEN" : (v.fastCert ? "SPP-2" : "SL2(Z) BPSW");
        var stL = tm.wallMs !== null ? ("Harvest: " + formatMs(tm.wallMs) + " (" + Math.round(tm.wallMs) + " ms) | Speed: " + formatKbps(tm.bitsPerSec) + (tm.mrCalls ? " | Tests: " + tm.mrCalls + " MR (" + tm.msPerMr + " ms/MR)" : "")) : "Harvest: untimed";
        return "#" + (idx + 1) + " [" + tm.bits + "b (" + tm.digits + "d) | Sector " + v.sector + " mod 8 | " + cert + " | Logged " + v.time + "]\nPhase : " + v.phase + " | Wire: 0x" + v.wireHex + " (" + tm.wireBits + "b, " + (tm.wireRatio || "—") + ":1)\n" + stL + "\n" + v.primeStr + "\n";
      }).join("\n");
    }

    function exportCsv() {
      var hdr = "time,bits,digits,harvest_ms,mr_calls,ms_per_mr,bits_per_sec,wire_bits,wire_ratio,sector,cert,phase,t_step,gate_edge,wireHex,prime\n";
      return hdr + vault.map(function (v) {
        var tm = telemetry(v), cert = v.isProven ? "100%_PROVEN" : (v.fastCert ? "SPP-2" : "SL2(Z)_BPSW");
        return ['"' + (v.time || "") + '"', tm.bits, tm.digits, tm.wallMs || "", tm.mrCalls || "", tm.msPerMr || "", tm.bitsPerSec || "", tm.wireBits, tm.wireRatio || "", v.sector, cert, '"' + String(v.phase || "") + '"', v.tStep || 0, '"' + (v.gateEdgeStr || "") + '"', "0x" + v.wireHex, v.primeStr].join(",");
      }).join("\n");
    }

    function importRaw(rawText) {
      var tr = String(rawText || "").trim(), arr = [];
      if (tr.charAt(0) === "[") arr = JSON.parse(tr);
      else {
        var lines = tr.split("\n"), i = 0;
        while (i < lines.length) {
          var ln = lines[i].trim();
          if (ln.charAt(0) === "#" && ln.indexOf(" | Sector ") > 0) {
            var lb = ln.indexOf("["), rb = ln.lastIndexOf("]");
            var pLn = (lines[i + 1] || "").trim(), dLn = (lines[i + 3] || "").trim();
            if (lb > 0 && rb > lb && pLn.indexOf("Phase") === 0 && dLn.length > 5) {
              var pts = ln.slice(lb + 1, rb).split("|").map(function (s) { return s.trim(); });
              var pPts = pLn.split("|"), wRaw = (pPts[1] || "").trim(), ox = wRaw.indexOf("0x"), sp = wRaw.indexOf(" ", ox + 2);
              var wh = ox >= 0 ? wRaw.slice(ox + 2, sp > 0 ? sp : undefined).trim().toLowerCase() : "";
              arr.push({ bits: parseInt(pts[0], 10) || 0, digits: dLn.length, sector: parseInt(pts[1].replace("Sector", ""), 10) || 1, isProven: (pts[2] || "").indexOf("PROVEN") >= 0, fastCert: (pts[2] || "").indexOf("SPP-2") >= 0, time: (pts[3] || "").replace("Logged", "").trim(), phase: (pPts[0] || "").replace("Phase", "").replace(":", "").trim(), wireHex: wh, primeStr: dLn });
              i += 4; continue;
            }
          }
          i++;
        }
      }
      if (!arr.length) throw new Error("No valid prime entries found");
      syncFromStorage();
      var added = 0, ded = (logMode !== "all_runs");
      for (var k = arr.length - 1; k >= 0; k--) { var b = vault.length; logRun(arr[k], { keepTime: true, isImportDedup: ded, _batchSyncDone: true }); if (vault.length > b) added++; }
      return added;
    }

    return {
      getList: getList, getMode: getMode, setMode: setMode, clear: clear, syncFromStorage: syncFromStorage,
      formatMs: formatMs, formatKbps: formatKbps, telemetry: telemetry,
      logRun: logRun, deduplicate: deduplicate, exportTxt: exportTxt, exportCsv: exportCsv, importRaw: importRaw
    };
  }

  root.DQFCore = {
    version: "12.48.0",
    installKernel: installCoreKernel,
    buildKernelSource: buildCoreKernelSource,
    buildWorkerSource: buildCoreWorkerSource,
    createVaultManager: createCoreVaultManager
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_siso_bus: install_siso_bus, createDQF: createDQF };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
