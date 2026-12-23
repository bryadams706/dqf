/* ============================================================================
 * @dqf/music-generators (src/music_generators.js) -- Brick 6C (ML-25)
 * Modular 10-Dimension Zero-Float Studio Generators (Rhythm, Tone+FX, Percussive,
 * Arrangement, Fill, Accent, Time Signature, Key, Progression, Tempo), Per-Part
 * Gravity Baseline Cartridge (dqf.gravity_baseline, BX1 24576..28671, 32/32 1-Bit
 * Self-Healing), Twin-Pedal Double-Kick Triplet Engine, and Chorus Cymbal Layering.
 * Zero-Closure Factory (Worker-safe, Strict Base _ + Interface | SISO Seams).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfMusicGeneratorsModule(root) {
  "use strict";

  function install_music_generators(DQF) {
    var SAMPLE_RATE = 48000;
    var INT24_MAX = 8388607;
    var CEIL_SQ53 = 94906265;

    function crc16Bx1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 46419) & 65535;
    }

    function toHex8Upper(u32) {
      var h = (u32 >>> 0).toString(16).toUpperCase();
      while (h.length < 8) h = "0" + h;
      return h;
    }

    // ---- 1. Per-Part Gravity Baseline Cartridge (dqf.gravity_baseline, BX1 24576..28671) ----
    DQF.defineBrick({
      id: "dqf.gravity_baseline",
      legacyAlias: "gravityBaseline",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
      doc: {
        title: "12-Bit Per-Part Gravity Baseline & Twin-Pedal Cartridge (BX1)",
        summary: "Bijective 12-bit BX1 Per-Part Gravity Baseline Cartridge (24576..28671): defines allowed and encouraged generator dimensions per part, double-kick pedal triplets/gallops, chorus B20 cymbal layering, and interest floor.",
        in: "12-bit BX1 spec {doubleKickMode, chorusCymbalEnergy, partFreedomLevel, interestFloorMode, generatorMask3}",
        out: "Per-part allowed/encouraged baseline contracts & 32-bit 1-bit self-healing BX1 patch hex",
        l1: "Shapes per-part {{mod_tap}} generator freedom, twin-pedal double-kick triplets, and chorus bronze wash without dictating fixed loops.",
        eq: "code12 = 24576 | doubleKick | (cymbal << 3) | (freedom << 5) | (interest << 7) | (genMask << 9)",
        l3: "Maintains 4,096-state bijection across [24576..28671] with 32/32 1-bit {{ecc_chiral16}} self-healing.",
        patch: {
          prefix: "BX1",
          base: 24576,
          span: 4096,
          fields: [
            ["doubleKickMode", 3],
            ["chorusCymbalEnergy", 2],
            ["partFreedomLevel", 2],
            ["interestFloorMode", 2],
            ["generatorMask3", 3]
          ]
        },
        specRef: "PROC-AUDIO-STUDIO",
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)",
          "Maintain 4096-state bijection across [24576..28671] and 32/32 MSB-first 1-bit BX1 healing"
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        title: "BX1 Gravity Baseline & Twin-Kick",
        patchPrefix: "BX1",
        controls: [
          { key: "doubleKickMode", label: "Double-Kick Mode", kind: "select", offset: 0, def: 0, options: [[0, "Auto Twin-Pedal"], [1, "Single Studio Pocket"], [2, "16th Pre-Snare"], [3, "3-Let Triplet Burst"], [4, "Iron Gallop 16ths"], [5, "Ammann 3+3+2"], [6, "Chorus Arena Slam"], [7, "Tribal Tom + Kick"]] },
          { key: "chorusCymbalEnergy", label: "Chorus Bronze", kind: "select", offset: 1, def: 2, options: [[0, "Single Beat-1 Crash"], [1, "Rich Chorus Bronze"], [2, "Arena Shimmer"], [3, "Cathedral B20 Wash"]] },
          { key: "partFreedomLevel", label: "Part Freedom", kind: "range", offset: 2, min: 0, max: 3, def: 1 },
          { key: "interestFloorMode", label: "Interest Floor", kind: "range", offset: 3, min: 0, max: 3, def: 2 }
        ]
      },
      create: function () {
        var DOUBLE_KICK_NAMES_8 = [
          "0 - Auto by Genre (Dynamic Twin-Pedal)",
          "1 - Single-Pedal Studio Pocket",
          "2 - Twin-Pedal 16th Pre-Snare Pickups",
          "3 - Double-Kick Triplet Bursts (3-Let L-R-L)",
          "4 - Iron Gallop 16ths (1-e-& Drive)",
          "5 - AMMANN_239 3+3+2 Quasicrystal Twin-Kick",
          "6 - Chorus-Only Arena Twin-Pedal Slam",
          "7 - Tribal Tom + Twin-Kick Gladiator"
        ];

        var CHORUS_CYMBAL_NAMES_4 = [
          "0 - Single Beat-1 Crash",
          "1 - Rich Chorus Bronze (Dual Crash + Open-Hat/Ride Sizzle)",
          "2 - High-Energy Arena Shimmer (Dual Crash + Mid Splash/China + Sizzle)",
          "3 - Cathedral B20 Wash (Dual Crash + Syncopated Push Crashes)"
        ];

        var BASELINE_PRESETS_6 = [
          {
            id: "seattle_dynamic_band",
            label: "Seattle Dynamic Band (Auto Twin-Kick + Arena Chorus Shimmer + 2426 bps Interest)",
            spec: { doubleKickMode: 0, chorusCymbalEnergy: 2, partFreedomLevel: 1, interestFloorMode: 2, generatorMask3: 7 }
          },
          {
            id: "double_kick_triplet_driver",
            label: "Double-Bass Triplet Driver (3-Let L-R-L Twin-Pedal + High Chorus Bronze)",
            spec: { doubleKickMode: 3, chorusCymbalEnergy: 2, partFreedomLevel: 2, interestFloorMode: 2, generatorMask3: 7 }
          },
          {
            id: "siamese_cymbal_cathedral",
            label: "Siamese B20 Cathedral (Chorus Twin-Pedal + Cathedral B20 Wash + Tone/FX Morph)",
            spec: { doubleKickMode: 6, chorusCymbalEnergy: 3, partFreedomLevel: 2, interestFloorMode: 2, generatorMask3: 7 }
          },
          {
            id: "iron_gallop_thrash",
            label: "Tribal Tom & Twin-Kick Gladiator (2-Head Bessel Toms + 3-Let Kick + Ghost Snare)",
            spec: { doubleKickMode: 7, chorusCymbalEnergy: 2, partFreedomLevel: 2, interestFloorMode: 3, generatorMask3: 7 }
          },
          {
            id: "prog_aksak_explorer",
            label: "3+3+2 Quasicrystal Explorer (AMMANN Twin-Kick + High Adventure Jam)",
            spec: { doubleKickMode: 5, chorusCymbalEnergy: 2, partFreedomLevel: 3, interestFloorMode: 3, generatorMask3: 7 }
          },
          {
            id: "tight_pocket_minimal",
            label: "Locked Single-Pedal Studio Baseline (Strict Anchor + Standard Crash)",
            spec: { doubleKickMode: 1, chorusCymbalEnergy: 1, partFreedomLevel: 0, interestFloorMode: 1, generatorMask3: 1 }
          }
        ];

        function encodeBx12(specIn) {
          var s = specIn || {};
          var dk = Math.max(0, Math.min(7, Math.trunc(s.doubleKickMode === undefined ? 0 : s.doubleKickMode)));
          var cy = Math.max(0, Math.min(3, Math.trunc(s.chorusCymbalEnergy === undefined ? 2 : s.chorusCymbalEnergy)));
          var fr = Math.max(0, Math.min(3, Math.trunc(s.partFreedomLevel === undefined ? 1 : s.partFreedomLevel)));
          var fl = Math.max(0, Math.min(3, Math.trunc(s.interestFloorMode === undefined ? 2 : s.interestFloorMode)));
          var gm = Math.max(0, Math.min(7, Math.trunc(s.generatorMask3 === undefined ? 7 : s.generatorMask3)));
          var bits12 = dk | (cy << 3) | (fr << 5) | (fl << 7) | (gm << 9);
          return 24576 | (bits12 & 4095);
        }

        function decodeBx12(codeIn) {
          var w = Math.trunc(Number(codeIn) || 0);
          if (w < 24576 || w >= 28672) {
            throw new RangeError("dqf.gravity_baseline.decode: expected BX1 word in [24576..28671], got " + String(codeIn));
          }
          var bits = w & 4095;
          var dk = bits & 7;
          var cy = (bits >>> 3) & 3;
          var fr = (bits >>> 5) & 3;
          var fl = (bits >>> 7) & 3;
          var gm = (bits >>> 9) & 7;
          var floorBps = fl === 0 ? 0 : (fl === 1 ? 2000 : (fl === 2 ? 2426 : 3000));
          return {
            code: w,
            doubleKickMode: dk,
            doubleKickName: DOUBLE_KICK_NAMES_8[dk],
            chorusCymbalEnergy: cy,
            chorusCymbalName: CHORUS_CYMBAL_NAMES_4[cy],
            partFreedomLevel: fr,
            interestFloorMode: fl,
            interestFloorBps: floorBps,
            generatorMask3: gm
          };
        }

        function packPatchHex(codeOrSpec) {
          var code16 = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeBx12(codeOrSpec);
          decodeBx12(code16);
          var tag = crc16Bx1(code16);
          var u32 = (((code16 & 65535) << 16) | (tag & 65535)) >>> 0;
          return "BX1" + toHex8Upper(u32);
        }

        function unpackAndHealPatchHex(rawHex) {
          var clean = String(rawHex || "").trim().toUpperCase().replace(/^0X/, "");
          if (clean.indexOf("BX1") === 0) clean = clean.slice(3);
          if (!/^[0-9A-F]{8}$/.test(clean)) {
            throw new Error("BX1 patch expected BX1 + 8 hex digits");
          }
          var u32 = parseInt(clean, 16) >>> 0;
          var w0 = (u32 >>> 16) & 65535;
          var t0 = u32 & 65535;
          if (w0 >= 24576 && w0 < 28672 && crc16Bx1(w0) === t0) {
            var d0 = decodeBx12(w0);
            return { healed: false, healedBit: -1, code: w0, spec: d0, decoded: d0, hex: "BX1" + toHex8Upper(u32) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var mask = (1 << (31 - bit)) >>> 0;
            var cand = (u32 ^ mask) >>> 0;
            var cw = (cand >>> 16) & 65535;
            var ct = cand & 65535;
            if (cw >= 24576 && cw < 28672 && crc16Bx1(cw) === ct) {
              var dc = decodeBx12(cw);
              return { healed: true, healedBit: bit, code: cw, spec: dc, decoded: dc, hex: "BX1" + toHex8Upper(cand) };
            }
          }
          throw new Error("Unrecoverable multi-bit corruption in BX1 patch hex");
        }

        function getPresetById(pid) {
          for (var i = 0; i < BASELINE_PRESETS_6.length; i++) {
            if (BASELINE_PRESETS_6[i].id === pid) return BASELINE_PRESETS_6[i];
          }
          return BASELINE_PRESETS_6[0];
        }

        // Returns per-part allowed & encouraged generator weights (0..10000 bps)
        function getPartBaselineContract(codeOrSpec, partName) {
          var cfg = typeof codeOrSpec === "number" ? decodeBx12(codeOrSpec) : decodeBx12(encodeBx12(codeOrSpec));
          var p = String(partName || "lead");
          var frScale = 5858 + cfg.partFreedomLevel * 1380; // 5858..9998 bps
          var allowRhy = (cfg.generatorMask3 & 1) !== 0;
          var allowTon = (cfg.generatorMask3 & 2) !== 0;
          var allowArr = (cfg.generatorMask3 & 4) !== 0;
          if (p === "drum") {
            return {
              part: "drum",
              allowDoubleKick: allowRhy && cfg.doubleKickMode !== 1,
              allowChorusCymbalLayer: allowRhy && cfg.chorusCymbalEnergy > 0,
              allowFillGenerator: allowArr,
              encouragedSyncopationBps: Math.min(10000, Math.trunc((frScale * 72) / 100))
            };
          }
          if (p === "bass") {
            return {
              part: "bass",
              allowWalkupPassing: allowRhy && cfg.partFreedomLevel >= 1,
              allowOctavePop: allowRhy && cfg.partFreedomLevel >= 2,
              lockKickDownbeatBps: 10000 - cfg.partFreedomLevel * 800,
              encouragedMotionBps: Math.min(10000, Math.trunc((frScale * 58) / 100))
            };
          }
          if (p === "rhythm") {
            return {
              part: "rhythm",
              allowLetRingArp: allowArr,
              allow8BarChugRiser: allowArr,
              allowToneFxMorph: allowTon,
              encouragedAccentBps: Math.min(10000, Math.trunc((frScale * 78) / 100))
            };
          }
          return {
            part: "lead",
            allowToneFxMorph: allowTon,
            allowRegisterLift: allowArr,
            allowGraceFlare: allowRhy && cfg.partFreedomLevel >= 1,
            encouragedHookGravityBps: 8200 - cfg.partFreedomLevel * 600
          };
        }

        return {
          kind: "codec",
          encode: encodeBx12,
          decode: decodeBx12,
          ops: {
            DOUBLE_KICK_NAMES_8: DOUBLE_KICK_NAMES_8,
            CHORUS_CYMBAL_NAMES_4: CHORUS_CYMBAL_NAMES_4,
            BASELINE_PRESETS_6: BASELINE_PRESETS_6,
            encodeBx12: encodeBx12,
            decodeBx12: decodeBx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            getPresetById: getPresetById,
            getPartBaselineContract: getPartBaselineContract
          },
          verify: function () {
            for (var c = 24576; c < 28672; c++) {
              if (encodeBx12(decodeBx12(c)) !== c) return false;
            }
            var sample = encodeBx12(BASELINE_PRESETS_6[1].spec);
            var hx = packPatchHex(sample);
            var rawU = parseInt(hx.slice(3), 16) >>> 0;
            for (var b = 0; b < 32; b++) {
              var bad = "BX1" + toHex8Upper((rawU ^ ((1 << (31 - b)) >>> 0)) >>> 0);
              var h = unpackAndHealPatchHex(bad);
              if (!h.healed || h.healedBit !== b || h.hex !== hx) return false;
            }
            var dc = getPartBaselineContract(sample, "drum");
            return Boolean(dc && dc.allowDoubleKick && dc.allowChorusCymbalLayer);
          }
        };
      }
    }, install_music_generators);

    // ---- 2. 10-Dimension Modular Studio Generator Brick (dqf.part_generators) ----
    DQF.defineBrick({
      id: "dqf.part_generators",
      legacyAlias: "partGenerators",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape", "dqf.gravity_baseline"],
      doc: {
        summary: "10-dimension reversible zero-float studio generator suite (Rhythm, Tone+FX, Percussive/Double-Kick Triplets/Chorus Cymbals, Arrangement, Fill, Accent, TimeSig, Key, Progression, Tempo) governed by BX1 per-part gravity baselines.",
        in: "32-bit Weyl generator seed + BX1 baseline code + section/genre context",
        out: "Deterministic zero-float generator schedules, DX1/FX1 tone morphs, twin-pedal double-kick triplet bursts & chorus cymbal energy layers",
        specRef: "PROC-AUDIO-STUDIO",
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)",
          "Invertible stepRev(stepFwd(seed)) === seed via dqf.prng_weyl across all 32-bit states"
        ]
      },
      datum: function () { return 2654435769; },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps  = prngPort.ops;
        var l02Ops   = ports["dqf.l02_tape"].ops;
        var bxOps    = ports["dqf.gravity_baseline"].ops;

        var STUDIO_KEYS_17 = [110, 117, 124, 132, 139, 147, 156, 165, 176, 185, 198, 208, 220, 234, 264, 297, 440];
        var METERS_6 = ["4_4", "3_4", "6_8", "7_8", "5_4", "12_8"];

        // 1. Rhythm Generator
        function genRhythm(seedU32, barLenIn, freedomIn) {
          var h = prngOps.mixU32(seedU32 >>> 0);
          var barLen = Math.max(4, Math.min(16, Math.trunc(barLenIn || 8)));
          var fr = Math.max(0, Math.min(3, Math.trunc(freedomIn === undefined ? 1 : freedomIn)));
          var pocket8 = (((h >>> 3) & 126) | 129) & 255;
          if (fr === 0) pocket8 = 181;
          var amm = prngOps.buildAmmannWord(2 + (fr & 1));
          var accentMask = 1;
          for (var p = 1; p < barLen; p++) {
            if (amm[(p + (h & 7)) % amm.length]) accentMask |= (1 << p);
          }
          return { pocket8: pocket8, accentMask: accentMask, syncopateBass: Boolean(fr >= 1 && ((h >>> 11) & 1) === 1) };
        }

        // 2. Tone + Effects Cartridge Generator (composes directly with DX1 distortion & FX1 rack!)
        function genTone(seedU32, baseDistCode13, baseFxCode12, secKindIn, bxCode12) {
          var bx = bxOps.decodeBx12(bxCode12 >= 24576 && bxCode12 < 28672 ? bxCode12 : 25488);
          var dCode = (baseDistCode13 >= 4096 && baseDistCode13 < 8192) ? Math.trunc(baseDistCode13) : 7082;
          var fCode = (baseFxCode12 >= 8192 && baseFxCode12 < 10240) ? Math.trunc(baseFxCode12) : 9013;
          if ((bx.generatorMask3 & 2) === 0) {
            return { distCode13: dCode, fxCode12: fCode, phaserMode: 0 };
          }
          var sec = String(secKindIn || "verse1");
          var h = prngOps.mixU32((seedU32 ^ 1513922103) >>> 0);
          var dBits = dCode & 4095;
          var topo = dBits & 7;
          var drv = (dBits >>> 3) & 7;
          var mid = (dBits >>> 6) & 3;
          var cab = (dBits >>> 8) & 3;
          var cmp = (dBits >>> 10) & 3;

          var fBits = fCode & 2047;
          var cho = fBits & 3;
          var dlySub = (fBits >>> 2) & 7;
          var dlyMix = (fBits >>> 5) & 3;
          var lim = (fBits >>> 7) & 3;
          var rtg = (fBits >>> 9) & 3;

          if (sec === "intro" || sec === "verse1" || sec === "breakdown") {
            drv = Math.min(2, drv);
            if (cho === 0 && bx.partFreedomLevel >= 1) cho = 1 + (h & 1);
          } else if (sec === "bridge" || sec === "climax") {
            drv = Math.min(7, drv + 1);
            mid = Math.min(3, mid + 1);
            if (dlySub === 0 && bx.partFreedomLevel >= 1) { dlySub = 5; dlyMix = 1; }
          } else if (sec.indexOf("chorus") === 0) {
            drv = Math.max(4, drv);
            cmp = Math.max(2, cmp);
          }
          var nextDist = 4096 | (topo | (drv << 3) | (mid << 6) | (cab << 8) | (cmp << 10));
          var nextFx = 8192 | (cho | (dlySub << 2) | (dlyMix << 5) | (lim << 7) | (rtg << 9));
          var phaserM = (sec === "bridge" && bx.partFreedomLevel >= 2) ? (1 + (h & 1)) : 0;
          return { distCode13: nextDist, fxCode12: nextFx, phaserMode: phaserM };
        }

        // 3. Percussive Generator: Twin-Pedal Double-Kick Triplets/Gallops & Chorus Cymbal Energy Layering!
        function genPercussiveBarPlan(optsIn) {
          var o = optsIn || {};
          var bx = (typeof o.baselineCode12 === "number" && o.baselineCode12 >= 24576 && o.baselineCode12 < 28672)
            ? bxOps.decodeBx12(o.baselineCode12)
            : bxOps.decodeBx12(25488);
          var barPulses = Math.max(4, Math.trunc(o.barPulses || 8));
          var barIdx = Math.max(0, Math.trunc(o.barIdx || 0));
          var sec = String(o.secKind || "verse1");
          var isLoud = Boolean(o.isLoud);
          var isSecEntry = Boolean(o.isSecEntry);
          var isBarEnd = Boolean(o.isFillBar || ((barIdx & 3) === 3));
          var gid = String(o.genreId || "grunge_seattle");
          var bpm = Math.max(40, Math.min(800, Math.trunc(o.bpm || 124)));

          // Resolve effective double-kick mode (0 = Auto by Genre: strictly reserve twin-pedal kicks for heavy metal/sludge/odd-prog climaxes!)
          var dkMode = bx.doubleKickMode;
          if ((bx.generatorMask3 & 1) === 0) dkMode = 1;
          else if (dkMode === 0) {
            if (!isLoud || sec === "intro" || sec === "verse1" || sec === "verse2" || sec === "prechorus" || sec === "breakdown") {
              dkMode = 1;
            } else if (gid === "grunge_sludge") {
              dkMode = (sec === "bridge" || sec === "climax" || sec === "chorus3") ? ((barIdx & 1) === 0 ? 3 : 4) : 2;
            } else if (gid === "grunge_odd7") {
              dkMode = (sec === "bridge" || sec === "climax" || sec === "chorus3") ? 5 : 1;
            } else if ((gid === "staind_baritone" || gid === "apc_duplex12") && (sec === "climax" || sec === "bridge" || (sec === "chorus3" && isBarEnd))) {
              dkMode = 6;
            } else {
              dkMode = 1;
            }
          } else if (dkMode === 6 && !isLoud) {
            dkMode = 1;
          }

          // Build Twin-Pedal Double-Kick sub-pulse hits (subDenom === 3 -> exact 3-let double-bass triplets!)
          var doubleKickHits = [];
          var barIn4 = barIdx & 3;
          if (dkMode > 1 && bpm <= 240) {
            var midSnareP = Math.trunc(barPulses / 2);
            var lateSnareP = Math.max(2, barPulses - 2);
            if (dkMode === 2 || dkMode === 7) {
              // Chug-Locked Syncopated Burst & Pre-Snare Ruff (varied across 4-bar phrase so it never drones mechanically!)
              var preP = Math.max(1, lateSnareP - 1);
              if (barIn4 === 0 || barIn4 === 2) {
                doubleKickHits.push({ relPulse: 0, subNumer: 1, subDenom: 2, rightFoot: true, velPct: isLoud ? 57 : 48 });
                doubleKickHits.push({ relPulse: preP, subNumer: 1, subDenom: 2, rightFoot: true, velPct: isLoud ? 56 : 47 });
              } else if (barIn4 === 3 || isBarEnd) {
                // Bar-4 RLKK Twin-Pedal Turnaround Ruff into next downbeat!
                doubleKickHits.push({ relPulse: Math.max(1, barPulses - 2), subNumer: 1, subDenom: 2, rightFoot: true, velPct: 56 });
                doubleKickHits.push({ relPulse: barPulses - 1, subNumer: 0, subDenom: 2, rightFoot: false, velPct: 59 });
                doubleKickHits.push({ relPulse: barPulses - 1, subNumer: 1, subDenom: 2, rightFoot: true, velPct: 62 });
              } else {
                doubleKickHits.push({ relPulse: preP, subNumer: 1, subDenom: 2, rightFoot: true, velPct: isLoud ? 54 : 46 });
              }
            }
            if (dkMode === 3 || dkMode === 7) {
              if (barIn4 === 2 && dkMode === 3 && barPulses >= 8) {
                // Bar-3 Half-Time Breakdown Quad-Burst (tight 4-note L-R-L-R 16th burst under Beat 1 -> open air into Beat 3 snare!)
                doubleKickHits.push({ relPulse: 0, subNumer: 1, subDenom: 2, rightFoot: true,  velPct: 58 });
                doubleKickHits.push({ relPulse: 1, subNumer: 0, subDenom: 2, rightFoot: false, velPct: 60 });
                doubleKickHits.push({ relPulse: 1, subNumer: 1, subDenom: 2, rightFoot: true,  velPct: 57 });
              } else {
                // Double-Kick Triplet Burst (3-let L-R-L across pulse: 0/3, 1/3, 2/3) leading into downbeat or Beat-3 backbeat!
                var tripP = isBarEnd ? Math.max(1, barPulses - 2) : Math.max(1, midSnareP - 1);
                doubleKickHits.push({ relPulse: tripP, subNumer: 0, subDenom: 3, rightFoot: false, velPct: isLoud ? 62 : 54 });
                doubleKickHits.push({ relPulse: tripP, subNumer: 1, subDenom: 3, rightFoot: true,  velPct: isLoud ? 57 : 49 });
                doubleKickHits.push({ relPulse: tripP, subNumer: 2, subDenom: 3, rightFoot: false, velPct: isLoud ? 60 : 52 });
              }
              if (dkMode === 7 && barPulses >= 8 && (barIdx & 1) === 1) {
                var tripP2 = barPulses - 1;
                doubleKickHits.push({ relPulse: tripP2, subNumer: 1, subDenom: 3, rightFoot: true,  velPct: 58 });
                doubleKickHits.push({ relPulse: tripP2, subNumer: 2, subDenom: 3, rightFoot: false, velPct: 61 });
              }
            } else if (dkMode === 4) {
              // Syncopated 3+3+2 Riff-Locked Gallop (locks 16th double-strokes to 0, 3, 6 tresillo accents instead of flat carpet!)
              var galSlots = barPulses >= 8 ? (barIn4 === 3 ? [0, 3, 5, 7] : [0, 3, 5]) : [0, Math.max(1, barPulses - 2)];
              for (var gi = 0; gi < galSlots.length; gi++) {
                var gp = galSlots[gi];
                if (gp < barPulses) {
                  doubleKickHits.push({ relPulse: gp, subNumer: 1, subDenom: 2, rightFoot: true, velPct: 55 });
                }
              }
            } else if (dkMode === 5) {
              // AMMANN_239 3+3+2 Twin-Pedal Quasicrystal accents (with 3-let triplet on final 2-group!)
              var ammW = prngOps.AMMANN_239;
              for (var ap = 0; ap < barPulses; ap++) {
                if (ammW[(barIdx * barPulses + ap) % 32] && (ap % 3 === 1)) {
                  doubleKickHits.push({ relPulse: ap, subNumer: 1, subDenom: 3, rightFoot: true,  velPct: 55 });
                  doubleKickHits.push({ relPulse: ap, subNumer: 2, subDenom: 3, rightFoot: false, velPct: 58 });
                }
              }
            } else if (dkMode === 6 && isLoud) {
              // Climactic Arena Twin-Pedal Pickup: 2-stroke ruff on odd bars, 3-let triplet pickup on phrase turnaround!
              var chTripP = barPulses - 1;
              if (isBarEnd || barIn4 === 3) {
                doubleKickHits.push({ relPulse: chTripP, subNumer: 1, subDenom: 3, rightFoot: true,  velPct: 58 });
                doubleKickHits.push({ relPulse: chTripP, subNumer: 2, subDenom: 3, rightFoot: false, velPct: 62 });
              } else if ((barIdx & 1) === 1) {
                doubleKickHits.push({ relPulse: chTripP, subNumer: 1, subDenom: 2, rightFoot: true,  velPct: 55 });
              }
            }
          }

          // Chorus Cymbal Energy Layering (CY1 + Open-Hat / 7:4 Ride Sizzle + Secondary Splash/China Accents!)
          var cyEnergy = (bx.generatorMask3 & 1) !== 0 ? bx.chorusCymbalEnergy : 0;
          var dualEntryCrash = Boolean(isLoud && isSecEntry && cyEnergy >= 1);
          var extraCymbalHits = [];
          var chorusSizzleMode = "standard";
          if (isLoud && cyEnergy >= 1) {
            chorusSizzleMode = (sec === "chorus2" || sec === "chorus3" || sec === "climax" || cyEnergy === 3)
              ? "ride_and_open_shimmer"
              : "sloshy_open_hats";
            // Mid-phrase secondary crash/splash accent on Bar 3 (barIdx % 4 === 2) or syncopated push in Cathedral mode!
            if (cyEnergy >= 2 && !isSecEntry && (barIdx & 3) === 2) {
              extraCymbalHits.push({ relPulse: 0, kind: "crash_accent", velPct: 48 });
            }
            if (cyEnergy === 3 && barPulses >= 8 && (barIdx & 1) === 1) {
              // Syncopated Beat-3.5 / pulse-5 arena crash accent!
              extraCymbalHits.push({ relPulse: Math.min(barPulses - 2, 5), kind: "crash_accent", velPct: 44 });
            }
          }

          // Harvested Tribal 2-Head Tom + Ghost-Snare Breakbeat Pocket (plus Single-Pedal 16th Ghost-Snare Studio Pocket!)
          var tribalTomHits = [];
          var useTribalPocket = Boolean(bpm <= 220 && ((dkMode === 7 && !isLoud) || (dkMode === 5 && (sec === "verse1" || sec === "bridge" || sec === "breakdown"))));
          if (useTribalPocket) {
            var tomCycle = ["tom_lo", "tom_mid", "tom_lo", "tom_hi"];
            for (var tp = 0; tp < barPulses; tp++) {
              if (tp === 2 || tp === 6) continue; // Keep Beat 2 & 4 rimshot snare backbeat clear
              if ((tp & 1) === 1) {
                tribalTomHits.push({ relPulse: tp, subNumer: 0, subDenom: 1, kind: tomCycle[(barIdx + tp) & 3], velPct: 48 });
                if (barPulses >= 8 && ((tp + barIdx) & 3) === 1) {
                  // Syncopated 16th-subdivision ghost-snare chatter (percussion-prophet linear pocket!)
                  tribalTomHits.push({ relPulse: tp, subNumer: 1, subDenom: 2, kind: "ghost", velPct: 34 });
                }
              } else if (tp === 4 && (barIdx & 1) === 1) {
                tribalTomHits.push({ relPulse: tp, subNumer: 1, subDenom: 2, kind: "tom_mid", velPct: 44 });
              }
            }
          } else if (
            dkMode === 1 &&
            (bx.generatorMask3 & 1) !== 0 &&
            bpm <= 184 &&
            barPulses >= 7 &&
            !o.isFillBar &&
            sec !== "intro" &&
            sec !== "outro" &&
            gid !== "synth_outrun" &&
            gid !== "chip_arcade"
          ) {
            // Single-Pedal Human Studio Drummer Q12 Dotted-8th+16th Kick Bounce (18+6) & Dotted-16th+32nd Ghost Snaps (9+3)!
            if (barIn4 === 0 || barIn4 === 2) {
              // Beat-1 Dotted-8th -> "a"-of-1 16th Single-Foot Kick Bounce (relPulse 1 + 1/2 = 18/12 Q12 units before Beat-2 Snare!)
              if (bpm <= 172 && (isLoud || barIn4 === 2)) {
                tribalTomHits.push({ relPulse: 1, subNumer: 1, subDenom: 2, kind: "kick", velPct: isLoud ? 54 : 45 });
              } else {
                tribalTomHits.push({ relPulse: 1, subNumer: 1, subDenom: 2, kind: "ghost", velPct: isLoud ? 31 : 27 });
              }
              if (barPulses >= 8 && barIn4 === 2) {
                tribalTomHits.push({ relPulse: 4, subNumer: 1, subDenom: 2, kind: "ghost", velPct: isLoud ? 33 : 29 });
              }
            } else {
              // Dotted-16th + 32nd (subNumer=3, subDenom=4 -> 9+3 Q12 units!) crisp pre-beat ghost-snare pocket snap!
              var useSnap32 = (bpm <= 156 && barIn4 === 3);
              tribalTomHits.push({
                relPulse: 3,
                subNumer: useSnap32 ? 3 : 1,
                subDenom: useSnap32 ? 4 : 2,
                kind: "ghost",
                velPct: isLoud ? 33 : 28
              });
              if (barPulses >= 8 && !isBarEnd) {
                tribalTomHits.push({ relPulse: 5, subNumer: 1, subDenom: 2, kind: "ghost", velPct: isLoud ? 30 : 26 });
              }
            }
          }

          return {
            doubleKickMode: dkMode,
            doubleKickHits: doubleKickHits,
            tribalTomHits: tribalTomHits,
            dualEntryCrash: dualEntryCrash,
            chorusSizzleMode: chorusSizzleMode,
            extraCymbalHits: extraCymbalHits
          };
        }

        // 4. Arrangement Generator
        function genArrangement(seedU32, secKindIn, freedomIn) {
          var h = prngOps.mixU32((seedU32 ^ 2246822519) >>> 0);
          var fr = Math.max(0, Math.min(3, Math.trunc(freedomIn === undefined ? 1 : freedomIn)));
          var sec = String(secKindIn || "verse1");
          var arpMode = sec === "breakdown" ? 3 : (fr === 0 ? 1 : (1 + (h % 6)));
          return { verseArpMode: arpMode, phraseArc8Mode: fr >= 2 ? 2 : 0, chugBuildLevel: Math.min(3, 1 + fr) };
        }

        // 5. Fill Generator
        function genFill(seedU32, secIdx, totalSecs, leadsIntoLoud) {
          var h = prngOps.mixU32((seedU32 + secIdx * 2654435769) >>> 0);
          if (secIdx + 2 >= totalSecs && leadsIntoLoud) return 7;
          var loudPool = [0, 4, 5, 1, 3, 7];
          var midPool  = [6, 2, 4, 0];
          return leadsIntoLoud ? loudPool[h % loudPool.length] : midPool[h % midPool.length];
        }

        // 6. Accent Generator
        function genAccent(seedU32, barPulses, timeSigIn) {
          var len = Math.max(4, Math.trunc(barPulses || 8));
          var ts = String(timeSigIn || "4_4");
          var curveQ10 = [];
          for (var p = 0; p < len; p++) {
            var isStrong = (p === 0) || (ts === "7_8" ? (p === 3 || p === 5) : (ts === "6_8" ? (p === 3) : ((p & 3) === 0 || p === 3)));
            curveQ10.push(isStrong ? 980 : ((p & 1) === 0 ? 860 : 770));
          }
          return curveQ10;
        }

        // 7. Time Signature Generator
        function genTimeSig(seedU32, genreDrumGroove, freedomIn) {
          if (genreDrumGroove === 6) return "12_8";
          if (genreDrumGroove === 3) return "7_8";
          var fr = Math.max(0, Math.min(3, Math.trunc(freedomIn || 0)));
          if (fr <= 1) return "4_4";
          var h = prngOps.mixU32(seedU32 >>> 0);
          return METERS_6[h % (fr === 2 ? 4 : METERS_6.length)];
        }

        // 8. Key Generator
        function genKey(seedU32, lowBaritone) {
          var h = prngOps.mixU32(seedU32 >>> 0);
          var pool = lowBaritone ? STUDIO_KEYS_17.slice(0, 7) : STUDIO_KEYS_17.slice(3, 13);
          return pool[h % pool.length];
        }

        // 9. Progression Coordinate Generator
        function genProgression(seedU32) {
          var h = prngOps.mixU32((seedU32 ^ 3266489917) >>> 0);
          var a = -((h & 31) + 7);
          var b = (((h >>> 6) & 1) ? 1 : -1) * (((h >>> 7) & 23) + 5);
          if (Math.abs(a) === Math.abs(b)) a -= 2;
          var tr = l02Ops.encodeFull(a, b, false);
          return { seed: [a, b], lRad: tr.lRad };
        }

        // 10. Tempo Generator
        function genTempo(seedU32, baseBpmIn, freedomIn) {
          var base = Math.max(40, Math.min(800, Math.trunc(baseBpmIn || 124)));
          var fr = Math.max(0, Math.min(3, Math.trunc(freedomIn || 1)));
          var h = prngOps.mixU32((seedU32 ^ 668265263) >>> 0);
          var span = fr * 8;
          var delta = span > 0 ? ((h % (span * 2 + 1)) - span) : 0;
          return Math.max(40, Math.min(800, base + delta));
        }

        return {
          kind: "stepper",
          stepFwd: function (u32) { return prngPort.stepFwd(u32 >>> 0); },
          stepRev: function (u32) { return prngPort.stepRev(u32 >>> 0); },
          ops: {
            genRhythm: genRhythm,
            genTone: genTone,
            genPercussiveBarPlan: genPercussiveBarPlan,
            genArrangement: genArrangement,
            genFill: genFill,
            genAccent: genAccent,
            genTimeSig: genTimeSig,
            genKey: genKey,
            genProgression: genProgression,
            genTempo: genTempo
          },
          verify: function () {
            var s0 = 2654435769;
            var s1 = prngPort.stepFwd(s0);
            if (prngPort.stepRev(s1) !== s0) return false;
            var bxTrip = bxOps.encodeBx12({ doubleKickMode: 3, chorusCymbalEnergy: 2, partFreedomLevel: 2, interestFloorMode: 2, generatorMask3: 7 });
            var pPlan = genPercussiveBarPlan({ baselineCode12: bxTrip, barPulses: 8, barIdx: 3, secKind: "chorus1", isLoud: true, isSecEntry: true, bpm: 124 });
            var hasTriplet = false;
            for (var i = 0; i < pPlan.doubleKickHits.length; i++) {
              if (pPlan.doubleKickHits[i].subDenom === 3) hasTriplet = true;
            }
            var tMorph = genTone(s1, 7082, 9013, "bridge", bxTrip);
            return Boolean(
              hasTriplet &&
              pPlan.dualEntryCrash &&
              tMorph.distCode13 >= 4096 && tMorph.distCode13 < 8192 &&
              tMorph.fxCode12 >= 8192 && tMorph.fxCode12 < 10240 &&
              genKey(s1, true) >= 110 &&
              genTempo(s1, 124, 2) >= 40 &&
              SAMPLE_RATE === 48000 && INT24_MAX === 8388607 && CEIL_SQ53 === 94906265
            );
          }
        };
      }
    }, install_music_generators);
  }

  install_music_generators._dqfInstallId = "install_music_generators";
  if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_music_generators(root.DQF);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_generators: install_music_generators };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
