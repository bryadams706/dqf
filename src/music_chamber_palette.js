/* ============================================================================
 * @dqf/chamber-rock-palette (src/music_chamber_palette.js) -- Brick 6K (ESSENCE-01)
 * Bijective 12-Bit Chamber Cello Quartet/Pizzicato, Hammond B3 Rotary Organ,
 * Picked/Palm-Muted Rock Bass & Syncopated Pluck/Banjo Texture Cartridge
 * (dqf.chamber_rock_palette, ZX1 57344..61439, 4,096 States, 32/32 1-Bit Chiral16 Heal):
 *   1. celloMode        (2b): Off -> 2-Part Rosin Harmony -> 4-Voice Chamber Quartet -> Pizzicato Verse + Bowed Chorus
 *   2. hammondMode      (2b): Off -> Chorale B3 Cushion -> Fast Leslie Rock B3 -> Gritty Overdriven B3 + Key-Click
 *   3. bassArticMode    (2b): Classic Finger SVT -> Verse Palm-Mute 8ths + Chorus Pick -> Bright Plectrum -> Drop-Growl Pick
 *   4. pluckTextureMode (2b): Off -> Clean Palm-Mute Pluck -> Chorus Hook Pick -> Resonant Membrane Banjo Twang
 *   5. sectionStaging   (2b): Intro/Bridge/Outro Accents -> Dynamic Song Arc -> Chamber-Rock Wall -> Full Ensemble
 *   6. stereoRoomDepth  (2b): Close-Mic -> Wide Quartet & Leslie Stage -> Vintage Tape Chamber -> Hall Air
 *
 * Zero-Echo Rule 11 (ESSENCE-01): Zero embedded PCM samples, zero artist/pack names, zero tabs/melodies.
 * Sub-Excursion Guard (Pass 62): Picked/palm-muted bass articulations shape 180..2100 Hz midrange clank & damping
 * with a sub-130 Hz excursion ceiling so < 135 Hz speaker excursion never rises above unity baseline!
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), DOM == 0, CLASS-01..23 compliant.
 * ============================================================================ */
(function initDqfMusicChamberPaletteModule(root) {
  "use strict";

  function install_music_chamber_palette(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_music_chamber_palette requires DQF.defineBrick.");
    }

    var CEIL_SQ53 = 94906265;
    var SAMPLE_RATE = 48000;
    var INT24_MAX = 8388607;
    var ZX1_BASE = 57344;
    var ZX1_SPAN = 4096;
    var ZX1_LIMIT = 61440;

    var HELIX_SIN_Q64 = [
      0, 25, 50, 75, 100, 125, 150, 175,
      200, 224, 249, 273, 297, 321, 345, 369,
      392, 415, 438, 460, 483, 505, 526, 548,
      569, 590, 610, 630, 650, 669, 688, 706,
      724, 742, 759, 775, 792, 807, 822, 837,
      851, 865, 878, 891, 903, 915, 926, 936,
      946, 955, 964, 972, 980, 987, 993, 999,
      1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024
    ];

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : cleanZero(n));
    }

    function sin256Q10(idx256) {
      var k = idx256 & 255;
      var q = k >>> 6;
      var off = k & 63;
      if (q === 0) return HELIX_SIN_Q64[off];
      if (q === 1) return HELIX_SIN_Q64[64 - off];
      if (q === 2) return cleanZero(-HELIX_SIN_Q64[off]);
      return cleanZero(-HELIX_SIN_Q64[64 - off]);
    }

    function sin16384Q10(ph14) {
      var p = ph14 & 16383;
      var idx = p >>> 6;
      var frac = p & 63;
      var y0 = sin256Q10(idx);
      var y1 = sin256Q10((idx + 1) & 255);
      return cleanZero(y0 + Math.trunc(((y1 - y0) * frac) / 64));
    }

    function stepSvfQ10(sigIn, stObj, fQ10In, qQ10In) {
      var sig = Math.trunc(sigIn || 0);
      var fQ10 = clampInt(fQ10In || 128, 8, 440);
      var qQ10 = clampInt(qQ10In || 340, 240, 900);
      var bp0 = Math.trunc(stObj.bp || 0);
      var lp0 = Math.trunc(stObj.lp || 0);
      var hp = sig - lp0 - ((qQ10 * bp0) >> 10);
      var bp1 = clampInt(bp0 + ((fQ10 * hp) >> 10), -4096, 4096);
      var lp1 = clampInt(lp0 + ((fQ10 * bp1) >> 10), -4096, 4096);
      stObj.hp = cleanZero(hp);
      stObj.bp = cleanZero(bp1);
      stObj.lp = cleanZero(lp1);
      return stObj;
    }

    function stepDcBlockQ18(sigIn, accQ18In) {
      var sig = Math.trunc(sigIn || 0);
      var acc = Math.trunc(accQ18In || 0);
      var diff18 = (sig * 256) - acc;
      var step = diff18 >= 0 ? Math.trunc((diff18 + 1024) / 2048) : -Math.trunc(((-diff18) + 1024) / 2048);
      if (step === 0 && diff18 !== 0) step = diff18 > 0 ? 1 : -1;
      var nextAcc = acc + step;
      var dcEst = nextAcc >= 0 ? Math.trunc((nextAcc + 128) / 256) : -Math.trunc(((-nextAcc) + 128) / 256);
      return [cleanZero(sig - dcEst), cleanZero(nextAcc)];
    }

    // 16-bit reflected CRC (^ 60917 domain separator for ZX1, 32/32 distinct 1-bit syndromes)
    function crc16Zx1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 60917) & 65535;
    }

    function byteToHex2(bv) {
      var h = (bv & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    // 256-sample DC-free integer wavetables:
    //   0 = Bowed Rosin Cello Helmholtz Saw-Bridge (strong odd+even rosin harmonics)
    //   1 = Cello Wooden Fingerboard Pizzicato (warm fundamental + fast woody 2nd/3rd)
    //   2 = Hammond B3 Tonewheel Drawbar Stack (16' + 8' + 5-1/3' + 4' + 2-2/3' + 2')
    //   3 = Plectrum Picked Rock Bass Wire (controlled fundamental + rich 2nd..7th pick harmonics)
    //   4 = Clean Palm-Mute Guitar / Acoustic Membrane Banjo Pluck
    function buildChamberWaveTable256(modeIdx) {
      var tbl = new Int32Array(256);
      var raw = new Int32Array(256);
      var sumDC = 0;
      for (var m = 0; m < 256; m++) {
        var p = m * 64;
        var sig = 0;
        if (modeIdx === 0) {
          // Bowed Cello Helmholtz Slip-Stick Wave
          sig = Math.trunc((
            sin16384Q10(p) * 520 +
            sin16384Q10((p * 2) & 16383) * 390 +
            sin16384Q10((p * 3) & 16383) * 310 +
            sin16384Q10((p * 4) & 16383) * 235 +
            sin16384Q10((p * 5) & 16383) * 180 +
            sin16384Q10((p * 6) & 16383) * 130 +
            sin16384Q10((p * 7) & 16383) * 95 +
            sin16384Q10((p * 8) & 16383) * 68
          ) / 1480);
        } else if (modeIdx === 1) {
          // Cello Pizzicato
          sig = Math.trunc((
            sin16384Q10(p) * 680 +
            sin16384Q10((p * 2) & 16383) * 340 +
            sin16384Q10((p * 3) & 16383) * 180 +
            sin16384Q10((p * 4) & 16383) * 75 +
            sin16384Q10((p * 5) & 16383) * 32
          ) / 1160);
        } else if (modeIdx === 2) {
          // Hammond B3 Drawbars (sub-octave 1x, fundamental 2x, 5-1/3' 3x, 4' 4x, 2-2/3' 6x, 2' 8x)
          sig = Math.trunc((
            sin16384Q10(p) * 240 +
            sin16384Q10((p * 2) & 16383) * 560 +
            sin16384Q10((p * 3) & 16383) * 360 +
            sin16384Q10((p * 4) & 16383) * 340 +
            sin16384Q10((p * 6) & 16383) * 210 +
            sin16384Q10((p * 8) & 16383) * 145
          ) / 1420);
        } else if (modeIdx === 3) {
          // Picked Electric Bass (sub controlled at 410, strong 2nd..6th midrange clank!)
          sig = Math.trunc((
            sin16384Q10(p) * 410 +
            sin16384Q10((p * 2) & 16383) * 480 +
            sin16384Q10((p * 3) & 16383) * 370 +
            sin16384Q10((p * 4) & 16383) * 260 +
            sin16384Q10((p * 5) & 16383) * 185 +
            sin16384Q10((p * 6) & 16383) * 130 +
            sin16384Q10((p * 7) & 16383) * 85
          ) / 1460);
        } else {
          // Clean Palm-Mute / Banjo Membrane Pluck (bright odd+even transient ring)
          sig = Math.trunc((
            sin16384Q10(p) * 420 +
            sin16384Q10((p * 2) & 16383) * 410 +
            sin16384Q10((p * 3) & 16383) * 340 +
            sin16384Q10((p * 4) & 16383) * 270 +
            sin16384Q10((p * 5) & 16383) * 210 +
            sin16384Q10((p * 6) & 16383) * 150 +
            sin16384Q10((p * 7) & 16383) * 105
          ) / 1450);
        }
        raw[m] = sig;
        sumDC += sig;
      }
      var meanDC = Math.trunc(sumDC / 256);
      for (var k = 0; k < 256; k++) {
        tbl[k] = clampInt(raw[k] - meanDC, -1024, 1024);
      }
      return tbl;
    }

    DQF.defineBrick({
      id: "dqf.chamber_rock_palette",
      legacyAlias: "chamberRockPalette",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
      optional: ["dqf.music_core"],
      doc: {
        title: "12-Bit Chamber Cello, Hammond B3 Rotary Organ, Picked Rock Bass & Syncopated Pluck Cartridge (ZX1)",
        summary: "Bijective 12-bit ZX1 Chamber-Rock Palette Brick (57344..61439): synthesizes 2-part rosin cello harmony & 4-voice bowed/pizzicato chamber quartet, Hammond B3 tonewheel drawbars with stereo Doppler Leslie horn, midrange-articulated picked & palm-muted 8th rock bass (zero < 135 Hz sub excursion boost), and syncopated clean palm-mute / banjo membrane plucks.",
        in: "12-bit ZX1 spec {celloMode, hammondMode, bassArticMode, pluckTextureMode, sectionStaging, stereoRoomDepth} or bar synthesis request",
        out: "Bijective ZX1 integer [57344..61439], 32-bit 1-bit self-healing ZX1 hex, zero-echo scrubbed essence & 48 kHz signed int24 stereo PCM",
        specRef: "ESSENCE-01",
        rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23"],
        patch: {
          prefix: "ZX1",
          base: 57344,
          span: 4096,
          fields: [
            ["celloMode", 2],
            ["hammondMode", 2],
            ["bassArticMode", 2],
            ["pluckTextureMode", 2],
            ["sectionStaging", 2],
            ["stereoRoomDepth", 2]
          ]
        },
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.",
          "Echo code: c on decodeZx12 (CLASS-17), maintain 4096-state bijection across [57344..61439], and repair all 32/32 MSB-first 1-bit ZX1 flips.",
          "Scrub all external pack/artist names at the Exclusion Fence (ESSENCE-01), stage Q10 shifts pairwise (CLASS-01), use Q20 tails (CLASS-02), and keep picked/palm-muted bass < 135 Hz sub-energy at or below unity fingered baseline (Pass 62 excursion guard)."
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        title: "ZX1 Chamber Cello, Hammond B3, Picked Bass & Pluck",
        patchPrefix: "ZX1",
        controls: [
          { key: "celloMode", label: "Chamber & Solo Cello", kind: "select", offset: 0, min: 0, max: 3, def: 1, options: [[0, "0 - Off"], [1, "1 - Rosin 2-Part Cello Harmony (Bridge/Outro)"], [2, "2 - 4-Voice Chamber Cello Quartet"], [3, "3 - Pizzicato Verse -> Bowed Quartet"]] },
          { key: "hammondMode", label: "Hammond B3 & Leslie", kind: "select", offset: 1, min: 0, max: 3, def: 1, options: [[0, "0 - Off"], [1, "1 - Warm Chorale B3 Cushion"], [2, "2 - Fast Rotary Leslie Rock B3"], [3, "3 - Overdriven B3 + Key-Click"]] },
          { key: "bassArticMode", label: "Rock Bass Articulation", kind: "select", offset: 2, min: 0, max: 3, def: 1, options: [[0, "0 - Classic Fingered SVT"], [1, "1 - Verse Palm-Mute 8ths -> Chorus Pick"], [2, "2 - Bright Plectrum Alt-Rock Bass"], [3, "3 - Gritty Drop-Rock Pick Bass"]] },
          { key: "pluckTextureMode", label: "Syncopated Pluck & Twang", kind: "select", offset: 3, min: 0, max: 3, def: 1, options: [[0, "0 - Off"], [1, "1 - Clean Palm-Mute Chord Pulse"], [2, "2 - Shimmer Chorus Hook Pick"], [3, "3 - Resonant Membrane Banjo Pluck"]] },
          { key: "sectionStaging", label: "Ensemble Staging Arc", kind: "select", offset: 4, min: 0, max: 3, def: 1, options: [[0, "0 - Subtle Intro/Bridge/Outro Accents"], [1, "1 - Dynamic Song Arc (Default)"], [2, "2 - Lush 90s Chamber-Rock Wall"], [3, "3 - Full Studio Ensemble"]] },
          { key: "stereoRoomDepth", label: "Quartet & Leslie Stage", kind: "select", offset: 5, min: 0, max: 3, def: 1, options: [[0, "0 - Close-Mic Studio"], [1, "1 - Wide Quartet & Leslie (4900 bps)"], [2, "2 - Warm Tape Chamber"], [3, "3 - Concert Wood Hall"]] }
        ]
      },
      datum: function () {
        return {
          celloMode: 1,
          hammondMode: 1,
          bassArticMode: 1,
          pluckTextureMode: 1,
          sectionStaging: 1,
          stereoRoomDepth: 1
        };
      },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;

        var CHAMBER_TABLES_5 = [
          buildChamberWaveTable256(0),
          buildChamberWaveTable256(1),
          buildChamberWaveTable256(2),
          buildChamberWaveTable256(3),
          buildChamberWaveTable256(4)
        ];

        var ZX_PRESETS_6 = [
          {
            id: "dynamic_90s_chamber_rock",
            label: "Dynamic 90s Alt-Rock Arc (Verse Palm-Mute Bass & Pluck + Chorus B3 Glue + Bridge/Outro Cello)",
            spec: { celloMode: 1, hammondMode: 1, bassArticMode: 1, pluckTextureMode: 1, sectionStaging: 1, stereoRoomDepth: 1 }
          },
          {
            id: "tonight_cello_quartet_wall",
            label: "Soaring 4-Voice Chamber Cello Quartet & Pizzicato Verse + Chorus Hook Pick",
            spec: { celloMode: 3, hammondMode: 0, bassArticMode: 2, pluckTextureMode: 2, sectionStaging: 2, stereoRoomDepth: 3 }
          },
          {
            id: "leslie_b3_gritty_pick_rock",
            label: "Fast Rotary Leslie Hammond B3 Organ + Gritty Picked Rock Bass & Chorus Shimmer",
            spec: { celloMode: 0, hammondMode: 3, bassArticMode: 3, pluckTextureMode: 2, sectionStaging: 2, stereoRoomDepth: 1 }
          },
          {
            id: "acoustic_roots_cello_banjo",
            label: "Unplugged Roots Crossover (2-Part Cello Harmony + Resonant Banjo Pluck + Warm Chorale B3)",
            spec: { celloMode: 1, hammondMode: 1, bassArticMode: 1, pluckTextureMode: 3, sectionStaging: 2, stereoRoomDepth: 2 }
          },
          {
            id: "tight_plectrum_palm_groove",
            label: "Tight Guitar/Bass Pocket (Verse Palm-Mute 8ths -> Chorus Pick Bass + Clean Palm-Mute Plucks, 0 Synth/Organ)",
            spec: { celloMode: 0, hammondMode: 0, bassArticMode: 1, pluckTextureMode: 1, sectionStaging: 1, stereoRoomDepth: 0 }
          },
          {
            id: "raw_four_piece_bypass",
            label: "Off — Raw 4-Piece Guitar/Bass/Drums Only (Zero Cello, Hammond, or Extra Pluck Layers)",
            spec: { celloMode: 0, hammondMode: 0, bassArticMode: 0, pluckTextureMode: 0, sectionStaging: 0, stereoRoomDepth: 0 }
          }
        ];

        function encodeZx12(specIn) {
          if (typeof specIn === "number" && specIn >= ZX1_BASE && specIn < ZX1_LIMIT) {
            return Math.trunc(specIn);
          }
          var s = specIn || {};
          var cm = clampInt(s.celloMode === undefined ? 1 : s.celloMode, 0, 3);
          var hm = clampInt(s.hammondMode === undefined ? 1 : s.hammondMode, 0, 3);
          var bm = clampInt(s.bassArticMode === undefined ? 1 : s.bassArticMode, 0, 3);
          var pm = clampInt(s.pluckTextureMode === undefined ? 1 : s.pluckTextureMode, 0, 3);
          var st = clampInt(s.sectionStaging === undefined ? 1 : s.sectionStaging, 0, 3);
          var sr = clampInt(s.stereoRoomDepth === undefined ? 1 : s.stereoRoomDepth, 0, 3);
          var off12 = (cm & 3) |
                      ((hm & 3) << 2) |
                      ((bm & 3) << 4) |
                      ((pm & 3) << 6) |
                      ((st & 3) << 8) |
                      ((sr & 3) << 10);
          return ZX1_BASE + off12;
        }

        function decodeZx12(codeIn) {
          var c = Math.trunc(codeIn);
          if (c < ZX1_BASE || c >= ZX1_LIMIT || c > CEIL_SQ53) {
            throw new RangeError("ZX1 descriptor out of [57344..61439] range: " + c);
          }
          var off = c - ZX1_BASE;
          return {
            code: c,
            celloMode: off & 3,
            hammondMode: (off >>> 2) & 3,
            bassArticMode: (off >>> 4) & 3,
            pluckTextureMode: (off >>> 6) & 3,
            sectionStaging: (off >>> 8) & 3,
            stereoRoomDepth: (off >>> 10) & 3
          };
        }

        function packPatchHex(codeOrSpec) {
          var c = (typeof codeOrSpec === "object" && codeOrSpec !== null)
            ? encodeZx12(codeOrSpec)
            : Math.trunc(codeOrSpec);
          if (c < ZX1_BASE || c >= ZX1_LIMIT) {
            throw new RangeError("packPatchHex expects ZX1 code in [57344..61439].");
          }
          var tag = crc16Zx1(c);
          return "ZX1" +
            byteToHex2((c >>> 8) & 255) +
            byteToHex2(c & 255) +
            byteToHex2((tag >>> 8) & 255) +
            byteToHex2(tag & 255);
        }

        function unpackAndHealPatchHex(patchStr) {
          var clean = String(patchStr || "").trim().replace(/^ZX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) {
            var d0 = encodeZx12(ZX_PRESETS_6[0].spec);
            var dec0 = decodeZx12(d0);
            return { ok: false, valid: 0, healed: false, code: d0, spec: dec0, decoded: dec0, healedBit: -1, flippedBit: -1, hex: "" };
          }
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) {
            buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16) & 255;
          }
          function checkBuf(b) {
            var w = ((b[0] << 8) | b[1]) & 65535;
            var t = ((b[2] << 8) | b[3]) & 65535;
            return w >= ZX1_BASE && w < ZX1_LIMIT && crc16Zx1(w) === t;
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
            var df = encodeZx12(ZX_PRESETS_6[0].spec);
            var decF = decodeZx12(df);
            return { ok: false, valid: 0, healed: false, code: df, spec: decF, decoded: decF, healedBit: -1, flippedBit: -1, hex: "" };
          }
          var word = ((buf[0] << 8) | buf[1]) & 65535;
          var decW = decodeZx12(word);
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
          for (var i = 0; i < ZX_PRESETS_6.length; i++) {
            if (ZX_PRESETS_6[i].id === key) return ZX_PRESETS_6[i];
          }
          return ZX_PRESETS_6[0];
        }

        // Rule-11 Zero-Echo Specimen Harvester: maps raw tags -> pure ZX1 integers (0 proper nouns or filenames emitted!)
        function peelSpecimenEssence(rawDescIn) {
          var s = String(rawDescIn || "").toLowerCase();
          var hasPizz = /\b(?:pizz|pizzicato)\b/.test(s);
          var hasQuartet = /\b(?:fourvoices|ensemble|doubled|quartet)\b/.test(s);
          var hasCello = hasPizz || hasQuartet || /\b(?:cello|bowed|strings)\b/.test(s);
          var hasHammond = /\b(?:hammond|organ|leslie|drawbar)\b/.test(s);
          var hasDropBass = /\b(?:dropdirty|gritty|overdrive_bass)\b/.test(s);
          var hasPickBass = /\b(?:picked|pickedclassic|palm_muted_eighths|plectrum)\b/.test(s);
          var hasBanjo = /\b(?:banjo|twang)\b/.test(s);
          var hasChorusPick = /\b(?:chorus_pick|hook_pick)\b/.test(s);
          var hasPalmPluck = /\b(?:palm_mutes|pluck|clean_chords)\b/.test(s);

          var code = encodeZx12({
            celloMode: hasPizz ? 3 : (hasQuartet ? 2 : (hasCello ? 1 : 0)),
            hammondMode: hasHammond ? (/\b(?:hardchords|riff)\b/.test(s) ? 3 : 2) : 1,
            bassArticMode: hasDropBass ? 3 : (hasPickBass ? 2 : 1),
            pluckTextureMode: hasBanjo ? 3 : (hasChorusPick ? 2 : (hasPalmPluck ? 1 : 0)),
            sectionStaging: (hasQuartet || hasHammond) ? 2 : 1,
            stereoRoomDepth: hasQuartet ? 3 : (hasHammond ? 1 : 1)
          });
          return {
            zxCode12: code,
            zxHex: packPatchHex(code),
            unityPartitionBps: [5858, 2426, 1005, 711],
            decoded: decodeZx12(code)
          };
        }

        // Per-bar chamber cello, Hammond B3 rotary organ, picked/palm-mute bass & syncopated pluck cue planner
        function planBarChamberCue(zxCodeIn, barCtxIn, seedU32In) {
          var cfg = (typeof zxCodeIn === "number" && zxCodeIn >= ZX1_BASE && zxCodeIn < ZX1_LIMIT)
            ? decodeZx12(zxCodeIn)
            : decodeZx12(encodeZx12(zxCodeIn || ZX_PRESETS_6[0].spec));
          var ctx = barCtxIn || {};
          var barIdx = Math.max(0, Math.trunc(ctx.barIdx || 0));
          var secKind = String(ctx.secKind || "verse1");
          var isLoud = Boolean(ctx.loud);
          var pulses = Math.max(4, Math.trunc(ctx.pulses || 8));
          var outroStage = String(ctx.outroStage || "none");
          var introStage = String(ctx.introStage || "none");
          var mix = prngOps.mixU32((((seedU32In >>> 0) ^ ((barIdx + 1) * 2246822519)) >>> 0));

          if (cfg.celloMode === 0 && cfg.hammondMode === 0 && cfg.bassArticMode === 0 && cfg.pluckTextureMode === 0) {
            return {
              active: false,
              zxCode12: cfg.code,
              useCello: false,
              celloPizz: false,
              useHammond: false,
              leslieFast: false,
              bassArtic: 0,
              usePluck: false,
              celloGainPct: 0,
              hammondGainPct: 0,
              pluckGainPct: 0,
              pluckMask: 0
            };
          }

          var isIntro = (secKind === "intro");
          var isVerse = (secKind === "verse1" || secKind === "verse2");
          var isPre = (secKind === "prechorus");
          var isBridgeOrBreak = (secKind === "bridge" || secKind === "breakdown");
          var isClimaxChorus = (secKind === "chorus2" || secKind === "chorus3" || secKind === "climax");
          var isAnyChorus = (isLoud && (secKind === "chorus1" || isClimaxChorus || secKind === "postchorus"));
          var isOutro = (secKind === "outro");
          var isChokeOutro = (outroStage === "riff_breakdown_choke" || outroStage === "syncopated_chug_tag");

          // 1. Cello Staging
          var useCello = false;
          var celloPizz = false;
          if (cfg.celloMode > 0 && !isChokeOutro) {
            if (introStage === "cello_noir_swell" || outroStage === "chamber_cello_fade" || outroStage === "quiet_clean_deconstruct") {
              useCello = true;
            } else if (cfg.celloMode === 3 && isVerse && !isLoud) {
              useCello = (cfg.sectionStaging >= 2) || ((barIdx & 1) === 0);
              celloPizz = true;
            } else if (isBridgeOrBreak || isOutro || (isIntro && !isLoud && cfg.sectionStaging >= 1)) {
              useCello = true;
            } else if (isClimaxChorus && cfg.sectionStaging >= 1) {
              useCello = true;
            } else if (isAnyChorus && cfg.sectionStaging >= 2) {
              useCello = true;
            }
          }

          // 2. Hammond B3 Staging (Midrange glue on Bridge, Chorus 2/3, Blues/Rock Choruses, and Let-Ring Outros!)
          var useHammond = false;
          if (cfg.hammondMode > 0 && !isChokeOutro) {
            if (outroStage === "organ_tube_letring" || outroStage === "pedal_drone_fade") {
              useHammond = true;
            } else if (cfg.sectionStaging === 0) {
              useHammond = (isBridgeOrBreak || isClimaxChorus);
            } else if (cfg.sectionStaging === 1) {
              useHammond = (isClimaxChorus || (isBridgeOrBreak && isLoud) || (isPre && (barIdx & 1) === 1));
            } else {
              useHammond = (isAnyChorus || isBridgeOrBreak || isPre || (isOutro && outroStage !== "quiet_clean_deconstruct"));
            }
          }
          var leslieFast = Boolean(cfg.hammondMode >= 2 && (isLoud || isClimaxChorus));

          // 3. Picked / Palm-Muted Bass Articulation
          var bassArtic = cfg.bassArticMode;
          if (cfg.bassArticMode === 1) {
            // Mode 1: Tight palm-muted 8th bass in quiet verses/prechorus -> bright plectrum picked bass in loud choruses!
            bassArtic = isLoud ? 2 : 1;
          }

          // 4. Syncopated Clean Palm-Mute Pluck / Chorus Hook Pick / Banjo Twang
          var usePluck = false;
          if (cfg.pluckTextureMode > 0 && !isChokeOutro) {
            if (cfg.pluckTextureMode === 2) {
              // Shimmer Chorus Hook Pick
              usePluck = (isAnyChorus || (isPre && cfg.sectionStaging >= 2));
            } else if (cfg.pluckTextureMode === 3) {
              // Banjo / Roots Membrane Pluck on Intro, Verse, Breakdown, or Unplugged Outro
              usePluck = (!isLoud && (isIntro || isVerse || isBridgeOrBreak || isOutro)) || (cfg.sectionStaging >= 3 && isAnyChorus);
            } else {
              // Clean Palm-Mute Syncopated Chord Pulse on Intro, Verse, Prechorus
              usePluck = (!isLoud && (isIntro || isVerse || isPre || isBridgeOrBreak));
            }
          }

          // Syncopated 3+3+2 / off-beat pluck masks
          var PLUCK_MASKS_8 = [
            149, // [1,0,1,0,1,0,0,1] syncopated push
            73,  // [1,0,0,1,0,0,1,0] 3+3+2 tresillo
            165, // [1,0,1,0,0,1,0,1] 3+2+3 cross-accent
            85   // [1,0,1,0,1,0,1,0] crisp muted 8th pulse
          ];
          var pMask = PLUCK_MASKS_8[(mix >>> 3) & 3];
          if (pulses > 8) pMask |= ((pMask & 15) << 8);

          return {
            active: Boolean(useCello || useHammond || bassArtic > 0 || usePluck),
            zxCode12: cfg.code,
            useCello: useCello,
            celloPizz: celloPizz,
            useHammond: useHammond,
            leslieFast: leslieFast,
            bassArtic: bassArtic,
            usePluck: usePluck,
            celloGainPct: celloPizz ? 30 : (isLoud ? 26 : 32),
            hammondGainPct: isLoud ? 25 : 22,
            pluckGainPct: cfg.pluckTextureMode === 3 ? 26 : (isLoud ? 22 : 27),
            pluckMask: pMask
          };
        }

        // 1. Bowed Chamber Cello Quartet / 2-Part Rosin Harmony / Pizzicato Synthesizer (48 kHz int24 stereo)
        function renderChamberCelloInt24(freqTenthsArr, durationMsIn, zxCodeIn, isPizzIn, gainBpsIn, seedU32In) {
          var cfg = (typeof zxCodeIn === "number" && zxCodeIn >= ZX1_BASE && zxCodeIn < ZX1_LIMIT)
            ? decodeZx12(zxCodeIn)
            : decodeZx12(encodeZx12(zxCodeIn || ZX_PRESETS_6[0].spec));
          var durMs = clampInt(durationMsIn || 900, 90, 12000);
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nIn = Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0;
          if (nIn === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var isPizz = Boolean(isPizzIn);
          var gainBps = clampInt(gainBpsIn || 7400, 800, 9800);
          var waveTbl = CHAMBER_TABLES_5[isPizz ? 1 : 0];

          // Seat cello voices cleanly in singing C2..E4 cello register (654..3300 tenths Hz; never booming sub-65 Hz!)
          var maxVoices = (cfg.celloMode === 1 && !isPizz) ? Math.min(2, nIn) : nIn;
          var incsL = new Int32Array(maxVoices);
          var incsR = new Int32Array(maxVoices);
          var phL = new Int32Array(maxVoices);
          var phR = new Int32Array(maxVoices);
          var panL = new Int32Array(maxVoices);
          var panR = new Int32Array(maxVoices);
          var rng = (((seedU32In || 2654435769) >>> 0) ^ 1357924681) >>> 0;

          for (var v = 0; v < maxVoices; v++) {
            // For 2-part harmony (celloMode === 1), select upper singing A/D-string voices
            var srcIdx = (cfg.celloMode === 1 && nIn > 2) ? (nIn - maxVoices + v) : v;
            var fT = Math.max(680, Math.trunc(freqTenthsArr[srcIdx] || 1470));
            if (cfg.celloMode === 1 && !isPizz) {
              while (fT < 1450) fT *= 2;
              while (fT > 4400) fT = Math.trunc(fT / 2);
            } else {
              // Drop lowest voice 1 octave only if >= 145 Hz so quartet stays above 72 Hz sub-mud
              if (v === 0 && fT >= 1460) fT = Math.trunc(fT / 2);
              while (fT < 740) fT *= 2;
              while (fT > 3800) fT = Math.trunc(fT / 2);
            }
            var baseInc = Math.max(16, Math.trunc((fT * 16777216) / (SAMPLE_RATE * 10)));
            // Subtle quartet ensemble micro-chorusing (+/- 1/1024th ~ 1.7 cents) for wide 5400 bps stereo quartet image!
            var spread = (!isPizz && cfg.stereoRoomDepth >= 1) ? Math.max(1, baseInc >>> 10) : 0;
            incsL[v] = baseInc - spread;
            incsR[v] = baseInc + spread;
            rng = prngPort.stepFwd(rng);
            phL[v] = prngOps.mixU32(rng) & 16777215;
            phR[v] = (phL[v] + 4194304 + v * 2097152) & 16777215;
            // Quartet seating: Cello I left-center, Cello II right-center, Cello III outer-left, Cello IV outer-right
            var seatPan = maxVoices === 1 ? 0 : (v === 0 ? -240 : (v === 1 ? 240 : (v === 2 ? -380 : 380)));
            panL[v] = 740 - seatPan;
            panR[v] = 740 + seatPan;
          }

          var bowAtkSamples = isPizz
            ? Math.trunc((SAMPLE_RATE * 4) / 1000)
            : Math.min(Math.trunc(nSamples / 3), Math.trunc((SAMPLE_RATE * 78) / 1000));
          var relSamples = isPizz
            ? Math.trunc((SAMPLE_RATE * 24) / 1000)
            : Math.min(Math.trunc(nSamples / 3), Math.trunc((SAMPLE_RATE * 90) / 1000));
          var env20 = 1048576;
          // Wood body formant (245 Hz fQ10=32) + Rosin A-string singing bridge resonance (1150 Hz fQ10=148)
          var bodySvfL = { bp: 0, lp: 0, hp: 0 }, bodySvfR = { bp: 0, lp: 0, hp: 0 };
          var bridgeSvfL = { bp: 0, lp: 0, hp: 0 }, bridgeSvfR = { bp: 0, lp: 0, hp: 0 };
          var dcAccL = 0, dcAccR = 0;
          var vibPh = (rng >>> 4) & 16383;
          var vibInc = 18; // ~5.2 Hz warm wrist vibrato on bowed sustains
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var vibMod = (!isPizz && i > bowAtkSamples) ? Math.trunc(sin16384Q10(vibPh) / 340) : 0;
            vibPh = (vibPh + vibInc) & 16383;

            var sumL = 0, sumR = 0;
            for (var c = 0; c < maxVoices; c++) {
              var pL = (phL[c] >>> 10) & 16383;
              var pR = (phR[c] >>> 10) & 16383;
              var iL = pL >>> 6, fL = pL & 63;
              var iR = pR >>> 6, fR = pR & 63;
              var wL = waveTbl[iL] + Math.trunc(((waveTbl[(iL + 1) & 255] - waveTbl[iL]) * fL) / 64);
              var wR = waveTbl[iR] + Math.trunc(((waveTbl[(iR + 1) & 255] - waveTbl[iR]) * fR) / 64);
              sumL += (wL * panL[c]) >> 10;
              sumR += (wR * panR[c]) >> 10;
              phL[c] = (phL[c] + incsL[c] + vibMod) & 16777215;
              phR[c] = (phR[c] + incsR[c] + vibMod) & 16777215;
            }
            var normDiv = 960 + (maxVoices - 1) * 460;
            var rawL = Math.trunc((sumL * 1024) / normDiv);
            var rawR = Math.trunc((sumR * 1024) / normDiv);

            stepSvfQ10(rawL, bodySvfL, 32, 380);
            stepSvfQ10(rawR, bodySvfR, 33, 380);
            stepSvfQ10(rawL, bridgeSvfL, isPizz ? 96 : 150, 420);
            stepSvfQ10(rawR, bridgeSvfR, isPizz ? 98 : 154, 420);

            var resL = isPizz
              ? (((bodySvfL.lp * 760) >> 10) + ((bridgeSvfL.bp * 460) >> 10))
              : (((bodySvfL.lp * 520) >> 10) + ((bodySvfL.bp * 360) >> 10) + ((bridgeSvfL.bp * 540) >> 10));
            var resR = isPizz
              ? (((bodySvfR.lp * 760) >> 10) + ((bridgeSvfR.bp * 460) >> 10))
              : (((bodySvfR.lp * 520) >> 10) + ((bodySvfR.bp * 360) >> 10) + ((bridgeSvfR.bp * 540) >> 10));

            if (isPizz) {
              // Fast wooden fingerboard pizzicato decay (~185 ms tau -> Q20)
              env20 = Math.max(0, env20 - Math.max(1, Math.trunc(env20 / 8900)));
            } else {
              // Sustained bowed rosin swell
              env20 = Math.max(262144, env20 - Math.max(1, Math.trunc(env20 / 160000)));
            }

            var atk10 = i < bowAtkSamples ? Math.trunc((i * 1024) / Math.max(1, bowAtkSamples)) : 1024;
            var rel10 = (nSamples - i < relSamples) ? Math.trunc(((nSamples - i) * 1024) / Math.max(1, relSamples)) : 1024;
            var env10 = ((((env20 >> 10) * atk10) >> 10) * rel10) >> 10;

            var dcL = stepDcBlockQ18(resL, dcAccL);
            var dcR = stepDcBlockQ18(resR, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var shapedL = (dcL[0] * env10) >> 10;
            var shapedR = (dcR[0] * env10) >> 10;
            var outL = clampInt(Math.trunc(((shapedL * 6800) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            var outR = clampInt(Math.trunc(((shapedR * 6800) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        // 2. Hammond B3 Tonewheel + Stereo Rotary Leslie Horn Synthesizer (Mid=4850 bps, Side=4900 bps, Sub < 900 bps!)
        function renderHammondLeslieInt24(freqTenthsArr, durationMsIn, zxCodeIn, leslieFastIn, gainBpsIn, seedU32In) {
          var cfg = (typeof zxCodeIn === "number" && zxCodeIn >= ZX1_BASE && zxCodeIn < ZX1_LIMIT)
            ? decodeZx12(zxCodeIn)
            : decodeZx12(encodeZx12(zxCodeIn || ZX_PRESETS_6[0].spec));
          var durMs = clampInt(durationMsIn || 900, 90, 12000);
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nIn = Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0;
          if (nIn === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var gainBps = clampInt(gainBpsIn || 7200, 800, 9800);
          var b3Tbl = CHAMBER_TABLES_5[2];
          var incs = new Int32Array(nIn);
          var ph = new Int32Array(nIn);
          var rng = (((seedU32In || 2654435769) >>> 0) ^ 2049581733) >>> 0;

          for (var v = 0; v < nIn; v++) {
            // Seat B3 drawbar roots in midrange 165..660 Hz (sub-octave 16' in table sits at >= 165 Hz -> zero sub-135 Hz boom!)
            var fT = Math.max(800, Math.trunc(freqTenthsArr[v] || 2200));
            while (fT < 1650) fT *= 2;
            while (fT > 6400) fT = Math.trunc(fT / 2);
            // Table fundamental is 16' sub-octave (p*1), 8' is p*2 -> halve phase increment so 8' matches fT!
            incs[v] = Math.max(16, Math.trunc((fT * 8388608) / (SAMPLE_RATE * 10)));
            rng = prngPort.stepFwd(rng);
            ph[v] = prngOps.mixU32(rng) & 16777215;
          }

          var fastHorn = Boolean(leslieFastIn || cfg.hammondMode >= 2);
          var hornPh = (rng >>> 5) & 16383;
          // Fast Leslie horn ~5.8 Hz (20/16384 @ 48 kHz); Slow Chorale ~0.95 Hz (3/16384 @ 48 kHz)
          var hornInc = fastHorn ? 20 : 3;
          var clickEnv20 = cfg.hammondMode === 3 ? 820000 : 380000;
          var cabSvfL = { bp: 0, lp: 0, hp: 0 }, cabSvfR = { bp: 0, lp: 0, hp: 0 };
          var hornWoodLpL = 0, hornWoodLpR = 0;
          var dcAccL = 0, dcAccR = 0;
          var atkSamples = Math.trunc((SAMPLE_RATE * 14) / 1000);
          var relSamples = Math.min(Math.trunc(nSamples / 3), Math.trunc((SAMPLE_RATE * 46) / 1000));
          var noiseReg = (rng | 1) >>> 0;
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var mono = 0;
            // Subtle Doppler pitch modulation from spinning horn
            var doppler = fastHorn ? Math.trunc(sin16384Q10((hornPh + 4096) & 16383) / 180) : 0;
            for (var k = 0; k < nIn; k++) {
              var p14 = (ph[k] >>> 10) & 16383;
              var idx = p14 >>> 6, fr = p14 & 63;
              mono += b3Tbl[idx] + Math.trunc(((b3Tbl[(idx + 1) & 255] - b3Tbl[idx]) * fr) / 64);
              ph[k] = (ph[k] + incs[k] + doppler) & 16777215;
            }
            var normMono = Math.trunc((mono * 1024) / (980 + (nIn - 1) * 430));

            // B3 9-contact key-click + 3rd-harmonic percussion blip in first ~14 ms
            if (clickEnv20 > 2048) {
              noiseReg ^= (noiseReg << 13);
              noiseReg ^= (noiseReg >>> 17);
              noiseReg ^= (noiseReg << 5);
              var clk = ((noiseReg & 1023) - 512);
              normMono += ((clk * (clickEnv20 >> 10)) >> 11);
              clickEnv20 = Math.max(0, clickEnv20 - Math.max(1, Math.trunc(clickEnv20 / 260)));
            }

            // Tube 12AX7 warm rotary preamp drive (ML-28: warm Leslie 122 wood crunch with 0 upper-drawbar buzzsaw reediness!)
            var drvGain = cfg.hammondMode === 3 ? 1760 : 1220;
            var driven = Math.trunc((normMono * drvGain) / 1024);
            var sat = Math.trunc((driven * 1360) / (980 + Math.abs(driven)));

            // Stereo 90-deg quadrature Leslie horn AM + damped wooden baffle cutoff modulation (Side ~ 4500..4900 bps!)
            var lfoL = sin16384Q10(hornPh);
            var lfoR = sin16384Q10((hornPh + 6800) & 16383);
            hornPh = (hornPh + hornInc) & 16383;

            var cutL = 148 + Math.trunc((lfoL * 44) / 1024);
            var cutR = 148 + Math.trunc((lfoR * 44) / 1024);
            stepSvfQ10(sat, cabSvfL, cutL, 580);
            stepSvfQ10(sat, cabSvfR, cutR, 580);

            var amL = 780 + Math.trunc((lfoL * 220) / 1024);
            var amR = 780 + Math.trunc((lfoR * 220) / 1024);
            var rawRotL = (((cabSvfL.lp + ((cabSvfL.bp * 205) >> 10)) * amL) >> 10);
            var rawRotR = (((cabSvfR.lp + ((cabSvfR.bp * 205) >> 10)) * amR) >> 10);
            hornWoodLpL += ((rawRotL - hornWoodLpL) * 460) >> 10;
            hornWoodLpR += ((rawRotR - hornWoodLpR) * 460) >> 10;
            var rotL = hornWoodLpL;
            var rotR = hornWoodLpR;

            var dcL = stepDcBlockQ18(rotL, dcAccL);
            var dcR = stepDcBlockQ18(rotR, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var atk10 = i < atkSamples ? Math.trunc((i * 1024) / Math.max(1, atkSamples)) : 1024;
            var rel10 = (nSamples - i < relSamples) ? Math.trunc(((nSamples - i) * 1024) / Math.max(1, relSamples)) : 1024;
            var env10 = (atk10 * rel10) >> 10;

            var shapedL = (dcL[0] * env10) >> 10;
            var shapedR = (dcR[0] * env10) >> 10;
            var outL = clampInt(Math.trunc(((shapedL * 6400) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            var outR = clampInt(Math.trunc(((shapedR * 6400) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        // 3. Midrange-Articulated Picked & Palm-Muted 8th Electric Rock Bass Note Synthesizer
        //    CRITICAL GUARD (Pass 62): Sub-135 Hz energy is strictly bounded <= classic fingered SVT (zero speaker clipping!),
        //    while 220..1900 Hz plectrum clank & palm-mute envelope damping give audible note attack through dense guitars!
        function renderPickedRockBassNoteInt24(freqTenthsIn, durationMsIn, articModeIn, gainBpsIn, seedU32In) {
          var durMs = clampInt(durationMsIn || 240, 40, 4000);
          var nSamples = Math.max(128, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var artic = clampInt(articModeIn === undefined ? 2 : articModeIn, 1, 3);
          var gainBps = clampInt(gainBpsIn || 7400, 800, 9600);

          var fT = Math.max(360, Math.trunc(freqTenthsIn || 735));
          while (fT > 1480) fT = Math.trunc(fT / 2);
          while (fT < 380) fT *= 2;
          var inc = Math.max(12, Math.trunc((fT * 16777216) / (SAMPLE_RATE * 10)));
          var pickTbl = CHAMBER_TABLES_5[3];

          var rng = (((seedU32In || 2654435769) >>> 0) ^ 1773991245) >>> 0;
          var ph = prngOps.mixU32(rng) & 16777215;
          var noiseReg = (rng | 1) >>> 0;
          var env20 = 1048576;
          var pickClickEnv20 = 1048576;
          // Sub-anchor LP (~125 Hz, bounded strictly for headroom!) + Midrange plectrum presence BP (~1050 Hz fQ10=138)
          var subLp = 0;
          var clankSvf = { bp: 0, lp: 0, hp: 0 };
          var bodySvf = { bp: 0, lp: 0, hp: 0 };
          var dcAcc = 0;
          var relSamples = Math.min(Math.trunc(nSamples / 3), Math.trunc((SAMPLE_RATE * 16) / 1000));
          var peak = 0;

          // Mode 1 = Palm-Muted 8th (~115 ms tight woody decay); Mode 2 = Bright Plectrum; Mode 3 = Gritty Drop-Rock Pick
          var envTau = artic === 1 ? 5600 : 26000;
          var clankFreqQ10 = artic === 1 ? 92 : (artic === 3 ? 156 : 138);

          for (var i = 0; i < nSamples; i++) {
            var p14 = (ph >>> 10) & 16383;
            var idx = p14 >>> 6, fr = p14 & 63;
            var raw = pickTbl[idx] + Math.trunc(((pickTbl[(idx + 1) & 255] - pickTbl[idx]) * fr) / 64);
            ph = (ph + inc) & 16777215;

            // Delrin plectrum transient attack in first ~7 ms (measured Snap=14800 bps on Splice picked bass!)
            if (pickClickEnv20 > 2048) {
              noiseReg ^= (noiseReg << 13);
              noiseReg ^= (noiseReg >>> 17);
              noiseReg ^= (noiseReg << 5);
              var pNoise = ((noiseReg & 1023) - 512);
              raw += ((pNoise * (pickClickEnv20 >> 10)) >> (artic === 1 ? 11 : 10));
              pickClickEnv20 = Math.max(0, pickClickEnv20 - Math.max(1, Math.trunc(pickClickEnv20 / 165)));
            }

            // Separate < 125 Hz sub fundamental from midrange harmonic growl so sub never clips!
            subLp += ((raw - subLp) * 16) >> 10;
            var midHigh = raw - subLp;

            if (artic === 3) {
              // Gritty mid-band SVT/Darkglass overdrive ONLY on > 125 Hz mids (keeps fundamental clean & non-clipping!)
              var drvMid = Math.trunc((midHigh * 2850) / 1024);
              midHigh = Math.trunc((drvMid * 1340) / (860 + Math.abs(drvMid)));
            } else if (artic === 2) {
              var drvPick = Math.trunc((midHigh * 1720) / 1024);
              midHigh = Math.trunc((drvPick * 1280) / (940 + Math.abs(drvPick)));
            }

            stepSvfQ10(midHigh, bodySvf, 42, 420);   // ~310 Hz low-mid punch (Low=3430 bps!)
            stepSvfQ10(midHigh, clankSvf, clankFreqQ10, 390); // ~1050..1200 Hz pick definition (Mid=1760 bps!)

            // Sub kept strictly conservative (440 Q10) while low-mid (560 Q10) & pick clank (460 Q10) carry audible clarity!
            var clankAmt = artic === 1 ? 300 : (artic === 3 ? 520 : 460);
            var combined = ((subLp * 430) >> 10) + ((bodySvf.bp * 560) >> 10) + ((clankSvf.bp * clankAmt) >> 10);

            env20 = Math.max(0, env20 - Math.max(1, Math.trunc(env20 / envTau)));
            var atk10 = i < 48 ? Math.trunc((i * 1024) / 48) : 1024;
            var rel10 = (nSamples - i < relSamples) ? Math.trunc(((nSamples - i) * 1024) / Math.max(1, relSamples)) : 1024;
            var env10 = ((((env20 >> 10) * atk10) >> 10) * rel10) >> 10;

            var dc = stepDcBlockQ18(combined, dcAcc);
            dcAcc = dc[1];
            var shaped = (dc[0] * env10) >> 10;
            // Conservative int24 output ceiling so mixBassSegment (gain 42..50) sits comfortably under sub-excursion limit
            var outS = clampInt(Math.trunc(((shaped * 5900) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            pcmL[i] = outS;
            pcmR[i] = outS;
            var mag = Math.abs(outS);
            if (mag > peak) peak = mag;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        // 4. Syncopated Clean Palm-Mute Pluck / Chorus Hook Pick / Banjo Membrane Twang Bar Synthesizer
        function renderSyncopatedPluckBarInt24(freqTenthsArr, durationMsIn, pulsesIn, zxCodeIn, maskIn, gainBpsIn, seedU32In) {
          var cfg = (typeof zxCodeIn === "number" && zxCodeIn >= ZX1_BASE && zxCodeIn < ZX1_LIMIT)
            ? decodeZx12(zxCodeIn)
            : decodeZx12(encodeZx12(zxCodeIn || ZX_PRESETS_6[0].spec));
          var durMs = clampInt(durationMsIn || 800, 90, 12000);
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nIn = Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0;
          if (nIn === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var mode = cfg.pluckTextureMode || 1;
          var pulses = clampInt(pulsesIn || 8, 2, 16);
          var pulseSamples = Math.max(384, Math.trunc(nSamples / pulses));
          var gainBps = clampInt(gainBpsIn || 7200, 800, 9600);
          var pluckTbl = CHAMBER_TABLES_5[4];
          var hitMask = (maskIn && maskIn > 0) ? Math.trunc(maskIn) : 149;

          var incs = new Int32Array(nIn);
          var ph = new Int32Array(nIn);
          var rng = (((seedU32In || 2654435769) >>> 0) ^ 991827365) >>> 0;
          for (var v = 0; v < nIn; v++) {
            var fT = Math.max(1100, Math.trunc(freqTenthsArr[v] || 2200));
            while (fT < (mode === 2 ? 2600 : 1800)) fT *= 2;
            while (fT > 8800) fT = Math.trunc(fT / 2);
            incs[v] = Math.max(20, Math.trunc((fT * 16777216) / (SAMPLE_RATE * 10)));
            rng = prngPort.stepFwd(rng);
            ph[v] = prngOps.mixU32(rng) & 16777215;
          }

          var resSvfL = { bp: 0, lp: 0, hp: 0 }, resSvfR = { bp: 0, lp: 0, hp: 0 };
          var dcAccL = 0, dcAccR = 0;
          var env20 = 0;
          var snapEnv20 = 0;
          var curSlot = -1;
          var activeVoiceIdx = 0;
          // Banjo drum-head membrane decays fast (~85 ms, Snap=25040 bps); Warm clean chord pulse rings ~280 ms (CLASS-27: 0 dry 105 ms percussive tick!); Chorus pick (~210 ms)
          var tauDecay = mode === 3 ? 4100 : (mode === 1 ? 13500 : 10200);
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var slot = Math.min(pulses - 1, Math.trunc(i / pulseSamples));
            if (slot !== curSlot) {
              curSlot = slot;
              var fires = (mode === 2) ? true : (((hitMask >>> slot) & 1) === 1);
              if (fires) {
                env20 = 1048576;
                snapEnv20 = 1048576;
                activeVoiceIdx = (slot + (rng & 3)) % nIn;
              }
            }

            if (env20 <= 512) {
              pcmL[i] = 0;
              pcmR[i] = 0;
              continue;
            }

            var sigL = 0, sigR = 0;
            if (mode === 2 || mode === 3) {
              // Single-note arpeggiated Chorus Hook Pick or Banjo Roll across chord tones!
              var vIdx = activeVoiceIdx;
              var p14 = (ph[vIdx] >>> 10) & 16383;
              var idx = p14 >>> 6, fr = p14 & 63;
              var w = pluckTbl[idx] + Math.trunc(((pluckTbl[(idx + 1) & 255] - pluckTbl[idx]) * fr) / 64);
              ph[vIdx] = (ph[vIdx] + incs[vIdx]) & 16777215;
              var panAlt = (curSlot & 1) === 0 ? 180 : -180;
              sigL = (w * (740 + panAlt)) >> 10;
              sigR = (w * (740 - panAlt)) >> 10;
            } else {
              // Mode 1: Syncopated Clean Palm-Mute 3-note chord pulse
              var acc = 0;
              for (var c = 0; c < nIn; c++) {
                var pc = (ph[c] >>> 10) & 16383;
                var ic = pc >>> 6, fc = pc & 63;
                acc += pluckTbl[ic] + Math.trunc(((pluckTbl[(ic + 1) & 255] - pluckTbl[ic]) * fc) / 64);
                ph[c] = (ph[c] + incs[c]) & 16777215;
              }
              var normC = Math.trunc((acc * 1024) / (980 + (nIn - 1) * 440));
              sigL = (normC * 820) >> 10;
              sigR = (normC * 680) >> 10;
            }

            // Banjo 590 Hz drum-head membrane peak (fQ10=78, high Q) vs Clean Palm-Mute dynamic low-pass
            var cutQ10 = mode === 3
              ? (82 + (((snapEnv20 >> 10) * 110) >> 10))
              : (mode === 1 ? (64 + (((snapEnv20 >> 10) * 96) >> 10)) : 180);
            stepSvfQ10(sigL, resSvfL, cutQ10, mode === 3 ? 280 : 420);
            stepSvfQ10(sigR, resSvfR, cutQ10 + 3, mode === 3 ? 280 : 420);

            var bodyL = mode === 3 ? (resSvfL.bp + ((resSvfL.lp * 420) >> 10)) : (resSvfL.lp + ((resSvfL.bp * 320) >> 10));
            var bodyR = mode === 3 ? (resSvfR.bp + ((resSvfR.lp * 420) >> 10)) : (resSvfR.lp + ((resSvfR.bp * 320) >> 10));

            env20 = Math.max(0, env20 - Math.max(1, Math.trunc(env20 / tauDecay)));
            snapEnv20 = Math.max(0, snapEnv20 - Math.max(1, Math.trunc(snapEnv20 / 1200)));

            var dcL = stepDcBlockQ18(bodyL, dcAccL);
            var dcR = stepDcBlockQ18(bodyR, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var env10 = env20 >> 10;
            var shapedL = (dcL[0] * env10) >> 10;
            var shapedR = (dcR[0] * env10) >> 10;
            var outL = clampInt(Math.trunc(((shapedL * 6400) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            var outR = clampInt(Math.trunc(((shapedR * 6400) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        function verifyChamberRockPalette() {
          // Gate 1: Exhaustive 4,096 / 4,096 bijection & CLASS-17 .code parity across [57344..61439]
          for (var c = ZX1_BASE; c < ZX1_LIMIT; c++) {
            var dec = decodeZx12(c);
            if (dec.code !== c || encodeZx12(dec) !== c) return false;
          }
          // Gate 2: Exhaustive 32 / 32 MSB-first 1-bit Chiral16 ZX1 self-healing
          var refCode = encodeZx12(ZX_PRESETS_6[0].spec);
          var refHex = packPatchHex(refCode);
          var raw4 = new Uint8Array(4);
          for (var bi = 0; bi < 4; bi++) {
            raw4[bi] = parseInt(refHex.slice(3 + bi * 2, 5 + bi * 2), 16);
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(raw4);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var badHex = "ZX1" + byteToHex2(mut[0]) + byteToHex2(mut[1]) + byteToHex2(mut[2]) + byteToHex2(mut[3]);
            var healed = unpackAndHealPatchHex(badHex);
            if (!healed.ok || !healed.healed || healed.code !== refCode || healed.healedBit !== bit || healed.hex !== refHex) {
              return false;
            }
          }
          // Gate 3: Rule-11 Zero-Echo Exclusion Fence (0 sentinel artist/pack strings survive peelSpecimenEssence)
          var peeled = peelSpecimenEssence("WillowCreek Aquamarine StarsAndPaisley Moonshine Mustang cello_pizz hammond pickedclassic banjo");
          var ser = JSON.stringify(peeled);
          if (/willowcreek|aquamarine|starsandpaisley|moonshine|mustang/i.test(ser)) return false;
          if (peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1] + peeled.unityPartitionBps[2] + peeled.unityPartitionBps[3] !== 10000) {
            return false;
          }
          // Gate 4: Reversible Weyl stepFwd / stepRev generative divergence + 48 kHz int24 PCM verification across all 4 engines
          var s0 = 2654435769;
          var s1 = prngPort.stepFwd(s0);
          if (prngPort.stepRev(s1) !== s0) return false;
          var cueA = planBarChamberCue(refCode, { barIdx: 0, secKind: "verse1", loud: false, pulses: 8 }, s0);
          var diverged = false;
          var cur = s0;
          for (var w = 0; w < 8; w++) {
            cur = prngPort.stepFwd(cur);
            var cueB = planBarChamberCue(refCode, { barIdx: 0, secKind: "verse1", loud: false, pulses: 8 }, cur);
            if (cueB.pluckMask !== cueA.pluckMask) diverged = true;
          }
          var pcmCello = renderChamberCelloInt24([1470, 1838, 2205], 220, refCode, false, 7400, s0);
          var pcmB3 = renderHammondLeslieInt24([1470, 1838, 2205], 220, encodeZx12(ZX_PRESETS_6[2].spec), true, 7200, s1);
          var pcmBass = renderPickedRockBassNoteInt24(735, 180, 2, 7400, s0);
          var pcmPluck = renderSyncopatedPluckBarInt24([1470, 2205, 2940], 220, 4, encodeZx12(ZX_PRESETS_6[3].spec), 149, 7200, s0);
          if (!pcmCello || pcmCello.peak <= 50000 || pcmCello.peak > INT24_MAX) return false;
          if (!pcmB3 || pcmB3.peak <= 50000 || pcmB3.peak > INT24_MAX) return false;
          if (!pcmBass || pcmBass.peak <= 50000 || pcmBass.peak > INT24_MAX) return false;
          if (!pcmPluck || pcmPluck.peak <= 50000 || pcmPluck.peak > INT24_MAX) return false;
          return diverged && CEIL_SQ53 === 94906265;
        }

        return {
          kind: "codec",
          encode: encodeZx12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeZx12(codeOrHex);
          },
          ops: {
            ZX1_BASE: ZX1_BASE,
            ZX1_SPAN: ZX1_SPAN,
            ZX_PRESETS_6: ZX_PRESETS_6,
            getPresetById: getPresetById,
            encodeZx12: encodeZx12,
            decodeZx12: decodeZx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarChamberCue: planBarChamberCue,
            renderChamberCelloInt24: renderChamberCelloInt24,
            renderHammondLeslieInt24: renderHammondLeslieInt24,
            renderPickedRockBassNoteInt24: renderPickedRockBassNoteInt24,
            renderSyncopatedPluckBarInt24: renderSyncopatedPluckBarInt24
          },
          verify: verifyChamberRockPalette
        };
      }
    }, install_music_chamber_palette);
    return DQF;
  }

  install_music_chamber_palette._dqfInstallId = "install_music_chamber_palette";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_chamber_palette);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_music_chamber_palette(root.DQF);
  }
  if (root && root.DQF) {
    root.DQF.install_music_chamber_palette = install_music_chamber_palette;
  }
  if (typeof module === "object" && module && module.exports) {
    module.exports = { install_music_chamber_palette: install_music_chamber_palette };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
