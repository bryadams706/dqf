/* @dqf-generated-from src/dqf/siso_bus.kernel.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/siso_bus.kernel.dqf) */
/* ============================================================================
 * Auto-compiled Base (_) KERNEL (siso_bus) by tools/dqfc.py (v3) from src/dqf/siso_bus.kernel.dqf
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfKernel(root) {
  "use strict";

  function install_siso_bus(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0173109:9B29:224:17293";
    function floorShr1(x) {
      return ((x - (x & 1)) / 2) || 0;
    }
    function floorDivPow2V3(num, scalePow2) {
      var rem = scalePow2 <= 1073741824 ? (num & (scalePow2 - 1)) : (((num % scalePow2) + scalePow2) % scalePow2);
      return ((num - rem) / scalePow2) || 0;
    }
    function floorDivPosV3(num, divPos) {
      if (divPos <= 0) throw new RangeError('dqfc.v3 FLOOR_DIV requires positive divisor, got ' + divPos);
      var rem = num % divPos;
      if (rem < 0) rem += divPos;
      return ((num - rem) / divPos) || 0;
    }
    function truncDivV3(a, b) {
      if (b === 0) throw new RangeError('dqfc.v3 TRUNC_DIV division by zero');
      return cleanZero(Math.trunc(a / b));
    }
    function euclidModV3(a, m) {
      if (m <= 0) throw new RangeError('dqfc.v3 EUCLID_MOD requires positive modulus');
      if (m <= 1073741824 && (m & (m - 1)) === 0) return a & (m - 1);
      var r = a % m;
      return (r < 0 ? (r + m) : r) || 0;
    }
    function clampIntV3(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return cleanZero(n < lo ? lo : (n > hi ? hi : n));
    }
    function isSafeIntV3(val) {
      return typeof val === "number" && Number.isSafeInteger(val) && !Object.is(val, -0);
    }
    function assertSafeNonNegZeroInt(val, label) {
      if (typeof val !== "number" || !Number.isSafeInteger(val) || Object.is(val, -0)) {
        throw new RangeError(label + ": expected safe non-(-0) integer, got " + String(val) + " (CLASS-39).");
      }
      return cleanZero(val);
    }
    function copyIntArray(vec) {
      var out = [];
      for (var i = 0; i < vec.length; i++) {
        out.push(assertSafeNonNegZeroInt(vec[i], "dqf vector[" + i + "]"));
      }
      return out;
    }
    function utf8EncodeV3(s) {
      var str = String(s === undefined || s === null ? "" : s);
      if (typeof TextEncoder !== "undefined") { return new TextEncoder().encode(str); }
      var bytes = [];
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i);
        if (c < 128) { bytes.push(c); }
        else if (c < 2048) { bytes.push(192 | (c >>> 6), 128 | (c & 63)); }
        else if (c >= 55296 && c <= 56319 && i + 1 < str.length) {
          var c2 = str.charCodeAt(i + 1);
          if (c2 >= 56320 && c2 <= 57343) {
            var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);
            bytes.push(240 | (cp >>> 18), 128 | ((cp >>> 12) & 63), 128 | ((cp >>> 6) & 63), 128 | (cp & 63));
            i++;
          } else { bytes.push(239, 191, 189); }
        } else if (c >= 56320 && c <= 57343) { bytes.push(239, 191, 189); }
        else { bytes.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63)); }
      }
      return new Uint8Array(bytes);
    }
    function utf8DecodeV3(u8, strict) {
      if (typeof TextDecoder !== "undefined") {
        return strict ? new TextDecoder("utf-8", { fatal: true }).decode(u8) : new TextDecoder("utf-8").decode(u8);
      }
      var out = "";
      var len = u8 ? u8.length : 0;
      var i = 0;
      while (i < len) {
        var b0 = u8[i] & 255;
        if (b0 < 128) { out += String.fromCharCode(b0); i++; }
        else if (b0 >= 194 && b0 <= 223) {
          if (i + 1 >= len || (u8[i + 1] & 192) !== 128) {
            if (strict) throw new TypeError("Invalid 2-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 31) << 6) | (u8[i + 1] & 63)); i += 2; }
        } else if (b0 >= 224 && b0 <= 239) {
          var b1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var b2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          if (i + 2 >= len || (b1 & 192) !== 128 || (b2 & 192) !== 128 || (b0 === 224 && b1 < 160) || (b0 === 237 && b1 >= 160)) {
            if (strict) throw new TypeError("Invalid 3-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 15) << 12) | ((b1 & 63) << 6) | (b2 & 63)); i += 3; }
        } else if (b0 >= 240 && b0 <= 244) {
          var q1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var q2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          var q3 = i + 3 < len ? (u8[i + 3] & 255) : 0;
          if (i + 3 >= len || (q1 & 192) !== 128 || (q2 & 192) !== 128 || (q3 & 192) !== 128 || (b0 === 240 && q1 < 144) || (b0 === 244 && q1 >= 144)) {
            if (strict) throw new TypeError("Invalid 4-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else {
            var cp4 = (((b0 & 7) << 18) | ((q1 & 63) << 12) | ((q2 & 63) << 6) | (q3 & 63)) - 65536;
            out += String.fromCharCode(55296 + (cp4 >>> 10), 56320 + (cp4 & 1023)); i += 4;
          }
        } else {
          if (strict) throw new TypeError("Invalid UTF-8 lead byte.");
          out += "\uFFFD"; i++;
        }
      }
      return out;
    }

    var ALLOWED_CALLER_NS = ["dqf", "z2", "zint", "wire", "host", "ui", "app", "pipe", "chain", "loop", "worker", "tool", "test", "pack"];
    var VALID_ROSETTA_IDS = {"KERNEL": 1, "L01": 1, "L02": 1, "L03": 1, "L04": 1, "L05": 1, "L06": 1, "L07": 1, "L08": 1, "L09": 1, "L10": 1, "L11": 1, "L12": 1, "L04_EXT_PROTH_Z2": 1, "L10_EXT_QUAD4": 1, "L12_EXT_4BAND": 1, "S08": 1, "S09": 1, "S10": 1, "S11": 1, "S12": 1, "S13": 1, "S14": 1, "S15": 1, "S16": 1, "S17": 1, "S18": 1, "S19": 1, "S20": 1, "S21": 1, "S22": 1, "S23": 1, "S24": 1, "S25": 1, "S26": 1, "S27": 1, "S28": 1, "S29": 1, "S30": 1, "S31": 1, "S32": 1, "S33": 1, "S34": 1, "S35": 1, "S36": 1, "S37": 1, "S38": 1, "S39": 1, "S40": 1, "S41": 1, "S42": 1, "S43": 1, "S44": 1, "S45": 1, "S46": 1, "S47": 1, "S48": 1, "S49": 1, "S50": 1, "S51": 1, "S52": 1, "S53": 1, "S54": 1, "S55": 1, "S56": 1, "S57": 1, "S58": 1, "S59": 1, "S60": 1, "S61": 1, "S62": 1, "S63": 1, "S64": 1, "S65": 1, "S66": 1, "S67": 1, "S68": 1, "S69": 1, "S70": 1, "S71": 1, "S72": 1, "S73": 1, "S74": 1, "S75": 1, "S76": 1, "S77": 1, "S78": 1, "S79": 1, "S80": 1, "S81": 1, "S82": 1, "S83": 1, "S84": 1, "S85": 1, "S86": 1, "S87": 1, "S88": 1, "S89": 1};
    var EXCLUSIVE_WIRING_ROLES = {"cabinet_ir": 1, "console_eq": 1, "bus_comp": 1, "master_limiter": 1, "dc_output_block": 1, "ecc_frame_seal": 1};
    var ROSETTA_ENTITY_REFS = {"host.storage": ["KERNEL", "S23"], "host.clipboard": ["KERNEL"], "host.file_io": ["KERNEL"], "host.pcm_int24": ["KERNEL", "S20"], "host.mic_int16": ["KERNEL", "S20"], "host.entropy": ["KERNEL", "S17"], "dqf.sfx_cartridge": ["KERNEL", "L01", "S20"], "dqf.ambient_loop": ["KERNEL", "L02", "S17"], "ui.lens": ["KERNEL", "L02", "S38"], "z2.p0_quadrature": ["KERNEL", "L01", "L02", "L10"], "z2.p6_pell_unit": ["KERNEL", "L04", "L09", "L10"], "dqf.prng_weyl": ["KERNEL", "S17"], "zint.uleb128": ["KERNEL", "L04", "S23"], "dqf.nafrho": ["L01", "L02", "L10"], "dqf.l02_tape": ["L02", "L10", "L12", "S08", "S09", "S10", "S37", "S38"], "dqf.lattice_cover": ["L01", "L11", "S27"], "dqf.vec_expr": ["KERNEL", "L01", "L10"], "dqf.s20_damper": ["L12", "L10_EXT_QUAD4", "L12_EXT_4BAND", "S15", "S18", "S20", "S38"], "wire.lz62": ["KERNEL", "L02"], "wire.lz62_bundle": ["KERNEL", "S23", "S33"], "wire.pack_bare_prose": ["KERNEL", "S23", "S33"], "wire.pack_domain_skin": ["KERNEL", "S23", "S33"], "wire.pack_kinematic_lexicon": ["KERNEL", "S23", "S33"], "wire.pack_style_harvester": ["KERNEL", "S23", "S33"], "dqf.kinematic_lexicon": ["KERNEL", "L01", "L10"], "dqf.variation_gravity": ["KERNEL", "L01", "L12", "S17", "S23", "S38"], "dqf.bare_prose": ["KERNEL", "L01", "S17", "S20"], "dqf.kinematic_twin": ["KERNEL", "L01", "L02", "S20", "S23", "S38"], "dqf.domain_skin": ["KERNEL", "L01"], "wire.radix5_48": ["L10", "L12", "S23"], "wire.fermat_ecc48": ["KERNEL", "L04", "S23", "S35"], "dqf.q64_canvas": ["KERNEL", "L01", "S25"], "dqf.wire_ecc": ["KERNEL", "L12", "S23", "S33"], "dqf.csv_cartridge": ["KERNEL", "L01", "S23"], "dqf.problem_solver": ["KERNEL", "L01", "L10", "L12", "S20"], "dqf.agent_turn": ["KERNEL", "S20", "S38"], "wire.agent_0xdb": ["KERNEL", "S20", "S23"], "dqf.guitar_arranger": ["KERNEL", "L01", "L02", "S17"], "dqf.gravity_baseline": ["KERNEL", "L01", "S17", "S23"], "dqf.part_generators": ["KERNEL", "L02", "S17", "S38"], "dqf.interest_scanner": ["KERNEL", "L01", "L12", "S20"], "dqf.orbital_band_field": ["KERNEL", "L01", "L02", "L12"], "dqf.macro_song_form": ["KERNEL", "L01", "L12"], "dqf.full_band_kit": ["KERNEL", "L01", "L02", "S17", "S20", "S23"], "dqf.qsp_filter": ["KERNEL", "L01", "L12_EXT_4BAND", "S20", "S38", "S78"], "dqf.distortion_cartridge": ["KERNEL", "L01", "S23"], "dqf.fx_rack": ["KERNEL", "L01", "S20", "S23"], "dqf.cymbal_cartridge": ["KERNEL", "L01", "L12", "S17", "S20", "S23", "S26", "S34"], "dqf.music_lattice": ["KERNEL", "L01", "L02", "S08", "S20"], "dqf.gravity_cartridge": ["KERNEL", "L01", "S20", "S23"], "dqf.genre_cartridge": ["KERNEL", "L01", "L02", "S17"], "dqf.chord_progression": ["L02", "L12", "S08", "S23"], "dqf.song_producer": ["KERNEL", "L01", "L02", "S20", "S38"], "dqf.orbital_song": ["KERNEL", "L01", "L02", "L12", "S20"], "dqf.midi_ji": ["KERNEL", "L02"], "dqf.riff_album": ["KERNEL", "S23"], "dqf.writers_room": ["KERNEL", "L01", "L02", "S17", "S23"], "dqf.style_harvester": ["KERNEL", "L01", "L02", "S23"], "dqf.music_core": ["KERNEL", "L01", "L02", "L10_EXT_QUAD4", "L12_EXT_4BAND", "S17", "S20"], "dqf.channel_interest": ["KERNEL", "L01", "L12", "S20", "S23"], "dqf.vocal_harmonics": ["KERNEL", "L01", "L02", "S20", "S23"], "dqf.acoustic_unplugged": ["KERNEL", "L01", "L02", "S20", "S23"], "dqf.chamber_rock_palette": ["KERNEL", "L01", "L02", "S20", "S23"], "dqf.harmony_solo": ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"], "dqf.lead_vocal": ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"], "dqf.guitar_waveguide": ["KERNEL", "L01", "L02", "S20", "S23"], "dqf.guitar_tab": ["KERNEL", "L01", "L02", "S23"], "dqf.vocal_coach": ["KERNEL", "L01", "L02", "L12", "S20", "S23"], "dqf.tone_forge": ["KERNEL", "L01", "L02", "S20", "S23"], "dqf.fourier_synth": ["KERNEL", "L01", "L04_EXT_PROTH_Z2", "S17", "S23", "S27", "S35", "S36"], "dqf.voice_foundry": ["KERNEL", "L01", "L12", "S17", "S20", "S36"], "dqf.rosetta_synth": ["KERNEL", "L01", "L02", "L04", "L10_EXT_QUAD4", "L12", "L12_EXT_4BAND", "S17", "S20", "S26", "S27", "S34", "S36", "S38", "S44", "S50", "S51", "S66", "S73", "S77", "S78", "S88"], "dqf.orbital_stacked_voice": ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S27", "S38", "S44", "S47", "S50", "S51"], "dqf.svt_bass": ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S17", "S27", "S38", "S44", "S47", "S50", "S51", "S66", "S88"], "dqf.osc_rotor": ["KERNEL", "S27", "S36", "S38"], "dqf.env_s20": ["KERNEL", "L01", "L12_EXT_4BAND", "S19", "S20", "S38"], "dqf.air_s17": ["KERNEL", "S17"], "dqf.orbit_couple": ["KERNEL", "L01", "S17", "S21", "S26", "S27", "S33", "S34", "S36", "S38"], "dqf.galois_dac": ["KERNEL", "L01", "L10_EXT_QUAD4", "L12"], "dqf.orbital_wave_transducer": ["KERNEL", "L01", "S17", "S19", "S20", "S21", "S26", "S33", "S34", "S36", "S38"], "dqf.sub_transient_air": ["KERNEL", "L01", "S17"], "dqf.sub_periodic_attack": ["KERNEL", "L01", "S21", "S27", "S33", "S34", "S36", "S38"], "dqf.sub_periodic_sustain": ["KERNEL", "L01", "S21", "S27", "S33", "S34", "S36", "S38"], "dqf.sub_dual_decay": ["KERNEL", "L01", "S20", "S38"], "dqf.base_string": ["KERNEL", "L01", "S20", "S21", "S33", "S36", "S38"], "dqf.base_glottis": ["KERNEL", "L01", "S17", "S19", "S20", "S36", "S38"], "dqf.base_membrane": ["KERNEL", "L01", "S19", "S20", "S34", "S36", "S38"], "dqf.base_plate": ["KERNEL", "L01", "S17", "S20", "S26", "S34", "S36", "S38"], "dqf.poly_string_deck": ["KERNEL", "L01", "L12", "S20", "S21", "S31", "S33", "S36", "S38"], "dqf.vocal_tract_l2": ["KERNEL", "L01", "L12", "S17", "S19", "S20", "S36", "S38"], "dqf.drum_shell_snare_l2": ["KERNEL", "L01", "S17", "S19", "S20", "S34", "S36", "S38"], "dqf.bronze_cymbal_l2": ["KERNEL", "L01", "S17", "S20", "S26", "S34", "S36", "S38"], "dqf.l12_amp_cabinet": ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S20", "S36", "S38"], "dqf.s26_timber_room": ["KERNEL", "L01", "L10_EXT_QUAD4", "L12", "S20", "S26"], "dqf.s31_band_turnaround": ["KERNEL", "L01", "L12", "L12_EXT_4BAND", "S20", "S26", "S31", "S38"], "dqf.ref_amp": ["KERNEL", "L01", "L12", "S20", "S23"], "dqf.wasm_qsp_int24": ["KERNEL", "L01", "S20"], "dqf.prime_wire": ["L03", "L04", "L05", "L06", "L11", "L12", "L04_EXT_PROTH_Z2", "S09", "S10", "S11", "S16", "S23", "S26", "S34", "S35", "S37", "S39"], "dqf.feedback_seal": ["KERNEL", "S23"], "dqf.ui_math_q64": ["KERNEL", "L01", "S25"], "dqf.ui_q64_trig": ["KERNEL", "L01", "S25"], "dqf.page_cartridge": ["KERNEL", "L01", "S23"], "dqf.sieve_kitter": ["KERNEL", "L01", "L02", "L04", "L12_EXT_4BAND", "S08", "S20", "S23", "S28", "S32", "S38"], "dqf.synchro_gear_frame": ["KERNEL", "L02", "L12_EXT_4BAND", "S20", "S27", "S38"], "dqf.synchro_transmission": ["KERNEL", "L01", "L02", "L12_EXT_4BAND", "S20", "S21", "S27", "S36", "S38"], "pipe.pair_l02_radix5": ["KERNEL", "L02", "L10", "L12", "S23"], "app.rosetta_solver": ["KERNEL", "L01", "L02", "L12", "S08", "S20", "S38"], "app.music_lab": ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"], "app.ui_playground": ["KERNEL", "L01", "S20", "S23"], "app.studio_v4": ["KERNEL", "L01", "L04", "L12", "L12_EXT_4BAND", "S17", "S20", "S26", "S27", "S31", "S34", "S36", "S38"]};
    var BRICK_CANONICAL_PINS = {"host.storage": {"in": "host_kv_frame", "out": "host_kv_frame"}, "host.clipboard": {"in": "utf8_text", "out": "utf8_text"}, "host.file_io": {"in": "file_blob_spec", "out": "file_blob_spec"}, "host.pcm_int24": {"in": "pcm_int24_48k", "out": "pcm_int24_48k"}, "host.mic_int16": {"in": "pcm_int16_48k", "out": "pcm_int16_48k"}, "host.entropy": {"in": "u32_seed", "out": "u32_seed"}, "dqf.sfx_cartridge": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.ambient_loop": {"in": "ambient_tick", "out": "ambient_tick"}, "ui.lens": {"in": "lens_frame", "out": "lens_frame"}, "z2.p0_quadrature": {"in": "z2_pair", "out": "z2_pair"}, "z2.p6_pell_unit": {"in": "z2_pair", "out": "z2_pair"}, "dqf.prng_weyl": {"in": "u32_seed", "out": "u32_seed"}, "zint.uleb128": {"in": "zint_limbs", "out": "u8_wire"}, "dqf.nafrho": {"in": "z2_pair", "out": "nafrho_packet"}, "dqf.l02_tape": {"in": "z2_pair", "out": "l02_ops"}, "dqf.lattice_cover": {"in": "lattice_query", "out": "lattice_cover_set"}, "dqf.vec_expr": {"in": "vec_expr_str", "out": "z2_pair"}, "dqf.s20_damper": {"in": "s20_frame", "out": "s20_frame"}, "wire.lz62": {"in": "utf8_wire", "out": "utf8_wire"}, "wire.lz62_bundle": {"in": "json_tree", "out": "lz62_bundle"}, "wire.pack_bare_prose": {"in": "u16_probe", "out": "u16_probe"}, "wire.pack_domain_skin": {"in": "u16_probe", "out": "u16_probe"}, "wire.pack_kinematic_lexicon": {"in": "u16_probe", "out": "u16_probe"}, "wire.pack_style_harvester": {"in": "u16_probe", "out": "u16_probe"}, "dqf.kinematic_lexicon": {"in": "lex_descriptor", "out": "u32_lex_word"}, "dqf.variation_gravity": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.bare_prose": {"in": "prose_spec", "out": "z2_pair"}, "dqf.kinematic_twin": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.domain_skin": {"in": "skin_term_key", "out": "utf8_text"}, "wire.radix5_48": {"in": "z2_pair", "out": "utf8_wire"}, "wire.fermat_ecc48": {"in": "ecc48_frame_spec", "out": "u8_wire6"}, "dqf.q64_canvas": {"in": "angle_u8", "out": "angle_u8"}, "dqf.wire_ecc": {"in": "utf8_text", "out": "u8_wire"}, "dqf.csv_cartridge": {"in": "csv_table", "out": "utf8_text"}, "dqf.problem_solver": {"in": "solver_pins4", "out": "z2_pair"}, "dqf.agent_turn": {"in": "agent_turn_frame", "out": "agent_turn_frame"}, "wire.agent_0xdb": {"in": "agent_0xdb_spec", "out": "utf8_wire"}, "dqf.music_core": {"in": "ratio_pair", "out": "cents_tenths"}, "dqf.guitar_arranger": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.gravity_baseline": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.part_generators": {"in": "part_gen_frame", "out": "part_gen_frame"}, "dqf.channel_interest": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.interest_scanner": {"in": "song_plan_v3", "out": "interest_report"}, "dqf.orbital_band_field": {"in": "band_bar_frame", "out": "band_bar_frame"}, "dqf.macro_song_form": {"in": "macro_form_spec", "out": "macro_form_bars"}, "dqf.full_band_kit": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.vocal_harmonics": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.acoustic_unplugged": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.chamber_rock_palette": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.harmony_solo": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.lead_vocal": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.guitar_waveguide": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.qsp_filter": {"in": "qsp_split_frame", "out": "qsp_split_frame"}, "dqf.distortion_cartridge": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.fx_rack": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.cymbal_cartridge": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.music_lattice": {"in": "z2_pair", "out": "l02_orbit"}, "dqf.gravity_cartridge": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.genre_cartridge": {"in": "genre29_spec", "out": "genre29_code"}, "dqf.chord_progression": {"in": "z2_or_cx1_spec", "out": "chord_prog_or_cx1"}, "dqf.song_producer": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.orbital_song": {"in": "song_plan_spec", "out": "song_plan_v3"}, "dqf.midi_ji": {"in": "midi_ji_spec", "out": "u8_smf_bytes"}, "dqf.riff_album": {"in": "riff_album_obj", "out": "utf8_json"}, "dqf.guitar_tab": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.vocal_coach": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.tone_forge": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.fourier_synth": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.voice_foundry": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.rosetta_synth": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.orbital_stacked_voice": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.svt_bass": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.osc_rotor": {"in": "rotor_state_frame", "out": "rotor_state_frame"}, "dqf.env_s20": {"in": "env_s20_frame", "out": "env_s20_frame"}, "dqf.air_s17": {"in": "air_s17_frame", "out": "air_s17_frame"}, "dqf.orbit_couple": {"in": "orbit_couple_state", "out": "orbit_couple_state"}, "dqf.galois_dac": {"in": "z2_rail_bus", "out": "pcm_int24_48k"}, "dqf.orbital_wave_transducer": {"in": "orbital_wave_state", "out": "orbital_wave_state"}, "dqf.sub_transient_air": {"in": "transient_air_cmd", "out": "pcm_rail_int24"}, "dqf.sub_periodic_attack": {"in": "periodic_attack_cmd", "out": "z2_rail_bus"}, "dqf.sub_periodic_sustain": {"in": "periodic_sustain_cmd", "out": "z2_rail_bus"}, "dqf.sub_dual_decay": {"in": "dual_decay_cmd", "out": "z2_rail_bus"}, "dqf.base_string": {"in": "base_string_cmd", "out": "clean_string_bus"}, "dqf.base_glottis": {"in": "base_glottis_cmd", "out": "glottal_source_bus"}, "dqf.base_membrane": {"in": "base_membrane_cmd", "out": "membrane_source_bus"}, "dqf.base_plate": {"in": "base_plate_cmd", "out": "plate_source_bus"}, "dqf.poly_string_deck": {"in": "poly_string_cmd", "out": "poly_string_bus"}, "dqf.vocal_tract_l2": {"in": "vocal_tract_cmd", "out": "vocal_voice_bus"}, "dqf.drum_shell_snare_l2": {"in": "drum_shell_cmd", "out": "drum_kit_voice_bus"}, "dqf.bronze_cymbal_l2": {"in": "bronze_cymbal_cmd", "out": "cymbal_voice_bus"}, "dqf.l12_amp_cabinet": {"in": "l12_amp_cmd", "out": "z2_rail_bus"}, "dqf.s26_timber_room": {"in": "s26_room_cmd", "out": "z2_rail_bus"}, "dqf.s31_band_turnaround": {"in": "s31_turnaround_cmd", "out": "z2_rail_bus"}, "dqf.ref_amp": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.wasm_qsp_int24": {"in": "fir128_spec", "out": "pcm_int24_48k"}, "dqf.writers_room": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.style_harvester": {"in": "style_source", "out": "style_rig_v1"}, "dqf.prime_wire": {"in": "prime_wire_spec", "out": "u8_wire"}, "dqf.feedback_seal": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.ui_math_q64": {"in": "angle_u8", "out": "angle_u8"}, "dqf.ui_q64_trig": {"in": "angle_u8", "out": "angle_u8"}, "dqf.page_cartridge": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.sieve_kitter": {"in": "xx1_spec", "out": "xx1_code"}, "dqf.synchro_gear_frame": {"in": "synchro_gear_frame", "out": "synchro_gear_frame"}, "dqf.synchro_transmission": {"in": "xx1_spec", "out": "xx1_code"}, "pipe.pair_l02_radix5": {"in": "z2_pair", "out": "utf8_wire"}};
    /* @dqf-extern-host L26 ALLOW [Function] */
    function kernFnToSource(fn) {
      return Function.prototype.toString.call(fn);
    }

    /* @dqf-extern-host L30 ALLOW [] */
    function kernGetFnVerifiedSeal(fn) {
      return typeof fn._dqfVerifiedSeal === "string" ? fn._dqfVerifiedSeal : "";
    }

    /* @dqf-extern-host L34 ALLOW [] */
    function kernSetFnVerifiedSeal(fn, sealStr) {
      fn._dqfVerifiedSeal = sealStr;
      return sealStr;
    }

    /* @dqf-extern-host L38 ALLOW [Object] */
    function kernFreezeShallow(obj) {
      return Object.freeze ? Object.freeze(obj) : obj;
    }

    /* @dqf-extern-host L42 ALLOW [Object] */
    function kernShallowCloneObj(obj) {
      return Object.assign({}, obj);
    }

    /* @dqf-extern-host L46 ALLOW [ArrayBuffer] */
    function kernIsArrayBufferView(v) {
      return Boolean(v && typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView(v));
    }

    /* @dqf-extern-host L50 ALLOW [ArrayBuffer, Float32Array, Float64Array] */
    function kernIsTypedIntView(v) {
      if (!v || typeof ArrayBuffer === "undefined" || !ArrayBuffer.isView(v)) return false;
      if (typeof Float32Array !== "undefined" && v instanceof Float32Array) return false;
      if (typeof Float64Array !== "undefined" && v instanceof Float64Array) return false;
      return typeof v.length === "number";
    }

    /* @dqf-extern-host L57 ALLOW [] */
    function kernSeamTrampoline() {
      if (!this.box.active) return this.origFn.apply(this.recv, arguments);
      var out = this.origFn.apply(this.recv, arguments);
      this.recordFn(this, arguments, out);
      return out;
    }

    /* @dqf-extern-host L64 ALLOW [DQF, Object, Proxy] */
    function kernSealBricksOnDqf(bricksMap, getFn, setTrap, delTrap, defTrap, ovwTrap) {
      var roView = typeof Proxy === "function"
      ? new Proxy(bricksMap, { set: setTrap, deleteProperty: delTrap, defineProperty: defTrap })
      : bricksMap;
      if (Object.defineProperty) {
      Object.defineProperty(DQF, "bricks", { get: getFn.bind({ view: roView }), set: ovwTrap, enumerable: true, configurable: false });
      } else {
      DQF.bricks = roView;
      }
    }

    /* @dqf-extern-host L75 ALLOW [DQF] */
    function kernMountInitialTables(bOrd, dMap, dOrd, pMap, pOrd, aMap, aOrd, instArr) {
      DQF.brickOrder = bOrd;
      DQF.data = dMap;
      DQF.dataOrder = dOrd;
      DQF.packs = pMap;
      DQF.packOrder = pOrd;
      DQF.apps = aMap;
      DQF.appOrder = aOrd;
      DQF.activeApp = DQF.activeApp || null;
      DQF.deckMode = Boolean(DQF.deckMode);
      DQF.installers = instArr;
    }

    /* @dqf-extern-host L88 ALLOW [DQF] */
    function kernSetDqfProp(propName, val) {
      DQF[propName] = val;
      return val;
    }

    /* @dqf-extern-host L93 ALLOW [DQF] */
    function kernGetDqfProp(propName) {
      return DQF[propName];
    }

    /* @dqf-extern-host L97 ALLOW [DQF] */
    function kernInvokeInstallerOnDqf(fn) {
      fn(DQF);
      return DQF;
    }

    /* @dqf-extern-host L102 ALLOW [DQF] */
    function kernGetLegacyBundleUnpacker() {
      if (DQF.bundle && typeof DQF.bundle.unpack === "function") return DQF.bundle.unpack;
      if (DQF.wire && DQF.wire.bundle && typeof DQF.wire.bundle.unpack === "function") return DQF.wire.bundle.unpack;
      return null;
    }

    /* @dqf-extern-host L108 ALLOW [Date] */
    function kernNowMs() {
      return Date.now();
    }

    /* @dqf-extern-host L112 ALLOW [Date] */
    function kernNowTimeStr() {
      return new Date().toLocaleTimeString();
    }

    /* @dqf-extern-host L116 ALLOW [Date] */
    function kernNowDateTimeStr() {
      return new Date().toLocaleString();
    }

    /* @dqf-extern-host L120 ALLOW [] */
    function kernRoundNum(n) {
      return Math.round(n);
    }

    /* @dqf-extern-host L124 ALLOW [document] */
    function kernGetDocOrNull() {
      return typeof document !== "undefined" ? document : null;
    }

    /* @dqf-extern-host L128 ALLOW [document] */
    function kernCloneAppTemplateIntoStage(appId, stageEl) {
      if (!stageEl || typeof document === "undefined" || !document || typeof document.getElementById !== "function") return;
      var tpl = document.getElementById("tpl-app-" + appId);
      if (tpl && tpl.content) {
      stageEl.innerHTML = "";
      stageEl.appendChild(tpl.content.cloneNode(true));
      }
    }

    /* @dqf-extern-host L137 ALLOW [globalThis, self, window] */
    function kernResolveEnvOrGlobal(env) {
      if (env) return env;
      return typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window);
    }

    var bricks = Object.create(null);
    var brickOrder = [];
    var dataPacks = Object.create(null);
    var dataOrder = [];
    var nativePacks = Object.create(null);
    var packOrder = [];
    var apps = Object.create(null);
    var appOrder = [];
    var installers = [install_siso_bus];
    var portGraph = Object.create(null);
    var portInstallers = Object.create(null);
    var facadeCache = Object.create(null);
    var strictFacadeCache = Object.create(null);
    var edgeFacadeCache = Object.create(null);
    var seamTraceBox = { "active": false };
    var seamEdges = Object.create(null);
    var seamEdgeOrder = [];
    var aotSealManifest = Object.create(null);
    var crc16Lut256 = new Uint16Array(256);
    for (var lutIdx = 0; lutIdx < 256; lutIdx++) {
      var cVal = ((((lutIdx) | 0) << (8)) & 65535);
      for (var lutBit = 0; lutBit < 8; lutBit++) {
        if (((cVal & 32768) !== 0)) {
          cVal = (((((cVal) | 0) << (1)) ^ 4129) & 65535);
        } else {
          cVal = ((((cVal) | 0) << (1)) & 65535);
        }
      }
      crc16Lut256[lutIdx] = cVal;
    }
    var mountedCleanup = null;

    function cleanZero(x) {
      /* @dqf:L432 [= MESH] */
      return ((x === 0) ? 0 : x);
    }

    function defaultPairDatum() {
      /* @dqf:L436 [= MESH] */
      return [0, 0];
    }

    function defaultZeroDatum() {
      /* @dqf:L440 [= MESH] */
      return 0;
    }

    function getBricksReadOnlyView() {
      /* @dqf:L444 [= MESH] */
      return (this).view;
    }

    function throwSealedBrickSet() {
      /* @dqf:L447 [= MESH] */
      throw new TypeError("SISO Sealed Brick Table: mutate bricks strictly via DQF.defineBrick (CLASS-35).");
    }

    function throwSealedBrickDelete() {
      /* @dqf:L450 [= MESH] */
      throw new TypeError("SISO Sealed Brick Table: deleting registered SISO bricks is forbidden (CLASS-35).");
    }

    function throwSealedBrickDefine() {
      /* @dqf:L453 [= MESH] */
      throw new TypeError("SISO Sealed Brick Table: defining raw properties on DQF.bricks is forbidden (CLASS-35).");
    }

    function throwSealedBrickOverwrite() {
      /* @dqf:L456 [= MESH] */
      throw new TypeError("SISO Sealed Brick Table: overwriting DQF.bricks is forbidden (CLASS-35).");
    }

    function stripNonAlnumUpper(sIn) {
      /* @dqf:L461 [= MESH] */
      var s = String((sIn || "")).trim().toUpperCase();
      var out = [];
      for (var i = 0; i < s.length; i++) {
        var cc = s.charCodeAt(i);
        if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 90)))) {
          out.push(String.fromCharCode(cc));
        }
      }
      return out.join("");
    }

    function isUpperHex8(s) {
      /* @dqf:L475 [= MESH] */
      if ((s.length !== 8)) {
        return false;
      }
      for (var i = 0; i < 8; i++) {
        var cc = s.charCodeAt(i);
        var ok = (((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)));
        if ((!ok)) {
          return false;
        }
      }
      return true;
    }

    function isUpperHex4(s) {
      /* @dqf:L487 [= MESH] */
      if ((s.length !== 4)) {
        return false;
      }
      for (var i = 0; i < 4; i++) {
        var cc = s.charCodeAt(i);
        var ok = (((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)));
        if ((!ok)) {
          return false;
        }
      }
      return true;
    }

    function verifyInstallerAotSeal(entityId, installerFn) {
      /* @dqf:L499 [= MESH] */
      if (((typeof (installerFn)) !== "function")) {
        throw new Error((("[! DQF RUNTIME TAMPER BREAKER] '" + String(entityId)) + "' missing AOT-compiled installerFn; compile via `python tools/dqfc.py compile <unit.dqf>`."));
      }
      var instId = String(((installerFn._dqfInstallId || installerFn.name) || ""));
      var cachedSeal = kernGetFnVerifiedSeal(installerFn);
      if (cachedSeal) {
        if (((instId && Object.prototype.hasOwnProperty.call(aotSealManifest, instId)) && (aotSealManifest[instId] !== cachedSeal))) {
          throw new Error((((((((("[! DQF RUNTIME TAMPER BREAKER] Cross-registry SEAL16 mismatch on '" + instId) + "' for '") + String(entityId)) + "' (expected ") + String(aotSealManifest[instId])) + ", got ") + cachedSeal) + ")."));
        }
        return true;
      }
      var raw = kernFnToSource(installerFn);
      var pfx = ("SEAL" + "16:");
      var sIdx = raw.indexOf(pfx);
      if (((sIdx < 0) || ((sIdx + 29) > raw.length))) {
        throw new Error((((("[! DQF RUNTIME TAMPER BREAKER] '" + String(entityId)) + "' (") + (instId || "anonymous")) + ") is missing its AOT compiler SEAL16 stamp. Hand-authored JS is forbidden; re-compile via `python tools/dqfc.py compile`."));
      }
      if ((((raw.charCodeAt((sIdx + 14)) !== 58) || (raw.charCodeAt((sIdx + 19)) !== 58)) || (raw.charCodeAt((sIdx + 23)) !== 58))) {
        throw new Error((("[! DQF RUNTIME TAMPER BREAKER] Malformed SEAL16 delimiter layout in '" + String(entityId)) + "'."));
      }
      var lenStr = raw.slice((sIdx + 7), (sIdx + 14));
      var crcStr = raw.slice((sIdx + 15), (sIdx + 19));
      var f257Str = raw.slice((sIdx + 20), (sIdx + 23));
      var f65537Str = raw.slice((sIdx + 24), (sIdx + 29));
      if (((((!isDigitsOnlyStr(lenStr)) || (!isUpperHex4(crcStr))) || (!isDigitsOnlyStr(f257Str))) || (!isDigitsOnlyStr(f65537Str)))) {
        throw new Error((("[! DQF RUNTIME TAMPER BREAKER] Non-canonical SEAL16 fields in '" + String(entityId)) + "'."));
      }
      var expLen = parseInt(lenStr, 10);
      var expCrc = parseInt(crcStr, 16);
      var expF257 = parseInt(f257Str, 10);
      var expF65537 = parseInt(f65537Str, 10);
      var mStart = (sIdx + 7);
      var mEnd = (sIdx + 29);
      var c1 = (sIdx + 14);
      var c2 = (sIdx + 19);
      var c3 = (sIdx + 23);
      var logicalLen = 0;
      var crc = 32897;
      var f257 = 0;
      var f65537 = 0;
      for (var i = 0; i < raw.length; i++) {
        var cc = (raw.charCodeAt(i) & 65535);
        if ((cc === 13)) {
          continue;
        }
        logicalLen = (logicalLen + 1);
        if ((((((i >= mStart) && (i < mEnd)) && (i !== c1)) && (i !== c2)) && (i !== c3))) {
          cc = 48;
        }
        var bv = ((cc ^ (((cc) >>> 0) >>> (8))) & 255);
        crc = ((((((crc & 255)) | 0) << (8)) ^ crc16Lut256[(((((crc) >>> 0) >>> (8)) ^ bv) & 255)]) & 65535);
        f257 = (((f257 * 3) + cc) % 257);
        f65537 = (((f65537 * 257) + cc) % 65537);
      }
      if (((((logicalLen !== expLen) || (crc !== expCrc)) || (f257 !== expF257)) || (f65537 !== expF65537))) {
        throw new Error((((((((((((((("[! DQF RUNTIME TAMPER BREAKER] Hand-edited @dqf-generated JS detected in '" + String(entityId)) + "' (") + (instId || "installer")) + "): got LEN=") + String(logicalLen)) + "/CRC=0x") + (crc).toString(16).toUpperCase()) + "/F257=") + String(f257)) + "/F65537=") + String(f65537)) + " != sealed ") + raw.slice(sIdx, (sIdx + 29))) + ". Edit the authoritative .dqf unit and run `python tools/dqfc.py compile`."));
      }
      var sealTok = raw.slice(sIdx, (sIdx + 29));
      if (((instId && Object.prototype.hasOwnProperty.call(aotSealManifest, instId)) && (aotSealManifest[instId] !== sealTok))) {
        throw new Error((((((("[! DQF RUNTIME TAMPER BREAKER] Cross-registry SEAL16 mismatch on '" + instId) + "' (expected ") + String(aotSealManifest[instId])) + ", got ") + sealTok) + ")."));
      }
      kernSetFnVerifiedSeal(installerFn, sealTok);
      return true;
    }

    function registerAotSealManifest(manifestMap) {
      /* @dqf:L579 [= MESH] */
      if (((!manifestMap) || ((typeof (manifestMap)) !== "object"))) {
        return aotSealManifest;
      }
      var keys = Object.keys(manifestMap);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if ((((typeof (manifestMap[k])) === "string") && manifestMap[k])) {
          aotSealManifest[k] = manifestMap[k];
        }
      }
      for (var j = 0; j < installers.length; j++) {
        var fn = installers[j];
        if (((typeof (fn)) === "function")) {
          verifyInstallerAotSeal(String(((fn._dqfInstallId || fn.name) || "dqf.installer")), fn);
        }
      }
      return aotSealManifest;
    }

    function isDigitsOnlyStr(sIn) {
      /* @dqf:L599 [= MESH] */
      var s = String((sIn || ""));
      if ((s.length === 0)) {
        return false;
      }
      for (var i = 0; i < s.length; i++) {
        var cc = s.charCodeAt(i);
        if (((cc < 48) || (cc > 57))) {
          return false;
        }
      }
      return true;
    }

    function strip0xPrefix(sIn) {
      /* @dqf:L611 [= MESH] */
      var s = String((sIn || ""));
      if ((((s.length >= 2) && (s.charCodeAt(0) === 48)) && ((s.charCodeAt(1) === 120) || (s.charCodeAt(1) === 88)))) {
        return s.slice(2);
      }
      return s;
    }

    function isValidKeyedCallerFormat(c) {
      /* @dqf:L621 [= MESH] */
      var dot = c.indexOf(".");
      if (((dot <= 0) || (dot >= (c.length - 1)))) {
        return false;
      }
      var ns = c.slice(0, dot);
      if ((ALLOWED_CALLER_NS.indexOf(ns) < 0)) {
        return false;
      }
      for (var i = (dot + 1); i < c.length; i++) {
        var cc = c.charCodeAt(i);
        var ok = (((((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95)) || (cc === 46)) || (cc === 45));
        if ((!ok)) {
          return false;
        }
      }
      return true;
    }

    function pushRosettaWordTok(tokRaw, seen, out, requireKnown) {
      /* @dqf:L636 [= MESH] */
      var t = String((tokRaw || "")).trim().toUpperCase();
      if (((!t) || seen[t])) {
        return;
      }
      if ((requireKnown && (!VALID_ROSETTA_IDS[t]))) {
        return;
      }
      seen[t] = 1;
      out.push(t);
    }

    function scanWordTokensInto(textIn, seen, out, requireKnown) {
      /* @dqf:L646 [= MESH] */
      var s = String((textIn || ""));
      var cur = [];
      for (var i = 0; i < s.length; i++) {
        var cc = s.charCodeAt(i);
        var isW = (((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122))) || ((cc >= 48) && (cc <= 57))) || (cc === 95));
        if (isW) {
          cur.push(String.fromCharCode(cc));
        } else if ((cur.length > 0)) {
          pushRosettaWordTok(cur.join(""), seen, out, requireKnown);
          cur = [];
        }
      }
      if ((cur.length > 0)) {
        pushRosettaWordTok(cur.join(""), seen, out, requireKnown);
      }
    }

    function unpackDocIfSealed(rawDoc) {
      /* @dqf:L666 [= MESH] */
      if (((!rawDoc) || ((typeof (rawDoc)) !== "object"))) {
        return Object.create(null);
      }
      if (((rawDoc._dqfBundle === "LZ62v1") || (((rawDoc.v === 1) || (rawDoc.v === 2)) && (rawDoc.t !== undefined)))) {
        var bPort = bricks["wire.lz62_bundle"];
        if (((bPort && bPort.ops) && ((typeof (bPort.ops.unpack)) === "function"))) {
          return (bPort.ops.unpack(rawDoc).value || Object.create(null));
        }
      }
      return rawDoc;
    }

    function extractRosettaRefs(d, optEntityId) {
      /* @dqf:L679 [= MESH] */
      var out = [];
      var seen = Object.create(null);
      if (Array.isArray(d.rosettaRef)) {
        for (var i = 0; i < d.rosettaRef.length; i++) {
          pushRosettaWordTok(d.rosettaRef[i], seen, out, false);
        }
      } else if ((((typeof (d.rosettaRef)) === "string") && d.rosettaRef)) {
        scanWordTokensInto(d.rosettaRef, seen, out, false);
      }
      if ((((typeof (d.specRef)) === "string") && d.specRef)) {
        scanWordTokensInto(d.specRef, seen, out, true);
      }
      if ((out.length === 0)) {
        var defaults = (optEntityId ? ROSETTA_ENTITY_REFS[optEntityId] : null);
        if (Array.isArray(defaults)) {
          for (var k = 0; k < defaults.length; k++) {
            pushRosettaWordTok(defaults[k], seen, out, false);
          }
        }
      }
      return out;
    }

    function normalizePins(rawPins, optEntityId) {
      /* @dqf:L705 [= MESH] */
      var defP = ((optEntityId && BRICK_CANONICAL_PINS[optEntityId]) ? BRICK_CANONICAL_PINS[optEntityId] : null);
      var inTok = (((rawPins && ((typeof (rawPins.in)) === "string")) && rawPins.in.trim()) ? rawPins.in.trim() : (defP ? defP.in : ""));
      var outTok = (((rawPins && ((typeof (rawPins.out)) === "string")) && rawPins.out.trim()) ? rawPins.out.trim() : (defP ? defP.out : ""));
      if (((!inTok) && (!outTok))) {
        return null;
      }
      return kernFreezeShallow({ "in": inTok, "out": outTok });
    }

    function assertKeyedSeam(upStage, downStage, seamLabel) {
      /* @dqf:L720 [= MESH] */
      var upP = (upStage && upStage.pins);
      var dnP = (downStage && downStage.pins);
      if (((((!upP) || (!dnP)) || (!upP.out)) || (!dnP.in))) {
        return true;
      }
      if ((upP.out !== dnP.in)) {
        throw new Error((((((((((("SISO Keyway Mismatch at " + String((seamLabel || "seam"))) + ": '") + String((upStage.id || "upstream"))) + "' emits [") + upP.out) + "] into '") + String((downStage.id || "downstream"))) + "' expecting [") + dnP.in) + "] (CLASS-35)."));
      }
      return true;
    }

    function assertFrameContract(brickId, frameObj, expectedTag, allowedKeys) {
      /* @dqf:L736 [= MESH] */
      var bId = String((brickId || "dqf.brick"));
      var expTag = String((expectedTag || "SISO_FRAME"));
      if ((((!frameObj) || ((typeof (frameObj)) !== "object")) || Array.isArray(frameObj))) {
        throw new TypeError((((("SISO Frame Ingress Fault at '" + bId) + "': expected [") + expTag) + "] object frame (CLASS-35)."));
      }
      if (((frameObj.frameTag !== undefined) && (frameObj.frameTag !== expTag))) {
        throw new TypeError((((((("SISO Frame Tag Mismatch at '" + bId) + "': expected [") + expTag) + "], got [") + String(frameObj.frameTag)) + "] (CLASS-35)."));
      }
      if (Array.isArray(allowedKeys)) {
        var fKeys = Object.keys(frameObj);
        for (var i = 0; i < fKeys.length; i++) {
          var k = fKeys[i];
          if ((k === "frameTag")) {
            continue;
          }
          if ((allowedKeys.indexOf(k) < 0)) {
            throw new TypeError((((((("SISO Ingress Firewall at '" + bId) + "': rejected foreign key '") + k) + "' outside [") + expTag) + "] schema (CLASS-35)."));
          }
        }
      }
      return frameObj;
    }

    function assertOrbitalPort(brickId, frameObj, expectedTag, fieldSpecs) {
      /* @dqf:L764 [= MESH] */
      var bId = String((brickId || "dqf.brick"));
      var allowedKeys = ((fieldSpecs && ((typeof (fieldSpecs)) === "object")) ? Object.keys(fieldSpecs) : null);
      assertFrameContract(bId, frameObj, expectedTag, allowedKeys);
      if (((!fieldSpecs) || ((typeof (fieldSpecs)) !== "object"))) {
        return frameObj;
      }
      for (var i = 0; i < allowedKeys.length; i++) {
        var key = allowedKeys[i];
        var spec = fieldSpecs[key];
        if (((!spec) || ((typeof (spec)) !== "object"))) {
          continue;
        }
        var val = frameObj[key];
        if ((val === undefined)) {
          if (spec.required) {
            throw new RangeError((((("SISO Orbital Port Gate at '" + bId) + "': missing required field '") + key) + "' (CLASS-39)."));
          }
          continue;
        }
        var kind = (spec.kind || "int");
        if ((kind === "int")) {
          if ((!isSafeIntV3(val))) {
            throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': field '") + key) + "' must be a safe non-(-0) integer, got ") + (Object.is(val, -0) ? "-0" : String(val))) + " (CLASS-39)."));
          }
          if (((spec.min !== undefined) && (val < spec.min))) {
            throw new RangeError((((((((((("SISO Orbital Port Gate at '" + bId) + "': field '") + key) + "'=") + String(val)) + " below domain [") + String(spec.min)) + "..") + ((spec.max === undefined) ? "inf" : String(spec.max))) + "] (CLASS-39)."));
          }
          if (((spec.max !== undefined) && (val > spec.max))) {
            throw new RangeError((((((((((("SISO Orbital Port Gate at '" + bId) + "': field '") + key) + "'=") + String(val)) + " above domain [") + ((spec.min === undefined) ? "-inf" : String(spec.min))) + "..") + String(spec.max)) + "] (CLASS-39)."));
          }
          if ((Array.isArray(spec.values) && (spec.values.indexOf(val) < 0))) {
            throw new RangeError((((((((("SISO Orbital Port Gate at '" + bId) + "': field '") + key) + "'=") + String(val)) + " outside allowed set [") + spec.values.join(",")) + "] (CLASS-39)."));
          }
        } else if ((kind === "unity4")) {
          var isVec4 = ((Array.isArray(val) || kernIsTypedIntView(val)) && (val.length === 4));
          if ((!isVec4)) {
            throw new RangeError((((("SISO Orbital Port Gate at '" + bId) + "': field '") + key) + "' must be a 4-tap L01 unity tuple (CLASS-39)."));
          }
          var sum4 = 0;
          for (var u = 0; u < 4; u++) {
            var tap = val[u];
            if ((((!isSafeIntV3(tap)) || (tap < 0)) || (tap > 10000))) {
              throw new RangeError((((((((("SISO Orbital Port Gate at '" + bId) + "': unity tap ") + String(u)) + " in '") + key) + "' invalid (") + String(tap)) + ") (CLASS-39)."));
            }
            sum4 = (sum4 + tap);
          }
          if ((sum4 !== 10000)) {
            throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "' sum=") + String(sum4)) + " !== 10000 bps [KERNEL] unity (CLASS-39)."));
          }
        } else if ((kind === "intVec")) {
          if (kernIsTypedIntView(val)) {
            if (((spec.minLen !== undefined) && (val.length < spec.minLen))) {
              throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "' length < ") + String(spec.minLen)) + " (CLASS-39)."));
            }
            if (((spec.maxLen !== undefined) && (val.length > spec.maxLen))) {
              throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "' length > ") + String(spec.maxLen)) + " (CLASS-39)."));
            }
            if ((spec.strideMod && ((val.length % spec.strideMod) !== 0))) {
              throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "' length must be multiple of ") + String(spec.strideMod)) + " (CLASS-39)."));
            }
            if (((spec.elemMin !== undefined) || (spec.elemMax !== undefined))) {
              for (var ti = 0; ti < val.length; ti++) {
                var tv = val[ti];
                if ((((spec.elemMin !== undefined) && (tv < spec.elemMin)) || ((spec.elemMax !== undefined) && (tv > spec.elemMax)))) {
                  throw new RangeError((((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "[") + String(ti)) + "]'=") + String(tv)) + " out of domain (CLASS-39)."));
                }
              }
            }
          } else if (Array.isArray(val)) {
            if (((spec.minLen !== undefined) && (val.length < spec.minLen))) {
              throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "' length < ") + String(spec.minLen)) + " (CLASS-39)."));
            }
            if (((spec.maxLen !== undefined) && (val.length > spec.maxLen))) {
              throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "' length > ") + String(spec.maxLen)) + " (CLASS-39)."));
            }
            if ((spec.strideMod && ((val.length % spec.strideMod) !== 0))) {
              throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "' length must be multiple of ") + String(spec.strideMod)) + " (CLASS-39)."));
            }
            for (var ai = 0; ai < val.length; ai++) {
              var av = val[ai];
              if ((!isSafeIntV3(av))) {
                throw new RangeError((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "[") + String(ai)) + "]' must be a safe non-(-0) integer (CLASS-39)."));
              }
              if ((((spec.elemMin !== undefined) && (av < spec.elemMin)) || ((spec.elemMax !== undefined) && (av > spec.elemMax)))) {
                throw new RangeError((((((((("SISO Orbital Port Gate at '" + bId) + "': '") + key) + "[") + String(ai)) + "]'=") + String(av)) + " out of domain (CLASS-39)."));
              }
            }
          } else {
            throw new RangeError((((("SISO Orbital Port Gate at '" + bId) + "': field '") + key) + "' must be an integer vector (Int32Array/Array) (CLASS-39)."));
          }
        } else if ((kind === "frame")) {
          if ((((!val) || ((typeof (val)) !== "object")) || Array.isArray(val))) {
            throw new RangeError((((("SISO Orbital Port Gate at '" + bId) + "': field '") + key) + "' must be a frame object (CLASS-39)."));
          }
        }
      }
      return frameObj;
    }

    function assertValidCallerId(callerId) {
      /* @dqf:L874 [= MESH] */
      if (((typeof (callerId)) !== "string")) {
        throw new Error("SISO Keyed Caller Fault: bindPort requires an explicit namespaced callerId string (CLASS-35).");
      }
      var c = callerId.trim();
      if (((!c) || (c === "dqf.anonymous"))) {
        throw new Error((("SISO Keyed Caller Fault: anonymous callerId '" + callerId) + "' is forbidden (CLASS-35)."));
      }
      if ((((bricks[c] || apps[c]) || portGraph[c]) || isValidKeyedCallerFormat(c))) {
        return c;
      }
      throw new Error((("SISO Keyed Caller Fault: unauthenticated non-namespaced callerId '" + c) + "' rejected (CLASS-35)."));
    }

    function normalizeWiringSpec(rawW) {
      /* @dqf:L891 [= MESH] */
      if (((!rawW) || ((typeof (rawW)) !== "object"))) {
        return null;
      }
      var buses = [];
      if (Array.isArray(rawW.buses)) {
        for (var b = 0; b < rawW.buses.length; b++) {
          var rb = rawW.buses[b];
          if (((!rb) || ((typeof (rb)) !== "object"))) {
            continue;
          }
          var bPorts = [];
          if (Array.isArray(rb.ports)) {
            for (var bp = 0; bp < rb.ports.length; bp++) {
              if (rb.ports[bp]) {
                bPorts.push(String(rb.ports[bp]));
              }
            }
          }
          buses.push(kernFreezeShallow({ "ch": (((typeof (rb.ch)) === "number") ? cleanZero(cleanZero(Math.trunc(rb.ch))) : (b + 1)), "bit": (((typeof (rb.bit)) === "number") ? cleanZero(cleanZero(Math.trunc(rb.bit))) : (((1) | 0) << (Math.min(30, b)))), "id": String((rb.id || ("ch" + String((b + 1))))), "label": String(((rb.label || rb.id) || ("Ch " + String((b + 1))))), "ports": kernFreezeShallow(bPorts), "role": String((rb.role || "")) }));
        }
      }
      var chains = [];
      if (Array.isArray(rawW.chains)) {
        for (var c = 0; c < rawW.chains.length; c++) {
          var rc = rawW.chains[c];
          if (((!rc) || ((typeof (rc)) !== "object"))) {
            continue;
          }
          var fRoles = [];
          if (Array.isArray(rc.forbidRoles)) {
            for (var fr = 0; fr < rc.forbidRoles.length; fr++) {
              if (rc.forbidRoles[fr]) {
                fRoles.push(String(rc.forbidRoles[fr]));
              }
            }
          }
          var stages = [];
          if (Array.isArray(rc.stages)) {
            for (var s = 0; s < rc.stages.length; s++) {
              var rs = rc.stages[s];
              if (((!rs) || ((typeof (rs)) !== "object"))) {
                continue;
              }
              var sRole = String((rs.role || "transform"));
              var oRoles = [];
              if (Array.isArray(rs.ownsRoles)) {
                for (var orIdx = 0; orIdx < rs.ownsRoles.length; orIdx++) {
                  if (rs.ownsRoles[orIdx]) {
                    oRoles.push(String(rs.ownsRoles[orIdx]));
                  }
                }
              }
              stages.push(kernFreezeShallow({ "id": String((rs.id || ("s" + String((s + 1))))), "role": sRole, "ownsRoles": kernFreezeShallow(oRoles), "port": String((rs.port || "")), "optionalPort": (rs.optionalPort ? 1 : 0), "exclusive": ((rs.exclusive || EXCLUSIVE_WIRING_ROLES[sRole]) ? 1 : 0), "attenuated": (rs.attenuated ? 1 : 0), "inPin": (((typeof (rs.inPin)) === "string") ? rs.inPin.trim() : ""), "outPin": (((typeof (rs.outPin)) === "string") ? rs.outPin.trim() : ""), "notes": String((rs.notes || "")) }));
            }
          }
          chains.push(kernFreezeShallow({ "id": String((rc.id || ("chain_" + String((c + 1))))), "label": String(((rc.label || rc.id) || ("Chain " + String((c + 1))))), "domain": String((rc.domain || "int32")), "forbidRoles": kernFreezeShallow(fRoles), "stages": kernFreezeShallow(stages) }));
        }
      }
      var owners = [];
      if (Array.isArray(rawW.stateOwners)) {
        for (var o = 0; o < rawW.stateOwners.length; o++) {
          var ro = rawW.stateOwners[o];
          if (((!ro) || ((typeof (ro)) !== "object"))) {
            continue;
          }
          owners.push(kernFreezeShallow({ "key": String((ro.key || "")), "owner": String((ro.owner || "")), "port": String((ro.port || "")), "optionalPort": (ro.optionalPort ? 1 : 0), "syncSeam": String((ro.syncSeam || "")) }));
        }
      }
      var patchPorts = [];
      if (Array.isArray(rawW.patchPorts)) {
        for (var p = 0; p < rawW.patchPorts.length; p++) {
          var rp = rawW.patchPorts[p];
          if (((!rp) || ((typeof (rp)) !== "object"))) {
            continue;
          }
          patchPorts.push(kernFreezeShallow({ "prefix": String((rp.prefix || "")), "port": String((rp.port || "")), "optionalPort": (rp.optionalPort ? 1 : 0), "urlHash": ((rp.urlHash === 0) ? 0 : 1), "resetDatum": ((rp.resetDatum === 0) ? 0 : 1) }));
        }
      }
      return kernFreezeShallow({ "buses": kernFreezeShallow(buses), "chains": kernFreezeShallow(chains), "stateOwners": kernFreezeShallow(owners), "patchPorts": kernFreezeShallow(patchPorts) });
    }

    function normalizeDoc(rawDoc, optEntityId) {
      /* @dqf:L998 [= MESH] */
      var d = unpackDocIfSealed(rawDoc);
      var gArr = [];
      if (Array.isArray(d.guards)) {
        for (var i = 0; i < d.guards.length; i++) {
          if (d.guards[i]) {
            gArr.push(String(d.guards[i]));
          }
        }
      }
      var rArr = extractRosettaRefs(d, optEntityId);
      var rawSpecRef = (((typeof (d.specRef)) === "string") ? d.specRef : "");
      var finalSpecRef = rawSpecRef;
      if ((rArr.length > 0)) {
        var rosTag = ("Rosetta:" + rArr.join(","));
        if ((!rawSpecRef)) {
          finalSpecRef = rosTag;
        } else if ((rawSpecRef.indexOf("Rosetta:") === (-1))) {
          finalSpecRef = ((rawSpecRef + " | ") + rosTag);
        }
      }
      return kernFreezeShallow({ "title": (((typeof (d.title)) === "string") ? d.title : ""), "short": (((typeof (d.short)) === "string") ? d.short : ""), "summary": (((typeof (d.summary)) === "string") ? d.summary : ""), "in": (((typeof (d.in)) === "string") ? d.in : ""), "out": (((typeof (d.out)) === "string") ? d.out : ""), "l1": (((typeof (d.l1)) === "string") ? d.l1 : ""), "l2": (((typeof (d.l2)) === "string") ? d.l2 : ""), "eq": (((typeof (d.eq)) === "string") ? d.eq : ""), "l3": ((((typeof (d.l3)) === "string") || Array.isArray(d.l3)) ? d.l3 : ""), "patch": ((d.patch && ((typeof (d.patch)) === "object")) ? d.patch : null), "wiring": ((d.wiring && ((typeof (d.wiring)) === "object")) ? normalizeWiringSpec(d.wiring) : null), "skinHints": ((d.skinHints && ((typeof (d.skinHints)) === "object")) ? d.skinHints : null), "specRef": finalSpecRef, "rosettaRef": kernFreezeShallow(rArr), "guards": kernFreezeShallow(gArr) });
    }

    function deepEq(a, b) {
      /* @dqf:L1035 [= MESH] */
      if ((a === b)) {
        return true;
      }
      if (((!a) || (!b))) {
        return false;
      }
      if (((typeof (a.eq)) === "function")) {
        return Boolean(a.eq(b));
      }
      if ((Array.isArray(a) && Array.isArray(b))) {
        if ((a.length !== b.length)) {
          return false;
        }
        for (var i = 0; i < a.length; i++) {
          if ((!deepEq(a[i], b[i]))) {
            return false;
          }
        }
        return true;
      }
      if ((kernIsArrayBufferView(a) && kernIsArrayBufferView(b))) {
        if ((a.length !== b.length)) {
          return false;
        }
        for (var j = 0; j < a.length; j++) {
          if ((a[j] !== b[j])) {
            return false;
          }
        }
        return true;
      }
      return (JSON.stringify(a) === JSON.stringify(b));
    }

    function assertSisoBrick(brick) {
      /* @dqf:L1059 [= MESH] */
      if ((((!brick) || ((typeof (brick.id)) !== "string")) || (!brick.id))) {
        throw new Error("SISO brick missing string 'id'.");
      }
      var isCodec = (((typeof (brick.encode)) === "function") && ((typeof (brick.decode)) === "function"));
      var isStepper = (((typeof (brick.stepFwd)) === "function") && ((typeof (brick.stepRev)) === "function"));
      if (((!isCodec) && (!isStepper))) {
        throw new Error((("SISO brick '" + brick.id) + "' must expose (encode & decode) or (stepFwd & stepRev)."));
      }
      if (((typeof (brick.verify)) !== "function")) {
        throw new Error((("SISO brick '" + brick.id) + "' must expose deterministic verify()."));
      }
      if (((typeof (brick.datum)) !== "function")) {
        brick.datum = defaultPairDatum;
      }
      return brick;
    }

    function makeFrozenPortFacade(brick) {
      /* @dqf:L1079 [= MESH] */
      if (facadeCache[brick.id]) {
        return facadeCache[brick.id];
      }
      var isCodec = (((typeof (brick.encode)) === "function") && ((typeof (brick.decode)) === "function"));
      var isStepper = (((typeof (brick.stepFwd)) === "function") && ((typeof (brick.stepRev)) === "function"));
      var rawOps = ((brick.ops && ((typeof (brick.ops)) === "object")) ? brick.ops : Object.create(null));
      var opsCopy = Object.create(null);
      var opKeys = Object.keys(rawOps);
      for (var i = 0; i < opKeys.length; i++) {
        opsCopy[opKeys[i]] = rawOps[opKeys[i]];
      }
      var resolvedPins = normalizePins(brick.pins, brick.id);
      if ((resolvedPins && (!brick.pins))) {
        brick.pins = resolvedPins;
      }
      var facade = kernFreezeShallow({ "id": brick.id, "kind": ((isCodec && isStepper) ? "duplex" : (isCodec ? "codec" : "stepper")), "strictOrbital": (brick.strictOrbital === true), "pins": resolvedPins, "datum": (((typeof (brick.datum)) === "function") ? brick.datum : defaultPairDatum), "encode": (isCodec ? brick.encode : null), "decode": (isCodec ? brick.decode : null), "stepFwd": (isStepper ? brick.stepFwd : null), "stepRev": (isStepper ? brick.stepRev : null), "ops": kernFreezeShallow(opsCopy), "doc": normalizeDoc(brick.doc, brick.id), "uiSpec": ((brick.uiSpec && ((typeof (brick.uiSpec)) === "object")) ? brick.uiSpec : null), "verify": brick.verify });
      facadeCache[brick.id] = facade;
      return facade;
    }

    function makeStrictOrbitalPortFacade(brick) {
      /* @dqf:L1112 [= MESH] */
      if (strictFacadeCache[brick.id]) {
        return strictFacadeCache[brick.id];
      }
      var full = makeFrozenPortFacade(brick);
      var allowedPatchOps = Object.create(null);
      var patchKeys = ["DATUM_CODE", "PRESETS", "packPatchHex", "unpackAndHealPatchHex", "getPresetById"];
      if ((full.ops && ((typeof (full.ops)) === "object"))) {
        for (var pk = 0; pk < patchKeys.length; pk++) {
          var pKey = patchKeys[pk];
          if ((full.ops[pKey] !== undefined)) {
            allowedPatchOps[pKey] = full.ops[pKey];
          }
        }
      }
      var strictFacade = kernFreezeShallow({ "id": full.id, "kind": full.kind, "strictOrbital": true, "pins": full.pins, "datum": full.datum, "encode": full.encode, "decode": full.decode, "stepFwd": full.stepFwd, "stepRev": full.stepRev, "ops": kernFreezeShallow(allowedPatchOps), "doc": full.doc, "uiSpec": full.uiSpec, "verify": full.verify });
      strictFacadeCache[brick.id] = strictFacade;
      return strictFacade;
    }

    function recordBrickMeta(brick, optInstallerFn, isExplicit) {
      /* @dqf:L1146 [= MESH] */
      (delete (facadeCache)[brick.id]);
      (delete (strictFacadeCache)[brick.id]);
      var efKeys = Object.keys(edgeFacadeCache);
      var targetNeedle = (("->" + brick.id) + ":");
      for (var efi = 0; efi < efKeys.length; efi++) {
        if ((efKeys[efi].indexOf(targetNeedle) >= 0)) {
          (delete (edgeFacadeCache)[efKeys[efi]]);
        }
      }
      if (((typeof (optInstallerFn)) === "function")) {
        portInstallers[brick.id] = optInstallerFn;
      }
      if (((((!portGraph[brick.id]) || isExplicit) || Array.isArray(brick.requires)) || Array.isArray(brick.optional))) {
        portGraph[brick.id] = { "hard": (Array.isArray(brick.requires) ? brick.requires.slice() : []), "opt": (Array.isArray(brick.optional) ? brick.optional.slice() : []), "explicit": Boolean(((isExplicit || Array.isArray(brick.requires)) || Array.isArray(brick.optional))) };
      }
    }

    function fwCallOrig4(origFn, recv, a0, a1, a2, a3) {
      /* @dqf:L1170 [= MESH] */
      if ((a3 !== undefined)) {
        return (origFn).apply(recv, [a0, a1, a2, a3]);
      }
      if ((a2 !== undefined)) {
        return (origFn).apply(recv, [a0, a1, a2]);
      }
      if ((a1 !== undefined)) {
        return (origFn).apply(recv, [a0, a1]);
      }
      if ((a0 !== undefined)) {
        return (origFn).apply(recv, [a0]);
      }
      return (origFn).apply(recv, []);
    }

    function fwWrappedEncode(arg0, a1, a2, a3) {
      /* @dqf:L1179 [= MESH] */
      var c = (this);
      if (((typeof (arg0)) === "number")) {
        if ((((!isSafeIntV3(arg0)) || (arg0 < c.pBase)) || (arg0 > c.pMax))) {
          throw new RangeError((((((((((c.brick.id + ".encode (") + c.pPrefix) + "): integer code ") + (Object.is(arg0, -0) ? "-0" : String(arg0))) + " outside keyway [") + String(c.pBase)) + "..") + String(c.pMax)) + "] or non-integer (CLASS-35/39)."));
        }
      }
      return fwCallOrig4(c.origFn, c.brick, arg0, a1, a2, a3);
    }

    function fwWrappedDecode(arg0, a1, a2, a3) {
      /* @dqf:L1193 [= MESH] */
      var c = (this);
      if (((typeof (arg0)) === "number")) {
        if ((((!isSafeIntV3(arg0)) || (arg0 < c.pBase)) || (arg0 > c.pMax))) {
          throw new RangeError((((((((((c.brick.id + ".decode (") + c.pPrefix) + "): integer code ") + (Object.is(arg0, -0) ? "-0" : String(arg0))) + " outside keyway [") + String(c.pBase)) + "..") + String(c.pMax)) + "] or non-integer (CLASS-35/39)."));
        }
      } else if (((typeof (arg0)) === "string")) {
        var cleanD = stripNonAlnumUpper(arg0);
        if (((cleanD.length > 8) && (cleanD.slice(0, c.pPrefix.length) !== c.pPrefix))) {
          throw new RangeError((((((c.brick.id + ".decode (") + c.pPrefix) + "): foreign patch prefix in '") + arg0) + "' (CLASS-35)."));
        }
      }
      return fwCallOrig4(c.origFn, c.brick, arg0, a1, a2, a3);
    }

    function fwWrappedHeal(hexArg, a1, a2, a3) {
      /* @dqf:L1212 [= MESH] */
      var c = (this);
      if (((typeof (hexArg)) === "string")) {
        var cleanH = stripNonAlnumUpper(hexArg);
        if (((cleanH.length > 8) && (cleanH.slice(0, c.pPrefix.length) !== c.pPrefix))) {
          throw new RangeError((((((((c.brick.id + ".") + c.fnName) + ": expected prefix ") + c.pPrefix) + ", got '") + hexArg) + "' (CLASS-35)."));
        }
      }
      return fwCallOrig4(c.origFn, c.brick.ops, hexArg, a1, a2, a3);
    }

    function applyPatchPortFirewall(brick) {
      /* @dqf:L1225 [= MESH] */
      if (((!brick) || brick._xx1FirewallApplied)) {
        return;
      }
      var normD = (brick.doc ? normalizeDoc(brick.doc, brick.id) : null);
      var pSpec = (normD && normD.patch);
      if ((((!pSpec) || ((typeof (pSpec.prefix)) !== "string")) || (!pSpec.prefix))) {
        return;
      }
      if ((((!isSafeIntV3(pSpec.base)) || (!isSafeIntV3(pSpec.span))) || (pSpec.span <= 0))) {
        return;
      }
      var pPrefix = pSpec.prefix.trim().toUpperCase();
      var pBase = pSpec.base;
      var pMax = ((pBase + pSpec.span) - 1);
      if (((typeof (brick.encode)) === "function")) {
        brick.encode = fwWrappedEncode.bind({ "brick": brick, "origFn": brick.encode, "pPrefix": pPrefix, "pBase": pBase, "pMax": pMax });
      }
      if (((typeof (brick.decode)) === "function")) {
        brick.decode = fwWrappedDecode.bind({ "brick": brick, "origFn": brick.decode, "pPrefix": pPrefix, "pBase": pBase, "pMax": pMax });
      }
      if ((brick.ops && ((typeof (brick.ops)) === "object"))) {
        var healKeys = ["unpackAndHealPatchHex", "unpackAndHealStyleHex", "healVx1Hex"];
        for (var hi = 0; hi < healKeys.length; hi++) {
          var hk = healKeys[hi];
          if (((typeof (brick.ops[hk])) === "function")) {
            brick.ops[hk] = fwWrappedHeal.bind({ "brick": brick, "origFn": brick.ops[hk], "pPrefix": pPrefix, "fnName": hk });
          }
        }
      }
      brick._xx1FirewallApplied = true;
    }

    function registerBrick(brick, optInstallerFn, optRequires) {
      /* @dqf:L1254 [= MESH] */
      if ((Array.isArray(optRequires) && (!Array.isArray(brick.requires)))) {
        brick.requires = optRequires.slice();
      }
      assertSisoBrick(brick);
      applyPatchPortFirewall(brick);
      var bPins = normalizePins(brick.pins, brick.id);
      if (bPins) {
        brick.pins = bPins;
      }
      if ((!bricks[brick.id])) {
        brickOrder.push(brick.id);
      }
      bricks[brick.id] = brick;
      recordBrickMeta(brick, optInstallerFn, false);
      if ((((typeof (optInstallerFn)) === "function") && (installers.indexOf(optInstallerFn) < 0))) {
        installers.push(optInstallerFn);
      }
      return brick;
    }

    function ensureSeamEdgeRecord(caller, target, isPatch, patchPrefix) {
      /* @dqf:L1273 [= MESH] */
      var eKey = ((caller + "->") + target);
      if (seamEdges[eKey]) {
        if ((isPatch && (!seamEdges[eKey].isPatch))) {
          seamEdges[eKey].isPatch = true;
          seamEdges[eKey].patchPrefix = patchPrefix;
        }
        return seamEdges[eKey];
      }
      var rec = { "edgeKey": eKey, "caller": caller, "target": target, "isPatch": Boolean(isPatch), "patchPrefix": (patchPrefix || ""), "totalPinCalls": 0, "totalOpsCalls": 0, "chamberFrames": 0, "pcmSamples": 0, "xx1Decodes": 0, "xx1Encodes": 0, "lastDecodedCode": (-1), "lastEncodedCode": (-1), "pinCalls": Object.create(null), "opsByMethod": Object.create(null) };
      seamEdges[eKey] = rec;
      seamEdgeOrder.push(eKey);
      return rec;
    }

    function countPcmSamplesInVal(v) {
      /* @dqf:L1306 [= MESH] */
      if ((!v)) {
        return 0;
      }
      if (kernIsTypedIntView(v)) {
        return ((v.length >= 32) ? v.length : 0);
      }
      if (((typeof (v)) === "object")) {
        var cands = [v.pcmL, v.railA, v.tap1Pcm, v.outL, v.tap1, v.pcm];
        for (var ci = 0; ci < cands.length; ci++) {
          if (((cands[ci] && kernIsTypedIntView(cands[ci])) && (cands[ci].length >= 32))) {
            return cands[ci].length;
          }
        }
      }
      return 0;
    }

    function recordSeamInvocation(c, argsLike, res) {
      /* @dqf:L1324 [= MESH] */
      var rec = ensureSeamEdgeRecord(c.caller, c.target, c.isPatch, c.patchPrefix);
      if ((c.kind === "pin")) {
        rec.totalPinCalls = (rec.totalPinCalls + 1);
        rec.pinCalls[c.method] = ((rec.pinCalls[c.method] || 0) + 1);
        if (((c.method === "stepFwd") || (c.method === "stepRev"))) {
          rec.chamberFrames = (rec.chamberFrames + 1);
        }
      } else {
        rec.totalOpsCalls = (rec.totalOpsCalls + 1);
        rec.opsByMethod[c.method] = ((rec.opsByMethod[c.method] || 0) + 1);
        var smp = countPcmSamplesInVal(res);
        if ((((((smp === 0) && argsLike) && (argsLike.length > 0)) && (c.method.indexOf("read") !== 0)) && (((c.method.indexOf("Int24") > 0) || (c.method.indexOf("Fir128") > 0)) || (c.method.indexOf("Slab") > 0)))) {
          var argLim = ((argsLike.length < 10) ? argsLike.length : 10);
          for (var ai = 0; ai < argLim; ai++) {
            var aSmp = countPcmSamplesInVal(argsLike[ai]);
            if ((aSmp > 0)) {
              smp = aSmp;
              break;
            }
          }
        }
        if ((smp > 0)) {
          rec.pcmSamples = (rec.pcmSamples + smp);
        }
      }
      if ((c.isPatch && (c.caller !== c.target))) {
        var m = c.method;
        if (((((m === "decode") || (m.indexOf("decode") === 0)) || (m.indexOf("unpack") === 0)) || (m.indexOf("heal") === 0))) {
          rec.xx1Decodes = (rec.xx1Decodes + 1);
          if ((((argsLike && (argsLike.length > 0)) && ((typeof (argsLike[0])) === "number")) && isSafeIntV3(argsLike[0]))) {
            rec.lastDecodedCode = argsLike[0];
          } else if ((((res && ((typeof (res)) === "object")) && ((typeof (res.code)) === "number")) && isSafeIntV3(res.code))) {
            rec.lastDecodedCode = res.code;
          }
        } else if (((((m === "encode") || (m.indexOf("encode") === 0)) || (m.indexOf("pack") === 0)) || (m.indexOf("derive") === 0))) {
          rec.xx1Encodes = (rec.xx1Encodes + 1);
          if ((((typeof (res)) === "number") && isSafeIntV3(res))) {
            rec.lastEncodedCode = res;
          }
        }
      }
    }

    function makeCallerEdgeFacade(caller, brick, isStrict) {
      /* @dqf:L1370 [= MESH] */
      var baseF = (isStrict ? makeStrictOrbitalPortFacade(brick) : makeFrozenPortFacade(brick));
      if ((((!caller) || (caller === brick.id)) || (caller === "dqf.bus"))) {
        return baseF;
      }
      var cacheKey = (((caller + "->") + brick.id) + (isStrict ? ":S" : ":F"));
      if (edgeFacadeCache[cacheKey]) {
        return edgeFacadeCache[cacheKey];
      }
      var pSpec = (((baseF.doc && baseF.doc.patch) && ((typeof (baseF.doc.patch.prefix)) === "string")) ? baseF.doc.patch : null);
      var hasPatch = Boolean((pSpec && pSpec.prefix));
      var pPrefix = (hasPatch ? String(pSpec.prefix) : "");
      ensureSeamEdgeRecord(caller, brick.id, hasPatch, pPrefix);
      var wrapPinEnc = (((typeof (baseF.encode)) === "function") ? kernSeamTrampoline.bind({ "box": seamTraceBox, "caller": caller, "target": brick.id, "kind": "pin", "method": "encode", "isPatch": hasPatch, "patchPrefix": pPrefix, "origFn": baseF.encode, "recv": brick, "recordFn": recordSeamInvocation }) : null);
      var wrapPinDec = (((typeof (baseF.decode)) === "function") ? kernSeamTrampoline.bind({ "box": seamTraceBox, "caller": caller, "target": brick.id, "kind": "pin", "method": "decode", "isPatch": hasPatch, "patchPrefix": pPrefix, "origFn": baseF.decode, "recv": brick, "recordFn": recordSeamInvocation }) : null);
      var wrapPinFwd = (((typeof (baseF.stepFwd)) === "function") ? kernSeamTrampoline.bind({ "box": seamTraceBox, "caller": caller, "target": brick.id, "kind": "pin", "method": "stepFwd", "isPatch": hasPatch, "patchPrefix": pPrefix, "origFn": baseF.stepFwd, "recv": brick, "recordFn": recordSeamInvocation }) : null);
      var wrapPinRev = (((typeof (baseF.stepRev)) === "function") ? kernSeamTrampoline.bind({ "box": seamTraceBox, "caller": caller, "target": brick.id, "kind": "pin", "method": "stepRev", "isPatch": hasPatch, "patchPrefix": pPrefix, "origFn": baseF.stepRev, "recv": brick, "recordFn": recordSeamInvocation }) : null);
      var skipHotAluOps = ((brick.id === "z2.p0_quadrature") || (brick.id === "zint.uleb128"));
      var wrappedOps = baseF.ops;
      if ((((!skipHotAluOps) && baseF.ops) && ((typeof (baseF.ops)) === "object"))) {
        var opsMap = Object.create(null);
        var oKeys = Object.keys(baseF.ops);
        for (var oi = 0; oi < oKeys.length; oi++) {
          var ok = oKeys[oi];
          var ov = baseF.ops[ok];
          if (((typeof (ov)) === "function")) {
            opsMap[ok] = kernSeamTrampoline.bind({ "box": seamTraceBox, "caller": caller, "target": brick.id, "kind": "ops", "method": ok, "isPatch": hasPatch, "patchPrefix": pPrefix, "origFn": ov, "recv": baseF.ops, "recordFn": recordSeamInvocation });
          } else {
            opsMap[ok] = ov;
          }
        }
        wrappedOps = kernFreezeShallow(opsMap);
      }
      var edgeFacade = kernFreezeShallow({ "id": baseF.id, "kind": baseF.kind, "strictOrbital": baseF.strictOrbital, "pins": baseF.pins, "datum": baseF.datum, "encode": wrapPinEnc, "decode": wrapPinDec, "stepFwd": wrapPinFwd, "stepRev": wrapPinRev, "ops": wrappedOps, "doc": baseF.doc, "uiSpec": baseF.uiSpec, "verify": baseF.verify });
      edgeFacadeCache[cacheKey] = edgeFacade;
      return edgeFacade;
    }

    function resetSeamTrace() {
      /* @dqf:L1446 [= MESH] */
      for (var i = 0; i < seamEdgeOrder.length; i++) {
        var rec = seamEdges[seamEdgeOrder[i]];
        if (rec) {
          rec.totalPinCalls = 0;
          rec.totalOpsCalls = 0;
          rec.chamberFrames = 0;
          rec.pcmSamples = 0;
          rec.xx1Decodes = 0;
          rec.xx1Encodes = 0;
          rec.lastDecodedCode = (-1);
          rec.lastEncodedCode = (-1);
          rec.pinCalls = Object.create(null);
          rec.opsByMethod = Object.create(null);
        }
      }
      return seamEdgeOrder.length;
    }

    function enableSeamTrace(enableFlag, optReset) {
      /* @dqf:L1467 [= MESH] */
      if ((optReset === true)) {
        resetSeamTrace();
      }
      seamTraceBox.active = Boolean(enableFlag);
      return { "active": seamTraceBox.active, "edgeCount": seamEdgeOrder.length };
    }

    function getSeamTraceReport(optScopeId) {
      /* @dqf:L1477 [= MESH] */
      var scopeId = (((typeof (optScopeId)) === "string") ? optScopeId.trim() : "");
      var reachMap = Object.create(null);
      var useScope = Boolean((scopeId && ((apps[scopeId] || bricks[scopeId]) || portGraph[scopeId])));
      if (useScope) {
        var queue = [scopeId];
        reachMap[scopeId] = 1;
        var qIdx = 0;
        var _wbCap_1 = 4096, _wbCnt_1 = 0;
        while ((qIdx < queue.length)) {
          if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("siso_bus: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
          var curId = queue[qIdx];
          qIdx = (qIdx + 1);
          var pg = portGraph[curId];
          if (pg) {
            for (var hi = 0; hi < pg.hard.length; hi++) {
              var hT = pg.hard[hi];
              if ((!reachMap[hT])) {
                reachMap[hT] = 1;
                queue.push(hT);
              }
            }
            for (var oi = 0; oi < pg.opt.length; oi++) {
              var oT = pg.opt[oi];
              if ((!reachMap[oT])) {
                reachMap[oT] = 1;
                queue.push(oT);
              }
            }
          }
        }
      }
      var totPins = 0;
      var totOps = 0;
      var totChamber = 0;
      var totPcm = 0;
      var activeEdges = [];
      var ghostPorts = [];
      var orb09Alerts = [];
      var xx1Lineage = [];
      for (var ei = 0; ei < seamEdgeOrder.length; ei++) {
        var rec = seamEdges[seamEdgeOrder[ei]];
        if ((!rec)) {
          continue;
        }
        if ((useScope && (!reachMap[rec.caller]))) {
          continue;
        }
        var edgeTot = (rec.totalPinCalls + rec.totalOpsCalls);
        if ((edgeTot > 0)) {
          totPins = (totPins + rec.totalPinCalls);
          totOps = (totOps + rec.totalOpsCalls);
          totChamber = (totChamber + rec.chamberFrames);
          totPcm = (totPcm + rec.pcmSamples);
          var opTop = [];
          var opKeys = Object.keys(rec.opsByMethod);
          for (var okI = 0; okI < opKeys.length; okI++) {
            var okNm = opKeys[okI];
            opTop.push(((okNm + ":") + String(rec.opsByMethod[okNm])));
          }
          var pinTop = [];
          var pKeys = Object.keys(rec.pinCalls);
          for (var pkI = 0; pkI < pKeys.length; pkI++) {
            var pkNm = pKeys[pkI];
            pinTop.push(((pkNm + ":") + String(rec.pinCalls[pkNm])));
          }
          activeEdges.push({ "caller": rec.caller, "target": rec.target, "pinCalls": rec.totalPinCalls, "opsCalls": rec.totalOpsCalls, "chamberFrames": rec.chamberFrames, "pcmSamples": rec.pcmSamples, "pinDetail": pinTop.join(","), "opsDetail": opTop.slice(0, 6).join(",") });
          if ((rec.isPatch && ((rec.xx1Decodes > 0) || (rec.xx1Encodes > 0)))) {
            xx1Lineage.push({ "caller": rec.caller, "target": rec.target, "prefix": rec.patchPrefix, "decodes": rec.xx1Decodes, "encodes": rec.xx1Encodes, "lastDecodedCode": rec.lastDecodedCode, "lastEncodedCode": rec.lastEncodedCode });
            if ((((rec.caller !== rec.target) && (rec.caller.indexOf("app.") !== 0)) && (rec.caller.indexOf("dqf.ui_") !== 0))) {
              if (((rec.xx1Decodes > 0) && (rec.xx1Encodes > 0))) {
                orb09Alerts.push({ "caller": rec.caller, "target": rec.target, "prefix": rec.patchPrefix, "kind": "ORB09_REWRITE", "decodes": rec.xx1Decodes, "encodes": rec.xx1Encodes });
              } else if (((rec.xx1Decodes > 0) && (rec.pcmSamples > 0))) {
                orb09Alerts.push({ "caller": rec.caller, "target": rec.target, "prefix": rec.patchPrefix, "kind": "FOREIGN_XX1_DECODE_IN_DSP", "decodes": rec.xx1Decodes, "encodes": 0 });
              }
            }
          }
        } else {
          if (((rec.target !== "z2.p0_quadrature") && (rec.target !== "zint.uleb128"))) {
            ghostPorts.push({ "caller": rec.caller, "target": rec.target });
          }
        }
      }
      var denomFrames = (totChamber + totPcm);
      var dutyBps = ((denomFrames > 0) ? cleanZero(truncDivV3((totChamber * 10000), denomFrames)) : 0);
      return { "active": seamTraceBox.active, "scopeId": (useScope ? scopeId : "all"), "registeredEdges": seamEdgeOrder.length, "activeEdgeCount": activeEdges.length, "ghostPortCount": ghostPorts.length, "totalPinCalls": cleanZero(totPins), "totalOpsCalls": cleanZero(totOps), "totalChamberFrames": cleanZero(totChamber), "totalPcmSamples": cleanZero(totPcm), "chamberDutyBps": dutyBps, "edges": activeEdges, "ghostPorts": ghostPorts, "orb09Alerts": orb09Alerts, "xx1Lineage": xx1Lineage };
    }

    function bindPort(callerId, targetId, isOptional) {
      /* @dqf:L1604 [= MESH] */
      var caller = assertValidCallerId(callerId);
      if ((!portGraph[caller])) {
        portGraph[caller] = { "hard": [], "opt": [], "explicit": true };
      }
      var list = (isOptional ? portGraph[caller].opt : portGraph[caller].hard);
      if ((list.indexOf(targetId) < 0)) {
        list.push(targetId);
      }
      var target = bricks[targetId];
      if ((!target)) {
        if (isOptional) {
          return null;
        }
        throw new Error((((("SISO Interface Fault: '" + caller) + "' missing required port '") + targetId) + "'."));
      }
      var isStrict = Boolean(((((target.strictOrbital === true) && (caller !== target.id)) && (caller.indexOf("tool.") !== 0)) && (caller.indexOf("test.") !== 0)));
      return makeCallerEdgeFacade(caller, target, isStrict);
    }

    function portDirect(targetId) {
      /* @dqf:L1622 [= MESH] */
      return bindPort("dqf.bus", targetId, false);
    }

    function resolveDefinedBrickOptional(optId) {
      /* @dqf:L1626 [= MESH] */
      var c = (this);
      if ((c.optList.indexOf(optId) < 0)) {
        throw new Error((((("SISO Interface Fault: '" + c.brickId) + "' did not declare optional port '") + optId) + "'."));
      }
      if ((c.cachedEpoch !== brickOrder.length)) {
        c.optCache = Object.create(null);
        c.cachedEpoch = brickOrder.length;
      }
      if ((c.optCache[optId] !== undefined)) {
        return c.optCache[optId];
      }
      var resolved = null;
      if (bricks[optId]) {
        var useStrictOpt = Boolean(((bricks[optId].strictOrbital === true) && (c.brickId !== optId)));
        resolved = makeCallerEdgeFacade(c.brickId, bricks[optId], useStrictOpt);
      }
      c.optCache[optId] = resolved;
      return resolved;
    }

    function defineBrick(spec, optInstallerFn) {
      /* @dqf:L1647 [= MESH] */
      if ((((!spec) || ((typeof (spec.id)) !== "string")) || (!spec.id))) {
        throw new Error("DQF.defineBrick requires a non-empty string 'id'.");
      }
      if (((typeof (optInstallerFn)) === "function")) {
        verifyInstallerAotSeal(spec.id, optInstallerFn);
      } else if (((((spec.id.indexOf("test.") !== 0) && (spec.id.indexOf("pipe.") !== 0)) && (spec.id.indexOf("chain.") !== 0)) && (spec.id.indexOf("loop.") !== 0))) {
        throw new Error((("[! DQF RUNTIME TAMPER BREAKER] Brick '" + spec.id) + "' must be registered from an AOT-sealed .dqf installerFn (`python tools/dqfc.py compile`)."));
      }
      var hardList = (Array.isArray(spec.requires) ? spec.requires.slice() : []);
      var optList = (Array.isArray(spec.optional) ? spec.optional.slice() : []);
      portGraph[spec.id] = { "hard": hardList.slice(), "opt": optList.slice(), "explicit": true };
      var ports = Object.create(null);
      for (var i = 0; i < hardList.length; i++) {
        ports[hardList[i]] = bindPort(spec.id, hardList[i], false);
      }
      ports.optional = resolveDefinedBrickOptional.bind({ "brickId": spec.id, "optList": optList, "cachedEpoch": (-1), "optCache": Object.create(null) });
      var built = (((typeof (spec.create)) === "function") ? spec.create(ports) : spec);
      built.id = spec.id;
      built.requires = hardList;
      built.optional = optList;
      if ((spec.strictOrbital === true)) {
        built.strictOrbital = true;
      }
      if (((spec.orbitalSeeds && ((typeof (spec.orbitalSeeds)) === "object")) && (!built.orbitalSeeds))) {
        built.orbitalSeeds = spec.orbitalSeeds;
      }
      if ((spec.doc && (!built.doc))) {
        built.doc = spec.doc;
      }
      if ((spec.uiSpec && (!built.uiSpec))) {
        built.uiSpec = spec.uiSpec;
      }
      if ((spec.pins && (!built.pins))) {
        built.pins = spec.pins;
      }
      var normBuiltPins = normalizePins(built.pins, spec.id);
      if (normBuiltPins) {
        built.pins = normBuiltPins;
      }
      if ((((typeof (spec.datum)) === "function") && ((typeof (built.datum)) !== "function"))) {
        built.datum = spec.datum;
      }
      recordBrickMeta(built, optInstallerFn, true);
      var registered = registerBrick(built, optInstallerFn, undefined);
      if ((((typeof (spec.legacyAlias)) === "string") && spec.legacyAlias)) {
        var aliasTarget = ((((typeof (spec.legacyTarget)) === "object") && (spec.legacyTarget !== null)) ? spec.legacyTarget : registered);
        kernSetDqfProp(spec.legacyAlias, aliasTarget);
      }
      return registered;
    }

    function setLegacyAlias(aliasName, valueObj) {
      /* @dqf:L1706 [= MESH] */
      if ((((typeof (aliasName)) === "string") && aliasName)) {
        kernSetDqfProp(aliasName, valueObj);
      }
      return valueObj;
    }

    function useInstaller(installerFn) {
      /* @dqf:L1715 [= MESH] */
      if (((typeof (installerFn)) !== "function")) {
        throw new Error("Expected brick installer function.");
      }
      verifyInstallerAotSeal(String(((installerFn._dqfInstallId || installerFn.name) || "dqf.use")), installerFn);
      if ((installers.indexOf(installerFn) < 0)) {
        installers.push(installerFn);
      }
      return kernInvokeInstallerOnDqf(installerFn);
    }

    function pipeEncodeCtx(c, input) {
      /* @dqf:L1725 [= MESH] */
      var cur = input;
      for (var k = 0; k < c.stages.length; k++) {
        cur = c.stages[k].encode(cur);
      }
      return cur;
    }

    function pipeDecodeCtx(c, wire) {
      /* @dqf:L1734 [= MESH] */
      var cur = wire;
      for (var k = (c.stages.length - 1); k >= 0; k--) {
        cur = c.stages[k].decode(cur);
      }
      return cur;
    }

    function pipeTraceCtx(c, input) {
      /* @dqf:L1743 [= MESH] */
      var fwdStates = [input];
      var cur = input;
      for (var k = 0; k < c.stages.length; k++) {
        cur = c.stages[k].encode(cur);
        fwdStates.push(cur);
      }
      var revCur = cur;
      var seams = [];
      var brokenStage = null;
      var cmpFn = c.cmpEq;
      for (var r = (c.stages.length - 1); r >= 0; r--) {
        var afterEncode = revCur;
        revCur = c.stages[r].decode(afterEncode);
        var expectedBefore = fwdStates[r];
        var ok = cmpFn(revCur, expectedBefore);
        if (((!ok) && (brokenStage === null))) {
          brokenStage = (c.stages[r].id || ("stage_" + String(r)));
        }
        seams.unshift({ "index": r, "stageId": (c.stages[r].id || ("stage_" + String(r))), "ok": ok, "input": expectedBefore, "encoded": afterEncode, "decoded": revCur });
      }
      return { "pipeId": c.pipeId, "ok": (brokenStage === null), "brokenStage": brokenStage, "output": fwdStates[(fwdStates.length - 1)], "recovered": revCur, "seams": seams };
    }

    function pipeVerifyCtx(c, sampleInputs) {
      /* @dqf:L1782 [= MESH] */
      for (var k = 0; k < c.stages.length; k++) {
        if ((((typeof (c.stages[k].verify)) === "function") && (!c.stages[k].verify()))) {
          return false;
        }
      }
      if (Array.isArray(sampleInputs)) {
        for (var s = 0; s < sampleInputs.length; s++) {
          var tr = pipeTraceCtx(c, sampleInputs[s]);
          if ((!tr.ok)) {
            return false;
          }
        }
      }
      return true;
    }

    function pipeEncodeBound(input) {
      /* @dqf:L1798 [= MESH] */
      return pipeEncodeCtx((this), input);
    }

    function pipeDecodeBound(wire) {
      /* @dqf:L1801 [= MESH] */
      return pipeDecodeCtx((this), wire);
    }

    function pipeTraceBound(input) {
      /* @dqf:L1804 [= MESH] */
      return pipeTraceCtx((this), input);
    }

    function pipeVerifyBound(sampleInputs) {
      /* @dqf:L1807 [= MESH] */
      return pipeVerifyCtx((this), sampleInputs);
    }

    function pipe(pipeId, stages, eqFn) {
      /* @dqf:L1811 [= MESH] */
      if (((!Array.isArray(stages)) || (stages.length === 0))) {
        throw new Error((("DQF.pipe('" + pipeId) + "') requires >= 1 SISO stages."));
      }
      for (var i = 0; i < stages.length; i++) {
        var st = stages[i];
        if ((((!st) || ((typeof (st.encode)) !== "function")) || ((typeof (st.decode)) !== "function"))) {
          throw new Error((((("DQF.pipe('" + pipeId) + "') stage ") + String(i)) + " must expose encode() & decode()."));
        }
        if ((i > 0)) {
          assertKeyedSeam(stages[(i - 1)], st, (((((("DQF.pipe('" + pipeId) + "')[") + String((i - 1))) + "->") + String(i)) + "]"));
        }
      }
      var stagesCopy = stages.slice();
      var pCtx = { "pipeId": pipeId, "stages": stagesCopy, "cmpEq": (eqFn || deepEq) };
      var stageNames = [];
      for (var sn = 0; sn < stagesCopy.length; sn++) {
        stageNames.push((stagesCopy[sn].id || ("stage_" + String(sn))));
      }
      var firstDoc = normalizeDoc(stagesCopy[0].doc, undefined);
      var lastDoc = normalizeDoc(stagesCopy[(stagesCopy.length - 1)].doc, undefined);
      var firstPins = (stagesCopy[0].pins || normalizePins(null, stagesCopy[0].id));
      var lastPins = (stagesCopy[(stagesCopy.length - 1)].pins || normalizePins(null, stagesCopy[(stagesCopy.length - 1)].id));
      var pipePins = ((((firstPins && lastPins) && firstPins.in) && lastPins.out) ? kernFreezeShallow({ "in": firstPins.in, "out": lastPins.out }) : null);
      return assertSisoBrick({ "id": pipeId, "pins": pipePins, "doc": { "summary": (("Composite SISO codec pipeline (" + stageNames.join(" -> ")) + ")."), "in": (firstDoc.in || "stage_0 input"), "out": (lastDoc.out || "final wire output"), "guards": ["Verify bijective stage-by-stage decode(encode(x)) === x across all composed stages."] }, "stages": stagesCopy, "encode": pipeEncodeBound.bind(pCtx), "decode": pipeDecodeBound.bind(pCtx), "trace": pipeTraceBound.bind(pCtx), "verify": pipeVerifyBound.bind(pCtx) });
    }

    function stepperChainFwdBound(seed) {
      /* @dqf:L1857 [= MESH] */
      var c = (this);
      var cur = seed;
      var receipts = [];
      for (var k = 0; k < c.stages.length; k++) {
        var out = c.stages[k].stepFwd(cur);
        if ((((out && ((typeof (out)) === "object")) && (out.receipt !== undefined)) && (out.state !== undefined))) {
          receipts.push({ "mode": "receipt", "receipt": out.receipt });
          cur = out.state;
        } else {
          receipts.push({ "mode": "symmetric" });
          cur = out;
        }
      }
      return { "state": cur, "receipt": receipts };
    }

    function stepperChainRevBound(bundle) {
      /* @dqf:L1875 [= MESH] */
      var c = (this);
      var cur = ((bundle && (bundle.state !== undefined)) ? bundle.state : bundle);
      var receipts = ((bundle && Array.isArray(bundle.receipt)) ? bundle.receipt : []);
      for (var r = (c.stages.length - 1); r >= 0; r--) {
        var rc = receipts[r];
        cur = ((rc && (rc.mode === "receipt")) ? c.stages[r].stepRev({ "state": cur, "receipt": rc.receipt }) : c.stages[r].stepRev(cur));
      }
      return cur;
    }

    function stepperChainVerifyBound() {
      /* @dqf:L1889 [= MESH] */
      var c = (this);
      for (var k = 0; k < c.stages.length; k++) {
        if ((!c.stages[k].verify())) {
          return false;
        }
      }
      return true;
    }

    function chainPorts(chainId, portIds, opts) {
      /* @dqf:L1899 [= MESH] */
      var cfg = (opts || {});
      if (((!Array.isArray(portIds)) || (portIds.length === 0))) {
        throw new Error((("DQF.chainPorts('" + chainId) + "') requires >= 1 port id."));
      }
      if (((!cfg.commitAnchor) && (portIds.length > 3))) {
        throw new RangeError((((("Tick-3 (135 deg) SISO Breaker: '" + chainId) + "' exceeds 3 unanchored hops (") + String(portIds.length)) + ")."));
      }
      var stages = [];
      var allCodec = true;
      var allStepper = true;
      for (var i = 0; i < portIds.length; i++) {
        var st = bindPort(chainId, portIds[i], false);
        stages.push(st);
        if (((!st.encode) || (!st.decode))) {
          allCodec = false;
        }
        if (((!st.stepFwd) || (!st.stepRev))) {
          allStepper = false;
        }
      }
      if ((allCodec && (cfg.mode !== "stepper"))) {
        return pipe(chainId, stages, cfg.eqFn);
      }
      if ((!allStepper)) {
        throw new Error((("DQF.chainPorts('" + chainId) + "') mixes incompatible codec and stepper ports."));
      }
      for (var si = 1; si < stages.length; si++) {
        assertKeyedSeam(stages[(si - 1)], stages[si], (((((("DQF.chainPorts('" + chainId) + "')[") + String((si - 1))) + "->") + String(si)) + "]"));
      }
      var chainPins = ((stages[0].pins && stages[(stages.length - 1)].pins) ? kernFreezeShallow({ "in": stages[0].pins.in, "out": stages[(stages.length - 1)].pins.out }) : null);
      var cCtx = { "stages": stages.slice() };
      return assertSisoBrick({ "id": chainId, "pins": chainPins, "doc": { "summary": (("Guarded Tick-3 (135 deg) SISO stepper chain (" + portIds.join(" -> ")) + ")."), "in": (stages[0].doc.in || "seed state"), "out": "{ state, receipt } reversible bundle", "guards": ["Enforce Tick-3 (135 deg) <= 3 unanchored hops unless commitAnchor is explicitly set."] }, "stages": cCtx.stages, "datum": stages[0].datum, "stepFwd": stepperChainFwdBound.bind(cCtx), "stepRev": stepperChainRevBound.bind(cCtx), "verify": stepperChainVerifyBound.bind(cCtx) });
    }

    function duplexLoopDefaultAmp(plantSt, maxAmp) {
      /* @dqf:L1949 [= MESH] */
      var raw = 0;
      if (((typeof (plantSt)) === "number")) {
        raw = plantSt;
      } else if ((Array.isArray(plantSt) && (plantSt.length > 0))) {
        raw = (Number(plantSt[0]) || 0);
      } else if ((plantSt && ((typeof (plantSt)) === "object"))) {
        raw = (Number(((plantSt.amp !== undefined) ? plantSt.amp : ((plantSt.load !== undefined) ? plantSt.load : 0))) || 0);
      }
      return clampIntV3(raw, (-maxAmp), maxAmp);
    }

    function duplexLoopDatumCtx(c) {
      /* @dqf:L1960 [= MESH] */
      var pDatum = c.plantDatumFn;
      return { "plantState": pDatum(), "dc": [0, 0], "amp": 0 };
    }

    function duplexLoopFwdCtx(c, frameIn) {
      /* @dqf:L1966 [= MESH] */
      var pDatum = c.plantDatumFn;
      var f = (((frameIn && ((typeof (frameIn)) === "object")) && (frameIn.plantState !== undefined)) ? frameIn : { "plantState": ((frameIn !== undefined) ? frameIn : pDatum()), "dc": [0, 0] });
      var dc0 = ((Array.isArray(f.dc) && (f.dc.length >= 2)) ? [cleanZero(cleanZero(Math.trunc((f.dc[0] || 0)))), cleanZero(cleanZero(Math.trunc((f.dc[1] || 0))))] : [0, 0]);
      var pOut = c.plantPort.stepFwd(f.plantState);
      var plantMode = 0;
      var nextPlant = pOut;
      var plantReceipt = null;
      if ((((pOut && ((typeof (pOut)) === "object")) && (pOut.state !== undefined)) && (pOut.receipt !== undefined))) {
        plantMode = 1;
        nextPlant = pOut.state;
        plantReceipt = pOut.receipt;
      }
      var ampFn = c.customAmpFn;
      var ampVal = ((f.amp !== undefined) ? clampIntV3((f.amp || 0), (-c.maxAmp), c.maxAmp) : (ampFn ? clampIntV3((ampFn(nextPlant, f.plantState) || 0), (-c.maxAmp), c.maxAmp) : duplexLoopDefaultAmp(nextPlant, c.maxAmp)));
      var dOut = c.damperPort.stepFwd({ "dc": dc0, "amp": ampVal });
      var nextDc = ((dOut && Array.isArray(dOut.dc)) ? [cleanZero(cleanZero(Math.trunc(dOut.dc[0]))), cleanZero(cleanZero(Math.trunc(dOut.dc[1])))] : [0, 0]);
      var loadBps = Math.min(10000, truncDivV3((Math.abs(nextDc[0]) * 4142), c.satCapA));
      var band = ((loadBps < 2426) ? 0 : ((loadBps < 3431) ? 1 : ((loadBps < 4142) ? 2 : 3)));
      return { "state": { "plantState": nextPlant, "dc": nextDc, "band": band, "loadBps": cleanZero(loadBps), "autoFresh": ((band >= 3) ? 1 : 0) }, "receipt": { "plantMode": plantMode, "plantReceipt": plantReceipt, "amp": cleanZero(ampVal) } };
    }

    function duplexLoopRevCtx(c, bundleIn) {
      /* @dqf:L2010 [= MESH] */
      var b = (bundleIn || {});
      var st = (b.state || b);
      var rc = (b.receipt || { "plantMode": 0, "plantReceipt": null, "amp": 0 });
      var dc1 = (Array.isArray(st.dc) ? [cleanZero(Math.trunc((st.dc[0] || 0))), cleanZero(Math.trunc((st.dc[1] || 0)))] : [0, 0]);
      var prevD = c.damperPort.stepRev({ "dc": dc1, "amp": cleanZero(Math.trunc((rc.amp || 0))) });
      var prevDc = ((prevD && Array.isArray(prevD.dc)) ? [cleanZero(cleanZero(Math.trunc(prevD.dc[0]))), cleanZero(cleanZero(Math.trunc(prevD.dc[1])))] : [0, 0]);
      var prevPlant = ((rc.plantMode === 1) ? c.plantPort.stepRev({ "state": st.plantState, "receipt": rc.plantReceipt }) : c.plantPort.stepRev(st.plantState));
      return { "plantState": prevPlant, "dc": prevDc, "amp": cleanZero(cleanZero(Math.trunc((rc.amp || 0)))) };
    }

    function duplexLoopDatumBound() {
      /* @dqf:L2030 [= MESH] */
      return duplexLoopDatumCtx((this));
    }

    function duplexLoopFwdBound(frameIn) {
      /* @dqf:L2033 [= MESH] */
      return duplexLoopFwdCtx((this), frameIn);
    }

    function duplexLoopRevBound(bundleIn) {
      /* @dqf:L2036 [= MESH] */
      return duplexLoopRevCtx((this), bundleIn);
    }

    function duplexLoopVerifyBound() {
      /* @dqf:L2039 [= MESH] */
      var c = (this);
      if (((!c.plantPort.verify()) || (!c.damperPort.verify()))) {
        return false;
      }
      var d0 = duplexLoopDatumCtx(c);
      var fw0 = c.plantPort.stepFwd(d0.plantState);
      var pCanon = c.plantPort.stepRev(fw0);
      var sample = { "plantState": pCanon, "dc": [17, (-12)], "amp": 9 };
      var fwd = duplexLoopFwdCtx(c, sample);
      if ((((!fwd) || (!fwd.receipt)) || (fwd.receipt.dc !== undefined))) {
        return false;
      }
      var rev = duplexLoopRevCtx(c, fwd);
      return deepEq(rev, sample);
    }

    function duplexLoop(loopId, specIn) {
      /* @dqf:L2054 [= MESH] */
      var cfg = (specIn || {});
      var id = String((loopId || "")).trim();
      if ((!id)) {
        throw new Error("DQF.duplexLoop requires a non-empty loopId.");
      }
      var plantId = String(((cfg.plantPortId || cfg.plant) || "")).trim();
      var damperId = String(((cfg.damperPortId || cfg.damper) || "dqf.s20_damper")).trim();
      if ((!plantId)) {
        throw new Error((("DQF.duplexLoop('" + id) + "') requires plantPortId."));
      }
      var plantPort = bindPort(id, plantId, false);
      var damperPort = bindPort(id, damperId, false);
      if (((!plantPort.stepFwd) || (!plantPort.stepRev))) {
        throw new Error((((("DQF.duplexLoop('" + id) + "') plant '") + plantId) + "' must expose stepFwd() & stepRev()."));
      }
      if (((!damperPort.stepFwd) || (!damperPort.stepRev))) {
        throw new Error((((("DQF.duplexLoop('" + id) + "') damper '") + damperId) + "' must expose stepFwd() & stepRev()."));
      }
      var maxAmp = clampIntV3((cfg.maxAmp || 20), 1, 20);
      var satCapA = Math.max(1, cleanZero(Math.trunc(((4497540 * maxAmp)) / 20)));
      var lCtx = { "plantPort": plantPort, "damperPort": damperPort, "plantDatumFn": (((typeof (plantPort.datum)) === "function") ? plantPort.datum : defaultZeroDatum), "maxAmp": maxAmp, "satCapA": satCapA, "customAmpFn": (((typeof (cfg.ampFromState)) === "function") ? cfg.ampFromState : null) };
      var loopBrick = { "id": id, "requires": [plantId, damperId], "pins": kernFreezeShallow({ "in": "duplex_loop_frame", "out": "duplex_loop_frame" }), "doc": { "summary": (((("Closed-loop S20/L12 reversible plant-damper duplex (" + plantId) + " <-> ") + damperId) + ")."), "in": "{ plantState, dc: [a, b], amp }", "out": "{ state: { plantState, dc, band, loadBps, autoFresh }, receipt: { plantMode, plantReceipt, amp } }", "rosettaRef": ["L12_EXT_4BAND", "S20", "S38"], "guards": ["Enforce CLASS-21 state-coupled Bennett stepRev(stepFwd(x)) === x without storing full plantState or dc snapshots in receipt.", "Classify S20 preload across Rosetta [L12_EXT_4BAND] thresholds (<2426 | <3431 | <4142 | >=4142 autoFresh)."] }, "datum": duplexLoopDatumBound.bind(lCtx), "stepFwd": duplexLoopFwdBound.bind(lCtx), "stepRev": duplexLoopRevBound.bind(lCtx), "verify": duplexLoopVerifyBound.bind(lCtx) };
      if (cfg.register) {
        return registerBrick(loopBrick, undefined, undefined);
      }
      return assertSisoBrick(loopBrick);
    }

    function duplexOrbitPilotKick(dcPair, feedbackDiv, feedbackCap) {
      /* @dqf:L2105 [= MESH] */
      var da = cleanZero(Math.trunc((dcPair[0] || 0)));
      var db = cleanZero(Math.trunc((dcPair[1] || 0)));
      var pilotLegA = ((3 * da) - (4 * db));
      var kick = truncDivV3((pilotLegA * 1716), (10000 * feedbackDiv));
      return clampIntV3(kick, (-feedbackCap), feedbackCap);
    }

    function duplexOrbitFbFwd(c, midSt, kick, dcPair) {
      /* @dqf:L2114 [= MESH] */
      var fbFn = c.customFbFwd;
      if (fbFn) {
        return fbFn(midSt, kick, dcPair);
      }
      if (((typeof (midSt)) === "number")) {
        return cleanZero((cleanZero(Math.trunc(midSt)) - kick));
      }
      if ((((Array.isArray(midSt) && (midSt.length >= 2)) && ((typeof (midSt[0])) === "number")) && ((typeof (midSt[1])) === "number"))) {
        var copyArr = midSt.slice();
        copyArr[0] = cleanZero((cleanZero(Math.trunc(copyArr[0])) - kick));
        return copyArr;
      }
      if ((midSt && ((typeof (midSt)) === "object"))) {
        var outObj = kernShallowCloneObj(midSt);
        if (((typeof (outObj.x)) === "number")) {
          outObj.x = cleanZero((cleanZero(Math.trunc(outObj.x)) - kick));
        } else if (((typeof (outObj.pos)) === "number")) {
          outObj.pos = cleanZero((cleanZero(Math.trunc(outObj.pos)) - kick));
        } else if (((typeof (outObj.load)) === "number")) {
          outObj.load = cleanZero((cleanZero(Math.trunc(outObj.load)) - kick));
        }
        return outObj;
      }
      return midSt;
    }

    function duplexOrbitFbRev(c, nextSt, kick, dcPair) {
      /* @dqf:L2134 [= MESH] */
      var fbFn = c.customFbRev;
      if (fbFn) {
        return fbFn(nextSt, kick, dcPair);
      }
      if (((typeof (nextSt)) === "number")) {
        return cleanZero((cleanZero(Math.trunc(nextSt)) + kick));
      }
      if ((((Array.isArray(nextSt) && (nextSt.length >= 2)) && ((typeof (nextSt[0])) === "number")) && ((typeof (nextSt[1])) === "number"))) {
        var copyArr = nextSt.slice();
        copyArr[0] = cleanZero((cleanZero(Math.trunc(copyArr[0])) + kick));
        return copyArr;
      }
      if ((nextSt && ((typeof (nextSt)) === "object"))) {
        var outObj = kernShallowCloneObj(nextSt);
        if (((typeof (outObj.x)) === "number")) {
          outObj.x = cleanZero((cleanZero(Math.trunc(outObj.x)) + kick));
        } else if (((typeof (outObj.pos)) === "number")) {
          outObj.pos = cleanZero((cleanZero(Math.trunc(outObj.pos)) + kick));
        } else if (((typeof (outObj.load)) === "number")) {
          outObj.load = cleanZero((cleanZero(Math.trunc(outObj.load)) + kick));
        }
        return outObj;
      }
      return nextSt;
    }

    function duplexOrbitAmpProject(plantSt, maxAmp) {
      /* @dqf:L2154 [= MESH] */
      var raw = 0;
      if (((typeof (plantSt)) === "number")) {
        raw = plantSt;
      } else if ((Array.isArray(plantSt) && (plantSt.length > 0))) {
        raw = (Number(plantSt[0]) || 0);
      } else if ((plantSt && ((typeof (plantSt)) === "object"))) {
        raw = (Number(((plantSt.amp !== undefined) ? plantSt.amp : ((plantSt.load !== undefined) ? plantSt.load : ((plantSt.x !== undefined) ? plantSt.x : 0)))) || 0);
      }
      return clampIntV3(raw, (-maxAmp), maxAmp);
    }

    function duplexOrbitDatumCtx(c) {
      /* @dqf:L2165 [= MESH] */
      var pDatum = c.plantDatumFn;
      return { "plantState": pDatum(), "dc": [0, 0], "amp": 0 };
    }

    function duplexOrbitFwdCtx(c, frameIn) {
      /* @dqf:L2171 [= MESH] */
      assertOrbitalPort(c.id, frameIn, "DUPLEX_ORBIT_IN", c.inSchema);
      var dc0 = [cleanZero(frameIn.dc[0]), cleanZero(frameIn.dc[1])];
      var pFwd = c.plantFwdFn;
      var pOut = pFwd(frameIn.plantState);
      var plantMode = 0;
      var midPlant = pOut;
      var plantReceipt = null;
      if ((((pOut && ((typeof (pOut)) === "object")) && (pOut.state !== undefined)) && (pOut.receipt !== undefined))) {
        plantMode = 1;
        midPlant = pOut.state;
        plantReceipt = pOut.receipt;
      }
      var ampFn = c.customAmpFn;
      var ampVal = ((frameIn.amp !== undefined) ? cleanZero(frameIn.amp) : (ampFn ? clampIntV3((ampFn(midPlant, frameIn.plantState) || 0), (-c.maxAmp), c.maxAmp) : duplexOrbitAmpProject(midPlant, c.maxAmp)));
      var dOut = c.damperPort.stepFwd({ "dc": dc0, "amp": ampVal });
      var nextDc = ((dOut && Array.isArray(dOut.dc)) ? [cleanZero(cleanZero(Math.trunc(dOut.dc[0]))), cleanZero(cleanZero(Math.trunc(dOut.dc[1])))] : [0, 0]);
      var pilotKick = duplexOrbitPilotKick(nextDc, c.feedbackDiv, c.feedbackCap);
      var nextPlant = duplexOrbitFbFwd(c, midPlant, pilotKick, nextDc);
      var loadBps = Math.min(10000, truncDivV3((Math.abs(nextDc[0]) * 4142), c.satCapA));
      var band = ((loadBps < 2426) ? 0 : ((loadBps < 3431) ? 1 : ((loadBps < 4142) ? 2 : 3)));
      return { "state": { "plantState": nextPlant, "dc": nextDc, "pilotKick": pilotKick, "band": band, "loadBps": cleanZero(loadBps), "autoFresh": ((band >= 3) ? 1 : 0) }, "receipt": { "plantMode": plantMode, "plantReceipt": plantReceipt, "amp": cleanZero(ampVal) } };
    }

    function duplexOrbitRevCtx(c, bundleIn) {
      /* @dqf:L2214 [= MESH] */
      if (((!bundleIn) || ((typeof (bundleIn)) !== "object"))) {
        throw new TypeError((("DQF.duplexOrbit('" + c.id) + "').stepRev expects { state, receipt } bundle."));
      }
      var st = (bundleIn.state || bundleIn);
      var rc = (bundleIn.receipt || { "plantMode": 0, "plantReceipt": null, "amp": 0 });
      if ((((((!Array.isArray(st.dc)) || (st.dc.length !== 2)) || (!isSafeIntV3(rc.amp))) || (rc.amp < (-c.maxAmp))) || (rc.amp > c.maxAmp))) {
        throw new RangeError((("DQF.duplexOrbit('" + c.id) + "').stepRev invalid dc or amp domain (CLASS-39)."));
      }
      var dc1 = [cleanZero(cleanZero(Math.trunc(st.dc[0]))), cleanZero(cleanZero(Math.trunc(st.dc[1])))];
      var pilotKick = duplexOrbitPilotKick(dc1, c.feedbackDiv, c.feedbackCap);
      var midPlant = duplexOrbitFbRev(c, st.plantState, pilotKick, dc1);
      var prevD = c.damperPort.stepRev({ "dc": dc1, "amp": rc.amp });
      var prevDc = ((prevD && Array.isArray(prevD.dc)) ? [cleanZero(cleanZero(Math.trunc(prevD.dc[0]))), cleanZero(cleanZero(Math.trunc(prevD.dc[1])))] : [0, 0]);
      var pRev = c.plantRevFn;
      var prevPlant = ((rc.plantMode === 1) ? pRev({ "state": midPlant, "receipt": rc.plantReceipt }) : pRev(midPlant));
      return { "plantState": prevPlant, "dc": prevDc, "amp": cleanZero(rc.amp) };
    }

    function duplexOrbitDatumBound() {
      /* @dqf:L2242 [= MESH] */
      return duplexOrbitDatumCtx((this));
    }

    function duplexOrbitFwdBound(frameIn) {
      /* @dqf:L2245 [= MESH] */
      return duplexOrbitFwdCtx((this), frameIn);
    }

    function duplexOrbitRevBound(bundleIn) {
      /* @dqf:L2248 [= MESH] */
      return duplexOrbitRevCtx((this), bundleIn);
    }

    function duplexOrbitVerifyBound() {
      /* @dqf:L2251 [= MESH] */
      var c = (this);
      if (((!c.plantPort.verify()) || (!c.damperPort.verify()))) {
        return false;
      }
      var d0 = duplexOrbitDatumCtx(c);
      var pFwd = c.plantFwdFn;
      var pRev = c.plantRevFn;
      var fw0 = pFwd(d0.plantState);
      var pCanon = pRev(fw0);
      var sample = { "plantState": pCanon, "dc": [320, (-180)], "amp": 11 };
      var fwd = duplexOrbitFwdCtx(c, sample);
      if (((((!fwd) || (!fwd.receipt)) || (fwd.receipt.dc !== undefined)) || (fwd.receipt.plantState !== undefined))) {
        return false;
      }
      var rev = duplexOrbitRevCtx(c, fwd);
      return deepEq(rev, sample);
    }

    function duplexOrbit(orbitId, specIn) {
      /* @dqf:L2268 [= MESH] */
      var id = String((orbitId || "loop.duplex_orbit"));
      var cfg = (specIn || {});
      var rawPlant = ((cfg.plant !== undefined) ? cfg.plant : cfg.plantPortId);
      var rawDamper = ((cfg.damper !== undefined) ? cfg.damper : cfg.damperPortId);
      var plantId = (((typeof (rawPlant)) === "string") ? rawPlant : (rawPlant && rawPlant.id));
      var damperId = (((typeof (rawDamper)) === "string") ? rawDamper : ((rawDamper && rawDamper.id) || "dqf.s20_damper"));
      var plantPort = (((typeof (rawPlant)) === "string") ? bindPort(id, rawPlant, false) : makeFrozenPortFacade(assertSisoBrick(rawPlant)));
      var damperPort = (((typeof (rawDamper)) === "string") ? bindPort(id, rawDamper, false) : (rawDamper ? makeFrozenPortFacade(assertSisoBrick(rawDamper)) : bindPort(id, damperId, false)));
      var plantFwdFn = (((typeof (plantPort.stepFwd)) === "function") ? plantPort.stepFwd : (((typeof (plantPort.encode)) === "function") ? plantPort.encode : null));
      var plantRevFn = (((typeof (plantPort.stepRev)) === "function") ? plantPort.stepRev : (((typeof (plantPort.decode)) === "function") ? plantPort.decode : null));
      if (((!plantFwdFn) || (!plantRevFn))) {
        throw new Error((((("DQF.duplexOrbit('" + id) + "'): plant '") + String((plantId || "inline"))) + "' must expose stepFwd/stepRev or encode/decode."));
      }
      if ((((typeof (damperPort.stepFwd)) !== "function") || ((typeof (damperPort.stepRev)) !== "function"))) {
        throw new Error((((("DQF.duplexOrbit('" + id) + "'): damper '") + String((damperId || "inline"))) + "' must expose stepFwd and stepRev."));
      }
      var maxAmp = clampIntV3((cfg.maxAmp || 20), 1, 20);
      var satCapA = Math.max(1, cleanZero(Math.trunc((cfg.satCapA || 4497540))));
      var feedbackDiv = Math.max(1, cleanZero(Math.trunc((cfg.feedbackDiv || 64))));
      var feedbackCap = Math.max(1, cleanZero(Math.trunc((cfg.feedbackCap || 4142))));
      var customAmpFn = (((typeof (cfg.ampFromState)) === "function") ? cfg.ampFromState : null);
      var customFbFwd = (((typeof (cfg.feedbackFwd)) === "function") ? cfg.feedbackFwd : null);
      var customFbRev = (((typeof (cfg.feedbackRev)) === "function") ? cfg.feedbackRev : null);
      if (((customFbFwd && (!customFbRev)) || ((!customFbFwd) && customFbRev))) {
        throw new Error((("DQF.duplexOrbit('" + id) + "'): feedbackFwd and feedbackRev must both be supplied as an invertible pair."));
      }
      var inSchema = { "plantState": { "kind": "any", "required": true }, "dc": { "kind": "intVec", "minLen": 2, "maxLen": 2, "required": true }, "amp": { "kind": "int", "min": (-maxAmp), "max": maxAmp } };
      var oCtx = { "id": id, "plantPort": plantPort, "damperPort": damperPort, "plantFwdFn": plantFwdFn, "plantRevFn": plantRevFn, "plantDatumFn": (((typeof (plantPort.datum)) === "function") ? plantPort.datum : defaultPairDatum), "maxAmp": maxAmp, "satCapA": satCapA, "feedbackDiv": feedbackDiv, "feedbackCap": feedbackCap, "customAmpFn": customAmpFn, "customFbFwd": customFbFwd, "customFbRev": customFbRev, "inSchema": inSchema };
      var reqList = [];
      if (plantId) {
        reqList.push(plantId);
      }
      if ((damperId && (reqList.indexOf(damperId) < 0))) {
        reqList.push(damperId);
      }
      var orbitBrick = { "id": id, "requires": reqList, "pins": kernFreezeShallow({ "in": "duplex_orbit_frame", "out": "duplex_orbit_frame" }), "doc": { "summary": (((("Closed-feedback CLK_alpha/CLK_beta reversible S20/L12 orbital loop (" + String((plantId || "plant"))) + " <-> ") + String((damperId || "damper"))) + ")."), "in": "{ plantState, dc: [a, b], amp? }", "out": "{ state: { plantState, dc, pilotKick, band, loadBps, autoFresh }, receipt: { plantMode, plantReceipt, amp } }", "rosettaRef": ["KERNEL", "L01", "L12_EXT_4BAND", "S20", "S38"], "guards": ["Feed [KERNEL] (3,-2)% (1716 bps) S20 pilot return directly back into plantState on CLK_beta while preserving 0-LSB stepRev(stepFwd(x)) === x with 0 state snapshots (CLASS-21 / CLASS-41).", "Reject out-of-domain amp, floats, NaN, or -0 at ingress via DQF.assertOrbitalPort (CLASS-39)."] }, "datum": duplexOrbitDatumBound.bind(oCtx), "stepFwd": duplexOrbitFwdBound.bind(oCtx), "stepRev": duplexOrbitRevBound.bind(oCtx), "verify": duplexOrbitVerifyBound.bind(oCtx) };
      if (cfg.register) {
        return registerBrick(orbitBrick, undefined, undefined);
      }
      return assertSisoBrick(orbitBrick);
    }

    function xx1Crc16(word16In, xorMask16) {
      /* @dqf:L2347 [= MESH] */
      var w = (word16In & 65535);
      var crc = 65535;
      var b0 = ((((w) >>> 0) >>> (8)) & 255);
      var b1 = (w & 255);
      for (var bi = 0; bi < 2; bi++) {
        crc = (crc ^ (((((bi === 0) ? b0 : b1)) | 0) << (8)));
        for (var bit = 0; bit < 8; bit++) {
          crc = (((crc & 32768) !== 0) ? (((((crc) | 0) << (1)) ^ 4129) & 65535) : ((((crc) | 0) << (1)) & 65535));
        }
      }
      return ((((crc ^ xorMask16) & 65535)) >>> 0);
    }

    function xx1HexByte2(v) {
      /* @dqf:L2362 [= MESH] */
      var h = ((v & 255)).toString(16).toUpperCase();
      return ((h.length < 2) ? ("0" + h) : h);
    }

    function xx1Word16ToCodeCtx(c, w16) {
      /* @dqf:L2368 [= MESH] */
      var cand = (c.highBase ? (c.base + (w16 & 65535)) : (w16 & 65535));
      return (((cand >= c.base) && (cand < (c.base + c.span))) ? cand : (-1));
    }

    function xx1EncodeCtx(c, input) {
      /* @dqf:L2374 [= MESH] */
      if (((typeof (input)) === "number")) {
        if ((((!isSafeIntV3(input)) || (input < c.base)) || (input >= (c.base + c.span)))) {
          throw new RangeError((((((((c.prefix + ".encode: integer code ") + (Object.is(input, -0) ? "-0" : String(input))) + " outside keyway [") + String(c.base)) + "..") + String(((c.base + c.span) - 1))) + "] or non-integer (CLASS-35/39)."));
        }
        return cleanZero(input);
      }
      var obj = ((input && ((typeof (input)) === "object")) ? input : c.defaults);
      if ((((typeof (obj.code)) === "number") && (Object.keys(obj).length === 1))) {
        if ((((!isSafeIntV3(obj.code)) || (obj.code < c.base)) || (obj.code >= (c.base + c.span)))) {
          throw new RangeError((((((((c.prefix + ".encode: obj.code ") + (Object.is(obj.code, -0) ? "-0" : String(obj.code))) + " outside keyway [") + String(c.base)) + "..") + String(((c.base + c.span) - 1))) + "] (CLASS-35/39)."));
        }
        return cleanZero(obj.code);
      }
      var rel = 0;
      for (var i = 0; i < c.fields.length; i++) {
        var fd = c.fields[i];
        var rawV = ((obj[fd.name] !== undefined) ? obj[fd.name] : ((c.defaults[fd.name] !== undefined) ? c.defaults[fd.name] : 0));
        var cl = clampIntV3((rawV || 0), 0, fd.mask);
        rel = (rel | (((cl) | 0) << (fd.shift)));
      }
      rel = ((rel) >>> 0);
      if ((rel >= c.span)) {
        rel = (rel % c.span);
      }
      return cleanZero((c.base + rel));
    }

    function xx1DecodeIntCtx(c, codeIn) {
      /* @dqf:L2407 [= MESH] */
      if ((((((typeof (codeIn)) !== "number") || (!isSafeIntV3(codeIn))) || (codeIn < c.base)) || (codeIn >= (c.base + c.span)))) {
        throw new RangeError((((((((c.prefix + ".decode: integer code ") + (Object.is(codeIn, -0) ? "-0" : String(codeIn))) + " outside keyway [") + String(c.base)) + "..") + String(((c.base + c.span) - 1))) + "] or non-integer (CLASS-35/39)."));
      }
      var codeVal = cleanZero(codeIn);
      var rel = (((codeVal - c.base)) >>> 0);
      var out = { "code": cleanZero(codeVal) };
      for (var i = 0; i < c.fields.length; i++) {
        var fd = c.fields[i];
        out[fd.name] = cleanZero(((((rel) >>> 0) >>> (fd.shift)) & fd.mask));
      }
      return out;
    }

    function xx1PackHexCtx(c, specOrCode) {
      /* @dqf:L2425 [= MESH] */
      var codeVal = xx1EncodeCtx(c, specOrCode);
      var w16 = (c.highBase ? ((codeVal - c.base) & 65535) : (codeVal & 65535));
      var tag = xx1Crc16(w16, c.xorMask16);
      return ((((c.prefix + xx1HexByte2(((((w16) >>> 0) >>> (8)) & 255))) + xx1HexByte2((w16 & 255))) + xx1HexByte2(((((tag) >>> 0) >>> (8)) & 255))) + xx1HexByte2((tag & 255)));
    }

    function xx1UnpackHealCtx(c, hexIn) {
      /* @dqf:L2439 [= MESH] */
      var raw = stripNonAlnumUpper(hexIn);
      if ((raw.slice(0, c.prefix.length) === c.prefix)) {
        raw = raw.slice(c.prefix.length);
      }
      if ((!isUpperHex8(raw))) {
        throw new Error((((("Invalid " + c.prefix) + " patch hex (expected ") + c.prefix) + " + 8 hex digits)."));
      }
      var bytes = new Uint8Array(4);
      for (var i = 0; i < 4; i++) {
        bytes[i] = parseInt(raw.slice((i * 2), ((i * 2) + 2)), 16);
      }
      var w0 = (((((bytes[0]) | 0) << (8)) | bytes[1]) & 65535);
      var t0 = (((((bytes[2]) | 0) << (8)) | bytes[3]) & 65535);
      var c0 = xx1Word16ToCodeCtx(c, w0);
      if (((c0 >= 0) && (xx1Crc16(w0, c.xorMask16) === t0))) {
        var dec0 = xx1DecodeIntCtx(c, c0);
        return { "ok": true, "valid": 1, "healed": false, "healedBit": (-1), "flippedBit": (-1), "code": c0, "spec": dec0, "decoded": dec0, "hex": xx1PackHexCtx(c, c0) };
      }
      for (var bit = 0; bit < 32; bit++) {
        var mut = Uint8Array.from(bytes);
        var bIdx = (((bit) >>> 0) >>> (3));
        mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
        var wm = (((((mut[0]) | 0) << (8)) | mut[1]) & 65535);
        var tm = (((((mut[2]) | 0) << (8)) | mut[3]) & 65535);
        var cm = xx1Word16ToCodeCtx(c, wm);
        if (((cm >= 0) && (xx1Crc16(wm, c.xorMask16) === tm))) {
          var decM = xx1DecodeIntCtx(c, cm);
          return { "ok": true, "valid": 1, "healed": true, "healedBit": bit, "flippedBit": bit, "code": cm, "spec": decM, "decoded": decM, "hex": xx1PackHexCtx(c, cm) };
        }
      }
      throw new Error((("Unrecoverable multi-bit corruption in " + c.prefix) + " patch."));
    }

    function xx1EncodeBound(input) {
      /* @dqf:L2470 [= MESH] */
      return xx1EncodeCtx((this), input);
    }

    function xx1DecodeBound(codeOrHex) {
      /* @dqf:L2473 [= MESH] */
      var c = (this);
      if (((typeof (codeOrHex)) === "string")) {
        return xx1UnpackHealCtx(c, codeOrHex).spec;
      }
      return xx1DecodeIntCtx(c, codeOrHex);
    }

    function xx1PackHexBound(specOrCode) {
      /* @dqf:L2480 [= MESH] */
      return xx1PackHexCtx((this), specOrCode);
    }

    function xx1UnpackHealBound(hexIn) {
      /* @dqf:L2483 [= MESH] */
      return xx1UnpackHealCtx((this), hexIn);
    }

    function xx1GetPresetBound(id) {
      /* @dqf:L2486 [= MESH] */
      var c = (this);
      for (var i = 0; i < c.presets.length; i++) {
        if ((c.presets[i] && (c.presets[i].id === id))) {
          return c.presets[i];
        }
      }
      return ((c.presets.length > 0) ? c.presets[0] : null);
    }

    function xx1VerifyKeyspaceBound() {
      /* @dqf:L2495 [= MESH] */
      var c = (this);
      var step = ((c.span <= 8192) ? 1 : Math.max(1, cleanZero(Math.trunc((c.span) / 4096))));
      var codeCur = c.base;
      var _wbCap_2 = 16384, _wbCnt_2 = 0;
      while ((codeCur < (c.base + c.span))) {
        if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("siso_bus: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
        var dec = xx1DecodeIntCtx(c, codeCur);
        if (((dec.code !== codeCur) || (xx1EncodeCtx(c, dec) !== codeCur))) {
          return false;
        }
        codeCur = (codeCur + step);
      }
      var lastC = ((c.base + c.span) - 1);
      if ((xx1EncodeCtx(c, xx1DecodeIntCtx(c, lastC)) !== lastC)) {
        return false;
      }
      var rejectedLow = false;
      try {
        xx1DecodeIntCtx(c, (c.base - 1));
      } catch (_eL) {
        rejectedLow = true;
      }
      if ((!rejectedLow)) {
        return false;
      }
      var rejectedHigh = false;
      try {
        xx1DecodeIntCtx(c, (c.base + c.span));
      } catch (_eH) {
        rejectedHigh = true;
      }
      if ((!rejectedHigh)) {
        return false;
      }
      var sampleCode = (((c.presets.length > 0) && c.presets[0].spec) ? xx1EncodeCtx(c, c.presets[0].spec) : c.base);
      var cleanHex = xx1PackHexCtx(c, sampleCode);
      var pLen = c.prefix.length;
      var rawB = new Uint8Array(4);
      for (var bi = 0; bi < 4; bi++) {
        rawB[bi] = parseInt(cleanHex.slice((pLen + (bi * 2)), ((pLen + 2) + (bi * 2))), 16);
      }
      for (var bit = 0; bit < 32; bit++) {
        var mut = Uint8Array.from(rawB);
        var bIdx = (((bit) >>> 0) >>> (3));
        mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
        var bad = ((((c.prefix + xx1HexByte2(mut[0])) + xx1HexByte2(mut[1])) + xx1HexByte2(mut[2])) + xx1HexByte2(mut[3]));
        var h = xx1UnpackHealCtx(c, bad);
        if ((((((!h.ok) || (!h.healed)) || (h.healedBit !== bit)) || (h.code !== sampleCode)) || (h.hex !== cleanHex))) {
          return false;
        }
      }
      return true;
    }

    function createXx1Codec(specIn) {
      /* @dqf:L2530 [= MESH] */
      var s = (specIn || {});
      var prefix = String((s.prefix || "XX1")).trim().toUpperCase();
      var base = cleanZero(Math.trunc((s.base || 0)));
      var span = Math.max(1, cleanZero(Math.trunc((s.span || 4096))));
      var xorMask16 = (((s.xorMask16 !== undefined) ? cleanZero(Math.trunc(s.xorMask16)) : 27961) & 65535);
      var rawFields = (Array.isArray(s.fields) ? s.fields : []);
      var fields = [];
      var bitOffset = 0;
      for (var fi = 0; fi < rawFields.length; fi++) {
        var rf = rawFields[fi];
        var fname = String((rf[0] || ("f" + String(fi))));
        var fbits = clampIntV3((rf[1] || 1), 1, 24);
        var fmax = ((((1) | 0) << (fbits)) - 1);
        fields.push({ "name": fname, "bits": fbits, "shift": bitOffset, "mask": fmax });
        bitOffset = (bitOffset + fbits);
      }
      var defaults = ((s.defaults && ((typeof (s.defaults)) === "object")) ? s.defaults : Object.create(null));
      var presets = (Array.isArray(s.presets) ? s.presets.slice() : []);
      var xCtx = { "prefix": prefix, "base": base, "span": span, "xorMask16": xorMask16, "fields": fields, "defaults": defaults, "presets": presets, "highBase": ((base + span) > 65536) };
      return { "prefix": prefix, "base": base, "span": span, "xorMask16": xorMask16, "fields": fields, "presets": presets, "encode": xx1EncodeBound.bind(xCtx), "decode": xx1DecodeBound.bind(xCtx), "packPatchHex": xx1PackHexBound.bind(xCtx), "unpackAndHealPatchHex": xx1UnpackHealBound.bind(xCtx), "getPresetById": xx1GetPresetBound.bind(xCtx), "verifyKeyspace": xx1VerifyKeyspaceBound.bind(xCtx) };
    }

    function hasBrick(id) {
      /* @dqf:L2578 [= MESH] */
      return Boolean((id && bricks[id]));
    }

    function isVerifyPass(res) {
      /* @dqf:L2582 [= MESH] */
      if ((res === true)) {
        return true;
      }
      if ((res && ((typeof (res)) === "object"))) {
        return (res.ok === true);
      }
      return false;
    }

    function verifyBrick(id) {
      /* @dqf:L2590 [= MESH] */
      var b = (id ? bricks[id] : null);
      if (((!b) || ((typeof (b.verify)) !== "function"))) {
        return false;
      }
      return isVerifyPass(b.verify());
    }

    function verifyAll() {
      /* @dqf:L2598 [= MESH] */
      var t0 = kernNowMs();
      var results = [];
      var allOk = true;
      for (var i = 0; i < brickOrder.length; i++) {
        var id = brickOrder[i];
        var b = bricks[id];
        var ok = false;
        var errMsg = "";
        var bt0 = kernNowMs();
        try {
          var vRes = b.verify();
          ok = isVerifyPass(vRes);
          if (((((!ok) && vRes) && ((typeof (vRes)) === "object")) && vRes.reason)) {
            errMsg = String(vRes.reason);
          }
        } catch (err) {
          ok = false;
          errMsg = ((err && err.message) ? err.message : String(err));
        }
        var bElapsed = (kernNowMs() - bt0);
        if ((!ok)) {
          allOk = false;
        }
        results.push({ "id": id, "ok": ok, "elapsedMs": bElapsed, "error": errMsg });
      }
      return { "allOk": allOk, "elapsedMs": (kernNowMs() - t0), "count": results.length, "results": results };
    }

    function buildWorkerSource(optInstallerList, workerMainFn) {
      /* @dqf:L2627 [= MESH] */
      var list = (optInstallerList || installers);
      var chunks = ["\"use strict\";", "var DQF = {}; if (typeof self !== \"undefined\" && self) self.DQF = DQF;"];
      for (var i = 0; i < list.length; i++) {
        chunks.push((("(" + list[i].toString()) + ")(DQF);"));
      }
      if ((Object.keys(aotSealManifest).length > 0)) {
        chunks.push((("if (typeof DQF.registerAotSealManifest === \"function\") DQF.registerAotSealManifest(" + JSON.stringify(aotSealManifest)) + ");"));
      }
      if (((typeof (workerMainFn)) === "function")) {
        chunks.push((("(" + workerMainFn.toString()) + ")(self, DQF);"));
      }
      return chunks.join("\n");
    }

    function minWorkerVisitDfs(pid, st) {
      /* @dqf:L2644 [= MESH] */
      if (st.visited[pid]) {
        return;
      }
      st.visited[pid] = 1;
      var node = portGraph[pid];
      if (((!node) || (!node.explicit))) {
        st.hitLegacyOpaque = true;
        return;
      }
      var inst = portInstallers[pid];
      var coBricks = [pid];
      if (((typeof (inst)) === "function")) {
        for (var b = 0; b < brickOrder.length; b++) {
          var sib = brickOrder[b];
          if (((sib !== pid) && (portInstallers[sib] === inst))) {
            st.visited[sib] = 1;
            coBricks.push(sib);
          }
        }
      }
      for (var c1 = 0; c1 < coBricks.length; c1++) {
        var n1 = portGraph[coBricks[c1]];
        if (((!n1) || (!n1.explicit))) {
          st.hitLegacyOpaque = true;
          return;
        }
        for (var i = 0; i < n1.hard.length; i++) {
          minWorkerVisitDfs(n1.hard[i], st);
        }
      }
      if ((((typeof (inst)) === "function") && (st.ordered.indexOf(inst) < 0))) {
        st.ordered.push(inst);
      }
      for (var c2 = 0; c2 < coBricks.length; c2++) {
        var n2 = portGraph[coBricks[c2]];
        for (var j = 0; j < n2.opt.length; j++) {
          if (bricks[n2.opt[j]]) {
            minWorkerVisitDfs(n2.opt[j], st);
          }
        }
      }
    }

    function buildMinimalWorkerSource(rootPortIds, workerMainFn) {
      /* @dqf:L2688 [= MESH] */
      var st = { "visited": Object.create(null), "hitLegacyOpaque": false, "ordered": [install_siso_bus] };
      var roots = (Array.isArray(rootPortIds) ? rootPortIds : [rootPortIds]);
      for (var r = 0; r < roots.length; r++) {
        minWorkerVisitDfs(roots[r], st);
      }
      return buildWorkerSource((st.hitLegacyOpaque ? installers : st.ordered), workerMainFn);
    }

    function wiringGraph() {
      /* @dqf:L2699 [= MESH] */
      var snap = Object.create(null);
      var keys = Object.keys(portGraph);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        snap[k] = { "hard": portGraph[k].hard.slice(), "opt": portGraph[k].opt.slice(), "explicit": portGraph[k].explicit };
      }
      return snap;
    }

    function registerData(spec) {
      /* @dqf:L2715 [= MESH] */
      if ((((!spec) || ((typeof (spec.id)) !== "string")) || (!spec.id))) {
        throw new Error("DQF.registerData requires a non-empty string 'id'.");
      }
      var val = spec.value;
      var tag16 = ((spec.tag16 !== undefined) ? (spec.tag16 & 65535) : 0);
      var rawB = 0;
      var packB = 0;
      if (((spec.bundle !== undefined) && (spec.bundle !== null))) {
        var bPort = bricks["wire.lz62_bundle"];
        var unpacker = (((bPort && bPort.ops) && ((typeof (bPort.ops.unpack)) === "function")) ? bPort.ops.unpack : kernGetLegacyBundleUnpacker());
        if ((!unpacker)) {
          throw new Error((("DQF.registerData('" + spec.id) + "') bundle unpacking requires @dqf/lz62-bundle."));
        }
        var unpacked = unpacker(spec.bundle);
        val = unpacked.value;
        tag16 = (unpacked.tag16 & 65535);
        rawB = (unpacked.rawB || 0);
        packB = (unpacked.packB || 0);
        if (((spec.tag16 !== undefined) && ((spec.tag16 & 65535) !== tag16))) {
          throw new Error(((((("DQF.registerData('" + spec.id) + "') Chiral16 mismatch: expected ") + String((spec.tag16 & 65535))) + ", got ") + String(tag16)));
        }
      }
      var rec = { "id": spec.id, "tag16": tag16, "value": val, "rawB": rawB, "packB": packB };
      if ((!dataPacks[spec.id])) {
        dataOrder.push(spec.id);
      }
      dataPacks[spec.id] = rec;
      return rec;
    }

    function getData(id) {
      /* @dqf:L2748 [= MESH] */
      return (dataPacks[id] ? dataPacks[id].value : undefined);
    }

    function computePackTag16(packId, requiresPacks, providesBricks) {
      /* @dqf:L2752 [= MESH] */
      var reqs = (Array.isArray(requiresPacks) ? requiresPacks.slice() : []);
      var provs = (Array.isArray(providesBricks) ? providesBricks.slice() : []);
      var sig = ((((("DQFPACK1|" + String((packId || ""))) + "|req:") + reqs.join(",")) + "|out:") + provs.join(","));
      var crc = 32897;
      var r65537 = 0;
      var r257 = 0;
      for (var i = 0; i < sig.length; i++) {
        var bv = (sig.charCodeAt(i) & 255);
        crc = (crc ^ (((bv) | 0) << (8)));
        for (var bit = 0; bit < 8; bit++) {
          if (((crc & 32768) !== 0)) {
            crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
          } else {
            crc = ((((crc) | 0) << (1)) & 65535);
          }
        }
        r65537 = (((r65537 * 131) + bv) % 65537);
        r257 = (((r257 * 131) + bv) % 257);
      }
      var fk = (((r65537 & 65535) ^ ((((r257 & 255)) | 0) << (8))) & 65535);
      return cleanZero(((crc ^ fk) & 65535));
    }

    function registerPack(spec) {
      /* @dqf:L2775 [= MESH] */
      if ((((!spec) || ((typeof (spec.id)) !== "string")) || (!spec.id))) {
        throw new Error("DQF.registerPack requires a non-empty string 'id'.");
      }
      var normDoc = normalizeDoc(spec.doc, undefined);
      if ((((!normDoc.summary) || (!normDoc.in)) || (!normDoc.out))) {
        throw new Error((("SISO Pack Doc Fault: '" + spec.id) + "' must embed self-documenting doc { summary, in, out }."));
      }
      var reqPacks = (Array.isArray(spec.requiresPacks) ? spec.requiresPacks.slice() : []);
      for (var r = 0; r < reqPacks.length; r++) {
        if ((!nativePacks[reqPacks[r]])) {
          throw new Error((((("SISO Pack Interface Fault: '" + spec.id) + "' missing required upstream pack '") + reqPacks[r]) + "'."));
        }
      }
      if (((typeof (spec.install)) === "function")) {
        useInstaller(spec.install);
      }
      var provBricks = (Array.isArray(spec.providesBricks) ? spec.providesBricks.slice() : []);
      if ((provBricks.length === 0)) {
        throw new Error((("SISO Pack Interface Fault: '" + spec.id) + "' must declare >= 1 exported brick in providesBricks."));
      }
      for (var p = 0; p < provBricks.length; p++) {
        if ((!bricks[provBricks[p]])) {
          throw new Error((((("SISO Pack Interface Fault: '" + spec.id) + "' did not mount declared brick '") + provBricks[p]) + "'."));
        }
      }
      var expectedTag16 = computePackTag16(spec.id, reqPacks, provBricks);
      if (((spec.tag16 !== undefined) && ((spec.tag16 & 65535) !== expectedTag16))) {
        throw new Error((((((("SISO Pack Chiral16 Fault: '" + spec.id) + "' expected tag16 ") + String(expectedTag16)) + ", got ") + String((spec.tag16 & 65535))) + "."));
      }
      var rec = kernFreezeShallow({ "id": spec.id, "tag16": expectedTag16, "requiresPacks": kernFreezeShallow(reqPacks), "providesBricks": kernFreezeShallow(provBricks), "doc": normDoc });
      if ((!nativePacks[spec.id])) {
        packOrder.push(spec.id);
      }
      nativePacks[spec.id] = rec;
      return rec;
    }

    function verifyPacks() {
      /* @dqf:L2819 [= MESH] */
      var results = [];
      var allOk = true;
      for (var i = 0; i < packOrder.length; i++) {
        var pid = packOrder[i];
        var pk = nativePacks[pid];
        var ok = true;
        var errMsg = "";
        if ((((((!pk) || (!pk.doc)) || (!pk.doc.summary)) || (!pk.doc.in)) || (!pk.doc.out))) {
          ok = false;
          errMsg = "missing self-documenting doc";
        }
        if (ok) {
          for (var r = 0; r < pk.requiresPacks.length; r++) {
            if ((!nativePacks[pk.requiresPacks[r]])) {
              ok = false;
              errMsg = ("missing upstream pack " + pk.requiresPacks[r]);
              break;
            }
          }
        }
        if (ok) {
          for (var b = 0; b < pk.providesBricks.length; b++) {
            if ((!bricks[pk.providesBricks[b]])) {
              ok = false;
              errMsg = ("unmounted brick " + pk.providesBricks[b]);
              break;
            }
          }
        }
        if ((ok && (pk.tag16 !== computePackTag16(pk.id, pk.requiresPacks, pk.providesBricks)))) {
          ok = false;
          errMsg = "Chiral16 tag16 drift";
        }
        if ((!ok)) {
          allOk = false;
        }
        results.push({ "id": pid, "ok": ok, "tag16": (pk ? pk.tag16 : 0), "error": errMsg });
      }
      return { "allOk": allOk, "count": results.length, "results": results };
    }

    function appResetDatumBound() {
      /* @dqf:L2862 [= MESH] */
      var c = (this);
      c.app.state = c.spec.datum();
      if (((typeof (c.spec.onDatumReset)) === "function")) {
        c.spec.onDatumReset(c.app.state, c.app);
      }
      return c.app.state;
    }

    function appPinMapBound() {
      /* @dqf:L2872 [= MESH] */
      var c = (this);
      if (((typeof (c.spec.pinMap)) === "function")) {
        return c.spec.pinMap(c.app);
      }
      var uiObj = kernGetDqfProp("ui");
      if ((uiObj && ((typeof (uiObj.pinMap)) === "function"))) {
        return uiObj.pinMap();
      }
      return [];
    }

    function appVerifyBound() {
      /* @dqf:L2881 [= MESH] */
      var c = (this);
      var base = verifyAll();
      var appOk = true;
      var appErr = "";
      try {
        var dProbe = c.spec.datum();
        if (((!dProbe) || ((typeof (dProbe)) !== "object"))) {
          appOk = false;
        } else if (((typeof (c.spec.verify)) === "function")) {
          appOk = Boolean(c.spec.verify(c.app));
        }
      } catch (err) {
        appOk = false;
        appErr = ((err && err.message) ? err.message : String(err));
      }
      var results = base.results.slice();
      results.push({ "id": c.spec.id, "ok": appOk, "error": appErr });
      return { "allOk": Boolean((base.allOk && appOk)), "appId": c.spec.id, "appOk": appOk, "elapsedMs": base.elapsedMs, "count": results.length, "results": results };
    }

    function registerApp(spec) {
      /* @dqf:L2908 [= MESH] */
      if ((((!spec) || ((typeof (spec.id)) !== "string")) || (!spec.id))) {
        throw new Error("DQF.registerApp requires a non-empty string 'id'.");
      }
      if (((typeof (spec.datum)) !== "function")) {
        throw new Error((("DQF.registerApp('" + spec.id) + "') requires a datum() #@(0,0) ground-state factory."));
      }
      var aCtx = { "spec": spec, "app": null };
      var app = { "id": spec.id, "title": String((spec.title || spec.id)), "doc": normalizeDoc(spec.doc, spec.id), "state": spec.datum(), "actions": (spec.actions || Object.create(null)), "datum": spec.datum, "initFn": (((typeof (spec.init)) === "function") ? spec.init : null), "destroy": (((typeof (spec.destroy)) === "function") ? spec.destroy : null), "mount": (((typeof (spec.mount)) === "function") ? spec.mount : null), "resetDatum": appResetDatumBound.bind(aCtx), "pinMap": appPinMapBound.bind(aCtx), "verify": appVerifyBound.bind(aCtx) };
      aCtx.app = app;
      if ((!apps[spec.id])) {
        appOrder.push(spec.id);
      }
      apps[spec.id] = app;
      if ((!kernGetDqfProp("deckMode"))) {
        kernSetDqfProp("activeApp", app);
        var uiObj = kernGetDqfProp("ui");
        if ((uiObj && ((typeof (uiObj.registerHeadlessVerify)) === "function"))) {
          uiObj.registerHeadlessVerify(app.verify);
        }
        if (((spec.autoInit !== false) && app.initFn)) {
          var iFn = app.initFn;
          var td = iFn(app, kernGetDocOrNull());
          if (((typeof (td)) === "function")) {
            mountedCleanup = td;
          }
        }
      }
      return app;
    }

    function runMountedCleanupBound() {
      /* @dqf:L2950 [= MESH] */
      var c = (this);
      var scFn = c.scopeCleanup;
      var tdFn = c.teardown;
      if (((typeof (scFn)) === "function")) {
        scFn();
      }
      if (((typeof (tdFn)) === "function")) {
        tdFn();
      } else if (((typeof (c.app.destroy)) === "function")) {
        c.app.destroy(c.app);
      }
    }

    function mountApp(appId, stageEl) {
      /* @dqf:L2961 [= MESH] */
      var app = apps[appId];
      if ((!app)) {
        throw new Error((("DQF.mountApp: unknown cartridge '" + appId) + "'."));
      }
      if (((typeof (mountedCleanup)) === "function")) {
        var prevClean = mountedCleanup;
        mountedCleanup = null;
        prevClean();
      }
      kernCloneAppTemplateIntoStage(appId, stageEl);
      app.state = app.datum();
      kernSetDqfProp("activeApp", app);
      var uiObj = kernGetDqfProp("ui");
      if ((uiObj && ((typeof (uiObj.registerHeadlessVerify)) === "function"))) {
        uiObj.registerHeadlessVerify(app.verify);
      }
      var scope = ((uiObj && ((typeof (uiObj.beginMountScope)) === "function")) ? uiObj.beginMountScope() : null);
      var teardown = null;
      var hadErr = false;
      var caughtErr = null;
      try {
        if (((typeof (app.mount)) === "function")) {
          var mFn = app.mount;
          teardown = mFn(stageEl, app);
        } else if (((typeof (app.initFn)) === "function")) {
          var iFn = app.initFn;
          teardown = iFn(app, (stageEl || kernGetDocOrNull()));
        }
      } catch (errM) {
        hadErr = true;
        caughtErr = errM;
      }
      var scopeCleanup = (scope ? scope.end() : null);
      if (hadErr) {
        throw new Error(((caughtErr && caughtErr.message) ? caughtErr.message : String(caughtErr)));
      }
      mountedCleanup = runMountedCleanupBound.bind({ "scopeCleanup": scopeCleanup, "teardown": teardown, "app": app });
      return app;
    }

    function describe(id) {
      /* @dqf:L3003 [= MESH] */
      if (bricks[id]) {
        var fac = makeFrozenPortFacade(bricks[id]);
        var node = (portGraph[id] || { "hard": [], "opt": [] });
        return kernFreezeShallow({ "id": id, "type": "brick", "kind": fac.kind, "pins": fac.pins, "requires": kernFreezeShallow(node.hard.slice()), "optional": kernFreezeShallow(node.opt.slice()), "ops": kernFreezeShallow(Object.keys(fac.ops)), "doc": fac.doc, "uiSpec": fac.uiSpec });
      }
      if (apps[id]) {
        var a = apps[id];
        return kernFreezeShallow({ "id": id, "type": "app", "title": a.title, "actions": kernFreezeShallow(Object.keys((a.actions || Object.create(null)))), "doc": (a.doc || normalizeDoc(null, undefined)) });
      }
      if (dataPacks[id]) {
        var dp = dataPacks[id];
        return kernFreezeShallow({ "id": id, "type": "data", "tag16": dp.tag16, "rawB": dp.rawB, "packB": dp.packB });
      }
      if (nativePacks[id]) {
        var np = nativePacks[id];
        return kernFreezeShallow({ "id": id, "type": "pack", "tag16": np.tag16, "requiresPacks": np.requiresPacks, "providesBricks": np.providesBricks, "doc": np.doc });
      }
      return null;
    }

    function getBrickDoc(id) {
      /* @dqf:L3055 [= MESH] */
      return (bricks[id] ? makeFrozenPortFacade(bricks[id]).doc : null);
    }

    function catalog() {
      /* @dqf:L3059 [= MESH] */
      var bList = [];
      var aList = [];
      var dList = [];
      var pList = [];
      for (var i = 0; i < brickOrder.length; i++) {
        bList.push(describe(brickOrder[i]));
      }
      for (var j = 0; j < appOrder.length; j++) {
        aList.push(describe(appOrder[j]));
      }
      for (var k = 0; k < dataOrder.length; k++) {
        dList.push(describe(dataOrder[k]));
      }
      for (var m = 0; m < packOrder.length; m++) {
        pList.push(describe(packOrder[m]));
      }
      return { "bricks": bList, "apps": aList, "data": dList, "packs": pList };
    }

    function exportAgentBrief(optAppId) {
      /* @dqf:L3073 [= MESH] */
      var actApp = kernGetDqfProp("activeApp");
      var targetId = (optAppId || (actApp ? actApp.id : ((appOrder.length > 0) ? appOrder[0] : "")));
      var appMeta = ((targetId && apps[targetId]) ? describe(targetId) : null);
      var vRes = verifyAll();
      var pRes = verifyPacks();
      var cat = catalog();
      return { "schema": "DQF-AGENT-BRIEF-V1", "invariants": { "nativeBigInt": 0, "ContinuousMath": 0, "FloatLiteral": 0, "ExternalDeps": 0, "ThirdPartyDeps": 0, "NativePacksSealed": (pRes.allOk ? 1 : 0), "Closures": 0, "SISOSeams": 0 }, "ceilings53": { "sq53": 94906265, "bNorm53": 67108863, "uniformMul53": 54794158, "maxSafeInt": 9007199254740991 }, "activeApp": appMeta, "verifyAllOk": ((vRes.allOk && pRes.allOk) ? 1 : 0), "verifiedBrickCount": vRes.count, "verifiedPackCount": pRes.count, "bricks": cat.bricks, "packs": cat.packs };
    }

    function auditWiringCheckPortRef(eid, strictPorts, faults, portId, isOptional, ctxLabel, chainId) {
      /* @dqf:L3109 [= MESH] */
      if (((!portId) || (!strictPorts))) {
        return;
      }
      if (((!bricks[portId]) && (!isOptional))) {
        faults.push({ "entityId": eid, "chainId": (chainId || ""), "code": "UNKNOWN_WIRING_PORT", "detail": (((ctxLabel + " references unmounted SISO brick '") + portId) + "'") });
      }
    }

    function auditWiringSpec(entityId, rawSpec, optStrictPorts) {
      /* @dqf:L3123 [= MESH] */
      var w = normalizeWiringSpec(rawSpec);
      var strictPorts = (optStrictPorts !== false);
      var faults = [];
      var eid = String((entityId || "anonymous"));
      if ((!w)) {
        return { "entityId": eid, "ok": false, "busCount": 0, "chainCount": 0, "stageCount": 0, "stateOwnerCount": 0, "patchPortCount": 0, "faultCount": 1, "faults": [{ "entityId": eid, "chainId": "", "code": "MISSING_WIRING_SPEC", "detail": "No doc.wiring spec provided" }] };
      }
      var seenBusCh = Object.create(null);
      for (var b = 0; b < w.buses.length; b++) {
        var bus = w.buses[b];
        if (seenBusCh[bus.ch]) {
          faults.push({ "entityId": eid, "chainId": ("bus:" + bus.id), "code": "DUPLICATE_BUS_CHANNEL", "detail": (((("Duplicate bus channel number " + String(bus.ch)) + " on '") + bus.id) + "'") });
        }
        seenBusCh[bus.ch] = 1;
        for (var bp = 0; bp < bus.ports.length; bp++) {
          auditWiringCheckPortRef(eid, strictPorts, faults, bus.ports[bp], true, (((("Bus Ch " + String(bus.ch)) + " (") + bus.id) + ")"), ("bus:" + bus.id));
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
        if ((ch.stages.length === 0)) {
          faults.push({ "entityId": eid, "chainId": ch.id, "code": "EMPTY_SIGNAL_CHAIN", "detail": (("Chain '" + ch.id) + "' declares 0 stages") });
        }
        for (var s = 0; s < ch.stages.length; s++) {
          var st = ch.stages[s];
          totalStages = (totalStages + 1);
          auditWiringCheckPortRef(eid, strictPorts, faults, st.port, (st.optionalPort === 1), (("Stage '" + st.id) + "'"), ch.id);
          if (forbidSet[st.role]) {
            faults.push({ "entityId": eid, "chainId": ch.id, "code": "FORBIDDEN_STAGE_ROLE", "detail": (((((("Chain '" + ch.id) + "' forbids role '") + st.role) + "' at stage '") + st.id) + "' (CLASS-31)") });
          }
          if ((exclSeen[st.role] && (exclSeen[st.role] !== st.id))) {
            faults.push({ "entityId": eid, "chainId": ch.id, "code": "DUPLICATE_EXCLUSIVE_STAGE", "detail": (((((((("Exclusive/owned stage role '" + st.role) + "' duplicated in chain '") + ch.id) + "' ('") + exclSeen[st.role]) + "' vs '") + st.id) + "', CLASS-31)") });
          } else if ((st.exclusive === 1)) {
            if ((roleSeen[st.role] && (roleSeen[st.role] !== st.id))) {
              faults.push({ "entityId": eid, "chainId": ch.id, "code": "DUPLICATE_EXCLUSIVE_STAGE", "detail": (((((((("Exclusive stage role '" + st.role) + "' duplicated in chain '") + ch.id) + "' ('") + roleSeen[st.role]) + "' vs '") + st.id) + "', CLASS-31)") });
            }
            exclSeen[st.role] = st.id;
          }
          if (Array.isArray(st.ownsRoles)) {
            for (var owIdx = 0; owIdx < st.ownsRoles.length; owIdx++) {
              var ownedR = st.ownsRoles[owIdx];
              if (forbidSet[ownedR]) {
                faults.push({ "entityId": eid, "chainId": ch.id, "code": "FORBIDDEN_STAGE_ROLE", "detail": (((((("Chain '" + ch.id) + "' forbids owned role '") + ownedR) + "' inside composite stage '") + st.id) + "' (CLASS-31)") });
              }
              var priorOwner = (exclSeen[ownedR] || roleSeen[ownedR]);
              if ((priorOwner && (priorOwner !== st.id))) {
                faults.push({ "entityId": eid, "chainId": ch.id, "code": "DUPLICATE_EXCLUSIVE_STAGE", "detail": (((((((("Composite stage '" + st.id) + "' already owns role '") + ownedR) + "' internally; collides with '") + priorOwner) + "' in chain '") + ch.id) + "' (CLASS-31)") });
              } else {
                exclSeen[ownedR] = st.id;
              }
            }
          }
          if ((!roleSeen[st.role])) {
            roleSeen[st.role] = st.id;
          }
          if (((((s > 0) && ch.stages[(s - 1)].outPin) && st.inPin) && (ch.stages[(s - 1)].outPin !== st.inPin))) {
            faults.push({ "entityId": eid, "chainId": ch.id, "code": "STAGE_PIN_KEYWAY_MISMATCH", "detail": (((((((("Stage '" + ch.stages[(s - 1)].id) + "' emits [") + ch.stages[(s - 1)].outPin) + "] into '") + st.id) + "' expecting [") + st.inPin) + "] (CLASS-35)") });
          }
          if ((((st.role === "narrow_bp") && (st.attenuated === 0)) && (clipSeen === 0))) {
            preClipUnattenBp = (preClipUnattenBp + 1);
          }
          if ((st.role === "high_gain_clip")) {
            clipSeen = 1;
            if ((preClipUnattenBp >= 3)) {
              faults.push({ "entityId": eid, "chainId": ch.id, "code": "RESONATOR_STACK_OVERFLOW", "detail": (((((("Chain '" + ch.id) + "' stacks ") + String(preClipUnattenBp)) + " un-attenuated narrow_bp resonators before '") + st.id) + "' (max 2, CLASS-31)") });
            }
          }
        }
      }
      for (var o = 0; o < w.stateOwners.length; o++) {
        var ow = w.stateOwners[o];
        var validOwner = (((ow.owner === "worker") || (ow.owner === "main")) || (ow.owner === "host_edge"));
        if ((((!ow.key) || (!validOwner)) || (!ow.syncSeam))) {
          faults.push({ "entityId": eid, "chainId": ("state:" + ow.key), "code": "INVALID_STATE_OWNER", "detail": (("State owner '" + ow.key) + "' must specify owner in {worker,main,host_edge} and non-empty syncSeam") });
        }
        auditWiringCheckPortRef(eid, strictPorts, faults, ow.port, (ow.optionalPort === 1), (("StateOwner '" + ow.key) + "'"), ("state:" + ow.key));
      }
      var seenPatchPfx = Object.create(null);
      for (var p = 0; p < w.patchPorts.length; p++) {
        var pp = w.patchPorts[p];
        if (((!pp.prefix) || seenPatchPfx[pp.prefix])) {
          faults.push({ "entityId": eid, "chainId": ("patch:" + pp.prefix), "code": "DUPLICATE_OR_EMPTY_PATCH_PREFIX", "detail": (("Duplicate or empty patchPorts prefix '" + pp.prefix) + "'") });
        }
        seenPatchPfx[pp.prefix] = 1;
        auditWiringCheckPortRef(eid, strictPorts, faults, pp.port, (pp.optionalPort === 1), (("PatchPort '" + pp.prefix) + "'"), ("patch:" + pp.prefix));
      }
      return { "entityId": eid, "ok": (faults.length === 0), "busCount": w.buses.length, "chainCount": w.chains.length, "stageCount": totalStages, "stateOwnerCount": w.stateOwners.length, "patchPortCount": w.patchPorts.length, "faultCount": faults.length, "faults": faults };
    }

    function auditSignalWiring(optTargetId, optStrictPorts) {
      /* @dqf:L3290 [= MESH] */
      var strictPorts = (optStrictPorts !== false);
      var targets = [];
      if ((((typeof (optTargetId)) === "string") && optTargetId)) {
        var dSingle = describe(optTargetId);
        if (((dSingle && dSingle.doc) && dSingle.doc.wiring)) {
          targets.push({ "id": dSingle.id, "wiring": dSingle.doc.wiring });
        }
      } else {
        for (var i = 0; i < brickOrder.length; i++) {
          var bd = describe(brickOrder[i]);
          if (((bd && bd.doc) && bd.doc.wiring)) {
            targets.push({ "id": bd.id, "wiring": bd.doc.wiring });
          }
        }
        for (var j = 0; j < appOrder.length; j++) {
          var ad = describe(appOrder[j]);
          if (((ad && ad.doc) && ad.doc.wiring)) {
            targets.push({ "id": ad.id, "wiring": ad.doc.wiring });
          }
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
        chainSum = (chainSum + rep.chainCount);
        busSum = (busSum + rep.busCount);
        ownerSum = (ownerSum + rep.stateOwnerCount);
        patchSum = (patchSum + rep.patchPortCount);
        for (var f = 0; f < rep.faults.length; f++) {
          allFaults.push(rep.faults[f]);
        }
      }
      return { "ok": (allFaults.length === 0), "entityCount": reports.length, "busCount": busSum, "chainCount": chainSum, "stateOwnerCount": ownerSum, "patchPortCount": patchSum, "faultCount": allFaults.length, "faults": allFaults, "reports": reports };
    }

    function formatWiringMapAscii(targetId) {
      /* @dqf:L3338 [= MESH] */
      var descObj = describe(targetId);
      if ((((!descObj) || (!descObj.doc)) || (!descObj.doc.wiring))) {
        return "";
      }
      var w = descObj.doc.wiring;
      var aud = auditWiringSpec(descObj.id, w, true);
      var lines = [(("[DQF SIGNAL-CHAIN & STATE-OWNER WIRING MAP :: " + descObj.id) + "]"), ((((((((("Gate 3W Audit : " + (aud.ok ? "PASS" : (("FAIL (" + String(aud.faultCount)) + " fault(s))"))) + " | Buses=") + String(aud.busCount)) + " | Chains=") + String(aud.chainCount)) + " | StateOwners=") + String(aud.stateOwnerCount)) + " | PatchPorts=") + String(aud.patchPortCount))];
      if ((w.buses.length > 0)) {
        lines.push("Signal Buses  :");
        for (var b = 0; b < w.buses.length; b++) {
          var bus = w.buses[b];
          lines.push(((((((("  [Ch " + String(bus.ch)) + " | bit ") + String(bus.bit)) + "] ") + bus.label) + ((bus.ports.length > 0) ? (" <- " + bus.ports.join(" + ")) : "")) + (bus.role ? ((" (" + bus.role) + ")") : "")));
        }
      }
      if ((w.chains.length > 0)) {
        lines.push("Stage Chains  :");
        for (var c = 0; c < w.chains.length; c++) {
          var ch = w.chains[c];
          var arrows = [];
          for (var s = 0; s < ch.stages.length; s++) {
            var st = ch.stages[s];
            var flags = [];
            if (st.exclusive) {
              flags.push("1x");
            }
            if (st.attenuated) {
              flags.push("atten");
            }
            arrows.push(((((st.id + "[") + st.role) + ((flags.length > 0) ? (":" + flags.join(",")) : "")) + "]"));
          }
          lines.push((((((("  * " + ch.label) + " (") + ch.domain) + ")") + ((ch.forbidRoles.length > 0) ? ((" [forbid: " + ch.forbidRoles.join(",")) + "]") : "")) + ":"));
          lines.push(("      " + arrows.join(" -> ")));
        }
      }
      if ((w.stateOwners.length > 0)) {
        lines.push("State Owners  :");
        for (var o = 0; o < w.stateOwners.length; o++) {
          var ow = w.stateOwners[o];
          lines.push((((((("  * " + ow.key) + " [") + ow.owner.toUpperCase()) + (ow.port ? (" @ " + ow.port) : "")) + "] <-> ") + ow.syncSeam));
        }
      }
      if ((w.patchPorts.length > 0)) {
        var pTags = [];
        for (var p = 0; p < w.patchPorts.length; p++) {
          var pp = w.patchPorts[p];
          pTags.push(((pp.prefix + "->") + pp.port));
        }
        lines.push(("Patch Wires   : " + pTags.join(", ")));
      }
      if ((!aud.ok)) {
        for (var f = 0; f < aud.faults.length; f++) {
          var fl = aud.faults[f];
          lines.push(((((("  ! FAULT [" + fl.code) + "] ") + fl.chainId) + ": ") + fl.detail));
        }
      }
      return lines.join("\n");
    }

    function getCoreInstallers() {
      /* @dqf:L3406 [= MESH] */
      if ((installers.length > 0)) {
        var out = [];
        for (var i = 0; i < installers.length; i++) {
          var fn = installers[i];
          if (((fn && (fn.name !== "install_ui_studio")) && (fn._dqfInstallId !== "install_ui_studio"))) {
            out.push(fn);
          }
        }
        if ((out.length > 0)) {
          return out;
        }
      }
      return [install_siso_bus];
    }

    function buildCoreKernelSource(targetGlobalExpr) {
      /* @dqf:L3422 [= MESH] */
      var tgt = (targetGlobalExpr || "self");
      var list = getCoreInstallers();
      var lines = [(((("var __dqfObj = " + tgt) + ".DQF || {}; ") + tgt) + ".DQF = __dqfObj;")];
      for (var i = 0; i < list.length; i++) {
        lines.push((("(" + list[i].toString()) + ")(__dqfObj);"));
      }
      if ((Object.keys(aotSealManifest).length > 0)) {
        lines.push((("if (typeof __dqfObj.registerAotSealManifest === \"function\") __dqfObj.registerAotSealManifest(" + JSON.stringify(aotSealManifest)) + ");"));
      }
      return lines.join("\n");
    }

    function installCoreKernel(env) {
      /* @dqf:L3437 [= MESH] */
      var target = kernResolveEnvOrGlobal(env);
      var dObj = (target.DQF || Object.create(null));
      target.DQF = dObj;
      var list = getCoreInstallers();
      for (var i = 0; i < list.length; i++) {
        var fn = list[i];
        fn(dObj);
      }
      return dObj;
    }

    function fmtScaled2IntCore(num, den) {
      /* @dqf:L3451 [= MESH] */
      var d = Math.max(1, den);
      var scaled = truncDivV3(((num * 100) + cleanZero(Math.trunc((d) / 2))), d);
      return ((String(cleanZero(Math.trunc((scaled) / 100))) + ".") + String((scaled % 100)).padStart(2, "0"));
    }

    function fmtScaled1IntCore(num, den) {
      /* @dqf:L3459 [= MESH] */
      var d = Math.max(1, den);
      var scaled = truncDivV3(((num * 10) + cleanZero(Math.trunc((d) / 2))), d);
      return ((String(cleanZero(Math.trunc((scaled) / 10))) + ".") + String((scaled % 10)));
    }

    function buildCoreWorkerSource(expInstallerFn) {
      /* @dqf:L3467 [= MESH] */
      var expPart = (expInstallerFn ? (("(" + expInstallerFn.toString()) + ")(self.DQF);\n") : "");
      var body = ["\"use strict\";", buildCoreKernelSource("self"), (expPart + "(function(){"), "  var D = self.DQF;", "  self.onmessage = function(e){", "    var d = e.data || {}, taskId = d.taskId;", "    try {", "      if (d.cmd === \"ping\") { self.postMessage({ type: \"done\", taskId: taskId, result: { ok: true } }); return; }", "      if (d.cmd === \"build_sieve\") {", "        var t0 = Date.now(), pk = D.getCyc24RootPack(d.limit);", "        self.postMessage({ type: \"done\", taskId: taskId, result: { limit: pk.limit, count: pk.count, ms: Date.now() - t0, pack: pk.data.slice(0, pk.count * 5) } });", "        return;", "      }", "      if (d.cmd === \"inject_sieve\") { D.injectSharedCyc24Pack(d.limit, d.pack); self.postMessage({ type: \"done\", taskId: taskId, result: { ok: true } }); return; }", "      if (d.cmd === \"call\") {", "        var lastP = Date.now();", "        D.setWorkerHook(function(step, mrs, sec, ringMasks){", "          var now = Date.now();", "          if (now - lastP >= 38) { lastP = now; self.postMessage({ type: \"prog\", taskId: taskId, step: step, mrs: mrs, sec: sec, ringMasks: ringMasks || null }); }", "        });", "        var res = D[d.fn].apply(D, d.args || []);", "        D.setWorkerHook(null);", "        self.postMessage({ type: \"done\", taskId: taskId, result: res });", "        return;", "      }", "      if (d.cmd === \"upgrade_bpsw\") {", "        var tu = Date.now(), okU = D.certifyPrime(D.zFromDec(d.primeStr), false);", "        self.postMessage({ type: \"done\", taskId: taskId, result: { ok: okU, ms: Date.now() - tu } });", "        return;", "      }", "      if (d.cmd === \"decode_wire\") {", "        var rawW = D.hexToBytes(d.hex);", "        if (rawW[0] === 0x03 && rawW[rawW.length - 1] === 0x9E) {", "          var m3 = D.decodeMersenneMode3(rawW);", "          var ratio10 = Math.trunc((m3.exponent * 10) / Math.max(1, m3.payloadBits));", "          self.postMessage({ type: \"done\", taskId: taskId, result: { text: \"[MODE-3 MERSENNE VERIFIED \u2713]\\nExponent P : \" + m3.exponent.toLocaleString() + \" (~\" + m3.approxDigits.toLocaleString() + \" digits)\\nPayload    : \" + m3.payloadBits + \" bits (\" + Math.trunc(ratio10 / 10) + \".\" + (ratio10 % 10) + \":1)\" } });", "          return;", "        }", "        var dec = null, lErr = null;", "        for (var s = 0; s < 16; s++) { try { dec = D.decodeDescriptor(rawW, s); break; } catch (ex) { if (s === 0) lErr = ex; } }", "        if (!dec) throw (lErr || new Error(\"Chiral16 Mismatch\"));", "        var cOk = D.certifyPrime(dec.prime, dec.targetBits >= 4096);", "        self.postMessage({ type: \"done\", taskId: taskId, result: { text: \"[STATELESS WIRE & CHIRAL16 VERIFIED \u2713]\\nFrame   : \" + dec.frameType + \"\\nSize    : \" + dec.targetBits + \" bits | Step t = \" + dec.tStep + \"\\nTag16   : 0x\" + dec.tag16.toString(16).padStart(4, \"0\").toUpperCase() + \" | Certified Prime: \" + cOk + \"\\nPrime p : \" + dec.prime.toString(10) } });", "        return;", "      }", "      if (d.cmd === \"heal_wire\") {", "        var h = D.healSisoWireBlob(new Uint8Array(d.bytes));", "        self.postMessage({ type: \"done\", taskId: taskId, result: { healedHex: D.bytesToHex(h.healedBytes), flippedByte: h.flippedByte, flippedBit: h.flippedBit } });", "        return;", "      }", "      throw new Error(\"Unknown cmd: \" + d.cmd);", "    } catch (err) {", "      D.setWorkerHook(null);", "      self.postMessage({ type: \"err\", taskId: taskId, error: err && err.message ? err.message : String(err) });", "    }", "  };", "})();", ""];
      return body.join("\n");
    }

    function vaultSyncCtx(c) {
      /* @dqf:L3535 [= MESH] */
      if ((c.storePort && c.storePort.ops)) {
        var savedList = c.storePort.ops.get("dqf_prime_vault_v72", null);
        if (Array.isArray(savedList)) {
          c.vault = savedList;
          if ((c.vault.length > c.seq)) {
            c.seq = c.vault.length;
          }
        }
        var sm = c.storePort.ops.get("dqf_vault_log_mode_v72", "");
        if ((((sm === "all_runs") || (sm === "best_bump")) || (sm === "strict"))) {
          c.logMode = sm;
        }
      }
      return c.vault;
    }

    function vaultSaveCtx(c) {
      /* @dqf:L3549 [= MESH] */
      if ((c.storePort && c.storePort.ops)) {
        c.storePort.ops.set("dqf_prime_vault_v72", c.vault);
      }
    }

    function vaultFormatMs(ms) {
      /* @dqf:L3556 [= MESH] */
      if (((((typeof (ms)) !== "number") || (!(typeof (ms) === "number" && Number.isFinite(ms)))) || (ms < 0))) {
        return "\u2014";
      }
      var msInt = kernRoundNum(ms);
      if ((msInt === 0)) {
        return "0 ms";
      }
      return ((msInt >= 1000) ? (fmtScaled2IntCore(msInt, 1000) + " s") : (String(msInt) + " ms"));
    }

    function vaultFormatKbps(bps) {
      /* @dqf:L3564 [= MESH] */
      if (((((typeof (bps)) !== "number") || (!(typeof (bps) === "number" && Number.isFinite(bps)))) || (bps <= 0))) {
        return "\u2014";
      }
      var bInt = kernRoundNum(bps);
      return ((bInt >= 1000) ? (fmtScaled1IntCore(bInt, 1000) + " kb/s") : (String(bInt) + " b/s"));
    }

    function vaultTelemetry(res) {
      /* @dqf:L3571 [= MESH] */
      var zFromDecFn = kernGetDqfProp("zFromDec");
      var bits = (Number(res.bits) || (((res.primeStr && isDigitsOnlyStr(res.primeStr)) && ((typeof (zFromDecFn)) === "function")) ? zFromDecFn(res.primeStr).bitLength() : 0));
      var digits = (Number(res.digits) || (res.primeStr ? String(res.primeStr).length : 0));
      var wBits = ((Number(res.wireBits) || (res.wireHex ? ((((strip0xPrefix(res.wireHex).length) >>> 0) >>> (1)) * 8) : 48)) || 48);
      var hasT = ((((typeof (res.wallMs)) === "number") && (typeof (res.wallMs) === "number" && Number.isFinite(res.wallMs))) && (res.wallMs >= 0));
      var wallMs = (hasT ? Math.max(1, kernRoundNum(res.wallMs)) : null);
      var mrCalls = ((((typeof (res.mrCalls)) === "number") && (res.mrCalls > 0)) ? kernRoundNum(res.mrCalls) : null);
      var msPerMr = (((wallMs !== null) && (mrCalls !== null)) ? Math.max(1, truncDivV3(((wallMs * 2) + mrCalls), (mrCalls * 2))) : null);
      var bitsPerSec = (((wallMs !== null) && (bits > 0)) ? truncDivV3((bits * 1000), wallMs) : null);
      var digitsPerSec = (((wallMs !== null) && (digits > 0)) ? truncDivV3((digits * 1000), wallMs) : null);
      var wireRatio = (((bits > 0) && (wBits > 0)) ? truncDivV3(bits, wBits) : null);
      return { "bits": bits, "digits": digits, "wireBits": wBits, "wallMs": wallMs, "mrCalls": mrCalls, "msPerMr": msPerMr, "bitsPerSec": bitsPerSec, "digitsPerSec": digitsPerSec, "wireRatio": wireRatio };
    }

    function vaultLogRunCtx(c, res, opts) {
      /* @dqf:L3597 [= MESH] */
      if (((!res) || (!res.primeStr))) {
        return;
      }
      var o = (opts || {});
      if (o.skipVault) {
        return;
      }
      if ((!o._batchSyncDone)) {
        vaultSyncCtx(c);
      }
      var cleanHex = strip0xPrefix((res.wireHex || ""));
      var tm = vaultTelemetry(res);
      var mode = (o.forceMode || c.logMode);
      var nowStr = ((res.time && o.keepTime) ? res.time : kernNowTimeStr());
      var exIdx = (-1);
      for (var i = 0; i < c.vault.length; i++) {
        if ((c.vault[i].primeStr === res.primeStr)) {
          exIdx = i;
          break;
        }
      }
      if (((mode === "all_runs") && (!o.isImportDedup))) {
        var ph = 0;
        for (var j = 0; j < c.vault.length; j++) {
          if ((c.vault[j].primeStr === res.primeStr)) {
            ph = (ph + 1);
          }
        }
        c.seq = (c.seq + 1);
        c.vault.unshift({ "runId": c.seq, "hits": (ph + 1), "time": nowStr, "bits": tm.bits, "digits": tm.digits, "wallMs": tm.wallMs, "mrCalls": tm.mrCalls, "msPerMr": tm.msPerMr, "bitsPerSec": tm.bitsPerSec, "digitsPerSec": tm.digitsPerSec, "wireRatio": tm.wireRatio, "sector": res.sector, "phase": res.phase, "wireHex": cleanHex, "wireBits": tm.wireBits, "tag16": (res.tag16 || 0), "tStep": (res.tStep || 0), "is2D": Boolean(res.is2D), "isProven": Boolean(res.isProven), "fastCert": Boolean(res.fastCert), "coordsStr": (res.coordsStr || []), "freeSqrt2Str": (res.freeSqrt2Str || null), "ringMasks": (res.ringMasks || null), "gateEdgeStr": (res.gateEdgeStr || null), "primeStr": res.primeStr, "primePreview": res.primeStr.slice(0, 26) });
        if ((c.vault.length > 500)) {
          c.vault.pop();
        }
        vaultSaveCtx(c);
        return;
      }
      if ((exIdx < 0)) {
        c.seq = (c.seq + 1);
        c.vault.unshift({ "runId": c.seq, "hits": (res.hits || 1), "time": nowStr, "bits": tm.bits, "digits": tm.digits, "wallMs": tm.wallMs, "mrCalls": tm.mrCalls, "msPerMr": tm.msPerMr, "bitsPerSec": tm.bitsPerSec, "digitsPerSec": tm.digitsPerSec, "wireRatio": tm.wireRatio, "sector": res.sector, "phase": res.phase, "wireHex": cleanHex, "wireBits": tm.wireBits, "tag16": (res.tag16 || 0), "tStep": (res.tStep || 0), "is2D": Boolean(res.is2D), "isProven": Boolean(res.isProven), "fastCert": Boolean(res.fastCert), "coordsStr": (res.coordsStr || []), "freeSqrt2Str": (res.freeSqrt2Str || null), "ringMasks": (res.ringMasks || null), "gateEdgeStr": (res.gateEdgeStr || null), "primeStr": res.primeStr, "primePreview": res.primeStr.slice(0, 26) });
        if ((c.vault.length > 500)) {
          c.vault.pop();
        }
      } else {
        var ex = c.vault[exIdx];
        ex.hits = ((ex.hits || 1) + 1);
        if (((tm.wallMs !== null) && (((!ex.wallMs) || ((mode === "best_bump") && (tm.wallMs < ex.wallMs))) || o.isCertUpgrade))) {
          ex.wallMs = tm.wallMs;
          ex.mrCalls = tm.mrCalls;
          ex.msPerMr = tm.msPerMr;
          ex.bitsPerSec = tm.bitsPerSec;
        }
        if ((ex.fastCert && (res.fastCert === false))) {
          ex.fastCert = false;
        }
        if (((!ex.isProven) && res.isProven)) {
          ex.isProven = true;
        }
        if (((mode === "best_bump") && (exIdx > 0))) {
          ex.time = nowStr;
          c.vault.splice(exIdx, 1);
          c.vault.unshift(ex);
        }
      }
      vaultSaveCtx(c);
    }

    function vaultMethodGetList() {
      /* @dqf:L3661 [= MESH] */
      return (this).vault;
    }

    function vaultMethodGetMode() {
      /* @dqf:L3662 [= MESH] */
      return (this).logMode;
    }

    function vaultMethodSetMode(m) {
      /* @dqf:L3664 [= MESH] */
      var c = (this);
      c.logMode = m;
      if ((c.storePort && c.storePort.ops)) {
        c.storePort.ops.set("dqf_vault_log_mode_v72", m);
      }
    }

    function vaultMethodClear() {
      /* @dqf:L3671 [= MESH] */
      var c = (this);
      c.vault = [];
      vaultSaveCtx(c);
    }

    function vaultMethodSync() {
      /* @dqf:L3677 [= MESH] */
      return vaultSyncCtx((this));
    }

    function vaultMethodLogRun(res, opts) {
      /* @dqf:L3678 [= MESH] */
      vaultLogRunCtx((this), res, opts);
    }

    function vaultMethodDeduplicate() {
      /* @dqf:L3680 [= MESH] */
      var c = (this);
      vaultSyncCtx(c);
      var before = c.vault.length;
      var uniq = [];
      var seen = Object.create(null);
      for (var i = 0; i < c.vault.length; i++) {
        var v = c.vault[i];
        if (((!v) || (!v.primeStr))) {
          continue;
        }
        if ((seen[v.primeStr] === undefined)) {
          v.hits = (v.hits || 1);
          seen[v.primeStr] = uniq.length;
          uniq.push(v);
        } else {
          var ex = uniq[seen[v.primeStr]];
          ex.hits = ((ex.hits || 1) + (v.hits || 1));
          if ((v.wallMs && ((!ex.wallMs) || (v.wallMs < ex.wallMs)))) {
            ex.wallMs = v.wallMs;
            ex.mrCalls = v.mrCalls;
            ex.msPerMr = v.msPerMr;
            ex.bitsPerSec = v.bitsPerSec;
          }
          if (((!ex.isProven) && v.isProven)) {
            ex.isProven = true;
          }
        }
      }
      c.vault = uniq;
      vaultSaveCtx(c);
      return (before - uniq.length);
    }

    function vaultMethodExportTxt() {
      /* @dqf:L3711 [= MESH] */
      var c = (this);
      var hdr = (((("=========================================================================\nDQF-V12_48 ZERO-BIGINT MODULAR SISO PRIME VAULT & SIEVE-GATE LEDGER\nExported : " + kernNowDateTimeStr()) + "\nCaptured : ") + String(c.vault.length)) + " Primes\n=========================================================================\n\n");
      var rows = [];
      for (var idx = 0; idx < c.vault.length; idx++) {
        var v = c.vault[idx];
        var tm = vaultTelemetry(v);
        var cert = (v.isProven ? "100% PROVEN" : (v.fastCert ? "SPP-2" : "SL2(Z) BPSW"));
        var stL = ((tm.wallMs !== null) ? (((((("Harvest: " + vaultFormatMs(tm.wallMs)) + " (") + String(kernRoundNum(tm.wallMs))) + " ms) | Speed: ") + vaultFormatKbps(tm.bitsPerSec)) + (tm.mrCalls ? ((((" | Tests: " + String(tm.mrCalls)) + " MR (") + String(tm.msPerMr)) + " ms/MR)") : "")) : "Harvest: untimed");
        rows.push(((((((((((((((((((((((((("#" + String((idx + 1))) + " [") + String(tm.bits)) + "b (") + String(tm.digits)) + "d) | Sector ") + String(v.sector)) + " mod 8 | ") + cert) + " | Logged ") + String((v.time || ""))) + "]\n") + "Phase : ") + String((v.phase || ""))) + " | Wire: 0x") + String((v.wireHex || ""))) + " (") + String(tm.wireBits)) + "b, ") + String((tm.wireRatio || "\u2014"))) + ":1)\n") + stL) + "\n") + String(v.primeStr)) + "\n"));
      }
      return (hdr + rows.join("\n"));
    }

    function vaultMethodExportCsv() {
      /* @dqf:L3732 [= MESH] */
      var c = (this);
      var hdr = "time,bits,digits,harvest_ms,mr_calls,ms_per_mr,bits_per_sec,wire_bits,wire_ratio,sector,cert,phase,t_step,gate_edge,wireHex,prime\n";
      var rows = [];
      for (var i = 0; i < c.vault.length; i++) {
        var v = c.vault[i];
        var tm = vaultTelemetry(v);
        var cert = (v.isProven ? "100%_PROVEN" : (v.fastCert ? "SPP-2" : "SL2(Z)_BPSW"));
        rows.push([(("\"" + String((v.time || ""))) + "\""), tm.bits, tm.digits, (tm.wallMs || ""), (tm.mrCalls || ""), (tm.msPerMr || ""), (tm.bitsPerSec || ""), tm.wireBits, (tm.wireRatio || ""), v.sector, cert, (("\"" + String((v.phase || ""))) + "\""), (v.tStep || 0), (("\"" + String((v.gateEdgeStr || ""))) + "\""), ("0x" + String((v.wireHex || ""))), v.primeStr].join(","));
      }
      return (hdr + rows.join("\n"));
    }

    function vaultMethodImportRaw(rawText) {
      /* @dqf:L3752 [= MESH] */
      var c = (this);
      var tr = String((rawText || "")).trim();
      var arr = [];
      if ((tr.charAt(0) === "[")) {
        arr = JSON.parse(tr);
      } else {
        var lines = tr.split("\n");
        var i = 0;
        var _wbCap_3 = (lines.length + 1), _wbCnt_3 = 0;
        while ((i < lines.length)) {
          if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("siso_bus: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
          var ln = lines[i].trim();
          if (((ln.charAt(0) === "#") && (ln.indexOf(" | Sector ") > 0))) {
            var lb = ln.indexOf("[");
            var rb = ln.lastIndexOf("]");
            var pLn = String((lines[(i + 1)] || "")).trim();
            var dLn = String((lines[(i + 3)] || "")).trim();
            if (((((lb > 0) && (rb > lb)) && (pLn.indexOf("Phase") === 0)) && (dLn.length > 5))) {
              var rawPts = ln.slice((lb + 1), rb).split("|");
              var pts = [];
              for (var pi = 0; pi < rawPts.length; pi++) {
                pts.push(rawPts[pi].trim());
              }
              var pPts = pLn.split("|");
              var wRaw = String((pPts[1] || "")).trim();
              var ox = wRaw.indexOf("0x");
              var sp = wRaw.indexOf(" ", (ox + 2));
              var wh = ((ox >= 0) ? wRaw.slice((ox + 2), ((sp > 0) ? sp : wRaw.length)).trim().toLowerCase() : "");
              var secParsed = parseInt(String((pts[1] || "")).replace("Sector", "").trim(), 10);
              var bitsParsed = parseInt((pts[0] || ""), 10);
              arr.push({ "bits": (Number.isNaN(bitsParsed) ? 0 : bitsParsed), "digits": dLn.length, "sector": (Number.isNaN(secParsed) ? 1 : secParsed), "isProven": (String((pts[2] || "")).indexOf("PROVEN") >= 0), "fastCert": (String((pts[2] || "")).indexOf("SPP-2") >= 0), "time": String((pts[3] || "")).replace("Logged", "").trim(), "phase": String((pPts[0] || "")).replace("Phase", "").replace(":", "").trim(), "wireHex": wh, "primeStr": dLn });
              i = (i + 4);
              continue;
            }
          }
          i = (i + 1);
        }
      }
      if ((arr.length === 0)) {
        throw new Error("No valid prime entries found");
      }
      vaultSyncCtx(c);
      var added = 0;
      var ded = (c.logMode !== "all_runs");
      for (var k = (arr.length - 1); k >= 0; k--) {
        var b = c.vault.length;
        vaultLogRunCtx(c, arr[k], { "keepTime": true, "isImportDedup": ded, "_batchSyncDone": true });
        if ((c.vault.length > b)) {
          added = (added + 1);
        }
      }
      return added;
    }

    function createCoreVaultManager() {
      /* @dqf:L3811 [= MESH] */
      var storePort = bindPort("dqf.prime_vault", "host.storage", true);
      var vCtx = { "storePort": storePort, "vault": [], "logMode": "all_runs", "seq": 0 };
      vaultSyncCtx(vCtx);
      return { "getList": vaultMethodGetList.bind(vCtx), "getMode": vaultMethodGetMode.bind(vCtx), "setMode": vaultMethodSetMode.bind(vCtx), "clear": vaultMethodClear.bind(vCtx), "syncFromStorage": vaultMethodSync.bind(vCtx), "formatMs": vaultFormatMs, "formatKbps": vaultFormatKbps, "telemetry": vaultTelemetry, "logRun": vaultMethodLogRun.bind(vCtx), "deduplicate": vaultMethodDeduplicate.bind(vCtx), "exportTxt": vaultMethodExportTxt.bind(vCtx), "exportCsv": vaultMethodExportCsv.bind(vCtx), "importRaw": vaultMethodImportRaw.bind(vCtx) };
    }

    verifyInstallerAotSeal("dqf.siso_bus", install_siso_bus);
    kernSealBricksOnDqf(bricks, getBricksReadOnlyView, throwSealedBrickSet, throwSealedBrickDelete, throwSealedBrickDefine, throwSealedBrickOverwrite);
    kernMountInitialTables(brickOrder, dataPacks, dataOrder, nativePacks, packOrder, apps, appOrder, installers);

    DQF.cleanZero = cleanZero;
    DQF.verifyInstallerAotSeal = verifyInstallerAotSeal;
    DQF.registerAotSealManifest = registerAotSealManifest;
    DQF.assertKeyedSeam = assertKeyedSeam;
    DQF.assertFrameContract = assertFrameContract;
    DQF.assertOrbitalPort = assertOrbitalPort;
    DQF.assertValidCallerId = assertValidCallerId;
    DQF.deepEq = deepEq;
    DQF.assertSisoBrick = assertSisoBrick;
    DQF.registerBrick = registerBrick;
    DQF.resetSeamTrace = resetSeamTrace;
    DQF.enableSeamTrace = enableSeamTrace;
    DQF.getSeamTraceReport = getSeamTraceReport;
    DQF.bindPort = bindPort;
    DQF.port = portDirect;
    DQF.defineBrick = defineBrick;
    DQF.setLegacyAlias = setLegacyAlias;
    DQF.use = useInstaller;
    DQF.pipe = pipe;
    DQF.chainPorts = chainPorts;
    DQF.duplexLoop = duplexLoop;
    DQF.duplexOrbit = duplexOrbit;
    DQF.createXx1Codec = createXx1Codec;
    DQF.hasBrick = hasBrick;
    DQF.isVerifyPass = isVerifyPass;
    DQF.verifyBrick = verifyBrick;
    DQF.verifyAll = verifyAll;
    DQF.buildWorkerSource = buildWorkerSource;
    DQF.buildMinimalWorkerSource = buildMinimalWorkerSource;
    DQF.wiringGraph = wiringGraph;
    DQF.registerData = registerData;
    DQF.getData = getData;
    DQF.computePackTag16 = computePackTag16;
    DQF.registerPack = registerPack;
    DQF.verifyPacks = verifyPacks;
    DQF.registerApp = registerApp;
    DQF.mountApp = mountApp;
    DQF.describe = describe;
    DQF.getBrickDoc = getBrickDoc;
    DQF.catalog = catalog;
    DQF.exportAgentBrief = exportAgentBrief;
    DQF.auditWiringSpec = auditWiringSpec;
    DQF.auditSignalWiring = auditSignalWiring;
    DQF.formatWiringMapAscii = formatWiringMapAscii;
    var _v3Table = {
      cleanZero: cleanZero,
      floorShr1: floorShr1,
      floorDivPow2V3: floorDivPow2V3,
      floorDivPosV3: floorDivPosV3,
      truncDivV3: truncDivV3,
      euclidModV3: euclidModV3,
      clampIntV3: clampIntV3,
      isSafeIntV3: isSafeIntV3,
      assertSafeNonNegZeroInt: assertSafeNonNegZeroInt,
      copyIntArray: copyIntArray,
      utf8EncodeV3: utf8EncodeV3,
      utf8DecodeV3: utf8DecodeV3
    };
    DQF._v3 = Object.freeze ? Object.freeze(_v3Table) : _v3Table;
    DQF._dqfCoreApi = {
      version: "12.48.0",
      buildKernelSource: buildCoreKernelSource,
      installKernel: installCoreKernel,
      buildWorkerSource: buildCoreWorkerSource,
      createVaultManager: createCoreVaultManager
    };
    function _verifyCompiledKernel() {
      if (((cleanZero((-1 * 0)) !== 0) || Object.is(cleanZero((-1 * 0)), -0))) {
        return false;
      }
      var caughtPortRange = false;
      try {
        assertOrbitalPort("dqf.kernel_probe", { "k": 99 }, "K_FRAME", { "k": { "kind": "int", "min": 0, "max": 7, "required": true } });
      } catch (e1) {
        caughtPortRange = (e1 instanceof RangeError);
      }
      if ((!caughtPortRange)) {
        return false;
      }
      var caughtUnity = false;
      try {
        assertOrbitalPort("dqf.kernel_probe", { "u": [5858, 2426, 1005, 710] }, "U_FRAME", { "u": { "kind": "unity4", "required": true } });
      } catch (e2) {
        caughtUnity = (e2 instanceof RangeError);
      }
      if ((!caughtUnity)) {
        return false;
      }
      var xx1Probe = createXx1Codec({ "prefix": "KP1", "base": 4096, "span": 64, "xorMask16": 27961, "fields": [["a", 3], ["b", 3]], "defaults": { "a": 3, "b": 5 }, "presets": [{ "id": "def", "spec": { "a": 3, "b": 5 } }] });
      if ((!xx1Probe.verifyKeyspace())) {
        return false;
      }
      if ((computePackTag16("@dqf/probe-pack", [], ["dqf.probe"]) <= 0)) {
        return false;
      }
      if ((!verifyInstallerAotSeal("dqf.siso_bus", install_siso_bus))) {
        return false;
      }
      var wasActive = seamTraceBox.active;
      if ((!wasActive)) {
        enableSeamTrace(true, true);
        if ((!getSeamTraceReport("").active)) {
          enableSeamTrace(false, true);
          return false;
        }
        enableSeamTrace(false, true);
        if (getSeamTraceReport("").active) {
          return false;
        }
      }
      return true;
      return true;
    }
    DQF._verifyKernel = _verifyCompiledKernel;
    return DQF;
  }

  install_siso_bus._dqfInstallId = "install_siso_bus";

  function createDQF(optInstallers) {
    var DQF = {};
    install_siso_bus(DQF);
    if (Array.isArray(optInstallers)) {
      for (var i = 0; i < optInstallers.length; i++) DQF.use(optInstallers[i]);
    }
    return DQF;
  }

  if (root) {
    root.DQF = root.DQF || {};
    install_siso_bus(root.DQF);
    root.DQF.install_siso_bus = install_siso_bus;
    root.DQF.createDQF = createDQF;
    if (root.DQF._dqfCoreApi) {
      root.DQFCore = root.DQF._dqfCoreApi;
    }
    if (typeof root.DQF._bindRootBridge === "function") {
      root.DQF._bindRootBridge(root);
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_siso_bus: install_siso_bus, createDQF: createDQF };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
