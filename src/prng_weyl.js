/* ============================================================================
 * @dqf/prng-weyl (src/prng_weyl.js) — Brick 1B
 * Bijective 32-Bit GF(2) Xorshift Stepper (stepFwd / stepRev), S17 Silver-Ratio
 * Weyl-2378 & 239-Letter Ammann-Beenker Quasicrystal Sequencer, Zero-Repeat
 * Coprime Deck Picker (pickDisjoint), and Opt-In WebCrypto U32 Seed Helper.
 * Zero-Closure Factory (Worker-safe).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfPrngWeylModule(root) {
  "use strict";

  function install_prng_weyl(DQF) {
    var DEFAULT_SEED_U32 = 2654435769; // 0x9E3779B9 (Golden/Weyl odd 32-bit constant, gcd(2^32) == 1)
    var MIX_M1 = 2146121005;           // 0x7FEB352D (Prospector low-bias odd 32-bit multiplier 1)
    var MIX_M2 = 2221713035;           // 0x846CA68B (Prospector low-bias odd 32-bit multiplier 2)
    var WEYL_MOD = 2378;               // Pell denominator P_7 * 2 == 2378
    var WEYL_STEP = 985;               // Pell denominator P_6 == 985 (gcd(985, 2378) == 1)
    var WEYL_OFFSET = 408;             // Pell denominator P_5 == 408
    var COPRIME_STRIDES = [17, 7, 11, 13, 19, 23, 29, 31, 1];

    function invOdd32(mOdd) {
      var m = (mOdd | 1) >>> 0;
      var inv = m;
      for (var i = 0; i < 4; i++) {
        inv = Math.imul(inv, (2 - Math.imul(m, inv)) | 0) >>> 0;
      }
      return inv >>> 0;
    }

    var INV_MIX_M1 = invOdd32(MIX_M1);
    var INV_MIX_M2 = invOdd32(MIX_M2);

    // Bijective non-linear 32-bit output scrambler (~16/32-bit avalanche across all 2^32 states)
    function mixU32(u32In) {
      var x = (u32In >>> 0);
      x = (x ^ (x >>> 16)) >>> 0;
      x = Math.imul(x, MIX_M1) >>> 0;
      x = (x ^ (x >>> 15)) >>> 0;
      x = Math.imul(x, MIX_M2) >>> 0;
      x = (x ^ (x >>> 16)) >>> 0;
      return x >>> 0;
    }

    // Exact mod-2^32 algebraic inverse of mixU32: unmixU32(mixU32(x)) === x for all uint32
    function unmixU32(u32In) {
      var y = (u32In >>> 0);
      y = (y ^ (y >>> 16)) >>> 0;
      y = Math.imul(y, INV_MIX_M2) >>> 0;
      y = (y ^ (y >>> 15) ^ (y >>> 30)) >>> 0;
      y = Math.imul(y, INV_MIX_M1) >>> 0;
      y = (y ^ (y >>> 16)) >>> 0;
      return y >>> 0;
    }

    // Full-2^32 period Weyl counter duplex (bijective across ALL uint32 including 0 / #@(0,0), zero fixed points)
    function stepWeylFwd(stateU32) {
      return ((stateU32 >>> 0) + DEFAULT_SEED_U32) >>> 0;
    }

    function stepWeylRev(stateU32) {
      return ((stateU32 >>> 0) - DEFAULT_SEED_U32) >>> 0;
    }

    // O(1) random-access jump forward/backward by arbitrary integer deltaSteps
    function seekWeyl(seedU32, deltaSteps) {
      return ((seedU32 >>> 0) + Math.imul(Math.trunc(deltaSteps || 0), DEFAULT_SEED_U32)) >>> 0;
    }

    function drawMixed(stateU32) {
      var nxt = stepWeylFwd(stateU32);
      return { state: nxt, value: mixU32(nxt) };
    }

    function cleanZero(x) { return x === 0 ? 0 : x; }

    function gcdInt(aIn, bIn) {
      var a = Math.abs(Math.trunc(aIn));
      var b = Math.abs(Math.trunc(bIn));
      while (b !== 0) {
        var t = a % b;
        a = b;
        b = t;
      }
      return a;
    }

    // Build Ammann-Beenker substitution word: (L -> LSL, S -> L)^iters from [1] (L)
    // Exact half-companion Pell lengths: 1 -> 3 -> 7 -> 17 -> 41 -> 99 -> 239 (S17)
    function buildAmmannWord(itersIn) {
      var iters = Math.max(0, Math.min(8, Math.trunc(itersIn)));
      var word = [1];
      for (var iter = 0; iter < iters; iter++) {
        var next = [];
        for (var i = 0; i < word.length; i++) {
          if (word[i] === 1) {
            next.push(1, 0, 1);
          } else {
            next.push(1);
          }
        }
        word = next;
      }
      return new Uint8Array(word);
    }

    var AMMANN_239 = buildAmmannWord(6);

    // Bijective 32-bit Xorshift (13, 17, 5) over non-zero u32 in [1 .. 2^32 - 1]
    function stepFwd(u32In) {
      var x = (u32In >>> 0);
      if (x === 0) x = DEFAULT_SEED_U32;
      x = (x ^ (x << 13)) >>> 0;
      x = (x ^ (x >>> 17)) >>> 0;
      x = (x ^ (x << 5)) >>> 0;
      return x >>> 0;
    }

    // Exact GF(2) inverse of stepFwd across all 4,294,967,295 non-zero 32-bit states:
    //   (I + L^5)^-1  == (I + L^5)(I + L^10)(I + L^20) mod L^32
    //   (I + R^17)^-1 == (I + R^17)                    mod R^32
    //   (I + L^13)^-1 == (I + L^13)(I + L^26)          mod L^32
    function stepRev(u32In) {
      var x = (u32In >>> 0);
      if (x === 0) x = stepFwd(DEFAULT_SEED_U32);
      x = (x ^ (x << 5)) >>> 0;
      x = (x ^ (x << 10)) >>> 0;
      x = (x ^ (x << 20)) >>> 0;

      x = (x ^ (x >>> 17)) >>> 0;

      x = (x ^ (x << 13)) >>> 0;
      x = (x ^ (x << 26)) >>> 0;
      return x >>> 0;
    }

    // S17 Silver-Ratio Weyl-2378 Low-Discrepancy Sequence (returns 0..2377)
    function weyl2378(seed16, stepIdx) {
      var s = ((Math.trunc(seed16 || 0) % WEYL_MOD) + WEYL_MOD) % WEYL_MOD;
      var k = ((Math.trunc(stepIdx || 0) % WEYL_MOD) + WEYL_MOD) % WEYL_MOD;
      var res = (s + Math.imul(k, WEYL_STEP) + WEYL_OFFSET) % WEYL_MOD;
      return cleanZero(res < 0 ? res + WEYL_MOD : res);
    }

    // S17 239-Letter Ammann-Beenker Quasicrystal Bit (0 = S, 1 = L)
    function ammannStep(k) {
      var idx = ((Math.trunc(k || 0) % 239) + 239) % 239;
      return AMMANN_239[idx];
    }

    // Zero-Repeat Coprime Deck Picker: full permutation of 0..bankLen-1 across bankLen consecutive steps
    function pickDisjoint(seed16, stepIdx, bankLen) {
      var n = Math.trunc(bankLen || 0);
      if (n <= 1) return 0;
      var stride = 1;
      for (var i = 0; i < COPRIME_STRIDES.length; i++) {
        var cand = COPRIME_STRIDES[i];
        if (gcdInt(cand, n) === 1) {
          stride = cand;
          break;
        }
      }
      var offset = (seed16 >>> 0) % n;
      var stepMod = ((Math.trunc(stepIdx || 0) % n) + n) % n;
      return cleanZero((offset + Math.imul(stepMod, stride)) % n);
    }

    function pickItem(arr, seed16, stepIdx) {
      if (!Array.isArray(arr) || arr.length === 0) return undefined;
      return arr[pickDisjoint(seed16, stepIdx, arr.length)];
    }

    // Opt-in hardware entropy for interactive UI fuzz/riddle buttons ONLY (never Math.random, never in codecs)
    function cryptoU32() {
      if (typeof crypto !== "undefined" && crypto && typeof crypto.getRandomValues === "function") {
        var buf = new Uint32Array(1);
        crypto.getRandomValues(buf);
        return (buf[0] >>> 0) || DEFAULT_SEED_U32;
      }
      return DEFAULT_SEED_U32;
    }

    function verifyPrngWeyl() {
      // 1. Verify bit-exact stepRev(stepFwd(x)) === x and stepFwd(stepRev(x)) === x across >= 64 seeds
      var edgeSeeds = [
        1, 2, 3, 7, 17, 257, 65537, 2147483647, 2147483648,
        4294967294, 4294967295, 1513922103, 2654435769, 305419896, 2271560481
      ];
      var cur = 1513922103; // 0x5A3C9E37
      for (var s = 0; s < 64; s++) {
        var x = s < edgeSeeds.length ? (edgeSeeds[s] >>> 0) : cur;
        var fwd = stepFwd(x);
        if (fwd === 0) return false;
        var rev = stepRev(fwd);
        if (rev !== x) return false;
        if (stepFwd(stepRev(x)) !== x) return false;
        cur = fwd;
      }

      // 2. Verify Ammann-Beenker word length == 239 and streak-free quasicrystal balance (0s == 99, 1s == 140)
      if (AMMANN_239.length !== 239) return false;
      var onesCount = 0;
      for (var ai = 0; ai < 239; ai++) {
        var bit = ammannStep(ai);
        if (bit !== 0 && bit !== 1) return false;
        onesCount += bit;
        // In (L->LSL, S->L), two 0s ('SS') can never appear adjacent!
        if (bit === 0 && ai + 1 < 239 && ammannStep(ai + 1) === 0) return false;
      }
      if (onesCount !== 169) return false; // Exact Pell counts: L_6 == 169, S_6 == 70 (169 + 70 == 239; 239^2 - 2*169^2 == -1)

      // 3. Verify Weyl-2378 bounds and full-period coprimality
      var w0 = weyl2378(35192, 0), w1 = weyl2378(35192, 1);
      if (w0 < 0 || w0 >= 2378 || w1 < 0 || w1 >= 2378 || w0 === w1) return false;

      // 4. Verify pickDisjoint produces an exact collision-free permutation of 0..N-1 for N in [2,3,4,5,6,7,8,12]
      var testLengths = [2, 3, 4, 5, 6, 7, 8, 12];
      var testTags = [0, 1, 257, 35192, 65535];
      for (var ti = 0; ti < testLengths.length; ti++) {
        var N = testLengths[ti];
        for (var gi = 0; gi < testTags.length; gi++) {
          var seen = new Uint8Array(N);
          for (var k = 0; k < N; k++) {
            var idx = pickDisjoint(testTags[gi], k, N);
            if (idx < 0 || idx >= N || seen[idx] !== 0) return false;
            seen[idx] = 1;
          }
        }
      }

      // 5. Verify full-2^32 #@(0,0)-safe Weyl duplex, O(1) seekWeyl, and mixU32/unmixU32 bijection
      if ((Math.imul(MIX_M1, INV_MIX_M1) >>> 0) !== 1 || (Math.imul(MIX_M2, INV_MIX_M2) >>> 0) !== 1) return false;
      if (stepWeylFwd(0) === stepWeylFwd(DEFAULT_SEED_U32)) return false;
      var fullEdges = [0, 1, 2, DEFAULT_SEED_U32, 2147483648, 4294967295];
      for (var fe = 0; fe < fullEdges.length; fe++) {
        var v0 = fullEdges[fe] >>> 0;
        if (unmixU32(mixU32(v0)) !== v0 || mixU32(unmixU32(v0)) !== v0) return false;
        if (stepWeylRev(stepWeylFwd(v0)) !== v0 || stepWeylFwd(stepWeylRev(v0)) !== v0) return false;
      }
      var skSeed = 17777;
      var skCur = skSeed;
      for (var sk = 0; sk < 37; sk++) skCur = stepWeylFwd(skCur);
      if (seekWeyl(skSeed, 37) !== skCur || seekWeyl(skCur, -37) !== skSeed) return false;

      // 6. Statistical Avalanche (~16/32 bits), 32-Plane Monobit Balance, & 16-Bucket Chi-Square Check
      var avFlips = 0;
      var avBase = 1513922103;
      for (var av = 0; av < 512; av++) {
        avBase = stepWeylFwd(avBase);
        var yA = mixU32(avBase);
        var yB = mixU32((avBase ^ (1 << (av & 31))) >>> 0);
        var dBits = (yA ^ yB) >>> 0;
        while (dBits !== 0) { dBits = (dBits & (dBits - 1)) >>> 0; avFlips++; }
      }
      // Ideal 50% diffusion over 512 * 32 = 16,384 bit comparisons is ~8,192 (require [7,168 .. 9,216] == 14..18 bits/draw)
      if (avFlips < 7168 || avFlips > 9216) return false;

      var planeOnes = new Int32Array(32);
      var buck16 = new Int32Array(16);
      var stDraw = 0;
      for (var dr = 0; dr < 4096; dr++) {
        stDraw = stepWeylFwd(stDraw);
        var val = mixU32(stDraw);
        buck16[(val >>> 28) & 15]++;
        for (var bp = 0; bp < 32; bp++) {
          if ((val >>> bp) & 1) planeOnes[bp]++;
        }
      }
      for (var bpChk = 0; bpChk < 32; bpChk++) {
        if (planeOnes[bpChk] < 1850 || planeOnes[bpChk] > 2246) return false;
      }
      var chiSqNum = 0;
      for (var bk = 0; bk < 16; bk++) {
        var diffB = buck16[bk] - 256;
        chiSqNum += diffB * diffB;
      }
      if (chiSqNum > 36 * 256) return false;
      return true;
    }

    var prngOps = {
      DEFAULT_SEED_U32: DEFAULT_SEED_U32,
      AMMANN_LEN: 239,
      WEYL_MOD: WEYL_MOD,
      AMMANN_239: AMMANN_239,
      buildAmmannWord: buildAmmannWord,
      mixU32: mixU32,
      unmixU32: unmixU32,
      stepWeylFwd: stepWeylFwd,
      stepWeylRev: stepWeylRev,
      seekWeyl: seekWeyl,
      drawMixed: drawMixed,
      weyl2378: weyl2378,
      ammannStep: ammannStep,
      pickDisjoint: pickDisjoint,
      pickItem: pickItem,
      cryptoU32: cryptoU32
    };

    var prngBrick = DQF.defineBrick({
      id: "dqf.prng_weyl",
      requires: [],
      legacyAlias: "prng",
      doc: {
        summary: "Bijective GF(2) 32-bit xorshift stepper, Fermat-17 Weyl rotor & 239-step AMMANN_239 quasicrystal.",
        in: "uint32 seed state (1..4294967295)",
        out: "next uint32 xorshift32 state (decode / stepRev -> exact predecessor uint32)",
        guards: [
          "Never pass seed 0 into xorshift32 (clamp to DEFAULT_SEED_U32); preserve exact GF(2) matrix inverse in stepRev/decode."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function () {
        return {
          DEFAULT_SEED_U32: DEFAULT_SEED_U32,
          AMMANN_LEN: 239,
          WEYL_MOD: WEYL_MOD,
          AMMANN_239: AMMANN_239,
          buildAmmannWord: buildAmmannWord,
          stepFwd: stepFwd,
          stepRev: stepRev,
          encode: stepFwd,
          decode: stepRev,
          mixU32: mixU32,
          unmixU32: unmixU32,
          stepWeylFwd: stepWeylFwd,
          stepWeylRev: stepWeylRev,
          seekWeyl: seekWeyl,
          drawMixed: drawMixed,
          weyl2378: weyl2378,
          ammannStep: ammannStep,
          pickDisjoint: pickDisjoint,
          pickItem: pickItem,
          cryptoU32: cryptoU32,
          ops: prngOps,
          verify: verifyPrngWeyl
        };
      }
    }, install_prng_weyl);
    return prngBrick && DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_prng_weyl);
  }
  if (root.DQF) root.DQF.install_prng_weyl = install_prng_weyl;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_prng_weyl: install_prng_weyl };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
