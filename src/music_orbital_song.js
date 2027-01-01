/* @dqf-generated-from src/dqf/music_orbital_song.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_orbital_song.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_orbital_song.cart.dqf
 * Bricks (2): dqf.orbital_song, dqf.midi_ji
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_orbital_song(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0598376:E6D1:020:17898";
    var _v3 = DQF._v3;
    var cleanZero = _v3.cleanZero;
    var floorShr1 = _v3.floorShr1;
    var floorDivPow2V3 = _v3.floorDivPow2V3;
    var truncDivV3 = _v3.truncDivV3;
    var clampIntV3 = _v3.clampIntV3;
    var assertSafeNonNegZeroInt = _v3.assertSafeNonNegZeroInt;

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.orbital_song",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper", "dqf.qsp_filter", "dqf.distortion_cartridge", "dqf.fx_rack", "dqf.cymbal_cartridge", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.ref_amp", "dqf.guitar_arranger", "dqf.gravity_baseline", "dqf.part_generators", "dqf.channel_interest", "dqf.interest_scanner", "dqf.orbital_band_field", "dqf.macro_song_form", "dqf.music_lattice", "dqf.gravity_cartridge", "dqf.chord_progression", "dqf.genre_cartridge", "dqf.song_producer"],
        optional: ["dqf.writers_room", "dqf.full_band_kit", "dqf.vocal_harmonics", "dqf.acoustic_unplugged", "dqf.chamber_rock_palette", "dqf.harmony_solo", "dqf.lead_vocal", "dqf.guitar_tab", "dqf.tone_forge"],
        legacyAlias: "orbitalSong",
        pins: { in: "song_plan_spec", out: "song_plan_v3" },
        doc: {
          summary: "Macro-Orbit whole-bar-quantized 14-archetype song form & 8-bus orbital JI song compiler.",
          in: "{ songIds, songForm, progSeed, genreCode29, gravityCode16, producerCode12, arrangerCode12, baselineCode12, riffSeed, pocketMask8, durationSec, bridgeMode, useLrad }",
          out: "whole-bar-quantized 14-form motif/riff plan with let-ring verse arps, 8-bar chug risers, double-kick triplets, chorus B20 shimmer, interest scanner, zero-letter ZLQ-12 score & 8-bus 48 kHz stereo int24 mix",
          rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S20"],
          specRef: "PROC-AUDIO-STUDIO",
          wiring: {"buses": [{"ch": 1, "bit": 1, "id": "lead", "label": "Lead Gtr 1", "ports": ["dqf.writers_room", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.rosetta_synth", "dqf.synchro_transmission", "dqf.distortion_cartridge", "dqf.fx_rack"], "role": "Pitch-locked GW1/FS1/RS1+TX1 guitar source socket top-line riff & hook"}, {"ch": 2, "bit": 2, "id": "chords", "label": "Rhythm Gtr L", "ports": ["dqf.guitar_arranger", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.rosetta_synth", "dqf.synchro_transmission", "dqf.acoustic_unplugged", "dqf.distortion_cartridge"], "role": "Clean Alnico 128-tap FIR let-ring arps, Sitka strums & Left power wall"}, {"ch": 3, "bit": 4, "id": "bass", "label": "SVT Bass", "ports": ["dqf.chamber_rock_palette", "dqf.music_lattice"], "role": "Sub-bass foundation (50..250 Hz) + picked midrange clank"}, {"ch": 4, "bit": 8, "id": "drum", "label": "Drums & B20", "ports": ["dqf.cymbal_cartridge", "dqf.gravity_baseline", "dqf.full_band_kit"], "role": "9-piece kit, twin-pedal triplets & Chladni B20 bronze crashes"}, {"ch": 5, "bit": 16, "id": "gtr2", "label": "Gtr 2 R & Keys", "ports": ["dqf.full_band_kit", "dqf.chamber_rock_palette", "dqf.rosetta_synth", "dqf.synchro_transmission"], "role": "Galois conjugate (a,-b) Right wall, Hammond B3 & Chamber Cello"}, {"ch": 6, "bit": 32, "id": "harm", "label": "Harmony & Solo", "ports": ["dqf.harmony_solo", "dqf.rosetta_synth", "dqf.synchro_transmission", "dqf.distortion_cartridge"], "role": "Diatonic 5:4/6:5/4:3 twin-lead harmony & L02 Bridge solo"}, {"ch": 7, "bit": 64, "id": "leadvox", "label": "Lead Vocal", "ports": ["dqf.lead_vocal"], "role": "Rosetta 15-op prosody formant lead vocal (F1..F3 + 2950 Hz cut)"}, {"ch": 8, "bit": 128, "id": "backupvox", "label": "Backup Choir", "ports": ["dqf.vocal_harmonics"], "role": "3-part JI vowel pads, phrase-end answers & stadium gang shouts"}], "chains": [{"id": "driven_guitar_lead", "label": "Driven Electric Guitar Lead Chain", "domain": "pcm_int24_48khz", "forbidRoles": ["lfo_chorus"], "stages": [{"id": "karplus_wg256", "role": "waveguide_exciter", "port": "dqf.guitar_waveguide", "notes": "3-tap symmetric linear-phase wooden bridge + Thiran pitch-locked steel string (CLASS-33 <=2.5c)"}, {"id": "wood_thunk_258", "role": "narrow_bp", "port": "dqf.qsp_filter", "attenuated": 1, "notes": "258 Hz body resonance attenuated pre-clipper"}, {"id": "pickup_lc_peak", "role": "narrow_bp", "port": "dqf.qsp_filter", "attenuated": 1, "notes": "Alnico LC coil peak (<= 11/100) attenuated before high-gain clip"}, {"id": "preamp_mid_svf", "role": "narrow_bp", "port": "dqf.distortion_cartridge", "attenuated": 1, "notes": "Mid-focus QSP split damped before triode clipper (CLASS-31)"}, {"id": "cold_clipper_39k", "role": "high_gain_clip", "port": "dqf.distortion_cartridge", "exclusive": 1, "notes": "C1-matched 8:5 triode clipper + EL34 B+ rail sag"}, {"id": "cab_fir128", "role": "cabinet_ir", "port": "dqf.distortion_cartridge", "exclusive": 1, "notes": "Single-owner 128-tap Q14 Celestion V30/Greenback FIR (ribbonLp bypassed when cabBody>=1)"}, {"id": "tf1_tone_match128", "role": "tone_match_eq", "port": "dqf.tone_forge", "optionalPort": 1, "notes": "Optional 128-tap Q14 zero-echo Tone-Match EQ tilt (bypassed when matchBlend===0)"}, {"id": "stereo_delay_z2", "role": "echo_delay", "port": "dqf.fx_rack", "notes": "Consonance-gated Z[sqrt(2)] stereo delay (LFO chorus forbidden on tube leads)"}]}, {"id": "clean_verse_bed", "label": "Touch-Sensitive Clean / Sitka Verse Bed", "domain": "pcm_int24_48khz", "forbidRoles": [], "stages": [{"id": "arp_strum_rake", "role": "waveguide_exciter", "port": "dqf.guitar_arranger", "notes": "Let-ring octave-lifted arpeggio or 6-string strum rake"}, {"id": "sitka_fir128", "role": "cabinet_ir", "port": "dqf.acoustic_unplugged", "optionalPort": 1, "exclusive": 1, "notes": "128-tap Sitka dreadnought body FIR or Class-A edge-of-breakup amp"}, {"id": "clean_lfo_chorus", "role": "lfo_chorus", "port": "dqf.fx_rack", "notes": "Q64 helix chorus active strictly on clean/unplugged voices"}]}, {"id": "overdub_vocal_tract", "label": "Prosody Glottal & Choir Formant Tract", "domain": "pcm_int24_48khz", "forbidRoles": ["high_gain_clip"], "stages": [{"id": "rosenberg_glottal", "role": "glottal_source", "port": "dqf.lead_vocal", "optionalPort": 1, "notes": "Weyl consonant burst + Rosenberg glottal pulse + 2-bar breath intake"}, {"id": "svf_formants_f1_f3", "role": "formant_bank", "port": "dqf.qsp_filter", "notes": "3-pole Symplectic [S78]+[S20] QSP vowel tract + 2950 Hz singer presence"}, {"id": "choir_haas_spread", "role": "stereo_spread", "port": "dqf.vocal_harmonics", "optionalPort": 1, "notes": "4:5:6 / 10:12:15 JI choir cushion gated by S20 BarOccupancyGrid"}]}, {"id": "master_8bus_console", "label": "8-Bus Console EQ, Bus Glue & Lookahead Mastering Chain", "domain": "pcm_int24_48khz", "forbidRoles": [], "stages": [{"id": "stem_sum_8bus", "role": "bus_summing", "port": "dqf.orbital_song", "notes": "4 continuous core stems + 4 sparse overdub slabs + LV1 midrange pocket carve"}, {"id": "room_er_network", "role": "early_reflections", "port": "dqf.fx_rack", "exclusive": 1, "notes": "Early-reflection studio room air"}, {"id": "rock_console_eq5", "role": "console_eq", "port": "dqf.qsp_filter", "exclusive": 1, "notes": "5-zone rock console EQ + 2-inch tape head-gap Nyquist null"}, {"id": "ssl_bus_comp", "role": "bus_comp", "port": "dqf.fx_rack", "exclusive": 1, "notes": "Kick-ducked stereo bus glue compressor"}, {"id": "dc_block_out", "role": "dc_output_block", "port": "dqf.qsp_filter", "exclusive": 1, "notes": "Zero-DC integer highpass output guard"}, {"id": "lookahead_lim_256", "role": "master_limiter", "port": "dqf.fx_rack", "exclusive": 1, "notes": "256-sample lookahead + 32x16 block-slope + 680-sample sub-bass hold (CLASS-04)"}]}], "stateOwners": [{"key": "dry8StemPreBusBuffers", "owner": "worker", "port": "dqf.orbital_song", "syncSeam": "renderSongPlanInt24 -> workerStemCache (CLASS-21 dry pre-bus stem diffing)"}, {"key": "barOccupancyGridS20", "owner": "worker", "port": "dqf.s20_damper", "syncSeam": "Pass-1 Ch 1..5 -> read-only Pass-2 HX1/LV1/LX1 4142 bps arbiter"}], "patchPorts": []},
          guards: ["Conserve exact L01 section pulse budget: sum(mvtBoundaries) === plan.targetPulses and totalPulses === targetPulses + 4.", "Keep ZLQ-12 score packet 100% free of [A-Za-z] letters and serialize cleanly into buildMinimalWorkerSource(['dqf.orbital_song']).", "Enforce doc.wiring CLASS-31 single-owner cab_fir128, attenuated pre-clipper narrow_bp<=2, and zero lfo_chorus on driven_guitar_lead."]
        },
        datum: function () { return {"songIds": ["pell_aksak"], "durationSec": 15}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var prngPort = ports["dqf.prng_weyl"];
          var s20Port = ports["dqf.s20_damper"];
          var dspPort = ports["dqf.qsp_filter"];
          var distPort = ports["dqf.distortion_cartridge"];
          var fxPort = ports["dqf.fx_rack"];
          var cymPort = ports["dqf.cymbal_cartridge"];
          var gwPort = ports["dqf.guitar_waveguide"];
          var fsPort = ports["dqf.fourier_synth"];
          var raPort = ports["dqf.ref_amp"];
          var arrPort = ports["dqf.guitar_arranger"];
          var bxPort = ports["dqf.gravity_baseline"];
          var genPort = ports["dqf.part_generators"];
          var ixPort = ports["dqf.channel_interest"];
          var interestPort = ports["dqf.interest_scanner"];
          var bandPort = ports["dqf.orbital_band_field"];
          var macroPort = ports["dqf.macro_song_form"];
          var mPort = ports["dqf.music_lattice"];
          var gravPort = ports["dqf.gravity_cartridge"];
          var progPort = ports["dqf.chord_progression"];
          var genrePort = ports["dqf.genre_cartridge"];
          var prodPort = ports["dqf.song_producer"];
          var _optRef_wrOptPort = null;
          function _getOpt_wrOptPort() {
            if (_optRef_wrOptPort !== null) return _optRef_wrOptPort;
            _optRef_wrOptPort = ports.optional("dqf.writers_room");
            return _optRef_wrOptPort;
          }
          var wrOptPort = {
            get: _getOpt_wrOptPort,
            get ops() { var p = _getOpt_wrOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_wrOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_wrOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_wrOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_wrOptPort(); return p ? p.stepRev : null; }
          };
          var _optRef_kxOptPort = null;
          function _getOpt_kxOptPort() {
            if (_optRef_kxOptPort !== null) return _optRef_kxOptPort;
            _optRef_kxOptPort = ports.optional("dqf.full_band_kit");
            return _optRef_kxOptPort;
          }
          var kxOptPort = {
            get: _getOpt_kxOptPort,
            get ops() { var p = _getOpt_kxOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_kxOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_kxOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_kxOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_kxOptPort(); return p ? p.stepRev : null; }
          };
          var _optRef_lxOptPort = null;
          function _getOpt_lxOptPort() {
            if (_optRef_lxOptPort !== null) return _optRef_lxOptPort;
            _optRef_lxOptPort = ports.optional("dqf.vocal_harmonics");
            return _optRef_lxOptPort;
          }
          var lxOptPort = {
            get: _getOpt_lxOptPort,
            get ops() { var p = _getOpt_lxOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_lxOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_lxOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_lxOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_lxOptPort(); return p ? p.stepRev : null; }
          };
          var _optRef_yxOptPort = null;
          function _getOpt_yxOptPort() {
            if (_optRef_yxOptPort !== null) return _optRef_yxOptPort;
            _optRef_yxOptPort = ports.optional("dqf.acoustic_unplugged");
            return _optRef_yxOptPort;
          }
          var yxOptPort = {
            get: _getOpt_yxOptPort,
            get ops() { var p = _getOpt_yxOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_yxOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_yxOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_yxOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_yxOptPort(); return p ? p.stepRev : null; }
          };
          var _optRef_zxOptPort = null;
          function _getOpt_zxOptPort() {
            if (_optRef_zxOptPort !== null) return _optRef_zxOptPort;
            _optRef_zxOptPort = ports.optional("dqf.chamber_rock_palette");
            return _optRef_zxOptPort;
          }
          var zxOptPort = {
            get: _getOpt_zxOptPort,
            get ops() { var p = _getOpt_zxOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_zxOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_zxOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_zxOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_zxOptPort(); return p ? p.stepRev : null; }
          };
          var _optRef_hxOptPort = null;
          function _getOpt_hxOptPort() {
            if (_optRef_hxOptPort !== null) return _optRef_hxOptPort;
            _optRef_hxOptPort = ports.optional("dqf.harmony_solo");
            return _optRef_hxOptPort;
          }
          var hxOptPort = {
            get: _getOpt_hxOptPort,
            get ops() { var p = _getOpt_hxOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_hxOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_hxOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_hxOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_hxOptPort(); return p ? p.stepRev : null; }
          };
          var _optRef_lvOptPort = null;
          function _getOpt_lvOptPort() {
            if (_optRef_lvOptPort !== null) return _optRef_lvOptPort;
            _optRef_lvOptPort = ports.optional("dqf.lead_vocal");
            return _optRef_lvOptPort;
          }
          var lvOptPort = {
            get: _getOpt_lvOptPort,
            get ops() { var p = _getOpt_lvOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_lvOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_lvOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_lvOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_lvOptPort(); return p ? p.stepRev : null; }
          };
          var _optRef_tbOptPort = null;
          function _getOpt_tbOptPort() {
            if (_optRef_tbOptPort !== null) return _optRef_tbOptPort;
            _optRef_tbOptPort = ports.optional("dqf.guitar_tab");
            return _optRef_tbOptPort;
          }
          var tbOptPort = {
            get: _getOpt_tbOptPort,
            get ops() { var p = _getOpt_tbOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_tbOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_tbOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_tbOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_tbOptPort(); return p ? p.stepRev : null; }
          };
          var _optRef_tfOptPort = null;
          function _getOpt_tfOptPort() {
            if (_optRef_tfOptPort !== null) return _optRef_tfOptPort;
            _optRef_tfOptPort = ports.optional("dqf.tone_forge");
            return _optRef_tfOptPort;
          }
          var tfOptPort = {
            get: _getOpt_tfOptPort,
            get ops() { var p = _getOpt_tfOptPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_tfOptPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_tfOptPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_tfOptPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_tfOptPort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var SONG_LIBRARY_6 = [{"id": "pell_aksak", "num": "01", "title": "01 \u2022 Pell Aksak Anthem", "bpm": 138, "progSeed": [-3, 10], "progLabel": "vi \u2192 IV \u2192 V \u2192 i", "clavePreset": "iter2", "stride": 3, "terminal": "T1", "desc": "Aeolian (-3,10) [vi\u2192IV\u2192V\u2192i] \u00d7 Motif (7,5) transposed across chords over E(5,7) Aksak", "seeds": [[7, 5], [17, 12], [24, 17], [15, 7], [3, 2]]}, {"id": "galois_mirror", "num": "02", "title": "02 \u2022 Galois Chiral Mirror", "bpm": 120, "progSeed": [-10, -3], "progLabel": "VI \u2192 bIII \u2192 iv \u2192 I", "clavePreset": "iter3", "stride": 2, "terminal": "T3", "desc": "Modal Plagal (-10,-3) [VI\u2192bIII\u2192iv\u2192I] \u00d7 Galois Otonal/Utonal motif call & response", "seeds": [[5, 4], [5, -4], [15, 8], [15, -8], [9, 8], [3, -1]]}, {"id": "keystone_cathedral", "num": "03", "title": "03 \u2022 Keystone Cathedral Suite", "bpm": 112, "progSeed": [17, 12], "progLabel": "#IV\u00b0 \u2192 IV \u2192 V7 \u2192 I", "clavePreset": "win32", "stride": 5, "terminal": "T1", "desc": "Classical Pell (17,12) [#IV\u00b0\u2192IV\u2192V7\u2192I] \u00d7 Split-Prime Keystone arpeggios & voice-led pads", "seeds": [[3, 1], [5, 2], [7, 3], [7, 2], [11, 5], [9, 2]]}, {"id": "bdna_cascade", "num": "04", "title": "04 \u2022 Mixolydian Helix Drive", "bpm": 148, "progSeed": [9, -2], "progLabel": "bVII \u2192 IV \u2192 V \u2192 i", "clavePreset": "s30", "stride": 3, "terminal": "T1", "desc": "Mixolydian (9,-2) [bVII\u2192IV\u2192V\u2192i] \u00d7 B-DNA (34,24) P0 octave-mirror lead over S30 [29]", "seeds": [[34, 24], [48, 34], [16, 9], [31, 15], [12, 8]]}, {"id": "fermat_suspense", "num": "05", "title": "05 \u2022 Soul Turnaround & Comma", "bpm": 110, "progSeed": [-4, 9], "progLabel": "ii \u2192 bVII \u2192 IV \u2192 V \u2192 i", "clavePreset": "iter2", "stride": 5, "terminal": "T2", "desc": "Turnaround (-4,9) [ii\u2192bVII\u2192IV\u2192V\u2192i] \u00d7 Fermat S08 (17,4) N=+257 melodic hooks", "seeds": [[17, 4], [81, 64], [24, -17], [9, 8], [24, 17]]}, {"id": "mersenne_finale", "num": "06", "title": "06 \u2022 Septimal Blues Finale", "bpm": 156, "progSeed": [4, 7], "progLabel": "II7 \u2192 bVII7 \u2192 v \u2192 I", "clavePreset": "iter3", "stride": 3, "terminal": "T0", "desc": "7-Limit Barbershop (4,7) [II7\u2192bVII7\u2192v\u2192I] \u00d7 S09 superhighway (15,7)\u2192(7,3) sprint", "seeds": [[31, 15], [15, 7], [-7, 5], [7, 3], [4, 3]]}, {"id": "grunge_seattle_anthem", "num": "07", "title": "07 \u2022 Seattle Quiet/Loud Planing", "bpm": 118, "genreId": "grunge_seattle", "progSeed": [-27, -17], "progLabel": "bVI \u2192 bIII \u2192 IV \u2192 I", "clavePreset": "win32", "stride": 2, "terminal": "T3", "desc": "Drop-D Fermat-257 Chorused Verse \u2192 >4142 bps Big-Muff Fuzz Power Chorus + 3+1 Tick-3 Fills", "seeds": [[7, 5], [17, 12], [6, -5], [3, -2], [9, -8]]}, {"id": "grunge_sludge_grind", "num": "08", "title": "08 \u2022 Dirt Phrygian Half-Step", "bpm": 98, "genreId": "grunge_sludge", "progSeed": [-47, -22], "progLabel": "bII5 \u2192 V5 \u2192 IV5 \u2192 i5", "clavePreset": "iter2", "stride": 3, "terminal": "T3", "desc": "Drop-D Phrygian b2 (16:15) + Tritone (17:12) palm-mute stomp & dual-voice 4th chorus harmony", "seeds": [[16, 15], [17, 12], [6, -5], [7, 5], [4, 3]]}, {"id": "chip_starlight", "num": "09", "title": "09 \u2022 8-Bit Starlight Boss Run", "bpm": 150, "genreId": "chip_arcade", "progSeed": [-3, 10], "progLabel": "vi \u2192 IV \u2192 V7 \u2192 i", "clavePreset": "win32", "stride": 2, "terminal": "T1", "desc": "25%-duty pulse25 hero hook with Gate-2 *(2,0) octave arpeggios & xorshift32 noise drums", "seeds": [[7, 5], [5, -3], [3, 2], [9, -8], [4, 3]]}, {"id": "synth_midnight_run", "num": "10", "title": "10 \u2022 Outrun Midnight Drive", "bpm": 122, "genreId": "synth_outrun", "progSeed": [-50, -28], "progLabel": "bVII \u2192 ii \u2192 bVI \u2192 i", "clavePreset": "win32", "stride": 2, "terminal": "T2", "desc": "Fermat-257 stereo detuned saw lead over pumping 1:1\u21922:1 octave bass & four-on-the-floor snare", "seeds": [[16, 9], [8, 5], [6, 5], [3, 2], [4, 3]]}, {"id": "pumpkins_siamese_wall", "num": "11", "title": "11 \u2022 Siamese Dream Octave Wall", "bpm": 128, "genreId": "pumpkins_dream", "progSeed": [-56, -50], "progLabel": "II \u2192 bVII \u2192 bVI \u2192 i", "clavePreset": "win32", "stride": 2, "terminal": "T1", "desc": "Eb3 Fermat-513 double-tracked stereo Big-Muff wall, sus2/#11 chords & 1:2 sliding octave hooks", "seeds": [[9, 8], [17, 12], [3, 2], [7, 5], [4, 3]]}, {"id": "apc_mer_duplex", "num": "12", "title": "12 \u2022 Mer de Noms 12/8 Duplex", "bpm": 136, "genreId": "apc_duplex12", "progSeed": [-45, -25], "progLabel": "bVII \u2192 bVI \u2192 III \u2192 i", "clavePreset": "iter3", "stride": 3, "terminal": "T2", "desc": "C#3 12/8 compound meter: strandL 3:2 ping-pong delay arpeggios over strandR baritone fuzz", "seeds": [[9, 8], [6, 5], [16, 15], [3, 2], [8, 5]]}, {"id": "staind_pedal_ballad", "num": "13", "title": "13 \u2022 Baritone Pedal Unplugged", "bpm": 104, "genreId": "staind_baritone", "progSeed": [-71, -15], "progLabel": "bIII \u2192 iv \u2192 II \u2192 bVII \u2192 i", "clavePreset": "win32", "stride": 2, "terminal": "T3", "desc": "A2 baritone w/ locked (1,1)+(3,2) open-string pedal drones -> heavy arena chorus crash", "seeds": [[16, 15], [6, -5], [9, 8], [3, 2], [4, 3]]}, {"id": "piano_chebyshev_ballad", "num": "14", "title": "14 \u2022 Grand Piano & Chebyshev Lead", "bpm": 116, "genreId": "alt_indie90s", "rigMode": "piano_lead", "distPreset": "chebyshev_sing", "fxPreset": "studio_pocket", "progSeed": [-10, -3], "progLabel": "VI \u2192 bIII \u2192 iv \u2192 I", "clavePreset": "win32", "stride": 2, "terminal": "T1", "desc": "3-string JI Grand Piano comping + right-hand octave verses -> 2x L01 Chebyshev T2+T3 singing chorus lead", "seeds": [[9, 8], [5, 4], [3, 2], [15, 8], [4, 3]]}, {"id": "rhodes_pell_blues", "num": "15", "title": "15 \u2022 Chicago Tube Blues & Picked SVT", "bpm": 112, "genreId": "chicago_blues", "rigMode": "genre_native", "distPreset": "silver_tube", "fxPreset": "studio_pocket", "progSeed": [4, 7], "progLabel": "II7 \u2192 bVII7 \u2192 v \u2192 I", "clavePreset": "iter3", "stride": 3, "terminal": "T2", "desc": "Warm Class-A EL34 blues guitar comping + picked SVT bass -> dynamic neck-pickup tube solo", "seeds": [[7, 6], [5, 4], [3, 2], [7, 4], [4, 3]]}, {"id": "silver_chorus_echo", "num": "16", "title": "16 \u2022 Tri-Chorus & 17:12 Silver Echo", "bpm": 120, "genreId": "modal_funk_jazz", "rigMode": "rhodes_lead", "distPreset": "chebyshev_sing", "fxPreset": "silver_solo", "progSeed": [-4, 9], "progLabel": "ii \u2192 bVII \u2192 IV \u2192 V7 \u2192 i", "clavePreset": "iter3", "stride": 3, "terminal": "T1", "desc": "90-deg Quadrature Dimension Chorus keys + 17:12 Silver-Ratio ducked delay lead into 256-sample punch limiter", "seeds": [[9, 8], [5, 4], [3, 2], [16, 9], [4, 3]]}, {"id": "dqf_silver_pell_odyssey", "num": "17", "title": "17 \u2022 DQF Silver-Pell Quadrature Odyssey", "bpm": 122, "genreId": "dqf_silver_pell", "rigMode": "genre_native", "distPreset": "chebyshev_sing", "fxPreset": "silver_solo", "progSeed": [-27, -17], "progLabel": "i \u2192 bVI \u2192 IV \u2192 bVII (Silver 17:12)", "clavePreset": "iter3", "stride": 3, "terminal": "T1", "desc": "Original DQF signature style: Sitka Dreadnought + Chamber Cello verse, Word_239 E(5,17) pocket, JI 5:4/6:5 HX1 twin-lead & 128-tap V30 chorus wall", "seeds": [[17, 12], [9, 8], [6, 5], [3, 2], [24, 17]]}];
          var SONG_FORMS_14 = [{"id": "quiet_loud", "shortTitle": "Quiet/Loud", "title": "90s Quiet/Loud Dynamic (Grunge / Alt)", "slots": [{"kind": "intro", "baseLabel": "Intro Hook", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 14, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Verse 1 (Clean Arp)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Chorus 1 (Fuzz)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Verse 2 (+8va)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Chorus 2 (+4ths)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Pell Bridge / Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "breakdown", "baseLabel": "Quiet Breakdown", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 18, "stemMask4": 14, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Double Chorus 3", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "tease_slam", "shortTitle": "Tease->Slam", "title": "Lone Guitar Tease -> Full-Band Riff Slam (Pumpkins / Papa Roach / TDG)", "slots": [{"kind": "intro", "baseLabel": "Lone Guitar Tease", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 3, "color": "#0369a1"}, {"kind": "intro", "baseLabel": "Full-Band Riff Slam", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#6d28d9"}, {"kind": "verse1", "baseLabel": "Pocket Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Chug Pre-Chorus", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 14, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Wall Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Main-Riff Hook Tag", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Verse 2 Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Wall Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "breakdown", "baseLabel": "Whisper Breakdown", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Cathedral Climax", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Unison Slam & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "postgrunge_hook", "shortTitle": "Riff-Tag Hook", "title": "Arena Cold-Open Riff + Post-Chorus Tag (Nickelback / Daughtry / Shinedown)", "slots": [{"kind": "intro", "baseLabel": "Cold-Open Riff Hook", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 6, "stemMask4": 15, "color": "#6d28d9"}, {"kind": "verse1", "baseLabel": "Tight Pocket Verse", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Marching Ramp + Vac", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Stadium Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Post-Chorus Riff Tag", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 14, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Verse 2 (+Gtr Fills)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus 2 Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 22, "stemMask4": 15, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Stadium Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Fall-and-Rise Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 12, "stemMask4": 15, "color": "#d97706"}, {"kind": "breakdown", "baseLabel": "Breathless Half-Drop", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Double Hook Payoff", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Riff Tag & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "nu_hybrid_drop", "shortTitle": "Motif->ChugDrop", "title": "Clean Motif -> Wall Drop -> Heavy Chug Breakdown (Linkin Park / TDG)", "slots": [{"kind": "intro", "baseLabel": "Clean Ostinato Motif", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 3, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Bass+Hat Groove V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Octave Tension Ramp", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Drop-Wall Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Syncopated Groove V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Drop-Wall Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Heavy Chug Breakdown", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#e11d48"}, {"kind": "breakdown", "baseLabel": "Lone Motif Breather", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 18, "stemMask4": 2, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Full Climax Release", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Tight Cut & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "baritone_trio", "shortTitle": "Pedal->CliffWall", "title": "2-Bar Brooding Pedal -> Sudden Cliff Chorus (Chevelle / Staind / Stone Sour)", "slots": [{"kind": "intro", "baseLabel": "Baritone Pedal Drone", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 6, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "2-Bar Brooding V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Sudden Cliff Wall 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "2-Bar Tension V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Delayed Chug Climb", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus2", "baseLabel": "Seismic Wall 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Trio Syncopated Lock", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Octave Apex Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 20, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Baritone Stomp & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "sludge_doom_harmony", "shortTitle": "BassDrone->4ths", "title": "SVT Bass Drone -> Parallel 4th/3rd Harmony Stomp (Alice In Chains / Cornell)", "slots": [{"kind": "intro", "baseLabel": "SVT Bass + Drum Hook", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 12, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Phrygian Drone V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Upper-Register Ascent", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 12, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Dual-Harmony Stomp 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Heavy Riff Interlude", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 18, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Chromatic Creep V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Dual-Harmony Stomp 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Modal Odd-Accent Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Doom Cathedral Finale", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Half-Time Ring & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "funk_alt_dynamic", "shortTitle": "GhostPocket->Alt", "title": "Ghost-Pocket Groove Verse -> Wide Alt Chorus (Incubus / STP)", "slots": [{"kind": "intro", "baseLabel": "Sus/Mediant Riff", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 7, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Ghost-Pocket Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Clean Swell Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Soaring Wide Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Groove Turnaround", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0d9488"}, {"kind": "verse2", "baseLabel": "Interlocking Riff V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Wide Harmony Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "breakdown", "baseLabel": "Stripped Clean Pocket", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "bridge", "baseLabel": "Mediant Solo Climb", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Full Catharsis Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Cadence Tag & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "pop_modern", "shortTitle": "Verse-Pre-Chorus", "title": "Modern Verse / Pre-Chorus / Chorus", "slots": [{"kind": "intro", "baseLabel": "Intro Motif", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 11, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Chorus 1 Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Verse 2 (+8va)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus 2 Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 15, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Chorus 2 Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Pell Bridge / Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Final Chorus 3", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro Tag & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "chorus_first", "shortTitle": "Chorus-First", "title": "Cold-Open Hook / Punk Anthem", "slots": [{"kind": "chorus1", "baseLabel": "Cold-Open Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse1", "baseLabel": "Verse 1 (Strum/Arp)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus2", "baseLabel": "Chorus 2 Slam", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "verse2", "baseLabel": "Verse 2 Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "bridge", "baseLabel": "Lead Solo Break", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 16, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Double Hook Finale", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro Slam & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "blues_12bar", "shortTitle": "12-Bar Blues", "title": "12-Bar I-IV-V7 Blues Shuffle", "slots": [{"kind": "intro", "baseLabel": "Turnaround Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "12-Bar Call Blues", "mvt": 0, "loud": false, "weightBars": 12, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "12-Bar Shuffle", "mvt": 1, "loud": true, "weightBars": 12, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "bridge", "baseLabel": "12-Bar Lead Solo", "mvt": 2, "loud": true, "weightBars": 12, "minTotal": 28, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus2", "baseLabel": "12-Bar Shout Chorus", "mvt": 1, "loud": true, "weightBars": 12, "minTotal": 52, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "V7->IV7->I7 Tag", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "build_drop", "shortTitle": "Build->Drop", "title": "Electronic / Synthwave Build -> Drop", "slots": [{"kind": "intro", "baseLabel": "Pulse & Arp Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 7, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Four-on-Floor Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Snare Riser Build 1", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 11, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Full Synth Drop 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "breakdown", "baseLabel": "Pad & Lead Breather", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 16, "stemMask4": 3, "color": "#475569"}, {"kind": "prechorus", "baseLabel": "Snare Riser Build 2", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 22, "stemMask4": 11, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Climax Drop 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Pulse Fade & #0", "mvt": 3, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 7, "color": "#059669"}]}, {"id": "aaba_32", "shortTitle": "32-Bar AABA", "title": "Classic 32-Bar A-A-B-A Songbook / Funk", "slots": [{"kind": "intro", "baseLabel": "Vamp Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 12, "stemMask4": 14, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "A1 Pocket Head", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "verse2", "baseLabel": "A2 Head Variation", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "bridge", "baseLabel": "B Galois Bridge", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus2", "baseLabel": "A3 Full Return", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Coda Tag & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "arcade_loop", "shortTitle": "Stage Loop", "title": "Chiptune / Boss Stage Loop (A-A'-B-C)", "slots": [{"kind": "intro", "baseLabel": "Stage Fanfare", "mvt": 0, "loud": true, "weightBars": 2, "minTotal": 6, "stemMask4": 11, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Theme A Hero", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Theme A' (+8va)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "bridge", "baseLabel": "Trio B Modulation", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#d97706"}, {"kind": "climax", "baseLabel": "Boss Rush C", "mvt": 3, "loud": true, "weightBars": 4, "minTotal": 18, "stemMask4": 15, "color": "#e11d48"}, {"kind": "chorus2", "baseLabel": "Hero Theme Return", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Victory Cadence", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "post_arch", "shortTitle": "Crescendo Arch", "title": "Post-Rock / Baritone Linear Crescendo Arch", "slots": [{"kind": "intro", "baseLabel": "Lone Keys / Drone", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 2, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "+SVT Bass Enters", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 6, "stemMask4": 6, "color": "#0284c7"}, {"kind": "verse2", "baseLabel": "+Drum 505 Pocket", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 14, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "+Clean Lead Lift", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 12, "stemMask4": 15, "color": "#0891b2"}, {"kind": "climax", "baseLabel": "Full Wall Climax 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "chorus2", "baseLabel": "Octave Climax 2", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 20, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Lone Decay & #0", "mvt": 3, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 3, "color": "#059669"}]}];
          var SONG_FORMS_8 = [{"id": "quiet_loud", "shortTitle": "Quiet/Loud", "title": "90s Quiet/Loud Dynamic (Grunge / Alt)", "slots": [{"kind": "intro", "baseLabel": "Intro Hook", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 14, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Verse 1 (Clean Arp)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Chorus 1 (Fuzz)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Verse 2 (+8va)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Chorus 2 (+4ths)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Pell Bridge / Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "breakdown", "baseLabel": "Quiet Breakdown", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 18, "stemMask4": 14, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Double Chorus 3", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "tease_slam", "shortTitle": "Tease->Slam", "title": "Lone Guitar Tease -> Full-Band Riff Slam (Pumpkins / Papa Roach / TDG)", "slots": [{"kind": "intro", "baseLabel": "Lone Guitar Tease", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 3, "color": "#0369a1"}, {"kind": "intro", "baseLabel": "Full-Band Riff Slam", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#6d28d9"}, {"kind": "verse1", "baseLabel": "Pocket Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Chug Pre-Chorus", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 14, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Wall Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Main-Riff Hook Tag", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Verse 2 Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Wall Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "breakdown", "baseLabel": "Whisper Breakdown", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Cathedral Climax", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Unison Slam & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "postgrunge_hook", "shortTitle": "Riff-Tag Hook", "title": "Arena Cold-Open Riff + Post-Chorus Tag (Nickelback / Daughtry / Shinedown)", "slots": [{"kind": "intro", "baseLabel": "Cold-Open Riff Hook", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 6, "stemMask4": 15, "color": "#6d28d9"}, {"kind": "verse1", "baseLabel": "Tight Pocket Verse", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Marching Ramp + Vac", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Stadium Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Post-Chorus Riff Tag", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 14, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Verse 2 (+Gtr Fills)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus 2 Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 22, "stemMask4": 15, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Stadium Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Fall-and-Rise Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 12, "stemMask4": 15, "color": "#d97706"}, {"kind": "breakdown", "baseLabel": "Breathless Half-Drop", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Double Hook Payoff", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Riff Tag & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "nu_hybrid_drop", "shortTitle": "Motif->ChugDrop", "title": "Clean Motif -> Wall Drop -> Heavy Chug Breakdown (Linkin Park / TDG)", "slots": [{"kind": "intro", "baseLabel": "Clean Ostinato Motif", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 3, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Bass+Hat Groove V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Octave Tension Ramp", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Drop-Wall Chorus 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Syncopated Groove V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Drop-Wall Chorus 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Heavy Chug Breakdown", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#e11d48"}, {"kind": "breakdown", "baseLabel": "Lone Motif Breather", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 18, "stemMask4": 2, "color": "#475569"}, {"kind": "chorus3", "baseLabel": "Full Climax Release", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Tight Cut & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "baritone_trio", "shortTitle": "Pedal->CliffWall", "title": "2-Bar Brooding Pedal -> Sudden Cliff Chorus (Chevelle / Staind / Stone Sour)", "slots": [{"kind": "intro", "baseLabel": "Baritone Pedal Drone", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 6, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "2-Bar Brooding V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Sudden Cliff Wall 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "2-Bar Tension V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Delayed Chug Climb", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus2", "baseLabel": "Seismic Wall 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Trio Syncopated Lock", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Octave Apex Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 20, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Baritone Stomp & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "sludge_doom_harmony", "shortTitle": "BassDrone->4ths", "title": "SVT Bass Drone -> Parallel 4th/3rd Harmony Stomp (Alice In Chains / Cornell)", "slots": [{"kind": "intro", "baseLabel": "SVT Bass + Drum Hook", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 12, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Phrygian Drone V1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Upper-Register Ascent", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 12, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Dual-Harmony Stomp 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Heavy Riff Interlude", "mvt": 1, "loud": true, "weightBars": 2, "minTotal": 18, "stemMask4": 15, "color": "#c026d3"}, {"kind": "verse2", "baseLabel": "Chromatic Creep V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Dual-Harmony Stomp 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Modal Odd-Accent Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Doom Cathedral Finale", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 22, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Half-Time Ring & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "funk_alt_dynamic", "shortTitle": "GhostPocket->Alt", "title": "Ghost-Pocket Groove Verse -> Wide Alt Chorus (Incubus / STP)", "slots": [{"kind": "intro", "baseLabel": "Sus/Mediant Riff", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 7, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Ghost-Pocket Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Clean Swell Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 10, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Soaring Wide Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "postchorus", "baseLabel": "Groove Turnaround", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0d9488"}, {"kind": "verse2", "baseLabel": "Interlocking Riff V2", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "chorus2", "baseLabel": "Wide Harmony Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "breakdown", "baseLabel": "Stripped Clean Pocket", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 3, "color": "#475569"}, {"kind": "bridge", "baseLabel": "Mediant Solo Climb", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Full Catharsis Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Cadence Tag & #@(0,0)", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "pop_modern", "shortTitle": "Verse-Pre-Chorus", "title": "Modern Verse / Pre-Chorus / Chorus", "slots": [{"kind": "intro", "baseLabel": "Intro Motif", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 11, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Verse 1", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 15, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Chorus 1 Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse2", "baseLabel": "Verse 2 (+8va)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "Pre-Chorus 2 Lift", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 20, "stemMask4": 15, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Chorus 2 Hook", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "bridge", "baseLabel": "Pell Bridge / Solo", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Final Chorus 3", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 24, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro Tag & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "chorus_first", "shortTitle": "Chorus-First", "title": "Cold-Open Hook / Punk Anthem", "slots": [{"kind": "chorus1", "baseLabel": "Cold-Open Chorus", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "verse1", "baseLabel": "Verse 1 (Strum/Arp)", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 14, "color": "#0284c7"}, {"kind": "chorus2", "baseLabel": "Chorus 2 Slam", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#9333ea"}, {"kind": "verse2", "baseLabel": "Verse 2 Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 10, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "bridge", "baseLabel": "Lead Solo Break", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 16, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus3", "baseLabel": "Double Hook Finale", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#a855f7"}, {"kind": "outro", "baseLabel": "Outro Slam & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "blues_12bar", "shortTitle": "12-Bar Blues", "title": "12-Bar I-IV-V7 Blues Shuffle", "slots": [{"kind": "intro", "baseLabel": "Turnaround Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 16, "stemMask4": 15, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "12-Bar Call Blues", "mvt": 0, "loud": false, "weightBars": 12, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "12-Bar Shuffle", "mvt": 1, "loud": true, "weightBars": 12, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "bridge", "baseLabel": "12-Bar Lead Solo", "mvt": 2, "loud": true, "weightBars": 12, "minTotal": 28, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus2", "baseLabel": "12-Bar Shout Chorus", "mvt": 1, "loud": true, "weightBars": 12, "minTotal": 52, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "V7->IV7->I7 Tag", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "build_drop", "shortTitle": "Build->Drop", "title": "Electronic / Synthwave Build -> Drop", "slots": [{"kind": "intro", "baseLabel": "Pulse & Arp Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 6, "stemMask4": 7, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Four-on-Floor Drive", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "prechorus", "baseLabel": "Snare Riser Build 1", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 8, "stemMask4": 11, "color": "#0891b2"}, {"kind": "chorus1", "baseLabel": "Full Synth Drop 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "breakdown", "baseLabel": "Pad & Lead Breather", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 16, "stemMask4": 3, "color": "#475569"}, {"kind": "prechorus", "baseLabel": "Snare Riser Build 2", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 22, "stemMask4": 11, "color": "#06b6d4"}, {"kind": "chorus2", "baseLabel": "Climax Drop 2", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Pulse Fade & #0", "mvt": 3, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 7, "color": "#059669"}]}, {"id": "aaba_32", "shortTitle": "32-Bar AABA", "title": "Classic 32-Bar A-A-B-A Songbook / Funk", "slots": [{"kind": "intro", "baseLabel": "Vamp Intro", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 12, "stemMask4": 14, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "A1 Pocket Head", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "verse2", "baseLabel": "A2 Head Variation", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 6, "stemMask4": 15, "color": "#0ea5e9"}, {"kind": "bridge", "baseLabel": "B Galois Bridge", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#d97706"}, {"kind": "chorus2", "baseLabel": "A3 Full Return", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Coda Tag & #0", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "arcade_loop", "shortTitle": "Stage Loop", "title": "Chiptune / Boss Stage Loop (A-A'-B-C)", "slots": [{"kind": "intro", "baseLabel": "Stage Fanfare", "mvt": 0, "loud": true, "weightBars": 2, "minTotal": 6, "stemMask4": 11, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "Theme A Hero", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#0284c7"}, {"kind": "chorus1", "baseLabel": "Theme A' (+8va)", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "bridge", "baseLabel": "Trio B Modulation", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 8, "stemMask4": 15, "color": "#d97706"}, {"kind": "climax", "baseLabel": "Boss Rush C", "mvt": 3, "loud": true, "weightBars": 4, "minTotal": 18, "stemMask4": 15, "color": "#e11d48"}, {"kind": "chorus2", "baseLabel": "Hero Theme Return", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#9333ea"}, {"kind": "outro", "baseLabel": "Victory Cadence", "mvt": 3, "loud": true, "weightBars": 2, "minTotal": 4, "stemMask4": 15, "color": "#059669"}]}, {"id": "post_arch", "shortTitle": "Crescendo Arch", "title": "Post-Rock / Baritone Linear Crescendo Arch", "slots": [{"kind": "intro", "baseLabel": "Lone Keys / Drone", "mvt": 0, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 2, "color": "#0369a1"}, {"kind": "verse1", "baseLabel": "+SVT Bass Enters", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 6, "stemMask4": 6, "color": "#0284c7"}, {"kind": "verse2", "baseLabel": "+Drum 505 Pocket", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 8, "stemMask4": 14, "color": "#0ea5e9"}, {"kind": "prechorus", "baseLabel": "+Clean Lead Lift", "mvt": 0, "loud": false, "weightBars": 4, "minTotal": 12, "stemMask4": 15, "color": "#0891b2"}, {"kind": "climax", "baseLabel": "Full Wall Climax 1", "mvt": 1, "loud": true, "weightBars": 4, "minTotal": 4, "stemMask4": 15, "color": "#7c3aed"}, {"kind": "chorus2", "baseLabel": "Octave Climax 2", "mvt": 2, "loud": true, "weightBars": 4, "minTotal": 20, "stemMask4": 15, "color": "#e11d48"}, {"kind": "outro", "baseLabel": "Lone Decay & #0", "mvt": 3, "loud": false, "weightBars": 2, "minTotal": 4, "stemMask4": 3, "color": "#059669"}]}];
          function getSongMetaById(id) {
            /* @dqf:L3102 [= MESH] */
            for (var i = 0; i < SONG_LIBRARY_6.length; i++) {
              if ((SONG_LIBRARY_6[i].id === id)) {
                return SONG_LIBRARY_6[i];
              }
            }
            return SONG_LIBRARY_6[0];
          }
          function getSongFormById(id) {
            /* @dqf:L3111 [= MESH] */
            return macroPort.ops.getMacroFormById(id);
          }
          function resolveAutoSongForm(genreId, genreCfg, seedU32) {
            /* @dqf:L3115 [= MESH] */
            return macroPort.ops.resolveAutoMacroForm(genreId, genreCfg, seedU32);
          }
          function buildFormSectionsInBars(formId, totalBars, barLen, seedU32) {
            /* @dqf:L3119 [= MESH] */
            return macroPort.ops.buildMacroFormSectionsInBars(formId, totalBars, barLen, seedU32);
          }
          function getWritersRoomOps(frameIn) {
            /* @dqf:L3123 [= MESH] */
            return (wrOptPort ? wrOptPort.ops : null);
          }
          function getFullBandKitOps(frameIn) {
            /* @dqf:L3126 [= MESH] */
            return (kxOptPort ? kxOptPort.ops : null);
          }
          function getVocalHarmonicsOps(frameIn) {
            /* @dqf:L3129 [= MESH] */
            return (lxOptPort ? lxOptPort.ops : null);
          }
          function getAcousticUnpluggedOps(frameIn) {
            /* @dqf:L3132 [= MESH] */
            return (yxOptPort ? yxOptPort.ops : null);
          }
          function getChamberPaletteOps(frameIn) {
            /* @dqf:L3135 [= MESH] */
            return (zxOptPort ? zxOptPort.ops : null);
          }
          function getHarmonySoloOps(frameIn) {
            /* @dqf:L3138 [= MESH] */
            return (hxOptPort ? hxOptPort.ops : null);
          }
          function getLeadVocalOps(frameIn) {
            /* @dqf:L3141 [= MESH] */
            return (lvOptPort ? lvOptPort.ops : null);
          }
          function joinPropOrb(arr, prop, sep) {
            /* @dqf:L3145 [= MESH] */
            var parts = [];
            for (var i = 0; i < arr.length; i++) {
              parts.push(arr[i][prop]);
            }
            return parts.join(sep);
          }
          function stripSus4Orb(romanIn) {
            /* @dqf:L3155 [= MESH] */
            var s = String((romanIn || ""));
            var p7 = s.indexOf("7sus4");
            if ((p7 >= 0)) {
              return (s.slice(0, p7) + s.slice((p7 + 5)));
            }
            var p4 = s.indexOf("sus4");
            if ((p4 >= 0)) {
              return (s.slice(0, p4) + s.slice((p4 + 4)));
            }
            return s;
          }
          function hasAsciiAlphaOrb(txt) {
            /* @dqf:L3166 [= MESH] */
            var s = String((txt || ""));
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 65) && (cc <= 90)) || ((cc >= 97) && (cc <= 122)))) {
                return true;
              }
            }
            return false;
          }
          function scanZ12PhraseSeedsOrb(srcIn) {
            /* @dqf:L3177 [= MESH] */
            var src = String((srcIn || ""));
            var out = [];
            var n = src.length;
            var i = 0;
            var _wbCap_1 = 65536, _wbCnt_1 = 0;
            while ((i < n)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var ch = src.charAt(i);
              if ((((ch === "^") || (ch === ">")) || (ch === "!"))) {
                var j = (i + 1);
                var _wbCap_2 = 64, _wbCnt_2 = 0;
                while (((j < n) && ((src.charCodeAt(j) === 32) || (src.charCodeAt(j) === 9)))) {
                  if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
                  j += 1;
                }
                if (((j < n) && (src.charCodeAt(j) === 40))) {
                  j += 1;
                  var _wbCap_3 = 64, _wbCnt_3 = 0;
                  while (((j < n) && (src.charCodeAt(j) === 32))) {
                    if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
                    j += 1;
                  }
                  var s0 = j;
                  if (((j < n) && (src.charCodeAt(j) === 45))) {
                    j += 1;
                  }
                  var d0 = j;
                  var _wbCap_4 = 32, _wbCnt_4 = 0;
                  while ((((j < n) && (src.charCodeAt(j) >= 48)) && (src.charCodeAt(j) <= 57))) {
                    if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
                    j += 1;
                  }
                  if ((j > d0)) {
                    var r0 = parseInt(src.slice(s0, j), 10);
                    var _wbCap_5 = 64, _wbCnt_5 = 0;
                    while (((j < n) && (src.charCodeAt(j) === 32))) {
                      if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
                      j += 1;
                    }
                    if (((j < n) && (src.charCodeAt(j) === 44))) {
                      j += 1;
                      var _wbCap_6 = 64, _wbCnt_6 = 0;
                      while (((j < n) && (src.charCodeAt(j) === 32))) {
                        if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
                        j += 1;
                      }
                      var s1 = j;
                      if (((j < n) && (src.charCodeAt(j) === 45))) {
                        j += 1;
                      }
                      var d1 = j;
                      var _wbCap_7 = 32, _wbCnt_7 = 0;
                      while ((((j < n) && (src.charCodeAt(j) >= 48)) && (src.charCodeAt(j) <= 57))) {
                        if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                        j += 1;
                      }
                      if ((j > d1)) {
                        var r1 = parseInt(src.slice(s1, j), 10);
                        var _wbCap_8 = 64, _wbCnt_8 = 0;
                        while (((j < n) && (src.charCodeAt(j) === 32))) {
                          if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
                          j += 1;
                        }
                        if (((j < n) && (src.charCodeAt(j) === 41))) {
                          out.push([r0, r1]);
                          i = (j + 1);
                        } else {
                          i += 1;
                        }
                      } else {
                        i += 1;
                      }
                    } else {
                      i += 1;
                    }
                  } else {
                    i += 1;
                  }
                } else {
                  i += 1;
                }
              } else {
                i += 1;
              }
            }
            return out;
          }
          function clampMusicalSeedZ2(pairIn) {
            /* @dqf:L3222 [= MESH] */
            var a = cleanZero(Math.trunc(pairIn[0]));
            var b = cleanZero(Math.trunc(pairIn[1]));
            if (((a === 0) && (b === 0))) {
              return [3, 2];
            }
            var guard = 0;
            var _wbCap_9 = 1048576, _wbCnt_9 = 0;
            while ((((Math.abs(a) > 160) || (Math.abs(b) > 120)) && (guard < 8))) {
              if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
              if ((((a & 1) === 0) && (a !== 0))) {
                var halfA = floorShr1(a);
                a = b;
                b = halfA;
              } else {
                var nextP = (((a * b) >= 0) ? z2Port.ops.mul([a, b], [3, (-2)]) : z2Port.ops.mul([a, b], [3, 2]));
                if (((Math.abs(nextP[0]) >= Math.abs(a)) && (Math.abs(nextP[1]) >= Math.abs(b)))) {
                  a = (floorShr1(a) || 3);
                  b = (floorShr1(b) || 2);
                } else {
                  a = nextP[0];
                  b = nextP[1];
                }
              }
              guard += 1;
            }
            if (((a === 0) && (b === 0))) {
              return [3, 2];
            }
            return [a, b];
          }
          function applyMovementAlgebraZ2(baseSeed, mvtIdx, phraseIdx, bridgeMode) {
            /* @dqf:L3254 [= MESH] */
            var s = [baseSeed[0], baseSeed[1]];
            if ((bridgeMode === "galois_flip")) {
              if (((phraseIdx & 1) === 1)) {
                s = z2Port.ops.conj(s);
              }
            } else if ((bridgeMode === "pell_climb")) {
              if (((phraseIdx % 3) === 1)) {
                s = clampMusicalSeedZ2(z2Port.ops.mul(s, [1, 1]));
              } else if (((phraseIdx % 3) === 2)) {
                s = clampMusicalSeedZ2(z2Port.ops.mul(s, [3, (-2)]));
              }
            } else if ((bridgeMode === "rho_invert")) {
              if (((phraseIdx & 1) === 1)) {
                s = clampMusicalSeedZ2(z2Port.ops.mul(s, [0, 1]));
              }
            } else if (((mvtIdx === 0) && ((phraseIdx % 4) === 3))) {
              s = clampMusicalSeedZ2(z2Port.ops.mul(s, [0, 1]));
            } else if ((mvtIdx === 1)) {
              s = (((s[0] * s[1]) > 0) ? z2Port.ops.conj(s) : s);
              if (((phraseIdx & 1) === 1)) {
                s = clampMusicalSeedZ2(z2Port.ops.mul(s, [0, 1]));
              }
            } else if ((mvtIdx === 2)) {
              s = clampMusicalSeedZ2(z2Port.ops.mul([(Math.abs(s[0]) || 3), (Math.abs(s[1]) || 2)], [1, 1]));
            } else if ((mvtIdx === 3)) {
              var s09Pool = [[15, 7], [7, 3], [(-7), 5], [3, 2]];
              s = s09Pool[(phraseIdx % s09Pool.length)];
            }
            return clampMusicalSeedZ2(s);
          }
          function transformSectionProgSeedZ2(baseProgSeed, mvtIdx, bridgeMode) {
            /* @dqf:L3288 [= MESH] */
            var p = [baseProgSeed[0], baseProgSeed[1]];
            if (((mvtIdx === 0) || (mvtIdx === 3))) {
              return clampMusicalSeedZ2(p);
            }
            if ((mvtIdx === 1)) {
              if ((bridgeMode === "rho_invert")) {
                return clampMusicalSeedZ2(z2Port.ops.mul(p, [0, 1]));
              }
              if ((bridgeMode === "pell_climb")) {
                return clampMusicalSeedZ2(z2Port.ops.mul(p, [3, (-2)]));
              }
              var cj = z2Port.ops.conj(p);
              if ((cj[1] === 0)) {
                cj = z2Port.ops.mul(p, [0, 1]);
              }
              return clampMusicalSeedZ2(cj);
            }
            var climbed = clampMusicalSeedZ2(z2Port.ops.mul(p, [1, 1]));
            if (((Math.abs(climbed[0]) > 48) || (Math.abs(climbed[1]) > 36))) {
              climbed = [(floorShr1(climbed[0]) || 17), (floorShr1(climbed[1]) || 12)];
            }
            return clampMusicalSeedZ2(climbed);
          }
          function buildBluesPalette3(voicingMode, baseChords) {
            /* @dqf:L3315 [= MESH] */
            var isDom7 = (voicingMode === 3);
            var isPower = ((voicingMode === 1) || (voicingMode === 2));
            var isMin = Boolean(((((!isDom7) && baseChords) && baseChords[0]) && baseChords[0].minor));
            var intsI = (isDom7 ? [[1, 1], [5, 4], [3, 2], [7, 4]] : (isPower ? [[1, 1], [3, 2], [2, 1]] : (isMin ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]])));
            var intsV = [[1, 1], [5, 4], [3, 2], [7, 4]];
            var qual = (isDom7 ? "dom7" : (isPower ? "power5" : (isMin ? "minor" : "major")));
            return [{ "rootNum": 1, "rootDen": 1, "centsTenths": 0, "minor": isMin, "quality": qual, "roman": (isDom7 ? "I7" : (isMin ? "i" : "I")), "label": ((isDom7 ? "I7" : (isMin ? "i" : "I")) + " (1:1)"), "intervals": intsI }, { "rootNum": 4, "rootDen": 3, "centsTenths": 4980, "minor": isMin, "quality": qual, "roman": (isDom7 ? "IV7" : (isMin ? "iv" : "IV")), "label": ((isDom7 ? "IV7" : (isMin ? "iv" : "IV")) + " (4:3)"), "intervals": intsI }, { "rootNum": 3, "rootDen": 2, "centsTenths": 7020, "minor": false, "quality": "dom7", "roman": "V7", "label": "V7 (3:2)", "intervals": (isPower ? intsI : intsV) }];
          }
          function compileOrbitalSongPlan__buildLyricBarNotes(_ctx_compileOrbitalSongPlan, toks, cursorIn, code29In, barLenIn, isLoudSec) {
            /* @dqf:L3327 [= MESH] */
            var cfgL = ((code29In > 0) ? genrePort.ops.decodeCartridge29(code29In) : { "scaleMask18": 36001, "voicingMode": 0 });
            var degsL = genrePort.ops.extractScaleDegrees(cfgL.scaleMask18);
            var nDegL = Math.max(1, degsL.length);
            var notesL = [];
            var cur = (cursorIn % toks.length);
            var tPos = 0;
            var prevDeg = 0;
            var _wbCap_10 = 1048576, _wbCnt_10 = 0;
            while ((tPos < barLenIn)) {
              if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
              var tk = toks[(cur % toks.length)];
              cur += 1;
              var opId = cleanZero(Math.trunc((tk.op || 2)));
              var isVerb = ((tk.kind === "verb") || (opId >= 11));
              var qDeg = (tk.gen ? genrePort.ops.quantizePairToScale(tk.gen, cfgL.scaleMask18).degIdx : 0);
              var degIdx = qDeg;
              var durP = 2;
              var octM = 1;
              var harmR = null;
              if ((!isVerb)) {
                degIdx = qDeg;
                durP = (((barLenIn - tPos) >= 2) ? 2 : 1);
                if (((opId === 8) && isLoudSec)) {
                  octM = 2;
                }
              } else if ((opId < 11)) {
                if (((tk.ratio && (tk.ratio[0] === 2)) && (tk.ratio[1] === 1))) {
                  degIdx = 0;
                  octM = 2;
                } else {
                  degIdx = qDeg;
                }
                durP = Math.min(3, (barLenIn - tPos));
              } else if ((opId === 12)) {
                degIdx = ((prevDeg + 2) % nDegL);
                durP = 1;
                if ((isLoudSec && (degIdx === 0))) {
                  octM = 2;
                }
              } else if ((opId === 13)) {
                degIdx = ((qDeg !== prevDeg) ? qDeg : ((prevDeg + 1) % nDegL));
                durP = 1;
                octM = ((isLoudSec && (degIdx === 0)) ? 2 : 1);
              } else if ((opId === 15)) {
                degIdx = ((((prevDeg - 1) % nDegL) + nDegL) % nDegL);
                durP = (((barLenIn - tPos) >= 2) ? 2 : 1);
              } else if ((opId === 11)) {
                degIdx = prevDeg;
                durP = (((barLenIn - tPos) >= 2) ? 2 : 1);
                if (isLoudSec) {
                  harmR = [3, 2];
                }
              } else if ((opId === 14)) {
                degIdx = qDeg;
                durP = Math.min(3, (barLenIn - tPos));
              } else {
                degIdx = 0;
                durP = (((barLenIn - tPos) >= 2) ? 2 : 1);
              }
              prevDeg = degIdx;
              var chosenD = (degsL[degIdx] || degsL[0]);
              notesL.push({ "relPulse": tPos, "durPulses": durP, "ratio": [chosenD.ratio[0], chosenD.ratio[1]], "octaveMul": octM, "role": (isVerb ? "lyric_verb" : "lyric_noun"), "gate": (isVerb ? 2 : 0), "palm": false, "lyricProsody": true, "graceFromRatio": null, "harmonyRatio": harmR });
              tPos += durP;
              if (((tPos === (barLenIn - 1)) && ((cur & 1) === 0))) {
                break;
              }
            }
            return { "notes": notesL, "nextCursor": cur };
          }
          function compileOrbitalSongPlan(specIn) {
            /* @dqf:L3398 [= MESH] */
            if (((specIn !== undefined) && (((specIn === null) || ((typeof (specIn)) !== "object")) || Array.isArray(specIn)))) {
              throw new TypeError("dqf.orbital_song.encode: expected song spec object");
            }
            if ((specIn && (specIn.durationSec !== undefined))) {
              assertSafeNonNegZeroInt(specIn.durationSec, "dqf.orbital_song.durationSec");
              if (((specIn.durationSec < 1) || (specIn.durationSec > 3600))) {
                throw new RangeError("dqf.orbital_song.encode: durationSec out of [1..3600]");
              }
            }
            if (((specIn && (specIn.bpmOverride !== undefined)) && (specIn.bpmOverride !== null))) {
              assertSafeNonNegZeroInt(specIn.bpmOverride, "dqf.orbital_song.bpmOverride");
              if (((specIn.bpmOverride !== 0) && ((specIn.bpmOverride < 40) || (specIn.bpmOverride > 800)))) {
                throw new RangeError("dqf.orbital_song.encode: bpmOverride out of {0} U [40..800]");
              }
            }
            var _ctx_compileOrbitalSongPlan = {};
            var spec = (specIn || {});
            var ids = ((Array.isArray(spec.songIds) && (spec.songIds.length > 0)) ? spec.songIds : ["pell_aksak"]);
            var durSec = Math.max(4, Math.min(360, cleanZero(Math.trunc((spec.durationSec || 30)))));
            var bridgeMode = (spec.bridgeMode || "l01_unity");
            var useLrad = (spec.useLrad !== false);
            var customProgSeed = ((Array.isArray(spec.progSeed) && (spec.progSeed.length === 2)) ? spec.progSeed : null);
            var hasCustomProg16 = ((((typeof (spec.customProgCode16)) === "number") && (spec.customProgCode16 >= 196608)) && (spec.customProgCode16 < 262144));
            var customProgIndices4 = (hasCustomProg16 ? progPort.ops.decodeCustomProg16(spec.customProgCode16) : null);
            var hasVerseProg16 = ((((typeof (spec.verseProgCode16)) === "number") && (spec.verseProgCode16 >= 196608)) && (spec.verseProgCode16 < 262144));
            var verseProgIndices4 = (hasVerseProg16 ? progPort.ops.decodeCustomProg16(spec.verseProgCode16) : null);
            var genreCode29 = (spec.genreCode29 ? cleanZero(Math.trunc(spec.genreCode29)) : 0);
            var gravityCode16 = (((((typeof (spec.gravityCode16)) === "number") && (spec.gravityCode16 >= 131072)) && (spec.gravityCode16 < 196608)) ? cleanZero(Math.trunc(spec.gravityCode16)) : 131072);
            var gxTransMode = gravPort.ops.decodeGravity16(gravityCode16).transitionMode;
            var arrangerCode12 = (((((typeof (spec.arrangerCode12)) === "number") && (spec.arrangerCode12 >= 20480)) && (spec.arrangerCode12 < 24576)) ? cleanZero(Math.trunc(spec.arrangerCode12)) : arrPort.ops.encodeAx12({ "verseArpMode": ((spec.verseArpMode !== undefined) ? spec.verseArpMode : 0), "phraseArc8Mode": ((spec.phraseArc8Mode !== undefined) ? spec.phraseArc8Mode : 0), "fillEngineMode": ((((typeof (spec.fillEngineMode)) === "number") && (spec.fillEngineMode >= 0)) ? spec.fillEngineMode : gxTransMode), "chugBuildLevel": ((spec.chugBuildLevel !== undefined) ? spec.chugBuildLevel : 2), "flareStyle": ((spec.flareStyle !== undefined) ? spec.flareStyle : 0) }));
            var arrCfg = arrPort.ops.decodeAx12(arrangerCode12);
            var fillExplicit = ((((typeof (spec.fillEngineMode)) === "number") && (spec.fillEngineMode >= 0)) && (spec.fillEngineMode <= 7));
            var fillAutoArc = ((spec.fillEngineMode === "auto") || (spec.fillEngineMode === (-1)));
            var planTransMode = (fillExplicit ? cleanZero(Math.trunc(spec.fillEngineMode)) : gxTransMode);
            var genreCfg = ((genreCode29 > 0) ? genrePort.ops.decodeCartridge29(genreCode29) : null);
            var useCyclicRiff = Boolean((genreCfg && (((genreCfg.scaleMask18 !== 262143) || (genreCfg.voicingMode > 0)) || (genreCfg.ampProfile > 0))));
            var customRiffSeed = ((Array.isArray(spec.riffSeed) && (spec.riffSeed.length === 2)) ? spec.riffSeed : null);
            var pocketMask8 = (spec.pocketMask8 ? (cleanZero(Math.trunc(spec.pocketMask8)) & 255) : 0);
            var grooveMode = String((spec.grooveMode || "stencil_pocket"));
            var producerCode12 = (((((typeof (spec.producerCode12)) === "number") && (spec.producerCode12 >= 16384)) && (spec.producerCode12 < 20480)) ? cleanZero(Math.trunc(spec.producerCode12)) : prodPort.ops.encodeProducer12(prodPort.ops.PRODUCER_PRESETS_6[0].spec));
            var lyricTokens = ((Array.isArray(spec.lyricTokens) && (spec.lyricTokens.length >= 2)) ? spec.lyricTokens : null);
            var songs = [];
            var sumBpm = 0;
            for (var i = 0; i < ids.length; i++) {
              var sm = getSongMetaById(ids[i]);
              songs.push(sm);
              sumBpm += sm.bpm;
            }
            var rawBpm = ((spec.bpmOverride && (spec.bpmOverride > 0)) ? cleanZero(Math.trunc(spec.bpmOverride)) : truncDivV3(sumBpm, songs.length));
            var bpm = Math.max(40, Math.min(800, rawBpm));
            var pulseMs = Math.max(36, truncDivV3(30000, bpm));
            var rawPulses = Math.max(28, truncDivV3((durSec * 1000), pulseMs));
            var reqTimeSig = String((spec.timeSig || "auto"));
            var effTimeSig = reqTimeSig;
            if (((!effTimeSig) || (effTimeSig === "auto"))) {
              effTimeSig = ((useCyclicRiff && genreCfg) ? ((genreCfg.drumGroove === 6) ? "12_8" : ((genreCfg.drumGroove === 3) ? "7_8" : "4_4")) : "4_4");
            }
            var barLen = ((effTimeSig === "12_8") ? 12 : ((effTimeSig === "5_4") ? 10 : ((effTimeSig === "7_8") ? 7 : (((effTimeSig === "3_4") || (effTimeSig === "6_8")) ? 6 : 8))));
            var timeSigLabel = ((effTimeSig === "12_8") ? "12/8" : ((effTimeSig === "5_4") ? "5/4" : ((effTimeSig === "7_8") ? "7/8" : ((effTimeSig === "6_8") ? "6/8" : ((effTimeSig === "3_4") ? "3/4" : "4/4")))));
            var totalBars = (useCyclicRiff ? Math.max(4, truncDivV3((rawPulses + (((barLen) | 0) >> (1))), barLen)) : Math.max(4, truncDivV3(rawPulses, barLen)));
            var targetPulses = (useCyclicRiff ? (totalBars * barLen) : rawPulses);
            var mvtBudgets = z2Port.ops.splitUnity4Tap(targetPulses);
            var mSum = (((mvtBudgets[0] + mvtBudgets[1]) + mvtBudgets[2]) + mvtBudgets[3]);
            if ((mSum !== targetPulses)) {
              mvtBudgets[0] += (targetPulses - mSum);
            }
            var genSeedU32 = ((spec.generatorSeedU32 === undefined) ? 0 : ((cleanZero(Math.trunc(spec.generatorSeedU32))) >>> 0));
            var drumPocketVariant = ((genSeedU32 > 0) ? (prngPort.ops.mixU32((((genSeedU32 ^ 1103515245)) >>> 0)) & 3) : 0);
            var requestedForm = String((spec.songForm || "auto"));
            var activeFormId = (useCyclicRiff ? ((requestedForm && (requestedForm !== "auto")) ? getSongFormById(requestedForm).id : resolveAutoSongForm(((spec.genreId || (songs[0] && songs[0].genreId)) || ""), genreCfg, genSeedU32)) : "classic_l02");
            var activeFormMeta = (useCyclicRiff ? getSongFormById(activeFormId) : { "id": "classic_l02", "shortTitle": "4-Sec L02", "title": "Classic 4-Movement L02" });
            var phrases = [];
            var events = [];
            var sectionProgressions = [];
            var curPulse = 0;
            var mvtBoundaries = [];
            var hrModesUsed = [];
            var hasExplicitIx12 = ((((typeof (spec.ixCode12)) === "number") && (spec.ixCode12 >= ixPort.ops.IX1_BASE)) && (spec.ixCode12 < (ixPort.ops.IX1_BASE + ixPort.ops.IX1_SPAN)));
            var ixProfile = ixPort.ops.resolveEffectiveInterestProfile((hasExplicitIx12 ? cleanZero(Math.trunc(spec.ixCode12)) : ixPort.ops.encodeIx12(ixPort.ops.IX_PRESETS_6[0].spec)), (spec.tasteState || null));
            var writersRoomCode12 = (((((typeof (spec.writersRoomCode12)) === "number") && (spec.writersRoomCode12 >= 36864)) && (spec.writersRoomCode12 < 40960)) ? cleanZero(Math.trunc(spec.writersRoomCode12)) : 0);
            var writersPlan = null;
            var wrOps = ((useCyclicRiff && (writersRoomCode12 > 0)) ? getWritersRoomOps() : null);
            if ((wrOps && ((typeof (wrOps.runWritersRoomTournament)) === "function"))) {
              writersPlan = wrOps.runWritersRoomTournament({ "seedU32": ((spec.writersSeedU32 !== undefined) ? spec.writersSeedU32 : (genSeedU32 || 2654435769)), "mutationSaltU32": (ixProfile.mutationSaltU32 || 0), "hookBonusBps": (ixProfile.writersHookBonusBps || 0), "pocketBonusBps": (ixProfile.writersPocketBonusBps || 0), "contrastBonusBps": (ixProfile.writersContrastBonusBps || 0), "writersRoomCode12": writersRoomCode12, "genreCode29": genreCode29, "gravityCode16": gravityCode16, "barLen": barLen, "baseRiffSeed": ((customRiffSeed || ((songs[0] && songs[0].seeds) && songs[0].seeds[0])) || [7, 5]), "pocketMask8": (pocketMask8 || 181), "lockedChorusSeed": (Array.isArray(spec.lockedChorusSeed) ? spec.lockedChorusSeed : null), "lockedVerseSeed": (Array.isArray(spec.lockedVerseSeed) ? spec.lockedVerseSeed : null) });
              if ((writersPlan && writersPlan.active)) {
                pocketMask8 = writersPlan.pocketMask8;
                if ((((!spec.progLockedByUser) && (!hasCustomProg16)) && writersPlan.melodyProgIndices4)) {
                  customProgIndices4 = writersPlan.melodyProgIndices4;
                }
                if ((((!spec.progLockedByUser) && (!hasVerseProg16)) && writersPlan.verseProgIndices4)) {
                  verseProgIndices4 = writersPlan.verseProgIndices4;
                }
              }
            }
            if (useCyclicRiff) {
              var cycSecs = buildFormSectionsInBars(activeFormId, totalBars, barLen, genSeedU32);
              var lyricCursor = 0;
              var seenVerse1Section = false;
              var chorusHookMotifBars = [null, null];
              var BLUES_GRID_12 = [0, 1, 0, 0, 1, 1, 0, 0, 2, 1, 0, 2];
              var BLUES_GRID_8 = [0, 1, 0, 0, 1, 2, 0, 2];
              var BLUES_GRID_4 = [0, 1, 2, 0];
              var BLUES_GRID_2 = [2, 0];
              for (var sc = 0; sc < cycSecs.length; sc++) {
                var sec = cycSecs[sc];
                var secBars = Math.max(1, (sec.bars || truncDivV3(sec.pulses, barLen)));
                var secMask4 = ((sec.stemMask4 === undefined) ? 15 : (sec.stemMask4 & 15));
                var secMask8 = ((sec.stemMask8 !== undefined) ? (sec.stemMask8 & 255) : (((typeof (macroPort.ops.deriveSectionStemMask8)) === "function") ? macroPort.ops.deriveSectionStemMask8(sec.kind, sec.loud, secMask4) : (secMask4 | 240)));
                var nextSecMeta = (((sc + 1) < cycSecs.length) ? cycSecs[(sc + 1)] : null);
                var leadsIntoLoudChorus = Boolean(((((!sec.loud) && nextSecMeta) && nextSecMeta.loud) && ((String((nextSecMeta.kind || "")).indexOf("chorus") === 0) || (nextSecMeta.kind === "climax"))));
                var secStart = curPulse;
                var secEndTarget = (secStart + (secBars * barLen));
                var activeSongSec = songs[(sc % songs.length)];
                var baseProgSec = ((customProgSeed || activeSongSec.progSeed) || [(-27), (-17)]);
                var harmPlan = macroPort.ops.resolveSectionHarmonyPlan(baseProgSec, sec.kind, sec.loud, activeFormId, secBars, bridgeMode, genSeedU32);
                var secProgSeedC = harmPlan.progSeed;
                if ((hrModesUsed.indexOf(harmPlan.harmonicRhythmMode) < 0)) {
                  hrModesUsed.push(harmPlan.harmonicRhythmMode);
                }
                var compProgC = null;
                if ((((verseProgIndices4 && (!sec.loud)) && (sec.kind !== "bridge")) && (sec.kind !== "prechorus"))) {
                  compProgC = progPort.ops.compileCustomRomanProgression(verseProgIndices4, genreCfg.voicingMode);
                } else if (customProgIndices4) {
                  var secIdx4 = ((sec.kind === "bridge") ? [customProgIndices4[2], customProgIndices4[3], customProgIndices4[1], customProgIndices4[0]] : ((sec.kind === "prechorus") ? [customProgIndices4[1], customProgIndices4[2], customProgIndices4[0], customProgIndices4[3]] : (((((!verseProgIndices4) && sec.loud) && (sec.kind.indexOf("chorus") === 0)) && (genSeedU32 > 0)) ? [customProgIndices4[1], customProgIndices4[3], customProgIndices4[0], customProgIndices4[2]] : customProgIndices4)));
                  compProgC = progPort.ops.compileCustomRomanProgression(secIdx4, genreCfg.voicingMode);
                } else {
                  compProgC = progPort.ops.compileChordProgression(secProgSeedC, genreCfg.voicingMode);
                  var isPivotedSec = ((secProgSeedC[0] !== baseProgSec[0]) || (secProgSeedC[1] !== baseProgSec[1]));
                  var secGenreId = String(((spec.genreId || activeSongSec.genreId) || ""));
                  if ((((!spec.progLockedByUser) && isPivotedSec) && (secGenreId !== "grunge_sludge"))) {
                    var hasHarshPivot = false;
                    for (var hpi = 0; hpi < compProgC.chords.length; hpi++) {
                      var hpCh = compProgC.chords[hpi];
                      var hpRk = ((hpCh.rootNum + ":") + hpCh.rootDen);
                      if (((((((hpCh.quality === "dim") || (hpRk === "17:12")) || (hpRk === "7:5")) || (hpRk === "24:17")) || (hpRk === "15:8")) || (hpRk === "16:15"))) {
                        hasHarshPivot = true;
                        break;
                      }
                    }
                    if (hasHarshPivot) {
                      secProgSeedC = [baseProgSec[0], baseProgSec[1]];
                      compProgC = progPort.ops.compileChordProgression(secProgSeedC, genreCfg.voicingMode);
                    }
                  }
                }
                var secChords = (((sec.kind === "outro") && (compProgC.chords.length > 2)) ? compProgC.chords.slice((compProgC.chords.length - 2)) : (((sec.kind === "postchorus") && (compProgC.chords.length > 2)) ? [compProgC.chords[0], compProgC.chords[(compProgC.chords.length - 1)]] : compProgC.chords));
                var bluesPalette = ((activeFormId === "blues_12bar") ? buildBluesPalette3(genreCfg.voicingMode, compProgC.chords) : null);
                if (bluesPalette) {
                  var bGrid = ((secBars >= 12) ? BLUES_GRID_12 : ((secBars === 8) ? BLUES_GRID_8 : ((secBars === 2) ? BLUES_GRID_2 : BLUES_GRID_4)));
                  secChords = [];
                  for (var bg = 0; bg < secBars; bg++) {
                    secChords.push(bluesPalette[bGrid[(bg % bGrid.length)]]);
                  }
                }
                var summaryChords = (bluesPalette ? ((secBars === 2) ? [bluesPalette[2], bluesPalette[0]] : [bluesPalette[0], bluesPalette[1], bluesPalette[2], bluesPalette[0]]) : secChords);
                sectionProgressions.push({ "mvt": sec.mvt, "secIdx": sec.secIdx, "kind": sec.kind, "loud": sec.loud, "bars": secBars, "stemMask4": secMask4, "stemMask8": secMask8, "mvtLabel": sec.label, "progSeed": secProgSeedC, "summary": joinPropOrb(summaryChords, "roman", " \u2192 "), "chords": secChords });
                var anchorRiff = ((customRiffSeed || activeSongSec.seeds[0]) || [7, 5]);
                var bridgeRiff = (activeSongSec.seeds[1] || z2Port.ops.mul(anchorRiff, [1, 1]));
                var localBarIdx = 0;
                var _wbCap_11 = 1048576, _wbCnt_11 = 0;
                while ((curPulse < secEndTarget)) {
                  if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                  var effAllowSplitTurn = ((ixProfile.chordToneLevel === 0) ? false : ((ixProfile.chordToneLevel >= 3) ? true : harmPlan.allowSplitTurnaround));
                  var barChordPlan = macroPort.ops.pickSectionBarChordPair(secChords, localBarIdx, secBars, harmPlan.harmonicRhythmMode, effAllowSplitTurn, barLen);
                  var chObj = barChordPlan.primary;
                  var splitChObj = barChordPlan.split;
                  var nxtChObj = barChordPlan.next;
                  var enrichSeed = (((ixProfile.chordToneLevel > 0) && ((genSeedU32 > 0) || (durSec >= 45))) ? (((genSeedU32 || (((((Math.abs(baseProgSec[0]) * 2654435761) + (Math.abs(baseProgSec[1]) * 40503)) + (sc * 7919))) >>> 0))) >>> 0) : 0);
                  if ((enrichSeed > 0)) {
                    chObj = progPort.ops.enrichSectionChordStage(chObj, (splitChObj || nxtChObj), localBarIdx, secBars, sec.kind, sec.loud, genreCfg.voicingMode, enrichSeed);
                    if (splitChObj) {
                      splitChObj = progPort.ops.enrichSectionChordStage(splitChObj, nxtChObj, (localBarIdx + 1), secBars, sec.kind, sec.loud, genreCfg.voicingMode, (enrichSeed ^ 40503));
                    } else if (((((!sec.loud) && chObj) && (String((chObj.roman || "")).indexOf("sus4") >= 0)) && (barLen >= 6))) {
                      splitChObj = { "idx": chObj.idx, "pair": chObj.pair, "op": chObj.op, "roman": stripSus4Orb(chObj.roman), "quality": "maj", "rootNum": chObj.rootNum, "rootDen": chObj.rootDen, "bassRootNum": (chObj.bassRootNum || chObj.rootNum), "bassRootDen": (chObj.bassRootDen || chObj.rootDen), "minor": false, "pulses": 4, "intervals": [[1, 1], [5, 4], [3, 2]], "centsTenths": chObj.centsTenths, "label": chObj.label };
                    }
                  }
                  var secRoleSeed = anchorRiff;
                  if ((writersPlan && writersPlan.active)) {
                    if ((sec.kind === "bridge")) {
                      secRoleSeed = writersPlan.bridgeSeed;
                    } else if ((sec.kind === "prechorus")) {
                      secRoleSeed = writersPlan.prechorusSeed;
                    } else if (((sec.loud || (sec.kind.indexOf("chorus") === 0)) || (sec.kind === "climax"))) {
                      secRoleSeed = writersPlan.chorusSeed;
                    } else {
                      secRoleSeed = writersPlan.verseSeed;
                    }
                  }
                  var barSeed = (((sec.kind === "bridge") || ((sec.kind === "climax") && (!(writersPlan && writersPlan.active)))) ? clampMusicalSeedZ2(((writersPlan && writersPlan.active) ? writersPlan.bridgeSeed : bridgeRiff)) : (((sec.kind === "postchorus") && (!sec.loud)) ? clampMusicalSeedZ2(z2Port.ops.conj(secRoleSeed)) : clampMusicalSeedZ2(secRoleSeed)));
                  var barInCycle = (((secBars >= 2) && (localBarIdx === (secBars - 1))) ? 3 : (((secBars === 2) && (localBarIdx === 0)) ? 0 : (localBarIdx & 3)));
                  var barIn8 = (((secBars >= 4) && (localBarIdx === (secBars - 1))) ? 7 : (localBarIdx & 7));
                  var riffSecKind = (((sec.kind === "chorus3") || (sec.kind === "climax")) ? "chorus2" : ((sec.kind === "postchorus") ? (sec.loud ? "chorus1" : "verse2") : ((sec.kind === "prechorus") ? "verse2" : ((sec.kind === "breakdown") ? "intro" : (((sec.kind === "intro") && sec.loud) ? "chorus1" : sec.kind)))));
                  var riffBar = genrePort.ops.buildRiffBarNotes(barSeed, genreCode29, barInCycle, riffSecKind, pocketMask8, [nxtChObj.rootNum, nxtChObj.rootDen], barLen, gravityCode16, chObj, grooveMode);
                  var availP = barLen;
                  var isLastBarOfSec = (localBarIdx === (secBars - 1));
                  var isLastBarBeforeLoud = Boolean(((isLastBarOfSec && nextSecMeta) && nextSecMeta.loud));
                  var isLastBarBeforeChorus = Boolean(((leadsIntoLoudChorus && isLastBarOfSec) && (availP >= 3)));
                  if (((ixProfile.fillLevel === 0) && (!isLastBarOfSec))) {
                    riffBar.isFillBar = false;
                  }
                  var barTransMode = (fillAutoArc ? arrPort.ops.resolveSectionFillMode8((-1), sc, cycSecs.length, (isLastBarBeforeLoud || (ixProfile.fillLevel >= 3)), gxTransMode) : planTransMode);
                  var stopTimeDrop = 0;
                  var isQuietIntroSec = ((sec.kind === "intro") && (!sec.loud));
                  var effChugBuild = ((ixProfile.fillLevel === 0) ? 0 : Math.min(3, Math.max(0, (arrCfg.chugBuildLevel + ((ixProfile.fillLevel === 3) ? 1 : 0)))));
                  var arcPlan = (((!lyricTokens) && (!isQuietIntroSec)) ? arrPort.ops.apply8BarGuitarPhraseArc({ "barNotes": riffBar.notes, "barIn8": barIn8, "barLen": availP, "phraseArc8Mode": ((ixProfile.melodyHookLevel === 0) ? 3 : arrCfg.phraseArc8Mode), "chugBuildLevel": effChugBuild, "flareStyle": arrCfg.flareStyle, "isSectionEndBar": isLastBarOfSec, "leadsIntoLoud": isLastBarBeforeLoud, "chordStage": chObj, "nextChordStage": nxtChObj }) : { "barRole": "basic_a", "notes": riffBar.notes, "chugRiserSteps": [] });
                  var activeBarNotes = arcPlan.notes;
                  var isChorusSecHere = ((((sec.kind === "chorus1") || (sec.kind === "chorus2")) || (sec.kind === "chorus3")) || (sec.kind === "climax"));
                  var isHookAnchorSlot = ((isChorusSecHere && (!isLastBarOfSec)) && (((localBarIdx & 3) === 0) || ((localBarIdx & 3) === 1)));
                  if ((((!lyricTokens) && (ixProfile.arrangementLevel >= 2)) && isHookAnchorSlot)) {
                    var hookSlot = (localBarIdx & 1);
                    if ((((sec.kind === "chorus1") && (!chorusHookMotifBars[hookSlot])) && (activeBarNotes.length > 0))) {
                      var snapHook = [];
                      for (var hi = 0; hi < activeBarNotes.length; hi++) {
                        var hn = activeBarNotes[hi];
                        snapHook.push({ "relPulse": hn.relPulse, "durPulses": hn.durPulses, "off12": hn.off12, "dur12": hn.dur12, "ratio": [hn.ratio[0], hn.ratio[1]], "octaveMul": (hn.octaveMul || 1), "role": (hn.role || "hook_mem"), "gate": (hn.gate || 2), "palm": Boolean(hn.palm), "graceFromRatio": (hn.graceFromRatio ? [hn.graceFromRatio[0], hn.graceFromRatio[1]] : null), "harmonyRatio": (hn.harmonyRatio ? [hn.harmonyRatio[0], hn.harmonyRatio[1]] : null) });
                      }
                      chorusHookMotifBars[hookSlot] = snapHook;
                    } else if (((((sec.kind === "chorus2") || (sec.kind === "chorus3")) || (sec.kind === "climax")) && chorusHookMotifBars[hookSlot])) {
                      var recalled = [];
                      var savedH = chorusHookMotifBars[hookSlot];
                      for (var rhi = 0; rhi < savedH.length; rhi++) {
                        var sh = savedH[rhi];
                        var liftOct = ((((((sec.kind === "chorus3") || (sec.kind === "climax")) && (ixProfile.arrangementLevel >= 3)) && (rhi === 0)) && (!sh.palm)) ? Math.min(2, ((sh.octaveMul || 1) * 2)) : (sh.octaveMul || 1));
                        var addTwinHarm = (((((ixProfile.melodyHookLevel >= 2) && (rhi === 0)) && (!sh.palm)) && (!sh.harmonyRatio)) ? [3, 2] : (sh.harmonyRatio ? [sh.harmonyRatio[0], sh.harmonyRatio[1]] : null));
                        recalled.push({ "relPulse": sh.relPulse, "durPulses": sh.durPulses, "off12": sh.off12, "dur12": sh.dur12, "ratio": [sh.ratio[0], sh.ratio[1]], "octaveMul": liftOct, "role": "chorus_hook_recall", "gate": sh.gate, "palm": sh.palm, "graceFromRatio": (sh.graceFromRatio ? [sh.graceFromRatio[0], sh.graceFromRatio[1]] : null), "harmonyRatio": addTwinHarm });
                      }
                      activeBarNotes = recalled;
                    }
                  }
                  if (lyricTokens) {
                    var lyrBar = compileOrbitalSongPlan__buildLyricBarNotes(_ctx_compileOrbitalSongPlan, lyricTokens, lyricCursor, genreCode29, (availP - stopTimeDrop), sec.loud);
                    activeBarNotes = lyrBar.notes;
                    lyricCursor = lyrBar.nextCursor;
                  }
                  var pStartC = curPulse;
                  var phIdxC = phrases.length;
                  var halfSplitP = (((splitChObj && (!stopTimeDrop)) && (availP >= 6)) ? (((availP) | 0) >> (1)) : 0);
                  var effEndCh = ((halfSplitP > 0) ? splitChObj : chObj);
                  var chordChangesNextBar = (((nxtChObj.rootNum !== effEndCh.rootNum) || (nxtChObj.rootDen !== effEndCh.rootDen)) || (Boolean(nxtChObj.minor) !== Boolean(effEndCh.minor)));
                  var hasBarAnticipation = false;
                  var barDottedMask = ((ixProfile.rhythmLevel === 0) ? 0 : cleanZero(Math.trunc((riffBar.dottedBounceMask || 0))));
                  if (((((((ixProfile.rhythmLevel >= 3) && (!riffBar.isFillBar)) && (!stopTimeDrop)) && (bpm <= 185)) && (availP >= 8)) && ((localBarIdx & 1) === 0))) {
                    barDottedMask = (barDottedMask | 4);
                  }
                  var isVerseSecHere = ((!sec.loud) && ((sec.kind === "verse1") || (sec.kind === "verse2")));
                  var isChorusBreathHere = Boolean((((sec.loud && (!riffBar.isFillBar)) && (pulseMs >= 150)) && (((((sec.kind === "chorus1") || (sec.kind === "chorus2")) || (sec.kind === "chorus3")) || (sec.kind === "postchorus")) || (sec.kind === "climax"))));
                  var verseBar4 = (localBarIdx & 3);
                  var verseMicroGainPct = ((isVerseSecHere && (ixProfile.arrangementLevel >= 1)) ? ((verseBar4 === 0) ? 96 : ((verseBar4 === 1) ? 103 : ((verseBar4 === 2) ? 92 : 109))) : 100);
                  var barVerseArpMode = arrCfg.verseArpMode;
                  var verse2Evolved = Boolean((((sec.kind === "verse2") && seenVerse1Section) && (ixProfile.arrangementLevel >= 2)));
                  if ((sec.kind === "verse1")) {
                    seenVerse1Section = true;
                  }
                  if ((((isVerseSecHere || isChorusBreathHere) && (!lyricTokens)) && (activeBarNotes.length >= 4))) {
                    var breathedVerseNotes = [];
                    var vni = 0;
                    var _wbCap_12 = 1048576, _wbCnt_12 = 0;
                    while ((vni < activeBarNotes.length)) {
                      if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
                      var curVn = activeBarNotes[vni];
                      var nxtVn = (((vni + 1) < activeBarNotes.length) ? activeBarNotes[(vni + 1)] : null);
                      if ((((((((curVn && nxtVn) && (!curVn.palm)) && (!nxtVn.palm)) && ((curVn.durPulses || 1) === 1)) && ((nxtVn.durPulses || 1) === 1)) && ((curVn.relPulse & 1) === 0)) && (nxtVn.relPulse === (curVn.relPulse + 1)))) {
                        var heldVn = Object.create(null);
                        var vks = Object.keys(curVn);
                        for (var vki = 0; vki < vks.length; vki++) {
                          heldVn[vks[vki]] = curVn[vks[vki]];
                        }
                        heldVn.durPulses = 2;
                        heldVn.dur12 = 24;
                        heldVn.off12 = 0;
                        breathedVerseNotes.push(heldVn);
                        vni += 1;
                      } else {
                        breathedVerseNotes.push(curVn);
                      }
                      vni += 1;
                    }
                    activeBarNotes = breathedVerseNotes;
                  }
                  var wantContinuousUpperCh1 = Boolean(((!lyricTokens) && ((spec.rigMode === undefined) || (spec.rigMode === "genre_native"))));
                  var leadSecMutedInForm = ((secMask4 & 1) === 0);
                  var leadCoveredMask = 0;
                  if (((!leadSecMutedInForm) || (!wantContinuousUpperCh1))) {
                    for (var ni = 0; ni < activeBarNotes.length; ni++) {
                      var rn = activeBarNotes[ni];
                      if ((rn.relPulse >= (availP - stopTimeDrop))) {
                        break;
                      }
                      var maxNoteDur = ((availP - stopTimeDrop) - rn.relPulse);
                      if ((((halfSplitP > 0) && (rn.relPulse < halfSplitP)) && ((rn.relPulse + rn.durPulses) > halfSplitP))) {
                        maxNoteDur = (halfSplitP - rn.relPulse);
                      }
                      var noteDurP = Math.max(1, Math.min(rn.durPulses, maxNoteDur));
                      for (var covP = rn.relPulse; covP < Math.min(16, (rn.relPulse + noteDurP)); covP++) {
                        leadCoveredMask = (leadCoveredMask | (((1) | 0) << (covP)));
                      }
                      var activeBarCh = (((halfSplitP > 0) && (rn.relPulse >= halfSplitP)) ? splitChObj : chObj);
                      var rawAnticCand = Boolean(((((rn.anticipateNext && (!stopTimeDrop)) && chordChangesNextBar) && (availP >= 4)) && (rn.relPulse === (availP - 1))));
                      var anticSafe = rawAnticCand;
                      if (rawAnticCand) {
                        var anticResR = mPort.ops.resolveMelodicRatioWithGravity(rn.ratio, nxtChObj, rn.relPulse, noteDurP, Boolean(rn.palm));
                        var anticCents = mPort.ops.centsTenthsFromRatio(anticResR[0], anticResR[1]);
                        var barIvsChk = ((Array.isArray(activeBarCh.intervals) && (activeBarCh.intervals.length > 0)) ? activeBarCh.intervals : [[1, 1], [3, 2]]);
                        for (var aic = 0; aic < barIvsChk.length; aic++) {
                          var bToneF = mPort.ops.foldOctaveRatio(((activeBarCh.rootNum || 1) * barIvsChk[aic][0]), ((activeBarCh.rootDen || 1) * barIvsChk[aic][1]));
                          var bToneC = mPort.ops.centsTenthsFromRatio(bToneF[0], bToneF[1]);
                          var dBarRaw = Math.abs((anticCents - bToneC));
                          var dBar = Math.min(dBarRaw, (12000 - dBarRaw));
                          if (((dBar >= 150) && (dBar <= 1380))) {
                            anticSafe = false;
                            break;
                          }
                        }
                        if ((anticSafe && (ni > 0))) {
                          var prevRn = activeBarNotes[(ni - 1)];
                          var prevChHere = (((halfSplitP > 0) && (prevRn.relPulse >= halfSplitP)) ? splitChObj : chObj);
                          var prevResR = mPort.ops.resolveMelodicRatioWithGravity(prevRn.ratio, prevChHere, prevRn.relPulse, (prevRn.durPulses || 1), Boolean(prevRn.palm));
                          var prevCents = mPort.ops.centsTenthsFromRatio(prevResR[0], prevResR[1]);
                          var dPrevRaw = Math.abs((anticCents - prevCents));
                          var dPrev = Math.min(dPrevRaw, (12000 - dPrevRaw));
                          if (((dPrev >= 550) && (dPrev <= 1380))) {
                            anticSafe = false;
                          }
                        }
                      }
                      var isAnticHere = anticSafe;
                      if (isAnticHere) {
                        hasBarAnticipation = true;
                      }
                      var rawOff12 = (((!isAnticHere) && (rn.off12 !== undefined)) ? Math.max(0, Math.min(9, cleanZero(Math.trunc(rn.off12)))) : (((!isAnticHere) && rn.subHalf) ? 6 : 0));
                      var maxAvail12 = ((maxNoteDur * 12) - rawOff12);
                      if ((maxAvail12 < 3)) {
                        rawOff12 = 0;
                        maxAvail12 = (maxNoteDur * 12);
                      }
                      var rawDur12 = (((!isAnticHere) && (rn.dur12 !== undefined)) ? Math.max(3, Math.min(maxAvail12, cleanZero(Math.trunc(rn.dur12)))) : Math.max(3, ((noteDurP * 12) - rawOff12)));
                      if ((rawDur12 === 18)) {
                        barDottedMask = (barDottedMask | (((1) | 0) << (rn.relPulse)));
                      }
                      var noteChStage = (isAnticHere ? nxtChObj : activeBarCh);
                      var noteHarmRatio = rn.harmonyRatio;
                      if ((ixProfile.melodyHookLevel === 0)) {
                        noteHarmRatio = null;
                      }
                      events.push({ "kind": "riff_note", "mvt": sec.mvt, "secKind": sec.kind, "loud": sec.loud, "stemMask4": secMask4, "stemMask8": secMask8, "phraseIdx": phIdxC, "pulse": (pStartC + rn.relPulse), "relPulse": rn.relPulse, "durPulses": noteDurP, "off12": ((ixProfile.rhythmLevel === 0) ? 0 : rawOff12), "dur12": ((ixProfile.rhythmLevel === 0) ? (noteDurP * 12) : rawDur12), "subHalf": (((ixProfile.rhythmLevel > 0) && (rawOff12 >= 6)) ? 1 : 0), "ratio": rn.ratio, "octaveMul": (rn.octaveMul || 1), "role": rn.role, "gate": rn.gate, "palm": Boolean(rn.palm), "lyricProsody": Boolean(rn.lyricProsody), "transitionSlide": Boolean(rn.transitionSlide), "obliquePedalBend": Boolean(rn.obliquePedalBend), "pinchHarmonic": Boolean(rn.pinchHarmonic), "graceFromRatio": rn.graceFromRatio, "harmonyRatio": noteHarmRatio, "pair": barSeed, "chordStage": noteChStage, "nextChordStage": nxtChObj, "terminal": (activeSongSec.terminal || "T1") });
                    }
                  }
                  if (((wantContinuousUpperCh1 && ((availP - stopTimeDrop) >= 1)) && (sec.kind !== "bridge"))) {
                    var upperFillNotes = arrPort.ops.buildUpperNeckLeadFillNotes({ "chordStage": chObj, "splitChordStage": splitChObj, "halfSplitP": halfSplitP, "availPulses": Math.max(1, (availP - stopTimeDrop)), "coveredMask": leadCoveredMask, "barIdx": phIdxC, "secKind": sec.kind, "isLoud": Boolean(sec.loud), "forceFullBar": leadSecMutedInForm, "seedU32": (genSeedU32 || 2654435769) });
                    for (var ufi = 0; ufi < upperFillNotes.length; ufi++) {
                      var uf = upperFillNotes[ufi];
                      var ufCh = (((halfSplitP > 0) && (uf.relPulse >= halfSplitP)) ? splitChObj : chObj);
                      events.push({ "kind": "riff_note", "mvt": sec.mvt, "secKind": sec.kind, "loud": sec.loud, "stemMask4": (secMask4 | 1), "stemMask8": (secMask8 | 1), "phraseIdx": phIdxC, "pulse": (pStartC + uf.relPulse), "relPulse": uf.relPulse, "durPulses": uf.durPulses, "off12": 0, "dur12": (uf.durPulses * 12), "subHalf": 0, "ratio": uf.ratio, "octaveMul": (uf.octaveMul || 2), "upperChordRatios": uf.upperChordRatios, "ch1TuckGainPct": uf.ch1TuckGainPct, "role": uf.role, "gate": (uf.gate || 0), "palm": false, "lyricProsody": false, "pair": barSeed, "chordStage": ufCh, "nextChordStage": nxtChObj, "terminal": (activeSongSec.terminal || "T1") });
                    }
                  }
                  if ((((((((((!lyricTokens) && (sec.kind === "verse1")) && (!sec.loud)) && ((secMask4 & 1) === 0)) && ((secMask4 & 2) !== 0)) && (ixProfile.arrangementLevel >= 2)) && (ixProfile.chordToneLevel >= 2)) && (verseBar4 === 1)) && ((availP - stopTimeDrop) >= 6))) {
                    var g2AnsPulse = (availP - 2);
                    var g2AnsCh = (((halfSplitP > 0) && (g2AnsPulse >= halfSplitP)) ? splitChObj : chObj);
                    var g2RootRatio = mPort.ops.foldOctaveRatio((g2AnsCh.rootNum || 1), (g2AnsCh.rootDen || 1));
                    events.push({ "kind": "riff_note", "mvt": sec.mvt, "secKind": sec.kind, "loud": false, "stemMask4": 15, "stemMask8": 31, "overdubChannel": 5, "g2VerseAnswer": true, "phraseIdx": phIdxC, "pulse": (pStartC + g2AnsPulse), "relPulse": g2AnsPulse, "durPulses": 2, "off12": 0, "dur12": 24, "subHalf": 0, "ratio": g2RootRatio, "octaveMul": 2, "role": "verse_g2_dyad_answer", "gate": 2, "palm": false, "lyricProsody": false, "pair": barSeed, "chordStage": g2AnsCh, "nextChordStage": nxtChObj, "terminal": (activeSongSec.terminal || "T1") });
                  }
                  var mainPadDurP = ((halfSplitP > 0) ? halfSplitP : Math.max(2, ((availP - stopTimeDrop) - (hasBarAnticipation ? 1 : 0))));
                  events.push({ "kind": "chord_pad", "mvt": sec.mvt, "secKind": sec.kind, "loud": sec.loud, "stemMask4": secMask4, "stemMask8": secMask8, "isFillBar": ((halfSplitP > 0) ? false : riffBar.isFillBar), "isSectionEndBar": ((halfSplitP > 0) ? false : isLastBarOfSec), "leadsIntoLoud": ((halfSplitP > 0) ? false : isLastBarBeforeLoud), "transitionMode": barTransMode, "barIn8": barIn8, "guitarBarRole": arcPlan.barRole, "chugRiserSteps": ((halfSplitP > 0) ? [] : arcPlan.chugRiserSteps), "verseArpMode": barVerseArpMode, "verseMicroGainPct": verseMicroGainPct, "verse2Evolved": verse2Evolved, "psiBassWalk": Boolean(((verse2Evolved || (verseBar4 === 3)) && (ixProfile.rhythmLevel >= 2))), "grooveMode": (riffBar.grooveMode || grooveMode), "l02AccentMask": cleanZero(Math.trunc((riffBar.l02AccentMask || 0))), "l02ChugMask": cleanZero(Math.trunc((riffBar.l02ChugMask || 0))), "dottedBounceMask": barDottedMask, "stopTimeDrop": ((halfSplitP > 0) ? 0 : (stopTimeDrop || (hasBarAnticipation ? 1 : 0))), "chordChangesNextBar": ((halfSplitP > 0) ? true : chordChangesNextBar), "phraseIdx": phIdxC, "pulse": pStartC, "durPulses": mainPadDurP, "chordStage": chObj, "nextChordStage": ((halfSplitP > 0) ? splitChObj : nxtChObj) });
                  if ((halfSplitP > 0)) {
                    var secondHalfDurP = Math.max(1, ((availP - halfSplitP) - (hasBarAnticipation ? 1 : 0)));
                    events.push({ "kind": "chord_pad", "mvt": sec.mvt, "secKind": sec.kind, "loud": sec.loud, "stemMask4": secMask4, "stemMask8": secMask8, "isFillBar": riffBar.isFillBar, "isSectionEndBar": isLastBarOfSec, "leadsIntoLoud": isLastBarBeforeLoud, "transitionMode": barTransMode, "barIn8": barIn8, "guitarBarRole": arcPlan.barRole, "chugRiserSteps": [], "verseArpMode": barVerseArpMode, "verseMicroGainPct": verseMicroGainPct, "verse2Evolved": verse2Evolved, "psiBassWalk": Boolean(((verse2Evolved || (verseBar4 === 3)) && (ixProfile.rhythmLevel >= 2))), "grooveMode": (riffBar.grooveMode || grooveMode), "l02AccentMask": cleanZero(Math.trunc((((riffBar.l02AccentMask) >>> 0) >>> (halfSplitP)))), "l02ChugMask": cleanZero(Math.trunc((((riffBar.l02ChugMask) >>> 0) >>> (halfSplitP)))), "dottedBounceMask": cleanZero(Math.trunc((((barDottedMask) >>> 0) >>> (halfSplitP)))), "stopTimeDrop": (hasBarAnticipation ? 1 : 0), "chordChangesNextBar": chordChangesNextBar, "phraseIdx": phIdxC, "pulse": (pStartC + halfSplitP), "durPulses": secondHalfDurP, "chordStage": splitChObj, "nextChordStage": nxtChObj });
                  }
                  if (hasBarAnticipation) {
                    events.push({ "kind": "chord_pad", "mvt": sec.mvt, "secKind": sec.kind, "loud": sec.loud, "stemMask4": secMask4, "stemMask8": secMask8, "isFillBar": false, "stopTimeDrop": 0, "phraseIdx": phIdxC, "pulse": ((pStartC + availP) - 1), "durPulses": 1, "chordStage": nxtChObj, "nextChordStage": nxtChObj });
                  }
                  var FILL_DIR_TAGS_8 = ["Tick-3 Fill !", "Psi_d Swell !", "AMMANN 3:2 !", "L01 Accel !", "Chug Build !", "Pick-Scrape !", "Linear 3x !", "Fdbk Bloom !"];
                  var orbInfo = mPort.ops.encodeOrbit53(barSeed[0], barSeed[1]);
                  phrases.push({ "idx": (phIdxC + 1), "mvt": sec.mvt, "secKind": sec.kind, "loud": sec.loud, "stemMask4": secMask4, "stemMask8": secMask8, "isFillBar": riffBar.isFillBar, "isSectionEndBar": isLastBarOfSec, "leadsIntoLoud": isLastBarBeforeLoud, "transitionMode": barTransMode, "barIn8": barIn8, "guitarBarRole": arcPlan.barRole, "grooveMode": (riffBar.grooveMode || grooveMode), "l02AccentMask": cleanZero(Math.trunc((riffBar.l02AccentMask || 0))), "l02ChugMask": cleanZero(Math.trunc((riffBar.l02ChugMask || 0))), "twinSeed": (riffBar.twinSeed || null), "stopTimeDrop": stopTimeDrop, "mvtLabel": sec.label, "seed": barSeed, "dir": (riffBar.isFillBar ? (FILL_DIR_TAGS_8[(barTransMode & 7)] || "Tick-3 Fill !") : ((arcPlan.barRole === "flare_ap") ? "A' Flare *" : ((arcPlan.barRole === "tie_b1") ? "Bar-4 Tie ->" : ((grooveMode === "iso_lrad_counter") ? ((barInCycle === 1) ? "Iso-L_rad \u03a8 \u2191" : "Iso-L_rad \u03a6 \u2225") : (((grooveMode === "l02_hybrid") || (grooveMode === "l02_raw_walk")) ? ((barInCycle === 1) ? "\u03a8_d L_rad \u2191" : "\u03a6_s L_rad \u2193") : ((barInCycle === 1) ? "\u03a8_d Ans \u2191" : "\u03a6_s Riff \u2193")))))), "crcV2": orbInfo.crcV2, "dSnap": orbInfo.dSnap, "lRad": orbInfo.lRad, "startPulse": pStartC, "pulses": availP, "chordRoman": chObj.roman, "chordLabel": chObj.label, "chordStage": chObj, "bassLabel": (((((chObj.roman + " (") + chObj.rootNum) + ":") + chObj.rootDen) + ")"), "tapeStr": orbInfo.formatted, "songMeta": activeSongSec });
                  curPulse += availP;
                  localBarIdx += 1;
                }
                mvtBoundaries.push({ "mvt": sec.mvt, "secIdx": sec.secIdx, "kind": sec.kind, "loud": sec.loud, "bars": secBars, "stemMask4": secMask4, "stemMask8": secMask8, "color": sec.color, "label": sec.label, "progSummary": sectionProgressions[sc].summary, "startPulse": secStart, "endPulse": curPulse });
              }
            } else {
              var mvtNames = ["I. (2,-1)\\ Verse", "II. (-4,3)? Chorus", "III. (10,-7)? Bridge", "IV. (-7,5)% Coda"];
              if ((targetPulses >= 16)) {
                var mCurSum = 0;
                for (var mi = 0; mi < 4; mi++) {
                  if ((mvtBudgets[mi] < 4)) {
                    mvtBudgets[mi] = 4;
                  }
                  mCurSum += mvtBudgets[mi];
                }
                var _wbCap_13 = 1048576, _wbCnt_13 = 0;
                while ((mCurSum > targetPulses)) {
                  if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                  var mBest = (-1);
                  var mMax = 4;
                  for (var mj = 0; mj < 4; mj++) {
                    if ((mvtBudgets[mj] > mMax)) {
                      mMax = mvtBudgets[mj];
                      mBest = mj;
                    }
                  }
                  if ((mBest < 0)) {
                    break;
                  }
                  mvtBudgets[mBest] -= 1;
                  mCurSum -= 1;
                }
                var _wbCap_14 = 1048576, _wbCnt_14 = 0;
                while ((mCurSum < targetPulses)) {
                  if (++_wbCnt_14 > _wbCap_14) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_14); }
                  mvtBudgets[0] += 1;
                  mCurSum += 1;
                }
              }
              for (var mvt = 0; mvt < 4; mvt++) {
                var budget = Math.max(1, mvtBudgets[mvt]);
                var mvtStart = curPulse;
                var mvtEndTarget = (mvtStart + budget);
                var localPhraseIdx = 0;
                var activeSongForMvt = songs[(mvt % songs.length)];
                var baseProg = ((customProgSeed || activeSongForMvt.progSeed) || [(-3), 10]);
                var secProgSeed = transformSectionProgSeedZ2(baseProg, mvt, bridgeMode);
                var compiledProg = progPort.ops.compileChordProgression(secProgSeed, 0);
                var isPivotedClassic = ((secProgSeed[0] !== baseProg[0]) || (secProgSeed[1] !== baseProg[1]));
                var mvtGenreId = String(((spec.genreId || activeSongForMvt.genreId) || ""));
                if ((((!spec.progLockedByUser) && isPivotedClassic) && (mvtGenreId !== "grunge_sludge"))) {
                  var hasHarshClassic = false;
                  for (var hci = 0; hci < compiledProg.chords.length; hci++) {
                    var hcCh = compiledProg.chords[hci];
                    var hcRk = ((hcCh.rootNum + ":") + hcCh.rootDen);
                    if (((((((hcCh.quality === "dim") || (hcRk === "17:12")) || (hcRk === "7:5")) || (hcRk === "24:17")) || (hcRk === "15:8")) || (hcRk === "16:15"))) {
                      hasHarshClassic = true;
                      break;
                    }
                  }
                  if (hasHarshClassic) {
                    secProgSeed = [baseProg[0], baseProg[1]];
                    compiledProg = progPort.ops.compileChordProgression(secProgSeed, 0);
                  }
                }
                var mvtChords = (((mvt === 3) && (compiledProg.chords.length > 3)) ? compiledProg.chords.slice((compiledProg.chords.length - 3)) : compiledProg.chords);
                sectionProgressions.push({ "mvt": mvt, "mvtLabel": mvtNames[mvt], "progSeed": secProgSeed, "summary": joinPropOrb(mvtChords, "roman", " \u2192 "), "chords": mvtChords });
                var primaryMotif = ((customRiffSeed || activeSongForMvt.seeds[0]) || [7, 5]);
                var answerMotif = (activeSongForMvt.seeds[1] || [5, 4]);
                var _wbCap_15 = 1048576, _wbCnt_15 = 0;
                while ((curPulse < mvtEndTarget)) {
                  if (++_wbCnt_15 > _wbCap_15) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_15); }
                  var chordObj = mvtChords[(localPhraseIdx % mvtChords.length)];
                  var nextChordObj = mvtChords[((localPhraseIdx + 1) % mvtChords.length)];
                  var baseMotif = (((localPhraseIdx & 1) === 0) ? primaryMotif : answerMotif);
                  var seedPair = applyMovementAlgebraZ2(baseMotif, mvt, localPhraseIdx, bridgeMode);
                  var syr = mPort.ops.encodeOrbit53(seedPair[0], seedPair[1]);
                  var reverseDir = ((mvt === 2) ? true : ((localPhraseIdx & 1) === 1));
                  var orderedStates = [];
                  if (reverseDir) {
                    for (var rs = (syr.states.length - 1); rs >= 0; rs--) {
                      orderedStates.push(syr.states[rs]);
                    }
                  } else {
                    for (var fs = 0; fs < syr.states.length; fs++) {
                      orderedStates.push(syr.states[fs]);
                    }
                  }
                  var pStart = curPulse;
                  var phraseIdxNum = phrases.length;
                  for (var stI = 0; stI < orderedStates.length; stI++) {
                    if ((curPulse >= mvtEndTarget)) {
                      break;
                    }
                    var stObj = orderedStates[stI];
                    var pw = Math.min(mPort.ops.gatePulseWeight(stObj.op, useLrad), (mvtEndTarget - curPulse));
                    var isLastInPhrase = ((stI === (orderedStates.length - 1)) || ((curPulse + pw) >= mvtEndTarget));
                    events.push({ "kind": "lead", "mvt": mvt, "phraseIdx": phraseIdxNum, "pulse": curPulse, "durPulses": pw, "op": stObj.op, "pair": [stObj.pair[0], stObj.pair[1]], "chordStage": chordObj, "nextChordStage": nextChordObj, "bassRatio": [chordObj.rootNum, (chordObj.rootDen * 2)], "isPhraseHead": (stI === 0), "isPhraseTail": isLastInPhrase, "terminal": activeSongForMvt.terminal });
                    curPulse += pw;
                  }
                  var phrasePulses = (curPulse - pStart);
                  events.push({ "kind": "chord_pad", "mvt": mvt, "phraseIdx": phraseIdxNum, "pulse": pStart, "durPulses": Math.max(2, phrasePulses), "chordStage": chordObj, "nextChordStage": nextChordObj });
                  phrases.push({ "idx": (phraseIdxNum + 1), "mvt": mvt, "mvtLabel": mvtNames[mvt], "seed": seedPair, "dir": (reverseDir ? "\u03a8_d \u2191" : "\u03a6_s \u2193"), "crcV2": syr.crcV2, "dSnap": syr.dSnap, "lRad": syr.lRad, "startPulse": pStart, "pulses": phrasePulses, "chordRoman": chordObj.roman, "chordLabel": chordObj.label, "chordStage": chordObj, "bassLabel": (((((chordObj.roman + " (") + chordObj.rootNum) + ":") + chordObj.rootDen) + ")"), "tapeStr": syr.formatted, "songMeta": activeSongForMvt });
                  localPhraseIdx += 1;
                }
                mvtBoundaries.push({ "mvt": mvt, "label": mvtNames[mvt], "progSummary": sectionProgressions[mvt].summary, "startPulse": mvtStart, "endPulse": curPulse });
              }
            }
            var homeProgFinal = progPort.ops.compileChordProgression(((customProgSeed || songs[(songs.length - 1)].progSeed) || [(-3), 10]), (genreCfg ? genreCfg.voicingMode : 0));
            var finalTonicStage = homeProgFinal.chords[(homeProgFinal.chords.length - 1)];
            var lastTerm = (songs[(songs.length - 1)].terminal || "T1");
            events.push({ "kind": "finale", "mvt": 3, "loud": Boolean(useCyclicRiff), "phraseIdx": Math.max(0, (phrases.length - 1)), "pulse": curPulse, "durPulses": 4, "op": 7, "pair": [0, 0], "chordStage": finalTonicStage, "bassRatio": [1, 2], "isPhraseHead": true, "terminal": lastTerm });
            var totalPulsesActual = (curPulse + 4);
            var homeSeed = ((customProgSeed || songs[0].progSeed) || [(-3), 10]);
            var zLines = [(((((((((((((((((((("[ _ (" + phrases.length) + ",") + totalPulsesActual) + ") * (") + bpm) + ",") + genreCode29) + ") : (2,-1)\\ == (") + mvtBudgets[0]) + ",") + mvtBudgets[1]) + ") & (-7,5)% == (") + mvtBudgets[2]) + ",") + mvtBudgets[3]) + ") => # @ (") + homeSeed[0]) + ",") + homeSeed[1]) + ") ]")];
            var pChunk = [];
            for (var pi = 0; pi < phrases.length; pi++) {
              var ph = phrases[pi];
              var dSym = (ph.isFillBar ? "!" : ((ph.dir.indexOf("\u2191") >= 0) ? "^" : ">"));
              pChunk.push((((((dSym + "(") + ph.seed[0]) + ",") + ph.seed[1]) + ")"));
              if (((pChunk.length === 6) || (pi === (phrases.length - 1)))) {
                var g1 = pChunk.slice(0, 3).join(" -> ");
                var g2 = pChunk.slice(3).join(" -> ");
                var body = (g2 ? ((g1 + " : ") + g2) : g1);
                zLines.push((("[ " + body) + ((pi === (phrases.length - 1)) ? " : -> # @ (0,0) . ]" : " -> \\ $ (0,0) ]")));
                pChunk = [];
              }
            }
            var leadSong = songs[0];
            var titleStr = ((songs.length === 1) ? leadSong.title : (("Chained Suite (" + joinPropOrb(songs, "num", " \u2192 ")) + ")"));
            var compiledPlan = { "title": titleStr, "songs": songs, "bpm": bpm, "pulseMs": pulseMs, "barLen": barLen, "timeSig": effTimeSig, "timeSigLabel": timeSigLabel, "totalBars": totalBars, "songForm": activeFormId, "songFormTitle": activeFormMeta.shortTitle, "generatorSeedU32": genSeedU32, "drumPocketVariant": drumPocketVariant, "harmonicRhythmSummary": ((hrModesUsed.length > 0) ? hrModesUsed.join("+") : "driving_1bar"), "targetPulses": targetPulses, "totalPulses": totalPulsesActual, "genreCode29": genreCode29, "gravityCode16": gravityCode16, "producerCode12": producerCode12, "arrangerCode12": arrangerCode12, "writersRoomCode12": writersRoomCode12, "writersRoom": writersPlan, "ixCode12": ixProfile.effectiveCode, "ixHex": ixProfile.effectiveHex, "ixProfile": ixProfile, "verseArpMode": arrCfg.verseArpMode, "phraseArc8Mode": arrCfg.phraseArc8Mode, "fillExplicit": fillExplicit, "genreId": String(((spec.genreId || (songs[0] && songs[0].genreId)) || "")), "transitionMode": planTransMode, "grooveMode": grooveMode, "useCyclicRiff": useCyclicRiff, "mvtBudgets": mvtBudgets, "mvtBoundaries": mvtBoundaries, "sectionProgressions": sectionProgressions, "homeProgSummary": (sectionProgressions[0] ? sectionProgressions[0].summary : "vi \u2192 IV \u2192 V \u2192 i"), "phrases": phrases, "events": events, "z12Packet": zLines.join("\n") };
            var baselineCode12 = (((((typeof (spec.baselineCode12)) === "number") && (spec.baselineCode12 >= 24576)) && (spec.baselineCode12 < 28672)) ? cleanZero(Math.trunc(spec.baselineCode12)) : bxPort.ops.encodeBx12(bxPort.ops.BASELINE_PRESETS_6[0].spec));
            var bxDecPlan = bxPort.ops.decodeBx12(baselineCode12);
            var producedPlan = prodPort.ops.produceSongPlan(compiledPlan, producerCode12, genreCode29);
            var stabilizedPlan = interestPort.ops.stabilizeSongInterest(producedPlan, baselineCode12, ((spec.generatorSeedU32 || 2654435769) ^ (ixProfile.mutationSaltU32 || 0)), ((hasExplicitIx12 || (spec.tasteState && (spec.tasteState.voteCount > 0))) ? ixProfile.effectiveCode : undefined));
            if (((useCyclicRiff && Array.isArray(stabilizedPlan.phrases)) && (stabilizedPlan.phrases.length > 0))) {
              var orbitSeed = ((customRiffSeed || ((songs[0] && songs[0].seeds) && songs[0].seeds[0])) || [17, 12]);
              var effOrbitSeedU32 = ((genSeedU32 > 0) ? genSeedU32 : ((durSec >= 45) ? ((((((Math.abs(orbitSeed[0]) * 2246822519) + (Math.abs(orbitSeed[1]) * 3266489917)) + (totalBars * 40503))) >>> 0) || 2654435769) : 0));
              var bandOrbit = bandPort.ops.compileSongTensionOrbit(stabilizedPlan.phrases, orbitSeed, stabilizedPlan.genreId, bxDecPlan.chorusCymbalEnergy, effOrbitSeedU32, stabilizedPlan.songForm);
              stabilizedPlan.bandOrbit = bandOrbit;
              var outroArchPlan = "unison_ritard_stabs";
              var introArchPlan = "lone_motif_flam_slam";
              var finalOutroBarIdx = (-1);
              var finalOutroStage = "none";
              var finalOutroPulses = null;
              for (var boi = 0; boi < bandOrbit.length; boi++) {
                var bo = bandOrbit[boi];
                var phTarget = stabilizedPlan.phrases[boi];
                if (((!bo) || (!phTarget))) {
                  continue;
                }
                if (bo.outroArchetype) {
                  outroArchPlan = bo.outroArchetype;
                }
                if (bo.introArchetype) {
                  introArchPlan = bo.introArchetype;
                }
                phTarget.timeSig = effTimeSig;
                phTarget.lRadOrbit = bo.lRad;
                phTarget.preloadOrbitBps = bo.preloadBps;
                phTarget.guitar2Mode = bo.guitar2Mode;
                phTarget.crashRideMode = bo.crashRideMode;
                phTarget.introArchetype = (bo.introArchetype || introArchPlan);
                phTarget.introStage = (bo.introStage || "none");
                if (((phTarget.secKind === "intro") && (bo.introStemMask4 > 0))) {
                  phTarget.stemMask4 = bo.introStemMask4;
                  phTarget.stemMask8 = ((bo.introStemMask8 > 0) ? bo.introStemMask8 : ((bo.introStemMask4 & 15) | ((bo.introStemMask4 & 2) ? 16 : 0)));
                  if ((((bo.introStage === "lone_motif_flam_slam") || (bo.introStage === "cello_noir_swell")) || (bo.introStage === "clean_palm_pluck_pickup"))) {
                    phTarget.loud = false;
                  } else if ((bo.introStage === "octave_dyad_halftime_drop")) {
                    phTarget.loud = (bo.introStemMask4 === 15);
                  }
                }
                phTarget.outroArchetype = (bo.outroArchetype || outroArchPlan);
                phTarget.outroStage = bo.outroStage;
                phTarget.outroStabPulses = bo.outroStabPulses;
                phTarget.bypassKeysLfoChorus = bo.bypassKeysLfoChorus;
                phTarget.phaserSectionEligible = bo.phaserSectionEligible;
                if ((((((bo.outroStage === "quiet_clean_deconstruct") || (bo.outroStage === "chamber_cello_fade")) || (bo.outroStage === "organ_tube_letring")) || (bo.outroStage === "bass_groove_stripdown")) || (bo.outroStage === "pedal_drone_fade"))) {
                  phTarget.loud = false;
                  if ((bo.outroStage === "chamber_cello_fade")) {
                    phTarget.stemMask4 = 3;
                    phTarget.stemMask8 = 19;
                  } else if ((bo.outroStage === "bass_groove_stripdown")) {
                    phTarget.stemMask4 = 12;
                    phTarget.stemMask8 = 12;
                  }
                }
                if ((phTarget.secKind === "outro")) {
                  finalOutroBarIdx = boi;
                  finalOutroStage = bo.outroStage;
                  if ((bo.outroStage === "unison_ritard_stabs")) {
                    finalOutroPulses = (bo.outroStabPulses || bandPort.ops.getOutroUnisonStabPulses(phTarget.pulses, effTimeSig));
                    phTarget.outroStabPulses = finalOutroPulses;
                  } else if ((bo.outroStage === "descending_cadence_walk")) {
                    finalOutroPulses = (bo.outroStabPulses || bandPort.ops.getOutroWalkdownPulses(phTarget.pulses, effTimeSig));
                    phTarget.outroStabPulses = finalOutroPulses;
                  } else if ((bo.outroStage === "riff_breakdown_choke")) {
                    finalOutroPulses = bo.outroStabPulses;
                  }
                }
              }
              stabilizedPlan.outroArchetype = outroArchPlan;
              stabilizedPlan.introArchetype = introArchPlan;
              for (var evi = 0; evi < stabilizedPlan.events.length; evi++) {
                var evP = stabilizedPlan.events[evi];
                if ((evP.kind === "finale")) {
                  evP.outroArchetype = outroArchPlan;
                } else if ((((evP.phraseIdx !== undefined) && stabilizedPlan.phrases[evP.phraseIdx]) && bandOrbit[evP.phraseIdx])) {
                  var phSync = stabilizedPlan.phrases[evP.phraseIdx];
                  var boEv = bandOrbit[evP.phraseIdx];
                  if ((!evP.g2VerseAnswer)) {
                    var isUpperFillSync = Boolean(((evP.role === "upper_neck_arp") || (evP.role === "upper_neck_chord")));
                    var syncMask4 = (isUpperFillSync ? (phSync.stemMask4 | 1) : phSync.stemMask4);
                    var syncBase8 = ((phSync.stemMask8 !== undefined) ? phSync.stemMask8 : ((phSync.stemMask4 & 15) | 240));
                    evP.stemMask4 = syncMask4;
                    evP.stemMask8 = (isUpperFillSync ? (syncBase8 | 1) : syncBase8);
                  }
                  evP.loud = phSync.loud;
                  if ((evP.kind === "chord_pad")) {
                    evP.guitar2Mode = boEv.guitar2Mode;
                    evP.introStage = (phSync.introStage || "none");
                    evP.outroArchetype = (boEv.outroArchetype || outroArchPlan);
                    evP.outroStage = boEv.outroStage;
                    evP.outroStabPulses = phSync.outroStabPulses;
                    evP.bypassKeysLfoChorus = boEv.bypassKeysLfoChorus;
                  } else if ((((evP.kind === "riff_note") && (phSync.introStage === "octave_dyad_halftime_drop")) && (!phSync.loud))) {
                    evP.octaveMul = 2;
                    evP.palm = false;
                  }
                }
              }
              if (((finalOutroBarIdx >= 0) && (!lyricTokens))) {
                var finPh = stabilizedPlan.phrases[finalOutroBarIdx];
                var keptEvents = [];
                for (var ke = 0; ke < stabilizedPlan.events.length; ke++) {
                  var candEv = stabilizedPlan.events[ke];
                  if (((candEv.kind === "riff_note") && (candEv.phraseIdx === finalOutroBarIdx))) {
                    continue;
                  }
                  if ((((candEv.kind === "riff_note") && stabilizedPlan.phrases[candEv.phraseIdx]) && (((stabilizedPlan.phrases[candEv.phraseIdx].outroStage === "quiet_clean_deconstruct") || (stabilizedPlan.phrases[candEv.phraseIdx].outroStage === "chamber_cello_fade")) || (stabilizedPlan.phrases[candEv.phraseIdx].outroStage === "organ_tube_letring")))) {
                    candEv.loud = false;
                    candEv.palm = false;
                  }
                  keptEvents.push(candEv);
                }
                var finMask8 = ((finPh.stemMask8 !== undefined) ? (finPh.stemMask8 & 255) : ((finPh.stemMask4 & 15) | 240));
                if (((finalOutroStage === "unison_ritard_stabs") && Array.isArray(finalOutroPulses))) {
                  var stabRatios = [[1, 1], [3, 2], [1, 1], [1, 1]];
                  for (var usi = 0; usi < finalOutroPulses.length; usi++) {
                    var usp = finalOutroPulses[usi];
                    if ((usp >= finPh.pulses)) {
                      continue;
                    }
                    var nxtUsp = (((usi + 1) < finalOutroPulses.length) ? finalOutroPulses[(usi + 1)] : finPh.pulses);
                    keptEvents.push({ "kind": "riff_note", "mvt": finPh.mvt, "secKind": "outro", "loud": true, "stemMask4": finPh.stemMask4, "stemMask8": finMask8, "phraseIdx": finalOutroBarIdx, "pulse": (finPh.startPulse + usp), "relPulse": usp, "durPulses": Math.max(1, Math.min(2, (nxtUsp - usp))), "ratio": stabRatios[(usi % stabRatios.length)], "octaveMul": 1, "role": "outro_unison_stab", "gate": 2, "palm": false, "pair": finPh.seed, "chordStage": finPh.chordStage, "nextChordStage": finPh.chordStage, "terminal": "T1" });
                  }
                } else if ((finalOutroStage === "riff_breakdown_choke")) {
                  var chkOut = bandPort.ops.getOutroChugChokePulses(finPh.pulses);
                  for (var chi = 0; chi < chkOut.chugs.length; chi++) {
                    var chP = chkOut.chugs[chi];
                    if ((chP >= finPh.pulses)) {
                      continue;
                    }
                    keptEvents.push({ "kind": "riff_note", "mvt": finPh.mvt, "secKind": "outro", "loud": true, "stemMask4": finPh.stemMask4, "stemMask8": finMask8, "phraseIdx": finalOutroBarIdx, "pulse": (finPh.startPulse + chP), "relPulse": chP, "durPulses": 1, "ratio": [1, 1], "octaveMul": 1, "role": "outro_chug_choke", "gate": 1, "palm": true, "chugRiserStep": (4 + chi), "pair": finPh.seed, "chordStage": finPh.chordStage, "nextChordStage": finPh.chordStage, "terminal": "T1" });
                  }
                  if ((chkOut.chokePulse < finPh.pulses)) {
                    keptEvents.push({ "kind": "riff_note", "mvt": finPh.mvt, "secKind": "outro", "loud": true, "stemMask4": finPh.stemMask4, "stemMask8": finMask8, "phraseIdx": finalOutroBarIdx, "pulse": (finPh.startPulse + chkOut.chokePulse), "relPulse": chkOut.chokePulse, "durPulses": 1, "ratio": [3, 2], "octaveMul": 1, "role": "outro_choke_slam", "gate": 2, "palm": false, "pair": finPh.seed, "chordStage": finPh.chordStage, "nextChordStage": finPh.chordStage, "terminal": "T1" });
                  }
                } else if (((finalOutroStage === "descending_cadence_walk") && Array.isArray(finalOutroPulses))) {
                  var isMinFin = Boolean((finPh.chordStage && finPh.chordStage.minor));
                  var walkRatios = [(isMinFin ? [8, 5] : [3, 2]), [4, 3], [9, 8], [1, 1]];
                  for (var wki = 0; wki < finalOutroPulses.length; wki++) {
                    var wkp = finalOutroPulses[wki];
                    if ((wkp >= finPh.pulses)) {
                      continue;
                    }
                    var nxtWkp = (((wki + 1) < finalOutroPulses.length) ? finalOutroPulses[(wki + 1)] : finPh.pulses);
                    keptEvents.push({ "kind": "riff_note", "mvt": finPh.mvt, "secKind": "outro", "loud": true, "stemMask4": finPh.stemMask4, "stemMask8": finMask8, "phraseIdx": finalOutroBarIdx, "pulse": (finPh.startPulse + wkp), "relPulse": wkp, "durPulses": Math.max(1, Math.min(2, (nxtWkp - wkp))), "ratio": walkRatios[Math.min((walkRatios.length - 1), wki)], "octaveMul": 1, "role": "outro_cadence_walk", "gate": 2, "palm": false, "pair": finPh.seed, "chordStage": finPh.chordStage, "nextChordStage": finPh.chordStage, "terminal": "T1" });
                  }
                } else if ((((finalOutroStage === "quiet_clean_deconstruct") || (finalOutroStage === "chamber_cello_fade")) || (finalOutroStage === "organ_tube_letring"))) {
                  var halfOutP = Math.max(2, cleanZero(Math.trunc((finPh.pulses) / 2)));
                  keptEvents.push({ "kind": "riff_note", "mvt": finPh.mvt, "secKind": "outro", "loud": false, "stemMask4": finPh.stemMask4, "stemMask8": finMask8, "phraseIdx": finalOutroBarIdx, "pulse": finPh.startPulse, "relPulse": 0, "durPulses": halfOutP, "ratio": [3, 2], "octaveMul": 2, "role": "outro_clean_bell", "gate": 1, "palm": false, "pair": finPh.seed, "chordStage": finPh.chordStage, "nextChordStage": finPh.chordStage, "terminal": "T1" });
                  if ((halfOutP < finPh.pulses)) {
                    keptEvents.push({ "kind": "riff_note", "mvt": finPh.mvt, "secKind": "outro", "loud": false, "stemMask4": finPh.stemMask4, "stemMask8": finMask8, "phraseIdx": finalOutroBarIdx, "pulse": (finPh.startPulse + halfOutP), "relPulse": halfOutP, "durPulses": (finPh.pulses - halfOutP), "ratio": [1, 1], "octaveMul": 2, "role": "outro_clean_bell", "gate": 1, "palm": false, "pair": finPh.seed, "chordStage": finPh.chordStage, "nextChordStage": finPh.chordStage, "terminal": "T1" });
                  }
                } else if ((finalOutroStage === "pedal_drone_fade")) {
                  keptEvents.push({ "kind": "riff_note", "mvt": finPh.mvt, "secKind": "outro", "loud": false, "stemMask4": finPh.stemMask4, "stemMask8": finMask8, "phraseIdx": finalOutroBarIdx, "pulse": finPh.startPulse, "relPulse": 0, "durPulses": finPh.pulses, "ratio": [1, 1], "octaveMul": 2, "role": "outro_drone_bloom", "gate": 2, "palm": false, "pair": finPh.seed, "chordStage": finPh.chordStage, "nextChordStage": finPh.chordStage, "terminal": "T1" });
                } else if ((finalOutroStage === "double_time_drum_flurry")) {
                  var blitzRatios = [[1, 1], [9, 8], ((finPh.chordStage && finPh.chordStage.minor) ? [6, 5] : [5, 4]), [3, 2]];
                  for (var bzi = 0; bzi < finPh.pulses; bzi += 2) {
                    var bzStep = Math.min((blitzRatios.length - 1), (((bzi) | 0) >> (1)));
                    keptEvents.push({ "kind": "riff_note", "mvt": finPh.mvt, "secKind": "outro", "loud": true, "stemMask4": finPh.stemMask4, "stemMask8": finMask8, "phraseIdx": finalOutroBarIdx, "pulse": (finPh.startPulse + bzi), "relPulse": bzi, "durPulses": Math.min(2, (finPh.pulses - bzi)), "ratio": blitzRatios[bzStep], "octaveMul": ((bzStep === (blitzRatios.length - 1)) ? 2 : 1), "role": "outro_flurry_climb", "gate": 2, "palm": false, "pair": finPh.seed, "chordStage": finPh.chordStage, "nextChordStage": finPh.chordStage, "terminal": "T1" });
                  }
                }
                (keptEvents).sort(function (a, b) { return ((a.pulse !== b.pulse) ? (a.pulse - b.pulse) : ((a.kind === "chord_pad") ? (-1) : ((b.kind === "chord_pad") ? 1 : 0))); });
                stabilizedPlan.events = keptEvents;
              }
              var hxPlanOps = getHarmonySoloOps();
              var hxSpecCode = (((((typeof (spec.hxCode12)) === "number") && (spec.hxCode12 >= 65536)) && (spec.hxCode12 < 69632)) ? cleanZero(Math.trunc(spec.hxCode12)) : 0);
              if ((hxPlanOps && (hxSpecCode >= 65536))) {
                var harmBiasVal = (((spec.tasteState && spec.tasteState.partBias) && ((typeof (spec.tasteState.partBias.harm)) === "number")) ? cleanZero(Math.trunc(spec.tasteState.partBias.harm)) : 0);
                hxPlanOps.planHarmonySoloLayer(stabilizedPlan, hxSpecCode, { "melodyHookLevel": ixProfile.melodyHookLevel, "harmBias": harmBiasVal });
              }
              var lvPlanOps = getLeadVocalOps();
              var lvSpecCode = (((((typeof (spec.lvCode12)) === "number") && (spec.lvCode12 >= 69632)) && (spec.lvCode12 < 73728)) ? cleanZero(Math.trunc(spec.lvCode12)) : 0);
              if ((lvPlanOps && (lvSpecCode >= 69632))) {
                var voxBiasVal = (((spec.tasteState && spec.tasteState.partBias) && ((typeof (spec.tasteState.partBias.vocals)) === "number")) ? cleanZero(Math.trunc(spec.tasteState.partBias.vocals)) : 0);
                var lvPlanned = lvPlanOps.planLeadVocalLayer(stabilizedPlan, lvSpecCode, { "voxBias": voxBiasVal });
                if ((lvPlanned && lvPlanned.active)) {
                  for (var lvpI = 0; lvpI < stabilizedPlan.phrases.length; lvpI++) {
                    stabilizedPlan.phrases[lvpI].lvActiveInBar = Boolean((lvPlanned.activeBarMask && lvPlanned.activeBarMask[lvpI]));
                    stabilizedPlan.phrases[lvpI].lvBreathingTail = Boolean((lvPlanned.breathingTailMask && lvPlanned.breathingTailMask[lvpI]));
                  }
                  for (var lveI = 0; lveI < stabilizedPlan.events.length; lveI++) {
                    var evLv = stabilizedPlan.events[lveI];
                    if (((evLv && (evLv.kind === "chord_pad")) && (evLv.phraseIdx !== undefined))) {
                      var pLv = cleanZero(Math.trunc(evLv.phraseIdx));
                      evLv.lvActiveInBar = Boolean((lvPlanned.activeBarMask && lvPlanned.activeBarMask[pLv]));
                      evLv.lvBreathingTail = Boolean((lvPlanned.breathingTailMask && lvPlanned.breathingTailMask[pLv]));
                    }
                  }
                }
              }
            }
            return stabilizedPlan;
          }
          function decodeSongPhraseSeeds(planOrZ12) {
            /* @dqf:L4129 [= MESH] */
            if (((typeof (planOrZ12)) === "string")) {
              return scanZ12PhraseSeedsOrb(planOrZ12);
            }
            if (((((!planOrZ12) || ((typeof (planOrZ12)) !== "object")) || Array.isArray(planOrZ12)) || (!Array.isArray(planOrZ12.phrases)))) {
              throw new TypeError("dqf.orbital_song.decode: expected ZLQ-12 string or compiled SongPlan");
            }
            var out = [];
            for (var i = 0; i < planOrZ12.phrases.length; i++) {
              out.push([planOrZ12.phrases[i].seed[0], planOrZ12.phrases[i].seed[1]]);
            }
            return out;
          }
          function buildClaveWordForSong(presetName) {
            /* @dqf:L4145 [= MESH] */
            if ((presetName === "iter1")) {
              return prngPort.ops.buildAmmannWord(1);
            }
            if ((presetName === "iter2")) {
              return prngPort.ops.buildAmmannWord(2);
            }
            if ((presetName === "iter3")) {
              return prngPort.ops.buildAmmannWord(3);
            }
            if ((presetName === "s30")) {
              return prngPort.ops.buildAmmannWord(4).slice(0, 29);
            }
            return prngPort.ops.AMMANN_239.slice(0, 32);
          }
          function guardBassPitchTenths__checkCandidateOk(_ctx_guardBassPitchTenths, testT) {
            /* @dqf:L4163 [= MESH] */
            var fRel = mPort.ops.foldOctaveRatio(testT, _ctx_guardBassPitchTenths.rootT);
            var cCents = mPort.ops.centsTenthsFromRatio(fRel[0], fRel[1]);
            var minDist = 12000;
            var hasRub = false;
            var dRoot = Math.min(cCents, (12000 - cCents));
            for (var k = 0; k < _ctx_guardBassPitchTenths.ivs.length; k++) {
              var ivF = mPort.ops.foldOctaveRatio(_ctx_guardBassPitchTenths.ivs[k][0], _ctx_guardBassPitchTenths.ivs[k][1]);
              var ivC = mPort.ops.centsTenthsFromRatio(ivF[0], ivF[1]);
              var d = Math.abs((cCents - ivC));
              if ((d > 6000)) {
                d = (12000 - d);
              }
              if ((d < minDist)) {
                minDist = d;
              }
              if (((d >= 140) && (d <= 1480))) {
                hasRub = true;
              }
            }
            if ((minDist < 140)) {
              return true;
            }
            if (hasRub) {
              return false;
            }
            if (((dRoot >= 5550) && (dRoot <= 6450))) {
              return false;
            }
            return true;
          }
          function guardBassPitchTenths(candBassTIn, rootBassTIn, chStIn) {
            /* @dqf:L4197 [= MESH] */
            var _ctx_guardBassPitchTenths = { "ivs": undefined, "rootT": undefined };
            _ctx_guardBassPitchTenths.rootT = Math.max(180, cleanZero(Math.trunc((rootBassTIn || 735))));
            var candT = Math.max(180, cleanZero(Math.trunc((candBassTIn || _ctx_guardBassPitchTenths.rootT))));
            if ((candT === _ctx_guardBassPitchTenths.rootT)) {
              return candT;
            }
            var ch = (chStIn || { "rootNum": 1, "rootDen": 1, "minor": false });
            _ctx_guardBassPitchTenths.ivs = ((Array.isArray(ch.intervals) && (ch.intervals.length > 0)) ? ch.intervals : (ch.minor ? [[1, 1], [6, 5], [3, 2]] : [[1, 1], [5, 4], [3, 2]]));
            if (guardBassPitchTenths__checkCandidateOk(_ctx_guardBassPitchTenths, candT)) {
              return candT;
            }
            var fifthCand = cleanZero(Math.trunc(((_ctx_guardBassPitchTenths.rootT * 3)) / 2));
            if (guardBassPitchTenths__checkCandidateOk(_ctx_guardBassPitchTenths, fifthCand)) {
              return fifthCand;
            }
            return _ctx_guardBassPitchTenths.rootT;
          }
          function stampMonophonicQueueChokes(itemsIn, chokeFadeSamples) {
            /* @dqf:L4218 [= MESH] */
            if (((!Array.isArray(itemsIn)) || (itemsIn.length <= 1))) {
              return (Array.isArray(itemsIn) ? itemsIn : []);
            }
            (itemsIn).sort(function (a, b) { return (a.startSample - b.startSample); });
            var out = [];
            var lastChokeIdx = (-1);
            for (var i = 0; i < itemsIn.length; i++) {
              var cur = itemsIn[i];
              if ((cur.chokeGroup === 1)) {
                if (((lastChokeIdx >= 0) && (Math.abs((cur.startSample - out[lastChokeIdx].startSample)) < 64))) {
                  var prevW = ((out[lastChokeIdx].effG !== undefined) ? out[lastChokeIdx].effG : out[lastChokeIdx].basePct);
                  var curW = ((cur.effG !== undefined) ? cur.effG : cur.basePct);
                  if ((curW >= prevW)) {
                    out[lastChokeIdx] = cur;
                  }
                  continue;
                }
                out.push(cur);
                lastChokeIdx = (out.length - 1);
              } else {
                out.push(cur);
              }
            }
            var halfFade = (((chokeFadeSamples) | 0) >> (1));
            var nextChokeStart = (-1);
            for (var j = (out.length - 1); j >= 0; j--) {
              var it = out[j];
              if ((it.chokeGroup === 1)) {
                if ((((nextChokeStart > it.startSample) && it.seg) && it.seg.pcmL)) {
                  var availS = ((nextChokeStart - it.startSample) + halfFade);
                  if ((it.seg.pcmL.length > availS)) {
                    it.maxPlaySamples = Math.max(96, availS);
                    it.chokeFadeSamples = Math.min(chokeFadeSamples, it.maxPlaySamples);
                  }
                }
                nextChokeStart = it.startSample;
              }
            }
            return out;
          }
          function flushMonophonicStrumQueue(dstL, dstR, totalS, queueIn, chokeFadeSamples) {
            /* @dqf:L4262 [= MESH] */
            if (((((!dstL) || (!dstR)) || (!Array.isArray(queueIn))) || (queueIn.length === 0))) {
              return;
            }
            var q = stampMonophonicQueueChokes(queueIn, chokeFadeSamples);
            for (var i = 0; i < q.length; i++) {
              var it = q[i];
              var seg = it.seg;
              if ((((!seg) || (!seg.pcmL)) || (!seg.pcmR))) {
                continue;
              }
              var s0 = it.startSample;
              if (((s0 < 0) || (s0 >= totalS))) {
                continue;
              }
              var effG = it.effG;
              var rawLen = ((it.maxPlaySamples > 0) ? Math.min(seg.pcmL.length, it.maxPlaySamples) : seg.pcmL.length);
              var maxK = Math.min(rawLen, (totalS - s0));
              var fadeS = ((it.chokeFadeSamples > 0) ? Math.min(it.chokeFadeSamples, maxK) : 0);
              var fadeStart = (maxK - fadeS);
              for (var k = 0; k < maxK; k++) {
                var vL = cleanZero(Math.trunc(((seg.pcmL[k] * effG)) / 100));
                var vR = cleanZero(Math.trunc(((seg.pcmR[k] * effG)) / 100));
                if (((fadeS > 0) && (k >= fadeStart))) {
                  var remF = Math.max(0, ((maxK - 1) - k));
                  vL = truncDivV3((vL * remF), fadeS);
                  vR = truncDivV3((vR * remF), fadeS);
                }
                dstL[(s0 + k)] += vL;
                dstR[(s0 + k)] += vR;
              }
            }
          }
          function mixOverdubSlabsInto(dstL, dstR, totalS, slabs, chanMixPct) {
            /* @dqf:L4298 [= MESH] */
            if ((((((!dstL) || (!dstR)) || (!Array.isArray(slabs))) || (!slabs.length)) || (chanMixPct <= 0))) {
              return;
            }
            for (var i = 0; i < slabs.length; i++) {
              var sl = slabs[i];
              var seg = sl.seg;
              if ((((!seg) || (!seg.pcmL)) || (!seg.pcmR))) {
                continue;
              }
              var s0 = sl.startSample;
              if (((s0 < 0) || (s0 >= totalS))) {
                continue;
              }
              var effPct = Math.max(sl.minPct, Math.min(sl.maxPct, cleanZero(Math.trunc((((sl.basePct * chanMixPct) * sl.scale)) / 10000))));
              var rawLen = ((sl.maxPlaySamples > 0) ? Math.min(seg.pcmL.length, sl.maxPlaySamples) : seg.pcmL.length);
              var maxK = Math.min(rawLen, (totalS - s0));
              var fadeS = ((sl.chokeFadeSamples > 0) ? Math.min(sl.chokeFadeSamples, maxK) : 0);
              var fadeStart = (maxK - fadeS);
              for (var k = 0; k < maxK; k++) {
                var vL = cleanZero(Math.trunc(((seg.pcmL[k] * effPct)) / 100));
                var vR = cleanZero(Math.trunc(((seg.pcmR[k] * effPct)) / 100));
                if (((fadeS > 0) && (k >= fadeStart))) {
                  var remF = Math.max(0, ((maxK - 1) - k));
                  vL = truncDivV3((vL * remF), fadeS);
                  vR = truncDivV3((vR * remF), fadeS);
                }
                dstL[(s0 + k)] += vL;
                dstR[(s0 + k)] += vR;
              }
            }
          }
          function renderSongPlanInt24__scaleLeadGain(_ctx_renderSongPlanInt24, basePct, isSoloSec) {
            /* @dqf:L4333 [= MESH] */
            var lifted = ((_ctx_renderSongPlanInt24.soloLiftOn && isSoloSec) ? cleanZero(Math.trunc(((basePct * 115)) / 100)) : basePct);
            return Math.max(6, Math.min(94, cleanZero(Math.trunc((((lifted * _ctx_renderSongPlanInt24.leadMixPct) * 90)) / 10000))));
          }
          function renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, freqs, durMs, mode, pan, optSlideFromT, optVelQ10, optAllowVib, optDistCode, optPickAngle, optFretMute, optObliqueBend, optPinchHarmonic, optPickCombShift, optResidualCarry, optPalmMute, optLegatoSlur, optAmpVoicing) {
            /* @dqf:L4340 [= MESH] */
            var slideT = cleanZero(Math.trunc((optSlideFromT || 0)));
            var velQ = cleanZero(Math.trunc((optVelQ10 || 900)));
            var vibBit = (optAllowVib ? 1 : 0);
            var pAng = cleanZero(Math.trunc((optPickAngle || 0)));
            var fMuteBit = (optFretMute ? 1 : 0);
            var obqBit = (optObliqueBend ? 1 : 0);
            var pnhBit = (optPinchHarmonic ? 1 : 0);
            var pComb = Math.max((-2), Math.min(2, cleanZero(Math.trunc((optPickCombShift || 0)))));
            var resBit = (optResidualCarry ? 1 : 0);
            var palmBit = (optPalmMute ? 1 : 0);
            var slurBit = (optLegatoSlur ? 1 : 0);
            var effDist = cleanZero(Math.trunc((optDistCode || _ctx_renderSongPlanInt24.distCode)));
            var isQuietVerseDist = Boolean(((!_ctx_renderSongPlanInt24.alwaysDistLead) && ((effDist === _ctx_renderSongPlanInt24.verseDistCode) || (effDist === _ctx_renderSongPlanInt24.verseLeadDistCode))));
            var effAmpV = ((optAmpVoicing !== undefined) ? clampIntV3(cleanZero(Math.trunc(optAmpVoicing)), 0, 2) : (isQuietVerseDist ? 0 : ((effDist === _ctx_renderSongPlanInt24.rightWallDistCode) ? _ctx_renderSongPlanInt24.rightAmpVoicing : _ctx_renderSongPlanInt24.ampVoicing)));
            var hasSrcCustom = Boolean((((((((_ctx_renderSongPlanInt24.fsCode12 || _ctx_renderSongPlanInt24.vfCode12) || _ctx_renderSongPlanInt24.bassVfCode12) || _ctx_renderSongPlanInt24.rsCode12) || _ctx_renderSongPlanInt24.ovCode12) || _ctx_renderSongPlanInt24.txCode12) || _ctx_renderSongPlanInt24.gtrSourceMode) || (effAmpV > 0)));
            var vfTag = (hasSrcCustom ? ((((((((((((((("|" + _ctx_renderSongPlanInt24.fsCode12) + "|") + _ctx_renderSongPlanInt24.vfCode12) + "|") + _ctx_renderSongPlanInt24.bassVfCode12) + "|") + _ctx_renderSongPlanInt24.rsCode12) + "|") + _ctx_renderSongPlanInt24.ovCode12) + "|") + _ctx_renderSongPlanInt24.txCode12) + "|") + _ctx_renderSongPlanInt24.gtrSourceMode) + "|") + effAmpV) : "");
            var isDrivenGtrMode = (((((((mode === "dqf_dist") || (mode === "fuzz")) || (mode === "wall_fuzz")) || (mode === "tube")) || (mode === "palm")) || (mode === "wah")) || (mode === "chorus"));
            var dTag = (isDrivenGtrMode ? (((((effDist + "|") + _ctx_renderSongPlanInt24.gwCode12) + "|") + _ctx_renderSongPlanInt24.tfCode12) + vfTag) : ("0" + vfTag));
            var key = ((((((((((((((((((((((((((((((((freqs.join(",") + "|") + durMs) + "|") + mode) + "|") + pan) + "|") + slideT) + "|") + velQ) + "|") + dTag) + "|") + _ctx_renderSongPlanInt24.pickupModeOpt) + "|") + vibBit) + "|") + pAng) + "|") + fMuteBit) + "|") + obqBit) + "|") + pnhBit) + "|") + pComb) + "|") + resBit) + "|") + palmBit) + "|") + slurBit);
            if ((!_ctx_renderSongPlanInt24.cache[key])) {
              _ctx_renderSongPlanInt24.cache[key] = mPort.ops.renderVoicesInt24(freqs, durMs, mode, 8500, pan, { "slideFromTenths": slideT, "velQ10": velQ, "distCode": effDist, "ampVoicing": effAmpV, "gwCode12": ((_ctx_renderSongPlanInt24.gwCode12 > 0) ? _ctx_renderSongPlanInt24.gwCode12 : undefined), "tfCode12": ((_ctx_renderSongPlanInt24.tfCode12 > 0) ? _ctx_renderSongPlanInt24.tfCode12 : undefined), "fsCode12": ((_ctx_renderSongPlanInt24.fsCode12 > 0) ? _ctx_renderSongPlanInt24.fsCode12 : undefined), "vfCode12": ((_ctx_renderSongPlanInt24.vfCode12 > 0) ? _ctx_renderSongPlanInt24.vfCode12 : undefined), "bassVfCode12": ((_ctx_renderSongPlanInt24.bassVfCode12 > 0) ? _ctx_renderSongPlanInt24.bassVfCode12 : undefined), "rsCode12": ((_ctx_renderSongPlanInt24.rsCode12 > 0) ? _ctx_renderSongPlanInt24.rsCode12 : undefined), "ovCode12": ((_ctx_renderSongPlanInt24.ovCode12 > 0) ? _ctx_renderSongPlanInt24.ovCode12 : undefined), "txCode12": ((_ctx_renderSongPlanInt24.txCode12 > 0) ? _ctx_renderSongPlanInt24.txCode12 : undefined), "gtrSourceMode": _ctx_renderSongPlanInt24.gtrSourceMode, "pickupMode": _ctx_renderSongPlanInt24.pickupModeOpt, "allowVibrato": Boolean(optAllowVib), "pickAngle": pAng, "fretMute": Boolean(optFretMute), "obliqueBend": Boolean(optObliqueBend), "pinchHarmonic": Boolean(optPinchHarmonic), "pickCombShift": pComb, "residualCarry": Boolean(optResidualCarry), "palmMute": Boolean(optPalmMute), "legatoSlur": Boolean(optLegatoSlur) });
              var vbNote = _ctx_renderSongPlanInt24.voiceBank;
              if ((vbNote && Array.isArray(vbNote.noteKeys))) {
                if ((vbNote.noteKeys.length >= vbNote.maxNotes)) {
                  var evictNoteK = vbNote.noteKeys.shift();
                  (delete (vbNote.noteCache)[evictNoteK]);
                }
                vbNote.noteKeys.push(key);
              }
            }
            return _ctx_renderSongPlanInt24.cache[key];
          }
          function renderSongPlanInt24__getCachedDrum(_ctx_renderSongPlanInt24, kind, optSnareOverride, optRrSlot) {
            /* @dqf:L4376 [= MESH] */
            var snUse = (((optSnareOverride !== undefined) && (optSnareOverride >= 0)) ? optSnareOverride : _ctx_renderSongPlanInt24.activeSnareStyle);
            var rrSlot = ((((typeof (optRrSlot)) === "number") && (optRrSlot > 0)) ? (cleanZero(Math.trunc(optRrSlot)) & 1) : 0);
            var isCymKey = (((((((((((((((((kind === "hat_c") || (kind === "hat_c_tip")) || (kind === "hat_o")) || (kind === "hat_sizzle")) || (kind === "hat_bark")) || (kind === "hat_pedal")) || (kind === "hat_open_close")) || (kind === "hat_15_warm")) || (kind === "ride")) || (kind === "ride_shoulder")) || (kind === "ride_bell")) || (kind === "ride_elec")) || (kind === "crash")) || (kind === "crash_accent")) || (kind === "crash_ride")) || (kind === "crash_elec")) || (kind === "cymbal_roll"));
            var baseKey = (isCymKey ? ((kind + ":") + _ctx_renderSongPlanInt24.cymbalCode) : (((((kind === "snare") || (kind === "snare_flam")) || (kind === "snare_off")) || (kind === "ghost")) ? ((kind + ":sn") + snUse) : kind));
            var dKey = ((rrSlot > 0) ? ((baseKey + ":r") + rrSlot) : baseKey);
            if ((!_ctx_renderSongPlanInt24.drumCache[dKey])) {
              _ctx_renderSongPlanInt24.drumCache[dKey] = mPort.ops.synthDrumVoiceInt24(kind, 8600, _ctx_renderSongPlanInt24.cymbalCode, snUse, rrSlot);
            }
            return _ctx_renderSongPlanInt24.drumCache[dKey];
          }
          function renderSongPlanInt24__getCachedReverseCrashSwell(_ctx_renderSongPlanInt24, swellPulses) {
            /* @dqf:L4390 [= MESH] */
            var swP = Math.max(1, Math.min(4, cleanZero(Math.trunc((swellPulses || 2)))));
            var swKey = ((((("rev_swell:" + _ctx_renderSongPlanInt24.cymbalCode) + ":") + swP) + ":") + _ctx_renderSongPlanInt24.pulseSamples);
            if ((!_ctx_renderSongPlanInt24.drumCache[swKey])) {
              var fwdC = renderSongPlanInt24__getCachedDrum(_ctx_renderSongPlanInt24, "crash");
              var swLen = Math.max(2400, Math.min((fwdC.pcmL.length - 64), (swP * _ctx_renderSongPlanInt24.pulseSamples)));
              var rL = new Int32Array(swLen);
              var rR = new Int32Array(swLen);
              for (var k = 0; k < swLen; k++) {
                var srcIdx = ((swLen - 1) - k);
                var lin10 = truncDivV3((k * 1024), swLen);
                var env10 = ((((lin10 * lin10)) | 0) >> (10));
                if ((k < 48)) {
                  env10 = cleanZero(Math.trunc(((env10 * k)) / 48));
                }
                if ((k > (swLen - 48))) {
                  env10 = cleanZero(Math.trunc(((env10 * ((swLen - 1) - k))) / 48));
                }
                rL[k] = cleanZero(Math.trunc(((fwdC.pcmR[srcIdx] * env10)) / 1024));
                rR[k] = cleanZero(Math.trunc(((fwdC.pcmL[srcIdx] * env10)) / 1024));
              }
              _ctx_renderSongPlanInt24.drumCache[swKey] = { "pcmL": rL, "pcmR": rR, "peak": fwdC.peak };
            }
            return _ctx_renderSongPlanInt24.drumCache[swKey];
          }
          function renderSongPlanInt24__resolveSectionAmpWave(_ctx_renderSongPlanInt24, isLoud, isPalm) {
            /* @dqf:L4418 [= MESH] */
            if (isPalm) {
              return "palm";
            }
            if ((((!_ctx_renderSongPlanInt24.hasActiveDistCart) && _ctx_renderSongPlanInt24.wMode) && (_ctx_renderSongPlanInt24.wMode !== "s20"))) {
              return _ctx_renderSongPlanInt24.wMode;
            }
            if ((!_ctx_renderSongPlanInt24.useGenreQsp)) {
              return _ctx_renderSongPlanInt24.wMode;
            }
            var ap = _ctx_renderSongPlanInt24.genreCfg.ampProfile;
            if ((ap === 1)) {
              return (isLoud ? "fuzz" : "chorus");
            }
            if ((ap === 2)) {
              return "fuzz";
            }
            if ((ap === 3)) {
              return (isLoud ? "tube" : "chorus");
            }
            if ((ap === 4)) {
              return (isLoud ? "fuzz" : "chorus");
            }
            if ((ap === 5)) {
              return (isLoud ? "wall_fuzz" : "chorus");
            }
            if ((ap === 6)) {
              return (isLoud ? "wall_fuzz" : "chorus");
            }
            if ((ap === 7)) {
              return "chorus";
            }
            return _ctx_renderSongPlanInt24.wMode;
          }
          function renderSongPlanInt24__cymGain(_ctx_renderSongPlanInt24, basePct) {
            /* @dqf:L4455 [= MESH] */
            return Math.max(8, Math.min(96, cleanZero(Math.trunc(((basePct * _ctx_renderSongPlanInt24.cymbalTrimPct)) / 100))));
          }
          function buildFinaleLetRingSegInt24(segIn, holdPermilIn) {
            /* @dqf:L4461 [= MESH] */
            if (((!segIn) || (!segIn.pcmL))) {
              return segIn;
            }
            var n = segIn.pcmL.length;
            if ((n < 128)) {
              return segIn;
            }
            var holdPermil = Math.max(100, Math.min(650, cleanZero(Math.trunc((holdPermilIn || 260)))));
            var fadeStart = cleanZero(Math.trunc(((n * holdPermil)) / 1000));
            var fadeSpan = Math.max(64, (n - fadeStart));
            var outL = new Int32Array(n);
            var outR = new Int32Array(n);
            var srcL = segIn.pcmL;
            var srcR = (segIn.pcmR || segIn.pcmL);
            var pk = 0;
            for (var k = 0; k < n; k++) {
              var sL = srcL[k];
              var sR = srcR[k];
              if ((k >= fadeStart)) {
                var rem = Math.max(0, ((n - 1) - k));
                var env10 = truncDivV3((rem * 1024), fadeSpan);
                var quad10 = ((((env10 * env10)) | 0) >> (10));
                sL = floorDivPow2V3((sL * quad10), 1024);
                sR = floorDivPow2V3((sR * quad10), 1024);
              }
              outL[k] = sL;
              outR[k] = sR;
              var m = Math.max(Math.abs(sL), Math.abs(sR));
              if ((m > pk)) {
                pk = m;
              }
            }
            return { "pcmL": outL, "pcmR": outR, "peak": pk };
          }
          function renderSongPlanInt24__mixIntoBus(_ctx_renderSongPlanInt24, dstL, dstR, seg, startSample, gainPct) {
            /* @dqf:L4499 [= MESH] */
            if (((!dstL) || (!dstR))) {
              return;
            }
            var maxK = Math.min(seg.pcmL.length, (_ctx_renderSongPlanInt24.totalSamples - startSample));
            for (var k = 0; k < maxK; k++) {
              dstL[(startSample + k)] += cleanZero(Math.trunc(((seg.pcmL[k] * gainPct)) / 100));
              dstR[(startSample + k)] += cleanZero(Math.trunc(((seg.pcmR[k] * gainPct)) / 100));
            }
          }
          function renderSongPlanInt24__mixSegment(_ctx_renderSongPlanInt24, seg, startSample, gainPct) {
            /* @dqf:L4512 [= MESH] */
            renderSongPlanInt24__mixIntoBus(_ctx_renderSongPlanInt24, _ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, seg, startSample, gainPct);
          }
          function renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, seg, startSample, gainPct) {
            /* @dqf:L4518 [= MESH] */
            _ctx_renderSongPlanInt24.bassQueue.push({ "seg": seg, "startSample": startSample, "effPct": Math.max(4, Math.min(145, cleanZero(Math.trunc((((gainPct * _ctx_renderSongPlanInt24.bassMixPct) * 86)) / 10000)))) });
          }
          function renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, seg, startSample, gainPct) {
            /* @dqf:L4524 [= MESH] */
            if (((!_ctx_renderSongPlanInt24.keysDstL) || (!_ctx_renderSongPlanInt24.keysDstR))) {
              return;
            }
            var effG = Math.max(4, Math.min(115, cleanZero(Math.trunc((((gainPct * _ctx_renderSongPlanInt24.keysMixPct) * 88)) / 10000))));
            _ctx_renderSongPlanInt24.ch2StrumQueue.push({ "seg": seg, "startSample": startSample, "effG": effG, "chokeGroup": 1 });
          }
          function renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, seg, startSample, basePct, optLeadScale90, optNoChoke) {
            /* @dqf:L4534 [= MESH] */
            _ctx_renderSongPlanInt24.gtr2Slabs.push({ "seg": seg, "startSample": startSample, "basePct": basePct, "scale": (optLeadScale90 ? 90 : 104), "minPct": (optLeadScale90 ? 6 : 4), "maxPct": (optLeadScale90 ? 94 : 132), "haas18": false, "chokeGroup": (optNoChoke ? 0 : 1) });
          }
          function renderSongPlanInt24__pushHarmSlab(_ctx_renderSongPlanInt24, seg, startSample, basePct, isSoloSec, optHaas18) {
            /* @dqf:L4540 [= MESH] */
            var liftedH = ((_ctx_renderSongPlanInt24.soloLiftOn && isSoloSec) ? cleanZero(Math.trunc(((basePct * 115)) / 100)) : basePct);
            _ctx_renderSongPlanInt24.harmSlabs.push({ "seg": seg, "startSample": startSample, "basePct": liftedH, "scale": 90, "minPct": 6, "maxPct": 108, "haas18": Boolean(optHaas18) });
          }
          function renderSongPlanInt24__pushLeadVoxSlab(_ctx_renderSongPlanInt24, seg, startSample, basePct) {
            /* @dqf:L4547 [= MESH] */
            _ctx_renderSongPlanInt24.leadVoxSlabs.push({ "seg": seg, "startSample": startSample, "basePct": basePct, "scale": 106, "minPct": 4, "maxPct": 140, "haas18": false });
          }
          function renderSongPlanInt24__pushBackupVoxSlab(_ctx_renderSongPlanInt24, seg, startSample, basePct, optHaas18) {
            /* @dqf:L4553 [= MESH] */
            _ctx_renderSongPlanInt24.backupVoxSlabs.push({ "seg": seg, "startSample": startSample, "basePct": basePct, "scale": 100, "minPct": 4, "maxPct": 126, "haas18": Boolean(optHaas18) });
          }
          function renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, seg, startSample, gainPct) {
            /* @dqf:L4559 [= MESH] */
            if (((!_ctx_renderSongPlanInt24.keysDstL) || (!_ctx_renderSongPlanInt24.keysDstR))) {
              return;
            }
            var effK = Math.max(4, Math.min(115, cleanZero(Math.trunc((((gainPct * _ctx_renderSongPlanInt24.keysMixPct) * 88)) / 10000))));
            var maxKL = Math.min(seg.pcmL.length, (_ctx_renderSongPlanInt24.totalSamples - startSample));
            for (var k = 0; k < maxKL; k++) {
              _ctx_renderSongPlanInt24.keysDstL[(startSample + k)] += cleanZero(Math.trunc(((seg.pcmL[k] * effK)) / 100));
              _ctx_renderSongPlanInt24.keysDstR[(startSample + k)] += cleanZero(Math.trunc(((seg.pcmR[k] * effK)) / 100));
            }
          }
          function renderSongPlanInt24__mixLeadSegment(_ctx_renderSongPlanInt24, seg, startSample, gainPct) {
            /* @dqf:L4573 [= MESH] */
            if ((_ctx_renderSongPlanInt24.leadDstL && _ctx_renderSongPlanInt24.leadDstR)) {
              _ctx_renderSongPlanInt24.leadNoteQueue.push({ "seg": seg, "startSample": startSample, "effG": gainPct, "chokeGroup": 1 });
            }
            if (_ctx_renderSongPlanInt24.pingPongEvents) {
              _ctx_renderSongPlanInt24.pingPongEvents.push({ "seg": seg, "startSample": startSample, "gainPct": gainPct });
            }
          }
          function renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, kindIn, startSampleIn, gainPctIn) {
            /* @dqf:L4584 [= MESH] */
            var kind = kindIn;
            var startSample = startSampleIn;
            var gainPct = gainPctIn;
            if ((((!_ctx_renderSongPlanInt24.kxDrumElec) && (startSample > 0)) && (_ctx_renderSongPlanInt24.plan.bpm <= 220))) {
              var pktMix = prngPort.ops.mixU32(((((_ctx_renderSongPlanInt24.humanPocketSeed ^ Math.imul(startSample, 40503)) + 2654435769)) >>> 0));
              if ((((kind === "snare") || (kind === "snare_flam")) || (kind === "snare_off"))) {
                startSample = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startSample + 168) + (pktMix % 169)));
              } else if ((((kind === "kick") || (kind === "kick_r")) || (kind === "kick_metal"))) {
                startSample = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startSample + (pktMix & 31)));
              } else {
                var wristJit = (((((pktMix) >>> 0) >>> (5)) % 241) - 96);
                startSample = Math.max(0, Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startSample + wristJit)));
                var stickBreathing = (96 + ((((pktMix) >>> 0) >>> (14)) % 9));
                gainPct = Math.max(4, cleanZero(Math.trunc(((gainPct * stickBreathing)) / 100)));
              }
            }
            var snOverride = (-1);
            if ((((!_ctx_renderSongPlanInt24.kxDrumElec) && (((kind === "tom_hi") || (kind === "tom_mid")) || (kind === "tom_lo"))) && ((!_ctx_renderSongPlanInt24.kxCfg) || (_ctx_renderSongPlanInt24.kxCfg.tomKickWeight > 0)))) {
              kind = ((kind === "tom_hi") ? "tom_room_hi" : ((kind === "tom_mid") ? "tom_room_mid" : "tom_room_lo"));
            }
            if (((_ctx_renderSongPlanInt24.kxActive && _ctx_renderSongPlanInt24.kxDrumPh) && (!_ctx_renderSongPlanInt24.kxDrumElec))) {
              var isLoudKx = Boolean(_ctx_renderSongPlanInt24.kxDrumPh.loud);
              var phIdxKx = Math.max(0, (cleanZero(Math.trunc((_ctx_renderSongPlanInt24.kxDrumPh.idx || 1))) - 1));
              if ((((kind === "kick") && ((_ctx_renderSongPlanInt24.kxCfg.tomKickWeight === 1) || (_ctx_renderSongPlanInt24.kxCfg.tomKickWeight === 3))) && isLoudKx)) {
                kind = "kick_metal";
              } else if ((kind === "snare")) {
                if ((((_ctx_renderSongPlanInt24.kxCfg.snareFlamRoom === 3) && (!isLoudKx)) && (_ctx_renderSongPlanInt24.kxDrumPh.secKind === "breakdown"))) {
                  kind = "snare_off";
                } else if (((_ctx_renderSongPlanInt24.kxCfg.snareFlamRoom >= 1) && ((_ctx_renderSongPlanInt24.kxDrumPh.isSectionEndBar && (_ctx_renderSongPlanInt24.kxDrumRelB >= Math.max(2, (_ctx_renderSongPlanInt24.kxDrumPh.pulses - 2)))) || ((isLoudKx && ((_ctx_renderSongPlanInt24.kxDrumPh.barIn8 === 0) || ((phIdxKx & 3) === 3))) && (_ctx_renderSongPlanInt24.kxDrumRelB >= Math.max(4, (_ctx_renderSongPlanInt24.kxDrumPh.pulses - 2))))))) {
                  kind = "snare_flam";
                } else if ((((_ctx_renderSongPlanInt24.kxCfg.snareFlamRoom >= 2) && isLoudKx) && (_ctx_renderSongPlanInt24.activeSnareStyle === 0))) {
                  snOverride = 4;
                }
              } else if (((kind === "hat_o") && (_ctx_renderSongPlanInt24.kxCfg.hatArticMode >= 2))) {
                kind = (((_ctx_renderSongPlanInt24.kxCfg.hatArticMode === 3) && ((phIdxKx & 1) === 0)) ? "hat_open_close" : "hat_bark");
              } else if (((((kind === "hat_c") && (_ctx_renderSongPlanInt24.kxCfg.hatArticMode === 3)) && (!isLoudKx)) && (_ctx_renderSongPlanInt24.kxDrumRelB === 0))) {
                kind = "hat_15_warm";
              }
            }
            if ((((kind === "kick") || (kind === "kick_r")) || (kind === "kick_metal"))) {
              _ctx_renderSongPlanInt24.kickStarts.push(startSample);
            }
            var isCym = (((((((((((((((((kind === "hat_c") || (kind === "hat_c_tip")) || (kind === "hat_o")) || (kind === "hat_sizzle")) || (kind === "hat_bark")) || (kind === "hat_pedal")) || (kind === "hat_open_close")) || (kind === "hat_15_warm")) || (kind === "ride")) || (kind === "ride_shoulder")) || (kind === "ride_bell")) || (kind === "ride_elec")) || (kind === "crash")) || (kind === "crash_accent")) || (kind === "crash_ride")) || (kind === "crash_elec")) || (kind === "cymbal_roll"));
            var rawPct = (isCym ? renderSongPlanInt24__cymGain(_ctx_renderSongPlanInt24, gainPct) : gainPct);
            var drumCalib = (isCym ? 94 : 142);
            var effPct = Math.max(4, Math.min(168, cleanZero(Math.trunc((((rawPct * _ctx_renderSongPlanInt24.drumMixPct) * drumCalib)) / 10000))));
            var useRr = (((((kind === "hat_c") || (kind === "hat_c_tip")) || (kind === "hat_pedal")) || (kind === "ride")) || (kind === "ride_bell"));
            var rrSubdiv = Math.max(1, cleanZero(Math.trunc((_ctx_renderSongPlanInt24.pulseSamples) / 2)));
            var rrSpan2 = Math.max(1, (_ctx_renderSongPlanInt24.pulseSamples * 2));
            var rrSlot = (useRr ? ((truncDivV3(startSampleIn, rrSubdiv) + truncDivV3(startSampleIn, rrSpan2)) & 1) : 0);
            var seg = renderSongPlanInt24__getCachedDrum(_ctx_renderSongPlanInt24, kind, snOverride, rrSlot);
            var isClosedHatChoke = (((kind === "hat_c") || (kind === "hat_c_tip")) || (kind === "hat_pedal"));
            var isOpenHatRestrike = (((((kind === "hat_o") || (kind === "hat_sizzle")) || (kind === "hat_bark")) || (kind === "hat_15_warm")) || (kind === "hat_open_close"));
            if ((((isClosedHatChoke || isOpenHatRestrike) && (_ctx_renderSongPlanInt24.openHatEndSample > startSample)) && (_ctx_renderSongPlanInt24.lastOpenHatStart >= 0))) {
              var hatOSeg = renderSongPlanInt24__getCachedDrum(_ctx_renderSongPlanInt24, _ctx_renderSongPlanInt24.lastOpenHatKind);
              var chokeLim = Math.min(_ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.openHatEndSample);
              var chokePct = (isClosedHatChoke ? 82 : 58);
              for (var c = (startSample + 48); c < chokeLim; c++) {
                var ohIdx = (c - _ctx_renderSongPlanInt24.lastOpenHatStart);
                if (((ohIdx >= 0) && (ohIdx < hatOSeg.pcmL.length))) {
                  _ctx_renderSongPlanInt24.mixL[c] -= cleanZero(Math.trunc((((hatOSeg.pcmL[ohIdx] * _ctx_renderSongPlanInt24.lastOpenHatGainPct) * chokePct)) / 10000));
                  _ctx_renderSongPlanInt24.mixR[c] -= cleanZero(Math.trunc((((hatOSeg.pcmR[ohIdx] * _ctx_renderSongPlanInt24.lastOpenHatGainPct) * chokePct)) / 10000));
                }
              }
              _ctx_renderSongPlanInt24.openHatEndSample = (startSample + 48);
            }
            renderSongPlanInt24__mixSegment(_ctx_renderSongPlanInt24, seg, startSample, effPct);
            if (((((kind === "hat_o") || (kind === "hat_sizzle")) || (kind === "hat_bark")) || (kind === "hat_15_warm"))) {
              _ctx_renderSongPlanInt24.lastOpenHatStart = startSample;
              _ctx_renderSongPlanInt24.lastOpenHatGainPct = effPct;
              _ctx_renderSongPlanInt24.lastOpenHatKind = kind;
              _ctx_renderSongPlanInt24.openHatEndSample = Math.min(_ctx_renderSongPlanInt24.totalSamples, (startSample + seg.pcmL.length));
            }
          }
          function renderSongPlanInt24__isMeterPowerAccent(_ctx_renderSongPlanInt24, kp, durP) {
            /* @dqf:L4662 [= MESH] */
            if ((kp === 0)) {
              return true;
            }
            if ((_ctx_renderSongPlanInt24.planTimeSig === "6_8")) {
              return (kp === 3);
            }
            if ((_ctx_renderSongPlanInt24.planTimeSig === "3_4")) {
              return ((kp === 2) || (kp === 4));
            }
            if ((_ctx_renderSongPlanInt24.planTimeSig === "7_8")) {
              return ((kp === 3) || (kp === 5));
            }
            if ((_ctx_renderSongPlanInt24.planTimeSig === "5_4")) {
              return (((kp === 3) || (kp === 6)) || (kp === 8));
            }
            if ((_ctx_renderSongPlanInt24.planTimeSig === "12_8")) {
              return (((kp === 3) || (kp === 6)) || (kp === 9));
            }
            return ((kp === 3) || ((durP >= 8) && (kp === 6)));
          }
          function renderSongPlanInt24__renderPowerAndChugLayer(_ctx_renderSongPlanInt24, ev, startS, vlPad, allowLeftCh2, allowRightCh5, ch2ActiveInMix) {
            /* @dqf:L4686 [= MESH] */
            if ((((!allowLeftCh2) && (!allowRightCh5)) && (!ch2ActiveInMix))) {
              return false;
            }
            if (((((!_ctx_renderSongPlanInt24.useGenreQsp) || _ctx_renderSongPlanInt24.isNativeSynthGenre) || (_ctx_renderSongPlanInt24.rigMode === "dual_piano")) || (_ctx_renderSongPlanInt24.powerWallMode === "keys_only"))) {
              return false;
            }
            var isLoudSec = Boolean(ev.loud);
            var secK = String((ev.secKind || ""));
            if ((((secK === "intro") || (secK === "breakdown")) && ((_ctx_renderSongPlanInt24.powerWallMode === "wall_sustain") || (_ctx_renderSongPlanInt24.powerWallMode === "power_comp")))) {
              return false;
            }
            var isRockHeavy = (((((_ctx_renderSongPlanInt24.genreCfg.ampProfile === 1) || (_ctx_renderSongPlanInt24.genreCfg.ampProfile === 2)) || (_ctx_renderSongPlanInt24.genreCfg.ampProfile === 6)) || (_ctx_renderSongPlanInt24.genreCfg.ampProfile === 7)) || _ctx_renderSongPlanInt24.hasActiveDistCart);
            var subStyle = "none";
            if ((_ctx_renderSongPlanInt24.powerWallMode === "wall_sustain")) {
              subStyle = ((isLoudSec || _ctx_renderSongPlanInt24.alwaysDistLead) ? "wall_sustain" : ((isRockHeavy && (secK === "prechorus")) ? "chug_only" : "none"));
            } else if ((_ctx_renderSongPlanInt24.powerWallMode === "power_comp")) {
              subStyle = ((isLoudSec || _ctx_renderSongPlanInt24.alwaysDistLead) ? "power_comp" : ((secK === "prechorus") ? "power_comp" : "none"));
            } else if ((_ctx_renderSongPlanInt24.powerWallMode === "chug_wall")) {
              subStyle = ((isLoudSec || _ctx_renderSongPlanInt24.alwaysDistLead) ? "comp_chug" : "chug_only");
            } else if (isLoudSec) {
              subStyle = (((((((((secK === "chorus1") || (secK === "chorus2")) || (secK === "chorus3")) || (secK === "postchorus")) || ((secK === "bridge") && (!ev.isFillBar))) || (secK === "climax")) || (secK === "outro")) || (_ctx_renderSongPlanInt24.genreCfg.ampProfile === 6)) ? "wall_sustain" : "comp_chug");
            } else if (((isRockHeavy && (secK === "prechorus")) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm))) {
              subStyle = "comp_chug";
            } else if ((!_ctx_renderSongPlanInt24.useKeyboardRhythm)) {
              subStyle = "clean_bed";
            }
            if ((subStyle === "none")) {
              return false;
            }
            if (((ev.rhythmCompRole === "open_wall") && (isLoudSec || _ctx_renderSongPlanInt24.alwaysDistLead))) {
              subStyle = "wall_sustain";
            } else if (((ev.rhythmCompRole === "upstroke_off") && (subStyle !== "clean_bed"))) {
              subStyle = "power_comp";
            }
            var hasKxRightWall = Boolean(((((allowRightCh5 && _ctx_renderSongPlanInt24.kxActive) && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1)) && (((subStyle === "wall_sustain") || (subStyle === "power_comp")) || (subStyle === "comp_chug"))) && (((!ev.outroStage) || (ev.outroStage === "none")) || (ev.outroStage === "halftime_crash_tag"))));
            if (((!allowLeftCh2) && (!hasKxRightWall))) {
              return Boolean(ch2ActiveInMix);
            }
            var gtrRootT = vlPad.bassTenths;
            if ((_ctx_renderSongPlanInt24.playBass && (gtrRootT < 1050))) {
              gtrRootT = (gtrRootT * 2);
            }
            var _wbCap_16 = 1048576, _wbCnt_16 = 0;
            while ((gtrRootT > 2600)) {
              if (++_wbCnt_16 > _wbCap_16) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_16); }
              gtrRootT = cleanZero(Math.trunc((gtrRootT) / 2));
            }
            var openWave = ((_ctx_renderSongPlanInt24.hasActiveDistCart && (_ctx_renderSongPlanInt24.rigMode === "genre_native")) ? "dqf_dist" : ((((_ctx_renderSongPlanInt24.genreCfg.ampProfile === 6) || (_ctx_renderSongPlanInt24.genreCfg.ampProfile === 7)) || (_ctx_renderSongPlanInt24.mainDistCfg && (_ctx_renderSongPlanInt24.mainDistCfg.topology === 4))) ? "wall_fuzz" : ((_ctx_renderSongPlanInt24.genreCfg.ampProfile === 3) ? "tube" : "fuzz")));
            var powVoices = [gtrRootT, cleanZero(Math.trunc(((gtrRootT * 3)) / 2)), (gtrRootT * 2)];
            if ((_ctx_renderSongPlanInt24.usePedalDrone && ev.chordStage)) {
              var drCh = ev.chordStage;
              var drIvs = (drCh.intervals || [[1, 1], [5, 4], [3, 2]]);
              var allowFifthDrone = true;
              var allowRootDrone = true;
              for (var pdi = 0; pdi < drIvs.length; pdi++) {
                var pdF = mPort.ops.foldOctaveRatio(((drCh.rootNum || 1) * drIvs[pdi][0]), ((drCh.rootDen || 1) * drIvs[pdi][1]));
                var pdC = mPort.ops.centsTenthsFromRatio(pdF[0], pdF[1]);
                var dRoot = Math.min(pdC, (12000 - pdC));
                var dFifthRaw = Math.abs((pdC - 7020));
                var dFifth = Math.min(dFifthRaw, (12000 - dFifthRaw));
                if (((dRoot >= 160) && (dRoot <= 1400))) {
                  allowRootDrone = false;
                }
                if (((dFifth >= 160) && (dFifth <= 1400))) {
                  allowFifthDrone = false;
                }
              }
              powVoices = [gtrRootT, vlPad.voiceTenths[0]];
              if (allowFifthDrone) {
                powVoices.push(cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.tonicT * 3)) / 2)));
              }
              if (allowRootDrone) {
                powVoices.push((_ctx_renderSongPlanInt24.tonicT * 2));
              }
            }
            var chugDyad = [gtrRootT, cleanZero(Math.trunc(((gtrRootT * 3)) / 2))];
            var chugRoot = [gtrRootT];
            var keyTrim = cleanZero(Math.trunc((((_ctx_renderSongPlanInt24.useKeyboardRhythm ? 86 : 100) * (ev.verseMicroGainPct || 100))) / 100));
            var effWallTail = ((ev.stopTimeDrop || ev.chordChangesNextBar) ? 0 : _ctx_renderSongPlanInt24.padTailMs);
            var evOutroSt = String((ev.outroStage || "none"));
            if ((((evOutroSt === "quiet_clean_deconstruct") || (evOutroSt === "chamber_cello_fade")) || (evOutroSt === "bass_groove_stripdown"))) {
              subStyle = "clean_bed";
            } else if ((evOutroSt === "unison_ritard_stabs")) {
              var uStabs = ((Array.isArray(ev.outroStabPulses) && (ev.outroStabPulses.length > 0)) ? ev.outroStabPulses : bandPort.ops.getOutroUnisonStabPulses(ev.durPulses, _ctx_renderSongPlanInt24.planTimeSig));
              for (var ust = 0; ust < uStabs.length; ust++) {
                var uP = uStabs[ust];
                if ((uP >= ev.durPulses)) {
                  continue;
                }
                var uNextP = (((ust + 1) < uStabs.length) ? uStabs[(ust + 1)] : ev.durPulses);
                var uHold = Math.max(1, Math.min(2, (uNextP - uP)));
                var uOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (uP * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
                if ((uOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                  break;
                }
                renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, ((uHold * _ctx_renderSongPlanInt24.plan.pulseMs) + 36), openWave, (((ust & 1) === 0) ? (-1) : 1), 0, 990), uOff, cleanZero(Math.trunc(((49 * keyTrim)) / 100)));
              }
              _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
              return true;
            } else if (((evOutroSt === "riff_breakdown_choke") || (evOutroSt === "syncopated_chug_tag"))) {
              var chkBar = bandPort.ops.getOutroChugChokePulses(ev.durPulses);
              var bChugDur = Math.max(56, (_ctx_renderSongPlanInt24.plan.pulseMs + 16));
              for (var bci = 0; bci < chkBar.chugs.length; bci++) {
                var bcP = chkBar.chugs[bci];
                if ((bcP >= ev.durPulses)) {
                  continue;
                }
                var bcOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (bcP * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
                if ((bcOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                  break;
                }
                var bcVel = Math.min(1020, (920 + (bci * 24)));
                renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, chugDyad, bChugDur, "palm", (((bci & 1) === 0) ? (-1) : 1), 0, bcVel), bcOff, cleanZero(Math.trunc(((42 * keyTrim)) / 100)));
              }
              if ((chkBar.chokePulse < ev.durPulses)) {
                var ckOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (chkBar.chokePulse * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
                if ((ckOff < _ctx_renderSongPlanInt24.totalSamples)) {
                  var ckDur = ((evOutroSt === "riff_breakdown_choke") ? Math.max(54, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * 82)) / 100))) : (_ctx_renderSongPlanInt24.plan.pulseMs + 24));
                  renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, ckDur, openWave, 0, 0, 1020), ckOff, cleanZero(Math.trunc(((51 * keyTrim)) / 100)));
                }
              }
              _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
              return true;
            } else if ((evOutroSt === "descending_cadence_walk")) {
              var wStabs = ((Array.isArray(ev.outroStabPulses) && (ev.outroStabPulses.length > 0)) ? ev.outroStabPulses : bandPort.ops.getOutroWalkdownPulses(ev.durPulses, _ctx_renderSongPlanInt24.planTimeSig));
              var wStepRatios = [((ev.chordStage && ev.chordStage.minor) ? [8, 5] : [3, 2]), [4, 3], [9, 8], [1, 1]];
              var baseTonicGtr = _ctx_renderSongPlanInt24.tonicT;
              var _wbCap_17 = 1048576, _wbCnt_17 = 0;
              while ((baseTonicGtr < 1050)) {
                if (++_wbCnt_17 > _wbCap_17) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_17); }
                baseTonicGtr = (baseTonicGtr * 2);
              }
              var _wbCap_18 = 1048576, _wbCnt_18 = 0;
              while ((baseTonicGtr > 2200)) {
                if (++_wbCnt_18 > _wbCap_18) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_18); }
                baseTonicGtr = cleanZero(Math.trunc((baseTonicGtr) / 2));
              }
              for (var wsi = 0; wsi < wStabs.length; wsi++) {
                var wP = wStabs[wsi];
                if ((wP >= ev.durPulses)) {
                  continue;
                }
                var wNextP = (((wsi + 1) < wStabs.length) ? wStabs[(wsi + 1)] : ev.durPulses);
                var wHold = Math.max(1, Math.min(2, (wNextP - wP)));
                var wRatio = wStepRatios[Math.min((wStepRatios.length - 1), wsi)];
                var stepRoot = truncDivV3((baseTonicGtr * wRatio[0]), wRatio[1]);
                var stepPow = [stepRoot, cleanZero(Math.trunc(((stepRoot * 3)) / 2)), (stepRoot * 2)];
                var wOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (wP * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
                if ((wOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                  break;
                }
                renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, stepPow, ((wHold * _ctx_renderSongPlanInt24.plan.pulseMs) + 32), openWave, (((wsi & 1) === 0) ? (-1) : 1), 0, 970), wOff, cleanZero(Math.trunc(((47 * keyTrim)) / 100)));
              }
              _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
              return true;
            } else if (((evOutroSt === "pedal_drone_fade") || (evOutroSt === "organ_tube_letring"))) {
              var droneDur = (((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + effWallTail) + 140);
              var drnBarWave = ((_ctx_renderSongPlanInt24.hasActiveDistCart && (_ctx_renderSongPlanInt24.rigMode === "genre_native")) ? "dqf_dist" : "tube");
              renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, ((evOutroSt === "organ_tube_letring") ? vlPad.voiceTenths : powVoices), droneDur, drnBarWave, (-1), 0, 840, false, _ctx_renderSongPlanInt24.verseDistCode), Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 29)), cleanZero(Math.trunc(((35 * keyTrim)) / 100)));
              _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": false });
              return true;
            } else if (((evOutroSt === "double_time_drum_flurry") || (evOutroSt === "double_time_blitz"))) {
              var flChugDur = Math.max(56, (_ctx_renderSongPlanInt24.plan.pulseMs + 16));
              for (var flp = 0; flp < ev.durPulses; flp++) {
                var flOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (flp * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
                if ((flOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                  break;
                }
                var flOpen = (((evOutroSt === "double_time_drum_flurry") && (flp >= cleanZero(Math.trunc((ev.durPulses) / 2)))) || ((flp & 1) === 0));
                var flVoices = (flOpen ? powVoices : chugDyad);
                var flWave = (flOpen ? openWave : "palm");
                var flVel = Math.min(1024, (900 + (flp * 16)));
                renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, flVoices, (flOpen ? (_ctx_renderSongPlanInt24.plan.pulseMs + 22) : flChugDur), flWave, (((flp & 1) === 0) ? (-1) : 1), 0, flVel), flOff, cleanZero(Math.trunc((((flOpen ? 46 : 41) * keyTrim)) / 100)));
              }
              _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
              return true;
            }
            if ((subStyle === "clean_bed")) {
              var effArpSetting = (((_ctx_renderSongPlanInt24.o.verseArpMode !== undefined) && (_ctx_renderSongPlanInt24.o.verseArpMode > 0)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.verseArpMode)) : ((ev.verseArpMode !== undefined) ? cleanZero(Math.trunc(ev.verseArpMode)) : (_ctx_renderSongPlanInt24.plan.verseArpMode || 0)));
              var arpEvs = arrPort.ops.buildLetRingArpEvents({ "vlPad": vlPad, "durPulses": ev.durPulses, "pulseMs": _ctx_renderSongPlanInt24.plan.pulseMs, "padTailMs": effWallTail, "tonicTenths": _ctx_renderSongPlanInt24.tonicT, "verseArpMode": effArpSetting, "genreId": _ctx_renderSongPlanInt24.plan.genreId, "usePedalDrone": _ctx_renderSongPlanInt24.usePedalDrone, "timeSig": _ctx_renderSongPlanInt24.planTimeSig, "barIn8": (ev.barIn8 || 0), "bpm": _ctx_renderSongPlanInt24.plan.bpm, "chordChangesNextBar": Boolean(ev.chordChangesNextBar), "generatorSeedU32": (_ctx_renderSongPlanInt24.plan.generatorSeedU32 || 0) });
              var baseCleanWave = ((_ctx_renderSongPlanInt24.hasActiveDistCart && (_ctx_renderSongPlanInt24.rigMode === "genre_native")) ? "dqf_dist" : "chorus");
              var barMaskNow = ((_ctx_renderSongPlanInt24.soloActive || (ev.stemMask4 === undefined)) ? 15 : (ev.stemMask4 & 15));
              var hasActiveLeadInBar = Boolean((_ctx_renderSongPlanInt24.playLead && ((barMaskNow & 1) !== 0)));
              if ((arpEvs.length > 0)) {
                for (var ai = 0; ai < arpEvs.length; ai++) {
                  var ae = arpEvs[ai];
                  var aeOffS = (ae.off12 ? cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.pulseSamples * ae.off12)) / 12)) : 0);
                  var aOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (((startS + (ae.relPulse * _ctx_renderSongPlanInt24.pulseSamples)) + aeOffS) + 23));
                  if ((aOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                    break;
                  }
                  var strWave = (ae.damped ? "palm" : baseCleanWave);
                  var aeVoices = ((Array.isArray(ae.voicesTenths) && (ae.voicesTenths.length > 0)) ? ae.voicesTenths : [ae.freqTenths]);
                  var effCleanPan = (hasActiveLeadInBar ? (ae.strumChord ? (((ae.relPulse & 1) === 0) ? (-1) : 0) : ((ae.stringIdx <= 1) ? (-1) : ae.pan)) : ae.pan);
                  var strSeg = renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, aeVoices, ae.durMs, strWave, effCleanPan, 0, ae.velQ10, false, _ctx_renderSongPlanInt24.verseDistCode, (ae.isUpstroke ? 1 : (-1)), ae.damped);
                  var cleanGainBoost = (hasActiveLeadInBar ? 118 : 112);
                  renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, strSeg, aOff, cleanZero(Math.trunc((((ae.gainPct * cleanGainBoost) * keyTrim)) / 10000)));
                }
                return true;
              }
              var cleanVoices = (_ctx_renderSongPlanInt24.usePedalDrone ? powVoices : vlPad.voiceTenths.slice());
              renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, cleanVoices, ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + effWallTail), baseCleanWave, (-1), 0, 880, false, _ctx_renderSongPlanInt24.verseDistCode), Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 29)), cleanZero(Math.trunc(((36 * keyTrim)) / 100)));
              return true;
            }
            var evTransM = ((ev.transitionMode !== undefined) ? ev.transitionMode : _ctx_renderSongPlanInt24.activeTransModeRender);
            if (((ev.isSectionEndBar && (evTransM === 5)) && (ev.durPulses >= 3))) {
              var scrStartP = Math.max(1, cleanZero(Math.trunc((ev.durPulses) / 2)));
              var scrDurMs = Math.max(180, ((ev.durPulses - scrStartP) * _ctx_renderSongPlanInt24.plan.pulseMs));
              var scrKey = ("pick_scrape:" + scrDurMs);
              if ((!_ctx_renderSongPlanInt24.cache[scrKey])) {
                _ctx_renderSongPlanInt24.cache[scrKey] = arrPort.ops.synthPickScrapeInt24(scrDurMs, 7400);
              }
              var scrOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + (scrStartP * _ctx_renderSongPlanInt24.pulseSamples)));
              renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, _ctx_renderSongPlanInt24.cache[scrKey], scrOff, cleanZero(Math.trunc(((46 * keyTrim)) / 100)));
            } else if (((ev.isSectionEndBar && (evTransM === 7)) && (ev.durPulses >= 3))) {
              var blmStartP = Math.max(1, cleanZero(Math.trunc((ev.durPulses) / 2)));
              var blmDurMs = Math.max(220, (((ev.durPulses - blmStartP) * _ctx_renderSongPlanInt24.plan.pulseMs) + 36));
              var blmKey = ((("fdbk_bloom:" + gtrRootT) + ":") + blmDurMs);
              if ((!_ctx_renderSongPlanInt24.cache[blmKey])) {
                _ctx_renderSongPlanInt24.cache[blmKey] = arrPort.ops.synthFeedbackBloomInt24(gtrRootT, blmDurMs, 7200);
              }
              var blmOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + (blmStartP * _ctx_renderSongPlanInt24.pulseSamples)));
              renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, _ctx_renderSongPlanInt24.cache[blmKey], blmOff, cleanZero(Math.trunc(((44 * keyTrim)) / 100)));
            }
            if ((((((!isLoudSec) && Array.isArray(ev.chugRiserSteps)) && (ev.chugRiserSteps.length > 0)) && (_ctx_renderSongPlanInt24.plan.bpm <= 260)) && (!ev.stopTimeDrop))) {
              var riserChugDur = Math.max(56, (_ctx_renderSongPlanInt24.plan.pulseMs + 18));
              var riserHalfOpenDur = Math.max(68, (_ctx_renderSongPlanInt24.plan.pulseMs + 24));
              var highDyad = [(gtrRootT * 2), cleanZero(Math.trunc(((gtrRootT * 3)) / 2))];
              var octDyad = [(gtrRootT * 2), (gtrRootT * 3)];
              var rci = 0;
              var _wbCap_19 = 1048576, _wbCnt_19 = 0;
              while (((rci < ev.chugRiserSteps.length) && (rci < ev.durPulses))) {
                if (++_wbCnt_19 > _wbCap_19) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_19); }
                var rStep = ev.chugRiserSteps[rci];
                var rOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (rStep.relPulse * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
                if ((rOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                  break;
                }
                var rVoices = ((rStep.stageIdx === 0) ? chugRoot : ((rStep.stageIdx <= 3) ? chugDyad : ((rStep.stageIdx <= 5) ? highDyad : ((rStep.stageIdx === 6) ? octDyad : powVoices))));
                var rWave = ((rStep.waveStage === "open_launch") ? openWave : ((rStep.waveStage === "half_open") ? openWave : "palm"));
                var rDur = ((rStep.waveStage === "open_launch") ? (_ctx_renderSongPlanInt24.plan.pulseMs + 32) : ((rStep.waveStage === "half_open") ? riserHalfOpenDur : riserChugDur));
                var rVel = Math.min(1024, (825 + (rStep.stageIdx * 28)));
                var rBaseG = ((rStep.waveStage === "open_launch") ? 48 : ((rStep.waveStage === "half_open") ? 44 : 38));
                var rGain = Math.min(56, cleanZero(Math.trunc((((rBaseG * rStep.gainBoostPct) * keyTrim)) / 10000)));
                if ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1))) {
                  var rPairL = Math.max(18, cleanZero(Math.trunc(((rGain * 86)) / 100)));
                  var rPairR = Math.max(16, cleanZero(Math.trunc(((rGain * 82)) / 100)));
                  var rPalmFlag = (rWave === "palm");
                  if (allowLeftCh2) {
                    renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, rVoices, rDur, rWave, (-1), 0, rVel, false, _ctx_renderSongPlanInt24.distCode, (-1), false, false, false, 0, false, rPalmFlag), rOff, rPairL);
                  }
                  if ((hasKxRightWall && (isLoudSec || (rStep.stageIdx >= 2)))) {
                    renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, rVoices, rDur, rWave, 1, 0, Math.max(760, (rVel - 20)), false, _ctx_renderSongPlanInt24.rightWallDistCode, 1, false, false, false, 0, false, rPalmFlag), rOff, rPairR);
                  }
                } else if (allowLeftCh2) {
                  renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, rVoices, rDur, rWave, (((rci & 1) === 0) ? (-1) : 1), 0, rVel), rOff, rGain);
                }
                rci += 1;
              }
              _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
              return true;
            }
            if (((ev.isFillBar && (!ev.stopTimeDrop)) && (evTransM === 2))) {
              var hemMaskG = gravPort.ops.getAmmannHemiolaMask(ev.durPulses);
              for (var hp = 0; hp < ev.durPulses; hp++) {
                if ((!hemMaskG[hp])) {
                  continue;
                }
                var hOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (hp * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
                if ((hOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                  break;
                }
                var hHold = 1;
                var _wbCap_20 = 1048576, _wbCnt_20 = 0;
                while ((((hp + hHold) < ev.durPulses) && (!hemMaskG[(hp + hHold)]))) {
                  if (++_wbCnt_20 > _wbCap_20) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_20); }
                  hHold += 1;
                }
                var hDur = ((Math.min((ev.durPulses - hp), hHold) * _ctx_renderSongPlanInt24.plan.pulseMs) + 22);
                if ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1))) {
                  if (allowLeftCh2) {
                    renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, hDur, openWave, (-1), 0, 960, false, _ctx_renderSongPlanInt24.distCode, (-1)), hOff, cleanZero(Math.trunc(((52 * keyTrim)) / 100)));
                  }
                  if (hasKxRightWall) {
                    renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, hDur, openWave, 1, 0, 935, false, _ctx_renderSongPlanInt24.rightWallDistCode, 1), hOff, cleanZero(Math.trunc(((50 * keyTrim)) / 100)));
                  }
                } else if (allowLeftCh2) {
                  renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, hDur, openWave, (((hp & 1) === 0) ? (-1) : 1)), hOff, cleanZero(Math.trunc(((54 * keyTrim)) / 100)));
                }
              }
              _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
              return true;
            }
            if ((subStyle === "wall_sustain")) {
              var splitHalfWall = Boolean(((ev.durPulses >= 10) || ((ev.durPulses >= 8) && (_ctx_renderSongPlanInt24.plan.pulseMs >= 310))));
              var halfWallP = (splitHalfWall ? cleanZero(Math.trunc((ev.durPulses) / 2)) : ev.durPulses);
              var wallDur1 = ((halfWallP * _ctx_renderSongPlanInt24.plan.pulseMs) + (splitHalfWall ? 36 : Math.max(36, effWallTail)));
              var wallDur2 = (((ev.durPulses - halfWallP) * _ctx_renderSongPlanInt24.plan.pulseMs) + Math.max(36, effWallTail));
              var wallOff1 = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 19));
              var wallOff2 = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (halfWallP * _ctx_renderSongPlanInt24.pulseSamples)) + 19));
              var wallOff1R = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (wallOff1 + 144));
              var wallOff2R = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (wallOff2 + 144));
              var wallGain = cleanZero(Math.trunc(((64 * keyTrim)) / 100));
              if ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1))) {
                var pairGainL = cleanZero(Math.trunc(((54 * keyTrim)) / 100));
                var pairGainR = cleanZero(Math.trunc(((53 * keyTrim)) / 100));
                if (allowLeftCh2) {
                  renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, wallDur1, openWave, (-1), 0, 965, false, _ctx_renderSongPlanInt24.distCode, (-1)), wallOff1, pairGainL);
                  if ((splitHalfWall && (wallOff2 < _ctx_renderSongPlanInt24.totalSamples))) {
                    renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, wallDur2, openWave, (-1), 0, 955, false, _ctx_renderSongPlanInt24.distCode, 1), wallOff2, pairGainL);
                  }
                }
                if (hasKxRightWall) {
                  renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, wallDur1, openWave, 1, 0, 945, false, _ctx_renderSongPlanInt24.rightWallDistCode, 1), wallOff1R, pairGainR);
                  if ((splitHalfWall && (wallOff2R < _ctx_renderSongPlanInt24.totalSamples))) {
                    renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, wallDur2, openWave, 1, 0, 935, false, _ctx_renderSongPlanInt24.rightWallDistCode, (-1)), wallOff2R, pairGainR);
                  }
                }
              } else if (allowLeftCh2) {
                renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, wallDur1, openWave, (-1)), wallOff1, wallGain);
                if ((splitHalfWall && (wallOff2 < _ctx_renderSongPlanInt24.totalSamples))) {
                  renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, wallDur2, openWave, (-1)), wallOff2, wallGain);
                }
              }
              if (allowLeftCh2) {
                _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
              }
              return true;
            }
            var fastChugBpm = (_ctx_renderSongPlanInt24.plan.bpm > 260);
            var chugDur = Math.max(56, (_ctx_renderSongPlanInt24.plan.pulseMs + 18));
            var isBuildChugBar = Boolean(((ev.leadsIntoLoud || (secK === "prechorus")) || ev.isSectionEndBar));
            var l02AccM = cleanZero(Math.trunc((ev.l02AccentMask || 0)));
            var l02ChgM = cleanZero(Math.trunc((ev.l02ChugMask || 0)));
            if (((l02AccM > 0) && (!fastChugBpm))) {
              var barBitMask = ((((1) | 0) << (Math.min(16, ev.durPulses))) - 1);
              var effL02Chg = ((l02ChgM > 0) ? l02ChgM : ((l02AccM ^ (-1)) & barBitMask));
              var lp = 0;
              var _wbCap_21 = 1048576, _wbCnt_21 = 0;
              while ((lp < ev.durPulses)) {
                if (++_wbCnt_21 > _wbCap_21) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_21); }
                var lOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (lp * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
                if ((lOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                  break;
                }
                var isSnapHere = (((((l02AccM) >>> 0) >>> (lp)) & 1) === 1);
                var isChugHere = (((((effL02Chg) >>> 0) >>> (lp)) & 1) === 1);
                var lBuildVel = (isBuildChugBar ? Math.min(1020, (860 + truncDivV3((lp * 155), Math.max(1, (ev.durPulses - 1))))) : (isSnapHere ? 940 : 875));
                if ((isSnapHere && (subStyle !== "chug_only"))) {
                  var snapHold = ((((lp + 1) < ev.durPulses) && (((((l02AccM) >>> 0) >>> ((lp + 1))) & 1) === 0)) ? 2 : 1);
                  var snapDur = ((Math.min((ev.durPulses - lp), snapHold) * _ctx_renderSongPlanInt24.plan.pulseMs) + 32);
                  if ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1))) {
                    var snapVelL = Math.max(940, lBuildVel);
                    var snapVelR = Math.max(915, (snapVelL - 25));
                    if (allowLeftCh2) {
                      renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, snapDur, openWave, (-1), 0, snapVelL, false, _ctx_renderSongPlanInt24.distCode, (-1)), lOff, cleanZero(Math.trunc(((50 * keyTrim)) / 100)));
                    }
                    if (hasKxRightWall) {
                      renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, snapDur, openWave, 1, 0, snapVelR, false, _ctx_renderSongPlanInt24.rightWallDistCode, 1), lOff, cleanZero(Math.trunc(((48 * keyTrim)) / 100)));
                    }
                  } else if (allowLeftCh2) {
                    renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, snapDur, openWave, (((lp & 2) === 0) ? (-1) : 1), 0, Math.max(940, lBuildVel)), lOff, cleanZero(Math.trunc(((58 * keyTrim)) / 100)));
                  }
                  if ((snapHold === 2)) {
                    lp += 1;
                  }
                } else if ((isChugHere || (isSnapHere && (subStyle === "chug_only")))) {
                  var launchTail = Boolean((((!ev.stopTimeDrop) && ev.leadsIntoLoud) && (lp >= (ev.durPulses - 2))));
                  var gChugV = chugDyad;
                  var gChugWave = (launchTail ? openWave : "palm");
                  var gChugDur = (launchTail ? Math.max(68, (_ctx_renderSongPlanInt24.plan.pulseMs + 32)) : (chugDur + 16));
                  if ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1))) {
                    var chugPalmFlag = (!launchTail);
                    var chugGainL = cleanZero(Math.trunc((((launchTail ? 50 : (isSnapHere ? 49 : 48)) * keyTrim)) / 100));
                    var chugGainR = cleanZero(Math.trunc((((launchTail ? 48 : (isSnapHere ? 47 : 46)) * keyTrim)) / 100));
                    if (allowLeftCh2) {
                      renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, gChugV, gChugDur, gChugWave, (-1), 0, lBuildVel, false, _ctx_renderSongPlanInt24.distCode, (-1), false, false, false, 0, false, chugPalmFlag), lOff, chugGainL);
                    }
                    if (hasKxRightWall) {
                      renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, gChugV, gChugDur, gChugWave, 1, 0, Math.max(760, (lBuildVel - 20)), false, _ctx_renderSongPlanInt24.rightWallDistCode, 1, false, false, false, 0, false, chugPalmFlag), Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (lOff + 144)), chugGainR);
                    }
                  } else if (allowLeftCh2) {
                    renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, gChugV, gChugDur, gChugWave, (((lp & 1) === 0) ? (-1) : 1), 0, lBuildVel), lOff, cleanZero(Math.trunc((((launchTail ? 52 : (isSnapHere ? 50 : 47)) * keyTrim)) / 100)));
                  }
                }
                lp += 1;
              }
              _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
              return true;
            }
            var cp = 0;
            var _wbCap_22 = 1048576, _wbCnt_22 = 0;
            while ((cp < ev.durPulses)) {
              if (++_wbCnt_22 > _wbCap_22) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_22); }
              if ((fastChugBpm && ((cp & 1) === 1))) {
                cp += 1;
                continue;
              }
              var cOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (cp * _ctx_renderSongPlanInt24.pulseSamples)) + 23));
              if ((cOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                break;
              }
              var isAccHit = renderSongPlanInt24__isMeterPowerAccent(_ctx_renderSongPlanInt24, cp, ev.durPulses);
              var cBuildVel = (isBuildChugBar ? Math.min(1020, (855 + truncDivV3((cp * 160), Math.max(1, (ev.durPulses - 1))))) : (isAccHit ? 945 : 875));
              if ((subStyle === "power_comp")) {
                var pBitC = ((((_ctx_renderSongPlanInt24.pocketMask8Opt) >>> 0) >>> ((cp & 7))) & 1);
                var hitPowerHere = ((ev.rhythmCompRole === "upstroke_off") ? ((cp & 1) === 1) : (isAccHit || ((pBitC === 1) && ((cp & 1) === 0))));
                if (hitPowerHere) {
                  var stabPulses = ((((ev.rhythmCompRole !== "upstroke_off") && ((cp + 1) < ev.durPulses)) && (!renderSongPlanInt24__isMeterPowerAccent(_ctx_renderSongPlanInt24, (cp + 1), ev.durPulses))) ? 2 : 1);
                  var stabDur = ((Math.min((ev.durPulses - cp), stabPulses) * _ctx_renderSongPlanInt24.plan.pulseMs) + 36);
                  var stabGain = cleanZero(Math.trunc((((isAccHit ? 62 : 52) * keyTrim)) / 100));
                  if ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1))) {
                    var dtStabL = cleanZero(Math.trunc((((isAccHit ? 52 : 44) * keyTrim)) / 100));
                    var dtStabR = cleanZero(Math.trunc((((isAccHit ? 50 : 42) * keyTrim)) / 100));
                    if (allowLeftCh2) {
                      renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, stabDur, openWave, (-1), 0, 945, false, _ctx_renderSongPlanInt24.distCode, (-1)), cOff, dtStabL);
                    }
                    if (hasKxRightWall) {
                      renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, stabDur, openWave, 1, 0, 920, false, _ctx_renderSongPlanInt24.rightWallDistCode, 1), cOff, dtStabR);
                    }
                  } else if (allowLeftCh2) {
                    renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, stabDur, openWave, (((cp & 2) === 0) ? (-1) : 1), 0, 935, false, _ctx_renderSongPlanInt24.distCode, (((cp & 1) === 1) ? (-1) : 1)), cOff, stabGain);
                  }
                } else if (((allowLeftCh2 && (!fastChugBpm)) && ((cp & 1) === 1))) {
                  if ((!_ctx_renderSongPlanInt24.cache.fret_chuck_elec)) {
                    _ctx_renderSongPlanInt24.cache.fret_chuck_elec = arrPort.ops.synthFretChuckInt24(true, 7200);
                  }
                  var chuckGain = ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode === 3)) ? 29 : 24);
                  renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, _ctx_renderSongPlanInt24.cache.fret_chuck_elec, cOff, cleanZero(Math.trunc(((chuckGain * keyTrim)) / 100)));
                }
              } else if ((subStyle === "comp_chug")) {
                if (isAccHit) {
                  var openHold = (((cp === 0) && (ev.durPulses >= 6)) ? 2 : 1);
                  var openDur = ((Math.min((ev.durPulses - cp), openHold) * _ctx_renderSongPlanInt24.plan.pulseMs) + 28);
                  if ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1))) {
                    if (allowLeftCh2) {
                      renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, openDur, openWave, (-1), 0, 965, false, _ctx_renderSongPlanInt24.distCode, (-1)), cOff, cleanZero(Math.trunc(((52 * keyTrim)) / 100)));
                    }
                    if (hasKxRightWall) {
                      renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, openDur, openWave, 1, 0, 940, false, _ctx_renderSongPlanInt24.rightWallDistCode, 1), cOff, cleanZero(Math.trunc(((50 * keyTrim)) / 100)));
                    }
                  } else if (allowLeftCh2) {
                    renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, powVoices, openDur, openWave, (-1), 0, 960), cOff, cleanZero(Math.trunc(((62 * keyTrim)) / 100)));
                  }
                  if ((openHold === 2)) {
                    cp += 1;
                  }
                } else if ((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 1))) {
                  var cVoices = chugDyad;
                  if (allowLeftCh2) {
                    renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, cVoices, (chugDur + 16), "palm", (-1), 0, cBuildVel, false, _ctx_renderSongPlanInt24.distCode, (-1), false, false, false, 0, false, true), cOff, cleanZero(Math.trunc(((49 * keyTrim)) / 100)));
                  }
                  if (hasKxRightWall) {
                    renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, cVoices, (chugDur + 16), "palm", 1, 0, Math.max(760, (cBuildVel - 20)), false, _ctx_renderSongPlanInt24.rightWallDistCode, 1, false, false, false, 0, false, true), Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (cOff + 144)), cleanZero(Math.trunc(((47 * keyTrim)) / 100)));
                  }
                } else if (allowLeftCh2) {
                  var cVoices = chugDyad;
                  renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, cVoices, (chugDur + 16), "palm", (((cp & 1) === 0) ? (-1) : 1), 0, cBuildVel), cOff, cleanZero(Math.trunc(((54 * keyTrim)) / 100)));
                }
              } else if (allowLeftCh2) {
                var isPreLoudLaunch = Boolean((((!ev.stopTimeDrop) && ev.leadsIntoLoud) && (cp >= (ev.durPulses - 2))));
                var mVoices = ((isAccHit || (isBuildChugBar && (cp >= cleanZero(Math.trunc((ev.durPulses) / 2))))) ? chugDyad : chugRoot);
                var mWave = (isPreLoudLaunch ? openWave : "palm");
                var mDur = (isPreLoudLaunch ? Math.max(68, (_ctx_renderSongPlanInt24.plan.pulseMs + 24)) : chugDur);
                var mBaseG = (isPreLoudLaunch ? 44 : (isAccHit ? 38 : (isBuildChugBar ? (31 + truncDivV3((cp * 8), Math.max(1, ev.durPulses))) : 30)));
                var mGain = cleanZero(Math.trunc(((mBaseG * keyTrim)) / 100));
                renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, mVoices, mDur, mWave, (isAccHit ? (-1) : (((cp & 1) === 0) ? (-1) : 1)), 0, cBuildVel), cOff, mGain);
              }
              cp += 1;
            }
            _ctx_renderSongPlanInt24.keysDelayNotes.push({ "startSample": startS, "endSample": (startS + (ev.durPulses * _ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": 0, "chugLock": true });
            return true;
          }
          function renderSongPlanInt24__renderLeadTrackEvent__emitPrimaryRiffVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent, vSeg) {
            /* @dqf:L5151 [= MESH] */
            if ((!_ctx_renderSongPlanInt24__renderLeadTrackEvent.wantPrimaryNote)) {
              return;
            }
            if (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isLeadVoxNote) {
              renderSongPlanInt24__pushLeadVoxSlab(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, vSeg, _ctx_renderSongPlanInt24__renderLeadTrackEvent.effStartS, _ctx_renderSongPlanInt24__renderLeadTrackEvent.liftedBaseGain);
            } else if (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote) {
              renderSongPlanInt24__pushHarmSlab(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, vSeg, _ctx_renderSongPlanInt24__renderLeadTrackEvent.effStartS, _ctx_renderSongPlanInt24__renderLeadTrackEvent.baseRiffGain, _ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec, _ctx_renderSongPlanInt24__renderLeadTrackEvent.effHarmHaas);
            } else if (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isG2Note) {
              renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, vSeg, _ctx_renderSongPlanInt24__renderLeadTrackEvent.effStartS, _ctx_renderSongPlanInt24__renderLeadTrackEvent.liftedBaseGain, true);
            } else {
              renderSongPlanInt24__mixLeadSegment(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, vSeg, _ctx_renderSongPlanInt24__renderLeadTrackEvent.effStartS, _ctx_renderSongPlanInt24__renderLeadTrackEvent.leadGainHere);
            }
          }
          function renderSongPlanInt24__renderLeadTrackEvent(_ctx_renderSongPlanInt24, ev, startS, evIdx) {
            /* @dqf:L5168 [= MESH] */
            var _ctx_renderSongPlanInt24__renderLeadTrackEvent = { "_ctx_renderSongPlanInt24": _ctx_renderSongPlanInt24, "baseRiffGain": undefined, "effHarmHaas": undefined, "effStartS": undefined, "isG2Note": undefined, "isHarmNote": undefined, "isLeadVoxNote": undefined, "isSoloRiffSec": undefined, "leadGainHere": undefined, "liftedBaseGain": undefined, "wantPrimaryNote": undefined };
            if ((ev.kind === "lv_vocal_note")) {
              var voxMask8 = (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.soloActive ? 255 : ((ev.stemMask8 !== undefined) ? (ev.stemMask8 & 255) : 255));
              if (((((!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.emitLeadVox) || (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.lvActive)) || (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.lvOps)) || ((voxMask8 & 64) === 0))) {
                return;
              }
              var lvSeedHere = (((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0);
              var lvRat = (Array.isArray(ev.ratio) ? ev.ratio : [1, 1]);
              var lvKey = [lvRat[0], lvRat[1], (ev.durPulses || 1), _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.lvCode12, (ev.vowelIdx || 0), (ev.nextVowelIdx || 0), (ev.consKind || 0), (ev.scoopOn ? 1 : 0), (ev.intakeBreath ? 1 : 0), _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicHz, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.gBps, lvSeedHere].join("|");
              var lvSeg = _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.lvSegCache[lvKey];
              if ((!lvSeg)) {
                lvSeg = _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.lvOps.renderLeadVocalSyllableInt24(ev, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.lvCode12, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicHz, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.gBps, lvSeedHere);
                _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.lvSegCache[lvKey] = lvSeg;
              }
              renderSongPlanInt24__pushLeadVoxSlab(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, lvSeg, startS, Math.max(16, Math.min(68, cleanZero(Math.trunc((ev.lvGainPct || 38))))));
              return;
            }
            if ((ev.kind === "hx_ear_candy")) {
              var candyMask8 = (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.soloActive ? 255 : ((ev.stemMask8 !== undefined) ? (ev.stemMask8 & 255) : 255));
              if (((!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.emitHarm) || ((candyMask8 & 32) === 0))) {
                return;
              }
              var candyDurMs = Math.max(180, (((ev.durPulses || 2) * _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs) - (ev.chordChangesNextBar ? 18 : 0)));
              var vlCandy = progPort.ops.buildVoiceLedChordTenths((ev.chordStage || { "rootNum": 1, "rootDen": 1, "minor": false }), _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicHz);
              var cRootT = ((vlCandy.bassTenths < 1050) ? (vlCandy.bassTenths * 2) : vlCandy.bassTenths);
              var candyGain = Math.max(12, Math.min(36, cleanZero(Math.trunc((ev.hxGainPct || 22)))));
              var candyPan = ((ev.hxPanSign !== undefined) ? cleanZero(Math.trunc(ev.hxPanSign)) : (-1));
              var candyWave = (((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.hasActiveDistCart && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.rigMode !== "dual_piano")) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.isNativeSynthGenre)) ? "dqf_dist" : "s20");
              if ((ev.candyKind === "bell_harm")) {
                var bellF = (ev.allowFifthNode ? (cleanZero(Math.trunc(((cRootT * 3)) / 2)) * 2) : (cRootT * 2));
                var _wbCap_23 = 1048576, _wbCnt_23 = 0;
                while ((bellF > 8800)) {
                  if (++_wbCnt_23 > _wbCap_23) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_23); }
                  bellF = cleanZero(Math.trunc((bellF) / 2));
                }
                renderSongPlanInt24__pushHarmSlab(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, [bellF], candyDurMs, candyWave, candyPan, 0, 760, false, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.verseDistCode), startS, candyGain, false, false);
              } else {
                var swVoices = (ev.allowFifthNode ? [cRootT, cleanZero(Math.trunc(((cRootT * 3)) / 2)), (cRootT * 2)] : [cRootT, (cRootT * 2)]);
                renderSongPlanInt24__pushHarmSlab(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, swVoices, candyDurMs, candyWave, candyPan, 0, 740, false, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.verseDistCode), startS, candyGain, false, false);
              }
              return;
            }
            var allowQ12Sub = Boolean(((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.bpm <= 210) && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.pulseSamples >= 2400)));
            var evOff12Here = ((allowQ12Sub && (ev.off12 !== undefined)) ? cleanZero(Math.trunc(ev.off12)) : ((allowQ12Sub && ev.subHalf) ? 6 : 0));
            var evDur12Here = ((allowQ12Sub && (ev.dur12 !== undefined)) ? cleanZero(Math.trunc(ev.dur12)) : ((ev.durPulses || 1) * 12));
            var evEndQ12 = (((ev.pulse * 12) + evOff12Here) + evDur12Here);
            var hasImmediateNextLead = ((evIdx !== undefined) && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.nextLeadQ12At[evIdx] <= evEndQ12));
            if ((ev.kind === "riff_note")) {
              var evMask8 = (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.soloActive ? 255 : ((ev.stemMask8 !== undefined) ? (ev.stemMask8 & 255) : ((((ev.stemMask4 === undefined) ? 15 : ev.stemMask4) & 15) | 240)));
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.isG2Note = Boolean(((ev.role === "verse_g2_dyad_answer") || (ev.overdubChannel === 5)));
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote = Boolean((ev.overdubChannel === 6));
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.isLeadVoxNote = Boolean((ev.overdubChannel === 7));
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.wantPrimaryNote = (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isLeadVoxNote ? (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.emitLeadVox && ((evMask8 & 64) !== 0)) : (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote ? (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.emitHarm && ((evMask8 & 32) !== 0)) : (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isG2Note ? (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.emitGtr2 && ((evMask8 & 16) !== 0)) : (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.emitLead && ((evMask8 & 1) !== 0)))));
              var hasHarmTwinInSong = Boolean(((((((!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isG2Note) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isLeadVoxNote)) && ev.harmonyRatio) && _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.playHarm) && ((evMask8 & 32) !== 0)));
              var wantHarmTwin = Boolean((hasHarmTwinInSong && _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.emitHarm));
              if (((!_ctx_renderSongPlanInt24__renderLeadTrackEvent.wantPrimaryNote) && (!wantHarmTwin))) {
                return;
              }
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.effStartS = ((evOff12Here > 0) ? Math.min((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.totalSamples - 1), (startS + cleanZero(Math.trunc(((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.pulseSamples * evOff12Here)) / 12)))) : startS);
              var spanMsQ12 = Math.max(32, cleanZero(Math.trunc(((evDur12Here * _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs)) / 12)));
              var chR = (ev.chordStage || { "rootNum": 1, "rootDen": 1 });
              var useParallelPower = Boolean(ev.palm);
              var foldedR = mPort.ops.resolveMelodicRatioWithGravity(ev.ratio, chR, cleanZero(Math.trunc((ev.relPulse || 0))), (ev.durPulses || 1), useParallelPower);
              var riffF = (truncDivV3((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * foldedR[0]), foldedR[1]) * (ev.octaveMul || 1));
              if (((!ev.palm) && (riffF < _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT))) {
                riffF = (riffF * 2);
              }
              var isLoudRiff = (Boolean(ev.loud) || _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.alwaysDistLead);
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec = ((ev.secKind === "bridge") || (ev.secKind === "climax"));
              var isVerseG2Answer = (ev.role === "verse_g2_dyad_answer");
              var isGentleOutroBell = (((ev.role === "outro_clean_bell") || (ev.role === "outro_drone_bloom")) || isVerseG2Answer);
              var useCartLead = Boolean((((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.rigMode !== "dual_piano") && _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.hasActiveDistCart) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.isNativeSynthGenre)));
              var isPreChorusLead = (ev.secKind === "prechorus");
              var activeLeadDist = (isGentleOutroBell ? _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.verseDistCode : ((isLoudRiff || ev.palm) ? _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.distCode : ((isPreChorusLead && _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.mainDistCfg) ? distPort.ops.encodeDist13({ "topology": Math.max(2, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.mainDistCfg.topology), "driveIdx": Math.max(3, (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.mainDistCfg.driveIdx - 1)), "midFocus": _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.mainDistCfg.midFocus, "cabBody": _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.mainDistCfg.cabBody, "sustainComp": Math.max(1, (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.mainDistCfg.sustainComp - 1)) }) : _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.verseLeadDistCode)));
              var noteWave = ((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.rigMode === "dual_piano") ? "piano_grand" : (useCartLead ? "dqf_dist" : renderSongPlanInt24__resolveSectionAmpWave(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, (Boolean(ev.loud) || (!isGentleOutroBell)), Boolean(ev.palm))));
              var alreadyOctLifted = ((ev.octaveMul || 1) >= 2);
              var isUpperNeckArp = (ev.role === "upper_neck_arp");
              var isUpperNeckChord = (ev.role === "upper_neck_chord");
              var isUpperNeckRole = Boolean((isUpperNeckArp || isUpperNeckChord));
              var baseTonicHere = _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT;
              if (((!ev.palm) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isLeadVoxNote))) {
                var leadFloorT = baseTonicHere;
                var maxLeadCeilT = (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec ? Math.min(5400, (baseTonicHere * 3)) : (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote ? Math.min(5400, (baseTonicHere * 3)) : Math.min(3680, cleanZero(Math.trunc(((baseTonicHere * 5)) / 2)))));
                var _wbCap_24 = 16, _wbCnt_24 = 0;
                while (((riffF < leadFloorT) && ((riffF * 2) <= maxLeadCeilT))) {
                  if (++_wbCnt_24 > _wbCap_24) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_24); }
                  riffF = (riffF * 2);
                }
                var _wbCap_25 = 16, _wbCnt_25 = 0;
                while ((((!isGentleOutroBell) && (riffF > maxLeadCeilT)) && (riffF > baseTonicHere))) {
                  if (++_wbCnt_25 > _wbCap_25) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_25); }
                  riffF = cleanZero(Math.trunc((riffF) / 2));
                }
              }
              var _wbCap_26 = 16, _wbCnt_26 = 0;
              while ((riffF > (baseTonicHere * 4))) {
                if (++_wbCnt_26 > _wbCap_26) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_26); }
                riffF = cleanZero(Math.trunc((riffF) / 2));
              }
              var relPulseHere = cleanZero(Math.trunc((ev.relPulse || 0)));
              var isUpstrokePick = (((relPulseHere & 1) === 1) ? 1 : 0);
              var humanPickVel = (isUpstrokePick ? (isLoudRiff ? 840 : 795) : ((relPulseHere === 0) ? (isLoudRiff ? 975 : 930) : (isLoudRiff ? 930 : 885)));
              if (ev.palm) {
                var riserSt = (((ev.chugRiserStep !== undefined) && (ev.chugRiserStep >= 0)) ? cleanZero(Math.trunc(ev.chugRiserStep)) : (-1));
                if ((riserSt >= 0)) {
                  humanPickVel = Math.min(1024, (860 + (riserSt * 24)));
                } else if (((ev.secKind === "prechorus") || isLoudRiff)) {
                  humanPickVel = Math.min(1015, (890 + (relPulseHere * 16)));
                } else {
                  humanPickVel = Math.max(humanPickVel, 885);
                }
              }
              var humanArticActive = (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.bpm <= 260);
              var pickWeylHash = prngPort.ops.mixU32(((((((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0) ^ Math.imul(((relPulseHere + ((ev.phraseIdx & 1) * 16)) + 1), 2246822519))) >>> 0));
              var pickPosVar = (humanArticActive ? ((pickWeylHash % 3) - 1) : 0);
              var isConnectedFollow = Boolean((((((humanArticActive && (evIdx !== undefined)) && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.prevConnectedLead[evIdx] === 1)) && (!ev.palm)) && (!isUpperNeckRole)) && (noteWave === "dqf_dist")));
              var useLegatoSlur = Boolean((((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.leadArtic === "legato_slide") && isConnectedFollow) && ((evDur12Here <= 12) && (((((pickWeylHash) >>> 0) >>> (3)) & 3) === 3))));
              var effGraceRatio = (ev.graceFromRatio || null);
              if ((((((((((humanArticActive && (!effGraceRatio)) && ((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.leadArtic === "legato_slide") || ((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.leadArtic === "rare_bend") && _ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec))) && (noteWave === "dqf_dist")) && (!ev.palm)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isG2Note)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isLeadVoxNote)) && ((ev.durPulses || 1) >= 3)) && (((((pickWeylHash) >>> 0) >>> (5)) % 4) === 0))) {
                effGraceRatio = [(foldedR[0] * 8), (foldedR[1] * 9)];
              }
              var allowSlideHere = Boolean(((effGraceRatio && (((ev.durPulses || 1) * _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs) > 130)) && ((Boolean(ev.transitionSlide) || (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.leadArtic === "legato_slide")) || (((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.leadArtic === "rare_bend") && _ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec) && ((ev.durPulses || 1) >= 2)))));
              var nxtChR = (ev.nextChordStage || chR);
              var barChordChanges = Boolean((((ev.chordChangesNextBar || (nxtChR.rootNum !== chR.rootNum)) || (nxtChR.rootDen !== chR.rootDen)) || (Boolean(nxtChR.minor) !== Boolean(chR.minor))));
              var barPulsesHere = (((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.phrases && (ev.phraseIdx !== undefined)) && _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.phrases[ev.phraseIdx]) ? _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.phrases[ev.phraseIdx].pulses : (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.barLen || 8));
              var endsAtChordChange = Boolean((barChordChanges && ((((relPulseHere * 12) + evOff12Here) + evDur12Here) >= (barPulsesHere * 12))));
              var isSparseOutroLead = Boolean((((ev.secKind === "outro") && (!ev.palm)) && (!hasImmediateNextLead)));
              var isOutroUnisonStab = (ev.role === "outro_unison_stab");
              var isBridgeSoloVoice = (ev.role === "hx_bridge_solo");
              var useFretMute = false;
              var upperArpRingBonus = ((isUpperNeckArp && (!endsAtChordChange)) ? Math.min(340, Math.max(120, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs)) : ((isUpperNeckChord && (!endsAtChordChange)) ? Math.min(260, Math.max(90, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs * 80)) / 100)))) : 0));
              var outroLetRingBonus = ((isSparseOutroLead && (!endsAtChordChange)) ? Math.min(380, Math.max(180, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs)) : ((isBridgeSoloVoice && (!endsAtChordChange)) ? Math.min(280, Math.max(95, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs)) : upperArpRingBonus));
              var noteDurMs = Math.max(56, (ev.palm ? (spanMsQ12 + (endsAtChordChange ? 12 : Math.min(48, Math.max(20, cleanZero(Math.trunc((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs) / 3)))))) : (endsAtChordChange ? Math.max(64, (spanMsQ12 + 16)) : ((spanMsQ12 + outroLetRingBonus) + (hasImmediateNextLead ? Math.min(140, Math.max(48, cleanZero(Math.trunc((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs) / 2)))) : Math.min(240, Math.max(80, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs * 85)) / 100)))))))));
              var useResidualCarry = Boolean((isSparseOutroLead || useLegatoSlur));
              var panRiff = (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote ? ((ev.hxPanSign !== undefined) ? cleanZero(Math.trunc(ev.hxPanSign)) : (-1)) : (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isG2Note ? 1 : (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useKeyboardRhythm ? 1 : ((ev.role === "gate2_octave") ? (-1) : 0))));
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.baseRiffGain = ((_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote && (ev.hxGainPct !== undefined)) ? cleanZero(Math.trunc(ev.hxGainPct)) : ((ev.ch1TuckGainPct !== undefined) ? cleanZero(Math.trunc(ev.ch1TuckGainPct)) : (ev.palm ? (((ev.chugRiserStep !== undefined) && (ev.chugRiserStep >= 0)) ? (38 + Math.min(8, ev.chugRiserStep)) : (((ev.secKind === "prechorus") || isLoudRiff) ? 38 : 34)) : (isVerseG2Answer ? 28 : (((ev.role === "outro_clean_bell") || (ev.role === "outro_drone_bloom")) ? 30 : (isLoudRiff ? 38 : 35))))));
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.liftedBaseGain = ((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.soloLiftOn && _ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec) ? cleanZero(Math.trunc(((_ctx_renderSongPlanInt24__renderLeadTrackEvent.baseRiffGain * 115)) / 100)) : _ctx_renderSongPlanInt24__renderLeadTrackEvent.baseRiffGain);
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.leadGainHere = renderSongPlanInt24__scaleLeadGain(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, _ctx_renderSongPlanInt24__renderLeadTrackEvent.baseRiffGain, _ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec);
              var effNoteVib = Boolean((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.allowLeadVib || ev.hxVibrato));
              _ctx_renderSongPlanInt24__renderLeadTrackEvent.effHarmHaas = Boolean(ev.hxHaasWide);
              var activeVoiceCount = 1;
              var graceF = 0;
              if (allowSlideHere) {
                var gfFold = mPort.ops.resolveMelodicRatioWithGravity(effGraceRatio, chR, relPulseHere, 1, false);
                if (((gfFold[0] === foldedR[0]) && (gfFold[1] === foldedR[1]))) {
                  gfFold = mPort.ops.foldOctaveRatio((foldedR[0] * 8), (foldedR[1] * 9));
                }
                var gfCents = mPort.ops.centsTenthsFromRatio(gfFold[0], gfFold[1]);
                var gfIvs = ((Array.isArray(chR.intervals) && (chR.intervals.length > 0)) ? chR.intervals : [[1, 1], (chR.minor ? [6, 5] : [5, 4]), [3, 2]]);
                var gfClashes = false;
                for (var gfi = 0; gfi < gfIvs.length; gfi++) {
                  var gCt = mPort.ops.foldOctaveRatio(((chR.rootNum || 1) * gfIvs[gfi][0]), ((chR.rootDen || 1) * gfIvs[gfi][1]));
                  var gCc = mPort.ops.centsTenthsFromRatio(gCt[0], gCt[1]);
                  var gDf = Math.min(Math.abs((gfCents - gCc)), (12000 - Math.abs((gfCents - gCc))));
                  if (((gDf >= 160) && (gDf <= 1380))) {
                    gfClashes = true;
                    break;
                  }
                }
                if ((!gfClashes)) {
                  graceF = (truncDivV3((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * gfFold[0]), gfFold[1]) * (ev.octaveMul || 1));
                  var _wbCap_27 = 16, _wbCnt_27 = 0;
                  while (((graceF < cleanZero(Math.trunc(((riffF * 3)) / 4))) && ((graceF * 2) <= 9200))) {
                    if (++_wbCnt_27 > _wbCap_27) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_27); }
                    graceF = (graceF * 2);
                  }
                  var _wbCap_28 = 16, _wbCnt_28 = 0;
                  while (((graceF > cleanZero(Math.trunc(((riffF * 4)) / 3))) && (graceF > baseTonicHere))) {
                    if (++_wbCnt_28 > _wbCap_28) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_28); }
                    graceF = cleanZero(Math.trunc((graceF) / 2));
                  }
                  graceF = Math.max(cleanZero(Math.trunc(((riffF * 7)) / 8)), Math.min(cleanZero(Math.trunc(((riffF * 9)) / 8)), graceF));
                }
              }
              if (((allowSlideHere && (graceF > 0)) && (graceF !== riffF))) {
                var slideWave = noteWave;
                if ((ev.obliquePedalBend && (!ev.palm))) {
                  var pedalTopF = Math.min(14080, cleanZero(Math.trunc(((riffF * 3)) / 2)));
                  activeVoiceCount = 2;
                  if (_ctx_renderSongPlanInt24__renderLeadTrackEvent.wantPrimaryNote) {
                    renderSongPlanInt24__renderLeadTrackEvent__emitPrimaryRiffVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, [riffF, pedalTopF], noteDurMs, slideWave, panRiff, graceF, humanPickVel, effNoteVib, activeLeadDist, isUpstrokePick, false, true, false, pickPosVar, useResidualCarry, false, false));
                  }
                } else if (_ctx_renderSongPlanInt24__renderLeadTrackEvent.wantPrimaryNote) {
                  renderSongPlanInt24__renderLeadTrackEvent__emitPrimaryRiffVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, [riffF], noteDurMs, slideWave, panRiff, graceF, humanPickVel, effNoteVib, activeLeadDist, isUpstrokePick, false, false, false, pickPosVar, useResidualCarry, false, useLegatoSlur));
                }
              } else {
                var rVoices = [riffF];
                var phHere = ((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.phrases && (ev.phraseIdx !== undefined)) ? _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.phrases[ev.phraseIdx] : null);
                var isOctaveIntroHook = Boolean(((phHere && (phHere.introStage === "octave_dyad_halftime_drop")) && (!ev.palm)));
                if ((((isUpperNeckChord && Array.isArray(ev.upperChordRatios)) && (ev.upperChordRatios.length >= 2)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                  var upVoices = [];
                  var upFloor = baseTonicHere;
                  var upPrev = 0;
                  for (var uci = 0; uci < ev.upperChordRatios.length; uci++) {
                    var ucR = ev.upperChordRatios[uci];
                    var ucF = truncDivV3((baseTonicHere * ucR[0]), ucR[1]);
                    var _wbCap_29 = 16, _wbCnt_29 = 0;
                    while (((ucF < upFloor) && ((ucF * 2) <= 5600))) {
                      if (++_wbCnt_29 > _wbCap_29) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_29); }
                      ucF = (ucF * 2);
                    }
                    var _wbCap_30 = 16, _wbCnt_30 = 0;
                    while (((ucF <= upPrev) && ((ucF * 2) <= 6200))) {
                      if (++_wbCnt_30 > _wbCap_30) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_30); }
                      ucF = (ucF * 2);
                    }
                    var _wbCap_31 = 16, _wbCnt_31 = 0;
                    while (((ucF > 5600) && (cleanZero(Math.trunc((ucF) / 2)) > upPrev))) {
                      if (++_wbCnt_31 > _wbCap_31) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_31); }
                      ucF = cleanZero(Math.trunc((ucF) / 2));
                    }
                    upVoices.push(ucF);
                    if ((ucF > upPrev)) {
                      upPrev = ucF;
                    }
                  }
                  rVoices = upVoices;
                } else if ((isOutroUnisonStab && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                  var stabRootF = riffF;
                  var _wbCap_32 = 1048576, _wbCnt_32 = 0;
                  while (((stabRootF > (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * 2)) && (stabRootF > 1400))) {
                    if (++_wbCnt_32 > _wbCap_32) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_32); }
                    stabRootF = cleanZero(Math.trunc((stabRootF) / 2));
                  }
                  if ((stabRootF < _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT)) {
                    stabRootF = (stabRootF * 2);
                  }
                  rVoices = [stabRootF, cleanZero(Math.trunc(((stabRootF * 3)) / 2))];
                } else if ((isVerseG2Answer && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                  rVoices = [riffF, Math.min(14080, cleanZero(Math.trunc(((riffF * 3)) / 2)))];
                } else if (((noteWave === "piano_grand") && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.rigMode === "dual_piano"))) {
                  rVoices = [cleanZero(Math.trunc((riffF) / 2)), riffF];
                } else if ((((((((!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isG2Note)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isLeadVoxNote)) && (!isBridgeSoloVoice)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useKeyboardRhythm)) && _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useGenreQsp) && (isLoudRiff && (noteWave === "dqf_dist")))) {
                  var rRootMid = ((riffF > (baseTonicHere * 2)) ? cleanZero(Math.trunc((riffF) / 2)) : riffF);
                  rVoices = (ev.palm ? [rRootMid, cleanZero(Math.trunc(((rRootMid * 3)) / 2))] : [rRootMid, (rRootMid * 2)]);
                } else if ((((((!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useKeyboardRhythm)) && _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useGenreQsp) && (!hasHarmTwinInSong)) && (isOctaveIntroHook || ((ev.role === "gate2_octave") && (((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.genreCfg.voicingMode === 1) || (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.genreCfg.voicingMode === 2)) || (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.genreCfg.voicingMode === 5)))))) {
                  rVoices = [riffF, cleanZero(Math.trunc(((riffF * 3)) / 2))];
                }
                activeVoiceCount = rVoices.length;
                var kxPreChorusPinch = Boolean(((((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.kxCfg.guitarWallMode === 3)) && ev.isSectionEndBar) && ev.leadsIntoLoud) && (!hasImmediateNextLead)));
                var usePinchSqueal = Boolean((((((ev.pinchHarmonic || kxPreChorusPinch) && ((isLoudRiff || _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.alwaysDistLead) || kxPreChorusPinch)) && (activeVoiceCount === 1)) && (!ev.palm)) && (noteWave === "dqf_dist")));
                var palmVoicesHere = ((ev.palm && (noteWave === "dqf_dist")) ? [riffF, cleanZero(Math.trunc(((riffF * 3)) / 2))] : rVoices);
                if (_ctx_renderSongPlanInt24__renderLeadTrackEvent.wantPrimaryNote) {
                  renderSongPlanInt24__renderLeadTrackEvent__emitPrimaryRiffVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, palmVoicesHere, noteDurMs, noteWave, (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.useApcNativeDelay ? (-1) : panRiff), 0, humanPickVel, ((effNoteVib || usePinchSqueal) && (!ev.palm)), activeLeadDist, isUpstrokePick, useFretMute, false, usePinchSqueal, pickPosVar, useResidualCarry, Boolean(ev.palm), Boolean(((useLegatoSlur && (!ev.palm)) && (activeVoiceCount === 1)))));
                }
              }
              var isChugLocked = Boolean(((ev.palm || (activeVoiceCount > 2)) || (noteWave === "wall_fuzz")));
              var durPNow = (ev.durPulses || 1);
              var isLowIntroPluck = Boolean(((((!isLoudRiff) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec)) && ((ev.secKind === "intro") || (ev.secKind === "breakdown"))) && (riffF < (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * 2))));
              var isSparseThrow = Boolean(((!isLowIntroPluck) && ((!hasImmediateNextLead) || (durPNow >= 2))));
              var resolvedHarmRel = (ev.harmonyRatio ? mPort.ops.resolveHarmonyRatioWithGravity(foldedR, ev.harmonyRatio, chR) : null);
              var leadCentsHere = mPort.ops.centsTenthsFromRatio(foldedR[0], foldedR[1]);
              var harmCentsHere = (resolvedHarmRel ? mPort.ops.centsTenthsFromRatio((foldedR[0] * resolvedHarmRel[0]), (foldedR[1] * resolvedHarmRel[1])) : (-1));
              if ((((_ctx_renderSongPlanInt24__renderLeadTrackEvent.wantPrimaryNote && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isG2Note)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isHarmNote)) && (!_ctx_renderSongPlanInt24__renderLeadTrackEvent.isLeadVoxNote))) {
                _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.leadDelayNotes.push({ "startSample": startS, "endSample": (startS + (durPNow * _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": leadCentsHere, "harmCentsTenths": harmCentsHere, "chugLock": isChugLocked, "skipFeed": (!isSparseThrow) });
              }
              if ((wantHarmTwin && resolvedHarmRel)) {
                var harmF = truncDivV3((riffF * resolvedHarmRel[0]), resolvedHarmRel[1]);
                var maxHarmCeilT = (_ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec ? Math.min(13600, (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * 4)) : Math.min(11400, (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * 3)));
                var _wbCap_33 = 1048576, _wbCnt_33 = 0;
                while (((harmF > maxHarmCeilT) && (harmF > _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT))) {
                  if (++_wbCnt_33 > _wbCap_33) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_33); }
                  harmF = cleanZero(Math.trunc((harmF) / 2));
                }
                if ((((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 2)) && (harmF > cleanZero(Math.trunc(((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * 9)) / 4)))) && (ev.hxPanSign === undefined))) {
                  harmF = cleanZero(Math.trunc((harmF) / 2));
                }
                var harmPan = ((ev.hxPanSign !== undefined) ? cleanZero(Math.trunc(ev.hxPanSign)) : ((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 2)) ? (-1) : (-1)));
                var harmGainBase = ((ev.hxGainPct !== undefined) ? cleanZero(Math.trunc(ev.hxGainPct)) : ((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.kxCfg.guitarWallMode >= 2)) ? 16 : 15));
                var harmStartS = _ctx_renderSongPlanInt24__renderLeadTrackEvent.effStartS;
                var harmDistUse = (((noteWave === "dqf_dist") && isLoudRiff) ? _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.rightWallDistCode : activeLeadDist);
                var harmCombVar = ((pickPosVar === 0) ? 1 : (-pickPosVar));
                renderSongPlanInt24__pushHarmSlab(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, [harmF], Math.max(36, (noteDurMs - 11)), noteWave, harmPan, 0, 825, effNoteVib, harmDistUse, (isUpstrokePick ^ 1), useFretMute, false, false, harmCombVar, false), harmStartS, harmGainBase, _ctx_renderSongPlanInt24__renderLeadTrackEvent.isSoloRiffSec, _ctx_renderSongPlanInt24__renderLeadTrackEvent.effHarmHaas);
              }
              return;
            }
            if (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.emitLead) {
              var ch = (ev.chordStage || { "rootNum": 1, "rootDen": 1, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] });
              var vlLead = progPort.ops.buildVoiceLedChordTenths(ch, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicHz);
              var isLoudOrb = (((ev.mvt === 1) || (ev.mvt === 2)) || _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.alwaysDistLead);
              var isSoloOrb = (ev.mvt === 2);
              var orbDistCode = (isLoudOrb ? _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.distCode : _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.verseDistCode);
              var orbLeadWave = ((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.rigMode === "dual_piano") ? "piano_grand" : (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.hasActiveDistCart ? "dqf_dist" : _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.wMode));
              var orbDriveHere = ((((orbLeadWave === "dqf_dist") && (orbDistCode >= 4096)) && (orbDistCode < 8192)) ? ((((orbDistCode) >>> 0) >>> (3)) & 7) : 0);
              var orbDistLock = Boolean((((isLoudOrb || (orbLeadWave === "fuzz")) || (orbLeadWave === "wall_fuzz")) || ((orbLeadWave === "dqf_dist") && (orbDriveHere >= 3))));
              if (((ev.pair[0] === 0) && (ev.pair[1] === 0))) {
                var p7Voices = (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.playChords ? [vlLead.voiceTenths[0], vlLead.voiceTenths[(vlLead.voiceTenths.length - 1)]] : vlLead.voiceTenths);
                var p7Seg = renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, p7Voices, ((ev.durPulses * _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs) + 190), orbLeadWave, 0, 0, 880, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.allowLeadVib, orbDistCode);
                renderSongPlanInt24__mixLeadSegment(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, p7Seg, startS, renderSongPlanInt24__scaleLeadGain(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, 30, isSoloOrb));
                _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.leadDelayNotes.push({ "startSample": startS, "endSample": (startS + ((ev.durPulses || 1) * _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": mPort.ops.centsTenthsFromRatio(ch.rootNum, ch.rootDen), "harmCentsTenths": (-1), "chugLock": true });
              } else {
                var rInfo = mPort.ops.pairToRatioInfo(ev.pair[0], ev.pair[1]);
                var transNum = (rInfo.num * ch.rootNum);
                var transDen = (rInfo.den * ch.rootDen);
                var folded = mPort.ops.foldOctaveRatio(transNum, transDen);
                var leadF = truncDivV3((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * folded[0]), folded[1]);
                if ((((orbLeadWave === "piano_grand") || ((orbLeadWave === "dqf_dist") && isSoloOrb)) && (leadF < (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * 2)))) {
                  leadF = (leadF * 2);
                } else if (((ev.mvt === 2) || (((ev.op >= 1) && (ev.op <= 4)) && (leadF < cleanZero(Math.trunc(((_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * 5)) / 4)))))) {
                  leadF = (leadF * 2);
                }
                var _wbCap_34 = 1048576, _wbCnt_34 = 0;
                while ((leadF > (_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.tonicT * 4))) {
                  if (++_wbCnt_34 > _wbCap_34) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_34); }
                  leadF = cleanZero(Math.trunc((leadF) / 2));
                }
                var panDir = ((ev.op === 0) ? (-1) : 1);
                var orbTailMs = (hasImmediateNextLead ? 12 : 110);
                var lSeg = renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, [leadF], ((ev.durPulses * _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.plan.pulseMs) + orbTailMs), orbLeadWave, panDir, 0, 920, _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.allowLeadVib, orbDistCode);
                renderSongPlanInt24__mixLeadSegment(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, lSeg, startS, renderSongPlanInt24__scaleLeadGain(_ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24, ((ev.op === 0) ? 26 : (isLoudOrb ? 32 : 28)), isSoloOrb));
                var orbSparseThrow = Boolean(((!hasImmediateNextLead) || ((ev.durPulses || 1) >= 2)));
                _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.leadDelayNotes.push({ "startSample": startS, "endSample": (startS + ((ev.durPulses || 1) * _ctx_renderSongPlanInt24__renderLeadTrackEvent._ctx_renderSongPlanInt24.pulseSamples)), "centsTenths": mPort.ops.centsTenthsFromRatio(folded[0], folded[1]), "harmCentsTenths": (-1), "chugLock": orbDistLock, "skipFeed": (!orbSparseThrow) });
              }
            }
          }
          function renderSongPlanInt24__resolveChorusCymbal(_ctx_renderSongPlanInt24, defaultCym) {
            /* @dqf:L5467 [= MESH] */
            return (_ctx_renderSongPlanInt24.useCrashRideHere ? (_ctx_renderSongPlanInt24.isElecKit ? "crash_elec" : "crash_ride") : defaultCym);
          }
          function renderSongPlanInt24(plan, opts) {
            /* @dqf:L5473 [= MESH] */
            var _ctx_renderSongPlanInt24 = { "plan": plan, "activeSnareStyle": undefined, "activeTransModeRender": undefined, "allowLeadVib": undefined, "alwaysDistLead": undefined, "ampVoicing": undefined, "backupVoxSlabs": undefined, "bassMixPct": undefined, "bassQueue": undefined, "bassVfCode12": undefined, "cache": undefined, "ch2StrumQueue": undefined, "cymbalCode": undefined, "cymbalTrimPct": undefined, "distCode": undefined, "drumCache": undefined, "drumMixPct": undefined, "emitGtr2": undefined, "emitHarm": undefined, "emitLead": undefined, "emitLeadVox": undefined, "fsCode12": undefined, "gBps": undefined, "genreCfg": undefined, "gtr2Slabs": undefined, "gwCode12": undefined, "harmSlabs": undefined, "hasActiveDistCart": undefined, "humanPocketSeed": undefined, "isElecKit": undefined, "isNativeSynthGenre": undefined, "keysDelayNotes": undefined, "keysDstL": undefined, "keysDstR": undefined, "keysMixPct": undefined, "kickStarts": undefined, "kxActive": undefined, "kxCfg": undefined, "kxDrumElec": undefined, "kxDrumPh": undefined, "kxDrumRelB": undefined, "lastOpenHatGainPct": undefined, "lastOpenHatKind": undefined, "lastOpenHatStart": undefined, "leadArtic": undefined, "leadDelayNotes": undefined, "leadDstL": undefined, "leadDstR": undefined, "leadMixPct": undefined, "leadNoteQueue": undefined, "leadVoxSlabs": undefined, "listenFullStudio": undefined, "lvActive": undefined, "lvCode12": undefined, "lvOps": undefined, "lvSegCache": undefined, "mainDistCfg": undefined, "mixL": undefined, "mixR": undefined, "nextLeadQ12At": undefined, "o": undefined, "openHatEndSample": undefined, "padTailMs": undefined, "pickupModeOpt": undefined, "pingPongEvents": undefined, "planTimeSig": undefined, "playBass": undefined, "playChords": undefined, "playHarm": undefined, "playLead": undefined, "pocketMask8Opt": undefined, "powerWallMode": undefined, "prevConnectedLead": undefined, "pulseSamples": undefined, "rigMode": undefined, "rightAmpVoicing": undefined, "rightWallDistCode": undefined, "soloActive": undefined, "soloLiftOn": undefined, "tfCode12": undefined, "tonicHz": undefined, "tonicT": undefined, "totalSamples": undefined, "useApcNativeDelay": undefined, "useCrashRideHere": undefined, "useGenreQsp": undefined, "useKeyboardRhythm": undefined, "usePedalDrone": undefined, "verseDistCode": undefined, "verseLeadDistCode": undefined, "vfCode12": undefined, "voiceBank": undefined, "wMode": undefined };
            var t0 = 0;
            _ctx_renderSongPlanInt24.o = (opts || {});
            _ctx_renderSongPlanInt24.listenFullStudio = Boolean(_ctx_renderSongPlanInt24.o.listenFullStudio);
            _ctx_renderSongPlanInt24.ampVoicing = clampIntV3(cleanZero(Math.trunc((_ctx_renderSongPlanInt24.o.ampVoicing || 0))), 0, 2);
            _ctx_renderSongPlanInt24.rightAmpVoicing = ((_ctx_renderSongPlanInt24.ampVoicing === 1) ? 2 : ((_ctx_renderSongPlanInt24.ampVoicing === 2) ? 1 : (_ctx_renderSongPlanInt24.listenFullStudio ? 1 : 0)));
            _ctx_renderSongPlanInt24.playLead = (_ctx_renderSongPlanInt24.o.lead !== false);
            _ctx_renderSongPlanInt24.playChords = (_ctx_renderSongPlanInt24.o.chords !== false);
            _ctx_renderSongPlanInt24.playBass = (_ctx_renderSongPlanInt24.o.bass !== false);
            var playDrum = (_ctx_renderSongPlanInt24.o.drum !== false);
            var playGtr2 = (_ctx_renderSongPlanInt24.o.gtr2 !== false);
            _ctx_renderSongPlanInt24.playHarm = (_ctx_renderSongPlanInt24.o.harm !== false);
            var playLeadVox = (_ctx_renderSongPlanInt24.o.leadvox !== false);
            var playBackupVox = (_ctx_renderSongPlanInt24.o.backupvox !== false);
            _ctx_renderSongPlanInt24.tonicHz = cleanZero(Math.trunc((_ctx_renderSongPlanInt24.o.tonicHz || 264)));
            _ctx_renderSongPlanInt24.tonicT = (_ctx_renderSongPlanInt24.tonicHz * 10);
            _ctx_renderSongPlanInt24.wMode = (_ctx_renderSongPlanInt24.o.waveMode || "s20");
            _ctx_renderSongPlanInt24.gBps = cleanZero(Math.trunc((_ctx_renderSongPlanInt24.o.gainBps || 7800)));
            _ctx_renderSongPlanInt24.genreCfg = ((_ctx_renderSongPlanInt24.plan.genreCode29 > 0) ? genrePort.ops.decodeCartridge29(_ctx_renderSongPlanInt24.plan.genreCode29) : null);
            _ctx_renderSongPlanInt24.useGenreQsp = Boolean((_ctx_renderSongPlanInt24.plan.useCyclicRiff && _ctx_renderSongPlanInt24.genreCfg));
            _ctx_renderSongPlanInt24.rigMode = (_ctx_renderSongPlanInt24.o.rigMode || "genre_native");
            var pianoComp = (_ctx_renderSongPlanInt24.o.pianoComp || "auto");
            _ctx_renderSongPlanInt24.pickupModeOpt = (((_ctx_renderSongPlanInt24.o.pickupMode !== undefined) && (_ctx_renderSongPlanInt24.o.pickupMode >= 0)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.pickupMode)) : (-1));
            _ctx_renderSongPlanInt24.leadArtic = (_ctx_renderSongPlanInt24.o.leadArtic || "head_on");
            _ctx_renderSongPlanInt24.allowLeadVib = (_ctx_renderSongPlanInt24.leadArtic !== "head_on");
            _ctx_renderSongPlanInt24.leadMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.leadMixPct !== undefined) ? _ctx_renderSongPlanInt24.o.leadMixPct : 100)))));
            _ctx_renderSongPlanInt24.keysMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.keysMixPct !== undefined) ? _ctx_renderSongPlanInt24.o.keysMixPct : 100)))));
            _ctx_renderSongPlanInt24.bassMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.bassMixPct !== undefined) ? _ctx_renderSongPlanInt24.o.bassMixPct : 100)))));
            _ctx_renderSongPlanInt24.drumMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.drumMixPct !== undefined) ? _ctx_renderSongPlanInt24.o.drumMixPct : 100)))));
            var gtr2MixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.gtr2MixPct !== undefined) ? _ctx_renderSongPlanInt24.o.gtr2MixPct : 100)))));
            var harmMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.harmMixPct !== undefined) ? _ctx_renderSongPlanInt24.o.harmMixPct : 100)))));
            var leadVoxMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.leadVoxMixPct !== undefined) ? _ctx_renderSongPlanInt24.o.leadVoxMixPct : 100)))));
            var backupVoxMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.backupVoxMixPct !== undefined) ? _ctx_renderSongPlanInt24.o.backupVoxMixPct : 100)))));
            _ctx_renderSongPlanInt24.soloLiftOn = (_ctx_renderSongPlanInt24.o.soloLift !== false);
            if ((_ctx_renderSongPlanInt24.leadMixPct === 0)) {
              _ctx_renderSongPlanInt24.playLead = false;
            }
            if ((_ctx_renderSongPlanInt24.keysMixPct === 0)) {
              _ctx_renderSongPlanInt24.playChords = false;
            }
            if ((_ctx_renderSongPlanInt24.bassMixPct === 0)) {
              _ctx_renderSongPlanInt24.playBass = false;
            }
            if ((_ctx_renderSongPlanInt24.drumMixPct === 0)) {
              playDrum = false;
            }
            if ((gtr2MixPct === 0)) {
              playGtr2 = false;
            }
            if ((harmMixPct === 0)) {
              _ctx_renderSongPlanInt24.playHarm = false;
            }
            if ((leadVoxMixPct === 0)) {
              playLeadVox = false;
            }
            if ((backupVoxMixPct === 0)) {
              playBackupVox = false;
            }
            var core4BusCnt = ((((_ctx_renderSongPlanInt24.playLead ? 1 : 0) + (_ctx_renderSongPlanInt24.playChords ? 1 : 0)) + (_ctx_renderSongPlanInt24.playBass ? 1 : 0)) + (playDrum ? 1 : 0));
            var explicit8Opts = ((((_ctx_renderSongPlanInt24.o.gtr2 !== undefined) || (_ctx_renderSongPlanInt24.o.harm !== undefined)) || (_ctx_renderSongPlanInt24.o.leadvox !== undefined)) || (_ctx_renderSongPlanInt24.o.backupvox !== undefined));
            if (((!explicit8Opts) && (core4BusCnt <= 1))) {
              playGtr2 = _ctx_renderSongPlanInt24.playChords;
              _ctx_renderSongPlanInt24.playHarm = _ctx_renderSongPlanInt24.playLead;
              playLeadVox = _ctx_renderSongPlanInt24.playLead;
              playBackupVox = _ctx_renderSongPlanInt24.playChords;
            }
            var activeBusCount = ((((((((_ctx_renderSongPlanInt24.playLead ? 1 : 0) + (_ctx_renderSongPlanInt24.playChords ? 1 : 0)) + (_ctx_renderSongPlanInt24.playBass ? 1 : 0)) + (playDrum ? 1 : 0)) + (playGtr2 ? 1 : 0)) + (_ctx_renderSongPlanInt24.playHarm ? 1 : 0)) + (playLeadVox ? 1 : 0)) + (playBackupVox ? 1 : 0));
            _ctx_renderSongPlanInt24.soloActive = Boolean(((_ctx_renderSongPlanInt24.o.soloActive || (activeBusCount === 1)) || ((!explicit8Opts) && (core4BusCnt === 1))));
            var onlyStem = String((_ctx_renderSongPlanInt24.o._onlyStem || ""));
            var rawPreBus = Boolean(_ctx_renderSongPlanInt24.o._rawPreBus);
            var collectOverdubSlabsOnly = (rawPreBus && (onlyStem === "overdubs"));
            var emitChords = (_ctx_renderSongPlanInt24.playChords && ((!onlyStem) || (onlyStem === "chords")));
            _ctx_renderSongPlanInt24.emitLead = (_ctx_renderSongPlanInt24.playLead && ((!onlyStem) || (onlyStem === "lead")));
            var emitDrum = (playDrum && ((!onlyStem) || (onlyStem === "drums")));
            var emitBass = (_ctx_renderSongPlanInt24.playBass && ((!onlyStem) || (onlyStem === "bass")));
            _ctx_renderSongPlanInt24.emitGtr2 = (collectOverdubSlabsOnly || (playGtr2 && ((!onlyStem) || (onlyStem === "gtr2"))));
            _ctx_renderSongPlanInt24.emitHarm = (collectOverdubSlabsOnly || (_ctx_renderSongPlanInt24.playHarm && ((!onlyStem) || (onlyStem === "harm"))));
            _ctx_renderSongPlanInt24.emitLeadVox = (collectOverdubSlabsOnly || (playLeadVox && ((!onlyStem) || (onlyStem === "leadvox"))));
            var emitBackupVox = (collectOverdubSlabsOnly || (playBackupVox && ((!onlyStem) || (onlyStem === "backupvox"))));
            var rigLocked = Boolean(_ctx_renderSongPlanInt24.o.rigLocked);
            _ctx_renderSongPlanInt24.gwCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.gwCode12)) === "number") && (_ctx_renderSongPlanInt24.o.gwCode12 >= 77824)) && (_ctx_renderSongPlanInt24.o.gwCode12 < 81920)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.gwCode12)) : (((((typeof (_ctx_renderSongPlanInt24.plan.gwCode12)) === "number") && (_ctx_renderSongPlanInt24.plan.gwCode12 >= 77824)) && (_ctx_renderSongPlanInt24.plan.gwCode12 < 81920)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.plan.gwCode12)) : 0));
            _ctx_renderSongPlanInt24.tfCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.tfCode12)) === "number") && (_ctx_renderSongPlanInt24.o.tfCode12 >= 86016)) && (_ctx_renderSongPlanInt24.o.tfCode12 < 90112)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.tfCode12)) : (((((typeof (_ctx_renderSongPlanInt24.plan.tfCode12)) === "number") && (_ctx_renderSongPlanInt24.plan.tfCode12 >= 86016)) && (_ctx_renderSongPlanInt24.plan.tfCode12 < 90112)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.plan.tfCode12)) : 0));
            _ctx_renderSongPlanInt24.fsCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.fsCode12)) === "number") && (_ctx_renderSongPlanInt24.o.fsCode12 >= 94208)) && (_ctx_renderSongPlanInt24.o.fsCode12 < 98304)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.fsCode12)) : 0);
            _ctx_renderSongPlanInt24.vfCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.vfCode12)) === "number") && (_ctx_renderSongPlanInt24.o.vfCode12 >= 98304)) && (_ctx_renderSongPlanInt24.o.vfCode12 < 102400)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.vfCode12)) : 0);
            _ctx_renderSongPlanInt24.bassVfCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.bassVfCode12)) === "number") && (_ctx_renderSongPlanInt24.o.bassVfCode12 >= 98304)) && (_ctx_renderSongPlanInt24.o.bassVfCode12 < 102400)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.bassVfCode12)) : 0);
            _ctx_renderSongPlanInt24.rsCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.rsCode12)) === "number") && (_ctx_renderSongPlanInt24.o.rsCode12 >= 102400)) && (_ctx_renderSongPlanInt24.o.rsCode12 < 106496)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.rsCode12)) : 0);
            _ctx_renderSongPlanInt24.ovCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.ovCode12)) === "number") && (_ctx_renderSongPlanInt24.o.ovCode12 >= 118784)) && (_ctx_renderSongPlanInt24.o.ovCode12 < 122880)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.ovCode12)) : 0);
            _ctx_renderSongPlanInt24.txCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.txCode12)) === "number") && (_ctx_renderSongPlanInt24.o.txCode12 >= 110592)) && (_ctx_renderSongPlanInt24.o.txCode12 < 114688)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.txCode12)) : 0);
            _ctx_renderSongPlanInt24.gtrSourceMode = ((_ctx_renderSongPlanInt24.o.gtrSourceMode === undefined) ? 0 : clampIntV3(cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.gtrSourceMode)), 0, 4));
            _ctx_renderSongPlanInt24.distCode = cleanZero(Math.trunc((_ctx_renderSongPlanInt24.o.distCode || 7082)));
            var fxCode = cleanZero(Math.trunc((_ctx_renderSongPlanInt24.o.fxCode || 8320)));
            _ctx_renderSongPlanInt24.cymbalCode = (((((typeof (_ctx_renderSongPlanInt24.o.cymbalCode)) === "number") && (_ctx_renderSongPlanInt24.o.cymbalCode >= 12288)) && (_ctx_renderSongPlanInt24.o.cymbalCode < 16384)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.cymbalCode)) : 12969);
            _ctx_renderSongPlanInt24.activeSnareStyle = (((((typeof (_ctx_renderSongPlanInt24.o.snareStyle)) === "number") && (_ctx_renderSongPlanInt24.o.snareStyle >= 0)) && (_ctx_renderSongPlanInt24.o.snareStyle <= 4)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.snareStyle)) : mPort.ops.resolveGenreSnareStyle(_ctx_renderSongPlanInt24.plan.genreId, _ctx_renderSongPlanInt24.genreCfg, _ctx_renderSongPlanInt24.plan.bpm));
            var kxOps = getFullBandKitOps();
            var kxCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.kxCode12)) === "number") && (_ctx_renderSongPlanInt24.o.kxCode12 >= 49152)) && (_ctx_renderSongPlanInt24.o.kxCode12 < 53248)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.kxCode12)) : (((((typeof (_ctx_renderSongPlanInt24.plan.kxCode12)) === "number") && (_ctx_renderSongPlanInt24.plan.kxCode12 >= 49152)) && (_ctx_renderSongPlanInt24.plan.kxCode12 < 53248)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.plan.kxCode12)) : 0));
            _ctx_renderSongPlanInt24.kxCfg = ((kxOps && (kxCode12 >= 49152)) ? kxOps.decodeKx12(kxCode12) : null);
            _ctx_renderSongPlanInt24.kxActive = Boolean((_ctx_renderSongPlanInt24.kxCfg && ((((((_ctx_renderSongPlanInt24.kxCfg.guitarWallMode > 0) || (_ctx_renderSongPlanInt24.kxCfg.snareFlamRoom > 0)) || (_ctx_renderSongPlanInt24.kxCfg.hatArticMode > 0)) || (_ctx_renderSongPlanInt24.kxCfg.rideWashMode > 0)) || (_ctx_renderSongPlanInt24.kxCfg.tomKickWeight > 0)) || (_ctx_renderSongPlanInt24.kxCfg.roomGlueLevel > 0))));
            var sharedVbIn = (((_ctx_renderSongPlanInt24.o && _ctx_renderSongPlanInt24.o._voiceBank) && ((typeof (_ctx_renderSongPlanInt24.o._voiceBank)) === "object")) ? _ctx_renderSongPlanInt24.o._voiceBank : null);
            _ctx_renderSongPlanInt24.voiceBank = sharedVbIn;
            var lxOps = getVocalHarmonicsOps();
            var rawLxCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.lxCode12)) === "number") && (_ctx_renderSongPlanInt24.o.lxCode12 >= 32768)) && (_ctx_renderSongPlanInt24.o.lxCode12 < 36864)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.lxCode12)) : (((((typeof (_ctx_renderSongPlanInt24.plan.lxCode12)) === "number") && (_ctx_renderSongPlanInt24.plan.lxCode12 >= 32768)) && (_ctx_renderSongPlanInt24.plan.lxCode12 < 36864)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.plan.lxCode12)) : 0));
            var listenAutoLx = false;
            var lxCode12 = rawLxCode12;
            var lxCfg = ((lxOps && (lxCode12 >= 32768)) ? lxOps.decodeLx12(lxCode12) : null);
            var lxActive = Boolean((lxCfg && (lxCfg.vocalRole > 0)));
            var lxSegCache = (lxActive ? ((sharedVbIn && sharedVbIn.lxSegCache) ? sharedVbIn.lxSegCache : Object.create(null)) : null);
            var yxOps = getAcousticUnpluggedOps();
            var yxCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.yxCode12)) === "number") && (_ctx_renderSongPlanInt24.o.yxCode12 >= 53248)) && (_ctx_renderSongPlanInt24.o.yxCode12 < 57344)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.yxCode12)) : (((((typeof (_ctx_renderSongPlanInt24.plan.yxCode12)) === "number") && (_ctx_renderSongPlanInt24.plan.yxCode12 >= 53248)) && (_ctx_renderSongPlanInt24.plan.yxCode12 < 57344)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.plan.yxCode12)) : 0));
            var yxCfg = ((yxOps && (yxCode12 >= 53248)) ? yxOps.decodeYx12(yxCode12) : null);
            var yxActive = Boolean((yxCfg && (((yxCfg.unpluggedRole > 0) || (yxCfg.noirKeysBlend > 0)) || (yxCfg.heavyContrastMode >= 2))));
            var yxSegCache = (yxActive ? ((sharedVbIn && sharedVbIn.yxSegCache) ? sharedVbIn.yxSegCache : Object.create(null)) : null);
            var zxOps = getChamberPaletteOps();
            var rawZxCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.zxCode12)) === "number") && (_ctx_renderSongPlanInt24.o.zxCode12 >= 57344)) && (_ctx_renderSongPlanInt24.o.zxCode12 < 61440)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.zxCode12)) : (((((typeof (_ctx_renderSongPlanInt24.plan.zxCode12)) === "number") && (_ctx_renderSongPlanInt24.plan.zxCode12 >= 57344)) && (_ctx_renderSongPlanInt24.plan.zxCode12 < 61440)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.plan.zxCode12)) : 0));
            var listenAutoZx = false;
            var zxCode12 = rawZxCode12;
            var zxCfg = ((zxOps && (zxCode12 >= 57344)) ? zxOps.decodeZx12(zxCode12) : null);
            var zxActive = Boolean((zxCfg && ((((zxCfg.celloMode > 0) || (zxCfg.hammondMode > 0)) || (zxCfg.bassArticMode > 0)) || (zxCfg.pluckTextureMode > 0))));
            var zxSegCache = (zxActive ? ((sharedVbIn && sharedVbIn.zxSegCache) ? sharedVbIn.zxSegCache : Object.create(null)) : null);
            _ctx_renderSongPlanInt24.lvOps = getLeadVocalOps();
            _ctx_renderSongPlanInt24.lvCode12 = (((((typeof (_ctx_renderSongPlanInt24.o.lvCode12)) === "number") && (_ctx_renderSongPlanInt24.o.lvCode12 >= 69632)) && (_ctx_renderSongPlanInt24.o.lvCode12 < 73728)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.lvCode12)) : (((((typeof (_ctx_renderSongPlanInt24.plan.lvCode12)) === "number") && (_ctx_renderSongPlanInt24.plan.lvCode12 >= 69632)) && (_ctx_renderSongPlanInt24.plan.lvCode12 < 73728)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.plan.lvCode12)) : 0));
            var lvCfg = ((_ctx_renderSongPlanInt24.lvOps && (_ctx_renderSongPlanInt24.lvCode12 >= 69632)) ? _ctx_renderSongPlanInt24.lvOps.decodeLv12(_ctx_renderSongPlanInt24.lvCode12) : null);
            _ctx_renderSongPlanInt24.lvActive = Boolean((lvCfg && (lvCfg.leadRole > 0)));
            _ctx_renderSongPlanInt24.lvSegCache = (_ctx_renderSongPlanInt24.lvActive ? ((sharedVbIn && sharedVbIn.lvSegCache) ? sharedVbIn.lvSegCache : Object.create(null)) : null);
            var wantVocalGuitarCarve = Boolean((((_ctx_renderSongPlanInt24.lvActive && playLeadVox) && _ctx_renderSongPlanInt24.plan.leadVocalPlan) && _ctx_renderSongPlanInt24.plan.leadVocalPlan.active));
            var effGravityCode16 = (((((typeof (_ctx_renderSongPlanInt24.o.gravityCode16)) === "number") && (_ctx_renderSongPlanInt24.o.gravityCode16 >= 131072)) && (_ctx_renderSongPlanInt24.o.gravityCode16 < 196608)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.gravityCode16)) : (((((typeof (_ctx_renderSongPlanInt24.plan.gravityCode16)) === "number") && (_ctx_renderSongPlanInt24.plan.gravityCode16 >= 131072)) && (_ctx_renderSongPlanInt24.plan.gravityCode16 < 196608)) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.plan.gravityCode16)) : 131072));
            _ctx_renderSongPlanInt24.activeTransModeRender = gravPort.ops.decodeGravity16(effGravityCode16).transitionMode;
            var fxCfg = fxPort.ops.decodeFx12((((fxCode >= 8192) && (fxCode < 10240)) ? fxCode : 8320));
            var phaserMode = Math.max(0, Math.min(3, cleanZero(Math.trunc((_ctx_renderSongPlanInt24.o.phaserMode || 0)))));
            var busCompMode = Math.max(0, Math.min(3, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.o.busCompMode !== undefined) ? _ctx_renderSongPlanInt24.o.busCompMode : 0)))));
            _ctx_renderSongPlanInt24.powerWallMode = String((_ctx_renderSongPlanInt24.o.powerWallMode || "auto"));
            _ctx_renderSongPlanInt24.planTimeSig = String((_ctx_renderSongPlanInt24.plan.timeSig || "4_4"));
            _ctx_renderSongPlanInt24.alwaysDistLead = Boolean(_ctx_renderSongPlanInt24.o.alwaysDistLead);
            _ctx_renderSongPlanInt24.pocketMask8Opt = (cleanZero(Math.trunc((_ctx_renderSongPlanInt24.o.pocketMask8 || 181))) & 255);
            _ctx_renderSongPlanInt24.useKeyboardRhythm = ((((_ctx_renderSongPlanInt24.rigMode === "piano_lead") || (_ctx_renderSongPlanInt24.rigMode === "rhodes_lead")) || (_ctx_renderSongPlanInt24.rigMode === "choir_lead")) || (_ctx_renderSongPlanInt24.rigMode === "dual_piano"));
            var rhythmKeyWave = ((_ctx_renderSongPlanInt24.rigMode === "rhodes_lead") ? "ep_rhodes" : ((_ctx_renderSongPlanInt24.rigMode === "choir_lead") ? "vocal_choir" : "piano_grand"));
            _ctx_renderSongPlanInt24.hasActiveDistCart = (((_ctx_renderSongPlanInt24.distCode >= 4096) && (_ctx_renderSongPlanInt24.distCode < 8192)) && ((_ctx_renderSongPlanInt24.distCode & 7) > 0));
            _ctx_renderSongPlanInt24.mainDistCfg = (_ctx_renderSongPlanInt24.hasActiveDistCart ? distPort.ops.decodeDist13(_ctx_renderSongPlanInt24.distCode) : null);
            _ctx_renderSongPlanInt24.verseDistCode = (_ctx_renderSongPlanInt24.mainDistCfg ? distPort.ops.encodeDist13({ "topology": 1, "driveIdx": Math.max(1, Math.min(2, _ctx_renderSongPlanInt24.mainDistCfg.driveIdx)), "midFocus": _ctx_renderSongPlanInt24.mainDistCfg.midFocus, "cabBody": _ctx_renderSongPlanInt24.mainDistCfg.cabBody, "sustainComp": Math.max(2, _ctx_renderSongPlanInt24.mainDistCfg.sustainComp) }) : _ctx_renderSongPlanInt24.distCode);
            _ctx_renderSongPlanInt24.verseLeadDistCode = _ctx_renderSongPlanInt24.verseDistCode;
            _ctx_renderSongPlanInt24.isNativeSynthGenre = false;
            _ctx_renderSongPlanInt24.usePedalDrone = Boolean((_ctx_renderSongPlanInt24.o.pedalDrone || (_ctx_renderSongPlanInt24.genreCfg && (_ctx_renderSongPlanInt24.genreCfg.voicingMode === 6))));
            _ctx_renderSongPlanInt24.useApcNativeDelay = false;
            var effLeadDelaySubdiv = ((fxCfg.delaySubdiv > 0) ? fxCfg.delaySubdiv : (_ctx_renderSongPlanInt24.useApcNativeDelay ? 5 : 0));
            var effLeadDelayMix = ((fxCfg.delaySubdiv > 0) ? fxCfg.delayMix : 1);
            _ctx_renderSongPlanInt24.pulseSamples = cleanZero(Math.trunc(((SAMPLE_RATE * _ctx_renderSongPlanInt24.plan.pulseMs)) / 1000));
            var extraDelayTail = ((effLeadDelaySubdiv > 0) ? Math.min((SAMPLE_RATE * 2), Math.max(24000, (_ctx_renderSongPlanInt24.pulseSamples * 3))) : 0);
            var tailMsDynamic = ((_ctx_renderSongPlanInt24.plan.pulseMs >= 100) ? 2450 : Math.max(680, (_ctx_renderSongPlanInt24.plan.pulseMs * 12)));
            var tailSamples = (cleanZero(Math.trunc(((SAMPLE_RATE * tailMsDynamic)) / 1000)) + extraDelayTail);
            _ctx_renderSongPlanInt24.totalSamples = ((_ctx_renderSongPlanInt24.plan.totalPulses * _ctx_renderSongPlanInt24.pulseSamples) + tailSamples);
            _ctx_renderSongPlanInt24.mixL = (collectOverdubSlabsOnly ? null : new Int32Array(_ctx_renderSongPlanInt24.totalSamples));
            _ctx_renderSongPlanInt24.mixR = (collectOverdubSlabsOnly ? null : new Int32Array(_ctx_renderSongPlanInt24.totalSamples));
            _ctx_renderSongPlanInt24.gtr2Slabs = [];
            _ctx_renderSongPlanInt24.harmSlabs = [];
            _ctx_renderSongPlanInt24.leadVoxSlabs = [];
            _ctx_renderSongPlanInt24.backupVoxSlabs = [];
            var useSplitKeysBus = Boolean((((!collectOverdubSlabsOnly) && emitChords) && (wantVocalGuitarCarve || ((((fxCfg.chorusMode > 0) || (phaserMode > 0)) && ((fxCfg.routing === 1) || (fxCfg.routing === 2))) || ((fxCfg.delaySubdiv > 0) && (fxCfg.routing === 2))))));
            var useSplitLeadBus = Boolean(((((!collectOverdubSlabsOnly) && _ctx_renderSongPlanInt24.emitLead) && (fxCfg.routing !== 3)) && (((phaserMode > 0) || (fxCfg.chorusMode > 0)) || (effLeadDelaySubdiv > 0))));
            var needTwoStemPasses = Boolean((useSplitKeysBus && useSplitLeadBus));
            var stemL = ((useSplitKeysBus || useSplitLeadBus) ? new Int32Array(_ctx_renderSongPlanInt24.totalSamples) : null);
            var stemR = ((useSplitKeysBus || useSplitLeadBus) ? new Int32Array(_ctx_renderSongPlanInt24.totalSamples) : null);
            _ctx_renderSongPlanInt24.keysDstL = (useSplitKeysBus ? stemL : _ctx_renderSongPlanInt24.mixL);
            _ctx_renderSongPlanInt24.keysDstR = (useSplitKeysBus ? stemR : _ctx_renderSongPlanInt24.mixR);
            _ctx_renderSongPlanInt24.leadDstL = (useSplitLeadBus ? stemL : _ctx_renderSongPlanInt24.mixL);
            _ctx_renderSongPlanInt24.leadDstR = (useSplitLeadBus ? stemR : _ctx_renderSongPlanInt24.mixR);
            _ctx_renderSongPlanInt24.leadDelayNotes = [];
            _ctx_renderSongPlanInt24.keysDelayNotes = [];
            _ctx_renderSongPlanInt24.cache = ((_ctx_renderSongPlanInt24.voiceBank && _ctx_renderSongPlanInt24.voiceBank.noteCache) ? _ctx_renderSongPlanInt24.voiceBank.noteCache : Object.create(null));
            _ctx_renderSongPlanInt24.drumCache = ((_ctx_renderSongPlanInt24.voiceBank && _ctx_renderSongPlanInt24.voiceBank.drumCache) ? _ctx_renderSongPlanInt24.voiceBank.drumCache : Object.create(null));
            var rightCabBody = (_ctx_renderSongPlanInt24.mainDistCfg ? ((_ctx_renderSongPlanInt24.mainDistCfg.cabBody === 3) ? 2 : ((_ctx_renderSongPlanInt24.mainDistCfg.cabBody === 2) ? 3 : ((_ctx_renderSongPlanInt24.mainDistCfg.cabBody === 1) ? 3 : 2))) : 3);
            var rightMidFocus = (_ctx_renderSongPlanInt24.mainDistCfg ? ((_ctx_renderSongPlanInt24.mainDistCfg.midFocus === 1) ? 2 : ((_ctx_renderSongPlanInt24.mainDistCfg.midFocus === 2) ? 1 : ((_ctx_renderSongPlanInt24.mainDistCfg.midFocus === 3) ? 2 : 1))) : 2);
            _ctx_renderSongPlanInt24.rightWallDistCode = (_ctx_renderSongPlanInt24.mainDistCfg ? distPort.ops.encodeDist13({ "topology": _ctx_renderSongPlanInt24.mainDistCfg.topology, "driveIdx": _ctx_renderSongPlanInt24.mainDistCfg.driveIdx, "midFocus": rightMidFocus, "cabBody": rightCabBody, "sustainComp": _ctx_renderSongPlanInt24.mainDistCfg.sustainComp }) : _ctx_renderSongPlanInt24.distCode);
            _ctx_renderSongPlanInt24.cymbalTrimPct = Math.max(40, Math.min(180, cleanZero(Math.trunc((_ctx_renderSongPlanInt24.o.cymbalTrimPct || 100)))));
            _ctx_renderSongPlanInt24.pingPongEvents = null;
            _ctx_renderSongPlanInt24.ch2StrumQueue = [];
            _ctx_renderSongPlanInt24.leadNoteQueue = [];
            _ctx_renderSongPlanInt24.bassQueue = [];
            _ctx_renderSongPlanInt24.kickStarts = [];
            _ctx_renderSongPlanInt24.openHatEndSample = (-1);
            _ctx_renderSongPlanInt24.lastOpenHatStart = (-1);
            _ctx_renderSongPlanInt24.lastOpenHatGainPct = 0;
            _ctx_renderSongPlanInt24.lastOpenHatKind = "hat_o";
            _ctx_renderSongPlanInt24.kxDrumPh = null;
            _ctx_renderSongPlanInt24.kxDrumRelB = 0;
            _ctx_renderSongPlanInt24.kxDrumElec = false;
            _ctx_renderSongPlanInt24.humanPocketSeed = (((_ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0);
            _ctx_renderSongPlanInt24.padTailMs = Math.min(160, Math.max(24, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * 90)) / 100))));
            var bassTailMs = Math.min(16, Math.max(6, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * 16)) / 100))));
            _ctx_renderSongPlanInt24.nextLeadQ12At = new Int32Array(_ctx_renderSongPlanInt24.plan.events.length);
            _ctx_renderSongPlanInt24.prevConnectedLead = new Uint8Array(_ctx_renderSongPlanInt24.plan.events.length);
            var curGroupByBus = new Int32Array(9);
            var nextAfterByBus = new Int32Array(9);
            var lastEndByBus = new Int32Array(9);
            for (var gb = 0; gb < 9; gb++) {
              curGroupByBus[gb] = 2147483647;
              nextAfterByBus[gb] = 2147483647;
              lastEndByBus[gb] = (-999);
            }
            for (var fwdI = 0; fwdI < _ctx_renderSongPlanInt24.plan.events.length; fwdI++) {
              var evF = _ctx_renderSongPlanInt24.plan.events[fwdI];
              if (((evF.kind === "riff_note") && (!evF.palm))) {
                var busF = (evF.overdubChannel ? Math.max(1, Math.min(8, cleanZero(Math.trunc(evF.overdubChannel)))) : ((evF.role === "verse_g2_dyad_answer") ? 5 : 1));
                var stQ12F = ((evF.pulse * 12) + cleanZero(Math.trunc((evF.off12 || 0))));
                var durQ12F = ((evF.dur12 !== undefined) ? cleanZero(Math.trunc(evF.dur12)) : ((evF.durPulses || 1) * 12));
                if (((stQ12F <= lastEndByBus[busF]) && (stQ12F >= (lastEndByBus[busF] - 6)))) {
                  _ctx_renderSongPlanInt24.prevConnectedLead[fwdI] = 1;
                }
                lastEndByBus[busF] = (stQ12F + durQ12F);
              }
            }
            for (var scanI = (_ctx_renderSongPlanInt24.plan.events.length - 1); scanI >= 0; scanI--) {
              var evS = _ctx_renderSongPlanInt24.plan.events[scanI];
              if (((evS.kind === "riff_note") || (evS.kind === "lead"))) {
                var busSlot = (evS.overdubChannel ? Math.max(1, Math.min(8, cleanZero(Math.trunc(evS.overdubChannel)))) : ((evS.role === "verse_g2_dyad_answer") ? 5 : 1));
                var evStartQ12 = ((evS.pulse * 12) + cleanZero(Math.trunc((evS.off12 || 0))));
                if ((evStartQ12 < curGroupByBus[busSlot])) {
                  nextAfterByBus[busSlot] = curGroupByBus[busSlot];
                  curGroupByBus[busSlot] = evStartQ12;
                }
                _ctx_renderSongPlanInt24.nextLeadQ12At[scanI] = nextAfterByBus[busSlot];
              }
            }
            var prevPadVoices = null;
            for (var i = 0; i < _ctx_renderSongPlanInt24.plan.events.length; i++) {
              var ev = _ctx_renderSongPlanInt24.plan.events[i];
              var startS = (ev.pulse * _ctx_renderSongPlanInt24.pulseSamples);
              if ((startS >= _ctx_renderSongPlanInt24.totalSamples)) {
                continue;
              }
              if ((ev.kind === "chord_pad")) {
                if (((((!emitChords) && (!emitBass)) && (!_ctx_renderSongPlanInt24.emitGtr2)) && (!emitBackupVox))) {
                  continue;
                }
                var chSt = ev.chordStage;
                if ((!chSt)) {
                  continue;
                }
                var padMask8 = (_ctx_renderSongPlanInt24.soloActive ? 255 : ((ev.stemMask8 !== undefined) ? (ev.stemMask8 & 255) : ((((ev.stemMask4 === undefined) ? 15 : ev.stemMask4) & 15) | 240)));
                var secChordsOn = (emitChords && ((padMask8 & 2) !== 0));
                var ch2ActiveInMix = (_ctx_renderSongPlanInt24.playChords && ((padMask8 & 2) !== 0));
                var secBassOn = (emitBass && ((padMask8 & 4) !== 0));
                var secGtr2On = (_ctx_renderSongPlanInt24.emitGtr2 && ((padMask8 & 16) !== 0));
                var secBackupVoxOn = (emitBackupVox && ((padMask8 & 128) !== 0));
                var vlPad = progPort.ops.buildVoiceLedChordTenths(chSt, _ctx_renderSongPlanInt24.tonicHz, prevPadVoices);
                prevPadVoices = vlPad.voiceTenths;
                var padDurMs = ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + ((ev.stopTimeDrop || ev.chordChangesNextBar) ? 0 : _ctx_renderSongPlanInt24.padTailMs));
                if (((secChordsOn || secGtr2On) || secBackupVoxOn)) {
                  var yxBarIdx = Math.max(0, cleanZero(Math.trunc(((ev.phraseIdx !== undefined) ? ev.phraseIdx : (ev.idx || 0)))));
                  var yxSeedHere = (((_ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0);
                  var yxCue = ((((yxActive && (!ev.stopTimeDrop)) && (!_ctx_renderSongPlanInt24.isNativeSynthGenre)) && ((secChordsOn || secGtr2On) || ch2ActiveInMix)) ? yxOps.planBarUnpluggedCue(yxCode12, { "barIdx": yxBarIdx, "secKind": ev.secKind, "loud": Boolean(ev.loud), "isSectionEnd": Boolean(ev.isSectionEndBar), "pulses": Math.max(4, cleanZero(Math.trunc(((ev.durPulses || _ctx_renderSongPlanInt24.plan.barLen) || 8)))) }, yxSeedHere) : null);
                  var yxReplacedRhythm = Boolean(((((yxCue && yxCue.active) && yxCue.replaceElectricRhythm) && (!ev.verse2Evolved)) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm)));
                  var layeredPowerGtr = (yxReplacedRhythm ? false : renderSongPlanInt24__renderPowerAndChugLayer(_ctx_renderSongPlanInt24, ev, startS, vlPad, secChordsOn, secGtr2On, ch2ActiveInMix));
                  if ((yxCue && yxCue.active)) {
                    yxCue.pulseMs = _ctx_renderSongPlanInt24.plan.pulseMs;
                    if (((secChordsOn && yxCue.useAcoustic) && (yxCue.acousticGainPct > 0))) {
                      var acPitches = [vlPad.bassTenths].concat(vlPad.voiceTenths);
                      var acKey = ((((((((((((((("AC|" + acPitches.join(",")) + "|") + padDurMs) + "|") + _ctx_renderSongPlanInt24.plan.pulseMs) + "|") + yxCode12) + "|") + yxCue.strumPatternMask) + "|") + yxCue.chugPatternMask) + "|") + _ctx_renderSongPlanInt24.gBps) + "|") + yxSeedHere);
                      var acSeg = yxSegCache[acKey];
                      if ((!acSeg)) {
                        acSeg = yxOps.renderAcousticCueInt24(acPitches, padDurMs, yxCode12, yxCue, _ctx_renderSongPlanInt24.gBps, (yxSeedHere ^ ((yxCue.rakeJitterIdx + 1) * 40503)));
                        yxSegCache[acKey] = acSeg;
                      }
                      renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, acSeg, Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 9)), yxCue.acousticGainPct);
                    }
                    if ((((secGtr2On && yxCue.useFeltPiano) && (yxCue.pianoGainPct > 0)) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                      var fpKey = ((((((((("FP|" + vlPad.voiceTenths.join(",")) + "|") + padDurMs) + "|") + yxCode12) + "|") + _ctx_renderSongPlanInt24.gBps) + "|") + yxSeedHere);
                      var fpSeg = yxSegCache[fpKey];
                      if ((!fpSeg)) {
                        fpSeg = yxOps.renderFeltNoirPianoInt24(vlPad.voiceTenths, padDurMs, yxCode12, _ctx_renderSongPlanInt24.gBps, (yxSeedHere ^ 135792468));
                        yxSegCache[fpKey] = fpSeg;
                      }
                      renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, fpSeg, Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 27)), yxCue.pianoGainPct, false, true);
                    }
                    if ((yxCue.useMoshpitChug && (yxCue.moshGainPct > 0))) {
                      if (secChordsOn) {
                        var mpRoot = ((vlPad.bassTenths < 1050) ? (vlPad.bassTenths * 2) : vlPad.bassTenths);
                        var mpDyad = [mpRoot, cleanZero(Math.trunc(((mpRoot * 3)) / 2))];
                        var mpStepDur = Math.max(48, Math.min(148, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * 78)) / 100))));
                        var mpPulses = Math.max(2, cleanZero(Math.trunc((ev.durPulses || 8))));
                        for (var mpi = 0; mpi < mpPulses; mpi++) {
                          var mpOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (mpi * _ctx_renderSongPlanInt24.pulseSamples)) + 5));
                          if ((mpOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                            break;
                          }
                          renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, mpDyad, mpStepDur, "dqf_dist", (((mpi & 1) === 0) ? (-1) : 1), 0, 940, false, _ctx_renderSongPlanInt24.distCode, 0, false, false, false, 0, false, true, false), mpOff, cleanZero(Math.trunc(((yxCue.moshGainPct * 74)) / 100)));
                        }
                      }
                      if (ch2ActiveInMix) {
                        layeredPowerGtr = true;
                      }
                    }
                  }
                  if (((secBackupVoxOn && lxActive) && (!ev.stopTimeDrop))) {
                    var lxSeedHere = (((_ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0);
                    var lxLvActive = Boolean(((_ctx_renderSongPlanInt24.lvActive && playLeadVox) && ev.lvActiveInBar));
                    var lxLvBreath = Boolean(((_ctx_renderSongPlanInt24.lvActive && playLeadVox) && ev.lvBreathingTail));
                    var lxCue = lxOps.planBarVocalCue(lxCode12, { "barIdx": Math.max(0, cleanZero(Math.trunc(((ev.phraseIdx !== undefined) ? ev.phraseIdx : (ev.idx || 0))))), "secKind": ev.secKind, "loud": Boolean(ev.loud), "isSectionEntry": Boolean(ev.isSectionEntryBar), "isSectionEnd": Boolean(ev.isSectionEndBar), "pulses": Math.max(4, cleanZero(Math.trunc(((ev.durPulses || _ctx_renderSongPlanInt24.plan.barLen) || 8)))), "lvActiveInBar": lxLvActive, "lvBreathingTail": lxLvBreath }, lxSeedHere);
                    if (((lxCue && lxCue.active) && (lxCue.gainPct > 0))) {
                      lxCue.pulseMs = _ctx_renderSongPlanInt24.plan.pulseMs;
                      var lxKey = ((((((((((((((((((((vlPad.voiceTenths.join(",") + "|") + padDurMs) + "|") + _ctx_renderSongPlanInt24.plan.pulseMs) + "|") + lxCode12) + "|") + lxCue.effectiveTimbre) + "|") + lxCue.pulseMask) + "|") + (lxCue.gangShout ? 1 : 0)) + "|") + (lxCue.callResponseEcho ? 1 : 0)) + "|") + lxCue.onsetScatterIdx) + "|") + _ctx_renderSongPlanInt24.gBps) + "|") + lxSeedHere);
                      var lxSeg = lxSegCache[lxKey];
                      if ((!lxSeg)) {
                        lxSeg = lxOps.renderVocalCueInt24(vlPad.voiceTenths, padDurMs, lxCode12, lxCue, _ctx_renderSongPlanInt24.gBps, (lxSeedHere ^ ((lxCue.onsetScatterIdx + 1) * 40503)));
                        lxSegCache[lxKey] = lxSeg;
                      }
                      var lxBaseTuck = (listenAutoLx ? cleanZero(Math.trunc(((lxCue.gainPct * 68)) / 100)) : lxCue.gainPct);
                      var lxEffGain = (layeredPowerGtr ? Math.max(8, cleanZero(Math.trunc(((lxBaseTuck * 86)) / 100))) : lxBaseTuck);
                      renderSongPlanInt24__pushBackupVoxSlab(_ctx_renderSongPlanInt24, lxSeg, Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 23)), lxEffGain, false);
                    }
                  }
                  if ((((secGtr2On && zxActive) && (!ev.stopTimeDrop)) && (!_ctx_renderSongPlanInt24.isNativeSynthGenre))) {
                    var zxBarIdx = Math.max(0, cleanZero(Math.trunc(((ev.phraseIdx !== undefined) ? ev.phraseIdx : (ev.idx || 0)))));
                    var zxSeedHere = (((_ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0);
                    var zxCue = zxOps.planBarChamberCue(zxCode12, { "barIdx": zxBarIdx, "secKind": ev.secKind, "loud": Boolean(ev.loud), "pulses": Math.max(4, cleanZero(Math.trunc(((ev.durPulses || _ctx_renderSongPlanInt24.plan.barLen) || 8)))), "introStage": (ev.introStage || "none"), "outroStage": (ev.outroStage || "none") }, zxSeedHere);
                    if ((zxCue && zxCue.active)) {
                      if ((zxCue.useCello && (zxCue.celloGainPct > 0))) {
                        var celKey = ((((((("CL|" + vlPad.voiceTenths.join(",")) + "|") + padDurMs) + "|") + zxCode12) + "|") + (zxCue.celloPizz ? 1 : 0));
                        var celSeg = zxSegCache[celKey];
                        if ((!celSeg)) {
                          celSeg = zxOps.renderChamberCelloInt24(vlPad.voiceTenths, padDurMs, zxCode12, zxCue.celloPizz, _ctx_renderSongPlanInt24.gBps, (zxSeedHere ^ 192837465));
                          zxSegCache[celKey] = celSeg;
                        }
                        var celAutoTuck = (listenAutoZx ? cleanZero(Math.trunc(((zxCue.celloGainPct * 72)) / 100)) : zxCue.celloGainPct);
                        var celGain = (layeredPowerGtr ? Math.max(10, cleanZero(Math.trunc(((celAutoTuck * 84)) / 100))) : celAutoTuck);
                        renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, celSeg, Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 35)), celGain);
                      }
                      if (((zxCue.useHammond && (zxCue.hammondGainPct > 0)) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                        var b3Key = ((((((("B3|" + vlPad.voiceTenths.join(",")) + "|") + padDurMs) + "|") + zxCode12) + "|") + (zxCue.leslieFast ? 1 : 0));
                        var b3Seg = zxSegCache[b3Key];
                        if ((!b3Seg)) {
                          b3Seg = zxOps.renderHammondLeslieInt24(vlPad.voiceTenths, padDurMs, zxCode12, zxCue.leslieFast, _ctx_renderSongPlanInt24.gBps, (zxSeedHere ^ 918273645));
                          zxSegCache[b3Key] = b3Seg;
                        }
                        var b3AutoTuck = (listenAutoZx ? cleanZero(Math.trunc(((zxCue.hammondGainPct * 70)) / 100)) : zxCue.hammondGainPct);
                        var b3Gain = (layeredPowerGtr ? Math.max(10, cleanZero(Math.trunc(((b3AutoTuck * 82)) / 100))) : b3AutoTuck);
                        renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, b3Seg, Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 15)), b3Gain);
                      }
                      if (((((zxCue.usePluck && (zxCue.pluckGainPct > 0)) && (Boolean(ev.loud) || (zxCfg.pluckTextureMode === 3))) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm)) && ((!yxReplacedRhythm) || (zxCfg.pluckTextureMode === 3)))) {
                        var plkPulses = Math.max(2, cleanZero(Math.trunc((ev.durPulses || 8))));
                        var plkNoteDur = Math.max(64, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * 84)) / 100)));
                        var plkGain = Math.max(8, cleanZero(Math.trunc(((zxCue.pluckGainPct * (layeredPowerGtr ? 46 : 54))) / 100)));
                        var plkNotesCount = Math.max(1, vlPad.voiceTenths.length);
                        for (var pki = 0; pki < plkPulses; pki++) {
                          if ((((((zxCue.pluckMask) >>> 0) >>> (pki)) & 1) === 0)) {
                            continue;
                          }
                          var pkOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (pki * _ctx_renderSongPlanInt24.pulseSamples)) + 11));
                          if ((pkOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                            break;
                          }
                          var singlePlkNote = [vlPad.voiceTenths[((pki & 1) % plkNotesCount)]];
                          renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, singlePlkNote, plkNoteDur, "dqf_dist", 1, 0, 720, false, _ctx_renderSongPlanInt24.verseDistCode), pkOff, plkGain);
                        }
                      }
                    }
                  }
                  if ((_ctx_renderSongPlanInt24.useKeyboardRhythm && (rhythmKeyWave === "vocal_choir"))) {
                    if (secBackupVoxOn) {
                      var choirGain = cleanZero(Math.trunc((((ev.loud ? 42 : 35) * (layeredPowerGtr ? 72 : 100))) / 100));
                      renderSongPlanInt24__pushBackupVoxSlab(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, vlPad.voiceTenths, padDurMs, "vocal_choir", 0, 0, 900), Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 19)), choirGain, true);
                    }
                  } else if ((secChordsOn && _ctx_renderSongPlanInt24.useKeyboardRhythm)) {
                    var pnoTuck = (layeredPowerGtr ? 76 : 100);
                    var compStyle = pianoComp;
                    if ((compStyle === "auto")) {
                      compStyle = (((ev.secKind === "intro") || (ev.secKind === "breakdown")) ? "arp_pedal" : (ev.loud ? "driving_rock" : "pocket_answer"));
                    }
                    var arpRing = [vlPad.bassTenths, vlPad.voiceTenths[0], (vlPad.voiceTenths[1] || vlPad.voiceTenths[0]), (vlPad.voiceTenths[2] || vlPad.voiceTenths[0]), (vlPad.voiceTenths[1] || vlPad.voiceTenths[0]), vlPad.voiceTenths[0]];
                    var fastBpm = (_ctx_renderSongPlanInt24.plan.bpm > 260);
                    for (var kp = 0; kp < ev.durPulses; kp++) {
                      if ((fastBpm && ((kp & 1) === 1))) {
                        continue;
                      }
                      var kSamp = (startS + (kp * _ctx_renderSongPlanInt24.pulseSamples));
                      if ((kSamp >= _ctx_renderSongPlanInt24.totalSamples)) {
                        break;
                      }
                      if ((compStyle === "arp_pedal")) {
                        var aNote = arpRing[(kp % arpRing.length)];
                        var aDur = Math.min(920, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * 260)) / 100)));
                        renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [aNote], aDur, rhythmKeyWave, (((kp % 3) === 0) ? (-1) : 0), 0, 800), kSamp, cleanZero(Math.trunc((((ev.loud ? 46 : 40) * pnoTuck)) / 100)));
                      } else if ((compStyle === "pocket_answer")) {
                        var pBit = ((ev.l02AccentMask > 0) ? (((((ev.l02AccentMask) >>> 0) >>> (kp)) & 1) ^ 1) : ((((_ctx_renderSongPlanInt24.pocketMask8Opt) >>> 0) >>> ((kp & 7))) & 1));
                        if ((kp === 0)) {
                          var b1Dur = Math.min(1150, Math.max((_ctx_renderSongPlanInt24.plan.pulseMs * 3), 380));
                          renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [vlPad.bassTenths].concat(vlPad.voiceTenths), b1Dur, rhythmKeyWave, (-1), 0, 900), kSamp, cleanZero(Math.trunc(((45 * pnoTuck)) / 100)));
                        } else if (((pBit === 0) || renderSongPlanInt24__isMeterPowerAccent(_ctx_renderSongPlanInt24, kp, ev.durPulses))) {
                          var ansDur = Math.max(180, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * 165)) / 100)));
                          renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, vlPad.voiceTenths, ansDur, rhythmKeyWave, (-1), 0, 760), kSamp, cleanZero(Math.trunc(((34 * pnoTuck)) / 100)));
                        }
                      } else {
                        var isAcc = renderSongPlanInt24__isMeterPowerAccent(_ctx_renderSongPlanInt24, kp, ev.durPulses);
                        if ((((kp & 1) === 0) || isAcc)) {
                          var rkDur = Math.max(195, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * (isAcc ? 210 : 135))) / 100)));
                          var rkVoices = (isAcc ? [vlPad.bassTenths].concat(vlPad.voiceTenths) : vlPad.voiceTenths);
                          renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, rkVoices, rkDur, rhythmKeyWave, (-1), 0, (isAcc ? 960 : 810)), kSamp, cleanZero(Math.trunc((((isAcc ? 48 : 36) * pnoTuck)) / 100)));
                        }
                      }
                    }
                  } else if (((secChordsOn && _ctx_renderSongPlanInt24.useGenreQsp) && _ctx_renderSongPlanInt24.isNativeSynthGenre)) {
                    var isLoudSyn = Boolean(ev.loud);
                    if (((ev.secKind !== "intro") && (ev.secKind !== "breakdown"))) {
                      var synWave = (isLoudSyn ? ((_ctx_renderSongPlanInt24.genreCfg.ampProfile === 5) ? "detune_saw" : "pulse25") : "pulse25");
                      renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, vlPad.voiceTenths.slice(), padDurMs, synWave, (-1)), Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 29)), (isLoudSyn ? 42 : 30));
                    }
                  } else if ((secChordsOn && (!_ctx_renderSongPlanInt24.useGenreQsp))) {
                    var padGain = (((ev.mvt === 1) || (ev.mvt === 2)) ? 40 : 32);
                    var padSeg = renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, vlPad.voiceTenths, padDurMs, "chorus", (-1));
                    renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, padSeg, Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + 29)), padGain);
                    if (((ev.mvt === 1) || (ev.mvt === 2))) {
                      for (var av = 0; av < vlPad.voiceTenths.length; av++) {
                        var arpOff = (startS + (av * _ctx_renderSongPlanInt24.pulseSamples));
                        if (((arpOff < _ctx_renderSongPlanInt24.totalSamples) && (av < ev.durPulses))) {
                          var arpTone = ((ev.mvt === 2) ? (vlPad.voiceTenths[av] * 2) : vlPad.voiceTenths[av]);
                          var arpSeg = renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [arpTone], ((_ctx_renderSongPlanInt24.plan.pulseMs * 2) + 90), "s20", (((av & 1) === 0) ? (-1) : 1));
                          renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, arpSeg, arpOff, 30);
                        }
                      }
                    }
                  }
                }
                if (secBassOn) {
                  if (_ctx_renderSongPlanInt24.useGenreQsp) {
                    var bassMode = ((_ctx_renderSongPlanInt24.genreCfg.ampProfile === 5) ? "saw" : "bass_svt");
                    var bOutroSt = String((ev.outroStage || "none"));
                    if (((bOutroSt === "unison_ritard_stabs") || (bOutroSt === "descending_cadence_walk"))) {
                      var bStabs = ((Array.isArray(ev.outroStabPulses) && (ev.outroStabPulses.length > 0)) ? ev.outroStabPulses : ((bOutroSt === "descending_cadence_walk") ? bandPort.ops.getOutroWalkdownPulses(ev.durPulses, _ctx_renderSongPlanInt24.planTimeSig) : bandPort.ops.getOutroUnisonStabPulses(ev.durPulses, _ctx_renderSongPlanInt24.planTimeSig)));
                      var bWalkR = [(chSt.minor ? [8, 5] : [3, 2]), [4, 3], [9, 8], [1, 1]];
                      for (var bsi = 0; bsi < bStabs.length; bsi++) {
                        var bsP = bStabs[bsi];
                        if ((bsP >= ev.durPulses)) {
                          continue;
                        }
                        var bsNext = (((bsi + 1) < bStabs.length) ? bStabs[(bsi + 1)] : ev.durPulses);
                        var bsHold = Math.max(1, Math.min(2, (bsNext - bsP)));
                        var bsOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + (bsP * _ctx_renderSongPlanInt24.pulseSamples)));
                        if ((bsOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                          break;
                        }
                        var bsRaw = vlPad.bassTenths;
                        if ((bOutroSt === "descending_cadence_walk")) {
                          var bwPair = bWalkR[Math.min((bWalkR.length - 1), bsi)];
                          bsRaw = truncDivV3((_ctx_renderSongPlanInt24.tonicT * bwPair[0]), (2 * bwPair[1]));
                        }
                        var _wbCap_35 = 1048576, _wbCnt_35 = 0;
                        while ((bsRaw > 980)) {
                          if (++_wbCnt_35 > _wbCap_35) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_35); }
                          bsRaw = cleanZero(Math.trunc((bsRaw) / 2));
                        }
                        var _wbCap_36 = 1048576, _wbCnt_36 = 0;
                        while ((bsRaw < 450)) {
                          if (++_wbCnt_36 > _wbCap_36) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_36); }
                          bsRaw = (bsRaw * 2);
                        }
                        var bsVoices = ((bassMode === "bass_svt") ? [bsRaw] : [bsRaw, (bsRaw * 2)]);
                        renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, bsVoices, ((bsHold * _ctx_renderSongPlanInt24.plan.pulseMs) + 12), bassMode, 0), bsOff, ((bassMode === "bass_svt") ? 50 : 44));
                      }
                    } else if (((bOutroSt === "riff_breakdown_choke") || (bOutroSt === "syncopated_chug_tag"))) {
                      var bChk = bandPort.ops.getOutroChugChokePulses(ev.durPulses);
                      var bRootC = vlPad.bassTenths;
                      var _wbCap_37 = 1048576, _wbCnt_37 = 0;
                      while ((bRootC > 980)) {
                        if (++_wbCnt_37 > _wbCap_37) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_37); }
                        bRootC = cleanZero(Math.trunc((bRootC) / 2));
                      }
                      var _wbCap_38 = 1048576, _wbCnt_38 = 0;
                      while ((bRootC < 450)) {
                        if (++_wbCnt_38 > _wbCap_38) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_38); }
                        bRootC = (bRootC * 2);
                      }
                      var bVoicesC = ((bassMode === "bass_svt") ? [bRootC] : [bRootC, (bRootC * 2)]);
                      for (var bck = 0; bck < bChk.chugs.length; bck++) {
                        var bcp = bChk.chugs[bck];
                        if ((bcp >= ev.durPulses)) {
                          continue;
                        }
                        var bckOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + (bcp * _ctx_renderSongPlanInt24.pulseSamples)));
                        if ((bckOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                          break;
                        }
                        renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, bVoicesC, Math.max(56, (_ctx_renderSongPlanInt24.plan.pulseMs + 12)), bassMode, 0), bckOff, ((bassMode === "bass_svt") ? 48 : 42));
                      }
                      if ((bChk.chokePulse < ev.durPulses)) {
                        var fckOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + (bChk.chokePulse * _ctx_renderSongPlanInt24.pulseSamples)));
                        if ((fckOff < _ctx_renderSongPlanInt24.totalSamples)) {
                          var fckDur = ((bOutroSt === "riff_breakdown_choke") ? Math.max(56, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.plan.pulseMs * 88)) / 100))) : _ctx_renderSongPlanInt24.plan.pulseMs);
                          renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, bVoicesC, fckDur, bassMode, 0), fckOff, ((bassMode === "bass_svt") ? 52 : 45));
                        }
                      }
                    } else if (((((bOutroSt === "quiet_clean_deconstruct") || (bOutroSt === "chamber_cello_fade")) || (bOutroSt === "organ_tube_letring")) || (bOutroSt === "pedal_drone_fade"))) {
                      var bPedal = vlPad.bassTenths;
                      var _wbCap_39 = 1048576, _wbCnt_39 = 0;
                      while ((bPedal > 980)) {
                        if (++_wbCnt_39 > _wbCap_39) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_39); }
                        bPedal = cleanZero(Math.trunc((bPedal) / 2));
                      }
                      var _wbCap_40 = 1048576, _wbCnt_40 = 0;
                      while ((bPedal < 450)) {
                        if (++_wbCnt_40 > _wbCap_40) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_40); }
                        bPedal = (bPedal * 2);
                      }
                      var bPedVoices = ((bassMode === "bass_svt") ? [bPedal] : [bPedal, (bPedal * 2)]);
                      if (((bOutroSt === "pedal_drone_fade") || (bOutroSt === "organ_tube_letring"))) {
                        renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, bPedVoices, ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + 90), bassMode, 0), Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), startS), 42);
                      } else if ((bOutroSt !== "chamber_cello_fade")) {
                        var halfBP = Math.max(2, cleanZero(Math.trunc((ev.durPulses) / 2)));
                        renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, bPedVoices, (halfBP * _ctx_renderSongPlanInt24.plan.pulseMs), bassMode, 0), Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), startS), 40);
                        if (((halfBP < ev.durPulses) && ((startS + (halfBP * _ctx_renderSongPlanInt24.pulseSamples)) < _ctx_renderSongPlanInt24.totalSamples))) {
                          renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, bPedVoices, ((ev.durPulses - halfBP) * _ctx_renderSongPlanInt24.plan.pulseMs), bassMode, 0), (startS + (halfBP * _ctx_renderSongPlanInt24.pulseSamples)), 38);
                        }
                      }
                    } else {
                      var evTransB = ((ev.transitionMode !== undefined) ? ev.transitionMode : _ctx_renderSongPlanInt24.activeTransModeRender);
                      var hemMaskB = (((ev.isFillBar && (!ev.stopTimeDrop)) && (evTransB === 2)) ? gravPort.ops.getAmmannHemiolaMask(ev.durPulses) : null);
                      var bL02Acc = (((!hemMaskB) && (ev.l02AccentMask > 0)) ? cleanZero(Math.trunc(ev.l02AccentMask)) : 0);
                      var bL02Chg = (((!hemMaskB) && (ev.l02AccentMask > 0)) ? cleanZero(Math.trunc((ev.l02ChugMask || 0))) : 0);
                      var bDotMask = ((((!hemMaskB) && (_ctx_renderSongPlanInt24.plan.bpm <= 195)) && (_ctx_renderSongPlanInt24.pulseSamples >= 2800)) ? cleanZero(Math.trunc((ev.dottedBounceMask || 0))) : 0);
                      for (var bp = 0; bp < ev.durPulses; bp++) {
                        if ((hemMaskB && (!hemMaskB[bp]))) {
                          continue;
                        }
                        var isDotLeadB = Boolean(((((((bDotMask) >>> 0) >>> (bp)) & 1) === 1) && ((bp + 1) < ev.durPulses)));
                        var isDotPickupB = Boolean(((bp > 0) && (((((bDotMask) >>> 0) >>> ((bp - 1))) & 1) === 1)));
                        if (((((((bp > 0) && (!isDotLeadB)) && (!isDotPickupB)) && (bL02Acc > 0)) && ((((((bL02Acc | bL02Chg)) >>> 0) >>> (bp)) & 1) === 0)) && (bp !== (ev.durPulses - 1)))) {
                          continue;
                        }
                        var bSubOffS = (isDotPickupB ? (((_ctx_renderSongPlanInt24.pulseSamples) | 0) >> (1)) : 0);
                        var bOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), ((startS + (bp * _ctx_renderSongPlanInt24.pulseSamples)) + bSubOffS));
                        if ((bOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                          break;
                        }
                        var bFreq = vlPad.bassTenths;
                        var isChordChangeNext = Boolean((ev.nextChordStage && ((ev.nextChordStage.rootNum !== chSt.rootNum) || (ev.nextChordStage.rootDen !== chSt.rootDen))));
                        if ((((_ctx_renderSongPlanInt24.genreCfg.ampProfile === 5) && ((bp & 1) === 1)) && (!hemMaskB))) {
                          bFreq = (vlPad.bassTenths * 2);
                        } else if ((((((ev.isFillBar && (!ev.stopTimeDrop)) && (evTransB === 1)) && (ev.durPulses >= 4)) && (bp >= (ev.durPulses - 2))) && ev.nextChordStage)) {
                          var wTargetT = truncDivV3((_ctx_renderSongPlanInt24.tonicT * ev.nextChordStage.rootNum), (2 * ev.nextChordStage.rootDen));
                          var _wbCap_41 = 1048576, _wbCnt_41 = 0;
                          while ((wTargetT < cleanZero(Math.trunc((_ctx_renderSongPlanInt24.tonicT) / 2)))) {
                            if (++_wbCnt_41 > _wbCap_41) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_41); }
                            wTargetT = (wTargetT * 2);
                          }
                          var _wbCap_42 = 1048576, _wbCnt_42 = 0;
                          while ((wTargetT >= _ctx_renderSongPlanInt24.tonicT)) {
                            if (++_wbCnt_42 > _wbCap_42) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_42); }
                            wTargetT = cleanZero(Math.trunc((wTargetT) / 2));
                          }
                          var rawWedge = ((bp === (ev.durPulses - 2)) ? cleanZero(Math.trunc(((wTargetT * 4)) / 3)) : cleanZero(Math.trunc(((wTargetT * 9)) / 8)));
                          bFreq = guardBassPitchTenths(rawWedge, vlPad.bassTenths, chSt);
                        } else if ((((ev.isFillBar && (!ev.stopTimeDrop)) && (evTransB === 3)) && (bp === (ev.durPulses - 1)))) {
                          bFreq = (vlPad.bassTenths * 2);
                        } else if ((((((!ev.stopTimeDrop) && ev.psiBassWalk) && (ev.durPulses >= 4)) && (bp >= cleanZero(Math.trunc((ev.durPulses) / 2)))) && ev.nextChordStage)) {
                          var walkT = truncDivV3((_ctx_renderSongPlanInt24.tonicT * ev.nextChordStage.rootNum), (2 * ev.nextChordStage.rootDen));
                          var _wbCap_43 = 1048576, _wbCnt_43 = 0;
                          while ((walkT < cleanZero(Math.trunc((_ctx_renderSongPlanInt24.tonicT) / 2)))) {
                            if (++_wbCnt_43 > _wbCap_43) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_43); }
                            walkT = (walkT * 2);
                          }
                          var _wbCap_44 = 1048576, _wbCnt_44 = 0;
                          while ((walkT >= _ctx_renderSongPlanInt24.tonicT)) {
                            if (++_wbCnt_44 > _wbCap_44) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_44); }
                            walkT = cleanZero(Math.trunc((walkT) / 2));
                          }
                          var remWalk = ((ev.durPulses - 1) - bp);
                          var thirdWalkT = (chSt.minor ? cleanZero(Math.trunc(((vlPad.bassTenths * 6)) / 5)) : cleanZero(Math.trunc(((vlPad.bassTenths * 5)) / 4)));
                          var rawWalk = ((remWalk === 0) ? ((walkT > vlPad.bassTenths) ? cleanZero(Math.trunc(((walkT * 8)) / 9)) : cleanZero(Math.trunc(((walkT * 9)) / 8))) : ((remWalk === 1) ? thirdWalkT : cleanZero(Math.trunc(((vlPad.bassTenths * 3)) / 2))));
                          bFreq = guardBassPitchTenths(rawWalk, vlPad.bassTenths, chSt);
                        } else if (((((!ev.stopTimeDrop) && isChordChangeNext) && (ev.durPulses >= 4)) && (bp === (ev.durPulses - 1)))) {
                          var nxtBassT = truncDivV3((_ctx_renderSongPlanInt24.tonicT * ev.nextChordStage.rootNum), (2 * ev.nextChordStage.rootDen));
                          var _wbCap_45 = 1048576, _wbCnt_45 = 0;
                          while ((nxtBassT < cleanZero(Math.trunc((_ctx_renderSongPlanInt24.tonicT) / 2)))) {
                            if (++_wbCnt_45 > _wbCap_45) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_45); }
                            nxtBassT = (nxtBassT * 2);
                          }
                          var _wbCap_46 = 1048576, _wbCnt_46 = 0;
                          while ((nxtBassT >= _ctx_renderSongPlanInt24.tonicT)) {
                            if (++_wbCnt_46 > _wbCap_46) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_46); }
                            nxtBassT = cleanZero(Math.trunc((nxtBassT) / 2));
                          }
                          var candTurn = nxtBassT;
                          if (((ev.phraseIdx & 3) !== 1)) {
                            if ((nxtBassT > vlPad.bassTenths)) {
                              var upStep = cleanZero(Math.trunc(((nxtBassT * 8)) / 9));
                              candTurn = ((upStep > vlPad.bassTenths) ? upStep : cleanZero(Math.trunc(((nxtBassT * 15)) / 16)));
                            } else {
                              var dnStep = cleanZero(Math.trunc(((nxtBassT * 9)) / 8));
                              candTurn = ((dnStep < vlPad.bassTenths) ? dnStep : cleanZero(Math.trunc(((vlPad.bassTenths * 3)) / 2)));
                            }
                          }
                          bFreq = guardBassPitchTenths(candTurn, vlPad.bassTenths, chSt);
                        } else if (((((!ev.stopTimeDrop) && (!hemMaskB)) && (bp === (ev.durPulses - 1))) && (ev.durPulses >= 6))) {
                          bFreq = guardBassPitchTenths(cleanZero(Math.trunc(((vlPad.bassTenths * 3)) / 2)), vlPad.bassTenths, chSt);
                        }
                        var bassVoices = [bFreq, (bFreq * 2)];
                        if ((bassMode === "bass_svt")) {
                          var bassRootT = bFreq;
                          var _wbCap_47 = 1048576, _wbCnt_47 = 0;
                          while ((bassRootT > 980)) {
                            if (++_wbCnt_47 > _wbCap_47) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_47); }
                            bassRootT = cleanZero(Math.trunc((bassRootT) / 2));
                          }
                          var _wbCap_48 = 1048576, _wbCnt_48 = 0;
                          while ((bassRootT < 450)) {
                            if (++_wbCnt_48 > _wbCap_48) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_48); }
                            bassRootT = (bassRootT * 2);
                          }
                          bassVoices = [bassRootT];
                        }
                        var bStart12 = ((bp * 12) + (isDotPickupB ? 6 : 0));
                        var bEnd12 = (ev.durPulses * 12);
                        for (var nxtBp = (bp + 1); nxtBp < ev.durPulses; nxtBp++) {
                          if ((hemMaskB && (!hemMaskB[nxtBp]))) {
                            continue;
                          }
                          var nxtDotLeadB = Boolean(((((((bDotMask) >>> 0) >>> (nxtBp)) & 1) === 1) && ((nxtBp + 1) < ev.durPulses)));
                          var nxtDotPickB = Boolean(((nxtBp > 0) && (((((bDotMask) >>> 0) >>> ((nxtBp - 1))) & 1) === 1)));
                          if ((((((!nxtDotLeadB) && (!nxtDotPickB)) && (bL02Acc > 0)) && ((((((bL02Acc | bL02Chg)) >>> 0) >>> (nxtBp)) & 1) === 0)) && (nxtBp !== (ev.durPulses - 1)))) {
                            continue;
                          }
                          bEnd12 = ((nxtBp * 12) + (nxtDotPickB ? 6 : 0));
                          break;
                        }
                        var bHold12 = Math.max(6, (bEnd12 - bStart12));
                        var bSpanMs = cleanZero(Math.trunc(((bHold12 * _ctx_renderSongPlanInt24.plan.pulseMs)) / 12));
                        var effBassDur = ((ev.stopTimeDrop && (bp === (ev.durPulses - 1))) ? Math.max(36, (bSpanMs - 8)) : (bSpanMs + ((hemMaskB || isDotPickupB) ? 12 : bassTailMs)));
                        var zxBassArtic = ((((zxActive && zxCfg) && (zxCfg.bassArticMode > 0)) && (bassMode === "bass_svt")) ? ((zxCfg.bassArticMode === 1) ? (ev.loud ? 2 : 1) : zxCfg.bassArticMode) : 0);
                        var bSegG = undefined;
                        if ((zxBassArtic > 0)) {
                          var zbKey = (((((("ZB24|" + bassVoices[0]) + "|") + effBassDur) + "|") + zxBassArtic) + (_ctx_renderSongPlanInt24.bassVfCode12 ? ("|" + _ctx_renderSongPlanInt24.bassVfCode12) : ""));
                          bSegG = zxSegCache[zbKey];
                          if ((!bSegG)) {
                            bSegG = raPort.ops.renderIdealBassSvtInt24([bassVoices[0]], effBassDur, { "gainBps": 8500, "articMode": zxBassArtic, "vfCode12": ((_ctx_renderSongPlanInt24.bassVfCode12 > 0) ? _ctx_renderSongPlanInt24.bassVfCode12 : undefined) });
                            zxSegCache[zbKey] = bSegG;
                          }
                        } else {
                          bSegG = renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, bassVoices, effBassDur, bassMode, 0);
                        }
                        renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, bSegG, bOff, (ev.loud ? ((bassMode === "bass_svt") ? 50 : 42) : ((bassMode === "bass_svt") ? 46 : 38)));
                      }
                    }
                  } else {
                    for (var obp = 0; obp < ev.durPulses; obp += 2) {
                      var obOff = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (startS + (obp * _ctx_renderSongPlanInt24.pulseSamples)));
                      if ((obOff >= _ctx_renderSongPlanInt24.totalSamples)) {
                        break;
                      }
                      var isWalkStep = (((ev.durPulses >= 4) && (obp >= (ev.durPulses - 2))) && ev.nextChordStage);
                      var obFreq = (isWalkStep ? guardBassPitchTenths(cleanZero(Math.trunc(((vlPad.bassTenths * 3)) / 2)), vlPad.bassTenths, chSt) : vlPad.bassTenths);
                      var _wbCap_49 = 1048576, _wbCnt_49 = 0;
                      while ((obFreq > 980)) {
                        if (++_wbCnt_49 > _wbCap_49) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_49); }
                        obFreq = cleanZero(Math.trunc((obFreq) / 2));
                      }
                      var _wbCap_50 = 1048576, _wbCnt_50 = 0;
                      while ((obFreq < 450)) {
                        if (++_wbCnt_50 > _wbCap_50) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_50); }
                        obFreq = (obFreq * 2);
                      }
                      var obDur = ((Math.min(2, (ev.durPulses - obp)) * _ctx_renderSongPlanInt24.plan.pulseMs) + bassTailMs);
                      var obSeg = renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [obFreq], obDur, "bass_svt", 0);
                      renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, obSeg, obOff, (isWalkStep ? 45 : (((ev.mvt === 1) || (ev.mvt === 2)) ? 49 : 46)));
                    }
                  }
                }
                continue;
              }
              if ((ev.kind === "finale")) {
                var finArch = String(((ev.outroArchetype || _ctx_renderSongPlanInt24.plan.outroArchetype) || "unison_ritard_stabs"));
                var finStage = (ev.chordStage || { "rootNum": 1, "rootDen": 1, "minor": false, "intervals": [[1, 1], [5, 4], [3, 2]] });
                var vlFin = progPort.ops.buildVoiceLedChordTenths(finStage, _ctx_renderSongPlanInt24.tonicHz);
                var finVoices = [vlFin.bassTenths].concat(vlFin.voiceTenths, [(_ctx_renderSongPlanInt24.tonicT * 2)]);
                if ((ev.terminal === "T0")) {
                  finVoices = [cleanZero(Math.trunc((_ctx_renderSongPlanInt24.tonicT) / 2)), _ctx_renderSongPlanInt24.tonicT, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.tonicT * 4)) / 3)), (_ctx_renderSongPlanInt24.tonicT * 2)];
                } else if ((ev.terminal === "T2")) {
                  finVoices = [cleanZero(Math.trunc((_ctx_renderSongPlanInt24.tonicT) / 2)), _ctx_renderSongPlanInt24.tonicT, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.tonicT * 3)) / 2)), (_ctx_renderSongPlanInt24.tonicT * 2)];
                } else if (((ev.terminal === "T3") && (!finStage.minor))) {
                  finVoices = [cleanZero(Math.trunc((_ctx_renderSongPlanInt24.tonicT) / 2)), _ctx_renderSongPlanInt24.tonicT, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.tonicT * 3)) / 2)), (_ctx_renderSongPlanInt24.tonicT * 2)];
                }
                var emitFinChord = ((!onlyStem) ? (_ctx_renderSongPlanInt24.playChords || _ctx_renderSongPlanInt24.playLead) : ((onlyStem === "chords") ? _ctx_renderSongPlanInt24.playChords : ((onlyStem === "lead") ? ((!_ctx_renderSongPlanInt24.playChords) && _ctx_renderSongPlanInt24.playLead) : false)));
                if ((finArch === "riff_breakdown_choke")) {
                  if (emitFinChord) {
                    var chkFinWave = (_ctx_renderSongPlanInt24.useKeyboardRhythm ? rhythmKeyWave : "palm");
                    renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [_ctx_renderSongPlanInt24.tonicT, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.tonicT * 3)) / 2))], Math.min(185, Math.max(80, _ctx_renderSongPlanInt24.plan.pulseMs)), chkFinWave, 0, 0, 1024), startS, 58);
                  }
                  if (emitBass) {
                    var bFinChk = vlFin.bassTenths;
                    var _wbCap_51 = 1048576, _wbCnt_51 = 0;
                    while ((bFinChk > 980)) {
                      if (++_wbCnt_51 > _wbCap_51) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_51); }
                      bFinChk = cleanZero(Math.trunc((bFinChk) / 2));
                    }
                    var _wbCap_52 = 1048576, _wbCnt_52 = 0;
                    while ((bFinChk < 450)) {
                      if (++_wbCnt_52 > _wbCap_52) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_52); }
                      bFinChk = (bFinChk * 2);
                    }
                    renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [bFinChk], Math.min(170, Math.max(76, _ctx_renderSongPlanInt24.plan.pulseMs)), "bass_svt", 0), startS, 50);
                  }
                  if (emitDrum) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", startS, 70);
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", startS, 74);
                  }
                } else if ((((finArch === "quiet_clean_deconstruct") || (finArch === "chamber_cello_fade")) || (finArch === "bass_groove_stripdown"))) {
                  var availFinMs = Math.max(960, (truncDivV3(((_ctx_renderSongPlanInt24.totalSamples - startS) * 1000), SAMPLE_RATE) - 160));
                  var finRingMs = Math.min(availFinMs, ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + Math.min(2150, (_ctx_renderSongPlanInt24.plan.pulseMs * 9))));
                  var finBassMs = Math.min(finRingMs, ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + Math.min(1900, (_ctx_renderSongPlanInt24.plan.pulseMs * 8))));
                  var finYxSeed = (((_ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0);
                  var finYxBarIdx = (Array.isArray(_ctx_renderSongPlanInt24.plan.phrases) ? _ctx_renderSongPlanInt24.plan.phrases.length : 0);
                  var finYxCue = (((yxActive && (!_ctx_renderSongPlanInt24.useKeyboardRhythm)) && (!_ctx_renderSongPlanInt24.isNativeSynthGenre)) ? yxOps.planBarUnpluggedCue(yxCode12, { "barIdx": finYxBarIdx, "secKind": "outro", "loud": false, "isSectionEnd": true, "pulses": Math.max(4, cleanZero(Math.trunc((ev.durPulses || 4)))) }, finYxSeed) : null);
                  var finUseYxAcoustic = Boolean((((finYxCue && finYxCue.active) && finYxCue.useAcoustic) && finYxCue.replaceElectricRhythm));
                  if (((((_ctx_renderSongPlanInt24.emitGtr2 && zxActive) && zxCfg) && (zxCfg.celloMode > 0)) && (finArch === "chamber_cello_fade"))) {
                    var finCello = buildFinaleLetRingSegInt24(zxOps.renderChamberCelloInt24(vlFin.voiceTenths, finRingMs, zxCode12, false, _ctx_renderSongPlanInt24.gBps, 2654435769), 280);
                    renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, finCello, startS, 36);
                  }
                  if (((((_ctx_renderSongPlanInt24.emitGtr2 && finYxCue) && finYxCue.useFeltPiano) && (finYxCue.pianoGainPct > 0)) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                    var finFelt = buildFinaleLetRingSegInt24(yxOps.renderFeltNoirPianoInt24(vlFin.voiceTenths, finRingMs, yxCode12, _ctx_renderSongPlanInt24.gBps, (finYxSeed ^ 135792468)), 260);
                    renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, finFelt, startS, finYxCue.pianoGainPct);
                  }
                  if ((emitFinChord && (finArch !== "bass_groove_stripdown"))) {
                    if (finUseYxAcoustic) {
                      var finAcCue = { "pulses": 4, "pulseMs": Math.max(240, cleanZero(Math.trunc((finRingMs) / 4))), "strumPatternMask": 1, "chugPatternMask": 0, "acousticBody": finYxCue.acousticBody, "jangleAndCourse": finYxCue.jangleAndCourse, "micWoodAir": finYxCue.micWoodAir };
                      var finAcSeg = buildFinaleLetRingSegInt24(yxOps.renderAcousticCueInt24([vlFin.bassTenths].concat(vlFin.voiceTenths), finRingMs, yxCode12, finAcCue, _ctx_renderSongPlanInt24.gBps, (finYxSeed ^ 40503)), 280);
                      renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, finAcSeg, startS, finYxCue.acousticGainPct);
                    } else {
                      var clnFinWave = (_ctx_renderSongPlanInt24.useKeyboardRhythm ? rhythmKeyWave : ((_ctx_renderSongPlanInt24.hasActiveDistCart && (_ctx_renderSongPlanInt24.rigMode === "genre_native")) ? "dqf_dist" : "s20"));
                      var clnFinSeg = buildFinaleLetRingSegInt24(renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, vlFin.voiceTenths.concat([(_ctx_renderSongPlanInt24.tonicT * 2)]), finRingMs, clnFinWave, 0, 0, 720, false, _ctx_renderSongPlanInt24.verseDistCode), 240);
                      renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, clnFinSeg, startS, ((finArch === "chamber_cello_fade") ? 28 : 36));
                    }
                  }
                  if ((emitBass && (finArch !== "chamber_cello_fade"))) {
                    var bFinCln = vlFin.bassTenths;
                    var _wbCap_53 = 1048576, _wbCnt_53 = 0;
                    while ((bFinCln > 1180)) {
                      if (++_wbCnt_53 > _wbCap_53) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_53); }
                      bFinCln = cleanZero(Math.trunc((bFinCln) / 2));
                    }
                    var _wbCap_54 = 1048576, _wbCnt_54 = 0;
                    while ((bFinCln < 360)) {
                      if (++_wbCnt_54 > _wbCap_54) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_54); }
                      bFinCln = (bFinCln * 2);
                    }
                    var bFinClnSeg = buildFinaleLetRingSegInt24(renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [bFinCln], finBassMs, "bass_svt", 0), 240);
                    renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, bFinClnSeg, startS, ((finArch === "bass_groove_stripdown") ? 44 : 38));
                  }
                  if ((emitDrum && (finArch !== "chamber_cello_fade"))) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_15_warm", startS, 32);
                  }
                } else if (((finArch === "pedal_drone_fade") || (finArch === "organ_tube_letring"))) {
                  var availDrnMs = Math.max(960, (truncDivV3(((_ctx_renderSongPlanInt24.totalSamples - startS) * 1000), SAMPLE_RATE) - 160));
                  var drnRingMs = Math.min(availDrnMs, ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + Math.min(2150, (_ctx_renderSongPlanInt24.plan.pulseMs * 9))));
                  var drnBassMs = Math.min(drnRingMs, ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + Math.min(1900, (_ctx_renderSongPlanInt24.plan.pulseMs * 8))));
                  var drnYxSeed = (((_ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0);
                  var drnYxBarIdx = (Array.isArray(_ctx_renderSongPlanInt24.plan.phrases) ? _ctx_renderSongPlanInt24.plan.phrases.length : 0);
                  var drnYxCue = (((yxActive && (!_ctx_renderSongPlanInt24.useKeyboardRhythm)) && (!_ctx_renderSongPlanInt24.isNativeSynthGenre)) ? yxOps.planBarUnpluggedCue(yxCode12, { "barIdx": drnYxBarIdx, "secKind": "outro", "loud": false, "isSectionEnd": true, "pulses": Math.max(4, cleanZero(Math.trunc((ev.durPulses || 4)))) }, drnYxSeed) : null);
                  var drnUseYxAcoustic = Boolean((((drnYxCue && drnYxCue.active) && drnYxCue.useAcoustic) && drnYxCue.replaceElectricRhythm));
                  if ((((((_ctx_renderSongPlanInt24.emitGtr2 && zxActive) && zxCfg) && (zxCfg.hammondMode > 0)) && (finArch === "organ_tube_letring")) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                    var finB3 = buildFinaleLetRingSegInt24(zxOps.renderHammondLeslieInt24(vlFin.voiceTenths, drnRingMs, zxCode12, false, _ctx_renderSongPlanInt24.gBps, 2654435769), 280);
                    renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, finB3, startS, 28);
                  }
                  if (((((_ctx_renderSongPlanInt24.emitGtr2 && drnYxCue) && drnYxCue.useFeltPiano) && (drnYxCue.pianoGainPct > 0)) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                    var drnFelt = buildFinaleLetRingSegInt24(yxOps.renderFeltNoirPianoInt24(vlFin.voiceTenths, drnRingMs, yxCode12, _ctx_renderSongPlanInt24.gBps, (drnYxSeed ^ 135792468)), 260);
                    renderSongPlanInt24__pushGtr2Slab(_ctx_renderSongPlanInt24, drnFelt, startS, drnYxCue.pianoGainPct);
                  }
                  if (emitFinChord) {
                    if (drnUseYxAcoustic) {
                      var drnAcCue = { "pulses": 4, "pulseMs": Math.max(240, cleanZero(Math.trunc((drnRingMs) / 4))), "strumPatternMask": 1, "chugPatternMask": 0, "acousticBody": drnYxCue.acousticBody, "jangleAndCourse": drnYxCue.jangleAndCourse, "micWoodAir": drnYxCue.micWoodAir };
                      var drnAcSeg = buildFinaleLetRingSegInt24(yxOps.renderAcousticCueInt24([vlFin.bassTenths].concat(vlFin.voiceTenths), drnRingMs, yxCode12, drnAcCue, _ctx_renderSongPlanInt24.gBps, (drnYxSeed ^ 40503)), 280);
                      renderSongPlanInt24__mixGuitarDirectSegment(_ctx_renderSongPlanInt24, drnAcSeg, startS, drnYxCue.acousticGainPct);
                    } else {
                      var drnFinWave = (_ctx_renderSongPlanInt24.useKeyboardRhythm ? rhythmKeyWave : ((_ctx_renderSongPlanInt24.hasActiveDistCart && (_ctx_renderSongPlanInt24.rigMode === "genre_native")) ? "dqf_dist" : "tube"));
                      var drnFinSeg = buildFinaleLetRingSegInt24(renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, ((finArch === "organ_tube_letring") ? vlFin.voiceTenths.concat([(_ctx_renderSongPlanInt24.tonicT * 2)]) : finVoices), drnRingMs, drnFinWave, 0, 0, 740, false, _ctx_renderSongPlanInt24.verseDistCode), 240);
                      renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, drnFinSeg, startS, 36);
                    }
                  }
                  if (emitBass) {
                    var bFinDrn = vlFin.bassTenths;
                    var _wbCap_55 = 1048576, _wbCnt_55 = 0;
                    while ((bFinDrn > 1180)) {
                      if (++_wbCnt_55 > _wbCap_55) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_55); }
                      bFinDrn = cleanZero(Math.trunc((bFinDrn) / 2));
                    }
                    var _wbCap_56 = 1048576, _wbCnt_56 = 0;
                    while ((bFinDrn < 360)) {
                      if (++_wbCnt_56 > _wbCap_56) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_56); }
                      bFinDrn = (bFinDrn * 2);
                    }
                    var bFinDrnSeg = buildFinaleLetRingSegInt24(renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [bFinDrn], drnBassMs, "bass_svt", 0), 240);
                    renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, bFinDrnSeg, startS, 40);
                  }
                  if (emitDrum) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_open_close", startS, 34);
                  }
                } else {
                  var availFullMs = Math.max(680, (truncDivV3(((_ctx_renderSongPlanInt24.totalSamples - startS) * 1000), SAMPLE_RATE) - 160));
                  var fullRingMs = Math.min(availFullMs, ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + Math.min(2150, (_ctx_renderSongPlanInt24.plan.pulseMs * 9))));
                  var fullBassMs = Math.min(fullRingMs, ((ev.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + Math.min(1900, (_ctx_renderSongPlanInt24.plan.pulseMs * 8))));
                  if (emitFinChord) {
                    var finWave = (_ctx_renderSongPlanInt24.useKeyboardRhythm ? rhythmKeyWave : (_ctx_renderSongPlanInt24.useGenreQsp ? renderSongPlanInt24__resolveSectionAmpWave(_ctx_renderSongPlanInt24, true, false) : "s20"));
                    var finSeg = buildFinaleLetRingSegInt24(renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, finVoices, fullRingMs, finWave, 0, 0, 960), 280);
                    renderSongPlanInt24__mixKeysSegment(_ctx_renderSongPlanInt24, finSeg, startS, 64);
                  }
                  if (((((!needTwoStemPasses) && _ctx_renderSongPlanInt24.emitLead) && _ctx_renderSongPlanInt24.useGenreQsp) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                    var finUpRoot = ((_ctx_renderSongPlanInt24.tonicT < 1950) ? (_ctx_renderSongPlanInt24.tonicT * 2) : _ctx_renderSongPlanInt24.tonicT);
                    var finUpVoices = [finUpRoot, cleanZero(Math.trunc(((finUpRoot * 3)) / 2)), (finUpRoot * 2)];
                    var finLeadWave = (_ctx_renderSongPlanInt24.hasActiveDistCart ? "dqf_dist" : renderSongPlanInt24__resolveSectionAmpWave(_ctx_renderSongPlanInt24, true, false));
                    var finLeadSeg = buildFinaleLetRingSegInt24(renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, finUpVoices, fullRingMs, finLeadWave, 1, 0, 920, false, _ctx_renderSongPlanInt24.distCode), 280);
                    renderSongPlanInt24__mixLeadSegment(_ctx_renderSongPlanInt24, finLeadSeg, startS, renderSongPlanInt24__scaleLeadGain(_ctx_renderSongPlanInt24, 28, false));
                  }
                  if ((emitBass && _ctx_renderSongPlanInt24.useGenreQsp)) {
                    var bFinFull = vlFin.bassTenths;
                    var _wbCap_57 = 1048576, _wbCnt_57 = 0;
                    while ((bFinFull > 1180)) {
                      if (++_wbCnt_57 > _wbCap_57) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_57); }
                      bFinFull = cleanZero(Math.trunc((bFinFull) / 2));
                    }
                    var _wbCap_58 = 1048576, _wbCnt_58 = 0;
                    while ((bFinFull < 360)) {
                      if (++_wbCnt_58 > _wbCap_58) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_58); }
                      bFinFull = (bFinFull * 2);
                    }
                    var bFinFullSeg = buildFinaleLetRingSegInt24(renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, [bFinFull], fullBassMs, "bass_svt", 0), 260);
                    renderSongPlanInt24__mixBassSegment(_ctx_renderSongPlanInt24, bFinFullSeg, startS, 50);
                  }
                  if (emitDrum) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "crash_accent", startS, 68);
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", startS, 62);
                  }
                }
                continue;
              }
              if ((needTwoStemPasses || ((((!_ctx_renderSongPlanInt24.emitLead) && (!_ctx_renderSongPlanInt24.emitGtr2)) && (!_ctx_renderSongPlanInt24.emitHarm)) && (!_ctx_renderSongPlanInt24.emitLeadVox)))) {
                continue;
              }
              renderSongPlanInt24__renderLeadTrackEvent(_ctx_renderSongPlanInt24, ev, startS, i);
            }
            flushMonophonicStrumQueue(_ctx_renderSongPlanInt24.keysDstL, _ctx_renderSongPlanInt24.keysDstR, _ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.ch2StrumQueue, 384);
            if ((!needTwoStemPasses)) {
              flushMonophonicStrumQueue(_ctx_renderSongPlanInt24.leadDstL, _ctx_renderSongPlanInt24.leadDstR, _ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.leadNoteQueue, 384);
            }
            var chordChangeSamples = [];
            var chordDelaySpans = [];
            var nFxBlocks = Math.max(1, cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.totalSamples + 63)) / 64)));
            var keysChorusBypassMap = ((fxCfg.chorusMode > 0) ? new Uint8Array(nFxBlocks) : null);
            var lastPhraseEndBlock = 0;
            var lastPhraseBypassedChorus = false;
            if (Array.isArray(_ctx_renderSongPlanInt24.plan.phrases)) {
              for (var cpi = 0; cpi < _ctx_renderSongPlanInt24.plan.phrases.length; cpi++) {
                var curPh = _ctx_renderSongPlanInt24.plan.phrases[cpi];
                if ((curPh && curPh.chordStage)) {
                  chordDelaySpans.push({ "startSample": (curPh.startPulse * _ctx_renderSongPlanInt24.pulseSamples), "endSample": ((curPh.startPulse + curPh.pulses) * _ctx_renderSongPlanInt24.pulseSamples), "chordStage": curPh.chordStage });
                }
                var yxBypassHere = Boolean((((yxActive && curPh) && (!curPh.loud)) && yxOps.planBarUnpluggedCue(yxCode12, { "barIdx": cpi, "secKind": curPh.secKind, "loud": Boolean(curPh.loud), "isSectionEnd": Boolean(curPh.isSectionEndBar), "pulses": Math.max(4, cleanZero(Math.trunc((curPh.pulses || 8)))) }, (((_ctx_renderSongPlanInt24.plan.generatorSeedU32 || 2654435769)) >>> 0)).useAcoustic));
                var cb1 = (curPh ? Math.min(nFxBlocks, cleanZero(Math.trunc(((((curPh.startPulse + curPh.pulses) * _ctx_renderSongPlanInt24.pulseSamples) + 63)) / 64))) : 0);
                if ((cb1 > lastPhraseEndBlock)) {
                  lastPhraseEndBlock = cb1;
                }
                var bypassHere = Boolean((curPh && (curPh.bypassKeysLfoChorus || yxBypassHere)));
                if ((cpi === (_ctx_renderSongPlanInt24.plan.phrases.length - 1))) {
                  lastPhraseBypassedChorus = bypassHere;
                }
                if ((keysChorusBypassMap && bypassHere)) {
                  var cb0 = Math.max(0, cleanZero(Math.trunc(((curPh.startPulse * _ctx_renderSongPlanInt24.pulseSamples)) / 64)));
                  for (var cbi = cb0; cbi < cb1; cbi++) {
                    keysChorusBypassMap[cbi] = 1;
                  }
                }
                if ((cpi > 0)) {
                  var prvPh = _ctx_renderSongPlanInt24.plan.phrases[(cpi - 1)];
                  var curCs = ((curPh && curPh.chordStage) || null);
                  var prvCs = ((prvPh && prvPh.chordStage) || null);
                  if (((curCs && prvCs) && (((curCs.rootNum !== prvCs.rootNum) || (curCs.rootDen !== prvCs.rootDen)) || (Boolean(curCs.minor) !== Boolean(prvCs.minor))))) {
                    chordChangeSamples.push((curPh.startPulse * _ctx_renderSongPlanInt24.pulseSamples));
                  }
                }
              }
            }
            if ((keysChorusBypassMap && lastPhraseBypassedChorus)) {
              for (var tailCbi = lastPhraseEndBlock; tailCbi < nFxBlocks; tailCbi++) {
                keysChorusBypassMap[tailCbi] = 1;
              }
            }
            if (((useSplitKeysBus && stemL) && stemR)) {
              if (((phaserMode > 0) && (fxCfg.routing === 2))) {
                var keysPhaserGate = bandPort.ops.buildPhaserConsonanceGateMap(_ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.keysDelayNotes, chordDelaySpans, _ctx_renderSongPlanInt24.plan.bandOrbit, _ctx_renderSongPlanInt24.plan.phrases, _ctx_renderSongPlanInt24.pulseSamples);
                fxPort.ops.processPhaserStereoInt24(stemL, stemR, phaserMode, keysPhaserGate);
              }
              if ((fxCfg.chorusMode > 0)) {
                fxPort.ops.processChorusStereoInt24(stemL, stemR, fxCfg.chorusMode, keysChorusBypassMap);
              }
              if (((fxCfg.delaySubdiv > 0) && (fxCfg.routing === 2))) {
                var keysHarmMap = fxPort.ops.buildDelayHarmonicMap(_ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.keysDelayNotes, chordDelaySpans);
                fxPort.ops.processDelayStereoInt24(stemL, stemR, fxCfg.delaySubdiv, Math.max(0, (fxCfg.delayMix - 1)), _ctx_renderSongPlanInt24.pulseSamples, chordChangeSamples, keysHarmMap);
              }
              if (((wantVocalGuitarCarve && _ctx_renderSongPlanInt24.lvOps) && Array.isArray(_ctx_renderSongPlanInt24.plan.phrases))) {
                var carveQ10Val = (lvCfg ? lvCfg.carveQ10 : 812);
                for (var vpi = 0; vpi < _ctx_renderSongPlanInt24.plan.phrases.length; vpi++) {
                  var vPh = _ctx_renderSongPlanInt24.plan.phrases[vpi];
                  if ((vPh && vPh.lvActiveInBar)) {
                    _ctx_renderSongPlanInt24.lvOps.applyVocalPocketCarveToRangeInt24(stemL, stemR, (vPh.startPulse * _ctx_renderSongPlanInt24.pulseSamples), ((vPh.startPulse + vPh.pulses) * _ctx_renderSongPlanInt24.pulseSamples), carveQ10Val);
                  }
                }
              }
              for (var ki = 0; ki < _ctx_renderSongPlanInt24.totalSamples; ki++) {
                _ctx_renderSongPlanInt24.mixL[ki] += stemL[ki];
                _ctx_renderSongPlanInt24.mixR[ki] += stemR[ki];
              }
              if (needTwoStemPasses) {
                stemL.fill(0);
                stemR.fill(0);
                _ctx_renderSongPlanInt24.leadDelayNotes = [];
              }
            }
            if (needTwoStemPasses) {
              for (var liEv = 0; liEv < _ctx_renderSongPlanInt24.plan.events.length; liEv++) {
                var evL = _ctx_renderSongPlanInt24.plan.events[liEv];
                if ((evL.kind === "chord_pad")) {
                  continue;
                }
                var startSL = (evL.pulse * _ctx_renderSongPlanInt24.pulseSamples);
                if ((startSL >= _ctx_renderSongPlanInt24.totalSamples)) {
                  continue;
                }
                if ((evL.kind === "finale")) {
                  var finArchL = String(((evL.outroArchetype || _ctx_renderSongPlanInt24.plan.outroArchetype) || "unison_ritard_stabs"));
                  var isQuietOrChokeFinL = ((((((finArchL === "riff_breakdown_choke") || (finArchL === "quiet_clean_deconstruct")) || (finArchL === "chamber_cello_fade")) || (finArchL === "bass_groove_stripdown")) || (finArchL === "pedal_drone_fade")) || (finArchL === "organ_tube_letring"));
                  if (((((!isQuietOrChokeFinL) && _ctx_renderSongPlanInt24.emitLead) && _ctx_renderSongPlanInt24.useGenreQsp) && (!_ctx_renderSongPlanInt24.useKeyboardRhythm))) {
                    var availFullMsL = Math.max(680, (truncDivV3(((_ctx_renderSongPlanInt24.totalSamples - startSL) * 1000), SAMPLE_RATE) - 160));
                    var fullRingMsL = Math.min(availFullMsL, ((evL.durPulses * _ctx_renderSongPlanInt24.plan.pulseMs) + Math.min(2150, (_ctx_renderSongPlanInt24.plan.pulseMs * 9))));
                    var finUpRootL = ((_ctx_renderSongPlanInt24.tonicT < 1950) ? (_ctx_renderSongPlanInt24.tonicT * 2) : _ctx_renderSongPlanInt24.tonicT);
                    var finUpVoicesL = [finUpRootL, cleanZero(Math.trunc(((finUpRootL * 3)) / 2)), (finUpRootL * 2)];
                    var finLeadWaveL = (_ctx_renderSongPlanInt24.hasActiveDistCart ? "dqf_dist" : renderSongPlanInt24__resolveSectionAmpWave(_ctx_renderSongPlanInt24, true, false));
                    var finLeadSegL = buildFinaleLetRingSegInt24(renderSongPlanInt24__getCachedVoice(_ctx_renderSongPlanInt24, finUpVoicesL, fullRingMsL, finLeadWaveL, 1, 0, 920, false, _ctx_renderSongPlanInt24.distCode), 280);
                    renderSongPlanInt24__mixLeadSegment(_ctx_renderSongPlanInt24, finLeadSegL, startSL, renderSongPlanInt24__scaleLeadGain(_ctx_renderSongPlanInt24, 28, false));
                  }
                  continue;
                }
                renderSongPlanInt24__renderLeadTrackEvent(_ctx_renderSongPlanInt24, evL, startSL, liEv);
              }
              flushMonophonicStrumQueue(_ctx_renderSongPlanInt24.leadDstL, _ctx_renderSongPlanInt24.leadDstR, _ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.leadNoteQueue, 384);
            }
            if (((useSplitLeadBus && stemL) && stemR)) {
              if ((phaserMode > 0)) {
                var leadPhaserGate = bandPort.ops.buildPhaserConsonanceGateMap(_ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.leadDelayNotes, chordDelaySpans, _ctx_renderSongPlanInt24.plan.bandOrbit, _ctx_renderSongPlanInt24.plan.phrases, _ctx_renderSongPlanInt24.pulseSamples);
                fxPort.ops.processPhaserStereoInt24(stemL, stemR, phaserMode, leadPhaserGate);
              }
              var isTubeOrDistGuitarLead = Boolean(((((_ctx_renderSongPlanInt24.rigMode !== "dual_piano") && (!_ctx_renderSongPlanInt24.isNativeSynthGenre)) && _ctx_renderSongPlanInt24.mainDistCfg) && (_ctx_renderSongPlanInt24.mainDistCfg.topology > 0)));
              if (((fxCfg.chorusMode > 0) && (!isTubeOrDistGuitarLead))) {
                fxPort.ops.processChorusStereoInt24(stemL, stemR, fxCfg.chorusMode);
              }
              if ((effLeadDelaySubdiv > 0)) {
                var leadHarmMap = fxPort.ops.buildDelayHarmonicMap(_ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.leadDelayNotes, chordDelaySpans);
                fxPort.ops.processDelayStereoInt24(stemL, stemR, effLeadDelaySubdiv, effLeadDelayMix, _ctx_renderSongPlanInt24.pulseSamples, chordChangeSamples, leadHarmMap);
              }
              for (var li = 0; li < _ctx_renderSongPlanInt24.totalSamples; li++) {
                _ctx_renderSongPlanInt24.mixL[li] += stemL[li];
                _ctx_renderSongPlanInt24.mixR[li] += stemR[li];
              }
            }
            stemL = null;
            stemR = null;
            if (emitDrum) {
              var halfPulseS = (((_ctx_renderSongPlanInt24.pulseSamples) | 0) >> (1));
              var allow16thHat = ((_ctx_renderSongPlanInt24.plan.bpm <= 220) && (halfPulseS >= 1800));
              var isHyperBpm = (_ctx_renderSongPlanInt24.plan.bpm > 460);
              var customGrid = (((_ctx_renderSongPlanInt24.o.customBeatGrid && Array.isArray(_ctx_renderSongPlanInt24.o.customBeatGrid.kick)) && (_ctx_renderSongPlanInt24.o.customBeatGrid.steps > 0)) ? _ctx_renderSongPlanInt24.o.customBeatGrid : null);
              if (customGrid) {
                var gSteps = customGrid.steps;
                var subPerPulse = ((gSteps >= 12) ? 2 : 1);
                for (var cp = 0; cp < (_ctx_renderSongPlanInt24.plan.totalPulses - 4); cp++) {
                  for (var cSub = 0; cSub < subPerPulse; cSub++) {
                    if (((cSub === 1) && isHyperBpm)) {
                      continue;
                    }
                    var csIdx = (((cp * subPerPulse) + cSub) % gSteps);
                    var cSamp = ((cp * _ctx_renderSongPlanInt24.pulseSamples) + ((cSub === 1) ? halfPulseS : 0));
                    if ((cSamp >= _ctx_renderSongPlanInt24.totalSamples)) {
                      continue;
                    }
                    var customHasCrash = (customGrid.tom[csIdx] === 4);
                    if (customGrid.kick[csIdx]) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", cSamp, ((cSub === 1) ? 58 : 68));
                    }
                    if ((customGrid.snare[csIdx] === 2)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", cSamp, 42);
                    } else if (customGrid.snare[csIdx]) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", cSamp, 68);
                    }
                    if ((!customHasCrash)) {
                      var cHatV = customGrid.hat[csIdx];
                      if ((cHatV === 4)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_sizzle", cSamp, 50);
                      } else if ((cHatV === 2)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_o", cSamp, 52);
                      } else if ((cHatV === 3)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ride", cSamp, 54);
                      } else if ((cHatV && ((!isHyperBpm) || ((cp & 1) === 0)))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (((cSub === 1) || ((csIdx & 1) === 1)) ? "hat_c_tip" : "hat_c"), cSamp, ((cSub === 1) ? 34 : 46));
                      }
                    }
                    if ((customGrid.tom[csIdx] === 1)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_hi", cSamp, 62);
                    } else if ((customGrid.tom[csIdx] === 2)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_mid", cSamp, 62);
                    } else if ((customGrid.tom[csIdx] === 3)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", cSamp, 64);
                    } else if (customHasCrash) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "crash", cSamp, 66);
                    }
                  }
                }
              } else if (_ctx_renderSongPlanInt24.useGenreQsp) {
                var grv = _ctx_renderSongPlanInt24.genreCfg.drumGroove;
                _ctx_renderSongPlanInt24.isElecKit = Boolean((((grv === 5) || (_ctx_renderSongPlanInt24.genreCfg.ampProfile === 4)) || (_ctx_renderSongPlanInt24.genreCfg.ampProfile === 5)));
                var rideVoice = (_ctx_renderSongPlanInt24.isElecKit ? "ride_elec" : "hat_15_warm");
                var aksakWord = ((grv === 3) ? prngPort.ops.buildAmmannWord(2) : ((grv === 4) ? prngPort.ops.buildAmmannWord(3) : null));
                var phCursor = 0;
                for (var dp = 0; dp < (_ctx_renderSongPlanInt24.plan.totalPulses - 4); dp++) {
                  var _wbCap_59 = 1048576, _wbCnt_59 = 0;
                  while ((((phCursor + 1) < _ctx_renderSongPlanInt24.plan.phrases.length) && (dp >= _ctx_renderSongPlanInt24.plan.phrases[(phCursor + 1)].startPulse))) {
                    if (++_wbCnt_59 > _wbCap_59) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_59); }
                    phCursor += 1;
                  }
                  var actPh = (_ctx_renderSongPlanInt24.plan.phrases[phCursor] || _ctx_renderSongPlanInt24.plan.phrases[0]);
                  var dMask4 = ((_ctx_renderSongPlanInt24.soloActive || (actPh.stemMask4 === undefined)) ? 15 : (actPh.stemMask4 & 15));
                  if (((dMask4 & 8) === 0)) {
                    continue;
                  }
                  var relB = (dp - actPh.startPulse);
                  var dSample = (dp * _ctx_renderSongPlanInt24.pulseSamples);
                  var isIntroSec = ((actPh.secKind === "intro") || (actPh.secKind === "breakdown"));
                  var isLoudD = Boolean(actPh.loud);
                  var useRideSec = (((((actPh.secKind === "bridge") || (actPh.secKind === "chorus2")) || (actPh.secKind === "chorus3")) || (actPh.secKind === "climax")) || (actPh.secKind === "breakdown"));
                  var dScale = (isLoudD ? 100 : (isIntroSec ? 76 : 88));
                  _ctx_renderSongPlanInt24.kxDrumPh = actPh;
                  _ctx_renderSongPlanInt24.kxDrumRelB = relB;
                  _ctx_renderSongPlanInt24.kxDrumElec = _ctx_renderSongPlanInt24.isElecKit;
                  if ((((((((_ctx_renderSongPlanInt24.kxActive && (_ctx_renderSongPlanInt24.kxCfg.hatArticMode >= 1)) && (!_ctx_renderSongPlanInt24.isElecKit)) && (!isHyperBpm)) && (!actPh.isFillBar)) && (!actPh.stopTimeDrop)) && (useRideSec || isIntroSec)) && ((relB === 2) || (relB === 6)))) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_pedal", dSample, cleanZero(Math.trunc(((26 * dScale)) / 100)));
                  }
                  var isSecEntry = ((dp === actPh.startPulse) && (((actPh.idx === 1) || (!_ctx_renderSongPlanInt24.plan.phrases[(actPh.idx - 2)])) || (_ctx_renderSongPlanInt24.plan.phrases[(actPh.idx - 2)].secKind !== actPh.secKind)));
                  var hasCrashHere = Boolean((isSecEntry && (isLoudD || (actPh.secKind === "prechorus"))));
                  if (hasCrashHere) {
                    var useAccentCrash = ((((actPh.secKind === "chorus2") || (actPh.secKind === "chorus3")) || (actPh.secKind === "bridge")) || (actPh.secKind === "climax"));
                    var entryCrashKind = (_ctx_renderSongPlanInt24.isElecKit ? "crash_elec" : (useAccentCrash ? "crash_accent" : "crash"));
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, entryCrashKind, dSample, (isLoudD ? 58 : 44));
                  }
                  if (Array.isArray(actPh.extraCymbalHits)) {
                    for (var eci = 0; eci < actPh.extraCymbalHits.length; eci++) {
                      var ech = actPh.extraCymbalHits[eci];
                      if (((ech.relPulse === relB) && (!hasCrashHere))) {
                        hasCrashHere = true;
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (ech.kind || "crash_accent"), dSample, cleanZero(Math.trunc(((ech.velPct * dScale)) / 100)));
                      }
                    }
                  }
                  if ((actPh.chorusSizzleMode === "ride_and_open_shimmer")) {
                    useRideSec = true;
                  }
                  var hasZeroSubDoubleKick = false;
                  if (((((!actPh.isFillBar) && (!actPh.stopTimeDrop)) && (!isHyperBpm)) && Array.isArray(actPh.doubleKickHits))) {
                    for (var dkh = 0; dkh < actPh.doubleKickHits.length; dkh++) {
                      var dkObj = actPh.doubleKickHits[dkh];
                      if ((dkObj.relPulse !== relB)) {
                        continue;
                      }
                      var subDen = Math.max(1, cleanZero(Math.trunc((dkObj.subDenom || 1))));
                      var subNum = Math.max(0, cleanZero(Math.trunc((dkObj.subNumer || 0))));
                      if ((subNum === 0)) {
                        hasZeroSubDoubleKick = true;
                      }
                      var dkSamp = (dSample + truncDivV3((_ctx_renderSongPlanInt24.pulseSamples * subNum), subDen));
                      if ((dkSamp < _ctx_renderSongPlanInt24.totalSamples)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (dkObj.rightFoot ? "kick_r" : "kick"), dkSamp, cleanZero(Math.trunc(((dkObj.velPct * dScale)) / 100)));
                      }
                    }
                  }
                  if (((((!actPh.isFillBar) && (!actPh.stopTimeDrop)) && (!isHyperBpm)) && Array.isArray(actPh.tribalTomHits))) {
                    for (var tth = 0; tth < actPh.tribalTomHits.length; tth++) {
                      var ttObj = actPh.tribalTomHits[tth];
                      if ((ttObj.relPulse !== relB)) {
                        continue;
                      }
                      var tSubDen = Math.max(1, cleanZero(Math.trunc((ttObj.subDenom || 1))));
                      var tSubNum = Math.max(0, cleanZero(Math.trunc((ttObj.subNumer || 0))));
                      var ttSamp = (dSample + truncDivV3((_ctx_renderSongPlanInt24.pulseSamples * tSubNum), tSubDen));
                      if ((ttSamp < _ctx_renderSongPlanInt24.totalSamples)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (ttObj.kind || "tom_lo"), ttSamp, cleanZero(Math.trunc(((ttObj.velPct * dScale)) / 100)));
                      }
                    }
                  }
                  var isBuildRiserEnd = Boolean(((((_ctx_renderSongPlanInt24.plan.songForm === "build_drop") && (actPh.secKind === "prechorus")) && ((actPh.stemMask4 & 15) === 11)) && ((!_ctx_renderSongPlanInt24.plan.phrases[actPh.idx]) || (_ctx_renderSongPlanInt24.plan.phrases[actPh.idx].secKind !== "prechorus"))));
                  if (isBuildRiserEnd) {
                    var riserVel = Math.min(78, (42 + (relB * 5)));
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, riserVel);
                    if ((((!isHyperBpm) && (relB >= cleanZero(Math.trunc((actPh.pulses) / 2)))) && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", (dSample + halfPulseS), Math.max(32, (riserVel - 12)));
                    }
                    continue;
                  }
                  var phTransM = ((actPh.transitionMode !== undefined) ? actPh.transitionMode : _ctx_renderSongPlanInt24.activeTransModeRender);
                  if ((actPh.stopTimeDrop && (relB >= (actPh.pulses - actPh.stopTimeDrop)))) {
                    if ((phTransM === 5)) {
                      continue;
                    }
                    var isFinalVacPulse = (relB === (actPh.pulses - 1));
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (isFinalVacPulse ? "snare" : "ghost"), dSample, (isFinalVacPulse ? 72 : 46));
                    continue;
                  }
                  if (((actPh.outroStage === "unison_ritard_stabs") || (actPh.outroStage === "descending_cadence_walk"))) {
                    var dStabs = ((Array.isArray(actPh.outroStabPulses) && (actPh.outroStabPulses.length > 0)) ? actPh.outroStabPulses : ((actPh.outroStage === "descending_cadence_walk") ? bandPort.ops.getOutroWalkdownPulses(actPh.pulses, _ctx_renderSongPlanInt24.planTimeSig) : bandPort.ops.getOutroUnisonStabPulses(actPh.pulses, _ctx_renderSongPlanInt24.planTimeSig)));
                    for (var dsi = 0; dsi < dStabs.length; dsi++) {
                      if ((dStabs[dsi] === relB)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 66);
                        if (((actPh.outroStage === "unison_ritard_stabs") || ((dsi & 1) === 1))) {
                          renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, 74);
                        }
                        var walkTom = ((dsi === 0) ? "tom_hi" : ((dsi === 1) ? "tom_mid" : "tom_lo"));
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((actPh.outroStage === "descending_cadence_walk") ? walkTom : "tom_lo"), dSample, 62);
                        if ((!hasCrashHere)) {
                          renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "crash_ride", dSample, 54);
                        }
                        break;
                      }
                    }
                    continue;
                  }
                  if (((actPh.outroStage === "riff_breakdown_choke") || (actPh.outroStage === "syncopated_chug_tag"))) {
                    var dChk = bandPort.ops.getOutroChugChokePulses(actPh.pulses);
                    for (var dci = 0; dci < dChk.chugs.length; dci++) {
                      if ((dChk.chugs[dci] === relB)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 68);
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_c", dSample, 46);
                        break;
                      }
                    }
                    if ((relB === dChk.chokePulse)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 72);
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, 78);
                      if (((actPh.outroStage === "syncopated_chug_tag") && (!hasCrashHere))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_o", dSample, 50);
                      }
                    }
                    continue;
                  }
                  if (((actPh.introStage === "lone_motif_flam_slam") && ((dMask4 & 8) !== 0))) {
                    if ((actPh.isSectionEndBar && (relB === Math.max(0, (actPh.pulses - 2))))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "hat_o" : "hat_open_close"), dSample, 48);
                    } else if ((actPh.isSectionEndBar && (relB === (actPh.pulses - 1)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 58);
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"), dSample, 70);
                    } else if (((relB & 1) === 0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "hat_c" : "hat_15_warm"), dSample, ((relB === 0) ? 32 : 26));
                    }
                    continue;
                  }
                  if (((((actPh.introStage === "clean_strum_hat_pocket") || (actPh.introStage === "octave_dyad_halftime_drop")) && (!actPh.loud)) && ((dMask4 & 8) !== 0))) {
                    if ((relB === 0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 42);
                    }
                    if ((actPh.isSectionEndBar && (relB === (actPh.pulses - 1)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 54);
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"), dSample, 66);
                    } else if (((relB & 1) === 0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "hat_c" : "hat_15_warm"), dSample, ((relB === 0) ? 36 : 28));
                    }
                    continue;
                  }
                  if (((actPh.introStage === "clean_palm_pluck_pickup") && (!actPh.isSectionEndBar))) {
                    if (((relB === 0) || (relB === cleanZero(Math.trunc((actPh.pulses) / 2))))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 48);
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_15_warm", dSample, 36);
                    }
                    continue;
                  }
                  if (((actPh.outroStage === "quiet_clean_deconstruct") || (actPh.outroStage === "chamber_cello_fade"))) {
                    if ((actPh.outroStage === "chamber_cello_fade")) {
                      continue;
                    }
                    if ((relB === 0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 38);
                      if ((!hasCrashHere)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, rideVoice, dSample, 36);
                      }
                    } else if ((relB === cleanZero(Math.trunc((actPh.pulses) / 2)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, 30);
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, rideVoice, dSample, 32);
                    }
                    continue;
                  }
                  if ((actPh.outroStage === "bass_groove_stripdown")) {
                    if (((relB === 0) || (relB === Math.max(2, (cleanZero(Math.trunc((actPh.pulses) / 2)) + 1))))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 46);
                    }
                    if ((relB === cleanZero(Math.trunc((actPh.pulses) / 2)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, 40);
                    }
                    if (((relB & 1) === 0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_15_warm", dSample, 36);
                    }
                    continue;
                  }
                  if (((actPh.outroStage === "pedal_drone_fade") || (actPh.outroStage === "organ_tube_letring"))) {
                    if ((relB === 0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 44);
                      if ((actPh.outroStage === "pedal_drone_fade")) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", dSample, 42);
                      }
                      if (((!_ctx_renderSongPlanInt24.isElecKit) && (!hasCrashHere))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_open_close", dSample, 36);
                      }
                    } else if (((actPh.outroStage === "pedal_drone_fade") && (relB === cleanZero(Math.trunc((actPh.pulses) / 2))))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", dSample, 34);
                    }
                    continue;
                  }
                  if ((actPh.outroStage === "double_time_drum_flurry")) {
                    if ((actPh.isSectionEndBar && (relB >= Math.max(2, (actPh.pulses - 4))))) {
                      var flStep = (relB - Math.max(2, (actPh.pulses - 4)));
                      var flVoice = ((flStep === 0) ? "tom_hi" : ((flStep === 1) ? "tom_mid" : ((flStep === 2) ? "tom_lo" : (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"))));
                      var flVelD = Math.min(76, (58 + (flStep * 5)));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, Math.min(68, (54 + (flStep * 4))));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, flVoice, dSample, flVelD);
                      if (((((flStep === 3) && (!isHyperBpm)) && (halfPulseS >= 4200)) && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", (dSample + halfPulseS), Math.max(48, (flVelD - 6)));
                      }
                    } else {
                      if ((((relB & 1) === 0) || (relB === 3))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 62);
                      }
                      if (((relB === 2) || (relB === 6))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, 72);
                      }
                      if ((!hasCrashHere)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "crash_ride", dSample, (((relB & 1) === 0) ? 52 : 44));
                      }
                    }
                    continue;
                  }
                  if ((actPh.outroStage === "double_time_blitz")) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (((relB & 1) === 0) ? "kick" : "snare"), dSample, (((relB & 1) === 0) ? 66 : 72));
                    if ((!hasCrashHere)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "crash_ride", dSample, 52);
                    }
                    continue;
                  }
                  if ((actPh.outroStage === "halftime_crash_tag")) {
                    var halfBeatP = Math.max(2, (((actPh.pulses) | 0) >> (1)));
                    var syncKickP = Math.min((actPh.pulses - 1), (halfBeatP + 1));
                    if (((relB === 0) || ((!isHyperBpm) && (relB === syncKickP)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 64);
                    }
                    if ((relB === halfBeatP)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, 74);
                    }
                    if (((!hasCrashHere) && ((relB & 1) === 0))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "crash_ride", dSample, 52);
                    }
                    continue;
                  }
                  var allowTom16th = Boolean(((!isHyperBpm) && (halfPulseS >= 5600)));
                  var allowSnare16th = Boolean(((!isHyperBpm) && (halfPulseS >= 4200)));
                  var isSecEndFill = Boolean((actPh.isFillBar && actPh.isSectionEndBar));
                  if ((((((phTransM === 1) || (isIntroSec && actPh.leadsIntoLoud)) && actPh.isSectionEndBar) && (actPh.pulses >= 4)) && (relB === (actPh.pulses - 2)))) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "hat_o" : "hat_open_close"), dSample, (actPh.leadsIntoLoud ? 48 : 40));
                    if ((actPh.leadsIntoLoud && ((dSample + _ctx_renderSongPlanInt24.pulseSamples) < _ctx_renderSongPlanInt24.totalSamples))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"), (dSample + _ctx_renderSongPlanInt24.pulseSamples), 68);
                    }
                  }
                  if ((isSecEndFill && (phTransM === 2))) {
                    var hemMaskD = gravPort.ops.getAmmannHemiolaMask(actPh.pulses);
                    if (hemMaskD[relB]) {
                      var isLastHem = (relB >= (actPh.pulses - 3));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((64 * dScale)) / 100)));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc((((isLastHem ? 74 : 66) * dScale)) / 100)));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (isLastHem ? "tom_lo" : "tom_mid"), dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                      if ((isLastHem && (!hasCrashHere))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_o", dSample, cleanZero(Math.trunc(((46 * dScale)) / 100)));
                      }
                    }
                    continue;
                  }
                  if (((isSecEndFill && (phTransM === 3)) && (relB >= Math.max(2, (actPh.pulses - 4))))) {
                    var remL01 = (actPh.pulses - relB);
                    if ((remL01 === 4)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_hi", dSample, cleanZero(Math.trunc(((56 * dScale)) / 100)));
                    } else if ((remL01 === 3)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_mid", dSample, cleanZero(Math.trunc(((60 * dScale)) / 100)));
                    } else if ((remL01 === 2)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", dSample, cleanZero(Math.trunc(((64 * dScale)) / 100)));
                      if ((allowSnare16th && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", (dSample + halfPulseS), cleanZero(Math.trunc(((48 * dScale)) / 100)));
                      }
                    } else {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((62 * dScale)) / 100)));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"), dSample, cleanZero(Math.trunc(((72 * dScale)) / 100)));
                      if ((allowSnare16th && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", (dSample + halfPulseS), cleanZero(Math.trunc(((64 * dScale)) / 100)));
                      }
                    }
                    continue;
                  }
                  if (((isSecEndFill && (phTransM === 4)) && (relB >= Math.max(2, cleanZero(Math.trunc((actPh.pulses) / 2)))))) {
                    var bStart4 = Math.max(2, cleanZero(Math.trunc((actPh.pulses) / 2)));
                    var bSpan4 = Math.max(1, (actPh.pulses - bStart4));
                    var bProg4 = (relB - bStart4);
                    var bVel4 = cleanZero(Math.trunc((((48 + truncDivV3((bProg4 * 26), bSpan4)) * dScale)) / 100));
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, Math.max(38, (bVel4 - 6)));
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, bVel4);
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", dSample, Math.max(36, (bVel4 - 4)));
                    if (((relB === (actPh.pulses - 1)) && (!hasCrashHere))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_o", dSample, cleanZero(Math.trunc(((46 * dScale)) / 100)));
                    }
                    if (((allowSnare16th && (relB === (actPh.pulses - 1))) && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", (dSample + halfPulseS), Math.max(32, (bVel4 - 10)));
                    }
                    continue;
                  }
                  if (((isSecEndFill && (phTransM === 5)) && (relB >= Math.max(2, (actPh.pulses - 3))))) {
                    var flamTargetP = ((actPh.stopTimeDrop > 0) ? ((actPh.pulses - actPh.stopTimeDrop) - 1) : (actPh.pulses - 1));
                    if ((relB === flamTargetP)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((66 * dScale)) / 100)));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((74 * dScale)) / 100)));
                      var flamOffS = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (dSample + 1344));
                      if ((flamOffS < _ctx_renderSongPlanInt24.totalSamples)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", flamOffS, cleanZero(Math.trunc(((70 * dScale)) / 100)));
                      }
                    } else if ((relB < flamTargetP)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_mid", dSample, cleanZero(Math.trunc(((56 * dScale)) / 100)));
                    }
                    continue;
                  }
                  if (((isSecEndFill && (phTransM === 6)) && (relB >= Math.max(0, (actPh.pulses - 4))))) {
                    var startP6 = Math.max(0, (actPh.pulses - 4));
                    var relFill6 = (relB - startP6);
                    var tripStepS = cleanZero(Math.trunc(((_ctx_renderSongPlanInt24.pulseSamples * 2)) / 3));
                    if (((!isHyperBpm) && (tripStepS >= 5200))) {
                      if (((relFill6 === 0) || (relFill6 === 2))) {
                        var TRIP_6 = ["tom_hi", "tom_mid", "kick", "snare", "tom_lo", (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam")];
                        var TVEL_6 = [60, 58, 66, 68, 66, 74];
                        var base6 = ((relFill6 === 0) ? 0 : 3);
                        for (var ti6 = 0; ti6 < 3; ti6++) {
                          var tSamp6 = (dSample + (ti6 * tripStepS));
                          if ((tSamp6 < _ctx_renderSongPlanInt24.totalSamples)) {
                            renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, TRIP_6[(base6 + ti6)], tSamp6, cleanZero(Math.trunc(((TVEL_6[(base6 + ti6)] * dScale)) / 100)));
                          }
                        }
                      }
                    } else {
                      var fastV6 = ((relFill6 === 0) ? "tom_hi" : ((relFill6 === 1) ? "kick" : ((relFill6 === 2) ? "tom_lo" : (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"))));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, fastV6, dSample, cleanZero(Math.trunc(((((relFill6 === 3) ? 72 : 62) * dScale)) / 100)));
                    }
                    continue;
                  }
                  if (((isSecEndFill && (phTransM === 7)) && (relB >= Math.max(2, (actPh.pulses - 4))))) {
                    var rem7 = (actPh.pulses - relB);
                    if (((rem7 === 4) || (rem7 === 2))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", dSample, cleanZero(Math.trunc(((56 * dScale)) / 100)));
                      if ((!hasCrashHere)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_bark", dSample, cleanZero(Math.trunc(((46 * dScale)) / 100)));
                      }
                    } else if ((rem7 === 1)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"), dSample, cleanZero(Math.trunc(((72 * dScale)) / 100)));
                    } else if ((!hasCrashHere)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_15_warm", dSample, cleanZero(Math.trunc(((42 * dScale)) / 100)));
                    }
                    continue;
                  }
                  if ((((actPh.isFillBar && (!actPh.isSectionEndBar)) && (_ctx_renderSongPlanInt24.genreCfg.flairLevel >= 1)) && (relB === (actPh.pulses - 1)))) {
                    var midPickVar = ((cleanZero(Math.trunc((actPh.idx || 1))) + (_ctx_renderSongPlanInt24.plan.drumPocketVariant || 0)) & 3);
                    if ((midPickVar === 0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "hat_o" : "hat_open_close"), dSample, cleanZero(Math.trunc(((44 * dScale)) / 100)));
                      if ((allowSnare16th && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", (dSample + halfPulseS), cleanZero(Math.trunc(((38 * dScale)) / 100)));
                      }
                    } else if (((midPickVar === 1) && isLoudD)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", dSample, cleanZero(Math.trunc(((56 * dScale)) / 100)));
                    } else if ((midPickVar === 2)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((60 * dScale)) / 100)));
                    } else {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((54 * dScale)) / 100)));
                      if (((!_ctx_renderSongPlanInt24.isElecKit) && (!hasCrashHere))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_bark", dSample, cleanZero(Math.trunc(((40 * dScale)) / 100)));
                      }
                    }
                    continue;
                  }
                  if (((isSecEndFill && (_ctx_renderSongPlanInt24.genreCfg.flairLevel >= 1)) && (relB >= Math.max(2, (actPh.pulses - 4))))) {
                    var fillStep = (relB - Math.max(2, (actPh.pulses - 4)));
                    var fillVar = ((cleanZero(Math.trunc((actPh.idx || 1))) + (_ctx_renderSongPlanInt24.plan.drumPocketVariant || 0)) & 3);
                    if ((fillVar === 0)) {
                      if ((fillStep === 0)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((64 * dScale)) / 100)));
                        if ((allowSnare16th && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                          renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", (dSample + halfPulseS), cleanZero(Math.trunc(((44 * dScale)) / 100)));
                        }
                      } else if ((fillStep === 2)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_mid", dSample, cleanZero(Math.trunc(((62 * dScale)) / 100)));
                        if ((allowTom16th && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                          renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", (dSample + halfPulseS), cleanZero(Math.trunc(((58 * dScale)) / 100)));
                        }
                      } else if ((fillStep === 3)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((60 * dScale)) / 100)));
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"), dSample, cleanZero(Math.trunc(((70 * dScale)) / 100)));
                      }
                    } else if ((fillVar === 1)) {
                      if ((fillStep === 0)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_hi", dSample, cleanZero(Math.trunc(((60 * dScale)) / 100)));
                      } else if ((fillStep === 1)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((56 * dScale)) / 100)));
                      } else if ((fillStep === 2)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_mid", dSample, cleanZero(Math.trunc(((64 * dScale)) / 100)));
                      } else {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", dSample, cleanZero(Math.trunc(((68 * dScale)) / 100)));
                        if (((!_ctx_renderSongPlanInt24.isElecKit) && (!hasCrashHere))) {
                          renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_bark", dSample, cleanZero(Math.trunc(((44 * dScale)) / 100)));
                        }
                      }
                    } else if ((fillVar === 2)) {
                      if ((fillStep === 0)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, cleanZero(Math.trunc(((44 * dScale)) / 100)));
                      } else if ((fillStep === 1)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((66 * dScale)) / 100)));
                      } else if ((fillStep === 2)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                        if (((!_ctx_renderSongPlanInt24.isElecKit) && (!hasCrashHere))) {
                          renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_open_close", dSample, cleanZero(Math.trunc(((42 * dScale)) / 100)));
                        }
                      } else {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"), dSample, cleanZero(Math.trunc(((70 * dScale)) / 100)));
                      }
                    } else {
                      var fillKind3 = ((fillStep === 0) ? "tom_hi" : ((fillStep === 1) ? "tom_mid" : ((fillStep === 2) ? "tom_lo" : (_ctx_renderSongPlanInt24.isElecKit ? "snare" : "snare_flam"))));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, fillKind3, dSample, cleanZero(Math.trunc(((65 * dScale)) / 100)));
                      if ((fillStep === 3)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                      } else if ((((fillStep === 2) && allowSnare16th) && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", (dSample + halfPulseS), cleanZero(Math.trunc(((46 * dScale)) / 100)));
                      }
                    }
                    continue;
                  }
                  if ((((!isHyperBpm) && (actPh.l02AccentMask > 0)) && (relB > 0))) {
                    var isBackbeatSlot = ((((_ctx_renderSongPlanInt24.planTimeSig === "4_4") && ((relB === 2) || (relB === 6))) || ((_ctx_renderSongPlanInt24.planTimeSig === "12_8") && ((relB === 3) || (relB === 9)))) || ((_ctx_renderSongPlanInt24.planTimeSig === "6_8") && (relB === 3)));
                    if (((((((actPh.l02AccentMask) >>> 0) >>> (relB)) & 1) === 1) && ((!isBackbeatSlot) || isLoudD))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((54 * dScale)) / 100)));
                    } else if (((((!isIntroSec) && (!isBackbeatSlot)) && (((((actPh.l02ChugMask) >>> 0) >>> (relB)) & 1) === 1)) && ((relB & 1) === 1))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, cleanZero(Math.trunc(((33 * dScale)) / 100)));
                    }
                  }
                  var slot8 = (relB & 7);
                  var cymAllowHere = ((!hasCrashHere) && ((!isHyperBpm) || ((slot8 & 1) === 0)));
                  var phCrashRide = String((actPh.crashRideMode || "none"));
                  _ctx_renderSongPlanInt24.useCrashRideHere = Boolean(((isLoudD && (!hasCrashHere)) && ((phCrashRide === "eighth_roar") ? (!isHyperBpm) : ((phCrashRide === "quarter_wash") && ((relB & 1) === 0)))));
                  var closedHatSlot = (((relB & 1) === 1) ? "hat_c_tip" : "hat_c");
                  if ((_ctx_renderSongPlanInt24.planTimeSig === "3_4")) {
                    var s34 = (relB % 6);
                    if (((s34 === 0) || (isLoudD && (s34 === 3)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((60 * dScale)) / 100)));
                    }
                    if (((s34 === 2) || (isLoudD && (s34 === 4)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((66 * dScale)) / 100)));
                    } else if ((s34 === 4)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, cleanZero(Math.trunc(((44 * dScale)) / 100)));
                    }
                    if ((((!hasCrashHere) && ((!isHyperBpm) || ((s34 & 1) === 0))) && (isLoudD || ((s34 & 1) === 0)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((isLoudD && (s34 === 5)) ? "hat_sizzle" : (useRideSec ? rideVoice : closedHatSlot)), dSample, cleanZero(Math.trunc(((46 * dScale)) / 100)));
                    }
                  } else if ((_ctx_renderSongPlanInt24.planTimeSig === "6_8")) {
                    var s68 = (relB % 6);
                    if (((s68 === 0) || (isLoudD && ((s68 === 2) || (s68 === 5))))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((60 * dScale)) / 100)));
                    }
                    if ((s68 === 3)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((72 * dScale)) / 100)));
                    } else if ((((!isHyperBpm) && (!isLoudD)) && (s68 === 5))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, 34);
                    }
                    if (((!hasCrashHere) && (((!isHyperBpm) || (s68 === 0)) || (s68 === 3)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((isLoudD && (s68 === 5)) ? "hat_sizzle" : (useRideSec ? rideVoice : closedHatSlot)), dSample, cleanZero(Math.trunc((((((s68 === 0) || (s68 === 3)) ? 50 : 38) * dScale)) / 100)));
                    }
                  } else if ((_ctx_renderSongPlanInt24.planTimeSig === "5_4")) {
                    var s54 = (relB % 10);
                    if ((((s54 === 0) || (s54 === 3)) || (s54 === 6))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                    }
                    if (((s54 === 4) || (s54 === 8))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((68 * dScale)) / 100)));
                    } else if (((!isHyperBpm) && ((s54 === 2) || (s54 === 9)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, 35);
                    }
                    if (((!hasCrashHere) && ((!isHyperBpm) || ((s54 & 1) === 0)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((isLoudD && (s54 === 9)) ? "hat_o" : (useRideSec ? rideVoice : closedHatSlot)), dSample, cleanZero(Math.trunc(((46 * dScale)) / 100)));
                    }
                  } else if (((grv === 6) || (_ctx_renderSongPlanInt24.planTimeSig === "12_8"))) {
                    var s12 = (relB % 12);
                    if ((((s12 === 0) || (s12 === 5)) || (isLoudD && (s12 === 7)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                    }
                    if (((s12 === 3) || (s12 === 9))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((68 * dScale)) / 100)));
                    } else if ((((s12 === 2) || (s12 === 11)) && (!isHyperBpm))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, 36);
                    }
                    if ((((!hasCrashHere) && ((((s12 % 3) === 0) || (s12 === 2)) || (s12 === 8))) && ((!isHyperBpm) || ((s12 % 3) === 0)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (isLoudD ? ((s12 === 9) ? "hat_sizzle" : (useRideSec ? rideVoice : closedHatSlot)) : rideVoice), dSample, cleanZero(Math.trunc(((50 * dScale)) / 100)));
                    }
                  } else if (((grv === 3) || (_ctx_renderSongPlanInt24.planTimeSig === "7_8"))) {
                    var s7 = (relB % 7);
                    if (((s7 === 0) || (s7 === 3))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                    }
                    if (((s7 === 2) || (s7 === 5))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((66 * dScale)) / 100)));
                    }
                    if (((!hasCrashHere) && ((((!isHyperBpm) || (s7 === 0)) || (s7 === 2)) || (s7 === 4)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((isLoudD && (s7 === 6)) ? "hat_o" : ((useRideSec && (s7 !== 6)) ? rideVoice : closedHatSlot)), dSample, cleanZero(Math.trunc(((46 * dScale)) / 100)));
                    }
                  } else if ((grv === 7)) {
                    if (isLoudD) {
                      if ((((slot8 === 0) || (slot8 === 3)) || (slot8 === 5))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 60);
                      }
                      if (((slot8 === 2) || (slot8 === 6))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, 70);
                      }
                      if (cymAllowHere) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((useRideSec && ((slot8 & 1) === 0)) ? rideVoice : ((slot8 === 7) ? "hat_sizzle" : (((slot8 & 1) === 1) ? "hat_bark" : closedHatSlot))), dSample, 50);
                      }
                    } else {
                      if (((slot8 === 0) || (slot8 === 5))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, 48);
                      }
                      if ((slot8 === 4)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                      } else if (((!isHyperBpm) && (slot8 === 7))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, 34);
                      }
                      if (((!hasCrashHere) && ((slot8 & 1) === 0))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((actPh.secKind === "breakdown") ? rideVoice : closedHatSlot), dSample, 36);
                      } else if (((allow16thHat && (slot8 === 7)) && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_c_tip", (dSample + halfPulseS), 24);
                      }
                    }
                  } else if ((grv === 1)) {
                    if ((((slot8 === 0) || (slot8 === 3)) || (isLoudD && (slot8 === 5)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((60 * dScale)) / 100)));
                    }
                    if ((slot8 === 4)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((72 * dScale)) / 100)));
                    }
                    if (((!hasCrashHere) && ((slot8 & 1) === 0))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, renderSongPlanInt24__resolveChorusCymbal(_ctx_renderSongPlanInt24, (useRideSec ? rideVoice : (isLoudD ? ((slot8 === 6) ? "hat_sizzle" : (((slot8 & 3) === 0) ? "hat_15_warm" : "hat_bark")) : closedHatSlot))), dSample, cleanZero(Math.trunc(((50 * dScale)) / 100)));
                    } else if (((((!hasCrashHere) && isLoudD) && (slot8 === 7)) && (!isHyperBpm))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (_ctx_renderSongPlanInt24.useCrashRideHere ? "crash_ride" : "hat_c_tip"), dSample, 44);
                    }
                  } else if ((grv === 2)) {
                    var swingOff = (((slot8 & 1) === 1) ? cleanZero(Math.trunc((_ctx_renderSongPlanInt24.pulseSamples) / 4)) : 0);
                    var swSample = Math.min((_ctx_renderSongPlanInt24.totalSamples - 1), (dSample + swingOff));
                    if (((slot8 === 0) || (slot8 === 4))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((56 * dScale)) / 100)));
                    }
                    if (((slot8 === 2) || (slot8 === 6))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((64 * dScale)) / 100)));
                    } else if (((slot8 === 5) && (!isHyperBpm))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", swSample, 34);
                    }
                    if (cymAllowHere) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (useRideSec ? rideVoice : (((slot8 === 7) && isLoudD) ? "hat_sizzle" : closedHatSlot)), swSample, cleanZero(Math.trunc(((46 * dScale)) / 100)));
                    }
                  } else if (((grv === 4) && aksakWord)) {
                    if ((((slot8 === 0) || (slot8 === 3)) || (slot8 === 6))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((56 * dScale)) / 100)));
                    }
                    if (((slot8 === 2) || (slot8 === 6))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((62 * dScale)) / 100)));
                    } else if ((aksakWord[(dp % aksakWord.length)] && (!isHyperBpm))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, 34);
                    }
                    if (cymAllowHere) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((slot8 === 7) ? "hat_o" : (useRideSec ? rideVoice : closedHatSlot)), dSample, 46);
                    }
                    if (((allow16thHat && (((slot8 === 1) || (slot8 === 4)) || (slot8 === 5))) && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_c_tip", (dSample + halfPulseS), 24);
                    }
                  } else if ((grv === 5)) {
                    if (((slot8 & 1) === 0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                    }
                    if (((slot8 === 2) || (slot8 === 6))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((66 * dScale)) / 100)));
                    }
                    if (cymAllowHere) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (((slot8 & 1) === 1) ? "hat_o" : (useRideSec ? rideVoice : closedHatSlot)), dSample, 46);
                    }
                  } else {
                    var dVar0 = (cleanZero(Math.trunc((_ctx_renderSongPlanInt24.plan.drumPocketVariant || 0))) & 3);
                    var isMarchingPre = Boolean(((((actPh.secKind === "prechorus") && actPh.isSectionEndBar) && actPh.leadsIntoLoud) && (!isHyperBpm)));
                    var wantKick0 = false;
                    if ((dVar0 === 1)) {
                      wantKick0 = ((((slot8 === 0) || (slot8 === 3)) || (slot8 === 7)) || (isLoudD && (slot8 === 5)));
                    } else if (((dVar0 === 2) && (actPh.l02AccentMask > 0))) {
                      wantKick0 = ((slot8 === 0) || (((slot8 !== 2) && (slot8 !== 6)) && (((((actPh.l02AccentMask) >>> 0) >>> (relB)) & 1) === 1)));
                    } else if ((dVar0 === 3)) {
                      wantKick0 = (((slot8 === 0) || (slot8 === 3)) || (isLoudD ? ((slot8 === 4) || (slot8 === 5)) : ((slot8 === 4) && ((actPh.idx & 1) === 1))));
                    } else {
                      wantKick0 = (((slot8 === 0) || (slot8 === 3)) || (isLoudD && (slot8 === 5)));
                    }
                    if (((!hasZeroSubDoubleKick) && wantKick0)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", dSample, cleanZero(Math.trunc(((58 * dScale)) / 100)));
                    }
                    if ((isMarchingPre && (relB >= Math.max(2, (((actPh.pulses) | 0) >> (1)))))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, Math.min(76, (48 + (relB * 4))));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "tom_lo", dSample, Math.min(68, (42 + (relB * 3))));
                    } else if (((slot8 === 2) || (slot8 === 6))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", dSample, cleanZero(Math.trunc(((68 * dScale)) / 100)));
                    } else if ((((!isHyperBpm) && (((_ctx_renderSongPlanInt24.genreCfg.ampProfile === 6) || (!isLoudD)) || (dVar0 === 1))) && (((slot8 === 5) || (slot8 === 7)) || ((dVar0 === 1) && (slot8 === 1))))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "ghost", dSample, 34);
                    }
                    if (cymAllowHere) {
                      var sloshyChorus = Boolean((isLoudD && (actPh.chorusSizzleMode === "sloshy_open_hats")));
                      var cym0 = (_ctx_renderSongPlanInt24.useCrashRideHere ? (_ctx_renderSongPlanInt24.isElecKit ? "crash_elec" : "crash_ride") : ((sloshyChorus && ((slot8 & 1) === 0)) ? (_ctx_renderSongPlanInt24.isElecKit ? "hat_o" : (((slot8 & 3) === 0) ? "hat_15_warm" : "hat_bark")) : ((isLoudD && ((slot8 === 3) || (slot8 === 7))) ? (((slot8 === 7) && (!_ctx_renderSongPlanInt24.isElecKit)) ? "hat_sizzle" : "hat_o") : (useRideSec ? rideVoice : ((((!isLoudD) && (slot8 === 7)) && (!isIntroSec)) ? "hat_o" : closedHatSlot)))));
                      var cym0Heavy = ((((((cym0 === "crash_ride") || (cym0 === "crash_elec")) || (cym0 === "hat_o")) || (cym0 === "hat_sizzle")) || (cym0 === "ride")) || (cym0 === "ride_elec"));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, cym0, dSample, cleanZero(Math.trunc((((cym0Heavy ? 50 : 44) * dScale)) / 100)));
                    }
                    if ((((allow16thHat && (!isLoudD)) && ((slot8 === 1) || (slot8 === 5))) && ((dSample + halfPulseS) < _ctx_renderSongPlanInt24.totalSamples))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_c_tip", (dSample + halfPulseS), 23);
                    }
                  }
                }
                _ctx_renderSongPlanInt24.kxDrumPh = null;
              } else {
                var consecCrest = 0;
                var introQuietEnd = Math.min(8, cleanZero(Math.trunc((_ctx_renderSongPlanInt24.plan.mvtBudgets[0]) / 4)));
                var phOrbCursor = 0;
                for (var p = 0; p < (_ctx_renderSongPlanInt24.plan.totalPulses - 4); p++) {
                  var _wbCap_60 = 1048576, _wbCnt_60 = 0;
                  while ((((phOrbCursor + 1) < _ctx_renderSongPlanInt24.plan.phrases.length) && (p >= _ctx_renderSongPlanInt24.plan.phrases[(phOrbCursor + 1)].startPulse))) {
                    if (++_wbCnt_60 > _wbCap_60) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_60); }
                    phOrbCursor += 1;
                  }
                  var activePhrase = (_ctx_renderSongPlanInt24.plan.phrases[phOrbCursor] || _ctx_renderSongPlanInt24.plan.phrases[0]);
                  var sMeta = (activePhrase.songMeta || SONG_LIBRARY_6[0]);
                  var word = buildClaveWordForSong(sMeta.clavePreset);
                  var wLen = word.length;
                  var slot = (p % wLen);
                  var cHit = word[slot];
                  if (cHit) {
                    consecCrest += 1;
                  } else {
                    consecCrest = 0;
                  }
                  var rHit = (((((wLen - 1) - slot) % sMeta.stride) === 0) ? 1 : 0);
                  var fHit = ((consecCrest >= 3) ? 1 : 0);
                  if (fHit) {
                    rHit = 1;
                  }
                  var inIntro = (p < introQuietEnd);
                  var isOrbBackbeat = ((p & 3) === 2);
                  if ((inIntro && (!isOrbBackbeat))) {
                    rHit = 0;
                  }
                  var drumScale = (((activePhrase.mvt === 1) || (activePhrase.mvt === 2)) ? 100 : (inIntro ? 72 : 86));
                  var pSample = (p * _ctx_renderSongPlanInt24.pulseSamples);
                  var hasOrbCrash = Boolean((((p === activePhrase.startPulse) && ((activePhrase.mvt === 1) || (activePhrase.mvt === 2))) && (((activePhrase.idx === 1) || (!_ctx_renderSongPlanInt24.plan.phrases[(activePhrase.idx - 2)])) || (_ctx_renderSongPlanInt24.plan.phrases[(activePhrase.idx - 2)].mvt !== activePhrase.mvt))));
                  if (hasOrbCrash) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "crash", pSample, 58);
                  }
                  if (isOrbBackbeat) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "snare", pSample, cleanZero(Math.trunc(((66 * drumScale)) / 100)));
                    if (((!hasOrbCrash) && ((!isHyperBpm) || ((p & 1) === 0)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((activePhrase.mvt === 2) ? "hat_15_warm" : "hat_c"), pSample, cleanZero(Math.trunc(((38 * drumScale)) / 100)));
                    }
                  } else if ((cHit && rHit)) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", pSample, cleanZero(Math.trunc(((64 * drumScale)) / 100)));
                    if ((!hasOrbCrash)) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_bark", pSample, cleanZero(Math.trunc(((46 * drumScale)) / 100)));
                    }
                  } else if (cHit) {
                    renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "kick", pSample, cleanZero(Math.trunc(((60 * drumScale)) / 100)));
                    if (((!hasOrbCrash) && ((!isHyperBpm) || ((p & 1) === 0)))) {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, ((activePhrase.mvt === 2) ? "hat_15_warm" : (((p & 1) === 1) ? "hat_c_tip" : "hat_c")), pSample, cleanZero(Math.trunc(((38 * drumScale)) / 100)));
                    }
                  } else if (rHit) {
                    if (fHit) {
                      var tomKind = (((slot % 3) === 0) ? "tom_hi" : (((slot % 3) === 1) ? "tom_mid" : "tom_lo"));
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, tomKind, pSample, cleanZero(Math.trunc(((58 * drumScale)) / 100)));
                      if ((!hasOrbCrash)) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, "hat_sizzle", pSample, cleanZero(Math.trunc(((44 * drumScale)) / 100)));
                      }
                    } else {
                      renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (((slot & 1) === 0) ? "snare" : "ghost"), pSample, cleanZero(Math.trunc((((((slot & 1) === 0) ? 64 : 36) * drumScale)) / 100)));
                      if (((!hasOrbCrash) && ((!isHyperBpm) || ((p & 1) === 0)))) {
                        renderSongPlanInt24__mixDrumWithChoke(_ctx_renderSongPlanInt24, (((p & 1) === 1) ? "hat_c_tip" : "hat_c"), pSample, cleanZero(Math.trunc(((36 * drumScale)) / 100)));
                      }
                    }
                  }
                }
              }
            }
            _ctx_renderSongPlanInt24.gtr2Slabs = stampMonophonicQueueChokes(_ctx_renderSongPlanInt24.gtr2Slabs, 384);
            if (collectOverdubSlabsOnly) {
              return { "gtr2Slabs": _ctx_renderSongPlanInt24.gtr2Slabs, "harmSlabs": _ctx_renderSongPlanInt24.harmSlabs, "leadVoxSlabs": _ctx_renderSongPlanInt24.leadVoxSlabs, "backupVoxSlabs": _ctx_renderSongPlanInt24.backupVoxSlabs, "totalSamples": _ctx_renderSongPlanInt24.totalSamples };
            }
            if ((_ctx_renderSongPlanInt24.emitGtr2 && (_ctx_renderSongPlanInt24.gtr2Slabs.length > 0))) {
              mixOverdubSlabsInto(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, _ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.gtr2Slabs, gtr2MixPct);
            }
            if ((_ctx_renderSongPlanInt24.emitHarm && (_ctx_renderSongPlanInt24.harmSlabs.length > 0))) {
              mixOverdubSlabsInto(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, _ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.harmSlabs, harmMixPct);
            }
            if ((_ctx_renderSongPlanInt24.emitLeadVox && (_ctx_renderSongPlanInt24.leadVoxSlabs.length > 0))) {
              mixOverdubSlabsInto(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, _ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.leadVoxSlabs, leadVoxMixPct);
            }
            if ((emitBackupVox && (_ctx_renderSongPlanInt24.backupVoxSlabs.length > 0))) {
              mixOverdubSlabsInto(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, _ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.backupVoxSlabs, backupVoxMixPct);
            }
            if ((rawPreBus && (onlyStem !== "bass"))) {
              return { "pcmL": _ctx_renderSongPlanInt24.mixL, "pcmR": _ctx_renderSongPlanInt24.mixR, "kickStarts": _ctx_renderSongPlanInt24.kickStarts, "totalSamples": _ctx_renderSongPlanInt24.totalSamples };
            }
            if (((!rawPreBus) && (fxCfg.routing === 3))) {
              if ((phaserMode > 0)) {
                var masterPhaserGate = bandPort.ops.buildPhaserConsonanceGateMap(_ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.leadDelayNotes.concat(_ctx_renderSongPlanInt24.keysDelayNotes), chordDelaySpans, _ctx_renderSongPlanInt24.plan.bandOrbit, _ctx_renderSongPlanInt24.plan.phrases, _ctx_renderSongPlanInt24.pulseSamples);
                fxPort.ops.processPhaserStereoInt24(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, phaserMode, masterPhaserGate);
              }
              if ((fxCfg.chorusMode > 0)) {
                fxPort.ops.processChorusStereoInt24(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, fxCfg.chorusMode, keysChorusBypassMap);
              }
              if ((fxCfg.delaySubdiv > 0)) {
                var masterHarmMap = fxPort.ops.buildDelayHarmonicMap(_ctx_renderSongPlanInt24.totalSamples, _ctx_renderSongPlanInt24.leadDelayNotes.concat(_ctx_renderSongPlanInt24.keysDelayNotes), chordDelaySpans);
                fxPort.ops.processDelayStereoInt24(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, fxCfg.delaySubdiv, Math.max(0, (fxCfg.delayMix - 1)), _ctx_renderSongPlanInt24.pulseSamples, chordChangeSamples, masterHarmMap);
              }
            }
            var defaultRoomWet = 0;
            var roomWet = ((_ctx_renderSongPlanInt24.o.roomWetBps !== undefined) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.roomWetBps)) : defaultRoomWet);
            var roomPlate = ((_ctx_renderSongPlanInt24.o.roomPlateMode !== undefined) ? clampIntV3(cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o.roomPlateMode)), 0, 2) : 0);
            if (((!rawPreBus) && (roomWet > 0))) {
              fxPort.ops.processRoomStereoInt24(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, roomWet, roomPlate);
            }
            if ((rawPreBus && (onlyStem === "bass"))) {
              _ctx_renderSongPlanInt24.kickStarts = (Array.isArray(_ctx_renderSongPlanInt24.o._kickStartsOverride) ? _ctx_renderSongPlanInt24.o._kickStartsOverride.slice() : []);
            }
            if ((_ctx_renderSongPlanInt24.bassQueue.length > 0)) {
              (_ctx_renderSongPlanInt24.bassQueue).sort(function (a, b) { return (a.startSample - b.startSample); });
              var monoBassQueue = [];
              for (var mb = 0; mb < _ctx_renderSongPlanInt24.bassQueue.length; mb++) {
                var candB = _ctx_renderSongPlanInt24.bassQueue[mb];
                if (((monoBassQueue.length > 0) && (Math.abs((candB.startSample - monoBassQueue[(monoBassQueue.length - 1)].startSample)) < 96))) {
                  if ((candB.effPct > monoBassQueue[(monoBassQueue.length - 1)].effPct)) {
                    monoBassQueue[(monoBassQueue.length - 1)] = candB;
                  }
                  continue;
                }
                monoBassQueue.push(candB);
              }
              var useKickDuck = (Boolean((_ctx_renderSongPlanInt24.o.kickDuck === true)) && (_ctx_renderSongPlanInt24.kickStarts.length > 0));
              if (useKickDuck) {
                (_ctx_renderSongPlanInt24.kickStarts).sort(function (a, b) { return (a - b); });
              }
              var DUCK_ATK = 240;
              var DUCK_REL = 2304;
              var BASS_CHOKE_FADE = 288;
              var winCoreLimit = (((_ctx_renderSongPlanInt24.o && (_ctx_renderSongPlanInt24.o._windowCoreFrames > 0)) && _ctx_renderSongPlanInt24.o._nextBarRetriggersBass) ? cleanZero(Math.trunc(_ctx_renderSongPlanInt24.o._windowCoreFrames)) : 0);
              var kPtr = 0;
              var nKicks = _ctx_renderSongPlanInt24.kickStarts.length;
              for (var bqi = 0; bqi < monoBassQueue.length; bqi++) {
                var bItem = monoBassQueue[bqi];
                var bSegQ = bItem.seg;
                var bS0 = bItem.startSample;
                var bPct = bItem.effPct;
                var nextBassStart = (((bqi + 1) < monoBassQueue.length) ? monoBassQueue[(bqi + 1)].startSample : _ctx_renderSongPlanInt24.totalSamples);
                if ((((winCoreLimit > 0) && (bS0 < winCoreLimit)) && (nextBassStart > winCoreLimit))) {
                  nextBassStart = winCoreLimit;
                }
                var availSamples = Math.max(0, Math.min((_ctx_renderSongPlanInt24.totalSamples - bS0), (nextBassStart - bS0)));
                var isChokedByNext = (bSegQ.pcmL.length > availSamples);
                var maxBK = Math.min(bSegQ.pcmL.length, availSamples);
                var _wbCap_61 = 1048576, _wbCnt_61 = 0;
                while (((useKickDuck && ((kPtr + 1) < nKicks)) && (_ctx_renderSongPlanInt24.kickStarts[(kPtr + 1)] <= bS0))) {
                  if (++_wbCnt_61 > _wbCap_61) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_61); }
                  kPtr += 1;
                }
                var localK = kPtr;
                for (var bk = 0; bk < maxBK; bk++) {
                  var absS = (bS0 + bk);
                  var duck10 = 1024;
                  if (useKickDuck) {
                    var _wbCap_62 = 1048576, _wbCnt_62 = 0;
                    while ((((localK + 1) < nKicks) && (_ctx_renderSongPlanInt24.kickStarts[(localK + 1)] <= absS))) {
                      if (++_wbCnt_62 > _wbCap_62) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_62); }
                      localK += 1;
                    }
                    var age = (absS - _ctx_renderSongPlanInt24.kickStarts[localK]);
                    if (((age >= 0) && (age < DUCK_REL))) {
                      duck10 = (800 + truncDivV3((age * 224), DUCK_REL));
                    }
                    var nextKickS = ((age < 0) ? _ctx_renderSongPlanInt24.kickStarts[localK] : (((localK + 1) < nKicks) ? _ctx_renderSongPlanInt24.kickStarts[(localK + 1)] : (-1)));
                    if ((nextKickS >= 0)) {
                      var pre = (nextKickS - absS);
                      if (((pre > 0) && (pre <= DUCK_ATK))) {
                        var preDuck10 = (800 + truncDivV3((pre * 224), DUCK_ATK));
                        if ((preDuck10 < duck10)) {
                          duck10 = preDuck10;
                        }
                      }
                    }
                  }
                  var bValL = cleanZero(Math.trunc(((bSegQ.pcmL[bk] * bPct)) / 100));
                  var bValR = cleanZero(Math.trunc(((bSegQ.pcmR[bk] * bPct)) / 100));
                  if ((isChokedByNext && ((maxBK - bk) <= BASS_CHOKE_FADE))) {
                    var chokeRem = Math.max(0, ((maxBK - 1) - bk));
                    bValL = truncDivV3((bValL * chokeRem), BASS_CHOKE_FADE);
                    bValR = truncDivV3((bValR * chokeRem), BASS_CHOKE_FADE);
                  }
                  if ((duck10 < 1024)) {
                    bValL = floorDivPow2V3((bValL * duck10), 1024);
                    bValR = floorDivPow2V3((bValR * duck10), 1024);
                  }
                  _ctx_renderSongPlanInt24.mixL[absS] += bValL;
                  _ctx_renderSongPlanInt24.mixR[absS] += bValR;
                }
              }
            }
            if ((rawPreBus && (onlyStem === "bass"))) {
              return { "pcmL": _ctx_renderSongPlanInt24.mixL, "pcmR": _ctx_renderSongPlanInt24.mixR, "kickStarts": _ctx_renderSongPlanInt24.kickStarts, "totalSamples": _ctx_renderSongPlanInt24.totalSamples };
            }
            if ((busCompMode > 0)) {
              fxPort.ops.processStudioConsoleEqAndTapeInt24(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, busCompMode);
            }
            var compRes = ((busCompMode > 0) ? fxPort.ops.processBusCompressorStereoInt24(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, busCompMode) : { "minGain14": 16384, "grTenthsDb": 0 });
            var limRes = fxPort.ops.limitMasterBusInt24(_ctx_renderSongPlanInt24.mixL, _ctx_renderSongPlanInt24.mixR, _ctx_renderSongPlanInt24.gBps, fxCfg.limiterMode);
            return { "pcmL": _ctx_renderSongPlanInt24.mixL, "pcmR": _ctx_renderSongPlanInt24.mixR, "peak": limRes.peak, "grTenthsDb": Math.min(120, ((compRes.grTenthsDb || 0) + (limRes.grTenthsDb || 0))), "compGrTenthsDb": (compRes.grTenthsDb || 0), "elapsedMs": (0 - t0), "durationSec": truncDivV3((_ctx_renderSongPlanInt24.totalSamples + 24000), SAMPLE_RATE) };
          }
          function render4BarPreviewInt24(specIn, renderOptsIn) {
            /* @dqf:L7252 [= MESH] */
            var s = (specIn || {});
            var bpmEst = Math.max(40, Math.min(800, cleanZero(Math.trunc((s.bpmOverride || 118)))));
            var ts = String((s.timeSig || "4_4"));
            var bLen = ((ts === "12_8") ? 12 : ((ts === "5_4") ? 10 : ((ts === "7_8") ? 7 : (((ts === "3_4") || (ts === "6_8")) ? 6 : 8))));
            var pulseMsEst = Math.max(36, truncDivV3(30000, bpmEst));
            var dur4Sec = Math.max(10, Math.min(28, cleanZero(Math.trunc(((((4 * bLen) * pulseMsEst) + 1400)) / 1000))));
            var previewSpec = Object.create(null);
            var keys = Object.keys(s);
            for (var i = 0; i < keys.length; i++) {
              previewSpec[keys[i]] = s[keys[i]];
            }
            previewSpec.durationSec = dur4Sec;
            previewSpec.songForm = "quiet_loud";
            var plan = compileOrbitalSongPlan(previewSpec);
            var audio = renderSongPlanInt24(plan, (renderOptsIn || {}));
            return { "plan": plan, "pcmL": audio.pcmL, "pcmR": audio.pcmR, "peak": audio.peak, "totalPulses": plan.totalPulses, "grTenthsDb": Math.min(120, ((audio.compGrTenthsDb || 0) + (audio.grTenthsDb || 0))), "elapsedMs": audio.elapsedMs };
          }
          function createVoiceBank(frameIn) {
            /* @dqf:L7273 [= MESH] */
            return { "noteCache": Object.create(null), "noteKeys": [], "maxNotes": 1536, "drumCache": Object.create(null), "lvSegCache": Object.create(null), "zxSegCache": Object.create(null), "yxSegCache": Object.create(null), "lxSegCache": Object.create(null) };
          }
          function createStemCache(optVoiceBank) {
            /* @dqf:L7279 [= MESH] */
            var vb = ((optVoiceBank && ((typeof (optVoiceBank)) === "object")) ? optVoiceBank : createVoiceBank());
            return { "planKey": "", "totalSamples": 0, "chordsKey": "", "leadKey": "", "drumsKey": "", "bassKey": "", "overdubsKey": "", "kickSig": "", "kickStarts": [], "chordsL": null, "chordsR": null, "leadL": null, "leadR": null, "drumsL": null, "drumsR": null, "bassL": null, "bassR": null, "gtr2Slabs": [], "harmSlabs": [], "leadVoxSlabs": [], "backupVoxSlabs": [], "preRoomL": null, "preRoomR": null, "voiceBank": vb };
          }
          function hashPlanEventsU32(plan) {
            /* @dqf:L7286 [= MESH] */
            var h = 2166136261;
            var zStr = String((plan.z12Packet || ""));
            for (var z = 0; z < zStr.length; z++) {
              h = ((Math.imul((h ^ zStr.charCodeAt(z)), 16777619)) >>> 0);
            }
            var evs = (Array.isArray(plan.events) ? plan.events : []);
            for (var i = 0; i < evs.length; i++) {
              var ev = evs[i];
              h = ((Math.imul((h ^ cleanZero(Math.trunc((ev.pulse || 0)))), 16777619)) >>> 0);
              h = ((Math.imul((h ^ cleanZero(Math.trunc((ev.durPulses || 0)))), 16777619)) >>> 0);
              if (ev.ratio) {
                h = ((Math.imul((h ^ cleanZero(Math.trunc((ev.ratio[0] || 0)))), 16777619)) >>> 0);
                h = ((Math.imul((h ^ cleanZero(Math.trunc((ev.ratio[1] || 0)))), 16777619)) >>> 0);
              }
              if (ev.chordStage) {
                h = ((Math.imul((h ^ cleanZero(Math.trunc((ev.chordStage.rootNum || 0)))), 16777619)) >>> 0);
                h = ((Math.imul((h ^ cleanZero(Math.trunc((ev.chordStage.rootDen || 0)))), 16777619)) >>> 0);
              }
              var m8Hash = ((ev.stemMask8 !== undefined) ? (ev.stemMask8 & 255) : ((((ev.stemMask4 === undefined) ? 15 : ev.stemMask4) & 15) | 240));
              h = ((Math.imul((h ^ ((((ev.octaveMul || 1) + (ev.palm ? 16 : 0)) + (((m8Hash) | 0) << (5))) + ((((ev.overdubChannel || 0)) | 0) << (14)))), 16777619)) >>> 0);
            }
            return ((h) >>> 0);
          }
          function renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, extra) {
            /* @dqf:L7313 [= MESH] */
            var c = Object.create(null);
            var ks = Object.keys(_ctx_renderSongPlanWithStemCacheInt24.o);
            for (var k = 0; k < ks.length; k++) {
              c[ks[k]] = _ctx_renderSongPlanWithStemCacheInt24.o[ks[k]];
            }
            var eks = Object.keys(extra);
            for (var e = 0; e < eks.length; e++) {
              c[eks[e]] = extra[eks[e]];
            }
            return c;
          }
          function renderSongPlanWithStemCacheInt24(plan, opts, cacheObj) {
            /* @dqf:L7328 [= MESH] */
            var _ctx_renderSongPlanWithStemCacheInt24 = { "o": undefined };
            var t0 = 0;
            _ctx_renderSongPlanWithStemCacheInt24.o = (opts || {});
            if ((((!cacheObj) || ((typeof (cacheObj)) !== "object")) || (!plan))) {
              return renderSongPlanInt24(plan, _ctx_renderSongPlanWithStemCacheInt24.o);
            }
            var fxCode = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.fxCode || 8320)));
            var fxCfg = fxPort.ops.decodeFx12((((fxCode >= 8192) && (fxCode < 10240)) ? fxCode : 8320));
            var genreCfg = ((plan.genreCode29 > 0) ? genrePort.ops.decodeCartridge29(plan.genreCode29) : null);
            var useGenreQsp = Boolean((plan.useCyclicRiff && genreCfg));
            var useApcNativeDelay = false;
            var effLeadDelaySubdiv = ((fxCfg.delaySubdiv > 0) ? fxCfg.delaySubdiv : (useApcNativeDelay ? 5 : 0));
            var pulseSamples = cleanZero(Math.trunc(((SAMPLE_RATE * plan.pulseMs)) / 1000));
            var extraDelayTail = ((effLeadDelaySubdiv > 0) ? Math.min((SAMPLE_RATE * 2), Math.max(24000, (pulseSamples * 3))) : 0);
            var tailMsDynamic = ((plan.pulseMs >= 100) ? 2450 : Math.max(680, (plan.pulseMs * 12)));
            var tailSamples = (cleanZero(Math.trunc(((SAMPLE_RATE * tailMsDynamic)) / 1000)) + extraDelayTail);
            var totalSamples = ((plan.totalPulses * pulseSamples) + tailSamples);
            var MAX_STEM_CACHE_SAMPLES = 9600000;
            if ((((fxCfg.routing === 3) || (totalSamples <= 0)) || (totalSamples > MAX_STEM_CACHE_SAMPLES))) {
              return renderSongPlanInt24(plan, _ctx_renderSongPlanWithStemCacheInt24.o);
            }
            if ((!cacheObj.voiceBank)) {
              cacheObj.voiceBank = createVoiceBank();
            }
            _ctx_renderSongPlanWithStemCacheInt24.o._voiceBank = cacheObj.voiceBank;
            var leadMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.leadMixPct !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.leadMixPct : 100)))));
            var keysMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.keysMixPct !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.keysMixPct : 100)))));
            var bassMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.bassMixPct !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.bassMixPct : 100)))));
            var drumMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.drumMixPct !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.drumMixPct : 100)))));
            var gtr2MixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.gtr2MixPct !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.gtr2MixPct : 100)))));
            var harmMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.harmMixPct !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.harmMixPct : 100)))));
            var leadVoxMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.leadVoxMixPct !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.leadVoxMixPct : 100)))));
            var backupVoxMixPct = Math.max(0, Math.min(180, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.backupVoxMixPct !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.backupVoxMixPct : 100)))));
            var playLead = ((_ctx_renderSongPlanWithStemCacheInt24.o.lead !== false) && (leadMixPct > 0));
            var playChords = ((_ctx_renderSongPlanWithStemCacheInt24.o.chords !== false) && (keysMixPct > 0));
            var playBass = ((_ctx_renderSongPlanWithStemCacheInt24.o.bass !== false) && (bassMixPct > 0));
            var playDrum = ((_ctx_renderSongPlanWithStemCacheInt24.o.drum !== false) && (drumMixPct > 0));
            var playGtr2 = ((_ctx_renderSongPlanWithStemCacheInt24.o.gtr2 !== false) && (gtr2MixPct > 0));
            var playHarm = ((_ctx_renderSongPlanWithStemCacheInt24.o.harm !== false) && (harmMixPct > 0));
            var playLeadVox = ((_ctx_renderSongPlanWithStemCacheInt24.o.leadvox !== false) && (leadVoxMixPct > 0));
            var playBackupVox = ((_ctx_renderSongPlanWithStemCacheInt24.o.backupvox !== false) && (backupVoxMixPct > 0));
            var core4CacheCnt = ((((playLead ? 1 : 0) + (playChords ? 1 : 0)) + (playBass ? 1 : 0)) + (playDrum ? 1 : 0));
            var explicit8Cache = ((((_ctx_renderSongPlanWithStemCacheInt24.o.gtr2 !== undefined) || (_ctx_renderSongPlanWithStemCacheInt24.o.harm !== undefined)) || (_ctx_renderSongPlanWithStemCacheInt24.o.leadvox !== undefined)) || (_ctx_renderSongPlanWithStemCacheInt24.o.backupvox !== undefined));
            if (((!explicit8Cache) && (core4CacheCnt <= 1))) {
              playGtr2 = playChords;
              playHarm = playLead;
              playLeadVox = playLead;
              playBackupVox = playChords;
            }
            var activeCacheBusCnt = ((((((((playLead ? 1 : 0) + (playChords ? 1 : 0)) + (playBass ? 1 : 0)) + (playDrum ? 1 : 0)) + (playGtr2 ? 1 : 0)) + (playHarm ? 1 : 0)) + (playLeadVox ? 1 : 0)) + (playBackupVox ? 1 : 0));
            var soloActive = Boolean(((_ctx_renderSongPlanWithStemCacheInt24.o.soloActive || (activeCacheBusCnt === 1)) || ((!explicit8Cache) && (core4CacheCnt === 1))));
            var tonicHz = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.tonicHz || 264)));
            var wMode = (_ctx_renderSongPlanWithStemCacheInt24.o.waveMode || "s20");
            var rigMode = (_ctx_renderSongPlanWithStemCacheInt24.o.rigMode || "genre_native");
            var rigLocked = Boolean(_ctx_renderSongPlanWithStemCacheInt24.o.rigLocked);
            var pianoComp = (_ctx_renderSongPlanWithStemCacheInt24.o.pianoComp || "auto");
            var pickupModeOpt = (((_ctx_renderSongPlanWithStemCacheInt24.o.pickupMode !== undefined) && (_ctx_renderSongPlanWithStemCacheInt24.o.pickupMode >= 0)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.pickupMode)) : (-1));
            var leadArtic = (_ctx_renderSongPlanWithStemCacheInt24.o.leadArtic || "head_on");
            var soloLiftOn = (_ctx_renderSongPlanWithStemCacheInt24.o.soloLift !== false);
            var gwCode12 = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.gwCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.gwCode12 >= 77824)) && (_ctx_renderSongPlanWithStemCacheInt24.o.gwCode12 < 81920)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.gwCode12)) : (((((typeof (plan.gwCode12)) === "number") && (plan.gwCode12 >= 77824)) && (plan.gwCode12 < 81920)) ? cleanZero(Math.trunc(plan.gwCode12)) : 0));
            var tfCode12 = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.tfCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.tfCode12 >= 86016)) && (_ctx_renderSongPlanWithStemCacheInt24.o.tfCode12 < 90112)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.tfCode12)) : (((((typeof (plan.tfCode12)) === "number") && (plan.tfCode12 >= 86016)) && (plan.tfCode12 < 90112)) ? cleanZero(Math.trunc(plan.tfCode12)) : 0));
            var fsCode12 = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.fsCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.fsCode12 >= 94208)) && (_ctx_renderSongPlanWithStemCacheInt24.o.fsCode12 < 98304)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.fsCode12)) : 0);
            var vfCode12 = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.vfCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.vfCode12 >= 98304)) && (_ctx_renderSongPlanWithStemCacheInt24.o.vfCode12 < 102400)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.vfCode12)) : 0);
            var bassVfCode12 = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.bassVfCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.bassVfCode12 >= 98304)) && (_ctx_renderSongPlanWithStemCacheInt24.o.bassVfCode12 < 102400)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.bassVfCode12)) : 0);
            var distCode = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.distCode || 7082)));
            var cymbalCode = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.cymbalCode)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.cymbalCode >= 12288)) && (_ctx_renderSongPlanWithStemCacheInt24.o.cymbalCode < 16384)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.cymbalCode)) : 12969);
            var activeSnareStyle = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.snareStyle)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.snareStyle >= 0)) && (_ctx_renderSongPlanWithStemCacheInt24.o.snareStyle <= 4)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.snareStyle)) : mPort.ops.resolveGenreSnareStyle(plan.genreId, genreCfg, plan.bpm));
            var kxOpsCache = getFullBandKitOps();
            var kxCodeCache = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.kxCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.kxCode12 >= 49152)) && (_ctx_renderSongPlanWithStemCacheInt24.o.kxCode12 < 53248)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.kxCode12)) : (((((typeof (plan.kxCode12)) === "number") && (plan.kxCode12 >= 49152)) && (plan.kxCode12 < 53248)) ? cleanZero(Math.trunc(plan.kxCode12)) : 0));
            var kxCfgCache = ((kxOpsCache && (kxCodeCache >= 49152)) ? kxOpsCache.decodeKx12(kxCodeCache) : null);
            var lxCodeCache = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.lxCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.lxCode12 >= 32768)) && (_ctx_renderSongPlanWithStemCacheInt24.o.lxCode12 < 36864)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.lxCode12)) : (((((typeof (plan.lxCode12)) === "number") && (plan.lxCode12 >= 32768)) && (plan.lxCode12 < 36864)) ? cleanZero(Math.trunc(plan.lxCode12)) : 0));
            var yxCodeCache = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.yxCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.yxCode12 >= 53248)) && (_ctx_renderSongPlanWithStemCacheInt24.o.yxCode12 < 57344)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.yxCode12)) : (((((typeof (plan.yxCode12)) === "number") && (plan.yxCode12 >= 53248)) && (plan.yxCode12 < 57344)) ? cleanZero(Math.trunc(plan.yxCode12)) : 0));
            var zxCodeCache = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.zxCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.zxCode12 >= 57344)) && (_ctx_renderSongPlanWithStemCacheInt24.o.zxCode12 < 61440)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.zxCode12)) : (((((typeof (plan.zxCode12)) === "number") && (plan.zxCode12 >= 57344)) && (plan.zxCode12 < 61440)) ? cleanZero(Math.trunc(plan.zxCode12)) : 0));
            var hxCodeCache = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.hxCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.hxCode12 >= 65536)) && (_ctx_renderSongPlanWithStemCacheInt24.o.hxCode12 < 69632)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.hxCode12)) : (((((typeof (plan.hxCode12)) === "number") && (plan.hxCode12 >= 65536)) && (plan.hxCode12 < 69632)) ? cleanZero(Math.trunc(plan.hxCode12)) : 0));
            var lvCodeCache = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.lvCode12)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.lvCode12 >= 69632)) && (_ctx_renderSongPlanWithStemCacheInt24.o.lvCode12 < 73728)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.lvCode12)) : (((((typeof (plan.lvCode12)) === "number") && (plan.lvCode12 >= 69632)) && (plan.lvCode12 < 73728)) ? cleanZero(Math.trunc(plan.lvCode12)) : 0));
            var lvCarveActiveCache = Boolean(((((playLeadVox && (lvCodeCache >= 69632)) && (((lvCodeCache - 69632) & 3) > 0)) && plan.leadVocalPlan) && plan.leadVocalPlan.active));
            var effGravityCode16 = (((((typeof (_ctx_renderSongPlanWithStemCacheInt24.o.gravityCode16)) === "number") && (_ctx_renderSongPlanWithStemCacheInt24.o.gravityCode16 >= 131072)) && (_ctx_renderSongPlanWithStemCacheInt24.o.gravityCode16 < 196608)) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.gravityCode16)) : (((((typeof (plan.gravityCode16)) === "number") && (plan.gravityCode16 >= 131072)) && (plan.gravityCode16 < 196608)) ? cleanZero(Math.trunc(plan.gravityCode16)) : 131072));
            var phaserMode = Math.max(0, Math.min(3, cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.phaserMode || 0)))));
            var powerWallMode = String((_ctx_renderSongPlanWithStemCacheInt24.o.powerWallMode || "auto"));
            var alwaysDistLead = Boolean(_ctx_renderSongPlanWithStemCacheInt24.o.alwaysDistLead);
            var pocketMask8Opt = (cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.pocketMask8 || 181))) & 255);
            var usePedalDrone = Boolean((_ctx_renderSongPlanWithStemCacheInt24.o.pedalDrone || (genreCfg && (genreCfg.voicingMode === 6))));
            var cymbalTrimPct = Math.max(40, Math.min(180, cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.cymbalTrimPct || 100)))));
            var customGridSig = ((_ctx_renderSongPlanWithStemCacheInt24.o.customBeatGrid && Array.isArray(_ctx_renderSongPlanWithStemCacheInt24.o.customBeatGrid.kick)) ? ((((((((_ctx_renderSongPlanWithStemCacheInt24.o.customBeatGrid.steps + ":") + _ctx_renderSongPlanWithStemCacheInt24.o.customBeatGrid.kick.join("")) + ":") + _ctx_renderSongPlanWithStemCacheInt24.o.customBeatGrid.snare.join("")) + ":") + _ctx_renderSongPlanWithStemCacheInt24.o.customBeatGrid.hat.join("")) + ":") + _ctx_renderSongPlanWithStemCacheInt24.o.customBeatGrid.tom.join("")) : "auto");
            var planKey = [totalSamples, plan.totalPulses, plan.pulseMs, plan.bpm, String((plan.timeSig || "4_4")), String((plan.genreId || "")), cleanZero(Math.trunc((plan.genreCode29 || 0))), effGravityCode16, cleanZero(Math.trunc((plan.arrangerCode12 || 0))), cleanZero(Math.trunc((plan.baselineCode12 || 0))), cleanZero(Math.trunc((plan.producerCode12 || 0))), (((plan.generatorSeedU32 || 0)) >>> 0), cleanZero(Math.trunc((plan.drumPocketVariant || 0))), tonicHz, (playLead ? 1 : 0), (playChords ? 1 : 0), (playBass ? 1 : 0), (playDrum ? 1 : 0), (soloActive ? 1 : 0), hashPlanEventsU32(plan)].join("|");
            var gwCodeCache = cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.gwCode12 || plan.gwCode12) || 0)));
            var tfCodeCache = cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.tfCode12 || plan.tfCode12) || 0)));
            var fsCodeCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.fsCode12 || 0)));
            var vfCodeCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.vfCode12 || 0)));
            var bassVfCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.bassVfCode12 || 0)));
            var rsCodeCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.rsCode12 || 0)));
            var ovCodeCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.ovCode12 || 0)));
            var txCodeCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.txCode12 || 0)));
            var gtrSrcCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.gtrSourceMode || 0)));
            var ampVoiceCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.ampVoicing || 0)));
            var chordsKey = (playChords ? [keysMixPct, rigMode, (rigLocked ? 1 : 0), pianoComp, wMode, distCode, ampVoiceCache, gwCodeCache, tfCodeCache, fsCodeCache, vfCodeCache, rsCodeCache, ovCodeCache, txCodeCache, gtrSrcCache, pickupModeOpt, powerWallMode, (usePedalDrone ? 1 : 0), ((_ctx_renderSongPlanWithStemCacheInt24.o.verseArpMode === undefined) ? "p" : cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.verseArpMode))), pocketMask8Opt, (alwaysDistLead ? 1 : 0), fxCfg.chorusMode, fxCfg.delaySubdiv, fxCfg.delayMix, fxCfg.routing, phaserMode, kxCodeCache, lxCodeCache, yxCodeCache, zxCodeCache, (lvCarveActiveCache ? lvCodeCache : 0)].join("|") : "OFF");
            var leadKey = (playLead ? [leadMixPct, (soloLiftOn ? 1 : 0), rigMode, (rigLocked ? 1 : 0), wMode, distCode, ampVoiceCache, gwCodeCache, tfCodeCache, fsCodeCache, vfCodeCache, rsCodeCache, ovCodeCache, txCodeCache, gtrSrcCache, pickupModeOpt, leadArtic, (alwaysDistLead ? 1 : 0), fxCfg.chorusMode, fxCfg.delaySubdiv, fxCfg.delayMix, fxCfg.limiterMode, fxCfg.routing, phaserMode, kxCodeCache].join("|") : "OFF");
            var drumsKey = (playDrum ? [drumMixPct, cymbalCode, activeSnareStyle, cymbalTrimPct, customGridSig, kxCodeCache].join("|") : "OFF");
            var bassKey = (playBass ? [bassMixPct, wMode, pocketMask8Opt, (Boolean((_ctx_renderSongPlanWithStemCacheInt24.o.kickDuck === true)) ? 1 : 0), zxCodeCache, bassVfCache].join("|") : "OFF");
            var gBpsCache = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.gainBps || 7800)));
            var wantAnyOverdub = Boolean((((playGtr2 || playHarm) || playLeadVox) || playBackupVox));
            var overdubsKey = (wantAnyOverdub ? [rigMode, (rigLocked ? 1 : 0), wMode, distCode, ampVoiceCache, gwCodeCache, tfCodeCache, fsCodeCache, vfCodeCache, rsCodeCache, ovCodeCache, txCodeCache, gtrSrcCache, pickupModeOpt, leadArtic, (soloLiftOn ? 1 : 0), powerWallMode, (usePedalDrone ? 1 : 0), pocketMask8Opt, (alwaysDistLead ? 1 : 0), kxCodeCache, lxCodeCache, yxCodeCache, zxCodeCache, hxCodeCache, lvCodeCache, gBpsCache, (playBass ? 1 : 0), (soloActive ? 1 : 0)].join("|") : "OFF");
            var rebuiltStems = 0;
            var rebuiltOverdubSlabs = 0;
            var warmPlan = ((((cacheObj.planKey === planKey) && (cacheObj.totalSamples === totalSamples)) && cacheObj.preRoomL) && (cacheObj.preRoomL.length === totalSamples));
            if ((!warmPlan)) {
              var chRes0 = (playChords ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "chords", "_rawPreBus": true, "soloActive": soloActive })) : { "pcmL": new Int32Array(totalSamples), "pcmR": new Int32Array(totalSamples) });
              var ldRes0 = (playLead ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "lead", "_rawPreBus": true, "soloActive": soloActive })) : { "pcmL": new Int32Array(totalSamples), "pcmR": new Int32Array(totalSamples) });
              var drRes0 = (playDrum ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "drums", "_rawPreBus": true, "soloActive": soloActive })) : { "pcmL": new Int32Array(totalSamples), "pcmR": new Int32Array(totalSamples), "kickStarts": [] });
              var kStarts0 = (drRes0.kickStarts || []);
              var bsRes0 = (playBass ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "bass", "_rawPreBus": true, "soloActive": soloActive, "_kickStartsOverride": kStarts0 })) : { "pcmL": new Int32Array(totalSamples), "pcmR": new Int32Array(totalSamples) });
              var odRes0 = (wantAnyOverdub ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "overdubs", "_rawPreBus": true, "soloActive": soloActive })) : { "gtr2Slabs": [], "harmSlabs": [], "leadVoxSlabs": [], "backupVoxSlabs": [] });
              var preL = new Int32Array(totalSamples);
              var preR = new Int32Array(totalSamples);
              for (var s0 = 0; s0 < totalSamples; s0++) {
                preL[s0] = ((chRes0.pcmL[s0] + ldRes0.pcmL[s0]) + drRes0.pcmL[s0]);
                preR[s0] = ((chRes0.pcmR[s0] + ldRes0.pcmR[s0]) + drRes0.pcmR[s0]);
              }
              cacheObj.planKey = planKey;
              cacheObj.totalSamples = totalSamples;
              cacheObj.chordsKey = chordsKey;
              cacheObj.leadKey = leadKey;
              cacheObj.drumsKey = drumsKey;
              cacheObj.bassKey = bassKey;
              cacheObj.overdubsKey = overdubsKey;
              cacheObj.kickStarts = kStarts0.slice();
              cacheObj.kickSig = kStarts0.join(",");
              cacheObj.chordsL = chRes0.pcmL;
              cacheObj.chordsR = chRes0.pcmR;
              cacheObj.leadL = ldRes0.pcmL;
              cacheObj.leadR = ldRes0.pcmR;
              cacheObj.drumsL = drRes0.pcmL;
              cacheObj.drumsR = drRes0.pcmR;
              cacheObj.bassL = bsRes0.pcmL;
              cacheObj.bassR = bsRes0.pcmR;
              cacheObj.gtr2Slabs = (odRes0.gtr2Slabs || []);
              cacheObj.harmSlabs = (odRes0.harmSlabs || []);
              cacheObj.leadVoxSlabs = (odRes0.leadVoxSlabs || []);
              cacheObj.backupVoxSlabs = (odRes0.backupVoxSlabs || []);
              cacheObj.preRoomL = preL;
              cacheObj.preRoomR = preR;
              rebuiltStems = 4;
              rebuiltOverdubSlabs = (wantAnyOverdub ? 1 : 0);
            } else {
              var preWL = cacheObj.preRoomL;
              var preWR = cacheObj.preRoomR;
              if ((cacheObj.chordsKey !== chordsKey)) {
                var chNew = (playChords ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "chords", "_rawPreBus": true, "soloActive": soloActive })) : { "pcmL": new Int32Array(totalSamples), "pcmR": new Int32Array(totalSamples) });
                var chOldL = cacheObj.chordsL;
                var chOldR = cacheObj.chordsR;
                for (var ci = 0; ci < totalSamples; ci++) {
                  preWL[ci] = ((preWL[ci] - chOldL[ci]) + chNew.pcmL[ci]);
                  preWR[ci] = ((preWR[ci] - chOldR[ci]) + chNew.pcmR[ci]);
                }
                cacheObj.chordsL = chNew.pcmL;
                cacheObj.chordsR = chNew.pcmR;
                cacheObj.chordsKey = chordsKey;
                rebuiltStems += 1;
              }
              if ((cacheObj.leadKey !== leadKey)) {
                var ldNew = (playLead ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "lead", "_rawPreBus": true, "soloActive": soloActive })) : { "pcmL": new Int32Array(totalSamples), "pcmR": new Int32Array(totalSamples) });
                var ldOldL = cacheObj.leadL;
                var ldOldR = cacheObj.leadR;
                for (var ldi = 0; ldi < totalSamples; ldi++) {
                  preWL[ldi] = ((preWL[ldi] - ldOldL[ldi]) + ldNew.pcmL[ldi]);
                  preWR[ldi] = ((preWR[ldi] - ldOldR[ldi]) + ldNew.pcmR[ldi]);
                }
                cacheObj.leadL = ldNew.pcmL;
                cacheObj.leadR = ldNew.pcmR;
                cacheObj.leadKey = leadKey;
                rebuiltStems += 1;
              }
              var kicksChanged = false;
              if ((cacheObj.drumsKey !== drumsKey)) {
                var drNew = (playDrum ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "drums", "_rawPreBus": true, "soloActive": soloActive })) : { "pcmL": new Int32Array(totalSamples), "pcmR": new Int32Array(totalSamples), "kickStarts": [] });
                var drOldL = cacheObj.drumsL;
                var drOldR = cacheObj.drumsR;
                for (var dri = 0; dri < totalSamples; dri++) {
                  preWL[dri] = ((preWL[dri] - drOldL[dri]) + drNew.pcmL[dri]);
                  preWR[dri] = ((preWR[dri] - drOldR[dri]) + drNew.pcmR[dri]);
                }
                var nextKS = (drNew.kickStarts || []).slice();
                var nextKSig = nextKS.join(",");
                kicksChanged = (nextKSig !== cacheObj.kickSig);
                cacheObj.kickStarts = nextKS;
                cacheObj.kickSig = nextKSig;
                cacheObj.drumsL = drNew.pcmL;
                cacheObj.drumsR = drNew.pcmR;
                cacheObj.drumsKey = drumsKey;
                rebuiltStems += 1;
              }
              if (((cacheObj.bassKey !== bassKey) || kicksChanged)) {
                var bsNew = (playBass ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "bass", "_rawPreBus": true, "soloActive": soloActive, "_kickStartsOverride": cacheObj.kickStarts })) : { "pcmL": new Int32Array(totalSamples), "pcmR": new Int32Array(totalSamples) });
                cacheObj.bassL = bsNew.pcmL;
                cacheObj.bassR = bsNew.pcmR;
                cacheObj.bassKey = bassKey;
                rebuiltStems += 1;
              }
              if ((cacheObj.overdubsKey !== overdubsKey)) {
                var odNew = (wantAnyOverdub ? renderSongPlanInt24(plan, renderSongPlanWithStemCacheInt24__cloneOptsWith(_ctx_renderSongPlanWithStemCacheInt24, { "_onlyStem": "overdubs", "_rawPreBus": true, "soloActive": soloActive })) : { "gtr2Slabs": [], "harmSlabs": [], "leadVoxSlabs": [], "backupVoxSlabs": [] });
                cacheObj.gtr2Slabs = (odNew.gtr2Slabs || []);
                cacheObj.harmSlabs = (odNew.harmSlabs || []);
                cacheObj.leadVoxSlabs = (odNew.leadVoxSlabs || []);
                cacheObj.backupVoxSlabs = (odNew.backupVoxSlabs || []);
                cacheObj.overdubsKey = overdubsKey;
                rebuiltOverdubSlabs = 1;
              }
            }
            if (Boolean(_ctx_renderSongPlanWithStemCacheInt24.o._skipMasterMix)) {
              return { "pcmL": null, "pcmR": null, "peak": 0, "grTenthsDb": 0, "compGrTenthsDb": 0, "elapsedMs": (0 - t0), "durationSec": truncDivV3((totalSamples + 24000), SAMPLE_RATE), "cacheHit": warmPlan, "stemsRebuilt": rebuiltStems, "overdubSlabsRebuilt": rebuiltOverdubSlabs, "stemsReused": Math.max(0, (4 - rebuiltStems)) };
            }
            var outL = new Int32Array(cacheObj.preRoomL);
            var outR = new Int32Array(cacheObj.preRoomR);
            if (((playGtr2 && cacheObj.gtr2Slabs) && (cacheObj.gtr2Slabs.length > 0))) {
              mixOverdubSlabsInto(outL, outR, totalSamples, cacheObj.gtr2Slabs, gtr2MixPct);
            }
            if (((playHarm && cacheObj.harmSlabs) && (cacheObj.harmSlabs.length > 0))) {
              mixOverdubSlabsInto(outL, outR, totalSamples, cacheObj.harmSlabs, harmMixPct);
            }
            if (((playLeadVox && cacheObj.leadVoxSlabs) && (cacheObj.leadVoxSlabs.length > 0))) {
              mixOverdubSlabsInto(outL, outR, totalSamples, cacheObj.leadVoxSlabs, leadVoxMixPct);
            }
            if (((playBackupVox && cacheObj.backupVoxSlabs) && (cacheObj.backupVoxSlabs.length > 0))) {
              mixOverdubSlabsInto(outL, outR, totalSamples, cacheObj.backupVoxSlabs, backupVoxMixPct);
            }
            var defaultCacheRoom = 0;
            var roomWet = ((_ctx_renderSongPlanWithStemCacheInt24.o.roomWetBps !== undefined) ? cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.roomWetBps)) : defaultCacheRoom);
            var roomPlateCache = ((_ctx_renderSongPlanWithStemCacheInt24.o.roomPlateMode !== undefined) ? clampIntV3(cleanZero(Math.trunc(_ctx_renderSongPlanWithStemCacheInt24.o.roomPlateMode)), 0, 2) : 0);
            if ((roomWet > 0)) {
              fxPort.ops.processRoomStereoInt24(outL, outR, roomWet, roomPlateCache);
            }
            var bL = cacheObj.bassL;
            var bR = cacheObj.bassR;
            for (var bi = 0; bi < totalSamples; bi++) {
              outL[bi] += bL[bi];
              outR[bi] += bR[bi];
            }
            var busCompMode = Math.max(0, Math.min(3, cleanZero(Math.trunc(((_ctx_renderSongPlanWithStemCacheInt24.o.busCompMode !== undefined) ? _ctx_renderSongPlanWithStemCacheInt24.o.busCompMode : 0)))));
            var gBps = cleanZero(Math.trunc((_ctx_renderSongPlanWithStemCacheInt24.o.gainBps || 7800)));
            if ((busCompMode > 0)) {
              fxPort.ops.processStudioConsoleEqAndTapeInt24(outL, outR, busCompMode);
            }
            var compRes = ((busCompMode > 0) ? fxPort.ops.processBusCompressorStereoInt24(outL, outR, busCompMode) : { "minGain14": 16384, "grTenthsDb": 0 });
            var limRes = fxPort.ops.limitMasterBusInt24(outL, outR, gBps, fxCfg.limiterMode);
            return { "pcmL": outL, "pcmR": outR, "peak": limRes.peak, "grTenthsDb": Math.min(120, ((compRes.grTenthsDb || 0) + (limRes.grTenthsDb || 0))), "compGrTenthsDb": (compRes.grTenthsDb || 0), "elapsedMs": (0 - t0), "durationSec": truncDivV3((totalSamples + 24000), SAMPLE_RATE), "cacheHit": warmPlan, "stemsRebuilt": rebuiltStems, "overdubSlabsRebuilt": rebuiltOverdubSlabs, "stemsReused": Math.max(0, (4 - rebuiltStems)) };
          }
          function mixOverdubSlabsWindowInto(dstL, dstR, winStart, winFrames, slabsArr, prevGain14, targGain14, rampLen) {
            /* @dqf:L7578 [= MESH] */
            if ((((!Array.isArray(slabsArr)) || (slabsArr.length === 0)) || ((prevGain14 === 0) && (targGain14 === 0)))) {
              return;
            }
            var winEnd = (winStart + winFrames);
            for (var si = 0; si < slabsArr.length; si++) {
              var sl = slabsArr[si];
              var seg = ((sl && sl.seg) ? sl.seg : sl);
              if (((!seg) || (!seg.pcmL))) {
                continue;
              }
              var s0 = cleanZero(Math.trunc((sl.startSample || 0)));
              var n = ((sl.maxPlaySamples > 0) ? Math.min(seg.pcmL.length, sl.maxPlaySamples) : seg.pcmL.length);
              var fadeS = ((sl.chokeFadeSamples > 0) ? Math.min(sl.chokeFadeSamples, n) : 0);
              var fadeStart = (n - fadeS);
              var hasScale = Boolean((sl.basePct !== undefined));
              var s1 = (s0 + n);
              if (((s1 <= winStart) || (s0 >= winEnd))) {
                continue;
              }
              var ov0 = ((s0 > winStart) ? s0 : winStart);
              var ov1 = ((s1 < winEnd) ? s1 : winEnd);
              var sL = seg.pcmL;
              var sR = (seg.pcmR || seg.pcmL);
              for (var pos = ov0; pos < ov1; pos++) {
                var wIdx = (pos - winStart);
                var g14 = (((wIdx < rampLen) && (prevGain14 !== targGain14)) ? (prevGain14 + truncDivV3(((targGain14 - prevGain14) * wIdx), rampLen)) : targGain14);
                if ((g14 <= 0)) {
                  continue;
                }
                var rIdx = (pos - s0);
                var vL = sL[rIdx];
                var vR = sR[rIdx];
                if (hasScale) {
                  var chPct = cleanZero(Math.trunc(((g14 * 100)) / 16384));
                  var effPct = Math.max(sl.minPct, Math.min(sl.maxPct, cleanZero(Math.trunc((((sl.basePct * chPct) * sl.scale)) / 10000))));
                  vL = cleanZero(Math.trunc(((vL * effPct)) / 100));
                  vR = cleanZero(Math.trunc(((vR * effPct)) / 100));
                } else {
                  vL = cleanZero(Math.trunc(((vL * g14)) / 16384));
                  vR = cleanZero(Math.trunc(((vR * g14)) / 16384));
                }
                if (((fadeS > 0) && (rIdx >= fadeStart))) {
                  var remF = Math.max(0, ((n - 1) - rIdx));
                  vL = truncDivV3((vL * remF), fadeS);
                  vR = truncDivV3((vR * remF), fadeS);
                }
                dstL[wIdx] += vL;
                dstR[wIdx] += vR;
              }
            }
          }
          function buildWaveformThumb1024(pcmL, pcmR) {
            /* @dqf:L7633 [= MESH] */
            var bins = 1024;
            var out = new Int32Array(bins);
            var n = (pcmL ? pcmL.length : 0);
            if ((n <= 0)) {
              return out;
            }
            for (var b = 0; b < bins; b++) {
              var s0 = truncDivV3((b * n), bins);
              var s1 = Math.max((s0 + 1), truncDivV3(((b + 1) * n), bins));
              var step = Math.max(1, cleanZero(Math.trunc(((s1 - s0)) / 32)));
              var pk = 0;
              for (var i = s0; i < s1; i += step) {
                var mL = Math.abs((pcmL[i] || 0));
                var mR = (pcmR ? Math.abs((pcmR[i] || 0)) : mL);
                var m = ((mL >= mR) ? mL : mR);
                if ((m > pk)) {
                  pk = m;
                }
              }
              out[b] = pk;
            }
            return out;
          }
          function estimateSongRefBodyPeak(planIn, optsIn) {
            /* @dqf:L7660 [= MESH] */
            var p = (planIn || {});
            var o = (optsIn || {});
            var gainBps = Math.max(800, Math.min(9800, cleanZero(Math.trunc((o.gainBps || 7800)))));
            var targetCeil = cleanZero(Math.trunc(((INT24_MAX * gainBps)) / 10000));
            var phrases = (Array.isArray(p.phrases) ? p.phrases : []);
            var loudCnt = 0;
            for (var i = 0; i < phrases.length; i++) {
              if ((phrases[i] && phrases[i].loud)) {
                loudCnt += 1;
              }
            }
            var loudPermil = ((phrases.length > 0) ? truncDivV3((loudCnt * 1000), phrases.length) : 500);
            var dCode = cleanZero(Math.trunc((o.distCode || 7082)));
            var driveIdx = (((dCode >= 4096) && (dCode < 8192)) ? ((((dCode) >>> 0) >>> (3)) & 7) : 5);
            var bodyPermil = ((390 + cleanZero(Math.trunc(((loudPermil * 50)) / 1000))) + (driveIdx * 6));
            return Math.max(600000, cleanZero(Math.trunc(((targetCeil * bodyPermil)) / 1000)));
          }
          function renderLiveBarWindowDeck(fullPlan, optsIn, startBarIn, endBarIn, optRefBodyPeak, optVoiceBank, optSkipThumb) {
            /* @dqf:L7681 [= MESH] */
            var p = (fullPlan || {});
            var phrases = (Array.isArray(p.phrases) ? p.phrases : []);
            var nBars = phrases.length;
            if ((nBars === 0)) {
              return null;
            }
            var b0 = Math.max(0, Math.min((nBars - 1), cleanZero(Math.trunc((startBarIn || 0)))));
            var b1 = Math.max((b0 + 1), Math.min(nBars, cleanZero(Math.trunc(((endBarIn === undefined) ? (b0 + 8) : endBarIn)))));
            var startPulse = cleanZero(Math.trunc((phrases[b0].startPulse || 0)));
            var lastPh = phrases[(b1 - 1)];
            var endPulse = cleanZero(Math.trunc(((lastPh.startPulse || 0) + ((lastPh.pulses || p.barLen) || 8))));
            var spanPulses = Math.max((p.barLen || 8), (endPulse - startPulse));
            var pulseSamples = Math.max(120, cleanZero(Math.trunc(((SAMPLE_RATE * Math.max(10, cleanZero(Math.trunc((p.pulseMs || 240)))))) / 1000)));
            var windowStartSample = (startPulse * pulseSamples);
            var windowCoreFrames = (spanPulses * pulseSamples);
            var subPhrases = [];
            for (var bi = b0; bi < b1; bi++) {
              var srcPh = phrases[bi];
              var cp = Object.create(null);
              var pks = Object.keys(srcPh);
              for (var pk = 0; pk < pks.length; pk++) {
                cp[pks[pk]] = srcPh[pks[pk]];
              }
              cp.idx = ((bi - b0) + 1);
              cp.startPulse = Math.max(0, (cleanZero(Math.trunc((srcPh.startPulse || 0))) - startPulse));
              subPhrases.push(cp);
            }
            var subOrbit = [];
            if (Array.isArray(p.bandOrbit)) {
              var oi = b0;
              var _wbCap_63 = 1048576, _wbCnt_63 = 0;
              while (((oi < b1) && (oi < p.bandOrbit.length))) {
                if (++_wbCnt_63 > _wbCap_63) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_63); }
                subOrbit.push(p.bandOrbit[oi]);
                oi += 1;
              }
            }
            var subEvents = [];
            var hasNextBarBass = false;
            var evs = (Array.isArray(p.events) ? p.events : []);
            for (var ei = 0; ei < evs.length; ei++) {
              var ev = evs[ei];
              if ((!ev)) {
                continue;
              }
              var evP = cleanZero(Math.trunc((ev.pulse || 0)));
              if (((b1 < nBars) && (evP === endPulse))) {
                var evBassOn = ((ev.stemMask8 !== undefined) ? ((ev.stemMask8 & 4) !== 0) : ((((ev.stemMask4 === undefined) ? 15 : ev.stemMask4) & 4) !== 0));
                if (((ev.kind === "finale") || ((ev.kind === "chord_pad") && evBassOn))) {
                  hasNextBarBass = true;
                }
              }
              if (((evP < startPulse) || (evP >= endPulse))) {
                continue;
              }
              var ce = Object.create(null);
              var eks = Object.keys(ev);
              for (var ek = 0; ek < eks.length; ek++) {
                ce[eks[ek]] = ev[eks[ek]];
              }
              ce.pulse = (evP - startPulse);
              if ((ce.phraseIdx !== undefined)) {
                ce.phraseIdx = Math.max(0, (cleanZero(Math.trunc(ce.phraseIdx)) - b0));
              }
              subEvents.push(ce);
            }
            var subPlan = Object.create(null);
            var plKeys = Object.keys(p);
            for (var k = 0; k < plKeys.length; k++) {
              subPlan[plKeys[k]] = p[plKeys[k]];
            }
            subPlan.phrases = subPhrases;
            subPlan.bandOrbit = subOrbit;
            subPlan.events = subEvents;
            subPlan.targetPulses = spanPulses;
            subPlan.totalPulses = (spanPulses + ((b1 >= nBars) ? 4 : 2));
            var srcOpts = (optsIn || {});
            var sharedVb = ((optVoiceBank && ((typeof (optVoiceBank)) === "object")) ? optVoiceBank : ((srcOpts && srcOpts._voiceBank) ? srcOpts._voiceBank : createVoiceBank()));
            var skipThumb = Boolean(optSkipThumb);
            var winCache = createStemCache(sharedVb);
            var baseO = Object.create(null);
            var oks = Object.keys(srcOpts);
            for (var m = 0; m < oks.length; m++) {
              baseO[oks[m]] = srcOpts[oks[m]];
            }
            baseO._voiceBank = sharedVb;
            baseO._windowCoreFrames = ((b1 < nBars) ? windowCoreFrames : 0);
            baseO._nextBarRetriggersBass = hasNextBarBass;
            if (skipThumb) {
              baseO._skipMasterMix = true;
            }
            baseO.lead = true;
            baseO.chords = true;
            baseO.bass = true;
            baseO.drum = true;
            baseO.gtr2 = true;
            baseO.harm = true;
            baseO.leadvox = true;
            baseO.backupvox = true;
            baseO.soloActive = false;
            baseO.leadMixPct = 100;
            baseO.keysMixPct = 100;
            baseO.bassMixPct = 100;
            baseO.drumMixPct = 100;
            baseO.gtr2MixPct = 100;
            baseO.harmMixPct = 100;
            baseO.leadVoxMixPct = 100;
            baseO.backupVoxMixPct = 100;
            var winRes = renderSongPlanWithStemCacheInt24(subPlan, baseO, winCache);
            winCache.unityDeckReady = true;
            winCache.refBodyPeak = (optRefBodyPeak || estimateSongRefBodyPeak(p, srcOpts));
            winCache.windowStartBar = b0;
            winCache.windowEndBar = b1;
            winCache.windowStartSample = windowStartSample;
            winCache.windowCoreFrames = windowCoreFrames;
            var thumbOut = ((skipThumb || (!winRes.pcmL)) ? null : buildWaveformThumb1024(winRes.pcmL, winRes.pcmR));
            return { "cache": winCache, "voiceBank": sharedVb, "startBar": b0, "endBar": b1, "windowStartSample": windowStartSample, "windowCoreFrames": windowCoreFrames, "totalFrames": winCache.totalSamples, "waveThumb": thumbOut };
          }
          function renderListenBarWindowInt24(fullPlan, optsIn, startBarIn, endBarIn, optRefBodyPeak, optVoiceBank, optSkipThumb) {
            /* @dqf:L7801 [= MESH] */
            var p = (fullPlan || {});
            var phrases = (Array.isArray(p.phrases) ? p.phrases : []);
            var nBars = phrases.length;
            if ((nBars === 0)) {
              return null;
            }
            var b0 = Math.max(0, Math.min((nBars - 1), cleanZero(Math.trunc((startBarIn || 0)))));
            var b1 = Math.max((b0 + 1), Math.min(nBars, cleanZero(Math.trunc(((endBarIn === undefined) ? (b0 + 8) : endBarIn)))));
            var startPulse = cleanZero(Math.trunc((phrases[b0].startPulse || 0)));
            var lastPh = phrases[(b1 - 1)];
            var endPulse = cleanZero(Math.trunc(((lastPh.startPulse || 0) + ((lastPh.pulses || p.barLen) || 8))));
            var spanPulses = Math.max((p.barLen || 8), (endPulse - startPulse));
            var pulseSamples = Math.max(120, cleanZero(Math.trunc(((SAMPLE_RATE * Math.max(10, cleanZero(Math.trunc((p.pulseMs || 240)))))) / 1000)));
            var windowStartSample = (startPulse * pulseSamples);
            var windowCoreFrames = (spanPulses * pulseSamples);
            var subPhrases = [];
            for (var bi = b0; bi < b1; bi++) {
              var srcPh = phrases[bi];
              var cp = Object.create(null);
              var pks = Object.keys(srcPh);
              for (var pk = 0; pk < pks.length; pk++) {
                cp[pks[pk]] = srcPh[pks[pk]];
              }
              cp.idx = ((bi - b0) + 1);
              cp.startPulse = Math.max(0, (cleanZero(Math.trunc((srcPh.startPulse || 0))) - startPulse));
              subPhrases.push(cp);
            }
            var subOrbit = [];
            if (Array.isArray(p.bandOrbit)) {
              var oi = b0;
              var _wbCap_64 = 1048576, _wbCnt_64 = 0;
              while (((oi < b1) && (oi < p.bandOrbit.length))) {
                if (++_wbCnt_64 > _wbCap_64) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_64); }
                subOrbit.push(p.bandOrbit[oi]);
                oi += 1;
              }
            }
            var subEvents = [];
            var hasNextBarBassL = false;
            var evs = (Array.isArray(p.events) ? p.events : []);
            for (var ei = 0; ei < evs.length; ei++) {
              var ev = evs[ei];
              if ((!ev)) {
                continue;
              }
              var evP = cleanZero(Math.trunc((ev.pulse || 0)));
              if (((b1 < nBars) && (evP === endPulse))) {
                var evBassOnL = ((ev.stemMask8 !== undefined) ? ((ev.stemMask8 & 4) !== 0) : ((((ev.stemMask4 === undefined) ? 15 : ev.stemMask4) & 4) !== 0));
                if (((ev.kind === "finale") || ((ev.kind === "chord_pad") && evBassOnL))) {
                  hasNextBarBassL = true;
                }
              }
              if (((evP < startPulse) || (evP >= endPulse))) {
                continue;
              }
              var ce = Object.create(null);
              var eks = Object.keys(ev);
              for (var ek = 0; ek < eks.length; ek++) {
                ce[eks[ek]] = ev[eks[ek]];
              }
              ce.pulse = (evP - startPulse);
              if ((ce.phraseIdx !== undefined)) {
                ce.phraseIdx = Math.max(0, (cleanZero(Math.trunc(ce.phraseIdx)) - b0));
              }
              subEvents.push(ce);
            }
            var subPlan = Object.create(null);
            var plKeys = Object.keys(p);
            for (var k = 0; k < plKeys.length; k++) {
              subPlan[plKeys[k]] = p[plKeys[k]];
            }
            subPlan.phrases = subPhrases;
            subPlan.bandOrbit = subOrbit;
            subPlan.events = subEvents;
            subPlan.targetPulses = spanPulses;
            subPlan.totalPulses = (spanPulses + ((b1 >= nBars) ? 4 : 2));
            var srcOpts = (optsIn || {});
            var sharedVb = ((optVoiceBank && ((typeof (optVoiceBank)) === "object")) ? optVoiceBank : ((srcOpts && srcOpts._voiceBank) ? srcOpts._voiceBank : createVoiceBank()));
            var skipThumb = Boolean(optSkipThumb);
            var preOpts = Object.create(null);
            var oks = Object.keys(srcOpts);
            for (var m = 0; m < oks.length; m++) {
              preOpts[oks[m]] = srcOpts[oks[m]];
            }
            preOpts._voiceBank = sharedVb;
            preOpts._windowCoreFrames = ((b1 < nBars) ? windowCoreFrames : 0);
            preOpts._nextBarRetriggersBass = hasNextBarBassL;
            preOpts.listenFullStudio = true;
            preOpts._rawPreBus = true;
            preOpts._onlyStem = "";
            var preNoBass = Object.create(null);
            var pks2 = Object.keys(preOpts);
            for (var m2 = 0; m2 < pks2.length; m2++) {
              preNoBass[pks2[m2]] = preOpts[pks2[m2]];
            }
            preNoBass.bass = false;
            var preRes = renderSongPlanInt24(subPlan, preNoBass);
            var totalS = preRes.totalSamples;
            var playBassHere = ((srcOpts.bass !== false) && (cleanZero(Math.trunc(((srcOpts.bassMixPct === undefined) ? 100 : srcOpts.bassMixPct))) > 0));
            var bassRes = null;
            if (playBassHere) {
              var bsOpts = Object.create(null);
              for (var m3 = 0; m3 < pks2.length; m3++) {
                bsOpts[pks2[m3]] = preOpts[pks2[m3]];
              }
              bsOpts._onlyStem = "bass";
              bsOpts._kickStartsOverride = (preRes.kickStarts || []);
              bassRes = renderSongPlanInt24(subPlan, bsOpts);
            } else {
              bassRes = { "pcmL": new Int32Array(totalS), "pcmR": new Int32Array(totalS) };
            }
            var refBody = (optRefBodyPeak || estimateSongRefBodyPeak(p, srcOpts));
            var listenCache = { "listenReady": true, "refBodyPeak": refBody, "totalSamples": totalS, "windowStartBar": b0, "windowEndBar": b1, "windowStartSample": windowStartSample, "windowCoreFrames": windowCoreFrames, "preRoomL": preRes.pcmL, "preRoomR": preRes.pcmR, "bassL": bassRes.pcmL, "bassR": bassRes.pcmR };
            var thumbOut = null;
            if ((!skipThumb)) {
              var sumThumbL = new Int32Array(totalS);
              var sumThumbR = new Int32Array(totalS);
              for (var ti = 0; ti < totalS; ti++) {
                sumThumbL[ti] = ((preRes.pcmL[ti] || 0) + (bassRes.pcmL[ti] || 0));
                sumThumbR[ti] = ((preRes.pcmR[ti] || 0) + (bassRes.pcmR[ti] || 0));
              }
              thumbOut = buildWaveformThumb1024(sumThumbL, sumThumbR);
            }
            return { "cache": listenCache, "voiceBank": sharedVb, "startBar": b0, "endBar": b1, "windowStartSample": windowStartSample, "windowCoreFrames": windowCoreFrames, "totalFrames": totalS, "waveThumb": thumbOut };
          }
          function stepListenWindowSlabInt24(listenCacheObj, busStateIn, startSampleIn, frameCountIn, liveBusOpts) {
            /* @dqf:L7940 [= MESH] */
            var busSt = (busStateIn || fxPort.ops.createLiveBusState((listenCacheObj && listenCacheObj.refBodyPeak)));
            var totalS = ((listenCacheObj && listenCacheObj.totalSamples) ? listenCacheObj.totalSamples : 0);
            var startS = Math.max(0, Math.min(totalS, cleanZero(Math.trunc((startSampleIn || 0)))));
            var nFrames = Math.max(0, Math.min((totalS - startS), cleanZero(Math.trunc((frameCountIn || 4800)))));
            if ((((nFrames === 0) || (!listenCacheObj)) || (!listenCacheObj.preRoomL))) {
              return { "pcmL": new Int32Array(0), "pcmR": new Int32Array(0), "peak": 0, "grTenthsDb": 0, "frames": 0 };
            }
            var preL = new Int32Array(nFrames);
            var preR = new Int32Array(nFrames);
            var basL = new Int32Array(nFrames);
            var basR = new Int32Array(nFrames);
            var srcPreL = listenCacheObj.preRoomL;
            var srcPreR = listenCacheObj.preRoomR;
            var srcBasL = listenCacheObj.bassL;
            var srcBasR = listenCacheObj.bassR;
            for (var i = 0; i < nFrames; i++) {
              var idx = (startS + i);
              preL[i] = srcPreL[idx];
              preR[i] = srcPreR[idx];
              basL[i] = srcBasL[idx];
              basR[i] = srcBasR[idx];
            }
            var o = (liveBusOpts || {});
            var fxCfgLive = fxPort.ops.decodeFx12((o.fxCode || 8320));
            var wantWet = ((o.roomWetBps !== undefined) ? cleanZero(Math.trunc(o.roomWetBps)) : 0);
            var wantPlate = ((o.roomPlateMode !== undefined) ? clampIntV3(cleanZero(Math.trunc(o.roomPlateMode)), 0, 2) : 0);
            var stepped = fxPort.ops.stepBusSlabInt24(busSt, preL, preR, basL, basR, { "roomWetBps": wantWet, "roomPlateMode": wantPlate, "busCompMode": ((o.busCompMode !== undefined) ? o.busCompMode : 0), "limiterMode": fxCfgLive.limiterMode, "gainBps": (o.gainBps || 7800) });
            return { "pcmL": stepped.pcmL, "pcmR": stepped.pcmR, "peak": stepped.peak, "grTenthsDb": stepped.grTenthsDb, "frames": nFrames };
          }
          function prepareLive8StemDeck(plan, optsIn, cacheIn) {
            /* @dqf:L7973 [= MESH] */
            var cacheObj = (cacheIn || createStemCache());
            var baseOpts = Object.create(null);
            var srcO = (optsIn || {});
            var keys = Object.keys(srcO);
            for (var i = 0; i < keys.length; i++) {
              baseOpts[keys[i]] = srcO[keys[i]];
            }
            baseOpts.lead = true;
            baseOpts.chords = true;
            baseOpts.bass = true;
            baseOpts.drum = true;
            baseOpts.gtr2 = true;
            baseOpts.harm = true;
            baseOpts.leadvox = true;
            baseOpts.backupvox = true;
            baseOpts.soloActive = false;
            baseOpts.leadMixPct = 100;
            baseOpts.keysMixPct = 100;
            baseOpts.bassMixPct = 100;
            baseOpts.drumMixPct = 100;
            baseOpts.gtr2MixPct = 100;
            baseOpts.harmMixPct = 100;
            baseOpts.leadVoxMixPct = 100;
            baseOpts.backupVoxMixPct = 100;
            var fullRes = renderSongPlanWithStemCacheInt24(plan, baseOpts, cacheObj);
            cacheObj.unityDeckReady = true;
            cacheObj.refBodyPeak = Math.max(600000, cleanZero(Math.trunc(((fullRes.peak * 42)) / 100)));
            return { "cache": cacheObj, "unityRender": fullRes, "waveThumb1024": buildWaveformThumb1024(fullRes.pcmL, fullRes.pcmR) };
          }
          function computeTargetStemGains14(liveMixOpts) {
            /* @dqf:L8006 [= MESH] */
            var m = (liveMixOpts || {});
            var solo = String((m.soloStem || ""));
            var on = [(solo ? (solo === "lead") : (m.lead !== false)), (solo ? (solo === "chords") : (m.chords !== false)), (solo ? (solo === "bass") : (m.bass !== false)), (solo ? (solo === "drum") : (m.drum !== false)), (solo ? (solo === "gtr2") : (m.gtr2 !== false)), (solo ? (solo === "harm") : (m.harm !== false)), (solo ? (solo === "leadvox") : (m.leadvox !== false)), (solo ? (solo === "backupvox") : (m.backupvox !== false))];
            var pcts = [Math.max(0, Math.min(200, cleanZero(Math.trunc(((m.leadMixPct === undefined) ? 100 : m.leadMixPct))))), Math.max(0, Math.min(200, cleanZero(Math.trunc(((m.keysMixPct === undefined) ? 100 : m.keysMixPct))))), Math.max(0, Math.min(200, cleanZero(Math.trunc(((m.bassMixPct === undefined) ? 100 : m.bassMixPct))))), Math.max(0, Math.min(200, cleanZero(Math.trunc(((m.drumMixPct === undefined) ? 100 : m.drumMixPct))))), Math.max(0, Math.min(200, cleanZero(Math.trunc(((m.gtr2MixPct === undefined) ? 100 : m.gtr2MixPct))))), Math.max(0, Math.min(200, cleanZero(Math.trunc(((m.harmMixPct === undefined) ? 100 : m.harmMixPct))))), Math.max(0, Math.min(200, cleanZero(Math.trunc(((m.leadVoxMixPct === undefined) ? 100 : m.leadVoxMixPct))))), Math.max(0, Math.min(200, cleanZero(Math.trunc(((m.backupVoxMixPct === undefined) ? 100 : m.backupVoxMixPct)))))];
            var out = new Int32Array(8);
            for (var i = 0; i < 8; i++) {
              out[i] = (on[i] ? cleanZero(Math.trunc(((pcts[i] * 16384)) / 100)) : 0);
            }
            return out;
          }
          function stepLive8StemSlabInt24(cacheObj, busStateIn, startSampleIn, frameCountIn, liveMixOpts) {
            /* @dqf:L8020 [= MESH] */
            var busSt = (busStateIn || fxPort.ops.createLiveBusState((cacheObj && cacheObj.refBodyPeak)));
            var totalS = ((cacheObj && cacheObj.totalSamples) ? cacheObj.totalSamples : 0);
            var startS = Math.max(0, Math.min(totalS, cleanZero(Math.trunc((startSampleIn || 0)))));
            var nFrames = Math.max(0, Math.min((totalS - startS), cleanZero(Math.trunc((frameCountIn || 4800)))));
            if ((((nFrames === 0) || (!cacheObj)) || (!cacheObj.leadL))) {
              return { "pcmL": new Int32Array(0), "pcmR": new Int32Array(0), "peak": 0, "grTenthsDb": 0, "frames": 0 };
            }
            var targ14 = computeTargetStemGains14(liveMixOpts);
            var prev14 = (busSt.stemGain14 || targ14);
            var rampLen = Math.min(nFrames, 384);
            var preL = new Int32Array(nFrames);
            var preR = new Int32Array(nFrames);
            var basL = new Int32Array(nFrames);
            var basR = new Int32Array(nFrames);
            var ldL = cacheObj.leadL;
            var ldR = cacheObj.leadR;
            var chL = cacheObj.chordsL;
            var chR = cacheObj.chordsR;
            var bsL = cacheObj.bassL;
            var bsR = cacheObj.bassR;
            var drL = cacheObj.drumsL;
            var drR = cacheObj.drumsR;
            var p0 = prev14[0];
            var t0 = targ14[0];
            var p1 = prev14[1];
            var t1 = targ14[1];
            var p2 = prev14[2];
            var t2 = targ14[2];
            var p3 = prev14[3];
            var t3 = targ14[3];
            for (var i = 0; i < nFrames; i++) {
              var idx = (startS + i);
              var g0 = (((i < rampLen) && (p0 !== t0)) ? (p0 + truncDivV3(((t0 - p0) * i), rampLen)) : t0);
              var g1 = (((i < rampLen) && (p1 !== t1)) ? (p1 + truncDivV3(((t1 - p1) * i), rampLen)) : t1);
              var g2 = (((i < rampLen) && (p2 !== t2)) ? (p2 + truncDivV3(((t2 - p2) * i), rampLen)) : t2);
              var g3 = (((i < rampLen) && (p3 !== t3)) ? (p3 + truncDivV3(((t3 - p3) * i), rampLen)) : t3);
              var sPreL = 0;
              var sPreR = 0;
              if ((g0 > 0)) {
                sPreL += cleanZero(Math.trunc(((ldL[idx] * g0)) / 16384));
                sPreR += cleanZero(Math.trunc(((ldR[idx] * g0)) / 16384));
              }
              if ((g1 > 0)) {
                sPreL += cleanZero(Math.trunc(((chL[idx] * g1)) / 16384));
                sPreR += cleanZero(Math.trunc(((chR[idx] * g1)) / 16384));
              }
              if ((g3 > 0)) {
                sPreL += cleanZero(Math.trunc(((drL[idx] * g3)) / 16384));
                sPreR += cleanZero(Math.trunc(((drR[idx] * g3)) / 16384));
              }
              preL[i] = sPreL;
              preR[i] = sPreR;
              if ((g2 > 0)) {
                basL[i] = cleanZero(Math.trunc(((bsL[idx] * g2)) / 16384));
                basR[i] = cleanZero(Math.trunc(((bsR[idx] * g2)) / 16384));
              }
            }
            mixOverdubSlabsWindowInto(preL, preR, startS, nFrames, cacheObj.gtr2Slabs, prev14[4], targ14[4], rampLen);
            mixOverdubSlabsWindowInto(preL, preR, startS, nFrames, cacheObj.harmSlabs, prev14[5], targ14[5], rampLen);
            mixOverdubSlabsWindowInto(preL, preR, startS, nFrames, cacheObj.leadVoxSlabs, prev14[6], targ14[6], rampLen);
            mixOverdubSlabsWindowInto(preL, preR, startS, nFrames, cacheObj.backupVoxSlabs, prev14[7], targ14[7], rampLen);
            for (var c = 0; c < 8; c++) {
              busSt.stemGain14[c] = targ14[c];
            }
            var fxCfgLive = fxPort.ops.decodeFx12(((liveMixOpts && liveMixOpts.fxCode) || 8320));
            var stepped = fxPort.ops.stepBusSlabInt24(busSt, preL, preR, basL, basR, { "roomWetBps": ((liveMixOpts && (liveMixOpts.roomWetBps !== undefined)) ? liveMixOpts.roomWetBps : 0), "roomPlateMode": ((liveMixOpts && (liveMixOpts.roomPlateMode !== undefined)) ? liveMixOpts.roomPlateMode : 0), "busCompMode": ((liveMixOpts && (liveMixOpts.busCompMode !== undefined)) ? liveMixOpts.busCompMode : 0), "limiterMode": fxCfgLive.limiterMode, "gainBps": ((liveMixOpts && liveMixOpts.gainBps) || 7800) });
            return { "pcmL": stepped.pcmL, "pcmR": stepped.pcmR, "peak": stepped.peak, "grTenthsDb": stepped.grTenthsDb, "frames": nFrames };
          }
          function extract8StemsInt24__buildDenseStemRecord(_ctx_extract8StemsInt24, id, filename, srcL, srcR, pctIn) {
            /* @dqf:L8092 [= MESH] */
            var pct = Math.max(0, Math.min(200, cleanZero(Math.trunc(((pctIn === undefined) ? 100 : pctIn)))));
            var outL = new Int32Array(_ctx_extract8StemsInt24.totalS);
            var outR = new Int32Array(_ctx_extract8StemsInt24.totalS);
            var pk = 0;
            for (var i = 0; i < _ctx_extract8StemsInt24.totalS; i++) {
              var vL = Math.max((-_ctx_extract8StemsInt24.ceilPeak), Math.min(_ctx_extract8StemsInt24.ceilPeak, cleanZero(Math.trunc((((srcL[i] || 0) * pct)) / 100))));
              var vR = Math.max((-_ctx_extract8StemsInt24.ceilPeak), Math.min(_ctx_extract8StemsInt24.ceilPeak, cleanZero(Math.trunc((((srcR[i] || 0) * pct)) / 100))));
              outL[i] = vL;
              outR[i] = vR;
              var m = Math.max(Math.abs(vL), Math.abs(vR));
              if ((m > pk)) {
                pk = m;
              }
            }
            return { "id": id, "filename": filename, "active": (pk > 0), "frames": _ctx_extract8StemsInt24.totalS, "peak": pk, "pcmL": outL, "pcmR": outR };
          }
          function extract8StemsInt24__buildSparseStemRecord(_ctx_extract8StemsInt24, id, filename, slabsArr, pctIn) {
            /* @dqf:L8112 [= MESH] */
            var pct = Math.max(0, Math.min(200, cleanZero(Math.trunc(((pctIn === undefined) ? 100 : pctIn)))));
            if ((((!Array.isArray(slabsArr)) || (slabsArr.length === 0)) || (pct === 0))) {
              return { "id": id, "filename": filename, "active": false, "frames": _ctx_extract8StemsInt24.totalS, "peak": 0, "pcmL": new Int32Array(0), "pcmR": new Int32Array(0) };
            }
            var outL = new Int32Array(_ctx_extract8StemsInt24.totalS);
            var outR = new Int32Array(_ctx_extract8StemsInt24.totalS);
            mixOverdubSlabsInto(outL, outR, _ctx_extract8StemsInt24.totalS, slabsArr, pct);
            var pk = 0;
            for (var i = 0; i < _ctx_extract8StemsInt24.totalS; i++) {
              var vL = Math.max((-_ctx_extract8StemsInt24.ceilPeak), Math.min(_ctx_extract8StemsInt24.ceilPeak, outL[i]));
              var vR = Math.max((-_ctx_extract8StemsInt24.ceilPeak), Math.min(_ctx_extract8StemsInt24.ceilPeak, outR[i]));
              outL[i] = vL;
              outR[i] = vR;
              var m = Math.max(Math.abs(vL), Math.abs(vR));
              if ((m > pk)) {
                pk = m;
              }
            }
            return { "id": id, "filename": filename, "active": (pk > 0), "frames": _ctx_extract8StemsInt24.totalS, "peak": pk, "pcmL": ((pk > 0) ? outL : new Int32Array(0)), "pcmR": ((pk > 0) ? outR : new Int32Array(0)) };
          }
          function extract8StemsInt24(plan, optsIn, optCacheIn, optMaxFrames) {
            /* @dqf:L8136 [= MESH] */
            var _ctx_extract8StemsInt24 = { "ceilPeak": undefined, "totalS": undefined };
            var deck = (((optCacheIn && optCacheIn.unityDeckReady) && (optCacheIn.totalSamples > 0)) ? { "cache": optCacheIn } : prepareLive8StemDeck(plan, (optsIn || {}), (optCacheIn || createStemCache())));
            var c = deck.cache;
            _ctx_extract8StemsInt24.totalS = ((optMaxFrames && (optMaxFrames > 0)) ? Math.min(c.totalSamples, cleanZero(Math.trunc(optMaxFrames))) : c.totalSamples);
            var o = (optsIn || {});
            var gBps = Math.max(1000, Math.min(9800, cleanZero(Math.trunc((o.gainBps || 7800)))));
            _ctx_extract8StemsInt24.ceilPeak = cleanZero(Math.trunc(((INT24_MAX * gBps)) / 10000));
            return [extract8StemsInt24__buildDenseStemRecord(_ctx_extract8StemsInt24, "lead", "01_lead_gtr.wav", c.leadL, c.leadR, o.leadMixPct), extract8StemsInt24__buildDenseStemRecord(_ctx_extract8StemsInt24, "chords", "02_rhy_gtr_left.wav", c.chordsL, c.chordsR, o.keysMixPct), extract8StemsInt24__buildDenseStemRecord(_ctx_extract8StemsInt24, "bass", "03_svt_bass.wav", c.bassL, c.bassR, o.bassMixPct), extract8StemsInt24__buildDenseStemRecord(_ctx_extract8StemsInt24, "drum", "04_drums_b20.wav", c.drumsL, c.drumsR, o.drumMixPct), extract8StemsInt24__buildSparseStemRecord(_ctx_extract8StemsInt24, "gtr2", "05_gtr2_keys.wav", c.gtr2Slabs, o.gtr2MixPct), extract8StemsInt24__buildSparseStemRecord(_ctx_extract8StemsInt24, "harm", "06_harmony_solo.wav", c.harmSlabs, o.harmMixPct), extract8StemsInt24__buildSparseStemRecord(_ctx_extract8StemsInt24, "leadvox", "07_lead_vocal.wav", c.leadVoxSlabs, o.leadVoxMixPct), extract8StemsInt24__buildSparseStemRecord(_ctx_extract8StemsInt24, "backupvox", "08_backup_choir_lx1.wav", c.backupVoxSlabs, o.backupVoxMixPct)];
          }
          function foldMotifTokensToSeeds(tokensIn, optBaseRiff, optBaseProg) {
            /* @dqf:L8149 [= MESH] */
            var toks = (Array.isArray(tokensIn) ? tokensIn : []);
            var rA = cleanZero(cleanZero(Math.trunc((((optBaseRiff && optBaseRiff[0]) !== undefined) ? optBaseRiff[0] : 7))));
            var rB = cleanZero(cleanZero(Math.trunc((((optBaseRiff && optBaseRiff[1]) !== undefined) ? optBaseRiff[1] : 5))));
            var pA = cleanZero(cleanZero(Math.trunc((((optBaseProg && optBaseProg[0]) !== undefined) ? optBaseProg[0] : (-27)))));
            var pB = cleanZero(cleanZero(Math.trunc((((optBaseProg && optBaseProg[1]) !== undefined) ? optBaseProg[1] : (-17)))));
            var steps = [];
            for (var i = 0; i < toks.length; i++) {
              var tk = (toks[i] || {});
              var g = (Array.isArray(tk.gen) ? tk.gen : [3, 2]);
              var gA = cleanZero(Math.trunc(((g[0] === undefined) ? 3 : g[0])));
              var gB = cleanZero(Math.trunc(((g[1] === undefined) ? 2 : g[1])));
              if ((tk.kind === "verb")) {
                rA = cleanZero((rA + gA));
                rB = cleanZero((rB + gB));
                steps.push({ "kind": "add_riff", "dA": gA, "dB": gB });
                var rg = 0;
                var _wbCap_65 = 1048576, _wbCnt_65 = 0;
                while (((((Math.abs(rA) > 64) || (Math.abs(rB) > 45)) && (!((rA === 0) && (rB === 0)))) && (rg < 6))) {
                  if (++_wbCnt_65 > _wbCap_65) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_65); }
                  var fwR = l02Port.stepFwd([rA, rB]);
                  steps.push({ "kind": "l02_riff", "op": fwR.op });
                  rA = cleanZero(cleanZero(Math.trunc(fwR.next[0])));
                  rB = cleanZero(cleanZero(Math.trunc(fwR.next[1])));
                  rg += 1;
                }
              } else {
                pA = cleanZero((pA + gA));
                pB = cleanZero((pB - gB));
                steps.push({ "kind": "add_prog", "dA": gA, "dB": (-gB) });
                var pg = 0;
                var _wbCap_66 = 1048576, _wbCnt_66 = 0;
                while (((((Math.abs(pA) > 72) || (Math.abs(pB) > 52)) && (!((pA === 0) && (pB === 0)))) && (pg < 6))) {
                  if (++_wbCnt_66 > _wbCap_66) { throw new RangeError("dqf.orbital_song: WHILE_BOUNDED exceeded cap " + _wbCap_66); }
                  var fwP = l02Port.stepFwd([pA, pB]);
                  steps.push({ "kind": "l02_prog", "op": fwP.op });
                  pA = cleanZero(cleanZero(Math.trunc(fwP.next[0])));
                  pB = cleanZero(cleanZero(Math.trunc(fwP.next[1])));
                  pg += 1;
                }
              }
            }
            if (((rA === 0) && (rB === 0))) {
              rA = 7;
              rB = 5;
              steps.push({ "kind": "add_riff", "dA": 7, "dB": 5 });
            } else if ((Math.abs(rA) === Math.abs(rB))) {
              var dTie = ((rA >= 0) ? 2 : (-2));
              rA = cleanZero((rA + dTie));
              steps.push({ "kind": "add_riff", "dA": dTie, "dB": 0 });
            }
            if (((pA === 0) && (pB === 0))) {
              pA = (-27);
              pB = (-17);
              steps.push({ "kind": "add_prog", "dA": (-27), "dB": (-17) });
            }
            return { "riffSeed": [rA, rB], "progSeed": [pA, pB], "receipt": { "steps": steps } };
          }
          function unfoldMotifSeedReceipt(foldedRes) {
            /* @dqf:L8206 [= MESH] */
            var f = (foldedRes || {});
            var rA = cleanZero(cleanZero(Math.trunc(((f.riffSeed && f.riffSeed[0]) || 0))));
            var rB = cleanZero(cleanZero(Math.trunc(((f.riffSeed && f.riffSeed[1]) || 0))));
            var pA = cleanZero(cleanZero(Math.trunc(((f.progSeed && f.progSeed[0]) || 0))));
            var pB = cleanZero(cleanZero(Math.trunc(((f.progSeed && f.progSeed[1]) || 0))));
            var steps = ((f.receipt && Array.isArray(f.receipt.steps)) ? f.receipt.steps : []);
            for (var i = (steps.length - 1); i >= 0; i--) {
              var stp = steps[i];
              if ((stp.kind === "add_riff")) {
                rA = cleanZero((rA - cleanZero(Math.trunc((stp.dA || 0)))));
                rB = cleanZero((rB - cleanZero(Math.trunc((stp.dB || 0)))));
              } else if ((stp.kind === "add_prog")) {
                pA = cleanZero((pA - cleanZero(Math.trunc((stp.dA || 0)))));
                pB = cleanZero((pB - cleanZero(Math.trunc((stp.dB || 0)))));
              } else if ((stp.kind === "l02_riff")) {
                var rvR = l02Port.stepRev(stp.op, [rA, rB]);
                rA = cleanZero(cleanZero(Math.trunc(rvR.prev[0])));
                rB = cleanZero(cleanZero(Math.trunc(rvR.prev[1])));
              } else if ((stp.kind === "l02_prog")) {
                var rvP = l02Port.stepRev(stp.op, [pA, pB]);
                pA = cleanZero(cleanZero(Math.trunc(rvP.prev[0])));
                pB = cleanZero(cleanZero(Math.trunc(rvP.prev[1])));
              }
            }
            return { "baseRiff": [rA, rB], "baseProg": [pA, pB] };
          }
          function verifyCompiledBrick() {
            if (!(DQF.deepEq(SONG_FORMS_14, macroPort.ops.MACRO_FORMS_14))) return false;
            var plan = compileOrbitalSongPlan({ "songIds": ["pell_aksak", "galois_mirror"], "durationSec": 15, "bridgeMode": "l01_unity", "useLrad": true });
            var bSum = (((plan.mvtBudgets[0] + plan.mvtBudgets[1]) + plan.mvtBudgets[2]) + plan.mvtBudgets[3]);
            if (!((!((bSum !== plan.targetPulses) || (plan.phrases.length < 4))))) return false;
            var seedsFromObj = decodeSongPhraseSeeds(plan);
            var seedsFromZ12 = decodeSongPhraseSeeds(plan.z12Packet);
            if (!((!((seedsFromObj.length !== plan.phrases.length) || (seedsFromZ12.length !== plan.phrases.length))))) return false;
            for (var i = 0; i < seedsFromObj.length; i++) {
              if (!((!((seedsFromObj[i][0] !== seedsFromZ12[i][0]) || (seedsFromObj[i][1] !== seedsFromZ12[i][1]))))) return false;
            }
            if (!((!((plan.z12Packet.indexOf("(2,-1)\\") < 0) || (plan.z12Packet.indexOf("\\ $ (0,0)") < 0))))) return false;
            var hasAlpha = hasAsciiAlphaOrb(plan.z12Packet);
            if (!((!(hasAlpha || (plan.events.length <= plan.phrases.length))))) return false;
            var gCode = genrePort.ops.encodeCartridge29(genrePort.ops.GENRE_LIBRARY_9[0]);
            var g12Code = genrePort.ops.encodeCartridge29({ "scaleMask18": 36001, "voicingMode": 1, "ampProfile": 7, "drumGroove": 6, "flairLevel": 2 });
            var g7Code = genrePort.ops.encodeCartridge29({ "scaleMask18": 36001, "voicingMode": 1, "ampProfile": 6, "drumGroove": 3, "flairLevel": 2 });
            var formCases = [{ "dur": 15, "bpm": 40, "code": gCode, "bLen": 8 }, { "dur": 30, "bpm": 118, "code": gCode, "bLen": 8 }, { "dur": 180, "bpm": 136, "code": g12Code, "bLen": 12 }, { "dur": 180, "bpm": 132, "code": g7Code, "bLen": 7 }];
            for (var fi = 0; fi < SONG_FORMS_8.length; fi++) {
              var fId = SONG_FORMS_8[fi].id;
              for (var ci = 0; ci < formCases.length; ci++) {
                var fc = formCases[ci];
                var fp = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "songForm": fId, "genreCode29": fc.code, "wxCode12": 36864, "durationSec": fc.dur, "bpmOverride": fc.bpm });
                var fSum = 0;
                for (var bi = 0; bi < fp.mvtBoundaries.length; bi++) {
                  var sp = (fp.mvtBoundaries[bi].endPulse - fp.mvtBoundaries[bi].startPulse);
                  if (!((!((sp < fc.bLen) || ((sp % fc.bLen) !== 0))))) return false;
                  fSum += sp;
                }
                if (!((!((fSum !== fp.targetPulses) || hasAsciiAlphaOrb(fp.z12Packet))))) return false;
              }
            }
            var bluesCode = genrePort.ops.encodeCartridge29(genrePort.ops.getGenreById("chicago_blues"));
            var bluesPlan = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "songForm": "blues_12bar", "genreCode29": bluesCode, "durationSec": 60, "bpmOverride": 112 });
            var has12BarChorus = false;
            for (var bl = 0; bl < bluesPlan.mvtBoundaries.length; bl++) {
              if (((bluesPlan.mvtBoundaries[bl].endPulse - bluesPlan.mvtBoundaries[bl].startPulse) === 96)) {
                has12BarChorus = true;
              }
            }
            if (!((!(!has12BarChorus)))) return false;
            var minCh = { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] };
            var badMaj3 = guardBassPitchTenths(918, 735, minCh);
            var badB6 = guardBassPitchTenths(1176, 735, minCh);
            var goodMin3 = guardBassPitchTenths(882, 735, minCh);
            if (!((!(((badMaj3 === 918) || (badB6 === 1176)) || (goodMin3 !== 882))))) return false;
            var meterCases = [{ "ts": "3_4", "bLen": 6 }, { "ts": "6_8", "bLen": 6 }, { "ts": "7_8", "bLen": 7 }, { "ts": "5_4", "bLen": 10 }, { "ts": "12_8", "bLen": 12 }];
            for (var mc = 0; mc < meterCases.length; mc++) {
              var mp = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "genreCode29": gCode, "wxCode12": 36864, "timeSig": meterCases[mc].ts, "durationSec": 30, "bpmOverride": 124 });
              if (!((!((mp.barLen !== meterCases[mc].bLen) || hasAsciiAlphaOrb(mp.z12Packet))))) return false;
              var mSumChk = 0;
              for (var mb = 0; mb < mp.mvtBoundaries.length; mb++) {
                var mSpan = (mp.mvtBoundaries[mb].endPulse - mp.mvtBoundaries[mb].startPulse);
                if (!((!((mSpan < meterCases[mc].bLen) || ((mSpan % meterCases[mc].bLen) !== 0))))) return false;
                mSumChk += mSpan;
              }
              if (!((!(mSumChk !== mp.targetPulses)))) return false;
            }
            var longPlan = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "genreCode29": gCode, "wxCode12": 36864, "durationSec": 300, "bpmOverride": 800 });
            var longSum = 0;
            for (var lb = 0; lb < longPlan.mvtBoundaries.length; lb++) {
              var lsp = (longPlan.mvtBoundaries[lb].endPulse - longPlan.mvtBoundaries[lb].startPulse);
              if (!((!((lsp % 8) !== 0)))) return false;
              longSum += lsp;
            }
            if (!((!((((longSum !== longPlan.targetPulses) || (longPlan.bpm !== 800)) || (longPlan.pulseMs !== 37)) || hasAsciiAlphaOrb(longPlan.z12Packet))))) return false;
            var cxTestPlan = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "genreCode29": gCode, "customProgCode16": progPort.ops.encodeCustomProg16([13, 5, 9, 0]), "durationSec": 30 });
            if (!((!(((!cxTestPlan) || (cxTestPlan.phrases.length < 4)) || (cxTestPlan.phrases[0].chordRoman.indexOf("bVI") < 0))))) return false;
            var checkGenres = [genrePort.ops.GENRE_LIBRARY_9[0], genrePort.ops.getGenreById("pumpkins_dream"), genrePort.ops.getGenreById("apc_duplex12")];
            for (var cgi = 0; cgi < checkGenres.length; cgi++) {
              var cgCode = genrePort.ops.encodeCartridge29(checkGenres[cgi]);
              var cgPlan = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "genreId": checkGenres[cgi].id, "genreCode29": cgCode, "wxCode12": 36864, "durationSec": 30 });
              if (!((!((!Array.isArray(cgPlan.bandOrbit)) || (cgPlan.bandOrbit.length !== cgPlan.phrases.length))))) return false;
              var hasUnisonOutro = false;
              for (var bo = 0; bo < cgPlan.bandOrbit.length; bo++) {
                if ((cgPlan.bandOrbit[bo].outroStage === "unison_ritard_stabs")) {
                  hasUnisonOutro = true;
                }
              }
              if (!((!(!hasUnisonOutro)))) return false;
              for (var ce = 0; ce < cgPlan.events.length; ce++) {
                var cev = cgPlan.events[ce];
                if (((cev.kind === "chord_pad") && cev.chordStage)) {
                  var rkStr = ((cev.chordStage.rootNum + ":") + cev.chordStage.rootDen);
                  if (!((!((((rkStr === "11:8") || (rkStr === "13:8")) || (rkStr === "12:7")) || (rkStr === "10:7"))))) return false;
                  var civs = (cev.chordStage.intervals || []);
                  var ccList = [];
                  for (var cvi = 0; cvi < civs.length; cvi++) {
                    var cf0 = mPort.ops.foldOctaveRatio((cev.chordStage.rootNum * civs[cvi][0]), (cev.chordStage.rootDen * civs[cvi][1]));
                    ccList.push(mPort.ops.centsTenthsFromRatio(cf0[0], cf0[1]));
                  }
                  for (var ca = 0; ca < ccList.length; ca++) {
                    for (var cb = (ca + 1); cb < ccList.length; cb++) {
                      var cd = Math.min(Math.abs((ccList[ca] - ccList[cb])), (12000 - Math.abs((ccList[ca] - ccList[cb]))));
                      if (!((!((cd >= 160) && (cd <= 1400))))) return false;
                    }
                  }
                } else if (((cev.kind === "riff_note") && cev.chordStage)) {
                  var rCh = cev.chordStage;
                  var rIvs = (rCh.intervals || [[1, 1], [5, 4], [3, 2]]);
                  var rFold = mPort.ops.resolveMelodicRatioWithGravity(cev.ratio, rCh, (cev.relPulse || 0), (cev.durPulses || 1), Boolean(cev.palm));
                  var rCents = mPort.ops.centsTenthsFromRatio(rFold[0], rFold[1]);
                  var hRelChk = (cev.harmonyRatio ? mPort.ops.resolveHarmonyRatioWithGravity(rFold, cev.harmonyRatio, rCh) : null);
                  var hCentsChk = (hRelChk ? mPort.ops.centsTenthsFromRatio((rFold[0] * hRelChk[0]), (rFold[1] * hRelChk[1])) : (-1));
                  for (var ri = 0; ri < rIvs.length; ri++) {
                    var rcf = mPort.ops.foldOctaveRatio((rCh.rootNum * rIvs[ri][0]), (rCh.rootDen * rIvs[ri][1]));
                    var rcc = mPort.ops.centsTenthsFromRatio(rcf[0], rcf[1]);
                    var dl = Math.min(Math.abs((rCents - rcc)), (12000 - Math.abs((rCents - rcc))));
                    if (!((!((dl >= 160) && (dl <= 890))))) return false;
                    if ((hCentsChk >= 0)) {
                      var dh = Math.min(Math.abs((hCentsChk - rcc)), (12000 - Math.abs((hCentsChk - rcc))));
                      if (!((!((dh >= 160) && (dh <= 1380))))) return false;
                    }
                  }
                }
              }
            }
            var leadDecayProbe = mPort.ops.renderVoicesInt24([2940], 1400, "dqf_dist", 7800, 0, { "distCode": distPort.ops.encodeDist13(distPort.ops.DISTORTION_PRESETS_6[0]), "velQ10": 920 });
            var earlyAbsSum = 0;
            var lateAbsSum = 0;
            var earlyDiffSum = 0;
            var midAbsSum = 0;
            var midDiffSum = 0;
            for (var ds = 480; ds < 3600; ds++) {
              earlyAbsSum += Math.abs(leadDecayProbe.pcmL[ds]);
              earlyDiffSum += Math.abs((leadDecayProbe.pcmL[ds] - leadDecayProbe.pcmL[(ds - 1)]));
            }
            for (var ms2 = 16000; ms2 < 24000; ms2++) {
              midAbsSum += Math.abs(leadDecayProbe.pcmL[ms2]);
              midDiffSum += Math.abs((leadDecayProbe.pcmL[ms2] - leadDecayProbe.pcmL[(ms2 - 1)]));
            }
            for (var dl2 = 52000; dl2 < 61600; dl2++) {
              lateAbsSum += Math.abs(leadDecayProbe.pcmL[dl2]);
            }
            if (!((!(((earlyAbsSum <= 0) || (midAbsSum <= 0)) || ((lateAbsSum * 100) >= (earlyAbsSum * 55)))))) return false;
            var earlyBrightnessBps = truncDivV3((earlyDiffSum * 10000), earlyAbsSum);
            var midBrightnessBps = truncDivV3((midDiffSum * 10000), midAbsSum);
            if (!((!((midBrightnessBps >= earlyBrightnessBps) || (leadDecayProbe.pcmL[3600] !== leadDecayProbe.pcmR[3600]))))) return false;
            var introGridPlan = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "genreCode29": gCode, "wxCode12": 36864, "durationSec": 45, "generatorSeedU32": 1513922103 });
            for (var igi = 0; igi < introGridPlan.events.length; igi++) {
              var igEv = introGridPlan.events[igi];
              if ((igEv.kind === "chord_pad")) {
                if (!((!((((igEv.secKind === "intro") && (!igEv.loud)) && Array.isArray(igEv.chugRiserSteps)) && (igEv.chugRiserSteps.length > 0))))) return false;
                if (!((!((((igEv.secKind === "verse1") || (igEv.secKind === "verse2")) && (!igEv.loud)) && ((((igEv.stemMask4 === undefined) ? 15 : igEv.stemMask4) & 2) === 0))))) return false;
              }
            }
            for (var igp = 0; igp < introGridPlan.phrases.length; igp++) {
              var igPh = introGridPlan.phrases[igp];
              if ((igPh && (!igPh.stopTimeDrop))) {
                var hasCh1Bar = false;
                for (var ige = 0; ige < introGridPlan.events.length; ige++) {
                  var cev1 = introGridPlan.events[ige];
                  if (((((cev1.kind === "riff_note") || (cev1.kind === "lead")) && (!cev1.overdubChannel)) && (cev1.role !== "verse_g2_dyad_answer"))) {
                    if (((cev1.pulse >= igPh.startPulse) && (cev1.pulse < (igPh.startPulse + igPh.pulses)))) {
                      hasCh1Bar = true;
                      break;
                    }
                  }
                }
                if (!(hasCh1Bar)) return false;
              }
            }
            var verifySharedVb = createVoiceBank();
            var v2RingPlan = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "genreId": "grunge_seattle", "genreCode29": gCode, "wxCode12": 36864, "songForm": "quiet_loud", "durationSec": 4, "bpmOverride": 800 });
            var v1LeadOnly = renderSongPlanInt24(v2RingPlan, { "tonicHz": 147, "distCode": 7162, "ampVoicing": 1, "fxCode": 8320, "lead": true, "chords": false, "bass": false, "drum": false, "_rawPreBus": true, "_onlyStem": "lead", "_voiceBank": verifySharedVb });
            var v2PSmp = cleanZero(Math.trunc(((SAMPLE_RATE * v2RingPlan.pulseMs)) / 1000));
            var checkedV1LeadBar = false;
            var checkedChorusLeadBody = false;
            for (var v1i = 0; v1i < v2RingPlan.phrases.length; v1i++) {
              var v1Ph = v2RingPlan.phrases[v1i];
              if ((((v1Ph && (v1Ph.secKind === "verse1")) && (!v1Ph.stopTimeDrop)) && (!checkedV1LeadBar))) {
                var ls0 = (v1Ph.startPulse * v2PSmp);
                var ls1 = Math.min(v1LeadOnly.pcmL.length, ((v1Ph.startPulse + v1Ph.pulses) * v2PSmp));
                var v1LeadPeak = 0;
                for (var ls = ls0; ls < ls1; ls++) {
                  var lMag = Math.max(Math.abs(v1LeadOnly.pcmL[ls]), Math.abs(v1LeadOnly.pcmR[ls]));
                  if ((lMag > v1LeadPeak)) {
                    v1LeadPeak = lMag;
                  }
                }
                if (!((v1LeadPeak >= 250000))) return false;
                checkedV1LeadBar = true;
              }
              if ((((v1Ph && v1Ph.loud) && (v1Ph.secKind === "chorus1")) && (!checkedChorusLeadBody))) {
                var cs0 = (v1Ph.startPulse * v2PSmp);
                var cs1 = Math.min(v1LeadOnly.pcmR.length, ((v1Ph.startPulse + v1Ph.pulses) * v2PSmp));
                var chLeadTel = raPort.ops.measureTapTelemetryInt24(v1LeadOnly.pcmR.subarray(cs0, cs1));
                if (!((((chLeadTel.bandBps4[0] + chLeadTel.bandBps4[1]) >= 3800) && (chLeadTel.bandBps4[3] >= 500)))) return false;
                checkedChorusLeadBody = true;
              }
            }
            if (!((checkedV1LeadBar && checkedChorusLeadBody))) return false;
            var v2ChOnly = renderSongPlanInt24(v2RingPlan, { "tonicHz": 147, "distCode": 6762, "fxCode": 9013, "lead": false, "chords": true, "bass": false, "drum": false, "_rawPreBus": true, "_onlyStem": "chords", "_voiceBank": verifySharedVb });
            var v2PSmp = cleanZero(Math.trunc(((SAMPLE_RATE * v2RingPlan.pulseMs)) / 1000));
            var checkedV2Bar = false;
            for (var v2i = 0; v2i < v2RingPlan.phrases.length; v2i++) {
              var v2Ph = v2RingPlan.phrases[v2i];
              if ((((v2Ph && (v2Ph.secKind === "verse2")) && (!v2Ph.isFillBar)) && (!v2Ph.stopTimeDrop))) {
                var vs0 = (v2Ph.startPulse * v2PSmp);
                var vs1 = Math.min(v2ChOnly.pcmL.length, ((v2Ph.startPulse + v2Ph.pulses) * v2PSmp));
                var lateSum = 0;
                var lateCnt = 0;
                for (var vs = vs0; vs < vs1; vs++) {
                  var inPulse = ((vs - vs0) % v2PSmp);
                  if (((inPulse > cleanZero(Math.trunc(((v2PSmp * 55)) / 100))) && (inPulse < cleanZero(Math.trunc(((v2PSmp * 92)) / 100))))) {
                    lateSum += Math.max(Math.abs(v2ChOnly.pcmL[vs]), Math.abs(v2ChOnly.pcmR[vs]));
                    lateCnt += 1;
                  }
                }
                if (!((!((lateCnt > 0) && (truncDivV3(lateSum, lateCnt) < 220000))))) return false;
                checkedV2Bar = true;
                break;
              }
            }
            if (!((!(!checkedV2Bar)))) return false;
            var dotAccBassPlan = { "bpm": 118, "pulseMs": 254, "totalPulses": 8, "timeSig": "4_4", "useCyclicRiff": true, "phrases": [{ "idx": 1, "secKind": "verse2", "loud": false, "pulses": 8, "startPulse": 0, "stemMask4": 15, "stemMask8": 255, "l02AccentMask": 21, "l02ChugMask": 0, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }], "events": [{ "kind": "chord_pad", "secKind": "verse2", "loud": false, "stemMask4": 15, "stemMask8": 255, "phraseIdx": 0, "pulse": 0, "durPulses": 8, "l02AccentMask": 21, "l02ChugMask": 0, "dottedBounceMask": 2, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } }] };
            var dotAccBassOut = renderSongPlanInt24(dotAccBassPlan, { "tonicHz": 147, "genreId": "grunge_seattle", "lead": false, "chords": false, "bass": true, "drum": false, "_rawPreBus": true, "_onlyStem": "bass", "_voiceBank": verifySharedVb });
            for (var dbWin = 0; dbWin < 19; dbWin++) {
              var dbW0 = (dbWin * 4800);
              var dbW1 = Math.min(dotAccBassOut.pcmL.length, (dbW0 + 4800));
              var dbPeak = 0;
              for (var dbs = dbW0; dbs < dbW1; dbs++) {
                var bAbs = Math.abs(dotAccBassOut.pcmL[dbs]);
                if ((bAbs > dbPeak)) {
                  dbPeak = bAbs;
                }
              }
              if (!((dbPeak >= 180000))) return false;
            }
            if (((getVocalHarmonicsOps() && getFullBandKitOps()) && getAcousticUnpluggedOps())) {
              var hxVerifyOps = getHarmonySoloOps();
              var hxVerifyCode = (hxVerifyOps ? hxVerifyOps.encodeHx12(hxVerifyOps.HX_PRESETS_6[0].spec) : 0);
              var lvVerifyOps = getLeadVocalOps();
              var lvVerifyCode = (lvVerifyOps ? lvVerifyOps.encodeLv12(lvVerifyOps.LV_PRESETS_6[1].spec) : 0);
              var bus8Plan = compileOrbitalSongPlan({ "songIds": ["grunge_seattle_anthem"], "genreId": "grunge_seattle", "genreCode29": gCode, "wxCode12": 36864, "hxCode12": hxVerifyCode, "lvCode12": lvVerifyCode, "durationSec": 4, "bpmOverride": 800 });
              var bus8Opts = { "kxCode12": 52219, "lxCode12": 35395, "yxCode12": 54545, "zxCode12": 59573, "hxCode12": hxVerifyCode, "lvCode12": lvVerifyCode, "tonicHz": 147, "gainBps": 7800, "gtr2MixPct": 115, "harmMixPct": 95, "leadVoxMixPct": 100, "backupVoxMixPct": 110 };
              var bus8Direct = renderSongPlanInt24(bus8Plan, { "kxCode12": 52219, "lxCode12": 35395, "yxCode12": 54545, "zxCode12": 59573, "hxCode12": hxVerifyCode, "lvCode12": lvVerifyCode, "tonicHz": 147, "gainBps": 7800, "gtr2MixPct": 115, "harmMixPct": 95, "leadVoxMixPct": 100, "backupVoxMixPct": 110, "_voiceBank": verifySharedVb });
              var bus8Cache = createStemCache();
              bus8Cache.voiceBank = verifySharedVb;
              var bus8Cached = renderSongPlanWithStemCacheInt24(bus8Plan, bus8Opts, bus8Cache);
              if (!((!((((((!bus8Direct) || (bus8Direct.peak <= 0)) || (!Array.isArray(bus8Cache.gtr2Slabs))) || (bus8Cache.gtr2Slabs.length < 1)) || (!Array.isArray(bus8Cache.backupVoxSlabs))) || (bus8Cache.backupVoxSlabs.length < 1))))) return false;
              if (!((!(hxVerifyOps && (((!Array.isArray(bus8Cache.harmSlabs)) || (bus8Cache.harmSlabs.length < 1)) || (!bus8Plan.occupancyGrid)))))) return false;
              if (!((!(lvVerifyOps && ((((!Array.isArray(bus8Cache.leadVoxSlabs)) || (bus8Cache.leadVoxSlabs.length < 1)) || (!bus8Plan.leadVocalPlan)) || (!bus8Plan.leadVocalPlan.active)))))) return false;
              if (!((!(bus8Direct.pcmL.length !== bus8Cached.pcmL.length)))) return false;
              for (var b8s = 0; b8s < bus8Direct.pcmL.length; b8s += 37) {
                if (!((!((bus8Direct.pcmL[b8s] !== bus8Cached.pcmL[b8s]) || (bus8Direct.pcmR[b8s] !== bus8Cached.pcmR[b8s]))))) return false;
              }
              var bus8Trimmed = renderSongPlanWithStemCacheInt24(bus8Plan, { "kxCode12": 52219, "lxCode12": 35395, "yxCode12": 54545, "zxCode12": 59573, "hxCode12": hxVerifyCode, "lvCode12": lvVerifyCode, "tonicHz": 147, "gainBps": 7800, "gtr2MixPct": 115, "harmMixPct": 95, "leadVoxMixPct": 100, "backupVoxMixPct": 75 }, bus8Cache);
              if (!((!((((!bus8Trimmed.cacheHit) || (bus8Trimmed.stemsRebuilt !== 0)) || (bus8Trimmed.overdubSlabsRebuilt !== 0)) || (bus8Trimmed.peak <= 0))))) return false;
              bus8Cache.unityDeckReady = true;
              bus8Cache.refBodyPeak = 2400000;
              var liveBusChk = fxPort.ops.createLiveBusState(2400000);
              var slLive1 = stepLive8StemSlabInt24(bus8Cache, liveBusChk, 0, 2400, { "leadMixPct": 100, "keysMixPct": 100, "bassMixPct": 100, "drumMixPct": 100, "gtr2MixPct": 100, "harmMixPct": 100, "leadVoxMixPct": 100, "backupVoxMixPct": 100, "roomWetBps": 1450, "busCompMode": 2, "gainBps": 7800 });
              var slLive2 = stepLive8StemSlabInt24(bus8Cache, liveBusChk, 2400, 2400, { "soloStem": "bass", "bassMixPct": 125, "roomWetBps": 950, "busCompMode": 2, "gainBps": 7800 });
              if (!((!((((slLive1.frames !== 2400) || (slLive2.frames !== 2400)) || (slLive1.peak >= INT24_MAX)) || (slLive2.peak >= INT24_MAX))))) return false;
              var stems8 = extract8StemsInt24(bus8Plan, bus8Opts, bus8Cache, 24000);
              if (!((!((((((!Array.isArray(stems8)) || (stems8.length !== 8)) || (stems8[0].frames !== 24000)) || (stems8[3].frames !== 24000)) || (!stems8[1].active)) || (!stems8[3].active))))) return false;
              var voxSolo = renderSongPlanWithStemCacheInt24(bus8Plan, { "kxCode12": 52219, "lxCode12": 35395, "yxCode12": 54545, "zxCode12": 59573, "hxCode12": hxVerifyCode, "lvCode12": lvVerifyCode, "tonicHz": 147, "gainBps": 7800, "lead": false, "chords": false, "bass": false, "drum": false, "gtr2": false, "harm": false, "leadvox": false, "backupvox": true, "soloActive": true }, bus8Cache);
              if (!((!(((!voxSolo) || (voxSolo.peak <= 0)) || (voxSolo.overdubSlabsRebuilt !== 1))))) return false;
              var sharedWinVb = bus8Cache.voiceBank;
              var winA = renderLiveBarWindowDeck(bus8Plan, bus8Opts, 0, 2, 2400000, sharedWinVb, false);
              var drumsAfterWinA = Object.keys(sharedWinVb.drumCache).length;
              var winB = renderLiveBarWindowDeck(bus8Plan, bus8Opts, 2, 4, 2400000, sharedWinVb, true);
              if (!((((winA && winB) && (winA.waveThumb !== null)) && (winB.waveThumb === null)))) return false;
              if (!(((winA.cache.voiceBank === sharedWinVb) && (winB.cache.voiceBank === sharedWinVb)))) return false;
              if (!(((((drumsAfterWinA >= 2) && (Object.keys(sharedWinVb.yxSegCache).length >= 1)) && (winB.startBar === 2)) && (winB.windowStartSample === (winA.windowStartSample + winA.windowCoreFrames))))) return false;
              if (!(((Math.abs(winA.cache.bassL[(winA.windowCoreFrames - 1)]) <= 64) && (Math.abs(winA.cache.bassR[(winA.windowCoreFrames - 1)]) <= 64)))) return false;
            }
            var fadeProbeIn = new Int32Array(1200);
            for (var fpI = 0; fpI < 1200; fpI++) {
              fadeProbeIn[fpI] = 4800000;
            }
            var fadeProbeOut = buildFinaleLetRingSegInt24({ "pcmL": fadeProbeIn, "pcmR": fadeProbeIn, "peak": 4800000 }, 250);
            if (!((((fadeProbeOut.pcmL[0] === 4800000) && (fadeProbeOut.pcmL[310] > 3000000)) && (fadeProbeOut.pcmL[1199] === 0)))) return false;
            var hotBassDuck = renderSongPlanInt24(v2RingPlan, { "tonicHz": 110, "bassMixPct": 165, "kickDuck": true, "lead": false, "chords": false, "bass": true, "drum": false, "_rawPreBus": true, "_onlyStem": "bass", "_kickStartsOverride": [800, 2600, 4400], "_voiceBank": verifySharedVb });
            var maxBassStep = 0;
            for (var bdi = 1; bdi < hotBassDuck.pcmL.length; bdi++) {
              var bdStep = Math.abs((hotBassDuck.pcmL[bdi] - hotBassDuck.pcmL[(bdi - 1)]));
              if ((bdStep > maxBassStep)) {
                maxBassStep = bdStep;
              }
            }
            if (!(((maxBassStep > 0) && (maxBassStep < 950000)))) return false;
            var badDur = false;
            try {
              compileOrbitalSongPlan({ "durationSec": (-5) });
            } catch (e1) {
              badDur = (e1 instanceof RangeError);
            }
            if (!(badDur)) return false;
            return true;
          }
          var _opsObj = {
            SONG_LIBRARY_6: SONG_LIBRARY_6,
            SONG_FORMS_14: SONG_FORMS_14,
            SONG_FORMS_8: SONG_FORMS_8,
            getSongMetaById: getSongMetaById,
            getSongFormById: getSongFormById,
            resolveAutoSongForm: resolveAutoSongForm,
            buildFormSectionsInBars: buildFormSectionsInBars,
            clampMusicalSeedZ2: clampMusicalSeedZ2,
            applyMovementAlgebraZ2: applyMovementAlgebraZ2,
            compileOrbitalSongPlan: compileOrbitalSongPlan,
            decodeSongPhraseSeeds: decodeSongPhraseSeeds,
            guardBassPitchTenths: guardBassPitchTenths,
            renderSongPlanInt24: renderSongPlanInt24,
            render4BarPreviewInt24: render4BarPreviewInt24,
            createVoiceBank: createVoiceBank,
            createStemCache: createStemCache,
            renderSongPlanWithStemCacheInt24: renderSongPlanWithStemCacheInt24,
            buildWaveformThumb1024: buildWaveformThumb1024,
            estimateSongRefBodyPeak: estimateSongRefBodyPeak,
            renderLiveBarWindowDeck: renderLiveBarWindowDeck,
            renderListenBarWindowInt24: renderListenBarWindowInt24,
            stepListenWindowSlabInt24: stepListenWindowSlabInt24,
            prepareLive8StemDeck: prepareLive8StemDeck,
            stepLive8StemSlabInt24: stepLive8StemSlabInt24,
            extract8StemsInt24: extract8StemsInt24,
            foldMotifTokensToSeeds: foldMotifTokensToSeeds,
            unfoldMotifSeedReceipt: unfoldMotifSeedReceipt
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: compileOrbitalSongPlan,
            decode: decodeSongPhraseSeeds,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_orbital_song);
    })();

    (function registerCartridgeScope_1() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.midi_ji",
        kind: "codec",
        requires: ["dqf.music_lattice", "dqf.chord_progression", "dqf.genre_cartridge", "dqf.guitar_arranger", "dqf.orbital_band_field"],
        legacyAlias: "midiJi",
        pins: { in: "midi_ji_spec", out: "u8_smf_bytes" },
        doc: {
          summary: "Zero-float 14-bit Pitch-Bend Microtonal Just Intonation Format-0 / Format-1 Multi-Track Standard MIDI File (.mid) SISO codec.",
          in: "{ bpm, ppq, format, timeSigNum, timeSigDen, notes: [{ startTick, durTicks, freqTenths, vel, track }] }",
          out: "Uint8Array Format-0 or Format-1 Multi-Track Standard MIDI File with 15 shared MPE/JI pitch-bend channels & RPN +-2 semitone bend",
          rosettaRef: ["KERNEL", "L02"],
          guards: ["Route riff_note pitches through mOps.resolveMelodicRatioWithGravity and verse arpeggios through dqf.guitar_arranger so .mid matches .wav 100% (Gate 4D)."]
        },
        datum: function () { return {"bpm": 120, "ppq": 240, "notes": [{"startTick": 0, "durTicks": 240, "freqTenths": 2640, "vel": 90}]}; },
        create: function (ports) {
          var mPort = ports["dqf.music_lattice"];
          var pPort = ports["dqf.chord_progression"];
          var gPort = ports["dqf.genre_cartridge"];
          var arrPort = ports["dqf.guitar_arranger"];
          var bandPort = ports["dqf.orbital_band_field"];
          var JI_CHANNELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15];
          var TRACK_META_8 = [{"id": 1, "name": "1. Lead Guitar 1", "program": 30}, {"id": 2, "name": "2. Rhythm Guitar L", "program": 27}, {"id": 3, "name": "3. SVT Rock Bass", "program": 34}, {"id": 4, "name": "4. Studio Drums", "program": 0}, {"id": 5, "name": "5. Guitar 2 R & Keys", "program": 29}, {"id": 6, "name": "6. Harmony & Solo", "program": 30}, {"id": 7, "name": "7. Lead Vocal", "program": 54}, {"id": 8, "name": "8. Backup Choir (LX1)", "program": 52}];
          function freqTenthsToMidiBend(freqTenthsIn) {
            /* @dqf:L8568 [= MESH] */
            var f = Math.max(80, cleanZero(Math.trunc((freqTenthsIn || 2640))));
            var num = f;
            var den = 4400;
            var oct = 0;
            var _wbCap_1 = 1048576, _wbCnt_1 = 0;
            while ((num < den)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              num = (num * 2);
              oct -= 1;
            }
            var _wbCap_2 = 1048576, _wbCnt_2 = 0;
            while ((num >= (2 * den))) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              den = (den * 2);
              oct += 1;
            }
            var inOct = mPort.ops.centsTenthsFromRatio(num, den);
            var absTenths = ((69000 + (oct * 12000)) + inOct);
            var midiNote = Math.max(0, Math.min(127, cleanZero(Math.trunc(((absTenths + ((absTenths >= 0) ? 500 : (-500)))) / 1000))));
            var remTenths = (absTenths - (midiNote * 1000));
            var bendDelta = cleanZero(Math.trunc((((remTenths * 8192) + ((remTenths >= 0) ? 1000 : (-1000)))) / 2000));
            var bend14 = Math.max(0, Math.min(16383, (8192 + bendDelta)));
            return { "midiNote": midiNote, "bend14": bend14, "centsTenths": absTenths, "remTenths": remTenths };
          }
          function midiBendToFreqTenths(midiNoteIn, bend14In) {
            /* @dqf:L8592 [= MESH] */
            var note = Math.max(0, Math.min(127, cleanZero(Math.trunc(midiNoteIn))));
            var b14 = Math.max(0, Math.min(16383, cleanZero(Math.trunc(((bend14In === undefined) ? 8192 : bend14In)))));
            var diff = (b14 - 8192);
            var remTenths = cleanZero(Math.trunc((((diff * 2000) + ((diff >= 0) ? 4096 : (-4096)))) / 8192));
            var rel = (((note * 1000) + remTenths) - 69000);
            var oct = cleanZero(Math.trunc((rel) / 12000));
            var modC = (rel - (oct * 12000));
            if ((modC < 0)) {
              modC += 12000;
              oct -= 1;
            }
            var rat = mPort.ops.ratioFromCentsTenths(modC);
            var num = (4400 * rat[0]);
            var den = rat[1];
            if ((oct > 0)) {
              for (var u = 0; u < oct; u++) {
                num = (num * 2);
              }
            } else if ((oct < 0)) {
              for (var d = 0; d < (-oct); d++) {
                den = (den * 2);
              }
            }
            return truncDivV3((num + cleanZero(Math.trunc((den) / 2))), den);
          }
          function pushVlq(arr, valIn) {
            /* @dqf:L8621 [= MESH] */
            var v = Math.max(0, cleanZero(Math.trunc(valIn)));
            var stack = [(v & 127)];
            v = cleanZero(Math.trunc((v) / 128));
            var _wbCap_3 = 1048576, _wbCnt_3 = 0;
            while ((v > 0)) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              stack.push(((v & 127) | 128));
              v = cleanZero(Math.trunc((v) / 128));
            }
            for (var i = (stack.length - 1); i >= 0; i--) {
              arr.push(stack[i]);
            }
          }
          function readVlq(u8, pos) {
            /* @dqf:L8636 [= MESH] */
            var val = 0;
            var p = pos;
            var _wbCap_4 = 1048576, _wbCnt_4 = 0;
            while ((p < u8.length)) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              var b = u8[p];
              p += 1;
              val = ((val * 128) + (b & 127));
              if (((b & 128) === 0)) {
                break;
              }
            }
            return [val, p];
          }
          function pushAsciiTrackNameMeta(trkArr, nameStr) {
            /* @dqf:L8652 [= MESH] */
            var s = String((nameStr || "DQF Track"));
            var bytes = [];
            var i = 0;
            var _wbCap_5 = 1048576, _wbCnt_5 = 0;
            while (((i < s.length) && (bytes.length < 64))) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              var cc = s.charCodeAt(i);
              bytes.push((((cc >= 32) && (cc <= 126)) ? cc : 95));
              i += 1;
            }
            trkArr.push(0, 255, 3);
            pushVlq(trkArr, bytes.length);
            for (var k = 0; k < bytes.length; k++) {
              trkArr.push(bytes[k]);
            }
          }
          function serializeMidiTrackEvents(evsIn, optPrefixBytes) {
            /* @dqf:L8670 [= MESH] */
            var evs = (evsIn.slice()).sort(function (a, b) { return ((a.tick !== b.tick) ? (a.tick - b.tick) : (a.prio - b.prio)); });
            var trk = (optPrefixBytes ? optPrefixBytes.slice() : []);
            var curTick = 0;
            for (var e = 0; e < evs.length; e++) {
              var delta = (evs[e].tick - curTick);
              curTick = evs[e].tick;
              var bs = evs[e].bytes;
              if (((bs.length === 6) && ((bs[0] & 240) === 224))) {
                pushVlq(trk, delta);
                trk.push(bs[0], bs[1], bs[2]);
                pushVlq(trk, 0);
                trk.push(bs[3], bs[4], bs[5]);
              } else if (((bs.length === 12) && ((bs[0] & 240) === 176))) {
                for (var cOff = 0; cOff < 12; cOff += 3) {
                  pushVlq(trk, ((cOff === 0) ? delta : 0));
                  trk.push(bs[cOff], bs[(cOff + 1)], bs[(cOff + 2)]);
                }
              } else {
                pushVlq(trk, delta);
                for (var k = 0; k < bs.length; k++) {
                  trk.push(bs[k]);
                }
              }
            }
            trk.push(0, 255, 47, 0);
            return trk;
          }
          function encodeMidiJi__ensureBucket(_ctx_encodeMidiJi, trkId) {
            /* @dqf:L8701 [= MESH] */
            if ((!_ctx_encodeMidiJi.trackBuckets[trkId])) {
              _ctx_encodeMidiJi.trackBuckets[trkId] = [];
              _ctx_encodeMidiJi.trackOrder.push(trkId);
            }
            return _ctx_encodeMidiJi.trackBuckets[trkId];
          }
          function encodeMidiJi(specIn) {
            /* @dqf:L8711 [= MESH] */
            if ((((specIn === null) || ((typeof (specIn)) !== "object")) || Array.isArray(specIn))) {
              throw new TypeError("dqf.midi_ji.encode: expected MIDI spec object");
            }
            if ((specIn.bpm !== undefined)) {
              assertSafeNonNegZeroInt(specIn.bpm, "dqf.midi_ji.bpm");
              if (((specIn.bpm < 40) || (specIn.bpm > 800))) {
                throw new RangeError("dqf.midi_ji.encode: bpm out of [40..800]");
              }
            }
            var _ctx_encodeMidiJi = { "trackBuckets": undefined, "trackOrder": undefined };
            var spec = (specIn || {});
            var bpm = Math.max(40, Math.min(800, cleanZero(Math.trunc((spec.bpm || 124)))));
            var ppq = Math.max(48, cleanZero(Math.trunc((spec.ppq || 240))));
            var usPerBeat = truncDivV3((60000000 + cleanZero(Math.trunc((bpm) / 2))), bpm);
            var rawNotes = (Array.isArray(spec.notes) ? spec.notes : []);
            var gmProg = ((spec.program !== undefined) ? Math.max(0, Math.min(127, cleanZero(Math.trunc(spec.program)))) : (-1));
            var hasTaggedTracks = false;
            for (var ti = 0; ti < rawNotes.length; ti++) {
              if ((rawNotes[ti] && (rawNotes[ti].track >= 1))) {
                hasTaggedTracks = true;
                break;
              }
            }
            var wantFormat1 = ((spec.format === 1) || ((spec.format !== 0) && hasTaggedTracks));
            var laneFreeAt = new Int32Array(JI_CHANNELS.length);
            var rr = 0;
            var sortedNotes = (rawNotes.slice()).sort(function (a, b) { return ((a.startTick || 0) - (b.startTick || 0)); });
            if ((!wantFormat1)) {
              var evs = [];
              for (var ci = 0; ci < JI_CHANNELS.length; ci++) {
                var ch0 = JI_CHANNELS[ci];
                if ((gmProg >= 0)) {
                  evs.push({ "tick": 0, "prio": 0, "bytes": [(192 | ch0), gmProg] });
                }
                evs.push({ "tick": 0, "prio": 0, "bytes": [(176 | ch0), 101, 0, (176 | ch0), 100, 0, (176 | ch0), 6, 2, (176 | ch0), 38, 0] });
              }
              for (var i = 0; i < sortedNotes.length; i++) {
                var n = sortedNotes[i];
                var stTick = Math.max(0, cleanZero(Math.trunc((n.startTick || 0))));
                var dur = Math.max(12, cleanZero(Math.trunc((n.durTicks || ppq))));
                var vel = Math.max(1, Math.min(127, cleanZero(Math.trunc((n.vel || 92)))));
                if (n.isDrum) {
                  var dNote = Math.max(35, Math.min(81, cleanZero(Math.trunc((n.drumNote || 38)))));
                  evs.push({ "tick": stTick, "prio": 2, "bytes": [(144 | 9), dNote, vel] });
                  evs.push({ "tick": (stTick + dur), "prio": 1, "bytes": [(128 | 9), dNote, 0] });
                  continue;
                }
                var mb = (((n.midiNote !== undefined) && (n.bend14 !== undefined)) ? { "midiNote": cleanZero(Math.trunc(n.midiNote)), "bend14": cleanZero(Math.trunc(n.bend14)) } : freqTenthsToMidiBend(n.freqTenths));
                var chosenIdx = (-1);
                for (var scan = 0; scan < JI_CHANNELS.length; scan++) {
                  var candIdx = ((rr + scan) % JI_CHANNELS.length);
                  if ((laneFreeAt[candIdx] <= stTick)) {
                    chosenIdx = candIdx;
                    break;
                  }
                }
                if ((chosenIdx < 0)) {
                  chosenIdx = (rr % JI_CHANNELS.length);
                }
                rr = ((chosenIdx + 1) % JI_CHANNELS.length);
                laneFreeAt[chosenIdx] = (stTick + dur);
                var ch = JI_CHANNELS[chosenIdx];
                var lsb = (mb.bend14 & 127);
                var msb = ((((mb.bend14) >>> 0) >>> (7)) & 127);
                evs.push({ "tick": stTick, "prio": 2, "bytes": [(224 | ch), lsb, msb, (144 | ch), mb.midiNote, vel] });
                evs.push({ "tick": (stTick + dur), "prio": 1, "bytes": [(128 | ch), mb.midiNote, 0] });
              }
              var trk0Prefix = [0, 255, 81, 3, ((((usPerBeat) >>> 0) >>> (16)) & 255), ((((usPerBeat) >>> 0) >>> (8)) & 255), (usPerBeat & 255)];
              var trk = serializeMidiTrackEvents(evs, trk0Prefix);
              var tLen = trk.length;
              var out = new Uint8Array((22 + tLen));
              var hdr = [77, 84, 104, 100, 0, 0, 0, 6, 0, 0, 0, 1, ((((ppq) >>> 0) >>> (8)) & 255), (ppq & 255), 77, 84, 114, 107, ((((tLen) >>> 0) >>> (24)) & 255), ((((tLen) >>> 0) >>> (16)) & 255), ((((tLen) >>> 0) >>> (8)) & 255), (tLen & 255)];
              for (var h = 0; h < 22; h++) {
                out[h] = hdr[h];
              }
              for (var m = 0; m < tLen; m++) {
                out[(22 + m)] = trk[m];
              }
              return out;
            }
            _ctx_encodeMidiJi.trackBuckets = Object.create(null);
            _ctx_encodeMidiJi.trackOrder = [];
            var lastChannelProg = new Int32Array(16);
            for (var cpI = 0; cpI < 16; cpI++) {
              lastChannelProg[cpI] = (-1);
            }
            for (var fnI = 0; fnI < sortedNotes.length; fnI++) {
              var fn = sortedNotes[fnI];
              var stTickF = Math.max(0, cleanZero(Math.trunc((fn.startTick || 0))));
              var durF = Math.max(12, cleanZero(Math.trunc((fn.durTicks || ppq))));
              var velF = Math.max(1, Math.min(127, cleanZero(Math.trunc((fn.vel || 92)))));
              var trkSlot = Math.max(1, Math.min(16, cleanZero(Math.trunc((fn.track || (fn.isDrum ? 4 : 1))))));
              var bucket = encodeMidiJi__ensureBucket(_ctx_encodeMidiJi, trkSlot);
              if (fn.isDrum) {
                var dNoteF = Math.max(35, Math.min(81, cleanZero(Math.trunc((fn.drumNote || 38)))));
                bucket.push({ "tick": stTickF, "prio": 2, "bytes": [(144 | 9), dNoteF, velF] });
                bucket.push({ "tick": (stTickF + durF), "prio": 1, "bytes": [(128 | 9), dNoteF, 0] });
                continue;
              }
              var mbF = (((fn.midiNote !== undefined) && (fn.bend14 !== undefined)) ? { "midiNote": cleanZero(Math.trunc(fn.midiNote)), "bend14": cleanZero(Math.trunc(fn.bend14)) } : freqTenthsToMidiBend(fn.freqTenths));
              var chosenF = (-1);
              for (var scF = 0; scF < JI_CHANNELS.length; scF++) {
                var candF = ((rr + scF) % JI_CHANNELS.length);
                if ((laneFreeAt[candF] <= stTickF)) {
                  chosenF = candF;
                  break;
                }
              }
              if ((chosenF < 0)) {
                chosenF = (rr % JI_CHANNELS.length);
              }
              rr = ((chosenF + 1) % JI_CHANNELS.length);
              laneFreeAt[chosenF] = (stTickF + durF);
              var chF = JI_CHANNELS[chosenF];
              var metaDef = (TRACK_META_8[(trkSlot - 1)] || TRACK_META_8[0]);
              var noteProg = ((fn.program !== undefined) ? Math.max(0, Math.min(127, cleanZero(Math.trunc(fn.program)))) : (((trkSlot === 1) && (gmProg >= 0)) ? gmProg : metaDef.program));
              if ((lastChannelProg[chF] !== noteProg)) {
                lastChannelProg[chF] = noteProg;
                bucket.push({ "tick": stTickF, "prio": 0, "bytes": [(192 | chF), noteProg] });
              }
              var lsbF = (mbF.bend14 & 127);
              var msbF = ((((mbF.bend14) >>> 0) >>> (7)) & 127);
              bucket.push({ "tick": stTickF, "prio": 2, "bytes": [(224 | chF), lsbF, msbF, (144 | chF), mbF.midiNote, velF] });
              bucket.push({ "tick": (stTickF + durF), "prio": 1, "bytes": [(128 | chF), mbF.midiNote, 0] });
            }
            (_ctx_encodeMidiJi.trackOrder).sort(function (a, b) { return (a - b); });
            if ((_ctx_encodeMidiJi.trackOrder.length === 0)) {
              encodeMidiJi__ensureBucket(_ctx_encodeMidiJi, 1);
            }
            var tsNum = Math.max(1, Math.min(32, cleanZero(Math.trunc((spec.timeSigNum || 4)))));
            var tsDen = Math.max(2, Math.min(16, cleanZero(Math.trunc((spec.timeSigDen || 4)))));
            var tsDenPow = ((tsDen === 16) ? 4 : ((tsDen === 8) ? 3 : ((tsDen === 2) ? 1 : 2)));
            var condTrk = [];
            pushAsciiTrackNameMeta(condTrk, (spec.title || "DQF Orbital Song Conductor"));
            condTrk.push(0, 255, 81, 3, ((((usPerBeat) >>> 0) >>> (16)) & 255), ((((usPerBeat) >>> 0) >>> (8)) & 255), (usPerBeat & 255));
            condTrk.push(0, 255, 88, 4, (tsNum & 255), (tsDenPow & 255), 24, 8);
            condTrk.push(0, 255, 47, 0);
            var mtrks = [condTrk];
            var rpnSeeded = false;
            for (var toI = 0; toI < _ctx_encodeMidiJi.trackOrder.length; toI++) {
              var tId = _ctx_encodeMidiJi.trackOrder[toI];
              var bEvs = _ctx_encodeMidiJi.trackBuckets[tId];
              var tMeta = (TRACK_META_8[(tId - 1)] || { "id": tId, "name": ("Track " + tId), "program": ((gmProg >= 0) ? gmProg : 30) });
              var pref = [];
              pushAsciiTrackNameMeta(pref, tMeta.name);
              if (((!rpnSeeded) && (tId !== 4))) {
                rpnSeeded = true;
                for (var rci = 0; rci < JI_CHANNELS.length; rci++) {
                  var rCh = JI_CHANNELS[rci];
                  bEvs.push({ "tick": 0, "prio": 0, "bytes": [(176 | rCh), 101, 0, (176 | rCh), 100, 0, (176 | rCh), 6, 2, (176 | rCh), 38, 0] });
                }
              }
              mtrks.push(serializeMidiTrackEvents(bEvs, pref));
            }
            var totalBytes = 14;
            for (var mbI = 0; mbI < mtrks.length; mbI++) {
              totalBytes += (8 + mtrks[mbI].length);
            }
            var outF1 = new Uint8Array(totalBytes);
            var nTrks = mtrks.length;
            var hdrF1 = [77, 84, 104, 100, 0, 0, 0, 6, 0, 1, ((((nTrks) >>> 0) >>> (8)) & 255), (nTrks & 255), ((((ppq) >>> 0) >>> (8)) & 255), (ppq & 255)];
            for (var hf = 0; hf < 14; hf++) {
              outF1[hf] = hdrF1[hf];
            }
            var wCursor = 14;
            for (var tkW = 0; tkW < mtrks.length; tkW++) {
              var tb = mtrks[tkW];
              var tbL = tb.length;
              outF1[wCursor] = 77;
              wCursor += 1;
              outF1[wCursor] = 84;
              wCursor += 1;
              outF1[wCursor] = 114;
              wCursor += 1;
              outF1[wCursor] = 107;
              wCursor += 1;
              outF1[wCursor] = ((((tbL) >>> 0) >>> (24)) & 255);
              wCursor += 1;
              outF1[wCursor] = ((((tbL) >>> 0) >>> (16)) & 255);
              wCursor += 1;
              outF1[wCursor] = ((((tbL) >>> 0) >>> (8)) & 255);
              wCursor += 1;
              outF1[wCursor] = (tbL & 255);
              wCursor += 1;
              for (var biW = 0; biW < tbL; biW++) {
                outF1[wCursor] = tb[biW];
                wCursor += 1;
              }
            }
            return outF1;
          }
          function decodeMidiJi(u8In) {
            /* @dqf:L8906 [= MESH] */
            if (((!(u8In instanceof Uint8Array)) && (!Array.isArray(u8In)))) {
              throw new TypeError("dqf.midi_ji.decode: expected Uint8Array or byte array");
            }
            var u8 = ((u8In instanceof Uint8Array) ? u8In : new Uint8Array(u8In));
            if ((((((u8.length < 18) || (u8[0] !== 77)) || (u8[1] !== 84)) || (u8[2] !== 104)) || (u8[3] !== 100))) {
              throw new Error("dqf.midi_ji: Invalid MThd header.");
            }
            var hdrLen = Math.max(6, ((((((((u8[4]) | 0) << (24)) | (((u8[5]) | 0) << (16))) | (((u8[6]) | 0) << (8))) | u8[7])) >>> 0));
            var formatType = ((((u8[8]) | 0) << (8)) | u8[9]);
            var numTracksHdr = Math.max(1, ((((u8[10]) | 0) << (8)) | u8[11]));
            var rawDiv = ((((u8[12]) | 0) << (8)) | u8[13]);
            var ppq = (((rawDiv & 32768) !== 0) ? Math.max(24, ((256 - (((rawDiv) >>> 0) >>> (8))) * Math.max(1, (rawDiv & 255)))) : Math.max(1, rawDiv));
            var bpm = 124;
            var hasBpm = false;
            var timeSigNum = 4;
            var timeSigDen = 4;
            var hasTimeSig = false;
            var trackNames = [];
            var notes = [];
            var chunkPos = (8 + hdrLen);
            var parsedTracks = 0;
            var _wbCap_6 = 1048576, _wbCnt_6 = 0;
            while (((chunkPos + 8) <= u8.length)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              var c0 = u8[chunkPos];
              var c1 = u8[(chunkPos + 1)];
              var c2 = u8[(chunkPos + 2)];
              var c3 = u8[(chunkPos + 3)];
              var tLen = ((((((((u8[(chunkPos + 4)]) | 0) << (24)) | (((u8[(chunkPos + 5)]) | 0) << (16))) | (((u8[(chunkPos + 6)]) | 0) << (8))) | u8[(chunkPos + 7)])) >>> 0);
              var trackStart = (chunkPos + 8);
              var endPos = Math.min(u8.length, (trackStart + tLen));
              chunkPos = (trackStart + tLen);
              if (((((c0 !== 77) || (c1 !== 84)) || (c2 !== 114)) || (c3 !== 107))) {
                continue;
              }
              var trkIdx = parsedTracks;
              parsedTracks += 1;
              var pos = trackStart;
              var curTick = 0;
              var runningStatus = 0;
              var chBend = new Int32Array(16);
              var chProgram = new Int32Array(16);
              for (var c = 0; c < 16; c++) {
                chBend[c] = 8192;
                chProgram[c] = 0;
              }
              var active = Object.create(null);
              var _wbCap_7 = 1048576, _wbCnt_7 = 0;
              while ((pos < endPos)) {
                if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                var vRes = readVlq(u8, pos);
                curTick += vRes[0];
                pos = vRes[1];
                if ((pos >= endPos)) {
                  break;
                }
                var b0 = u8[pos];
                if ((b0 === 255)) {
                  pos += 1;
                  runningStatus = 0;
                  if ((pos >= endPos)) {
                    break;
                  }
                  var metaType = u8[pos];
                  pos += 1;
                  var mLenRes = readVlq(u8, pos);
                  var mLen = mLenRes[0];
                  pos = mLenRes[1];
                  if ((((metaType === 3) && (mLen > 0)) && ((pos + mLen) <= endPos))) {
                    var tnChars = [];
                    for (var tni = 0; tni < mLen; tni++) {
                      var tc = u8[(pos + tni)];
                      if (((tc >= 32) && (tc <= 126))) {
                        tnChars.push(String.fromCharCode(tc));
                      }
                    }
                    trackNames.push(tnChars.join(""));
                  } else if ((((metaType === 81) && (mLen === 3)) && ((pos + 3) <= endPos))) {
                    var us = (((((u8[pos]) | 0) << (16)) | (((u8[(pos + 1)]) | 0) << (8))) | u8[(pos + 2)]);
                    if (((us > 0) && ((!hasBpm) || (curTick === 0)))) {
                      bpm = Math.max(40, Math.min(800, truncDivV3((60000000 + cleanZero(Math.trunc((us) / 2))), us)));
                      hasBpm = true;
                    }
                  } else if (((((metaType === 88) && (mLen >= 2)) && ((pos + 2) <= endPos)) && (!hasTimeSig))) {
                    var rawNum = u8[pos];
                    var rawDenPow = Math.min(5, u8[(pos + 1)]);
                    if (((rawNum >= 1) && (rawNum <= 32))) {
                      timeSigNum = rawNum;
                      timeSigDen = (((1) | 0) << (rawDenPow));
                      hasTimeSig = true;
                    }
                  }
                  pos += mLen;
                  continue;
                }
                if (((b0 === 240) || (b0 === 247))) {
                  pos += 1;
                  runningStatus = 0;
                  var sxRes = readVlq(u8, pos);
                  pos = (sxRes[1] + sxRes[0]);
                  continue;
                }
                var status = 0;
                if (((b0 & 128) !== 0)) {
                  status = u8[pos];
                  pos += 1;
                  runningStatus = status;
                } else if ((runningStatus !== 0)) {
                  status = runningStatus;
                } else {
                  pos += 1;
                  continue;
                }
                var hi = (status & 240);
                var chId = (status & 15);
                if ((hi === 224)) {
                  if (((pos + 2) > endPos)) {
                    break;
                  }
                  var lsb = u8[pos];
                  pos += 1;
                  var msb = u8[pos];
                  pos += 1;
                  chBend[chId] = (((((msb & 127)) | 0) << (7)) | (lsb & 127));
                } else if (((hi === 144) || (hi === 128))) {
                  if (((pos + 2) > endPos)) {
                    break;
                  }
                  var noteNum = (u8[pos] & 127);
                  pos += 1;
                  var vel = (u8[pos] & 127);
                  pos += 1;
                  var key = ((chId + ":") + noteNum);
                  if (((hi === 144) && (vel > 0))) {
                    if (active[key]) {
                      var prevObj = active[key];
                      notes.push({ "startTick": prevObj.startTick, "durTicks": Math.max(1, (curTick - prevObj.startTick)), "midiNote": prevObj.midiNote, "bend14": prevObj.bend14, "vel": prevObj.vel, "channel": prevObj.channel, "program": prevObj.program, "track": trkIdx, "isDrum": (prevObj.channel === 9), "drumNote": ((prevObj.channel === 9) ? prevObj.midiNote : 0), "freqTenths": ((prevObj.channel === 9) ? 0 : midiBendToFreqTenths(prevObj.midiNote, prevObj.bend14)) });
                    }
                    active[key] = { "startTick": curTick, "midiNote": noteNum, "vel": vel, "channel": chId, "bend14": chBend[chId], "program": chProgram[chId] };
                  } else if (active[key]) {
                    var stObj = active[key];
                    (delete (active)[key]);
                    notes.push({ "startTick": stObj.startTick, "durTicks": Math.max(1, (curTick - stObj.startTick)), "midiNote": stObj.midiNote, "bend14": stObj.bend14, "vel": stObj.vel, "channel": stObj.channel, "program": stObj.program, "track": trkIdx, "isDrum": (stObj.channel === 9), "drumNote": ((stObj.channel === 9) ? stObj.midiNote : 0), "freqTenths": ((stObj.channel === 9) ? 0 : midiBendToFreqTenths(stObj.midiNote, stObj.bend14)) });
                  }
                } else if ((hi === 192)) {
                  if (((pos + 1) > endPos)) {
                    break;
                  }
                  chProgram[chId] = (u8[pos] & 127);
                  pos += 1;
                } else if ((hi === 208)) {
                  pos += 1;
                } else if (((hi === 160) || (hi === 176))) {
                  pos += 2;
                } else {
                  pos += 1;
                }
              }
              var remKeys = Object.keys(active);
              for (var rk = 0; rk < remKeys.length; rk++) {
                var remObj = active[remKeys[rk]];
                notes.push({ "startTick": remObj.startTick, "durTicks": Math.max(1, (curTick - remObj.startTick)), "midiNote": remObj.midiNote, "bend14": remObj.bend14, "vel": remObj.vel, "channel": remObj.channel, "program": remObj.program, "track": trkIdx, "isDrum": (remObj.channel === 9), "drumNote": ((remObj.channel === 9) ? remObj.midiNote : 0), "freqTenths": ((remObj.channel === 9) ? 0 : midiBendToFreqTenths(remObj.midiNote, remObj.bend14)) });
              }
            }
            (notes).sort(function (a, b) { return ((a.startTick !== b.startTick) ? (a.startTick - b.startTick) : (a.midiNote - b.midiNote)); });
            return { "bpm": bpm, "ppq": ppq, "format": formatType, "trackCount": Math.max(parsedTracks, numTracksHdr), "timeSigNum": timeSigNum, "timeSigDen": timeSigDen, "trackNames": trackNames, "notes": notes };
          }
          function fromSongPlan(plan, tonicHz, opts) {
            /* @dqf:L9073 [= MESH] */
            var o = (opts || {});
            var playLeadM = (o.lead !== false);
            var playChordsM = (o.chords !== false);
            var playBassM = (o.bass !== false);
            var playDrumM = (o.drum !== false);
            var playGtr2M = (o.gtr2 !== false);
            var playHarmM = (o.harm !== false);
            var playLeadVoxM = (o.leadvox !== false);
            var playBackupVoxM = (o.backupvox !== false);
            var core4CntM = ((((playLeadM ? 1 : 0) + (playChordsM ? 1 : 0)) + (playBassM ? 1 : 0)) + (playDrumM ? 1 : 0));
            var explicit8M = ((((o.gtr2 !== undefined) || (o.harm !== undefined)) || (o.leadvox !== undefined)) || (o.backupvox !== undefined));
            if (((!explicit8M) && (core4CntM <= 1))) {
              playGtr2M = playChordsM;
              playHarmM = playLeadM;
              playLeadVoxM = playLeadM;
              playBackupVoxM = playChordsM;
            }
            var actCntM = ((((((((playLeadM ? 1 : 0) + (playChordsM ? 1 : 0)) + (playBassM ? 1 : 0)) + (playDrumM ? 1 : 0)) + (playGtr2M ? 1 : 0)) + (playHarmM ? 1 : 0)) + (playLeadVoxM ? 1 : 0)) + (playBackupVoxM ? 1 : 0));
            var soloActiveM = Boolean(((o.soloActive || (actCntM === 1)) || ((!explicit8M) && (core4CntM === 1))));
            var lxCodeM = (((((typeof (o.lxCode12)) === "number") && (o.lxCode12 >= 32768)) && (o.lxCode12 < 36864)) ? cleanZero(Math.trunc(o.lxCode12)) : (((((typeof (plan.lxCode12)) === "number") && (plan.lxCode12 >= 32768)) && (plan.lxCode12 < 36864)) ? cleanZero(Math.trunc(plan.lxCode12)) : 0));
            var lxActiveM = ((lxCodeM >= 32768) && ((lxCodeM & 3) > 0));
            var kxCodeM = (((((typeof (o.kxCode12)) === "number") && (o.kxCode12 >= 49152)) && (o.kxCode12 < 53248)) ? cleanZero(Math.trunc(o.kxCode12)) : (((((typeof (plan.kxCode12)) === "number") && (plan.kxCode12 >= 49152)) && (plan.kxCode12 < 53248)) ? cleanZero(Math.trunc(plan.kxCode12)) : 0));
            var kxWallM = ((kxCodeM >= 49152) && ((kxCodeM & 3) >= 1));
            var tonicT = (cleanZero(Math.trunc((tonicHz || 264))) * 10);
            var ppq = 240;
            var pulseTicks = 120;
            var notes = [];
            var prevPadV = null;
            for (var i = 0; i < plan.events.length; i++) {
              var ev = plan.events[i];
              var evMask8 = (soloActiveM ? 255 : ((ev.stemMask8 !== undefined) ? (ev.stemMask8 & 255) : ((((ev.stemMask4 === undefined) ? 15 : ev.stemMask4) & 15) | 240)));
              var evOff12M = cleanZero(Math.trunc((ev.off12 || 0)));
              var evDur12M = ((ev.dur12 !== undefined) ? cleanZero(Math.trunc(ev.dur12)) : (ev.durPulses * 12));
              var stT = ((ev.pulse * pulseTicks) + (evOff12M * 10));
              var durT = Math.max(18, ((evDur12M * 10) - 6));
              if (((ev.kind === "chord_pad") && ev.chordStage)) {
                var vl = pPort.ops.buildVoiceLedChordTenths(ev.chordStage, tonicHz, prevPadV);
                prevPadV = vl.voiceTenths;
                var isChoirRigM = (o.rigMode === "choir_lead");
                if (((playChordsM && (!isChoirRigM)) && ((evMask8 & 2) !== 0))) {
                  var useKbdMidi = (((o.rigMode === "piano_lead") || (o.rigMode === "rhodes_lead")) || (o.rigMode === "dual_piano"));
                  var midiArpEvs = (((plan.useCyclicRiff && (!ev.loud)) && (!useKbdMidi)) ? arrPort.ops.buildLetRingArpEvents({ "vlPad": vl, "durPulses": ev.durPulses, "pulseMs": (plan.pulseMs || 240), "padTailMs": 0, "tonicTenths": tonicT, "verseArpMode": ((o.verseArpMode !== undefined) ? o.verseArpMode : ((ev.verseArpMode !== undefined) ? ev.verseArpMode : (plan.verseArpMode || 0))), "genreId": plan.genreId, "usePedalDrone": Boolean(o.pedalDrone), "timeSig": plan.timeSig, "barIn8": (ev.barIn8 || 0), "bpm": plan.bpm, "chordChangesNextBar": Boolean(ev.chordChangesNextBar), "generatorSeedU32": (plan.generatorSeedU32 || 0) }) : []);
                  if ((midiArpEvs.length > 0)) {
                    for (var ma = 0; ma < midiArpEvs.length; ma++) {
                      var mae = midiArpEvs[ma];
                      var mStartT = ((stT + (mae.relPulse * pulseTicks)) + (cleanZero(Math.trunc((mae.off12 || 0))) * 10));
                      var mHold12 = ((mae.hold12 !== undefined) ? cleanZero(Math.trunc(mae.hold12)) : (mae.holdPulses * 12));
                      var mDurT = Math.max(18, ((mHold12 * 10) - 6));
                      var mVel = Math.max(48, Math.min(96, cleanZero(Math.trunc(((mae.velQ10 * 92)) / 1024))));
                      var mVoices = ((Array.isArray(mae.voicesTenths) && (mae.voicesTenths.length > 0)) ? mae.voicesTenths : [mae.freqTenths]);
                      for (var mvi = 0; mvi < mVoices.length; mvi++) {
                        notes.push({ "startTick": mStartT, "durTicks": mDurT, "freqTenths": mVoices[mvi], "vel": mVel, "track": 2 });
                      }
                    }
                  } else {
                    for (var v = 0; v < vl.voiceTenths.length; v++) {
                      notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": vl.voiceTenths[v], "vel": (ev.loud ? 78 : 66), "track": 2 });
                    }
                  }
                }
                if ((((playGtr2M && kxWallM) && ev.loud) && ((evMask8 & 16) !== 0))) {
                  var g2RootM = ((vl.bassTenths < 1050) ? (vl.bassTenths * 2) : vl.bassTenths);
                  notes.push({ "startTick": (stT + 10), "durTicks": Math.max(18, (durT - 10)), "freqTenths": g2RootM, "vel": 76, "track": 5 });
                  notes.push({ "startTick": (stT + 10), "durTicks": Math.max(18, (durT - 10)), "freqTenths": cleanZero(Math.trunc(((g2RootM * 3)) / 2)), "vel": 74, "track": 5 });
                }
                if (((playBackupVoxM && ((evMask8 & 128) !== 0)) && (isChoirRigM || (lxActiveM && ev.loud)))) {
                  for (var bvi = 0; bvi < vl.voiceTenths.length; bvi++) {
                    notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": vl.voiceTenths[bvi], "vel": (ev.loud ? 74 : 62), "track": 8 });
                  }
                }
                if ((playBassM && ((evMask8 & 4) !== 0))) {
                  var bDotM = (plan.useCyclicRiff ? cleanZero(Math.trunc((ev.dottedBounceMask || 0))) : 0);
                  if (((bDotM > 0) && (ev.durPulses >= 4))) {
                    for (var mbp = 0; mbp < ev.durPulses; mbp++) {
                      var isDotLeadM = Boolean(((((((bDotM) >>> 0) >>> (mbp)) & 1) === 1) && ((mbp + 1) < ev.durPulses)));
                      var isDotPickM = Boolean(((mbp > 0) && (((((bDotM) >>> 0) >>> ((mbp - 1))) & 1) === 1)));
                      var bTickOffM = (isDotPickM ? 60 : 0);
                      var bHold12M = (isDotLeadM ? 18 : (isDotPickM ? 6 : 12));
                      notes.push({ "startTick": ((stT + (mbp * pulseTicks)) + bTickOffM), "durTicks": Math.max(18, ((bHold12M * 10) - 6)), "freqTenths": vl.bassTenths, "vel": (isDotPickM ? 84 : 92), "track": 3 });
                    }
                  } else {
                    notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": vl.bassTenths, "vel": 90, "track": 3 });
                  }
                }
              } else if ((ev.kind === "riff_note")) {
                var isG2Midi = Boolean(((ev.role === "verse_g2_dyad_answer") || (ev.overdubChannel === 5)));
                var isHarmMidi = Boolean((ev.overdubChannel === 6));
                var isVoxMidi = Boolean((ev.overdubChannel === 7));
                var allowRiffM = (isVoxMidi ? (playLeadVoxM && ((evMask8 & 64) !== 0)) : (isHarmMidi ? (playHarmM && ((evMask8 & 32) !== 0)) : (isG2Midi ? (playGtr2M && ((evMask8 & 16) !== 0)) : (playLeadM && ((evMask8 & 1) !== 0)))));
                var allowHarmTwinM = Boolean(((((((!isG2Midi) && (!isHarmMidi)) && (!isVoxMidi)) && ev.harmonyRatio) && playHarmM) && ((evMask8 & 32) !== 0)));
                if ((allowRiffM || allowHarmTwinM)) {
                  var chR = (ev.chordStage || { "rootNum": 1, "rootDen": 1 });
                  var useParM = Boolean(ev.palm);
                  var foldR = mPort.ops.resolveMelodicRatioWithGravity(ev.ratio, chR, cleanZero(Math.trunc((ev.relPulse || 0))), (ev.durPulses || 1), useParM);
                  var rFreq = (truncDivV3((tonicT * foldR[0]), foldR[1]) * (ev.octaveMul || 1));
                  if (((!ev.palm) && (rFreq < tonicT))) {
                    rFreq = (rFreq * 2);
                  }
                  var _wbCap_8 = 1048576, _wbCnt_8 = 0;
                  while ((rFreq > (tonicT * 4))) {
                    if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
                    rFreq = cleanZero(Math.trunc((rFreq) / 2));
                  }
                  if (allowRiffM) {
                    var riffTrk = (isVoxMidi ? 7 : (isHarmMidi ? 6 : (isG2Midi ? 5 : 1)));
                    notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": rFreq, "vel": (ev.palm ? 84 : (isG2Midi ? 80 : 102)), "track": riffTrk });
                  }
                  if (allowHarmTwinM) {
                    var midiHarmRel = mPort.ops.resolveHarmonyRatioWithGravity(foldR, ev.harmonyRatio, chR);
                    if (midiHarmRel) {
                      notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": truncDivV3((rFreq * midiHarmRel[0]), midiHarmRel[1]), "vel": 82, "track": 6 });
                    }
                  }
                }
              } else if ((((ev.kind === "lv_vocal_note") && playLeadVoxM) && ((evMask8 & 64) !== 0))) {
                var lvRatM = (Array.isArray(ev.ratio) ? ev.ratio : [1, 1]);
                var voxFM = Math.max(320, truncDivV3((tonicT * Math.max(1, cleanZero(Math.trunc((lvRatM[0] || 1))))), Math.max(1, cleanZero(Math.trunc((lvRatM[1] || 1))))));
                var _wbCap_9 = 1048576, _wbCnt_9 = 0;
                while ((voxFM < 1850)) {
                  if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                  voxFM = (voxFM * 2);
                }
                var _wbCap_10 = 1048576, _wbCnt_10 = 0;
                while ((voxFM > 6200)) {
                  if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                  voxFM = cleanZero(Math.trunc((voxFM) / 2));
                }
                notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": voxFM, "vel": (ev.loud ? 98 : 88), "track": 7 });
              } else if ((((ev.kind === "hx_ear_candy") && playHarmM) && ((evMask8 & 32) !== 0))) {
                var vlCandyM = pPort.ops.buildVoiceLedChordTenths((ev.chordStage || { "rootNum": 1, "rootDen": 1, "minor": false }), tonicHz);
                var cRootM = ((vlCandyM.bassTenths < 1050) ? (vlCandyM.bassTenths * 2) : vlCandyM.bassTenths);
                if ((ev.candyKind === "bell_harm")) {
                  var bellFM = (ev.allowFifthNode ? (cleanZero(Math.trunc(((cRootM * 3)) / 2)) * 2) : (cRootM * 2));
                  var _wbCap_11 = 1048576, _wbCnt_11 = 0;
                  while ((bellFM > 11800)) {
                    if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                    bellFM = cleanZero(Math.trunc((bellFM) / 2));
                  }
                  notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": bellFM, "vel": 72, "track": 6 });
                } else {
                  notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": cRootM, "vel": 68, "track": 6 });
                  if (ev.allowFifthNode) {
                    notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": cleanZero(Math.trunc(((cRootM * 3)) / 2)), "vel": 64, "track": 6 });
                  }
                  notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": (cRootM * 2), "vel": 66, "track": 6 });
                }
              } else if (((ev.kind === "lead") && playLeadM)) {
                var ch = (ev.chordStage || { "rootNum": 1, "rootDen": 1 });
                if (((ev.pair[0] !== 0) || (ev.pair[1] !== 0))) {
                  var rInfo = mPort.ops.pairToRatioInfo(ev.pair[0], ev.pair[1]);
                  var folded = mPort.ops.foldOctaveRatio((rInfo.num * ch.rootNum), (rInfo.den * ch.rootDen));
                  var leadF = truncDivV3((tonicT * folded[0]), folded[1]);
                  if (((ev.mvt === 2) || (((ev.op >= 1) && (ev.op <= 4)) && (leadF < cleanZero(Math.trunc(((tonicT * 5)) / 4)))))) {
                    leadF = (leadF * 2);
                  }
                  var _wbCap_12 = 1048576, _wbCnt_12 = 0;
                  while ((leadF > (tonicT * 3))) {
                    if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
                    leadF = cleanZero(Math.trunc((leadF) / 2));
                  }
                  notes.push({ "startTick": stT, "durTicks": durT, "freqTenths": leadF, "vel": 98, "track": 1 });
                }
              } else if (((ev.kind === "finale") && (playChordsM || playLeadM))) {
                var finTrk = (playChordsM ? 2 : 1);
                notes.push({ "startTick": stT, "durTicks": (durT + 240), "freqTenths": tonicT, "vel": 96, "track": finTrk });
                notes.push({ "startTick": stT, "durTicks": (durT + 240), "freqTenths": cleanZero(Math.trunc(((tonicT * 3)) / 2)), "vel": 90, "track": finTrk });
                notes.push({ "startTick": stT, "durTicks": (durT + 240), "freqTenths": (tonicT * 2), "vel": 96, "track": finTrk });
              }
            }
            if (playDrumM) {
              var phCurM = 0;
              var tsM = String((plan.timeSig || "4_4"));
              var grvM = ((plan.genreCfg && ((typeof (plan.genreCfg.drumGroove)) === "number")) ? plan.genreCfg.drumGroove : 0);
              for (var dp = 0; dp < (plan.totalPulses - 4); dp++) {
                var _wbCap_13 = 1048576, _wbCnt_13 = 0;
                while ((((phCurM + 1) < plan.phrases.length) && (dp >= plan.phrases[(phCurM + 1)].startPulse))) {
                  if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("dqf.midi_ji: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                  phCurM += 1;
                }
                var actPhM = (plan.phrases[phCurM] || plan.phrases[0]);
                var dMaskM = (((soloActiveM || (!actPhM)) || (actPhM.stemMask4 === undefined)) ? 15 : (actPhM.stemMask4 & 15));
                if (((dMaskM & 8) === 0)) {
                  continue;
                }
                var dTick = (dp * pulseTicks);
                var relM = (dp - (actPhM ? actPhM.startPulse : 0));
                var isLoudM = Boolean((actPhM && actPhM.loud));
                if ((actPhM && ((actPhM.outroStage === "unison_ritard_stabs") || (actPhM.outroStage === "descending_cadence_walk")))) {
                  var mStabs = (Array.isArray(actPhM.outroStabPulses) ? actPhM.outroStabPulses : [0, 3]);
                  for (var msi = 0; msi < mStabs.length; msi++) {
                    if ((mStabs[msi] === relM)) {
                      notes.push({ "startTick": dTick, "durTicks": 90, "isDrum": true, "drumNote": 36, "vel": 104 });
                      notes.push({ "startTick": dTick, "durTicks": 90, "isDrum": true, "drumNote": 38, "vel": 108 });
                      notes.push({ "startTick": dTick, "durTicks": 90, "isDrum": true, "drumNote": 41, "vel": 96 });
                      notes.push({ "startTick": dTick, "durTicks": 180, "isDrum": true, "drumNote": 57, "vel": 102 });
                      break;
                    }
                  }
                  continue;
                }
                if ((actPhM && ((actPhM.outroStage === "riff_breakdown_choke") || (actPhM.outroStage === "syncopated_chug_tag")))) {
                  var mChk = bandPort.ops.getOutroChugChokePulses((actPhM.pulses || 8));
                  for (var mck = 0; mck < mChk.chugs.length; mck++) {
                    if ((mChk.chugs[mck] === relM)) {
                      notes.push({ "startTick": dTick, "durTicks": 60, "isDrum": true, "drumNote": 36, "vel": 102 });
                      notes.push({ "startTick": dTick, "durTicks": 45, "isDrum": true, "drumNote": 42, "vel": 82 });
                      break;
                    }
                  }
                  if ((relM === mChk.chokePulse)) {
                    notes.push({ "startTick": dTick, "durTicks": 75, "isDrum": true, "drumNote": 36, "vel": 112 });
                    notes.push({ "startTick": dTick, "durTicks": 75, "isDrum": true, "drumNote": 38, "vel": 114 });
                  }
                  continue;
                }
                if ((actPhM && (actPhM.outroStage === "quiet_clean_deconstruct"))) {
                  if ((relM === 0)) {
                    notes.push({ "startTick": dTick, "durTicks": 90, "isDrum": true, "drumNote": 36, "vel": 62 });
                    notes.push({ "startTick": dTick, "durTicks": 120, "isDrum": true, "drumNote": 51, "vel": 58 });
                  }
                  continue;
                }
                if ((actPhM && (actPhM.outroStage === "double_time_drum_flurry"))) {
                  if ((actPhM.isSectionEndBar && (relM >= Math.max(2, ((actPhM.pulses || 8) - 4))))) {
                    var mStepF = (relM - Math.max(2, ((actPhM.pulses || 8) - 4)));
                    var mTom = ((mStepF === 0) ? 48 : ((mStepF === 1) ? 45 : ((mStepF === 2) ? 41 : 38)));
                    notes.push({ "startTick": dTick, "durTicks": 75, "isDrum": true, "drumNote": 36, "vel": 98 });
                    notes.push({ "startTick": dTick, "durTicks": 75, "isDrum": true, "drumNote": mTom, "vel": 104 });
                  } else {
                    if ((((relM & 1) === 0) || (relM === 3))) {
                      notes.push({ "startTick": dTick, "durTicks": 60, "isDrum": true, "drumNote": 36, "vel": 96 });
                    }
                    if (((relM === 2) || (relM === 6))) {
                      notes.push({ "startTick": dTick, "durTicks": 60, "isDrum": true, "drumNote": 38, "vel": 106 });
                    }
                    notes.push({ "startTick": dTick, "durTicks": 90, "isDrum": true, "drumNote": 49, "vel": 88 });
                  }
                  continue;
                }
                var isSecEntryM = Boolean(((actPhM && (dp === actPhM.startPulse)) && (((actPhM.idx === 1) || (!plan.phrases[(actPhM.idx - 2)])) || (plan.phrases[(actPhM.idx - 2)].secKind !== actPhM.secKind))));
                if (((actPhM && (!actPhM.isFillBar)) && (!actPhM.stopTimeDrop))) {
                  if (Array.isArray(actPhM.doubleKickHits)) {
                    for (var mdk = 0; mdk < actPhM.doubleKickHits.length; mdk++) {
                      var dkM = actPhM.doubleKickHits[mdk];
                      if ((dkM.relPulse !== relM)) {
                        continue;
                      }
                      var dkSubT = truncDivV3((pulseTicks * Math.max(0, cleanZero(Math.trunc((dkM.subNumer || 0))))), Math.max(1, cleanZero(Math.trunc((dkM.subDenom || 1)))));
                      if ((dkSubT > 0)) {
                        notes.push({ "startTick": (dTick + dkSubT), "durTicks": 32, "isDrum": true, "drumNote": 36, "vel": Math.min(110, Math.max(54, cleanZero(Math.trunc(((dkM.velPct * 110)) / 70)))) });
                      }
                    }
                  }
                  if (Array.isArray(actPhM.tribalTomHits)) {
                    for (var mtt = 0; mtt < actPhM.tribalTomHits.length; mtt++) {
                      var ttM = actPhM.tribalTomHits[mtt];
                      if ((ttM.relPulse !== relM)) {
                        continue;
                      }
                      var ttSubT = truncDivV3((pulseTicks * Math.max(0, cleanZero(Math.trunc((ttM.subNumer || 0))))), Math.max(1, cleanZero(Math.trunc((ttM.subDenom || 1)))));
                      var gmNote = ((ttM.kind === "kick") ? 36 : ((ttM.kind === "ghost") ? 38 : ((ttM.kind === "tom_hi") ? 48 : ((ttM.kind === "tom_mid") ? 45 : 41))));
                      notes.push({ "startTick": (dTick + ttSubT), "durTicks": 30, "isDrum": true, "drumNote": gmNote, "vel": ((ttM.kind === "ghost") ? 46 : 86) });
                    }
                  }
                }
                var hasCrashM = Boolean((isSecEntryM && (isLoudM || (actPhM && (actPhM.secKind === "prechorus")))));
                var isKickM = false;
                var isSnareM = false;
                if ((!plan.useCyclicRiff)) {
                  isKickM = ((dp & 3) === 0);
                  isSnareM = ((dp & 3) === 2);
                } else if ((tsM === "6_8")) {
                  var m68 = (relM % 6);
                  isKickM = ((m68 === 0) || (isLoudM && (m68 === 5)));
                  isSnareM = (m68 === 3);
                } else if ((tsM === "3_4")) {
                  var m34 = (relM % 6);
                  isKickM = (m34 === 0);
                  isSnareM = ((m34 === 2) || (isLoudM && (m34 === 4)));
                } else if (((tsM === "7_8") || (grvM === 3))) {
                  var m78 = (relM % 7);
                  isKickM = ((m78 === 0) || (m78 === 3));
                  isSnareM = ((m78 === 2) || (m78 === 5));
                } else if ((tsM === "5_4")) {
                  var m54 = (relM % 10);
                  isKickM = (((m54 === 0) || (m54 === 3)) || (m54 === 6));
                  isSnareM = ((m54 === 4) || (m54 === 8));
                } else if (((tsM === "12_8") || (grvM === 6))) {
                  var m12 = (relM % 12);
                  isKickM = ((m12 === 0) || (m12 === 5));
                  isSnareM = ((m12 === 3) || (m12 === 9));
                } else if (((grvM === 1) || ((grvM === 7) && (!isLoudM)))) {
                  var slotH = (relM & 7);
                  isKickM = ((slotH === 0) || ((grvM === 1) ? (slotH === 3) : (slotH === 5)));
                  isSnareM = (slotH === 4);
                } else {
                  var slot8 = (relM & 7);
                  isKickM = ((grvM === 5) ? ((slot8 & 1) === 0) : (((slot8 === 0) || (slot8 === 3)) || (isLoudM && (slot8 === 5))));
                  isSnareM = ((slot8 === 2) || (slot8 === 6));
                }
                if (isKickM) {
                  notes.push({ "startTick": dTick, "durTicks": 60, "isDrum": true, "drumNote": 36, "vel": 96 });
                }
                if (isSnareM) {
                  notes.push({ "startTick": dTick, "durTicks": 60, "isDrum": true, "drumNote": 38, "vel": 98 });
                }
                if (hasCrashM) {
                  notes.push({ "startTick": dTick, "durTicks": 180, "isDrum": true, "drumNote": 49, "vel": 98 });
                } else {
                  var useRideM = Boolean((actPhM && (((((actPhM.secKind === "bridge") || (actPhM.secKind === "chorus2")) || (actPhM.secKind === "chorus3")) || (actPhM.secKind === "climax")) || (actPhM.secKind === "breakdown"))));
                  var useCrashRideM = Boolean(((isLoudM && actPhM) && ((actPhM.crashRideMode === "eighth_roar") || ((actPhM.crashRideMode === "quarter_wash") && ((relM & 1) === 0)))));
                  var useOpenHatM = Boolean(((isLoudM && (((relM & 7) === 7) || ((actPhM && (actPhM.chorusSizzleMode === "sloshy_open_hats")) && ((relM & 1) === 0)))) || ((grvM === 5) && ((relM & 1) === 1))));
                  var cymNoteM = (useCrashRideM ? 57 : (useOpenHatM ? 46 : (useRideM ? 51 : 42)));
                  notes.push({ "startTick": dTick, "durTicks": ((useOpenHatM || useCrashRideM) ? 110 : 45), "isDrum": true, "drumNote": cymNoteM, "vel": (((relM & 1) === 0) ? 78 : 64) });
                }
              }
            }
            var rigM = (o.rigMode || "genre_native");
            var gmProgram = ((rigM === "choir_lead") ? 52 : ((rigM === "rhodes_lead") ? 4 : (((rigM === "piano_lead") || (rigM === "dual_piano")) ? 0 : 30)));
            var tsRawM = String((plan.timeSig || "4_4"));
            var tsNumOut = ((tsRawM === "12_8") ? 12 : ((tsRawM === "7_8") ? 7 : ((tsRawM === "6_8") ? 6 : ((tsRawM === "5_4") ? 5 : ((tsRawM === "3_4") ? 3 : 4)))));
            var tsDenOut = ((((tsRawM === "12_8") || (tsRawM === "7_8")) || (tsRawM === "6_8")) ? 8 : 4);
            for (var dnI = 0; dnI < notes.length; dnI++) {
              if ((notes[dnI].isDrum && (!notes[dnI].track))) {
                notes[dnI].track = 4;
              }
            }
            return { "bpm": plan.bpm, "ppq": ppq, "format": ((o.format === 0) ? 0 : 1), "timeSigNum": tsNumOut, "timeSigDen": tsDenOut, "title": String((plan.title || "DQF Orbital Song")), "program": gmProgram, "notes": notes };
          }
          function verifyCompiledBrick() {
            var sample = { "bpm": 120, "ppq": 240, "notes": [{ "startTick": 0, "durTicks": 240, "freqTenths": 2640, "vel": 90 }, { "startTick": 0, "durTicks": 240, "freqTenths": 3300, "vel": 86 }, { "startTick": 0, "durTicks": 240, "freqTenths": 3960, "vel": 88 }, { "startTick": 240, "durTicks": 240, "freqTenths": 4620, "vel": 94 }] };
            var bytes = encodeMidiJi(sample);
            var dec = decodeMidiJi(bytes);
            if (!((!(((dec.bpm !== 120) || (dec.ppq !== 240)) || (dec.notes.length !== 4))))) return false;
            var exp = [2640, 3300, 3960, 4620];
            for (var i = 0; i < 4; i++) {
              if (!((!(Math.abs((dec.notes[i].freqTenths - exp[i])) > 2)))) return false;
            }
            var f1Midi = Uint8Array.from([77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, 2, 0, 120, 77, 84, 114, 107, 0, 0, 0, 19, 0, 255, 81, 3, 7, 161, 32, 0, 255, 88, 4, 7, 3, 24, 8, 0, 255, 47, 0, 77, 84, 114, 107, 0, 0, 0, 19, 0, 192, 30, 0, 144, 62, 100, 0, 69, 96, 120, 62, 0, 0, 69, 0, 0, 255, 47, 0]);
            var decF1 = decodeMidiJi(f1Midi);
            if (!((!((((decF1.format !== 1) || (decF1.trackCount !== 2)) || (decF1.timeSigNum !== 7)) || (decF1.timeSigDen !== 8))))) return false;
            if (!((!(((decF1.notes.length !== 2) || (decF1.notes[0].program !== 30)) || (decF1.notes[1].midiNote !== 69))))) return false;
            var multiSample = { "bpm": 136, "ppq": 240, "format": 1, "timeSigNum": 12, "timeSigDen": 8, "title": "DQF 8-Bus Multi-Track Test", "notes": [{ "startTick": 0, "durTicks": 240, "freqTenths": 2940, "vel": 100, "track": 1 }, { "startTick": 0, "durTicks": 240, "freqTenths": 1470, "vel": 78, "track": 2 }, { "startTick": 0, "durTicks": 240, "freqTenths": 735, "vel": 92, "track": 3 }, { "startTick": 0, "durTicks": 120, "isDrum": true, "drumNote": 36, "vel": 100, "track": 4 }, { "startTick": 0, "durTicks": 240, "freqTenths": 2205, "vel": 76, "track": 5 }, { "startTick": 0, "durTicks": 240, "freqTenths": 3675, "vel": 84, "track": 6 }, { "startTick": 0, "durTicks": 240, "freqTenths": 3528, "vel": 74, "track": 8 }] };
            var multiBytes = encodeMidiJi(multiSample);
            var decMulti = decodeMidiJi(multiBytes);
            if (!((!((((decMulti.format !== 1) || (decMulti.trackCount !== 8)) || (decMulti.timeSigNum !== 12)) || (decMulti.timeSigDen !== 8))))) return false;
            if (!((!(((decMulti.notes.length !== 7) || (!Array.isArray(decMulti.trackNames))) || (decMulti.trackNames.length !== 8))))) return false;
            var usedMelCh = Object.create(null);
            for (var mcI = 0; mcI < decMulti.notes.length; mcI++) {
              var mn = decMulti.notes[mcI];
              if (mn.isDrum) {
                if (!((!(mn.channel !== 9)))) return false;
              } else {
                if (!((!usedMelCh[mn.channel]))) return false;
                usedMelCh[mn.channel] = 1;
              }
            }
            var outroStages5 = ["riff_breakdown_choke", "syncopated_chug_tag", "unison_ritard_stabs", "quiet_clean_deconstruct", "double_time_drum_flurry"];
            var outroPhrases = [];
            for (var osI = 0; osI < outroStages5.length; osI++) {
              outroPhrases.push({ "idx": (osI + 1), "secKind": "outro", "loud": true, "pulses": 8, "startPulse": (osI * 8), "isSectionEndBar": true, "outroStage": outroStages5[osI], "stemMask8": 255, "chordStage": { "rootNum": 1, "rootDen": 1, "minor": true, "intervals": [[1, 1], [6, 5], [3, 2]] } });
            }
            var outroSpec = fromSongPlan({ "bpm": 120, "pulseMs": 125, "totalPulses": 40, "timeSig": "4_4", "useCyclicRiff": true, "title": "Outro Drum Branch Guard", "phrases": outroPhrases, "events": [] }, { "tonicHz": 147, "drum": true });
            if (!((!(((!outroSpec) || (!Array.isArray(outroSpec.notes))) || (outroSpec.notes.length < 10))))) return false;
            var badMidiBpm = false;
            try {
              encodeMidiJi({ "bpm": 10, "notes": [] });
            } catch (e1) {
              badMidiBpm = (e1 instanceof RangeError);
            }
            if (!(badMidiBpm)) return false;
            return true;
          }
          var _opsObj = {
            freqTenthsToMidiBend: freqTenthsToMidiBend,
            midiBendToFreqTenths: midiBendToFreqTenths,
            encodeMidiJi: encodeMidiJi,
            decodeMidiJi: decodeMidiJi,
            fromSongPlan: fromSongPlan
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeMidiJi,
            decode: decodeMidiJi,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_orbital_song);
    })();

    return DQF;
  }

  install_music_orbital_song._dqfInstallId = "install_music_orbital_song";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_orbital_song);
  }
  if (root && root.DQF) {
    root.DQF.install_music_orbital_song = install_music_orbital_song;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_orbital_song: install_music_orbital_song };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
