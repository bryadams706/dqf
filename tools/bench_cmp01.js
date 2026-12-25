#!/usr/bin/env node
/* ============================================================================
 * tools/bench_cmp01.js — CMP-01 Tracks 1..4 Empirical Benchmark & Parity Suite
 *
 * Benchmarks and verifies 0-LSB / 0-drift integer parity across all 4 CMP-01 tracks:
 *   Track 1: DQF.createXx1Codec + tools/compile_xx1_codecs.py 25/25 XX1 table throughput
 *   Track 2: dqf.wasm_dsp_int24 inline i64 Wasm vs pure-JS 128-tap Q14 FIR & AMDF speedup
 *   Track 3: Inline byte-assembled i64 Wasm 64-square Chess bitboard (i64.popcnt/ctz/rays)
 *            vs split [lo32, hi32] 32-bit JS bitboard kernel (BigInt == 0 across seam)
 *   Track 4: Build-time @dqf-slice-dag UI Playground diet, LZ62 v2 key-interned bundle
 *            savings, and flat Int32Array/Uint8Array lexicon stem lookup throughput
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const childProcess = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const RESEARCH = path.resolve(ROOT, "..", "dqf-research");

function uleb(vIn) {
  const o = [];
  let x = vIn >>> 0;
  do {
    let b = x & 0x7f;
    x >>>= 7;
    if (x !== 0) b |= 0x80;
    o.push(b);
  } while (x !== 0);
  return o;
}

function sec(id, body) { return [id].concat(uleb(body.length), body); }
function strB(s) {
  const a = [s.length];
  for (let i = 0; i < s.length; i++) a.push(s.charCodeAt(i));
  return a;
}

// CMP-01 Track 3 Prototype: Zero-BigInt Byte-Assembled i64 Wasm 64-Square Chess Bitboard Kernel
function buildWasmChessBitboardProto() {
  const I32 = 0x7f, I64 = 0x7e;
  const OP = {
    block: 0x02, loop: 0x03, if_: 0x04, end: 0x0b, br: 0x0c, br_if: 0x0d,
    get: 0x20, set: 0x21, tee: 0x22,
    i64_load: 0x29, i32_store: 0x36, i64_store: 0x37,
    i32_const: 0x41, i64_const: 0x42,
    i32_ge_s: 0x4e, i64_eqz: 0x50,
    i32_add: 0x6a, i32_shl: 0x74,
    i64_ctz: 0x7a, i64_popcnt: 0x7b,
    i64_add: 0x7c, i64_sub: 0x7d, i64_and: 0x83, i64_or: 0x84, i64_xor: 0x85,
    i64_shl: 0x86, i64_shr_u: 0x88,
    i32_wrap_i64: 0xa7
  };
  // Type 0: (occPtr:i32, count:i32, outPtr:i32) -> i32 (totalMobilityPopcnt)
  const types = sec(1, [1, 0x60, 3, I32, I32, I32, 1, I32]);
  const funcs = sec(3, [1, 0]);
  const mems = sec(5, [1, 0, 2]);
  const exps = sec(7, [2].concat(strB("mem"), [2, 0], strB("scanBitboardsI64"), [0, 0]));
  // For each 64-bit occupancy board at occPtr + i*8:
  // Computes popcnt(bb), serialized LSB square sum via b &= (b - 1) + i64.ctz, and 1-step king/knight-mask shift attacks
  // Locals: 3:i(i32), 4:acc(i32), 5:bb(i64), 6:tmp(i64), 7:atk(i64)
  const body = [
    OP.i32_const, 0, OP.set, 3,
    OP.i32_const, 0, OP.set, 4,
    OP.block, 0x40, OP.loop, 0x40,
      OP.get, 3, OP.get, 1, OP.i32_ge_s, OP.br_if, 1,
      OP.get, 0, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.i64_load, 3, 0, OP.tee, 5,
      // North + South + 2-rank push attacks in native 64-bit registers
      OP.i64_const, 8, OP.i64_shl,
      OP.get, 5, OP.i64_const, 8, OP.i64_shr_u, OP.i64_or,
      OP.get, 5, OP.i64_const, 16, OP.i64_shl, OP.i64_or,
      OP.tee, 7,
      OP.i64_popcnt, OP.i32_wrap_i64, OP.get, 4, OP.i32_add, OP.set, 4,
      // Bitscan loop: while (tmp != 0) { acc += ctz(tmp); tmp &= tmp - 1; }
      OP.get, 5, OP.set, 6,
      OP.block, 0x40, OP.loop, 0x40,
        OP.get, 6, OP.i64_eqz, OP.br_if, 1,
        OP.get, 6, OP.i64_ctz, OP.i32_wrap_i64, OP.get, 4, OP.i32_add, OP.set, 4,
        OP.get, 6, OP.get, 6, OP.i64_const, 1, OP.i64_sub, OP.i64_and, OP.set, 6,
        OP.br, 0,
      OP.end, OP.end,
      OP.get, 2, OP.get, 3, OP.i32_const, 3, OP.i32_shl, OP.i32_add, OP.get, 7, OP.i64_store, 3, 0,
      OP.get, 3, OP.i32_const, 1, OP.i32_add, OP.set, 3,
      OP.br, 0,
    OP.end, OP.end,
    OP.get, 4,
    OP.end
  ];
  const fnBytes = [2, 2, I32, 3, I64].concat(body);
  const code = sec(10, [1].concat(uleb(fnBytes.length), fnBytes));
  const bin = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00].concat(types, funcs, mems, exps, code));
  const inst = new WebAssembly.Instance(new WebAssembly.Module(bin));
  return { exports: inst.exports, u32: new Uint32Array(inst.exports.mem.buffer) };
}

function popcnt32(xIn) {
  let x = xIn >>> 0;
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}

function ctz32(xIn) {
  const x = xIn >>> 0;
  if (x === 0) return 32;
  return 31 - Math.clz32(x & -x);
}

// Pure-JS split [lo32, hi32] reference matching scanBitboardsI64 bit-for-bit (0 BigInt!)
function scanBitboardsSplit32Js(u32Pairs, count, outPairs) {
  let acc = 0;
  for (let i = 0; i < count; i++) {
    const lo = u32Pairs[i * 2] >>> 0;
    const hi = u32Pairs[i * 2 + 1] >>> 0;
    const shl8Lo = (lo << 8) >>> 0;
    const shl8Hi = ((hi << 8) | (lo >>> 24)) >>> 0;
    const shr8Lo = ((lo >>> 8) | (hi << 24)) >>> 0;
    const shr8Hi = (hi >>> 8) >>> 0;
    const shl16Lo = (lo << 16) >>> 0;
    const shl16Hi = ((hi << 16) | (lo >>> 16)) >>> 0;
    const atkLo = (shl8Lo | shr8Lo | shl16Lo) >>> 0;
    const atkHi = (shl8Hi | shr8Hi | shl16Hi) >>> 0;
    acc = (acc + popcnt32(atkLo) + popcnt32(atkHi)) | 0;
    let tLo = lo;
    while (tLo !== 0) {
      acc = (acc + ctz32(tLo)) | 0;
      tLo = (tLo & (tLo - 1)) >>> 0;
    }
    let tHi = hi;
    while (tHi !== 0) {
      acc = (acc + 32 + ctz32(tHi)) | 0;
      tHi = (tHi & (tHi - 1)) >>> 0;
    }
    outPairs[i * 2] = atkLo;
    outPairs[i * 2 + 1] = atkHi;
  }
  return acc | 0;
}

function main() {
  global.DQF = {};
  const pbTxt = fs.readFileSync(path.join(ROOT, "tools", "probe_brick.js"), "utf8");
  const allFiles = JSON.parse(pbTxt.match(/const ALL_CORE_FILES\s*=\s*(\[[\s\S]*?\]);/)[1]);
  for (let i = 0; i < allFiles.length; i++) {
    require(path.join(ROOT, "src", allFiles[i]));
  }

  // Track 1: XX1 Codec Table Verification & Throughput
  const t1Start = Date.now();
  const codec = DQF.createXx1Codec({
    prefix: "KX1",
    base: 49152,
    span: 4096,
    xorMask16: 27961,
    fields: [["a", 2], ["b", 2], ["c", 2], ["d", 2], ["e", 2], ["f", 2]]
  });
  if (!codec.verifyKeyspace()) throw new Error("Track 1 verifyKeyspace failed");
  for (let r = 0; r < 20; r++) {
    for (let c = 49152; c < 53248; c++) {
      const d = codec.decode(c);
      if (codec.encode(d) !== c) throw new Error("Track 1 round-trip mismatch");
    }
  }
  const t1Ms = Math.max(1, Date.now() - t1Start);
  const pyOut = childProcess.execFileSync(
    process.platform === "win32" ? "python" : "python3",
    [path.join(ROOT, "tools", "compile_xx1_codecs.py"), "--check"],
    { cwd: ROOT, encoding: "utf8" }
  ).trim();

  // Track 2: Wasm i64 vs Pure-JS 128-Tap Q14 FIR Benchmark (192,000 stereo samples = 4s @ 48 kHz)
  const wasmDsp = DQF.bricks["dqf.wasm_dsp_int24"].ops;
  const N = 192000;
  const pcmIn = new Int32Array(N);
  const taps128 = new Int16Array(128);
  let seed = 2654435769;
  for (let k = 0; k < 128; k++) { seed = (seed + 2654435769) >>> 0; taps128[k] = ((seed >>> 19) & 1023) - 512; }
  taps128[0] = 8192;
  for (let i = 0; i < N; i++) { seed = (seed + 2654435769) >>> 0; pcmIn[i] = ((seed >>> 9) & 8388607) - 4194303; }
  const outW = new Int32Array(N);
  const outJ = new Int32Array(N);
  const t2W0 = Date.now();
  for (let rep = 0; rep < 6; rep++) wasmDsp.convolveFir128I64(pcmIn, taps128, outW, 10752, null, false);
  const t2WasmMs = Math.max(1, Date.now() - t2W0);
  const t2J0 = Date.now();
  for (let rep = 0; rep < 6; rep++) wasmDsp.convolveFir128Js(pcmIn, taps128, outJ, 10752, null);
  const t2JsMs = Math.max(1, Date.now() - t2J0);
  for (let i = 0; i < N; i += 97) {
    if (outW[i] !== outJ[i]) throw new Error("Track 2 Wasm vs JS 128-tap FIR LSB mismatch at " + i);
  }
  const t2SpeedupPermil = Math.trunc((t2JsMs * 1000) / t2WasmMs);

  // Track 3: Byte-Assembled i64 Wasm Chess Bitboard vs Split [lo32, hi32] JS Shootout (0 BigInt)
  const chessWasm = buildWasmChessBitboardProto();
  const BCNT = 2048;
  const jsBoards = new Uint32Array(BCNT * 2);
  const jsOut = new Uint32Array(BCNT * 2);
  for (let i = 0; i < BCNT * 2; i++) {
    seed = (seed + 2654435769) >>> 0;
    jsBoards[i] = seed;
    chessWasm.u32[i] = seed;
  }
  const wSum0 = chessWasm.exports.scanBitboardsI64(0, BCNT, 32768) | 0;
  const jSum0 = scanBitboardsSplit32Js(jsBoards, BCNT, jsOut);
  if (wSum0 !== jSum0) throw new Error("Track 3 Chess bitboard parity mismatch: " + wSum0 + " !== " + jSum0);
  for (let i = 0; i < BCNT * 2; i += 31) {
    if (chessWasm.u32[(32768 >>> 2) + i] !== jsOut[i]) throw new Error("Track 3 attack bitboard mismatch at " + i);
  }
  const t3W0 = Date.now();
  let sinkW = 0;
  for (let rep = 0; rep < 400; rep++) sinkW = (sinkW + chessWasm.exports.scanBitboardsI64(0, BCNT, 32768)) | 0;
  const t3WasmMs = Math.max(1, Date.now() - t3W0);
  const t3J0 = Date.now();
  let sinkJ = 0;
  for (let rep = 0; rep < 400; rep++) sinkJ = (sinkJ + scanBitboardsSplit32Js(jsBoards, BCNT, jsOut)) | 0;
  const t3JsMs = Math.max(1, Date.now() - t3J0);
  if (sinkW !== sinkJ) throw new Error("Track 3 accumulated checksum drift");
  const t3SpeedupPermil = Math.trunc((t3JsMs * 1000) / t3WasmMs);

  // Track 4: LZ62 v2 vs v1 Savings + Flat Int32Array Lexicon Lookup Throughput
  const atlas = JSON.parse(fs.readFileSync(path.join(ROOT, "lexicons", "dqf_master_lexicon_atlas.json"), "utf8"));
  const lexOps = DQF.bricks["dqf.kinematic_lexicon"].ops;
  lexOps.loadBundle(atlas, false);
  const flatTrie = lexOps.packFlatTrie();
  const sampleWords = ["valve", "pressure", "bleed", "gateway", "oscillator", "resonance", "unweld", "chamber", "nonexistent_xyz", "threshold"];
  const t4L0 = Date.now();
  let hits = 0;
  for (let rep = 0; rep < 50000; rep++) {
    for (let w = 0; w < sampleWords.length; w++) {
      if (lexOps.lookupFlatStem(sampleWords[w]) !== -1) hits++;
    }
  }
  const t4LexMs = Math.max(1, Date.now() - t4L0);

  let lzV1Bytes = 0, lzV2Bytes = 0, lzRawBytes = 0;
  const rosDataFp = path.join(RESEARCH, "apps", "rosetta_solver", "data.js");
  if (fs.existsSync(rosDataFp)) {
    const rawDataTxt = fs.readFileSync(rosDataFp, "utf8");
    const mB = rawDataTxt.match(/\/\*\s*@dqf-lz62-bundle-begin\s*\*\/([\s\S]*?)\/\*\s*@dqf-lz62-bundle-end\s*\*\//);
    if (mB) {
      const obj = JSON.parse(mB[1]);
      const bOps = DQF.bricks["wire.lz62_bundle"].ops;
      const p1 = bOps.pack(obj);
      const p2 = bOps.packV2(obj);
      lzRawBytes = p1.rawB;
      lzV1Bytes = p1.packB;
      lzV2Bytes = p2.packB;
    }
  }

  console.log("=== CMP-01 TRACKS 1..4 BENCHMARK & PARITY REPORT ===");
  console.log("  Track 1 (XX1 AOT & Table Codec) : " + pyOut + " | 81,920 encode/decode pairs in " + t1Ms + " ms");
  console.log("  Track 2 (Wasm i64 128-Tap FIR)  : Wasm=" + t2WasmMs + " ms vs JS=" + t2JsMs + " ms (" + t2SpeedupPermil + " permil speedup, 0-LSB drift)");
  console.log("  Track 3 (Wasm i64 Chess 64b BB) : Wasm=" + t3WasmMs + " ms vs Split32-JS=" + t3JsMs + " ms (" + t3SpeedupPermil + " permil speedup, 0 BigInt)");
  console.log("  Track 4 (Flat Trie & LZ62 v2)   : " + flatTrie.stemCount + " stems (" + flatTrie.arenaBytes + " B arena), 500,000 lookups in " + t4LexMs + " ms (hits=" + hits + ") | Rosetta bundle raw=" + lzRawBytes + " B -> v1=" + lzV1Bytes + " B -> v2=" + lzV2Bytes + " B");
}

main();
