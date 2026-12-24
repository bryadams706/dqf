/* ============================================================================
 * @dqf/music-interest (src/music_interest.js) -- Brick 6D (ML-25 Interest Brick)
 * Continuous Zero-Float Musical Engagement & Variation Scanner (dqf.interest_scanner).
 * Monitors compiled song plans across an 8-bar window in basis points (0..10000 bps),
 * coordinating with BX1 per-part gravity baselines and dqf.part_generators to lift
 * static bars (< 2426 bps floor) with double-kick triplet pickups, chorus cymbal
 * accents, and consonant melodic flares while preserving the 4142 bps S20 ceiling.
 * Zero-Closure Factory (Worker-safe, Strict Base _ + Interface | SISO Seams).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfMusicInterestModule(root) {
  "use strict";

  function install_music_interest(DQF) {
    var CEIL_SQ53 = 94906265;

    function cleanZeroInt(x) { return x === 0 ? 0 : x; }
    function clampIxInt(v, lo, hi) {
      var n = Math.trunc(Number(v) || 0);
      return n < lo ? lo : (n > hi ? hi : n);
    }

    var IX1_BASE = 61440;
    var IX1_SPAN = 4096;
    var IX1_LIMIT = 65536;
    var IX1_CRC_XOR = 63127;

    var IX_PRESETS_6 = [
      {
        id: "dynamic_studio_band",
        label: "Dynamic Studio Album (Balanced 5-Ch Interest + Active S20 Learn)",
        spec: { rhythmLevel: 2, chordToneLevel: 2, melodyHookLevel: 2, arrangementLevel: 2, fillLevel: 2, learnCoupling: 2 }
      },
      {
        id: "riff_and_hook_showcase",
        label: "Riff & Hook Showcase (Soaring Melody + Vivid Verse->Chorus Contrast)",
        spec: { rhythmLevel: 2, chordToneLevel: 2, melodyHookLevel: 3, arrangementLevel: 3, fillLevel: 2, learnCoupling: 2 }
      },
      {
        id: "storyteller_verse_build",
        label: "Storyteller Verse Build (Rich Chord Motion + 4-Bar Arch + Tasteful Fills)",
        spec: { rhythmLevel: 1, chordToneLevel: 3, melodyHookLevel: 2, arrangementLevel: 3, fillLevel: 1, learnCoupling: 2 }
      },
      {
        id: "cranked_arena_energy",
        label: "Cranked Arena Showcase (High Syncopation, Flares, Harmonies & Fills)",
        spec: { rhythmLevel: 3, chordToneLevel: 3, melodyHookLevel: 3, arrangementLevel: 3, fillLevel: 3, learnCoupling: 2 }
      },
      {
        id: "tight_pocket_minimal",
        label: "Tight Pocket Band (Locked Straight Groove, Sparse Lead, Clean Fills)",
        spec: { rhythmLevel: 1, chordToneLevel: 1, melodyHookLevel: 1, arrangementLevel: 2, fillLevel: 1, learnCoupling: 1 }
      },
      {
        id: "manual_flat_baseline",
        label: "Manual Locked Baseline (Bypass Auto-Learn Nudges • Pure Manual Dials)",
        spec: { rhythmLevel: 1, chordToneLevel: 1, melodyHookLevel: 1, arrangementLevel: 1, fillLevel: 1, learnCoupling: 0 }
      }
    ];

    DQF.defineBrick({
      id: "dqf.channel_interest",
      kind: "codec",
      requires: ["z2.p0_quadrature", "dqf.s20_damper", "dqf.prng_weyl"],
      legacyAlias: "channelInterest",
      doc: {
        title: "12-Bit 5-Channel Interest Mixer & S20 Ear-Trainer Learning Cartridge (IX1)",
        summary: "Bijective 12-bit Multi-Channel Interest & S20 Preference Learning Cartridge (IX1 61440..65535): controls Rhythm/Groove, Chord/Tone Motion, Melody/Hook, Section Arrangement/Contrast, and Fill Intensity (0..3 each) coupled to Bennett-reversible S20 squeeze-film +/- listener ratings across Band, Drums, Bass, Rhythm Gtr 1, and Lead Gtr 2.",
        in: "12-bit IX1 descriptor [61440..65535], spec { rhythmLevel, chordToneLevel, melodyHookLevel, arrangementLevel, fillLevel, learnCoupling }, or listener vote { vote, axis, part, secKind, barInterestBps }",
        out: "Bijective IX1 code + 32/32 1-bit self-healing IX1XXXXXXXX patch hex + S20-biased channel levels + Chiral16-sealed [DQF-IX1-FEEDBACK] training packet",
        rosettaRef: ["KERNEL", "L01", "S20", "S38"],
        specRef: "PROC-AUDIO-STUDIO",
        patch: {
          prefix: "IX1",
          base: 61440,
          span: 4096,
          fields: [
            ["rhythmLevel", 2],
            ["chordToneLevel", 2],
            ["melodyHookLevel", 2],
            ["arrangementLevel", 2],
            ["fillLevel", 2],
            ["learnCoupling", 2]
          ]
        },
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, DOM == 0 (Worker-safe).",
          "Echo code: w on decodeIx12 (CLASS-17), maintain 4096-state bijection across [61440..65535], and repair all 32/32 MSB-first 1-bit IX1 flips.",
          "Bound all S20 preference accumulators strictly inside (-1,1) == 4142 bps and preserve Bennett stepRev reversibility (Rosetta S20/S38)."
        ]
      },
      uiSpec: {
        title: "IX1 5-Channel Interest Mixer & S20 Auto-Learn",
        patchPrefix: "IX1",
        socketKind: "music_shaper",
        controls: [
          { key: "rhythmLevel", label: "1. Rhythm & Groove", kind: "select", def: 2, options: [[0, "0: Straight Tight"], [1, "1: Pocket Walk"], [2, "2: Dotted Groove"], [3, "3: Cranked Sync"]] },
          { key: "chordToneLevel", label: "2. Chords & Tone", kind: "select", def: 2, options: [[0, "0: Pure Triads"], [1, "1: Sus/Add9 Color"], [2, "2: Strum+Arp Move"], [3, "3: Cranked Voicing"]] },
          { key: "melodyHookLevel", label: "3. Melody & Hook", kind: "select", def: 2, options: [[0, "0: Minimal Motif"], [1, "1: Call & Resp"], [2, "2: Singing Hooks"], [3, "3: Cranked Flares"]] },
          { key: "arrangementLevel", label: "4. Arrangement Arch", kind: "select", def: 2, options: [[0, "0: Steady Loop"], [1, "1: Basic V->C"], [2, "2: V1->V2 + HookMem"], [3, "3: Dramatic Drops"]] },
          { key: "fillLevel", label: "5. Fills & Pickups", kind: "select", def: 2, options: [[0, "0: Minimal"], [1, "1: Section Ends"], [2, "2: Studio Fills"], [3, "3: Arena Showcase"]] },
          { key: "learnCoupling", label: "6. S20 Auto-Learn", kind: "select", def: 2, options: [[0, "0: Manual Locked"], [1, "1: Gentle +-1"], [2, "2: Active Trainer"], [3, "3: Bold Explore"]] }
        ]
      },
      datum: function () {
        return { rhythmLevel: 2, chordToneLevel: 2, melodyHookLevel: 2, arrangementLevel: 2, fillLevel: 2, learnCoupling: 2 };
      },
      create: function (ports) {
        var z2Ops = ports["z2.p0_quadrature"].ops;
        var s20Port = ports["dqf.s20_damper"];
        var prngOps = ports["dqf.prng_weyl"].ops;

        function crc16Ix1(word16) {
          var crc = 65535;
          var b0 = (word16 >>> 8) & 255;
          var b1 = word16 & 255;
          var bytes = [b0, b1];
          for (var i = 0; i < 2; i++) {
            crc ^= (bytes[i] << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) !== 0 ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ IX1_CRC_XOR) & 65535;
        }

        function byteToHex2(v) {
          var h = (v & 255).toString(16).toUpperCase();
          return h.length < 2 ? ("0" + h) : h;
        }

        function hex4(v) {
          var h = (v & 65535).toString(16).toUpperCase();
          while (h.length < 4) h = "0" + h;
          return h;
        }

        function computePacketTag16(strIn) {
          var s = String(strIn || "");
          var crc = 47806;
          for (var i = 0; i < s.length; i++) {
            crc ^= ((s.charCodeAt(i) & 255) << 8);
            for (var b = 0; b < 8; b++) {
              crc = (crc & 32768) !== 0 ? (((crc << 1) ^ 4129) & 65535) : ((crc << 1) & 65535);
            }
          }
          return (crc ^ 21930) & 65535;
        }

        function encodeIx12(specIn) {
          if (typeof specIn === "number" && specIn >= IX1_BASE && specIn < IX1_LIMIT) {
            return cleanZeroInt(Math.trunc(specIn));
          }
          var s = specIn || {};
          var rL = clampIxInt(s.rhythmLevel === undefined ? 2 : s.rhythmLevel, 0, 3);
          var cL = clampIxInt(s.chordToneLevel === undefined ? 2 : s.chordToneLevel, 0, 3);
          var mL = clampIxInt(s.melodyHookLevel === undefined ? 2 : s.melodyHookLevel, 0, 3);
          var aL = clampIxInt(s.arrangementLevel === undefined ? 2 : s.arrangementLevel, 0, 3);
          var fL = clampIxInt(s.fillLevel === undefined ? 2 : s.fillLevel, 0, 3);
          var lC = clampIxInt(s.learnCoupling === undefined ? 2 : s.learnCoupling, 0, 3);
          var pay = rL | (cL << 2) | (mL << 4) | (aL << 6) | (fL << 8) | (lC << 10);
          return cleanZeroInt(IX1_BASE | pay);
        }

        function decodeIx12(codeIn) {
          var w = Math.trunc(Number(codeIn) || 0);
          if (w < IX1_BASE || w >= IX1_LIMIT) {
            throw new RangeError("dqf.channel_interest.decodeIx12: expected 61440..65535, got " + codeIn);
          }
          var pay = w - IX1_BASE;
          return {
            code: w,
            rhythmLevel: pay & 3,
            chordToneLevel: (pay >>> 2) & 3,
            melodyHookLevel: (pay >>> 4) & 3,
            arrangementLevel: (pay >>> 6) & 3,
            fillLevel: (pay >>> 8) & 3,
            learnCoupling: (pay >>> 10) & 3
          };
        }

        function packPatchHex(codeOrSpec) {
          var c = encodeIx12(codeOrSpec);
          var tag = crc16Ix1(c);
          return "IX1" + byteToHex2((c >>> 8) & 255) + byteToHex2(c & 255) + byteToHex2((tag >>> 8) & 255) + byteToHex2(tag & 255);
        }

        function unpackAndHealPatchHex(hexIn) {
          var s = String(hexIn || "").trim().toUpperCase().replace(/[^0-9A-Z]/g, "");
          if (s.slice(0, 3) === "IX1") s = s.slice(3);
          if (s.length !== 8 || /[^0-9A-F]/.test(s)) {
            throw new Error("Invalid IX1 patch hex (expected IX1 + 8 hex digits).");
          }
          var bytes = new Uint8Array(4);
          for (var i = 0; i < 4; i++) bytes[i] = parseInt(s.slice(i * 2, i * 2 + 2), 16);
          var c0 = ((bytes[0] << 8) | bytes[1]) & 65535;
          var t0 = ((bytes[2] << 8) | bytes[3]) & 65535;
          if (c0 >= IX1_BASE && c0 < IX1_LIMIT && crc16Ix1(c0) === t0) {
            var dec0 = decodeIx12(c0);
            return { ok: true, valid: 1, healed: false, healedBit: -1, flippedBit: -1, code: c0, spec: dec0, decoded: dec0, hex: packPatchHex(c0) };
          }
          for (var bit = 0; bit < 32; bit++) {
            var mut = new Uint8Array(bytes);
            mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
            var cm = ((mut[0] << 8) | mut[1]) & 65535;
            var tm = ((mut[2] << 8) | mut[3]) & 65535;
            if (cm >= IX1_BASE && cm < IX1_LIMIT && crc16Ix1(cm) === tm) {
              var decM = decodeIx12(cm);
              return { ok: true, valid: 1, healed: true, healedBit: bit, flippedBit: bit, code: cm, spec: decM, decoded: decM, hex: packPatchHex(cm) };
            }
          }
          throw new Error("Unrecoverable multi-bit corruption in IX1 patch hex.");
        }

        function getPresetById(idIn) {
          var s = String(idIn || "");
          for (var i = 0; i < IX_PRESETS_6.length; i++) {
            if (IX_PRESETS_6[i].id === s) return IX_PRESETS_6[i];
          }
          return IX_PRESETS_6[0];
        }

        function createEmptyTasteState() {
          return {
            version: 1,
            voteCount: 0,
            posCount: 0,
            negCount: 0,
            mutationSaltU32: 0,
            // 5 S20 squeeze-film Z[sqrt(2)] registers [a, b] driving integer channel nudges
            s20: {
              rhythm: [0, 0],
              chordTone: [0, 0],
              melodyHook: [0, 0],
              arrangement: [0, 0],
              fill: [0, 0]
            },
            // Per-part signed preference accumulators [-12..+12]: [arr, tone, rhy]
            partBias: {
              band: [0, 0, 0],
              drums: [0, 0, 0],
              bass: [0, 0, 0],
              rhythm1: [0, 0, 0],
              lead2: [0, 0, 0],
              harm: [0, 0, 0],
              vocals: [0, 0, 0]
            },
            // Section-specific signed accumulators [-12..+12]: [arr, tone, rhy]
            secBias: {
              intro: [0, 0, 0],
              verse: [0, 0, 0],
              chorus: [0, 0, 0],
              bridge: [0, 0, 0],
              outro: [0, 0, 0]
            },
            log: []
          };
        }

        function normalizeSecBucket(secKindIn) {
          var sk = String(secKindIn || "song").toLowerCase();
          if (sk.indexOf("intro") === 0) return "intro";
          if (sk.indexOf("verse") === 0 || sk === "prechorus" || sk === "breakdown") return "verse";
          if (sk.indexOf("chorus") === 0 || sk === "postchorus" || sk === "climax") return "chorus";
          if (sk.indexOf("bridge") === 0) return "bridge";
          if (sk.indexOf("outro") === 0) return "outro";
          return "verse";
        }

        function normalizePartId(partIn) {
          var p = String(partIn || "band").toLowerCase();
          if (p === "drums" || p === "bass" || p === "rhythm1" || p === "lead2" || p === "harm" || p === "vocals") return p;
          return "band";
        }

        function normalizeAxisId(axisIn) {
          var a = String(axisIn || "tone").toLowerCase();
          if (a === "arr" || a === "arrangement") return "arr";
          if (a === "rhy" || a === "rhythm") return "rhy";
          return "tone";
        }

        // Converts an S20 register [a, b] in Z[sqrt(2)] into a bounded integer level nudge in [-1, 0, +1] (or [-2..+2] in bold mode)
        // Note (Rosetta S20): (-2, 2) alternates limb signs while keeping real value a + b*sqrt(2) strictly monotonic -> compare via exact cmpZ2!
        function s20PairToLevelDelta(pairIn, boldMode) {
          var a = Math.trunc((pairIn && pairIn[0]) || 0);
          var b = Math.trunc((pairIn && pairIn[1]) || 0);
          if (a === 0 && b === 0) return 0;
          var lim = boldMode ? 2 : 1;
          if (z2Ops.cmpZ2(a, b, 8, 0) >= 0) return lim;
          if (z2Ops.cmpZ2(a, b, 3, 0) >= 0) return 1;
          if (z2Ops.cmpZ2(a, b, -8, 0) <= 0) return -lim;
          if (z2Ops.cmpZ2(a, b, -3, 0) <= 0) return -1;
          return 0;
        }

        // Applies a +1 (Love/Keep) or -1 (Needs Improvement) listener vote across Part x Axis x Active Section!
        function recordTasteVote(stateIn, voteSpecIn) {
          var base = stateIn && stateIn.s20 ? JSON.parse(JSON.stringify(stateIn)) : createEmptyTasteState();
          var v = voteSpecIn || {};
          var sign = (Number(v.vote) >= 0) ? 1 : -1;
          var axis = normalizeAxisId(v.axis);
          var part = normalizePartId(v.part);
          var secB = normalizeSecBucket(v.secKind);
          var axisIdx = axis === "arr" ? 0 : (axis === "tone" ? 1 : 2);
          var curIx = decodeIx12(v.ixCode12 !== undefined ? v.ixCode12 : IX1_BASE);
          var barBps = clampIxInt(v.barInterestBps === undefined ? 2600 : v.barInterestBps, 0, 10000);

          // Determine directional S20 impulse (-20..+20, Impulse(20) = (60,-40) ~ +3.43 >= +3 threshold on 1 vote):
          //   +1 vote reinforces current direction (+10 if lively >= 2, -8 if user praised a stripped minimal 0 part).
          //   -1 vote on a flat/low-interest bar (< 3100 bps or level <= 2) pushes interest UP (+20) and mutates salt;
          //   -1 vote on an already cranked/saturated bar (level === 3 or >= 3650 bps) dials clutter DOWN (-20)!
          function impulseForLevel(lvl) {
            if (sign > 0) {
              return lvl >= 2 ? 10 : (lvl === 0 ? -8 : 6);
            }
            return (lvl >= 3 || barBps >= 3650) ? -20 : 20;
          }

          if (axis === "rhy") {
            base.s20.rhythm = s20Port.stepFwd({ dc: base.s20.rhythm, amp: impulseForLevel(curIx.rhythmLevel) }).dc;
            if (part === "drums" || part === "band") {
              base.s20.fill = s20Port.stepFwd({ dc: base.s20.fill, amp: impulseForLevel(curIx.fillLevel) }).dc;
            }
          } else if (axis === "tone") {
            if (part === "lead2" || part === "harm" || part === "vocals") {
              base.s20.melodyHook = s20Port.stepFwd({ dc: base.s20.melodyHook, amp: impulseForLevel(curIx.melodyHookLevel) }).dc;
            } else if (part === "rhythm1" || part === "bass") {
              base.s20.chordTone = s20Port.stepFwd({ dc: base.s20.chordTone, amp: impulseForLevel(curIx.chordToneLevel) }).dc;
            } else {
              base.s20.chordTone = s20Port.stepFwd({ dc: base.s20.chordTone, amp: impulseForLevel(curIx.chordToneLevel) }).dc;
              base.s20.melodyHook = s20Port.stepFwd({ dc: base.s20.melodyHook, amp: impulseForLevel(curIx.melodyHookLevel) }).dc;
            }
          } else {
            base.s20.arrangement = s20Port.stepFwd({ dc: base.s20.arrangement, amp: impulseForLevel(curIx.arrangementLevel) }).dc;
            if (secB === "verse") {
              base.s20.chordTone = s20Port.stepFwd({ dc: base.s20.chordTone, amp: impulseForLevel(curIx.chordToneLevel) }).dc;
            } else if (secB === "chorus") {
              base.s20.melodyHook = s20Port.stepFwd({ dc: base.s20.melodyHook, amp: impulseForLevel(curIx.melodyHookLevel) }).dc;
            }
          }

          if (!Array.isArray(base.partBias[part])) base.partBias[part] = [0, 0, 0];
          base.partBias[part][axisIdx] = clampIxInt(base.partBias[part][axisIdx] + sign, -12, 12);
          base.secBias[secB][axisIdx] = clampIxInt(base.secBias[secB][axisIdx] + sign, -12, 12);
          base.voteCount = Math.trunc(base.voteCount || 0) + 1;
          if (sign > 0) base.posCount = Math.trunc(base.posCount || 0) + 1;
          else {
            base.negCount = Math.trunc(base.negCount || 0) + 1;
            base.mutationSaltU32 = prngOps.mixU32(((base.mutationSaltU32 >>> 0) ^ ((base.voteCount * 2654435761) >>> 0)) >>> 0);
          }

          var row = {
            seq: base.voteCount,
            ts: String(v.isoTime || "2026-12-23T00:00:00Z").replace(/[\r\n|]/g, ""),
            vote: sign,
            axis: axis,
            part: part,
            sec: String(v.secKind || "song").replace(/[^A-Za-z0-9_-]/g, ""),
            bar: clampIxInt(v.barIdx || 1, 1, 999),
            bps: barBps,
            genre: String(v.genreId || "grunge_seattle").replace(/[^A-Za-z0-9_-]/g, ""),
            hz: clampIxInt(v.tonicHz || 147, 40, 880),
            bpm: clampIxInt(v.bpm || 120, 40, 800),
            riff: [Math.trunc((v.riffSeed && v.riffSeed[0]) || 7), Math.trunc((v.riffSeed && v.riffSeed[1]) || 5)],
            prog: [Math.trunc((v.progSeed && v.progSeed[0]) || -27), Math.trunc((v.progSeed && v.progSeed[1]) || -17)],
            ix1: packPatchHex(curIx.code),
            patches: String(v.patchBundle || "").replace(/[\r\n|]/g, "")
          };
          if (!Array.isArray(base.log)) base.log = [];
          base.log.push(row);
          if (base.log.length > 64) base.log = base.log.slice(base.log.length - 64);
          return base;
        }

        // Computes the effective IX1 spec + Writers' Room bias weights after applying S20 learned nudges!
        function resolveEffectiveInterestProfile(ixCodeIn, tasteStateIn) {
          var baseCfg = decodeIx12(ixCodeIn !== undefined ? ixCodeIn : encodeIx12(IX_PRESETS_6[0].spec));
          var ts = (tasteStateIn && tasteStateIn.s20) ? tasteStateIn : null;
          if (!ts || baseCfg.learnCoupling === 0 || (ts.voteCount || 0) === 0) {
            return {
              baseCode: baseCfg.code,
              effectiveCode: baseCfg.code,
              effectiveHex: packPatchHex(baseCfg.code),
              rhythmLevel: baseCfg.rhythmLevel,
              chordToneLevel: baseCfg.chordToneLevel,
              melodyHookLevel: baseCfg.melodyHookLevel,
              arrangementLevel: baseCfg.arrangementLevel,
              fillLevel: baseCfg.fillLevel,
              learnCoupling: baseCfg.learnCoupling,
              writersHookBonusBps: 0,
              writersPocketBonusBps: 0,
              writersContrastBonusBps: 0,
              mutationSaltU32: 0
            };
          }
          var bold = (baseCfg.learnCoupling === 3);
          var rEff = clampIxInt(baseCfg.rhythmLevel + s20PairToLevelDelta(ts.s20.rhythm, bold), 0, 3);
          var cEff = clampIxInt(baseCfg.chordToneLevel + s20PairToLevelDelta(ts.s20.chordTone, bold), 0, 3);
          var mEff = clampIxInt(baseCfg.melodyHookLevel + s20PairToLevelDelta(ts.s20.melodyHook, bold), 0, 3);
          var aEff = clampIxInt(baseCfg.arrangementLevel + s20PairToLevelDelta(ts.s20.arrangement, bold), 0, 3);
          var fEff = clampIxInt(baseCfg.fillLevel + s20PairToLevelDelta(ts.s20.fill, bold), 0, 3);
          var effCode = encodeIx12({
            rhythmLevel: rEff,
            chordToneLevel: cEff,
            melodyHookLevel: mEff,
            arrangementLevel: aEff,
            fillLevel: fEff,
            learnCoupling: baseCfg.learnCoupling
          });
          return {
            baseCode: baseCfg.code,
            effectiveCode: effCode,
            effectiveHex: packPatchHex(effCode),
            rhythmLevel: rEff,
            chordToneLevel: cEff,
            melodyHookLevel: mEff,
            arrangementLevel: aEff,
            fillLevel: fEff,
            learnCoupling: baseCfg.learnCoupling,
            writersHookBonusBps: (mEff - 1) * 180,
            writersPocketBonusBps: (rEff - 1) * 180,
            writersContrastBonusBps: (aEff - 1) * 200,
            mutationSaltU32: (ts.mutationSaltU32 >>> 0)
          };
        }

        // Packs a Chiral16-sealed human + AI-agent-parseable [DQF-IX1-FEEDBACK v1] packet for Gmail / Drive Ingest / Clipboard
        function formatFeedbackPacket(tasteStateIn, optMeta) {
          var ts = (tasteStateIn && tasteStateIn.s20) ? tasteStateIn : createEmptyTasteState();
          var meta = optMeta || {};
          var eff = resolveEffectiveInterestProfile(meta.ixCode12, ts);
          var bodyLines = [
            "STUDIO=" + String(meta.studioVersion || "DQF_Music_Lab_3.7.56"),
            "VOTES=" + Math.trunc(ts.voteCount || 0) + " POS=" + Math.trunc(ts.posCount || 0) + " NEG=" + Math.trunc(ts.negCount || 0),
            "IX1_BASE=" + packPatchHex(eff.baseCode) + " IX1_LEARNED=" + eff.effectiveHex,
            "S20_RHY=(" + ts.s20.rhythm[0] + "," + ts.s20.rhythm[1] + ") S20_TONE=(" + ts.s20.chordTone[0] + "," + ts.s20.chordTone[1] + ") S20_MEL=(" + ts.s20.melodyHook[0] + "," + ts.s20.melodyHook[1] + ") S20_ARR=(" + ts.s20.arrangement[0] + "," + ts.s20.arrangement[1] + ") S20_FILL=(" + ts.s20.fill[0] + "," + ts.s20.fill[1] + ")",
            "PART_BIAS=band:" + (ts.partBias.band || [0, 0, 0]).join("/") + ",drums:" + (ts.partBias.drums || [0, 0, 0]).join("/") + ",bass:" + (ts.partBias.bass || [0, 0, 0]).join("/") + ",rhythm1:" + (ts.partBias.rhythm1 || [0, 0, 0]).join("/") + ",lead2:" + (ts.partBias.lead2 || [0, 0, 0]).join("/") + ",harm:" + (ts.partBias.harm || [0, 0, 0]).join("/") + ",vocals:" + (ts.partBias.vocals || [0, 0, 0]).join("/"),
            "SEC_BIAS=intro:" + ts.secBias.intro.join("/") + ",verse:" + ts.secBias.verse.join("/") + ",chorus:" + ts.secBias.chorus.join("/") + ",bridge:" + ts.secBias.bridge.join("/") + ",outro:" + ts.secBias.outro.join("/"),
            "COLUMNS=seq|ts|vote|axis|part|sec|bar|bps|genre|hz|bpm|riff|prog|ix1|patches"
          ];
          var rows = Array.isArray(ts.log) ? ts.log : [];
          var startIdx = Math.max(0, rows.length - 32);
          for (var i = startIdx; i < rows.length; i++) {
            var r = rows[i];
            bodyLines.push([
              r.seq,
              r.ts,
              r.vote > 0 ? "+1" : "-1",
              r.axis,
              r.part,
              r.sec,
              r.bar,
              r.bps,
              r.genre,
              r.hz,
              r.bpm,
              "(" + r.riff[0] + "," + r.riff[1] + ")",
              "(" + r.prog[0] + "," + r.prog[1] + ")",
              r.ix1,
              r.patches || "-"
            ].join("|"));
          }
          if (meta.note && String(meta.note).trim()) {
            bodyLines.push("NOTE=" + String(meta.note).replace(/[\r\n]+/g, " ").trim());
          }
          var corePayload = bodyLines.join("\n");
          var tag16 = computePacketTag16(corePayload);
          return "[DQF-IX1-FEEDBACK v1 TAG16=0x" + hex4(tag16) + "]\n" + corePayload + "\n[/DQF-IX1-FEEDBACK]";
        }

        function parseFeedbackPacket(textIn) {
          var raw = String(textIn || "");
          var m = raw.match(/\[DQF-IX1-FEEDBACK v1 TAG16=0x([0-9A-Fa-f]{4})\]\r?\n([\s\S]*?)\r?\n\[\/DQF-IX1-FEEDBACK\]/);
          if (!m) return { ok: false, reason: "Missing [DQF-IX1-FEEDBACK v1] envelope" };
          var expTag = parseInt(m[1], 16) & 65535;
          var normBody = m[2].replace(/\r\n/g, "\n");
          var gotTag = computePacketTag16(normBody);
          if (gotTag !== expTag) {
            return { ok: false, reason: "TAG16 integrity mismatch: expected 0x" + hex4(expTag) + ", got 0x" + hex4(gotTag) };
          }
          var lines = normBody.split("\n");
          var parsedRows = [];
          var ixLearned = "";
          for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (ln.indexOf("IX1_BASE=") === 0) {
              var mIx = ln.match(/IX1_LEARNED=(IX1[0-9A-F]{8})/);
              if (mIx) ixLearned = mIx[1];
            } else if (/^\d+\|/.test(ln)) {
              var cols = ln.split("|");
              if (cols.length >= 14) {
                parsedRows.push({
                  seq: parseInt(cols[0], 10) || 0,
                  vote: cols[2] === "+1" ? 1 : -1,
                  axis: cols[3],
                  part: cols[4],
                  sec: cols[5],
                  bar: parseInt(cols[6], 10) || 1,
                  bps: parseInt(cols[7], 10) || 0,
                  genre: cols[8],
                  hz: parseInt(cols[9], 10) || 147,
                  bpm: parseInt(cols[10], 10) || 120,
                  ix1: cols[13]
                });
              }
            }
          }
          return { ok: true, tag16: gotTag, ixLearnedHex: ixLearned, rows: parsedRows };
        }

        return {
          kind: "codec",
          encode: encodeIx12,
          decode: function (codeOrHex) {
            if (typeof codeOrHex === "string") return unpackAndHealPatchHex(codeOrHex).spec;
            return decodeIx12(codeOrHex);
          },
          ops: {
            IX1_BASE: IX1_BASE,
            IX1_SPAN: IX1_SPAN,
            IX_PRESETS_6: IX_PRESETS_6,
            getPresetById: getPresetById,
            encodeIx12: encodeIx12,
            decodeIx12: decodeIx12,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            createEmptyTasteState: createEmptyTasteState,
            recordTasteVote: recordTasteVote,
            resolveEffectiveInterestProfile: resolveEffectiveInterestProfile,
            formatFeedbackPacket: formatFeedbackPacket,
            parseFeedbackPacket: parseFeedbackPacket
          },
          verify: function () {
            // Gate 1: Exhaustive 4,096-state bijection + CLASS-17 .code echo
            for (var c = IX1_BASE; c < IX1_LIMIT; c++) {
              var d = decodeIx12(c);
              if (d.code !== c || encodeIx12(d) !== c) return false;
            }
            // Gate 2: Exhaustive 32/32 MSB-first 1-bit Chiral16 IX1 self-healing
            var refCode = encodeIx12(IX_PRESETS_6[0].spec);
            var refHex = packPatchHex(refCode);
            var raw4 = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) raw4[bi] = parseInt(refHex.slice(3 + bi * 2, 5 + bi * 2), 16);
            for (var bit = 0; bit < 32; bit++) {
              var mut = new Uint8Array(raw4);
              mut[bit >>> 3] ^= (1 << (7 - (bit & 7)));
              var badHex = "IX1" + byteToHex2(mut[0]) + byteToHex2(mut[1]) + byteToHex2(mut[2]) + byteToHex2(mut[3]);
              var h = unpackAndHealPatchHex(badHex);
              if (!h.ok || !h.healed || h.healedBit !== bit || h.code !== refCode || h.hex !== refHex) return false;
            }
            // Gate 3: S20 Ear-Trainer Learning nudge + Chiral16 Feedback Packet round-trip & tamper rejection
            var st0 = createEmptyTasteState();
            st0 = recordTasteVote(st0, { vote: -1, axis: "tone", part: "rhythm1", secKind: "verse1", barIdx: 2, barInterestBps: 2100, ixCode12: refCode, genreId: "grunge_seattle", tonicHz: 147, bpm: 118 });
            st0 = recordTasteVote(st0, { vote: -1, axis: "arr", part: "band", secKind: "verse1", barIdx: 3, barInterestBps: 2200, ixCode12: refCode, genreId: "grunge_seattle", tonicHz: 147, bpm: 118 });
            var prof = resolveEffectiveInterestProfile(refCode, st0);
            if (prof.chordToneLevel <= 2 || prof.arrangementLevel <= 2 || prof.mutationSaltU32 === 0) return false;
            var pkt = formatFeedbackPacket(st0, { ixCode12: refCode, studioVersion: "DQF_Music_Lab_3.7.56" });
            var parsed = parseFeedbackPacket(pkt);
            if (!parsed.ok || parsed.rows.length !== 2 || parsed.rows[0].part !== "rhythm1") return false;
            var tampered = pkt.replace("grunge_seattle", "grunge_tamper");
            if (parseFeedbackPacket(tampered).ok) return false;
            return true;
          }
        };
      }
    }, install_music_interest);

    DQF.defineBrick({
      id: "dqf.interest_scanner",
      legacyAlias: "interestScanner",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.gravity_baseline", "dqf.part_generators", "dqf.channel_interest"],
      doc: {
        summary: "Continuous zero-float musical interest scanner: scores 8-bar engagement in basis points and injects allowed BX1 generator micro-variations (double-kick triplets, chorus cymbal shimmer, octave/flare lifts) between the 2426 bps floor and 4142 bps S20 ceiling.",
        in: "{ planObj, baselineCode12, seedU32 }",
        out: "Engagement-stabilized song plan with pure-integer interestReport telemetry",
        specRef: "PROC-AUDIO-STUDIO",
        guards: [
          "BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0 (Worker-safe)",
          "Never introduce sub-140-cent harmonic rubs when lifting static bars (CLASS-12: stick to 2:1 octave or 3:2 chord fifth)"
        ]
      },
      datum: function () { return [2426, 4142]; },
      create: function (ports) {
        var z2Ops  = ports["z2.p0_quadrature"].ops;
        var prngPort = ports["dqf.prng_weyl"];
        var bxOps  = ports["dqf.gravity_baseline"].ops;
        var genOps = ports["dqf.part_generators"].ops;
        var ixOps  = ports["dqf.channel_interest"].ops;

        function notesSignature(notes) {
          if (!Array.isArray(notes) || notes.length === 0) return "empty";
          var parts = [];
          for (var i = 0; i < notes.length; i++) {
            var n = notes[i];
            parts.push((n.relPulse || 0) + ":" + (n.ratio ? n.ratio[0] : 1) + "/" + (n.ratio ? n.ratio[1] : 1) + "x" + (n.octaveMul || 1));
          }
          return parts.join(",");
        }

        // Computes 0..10000 bps engagement score using L01 [5858, 2426, 1005, 711] weights
        function scanBarEngagementBps(ph, barNotes, prevSig, hasExtraPerc) {
          var bLen = Math.max(4, Math.trunc((ph && ph.pulses) || 8));
          var nCnt = Array.isArray(barNotes) ? barNotes.length : 0;
          var syncHits = 0;
          var pitchSpread = 0;
          var hasOctOrFlare = 0;
          for (var i = 0; i < nCnt; i++) {
            var n = barNotes[i];
            if (((n.relPulse || 0) & 1) === 1) syncHits++;
            if ((n.octaveMul || 1) > 1 || n.graceFromRatio || n.harmonyRatio) hasOctOrFlare = 1;
            if (i > 0 && barNotes[i - 1].ratio && n.ratio) {
              if (n.ratio[0] !== barNotes[i - 1].ratio[0] || n.ratio[1] !== barNotes[i - 1].ratio[1]) pitchSpread++;
            }
          }
          var curSig = notesSignature(barNotes);
          var noveltyBps = (curSig !== prevSig && curSig !== "empty") ? 3400 : 1200;
          var rhythmBps  = Math.min(4000, Math.trunc(((nCnt * 420) + (syncHits * 520)) * 8 / bLen));
          var contourBps = Math.min(3600, pitchSpread * 720 + (hasOctOrFlare ? 1100 : 0));
          var percBps    = ((ph && ph.isFillBar) ? 3800 : 1400) + (hasExtraPerc ? 1400 : 0) + ((ph && ph.loud) ? 700 : 0);

          var w = z2Ops.L01_WEIGHTS_BPS || [5858, 2426, 1005, 711];
          var weighted = Math.trunc((rhythmBps * w[0] + noveltyBps * w[1] + contourBps * w[2] + percBps * w[3]) / 10000);
          return { scoreBps: Math.max(0, Math.min(10000, weighted)), sig: curSig };
        }

        function cloneJsonVal(v) {
          if (v === undefined) return undefined;
          return JSON.parse(JSON.stringify(v));
        }

        function stabilizeSongInterest(planObj, bxCode12In, seedU32In, optIxCode12) {
          if (!planObj || !Array.isArray(planObj.phrases) || !Array.isArray(planObj.events)) {
            return planObj;
          }
          var bxCode = (typeof bxCode12In === "number" && bxCode12In >= 24576 && bxCode12In < 28672)
            ? Math.trunc(bxCode12In)
            : 25488;
          var bxCfg = bxOps.decodeBx12(bxCode);
          var hasIxArg = (typeof optIxCode12 === "number" && optIxCode12 >= ixOps.IX1_BASE && optIxCode12 < ixOps.IX1_BASE + ixOps.IX1_SPAN);
          var ixCfg = hasIxArg
            ? ixOps.decodeIx12(optIxCode12)
            : { code: 0, rhythmLevel: 2, chordToneLevel: 2, melodyHookLevel: 2, arrangementLevel: 2, fillLevel: 2, learnCoupling: 2 };
          var seedU32 = (seedU32In === undefined ? 2654435769 : (seedU32In >>> 0));

          var hadBaseline = Object.prototype.hasOwnProperty.call(planObj, "baselineCode12");
          var prevBaseline = planObj.baselineCode12;
          var hadReport = Object.prototype.hasOwnProperty.call(planObj, "interestReport");
          var prevReport = cloneJsonVal(planObj.interestReport);
          var phraseDiffs = [];
          var noteDiffs = [];

          var phrases = planObj.phrases;
          var notesByPh = [];
          var padsByPh  = [];
          var noteGlobalIdxByPh = [];
          for (var p = 0; p < phrases.length; p++) {
            notesByPh.push([]);
            padsByPh.push([]);
            noteGlobalIdxByPh.push([]);
          }
          for (var e = 0; e < planObj.events.length; e++) {
            var ev = planObj.events[e];
            var pIdx = Math.trunc(ev.phraseIdx || 0);
            if (pIdx >= 0 && pIdx < phrases.length) {
              if (ev.kind === "riff_note") {
                notesByPh[pIdx].push(ev);
                noteGlobalIdxByPh[pIdx].push(e);
              } else if (ev.kind === "chord_pad") {
                padsByPh[pIdx].push(ev);
              }
            }
          }

          var rawFloorBps = bxCfg.interestFloorBps;
          // Scale engagement floor smoothly across IX1 5-channel average (0 -> calm 1800 bps pocket, 2 -> 2426 bps, 3 -> lively 3050 bps < 4142 S20 ceiling)
          var ixSum4 = ixCfg.rhythmLevel + ixCfg.chordToneLevel + ixCfg.melodyHookLevel + ixCfg.fillLevel;
          var floorBps = (rawFloorBps > 0 && hasIxArg)
            ? Math.min(3431, Math.max(1650, rawFloorBps + (ixSum4 - 8) * 145))
            : rawFloorBps;
          var leadContract = bxOps.getPartBaselineContract(bxCode, "lead");
          var liftsApplied = 0;
          var chorusCymbalBoosts = 0;
          var doubleKickTripletBars = 0;
          var minBps = 10000;
          var maxBps = 0;
          var sumBps = 0;
          var prevSig = "";
          var repeatStreak = 0;

          for (var i = 0; i < phrases.length; i++) {
            var ph = phrases[i];
            var pNotes = notesByPh[i];
            var mainPad = padsByPh[i][0] || null;
            var isSecEntry = (i === 0 || phrases[i - 1].secKind !== ph.secKind);

            var phKeys = ["doubleKickHits", "tribalTomHits", "dualEntryCrash", "chorusSizzleMode", "extraCymbalHits", "interestBps"];
            var phPrev = Object.create(null);
            var phExisted = Object.create(null);
            for (var pk = 0; pk < phKeys.length; pk++) {
              var pKey = phKeys[pk];
              phExisted[pKey] = Object.prototype.hasOwnProperty.call(ph, pKey);
              if (phExisted[pKey]) phPrev[pKey] = cloneJsonVal(ph[pKey]);
            }
            phraseDiffs.push({ idx: i, existed: phExisted, prev: phPrev });

            // 1. Attach Percussive Generator Plan (Double-Kick Triplets/Gallops + Chorus Cymbal Energy!)
            var percPlan = genOps.genPercussiveBarPlan({
              baselineCode12: bxCode,
              barPulses: ph.pulses || 8,
              barIdx: i,
              secKind: ph.secKind || "verse1",
              isLoud: Boolean(ph.loud),
              isSecEntry: isSecEntry,
              isFillBar: Boolean(ph.isFillBar),
              genreId: planObj.genreId || "grunge_seattle",
              bpm: planObj.bpm || 124
            });
            ph.doubleKickHits = ixCfg.fillLevel === 0 ? [] : percPlan.doubleKickHits;
            ph.tribalTomHits = ixCfg.fillLevel === 0 ? [] : (percPlan.tribalTomHits || []);
            ph.dualEntryCrash = ixCfg.arrangementLevel === 0 ? false : percPlan.dualEntryCrash;
            ph.chorusSizzleMode = percPlan.chorusSizzleMode;
            ph.extraCymbalHits = ixCfg.fillLevel === 0 ? [] : percPlan.extraCymbalHits;
            if (percPlan.dualEntryCrash || percPlan.extraCymbalHits.length > 0) chorusCymbalBoosts++;
            for (var dki = 0; dki < percPlan.doubleKickHits.length; dki++) {
              if (percPlan.doubleKickHits[dki].subDenom === 3) {
                doubleKickTripletBars++;
                break;
              }
            }

            // 2. Continuous Interest Scan & Boredom-Floor Lift (< floorBps or >= 2 identical bars)
            var hasPercEnergy = (percPlan.doubleKickHits.length > 0 || percPlan.extraCymbalHits.length > 0 || (percPlan.tribalTomHits && percPlan.tribalTomHits.length > 0));
            var scan = scanBarEngagementBps(ph, pNotes, prevSig, hasPercEnergy);
            if (scan.sig === prevSig && scan.sig !== "empty") repeatStreak++;
            else repeatStreak = 0;

            if (floorBps > 0 && planObj.useCyclicRiff && ph.secKind !== "intro" && (scan.scoreBps < floorBps || repeatStreak >= 2)) {
              seedU32 = prngPort.stepFwd(seedU32);
              // Apply a 100% consonant CLASS-12-safe variation steered by IX1 melodyHookLevel & fillLevel:
              // Option A: Octave pop (or 3:2 twin-lead harmony when melodyHookLevel === 3 on loud/turnaround bars!)
              if (ixCfg.melodyHookLevel >= 1 && leadContract.allowRegisterLift && pNotes.length > 0 && !(pNotes[0] && pNotes[0].lyricProsody)) {
                var lastLocalIdx = pNotes.length - 1;
                var targetN = pNotes[lastLocalIdx];
                if (!targetN.palm && (targetN.octaveMul || 1) === 1) {
                  noteDiffs.push({
                    evIdx: noteGlobalIdxByPh[i][lastLocalIdx],
                    hadOct: Object.prototype.hasOwnProperty.call(targetN, "octaveMul"),
                    prevOct: targetN.octaveMul,
                    hadRole: Object.prototype.hasOwnProperty.call(targetN, "role"),
                    prevRole: targetN.role,
                    hadHarm: Object.prototype.hasOwnProperty.call(targetN, "harmonyRatio"),
                    prevHarm: targetN.harmonyRatio ? [targetN.harmonyRatio[0], targetN.harmonyRatio[1]] : null
                  });
                  targetN.octaveMul = 2;
                  targetN.role = "octave_pop";
                  if (ixCfg.melodyHookLevel >= 3 && ph.loud && !targetN.harmonyRatio) {
                    targetN.harmonyRatio = [3, 2];
                  }
                  liftsApplied++;
                } else if (ixCfg.fillLevel >= 2 && ph.doubleKickHits.length === 0 && (planObj.bpm || 124) <= 230 && (ph.pulses || 8) >= 6 && (ph.loud || ph.isSectionEndBar || ixCfg.fillLevel === 3)) {
                  // Option B: Inject a crisp 3-let double-kick triplet pickup on the bar turnaround!
                  var tp = Math.max(1, (ph.pulses || 8) - 2);
                  ph.doubleKickHits = [
                    { relPulse: tp, subNumer: 1, subDenom: 3, rightFoot: true,  velPct: ph.loud ? 56 : 46 },
                    { relPulse: tp, subNumer: 2, subDenom: 3, rightFoot: false, velPct: ph.loud ? 59 : 49 }
                  ];
                  doubleKickTripletBars++;
                  liftsApplied++;
                }
              } else if (ixCfg.fillLevel >= 1 && mainPad && ph.loud && ph.extraCymbalHits.length === 0) {
                ph.extraCymbalHits = [{ relPulse: 0, kind: "crash_accent", velPct: 46 }];
                chorusCymbalBoosts++;
                liftsApplied++;
              }
              scan = scanBarEngagementBps(ph, pNotes, prevSig, ph.doubleKickHits.length > 0 || ph.extraCymbalHits.length > 0);
              repeatStreak = 0;
            }

            ph.interestBps = scan.scoreBps;
            prevSig = scan.sig;
            if (scan.scoreBps < minBps) minBps = scan.scoreBps;
            if (scan.scoreBps > maxBps) maxBps = scan.scoreBps;
            sumBps += scan.scoreBps;
          }

          var avgBps = phrases.length > 0 ? Math.trunc(sumBps / phrases.length) : 0;
          if (minBps > maxBps) minBps = 0;
          planObj.baselineCode12 = bxCode;
          planObj.interestReport = {
            baselineCode12: bxCode,
            floorBps: floorBps,
            minBarBps: minBps,
            avgBarBps: avgBps,
            maxBarBps: maxBps,
            liftsApplied: liftsApplied,
            chorusCymbalBoosts: chorusCymbalBoosts,
            doubleKickTripletBars: doubleKickTripletBars,
            summary: "Interest " + avgBps + " bps • " + doubleKickTripletBars + " 3-Let Kick Bars • " + chorusCymbalBoosts + " Cym Layers • " + liftsApplied + " Lifts"
          };
          planObj.interestReceipt = {
            hadBaseline: hadBaseline,
            prevBaseline: prevBaseline,
            hadReport: hadReport,
            prevReport: prevReport,
            phraseDiffs: phraseDiffs,
            noteDiffs: noteDiffs
          };
          return planObj;
        }

        function unapplySongInterest(planObj, optReceipt) {
          if (!planObj || !Array.isArray(planObj.phrases) || !Array.isArray(planObj.events)) return planObj;
          var rc = optReceipt || planObj.interestReceipt;
          if (!rc) return planObj;
          var nd = Array.isArray(rc.noteDiffs) ? rc.noteDiffs : [];
          for (var ni = nd.length - 1; ni >= 0; ni--) {
            var dN = nd[ni];
            var ev = planObj.events[dN.evIdx];
            if (!ev) continue;
            if (dN.hadOct) ev.octaveMul = dN.prevOct; else delete ev.octaveMul;
            if (dN.hadRole) ev.role = dN.prevRole; else delete ev.role;
            if (Object.prototype.hasOwnProperty.call(dN, "hadHarm")) {
              if (dN.hadHarm) ev.harmonyRatio = dN.prevHarm; else delete ev.harmonyRatio;
            }
          }
          var pd = Array.isArray(rc.phraseDiffs) ? rc.phraseDiffs : [];
          var phKeys = ["doubleKickHits", "tribalTomHits", "dualEntryCrash", "chorusSizzleMode", "extraCymbalHits", "interestBps"];
          for (var pi = 0; pi < pd.length; pi++) {
            var dP = pd[pi];
            var ph = planObj.phrases[dP.idx];
            if (!ph) continue;
            for (var pk = 0; pk < phKeys.length; pk++) {
              var pKey = phKeys[pk];
              if (dP.existed && dP.existed[pKey]) ph[pKey] = cloneJsonVal(dP.prev[pKey]);
              else delete ph[pKey];
            }
          }
          if (rc.hadBaseline) planObj.baselineCode12 = rc.prevBaseline; else delete planObj.baselineCode12;
          if (rc.hadReport) planObj.interestReport = cloneJsonVal(rc.prevReport); else delete planObj.interestReport;
          delete planObj.interestReceipt;
          return planObj;
        }

        function stepInterestFwd(input) {
          var isObj = Boolean(input && typeof input === "object" && !Array.isArray(input));
          var s = Array.isArray(input) ? input : (isObj && Array.isArray(input.state) ? input.state : [2426, 4142]);
          var prev0 = Math.trunc(s[0] === undefined ? 2426 : s[0]);
          var ceil = Math.max(1, Math.trunc(s[1] === undefined ? 4142 : s[1]));
          var stepD = Math.trunc(isObj && input.deltaBps !== undefined ? input.deltaBps : 250);
          var next0 = Math.max(0, Math.min(ceil, prev0 + stepD));
          return {
            state: [next0 === 0 ? 0 : next0, ceil],
            receipt: { deltaApplied: (next0 - prev0) === 0 ? 0 : (next0 - prev0) }
          };
        }

        function stepInterestRev(bundleOrPair) {
          if (bundleOrPair && typeof bundleOrPair === "object" && !Array.isArray(bundleOrPair) && Array.isArray(bundleOrPair.state) && bundleOrPair.receipt) {
            var cur0 = Math.trunc(bundleOrPair.state[0] || 0);
            var ceil = Math.max(1, Math.trunc(bundleOrPair.state[1] === undefined ? 4142 : bundleOrPair.state[1]));
            var dApp = Math.trunc(bundleOrPair.receipt.deltaApplied || 0);
            var prev0 = cur0 - dApp;
            return [prev0 === 0 ? 0 : prev0, ceil];
          }
          var s = Array.isArray(bundleOrPair) ? bundleOrPair : [2676, 4142];
          var fb0 = Math.max(0, Math.trunc(s[0]) - 250);
          return [fb0 === 0 ? 0 : fb0, Math.max(1, Math.trunc(s[1] === undefined ? 4142 : s[1]))];
        }

        return {
          kind: "stepper",
          stepFwd: stepInterestFwd,
          stepRev: stepInterestRev,
          ops: {
            scanBarEngagementBps: scanBarEngagementBps,
            stabilizeSongInterest: stabilizeSongInterest,
            unapplySongInterest: unapplySongInterest
          },
          verify: function () {
            // 1. Clamped stepper bijection check (CLASS-21: [4100, 4142] -> [4142, 4142] -> [4100, 4142])
            var fClampHi = stepInterestFwd([4100, 4142]);
            var rClampHi = stepInterestRev(fClampHi);
            if (fClampHi.state[0] !== 4142 || fClampHi.receipt.deltaApplied !== 42 || rClampHi[0] !== 4100 || rClampHi[1] !== 4142) return false;
            var fClampLo = stepInterestFwd({ state: [90, 4142], deltaBps: -250 });
            var rClampLo = stepInterestRev(fClampLo);
            if (fClampLo.state[0] !== 0 || fClampLo.receipt.deltaApplied !== -90 || rClampLo[0] !== 90 || rClampLo[1] !== 4142) return false;

            // 2. Reversible stabilizeSongInterest + unapplySongInterest delta receipt check
            var bx = bxOps.encodeBx12({ doubleKickMode: 3, chorusCymbalEnergy: 2, partFreedomLevel: 2, interestFloorMode: 3, generatorMask3: 7 });
            var mock = {
              useCyclicRiff: true,
              bpm: 124,
              genreId: "grunge_seattle",
              phrases: [
                { idx: 1, secKind: "verse1", loud: false, pulses: 8, isFillBar: false },
                { idx: 2, secKind: "verse1", loud: false, pulses: 8, isFillBar: false },
                { idx: 3, secKind: "chorus1", loud: true, pulses: 8, isFillBar: false }
              ],
              events: [
                { kind: "riff_note", phraseIdx: 0, relPulse: 0, durPulses: 2, ratio: [1, 1], octaveMul: 1, palm: false },
                { kind: "riff_note", phraseIdx: 1, relPulse: 0, durPulses: 2, ratio: [1, 1], octaveMul: 1, palm: false },
                { kind: "riff_note", phraseIdx: 2, relPulse: 0, durPulses: 2, ratio: [3, 2], octaveMul: 1, palm: false },
                { kind: "chord_pad", phraseIdx: 2, durPulses: 8, loud: true }
              ]
            };
            var snapBefore = JSON.stringify(mock);
            stabilizeSongInterest(mock, bx, 17);
            var reportOk = Boolean(
              mock.interestReport &&
              mock.interestReceipt &&
              mock.interestReport.doubleKickTripletBars >= 1 &&
              mock.interestReport.chorusCymbalBoosts >= 1 &&
              mock.interestReport.liftsApplied >= 1
            );
            unapplySongInterest(mock);
            return Boolean(reportOk && JSON.stringify(mock) === snapBefore && CEIL_SQ53 === 94906265);
          }
        };
      }
    }, install_music_interest);
  }

  install_music_interest._dqfInstallId = "install_music_interest";
  if (root && root.DQF && typeof root.DQF.defineBrick === "function") {
    install_music_interest(root.DQF);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_interest: install_music_interest };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : this));
