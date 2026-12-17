"use strict";
/* ============================================================================
 * tests/verify_siso_bricks.js
 * Deterministic Seam, Ceiling-Interlock, Worker-Serialization, Chiral16-Parity,
 * and Exhaustive 1-Bit Wire Healing Test Suite for Modular DQF SISO Bricks.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0.
 * ============================================================================ */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const { createDQF, install_siso_bus } = require(path.join(ROOT, "src/siso_bus.js"));
const { install_z2_alu } = require(path.join(ROOT, "src/z2_alu.js"));
const { install_zint_wasm } = require(path.join(ROOT, "src/zint_wasm.js"));
const { install_nafrho } = require(path.join(ROOT, "src/nafrho.js"));
const { install_l02_tape } = require(path.join(ROOT, "src/l02_tape.js"));
const { install_lattice_cover } = require(path.join(ROOT, "src/lattice_cover.js"));
const { install_vec_expr } = require(path.join(ROOT, "src/vec_expr.js"));
const { install_pll_stencil } = require(path.join(ROOT, "src/pll_stencil.js"));
const { install_lz62_bundle } = require(path.join(ROOT, "src/lz62_bundle.js"));
const { install_wire_ecc } = require(path.join(ROOT, "src/wire_ecc.js"));
const { install_prime_kernel } = require(path.join(ROOT, "src/prime_kernel.js"));
const { install_ui_studio } = require(path.join(ROOT, "src/ui_studio.js"));

function assert(cond, msg) {
  if (!cond) throw new Error("ASSERTION FAILED: " + msg);
}

// ---- 1. Lightweight 53-Bit-Only Assembly (NO zint_wasm attached!) ----
const D53 = createDQF([install_z2_alu, install_nafrho, install_l02_tape, install_lattice_cover, install_pll_stencil, install_ui_studio]);
const v53 = D53.verifyAll();
assert(v53.allOk, "53-bit lightweight brick suite failed: " + JSON.stringify(v53));

// Verify zero-alloc Int32Array register pins
const regBuf = new Int32Array(4);
D53.z2.mulInto(regBuf, 0, 3, 2, 17, 12); // (3+2*sqrt2)*(17+12*sqrt2) = (99, 70)
assert(regBuf[0] === 99 && regBuf[1] === 70, "mulInto zero-alloc pin failed");
D53.z2.p0InvInto(regBuf, 2, regBuf[0], regBuf[1]); // *(0,1) -> (140, 99)
D53.z2.p0Into(regBuf, 0, regBuf[2], regBuf[3]);
assert(regBuf[0] === 99 && regBuf[1] === 70, "p0Into/p0InvInto round-trip failed");

// Verify hard 94,906,265 ceiling interlock throws deterministically when zint_wasm is absent
let caughtCeiling = false;
try {
  D53.z2.norm53(94906266, 1);
} catch (err) {
  caughtCeiling = err instanceof RangeError;
}
assert(caughtCeiling, "94,906,265 ceiling guard did not throw RangeError in 53-bit-only build");
console.log("1. Lightweight 53-Bit Stack (0 ZInt) & 94,906,265 Ceiling Interlock: PASS (" + v53.count + " bricks)");

// ---- 2. Full Multi-Limb SISO Stack (WITH zint_wasm + lattice_cover + wire_ecc) ----
const DFull = createDQF([
  install_z2_alu,
  install_zint_wasm,
  install_nafrho,
  install_l02_tape,
  install_lattice_cover,
  install_vec_expr,
  install_pll_stencil,
  install_lz62_bundle,
  install_wire_ecc,
  install_prime_kernel,
  install_ui_studio
]);
const vFull = DFull.verifyAll();
assert(vFull.allOk, "Full SISO brick suite failed: " + JSON.stringify(vFull));

// Auto-promotion above 94,906,265 seamlessly promotes to ZInt!
const bigNorm = DFull.z2.norm([94906266, 1]);
assert(bigNorm.toString(10) === "9007199326062754", "Auto-promotion above 94,906,265 failed: " + bigNorm.toString(10));
console.log("2. Full Multi-Limb Stack (" + vFull.count + "/" + vFull.count + " bricks, WASM=" + DFull.zint.hasWasm + ") & Auto-Promotion: PASS");

// ---- 3. Fractal DQF.pipe Composition & Broken-Gear Seam Pinpointing (Rule 8) ----
const compositePipe = DFull.pipe("test.pair_l02_radix5", [
  DFull.l02,
  {
    id: "test.ops_to_r5",
    encode: (ops) => DFull.wire.radix5.packOps(ops),
    decode: (hex) => DFull.wire.radix5.unpack(hex).ops,
    verify: () => true
  }
]);
const samplePair = [DFull.zint.fromNum(-14), DFull.zint.fromNum(12)];
const trClean = compositePipe.trace(samplePair);
assert(trClean.ok && trClean.output.startsWith("0xR5"), "Composite DQF.pipe clean trace failed");

// Inject a 1-bit drift in a faulty middle stage and prove trace() isolates it immediately!
const brokenPipe = DFull.pipe("test.faulty_pipeline", [
  DFull.nafrho,
  {
    id: "faulty_middle_gear",
    encode: (naf) => naf,
    decode: (naf) => ({ shells: naf.shells, signs: new Int8Array(naf.signs.map((s, i) => (i === 0 ? -s : s))) }),
    verify: () => false
  }
]);
const trBroken = brokenPipe.trace([DFull.zint.fromNum(17), DFull.zint.fromNum(4)]);
assert(!trBroken.ok && trBroken.brokenStage === "faulty_middle_gear", "Seam tracer failed to pinpoint faulty_middle_gear");
console.log("3. Fractal DQF.pipe Bijection & Seam Fault Pinpointing: PASS");

// ---- 4. Zero-Closure Worker Serialization Test ----
const workerCode = DFull.buildWorkerSource(
  [install_siso_bus, install_z2_alu, install_zint_wasm, install_nafrho, install_l02_tape],
  function (selfObj, W) {
    selfObj.result = {
      verify: W.verifyAll().allOk,
      tag: W.nafrho.tag16(17, 4),
      s08: W.l02.encode([17, 4]).join(",")
    };
  }
);
const workerSandbox = { WebAssembly, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int32Array, Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, RangeError, JSON, parseInt };
workerSandbox.self = workerSandbox;
vm.runInNewContext(workerCode, workerSandbox);
assert(
  workerSandbox.result.verify === true &&
  workerSandbox.result.tag === DFull.nafrho.tag16(17, 4) &&
  workerSandbox.result.s08 === "2,0,4,2,3,7",
  "Zero-closure serialized worker execution mismatch"
);
console.log("4. Zero-Closure Web Worker Factory Serialization: PASS");

// ---- 5. Cross-Check Chiral16 & Suite Wires Against Compiled web/dqf_core.js + Exhaustive 1-Bit Healing ----
const coreSrc = fs.readFileSync(path.join(ROOT, "web/dqf_core.js"), "utf8");
const cEnv = { WebAssembly, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int32Array, Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, RangeError, JSON, TextEncoder, TextDecoder, parseInt };
cEnv.window = cEnv;
cEnv.self = cEnv;
vm.runInNewContext(coreSrc, cEnv);
const Core = cEnv.DQF;

const vectors = [
  ["17", "4"], ["15", "8"], ["38", "-25"], ["-14", "12"], ["65535", "32767"],
  ["4161", "520"], ["141147", "-99806"], ["-106893188", "75584900"],
  [Core.zShl1(512).add(17).toString(10), Core.zShl1(511).sub(29).toString(10)],
  [Core.zShl1(1024).sub(41).toString(10), Core.zShl1(1020).add(99).toString(10)]
];
for (const [a, b] of vectors) {
  assert(DFull.nafrho.tag16(a, b) === Core.computeChiral16Tag(a, b), "Chiral16 drift on " + a);
}
console.log("5. Chiral16 Parity vs web/dqf_core.js (up to 1024b): " + vectors.length + "/" + vectors.length + " EXACT");

const spec = "When chamber pressure climbs toward the ceiling, open the oblique bypass valve to bleed excess heat; verify chamber pressure before closing the bypass valve.";
let totalBitsHealed = 0;
for (const mode of ["syracuse_gate", "kinematic_uleb", "lz62_bilingual"]) {
  const enc = DFull.wire.encodeTextToRosetta(spec, mode);
  const cleanBytes = DFull.wire.hexToBytes(enc.hexWire);
  for (let b = 0; b < cleanBytes.length; b++) {
    for (let bit = 7; bit >= 0; bit--) {
      const bad = Uint8Array.from(cleanBytes);
      bad[b] ^= (1 << bit);
      const h = DFull.wire.healWireBytes(bad);
      assert(!h.alreadyValid && DFull.wire.bytesToHex(h.healedBytes) === DFull.wire.bytesToHex(cleanBytes), "Heal failed in " + mode);
      totalBitsHealed++;
    }
  }
}
console.log("6. Exhaustive 1-Bit Wire Self-Heal (0xD6, 0xD7, 0xD8): " + totalBitsHealed + "/" + totalBitsHealed + " (100%)");

// ---- 7. Inverse L02 Preimage Census, direct15 48b Wire, Lattice Cover & Build Bundle Seal ----
const c44 = DFull.l02.expandPreimages(4, 4);
assert(
  c44.all.length === 2762 &&
  c44.orderedCone.length === 351 &&
  c44.orderedCone[350][0] === 189 && c44.orderedCone[350][1] === 135 &&
  c44.evenEven.length === 94 &&
  c44.evenEven[93][0] === 154 && c44.evenEven[93][1] === 110 &&
  c44.basalWindow.length === 31,
  "Inverse L02 (4,4) preimage census mismatch"
);
const nearRes = DFull.l02.solveNearestGate(172, 120, { targetCrc: 4, targetDsnap: 4, limit: 3 });
assert(nearRes.nearestEvenEven.length === 3 && nearRes.nearestEvenEven[0].dist2 >= 0, "solveNearestGate failed");

// Verify >13-hop direct15 48-bit wire framing & 48/48 bit repair
const dirHex = DFull.wire.radix5.encode([52946, 32767]); // upper ceiling of u32 direct15 bank (0xFFFFFFFF!)
const dirUnp = DFull.wire.radix5.unpack(dirHex);
assert(dirUnp.mode === "direct15" && dirUnp.a.eq(52946) && dirUnp.b.eq(32767), "direct15 upper ceiling failed");

// Cross-check Python build_standalone.py @dqf-lz62-bundle Chiral16 seal in compiled web/rosetta_solver.html
const compiledRosetta = fs.readFileSync(path.join(ROOT, "web/rosetta_solver.html"), "utf8");
const bundleMatch = /Wire\.bundle\.unpack\((\{"v":1,"tag16":\d+[\s\S]*?"savedBps":\d+\})\)/.exec(compiledRosetta);
assert(bundleMatch, "Compiled @dqf-lz62-bundle payload not found in web/rosetta_solver.html");
const compiledBundleObj = JSON.parse(bundleMatch[1]);
const unpackedBundle = DFull.wire.bundle.unpack(compiledBundleObj);
assert(unpackedBundle.tagOk && unpackedBundle.value.docTopics.lattice_cover, "Python->JS @dqf-lz62-bundle Chiral16 boot seal failed");

let caughtTamper = false;
try {
  DFull.wire.bundle.unpack(Object.assign({}, compiledBundleObj, { tag16: compiledBundleObj.tag16 ^ 1 }));
} catch (_) {
  caughtTamper = true;
}
assert(caughtTamper, "Chiral16 bundle boot seal failed to reject tampered tag16");
console.log(
  "7. Extracted Core Engines (2,762 L02 Preimages, direct15 48b, Lattice Cover & Python->JS Bundle #" +
  unpackedBundle.tag16.toString(16).toUpperCase().padStart(4, "0") + " -" +
  Math.trunc(unpackedBundle.savedBps / 100) + "%): PASS"
);

// ---- 8. Chess Arena Single-Heuristic Ablation Switches Verification ----
const chessHtml = fs.readFileSync(path.join(ROOT, "web/dqf_chess_v1_6_standalone.html"), "utf8");
const scriptBlocks = [...chessHtml.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
const coreBlock = scriptBlocks.find((b) => b.indexOf("function createDqfCore()") !== -1);
assert(coreBlock, "createDqfCore() script block not found in web/dqf_chess_v1_6_standalone.html");
const chessSandbox = { Uint8Array, Uint16Array, Uint32Array, Int8Array, Int16Array, Int32Array, Map, Set, Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, JSON, parseInt };
chessSandbox.globalThis = chessSandbox;
const coreIdx = coreBlock.indexOf("function createDqfCore()");
const coreEnd = coreBlock.indexOf("var CORE = createDqfCore();");
vm.runInNewContext(coreBlock.slice(coreIdx, coreEnd) + "\nglobalThis.ChessCore = createDqfCore();", chessSandbox);
const CC = chessSandbox.ChessCore;
assert(CC.runSelfCheckReport().pass, "Chess standalone self-check failed");
for (const ablMode of ["full_dqf", "mat_mob", "order_only", "s32_eval"]) {
  const g = CC.playMinedGame({
    gameId: 0,
    seedIdx: 0,
    openingMoves: ["e2e4", "e7e5", "g1f3", "b8c6"],
    dqfIsWhite: true,
    ruleMode: "equal_depth",
    ablationMode: ablMode,
    budgetOrDepth: 1,
    maxPlies: 14
  });
  assert(g.rows.length > 0, "Chess ablation mode " + ablMode + " produced 0 plies");
}
console.log("8. Chess v1.6 Self-Check & 4 Single-Heuristic Arena Ablation Stacks: PASS");

// ---- 9. Compiled DQF_v12.30_Standalone_Suite.html & dqf_core.js Modular Parity ----
const workerBootSrc = cEnv.DQFCore.buildKernelSource("self");
const primeWorkerEnv = { WebAssembly, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int32Array, Math, Date, Array, Object, String, Number, Boolean, RegExp, Error, RangeError, JSON, TextEncoder, TextDecoder, parseInt };
primeWorkerEnv.self = primeWorkerEnv;
vm.runInNewContext(workerBootSrc, primeWorkerEnv);
assert(
  primeWorkerEnv.DQF &&
  primeWorkerEnv.DQF.verifyAll().allOk &&
  primeWorkerEnv.DQF.certifyPrime("65537", false) === true,
  "Zero-closure DQFCore.buildKernelSource Worker bootstrap failed"
);

const suiteHtml = fs.readFileSync(path.join(ROOT, "web/DQF_v12.30_Standalone_Suite.html"), "utf8");
const suiteBundleMatch = /D\.wire\.bundle\.unpack\((\{"v":1,"tag16":\d+[\s\S]*?"savedBps":\d+\})\)/.exec(suiteHtml);
assert(suiteBundleMatch, "Compiled SUITE_DOC_BUNDLE not found in web/DQF_v12.30_Standalone_Suite.html");
const suiteBundleUnpacked = DFull.bundle.unpack(JSON.parse(suiteBundleMatch[1]));
assert(suiteBundleUnpacked.tagOk && suiteBundleUnpacked.value.wasm_alu, "Suite @dqf-lz62-bundle Chiral16 seal failed");
console.log(
  "9. Modular Standalone Suite & Worker Kernel Parity (Bundle #" +
  suiteBundleUnpacked.tag16.toString(16).toUpperCase().padStart(4, "0") + ", 0 Duplicated ALU): PASS"
);

// ---- 10. v12.49 Extracted Workbench Engines (Collision Radar, VecExpr, 4-Tap Allocator, Multi-Rail Join, CSV/TSV) ----
const tapAlloc = DFull.z2.allocateUnity4Tap(2500, ["Core", "Buffer", "Mod", "Tail"]);
assert(
  tapAlloc.residue === 0 &&
  tapAlloc.taps[0].units + tapAlloc.taps[1].units + tapAlloc.taps[2].units + tapAlloc.taps[3].units === 2500 &&
  tapAlloc.taps[0].role === "Core",
  "allocateUnity4Tap zero-residue budget check failed"
);

const colScan = DFull.l02.scanCollisions([28, 20], [
  { id: "TWIN", a: 28, b: 20 },
  { id: "OCTAVE_BASE", a: 7, b: 5 },
  { id: "RHO_STEP", a: 20, b: 14 },
  { id: "NORM_MIRROR", a: 4, b: 0 }
]);
assert(
  colScan.counts.iso_twin === 1 &&
  colScan.counts.rho_octave === 2 &&
  colScan.counts.norm_conjugate === 1,
  "L02.scanCollisions failed: " + JSON.stringify(colScan.counts)
);

const vecBasis = { R_A: [5, 4], R_B: [21, 14], R_0: [1, 0] };
const vecEval = DFull.vecExpr.evaluateZ2("2*[R_A + (R_B)\u2082] \u2212 R_A ; 3*R_0", vecBasis);
assert(
  vecEval.rails.length === 2 &&
  vecEval.pair[0] === 92 &&
  vecEval.pair[1] === 60,
  "vecExpr multi-rail Z[sqrt(2)] projection failed"
);
const vecBig = DFull.vecExpr.evaluateZ2("2*R_BIG", { R_BIG: [DFull.zint.from("1000000000000000000"), DFull.zint.from(7)] });
assert(vecBig.pair[0].toString(10) === "2000000000000000000" && vecBig.pair[1].eq(14), "vecExpr ZInt promotion failed");

const bundleJoin = DFull.cover.evaluateCompositeBundle([
  { id: "M1", a: 5, b: 4, gates: ["pass", "block", "warn", "off"] },
  { id: "M2", a: 21, b: 14, gates: ["off", "pass", "off", "pass"] }
]);
assert(
  bundleJoin.railJoin.score.bps === 8535 &&
  !bundleJoin.railJoin.score.hasBlock &&
  bundleJoin.sharedPins[0] === 7,
  "evaluateCompositeBundle disjunctive rail join failed"
);

const csvOut = DFull.ui.formatDelimitedTable(["Reg", "Formula"], [["R_A", '2*(A, "B")']], ",");
const tsvOut = DFull.ui.formatDelimitedTable(["Reg", "Formula"], [["R_A", "A\tB\nC"]], "\t");
assert(
  csvOut === 'Reg,Formula\r\nR_A,"2*(A, ""B"")"' &&
  tsvOut === "Reg\tFormula\nR_A\tA B C",
  "RFC-4180 CSV / TSV formatter failed"
);
DFull.ui.registerHeadlessVerify(() => DFull.verifyAll());
assert(typeof globalThis.__DQF_APP_VERIFY__ === "function" && globalThis.__DQF_APP_VERIFY__().allOk, "Headless verify hook failed");
console.log("10. v12.49 Core & UI Engines (Collision Radar, VecExpr, 4-Tap Allocator, Disjunctive Gate Join, CSV/TSV): PASS");
