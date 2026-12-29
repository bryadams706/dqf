/* @dqf-generated-from src/dqf/music_lattice.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_lattice.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_lattice.cart.dqf
 * Bricks (1): dqf.music_lattice
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_lattice(DQF) {
    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }
    var assertOrbitalPort = DQF.assertOrbitalPort;

    function floorShr1(x) {
      return ((x - (x & 1)) / 2) || 0;
    }

    function floorDivPow2V3(num, scalePow2) {
      var rem = scalePow2 <= 1073741824 ? (num & (scalePow2 - 1)) : (((num % scalePow2) + scalePow2) % scalePow2);
      return ((num - rem) / scalePow2) || 0;
    }

    function floorDivPosV3(num, divPos) {
      if (divPos <= 0) throw new RangeError('dqfc.v3 FLOOR_DIV requires positive divisor, got ' + divPos);
      var rem = num % divPos;
      if (rem < 0) rem += divPos;
      return ((num - rem) / divPos) || 0;
    }

    function truncDivV3(a, b) {
      if (b === 0) throw new RangeError('dqfc.v3 TRUNC_DIV division by zero');
      return cleanZero(Math.trunc(a / b));
    }

    function euclidModV3(a, m) {
      if (m <= 0) throw new RangeError('dqfc.v3 EUCLID_MOD requires positive modulus');
      if (m <= 1073741824 && (m & (m - 1)) === 0) return a & (m - 1);
      var r = a % m;
      return (r < 0 ? (r + m) : r) || 0;
    }

    function clampIntV3(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return cleanZero(n < lo ? lo : (n > hi ? hi : n));
    }

    function isSafeIntV3(val) {
      return typeof val === "number" && Number.isSafeInteger(val) && !Object.is(val, -0);
    }

    function assertSafeNonNegZeroInt(val, label) {
      if (typeof val !== "number" || !Number.isSafeInteger(val) || Object.is(val, -0)) {
        throw new RangeError(label + ": expected safe non-(-0) integer, got " + String(val) + " (CLASS-39).");
      }
      return cleanZero(val);
    }

    function copyIntArray(vec) {
      var out = [];
      for (var i = 0; i < vec.length; i++) {
        out.push(assertSafeNonNegZeroInt(vec[i], "dqf vector[" + i + "]"));
      }
      return out;
    }

    function utf8EncodeV3(s) {
      var str = String(s === undefined || s === null ? "" : s);
      if (typeof TextEncoder !== "undefined") { return new TextEncoder().encode(str); }
      var bytes = [];
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i);
        if (c < 128) { bytes.push(c); }
        else if (c < 2048) { bytes.push(192 | (c >>> 6), 128 | (c & 63)); }
        else if (c >= 55296 && c <= 56319 && i + 1 < str.length) {
          var c2 = str.charCodeAt(i + 1);
          if (c2 >= 56320 && c2 <= 57343) {
            var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);
            bytes.push(240 | (cp >>> 18), 128 | ((cp >>> 12) & 63), 128 | ((cp >>> 6) & 63), 128 | (cp & 63));
            i++;
          } else { bytes.push(239, 191, 189); }
        } else if (c >= 56320 && c <= 57343) { bytes.push(239, 191, 189); }
        else { bytes.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63)); }
      }
      return new Uint8Array(bytes);
    }
    function utf8DecodeV3(u8, strict) {
      if (typeof TextDecoder !== "undefined") {
        return strict ? new TextDecoder("utf-8", { fatal: true }).decode(u8) : new TextDecoder("utf-8").decode(u8);
      }
      var out = "";
      var len = u8 ? u8.length : 0;
      var i = 0;
      while (i < len) {
        var b0 = u8[i] & 255;
        if (b0 < 128) { out += String.fromCharCode(b0); i++; }
        else if (b0 >= 194 && b0 <= 223) {
          if (i + 1 >= len || (u8[i + 1] & 192) !== 128) {
            if (strict) throw new TypeError("Invalid 2-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 31) << 6) | (u8[i + 1] & 63)); i += 2; }
        } else if (b0 >= 224 && b0 <= 239) {
          var b1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var b2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          if (i + 2 >= len || (b1 & 192) !== 128 || (b2 & 192) !== 128 || (b0 === 224 && b1 < 160) || (b0 === 237 && b1 >= 160)) {
            if (strict) throw new TypeError("Invalid 3-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 15) << 12) | ((b1 & 63) << 6) | (b2 & 63)); i += 3; }
        } else if (b0 >= 240 && b0 <= 244) {
          var q1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var q2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          var q3 = i + 3 < len ? (u8[i + 3] & 255) : 0;
          if (i + 3 >= len || (q1 & 192) !== 128 || (q2 & 192) !== 128 || (q3 & 192) !== 128 || (b0 === 240 && q1 < 144) || (b0 === 244 && q1 >= 144)) {
            if (strict) throw new TypeError("Invalid 4-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else {
            var cp4 = (((b0 & 7) << 18) | ((q1 & 63) << 12) | ((q2 & 63) << 6) | (q3 & 63)) - 65536;
            out += String.fromCharCode(55296 + (cp4 >>> 10), 56320 + (cp4 & 1023)); i += 4;
          }
        } else {
          if (strict) throw new TypeError("Invalid UTF-8 lead byte.");
          out += "\uFFFD"; i++;
        }
      }
      return out;
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.music_lattice",
        kind: "codec",
        requires: ["z2.p0_quadrature", "dqf.l02_tape", "dqf.prng_weyl", "dqf.s20_damper", "dqf.dsp_filter", "dqf.distortion_cartridge", "dqf.cymbal_cartridge", "dqf.guitar_waveguide", "dqf.fourier_synth", "dqf.ref_amp"],
        optional: ["dqf.kinematic_lexicon", "wire.radix5_48", "dqf.tone_forge"],
        legacyAlias: "music",
        pins: { in: "z2_pitch_or_cents", out: "cents_or_ratio" },
        doc: {
          summary: "Micro-Orbit zero-float harmonic lattice, 14-step integer cents, S20 plucked waveguide & AMMANN_239 rhombic drum.",
          in: "[a, b] pitch coordinate or 7,801-stem Rosetta passage",
          out: "Otonal/Utonal ratio + centsTenths, 48 kHz int24 stereo PCM, and zero-letter ZLQ-12 motif packet",
          rosettaRef: ["KERNEL", "L01", "L02", "S17", "S20", "S27", "S38"],
          guards: ["Single canonical resolveMelodicRatioWithGravity shared across wav, mid, Riff Audition & Riff Highway.", "Phase-modulate hi-hat/ride clusters and stage all Q10 multiplications pairwise (CLASS-01)."]
        },
        datum: function () { return [0, 0]; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var l02Port = ports["dqf.l02_tape"];
          var prngPort = ports["dqf.prng_weyl"];
          var s20Port = ports["dqf.s20_damper"];
          var dspPort = ports["dqf.dsp_filter"];
          var distPort = ports["dqf.distortion_cartridge"];
          var cymPort = ports["dqf.cymbal_cartridge"];
          var gwPort = ports["dqf.guitar_waveguide"];
          var fsPort = ports["dqf.fourier_synth"];
          var raPort = ports["dqf.ref_amp"];
          var _optRef_lexPort = null;
          function _getOpt_lexPort() {
            if (_optRef_lexPort !== null) return _optRef_lexPort;
            _optRef_lexPort = ports.optional("dqf.kinematic_lexicon");
            return _optRef_lexPort;
          }
          var lexPort = {
            get: _getOpt_lexPort,
            get ops() { var p = _getOpt_lexPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_lexPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_lexPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_lexPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_lexPort(); return p ? p.stepRev : null; }
          };
          var _optRef_r5Port = null;
          function _getOpt_r5Port() {
            if (_optRef_r5Port !== null) return _optRef_r5Port;
            _optRef_r5Port = ports.optional("wire.radix5_48");
            return _optRef_r5Port;
          }
          var r5Port = {
            get: _getOpt_r5Port,
            get ops() { var p = _getOpt_r5Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_r5Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_r5Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_r5Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_r5Port(); return p ? p.stepRev : null; }
          };
          var _optRef_tfPort = null;
          function _getOpt_tfPort() {
            if (_optRef_tfPort !== null) return _optRef_tfPort;
            _optRef_tfPort = ports.optional("dqf.tone_forge");
            return _optRef_tfPort;
          }
          var tfPort = {
            get: _getOpt_tfPort,
            get ops() { var p = _getOpt_tfPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_tfPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_tfPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_tfPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_tfPort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var SAMPLE_RATE = 48000;
          var INT24_MAX = 8388607;
          var CEIL_SQ53 = 94906265;
          var PELL_SQ2_NUM = 19601;
          var PELL_SQ2_DEN = 13860;
          var HELIX_SIN_Q64 = [0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024];
          var CANONICAL_18 = [{"name": "Unison (Pell \u03b5)", "pair": [1, 1], "ratio": [1, 1], "chiral": "unit"}, {"name": "Diatonic Semitone", "pair": [16, 15], "ratio": [16, 15], "chiral": "tens"}, {"name": "Minor Whole Tone", "pair": [10, 9], "ratio": [10, 9], "chiral": "pin"}, {"name": "Major Whole Tone (~)", "pair": [9, 8], "ratio": [9, 8], "chiral": "pin"}, {"name": "Septimal 3rd (S09)", "pair": [7, 6], "ratio": [7, 6], "chiral": "pin"}, {"name": "Just Minor 3rd (L)", "pair": [6, 5], "ratio": [6, 5], "chiral": "left"}, {"name": "Just Major 3rd (R)", "pair": [5, 4], "ratio": [5, 4], "chiral": "right"}, {"name": "Perfect Fourth (*1)", "pair": [4, 3], "ratio": [4, 3], "chiral": "unit"}, {"name": "Undecimal 4th (q=71)", "pair": [11, 8], "ratio": [11, 8], "chiral": "pin"}, {"name": "Counter-Anchor &,", "pair": [24, 17], "ratio": [24, 17], "chiral": "tri"}, {"name": "Lead-Arbor 8'", "pair": [17, 12], "ratio": [17, 12], "chiral": "tri"}, {"name": "Perfect Fifth (*0)", "pair": [3, 2], "ratio": [3, 2], "chiral": "unit"}, {"name": "Just Minor 6th (R)", "pair": [8, 5], "ratio": [8, 5], "chiral": "right"}, {"name": "Just Major 6th (L)", "pair": [5, 3], "ratio": [5, 3], "chiral": "left"}, {"name": "Harmonic 7th (q=41)", "pair": [7, 4], "ratio": [7, 4], "chiral": "pin"}, {"name": "Minor 7th (T1)", "pair": [16, 9], "ratio": [16, 9], "chiral": "pin"}, {"name": "Leading Tone @*7", "pair": [15, 8], "ratio": [15, 8], "chiral": "tens"}, {"name": "Binary Octave", "pair": [2, 1], "ratio": [2, 1], "chiral": "unit"}];
          var KEYSTONES_8 = [{"idx": 0, "wire": "0x10", "q": 7, "track": [3, 1], "ratio": [3, 2], "title": "3rd Harmonic Fifth"}, {"idx": 1, "wire": "0x11", "q": 17, "track": [5, 2], "ratio": [5, 4], "title": "5th Harmonic Major 3rd"}, {"idx": 2, "wire": "0x12", "q": 23, "track": [5, 1], "ratio": [5, 2], "title": "Compound 5th Tenth"}, {"idx": 3, "wire": "0x13", "q": 31, "track": [7, 3], "ratio": [7, 6], "title": "Septimal Subminor 3rd (S09)"}, {"idx": 4, "wire": "0x14", "q": 41, "track": [7, 2], "ratio": [7, 4], "title": "7th Harmonic Barbershop 7th"}, {"idx": 5, "wire": "0x15", "q": 47, "track": [7, 1], "ratio": [9, 8], "title": "9th Harmonic Tone *(1,1)"}, {"idx": 6, "wire": "0x16", "q": 71, "track": [11, 5], "ratio": [11, 8], "title": "11th Harmonic Alphorn Fa"}, {"idx": 7, "wire": "0x17", "q": 73, "track": [9, 2], "ratio": [9, 4], "title": "9th Harmonic Major 9th"}];
          var COIN_MULTIPLIERS = [{"k": 1, "ratio": [1, 1], "label": "Unison"}, {"k": 2, "ratio": [2, 1], "label": "Octave"}, {"k": 3, "ratio": [3, 2], "label": "Fifth"}, {"k": 5, "ratio": [5, 4], "label": "Maj 3rd"}, {"k": 6, "ratio": [3, 2], "label": "6->3:2"}, {"k": 7, "ratio": [7, 4], "label": "Harm 7th"}, {"k": 15, "ratio": [5, 3], "label": "Maj 6th"}, {"k": 21, "ratio": [7, 3], "label": "Sept 10th"}, {"k": 35, "ratio": [7, 5], "label": "Sept Tri"}];
          var ROSETTA_15 = {"1": {"op": 1, "sym": "_", "name": "base", "kind": "noun", "gen": [2, -1], "ratio": [1, 1], "role": "Substrate Floor / Chamber"}, "2": {"op": 2, "sym": "#", "name": "lattice", "kind": "noun", "gen": [3, 2], "ratio": [3, 2], "role": "Baseline Cycle / Equilibrium"}, "3": {"op": 3, "sym": "@", "name": "anchor", "kind": "noun", "gen": [17, 12], "ratio": [5, 4], "role": "Stateful Agent / Custodian"}, "4": {"op": 4, "sym": "/", "name": "wedge", "kind": "noun", "gen": [4, 3], "ratio": [4, 3], "role": "45 deg Oblique Valve / Lever"}, "5": {"op": 5, "sym": "^", "name": "incline", "kind": "noun", "gen": [6, 4], "ratio": [5, 3], "role": "Stepped Load / Pressure Climb"}, "6": {"op": 6, "sym": "~", "name": "spectrum", "kind": "noun", "gen": [9, 8], "ratio": [9, 8], "role": "Wave Stream / Crosstalk Shear"}, "7": {"op": 7, "sym": ">", "name": "gradient", "kind": "noun", "gen": [15, 8], "ratio": [15, 8], "role": "Forward Route / Vector Path"}, "8": {"op": 8, "sym": "!", "name": "breaker", "kind": "noun", "gen": [8, 6], "ratio": [7, 4], "role": "135 deg Tick-3 Safety Breaker"}, "9": {"op": 9, "sym": "|", "name": "interface", "kind": "noun", "gen": [12, 8], "ratio": [16, 9], "role": "0 deg Threshold Gate / Ceiling"}, "10": {"op": 10, "sym": "$", "name": "becklin", "kind": "noun", "gen": [-4, 3], "ratio": [6, 5], "role": "Passive Relief / Heat Sink"}, "11": {"op": 11, "sym": "=", "name": "MESH", "kind": "verb", "gen": [3, 2], "ratio": [3, 2], "role": "1:1 Phase-Lock / Align / Sync"}, "12": {"op": 12, "sym": "+", "name": "TORQUE", "kind": "verb", "gen": [6, 4], "ratio": [4, 3], "role": "90 deg Orthogonal Climb / Steer"}, "13": {"op": 13, "sym": "%", "name": "LEVER", "kind": "verb", "gen": [3, -2], "ratio": [5, 4], "role": "1716 bps Pilot Actuate / Open"}, "14": {"op": 14, "sym": "?", "name": "DAMPER", "kind": "verb", "gen": [-4, 3], "ratio": [9, 8], "role": "2426 bps Cushion Hold / Brace"}, "15": {"op": 15, "sym": "-", "name": "DIVERGE", "kind": "verb", "gen": [-7, 5], "ratio": [6, 5], "role": "180 deg Bleed / Bar / Sever"}};
          var SYM_TO_OP15 = {"_": 1, "#": 2, "@": 3, "/": 4, "^": 5, "~": 6, ">": 7, "!": 8, "|": 9, "$": 10, "=": 11, "+": 12, "%": 13, "?": 14, "-": 15};
          var ROS_DUAL_LEX = {"vault": [1, 0], "chamber": [1, 0], "room": [1, 0], "range": [1, 0], "floor": [1, 0], "channel": [1, 13], "station": [1, 14], "corridor": [1, 0], "clock": [2, 11], "lattice": [2, 0], "rule": [2, 0], "schedule": [2, 12], "cadence": [2, 0], "equilibrium": [2, 0], "harmony": [2, 0], "partner": [3, 11], "partners": [3, 0], "lives": [3, 0], "custodian": [3, 0], "guard": [3, 14], "guards": [3, 14], "node": [3, 0], "nodes": [3, 0], "token": [3, 0], "anchor": [3, 14], "resolve": [3, 11], "valve": [4, 0], "lever": [4, 13], "bypass": [4, 13], "clamp": [4, 15], "probe": [4, 13], "wedge": [4, 13], "advantage": [4, 0], "pressure": [5, 12], "surge": [5, 12], "shear": [5, 15], "strain": [5, 12], "load": [5, 12], "menace": [5, 0], "resistance": [5, 0], "stream": [6, 13], "streams": [6, 0], "wave": [6, 0], "signal": [6, 13], "payload": [6, 0], "telemetry": [6, 0], "crosstalk": [6, 0], "route": [7, 13], "path": [7, 0], "track": [7, 14], "horizon": [7, 0], "vector": [7, 0], "vectors": [7, 0], "link": [7, 11], "window": [8, 0], "deadline": [8, 0], "margin": [8, 0], "latch": [8, 13], "snap": [8, 15], "stroke": [8, 13], "wall": [9, 0], "walls": [9, 0], "gate": [9, 0], "gateway": [9, 0], "threshold": [9, 0], "ceiling": [9, 0], "junction": [9, 0], "when": [9, 0], "before": [9, 0], "if": [9, 0], "heat": [10, 12], "drain": [10, 15], "void": [10, 15], "rest": [10, 14], "silence": [10, 15], "sink": [10, 15], "entanglement": [10, 0], "lock": [8, 11], "align": [0, 11], "sync": [0, 11], "synchronize": [0, 11], "couple": [3, 11], "unite": [0, 11], "mesh": [2, 11], "advance": [5, 12], "climb": [5, 12], "climbs": [0, 12], "steer": [0, 12], "pivot": [4, 12], "build": [0, 12], "write": [0, 12], "escalate": [0, 12], "open": [0, 13], "work": [3, 13], "works": [0, 13], "working": [0, 13], "unlatch": [0, 13], "slip": [4, 13], "actuate": [0, 13], "drive": [7, 13], "unlock": [0, 13], "hold": [3, 14], "holds": [0, 14], "keep": [0, 14], "preserve": [0, 14], "verify": [0, 14], "validate": [0, 14], "inspect": [0, 14], "brace": [4, 14], "braces": [0, 14], "shield": [9, 14], "bar": [9, 15], "bleed": [0, 15], "vent": [10, 15], "shed": [0, 15], "sever": [0, 15], "cut": [0, 15], "block": [9, 15], "drop": [10, 15], "traps": [0, 15], "force": [5, 12], "acts": [0, 13]};
          var ROS_DETS = {"the": 1, "a": 1, "an": 1, "this": 1, "that": 1, "these": 1, "those": 1, "shared": 1, "frontal": 1, "excess": 1, "oblique": 1, "sealed": 1, "lone": 1, "incoming": 1, "rival": 1, "charged": 1, "hostile": 1, "swift": 1, "terminal": 1, "durable": 1, "mutual": 1, "final": 1, "baseline": 1, "rising": 1, "two": 1};
          var ROS_MODALS = {"to": 1, "will": 1, "must": 1, "can": 1, "shall": 1, "may": 1, "should": 1, "would": 1, "could": 1, "do": 1, "does": 1};
          var ROS_PASSAGES = {"vault": "Inside a sealed vault, two partners lock shared streams into harmony while working to bar frontal walls. Midway along the route, rising shear and a deadline window force an advance; at the final junction, mutual resolve works a lever to align durable rest.", "valve": "When chamber pressure climbs toward the ceiling gate, open the bypass valve to bleed excess heat back to baseline equilibrium.", "standoff": "At the threshold gate, a lone guard braces against incoming load and holds rival vectors across a charged margin.", "sever": "Before hostile surge traps the corridor, a swift stroke acts to sever the link and cut entanglement at the terminal margin."};
          var SNARE_PROFILES_4 = [{"id": 0, "key": "seattle_arena_live", "title": "0 - Seattle / Arena Deep Wood (380 ms Live Room)", "durMs": 380, "ghostMs": 114, "baseHz": 172, "snapHz": 58, "besselHz": 348, "rimHzA": 518, "rimHzB": 658, "rimGain": 185, "shellMul": 16378, "wireTau": 4650, "svfCut": 296, "wireGain": 550, "monoPcm": false}, {"id": 1, "key": "crisp_maple_crack", "title": "1 - Crisp Maple & Brass Rim Crack (305 ms Studio)", "durMs": 305, "ghostMs": 106, "baseHz": 216, "snapHz": 54, "besselHz": 354, "rimHzA": 542, "rimHzB": 658, "rimGain": 272, "shellMul": 16377, "wireTau": 3050, "svfCut": 342, "wireGain": 525, "monoPcm": false}, {"id": 2, "key": "tr707_pcm_tight", "title": "2 - Vintage TR-707 80s Tight PCM (148 ms Mono)", "durMs": 148, "ghostMs": 92, "baseHz": 154, "snapHz": 42, "besselHz": 218, "rimHzA": 282, "rimHzB": 466, "rimGain": 130, "shellMul": 16375, "wireTau": 1620, "svfCut": 368, "wireGain": 485, "monoPcm": true}, {"id": 3, "key": "tight_piccolo_funk", "title": "3 - Tight Dry Piccolo & Funk Pocket (182 ms)", "durMs": 182, "ghostMs": 98, "baseHz": 194, "snapHz": 62, "besselHz": 338, "rimHzA": 546, "rimHzB": 682, "rimGain": 225, "shellMul": 16376, "wireTau": 1920, "svfCut": 376, "wireGain": 500, "monoPcm": false}, {"id": 4, "key": "sizzle_thick_room", "title": "4 - Sizzle-Thick Big Chest Room (480 ms Arena Slap)", "durMs": 480, "ghostMs": 118, "baseHz": 162, "snapHz": 64, "besselHz": 324, "rimHzA": 498, "rimHzB": 642, "rimGain": 215, "shellMul": 16380, "wireTau": 6150, "svfCut": 282, "wireGain": 565, "monoPcm": false}];
          function toNum53Lat(v) {
            /* @dqf:L175 [= MESH] */
            if (((typeof (v)) === "number")) {
              return cleanZero(cleanZero(Math.trunc(v)));
            }
            return cleanZero((parseInt(String(v), 10) || 0));
          }
          function sin256(step) {
            /* @dqf:L182 [= MESH] */
            var idx = (((cleanZero(Math.trunc(step)) % 256) + 256) & 255);
            var q = (((idx) >>> 0) >>> (6));
            var r = (idx & 63);
            if ((q === 0)) {
              return HELIX_SIN_Q64[r];
            }
            if ((q === 1)) {
              return HELIX_SIN_Q64[(64 - r)];
            }
            if ((q === 2)) {
              return cleanZero((-HELIX_SIN_Q64[r]));
            }
            return cleanZero((-HELIX_SIN_Q64[(64 - r)]));
          }
          function cos256(step) {
            /* @dqf:L194 [= MESH] */
            return sin256((cleanZero(Math.trunc(step)) + 64));
          }
          function sin16384(phase14) {
            /* @dqf:L200 [= MESH] */
            var p = (phase14 & 16383);
            var idx = (((p) >>> 0) >>> (6));
            var frac = (p & 63);
            var s0 = sin256(idx);
            var s1 = sin256((idx + 1));
            return (s0 + cleanZero(Math.trunc((((s1 - s0) * frac)) / 64)));
          }
          function project3D(xQ, yQ, zQ, yaw256, pitch256, cx, cy) {
            /* @dqf:L211 [= MESH] */
            var cyaw = cos256(yaw256);
            var syaw = sin256(yaw256);
            var cp = cos256(pitch256);
            var sp = sin256(pitch256);
            var rx = cleanZero(Math.trunc((((xQ * cyaw) - (yQ * syaw))) / 1024));
            var ry = cleanZero(Math.trunc((((xQ * syaw) + (yQ * cyaw))) / 1024));
            var rz = cleanZero(Math.trunc((((ry * sp) + (zQ * cp))) / 1024));
            return [(cx + rx), (cy - rz)];
          }
          function gcdIntLat(aIn, bIn) {
            /* @dqf:L224 [= MESH] */
            var a = Math.abs(cleanZero(Math.trunc(aIn)));
            var b = Math.abs(cleanZero(Math.trunc(bIn)));
            var _wbCap_1 = 128, _wbCnt_1 = 0;
            while ((b !== 0)) {
              if (++_wbCnt_1 > _wbCap_1) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_1); }
              var t = (a % b);
              a = b;
              b = t;
            }
            return (a || 1);
          }
          function foldOctaveRatio(numIn, denIn) {
            /* @dqf:L237 [= MESH] */
            var num = Math.abs(cleanZero(Math.trunc(numIn)));
            var den = Math.abs(cleanZero(Math.trunc(denIn)));
            if (((num === 0) || (den === 0))) {
              return [0, 1];
            }
            var _wbCap_2 = 64, _wbCnt_2 = 0;
            while ((num < den)) {
              if (++_wbCnt_2 > _wbCap_2) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_2); }
              num = (num * 2);
            }
            var _wbCap_3 = 64, _wbCnt_3 = 0;
            while ((num >= (2 * den))) {
              if (++_wbCnt_3 > _wbCap_3) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_3); }
              den = (den * 2);
            }
            var g = gcdIntLat(num, den);
            return [truncDivV3(num, g), truncDivV3(den, g)];
          }
          function centsTenthsFromRatio(numIn, denIn) {
            /* @dqf:L249 [= MESH] */
            var f = foldOctaveRatio(numIn, denIn);
            if (((f[0] === 0) || (f[0] === f[1]))) {
              return 0;
            }
            var x = truncDivV3((f[0] * 65536), f[1]);
            var bits = 0;
            for (var i = 0; i < 14; i++) {
              x = cleanZero(Math.trunc(((x * x)) / 65536));
              bits = (bits * 2);
              if ((x >= 131072)) {
                x = cleanZero(Math.trunc((x) / 2));
                bits = (bits + 1);
              }
            }
            return cleanZero(Math.trunc((((bits * 12000) + 8192)) / 16384));
          }
          function ratioFromCentsTenths(ctIn) {
            /* @dqf:L267 [= MESH] */
            var ct = (((cleanZero(Math.trunc(ctIn)) % 12000) + 12000) % 12000);
            var lo = 10000;
            var hi = 20000;
            for (var i = 0; i < 15; i++) {
              var mid = cleanZero(Math.trunc(((lo + hi)) / 2));
              if ((centsTenthsFromRatio(mid, 10000) < ct)) {
                lo = mid;
              } else {
                hi = mid;
              }
            }
            return [cleanZero(Math.trunc(((lo + hi)) / 2)), 10000];
          }
          function fmtTenths(valTenths, suffix) {
            /* @dqf:L284 [= MESH] */
            var v = cleanZero(Math.trunc(valTenths));
            var sg = ((v < 0) ? "-" : "");
            var av = Math.abs(v);
            return ((((sg + cleanZero(Math.trunc((av) / 10))) + ".") + (av % 10)) + (suffix || ""));
          }
          function resolveFallbackStemLat(w) {
            /* @dqf:L293 [= MESH] */
            if (Object.prototype.hasOwnProperty.call(ROS_DUAL_LEX, w)) {
              return ROS_DUAL_LEX[w];
            }
            if ((w === "writing")) {
              return ROS_DUAL_LEX["write"];
            }
            if (((w.length > 4) && (w.slice((w.length - 3)) === "ing"))) {
              var s0 = w.slice(0, (w.length - 3));
              if (Object.prototype.hasOwnProperty.call(ROS_DUAL_LEX, s0)) {
                return ROS_DUAL_LEX[s0];
              }
              var s1 = (s0 + "e");
              if (Object.prototype.hasOwnProperty.call(ROS_DUAL_LEX, s1)) {
                return ROS_DUAL_LEX[s1];
              }
            }
            if (((w.length > 3) && (w.slice((w.length - 1)) === "s"))) {
              var s2 = w.slice(0, (w.length - 1));
              if (Object.prototype.hasOwnProperty.call(ROS_DUAL_LEX, s2)) {
                return ROS_DUAL_LEX[s2];
              }
            }
            return null;
          }
          function pairToRatioInfo(aIn, bIn) {
            /* @dqf:L311 [= MESH] */
            var a = cleanZero(Math.trunc(aIn));
            var b = cleanZero(Math.trunc(bIn));
            if (((a === 0) && (b === 0))) {
              return { "isRest": true, "utonal": false, "num": 0, "den": 1, "centsTenths": 0, "label": "#@(0,0) Rest" };
            }
            if ((((b !== 0) && (((a > 0) && (b > 0)) || ((a < 0) && (b < 0)))) && (Math.abs(a) === (2 * Math.abs(b))))) {
              return { "isRest": false, "utonal": false, "num": 2, "den": 1, "centsTenths": 12000, "label": "2 : 1" };
            }
            if ((a === 0)) {
              return { "isRest": false, "utonal": false, "num": PELL_SQ2_NUM, "den": PELL_SQ2_DEN, "centsTenths": 6000, "label": "\u221a2 : 1" };
            }
            if ((b === 0)) {
              return { "isRest": false, "utonal": false, "num": 1, "den": 1, "centsTenths": 0, "label": "1 : 1" };
            }
            var isUtonal = (((a > 0) && (b < 0)) || ((a < 0) && (b > 0)));
            var rawNum = (isUtonal ? Math.abs(b) : Math.abs(a));
            var rawDen = (isUtonal ? Math.abs(a) : Math.abs(b));
            var f = foldOctaveRatio(rawNum, rawDen);
            return { "isRest": false, "utonal": isUtonal, "num": f[0], "den": f[1], "centsTenths": centsTenthsFromRatio(f[0], f[1]), "label": (((f[0] + " : ") + f[1]) + (isUtonal ? " (U)" : "")) };
          }
          function resolveMelodicRatioWithGravity(evRatio, chStage, relPulseIn, durPIn, forceParallel) {
            /* @dqf:L342 [= MESH] */
            var evR = (Array.isArray(evRatio) ? evRatio : [1, 1]);
            var chS = (chStage || { "rootNum": 1, "rootDen": 1 });
            var rNum = (chS.rootNum || 1);
            var rDen = (chS.rootDen || 1);
            var ints = ((Array.isArray(chS.intervals) && (chS.intervals.length >= 2)) ? chS.intervals : [[1, 1], (chS.minor ? [6, 5] : [5, 4]), [3, 2]]);
            if (forceParallel) {
              var parFold = foldOctaveRatio((evR[0] * rNum), (evR[1] * rDen));
              var parCents = centsTenthsFromRatio(parFold[0], parFold[1]);
              for (var pi = 0; pi < ints.length; pi++) {
                var pCt = foldOctaveRatio((rNum * ints[pi][0]), (rDen * ints[pi][1]));
                var pCtCents = centsTenthsFromRatio(pCt[0], pCt[1]);
                var pRaw = Math.abs((parCents - pCtCents));
                var pDist = Math.min(pRaw, (12000 - pRaw));
                if (((pDist >= 160) && (pDist <= 1380))) {
                  return foldOctaveRatio(rNum, rDen);
                }
              }
              return parFold;
            }
            var relPulse = cleanZero(Math.trunc((relPulseIn || 0)));
            var durP = cleanZero(Math.trunc((durPIn || 1)));
            var homeFold = foldOctaveRatio(evR[0], evR[1]);
            var homeCents = centsTenthsFromRatio(homeFold[0], homeFold[1]);
            var bestTone = null;
            var bestDist = 99999;
            var hasMicroDetune = false;
            var hasAvoidRub = false;
            var hasChordTritone = false;
            for (var ti = 0; ti < ints.length; ti++) {
              var ctFold = foldOctaveRatio((rNum * ints[ti][0]), (rDen * ints[ti][1]));
              var ctCents = centsTenthsFromRatio(ctFold[0], ctFold[1]);
              var above = (((homeCents - ctCents) + 12000) % 12000);
              var circD = ((above <= 6000) ? above : (12000 - above));
              if (((circD >= 160) && (circD <= 1380))) {
                hasMicroDetune = true;
                hasAvoidRub = true;
              }
              if (((circD >= 5620) && (circD <= 6380))) {
                hasChordTritone = true;
              }
              if ((circD < bestDist)) {
                bestDist = circD;
                bestTone = ctFold;
              }
            }
            if (bestTone) {
              var isDownbeat = (relPulse === 0);
              var isRawTritone = ((((homeFold[0] === 17) && (homeFold[1] === 12)) || ((homeFold[0] === 24) && (homeFold[1] === 17))) || ((homeFold[0] === 7) && (homeFold[1] === 5)));
              if (((((((bestDist <= 420) || hasMicroDetune) || hasAvoidRub) || (hasChordTritone && ((durP >= 2) || isDownbeat))) || (isDownbeat && (bestDist <= 1450))) || ((isRawTritone && (durP >= 2)) && (bestDist > 300)))) {
                return bestTone;
              }
            }
            return homeFold;
          }
          function resolveHarmonyRatioWithGravity(foldedLeadR, rawHarmRatio, chStage) {
            /* @dqf:L409 [= MESH] */
            if (((!rawHarmRatio) || (!Array.isArray(foldedLeadR)))) {
              return null;
            }
            var leadCents = centsTenthsFromRatio(foldedLeadR[0], foldedLeadR[1]);
            var chS = (chStage || { "rootNum": 1, "rootDen": 1 });
            var rNum = (chS.rootNum || 1);
            var rDen = (chS.rootDen || 1);
            var ints = ((Array.isArray(chS.intervals) && (chS.intervals.length >= 2)) ? chS.intervals : [[1, 1], (chS.minor ? [6, 5] : [5, 4]), [3, 2]]);
            var cands = [rawHarmRatio, [5, 4], [6, 5], [4, 3], [3, 2]];
            for (var ci = 0; ci < cands.length; ci++) {
              var cR = cands[ci];
              if (((cR && cR[0]) && cR[1])) {
                var rawTarget = foldOctaveRatio((foldedLeadR[0] * cR[0]), (foldedLeadR[1] * cR[1]));
                var snapped = resolveMelodicRatioWithGravity(rawTarget, chS, 0, 2, false);
                var hCents = centsTenthsFromRatio(snapped[0], snapped[1]);
                var dLeadRaw = Math.abs((hCents - leadCents));
                var dLead = Math.min(dLeadRaw, (12000 - dLeadRaw));
                if ((!((dLead < 2450) || ((dLead >= 5550) && (dLead <= 6450))))) {
                  var chordClash = false;
                  for (var ti = 0; ti < ints.length; ti++) {
                    var ctF = foldOctaveRatio((rNum * ints[ti][0]), (rDen * ints[ti][1]));
                    var ctC = centsTenthsFromRatio(ctF[0], ctF[1]);
                    var dChRaw = Math.abs((hCents - ctC));
                    var dCh = Math.min(dChRaw, (12000 - dChRaw));
                    if ((((dCh >= 160) && (dCh <= 1380)) || ((dCh >= 5620) && (dCh <= 6380)))) {
                      chordClash = true;
                    }
                  }
                  if ((!chordClash)) {
                    var hfOut = foldOctaveRatio((snapped[0] * foldedLeadR[1]), (snapped[1] * foldedLeadR[0]));
                    return (((hfOut[0] === 1) && (hfOut[1] === 1)) ? [2, 1] : hfOut);
                  }
                }
              }
            }
            return null;
          }
          function gatePulseWeight(op, useLrad) {
            /* @dqf:L450 [= MESH] */
            if ((!useLrad)) {
              return 1;
            }
            if ((op === 0)) {
              return 1;
            }
            if ((op === 7)) {
              return 3;
            }
            return 2;
          }
          function projectDc8PellQ10(dcPair, scaleNum) {
            /* @dqf:L459 [= MESH] */
            var sc = cleanZero(Math.trunc((scaleNum || 44)));
            var d0 = toNum53Lat(dcPair[0]);
            var d1 = toNum53Lat(dcPair[1]);
            var num = ((d0 * PELL_SQ2_DEN) + (d1 * PELL_SQ2_NUM));
            return truncDivV3((num * sc), PELL_SQ2_DEN);
          }
          function encodeOrbit53(aIn, bIn) {
            /* @dqf:L469 [= MESH] */
            var a = cleanZero(Math.trunc(aIn));
            var b = cleanZero(Math.trunc(bIn));
            z2Port.ops.guardSq53(a, b);
            var cur = [a, b];
            var ops = [];
            var states = [];
            var crcV2 = 0;
            var dSnap = 0;
            var lspin = 0;
            var guard = 0;
            var _wbCap_4 = 1025, _wbCnt_4 = 0;
            while ((((cur[0] !== 0) || (cur[1] !== 0)) && (guard < 1024))) {
              if (++_wbCnt_4 > _wbCap_4) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_4); }
              var before = [cur[0], cur[1]];
              var st = l02Port.stepFwd(before);
              var opCode = toNum53Lat(st.op);
              ops.push(opCode);
              if ((opCode === 0)) {
                crcV2 = (crcV2 + 1);
              } else {
                if (((opCode >= 1) && (opCode <= 4))) {
                  dSnap = (dSnap + 1);
                  if ((opCode >= 3)) {
                    lspin = (lspin + 1);
                  }
                }
              }
              states.push({ "step": (guard + 1), "op": opCode, "pair": before });
              cur = [toNum53Lat(st.next[0]), toNum53Lat(st.next[1])];
              guard = (guard + 1);
            }
            ops.push(7);
            states.push({ "step": (guard + 1), "op": 7, "pair": [0, 0] });
            return { "ops": ops, "states": states, "crcV2": crcV2, "dSnap": dSnap, "lRad": (crcV2 + (2 * dSnap)), "lspin": lspin, "reachedZero": ((cur[0] === 0) && (cur[1] === 0)), "formatted": l02Port.ops.format(ops) };
          }
          function createPianoWaveguide256(frameIn) {
            /* @dqf:L513 [= MESH] */
            var tbl = new Int32Array(256);
            for (var m = 0; m < 256; m++) {
              var p = (m * 64);
              var harm = cleanZero(Math.trunc((((((((sin16384(p) * 560) + (sin16384(((p * 2) & 16383)) * 290)) + (sin16384(((p * 3) & 16383)) * 175)) + (sin16384(((p * 4) & 16383)) * 104)) + (sin16384(((p * 5) & 16383)) * 58)) + (sin16384(((p * 6) & 16383)) * 32))) / 1024));
              tbl[m] = clampIntV3(harm, (-1024), 1024);
            }
            return tbl;
          }
          function createPickupWaveguide256(voiceIdx, pickupModeIn, optPickAngle, optPickPosDelta) {
            /* @dqf:L533 [= MESH] */
            var prngOps = prngPort.ops;
            var pickupMode = clampIntV3(cleanZero(Math.trunc(((pickupModeIn === undefined) ? 1 : pickupModeIn))), 0, 2);
            var isUpstroke = (cleanZero(Math.trunc((optPickAngle || 0))) === 1);
            var pickDelta = (clampIntV3(cleanZero(Math.trunc((optPickPosDelta || 0))), (-3), 3) * 3);
            var basePickPos = ((pickupMode === 1) ? 42 : ((pickupMode === 2) ? 36 : 30));
            var pickPos = clampIntV3((((basePickPos + (isUpstroke ? 6 : 0)) + ((voiceIdx & 3) * 2)) + pickDelta), 16, 78);
            var tri = new Int32Array(256);
            for (var m = 0; m < 256; m++) {
              if ((m <= pickPos)) {
                tri[m] = ((-1024) + truncDivV3((m * 2048), pickPos));
              } else {
                tri[m] = (1024 - truncDivV3(((m - pickPos) * 2048), (256 - pickPos)));
              }
            }
            var disp = new Int32Array(256);
            for (var b = 0; b < 256; b++) {
              var bm2 = tri[((b + 254) & 255)];
              var bm1 = tri[((b + 255) & 255)];
              var b0 = tri[b];
              var bp1 = tri[((b + 1) & 255)];
              var bp2 = tri[((b + 2) & 255)];
              disp[b] = (isUpstroke ? cleanZero(Math.trunc((((((bm2 + (bm1 * 3)) + (b0 * 4)) + (bp1 * 3)) + bp2)) / 12)) : floorDivPow2V3(((bm1 + (b0 * 2)) + bp1), 4));
            }
            var tbl = new Int32Array(256);
            var rawBuf = new Int32Array(256);
            var sumDC = 0;
            for (var n = 0; n < 256; n++) {
              var edgeVel = 0;
              var bodyFlux = (disp[n] - disp[((n + 128) & 255)]);
              if ((pickupMode === 1)) {
                var cNeck = (disp[n] - disp[((n + 192) & 255)]);
                edgeVel = cleanZero(Math.trunc((((cNeck * 680) + (bodyFlux * 344))) / 1024));
              } else {
                if ((pickupMode === 2)) {
                  var cN = (disp[n] - disp[((n + 192) & 255)]);
                  var cM = (disp[n] - disp[((n + 214) & 255)]);
                  edgeVel = cleanZero(Math.trunc((((floorShr1((cN + cM)) * 760) + (bodyFlux * 264))) / 1024));
                } else {
                  var bA = (disp[n] - disp[((n + 222) & 255)]);
                  var bB = (disp[((n + 240) & 255)] - disp[((n + 206) & 255)]);
                  edgeVel = cleanZero(Math.trunc((((floorShr1((bA + bB)) * 640) + (bodyFlux * 384))) / 1024));
                }
              }
              var scaled = cleanZero(Math.trunc(((edgeVel * 620)) / 1024));
              var asym = (scaled + cleanZero(Math.trunc(((scaled * scaled)) / 3584)));
              var windJit = cleanZero(Math.trunc(((prngOps.weyl2378((257 + (voiceIdx * 73)), n) - 1189)) / 32));
              var wSample = (asym + windJit);
              rawBuf[n] = wSample;
              sumDC = (sumDC + wSample);
            }
            var meanDC = cleanZero(Math.trunc((sumDC) / 256));
            var maxAbs = 1;
            for (var c = 0; c < 256; c++) {
              rawBuf[c] = (rawBuf[c] - meanDC);
              var aVal = Math.abs(rawBuf[c]);
              if ((aVal > maxAbs)) {
                maxAbs = aVal;
              }
            }
            for (var k = 0; k < 256; k++) {
              tbl[k] = clampIntV3(truncDivV3((rawBuf[k] * 940), maxAbs), (-1024), 1024);
            }
            return tbl;
          }
          function stepSteelGuitarCycle(srcTbl, dstTbl, dampBps, brightAlpha10, optStiffQ10) {
            /* @dqf:L601 [= MESH] */
            var damp = cleanZero(Math.trunc((dampBps || 9958)));
            var alpha = clampIntV3(cleanZero(Math.trunc((brightAlpha10 || 128))), 24, 360);
            var stiff = clampIntV3(cleanZero(Math.trunc(((optStiffQ10 === undefined) ? 28 : optStiffQ10))), 0, 72);
            var stiffQ = ((stiff > 0) ? Math.max(2, floorDivPow2V3((stiff * stiff), 64)) : 0);
            var sumOut = 0;
            for (var m = 0; m < 256; m++) {
              var um2 = srcTbl[((m + 254) & 255)];
              var um1 = srcTbl[((m + 255) & 255)];
              var u0 = srcTbl[m];
              var up1 = srcTbl[((m + 1) & 255)];
              var up2 = srcTbl[((m + 2) & 255)];
              var disp = (u0 + cleanZero(Math.trunc(((((um1 + up1) - (((u0) | 0) << (1))) * alpha)) / 2048)));
              if ((stiff > 0)) {
                var d3 = (((up2 - (((up1) | 0) << (1))) + (((um1) | 0) << (1))) - um2);
                var d4 = ((((up2 - (((up1) | 0) << (2))) + (6 * u0)) - (((um1) | 0) << (2))) + um2);
                disp = (disp + cleanZero(Math.trunc((((d3 * stiff) - (d4 * stiffQ))) / 1024)));
              }
              var y = cleanZero(Math.trunc(((disp * damp)) / 10000));
              dstTbl[m] = y;
              sumOut = (sumOut + y);
            }
            var meanShift = cleanZero(Math.trunc((sumOut) / 256));
            if ((meanShift !== 0)) {
              for (var z = 0; z < 256; z++) {
                dstTbl[z] = (dstTbl[z] - meanShift);
              }
            }
            return dstTbl;
          }
          function createBassWaveguide256(freqTenthsIn) {
            /* @dqf:L634 [= MESH] */
            var fT = clampIntV3(cleanZero(Math.trunc((freqTenthsIn || 734))), 320, 2400);
            var tiltQ10 = clampIntV3(cleanZero(Math.trunc((((fT - 412) * 1024)) / 568)), 0, 1024);
            var h1 = (680 - cleanZero(Math.trunc(((140 * tiltQ10)) / 1024)));
            var h2 = (310 + cleanZero(Math.trunc(((130 * tiltQ10)) / 1024)));
            var h3 = (180 + cleanZero(Math.trunc(((90 * tiltQ10)) / 1024)));
            var h4 = (95 + cleanZero(Math.trunc(((35 * tiltQ10)) / 1024)));
            var h5 = 36;
            var tbl = new Int32Array(256);
            var rawBuf = new Int32Array(256);
            var sumDC = 0;
            for (var m = 0; m < 256; m++) {
              var p = (m * 64);
              var sig = cleanZero(Math.trunc(((((((sin16384(p) * h1) + (sin16384(((p * 2) & 16383)) * h2)) + (sin16384(((p * 3) & 16383)) * h3)) + (sin16384(((p * 4) & 16383)) * h4)) + (sin16384(((p * 5) & 16383)) * h5))) / 1448));
              rawBuf[m] = sig;
              sumDC = (sumDC + sig);
            }
            var meanDC = cleanZero(Math.trunc((sumDC) / 256));
            for (var k = 0; k < 256; k++) {
              tbl[k] = clampIntV3((rawBuf[k] - meanDC), (-1024), 1024);
            }
            return tbl;
          }
          function createVocalGlottal256(frameIn) {
            /* @dqf:L667 [= MESH] */
            var tbl = new Int32Array(256);
            var rawBuf = new Int32Array(256);
            var sumDC = 0;
            for (var m = 0; m < 256; m++) {
              var p = (m * 64);
              var sig = cleanZero(Math.trunc((((((((((sin16384(p) * 520) + (sin16384(((p * 2) & 16383)) * 390)) + (sin16384(((p * 3) & 16383)) * 270)) + (sin16384(((p * 4) & 16383)) * 185)) + (sin16384(((p * 5) & 16383)) * 128)) + (sin16384(((p * 6) & 16383)) * 86)) + (sin16384(((p * 7) & 16383)) * 56)) + (sin16384(((p * 8) & 16383)) * 36))) / 1280));
              rawBuf[m] = sig;
              sumDC = (sumDC + sig);
            }
            var meanDC = cleanZero(Math.trunc((sumDC) / 256));
            for (var k = 0; k < 256; k++) {
              tbl[k] = clampIntV3((rawBuf[k] - meanDC), (-1024), 1024);
            }
            return tbl;
          }
          function resolveAutoPickupModeLat(distCfg, waveMode) {
            /* @dqf:L696 [= MESH] */
            if (distCfg) {
              if (((distCfg.topology === 1) && (distCfg.driveIdx <= 3))) {
                return 1;
              }
              return 0;
            }
            if ((waveMode === "chorus")) {
              return 2;
            }
            if ((waveMode === "tube")) {
              return 1;
            }
            return 0;
          }
          function createPluckedWaveguide256(voiceIdx) {
            /* @dqf:L708 [= MESH] */
            var prngOps = prngPort.ops;
            var tbl = new Int32Array(256);
            for (var m = 0; m < 256; m++) {
              var p = (m * 64);
              var harm = cleanZero(Math.trunc(((((((((sin16384(p) * 480) + (sin16384(((p * 2) & 16383)) * 250)) + (sin16384(((p * 3) & 16383)) * 160)) + (sin16384(((p * 4) & 16383)) * 105)) + (sin16384(((p * 5) & 16383)) * 70)) + (sin16384(((p * 6) & 16383)) * 46)) + (sin16384(((p * 7) & 16383)) * 30))) / 1024));
              var pickJit = cleanZero(Math.trunc(((prngOps.weyl2378((257 + (voiceIdx * 73)), m) - 1189)) / 14));
              tbl[m] = clampIntV3((harm + pickJit), (-1024), 1024);
            }
            return tbl;
          }
          function stepWaveguideIntoL01(srcTbl, dstTbl, dampBps) {
            /* @dqf:L731 [= MESH] */
            var damp = cleanZero(Math.trunc((dampBps || 9920)));
            for (var m = 0; m < 256; m++) {
              var u0 = srcTbl[m];
              var um1 = srcTbl[((m + 255) & 255)];
              var up1 = srcTbl[((m + 1) & 255)];
              var um2 = srcTbl[((m + 254) & 255)];
              var disp = cleanZero(Math.trunc((((((5858 * u0) + (2426 * um1)) + (1005 * up1)) + (711 * um2))) / 10000));
              dstTbl[m] = cleanZero(Math.trunc(((disp * damp)) / 10000));
            }
            return dstTbl;
          }
          function stepWaveguideCycleL01(tblIn) {
            /* @dqf:L746 [= MESH] */
            var nxt = new Int32Array(256);
            stepWaveguideIntoL01(tblIn, nxt, 9920);
            return nxt;
          }
          function renderStudioInstrumentInt24(freqTenthsArr, durationMs, mode, gainBps, panBias, optArtic) {
            /* @dqf:L754 [= MESH] */
            var dspOps = dspPort.ops;
            var distOps = distPort.ops;
            var raOps = raPort.ops;
            var prngOps = prngPort.ops;
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durationMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nV = (freqTenthsArr ? freqTenthsArr.length : 0);
            if ((nV === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var artic = (optArtic || {});
            if ((((((((mode === "dqf_dist") || (mode === "tube")) || (mode === "fuzz")) || (mode === "wall_fuzz")) || (mode === "palm")) || (mode === "chorus")) || (mode === "wah"))) {
              var isPalmGtr = Boolean(((mode === "palm") || artic.palmMute));
              var isLegatoGtr = Boolean(((!isPalmGtr) && artic.legatoSlur));
              var hasExplicitDist = ((artic.distCode !== undefined) && (artic.distCode > 0));
              var distCfgGtr = (((mode === "dqf_dist") || hasExplicitDist) ? distOps.decodeDist13((artic.distCode || distOps.encodeDist13(distOps.DISTORTION_PRESETS_6[0]))) : null);
              var isCleanGtr = Boolean(((!isPalmGtr) && ((mode === "chorus") || ((distCfgGtr && (distCfgGtr.topology === 1)) && (distCfgGtr.driveIdx <= 2)))));
              var effDriveIdx = (distCfgGtr ? distCfgGtr.driveIdx : (isCleanGtr ? 1 : ((mode === "tube") ? 3 : ((mode === "wall_fuzz") ? 6 : 5))));
              var isLeadMicGtr = Boolean((artic.isLeadMic || (((!isCleanGtr) && (!isPalmGtr)) && (nV === 1))));
              var outGtr = raOps.renderIdealGuitarMikedInt24(freqTenthsArr, durationMs, { "palmMute": isPalmGtr, "legatoSlur": isLegatoGtr, "isClean": isCleanGtr, "isLeadMic": isLeadMicGtr, "driveIdx": effDriveIdx, "panBias": panBias, "gainBps": gainBps, "velQ10": clampIntV3(cleanZero(Math.trunc((artic.velQ10 || 900))), 380, 1024), "slideFromTenths": ((artic.slideFromTenths > 0) ? cleanZero(Math.trunc(artic.slideFromTenths)) : 0), "rollSamples": artic.rollSamples, "fretMute": Boolean(artic.fretMute), "fsCode12": artic.fsCode12, "vfCode12": artic.vfCode12 });
              if (((((mode === "dqf_dist") && ((typeof (artic.tfCode12)) === "number")) && (artic.tfCode12 >= 86016)) && (artic.tfCode12 < 90112))) {
                var tfBlend = (((((cleanZero(Math.trunc(artic.tfCode12)) - 86016)) >>> 0) >>> (10)) & 3);
                if ((((tfBlend > 0) && tfPort) && tfPort.ops)) {
                  var tmRes = tfPort.ops.applyToneMatchStereoInt24(outGtr.pcmL, outGtr.pcmR, artic.tfCode12);
                  if (((tmRes && tmRes.applied) && (tmRes.peak > 0))) {
                    outGtr.peak = tmRes.peak;
                  }
                }
              }
              return outGtr;
            }
            var isPiano = (mode === "piano_grand");
            var isRhodes = (mode === "ep_rhodes");
            var isChoir = (mode === "vocal_choir");
            var rollStep = ((isPiano || isRhodes) ? ((artic.rollSamples !== undefined) ? cleanZero(Math.trunc(artic.rollSamples)) : ((nV > 1) ? 320 : 0)) : 0);
            var velQ10 = clampIntV3(cleanZero(Math.trunc((artic.velQ10 || 900))), 380, 1024);
            var phC = new Int32Array(nV);
            var phL = new Int32Array(nV);
            var phR = new Int32Array(nV);
            var incC = new Int32Array(nV);
            var onset = new Int32Array(nV);
            var hamEnv14 = new Int32Array(nV);
            var fastEnv14 = new Int32Array(nV);
            var slowEnv14 = new Int32Array(nV);
            var wgA = [];
            var wgB = [];
            var wgFlip = new Uint8Array(nV);
            var wgDamp = (isPiano ? 9974 : 9954);
            var baseTbl = (isPiano ? createPianoWaveguide256() : (isChoir ? createVocalGlottal256() : null));
            for (var v = 0; v < nV; v++) {
              var fTenthsV = Math.max(300, cleanZero(Math.trunc((freqTenthsArr[v] || 2200))));
              var step = truncDivV3((fTenthsV * 16777216), (SAMPLE_RATE * 10));
              incC[v] = step;
              phL[v] = (((v + 1) * 2097152) & 16777215);
              phR[v] = (((v + 2) * 3145728) & 16777215);
              onset[v] = (v * rollStep);
              hamEnv14[v] = 16384;
              fastEnv14[v] = 16384;
              slowEnv14[v] = 16384;
              if ((isPiano || isChoir)) {
                var cpTbl = new Int32Array(256);
                cpTbl.set(baseTbl);
                wgA.push(cpTbl);
                wgB.push(new Int32Array(256));
              }
            }
            var atkSamples = (isChoir ? Math.max(24, Math.min(cleanZero(Math.trunc((nSamples) / 3)), cleanZero(Math.trunc(((SAMPLE_RATE * 92)) / 1000)))) : Math.max(12, cleanZero(Math.trunc(((SAMPLE_RATE * (isPiano ? 3 : 4))) / 1000))));
            var tailFade = Math.max(128, cleanZero(Math.trunc(((SAMPLE_RATE * (isChoir ? 42 : 20))) / 1000)));
            var normDiv = ((nV <= 1) ? 1024 : ((nV === 2) ? 1448 : ((nV === 3) ? 1774 : 2048)));
            var hammerSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var hammerSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var choirF1L = { "bp": 0, "lp": 0, "hp": 0 };
            var choirF2L = { "bp": 0, "lp": 0, "hp": 0 };
            var choirF3L = { "bp": 0, "lp": 0, "hp": 0 };
            var choirF1R = { "bp": 0, "lp": 0, "hp": 0 };
            var choirF2R = { "bp": 0, "lp": 0, "hp": 0 };
            var choirF3R = { "bp": 0, "lp": 0, "hp": 0 };
            var breathEnv14 = 16384;
            var rhodesDcAccL = 0;
            var rhodesDcAccR = 0;
            var firRing = new Int32Array(8);
            var firPtr = 0;
            var dcA = 0;
            var dcB = 0;
            var rngPick = 2271560481;
            var panL = ((panBias < 0) ? 1024 : ((panBias > 0) ? 780 : 960));
            var panR = ((panBias > 0) ? 1024 : ((panBias < 0) ? 780 : 960));
            var vibRamp = Math.max(1, cleanZero(Math.trunc(((SAMPLE_RATE * 185)) / 1000)));
            var peak = 0;
            for (var i = 0; i < nSamples; i++) {
              var sumL = 0;
              var sumR = 0;
              var maxHam14 = 0;
              var vibPpm = 0;
              if (isChoir) {
                var cVibDelay = cleanZero(Math.trunc(((SAMPLE_RATE * 85)) / 1000));
                if ((i > cVibDelay)) {
                  var cAge = (i - cVibDelay);
                  var cScale10 = ((cAge < vibRamp) ? truncDivV3((cAge * 1024), vibRamp) : 1024);
                  vibPpm = floorDivPow2V3((sin256((truncDivV3((cAge * 1340), SAMPLE_RATE) & 255)) * cScale10), 1024);
                }
              }
              for (var k = 0; k < nV; k++) {
                var localI = (i - onset[k]);
                if ((localI >= 0)) {
                  var vAtk10 = ((localI < atkSamples) ? truncDivV3((localI * 1024), atkSamples) : 1024);
                  var h14 = hamEnv14[k];
                  if ((h14 > maxHam14)) {
                    maxHam14 = h14;
                  }
                  var cInc = incC[k];
                  var lInc = (cInc - Math.max(1, floorDivPow2V3(cInc, (isChoir ? 512 : 2048))));
                  var rInc = (cInc + Math.max(1, floorDivPow2V3(cInc, (isChoir ? 256 : 1024))));
                  if ((vibPpm !== 0)) {
                    var dInc = cleanZero(Math.trunc(((cInc * vibPpm)) / 122880));
                    cInc = (cInc + dInc);
                    lInc = (lInc + dInc);
                    rInc = (rInc + dInc);
                  }
                  var pC = ((((phC[k]) >>> 0) >>> (10)) & 16383);
                  var pL = ((((phL[k]) >>> 0) >>> (10)) & 16383);
                  var pR = ((((phR[k]) >>> 0) >>> (10)) & 16383);
                  var vSigL = 0;
                  var vSigR = 0;
                  if (isPiano) {
                    var tbl = ((wgFlip[k] === 0) ? wgA[k] : wgB[k]);
                    var iC = (((pC) >>> 0) >>> (6));
                    var fC = (pC & 63);
                    var sC = (tbl[iC] + cleanZero(Math.trunc((((tbl[((iC + 1) & 255)] - tbl[iC]) * fC)) / 64)));
                    var iL = (((pL) >>> 0) >>> (6));
                    var fL = (pL & 63);
                    var sL = (tbl[iL] + cleanZero(Math.trunc((((tbl[((iL + 1) & 255)] - tbl[iL]) * fL)) / 64)));
                    var iR = (((pR) >>> 0) >>> (6));
                    var fR = (pR & 63);
                    var sR = (tbl[iR] + cleanZero(Math.trunc((((tbl[((iR + 1) & 255)] - tbl[iR]) * fR)) / 64)));
                    var knock = floorDivPow2V3((sin16384(((pC * 4) & 16383)) * (((h14 - (h14 & 15)) / 16) || 0)), 2048);
                    var pEnv10 = floorDivPow2V3(((floorDivPow2V3(fastEnv14[k], 16) * 380) + (floorDivPow2V3(slowEnv14[k], 16) * 644)), 1024);
                    var rawPL = (floorDivPow2V3((((sC * 540) + (sL * 364)) + (sR * 120)), 1024) + knock);
                    var rawPR = (floorDivPow2V3((((sC * 540) + (sR * 364)) + (sL * 120)), 1024) + knock);
                    vSigL = floorDivPow2V3((floorDivPow2V3((rawPL * pEnv10), 1024) * vAtk10), 1024);
                    vSigR = floorDivPow2V3((floorDivPow2V3((rawPR * pEnv10), 1024) * vAtk10), 1024);
                    hamEnv14[k] = floorDivPow2V3((h14 * 16180), 16384);
                    fastEnv14[k] = floorDivPow2V3((fastEnv14[k] * 16372), 16384);
                    slowEnv14[k] = floorDivPow2V3((slowEnv14[k] * 16382), 16384);
                  } else {
                    if (isRhodes) {
                      var reed = floorDivPow2V3(((sin16384(pC) * 760) + (sin16384(((pC * 2) & 16383)) * 264)), 1024);
                      var tine = floorDivPow2V3((floorDivPow2V3(((sin16384(((pC * 4) & 16383)) * 300) + (sin16384(((pC * 6) & 16383)) * 190)), 1024) * (((h14 - (h14 & 15)) / 16) || 0)), 1024);
                      var rEnv10 = floorDivPow2V3(((floorDivPow2V3(fastEnv14[k], 16) * 280) + (floorDivPow2V3(slowEnv14[k], 16) * 744)), 1024);
                      var rRaw = floorDivPow2V3((floorDivPow2V3(((reed + tine) * rEnv10), 1024) * vAtk10), 1024);
                      var rWarm = (truncDivV3(((rRaw + 60) * 1360), (920 + Math.abs((rRaw + 60)))) - 83);
                      vSigL = rWarm;
                      vSigR = rWarm;
                      hamEnv14[k] = floorDivPow2V3((h14 * 16260), 16384);
                      fastEnv14[k] = floorDivPow2V3((fastEnv14[k] * 16375), 16384);
                      slowEnv14[k] = floorDivPow2V3((slowEnv14[k] * 16382), 16384);
                    } else {
                      var tblV = wgA[k];
                      var ivC = (((pC) >>> 0) >>> (6));
                      var fvC = (pC & 63);
                      var svC = (tblV[ivC] + cleanZero(Math.trunc((((tblV[((ivC + 1) & 255)] - tblV[ivC]) * fvC)) / 64)));
                      var ivL = (((pL) >>> 0) >>> (6));
                      var fvL = (pL & 63);
                      var svL = (tblV[ivL] + cleanZero(Math.trunc((((tblV[((ivL + 1) & 255)] - tblV[ivL]) * fvL)) / 64)));
                      var ivR = (((pR) >>> 0) >>> (6));
                      var fvR = (pR & 63);
                      var svR = (tblV[ivR] + cleanZero(Math.trunc((((tblV[((ivR + 1) & 255)] - tblV[ivR]) * fvR)) / 64)));
                      var glotL = floorDivPow2V3((((svC * 440) + (svL * 440)) + (svR * 144)), 1024);
                      var glotR = floorDivPow2V3((((svC * 440) + (svR * 440)) + (svL * 144)), 1024);
                      vSigL = floorDivPow2V3((glotL * vAtk10), 1024);
                      vSigR = floorDivPow2V3((glotR * vAtk10), 1024);
                    }
                  }
                  sumL = (sumL + vSigL);
                  sumR = (sumR + vSigR);
                  var nxtC = (phC[k] + cInc);
                  if ((isPiano && (nxtC >= 16777216))) {
                    if ((wgFlip[k] === 0)) {
                      stepWaveguideIntoL01(wgA[k], wgB[k], wgDamp);
                      wgFlip[k] = 1;
                    } else {
                      stepWaveguideIntoL01(wgB[k], wgA[k], wgDamp);
                      wgFlip[k] = 0;
                    }
                  }
                  phC[k] = (nxtC & 16777215);
                  phL[k] = ((phL[k] + lInc) & 16777215);
                  phR[k] = ((phR[k] + rInc) & 16777215);
                }
              }
              var avgL = truncDivV3((sumL * 1024), normDiv);
              var avgR = truncDivV3((sumR * 1024), normDiv);
              if (isPiano) {
                var fCutQ10 = (118 + cleanZero(Math.trunc((floorDivPow2V3((((((maxHam14 - (maxHam14 & 15)) / 16) || 0) * 230) * velQ10), 1024)) / 1024)));
                dspOps.stepSvfQ10(avgL, hammerSvfL, fCutQ10, 420);
                dspOps.stepSvfQ10(avgR, hammerSvfR, (fCutQ10 + 4), 420);
                avgL = hammerSvfL.lp;
                avgR = hammerSvfR.lp;
                var mono20 = clampIntV3(cleanZero(Math.trunc(((avgL + avgR)) / 88)), (-20), 20);
                var old20 = firRing[firPtr];
                firRing[firPtr] = mono20;
                firPtr = ((firPtr + 1) & 7);
                var na = ((((4 * dcB) - (2 * dcA)) + (3 * mono20)) - (860928 * old20));
                var nb = ((((2 * dcA) - (2 * dcB)) - (2 * mono20)) + (608768 * old20));
                dcA = na;
                dcB = nb;
                var sbQ10 = projectDc8PellQ10([dcA, dcB], 44);
                avgL = floorDivPow2V3((floorDivPow2V3(((avgL * 640) + (sbQ10 * 384)), 1024) * velQ10), 1024);
                avgR = floorDivPow2V3((floorDivPow2V3(((avgR * 640) + (sbQ10 * 384)), 1024) * velQ10), 1024);
              } else {
                if (isRhodes) {
                  var rDcL = dspOps.stepDcBlockQ18(avgL, rhodesDcAccL);
                  var rDcR = dspOps.stepDcBlockQ18(avgR, rhodesDcAccR);
                  rhodesDcAccL = rDcL[1];
                  rhodesDcAccR = rDcR[1];
                  var trem = sin256((truncDivV3((i * 1024), SAMPLE_RATE) & 255));
                  var gL = (880 + floorDivPow2V3((trem * 144), 1024));
                  var gR = (880 - floorDivPow2V3((trem * 144), 1024));
                  avgL = floorDivPow2V3((floorDivPow2V3((rDcL[0] * gL), 1024) * velQ10), 1024);
                  avgR = floorDivPow2V3((floorDivPow2V3((rDcR[0] * gR), 1024) * velQ10), 1024);
                } else {
                  var morphQ10 = Math.min(1024, truncDivV3((i * 1024), Math.max(1, nSamples)));
                  var f1Cut = (100 - floorDivPow2V3((38 * morphQ10), 1024));
                  var f2Cut = (156 - floorDivPow2V3((42 * morphQ10), 1024));
                  var f3Cut = (338 - floorDivPow2V3((32 * morphQ10), 1024));
                  var breathL = 0;
                  var breathR = 0;
                  if ((breathEnv14 > 64)) {
                    rngPick = prngPort.stepFwd(rngPick);
                    var bMix = prngOps.mixU32(rngPick);
                    var bAir = floorDivPow2V3((((bMix & 1023) - 512) * (((breathEnv14 - (breathEnv14 & 15)) / 16) || 0)), 1024);
                    var bAtk = ((i < 32) ? cleanZero(Math.trunc(((i * 1024)) / 32)) : 1024);
                    breathL = floorDivPow2V3((floorDivPow2V3((bAir * 130), 1024) * bAtk), 1024);
                    breathR = floorDivPow2V3((floorDivPow2V3(((-bAir) * 130), 1024) * bAtk), 1024);
                    breathEnv14 = floorDivPow2V3((breathEnv14 * 16270), 16384);
                  }
                  var vInL = (avgL + breathL);
                  var vInR = (avgR + breathR);
                  dspOps.stepSvfQ10(vInL, choirF1L, f1Cut, 290);
                  dspOps.stepSvfQ10(vInL, choirF2L, f2Cut, 320);
                  dspOps.stepSvfQ10(vInL, choirF3L, f3Cut, 360);
                  dspOps.stepSvfQ10(vInR, choirF1R, (f1Cut + 3), 290);
                  dspOps.stepSvfQ10(vInR, choirF2R, (f2Cut - 4), 320);
                  dspOps.stepSvfQ10(vInR, choirF3R, (f3Cut + 5), 360);
                  var vowL = floorDivPow2V3(((((choirF1L.bp * 620) + (choirF2L.bp * 440)) + (choirF3L.bp * 240)) + (choirF1L.lp * 220)), 1024);
                  var vowR = floorDivPow2V3(((((choirF1R.bp * 620) + (choirF2R.bp * 440)) + (choirF3R.bp * 240)) + (choirF1R.lp * 220)), 1024);
                  avgL = floorDivPow2V3((truncDivV3((vowL * 1320), (920 + Math.abs(vowL))) * velQ10), 1024);
                  avgR = floorDivPow2V3((truncDivV3((vowR * 1320), (920 + Math.abs(vowR))) * velQ10), 1024);
                }
              }
              var remTail = (nSamples - i);
              var endEnv10 = ((remTail < tailFade) ? truncDivV3((remTail * 1024), tailFade) : 1024);
              var rawL24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((avgL * endEnv10) * 7600)) / 1024)) * gainBps)) / 10000));
              var rawR24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((avgR * endEnv10) * 7600)) / 1024)) * gainBps)) / 10000));
              var outSL = clampIntV3(cleanZero(Math.trunc(((rawL24 * panL)) / 1024)), (-INT24_MAX), INT24_MAX);
              var outSR = clampIntV3(cleanZero(Math.trunc(((rawR24 * panR)) / 1024)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = outSL;
              pcmR[i] = outSR;
              var mag = Math.max(Math.abs(outSL), Math.abs(outSR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function renderVoicesInt24(freqTenthsArr, durationMs, waveMode, gainBps, panBias, optArtic) {
            /* @dqf:L1042 [= MESH] */
            var raOps = raPort.ops;
            var dspOps = dspPort.ops;
            var distOps = distPort.ops;
            var prngOps = prngPort.ops;
            if ((waveMode === "bass_svt")) {
              return raOps.renderIdealBassSvtInt24(freqTenthsArr, durationMs, { "gainBps": gainBps, "velQ10": (optArtic && optArtic.velQ10), "articMode": (optArtic && optArtic.bassArticMode), "vfCode12": (optArtic && optArtic.bassVfCode12) });
            }
            if (((((((((((waveMode === "piano_grand") || (waveMode === "ep_rhodes")) || (waveMode === "vocal_choir")) || (waveMode === "dqf_dist")) || (waveMode === "tube")) || (waveMode === "fuzz")) || (waveMode === "wall_fuzz")) || (waveMode === "palm")) || (waveMode === "chorus")) || (waveMode === "wah"))) {
              return renderStudioInstrumentInt24(freqTenthsArr, durationMs, waveMode, gainBps, panBias, optArtic);
            }
            var nSamples = Math.max(256, cleanZero(Math.trunc(((SAMPLE_RATE * durationMs)) / 1000)));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var nV = (freqTenthsArr ? freqTenthsArr.length : 0);
            if ((nV === 0)) {
              return { "pcmL": pcmL, "pcmR": pcmR, "peak": 0 };
            }
            var artic = (optArtic || null);
            var slideFromT = ((artic && (artic.slideFromTenths > 0)) ? cleanZero(Math.trunc(artic.slideFromTenths)) : 0);
            var isObliqueBendV = Boolean((((artic && artic.obliqueBend) && (nV >= 2)) && (slideFromT > 0)));
            var slideSamples = ((slideFromT > 0) ? Math.min(truncDivV3((nSamples * (isObliqueBendV ? 3 : 1)), (isObliqueBendV ? 5 : 3)), cleanZero(Math.trunc(((SAMPLE_RATE * (isObliqueBendV ? 112 : 52))) / 1000))) : 0);
            var isPalm = (waveMode === "palm");
            var isBass = (waveMode === "bass_svt");
            var isWah = (waveMode === "wah");
            var isFuzz = (waveMode === "fuzz");
            var isWallFuzz = (waveMode === "wall_fuzz");
            var isTube = (waveMode === "tube");
            var isHighGain = (((isFuzz || isWallFuzz) || isPalm) || isWah);
            var isWg = (((((waveMode === "s20") || isHighGain) || (waveMode === "chorus")) || isTube) || isBass);
            var isStereoDetune = ((((waveMode === "chorus") || (waveMode === "detune_saw")) || isWallFuzz) || isPalm);
            var wgDamp = (isPalm ? 9680 : (isBass ? 9870 : (isHighGain ? 9948 : 9920)));
            var phases = new Int32Array(nV);
            var phases2 = (isStereoDetune ? new Int32Array(nV) : null);
            var phases3 = (isWallFuzz ? new Int32Array(nV) : null);
            var inc = new Int32Array(nV);
            var incStart = ((slideSamples > 0) ? new Int32Array(nV) : null);
            var inc2 = (isStereoDetune ? new Int32Array(nV) : null);
            var inc3 = (isWallFuzz ? new Int32Array(nV) : null);
            var wgA = [];
            var wgB = [];
            var wgFlip = new Uint8Array(nV);
            var wgAR = ((isWallFuzz || isPalm) ? [] : null);
            var wgBR = ((isWallFuzz || isPalm) ? [] : null);
            var wgFlipR = ((isWallFuzz || isPalm) ? new Uint8Array(nV) : null);
            var wgAC = (isWallFuzz ? [] : null);
            var wgBC = (isWallFuzz ? [] : null);
            var wgFlipC = (isWallFuzz ? new Uint8Array(nV) : null);
            for (var v = 0; v < nV; v++) {
              var stepInc = truncDivV3((freqTenthsArr[v] * 16777216), (SAMPLE_RATE * 10));
              inc[v] = stepInc;
              if (incStart) {
                var sTenths = ((v === 0) ? slideFromT : (isObliqueBendV ? freqTenthsArr[v] : Math.max(80, truncDivV3((freqTenthsArr[v] * slideFromT), Math.max(1, freqTenthsArr[0])))));
                incStart[v] = truncDivV3((sTenths * 16777216), (SAMPLE_RATE * 10));
              }
              if (isStereoDetune) {
                var fDiv = (isWallFuzz ? 341 : (isPalm ? 513 : 257));
                inc2[v] = (stepInc + Math.max(1, truncDivV3(stepInc, fDiv)));
                phases2[v] = (((v + 1) * 3145728) & 16777215);
                if (isWallFuzz) {
                  inc3[v] = Math.max(1, (stepInc - Math.max(1, cleanZero(Math.trunc((stepInc) / 341)))));
                  phases3[v] = (((v + 2) * 5242880) & 16777215);
                }
              }
              if (isWg) {
                var gPick = (((artic && (artic.pickupMode !== undefined)) && (artic.pickupMode >= 0)) ? cleanZero(Math.trunc(artic.pickupMode)) : resolveAutoPickupModeLat(null, waveMode));
                if (isBass) {
                  wgA.push(createBassWaveguide256(freqTenthsArr[v]));
                } else {
                  if ((waveMode === "s20")) {
                    wgA.push(createPluckedWaveguide256(v));
                  } else {
                    wgA.push(createPickupWaveguide256(v, gPick));
                  }
                }
                wgB.push(new Int32Array(256));
                if ((isWallFuzz || isPalm)) {
                  wgAR.push(createPickupWaveguide256((v + 5), gPick));
                  wgBR.push(new Int32Array(256));
                  if (isWallFuzz) {
                    wgAC.push(createPickupWaveguide256((v + 11), gPick));
                    wgBC.push(new Int32Array(256));
                  }
                }
              }
            }
            var atk = Math.max(16, cleanZero(Math.trunc(((SAMPLE_RATE * (isPalm ? 2 : (isBass ? 4 : 6)))) / 1000)));
            var relStart = cleanZero(Math.trunc(((nSamples * 76)) / 100));
            var tailFade = Math.max(96, cleanZero(Math.trunc(((SAMPLE_RATE * 16)) / 1000)));
            var velQ10 = ((artic && (artic.velQ10 !== undefined)) ? clampIntV3(cleanZero(Math.trunc(artic.velQ10)), 256, 1024) : 960);
            var palmDecayMul = (16356 + Math.min(18, Math.max(0, floorDivPow2V3((velQ10 - 780), 16))));
            var palmEnv14 = 16384;
            var bassEnv20 = 1048576;
            var wgEnv20 = 1048576;
            var wgPunch14 = 16384;
            var wgTauSamples = (isHighGain ? 28000 : 42000);
            var wgRakeStep = ((((isWg && (!isBass)) && (nV > 1)) && (slideSamples === 0)) ? Math.min(340, Math.max(0, truncDivV3(cleanZero(Math.trunc((nSamples) / 5)), (nV - 1)))) : 0);
            var bassPickLp = 0;
            var pickSnap14 = 16384;
            var wahEnv14 = 16384;
            var normDiv = ((nV <= 1) ? 1024 : ((nV === 2) ? 1448 : ((nV === 3) ? 1774 : 2048)));
            var preLpL = 0;
            var preLpR = 0;
            var preLpC = 0;
            var dcAccL = 0;
            var dcAccR = 0;
            var dcAccC = 0;
            var tubeBPlusQ16 = 65536;
            var muffState = { "muffLpL": 0, "muffHpLpL": 0, "muffLpR": 0, "muffHpLpR": 0 };
            var wahSvfL = { "bp": 0, "lp": 0, "hp": 0 };
            var wahSvfR = { "bp": 0, "lp": 0, "hp": 0 };
            var thBpL = 0;
            var thLpL = 0;
            var thBpR = 0;
            var thLpR = 0;
            var prBpL = 0;
            var prLpL = 0;
            var prBpR = 0;
            var prLpR = 0;
            var cone1L = 0;
            var cone2L = 0;
            var cone1R = 0;
            var cone2R = 0;
            var hgCabRingL = (isHighGain ? new Int32Array(256) : null);
            var hgCabRingR = (isHighGain ? new Int32Array(256) : null);
            var hgCabPtr = 0;
            var firRing = new Int32Array(8);
            var firPtr = 0;
            var dcA = 0;
            var dcB = 0;
            var rngPick = 2271560481;
            var peak = 0;
            var panL = ((panBias < 0) ? 1024 : ((panBias > 0) ? 780 : 960));
            var panR = ((panBias > 0) ? 1024 : ((panBias < 0) ? 780 : 960));
            var allowVoiceVib = Boolean((artic && artic.allowVibrato));
            var vibDelay = cleanZero(Math.trunc(((SAMPLE_RATE * 300)) / 1000));
            var vibRampV = Math.max(1, cleanZero(Math.trunc(((SAMPLE_RATE * 180)) / 1000)));
            for (var i = 0; i < nSamples; i++) {
              var envQ10 = 1024;
              if ((i < atk)) {
                envQ10 = truncDivV3((i * 1024), atk);
              } else {
                if (isPalm) {
                  palmEnv14 = floorDivPow2V3((palmEnv14 * palmDecayMul), 16384);
                  envQ10 = (((palmEnv14 - (palmEnv14 & 15)) / 16) || 0);
                  if (((nSamples - i) < tailFade)) {
                    envQ10 = truncDivV3((envQ10 * (nSamples - i)), tailFade);
                  }
                } else {
                  if (isBass) {
                    if ((bassEnv20 > 450560)) {
                      bassEnv20 = (bassEnv20 - floorDivPow2V3((bassEnv20 - 450560), 4096));
                    }
                    bassEnv20 = (bassEnv20 - (((bassEnv20 - (bassEnv20 & 65535)) / 65536) || 0));
                    envQ10 = (((bassEnv20 - (bassEnv20 & 1023)) / 1024) || 0);
                    if (((nSamples - i) < tailFade)) {
                      envQ10 = truncDivV3((envQ10 * (nSamples - i)), tailFade);
                    }
                  } else {
                    if (isWg) {
                      wgEnv20 = Math.max(0, (wgEnv20 - Math.max(1, truncDivV3(wgEnv20, wgTauSamples))));
                      var wgBase10 = ((330 + floorDivPow2V3(((((wgEnv20 - (wgEnv20 & 1023)) / 1024) || 0) * 694), 1024)) + floorDivPow2V3(((((wgPunch14 - (wgPunch14 & 15)) / 16) || 0) * 185), 1024));
                      if ((wgPunch14 > 32)) {
                        wgPunch14 = floorDivPow2V3((wgPunch14 * 16170), 16384);
                      }
                      envQ10 = Math.min(1120, wgBase10);
                      if (((nSamples - i) < tailFade)) {
                        envQ10 = truncDivV3((envQ10 * (nSamples - i)), tailFade);
                      }
                    } else {
                      if ((waveMode === "fir8")) {
                        var remP = (nSamples - i);
                        var linP = truncDivV3((remP * 1024), Math.max(1, (nSamples - atk)));
                        envQ10 = cleanZero(Math.trunc(((linP * linP)) / 1024));
                      } else {
                        if ((i > relStart)) {
                          envQ10 = truncDivV3(((nSamples - i) * 1024), Math.max(1, (nSamples - relStart)));
                        }
                      }
                    }
                  }
                }
              }
              var pickQ10 = 0;
              if ((((isHighGain || isTube) || isBass) && (pickSnap14 > 64))) {
                rngPick = prngPort.stepFwd(rngPick);
                var mixedPickV = prngOps.mixU32(rngPick);
                pickQ10 = floorDivPow2V3((((mixedPickV & 1023) - 512) * (((pickSnap14 - (pickSnap14 & 15)) / 16) || 0)), 1024);
                var snapMulV = (isBass ? 15600 : (isTube ? 15880 : 16260));
                pickSnap14 = floorDivPow2V3((pickSnap14 * snapMulV), 16384);
              }
              var effPickQ10 = pickQ10;
              if (isBass) {
                bassPickLp = (bassPickLp + floorDivPow2V3((pickQ10 - bassPickLp), 4));
                effPickQ10 = bassPickLp;
              }
              var slidePermil = 1000;
              if (((slideSamples > 0) && (i < slideSamples))) {
                var remSl = (slideSamples - i);
                var remPct = truncDivV3((remSl * 100), slideSamples);
                slidePermil = (1000 - cleanZero(Math.trunc((((remPct * remPct) * remPct)) / 1000)));
              }
              var vibPpm = 0;
              if (((((allowVoiceVib && (!isPalm)) && (!isBass)) && (nV === 1)) && (i > vibDelay))) {
                var vibAgeV = (i - vibDelay);
                var vibScaleV = ((vibAgeV < vibRampV) ? truncDivV3((vibAgeV * 1024), vibRampV) : 1024);
                var vibStep = (truncDivV3((vibAgeV * 1280), SAMPLE_RATE) & 255);
                vibPpm = floorDivPow2V3((sin256(vibStep) * vibScaleV), 1024);
              }
              var sumL = 0;
              var sumR = 0;
              var sumC = 0;
              var wgDriveEnv10 = (260 + floorDivPow2V3(((((wgEnv20 - (wgEnv20 & 1023)) / 1024) || 0) * 764), 1024));
              for (var k = 0; k < nV; k++) {
                if ((!((wgRakeStep > 0) && (i < (k * wgRakeStep))))) {
                  if ((((wgRakeStep > 0) && (i === (k * wgRakeStep))) && (k > 0))) {
                    pickSnap14 = Math.max(pickSnap14, 7200);
                  }
                  var curInc = inc[k];
                  if ((incStart && (slidePermil < 1000))) {
                    curInc = (incStart[k] + cleanZero(Math.trunc((((inc[k] - incStart[k]) * slidePermil)) / 1000)));
                  }
                  if ((vibPpm !== 0)) {
                    curInc = (curInc + cleanZero(Math.trunc(((curInc * vibPpm)) / 131072)));
                  }
                  var ph24 = phases[k];
                  var p14 = ((((ph24) >>> 0) >>> (10)) & 16383);
                  var sigL = 0;
                  var sigR = 0;
                  var sigC = 0;
                  if (isWg) {
                    var curTbl = ((wgFlip[k] === 0) ? wgA[k] : wgB[k]);
                    var idxW = (((p14) >>> 0) >>> (6));
                    var fracW = (p14 & 63);
                    var y0 = curTbl[idxW];
                    var y1 = curTbl[((idxW + 1) & 255)];
                    sigL = (y0 + cleanZero(Math.trunc((((y1 - y0) * fracW)) / 64)));
                    if ((waveMode === "chorus")) {
                      var p14b = ((((phases2[k]) >>> 0) >>> (10)) & 16383);
                      var idxB = (((p14b) >>> 0) >>> (6));
                      var fracB = (p14b & 63);
                      var b0 = curTbl[idxB];
                      var b1 = curTbl[((idxB + 1) & 255)];
                      var detuned = (b0 + cleanZero(Math.trunc((((b1 - b0) * fracB)) / 64)));
                      sigR = cleanZero(Math.trunc((((sigL * 360) + (detuned * 664))) / 1024));
                      sigL = cleanZero(Math.trunc((((sigL * 664) + (detuned * 360))) / 1024));
                      phases2[k] = ((phases2[k] + inc2[k]) & 16777215);
                    } else {
                      if ((isWallFuzz || isPalm)) {
                        var curTblR = ((wgFlipR[k] === 0) ? wgAR[k] : wgBR[k]);
                        var p14w = ((((phases2[k]) >>> 0) >>> (10)) & 16383);
                        var idxWR = (((p14w) >>> 0) >>> (6));
                        var fracWR = (p14w & 63);
                        var r0 = curTblR[idxWR];
                        var r1 = curTblR[((idxWR + 1) & 255)];
                        var rawR2 = (r0 + cleanZero(Math.trunc((((r1 - r0) * fracWR)) / 64)));
                        var biteWeight10 = floorDivPow2V3((165 * (((wgEnv20 - (wgEnv20 & 1023)) / 1024) || 0)), 1024);
                        var wgWeight10 = (1024 - biteWeight10);
                        var biteL = sin16384(((p14 * 2) & 16383));
                        var biteR = sin16384(((p14w * 2) & 16383));
                        if (isWallFuzz) {
                          sigC = cleanZero(Math.trunc(((floorDivPow2V3(((sigL * wgWeight10) + (biteL * biteWeight10)), 1024) * wgDriveEnv10)) / 1024));
                          var curTblL3 = ((wgFlipC[k] === 0) ? wgAC[k] : wgBC[k]);
                          var p14l3 = ((((phases3[k]) >>> 0) >>> (10)) & 16383);
                          var idxWL3 = (((p14l3) >>> 0) >>> (6));
                          var fracWL3 = (p14l3 & 63);
                          var l0 = curTblL3[idxWL3];
                          var l1 = curTblL3[((idxWL3 + 1) & 255)];
                          var rawL3 = (l0 + cleanZero(Math.trunc((((l1 - l0) * fracWL3)) / 64)));
                          var biteL3 = sin16384(((p14l3 * 2) & 16383));
                          sigL = cleanZero(Math.trunc(((floorDivPow2V3(((rawL3 * wgWeight10) + (biteL3 * biteWeight10)), 1024) * wgDriveEnv10)) / 1024));
                          sigR = cleanZero(Math.trunc(((floorDivPow2V3(((rawR2 * wgWeight10) + (biteR * biteWeight10)), 1024) * wgDriveEnv10)) / 1024));
                          var curInc3 = inc3[k];
                          if ((incStart && (slidePermil < 1000))) {
                            curInc3 = Math.max(1, (curInc - Math.max(1, cleanZero(Math.trunc((curInc) / 341)))));
                          }
                          var nxtPh3 = (phases3[k] + curInc3);
                          if ((nxtPh3 >= 16777216)) {
                            if ((wgFlipC[k] === 0)) {
                              stepWaveguideIntoL01(wgAC[k], wgBC[k], wgDamp);
                              wgFlipC[k] = 1;
                            } else {
                              stepWaveguideIntoL01(wgBC[k], wgAC[k], wgDamp);
                              wgFlipC[k] = 0;
                            }
                          }
                          phases3[k] = (nxtPh3 & 16777215);
                        } else {
                          sigL = cleanZero(Math.trunc(((floorDivPow2V3(((sigL * wgWeight10) + (biteL * biteWeight10)), 1024) * wgDriveEnv10)) / 1024));
                          sigR = cleanZero(Math.trunc(((floorDivPow2V3(((rawR2 * wgWeight10) + (biteR * biteWeight10)), 1024) * wgDriveEnv10)) / 1024));
                        }
                        var curInc2 = inc2[k];
                        if ((incStart && (slidePermil < 1000))) {
                          curInc2 = (curInc + Math.max(1, truncDivV3(curInc, (isWallFuzz ? 341 : 513))));
                        }
                        var nxtPh2 = (phases2[k] + curInc2);
                        if ((nxtPh2 >= 16777216)) {
                          if ((wgFlipR[k] === 0)) {
                            stepWaveguideIntoL01(wgAR[k], wgBR[k], wgDamp);
                            wgFlipR[k] = 1;
                          } else {
                            stepWaveguideIntoL01(wgBR[k], wgAR[k], wgDamp);
                            wgFlipR[k] = 0;
                          }
                        }
                        phases2[k] = (nxtPh2 & 16777215);
                      } else {
                        if (isBass) {
                          sigR = sigL;
                        } else {
                          if ((isFuzz || isWah)) {
                            var biteF10 = floorDivPow2V3((155 * (((wgEnv20 - (wgEnv20 & 1023)) / 1024) || 0)), 1024);
                            var bite = sin16384(((p14 * 2) & 16383));
                            sigL = cleanZero(Math.trunc(((floorDivPow2V3(((sigL * (1024 - biteF10)) + (bite * biteF10)), 1024) * wgDriveEnv10)) / 1024));
                          } else {
                            if (isTube) {
                              sigL = floorDivPow2V3((sigL * wgDriveEnv10), 1024);
                            }
                          }
                          sigR = sigL;
                        }
                      }
                    }
                  } else {
                    if ((waveMode === "pulse25")) {
                      var c1 = sin16384(((p14 + 4096) & 16383));
                      var c2 = sin16384((((p14 * 2) + 4096) & 16383));
                      var c3 = sin16384((((p14 * 3) + 4096) & 16383));
                      var c5 = sin16384((((p14 * 5) + 4096) & 16383));
                      var c6 = sin16384((((p14 * 6) + 4096) & 16383));
                      var c7 = sin16384((((p14 * 7) + 4096) & 16383));
                      sigL = cleanZero(Math.trunc((((((((c1 * 504) + (c2 * 356)) + (c3 * 168)) - (c5 * 101)) - (c6 * 119)) - (c7 * 72))) / 1024));
                      sigR = sigL;
                    } else {
                      if ((waveMode === "detune_saw")) {
                        var hs1 = cleanZero(Math.trunc((((((sin16384(p14) * 520) + (sin16384(((p14 * 2) & 16383)) * 250)) + (sin16384(((p14 * 3) & 16383)) * 140)) + (sin16384(((p14 * 4) & 16383)) * 114))) / 1024));
                        var p14s = ((((phases2[k]) >>> 0) >>> (10)) & 16383);
                        var hs2 = cleanZero(Math.trunc((((((sin16384(p14s) * 520) + (sin16384(((p14s * 2) & 16383)) * 250)) + (sin16384(((p14s * 3) & 16383)) * 140)) + (sin16384(((p14s * 4) & 16383)) * 114))) / 1024));
                        sigL = cleanZero(Math.trunc((((hs1 * 680) + (hs2 * 344))) / 1024));
                        sigR = cleanZero(Math.trunc((((hs1 * 344) + (hs2 * 680))) / 1024));
                        phases2[k] = ((phases2[k] + inc2[k]) & 16777215);
                      } else {
                        var h1 = sin16384(p14);
                        sigL = h1;
                        if ((waveMode === "saw")) {
                          sigL = cleanZero(Math.trunc(((((((h1 * 540) + (sin16384(((p14 * 2) & 16383)) * 240)) + (sin16384(((p14 * 3) & 16383)) * 130)) + (sin16384(((p14 * 4) & 16383)) * 70)) + (sin16384(((p14 * 5) & 16383)) * 44))) / 1024));
                        } else {
                          if ((waveMode === "fir8")) {
                            var sawQ10 = (((((p14) >>> 0) >>> (3)) & 2047) - 1024);
                            sigL = cleanZero(Math.trunc((((h1 * 560) + (cleanZero(Math.trunc(((sawQ10 * envQ10)) / 1024)) * 464))) / 1024));
                          } else {
                            if ((waveMode === "perc_crest")) {
                              sigL = sin16384(((p14 + cleanZero(Math.trunc(((envQ10 * 900)) / 1024))) & 16383));
                            } else {
                              if ((waveMode === "perc_ret")) {
                                var tri = (((((p14) >>> 0) >>> (2)) & 2047) - 1024);
                                sigL = cleanZero(Math.trunc((((tri * 500) + (sin16384(((p14 * 3) & 16383)) * 524))) / 1024));
                              }
                            }
                          }
                        }
                        sigR = sigL;
                      }
                    }
                  }
                  sumL = (sumL + sigL);
                  sumR = (sumR + sigR);
                  if (isWallFuzz) {
                    sumC = (sumC + sigC);
                  }
                  var nxtPh = (ph24 + curInc);
                  if ((isWg && (nxtPh >= 16777216))) {
                    if ((wgFlip[k] === 0)) {
                      stepWaveguideIntoL01(wgA[k], wgB[k], wgDamp);
                      wgFlip[k] = 1;
                    } else {
                      stepWaveguideIntoL01(wgB[k], wgA[k], wgDamp);
                      wgFlip[k] = 0;
                    }
                  }
                  phases[k] = (nxtPh & 16777215);
                }
              }
              var avgL = (isHighGain ? (truncDivV3((sumL * 1024), normDiv) + floorDivPow2V3((pickQ10 * 320), 1024)) : (isTube ? truncDivV3((sumL * 1024), normDiv) : truncDivV3(sumL, nV)));
              var avgR = (isHighGain ? (truncDivV3((sumR * 1024), normDiv) - floorDivPow2V3((pickQ10 * 280), 1024)) : (isTube ? truncDivV3((sumR * 1024), normDiv) : truncDivV3(sumR, nV)));
              var avgC = (isWallFuzz ? (truncDivV3((sumC * 1024), normDiv) + floorDivPow2V3((pickQ10 * 140), 1024)) : 0);
              if (isWah) {
                var wahLfo = sin256((truncDivV3((i * 880), SAMPLE_RATE) & 255));
                var wahFreqQ10 = ((68 + cleanZero(Math.trunc((((((wahEnv14 - (wahEnv14 & 15)) / 16) || 0) * 230)) / 1024))) + cleanZero(Math.trunc((((wahLfo + 1024) * 44)) / 1024)));
                dspOps.stepSvfQ10(avgL, wahSvfL, wahFreqQ10, 280);
                dspOps.stepSvfQ10(avgR, wahSvfR, (wahFreqQ10 + 12), 280);
                avgL = cleanZero(Math.trunc((((avgL * 260) + (wahSvfL.bp * 960))) / 1024));
                avgR = cleanZero(Math.trunc((((avgR * 260) + (wahSvfR.bp * 960))) / 1024));
                wahEnv14 = floorDivPow2V3((wahEnv14 * 16379), 16384);
              }
              if (isHighGain) {
                var acL = 0;
                var acR = 0;
                if (isWallFuzz) {
                  preLpL = (preLpL + floorDivPow2V3((avgL - preLpL), 64));
                  preLpR = (preLpR + floorDivPow2V3((avgR - preLpR), 64));
                  preLpC = (preLpC + floorDivPow2V3((avgC - preLpC), 64));
                  var mInL = (avgL - floorDivPow2V3((preLpL * 380), 1024));
                  var mInR = (avgR - floorDivPow2V3((preLpR * 380), 1024));
                  var mInC = (avgC - floorDivPow2V3((preLpC * 380), 1024));
                  var mSatL = distOps.shapeOpAmpMuff3StageQ10(mInL, 16800);
                  var mSatR = distOps.shapeOpAmpMuff3StageQ10(mInR, 16800);
                  var mSatC = distOps.shapeOpAmpMuff3StageQ10(mInC, 15200);
                  var dcML = dspOps.stepDcBlockQ18(mSatL, dcAccL);
                  var dcMR = dspOps.stepDcBlockQ18(mSatR, dcAccR);
                  var dcMC = dspOps.stepDcBlockQ18(mSatC, dcAccC);
                  dcAccL = dcML[1];
                  dcAccR = dcMR[1];
                  dcAccC = dcMC[1];
                  var wallMixL = cleanZero(Math.trunc((((dcML[0] * 780) + (dcMC[0] * 380))) / 1024));
                  var wallMixR = cleanZero(Math.trunc((((dcMR[0] * 780) + (dcMC[0] * 380))) / 1024));
                  acL = distOps.stepBigMuffToneStackQ10(wallMixL, muffState, false, 1);
                  acR = distOps.stepBigMuffToneStackQ10(wallMixR, muffState, true, 1);
                } else {
                  if (isFuzz) {
                    preLpL = (preLpL + floorDivPow2V3((avgL - preLpL), 32));
                    preLpR = (preLpR + floorDivPow2V3((avgR - preLpR), 32));
                    var gInL = (avgL - floorDivPow2V3((preLpL * 850), 1024));
                    var gInR = (avgR - floorDivPow2V3((preLpR * 850), 1024));
                    var gSatL = distOps.shapeSeattleGrungeAsymQ10(gInL, 10800);
                    var gSatR = distOps.shapeSeattleGrungeAsymQ10(gInR, 10800);
                    var dcGL = dspOps.stepDcBlockQ18(gSatL, dcAccL);
                    var dcGR = dspOps.stepDcBlockQ18(gSatR, dcAccR);
                    dcAccL = dcGL[1];
                    dcAccR = dcGR[1];
                    acL = dcGL[0];
                    acR = dcGR[0];
                  } else {
                    if (isPalm) {
                      preLpL = (preLpL + floorDivPow2V3((avgL - preLpL), 32));
                      preLpR = (preLpR + floorDivPow2V3((avgR - preLpR), 32));
                      var pInL = (avgL - floorDivPow2V3((preLpL * 820), 1024));
                      var pInR = (avgR - floorDivPow2V3((preLpR * 820), 1024));
                      var palmDrive = (7400 + Math.max(0, ((velQ10 - 680) * 14)));
                      var pSatL = distOps.shapeSeattleGrungeAsymQ10(pInL, palmDrive);
                      var pSatR = distOps.shapeSeattleGrungeAsymQ10(pInR, palmDrive);
                      var dcPLm = dspOps.stepDcBlockQ18(pSatL, dcAccL);
                      var dcPRm = dspOps.stepDcBlockQ18(pSatR, dcAccR);
                      dcAccL = dcPLm[1];
                      dcAccR = dcPRm[1];
                      acL = dcPLm[0];
                      acR = dcPRm[0];
                    } else {
                      preLpL = (preLpL + floorDivPow2V3((avgL - preLpL), 64));
                      preLpR = (preLpR + floorDivPow2V3((avgR - preLpR), 64));
                      var tightL = (avgL - floorDivPow2V3((preLpL * 740), 1024));
                      var tightR = (avgR - floorDivPow2V3((preLpR * 740), 1024));
                      var u1L = (cleanZero(Math.trunc(((tightL * 1980)) / 1024)) + 64);
                      var u1R = (cleanZero(Math.trunc(((tightR * 1980)) / 1024)) + 64);
                      var st1L = (truncDivV3((u1L * 1664), (768 + Math.abs(u1L))) - 128);
                      var st1R = (truncDivV3((u1R * 1664), (768 + Math.abs(u1R))) - 128);
                      var st2L = truncDivV3((st1L * 1760), (768 + Math.abs(st1L)));
                      var st2R = truncDivV3((st1R * 1760), (768 + Math.abs(st1R)));
                      var dcPL = dspOps.stepDcBlockQ18(st2L, dcAccL);
                      var dcPR = dspOps.stepDcBlockQ18(st2R, dcAccR);
                      dcAccL = dcPL[1];
                      dcAccR = dcPR[1];
                      acL = dcPL[0];
                      acR = dcPR[0];
                    }
                  }
                }
                var thHiL = ((acL - thLpL) - floorDivPow2V3((420 * thBpL), 1024));
                thBpL = (thBpL + floorDivPow2V3((15 * thHiL), 1024));
                thLpL = (thLpL + floorDivPow2V3((15 * thBpL), 1024));
                var thHiR = ((acR - thLpR) - floorDivPow2V3((420 * thBpR), 1024));
                thBpR = (thBpR + floorDivPow2V3((15 * thHiR), 1024));
                thLpR = (thLpR + floorDivPow2V3((15 * thBpR), 1024));
                var prF = ((isFuzz || isPalm) ? 215 : 295);
                var prHiL = ((acL - prLpL) - floorDivPow2V3((560 * prBpL), 1024));
                prBpL = (prBpL + floorDivPow2V3((prF * prHiL), 1024));
                prLpL = (prLpL + floorDivPow2V3((prF * prBpL), 1024));
                var prHiR = ((acR - prLpR) - floorDivPow2V3((560 * prBpR), 1024));
                prBpR = (prBpR + floorDivPow2V3((prF * prHiR), 1024));
                prLpR = (prLpR + floorDivPow2V3((prF * prBpR), 1024));
                var useFirCabHere = Boolean(((isWallFuzz || isFuzz) || isPalm));
                var thGain = (useFirCabHere ? (isPalm ? 260 : 185) : 410);
                var prGainV = (useFirCabHere ? 0 : 340);
                var cabInL = (acL + floorDivPow2V3(((thBpL * thGain) + (prBpL * prGainV)), 1024));
                var cabInR = (acR + floorDivPow2V3(((thBpR * thGain) + (prBpR * prGainV)), 1024));
                var cAlpha = (isWallFuzz ? 430 : 420);
                if (useFirCabHere) {
                  var hgTapsL = (isPalm ? distOps.CAB_FIR128_TIGHT_MODERN_Q14 : distOps.CAB_FIR128_V30_SM57_Q14);
                  var hgTapsR = (isWallFuzz ? distOps.CAB_FIR128_GREENBACK_R121_Q14 : hgTapsL);
                  var hgCab = distOps.convolveCabFir128Stereo(cabInL, cabInR, hgCabRingL, hgCabRingR, hgCabPtr, hgTapsL, hgTapsR);
                  hgCabPtr = hgCab[2];
                  var wTrim = (isWallFuzz ? 790 : (isPalm ? 810 : 760));
                  var wRawL = cleanZero(Math.trunc(((hgCab[0] * wTrim)) / 1024));
                  var wRawR = cleanZero(Math.trunc(((hgCab[1] * wTrim)) / 1024));
                  avgL = ((Math.abs(wRawL) > 940) ? truncDivV3((wRawL * 1130), (300 + Math.abs(wRawL))) : wRawL);
                  avgR = ((Math.abs(wRawR) > 940) ? truncDivV3((wRawR * 1130), (300 + Math.abs(wRawR))) : wRawR);
                } else {
                  cone1L = (cone1L + floorDivPow2V3(((cabInL - cone1L) * cAlpha), 1024));
                  cone2L = (cone2L + floorDivPow2V3(((cone1L - cone2L) * cAlpha), 1024));
                  cone1R = (cone1R + floorDivPow2V3(((cabInR - cone1R) * cAlpha), 1024));
                  cone2R = (cone2R + floorDivPow2V3(((cone1R - cone2R) * cAlpha), 1024));
                  avgL = cleanZero(Math.trunc(((cone2L * 820)) / 1024));
                  avgR = cleanZero(Math.trunc(((cone2R * 820)) / 1024));
                }
              } else {
                if (isTube) {
                  preLpL = (preLpL + floorDivPow2V3((avgL - preLpL), 32));
                  preLpR = (preLpR + floorDivPow2V3((avgR - preLpR), 32));
                  var tInL = ((avgL - floorDivPow2V3((preLpL * 420), 1024)) + floorDivPow2V3((effPickQ10 * 115), 1024));
                  var tInR = ((avgR - floorDivPow2V3((preLpR * 420), 1024)) - floorDivPow2V3((effPickQ10 * 95), 1024));
                  var ccTL = distOps.shapeColdClipper39kQ10(cleanZero(Math.trunc(((tInL * 1580)) / 1024)));
                  var ccTR = distOps.shapeColdClipper39kQ10(cleanZero(Math.trunc(((tInR * 1580)) / 1024)));
                  var dcTL = dspOps.stepDcBlockQ18(ccTL, dcAccL);
                  var dcTR = dspOps.stepDcBlockQ18(ccTR, dcAccR);
                  dcAccL = dcTL[1];
                  dcAccR = dcTR[1];
                  var pwrDrawT = Math.max(Math.abs(dcTL[0]), Math.abs(dcTR[0]));
                  var wantRailT16 = (((((pwrDrawT > 260) ? Math.max(750, (1024 - cleanZero(Math.trunc((((pwrDrawT - 260) * 190)) / 1024)))) : 1024)) | 0) << (6));
                  if ((wantRailT16 < tubeBPlusQ16)) {
                    tubeBPlusQ16 = Math.max(48000, (tubeBPlusQ16 - Math.max(1, floorDivPow2V3((tubeBPlusQ16 - wantRailT16), 512))));
                  } else {
                    if ((tubeBPlusQ16 < 65536)) {
                      tubeBPlusQ16 = Math.min(65536, (tubeBPlusQ16 + Math.max(1, floorDivPow2V3((wantRailT16 - tubeBPlusQ16), 2048))));
                    }
                  }
                  var ppTL = distOps.stepPushPullPowerAmpQ10(dcTL[0], 1160, (((tubeBPlusQ16 - (tubeBPlusQ16 & 63)) / 64) || 0));
                  var ppTR = distOps.stepPushPullPowerAmpQ10(dcTR[0], 1160, (((tubeBPlusQ16 - (tubeBPlusQ16 & 63)) / 64) || 0));
                  var thHiTL = ((ppTL - thLpL) - floorDivPow2V3((440 * thBpL), 1024));
                  thBpL = (thBpL + floorDivPow2V3((15 * thHiTL), 1024));
                  thLpL = (thLpL + floorDivPow2V3((15 * thBpL), 1024));
                  var thHiTR = ((ppTR - thLpR) - floorDivPow2V3((440 * thBpR), 1024));
                  thBpR = (thBpR + floorDivPow2V3((15 * thHiTR), 1024));
                  thLpR = (thLpR + floorDivPow2V3((15 * thBpR), 1024));
                  var cabTL = (ppTL + floorDivPow2V3((thBpL * 320), 1024));
                  var cabTR = (ppTR + floorDivPow2V3((thBpR * 320), 1024));
                  cone1L = (cone1L + floorDivPow2V3(((cabTL - cone1L) * 440), 1024));
                  cone2L = (cone2L + floorDivPow2V3(((cone1L - cone2L) * 460), 1024));
                  cone1R = (cone1R + floorDivPow2V3(((cabTR - cone1R) * 440), 1024));
                  cone2R = (cone2R + floorDivPow2V3(((cone1R - cone2R) * 460), 1024));
                  var tRawL = cleanZero(Math.trunc(((cone2L * 840)) / 1024));
                  var tRawR = cleanZero(Math.trunc(((cone2R * 840)) / 1024));
                  avgL = ((Math.abs(tRawL) > 940) ? truncDivV3((tRawL * 1130), (300 + Math.abs(tRawL))) : tRawL);
                  avgR = ((Math.abs(tRawR) > 940) ? truncDivV3((tRawR * 1130), (300 + Math.abs(tRawR))) : tRawR);
                } else {
                  if (isBass) {
                    var inBL = (avgL + floorDivPow2V3((effPickQ10 * 96), 1024));
                    var inBR = (avgR + floorDivPow2V3((effPickQ10 * 96), 1024));
                    var satL = truncDivV3((inBL * 1320), (1024 + Math.abs(inBL)));
                    var satR = truncDivV3((inBR * 1320), (1024 + Math.abs(inBR)));
                    cone1L = (cone1L + floorDivPow2V3(((satL - cone1L) * 185), 1024));
                    cone1R = (cone1R + floorDivPow2V3(((satR - cone1R) * 185), 1024));
                    cone2L = (cone2L + floorDivPow2V3(((cone1L - cone2L) * 185), 1024));
                    cone2R = (cone2R + floorDivPow2V3(((cone1R - cone2R) * 185), 1024));
                    var dcBL = dspOps.stepDcBlockQ18(cone2L, dcAccL);
                    var dcBR = dspOps.stepDcBlockQ18(cone2R, dcAccR);
                    dcAccL = dcBL[1];
                    dcAccR = dcBR[1];
                    avgL = cleanZero(Math.trunc(((dcBL[0] * 1060)) / 1024));
                    avgR = cleanZero(Math.trunc(((dcBR[0] * 1060)) / 1024));
                  } else {
                    if ((isWg || (waveMode === "fir8"))) {
                      var mono20 = clampIntV3(cleanZero(Math.trunc(((avgL + avgR)) / 88)), (-20), 20);
                      var old20 = firRing[firPtr];
                      firRing[firPtr] = mono20;
                      firPtr = ((firPtr + 1) & 7);
                      var na = ((((4 * dcB) - (2 * dcA)) + (3 * mono20)) - (860928 * old20));
                      var nb = ((((2 * dcA) - (2 * dcB)) - (2 * mono20)) + (608768 * old20));
                      dcA = na;
                      dcB = nb;
                      var bodyQ10 = projectDc8PellQ10([dcA, dcB], 44);
                      if ((waveMode === "fir8")) {
                        avgL = bodyQ10;
                        avgR = bodyQ10;
                      } else {
                        avgL = cleanZero(Math.trunc((((avgL * 640) + (bodyQ10 * 384))) / 1024));
                        avgR = cleanZero(Math.trunc((((avgR * 640) + (bodyQ10 * 384))) / 1024));
                      }
                    }
                  }
                }
              }
              var vOutL = ((velQ10 === 960) ? avgL : cleanZero(Math.trunc(((avgL * velQ10)) / 960)));
              var vOutR = ((velQ10 === 960) ? avgR : cleanZero(Math.trunc(((avgR * velQ10)) / 960)));
              var rawL = cleanZero(Math.trunc(((cleanZero(Math.trunc((((vOutL * envQ10) * 7600)) / 1024)) * gainBps)) / 10000));
              var rawR = cleanZero(Math.trunc(((cleanZero(Math.trunc((((vOutR * envQ10) * 7600)) / 1024)) * gainBps)) / 10000));
              var sL = clampIntV3(cleanZero(Math.trunc(((rawL * panL)) / 1024)), (-INT24_MAX), INT24_MAX);
              var sR = clampIntV3(cleanZero(Math.trunc(((rawR * panR)) / 1024)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = sL;
              pcmR[i] = sR;
              var mag = Math.max(Math.abs(sL), Math.abs(sR));
              if ((mag > peak)) {
                peak = mag;
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function resolveGenreSnareStyle(genreId, genreCfg, optBpm) {
            /* @dqf:L1662 [= MESH] */
            var gid = String((genreId || ""));
            var bpmVal = cleanZero(Math.trunc((optBpm || 120)));
            if (((gid === "synth_outrun") || (gid === "chip_arcade"))) {
              return 2;
            }
            if ((genreCfg && (((genreCfg.ampProfile === 4) || (genreCfg.ampProfile === 5)) || (genreCfg.drumGroove === 5)))) {
              return 2;
            }
            if (((gid === "modal_funk_jazz") || (genreCfg && ((genreCfg.voicingMode === 4) || (genreCfg.drumGroove === 4))))) {
              return 3;
            }
            if ((bpmVal >= 215)) {
              return 3;
            }
            if ((((gid === "alt_indie90s") || (gid === "chicago_blues")) || (gid === "dqf_orbital_ji"))) {
              return 1;
            }
            if ((genreCfg && ((((genreCfg.voicingMode === 3) || (genreCfg.drumGroove === 2)) || (genreCfg.ampProfile === 0)) || (genreCfg.ampProfile === 3)))) {
              return 1;
            }
            return 0;
          }
          function sin24FromPh24Lat(p24) {
            /* @dqf:L1676 [= MESH] */
            var idx14 = ((((p24) >>> 0) >>> (10)) & 16383);
            var sub10 = (p24 & 1023);
            var y0 = sin16384(idx14);
            var y1 = sin16384(((idx14 + 1) & 16383));
            return ((y0 * 2048) + cleanZero(Math.trunc(((((y1 - y0) * 2048) * sub10)) / 1024)));
          }
          function synthDrumVoiceInt24(kind, gainBps, optCymbalCode, optSnareStyle) {
            /* @dqf:L1686 [= MESH] */
            var cymOps = cymPort.ops;
            var fsOps = fsPort.ops;
            var prngOps = prngPort.ops;
            var gBps = cleanZero(Math.trunc((gainBps || 7800)));
            var baseCyCode = (((((typeof (optCymbalCode)) === "number") && (optCymbalCode >= 12288)) && (optCymbalCode < 16384)) ? cleanZero(Math.trunc(optCymbalCode)) : 12969);
            if ((((kind === "crash") || (kind === "crash_accent")) || (kind === "crash_ride"))) {
              var effCyCode = ((kind === "crash_accent") ? cymOps.deriveAccentCode12(baseCyCode) : baseCyCode);
              return cymOps.renderCrashInt24(effCyCode, gBps, (kind === "crash_ride"));
            }
            if ((kind === "cymbal_roll")) {
              return cymOps.renderCymbalRollInt24(baseCyCode, gBps, 1280);
            }
            var sIdx = (((((typeof (optSnareStyle)) === "number") && (optSnareStyle >= 0)) && (optSnareStyle <= 4)) ? cleanZero(Math.trunc(optSnareStyle)) : 0);
            var snProf = (SNARE_PROFILES_4[sIdx] || SNARE_PROFILES_4[0]);
            if ((kind === "snare_flam")) {
              var graceSn = synthDrumVoiceInt24("snare", cleanZero(Math.trunc(((gBps * 62)) / 100)), baseCyCode, ((sIdx === 0) ? 4 : sIdx));
              var mainSn = synthDrumVoiceInt24("snare", gBps, baseCyCode, ((sIdx === 0) ? 4 : sIdx));
              var flamOff = 720;
              var flLen = Math.max(graceSn.pcmL.length, (mainSn.pcmL.length + flamOff));
              var flL = new Int32Array(flLen);
              var flR = new Int32Array(flLen);
              var flPeak = 0;
              for (var fi = 0; fi < flLen; fi++) {
                var gL = ((fi < graceSn.pcmL.length) ? cleanZero(Math.trunc(((graceSn.pcmL[fi] * 980)) / 1024)) : 0);
                var gR = ((fi < graceSn.pcmR.length) ? cleanZero(Math.trunc(((graceSn.pcmR[fi] * 780)) / 1024)) : 0);
                var mi = (fi - flamOff);
                var mL = (((mi >= 0) && (mi < mainSn.pcmL.length)) ? cleanZero(Math.trunc(((mainSn.pcmL[mi] * 940)) / 1024)) : 0);
                var mR = (((mi >= 0) && (mi < mainSn.pcmR.length)) ? mainSn.pcmR[mi] : 0);
                var sFL = clampIntV3((gL + mL), (-INT24_MAX), INT24_MAX);
                var sFR = clampIntV3((gR + mR), (-INT24_MAX), INT24_MAX);
                flL[fi] = ((fi === 0) ? 0 : sFL);
                flR[fi] = ((fi === 0) ? 0 : sFR);
                var fm = Math.max(Math.abs(flL[fi]), Math.abs(flR[fi]));
                if ((fm > flPeak)) {
                  flPeak = fm;
                }
              }
              return { "pcmL": flL, "pcmR": flR, "peak": flPeak };
            }
            var isBigRoomTom = (((kind === "tom_room_hi") || (kind === "tom_room_mid")) || (kind === "tom_room_lo"));
            var durMs = ((kind === "crash_elec") ? 920 : ((kind === "ride_shoulder") ? 920 : ((kind === "ride") ? 780 : ((kind === "hat_sizzle") ? 740 : ((kind === "ride_bell") ? 680 : ((kind === "tom_room_lo") ? 640 : ((kind === "tom_room_mid") ? 580 : ((kind === "tom_room_hi") ? 520 : ((kind === "ride_elec") ? 500 : ((kind === "hat_open_close") ? 420 : ((kind === "hat_o") ? 390 : ((kind === "snare_off") ? 360 : ((kind === "snare") ? snProf.durMs : ((kind === "hat_15_warm") ? 240 : ((kind === "kick_metal") ? 195 : ((kind === "hat_bark") ? 175 : ((kind === "kick") ? 155 : ((kind === "kick_r") ? 132 : ((kind === "hat_c") ? 76 : ((kind === "hat_pedal") ? 72 : ((kind === "hat_c_tip") ? 56 : ((kind === "ghost") ? snProf.ghostMs : 235))))))))))))))))))))));
            var nSamples = cleanZero(Math.trunc(((SAMPLE_RATE * durMs)) / 1000));
            var pcmL = new Int32Array(nSamples);
            var pcmR = new Int32Array(nSamples);
            var rng = 1513922103;
            var ph24 = 0;
            var ph2_24 = 0;
            var ph3_24 = 0;
            var ph4_24 = 0;
            var ridePingEnv = 16384;
            var peak = 0;
            var cymHaasRing = new Int32Array(32);
            var snareHaasRing = new Int32Array(32);
            var envSnap = 16384;
            var envShell = 16384;
            var envTail = 16384;
            var envWire20 = 1048576;
            var envCym20 = 1048576;
            var envTom20 = 1048576;
            var tomTau = ((kind === "tom_room_lo") ? 12400 : ((kind === "tom_room_mid") ? 9800 : 7600));
            var envCymRise20 = (((((kind === "hat_sizzle") || (kind === "hat_o")) || (kind === "hat_open_close")) || (kind === "ride_shoulder")) ? 820000 : 0);
            var cymTau = ((kind === "crash_elec") ? 18240 : ((kind === "ride_shoulder") ? 19600 : ((kind === "ride") ? 13600 : ((kind === "hat_sizzle") ? 12800 : ((kind === "ride_bell") ? 11200 : ((kind === "hat_open_close") ? 9200 : ((kind === "ride_elec") ? 8640 : ((kind === "hat_15_warm") ? 5600 : ((kind === "hat_bark") ? 4800 : 6400)))))))));
            var cymRiseTau = ((kind === "ride_shoulder") ? 2600 : ((kind === "hat_sizzle") ? 760 : 420));
            var snapMul = ((((kind === "kick") || (kind === "kick_r")) || (kind === "kick_metal")) ? ((kind === "kick_metal") ? 16120 : 16180) : ((kind === "hat_c_tip") ? 16260 : ((sIdx === 3) ? 16295 : 16325)));
            var shellMul = ((kind === "kick_metal") ? 16358 : ((kind === "kick") ? 16363 : ((kind === "kick_r") ? 16356 : ((((kind === "ride") || (kind === "ride_shoulder")) || (kind === "ride_bell")) ? 16240 : ((((kind === "snare") || (kind === "snare_off")) || (kind === "ghost")) ? snProf.shellMul : 16360)))));
            var tailMul = ((((kind === "hat_c") || (kind === "hat_c_tip")) || (kind === "hat_pedal")) ? ((kind === "hat_pedal") ? 16210 : 16296) : (((((kind === "tom_hi") || (kind === "tom_mid")) || (kind === "tom_lo")) || isBigRoomTom) ? 16368 : 16326));
            var svfCut = ((((kind === "snare") || (kind === "snare_off")) || (kind === "ghost")) ? snProf.svfCut : 340);
            var isMonoElecCym = ((kind === "ride_elec") || (kind === "crash_elec"));
            var isAnyHat = ((((((((kind === "hat_c") || (kind === "hat_c_tip")) || (kind === "hat_o")) || (kind === "hat_sizzle")) || (kind === "hat_bark")) || (kind === "hat_pedal")) || (kind === "hat_open_close")) || (kind === "hat_15_warm"));
            var isAnyRide = (((kind === "ride") || (kind === "ride_shoulder")) || (kind === "ride_bell"));
            var panL = (isMonoElecCym ? 1024 : (isAnyHat ? 820 : ((kind === "ride_shoulder") ? 1024 : (isAnyRide ? 1010 : ((kind === "kick_r") ? 952 : (((kind === "tom_hi") || (kind === "tom_room_hi")) ? 1024 : ((kind === "tom_room_lo") ? 690 : ((kind === "tom_lo") ? 660 : 980))))))));
            var panR = (isMonoElecCym ? 1024 : (isAnyHat ? 1024 : ((kind === "ride_shoulder") ? 940 : (isAnyRide ? 830 : ((kind === "kick_r") ? 1008 : (((kind === "tom_lo") || (kind === "tom_room_lo")) ? 1024 : ((kind === "tom_room_hi") ? 690 : ((kind === "tom_hi") ? 660 : 980))))))));
            var besselShellModal = ((((((((kind === "snare") || (kind === "snare_off")) || (kind === "ghost")) || (kind === "tom_hi")) || (kind === "tom_mid")) || (kind === "tom_lo")) || isBigRoomTom) ? fsOps.getDrumModalWaves16384(0) : null);
            var bronzePlateModal = (((isAnyHat || isAnyRide) || isMonoElecCym) ? fsOps.getDrumModalWaves16384((isAnyHat ? 1 : 2)) : null);
            var remDrum = new Int32Array(12);
            var prevWhite24 = 0;
            var prevHp24 = 0;
            var bp24 = 0;
            var lp24 = 0;
            var beaterLp24 = 0;
            var cymLp1L24 = 0;
            var cymLp2L24 = 0;
            var cymLp1R24 = 0;
            var cymLp2R24 = 0;
            var cymLowL24 = 0;
            var cymLowR24 = 0;
            var cymLow2L24 = 0;
            var cymLow2R24 = 0;
            var pcmHold24 = 0;
            for (var i = 0; i < nSamples; i++) {
              rng = prngPort.stepFwd(rng);
              var mixedNoise = prngOps.mixU32(rng);
              var white24 = (((mixedNoise & 8191) - 4096) * 512);
              var hp24 = clampIntV3((white24 - prevWhite24), (-2097152), 2097152);
              prevWhite24 = white24;
              var air24 = clampIntV3((hp24 - prevHp24), (-2097152), 2097152);
              prevHp24 = hp24;
              var highSvf24 = ((white24 - lp24) - fsOps.phiCarryDivInto((380 * bp24), 1024, remDrum, 0));
              bp24 = clampIntV3((bp24 + fsOps.phiCarryDivInto((svfCut * highSvf24), 1024, remDrum, 1)), (-3145728), 3145728);
              lp24 = clampIntV3((lp24 + fsOps.phiCarryDivInto((svfCut * bp24), 1024, remDrum, 2)), (-3145728), 3145728);
              beaterLp24 = (beaterLp24 + fsOps.phiCarryDivInto((110 * (lp24 - beaterLp24)), 1024, remDrum, 3));
              var eSnap14 = envSnap;
              var eShell14 = envShell;
              var eTail14 = envTail;
              var eWire14 = (((envWire20) >>> 0) >>> (6));
              var endFade10 = Math.min(1024, cleanZero(Math.trunc((((nSamples - i) * 1024)) / 192)));
              var sigL24 = 0;
              var sigR24 = 0;
              if ((((kind === "kick") || (kind === "kick_r")) || (kind === "kick_metal"))) {
                var kAtk10 = ((i < 44) ? cleanZero(Math.trunc(((i * 1024)) / 44)) : 1024);
                var baseKHz = ((kind === "kick_metal") ? 50 : ((kind === "kick_r") ? 56 : 54));
                var snapKHz = ((kind === "kick_metal") ? 156 : ((kind === "kick_r") ? 140 : 130));
                var fHz = ((baseKHz + cleanZero(Math.trunc(((snapKHz * eSnap14)) / 16384))) + cleanZero(Math.trunc(((28 * eShell14)) / 16384)));
                var kInc24 = truncDivV3((fHz * 16777216), SAMPLE_RATE);
                ph24 = ((ph24 + kInc24) & 16777215);
                var clickHz = ((kind === "kick_metal") ? 520 : 468);
                ph2_24 = ((ph2_24 + truncDivV3((clickHz * 16777216), SAMPLE_RATE)) & 16777215);
                var rawSin24 = sin24FromPh24Lat(ph24);
                var punchDrive = (2097152 + cleanZero(Math.trunc(((320000 * eSnap14)) / 16384)));
                var punchBody24 = truncDivV3((rawSin24 * punchDrive), (2097152 + cleanZero(Math.trunc(((Math.abs(rawSin24) * eSnap14)) / 98304))));
                var woodKnock24 = cleanZero(Math.trunc(((sin24FromPh24Lat(ph2_24) * eSnap14)) / 16384));
                var leatherClick24 = ((kind === "kick_metal") ? cleanZero(Math.trunc(((cleanZero(Math.trunc(((bp24 * 340)) / 1024)) * eSnap14)) / 16384)) : cleanZero(Math.trunc(((cleanZero(Math.trunc(((beaterLp24 * 260)) / 1024)) * eSnap14)) / 16384)));
                var knockW = ((kind === "kick_metal") ? 235 : 165);
                var body24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((punchBody24 * eShell14)) / 16384)) * ((kind === "kick_metal") ? 820 : 770))) / 1024));
                var rawKick24 = cleanZero(Math.trunc(((((body24 + cleanZero(Math.trunc(((woodKnock24 * knockW)) / 1024))) + cleanZero(Math.trunc(((leatherClick24 * 170)) / 1024))) * kAtk10)) / 1024));
                sigL24 = truncDivV3((rawKick24 * 4600000), (1650000 + Math.abs(rawKick24)));
                sigR24 = sigL24;
              } else {
                if ((((kind === "snare") || (kind === "snare_off")) || (kind === "ghost"))) {
                  var atkSmp = ((sIdx === 3) ? 8 : ((sIdx === 2) ? 6 : 12));
                  var sAtk10 = ((i < atkSmp) ? truncDivV3((i * 1024), atkSmp) : 1024);
                  var sHz = ((snProf.baseHz + cleanZero(Math.trunc(((snProf.snapHz * eSnap14)) / 16384))) + ((sIdx === 0) ? cleanZero(Math.trunc(((14 * eShell14)) / 16384)) : ((sIdx === 4) ? cleanZero(Math.trunc(((16 * eShell14)) / 16384)) : 0)));
                  ph24 = ((ph24 + truncDivV3((sHz * 16777216), SAMPLE_RATE)) & 16777215);
                  ph2_24 = ((ph2_24 + truncDivV3((snProf.besselHz * 16777216), SAMPLE_RATE)) & 16777215);
                  ph3_24 = ((ph3_24 + truncDivV3((snProf.rimHzA * 16777216), SAMPLE_RATE)) & 16777215);
                  ph4_24 = ((ph4_24 + truncDivV3((snProf.rimHzB * 16777216), SAMPLE_RATE)) & 16777215);
                  var shMask = (besselShellModal.tableSize - 1);
                  var shPosQ10 = cleanZero(Math.trunc((((i * sHz) * 1024)) / 188));
                  var iSh = ((((shPosQ10) >>> 0) >>> (10)) & shMask);
                  var fSh = (shPosQ10 & 1023);
                  var modalShell24 = fsOps.readHermiteWaveInt24(besselShellModal.waveL, shMask, iSh, fSh);
                  var wFund = ((sIdx === 4) ? 710 : ((sIdx === 2) ? 580 : 660));
                  var wBess = ((sIdx === 4) ? 210 : ((sIdx === 2) ? 360 : 230));
                  var shell24 = cleanZero(Math.trunc(((((sin24FromPh24Lat(ph24) * wFund) + (sin24FromPh24Lat(ph2_24) * wBess)) + (modalShell24 * 180))) / 1024));
                  var rimEnv14 = cleanZero(Math.trunc((((eSnap14 * ((sIdx === 1) ? 690 : 580)) + (eShell14 * ((sIdx === 2) ? 80 : 190)))) / 1024));
                  var rimWave24 = ((sIdx === 2) ? sin24FromPh24Lat(ph3_24) : cleanZero(Math.trunc((((sin24FromPh24Lat(ph3_24) * 580) + (sin24FromPh24Lat(ph4_24) * 444))) / 1024)));
                  var rimHoop24 = cleanZero(Math.trunc(((rimWave24 * rimEnv14)) / 16384));
                  var effRimGain = ((kind === "ghost") ? cleanZero(Math.trunc((snProf.rimGain) / 3)) : snProf.rimGain);
                  var shellHit24 = (cleanZero(Math.trunc(((shell24 * eShell14)) / 16384)) + cleanZero(Math.trunc(((rimHoop24 * effRimGain)) / 1024)));
                  var wireBodyL24 = 0;
                  if ((kind === "snare_off")) {
                    wireBodyL24 = cleanZero(Math.trunc(((beaterLp24 * 220)) / 1024));
                  } else {
                    if (snProf.monoPcm) {
                      if (((i & 1) === 0)) {
                        pcmHold24 = cleanZero(Math.trunc(((((bp24 * 390) + (hp24 * 340)) + (air24 * 220))) / 1024));
                      }
                      wireBodyL24 = pcmHold24;
                    } else {
                      if ((kind === "ghost")) {
                        wireBodyL24 = cleanZero(Math.trunc((((beaterLp24 * 360) + (bp24 * 664))) / 1024));
                      } else {
                        if ((sIdx === 4)) {
                          wireBodyL24 = cleanZero(Math.trunc((((((beaterLp24 * 330) + (bp24 * 540)) + (hp24 * 170)) + (air24 * 80))) / 1024));
                        } else {
                          if ((sIdx === 0)) {
                            wireBodyL24 = cleanZero(Math.trunc(((((bp24 * 540) + (hp24 * 250)) + (air24 * 120))) / 1024));
                          } else {
                            wireBodyL24 = cleanZero(Math.trunc(((((bp24 * 510) + (hp24 * 240)) + (air24 * 165))) / 1024));
                          }
                        }
                      }
                    }
                  }
                  var wireMod10 = (snProf.monoPcm ? 920 : (600 + cleanZero(Math.trunc(((Math.abs(shell24) * 424)) / 2097152))));
                  var wiresL24 = ((kind === "snare_off") ? wireBodyL24 : cleanZero(Math.trunc(((cleanZero(Math.trunc(((wireBodyL24 * wireMod10)) / 1024)) * eWire14)) / 16384)));
                  snareHaasRing[(i & 31)] = wiresL24;
                  var wiresR24 = wiresL24;
                  if ((((!snProf.monoPcm) && (kind !== "ghost")) && (kind !== "snare_off"))) {
                    var airDiff24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((air24 * eWire14)) / 16384)) * 240)) / 1024));
                    if ((sIdx === 4)) {
                      wiresR24 = (cleanZero(Math.trunc((((snareHaasRing[((i - 17) & 31)] * 640) + (snareHaasRing[((i - 31) & 31)] * 320))) / 1024)) - airDiff24);
                    } else {
                      if ((sIdx === 0)) {
                        wiresR24 = (cleanZero(Math.trunc((((snareHaasRing[((i - 13) & 31)] * 680) + (snareHaasRing[((i - 29) & 31)] * 240))) / 1024)) - airDiff24);
                      } else {
                        wiresR24 = (cleanZero(Math.trunc(((snareHaasRing[((i - 11) & 31)] * 860)) / 1024)) - airDiff24);
                      }
                    }
                  }
                  var stickCrack24 = ((kind === "ghost") ? cleanZero(Math.trunc(((cleanZero(Math.trunc((((beaterLp24 * 460) + (bp24 * 564))) / 1024)) * eSnap14)) / 16384)) : cleanZero(Math.trunc(((cleanZero(Math.trunc((((bp24 * 660) + (air24 * 290))) / 1024)) * eSnap14)) / 16384)));
                  var wGain = ((kind === "snare_off") ? 110 : ((kind === "ghost") ? 250 : snProf.wireGain));
                  var shWeight = ((kind === "snare_off") ? 920 : ((kind === "ghost") ? 830 : ((sIdx === 4) ? 850 : ((sIdx === 2) ? 810 : 775))));
                  var ckWeight = ((kind === "ghost") ? 280 : ((sIdx === 1) ? 420 : 385));
                  var mixSL24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((((shellHit24 * shWeight) + (wiresL24 * wGain)) + (stickCrack24 * ckWeight))) / 1024)) * sAtk10)) / 1024));
                  var mixSR24 = (snProf.monoPcm ? mixSL24 : cleanZero(Math.trunc(((cleanZero(Math.trunc(((((shellHit24 * shWeight) + (wiresR24 * wGain)) + (stickCrack24 * (ckWeight - 10)))) / 1024)) * sAtk10)) / 1024)));
                  if ((kind === "ghost")) {
                    mixSL24 = cleanZero(Math.trunc(((mixSL24 * 490)) / 1024));
                    mixSR24 = cleanZero(Math.trunc(((mixSR24 * 490)) / 1024));
                  }
                  sigL24 = truncDivV3((mixSL24 * 5600000), (1900000 + Math.abs(mixSL24)));
                  sigR24 = truncDivV3((mixSR24 * 5600000), (1900000 + Math.abs(mixSR24)));
                } else {
                  if (((kind === "ride_elec") || (kind === "crash_elec"))) {
                    var eAtk10 = ((i < 10) ? cleanZero(Math.trunc(((i * 1024)) / 10)) : 1024);
                    var eCym14 = (((envCym20) >>> 0) >>> (6));
                    ph24 = ((ph24 + truncDivV3((504 * 16777216), SAMPLE_RATE)) & 16777215);
                    var rim504_24 = cleanZero(Math.trunc(((sin24FromPh24Lat(ph24) * eShell14)) / 16384));
                    var eMask = (bronzePlateModal.tableSize - 1);
                    var chElec24 = bronzePlateModal.waveL[(i & eMask)];
                    var chElec2_24 = bronzePlateModal.waveR[((cleanZero(Math.trunc(((i * 239)) / 169)) + 53) & eMask)];
                    if (((i & 1) === 0)) {
                      pcmHold24 = ((kind === "crash_elec") ? cleanZero(Math.trunc(((((((chElec24 * 520) + (chElec2_24 * 340)) + (hp24 * 150)) + (air24 * 140)) + (bp24 * 90))) / 1024)) : cleanZero(Math.trunc((((((chElec24 * 560) + (chElec2_24 * 360)) + (hp24 * 120)) + (air24 * 150))) / 1024)));
                    }
                    ph2_24 = ((ph2_24 + truncDivV3((4368 * 16777216), SAMPLE_RATE)) & 16777215);
                    var pingElec24 = ((kind === "ride_elec") ? cleanZero(Math.trunc(((cleanZero(Math.trunc(((sin24FromPh24Lat(ph2_24) * eSnap14)) / 16384)) * 360)) / 1024)) : cleanZero(Math.trunc(((cleanZero(Math.trunc(((hp24 * eSnap14)) / 16384)) * 240)) / 1024)));
                    var bodyElec24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((pcmHold24 * eCym14)) / 16384)) * ((kind === "crash_elec") ? 860 : 780))) / 1024));
                    var rawElec24 = ((bodyElec24 + pingElec24) + cleanZero(Math.trunc(((rim504_24 * ((kind === "crash_elec") ? 160 : 96))) / 1024)));
                    cymLowL24 = (cymLowL24 + fsOps.phiCarryDivInto(((rawElec24 - cymLowL24) * ((kind === "crash_elec") ? 130 : 240)), 1024, remDrum, 4));
                    var hpElec24 = cleanZero(Math.trunc((((rawElec24 - cymLowL24) * eAtk10)) / 1024));
                    var linElec24 = cleanZero(Math.trunc(((hpElec24 * 2460)) / 1024));
                    var absElec24 = Math.abs(linElec24);
                    if ((absElec24 > 4400000)) {
                      var exE = (absElec24 - 4400000);
                      var clE = (4400000 + truncDivV3((exE * 2000000), (2000000 + exE)));
                      linElec24 = ((linElec24 < 0) ? (-clE) : clE);
                    }
                    sigL24 = linElec24;
                    sigR24 = sigL24;
                  } else {
                    if ((isAnyHat || isAnyRide)) {
                      var isHat = isAnyHat;
                      var isTipHat = (kind === "hat_c_tip");
                      var isWarm15 = (kind === "hat_15_warm");
                      var cAtk10 = ((i < 12) ? cleanZero(Math.trunc(((i * 1024)) / 12)) : 1024);
                      var brMask = (bronzePlateModal.tableSize - 1);
                      var pitchRate10 = (isWarm15 ? 890 : (isAnyRide ? ((kind === "ride_shoulder") ? 910 : 960) : (isTipHat ? 1140 : 1036)));
                      var weylCym = (prngOps.weyl2378((i + 23), 1) - 1189);
                      var posQ10 = ((i * pitchRate10) + cleanZero(Math.trunc(((weylCym * 5)) / 8)));
                      var idxB = ((((posQ10) >>> 0) >>> (10)) & brMask);
                      var fracB = (posQ10 & 1023);
                      var metal1L24 = fsOps.readHermiteWaveInt24(bronzePlateModal.waveL, brMask, idxB, fracB);
                      var metal1R24 = fsOps.readHermiteWaveInt24(bronzePlateModal.waveR, brMask, ((idxB + 97) & brMask), fracB);
                      var pos2Q10 = (cleanZero(Math.trunc((((i * pitchRate10) * 239)) / 169)) - cleanZero(Math.trunc(((weylCym * 3)) / 8)));
                      var idxB2 = ((((pos2Q10) >>> 0) >>> (10)) & brMask);
                      var fracB2 = (pos2Q10 & 1023);
                      var metal2L24 = fsOps.readHermiteWaveInt24(bronzePlateModal.waveR, brMask, ((idxB2 + 41) & brMask), fracB2);
                      var metal2R24 = fsOps.readHermiteWaveInt24(bronzePlateModal.waveL, brMask, ((idxB2 + 173) & brMask), fracB2);
                      var metalHiL24 = cleanZero(Math.trunc((((metal1L24 * 620) + (metal2L24 * 460))) / 1024));
                      var metalHiR24 = cleanZero(Math.trunc((((metal1R24 * 620) + (metal2R24 * 460))) / 1024));
                      var bronzeWashL24 = (((kind === "hat_sizzle") || (kind === "hat_bark")) ? cleanZero(Math.trunc((((((metalHiL24 * 820) + (bp24 * ((kind === "hat_bark") ? 130 : 70))) + (hp24 * 120)) + (air24 * 145))) / 1024)) : (isHat ? cleanZero(Math.trunc(((((metalHiL24 * 840) + (hp24 * 115)) + (air24 * 145))) / 1024)) : cleanZero(Math.trunc((((((metalHiL24 * 850) + (bp24 * ((kind === "ride_shoulder") ? 150 : 95))) + (hp24 * 95)) + (air24 * 110))) / 1024))));
                      var bronzeWashR24 = (((kind === "hat_sizzle") || (kind === "hat_bark")) ? cleanZero(Math.trunc((((((metalHiR24 * 830) + (bp24 * ((kind === "hat_bark") ? 120 : 65))) + (hp24 * 115)) + (air24 * 140))) / 1024)) : (isHat ? cleanZero(Math.trunc(((((metalHiR24 * 850) + (hp24 * 110)) + (air24 * 140))) / 1024)) : cleanZero(Math.trunc((((((metalHiR24 * 855) + (bp24 * ((kind === "ride_shoulder") ? 140 : 90))) + (hp24 * 90)) - (air24 * 95))) / 1024))));
                      cymHaasRing[(i & 31)] = bronzeWashR24;
                      var haasTap = (((kind === "hat_open_close") || (kind === "ride_shoulder")) ? 29 : ((kind === "hat_o") ? 17 : ((kind === "hat_sizzle") ? 13 : 19)));
                      var haasWashR24 = cymHaasRing[((i - haasTap) & 31)];
                      var eLongCym14 = Math.max(0, ((((envCym20 - envCymRise20)) >>> 0) >>> (6)));
                      var rawCymL24 = 0;
                      var rawCymR24 = 0;
                      if (isAnyRide) {
                        var bellF1 = ((kind === "ride_bell") ? 1520 : 1460);
                        ph24 = (((ph24 + truncDivV3((bellF1 * 16777216), SAMPLE_RATE)) + cleanZero(Math.trunc((metalHiL24) / 1024))) & 16777215);
                        var eRidePing14 = ridePingEnv;
                        ridePingEnv = floorDivPow2V3((ridePingEnv * ((kind === "ride_bell") ? 16290 : 16230)), 16384);
                        var cupTick24 = cleanZero(Math.trunc(((sin24FromPh24Lat(ph24) * eRidePing14)) / 16384));
                        var washL24 = cleanZero(Math.trunc(((bronzeWashL24 * eLongCym14)) / 16384));
                        var washR24 = cleanZero(Math.trunc(((haasWashR24 * eLongCym14)) / 16384));
                        var tipClick24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((hp24 * 580) + (air24 * 444))) / 1024)) * eSnap14)) / 16384));
                        if ((kind === "ride_shoulder")) {
                          rawCymL24 = cleanZero(Math.trunc(((((cupTick24 * 105) + (washL24 * 895)) + (tipClick24 * 235))) / 1024));
                          rawCymR24 = cleanZero(Math.trunc(((((cupTick24 * 90) + (washR24 * 915)) + (tipClick24 * 215))) / 1024));
                        } else {
                          if ((kind === "ride_bell")) {
                            rawCymL24 = cleanZero(Math.trunc(((((cupTick24 * 295) + (washL24 * 635)) + (tipClick24 * 355))) / 1024));
                            rawCymR24 = cleanZero(Math.trunc(((((cupTick24 * 270) + (washR24 * 665)) + (tipClick24 * 335))) / 1024));
                          } else {
                            rawCymL24 = cleanZero(Math.trunc(((((cupTick24 * 145) + (washL24 * 790)) + (tipClick24 * 305))) / 1024));
                            rawCymR24 = cleanZero(Math.trunc(((((cupTick24 * 130) + (washR24 * 825)) + (tipClick24 * 285))) / 1024));
                          }
                        }
                      } else {
                        if ((kind === "hat_open_close")) {
                          var clutchIdx = 12000;
                          var choke10 = 1024;
                          var chick14 = 0;
                          if ((i >= clutchIdx)) {
                            var dt = (i - clutchIdx);
                            choke10 = Math.max(96, (1024 - cleanZero(Math.trunc(((dt * 860)) / 2640))));
                            if ((dt < 520)) {
                              chick14 = cleanZero(Math.trunc((((520 - dt) * 10880)) / 520));
                            }
                          }
                          ph2_24 = ((ph2_24 + truncDivV3((97 * 16777216), SAMPLE_RATE)) & 16777215);
                          var ocMod10 = (870 + cleanZero(Math.trunc(((sin16384(((((ph2_24) >>> 0) >>> (10)) & 16383)) * 154)) / 1024)));
                          var ocTip24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((hp24 * 540) + (air24 * 484))) / 1024)) * Math.max(eSnap14, chick14))) / 16384));
                          var ocEnv14 = cleanZero(Math.trunc(((eLongCym14 * choke10)) / 1024));
                          rawCymL24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((bronzeWashL24 * ocMod10)) / 1024)) * ocEnv14)) / 16384)) + cleanZero(Math.trunc(((ocTip24 * 410)) / 1024)));
                          rawCymR24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc((((-haasWashR24) * (1740 - ocMod10))) / 1024)) * ocEnv14)) / 16384)) + cleanZero(Math.trunc(((ocTip24 * 430)) / 1024)));
                        } else {
                          if ((kind === "hat_pedal")) {
                            ph2_24 = ((ph2_24 + truncDivV3((146 * 16777216), SAMPLE_RATE)) & 16777215);
                            var cupThump24 = cleanZero(Math.trunc(((sin24FromPh24Lat(ph2_24) * eSnap14)) / 16384));
                            var chickAir24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((((bp24 * 360) + (hp24 * 480)) + (air24 * 320))) / 1024)) * eTail14)) / 16384));
                            rawCymL24 = cleanZero(Math.trunc(((((cleanZero(Math.trunc(((bronzeWashL24 * eTail14)) / 16384)) * 620) + (chickAir24 * 460)) + (cupThump24 * 220))) / 1024));
                            rawCymR24 = cleanZero(Math.trunc(((((cleanZero(Math.trunc(((bronzeWashR24 * eTail14)) / 16384)) * 650) + (chickAir24 * 480)) + (cupThump24 * 200))) / 1024));
                          } else {
                            if (((kind === "hat_bark") || (kind === "hat_15_warm"))) {
                              ph2_24 = ((ph2_24 + truncDivV3(((isWarm15 ? 79 : 113) * 16777216), SAMPLE_RATE)) & 16777215);
                              var bkMod10 = (860 + cleanZero(Math.trunc(((sin16384(((((ph2_24) >>> 0) >>> (10)) & 16383)) * 164)) / 1024)));
                              var bkTip24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((((bp24 * 260) + (hp24 * 480)) + (air24 * 390))) / 1024)) * eSnap14)) / 16384));
                              var eBark14 = (((envCym20) >>> 0) >>> (6));
                              rawCymL24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((bronzeWashL24 * bkMod10)) / 1024)) * eBark14)) / 16384)) + cleanZero(Math.trunc(((bkTip24 * 420)) / 1024)));
                              rawCymR24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((haasWashR24 * (1720 - bkMod10))) / 1024)) * eBark14)) / 16384)) + cleanZero(Math.trunc(((bkTip24 * 440)) / 1024)));
                            } else {
                              if ((kind === "hat_sizzle")) {
                                ph2_24 = ((ph2_24 + truncDivV3((83 * 16777216), SAMPLE_RATE)) & 16777215);
                                ph3_24 = ((ph3_24 + truncDivV3((131 * 16777216), SAMPLE_RATE)) & 16777215);
                                var snakeModL10 = (820 + cleanZero(Math.trunc((((sin16384(((((ph2_24) >>> 0) >>> (10)) & 16383)) * 140) + (sin16384(((((ph3_24) >>> 0) >>> (10)) & 16383)) * 96))) / 1024)));
                                var snakeModR10 = (820 - cleanZero(Math.trunc((((sin16384(((((ph2_24) >>> 0) >>> (10)) & 16383)) * 110) - (sin16384(((((ph3_24) >>> 0) >>> (10)) & 16383)) * 116))) / 1024)));
                                var tipSiz24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((hp24 * 500) + (air24 * 524))) / 1024)) * eSnap14)) / 16384));
                                rawCymL24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((bronzeWashL24 * snakeModL10)) / 1024)) * eLongCym14)) / 16384)) + cleanZero(Math.trunc(((tipSiz24 * 310)) / 1024)));
                                rawCymR24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((haasWashR24 * snakeModR10)) / 1024)) * eLongCym14)) / 16384)) + cleanZero(Math.trunc(((tipSiz24 * 330)) / 1024)));
                              } else {
                                if ((kind === "hat_o")) {
                                  ph2_24 = ((ph2_24 + truncDivV3((97 * 16777216), SAMPLE_RATE)) & 16777215);
                                  var plateMod10 = (870 + cleanZero(Math.trunc(((sin16384(((((ph2_24) >>> 0) >>> (10)) & 16383)) * 154)) / 1024)));
                                  var tipAirO24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((hp24 * 540) + (air24 * 484))) / 1024)) * eSnap14)) / 16384));
                                  rawCymL24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((bronzeWashL24 * plateMod10)) / 1024)) * eLongCym14)) / 16384)) + cleanZero(Math.trunc(((tipAirO24 * 380)) / 1024)));
                                  rawCymR24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((haasWashR24 * (1740 - plateMod10))) / 1024)) * eLongCym14)) / 16384)) + cleanZero(Math.trunc(((tipAirO24 * 400)) / 1024)));
                                } else {
                                  var tipAirC24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((hp24 * (isTipHat ? 430 : 510)) + (air24 * (isTipHat ? 594 : 514)))) / 1024)) * eSnap14)) / 16384));
                                  var bodyW = (isTipHat ? 720 : 880);
                                  var tipW = (isTipHat ? 520 : 440);
                                  rawCymL24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((bronzeWashL24 * eTail14)) / 16384)) * bodyW)) / 1024)) + cleanZero(Math.trunc(((tipAirC24 * tipW)) / 1024)));
                                  rawCymR24 = (cleanZero(Math.trunc(((cleanZero(Math.trunc(((bronzeWashR24 * eTail14)) / 16384)) * (bodyW + 30))) / 1024)) + cleanZero(Math.trunc(((tipAirC24 * (tipW + 20))) / 1024)));
                                }
                              }
                            }
                          }
                        }
                      }
                      var lpCutCym = (isTipHat ? 965 : (isWarm15 ? 875 : (isHat ? 935 : ((kind === "ride_shoulder") ? 845 : 890))));
                      cymLp1L24 = (cymLp1L24 + fsOps.phiCarryDivInto(((rawCymL24 - cymLp1L24) * lpCutCym), 1024, remDrum, 4));
                      cymLp2L24 = (cymLp2L24 + fsOps.phiCarryDivInto(((cymLp1L24 - cymLp2L24) * lpCutCym), 1024, remDrum, 5));
                      cymLp1R24 = (cymLp1R24 + fsOps.phiCarryDivInto(((rawCymR24 - cymLp1R24) * lpCutCym), 1024, remDrum, 6));
                      cymLp2R24 = (cymLp2R24 + fsOps.phiCarryDivInto(((cymLp1R24 - cymLp2R24) * lpCutCym), 1024, remDrum, 7));
                      var hpAlpha = (isTipHat ? 420 : ((kind === "hat_pedal") ? 195 : (((kind === "hat_bark") || isWarm15) ? 240 : ((kind === "hat_sizzle") ? 285 : (isHat ? 375 : ((kind === "ride_shoulder") ? 205 : 230))))));
                      cymLowL24 = (cymLowL24 + fsOps.phiCarryDivInto(((cymLp2L24 - cymLowL24) * hpAlpha), 1024, remDrum, 8));
                      cymLowR24 = (cymLowR24 + fsOps.phiCarryDivInto(((cymLp2R24 - cymLowR24) * hpAlpha), 1024, remDrum, 9));
                      var hiStage1L24 = (cymLp2L24 - cymLowL24);
                      var hiStage1R24 = (cymLp2R24 - cymLowR24);
                      if ((isHat || isAnyRide)) {
                        var hpAlpha2 = ((kind === "hat_sizzle") ? 265 : (isAnyRide ? 195 : hpAlpha));
                        cymLow2L24 = (cymLow2L24 + cleanZero(Math.trunc((((hiStage1L24 - cymLow2L24) * hpAlpha2)) / 1024)));
                        cymLow2R24 = (cymLow2R24 + cleanZero(Math.trunc((((hiStage1R24 - cymLow2R24) * hpAlpha2)) / 1024)));
                        hiStage1L24 = (hiStage1L24 - cymLow2L24);
                        hiStage1R24 = (hiStage1R24 - cymLow2R24);
                      }
                      var smCymL24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((hiStage1L24 * cAtk10)) / 1024)) * 2950)) / 1024));
                      var smCymR24 = cleanZero(Math.trunc(((cleanZero(Math.trunc(((hiStage1R24 * cAtk10)) / 1024)) * 2950)) / 1024));
                      var absCymL = Math.abs(smCymL24);
                      if ((absCymL > 4400000)) {
                        var exCL = (absCymL - 4400000);
                        var clCL = (4400000 + truncDivV3((exCL * 2200000), (2200000 + exCL)));
                        smCymL24 = ((smCymL24 < 0) ? (-clCL) : clCL);
                      }
                      var absCymR = Math.abs(smCymR24);
                      if ((absCymR > 4400000)) {
                        var exCR = (absCymR - 4400000);
                        var clCR = (4400000 + truncDivV3((exCR * 2200000), (2200000 + exCR)));
                        smCymR24 = ((smCymR24 < 0) ? (-clCR) : clCR);
                      }
                      sigL24 = smCymL24;
                      sigR24 = smCymR24;
                    } else {
                      var tAtk10 = ((i < 16) ? cleanZero(Math.trunc(((i * 1024)) / 16)) : 1024);
                      var tBase = (((kind === "tom_hi") || (kind === "tom_room_hi")) ? 156 : (((kind === "tom_mid") || (kind === "tom_room_mid")) ? 117 : (isBigRoomTom ? 86 : 88)));
                      var bendSnap = (isBigRoomTom ? 96 : 68);
                      var bendShell = (isBigRoomTom ? 38 : 22);
                      var tHz = ((tBase + cleanZero(Math.trunc(((bendSnap * eSnap14)) / 16384))) + cleanZero(Math.trunc(((bendShell * eShell14)) / 16384)));
                      var tBesselHz = cleanZero(Math.trunc(((tHz * 19)) / 12));
                      ph24 = ((ph24 + truncDivV3((tHz * 16777216), SAMPLE_RATE)) & 16777215);
                      ph2_24 = ((ph2_24 + truncDivV3((tBesselHz * 16777216), SAMPLE_RATE)) & 16777215);
                      ph3_24 = ((ph3_24 + truncDivV3(((tHz * 2) * 16777216), SAMPLE_RATE)) & 16777215);
                      var eTomBody14 = (isBigRoomTom ? (((envTom20) >>> 0) >>> (6)) : eTail14);
                      var tmMask = (besselShellModal.tableSize - 1);
                      var tmPosQ10 = cleanZero(Math.trunc((((i * tHz) * 1024)) / 188));
                      var modalTom24 = fsOps.readHermiteWaveInt24(besselShellModal.waveL, tmMask, ((((tmPosQ10) >>> 0) >>> (10)) & tmMask), (tmPosQ10 & 1023));
                      var tomFund24 = cleanZero(Math.trunc(((sin24FromPh24Lat(ph24) * eTomBody14)) / 16384));
                      var tomBessEnv14 = (isBigRoomTom ? cleanZero(Math.trunc((((eShell14 * 580) + (eTomBody14 * 444))) / 1024)) : eShell14);
                      var tomBessel24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((sin24FromPh24Lat(ph2_24) * 720) + (modalTom24 * 304))) / 1024)) * tomBessEnv14)) / 16384));
                      var tomReso24 = cleanZero(Math.trunc(((sin24FromPh24Lat(ph3_24) * cleanZero(Math.trunc((((eSnap14 * 520) + (eShell14 * 240))) / 1024)))) / 16384));
                      var stickT24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((bp24 * 540) + (beaterLp24 * 484))) / 1024)) * eSnap14)) / 16384));
                      var rawTomL24 = cleanZero(Math.trunc(((cleanZero(Math.trunc((((((tomFund24 * (isBigRoomTom ? 810 : 730)) + (tomBessel24 * (isBigRoomTom ? 230 : 220))) + (tomReso24 * (isBigRoomTom ? 160 : 150))) + (stickT24 * 370))) / 1024)) * tAtk10)) / 1024));
                      if (isBigRoomTom) {
                        snareHaasRing[(i & 31)] = rawTomL24;
                      } else {
                        snareHaasRing[(i & 15)] = rawTomL24;
                      }
                      var rawTomR24 = (isBigRoomTom ? (cleanZero(Math.trunc(((rawTomL24 * 710)) / 1024)) + cleanZero(Math.trunc((((snareHaasRing[((i - 19) & 31)] * 210) + (snareHaasRing[((i - 29) & 31)] * 140))) / 1024))) : (cleanZero(Math.trunc(((rawTomL24 * 820)) / 1024)) + cleanZero(Math.trunc(((snareHaasRing[((i - 13) & 15)] * 204)) / 1024))));
                      sigL24 = truncDivV3((rawTomL24 * 5400000), (1850000 + Math.abs(rawTomL24)));
                      sigR24 = truncDivV3((rawTomR24 * 5400000), (1850000 + Math.abs(rawTomR24)));
                    }
                  }
                }
              }
              if ((i === 0)) {
                sigL24 = 0;
                sigR24 = 0;
              }
              var fadedL24 = cleanZero(Math.trunc(((sigL24 * endFade10)) / 1024));
              var fadedR24 = cleanZero(Math.trunc(((sigR24 * endFade10)) / 1024));
              var rawL24 = fsOps.phiCarryDivInto((fadedL24 * gBps), 10000, remDrum, 10);
              var rawR24 = fsOps.phiCarryDivInto((fadedR24 * gBps), 10000, remDrum, 11);
              var sL = clampIntV3(cleanZero(Math.trunc(((rawL24 * panL)) / 1024)), (-INT24_MAX), INT24_MAX);
              var sR = clampIntV3(cleanZero(Math.trunc(((rawR24 * panR)) / 1024)), (-INT24_MAX), INT24_MAX);
              pcmL[i] = sL;
              pcmR[i] = sR;
              var mag = Math.max(Math.abs(sL), Math.abs(sR));
              if ((mag > peak)) {
                peak = mag;
              }
              envSnap = floorDivPow2V3((envSnap * snapMul), 16384);
              envShell = floorDivPow2V3((envShell * shellMul), 16384);
              var curTailMul = ((kind === "hat_c_tip") ? (16366 - Math.min(104, cleanZero(Math.trunc((i) / 10)))) : ((kind === "hat_c") ? (16374 - Math.min(86, cleanZero(Math.trunc((i) / 14)))) : tailMul));
              envTail = floorDivPow2V3((envTail * curTailMul), 16384);
              if ((envCym20 > 0)) {
                envCym20 = Math.max(0, (envCym20 - Math.max(1, truncDivV3(envCym20, cymTau))));
              }
              if (((envTom20 > 0) && isBigRoomTom)) {
                envTom20 = Math.max(0, (envTom20 - Math.max(1, truncDivV3(envTom20, tomTau))));
              }
              if ((envCymRise20 > 0)) {
                envCymRise20 = Math.max(0, (envCymRise20 - Math.max(1, truncDivV3(envCymRise20, cymRiseTau))));
              }
              if ((envWire20 > 0)) {
                var wireTauNow = ((kind === "ghost") ? Math.max(720, cleanZero(Math.trunc((snProf.wireTau) / 2))) : snProf.wireTau);
                envWire20 = Math.max(0, (envWire20 - Math.max(1, truncDivV3(envWire20, wireTauNow))));
              }
            }
            return { "pcmL": pcmL, "pcmR": pcmR, "peak": peak };
          }
          function buildRhombicClave(preset, strideIn, useTick3) {
            /* @dqf:L2209 [= MESH] */
            var prngOps = prngPort.ops;
            var stride = Math.max(1, cleanZero(Math.trunc((strideIn || 3))));
            var word = null;
            if ((preset === "iter1")) {
              word = prngOps.buildAmmannWord(1);
            } else {
              if ((preset === "iter2")) {
                word = prngOps.buildAmmannWord(2);
              } else {
                if ((preset === "iter3")) {
                  word = prngOps.buildAmmannWord(3);
                } else {
                  if ((preset === "s30")) {
                    word = prngOps.buildAmmannWord(4).slice(0, 29);
                  } else {
                    if (((preset === "full239") || (preset === "word239"))) {
                      word = [];
                      for (var fi = 0; fi < prngOps.AMMANN_239.length; fi++) {
                        word.push(prngOps.AMMANN_239[fi]);
                      }
                    } else {
                      if ((preset === "weyl239")) {
                        word = [];
                        for (var wk = 0; wk < 239; wk++) {
                          var wVal = (((985 * wk) + 408) % 2378);
                          word.push(((wVal < 1682) ? 1 : 0));
                        }
                      } else {
                        word = prngOps.AMMANN_239.slice(0, 32);
                      }
                    }
                  }
                }
              }
            }
            var len = word.length;
            var crest = [];
            var ret = [];
            var fill = [];
            var consec = 0;
            var crestHits = 0;
            var retHits = 0;
            var pinches = [];
            for (var i = 0; i < len; i++) {
              var cHit = word[i];
              if (cHit) {
                consec = (consec + 1);
                crestHits = (crestHits + 1);
              } else {
                consec = 0;
              }
              var rHit = (((((len - 1) - i) % stride) === 0) ? 1 : 0);
              var fHit = ((useTick3 && (consec >= 3)) ? 1 : 0);
              if (fHit) {
                rHit = 1;
              }
              if (rHit) {
                retHits = (retHits + 1);
              }
              if ((cHit && rHit)) {
                pinches.push((i + 1));
              }
              crest.push(cHit);
              ret.push(rHit);
              fill.push(fHit);
            }
            return { "len": len, "crest": crest, "ret": ret, "fill135": fill, "crestHits": crestHits, "retHits": retHits, "pinches": pinches };
          }
          function synthClaveStepInt24(claveObj, stepIdx, tonicHz, gainBps) {
            /* @dqf:L2269 [= MESH] */
            var len = ((claveObj && claveObj.crest) ? claveObj.crest.length : 0);
            if ((!len)) {
              return { "pcmL": new Int32Array(0), "pcmR": new Int32Array(0), "peak": 0, "label": "Empty", "ratio": "1:1", "centsTenths": 0 };
            }
            var i = (((cleanZero(Math.trunc(stepIdx)) % len) + len) % len);
            var c = claveObj.crest[i];
            var r = claveObj.ret[i];
            var f = claveObj.fill135[i];
            var tonicT = (cleanZero(Math.trunc((tonicHz || 264))) * 10);
            var gBps = cleanZero(Math.trunc((gainBps || 7800)));
            if ((c && r)) {
              var bell = [cleanZero(Math.trunc((tonicT) / 2)), cleanZero(Math.trunc(((tonicT * 3)) / 2)), cleanZero(Math.trunc(((tonicT * 7)) / 4))];
              var bPcm = renderVoicesInt24(bell, 240, "s20", gBps, 0);
              return { "pcmL": bPcm.pcmL, "pcmR": bPcm.pcmR, "peak": bPcm.peak, "label": (("Moir\u00e9 Pinch Chime 8'\u2229&, (Step " + (i + 1)) + ")"), "ratio": "3:2 + 7:4", "centsTenths": 9688, "hit": true };
            }
            if (c) {
              var crestF = [cleanZero(Math.trunc((tonicT) / 2)), tonicT];
              var cPcm = renderVoicesInt24(crestF, 150, "perc_crest", gBps, (-1));
              return { "pcmL": cPcm.pcmL, "pcmR": cPcm.pcmR, "peak": cPcm.peak, "label": (("Axial Crest 8' Hit (Step " + (i + 1)) + ")"), "ratio": "1:1", "centsTenths": 0, "hit": true };
            }
            if (r) {
              var retF = (f ? [cleanZero(Math.trunc(((tonicT * 15)) / 8)), cleanZero(Math.trunc(((tonicT * 4)) / 3))] : [cleanZero(Math.trunc(((tonicT * 4)) / 3))]);
              var rPcm = renderVoicesInt24(retF, 150, "perc_ret", gBps, 1);
              return { "pcmL": rPcm.pcmL, "pcmR": rPcm.pcmR, "peak": rPcm.peak, "label": ((((f ? "Tick-3 135\u00b0 Breaker ! " : "Orthogonal Return &, ") + "(Step ") + (i + 1)) + ")"), "ratio": (f ? "15:8" : "4:3"), "centsTenths": 4980, "hit": true };
            }
            return { "pcmL": new Int32Array(2400), "pcmR": new Int32Array(2400), "peak": 0, "label": "Rest", "ratio": "1:1", "centsTenths": 0, "hit": false };
          }
          function tokenizeLowerWordsLat(raw) {
            /* @dqf:L2300 [= MESH] */
            var s = String((raw || "")).toLowerCase();
            var words = [];
            var cur = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if (((((cc >= 97) && (cc <= 122)) || ((cc >= 48) && (cc <= 57))) || (cc === 45))) {
                cur = (cur + s.charAt(i));
              } else {
                if ((cur !== "")) {
                  words.push(cur);
                  cur = "";
                }
              }
            }
            if ((cur !== "")) {
              words.push(cur);
            }
            return words;
          }
          function transduceTextToMotif(rawPassage) {
            /* @dqf:L2321 [= MESH] */
            var words = tokenizeLowerWordsLat(rawPassage);
            var list = [];
            var hasT3 = false;
            var hasT1 = false;
            var hasT0 = false;
            var prevKind = "";
            var inNp = false;
            var clauseHasVerb = false;
            var i = 0;
            var _wbCap_5 = 8192, _wbCnt_5 = 0;
            while ((i < words.length)) {
              if (++_wbCnt_5 > _wbCap_5) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_5); }
              var w = words[i];
              if ((w !== "")) {
                if ((((((w === "sever") || (w === "cut")) || (w === "stroke")) || (w === "rupture")) || (w === "shatter"))) {
                  hasT3 = true;
                }
                if ((((((w === "harmony") || (w === "align")) || (w === "sync")) || (w === "synchronize")) || (w === "unite"))) {
                  hasT1 = true;
                }
                if (((((w === "equilibrium") || (w === "bleed")) || (w === "drain")) || (w === "subside"))) {
                  hasT0 = true;
                }
                if ((Object.prototype.hasOwnProperty.call(ROS_DETS, w) && (ROS_DETS[w] === 1))) {
                  inNp = true;
                } else {
                  if ((Object.prototype.hasOwnProperty.call(ROS_MODALS, w) && (ROS_MODALS[w] === 1))) {
                    inNp = false;
                  } else {
                    var prev = ((i > 0) ? words[(i - 1)] : "");
                    var next = (((i + 1) < words.length) ? words[(i + 1)] : "");
                    var opId = 0;
                    var subRoleId = 0;
                    var tokLabel = w;
                    var entry = resolveFallbackStemLat(w);
                    var nextEntry = ((next !== "") ? resolveFallbackStemLat(next) : null);
                    var nextStartsArg = ((Object.prototype.hasOwnProperty.call(ROS_DETS, next) && (ROS_DETS[next] === 1)) || Boolean((nextEntry && (nextEntry[0] > 0))));
                    if (((((!nextStartsArg) && lexPort) && lexPort.ops) && (next !== ""))) {
                      var nxtStem = lexPort.ops.resolveStem(next);
                      if ((nxtStem && (nxtStem.code >= 0))) {
                        nextStartsArg = true;
                      }
                    }
                    if (entry) {
                      var nOp = entry[0];
                      var vOp = entry[1];
                      var prevIsModal = (Object.prototype.hasOwnProperty.call(ROS_MODALS, prev) && (ROS_MODALS[prev] === 1));
                      var prevIsDet = (Object.prototype.hasOwnProperty.call(ROS_DETS, prev) && (ROS_DETS[prev] === 1));
                      var useVerb = ((nOp === 0) || ((vOp > 0) && ((prevIsModal || (((!prevIsDet) && (i === 0)) && nextStartsArg)) || (((!prevIsDet) && (prevKind === "noun")) && ((((nextStartsArg || (next === "against")) || (next === "toward")) || (next === "into")) || (next === "at"))))));
                      if ((!((nOp === 0) && prevIsDet))) {
                        opId = (useVerb ? vOp : nOp);
                      }
                    } else {
                      if ((lexPort && lexPort.ops)) {
                        var cls = lexPort.ops.classifyInContext(prev, w, next, { "atClauseStart": (i === 0), "inNounPhrase": inNp, "subjectSeen": (prevKind === "noun"), "clauseHasVerb": clauseHasVerb, "nextStartsArg": nextStartsArg });
                        if ((((cls && cls.matched) && (cls.op >= 1)) && (cls.op <= 15))) {
                          opId = cls.op;
                          subRoleId = (cls.subRole || 0);
                          if ((cls.consumedNext && (next !== ""))) {
                            tokLabel = ((w + " ") + next);
                            i = (i + 1);
                          }
                        }
                      }
                    }
                    var opKey = String(opId);
                    if (((opId > 0) && Object.prototype.hasOwnProperty.call(ROSETTA_15, opKey))) {
                      var meta = ROSETTA_15[opKey];
                      prevKind = meta.kind;
                      if ((meta.kind === "verb")) {
                        clauseHasVerb = true;
                        inNp = false;
                      } else {
                        inNp = false;
                      }
                      list.push({ "idx": list.length, "op": opId, "subRole": subRoleId, "text": tokLabel, "sym": meta.sym, "opName": meta.name, "kind": meta.kind, "roleDesc": meta.role, "gen": [meta.gen[0], meta.gen[1]], "ratio": [meta.ratio[0], meta.ratio[1]] });
                    }
                  }
                }
              }
              i = (i + 1);
            }
            var cadSteps = [{ "op": 2, "text": "T2_cad1", "sym": "#", "opName": "HALF_CAD_1", "kind": "verb", "roleDesc": "T2 Half-Cadence Subdominant", "gen": [4, 3], "ratio": [4, 3] }, { "op": 3, "text": "T2_cad2", "sym": "@", "opName": "HALF_CAD_2", "kind": "verb", "roleDesc": "T2 Charged Tritone Suspension", "gen": [17, 12], "ratio": [17, 12] }];
            var terminalId = "T2";
            var badgeTxt = "[T2 Half-Cadence Suspension @(17,12)]";
            if (hasT3) {
              terminalId = "T3";
              badgeTxt = "[T3 Terminal Rupture (15,8)\u2192(6,5)]";
              cadSteps = [{ "op": 8, "text": "T3_cad1", "sym": "!", "opName": "RUPTURE_1", "kind": "verb", "roleDesc": "T3 Leading-Tone Snap", "gen": [15, 8], "ratio": [15, 8] }, { "op": 15, "text": "T3_cad2", "sym": "-", "opName": "RUPTURE_2", "kind": "verb", "roleDesc": "T3 Left-Chiral Minor Collapse", "gen": [(-7), 5], "ratio": [6, 5] }];
            } else {
              if (hasT1) {
                terminalId = "T1";
                badgeTxt = "[T1 Authentic Octave Lock @(2,1)]";
                cadSteps = [{ "op": 9, "text": "T1_cad1", "sym": "|", "opName": "AUTH_CAD_1", "kind": "verb", "roleDesc": "T1 Dominant Seventh Prep", "gen": [16, 9], "ratio": [16, 9] }, { "op": 11, "text": "T1_cad2", "sym": "=", "opName": "AUTH_CAD_2", "kind": "verb", "roleDesc": "T1 Perfect Fifth Dominant", "gen": [3, 2], "ratio": [3, 2] }, { "op": 2, "text": "T1_cad3", "sym": "#", "opName": "AUTH_CAD_3", "kind": "verb", "roleDesc": "T1 Octave Tonic Unification", "gen": [2, 1], "ratio": [2, 1] }];
              } else {
                if (hasT0) {
                  terminalId = "T0";
                  badgeTxt = "[T0 Plagal Baseline Reset #0]";
                  cadSteps = [{ "op": 2, "text": "T0_cad1", "sym": "#", "opName": "PLAGAL_IV", "kind": "verb", "roleDesc": "T0 Subdominant Fourth Cushion", "gen": [4, 3], "ratio": [4, 3] }, { "op": 2, "text": "T0_cad2", "sym": "#", "opName": "PLAGAL_I", "kind": "verb", "roleDesc": "T0 Baseline Datum Unison #0", "gen": [1, 1], "ratio": [1, 1] }];
                }
              }
            }
            for (var c = 0; c < cadSteps.length; c++) {
              var cs = cadSteps[c];
              cs.idx = list.length;
              list.push(cs);
            }
            var zLines = [];
            var chunk = [];
            for (var z = 0; z < list.length; z++) {
              var item = list[z];
              chunk.push((((((item.sym + "(") + item.ratio[0]) + ",") + item.ratio[1]) + ")"));
              if (((chunk.length === 6) || (z === (list.length - 1)))) {
                var g1 = chunk.slice(0, 3).join(" -> ");
                var g2 = chunk.slice(3).join(" -> ");
                var body = ((g2 !== "") ? ((g1 + " : ") + g2) : g1);
                var tail = ((z === (list.length - 1)) ? " : -> # @ (0,0) . ]" : " -> \\ $ (0,0) ]");
                zLines.push((("[ " + body) + tail));
                chunk = [];
              }
            }
            var z12Packet = zLines.join("\n");
            var letters = 0;
            for (var li = 0; li < z12Packet.length; li++) {
              var lc = z12Packet.charCodeAt(li);
              if ((((lc >= 65) && (lc <= 90)) || ((lc >= 97) && (lc <= 122)))) {
                letters = (letters + 1);
              }
            }
            var maxHops = 0;
            for (var ln = 0; ln < zLines.length; ln++) {
              var h = 0;
              var rowS = zLines[ln];
              for (var ri = 0; ri < rowS.length; ri++) {
                if ((rowS.charCodeAt(ri) === 58)) {
                  h = (h + 1);
                }
              }
              if ((h > maxHops)) {
                maxHops = h;
              }
            }
            return { "tokens": list, "terminal": terminalId, "terminalBadge": badgeTxt, "z12Packet": z12Packet, "z12Valid": ((letters === 0) && (maxHops <= 3)), "maxColons": maxHops };
          }
          function parseZ12MotifPacket(z12Text) {
            /* @dqf:L2502 [= MESH] */
            var src = String((z12Text || ""));
            var tokens = [];
            var n = src.length;
            var i = 0;
            var _wbCap_6 = 16384, _wbCnt_6 = 0;
            while ((i < n)) {
              if (++_wbCnt_6 > _wbCap_6) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_6); }
              var sym = src.charAt(i);
              if (Object.prototype.hasOwnProperty.call(SYM_TO_OP15, sym)) {
                var j = (i + 1);
                var _wbCap_7 = 64, _wbCnt_7 = 0;
                while (((j < n) && ((src.charCodeAt(j) === 32) || (src.charCodeAt(j) === 9)))) {
                  if (++_wbCnt_7 > _wbCap_7) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_7); }
                  j = (j + 1);
                }
                if (((j < n) && (src.charCodeAt(j) === 40))) {
                  j = (j + 1);
                  var _wbCap_8 = 64, _wbCnt_8 = 0;
                  while (((j < n) && (src.charCodeAt(j) === 32))) {
                    if (++_wbCnt_8 > _wbCap_8) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_8); }
                    j = (j + 1);
                  }
                  var s0 = j;
                  if (((j < n) && (src.charCodeAt(j) === 45))) {
                    j = (j + 1);
                  }
                  var d0Start = j;
                  var _wbCap_9 = 32, _wbCnt_9 = 0;
                  while ((((j < n) && (src.charCodeAt(j) >= 48)) && (src.charCodeAt(j) <= 57))) {
                    if (++_wbCnt_9 > _wbCap_9) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_9); }
                    j = (j + 1);
                  }
                  if ((j > d0Start)) {
                    var r0 = parseInt(src.slice(s0, j), 10);
                    var _wbCap_10 = 64, _wbCnt_10 = 0;
                    while (((j < n) && (src.charCodeAt(j) === 32))) {
                      if (++_wbCnt_10 > _wbCap_10) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_10); }
                      j = (j + 1);
                    }
                    if (((j < n) && (src.charCodeAt(j) === 44))) {
                      j = (j + 1);
                      var _wbCap_11 = 64, _wbCnt_11 = 0;
                      while (((j < n) && (src.charCodeAt(j) === 32))) {
                        if (++_wbCnt_11 > _wbCap_11) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_11); }
                        j = (j + 1);
                      }
                      var s1 = j;
                      if (((j < n) && (src.charCodeAt(j) === 45))) {
                        j = (j + 1);
                      }
                      var d1Start = j;
                      var _wbCap_12 = 32, _wbCnt_12 = 0;
                      while ((((j < n) && (src.charCodeAt(j) >= 48)) && (src.charCodeAt(j) <= 57))) {
                        if (++_wbCnt_12 > _wbCap_12) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_12); }
                        j = (j + 1);
                      }
                      if ((j > d1Start)) {
                        var r1 = parseInt(src.slice(s1, j), 10);
                        var _wbCap_13 = 64, _wbCnt_13 = 0;
                        while (((j < n) && (src.charCodeAt(j) === 32))) {
                          if (++_wbCnt_13 > _wbCap_13) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_13); }
                          j = (j + 1);
                        }
                        if (((j < n) && (src.charCodeAt(j) === 41))) {
                          if ((!((r0 === 0) && (r1 === 0)))) {
                            var opId = (SYM_TO_OP15[sym] || 2);
                            var meta = ROSETTA_15[String(opId)];
                            tokens.push({ "idx": tokens.length, "op": opId, "text": meta.name, "sym": sym, "opName": meta.name, "kind": meta.kind, "roleDesc": meta.role, "gen": [meta.gen[0], meta.gen[1]], "ratio": [r0, r1] });
                          }
                          i = (j + 1);
                        } else {
                          i = (i + 1);
                        }
                      } else {
                        i = (i + 1);
                      }
                    } else {
                      i = (i + 1);
                    }
                  } else {
                    i = (i + 1);
                  }
                } else {
                  i = (i + 1);
                }
              } else {
                i = (i + 1);
              }
            }
            return tokens;
          }
          function resolveQuasicrystalStepMs(baseStepMsIn, isLongTile, ratioId) {
            /* @dqf:L2573 [= MESH] */
            var baseMs = Math.max(16, cleanZero(Math.trunc((baseStepMsIn || 120))));
            var rId = String((ratioId || "1:1"));
            var lNum = 1;
            var sNum = 1;
            if ((rId === "5:2")) {
              lNum = 5;
              sNum = 2;
            } else {
              if ((rId === "7:3")) {
                lNum = 7;
                sNum = 3;
              } else {
                if ((rId === "3:2")) {
                  lNum = 3;
                  sNum = 2;
                } else {
                  return baseMs;
                }
              }
            }
            var w = (isLongTile ? lNum : sNum);
            return Math.max(14, truncDivV3(((2 * baseMs) * w), (lNum + sNum)));
          }
          function renderIsoLradCanonInt24(tonicHzIn, pulseMsIn, waveModeIn, gainBpsIn, optSeeds3) {
            /* @dqf:L2592 [= MESH] */
            var dspOps = dspPort.ops;
            var tonicHz = Math.max(55, cleanZero(Math.trunc((tonicHzIn || 147))));
            var tonicT = (tonicHz * 10);
            var pulseMs = Math.max(40, cleanZero(Math.trunc((pulseMsIn || 170))));
            var wMode = (waveModeIn || "s20");
            var gBps = cleanZero(Math.trunc((gainBpsIn || 7800)));
            var c44 = l02Port.ops.expandPreimages(4, 4);
            var bw = c44.basalWindow;
            var seeds = ((Array.isArray(optSeeds3) && (optSeeds3.length === 3)) ? optSeeds3 : [(bw[2] || [12, 2]), (bw[14] || [23, 5]), (bw[26] || [34, 6])]);
            var orbits = [encodeOrbit53(seeds[0][0], seeds[0][1]), encodeOrbit53(seeds[1][0], seeds[1][1]), encodeOrbit53(seeds[2][0], seeds[2][1])];
            var convergePulse = orbits[0].lRad;
            var totalPulses = (convergePulse + 4);
            var pulseSamples = cleanZero(Math.trunc(((SAMPLE_RATE * pulseMs)) / 1000));
            var totalSamples = ((totalPulses * pulseSamples) + cleanZero(Math.trunc(((SAMPLE_RATE * 500)) / 1000)));
            var mixL = new Int32Array(totalSamples);
            var mixR = new Int32Array(totalSamples);
            var pans = [(-1), 0, 1];
            var octaves = [1, 1, 2];
            for (var v = 0; v < 3; v++) {
              var states = orbits[v].states;
              var curP = 0;
              for (var sIdx = 0; sIdx < states.length; sIdx++) {
                var st = states[sIdx];
                var isGround = ((st.pair[0] === 0) && (st.pair[1] === 0));
                var pw = (isGround ? 4 : gatePulseWeight(st.op, true));
                var durMs = ((pw * pulseMs) + (isGround ? 240 : 65));
                var freqs = null;
                if (isGround) {
                  freqs = ((v === 0) ? [cleanZero(Math.trunc((tonicT) / 2)), tonicT] : ((v === 1) ? [tonicT, cleanZero(Math.trunc(((tonicT * 3)) / 2))] : [cleanZero(Math.trunc(((tonicT * 5)) / 4)), (tonicT * 2)]));
                } else {
                  var info = pairToRatioInfo(st.pair[0], st.pair[1]);
                  var fT = truncDivV3(((tonicT * info.num) * octaves[v]), info.den);
                  var _wbCap_14 = 32, _wbCnt_14 = 0;
                  while ((fT > (tonicT * 4))) {
                    if (++_wbCnt_14 > _wbCap_14) { throw new RangeError("dqf.music_lattice: WHILE_BOUNDED exceeded cap " + _wbCap_14); }
                    fT = cleanZero(Math.trunc((fT) / 2));
                  }
                  freqs = [fT];
                }
                var seg = renderVoicesInt24(freqs, durMs, (isGround ? "s20" : wMode), 8200, pans[v]);
                var startS = (curP * pulseSamples);
                var maxK = Math.min(seg.pcmL.length, (totalSamples - startS));
                for (var k = 0; k < maxK; k++) {
                  mixL[(startS + k)] = (mixL[(startS + k)] + cleanZero(Math.trunc(((seg.pcmL[k] * 56)) / 100)));
                  mixR[(startS + k)] = (mixR[(startS + k)] + cleanZero(Math.trunc(((seg.pcmR[k] * 56)) / 100)));
                }
                curP = (curP + pw);
              }
            }
            var peak = dspOps.finalizeMasterBusInt24(mixL, mixR, gBps);
            return { "pcmL": mixL, "pcmR": mixR, "peak": peak, "seeds": seeds, "convergePulse": convergePulse, "totalPulses": totalPulses };
          }
          function encodeLatticePair(pair) {
            /* @dqf:L2652 [= MESH] */
            if (((!Array.isArray(pair)) || (pair.length !== 2))) {
              throw new TypeError("dqf.music_lattice.encode: expected [a, b] integer pair");
            }
            assertSafeNonNegZeroInt(pair[0], "dqf.music_lattice.encode(a)");
            assertSafeNonNegZeroInt(pair[1], "dqf.music_lattice.encode(b)");
            if (((Math.abs(pair[0]) > CEIL_SQ53) || (Math.abs(pair[1]) > CEIL_SQ53))) {
              throw new RangeError("dqf.music_lattice.encode: coordinate exceeds 53-bit square ceiling");
            }
            return pairToRatioInfo(pair[0], pair[1]).centsTenths;
          }
          function decodeLatticeCents(ctIn) {
            /* @dqf:L2666 [= MESH] */
            if (((typeof (ctIn)) !== "number")) {
              throw new TypeError("dqf.music_lattice.decode: expected integer centsTenths");
            }
            assertSafeNonNegZeroInt(ctIn, "dqf.music_lattice.decode");
            if (((ctIn < 0) || (ctIn > 12000))) {
              throw new RangeError("dqf.music_lattice.decode: centsTenths out of [0..12000]");
            }
            return ratioFromCentsTenths(ctIn);
          }
          function verifyCompiledBrick() {
            var s20Ops = s20Port.ops;
            var distOps = distPort.ops;
            if (!((Math.abs((centsTenthsFromRatio(3, 2) - 7020)) <= 2))) return false;
            if (!((Math.abs((centsTenthsFromRatio(5, 4) - 3863)) <= 2))) return false;
            var o5 = pairToRatioInfo(3, 2);
            var u4 = pairToRatioInfo(3, (-2));
            if (!((((((o5.num === 3) && (o5.den === 2)) && (u4.num === 4)) && (u4.den === 3)) && u4.utonal))) return false;
            var oM3 = pairToRatioInfo(5, 4);
            var uM6 = pairToRatioInfo(5, (-4));
            if (!(((((oM3.num === 5) && (oM3.den === 4)) && (uM6.num === 8)) && (uM6.den === 5)))) return false;
            if (!(((pairToRatioInfo((-2), (-1)).centsTenths === 12000) && (pairToRatioInfo(4, 2).centsTenths === 12000)))) return false;
            var altWorst = s20Ops.dqf8TickDcZ2([20, (-20), 20, (-20), 20, (-20), 20, (-20)]);
            if (!((Math.abs(projectDc8PellQ10(altWorst, 44)) < 100))) return false;
            var ringChk = new Int32Array(8);
            var ptrChk = 0;
            var swA = 0;
            var swB = 0;
            var histChk = [0, 0, 0, 0, 0, 0, 0, 0];
            for (var tChk = 0; tChk < 24; tChk++) {
              var aChk = ((((tChk * 17) + 7) % 41) - 20);
              var oldChk = ringChk[ptrChk];
              ringChk[ptrChk] = aChk;
              ptrChk = ((ptrChk + 1) & 7);
              var nSwA = ((((4 * swB) - (2 * swA)) + (3 * aChk)) - (860928 * oldChk));
              var nSwB = ((((2 * swA) - (2 * swB)) - (2 * aChk)) + (608768 * oldChk));
              swA = nSwA;
              swB = nSwB;
              histChk.shift();
              histChk.push(aChk);
              var ref8 = s20Ops.dqf8TickDcZ2(histChk);
              if (!(((swA === ref8[0]) && (swB === ref8[1])))) return false;
            }
            var drumKinds14 = ["kick", "snare", "ghost", "hat_c", "hat_c_tip", "hat_o", "hat_sizzle", "ride", "ride_elec", "crash", "crash_elec", "cymbal_roll", "tom_hi", "tom_lo"];
            for (var dk = 0; dk < drumKinds14.length; dk++) {
              var dkName = drumKinds14[dk];
              var dChk = synthDrumVoiceInt24(dkName, 8600);
              if (!((((dChk.pcmL.length > 0) && (dChk.peak > 900000)) && (dChk.peak < INT24_MAX)))) return false;
              if ((dkName === "kick")) {
                if (!((dChk.pcmL[0] === 0))) return false;
                var maxKickStep = 0;
                for (var ksi = 1; ksi < dChk.pcmL.length; ksi++) {
                  var kd = Math.abs((dChk.pcmL[ksi] - dChk.pcmL[(ksi - 1)]));
                  if ((kd > maxKickStep)) {
                    maxKickStep = kd;
                  }
                }
                if (!((maxKickStep <= 450000))) return false;
              } else {
                if (((dkName === "hat_c") || (dkName === "hat_c_tip"))) {
                  var hatZc = 0;
                  var hLim = Math.min(1600, dChk.pcmL.length);
                  for (var hzi = 64; hzi < hLim; hzi++) {
                    if (((dChk.pcmL[hzi] >= 0) !== (dChk.pcmL[(hzi - 1)] >= 0))) {
                      hatZc = (hatZc + 1);
                    }
                  }
                  if (!((hatZc >= 260))) return false;
                } else {
                  if (((dkName === "ride_elec") || (dkName === "crash_elec"))) {
                    if (!(((dChk.pcmL[0] === 0) && (dChk.pcmL[640] === dChk.pcmR[640])))) return false;
                  } else {
                    if ((dkName === "hat_sizzle")) {
                      if (!(((dChk.pcmL[0] === 0) && (dChk.pcmL.length >= 32000)))) return false;
                    }
                  }
                }
              }
            }
            var snLens = [];
            for (var spI = 0; spI < 4; spI++) {
              var snOut = synthDrumVoiceInt24("snare", 8600, undefined, spI);
              if (!((((((snOut.pcmL.length > 0) && (snOut.pcmL[0] === 0)) && (snOut.pcmR[0] === 0)) && (snOut.peak > 1500000)) && (snOut.peak < INT24_MAX)))) return false;
              snLens.push(snOut.pcmL.length);
              if ((spI === 2)) {
                if (!((snOut.pcmL[320] === snOut.pcmR[320]))) return false;
              }
              if ((spI === 0)) {
                if (!((snOut.pcmL[480] !== snOut.pcmR[480]))) return false;
              }
              var snLp = 0;
              var shBodyE = 0;
              var shFizzE = 0;
              var snWinEnd = Math.min(2160, snOut.pcmL.length);
              for (var sbi = 0; sbi < snWinEnd; sbi++) {
                var sx = snOut.pcmL[sbi];
                snLp = (snLp + floorDivPow2V3(((sx - snLp) * 110), 1024));
                if ((sbi >= 480)) {
                  shBodyE = (shBodyE + Math.abs(snLp));
                  shFizzE = (shFizzE + Math.abs((sx - snLp)));
                }
              }
              if (!(((shBodyE * 100) >= (shFizzE * 45)))) return false;
            }
            if (!((((snLens[0] > snLens[1]) && (snLens[1] > snLens[3])) && (snLens[3] > snLens[2])))) return false;
            if (!(((((resolveGenreSnareStyle("grunge_seattle", null, 118) === 0) && (resolveGenreSnareStyle("alt_indie90s", null, 126) === 1)) && (resolveGenreSnareStyle("synth_outrun", null, 122) === 2)) && (resolveGenreSnareStyle("modal_funk_jazz", null, 116) === 3)))) return false;
            for (var pmChk = 0; pmChk <= 2; pmChk++) {
              var pkTbl = createPickupWaveguide256(0, pmChk);
              if (!((pkTbl.length === 256))) return false;
              var pkSum = 0;
              var earlySlope = 0;
              var initEnergy = 0;
              for (var pki = 0; pki < 256; pki++) {
                pkSum = (pkSum + pkTbl[pki]);
                earlySlope = (earlySlope + Math.abs((pkTbl[((pki + 1) & 255)] - pkTbl[pki])));
                initEnergy = (initEnergy + Math.abs(pkTbl[pki]));
              }
              if (!((Math.abs(pkSum) <= 512))) return false;
              var wCur = new Int32Array(256);
              wCur.set(pkTbl);
              var wNxt = new Int32Array(256);
              for (var cyc = 0; cyc < 120; cyc++) {
                stepSteelGuitarCycle(wCur, wNxt, 9958, 128, 36);
                var tmpW = wCur;
                wCur = wNxt;
                wNxt = tmpW;
              }
              var lateSlope = 0;
              var lateEnergy = 0;
              var lateDcSum = 0;
              for (var pkj = 0; pkj < 256; pkj++) {
                lateSlope = (lateSlope + Math.abs((wCur[((pkj + 1) & 255)] - wCur[pkj])));
                lateEnergy = (lateEnergy + Math.abs(wCur[pkj]));
                lateDcSum = (lateDcSum + wCur[pkj]);
              }
              if (!(((((earlySlope > lateSlope) && (lateEnergy > 0)) && (lateEnergy < initEnergy)) && (Math.abs(lateDcSum) < 256)))) return false;
            }
            var bassLow = createBassWaveguide256(412);
            var bassHigh = createBassWaveguide256(980);
            if (!(((bassLow.length === 256) && (bassHigh.length === 256)))) return false;
            var pnoChk = renderVoicesInt24([1470, 1837, 2205], 120, "piano_grand", 8200, (-1));
            var pnoLoud4 = renderVoicesInt24([1320, 1650, 1980, 2640], 120, "piano_grand", 8500, (-1), { "velQ10": 1024 });
            if (!(((pnoLoud4.peak > 0) && (pnoLoud4.peak < INT24_MAX)))) return false;
            for (var pli = 1; pli < pnoLoud4.pcmL.length; pli++) {
              if (!((Math.abs((pnoLoud4.pcmL[pli] - pnoLoud4.pcmL[(pli - 1)])) <= 2500000))) return false;
            }
            var rhoChk = renderVoicesInt24([1320, 1650, 1980, 2640], 160, "ep_rhodes", 8500, 0, { "velQ10": 1024 });
            var rhoDcSum = 0;
            for (var rdi = 2400; rdi < rhoChk.pcmL.length; rdi++) {
              rhoDcSum = (rhoDcSum + rhoChk.pcmL[rdi]);
            }
            if (!((Math.abs(truncDivV3(rhoDcSum, Math.max(1, (rhoChk.pcmL.length - 2400)))) <= 280000))) return false;
            var tubeChord4 = renderVoicesInt24([1470, 1837, 2205, 2940], 120, "tube", 9200, 0);
            if (!(((tubeChord4.peak > 0) && (tubeChord4.peak < INT24_MAX)))) return false;
            var dstChk = renderVoicesInt24([2940], 120, "dqf_dist", 8500, 1, { "pickupMode": 1 });
            var moltenCode = distOps.encodeDist13({ "topology": 4, "driveIdx": 7, "midFocus": 2, "cabBody": 3, "sustainComp": 3 });
            var dstHiChk = renderVoicesInt24([2940], 120, "dqf_dist", 8500, 1, { "distCode": moltenCode, "pickupMode": 0 });
            if (!(((((((((pnoChk.peak > 0) && (pnoChk.peak < INT24_MAX)) && (rhoChk.peak > 0)) && (rhoChk.peak < INT24_MAX)) && (dstChk.peak > 0)) && (dstChk.peak < INT24_MAX)) && (dstHiChk.peak > 0)) && (dstHiChk.peak < INT24_MAX)))) return false;
            var svtChk = renderVoicesInt24([550], 120, "bass_svt", 8200, 0);
            var wahChk = renderVoicesInt24([2940], 120, "wah", 8200, 0, { "slideFromTenths": 2640 });
            if (!(((((svtChk.peak > 0) && (svtChk.peak < INT24_MAX)) && (wahChk.peak > 0)) && (wahChk.peak < INT24_MAX)))) return false;
            var canonChk = renderIsoLradCanonInt24(147, 90, "s20", 7800);
            if (!((((canonChk.convergePulse === 12) && (canonChk.peak > 0)) && (canonChk.peak <= INT24_MAX)))) return false;
            if (!(((resolveQuasicrystalStepMs(140, true, "5:2") + resolveQuasicrystalStepMs(140, false, "5:2")) === 280))) return false;
            var motif = transduceTextToMotif("inspect the clamp before valves clamp the bypass valve");
            if (!((motif.z12Valid && (motif.tokens.length >= 5)))) return false;
            if (!(((motif.tokens[1].kind === "noun") && (motif.tokens[1].sym === "/")))) return false;
            var backToks = parseZ12MotifPacket(motif.z12Packet);
            if (!((backToks.length === motif.tokens.length))) return false;
            var rt = decodeLatticeCents(4980);
            if (!((Math.abs((centsTenthsFromRatio(rt[0], rt[1]) - 4980)) <= 3))) return false;
            var badRange = false;
            try {
              decodeLatticeCents((-1));
            } catch (e1) {
              badRange = (e1 instanceof RangeError);
            }
            if (!(badRange)) return false;
            return true;
          }
          var _opsObj = {
            SAMPLE_RATE: SAMPLE_RATE,
            INT24_MAX: INT24_MAX,
            CEIL_SQ53: CEIL_SQ53,
            PELL_SQ2_NUM: PELL_SQ2_NUM,
            PELL_SQ2_DEN: PELL_SQ2_DEN,
            CANONICAL_18: CANONICAL_18,
            KEYSTONES_8: KEYSTONES_8,
            COIN_MULTIPLIERS: COIN_MULTIPLIERS,
            ROSETTA_15: ROSETTA_15,
            ROS_PASSAGES: ROS_PASSAGES,
            SNARE_PROFILES_4: SNARE_PROFILES_4,
            sin256: sin256,
            cos256: cos256,
            sin16384: sin16384,
            project3D: project3D,
            foldOctaveRatio: foldOctaveRatio,
            centsTenthsFromRatio: centsTenthsFromRatio,
            ratioFromCentsTenths: ratioFromCentsTenths,
            fmtTenths: fmtTenths,
            pairToRatioInfo: pairToRatioInfo,
            resolveMelodicRatioWithGravity: resolveMelodicRatioWithGravity,
            resolveHarmonyRatioWithGravity: resolveHarmonyRatioWithGravity,
            gatePulseWeight: gatePulseWeight,
            projectDc8PellQ10: projectDc8PellQ10,
            encodeOrbit53: encodeOrbit53,
            createPickupWaveguide256: createPickupWaveguide256,
            createBassWaveguide256: createBassWaveguide256,
            createPluckedWaveguide256: createPluckedWaveguide256,
            stepWaveguideIntoL01: stepWaveguideIntoL01,
            stepWaveguideCycleL01: stepWaveguideCycleL01,
            renderVoicesInt24: renderVoicesInt24,
            resolveGenreSnareStyle: resolveGenreSnareStyle,
            synthDrumVoiceInt24: synthDrumVoiceInt24,
            buildRhombicClave: buildRhombicClave,
            synthClaveStepInt24: synthClaveStepInt24,
            transduceTextToMotif: transduceTextToMotif,
            parseZ12MotifPacket: parseZ12MotifPacket,
            resolveQuasicrystalStepMs: resolveQuasicrystalStepMs,
            renderIsoLradCanonInt24: renderIsoLradCanonInt24,
            encodeLatticePair: encodeLatticePair,
            decodeLatticeCents: decodeLatticeCents
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeLatticePair,
            decode: decodeLatticeCents,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_lattice);
    })();

    return DQF;
  }

  install_music_lattice._dqfInstallId = "install_music_lattice";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_lattice);
  }
  if (root && root.DQF) {
    root.DQF.install_music_lattice = install_music_lattice;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_lattice: install_music_lattice };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
