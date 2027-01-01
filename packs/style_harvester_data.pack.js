/* @dqf-generated-from src/dqf/packs/style_harvester_data.pack.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/packs/style_harvester_data.pack.dqf) */
/* ============================================================================
 * Auto-compiled 180-deg Chiral16 LZ62 Data Pack (dqf.pack.style_harvester -> wire.pack_style_harvester)
 * Bundle: 16720 B -> 11079 B (-3392 bps), BundleTag16=11670, PackTag16=36022
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfDataPack(root) {
  "use strict";

  function install_pack_pack_style_harvester(DQF) {
    var __DQF_AOT_SEAL__ = "SEAL16:0014422:1823:242:45810";
    function cleanZero(x) { return x === 0 ? 0 : x; }
    function assertU16Query(v, label) {
      if (typeof v !== "number" || !Number.isSafeInteger(v) || Object.is(v, -0) || v < 0 || v > 65535) {
        throw new RangeError(label + ": expected u16 integer in [0..65535], got " + String(v) + " (CLASS-39).");
      }
      return cleanZero(v);
    }
    var SEALED_LZ62_BUNDLE = {"v":2,"tag16":11670,"rawB":16720,"d":["chebyshev_sing","pack_shoegaze_wall","pack_blues_septimal","pack_alt_baritone","silver_tube","pack_funk_indie","pack_pnw_grunge","grunge_seattle","lush_cathedral","pack_odd_aksak","tight_modern","chicago_blues","pumpkins_dream","staind_baritone","sludge_doom_harmony","funk_alt_dynamic","siamese_swell_19","siamese_lead","quiet_loud","modal_funk_jazz","postgrunge_hook","blues_12bar","nu_hybrid_drop","post_arch","grunge_sludge","tease_slam","alt_indie90s","apc_duplex12","chorus_first","tight_slap_arena","dqf_silver_pell","dark_hammer_20","baritone_trio","Silver-Pell","grunge_odd7","Heavy Bronze Waltz","Chorus","Baritone","Drop-D","Octave","Septimal","Pocket","5/4 Quintuple","aaba_32","synth_outrun","Heavy","Clean","Post-Grunge","Op-Amp","Quiet/Loud","build_drop","pop_modern"],"t":{"STUDIO_KEYS_17":[110,117,124,132,139,147,156,165,176,185,198,208,220,234,264,297,440],"PC_TO_TONIC_HZ_12":[132,139,147,156,165,176,185,198,208,110,117,124],"MINOR_PROFILE_12":[6,1,3,5,1,4,1,5,4,2,4,2],"MAJOR_PROFILE_12":[6,1,3,1,5,4,1,5,1,4,2,3],"SEMI_TO_ROMAN_MINOR_12":[0,2,3,5,6,8,10,11,13,14,15,6],"SEMI_TO_ROMAN_MAJOR_12":[1,2,4,5,7,9,10,12,13,14,15,7],"METER_LIST_6":["4_4","6_8","7_8","3_4","5_4","12_8"],"GENRE_IDS_12":["~7","~C","~R","~D","~O","~Y","~Q","~B","~J","dqf_orbital_ji","~i","chip_arcade","~U"],"FORM_IDS_14":["~I","~P","~K","~M","~W","~E","~F","~p","~S","~N","~L","~h","~o","arcade_loop"],"NOTE_NAME_TO_PC":{"C":0,"C#":1,"DB":1,"D":2,"D#":3,"EB":3,"E":4,"F":5,"F#":6,"GB":6,"G":7,"G#":8,"AB":8,"A":9,"A#":10,"BB":10,"B":11},"ROMAN_TOKEN_MAP":{"i":0,"I":1,"bII":2,"N6":2,"ii":3,"ii°":3,"II":4,"bIII":5,"iii":6,"III":7,"iv":8,"IV":9,"#IV":10,"#IV°":10,"bV":10,"v":11,"V":12,"V7":12,"bVI":13,"vi":14,"VI":14,"bVII":15,"VII":15},"S31_SEEDS_8":[[4,3],[5,4],[6,5],[7,5],[9,4],[7,6],[11,5],[9,7]],"RAW_STYLE_PACKS_6":[{"id":"~6","$E":"90s Pacific NW Grunge & ~n","era":"1991-1996 • ~c / Eb3 • Let-Ring Verses -> 4x12 Fuzz ~a","$M":[{"id":"pnw_seattle_~I","$E":"Seattle ~n ~c","$D":"~6","$A":"~7","$C":147,"$I":118,"$B":"4_4","$6":"~I","$7":[-27,-17],"$9":2056,"$5":2381,"$8":[7,5],"$3":181,"$2":1,"$1":1,"$0":2,"$4":"~A","$F":"~T"},{"id":"pnw_phrygian_sludge","$E":"SVT Drone & Phrygian 4th Harmony","$D":"~6","$A":"~O","$C":147,"$I":98,"$B":"4_4","$6":"~E","$7":[-56,-50],"$9":3074,"$5":3842,"$8":[9,7],"$3":149,"$2":3,"$1":2,"$0":3,"$N":4,"$O":3,"$4":"~A","$G":"~V"},{"id":"pnw_halfstep_anthem","$E":"Eb3 Half-Step Arena ~a-First","$D":"~6","$A":"~7","$C":156,"$I":132,"$B":"4_4","$6":"~S","$7":[-24,-11],"$9":-1,"$5":3733,"$8":[11,8],"$3":213,"$2":2,"$1":2,"$0":2,"$4":"~0"},{"id":"pnw_acoustic_unplugged","$E":"Eb3 Acoustic-to-Tube Unplugged Ballad","$D":"~6","$A":"~Q","$C":156,"$I":94,"$B":"4_4","$6":"~W","$7":[-27,-17],"$9":2056,"$5":3733,"$8":[8,5],"$3":149,"$2":4,"$1":1,"$0":1,"$4":"~4","$F":"~T"},{"id":"pnw_dropd_syncopated_hook","$E":"~c Syncopated Stop-Time Hook","$D":"~6","$A":"~7","$C":147,"$I":126,"$B":"4_4","$6":"~K","$7":[-21,-8],"$9":2056,"$5":3925,"$8":[13,8],"$3":185,"$2":2,"$1":2,"$0":3,"$4":"~A"},{"id":"pnw_bronze_midtempo_swirl","$E":"D3 Rotary ~a -> ~j Bridge Climb","$D":"~6","$A":"~7","$C":147,"$I":112,"$B":"4_4","$6":"~P","$7":[-19,-11],"$9":3600,"$5":2381,"$8":[12,7],"$3":173,"$2":3,"$1":2,"$0":2,"$4":"~0","$F":"~T","$G":"arena_rock_18"}]},{"id":"~3","$E":"Alt-Metal, ~b & ~l","era":"1998-2007 • A2..C#3 • 2-Bar Pedal Tension & Breakdown Drops","$M":[{"id":"alt_baritone_cliff","$E":"A2 ~b Pedal -> Cliff Wall","$D":"~3","$A":"~D","$C":110,"$I":106,"$B":"4_4","$6":"~W","$7":[-45,-25],"$9":3840,"$5":2381,"$8":[10,7],"$3":165,"$2":3,"$1":1,"$0":3,"$J":2,"$4":"~0"},{"id":"alt_duplex_12_8","$E":"C#3 12/8 Duplex Polyrhythm","$D":"~3","$A":"~R","$C":139,"$I":136,"$B":"12_8","$6":"~N","$7":[-27,-17],"$9":-1,"$5":-1,"$8":[17,12],"$3":153,"$2":1,"$1":2,"$0":2,"$N":2,"$O":1,"$F":"~8"},{"id":"alt_~M","$E":"Drop-C ~k Motif -> Chug Breakdown","$D":"~3","$A":"~7","$C":132,"$I":112,"$B":"4_4","$6":"~M","$7":[-21,-8],"$9":3600,"$5":3925,"$8":[7,4],"$3":185,"$2":5,"$1":2,"$0":3,"$J":3,"$4":"~A"},{"id":"alt_postgrunge_anthem","$E":"C#3 Radio Anthem Hook & ~d Tag","$D":"~3","$A":"~7","$C":139,"$I":134,"$B":"4_4","$6":"~K","$7":[-24,-11],"$9":2056,"$5":2453,"$8":[11,7],"$3":213,"$2":1,"$1":2,"$0":2,"$J":1,"$4":"~0"},{"id":"alt_dropb_triplet_gallop","$E":"Bb2 ~b Triplet Double-Kick Gallop","$D":"~3","$A":"~D","$C":117,"$I":124,"$B":"4_4","$6":"~M","$7":[-56,-50],"$9":3840,"$5":3925,"$8":[15,11],"$3":189,"$2":5,"$1":2,"$0":3,"$J":3,"$4":"~A"},{"id":"alt_melodic_6_8_ballad","$E":"C3 6/8 ~k Arpeggio -> ~j ~a","$D":"~3","$A":"~D","$C":132,"$I":102,"$B":"6_8","$6":"~I","$7":[-27,-17],"$9":2056,"$5":2381,"$8":[9,6],"$3":153,"$2":3,"$1":1,"$0":2,"$4":"~0","$F":"~8"}]},{"id":"~1","$E":"Siamese Wall, Post-Rock & DQF ~X","era":"~m Big-Muff Sustain • 17:12 ~X Odyssey • Add9 Cathedral","$M":[{"id":"~U_odyssey","$E":"DQF ~X Quadrature Odyssey","$D":"~1","$A":"~U","$C":147,"$I":122,"$B":"4_4","$6":"~N","$7":[-27,-17],"$9":2056,"$5":2453,"$8":[17,12],"$3":173,"$2":3,"$1":2,"$0":2,"$N":2,"$O":1,"$L":3,"$4":"~0","$F":"silver_solo","$G":"~G"},{"id":"wall_siamese_tease","$E":"Eb3 Tease -> ~m Fuzz Slam","$D":"~1","$A":"~C","$C":156,"$I":128,"$B":"4_4","$6":"~P","$7":[-19,-11],"$9":-1,"$5":2453,"$8":[14,9],"$3":213,"$2":3,"$1":2,"$0":2,"$N":2,"$O":1,"$4":"~H","$F":"~8","$G":"~G"},{"id":"wall_post_crescendo","$E":"Linear Post-Rock Crescendo Arch","$D":"~1","$A":"~C","$C":165,"$I":116,"$B":"6_8","$6":"~N","$7":[-27,-17],"$9":-1,"$5":-1,"$8":[12,7],"$3":169,"$2":1,"$1":1,"$0":1,"$L":3,"$4":"~H","$F":"~8","$G":"~G"},{"id":"wall_octavia_lead","$E":"Siamese ~m Sustain & ~l Tag","$D":"~1","$A":"~C","$C":147,"$I":138,"$B":"4_4","$6":"~K","$7":[-24,-11],"$9":-1,"$5":2381,"$8":[17,10],"$3":217,"$2":2,"$1":2,"$0":2,"$4":"~H"},{"id":"wall_dream_add9_glide","$E":"E3 Lush Add9 Glide & Phaser Cathedral","$D":"~1","$A":"~C","$C":165,"$I":108,"$B":"4_4","$6":"~I","$7":[-19,-11],"$9":2056,"$5":2453,"$8":[11,8],"$3":177,"$2":3,"$1":1,"$0":1,"$N":2,"$O":1,"$4":"~H","$F":"~8"},{"id":"wall_desert_fuzz_groove","$E":"C3 Desert ~j Stack & SVT Lock","$D":"~1","$A":"~O","$C":132,"$I":100,"$B":"4_4","$6":"~E","$7":[-45,-25],"$9":3074,"$5":3842,"$8":[13,9],"$3":157,"$2":5,"$1":2,"$0":3,"$4":"~A","$G":"~V"},{"id":"wall_tremolo_horizon","$E":"G3 12/8 Tremolo Horizon Crescendo","$D":"~1","$A":"~C","$C":198,"$I":122,"$B":"12_8","$6":"~N","$7":[-27,-17],"$9":-1,"$5":2453,"$8":[16,11],"$3":169,"$2":1,"$1":2,"$0":2,"$L":3,"$4":"~H","$F":"~8","$G":"~G"}]},{"id":"~9","$E":"Odd-Meter Aksak & Progressive Rock","era":"7/8 Aksak • ~g • 3/4 ~Z","$M":[{"id":"odd_7_8_aksak","$E":"7/8 ~c Aksak Riff (2+2+3)","$D":"~9","$A":"~Y","$C":147,"$I":122,"$B":"7_8","$6":"~P","$7":[-21,-8],"$9":-1,"$5":-1,"$8":[13,9],"$3":85,"$2":5,"$1":2,"$0":3,"$4":"~0"},{"id":"odd_5_4_prog","$E":"~g Polyrhythmic Climb","$D":"~9","$A":"~R","$C":139,"$I":126,"$B":"5_4","$6":"~N","$7":[-45,-25],"$9":-1,"$5":-1,"$8":[15,11],"$3":173,"$2":1,"$1":2,"$0":2,"$F":"~8"},{"id":"odd_3_4_bronze_waltz","$E":"3/4 ~Z","$D":"~9","$A":"~D","$C":124,"$I":134,"$B":"3_4","$6":"~I","$7":[-27,-17],"$9":-1,"$5":-1,"$8":[9,6],"$3":149,"$2":4,"$1":1,"$0":2,"$G":"~V"},{"id":"odd_7_8_clean_tap_math","$E":"E3 7/8 ~k Math-Arp -> Tube Drive","$D":"~9","$A":"~Y","$C":165,"$I":136,"$B":"7_8","$6":"~F","$7":[-19,-11],"$9":2056,"$5":2453,"$8":[17,12],"$3":91,"$2":4,"$1":2,"$0":1,"$4":"~4"},{"id":"odd_5_4_desert_march","$E":"D3 5/4 Phrygian SVT March","$D":"~9","$A":"~O","$C":147,"$I":114,"$B":"5_4","$6":"~E","$7":[-56,-50],"$9":3074,"$5":3842,"$8":[11,8],"$3":149,"$2":3,"$1":2,"$0":3,"$N":4,"$4":"~A"},{"id":"odd_6_8_hemiola_slam","$E":"C#3 6/8 Ammann Hemiola -> Arena Slam","$D":"~9","$A":"~R","$C":139,"$I":138,"$B":"6_8","$6":"~P","$7":[-24,-11],"$9":3600,"$5":3925,"$8":[14,9],"$3":169,"$2":2,"$1":2,"$0":2,"$4":"~0"}]},{"id":"~2","$E":"7-Limit Electric & Delta Blues","era":"7:4 Harmonic Seventh • 12-Bar I-IV-V7 • Class-A Tube Sag","$M":[{"id":"blues_chicago_12bar","$E":"Chicago 7-Limit 12-Bar Shuffle","$D":"~2","$A":"~B","$C":165,"$K":0,"$I":112,"$B":"12_8","$6":"~L","$7":[4,7],"$9":-1,"$5":5009,"$8":[7,4],"$3":171,"$2":2,"$1":2,"$0":1,"$H":1,"$4":"~4"},{"id":"blues_texas_boogie","$E":"Texas Double-Stop Tube Boogie","$D":"~2","$A":"~B","$C":198,"$K":0,"$I":134,"$B":"4_4","$6":"~L","$7":[4,7],"$9":-1,"$5":5009,"$8":[10,7],"$3":213,"$2":4,"$1":2,"$0":2,"$H":1,"$4":"~4"},{"id":"blues_minor_slowburn","$E":"Minor ~e Slow-Burn Blues","$D":"~2","$A":"~B","$C":147,"$K":1,"$I":86,"$B":"6_8","$6":"~L","$7":[-27,-17],"$9":2048,"$5":4736,"$8":[8,5],"$3":145,"$2":1,"$1":2,"$0":1,"$H":1,"$4":"~4"},{"id":"blues_swamp_slide_dropd","$E":"D3 Swamp Slide Drone & ~e 7:4","$D":"~2","$A":"~B","$C":147,"$K":0,"$I":96,"$B":"4_4","$6":"~L","$7":[4,7],"$9":-1,"$5":5009,"$8":[11,7],"$3":149,"$2":3,"$1":2,"$0":2,"$H":1,"$4":"~4"},{"id":"blues_soul_6_8_pocket","$E":"F3 6/8 Soul-Blues ~f & Warm Tube","$D":"~2","$A":"~B","$C":176,"$K":0,"$I":92,"$B":"6_8","$6":"~h","$7":[-17,-10],"$9":-1,"$5":3985,"$8":[9,5],"$3":153,"$2":4,"$1":1,"$0":1,"$H":1,"$4":"~4"},{"id":"blues_heavy_fuzz_rock","$E":"E3 ~j ~e Overdrive Riff","$D":"~2","$A":"~B","$C":165,"$K":1,"$I":126,"$B":"4_4","$6":"~S","$7":[-21,-8],"$9":2048,"$5":4736,"$8":[12,7],"$3":213,"$2":2,"$1":2,"$0":2,"$H":1,"$4":"~0"}]},{"id":"~5","$E":"Funk ~f, Indie & Modal Groove","era":"Ghost-Note Syncopation • Pos-4 Quack • ~d Hook Chime","$M":[{"id":"funk_alt_ghost_pocket","$E":"Ghost-~f -> Wide Alt ~a","$D":"~5","$A":"~J","$C":165,"$I":108,"$B":"4_4","$6":"~F","$7":[-19,-11],"$9":2176,"$5":2381,"$8":[11,7],"$3":218,"$2":4,"$1":2,"$0":2,"$4":"~0"},{"id":"indie_octave_chime","$E":"90s Indie ~d Chime & Travis Pick","$D":"~5","$A":"~Q","$C":165,"$K":0,"$I":136,"$B":"4_4","$6":"~p","$7":[-24,-11],"$9":3985,"$5":3985,"$8":[9,5],"$3":181,"$2":4,"$1":1,"$0":1,"$4":"~4"},{"id":"modal_dorian_32bar","$E":"Dorian 32-Bar AABA ~f Groove","$D":"~5","$A":"~J","$C":220,"$I":116,"$B":"4_4","$6":"~h","$7":[-17,-10],"$9":-1,"$5":-1,"$8":[13,8],"$3":179,"$2":2,"$1":1,"$0":1,"$4":"~4"},{"id":"indie_melodic_punk_drive","$E":"E3 Up-Tempo ~d Drive & Downstroke","$D":"~5","$A":"~Q","$C":165,"$K":0,"$I":158,"$B":"4_4","$6":"~S","$7":[-24,-11],"$9":3985,"$5":2453,"$8":[14,9],"$3":213,"$2":2,"$1":2,"$0":2,"$4":"~0"},{"id":"funk_syncopated_slap_16","$E":"G3 Tight 16th Ghost-Snare & ~k Stabs","$D":"~5","$A":"~J","$C":198,"$I":114,"$B":"4_4","$6":"~F","$7":[-17,-10],"$9":2176,"$5":3985,"$8":[15,11],"$3":218,"$2":4,"$1":2,"$0":1,"$4":"~4"},{"id":"synth_prog_outrun_pulse","$E":"A3 Dual-Lead Pulse Drive & Pell Arp","$D":"~5","$A":"~i","$C":220,"$I":128,"$B":"4_4","$6":"~o","$7":[-27,-17],"$9":2056,"$5":2381,"$8":[17,12],"$3":181,"$2":1,"$1":2,"$0":2,"$4":"~A"}]}]},"k":["chugBuildLevel","phraseArc8Mode","verseArpMode","pocketMask8","distPreset","chorusCx1","macroForm","progSeed","riffSeed","verseCx1","genreId","timeSig","tonicHz","packId","title","fxPreset","cymPreset","flareStyle","bpm","doubleKickMode","isMinor","chorusCymbalEnergy","styles","wellA","wellB"],"packB":11049,"savedBps":3392};
    var PACK_DOC = {
        summary: "180-deg Chiral16-sealed Music Style Harvester 6-Pack Atlas (37 zero-melody style rig descriptors), Roman/pitch-class tables, and [S31] funnel seeds.",
        in: "u16_probe integer [0..65535]",
        out: "u16_probe XOR bundleTag16 integer [0..65535]",
        rosettaRef: ["KERNEL", "L01", "S23", "S31", "S33"],
        guards: ["180-deg Chiral16-sealed wire.lz62_bundle Native Data Pack (CLASS-20)", "Zero floats, zero closures, strict RangeError u16 probe codec"]
      };
    if (!DQF.hasBrick || !DQF.hasBrick("wire.pack_style_harvester")) {
      DQF.defineBrick({
        id: "wire.pack_style_harvester",
        kind: "codec",
        requires: ["wire.lz62_bundle"],
        pins: { in: "u16_probe", out: "u16_probe" },
        doc: PACK_DOC,
        datum: function () { return 0; },
        create: function () {
          var regRec = DQF.registerData({
            id: "data.style_harvester",
            tag16: 11670,
            bundle: SEALED_LZ62_BUNDLE
          });
          function encodeProbe(q) {
            var v = assertU16Query(q, "wire.pack_style_harvester.encode");
            return cleanZero((v ^ 11670) & 65535);
          }
          function decodeProbe(w) {
            var v = assertU16Query(w, "wire.pack_style_harvester.decode");
            return cleanZero((v ^ 11670) & 65535);
          }
          function getPayload() {
            return DQF.getData ? DQF.getData("data.style_harvester") : regRec.value;
          }
          return {
            encode: encodeProbe,
            decode: decodeProbe,
            ops: {
              DATA_ID: "data.style_harvester",
              BUNDLE_TAG16: 11670,
              PACK_TAG16: 36022,
              RAW_BYTES: 16720,
              PACK_BYTES: 11079,
              getPayload: getPayload
            },
            verify: function () {
              var pay = getPayload();
              if (!pay || typeof pay !== "object" || regRec.tag16 !== 11670) return false;
              if (decodeProbe(encodeProbe(0)) !== 0 || decodeProbe(encodeProbe(4142)) !== 4142) return false;
              var bad = 0;
              try { encodeProbe(-1); } catch (e1) { if (e1 instanceof RangeError) bad++; }
              try { decodeProbe(65536); } catch (e2) { if (e2 instanceof RangeError) bad++; }
              try { decodeProbe(-1 * 0); } catch (e3) { if (e3 instanceof RangeError) bad++; }
              return bad === 3;
            }
          };
        }
      }, install_pack_pack_style_harvester);
    }
    if (typeof DQF.registerPack === "function" && (!DQF.packs || !DQF.packs["dqf.pack.style_harvester"])) {
      DQF.registerPack({
        id: "dqf.pack.style_harvester",
        tag16: 36022,
        requiresPacks: [],
        providesBricks: ["wire.pack_style_harvester"],
        doc: PACK_DOC
      });
    }
    return DQF;
  }

  install_pack_pack_style_harvester._dqfInstallId = "install_pack_pack_style_harvester";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_pack_pack_style_harvester);
  }
  if (root && root.DQF) {
    root.DQF.install_pack_pack_style_harvester = install_pack_pack_style_harvester;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_pack_pack_style_harvester: install_pack_pack_style_harvester };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
