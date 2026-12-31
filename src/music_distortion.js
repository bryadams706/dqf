/* @dqf-generated-from src/dqf/music_distortion.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/music_distortion.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/music_distortion.cart.dqf
 * Bricks (1): dqf.distortion_cartridge
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_music_distortion(DQF) {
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
        id: "dqf.distortion_cartridge",
        kind: "codec",
        requires: ["dqf.dsp_filter"],
        legacyAlias: "distortionCartridge",
        pins: { in: "xx1_spec", out: "xx1_code" },
        doc: {
          summary: "Bijective 13-bit zero-float 2x-oversampled L01-decimated distortion cartridge (Silver Tube, Chebyshev T2+T3, Pell Octave Fuzz, Siamese Wall, Modern Lead, [S38] Zone-II' Mirror Wavefolder & [S49] v_rho 3 dB Shell Crush) with 32-bit DX1 Chiral16 1-bit self-healing patch code.",
          in: "{ topology: 0..7, driveIdx: 0..7, midFocus: 0..3, cabBody: 0..3, sustainComp: 0..3 }",
          out: "13-bit integer cartridge code (4096..8191) & 48 kHz Q10 stereo nonlinear waveshaper",
          rosettaRef: ["KERNEL", "L01", "S23", "S38", "S49"],
          patch: {"prefix": "DX1", "base": 4096, "span": 4096, "fields": [["topology", 3], ["driveIdx", 3], ["midFocus", 2], ["cabBody", 2], ["sustainComp", 2]]},
          guards: ["Bijective 4,096-state domain (topology 0..7 x drive 0..7 x mid 0..3 x cab 0..3 x sustain 0..3) preserving 0..5 bit-for-bit.", "Zero-closure Worker-safe factory; output bounded strictly within [-1800, 1800] Q10."]
        },
        uiSpec: {"socketKind": "pcm_insert_int24", "title": "DX1 2x-Oversampled Tube & 4x12 Cab", "patchPrefix": "DX1", "controls": [{"key": "topology", "label": "Amp Topology", "kind": "select", "bits": 3, "min": 0, "max": 7, "def": 2, "options": [[0, "0: Clean Direct"], [1, "1: Silver Class-A"], [2, "2: 39k Cold-Clipper Stack"], [3, "3: Octave Bite"], [4, "4: Siamese Big Wall"], [5, "5: Modern Tight Lead"], [6, "6: S38 Mirror Wavefold"], [7, "7: S49 v_rho Shell Crush"]]}, {"key": "driveIdx", "label": "Preamp Gain", "kind": "range", "bits": 3, "min": 0, "max": 7, "def": 5}, {"key": "midFocus", "label": "Mid Voicing", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 2, "options": [[0, "0: Scooped V"], [1, "1: Warm Low-Mid"], [2, "2: Focused Rock Mid"], [3, "3: Solo Bark"]]}, {"key": "cabBody", "label": "4x12 Cabinet IR", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 3, "options": [[0, "0: Direct Combo"], [1, "1: Tight Modern 4x12"], [2, "2: Greenback R-121"], [3, "3: V30 SM57 + Ribbon"]]}, {"key": "sustainComp", "label": "Tube B+ Sag", "kind": "select", "bits": 2, "min": 0, "max": 3, "def": 2, "options": [[0, "0: Stiff Solid"], [1, "1: Subtle Class-AB"], [2, "2: EL34 Bloom"], [3, "3: Singing Sustain"]]}]},
        datum: function () { return {"topology": 2, "driveIdx": 5, "midFocus": 2, "cabBody": 3, "sustainComp": 2}; },
        create: function (ports) {
          var dspPort = ports["dqf.dsp_filter"];
          var DIST_DRIVE_GEARS_8 = [1200, 1650, 2280, 3150, 4300, 5750, 7650, 10100];
          var DIST_OUT_TRIM_8 = [960, 930, 895, 860, 825, 790, 755, 720];
          var DIST_MID_FQ10_4 = [0, 72, 102, 138];
          var DIST_WG_DAMP_4 = [9948, 9962, 9972, 9980];
          var DISTORTION_PRESETS_6 = [{"id": "chebyshev_sing", "title": "JCM800 39k Cold-Clipper Singing Lead", "topology": 2, "driveIdx": 5, "midFocus": 1, "cabBody": 2, "sustainComp": 2}, {"id": "silver_tube", "title": "(-1,1) Class-A Tube + EL34 B+ Sag", "topology": 1, "driveIdx": 3, "midFocus": 1, "cabBody": 2, "sustainComp": 1}, {"id": "pell_oct_fuzz", "title": "Pell Asymmetric Tube Octave Push", "topology": 3, "driveIdx": 5, "midFocus": 1, "cabBody": 2, "sustainComp": 1}, {"id": "siamese_lead", "title": "Siamese Op-Amp Big-Muff Wall", "topology": 4, "driveIdx": 7, "midFocus": 1, "cabBody": 1, "sustainComp": 3}, {"id": "tight_modern", "title": "Seattle DS-1 / Rat Grunge Snarl", "topology": 5, "driveIdx": 6, "midFocus": 3, "cabBody": 1, "sustainComp": 2}, {"id": "bypass_native", "title": "Bypass (Genre / Synth Native)", "topology": 0, "driveIdx": 2, "midFocus": 0, "cabBody": 1, "sustainComp": 0}, {"id": "s38_mirror_wavefold", "title": "[S38] Zone-II' Mirror-Wedge Wavefolder", "topology": 6, "driveIdx": 5, "midFocus": 2, "cabBody": 2, "sustainComp": 2}, {"id": "s49_syracuse_crush", "title": "[S49] v_rho Radix-sqrt(2) 3 dB Crush", "topology": 7, "driveIdx": 5, "midFocus": 3, "cabBody": 1, "sustainComp": 1}, {"id": "ultra_lead_400w", "title": "British Ultra-Lead Warm Stack + Oversized 400W 4x12", "topology": 2, "driveIdx": 6, "midFocus": 1, "cabBody": 3, "sustainComp": 2, "ampVoicing": 1}, {"id": "triple_vac_sag", "title": "Triple-Stage Vacuum-Sag Stack + Oversized Heavy 4x12", "topology": 3, "driveIdx": 6, "midFocus": 1, "cabBody": 3, "sustainComp": 3, "ampVoicing": 2}];
          var CAB_FIR128_TIGHT_MODERN_Q14 = new Int16Array([488, 1150, 1687, 1966, 1975, 1768, 1418, 1000, 577, 197, -107, -318, -432, -565, -662, -676, -600, -454, -270, -79, 93, 228, 317, 358, 356, 321, 263, 196, 129, 73, 33, 12, 11, 27, 56, 91, 128, 161, 118, 39, -33, -79, -97, -91, -69, -38, -5, 25, 50, 67, 76, 77, 70, 57, 41, 22, 3, 30, 75, 111, 128, 124, 103, 71, 35, -1, -34, -60, -79, -90, -93, -91, -84, -74, -62, -51, -41, -32, -27, -23, -22, -22, -22, -23, -24, -23, -21, -18, -14, -9, -4, 2, 8, 12, 17, 20, 22, 23, 24, 24, 23, 22, 21, 20, 18, 17, 16, 16, 15, 14, 12, 11, 8, 6, 3, 1, -1, -3, -4, -5, -6, -6, -6, -6, -5, -4, -2, 0]);
          var CAB_FIR128_V30_SM57_Q14 = new Int16Array([351, 867, 1335, 1640, 1747, 1677, 1470, 1175, 838, 499, 188, -72, -267, -390, -443, -517, -578, -590, -540, -437, -298, -144, 5, 133, 231, 294, 320, 314, 281, 229, 167, 103, 43, -5, -39, -57, -58, -44, -19, 15, 51, 88, 120, 145, 162, 169, 110, 16, -77, -148, -189, -201, -190, -161, -120, -74, -28, 14, 49, 75, 91, 96, 92, 80, 62, 72, 96, 116, 124, 118, 100, 76, 48, 20, -5, -25, -41, -50, -54, -54, -50, -44, -37, -29, -23, -17, -13, -11, -11, -13, -15, -18, -22, -25, -27, -29, -29, -28, -26, -23, -20, -16, -12, -8, -5, -2, 0, 2, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
          var CAB_FIR128_GREENBACK_R121_Q14 = new Int16Array([221, 579, 949, 1246, 1429, 1496, 1461, 1347, 1178, 978, 765, 554, 355, 179, 29, -91, -179, -236, -310, -387, -443, -465, -450, -401, -327, -236, -138, -40, 51, 131, 196, 245, 276, 292, 292, 279, 255, 223, 186, 147, 108, 71, 38, 10, -11, -25, -32, -33, -29, -19, -7, 8, 25, 40, 16, -34, -90, -135, -164, -176, -174, -160, -139, -115, -89, -64, -42, -22, -6, 6, 15, 20, 22, 41, 70, 98, 119, 128, 127, 117, 101, 80, 58, 36, 15, -3, -18, -30, -38, -42, -44, -43, -39, -33, -26, -18, -10, -3, 5, 11, 16, 20, 23, 24, 24, 23, 21, 19, 16, 13, 10, 7, 3, 1, 0, 0, -1, -1, -1, 0, 0, 0, 0, 1, 0, 0, 0, 0]);
          var CAB_FIR128_CLEAN_ALNICO_Q14 = new Int16Array([1483, 2225, 2239, 1874, 1380, 891, 459, 105, -167, -359, -477, -750, -852, -796, -647, -458, -262, -78, 79, 204, 290, 337, 349, 328, 283, 220, 149, 77, 11, -43, -82, 91, 184, 196, 171, 138, 111, 92, 82, 77, 75, 75, 76, 76, 75, 74, 72, 69, 67, 64, 196, 260, 260, 227, 182, 138, 99, 68, 43, 26, 15, 10, 10, 14, 21, 29, 38, 46, 53, 58, 61, 61, 59, 55, 50, 43, 37, 30, 24, 19, 15, 12, 10, 9, 9, 10, 10, 11, 12, 12, 12, 12, 10, 9, 7, 4, 2, 0, -3, -5, -6, -8, -9, -10, -10, -11, -11, -11, -11, -11, -12, -12, -11, -11, -10, -10, -9, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 0]);
          var DX1_ALLOWED_KEYS = {"code": 1, "id": 1, "title": 1, "ampVoicing": 1, "topology": 1, "driveIdx": 1, "midFocus": 1, "cabBody": 1, "sustainComp": 1};
          function shapeOpAmpMuff3StageQ10(xIn, driveQ10) {
            /* @dqf:L137 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var g1 = Math.max(1900, cleanZero(Math.trunc(((driveQ10 || 12000)) / 2)));
            var u1 = cleanZero(Math.trunc(((x * g1)) / 1024));
            var s1 = truncDivV3((u1 * 1540), (500 + Math.abs(u1)));
            var asym2 = cleanZero(Math.trunc(((s1 * Math.abs(s1))) / 8192));
            var u2 = (cleanZero(Math.trunc(((s1 * 2950)) / 1024)) + asym2);
            var s2 = truncDivV3((u2 * 1580), (450 + Math.abs(u2)));
            var u3 = cleanZero(Math.trunc(((s2 * 2450)) / 1024));
            var s3 = truncDivV3((u3 * 1500), (470 + Math.abs(u3)));
            return cleanZero(clampIntV3(s3, (-1460), 1460));
          }
          function shapeSeattleGrungeAsymQ10(xIn, driveQ10) {
            /* @dqf:L153 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var u = cleanZero(Math.trunc(((x * Math.max(2400, (driveQ10 || 9600)))) / 1024));
            var s1 = ((u >= 0) ? truncDivV3((u * 1560), (430 + u)) : truncDivV3((u * 1720), (670 - u)));
            var u2 = cleanZero(Math.trunc(((s1 * 1880)) / 1024));
            var s2 = truncDivV3((u2 * 1520), (560 + Math.abs(u2)));
            return cleanZero(clampIntV3(s2, (-1460), 1460));
          }
          function shapeS38MirrorFoldQ10(xIn, driveQ10) {
            /* @dqf:L167 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var drv = Math.max(1536, cleanZero(Math.trunc((driveQ10 || 4300))));
            var u = cleanZero(Math.trunc(((x * drv)) / 1024));
            var sign = ((u < 0) ? (-1) : 1);
            var mag = Math.abs(u);
            var wedgeW = 1160;
            if ((mag <= wedgeW)) {
              return cleanZero((sign * mag));
            }
            var bandW = 580;
            var r = ((mag - wedgeW) % (2 * bandW));
            var zoneMag = ((r <= bandW) ? (wedgeW - r) : r);
            return cleanZero(clampIntV3((sign * zoneMag), (-1460), 1460));
          }
          function shapeS49RhoShellCrushQ10(xIn, driveQ10) {
            /* @dqf:L186 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var drv = Math.max(1200, cleanZero(Math.trunc((driveQ10 || 4300))));
            var u = cleanZero(Math.trunc(((x * drv)) / 1024));
            var sign = ((u < 0) ? (-1) : 1);
            var mag = Math.abs(u);
            var gateFloor = clampIntV3((8 + cleanZero(Math.trunc((drv) / 512))), 8, 36);
            if ((mag < gateFloor)) {
              return 0;
            }
            var softMag = ((mag > 1380) ? (1380 + truncDivV3(((mag - 1380) * 320), (640 + (mag - 1380)))) : mag);
            var kOct = clampIntV3((31 - Math.clz32(softMag)), 0, 11);
            var basePow2 = (((1) | 0) << (kOct));
            var rhoMid = cleanZero(Math.trunc(((basePow2 * 99)) / 70));
            var shellMag = ((softMag >= rhoMid) ? rhoMid : basePow2);
            return cleanZero(clampIntV3((sign * shellMag), (-1460), 1460));
          }
          function stepBigMuffToneStackQ10(acIn, stObj, isRight, midFocusIn) {
            /* @dqf:L205 [= MESH] */
            var mf = clampIntV3(((midFocusIn === undefined) ? 1 : cleanZero(Math.trunc(midFocusIn))), 0, 3);
            var lowW = ((mf === 0) ? 740 : ((mf === 1) ? 690 : ((mf === 2) ? 620 : 560)));
            var hiW = ((mf === 0) ? 700 : ((mf === 1) ? 740 : ((mf === 2) ? 780 : 810)));
            var midRestore = (40 + (mf * 115));
            if ((!isRight)) {
              stObj.muffLpL = (stObj.muffLpL + floorDivPow2V3(((acIn - stObj.muffLpL) * 62), 1024));
              stObj.muffHpLpL = (stObj.muffHpLpL + floorDivPow2V3(((acIn - stObj.muffHpLpL) * 204), 1024));
              var hpL = (acIn - stObj.muffHpLpL);
              return cleanZero(Math.trunc(((((stObj.muffLpL * lowW) + (hpL * hiW)) + (acIn * midRestore))) / 1024));
            }
            stObj.muffLpR = (stObj.muffLpR + floorDivPow2V3(((acIn - stObj.muffLpR) * 62), 1024));
            stObj.muffHpLpR = (stObj.muffHpLpR + floorDivPow2V3(((acIn - stObj.muffHpLpR) * 204), 1024));
            var hpR = (acIn - stObj.muffHpLpR);
            return cleanZero(Math.trunc(((((stObj.muffLpR * lowW) + (hpR * hiW)) + (acIn * midRestore))) / 1024));
          }
          function shapeWarmTriodeV1Q10(uIn) {
            /* @dqf:L224 [= MESH] */
            var u = cleanZero(Math.trunc((uIn || 0)));
            if ((u === 0)) {
              return 0;
            }
            var y = ((u >= 0) ? truncDivV3((u * 1360), (850 + u)) : truncDivV3((u * 1120), (700 - u)));
            return cleanZero(y);
          }
          function shapeColdClipper39kQ10(uIn) {
            /* @dqf:L235 [= MESH] */
            var u = cleanZero(Math.trunc((uIn || 0)));
            if ((u === 0)) {
              return 0;
            }
            var y = ((u >= 0) ? truncDivV3((u * 1520), (950 + u)) : truncDivV3((u * 880), (550 - u)));
            return cleanZero(y);
          }
          function stepPushPullPowerAmpQ10(acIn, ppDriveQ10, bPlusQ10) {
            /* @dqf:L246 [= MESH] */
            var x = cleanZero(Math.trunc((acIn || 0)));
            if ((x === 0)) {
              return 0;
            }
            var rail = clampIntV3(cleanZero(Math.trunc((bPlusQ10 || 1024))), 680, 1024);
            var u = cleanZero(Math.trunc(((x * Math.max(1024, (ppDriveQ10 || 1220)))) / 1024));
            var ceilQ10 = floorDivPow2V3((1420 * rail), 1024);
            var kneeQ10 = Math.max(256, floorDivPow2V3((880 * rail), 1024));
            return cleanZero(truncDivV3((u * ceilQ10), (kneeQ10 + Math.abs(u))));
          }
          function checkDxFieldInt(s, key, defVal, maxVal) {
            /* @dqf:L258 [= MESH] */
            if (((!Object.prototype.hasOwnProperty.call(s, key)) || (s[key] === undefined))) {
              return defVal;
            }
            var n = assertSafeNonNegZeroInt(s[key], ("DX1." + key));
            if (((n < 0) || (n > maxVal))) {
              throw new RangeError((((((("dqf.distortion_cartridge.encode: " + key) + "=") + n) + " outside [0..") + maxVal) + "]"));
            }
            return n;
          }
          function encodeDist13(spec) {
            /* @dqf:L271 [= MESH] */
            if (((typeof (spec)) === "number")) {
              var cNum = assertSafeNonNegZeroInt(spec, "DX1.encode");
              if (((cNum < 4096) || (cNum >= 8192))) {
                throw new RangeError(("dqf.distortion_cartridge.encode: invalid 13-bit descriptor " + cNum));
              }
              return cleanZero(cNum);
            }
            if (((spec === undefined) || (spec === null))) {
              return cleanZero((((((4096 | 2) | (((5) | 0) << (3))) | (((2) | 0) << (6))) | (((3) | 0) << (8))) | (((2) | 0) << (10))));
            }
            if ((((typeof (spec)) !== "object") || Array.isArray(spec))) {
              throw new TypeError("dqf.distortion_cartridge.encode: expected DX1 spec object or integer code");
            }
            var ks = Object.keys(spec);
            for (var ki = 0; ki < ks.length; ki++) {
              if ((!Object.prototype.hasOwnProperty.call(DX1_ALLOWED_KEYS, ks[ki]))) {
                throw new TypeError((("dqf.distortion_cartridge.encode: unknown DX1 field '" + ks[ki]) + "'"));
              }
            }
            if (((ks.length === 1) && Object.prototype.hasOwnProperty.call(spec, "code"))) {
              var cOnly = assertSafeNonNegZeroInt(spec.code, "DX1.encode.code");
              if (((cOnly < 4096) || (cOnly >= 8192))) {
                throw new RangeError(("dqf.distortion_cartridge.encode: invalid 13-bit descriptor " + cOnly));
              }
              return cleanZero(cOnly);
            }
            var topo = checkDxFieldInt(spec, "topology", 2, 7);
            var drive = checkDxFieldInt(spec, "driveIdx", 5, 7);
            var mid = checkDxFieldInt(spec, "midFocus", 2, 3);
            var cab = checkDxFieldInt(spec, "cabBody", 3, 3);
            var comp = checkDxFieldInt(spec, "sustainComp", 2, 3);
            return cleanZero((((((4096 | topo) | (((drive) | 0) << (3))) | (((mid) | 0) << (6))) | (((cab) | 0) << (8))) | (((comp) | 0) << (10))));
          }
          function decodeDist13(codeIn) {
            /* @dqf:L308 [= MESH] */
            var w = assertSafeNonNegZeroInt(codeIn, "DX1.decode");
            if (((w < 4096) || (w >= 8192))) {
              throw new RangeError(("dqf.distortion_cartridge: invalid 13-bit descriptor " + w));
            }
            return { "code": w, "topology": (w & 7), "driveIdx": ((((w) >>> 0) >>> (3)) & 7), "midFocus": ((((w) >>> 0) >>> (6)) & 3), "cabBody": ((((w) >>> 0) >>> (8)) & 3), "sustainComp": ((((w) >>> 0) >>> (10)) & 3) };
          }
          function crc16Dx1(b0, b1) {
            /* @dqf:L325 [= MESH] */
            var crc = 65535;
            var arr = [(b0 & 255), (b1 & 255)];
            for (var i = 0; i < 2; i++) {
              crc = (crc ^ (((arr[i]) | 0) << (8)));
              for (var b = 0; b < 8; b++) {
                if (((crc & 32768) !== 0)) {
                  crc = (((((crc) | 0) << (1)) ^ 4129) & 65535);
                } else {
                  crc = ((((crc) | 0) << (1)) & 65535);
                }
              }
            }
            return ((crc ^ 32897) & 65535);
          }
          function byteToHex2Dx(v) {
            /* @dqf:L343 [= MESH] */
            var h = (v & 255).toString(16).toUpperCase();
            return ((h.length < 2) ? ("0" + h) : h);
          }
          function stripHexOnlyDx(s) {
            /* @dqf:L350 [= MESH] */
            var out = "";
            for (var i = 0; i < s.length; i++) {
              var cc = s.charCodeAt(i);
              if ((((cc >= 48) && (cc <= 57)) || ((cc >= 65) && (cc <= 70)))) {
                out = (out + s.charAt(i));
              }
            }
            return out;
          }
          function packPatchHex(codeOrSpec) {
            /* @dqf:L363 [= MESH] */
            var w = (((typeof (codeOrSpec)) === "number") ? encodeDist13(codeOrSpec) : encodeDist13(codeOrSpec));
            decodeDist13(w);
            var b0 = ((((w) >>> 0) >>> (8)) & 255);
            var b1 = (w & 255);
            var tag = crc16Dx1(b0, b1);
            return (((("DX1" + byteToHex2Dx(b0)) + byteToHex2Dx(b1)) + byteToHex2Dx(((((tag) >>> 0) >>> (8)) & 255))) + byteToHex2Dx((tag & 255)));
          }
          function validDxBytes4(b) {
            /* @dqf:L378 [= MESH] */
            var wChk = ((((b[0]) | 0) << (8)) | b[1]);
            if (((wChk < 4096) || (wChk >= 8192))) {
              return false;
            }
            return (crc16Dx1(b[0], b[1]) === ((((b[2]) | 0) << (8)) | b[3]));
          }
          function unpackAndHealPatchHex(hexStr) {
            /* @dqf:L388 [= MESH] */
            if (((typeof (hexStr)) !== "string")) {
              throw new TypeError("DX1.unpackAndHealPatchHex: expected string wire (CLASS-39)");
            }
            var up = hexStr.trim().toUpperCase();
            if ((up.slice(0, 3) === "DX1")) {
              up = up.slice(3);
            } else {
              if ((((((up.length >= 3) && (up.charCodeAt(0) >= 65)) && (up.charCodeAt(0) <= 90)) && (up.charCodeAt(1) >= 65)) && (up.charCodeAt(1) <= 90))) {
                throw new RangeError("dqf.distortion_cartridge: foreign prefix on DX1 wire.");
              }
            }
            var clean = stripHexOnlyDx(up);
            if ((clean.length !== 8)) {
              throw new RangeError("dqf.distortion_cartridge: expected 8 hex digits after DX1.");
            }
            var buf = new Uint8Array(4);
            for (var i = 0; i < 4; i++) {
              buf[i] = (parseInt(clean.slice((i * 2), ((i * 2) + 2)), 16) & 255);
            }
            var healedBit = (-1);
            if ((!validDxBytes4(buf))) {
              for (var bit = 0; bit < 32; bit++) {
                if ((healedBit < 0)) {
                  var bIdx = (((bit) >>> 0) >>> (3));
                  var m = (((1) | 0) << ((7 - (bit & 7))));
                  buf[bIdx] = (buf[bIdx] ^ m);
                  if (validDxBytes4(buf)) {
                    healedBit = bit;
                  } else {
                    buf[bIdx] = (buf[bIdx] ^ m);
                  }
                }
              }
              if ((healedBit < 0)) {
                throw new RangeError("dqf.distortion_cartridge: unrecoverable >1-bit DX1 fault.");
              }
            }
            var wOk = ((((buf[0]) | 0) << (8)) | buf[1]);
            var decDx = decodeDist13(wOk);
            return { "ok": true, "valid": 1, "healed": (healedBit >= 0), "code": wOk, "spec": decDx, "decoded": decDx, "healedBit": healedBit, "flippedBit": healedBit, "hex": packPatchHex(wOk) };
          }
          function decodeDxPrimary(codeOrHex) {
            /* @dqf:L443 [= MESH] */
            if (((typeof (codeOrHex)) === "string")) {
              return unpackAndHealPatchHex(codeOrHex).spec;
            }
            return decodeDist13(codeOrHex);
          }
          function shapeStage2PreampQ10(uIn, topo) {
            /* @dqf:L452 [= MESH] */
            var u = cleanZero(Math.trunc((uIn || 0)));
            if (((u === 0) || (topo === 0))) {
              return u;
            }
            if ((topo === 1)) {
              var w1 = shapeWarmTriodeV1Q10(u);
              var cc1 = shapeColdClipper39kQ10(u);
              return clampIntV3(cleanZero(Math.trunc((((w1 * 640) + (cc1 * 384))) / 1024)), (-1450), 1450);
            }
            if ((topo === 2)) {
              var cc2 = shapeColdClipper39kQ10(u);
              var uAnode = cleanZero(Math.trunc(((cc2 * 1380)) / 1024));
              var v2b = ((uAnode >= 0) ? truncDivV3((uAnode * 1480), (780 + uAnode)) : truncDivV3((uAnode * 1260), (680 - uAnode)));
              return clampIntV3(cleanZero(Math.trunc((((cc2 * 440) + (v2b * 624))) / 1024)), (-1460), 1460);
            }
            var zp = truncDivV3((u * 1024), (820 + Math.abs(u)));
            var halfOct = ((zp >= 0) ? zp : (-(((zp - (zp & 3)) / 4) || 0)));
            var core = shapeColdClipper39kQ10(u);
            return clampIntV3(cleanZero(Math.trunc((((halfOct * 300) + (core * 820))) / 1024)), (-1520), 1520);
          }
          function shapeNonlinearQ10(xIn, topo, driveQ10) {
            /* @dqf:L476 [= MESH] */
            var x = cleanZero(Math.trunc((xIn || 0)));
            if (((x === 0) || (topo === 0))) {
              return x;
            }
            if ((topo === 4)) {
              return shapeOpAmpMuff3StageQ10(x, driveQ10);
            }
            if ((topo === 5)) {
              return shapeSeattleGrungeAsymQ10(x, driveQ10);
            }
            if ((topo === 6)) {
              return shapeS38MirrorFoldQ10(x, driveQ10);
            }
            if ((topo === 7)) {
              return shapeS49RhoShellCrushQ10(x, driveQ10);
            }
            var v1Drv = Math.max(860, cleanZero(Math.trunc(((driveQ10 * 390)) / 1024)));
            var v1Out = shapeWarmTriodeV1Q10(cleanZero(Math.trunc(((x * v1Drv)) / 1024)));
            var v2Gain = (1220 + cleanZero(Math.trunc((driveQ10) / 9)));
            var u2 = cleanZero(Math.trunc(((v1Out * v2Gain)) / 1024));
            return shapeStage2PreampQ10(u2, topo);
          }
          function stepOversampledTubeSampleQ10(sampleIn, isRight, stRig, topo, drvQ10, negBias) {
            /* @dqf:L492 [= MESH] */
            if ((topo >= 4)) {
              var baseP = (((negBias !== 0) && (topo <= 5)) ? shapeNonlinearQ10(negBias, topo, drvQ10) : 0);
              var effIn = ((topo <= 5) ? (sampleIn + negBias) : sampleIn);
              return (shapeNonlinearQ10(effIn, topo, drvQ10) - baseP);
            }
            var v1Drv = ((topo === 1) ? Math.max(800, cleanZero(Math.trunc(((drvQ10 * 375)) / 1024))) : Math.max(960, cleanZero(Math.trunc(((drvQ10 * 405)) / 1024))));
            var v1Out = shapeWarmTriodeV1Q10(cleanZero(Math.trunc(((sampleIn * v1Drv)) / 1024)));
            var gsOut = 0;
            if ((!isRight)) {
              stRig.gsLpL = (stRig.gsLpL + floorDivPow2V3(((v1Out - stRig.gsLpL) * 128), 1024));
              gsOut = stRig.gsLpL;
            } else {
              stRig.gsLpR = (stRig.gsLpR + floorDivPow2V3(((v1Out - stRig.gsLpR) * 128), 1024));
              gsOut = stRig.gsLpR;
            }
            var v2Gain = (((topo === 1) ? 1080 : 1240) + cleanZero(Math.trunc((drvQ10) / 9)));
            var u2 = cleanZero(Math.trunc(((gsOut * v2Gain)) / 1024));
            var baseT = ((negBias !== 0) ? shapeStage2PreampQ10(negBias, topo) : 0);
            return (shapeStage2PreampQ10((u2 + negBias), topo) - baseT);
          }
          function convolveCabFir128Stereo(inL, inR, ringL256, ringR256, ptrIn, tapsL, tapsR) {
            /* @dqf:L518 [= MESH] */
            var p = ((ptrIn - 1) & 127);
            ringL256[p] = inL;
            ringL256[(p + 128)] = inL;
            var accL = 0;
            for (var k = 0; k < 128; k += 8) {
              var rk = (p + k);
              accL = ((((((((accL + (ringL256[rk] * tapsL[k])) + (ringL256[(rk + 1)] * tapsL[(k + 1)])) + (ringL256[(rk + 2)] * tapsL[(k + 2)])) + (ringL256[(rk + 3)] * tapsL[(k + 3)])) + (ringL256[(rk + 4)] * tapsL[(k + 4)])) + (ringL256[(rk + 5)] * tapsL[(k + 5)])) + (ringL256[(rk + 6)] * tapsL[(k + 6)])) + (ringL256[(rk + 7)] * tapsL[(k + 7)]));
            }
            var yL = cleanZero(Math.trunc((accL) / 10752));
            var yR = yL;
            ringR256[p] = inR;
            ringR256[(p + 128)] = inR;
            if (((inR !== inL) || (tapsR !== tapsL))) {
              var accR = 0;
              for (var m = 0; m < 128; m += 8) {
                var rm = (p + m);
                accR = ((((((((accR + (ringR256[rm] * tapsR[m])) + (ringR256[(rm + 1)] * tapsR[(m + 1)])) + (ringR256[(rm + 2)] * tapsR[(m + 2)])) + (ringR256[(rm + 3)] * tapsR[(m + 3)])) + (ringR256[(rm + 4)] * tapsR[(m + 4)])) + (ringR256[(rm + 5)] * tapsR[(m + 5)])) + (ringR256[(rm + 6)] * tapsR[(m + 6)])) + (ringR256[(rm + 7)] * tapsR[(m + 7)]));
              }
              yR = cleanZero(Math.trunc((accR) / 10752));
            }
            return [yL, yR, p];
          }
          function createRigState(frameIn) {
            /* @dqf:L560 [= MESH] */
            return { "preLpL": 0, "preLpR": 0, "gsLpL": 0, "gsLpR": 0, "bPlusQ16": 65536, "bPlusQ10": 1024, "midSvfL": { "bp": 0, "lp": 0, "hp": 0 }, "midSvfR": { "bp": 0, "lp": 0, "hp": 0 }, "env10": 0, "gridBias10": 0, "prevInL": 0, "prevInR": 0, "prevY0L": 0, "prevY1L": 0, "prevY0R": 0, "prevY1R": 0, "dcAccL": 0, "dcAccR": 0, "muffLpL": 0, "muffHpLpL": 0, "muffLpR": 0, "muffHpLpR": 0, "thBpL": 0, "thLpL": 0, "thBpR": 0, "thLpR": 0, "prBpL": 0, "prLpL": 0, "prBpR": 0, "prLpR": 0, "cone1L": 0, "cone2L": 0, "cone3L": 0, "cone4L": 0, "cone1R": 0, "cone2R": 0, "cone3R": 0, "cone4R": 0, "cabRingL": new Int32Array(256), "cabRingR": new Int32Array(256), "cabPtr": 0 };
          }
          function stepStereoQ10(stRig, inL, inR, cfgIn) {
            /* @dqf:L580 [= MESH] */
            var cfg = (cfgIn || { "topology": 2, "driveIdx": 5, "midFocus": 2, "cabBody": 3, "sustainComp": 2 });
            if ((cfg.topology === 0)) {
              return [cleanZero(cleanZero(Math.trunc(inL))), cleanZero(cleanZero(Math.trunc(inR)))];
            }
            var dspOps = dspPort.ops;
            var xL = cleanZero(Math.trunc((inL || 0)));
            var xR = cleanZero(Math.trunc((inR || 0)));
            var isMuffWall = (cfg.topology === 4);
            var isGrungeRat = (cfg.topology === 5);
            var preDiv = (isGrungeRat ? 32 : 64);
            stRig.preLpL = (stRig.preLpL + floorDivPow2V3((xL - stRig.preLpL), preDiv));
            stRig.preLpR = (stRig.preLpR + floorDivPow2V3((xR - stRig.preLpR), preDiv));
            var tightCut = (isGrungeRat ? 740 : (isMuffWall ? 340 : ((cfg.midFocus >= 2) ? 430 : 280)));
            var fL = (xL - floorDivPow2V3((stRig.preLpL * tightCut), 1024));
            var fR = (xR - floorDivPow2V3((stRig.preLpR * tightCut), 1024));
            if (((cfg.midFocus > 0) && (!isMuffWall))) {
              var mfQ10 = (isGrungeRat ? (96 + (cfg.midFocus * 22)) : DIST_MID_FQ10_4[cfg.midFocus]);
              var mfDampQ10 = (isGrungeRat ? 640 : 780);
              dspOps.stepSvfQ10(fL, stRig.midSvfL, mfQ10, mfDampQ10);
              dspOps.stepSvfQ10(fR, stRig.midSvfR, (mfQ10 + 6), mfDampQ10);
              var mBoost = ((isGrungeRat ? 175 : 85) + (cfg.midFocus * 52));
              fL = (fL + floorDivPow2V3((stRig.midSvfL.bp * mBoost), 1024));
              fR = (fR + floorDivPow2V3((stRig.midSvfR.bp * mBoost), 1024));
            }
            var pkIn = Math.max(Math.abs(fL), Math.abs(fR));
            if ((pkIn > stRig.env10)) {
              stRig.env10 = (stRig.env10 + floorDivPow2V3((pkIn - stRig.env10), 16));
            } else {
              stRig.env10 = (stRig.env10 - floorDivPow2V3(stRig.env10, 512));
            }
            var overGrid = Math.max(0, (pkIn - 420));
            if ((overGrid > stRig.gridBias10)) {
              stRig.gridBias10 = (stRig.gridBias10 + floorDivPow2V3((overGrid - stRig.gridBias10), 8));
            } else {
              if ((stRig.gridBias10 > 0)) {
                stRig.gridBias10 = (stRig.gridBias10 - floorDivPow2V3((stRig.gridBias10 + 1023), 1024));
              }
            }
            if (((cfg.sustainComp > 0) && (pkIn > 8))) {
              var compScale = ((cfg.driveIdx >= 5) ? 115 : 105);
              var liftQ10 = (1024 + cleanZero(Math.trunc((((cfg.sustainComp * compScale) * (1024 - Math.min(960, stRig.env10)))) / 1024)));
              fL = cleanZero(Math.trunc(((fL * liftQ10)) / 1024));
              fR = cleanZero(Math.trunc(((fR * liftQ10)) / 1024));
            }
            var gL = (fL + floorDivPow2V3((fL - stRig.preLpL), 8));
            var gR = (fR + floorDivPow2V3((fR - stRig.preLpR), 8));
            var negBias = (-floorDivPow2V3((stRig.gridBias10 * 310), 1024));
            var drvQ10 = (DIST_DRIVE_GEARS_8[cfg.driveIdx] || 2700);
            var m0L = floorShr1((stRig.prevInL + gL));
            var m1L = gL;
            var m0R = floorShr1((stRig.prevInR + gR));
            var m1R = gR;
            stRig.prevInL = gL;
            stRig.prevInR = gR;
            var y0L = stepOversampledTubeSampleQ10(m0L, false, stRig, cfg.topology, drvQ10, negBias);
            var y1L = stepOversampledTubeSampleQ10(m1L, false, stRig, cfg.topology, drvQ10, negBias);
            var y0R = stepOversampledTubeSampleQ10(m0R, true, stRig, cfg.topology, drvQ10, negBias);
            var y1R = stepOversampledTubeSampleQ10(m1R, true, stRig, cfg.topology, drvQ10, negBias);
            var decL = cleanZero(Math.trunc((((((5858 * y1L) + (2426 * y0L)) + (1005 * stRig.prevY1L)) + (711 * stRig.prevY0L))) / 10000));
            var decR = cleanZero(Math.trunc((((((5858 * y1R) + (2426 * y0R)) + (1005 * stRig.prevY1R)) + (711 * stRig.prevY0R))) / 10000));
            stRig.prevY0L = y0L;
            stRig.prevY1L = y1L;
            stRig.prevY0R = y0R;
            stRig.prevY1R = y1R;
            var dcL = dspOps.stepDcBlockQ18(decL, stRig.dcAccL);
            var dcR = dspOps.stepDcBlockQ18(decR, stRig.dcAccR);
            stRig.dcAccL = dcL[1];
            stRig.dcAccR = dcR[1];
            var acL = dcL[0];
            var acR = dcR[0];
            if (isMuffWall) {
              acL = stepBigMuffToneStackQ10(acL, stRig, false, cfg.midFocus);
              acR = stepBigMuffToneStackQ10(acR, stRig, true, cfg.midFocus);
            }
            var pwrDraw = Math.max(Math.abs(acL), Math.abs(acR));
            var wantBPlus10 = 1024;
            if (((cfg.sustainComp > 0) && (pwrDraw > 280))) {
              wantBPlus10 = Math.max(714, (1024 - cleanZero(Math.trunc((((pwrDraw - 280) * (102 * cfg.sustainComp))) / 1024))));
            }
            var wantBPlus16 = (((wantBPlus10) | 0) << (6));
            if ((wantBPlus16 < stRig.bPlusQ16)) {
              stRig.bPlusQ16 = Math.max(45696, (stRig.bPlusQ16 - Math.max(1, floorDivPow2V3((stRig.bPlusQ16 - wantBPlus16), 512))));
            } else {
              if ((stRig.bPlusQ16 < 65536)) {
                stRig.bPlusQ16 = Math.min(65536, (stRig.bPlusQ16 + Math.max(1, floorDivPow2V3((wantBPlus16 - stRig.bPlusQ16), 2048))));
              }
            }
            stRig.bPlusQ10 = floorDivPow2V3(stRig.bPlusQ16, 64);
            var ppDrive = ((isMuffWall || isGrungeRat) ? (1080 + (cfg.driveIdx * 28)) : (1120 + (cfg.driveIdx * 52)));
            acL = stepPushPullPowerAmpQ10(acL, ppDrive, stRig.bPlusQ10);
            acR = stepPushPullPowerAmpQ10(acR, ppDrive, stRig.bPlusQ10);
            var pwrKnee = Math.max(256, floorDivPow2V3((880 * stRig.bPlusQ10), 1024));
            var pwrPeak = Math.max(Math.abs(acL), Math.abs(acR));
            var nfbRelease10 = Math.min(1024, truncDivV3((pwrPeak * 1024), (pwrKnee + pwrPeak)));
            var thHiL = ((acL - stRig.thLpL) - floorDivPow2V3((420 * stRig.thBpL), 1024));
            stRig.thBpL = (stRig.thBpL + floorDivPow2V3((16 * thHiL), 1024));
            stRig.thLpL = (stRig.thLpL + floorDivPow2V3((16 * stRig.thBpL), 1024));
            var thHiR = ((acR - stRig.thLpR) - floorDivPow2V3((420 * stRig.thBpR), 1024));
            stRig.thBpR = (stRig.thBpR + floorDivPow2V3((16 * thHiR), 1024));
            stRig.thLpR = (stRig.thLpR + floorDivPow2V3((16 * stRig.thBpR), 1024));
            var prFreq = (isGrungeRat ? 210 : 265);
            var prHiL = ((acL - stRig.prLpL) - floorDivPow2V3((660 * stRig.prBpL), 1024));
            stRig.prBpL = (stRig.prBpL + floorDivPow2V3((prFreq * prHiL), 1024));
            stRig.prLpL = (stRig.prLpL + floorDivPow2V3((prFreq * stRig.prBpL), 1024));
            var prHiR = ((acR - stRig.prLpR) - floorDivPow2V3((660 * stRig.prBpR), 1024));
            stRig.prBpR = (stRig.prBpR + floorDivPow2V3((prFreq * prHiR), 1024));
            stRig.prLpR = (stRig.prLpR + floorDivPow2V3((prFreq * stRig.prBpR), 1024));
            var cabCut = ((cfg.cabBody === 0) ? 480 : (isMuffWall ? 425 : 395));
            var useLegacyCabEq = (cfg.cabBody === 0);
            var basePrGain = (useLegacyCabEq ? (isGrungeRat ? 370 : (isMuffWall ? 235 : 225)) : 0);
            var baseThGain = (useLegacyCabEq ? (isMuffWall ? 440 : 365) : (isMuffWall ? 165 : 130));
            var prGain = ((basePrGain > 0) ? (basePrGain + floorDivPow2V3((floorDivPow2V3((basePrGain * nfbRelease10), 1024) * 280), 1024)) : 0);
            var thGainD = (baseThGain + floorDivPow2V3((floorDivPow2V3((baseThGain * nfbRelease10), 1024) * 240), 1024));
            var cabInL = (acL + floorDivPow2V3(((stRig.thBpL * thGainD) + (stRig.prBpL * prGain)), 1024));
            var cabInR = (acR + floorDivPow2V3(((stRig.thBpR * thGainD) + (stRig.prBpR * prGain)), 1024));
            var outL = 0;
            var outR = 0;
            if ((cfg.cabBody >= 1)) {
              var isCleanAlnicoCab = ((cfg.topology === 1) && (cfg.driveIdx <= 2));
              var cabTapsL = (isCleanAlnicoCab ? CAB_FIR128_CLEAN_ALNICO_Q14 : ((cfg.cabBody === 1) ? CAB_FIR128_TIGHT_MODERN_Q14 : ((cfg.cabBody === 2) ? CAB_FIR128_V30_SM57_Q14 : CAB_FIR128_GREENBACK_R121_Q14)));
              var midCabIn = floorShr1((cabInL + cabInR));
              var sideCabIn = floorShr1((cabInL - cabInR));
              var firCab = convolveCabFir128Stereo(midCabIn, midCabIn, stRig.cabRingL, stRig.cabRingR, stRig.cabPtr, cabTapsL, cabTapsL);
              stRig.cabPtr = firCab[2];
              stRig.cone1R = (stRig.cone1R + floorDivPow2V3(((sideCabIn - stRig.cone1R) * 410), 1024));
              stRig.cone2R = (stRig.cone2R + floorDivPow2V3(((stRig.cone1R - stRig.cone2R) * 370), 1024));
              var sideCabOut = floorDivPow2V3((stRig.cone2R * 940), 1024);
              var postTrimFir = ((isMuffWall || isGrungeRat) ? (isMuffWall ? 910 : 890) : 960);
              outL = cleanZero(Math.trunc((((firCab[0] + sideCabOut) * postTrimFir)) / 1024));
              outR = cleanZero(Math.trunc((((firCab[0] - sideCabOut) * postTrimFir)) / 1024));
            } else {
              stRig.cone1L = (stRig.cone1L + floorDivPow2V3(((cabInL - stRig.cone1L) * cabCut), 1024));
              stRig.cone2L = (stRig.cone2L + floorDivPow2V3(((stRig.cone1L - stRig.cone2L) * cabCut), 1024));
              stRig.cone1R = (stRig.cone1R + floorDivPow2V3(((cabInR - stRig.cone1R) * cabCut), 1024));
              stRig.cone2R = (stRig.cone2R + floorDivPow2V3(((stRig.cone1R - stRig.cone2R) * cabCut), 1024));
              stRig.cone3L = (stRig.cone3L + floorDivPow2V3(((stRig.cone2L - stRig.cone3L) * 490), 1024));
              stRig.cone3R = (stRig.cone3R + floorDivPow2V3(((stRig.cone2R - stRig.cone3R) * 490), 1024));
              outL = stRig.cone3L;
              outR = stRig.cone3R;
            }
            var outTrim = (DIST_OUT_TRIM_8[cfg.driveIdx] || 760);
            var scL = cleanZero(Math.trunc(((outL * outTrim)) / 1024));
            var scR = cleanZero(Math.trunc(((outR * outTrim)) / 1024));
            var ceilL = ((Math.abs(scL) > 960) ? truncDivV3((scL * 1140), (300 + Math.abs(scL))) : scL);
            var ceilR = ((Math.abs(scR) > 960) ? truncDivV3((scR * 1140), (300 + Math.abs(scR))) : scR);
            return [cleanZero(clampIntV3(ceilL, (-1150), 1150)), cleanZero(clampIntV3(ceilR, (-1150), 1150))];
          }
          function getPresetById(id) {
            /* @dqf:L741 [= MESH] */
            for (var i = 0; i < DISTORTION_PRESETS_6.length; i++) {
              if ((DISTORTION_PRESETS_6[i].id === id)) {
                return DISTORTION_PRESETS_6[i];
              }
            }
            return DISTORTION_PRESETS_6[0];
          }
          function verifyCompiledBrick() {
            var count = 0;
            for (var t = 0; t <= 7; t++) {
              for (var d = 0; d < 8; d++) {
                for (var m = 0; m < 4; m++) {
                  for (var c = 0; c < 4; c++) {
                    for (var s = 0; s < 4; s++) {
                      var code = encodeDist13({ "topology": t, "driveIdx": d, "midFocus": m, "cabBody": c, "sustainComp": s });
                      var dec = decodeDist13(code);
                      if (!(((((((dec.code === code) && (dec.topology === t)) && (dec.driveIdx === d)) && (dec.midFocus === m)) && (dec.cabBody === c)) && (dec.sustainComp === s)))) return false;
                      count = (count + 1);
                    }
                  }
                }
              }
            }
            if (!((count === 4096))) return false;
            var patch = packPatchHex(DISTORTION_PRESETS_6[0]);
            var raw = new Uint8Array(4);
            for (var bi = 0; bi < 4; bi++) {
              raw[bi] = (parseInt(patch.slice((3 + (bi * 2)), (5 + (bi * 2))), 16) & 255);
            }
            for (var bit = 0; bit < 32; bit++) {
              var mut = Uint8Array.from(raw);
              var bIdx = (((bit) >>> 0) >>> (3));
              mut[bIdx] = (mut[bIdx] ^ (((1) | 0) << ((7 - (bit & 7)))));
              var corrupt = (((("DX1" + byteToHex2Dx(mut[0])) + byteToHex2Dx(mut[1])) + byteToHex2Dx(mut[2])) + byteToHex2Dx(mut[3]));
              var healed = unpackAndHealPatchHex(corrupt);
              if (!(((healed.healedBit === bit) && (healed.hex === patch)))) return false;
            }
            for (var tp = 1; tp <= 7; tp++) {
              var gearChecks = [1, 5, 7];
              for (var gi = 0; gi < gearChecks.length; gi++) {
                var rig = createRigState();
                var cfgT = { "topology": tp, "driveIdx": gearChecks[gi], "midFocus": 2, "cabBody": 3, "sustainComp": 2 };
                var zPair = stepStereoQ10(rig, 0, 0, cfgT);
                if (!(((((zPair[0] === 0) && (zPair[1] === 0)) && (rig.gridBias10 === 0)) && (rig.bPlusQ10 === 1024)))) return false;
                for (var n = 0; n < 256; n++) {
                  var ex = (((n & 15) < 8) ? 720 : (-720));
                  var outP = stepStereoQ10(rig, ex, (-ex), cfgT);
                  if (!(((Math.abs(outP[0]) <= 1800) && (Math.abs(outP[1]) <= 1800)))) return false;
                }
                if ((gearChecks[gi] >= 5)) {
                  if (!(((rig.gridBias10 > 0) && (rig.bPlusQ10 < 1024)))) return false;
                  var saggedRail = rig.bPlusQ10;
                  for (var bl = 0; bl < 3072; bl++) {
                    stepStereoQ10(rig, 0, 0, cfgT);
                  }
                  if (!(((rig.gridBias10 === 0) && (rig.bPlusQ10 > saggedRail)))) return false;
                }
              }
            }
            if (!((shapeS38MirrorFoldQ10(0, 4300) === 0))) return false;
            var fPeak = shapeS38MirrorFoldQ10(275, 4300);
            var fFolded = shapeS38MirrorFoldQ10(410, 4300);
            if (!(((((fPeak > 1100) && (fFolded >= 580)) && (fFolded < 650)) && (fFolded < fPeak)))) return false;
            if (!((shapeS38MirrorFoldQ10((-410), 4300) === (-fFolded)))) return false;
            if (!(((shapeS49RhoShellCrushQ10(0, 2048) === 0) && (shapeS49RhoShellCrushQ10(2, 2048) === 0)))) return false;
            var shEven = shapeS49RhoShellCrushQ10(132, 2048);
            var shEven2 = shapeS49RhoShellCrushQ10(168, 2048);
            var shOdd = shapeS49RhoShellCrushQ10(200, 2048);
            if (!((((shEven === 256) && (shEven2 === 256)) && (shOdd === 362)))) return false;
            if (!((shapeColdClipper39kQ10(0) === 0))) return false;
            if (!((Math.abs((shapeColdClipper39kQ10(16) + shapeColdClipper39kQ10((-16)))) <= 1))) return false;
            if (!((shapeColdClipper39kQ10(1600) > (Math.abs(shapeColdClipper39kQ10((-1600))) + 200)))) return false;
            if (!(((CAB_FIR128_TIGHT_MODERN_Q14.length === 128) && (CAB_FIR128_V30_SM57_Q14.length === 128)))) return false;
            var nyqV30 = 0;
            for (var nk = 0; nk < 128; nk++) {
              nyqV30 = (nyqV30 + (((nk & 1) === 0) ? CAB_FIR128_V30_SM57_Q14[nk] : (-CAB_FIR128_V30_SM57_Q14[nk])));
            }
            if (!((Math.abs(nyqV30) <= 256))) return false;
            var badCode = false;
            try {
              encodeDist13(8192);
            } catch (e1) {
              badCode = (e1 instanceof RangeError);
            }
            if (!(badCode)) return false;
            var badNegZ = false;
            try {
              decodeDxPrimary((-1 * 0));
            } catch (e2) {
              badNegZ = (e2 instanceof RangeError);
            }
            if (!(badNegZ)) return false;
            var badHex = false;
            try {
              unpackAndHealPatchHex("ZZ900000000");
            } catch (e3) {
              badHex = (e3 instanceof RangeError);
            }
            if (!(badHex)) return false;
            return true;
          }
          var _opsObj = {
            DIST_WG_DAMP_4: DIST_WG_DAMP_4,
            DISTORTION_PRESETS_6: DISTORTION_PRESETS_6,
            CAB_FIR128_TIGHT_MODERN_Q14: CAB_FIR128_TIGHT_MODERN_Q14,
            CAB_FIR128_V30_SM57_Q14: CAB_FIR128_V30_SM57_Q14,
            CAB_FIR128_GREENBACK_R121_Q14: CAB_FIR128_GREENBACK_R121_Q14,
            CAB_FIR128_CLEAN_ALNICO_Q14: CAB_FIR128_CLEAN_ALNICO_Q14,
            shapeOpAmpMuff3StageQ10: shapeOpAmpMuff3StageQ10,
            shapeSeattleGrungeAsymQ10: shapeSeattleGrungeAsymQ10,
            shapeS38MirrorFoldQ10: shapeS38MirrorFoldQ10,
            shapeS49RhoShellCrushQ10: shapeS49RhoShellCrushQ10,
            stepBigMuffToneStackQ10: stepBigMuffToneStackQ10,
            shapeWarmTriodeV1Q10: shapeWarmTriodeV1Q10,
            shapeColdClipper39kQ10: shapeColdClipper39kQ10,
            stepPushPullPowerAmpQ10: stepPushPullPowerAmpQ10,
            encodeDist13: encodeDist13,
            decodeDist13: decodeDist13,
            packPatchHex: packPatchHex,
            unpackAndHealPatchHex: unpackAndHealPatchHex,
            shapeNonlinearQ10: shapeNonlinearQ10,
            convolveCabFir128Stereo: convolveCabFir128Stereo,
            createRigState: createRigState,
            stepStereoQ10: stepStereoQ10,
            getPresetById: getPresetById
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            encode: encodeDist13,
            decode: decodeDxPrimary,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_music_distortion);
    })();

    return DQF;
  }

  install_music_distortion._dqfInstallId = "install_music_distortion";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_music_distortion);
  }
  if (root && root.DQF) {
    root.DQF.install_music_distortion = install_music_distortion;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_music_distortion: install_music_distortion };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
