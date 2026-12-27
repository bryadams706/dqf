/* ============================================================================
 * src/music_style_harvester.js — Exclusion-Fence Music Style Harvester & Atlas
 *
 * Registers SISO Brick:
 *   - dqf.style_harvester [codec] : Zero-float Exclusion-Fence ((-7, 5)% Bare
 *     Invariant) musical style harvester & Chiral16-sealed 6-Pack Style Atlas.
 *     Peels Format-0/Format-1 Standard MIDI Files (.mid), Roman/Named Chord
 *     Sheets, or 6-Line ASCII Guitar Tabs strictly into key-normalized integer
 *     cartridge descriptors (Genre29, [A_c, B_c] / CX1 Verse+Chorus, MacroForm14,
 *     AX1, GX1, PX1, BX1, DX1, FX1, CY1, pocketMask8, SX1) with zero melody or
 *     artist retention.
 *
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), CLASS-01..17 compliant.
 * ============================================================================ */
(function (root) {
  "use strict";

  function install_music_style_harvester(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_music_style_harvester requires DQF.defineBrick.");
    }

    DQF.defineBrick({
      id: "dqf.style_harvester",
      kind: "codec",
      requires: [
        "z2.p0_quadrature",
        "dqf.prng_weyl",
        "dqf.l02_tape",
        "dqf.guitar_arranger",
        "dqf.gravity_baseline",
        "dqf.macro_song_form",
        "dqf.music_lattice",
        "dqf.genre_cartridge",
        "dqf.chord_progression",
        "dqf.distortion_cartridge",
        "dqf.fx_rack",
        "dqf.cymbal_cartridge",
        "dqf.gravity_cartridge",
        "dqf.song_producer",
        "dqf.midi_ji"
      ],
      optional: ["wire.lz62_bundle", "wire.radix5_48"],
      legacyAlias: "styleHarvester",
      doc: {
        title: "16-Bit Exclusion-Fence Music Style Harvester & 6-Pack Atlas (MX1)",
        summary: "Zero-float Exclusion-Fence (.mid / Roman-Chord / ASCII-Tab) style peeler, bounded Inverse-L02 progression miner, MX1 1-bit self-healing style descriptor & 36-Rig 6-Pack Style Atlas.",
        in: "Uint8Array .mid bytes, decoded { bpm, ppq, notes }, chord/ASCII-tab text, or StyleRig / MX1 hex string",
        out: "Zero-melody StyleRig integer envelope { mx1Hex, sx1Hex, genreId, tonicHz, bpm, timeSig, macroForm, progSeed, verseCx1, chorusCx1, genre29, dist13, fx12, cym12, grav16, prod12, arr12, base12, pocketMask8 }",
        l1: "Peels {{skin_tap}} melodies, titles, and lyrics at the Exclusion Fence while extracting pure-integer harmonic, rhythmic, and guitar-voicing descriptors.",
        eq: "code16 = genreIdx | (formIdx << 4) | (meterIdx << 8) | (arpIdx << 11) | (minorFlag << 14) | (highGainFlag << 15)",
        l3: "Runs bidirectional Phi_s/Psi_d + [S31] (4,4) + 4-bar cyclic-rotation Inverse-L02 preimage search and packs 6 toggleable era/technique Style Atlas packs + MX1R lossless rig wires sealed via {{ecc_chiral16}}.",
        rosettaRef: ["KERNEL", "L01", "L02", "S08", "S31", "S37", "S38"],
        patch: {
          prefix: "MX1",
          base: 262144,
          span: 65536,
          fields: [
            ["genreIdx", 4],
            ["formIdx", 4],
            ["meterIdx", 3],
            ["arpIdx", 3],
            ["minorFlag", 1],
            ["highGainFlag", 1]
          ]
        },
        specRef: "docs/DQF_DESIGN_PRINCIPLES.md",
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)",
          "Exclusion Fence ((-7,5)%): strip all proper nouns, lyrics, and raw MIDI note sequences; emit strictly key-normalized integer cartridge codes",
          "Bound Inverse-L02 preimage search to CRC_v2 + D_snap <= 7 and D_snap <= 5 so lookup builds in < 15 ms and fits 48-bit 0xR5 wire",
          "CLASS-03: use \\x22 and \\x27 inside regex literals; CLASS-09: zero Extended_Pictographic emojis; CLASS-17: decodeMx16/decodeSx16 must return code: w"
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        controls: [
          { key: "genreIdx", label: "Style Genre", bits: 4, min: 0, max: 12, def: 0, options: ["0: Seattle Grunge", "1: Siamese Dream", "2: Duplex 12/8", "3: Baritone Drop", "4: Sludge Doom", "5: Odd 7/8", "6: Alt Indie 90s", "7: Chicago Blues", "8: Modal Funk", "9: Orbital JI", "10: Outrun", "11: Chip Arcade", "12: Silver-Pell"] },
          { key: "formIdx", label: "Macro Form", bits: 4, min: 0, max: 13, def: 0, options: ["0: Quiet/Loud", "1: Tease Slam", "2: Post-Grunge Hook", "3: Nu Hybrid Drop", "4: Baritone Trio", "5: Sludge Harmony", "6: Funk Alt", "7: Pop Modern", "8: Chorus First", "9: Post Arch", "10: 12-Bar Blues", "11: AABA 32", "12: Build Drop", "13: Arcade Loop"] },
          { key: "meterIdx", label: "Meter", bits: 3, min: 0, max: 5, def: 0, options: ["0: 4/4", "1: 6/8", "2: 7/8", "3: 3/4", "4: 5/4", "5: 12/8"] },
          { key: "arpIdx", label: "Verse Arp", bits: 3, min: 0, max: 7, def: 1 },
          { key: "minorFlag", label: "Minor Mode", bits: 1, min: 0, max: 1, def: 1, options: ["0: Major", "1: Minor"] },
          { key: "highGainFlag", label: "High Gain", bits: 1, min: 0, max: 1, def: 1, options: ["0: Clean/Edge", "1: High-Gain Stack"] }
        ]
      },
      datum: function () {
        return {
          schema: "DQF-STYLE-RIG-V1",
          id: "pnw_seattle_quiet_loud",
          title: "Seattle Quiet/Loud Drop-D",
          packId: "pack_pnw_grunge",
          mx1Code16: 311808,
          mx1Hex: "MX1C2009C9F",
          sx1Code16: 311808,
          sx1Hex: "MX1C2009C9F",
          tonicHz: 147,
          isMinor: 1,
          bpm: 118,
          timeSig: "4_4",
          macroForm: "quiet_loud",
          genreId: "grunge_seattle",
          progSeed: [-27, -17],
          verseCx1: -1,
          chorusCx1: 198989,
          riffSeed: [7, 5],
          pocketMask8: 181,
          grooveMode: "iso_lrad_counter"
        };
      },
      create: function (ports) {
        var z2Ops    = ports["z2.p0_quadrature"].ops;
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps  = prngPort.ops;
        var l02Ops   = ports["dqf.l02_tape"].ops;
        var arrOps   = ports["dqf.guitar_arranger"].ops;
        var baseOps  = ports["dqf.gravity_baseline"].ops;
        var macroOps = ports["dqf.macro_song_form"].ops;
        var mOps     = ports["dqf.music_lattice"].ops;
        var genreOps = ports["dqf.genre_cartridge"].ops;
        var progOps  = ports["dqf.chord_progression"].ops;
        var distPort = ports["dqf.distortion_cartridge"];
        var distOps  = distPort.ops;
        var fxPort   = ports["dqf.fx_rack"];
        var fxOps    = fxPort.ops;
        var cymPort  = ports["dqf.cymbal_cartridge"];
        var cymOps   = cymPort.ops;
        var gravOps  = ports["dqf.gravity_cartridge"].ops;
        var prodOps  = ports["dqf.song_producer"].ops;
        var midiOps  = ports["dqf.midi_ji"].ops;

        var STUDIO_KEYS_17 = [110, 117, 124, 132, 139, 147, 156, 165, 176, 185, 198, 208, 220, 234, 264, 297, 440];
        // Pitch-class (C=0..B=11) -> nearest low-mid guitar tonic in STUDIO_KEYS_17
        var PC_TO_TONIC_HZ_12 = [132, 139, 147, 156, 165, 176, 185, 198, 208, 110, 117, 124];
        var MINOR_PROFILE_12 = [6, 1, 3, 5, 1, 4, 1, 5, 4, 2, 4, 2];
        var MAJOR_PROFILE_12 = [6, 1, 3, 1, 5, 4, 1, 5, 1, 4, 2, 3];
        // Semitone offset (0..11) -> ROMAN_PALETTE_16 index for minor vs major chord quality
        var SEMI_TO_ROMAN_MINOR_12 = [0, 2, 3, 5, 6, 8, 10, 11, 13, 14, 15, 6];
        var SEMI_TO_ROMAN_MAJOR_12 = [1, 2, 4, 5, 7, 9, 10, 12, 13, 14, 15, 7];

        var METER_LIST_6 = ["4_4", "6_8", "7_8", "3_4", "5_4", "12_8"];
        var GENRE_IDS_12 = [
          "grunge_seattle", "pumpkins_dream", "apc_duplex12", "staind_baritone",
          "grunge_sludge", "grunge_odd7", "alt_indie90s", "chicago_blues",
          "modal_funk_jazz", "dqf_orbital_ji", "synth_outrun", "chip_arcade",
          "dqf_silver_pell"
        ];
        var FORM_IDS_14 = [
          "quiet_loud", "tease_slam", "postgrunge_hook", "nu_hybrid_drop",
          "baritone_trio", "sludge_doom_harmony", "funk_alt_dynamic", "pop_modern",
          "chorus_first", "post_arch", "blues_12bar", "aaba_32",
          "build_drop", "arcade_loop"
        ];

        function cleanZero(x) {
          return x === 0 ? 0 : x;
        }

        function clampInt(v, lo, hi) {
          var n = Math.trunc(v || 0);
          return n < lo ? lo : (n > hi ? hi : n);
        }

        function snapStudioTonicHz(hzIn) {
          var target = clampInt(hzIn || 147, 100, 460);
          var best = 147, bestDiff = 99999;
          for (var i = 0; i < STUDIO_KEYS_17.length; i++) {
            var d = Math.abs(STUDIO_KEYS_17[i] - target);
            if (d < bestDiff) { bestDiff = d; best = STUDIO_KEYS_17[i]; }
          }
          return best;
        }

        // ---- 1. 16-Bit MX1 Style-Rig Summary Descriptor (Keyed Window 262144..327679) + 32-Bit 1-Bit Self-Healing Chiral16 ----
        var MX1_BASE = 262144;
        var MX1_LIMIT = 327680;

        function fromMxPayload16(u16) {
          return cleanZero(MX1_BASE + (Math.trunc(u16 || 0) & 65535));
        }

        function encodeSx16(specIn) {
          if (typeof specIn === "number") {
            var cNum = Math.trunc(specIn);
            if (cNum < MX1_BASE || cNum >= MX1_LIMIT) {
              throw new RangeError("dqf.style_harvester: out-of-keyway MX1 code " + specIn + " (expected 262144..327679)");
            }
            return cleanZero(cNum);
          }
          var s = specIn || {};
          var gIdx = clampInt(s.genreIdx !== undefined ? s.genreIdx : GENRE_IDS_12.indexOf(String(s.genreId || "grunge_seattle")), 0, 15);
          var fIdx = clampInt(s.formIdx !== undefined ? s.formIdx : FORM_IDS_14.indexOf(String(s.macroForm || "quiet_loud")), 0, 15);
          var mIdx = clampInt(s.meterIdx !== undefined ? s.meterIdx : METER_LIST_6.indexOf(String(s.timeSig || "4_4")), 0, 7);
          var aIdx = clampInt(s.arpIdx !== undefined ? s.arpIdx : 1, 0, 7);
          var minF = s.minorFlag !== undefined ? (s.minorFlag ? 1 : 0) : (s.isMinor === 0 ? 0 : 1);
          var hiGF = s.highGainFlag !== undefined ? (s.highGainFlag ? 1 : 0) : 1;
          return cleanZero(MX1_BASE + ((gIdx & 15) | ((fIdx & 15) << 4) | ((mIdx & 7) << 8) | ((aIdx & 7) << 11) | ((minF & 1) << 14) | ((hiGF & 1) << 15)));
        }

        function decodeSx16(codeIn) {
          var w = Math.trunc(codeIn === undefined ? -1 : codeIn);
          if (typeof codeIn !== "number" || !Number.isFinite(codeIn) || w < MX1_BASE || w >= MX1_LIMIT) {
            throw new RangeError("dqf.style_harvester: out-of-keyway MX1 code " + codeIn + " (expected 262144..327679)");
          }
          var p16 = (w - MX1_BASE) & 65535;
          var gIdx = p16 & 15;
          var fIdx = (p16 >>> 4) & 15;
          var mIdx = (p16 >>> 8) & 7;
          var aIdx = (p16 >>> 11) & 7;
          var minF = (p16 >>> 14) & 1;
          var hiGF = (p16 >>> 15) & 1;
          return {
            code: w,
            genreIdx: gIdx,
            formIdx: fIdx,
            meterIdx: mIdx,
            arpIdx: aIdx,
            minorFlag: minF,
            highGainFlag: hiGF,
            genreId: GENRE_IDS_12[gIdx % GENRE_IDS_12.length],
            macroForm: FORM_IDS_14[fIdx % FORM_IDS_14.length],
            timeSig: METER_LIST_6[mIdx % METER_LIST_6.length]
          };
        }

        function crc16Sx1(b0, b1) {
          var crc = 65535;
          var arr = [b0 & 255, b1 & 255];
          for (var i = 0; i < 2; i++) {
            crc ^= (arr[i] << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 29525) & 65535;
        }

        function packStyleHex(codeOrSpec) {
          var w = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeSx16(codeOrSpec);
          decodeSx16(w);
          var p16 = (w - MX1_BASE) & 65535;
          var b0 = (p16 >>> 8) & 255, b1 = p16 & 255;
          var tag = crc16Sx1(b0, b1);
          var bytes = [b0, b1, (tag >>> 8) & 255, tag & 255];
          var out = "MX1";
          for (var i = 0; i < 4; i++) out += bytes[i].toString(16).toUpperCase().padStart(2, "0");
          return out;
        }

        function unpackAndHealStyleHex(hexStr) {
          var clean = String(hexStr || "").trim().replace(/^(?:MX1|SX1)/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) {
            throw new Error("dqf.style_harvester: expected 8 hex digits after MX1 (or legacy SX1).");
          }
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
          function valid(b) {
            return crc16Sx1(b[0], b[1]) === ((b[2] << 8) | b[3]);
          }
          var healedBit = -1;
          if (!valid(buf)) {
            for (var bit = 0; bit < 32; bit++) {
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              if (valid(buf)) { healedBit = bit; break; }
              buf[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            }
            if (healedBit < 0) {
              throw new Error("dqf.style_harvester: unrecoverable >1-bit MX1 fault.");
            }
          }
          var wOk = MX1_BASE + (((buf[0] << 8) | buf[1]) & 65535);
          var decOk = decodeSx16(wOk);
          return {
            ok: true,
            valid: 1,
            healed: healedBit >= 0,
            code: wOk,
            spec: decOk,
            decoded: decOk,
            healedBit: healedBit,
            flippedBit: healedBit,
            hex: packStyleHex(wOk)
          };
        }

        // ---- 2. Bidirectional Phi_s / Psi_d + [S31] (4, 4) + Cyclic-Phase Inverse-L02 Progression Miner ----
        var _invProgCache = null;

        function getInverseL02ProgIndex() {
          if (_invProgCache) return _invProgCache;
          var byKey = Object.create(null);
          var byDuplexKey = Object.create(null);
          var byDyadKey = Object.create(null);
          var list = [];
          // 1. Seed canonical hand-verified progressions first so well-known coordinates win ties
          var lib8 = progOps.PROGRESSION_LIBRARY_8 || [];
          for (var p = 0; p < lib8.length; p++) {
            var ps = lib8[p].seed;
            registerCandidateSeed(ps[0], ps[1], byKey, byDuplexKey, byDyadKey, list);
          }
          // 2. Seed all 8 canonical Rosetta [S31] (CRC_v2, D_snap) == (4, 4) Universal Intruder-Shell Funnels
          var S31_SEEDS_8 = [[4, 3], [5, 4], [6, 5], [7, 5], [9, 4], [7, 6], [11, 5], [9, 7]];
          for (var s31 = 0; s31 < S31_SEEDS_8.length; s31++) {
            var sc = S31_SEEDS_8[s31][0], sd = S31_SEEDS_8[s31][1];
            var zIso = 4 * sc + 8 * sd - 2;
            registerCandidateSeed(8 * sc + 8 * sd - 4, zIso, byKey, byDuplexKey, byDyadKey, list);
            registerCandidateSeed(8 * sc + 8 * sd - 3, zIso, byKey, byDuplexKey, byDyadKey, list);
            registerCandidateSeed(8 * sc + 8 * sd - 2, zIso, byKey, byDuplexKey, byDyadKey, list);
          }
          // 3. Enumerate 4-quadrant preimage tree up to crc in 0..4, dsnap in 1..4 (crc + dsnap <= 6)
          for (var d = 1; d <= 4; d++) {
            for (var c = 0; c <= 4; c++) {
              if (c + d > 6) continue;
              var census = l02Ops.expandPreimages(c, d);
              var coords = (census && Array.isArray(census.all)) ? census.all : (Array.isArray(census) ? census : []);
              for (var k = 0; k < coords.length; k++) {
                var pair = coords[k];
                if (Math.abs(pair[0]) > 4096 || Math.abs(pair[1]) > 4096) continue;
                registerCandidateSeed(pair[0], pair[1], byKey, byDuplexKey, byDyadKey, list);
              }
            }
          }
          _invProgCache = { byKey: byKey, byDuplexKey: byDuplexKey, byDyadKey: byDyadKey, entries: list };
          return _invProgCache;
        }

        function registerCandidateSeed(a, b, byKey, byDuplexKey, byDyadKey, list) {
          if (a === 0 && b === 0) return;
          var comp = progOps.compileChordProgression([a, b], 0);
          var chs = comp.chords || [];
          if (chs.length < 2 || chs.length > 6) return;
          var idxs = [];
          for (var i = 0; i < chs.length; i++) {
            idxs.push(progOps.findNearestRomanPaletteIdx(chs[i]));
          }
          var absNorm = Math.abs(z2Ops.norm53(a, b));
          var seedPair = [cleanZero(a), cleanZero(b)];
          if (chs.length === 2) {
            var dKeyFwd = idxs[0] + "," + idxs[1];
            if (!byDyadKey[dKeyFwd] || absNorm < byDyadKey[dKeyFwd].absNorm) {
              byDyadKey[dKeyFwd] = { seed: seedPair, orbitDir: "Phi_s", absNorm: absNorm };
            }
            var dKeyRev = idxs[1] + "," + idxs[0];
            if (!byDyadKey[dKeyRev] || absNorm < byDyadKey[dKeyRev].absNorm) {
              byDyadKey[dKeyRev] = { seed: seedPair, orbitDir: "Psi_d", absNorm: absNorm };
            }
            return;
          }
          var key = idxs.join(",");
          var existing = byKey[key];
          if (!existing || absNorm < existing.absNorm) {
            var rec = { seed: seedPair, indices: idxs, absNorm: absNorm, summary: comp.summary };
            byKey[key] = rec;
            list.push(rec);
          }
          // Index bidirectional (Phi_s contraction + Psi_d tension expansion) & cyclic bar phase rotations (*k)
          var nLen = idxs.length;
          for (var dir = 0; dir <= 1; dir++) {
            var dirArr = dir === 0 ? idxs : idxs.slice().reverse();
            var dirLbl = dir === 0 ? "Phi_s" : "Psi_d";
            for (var rot = 0; rot < nLen; rot++) {
              var rotIdxs = [];
              for (var r = 0; r < nLen; r++) rotIdxs.push(dirArr[(rot + r) % nLen]);
              var rKey = rotIdxs.join(",");
              var pen = dir * 2 + (rot === 0 ? 0 : 1);
              var curDup = byDuplexKey[rKey];
              if (!curDup || pen < curDup.penalty || (pen === curDup.penalty && absNorm < curDup.absNorm)) {
                byDuplexKey[rKey] = {
                  seed: seedPair,
                  orbitDir: dirLbl,
                  phaseRot: rot,
                  indices: rotIdxs,
                  absNorm: absNorm,
                  penalty: pen,
                  baseSummary: comp.summary
                };
              }
            }
          }
        }

        function mineInverseL02Progression(romanIndicesIn) {
          var raw = Array.isArray(romanIndicesIn) && romanIndicesIn.length > 0 ? romanIndicesIn : [13, 5, 9, 0];
          var idxs = [];
          for (var i = 0; i < raw.length; i++) idxs.push(clampInt(raw[i], 0, 15));
          var pad4 = [
            idxs[0],
            idxs[1 % idxs.length],
            idxs[2 % idxs.length],
            idxs[3 % idxs.length]
          ];
          var cx1Code = progOps.encodeCustomProg16(pad4);
          var cx1Hex = progOps.packProgPatchHex(cx1Code);
          var idxDb = getInverseL02ProgIndex();
          var joinedKey = idxs.join(",");
          var exactRec = idxDb.byKey[joinedKey];
          if (exactRec) {
            return {
              exactL02: 1,
              orbitDir: "Phi_s",
              phaseRot: 0,
              progSeed: [exactRec.seed[0], exactRec.seed[1]],
              cx1Code16: cx1Code,
              cx1Hex: cx1Hex,
              indices: idxs,
              summary: exactRec.summary
            };
          }
          // Check Psi_d reverse tension climb & cyclic bar phase-shifted exact L02 orbits
          var dupRec = idxDb.byDuplexKey[joinedKey];
          if (dupRec) {
            var dupComp = progOps.compileCustomRomanProgression(pad4, 0);
            return {
              exactL02: 1,
              orbitDir: dupRec.orbitDir,
              phaseRot: dupRec.phaseRot,
              progSeed: [dupRec.seed[0], dupRec.seed[1]],
              cx1Code16: cx1Code,
              cx1Hex: cx1Hex,
              indices: idxs,
              summary: dupComp.summary
            };
          }
          // Find nearest directional L02 orbit by circular palette distance, plus 2-arc duplex dyad decomposition
          var bestSeed = [-27, -17];
          var bestDist = 999999;
          var entries = idxDb.entries;
          for (var e = 0; e < entries.length; e++) {
            var cand = entries[e];
            var lenDiff = Math.abs(cand.indices.length - idxs.length) * 4;
            var cmpLen = Math.min(cand.indices.length, idxs.length);
            var dSum = lenDiff;
            for (var j = 0; j < cmpLen; j++) {
              if (cand.indices[j] !== idxs[j]) {
                dSum += (j === 0 || j === cmpLen - 1) ? 3 : 2;
              }
            }
            if (dSum < bestDist || (dSum === bestDist && cand.absNorm < Math.abs(z2Ops.norm53(bestSeed[0], bestSeed[1])))) {
              bestDist = dSum;
              bestSeed = [cand.seed[0], cand.seed[1]];
            }
          }
          var dyadOpen = idxDb.byDyadKey[pad4[0] + "," + pad4[1]] || null;
          var dyadClose = idxDb.byDyadKey[pad4[2] + "," + pad4[3]] || null;
          var cxComp = progOps.compileCustomRomanProgression(pad4, 0);
          return {
            exactL02: 0,
            orbitDir: "Duplex2Arc",
            phaseRot: 0,
            duplexExact: (dyadOpen && dyadClose) ? 1 : 0,
            duplexSeeds: [
              dyadOpen ? [dyadOpen.seed[0], dyadOpen.seed[1]] : bestSeed,
              dyadClose ? [dyadClose.seed[0], dyadClose.seed[1]] : bestSeed
            ],
            progSeed: dyadClose ? [dyadClose.seed[0], dyadClose.seed[1]] : bestSeed,
            cx1Code16: cx1Code,
            cx1Hex: cx1Hex,
            indices: pad4,
            summary: cxComp.summary
          };
        }

        // ---- 3. Complete Cartridge Materializer From High-Level Style Parameters ----
        function findGenreObj(genreId) {
          var lib = genreOps.GENRE_LIBRARY_9 || [];
          for (var i = 0; i < lib.length; i++) {
            if (lib[i].id === genreId) return lib[i];
          }
          return lib[0];
        }

        function findPresetCode(list, id, encFn) {
          for (var i = 0; i < list.length; i++) {
            var it = list[i];
            if (it.id === id) return encFn(it.spec || it);
          }
          var fb = list[0];
          return encFn(fb.spec || fb);
        }

        function normalizeFxPresetId(rawId, genreId) {
          var s = String(rawId || "");
          if (s === "cathedral_prog" || s === "siamese_phaser_wall") return "lush_cathedral";
          if (s === "seattle_glue") return "tight_slap_arena";
          if (s) return s;
          if (genreId === "apc_duplex12" || genreId === "pumpkins_dream") return "lush_cathedral";
          if (genreId === "grunge_seattle" || genreId === "grunge_sludge" || genreId === "staind_baritone") return "tight_slap_arena";
          return "studio_pocket";
        }

        function normalizeProdPresetId(rawId, genreId) {
          var s = String(rawId || "");
          if (s === "band_3pass_release") return "full_band_producer";
          if (s) return s;
          if (genreId === "modal_funk_jazz") return "funk_push_pocket";
          if (genreId === "apc_duplex12" || genreId === "pumpkins_dream") return "psi_reverse_cinematic";
          return "full_band_producer";
        }

        function buildCompleteStyleRig(cfgIn) {
          var c = cfgIn || {};
          var genreId = GENRE_IDS_12.indexOf(String(c.genreId || "")) >= 0 ? String(c.genreId) : "grunge_seattle";
          var gBase = findGenreObj(genreId);
          var tonicHz = snapStudioTonicHz(c.tonicHz || gBase.tonicHz || 147);
          var bpm = clampInt(c.bpm || gBase.defaultBpm || 118, 40, 800);
          var timeSig = METER_LIST_6.indexOf(String(c.timeSig || "")) >= 0 ? String(c.timeSig) : "4_4";
          var macroForm = FORM_IDS_14.indexOf(String(c.macroForm || "")) >= 0 ? String(c.macroForm) : "quiet_loud";
          var isMinor = c.isMinor === 0 ? 0 : 1;

          var genre29 = (typeof c.genre29 === "number" && c.genre29 > 0)
            ? Math.trunc(c.genre29)
            : genreOps.encodeCartridge29({
                scaleMask18: c.scaleMask18 || gBase.scaleMask18,
                voicingMode: c.voicingMode !== undefined ? c.voicingMode : gBase.voicingMode,
                ampProfile: c.ampProfile !== undefined ? c.ampProfile : gBase.ampProfile,
                drumGroove: c.drumGroove !== undefined ? c.drumGroove : gBase.drumGroove,
                flairLevel: c.flairLevel !== undefined ? c.flairLevel : gBase.flairLevel
              });

          var distPresetId = String(c.distPreset || (genreId === "pumpkins_dream" ? "siamese_lead" : (genreId === "chicago_blues" || genreId === "modal_funk_jazz" ? "silver_tube" : (genreId === "grunge_sludge" ? "tight_modern" : "chebyshev_sing"))));
          var dist13 = (typeof c.dist13 === "number" && c.dist13 >= 4096 && c.dist13 < 12288)
            ? Math.trunc(c.dist13)
            : findPresetCode(distOps.DISTORTION_PRESETS_6, distPresetId, distPort.encode);

          var fxPresetId = normalizeFxPresetId(c.fxPreset, genreId);
          var fx12 = (typeof c.fx12 === "number" && c.fx12 >= 8192 && c.fx12 < 12288)
            ? Math.trunc(c.fx12)
            : findPresetCode(fxOps.FX_PRESETS_6, fxPresetId, fxPort.encode);

          var cymPresetId = String(c.cymPreset || (genreId === "grunge_sludge" ? "dark_hammer_20" : (genreId === "pumpkins_dream" ? "siamese_swell_19" : "seattle_b20_16")));
          var cym12 = (typeof c.cym12 === "number" && c.cym12 >= 12288 && c.cym12 < 16384)
            ? Math.trunc(c.cym12)
            : findPresetCode(cymOps.CYMBAL_PRESETS_6, cymPresetId, cymPort.encode);

          var grav16 = (typeof c.grav16 === "number" && c.grav16 >= 131072 && c.grav16 < 196608)
            ? Math.trunc(c.grav16)
            : ((typeof c.grav16 === "number" && c.grav16 >= 0 && c.grav16 <= 65535)
                ? gravOps.fromPayload16(c.grav16)
                : gravOps.encodeGravity16({
                    wellA: clampInt(c.wellA !== undefined ? c.wellA : 3, 0, 7),
                    pullA: clampInt(c.pullA !== undefined ? c.pullA : 2, 0, 3),
                    wellB: clampInt(c.wellB !== undefined ? c.wellB : 1, 0, 7),
                    pullB: clampInt(c.pullB !== undefined ? c.pullB : 2, 0, 3),
                    topology: clampInt(c.topology !== undefined ? c.topology : 3, 0, 3),
                    balance: 2,
                    transitionMode: clampInt(c.transitionMode !== undefined ? c.transitionMode : 0, 0, 3)
                  }));

          var prodPresetId = normalizeProdPresetId(c.prodPreset, genreId);
          var prod12 = (typeof c.prod12 === "number" && c.prod12 >= 16384 && c.prod12 < 20480)
            ? Math.trunc(c.prod12)
            : findPresetCode(prodOps.PRODUCER_PRESETS_6, prodPresetId, prodOps.encodeProducer12);

          var arr12 = (typeof c.arr12 === "number" && c.arr12 >= 20480 && c.arr12 < 24576)
            ? Math.trunc(c.arr12)
            : arrOps.encodeAx12({
                verseArpMode: clampInt(c.verseArpMode !== undefined ? c.verseArpMode : 0, 0, 7),
                phraseArc8Mode: clampInt(c.phraseArc8Mode !== undefined ? c.phraseArc8Mode : 0, 0, 3),
                fillEngineMode: clampInt(c.fillEngineMode !== undefined ? c.fillEngineMode : 4, 0, 7),
                chugBuildLevel: clampInt(c.chugBuildLevel !== undefined ? c.chugBuildLevel : 2, 0, 3),
                flareStyle: clampInt(c.flareStyle !== undefined ? c.flareStyle : 0, 0, 1)
              });
          var arrDec = arrOps.decodeAx12(arr12);

          var base12 = (typeof c.base12 === "number" && c.base12 >= 24576 && c.base12 < 28672)
            ? Math.trunc(c.base12)
            : baseOps.encodeBx12({
                doubleKickMode: clampInt(c.doubleKickMode !== undefined ? c.doubleKickMode : 1, 0, 3),
                chorusCymbalEnergy: clampInt(c.chorusCymbalEnergy !== undefined ? c.chorusCymbalEnergy : 2, 0, 3),
                interestFloorMode: clampInt(c.interestFloorMode !== undefined ? c.interestFloorMode : 2, 0, 3),
                generatorMask3: 7,
                partFreedomLevel: 2
              });

          var progSeed = (Array.isArray(c.progSeed) && c.progSeed.length === 2)
            ? [cleanZero(Math.trunc(c.progSeed[0])), cleanZero(Math.trunc(c.progSeed[1]))]
            : [-27, -17];
          if (progSeed[0] === 0 && progSeed[1] === 0) progSeed = [-27, -17];

          var verseCx1 = (typeof c.verseCx1 === "number" && c.verseCx1 >= 196608 && c.verseCx1 < 262144)
            ? Math.trunc(c.verseCx1)
            : ((typeof c.verseCx1 === "number" && c.verseCx1 >= 0 && c.verseCx1 <= 65535) ? progOps.fromPayload16(c.verseCx1) : -1);
          var chorusCx1 = (typeof c.chorusCx1 === "number" && c.chorusCx1 >= 196608 && c.chorusCx1 < 262144)
            ? Math.trunc(c.chorusCx1)
            : ((typeof c.chorusCx1 === "number" && c.chorusCx1 >= 0 && c.chorusCx1 <= 65535) ? progOps.fromPayload16(c.chorusCx1) : -1);
          var riffSeed = (Array.isArray(c.riffSeed) && c.riffSeed.length === 2)
            ? [clampInt(c.riffSeed[0], -256, 256) || 7, clampInt(c.riffSeed[1], -256, 256) || 5]
            : [7, 5];
          var pocketMask8 = clampInt(c.pocketMask8 || gBase.defaultPocket8 || 181, 1, 255);
          var grooveMode = String(c.grooveMode || "iso_lrad_counter");
          var highGainFlag = (distPort.decode(dist13).driveIdx >= 4) ? 1 : 0;

          var sx1Code16 = encodeSx16({
            genreId: genreId,
            macroForm: macroForm,
            timeSig: timeSig,
            arpIdx: arrDec.verseArpMode,
            minorFlag: isMinor,
            highGainFlag: highGainFlag
          });
          var sx1Hex = packStyleHex(sx1Code16);
          var activeCxCode = chorusCx1 >= 0 ? chorusCx1 : (verseCx1 >= 0 ? verseCx1 : progOps.encodeCustomProg16([13, 5, 9, 0]));

          return {
            schema: "DQF-STYLE-RIG-V1",
            id: String(c.id || "peeled_style").replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 48) || "peeled_style",
            title: String(c.title || "Harvested Guitar Band Style").slice(0, 72),
            packId: String(c.packId || "custom_peeled"),
            code: sx1Code16,
            mx1Code16: sx1Code16,
            mx1Hex: sx1Hex,
            sx1Code16: sx1Code16,
            sx1Hex: sx1Hex,
            tonicHz: tonicHz,
            isMinor: isMinor,
            bpm: bpm,
            timeSig: timeSig,
            macroForm: macroForm,
            genreId: genreId,
            progSeed: progSeed,
            verseCx1: verseCx1,
            chorusCx1: chorusCx1,
            cx1Hex: progOps.packProgPatchHex(activeCxCode),
            riffSeed: riffSeed,
            pocketMask8: pocketMask8,
            grooveMode: grooveMode,
            genre29: genre29,
            dist13: dist13,
            dx1Hex: distOps.packPatchHex(dist13),
            fx12: fx12,
            fx1Hex: fxOps.packPatchHex(fx12),
            cym12: cym12,
            cy1Hex: cymOps.packPatchHex(cym12),
            grav16: grav16,
            gx1Hex: gravOps.packPatchHex(grav16),
            prod12: prod12,
            px1Hex: prodOps.packPatchHex(prod12),
            arr12: arr12,
            ax1Hex: arrOps.packPatchHex(arr12),
            base12: base12,
            bx1Hex: baseOps.packPatchHex(base12),
            metrics: {
              barCount: clampInt(c.barCount || 8, 1, 512),
              letRingBps: clampInt(c.letRingBps || 0, 0, 10000),
              palmMuteBps: clampInt(c.palmMuteBps || 0, 0, 10000),
              quietDensityBps: clampInt(c.quietDensityBps || 2200, 0, 10000),
              loudDensityBps: clampInt(c.loudDensityBps || 5800, 0, 10000),
              tripletKickBps: clampInt(c.tripletKickBps || 0, 0, 10000),
              exactL02Match: c.exactL02Match ? 1 : 0
            }
          };
        }

        // ---- 4. Exclusion-Fence Roman/Named Chord Sheet & 6-Line ASCII Tab Peeler ----
        var NOTE_NAME_TO_PC = {
          "C": 0, "C#": 1, "DB": 1, "D": 2, "D#": 3, "EB": 3,
          "E": 4, "F": 5, "F#": 6, "GB": 6, "G": 7, "G#": 8,
          "AB": 8, "A": 9, "A#": 10, "BB": 10, "B": 11
        };

        var ROMAN_TOKEN_MAP = {
          "i": 0, "I": 1, "bII": 2, "N6": 2, "ii": 3, "ii°": 3, "II": 4,
          "bIII": 5, "iii": 6, "III": 7, "iv": 8, "IV": 9, "#IV": 10, "#IV°": 10, "bV": 10,
          "v": 11, "V": 12, "V7": 12, "bVI": 13, "vi": 14, "VI": 14, "bVII": 15, "VII": 15
        };

        function parseChordToken(tok) {
          var s = String(tok || "").trim().replace(/^[(\[]|[)\],;]+$/g, "");
          if (!s) return null;
          // 1. Check Roman numeral token (e.g. bVI, bIII, IV, i, V7, iv5, bVIIsus2)
          var mRom = s.match(/^(bII|bIII|bVI|bVII|#IV°?|bV|iii|III|ii°?|II|iv|IV|vi|VI|VII|V7|i|I|v|V)(5|7|m7|maj7|sus2|sus4|add9|dim|°)?$/);
          if (mRom) {
            var baseR = mRom[1];
            var sufR = mRom[2] || "";
            var idxR = ROMAN_TOKEN_MAP[baseR];
            if (idxR === undefined) return null;
            if (baseR === "V" && sufR === "7") idxR = 12;
            return { kind: "roman", romanIdx: idxR, suffix: sufR };
          }
          // 2. Check Named Pitch Chord (e.g. Dm, Bb, F, C#m7, E5, Asus2, G7)
          var mNote = s.match(/^([A-G])([#b]?)(m(?!aj)|min|-)?(5|7|maj7|m7|sus2|sus4|add9|dim|°)?(?:\/[A-G][#b]?)?$/);
          if (mNote) {
            var rootKey = (mNote[1] + (mNote[2] || "")).toUpperCase();
            var pc = NOTE_NAME_TO_PC[rootKey];
            if (pc === undefined) return null;
            var isMin = Boolean(mNote[3] || mNote[4] === "m7" || mNote[4] === "dim" || mNote[4] === "°");
            var isDom7 = (mNote[4] === "7" && !isMin);
            return {
              kind: "named",
              pc: pc,
              isMinor: isMin,
              isPower5: mNote[4] === "5",
              isDom7: isDom7,
              suffix: mNote[4] || ""
            };
          }
          return null;
        }

        function inferHomeKeyFromNamedChords(namedList) {
          var hist = new Int32Array(12);
          var minHint = new Int32Array(12);
          for (var i = 0; i < namedList.length; i++) {
            var ch = namedList[i];
            var w = (i === 0) ? 5 : ((i === namedList.length - 1) ? 4 : 2);
            hist[ch.pc] += w;
            if (ch.isMinor) minHint[ch.pc] += w;
          }
          var bestPc = namedList[0].pc;
          var bestMinor = namedList[0].isMinor ? 1 : 0;
          var bestScore = -1;
          for (var root = 0; root < 12; root++) {
            var scMin = hist[root] * 4 + minHint[root] * 5;
            var scMaj = hist[root] * 4 + (hist[root] - minHint[root]) * 3;
            for (var s = 0; s < 12; s++) {
              var pcS = (root + s) % 12;
              scMin += hist[pcS] * MINOR_PROFILE_12[s];
              scMaj += hist[pcS] * MAJOR_PROFILE_12[s];
            }
            if (scMin >= scMaj && scMin > bestScore) {
              bestScore = scMin; bestPc = root; bestMinor = 1;
            } else if (scMaj > scMin && scMaj > bestScore) {
              bestScore = scMaj; bestPc = root; bestMinor = 0;
            }
          }
          return { tonicPc: bestPc, isMinor: bestMinor, tonicHz: PC_TO_TONIC_HZ_12[bestPc] };
        }

        function peelChordOrTabText(rawTextIn) {
          var text = String(rawTextIn || "");
          var lines = text.split(/\r?\n/);

          var bpm = 0;
          var mBpm = text.match(/\b(\d{2,3})\s*BPM\b/i) || text.match(/\btempo\s*[:=]\s*(\d{2,3})\b/i);
          if (mBpm) bpm = clampInt(parseInt(mBpm[1], 10), 40, 800);

          var timeSig = "";
          var mTs = text.match(/\b(12\/8|7\/8|6\/8|5\/4|3\/4|4\/4)\b/);
          if (mTs) timeSig = mTs[1].replace("/", "_");

          var explicitTonicHz = 0;
          if (/drop[-\s]*c#/i.test(text)) explicitTonicHz = 139;
          else if (/drop[-\s]*c\b/i.test(text)) explicitTonicHz = 132;
          else if (/drop[-\s]*b\b/i.test(text)) explicitTonicHz = 124;
          else if (/drop[-\s]*a\b|baritone/i.test(text)) explicitTonicHz = 110;
          else if (/drop[-\s]*d\b/i.test(text)) explicitTonicHz = 147;
          else if (/eb\s*standard|half[-\s]*step/i.test(text)) explicitTonicHz = 156;
          else if (/e\s*standard/i.test(text)) explicitTonicHz = 165;

          // Parse 6-line ASCII guitar tab rows & PM--- markers
          var tabLines = [];
          var pmChars = 0, totalTabCols = 0;
          var flareHits = 0, slideBendHits = 0, noteHits = 0;
          for (var li = 0; li < lines.length; li++) {
            var ln = lines[li].trim();
            if (/^PM[-.\s|]+/i.test(ln)) {
              pmChars += ln.replace(/[^-.xX*]/g, "").length;
              continue;
            }
            var mTab = ln.match(/^([eEBGDAaCcFf][#b]?)\s*\|([-0-9hHpPsSbB\/\\~xX*|\s]+)\|?/);
            if (mTab && mTab[2].indexOf("-") >= 0 && mTab[2].length >= 8) {
              var sName = mTab[1];
              var body = mTab[2];
              tabLines.push({ str: sName, body: body });
              totalTabCols += body.length;
              var frets = body.match(/\d+/g);
              if (frets) noteHits += frets.length;
              var fl = body.match(/[hHpP]/g);
              if (fl) flareHits += fl.length;
              var sb = body.match(/[bB\/\\~]/g);
              if (sb) slideBendHits += sb.length;
              var mutes = body.match(/[xX]/g);
              if (mutes) pmChars += mutes.length * 2;
            }
          }

          // Detect tuning from lowest tab string when 6 lines exist
          if (!explicitTonicHz && tabLines.length >= 6) {
            var lowStr = tabLines[5].str.toUpperCase();
            if (lowStr === "D") explicitTonicHz = 147;
            else if (lowStr === "C#") explicitTonicHz = 139;
            else if (lowStr === "C") explicitTonicHz = 132;
            else if (lowStr === "B") explicitTonicHz = 124;
            else if (lowStr === "A") explicitTonicHz = 110;
            else if (lowStr === "EB") explicitTonicHz = 156;
            else if (lowStr === "E") explicitTonicHz = 165;
          }

          // Analyze vertical string stacking vs staggered single-string arpeggiation across first 6-line staff
          var stackedCols = 0, singleStrCols = 0, activeCols = 0;
          var stringOrder = [];
          if (tabLines.length >= 6) {
            var minCols = tabLines[0].body.length;
            for (var sIdx = 1; sIdx < 6; sIdx++) {
              if (tabLines[sIdx].body.length < minCols) minCols = tabLines[sIdx].body.length;
            }
            for (var col = 0; col < minCols; col++) {
              var hitCount = 0;
              var hitStr = -1;
              for (var st = 0; st < 6; st++) {
                var chC = tabLines[st].body.charAt(col);
                var prevC = col > 0 ? tabLines[st].body.charAt(col - 1) : "-";
                if (chC >= "0" && chC <= "9" && !(prevC >= "0" && prevC <= "9")) {
                  hitCount++;
                  hitStr = 5 - st; // 0 = lowest string .. 5 = highest string
                }
              }
              if (hitCount > 0) {
                activeCols++;
                if (hitCount >= 2) stackedCols++;
                else {
                  singleStrCols++;
                  if (stringOrder.length < 16) stringOrder.push(hitStr);
                }
              }
            }
          }

          var letRingBps = activeCols > 0 ? Math.trunc((singleStrCols * 10000) / activeCols) : 4500;
          var palmMuteBps = totalTabCols > 0
            ? Math.min(10000, Math.trunc((pmChars * 60000) / Math.max(1, totalTabCols)))
            : (/palm|chug|pm\b/i.test(text) ? 4200 : 1200);

          // Parse section-tagged & untagged chord tokens (Exclusion Fence ignores non-chord prose words!)
          var secChords = { verse: [], chorus: [], bridge: [], all: [] };
          var seenSections = [];
          var curSec = "all";
          var hasSusAdd9 = /\b[A-GivIV]+[#b]*(?:sus2|sus4|add9)\b/.test(text);
          var hasPower5 = /\b[A-G][#b]?5\b/.test(text);
          var hasDom7 = /\b(?:V7|[A-G][#b]?7)\b/.test(text);

          for (var i = 0; i < lines.length; i++) {
            var rawL = lines[i].trim();
            if (!rawL || /^[eEBGDAaCcFf][#b]?\s*\|/.test(rawL) || /^PM[-.\s]/i.test(rawL)) continue;
            var mSec = rawL.match(/^\[?\s*(intro|verse\s*\d*|pre[-\s]*chorus|pre|chorus\s*\d*|hook|bridge|solo|breakdown|outro)\s*\]?\s*[:=-]?\s*(.*)$/i);
            var bodyL = rawL;
            if (mSec) {
              var sk = mSec[1].toLowerCase();
              seenSections.push(sk);
              if (sk.indexOf("verse") === 0 || sk.indexOf("intro") === 0) curSec = "verse";
              else if (sk.indexOf("chorus") === 0 || sk.indexOf("hook") === 0) curSec = "chorus";
              else if (sk.indexOf("bridge") === 0 || sk.indexOf("solo") === 0 || sk.indexOf("pre") === 0) curSec = "bridge";
              else curSec = "all";
              bodyL = mSec[2] || "";
            } else if (/^(?:artist|title|song|tuning|tempo|key|meter|author|album)\s*[:=]/i.test(rawL)) {
              // Exclusion Fence: skip header metadata lines completely so no title letters or Drop-D tags leak as chords
              continue;
            }
            bodyL = bodyL.replace(/\bdrop[-\s]*[A-G][#b]?\b/gi, " ");
            var rawToks = bodyL.split(/[\s|\->–—,/]+/);
            for (var t = 0; t < rawToks.length; t++) {
              var parsed = parseChordToken(rawToks[t]);
              if (parsed) {
                secChords.all.push(parsed);
                if (curSec !== "all") secChords[curSec].push(parsed);
              }
            }
          }

          // Convert parsed tokens to ROMAN_PALETTE_16 indices
          var namedOnly = [];
          for (var n = 0; n < secChords.all.length; n++) {
            if (secChords.all[n].kind === "named") namedOnly.push(secChords.all[n]);
          }
          var inferredKey = namedOnly.length > 0
            ? inferHomeKeyFromNamedChords(namedOnly)
            : { tonicPc: 2, isMinor: 1, tonicHz: explicitTonicHz || 147 };
          var tonicHz = explicitTonicHz || inferredKey.tonicHz || 147;
          var isMinor = inferredKey.isMinor;

          function toRomanIndices(listIn) {
            var out = [];
            for (var k = 0; k < listIn.length; k++) {
              var item = listIn[k];
              if (item.kind === "roman") {
                out.push(item.romanIdx);
                if (k === 0 && item.romanIdx === 1) isMinor = 0;
              } else {
                var semi = ((item.pc - inferredKey.tonicPc) % 12 + 12) % 12;
                if (item.isDom7 && semi === 7) out.push(12);
                else if (item.isMinor) out.push(SEMI_TO_ROMAN_MINOR_12[semi]);
                else if (item.isPower5) out.push(inferredKey.isMinor ? (semi === 0 ? 0 : SEMI_TO_ROMAN_MAJOR_12[semi]) : SEMI_TO_ROMAN_MAJOR_12[semi]);
                else out.push(SEMI_TO_ROMAN_MAJOR_12[semi]);
              }
            }
            return out;
          }

          var allRom = toRomanIndices(secChords.all);
          var verseRom = toRomanIndices(secChords.verse);
          var chorusRom = toRomanIndices(secChords.chorus);
          if (allRom.length === 0) allRom = [13, 5, 9, 0];
          var primaryRom = chorusRom.length >= 2 ? chorusRom : (verseRom.length >= 2 ? verseRom : allRom);
          var mined = mineInverseL02Progression(primaryRom);

          var verseCx1 = verseRom.length >= 2 ? progOps.encodeCustomProg16([
            verseRom[0], verseRom[1 % verseRom.length], verseRom[2 % verseRom.length], verseRom[3 % verseRom.length]
          ]) : -1;
          var chorusCx1 = (chorusRom.length >= 2 || !mined.exactL02) ? mined.cx1Code16 : -1;

          // Map extracted musical cues -> Genre29, MacroForm14, AX1, GX1, BX1
          if (!timeSig) timeSig = "4_4";
          var genreId = "grunge_seattle";
          if (timeSig === "7_8" || timeSig === "5_4") genreId = "grunge_odd7";
          else if (timeSig === "12_8") genreId = "apc_duplex12";
          else if (hasDom7 && primaryRom.indexOf(9) >= 0 && primaryRom.indexOf(12) >= 0) genreId = "chicago_blues";
          else if (tonicHz <= 124) genreId = "staind_baritone";
          else if (palmMuteBps >= 4800 || primaryRom.indexOf(2) >= 0 || primaryRom.indexOf(10) >= 0) genreId = "grunge_sludge";
          else if (tonicHz === 156 || (hasSusAdd9 && letRingBps < 4500)) genreId = "pumpkins_dream";
          else if (!isMinor && letRingBps >= 5500) genreId = "alt_indie90s";

          var macroForm = "quiet_loud";
          var secJoin = seenSections.join(",");
          if (genreId === "chicago_blues") macroForm = "blues_12bar";
          else if (/breakdown/.test(secJoin)) macroForm = "nu_hybrid_drop";
          else if (seenSections.length > 0 && seenSections[0].indexOf("chorus") === 0) macroForm = "chorus_first";
          else if (/pre/.test(secJoin) && /hook|post/.test(secJoin)) macroForm = "postgrunge_hook";
          else if (tonicHz <= 132 && palmMuteBps >= 3500) macroForm = "baritone_trio";
          else if (genreId === "pumpkins_dream") macroForm = "tease_slam";
          else if (genreId === "grunge_sludge") macroForm = "sludge_doom_harmony";

          var verseArpMode = letRingBps >= 6000 ? (hasSusAdd9 ? 3 : 1) : (palmMuteBps >= 5000 ? 5 : 2);
          if (stringOrder.length >= 4 && stringOrder[0] === 0 && stringOrder[1] >= 2 && stringOrder[2] === 1) {
            verseArpMode = 4; // Alternating Travis / wide skip
          }
          var chugBuildLevel = palmMuteBps >= 5000 ? 3 : (palmMuteBps >= 2500 ? 2 : 1);
          var phraseArc8Mode = (flareHits + slideBendHits >= 3) ? 2 : 1;
          var wellA = hasSusAdd9 ? 2 : (primaryRom.indexOf(2) >= 0 ? 4 : 3);
          var wellB = hasPower5 ? 1 : 0;

          return buildCompleteStyleRig({
            id: "peeled_" + genreId + "_" + tonicHz,
            title: "Peeled " + timeSig.replace("_", "/") + " Style (" + tonicHz + " Hz • " + mined.summary + ")",
            packId: "custom_peeled",
            genreId: genreId,
            tonicHz: tonicHz,
            isMinor: isMinor,
            bpm: bpm || findGenreObj(genreId).defaultBpm || 118,
            timeSig: timeSig,
            macroForm: macroForm,
            progSeed: mined.progSeed,
            verseCx1: verseCx1,
            chorusCx1: chorusCx1,
            verseArpMode: verseArpMode,
            phraseArc8Mode: phraseArc8Mode,
            chugBuildLevel: chugBuildLevel,
            flareStyle: slideBendHits > flareHits ? 1 : 0,
            wellA: wellA,
            wellB: wellB,
            topology: 3,
            barCount: Math.max(4, allRom.length),
            letRingBps: letRingBps,
            palmMuteBps: palmMuteBps,
            quietDensityBps: letRingBps >= 5000 ? 2100 : 2800,
            loudDensityBps: hasPower5 || palmMuteBps >= 3500 ? 6400 : 4900,
            exactL02Match: mined.exactL02
          });
        }

        // ---- 5. Four-Layer Zero-Float Multi-Track MIDI Peeler (.mid -> StyleRig) ----
        function peelMidiBytes(u8OrDecoded) {
          var dec = (u8OrDecoded && Array.isArray(u8OrDecoded.notes))
            ? u8OrDecoded
            : midiOps.decodeMidiJi(u8OrDecoded);
          var notes = dec.notes || [];
          var ppq = Math.max(1, Math.trunc(dec.ppq || 240));
          var bpm = clampInt(dec.bpm || 120, 40, 800);
          var tsNum = Math.trunc(dec.timeSigNum || 4);
          var tsDen = Math.trunc(dec.timeSigDen || 4);

          var timeSig = "4_4";
          var pulsesPerBar = 8;
          if (tsNum === 7 && tsDen === 8) { timeSig = "7_8"; pulsesPerBar = 7; }
          else if (tsNum === 6 && tsDen === 8) { timeSig = "6_8"; pulsesPerBar = 6; }
          else if (tsNum === 12 && tsDen === 8) { timeSig = "12_8"; pulsesPerBar = 12; }
          else if (tsNum === 3 && tsDen === 4) { timeSig = "3_4"; pulsesPerBar = 6; }
          else if (tsNum === 5 && tsDen === 4) { timeSig = "5_4"; pulsesPerBar = 10; }

          var pulseTicks = tsDen === 8 ? Math.max(1, Math.trunc(ppq / 2)) : Math.max(1, Math.trunc(ppq / 2));
          var barTicks = Math.max(1, pulsesPerBar * pulseTicks);

          if (notes.length === 0) {
            return buildCompleteStyleRig({ id: "peeled_empty_midi", bpm: bpm, timeSig: timeSig });
          }

          // Layer 1A: 12-bin integer pitch-class + Beat-1/final-bar bass histogram -> tonic & Minor/Major
          var pcHist = new Int32Array(12);
          var bassHist = new Int32Array(12);
          var maxTick = 1;
          for (var i = 0; i < notes.length; i++) {
            var endT = notes[i].startTick + notes[i].durTicks;
            if (endT > maxTick) maxTick = endT;
          }
          var totalBars = clampInt(Math.trunc((maxTick + barTicks - 1) / barTicks), 1, 512);
          var lowestMidiPitch = 127;

          for (var ni = 0; ni < notes.length; ni++) {
            var nt = notes[ni];
            if (nt.isDrum) continue;
            var pc = ((nt.midiNote % 12) + 12) % 12;
            var durWeight = clampInt(Math.trunc((nt.durTicks * 4) / Math.max(1, pulseTicks)), 1, 16);
            pcHist[pc] += durWeight;
            if (nt.midiNote < lowestMidiPitch) lowestMidiPitch = nt.midiNote;
            var isBassNote = (nt.midiNote <= 52 || (nt.program >= 32 && nt.program <= 39));
            if (isBassNote) {
              var relBarTick = nt.startTick % barTicks;
              var onDownbeat = relBarTick < Math.max(12, Math.trunc(pulseTicks / 2));
              var inFinalBars = nt.startTick >= Math.max(0, (totalBars - 2) * barTicks);
              bassHist[pc] += durWeight * (inFinalBars ? 4 : (onDownbeat ? 3 : 1));
            }
          }

          var bestPc = 2, bestMinor = 1, bestKeyScore = -1;
          for (var root = 0; root < 12; root++) {
            var baseAnchor = bassHist[root] * 5 + pcHist[root] * 3;
            var scMin = baseAnchor + pcHist[(root + 3) % 12] * 4;
            var scMaj = baseAnchor + pcHist[(root + 4) % 12] * 4;
            for (var s = 0; s < 12; s++) {
              var idxPc = (root + s) % 12;
              scMin += pcHist[idxPc] * MINOR_PROFILE_12[s];
              scMaj += pcHist[idxPc] * MAJOR_PROFILE_12[s];
            }
            if (scMin >= scMaj && scMin > bestKeyScore) {
              bestKeyScore = scMin; bestPc = root; bestMinor = 1;
            } else if (scMaj > scMin && scMaj > bestKeyScore) {
              bestKeyScore = scMaj; bestPc = root; bestMinor = 0;
            }
          }
          var tonicHz = PC_TO_ROMAN_TONIC(bestPc, lowestMidiPitch);

          // Layer 1B & Layer 4: Per-bar root extraction, active stem masks, density bps & let-ring / palm-mute stats
          var barRoman = new Int32Array(totalBars);
          var barDensity = new Int32Array(totalBars);
          var barStemMask = new Int32Array(totalBars);
          var kickSlotHits = new Int32Array(8);
          var snareHits = 0, openHatRideHits = 0, tripletKickHits = 0, totalKickHits = 0;
          var prevKickTick = -99999;
          var overlapNotes = 0, shortMuteNotes = 0, pitchedCount = 0, bendInflections = 0;
          var gmDistHints = 0, gmCleanHints = 0;
          var quietStrongDegHist = new Int32Array(12);
          var loudStrongDegHist = new Int32Array(12);

          // Bucket notes by bar
          var barBuckets = [];
          for (var b = 0; b < totalBars; b++) barBuckets.push([]);
          for (var k = 0; k < notes.length; k++) {
            var bIdx = clampInt(Math.trunc(notes[k].startTick / barTicks), 0, totalBars - 1);
            barBuckets[bIdx].push(notes[k]);
          }

          for (var bi = 0; bi < totalBars; bi++) {
            var bucket = barBuckets[bi];
            var barPcW = new Int32Array(12);
            var barBassPc = -1, barBassMax = 0;
            var stemM = 0;
            var pitchEndPrev = -1;

            for (var m = 0; m < bucket.length; m++) {
              var ev = bucket[m];
              if (ev.isDrum) {
                stemM |= 8;
                var dn = ev.drumNote || ev.midiNote;
                var relSlot8 = clampInt(Math.trunc(((ev.startTick % barTicks) * 8) / barTicks), 0, 7);
                if (dn === 35 || dn === 36) {
                  totalKickHits++;
                  kickSlotHits[relSlot8]++;
                  var dtKick = ev.startTick - prevKickTick;
                  if (dtKick > 10 && dtKick <= Math.trunc((pulseTicks * 3) / 4)) tripletKickHits++;
                  prevKickTick = ev.startTick;
                } else if (dn === 37 || dn === 38 || dn === 40) {
                  snareHits++;
                } else if (dn === 46 || dn === 49 || dn === 51 || dn === 52 || dn === 55 || dn === 57) {
                  openHatRideHits++;
                }
                continue;
              }

              pitchedCount++;
              if (ev.bend14 !== undefined && Math.abs(ev.bend14 - 8192) > 220) bendInflections++;
              if (ev.program >= 29 && ev.program <= 31) gmDistHints++;
              else if (ev.program >= 24 && ev.program <= 27) gmCleanHints++;

              var pClass = ((ev.midiNote % 12) + 12) % 12;
              barPcW[pClass] += clampInt(Math.trunc((ev.durTicks * 2) / Math.max(1, pulseTicks)), 1, 12);

              if (ev.midiNote <= 50 || (ev.program >= 32 && ev.program <= 39)) {
                stemM |= 4;
                var bw = (ev.startTick % barTicks < pulseTicks) ? 4 : 2;
                if (bw > barBassMax) { barBassMax = bw; barBassPc = pClass; }
              } else {
                if (ev.midiNote >= 64) stemM |= 1;
                else stemM |= 2;
                if (ev.startTick < pitchEndPrev - Math.trunc(pulseTicks / 4)) overlapNotes++;
                if (ev.durTicks <= Math.trunc((pulseTicks * 3) / 5)) shortMuteNotes++;
                if (ev.startTick + ev.durTicks > pitchEndPrev) pitchEndPrev = ev.startTick + ev.durTicks;
              }
            }

            barStemMask[bi] = stemM;
            barDensity[bi] = clampInt(Math.trunc((bucket.length * 10000) / Math.max(1, pulsesPerBar * 4)), 0, 10000);

            // Determine bar chord root + minor/major quality
            var rootPc = barBassPc >= 0 ? barBassPc : bestPc;
            if (barBassPc < 0) {
              var topW = -1;
              for (var p = 0; p < 12; p++) {
                if (barPcW[p] > topW) { topW = barPcW[p]; rootPc = p; }
              }
            }
            var hasMin3 = barPcW[(rootPc + 3) % 12];
            var hasMaj3 = barPcW[(rootPc + 4) % 12];
            var hasFlat7 = barPcW[(rootPc + 10) % 12];
            var semiRel = ((rootPc - bestPc) % 12 + 12) % 12;
            var chIsMin = hasMin3 > hasMaj3 ? 1 : (hasMaj3 > hasMin3 ? 0 : (semiRel === 0 ? bestMinor : 0));
            if (!chIsMin && semiRel === 7 && hasFlat7 > 0) barRoman[bi] = 12;
            else if (chIsMin) barRoman[bi] = SEMI_TO_ROMAN_MINOR_12[semiRel];
            else barRoman[bi] = SEMI_TO_ROMAN_MAJOR_12[semiRel];

            // Strong-beat melodic degree histogram relative to active bar root (for GX1 Wells A & B)
            var isLoudBar = barDensity[bi] >= 3800;
            for (var q = 0; q < bucket.length; q++) {
              var mn = bucket[q];
              if (mn.isDrum || mn.midiNote <= 50) continue;
              var relDeg12 = (((mn.midiNote % 12) - rootPc) % 12 + 12) % 12;
              if (isLoudBar) loudStrongDegHist[relDeg12]++;
              else quietStrongDegHist[relDeg12]++;
            }
          }

          // Split quiet vs loud bars to extract distinct Verse & Chorus 4-bar chord cycles
          var quietSeq = [], loudSeq = [];
          var quietSum = 0, quietCnt = 0, loudSum = 0, loudCnt = 0;
          for (var sbi = 0; sbi < totalBars; sbi++) {
            if (barDensity[sbi] < 3600) {
              quietSum += barDensity[sbi]; quietCnt++;
              if (quietSeq.length < 8) quietSeq.push(barRoman[sbi]);
            } else {
              loudSum += barDensity[sbi]; loudCnt++;
              if (loudSeq.length < 8) loudSeq.push(barRoman[sbi]);
            }
          }
          var allBarRom = [];
          for (var ari = 0; ari < Math.min(8, totalBars); ari++) allBarRom.push(barRoman[ari]);
          var primarySeq = compress4BarCycle(loudSeq.length >= 2 ? loudSeq : allBarRom);
          var verseSeq = quietSeq.length >= 2 ? compress4BarCycle(quietSeq) : [];
          var minedMidi = mineInverseL02Progression(primarySeq);

          // Pocket bitmask from 8-slot kick+snare pulse grid
          var pocket8 = 0;
          var kickThresh = Math.max(1, Math.trunc(totalBars / 4));
          for (var sl = 0; sl < 8; sl++) {
            if (kickSlotHits[sl] >= kickThresh) pocket8 |= (1 << sl);
          }
          if ((pocket8 & 1) === 0) pocket8 |= 1;

          var letRingBpsM = pitchedCount > 0 ? Math.trunc((overlapNotes * 10000) / pitchedCount) : 3500;
          var palmMuteBpsM = pitchedCount > 0 ? Math.trunc((shortMuteNotes * 10000) / pitchedCount) : 1800;
          var tripletKickBps = totalKickHits > 0 ? Math.trunc((tripletKickHits * 10000) / totalKickHits) : 0;
          var quietAvg = quietCnt > 0 ? Math.trunc(quietSum / quietCnt) : 2200;
          var loudAvg = loudCnt > 0 ? Math.trunc(loudSum / loudCnt) : 5600;

          // Select Genre, MacroForm14, AX1, BX1, GX1 from extracted pure-integer metrics
          var genreM = "grunge_seattle";
          if (timeSig === "7_8" || timeSig === "5_4") genreM = "grunge_odd7";
          else if (timeSig === "12_8") genreM = "apc_duplex12";
          else if (tonicHz <= 124) genreM = "staind_baritone";
          else if (gmCleanHints > gmDistHints * 2 && !bestMinor) genreM = "alt_indie90s";
          else if (palmMuteBpsM >= 4500) genreM = "grunge_sludge";
          else if (loudAvg >= 6500 && letRingBpsM >= 4000) genreM = "pumpkins_dream";

          var macroM = "quiet_loud";
          if (loudCnt > 0 && quietCnt > 0 && loudAvg - quietAvg >= 2600) {
            macroM = barDensity[0] >= 4200 ? "chorus_first" : "quiet_loud";
          } else if (palmMuteBpsM >= 4200 && tripletKickBps >= 1200) {
            macroM = "nu_hybrid_drop";
          } else if (tonicHz <= 132) {
            macroM = "baritone_trio";
          } else if (quietCnt >= loudCnt * 2) {
            macroM = "post_arch";
          } else {
            macroM = "postgrunge_hook";
          }

          var wellAM = pickGravityWellFromHist12(quietStrongDegHist, 3);
          var wellBM = pickGravityWellFromHist12(loudStrongDegHist, 1);

          return buildCompleteStyleRig({
            id: "peeled_midi_" + genreM + "_" + bpm,
            title: "Peeled MIDI Style (" + bpm + " BPM • " + timeSig.replace("_", "/") + " • " + minedMidi.summary + ")",
            packId: "custom_peeled",
            genreId: genreM,
            tonicHz: tonicHz,
            isMinor: bestMinor,
            bpm: bpm,
            timeSig: timeSig,
            macroForm: macroM,
            progSeed: minedMidi.progSeed,
            verseCx1: verseSeq.length >= 2 ? progOps.encodeCustomProg16([
              verseSeq[0], verseSeq[1 % verseSeq.length], verseSeq[2 % verseSeq.length], verseSeq[3 % verseSeq.length]
            ]) : -1,
            chorusCx1: minedMidi.exactL02 ? -1 : minedMidi.cx1Code16,
            pocketMask8: pocket8,
            verseArpMode: letRingBpsM >= 4500 ? 1 : (palmMuteBpsM >= 4500 ? 5 : 2),
            phraseArc8Mode: bendInflections >= 4 ? 2 : 1,
            chugBuildLevel: palmMuteBpsM >= 4200 ? 3 : (palmMuteBpsM >= 2000 ? 2 : 1),
            doubleKickMode: tripletKickBps >= 1800 ? 3 : (tripletKickBps >= 600 ? 2 : 1),
            chorusCymbalEnergy: openHatRideHits >= totalBars * 2 ? 3 : 2,
            wellA: wellAM,
            wellB: wellBM,
            topology: 3,
            barCount: totalBars,
            letRingBps: letRingBpsM,
            palmMuteBps: palmMuteBpsM,
            quietDensityBps: quietAvg,
            loudDensityBps: loudAvg,
            tripletKickBps: tripletKickBps,
            exactL02Match: minedMidi.exactL02
          });
        }

        function PC_TO_ROMAN_TONIC(pc, lowestMidi) {
          var baseHz = PC_TO_TONIC_HZ_12[pc % 12];
          if (lowestMidi <= 37 && baseHz >= 147) {
            return snapStudioTonicHz(Math.trunc(baseHz / 2) < 110 ? 110 : baseHz);
          }
          if (lowestMidi >= 55 && baseHz <= 147) {
            return snapStudioTonicHz(baseHz * 2);
          }
          return baseHz;
        }

        function compress4BarCycle(seq) {
          if (!seq || seq.length === 0) return [13, 5, 9, 0];
          if (seq.length <= 4) return seq;
          // If 2-bar harmonic rhythm (A, A, B, B, C, C, D, D), compress pairs cleanly
          if (seq.length >= 8 && seq[0] === seq[1] && seq[2] === seq[3]) {
            return [seq[0], seq[2], seq[4], seq[6]];
          }
          return [seq[0], seq[1], seq[2], seq[3]];
        }

        function pickGravityWellFromHist12(hist12, fallbackWell) {
          if (!hist12) return fallbackWell;
          var deg2 = hist12[2], deg1 = hist12[1], deg34 = hist12[3] + hist12[4], deg07 = hist12[0] + hist12[7];
          if (deg1 > deg2 && deg1 * 3 > deg07) return 4; // Phrygian dark b2
          if (deg2 * 2 >= deg34 && deg2 > 0) return 2;   // Dream add9 / sus2
          if (deg34 >= deg07) return 1;                  // Anthem 3rd + 5th hook
          return deg07 > 0 ? 3 : fallbackWell;           // Pedal root + 5th drone
        }

        // ---- 6. 6-Pack Embedded Chiral16 Music Style Atlas (36 Zero-Melody Style Rigs) ----
        var EMBEDDED_STYLE_PACKS_6 = [
          {
            id: "pack_pnw_grunge",
            title: "90s Pacific NW Grunge & Quiet/Loud",
            era: "1991-1996 • Drop-D / Eb3 • Let-Ring Verses -> 4x12 Fuzz Chorus",
            styles: [
              buildCompleteStyleRig({
                id: "pnw_seattle_quiet_loud", title: "Seattle Quiet/Loud Drop-D", packId: "pack_pnw_grunge",
                genreId: "grunge_seattle", tonicHz: 147, bpm: 118, timeSig: "4_4", macroForm: "quiet_loud",
                progSeed: [-27, -17], verseCx1: 2056, chorusCx1: 2381, riffSeed: [7, 5], pocketMask8: 181,
                verseArpMode: 1, phraseArc8Mode: 1, chugBuildLevel: 2, distPreset: "tight_modern", fxPreset: "tight_slap_arena"
              }),
              buildCompleteStyleRig({
                id: "pnw_phrygian_sludge", title: "SVT Drone & Phrygian 4th Harmony", packId: "pack_pnw_grunge",
                genreId: "grunge_sludge", tonicHz: 147, bpm: 98, timeSig: "4_4", macroForm: "sludge_doom_harmony",
                progSeed: [-56, -50], verseCx1: 3074, chorusCx1: 3842, riffSeed: [9, 7], pocketMask8: 149,
                verseArpMode: 3, phraseArc8Mode: 2, chugBuildLevel: 3, wellA: 4, wellB: 3, distPreset: "tight_modern", cymPreset: "dark_hammer_20"
              }),
              buildCompleteStyleRig({
                id: "pnw_halfstep_anthem", title: "Eb3 Half-Step Arena Chorus-First", packId: "pack_pnw_grunge",
                genreId: "grunge_seattle", tonicHz: 156, bpm: 132, timeSig: "4_4", macroForm: "chorus_first",
                progSeed: [-24, -11], verseCx1: -1, chorusCx1: 3733, riffSeed: [11, 8], pocketMask8: 213,
                verseArpMode: 2, phraseArc8Mode: 2, chugBuildLevel: 2, distPreset: "chebyshev_sing"
              }),
              buildCompleteStyleRig({
                id: "pnw_acoustic_unplugged", title: "Eb3 Acoustic-to-Tube Unplugged Ballad", packId: "pack_pnw_grunge",
                genreId: "alt_indie90s", tonicHz: 156, bpm: 94, timeSig: "4_4", macroForm: "baritone_trio",
                progSeed: [-27, -17], verseCx1: 2056, chorusCx1: 3733, riffSeed: [8, 5], pocketMask8: 149,
                verseArpMode: 4, phraseArc8Mode: 1, chugBuildLevel: 1, distPreset: "silver_tube", fxPreset: "tight_slap_arena"
              }),
              buildCompleteStyleRig({
                id: "pnw_dropd_syncopated_hook", title: "Drop-D Syncopated Stop-Time Hook", packId: "pack_pnw_grunge",
                genreId: "grunge_seattle", tonicHz: 147, bpm: 126, timeSig: "4_4", macroForm: "postgrunge_hook",
                progSeed: [-21, -8], verseCx1: 2056, chorusCx1: 3925, riffSeed: [13, 8], pocketMask8: 185,
                verseArpMode: 2, phraseArc8Mode: 2, chugBuildLevel: 3, distPreset: "tight_modern"
              }),
              buildCompleteStyleRig({
                id: "pnw_bronze_midtempo_swirl", title: "D3 Rotary Chorus -> Heavy Bridge Climb", packId: "pack_pnw_grunge",
                genreId: "grunge_seattle", tonicHz: 147, bpm: 112, timeSig: "4_4", macroForm: "tease_slam",
                progSeed: [-19, -11], verseCx1: 3600, chorusCx1: 2381, riffSeed: [12, 7], pocketMask8: 173,
                verseArpMode: 3, phraseArc8Mode: 2, chugBuildLevel: 2, distPreset: "chebyshev_sing", fxPreset: "tight_slap_arena", cymPreset: "arena_rock_18"
              })
            ]
          },
          {
            id: "pack_alt_baritone",
            title: "Alt-Metal, Baritone & Post-Grunge",
            era: "1998-2007 • A2..C#3 • 2-Bar Pedal Tension & Breakdown Drops",
            styles: [
              buildCompleteStyleRig({
                id: "alt_baritone_cliff", title: "A2 Baritone Pedal -> Cliff Wall", packId: "pack_alt_baritone",
                genreId: "staind_baritone", tonicHz: 110, bpm: 106, timeSig: "4_4", macroForm: "baritone_trio",
                progSeed: [-45, -25], verseCx1: 3840, chorusCx1: 2381, riffSeed: [10, 7], pocketMask8: 165,
                verseArpMode: 3, phraseArc8Mode: 1, chugBuildLevel: 3, doubleKickMode: 2, distPreset: "chebyshev_sing"
              }),
              buildCompleteStyleRig({
                id: "alt_duplex_12_8", title: "C#3 12/8 Duplex Polyrhythm", packId: "pack_alt_baritone",
                genreId: "apc_duplex12", tonicHz: 139, bpm: 136, timeSig: "12_8", macroForm: "post_arch",
                progSeed: [-27, -17], verseCx1: -1, chorusCx1: -1, riffSeed: [17, 12], pocketMask8: 153,
                verseArpMode: 1, phraseArc8Mode: 2, chugBuildLevel: 2, wellA: 2, wellB: 1, fxPreset: "lush_cathedral"
              }),
              buildCompleteStyleRig({
                id: "alt_nu_hybrid_drop", title: "Drop-C Clean Motif -> Chug Breakdown", packId: "pack_alt_baritone",
                genreId: "grunge_seattle", tonicHz: 132, bpm: 112, timeSig: "4_4", macroForm: "nu_hybrid_drop",
                progSeed: [-21, -8], verseCx1: 3600, chorusCx1: 3925, riffSeed: [7, 4], pocketMask8: 185,
                verseArpMode: 5, phraseArc8Mode: 2, chugBuildLevel: 3, doubleKickMode: 3, distPreset: "tight_modern"
              }),
              buildCompleteStyleRig({
                id: "alt_postgrunge_anthem", title: "C#3 Radio Anthem Hook & Octave Tag", packId: "pack_alt_baritone",
                genreId: "grunge_seattle", tonicHz: 139, bpm: 134, timeSig: "4_4", macroForm: "postgrunge_hook",
                progSeed: [-24, -11], verseCx1: 2056, chorusCx1: 2453, riffSeed: [11, 7], pocketMask8: 213,
                verseArpMode: 1, phraseArc8Mode: 2, chugBuildLevel: 2, doubleKickMode: 1, distPreset: "chebyshev_sing"
              }),
              buildCompleteStyleRig({
                id: "alt_dropb_triplet_gallop", title: "Bb2 Baritone Triplet Double-Kick Gallop", packId: "pack_alt_baritone",
                genreId: "staind_baritone", tonicHz: 117, bpm: 124, timeSig: "4_4", macroForm: "nu_hybrid_drop",
                progSeed: [-56, -50], verseCx1: 3840, chorusCx1: 3925, riffSeed: [15, 11], pocketMask8: 189,
                verseArpMode: 5, phraseArc8Mode: 2, chugBuildLevel: 3, doubleKickMode: 3, distPreset: "tight_modern"
              }),
              buildCompleteStyleRig({
                id: "alt_melodic_6_8_ballad", title: "C3 6/8 Clean Arpeggio -> Heavy Chorus", packId: "pack_alt_baritone",
                genreId: "staind_baritone", tonicHz: 132, bpm: 102, timeSig: "6_8", macroForm: "quiet_loud",
                progSeed: [-27, -17], verseCx1: 2056, chorusCx1: 2381, riffSeed: [9, 6], pocketMask8: 153,
                verseArpMode: 3, phraseArc8Mode: 1, chugBuildLevel: 2, distPreset: "chebyshev_sing", fxPreset: "lush_cathedral"
              })
            ]
          },
          {
            id: "pack_shoegaze_wall",
            title: "Siamese Wall, Post-Rock & DQF Silver-Pell",
            era: "Op-Amp Big-Muff Sustain • 17:12 Silver-Pell Odyssey • Add9 Cathedral",
            styles: [
              buildCompleteStyleRig({
                id: "dqf_silver_pell_odyssey", title: "DQF Silver-Pell Quadrature Odyssey", packId: "pack_shoegaze_wall",
                genreId: "dqf_silver_pell", tonicHz: 147, bpm: 122, timeSig: "4_4", macroForm: "post_arch",
                progSeed: [-27, -17], verseCx1: 2056, chorusCx1: 2453, riffSeed: [17, 12], pocketMask8: 173,
                verseArpMode: 3, phraseArc8Mode: 2, chugBuildLevel: 2, wellA: 2, wellB: 1, chorusCymbalEnergy: 3,
                distPreset: "chebyshev_sing", fxPreset: "silver_solo", cymPreset: "siamese_swell_19"
              }),
              buildCompleteStyleRig({
                id: "wall_siamese_tease", title: "Eb3 Tease -> Op-Amp Fuzz Slam", packId: "pack_shoegaze_wall",
                genreId: "pumpkins_dream", tonicHz: 156, bpm: 128, timeSig: "4_4", macroForm: "tease_slam",
                progSeed: [-19, -11], verseCx1: -1, chorusCx1: 2453, riffSeed: [14, 9], pocketMask8: 213,
                verseArpMode: 3, phraseArc8Mode: 2, chugBuildLevel: 2, wellA: 2, wellB: 1,
                distPreset: "siamese_lead", fxPreset: "lush_cathedral", cymPreset: "siamese_swell_19"
              }),
              buildCompleteStyleRig({
                id: "wall_post_crescendo", title: "Linear Post-Rock Crescendo Arch", packId: "pack_shoegaze_wall",
                genreId: "pumpkins_dream", tonicHz: 165, bpm: 116, timeSig: "6_8", macroForm: "post_arch",
                progSeed: [-27, -17], verseCx1: -1, chorusCx1: -1, riffSeed: [12, 7], pocketMask8: 169,
                verseArpMode: 1, phraseArc8Mode: 1, chugBuildLevel: 1, chorusCymbalEnergy: 3,
                distPreset: "siamese_lead", fxPreset: "lush_cathedral", cymPreset: "siamese_swell_19"
              }),
              buildCompleteStyleRig({
                id: "wall_octavia_lead", title: "Siamese Op-Amp Sustain & Post-Grunge Tag", packId: "pack_shoegaze_wall",
                genreId: "pumpkins_dream", tonicHz: 147, bpm: 138, timeSig: "4_4", macroForm: "postgrunge_hook",
                progSeed: [-24, -11], verseCx1: -1, chorusCx1: 2381, riffSeed: [17, 10], pocketMask8: 217,
                verseArpMode: 2, phraseArc8Mode: 2, chugBuildLevel: 2, distPreset: "siamese_lead"
              }),
              buildCompleteStyleRig({
                id: "wall_dream_add9_glide", title: "E3 Lush Add9 Glide & Phaser Cathedral", packId: "pack_shoegaze_wall",
                genreId: "pumpkins_dream", tonicHz: 165, bpm: 108, timeSig: "4_4", macroForm: "quiet_loud",
                progSeed: [-19, -11], verseCx1: 2056, chorusCx1: 2453, riffSeed: [11, 8], pocketMask8: 177,
                verseArpMode: 3, phraseArc8Mode: 1, chugBuildLevel: 1, wellA: 2, wellB: 1,
                distPreset: "siamese_lead", fxPreset: "lush_cathedral"
              }),
              buildCompleteStyleRig({
                id: "wall_desert_fuzz_groove", title: "C3 Desert Heavy Stack & SVT Lock", packId: "pack_shoegaze_wall",
                genreId: "grunge_sludge", tonicHz: 132, bpm: 100, timeSig: "4_4", macroForm: "sludge_doom_harmony",
                progSeed: [-45, -25], verseCx1: 3074, chorusCx1: 3842, riffSeed: [13, 9], pocketMask8: 157,
                verseArpMode: 5, phraseArc8Mode: 2, chugBuildLevel: 3, distPreset: "tight_modern", cymPreset: "dark_hammer_20"
              }),
              buildCompleteStyleRig({
                id: "wall_tremolo_horizon", title: "G3 12/8 Tremolo Horizon Crescendo", packId: "pack_shoegaze_wall",
                genreId: "pumpkins_dream", tonicHz: 198, bpm: 122, timeSig: "12_8", macroForm: "post_arch",
                progSeed: [-27, -17], verseCx1: -1, chorusCx1: 2453, riffSeed: [16, 11], pocketMask8: 169,
                verseArpMode: 1, phraseArc8Mode: 2, chugBuildLevel: 2, chorusCymbalEnergy: 3,
                distPreset: "siamese_lead", fxPreset: "lush_cathedral", cymPreset: "siamese_swell_19"
              })
            ]
          },
          {
            id: "pack_odd_aksak",
            title: "Odd-Meter Aksak & Progressive Rock",
            era: "7/8 Aksak • 5/4 Quintuple • 3/4 Heavy Bronze Waltz",
            styles: [
              buildCompleteStyleRig({
                id: "odd_7_8_aksak", title: "7/8 Drop-D Aksak Riff (2+2+3)", packId: "pack_odd_aksak",
                genreId: "grunge_odd7", tonicHz: 147, bpm: 122, timeSig: "7_8", macroForm: "tease_slam",
                progSeed: [-21, -8], verseCx1: -1, chorusCx1: -1, riffSeed: [13, 9], pocketMask8: 85,
                verseArpMode: 5, phraseArc8Mode: 2, chugBuildLevel: 3, distPreset: "chebyshev_sing"
              }),
              buildCompleteStyleRig({
                id: "odd_5_4_prog", title: "5/4 Quintuple Polyrhythmic Climb", packId: "pack_odd_aksak",
                genreId: "apc_duplex12", tonicHz: 139, bpm: 126, timeSig: "5_4", macroForm: "post_arch",
                progSeed: [-45, -25], verseCx1: -1, chorusCx1: -1, riffSeed: [15, 11], pocketMask8: 173,
                verseArpMode: 1, phraseArc8Mode: 2, chugBuildLevel: 2, fxPreset: "lush_cathedral"
              }),
              buildCompleteStyleRig({
                id: "odd_3_4_bronze_waltz", title: "3/4 Heavy Bronze Waltz", packId: "pack_odd_aksak",
                genreId: "staind_baritone", tonicHz: 124, bpm: 134, timeSig: "3_4", macroForm: "quiet_loud",
                progSeed: [-27, -17], verseCx1: -1, chorusCx1: -1, riffSeed: [9, 6], pocketMask8: 149,
                verseArpMode: 4, phraseArc8Mode: 1, chugBuildLevel: 2, cymPreset: "dark_hammer_20"
              }),
              buildCompleteStyleRig({
                id: "odd_7_8_clean_tap_math", title: "E3 7/8 Clean Math-Arp -> Tube Drive", packId: "pack_odd_aksak",
                genreId: "grunge_odd7", tonicHz: 165, bpm: 136, timeSig: "7_8", macroForm: "funk_alt_dynamic",
                progSeed: [-19, -11], verseCx1: 2056, chorusCx1: 2453, riffSeed: [17, 12], pocketMask8: 91,
                verseArpMode: 4, phraseArc8Mode: 2, chugBuildLevel: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "odd_5_4_desert_march", title: "D3 5/4 Phrygian SVT March", packId: "pack_odd_aksak",
                genreId: "grunge_sludge", tonicHz: 147, bpm: 114, timeSig: "5_4", macroForm: "sludge_doom_harmony",
                progSeed: [-56, -50], verseCx1: 3074, chorusCx1: 3842, riffSeed: [11, 8], pocketMask8: 149,
                verseArpMode: 3, phraseArc8Mode: 2, chugBuildLevel: 3, wellA: 4, distPreset: "tight_modern"
              }),
              buildCompleteStyleRig({
                id: "odd_6_8_hemiola_slam", title: "C#3 6/8 Ammann Hemiola -> Arena Slam", packId: "pack_odd_aksak",
                genreId: "apc_duplex12", tonicHz: 139, bpm: 138, timeSig: "6_8", macroForm: "tease_slam",
                progSeed: [-24, -11], verseCx1: 3600, chorusCx1: 3925, riffSeed: [14, 9], pocketMask8: 169,
                verseArpMode: 2, phraseArc8Mode: 2, chugBuildLevel: 2, distPreset: "chebyshev_sing"
              })
            ]
          },
          {
            id: "pack_blues_septimal",
            title: "7-Limit Electric & Delta Blues",
            era: "7:4 Harmonic Seventh • 12-Bar I-IV-V7 • Class-A Tube Sag",
            styles: [
              buildCompleteStyleRig({
                id: "blues_chicago_12bar", title: "Chicago 7-Limit 12-Bar Shuffle", packId: "pack_blues_septimal",
                genreId: "chicago_blues", tonicHz: 165, isMinor: 0, bpm: 112, timeSig: "12_8", macroForm: "blues_12bar",
                progSeed: [4, 7], verseCx1: -1, chorusCx1: 5009, riffSeed: [7, 4], pocketMask8: 171,
                verseArpMode: 2, phraseArc8Mode: 2, chugBuildLevel: 1, flareStyle: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "blues_texas_boogie", title: "Texas Double-Stop Tube Boogie", packId: "pack_blues_septimal",
                genreId: "chicago_blues", tonicHz: 198, isMinor: 0, bpm: 134, timeSig: "4_4", macroForm: "blues_12bar",
                progSeed: [4, 7], verseCx1: -1, chorusCx1: 5009, riffSeed: [10, 7], pocketMask8: 213,
                verseArpMode: 4, phraseArc8Mode: 2, chugBuildLevel: 2, flareStyle: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "blues_minor_slowburn", title: "Minor Septimal Slow-Burn Blues", packId: "pack_blues_septimal",
                genreId: "chicago_blues", tonicHz: 147, isMinor: 1, bpm: 86, timeSig: "6_8", macroForm: "blues_12bar",
                progSeed: [-27, -17], verseCx1: 2048, chorusCx1: 4736, riffSeed: [8, 5], pocketMask8: 145,
                verseArpMode: 1, phraseArc8Mode: 2, chugBuildLevel: 1, flareStyle: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "blues_swamp_slide_dropd", title: "D3 Swamp Slide Drone & Septimal 7:4", packId: "pack_blues_septimal",
                genreId: "chicago_blues", tonicHz: 147, isMinor: 0, bpm: 96, timeSig: "4_4", macroForm: "blues_12bar",
                progSeed: [4, 7], verseCx1: -1, chorusCx1: 5009, riffSeed: [11, 7], pocketMask8: 149,
                verseArpMode: 3, phraseArc8Mode: 2, chugBuildLevel: 2, flareStyle: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "blues_soul_6_8_pocket", title: "F3 6/8 Soul-Blues Pocket & Warm Tube", packId: "pack_blues_septimal",
                genreId: "chicago_blues", tonicHz: 176, isMinor: 0, bpm: 92, timeSig: "6_8", macroForm: "aaba_32",
                progSeed: [-17, -10], verseCx1: -1, chorusCx1: 3985, riffSeed: [9, 5], pocketMask8: 153,
                verseArpMode: 4, phraseArc8Mode: 1, chugBuildLevel: 1, flareStyle: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "blues_heavy_fuzz_rock", title: "E3 Heavy Septimal Overdrive Riff", packId: "pack_blues_septimal",
                genreId: "chicago_blues", tonicHz: 165, isMinor: 1, bpm: 126, timeSig: "4_4", macroForm: "chorus_first",
                progSeed: [-21, -8], verseCx1: 2048, chorusCx1: 4736, riffSeed: [12, 7], pocketMask8: 213,
                verseArpMode: 2, phraseArc8Mode: 2, chugBuildLevel: 2, flareStyle: 1, distPreset: "chebyshev_sing"
              })
            ]
          },
          {
            id: "pack_funk_indie",
            title: "Funk Pocket, Indie & Modal Groove",
            era: "Ghost-Note Syncopation • Pos-4 Quack • Octave Hook Chime",
            styles: [
              buildCompleteStyleRig({
                id: "funk_alt_ghost_pocket", title: "Ghost-Pocket -> Wide Alt Chorus", packId: "pack_funk_indie",
                genreId: "modal_funk_jazz", tonicHz: 165, bpm: 108, timeSig: "4_4", macroForm: "funk_alt_dynamic",
                progSeed: [-19, -11], verseCx1: 2176, chorusCx1: 2381, riffSeed: [11, 7], pocketMask8: 218,
                verseArpMode: 4, phraseArc8Mode: 2, chugBuildLevel: 2, distPreset: "chebyshev_sing"
              }),
              buildCompleteStyleRig({
                id: "indie_octave_chime", title: "90s Indie Octave Chime & Travis Pick", packId: "pack_funk_indie",
                genreId: "alt_indie90s", tonicHz: 165, isMinor: 0, bpm: 136, timeSig: "4_4", macroForm: "pop_modern",
                progSeed: [-24, -11], verseCx1: 3985, chorusCx1: 3985, riffSeed: [9, 5], pocketMask8: 181,
                verseArpMode: 4, phraseArc8Mode: 1, chugBuildLevel: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "modal_dorian_32bar", title: "Dorian 32-Bar AABA Pocket Groove", packId: "pack_funk_indie",
                genreId: "modal_funk_jazz", tonicHz: 220, bpm: 116, timeSig: "4_4", macroForm: "aaba_32",
                progSeed: [-17, -10], verseCx1: -1, chorusCx1: -1, riffSeed: [13, 8], pocketMask8: 179,
                verseArpMode: 2, phraseArc8Mode: 1, chugBuildLevel: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "indie_melodic_punk_drive", title: "E3 Up-Tempo Octave Drive & Downstroke", packId: "pack_funk_indie",
                genreId: "alt_indie90s", tonicHz: 165, isMinor: 0, bpm: 158, timeSig: "4_4", macroForm: "chorus_first",
                progSeed: [-24, -11], verseCx1: 3985, chorusCx1: 2453, riffSeed: [14, 9], pocketMask8: 213,
                verseArpMode: 2, phraseArc8Mode: 2, chugBuildLevel: 2, distPreset: "chebyshev_sing"
              }),
              buildCompleteStyleRig({
                id: "funk_syncopated_slap_16", title: "G3 Tight 16th Ghost-Snare & Clean Stabs", packId: "pack_funk_indie",
                genreId: "modal_funk_jazz", tonicHz: 198, bpm: 114, timeSig: "4_4", macroForm: "funk_alt_dynamic",
                progSeed: [-17, -10], verseCx1: 2176, chorusCx1: 3985, riffSeed: [15, 11], pocketMask8: 218,
                verseArpMode: 4, phraseArc8Mode: 2, chugBuildLevel: 1, distPreset: "silver_tube"
              }),
              buildCompleteStyleRig({
                id: "synth_prog_outrun_pulse", title: "A3 Dual-Lead Pulse Drive & Pell Arp", packId: "pack_funk_indie",
                genreId: "synth_outrun", tonicHz: 220, bpm: 128, timeSig: "4_4", macroForm: "build_drop",
                progSeed: [-27, -17], verseCx1: 2056, chorusCx1: 2381, riffSeed: [17, 12], pocketMask8: 181,
                verseArpMode: 1, phraseArc8Mode: 2, chugBuildLevel: 2, distPreset: "tight_modern"
              })
            ]
          }
        ];

        function getActiveStylesFromMask(packMask6In, customStylesIn) {
          var mask = (packMask6In === undefined || packMask6In === null) ? 63 : (Math.trunc(packMask6In) & 63);
          var out = [];
          for (var p = 0; p < EMBEDDED_STYLE_PACKS_6.length; p++) {
            if ((mask & (1 << p)) === 0) continue;
            var stArr = EMBEDDED_STYLE_PACKS_6[p].styles;
            for (var s = 0; s < stArr.length; s++) out.push(stArr[s]);
          }
          if (Array.isArray(customStylesIn)) {
            for (var c = 0; c < customStylesIn.length; c++) {
              if (customStylesIn[c] && typeof customStylesIn[c] === "object") {
                out.push(buildCompleteStyleRig(customStylesIn[c]));
              }
            }
          }
          return out;
        }

        function exportAtlasPackJson(packMask6In, customStylesIn) {
          var active = getActiveStylesFromMask(packMask6In, customStylesIn);
          var payload = {
            schema: "DQF-STYLE-ATLAS-V1",
            packMask6: (packMask6In === undefined || packMask6In === null) ? 63 : (Math.trunc(packMask6In) & 63),
            styleCount: active.length,
            styles: active
          };
          var bPort = ports.optional("wire.lz62_bundle");
          if (bPort && bPort.ops && typeof bPort.ops.pack === "function") {
            payload.sealedBundle = bPort.ops.pack({ styles: active });
          }
          return payload;
        }

        function importAtlasPackJson(rawObjOrStr) {
          var obj = typeof rawObjOrStr === "string" ? JSON.parse(rawObjOrStr) : rawObjOrStr;
          if (!obj || typeof obj !== "object") {
            throw new Error("dqf.style_harvester: invalid Style Atlas JSON payload.");
          }
          var bPort = ports.optional("wire.lz62_bundle");
          var list = [];
          if (obj.sealedBundle && typeof obj.sealedBundle === "object" && bPort && typeof bPort.decode === "function") {
            var unp = bPort.decode(obj.sealedBundle);
            if (unp && Array.isArray(unp.styles)) list = unp.styles;
          } else if (Array.isArray(obj.styles)) {
            list = obj.styles;
          } else if (Array.isArray(obj.entries)) {
            list = obj.entries;
          } else if (obj.schema === "DQF-STYLE-RIG-V1" || obj.genreId || obj.mx1Hex || obj.sx1Hex) {
            list = [obj];
          }
          var out = [];
          for (var i = 0; i < list.length; i++) {
            out.push(buildCompleteStyleRig(list[i]));
          }
          return out;
        }

        // SISO Codec Entry Points: encode(source) -> StyleRig; decode(rigOrMx1) -> StyleRig
        // Zero-closure DadaGP v1.1 GuitarPro token-stream peeler (960 PPQ -> 8-pulse bar essence, CLASS-15 5 - sIdx string inversion)
        function flushDadaTickSlice(acc) {
          var pulse8 = Math.min(7, Math.trunc((acc.tickInBar * 8 + 240) / 3840));
          if (acc.chordSliceMidis.length > 0) {
            acc.pocketHits8[pulse8] += 1;
            if (acc.chordSliceMidis.length >= 3) acc.letRingMultiHits += 1;
            if (acc.chordSliceMidis.length === 2 && Math.abs(acc.chordSliceMidis[0] - acc.chordSliceMidis[1]) === 12) {
              acc.octaveDyadHits += 1;
            }
            if (acc.chordSliceStrings.length === 1) {
              var curStr = acc.chordSliceStrings[0];
              if (acc.prevSingleStr >= 0) {
                if (curStr > acc.prevSingleStr) acc.ascPickSteps += 1;
                else if (curStr < acc.prevSingleStr) acc.descPickSteps += 1;
              }
              acc.prevSingleStr = curStr;
            }
          }
          if (acc.sliceHasKick && acc.sliceHasTom) acc.floorTomWithKick += 1;
          if (acc.sliceHasKick && (acc.tickInBar % 480) !== 0) {
            acc.kickSubdivHits += 1;
            if ((acc.tickInBar % 320) === 0) acc.tripletKickHits += 1;
          }
          acc.chordSliceMidis.length = 0;
          acc.chordSliceStrings.length = 0;
          acc.sliceHasKick = false;
          acc.sliceHasTom = false;
        }

        function peelDadaGpTokens(tokenText) {
          var STD_TUNING_6 = [64, 59, 55, 50, 45, 40];
          var lines = String(tokenText || "").trim().split(/\s+/);
          var acc = {
            bpm: 120,
            downtuneSemis: 0,
            tickInBar: 0,
            barCount: 0,
            totalGuitarNotes: 0,
            palmHits: 0,
            distortedHits: 0,
            cleanHits: 0,
            octaveDyadHits: 0,
            letRingMultiHits: 0,
            ascPickSteps: 0,
            descPickSteps: 0,
            prevSingleStr: -1,
            floorTomWithKick: 0,
            kickSubdivHits: 0,
            tripletKickHits: 0,
            pocketHits8: new Int32Array(8),
            pcHist12: new Int32Array(12),
            barRootMidis: [],
            curBarLowestMidi: 999,
            chordSliceMidis: [],
            chordSliceStrings: [],
            sliceHasKick: false,
            sliceHasTom: false
          };

          for (var i = 0; i < lines.length; i++) {
            var tok = lines[i];
            if (!tok) continue;
            if (tok === "new_measure") {
              flushDadaTickSlice(acc);
              if (acc.curBarLowestMidi < 999) acc.barRootMidis.push(acc.curBarLowestMidi);
              acc.curBarLowestMidi = 999;
              acc.prevSingleStr = -1;
              acc.tickInBar = 0;
              acc.barCount += 1;
            } else if (tok.indexOf("tempo:") === 0 || tok.indexOf("bfx:tempo_change:") === 0) {
              var tParts = tok.split(":");
              var parsedBpm = parseInt(tParts[tParts.length - 1], 10);
              if (!isNaN(parsedBpm) && parsedBpm >= 40 && parsedBpm <= 800) acc.bpm = parsedBpm;
            } else if (tok.indexOf("downtune:") === 0) {
              var dtVal = parseInt(tok.split(":")[1], 10);
              if (!isNaN(dtVal)) acc.downtuneSemis = Math.max(-12, Math.min(12, dtVal));
            } else if (tok.indexOf("wait:") === 0) {
              flushDadaTickSlice(acc);
              var wTicks = parseInt(tok.slice(5), 10) || 0;
              acc.tickInBar += Math.max(0, wTicks);
            } else if (tok === "nfx:palm_mute") {
              acc.palmHits += 1;
            } else if (tok.indexOf("drums:note:") === 0) {
              var gmNote = parseInt(tok.slice(11), 10) || 0;
              if (gmNote === 35 || gmNote === 36) acc.sliceHasKick = true;
              if (gmNote === 41 || gmNote === 43 || gmNote === 45 || gmNote === 47) acc.sliceHasTom = true;
            } else if (
              tok.indexOf("distorted") === 0 ||
              tok.indexOf("clean") === 0 ||
              tok.indexOf("leads") === 0 ||
              tok.indexOf("bass:note:") === 0
            ) {
              var parts = tok.split(":");
              if (parts.length >= 4 && parts[1] === "note") {
                var isBassTok = (parts[0] === "bass");
                var maxStr = isBassTok ? 4 : 6;
                var sNum = parseInt(parts[2].slice(1), 10) || maxStr;
                var fret = parseInt(parts[3].slice(1), 10) || 0;
                if (isBassTok) {
                  var BASS_TUNING_4 = [43, 38, 33, 28];
                  var bIdx = clampInt(sNum - 1, 0, 3);
                  var bMidi = BASS_TUNING_4[bIdx] + fret + acc.downtuneSemis;
                  if (bMidi < acc.curBarLowestMidi) acc.curBarLowestMidi = bMidi;
                } else {
                  var sIdx = sNum - 1;
                  if (sIdx >= 0 && sIdx < 6) {
                    var dqfStrIdx = 5 - sIdx;
                    var midiPitch = STD_TUNING_6[sIdx] + fret + acc.downtuneSemis;
                    acc.chordSliceMidis.push(midiPitch);
                    acc.chordSliceStrings.push(dqfStrIdx);
                    acc.pcHist12[((midiPitch % 12) + 12) % 12] += 1;
                    if (midiPitch < acc.curBarLowestMidi) acc.curBarLowestMidi = midiPitch;
                    acc.totalGuitarNotes += 1;
                    if (tok.indexOf("clean") === 0) acc.cleanHits += 1;
                    else acc.distortedHits += 1;
                  }
                }
              }
            }
          }
          flushDadaTickSlice(acc);
          if (acc.curBarLowestMidi < 999) acc.barRootMidis.push(acc.curBarLowestMidi);

          var effBars = Math.max(1, acc.barCount);
          var pocketMask8 = 1;
          var threshold = Math.max(1, Math.trunc(effBars / 3));
          for (var p = 0; p < 8; p++) {
            if (acc.pocketHits8[p] >= threshold) pocketMask8 |= (1 << p);
          }
          var palmBps = acc.totalGuitarNotes > 0 ? Math.trunc((acc.palmHits * 10000) / acc.totalGuitarNotes) : 0;
          var octBps = acc.totalGuitarNotes > 0 ? Math.trunc((acc.octaveDyadHits * 20000) / acc.totalGuitarNotes) : 0;
          var verseArpMode = palmBps >= 3500
            ? 5
            : (acc.letRingMultiHits > effBars
                ? 7
                : (acc.descPickSteps > acc.ascPickSteps ? 3 : 1));
          var chugLevel = palmBps >= 5000 ? 3 : (palmBps >= 2000 ? 2 : 1);
          var doubleKickMode = acc.tripletKickHits >= 1 ? 3 : (acc.kickSubdivHits >= 2 ? 2 : (acc.floorTomWithKick >= 1 ? 1 : 0));

          var dominantPc = 2;
          var bestPcHits = -1;
          for (var pc = 0; pc < 12; pc++) {
            if (acc.pcHist12[pc] > bestPcHits) {
              bestPcHits = acc.pcHist12[pc];
              dominantPc = pc;
            }
          }
          var PC_TO_STUDIO_HZ = [132, 139, 147, 156, 165, 176, 185, 198, 208, 110, 117, 124];
          var tonicHz = snapStudioTonicHz(PC_TO_STUDIO_HZ[dominantPc] || 147);
          var minorVotes = acc.pcHist12[(dominantPc + 3) % 12] + acc.pcHist12[(dominantPc + 8) % 12] + acc.pcHist12[(dominantPc + 10) % 12];
          var majorVotes = acc.pcHist12[(dominantPc + 4) % 12] + acc.pcHist12[(dominantPc + 9) % 12] + acc.pcHist12[(dominantPc + 11) % 12];
          var isMinor = minorVotes >= majorVotes ? 1 : 0;

          var romanSeq = [];
          for (var br = 0; br < acc.barRootMidis.length && romanSeq.length < 4; br++) {
            var semiRel = (((acc.barRootMidis[br] - dominantPc) % 12) + 12) % 12;
            romanSeq.push(isMinor ? SEMI_TO_ROMAN_MINOR_12[semiRel] : SEMI_TO_ROMAN_MAJOR_12[semiRel]);
          }
          if (romanSeq.length === 0) romanSeq = isMinor ? [0, 13, 5, 15] : [1, 11, 14, 7];
          var minedProg = mineInverseL02Progression(romanSeq);
          var genreId = acc.downtuneSemis <= -3
            ? "staind_baritone"
            : (octBps >= 3000 && acc.distortedHits > acc.cleanHits
                ? "pumpkins_dream"
                : (acc.cleanHits > acc.distortedHits ? "alt_indie90s" : "grunge_seattle"));

          var histOut = [];
          for (var hi = 0; hi < 12; hi++) histOut.push(acc.pcHist12[hi]);
          var rig = buildCompleteStyleRig({
            id: "dadagp_peel_" + tonicHz + "_" + acc.bpm,
            title: "Peeled GuitarPro Token Rig (" + tonicHz + " Hz • " + acc.bpm + " BPM)",
            genreId: genreId,
            tonicHz: tonicHz,
            bpm: acc.bpm,
            timeSig: "4_4",
            macroForm: palmBps >= 3500 ? "nu_hybrid_drop" : (octBps >= 3000 ? "tease_slam" : "quiet_loud"),
            isMinor: isMinor,
            progSeed: minedProg.progSeed,
            chorusCx1: minedProg.cx1Code16,
            pocketMask8: pocketMask8 & 255,
            verseArpMode: verseArpMode,
            phraseArc8Mode: effBars >= 8 ? 0 : 1,
            fillEngineMode: acc.floorTomWithKick > 0 ? 4 : 0,
            chugBuildLevel: chugLevel,
            flareStyle: octBps >= 2500 ? 1 : 0,
            doubleKickMode: doubleKickMode
          });
          rig.peelTelemetry = {
            bars: effBars,
            palmBps: palmBps,
            octaveBps: octBps,
            ascPickSteps: acc.ascPickSteps,
            descPickSteps: acc.descPickSteps,
            pcHist12: histOut
          };
          return rig;
        }

        // Lossless Chiral16-sealed full StyleRig wire codec (MX1R:<lz62JsonDescriptor>) eliminating CLASS-39 parameter loss on round-trip
        function packFullRigWire(rigIn) {
          var rig = buildCompleteStyleRig(rigIn || {});
          var compact = {
            i: rig.id,
            g: rig.genreId,
            t: rig.tonicHz,
            m: rig.isMinor,
            b: rig.bpm,
            s: rig.timeSig,
            f: rig.macroForm,
            p: rig.progSeed,
            v: rig.verseCx1,
            c: rig.chorusCx1,
            r: rig.riffSeed,
            k: rig.pocketMask8,
            g29: rig.genre29,
            d13: rig.dist13,
            f12: rig.fx12,
            y12: rig.cym12,
            v16: rig.grav16,
            p12: rig.prod12,
            a12: rig.arr12,
            b12: rig.base12
          };
          var bPort = ports.optional("wire.lz62_bundle");
          if (bPort && typeof bPort.encode === "function") {
            var sealed = bPort.encode(compact);
            return "MX1R:" + JSON.stringify(sealed);
          }
          return "MX1J:" + JSON.stringify(compact);
        }

        function unpackFullRigWire(wireStr) {
          var s = String(wireStr || "").trim();
          var compact = null;
          if (s.indexOf("MX1R:") === 0) {
            var bPort = ports.optional("wire.lz62_bundle");
            if (!bPort || typeof bPort.decode !== "function") {
              throw new Error("dqf.style_harvester: wire.lz62_bundle required to decode MX1R wire.");
            }
            var desc = JSON.parse(s.slice(5));
            compact = bPort.decode(desc);
          } else if (s.indexOf("MX1J:") === 0) {
            compact = JSON.parse(s.slice(5));
          } else {
            throw new Error("dqf.style_harvester: expected MX1R: or MX1J: full-rig wire prefix.");
          }
          return buildCompleteStyleRig({
            id: compact.i,
            genreId: compact.g,
            tonicHz: compact.t,
            isMinor: compact.m,
            bpm: compact.b,
            timeSig: compact.s,
            macroForm: compact.f,
            progSeed: compact.p,
            verseCx1: compact.v,
            chorusCx1: compact.c,
            riffSeed: compact.r,
            pocketMask8: compact.k,
            genre29: compact.g29,
            dist13: compact.d13,
            fx12: compact.f12,
            cym12: compact.y12,
            grav16: compact.v16,
            prod12: compact.p12,
            arr12: compact.a12,
            base12: compact.b12
          });
        }

        function encodeStyleSource(input) {
          if (typeof input === "number") return encodeSx16(decodeSx16(input));
          if (input instanceof Uint8Array) return peelMidiBytes(input);
          if (Array.isArray(input)) return peelMidiBytes(new Uint8Array(input));
          if (typeof input === "string") {
            var trimmed = input.trim();
            if (trimmed.indexOf("MX1R:") === 0 || trimmed.indexOf("MX1J:") === 0) return unpackFullRigWire(trimmed);
            if (/^(?:MX1|SX1)[0-9A-Fa-f]{8}$/i.test(trimmed)) return decodeStyleTarget(trimmed);
            if (trimmed.indexOf("new_measure") >= 0 || trimmed.indexOf("wait:") >= 0 || /(?:distorted|clean|leads)\d*:note:s[1-6]:f\d+/.test(trimmed)) return peelDadaGpTokens(trimmed);
            return peelChordOrTabText(trimmed);
          }
          if (input && typeof input === "object") {
            if (input.midiBytes instanceof Uint8Array) return peelMidiBytes(input.midiBytes);
            if (Array.isArray(input.notes) && typeof input.ppq === "number") return peelMidiBytes(input);
            if (typeof input.chordOrTabText === "string") return peelChordOrTabText(input.chordOrTabText);
            if (input.genreIdx !== undefined && input.formIdx !== undefined && input.meterIdx !== undefined && input.id === undefined) {
              return encodeSx16(input);
            }
            return buildCompleteStyleRig(input);
          }
          return buildCompleteStyleRig({});
        }

        function decodeStyleTarget(rigOrHex) {
          if (typeof rigOrHex === "string") {
            var s = rigOrHex.trim();
            if (s.indexOf("MX1R:") === 0 || s.indexOf("MX1J:") === 0) {
              return unpackFullRigWire(s);
            }
            if (/^(?:MX1|SX1)[0-9A-Fa-f]{8}$/i.test(s)) {
              var healed = unpackAndHealStyleHex(s);
              var d = healed.decoded;
              return buildCompleteStyleRig({
                id: "mx1_" + healed.hex.toLowerCase(),
                title: "Healed MX1 Style (" + d.genreId + " • " + d.macroForm + ")",
                genreId: d.genreId,
                macroForm: d.macroForm,
                timeSig: d.timeSig,
                isMinor: d.minorFlag,
                verseArpMode: d.arpIdx,
                distPreset: d.highGainFlag ? "chebyshev_sing" : "silver_tube"
              });
            }
            if (s.charAt(0) === "{") {
              return buildCompleteStyleRig(JSON.parse(s));
            }
            return peelChordOrTabText(s);
          }
          if (typeof rigOrHex === "number") {
            var dec16 = decodeSx16(rigOrHex);
            var numRig = buildCompleteStyleRig({
              genreId: dec16.genreId,
              macroForm: dec16.macroForm,
              timeSig: dec16.timeSig,
              isMinor: dec16.minorFlag,
              verseArpMode: dec16.arpIdx,
              distPreset: dec16.highGainFlag ? "chebyshev_sing" : "silver_tube"
            });
            numRig.code = dec16.code;
            return numRig;
          }
          return buildCompleteStyleRig(rigOrHex || {});
        }

        return {
          encode: encodeStyleSource,
          decode: decodeStyleTarget,
          ops: {
            EMBEDDED_STYLE_PACKS_6: EMBEDDED_STYLE_PACKS_6,
            GENRE_IDS_12: GENRE_IDS_12,
            FORM_IDS_14: FORM_IDS_14,
            METER_LIST_6: METER_LIST_6,
            encodeMx16: encodeSx16,
            decodeMx16: decodeSx16,
            encodeSx16: encodeSx16,
            decodeSx16: decodeSx16,
            fromPayload16: fromMxPayload16,
            packPatchHex: packStyleHex,
            unpackAndHealPatchHex: unpackAndHealStyleHex,
            packStyleHex: packStyleHex,
            unpackAndHealStyleHex: unpackAndHealStyleHex,
            packFullRigWire: packFullRigWire,
            unpackFullRigWire: unpackFullRigWire,
            mineInverseL02Progression: mineInverseL02Progression,
            buildCompleteStyleRig: buildCompleteStyleRig,
            peelChordOrTabText: peelChordOrTabText,
            peelDadaGpTokens: peelDadaGpTokens,
            peelMidiBytes: peelMidiBytes,
            getActiveStylesFromMask: getActiveStylesFromMask,
            exportAtlasPackJson: exportAtlasPackJson,
            importAtlasPackJson: importAtlasPackJson
          },
          verify: function () {
            // 1. MX1 16-bit encode/decode + all 32 single-bit Chiral16 heals + legacy SX1 shim (CLASS-17 .code check)
            var sxSample = encodeSx16({ genreId: "apc_duplex12", macroForm: "post_arch", timeSig: "12_8", arpIdx: 3, minorFlag: 1, highGainFlag: 1 });
            var sxDec = decodeSx16(sxSample);
            if (sxDec.code !== sxSample || sxDec.genreId !== "apc_duplex12" || sxDec.timeSig !== "12_8" || sxDec.arpIdx !== 3) return false;
            var sxHex = packStyleHex(sxSample);
            if (sxHex.slice(0, 3) !== "MX1") return false;
            if (unpackAndHealStyleHex("SX1" + sxHex.slice(3)).code !== sxSample) return false;
            var rawBytes = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) rawBytes[bi] = parseInt(sxHex.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              rawBytes[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var mutHex = "MX1";
              for (var h = 0; h < 4; h++) mutHex += rawBytes[h].toString(16).toUpperCase().padStart(2, "0");
              var healed = unpackAndHealStyleHex(mutHex);
              rawBytes[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              if (healed.code !== sxSample || healed.healedBit !== bit) return false;
            }

            // 2. Bounded Inverse-L02 miner finds exact L02 preimage for bVI -> bIII -> iv -> I ([13, 5, 8, 1]) & II -> bVII -> bVI -> i ([4, 15, 13, 0])
            var preIdxDb = getInverseL02ProgIndex();
            if (!preIdxDb || preIdxDb.entries.length <= 16) return false;
            var dadaSpec = "artist:Secret_GP_Artist tempo:120 new_measure distorted0:note:s5:f0 nfx:palm_mute wait:480 distorted0:note:s5:f3 distorted0:note:s3:f5 bass:note:s3:f3 drums:note:35 drums:note:43 wait:480 clean0:note:s6:f0 wait:480 clean0:note:s4:f2 wait:480 clean0:note:s2:f3 wait:480";
            var peeledGp = encodeStyleSource(dadaSpec);
            if (peeledGp.bpm !== 120 || !peeledGp.peelTelemetry || peeledGp.peelTelemetry.ascPickSteps < 2 || peeledGp.peelTelemetry.octaveBps <= 0 || JSON.stringify(peeledGp).indexOf("Secret_GP") >= 0) return false;
            var minedG = mineInverseL02Progression([13, 5, 8, 1]);
            var minedP = mineInverseL02Progression([4, 15, 13, 0]);
            // Verify Psi_d reverse tension climb + [S31] (4,4) funnel coverage + DadaGP Major IV=9 fix + MX1R lossless full-rig round-trip
            var minedAnthem = mineInverseL02Progression([1, 12, 14, 9]);
            var minedS31 = mineInverseL02Progression([9, 12, 7, 1]);
            if (minedG.exactL02 !== 1 || !Array.isArray(minedG.progSeed)) return false;
            if (minedP.exactL02 !== 1 || !Array.isArray(minedP.progSeed)) return false;
            if (minedAnthem.exactL02 !== 1 || minedS31.exactL02 !== 1) return false;
            var dadaMajIv = "tempo:124 new_measure clean0:note:s5:f3 clean0:note:s3:f5 clean0:note:s2:f5 wait:1920 new_measure clean0:note:s6:f1 wait:1920 new_measure clean0:note:s6:f3 wait:1920 new_measure clean0:note:s5:f3 wait:1920";
            var peeledMajIv = peelDadaGpTokens(dadaMajIv);
            var majDec4 = progOps.decodeCustomProg16(peeledMajIv.chorusCx1);
            if (!Array.isArray(majDec4) || majDec4[1] !== 9) return false;

            // 3. Exclusion-Fence Chord + ASCII Guitar Tab peel retains 0 lyric words and extracts distinct Verse/Chorus CX1 + Drop-D 147 Hz
            var sampleSheet = [
              "Artist: Secret Band Name - Never Echo This Title | Drop-D | 118 BPM | 7/8",
              "Verse: Dm - Bb - Gm - Dm",
              "Chorus: Bb - F - Gm - Dm",
              "PM------------",
              "e|-------0-----------|",
              "B|-----3---3---------|",
              "G|---2-------2-------|",
              "D|-0-----------0-2h3-|",
              "A|-0-----------------|",
              "D|-0-----------------|"
            ].join("\n");
            var peeledTxt = peelChordOrTabText(sampleSheet);
            if (peeledTxt.tonicHz !== 147 || peeledTxt.bpm !== 118 || peeledTxt.timeSig !== "7_8") return false;
            if (peeledTxt.verseCx1 < 0 || peeledTxt.chorusCx1 < 0 || peeledTxt.verseCx1 === peeledTxt.chorusCx1) return false;
            if (JSON.stringify(peeledTxt).indexOf("Secret Band") >= 0) return false;
            var fullWire = packFullRigWire(peeledTxt);
            var fullRound = decodeStyleTarget(fullWire);
            if (
              fullRound.tonicHz !== peeledTxt.tonicHz ||
              fullRound.bpm !== peeledTxt.bpm ||
              fullRound.timeSig !== peeledTxt.timeSig ||
              fullRound.verseCx1 !== peeledTxt.verseCx1 ||
              fullRound.chorusCx1 !== peeledTxt.chorusCx1 ||
              fullRound.progSeed[0] !== peeledTxt.progSeed[0] ||
              fullRound.progSeed[1] !== peeledTxt.progSeed[1]
            ) {
              return false;
            }
            if (fullWire.indexOf("MX1R:") === 0) {
              var badDesc = JSON.parse(fullWire.slice(5));
              badDesc.tag16 = badDesc.tag16 === "#0000" ? "#FFFF" : "#0000";
              var tamperedThrew = false;
              try {
                decodeStyleTarget("MX1R:" + JSON.stringify(badDesc));
              } catch (_eTamper) {
                tamperedThrew = true;
              }
              if (!tamperedThrew) return false;
            }

            // 4. Multi-track MIDI peel produces valid zero-melody StyleRig with 0 notes array leaked
            var midiBytes = midiOps.encodeMidiJi({
              bpm: 132,
              ppq: 240,
              notes: [
                { startTick: 0,   durTicks: 480, freqTenths: 1470, vel: 96 },
                { startTick: 0,   durTicks: 360, freqTenths: 2940, vel: 82 },
                { startTick: 120, durTicks: 360, freqTenths: 3528, vel: 80 },
                { startTick: 480, durTicks: 480, freqTenths: 2352, vel: 94 },
                { startTick: 0,   durTicks: 60,  isDrum: true, drumNote: 36, vel: 100 },
                { startTick: 240, durTicks: 60,  isDrum: true, drumNote: 38, vel: 100 }
              ]
            });
            var peeledMid = peelMidiBytes(midiBytes);
            if (peeledMid.bpm !== 132 || peeledMid.notes !== undefined) return false;

            // 5. All 37 embedded Style Atlas rigs (36 harvested + 1 original DQF Silver-Pell Odyssey) carry valid integer cartridge ranges + LZ62 sealed export/import round-trip
            var all37 = getActiveStylesFromMask(63, []);
            if (all37.length !== 37) return false;
            var hasSilverPell = false;
            for (var r = 0; r < all37.length; r++) {
              var rig = all37[r];
              if (rig.genre29 <= 0 || rig.arr12 < 20480 || rig.base12 < 24576) return false;
              if (rig.id === "dqf_silver_pell_odyssey" && rig.genreId === "dqf_silver_pell") hasSilverPell = true;
            }
            if (!hasSilverPell) return false;
            var expAtlas = exportAtlasPackJson(3, []);
            var impAtlas = importAtlasPackJson({ sealedBundle: expAtlas.sealedBundle, styles: expAtlas.styles });
            if (impAtlas.length !== 12 || impAtlas[0].id !== "pnw_seattle_quiet_loud") return false;

            // 6. Gate 4 (ESSENCE-01 / CLASS-18): Generative Divergence + 0-Byte Reversible Weyl stepFwd/stepRev Under Fixed Harvested Essence
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            var s2 = prngPort.stepFwd(s1);
            if (prngPort.stepRev(s2) !== s1 || prngPort.stepRev(s1) !== s0) return false;
            var form1 = macroOps.resolveAutoMacroForm(peeledTxt.genreId, genreOps.decodeCartridge29(peeledTxt.genre29), s1);
            var form2 = macroOps.resolveAutoMacroForm(peeledTxt.genreId, genreOps.decodeCartridge29(peeledTxt.genre29), prngOps.mixU32(s2 ^ 1513922103));
            var hPlan1 = macroOps.resolveSectionHarmonyPlan(peeledTxt.progSeed, "chorus1", true, form1, 8, "l01_unity", s1);
            var hPlan2 = macroOps.resolveSectionHarmonyPlan(peeledTxt.progSeed, "chorus1", true, form2, 8, "l01_unity", s2 ^ 374761393);
            var diverged = (form1 !== form2) ||
              (hPlan1.progSeed[0] !== hPlan2.progSeed[0] || hPlan1.progSeed[1] !== hPlan2.progSeed[1]) ||
              (hPlan1.harmonicRhythmMode !== hPlan2.harmonicRhythmMode);
            if (!diverged) return false;
            return true;
          }
        };
      }
    }, install_music_style_harvester);
  }

  install_music_style_harvester._dqfInstallId = "install_music_style_harvester";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_style_harvester);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_style_harvester: install_music_style_harvester };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
