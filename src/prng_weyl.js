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
    var M31_MOD = 2147483647;          // Mersenne M31 == 2^31 - 1 == N(65535, 32767) (Rosetta.txt L05)
    var M31_TWO31 = 2147483648;        // 2^31 fold radix for 53-bit-safe *7 mod M31
    var F4_MOD = 65537;                // Fermat F4 == 2^16 + 1 (Rosetta.txt L04 / S35)
    var F4_GEN = 3;                    // Primitive root mod 65537 (ord == 65536)
    var F4_INV = 21846;                // Exact inverse: 3 * 21846 == 65538 === 1 (mod 65537)
    var WHEEL_15015 = 15015;           // Odd primorial wheel 3 * 5 * 7 * 11 * 13 (Rosetta.txt S15 / S27)
    // 8 Split-Prime Z[sqrt(2)] Keystones: [a, b, norm p = a^2 - 2*b^2, root r] (Stage 1 q=41 -> 65 parity)
    var KEYSTONES_8 = [
      [3, 1, 7, 3],
      [5, 2, 17, 11],
      [5, 1, 23, 5],
      [7, 3, 31, 23],
      [7, 2, 41, 65],
      [7, 1, 47, 7],
      [11, 5, 71, 59],
      [9, 2, 73, 41]
    ];
    var VERNIER_STRIDES_8 = [17, 31, 41, 73, 23, 47, 71, 7];
    var optEntropyResolver = null;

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

    // Stateless 8-Keystone Seed-Tree Initializer (order-independent, Worker-safe, 0 global counters)
    function deriveKeystoneSeed(rootSeedU32, keystoneIdxIn, optSlotIdx) {
      var base = (rootSeedU32 === undefined || rootSeedU32 === null)
        ? DEFAULT_SEED_U32
        : (Math.trunc(Number(rootSeedU32) || 0) >>> 0);
      var kIdx = ((Math.trunc(keystoneIdxIn || 0) % 8) + 8) % 8;
      var slot = (Math.trunc(optSlotIdx || 0) >>> 0);
      var ks = KEYSTONES_8[kIdx];
      var ksMix = (
        Math.imul(ks[0] * 257 + ks[3], MIX_M1) ^
        Math.imul(ks[1] * 65537 + ks[2], MIX_M2) ^
        Math.imul((slot + 1) >>> 0, DEFAULT_SEED_U32)
      ) >>> 0;
      var out = mixU32((base + ksMix) >>> 0);
      return out === 0 ? DEFAULT_SEED_U32 : out;
    }

    function hashRoleTag32(roleTag) {
      if (typeof roleTag === "number") {
        return mixU32((Math.trunc(roleTag) >>> 0) ^ 2166136261);
      }
      var s = String(roleTag || "default");
      var h = 2166136261;
      for (var i = 0; i < s.length; i++) {
        h ^= (s.charCodeAt(i) & 65535);
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h >>> 0;
    }

    function deriveSeed32(rootSeedU32, roleTag, optSlotIdx) {
      var roleH = hashRoleTag32(roleTag);
      var kSeed = deriveKeystoneSeed(rootSeedU32, roleH & 7, optSlotIdx || 0);
      var out = mixU32((kSeed ^ roleH) >>> 0);
      return out === 0 ? DEFAULT_SEED_U32 : out;
    }

    // 53-Bit-Safe Full-Period Reversible Mersenne-M31 (2^31 - 1) Lehmer Rotor: *7 <-> /7 (mod 2147483647)
    function normalizeM31(vIn) {
      var n = Math.trunc(Number(vIn) || 0);
      if (n >= 1 && n < M31_MOD) return n;
      var u = (n >>> 0) % (M31_MOD - 1);
      return u + 1;
    }

    function stepM31Fwd(xIn) {
      var x = normalizeM31(xIn);
      var prod = 7 * x; // <= 15,032,385,522 << 2^53 - 1
      var hi = Math.trunc(prod / M31_TWO31);
      var lo = prod - hi * M31_TWO31;
      var sum = lo + hi;
      if (sum >= M31_MOD) sum -= M31_MOD;
      return cleanZero(sum);
    }

    function stepM31Rev(yIn) {
      var y = normalizeM31(yIn);
      // Since M31 == 306783378 * 7 + 1 === 1 (mod 7), y + k * M31 === 0 (mod 7) for k = (7 - (y % 7)) % 7 <= 6
      var rem7 = y % 7;
      var k = rem7 === 0 ? 0 : (7 - rem7);
      return cleanZero(Math.trunc((y + k * M31_MOD) / 7)); // numerator <= 15,032,385,528 << 2^53 - 1
    }

    // Full-Period Reversible Fermat-F4 (65537) Rotor: *3 <-> *21846 (mod 65537)
    function normalizeF4(vIn) {
      var n = Math.trunc(Number(vIn) || 0);
      if (n >= 1 && n < F4_MOD) return n;
      var u = (n >>> 0) % (F4_MOD - 1);
      return u + 1;
    }

    function stepF4Fwd(xIn) {
      var x = normalizeF4(xIn);
      return cleanZero((x * F4_GEN) % F4_MOD);
    }

    function stepF4Rev(yIn) {
      var y = normalizeF4(yIn);
      return cleanZero((y * F4_INV) % F4_MOD);
    }

    // Multi-Prime Vernier Lattice Initializer over F4 = 65537 (0 floats, distinct Keystone prime strides)
    function latticePointF4(rootSeedU32, elemIdxIn, dimsIn) {
      var dims = Math.max(1, Math.min(8, Math.trunc(dimsIn || 2)));
      var idx = Math.max(0, Math.trunc(elemIdxIn || 0));
      var pt = new Array(dims);
      for (var d = 0; d < dims; d++) {
        var off = (deriveKeystoneSeed(rootSeedU32, d, 0) % (F4_MOD - 1)) + 1;
        var stride = VERNIER_STRIDES_8[d];
        var stepMod = idx % F4_MOD;
        pt[d] = cleanZero((off + stepMod * stride) % F4_MOD);
      }
      return pt;
    }

    // Rosetta.txt [S15/S27] 15,015-Wheel (3*5*7*11*13) 64-Slot Structured Placement Mask (0 zint_wasm / prime_kernel bloat)
    function wheelMask64(rootSeedU32, optPhaseOffset) {
      var h = mixU32(((Math.trunc(Number(rootSeedU32) || 0) >>> 0) + Math.imul(Math.trunc(optPhaseOffset || 0), MIX_M1)) >>> 0);
      var startOdd = 2 * (h % WHEEL_15015) + 1;
      var lo32 = 0;
      var hi32 = 0;
      var count = 0;
      for (var s = 0; s < 64; s++) {
        var n = startOdd + 2 * s;
        if ((n % 3) !== 0 && (n % 5) !== 0 && (n % 7) !== 0 && (n % 11) !== 0 && (n % 13) !== 0) {
          if (s < 32) lo32 = (lo32 | (1 << s)) >>> 0;
          else hi32 = (hi32 | (1 << (s - 32))) >>> 0;
          count++;
        }
      }
      return {
        lo32: lo32 >>> 0,
        hi32: hi32 >>> 0,
        count: count,
        startOdd: startOdd
      };
    }

    // Pure 0-deg delegation to optional host.entropy edge port (CLASS-19: zero direct browser/OS crypto globals in 0-deg math)
    function cryptoU32() {
      var entPort = optEntropyResolver ? optEntropyResolver("host.entropy") : null;
      if (entPort && entPort.ops && typeof entPort.ops.drawU32 === "function") {
        return entPort.ops.drawU32(false);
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

      // 7. PRNG-01: Reversible M31 & F4 boundary vectors, stateless 8-Keystone seed tree, Vernier F4 & 15015-wheel
      var m31Vectors = [1, 2, 7, 306783378, 306783379, 1840700269, 2147483646];
      for (var mi = 0; mi < m31Vectors.length; mi++) {
        var mx = m31Vectors[mi];
        var mf = stepM31Fwd(mx);
        if (mf < 1 || mf >= M31_MOD || mf === mx) return false;
        if (stepM31Rev(mf) !== mx || stepM31Fwd(stepM31Rev(mx)) !== mx) return false;
      }
      var f4Vectors = [1, 2, 3, 257, 21845, 21846, 32768, 65536];
      for (var fi = 0; fi < f4Vectors.length; fi++) {
        var fx = f4Vectors[fi];
        var ff = stepF4Fwd(fx);
        if (ff < 1 || ff >= F4_MOD || ff === fx) return false;
        if (stepF4Rev(ff) !== fx || stepF4Fwd(stepF4Rev(fx)) !== fx) return false;
      }
      var roles = ["dice", "compose", "song_dice", "generators", "writers_room", "key_wheel"];
      var seenSeeds = Object.create(null);
      for (var ri = 0; ri < roles.length; ri++) {
        var ds = deriveSeed32(DEFAULT_SEED_U32, roles[ri], ri);
        if (ds === 0 || ds === DEFAULT_SEED_U32 || seenSeeds[ds]) return false;
        seenSeeds[ds] = 1;
        if (deriveSeed32(DEFAULT_SEED_U32, roles[ri], ri) !== ds) return false;
      }
      var vp0 = latticePointF4(DEFAULT_SEED_U32, 0, 4);
      var vp1 = latticePointF4(DEFAULT_SEED_U32, 1, 4);
      if (vp0.length !== 4 || vp0[0] === vp1[0] || vp0[1] === vp1[1]) return false;
      var wm = wheelMask64(DEFAULT_SEED_U32, 0);
      if (wm.count < 18 || wm.count > 30) return false;
      for (var ws = 0; ws < 64; ws++) {
        var bitOn = ws < 32 ? (((wm.lo32 >>> ws) & 1) === 1) : (((wm.hi32 >>> (ws - 32)) & 1) === 1);
        var oddN = wm.startOdd + 2 * ws;
        var coprime15015 = ((oddN % 3) !== 0 && (oddN % 5) !== 0 && (oddN % 7) !== 0 && (oddN % 11) !== 0 && (oddN % 13) !== 0);
        if (bitOn !== coprime15015) return false;
      }
      return true;
    }

    var prngOps = {
      DEFAULT_SEED_U32: DEFAULT_SEED_U32,
      AMMANN_LEN: 239,
      WEYL_MOD: WEYL_MOD,
      M31_MOD: M31_MOD,
      F4_MOD: F4_MOD,
      WHEEL_15015: WHEEL_15015,
      KEYSTONES_8: KEYSTONES_8,
      AMMANN_239: AMMANN_239,
      buildAmmannWord: buildAmmannWord,
      mixU32: mixU32,
      unmixU32: unmixU32,
      deriveKeystoneSeed: deriveKeystoneSeed,
      deriveSeed32: deriveSeed32,
      stepM31Fwd: stepM31Fwd,
      stepM31Rev: stepM31Rev,
      stepF4Fwd: stepF4Fwd,
      stepF4Rev: stepF4Rev,
      latticePointF4: latticePointF4,
      wheelMask64: wheelMask64,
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
      optional: ["host.entropy"],
      legacyAlias: "prng",
      doc: {
        summary: "Bijective GF(2) 32-bit xorshift stepper, 8-Keystone stateless seed tree, reversible M31/F4 Lehmer rotors, 15,015-wheel masks & 239-step AMMANN_239 quasicrystal.",
        in: "uint32 seed state (1..4294967295)",
        out: "next uint32 xorshift32 state (decode / stepRev -> exact predecessor uint32)",
        rosettaRef: ["KERNEL", "L04", "L05", "S15", "S17", "S27"],
        guards: [
          "Never pass seed 0 into xorshift32 (clamp to DEFAULT_SEED_U32); preserve exact GF(2) matrix inverse in stepRev/decode and exact 53-bit-safe M31 (*7 <-> /7) & F4 (*3 <-> *21846) reversibility.",
          "Keep 0-deg math 100% free of direct crypto.getRandomValues calls; route optional hardware entropy strictly through host.entropy (CLASS-19)."
        ]
      },
      datum: function () { return [0, 0]; },
      create: function (ports) {
        optEntropyResolver = ports && typeof ports.optional === "function" ? ports.optional : null;
        return {
          DEFAULT_SEED_U32: DEFAULT_SEED_U32,
          AMMANN_LEN: 239,
          WEYL_MOD: WEYL_MOD,
          M31_MOD: M31_MOD,
          F4_MOD: F4_MOD,
          WHEEL_15015: WHEEL_15015,
          KEYSTONES_8: KEYSTONES_8,
          AMMANN_239: AMMANN_239,
          buildAmmannWord: buildAmmannWord,
          stepFwd: stepFwd,
          stepRev: stepRev,
          encode: stepFwd,
          decode: stepRev,
          mixU32: mixU32,
          unmixU32: unmixU32,
          deriveKeystoneSeed: deriveKeystoneSeed,
          deriveSeed32: deriveSeed32,
          stepM31Fwd: stepM31Fwd,
          stepM31Rev: stepM31Rev,
          stepF4Fwd: stepF4Fwd,
          stepF4Rev: stepF4Rev,
          latticePointF4: latticePointF4,
          wheelMask64: wheelMask64,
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
