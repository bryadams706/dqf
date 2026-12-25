/* ============================================================================
 * @dqf/fermat-ecc48 (src/fermat_ecc48.js) — Lightweight 48-Bit Hardware FermatECC16 & Q64 Canvas Geometry
 * Unifies the 48-bit {tag16, hdr8, a12, b12} Fermat-65537 syndrome frame codec
 * across AN-01, AN-02, benchmarks/z2_physics_sandbox/z2_reversible_physics.py,
 * and rtl/z2_datapath_ip.v, paired with a zero-DOM Q64 256-step canvas polygon
 * renderer (polyRing256 / polyDot) so AN-02 avoids inlining 241 KB ui_studio.js.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0, Closures == 0.
 * ============================================================================ */
(function initDqfFermatEcc48Module(root) {
  "use strict";

  function install_fermat_ecc48(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }

    // Canonical 65-entry Quarter-Wave Q10 Sine Table (0..64 -> 0..1024; 0-LSB identical to HELIX_SIN_Q64 across all bricks)
    var HELIX_SIN_QUAD65 = new Int32Array([
         0,   25,   50,   75,  100,  125,  150,  175,
       200,  224,  249,  273,  297,  321,  345,  369,
       392,  415,  438,  460,  483,  505,  526,  548,
       569,  590,  610,  630,  650,  669,  688,  706,
       724,  742,  759,  775,  792,  807,  822,  837,
       851,  865,  878,  891,  903,  915,  926,  936,
       946,  955,  964,  972,  980,  987,  993,  999,
      1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024
    ]);

    function sin256(stepIn) {
      var s = ((Math.trunc(stepIn || 0) % 256) + 256) % 256;
      var q = s >>> 6;
      var r = s & 63;
      if (q === 0) return HELIX_SIN_QUAD65[r];
      if (q === 1) return HELIX_SIN_QUAD65[64 - r];
      if (q === 2) return cleanZero(-HELIX_SIN_QUAD65[r]);
      return cleanZero(-HELIX_SIN_QUAD65[64 - r]);
    }

    function cos256(stepIn) {
      return sin256((Math.trunc(stepIn || 0) + 64) & 255);
    }

    function polyRing256(ctx, cx, cy, rad, segments) {
      var segs = Math.max(8, Math.trunc(segments || 16));
      var step = Math.max(1, Math.trunc(256 / segs));
      ctx.beginPath();
      for (var i = 0; i <= segs; i++) {
        var ang = i * step;
        var px = cx + Math.trunc((rad * cos256(ang)) / 1024);
        var py = cy + Math.trunc((rad * sin256(ang)) / 1024);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    function polyDot(ctx, cx, cy, rad, fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      for (var i = 0; i < 12; i++) {
        var ang = Math.trunc((i * 256) / 12);
        var px = cx + Math.trunc((rad * cos256(ang)) / 1024);
        var py = cy + Math.trunc((rad * sin256(ang)) / 1024);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }

    // 48-Bit {tag16, hdr8, a12, b12} FermatECC16 Hardware Frame Tables (bit-exact parity with rtl/z2_datapath_ip.v)
    var ECC_COLS = new Uint16Array(32);
    var SYN_TO_BIT = Object.create(null);
    (function buildFermatTables48() {
      var g = 1;
      for (var i = 0; i < 32; i++) {
        g = (g * 3) % 65537;
        var col = (g ^ ((g * 257) >>> 8) ^ (40235 >>> (i & 7))) & 65535;
        var pc = 0;
        for (var k = 0; k < 16; k++) pc += (col >>> k) & 1;
        if (pc < 5) col ^= 29155;
        ECC_COLS[i] = col;
      }
      for (var tb = 0; tb < 16; tb++) SYN_TO_BIT[1 << (15 - tb)] = tb;
      for (var pb = 0; pb < 32; pb++) SYN_TO_BIT[ECC_COLS[31 - pb]] = 16 + pb;
    })();

    function computeFermatTag16(b2, b3, b4, b5) {
      var w = (((b2 & 255) << 24) | ((b3 & 255) << 16) | ((b4 & 255) << 8) | (b5 & 255)) >>> 0;
      var s = 0;
      for (var i = 0; i < 32; i++) {
        if ((w >>> i) & 1) s ^= ECC_COLS[i];
      }
      return s & 65535;
    }

    function packEcc48(hdrIn, aIn, bIn) {
      var hdr = Math.trunc(hdrIn === undefined ? 68 : hdrIn) & 255;
      var a = Math.max(-2048, Math.min(2047, Math.trunc(aIn || 0)));
      var b = Math.max(-2048, Math.min(2047, Math.trunc(bIn || 0)));
      var ua = a & 4095;
      var ub = b & 4095;
      var b2 = hdr;
      var b3 = (ua >>> 4) & 255;
      var b4 = ((ua & 15) << 4) | ((ub >>> 8) & 15);
      var b5 = ub & 255;
      var tag = computeFermatTag16(b2, b3, b4, b5);
      return new Uint8Array([(tag >>> 8) & 255, tag & 255, b2, b3, b4, b5]);
    }

    function unpackPayload48(f6) {
      if (!f6 || f6.length < 6) {
        throw new RangeError("wire.fermat_ecc48: expected 6-byte frame.");
      }
      var ua = ((f6[3] & 255) << 4) | ((f6[4] & 255) >>> 4);
      var ub = ((f6[4] & 15) << 8) | (f6[5] & 255);
      return {
        hdr: f6[2] & 255,
        a: cleanZero((ua & 2048) ? (ua - 4096) : ua),
        b: cleanZero((ub & 2048) ? (ub - 4096) : ub)
      };
    }

    function healEcc48(raw6) {
      if (!raw6 || raw6.length < 6) {
        return {
          ok: false,
          clean: false,
          healed: false,
          bitIndex: -1,
          healedBit: -1,
          syndrome: 0,
          repaired: new Uint8Array(6),
          frame: new Uint8Array(6),
          decoded: null
        };
      }
      var rxTag = ((raw6[0] & 255) << 8) | (raw6[1] & 255);
      var calcTag = computeFermatTag16(raw6[2], raw6[3], raw6[4], raw6[5]);
      var syn = (rxTag ^ calcTag) & 65535;
      if (syn === 0) {
        var cleanCopy = new Uint8Array(raw6);
        var decClean = unpackPayload48(cleanCopy);
        return {
          ok: true,
          clean: true,
          healed: false,
          bitIndex: -1,
          healedBit: -1,
          syndrome: 0,
          repaired: cleanCopy,
          frame: cleanCopy,
          decoded: decClean,
          hdr: decClean.hdr,
          a: decClean.a,
          b: decClean.b
        };
      }
      var bitIdx = SYN_TO_BIT[syn] !== undefined ? SYN_TO_BIT[syn] : -1;
      if (bitIdx < 0) {
        var badCopy = new Uint8Array(raw6);
        var decRaw = unpackPayload48(badCopy);
        return {
          ok: false,
          clean: false,
          healed: false,
          bitIndex: -1,
          healedBit: -1,
          syndrome: syn,
          repaired: badCopy,
          frame: badCopy,
          decoded: null,
          hdr: decRaw.hdr,
          a: decRaw.a,
          b: decRaw.b
        };
      }
      var out = new Uint8Array(raw6);
      out[bitIdx >>> 3] ^= (1 << (7 - (bitIdx & 7)));
      var decHealed = unpackPayload48(out);
      return {
        ok: true,
        clean: false,
        healed: true,
        bitIndex: bitIdx,
        healedBit: bitIdx,
        syndrome: syn,
        repaired: out,
        frame: out,
        decoded: decHealed,
        hdr: decHealed.hdr,
        a: decHealed.a,
        b: decHealed.b
      };
    }

    function sweepAll48Bits(aIn, bIn, optHdr) {
      var hdr = optHdr === undefined ? 68 : (Math.trunc(optHdr) & 255);
      var clean = packEcc48(hdr, aIn, bIn);
      var exp = unpackPayload48(clean);
      var healed = 0;
      for (var bit = 0; bit < 48; bit++) {
        var bad = new Uint8Array(clean);
        bad[bit >>> 3] ^= (1 << (7 - (bit & 7)));
        var res = healEcc48(bad);
        if (res.ok && !res.clean && res.bitIndex === bit && res.decoded.hdr === exp.hdr && res.decoded.a === exp.a && res.decoded.b === exp.b) {
          healed++;
        }
      }
      return { total: 48, healed: healed, pass: healed === 48 };
    }

    function encodeEcc48Spec(specIn) {
      var s = specIn || {};
      var hdr = s.hdr === undefined ? 68 : s.hdr;
      return packEcc48(hdr, s.a || 0, s.b || 0);
    }

    function decodeEcc48Bytes(raw6) {
      var h = healEcc48(raw6);
      if (!h.ok || !h.decoded) {
        throw new Error("wire.fermat_ecc48.decode: unrecoverable >1-bit fault.");
      }
      return h.decoded;
    }

    DQF.defineBrick({
      id: "wire.fermat_ecc48",
      requires: [],
      doc: {
        summary: "Single-cycle 48-bit {tag16, hdr8, a12, b12} Fermat-65537 syndrome hardware wire codec (48/48 1-bit repair parity with rtl/z2_datapath_ip.v).",
        in: "{ hdr, a, b } signed 12-bit register spec (-2048..2047)",
        out: "6-byte (48-bit) Uint8Array hardware frame with 48/48 single-bit XOR syndrome recovery",
        rosettaRef: ["KERNEL", "L04", "S23", "S35"],
        guards: [
          "Maintain bit-exact column generator parity (g = (g * 3) % 65537, popcount < 5 ^ 29155) with rtl/z2_datapath_ip.v and z2_reversible_physics.py (CLASS-34)."
        ]
      },
      datum: function () { return { hdr: 68, a: 0, b: 0 }; },
      create: function () {
        return {
          encode: encodeEcc48Spec,
          decode: decodeEcc48Bytes,
          ops: {
            ECC_COLS: ECC_COLS,
            computeFermatTag16: computeFermatTag16,
            packEcc48: packEcc48,
            packFrame48: packEcc48,
            unpackPayload48: unpackPayload48,
            healEcc48: healEcc48,
            healFrame48: healEcc48,
            sweepAll48Bits: sweepAll48Bits
          },
          verify: function () {
            var pairs = [[15, 8], [512, -256], [-2048, 2047], [0, 0]];
            for (var i = 0; i < pairs.length; i++) {
              var sw = sweepAll48Bits(pairs[i][0], pairs[i][1], 68);
              if (!sw.pass || sw.healed !== 48) return false;
            }
            return true;
          }
        };
      }
    }, install_fermat_ecc48);

    DQF.defineBrick({
      id: "dqf.q64_canvas",
      requires: [],
      doc: {
        summary: "Zero-DOM 256-step HELIX_SIN_Q64 quarter-wave rotor & 2D canvas polygon ring/dot primitive brick.",
        in: "discrete angle tick 0..255",
        out: "+90 deg stepped discrete angle ((ang + 64) & 255) & scale-1024 integer canvas geometry",
        rosettaRef: ["KERNEL", "L01", "S25"],
        guards: [
          "Keep HELIX_SIN_QUAD65 0-LSB identical across all bricks and free of DOM/window dependencies so AN-02 compiles without 241 KB ui_studio.js."
        ]
      },
      datum: function () { return 0; },
      create: function () {
        return {
          stepFwd: function (ang) { return ((Math.trunc(ang || 0) + 64) & 255); },
          stepRev: function (ang) { return ((Math.trunc(ang || 0) - 64) & 255); },
          ops: {
            HELIX_SIN_Q64: HELIX_SIN_QUAD65,
            sin256: sin256,
            cos256: cos256,
            polyRing256: polyRing256,
            polyDot: polyDot
          },
          verify: function () {
            if (sin256(0) !== 0 || sin256(64) !== 1024 || sin256(128) !== 0 || sin256(192) !== -1024) return false;
            if (cos256(0) !== 1024 || cos256(64) !== 0 || cos256(128) !== -1024) return false;
            var moves = 0, lines = 0, stroked = 0, filled = 0;
            var mockCtx = {
              fillStyle: "",
              beginPath: function () {},
              moveTo: function () { moves++; },
              lineTo: function () { lines++; },
              closePath: function () {},
              stroke: function () { stroked++; },
              fill: function () { filled++; }
            };
            polyRing256(mockCtx, 100, 100, 12, 16);
            polyDot(mockCtx, 100, 100, 8, "#22d3ee");
            return moves === 2 && lines === (16 + 11) && stroked === 1 && filled === 1;
          }
        };
      }
    }, install_fermat_ecc48);

    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_fermat_ecc48);
  }
  if (root.DQF) root.DQF.install_fermat_ecc48 = install_fermat_ecc48;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_fermat_ecc48: install_fermat_ecc48 };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
