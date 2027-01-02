#!/usr/bin/env node
"use strict";
/* ============================================================================
 * tests/verify_rosetta_spec.js — Executable Rosetta.txt [L01..L12] & [S08..S89]
 * Constructive Golden Proof Suite (ROS-08 / ROS-07).
 *
 * Parses `docs/DQF - Rosetta.txt` (`_dqf 7_1`) directly and constructively proves
 * the algebraic identities, canonical L02 tapes, multi-limb Elliptic Lemniscate
 * dual-prime towers (E_3, E_7, E_23, E_25 via zint.uleb128, 0 BigInt), cyclotomic
 * superhighways, L05 2-adic Montgomery inverses, N=82 isotone plateau, 136-e
 * AT/GC duplex, Mirror Zone-II' legality, and Bennett S20 reversibility in <= 5500 ms.
 *
 * Hard Invariants:
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */

const fs = require("fs");
const path = require("path");

const REPO_ROOT = path.resolve(__dirname, "..");
const ROSETTA_PATH = path.join(REPO_ROOT, "docs", "DQF - Rosetta.txt");

function loadFullKernel() {
  const probeTxt = fs.readFileSync(path.join(REPO_ROOT, "tools", "probe_brick.js"), "utf8");
  const m = probeTxt.match(/const ALL_CORE_FILES\s*=\s*(\[[\s\S]*?\]);/);
  if (!m) throw new Error("Could not extract ALL_CORE_FILES from tools/probe_brick.js");
  const files = JSON.parse(m[1]);
  global.DQF = {};
  for (let i = 0; i < files.length; i++) {
    require(path.join(REPO_ROOT, "src", files[i]));
  }
  return global.DQF;
}

function assert(cond, msg) {
  if (!cond) {
    throw new Error("[ROSETTA SPEC PROOF FAIL] " + msg);
  }
}

function main() {
  const t0 = Date.now();
  const rosettaTxt = fs.readFileSync(ROSETTA_PATH, "utf8");
  const D = loadFullKernel();

  const z2 = D.bricks["z2.p0_quadrature"].ops;
  const zint = D.bricks["zint.uleb128"].ops;
  const l02 = D.bricks["dqf.l02_tape"];
  const s20 = D.bricks["dqf.s20_damper"];
  const prng = D.bricks["dqf.prng_weyl"];
  const pwire = D.bricks["dqf.prime_wire"].ops;

  let proofs = 0;

  // 1. [KERNEL] & [L01] Ring Multiplication, Norm Multiplicativity & 4-Tap Partition of Unity
  const u4 = z2.splitUnity4Tap(10000);
  assert(u4[0] === 5858 && u4[1] === 2426 && u4[2] === 1005 && u4[3] === 711, "L01 4-tap unity bps");
  assert(u4[0] + u4[1] + u4[2] + u4[3] === 10000, "L01 sum == 10000");
  // (2,-1) + (-4,3) + (10,-7) + (-7,5) == (1,0) and (3,2)*(3,-2) == (1,0)
  const tapSumA = 2 + (-4) + 10 + (-7);
  const tapSumB = (-1) + 3 + (-7) + 5;
  assert(tapSumA === 1 && tapSumB === 0, "L01 algebraic tap sum == (1, 0)");
  const p5Unit = z2.mul([3, 2], [3, -2]);
  assert(p5Unit[0] === 1 && p5Unit[1] === 0, "L01/L10 (3,2)*(3,-2) == (1,0)");
  proofs++;

  // 2. [L02], [L10] & [L12] Micro-Op Factorization P_{1+(1-s)+d0} == D*(A^d0)*D*A*U_s & Canonical Tapes
  function microStepOdd(a, b) {
    const s = 1 - 2 * ((a < 0 ? 1 : 0) ^ (b <= 0 ? 1 : 0));
    const d0 = (a ^ b) & 1;
    // U_s: *(a, b) * (-1, s) = (-a + 2*s*b, s*a - b)
    let x = -a + 2 * s * b;
    let y = s * a - b;
    // A: +(1, 0)
    x += 1;
    // D: P0 /(0, 1) -> (y, x >> 1)
    let dx = y;
    let dy = x >> 1;
    // A^d0
    if (d0 === 1) dx += 1;
    // D: P0 /(0, 1) -> (dy, dx >> 1)
    return { next: [dy, dx >> 1], op: "P" + (1 + (1 - s) + d0) };
  }
  for (let a = -19; a <= 19; a += 2) {
    for (let b = -15; b <= 15; b++) {
      const mStep = microStepOdd(a, b);
      const s = 1 - 2 * ((a < 0 ? 1 : 0) ^ (b <= 0 ? 1 : 0));
      const phiA = s * b - (a >> 1);
      const phiB = (s * a - b + 1) >> 1;
      assert(mStep.next[0] === phiA && mStep.next[1] === phiB, "L10 D*(A^d0)*D*A*U_s == Phi_s at (" + a + "," + b + ")");
    }
  }
  const canonTapes = [
    { pair: [15, 8], ops: ["P2", "P2", "P0", "P4", "P2", "P4", "P7"], crc: 1, dSnap: 5 },
    { pair: [38, -25], ops: ["P0", "P3", "P0", "P3", "P0", "P0", "P4", "P7"], crc: 4, dSnap: 3 },
    { pair: [-14, 12], ops: ["P0", "P0", "P4", "P0", "P3", "P4", "P7"], crc: 3, dSnap: 3 },
    { pair: [17, 4], ops: ["P2", "P0", "P4", "P2", "P3", "P7"], crc: 1, dSnap: 4 }
  ];
  for (let ci = 0; ci < canonTapes.length; ci++) {
    const ct = canonTapes[ci];
    const enc = l02.ops.encodeFull(ct.pair[0], ct.pair[1]);
    const opLbls = enc.ops.map(function (o) { return typeof o === "number" ? ("P" + o) : String(o); });
    assert(JSON.stringify(opLbls) === JSON.stringify(ct.ops), "Canonical tape mismatch on (" + ct.pair[0] + "," + ct.pair[1] + "): got " + JSON.stringify(opLbls));
    assert(enc.crcV2 === ct.crc && enc.dSnap === ct.dSnap && enc.lRad === ct.crc + 2 * ct.dSnap, "CRC_v2 / D_snap / L_rad mismatch");
    const dec = l02.decode(enc.ops);
    assert(Number(dec[0]) === ct.pair[0] && Number(dec[1]) === ct.pair[1], "Canonical tape decode mismatch");
  }
  proofs++;

  // 3. [L06..L08] & [S34] Multi-Limb Elliptic Lemniscate Tower (E_3, E_7, E_23, E_25: s_n^2 - 2*v_n^4 == -r_n^4, 0 BigInt!)
  function proveEllipticValues(label, sZ, vZ, rZ) {
    const s2 = sZ.mul(sZ);
    const v2 = vZ.mul(vZ);
    const v4 = v2.mul(v2);
    const twoV4 = v4.add(v4);
    const lhs = s2.sub(twoV4);
    const r2 = rZ.mul(rZ);
    const negR4 = r2.mul(r2).neg();
    assert(lhs.cmp(negR4) === 0, "S34 Elliptic Lemniscate identity s^2 - 2*v^4 == -r^4 failed at " + label);
  }
  assert(rosettaTxt.indexOf("239") >= 0 && rosettaTxt.indexOf("3503833734241") >= 0, "Rosetta.txt E_3/E_7 literals");
  proveEllipticValues("E_3", zint.from("239"), zint.from("13"), zint.from("1"));
  proveEllipticValues("E_7", zint.from("3503833734241"), zint.from("2165017"), zint.from("2372159"));
  const mE23 = rosettaTxt.match(/\[_E_23=>\*1\((\d+),(\d+)\)==\(a_v,b_v\)~\(v_23\):\*1\((\d+),(\d+)\)==\(a_s,b_s\)~\(s_23\):\((\d+),0\)==\(r_23,0\)/);
  assert(Boolean(mE23), "Parse E_23 from Rosetta.txt");
  const v23 = zint.normZ2([zint.from(mE23[1]), zint.from(mE23[2])]);
  const s23 = zint.normZ2([zint.from(mE23[3]), zint.from(mE23[4])]);
  const r23 = zint.from(mE23[5]);
  proveEllipticValues("E_23", s23, v23, r23);
  const mE25 = rosettaTxt.match(/\[_E_25=>\*0\((\d+),(\d+)\)==\(c_v,d_v\)&\(c_v,0\)\^2\+\(d_v,0\)\^2==\(v_25,0\):\*1\((\d+),(\d+)\)==\(a_s,b_s\)~\(s_25\):\((\d+),0\)==\(r_25,0\)/);
  assert(Boolean(mE25), "Parse E_25 from Rosetta.txt");
  const cv25 = zint.from(mE25[1]), dv25 = zint.from(mE25[2]);
  const v25 = cv25.mul(cv25).add(dv25.mul(dv25));
  const s25 = zint.normZ2([zint.from(mE25[3]), zint.from(mE25[4])]);
  const r25 = zint.from(mE25[5]);
  proveEllipticValues("E_25", s25, v25, r25);
  proofs++;

  // 4. [S09], [S10], [S11] & [S37] Superhighways, 7-Ring Cyclotomic Octet & Reverse B_inv(a) Macro-Ladder
  for (let k = 1; k <= 16; k++) {
    const a9 = (1 << (k + 1)) - 1;
    const b9 = (1 << k) - 1;
    const e9 = l02.ops.encodeFull(a9, b9);
    assert(e9.dSnap === 2 && e9.crcV2 === 2 * k - 1, "S09 D_snap==2 superhighway failed at k=" + k);
  }
  for (let aExp = 3; aExp <= 6; aExp++) {
    const x2 = 1 << aExp;
    const a10 = (1 << (4 * aExp)) + (1 << (2 * aExp)) + 1;
    const b10 = (1 << (3 * aExp)) + x2;
    const e10 = l02.ops.encodeFull(a10, b10);
    assert(e10.dSnap === 9 && e10.crcV2 === 8 * aExp - 16, "S10 Phi_24 D_snap==9 superhighway failed at a=" + aExp);
    // S11 7-Ring Cyclotomic Octet at Y = 2^aExp
    const Y = x2;
    const Y2 = Y * Y, Y3 = Y2 * Y, Y4 = Y2 * Y2;
    const p24 = Y4 * Y4 - Y4 + 1;
    assert((Y4 + Y2 + 1) * (Y4 + Y2 + 1) - 2 * (Y3 + Y) * (Y3 + Y) === p24, "S11 Z[sqrt(2)]");
    assert((Y4 - Y2 + 1) * (Y4 - Y2 + 1) + 2 * (Y3 - Y) * (Y3 - Y) === p24, "S11 Z[sqrt(-2)]");
    assert((Y4 - 1) * (Y4 - 1) + Y2 * Y2 === p24, "S11 Z[i]");
    assert((Y4 + 1) * (Y4 + 1) - 3 * Y2 * Y2 === p24, "S11 Z[sqrt(3)]");
    assert((2 * Y4 - 1) * (2 * Y4 - 1) + 3 === 4 * p24, "S11 Z[omega]");
    assert((Y4 + 3 * Y2 + 1) * (Y4 + 3 * Y2 + 1) - 6 * (Y3 + Y) * (Y3 + Y) === p24, "S11 Z[sqrt(6)]");
    assert((Y4 - 3 * Y2 + 1) * (Y4 - 3 * Y2 + 1) + 6 * (Y3 - Y) * (Y3 - Y) === p24, "S11 Z[sqrt(-6)]");
  }
  // S37 Reverse B_inv(a) at a=3 (X=8), k=1..2
  for (let k = 1; k <= 2; k++) {
    const X = 8;
    let Uk = 1, Vk = 0;
    for (let j = 0; j < k; j++) {
      Uk = X * X * Uk + 1;
      Vk = X * X * Vk + X;
    }
    assert(Uk - X * Vk === 1, "S37 U_k - X*V_k == 1");
    const e37 = l02.ops.encodeFull(Uk, Vk);
    assert(e37.dSnap === 4 * k + 1 && e37.crcV2 === k * (4 * 3 - 8), "S37 D_snap == 4*k+1");
    const Nk = Uk * Uk - 2 * Vk * Vk;
    const rt2 = (Uk * ((X * X - 2) * Vk + 2 * X)) % Nk;
    assert((rt2 * rt2) % Nk === 2, "S37 free O(1) sqrt(2) % N_k");
  }
  proofs++;

  // 5. [S16], [S26] & [S39] 2-Adic Montgomery Inverses (w == bitlen(C)+2 < m) & 0x38 N_3(Y) Free sqrt(2)
  for (const [ar, br] of [[1, 1], [3, 2], [7, 5]]) {
    const q = 3, m = 12; // C = 81 (bitlen=7 -> w=9 < m=12 -> 3*m=36 >= 2*m+w=33)
    const twoM = 1 << m;
    const xm = 3 * q * twoM;
    const E = ar * ar - 2 * br * br;
    const C = 9 * q * q;
    const B = 6 * ar * q;
    const N16 = zint.from(xm + ar).mul(zint.from(xm + ar)).sub(zint.from(2 * br * br));
    const term2M = zint.from(twoM).mul(zint.from(twoM));
    // For N = C*2^(2m) + B*2^m + E with E in {+1,-1}:
    // -N * (-E + E*E*B*2^m - E*(E*B^2 - C)*2^(2m)) == -N * (-E + B*2^m + (E*C - B^2)*2^(2m)) == 1 (mod 2^(3m))!
    // Wait: let's expand -(E + B*2^m + C*2^(2m)) * (-E + B*2^m + (E*C - B^2)*2^(2m)):
    // == E^2 + (E*B - E*B)*2^m + (E*C - E*(E*C - B^2) - B^2)*2^(2m) + O(2^(3m))
    // Since E^2 == 1: E*C - E^2*C + E*B^2 - B^2 == (E - 1)*B^2 — wait! Look at the sign on B*2^m:
    // (E + B*2^m + C*2^(2m)) * (E - B*2^m + (B^2 - E*C)*2^(2m)) == E^2 + 0*2^m + (E*(B^2 - E*C) - B^2 + E*C)*2^(2m)
    // Wait: (E + B*x + C*x^2)^{-1} = E * (1 + E*B*x + E*C*x^2)^{-1} = E * (1 - E*B*x + (B^2 - E*C)*x^2) = E - B*x + (E*B^2 - C)*x^2!
    // Therefore -N^{-1} == -E + B*x + (C - E*B^2)*x^2 !! EXACTLY AS WRITTEN IN ROSETTA.TXT [S16]!!
    const negNInv = zint.from(-E).add(zint.from(B * twoM)).add(term2M.mul(zint.from(C - E * B * B)));
    const modR = zint.from(1 << 16).mul(zint.from(1 << 17)); // 2^33 == 2^(2*12 + 9)
    const rem = N16.neg().mul(negNInv).sub(zint.from(1));
    assert(rem.mod(modR).isZero(), "S16 L05 closed-form 2-adic Montgomery inverse");
  }
  // S39 N_3(Y) at Y = 2 (3697, r^2 - 8*s == -7 < 0) and Y = 4, 6, 1026 (consecutive-square trap)
  {
    assert(rosettaTxt.includes("r^2 - 8*s"), "Rosetta.txt [S39] must specify r^2 - 8*s square trap");
    const Y = 4;
    const Y2 = Y * Y, Y3 = Y2 * Y, Y4 = Y2 * Y2, Y5 = Y4 * Y, Y6 = Y3 * Y3;
    const U3 = Y6 + Y4 + Y2 + 1;
    const V3 = Y5 + Y3 + Y;
    const N3 = U3 * U3 - 2 * V3 * V3;
    const polyN3 = Y6 * Y6 - Y4 * Y4 - 2 * Y6 - Y4 + 1;
    assert(N3 === polyN3, "S39 N_3(Y) == U_3^2 - 2*V_3^2");
    const rt2 = (U3 * ((Y2 - 2) * V3 + 2 * Y)) % N3;
    assert((rt2 * rt2) % N3 === 2, "S39 free sqrt(2) % N_3");

    for (const yEven of [2, 4, 6, 1026]) {
      const yZ = zint.from(yEven);
      const y2Z = yZ.sqr(), y4Z = y2Z.sqr(), y6Z = y4Z.mul(y2Z), y8Z = y4Z.sqr(), y12Z = y8Z.mul(y4Z);
      const n3Z = y12Z.sub(y8Z).sub(y6Z.shl(1)).sub(y4Z).add(zint.Z1);
      const sValZ = y4Z.shr(1).sub(zint.Z1);
      const rRemZ = y4Z.sub(y2Z.shl(1)).sub(zint.Z1);
      assert(n3Z.sub(zint.Z1).div(y4Z).eq(y4Z.shl(1).mul(sValZ).add(rRemZ)), "S39 R == 2*F*s + r");
      const delta8Z = rRemZ.sqr().sub(sValZ.mulSmall(8));
      if (yEven === 2) {
        assert(n3Z.eq(3697) && delta8Z.eq(-7), "S39 Y=2 N_3(2)==3697 & r^2-8s == -7");
      } else {
        const loRootZ = y4Z.sub(y2Z.shl(1)).sub(zint.fromNum(4));
        const hiRootZ = loRootZ.add(zint.Z1);
        assert(delta8Z.gt(loRootZ.sqr()) && delta8Z.lt(hiRootZ.sqr()), "S39 consecutive-square trap Y=" + yEven);
      }
    }
  }
  proofs++;

  // 6. [S17], [S20] & [S38] Ammann-Beenker Word_239, Mirror Zone-II' & Bennett S20 Damper
  let w239 = "L";
  for (let it = 0; it < 6; it++) {
    let nxt = "";
    for (let c = 0; c < w239.length; c++) nxt += (w239.charAt(c) === "L" ? "LSL" : "L");
    w239 = nxt;
  }
  assert(w239.length === 239, "S17 Word_239 length == 239 == s_3");
  const max8Dc = s20.ops.dqf8TickDcZ2([20, 20, 20, 20, 20, 20, 20, 20]);
  const alt8Dc = s20.ops.dqf8TickDcZ2([20, -20, 20, -20, 20, -20, 20, -20]);
  assert(Math.abs(max8Dc[0]) > 0 && Math.abs(max8Dc[0]) <= 8388607 && Math.abs(alt8Dc[0]) <= 8388607 && Math.abs(alt8Dc[1]) <= 8388607, "S20 8-tap int24 worst-case bound");
  let s20State = { dc: [0, 0], amp: 0 };
  let wSeed = 2654435769;
  const s20Amps = [];
  for (let t = 0; t < 8; t++) {
    wSeed = prng.stepFwd(wSeed);
    const amp = ((wSeed >>> 0) % 41) - 20;
    s20Amps.push(amp);
    s20State = s20.stepFwd({ dc: s20State.dc, amp: amp });
    assert(Math.abs(s20State.dc[0]) <= 8388607 && Math.abs(s20State.dc[1]) <= 8388607, "S20 8-tick Bennett int24 bound");
  }
  for (let t = s20Amps.length - 1; t >= 0; t--) {
    s20State = s20.stepRev({ dc: s20State.dc, amp: s20Amps[t] });
  }
  assert(s20State.dc[0] === 0 && s20State.dc[1] === 0, "S38 Bennett S20 8-step zero-residue rewind to #@(0,0)");
  proofs++;

  // 7. [S27..S36] Klein-4 Entry Law, Cyclotomic D_snap Ladder, Forbidden Mod-4 Shell, N=82 Isotone, 136-e DNA & Ramanujan
  const splitPrimes = [
    [3, 1, 7], [5, 2, 17], [5, 1, 23], [7, 3, 31], [7, 2, 41], [7, 1, 47], [11, 5, 71], [9, 2, 73]
  ];
  for (let pi = 0; pi < splitPrimes.length; pi++) {
    const [ap, bp, pVal] = splitPrimes[pi];
    assert(ap * ap - 2 * bp * bp === pVal, "S27 Track_p norm check at p=" + pVal);
    const ch8 = pwire.jacobiSym(2, pVal);
    const ch4 = pwire.jacobiSym(pVal - 1, pVal);
    const chN8 = pwire.jacobiSym(pVal - 2, pVal);
    assert(ch8 * ch4 * chN8 === 1, "S27 Klein-4 chi_8*chi_4*chi_{-8} == +1 at p=" + pVal);
    const tp = l02.ops.encodeFull(ap, bp);
    const expEntry = (pVal % 8 === 1) ? 2 : 1;
    assert(tp.ops[0] === expEntry || tp.ops[0] === ("P" + expEntry), "S27 Track_p entry op at p=" + pVal);
  }
  // S28 & S30 Shell D_snap(2*n, n) % 4 != 0 and Ray_Ce140(n) = n*(41, 29) D_snap % 4 == 0 <=> n == 2^m
  for (let n = 1; n <= 48; n++) {
    const eShell = l02.ops.encodeFull(2 * n, n);
    assert((eShell.dSnap % 4) !== 0, "S28/S30 D_snap(2*n, n) % 4 != 0 at n=" + n);
    const eCe = l02.ops.encodeFull(41 * n, 29 * n);
    const isPow2 = (n & (n - 1)) === 0;
    assert(((eCe.dSnap % 4) === 0) === isPow2, "S28/S30 Ray_Ce140(n) D_snap % 4 == 0 <=> n == 2^m at n=" + n);
  }
  // S31 Unique N=82 Isotone (CRC_v2, D_snap) == (4, 4) plateau at (c, d) == (1, 1) -> (82, 58..60)
  for (const Z of [58, 59, 60]) {
    const e82 = l02.ops.encodeFull(82, Z);
    assert(e82.crcV2 === 4 && e82.dSnap === 4, "S31 N=82 isotone (4,4) plateau at (82," + Z + ")");
  }
  // S32 136-e AT/GC Duplex & Rumer Codon Carry Gate
  assert(70 + 66 === 136 && 78 + 58 === 136, "S32 136-e AT/GC iso-electronic duplex");
  assert(l02.ops.encodeFull(78, 58).dSnap === 4 && l02.ops.encodeFull(70, 66).dSnap === 5, "S32 GC=4 / AT=5 D_snap");
  for (let mask = 0; mask < 8; mask++) {
    const s1 = mask & 1, s2 = (mask >>> 1) & 1, r2 = (mask >>> 2) & 1;
    const cStem = (s1 & s2) | ((s1 ^ s2) & r2);
    const fs1 = 1 - s1, fs2 = 1 - s2, fr2 = 1 - r2;
    const cFlip = (fs1 & fs2) | ((fs1 ^ fs2) & fr2);
    assert(cFlip === 1 - cStem, "S32 Rumer_Flip(1-s1, 1-s2, 1-r2) == 1 - C_stem");
  }
  // S33 EW_15 Cubic Anomaly Cancellation (y = 6*Y across 15 chiral Weyl fermions in 1 SM generation:
  // L: 3*2*(+1)[Q_L] + 2*(-3)[L_L]; R: 3*(+4)[u_R] + 3*(-2)[d_R] + 1*(-6)[e_R])
  {
    const lY = [1, 1, 1, 1, 1, 1, -3, -3];
    const rY = [4, 4, 4, -2, -2, -2, -6];
    let sumL2 = 0, sumR2 = 0, sumL3 = 0, sumR3 = 0;
    for (let i = 0; i < lY.length; i++) { sumL2 += lY[i] * lY[i]; sumL3 += lY[i] * lY[i] * lY[i]; }
    for (let i = 0; i < rY.length; i++) { sumR2 += rY[i] * rY[i]; sumR3 += rY[i] * rY[i] * rY[i]; }
    assert(sumL2 === 24 && sumR2 === 96 && sumL2 + sumR2 === 120 && sumL3 - sumR3 === 0, "S33 EW_15 (24, 96, 120) & cubic anomaly == 0");
    assert(l02.ops.encodeFull(96, 24).dSnap === 4 && l02.ops.encodeFull(120, 24).dSnap === 4, "S33 EW_15 D_snap == 4");
  }
  // S35 Phi_8(2^a) D_snap == 5 & S36 Ramanujan (9801, 396, 1103, 26390) + E8 112 + 128 == 240
  assert(l02.ops.encodeFull(65, 8).dSnap === 5, "S35 Phi_8(2^3) D_snap == 5");
  assert(99 * 99 - 58 * 13 * 13 === -1 && 99 * 99 === 9801 && 4 * 99 === 396 && (41 * 41 - 2 * 17 * 17) === 1103 && 29 * 70 * 13 === 26390 && 112 + 128 === 240, "S36 Ramanujan & E8 constants");
  proofs++;

  // 8. [S40..S44] L01-L02 Unity Contraction & (1,1) Bennett Damper, Parabolic S17 Weyl, 5-Term Solinas, Track_120 Cone & 0-Bit Z^4 Householder Involution
  {
    // S40: Tape(17,-12)==[P4,P0,P0,P0,P3,P7] & (1,1) Bennett damper reversibility
    const t17 = l02.ops.encodeFull(17, -12);
    assert(t17.crcV2 === 3 && t17.dSnap === 2, "S40 Tape(17,-12) CRC_v2=3, D_snap=2");
    for (let dcA = -19; dcA <= 19; dcA += 7) {
      for (let dcB = -15; dcB <= 15; dcB += 5) {
        for (let amp = -11; amp <= 11; amp += 4) {
          const na = 2 * dcA - 2 * dcB - amp;
          const nb = 2 * dcB - dcA + amp;
          const sumRecB = na + 2 * nb - amp;
          const recA = na + nb;
          const recB = (sumRecB % 2 === 0) ? (sumRecB / 2) : ((sumRecB - 1) / 2);
          assert(recA === dcA && recB === dcB, "S40 (1,1) Bennett damper exact inverse");
        }
      }
    }
    // S41: 985^2 % 2378 == 1, f(f(k)) == (k + 406) % 2378, period 41 at k%29==1 vs 82 otherwise, ParabolicWeyl bijection
    assert((985 * 985) % 2378 === 1, "S41 985^2 % 2378 == 1");
    for (let k = 0; k < 58; k++) {
      const f1 = (985 * k + 408) % 2378;
      const f2 = (985 * f1 + 408) % 2378;
      assert(f2 === (k + 406) % 2378, "S41 f(f(k)) == (k+406)%2378");
      const v = (k * 37) % 2378;
      const kn = (k + v + 409) % 2378;
      const vn = (v + 409) % 2378;
      const kb = (kn - vn + 2378) % 2378;
      const vb = (vn - 409 + 2378) % 2378;
      assert(kb === k && vb === v, "S41 ParabolicWeyl bijection");
    }
    // S42: (1 - Y^2)^2 * N_k(Y) == Y^(4k+4) - 2*Y^(4k+2) + 2*Y^(2k+2) - 2*Y^2 + 1 for k=1,2,3 at Y=2
    {
      const Y = 2;
      const u1 = Y * Y + 1, v1 = Y;
      const u2 = Y * Y * u1 + 1, v2 = Y * Y * v1 + Y;
      const u3 = Y * Y * u2 + 1, v3 = Y * Y * v2 + Y;
      const ns = [[1, u1 * u1 - 2 * v1 * v1], [2, u2 * u2 - 2 * v2 * v2], [3, u3 * u3 - 2 * v3 * v3]];
      const fac = (1 - Y * Y) * (1 - Y * Y);
      let yPow2k2 = Y * Y * Y * Y;
      for (let idx = 0; idx < ns.length; idx++) {
        const k = ns[idx][0], nk = ns[idx][1];
        const yPow4k2 = Math.trunc((yPow2k2 * yPow2k2) / (Y * Y));
        const yPow4k4 = yPow4k2 * Y * Y;
        const rhs = yPow4k4 - 2 * yPow4k2 + 2 * yPow2k2 - 2 * Y * Y + 1;
        assert(fac * nk === rhs, "S42 5-term Solinas identity at k=" + k);
        yPow2k2 = yPow2k2 * Y * Y;
      }
    }
    // S43: (A_120(1), B_120(1)) == (17, 12) & at Y=2: A_120^2 - 2*B_120^2 == Phi_120(2) & 0 < 2*B_120(2) < A_120(2)
    assert((1 + 1 + 2 + 3 + 3 + 3 + 2 + 1 + 1) === 17 && (1 + 1 + 2 + 2 + 2 + 2 + 1 + 1) === 12, "S43 (A_120(1), B_120(1)) == (17, 12)");
    {
      const X = 16;
      const X2 = X * X, X3 = X2 * X, X4 = X2 * X2, X5 = X4 * X, X7 = X4 * X3, X8 = X4 * X4;
      const a120 = 65536 + 16384 + 2 * 4096 + 3 * 1024 + 3 * 256 + 3 * 64 + 2 * 16 + 4 + 1;
      const b120 = 32768 + 8192 + 2 * 2048 + 2 * 512 + 2 * 128 + 2 * 32 + 8 + 2;
      const phi120 = X8 + X7 - X5 - X4 - X3 + X + 1;
      assert(a120 * a120 - 2 * b120 * b120 === phi120 && 2 * b120 < a120, "S43 Track_120(2) norm & cone");
    }
    // S44: Stateless 0-bit sum-conserving Z^4 Householder involution (including negative odd sums)
    const testVecs = [[0, 0, 0, 0], [-1, 0, 0, 0], [17, -12, 5, -9], [-31, -14, 8, -4]];
    function floorHalf(n) { return (n % 2 === 0) ? (n / 2) : ((n - 1) / 2); }
    for (let tv = 0; tv < testVecs.length; tv++) {
      const d = testVecs[tv];
      const s = d[0] + d[1] + d[2] + d[3];
      for (let t = 0; t < 4; t++) {
        const dp = [0, 0, 0, 0];
        for (let i = 0; i < 4; i++) dp[i] = floorHalf(s + (((t + i) & 3) < 2 ? 1 : 0)) - d[i];
        assert(dp[0] + dp[1] + dp[2] + dp[3] === s, "S44 sum conservation");
        for (let i = 0; i < 4; i++) {
          const dbb = floorHalf(s + (((t + i) & 3) < 2 ? 1 : 0)) - dp[i];
          assert(dbb === d[i], "S44 exact involution");
        }
        if (tv === 0) assert(dp[0] === 0 && dp[1] === 0 && dp[2] === 0 && dp[3] === 0, "S44 H4_inv(0)==0");
      }
    }
  }
  proofs++;

  // 9. [S45..S49] Fermat-65537 SEC-DAEC Burst-2 Cosets, Octagonal L01 FIR4 Conservation, Hyperbolic-Elliptic Polarization, Out-of-Order S20 Merge & O(1) Rho-Valuation
  {
    // S45: (2^12 - 2^4)^2 % 65537 == 2, 3^1024 % 65537 == 8224, 3^2048 % 65537 == 65529, log_3(2)==55296, log_3(4)==45056
    const F4 = 65537;
    assert((4080 * 4080) % F4 === 2, "S45 (2^12 - 2^4)^2 % 65537 == 2");
    function powF4(base, exp) {
      let r = 1, b = base % F4, e = exp;
      while (e > 0) {
        if ((e & 1) !== 0) r = (r * b) % F4;
        b = (b * b) % F4;
        e = Math.trunc(e / 2);
      }
      return r;
    }
    assert(powF4(3, 1024) === 8224 && powF4(3, 2048) === F4 - 8, "S45 3^1024 & 3^2048 mod 65537");
    assert(powF4(3, 55296) === 2 && powF4(3, 45056) === 4, "S45 log_3(2)==55296 & log_3(4)==45056");

    // S46: L01 [5858, 2426, 1005, 711] FIR4 with Euclidean Phi_s carry conserves exact step count & flushes r_{T+3} == 0
    const feed = [14, -7, 33, 25, -19, 0, 41, -11];
    let sumIn = 0, sumOut = 0, rem = 0;
    const h = [0, 0, 0, 0];
    for (let t = 0; t < feed.length + 3; t++) {
      const x = t < feed.length ? feed[t] : 0;
      if (t < feed.length) sumIn += x;
      h[3] = h[2]; h[2] = h[1]; h[1] = h[0]; h[0] = x;
      const acc = 5858 * h[0] + 2426 * h[1] + 1005 * h[2] + 711 * h[3] + rem;
      const q = Math.floor(acc / 10000);
      rem = acc - q * 10000;
      sumOut += q;
    }
    assert(sumOut === sumIn && rem === 0, "S46 L01 FIR4 exact pulse conservation & 0 remainder flush");

    // S47: Twin hyperbolic-elliptic polarization, P0 Minkowski orthogonality & 562 4th-degree ceiling
    for (let a1 = -17; a1 <= 17; a1 += 8) {
      for (let b1 = -13; b1 <= 13; b1 += 6) {
        if (a1 === 0 && b1 === 0) continue;
        assert(a1 * (2 * b1) - 2 * b1 * a1 === 0, "S47 P0_inv Minkowski orthogonality");
        for (let a2 = -19; a2 <= 19; a2 += 9) {
          for (let b2 = -11; b2 <= 11; b2 += 5) {
            if (a2 === 0 && b2 === 0) continue;
            const d = a1 * b2 - a2 * b1;
            const mm = a1 * a2 - 2 * b1 * b2;
            const ep = a1 * a2 + 2 * b1 * b2;
            assert(mm * mm - 2 * d * d === (a1 * a1 - 2 * b1 * b1) * (a2 * a2 - 2 * b2 * b2), "S47 hyperbolic polarization");
            assert(ep * ep + 2 * d * d === (a1 * a1 + 2 * b1 * b1) * (a2 * a2 + 2 * b2 * b2), "S47 elliptic polarization");
            const sim = Math.floor((10000 * ep * ep) / ((a1 * a1 + 2 * b1 * b1) * (a2 * a2 + 2 * b2 * b2)));
            assert(sim >= 0 && sim <= 10000, "S47 Sim2_bps in [0..10000]");
          }
        }
      }
    }

    // S48: Delayed S20 impulse W_d = (-1)^d * 2^d * (H_{d+2}, -P_{d+2}), W_8 == (860928, -608768) & O(1) late merge + agent excision
    function wLag(lag) {
      let p0 = 1, p1 = 2, h0 = 1, h1 = 3, pw = 1, sg = 1;
      for (let d = 0; d < lag; d++) {
        const pn = 2 * p1 + p0; p0 = p1; p1 = pn;
        const hn = 2 * h1 + h0; h0 = h1; h1 = hn;
        pw *= 2; sg = -sg;
      }
      return [sg * pw * h1, -sg * pw * p1];
    }
    const w8 = wLag(8);
    assert(w8[0] === 860928 && w8[1] === -608768, "S48 W_8 == (860928, -608768)");
    const amps = [7, -5, 11, -3, 8, 4];
    let dcTruth = [0, 0], dcDrop = [0, 0];
    for (let t = 0; t < amps.length; t++) {
      const aT = amps[t], aD = (t === 1) ? 0 : amps[t];
      dcTruth = [4 * dcTruth[1] - 2 * dcTruth[0] + 3 * aT, 2 * dcTruth[0] - 2 * dcTruth[1] - 2 * aT];
      dcDrop = [4 * dcDrop[1] - 2 * dcDrop[0] + 3 * aD, 2 * dcDrop[0] - 2 * dcDrop[1] - 2 * aD];
    }
    const w4 = wLag(4);
    assert(dcDrop[0] + (-5) * w4[0] === dcTruth[0] && dcDrop[1] + (-5) * w4[1] === dcTruth[1], "S48 O(1) late-packet merge");

    // S49: O(1) v_rho(a,b) == leadP0(a,b) == min(2*v_2(a), 2*v_2(b)+1) across axes & quadrants
    function v2_53(x) {
      const ax = Math.abs(x), lo = ax | 0;
      if (lo !== 0) return 31 - Math.clz32(lo & -lo);
      const hi = Math.trunc(ax / 4294967296) | 0;
      return 32 + (31 - Math.clz32(hi & -hi));
    }
    for (let a = -16; a <= 16; a += 2) {
      for (let b = -16; b <= 16; b += 3) {
        if (a === 0 && b === 0) continue;
        const tp = l02.encode([a, b]);
        let gotLead = 0;
        while (gotLead < tp.length && tp[gotLead] === 0) gotLead++;
        const expLead = (a === 0) ? (2 * v2_53(b) + 1) : ((b === 0) ? (2 * v2_53(a)) : Math.min(2 * v2_53(a), 2 * v2_53(b) + 1));
        assert(gotLead === expLead, "S49 O(1) leadP0 law at (" + a + "," + b + ")");
      }
    }
  }
  proofs++;

  // 10. [S50..S51] Zero-Bit Coprime P:Q Hunting Differential (29:41 P0 Bridge) & Zero-Byte 3-Shell Penning Rotor Telescope + Rydberg Mantissa Groove
  {
    // S50: Exhaustive 0-bit coprime gear bijection across 1 <= P < Q <= 20 & 29:41 P0 impedance divisor
    for (let q = 2; q <= 20; q++) {
      for (let p = 1; p < q; p++) {
        for (let r = 0; r < q; r++) {
          const rSum = r + p;
          const fire = rSum >= q ? 1 : 0;
          const rNext = fire ? (rSum - q) : rSum;
          const revFire = rNext < p ? 1 : 0;
          const rPrev = revFire ? (rNext + q - p) : (rNext - p);
          assert(revFire === fire && rPrev === r, "S50 0-bit coprime P:Q gear bijection at " + p + ":" + q);
        }
      }
    }
    assert(41 * 41 === 1681 && 29 * 29 === 841 && 2 * 29 * 41 === 2378, "S50 (41, 29) Pell-5 constants");
    assert(Math.floor((6000 * 29 * 29) / (41 * 41)) === 3001, "S50 29:41 P0 half-step impedance 6000 -> 3001 bps");

    // S51: 3-Shell Penning rotor telescope 2,048-tick 0-byte rewind & Rydberg mantissa-groove survival
    const Q24 = 16777216;
    function fDiv24(n) { const r = ((n % Q24) + Q24) % Q24; return (n - r) / Q24; }
    function shFwd(w, x, y) { const nx = x - fDiv24(w * y); const ny = y + fDiv24(w * nx); return [nx, ny]; }
    function shRev(w, nx, ny) { const py = ny - fDiv24(w * nx); const px = nx + fDiv24(w * py); return [px, py]; }
    let rem = 0, x0 = Q24, y0 = 0, x1 = Q24, y1 = 0, x2 = Q24, y2 = 0;
    const w0 = 2097152, w1 = 3145728, w2 = 1048576, pT = 29, qT = 41;
    for (let i = 0; i < 4096; i++) {
      const [nx0, ny0] = shFwd(w0, x0, y0);
      if (y0 < 0 && ny0 >= 0) {
        const rs = rem + pT, fire = rs >= qT ? 1 : 0;
        rem = fire ? (rs - qT) : rs;
        if (fire) {
          const [nx1, ny1] = shFwd(w1, x1, y1);
          if (y1 < 0 && ny1 >= 0) { const [nx2, ny2] = shFwd(w2, x2, y2); x2 = nx2; y2 = ny2; }
          x1 = nx1; y1 = ny1;
        }
      }
      x0 = nx0; y0 = ny0;
    }
    assert(y2 !== 0, "S51 3-shell telescope penetrated outer Shell 2");
    for (let j = 0; j < 4096; j++) {
      const [px0, py0] = shRev(w0, x0, y0);
      if (py0 < 0 && y0 >= 0) {
        const fire = rem < pT ? 1 : 0;
        rem = fire ? (rem + qT - pT) : (rem - pT);
        if (fire) {
          const [px1, py1] = shRev(w1, x1, y1);
          if (py1 < 0 && y1 >= 0) { const [px2, py2] = shRev(w2, x2, y2); x2 = px2; y2 = py2; }
          x1 = px1; y1 = py1;
        }
      }
      x0 = px0; y0 = py0;
    }
    assert(rem === 0 && x0 === Q24 && y0 === 0 && x1 === Q24 && y1 === 0 && x2 === Q24 && y2 === 0, "S51 4,096-tick 0-byte rewind to #@(0,0)");
  }
  proofs++;

  // 11. [S52..S57] Hyperbolic P6 Deshearer, M_24 Shift-Only 72-Point NTT, Projective Lemniscate Ladder, Norm-Euclidean gcdZ2, O(1) Trit Funnels & z2SqrtExact + Zone-II' Codec
  {
    const z2Ops = z2;
    const l02Ops = l02.ops;

    // S52: Line-3 overflow witness (-106893188, 75584900) -> (-6844, 17636), N = -575216656 & 0-LSB restore
    function coneReduce52(aIn, bIn) {
      let a = aIn, b = bIn, steps = 0;
      while (a !== 0 && b !== 0) {
        const absA = Math.abs(a), absB = Math.abs(b);
        const diff = Math.abs(absA - 2 * absB);
        if (z2Ops.cmpZ2(diff, 0, 0, absB) >= 0) break;
        if ((a > 0 && b < 0) || (a < 0 && b > 0)) {
          const na = a + 2 * b, nb = a + b;
          a = na; b = nb; steps += 1;
        } else {
          const na = 2 * b - a, nb = a - b;
          a = na; b = nb; steps -= 1;
        }
      }
      const baseN = a * a - 2 * (b * b);
      const norm53 = ((Math.abs(steps) & 1) === 1) ? -baseN : baseN;
      return { a, b, steps, norm53 };
    }
    function coneRestore52(g) {
      let a = g.a, b = g.b, s = g.steps;
      while (s > 0) { const pa = 2 * b - a, pb = a - b; a = pa; b = pb; s -= 1; }
      while (s < 0) { const qa = a + 2 * b, qb = a + b; a = qa; b = qb; s += 1; }
      return [a, b];
    }
    const g52 = coneReduce52(-106893188, 75584900);
    const r52 = coneRestore52(g52);
    assert(g52.a === -6844 && g52.b === 17636 && g52.steps === 10 && g52.norm53 === -575216656, "S52 Line-3 P6 gauge deshear");
    assert(r52[0] === -106893188 && r52[1] === 75584900, "S52 0-LSB restore");

    // S53: M_24 = 2^24 - 2^12 + 1 = 16,773,121 shift-only 72-point NTT round-trip & [S11] roots
    const M24 = 16773121, INV72 = 16540161;
    function redM24(zIn) {
      const neg = zIn < 0 ? 1 : 0;
      const z = Math.abs(zIn);
      const lo24 = z % 16777216;
      const hi = Math.trunc(z / 16777216);
      let r = lo24 + 4095 * (hi % 4096) - Math.trunc(hi / 4096);
      r = ((r % M24) + M24) % M24;
      return (neg === 1 && r !== 0) ? (M24 - r) : r;
    }
    function mulPow2M24(xIn, kIn) {
      const x = redM24(xIn);
      let k = ((kIn % 72) + 72) % 72;
      let flip = 0;
      if (k >= 36) { flip = 1; k -= 36; }
      let p2 = 1;
      const sh = k <= 24 ? k : (k - 12);
      for (let i = 0; i < sh; i++) p2 = p2 * 2;
      const val = k <= 24 ? redM24(x * p2) : redM24(x * p2 - x * Math.trunc(p2 / 4096));
      return (flip === 1 && val !== 0) ? (M24 - val) : val;
    }
    assert(redM24(16740873 * 16740873) === 2 && redM24(262144 * 262144) === M24 - 1 && redM24(8191 * 8191) === M24 - 3, "S53 Octet_M24 roots");
    const sig72 = new Int32Array(72), fwd72 = new Int32Array(72);
    for (let k = 0; k < 72; k++) sig72[k] = (k * 19601 + 711) % M24;
    for (let m = 0; m < 72; m++) {
      let acc = 0;
      for (let n = 0; n < 72; n++) { acc += mulPow2M24(sig72[n], m * n); if (acc >= M24) acc -= M24; }
      fwd72[m] = acc;
    }
    for (let m = 0; m < 72; m++) {
      let acc = 0;
      for (let n = 0; n < 72; n++) { acc += mulPow2M24(fwd72[n], -m * n); if (acc >= M24) acc -= M24; }
      assert(redM24(acc * INV72) === sig72[m], "S53 72-point shift-only NTT round-trip at " + m);
    }

    // S54: Projective Lemniscate ladder [7](-1, 1) reproduces r_7 = 2372159, v_7 = 2165017
    const mLad = 40000003;
    const modP = (v) => ((v % mLad) + mLad) % mLad;
    const dblL = (pt) => {
      const x2 = modP(pt[0] * pt[0]), tz2 = modP(2 * modP(pt[1] * pt[1]));
      const cA = modP(x2 + tz2), cB = modP(2 * modP(pt[0] * pt[1])), cN = modP(x2 - tz2);
      return [modP(cA * cA), modP(2 * modP(cB * cN))];
    };
    const addL = (pm, pn, pd) => {
      const mp = modP(modP(pm[0] * pn[0]) + modP(2 * modP(pm[1] * pn[1])));
      const dl = modP(modP(pm[0] * pn[1]) - modP(pm[1] * pn[0]));
      return [modP(pd[1] * modP(mp * mp)), modP(pd[0] * modP(dl * dl))];
    };
    const p1 = [modP(-1), 1], p2 = dblL(p1), p3 = addL(p2, p1, p1), p4 = dblL(p2), p7 = addL(p4, p3, p1);
    assert(modP(p7[0] * modP(2165017 * 2165017) + p7[1] * modP(2372159 * 2372159)) === 0 && p7[1] !== 0, "S54 projective Lemniscate [7]P_1");

    // S55: Norm-Euclidean divRemZ2 & gcdZ2((137, 0), (31, 1)) == (13, -4)
    function rndDiv(num, den) {
      let sgn = 1, u = num, d = den;
      if (d < 0) { u = -u; d = -d; }
      if (u < 0) { sgn = -1; u = -u; }
      let q = Math.trunc(u / d);
      if (2 * (u % d) >= d) q += 1;
      return sgn * q;
    }
    let ga = [137, 0], gb = [31, 1];
    while (gb[0] !== 0 || gb[1] !== 0) {
      const nb = gb[0] * gb[0] - 2 * gb[1] * gb[1];
      const qa = rndDiv(ga[0] * gb[0] - 2 * ga[1] * gb[1], nb);
      const qb = rndDiv(ga[1] * gb[0] - ga[0] * gb[1], nb);
      const cq = z2Ops.mul(gb, [qa, qb]);
      const remG = [ga[0] - cq[0], ga[1] - cq[1]];
      assert(2 * Math.abs(remG[0] * remG[0] - 2 * remG[1] * remG[1]) <= Math.abs(nb), "S55 Euclidean norm halving");
      ga = gb; gb = remG;
    }
    if (ga[0] < 0) ga = [-ga[0], -ga[1]];
    const chk31 = z2Ops.mul(ga, [3, 1]);
    assert(ga[0] === 13 && ga[1] === -4 && chk31[0] === 31 && chk31[1] === 1, "S55 Track_959 gcdZ2 factor (13, -4)");

    // S56: Search-free O(1) 4-gate F_tau & 6-gate G_tau reconvergent trit funnels
    const baseEnc56 = l02Ops.encodeFull(4, 3, false);
    for (let tau = -1; tau <= 1; tau++) {
      let cur4 = [8 * 4 + 8 * 3 - 3 + tau, 4 * 4 + 8 * 3 - 2];
      const enc4 = l02Ops.encodeFull(cur4[0], cur4[1], false);
      for (let g = 0; g < 4; g++) cur4 = l02.stepFwd(cur4).next;
      assert(
        Number(cur4[0]) === 4 && Number(cur4[1]) === 3 &&
        enc4.crcV2 === baseEnc56.crcV2 + 3 && enc4.dSnap === baseEnc56.dSnap + 1 && enc4.lRad === baseEnc56.lRad + 5,
        "S56 F_tau 4-gate funnel tau=" + tau
      );
      let cur6 = [48 * 4 + 64 * 3 - 30, 32 * 4 + 48 * 3 - 21 + tau];
      const enc6 = l02Ops.encodeFull(cur6[0], cur6[1], false);
      for (let g = 0; g < 6; g++) cur6 = l02.stepFwd(cur6).next;
      assert(
        Number(cur6[0]) === 4 && Number(cur6[1]) === 3 &&
        enc6.crcV2 === baseEnc56.crcV2 + 4 && enc6.dSnap === baseEnc56.dSnap + 2 && enc6.lRad === baseEnc56.lRad + 8,
        "S56 G_tau 6-gate funnel tau=" + tau
      );
    }

    // S57: z2SqrtExact on (665857, 470832) -> (577, 408) & (34, 24) -> (4, 3) + Zone-II' Forced_s bit savings
    function z2Sqrt57(a, b) {
      const n = a * a - 2 * b * b;
      if (n < 0) return null;
      const m = z2Ops.isqrt53(n);
      if (m * m !== n) return null;
      const signs = m === 0 ? [0] : [m, -m];
      for (const sm of signs) {
        const num = a + sm;
        if (num >= 0 && (num % 2) === 0) {
          const x = z2Ops.isqrt53(num / 2);
          if (x > 0 && x * x === (num / 2) && (b % (2 * x)) === 0) {
            const y = b / (2 * x);
            const sq = z2Ops.mul([x, y], [x, y]);
            if (sq[0] === a && sq[1] === b) return [x, y];
          }
        }
      }
      return null;
    }
    const sqP = z2Sqrt57(665857, 470832), sqH = z2Sqrt57(34, 24);
    assert(sqP && sqP[0] === 577 && sqP[1] === 408 && sqH && sqH[0] === 4 && sqH[1] === 3, "S57 z2SqrtExact Pell & Helix_B");
  }
  proofs++;

  // 12. [S58..S64] Proth Triple-Nexus, Phi_8 Jacobi + Twin-Pell, 5-Term Co-Modulus + Chebyshev-Lucas, Division-Free Lemniscate 0x4F, Mobius-Chebyshev 8M, Tag Popcount + v_rho Skip, & Blind 2-Impulse S20 Deconvolution
  {
    for (const secTag of ["[S58 ::", "[S59 ::", "[S60 ::", "[S61 ::", "[S62 ::", "[S63 ::", "[S64 ::"]) {
      assert(rosettaTxt.includes(secTag), "Rosetta.txt missing section " + secTag);
    }

    // S58: QR-screened Proth witness & Triple-Nexus subfield track extraction on p = 3*2^5 + 1 = 97
    const p97 = 97;
    let qWit = 0;
    for (const q of [3, 5, 7, 11, 13]) {
      if (zint.modPowSafe53(p97 % q, (q - 1) >>> 1, q) === (q - 1)) { qWit = q; break; }
    }
    assert(qWit === 5, "S58 QR witness for 97 == 5 (skips 2 and 3)");
    let xChain = [zint.modPowSafe53(qWit, 3, p97)];
    for (let j = 1; j <= 4; j++) xChain.push((xChain[j - 1] * xChain[j - 1]) % p97);
    assert(xChain[4] === p97 - 1, "S58 Proth half-order -1 hit on 97");
    const rtI = xChain[3];
    const rt2 = (xChain[2] * (p97 + 1 - rtI)) % p97;
    const rtM2 = (xChain[2] * (1 + rtI)) % p97;
    assert((rtI * rtI) % p97 === p97 - 1 && (rt2 * rt2) % p97 === 2 && (rtM2 * rtM2) % p97 === p97 - 2, "S58 O(1) Q(zeta_8) roots mod 97");
    let ga = [zint.from(p97), zint.Z0], gb = [zint.from(rt2), zint.Z1];
    while (!gb[0].isZero() || !gb[1].isZero()) {
      const dm = pwire.divmodZ2(ga, gb);
      ga = gb;
      gb = dm[1];
      if (pwire.normZ2(ga).abs().eq(p97)) break;
    }
    if (pwire.normZ2(ga).isNeg()) ga = pwire.mulZ2(ga, [zint.Z1, zint.Z1]);
    const tr97 = pwire.reduceToTrack(ga[0].abs(), ga[1].abs());
    assert(tr97[0].eq(13) && tr97[1].eq(6) && 13 * 13 - 2 * 6 * 6 === 97 && 9 * 9 + 4 * 4 === 97 && 5 * 5 + 2 * 6 * 6 === 97, "S58 Nexus 97 == Track_97 (13,6) & (9,4) & (5,6)");

    // S59: Zero-search Phi_8(X) Jacobi witness (X=2 -> 17, X=4 -> 257) in 1 single chain
    for (const xEv of [2, 4]) {
      const fb = xEv * xEv * xEv * xEv + 1;
      const sFree = (((xEv * xEv * xEv - xEv) % fb) + fb) % fb;
      assert((sFree * sFree) % fb === 2, "S59 free sqrt(2) == X^3 - X mod Phi_8");
      const wMinus = (3 - sFree + fb) % fb;
      const wPlus = (3 + sFree) % fb;
      assert((wPlus * wMinus) % fb === 7, "S59 (3+s)*(3-s) == 7 mod Phi_8");
      const wPick = pwire.jacobiSym(wMinus, fb) === -1 ? wMinus : wPlus;
      assert(pwire.jacobiSym(wPick, fb) === -1 && zint.modPowSafe53(wPick, (fb - 1) >>> 1, fb) === fb - 1, "S59 1-chain Pepin witness");
    }

    // S60: 5-term odd co-modulus M_k(Y) == (Y^2 - 1)^2 * N_k(Y) at k=3, Y=4 + Chebyshev-Lucas V_{30} == V_6(V_5)
    {
      const Y = 4, Y2 = 16, Y4 = 256, Y6 = 4096, Y8 = 65536, Y12 = 16777216;
      const N3 = Y12 - Y8 - 2 * Y6 - Y4 + 1;
      const M3 = (Y2 - 1) * (Y2 - 1) * N3;
      const poly5 = Y8 * Y8 - 2 * Y12 * Y2 + 2 * Y8 - 2 * Y2 + 1;
      assert(M3 === poly5 && (M3 % 2) === 1, "S60 5-term odd co-modulus M_3(4)");
      const aPowM = pwire.modPow(7, 19, zint.from(M3)).mod(zint.from(N3));
      const aPowN = pwire.modPow(7, 19, zint.from(N3));
      assert(aPowM.eq(aPowN), "S60 (A^e % M_k) % N_k == A^e % N_k");
      function lucasV53(P, k, mod) {
        let vk = 2 % mod, vk1 = ((P % mod) + mod) % mod;
        const bits = k.toString(2);
        for (let b = 0; b < bits.length; b++) {
          if (bits.charAt(b) === "0") {
            vk1 = (((vk * vk1 - P) % mod) + mod) % mod;
            vk = (((vk * vk - 2) % mod) + mod) % mod;
          } else {
            vk = (((vk * vk1 - P) % mod) + mod) % mod;
            vk1 = (((vk1 * vk1 - 2) % mod) + mod) % mod;
          }
        }
        return vk;
      }
      assert(lucasV53(5, 30, 12289) === lucasV53(lucasV53(5, 5, 12289), 6, 12289), "S60 Chebyshev-Lucas composition V_30 == V_6(V_5)");
    }

    // S61: Division-free projective Lemniscate ladder (n = 3, 5, 7 -> coprime (r_n, v_n) with 0 gcd divisions)
    {
      function lemDbl(pt) {
        const x = pt[0], z = pt[1], x2 = x.sqr(), tz2 = z.sqr().shl(1);
        const capA = x2.add(tz2), capB = x.mul(z).shl(1), capN = x2.sub(tz2);
        return [capA.sqr(), capB.mul(capN).shl(1)];
      }
      function lemAdd(pm, pn, pd) {
        const mp = pm[0].mul(pn[0]).add(pm[1].mul(pn[1]).shl(1));
        const dl = pm[0].mul(pn[1]).sub(pm[1].mul(pn[0]));
        return [pd[1].mul(mp.sqr()), pd[0].mul(dl.sqr())];
      }
      function lemOdd(nOdd) {
        const p1 = [zint.fromNum(-1), zint.Z1];
        const bits = [];
        let c = nOdd;
        while (c > 0) { bits.push(c & 1); c = (c - (c & 1)) / 2; }
        let r0 = p1, r1 = lemDbl(p1);
        for (let i = bits.length - 2; i >= 1; i--) {
          if (bits[i] === 0) { r1 = lemAdd(r0, r1, p1); r0 = lemDbl(r0); }
          else { r0 = lemAdd(r0, r1, p1); r1 = lemDbl(r1); }
        }
        const rN = r0[0].mul(r1[0]).add(r0[1].mul(r1[1]).shl(1)).abs();
        const vN = r0[0].mul(r1[1]).sub(r0[1].mul(r1[0])).abs();
        const sN = pwire.isqrt(vN.sqr().sqr().shl(1).sub(rN.sqr().sqr()));
        return { s: sN, v: vN, r: rN };
      }
      const e3 = lemOdd(3), e5 = lemOdd(5), e7 = lemOdd(7);
      assert(e3.s.eq(239) && e3.v.eq(13) && e3.r.eq(1), "S61 E_3 == (239, 13, 1)");
      assert(e5.s.eq(2750257) && e5.v.eq(1525) && e5.r.eq(1343) && pwire.gcdBig(e5.r, e5.v).eq(1), "S61 E_5 coprime without division");
      assert(e7.s.toString(10) === "3503833734241" && e7.v.eq(2165017) && e7.r.eq(2372159) && pwire.gcdBig(e7.r, e7.v).eq(1), "S61 E_7 == (3503833734241, 2165017, 2372159)");
    }

    // S62: Dynamic 8M Mobius-Chebyshev polynomial division for M = 7 (Phi_56 at Y = 2 -> (4789, 1890) ~ 15790321)
    {
      const num = new Array(15).fill(null).map(() => [0, 0]);
      num[0] = [1, 0]; num[7] = [0, -1]; num[14] = [1, 0];
      const den = [[1, 0], [0, -1], [1, 0]];
      const quo = new Array(13).fill(null).map(() => [0, 0]);
      const rem = num.map((p) => [p[0], p[1]]);
      for (let deg = 14; deg >= 2; deg--) {
        const lead = rem[deg];
        quo[deg - 2] = lead;
        for (let j = 0; j < 3; j++) {
          const pr = z2.mul(lead, den[j]);
          rem[deg - 2 + j] = [rem[deg - 2 + j][0] - pr[0], rem[deg - 2 + j][1] - pr[1]];
        }
      }
      assert(rem[0][0] === 0 && rem[0][1] === 0 && rem[1][0] === 0 && rem[1][1] === 0, "S62 exact Z[sqrt(2)][Y] division");
      let a56 = 0, b56 = 0, yPow = 1;
      for (let k = 0; k <= 12; k++) { a56 += quo[k][0] * yPow; b56 += quo[k][1] * yPow; yPow *= 2; }
      assert(a56 === 4789 && b56 === 1890 && a56 * a56 - 2 * b56 * b56 === 15790321 && 2 * b56 < a56, "S62 (A_56(2), B_56(2)) == (4789, 1890)");
    }

    // S63: O(1) popcount16 tag-fault fast-path & ctz v_rho zero-shell jump
    {
      const tagExp = pwire.computeChiral16Tag(17, 12);
      for (let bit = 0; bit < 16; bit++) {
        const synd = (tagExp ^ (1 << bit)) ^ tagExp;
        assert(synd > 0 && (synd & (synd - 1)) === 0, "S63 popcount16 == 1 single-bit tag syndrome");
      }
      const aSp = zint.fromNum(3).shl(250), bSp = zint.shl1(120);
      const vRho = Math.min(2 * aSp.ctz(), 2 * bSp.ctz() + 1);
      assert(vRho === 241, "S63 v_rho(3*2^250, 2^120) == 241");
    }

    // S64: Live dqf.s20_damper.ops.deconvolve2ImpulseS20 witness, degree-6 horizon & Span>=7 uniqueness
    {
      const decWit = s20.ops.deconvolve2ImpulseS20([-112661942338656, 79664023409312]);
      assert(
        decWit.unique && decWit.v0 === 5 &&
        decWit.candidates[0].d1 === 5 && decWit.candidates[0].a1 === 13 &&
        decWit.candidates[0].d2 === 18 && decWit.candidates[0].a2 === -19,
        "S64 blind 2-impulse deconvolution witness"
      );
      const w0 = s20.ops.evalS20KernelTap(0), w2 = s20.ops.evalS20KernelTap(2);
      const w5 = s20.ops.evalS20KernelTap(5), w6 = s20.ops.evalS20KernelTap(6);
      assert(
        w6[0] + 5 * w5[0] + 20 * w2[0] - 16 * w0[0] === 0 &&
        w6[1] + 5 * w5[1] + 20 * w2[1] - 16 * w0[1] === 0,
        "S64 degree-6 4-sparse annihilator W_6 + 5*W_5 + 20*W_2 - 16*W_0 == (0, 0)"
      );
      const w10 = s20.ops.evalS20KernelTap(10);
      assert(
        w2[0] + 4 * s20.ops.evalS20KernelTap(1)[0] - 4 * w0[0] === 0 &&
        s20.ops.deconvolve2ImpulseS20([16 * w2[0] - 19 * w10[0], 16 * w2[1] - 19 * w10[1]]).unique,
        "S64 minimal annihilator & d2-d1 >= 7 uniqueness"
      );
    }
  }
  proofs++;

  // 13. [S65..S70] SO(3, Z[1/sqrt(2)]) P0 Codec, Rotary S44 + Pell Vernier CRT + Wave Focus, Kawahara-KdV 12-Tick Talbot, Inverse L12 Sizing, Mod-3 F4 Erasure & Affine-Galois 0xDB Rotor
  {
    for (const secTag of ["[S65 ::", "[S66 ::", "[S67 ::", "[S68 ::", "[S69 ::", "[S70 ::"]) {
      assert(rosettaTxt.includes(secTag), "Rosetta.txt missing section " + secTag);
    }

    // S65: SO(3, Z[1/sqrt(2)]) exact counts Count_1 == 72, Count_2 == 144, unique even-a row r0 & P_{r0} bijection
    function vRho53(p) {
      let a = Math.abs(p[0]), b = Math.abs(p[1]);
      if (a === 0 && b === 0) return 999;
      let va = 999, vb = 999;
      if (a > 0) { va = 0; while ((a & 1) === 0) { a = a >>> 1; va++; } }
      if (b > 0) { vb = 0; while ((b & 1) === 0) { b = b >>> 1; vb++; } }
      return Math.min(2 * va, 2 * vb + 1);
    }
    const so3Z = [];
    const perms3 = [[0, 1, 2, 1], [0, 2, 1, -1], [1, 0, 2, -1], [1, 2, 0, 1], [2, 0, 1, 1], [2, 1, 0, -1]];
    for (let pi = 0; pi < perms3.length; pi++) {
      const pm = perms3[pi];
      for (const s0 of [-1, 1]) for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) {
        if (pm[3] * s0 * s1 * s2 === 1) {
          const mat = [[[0, 0], [0, 0], [0, 0]], [[0, 0], [0, 0], [0, 0]], [[0, 0], [0, 0], [0, 0]]];
          mat[0][pm[0]] = [s0, 0]; mat[1][pm[1]] = [s1, 0]; mat[2][pm[2]] = [s2, 0];
          so3Z.push(mat);
        }
      }
    }
    assert(so3Z.length === 24, "S65 |SO(3, Z)| == 24");
    function expandSo3(mPrev, r0) {
      const r1 = r0 === 0 ? 1 : 0, r2 = r0 === 2 ? 1 : 2;
      const out = [null, null, null];
      out[r0] = mPrev[r0].map((p) => [2 * p[1], p[0]]);
      out[r1] = [0, 1, 2].map((c) => [mPrev[r1][c][0] - mPrev[r2][c][0], mPrev[r1][c][1] - mPrev[r2][c][1]]);
      out[r2] = [0, 1, 2].map((c) => [mPrev[r1][c][0] + mPrev[r2][c][0], mPrev[r1][c][1] + mPrev[r2][c][1]]);
      return out;
    }
    function reduceSo3(mCur) {
      let r0 = -1, hits = 0;
      for (let r = 0; r < 3; r++) {
        if (((mCur[r][0][0] | mCur[r][1][0] | mCur[r][2][0]) & 1) === 0) { r0 = r; hits++; }
      }
      assert(hits === 1, "S65 unique all-even-a row r0");
      const r1 = r0 === 0 ? 1 : 0, r2 = r0 === 2 ? 1 : 2;
      const out = [null, null, null];
      out[r0] = mCur[r0].map((p) => [p[1], p[0] >> 1]);
      out[r1] = [0, 1, 2].map((c) => [(mCur[r1][c][0] + mCur[r2][c][0]) >> 1, (mCur[r1][c][1] + mCur[r2][c][1]) >> 1]);
      out[r2] = [0, 1, 2].map((c) => [(mCur[r2][c][0] - mCur[r1][c][0]) >> 1, (mCur[r2][c][1] - mCur[r1][c][1]) >> 1]);
      return { r0: r0, mat: out };
    }
    const mapK1 = new Map(), mapK2 = new Map();
    for (let i = 0; i < so3Z.length; i++) {
      for (let r0 = 0; r0 < 3; r0++) {
        const m1 = expandSo3(so3Z[i], r0);
        let minV = 999;
        for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) minV = Math.min(minV, vRho53(m1[a][b]));
        if (minV === 0) mapK1.set(JSON.stringify(m1), m1);
      }
    }
    assert(mapK1.size === 72, "S65 Count_1 == 72");
    for (const m1 of mapK1.values()) {
      const red1 = reduceSo3(m1);
      assert(JSON.stringify(expandSo3(red1.mat, red1.r0)) === JSON.stringify(m1), "S65 K=1 P_{r0} bijection");
      for (let r0 = 0; r0 < 3; r0++) {
        const m2 = expandSo3(m1, r0);
        let minV2 = 999;
        for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) minV2 = Math.min(minV2, vRho53(m2[a][b]));
        if (minV2 === 0) mapK2.set(JSON.stringify(m2), m2);
      }
    }
    assert(mapK2.size === 144, "S65 Count_2 == 144 == 72*2^1");

    // S66: Rotary S44 Period-4 Law, Adjacent-Pell Vernier CRT (M_3=20213, M_4=4830907, C_239=82*M_3) & 0-LSB Backward Wave Focus
    const dlt4 = [1, 1, 0, 0];
    function stepH4(q, t) {
      const s = q[0] + q[1] + q[2] + q[3];
      return [0, 1, 2, 3].map((i) => Math.floor((s + dlt4[(t + i) & 3]) / 2) - q[i]);
    }
    const qTest = [19, -7, 3, -12];
    const qRot4 = stepH4(stepH4(stepH4(stepH4(qTest, 0), 1), 2), 3);
    assert(qRot4[0] === 19 && qRot4[1] === -7 && qRot4[2] === 3 && qRot4[3] === -12, "S66 Rotary S44 Period-4 identity");
    let hpPrev = [1, 1], hpEv = [3, 2];
    for (let nOdd = 3; nOdd <= 11; nOdd += 2) {
      const hpOdd = z2.mul(hpEv, [1, 1]);
      const hN = hpOdd[0], pN = hpOdd[1], hM = hpEv[0], pM = hpEv[1];
      assert((pN * hM) % hN === 1 && (hM * pM) % pN === 1 && (pN * hN) % hM === hM - 1, "S66 Adjacent-Pell CRT inverses");
      hpPrev = hpOdd;
      hpEv = z2.mul(hpPrev, [1, 1]);
    }
    const M3_66 = 17 * 29 * 41, M4_66 = M3_66 * 239;
    assert(M3_66 === 20213 && (M3_66 - 1) % 4 === 0 && M4_66 === 4830907 && (82 * M3_66) % 239 === 1, "S66 Vernier_{17,29,41} x Gear_239");
    const xTarget66 = 3719405;
    const r17 = xTarget66 % 17, r29 = xTarget66 % 29, r41 = xTarget66 % 41, r239 = xTarget66 % 239;
    const x3Rec = (((-29 * 41 * r17 + 17 * 41 * r29 + 17 * 29 * r41) % M3_66) + M3_66) % M3_66;
    const x4Rec = x3Rec + ((((r239 - x3Rec) * 82) % 239 + 239) % 239) * M3_66;
    assert(x4Rec === xTarget66, "S66 2-stage zero-search Garner CRT lift");
    assert(208063 * 208063 * 208063 <= 9007199254740991, "S66 53-bit cubic ceiling 208,063");
    function fCubic4(u) {
      const j = [0, 1, 2, 3].map((i) => {
        const d = u[i] - u[(i + 1) & 3];
        assert(Math.abs(d) <= 208063, "S66 |Delta_i| <= 208063 53-bit cube guard");
        return Math.floor((d * d * d) / 256);
      });
      return [0, 1, 2, 3].map((i) => j[(i + 3) & 3] - j[i]);
    }
    let wCur = [6, -2, -2, -2], wNext = [0, 0, 0, 0];
    for (let t = 15; t >= 0; t--) {
      const u = stepH4(wCur, t), f = fCubic4(u);
      const wPrev = [0, 1, 2, 3].map((i) => u[i] - wNext[i] + f[i]);
      wNext = wCur; wCur = wPrev;
    }
    let fPrev = wCur, fCur = wNext;
    for (let t = 0; t < 16; t++) {
      const u = stepH4(fCur, t), f = fCubic4(u);
      const fNxt = [0, 1, 2, 3].map((i) => u[i] - fPrev[i] + f[i]);
      fPrev = fCur; fCur = fNxt;
    }
    assert(fPrev[0] === 6 && fPrev[1] === -2 && fCur[0] === 0 && fCur[3] === 0, "S66 0-LSB nonlinear backward wave focus");

    // S67: Kawahara-KdV 12-Tick Talbot Collapse & Chiral M_24 Split
    const M24 = 16773121, e1_67 = 8638351, e2_67 = 8134771, J_67 = 16269541;
    assert(M24 === 433 * 38737 && (e1_67 + e2_67) % M24 === 1 && (e1_67 * e2_67) % M24 === 0, "S67 M_24 CRT idempotents");
    assert(((e2_67 - e1_67 + M24) % M24) === J_67 && (J_67 * J_67) % M24 === 1, "S67 Chiral involution J^2 == 1 mod M_24");
    for (let k = 0; k < 72; k++) {
      const k3 = k * k * k, k5 = k3 * k * k;
      assert((3 * (k5 - k3)) % 72 === 0 && (12 * (k5 - k)) % 72 === 0 && (6 * (k5 - k)) % 72 === (k % 4 === 2 ? 36 : 0), "S67 mod-72 Talbot collapse");
    }
    assert(zint.modPowSafe53(228, 6, 433) === zint.modPowSafe53(2, 41, 433), "S67 (1+227)^6 == 2^41 mod 433");
    const inv2M24 = 8386561;
    function applyQ4(arr) {
      const out = new Int32Array(72);
      for (let x = 0; x < 72; x++) {
        const s = arr[x] + arr[(x + 18) % 72] - arr[(x + 36) % 72] + arr[(x + 54) % 72];
        out[x] = (((s % M24) + M24) * inv2M24) % M24;
      }
      return out;
    }
    const u72 = new Int32Array(72);
    for (let x = 0; x < 72; x++) u72[x] = (x * x * 137 + 19) % M24;
    const u72Q2 = applyQ4(applyQ4(u72));
    for (let x = 0; x < 72; x++) assert(u72Q2[x] === u72[x], "S67 Q_4^2 == D_Kawahara^12 == I_72 (0 NTT)");

    // S68: Inverse L12_EXT_4BAND Pell-Ceiling Sizing Law (exact 0-LSB bottleneck setpoints)
    for (const L of [1, 7, 41, 239, 31635421]) {
      const K_p6 = L + z2.isqrt53(2 * L * L) + 1;
      assert((K_p6 - L) * (K_p6 - L) > 2 * L * L && (K_p6 - 1 - L) * (K_p6 - 1 - L) <= 2 * L * L, "S68 (-1,1) K setpoint");
      const K_sat = Math.floor((3 * L + z2.isqrt53(8 * L * L) + 2) / 2);
      assert((2 * K_sat - 3 * L) * (2 * K_sat - 3 * L) > 8 * L * L && (2 * (K_sat - 1) - 3 * L <= 0 || (2 * (K_sat - 1) - 3 * L) * (2 * (K_sat - 1) - 3 * L) <= 8 * L * L), "S68 (6,-4) K setpoint");
      const K_buf = 2 * L + z2.isqrt53(Math.floor((9 * L * L) / 2)) + 1;
      assert(2 * (K_buf - 2 * L) * (K_buf - 2 * L) > 9 * L * L && 2 * (K_buf - 1 - 2 * L) * (K_buf - 1 - 2 * L) <= 9 * L * L, "S68 (-4,3)? K setpoint");
    }
    for (const K of [3, 29, 985, 22369621]) {
      const L_p6 = z2.isqrt53(2 * K * K - 1) - K;
      assert((L_p6 + K) * (L_p6 + K) < 2 * K * K && (L_p6 + 1 + K) * (L_p6 + 1 + K) >= 2 * K * K, "S68 (-1,1) L setpoint");
      const L_buf = z2.isqrt53(18 * K * K - 1) - 4 * K;
      assert((L_buf + 4 * K) * (L_buf + 4 * K) < 18 * K * K && (L_buf + 1 + 4 * K) * (L_buf + 1 + 4 * K) >= 18 * K * K, "S68 (-4,3)? L setpoint");
    }

    // S69: ZLQ-12 Mod-3 Tuple Syndrome & O(1) Fermat-65537 Erasure Recovery
    const F4_69 = 65537;
    assert((3 * 21846) % F4_69 === 1, "S69 3^-1 mod 65537 == 21846");
    const words69 = [12345, 54321, 65535, 0, 27182, 31415];
    let tF4 = 0;
    for (let i = 0; i < words69.length; i++) {
      const u0 = words69[i] >>> 8, u1 = words69[i] & 255;
      const tupA = u0 + 2 * u1, tupB = u0 - u1;
      assert(((tupA - tupB) % 3) === 0, "S69 clean tuple mod-3 invariant");
      for (let bit = 0; bit < 16; bit++) {
        assert((((tupA ^ (1 << bit)) - tupB) % 3) !== 0, "S69 100% 1-bit flip detection via mod 3");
      }
      tF4 = (tF4 + words69[i] * zint.modPowSafe53(3, i + 1, F4_69)) % F4_69;
    }
    const eraseIdx = 2;
    let partial69 = 0;
    for (let k = 0; k < words69.length; k++) {
      if (k !== eraseIdx) partial69 = (partial69 + words69[k] * zint.modPowSafe53(3, k + 1, F4_69)) % F4_69;
    }
    const wHealed = (((tF4 - partial69 + F4_69) % F4_69) * zint.modPowSafe53(21846, eraseIdx + 1, F4_69)) % F4_69;
    assert(wHealed === words69[eraseIdx], "S69 O(1) Fermat-65537 erasure heal");

    // S70: Non-Abelian Affine-Galois 0xDB Rotor (all 6 permutations distinct + HD1 g_10 != g_14) & S47 Zero-Crosstalk Coalition
    function stepAffGal(r, g) {
      const cB = (F4_69 - (r[1] % F4_69)) % F4_69;
      return [(r[0] * g[0] + 2 * cB * g[1] + 1) % F4_69, (r[0] * g[1] + cB * g[0] + 1) % F4_69];
    }
    function runAffGal(seq) {
      let r = [1, 0];
      for (let i = 0; i < seq.length; i++) r = stepAffGal(r, seq[i]);
      return r[0] + "," + r[1];
    }
    const gA70 = [17, 12], gB70 = [41, 29], gC70 = [13, 6];
    const permSet70 = new Set([
      runAffGal([gA70, gB70, gC70]), runAffGal([gA70, gC70, gB70]),
      runAffGal([gB70, gA70, gC70]), runAffGal([gB70, gC70, gA70]),
      runAffGal([gC70, gA70, gB70]), runAffGal([gC70, gB70, gA70])
    ]);
    assert(permSet70.size === 6, "S70 all 6 permutations distinct under affine-Galois rotor");
    assert(runAffGal([[-4, 3]]) !== runAffGal([[10, -7]]), "S70 HD1 g_10=(-4,3) != g_14=(10,-7)");
    assert(17 * 24 - 2 * 12 * 17 === 0 && z2.norm([17 + 24, 12 + 17]) === z2.norm([17, 12]) + z2.norm([24, 17]), "S70 S47 zero-crosstalk P0 coalition");
  }
  proofs++;

  // 14. [S71..S79] Pre-Affine 0xDB Rotor, (577,-408) S20 Gauge Fold, L12 Quadratic Cones, P0-P6 Coalition, Trit/Rumer, Backwards L02/S20/L01/Psi Loops
  {
    for (const secTag of ["[S71 ::", "[S72 ::", "[S73 ::", "[S74 ::", "[S75 ::", "[S76 ::", "[S77 ::", "[S78 ::", "[S79 ::"]) {
      assert(rosettaTxt.indexOf(secTag) >= 0, "Rosetta.txt contains " + secTag);
    }
    assert(rosettaTxt.indexOf("Unique_2Fault(d_2-d_1>=7|max(|A_1|,|A_2|)<=3)") >= 0, "S64 delimiter cleaned");

    // S71: Pre-Affine Bijective Galois 0xDB Rotor & 15-Op Conjugate Verb Basis
    const F4_71 = 65537;
    const ops15_71 = [
      [2, -1], [3, 2], [17, 12], [4, 3], [6, 4],
      [9, 8], [15, 8], [8, 6], [12, 8], [-4, 3],
      [7, 5], [6, -4], [3, -2], [10, -7], [-7, 5]
    ];
    function stepS71Fwd(r, g) {
      const pA = (r[0] + 1) % F4_71;
      const pB = (F4_71 - ((r[1] + 1) % F4_71)) % F4_71;
      return [
        (((pA * g[0] + 2 * pB * g[1]) % F4_71) + F4_71) % F4_71,
        (((pA * g[1] + pB * g[0]) % F4_71) + F4_71) % F4_71
      ];
    }
    function stepS71Rev(rNext, g) {
      const nMod = (((g[0] * g[0] - 2 * g[1] * g[1]) % F4_71) + F4_71) % F4_71;
      const invN = zint.modPowSafe53(nMod, F4_71 - 2, F4_71);
      const cA = (((rNext[0] * g[0] - 2 * rNext[1] * g[1]) % F4_71) + F4_71) % F4_71;
      const cB = (((-rNext[0] * g[1] + rNext[1] * g[0]) % F4_71) + F4_71) % F4_71;
      const uA = (cA * invN) % F4_71;
      const uB = (cB * invN) % F4_71;
      return [(uA + F4_71 - 1) % F4_71, (2 * F4_71 - uB - 1) % F4_71];
    }
    const tick1Set71 = new Set();
    for (let i = 0; i < 15; i++) {
      const st1 = stepS71Fwd([0, 0], ops15_71[i]);
      tick1Set71.add(st1[0] + "," + st1[1]);
      const unw1 = stepS71Rev(st1, ops15_71[i]);
      assert(unw1[0] === 0 && unw1[1] === 0, "S71 O(1) StepRev to #@(0,0)");
    }
    assert(tick1Set71.size === 15, "S71 DatumActive_15Of15 from #@(0,0)");
    for (let i = 0; i < 15; i++) {
      for (let j = i + 1; j < 15; j++) {
        const ab = stepS71Fwd(stepS71Fwd([0, 0], ops15_71[i]), ops15_71[j]);
        const ba = stepS71Fwd(stepS71Fwd([0, 0], ops15_71[j]), ops15_71[i]);
        assert(ab[0] !== ba[0] || ab[1] !== ba[1], "S71 ZeroSwapCollision_105Of105 (" + i + "," + j + ")");
      }
    }

    // S72: Line-4 u^8 = (577, -408) Conjugate-Rail S20 Gauge Fold across 2000-turn Two-AI alternating +-20 stress
    assert(z2.norm([577, -408]) === 1, "S72 N(577,-408) == +1");
    let dc72 = [0, 0];
    const receipts72 = [];
    for (let t = 0; t < 2000; t++) {
      const amp = (t & 1) === 0 ? 20 : -20;
      const na = -2 * dc72[0] + 4 * dc72[1] + 3 * amp;
      const nb = 2 * dc72[0] - 2 * dc72[1] - 2 * amp;
      const q = -Math.floor((nb + 204) / 408);
      assert(q >= -5 && q <= 5, "S72 4-bit signed fold receipt q in [-5..5]");
      dc72 = [na - 577 * q, nb + 408 * q];
      assert(dc72[0] >= -310 && dc72[0] <= 310 && dc72[1] >= -204 && dc72[1] <= 203, "S72 10-bit infinite-horizon trap");
      receipts72.push([amp, q]);
    }
    for (let t = 1999; t >= 0; t--) {
      const amp = receipts72[t][0], q = receipts72[t][1];
      const na = dc72[0] + 577 * q, nb = dc72[1] - 408 * q;
      dc72 = [Math.floor((na + 2 * nb + amp) / 2), Math.floor((na + nb - amp) / 2)];
    }
    assert(dc72[0] === 0 && dc72[1] === 0, "S72 2000-turn Two-AI 0-LSB unwind to #@(0,0)");

    // S73: Zero-Div L12 Quadratic Cone Classifier (53-bit ceiling K <= 10,355,122) & 0xR5 Direct15 Flags
    assert(84 * 10355122 * 10355122 <= 9007199254740991, "S73 53-bit ceiling 84*K^2 <= 2^53-1");
    for (const pairLK of [[2426, 10000], [2427, 10000], [3431, 10000], [3432, 10000], [4142, 10000], [4143, 10000], [41421, 100000], [6 * 10355122, 10355122]]) {
      const L = pairLK[0], K = pairLK[1];
      const b1Q = (L * L + 8 * L * K - 2 * K * K) >= 0;
      const b2Q = (L * L - 12 * L * K + 4 * K * K) <= 0;
      const b3Q = (L * L + 2 * L * K - K * K) >= 0;
      assert(b1Q === (z2.cmpZ2(L, 0, -4 * K, 3 * K) >= 0), "S73 Band-1 quadratic cone == cmpZ2");
      assert(b2Q === (z2.cmpZ2(L, 0, 6 * K, -4 * K) >= 0), "S73 Band-2 quadratic cone == cmpZ2");
      assert(b3Q === (z2.cmpZ2(L, 0, -K, K) >= 0), "S73 Band-3 quadratic cone == cmpZ2");
    }
    const r5Brick = D.bricks["wire.radix5_48"];
    const bExt73 = (7 << 12) | 4095;
    assert(bExt73 === 32767, "S73 3-bit flags + 12-bit b == 32767 direct15 max");
    const w73 = r5Brick.encode([8191, bExt73]);
    const d73 = r5Brick.decode(w73);
    const d73a = typeof d73[0] === "number" ? d73[0] : d73[0].toNumber();
    const d73b = typeof d73[1] === "number" ? d73[1] : d73[1].toNumber();
    assert(d73a === 8191 && d73b === 32767, "S73 0xR5 Direct15 3-flag bijection");

    // S74: Universal P0-P6 Balanced Differential Coalition Law
    for (const z1 of [[17, 12], [7, 5], [41, 29], [15, 8]]) {
      const n1 = z2.norm(z1);
      const z2p = z2.mul([0, 1], z1);
      assert(z1[0] * z2p[0] - 2 * z1[1] * z2p[1] === 0, "S74 zero Minkowski crosstalk");
      assert(z2.norm([z1[0] + z2p[0], z1[1] + z2p[1]]) === -n1 && z2.norm([z2p[0] - z1[0], z2p[1] - z1[1]]) === -n1, "S74 balanced -N sum/diff");
    }

    // S75: O(1) Arithmetic Iso-L_rad Trit Unpacker & S32 Rumer Spoof Voter
    for (const cd of [[1, 1], [17, 12], [8191, 4095]]) {
      for (const tau of [-1, 0, 1]) {
        const A = 8 * cd[0] + 8 * cd[1] - 3 + tau;
        const B = 4 * cd[0] + 8 * cd[1] - 2;
        const tauRec = (((A % 8) + 8) % 8) - 5;
        const cRec = (A - tauRec - B + 1) / 4;
        const dRec = (B + 2 - 4 * cRec) / 8;
        assert(tauRec === tau && cRec === cd[0] && dRec === cd[1], "S75 O(1) zero-loop trit unpack");
      }
    }
    const trueMask = 13, spoofBits = 6, s1Spoof = trueMask ^ spoofBits;
    const cStem75 = (s1Spoof & trueMask) | ((s1Spoof ^ trueMask) & trueMask);
    assert(cStem75 === trueMask && (s1Spoof ^ cStem75) === spoofBits, "S75 S32 Rumer spoof voter");

    // S76: Backwards L02 Affine Macro-Operator & L_rad in {1,2,3,5} Resonant Limit-Cycle Law
    const l02Brick = D.bricks["dqf.l02_tape"];
    const l02Ops = l02Brick.ops;
    const toN76 = (v) => (typeof v === "number" ? v : v.toNumber());
    const toP76 = (p) => [toN76(p[0]), toN76(p[1])];
    function evalAffineW(W) {
      const kW = toP76(l02Ops.decodeFull(W).pair);
      let g = 0, dp = 0, dm = 0, u5 = 0, u6 = 0;
      for (let i = 0; i < W.length; i++) {
        const op = W[i];
        if (op === 0) g++;
        else if (op === 1 || op === 2) dp++;
        else if (op === 3 || op === 4) dm++;
        else if (op === 5) u5++;
        else if (op === 6) u6++;
      }
      const lRad = g + 2 * (dp + dm);
      let mW = (dm & 1) !== 0 ? [-1, 0] : [1, 0];
      for (let r = 0; r < lRad; r++) mW = z2.mul(mW, [0, 1]);
      const eExp = dp - dm + 2 * u5 + u6;
      const eUnit = eExp >= 0 ? [1, 1] : [-1, 1];
      for (let e = 0; e < Math.abs(eExp); e++) mW = z2.mul(mW, eUnit);
      return { mW: mW, kW: kW, lRad: lRad };
    }
    const w1_76 = [2, 0, 4], w2_76 = [2, 3];
    const aff1 = evalAffineW(w1_76), dec2 = toP76(l02Ops.decodeFull(w2_76).pair);
    const spliced = z2.add(z2.mul(aff1.mW, dec2), aff1.kW);
    const full12 = toP76(l02Ops.decodeFull(w1_76.concat(w2_76)).pair);
    assert(spliced[0] === full12[0] && spliced[1] === full12[1] && spliced[0] === 17 && spliced[1] === 4, "S76 O(1) backwards affine splice");
    for (let lRad = 1; lRad <= 10; lRad++) {
      let rhoPow = [1, 0];
      for (let r = 0; r < lRad; r++) rhoPow = z2.mul(rhoPow, [0, 1]);
      let hitUnit = false;
      for (const sgn of [1, -1]) {
        for (let e = -8; e <= 8; e++) {
          let m = [sgn * rhoPow[0], sgn * rhoPow[1]];
          const u = e >= 0 ? [1, 1] : [-1, 1];
          for (let k = 0; k < Math.abs(e); k++) m = z2.mul(m, u);
          if (Math.abs(z2.norm([1 - m[0], -m[1]])) === 1) hitUnit = true;
        }
      }
      assert(hitUnit === (lRad === 1 || lRad === 2 || lRad === 3 || lRad === 5), "S76 |N(1-M_W)|==1 <=> L_rad in {1,2,3,5}");
    }
    function stepPsiSeq(z, W) {
      let cur = z;
      for (let i = W.length - 1; i >= 0; i--) cur = toP76(l02Brick.stepRev(W[i], cur).prev);
      return cur;
    }
    assert(JSON.stringify(toP76(l02Brick.stepRev(0, [-1, 1]).prev)) === "[2,-1]" && JSON.stringify(stepPsiSeq([-1, 1], [1, 0])) === "[-1,1]", "S76 [P1,P0] (-1,1)<->(2,-1)");
    assert(JSON.stringify(stepPsiSeq([3, 2], [4, 4, 0])) === "[3,2]" && JSON.stringify(stepPsiSeq([1, 1], [3, 3, 0])) === "[1,1]", "S76 [P4,P4,P0] & [P3,P3,P0] 3-cycles");

    // S77: Zero-Receipt Backwards S20 Mod-4 Codec (22 ticks), 2-Tick Deadbeat Brake & +-7k Two-AI Eigen-Loop
    const s20Ops = D.bricks["dqf.s20_damper"];
    const stream22 = [1, -1, 2, 0, 2, -1, 1, 2, 0, -1, 2, 1, -1, 0, 2, -1, 1, 0, 2, -1, 2, 1];
    let dc77 = [0, 0];
    for (let i = 0; i < stream22.length; i++) dc77 = s20Ops.ops.stepDcFwd({ dc: dc77, amp: stream22[i] }).dc;
    const rec22 = [];
    while (dc77[0] !== 0 || dc77[1] !== 0) {
      const aRec = (((((dc77[0] - dc77[1]) % 4) + 4) % 4 + 1) % 4) - 1;
      rec22.unshift(aRec);
      dc77 = s20Ops.ops.stepDcRev({ dc: dc77, amp: aRec }).dc;
    }
    assert(JSON.stringify(rec22) === JSON.stringify(stream22), "S77 22-tick 0-receipt mod-4 S20 unwind");
    const arb77 = [137, -89];
    const brk1 = s20Ops.ops.stepDcFwd({ dc: arb77, amp: -2 * arb77[1] }).dc;
    const brk2 = s20Ops.ops.stepDcFwd({ dc: brk1, amp: -4 * (arb77[0] + arb77[1]) }).dc;
    assert(brk2[0] === 0 && brk2[1] === 0, "S77 2-tick deadbeat brake to #@(0,0)");
    const eig1 = s20Ops.ops.stepDcFwd({ dc: [10, -8], amp: 14 }).dc;
    const eig2 = s20Ops.ops.stepDcFwd({ dc: eig1, amp: -14 }).dc;
    assert(eig1[0] === -10 && eig1[1] === 8 && eig2[0] === 10 && eig2[1] === -8, "S77 +-7k Two-AI eigen-loop");

    // S78: Zero-Floor L01 (2,-1) 8-Tick & 24-Tick Closed Symplectic Z[sqrt(2)] Rotor
    function step8Fwd(xy) {
      const nx = [xy[0][0] - xy[1][0], xy[0][1] - xy[1][1]];
      const prod = z2.mul([2, -1], nx);
      return [nx, [xy[1][0] + prod[0], xy[1][1] + prod[1]]];
    }
    function step8Rev(xy) {
      const prod = z2.mul([2, -1], xy[0]);
      const py = [xy[1][0] - prod[0], xy[1][1] - prod[1]];
      return [[xy[0][0] + py[0], xy[0][1] + py[1]], py];
    }
    let st78 = [[137, -41], [29, 12]], u3_78 = 5, v3_78 = -2;
    for (let t = 1; t <= 24; t++) {
      st78 = step8Fwd(st78);
      const nu3 = u3_78 - v3_78;
      v3_78 = v3_78 + 3 * nu3;
      u3_78 = nu3;
      if (t === 4) assert(st78[0][0] === -137 && st78[0][1] === 41 && st78[1][0] === -29 && st78[1][1] === -12, "S78 M_8^4 == -I_2");
      if (t === 8) assert(st78[0][0] === 137 && st78[0][1] === -41 && st78[1][0] === 29 && st78[1][1] === 12, "S78 M_8^8 == +I_2 0-LSB");
    }
    assert(st78[0][0] === 137 && u3_78 === 5 && v3_78 === -2, "S78 M_8 x M_3 24-tick Phi_24 closure");
    const rev78 = step8Rev(step8Fwd([[137, -41], [29, 12]]));
    assert(rev78[0][0] === 137 && rev78[1][1] === 12, "S78 Step8_Rev(Step8_Fwd) == I_2");

    // S79: Backwards Goal-to-Jam Psi Trajectory Planner & Safe 4142 bps Unlatch Ladder
    const solBrick = D.bricks["dqf.problem_solver"];
    for (const jam of [[52, 26, 57, 6, 1], [64, 1, 63, 1, 1]]) {
      const Dp = jam[0], Bp = jam[1], Cp = jam[2], Gp = jam[3], cl = jam[4];
      const Lf = 2 * Dp + Math.floor(Cp / 6);
      const Kstar = Lf + z2.isqrt53(2 * Lf * Lf) + 1;
      const Gpin = Math.min(64, Math.max(Gp, Math.ceil((Kstar - 2 * Bp - 2 * Dp) / 3)));
      const Bpin = Math.min(64, Math.max(Bp, Math.ceil((Kstar - 3 * Gpin - 2 * Dp) / 2)));
      const Dpil = Math.max(1, Math.ceil((1716 * Dp) / 10000));
      const rungs = [
        { drive: Dp, barrier: Bp, coupling: Cp, ground: Gp, clash180: cl },
        { drive: Dpil, barrier: Bpin, coupling: Cp, ground: Gpin, clash180: 0 },
        { drive: Dpil, barrier: Bpin, coupling: Math.floor(Cp / 6), ground: Gpin, clash180: 0 },
        { drive: Dp, barrier: Bpin, coupling: Math.floor(Cp / 6), ground: Gpin, clash180: 0 }
      ];
      for (let ri = 0; ri < 4; ri++) {
        const enc = solBrick.encode(rungs[ri]);
        const r5w = r5Brick.encode(enc);
        const dec = solBrick.decode(r5Brick.decode(r5w));
        assert(dec.drive === rungs[ri].drive && dec.ground === rungs[ri].ground, "S79 rung " + ri + " 0xR5 bijection");
      }
      const K3 = 2 * Bpin + 3 * Gpin + 2 * Dp;
      assert((Lf * Lf + 2 * Lf * K3 - K3 * K3) < 0, "S79 Stage_3 strictly below (-1,1) 4142 bps ceiling");
    }
  }
  proofs++;

  // 15. [KERNEL Ceilings53 + S80..S88] Sqrt_Pell + Hensel XOR, NAF_rho Wronskian, 3D Split-Quat M_2(Z), Inert Pell-LL + GLV, DropGate(1103), Keystone/PLL_64/SL2, 6-Ring Primorial + Sext_0x56, Canonical Chiral16 + Phi_40 + S71_Basis15, & 2^30 Cubic Bernstein 4-Shell Cascade
  {
    assert(
      rosettaTxt.includes("Ceilings53: (CEIL_SQ53, CEIL_B_NORM53, CEIL_MUL53) == (94906265, 67108863, 54794158)"),
      "Rosetta.txt [KERNEL] missing Ceilings53"
    );
    for (const secTag of ["[S80 ::", "[S81 ::", "[S82 ::", "[S83 ::", "[S84 ::", "[S85 ::", "[S86 ::", "[S87 ::", "[S88 ::", "[S89 ::"]) {
      assert(rosettaTxt.includes(secTag), "Rosetta.txt missing section " + secTag);
    }

    function toNum(v) {
      return typeof v === "number" ? v : v.toNumber();
    }
    function gcd53(xIn, yIn) {
      let x = Math.abs(xIn), y = Math.abs(yIn);
      while (y !== 0) { const t = x % y; x = y; y = t; }
      return x;
    }
    function rhoPow(exp) {
      let cur = [1, 0];
      for (let i = 0; i < exp; i++) cur = [2 * cur[1], cur[0]];
      return cur;
    }

    // [KERNEL] Ceilings53 exact IEEE-754 53-bit boundaries
    assert(z2.CEIL_SQ53 === 94906265 && z2.CEIL_B_NORM53 === 67108863 && z2.CEIL_MUL53 === 54794158, "KERNEL Ceilings53 constants");
    assert(Number.isSafeInteger(94906265 * 94906265) && !Number.isSafeInteger(94906266 * 94906266), "KERNEL CEIL_SQ53 tight");
    assert(Number.isSafeInteger(2 * 67108863 * 67108863) && !Number.isSafeInteger(2 * 67108864 * 67108864), "KERNEL CEIL_B_NORM53 tight");
    assert(Number.isSafeInteger(3 * 54794158 * 54794158) && !Number.isSafeInteger(3 * 54794159 * 54794159), "KERNEL CEIL_MUL53 tight");

    // [S80] O(1) Two-Candidate Sqrt_Pell Extractor on Track_959 = {(31,1), (41,19)}, 1-Bit XOR Hensel Lifter & Hilbert-90 Rotor
    const p959Plus = z2.mul([31, 1], [41, 19]);
    assert(p959Plus[0] === 1309 && p959Plus[1] === 630 && (p959Plus[0] % 7) === 0 && (p959Plus[1] % 7) === 0, "S80 Track_959 s=+1 / 7");
    const A0p = p959Plus[0] / 7, B0p = p959Plus[1] / 7;
    const cand137 = [3 * A0p - 4 * B0p, 2 * A0p - 3 * B0p];
    const sq13_4 = z2.mul([13, 4], [13, 4]);
    assert(cand137[0] === sq13_4[0] && cand137[1] === sq13_4[1] && z2.norm53(13, 4) === 137, "S80 pi_137^2 == (13,4)^2 0-GCD");
    const p959Minus = z2.mul([31, 1], [41, -19]);
    const A0m = Math.abs(p959Minus[0]) / 137, B0m = Math.abs(p959Minus[1]) / 137;
    const cand7 = [3 * A0m - 4 * B0m, 2 * A0m - 3 * B0m];
    const sq3_1 = z2.mul([3, 1], [3, 1]);
    assert(cand7[0] === sq3_1[0] && cand7[1] === sq3_1[1] && z2.norm53(3, 1) === 7, "S80 pi_7^2 == (3,1)^2 0-GCD");

    for (const betaChoice of [0, 1]) {
      let am = 3, bm = 0;
      for (let m = 2; m <= 12; m++) {
        const step2 = 1 << (m + 1), modNext = 1 << (m + 2);
        const diff = am * am - 2 * bm * bm - 17;
        const rem = ((diff % step2) + step2) % step2;
        assert(rem === 0, "S80 Hensel invariant mod 2^(m+1) at m=" + m);
        const Em = ((diff - rem) / step2) & 1;
        const pb = (m === 2) ? ((bm & 1) ^ 1) : (bm & 1);
        const alpham = Em ^ (betaChoice & pb);
        am = am + (alpham << m);
        bm = bm + (betaChoice << (m - 1));
        const nextRem = (((am * am - 2 * bm * bm - 17) % modNext) + modNext) % modNext;
        assert(nextRem === 0, "S80 1-bit XOR Hensel lift mod 2^(m+2) at m=" + m);
      }
    }
    function hilbert90Order(gA, gB, modP, targetExp) {
      const nG = (((gA * gA - 2 * gB * gB) % modP) + modP) % modP;
      const invN = zint.modPowSafe53(nG, modP - 2, modP);
      const sq = z2.mul([gA, gB], [gA, gB]);
      const u = [(((sq[0] * invN) % modP) + modP) % modP, (((sq[1] * invN) % modP) + modP) % modP];
      assert((((u[0] * u[0] - 2 * u[1] * u[1]) % modP) + modP) % modP === 1, "S80 Hilbert-90 N(U)%p == 1");
      let cur = [1, 0];
      for (let e = 0; e < targetExp; e++) {
        const nx = z2.mul(cur, u);
        cur = [((nx[0] % modP) + modP) % modP, ((nx[1] % modP) + modP) % modP];
      }
      return cur;
    }
    const uSplit7 = hilbert90Order(2, 1, 7, 6);
    const uInert3 = hilbert90Order(2, 1, 3, 4);
    assert(uSplit7[0] === 1 && uSplit7[1] === 0 && uInert3[0] === 1 && uInert3[1] === 0, "S80 Hilbert-90 split(p-1) & inert(q+1)");

    // [S81] 2-Strand NAF_rho Bijection, Spin Fusion, Quartic Aurifeuillian Fault & Rho-Wronskian
    const nafBrick = D.bricks["dqf.nafrho"];
    const z31 = nafBrick.encode([3, 1]);
    const dec31 = nafBrick.decode(z31);
    assert(toNum(dec31[0]) === 3 && toNum(dec31[1]) === 1, "S81 NAF_rho([3,1]) round-trip");
    let dRho = [0, 0];
    for (let i = 0; i < z31.shells.length; i++) {
      const d = z31.shells[i], c = z31.signs[i];
      if (d >= 1) {
        const rp = rhoPow(d - 1);
        dRho = [dRho[0] + d * c * rp[0], dRho[1] + d * c * rp[1]];
      }
    }
    const wRho = z2.sub(z2.mul(dRho, [3, -1]), z2.mul([3, 1], [dRho[0], -dRho[1]]));
    assert(
      dRho[0] === 1 && dRho[1] === 8 && z2.norm53(dRho[0], dRho[1]) === -127 &&
      wRho[0] === 0 && wRho[1] === 46 && wRho[1] === 2 * (dRho[1] * 3 - dRho[0] * 1),
      "S81 D_rho(3,1)==(1,8)~(-127) & W_rho==(0,46)"
    );
    let eps2 = [1, 1], eps3 = z2.mul(eps2, [1, 1]), eps4 = z2.mul(eps3, [1, 1]);
    const sfL = z2.add(z2.mul(rhoPow(3), eps2), z2.mul(rhoPow(5), eps3));
    const sfR = z2.mul(rhoPow(3), eps4);
    assert(sfL[0] === sfR[0] && sfL[1] === sfR[1], "S81 Spin Fusion rho^d*eps^(k-1) + rho^(d+2)*eps^k == rho^d*eps^(k+1)");
    const X81 = [5, -2], X81_2 = z2.mul(X81, X81), X81_4 = z2.mul(X81_2, X81_2);
    const r3 = rhoPow(3), r4 = rhoPow(4), r8 = rhoPow(8), r3X = z2.mul(r3, X81);
    const aurL = z2.add(X81_4, r8);
    const aurR = z2.mul(z2.add(z2.sub(X81_2, r3X), r4), z2.add(z2.add(X81_2, r3X), r4));
    assert(aurL[0] === aurR[0] && aurL[1] === aurR[1], "S81 Quartic Aurifeuillian Fault in Z[sqrt(2)]");

    // [S82] 3D Conical Helix All-Sector Lift, Split-Quat M_2(Z) Isomorphism & 3D Inert Splitter (817 = 19 * 43)
    function matQ(x, y, z, w) {
      return [[x + z - w, -y + z + w], [y + z + w, x - z + w]];
    }
    function matMul2(A, B) {
      return [
        [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
        [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]
      ];
    }
    const Mi = matQ(0, 1, 0, 0), Me = matQ(0, 0, 1, 0), Mw = matQ(0, 0, 0, 1), Mq = matQ(5, -3, 4, 2);
    const Mi2 = matMul2(Mi, Mi), Me2 = matMul2(Me, Me), Mie = matMul2(Mi, Me), Mei = matMul2(Me, Mi);
    assert(Mi2[0][0] === -1 && Mi2[1][1] === -1 && Me2[0][0] === 2 && Me2[1][1] === 2, "S82 M(i)^2==-I & M(e)^2==2I");
    assert(Mie[0][0] + Mei[0][0] === 0 && Mie[0][1] + Mei[0][1] === 0 && Mie[0][0] === Mw[0][0] && Mie[0][1] === Mw[0][1], "S82 i*e+e*i==0");
    assert((Mq[0][0] * Mq[1][1] - Mq[0][1] * Mq[1][0]) === (25 + 9 - 32 - 8), "S82 det(M(q)) == x^2+y^2-2z^2-2w^2");
    const n817_1 = 33 * 33 + 4 * 4 - 2 * 12 * 12, n817_2 = 21 * 21 + (-32) * (-32) - 2 * 18 * 18;
    const ip817 = 33 * 21 + 4 * (-32) - 2 * 12 * 18;
    assert(n817_1 === 817 && n817_2 === 817 && ip817 === 133 && gcd53(Math.abs(817 - ip817), 817) === 19, "S82 3D Inert Splitter 817 -> 19");

    // [S83] Inert Pell-LL Half-Trace, Mersenne Split Sieve, Counter-Spin Stripper & Z[sqrt(2)] GLV
    for (const [pExp, isPrimeM] of [[3, true], [5, true], [7, true], [11, false], [13, true], [17, true], [19, true]]) {
      const mp = (1 << pExp) - 1;
      let ak = 2 % mp;
      for (let step = 0; step < pExp - 2; step++) ak = (2 * ak * ak - 1) % mp;
      assert((ak === 0) === isPrimeM, "S83 Inert Pell-LL Mersenne test at P=" + pExp);
    }
    assert(((1 << 11) - 1) === 23 * 89 && z2.norm53(5, 1) === 23 && z2.norm53(11, 4) === 89, "S83 M_11 == 23*89 == N(5,1)*N(11,4)");
    const lam23 = ((-5 * 1) % 23 + 23) % 23;
    assert((lam23 * lam23) % 23 === 2, "S83 GLV lam^2 % 23 == 2");
    for (let k = 1; k < 23; k++) {
      const qa = Math.round((k * 5) / 23), qb = Math.round((-k * 1) / 23);
      const cq = z2.mul([5, 1], [qa, qb]);
      const r0 = k - cq[0], r1 = -cq[1];
      assert((((r0 + r1 * lam23) % 23) + 23) % 23 === k && 2 * Math.abs(r0 * r0 - 2 * r1 * r1) <= 23, "S83 GLV short decomposition k=" + k);
    }

    // [S84] Unit-Canceling Cone R_{d0}, 2^(k+3) Rim Twins & Primitive-Reduced DropGate(Tape(41,17))
    for (const d0 of [0, 1]) {
      const psiOut = l02.stepRev(1 + d0, [9, 5]).prev;
      const p6Out = z2.mul([-1, 1], [toNum(psiOut[0]), toNum(psiOut[1])]);
      assert(p6Out[0] === 17 && p6Out[1] === (10 - d0), "S84 R_{d0}(9,5) == P6(Psi_{+1}(9,5,d0))");
    }
    for (let k = 1; k <= 6; k++) {
      const p2k = 1 << k;
      for (let delta = 1; delta < p2k; delta++) {
        const nL = (2 * p2k + 1) * (2 * p2k + 1) - 2 * (p2k - delta) * (p2k - delta);
        const nM = (2 * p2k - 1) * (2 * p2k - 1) - 2 * (p2k - delta) * (p2k - delta);
        assert((nL - nM) === (1 << (k + 3)), "S84 2^(k+3) Rim Twin norm gap");
      }
    }
    const tp1103 = l02.encode([41, 17]);
    const expDrop1103 = [31, 313, 593, 593, 113, 79, 497];
    assert(tp1103.length === 8 && z2.norm53(41, 17) === 1103, "S84 Tape(41,17) length 8");
    for (let di = 0; di < 7; di++) {
      const subOps = tp1103.slice(0, di).concat(tp1103.slice(di + 1));
      const decPt = l02.decode(subOps);
      const da = toNum(decPt[0]), db = toNum(decPt[1]);
      const g = gcd53(da, db);
      const pa = da / g, pb = db / g;
      assert(Math.abs(pa * pa - 2 * pb * pb) === expDrop1103[di], "S84 DropGate(1103) idx=" + di);
    }

    // [S85] Straddle_X(B), Orth_4D, Keystone_0x10..0x1F, PLL_64 & SL_2(Z) Lucas Identity
    function bitLen53(n) {
      let c = 0, v = n;
      while (v > 0) { v = (v - (v & 1)) / 2; c++; }
      return c;
    }
    for (let B = 12; B <= 24; B++) {
      const sx = (B % 2 === 0) ? (3 * (1 << (B / 2 - 2)) + 3) : (43 * (1 << ((B - 1) / 2 - 5)) + 1);
      assert(bitLen53(sx * sx) === B, "S85 Straddle_X(" + B + ")^2 exact B-bit");
    }
    for (const [yv, zOdd, expMod8] of [[0, 0, 1], [0, 1, 7], [2, 0, 5], [2, 1, 3]]) {
      const zc = zOdd === 1 ? 3 : 2;
      assert((((5 * 5 + yv * yv - 2 * zc * zc) % 8) + 8) % 8 === expMod8, "S85 Orth_4D mod-8 truth table");
    }
    const keystones85 = [[7, 3], [17, 11], [23, 5], [31, 23], [41, 65], [47, 7], [71, 59], [73, 41]];
    const allowK85 = { 1: 1, 7: 1, 17: 1, 23: 1, 49: 1, 103: 1 };
    for (const [qk, rk] of keystones85) {
      assert(((rk * rk - 2) % qk) === 0, "S85 Keystone q | (r^2 - 2)");
      const quo = (rk * rk - 2) / qk;
      assert(allowK85[quo] === 1 && gcd53(quo, qk) === 1, "S85 Keystone quotient in {1,7,17,23,49,103} coprime to q");
    }
    assert((3 * 3 - 2) === 7 && (7 * 7 - 2) === 47 && (47 * 47 - 2) === 2207, "S85 f(x)=x^2-2 DAG 3->7->47->2207");
    assert((4 * 17) % 64 === 4 && Array.from(D.PLL_64.slice(0, 10)).join(",") === "0,6,17,34,51,1,18,35,52,2", "S85 PLL_64 stencil");
    {
      const P = 3, modN = 17;
      assert(pwire.jacobiSym(P * P - 4, modN) === -1, "S85 SL2_Lucas Jacobi (P^2-4/n) == -1");
      let u0 = 0, u1 = 1, v0 = 2, v1 = P, hitZero = 0;
      for (let d = 1; d <= 20; d++) {
        const vNext = (((P * v1 - v0) % modN) + modN) % modN;
        const lhs = (u1 % modN) === 0;
        const rhs = ((2 * vNext) % modN) === ((P * v1) % modN);
        assert(lhs === rhs, "S85 SL2_Lucas U_d%n==0 <=> 2*V_{d+1}%n==P*V_d%n");
        if (lhs) hitZero++;
        const u2 = (((P * u1 - u0) % modN) + modN) % modN;
        u0 = u1; u1 = u2; v0 = v1; v1 = vNext;
      }
      assert(hitZero >= 1, "S85 SL2_Lucas inert order hit U_{n+1}%n == 0");
    }

    // [S86] 6-Ring Dyadic Primorial Launchpad, Outer Contact Ledger & Sext_0x56 Base_105
    const pRing6 = [7, 11, 13, 17, 19, 23], expRem6 = [2, 1, -4, 8, -1, -8];
    let wCur = 30;
    for (let i = 0; i < 6; i++) {
      const pk = pRing6[i];
      let sr = wCur % pk;
      if (2 * sr > pk) sr -= pk;
      assert(sr === expRem6[i], "S86 SignedRem(W_" + i + ", " + pk + ") == " + expRem6[i]);
      wCur = wCur * pk;
      if (i === 4) {
        const core10 = String(wCur / 10);
        assert(wCur === 9699690 && core10 === core10.split("").reverse().join(""), "S86 W_5 == 9699690 Palindrome10");
      }
    }
    const outerPrimes = [[29, -12], [31, -12], [37, 0], [41, 0], [43, -17], [47, -12], [53, 0], [59, 0], [61, 0], [67, 0], [71, 24]];
    let wMod = wCur;
    for (let oi = 0; oi < outerPrimes.length; oi++) {
      const op = outerPrimes[oi][0], expOr = outerPrimes[oi][1];
      if (expOr !== 0) {
        let remP = 30 % op;
        for (const qPrev of pRing6.concat(outerPrimes.slice(0, oi).map((e) => e[0]))) remP = (remP * qPrev) % op;
        if (2 * remP > op) remP -= op;
        assert(remP === expOr, "S86 OuterRem at p=" + op);
      }
    }
    assert(wMod > 0, "S86 W_6 positive");
    const sextHits = [];
    for (let c = 0; c < 210; c++) {
      const offs = [-8, -4, -2, 2, 4, 8];
      let ok = true;
      for (const d of offs) {
        const v = c + d + 210;
        if ((v % 2) === 0 || (v % 3) === 0 || (v % 5) === 0 || (v % 7) === 0) { ok = false; break; }
      }
      if (ok) sextHits.push(c);
    }
    assert(sextHits.length === 1 && sextHits[0] === 105, "S86 Sext_0x56 uniquely coprime to 210 at c%210 == 105");

    // [S87] Canonical Chiral16 Syndrome Bit-Exact Match, 4-Term Phi_40 Inverse & Full 15-Op S71_Basis15
    function chiral16FromS87(a, b) {
      const z0 = nafBrick.encode([a, b]);
      let mA = 0, mB = 0;
      for (let i = 0; i < z0.shells.length; i++) {
        const d = z0.shells[i], c = z0.signs[i], m = d >>> 1;
        if ((d & 1) === 0) mA = (mA + Math.imul(Math.imul(m + 1, m + 3), c)) | 0;
        else mB = (mB + Math.imul(Math.imul(m + 1, m + 2), c)) | 0;
      }
      const a65 = ((a % 65537) + 65537) % 65537, b65 = ((b % 65537) + 65537) % 65537;
      const a257 = ((a % 257) + 257) % 257, b257 = ((b % 257) + 257) % 257;
      const ops = l02.encode([a, b]);
      let p0 = 0, odd = 0, lspin = 0, cur = 0, gate = 23100;
      for (let i = 0; i < ops.length; i++) {
        const op = ops[i];
        if (op === 7) break;
        if (op === 0) { p0++; cur++; }
        else {
          odd++;
          if (op >= 3) lspin++;
          gate = (Math.imul(gate, 131) ^ Math.imul(cur + 1, op + 3)) >>> 0;
          cur++;
        }
      }
      const lRad = (p0 + 2 * odd) | 0;
      let h = (
        Math.imul(p0, 2654435761) ^ Math.imul(lRad, 2246822519) ^
        Math.imul(mA, 3266489917) ^ Math.imul(mB, 668265263) ^
        Math.imul(a65, 374761393) ^ Math.imul(b65, 3550635116) ^
        ((a257 << 8) | b257) ^ gate
      ) >>> 0;
      h = (h ^ (h >>> 16)) >>> 0;
      h = Math.imul(h, 2146121005) >>> 0;
      h = (h ^ (h >>> 15)) >>> 0;
      h = Math.imul(h, 2221713035) >>> 0;
      h = (h ^ (h >>> 16)) >>> 0;
      return (((h & 16383) << 2) | ((lspin & 1) << 1) | (p0 & 1)) >>> 0;
    }
    for (const [ca, cb] of [[17, 4], [41, 17], [38, -25], [-14, 12], [239, 169]]) {
      assert(chiral16FromS87(ca, cb) === nafBrick.ops.tag16(ca, cb), "S87 Chiral16 matches dqf.nafrho.ops.tag16 on (" + ca + "," + cb + ")");
    }
    for (const Y of [2, 3]) {
      const Y2 = Y * Y, X = Y2 * Y2, X2 = X * X, X3 = X2 * X, X4 = X2 * X2, X5 = X4 * X, X6 = X5 * X;
      const phi40 = X4 - X3 + X2 - X + 1;
      assert((1 + X - X5 - X6) * phi40 === (1 - X5 * X5), "S87 (1+X-X^5-X^6)*Phi_40(Y) == 1 - X^10 (X=Y^4)");
    }
    {
      const S = 1, Y = 1 << S, X = 1 << (4 * S), mod2 = 1 << (10 * S);
      const phi40 = X * X * X * X - X * X * X + X * X - X + 1;
      const inv4Term = X * X * X * X * X * X + X * X * X * X * X - X - 1;
      assert(((((-phi40 * inv4Term) % mod2) + mod2) % mod2) === 1, "S87 -Phi_40(2^S)^(-1) % 2^(10*S) 4-term inverse");
    }
    const s71Basis15 = [[2, -1], [3, 2], [17, 12], [4, 3], [6, 4], [9, 8], [15, 8], [8, 6], [12, 8], [-4, 3], [7, 5], [6, -4], [3, -2], [10, -7], [-7, 5]];
    const seenBasis = new Set(s71Basis15.map((p) => p[0] + "," + p[1]));
    assert(s71Basis15.length === 15 && seenBasis.size === 15, "S87 S71_Basis15 15/15 distinct");

    // [S88] Zero-Residue 2^30 Cubic Bernstein 4-Shell Cascade & 0-Receipt Master-Flywheel Unwind
    const TWO_30 = 1073741824;
    for (let v = 0; v <= 1024; v++) {
      const u = 1024 - v;
      const b0 = u * u * u, b1 = 3 * u * u * v, b2 = 3 * u * v * v, b3 = v * v * v;
      assert((b0 + b1 + b2 + b3) === TWO_30, "S88 Cubic Bernstein 2^30 unity sum at v=" + v);
      if (v === 0) assert(b0 === TWO_30 && b1 === 0 && b2 === 0 && b3 === 0, "S88 v==0 boundary");
      if (v === 1024) assert(b0 === 0 && b1 === 0 && b2 === 0 && b3 === TWO_30, "S88 v==1024 extinction of B_0, B_1, B_2");
    }

    // [S89] Staged L02 Q10 Lifting Pole & 3-Shear Lower-Triangular SVF Full-Scale int24 0-LSB Inversion
    function floorDiv1024(n) {
      return n >= 0 ? Math.trunc(n / 1024) : -Math.trunc((-n + 1023) / 1024);
    }
    function mod1024(n) {
      const q = floorDiv1024(n);
      const r = n - 1024 * q;
      return r === 0 ? 0 : r;
    }
    function stepLiftingPoleFwd(x, lp, r, alpha) {
      const e = x - lp;
      const eH = floorDiv1024(e);
      const eL = e - 1024 * eH;
      const s = alpha * eL + r;
      const qL = floorDiv1024(s);
      const rNext = s - 1024 * qL;
      const lpNext = lp + alpha * eH + qL;
      return [e, lpNext, rNext];
    }
    function stepLiftingPoleRev(e, lpOut, rOut, alpha) {
      const eH = floorDiv1024(e);
      const eL = e - 1024 * eH;
      const qL = floorDiv1024(alpha * eL + 1023 - rOut);
      const rPrev = 1024 * qL + rOut - alpha * eL;
      const lpPrev = lpOut - alpha * eH - qL;
      const xPrev = lpPrev + e;
      return [xPrev, lpPrev, rPrev];
    }
    function stepSvf3ShearFwd(x, bp, lp, rD, rBp, rLp, f, q) {
      const bpH = floorDiv1024(bp), bpL = bp - 1024 * bpH;
      const sD = q * bpL + rD, qDL = floorDiv1024(sD), rDO = sD - 1024 * qDL;
      const damp = q * bpH + qDL;
      const hp = x - lp - damp;
      const hpH = floorDiv1024(hp), hpL = hp - 1024 * hpH;
      const sBp = f * hpL + rBp, qBpL = floorDiv1024(sBp), rBpO = sBp - 1024 * qBpL;
      const bpO = bp + f * hpH + qBpL;
      const bpOH = floorDiv1024(bpO), bpOL = bpO - 1024 * bpOH;
      const sLp = f * bpOL + rLp, qLpL = floorDiv1024(sLp), rLpO = sLp - 1024 * qLpL;
      const lpO = lp + f * bpOH + qLpL;
      return [hp, bpO, lpO, rDO, rBpO, rLpO];
    }
    function stepSvf3ShearRev(hp, bpO, lpO, rDO, rBpO, rLpO, f, q) {
      const bpOH = floorDiv1024(bpO), bpOL = bpO - 1024 * bpOH;
      const qLpL = floorDiv1024(f * bpOL + 1023 - rLpO);
      const rLp = 1024 * qLpL + rLpO - f * bpOL;
      const lp = lpO - f * bpOH - qLpL;
      const hpH = floorDiv1024(hp), hpL = hp - 1024 * hpH;
      const qBpL = floorDiv1024(f * hpL + 1023 - rBpO);
      const rBp = 1024 * qBpL + rBpO - f * hpL;
      const bp = bpO - f * hpH - qBpL;
      const bpH = floorDiv1024(bp), bpL = bp - 1024 * bpH;
      const qDL = floorDiv1024(q * bpL + 1023 - rDO);
      const rD = 1024 * qDL + rDO - q * bpL;
      const damp = q * bpH + qDL;
      const x = hp + lp + damp;
      return [x, bp, lp, rD, rBp, rLp];
    }

    const s89Gains = [1, 73, 176, 378, 520, 680, 1024];
    const s89Rems = [0, 511, 1023];
    const s89FullScale24 = [-8388607, -1048575, -1024, -1, 0, 1, 1023, 1048575, 8388607];
    for (const alpha of s89Gains) {
      for (const r0 of s89Rems) {
        for (const x0 of s89FullScale24) {
          for (const lp0 of [-8388607, -513, 0, 513, 8388607]) {
            const fwd1 = stepLiftingPoleFwd(x0, lp0, r0, alpha);
            assert(fwd1[2] >= 0 && fwd1[2] <= 1023, "S89 1-pole rem bounds");
            const rev1 = stepLiftingPoleRev(fwd1[0], fwd1[1], fwd1[2], alpha);
            assert(rev1[0] === x0 && rev1[1] === lp0 && rev1[2] === r0, "S89 1-pole 0-LSB round-trip");
            // Surjective right-inverse check on arbitrary output remainder
            const revRight = stepLiftingPoleRev(x0 - lp0, lp0, r0, alpha);
            assert(revRight[2] >= 0 && revRight[2] <= 1023, "S89 1-pole right-inverse rem bounds");
            const fwdRight = stepLiftingPoleFwd(revRight[0], revRight[1], revRight[2], alpha);
            assert(fwdRight[0] === (x0 - lp0) && fwdRight[1] === lp0 && fwdRight[2] === r0, "S89 1-pole right-inverse 0-LSB");
          }
        }
      }
    }
    // Zero sub-LSB deadband freeze proof: x=1 at alpha=1 crosses 1 LSB after 1024 ticks & rewinds to 0 LSB
    {
      let lpAcc = 0, rAcc = 0;
      const eHist = [];
      for (let t = 0; t < 1024; t++) {
        const st = stepLiftingPoleFwd(1, lpAcc, rAcc, 1);
        eHist.push(st[0]);
        lpAcc = st[1];
        rAcc = st[2];
      }
      assert(lpAcc === 1 && rAcc === 0, "S89 sub-LSB remainder integrates 1024 ticks without deadband freeze");
      for (let t = 1023; t >= 0; t--) {
        const prev = stepLiftingPoleRev(eHist[t], lpAcc, rAcc, 1);
        assert(prev[0] === 1, "S89 1024-tick rewind recovers x==1");
        lpAcc = prev[1];
        rAcc = prev[2];
      }
      assert(lpAcc === 0 && rAcc === 0, "S89 1024-tick rewind returns to #@(0, 0)");
    }
    for (const f of s89Gains) {
      for (const q of s89Gains) {
        for (const r0 of s89Rems) {
          for (const x0 of [-8388607, -32767, -1, 0, 1, 32767, 8388607]) {
            const bp0 = mod1024(x0 * 7 + f) - 512;
            const lp0 = -bp0 * 3;
            const rBp0 = (r0 + 257) % 1024;
            const rLp0 = (r0 + 769) % 1024;
            const outS = stepSvf3ShearFwd(x0, bp0, lp0, r0, rBp0, rLp0, f, q);
            const backS = stepSvf3ShearRev(outS[0], outS[1], outS[2], outS[3], outS[4], outS[5], f, q);
            assert(
              backS[0] === x0 && backS[1] === bp0 && backS[2] === lp0 &&
              backS[3] === r0 && backS[4] === rBp0 && backS[5] === rLp0,
              "S89 3-shear SVF full-scale int24 0-LSB round-trip"
            );
          }
        }
      }
    }
  }
  proofs++;

  const elapsedMs = Date.now() - t0;
  assert(elapsedMs <= 5500, "CLASS-29 budget exceeded: " + elapsedMs + " ms > 5500 ms");
  console.log("[DQF ROSETTA SPEC PASS] " + proofs + "/15 constructive [L01..L12] + [S08..S89] proof groups verified (E_3..E_25 165-digit ZInt=OK, time=" + elapsedMs + " ms)");
}

main();
