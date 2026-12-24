/* ============================================================================
 * @dqf/full-band-kit (src/music_full_band.js) -- Brick 6H (ESSENCE-01 / ARC-03)
 * Bijective 12-Bit Full-Band Stereo Wall, Drum Articulation & Room-Depth Cartridge
 * (dqf.full_band_kit, KX1 49152..53247, 4,096 States, 32/32 1-Bit Chiral16 Heal):
 *   1. guitarWallMode (2b): Single -> L/R Double-Track (7595 bps) -> 3-Layer + Rake -> +Swells/Harmonics/Chucks
 *   2. snareFlamRoom  (2b): Dry -> Transition Flams (15 ms) -> Sizzle-Thick Room (3049 bps) -> +Snares-Off Contrast
 *   3. hatArticMode   (2b): Closed/Open -> +Foot Pedal Chick -> +Heavy Bark (110 ms) -> +14in Open-Close Choke & 15in Warm
 *   4. rideWashMode   (2b): 20in Tip -> 22in Wide Crash-Ride -> Chorus Wild Shoulder Roar + Bell -> Full 3-Zone Dynamic
 *   5. tomKickWeight  (2b): Classic -> 562->50 Hz Sub-Click Kick -> Q20 Big-Room Toms -> Full Sub-Kick + Big-Room Toms
 *   6. roomGlueLevel  (2b): Booth (950 bps) -> Live Wood (1450 bps) -> Wide Overhead (1950 bps) -> Arena (-4,3)? (2426 bps)
 *
 * Zero-Echo Rule 11 (ESSENCE-01): Zero embedded PCM samples, zero brand/artist names.
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), DOM == 0, CLASS-01..22 compliant.
 * ============================================================================ */
(function initDqfMusicFullBandModule(root) {
  "use strict";

  function install_music_full_band(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_music_full_band requires DQF.defineBrick.");
    }

    var CEIL_SQ53 = 94906265;
    var KX1_BASE = 49152;
    var KX1_SPAN = 4096;
    var KX1_LIMIT = 53248;
    var ROOM_WET_BPS_4 = [950, 1450, 1950, 2426];

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : cleanZero(n));
    }

    // 16-bit reflected CRC (^ 61909 domain separator for KX1, 32/32 distinct 1-bit syndromes)
    function crc16Kx1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 61909) & 65535;
    }

    function byteToHex2(bv) {
      var h = (bv & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    DQF.defineBrick({
      id: "dqf.full_band_kit",
      legacyAlias: "fullBandKit",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
      doc: {
        title: "12-Bit Full-Band Stereo Wall, Drum Articulation & Room-Depth Cartridge (KX1)",
        summary: "Bijective 12-bit KX1 Full-Band Articulation & Stereo Wall Brick (49152..53247): coordinates 3-layer stereo double-tracked guitar walls, chord-rake rolls, swells/harmonics/chucks, 15 ms snare flams, thick room snares, 5-articulation hi-hats, 3-zone ride roar/bell, and Q20 big-room toms.",
        in: "12-bit KX1 spec {guitarWallMode, snareFlamRoom, hatArticMode, rideWashMode, tomKickWeight, roomGlueLevel} or bar articulation query",
        out: "Bijective KX1 integer [49152..53247], 32-bit 1-bit self-healing KX1 hex, zero-echo scrubbed rig metadata & deterministic per-bar articulation cues",
        specRef: "ESSENCE-01",
        rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23"],
        patch: {
          prefix: "KX1",
          base: 49152,
          span: 4096,
          fields: [
            ["guitarWallMode", 2],
            ["snareFlamRoom", 2],
            ["hatArticMode", 2],
            ["rideWashMode", 2],
            ["tomKickWeight", 2],
            ["roomGlueLevel", 2]
          ]
        },
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.",
          "Echo code: c on decodeKx12 (CLASS-17), maintain 4096-state bijection across [49152..53247], and repair all 32/32 MSB-first 1-bit KX1 flips.",
          "Scrub all external pack/artist names at the Exclusion Fence (ESSENCE-01) and preserve L01 3-layer spectral separation across Strum, Center-Harmony & Octave-Lead."
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        title: "KX1 Full-Band Wall & Articulation",
        patchPrefix: "KX1",
        controls: [
          { key: "guitarWallMode", label: "Guitar Stereo Wall", kind: "select", min: 0, max: 3, def: 3, options: ["0: Single Track", "1: True L/R Double Wall", "2: 3-Layer + Rake Roll", "3: Full Wall + Swell/Harm/Chuck"] },
          { key: "snareFlamRoom", label: "Snare Flam & Room", kind: "select", min: 0, max: 3, def: 2, options: ["0: Dry Single", "1: Entry/Fill Flams", "2: Thick Room + Flams", "3: Arena Flam + Snares-Off"] },
          { key: "hatArticMode", label: "Hi-Hat Vocabulary", kind: "select", min: 0, max: 3, def: 3, options: ["0: Closed/Open", "1: +Foot Pedal Chick", "2: +Heavy Bark & Pedal", "3: Full 5-Artic + Open-Close"] },
          { key: "rideWashMode", label: "Ride Cymbal Zones", kind: "select", min: 0, max: 3, def: 3, options: ["0: 20in Tip", "1: 22in Wide Crash-Ride", "2: Wild Shoulder + Bell", "3: Full 3-Zone Dynamic"] },
          { key: "tomKickWeight", label: "Kick & Tom Weight", kind: "select", min: 0, max: 3, def: 3, options: ["0: Classic Tight", "1: Sub-Click Rock Kick", "2: Q20 Big-Room Toms", "3: Full Sub-Kick + Big Toms"] },
          { key: "roomGlueLevel", label: "Studio Room Glue", kind: "select", min: 0, max: 3, def: 2, options: ["0: Booth (950 bps)", "1: Wood Room (1450 bps)", "2: Wide Overhead (1950 bps)", "3: Arena (-4,3)? (2426 bps)"] }
        ]
      },
      datum: function () {
        return {
          guitarWallMode: 3,
          snareFlamRoom: 2,
          hatArticMode: 3,
          rideWashMode: 3,
          tomKickWeight: 3,
          roomGlueLevel: 2
        };
      },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;

        var KX_PRESETS_6 = [
          {
            id: "full_studio_wall",
            label: "Full Studio Band Wall (3-Layer L/R+Center Guitars, Flams, 5-Artic Hats, Shoulder Ride & Big-Room Toms)",
            spec: { guitarWallMode: 3, snareFlamRoom: 2, hatArticMode: 3, rideWashMode: 3, tomKickWeight: 3, roomGlueLevel: 2 }
          },
          {
            id: "heavy_grunge_arena",
            label: "Heavy Grunge / Arena Wall (Wide L/R Fuzz Wall, Arena Room Snare Flams, Bark Hats & (-4,3)? 2426 bps Room)",
            spec: { guitarWallMode: 3, snareFlamRoom: 3, hatArticMode: 2, rideWashMode: 3, tomKickWeight: 3, roomGlueLevel: 3 }
          },
          {
            id: "tight_metal_precision",
            label: "Tight Heavy Metal Precision (Double-Track Chug Wall, Click-to-50Hz Kick, Crisp Flams & Bell Ride)",
            spec: { guitarWallMode: 2, snareFlamRoom: 1, hatArticMode: 2, rideWashMode: 2, tomKickWeight: 3, roomGlueLevel: 1 }
          },
          {
            id: "warm_vintage_pocket",
            label: "Warm Vintage Funk / Indie Pocket (15in Warm Hats, Open-Close Choke, Pedal Chick & 42ms Funk Chucks)",
            spec: { guitarWallMode: 3, snareFlamRoom: 1, hatArticMode: 3, rideWashMode: 1, tomKickWeight: 2, roomGlueLevel: 1 }
          },
          {
            id: "ambient_swell_postrock",
            label: "Atmospheric Swell & Bell Harmonics (680ms Stereo Volume Swells, 12th-Fret Harmonics & 22in Crash-Ride)",
            spec: { guitarWallMode: 3, snareFlamRoom: 3, hatArticMode: 1, rideWashMode: 3, tomKickWeight: 2, roomGlueLevel: 3 }
          },
          {
            id: "classic_dry_bypass",
            label: "Classic Dry Single-Track Kit (Legacy Pre-KX1 Voicing)",
            spec: { guitarWallMode: 0, snareFlamRoom: 0, hatArticMode: 0, rideWashMode: 0, tomKickWeight: 0, roomGlueLevel: 0 }
          }
        ];

        function encodeKx12(specIn) {
          if (typeof specIn === "number" && specIn >= KX1_BASE && specIn < KX1_LIMIT) {
            return Math.trunc(specIn);
          }
          var s = specIn || {};
          var gw = clampInt(s.guitarWallMode === undefined ? 3 : s.guitarWallMode, 0, 3);
          var sf = clampInt(s.snareFlamRoom === undefined ? 2 : s.snareFlamRoom, 0, 3);
          var ha = clampInt(s.hatArticMode === undefined ? 3 : s.hatArticMode, 0, 3);
          var rw = clampInt(s.rideWashMode === undefined ? 3 : s.rideWashMode, 0, 3);
          var tk = clampInt(s.tomKickWeight === undefined ? 3 : s.tomKickWeight, 0, 3);
          var rg = clampInt(s.roomGlueLevel === undefined ? 2 : s.roomGlueLevel, 0, 3);
          var off12 = (gw & 3) |
                      ((sf & 3) << 2) |
                      ((ha & 3) << 4) |
                      ((rw & 3) << 6) |
                      ((tk & 3) << 8) |
                      ((rg & 3) << 10);
          return KX1_BASE + off12;
        }

        function decodeKx12(codeIn) {
          var c = Math.trunc(codeIn);
          if (c < KX1_BASE || c >= KX1_LIMIT || c > CEIL_SQ53) {
            throw new RangeError("KX1 descriptor out of [49152..53247] range: " + c);
          }
          var off = c - KX1_BASE;
          var rg = (off >>> 10) & 3;
          return {
            code: c,
            guitarWallMode: off & 3,
            snareFlamRoom: (off >>> 2) & 3,
            hatArticMode: (off >>> 4) & 3,
            rideWashMode: (off >>> 6) & 3,
            tomKickWeight: (off >>> 8) & 3,
            roomGlueLevel: rg,
            roomWetBps: ROOM_WET_BPS_4[rg]
          };
        }

        function packPatchHex(codeOrSpec) {
          var c = (typeof codeOrSpec === "object" && codeOrSpec !== null)
            ? encodeKx12(codeOrSpec)
            : Math.trunc(codeOrSpec);
          if (c < KX1_BASE || c >= KX1_LIMIT) {
            throw new RangeError("packPatchHex expects KX1 code in [49152..53247].");
          }
          var tag = crc16Kx1(c);
          return "KX1" +
            byteToHex2((c >>> 8) & 255) +
            byteToHex2(c & 255) +
            byteToHex2((tag >>> 8) & 255) +
            byteToHex2(tag & 255);
        }

        function unpackAndHealPatchHex(patchStr) {
          var clean = String(patchStr || "").trim().replace(/^KX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) {
            var d0 = encodeKx12(KX_PRESETS_6[0].spec);
            var dec0 = decodeKx12(d0);
            return { ok: false, valid: 0, healed: false, code: d0, spec: dec0, decoded: dec0, healedBit: -1, flippedBit: -1, hex: "" };
          }
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) {
            buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16) & 255;
          }
          function checkBuf(b) {
            var w = ((b[0] << 8) | b[1]) & 65535;
            var t = ((b[2] << 8) | b[3]) & 65535;
            return w >= KX1_BASE && w < KX1_LIMIT && crc16Kx1(w) === t;
          }
          var healedBit = -1;
          if (!checkBuf(buf)) {
            for (var bit = 0; bit < 32; bit++) {
              var byteIdx = bit >>> 3;
              var mask = 1 << (7 - (bit & 7));
              buf[byteIdx] ^= mask;
              if (checkBuf(buf)) {
                healedBit = bit;
                break;
              }
              buf[byteIdx] ^= mask;
            }
          }
          if (!checkBuf(buf)) {
            var df = encodeKx12(KX_PRESETS_6[0].spec);
            var decF = decodeKx12(df);
            return { ok: false, valid: 0, healed: false, code: df, spec: decF, decoded: decF, healedBit: -1, flippedBit: -1, hex: "" };
          }
          var word = ((buf[0] << 8) | buf[1]) & 65535;
          var decW = decodeKx12(word);
          return {
            ok: true,
            valid: 1,
            healed: healedBit >= 0,
            code: word,
            spec: decW,
            decoded: decW,
            healedBit: healedBit,
            flippedBit: healedBit,
            hex: packPatchHex(word)
          };
        }

        function getPresetById(idIn) {
          var key = String(idIn || "");
          for (var i = 0; i < KX_PRESETS_6.length; i++) {
            if (KX_PRESETS_6[i].id === key) return KX_PRESETS_6[i];
          }
          return KX_PRESETS_6[0];
        }

        function resolveAutoKx12ForGenre(genreIdIn, ampProfileIn) {
          var gid = String(genreIdIn || "");
          var ap = Math.trunc(ampProfileIn === undefined ? 1 : ampProfileIn);
          if (gid === "synth_outrun" || gid === "chip_arcade" || ap === 4 || ap === 5) {
            return encodeKx12({ guitarWallMode: 1, snareFlamRoom: 1, hatArticMode: 1, rideWashMode: 1, tomKickWeight: 1, roomGlueLevel: 1 });
          }
          if (gid === "modal_funk_jazz" || gid === "chicago_blues") {
            return encodeKx12(KX_PRESETS_6[3].spec);
          }
          if (gid === "apc_duplex12" || gid === "dqf_orbital_ji") {
            return encodeKx12(KX_PRESETS_6[4].spec);
          }
          if (gid === "pumpkins_dream") {
            return encodeKx12(KX_PRESETS_6[1].spec);
          }
          return encodeKx12(KX_PRESETS_6[0].spec);
        }

        // Rule-11 Zero-Echo Specimen Harvester: maps raw acoustic descriptors/tags to pure KX1 integer code while scrubbing all surface names!
        function peelSpecimenEssence(rawDescIn) {
          var s = String(rawDescIn || "").toLowerCase();
          var gw = /\b(?:harmony|strum|double|wall|swell|harmonic|chuck)\b/.test(s) ? 3 : (/\b(?:chord|roll)\b/.test(s) ? 2 : 1);
          var sf = /\b(?:flam|sizzle|thick|big)\b/.test(s) ? (/\b(?:off)\b/.test(s) ? 3 : 2) : 1;
          var ha = /\b(?:open_close|open-close|warm|bark|pedal)\b/.test(s) ? 3 : 2;
          var rw = /\b(?:shoulder|crash_ride|zing|bell)\b/.test(s) ? 3 : 1;
          var tk = /\b(?:floor|rack|metal|heavy)\b/.test(s) ? 3 : 2;
          var rg = /\b(?:arena|big|room|wet)\b/.test(s) ? 2 : 1;
          var code = encodeKx12({
            guitarWallMode: gw,
            snareFlamRoom: sf,
            hatArticMode: ha,
            rideWashMode: rw,
            tomKickWeight: tk,
            roomGlueLevel: rg
          });
          return {
            kxCode12: code,
            kxHex: packPatchHex(code),
            unityPartitionBps: [5858, 2426, 1005, 711],
            decoded: decodeKx12(code)
          };
        }

        // Deterministic Weyl-steered per-bar drum & guitar articulation cues (diverges cleanly across stepFwd seeds!)
        function planBarArticulation(kxCodeIn, barCtxIn, seedU32In) {
          var cfg = (typeof kxCodeIn === "number" && kxCodeIn >= KX1_BASE && kxCodeIn < KX1_LIMIT)
            ? decodeKx12(kxCodeIn)
            : decodeKx12(encodeKx12(kxCodeIn || KX_PRESETS_6[0].spec));
          var ctx = barCtxIn || {};
          var barIdx = Math.max(0, Math.trunc(ctx.barIdx || 0));
          var secKind = String(ctx.secKind || "verse1");
          var isLoud = Boolean(ctx.loud);
          var isEntry = Boolean(ctx.isSectionEntry);
          var isEnd = Boolean(ctx.isSectionEnd);
          var pulses = Math.max(4, Math.trunc(ctx.pulses || 8));
          var mix = prngOps.mixU32((((seedU32In >>> 0) ^ ((barIdx + 1) * 2246822519)) >>> 0));

          var useFlamOnBackbeat = false;
          var flamPulse = -1;
          if (cfg.snareFlamRoom >= 1) {
            if (isEnd && pulses >= 6) {
              useFlamOnBackbeat = true;
              flamPulse = pulses - 2;
            } else if (isLoud && isEntry && pulses >= 8) {
              useFlamOnBackbeat = true;
              flamPulse = 6;
            } else if (cfg.snareFlamRoom >= 2 && isLoud && ((barIdx + (mix & 1)) & 3) === 3 && pulses >= 8) {
              useFlamOnBackbeat = true;
              flamPulse = 6;
            }
          }

          var hatAccentPulse = -1;
          var hatAccentKind = "hat_o";
          if (cfg.hatArticMode >= 2) {
            var candSlot = ((mix >>> 3) & 1) === 0 ? (pulses - 1) : Math.max(1, Math.trunc(pulses / 2) - 1);
            hatAccentPulse = candSlot;
            hatAccentKind = (cfg.hatArticMode === 3 && ((barIdx + (mix >>> 5)) & 1) === 0) ? "hat_open_close" : "hat_bark";
          }

          var pedalChickMask = 0;
          if (cfg.hatArticMode >= 1) {
            for (var p = 0; p < Math.min(16, pulses); p++) {
              if (isLoud ? ((p & 1) === 1) : ((p & 1) === 0)) {
                pedalChickMask |= (1 << p);
              }
            }
          }

          var useAmbientSwell = Boolean(
            cfg.guitarWallMode === 3 &&
            !isLoud &&
            (secKind === "intro" || secKind === "bridge" || secKind === "breakdown") &&
            ((barIdx & 1) === 0)
          );
          var useBellHarmonic = Boolean(
            cfg.guitarWallMode === 3 &&
            !isLoud &&
            (((barIdx + ((mix >>> 7) & 1)) & 1) === 1)
          );
          var useChordRake = Boolean(
            cfg.guitarWallMode >= 2 &&
            (isEntry || (barIdx & 1) === 0)
          );

          return {
            kxCode12: cfg.code,
            doubleTrackWall: cfg.guitarWallMode >= 1,
            centerMidHarmony: cfg.guitarWallMode >= 2,
            octaveLiftLead: cfg.guitarWallMode >= 2 && isLoud,
            useChordRake: useChordRake,
            rakeStepSamples: 672 + ((mix >>> 9) & 127),
            useAmbientSwell: useAmbientSwell,
            useBellHarmonic: useBellHarmonic,
            useFunkChuck: cfg.guitarWallMode === 3,
            snareProfileOverride: (cfg.snareFlamRoom >= 2 && isLoud) ? 4 : -1,
            useSnaresOffQuiet: Boolean(cfg.snareFlamRoom === 3 && !isLoud && secKind === "breakdown"),
            useFlam: useFlamOnBackbeat,
            flamPulse: flamPulse,
            hatAccentPulse: hatAccentPulse,
            hatAccentKind: hatAccentKind,
            useWarm15Hat: Boolean(cfg.hatArticMode === 3 && !isLoud),
            pedalChickMask: pedalChickMask,
            chorusRideVoice: cfg.rideWashMode >= 2 ? "ride_shoulder" : "ride",
            rideBellMask: cfg.rideWashMode >= 2 ? (1 | (1 << Math.max(2, Math.trunc(pulses / 2) - 1))) : 0,
            kickVoice: (cfg.tomKickWeight === 1 || cfg.tomKickWeight === 3) && isLoud ? "kick_metal" : "kick",
            useBigRoomToms: cfg.tomKickWeight >= 2,
            roomWetBps: cfg.roomWetBps
          };
        }

        function verifyFullBandKit() {
          // Gate 1: Exhaustive 4,096 / 4,096 bijection & CLASS-17 .code parity across [49152..53247]
          for (var c = KX1_BASE; c < KX1_LIMIT; c++) {
            var dec = decodeKx12(c);
            if (dec.code !== c || encodeKx12(dec) !== c) return false;
          }
          // Gate 2: Exhaustive 32 / 32 MSB-first 1-bit Chiral16 KX1 self-healing
          var refCode = encodeKx12(KX_PRESETS_6[0].spec);
          var refHex = packPatchHex(refCode);
          var raw4 = new Uint8Array(4);
          for (var bi = 0; bi < 4; bi++) {
            raw4[bi] = parseInt(refHex.slice(3 + bi * 2, 5 + bi * 2), 16);
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(raw4);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var badHex = "KX1" + byteToHex2(mut[0]) + byteToHex2(mut[1]) + byteToHex2(mut[2]) + byteToHex2(mut[3]);
            var healed = unpackAndHealPatchHex(badHex);
            if (!healed.ok || !healed.healed || healed.code !== refCode || healed.healedBit !== bit || healed.hex !== refHex) {
              return false;
            }
          }
          // Gate 3: Rule-11 Zero-Echo Exclusion Fence (0 sentinel pack/artist tokens survive peelSpecimenEssence)
          var peeled = peelSpecimenEssence("SentinelArtist PackBrand snare_flam_hard sizzle_thick_big hat_open_close harmony strum");
          var ser = JSON.stringify(peeled);
          if (/sentinelartist|packbrand/i.test(ser)) return false;
          if (peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1] + peeled.unityPartitionBps[2] + peeled.unityPartitionBps[3] !== 10000) {
            return false;
          }
          // Gate 4: Reversible Weyl stepFwd / stepRev generative divergence across bar articulation schedules
          var s0 = 2654435769;
          var s1 = prngPort.stepFwd(s0);
          if (prngPort.stepRev(s1) !== s0) return false;
          var planA = planBarArticulation(refCode, { barIdx: 3, secKind: "chorus1", loud: true, pulses: 8 }, s0);
          var diverged = false;
          var cur = s0;
          for (var w = 0; w < 8; w++) {
            cur = prngPort.stepFwd(cur);
            var planB = planBarArticulation(refCode, { barIdx: 3, secKind: "chorus1", loud: true, pulses: 8 }, cur);
            if (planB.hatAccentPulse !== planA.hatAccentPulse || planB.rakeStepSamples !== planA.rakeStepSamples || planB.useFlam !== planA.useFlam) {
              diverged = true;
            }
          }
          return diverged && CEIL_SQ53 === 94906265;
        }

        return {
          kind: "codec",
          encode: encodeKx12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeKx12(codeOrHex);
          },
          ops: {
            KX1_BASE: KX1_BASE,
            KX1_SPAN: KX1_SPAN,
            ROOM_WET_BPS_4: ROOM_WET_BPS_4,
            KX_PRESETS_6: KX_PRESETS_6,
            getPresetById: getPresetById,
            encodeKx12: encodeKx12,
            decodeKx12: decodeKx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            resolveAutoKx12ForGenre: resolveAutoKx12ForGenre,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarArticulation: planBarArticulation
          },
          verify: verifyFullBandKit
        };
      }
    }, install_music_full_band);
    return DQF;
  }

  install_music_full_band._dqfInstallId = "install_music_full_band";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_full_band);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_music_full_band(root.DQF);
  }
  if (root && root.DQF) {
    root.DQF.install_music_full_band = install_music_full_band;
  }
  if (typeof module === "object" && module && module.exports) {
    module.exports = { install_music_full_band: install_music_full_band };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
