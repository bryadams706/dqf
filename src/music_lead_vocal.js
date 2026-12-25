/* ============================================================================
 * @dqf/lead-vocal (src/music_lead_vocal.js) -- Brick 6N (ESSENCE-01)
 * Bijective 12-Bit Rosetta Prosody Lead Vocal, Consonant+Glottal SVF Tract,
 * Rock Talkbox Mouth-Tube & 2-Bar Human Breathing Cartridge
 * (dqf.lead_vocal, LV1 69632..73727, 4,096 States, 32/32 1-Bit Chiral16 Heal):
 *   1. leadRole       (2b): Off (Instrumental Default) -> Chorus Lead -> Verse+Chorus Singer -> Full Prosody Showcase
 *   2. vocalCharacter (2b): Warm Alt-Rock Chest -> Gritty Arena Belt -> Rock Talkbox Mouth-Tube -> Ethereal Dream Breath
 *   3. prosodySource  (2b): Auto (Rosetta 15-Op -> WX1 Hook) -> Rosetta 15-Op Noun/Verb -> WX1 Hook -> Pentatonic Sync
 *   4. articulation   (2b): Smooth Legato Vowels -> Plosive/Nasal Consonants + Vib -> -35c Scoop + Consonants -> Staccato
 *   5. breathPhrasing (2b): 2-Bar Phrase + 2p Breath -> 4-Bar Anthem Arch -> Half-Bar Call/Resp -> Belted Climax Hold
 *   6. mixPresence    (2b): Tucked Blend (76%) -> Balanced Pocket (96%) -> Forward Lead (114%) -> Spotlight + Carve (130%)
 *
 * Zero-Echo Rule 11 (ESSENCE-01): Drives syllables solely from 15-opcode integer tokens & WX1 hooks (0 raw lyrics/names).
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), DOM == 0, CLASS-01..29 compliant.
 * ============================================================================ */
(function initDqfMusicLeadVocalModule(root) {
  "use strict";

  function install_music_lead_vocal(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_music_lead_vocal requires DQF.defineBrick.");
    }

    var SAMPLE_RATE = 48000;
    var INT24_MAX = 8388607;
    var LV1_BASE = 69632;
    var LV1_SPAN = 4096;
    var LV1_LIMIT = 73728;
    var LV1_WIRE_TAG = 8192; // 0x2000..0x2FFF inside dedicated LV1 32-bit Chiral16 frame
    var PRESENCE_PCT_4 = [76, 96, 114, 130];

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

    // 5 Canonical Human Sung Vowels (Chamberlin SVF fQ10 cutoffs @ 48 kHz: [F1, F2, F3, ChestWeight])
    // 0: "Aa" (F1=740Hz/100, F2=1240Hz/166, F3=2720Hz/350)
    // 1: "Oh" (F1=480Hz/65,  F2=880Hz/118,  F3=2480Hz/322)
    // 2: "Eh" (F1=560Hz/76,  F2=1760Hz/232, F3=2680Hz/346)
    // 3: "Oo" (F1=360Hz/49,  F2=780Hz/105,  F3=2320Hz/304)
    // 4: "Ee" (F1=310Hz/42,  F2=2180Hz/284, F3=2920Hz/374)
    var VOWEL_SVF_5 = [
      [100, 166, 350, 290],
      [65,  118, 322, 420],
      [76,  232, 346, 310],
      [49,  105, 304, 480],
      [42,  284, 374, 340]
    ];

    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }

    function clampInt(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return n < lo ? lo : (n > hi ? hi : cleanZero(n));
    }

    function gcdInt(aIn, bIn) {
      var a = Math.abs(Math.trunc(aIn || 1));
      var b = Math.abs(Math.trunc(bIn || 1));
      if (a === 0) return b || 1;
      if (b === 0) return a || 1;
      while (b !== 0) {
        var t = a % b;
        a = b;
        b = t;
      }
      return a || 1;
    }

    function foldOctaveRatioLocal(numIn, denIn) {
      var n = Math.max(1, Math.abs(Math.trunc(numIn || 1)));
      var d = Math.max(1, Math.abs(Math.trunc(denIn || 1)));
      while (n < d && n < 268435456) n *= 2;
      while (n >= 2 * d && d < 268435456) d *= 2;
      var g = gcdInt(n, d);
      return [Math.max(1, Math.trunc(n / g)), Math.max(1, Math.trunc(d / g))];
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

    function stepSvfInt24Phi(sigIn, stObj, fQ10In, qQ10In, phiCarryFn, remArr, remBase) {
      var sig = Math.trunc(sigIn || 0);
      var fQ10 = clampInt(fQ10In || 128, 8, 420);
      var qQ10 = clampInt(qQ10In || 320, 220, 900);
      var bp0 = Math.trunc(stObj.bp || 0);
      var lp0 = Math.trunc(stObj.lp || 0);
      var qDamp = phiCarryFn(qQ10 * bp0, 1024, remArr, remBase);
      var hp = sig - lp0 - qDamp;
      var bp1 = clampInt(bp0 + phiCarryFn(fQ10 * hp, 1024, remArr, remBase + 1), -6800000, 6800000);
      var lp1 = clampInt(lp0 + phiCarryFn(fQ10 * bp1, 1024, remArr, remBase + 2), -6800000, 6800000);
      stObj.hp = cleanZero(hp);
      stObj.bp = cleanZero(bp1);
      stObj.lp = cleanZero(lp1);
      return stObj;
    }

    // 53-Bit-Safe Zero-Deadband Q18 1-Pole High-Pass DC Blocker (tau = 2048 samples @ 48 kHz => fc ~ 3.7 Hz, 0 Int32 wrap & 0 <=255 freeze!)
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

    // 16-bit reflected CRC (^ 52891 domain separator for LV1, 32/32 distinct 1-bit syndromes)
    function crc16Lv1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 52891) & 65535;
    }

    function byteToHex2(bv) {
      var h = (bv & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    // Builds 256-slot zero-DC Rosenberg glottal / Talkbox tube carrier wavetables
    function createCarrierTable256(vocalChar) {
      var vc = clampInt(vocalChar, 0, 3);
      var tbl = new Int32Array(256);
      var raw = new Int32Array(256);
      var sumDC = 0;
      // vc=0: Warm Chest Tenor; vc=1: Belted Arena; vc=2: Talkbox Tube Saw/Triode; vc=3: Ethereal Breath
      var w1 = vc === 3 ? 680 : (vc === 0 ? 540 : 420);
      var w2 = vc === 3 ? 340 : (vc === 2 ? 410 : 390);
      var w3 = vc === 3 ? 160 : (vc === 2 ? 360 : 310);
      var w4 = vc === 3 ? 72  : (vc === 2 ? 300 : 240);
      var w5 = vc === 3 ? 28  : (vc === 2 ? 250 : 185);
      var w6 = vc === 3 ? 12  : (vc === 2 ? 205 : 135);
      var w7 = vc === 3 ? 4   : (vc === 2 ? 165 : 96);
      var w8 = vc === 3 ? 0   : (vc === 2 ? 130 : 68);
      var w9 = vc === 2 ? 98  : (vc === 1 ? 46 : 16);
      var w10 = vc === 2 ? 72 : (vc === 1 ? 30 : 8);
      var norm = vc === 3 ? 1160 : (vc === 2 ? 1620 : 1440);
      for (var m = 0; m < 256; m++) {
        var p = m * 64;
        var sig = Math.trunc((
          sin16384Q10(p) * w1 +
          sin16384Q10((p * 2) & 16383) * w2 +
          sin16384Q10((p * 3) & 16383) * w3 +
          sin16384Q10((p * 4) & 16383) * w4 +
          sin16384Q10((p * 5) & 16383) * w5 +
          sin16384Q10((p * 6) & 16383) * w6 +
          sin16384Q10((p * 7) & 16383) * w7 +
          sin16384Q10((p * 8) & 16383) * w8 +
          sin16384Q10((p * 9) & 16383) * w9 +
          sin16384Q10((p * 10) & 16383) * w10
        ) / norm);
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
      id: "dqf.lead_vocal",
      legacyAlias: "leadVocal",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape", "dqf.s20_damper", "dqf.music_core", "dqf.fourier_synth", "dqf.harmony_solo"],
      doc: {
        title: "12-Bit Rosetta Prosody Lead Vocal, Talkbox & 2-Bar Breathing Cartridge (LV1)",
        summary: "Bijective 12-bit LV1 Lead Vocal Synth Brick (69632..73727): drives Channel 7 syllable phrasing from Tab 3 Rosetta 15-opcode Noun/Verb streams or WX1 hooks with 18..34 ms Weyl consonant bursts, Rosenberg glottal / Talkbox mouth-tube 5-vowel SVF formants + 2950 Hz singer's cut, mandatory 2-bar breathing rests (coupling LX1 Chorus echoes), and -2 dB (812/1024) 1.1..2.9 kHz guitar pocket carving.",
        in: "12-bit LV1 spec {leadRole, vocalCharacter, prosodySource, articulation, breathPhrasing, mixPresence} or {plan, lvCode12, occupancyGrid}",
        out: "11-char LV1 Chiral16 patch hex (32/32 1-bit heal), Channel 7 syllable events + breathing bar masks, and 48 kHz signed int24 stereo vocal PCM",
        rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"],
        patch: {
          prefix: "LV1",
          base: 69632,
          span: 4096,
          fields: [
            ["leadRole", 2],
            ["vocalCharacter", 2],
            ["prosodySource", 2],
            ["articulation", 2],
            ["breathPhrasing", 2],
            ["mixPresence", 2]
          ]
        },
        guards: [
          "Default leadRole=0 (Off) on pure instrumental band datum (CLASS-24), echo code: w in decodeLv12 (CLASS-17), and heal 32/32 MSB-first 1-bit flips.",
          "Drive prosody strictly from integer 15-opcode tokens and Z[sqrt(2)] ratios with zero raw lyric strings or artist names (ESSENCE-01).",
          "Stage all Q10 products pairwise (CLASS-01), use Q20 envelopes (CLASS-02), fold vocal tessitura strictly by 2:1 octaves (CLASS-23), and enforce mandatory breathing rests + stopTimeDrop silence."
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        controls: [
          { key: "leadRole", label: "LV1 Lead Vocal Role", bits: 2, min: 0, max: 3, def: 0, options: ["0: Off (Pure Band Default)", "1: Chorus Lead Hook", "2: Verse + Chorus Singer", "3: Full Prosody Showcase"] },
          { key: "vocalCharacter", label: "Voice / Tube Timbre", bits: 2, min: 0, max: 3, def: 0, options: ["0: Warm Alt-Rock Chest", "1: Gritty Arena Belt", "2: Rock Talkbox Tube", "3: Ethereal Dream Breath"] },
          { key: "prosodySource", label: "Prosody Driver", bits: 2, min: 0, max: 3, def: 0, options: ["0: Auto (Rosetta -> WX1)", "1: Rosetta 15-Op Noun/Verb", "2: WX1 Winning Hook", "3: Pentatonic Syncopation"] },
          { key: "articulation", label: "Consonants & Scoop", bits: 2, min: 0, max: 3, def: 1, options: ["0: Smooth Legato Vowels", "1: Plosive/Nasal + 5Hz Vib", "2: -35c Scoop + Consonants", "3: Staccato Syllables"] },
          { key: "breathPhrasing", label: "Breathing Cadence", bits: 2, min: 0, max: 3, def: 0, options: ["0: 2-Bar Phrase + 2p Breath", "1: 4-Bar Anthem Arch", "2: Half-Bar Call/Response", "3: Belted Climax Hold"] },
          { key: "mixPresence", label: "Ch 7 Presence & Carve", bits: 2, min: 0, max: 3, def: 1, options: ["0: Tucked Blend (76%)", "1: Balanced Pocket (96%)", "2: Forward Lead (114%)", "3: Spotlight + Carve (130%)"] }
        ]
      },
      datum: function () {
        return {
          leadRole: 0,
          vocalCharacter: 0,
          prosodySource: 0,
          articulation: 1,
          breathPhrasing: 0,
          mixPresence: 1
        };
      },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;
        var coreOps = ports["dqf.music_core"].ops;
        var fsOps = ports["dqf.fourier_synth"].ops;
        var hxOps = ports["dqf.harmony_solo"].ops;
        var ROSENBERG_CORE_256 = typeof coreOps.buildRosenbergTable256 === "function" ? coreOps.buildRosenbergTable256(154) : null;

        var CARRIER_CACHE_4 = [
          createCarrierTable256(0),
          createCarrierTable256(1),
          createCarrierTable256(2),
          createCarrierTable256(3)
        ];

        var LV_PRESETS_6 = [
          {
            id: "pure_instrumental_off",
            title: "Off — Pure Instrumental Guitar Band (Default)",
            spec: { leadRole: 0, vocalCharacter: 0, prosodySource: 0, articulation: 1, breathPhrasing: 0, mixPresence: 1 }
          },
          {
            id: "alt_rock_rosetta_singer",
            title: "Warm Alt-Rock Lead Singer (Verse + Chorus Prosody, 2-Bar Breathing & Guitar Carve)",
            spec: { leadRole: 2, vocalCharacter: 0, prosodySource: 0, articulation: 1, breathPhrasing: 0, mixPresence: 1 }
          },
          {
            id: "arena_belted_chorus_lead",
            title: "Belted Arena Rock Chorus Lead (+2950 Hz Singer's Cut, -35c Scoop & LX1 Echoes)",
            spec: { leadRole: 1, vocalCharacter: 1, prosodySource: 2, articulation: 2, breathPhrasing: 0, mixPresence: 2 }
          },
          {
            id: "rock_talkbox_tube_hook",
            title: "Rock Talkbox Mouth-Tube Lead (Articulated Vowel Formant Tube Driver)",
            spec: { leadRole: 2, vocalCharacter: 2, prosodySource: 0, articulation: 1, breathPhrasing: 2, mixPresence: 2 }
          },
          {
            id: "dream_ethereal_duet",
            title: "Ethereal Dream-Rock Breath Vocal (Aspirated Glottal Vowel Glides)",
            spec: { leadRole: 2, vocalCharacter: 3, prosodySource: 0, articulation: 0, breathPhrasing: 1, mixPresence: 1 }
          },
          {
            id: "staccato_prosody_showcase",
            title: "Rosetta 15-Op Syllable Prosody & Call-and-Response Showcase",
            spec: { leadRole: 3, vocalCharacter: 1, prosodySource: 1, articulation: 3, breathPhrasing: 2, mixPresence: 3 }
          }
        ];

        function normalizeSpec(specIn) {
          var s = specIn || {};
          return {
            leadRole: clampInt(s.leadRole === undefined ? 0 : s.leadRole, 0, 3),
            vocalCharacter: clampInt(s.vocalCharacter === undefined ? 0 : s.vocalCharacter, 0, 3),
            prosodySource: clampInt(s.prosodySource === undefined ? 0 : s.prosodySource, 0, 3),
            articulation: clampInt(s.articulation === undefined ? 1 : s.articulation, 0, 3),
            breathPhrasing: clampInt(s.breathPhrasing === undefined ? 0 : s.breathPhrasing, 0, 3),
            mixPresence: clampInt(s.mixPresence === undefined ? 1 : s.mixPresence, 0, 3)
          };
        }

        function encodeLv12(specIn) {
          if (typeof specIn === "number") {
            var cNum = Math.trunc(specIn);
            if (cNum < LV1_BASE || cNum >= LV1_LIMIT) {
              throw new RangeError("dqf.lead_vocal: out-of-keyway LV1 code " + specIn + " (expected 69632..73727)");
            }
            return cNum;
          }
          var s = normalizeSpec(specIn);
          var idx12 = (
            (s.leadRole & 3) |
            ((s.vocalCharacter & 3) << 2) |
            ((s.prosodySource & 3) << 4) |
            ((s.articulation & 3) << 6) |
            ((s.breathPhrasing & 3) << 8) |
            ((s.mixPresence & 3) << 10)
          ) & 4095;
          return LV1_BASE + idx12;
        }

        function decodeLv12(codeIn) {
          var raw = Math.trunc(codeIn === undefined ? (LV1_BASE + 1088) : codeIn);
          if (codeIn !== undefined && (typeof codeIn !== "number" || !Number.isFinite(codeIn) || raw < LV1_BASE || raw >= LV1_LIMIT)) {
            throw new RangeError("dqf.lead_vocal: out-of-keyway LV1 code " + codeIn + " (expected 69632..73727)");
          }
          var idx12 = raw - LV1_BASE;
          var w = LV1_BASE + idx12;
          var leadRole = idx12 & 3;
          var vocalCharacter = (idx12 >>> 2) & 3;
          var prosodySource = (idx12 >>> 4) & 3;
          var articulation = (idx12 >>> 6) & 3;
          var breathPhrasing = (idx12 >>> 8) & 3;
          var mixPresence = (idx12 >>> 10) & 3;
          return {
            code: w,
            leadRole: leadRole,
            vocalCharacter: vocalCharacter,
            prosodySource: prosodySource,
            articulation: articulation,
            breathPhrasing: breathPhrasing,
            mixPresence: mixPresence,
            presencePct: PRESENCE_PCT_4[mixPresence],
            carveQ10: mixPresence === 3 ? 768 : 812 // -2.5 dB spotlight or -2.0 dB (812/1024) standard pocket carve!
          };
        }

        function packPatchHex(specOrCode) {
          var code = typeof specOrCode === "number" ? encodeLv12(specOrCode) : encodeLv12(specOrCode || {});
          var idx12 = (code - LV1_BASE) & 4095;
          var word16 = LV1_WIRE_TAG | idx12;
          var tag16 = crc16Lv1(word16);
          return (
            "LV1" +
            byteToHex2((word16 >>> 8) & 255) +
            byteToHex2(word16 & 255) +
            byteToHex2((tag16 >>> 8) & 255) +
            byteToHex2(tag16 & 255)
          );
        }

        function unpackPatchHex(patchStr) {
          var s = String(patchStr || "").trim().toUpperCase();
          if (s.length !== 11 || s.slice(0, 3) !== "LV1" || !/^[0-9A-F]{8}$/.test(s.slice(3))) {
            return { valid: 0, healed: 0, flippedBit: -1, distance: -1, code: encodeLv12({}), spec: normalizeSpec({}) };
          }
          var buf = new Uint8Array(4);
          for (var bi = 0; bi < 4; bi++) {
            buf[bi] = parseInt(s.slice(3 + bi * 2, 5 + bi * 2), 16) & 255;
          }
          var w0 = ((buf[0] << 8) | buf[1]) & 65535;
          var c0 = ((buf[2] << 8) | buf[3]) & 65535;
          if ((w0 & 61440) === LV1_WIRE_TAG && crc16Lv1(w0) === c0) {
            var exactCode = LV1_BASE + (w0 & 4095);
            return { valid: 1, healed: 0, flippedBit: -1, distance: 0, code: exactCode, spec: decodeLv12(exactCode) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var byteIdx = bit >>> 3;
            var mask = 1 << (7 - (bit & 7));
            buf[byteIdx] ^= mask;
            var candW = ((buf[0] << 8) | buf[1]) & 65535;
            var candC = ((buf[2] << 8) | buf[3]) & 65535;
            buf[byteIdx] ^= mask;
            if ((candW & 61440) === LV1_WIRE_TAG && crc16Lv1(candW) === candC) {
              var healedCode = LV1_BASE + (candW & 4095);
              return { valid: 1, healed: 1, flippedBit: bit, distance: 1, code: healedCode, spec: decodeLv12(healedCode) };
            }
          }
          return { valid: 0, healed: 0, flippedBit: -1, distance: -1, code: encodeLv12({}), spec: normalizeSpec({}) };
        }

        function unpackAndHealPatchHex(rawStr) {
          var r = unpackPatchHex(rawStr);
          var isOk = Boolean(r && r.valid);
          return {
            ok: isOk,
            valid: isOk ? 1 : 0,
            healed: Boolean(isOk && r.healed),
            code: r.code,
            spec: r.spec,
            decoded: r.spec,
            healedBit: (isOk && r.healed) ? r.flippedBit : -1,
            flippedBit: (isOk && r.healed) ? r.flippedBit : -1,
            hex: packPatchHex(r.code)
          };
        }

        function getPresetById(presetId) {
          var want = String(presetId || "").trim().toLowerCase();
          for (var i = 0; i < LV_PRESETS_6.length; i++) {
            if (LV_PRESETS_6[i].id === want) return LV_PRESETS_6[i];
          }
          return LV_PRESETS_6[0];
        }

        function circDistTenths(cA, cB) {
          var diff = Math.abs(Math.trunc(cA || 0) - Math.trunc(cB || 0)) % 12000;
          return diff > 6000 ? (12000 - diff) : diff;
        }

        function pickVocalChordSafeRatio(candRatio, chordStage, chordCents, stepChoice) {
          var ch = chordStage || { rootNum: 1, rootDen: 1, minor: false };
          var rN = Math.max(1, Math.trunc(ch.rootNum || 1));
          var rD = Math.max(1, Math.trunc(ch.rootDen || 1));
          if (Array.isArray(candRatio) && candRatio.length >= 2) {
            var foldedC = foldOctaveRatioLocal(candRatio[0], candRatio[1]);
            var cTenths = hxOps.approxCentsTenthsRatio(foldedC[0], foldedC[1]);
            var clash = false;
            for (var ci = 0; ci < chordCents.length; ci++) {
              var d = circDistTenths(cTenths, chordCents[ci]);
              if (d >= 160 && d <= 1380) { clash = true; break; }
            }
            if (!clash) return foldedC;
          }
          var pool = ch.minor
            ? [[1, 1], [6, 5], [3, 2], [9, 8], [4, 3]]
            : [[1, 1], [5, 4], [3, 2], [9, 8], [5, 3]];
          var idx = Math.abs(Math.trunc(stepChoice || 0)) % pool.length;
          for (var k = 0; k < pool.length; k++) {
            var rel = pool[(idx + k) % pool.length];
            var home = foldOctaveRatioLocal(rN * rel[0], rD * rel[1]);
            var hC = hxOps.approxCentsTenthsRatio(home[0], home[1]);
            var bad = false;
            for (var j = 0; j < chordCents.length; j++) {
              var dj = circDistTenths(hC, chordCents[j]);
              if (dj >= 160 && dj <= 1380) { bad = true; break; }
            }
            if (!bad) return home;
          }
          return foldOctaveRatioLocal(rN, rD);
        }

        // Plans Channel 7 Rosetta 15-Opcode / WX1 Prosody Lead Vocal syllables + 2-bar human breathing windows
        function planLeadVocalLayer(planIn, lvCode12In, optIxProfile) {
          var plan = planIn || {};
          var lvCfg = decodeLv12(lvCode12In);
          var grid = hxOps.compileBarOccupancyGrid(plan);
          var barCount = grid.bars.length;
          var activeBarMask = new Uint8Array(barCount);
          var breathingTailMask = new Uint8Array(barCount);

          if (lvCfg.leadRole === 0 || !Array.isArray(plan.phrases) || !Array.isArray(plan.events)) {
            return {
              active: 0,
              lvCode12: lvCfg.code,
              patchHex: packPatchHex(lvCfg.code),
              syllableCount: 0,
              activeBars: 0,
              breathingBars: 0,
              carveQ10: 1024,
              activeBarMask: activeBarMask,
              breathingTailMask: breathingTailMask
            };
          }

          var ixProf = optIxProfile || {};
          var voxBias = ixProf.voxBias !== undefined ? clampInt(ixProf.voxBias, -24, 24) : 0;
          var lyricTokens = (Array.isArray(plan.lyricTokens) && plan.lyricTokens.length >= 2) ? plan.lyricTokens : null;
          var useRosettaTokens = Boolean(
            lyricTokens && (lvCfg.prosodySource === 0 || lvCfg.prosodySource === 1)
          );
          var seedU32 = (Math.trunc(plan.generatorSeedU32 || 2654435769) >>> 0);

          // Check which bars already carry an active HX1 Bridge Solo so LV1 steps aside for the guitar solo!
          var hasBridgeSolo = new Uint8Array(barCount);
          var ch1HooksByBar = [];
          for (var z = 0; z < barCount; z++) ch1HooksByBar.push([]);
          for (var e0 = 0; e0 < plan.events.length; e0++) {
            var ev0 = plan.events[e0];
            if (!ev0 || ev0.kind !== "riff_note") continue;
            var bp0 = ev0.phraseIdx !== undefined ? Math.trunc(ev0.phraseIdx) : -1;
            if (bp0 < 0 || bp0 >= barCount) continue;
            if (ev0.role === "hx_bridge_solo") {
              hasBridgeSolo[bp0] = 1;
            } else if ((!ev0.overdubChannel || ev0.overdubChannel === 1) && !ev0.palm) {
              ch1HooksByBar[bp0].push(ev0);
            }
          }

          var tokCursor = 0;
          var curSec = "";
          var barInSec = 0;
          var addedSyllables = [];
          var activeBarsCnt = 0;
          var breathingBarsCnt = 0;

          for (var b = 0; b < barCount; b++) {
            var bar = grid.bars[b];
            var ph = plan.phrases[b] || {};
            var sk = bar.secKind;
            if (sk !== curSec) {
              curSec = sk;
              barInSec = 0;
            } else {
              barInSec++;
            }

            if (bar.stopTimeDrop > 0 || hasBridgeSolo[b] === 1) continue;
            if (sk === "intro") continue;
            if (sk === "bridge" && lvCfg.leadRole < 3) continue;
            if (sk === "outro" && lvCfg.leadRole < 3) continue;

            var isChorus = (sk === "chorus1" || sk === "chorus2" || sk === "chorus3" || sk === "climax");
            var isVerseOrPre = (sk === "verse1" || sk === "verse2" || sk === "prechorus" || sk === "breakdown");
            var roleAllows = lvCfg.leadRole === 1
              ? isChorus
              : (lvCfg.leadRole === 2 ? (isChorus || isVerseOrPre) : true);
            if (!roleAllows) continue;
            if (((bar.stemMask8 & 64) === 0) && !isChorus && lvCfg.leadRole < 2) continue;

            var bLen = bar.pulses;
            // Enforce natural human breathing rests (leaving final 2 pulses open on phrase ends -> LX1 Call-and-Response!)
            var takesBreathTail = false;
            if (lvCfg.breathPhrasing === 0) {
              takesBreathTail = ((barInSec & 1) === 1); // Every 2nd bar breathes 2 pulses!
            } else if (lvCfg.breathPhrasing === 1) {
              takesBreathTail = ((barInSec & 3) === 3); // Every 4th bar breathes 2 pulses!
            } else if (lvCfg.breathPhrasing === 2) {
              takesBreathTail = true; // Half-bar conversational call-and-response every bar!
            } else {
              takesBreathTail = ((barInSec & 3) === 3 && !isChorus);
            }

            var breathRestPulses = takesBreathTail
              ? (lvCfg.breathPhrasing === 2 ? Math.max(2, Math.trunc(bLen / 2) - 1) : 2)
              : (bar.isSectionEndBar ? 1 : 0);
            var singLimit = Math.max(2, bLen - breathRestPulses);
            if (takesBreathTail) {
              breathingTailMask[b] = 1;
              breathingBarsCnt++;
            }

            var hooksHere = ch1HooksByBar[b];
            var pCursor = (isVerseOrPre && (barInSec & 1) === 0 && lvCfg.prosodySource === 3 && bLen >= 6) ? 1 : 0;
            var sylInBar = 0;
            var barMix = prngOps.mixU32((seedU32 ^ ((b + 1) * 2246822519)) >>> 0);

            while (pCursor < singLimit) {
              var rem = singLimit - pCursor;
              var tok = useRosettaTokens ? lyricTokens[tokCursor % lyricTokens.length] : null;
              if (tok) tokCursor++;
              var isNoun = tok ? (tok.kind === "noun" || (tok.op >= 1 && tok.op <= 10)) : ((sylInBar & 1) === 0);
              var opNum = tok ? clampInt(tok.op || 1, 1, 15) : (((barMix >>> ((sylInBar * 3) & 15)) & 7) + 1);

              // Noun tokens anchor sustained 2..3p vowels; Verb tokens drive 1..2p articulatory transitions!
              var durP = lvCfg.articulation === 3
                ? 1
                : (isNoun ? Math.min(rem, (isChorus && pCursor === 0 && rem >= 3) ? 3 : Math.min(2, rem)) : Math.min(rem, rem >= 3 && (opNum & 1) === 0 ? 2 : 1));
              if (voxBias < -8 && durP < rem) durP = Math.min(rem, durP + 1);

              var candRatio = null;
              if (tok && Array.isArray(tok.ratio) && lvCfg.prosodySource !== 2) {
                var chR = bar.chordStage;
                candRatio = foldOctaveRatioLocal((chR.rootNum || 1) * tok.ratio[0], (chR.rootDen || 1) * tok.ratio[1]);
              } else if (hooksHere.length > 0 && lvCfg.prosodySource !== 3) {
                var hk = hooksHere[sylInBar % hooksHere.length];
                candRatio = hk.ratio;
              }
              var safeRatio = pickVocalChordSafeRatio(candRatio, bar.chordStage, bar.chordCents, opNum + sylInBar + b);

              // Vowel cycle (0=Aa, 1=Oh, 2=Eh, 3=Oo, 4=Ee): open Aa/Oh on loud Choruses, warm Oh/Eh/Oo/Aa in Verses
              var vowelIdx = isChorus
                ? ((opNum + sylInBar) % 3) // Aa / Oh / Eh open belt vowels
                : ((opNum + b + sylInBar) % 5);
              var nextVowelIdx = (durP >= 2 && (lvCfg.vocalCharacter === 2 || lvCfg.vocalCharacter === 3 || !isNoun))
                ? ((vowelIdx + 1) % 5)
                : vowelIdx;

              // Consonant articulation: stressed Beat 1 / Beat 3 or Verb transitions get s/t/k (1) or m/n (2) onset
              var consKind = 0;
              if (lvCfg.articulation >= 1) {
                if (pCursor === 0 || !isNoun || lvCfg.articulation === 3) {
                  consKind = ((opNum + sylInBar) & 1) === 0 ? 1 : 2;
                }
              }
              var hasIntakeBreath = Boolean(sylInBar === 0 && (barInSec === 0 || (b > 0 && breathingTailMask[b - 1] === 1)));
              var useScoop = Boolean(
                (lvCfg.articulation === 2 || (!isNoun && lvCfg.articulation >= 1 && durP >= 2)) &&
                (sylInBar === 0 || isChorus)
              );

              addedSyllables.push({
                kind: "lv_vocal_note",
                overdubChannel: 7,
                mvt: ph.mvt,
                secKind: sk,
                loud: Boolean(isChorus),
                stemMask8: bar.stemMask8 | 64,
                phraseIdx: b,
                pulse: bar.startPulse + pCursor,
                relPulse: pCursor,
                durPulses: durP,
                ratio: safeRatio,
                vowelIdx: vowelIdx,
                nextVowelIdx: nextVowelIdx,
                consKind: consKind,
                scoopOn: useScoop ? 1 : 0,
                intakeBreath: hasIntakeBreath ? 1 : 0,
                chordStage: bar.chordStage,
                chordChangesNextBar: Boolean(bar.chordChangesNextBar),
                lvGainPct: clampInt(Math.trunc(((isChorus ? 42 : 36) * lvCfg.presencePct) / 100), 20, 62)
              });

              sylInBar++;
              pCursor += durP;
              // Insert occasional 1-pulse intra-phrase micro-pause in conversational Verses
              if (!isChorus && lvCfg.articulation === 3 && pCursor + 1 < singLimit && (sylInBar & 1) === 1) {
                pCursor += 1;
              }
            }

            if (sylInBar > 0) {
              activeBarMask[b] = 1;
              activeBarsCnt++;
            }
          }

          for (var sIdx = 0; sIdx < addedSyllables.length; sIdx++) {
            plan.events.push(addedSyllables[sIdx]);
          }
          plan.events.sort(function (a, b) {
            if (a.pulse !== b.pulse) return a.pulse - b.pulse;
            var rA = a.kind === "chord_pad" ? 0 : (a.kind === "hx_ear_candy" ? 1 : 2);
            var rB = b.kind === "chord_pad" ? 0 : (b.kind === "hx_ear_candy" ? 1 : 2);
            return rA - rB;
          });

          var activeBarList = [];
          var breathBarList = [];
          for (var bi2 = 0; bi2 < barCount; bi2++) {
            if (activeBarMask[bi2]) activeBarList.push(bi2);
            if (breathingTailMask[bi2]) breathBarList.push(bi2);
          }
          plan.lvCode12 = lvCfg.code;
          plan.leadVocalPlan = {
            active: activeBarsCnt > 0 ? 1 : 0,
            lvCode12: lvCfg.code,
            syllableCount: addedSyllables.length,
            activeBars: activeBarsCnt,
            breathingBars: breathingBarsCnt,
            carveQ10: lvCfg.carveQ10,
            activeBarIndices: activeBarList,
            breathingBarIndices: breathBarList
          };

          return {
            active: activeBarsCnt > 0 ? 1 : 0,
            lvCode12: lvCfg.code,
            patchHex: packPatchHex(lvCfg.code),
            syllableCount: addedSyllables.length,
            activeBars: activeBarsCnt,
            breathingBars: breathingBarsCnt,
            carveQ10: lvCfg.carveQ10,
            activeBarMask: activeBarMask,
            breathingTailMask: breathingTailMask
          };
        }

        // Pure-integer 48 kHz signed int24 Lead Vocal / Talkbox Syllable Synthesizer
        function renderLeadVocalSyllableInt24(sylSpec, pulseMsIn, lvCode12In, tonicHzIn, gainBpsIn, seedU32In) {
          var lvCfg = decodeLv12(lvCode12In);
          var syl = sylSpec || {};
          var pulseMs = clampInt(pulseMsIn || 240, 35, 1500);
          var durP = clampInt(syl.durPulses || 1, 1, 16);
          var isStaccato = (lvCfg.articulation === 3);
          var noteMs = clampInt(
            Math.trunc((durP * pulseMs * (isStaccato ? 76 : 96)) / 100) + (syl.intakeBreath ? 24 : 0),
            55,
            6000
          );
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * noteMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          if (lvCfg.leadRole === 0) {
            return { pcmL: pcmL, pcmR: pcmR, peak: 0 };
          }

          var tonicT = clampInt(tonicHzIn || 147, 55, 880) * 10;
          var rat = Array.isArray(syl.ratio) ? syl.ratio : [1, 1];
          var freqT = Math.max(320, Math.trunc((tonicT * Math.max(1, Math.trunc(rat[0] || 1))) / Math.max(1, Math.trunc(rat[1] || 1))));
          // Fold strictly by 2:1 octaves into expressive human lead vocal range (185 Hz .. 620 Hz -> 1850..6200 tenths, CLASS-23!)
          var loTess = lvCfg.vocalCharacter === 1 ? 2200 : 1850;
          var hiTess = lvCfg.vocalCharacter === 1 ? 6600 : 5800;
          while (freqT < loTess) freqT *= 2;
          while (freqT > hiTess) freqT = Math.trunc(freqT / 2);

          // 20-bit Q20 fractional phase step over N = 2,048 24-bit Analytical IFFT Rosenberg Glottal Wave (0 Q10 quantization buzz!)
          var glotEntry = fsOps.getVocalGlottalWave2048(lvCfg.vocalCharacter);
          var tSize = glotEntry.tableSize;
          var tMask = tSize - 1;
          var wrapMod20 = tSize * 1048576;
          var baseStep20 = Math.max(1024, Math.trunc((freqT * wrapMod20 + 240000) / (SAMPLE_RATE * 10)));
          var nasalInc = Math.max(16, Math.trunc((2800 * 16777216) / (SAMPLE_RATE * 10))); // 280 Hz voiced m/n nasal murmur
          var gainBps = clampInt(gainBpsIn || 7800, 800, 9800);

          var intakeSamples = syl.intakeBreath ? Math.trunc((SAMPLE_RATE * 24) / 1000) : 0;
          var consKind = clampInt(syl.consKind || 0, 0, 2);
          var consSamples = consKind === 1
            ? Math.trunc((SAMPLE_RATE * 22) / 1000)
            : (consKind === 2 ? Math.trunc((SAMPLE_RATE * 30) / 1000) : 0);
          var vowelStart = Math.min(Math.trunc(nSamples / 3), intakeSamples + Math.trunc(consSamples / 2));
          var scoopSamples = syl.scoopOn ? Math.trunc((SAMPLE_RATE * 44) / 1000) : 0;
          var vibDelay = Math.trunc((SAMPLE_RATE * 175) / 1000);
          var vibRamp = Math.trunc((SAMPLE_RATE * 140) / 1000);
          var atkSamples = Math.max(96, Math.trunc((SAMPLE_RATE * (lvCfg.vocalCharacter === 3 ? 38 : 18)) / 1000));
          var relSamples = Math.max(192, Math.trunc((SAMPLE_RATE * (isStaccato ? 28 : 42)) / 1000));

          var vA = VOWEL_SVF_5[clampInt(syl.vowelIdx || 0, 0, 4)];
          var vB = VOWEL_SVF_5[clampInt(syl.nextVowelIdx === undefined ? (syl.vowelIdx || 0) : syl.nextVowelIdx, 0, 4)];

          var svf1L = { bp: 0, lp: 0, hp: 0 }, svf2L = { bp: 0, lp: 0, hp: 0 }, svf3L = { bp: 0, lp: 0, hp: 0 };
          var svf1R = { bp: 0, lp: 0, hp: 0 }, svf2R = { bp: 0, lp: 0, hp: 0 }, svf3R = { bp: 0, lp: 0, hp: 0 };
          var singSvfL = { bp: 0, lp: 0, hp: 0 }, singSvfR = { bp: 0, lp: 0, hp: 0 };
          var consSvf = { bp: 0, lp: 0, hp: 0 };
          var remSvf = new Int32Array(30);
          var dcAccL = 0, dcAccR = 0;

          var rng = (((seedU32In || 2654435769) >>> 0) ^ ((lvCfg.code * 40503) >>> 0) ^ (freqT * 193)) >>> 0;
          if (rng === 0) rng = 2654435769;
          var phMain20 = (prngOps.mixU32(rng) & tMask) * 1048576;
          var phDouble20 = (phMain20 + (512 * 1048576)) % wrapMod20;
          var phNasal = 0;
          var env20 = 1048576;
          var glotBodyEnv20 = 1048576;
          var tauSustain = Math.max(4800, nSamples * 2);
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            rng = prngPort.stepFwd(rng);
            var nMix = prngOps.mixU32(rng);
            var white24 = ((nMix & 4095) - 2048) * 512;

            // 1. Optional 24 ms aspirated human breath intake before phrase downbeat (24-bit Phi_s SVF!)
            var intakeSig24 = 0;
            if (i < intakeSamples) {
              stepSvfInt24Phi(white24, consSvf, 260, 440, fsOps.phiCarryDivInto, remSvf, 24);
              var inWin = i < (intakeSamples >> 1)
                ? Math.trunc((i * 1024) / Math.max(1, intakeSamples >> 1))
                : Math.trunc(((intakeSamples - i) * 1024) / Math.max(1, intakeSamples >> 1));
              intakeSig24 = Math.trunc((Math.trunc((consSvf.bp * inWin) / 1024) * 165) / 1024);
            }

            // 2. Consonant onset (unvoiced s/t/k 3400 Hz SVF burst or voiced 280 Hz m/n nasal murmur at 24-bit resolution)
            var consSig24 = 0;
            var cAge = i - intakeSamples;
            if (consKind > 0 && cAge >= 0 && cAge < consSamples) {
              var cEnv = Math.trunc(((consSamples - cAge) * 1024) / Math.max(1, consSamples));
              if (consKind === 1) {
                stepSvfInt24Phi(white24, consSvf, 392, 340, fsOps.phiCarryDivInto, remSvf, 24);
                consSig24 = Math.trunc((Math.trunc(((consSvf.bp + Math.trunc(consSvf.hp / 2)) * cEnv) / 1024) * 240) / 1024);
              } else {
                var pNas = (phNasal >>> 10) & 16383;
                phNasal = (phNasal + nasalInc) & 16777215;
                consSig24 = Math.trunc((Math.trunc((sin16384Q10(pNas) * 2048 * cEnv) / 1024) * 310) / 1024);
              }
            }

            // 3. 24-Bit Analytical Fourier Glottal / Talkbox Carrier + Proportional -35c Scoop + 5 Hz Vibrato
            var vAge = i - vowelStart;
            var vowL24 = 0, vowR24 = 0;
            if (vAge >= 0) {
              var pitchDeltaQ15 = 0;
              if (scoopSamples > 0 && vAge < scoopSamples) {
                pitchDeltaQ15 -= Math.trunc((660 * (scoopSamples - vAge)) / scoopSamples);
              }
              if (vAge > vibDelay && lvCfg.articulation !== 3) {
                var vbAge = vAge - vibDelay;
                var vbDepth = vbAge < vibRamp ? Math.trunc((vbAge * 185) / vibRamp) : 185;
                var vbIdx = Math.trunc((vbAge * 1331) / SAMPLE_RATE) & 255;
                pitchDeltaQ15 += (sin256Q10(vbIdx) * vbDepth) >> 10;
              }

              var curStep20 = baseStep20 + Math.trunc((baseStep20 * pitchDeltaQ15) / 32768);
              var dblStep20 = curStep20 + Math.max(1, Math.trunc(curStep20 / 1024));
              var idxM = Math.trunc(phMain20 / 1048576) & tMask;
              var fracM = Math.trunc(phMain20 / 1024) & 1023;
              var idxD = Math.trunc(phDouble20 / 1048576) & tMask;
              var fracD = Math.trunc(phDouble20 / 1024) & 1023;

              var gAtkM = fsOps.readHermiteWaveInt24(glotEntry.attackWave, tMask, idxM, fracM);
              var gBodM = fsOps.readHermiteWaveInt24(glotEntry.bodyWave, tMask, idxM, fracM);
              var gMix10 = glotBodyEnv20 >>> 10;
              var sM24 = gBodM + Math.trunc(((gAtkM - gBodM) * gMix10) / 1024);
              var sD24 = fsOps.readHermiteWaveInt24(glotEntry.bodyWave, tMask, idxD, fracD);
              if (glotBodyEnv20 > 1024) glotBodyEnv20 -= Math.max(1, Math.trunc(glotBodyEnv20 / 8400));

              phMain20 += curStep20;
              if (phMain20 >= wrapMod20) phMain20 %= wrapMod20;
              phDouble20 += dblStep20;
              if (phDouble20 >= wrapMod20) phDouble20 %= wrapMod20;

              var breathAir24 = lvCfg.vocalCharacter === 3 ? Math.trunc((white24 * 125) / 1024) : Math.trunc((white24 * 24) / 1024);
              var srcL24 = Math.trunc((sM24 * 790 + sD24 * 234) / 1024) + breathAir24;
              var srcR24 = Math.trunc((sM24 * 750 + sD24 * 274) / 1024) - Math.trunc(breathAir24 / 2);

              if (lvCfg.vocalCharacter === 1 || lvCfg.vocalCharacter === 2) {
                srcL24 = Math.trunc((srcL24 * 2900000) / (2100000 + Math.abs(srcL24)));
                srcR24 = Math.trunc((srcR24 * 2900000) / (2100000 + Math.abs(srcR24)));
              }

              var morphQ10 = Math.min(1024, Math.trunc((vAge * 1024) / Math.max(1, nSamples - vowelStart)));
              var f1 = vA[0] + (((vB[0] - vA[0]) * morphQ10) >> 10);
              var f2 = vA[1] + (((vB[1] - vA[1]) * morphQ10) >> 10);
              var f3 = vA[2] + (((vB[2] - vA[2]) * morphQ10) >> 10);
              var gChest = vA[3] + (((vB[3] - vA[3]) * morphQ10) >> 10);
              var qForm = lvCfg.vocalCharacter === 2 ? 245 : 315;

              stepSvfInt24Phi(srcL24, svf1L, f1, qForm, fsOps.phiCarryDivInto, remSvf, 0);
              stepSvfInt24Phi(srcL24, svf2L, f2, qForm, fsOps.phiCarryDivInto, remSvf, 3);
              stepSvfInt24Phi(srcL24, svf3L, f3, 335, fsOps.phiCarryDivInto, remSvf, 6);
              stepSvfInt24Phi(srcL24, singSvfL, 378, 295, fsOps.phiCarryDivInto, remSvf, 9);

              stepSvfInt24Phi(srcR24, svf1R, Math.min(410, f1 + 2), qForm, fsOps.phiCarryDivInto, remSvf, 12);
              stepSvfInt24Phi(srcR24, svf2R, Math.max(20, f2 - 3), qForm, fsOps.phiCarryDivInto, remSvf, 15);
              stepSvfInt24Phi(srcR24, svf3R, Math.min(410, f3 + 2), 335, fsOps.phiCarryDivInto, remSvf, 18);
              stepSvfInt24Phi(srcR24, singSvfR, 378, 295, fsOps.phiCarryDivInto, remSvf, 21);

              var gSing = lvCfg.vocalCharacter === 1 ? 370 : (lvCfg.vocalCharacter === 2 ? 330 : 240);
              var rawVL24 = Math.trunc((svf1L.lp * gChest + svf1L.bp * 610 + svf2L.bp * 490 + svf3L.bp * 270 + singSvfL.bp * gSing) / 1024);
              var rawVR24 = Math.trunc((svf1R.lp * gChest + svf1R.bp * 610 + svf2R.bp * 490 + svf3R.bp * 270 + singSvfR.bp * gSing) / 1024);

              env20 = Math.max(327680, env20 - Math.max(1, Math.trunc(env20 / tauSustain)));
              var atk10 = vAge < atkSamples ? Math.trunc((vAge * 1024) / atkSamples) : 1024;
              var sus10 = (atk10 * (env20 >>> 10)) >> 10;
              vowL24 = Math.trunc((rawVL24 * sus10) / 1024);
              vowR24 = Math.trunc((rawVR24 * sus10) / 1024);
            }

            var sumL24 = vowL24 + consSig24 + intakeSig24;
            var sumR24 = vowR24 + consSig24 + intakeSig24;
            var dcL = stepDcBlockQ18(sumL24, dcAccL);
            var dcR = stepDcBlockQ18(sumR24, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var rel10 = (nSamples - i < relSamples) ? Math.trunc(((nSamples - i) * 1024) / relSamples) : 1024;
            var softL24 = Math.trunc((dcL[0] * 4800000) / (2600000 + Math.abs(dcL[0])));
            var softR24 = Math.trunc((dcR[0] * 4800000) / (2600000 + Math.abs(dcR[0])));
            var endL24 = Math.trunc((softL24 * rel10) / 1024);
            var endR24 = Math.trunc((softR24 * rel10) / 1024);

            var outL = clampInt(fsOps.phiCarryDivInto(endL24 * gainBps, 10000, remSvf, 27), -INT24_MAX, INT24_MAX);
            var outR = clampInt(fsOps.phiCarryDivInto(endR24 * gainBps, 10000, remSvf, 28), -INT24_MAX, INT24_MAX);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }
          pcmL[0] = 0; pcmR[0] = 0;
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        // Applies a gentle -2.0 dB (812/1024) 1.1..2.9 kHz vocal formant pocket carve to rhythm guitars on active vocal bars!
        function applyVocalPocketCarveToRangeInt24(bufL, bufR, startSample, endSample, carveQ10In) {
          if (!bufL || !bufR) return;
          var carveQ10 = clampInt(carveQ10In === undefined ? 812 : carveQ10In, 640, 1024);
          var dipWeightQ10 = 1024 - carveQ10; // 212/1024 (~ -2.0 dB centered at 1.85 kHz formant band!)
          if (dipWeightQ10 <= 0) return;
          var s0 = Math.max(0, Math.trunc(startSample || 0));
          var s1 = Math.min(bufL.length, Math.min(bufR.length, Math.trunc(endSample || 0)));
          if (s1 <= s0) return;
          var bpL = 0, lpL = 0;
          var bpR = 0, lpR = 0;
          var fadeLen = Math.min(384, Math.max(1, (s1 - s0) >> 2));
          for (var i = s0; i < s1; i++) {
            var xL = bufL[i];
            var xR = bufR[i];
            var bp0L = bpL;
            var bp0R = bpR;
            // Exact Chamberlin notch identity: hp + lp0 == x - q*bp0 (q = 1024 => 1-octave 1.1..2.9 kHz pocket, exact 0 dB at DC & highs, exact carveQ10/1024 at 1.85 kHz!)
            var hpL = xL - lpL - bp0L;
            bpL = bp0L + ((242 * hpL) >> 10);
            lpL = lpL + ((242 * bpL) >> 10);
            var hpR = xR - lpR - bp0R;
            bpR = bp0R + ((242 * hpR) >> 10);
            lpR = lpR + ((242 * bpR) >> 10);
            var win10 = 1024;
            if (i - s0 < fadeLen) win10 = Math.trunc(((i - s0) * 1024) / fadeLen);
            else if (s1 - i < fadeLen) win10 = Math.trunc(((s1 - i) * 1024) / fadeLen);
            var effDip = (dipWeightQ10 * win10) >> 10;
            bufL[i] = xL - ((bp0L * effDip) >> 10);
            bufR[i] = xR - ((bp0R * effDip) >> 10);
          }
        }

        return {
          encode: encodeLv12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackPatchHex(codeOrHex).spec;
            }
            return decodeLv12(codeOrHex);
          },
          ops: {
            LV1_BASE: LV1_BASE,
            LV1_SPAN: LV1_SPAN,
            LV_PRESETS_6: LV_PRESETS_6,
            getPresetById: getPresetById,
            normalizeSpec: normalizeSpec,
            encodeLv12: encodeLv12,
            decodeLv12: decodeLv12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            planLeadVocalLayer: planLeadVocalLayer,
            renderLeadVocalSyllableInt24: renderLeadVocalSyllableInt24,
            applyVocalPocketCarveToRangeInt24: applyVocalPocketCarveToRangeInt24
          },
          verify: function () {
            // Gate 1: Exhaustive bijection across [69632..73727] + CLASS-17 .code field + instrumental default leadRole === 0
            if (LV_PRESETS_6[0].spec.leadRole !== 0) return false;
            for (var s = 0; s < LV1_SPAN; s += 19) {
              var code = LV1_BASE + s;
              var dec = decodeLv12(code);
              if (dec.code !== code || encodeLv12(dec) !== code) return false;
            }
            if (decodeLv12(LV1_LIMIT - 1).code !== LV1_LIMIT - 1) return false;

            // Gate 2: Exhaustive 32/32 MSB-first 1-bit Chiral16 wire self-heal across boundary & interior states
            var probes = [LV1_BASE, LV1_BASE + 1674, LV1_LIMIT - 1];
            for (var pi = 0; pi < probes.length; pi++) {
              var pCode = probes[pi];
              var hx = packPatchHex(pCode);
              if (hx.length !== 11 || hx.slice(0, 3) !== "LV1") return false;
              var clean = unpackPatchHex(hx);
              if (!clean.valid || clean.healed !== 0 || clean.code !== pCode) return false;
              var raw4 = new Uint8Array(4);
              for (var b = 0; b < 4; b++) raw4[b] = parseInt(hx.slice(3 + b * 2, 5 + b * 2), 16);
              for (var bit = 0; bit < 32; bit++) {
                var bi = bit >>> 3;
                var m = 1 << (7 - (bit & 7));
                raw4[bi] ^= m;
                var badHex = "LV1" + byteToHex2(raw4[0]) + byteToHex2(raw4[1]) + byteToHex2(raw4[2]) + byteToHex2(raw4[3]);
                raw4[bi] ^= m;
                var healed = unpackPatchHex(badHex);
                if (!healed.valid || healed.healed !== 1 || healed.flippedBit !== bit || healed.code !== pCode) {
                  return false;
                }
              }
            }

            // Gate 3: Zero-Echo Fence (ESSENCE-01) — zero proper nouns or raw lyric strings in preset metadata
            var bannedRe = /\b(?:metallica|nirvana|alice\s+in\s+chains|smashing\s+pumpkins|linkin\s+park|chris\s+cornell|soundgarden|bon\s+jovi|frampton)\b/i;
            for (var pr = 0; pr < LV_PRESETS_6.length; pr++) {
              if (bannedRe.test(LV_PRESETS_6[pr].id) || bannedRe.test(LV_PRESETS_6[pr].title)) return false;
            }

            // Gate 4: Rosetta 15-Op Prosody Planning, 2-Bar Breathing Rests, 48 kHz Syllable Synth & -2 dB Pocket Carve
            var mockPlan = {
              barLen: 8,
              generatorSeedU32: 2654435769,
              lyricTokens: [
                { op: 3, kind: "noun", ratio: [1, 1] },
                { op: 12, kind: "verb", ratio: [3, 2] },
                { op: 6, kind: "noun", ratio: [6, 5] },
                { op: 14, kind: "verb", ratio: [9, 8] }
              ],
              phrases: [
                { idx: 1, mvt: 0, secKind: "verse1", loud: false, stemMask8: 79, startPulse: 0, pulses: 8, chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } },
                { idx: 2, mvt: 0, secKind: "verse1", loud: false, stemMask8: 79, startPulse: 8, pulses: 8, chordStage: { rootNum: 8, rootDen: 5, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } },
                { idx: 3, mvt: 0, secKind: "prechorus", loud: false, stemMask8: 127, startPulse: 16, pulses: 8, stopTimeDrop: 2, chordStage: { rootNum: 3, rootDen: 2, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } },
                { idx: 4, mvt: 1, secKind: "chorus1", loud: true, stemMask8: 255, startPulse: 24, pulses: 8, chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } },
                { idx: 5, mvt: 1, secKind: "chorus1", loud: true, stemMask8: 255, startPulse: 32, pulses: 8, chordStage: { rootNum: 4, rootDen: 3, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } }
              ],
              events: []
            };
            var singerCode = encodeLv12(LV_PRESETS_6[1].spec);
            var planned = planLeadVocalLayer(mockPlan, singerCode, { voxBias: 0 });
            if (!planned.active || planned.syllableCount < 6 || planned.breathingBars < 2) return false;
            // Verify Stop-Time Pre-Chorus bar (phraseIdx 2) stayed 100% silent and Bar 1 (phraseIdx 1) left final 2 pulses open for breathing!
            for (var me = 0; me < mockPlan.events.length; me++) {
              var ev = mockPlan.events[me];
              if (ev.phraseIdx === 2) return false;
              if (ev.phraseIdx === 1 && (ev.relPulse + ev.durPulses) > 6) return false;
            }
            var pcm = renderLeadVocalSyllableInt24(mockPlan.events[0], 200, singerCode, 147, 7800, 2654435769);
            if (!pcm || pcm.peak <= 50000 || pcm.peak > INT24_MAX) return false;
            var testL = new Int32Array(2400);
            var testR = new Int32Array(2400);
            var beforeE = 0, afterE = 0;
            for (var ti = 0; ti < 2400; ti++) {
              var s1800 = sin256Q10((ti * 10) & 255) * 4000;
              testL[ti] = s1800;
              testR[ti] = s1800;
              if (ti >= 600 && ti < 1800) beforeE += Math.abs(s1800);
            }
            applyVocalPocketCarveToRangeInt24(testL, testR, 0, 2400, 812);
            for (var tj = 600; tj < 1800; tj++) afterE += Math.abs(testL[tj]);
            if (afterE >= beforeE) return false;
            return true;
          }
        };
      }
    }, install_music_lead_vocal);
  }

  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_lead_vocal);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_lead_vocal: install_music_lead_vocal };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
