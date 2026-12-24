/* ============================================================================
 * @dqf/music-arrangement (src/music_arrangement.js) -- Brick 6B
 * Zero-Float Z[sqrt(2)] Polyphonic Let-Ring Verse Guitar Arpeggiator,
 * 8-Bar A - A' - A - B Guitarist Phrase Arc & Ascending Low-to-High String-Chug
 * Riser, and 8-Mode DQF Section Fill & Transition Engine (dqf.guitar_arranger).
 * Bijective 12-Bit AX1 Cartridge (20480..24575) + 32-Bit 1-Bit Self-Healing Hex.
 * Zero-Closure Factory (Worker-safe, Strict Base _ + Interface | SISO Seams).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfMusicArrangementModule(root) {
  "use strict";

  function install_music_arrangement(DQF) {
    var SAMPLE_RATE = 48000;
    var INT24_MAX = 8388607;
    var CEIL_SQ53 = 94906265;
    var PELL_SQ2_NUM = 19601;
    var PELL_SQ2_DEN = 13860;
    function cleanZero(x) { return x === 0 ? 0 : x; }

    // Worker-safe self-contained quarter-wave integer sine LUT (Q10 = 1024)
    var HELIX_SIN_Q64 = new Int32Array([
         0,   25,   50,   75,  100,  125,  150,  175,
       200,  224,  249,  273,  297,  321,  345,  369,
       392,  415,  438,  460,  483,  505,  526,  548,
       569,  590,  610,  630,  650,  669,  688,  706,
       724,  742,  759,  775,  792,  807,  822,  837,
       851,  865,  878,  891,  903,  915,  926,  936,
       946,  955,  964,  972,  980,  987,  993,  999,
      1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024
    ]);

    function sin256(step) {
      var idx = ((Math.trunc(step) % 256) + 256) & 255;
      var q = idx >>> 6, r = idx & 63;
      if (q === 0) return HELIX_SIN_Q64[r];
      if (q === 1) return HELIX_SIN_Q64[64 - r];
      if (q === 2) return -HELIX_SIN_Q64[r];
      return -HELIX_SIN_Q64[64 - r];
    }

    function sin16384(phase14) {
      var p = phase14 & 16383;
      var idx = p >>> 6;
      var frac = p & 63;
      var s0 = sin256(idx);
      var s1 = sin256(idx + 1);
      return s0 + Math.trunc(((s1 - s0) * frac) / 64);
    }

    function gcdInt(aIn, bIn) {
      var a = Math.abs(Math.trunc(aIn)), b = Math.abs(Math.trunc(bIn));
      while (b !== 0) { var t = a % b; a = b; b = t; }
      return a || 1;
    }

    function foldOctaveRatio(numIn, denIn) {
      var num = Math.abs(Math.trunc(numIn)), den = Math.abs(Math.trunc(denIn));
      if (num === 0 || den === 0) return [0, 1];
      while (num < den) num *= 2;
      while (num >= 2 * den) den *= 2;
      var g = gcdInt(num, den);
      return [Math.trunc(num / g), Math.trunc(den / g)];
    }

    // 14-step binary shift-square integer log2 -> tenths of a cent [0..12000]
    function centsTenthsFromRatio(numIn, denIn) {
      var f = foldOctaveRatio(numIn, denIn);
      if (f[0] === 0 || f[0] === f[1]) return 0;
      var x = Math.trunc((f[0] * 65536) / f[1]);
      var bits = 0;
      for (var k = 0; k < 14; k++) {
        x = Math.trunc((x * x) / 65536);
        bits <<= 1;
        if (x >= 131072) {
          x >>= 1;
          bits |= 1;
        }
      }
      return Math.trunc((bits * 12000 + 8192) / 16384);
    }

    // CLASS-12/23 pitch-distance guard: detects 15..140 cent (150..1400 tenth) semitone/maj7 rubs
    function circCentsTenthsBetweenFreqs(fAIn, fBIn) {
      var fA = Math.max(10, Math.trunc(fAIn || 10));
      var fB = Math.max(10, Math.trunc(fBIn || 10));
      var ct = centsTenthsFromRatio(fA, fB);
      var d = Math.abs(ct) % 12000;
      return d > 6000 ? (12000 - d) : d;
    }

    function hasHarshSemitoneRub(candTenths, refTenthsArr) {
      if (!Array.isArray(refTenthsArr)) return false;
      for (var i = 0; i < refTenthsArr.length; i++) {
        var rF = refTenthsArr[i];
        if (!rF || rF <= 0) continue;
        var dist = circCentsTenthsBetweenFreqs(candTenths, rF);
        if (dist >= 150 && dist <= 1400) return true;
      }
      return false;
    }

    // High-precision 53-bit-safe Q18 1-pole DC blocker (~16 Hz @ 48 kHz; CLASS-01: 0 Int32 <<8 sign-wrap on |xIn| >= 8,388,608!)
    function floorDivPow2(val, divPow2) {
      var q = Math.trunc(val / divPow2);
      return (val < 0 && (val % divPow2) !== 0) ? (q - 1) : q;
    }

    function stepDcBlockQ18(xIn, accQ18) {
      var x = Math.trunc(xIn || 0);
      var acc = Math.trunc(accQ18 || 0);
      var nextAcc = acc + floorDivPow2((x * 256) - acc, 2048);
      return [cleanZero(x - floorDivPow2(nextAcc, 256)), cleanZero(nextAcc)];
    }

    // 16-bit CCITT CRC (^ 42273 domain separator for AX1 patch seal)
    function crc16Ax1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 42273) & 65535;
    }

    function toHex8Upper(u32) {
      var h = (u32 >>> 0).toString(16).toUpperCase();
      while (h.length < 8) h = "0" + h;
      return h;
    }

    DQF.defineBrick({
      id: "dqf.guitar_arranger",
      legacyAlias: "guitarArranger",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape"],
      doc: {
        title: "12-Bit Polyphonic Let-Ring Arranger & 8-Mode Fill Engine (AX1)",
        summary: "Bijective 12-bit AX1 Guitar Arranger & 8-Mode Fill Cartridge (20480..24575): polyphonic let-ring verse arpeggios, 8-bar A-A'-A-B guitarist phrase arc with ascending low-to-high string-chug risers, and 8 zero-float DQF drum/guitar transitions.",
        in: "12-bit AX1 spec {verseArpMode, phraseArc8Mode, fillEngineMode, chugBuildLevel, flareStyle} or chord/bar schedule",
        out: "Polyphonic let-ring string schedules (.wav/.mid aligned), 8-bar riff/chug risers, and int24 pick-scrape / feedback-bloom transition buffers",
        l1: "Replaces static block chords with picked let-ring strings across {{conn_tap}} while enforcing {{preload_4142}} headroom.",
        eq: "code12 = 20480 | arp | (arc << 3) | (fill << 5) | (chug << 8) | (flare << 10)",
        l3: "Applies an 8-bar A-A'-A-B phrase arc with Bar-2/6 flares, Bar-4 walkups, and Bar-8 string-chug risers sealed via {{ecc_chiral16}}.",
        patch: {
          prefix: "AX1",
          base: 20480,
          span: 4096,
          fields: [
            ["verseArpMode", 3],
            ["phraseArc8Mode", 2],
            ["fillEngineMode", 3],
            ["chugBuildLevel", 2],
            ["flareStyle", 2]
          ]
        },
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)",
          "CLASS-01: split multi-factor Q10 scaling into staged >> 10 shifts (zero >> 20 Int32 wraps)",
          "CLASS-02: use Q20 (1048576) envelope state on feedback bloom tails > 250 ms",
          "CLASS-12: filter open pedal-drone strings and sus2/sus4 flares against 150..1350 cent-tenth rubs",
          "Click-free onset/tail: pcmL[0] === 0 && pcmR[0] === 0 and 0 < peak <= 8388607"
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        title: "AX1 Guitar Arranger & Fill Shaper",
        patchPrefix: "AX1",
        controls: [
          { key: "verseArpMode", label: "Verse Picking", kind: "select", offset: 0, def: 0, options: [[0, "Auto by Genre"], [1, "Grunge Cross-Pick"], [2, "Pedal-Drone 1:1/3:2"], [3, "Pell 4-String Roll"], [4, "Palm-Damped 8ths"], [5, "Travis Inside-Out"], [6, "Aksak 3+3+2"], [7, "Block Sustain"]] },
          { key: "phraseArc8Mode", label: "Phrase Arc", kind: "select", offset: 1, def: 0, options: [[0, "8-Bar Guitarist Arc"], [1, "4-Bar Anthem Arc"], [2, "8-Bar Double-Build"], [3, "Classic 3+1 Loop"]] },
          { key: "fillEngineMode", label: "Transition Fill", kind: "select", offset: 2, def: 4, options: [[0, "Stop-Time Vacuum"], [1, "Reverse B20 Swell"], [2, "Ammann 3:2 Stabs"], [3, "L01 Accelerando"], [4, "8th Snare + Chug"], [5, "Karplus Pick-Scrape"], [6, "Linear Triplet"], [7, "Feedback Bloom"]] },
          { key: "chugBuildLevel", label: "Bar-8 Chug Riser", kind: "range", offset: 3, min: 0, max: 3, def: 2 }
        ]
      },
      create: function (ports) {
        var prngOps = ports["dqf.prng_weyl"].ops;

        var VERSE_ARP_NAMES_8 = [
          "Auto by Genre (Let-Ring Guitar Pick)",
          "Grunge / Alt Cross-Pick [0-1-2-3-1-3-2-1]",
          "Open Pedal-Drone Shimmer (Home 1:1 & 3:2)",
          "Pell Rising 4-String Roll + Breathing Hold",
          "Palm-Damped Pop-Rock 8th Pick",
          "Unplugged Travis Inside-Out [0-2-1-3-0-2-1-2]",
          "Aksak 3+3+2 Baritone Cross-Accent",
          "Block Sustain Pad (1-Chord Hold)"
        ];

        var PHRASE_ARC_NAMES_4 = [
          "8-Bar Guitarist Arc (1,3,5,7 Basic | 2,6 Flare | 4 Tie | 8 High-Chug Riser)",
          "4-Bar Anthem Arc (1,3 Basic | 2 Flare | 4 High-Chug Riser)",
          "8-Bar Progressive Double-Build (2,6 Flare + 2-Bar Chug Climb)",
          "Classic 3+1 Riff Loop (Minimal Flare)"
        ];

        var FILL_MODE_NAMES_8 = [
          "0 - Stop-Time Vacuum (4142 bps) + 135-Deg L-C-R Toms",
          "1 - Psi_d Reverse B20 Swell + Chiral Wedge",
          "2 - AMMANN_239 3:2 Metric Shear Unison Stabs",
          "3 - L01 Geometric Accelerando + Neck Slide",
          "4 - 8th Snare + Floor-Tom + Climbing String-Chug Build",
          "5 - Karplus Bridge Pick-Scrape + Stereo Flam Choke",
          "6 - Linear Grohl/Bonham Triplet Crossover (H-H-F)",
          "7 - Cabinet-Feedback Harmonic Bloom (H2/H3 Swell)"
        ];

        var ARRANGER_PRESETS_6 = {
          seattle_verse_let_ring: {
            id: "seattle_verse_let_ring",
            label: "Seattle Quiet/Loud (Cross-Pick Verse + 8-Bar High-Chug Riser)",
            verseArpMode: 1,
            phraseArc8Mode: 0,
            fillEngineMode: 4,
            chugBuildLevel: 2,
            flareStyle: 0
          },
          siamese_drone_shimmer: {
            id: "siamese_drone_shimmer",
            label: "Siamese Drone Shimmer (Open 1:1/3:2 Arp + Feedback Bloom)",
            verseArpMode: 2,
            phraseArc8Mode: 0,
            fillEngineMode: 7,
            chugBuildLevel: 3,
            flareStyle: 1
          },
          unplugged_pell_travis: {
            id: "unplugged_pell_travis",
            label: "Unplugged Acoustic Fingerpick (Travis Arp + Linear Triplets)",
            verseArpMode: 5,
            phraseArc8Mode: 0,
            fillEngineMode: 6,
            chugBuildLevel: 1,
            flareStyle: 1
          },
          arena_scrape_anthem: {
            id: "arena_scrape_anthem",
            label: "Arena Punk/Rock Launch (Palm 8th Arp + Pick-Scrape Choke)",
            verseArpMode: 4,
            phraseArc8Mode: 1,
            fillEngineMode: 5,
            chugBuildLevel: 3,
            flareStyle: 2
          },
          baritone_aksak_prog: {
            id: "baritone_aksak_prog",
            label: "Baritone 3+3+2 Odd-Pocket (Aksak Let-Ring + 3:2 Shear)",
            verseArpMode: 6,
            phraseArc8Mode: 2,
            fillEngineMode: 2,
            chugBuildLevel: 2,
            flareStyle: 3
          },
          classic_block_pad: {
            id: "classic_block_pad",
            label: "Classic Block Sustain (1-Chord Pad + Stop-Time Toms)",
            verseArpMode: 7,
            phraseArc8Mode: 3,
            fillEngineMode: 0,
            chugBuildLevel: 0,
            flareStyle: 0
          }
        };

        function encodeAx12(specIn) {
          var s = specIn || {};
          var arp = Math.max(0, Math.min(7, Math.trunc(s.verseArpMode === undefined ? 0 : s.verseArpMode)));
          var arc = Math.max(0, Math.min(3, Math.trunc(s.phraseArc8Mode === undefined ? 0 : s.phraseArc8Mode)));
          var fil = Math.max(0, Math.min(7, Math.trunc(s.fillEngineMode === undefined ? 4 : s.fillEngineMode)));
          var chg = Math.max(0, Math.min(3, Math.trunc(s.chugBuildLevel === undefined ? 2 : s.chugBuildLevel)));
          var flr = Math.max(0, Math.min(3, Math.trunc(s.flareStyle === undefined ? 0 : s.flareStyle)));
          var bits12 = arp | (arc << 3) | (fil << 5) | (chg << 8) | (flr << 10);
          return 20480 | (bits12 & 4095);
        }

        function decodeAx12(codeIn) {
          var w = Math.trunc(Number(codeIn) || 0);
          if (w < 20480 || w >= 24576) {
            throw new RangeError("dqf.guitar_arranger.decode: expected 12-bit AX1 word in [20480..24575], got " + String(codeIn));
          }
          var bits = w & 4095;
          var arp = bits & 7;
          var arc = (bits >>> 3) & 3;
          var fil = (bits >>> 5) & 7;
          var chg = (bits >>> 8) & 3;
          var flr = (bits >>> 10) & 3;
          return {
            code: w,
            verseArpMode: arp,
            verseArpName: VERSE_ARP_NAMES_8[arp],
            phraseArc8Mode: arc,
            phraseArcName: PHRASE_ARC_NAMES_4[arc],
            fillEngineMode: fil,
            fillEngineName: FILL_MODE_NAMES_8[fil],
            chugBuildLevel: chg,
            flareStyle: flr
          };
        }

        function packPatchHex(codeOrSpec) {
          var code16 = typeof codeOrSpec === "number" ? Math.trunc(codeOrSpec) : encodeAx12(codeOrSpec);
          decodeAx12(code16);
          var tag = crc16Ax1(code16);
          var u32 = (((code16 & 65535) << 16) | (tag & 65535)) >>> 0;
          return "AX1" + toHex8Upper(u32);
        }

        function unpackAndHealPatchHex(rawHex) {
          var clean = String(rawHex || "").trim().toUpperCase().replace(/^0X/, "");
          if (clean.indexOf("AX1") === 0) clean = clean.slice(3);
          if (!/^[0-9A-F]{8}$/.test(clean)) {
            throw new Error("AX1 patch expected AX1 + 8 hex digits");
          }
          var u32 = parseInt(clean, 16) >>> 0;
          var w0 = (u32 >>> 16) & 65535;
          var t0 = u32 & 65535;
          if (w0 >= 20480 && w0 < 24576 && crc16Ax1(w0) === t0) {
            var d0 = decodeAx12(w0);
            return { ok: true, valid: 1, healed: false, healedBit: -1, flippedBit: -1, code: w0, spec: d0, decoded: d0, hex: "AX1" + toHex8Upper(u32) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var mask = (1 << (31 - bit)) >>> 0;
            var cand = (u32 ^ mask) >>> 0;
            var cw = (cand >>> 16) & 65535;
            var ct = cand & 65535;
            if (cw >= 20480 && cw < 24576 && crc16Ax1(cw) === ct) {
              var dc = decodeAx12(cw);
              return { ok: true, valid: 1, healed: true, healedBit: bit, flippedBit: bit, code: cw, spec: dc, decoded: dc, hex: "AX1" + toHex8Upper(cand) };
            }
          }
          throw new Error("Unrecoverable multi-bit corruption in AX1 patch hex");
        }

        function resolveEffectiveVerseArpMode(arpSettingIn, genreIdIn, usePedalDrone, timeSigIn, optSeedU32) {
          var m = Math.trunc(Number(arpSettingIn) || 0);
          if (m >= 1 && m <= 7) return m;
          var gid = String(genreIdIn || "grunge_seattle");
          var ts = String(timeSigIn || "4_4");
          if (gid === "synth_outrun" || gid === "chip_arcade" || gid === "classic_l02") return 7;
          if (usePedalDrone) return 2;
          if (ts === "7_8" || ts === "5_4" || gid === "apc_duplex12" || gid === "grunge_odd7") return 6;
          var sU32 = optSeedU32 === undefined ? 0 : (Math.trunc(optSeedU32) >>> 0);
          if (sU32 > 0) {
            var h = prngOps.mixU32((sU32 ^ 19349663) >>> 0);
            if (gid === "punk_skate") {
              var punkPool = [4, 4, 1, 2];
              return punkPool[h % punkPool.length];
            }
            if (gid === "alt_indie90s" || gid === "modal_funk_jazz") {
              var altPool = [4, 5, 1, 2, 3];
              return altPool[h % altPool.length];
            }
            if (gid === "staind_baritone" || gid === "grunge_sludge") {
              var barPool = [2, 1, 4, 3, 5];
              return barPool[h % barPool.length];
            }
            var rockPool = [1, 4, 2, 3, 5, 4];
            return rockPool[h % rockPool.length];
          }
          if (gid === "alt_indie90s") return 5;
          if (gid === "punk_skate") return 4;
          if (gid === "dqf_orbital_ji") return 3;
          return 1;
        }

        // Builds polyphonic "let-ring" picked guitar string events across a clean/verse chord bar.
        // Returns [] when effective mode === 7 (caller falls back to 1-chord block sustain).
        function buildLetRingArpEvents(optsIn) {
          var o = optsIn || {};
          var vl = o.vlPad || { bassTenths: 1470, voiceTenths: [2205, 2940, 3675] };
          var durPulses = Math.max(1, Math.trunc(o.durPulses || 8));
          var pulseMs = Math.max(40, Math.trunc(o.pulseMs || 240));
          var padTailMs = Math.max(0, Math.trunc(o.padTailMs === undefined ? 70 : o.padTailMs));
          var tonicTenths = Math.max(320, Math.trunc(o.tonicTenths || 1470));
          var usePedalDrone = Boolean(o.usePedalDrone);
          var effMode = resolveEffectiveVerseArpMode(o.verseArpMode, o.genreId, usePedalDrone, o.timeSig, o.generatorSeedU32);
          if (effMode === 7) return [];

          // 4 physical guitar strings ordered low -> high: [Low Root, Inner 1, Inner 2, High String]
          // Lift unison/close chord tones strictly by exact 2:1 octaves (NEVER linear +80 tenths Hz offsets, CLASS-23)!
          var vt = Array.isArray(vl.voiceTenths) && vl.voiceTenths.length > 0 ? vl.voiceTenths : [2205, 2940, 3675];
          var s0 = Math.max(320, Math.trunc(vl.bassTenths || tonicTenths));
          var rawPool = [];
          for (var vi = 0; vi < vt.length; vi++) {
            var vCand = Math.trunc(vt[vi] || 0);
            if (vCand > 0) rawPool.push(vCand);
          }
          var fifthFromBass = Math.trunc((s0 * 3) / 2);
          if (!hasHarshSemitoneRub(fifthFromBass, [s0].concat(rawPool))) {
            rawPool.push(fifthFromBass);
          }
          rawPool.push(s0 * 2);
          var lifted = [];
          for (var li = 0; li < rawPool.length; li++) {
            var fc = rawPool[li];
            while (fc <= s0) fc *= 2;
            while (fc > 13200) fc = Math.trunc(fc / 2);
            if (fc > s0) lifted.push(fc);
          }
          lifted.sort(function (a, b) { return a - b; });
          var strCands = [s0];
          for (var si = 0; si < lifted.length && strCands.length < 4; si++) {
            var sc = lifted[si];
            var topSoFar = strCands[strCands.length - 1];
            while (sc <= topSoFar + Math.trunc(topSoFar / 14) && sc * 2 <= 13200) {
              sc *= 2;
            }
            if (sc > topSoFar + Math.trunc(topSoFar / 14) && !hasHarshSemitoneRub(sc, strCands)) {
              strCands.push(sc);
              strCands.sort(function (a, b) { return a - b; });
            }
          }
          var fillStep = 0;
          while (strCands.length < 4 && fillStep < 8) {
            var baseTone = strCands[fillStep % strCands.length];
            var lastTop = strCands[strCands.length - 1];
            var octCand = baseTone * 2;
            while (octCand <= lastTop + Math.trunc(lastTop / 14) && octCand * 2 <= 14080) {
              octCand *= 2;
            }
            if (octCand > lastTop && octCand <= 14080 && !hasHarshSemitoneRub(octCand, strCands)) {
              strCands.push(octCand);
            } else {
              var safeOct = s0 * 2;
              while (safeOct <= lastTop && safeOct * 2 <= 14080) safeOct *= 2;
              strCands.push(safeOct);
            }
            fillStep++;
          }
          var s1 = strCands[1];
          var s2 = strCands[2];
          var s3 = strCands[3];
          var allChordRef = [s0, s1, s2, s3].concat(vt);

          // Mode 2 (Open Pedal-Drone Shimmer): anchor top 2 strings on home key 3:2 & 2:1 ONLY when consonant with ALL active chord voices!
          if (effMode === 2 || usePedalDrone) {
            var homeFifth = tonicTenths * 3; // 3:2 in upper guitar register
            var homeOct = tonicTenths * 4;   // 4:1 high E/B open string shimmer
            while (homeFifth <= s1 + Math.trunc(s1 / 14)) homeFifth *= 2;
            while (homeFifth > s3 + 1200 && Math.trunc(homeFifth / 2) > s1) homeFifth = Math.trunc(homeFifth / 2);
            if (!hasHarshSemitoneRub(homeFifth, allChordRef)) {
              s2 = homeFifth;
              allChordRef = [s0, s1, s2, s3].concat(vt);
            }
            while (homeOct <= s2 + Math.trunc(s2 / 14)) homeOct *= 2;
            while (homeOct > 13200 && Math.trunc(homeOct / 2) > s2) homeOct = Math.trunc(homeOct / 2);
            if (!hasHarshSemitoneRub(homeOct, [s0, s1, s2].concat(vt))) {
              s3 = homeOct;
              allChordRef = [s0, s1, s2, s3].concat(vt);
            }
          }

          var strings4 = [s0, s1, s2, s3];

          // Bar-2 / Bar-6 subtle arpeggio top-string melody grace/lift when barIn8 is odd flare bar
          var barIn8 = Math.max(0, Math.trunc(o.barIn8 || 0)) & 7;
          if ((barIn8 === 1 || barIn8 === 5) && effMode !== 4) {
            var add9Cand = Math.trunc((s0 * 9) / 4);
            while (add9Cand <= s2 + Math.trunc(s2 / 14)) add9Cand *= 2;
            while (add9Cand > 13200 && Math.trunc(add9Cand / 2) > s2) add9Cand = Math.trunc(add9Cand / 2);
            if (!hasHarshSemitoneRub(add9Cand, [s0, s1, s2].concat(vt))) {
              strings4 = [s0, s1, s2, add9Cand];
            }
          }

          // Picking & Clean Chord-Strumming topologies (-1 = hold/breathe so previous strings keep ringing!)
          var PAT_CROSS_8   = [0, 1, 2, 3, 1, 3, 2, 1]; // Classic Come-As-You-Are / Plush cross-pick
          var PAT_DRONE_8   = [0, 2, 3, 2, 1, 3, 2, 3]; // Open top-string drone shimmer
          var PAT_PELL_8    = [0, 1, 2, 3, -1, 2, 1, -1]; // Rising 4-string roll + breathing hold
          var PAT_STRUM_A_8 = [0, -1, 1, 2, -1, 2, 0, 1]; // Classic "Down . Down-Up . Up-Down-Up" full clean chord strum
          var PAT_STRUM_B_8 = [0, -1, 1, -1, 0, 2, -1, 3]; // Spacious clean rock chord strum + Beat-3/4 syncopated lift
          var PAT_TRAVIS_8  = [0, 2, 1, 3, 0, 2, 1, 2]; // Inside-out alternating thumb fingerpick
          var PAT_AKSAK_8   = [0, 1, 3, 0, 2, 3, 1, 2]; // 3 + 3 + 2 odd-accent baritone grouping

          var pat = PAT_CROSS_8;
          if (effMode === 2) pat = PAT_DRONE_8;
          else if (effMode === 3) pat = PAT_PELL_8;
          else if (effMode === 4) pat = ((barIn8 & 1) === 1) ? PAT_STRUM_A_8 : PAT_STRUM_B_8;
          else if (effMode === 5) pat = PAT_TRAVIS_8;
          else if (effMode === 6) pat = PAT_AKSAK_8;

          var fastSkipOdd = Boolean(o.bpm && o.bpm > 250);
          var effChordTail = o.chordChangesNextBar ? 0 : padTailMs;
          var events = [];
          for (var p = 0; p < durPulses; p++) {
            if (fastSkipOdd && (p & 1) === 1) continue;
            var sIdx = pat[p % pat.length];
            if (sIdx < 0) continue;
            var isStrumChordMode = (effMode === 4);
            // Physical guitar string muting (CLASS-27): truncate sustain right before the SAME string/register group (nxtIdx === sIdx) is re-picked!
            // In Mode 4 clean chord strumming, Beat-1 full 4-string downstrum (sIdx=0) rings continuously across upper-string brushes (sIdx=1,2)!
            var nextSameStrP = durPulses;
            for (var np = p + 1; np < durPulses; np++) {
              if (fastSkipOdd && (np & 1) === 1) continue;
              var nxtIdx = pat[np % pat.length];
              if (nxtIdx === sIdx) {
                nextSameStrP = np;
                break;
              }
            }
            var isRePicked = (nextSameStrP < durPulses);
            var maxRingPulses = nextSameStrP - p;
            var holdPulses = maxRingPulses;
            // Q12 Dotted-8th + 16th Picked Arpeggio Bounce (18 + 6 Q12 units on odd flare/answer bars when <= 185 BPM):
            // Pulse 2 rings across as a Dotted-8th while Pulse 3 delays by off12=6 ("a" of Beat 2) with 0 cross-chord bleed!
            var allowDottedArp = Boolean(
              !fastSkipOdd &&
              (!o.bpm || o.bpm <= 185) &&
              durPulses >= 8 &&
              (barIn8 & 1) === 1 &&
              (effMode === 1 || effMode === 2 || effMode === 5)
            );
            var off12 = (allowDottedArp && (p === 3 || (p === 5 && durPulses >= 8 && nextSameStrP > p + 1))) ? 6 : 0;
            var offMs = off12 > 0 ? Math.trunc((off12 * pulseMs) / 12) : 0;
            var hold12 = Math.max(6, holdPulses * 12 - off12);
            var spanMs = Math.trunc((hold12 * pulseMs) / 12);
            var durMs = isRePicked
              ? Math.max(44, spanMs - 4)
              : (o.chordChangesNextBar ? Math.max(44, spanMs - 6) : (spanMs + effChordTail));
            if (o.chordChangesNextBar && (p * pulseMs + offMs + durMs) > durPulses * pulseMs) {
              durMs = Math.max(36, durPulses * pulseMs - p * pulseMs - offMs);
            }
            var isDownbeat = (p === 0);
            var isGroupAccent = (effMode === 6) ? (p === 0 || p === 3 || p === 6) : ((p & 1) === 0);
            var velQ10 = isDownbeat ? 950 : (off12 > 0 ? 785 : (isGroupAccent ? 850 : 755));
            var pan = isStrumChordMode ? ((p & 1) === 1 ? 1 : -1) : (sIdx === 0 ? 0 : ((sIdx & 1) === 1 ? -1 : 1));
            var isBellChime = Boolean(!isStrumChordMode && (barIn8 === 3 || barIn8 === 7) && p === durPulses - 1 && sIdx >= 2 && (effMode === 1 || effMode === 2 || effMode === 3 || effMode === 5));
            var outFreqT = isBellChime ? Math.min(14080, strings4[sIdx] * 2) : strings4[sIdx];
            var chordVoices = isStrumChordMode
              ? (sIdx === 0 ? [strings4[0], strings4[1], strings4[2], strings4[3]] : [strings4[1], strings4[2], strings4[3]])
              : [outFreqT];
            events.push({
              relPulse: p,
              off12: off12,
              hold12: hold12,
              stringIdx: sIdx,
              freqTenths: outFreqT,
              voicesTenths: chordVoices,
              holdPulses: holdPulses,
              durMs: durMs,
              velQ10: isBellChime ? 680 : velQ10,
              gainPct: isStrumChordMode ? (isDownbeat ? 39 : (sIdx === 0 ? 35 : 26)) : (isBellChime ? 23 : (isDownbeat ? 38 : (isGroupAccent ? 33 : 28))),
              pan: pan,
              damped: false,
              strumChord: isStrumChordMode,
              bellHarmonic: isBellChime,
              isUpstroke: off12 > 0 ? true : ((p & 1) === 1)
            });
          }
          return events;
        }

        // Applies an 8-Bar A - A' - A - B Guitarist Phrase Grammar & Ascending High-String Chug Riser
        // to a bar's riff notes and returns { notes, rhythmPlan } for both riff and rhythm guitar layers.
        function apply8BarGuitarPhraseArc(optsIn) {
          var o = optsIn || {};
          var srcNotes = Array.isArray(o.barNotes) ? o.barNotes : [];
          var barLen = Math.max(2, Math.trunc(o.barLen || 8));
          var barIn8 = Math.max(0, Math.trunc(o.barIn8 || 0)) & 7;
          var arcMode = Math.max(0, Math.min(3, Math.trunc(o.phraseArc8Mode === undefined ? 0 : o.phraseArc8Mode)));
          var chugLevel = Math.max(0, Math.min(3, Math.trunc(o.chugBuildLevel === undefined ? 2 : o.chugBuildLevel)));
          var flareStyle = Math.max(0, Math.min(3, Math.trunc(o.flareStyle === undefined ? 0 : o.flareStyle)));
          var isPreSectionTransition = Boolean(o.isSectionEndBar && o.leadsIntoLoud);
          var chStage = o.chordStage || { rootNum: 1, rootDen: 1, minor: true };
          var nextStage = o.nextChordStage || chStage;

          // Determine bar role across 8-bar guitarist grammar:
          //   "basic_a"  : Bars 1, 3, 5, 7 (barIn8 = 0, 2, 4, 6) -- locked low pocket
          //   "flare_ap" : Bars 2, 6 (barIn8 = 1, 5) -- Beats 3-4 guitar flare (sus hammer-on / double-stop / harmonic)
          //   "tie_b1"   : Bar 4 (barIn8 = 3) -- subtle mid-phrase dyad walkup stitching into Bar 5
          //   "riser_b2" : Bar 8 (barIn8 = 7) or final bar before loud Chorus/Bridge -- ascending low-to-high string-chug build!
          var role = "basic_a";
          if (arcMode === 3) {
            role = isPreSectionTransition ? "tie_b1" : "basic_a";
          } else if (arcMode === 1) {
            var b4 = barIn8 & 3;
            if (isPreSectionTransition || b4 === 3) role = "riser_b2";
            else if (b4 === 1) role = "flare_ap";
          } else if (arcMode === 2) {
            if (isPreSectionTransition || barIn8 === 7 || barIn8 === 6) role = "riser_b2";
            else if (barIn8 === 1 || barIn8 === 5) role = "flare_ap";
            else if (barIn8 === 3) role = "tie_b1";
          } else {
            if (isPreSectionTransition || barIn8 === 7) role = "riser_b2";
            else if (barIn8 === 1 || barIn8 === 5) role = "flare_ap";
            else if (barIn8 === 3) role = "tie_b1";
          }

          var notes = [];
          for (var i = 0; i < srcNotes.length; i++) {
            var n0 = srcNotes[i];
            var baseOct = n0.octaveMul || n0.octMul || 1;
            notes.push({
              relPulse: n0.relPulse,
              durPulses: n0.durPulses,
              ratio: [n0.ratio[0], n0.ratio[1]],
              octaveMul: baseOct,
              octMul: baseOct,
              accent: Boolean(n0.accent),
              role: n0.role || "pocket",
              gate: n0.gate !== undefined ? n0.gate : 0,
              palm: Boolean(n0.palm),
              lyricProsody: Boolean(n0.lyricProsody),
              anticipateNext: Boolean(n0.anticipateNext),
              transitionSlide: Boolean(n0.transitionSlide),
              graceFromRatio: n0.graceFromRatio ? [n0.graceFromRatio[0], n0.graceFromRatio[1]] : null,
              harmonyRatio: n0.harmonyRatio ? [n0.harmonyRatio[0], n0.harmonyRatio[1]] : null,
              chugRiserStep: -1
            });
          }

          // Chord reference pitches (in relative basis 1000) for CLASS-12/23 clash check
          // Note: palm === false notes resolve in HOME-KEY coordinates inside renderLeadTrackEvent,
          // whereas palm === true chugs transpose in parallel by chStage.root!
          var chRootNum = chStage.rootNum || 1;
          var chRootDen = chStage.rootDen || 1;
          function toHomeKeyRatio(relNum, relDen) {
            return foldOctaveRatio(relNum * chRootNum, relDen * chRootDen);
          }
          var thirdNum = chStage.minor ? 6 : 5;
          var thirdDen = chStage.minor ? 5 : 4;
          var refTriad = [1000, Math.trunc((1000 * thirdNum) / thirdDen), 1500];
          if (Array.isArray(chStage.intervals) && chStage.intervals.length > 0) {
            refTriad = [];
            for (var rti = 0; rti < chStage.intervals.length; rti++) {
              var ivF = foldOctaveRatio(chStage.intervals[rti][0], chStage.intervals[rti][1]);
              refTriad.push(Math.trunc((1000 * ivF[0]) / ivF[1]));
            }
          }

          if (role === "flare_ap" && notes.length > 0) {
            // Beats 3-4 Guitar Flare on last 1..2 notes of Bar 2 & Bar 6 (leaves Beats 1-2 locked!)
            var halfBar = Math.trunc(barLen / 2);
            var effFlare = flareStyle === 0 ? (((barIn8 === 5) ? 2 : 1)) : flareStyle;
            for (var fi = notes.length - 1; fi >= 0; fi--) {
              var fn = notes[fi];
              if (fn.relPulse < halfBar) break;
              if (effFlare === 1) {
                // Sus2 (9:8) or Sus4 (4:3) hammer-on snap into chord 3rd or 5th!
                var susCand = (barIn8 === 1) ? [9, 8] : [4, 3];
                var susF = Math.trunc((1000 * susCand[0]) / susCand[1]);
                var targetThird = hasHarshSemitoneRub(Math.trunc((1000 * thirdNum) / thirdDen), refTriad) ? [3, 2] : [thirdNum, thirdDen];
                if (!hasHarshSemitoneRub(susF, refTriad)) {
                  fn.graceFromRatio = toHomeKeyRatio(susCand[0], susCand[1]);
                  fn.ratio = toHomeKeyRatio(targetThird[0], targetThird[1]);
                  fn.palm = false;
                  fn.gate = 3;
                  fn.accent = true;
                  fn.role = "bar2_sus_flare";
                }
              } else if (effFlare === 2) {
                // Polyphonic Oblique Pedal-Bend Double-Stop (lower voice bends 8:9 -> 1:1 while upper 3:2 fifth holds steady!)
                var bend89Ok = !hasHarshSemitoneRub(Math.trunc((1000 * 8) / 9), refTriad);
                fn.graceFromRatio = bend89Ok ? toHomeKeyRatio(8, 9) : null;
                fn.ratio = toHomeKeyRatio(1, 1);
                fn.octaveMul = 2;
                fn.octMul = 2;
                fn.palm = false;
                fn.obliquePedalBend = bend89Ok;
                fn.accent = true;
                fn.role = "bar6_doublestop_flare";
              } else {
                // Artificial 3:1 / 4:1 Pinch-Harmonic Squeal on loud heavy flares; natural 3:2 12th-fret chime on clean bars!
                var harmRel = hasHarshSemitoneRub(1500, refTriad) ? [1, 1] : [3, 2];
                fn.ratio = toHomeKeyRatio(harmRel[0], harmRel[1]);
                fn.graceFromRatio = null;
                fn.octaveMul = 2;
                fn.octMul = 2;
                fn.palm = false;
                fn.pinchHarmonic = true;
                fn.durPulses = Math.max(1, Math.min(2, barLen - fn.relPulse));
                fn.accent = true;
                fn.role = "harmonic_chime_flare";
              }
              break;
            }
          } else if (role === "tie_b1" && notes.length > 0) {
            // Bar 4 Mid-Phrase Tie-In: walk final note smoothly 2nd/5th toward Bar 5 root in active chord's harmonic frame
            var lastTie = notes[notes.length - 1];
            var relTie = (nextStage.rootNum !== chStage.rootNum || nextStage.rootDen !== chStage.rootDen)
              ? [9, 8]
              : [3, 2];
            if (hasHarshSemitoneRub(Math.trunc((1000 * relTie[0]) / relTie[1]), refTriad)) {
              relTie = hasHarshSemitoneRub(1500, refTriad) ? [1, 1] : [3, 2];
            }
            lastTie.ratio = lastTie.palm ? relTie : toHomeKeyRatio(relTie[0], relTie[1]);
            lastTie.graceFromRatio = null;
            lastTie.octaveMul = 1;
            lastTie.octMul = 1;
            lastTie.accent = true;
            lastTie.role = "bar4_walkup_tie";
          } else if (role === "riser_b2" && chugLevel > 0) {
            // Bar 8 / Pre-Chorus Progressive Ascending Low-to-High String-Chug Riser!
            // Replaces the second half (or full bar when leading into a loud Chorus) with an ascending
            // low-E -> A-string 5th -> D-string 8va -> G-string 3rd/5th high chug climb!
            var startRiserP = isPreSectionTransition ? 0 : Math.trunc(barLen / 2);
            var kept = [];
            for (var ki = 0; ki < notes.length; ki++) {
              if (notes[ki].relPulse < startRiserP) {
                if (notes[ki].relPulse + notes[ki].durPulses > startRiserP) {
                  notes[ki].durPulses = Math.max(1, startRiserP - notes[ki].relPulse);
                }
                kept.push(notes[ki]);
              }
            }
            // 8-step ascending guitar string ladder (strictly consonant chord/pentatonic degrees!)
            var CLIMB_LADDER_8 = [
              { ratio: [1, 1], octMul: 1 },
              { ratio: [1, 1], octMul: 1 },
              { ratio: [3, 2], octMul: 1 },
              { ratio: [3, 2], octMul: 1 },
              { ratio: [1, 1], octMul: 2 },
              { ratio: [9, 8], octMul: 2 },
              { ratio: [thirdNum, thirdDen], octMul: 2 },
              { ratio: [3, 2], octMul: 2 }
            ];
            var spanP = Math.max(1, barLen - startRiserP);
            for (var rp = startRiserP; rp < barLen; rp++) {
              var stepIdx = Math.min(7, Math.trunc(((rp - startRiserP) * 8) / spanP));
              var rung = CLIMB_LADDER_8[stepIdx];
              var candF = Math.trunc((1000 * rung.ratio[0]) / rung.ratio[1]);
              var relRung = hasHarshSemitoneRub(candF, refTriad)
                ? (hasHarshSemitoneRub(1500, refTriad) ? [1, 1] : [3, 2])
                : [rung.ratio[0], rung.ratio[1]];
              var isStepPalm = (stepIdx <= 4);
              var useRatio = isStepPalm ? relRung : toHomeKeyRatio(relRung[0], relRung[1]);
              kept.push({
                relPulse: rp,
                durPulses: 1,
                ratio: useRatio,
                octaveMul: rung.octMul,
                octMul: rung.octMul,
                palm: isStepPalm,
                gate: stepIdx >= 6 ? 2 : 0,
                accent: stepIdx >= 4 || (rp & 1) === 0,
                role: stepIdx >= 6 ? "octave_pop" : "fill",
                lyricProsody: false,
                anticipateNext: false,
                transitionSlide: false,
                graceFromRatio: null,
                harmonyRatio: null,
                chugRiserStep: stepIdx
              });
            }
            notes = kept;
          }

          // Build companion rhythm-guitar chug-riser plan for renderPowerAndChugLayer
          var chugSteps = [];
          if (role === "riser_b2" && chugLevel > 0) {
            for (var cp = 0; cp < barLen; cp++) {
              var cProg = Math.min(7, Math.trunc((cp * 8) / barLen));
              // Stage 0..2: low root palm chug; 3..4: 5th dyad palm/crunch; 5..6: octave tube half-open; 7: upper wall_fuzz launch!
              var waveStage = cProg <= 2 ? "palm" : (cProg <= 4 ? "palm_high" : (cProg <= 6 ? "half_open" : "open_launch"));
              if (chugLevel === 1 && waveStage === "open_launch") waveStage = "half_open";
              chugSteps.push({
                relPulse: cp,
                stageIdx: cProg,
                waveStage: waveStage,
                gainBoostPct: 100 + cProg * (chugLevel >= 3 ? 6 : 4)
              });
            }
          }

          return {
            barRole: role,
            notes: notes,
            chugRiserSteps: chugSteps
          };
        }

        // Resolves 0..7 DQF Fill Mode across a song's narrative arc when fillSetting === -1 ("auto")
        function resolveSectionFillMode8(fillSettingIn, secIdxIn, totalSecsIn, leadsIntoLoud, fallbackGxMode) {
          var fs = Math.trunc(Number(fillSettingIn));
          if (!isNaN(fs) && fs >= 0 && fs <= 7) return fs;
          var sIdx = Math.max(0, Math.trunc(secIdxIn || 0));
          var tot = Math.max(1, Math.trunc(totalSecsIn || 4));
          // Narrative 8-fill escalation across song sections:
          // Early Verse -> Pre-Chorus: Mode 4 (Climbing 8th Snare+FloorTom+String-Chug Build) or Mode 0 (Stop-Time Toms)
          // Pre-Chorus -> Chorus 1:    Mode 5 (Karplus Pick-Scrape + Stereo Flam Choke) or Mode 1 (Psi_d Reverse Swell)
          // Chorus 1 -> Verse 2:       Mode 6 (Linear Grohl/Bonham Triplet Crossover)
          // Pre-Chorus 2 -> Chorus 2:  Mode 2 (AMMANN 3:2 Metric Cross-Shear Stabs) or Mode 4
          // Bridge / Final Climax:     Mode 7 (Cabinet-Feedback H2/H3 Bloom) or Mode 3 (L01 Accelerando + Slide)
          if (sIdx + 2 >= tot && leadsIntoLoud) return 7;
          if (leadsIntoLoud) {
            var loudCycle = [4, 5, 1, 3];
            return loudCycle[(sIdx + Math.max(0, Math.trunc(fallbackGxMode || 0))) & 3];
          }
          var midCycle = [0, 6, 2, 4];
          return midCycle[sIdx & 3];
        }

        // Fill Mode 4: 8th-Note Snare + Floor-Tom + Climbing String-Chug Build Schedule
        function buildClimbingBuildDrumHits(barPulses, dScalePct) {
          var len = Math.max(2, Math.trunc(barPulses || 8));
          var sc = Math.max(40, Math.min(140, Math.trunc(dScalePct || 100)));
          var startP = len >= 8 ? Math.trunc(len / 2) : Math.max(0, len - 4);
          var span = Math.max(1, len - startP);
          var hits = [];
          for (var p = startP; p < len; p++) {
            var idx = p - startP;
            var velBase = 48 + Math.trunc((idx * 28) / span);
            var isFinal = (p === len - 1);
            hits.push({
              relPulse: p,
              subOffsetDiv: 0,
              voices: isFinal ? ["kick", "snare", "tom_lo", "hat_o"] : ["kick", "snare", "tom_lo"],
              velPct: Math.trunc((velBase * sc) / 100)
            });
            if (idx >= span - 2) {
              // Add 16th-note snare double-stroke on final 2 pulses before Beat-1 Crash!
              hits.push({
                relPulse: p,
                subOffsetDiv: 2,
                voices: ["ghost"],
                velPct: Math.trunc(((velBase - 8) * sc) / 100)
              });
            }
          }
          return hits;
        }

        // Fill Mode 6: True Quarter-Beat Linear Grohl / Bonham 8th-Note Triplet Crossover (6 Spacious Hand-Hand-Foot Hits Across Beats 3 & 4)
        function buildLinearCrossoverDrumHits(barPulses, dScalePct) {
          var len = Math.max(2, Math.trunc(barPulses || 8));
          var sc = Math.max(40, Math.min(140, Math.trunc(dScalePct || 100)));
          var startP = Math.max(0, len - 4);
          // 6 quarter-beat triplet slots across 4 eighth-pulses (3 hits per 2 pulses): TomHi -> TomMid -> Kick | Snare -> TomLo -> Snare!
          var PATTERN_6 = [
            { v: "tom_hi", vel: 60 }, { v: "tom_mid", vel: 58 }, { v: "kick",  vel: 66 },
            { v: "snare",  vel: 68 }, { v: "tom_lo",  vel: 66 }, { v: "snare", vel: 74 }
          ];
          var hits = [];
          var pSpan = len - startP;
          var nGroups = pSpan >= 4 ? 2 : 1;
          for (var g = 0; g < nGroups; g++) {
            var baseP = startP + g * 2;
            for (var sub = 0; sub < 3; sub++) {
              var pat = PATTERN_6[g * 3 + sub];
              // Offset in thirds of a 2-pulse quarter beat: (0, 2/3, 4/3 pulses) -> exact 8th-note triplets!
              var numPulses3 = sub * 2;
              hits.push({
                relPulse: baseP + Math.trunc(numPulses3 / 3),
                tripletNumer: numPulses3 % 3,
                voices: [pat.v],
                velPct: Math.trunc((pat.vel * sc) / 100)
              });
            }
          }
          return hits;
        }

        // Fill Mode 5: Zero-Float Karplus Bridge Pick-Scrape Chirp (4x -> 1x Wound-String Scrape)
        function synthPickScrapeInt24(durationMsIn, gainBpsIn) {
          var durMs = Math.max(120, Math.min(1600, Math.trunc(durationMsIn || 360)));
          var gainBps = Math.max(500, Math.min(10000, Math.trunc(gainBpsIn || 7200)));
          var totalSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(totalSamples);
          var pcmR = new Int32Array(totalSamples);
          // Karplus wound-string comb ring buffer (chirps from high bridge 2200 Hz down to low neck 260 Hz!)
          var ring = new Int32Array(256);
          var wPtr = 0;
          var seedU32 = 2463534242;
          var bpState = 0, lpState = 0;
          var dcAccL = 0, dcAccR = 0;
          var peak = 0;
          var peakScale = Math.trunc((INT24_MAX * gainBps) / 14500);

          for (var i = 0; i < totalSamples; i++) {
            var progQ10 = Math.trunc((i * 1024) / totalSamples);
            // Delay length sweeps 22 samples (~2180 Hz bridge winding) -> 184 samples (~260 Hz low E winding)
            var dlyLen = 22 + Math.trunc((162 * progQ10) / 1024);
            // Wound-string pick-edge click impulses (~38..18 Hz decelerating rasp)
            var raspPeriod = 900 + Math.trunc((1100 * progQ10) / 1024);
            var isWindingTick = (i % raspPeriod) < 42;
            seedU32 = prngOps.mixU32((seedU32 + 2654435769 + i) >>> 0);
            var nzQ10 = ((seedU32 & 2047) - 1024);
            var excQ10 = isWindingTick ? nzQ10 : (nzQ10 >> 3);

            var rPtr = (wPtr - dlyLen + 256) & 255;
            var fb = ring[rPtr];
            lpState = Math.trunc((lpState * 420 + fb * 604) / 1024);
            var nextComb = Math.max(-2048, Math.min(2048, excQ10 + Math.trunc((lpState * 870) / 1024)));
            ring[wPtr] = nextComb;
            wPtr = (wPtr + 1) & 255;

            // Asymmetric 39k cold-clipper tube bite + sweeping resonant peak
            bpState = Math.trunc((bpState * 560 + nextComb * 464) / 1024);
            var asym = bpState + 84;
            var satQ10 = Math.trunc((asym * 1680) / (920 + Math.abs(asym))) - 72;

            // Click-free 64-frame onset ramp and 128-frame choke cutoff
            var atk10 = i < 64 ? Math.trunc((i * 1024) / 64) : 1024;
            var tail10 = (totalSamples - 1 - i) < 128 ? Math.trunc(((totalSamples - 1 - i) * 1024) / 128) : 1024;
            var env10 = (atk10 * tail10) >> 10;
            // Stereo pan sweep L -> R across the pick scrape!
            var panR10 = 320 + Math.trunc((460 * progQ10) / 1024);
            var panL10 = 1100 - Math.trunc((460 * progQ10) / 1024);

            var sigL10 = (((satQ10 * env10) >> 10) * panL10) >> 10;
            var sigR10 = (((satQ10 * env10) >> 10) * panR10) >> 10;
            var dcL = stepDcBlockQ18(sigL10, dcAccL);
            var dcR = stepDcBlockQ18(sigR10, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var outL = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcL[0] * peakScale) / 1024)));
            var outR = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcR[0] * peakScale) / 1024)));
            pcmL[i] = outL;
            pcmR[i] = outR;
            var m = Math.max(Math.abs(outL), Math.abs(outR));
            if (m > peak) peak = m;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak, sampleRate: SAMPLE_RATE };
        }

        // Fill Mode 7: Controlled 4x12 Cabinet-Feedback Harmonic Bloom (Q20 Overtone Swell: 1:1 -> 2:1 & 3:2)
        function synthFeedbackBloomInt24(freqTenthsIn, durationMsIn, gainBpsIn) {
          var fTenths = Math.max(550, Math.min(8800, Math.trunc(freqTenthsIn || 1470)));
          var durMs = Math.max(160, Math.min(2400, Math.trunc(durationMsIn || 480)));
          var gainBps = Math.max(500, Math.min(10000, Math.trunc(gainBpsIn || 7000)));
          var totalSamples = Math.max(256, Math.trunc((SAMPLE_RATE * durMs) / 1000));
          var pcmL = new Int32Array(totalSamples);
          var pcmR = new Int32Array(totalSamples);

          // Phase increments in 16384-circle steps * 1024 sub-precision
          var inc1Q10 = Math.max(16, Math.trunc((fTenths * 16384 * 1024) / (SAMPLE_RATE * 10)));
          var inc2Q10 = inc1Q10 * 2;                     // 2:1 octave feedback whistle
          var inc3Q10 = Math.trunc((inc1Q10 * 3) / 2);   // 3:2 12th-fret fifth feedback bloom
          var ph1Q10 = 0, ph2Q10 = 0, ph3Q10 = 0;

          // CLASS-02 guard: Q20 (1,048,576) envelope state so long > 250 ms feedback blooms never truncate!
          var bloomQ20 = 0;
          var targetQ20 = 1048576;
          var riseStepQ20 = Math.max(4, Math.trunc(targetQ20 / Math.max(64, Math.trunc((totalSamples * 72) / 100))));
          var cabLpL = 0, cabLpR = 0;
          var dcAccL = 0, dcAccR = 0;
          var peak = 0;
          var peakScale = Math.trunc((INT24_MAX * gainBps) / 15000);

          for (var i = 0; i < totalSamples; i++) {
            if (bloomQ20 < targetQ20) {
              bloomQ20 = Math.min(targetQ20, bloomQ20 + riseStepQ20);
            }
            var bloom10 = bloomQ20 >> 10; // 0..1024 smooth Q10 rise derived from Q20 accumulator
            var fund10 = 1024 - Math.trunc((bloom10 * 640) / 1024);

            // Subtle 5.5 Hz Pell vibrato once bloom crosses 35%
            var vibStep = (i >>> 7) & 255;
            var vibMod = bloom10 > 360 ? Math.trunc((inc2Q10 * sin256(vibStep)) / 92000) : 0;

            ph1Q10 = (ph1Q10 + inc1Q10) & 16777215;
            ph2Q10 = (ph2Q10 + inc2Q10 + vibMod) & 16777215;
            ph3Q10 = (ph3Q10 + inc3Q10 - vibMod) & 16777215;

            var s1 = sin16384((ph1Q10 >>> 10) & 16383);
            var s2 = sin16384((ph2Q10 >>> 10) & 16383);
            var s3 = sin16384((ph3Q10 >>> 10) & 16383);
            var s2R = sin16384(((ph2Q10 >>> 10) + 1800) & 16383);

            // Crossfade dry tube fundamental into singing H2 + H3 cabinet feedback overtone!
            var rawL = ((s1 * fund10) >> 10) + (((s2 * 640 + s3 * 420) >> 10) * bloom10 >> 10);
            var rawR = ((s1 * fund10) >> 10) + (((s2R * 640 + s3 * 420) >> 10) * bloom10 >> 10);

            // Warm soft tube compression + 4x12 speaker cone low-pass (alpha = 360 / 1024)
            var tubeL = Math.trunc((rawL * 1560) / (960 + Math.abs(rawL)));
            var tubeR = Math.trunc((rawR * 1560) / (960 + Math.abs(rawR)));
            cabLpL += ((tubeL - cabLpL) * 360) >> 10;
            cabLpR += ((tubeR - cabLpR) * 360) >> 10;

            var atk10 = i < 64 ? Math.trunc((i * 1024) / 64) : 1024;
            var tail10 = (totalSamples - 1 - i) < 96 ? Math.trunc(((totalSamples - 1 - i) * 1024) / 96) : 1024;
            var env10 = (atk10 * tail10) >> 10;

            var envL = (cabLpL * env10) >> 10;
            var envR = (cabLpR * env10) >> 10;
            var dcL = stepDcBlockQ18(envL, dcAccL);
            var dcR = stepDcBlockQ18(envR, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];

            var outL = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcL[0] * peakScale) / 1024)));
            var outR = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcR[0] * peakScale) / 1024)));
            pcmL[i] = outL;
            pcmR[i] = outR;
            var m = Math.max(Math.abs(outL), Math.abs(outR));
            if (m > peak) peak = m;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak, sampleRate: SAMPLE_RATE };
        }

        // Percussive 4-String Staggered Fret-Hand Dead-String "Chuck / Scratch" (minute2-35326 / guitarsoundcheck-17433):
        // Left-hand fingers damp all strings across the frets while pick rakes 4 inharmonic wound/plain clicks (0, +7, +14, +20 ms) + 275 Hz body knock!
        function synthFretChuckInt24(isElectricIn, gainBpsIn) {
          var isElec = Boolean(isElectricIn);
          var totalSamples = Math.trunc((SAMPLE_RATE * 54) / 1000);
          var pcmL = new Int32Array(totalSamples);
          var pcmR = new Int32Array(totalSamples);
          var gainBps = Math.max(1000, Math.min(10000, Math.trunc(gainBpsIn || 7400)));
          var peakScale = Math.trunc((INT24_MAX * gainBps) / 12800);
          var hitOffsets = [16, 352, 688, 992];
          var rng = 198491317;
          var envStr14 = 0, envWood14 = 16384;
          var prevN = 0, bp1 = 0, lp1 = 0, woodPh = 0, dcAccL = 0, dcAccR = 0, peak = 0;
          var haasRing = new Int32Array(16);

          for (var i = 0; i < totalSamples; i++) {
            for (var h = 0; h < 4; h++) {
              if (i === hitOffsets[h]) {
                envStr14 = 16384 - h * 1500;
              }
            }
            rng = (rng + 2654435769) >>> 0;
            var mixed = prngOps.mixU32(rng);
            var wQ10 = (mixed & 2047) - 1024;
            var hpQ10 = wQ10 - prevN;
            prevN = wQ10;
            var fCut = isElec ? 310 : 390;
            var highSvf = hpQ10 - lp1 - ((420 * bp1) >> 10);
            bp1 = Math.max(-1536, Math.min(1536, bp1 + ((fCut * highSvf) >> 10)));
            lp1 = Math.max(-1536, Math.min(1536, lp1 + ((fCut * bp1) >> 10)));

            woodPh = (woodPh + Math.trunc(((isElec ? 268 : 214) * 16384) / SAMPLE_RATE)) & 16383;
            var woodThump = (sin16384(woodPh) * (envWood14 >> 4)) >> 10;
            var scratch = (bp1 * (envStr14 >> 4)) >> 10;
            var rawM = ((scratch * (isElec ? 740 : 820) + woodThump * (isElec ? 340 : 440)) >> 10);
            if (isElec) {
              rawM = Math.trunc((rawM * 1480) / (960 + Math.abs(rawM)));
            }
            var atk10 = i < 16 ? Math.trunc((i * 1024) / 16) : 1024;
            var tail10 = (totalSamples - 1 - i) < 96 ? Math.trunc(((totalSamples - 1 - i) * 1024) / 96) : 1024;
            var env10 = (atk10 * tail10) >> 10;
            var sigL = (rawM * env10) >> 10;
            haasRing[i & 15] = sigL;
            var sigR = ((sigL * 780) >> 10) + ((haasRing[(i - 9) & 15] * 244) >> 10);
            var dcL = stepDcBlockQ18(sigL, dcAccL);
            var dcR = stepDcBlockQ18(sigR, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];
            var outL = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcL[0] * peakScale) / 1024)));
            var outR = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcR[0] * peakScale) / 1024)));
            pcmL[i] = outL;
            pcmR[i] = outR;
            var m = Math.max(Math.abs(outL), Math.abs(outR));
            if (m > peak) peak = m;
            envStr14 = (envStr14 * 15820) >> 14;
            envWood14 = (envWood14 * 16060) >> 14;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak, sampleRate: SAMPLE_RATE };
        }

        // Natural 12th/5th-Fret Octave Nodal Bell Harmonic (pure 1:1 + 2:1 nodal ring, 0 3:2 cross-relation rub, Q20 long tail CLASS-02):
        function synthBellHarmonicInt24(freqTenthsIn, durMsIn, gainBpsIn) {
          var fTenths = Math.max(550, Math.min(24000, Math.trunc(freqTenthsIn || 2940)));
          var durMs = Math.max(180, Math.min(2600, Math.trunc(durMsIn || 680)));
          var totalSamples = Math.trunc((SAMPLE_RATE * durMs) / 1000);
          var pcmL = new Int32Array(totalSamples);
          var pcmR = new Int32Array(totalSamples);
          var gainBps = Math.max(1000, Math.min(10000, Math.trunc(gainBpsIn || 7200)));
          var peakScale = Math.trunc((INT24_MAX * gainBps) / 15200);
          var inc1 = Math.max(8, Math.trunc((fTenths * 16777216) / (SAMPLE_RATE * 10)));
          var inc2 = Math.min(6000000, inc1 * 2);
          var ph1 = 0, ph2 = 4096;
          var envMain20 = 1048576, envOvertone20 = 1048576;
          var tauMain = Math.max(4800, Math.trunc((totalSamples * 58) / 100));
          var tauOver = Math.max(2400, Math.trunc((totalSamples * 28) / 100));
          var haasRing = new Int32Array(32);
          var dcAccL = 0, dcAccR = 0, peak = 0;

          for (var i = 0; i < totalSamples; i++) {
            ph1 = (ph1 + inc1) & 16777215;
            ph2 = (ph2 + inc2) & 16777215;
            var s1 = sin16384((ph1 >>> 10) & 16383);
            var s2 = sin16384((ph2 >>> 10) & 16383);
            var eMain10 = envMain20 >> 10;
            var eOver10 = envOvertone20 >> 10;
            var bell = (((s1 * 810) >> 10) * eMain10 + ((s2 * 260) >> 10) * eOver10) >> 10;
            var atk10 = i < 144 ? Math.trunc((i * 1024) / 144) : 1024;
            var end10 = (totalSamples - 1 - i) < 256 ? Math.trunc(((totalSamples - 1 - i) * 1024) / 256) : 1024;
            var win10 = (atk10 * end10) >> 10;
            var sigL = (bell * win10) >> 10;
            haasRing[i & 31] = sigL;
            var sigR = ((sigL * 810) >> 10) + ((haasRing[(i - 23) & 31] * 260) >> 10);
            var dcL = stepDcBlockQ18(sigL, dcAccL);
            var dcR = stepDcBlockQ18(sigR, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];
            var outL = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcL[0] * peakScale) / 1024)));
            var outR = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcR[0] * peakScale) / 1024)));
            pcmL[i] = outL;
            pcmR[i] = outR;
            var m = Math.max(Math.abs(outL), Math.abs(outR));
            if (m > peak) peak = m;
            if (envMain20 > 0) envMain20 -= Math.max(1, Math.trunc(envMain20 / tauMain));
            if (envOvertone20 > 0) envOvertone20 -= Math.max(1, Math.trunc(envOvertone20 / tauOver));
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak, sampleRate: SAMPLE_RATE };
        }

        // Parabolic 680 ms Volume-Pedal Stereo Ambient Guitar Swell (0 pick click, 2443 bps prime allpass shimmer):
        function synthAmbientVolumeSwellInt24(voicesTenthsIn, durMsIn, gainBpsIn) {
          var rawV = Array.isArray(voicesTenthsIn) && voicesTenthsIn.length > 0 ? voicesTenthsIn : [1470, 2205, 2940];
          var nV = Math.min(4, rawV.length);
          var durMs = Math.max(360, Math.min(3600, Math.trunc(durMsIn || 1100)));
          var totalSamples = Math.trunc((SAMPLE_RATE * durMs) / 1000);
          var crestIdx = Math.max(2400, Math.trunc((totalSamples * 58) / 100));
          var pcmL = new Int32Array(totalSamples);
          var pcmR = new Int32Array(totalSamples);
          var gainBps = Math.max(1000, Math.min(10000, Math.trunc(gainBpsIn || 7000)));
          var peakScale = Math.trunc((INT24_MAX * gainBps) / 15600);
          var incs = new Int32Array(nV);
          var phs = new Int32Array(nV);
          for (var v = 0; v < nV; v++) {
            var ft = Math.max(450, Math.min(18000, Math.trunc(rawV[v] || 1470)));
            incs[v] = Math.max(8, Math.trunc((ft * 16777216) / (SAMPLE_RATE * 10)));
            phs[v] = (v * 3917) & 16777215;
          }
          var apL = new Int32Array(149);
          var apR = new Int32Array(263);
          var pL = 0, pR = 0;
          var tailEnv20 = 1048576;
          var tailTau = Math.max(4800, Math.trunc(((totalSamples - crestIdx) * 68) / 100));
          var lpL = 0, lpR = 0, dcAccL = 0, dcAccR = 0, lfoPh = 0, peak = 0;

          for (var i = 0; i < totalSamples; i++) {
            lfoPh = (lfoPh + 29) & 16777215;
            var vibShift = sin16384((lfoPh >>> 10) & 16383) >> 4;
            var sumL = 0, sumR = 0;
            for (var k = 0; k < nV; k++) {
              var incK = incs[k] + ((k & 1) === 0 ? vibShift : -vibShift);
              phs[k] = (phs[k] + incK) & 16777215;
              var p14 = (phs[k] >>> 10) & 16383;
              var h1 = sin16384(p14);
              var h2 = sin16384((p14 * 2) & 16383);
              // Suppress 3x harmonic on non-root voices (3 * 5:4 = 15:8 Maj7 -> 112c semitone rub against root!)
              // and apply gentle per-voice tube warmth BEFORE summing voices (0 multi-voice intermodulation difference tones!)
              var rawTone = k === 0
                ? ((h1 * 720 + h2 * 224 + sin16384((p14 * 3) & 16383) * 80) >> 10)
                : ((h1 * 790 + h2 * 234) >> 10);
              var tone = Math.trunc((rawTone * 1240) / (980 + Math.abs(rawTone)));
              if ((k & 1) === 0) { sumL += tone; sumR += (tone * 720) >> 10; }
              else { sumR += tone; sumL += (tone * 720) >> 10; }
            }
            var satL = Math.trunc(sumL / nV);
            var satR = Math.trunc(sumR / nV);

            var swell10 = 1024;
            if (i <= crestIdx) {
              var lin10 = Math.trunc((i * 1024) / crestIdx);
              swell10 = (lin10 * lin10) >> 10;
            } else {
              tailEnv20 = Math.max(0, tailEnv20 - Math.max(1, Math.trunc(tailEnv20 / tailTau)));
              swell10 = tailEnv20 >> 10;
            }
            var end10 = (totalSamples - 1 - i) < 320 ? Math.trunc(((totalSamples - 1 - i) * 1024) / 320) : 1024;
            var env10 = (swell10 * end10) >> 10;
            var inSL = (satL * env10) >> 10;
            var inSR = (satR * env10) >> 10;

            var dL = apL[pL];
            var vL = Math.max(-16384, Math.min(16384, inSL + ((dL * 560) >> 10)));
            apL[pL] = vL;
            pL++; if (pL === 149) pL = 0;
            var diffL = dL - ((vL * 560) >> 10);

            var dR = apR[pR];
            var vR = Math.max(-16384, Math.min(16384, inSR + ((dR * 560) >> 10)));
            apR[pR] = vR;
            pR++; if (pR === 263) pR = 0;
            var diffR = dR - ((vR * 560) >> 10);

            lpL += ((diffL - lpL) * 420) >> 10;
            lpR += ((diffR - lpR) * 420) >> 10;
            var mixL = ((inSL * 660 + lpL * 480) >> 10);
            var mixR = ((inSR * 660 + lpR * 480) >> 10);
            var dcL = stepDcBlockQ18(mixL, dcAccL);
            var dcR = stepDcBlockQ18(mixR, dcAccR);
            dcAccL = dcL[1];
            dcAccR = dcR[1];
            var outL = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcL[0] * peakScale) / 1024)));
            var outR = i === 0 ? 0 : Math.max(-INT24_MAX, Math.min(INT24_MAX, Math.trunc((dcR[0] * peakScale) / 1024)));
            pcmL[i] = outL;
            pcmR[i] = outR;
            var m = Math.max(Math.abs(outL), Math.abs(outR));
            if (m > peak) peak = m;
          }
          return { pcmL: pcmL, pcmR: pcmR, peak: peak, sampleRate: SAMPLE_RATE };
        }

        return {
          kind: "codec",
          encode: encodeAx12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeAx12(codeOrHex);
          },
          ops: {
            VERSE_ARP_NAMES_8: VERSE_ARP_NAMES_8,
            PHRASE_ARC_NAMES_4: PHRASE_ARC_NAMES_4,
            FILL_MODE_NAMES_8: FILL_MODE_NAMES_8,
            ARRANGER_PRESETS_6: ARRANGER_PRESETS_6,
            encodeAx12: encodeAx12,
            decodeAx12: decodeAx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            resolveEffectiveVerseArpMode: resolveEffectiveVerseArpMode,
            buildLetRingArpEvents: buildLetRingArpEvents,
            apply8BarGuitarPhraseArc: apply8BarGuitarPhraseArc,
            resolveSectionFillMode8: resolveSectionFillMode8,
            buildClimbingBuildDrumHits: buildClimbingBuildDrumHits,
            buildLinearCrossoverDrumHits: buildLinearCrossoverDrumHits,
            synthPickScrapeInt24: synthPickScrapeInt24,
            synthFeedbackBloomInt24: synthFeedbackBloomInt24,
            synthFretChuckInt24: synthFretChuckInt24,
            synthBellHarmonicInt24: synthBellHarmonicInt24,
            synthAmbientVolumeSwellInt24: synthAmbientVolumeSwellInt24,
            hasHarshSemitoneRub: hasHarshSemitoneRub
          },
          verify: function () {
            // 1. Exhaustive 4,096-state bijection across [20480..24575]
            var total = 0;
            for (var c = 20480; c < 24576; c++) {
              var dec = decodeAx12(c);
              var re = encodeAx12(dec);
              if (re !== c) {
                return { ok: false, reason: "AX1 bijection mismatch at " + c + " -> " + re };
              }
              total++;
            }
            if (total !== 4096) return { ok: false, reason: "Expected 4096 AX1 states" };

            // 2. Exhaustive 32/32 single-bit flip self-healing on AX1 patch hex (MSB-first 0..31)
            var defHex = packPatchHex(ARRANGER_PRESETS_6.seattle_verse_let_ring);
            var rawU32 = parseInt(defHex.slice(3), 16) >>> 0;
            for (var b = 0; b < 32; b++) {
              var corHex = "AX1" + toHex8Upper((rawU32 ^ ((1 << (31 - b)) >>> 0)) >>> 0);
              var healed = unpackAndHealPatchHex(corHex);
              if (!healed.healed || healed.healedBit !== b || healed.hex !== defHex) {
                return { ok: false, reason: "AX1 1-bit heal failed at bit " + b };
              }
            }

            // 3. Let-ring polyphonic duration overlap + CLASS-12 pedal-drone clash filter check
            var clashChord = { bassTenths: 1568, voiceTenths: [2352, 3136, 3920] }; // bII / bVI rub test against 1470 tonic!
            for (var m = 1; m <= 6; m++) {
              var evs = buildLetRingArpEvents({
                vlPad: clashChord,
                durPulses: 8,
                pulseMs: 240,
                padTailMs: 70,
                tonicTenths: 1470,
                verseArpMode: m,
                usePedalDrone: (m === 2)
              });
              if (evs.length < 4) return { ok: false, reason: "Empty let-ring arp at mode " + m };
              if (m !== 4 && evs[0].durMs < 460) {
                return { ok: false, reason: "Let-ring string 0 did not sustain across >= 2 pulses at mode " + m };
              }
              // Verify zero same-string re-pluck overlap (prevents 14 ms pick-chirp phase-swell beating!)
              var strEndMs = [-1, -1, -1, -1];
              for (var si = 0; si < evs.length; si++) {
                var eNow = evs[si];
                var startMs = eNow.relPulse * 240;
                if (!eNow.damped && strEndMs[eNow.stringIdx] > startMs) {
                  return { ok: false, reason: "Same-string re-pluck overlap on string " + eNow.stringIdx + " at mode " + m };
                }
                strEndMs[eNow.stringIdx] = startMs + eNow.durMs;
              }
                if (m === 2) {
                var refAll = [clashChord.bassTenths].concat(clashChord.voiceTenths);
                for (var ei = 0; ei < evs.length; ei++) {
                  if (hasHarshSemitoneRub(evs[ei].freqTenths, refAll)) {
                    return { ok: false, reason: "CLASS-12 pedal-drone rub leaked in let-ring arp mode 2" };
                  }
                }
              }
            }

            // 3B. CLASS-23 Zero-Linear-Detune & Cross-Chord Trim Regression Lock (139 Hz IV5 duplicate/unison voice-led regression: 0 100.6/193.3 Hz phantom strings!)
            var dupChords = [
              { bassTenths: 926, voiceTenths: [926, 1390, 1853] },
              { bassTenths: 926, voiceTenths: [1853, 1853, 2780] },
              { bassTenths: 868, voiceTenths: [1737, 2085, 2606] } // iii minor (5:4 + 6:5 = 3:2) add9 guard!
            ];
            for (var dci = 0; dci < dupChords.length; dci++) {
              var dcVl = dupChords[dci];
              var dcRef = [dcVl.bassTenths].concat(dcVl.voiceTenths);
              for (var dm = 1; dm <= 6; dm++) {
                for (var db8 = 0; db8 <= 1; db8++) {
                  var dEvs = buildLetRingArpEvents({
                    vlPad: dcVl, durPulses: 7, pulseMs: 254, padTailMs: 120,
                    tonicTenths: 1390, verseArpMode: dm, usePedalDrone: (dm === 2),
                    barIn8: db8, chordChangesNextBar: true
                  });
                  for (var dei = 0; dei < dEvs.length; dei++) {
                    if (hasHarshSemitoneRub(dEvs[dei].freqTenths, dcRef)) {
                      return { ok: false, reason: "CLASS-23 linear-offset or add9/drone clash (" + dEvs[dei].freqTenths + ") at chord " + dci + " mode " + dm };
                    }
                    var vChk = Array.isArray(dEvs[dei].voicesTenths) ? dEvs[dei].voicesTenths : [dEvs[dei].freqTenths];
                    if (dm === 4 && vChk.length < 3) {
                      return { ok: false, reason: "CLASS-25 Mode 4 clean chord strum must emit >= 3 chord voices" };
                    }
                    for (var vci = 0; vci < vChk.length; vci++) {
                      if (hasHarshSemitoneRub(vChk[vci], dcRef)) {
                        return { ok: false, reason: "CLASS-25 strum voice clash (" + vChk[vci] + ") at chord " + dci };
                      }
                    }
                    if (!dEvs[dei].damped && (dEvs[dei].relPulse * 254 + dEvs[dei].durMs) > 7 * 254) {
                      return { ok: false, reason: "CLASS-23 let-ring cross-chord bleed at mode " + dm };
                    }
                  }
                }
              }
            }

            // 4. 8-Bar A - A' - A - B phrase grammar + Bar-8 ascending string-chug riser check
            var dummyBar = [
              { relPulse: 0, durPulses: 2, ratio: [1, 1], octMul: 1, accent: true },
              { relPulse: 2, durPulses: 2, ratio: [3, 2], octMul: 1, accent: false },
              { relPulse: 4, durPulses: 2, ratio: [1, 1], octMul: 1, accent: true },
              { relPulse: 6, durPulses: 2, ratio: [6, 5], octMul: 1, accent: false }
            ];
            var bar2 = apply8BarGuitarPhraseArc({ barNotes: dummyBar, barIn8: 1, barLen: 8, chordStage: { rootNum: 1, rootDen: 1, minor: true } });
            var bar8 = apply8BarGuitarPhraseArc({ barNotes: dummyBar, barIn8: 7, barLen: 8, isSectionEndBar: true, leadsIntoLoud: true, chordStage: { rootNum: 1, rootDen: 1, minor: true } });
            if (bar2.barRole !== "flare_ap" || bar8.barRole !== "riser_b2" || bar8.chugRiserSteps.length !== 8) {
              return { ok: false, reason: "8-bar guitar phrase arc role mismatch" };
            }

            // 5. Fill 5 (Karplus Pick-Scrape) & Fill 7 (Cabinet-Feedback Bloom) click-free int24 DSP check
            var scr = synthPickScrapeInt24(260, 7200);
            var blm = synthFeedbackBloomInt24(1470, 360, 7000);
            if (scr.pcmL[0] !== 0 || scr.pcmR[0] !== 0 || scr.peak <= 100000 || scr.peak > INT24_MAX) {
              return { ok: false, reason: "Pick-scrape DSP onset/peak out of int24 spec: " + scr.peak };
            }
            if (blm.pcmL[0] !== 0 || blm.pcmR[0] !== 0 || blm.peak <= 100000 || blm.peak > INT24_MAX) {
              return { ok: false, reason: "Feedback-bloom DSP onset/peak out of int24 spec: " + blm.peak };
            }
            var chk = synthFretChuckInt24(true, 7400);
            if (chk.pcmL[0] !== 0 || chk.pcmR[0] !== 0 || chk.peak <= 100000 || chk.peak > INT24_MAX) {
              return { ok: false, reason: "Fret-chuck DSP onset/peak out of int24 spec: " + chk.peak };
            }
            var bh = synthBellHarmonicInt24(2940, 420, 7200);
            if (bh.pcmL[0] !== 0 || bh.pcmR[0] !== 0 || bh.peak <= 100000 || bh.peak > INT24_MAX) {
              return { ok: false, reason: "Bell-harmonic DSP onset/peak out of int24 spec: " + bh.peak };
            }
            var swl = synthAmbientVolumeSwellInt24([1470, 2205, 2940], 680, 7000);
            if (swl.pcmL[0] !== 0 || swl.pcmR[0] !== 0 || swl.peak <= 100000 || swl.peak > INT24_MAX) {
              return { ok: false, reason: "Ambient-swell DSP onset/peak out of int24 spec: " + swl.peak };
            }
            // CLASS-01 guard: verify 53-bit-safe stepDcBlockQ18 never flips accumulator polarity on |xIn| >= 8,388,608
            var hiWrapChk = stepDcBlockQ18(12000000, -700000000);
            if (hiWrapChk[1] !== -698159180) {
              return { ok: false, reason: "CLASS-01 stepDcBlockQ18 Int32 wrap detected: " + hiWrapChk[1] };
            }
            return { ok: true, states: total, healedBits: 32, scrapePeak: scr.peak, bloomPeak: blm.peak, chuckPeak: chk.peak };
          }
        };
      }
    }, install_music_arrangement);
  }

  install_music_arrangement._dqfInstallId = "install_music_arrangement";
  if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_music_arrangement(root.DQF);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_arrangement: install_music_arrangement };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
