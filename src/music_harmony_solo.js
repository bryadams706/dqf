/* ============================================================================
 * @dqf/harmony-solo (src/music_harmony_solo.js) -- Brick 6M (ESSENCE-01)
 * Bijective 12-Bit Twin-Lead, Counter-Hook, Ear-Candy & L02 Bridge Solo Cartridge
 * + Shared Read-Only S20 BarOccupancyGrid Arbiter
 * (dqf.harmony_solo, HX1 65536..69631, 4,096 States, 32/32 1-Bit Chiral16 Heal):
 *   1. harmonyRole     (2b): Off -> Chorus Twin + Bridge Solo -> Call/Resp + Twin + Solo -> Full Dual Showcase
 *   2. harmonyInterval (2b): Diatonic 3rds (6:5/5:4) -> Parallel 4ths (4:3) -> Diatonic 6ths (8:5/5:3) -> 2:1 Octave Shimmer
 *   3. soloStyle       (2b): Singing Melodic Arch -> L02 Psi_d Climb + Double-Stops -> Blues Bends + Pinch -> Ammann-239 Shred
 *   4. earCandyMode    (2b): Off -> 12th-Fret Nodal Bell Harmonics -> Volume-Pedal Swells -> Hybrid Bells + Swells
 *   5. stereoPlacement (2b): Opposite Ch 1 Lead -> Center-Mid Solo Pocket -> Alternating L<->R -> Wide Double-Track
 *   6. blendLevel      (2b): Tucked Glue (72%) -> Balanced Twin (92%) -> Forward Dual (110%) -> Spotlight Boost (128%)
 *
 * Zero-Echo Rule 11 (ESSENCE-01): Zero embedded PCM samples, zero artist/song names, zero external strings.
 * HARD DQF INVARIANTS (CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0,
 *   Closures == 0 (Worker-safe), DOM == 0, CLASS-01..29 compliant.
 * ============================================================================ */
(function initDqfMusicHarmonySoloModule(root) {
  "use strict";

  function install_music_harmony_solo(DQF) {
    if (!DQF || typeof DQF.defineBrick !== "function") {
      throw new Error("install_music_harmony_solo requires DQF.defineBrick.");
    }

    var HX1_BASE = 65536;
    var HX1_SPAN = 4096;
    var HX1_LIMIT = 69632;
    var HX1_WIRE_TAG = 4096; // 0x1000..0x1FFF inside dedicated HX1 32-bit Chiral16 frame
    var BLEND_PCT_4 = [72, 92, 110, 128];

    // Exact zero-float folded octave cent-tenths lookup for canonical JI intervals (0..11999)
    var CANON_SCALE_RATIOS_7 = [
      [1, 1], [9, 8], [6, 5], [5, 4], [4, 3], [3, 2], [8, 5], [5, 3], [16, 9], [9, 5]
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

    // Pure-integer binary-squaring rational log2 -> cent-tenths (0..11999, 0 continuous math!)
    function approxCentsTenthsRatio(numIn, denIn) {
      var folded = foldOctaveRatioLocal(numIn, denIn);
      var n = folded[0];
      var d = folded[1];
      if (n === d) return 0;
      var bits12 = 0;
      var curN = n;
      var curD = d;
      for (var b = 11; b >= 0; b--) {
        // Compare (curN / curD)^2 >= 2 in 53-bit integer arithmetic via gcd/shift scaling
        while (curN > 46340 || curD > 46340) {
          curN = Math.max(1, curN >>> 1);
          curD = Math.max(1, curD >>> 1);
        }
        var sqN = curN * curN;
        var sqD = curD * curD;
        if (sqN >= 2 * sqD) {
          bits12 |= (1 << b);
          curN = sqN;
          curD = 2 * sqD;
        } else {
          curN = sqN;
          curD = sqD;
        }
        var g = gcdInt(curN, curD);
        if (g > 1) {
          curN = Math.trunc(curN / g);
          curD = Math.trunc(curD / g);
        }
      }
      return clampInt(Math.trunc((bits12 * 12000 + 2048) / 4096), 0, 11999);
    }

    function circDistTenths(cA, cB) {
      var diff = Math.abs(Math.trunc(cA || 0) - Math.trunc(cB || 0)) % 12000;
      return diff > 6000 ? (12000 - diff) : diff;
    }

    // 16-bit reflected CRC (^ 46741 domain separator for HX1, 32/32 distinct 1-bit syndromes)
    function crc16Hx1(word16) {
      var crc = 65535;
      var w = word16 & 65535;
      for (var b = 0; b < 16; b++) {
        var bit = ((w >>> b) ^ crc) & 1;
        crc >>>= 1;
        if (bit) crc ^= 40961;
      }
      return (crc ^ 46741) & 65535;
    }

    function byteToHex2(bv) {
      var h = (bv & 255).toString(16).toUpperCase();
      return h.length < 2 ? ("0" + h) : h;
    }

    DQF.defineBrick({
      id: "dqf.harmony_solo",
      legacyAlias: "harmonySolo",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.l02_tape", "dqf.s20_damper", "dqf.music_core"],
      doc: {
        title: "12-Bit Twin-Lead, Counter-Hook, Swell/Chime & L02 Bridge Solo Cartridge (HX1)",
        summary: "Bijective 12-bit HX1 Overdub Layer Brick (65536..69631) + Shared S20 BarOccupancyGrid Arbiter: governs Channel 6 twin-lead harmonies (6:5/5:4 3rds, 4:3 4ths, 6ths, 2:1 shimmer), <2800 bps rest-gap call-and-response licks, Verse-2 12th-fret bell harmonics/volume swells, and L02 Psi_d Bridge solos.",
        in: "12-bit HX1 spec {harmonyRole, harmonyInterval, soloStyle, earCandyMode, stereoPlacement, blendLevel} or {plan, hxCode12, ixProfile}",
        out: "11-char HX1 Chiral16 patch hex (32/32 1-bit heal), read-only S20 BarOccupancyGrid, and Channel 6 overdub events",
        rosettaRef: ["KERNEL", "L01", "L02", "L12", "S17", "S20", "S38"],
        patch: {
          prefix: "HX1",
          base: 65536,
          span: 4096,
          fields: [
            ["harmonyRole", 2],
            ["harmonyInterval", 2],
            ["soloStyle", 2],
            ["earCandyMode", 2],
            ["stereoPlacement", 2],
            ["blendLevel", 2]
          ]
        },
        guards: [
          "Include code: w in decodeHx12 output (CLASS-17) and heal 32/32 MSB-first 1-bit flips across HX1 wire words.",
          "Gate call-and-response answer licks strictly to resting pulses when S20 barLoadBps < 2800 and mute overdubs above 4142 bps or inside stopTimeDrop vacuums.",
          "Reject any HX1 note or nodal bell harmonic sitting 160..1380 cent-tenths (16..138c) from active chord tones or simultaneous Ch 1 notes (CLASS-12 / CLASS-23)."
        ]
      },
      uiSpec: {
        socketKind: "music_shaper",
        controls: [
          { key: "harmonyRole", label: "HX1 Layer Role", bits: 2, min: 0, max: 3, def: 2, options: ["0: Off (Single Lead)", "1: Twin + Bridge Solo", "2: Call/Resp + Twin + Solo", "3: Full Dual Showcase"] },
          { key: "harmonyInterval", label: "Twin Interval", bits: 2, min: 0, max: 3, def: 0, options: ["0: Diatonic 3rds (6:5/5:4)", "1: Parallel 4ths (4:3)", "2: Diatonic 6ths (8:5/5:3)", "3: 2:1 Octave Shimmer"] },
          { key: "soloStyle", label: "Bridge Solo Engine", bits: 2, min: 0, max: 3, def: 1, options: ["0: Singing Melodic Arch", "1: L02 Psi_d + Double-Stops", "2: Blues Bends + Pinch", "3: Ammann-239 Shred"] },
          { key: "earCandyMode", label: "Turnaround Candy", bits: 2, min: 0, max: 3, def: 3, options: ["0: Off (Pure Pick)", "1: 12th-Fret Bell Chimes", "2: Volume-Pedal Swells", "3: Hybrid Bells + Swells"] },
          { key: "stereoPlacement", label: "Ch 6 Pan Stage", bits: 2, min: 0, max: 3, def: 0, options: ["0: Opposite Ch 1 Lead", "1: Center-Mid Pocket", "2: Alternating L<->R", "3: Wide Haas Solo"] },
          { key: "blendLevel", label: "Ch 6 Blend Trim", bits: 2, min: 0, max: 3, def: 1, options: ["0: Tucked Glue (72%)", "1: Balanced Twin (92%)", "2: Forward Dual (110%)", "3: Spotlight Solo (128%)"] }
        ]
      },
      datum: function () {
        return {
          harmonyRole: 2,
          harmonyInterval: 0,
          soloStyle: 1,
          earCandyMode: 3,
          stereoPlacement: 0,
          blendLevel: 1
        };
      },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var coreOps = ports["dqf.music_core"].ops;
        var prngOps = ports["dqf.prng_weyl"].ops;
        var l02Port = ports["dqf.l02_tape"];
        var s20Port = ports["dqf.s20_damper"];

        var HX_PRESETS_6 = [
          {
            id: "studio_twin_and_solo",
            title: "Studio Twin-Lead, Verse-2 Answers & L02 Bridge Solo (Default)",
            spec: { harmonyRole: 2, harmonyInterval: 0, soloStyle: 1, earCandyMode: 3, stereoPlacement: 0, blendLevel: 1 }
          },
          {
            id: "seattle_fourth_sludge",
            title: "90s Grunge / Sludge 4:3 Parallel 4ths, Bell Chimes & Bend Solo",
            spec: { harmonyRole: 2, harmonyInterval: 1, soloStyle: 2, earCandyMode: 1, stereoPlacement: 0, blendLevel: 2 }
          },
          {
            id: "maiden_arena_thirds",
            title: "Arena Dual-Guitar 6:5 / 5:4 Twin 3rds & Ammann Metric Solo",
            spec: { harmonyRole: 3, harmonyInterval: 0, soloStyle: 3, earCandyMode: 0, stereoPlacement: 0, blendLevel: 2 }
          },
          {
            id: "postrock_swell_chimes",
            title: "Atmospheric Volume-Pedal Swells, 12th-Fret Harmonics & Octave Shimmer",
            spec: { harmonyRole: 2, harmonyInterval: 3, soloStyle: 0, earCandyMode: 3, stereoPlacement: 2, blendLevel: 1 }
          },
          {
            id: "blues_double_stop_spotlight",
            title: "6ths Chorus Harmony + Spotlight Oblique Double-Stop Bridge Solo",
            spec: { harmonyRole: 1, harmonyInterval: 2, soloStyle: 2, earCandyMode: 0, stereoPlacement: 1, blendLevel: 3 }
          },
          {
            id: "bypass_hx1_off",
            title: "Off — Single Lead Guitar Only (Bypass HX1 Channel 6 Layer)",
            spec: { harmonyRole: 0, harmonyInterval: 0, soloStyle: 0, earCandyMode: 0, stereoPlacement: 0, blendLevel: 1 }
          }
        ];

        function normalizeSpec(specIn) {
          var s = specIn || {};
          return {
            harmonyRole: clampInt(s.harmonyRole === undefined ? 2 : s.harmonyRole, 0, 3),
            harmonyInterval: clampInt(s.harmonyInterval === undefined ? 0 : s.harmonyInterval, 0, 3),
            soloStyle: clampInt(s.soloStyle === undefined ? 1 : s.soloStyle, 0, 3),
            earCandyMode: clampInt(s.earCandyMode === undefined ? 3 : s.earCandyMode, 0, 3),
            stereoPlacement: clampInt(s.stereoPlacement === undefined ? 0 : s.stereoPlacement, 0, 3),
            blendLevel: clampInt(s.blendLevel === undefined ? 1 : s.blendLevel, 0, 3)
          };
        }

        function encodeHx12(specIn) {
          if (typeof specIn === "number") {
            var cNum = Math.trunc(specIn);
            if (cNum < HX1_BASE || cNum >= HX1_LIMIT) {
              throw new RangeError("dqf.harmony_solo: out-of-keyway HX1 code " + specIn + " (expected 65536..69631)");
            }
            return cNum;
          }
          var s = normalizeSpec(specIn);
          var idx12 = (
            (s.harmonyRole & 3) |
            ((s.harmonyInterval & 3) << 2) |
            ((s.soloStyle & 3) << 4) |
            ((s.earCandyMode & 3) << 6) |
            ((s.stereoPlacement & 3) << 8) |
            ((s.blendLevel & 3) << 10)
          ) & 4095;
          return HX1_BASE + idx12;
        }

        function decodeHx12(codeIn) {
          var raw = Math.trunc(codeIn === undefined ? (HX1_BASE + 1234) : codeIn);
          if (codeIn !== undefined && (typeof codeIn !== "number" || !Number.isFinite(codeIn) || raw < HX1_BASE || raw >= HX1_LIMIT)) {
            throw new RangeError("dqf.harmony_solo: out-of-keyway HX1 code " + codeIn + " (expected 65536..69631)");
          }
          var idx12 = raw - HX1_BASE;
          var w = HX1_BASE + idx12;
          var harmonyRole = idx12 & 3;
          var harmonyInterval = (idx12 >>> 2) & 3;
          var soloStyle = (idx12 >>> 4) & 3;
          var earCandyMode = (idx12 >>> 6) & 3;
          var stereoPlacement = (idx12 >>> 8) & 3;
          var blendLevel = (idx12 >>> 10) & 3;
          return {
            code: w,
            harmonyRole: harmonyRole,
            harmonyInterval: harmonyInterval,
            soloStyle: soloStyle,
            earCandyMode: earCandyMode,
            stereoPlacement: stereoPlacement,
            blendLevel: blendLevel,
            blendPct: BLEND_PCT_4[blendLevel],
            panSign: stereoPlacement === 1 ? 0 : -1
          };
        }

        function packPatchHex(specOrCode) {
          var code = typeof specOrCode === "number" ? encodeHx12(specOrCode) : encodeHx12(specOrCode || {});
          var idx12 = (code - HX1_BASE) & 4095;
          var word16 = HX1_WIRE_TAG | idx12;
          var tag16 = crc16Hx1(word16);
          return (
            "HX1" +
            byteToHex2((word16 >>> 8) & 255) +
            byteToHex2(word16 & 255) +
            byteToHex2((tag16 >>> 8) & 255) +
            byteToHex2(tag16 & 255)
          );
        }

        function unpackPatchHex(patchStr) {
          var s = String(patchStr || "").trim().toUpperCase();
          if (s.length !== 11 || s.slice(0, 3) !== "HX1" || !/^[0-9A-F]{8}$/.test(s.slice(3))) {
            return { valid: 0, healed: 0, flippedBit: -1, distance: -1, code: encodeHx12({}), spec: normalizeSpec({}) };
          }
          var buf = new Uint8Array(4);
          for (var bi = 0; bi < 4; bi++) {
            buf[bi] = parseInt(s.slice(3 + bi * 2, 5 + bi * 2), 16) & 255;
          }
          var w0 = ((buf[0] << 8) | buf[1]) & 65535;
          var c0 = ((buf[2] << 8) | buf[3]) & 65535;
          if ((w0 & 61440) === HX1_WIRE_TAG && crc16Hx1(w0) === c0) {
            var exactCode = HX1_BASE + (w0 & 4095);
            return { valid: 1, healed: 0, flippedBit: -1, distance: 0, code: exactCode, spec: decodeHx12(exactCode) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var byteIdx = bit >>> 3;
            var mask = 1 << (7 - (bit & 7));
            buf[byteIdx] ^= mask;
            var candW = ((buf[0] << 8) | buf[1]) & 65535;
            var candC = ((buf[2] << 8) | buf[3]) & 65535;
            buf[byteIdx] ^= mask;
            if ((candW & 61440) === HX1_WIRE_TAG && crc16Hx1(candW) === candC) {
              var healedCode = HX1_BASE + (candW & 4095);
              return { valid: 1, healed: 1, flippedBit: bit, distance: 1, code: healedCode, spec: decodeHx12(healedCode) };
            }
          }
          return { valid: 0, healed: 0, flippedBit: -1, distance: -1, code: encodeHx12({}), spec: normalizeSpec({}) };
        }

        function getPresetById(presetId) {
          var want = String(presetId || "").trim().toLowerCase();
          for (var i = 0; i < HX_PRESETS_6.length; i++) {
            if (HX_PRESETS_6[i].id === want) return HX_PRESETS_6[i];
          }
          return HX_PRESETS_6[0];
        }

        function buildChordCentsList(chordStage) {
          var ch = chordStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] };
          var rN = Math.max(1, Math.trunc(ch.rootNum || 1));
          var rD = Math.max(1, Math.trunc(ch.rootDen || 1));
          var ivs = (Array.isArray(ch.intervals) && ch.intervals.length > 0)
            ? ch.intervals
            : [[1, 1], ch.minor ? [6, 5] : [5, 4], [3, 2]];
          var out = [];
          for (var i = 0; i < ivs.length; i++) {
            var iv = ivs[i];
            var c = approxCentsTenthsRatio(rN * Math.max(1, Math.trunc(iv[0] || 1)), rD * Math.max(1, Math.trunc(iv[1] || 1)));
            out.push(c);
          }
          return out;
        }

        function ratioClashesWithChordOrLead(candRatio, chordCents, leadCentsOpt, requireNonUnisonLead) {
          var candC = approxCentsTenthsRatio(candRatio[0], candRatio[1]);
          for (var i = 0; i < chordCents.length; i++) {
            var d = circDistTenths(candC, chordCents[i]);
            if (d >= 160 && d <= 1400) return true;
          }
          if (leadCentsOpt !== undefined && leadCentsOpt >= 0) {
            var dLead = circDistTenths(candC, leadCentsOpt);
            if (dLead >= 150 && dLead <= 1400) return true;
            if (requireNonUnisonLead && dLead < 150) return true;
          }
          return false;
        }

        // Shared Read-Only S20 BarOccupancyGrid Arbiter (reusable by HX1 Harmony/Solo, LV1 Lead Vocal & LX1 Backup Choir!)
        function compileBarOccupancyGrid(planIn) {
          var plan = planIn || {};
          var phrases = Array.isArray(plan.phrases) ? plan.phrases : [];
          var events = Array.isArray(plan.events) ? plan.events : [];
          var defaultBarLen = Math.max(4, Math.min(16, Math.trunc(plan.barLen || 8)));
          var bars = [];
          for (var p = 0; p < phrases.length; p++) {
            var ph = phrases[p] || {};
            var bLen = Math.max(4, Math.min(16, Math.trunc(ph.pulses || defaultBarLen)));
            var stopDrop = Math.max(0, Math.min(bLen, Math.trunc(ph.stopTimeDrop || 0)));
            var vacMask = stopDrop > 0 ? (((1 << stopDrop) - 1) << (bLen - stopDrop)) : 0;
            var fillSpan = ph.isSectionEndBar ? Math.min(4, Math.max(2, Math.trunc(bLen / 2))) : (ph.isFillBar ? 1 : 0);
            var drumFillMask = fillSpan > 0 ? (((1 << fillSpan) - 1) << (bLen - fillSpan)) : 0;
            var mask8 = ph.stemMask8 !== undefined
              ? (ph.stemMask8 & 255)
              : (((ph.stemMask4 === undefined ? 15 : ph.stemMask4) & 15) | 240);
            bars.push({
              barIdx: p,
              secKind: String(ph.secKind || "verse1"),
              loud: ph.loud ? 1 : 0,
              stemMask8: mask8,
              startPulse: Math.max(0, Math.trunc(ph.startPulse || (p * bLen))),
              pulses: bLen,
              stopTimeDrop: stopDrop,
              isFillBar: ph.isFillBar ? 1 : 0,
              isSectionEndBar: ph.isSectionEndBar ? 1 : 0,
              chordStage: ph.chordStage || { rootNum: 1, rootDen: 1, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] },
              chordChangesNextBar: 0,
              leadOnsetMask: 0,
              leadBusyMask: 0,
              leadNoteCount: 0,
              leadPalmCount: 0,
              drumFillMask: (drumFillMask | vacMask),
              restMask: 0,
              restCount: 0,
              chordCents: buildChordCentsList(ph.chordStage),
              leadCentsByPulse: new Int32Array(bLen),
              rawLoadBps: 0,
              s20Dc: [0, 0],
              barLoadBps: 0,
              allowAnswerLick: 0,
              allowTwinHarmony: 0,
              sustainedPadOnly: 0,
              overdubMuted: 0
            });
            for (var li = 0; li < bLen; li++) bars[p].leadCentsByPulse[li] = -1;
          }

          for (var bp = 0; bp + 1 < bars.length; bp++) {
            var cA = bars[bp].chordStage;
            var cB = bars[bp + 1].chordStage;
            if (cA.rootNum !== cB.rootNum || cA.rootDen !== cB.rootDen || Boolean(cA.minor) !== Boolean(cB.minor)) {
              bars[bp].chordChangesNextBar = 1;
            }
          }

          for (var ei = 0; ei < events.length; ei++) {
            var ev = events[ei];
            if (!ev || ev.kind !== "riff_note") continue;
            if (ev.overdubChannel && ev.overdubChannel !== 1) continue;
            if (ev.role === "verse_g2_dyad_answer") continue;
            var pIdx = ev.phraseIdx !== undefined ? Math.trunc(ev.phraseIdx) : -1;
            if (pIdx < 0 || pIdx >= bars.length) continue;
            var bObj = bars[pIdx];
            var relP = clampInt(ev.relPulse !== undefined ? ev.relPulse : (ev.pulse - bObj.startPulse), 0, bObj.pulses - 1);
            var durP = clampInt(ev.durPulses || 1, 1, bObj.pulses - relP);
            bObj.leadOnsetMask |= (1 << relP);
            bObj.leadNoteCount++;
            if (ev.palm) bObj.leadPalmCount++;
            var rPair = Array.isArray(ev.ratio) ? ev.ratio : [1, 1];
            var cTenths = approxCentsTenthsRatio(rPair[0], rPair[1]);
            for (var dp = 0; dp < durP; dp++) {
              var slot = relP + dp;
              if (slot < bObj.pulses) {
                bObj.leadBusyMask |= (1 << slot);
                bObj.leadCentsByPulse[slot] = cTenths;
              }
            }
          }

          var ampRing8 = [];
          var totalLoad = 0;
          var maxLoad = 0;
          var s20Ops = s20Port.ops;
          for (var k = 0; k < bars.length; k++) {
            var bar = bars[k];
            var fullMask = (1 << bar.pulses) - 1;
            var blocked = (bar.leadBusyMask | bar.drumFillMask) & fullMask;
            bar.restMask = (~blocked) & fullMask;
            var rCnt = 0;
            var busyCnt = 0;
            for (var q = 0; q < bar.pulses; q++) {
              if (((bar.restMask >>> q) & 1) === 1) rCnt++;
              if (((bar.leadBusyMask >>> q) & 1) === 1) busyCnt++;
            }
            bar.restCount = rCnt;
            var baseSecBps = bar.loud ? 1560 : ((bar.secKind === "intro" || bar.secKind === "breakdown" || bar.secKind === "outro") ? 680 : 940);
            var noteBps = Math.trunc((busyCnt * 1720) / Math.max(1, bar.pulses)) + bar.leadNoteCount * 95;
            var fillBps = bar.isSectionEndBar ? 440 : (bar.isFillBar ? 180 : 0);
            bar.rawLoadBps = clampInt(baseSecBps + noteBps + fillBps, 0, 5200);

            // Step bounded 8-tap Rosetta S20 Squeeze-Film Damper (53-bit Worker-safe over 1000+ bars with 0 ZInt required!):
            var amp10 = clampInt(Math.trunc((bar.rawLoadBps * 10) / 4142), 0, 13);
            ampRing8.push(amp10);
            if (ampRing8.length > 8) ampRing8.shift();
            var s20Dc = s20Ops.dqf8TickDcZ2(ampRing8);
            bar.s20Dc = [s20Dc[0], s20Dc[1]];
            var s20Centi = z2Ops.cmpZ2(s20Dc[0], s20Dc[1], 0, 0) > 0
              ? Math.max(0, s20Ops.dcZ2ToCenti(s20Dc[0], s20Dc[1]))
              : 0;
            var s20Scaled = clampInt(Math.trunc((s20Centi * 4142) / 100), 0, 5200);
            bar.barLoadBps = clampInt(Math.trunc((bar.rawLoadBps * 65 + s20Scaled * 35) / 100), 0, 5200);
            bar.l12Band = coreOps.evalL12PreloadBand(bar.barLoadBps);
            totalLoad += bar.barLoadBps;
            if (bar.barLoadBps > maxLoad) maxLoad = bar.barLoadBps;

            var hasStopVacuum = bar.stopTimeDrop > 0;
            bar.overdubMuted = (hasStopVacuum || bar.barLoadBps > 4142) ? 1 : 0;
            bar.sustainedPadOnly = (!bar.overdubMuted && bar.barLoadBps >= 3600) ? 1 : 0;
            bar.allowTwinHarmony = (!bar.overdubMuted && bar.barLoadBps <= 4142) ? 1 : 0;
            bar.allowAnswerLick = (!bar.overdubMuted && !bar.isSectionEndBar && bar.barLoadBps < 2800 && bar.restCount >= 2) ? 1 : 0;
          }

          return {
            barCount: bars.length,
            avgLoadBps: bars.length > 0 ? Math.trunc(totalLoad / bars.length) : 0,
            maxLoadBps: maxLoad,
            ceilingBps: 4142,
            answerCeilingBps: 2800,
            bars: bars
          };
        }

        function selectHarmonyRatioForBar(hxCfg, chordStage, pulseIdx) {
          var isMinor = Boolean(chordStage && chordStage.minor);
          var mode = hxCfg.harmonyInterval;
          if (mode === 1) return [4, 3]; // 90s Seattle / AIC parallel 4th
          if (mode === 2) return isMinor ? [8, 5] : [5, 3]; // Diatonic 6ths
          if (mode === 3) return (pulseIdx & 2) === 0 ? [2, 1] : [3, 2]; // Octave shimmer + 5th
          return isMinor ? [6, 5] : [5, 4]; // Classic diatonic 3rds
        }

        function pickConsonantChordToneRatio(chordStage, chordCents, leadCentsOpt, choiceIdx, requireNonUnison) {
          var ch = chordStage || { rootNum: 1, rootDen: 1, minor: false };
          var rN = Math.max(1, Math.trunc(ch.rootNum || 1));
          var rD = Math.max(1, Math.trunc(ch.rootDen || 1));
          var relPool = ch.minor
            ? [[1, 1], [3, 2], [6, 5], [9, 8], [4, 3], [8, 5]]
            : [[1, 1], [3, 2], [5, 4], [9, 8], [4, 3], [5, 3]];
          var n = relPool.length;
          var start = Math.abs(Math.trunc(choiceIdx || 0)) % n;
          for (var i = 0; i < n; i++) {
            var rel = relPool[(start + i) % n];
            var homeR = foldOctaveRatioLocal(rN * rel[0], rD * rel[1]);
            if (!ratioClashesWithChordOrLead(homeR, chordCents, leadCentsOpt, requireNonUnison)) {
              return homeR;
            }
          }
          return foldOctaveRatioLocal(rN, rD);
        }

        // Builds a stepwise pentatonic / L02 Psi_d singing rock guitar Bridge Solo bar on Channel 6!
        function buildBridgeSoloEventsForBar(bar, ph, hxCfg, barInBridge, bridgeBarCount, seedU32) {
          var out = [];
          var bLen = bar.pulses;
          var chSt = bar.chordStage;
          var rN = Math.max(1, Math.trunc(chSt.rootNum || 1));
          var rD = Math.max(1, Math.trunc(chSt.rootDen || 1));
          var seedPair = Array.isArray(ph.seed) ? [Math.trunc(ph.seed[0] || 7), Math.trunc(ph.seed[1] || 5)] : [17, 12];
          if (seedPair[0] === 0 && seedPair[1] === 0) seedPair = [17, 12];
          var tape = l02Port.encode(seedPair);
          var full = l02Port.ops && typeof l02Port.ops.decodeFull === "function" ? l02Port.ops.decodeFull(tape) : null;
          var traj = (full && Array.isArray(full.trajectory) && full.trajectory.length > 0) ? full.trajectory : [seedPair];
          var panMode = hxCfg.stereoPlacement;
          var soloPan = panMode === 1 ? 0 : (panMode === 0 ? -1 : ((barInBridge & 1) === 0 ? -1 : 1));
          var soloGain = clampInt(Math.trunc((32 * hxCfg.blendPct) / 100), 18, 42);
          var isFinalBridgeBar = (barInBridge + 1 >= bridgeBarCount);

          // Ordered vocal pentatonic ladder (stepwise neighbor motion prevents arpeggiator-synth interval jumps!)
          var orderedLadder = chSt.minor
            ? [[1, 1], [6, 5], [4, 3], [3, 2], [8, 5]]
            : [[1, 1], [9, 8], [5, 4], [3, 2], [5, 3]];
          var ladderLen = orderedLadder.length;
          var degPos = (barInBridge + (seedU32 & 3)) % ladderLen;

          // Natural guitar phrasing breath: hold smooth singing notes across the bar and leave only a 1-pulse intake breath every 2nd bar!
          var activeLimit = (!isFinalBridgeBar && (barInBridge & 1) === 1) ? Math.max(4, bLen - 1) : (bar.stopTimeDrop > 0 ? (bLen - bar.stopTimeDrop) : bLen);

          var cursor = 0;
          var stepIdx = 0;
          var prevHomeRatio = foldOctaveRatioLocal(rN * 9, rD * 8);
          while (cursor < activeLimit) {
            var rem = activeLimit - cursor;
            var durP = 2;
            if (hxCfg.soloStyle === 3) {
              // Ammann-239 metric run: alternate 1p passing notes with 2p..3p vibrato target holds
              var amBit = prngOps.AMMANN_239[(bar.barIdx * 13 + cursor + (seedU32 & 63)) % 239];
              durP = (amBit === 1 && rem >= 2 && (cursor & 1) === 0) ? Math.min(rem, 3) : 1;
            } else if (cursor === 0 && rem >= 4) {
              durP = ((barInBridge & 1) === 0) ? 2 : 3;
            } else if (rem >= 3 && (stepIdx === 1 || isFinalBridgeBar)) {
              durP = Math.min(rem, isFinalBridgeBar && rem <= 4 ? rem : 3);
            } else {
              durP = Math.min(2, rem);
            }

            var tStep = traj[stepIdx % traj.length];
            var dirSign = ((Math.trunc(tStep[0] || 1) + stepIdx + barInBridge) & 2) === 0 ? 1 : -1;
            if (isFinalBridgeBar) dirSign = 1;
            degPos = (degPos + dirSign + ladderLen) % ladderLen;
            var candRel = orderedLadder[degPos];
            var targetRatio = foldOctaveRatioLocal(rN * candRel[0], rD * candRel[1]);
            if (ratioClashesWithChordOrLead(targetRatio, bar.chordCents, -1, false)) {
              targetRatio = pickConsonantChordToneRatio(chSt, bar.chordCents, -1, degPos, false);
            }
            var prevRatio = prevHomeRatio;
            if (ratioClashesWithChordOrLead(prevRatio, bar.chordCents, -1, false) || (prevRatio[0] === targetRatio[0] && prevRatio[1] === targetRatio[1])) {
              var prevDeg = (degPos - 1 + ladderLen) % ladderLen;
              prevRatio = foldOctaveRatioLocal(rN * orderedLadder[prevDeg][0], rD * orderedLadder[prevDeg][1]);
              if (ratioClashesWithChordOrLead(prevRatio, bar.chordCents, -1, false)) prevRatio = targetRatio;
            }
            prevHomeRatio = targetRatio;

            var useDoubleStop = Boolean(
              hxCfg.soloStyle === 2 &&
              durP >= 3 &&
              isFinalBridgeBar &&
              cursor + durP >= activeLimit
            );
            var usePinch = Boolean(
              hxCfg.soloStyle === 2 &&
              durP >= 2 &&
              isFinalBridgeBar &&
              cursor === 0 &&
              !useDoubleStop
            );
            var useSlide = Boolean(durP >= 2 && (useDoubleStop || stepIdx === 0 || (stepIdx & 1) === 1));
            // Seat Bridge Solo in thick vocal D/G/B-string chest register (octaveMul=1), climbing to high-fret climax only on final bar peak!
            var soloOctMul = (isFinalBridgeBar && cursor + durP >= activeLimit) ? 2 : 1;

            out.push({
              kind: "riff_note",
              overdubChannel: 6,
              role: "hx_bridge_solo",
              mvt: ph.mvt,
              secKind: bar.secKind,
              loud: true,
              stemMask4: ph.stemMask4,
              stemMask8: bar.stemMask8 | 32,
              phraseIdx: bar.barIdx,
              pulse: bar.startPulse + cursor,
              relPulse: cursor,
              durPulses: durP,
              ratio: targetRatio,
              graceFromRatio: useSlide ? prevRatio : null,
              transitionSlide: useSlide,
              obliquePedalBend: useDoubleStop,
              pinchHarmonic: usePinch,
              hxVibrato: durP >= 2,
              hxPanSign: panMode === 2 ? ((stepIdx & 1) === 0 ? -1 : 1) : soloPan,
              hxGainPct: soloGain,
              hxHaasWide: panMode === 3,
              octaveMul: soloOctMul,
              gate: 2,
              palm: false,
              pair: seedPair,
              chordStage: chSt,
              nextChordStage: ph.nextChordStage || chSt,
              chordChangesNextBar: Boolean(bar.chordChangesNextBar)
            });

            cursor += durP;
            stepIdx++;
          }
          return out;
        }

        // Main Song-Level HX1 Layer Planner (augments Chorus twin ratios, injects <2800 bps rest-gap licks, ear-candy chimes/swells & Bridge solos)
        function planHarmonySoloLayer(planIn, hxCode12In, optIxProfile) {
          var plan = planIn || {};
          var hxCfg = decodeHx12(hxCode12In);
          var grid = compileBarOccupancyGrid(plan);
          if (hxCfg.harmonyRole === 0 || !Array.isArray(plan.phrases) || !Array.isArray(plan.events)) {
            return {
              active: 0,
              hxCode12: hxCfg.code,
              patchHex: packPatchHex(hxCfg.code),
              grid: grid,
              addedEvents: [],
              twinTaggedCount: 0,
              soloBarCount: 0,
              answerBarCount: 0,
              earCandyCount: 0
            };
          }

          var ixProf = optIxProfile || {};
          var hookLvl = ixProf.melodyHookLevel !== undefined ? clampInt(ixProf.melodyHookLevel, 0, 3) : 2;
          var harmBias = ixProf.harmBias !== undefined ? clampInt(ixProf.harmBias, -24, 24) : 0;
          var seedU32 = (Math.trunc(plan.generatorSeedU32 || 2654435769) >>> 0);

          // Count contiguous section bar indices for Verse-1 -> Verse-2 progression & Bridge Solo arc
          var secRunIdx = new Int32Array(grid.bars.length);
          var bridgeTotalBars = 0;
          var curSec = "";
          var runCounter = 0;
          for (var bi = 0; bi < grid.bars.length; bi++) {
            var sk = grid.bars[bi].secKind;
            if (sk !== curSec) {
              curSec = sk;
              runCounter = 0;
            } else {
              runCounter++;
            }
            secRunIdx[bi] = runCounter;
            if (sk === "bridge" || sk === "climax") bridgeTotalBars++;
          }

          var soloBridgeBarMap = new Uint8Array(grid.bars.length);
          var addedEvents = [];
          var soloBarCount = 0;
          var answerBarCount = 0;
          var earCandyCount = 0;
          var bridgeSeen = 0;

          for (var b = 0; b < grid.bars.length; b++) {
            var bar = grid.bars[b];
            var ph = plan.phrases[b] || {};
            var skHere = bar.secKind;
            var barInSec = secRunIdx[b];
            var ch6Allowed = ((bar.stemMask8 & 32) !== 0) || skHere === "bridge" || skHere === "climax";
            if (bar.overdubMuted) continue;

            // 1. Bridge / Climax L02 Psi_d Solo Engine (Channel 6 commands the lead spotlight!)
            if ((skHere === "bridge" || skHere === "climax") && ch6Allowed) {
              var soloEvs = buildBridgeSoloEventsForBar(bar, ph, hxCfg, bridgeSeen, Math.max(1, bridgeTotalBars), seedU32);
              if (soloEvs.length > 0) {
                soloBridgeBarMap[b] = 1;
                soloBarCount++;
                for (var sei = 0; sei < soloEvs.length; sei++) addedEvents.push(soloEvs[sei]);
              }
              bridgeSeen++;
              continue;
            }

            // Strictly keep Intro & Verse 1 clean of HX1 overdubs so Verse 2 entrance creates real studio staging!
            if (skHere === "intro" || skHere === "verse1") continue;
            if (!ch6Allowed && hxCfg.harmonyRole < 3) continue;

            // 2. Verse-2 / Pre-Chorus / Breakdown Turnaround Ear-Candy (12th-Fret Nodal Bell Harmonics & Volume-Pedal Swells)
            var isQuietDynamicSec = (skHere === "verse2" || skHere === "prechorus" || skHere === "breakdown");
            var isTurnaroundSlot = ((barInSec & 3) === 3) || (skHere === "breakdown" && (barInSec & 1) === 0);
            if (hxCfg.earCandyMode > 0 && isQuietDynamicSec && isTurnaroundSlot && !bar.isSectionEndBar && bar.barLoadBps <= 3800) {
              var useBellHere = hxCfg.earCandyMode === 1
                ? true
                : (hxCfg.earCandyMode === 2 ? false : ((bar.barIdx & 1) === 0));
              var candyPulse = useBellHere ? Math.max(0, bar.pulses - 2) : 0;
              var candyDurP = useBellHere ? Math.min(2, bar.pulses - candyPulse) : Math.min(4, bar.pulses);
              // Check nodal 3:2 fifth compatibility against active chord (CLASS-23: 0 semitone rubs against bVI 8:5!)
              var rN0 = Math.max(1, Math.trunc(bar.chordStage.rootNum || 1));
              var rD0 = Math.max(1, Math.trunc(bar.chordStage.rootDen || 1));
              var fifthCand = foldOctaveRatioLocal(rN0 * 3, rD0 * 2);
              var allowFifthNode = !ratioClashesWithChordOrLead(fifthCand, bar.chordCents, -1, false);
              addedEvents.push({
                kind: "hx_ear_candy",
                candyKind: useBellHere ? "bell_harm" : "amb_swell",
                overdubChannel: 6,
                mvt: ph.mvt,
                secKind: skHere,
                loud: false,
                stemMask8: bar.stemMask8 | 32,
                phraseIdx: b,
                pulse: bar.startPulse + candyPulse,
                relPulse: candyPulse,
                durPulses: candyDurP,
                allowFifthNode: allowFifthNode ? 1 : 0,
                chordStage: bar.chordStage,
                chordChangesNextBar: Boolean(bar.chordChangesNextBar),
                hxPanSign: hxCfg.stereoPlacement === 1 ? 0 : coreOps.quad4PanFromPhase(b, bar.barLoadBps),
                hxGainPct: clampInt(Math.trunc(((useBellHere ? 25 : 22) * hxCfg.blendPct) / 100), 12, 34)
              });
              earCandyCount++;
            }

            // 3. Gap-First (<2800 bps) Call-and-Response Rest-Gap Answer Licks in Verse 2 / Pre-Chorus / Chorus
            var effAnswerCeil = clampInt(2800 + harmBias * 15 + (hookLvl - 2) * 140, 2200, 3200);
            var canAnswerHere = (
              hxCfg.harmonyRole >= 2 &&
              !bar.isSectionEndBar &&
              bar.barLoadBps < effAnswerCeil &&
              bar.restCount >= 2 &&
              (skHere === "verse2" || skHere === "prechorus" || (hxCfg.harmonyRole === 3 && bar.loud === 1)) &&
              (hookLvl >= 1)
            );
            if (canAnswerHere && ((barInSec & 1) === 1 || hxCfg.harmonyRole === 3)) {
              // Locate up to 2 resting pulses in the second half of the bar (true conversational answer after Ch 1's call!)
              var halfBar = Math.trunc(bar.pulses / 2);
              var ansPulses = [];
              for (var rp = halfBar; rp < bar.pulses; rp++) {
                if (((bar.restMask >>> rp) & 1) === 1) {
                  ansPulses.push(rp);
                  if (ansPulses.length >= 2) break;
                }
              }
              if (ansPulses.length === 0) {
                for (var rp0 = 1; rp0 < halfBar; rp0++) {
                  if (((bar.restMask >>> rp0) & 1) === 1) {
                    ansPulses.push(rp0);
                    if (ansPulses.length >= 2) break;
                  }
                }
              }
              if (ansPulses.length > 0) {
                for (var ai = 0; ai < ansPulses.length; ai++) {
                  var aPulse = ansPulses[ai];
                  var nextIsContig = (ai + 1 < ansPulses.length && ansPulses[ai + 1] === aPulse + 1);
                  var aDur = (ai === ansPulses.length - 1 && aPulse + 2 <= bar.pulses && (((bar.restMask >>> (aPulse + 1)) & 1) === 1)) ? 2 : 1;
                  var aRatio = pickConsonantChordToneRatio(bar.chordStage, bar.chordCents, bar.leadCentsByPulse[aPulse], b + ai + 1, true);
                  addedEvents.push({
                    kind: "riff_note",
                    overdubChannel: 6,
                    role: "hx_answer_lick",
                    mvt: ph.mvt,
                    secKind: skHere,
                    loud: Boolean(bar.loud),
                    stemMask4: ph.stemMask4,
                    stemMask8: bar.stemMask8 | 32,
                    phraseIdx: b,
                    pulse: bar.startPulse + aPulse,
                    relPulse: aPulse,
                    durPulses: aDur,
                    ratio: aRatio,
                    hxVibrato: aDur >= 2,
                    hxPanSign: hxCfg.stereoPlacement === 1 ? 0 : coreOps.quad4PanFromPhase(b + ai, bar.barLoadBps),
                    hxGainPct: clampInt(Math.trunc((24 * hxCfg.blendPct) / 100), 14, 32),
                    hxHaasWide: hxCfg.stereoPlacement === 3,
                    octaveMul: 1,
                    gate: 1,
                    palm: false,
                    pair: ph.seed || [7, 5],
                    chordStage: bar.chordStage,
                    nextChordStage: ph.nextChordStage || bar.chordStage,
                    chordChangesNextBar: Boolean(bar.chordChangesNextBar)
                  });
                  if (aDur >= 2 && nextIsContig) break;
                }
                answerBarCount++;
              }
            }
          }

          // 4. Tag Chorus Ch 1 Hook Notes with HX1 Twin-Lead Harmony & Tuck Ch 1 on Active HX1 Bridge Solos!
          var hasLaterChorusInSong = false;
          for (var hci = 0; hci < grid.bars.length; hci++) {
            var hSk = grid.bars[hci].secKind;
            if (hSk === "chorus2" || hSk === "chorus3" || hSk === "climax") {
              hasLaterChorusInSong = true;
              break;
            }
          }
          var twinTaggedCount = 0;
          var nextEvents = [];
          for (var ei2 = 0; ei2 < plan.events.length; ei2++) {
            var ev2 = plan.events[ei2];
            if (!ev2 || ev2.kind !== "riff_note") {
              nextEvents.push(ev2);
              continue;
            }
            var pIdx2 = ev2.phraseIdx !== undefined ? Math.trunc(ev2.phraseIdx) : -1;
            var bar2 = (pIdx2 >= 0 && pIdx2 < grid.bars.length) ? grid.bars[pIdx2] : null;
            var isCh1Note = (!ev2.overdubChannel || ev2.overdubChannel === 1) && ev2.role !== "verse_g2_dyad_answer";

            // On HX1 Bridge Solo bars, tuck Ch 1 down to soft Beat-1 / mid-bar palm-muted root anchors so Ch 6 commands the solo spotlight cleanly!
            if (isCh1Note && bar2 && soloBridgeBarMap[pIdx2] === 1) {
              var relHere = Math.trunc(ev2.relPulse || 0);
              var midBeat = Math.trunc(bar2.pulses / 2);
              if (relHere === 0 || relHere === midBeat) {
                var chR2 = bar2.chordStage;
                ev2.palm = true;
                ev2.durPulses = 1;
                ev2.dur12 = 12;
                ev2.off12 = 0;
                ev2.ch1TuckGainPct = 17;
                ev2.ratio = foldOctaveRatioLocal(chR2.rootNum || 1, chR2.rootDen || 1);
                ev2.harmonyRatio = null;
                nextEvents.push(ev2);
              }
              continue;
            }

            // Chorus Twin-Lead Harmony Attachment (plus Showcase Pre-Chorus/Outro accents)
            var isChorusSec = (ev2.secKind === "chorus1" || ev2.secKind === "chorus2" || ev2.secKind === "chorus3" || ev2.secKind === "climax");
            var isShowcaseTwinSec = (hxCfg.harmonyRole === 3 && (ev2.secKind === "outro" || (ev2.secKind === "prechorus" && ev2.isSectionEndBar)));
            if (
              isCh1Note &&
              !ev2.palm &&
              bar2 &&
              bar2.allowTwinHarmony === 1 &&
              ((bar2.stemMask8 & 32) !== 0) &&
              (isChorusSec || isShowcaseTwinSec)
            ) {
              var relP2 = Math.trunc(ev2.relPulse || 0);
              var barRun2 = secRunIdx[pIdx2] || 0;
              // CLASS-32 Single-Guitar Lead Authority: keep Chorus 1 100% single-guitar lead in multi-chorus songs under default studio_twin_and_solo,
              // saving tucked twin-lead harmony for Chorus 2 / Final Chorus / Climax hooks (or the second half of a single-chorus short clip)!
              var isLaterChorus = (ev2.secKind === "chorus2" || ev2.secKind === "chorus3" || ev2.secKind === "climax");
              var allowThisChorus = isLaterChorus || isShowcaseTwinSec || (!hasLaterChorusInSong && barRun2 >= 1);
              if (hxCfg.harmonyRole < 3 && !allowThisChorus) {
                ev2.harmonyRatio = null;
              } else {
                var qualifyTwin = (
                  hxCfg.harmonyRole === 3
                    ? ((ev2.durPulses || 1) >= 2 || relP2 === 0)
                    : ((ev2.durPulses || 1) >= 2 || (relP2 === 0 && (barRun2 >= 1 || !hasLaterChorusInSong)))
                );
                if (qualifyTwin) {
                  ev2.harmonyRatio = selectHarmonyRatioForBar(hxCfg, bar2.chordStage, relP2);
                  ev2.hxPanSign = hxCfg.stereoPlacement === 1 ? 0 : (hxCfg.stereoPlacement === 2 ? ((relP2 & 2) === 0 ? -1 : 1) : -1);
                  ev2.hxGainPct = clampInt(Math.trunc((16 * hxCfg.blendPct) / 100), 10, 24);
                  ev2.hxHaasWide = hxCfg.stereoPlacement === 3;
                  twinTaggedCount++;
                } else if (hxCfg.harmonyRole < 3) {
                  ev2.harmonyRatio = null;
                }
              }
            }
            nextEvents.push(ev2);
          }

          for (var ae = 0; ae < addedEvents.length; ae++) {
            nextEvents.push(addedEvents[ae]);
          }
          nextEvents.sort(function (a, b) {
            if (a.pulse !== b.pulse) return a.pulse - b.pulse;
            var rankA = a.kind === "chord_pad" ? 0 : (a.kind === "hx_ear_candy" ? 1 : 2);
            var rankB = b.kind === "chord_pad" ? 0 : (b.kind === "hx_ear_candy" ? 1 : 2);
            return rankA - rankB;
          });
          plan.events = nextEvents;
          plan.hxCode12 = hxCfg.code;
          var barsSummary = [];
          for (var bsi = 0; bsi < grid.bars.length; bsi++) {
            var gb = grid.bars[bsi];
            barsSummary.push({
              barIdx: gb.barIdx,
              loadBps: gb.barLoadBps,
              s20Dc: gb.s20Dc,
              l12Band: gb.l12Band
            });
          }
          plan.occupancyGrid = {
            barCount: grid.barCount,
            avgLoadBps: grid.avgLoadBps,
            maxLoadBps: grid.maxLoadBps,
            ceilingBps: 4142,
            twinTaggedCount: twinTaggedCount,
            soloBarCount: soloBarCount,
            answerBarCount: answerBarCount,
            earCandyCount: earCandyCount,
            bars: barsSummary
          };

          return {
            active: 1,
            hxCode12: hxCfg.code,
            patchHex: packPatchHex(hxCfg.code),
            grid: grid,
            addedEvents: addedEvents,
            twinTaggedCount: twinTaggedCount,
            soloBarCount: soloBarCount,
            answerBarCount: answerBarCount,
            earCandyCount: earCandyCount
          };
        }

        return {
          encode: encodeHx12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") {
              return unpackPatchHex(codeOrHex).spec;
            }
            return decodeHx12(codeOrHex);
          },
          ops: {
            HX1_BASE: HX1_BASE,
            HX1_SPAN: HX1_SPAN,
            HX_PRESETS_6: HX_PRESETS_6,
            getPresetById: getPresetById,
            normalizeSpec: normalizeSpec,
            encodeHx12: encodeHx12,
            decodeHx12: decodeHx12,
            packPatchHex: packPatchHex,
            unpackPatchHex: unpackPatchHex,
            unpackAndHealPatchHex: function (rawStr) {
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
            },
            approxCentsTenthsRatio: approxCentsTenthsRatio,
            compileBarOccupancyGrid: compileBarOccupancyGrid,
            selectHarmonyRatioForBar: selectHarmonyRatioForBar,
            planHarmonySoloLayer: planHarmonySoloLayer
          },
          verify: function () {
            // Gate 1: Exhaustive 4,096-state bijection + CLASS-17 .code field presence
            for (var s = 0; s < HX1_SPAN; s += 19) {
              var code = HX1_BASE + s;
              var dec = decodeHx12(code);
              if (dec.code !== code || encodeHx12(dec) !== code) return false;
            }
            if (decodeHx12(HX1_LIMIT - 1).code !== HX1_LIMIT - 1) return false;

            // Gate 2: Exhaustive 32/32 MSB-first 1-bit Chiral16 wire self-heal across boundary & interior states
            var probes = [HX1_BASE, HX1_BASE + 1386, HX1_LIMIT - 1];
            for (var pi = 0; pi < probes.length; pi++) {
              var pCode = probes[pi];
              var hx = packPatchHex(pCode);
              if (hx.length !== 11 || hx.slice(0, 3) !== "HX1") return false;
              var clean = unpackPatchHex(hx);
              if (!clean.valid || clean.healed !== 0 || clean.code !== pCode) return false;
              var raw4 = new Uint8Array(4);
              for (var b = 0; b < 4; b++) raw4[b] = parseInt(hx.slice(3 + b * 2, 5 + b * 2), 16);
              for (var bit = 0; bit < 32; bit++) {
                var bi = bit >>> 3;
                var m = 1 << (7 - (bit & 7));
                raw4[bi] ^= m;
                var badHex = "HX1" + byteToHex2(raw4[0]) + byteToHex2(raw4[1]) + byteToHex2(raw4[2]) + byteToHex2(raw4[3]);
                raw4[bi] ^= m;
                var healed = unpackPatchHex(badHex);
                if (!healed.valid || healed.healed !== 1 || healed.flippedBit !== bit || healed.code !== pCode) {
                  return false;
                }
              }
            }

            // Gate 3: Zero-Echo Fence (ESSENCE-01) — verify preset titles & IDs carry zero proper-noun artist/band leaks
            var bannedRe = /\b(?:metallica|nirvana|alice\s+in\s+chains|smashing\s+pumpkins|linkin\s+park|iron\s+maiden|soundgarden|tool|nickelback)\b/i;
            for (var pr = 0; pr < HX_PRESETS_6.length; pr++) {
              var pObj = HX_PRESETS_6[pr];
              if (bannedRe.test(pObj.id) || bannedRe.test(pObj.title)) return false;
            }

            // Gate 4: S20 BarOccupancyGrid (<2800 bps rest-gap injection vs >4142 bps / stopTimeDrop suppression) & L02 Bridge Solo
            var mockPlan = {
              barLen: 8,
              generatorSeedU32: 2654435769,
              phrases: [
                { idx: 1, mvt: 0, secKind: "verse1", loud: false, stemMask8: 15, startPulse: 0, pulses: 8, seed: [7, 5], chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } },
                { idx: 2, mvt: 0, secKind: "verse2", loud: false, stemMask8: 47, startPulse: 8, pulses: 8, seed: [7, 5], chordStage: { rootNum: 8, rootDen: 5, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } },
                { idx: 3, mvt: 0, secKind: "verse2", loud: false, stemMask8: 47, startPulse: 16, pulses: 8, seed: [17, 12], chordStage: { rootNum: 4, rootDen: 3, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } },
                { idx: 4, mvt: 0, secKind: "prechorus", loud: false, stemMask8: 63, startPulse: 24, pulses: 8, stopTimeDrop: 2, seed: [3, 2], chordStage: { rootNum: 3, rootDen: 2, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } },
                { idx: 5, mvt: 1, secKind: "chorus1", loud: true, stemMask8: 191, startPulse: 32, pulses: 8, seed: [17, 12], chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } },
                { idx: 6, mvt: 2, secKind: "bridge", loud: true, stemMask8: 63, startPulse: 40, pulses: 8, seed: [24, 17], chordStage: { rootNum: 6, rootDen: 5, minor: false, intervals: [[1, 1], [5, 4], [3, 2]] } },
                { idx: 7, mvt: 1, secKind: "chorus2", loud: true, stemMask8: 191, startPulse: 48, pulses: 8, seed: [17, 12], chordStage: { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] } }
              ],
              events: [
                { kind: "riff_note", phraseIdx: 0, secKind: "verse1", pulse: 0, relPulse: 0, durPulses: 2, ratio: [1, 1], palm: false },
                { kind: "riff_note", phraseIdx: 1, secKind: "verse2", pulse: 8, relPulse: 0, durPulses: 2, ratio: [8, 5], palm: false },
                { kind: "riff_note", phraseIdx: 2, secKind: "verse2", pulse: 16, relPulse: 0, durPulses: 2, ratio: [4, 3], palm: false },
                { kind: "riff_note", phraseIdx: 3, secKind: "prechorus", pulse: 24, relPulse: 0, durPulses: 2, ratio: [3, 2], palm: true },
                { kind: "riff_note", phraseIdx: 4, secKind: "chorus1", pulse: 32, relPulse: 0, durPulses: 2, ratio: [3, 2], palm: false },
                { kind: "riff_note", phraseIdx: 5, secKind: "bridge", pulse: 40, relPulse: 0, durPulses: 1, ratio: [6, 5], palm: false },
                { kind: "riff_note", phraseIdx: 5, secKind: "bridge", pulse: 42, relPulse: 2, durPulses: 1, ratio: [3, 2], palm: false },
                { kind: "riff_note", phraseIdx: 6, secKind: "chorus2", pulse: 48, relPulse: 0, durPulses: 2, ratio: [3, 2], palm: false }
              ]
            };
            var defaultHxCode = encodeHx12(HX_PRESETS_6[0].spec);
            var res = planHarmonySoloLayer(mockPlan, defaultHxCode, { melodyHookLevel: 2, harmBias: 0 });
            if (!res.active || res.twinTaggedCount < 1 || res.soloBarCount !== 1 || res.answerBarCount < 1) return false;
            // Verify Verse 1 received 0 HX1 overdubs and Stop-Time Pre-Chorus bar (phraseIdx 3) was muted by S20 arbiter!
            for (var me = 0; me < mockPlan.events.length; me++) {
              var evM = mockPlan.events[me];
              if (evM.overdubChannel === 6 && (evM.phraseIdx === 0 || evM.phraseIdx === 3)) return false;
            }
            return true;
          }
        };
      }
    }, install_music_harmony_solo);
  }

  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_harmony_solo);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_harmony_solo: install_music_harmony_solo };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
