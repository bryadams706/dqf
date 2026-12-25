/* ============================================================================
 * @dqf/acoustic-unplugged (src/music_acoustic_unplugged.js) -- Brick 6J (ESSENCE-01)
 * Bijective 12-Bit Acoustic Unplugged Dreadnought, Nylon, Felt-Noir Piano,
 * 12-String Jangle & Mosh-Pit Dynamic Contrast Cartridge
 * (dqf.acoustic_unplugged, YX1 53248..57343, 4,096 States, 32/32 1-Bit Chiral16 Heal):
 *   1. unpluggedRole     (2b): Off -> Intro/Breakdown Unplugged -> Acoustic Verse+Bridge -> Full Unplugged Session
 *   2. acousticBody      (2b): Sitka Dreadnought Strum -> Chuggy Open-5ths -> Fingerpicked Steel -> Nylon + Harmonics
 *   3. jangleAndCourse   (2b): Pure 6-String -> Jangly Bronze Chime -> 12-String 2:1 Octave -> Double-Track L/R
 *   4. noirKeysBlend     (2b): Off -> Intro/Bridge Felt Noir Piano -> Soft Felt Cushion -> Noir Piano + Acoustic Duet
 *   5. heavyContrastMode (2b): Smooth KX1 -> Quiet-to-Loud Slam -> +Mosh-Pit Wide Chugs -> Max Unplugged-to-Moshpit
 *   6. micWoodAir        (2b): Dry Close-Mic -> Soundhole+Neck Stereo -> Slowcore Tape Warmth -> Unplugged Wood Room
 *
 * Zero-Echo Rule 11 (ESSENCE-01): Zero embedded PCM samples, zero artist/pack names, zero tabs/melodies.
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), DOM == 0, CLASS-01..23 compliant.
 * ============================================================================ */
(function initDqfMusicAcousticUnpluggedModule(root) {
  "use strict";

  function install_music_acoustic_unplugged(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_music_acoustic_unplugged requires DQF.defineBrick.");
    }

    var CEIL_SQ53 = 94906265;
    var SAMPLE_RATE = 48000;
    var INT24_MAX = 8388607;
    var YX1_BASE = 53248;
    var YX1_SPAN = 4096;
    var YX1_LIMIT = 57344;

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
      var fQ10 = clampInt(fQ10In || 128, 8, 420);
      var qQ10 = clampInt(qQ10In || 340, 256, 900);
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

    // 16-bit reflected CRC (^ 57941 domain separator for YX1, 32/32 distinct 1-bit syndromes)
    function crc16Yx1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 57941) & 65535;
    }

    function byteToHex2(bv) {
      var h = (bv & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    // Phosphor-Bronze Steel vs Cedar-Nylon vs Wool-Felt Hammer vs Moshpit Drop-Tune 256-sample tables
    function buildStringWaveTable256(modeIdx, prngOps) {
      // modeIdx: 0 = Phosphor-Bronze Dreadnought, 1 = Fingerpicked Steel, 2 = Classical Nylon + 2x Bell, 3 = Felt Noir Piano, 4 = Moshpit Tight Wire
      var tbl = new Int32Array(256);
      var raw = new Int32Array(256);
      var sumDC = 0;
      var h1 = modeIdx === 3 ? 690 : (modeIdx === 2 ? 620 : 480);
      var h2 = modeIdx === 3 ? 280 : (modeIdx === 2 ? 410 : 350);
      var h3 = modeIdx === 3 ? 120 : (modeIdx === 2 ? 170 : 275);
      var h4 = modeIdx === 3 ? 42 : (modeIdx === 2 ? 240 : 210);
      var h5 = modeIdx === 3 ? 14 : (modeIdx === 2 ? 56 : 165);
      var h6 = modeIdx === 3 ? 4 : (modeIdx === 2 ? 32 : (modeIdx === 1 ? 140 : 120));
      var h7 = modeIdx === 3 ? 0 : (modeIdx === 1 ? 110 : 88);
      var h8 = modeIdx === 3 ? 0 : (modeIdx === 1 ? 84 : 62);
      var norm = modeIdx === 3 ? 1120 : (modeIdx === 2 ? 1360 : 1460);
      for (var m = 0; m < 256; m++) {
        var p = m * 64;
        var sig = Math.trunc((
          sin16384Q10(p) * h1 +
          sin16384Q10((p * 2) & 16383) * h2 +
          sin16384Q10((p * 3) & 16383) * h3 +
          sin16384Q10((p * 4) & 16383) * h4 +
          sin16384Q10((p * 5) & 16383) * h5 +
          sin16384Q10((p * 6) & 16383) * h6 +
          sin16384Q10((p * 7) & 16383) * h7 +
          sin16384Q10((p * 8) & 16383) * h8
        ) / norm);
        if (modeIdx !== 3 && prngOps && typeof prngOps.weyl2378 === "function") {
          var jit = Math.trunc((prngOps.weyl2378(197 + modeIdx * 67, m) - 1189) / (modeIdx === 2 ? 48 : 26));
          sig += jit;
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
      id: "dqf.acoustic_unplugged",
      legacyAlias: "acousticUnplugged",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl"],
      optional: ["dqf.music_core"],
      doc: {
        title: "12-Bit Acoustic Unplugged Dreadnought, Felt-Noir Piano, Jangle & Mosh-Pit Contrast Cartridge (YX1)",
        summary: "Bijective 12-bit YX1 Acoustic Unplugged & Dynamic Contrast Brick (53248..57343): synthesizes dual-chamber 104 Hz Helmholtz + 218 Hz Sitka spruce acoustic dreadnought strums, chuggy open-5ths rock acoustic, fingerpicked steel, nylon bell harmonics, 12-string 2:1 octave jangle, felt noir soft piano, and wide 3781 bps mosh-pit chug contrast.",
        in: "12-bit YX1 spec {unpluggedRole, acousticBody, jangleAndCourse, noirKeysBlend, heavyContrastMode, micWoodAir} or bar synthesis request",
        out: "Bijective YX1 integer [53248..57343], 32-bit 1-bit self-healing YX1 hex, zero-echo scrubbed instrument essence & 48 kHz signed int24 stereo PCM",
        specRef: "ESSENCE-01",
        rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S23"],
        patch: {
          prefix: "YX1",
          base: 53248,
          span: 4096,
          fields: [
            ["unpluggedRole", 2],
            ["acousticBody", 2],
            ["jangleAndCourse", 2],
            ["noirKeysBlend", 2],
            ["heavyContrastMode", 2],
            ["micWoodAir", 2]
          ]
        },
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, Extended_Pictographic == 0.",
          "Echo code: c on decodeYx12 (CLASS-17), maintain 4096-state bijection across [53248..57343], and repair all 32/32 MSB-first 1-bit YX1 flips.",
          "Scrub all external pack/artist names at the Exclusion Fence (ESSENCE-01), stage Q10 shifts pairwise (CLASS-01), use Q20 tails (CLASS-02), and lift 12-string octave courses strictly via 2:1 integer doubling (CLASS-23)."
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        title: "YX1 Acoustic Unplugged, Felt Noir & Moshpit Contrast",
        patchPrefix: "YX1",
        controls: [
          { key: "unpluggedRole", label: "Unplugged Section Role", kind: "select", offset: 0, min: 0, max: 3, def: 1, options: [[0, "0 - Off (All-Electric Band)"], [1, "1 - Intro & Breakdown Acoustic -> Slam"], [2, "2 - Acoustic Verse & Bridge -> Chorus"], [3, "3 - Full Unplugged Session"]] },
          { key: "acousticBody", label: "Acoustic Wood & Pick", kind: "select", offset: 1, min: 0, max: 3, def: 0, options: [[0, "0 - Sitka Dreadnought Strum"], [1, "1 - Chuggy Open-5ths Acoustic"], [2, "2 - Fingerpicked Wildflowers"], [3, "3 - Warm Nylon & Bell Harmonics"]] },
          { key: "jangleAndCourse", label: "Jangle & 12-String", kind: "select", offset: 2, min: 0, max: 3, def: 1, options: [[0, "0 - Pure 6-String"], [1, "1 - Jangly Bronze Chime"], [2, "2 - 12-String 2:1 Octave Shimmer"], [3, "3 - Double-Track Stereo Acoustic"]] },
          { key: "noirKeysBlend", label: "Felt Noir Soft Piano", kind: "select", offset: 3, min: 0, max: 3, def: 1, options: [[0, "0 - Off"], [1, "1 - Subtle Intro/Bridge Felt Piano"], [2, "2 - Soft Felt Cushion"], [3, "3 - Noir Piano + Acoustic Duet"]] },
          { key: "heavyContrastMode", label: "Loud Chorus & Moshpit", kind: "select", offset: 4, min: 0, max: 3, def: 1, options: [[0, "0 - Smooth KX1 Chorus"], [1, "1 - Quiet->Loud Wall Slam"], [2, "2 - +Mosh-Pit Wide Chugs (3781 bps)"], [3, "3 - Max Unplugged-to-Moshpit Arc"]] },
          { key: "micWoodAir", label: "Soundhole & Tape Air", kind: "select", offset: 5, min: 0, max: 3, def: 1, options: [[0, "0 - Dry Close-Mic"], [1, "1 - Soundhole + Neck Stereo"], [2, "2 - Warm Slowcore Tape"], [3, "3 - Live Unplugged Room"]] }
        ]
      },
      datum: function () {
        return {
          unpluggedRole: 1,
          acousticBody: 0,
          jangleAndCourse: 1,
          noirKeysBlend: 1,
          heavyContrastMode: 1,
          micWoodAir: 1
        };
      },
      create: function (ports) {
        var prngPort = ports["dqf.prng_weyl"];
        var prngOps = prngPort.ops;

        var WAVE_TABLES_5 = [
          buildStringWaveTable256(0, prngOps),
          buildStringWaveTable256(1, prngOps),
          buildStringWaveTable256(2, prngOps),
          buildStringWaveTable256(3, prngOps),
          buildStringWaveTable256(4, prngOps)
        ];

        // 128-tap (2667 us @ 48000 Hz) Q14 Sitka Spruce & Rosewood Dreadnought Top-Plate IR (harvested via tools/harvest_guitar_essence.py)
        var BODY_FIR128_SITKA_DREAD_Q14 = new Int16Array([
          2540,1520,1049,814,677,583,505,435,368,-416,-187,-111,-97,-107,-122,-136,
          -146,-150,-149,-143,-132,-117,-98,767,451,319,265,244,236,231,226,220,
          212,201,188,173,156,137,117,95,73,-544,-327,-239,-204,-192,-189,-187,
          -186,-184,-180,-175,-169,-162,-154,-145,-136,-127,-117,-108,-100,-91,-84,-77,
          -70,-65,-60,378,207,128,90,68,52,39,27,15,4,-7,-17,-26,
          -34,-41,-47,-51,-53,-54,-53,-51,-48,-44,-38,-32,-25,-18,-283,-166,
          -108,-76,-55,-39,-25,-14,-3,5,13,18,23,25,26,25,23,19,
          13,7,0,-6,-12,-17,-21,-23,-25,-25,-24,-21,-18,-13,-7,0
        ]);

        function stepBodyFir128Q14(xIn, ring256, ptrIn) {
          var p = (ptrIn - 1) & 127;
          ring256[p] = xIn;
          ring256[p + 128] = xIn;
          var taps = BODY_FIR128_SITKA_DREAD_Q14;
          var acc = 0;
          for (var k = 0; k < 128; k += 8) {
            var rk = p + k;
            acc += ring256[rk] * taps[k] +
                   ring256[rk + 1] * taps[k + 1] +
                   ring256[rk + 2] * taps[k + 2] +
                   ring256[rk + 3] * taps[k + 3] +
                   ring256[rk + 4] * taps[k + 4] +
                   ring256[rk + 5] * taps[k + 5] +
                   ring256[rk + 6] * taps[k + 6] +
                   ring256[rk + 7] * taps[k + 7];
          }
          return [Math.trunc(acc / 10240), p];
        }

        var YX_PRESETS_6 = [
          {
            id: "intro_unplugged_slam",
            label: "Intro & Breakdown Sitka Dreadnought -> Electric Chorus Slam (Default)",
            spec: { unpluggedRole: 1, acousticBody: 0, jangleAndCourse: 1, noirKeysBlend: 0, heavyContrastMode: 1, micWoodAir: 1 }
          },
          {
            id: "grunge_chuggy_5ths_arc",
            label: "90s Grunge Chuggy Open-5ths Acoustic Verse -> Wide Mosh-Pit & Fuzz Chorus Slam",
            spec: { unpluggedRole: 2, acousticBody: 1, jangleAndCourse: 3, noirKeysBlend: 0, heavyContrastMode: 3, micWoodAir: 1 }
          },
          {
            id: "wildflowers_12string_jangle",
            label: "Fingerpicked Steel & 12-String Octave Jangle Verse + Soft Felt Piano Bridge",
            spec: { unpluggedRole: 2, acousticBody: 2, jangleAndCourse: 2, noirKeysBlend: 2, heavyContrastMode: 1, micWoodAir: 1 }
          },
          {
            id: "nylon_harmonics_noir_duet",
            label: "Warm Nylon Arpeggiated Harmonics & Felt Noir Soft Piano Duet",
            spec: { unpluggedRole: 3, acousticBody: 3, jangleAndCourse: 0, noirKeysBlend: 3, heavyContrastMode: 0, micWoodAir: 2 }
          },
          {
            id: "unplugged_live_session",
            label: "Full Unplugged Live Wood Room Session (Double-Tracked Sitka Dreadnought + Felt Piano)",
            spec: { unpluggedRole: 3, acousticBody: 0, jangleAndCourse: 3, noirKeysBlend: 2, heavyContrastMode: 0, micWoodAir: 3 }
          },
          {
            id: "all_electric_bypass",
            label: "Off — All-Electric Guitar Band (Zero Acoustic / Felt-Piano Substitution)",
            spec: { unpluggedRole: 0, acousticBody: 0, jangleAndCourse: 0, noirKeysBlend: 0, heavyContrastMode: 0, micWoodAir: 0 }
          }
        ];

        function encodeYx12(specIn) {
          if (typeof specIn === "number" && specIn >= YX1_BASE && specIn < YX1_LIMIT) {
            return Math.trunc(specIn);
          }
          var s = specIn || {};
          var ur = clampInt(s.unpluggedRole === undefined ? 1 : s.unpluggedRole, 0, 3);
          var ab = clampInt(s.acousticBody === undefined ? 0 : s.acousticBody, 0, 3);
          var jc = clampInt(s.jangleAndCourse === undefined ? 1 : s.jangleAndCourse, 0, 3);
          var nk = clampInt(s.noirKeysBlend === undefined ? 1 : s.noirKeysBlend, 0, 3);
          var hc = clampInt(s.heavyContrastMode === undefined ? 1 : s.heavyContrastMode, 0, 3);
          var mw = clampInt(s.micWoodAir === undefined ? 1 : s.micWoodAir, 0, 3);
          var off12 = (ur & 3) |
                      ((ab & 3) << 2) |
                      ((jc & 3) << 4) |
                      ((nk & 3) << 6) |
                      ((hc & 3) << 8) |
                      ((mw & 3) << 10);
          return YX1_BASE + off12;
        }

        function decodeYx12(codeIn) {
          var c = Math.trunc(codeIn);
          if (c < YX1_BASE || c >= YX1_LIMIT || c > CEIL_SQ53) {
            throw new RangeError("YX1 descriptor out of [53248..57343] range: " + c);
          }
          var off = c - YX1_BASE;
          return {
            code: c,
            unpluggedRole: off & 3,
            acousticBody: (off >>> 2) & 3,
            jangleAndCourse: (off >>> 4) & 3,
            noirKeysBlend: (off >>> 6) & 3,
            heavyContrastMode: (off >>> 8) & 3,
            micWoodAir: (off >>> 10) & 3
          };
        }

        function packPatchHex(codeOrSpec) {
          var c = (typeof codeOrSpec === "object" && codeOrSpec !== null)
            ? encodeYx12(codeOrSpec)
            : Math.trunc(codeOrSpec);
          if (c < YX1_BASE || c >= YX1_LIMIT) {
            throw new RangeError("packPatchHex expects YX1 code in [53248..57343].");
          }
          var tag = crc16Yx1(c);
          return "YX1" +
            byteToHex2((c >>> 8) & 255) +
            byteToHex2(c & 255) +
            byteToHex2((tag >>> 8) & 255) +
            byteToHex2(tag & 255);
        }

        function unpackAndHealPatchHex(patchStr) {
          var clean = String(patchStr || "").trim().replace(/^YX1/i, "").replace(/[^0-9A-Fa-f]/g, "");
          if (clean.length !== 8) {
            var d0 = encodeYx12(YX_PRESETS_6[0].spec);
            var dec0 = decodeYx12(d0);
            return { ok: false, valid: 0, healed: false, code: d0, spec: dec0, decoded: dec0, healedBit: -1, flippedBit: -1, hex: "" };
          }
          var buf = new Uint8Array(4);
          for (var i = 0; i < 4; i++) {
            buf[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16) & 255;
          }
          function checkBuf(b) {
            var w = ((b[0] << 8) | b[1]) & 65535;
            var t = ((b[2] << 8) | b[3]) & 65535;
            return w >= YX1_BASE && w < YX1_LIMIT && crc16Yx1(w) === t;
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
            var df = encodeYx12(YX_PRESETS_6[0].spec);
            var decF = decodeYx12(df);
            return { ok: false, valid: 0, healed: false, code: df, spec: decF, decoded: decF, healedBit: -1, flippedBit: -1, hex: "" };
          }
          var word = ((buf[0] << 8) | buf[1]) & 65535;
          var decW = decodeYx12(word);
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
          for (var i = 0; i < YX_PRESETS_6.length; i++) {
            if (YX_PRESETS_6[i].id === key) return YX_PRESETS_6[i];
          }
          return YX_PRESETS_6[0];
        }

        function peelSpecimenEssence(rawDescIn) {
          var s = String(rawDescIn || "").toLowerCase();
          var isChug5 = /\b(?:chuggy|open5ths|5ths|power)\b/.test(s);
          var isFinger = /\b(?:wildflowers|picking|fingerstyle|finger)\b/.test(s);
          var isNylon = /\b(?:nylon|harmonic|harmonics)\b/.test(s);
          var isJangle = /\b(?:jangly|12string|indie|chime)\b/.test(s);
          var isNoir = /\b(?:noir|soft_piano|felt)\b/.test(s);
          var isMosh = /\b(?:moshpit|mosh|cityofchaos)\b/.test(s);
          var code = encodeYx12({
            unpluggedRole: (isNylon && isNoir) ? 3 : ((isChug5 || isFinger) ? 2 : 1),
            acousticBody: isNylon ? 3 : (isFinger ? 2 : (isChug5 ? 1 : 0)),
            jangleAndCourse: isJangle ? 2 : (isChug5 ? 3 : 1),
            noirKeysBlend: isNoir ? 3 : 1,
            heavyContrastMode: isMosh ? 3 : 1,
            micWoodAir: /\b(?:slowcore|tape)\b/.test(s) ? 2 : 1
          });
          return {
            yxCode12: code,
            yxHex: packPatchHex(code),
            unityPartitionBps: [5858, 2426, 1005, 711],
            decoded: decodeYx12(code)
          };
        }

        // Per-bar unplugged acoustic, felt-noir piano & mosh-pit breakdown contrast scheduler
        function planBarUnpluggedCue(yxCodeIn, barCtxIn, seedU32In) {
          var cfg = (typeof yxCodeIn === "number" && yxCodeIn >= YX1_BASE && yxCodeIn < YX1_LIMIT)
            ? decodeYx12(yxCodeIn)
            : decodeYx12(encodeYx12(yxCodeIn || YX_PRESETS_6[0].spec));
          var ctx = barCtxIn || {};
          var barIdx = Math.max(0, Math.trunc(ctx.barIdx || 0));
          var secKind = String(ctx.secKind || "verse1");
          var isLoud = Boolean(ctx.loud);
          var isEnd = Boolean(ctx.isSectionEnd);
          var pulses = Math.max(4, Math.trunc(ctx.pulses || 8));
          var mix = prngOps.mixU32((((seedU32In >>> 0) ^ ((barIdx + 1) * 1597334677)) >>> 0));

          if (cfg.unpluggedRole === 0 && cfg.heavyContrastMode < 2 && cfg.noirKeysBlend === 0) {
            return {
              active: false,
              yxCode12: cfg.code,
              useAcoustic: false,
              replaceElectricRhythm: false,
              useFeltPiano: false,
              useMoshpitChug: false,
              acousticGainPct: 0,
              pianoGainPct: 0,
              moshGainPct: 0,
              strumPatternMask: 0
            };
          }

          var isIntroOrOutQuiet = (!isLoud && (secKind === "intro" || secKind === "breakdown" || secKind === "outro"));
          var isQuietVerseOrBridge = (!isLoud && (secKind === "verse1" || secKind === "verse2" || secKind === "bridge" || secKind === "prechorus"));

          var useAcoustic = false;
          if (cfg.unpluggedRole === 1) {
            useAcoustic = isIntroOrOutQuiet;
          } else if (cfg.unpluggedRole === 2) {
            useAcoustic = Boolean(isIntroOrOutQuiet || isQuietVerseOrBridge);
          } else if (cfg.unpluggedRole === 3) {
            useAcoustic = true;
          }

          var replaceElectricRhythm = Boolean(
            useAcoustic &&
            (!isLoud || cfg.unpluggedRole === 3)
          );

          var useFeltPiano = false;
          if (cfg.noirKeysBlend === 1) {
            useFeltPiano = Boolean(!isLoud && (secKind === "intro" || secKind === "bridge" || secKind === "breakdown" || secKind === "outro"));
          } else if (cfg.noirKeysBlend === 2) {
            useFeltPiano = Boolean(!isLoud || cfg.unpluggedRole === 3);
          } else if (cfg.noirKeysBlend === 3) {
            useFeltPiano = Boolean(!isLoud || secKind === "bridge" || cfg.unpluggedRole === 3);
          }

          var useMoshpitChug = Boolean(
            cfg.unpluggedRole !== 3 &&
            cfg.heavyContrastMode >= 2 &&
            ((isLoud && (secKind === "breakdown" || secKind === "bridge")) ||
             (secKind === "prechorus" && isEnd) ||
             (cfg.heavyContrastMode === 3 && isLoud && (barIdx & 3) === 0))
          );

          var maxP = Math.min(16, pulses);
          var strumMask = 0;
          var chugMask = 0;
          if (cfg.acousticBody === 1) {
            // Chuggy Open-5ths: Beats 0 and mid-bar ring open; intermediate pulses palm-chug the spruce bridge!
            var midB = Math.max(2, Math.trunc(maxP / 2));
            strumMask = 1 | (1 << midB);
            if (((mix >>> 2) & 1) === 1 && maxP >= 7) strumMask |= (1 << (maxP - 2));
            for (var cp = 0; cp < maxP; cp++) {
              if (((strumMask >>> cp) & 1) === 0) chugMask |= (1 << cp);
            }
          } else if (cfg.acousticBody === 2 || cfg.acousticBody === 3) {
            // Fingerpicked / Nylon Arpeggio: every pulse plucks an individual string
            for (var fp = 0; fp < maxP; fp++) strumMask |= (1 << fp);
          } else {
            // Dreadnought Folk/Rock Strumming: 1, 2-&, &4-5-& campfire/unplugged down-up groove
            strumMask = 1 | (1 << 2) | (1 << 3);
            if (maxP >= 6) strumMask |= (1 << 5);
            if (maxP >= 8) {
              strumMask |= (((mix >>> 4) & 1) === 1) ? ((1 << 6) | (1 << 7)) : (1 << 6);
            }
          }

          var acousticGainPct = useAcoustic ? (replaceElectricRhythm ? 56 : 36) : 0;
          var pianoGainPct = useFeltPiano ? (cfg.noirKeysBlend === 3 ? 44 : (cfg.noirKeysBlend === 2 ? 32 : 24)) : 0;
          var moshGainPct = useMoshpitChug ? (cfg.heavyContrastMode === 3 ? 44 : 36) : 0;

          return {
            active: Boolean(useAcoustic || useFeltPiano || useMoshpitChug),
            yxCode12: cfg.code,
            useAcoustic: useAcoustic,
            replaceElectricRhythm: replaceElectricRhythm,
            useFeltPiano: useFeltPiano,
            useMoshpitChug: useMoshpitChug,
            acousticBody: cfg.acousticBody,
            jangleAndCourse: cfg.jangleAndCourse,
            micWoodAir: cfg.micWoodAir,
            pulses: maxP,
            strumPatternMask: strumMask,
            chugPatternMask: chugMask,
            rakeJitterIdx: (mix >>> 7) & 7,
            acousticGainPct: acousticGainPct,
            pianoGainPct: pianoGainPct,
            moshGainPct: moshGainPct
          };
        }

        // 1. Sitka Spruce / Helmholtz 104 Hz + 218 Hz Top-Plate Acoustic Guitar Bar Synthesizer (48 kHz int24 stereo)
        function renderAcousticCueInt24(freqTenthsArr, durationMsIn, yxCodeIn, barCueIn, gainBpsIn, seedU32In) {
          var cfg = (typeof yxCodeIn === "number" && yxCodeIn >= YX1_BASE && yxCodeIn < YX1_LIMIT)
            ? decodeYx12(yxCodeIn)
            : decodeYx12(encodeYx12(yxCodeIn || YX_PRESETS_6[0].spec));
          var durMs = clampInt(durationMsIn || 800, 80, 12000);
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nIn = Array.isArray(freqTenthsArr) ? Math.min(5, freqTenthsArr.length) : 0;
          if (nIn === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var cue = barCueIn || null;
          var bodyMode = (cue && cue.acousticBody !== undefined) ? clampInt(cue.acousticBody, 0, 3) : cfg.acousticBody;
          var jangle = (cue && cue.jangleAndCourse !== undefined) ? clampInt(cue.jangleAndCourse, 0, 3) : cfg.jangleAndCourse;
          var airMode = (cue && cue.micWoodAir !== undefined) ? clampInt(cue.micWoodAir, 0, 3) : cfg.micWoodAir;
          var gainBps = clampInt(gainBpsIn || 7800, 800, 9800);
          var tblIdx = bodyMode === 3 ? 2 : (bodyMode === 2 ? 1 : 0);
          var strTbl = WAVE_TABLES_5[tblIdx];

          // Build 6-string / 12-string octave-course increment bank (CLASS-23: strictly exact 2:1 octaves, 0 linear-Hz detuning!)
          var strIncs = [];
          for (var si = 0; si < nIn; si++) {
            var fT = Math.max(550, Math.trunc(freqTenthsArr[si] || 1470));
            while (fT > 6800) fT = Math.trunc(fT / 2);
            var incBase = Math.max(16, Math.trunc((fT * 16777216) / (SAMPLE_RATE * 10)));
            strIncs.push(incBase);
            if (jangle === 2 && si < 2 && (incBase * 2) < 380000) {
              // 12-string paired 2:1 octave course on lowest two courses!
              strIncs.push(incBase * 2);
            }
          }
          var nV = strIncs.length;
          var phL = new Int32Array(nV);
          var phR = new Int32Array(nV);
          var strEnv20 = new Int32Array(nV);
          var strOnset = new Int32Array(nV);
          var strTau = new Int32Array(nV);

          var pulses = (cue && cue.pulses) ? clampInt(cue.pulses, 1, 16) : 8;
          var pulseSamples = (cue && cue.pulseMs && cue.pulseMs > 0)
            ? Math.max(512, Math.trunc((SAMPLE_RATE * Math.trunc(cue.pulseMs)) / 1000))
            : Math.max(512, Math.trunc(nSamples / pulses));
          var strumMask = (cue && cue.strumPatternMask) ? cue.strumPatternMask : 65535;
          var chugMask = (cue && cue.chugPatternMask) ? cue.chugPatternMask : 0;
          var rakeBase = bodyMode === 3 ? 280 : (bodyMode === 1 ? 180 : 240);

          var rng = (((seedU32In || 2654435769) >>> 0) ^ ((cfg.code * 40503) >>> 0)) >>> 0;
          if (rng === 0) rng = 2654435769;
          for (var vi = 0; vi < nV; vi++) {
            rng = prngPort.stepFwd(rng);
            var mk = prngOps.mixU32(rng);
            phL[vi] = mk & 16777215;
            phR[vi] = ((mk >>> 4) * 257) & 16777215;
            strTau[vi] = bodyMode === 3 ? 19500 : 25500;
            strOnset[vi] = nSamples + 1;
          }

          // Dual-chamber acoustic body SVFs:
          // Helmholtz Soundhole (~104 Hz -> fQ10=14), Sitka Spruce Top-Plate (~218 Hz -> fQ10=29), Mid-Wood (~590 Hz -> fQ10=78), Bronze Chime (~2900 Hz -> fQ10=372)
          var helmSvf = { bp: 0, lp: 0, hp: 0 };
          var plateSvf = { bp: 0, lp: 0, hp: 0 };
          var woodSvf = { bp: 0, lp: 0, hp: 0 };
          var chimeSvfL = { bp: 0, lp: 0, hp: 0 };
          var chimeSvfR = { bp: 0, lp: 0, hp: 0 };
          var pickSvf = { bp: 0, lp: 0, hp: 0 };
          var bodyFirRing = new Int32Array(256);
          var bodyFirPtr = 0;
          var dcAccL = 0, dcAccR = 0;
          var tapeLpL = 0, tapeLpR = 0;

          var micHaas = new Int32Array(32);
          var micPtr = 0;
          var micTap = airMode === 0 ? 0 : (airMode === 3 ? 22 : 12);

          var pickEnv20 = 0;
          var thumpEnv20 = 0;
          var curSlot = -1;
          var tailFade = Math.max(128, Math.trunc((SAMPLE_RATE * 18) / 1000));
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var rawSlot = Math.trunc(i / pulseSamples);
            if (rawSlot < pulses && rawSlot !== curSlot) {
              var slot = rawSlot;
              curSlot = slot;
              var slotStart = slot * pulseSamples;
              var isOpenStrum = (((strumMask >>> slot) & 1) === 1);
              var isBridgeChug = (((chugMask >>> slot) & 1) === 1);
              if (bodyMode === 2 || bodyMode === 3) {
                // Arpeggiated fingerpicking: pluck one rotating course per pulse while earlier strings keep ringing (Let-Ring!)
                var pickIdx = (slot + ((slot >>> 2) & 1)) % nV;
                strOnset[pickIdx] = slotStart;
                strTau[pickIdx] = bodyMode === 3 ? 24000 : 28000;
                pickEnv20 = bodyMode === 2 ? 1048576 : 640000;
                if (slot === 0 && nV > 1) {
                  // Pinch bass thumb + upper melody finger together on Beat 1!
                  strOnset[0] = slotStart;
                  strTau[0] = 30000;
                  thumpEnv20 = 520000;
                }
              } else if (isOpenStrum) {
                var isUpStrum = (slot & 1) === 1;
                for (var sOpen = 0; sOpen < nV; sOpen++) {
                  var orderIdx = isUpStrum ? (nV - 1 - sOpen) : sOpen;
                  strOnset[sOpen] = slotStart + orderIdx * rakeBase;
                  strTau[sOpen] = 27500;
                }
                pickEnv20 = 920000;
                thumpEnv20 = 760000;
              } else if (isBridgeChug) {
                // Damped bridge-palm open-5ths acoustic chug on lowest 2 strings while upper chord strings keep ringing open (CLASS-27)!
                var nChugStr = Math.min(2, nV);
                for (var sChg = 0; sChg < nChugStr; sChg++) {
                  strOnset[sChg] = slotStart + sChg * 190;
                  strTau[sChg] = 4800;
                }
                pickEnv20 = 720000;
                thumpEnv20 = 920000;
              }
            }

            var sumL = 0, sumR = 0;
            for (var v = 0; v < nV; v++) {
              if (i === strOnset[v]) {
                strEnv20[v] = 1048576;
                if (i > 64) {
                  pickEnv20 = Math.max(pickEnv20, bodyMode === 2 ? 960000 : 620000);
                }
              }
              var e20 = strEnv20[v];
              if (e20 > 256) {
                var ageV = Math.max(0, i - strOnset[v]);
                var atkV = ageV < 72 ? Math.trunc((ageV * 1024) / 72) : 1024;
                var env10 = ((e20 >> 10) * atkV) >> 10;
                var incV = strIncs[v];
                var rIncV = jangle === 3 ? (incV + Math.max(1, incV >>> 10)) : incV;

                var p14L = (phL[v] >>> 10) & 16383;
                var idxL = p14L >>> 6, frL = p14L & 63;
                var wL = strTbl[idxL] + Math.trunc(((strTbl[(idxL + 1) & 255] - strTbl[idxL]) * frL) / 64);

                if (bodyMode === 3 && ageV < 9600) {
                  // Nylon 12th-fret 2:1 open bell harmonic bloom
                  var bellL = sin16384Q10((p14L * 2) & 16383);
                  wL = (wL * 740 + bellL * 284) >> 10;
                }

                var sigVL = (wL * env10) >> 10;
                var sigVR = sigVL;
                if (jangle === 3) {
                  var p14R = (phR[v] >>> 10) & 16383;
                  var idxR = p14R >>> 6, frR = p14R & 63;
                  var wR = strTbl[idxR] + Math.trunc(((strTbl[(idxR + 1) & 255] - strTbl[idxR]) * frR) / 64);
                  sigVR = (wR * env10) >> 10;
                  phR[v] = (phR[v] + rIncV) & 16777215;
                }
                sumL += sigVL;
                sumR += sigVR;
                phL[v] = (phL[v] + incV) & 16777215;
                strEnv20[v] = Math.max(0, e20 - Math.max(1, Math.trunc(e20 / strTau[v])));
              }
            }

            var normDiv = 1024 + (nV - 1) * 460;
            var wireL = Math.trunc((sumL * 1024) / normDiv);
            var wireR = Math.trunc((sumR * 1024) / normDiv);

            // Fingernail / Tortex phosphor-bronze pick chirp (~3.1 kHz) + Spruce bridge wood thump (~108 Hz)
            var pickOut = 0;
            if (pickEnv20 > 2048) {
              rng = prngPort.stepFwd(rng);
              var pNoise = (prngOps.mixU32(rng) & 1023) - 512;
              stepSvfQ10(pNoise, pickSvf, bodyMode === 3 ? 250 : 382, 430);
              var pGain = bodyMode === 2 ? 320 : (bodyMode === 3 ? 150 : (jangle >= 1 ? 260 : 195));
              pickOut = (((pickSvf.bp * (pickEnv20 >> 10)) >> 10) * pGain) >> 10;
              pickEnv20 = Math.max(0, pickEnv20 - Math.max(1, Math.trunc(pickEnv20 / 260)));
            }
            var thumpOut = 0;
            if (thumpEnv20 > 2048) {
              thumpOut = ((thumpEnv20 >> 10) * 185) >> 10;
              thumpEnv20 = Math.max(0, thumpEnv20 - Math.max(1, Math.trunc(thumpEnv20 / 340)));
            }

            var monoBodyIn = ((wireL + wireR) >> 1) + thumpOut;
            var firBodyOut = stepBodyFir128Q14(monoBodyIn, bodyFirRing, bodyFirPtr);
            bodyFirPtr = firBodyOut[1];
            stepSvfQ10(monoBodyIn, helmSvf, 14, 320);   // ~104 Hz Helmholtz soundhole air cavity
            stepSvfQ10(monoBodyIn, plateSvf, 29, 350);  // ~218 Hz Sitka spruce top-plate
            stepSvfQ10(monoBodyIn, woodSvf, 78, 420);   // ~590 Hz rosewood back/ribs

            var svfRes = ((helmSvf.bp * (bodyMode === 1 ? 420 : 330) + plateSvf.bp * 260 + woodSvf.bp * 160) >> 10);
            var bodyRes = svfRes + ((firBodyOut[0] * 560) >> 10);
            var mixInL = wireL + bodyRes + pickOut;
            var mixInR = wireR + ((bodyRes * 820) >> 10) + pickOut;

            if (jangle >= 1) {
              stepSvfQ10(mixInL, chimeSvfL, 368, 360);
              stepSvfQ10(mixInR, chimeSvfR, 376, 360);
              var chGain = jangle === 2 ? 330 : 250;
              mixInL += (chimeSvfL.bp * chGain) >> 10;
              mixInR += (chimeSvfR.bp * chGain) >> 10;
            }

            if (micTap > 0) {
              // Left = Warm Soundhole Mic, Right = Crisp 12th-Fret Neck Condenser Mic
              micHaas[micPtr] = mixInR;
              var neckR = micHaas[(micPtr - micTap + 32) & 31];
              micPtr = (micPtr + 1) & 31;
              mixInR = ((neckR * 760 + pickOut * 264) >> 10);
            }

            if (airMode === 2) {
              // Slowcore warm 2-ips tape roll-off
              tapeLpL += ((mixInL - tapeLpL) * 410) >> 10;
              tapeLpR += ((mixInR - tapeLpR) * 410) >> 10;
              mixInL = tapeLpL;
              mixInR = tapeLpR;
            }

            var dcL = stepDcBlockQ18(mixInL, dcAccL);
            var dcR = stepDcBlockQ18(mixInR, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var satL = Math.trunc((dcL[0] * 1360) / (940 + Math.abs(dcL[0])));
            var satR = Math.trunc((dcR[0] * 1360) / (940 + Math.abs(dcR[0])));
            var endEnv10 = (nSamples - i < tailFade) ? Math.trunc(((nSamples - i) * 1024) / tailFade) : 1024;
            var outL = clampInt(Math.trunc(((((satL * endEnv10) >> 10) * 7500) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            var outR = clampInt(Math.trunc(((((satR * endEnv10) >> 10) * 7500) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }

          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        // 2. Intimate Wool-Felt Damped Noir Soft Piano Bar Synthesizer (48 kHz int24 stereo)
        function renderFeltNoirPianoInt24(freqTenthsArr, durationMsIn, yxCodeIn, gainBpsIn, seedU32In) {
          var cfg = (typeof yxCodeIn === "number" && yxCodeIn >= YX1_BASE && yxCodeIn < YX1_LIMIT)
            ? decodeYx12(yxCodeIn)
            : decodeYx12(encodeYx12(yxCodeIn || YX_PRESETS_6[0].spec));
          var durMs = clampInt(durationMsIn || 900, 100, 12000);
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var nIn = Array.isArray(freqTenthsArr) ? Math.min(4, freqTenthsArr.length) : 0;
          if (nIn === 0) return { pcmL: pcmL, pcmR: pcmR, peak: 0 };

          var gainBps = clampInt(gainBpsIn || 7400, 800, 9800);
          var feltTbl = WAVE_TABLES_5[3];
          var incs = [];
          for (var vi = 0; vi < nIn; vi++) {
            var fT = Math.max(650, Math.trunc(freqTenthsArr[vi] || 2200));
            while (fT > 5600) fT = Math.trunc(fT / 2);
            incs.push(Math.max(16, Math.trunc((fT * 16777216) / (SAMPLE_RATE * 10))));
          }
          var nV = incs.length;
          var phC = new Int32Array(nV);
          var onset = new Int32Array(nV);
          var rng = (((seedU32In || 2654435769) >>> 0) ^ 918273645) >>> 0;
          for (var k = 0; k < nV; k++) {
            rng = prngPort.stepFwd(rng);
            phC[k] = prngOps.mixU32(rng) & 16777215;
            onset[k] = k * 540; // Soft human rolled chord fingers (~11 ms per note)
          }

          var env20 = 1048576;
          var feltHammerEnv20 = 1048576;
          var feltSvfL = { bp: 0, lp: 0, hp: 0 };
          var feltSvfR = { bp: 0, lp: 0, hp: 0 };
          var dcAccL = 0, dcAccR = 0;
          var tailFade = Math.max(128, Math.trunc((SAMPLE_RATE * 32) / 1000));
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var sumL = 0, sumR = 0;
            for (var v = 0; v < nV; v++) {
              if (i < onset[v]) continue;
              var age = i - onset[v];
              var atk = age < 960 ? Math.trunc((age * 1024) / 960) : 1024;
              var p14 = (phC[v] >>> 10) & 16383;
              var idx = p14 >>> 6, fr = p14 & 63;
              var w = feltTbl[idx] + Math.trunc(((feltTbl[(idx + 1) & 255] - feltTbl[idx]) * fr) / 64);
              var sV = (w * atk) >> 10;
              // Piano stereo hammer spread: lower notes slightly left, upper notes slightly right
              var wL = nV > 1 ? (880 - Math.trunc((v * 260) / (nV - 1))) : 760;
              var wR = nV > 1 ? (620 + Math.trunc((v * 260) / (nV - 1))) : 760;
              sumL += (sV * wL) >> 10;
              sumR += (sV * wR) >> 10;
              phC[v] = (phC[v] + incs[v]) & 16777215;
            }
            var normDiv = 1024 + (nV - 1) * 520;
            var rawL = Math.trunc((sumL * 1024) / normDiv);
            var rawR = Math.trunc((sumR * 1024) / normDiv);

            // Wool-felt cloth low-pass (opens gently from fQ10=92 on soft hammer strike down to warm dark 58 sustain!)
            var feltCut = 58 + (((feltHammerEnv20 >> 10) * 36) >> 10);
            stepSvfQ10(rawL, feltSvfL, feltCut, 480);
            stepSvfQ10(rawR, feltSvfR, feltCut + 3, 480);
            feltHammerEnv20 = Math.max(0, feltHammerEnv20 - Math.max(1, Math.trunc(feltHammerEnv20 / 6800)));
            env20 = Math.max(0, env20 - Math.max(1, Math.trunc(env20 / (cfg.micWoodAir === 2 ? 42000 : 34000))));

            var dcL = stepDcBlockQ18(feltSvfL.lp, dcAccL);
            var dcR = stepDcBlockQ18(feltSvfR.lp, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var env10 = env20 >> 10;
            var shapedL = (dcL[0] * env10) >> 10;
            var shapedR = (dcR[0] * env10) >> 10;
            var endEnv10 = (nSamples - i < tailFade) ? Math.trunc(((nSamples - i) * 1024) / tailFade) : 1024;
            var outL = clampInt(Math.trunc(((((shapedL * endEnv10) >> 10) * 7200) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            var outR = clampInt(Math.trunc(((((shapedR * endEnv10) >> 10) * 7200) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        // 3. Wide 3781-bps Double-Tracked Tight-Gated Mosh-Pit Power-5th Chug Bar Synthesizer (48 kHz int24 stereo)
        function renderMoshpitChugBarInt24(rootTenthsIn, durationMsIn, pulsesIn, yxCodeIn, gainBpsIn, seedU32In) {
          var durMs = clampInt(durationMsIn || 800, 80, 12000);
          var nSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(nSamples);
          var pcmR = new Int32Array(nSamples);
          var rootT = Math.max(650, Math.trunc(rootTenthsIn || 1470));
          while (rootT > 2200) rootT = Math.trunc(rootT / 2);
          while (rootT < 730) rootT *= 2;
          var fifthT = Math.trunc((rootT * 3) / 2);
          var octT = rootT * 2;
          var incs = [
            Math.max(16, Math.trunc((rootT * 16777216) / (SAMPLE_RATE * 10))),
            Math.max(16, Math.trunc((fifthT * 16777216) / (SAMPLE_RATE * 10))),
            Math.max(16, Math.trunc((octT * 16777216) / (SAMPLE_RATE * 10)))
          ];

          var pulses = clampInt(pulsesIn || 8, 2, 16);
          var pulseSamples = Math.max(384, Math.trunc(nSamples / pulses));
          var gainBps = clampInt(gainBpsIn || 7800, 800, 9800);
          var moshTbl = WAVE_TABLES_5[4];
          var mix = prngOps.mixU32(((seedU32In || 2654435769) >>> 0) ^ 741852963);
          var hitMask = 1 | (1 << 1) | (1 << 3);
          if (pulses >= 6) hitMask |= (1 << 4) | (1 << 5);
          if (pulses >= 8 && (mix & 1) === 1) hitMask |= (1 << 6);

          var phL = new Int32Array([mix & 16777215, (mix * 3) & 16777215, (mix * 7) & 16777215]);
          var phR = new Int32Array([(mix >>> 3) & 16777215, ((mix >>> 2) * 5) & 16777215, ((mix >>> 1) * 11) & 16777215]);
          var preLpL = 0, preLpR = 0;
          var thSvfL = { bp: 0, lp: 0, hp: 0 }, thSvfR = { bp: 0, lp: 0, hp: 0 };
          var biteSvfL = { bp: 0, lp: 0, hp: 0 }, biteSvfR = { bp: 0, lp: 0, hp: 0 };
          var cab1L = 0, cab2L = 0, cab1R = 0, cab2R = 0;
          var dcAccL = 0, dcAccR = 0;
          var env20 = 0;
          var curSlot = -1;
          var slotAge = 0;
          var peak = 0;

          for (var i = 0; i < nSamples; i++) {
            var slot = Math.min(pulses - 1, Math.trunc(i / pulseSamples));
            if (slot !== curSlot) {
              curSlot = slot;
              slotAge = 0;
              env20 = (((hitMask >>> slot) & 1) === 1) ? 1048576 : 0;
            } else {
              slotAge++;
            }
            // Ultra-tight noise-gated moshpit palm mute (~68 ms hard gate shutoff!)
            var gateCut = Math.min(pulseSamples - 48, Math.trunc((SAMPLE_RATE * 72) / 1000));
            if (slotAge > gateCut) {
              env20 = Math.max(0, env20 - Math.max(1, Math.trunc(env20 / 180)));
            } else {
              env20 = Math.max(0, env20 - Math.max(1, Math.trunc(env20 / 2600)));
            }

            if (env20 <= 512) {
              pcmL[i] = 0;
              pcmR[i] = 0;
              continue;
            }

            var atk10 = slotAge < 48 ? Math.trunc((slotAge * 1024) / 48) : 1024;
            var env10 = ((env20 >> 10) * atk10) >> 10;
            var sL = 0, sR = 0;
            for (var c = 0; c < 3; c++) {
              var incC = incs[c];
              var incR = incC + Math.max(1, incC >>> 9);
              var pL = (phL[c] >>> 10) & 16383;
              var pR = (phR[c] >>> 10) & 16383;
              var iL = pL >>> 6, fL = pL & 63;
              var iR = pR >>> 6, fR = pR & 63;
              sL += moshTbl[iL] + Math.trunc(((moshTbl[(iL + 1) & 255] - moshTbl[iL]) * fL) / 64);
              sR += moshTbl[iR] + Math.trunc(((moshTbl[(iR + 1) & 255] - moshTbl[iR]) * fR) / 64);
              phL[c] = (phL[c] + incC) & 16777215;
              phR[c] = (phR[c] + incR) & 16777215;
            }
            var inL = Math.trunc((sL * 1024) / 1860);
            var inR = Math.trunc((sR * 1024) / 1860);

            // Tight 190 Hz pre-cut + independent L/R high-gain asymmetric saturation -> 4x12 115 Hz chug thump + 2.1 kHz bite
            preLpL += (inL - preLpL) >> 5;
            preLpR += (inR - preLpR) >> 5;
            var tightL = inL - ((preLpL * 840) >> 10);
            var tightR = inR - ((preLpR * 840) >> 10);
            var drvL = Math.trunc((tightL * 11200) / 1024) + 72;
            var drvR = Math.trunc((tightR * 11200) / 1024) - 72;
            var clipL = Math.trunc((drvL * 1480) / (680 + Math.abs(drvL)));
            var clipR = Math.trunc((drvR * 1480) / (680 + Math.abs(drvR)));

            stepSvfQ10(clipL, thSvfL, 16, 400);
            stepSvfQ10(clipR, thSvfR, 17, 400);
            stepSvfQ10(clipL, biteSvfL, 268, 440);
            stepSvfQ10(clipR, biteSvfR, 276, 440);
            var cabInL = clipL + ((thSvfL.bp * 560 + biteSvfL.bp * 420) >> 10);
            var cabInR = clipR + ((thSvfR.bp * 560 + biteSvfR.bp * 420) >> 10);
            cab1L += ((cabInL - cab1L) * 430) >> 10;
            cab2L += ((cab1L - cab2L) * 430) >> 10;
            cab1R += ((cabInR - cab1R) * 430) >> 10;
            cab2R += ((cab1R - cab2R) * 430) >> 10;

            var dcL = stepDcBlockQ18(cab2L, dcAccL);
            var dcR = stepDcBlockQ18(cab2R, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var gatedL = (dcL[0] * env10) >> 10;
            var gatedR = (dcR[0] * env10) >> 10;
            var outL = clampInt(Math.trunc(((gatedL * 6800) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            var outR = clampInt(Math.trunc(((gatedR * 6800) * gainBps) / 10000), -INT24_MAX, INT24_MAX);
            pcmL[i] = outL;
            pcmR[i] = outR;
            var mag = Math.max(Math.abs(outL), Math.abs(outR));
            if (mag > peak) peak = mag;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak };
        }

        function verifyAcousticUnplugged() {
          // Gate 1: Exhaustive 4,096 / 4,096 bijection & CLASS-17 .code parity across [53248..57343]
          for (var c = YX1_BASE; c < YX1_LIMIT; c++) {
            var dec = decodeYx12(c);
            if (dec.code !== c || encodeYx12(dec) !== c) return false;
          }
          // Gate 2: Exhaustive 32 / 32 MSB-first 1-bit Chiral16 YX1 self-healing
          var refCode = encodeYx12(YX_PRESETS_6[0].spec);
          var refHex = packPatchHex(refCode);
          var raw4 = new Uint8Array(4);
          for (var bi = 0; bi < 4; bi++) {
            raw4[bi] = parseInt(refHex.slice(3 + bi * 2, 5 + bi * 2), 16);
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(raw4);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var badHex = "YX1" + byteToHex2(mut[0]) + byteToHex2(mut[1]) + byteToHex2(mut[2]) + byteToHex2(mut[3]);
            var healed = unpackAndHealPatchHex(badHex);
            if (!healed.ok || !healed.healed || healed.code !== refCode || healed.healedBit !== bit || healed.hex !== refHex) {
              return false;
            }
          }
          // Gate 3: Rule-11 Zero-Echo Exclusion Fence (0 sentinel artist/pack strings survive peelSpecimenEssence)
          var peeled = peelSpecimenEssence("RedJon DylanKidd OrlaSecret EnigmaBeats chuggyopen5ths wildflowers nylon noir moshpit");
          var ser = JSON.stringify(peeled);
          if (/redjon|dylankidd|orlasecret|enigmabeats/i.test(ser)) return false;
          if (peeled.unityPartitionBps[0] + peeled.unityPartitionBps[1] + peeled.unityPartitionBps[2] + peeled.unityPartitionBps[3] !== 10000) {
            return false;
          }
          // Gate 4: Reversible Weyl stepFwd / stepRev generative divergence + 48 kHz int24 PCM verification across all 3 engines
          var s0 = 2654435769;
          var s1 = prngPort.stepFwd(s0);
          if (prngPort.stepRev(s1) !== s0) return false;
          var chugCode = encodeYx12(YX_PRESETS_6[1].spec);
          var cueA = planBarUnpluggedCue(refCode, { barIdx: 1, secKind: "intro", loud: false, pulses: 8 }, s0);
          var diverged = false;
          var cur = s0;
          for (var w = 0; w < 8; w++) {
            cur = prngPort.stepFwd(cur);
            var cueB = planBarUnpluggedCue(refCode, { barIdx: 1, secKind: "intro", loud: false, pulses: 8 }, cur);
            if (cueB.strumPatternMask !== cueA.strumPatternMask || cueB.rakeJitterIdx !== cueA.rakeJitterIdx) {
              diverged = true;
            }
          }
          var pcmAc = renderAcousticCueInt24([1470, 2205, 2940], 240, chugCode, null, 7800, s0);
          var pcmNoir = renderFeltNoirPianoInt24([1470, 1838, 2205], 240, refCode, 7400, s1);
          var pcmMosh = renderMoshpitChugBarInt24(1470, 240, 4, chugCode, 7800, s0);
          if (!pcmAc || pcmAc.peak <= 50000 || pcmAc.peak > INT24_MAX) return false;
          if (!pcmNoir || pcmNoir.peak <= 50000 || pcmNoir.peak > INT24_MAX) return false;
          if (!pcmMosh || pcmMosh.peak <= 50000 || pcmMosh.peak > INT24_MAX) return false;
          // CLASS-25 Guard: trailing padTailMs (+160 ms) must NEVER stretch pulse grid onsets when cue.pulseMs is set!
          var gridCue = { pulses: 4, pulseMs: 120, strumPatternMask: 5, chugPatternMask: 0, acousticBody: 1, jangleAndCourse: 1, micWoodAir: 0 };
          var pcmGridExact = renderAcousticCueInt24([1470, 2205, 2940], 480, chugCode, gridCue, 7800, s0);
          var pcmGridTail = renderAcousticCueInt24([1470, 2205, 2940], 640, chugCode, gridCue, 7800, s0);
          var beat3Sample = 2 * Math.trunc((SAMPLE_RATE * 120) / 1000);
          if (pcmGridExact.pcmL[beat3Sample + 64] !== pcmGridTail.pcmL[beat3Sample + 64]) return false;
          return diverged && CEIL_SQ53 === 94906265;
        }

        return {
          kind: "codec",
          encode: encodeYx12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeYx12(codeOrHex);
          },
          ops: {
            YX1_BASE: YX1_BASE,
            YX1_SPAN: YX1_SPAN,
            YX_PRESETS_6: YX_PRESETS_6,
            getPresetById: getPresetById,
            encodeYx12: encodeYx12,
            decodeYx12: decodeYx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            peelSpecimenEssence: peelSpecimenEssence,
            planBarUnpluggedCue: planBarUnpluggedCue,
            renderAcousticCueInt24: renderAcousticCueInt24,
            renderFeltNoirPianoInt24: renderFeltNoirPianoInt24,
            renderMoshpitChugBarInt24: renderMoshpitChugBarInt24
          },
          verify: verifyAcousticUnplugged
        };
      }
    }, install_music_acoustic_unplugged);
    return DQF;
  }

  install_music_acoustic_unplugged._dqfInstallId = "install_music_acoustic_unplugged";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_acoustic_unplugged);
  } else if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_music_acoustic_unplugged(root.DQF);
  }
  if (root && root.DQF) {
    root.DQF.install_music_acoustic_unplugged = install_music_acoustic_unplugged;
  }
  if (typeof module === "object" && module && module.exports) {
    module.exports = { install_music_acoustic_unplugged: install_music_acoustic_unplugged };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
