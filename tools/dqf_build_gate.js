#!/usr/bin/env node
"use strict";
/* ============================================================================
 * tools/dqf_build_gate.js — 5-Gate Zero-Float Build & Release Verification Gate
 *
 * Enforces all 5 compile-time and headless VM invariants before any standalone
 * HTML deliverable is released or synced to Google Drive:
 *   Gate 1: Cross-Brick Constant & LUT Parity + HELIX_SIN_Q64 Discrete Curvature
 *   Gate 2: Regex Quote Hygiene, Multi-Product >>16..31 Guard & LOOK Doc Parity
 *   Gate 3: Deep Runtime Integer, NaN & Float TypedArray Tree Guard
 *   Gate 4: Corner-Case, 16-Wave Polarity-Wrap & 32-Plan L01 Conservation Sweep
 *   Gate 5: Compiled web/*.html CSS/JS Zero-Float & Chiral16 Bundle Boot Audit
 *
 * Hard Invariants for This Script Itself:
 *   FloatLiteral == 0, ContinuousMath == 0, BigInt == 0, ExternalDeps == 0
 *   (Node stdlib fs, path, vm only; \x22 and \x27 inside regex literals).
 * ============================================================================ */

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const REPO_ROOT = path.resolve(__dirname, "..");
const RESEARCH_ROOT = path.resolve(REPO_ROOT, "..", "dqf-research");
const LABS_ROOT = path.resolve(REPO_ROOT, "..", "dqf-labs");
const RECEIPT_CACHE_PATH = path.join(REPO_ROOT, ".cache", "build_gate_receipt.json");
const T0_MS = Date.now();

function failGate(gateNum, msg) {
  console.error("[DQF BUILD GATE " + gateNum + " FAIL] " + msg);
  process.exit(1);
}

function walkJsFiles(dirPath, outList) {
  if (!fs.existsSync(dirPath)) return outList;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (let i = 0; i < entries.length; i++) {
    const ent = entries[i];
    const fp = path.join(dirPath, ent.name);
    if (ent.isDirectory()) {
      walkJsFiles(fp, outList);
    } else if (ent.isFile() && ent.name.slice(-3) === ".js") {
      outList.push(fp);
    }
  }
  return outList;
}

// ============================================================================
// GATE 3 HELPER: Deep Runtime Integer, NaN & Float TypedArray Tree Guard
// ============================================================================
function assertPureIntegerTree(val, label, optVisited, optDepth) {
  const depth = optDepth || 0;
  if (depth > 18) return;
  if (typeof val === "number") {
    if (Number.isNaN(val) || !Number.isSafeInteger(val)) {
      throw new Error("Runtime float/NaN/>53-bit unsafe Number leak at " + label + ": " + String(val));
    }
    return;
  }
  if (ArrayBuffer.isView(val)) {
    const cname = val.constructor && val.constructor.name ? val.constructor.name : "";
    if (val instanceof Float32Array || val instanceof Float64Array || cname === "Float32Array" || cname === "Float64Array") {
      throw new Error("Forbidden Float TypedArray at " + label);
    }
    return;
  }
  if (!val || typeof val !== "object") return;
  const visited = optVisited || new Set();
  if (visited.has(val)) return;
  visited.add(val);
  if (Array.isArray(val)) {
    for (let i = 0; i < val.length; i++) {
      assertPureIntegerTree(val[i], label + "[" + i + "]", visited, depth + 1);
    }
    return;
  }
  const keys = Object.keys(val);
  for (let k = 0; k < keys.length; k++) {
    const prop = val[keys[k]];
    if (typeof prop !== "function") {
      assertPureIntegerTree(prop, label + "." + keys[k], visited, depth + 1);
    }
  }
}

// ============================================================================
// CANONICAL ROSETTA.TXT PARSER & EXECUTABLE GROUND-TRUTH HELPERS (GATE 1R / 3R)
// ============================================================================
function parseCanonicalRosettaSpec(rosettaNorm) {
  const lines = String(rosettaNorm || "").split("\n");
  const sections = Object.create(null);
  const order = [];
  let rungIdx = 0;
  let curTag = "";
  for (let i = 1; i < lines.length; i++) {
    const ln = lines[i].trim();
    if (!ln) continue;
    const mHdr = ln.match(/^\[([A-Z0-9_]+)\s*::\s*(.+)\]$/);
    if (mHdr) {
      curTag = mHdr[1];
      sections[curTag] = { id: curTag, title: mHdr[2].trim(), lines: [] };
      order.push(curTag);
    } else if (!curTag && ln[0] === "[" && ln[ln.length - 1] === "]") {
      rungIdx++;
      const rId = "L" + (rungIdx < 10 ? "0" + String(rungIdx) : String(rungIdx));
      sections[rId] = { id: rId, title: "Core Algebraic Rung " + rId, lines: [ln] };
      order.push(rId);
    } else if (curTag && sections[curTag]) {
      sections[curTag].lines.push(ln);
    }
  }
  return { order: order, sections: sections };
}

function inspectZlqPacketSyntax(packetLine) {
  const s = String(packetLine || "").trim();
  if (s.length < 2 || s[0] !== "[") return { colons: 0, balanced: true };
  let depthParen = 0;
  let depthBrace = 0;
  let depthBracket = 0;
  let colons = 0;
  const startIdx = (s[1] === ":") ? 2 : 1;
  const endIdx = (s[s.length - 1] === "]") ? (s.length - 1) : s.length;
  for (let i = startIdx; i < endIdx; i++) {
    const ch = s[i];
    if (ch === "(") depthParen++;
    else if (ch === ")") depthParen--;
    else if (ch === "{") depthBrace++;
    else if (ch === "}") depthBrace--;
    else if (ch === "[") depthBracket++;
    else if (ch === "]") depthBracket--;
    else if (ch === ":" && depthParen === 0 && depthBrace === 0 && depthBracket === 0) {
      colons++;
    }
    if (depthParen < 0 || depthBrace < 0 || depthBracket < 0) {
      return { colons: colons, balanced: false };
    }
  }
  return {
    colons: colons,
    balanced: (depthParen === 0 && depthBrace === 0 && depthBracket === 0)
  };
}

function runGate3RRosettaExecutableProofs(DFull, rosettaSpec) {
  // 1. Verify every registered SISO brick & studio app cites valid Rosetta.txt sections
  const cat = DFull.catalog();
  for (let bi = 0; bi < cat.bricks.length; bi++) {
    const b = cat.bricks[bi];
    if (!b.doc || !Array.isArray(b.doc.rosettaRef) || b.doc.rosettaRef.length === 0) {
      failGate(3, "Gate 3R: SISO brick '" + b.id + "' missing doc.rosettaRef / Rosetta.txt theorem citation");
    }
    for (let ri = 0; ri < b.doc.rosettaRef.length; ri++) {
      const refId = b.doc.rosettaRef[ri];
      if (!rosettaSpec.sections[refId]) {
        failGate(3, "Gate 3R: SISO brick '" + b.id + "' cites unknown Rosetta.txt section '" + refId + "'");
      }
    }
  }
  for (let ai = 0; ai < cat.apps.length; ai++) {
    const ap = cat.apps[ai];
    if (!ap.doc || !Array.isArray(ap.doc.rosettaRef) || ap.doc.rosettaRef.length === 0) {
      failGate(3, "Gate 3R: Studio app '" + ap.id + "' missing doc.rosettaRef / Rosetta.txt citation");
    }
    for (let ari = 0; ari < ap.doc.rosettaRef.length; ari++) {
      const aRef = ap.doc.rosettaRef[ari];
      if (!rosettaSpec.sections[aRef]) {
        failGate(3, "Gate 3R: Studio app '" + ap.id + "' cites unknown Rosetta.txt section '" + aRef + "'");
      }
    }
  }

  const Z2 = DFull.bricks["z2.p0_quadrature"].ops;
  const Pell = DFull.bricks["z2.p6_pell_unit"];
  const Prng = DFull.bricks["dqf.prng_weyl"].ops;
  const L02 = DFull.bricks["dqf.l02_tape"];
  const S20 = DFull.bricks["dqf.s20_damper"];

  // 2. [KERNEL] & [L01]: 4-Tap Partition of Unity, Pilot Reciprocity & Quadrature Phase Laws
  const uSumA = 2 + (-4) + 10 + (-7);
  const uSumB = (-1) + 3 + (-7) + 5;
  if (uSumA !== 1 || uSumB !== 0 || (5858 + 2426 + 1005 + 711) !== 10000) {
    failGate(3, "Gate 3R [L01/KERNEL]: Partition of Unity (2,-1)+(-4,3)+(10,-7)+(-7,5) !== (1,0)");
  }
  const pilotSum = Z2.add([10, -7], [-7, 5]);
  const pilotRecip = Z2.mul([3, 2], [3, -2]);
  const invConjQ = Z2.mul([-1, 1], [0, 1]);
  if (pilotSum[0] !== 3 || pilotSum[1] !== -2 || pilotRecip[0] !== 1 || pilotRecip[1] !== 0 ||
      invConjQ[0] !== 2 || invConjQ[1] !== -1 || Z2.norm53(3, -2) !== 1 || Z2.norm53(-1, 1) !== -1) {
    failGate(3, "Gate 3R [L01/KERNEL]: Pilot reciprocity or (-1,1)*(0,1)==(2,-1) failed");
  }
  const qRot = Z2.mul([17, 4], [0, 1]);
  const hRot = Z2.mul([17, 4], [2, 0]);
  const n174 = Z2.norm53(17, 4);
  if (n174 !== 257 || Z2.norm53(qRot[0], qRot[1]) !== -2 * n174 || Z2.norm53(hRot[0], hRot[1]) !== 4 * n174) {
    failGate(3, "Gate 3R [KERNEL]: *0->*1 (-2N) or *0->*2 (+4N) norm scaling law failed");
  }

  // 3. [L04], [L06] & [L09]: Pell Unit Powers & Ramanujan Constants
  let curPell = [1, 0];
  const expectedPell = [[1, 1], [3, 2], [7, 5], [17, 12], [41, 29], [99, 70], [239, 169]];
  for (let pk = 0; pk < expectedPell.length; pk++) {
    curPell = Pell.decode(curPell);
    if (curPell[0] !== expectedPell[pk][0] || curPell[1] !== expectedPell[pk][1]) {
      failGate(3, "Gate 3R [L06/L09]: (1,1)^" + (pk + 1) + " Pell ladder drift");
    }
  }
  if (Z2.norm53(41, 17) !== 1103 || Z2.norm53(99, 13) !== 9463 || (99 * 99 - 58 * 13 * 13) !== -1 || (29 * 70 * 13) !== 26390) {
    failGate(3, "Gate 3R [L09/S36]: Ramanujan 1/pi algebraic constants drifted");
  }

  // 4. [L12] & [S08/S37]: Verbatim Canonical L02 Contraction Tapes & Round-Trip Bijection
  function tapeStats(ops) {
    let crc = 0;
    let dsnap = 0;
    for (let i = 0; i < ops.length; i++) {
      if (ops[i] === 0) crc++;
      else if (ops[i] >= 1 && ops[i] <= 4) dsnap++;
    }
    return { crc: crc, dsnap: dsnap, lrad: crc + 2 * dsnap };
  }
  const canonicalTapes = [
    { pair: [15, 8], ops: [2, 2, 0, 4, 2, 4, 7], ref: "L12" },
    { pair: [38, -25], ops: [0, 3, 0, 3, 0, 0, 4, 7], ref: "L12" },
    { pair: [-14, 12], ops: [0, 0, 4, 0, 3, 4, 7], ref: "L12" },
    { pair: [17, 4], ops: [2, 0, 4, 2, 3, 7], crc: 1, dsnap: 4, lrad: 9, ref: "S08" }
  ];
  for (let ti = 0; ti < canonicalTapes.length; ti++) {
    const ct = canonicalTapes[ti];
    const gotOps = L02.encode(ct.pair);
    if (gotOps.join(",") !== ct.ops.join(",")) {
      failGate(3, "Gate 3R [" + ct.ref + "]: Tape(" + ct.pair.join(",") + ") === [" + gotOps.join(",") + "] !== [" + ct.ops.join(",") + "]");
    }
    const decPair = L02.decode(gotOps);
    const d0 = typeof decPair[0] === "number" ? decPair[0] : decPair[0].toNumber();
    const d1 = typeof decPair[1] === "number" ? decPair[1] : decPair[1].toNumber();
    if (d0 !== ct.pair[0] || d1 !== ct.pair[1]) {
      failGate(3, "Gate 3R [" + ct.ref + "]: L02 decode round-trip failed on (" + ct.pair.join(",") + ")");
    }
    if (ct.crc !== undefined) {
      const st = tapeStats(gotOps);
      if (st.crc !== ct.crc || st.dsnap !== ct.dsnap || st.lrad !== ct.lrad) {
        failGate(3, "Gate 3R [" + ct.ref + "]: CRC_v2/D_snap/L_rad mismatch on (" + ct.pair.join(",") + ")");
      }
    }
  }
  const l12Bridge = Z2.mul([38, -26], [1, 1]);
  if (l12Bridge[0] !== -14 || l12Bridge[1] !== 12) {
    failGate(3, "Gate 3R [L12]: ((38,-25)-(0,1))*(1,1) !== (-14,12)");
  }

  // 5. [S09], [S10], [S28] & [S35]: Superhighway D_snap Laws (D_snap == 2, 9, 5)
  for (let k = 1; k <= 8; k++) {
    const s09Pair = [(1 << (k + 1)) - 1, (1 << k) - 1];
    const s09St = tapeStats(L02.encode(s09Pair));
    if (s09St.crc !== (2 * k - 1) || s09St.dsnap !== 2) {
      failGate(3, "Gate 3R [S09]: Superhighway D_snap==2 failed at k=" + k);
    }
  }
  for (let a = 3; a <= 4; a++) {
    const p24 = [(1 << (4 * a)) + (1 << (2 * a)) + 1, (1 << (3 * a)) + (1 << a)];
    const st24 = tapeStats(L02.encode(p24));
    if (st24.crc !== (8 * a - 16) || st24.dsnap !== 9) {
      failGate(3, "Gate 3R [S10]: Phi_24 superhighway D_snap==9 failed at a=" + a);
    }
  }
  for (let a8 = 3; a8 <= 6; a8++) {
    const p8 = [(1 << (2 * a8)) + 1, (1 << a8)];
    const st8 = tapeStats(L02.encode(p8));
    if (st8.dsnap !== 5 || st8.crc !== (4 * a8 - 8)) {
      failGate(3, "Gate 3R [S28/S29/S35]: Phi_8 superhighway (a >= 3) D_snap==5 / CRC_v2==4*a-8 failed at a=" + a8);
    }
  }

  // 6. [S17]: Ammann-Beenker Word_239 == s_3 & Weyl(-1,1) == (985*k + 408) % 2378
  if (Prng.AMMANN_LEN !== 239 || Prng.AMMANN_239.length !== 239 || Z2.norm53(17, 5) !== 239 || Prng.WEYL_MOD !== 2378) {
    failGate(3, "Gate 3R [S17]: Ammann-Beenker Word_239 / s_3 / WEYL_MOD mismatch");
  }
  for (let wk = 0; wk < 16; wk++) {
    const expectedWeyl = (Math.imul(985, wk) + 408) % 2378;
    if (Prng.weyl2378(0, wk) !== expectedWeyl) {
      failGate(3, "Gate 3R [S17]: weyl2378(0, " + wk + ") !== (985*k + 408) % 2378");
    }
  }

  // 7. [S20], [L12_EXT_4BAND] & [S38]: Squeeze-Film Damper, 4-Band Router & Bennett Identity
  const bennettProd = Z2.mul([-2, 2], [1, 1]);
  const damperUnity = Z2.add([-2, 2], [3, -2]);
  if (bennettProd[0] !== 2 || bennettProd[1] !== 0 || damperUnity[0] !== 1 || damperUnity[1] !== 0) {
    failGate(3, "Gate 3R [S20/S38]: Bennett (-2,2)*(1,1)==(2,0) or (-2,2)+(3,-2)==(1,0) failed");
  }
  const s20Fwd = S20.stepFwd({ dc: [19, -13], amp: 11 });
  const expNa = 4 * (-13) - 2 * 19 + 3 * 11;
  const expNb = 2 * 19 - 2 * (-13) - 2 * 11;
  const s20Rev = S20.stepRev(s20Fwd);
  if (s20Fwd.dc[0] !== expNa || s20Fwd.dc[1] !== expNb || s20Rev.dc[0] !== 19 || s20Rev.dc[1] !== -13) {
    failGate(3, "Gate 3R [S20/S38]: Exact division-free Bennett S20 stepFwd/stepRev drifted");
  }
  const b0 = S20.ops.evaluateL12Band(20000000, 14000000);
  const b1 = S20.ops.evaluateL12Band(20000000, 10000000);
  const b2 = S20.ops.evaluateL12Band(20000000, 8800000);
  const b3 = S20.ops.evaluateL12Band(20000000, 5000000);
  if (b0.band !== 0 || b0.sym !== "\\-$->#0" ||
      b1.band !== 1 || b1.sym !== "+*2(6,4)=>@(16,9)." ||
      b2.band !== 2 || b2.sym !== "@,(4,3)!>$.(0,0)" ||
      b3.band !== 3 || b3.sym !== "!>/(*1)=>!*4(12,8)->$0") {
    failGate(3, "Gate 3R [L12/L12_EXT_4BAND]: Ordered 4-band saturation classification or Rosetta L12 sym drifted");
  }
  // CLASS-22 Galois-conjugate real-embedding |DC| & 50-bit stepDcRev ZInt promotion guards
  if (S20.ops.phaseWatchdog135(0, 3, -2, 10).tripped ||
      S20.ops.phaseWatchdog135(0, -3, 2, 10).tripped ||
      S20.ops.phaseWatchdog135(0, 4497540, -3180240, 20).tripped ||
      !S20.ops.phaseWatchdog135(0, 5, 0, 10).tripped) {
    failGate(3, "Gate 3R [L10_EXT_QUAD4/S20/CLASS-22]: phaseWatchdog135 Galois-conjugate |DC| check drifted");
  }
  const hiRev = S20.stepRev({ dc: [5000000000000000, 3000000000000001], amp: 1 });
  const hiRevA = typeof hiRev.dc[0] === "number" ? String(hiRev.dc[0]) : hiRev.dc[0].toString(10);
  if (hiRevA !== "5500000000000001") {
    failGate(3, "Gate 3R [S20/S38/CLASS-22]: stepDcRev >50-bit linear combination lost LSB precision (" + hiRevA + ")");
  }
  if (Z2.ratioBps(1500000000, 3000000000) !== 5000 || Z2.ratioBps(-1, 3) !== -3333) {
    failGate(3, "Gate 3R [L01/CLASS-22]: z2.ratioBps >31-bit denominator or sign symmetry drifted");
  }
  if (typeof DFull.stepZ2DcFwdZ === "function" && typeof DFull.stepZ2DcRevZ === "function") {
    const pkDc = DFull.stepZ2DcRevZ(DFull.stepZ2DcFwdZ([0, 0], 17), 17);
    if (!Array.isArray(pkDc) || !pkDc[0].isZero() || !pkDc[1].isZero()) {
      failGate(3, "Gate 3R [S20]: prime_kernel stepZ2DcFwdZ/stepZ2DcRevZ delegation broken");
    }
  }

  // 8. [S31] & [S32]: (4,4) Isotone Plateau Funnels & Helical D_snap Laws
  const isotones44 = [[82, 58], [82, 59], [82, 60], [124, 82], [126, 82]];
  for (let ii = 0; ii < isotones44.length; ii++) {
    const isoSt = tapeStats(L02.encode(isotones44[ii]));
    if (isoSt.crc !== 4 || isoSt.dsnap !== 4) {
      failGate(3, "Gate 3R [S31]: N=82 isotone (CRC_v2,D_snap)==(4,4) funnel failed on (" + isotones44[ii].join(",") + ")");
    }
  }
  if (tapeStats(L02.encode([78, 58])).dsnap !== 4 ||
      tapeStats(L02.encode([70, 66])).dsnap !== 5 ||
      tapeStats(L02.encode([34, 24])).dsnap !== 4) {
    failGate(3, "Gate 3R [S32]: Duplex / Helix_B D_snap invariants (4, 5, 4) drifted");
  }
}

// ============================================================================
// GATE 1: Cross-Brick Constant & LUT Parity + HELIX_SIN_Q64 Curvature Check
// ============================================================================
function runGate1ConstantAndLutParity(jsFiles, onlyTok) {
  const SHARED_SCALARS = [
    "CEIL_SQ53",
    "CEIL_B_NORM53",
    "CEIL_MUL53",
    "MAX_SAFE_INT",
    "INT24_MAX",
    "SAMPLE_RATE",
    "PELL_SQ2_NUM",
    "PELL_SQ2_DEN"
  ];
  const seen = Object.create(null);

  function recordConst(name, normVal, fp) {
    if (!seen[name]) seen[name] = [];
    seen[name].push({ file: path.relative(path.dirname(REPO_ROOT), fp), val: normVal });
  }

  for (let i = 0; i < jsFiles.length; i++) {
    const fp = jsFiles[i];
    const src = fs.readFileSync(fp, "utf8");

    const reHelix = /\b(?:var|const|let)\s+HELIX_SIN_Q64\s*=\s*(?:new\s+Int32Array\s*\(\s*)?\[([\s\S]*?)\]/g;
    let mh;
    while ((mh = reHelix.exec(src)) !== null) {
      const nums = mh[1]
        .split(",")
        .map(function (s) { return s.trim(); })
        .filter(Boolean)
        .map(function (s) { return parseInt(s, 10); });
      recordConst("HELIX_SIN_Q64", nums.join(","), fp);

      if (nums.length !== 65 || nums[0] !== 0 || nums[64] !== 1024) {
        failGate(1, "HELIX_SIN_Q64 shape fault in " + fp + " (len=" + nums.length + ", [0]=" + nums[0] + ", [64]=" + nums[64] + ")");
      }
      for (let k = 0; k < 64; k++) {
        if (!Number.isInteger(nums[k]) || nums[k] > nums[k + 1]) {
          failGate(1, "HELIX_SIN_Q64 monotonicity fault at idx " + k + " in " + fp);
        }
        if (k >= 1) {
          const dPrev = nums[k] - nums[k - 1];
          const dNext = nums[k + 1] - nums[k];
          if (Math.abs(dNext - dPrev) > 2) {
            failGate(1, "HELIX_SIN_Q64 slope kink |d2| > 2 at idx " + k + " in " + fp + " (dPrev=" + dPrev + ", dNext=" + dNext + ")");
          }
        }
      }
    }

    for (let s = 0; s < SHARED_SCALARS.length; s++) {
      const cname = SHARED_SCALARS[s];
      const reScalar = new RegExp("\\b(?:var|const|let)\\s+" + cname + "\\s*=\\s*(-?\\d+|0x[0-9a-fA-F]+)\\s*;", "g");
      let ms;
      while ((ms = reScalar.exec(src)) !== null) {
        recordConst(cname, String(parseInt(ms[1])), fp);
      }
    }
  }

  const names = Object.keys(seen);
  if (!seen.HELIX_SIN_Q64 || seen.HELIX_SIN_Q64.length < 2) {
    failGate(1, "Expected HELIX_SIN_Q64 across multiple bricks; found " + (seen.HELIX_SIN_Q64 ? seen.HELIX_SIN_Q64.length : 0));
  }
  for (let n = 0; n < names.length; n++) {
    const k = names[n];
    const list = seen[k];
    const refVal = list[0].val;
    for (let j = 1; j < list.length; j++) {
      if (list[j].val !== refVal) {
        failGate(
          1,
          "Cross-brick constant drift on " + k + ": " +
          list[0].file + " (" + refVal + ") !== " + list[j].file + " (" + list[j].val + ")"
        );
      }
    }
  }

  // Gate 1B: Canonical Rosetta Specification (docs/DQF - Rosetta.txt) Immutability Seal
  const rosettaPath = path.join(REPO_ROOT, "docs", "DQF - Rosetta.txt");
  if (!fs.existsSync(rosettaPath)) {
    failGate(1, "Missing canonical specification file docs/DQF - Rosetta.txt");
  }
  const rosettaNorm = fs.readFileSync(rosettaPath, "utf8").replace(/\r\n/g, "\n");
  const rosettaSha = crypto.createHash("sha256").update(rosettaNorm, "utf8").digest("hex");
  const ROSETTA_V6_5_SHA256 = "4ec86123df873c5d08e9fe1fe591a7c96dac6aa2e9c233cf88d094e31cc6d824";
  const rosettaHeaderPrefix = "[_dqf " + String(6) + "." + String(5) + " ::";
  if (rosettaNorm.indexOf(rosettaHeaderPrefix) === 0 && rosettaSha !== ROSETTA_V6_5_SHA256) {
    failGate(
      1,
      "Accidental modification detected in canonical docs/DQF - Rosetta.txt (SHA256 " +
      rosettaSha.slice(0, 12) + " !== " + ROSETTA_V6_5_SHA256.slice(0, 12) +
      "). Revert unintentional edits or bump the [_dqf X_Y ::] specification header."
    );
  }

  // Gate 1R: Rosetta.txt 60-Section Structural Completeness & ZLQ-12 3-Hop Bus Grammar Audit
  const rosettaSpec = parseCanonicalRosettaSpec(rosettaNorm);
  const requiredRosettaTags = [
    "L01", "L02", "L03", "L04", "L05", "L06", "L07", "L08", "L09", "L10", "L11", "L12",
    "KERNEL", "L04_EXT_PROTH_Z2", "L10_EXT_QUAD4", "L12_EXT_4BAND"
  ];
  for (let sNum = 8; sNum <= 88; sNum++) {
    requiredRosettaTags.push("S" + (sNum < 10 ? "0" + String(sNum) : String(sNum)));
  }
  for (let rti = 0; rti < requiredRosettaTags.length; rti++) {
    const reqTag = requiredRosettaTags[rti];
    if (!rosettaSpec.sections[reqTag] || rosettaSpec.sections[reqTag].lines.length === 0) {
      failGate(1, "Gate 1R: Missing or empty canonical section [" + reqTag + "] in docs/DQF - Rosetta.txt");
    }
  }
  const kernelText = rosettaSpec.sections.KERNEL.lines.join(" ");
  if (kernelText.indexOf("Max 3 : hops/line") === -1) {
    failGate(1, "Gate 1R: [KERNEL] in docs/DQF - Rosetta.txt missing 'Max 3 : hops/line' bus rule");
  }
  if (kernelText.indexOf("Ceilings53: (CEIL_SQ53, CEIL_B_NORM53, CEIL_MUL53) == (94906265, 67108863, 54794158)") === -1) {
    failGate(1, "Gate 1R: [KERNEL] in docs/DQF - Rosetta.txt missing canonical Ceilings53 tuple");
  }
  for (let rsi = 0; rsi < rosettaSpec.order.length; rsi++) {
    const sec = rosettaSpec.sections[rosettaSpec.order[rsi]];
    const isCoreRung = /^L(?:0[1-9]|1[0-2])$/.test(sec.id);
    for (let sli = 0; sli < sec.lines.length; sli++) {
      const sLine = sec.lines[sli];
      if (sLine[0] === "[") {
        const syn = inspectZlqPacketSyntax(sLine);
        if (!syn.balanced) {
          failGate(1, "Gate 1R: Unbalanced delimiters in Rosetta.txt section [" + sec.id + "]");
        }
        if (isCoreRung && syn.colons > 3) {
          failGate(1, "Gate 1R: Rosetta.txt core rung [" + sec.id + "] exceeds Max 3 top-level ':' hops/line (found " + syn.colons + ")");
        }
      }
    }
  }

  // Gate 1B-LCK01: Frozen Archival Zenodo Release Metadata Immutability Seal (LCK-01)
  const lockedArchives = [
    {
      fp: path.join(REPO_ROOT, "release", "zenodo_v" + String(12) + "." + String(55), ".zenodo.json"),
      sha: "0c9e3e0fc5224e19b4e8b5ce898e2cd9942dec671656566779d349ec453cdb90"
    },
    {
      fp: path.join(REPO_ROOT, "release", "zenodo_v" + String(12) + "." + String(55), "ZENODO_DEPOSIT_METADATA.md"),
      sha: "25ed85625f845e976d2b0aac5d9fbe08617d169fb2a6cf146c64b068bcc8a9ca"
    },
    {
      fp: path.join(REPO_ROOT, "release", "zenodo_v" + String(12) + "." + String(30), "ZENODO_DEPOSIT_METADATA.md"),
      sha: "512990c6e06db613b93ef741ced6f24355d1c3f2f726891694076374afd47f8f"
    }
  ];
  for (let li = 0; li < lockedArchives.length; li++) {
    const lk = lockedArchives[li];
    if (!fs.existsSync(lk.fp)) continue;
    const normTxt = fs.readFileSync(lk.fp, "utf8").replace(/\r\n/g, "\n");
    const gotSha = crypto.createHash("sha256").update(normTxt, "utf8").digest("hex");
    if (gotSha !== lk.sha) {
      failGate(1, "LCK-01 read-only archival lock tripped on " + path.relative(REPO_ROOT, lk.fp) + " (create a new zenodo_vX_Y folder instead of mutating published record metadata).");
    }
  }

  // Gate 1C: Cross-File X_Y_Z Patch-Version Stamp Parity (AGENTS Rule 7)
  runGate1CVersionParity(onlyTok);

  // Gate 1D: Cross-File 3/4-Char Chiral16 Patch-Prefix Uniqueness Audit (SX1 vs MX1 Collision Guard)
  const prefixByTag = Object.create(null);
  const srcDir = path.join(REPO_ROOT, "src");
  const srcFiles = fs.readdirSync(srcDir).filter(function (f) { return f.slice(-3) === ".js"; });
  const patchLitRe = /(?:\b(?:var|let|const)\s+out\s*=\s*\x22([A-Z]{2,3}[1-9])\x22|\breturn\s+\x22([A-Z]{2,3}[1-9])\x22\s*\+)/g;
  for (let pfi = 0; pfi < srcFiles.length; pfi++) {
    const sName = srcFiles[pfi];
    const sCode = fs.readFileSync(path.join(srcDir, sName), "utf8");
    let pm;
    while ((pm = patchLitRe.exec(sCode)) !== null) {
      const tag = pm[1] || pm[2];
      if (!tag) continue;
      if (prefixByTag[tag] && prefixByTag[tag] !== sName) {
        failGate(1, "Duplicate Chiral16 patch prefix '" + tag + "' emitted across " + prefixByTag[tag] + " and " + sName);
      }
      prefixByTag[tag] = sName;
    }
  }

  // Gate 1E: tests/run_bench.py SISO_IMPACT_MAP 1-for-1 Completeness Against src/*.js
  const benchPyPath = path.join(REPO_ROOT, "tests", "run_bench.py");
  if (fs.existsSync(benchPyPath)) {
    const benchTxt = fs.readFileSync(benchPyPath, "utf8");
    const mapStart = benchTxt.indexOf("SISO_IMPACT_MAP");
    const mapEnd = mapStart >= 0 ? benchTxt.indexOf("\n}", mapStart) : -1;
    const mapBlock = (mapStart >= 0 && mapEnd > mapStart) ? benchTxt.slice(mapStart, mapEnd + 2) : "";
    const mapKeyRe = /\x22([A-Za-z0-9_]+\.js)\x22\s*:/g;
    const mappedSet = Object.create(null);
    let mk;
    while ((mk = mapKeyRe.exec(mapBlock)) !== null) {
      mappedSet[mk[1]] = true;
    }
    for (let sfi = 0; sfi < srcFiles.length; sfi++) {
      if (!mappedSet[srcFiles[sfi]]) {
        failGate(1, "Gate 1E: src/" + srcFiles[sfi] + " is missing from SISO_IMPACT_MAP in tests/run_bench.py (--changed would skip downstream verification)");
      }
    }
    const mappedKeys = Object.keys(mappedSet);
    for (let mki = 0; mki < mappedKeys.length; mki++) {
      if (srcFiles.indexOf(mappedKeys[mki]) < 0) {
        failGate(1, "Gate 1E: tests/run_bench.py SISO_IMPACT_MAP lists non-existent src/" + mappedKeys[mki]);
      }
    }
  }

  return names.length;
}

function extractRequiredVersion(fp, regexObj, roleLabel) {
  const txt = fs.readFileSync(fp, "utf8");
  const m = regexObj.exec(txt);
  if (!m || !m[1]) {
    failGate(1, "Missing X_Y_Z version stamp (" + roleLabel + ") in " + path.relative(path.dirname(REPO_ROOT), fp));
  }
  return m[1];
}

function runGate1CVersionParity(onlyTokOpt) {
  if (!fs.existsSync(RESEARCH_ROOT)) return;
  const onlyTok = String(onlyTokOpt || "").trim().toLowerCase();
  const appChecks = [
    {
      key: "music_lab",
      probes: [
        { fp: path.join(RESEARCH_ROOT, "apps", "music_lab", "view.html"), re: /_dqf\s*<\/span>\s*Music<\/span>\s*<span[^>]*>(\d+\.\d+\.\d+)<\/span>/, role: "view.cmd-brand" },
        { fp: path.join(RESEARCH_ROOT, "apps", "music_lab", "controller.js"), re: /title:\s*\x22DQF\s+Music\s+Lab\s+(\d+\.\d+\.\d+)/, role: "controller.registerApp" },
        { fp: path.join(RESEARCH_ROOT, "apps", "music_lab", "data.js"), re: /\x22DQF\s+Music\s+Lab\s+(\d+\.\d+\.\d+)/, role: "data.music_overview" },
        { fp: path.join(RESEARCH_ROOT, "web_vault", "templates", "music_lab.template.html"), re: /<title>DQF\s+Music\s+Lab\s+(\d+\.\d+\.\d+)/, role: "template.<title>" },
        { fp: path.join(RESEARCH_ROOT, "web", "dqf_music_lab.html"), re: /<title>DQF\s+Music\s+Lab\s+(\d+\.\d+\.\d+)/, role: "web.<title>", opt: true },
        { fp: path.join(RESEARCH_ROOT, "web", "dqf_music_lab.html"), re: /_dqf\s*<\/span>\s*Music<\/span>\s*<span[^>]*>(\d+\.\d+\.\d+)<\/span>/, role: "web.cmd-brand", opt: true },
        { fp: path.join(RESEARCH_ROOT, "index.html"), re: /Music\s+Lab\s+(\d+\.\d+\.\d+)/, role: "dqf-research/index.html", fullOnly: true },
        { fp: path.join(LABS_ROOT, "index.html"), re: /Music\s+Lab\s+(\d+\.\d+\.\d+)/, role: "dqf-labs/index.html", opt: true, fullOnly: true }
      ]
    },
    {
      key: "ui_playground",
      probes: [
        { fp: path.join(RESEARCH_ROOT, "apps", "ui_playground", "view.html"), re: /_dqf\s*<\/span>\s*UI\s+Lab<\/span>\s*<span[^>]*>(\d+\.\d+\.\d+)<\/span>/, role: "view.cmd-brand" },
        { fp: path.join(RESEARCH_ROOT, "apps", "ui_playground", "controller.js"), re: /title:\s*\x22DQF\s+UI\s+Playground\s+(\d+\.\d+\.\d+)/, role: "controller.registerApp" },
        { fp: path.join(RESEARCH_ROOT, "web_vault", "templates", "ui_playground.template.html"), re: /<title>DQF\s+UI\s+Playground\s+(\d+\.\d+\.\d+)/, role: "template.<title>" },
        { fp: path.join(RESEARCH_ROOT, "web", "dqf_ui_playground.html"), re: /<title>DQF\s+UI\s+Playground\s+(\d+\.\d+\.\d+)/, role: "web.<title>", opt: true },
        { fp: path.join(RESEARCH_ROOT, "web", "dqf_ui_playground.html"), re: /_dqf\s*<\/span>\s*UI\s+Lab<\/span>\s*<span[^>]*>(\d+\.\d+\.\d+)<\/span>/, role: "web.cmd-brand", opt: true },
        { fp: path.join(RESEARCH_ROOT, "index.html"), re: /UI\s+Playground\s+(\d+\.\d+\.\d+)/, role: "dqf-research/index.html", fullOnly: true },
        { fp: path.join(LABS_ROOT, "index.html"), re: /UI\s+Playground\s+(\d+\.\d+\.\d+)/, role: "dqf-labs/index.html", opt: true, fullOnly: true }
      ]
    },
    {
      key: "rosetta_solver",
      probes: [
        { fp: path.join(RESEARCH_ROOT, "apps", "rosetta_solver", "view.html"), re: /_dqf\s*<\/span>\s*Rosetta<\/span>\s*<span[^>]*>(\d+\.\d+\.\d+)<\/span>/, role: "view.cmd-brand" },
        { fp: path.join(RESEARCH_ROOT, "apps", "rosetta_solver", "controller.js"), re: /title:\s*\x22DQF\s+Modular\s+SISO\s+Rosetta\s+Transducer\s+(\d+\.\d+\.\d+)/, role: "controller.registerApp" },
        { fp: path.join(RESEARCH_ROOT, "web_vault", "templates", "rosetta_solver.template.html"), re: /<title>DQF\s+Modular\s+SISO\s+Rosetta\s+Transducer\s+(\d+\.\d+\.\d+)/, role: "template.<title>" },
        { fp: path.join(RESEARCH_ROOT, "web", "rosetta_solver.html"), re: /<title>DQF\s+Modular\s+SISO\s+Rosetta\s+Transducer\s+(\d+\.\d+\.\d+)/, role: "web.<title>", opt: true },
        { fp: path.join(RESEARCH_ROOT, "web", "rosetta_solver.html"), re: /_dqf\s*<\/span>\s*Rosetta<\/span>\s*<span[^>]*>(\d+\.\d+\.\d+)<\/span>/, role: "web.cmd-brand", opt: true },
        { fp: path.join(RESEARCH_ROOT, "index.html"), re: /Rosetta\s+(\d+\.\d+\.\d+)/, role: "dqf-research/index.html", fullOnly: true },
        { fp: path.join(LABS_ROOT, "index.html"), re: /Rosetta\s+(\d+\.\d+\.\d+)/, role: "dqf-labs/index.html", opt: true, fullOnly: true }
      ]
    },
    {
      key: "dqf_deck",
      probes: [
        { fp: path.join(RESEARCH_ROOT, "web_vault", "templates", "dqf_deck.template.html"), re: /<title>DQF\s+Unified\s+SISO\s+Cartridge\s+Deck\s+(\d+\.\d+\.\d+)/, role: "template.<title>" },
        { fp: path.join(RESEARCH_ROOT, "web_vault", "templates", "dqf_deck.template.html"), re: /_dqf\s+Deck\s+(\d+\.\d+\.\d+)/, role: "template.deck-strip" },
        { fp: path.join(RESEARCH_ROOT, "web", "dqf_deck.html"), re: /<title>DQF\s+Unified\s+SISO\s+Cartridge\s+Deck\s+(\d+\.\d+\.\d+)/, role: "web.<title>", opt: true },
        { fp: path.join(RESEARCH_ROOT, "web", "dqf_deck.html"), re: /_dqf\s+Deck\s+(\d+\.\d+\.\d+)/, role: "web.deck-strip", opt: true },
        { fp: path.join(RESEARCH_ROOT, "index.html"), re: /Unified\s+SISO\s+Cartridge\s+Deck\s+(\d+\.\d+\.\d+)/, role: "dqf-research/index.html", fullOnly: true },
        { fp: path.join(LABS_ROOT, "index.html"), re: /Unified\s+SISO\s+Cartridge\s+Deck\s+(\d+\.\d+\.\d+)/, role: "dqf-labs/index.html", opt: true, fullOnly: true }
      ]
    },
    {
      key: "studio_v4",
      probes: [
        { fp: path.join(RESEARCH_ROOT, "apps", "studio_v4", "view.html"), re: /_dqf\s*<\/span>\s*Studio\s+v4<\/span>\s*<span[^>]*>(\d+\.\d+\.\d+)<\/span>/, role: "view.cmd-brand" },
        { fp: path.join(RESEARCH_ROOT, "apps", "studio_v4", "controller.js"), re: /title:\s*\x22DQF\s+Reference\s+Rock\s+Studio\s+(\d+\.\d+\.\d+)/, role: "controller.registerApp" },
        { fp: path.join(RESEARCH_ROOT, "apps", "studio_v4", "data.js"), re: /\x22DQF\s+Reference\s+Rock\s+Studio\s+(\d+\.\d+\.\d+)/, role: "data.static_bundle" },
        { fp: path.join(RESEARCH_ROOT, "web_vault", "templates", "studio_v4.template.html"), re: /<title>DQF\s+Reference\s+Rock\s+Studio\s+(\d+\.\d+\.\d+)/, role: "template.<title>" },
        { fp: path.join(RESEARCH_ROOT, "web", "dqf_studio_v4.html"), re: /<title>DQF\s+Reference\s+Rock\s+Studio\s+(\d+\.\d+\.\d+)/, role: "web.<title>", opt: true },
        { fp: path.join(RESEARCH_ROOT, "web", "dqf_studio_v4.html"), re: /_dqf\s*<\/span>\s*Studio\s+v4<\/span>\s*<span[^>]*>(\d+\.\d+\.\d+)<\/span>/, role: "web.cmd-brand", opt: true }
      ]
    }
  ];

  for (let a = 0; a < appChecks.length; a++) {
    const item = appChecks[a];
    if (onlyTok && item.key.indexOf(onlyTok) < 0) continue;
    let refVer = "";
    let refRole = "";
    for (let p = 0; p < item.probes.length; p++) {
      const pr = item.probes[p];
      if (pr.fullOnly && onlyTok) continue;
      if (!fs.existsSync(pr.fp)) {
        if (pr.opt) continue;
        failGate(1, "Missing version-checked file " + pr.fp);
      }
      const gotVer = extractRequiredVersion(pr.fp, pr.re, item.key + ":" + pr.role);
      if (!refVer) {
        refVer = gotVer;
        refRole = pr.role;
      } else if (gotVer !== refVer) {
        failGate(
          1,
          "Version-stamp drift on " + item.key + " (AGENTS Rule 7): " +
          refRole + " has " + refVer + " vs " + pr.role + " has " + gotVer
        );
      }
    }
  }

  // Gate 1D: CLI Tooling Brick-Loader, Native-Pack & CommonJS Installer Export Parity Guard (CLASS-46)
  const srcDir = path.join(REPO_ROOT, "src");
  const packsDir = path.join(REPO_ROOT, "packs");
  if (fs.existsSync(srcDir)) {
    const srcEntries = fs.readdirSync(srcDir, { withFileTypes: true });
    const srcJsNames = [];
    for (let s = 0; s < srcEntries.length; s++) {
      if (srcEntries[s].isFile() && srcEntries[s].name.slice(-3) === ".js") {
        srcJsNames.push(srcEntries[s].name);
        if (CORE_ORDER_FULL.indexOf(srcEntries[s].name) < 0) {
          failGate(1, "CLI loader drift: dqf_build_gate.js CORE_ORDER_FULL is missing src/" + srcEntries[s].name);
        }
      }
    }
    const packJsNames = [];
    if (fs.existsSync(packsDir)) {
      const packEntries = fs.readdirSync(packsDir, { withFileTypes: true });
      for (let pk = 0; pk < packEntries.length; pk++) {
        if (packEntries[pk].isFile() && packEntries[pk].name.slice(-8) === ".pack.js") {
          packJsNames.push(packEntries[pk].name);
          if (CORE_ORDER_FULL.indexOf("../packs/" + packEntries[pk].name) < 0) {
            failGate(1, "CLI pack-loader drift (CLASS-46): dqf_build_gate.js CORE_ORDER_FULL is missing packs/" + packEntries[pk].name);
          }
        }
      }
    }
    const loaderTargets = [
      path.join(REPO_ROOT, "src", "apps", "dqf_core_bundle.template.js"),
      path.join(REPO_ROOT, "tools", "preflight_context.js"),
      path.join(REPO_ROOT, "tools", "inspect_siso_catalog.js"),
      path.join(REPO_ROOT, "tools", "diagnose_fault.js"),
      path.join(REPO_ROOT, "tools", "probe_brick.js"),
      path.join(REPO_ROOT, "tools", "dqf_golden_lock.js"),
      path.join(REPO_ROOT, "tests", "verify_siso_bricks.js"),
      path.join(REPO_ROOT, "tests", "run_bench.py")
    ];
    for (let lt = 0; lt < loaderTargets.length; lt++) {
      const lfp = loaderTargets[lt];
      if (!fs.existsSync(lfp)) continue;
      const ltxt = fs.readFileSync(lfp, "utf8");
      for (let sj = 0; sj < srcJsNames.length; sj++) {
        if (ltxt.indexOf(srcJsNames[sj]) < 0) {
          failGate(1, "CLI loader drift: " + path.basename(lfp) + " is missing src/" + srcJsNames[sj]);
        }
      }
      for (let pj = 0; pj < packJsNames.length; pj++) {
        if (ltxt.indexOf(packJsNames[pj]) < 0) {
          failGate(1, "CLI pack-loader drift (CLASS-46): " + path.basename(lfp) + " is missing packs/" + packJsNames[pj]);
        }
      }
    }
  }
}

// ============================================================================
// GATE 2: Regex Quote Hygiene, Multi-Product >>16..31 & Limiter LOOK Doc Check
// ============================================================================
const REGEX_PRECEDING_WORDS = {
  return: 1, throw: 1, case: 1, delete: 1, typeof: 1, void: 1,
  in: 1, instanceof: 1, new: 1, yield: 1, await: 1, else: 1, do: 1
};

function isAsciiIdentStart(cc) {
  return (cc >= 65 && cc <= 90) || (cc >= 97 && cc <= 122) || cc === 95 || cc === 36;
}

function isAsciiIdentPart(cc) {
  return isAsciiIdentStart(cc) || (cc >= 48 && cc <= 57);
}

function isAsciiAlpha(cc) {
  return (cc >= 65 && cc <= 90) || (cc >= 97 && cc <= 122);
}

function lexJsAndCheckRegexQuotes(code, label) {
  const n = code.length;
  const buf = new Uint16Array(n);
  for (let p = 0; p < n; p++) {
    buf[p] = code.charCodeAt(p);
  }
  let i = 0;
  let line = 1;
  let prevTok = "start";

  while (i < n) {
    const cc = buf[i];
    if (cc === 10) {
      line++;
      i++;
      continue;
    }
    if (cc === 32 || cc === 9 || cc === 13) {
      i++;
      continue;
    }
    if (cc === 47 && i + 1 < n && buf[i + 1] === 47) {
      while (i < n && buf[i] !== 10) {
        buf[i] = 32;
        i++;
      }
      continue;
    }
    if (cc === 47 && i + 1 < n && buf[i + 1] === 42) {
      buf[i] = 32;
      buf[i + 1] = 32;
      i += 2;
      while (i < n && !(buf[i] === 42 && i + 1 < n && buf[i + 1] === 47)) {
        if (buf[i] === 10) {
          line++;
        } else {
          buf[i] = 32;
        }
        i++;
      }
      if (i + 1 < n) {
        buf[i] = 32;
        buf[i + 1] = 32;
        i += 2;
      }
      continue;
    }
    if (cc === 34 || cc === 39 || cc === 96) {
      const q = cc;
      i++;
      while (i < n && buf[i] !== q) {
        if (buf[i] === 92 && i + 1 < n) {
          buf[i] = 32;
          if (buf[i + 1] === 10) {
            line++;
          } else {
            buf[i + 1] = 32;
          }
          i += 2;
          continue;
        }
        if (buf[i] === 10) {
          line++;
        } else {
          buf[i] = 32;
        }
        i++;
      }
      if (i < n) {
        i++;
      }
      prevTok = "expr_end";
      continue;
    }
    if (cc === 47 && prevTok !== "expr_end") {
      let j = i + 1;
      let inClass = false;
      let rawQuoteCode = 0;
      while (j < n && buf[j] !== 10) {
        const rc = buf[j];
        if (rc === 92 && j + 1 < n) {
          j += 2;
          continue;
        }
        if (rc === 91) inClass = true;
        else if (rc === 93) inClass = false;
        else if (rc === 47 && !inClass) break;
        if ((rc === 34 || rc === 39) && rawQuoteCode === 0) rawQuoteCode = rc;
        j++;
      }
      if (j < n && buf[j] === 47) {
        if (rawQuoteCode !== 0) {
          failGate(2, "Unescaped quote inside regex literal at " + label + ":" + line + " -> " + code.slice(i, j + 1));
        }
        let endRx = j + 1;
        while (endRx < n && isAsciiAlpha(buf[endRx])) endRx++;
        for (let z = i; z < endRx; z++) buf[z] = 32;
        i = endRx;
        prevTok = "expr_end";
        continue;
      }
    }
    if (isAsciiIdentStart(cc)) {
      let k = i + 1;
      while (k < n && isAsciiIdentPart(buf[k])) k++;
      const word = code.slice(i, k);
      prevTok = REGEX_PRECEDING_WORDS[word] ? "op" : "expr_end";
      i = k;
      continue;
    }
    if ((cc >= 48 && cc <= 57) || cc === 41 || cc === 93) {
      prevTok = "expr_end";
      i++;
      continue;
    }
    prevTok = "op";
    i++;
  }

  const chunks = [];
  for (let pos = 0; pos < n; pos += 8192) {
    const end = pos + 8192 < n ? pos + 8192 : n;
    chunks.push(String.fromCharCode.apply(null, buf.subarray(pos, end)));
  }
  return chunks.join("");
}

function runGate2StaticHygiene(jsFiles) {
  const multiProdShiftRe = /\([^()\n]*\*[^()\n]*\*[^()\n]*\)\s*>>>?\s*(?:1[6-9]|2\d|3[01])\b/;
  const floatLitRe = /(?<![A-Za-z0-9_$.])\d+\.\d+(?:[eE][+-]?\d+)?\b/;

  for (let i = 0; i < jsFiles.length; i++) {
    const fp = jsFiles[i];
    const rel = path.relative(path.dirname(REPO_ROOT), fp);
    const raw = fs.readFileSync(fp, "utf8");
    const stripped = lexJsAndCheckRegexQuotes(raw, rel);
    const lines = stripped.split(/\r?\n/);
    for (let ln = 0; ln < lines.length; ln++) {
      if (multiProdShiftRe.test(lines[ln])) {
        failGate(2, "Unshifted multi-term product before >>16..31 (Int32 overflow risk) at " + rel + ":" + (ln + 1));
      }
      if (floatLitRe.test(lines[ln])) {
        failGate(2, "Float literal detected at " + rel + ":" + (ln + 1));
      }
    }
  }

  // Limiter LOOK lookahead doc/UI parity check
  const mlPath = path.join(REPO_ROOT, "src", "music_fx_rack.js");
  const mlSrc = fs.readFileSync(mlPath, "utf8");
  const mLook = mlSrc.match(/\bvar\s+LOOK\s*=\s*(\d+)\s*;/);
  if (!mLook) failGate(2, "Could not locate var LOOK = <int>; inside src/music_fx_rack.js");
  const lookSamples = parseInt(mLook[1], 10);
  if (lookSamples === 256) {
    const lookTargets = [
      mlPath,
      path.join(REPO_ROOT, "src", "music_qsp_filter.js"),
      path.join(REPO_ROOT, "src", "music_distortion.js"),
      path.join(REPO_ROOT, "src", "music_cymbal.js"),
      path.join(REPO_ROOT, "src", "music_lattice.js"),
      path.join(REPO_ROOT, "src", "music_gravity.js"),
      path.join(REPO_ROOT, "src", "music_chord_progression.js"),
      path.join(REPO_ROOT, "src", "music_genre.js"),
      path.join(REPO_ROOT, "src", "music_song_producer.js"),
      path.join(REPO_ROOT, "src", "music_orbital_song.js"),
      path.join(REPO_ROOT, "src", "music_core.js"),
      path.join(REPO_ROOT, "src", "wasm_qsp_int24.js"),
      path.join(REPO_ROOT, "src", "music_arrangement.js"),
      path.join(REPO_ROOT, "src", "music_generators.js"),
      path.join(REPO_ROOT, "src", "music_interest.js"),
      path.join(REPO_ROOT, "src", "music_band_field.js"),
      path.join(REPO_ROOT, "src", "music_full_band.js"),
      path.join(REPO_ROOT, "src", "music_vocal_harmonics.js"),
      path.join(REPO_ROOT, "src", "music_acoustic_unplugged.js"),
      path.join(REPO_ROOT, "src", "music_chamber_palette.js"),
      path.join(REPO_ROOT, "src", "music_harmony_solo.js"),
      path.join(REPO_ROOT, "src", "music_lead_vocal.js"),
      path.join(REPO_ROOT, "src", "music_guitar_waveguide.js"),
      path.join(REPO_ROOT, "src", "music_guitar_tab.js"),
      path.join(REPO_ROOT, "src", "music_vocal_coach.js"),
      path.join(REPO_ROOT, "src", "music_tone_forge.js"),
      path.join(REPO_ROOT, "src", "music_fourier_synth.js"),
      path.join(REPO_ROOT, "src", "rosetta_synth.js"),
      path.join(REPO_ROOT, "src", "orbital_stacked_voice.js"),
      path.join(REPO_ROOT, "src", "svt_bass.js"),
      path.join(REPO_ROOT, "src", "music_ref_amp.js"),
      path.join(REPO_ROOT, "src", "music_writers_room.js"),
      path.join(REPO_ROOT, "src", "music_style_harvester.js"),
      path.join(RESEARCH_ROOT, "apps", "music_lab", "controller.js"),
      path.join(RESEARCH_ROOT, "apps", "music_lab", "data.js"),
      path.join(RESEARCH_ROOT, "apps", "music_lab", "view.html"),
      path.join(RESEARCH_ROOT, "web", "dqf_music_lab.html")
    ];
    for (let t = 0; t < lookTargets.length; t++) {
      const tp = lookTargets[t];
      if (!fs.existsSync(tp)) continue;
      const txt = fs.readFileSync(tp, "utf8");
      if (/64-Sample|64-Smp|64-sample\s*\(1333\s*us\)/i.test(txt)) {
        failGate(2, "Stale 64-Sample limiter label in " + path.basename(tp) + " while LOOK === " + lookSamples);
      }
    }
  }
  return lookSamples;
}

// ============================================================================
// GATE 4: Headless VM (document === undefined) Corner-Case & Conservation Sweep
// ============================================================================
const CORE_ORDER_NO_ZINT = [
  "siso_bus.js", "host_bridge.js", "audio_sfx.js", "ui_lens.js",
  "z2_alu.js", "prng_weyl.js", "nafrho.js", "l02_tape.js",
  "lattice_cover.js", "pll_stencil.js", "lz62_bundle.js",
  "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "../packs/style_harvester_data.pack.js",
  "kinematic_lexicon.js", "variation_gravity.js", "bare_prose.js", "kinematic_twin.js", "domain_skin.js",
  "csv_cartridge.js", "problem_solver.js", "agent_link.js", "dc_manifold.js", "env_persona.js", "pressure_timelapse.js", "reckless_sculptor.js",
  "music_core.js", "rosetta_atoms.js", "synchro_transmission.js", "rosetta_seeds.js", "rosetta_bodies.js", "rosetta_modifiers.js", "wasm_qsp_int24.js", "music_fourier_synth.js", "rosetta_synth.js", "orbital_stacked_voice.js", "svt_bass.js", "music_arrangement.js", "music_generators.js", "music_interest.js", "music_band_field.js", "music_full_band.js", "music_vocal_harmonics.js", "music_acoustic_unplugged.js", "music_chamber_palette.js", "music_harmony_solo.js", "music_lead_vocal.js", "music_guitar_waveguide.js", "music_ref_amp.js", "music_qsp_filter.js", "music_distortion.js", "music_fx_rack.js", "music_cymbal.js", "music_lattice.js", "music_gravity.js", "music_chord_progression.js", "music_genre.js", "music_song_producer.js", "music_orbital_song.js", "music_guitar_tab.js", "music_vocal_coach.js", "music_tone_forge.js", "music_writers_room.js", "music_style_harvester.js", "feedback_seal.js", "ui_math_q64.js", "ui_studio.js", "ui_page_layout.js", "sieve_kitter.js"
];

const CORE_ORDER_FULL = [
  "siso_bus.js", "host_bridge.js", "audio_sfx.js", "ui_lens.js",
  "z2_alu.js", "prng_weyl.js", "zint_wasm.js", "nafrho.js",
  "l02_tape.js", "lattice_cover.js", "vec_expr.js", "pll_stencil.js",
  "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "../packs/style_harvester_data.pack.js", "kinematic_lexicon.js", "variation_gravity.js", "bare_prose.js", "kinematic_twin.js",
  "domain_skin.js", "fermat_ecc48.js", "wire_ecc.js", "csv_cartridge.js",
  "problem_solver.js", "agent_link.js", "dc_manifold.js", "env_persona.js", "pressure_timelapse.js", "reckless_sculptor.js", "music_core.js", "rosetta_atoms.js", "synchro_transmission.js", "rosetta_seeds.js", "rosetta_bodies.js", "rosetta_modifiers.js", "wasm_qsp_int24.js", "music_fourier_synth.js", "rosetta_synth.js", "orbital_stacked_voice.js", "svt_bass.js", "music_arrangement.js",
  "music_generators.js", "music_interest.js", "music_band_field.js", "music_full_band.js", "music_vocal_harmonics.js", "music_acoustic_unplugged.js", "music_chamber_palette.js", "music_harmony_solo.js", "music_lead_vocal.js", "music_guitar_waveguide.js", "music_ref_amp.js", "music_qsp_filter.js", "music_distortion.js", "music_fx_rack.js", "music_cymbal.js", "music_lattice.js", "music_gravity.js", "music_chord_progression.js", "music_genre.js", "music_song_producer.js", "music_orbital_song.js", "music_guitar_tab.js", "music_vocal_coach.js", "music_tone_forge.js", "music_writers_room.js", "music_style_harvester.js",
  "prime_kernel.js", "feedback_seal.js", "ui_math_q64.js", "ui_studio.js", "ui_page_layout.js", "sieve_kitter.js"
];

function createHeadlessVmDqf(fileList) {
  // Execute inside an isolated Web-Worker-like lexical root (document === undefined, window === undefined)
  // in the native V8 realm so TurboFan JIT compiles 48 kHz Int32Array DSP loops without node:vm C++ proxy traps.
  const rootScope = Object.create(null);
  rootScope.globalThis = rootScope;
  rootScope.self = rootScope;
  rootScope.console = console;
  rootScope.Uint8Array = Uint8Array;
  rootScope.Uint16Array = Uint16Array;
  rootScope.Uint32Array = Uint32Array;
  rootScope.Int8Array = Int8Array;
  rootScope.Int16Array = Int16Array;
  rootScope.Int32Array = Int32Array;
  rootScope.ArrayBuffer = ArrayBuffer;
  rootScope.DataView = DataView;
  rootScope.WebAssembly = typeof WebAssembly !== "undefined" ? WebAssembly : undefined;
  rootScope.TextEncoder = typeof TextEncoder !== "undefined" ? TextEncoder : undefined;
  rootScope.TextDecoder = typeof TextDecoder !== "undefined" ? TextDecoder : undefined;
  for (let i = 0; i < fileList.length; i++) {
    const fp = path.join(REPO_ROOT, "src", fileList[i]);
    const code = fs.readFileSync(fp, "utf8");
    const modObj = { exports: {} };
    const fn = new Function("globalThis", "self", "window", "document", "module", "exports", code + "\n//# sourceURL=" + fileList[i]);
    fn(rootScope, rootScope, undefined, undefined, modObj, modObj.exports);
    if (fileList[i].indexOf("../") !== 0 && fileList[i].slice(-3) === ".js") {
      const stem = fileList[i].slice(0, -3);
      const expFnName = "install_" + stem;
      if (!modObj.exports || typeof modObj.exports[expFnName] !== "function") {
        failGate(
          1,
          "Installer export drift (CLASS-46): src/" + fileList[i] +
          " must export " + expFnName + " (got [" + Object.keys((modObj && modObj.exports) || {}).join(", ") + "])"
        );
      }
    }
  }
  return rootScope.DQF;
}

function compactJsForFingerprint(fnStr) {
  const norm = String(fnStr || "").replace(/\r\n/g, "\n");
  const noBlock = norm.replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*$/gm, "");
  const noSlash = noBlock.replace(/^[ \t]*\/\/[^\n]*$/gm, "");
  const lines = noSlash.split("\n");
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i].trim();
    if (s) out.push(s);
  }
  return out.join("\n");
}

function fingerprintLiveBrick(br) {
  const h = crypto.createHash("sha256");
  h.update(String(br && br.id ? br.id : ""));
  h.update("\n");
  const methods = ["encode", "decode", "stepFwd", "stepRev", "verify", "datum"];
  for (let m = 0; m < methods.length; m++) {
    const k = methods[m];
    if (br && typeof br[k] === "function") {
      h.update(k + ":" + compactJsForFingerprint(br[k].toString()) + "\n");
    }
  }
  if (br && br.ops && typeof br.ops === "object") {
    const opKeys = Object.keys(br.ops).sort();
    for (let j = 0; j < opKeys.length; j++) {
      const ok = opKeys[j];
      const ov = br.ops[ok];
      if (typeof ov === "function") {
        h.update("op." + ok + ":" + compactJsForFingerprint(ov.toString()) + "\n");
      } else {
        h.update("opv." + ok + ":" + typeof ov + "\n");
      }
    }
  }
  return h.digest("hex");
}

function assertStereoMasteringHealth(audioRes, gainBps, label) {
  assertPureIntegerTree(audioRes, label);
  const pcmL = audioRes && audioRes.pcmL;
  const pcmR = audioRes && audioRes.pcmR;
  if (!pcmL || !pcmR || pcmL.length < 48000 || pcmR.length !== pcmL.length) {
    failGate(4, "Invalid stereo PCM buffer shape in " + label);
  }
  const n = pcmL.length;
  const targetCeil = Math.trunc((8388607 * Math.max(500, Math.min(9900, Math.trunc(gainBps || 7800)))) / 10000);
  let peakL = 0;
  let peakR = 0;
  let sumL = 0;
  let sumR = 0;
  let runCeil = 0;
  let maxPinnedRun = 0;
  let maxStep = 0;
  for (let i = 0; i < n; i++) {
    const vL = pcmL[i];
    const vR = pcmR[i];
    const aL = Math.abs(vL);
    const aR = Math.abs(vR);
    if (aL > peakL) peakL = aL;
    if (aR > peakR) peakR = aR;
    sumL += vL;
    sumR += vR;
    const mag = aL >= aR ? aL : aR;
    if (mag >= targetCeil) {
      runCeil++;
      if (runCeil > maxPinnedRun) maxPinnedRun = runCeil;
    } else {
      runCeil = 0;
    }
    if (i > 0) {
      const dL = Math.abs(vL - pcmL[i - 1]);
      const dR = Math.abs(vR - pcmR[i - 1]);
      const st = dL >= dR ? dL : dR;
      if (st > maxStep) maxStep = st;
    }
  }
  if (peakL <= 500000 || peakR <= 500000 || peakL > 8388607 || peakR > 8388607) {
    failGate(4, "Stereo channel level fault in " + label + " (peakL=" + peakL + ", peakR=" + peakR + ")");
  }
  const meanL = Math.trunc(sumL / n);
  const meanR = Math.trunc(sumR / n);
  if (Math.abs(meanL) >= 120000 || Math.abs(meanR) >= 120000) {
    failGate(4, "Excessive stereo DC bias drift in " + label + " (meanL=" + meanL + ", meanR=" + meanR + ")");
  }
  if (maxPinnedRun > 3) {
    failGate(4, "Sustained brickwall crest flat-topping in " + label + " (maxPinnedRun=" + maxPinnedRun + " > 3 at ceil=" + targetCeil + ")");
  }
  if (maxStep > 7500000) {
    failGate(4, "Single-sample Int32 polarity-wrap discontinuity in " + label + " (maxStep=" + maxStep + ")");
  }
}

function runGate3And4HeadlessFuzz() {
  const tG30 = Date.now();
  const D53 = createHeadlessVmDqf(CORE_ORDER_NO_ZINT);
  const DFull = createHeadlessVmDqf(CORE_ORDER_FULL);

  // Gate 3: Inspect datum() & verifyAll() outputs across all bricks
  const vFull = DFull.verifyAll();
  if (!vFull || !vFull.allOk) failGate(3, "DFull.verifyAll() failed in headless VM");
  assertPureIntegerTree(vFull, "DFull.verifyAll");
  const vpFull = DFull.verifyPacks();
  if (!vpFull || !vpFull.allOk || vpFull.count < 4) failGate(3, "DFull.verifyPacks() Chiral16 seal verification failed in headless VM");
  assertPureIntegerTree(vpFull, "DFull.verifyPacks");

  const codeRegPath = path.join(REPO_ROOT, "lexicons", "dqf_code_registry.json");
  const codeRegObj = JSON.parse(fs.readFileSync(codeRegPath, "utf8"));
  const regByPrefix = Object.create(null);
  const posWindows = [];
  const regPacks = (codeRegObj && codeRegObj.packs) || {};
  const packKeys = Object.keys(regPacks);
  for (let pk = 0; pk < packKeys.length; pk++) {
    const entries = regPacks[packKeys[pk]] || [];
    for (let ei = 0; ei < entries.length; ei++) {
      const ent = entries[ei];
      if (!ent || !ent.prefix) continue;
      if (regByPrefix[ent.prefix]) {
        failGate(3, "Duplicate prefix '" + ent.prefix + "' in lexicons/dqf_code_registry.json");
      }
      regByPrefix[ent.prefix] = ent;
      if (Number.isInteger(ent.base) && ent.base > 0 && Number.isInteger(ent.span) && ent.span > 0) {
        for (let wi = 0; wi < posWindows.length; wi++) {
          const wPrev = posWindows[wi];
          if (ent.base < wPrev.end && (ent.base + ent.span) > wPrev.base) {
            failGate(3, "Overlapping descriptor window in dqf_code_registry.json between " + ent.prefix + " [" + ent.base + ".." + (ent.base + ent.span - 1) + "] and " + wPrev.prefix + " [" + wPrev.base + ".." + (wPrev.end - 1) + "]");
          }
        }
        posWindows.push({ prefix: ent.prefix, base: ent.base, end: ent.base + ent.span });
      }
    }
  }

  const verifiedBrickDigests = Object.create(null);
  const brickIds = Object.keys(DFull.bricks);
  for (let b = 0; b < brickIds.length; b++) {
    const bid = brickIds[b];
    const br = DFull.bricks[bid];
    if (typeof br.datum === "function") {
      assertPureIntegerTree(br.datum(), "datum(" + bid + ")");
    }
    const desc = DFull.describe(bid);
    if (!desc || !desc.doc || !desc.doc.summary || !Array.isArray(desc.doc.guards) || desc.doc.guards.length === 0) {
      failGate(3, "SISO brick '" + bid + "' missing self-documenting doc.guards array (AGENTS Rule 10)");
    }
    if (desc.doc.patch && typeof desc.doc.patch === "object") {
      const pfx = String(desc.doc.patch.prefix || "");
      if (!pfx || !Array.isArray(desc.doc.patch.fields) || desc.doc.patch.fields.length === 0) {
        failGate(3, "SISO brick '" + bid + "' carries malformed doc.patch descriptor");
      }
      const regHit = regByPrefix[pfx];
      if (!regHit || regHit.brickId !== bid || (Number.isInteger(desc.doc.patch.base) && regHit.base !== desc.doc.patch.base)) {
        failGate(3, "SISO brick '" + bid + "' doc.patch (" + pfx + ") missing or mismatched in lexicons/dqf_code_registry.json");
      }
      let bitSum = 0;
      for (let f = 0; f < desc.doc.patch.fields.length; f++) {
        const fw = desc.doc.patch.fields[f];
        if (!Array.isArray(fw) || typeof fw[0] !== "string" || !Number.isInteger(fw[1]) || fw[1] <= 0) {
          failGate(3, "SISO brick '" + bid + "' doc.patch.fields[" + f + "] must be [name, positiveIntBits]");
        }
        bitSum += fw[1];
      }
      const maxStates = bitSum < 30 ? (1 << bitSum) : 1073741824;
      if (!Number.isInteger(desc.doc.patch.span) || desc.doc.patch.span <= 0 || desc.doc.patch.span > maxStates) {
        failGate(3, "SISO brick '" + bid + "' doc.patch.span (" + desc.doc.patch.span + ") exceeds bitSum=" + bitSum + " capacity (" + maxStates + ")");
      }
    }
    verifiedBrickDigests[bid] = fingerprintLiveBrick(br);
  }

  // Gate 3R: Execute Canonical docs/DQF - Rosetta.txt Equations, Tapes & Citation Proofs Against Live SISO Bricks
  const rosettaNorm3R = fs.readFileSync(path.join(REPO_ROOT, "docs", "DQF - Rosetta.txt"), "utf8").replace(/\r\n/g, "\n");
  runGate3RRosettaExecutableProofs(DFull, parseCanonicalRosettaSpec(rosettaNorm3R));

  // Gate 3W: Executable Signal-Chain, Exclusive Stage, CLASS-31 Resonator/Chorus Mutex & XX1 Patch-Wire Parity Proofs
  if (typeof DFull.auditSignalWiring !== "function" || typeof DFull.auditWiringSpec !== "function") {
    failGate(3, "Gate 3W: DFull missing auditSignalWiring / auditWiringSpec on siso_bus.js");
  }
  const g3wKernel = DFull.auditSignalWiring("", true);
  assertPureIntegerTree(g3wKernel, "Gate3W.auditSignalWiring(kernel)");
  if (!g3wKernel.ok || g3wKernel.entityCount < 1) {
    failGate(3, "Gate 3W kernel doc.wiring audit failed: " + JSON.stringify(g3wKernel.faults));
  }
  // Negative Synthetic CLASS-31 Collision Proofs (ensure Gate 3W catches double-cab, 3x narrow_bp, forbidden lfo_chorus, and ghost ports)
  const negDupCab = DFull.auditWiringSpec("neg.dup_cab", {
    chains: [{
      id: "bad_cab",
      stages: [
        { id: "fir128", role: "cabinet_ir", port: "dqf.distortion_cartridge" },
        { id: "post_ribbon_lp", role: "cabinet_ir", port: "dqf.qsp_filter" }
      ]
    }]
  }, true);
  if (negDupCab.ok || !negDupCab.faults.some(function (f) { return f.code === "DUPLICATE_EXCLUSIVE_STAGE"; })) {
    failGate(3, "Gate 3W negative test failed to reject duplicate cabinet_ir stage");
  }
  const negOwnsTurnaround = DFull.auditWiringSpec("neg.owns_s31_amp", {
    chains: [{
      id: "bad_s31_double_amp",
      stages: [
        { id: "s31_composite", role: "composite_turnaround", ownsRoles: ["tube_preamp", "cabinet_ir", "room_reverb"], port: "dqf.s31_band_turnaround" },
        { id: "extra_outer_amp", role: "tube_preamp", port: "dqf.l12_amp_cabinet" }
      ]
    }]
  }, true);
  if (negOwnsTurnaround.ok || !negOwnsTurnaround.faults.some(function (f) { return f.code === "DUPLICATE_EXCLUSIVE_STAGE"; })) {
    failGate(3, "Gate 3W negative test failed to reject outer tube_preamp chained after composite ownsRoles stage");
  }
  const negResStack = DFull.auditWiringSpec("neg.res_stack", {
    chains: [{
      id: "bad_bp_stack",
      stages: [
        { id: "bp1", role: "narrow_bp", port: "dqf.qsp_filter", attenuated: 0 },
        { id: "bp2", role: "narrow_bp", port: "dqf.qsp_filter", attenuated: 0 },
        { id: "bp3", role: "narrow_bp", port: "dqf.distortion_cartridge", attenuated: 0 },
        { id: "clip", role: "high_gain_clip", port: "dqf.distortion_cartridge" }
      ]
    }]
  }, true);
  if (negResStack.ok || !negResStack.faults.some(function (f) { return f.code === "RESONATOR_STACK_OVERFLOW"; })) {
    failGate(3, "Gate 3W negative test failed to reject 3 un-attenuated narrow_bp stages before high_gain_clip");
  }
  const negChorus = DFull.auditWiringSpec("neg.lead_chorus", {
    chains: [{
      id: "driven_lead",
      forbidRoles: ["lfo_chorus"],
      stages: [
        { id: "clip", role: "high_gain_clip", port: "dqf.distortion_cartridge" },
        { id: "bad_chorus", role: "lfo_chorus", port: "dqf.fx_rack" }
      ]
    }]
  }, true);
  if (negChorus.ok || !negChorus.faults.some(function (f) { return f.code === "FORBIDDEN_STAGE_ROLE"; })) {
    failGate(3, "Gate 3W negative test failed to reject forbidden lfo_chorus on driven_lead");
  }
  const negGhost = DFull.auditWiringSpec("neg.ghost_port", {
    chains: [{
      id: "ghost",
      stages: [{ id: "s1", role: "transform", port: "dqf.ghost_nonexistent_port" }]
    }]
  }, true);
  if (negGhost.ok || !negGhost.faults.some(function (f) { return f.code === "UNKNOWN_WIRING_PORT"; })) {
    failGate(3, "Gate 3W negative test failed to reject unmounted port reference");
  }

  // Verify all 3 studio controllers declare valid doc.wiring & Music Lab wires all 18 music XX1 prefixes into URL hash + Reset Datum
  if (fs.existsSync( path.join(RESEARCH_ROOT, "apps", "music_lab", "controller.js") )) {
    const DDeck = createHeadlessVmDqf(CORE_ORDER_FULL);
    DDeck.deckMode = true;
    const deckRoot = { DQF: DDeck };
    deckRoot.globalThis = deckRoot;
    deckRoot.self = deckRoot;
    const studioSlugs = ["rosetta_solver", "music_lab", "ui_playground", "studio_v4"];
    for (let si = 0; si < studioSlugs.length; si++) {
      const ctrlFp = path.join(RESEARCH_ROOT, "apps", studioSlugs[si], "controller.js");
      if (fs.existsSync(ctrlFp)) {
        const fnCtrl = new Function("globalThis", "self", "window", "document", fs.readFileSync(ctrlFp, "utf8"));
        fnCtrl(deckRoot, deckRoot, undefined, undefined);
      }
    }
    const g3wApps = DDeck.auditSignalWiring("", true);
    assertPureIntegerTree(g3wApps, "Gate3W.auditSignalWiring(apps)");
    if (!g3wApps.ok || g3wApps.entityCount < 4) {
      failGate(3, "Gate 3W studio doc.wiring audit failed (expected >=4 entities, ok=true): " + JSON.stringify(g3wApps));
    }
    const mlDesc = DDeck.describe("app.music_lab");
    const mlWiring = mlDesc && mlDesc.doc ? mlDesc.doc.wiring : null;
    if (!mlWiring || mlWiring.buses.length !== 8) {
      failGate(3, "Gate 3W: app.music_lab must declare 8 stemMask8 buses in doc.wiring");
    }
    const musicRegList = (codeRegObj && codeRegObj.packs && codeRegObj.packs.music) ? codeRegObj.packs.music : [];
    const mlPatchByPfx = Object.create(null);
    for (let pi = 0; pi < mlWiring.patchPorts.length; pi++) {
      mlPatchByPfx[mlWiring.patchPorts[pi].prefix] = mlWiring.patchPorts[pi];
    }
    for (let mi = 0; mi < musicRegList.length; mi++) {
      const mEnt = musicRegList[mi];
      const wHit = mlPatchByPfx[mEnt.prefix];
      if (!wHit || wHit.port !== mEnt.brickId) {
        failGate(3, "Gate 3W: music cartridge '" + mEnt.prefix + "' (" + mEnt.brickId + ") missing from app.music_lab doc.wiring.patchPorts");
      }
    }
    const mlCtrlSrc = fs.readFileSync(path.join(RESEARCH_ROOT, "apps", "music_lab", "controller.js"), "utf8");
    const mSync = mlCtrlSrc.match(/function\s+syncMusicRigUrlHash\s*\([^)]*\)\s*\{([\s\S]*?)\n      function\s+hydrateMusicBootUrlHash/);
    const mHydrate = mlCtrlSrc.match(/function\s+hydrateMusicBootUrlHash\s*\(\)\s*\{([\s\S]*?)\n      function\s+applyHarvestedStyleRig/);
    const mReset = mlCtrlSrc.match(/\$\([\x22\x27]btnResetMusicDatum[\x22\x27]\)\.addEventListener\([\x22\x27]click[\x22\x27],\s*function\s*\(\)\s*\{([\s\S]*?)refreshStemConsoleUI\(\);/);
    if (!mSync || !mHydrate || !mReset) {
      failGate(3, "Gate 3W: Could not locate syncMusicRigUrlHash / hydrateMusicBootUrlHash / btnResetMusicDatum in apps/music_lab/controller.js");
    }
    const syncBody = mSync[1];
    const hydrateBody = mHydrate[1];
    const resetBody = mReset[1];
    const syncMarkers = {
      MX1: "optMx1Hex", DX1: "DIST.packPatchHex", FX1: "FX.packPatchHex", CY1: "CYM.packPatchHex",
      GX1: "GRAV.packPatchHex", PX1: "PROD.packPatchHex", CX1: "PG.packPatchHex", AX1: "ARR.packPatchHex",
      BX1: "BASE.packPatchHex", WX1: "WRITERS.packPatchHex", KX1: "KX.packPatchHex", LX1: "LX.packPatchHex",
      YX1: "YX.packPatchHex", ZX1: "ZX.packPatchHex", HX1: "HX.packPatchHex", LV1: "LV.packPatchHex",
      VC1: "VC.packPatchHex", GW1: "GW.packPatchHex", TB1: "TAB.packPatchHex", TF1: "TF.packPatchHex", IX1: "IX.packPatchHex",
      FS1: "FS.packPatchHex", RS1: "RS.packPatchHex", OV1: "OV.packPatchHex", RA1: "RA.packPatchHex", TX1: "TX.packPatchHex"
    };
    const resetMarkers = {
      DX1: "applyDistPresetToDials", FX1: "applyFxPresetToDials", CY1: "applyCymbalPresetToDials",
      GX1: "applyGravityPresetToDials", PX1: "applyProducerPresetToDials", CX1: "customProgCode16",
      AX1: "getActiveArrangerCode12", BX1: "applyBaselinePresetToDials", WX1: "selWritersMode",
      KX1: "applyFullBandPresetToDials", LX1: "applyVocalHarmPresetToDials", YX1: "applyUnpluggedPresetToDials",
      ZX1: "applyChamberPresetToDials", HX1: "applyHarmonyPresetToDials", LV1: "applyLeadVocalPresetToDials",
      VC1: "applyVocalDojoPresetToDials", GW1: "applyGuitarWaveguidePresetToDials", TB1: "applyGuitarTabPresetToDials",
      TF1: "applyToneForgePresetToDials", IX1: "applyIxPresetToDials",
      FS1: "resetMusicGuitarSourceSocket", RS1: "resetMusicGuitarSourceSocket", OV1: "resetMusicGuitarSourceSocket", RA1: "applyDistPresetToDials", TX1: "resetMusicGuitarSourceSocket"
    };
    const hasRegistryTable = mlCtrlSrc.indexOf("PATCH_PORT_SPECS") >= 0;
    for (let pi = 0; pi < mlWiring.patchPorts.length; pi++) {
      const pp = mlWiring.patchPorts[pi];
      const inRegTable = hasRegistryTable && mlCtrlSrc.indexOf("prefix: \x22" + pp.prefix + "\x22") >= 0;
      if (pp.urlHash === 1) {
        if (hydrateBody.indexOf(pp.prefix) < 0 && !(inRegTable && hydrateBody.indexOf("PATCH_PORT_SPECS") >= 0)) {
          failGate(3, "Gate 3W: Patch prefix '" + pp.prefix + "' declares urlHash=1 in doc.wiring but is missing from hydrateMusicBootUrlHash()");
        }
        const sm = syncMarkers[pp.prefix];
        const hasSm = (sm && syncBody.indexOf(sm) >= 0) || (pp.prefix === "CX1" && syncBody.indexOf("PROG.packPatchHex") >= 0) || (inRegTable && syncBody.indexOf("PATCH_PORT_SPECS") >= 0);
        if (!hasSm) {
          failGate(3, "Gate 3W: Patch prefix '" + pp.prefix + "' declares urlHash=1 in doc.wiring but is missing from syncMusicRigUrlHash()");
        }
      }
      if (pp.resetDatum === 1) {
        const rm = resetMarkers[pp.prefix];
        const hasRm = (rm && resetBody.indexOf(rm) >= 0) || (inRegTable && resetBody.indexOf("PATCH_PORT_SPECS") >= 0);
        if (!hasRm) {
          failGate(3, "Gate 3W: Patch prefix '" + pp.prefix + "' declares resetDatum=1 in doc.wiring but is missing from btnResetMusicDatum");
        }
      }
    }
  }

  // Gate 3S: Universal XX1 Cartridge Envelope, Non-Overlapping Keyways, Machine-Checked Pins & Live 24-Bit PCM Seam Contract Fuzzer (CLASS-34 / CLASS-35)
  const uiOps3S = DFull.bricks["dqf.ui_q64_trig"] && DFull.bricks["dqf.ui_q64_trig"].ops;
  if (!uiOps3S || typeof uiOps3S.probeAllSeams !== "function") {
    failGate(3, "Gate 3S: DQF.ui.probeAllSeams missing on dqf.ui_q64_trig");
  }
  const seamRep = uiOps3S.probeAllSeams("app.music_lab");
  assertPureIntegerTree(seamRep, "Gate3S.probeAllSeams");
  if (!seamRep.ok || seamRep.failCount > 0 || seamRep.totalSeams < 25) {
    failGate(3, "Gate 3S seam contract fuzzer failed (" + seamRep.passCount + "/" + seamRep.totalSeams + " PASS): " + JSON.stringify(seamRep.seams.filter(function (s) { return !s.ok; })));
  }
  // CLASS-35 Gate 3S-K: Verify 100% of registered bricks carry machine-checked pins { in, out },
  // 100% of doc.patch XX1 cartridges occupy globally disjoint integer intervals & reject foreign sibling codes,
  // DQF.pipe rejects mismatched signal pin scales, bindPort rejects unauthenticated callers, and DQF.bricks is sealed.
  const cat3S = DFull.catalog().bricks || [];
  const xx1Windows = [];
  for (let bi = 0; bi < cat3S.length; bi++) {
    const bm = cat3S[bi];
    if (!bm.pins || !bm.pins.in || !bm.pins.out) {
      failGate(3, "Gate 3S-K (CLASS-35): SISO brick '" + bm.id + "' missing machine-checked pins { in, out }");
    }
    if (bm.doc && bm.doc.patch && bm.doc.patch.prefix) {
      const pBase = Math.trunc(bm.doc.patch.base);
      const pSpan = Math.trunc(bm.doc.patch.span || 0);
      if (pBase < 0 || pSpan <= 0) {
        failGate(3, "Gate 3S-K (CLASS-35): Invalid doc.patch window on '" + bm.id + "'");
      }
      for (let wi = 0; wi < xx1Windows.length; wi++) {
        const prev = xx1Windows[wi];
        if (pBase < (prev.base + prev.span) && prev.base < (pBase + pSpan)) {
          failGate(3, "Gate 3S-K (CLASS-35): Overlapping XX1 integer keyspace between " + prev.prefix + " [" + prev.base + ".." + (prev.base + prev.span - 1) + "] and " + bm.doc.patch.prefix + " [" + pBase + ".." + (pBase + pSpan - 1) + "]");
        }
      }
      xx1Windows.push({ id: bm.id, prefix: bm.doc.patch.prefix, base: pBase, span: pSpan });
    }
  }
  for (let xi = 0; xi < xx1Windows.length; xi++) {
    const curW = xx1Windows[xi];
    const foreignW = xx1Windows[(xi + 1) % xx1Windows.length];
    const curBrick = DFull.bricks[curW.id];
    let rejectedForeign = false;
    try {
      curBrick.decode(foreignW.base);
    } catch (eForeign) {
      rejectedForeign = Boolean(eForeign);
    }
    if (!rejectedForeign) {
      failGate(3, "Gate 3S-K (CLASS-35): '" + curW.id + "' (" + curW.prefix + ") failed to reject foreign '" + foreignW.prefix + "' integer code " + foreignW.base);
    }
  }
  let rejectedPinMismatch = false;
  try {
    DFull.pipe("neg.pin_mismatch_lz62_z2", [DFull.bricks["wire.lz62"], DFull.bricks["z2.p0_quadrature"]]);
  } catch (ePin) {
    rejectedPinMismatch = String(ePin && ePin.message || ePin).indexOf("Keyway Mismatch") >= 0;
  }
  if (!rejectedPinMismatch) {
    failGate(3, "Gate 3S-K (CLASS-35): DQF.pipe failed to reject [utf8_wire] -> [z2_pair] pin keyway mismatch");
  }
  let rejectedBadCaller = false;
  try {
    DFull.bindPort("unregistered_foreign_caller", "host.storage", true);
  } catch (eCaller) {
    rejectedBadCaller = String(eCaller && eCaller.message || eCaller).indexOf("Keyed Caller Fault") >= 0;
  }
  if (!rejectedBadCaller) {
    failGate(3, "Gate 3S-K (CLASS-35): DQF.bindPort failed to reject unauthenticated non-namespaced callerId");
  }
  let rejectedBricksWrite = false;
  try {
    DFull.bricks["spoof.brick"] = { id: "spoof.brick" };
  } catch (eSeal) {
    rejectedBricksWrite = Boolean(eSeal);
  }
  if (!rejectedBricksWrite || DFull.bricks["spoof.brick"]) {
    failGate(3, "Gate 3S-K (CLASS-35): DQF.bricks table is not write-sealed against direct mutation");
  }

  // Gate 3C: Exhaustive Stepper & Duplex stepRev(stepFwd(x)) === x Bijection + Anti-Snapshot Coupling + 64-Vector 4-Quadrant Weyl Sweep (CLASS-21)
  const stepperChecked = Object.create(null);
  function checkStepperRoundTrip(id, input, eqFn) {
    const br = DFull.bricks[id];
    if (!br || typeof br.stepFwd !== "function" || typeof br.stepRev !== "function") {
      failGate(3, "Stepper brick '" + id + "' missing stepFwd/stepRev functions");
    }
    const fwd = br.stepFwd(input);
    assertPureIntegerTree(fwd, "stepFwd(" + id + ")");
    const rev = br.stepRev(fwd);
    assertPureIntegerTree(rev, "stepRev(" + id + ")");
    if (!eqFn(rev, input, fwd)) {
      failGate(3, "CLASS-21 stepper bijection fault in '" + id + "': stepRev(stepFwd(x)) !== x");
    }
    stepperChecked[id] = 1;
  }

  checkStepperRoundTrip(
    "host.pcm_int24",
    { cursor: 128, sampleRate: 48000, left: new Int32Array([0, 42000, -42000, 8388607]), right: new Int32Array([0, -21000, 21000, -8388607]) },
    function (rev, inp) {
      return rev.cursor === inp.cursor && rev.sampleRate === inp.sampleRate && rev.left.length === 4 && rev.left[1] === 42000 && rev.right[3] === -8388607;
    }
  );
  checkStepperRoundTrip(
    "host.mic_int16",
    { cursor: 2048, sampleRate: 48000, samples: new Int16Array([0, 14142, -32768, 32767]) },
    function (rev, inp) {
      return rev.cursor === inp.cursor && rev.sampleRate === inp.sampleRate && rev.samples.length === 4 && rev.samples[1] === 14142 && rev.samples[2] === -32768 && rev.samples[3] === 32767;
    }
  );
  const lensDatum0 = DFull.bricks["ui.lens"].ops.createDatum();
  checkStepperRoundTrip(
    "ui.lens",
    { state: lensDatum0, intent: { type: "BATCH", tab: "songs", view: "bench", fields: { selGenre: "pumpkins_dream" }, flags: { lockRig: true } } },
    function (rev, inp) { return JSON.stringify(rev) === JSON.stringify(inp.state); }
  );
  checkStepperRoundTrip("dqf.prng_weyl", 3141592653, function (rev, inp) { return rev === inp; });
  checkStepperRoundTrip("dqf.part_generators", 2654435769, function (rev, inp) { return rev === inp; });
  checkStepperRoundTrip("dqf.ui_math_q64", 193, function (rev, inp) { return rev === inp; });
  checkStepperRoundTrip("dqf.ui_q64_trig", 193, function (rev, inp) { return rev === inp; });
  checkStepperRoundTrip("dqf.q64_canvas", 193, function (rev, inp) { return rev === inp; });
  checkStepperRoundTrip(
    "dqf.variation_gravity",
    { seedU32: 2654435769, step: 0 },
    function (rev, inp) { return rev && rev.seedU32 === inp.seedU32 && rev.step === inp.step; }
  );
  checkStepperRoundTrip(
    "dqf.kinematic_twin",
    { rung: 3, clampedTicks: 0, targetIdx: 0, axisCode: 1 },
    function (rev, inp) { return JSON.stringify(rev) === JSON.stringify(inp); }
  );
  checkStepperRoundTrip(
    "dqf.s20_damper",
    { dc: [17, -12], amp: 25 },
    function (rev) { return rev && Array.isArray(rev.dc) && rev.dc[0] === 17 && rev.dc[1] === -12 && rev.amp === 25; }
  );
  const agDatum0 = DFull.bricks["dqf.agent_turn"].datum();
  checkStepperRoundTrip(
    "dqf.agent_turn",
    { state: agDatum0, tokens: [{ op: 4, sub: 0 }, { op: 13, sub: 0 }], amp: 14, addGateMask: 1, commitDatum: false },
    function (rev, inp) { return JSON.stringify(rev) === JSON.stringify(inp.state); }
  );
  checkStepperRoundTrip(
    "dqf.l02_tape",
    [24, -17],
    function (rev) {
      return Boolean(
        rev && Array.isArray(rev.prev) &&
        String(rev.prev[0]) === "24" &&
        String(rev.prev[1]) === "-17" &&
        rev.s38Ok === true
      );
    }
  );
  // Clamped ceiling & floor boundary vectors on dqf.interest_scanner (CLASS-21 counterexample [4100, 4142])
  checkStepperRoundTrip(
    "dqf.interest_scanner",
    [4100, 4142],
    function (rev, _inp, fwd) {
      return fwd && fwd.state[0] === 4142 && fwd.receipt && fwd.receipt.deltaApplied === 42 && rev[0] === 4100 && rev[1] === 4142;
    }
  );
  checkStepperRoundTrip(
    "dqf.interest_scanner",
    { state: [80, 4142], deltaBps: -250 },
    function (rev, _inp, fwd) {
      return fwd && fwd.state[0] === 0 && fwd.receipt && fwd.receipt.deltaApplied === -80 && rev[0] === 80 && rev[1] === 4142;
    }
  );
  // State-coupled delta receipt check on dqf.qsp_filter (forbids full-snapshot receipt bypass)
  checkStepperRoundTrip(
    "dqf.qsp_filter",
    { sig: 740, fQ10: 320, qQ10: 360, envMul14: 16320, state: { bp: 112, lp: -245, dcAcc: 4096, env14: 15900 } },
    function (rev, inp, fwd) {
      if (fwd.receipt.bp !== undefined || fwd.receipt.dBp === undefined) return false;
      const perturbed = DFull.bricks["dqf.qsp_filter"].stepRev({
        state: { bp: fwd.state.bp, lp: fwd.state.lp + 7, dcAcc: fwd.state.dcAcc, env14: fwd.state.env14 },
        receipt: fwd.receipt
      });
      return (
        rev.bp === inp.state.bp &&
        rev.lp === inp.state.lp &&
        rev.dcAcc === inp.state.dcAcc &&
        rev.env14 === inp.state.env14 &&
        perturbed.lp === inp.state.lp + 7
      );
    }
  );
  // Clamped & interior vectors on dqf.orbital_band_field
  checkStepperRoundTrip("dqf.orbital_band_field", [24, -17], function (rev) { return rev[0] === 24 && rev[1] === -17; });
  checkStepperRoundTrip("dqf.orbital_band_field", [5120, -3200], function (rev) { return rev[0] === 5120 && rev[1] === -3200; });

  // Layer-0 Reversible Rosetta Math Atoms (dqf.osc_rotor, dqf.env_s20, dqf.air_s17)
  checkStepperRoundTrip(
    "dqf.osc_rotor",
    DFull.bricks["dqf.osc_rotor"].datum(),
    function (rev, inp) {
      return rev.x === inp.x && rev.y === inp.y && rev.sinQ24 === inp.sinQ24 && rev.cosQ24 === inp.cosQ24;
    }
  );
  checkStepperRoundTrip(
    "dqf.env_s20",
    { frameTag: "ENV_S20_FRAME", dcA: 17, dcB: -12, amp: 25, relaxI: 480, errIn: -12, attackQ20: 524288, sustainQ20: 1048576, attackTau: 960, sustainTau: 36000 },
    function (rev, inp, fwd) {
      if (fwd.receipt.dcA !== undefined || fwd.receipt.attackQ20 !== undefined || fwd.receipt.dAttack === undefined) return false;
      const pert = DFull.bricks["dqf.env_s20"].stepRev({
        state: {
          frameTag: "ENV_S20_FRAME",
          dcA: fwd.state.dcA,
          dcB: fwd.state.dcB,
          amp: fwd.state.amp,
          relaxI: fwd.state.relaxI + 9,
          errIn: fwd.state.errIn,
          attackQ20: fwd.state.attackQ20,
          sustainQ20: fwd.state.sustainQ20,
          attackTau: fwd.state.attackTau,
          sustainTau: fwd.state.sustainTau
        },
        receipt: fwd.receipt
      });
      return (
        rev.dcA === inp.dcA &&
        rev.dcB === inp.dcB &&
        rev.relaxI === inp.relaxI &&
        rev.attackQ20 === inp.attackQ20 &&
        rev.sustainQ20 === inp.sustainQ20 &&
        pert.relaxI === inp.relaxI + 9
      );
    }
  );
  checkStepperRoundTrip(
    "dqf.air_s17",
    DFull.bricks["dqf.air_s17"].datum(),
    function (rev, inp) {
      return rev.weylK === inp.weylK && rev.wordIdx === inp.wordIdx && rev.rngU32 === inp.rngU32;
    }
  );
  checkStepperRoundTrip(
    "dqf.orbit_couple",
    DFull.bricks["dqf.orbit_couple"].datum(),
    function (rev, inp) {
      return DFull.deepEq(rev, inp);
    }
  );

  // CLASS-40: Layer-0 Domain-Blind Bare-Seed Pressure Fence (0 domain nouns, 0 dqf.music_* dependencies in rosetta_atoms.js)
  const L0_PRESSURE_BRICKS = ["dqf.osc_rotor", "dqf.env_s20", "dqf.air_s17", "dqf.orbit_couple", "dqf.galois_dac"];
  const L0_FORBIDDEN_NOUN_RE = /\b(?:dqf\.music_|install_music_|freqTenths|sampleRate|pluckNode|drumKind|vowelId|pickupPos|wireMix|bpm|l12DriveBand)\b/;
  const l0AtomsSrc = fs.readFileSync(path.join(REPO_ROOT, "src/rosetta_atoms.js"), "utf8");
  const l0LeakMatch = l0AtomsSrc.match(L0_FORBIDDEN_NOUN_RE);
  if (l0LeakMatch) {
    failGate(3, "CLASS-40 Domain-Noun leak inside Layer-0 src/rosetta_atoms.js: '" + l0LeakMatch[0] + "'");
  }
  const l0WorkerSrc = DFull.buildMinimalWorkerSource(L0_PRESSURE_BRICKS);
  if (/\binstall_music_|install_rosetta_seeds|install_rosetta_bodies|install_rosetta_modifiers\b/.test(l0WorkerSrc)) {
    failGate(3, "CLASS-40 Layer-0 isolated worker closure pulled in a domain/higher-layer module");
  }
  const l0NounProbes = [
    function () { DFull.bricks["dqf.osc_rotor"].ops.tuneRotor({ frameTag: "ROTOR_RATIO_CMD", ratioNum: 11, ratioDen: 1200, freqTenths: 4400 }); },
    function () { DFull.bricks["dqf.osc_rotor"].ops.tuneRotor({ frameTag: "ROTOR_RATIO_CMD", ratioNum: 11, ratioDen: 1200, sampleRate: 48000 }); },
    function () { DFull.bricks["dqf.env_s20"].stepFwd({ frameTag: "ENV_S20_FRAME", dcA: 0, dcB: 0, amp: 1, bpm: 120 }); },
    function () { DFull.bricks["dqf.air_s17"].stepFwd({ frameTag: "AIR_S17_FRAME", weylK: 1, drumKind: 1 }); },
    function () { DFull.bricks["dqf.orbit_couple"].ops.createCoupledOrbit({ frameTag: "ORBIT_COUPLE_CMD", baseRatioNum: 1, baseRatioDen: 96, pluckNode: 5 }); },
    function () { DFull.bricks["dqf.galois_dac"].encode({ frameTag: "Z2_RAIL_BUS", railA: new Int32Array(4), railB: new Int32Array(4), vowelId: 2 }); },
    function () { DFull.bricks["dqf.synchro_gear_frame"].stepFwd(Object.assign({}, DFull.bricks["dqf.synchro_gear_frame"].datum(), { freqTenths: 4400 })); }
  ];
  for (let lp = 0; lp < l0NounProbes.length; lp++) {
    let rejectedDomainNoun = false;
    try {
      l0NounProbes[lp]();
    } catch (errNoun) {
      rejectedDomainNoun = (errNoun instanceof TypeError);
    }
    if (!rejectedDomainNoun) {
      failGate(3, "CLASS-40 Layer-0 domain-noun probe #" + lp + " failed to throw TypeError");
    }
  }
  // Layer-1 Unified Bidirectional Orbital <-> Wave Transducer (dqf.orbital_wave_transducer, CLASS-21/39)
  const orbDatum0 = DFull.bricks["dqf.orbital_wave_transducer"].ops.createOrbitFromSpec({
    frameTag: "ORBITAL_WAVE_SPEC",
    seedTopology: 2,
    freqTenths: 4320,
    sampleRate: 48000,
    unitySplitBps4: [5858, 2426, 1005, 711]
  });
  orbDatum0.tickIdx = 63;
  orbDatum0.relaxI = 360;
  checkStepperRoundTrip(
    "dqf.orbital_wave_transducer",
    orbDatum0,
    function (rev, inp, fwd) {
      if (
        fwd.receipt.rotors !== undefined ||
        fwd.receipt.dcA !== undefined ||
        fwd.receipt.attackQ20 !== undefined ||
        fwd.receipt.dRelax === undefined
      ) {
        return false;
      }
      const pert = DFull.bricks["dqf.orbital_wave_transducer"].stepRev({
        state: Object.assign({}, fwd.state, { relaxI: fwd.state.relaxI + 7 }),
        receipt: fwd.receipt
      });
      return DFull.deepEq(rev, inp) && pert.relaxI === inp.relaxI + 7;
    }
  );
  checkStepperRoundTrip(
    "dqf.rosetta_synth",
    DFull.bricks["dqf.rosetta_synth"].datum(),
    function (rev, inp) {
      return DFull.deepEq(rev, inp);
    }
  );
  checkStepperRoundTrip(
    "dqf.orbital_stacked_voice",
    Object.assign({}, DFull.bricks["dqf.orbital_stacked_voice"].orbitalSeeds.seedA),
    function (rev, inp, fwd) {
      return fwd && (fwd.ageTicks === inp.ageTicks + 1) && (fwd.outL + fwd.outR === 2 * fwd.outMid) && DFull.deepEq(rev, inp);
    }
  );
  checkStepperRoundTrip(
    "dqf.svt_bass",
    Object.assign({}, DFull.bricks["dqf.svt_bass"].orbitalSeeds.seedA),
    function (rev, inp, fwd) {
      return fwd && (fwd.ageTicks === inp.ageTicks + 1) && (fwd.outL + fwd.outR === 2 * fwd.outMid) && DFull.deepEq(rev, inp);
    }
  );
  checkStepperRoundTrip(
    "dqf.synchro_gear_frame",
    DFull.bricks["dqf.synchro_gear_frame"].datum(),
    function (rev, inp, fwd) {
      let rejectedBadPhase = false;
      try {
        const badSlots = fwd.state.inputs8.slice();
        badSlots[1] = badSlots[1] + 1;
        badSlots[2] = badSlots[2] - 1;
        DFull.bricks["dqf.synchro_gear_frame"].stepRev({
          state: Object.assign({}, fwd.state, { inputs8: badSlots }),
          receipt: fwd.receipt
        });
      } catch (errPhase) {
        rejectedBadPhase = (errPhase instanceof RangeError);
      }
      return (
        rejectedBadPhase &&
        fwd &&
        fwd.receipt &&
        fwd.receipt.dGear === undefined &&
        fwd.receipt.dClutch === undefined &&
        fwd.receipt.toothMask === undefined &&
        fwd.receipt.emittedOps === undefined &&
        Array.isArray(fwd.receipt.evictedQ) &&
        fwd.receipt.evictedQ.length === 4 &&
        DFull.deepEq(rev, inp)
      );
    }
  );
  checkStepperRoundTrip(
    "dqf.dc_manifold_orbit",
    DFull.bricks["dqf.dc_manifold_orbit"].datum(),
    function (rev, inp, fwd) {
      return (
        fwd &&
        fwd.receipt &&
        fwd.receipt.dcA === undefined &&
        fwd.receipt.rotorA === undefined &&
        Number.isInteger(fwd.receipt.foldQ) &&
        DFull.deepEq(rev, inp)
      );
    }
  );
  checkStepperRoundTrip(
    "dqf.env_persona_orbit",
    DFull.bricks["dqf.env_persona_orbit"].datum(),
    function (rev, inp, fwd) {
      return (
        fwd &&
        fwd.receipt &&
        fwd.receipt.dcCraftA === undefined &&
        fwd.receipt.ex1Code === undefined &&
        Number.isInteger(fwd.receipt.dEx1Code) &&
        DFull.deepEq(rev, inp)
      );
    }
  );
  checkStepperRoundTrip(
    "dqf.pressure_timelapse",
    DFull.bricks["dqf.pressure_timelapse"].datum(),
    function (rev, inp, fwd) {
      return (
        fwd &&
        fwd.receipt &&
        fwd.receipt.dcA === undefined &&
        fwd.receipt.lastDayIdx === undefined &&
        Number.isInteger(fwd.receipt.coastPacked) &&
        DFull.deepEq(rev, inp)
      );
    }
  );
  checkStepperRoundTrip(
    "dqf.reckless_sculptor_orbit",
    DFull.bricks["dqf.reckless_sculptor_orbit"].datum(),
    function (rev, inp, fwd) {
      if (
        !fwd ||
        !fwd.receipt ||
        fwd.receipt.picksPacked !== undefined ||
        fwd.receipt.relaxI !== undefined ||
        !Number.isInteger(fwd.receipt.xorPacked)
      ) {
        return false;
      }
      const pert = DFull.bricks["dqf.reckless_sculptor_orbit"].stepRev({
        state: Object.assign({}, fwd.state, { relaxI: fwd.state.relaxI + 7 }),
        receipt: fwd.receipt
      });
      return DFull.deepEq(rev, inp) && pert.relaxI === inp.relaxI + 7;
    }
  );

  const allCatBricks = DFull.catalog().bricks || [];
  for (let cb = 0; cb < allCatBricks.length; cb++) {
    const item = allCatBricks[cb];
    if ((item.kind === "stepper" || item.kind === "duplex") && !stepperChecked[item.id]) {
      failGate(3, "Unverified stepper/duplex brick '" + item.id + "' — add stepRev(stepFwd(x)) vector to Gate 3C");
    }
  }

  // Universal Codec Round-Trip & Parameter-Fidelity Sweep across ALL registered kind === "codec" SISO bricks (CLASS-39)
  const CODEC_CANONICAL_INPUTS = {
    "host.storage": { key: "dqf_gate3c_probe", value: { pair: [17, 12] } },
    "host.file_io": { filename: "gate3c.bin", bytes: new Uint8Array([1, 2, 3, 4]) },
    "zint.uleb128": DFull.bricks["zint.uleb128"].ops.fromNum(94906266),
    "dqf.lattice_cover": {
      targetMask: 15,
      candidates: [
        { id: "R_A", a: 5, b: 4, mask: 3 },
        { id: "R_B", a: 21, b: 14, mask: 12 }
      ]
    },
    "dqf.vec_expr": "3*(R_A - 2*R_B) - R_0",
    "dqf.macro_song_form": {
      formId: "tease_slam",
      genreId: "pumpkins_dream",
      totalBars: 16,
      barLen: 8,
      baseProgSeed: [-56, -50],
      seedU32: 2654435769
    },
    "dqf.prime_wire": { kVal: 547, nExp: 64 }
  };
  const ROSETTA_TYPED_AUDIO_CODECS = [
    "dqf.sub_transient_air",
    "dqf.sub_periodic_attack",
    "dqf.sub_periodic_sustain",
    "dqf.sub_dual_decay",
    "dqf.base_string",
    "dqf.base_glottis",
    "dqf.base_membrane",
    "dqf.base_plate",
    "dqf.poly_string_deck",
    "dqf.vocal_tract_l2",
    "dqf.drum_shell_snare_l2",
    "dqf.bronze_cymbal_l2",
    "dqf.l12_amp_cabinet",
    "dqf.s26_timber_room",
    "dqf.s31_band_turnaround"
  ];
  for (let cc = 0; cc < allCatBricks.length; cc++) {
    const cItem = allCatBricks[cc];
    if (cItem.kind !== "codec") continue;
    const cBr = DFull.bricks[cItem.id];
    const cInp = Object.prototype.hasOwnProperty.call(CODEC_CANONICAL_INPUTS, cItem.id)
      ? CODEC_CANONICAL_INPUTS[cItem.id]
      : cBr.datum();
    const cEnc = cBr.encode(cInp);
    assertPureIntegerTree(cEnc, "codec.encode(" + cItem.id + ")");
    const cDec = cBr.decode(cEnc);
    assertPureIntegerTree(cDec, "codec.decode(" + cItem.id + ")");
    if (cDec === undefined || cDec === null) {
      failGate(3, "Codec brick '" + cItem.id + "' returned null/undefined on decode(encode(datum))");
    }
    if (ROSETTA_TYPED_AUDIO_CODECS.indexOf(cItem.id) >= 0) {
      // Verify decode(encode(datum)) preserves non-default command metadata rather than resetting hardcoded stubs (CLASS-39)
      if (cDec.frameTag !== cInp.frameTag) {
        failGate(3, "Rosetta audio codec '" + cItem.id + "' lost frameTag on decode(encode(datum))");
      }
      if (cInp.freqTenths !== undefined && cDec.freqTenths !== cInp.freqTenths) {
        failGate(3, "Rosetta audio codec '" + cItem.id + "' lost freqTenths on decode(encode(datum))");
      }
      if (cInp.pluckNode !== undefined && cDec.pluckNode !== cInp.pluckNode) {
        failGate(3, "Rosetta audio codec '" + cItem.id + "' lost pluckNode on decode(encode(datum))");
      }
    }
  }
  // Verify exact 0-LSB railA + railB round-trip on dqf.galois_dac at unity width for BOTH shearMode 0 (Galois) & shearMode 1 (Pell)
  const gDac = DFull.bricks["dqf.galois_dac"];
  for (let gsm = 0; gsm <= 1; gsm++) {
    const gUnityIn = {
      frameTag: "Z2_RAIL_BUS",
      railA: new Int32Array([-2100000, -1, 0, 1, 3719, 2100000]),
      railB: new Int32Array([1500000, -1, 0, 1, -2999, -1500000]),
      widthQ10: 1024,
      fadeInSamples: 0,
      fadeOutSamples: 0,
      quadOrbit: 0,
      shearMode: gsm
    };
    const gUnityDec = gDac.decode(gDac.encode(gUnityIn));
    for (let gi = 0; gi < gUnityIn.railA.length; gi++) {
      if (gUnityDec.railA[gi] !== gUnityIn.railA[gi] || gUnityDec.railB[gi] !== gUnityIn.railB[gi]) {
        failGate(3, "dqf.galois_dac unity-width 0-LSB railA/railB round-trip mismatch (shearMode=" + gsm + ") at idx " + gi);
      }
    }
  }

  // 64-Vector 4-Quadrant (+-a, +-b) dqf.prng_weyl Algebraic & DQF.pipe Sweep
  const weyl3C = DFull.bricks["dqf.prng_weyl"];
  const l023C = DFull.bricks["dqf.l02_tape"];
  const naf3C = DFull.bricks["dqf.nafrho"];
  const r53C = DFull.bricks["wire.radix5_48"];
  const pipeR5Lz = DFull.pipe("gate3c.pair_radix5_lz62", [r53C, DFull.bricks["wire.lz62"]]);
  let w3Seed = 2654435769;
  for (let qv = 0; qv < 64; qv++) {
    w3Seed = weyl3C.stepFwd(w3Seed);
    const magA = (w3Seed % 4095) + 1;
    w3Seed = weyl3C.stepFwd(w3Seed);
    const magB = (w3Seed % 2895) + 1;
    const sgnA = (qv & 1) === 0 ? 1 : -1;
    const sgnB = (qv & 2) === 0 ? 1 : -1;
    const qPair = [sgnA * magA, sgnB * magB];
    const l02Dec = l023C.decode(l023C.encode(qPair));
    if (String(l02Dec[0]) !== String(qPair[0]) || String(l02Dec[1]) !== String(qPair[1])) {
      failGate(3, "64-vector 4-quadrant L02 bijection fault at [" + qPair[0] + ", " + qPair[1] + "]");
    }
    const nafDec = naf3C.decode(naf3C.encode(qPair));
    if (String(nafDec[0]) !== String(qPair[0]) || String(nafDec[1]) !== String(qPair[1])) {
      failGate(3, "64-vector 4-quadrant NafRho bijection fault at [" + qPair[0] + ", " + qPair[1] + "]");
    }
    const r5Dec = r53C.decode(r53C.encode(qPair));
    if (String(r5Dec[0]) !== String(qPair[0]) || String(r5Dec[1]) !== String(qPair[1])) {
      failGate(3, "64-vector 4-quadrant 0xR5 bijection fault at [" + qPair[0] + ", " + qPair[1] + "]");
    }
    if (qv < 16) {
      const pEnc = pipeR5Lz.encode(qPair);
      const pDec = pipeR5Lz.decode(pEnc);
      if (String(pDec[0]) !== String(qPair[0]) || String(pDec[1]) !== String(qPair[1])) {
        failGate(3, "DQF.pipe(radix5_48 -> lz62) round-trip fault at [" + qPair[0] + ", " + qPair[1] + "]");
      }
    }
  }

  // Gate 3D: DQF.duplexLoop(S20 + L12_EXT_4BAND) & DQF.createXx1Codec(CLASS-17/34/35) combinator invariants
  if (typeof DFull.duplexLoop !== "function" || typeof DFull.createXx1Codec !== "function") {
    failGate(3, "siso_bus missing DQF.duplexLoop or DQF.createXx1Codec combinators");
  }
  const gateDuplex = DFull.duplexLoop("loop.weyl_s20_gate", {
    plantPortId: "dqf.prng_weyl",
    damperPortId: "dqf.s20_damper",
    maxAmp: 20,
    ampFromState: function (pSt) {
      return ((Number(pSt) >>> 0) % 21) - 10;
    }
  });
  if (!gateDuplex.verify()) {
    failGate(3, "DQF.duplexLoop.verify() failed in Gate 3D");
  }
  const gateOrbitalDuplex = DFull.duplexLoop("loop.orbital_wave_s20_gate", {
    plantPortId: "dqf.orbital_wave_transducer",
    damperPortId: "dqf.s20_damper",
    maxAmp: 20,
    ampFromState: function (pSt) {
      return pSt && typeof pSt.waveA === "number"
        ? Math.max(-20, Math.min(20, Math.trunc(pSt.waveA / 400000)))
        : 0;
    }
  });
  if (!gateOrbitalDuplex.verify()) {
    failGate(3, "DQF.duplexLoop(dqf.orbital_wave_transducer + dqf.s20_damper).verify() failed in Gate 3D");
  }
  const dpStep = gateDuplex.stepFwd(gateDuplex.datum());
  if (!dpStep || !dpStep.receipt || dpStep.receipt.dc !== undefined || dpStep.receipt.plantState !== undefined) {
    failGate(3, "DQF.duplexLoop receipt leaked full state snapshot instead of minimal delta (CLASS-21)");
  }
  const gateXx1 = DFull.createXx1Codec({
    prefix: "GX1",
    base: 524288,
    span: 4096,
    fields: [["mode", 4, 2], ["tone", 4, 5], ["mix", 4, 9]]
  });
  if (!gateXx1.verifyKeyspace()) {
    failGate(3, "DQF.createXx1Codec.verifyKeyspace() failed in Gate 3D");
  }
  // CLASS-41: Closed-feedback DQF.duplexOrbit (CLK_beta (3,-2)% pilot feedback steering plantState + 0-LSB rewind + RangeError gate)
  if (typeof DFull.duplexOrbit !== "function") {
    failGate(3, "siso_bus missing DQF.duplexOrbit closed-feedback combinator (CLASS-41)");
  }
  const gateClosedOrbit = DFull.duplexOrbit("loop.pell_s20_closed_orbit", {
    plant: "z2.p6_pell_unit",
    damper: "dqf.s20_damper",
    maxAmp: 20,
    feedbackDiv: 4
  });
  if (!gateClosedOrbit.verify()) {
    failGate(3, "DQF.duplexOrbit.verify() failed in Gate 3D (CLASS-41)");
  }
  const gateRotorClosedOrbit = DFull.duplexOrbit("loop.rotor_s20_closed_orbit", {
    plant: "dqf.osc_rotor",
    damper: "dqf.s20_damper",
    maxAmp: 20,
    feedbackDiv: 2,
    ampFromState: function (pSt) {
      return pSt && typeof pSt.sinQ24 === "number"
        ? Math.max(-20, Math.min(20, Math.trunc(pSt.sinQ24 / 1000000)))
        : 0;
    }
  });
  if (!gateRotorClosedOrbit.verify()) {
    failGate(3, "DQF.duplexOrbit(dqf.osc_rotor + dqf.s20_damper).verify() failed in Gate 3D (CLASS-41)");
  }
  const coSample = { plantState: [17, 12], dc: [480, -320], amp: 15 };
  const coFwd = gateClosedOrbit.stepFwd(coSample);
  if (!coFwd || !coFwd.state || coFwd.state.pilotKick === 0 || coFwd.receipt.dc !== undefined || coFwd.receipt.plantState !== undefined) {
    failGate(3, "DQF.duplexOrbit failed closed-feedback pilotKick or snapshot-free receipt contract (CLASS-41)");
  }
  const coRev = gateClosedOrbit.stepRev(coFwd);
  if (!DFull.deepEq(coRev, coSample)) {
    failGate(3, "DQF.duplexOrbit stepRev(stepFwd(x)) !== x mismatch (CLASS-41)");
  }
  let caughtOrbitRange = false;
  try {
    gateClosedOrbit.stepFwd({ plantState: [17, 12], dc: [0, 0], amp: 99 });
  } catch (err) {
    caughtOrbitRange = err instanceof RangeError;
  }
  if (!caughtOrbitRange) {
    failGate(3, "DQF.duplexOrbit did not throw RangeError on out-of-domain amp=99 (CLASS-39/41)");
  }
  // CLASS-41: Forbid greedy +-1 non-canonical L02 heuristics in standalone sandboxes
  const standaloneL02Files = [
    path.join(RESEARCH_ROOT, "web", "dqf_kinematic_trainer.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_spin_bond_scope.html")
  ];
  for (let slf = 0; slf < standaloneL02Files.length; slf++) {
    if (fs.existsSync(standaloneL02Files[slf])) {
      const slTxt = fs.readFileSync(standaloneL02Files[slf], "utf8");
      if (slTxt.indexOf("ia - 1, b: ib") >= 0 || slTxt.indexOf("cand1A = sa - 1") >= 0) {
        failGate(3, "CLASS-41 non-canonical +-1 L02 heuristic detected in " + path.basename(standaloneL02Files[slf]));
      }
    }
  }

  const g3Ms = Date.now() - tG30;
  const tG40 = Date.now();

  // Gate 4A: z2.p0_quadrature & dqf.l02_tape boundary & 3-tier 53-bit sub-ceiling checks (CLASS-10)
  const boundaryPairs = [
    [0, 0], [1, 1], [-1, 1], [-2, -1], [4, 2], [94906265, 0], [0, -67108863], [94906265, -67108863]
  ];
  const p0Brick = D53.bricks["z2.p0_quadrature"];
  for (let i = 0; i < boundaryPairs.length; i++) {
    const pr = boundaryPairs[i];
    // decode = *(0,1) -> (2*b, a) (always even a); encode = /(0,1) -> (a, b)
    const p0Even = p0Brick.decode(pr);
    const p0Back = p0Brick.encode(p0Even);
    assertPureIntegerTree(p0Even, "p0.decode");
    assertPureIntegerTree(p0Back, "p0.encode");
    if (p0Back[0] !== pr[0] || p0Back[1] !== pr[1]) {
      failGate(4, "z2.p0_quadrature *(0,1) / /(0,1) round-trip mismatch on (" + pr[0] + "," + pr[1] + ")");
    }
    if ((pr[0] & 1) === 0) {
      const p0Fwd = p0Brick.encode(pr);
      const p0Rev = p0Brick.decode(p0Fwd);
      if (p0Rev[0] !== pr[0] || p0Rev[1] !== pr[1]) {
        failGate(4, "z2.p0_quadrature even-a encode/decode mismatch on (" + pr[0] + "," + pr[1] + ")");
      }
    }
    const nVal = p0Brick.ops.norm53(pr[0], pr[1]);
    assertPureIntegerTree(nVal, "z2.norm53");
  }
  // Verify P0 wire swap still works cleanly at [0, -94906265] while norm53 rejects |b| > 67108863 (CLASS-10)
  const p0HiB = p0Brick.encode(p0Brick.decode([0, -94906265]));
  if (p0HiB[0] !== 0 || p0HiB[1] !== -94906265) {
    failGate(4, "z2.p0_quadrature [0, -94906265] swap round-trip mismatch");
  }
  for (let i = 0; i < 5; i++) {
    const pr = boundaryPairs[i];
    const tape = D53.bricks["dqf.l02_tape"].encode(pr);
    const dec = D53.bricks["dqf.l02_tape"].decode(tape);
    assertPureIntegerTree(tape, "l02.encode");
    if (Number(dec[0]) !== pr[0] || Number(dec[1]) !== pr[1]) {
      failGate(4, "dqf.l02_tape round-trip mismatch on (" + pr[0] + "," + pr[1] + ")");
    }
  }

  let threw53 = false;
  try {
    D53.z2.norm53(94906266, 0);
  } catch (err) {
    threw53 = Boolean(err && err.name === "RangeError");
  }
  if (!threw53) failGate(4, "[94906266, 0] did not throw RangeError when zint.uleb128 is detached");
  const promoted = DFull.z2.norm([94906266, 0]);
  if (promoted.toString(10) !== "9007199326062756") {
    failGate(4, "[94906266, 0] auto-promotion mismatch: " + promoted.toString(10));
  }

  // CLASS-10 Check 1: [1, 67108865] has |b| <= 94,906,265 yet 1 - 2*b^2 = -9007199523176449 (< -MAX_SAFE_INT!)
  let threwNormB = false;
  try {
    D53.z2.norm53(1, 67108865);
  } catch (err) {
    threwNormB = Boolean(err && err.name === "RangeError");
  }
  if (!threwNormB) failGate(4, "CLASS-10 regression: norm53(1, 67108865) failed to throw RangeError (risks odd->even parity loss)");
  const promNormB = DFull.z2.norm([1, 67108865]);
  if (!promNormB || promNormB.toString(10) !== "-9007199523176449") {
    failGate(4, "CLASS-10 regression: DFull.z2.norm([1, 67108865]) lost odd parity: " + (promNormB ? promNormB.toString(10) : "null"));
  }

  // CLASS-10 Check 2: Intermediate 2*b*d overflow with opposite-sign cancellation in mul()
  let threwMulCancel = false;
  try {
    D53.z2.mul([80000000, 80000000], [80000000, -60000000]);
  } catch (err) {
    threwMulCancel = Boolean(err && err.name === "RangeError");
  }
  if (!threwMulCancel) failGate(4, "CLASS-10 regression: D53.z2.mul([80000000,80000000],[80000000,-60000000]) failed to reject >53-bit 2*b*d wire");
  const promMulCancel = DFull.z2.mul([80000000, 80000000], [80000000, -60000000]);
  if (promMulCancel[0].toString(10) !== "-3200000000000000" || promMulCancel[1].toString(10) !== "1600000000000000") {
    failGate(4, "CLASS-10 regression: DFull.z2.mul auto-promotion mismatch");
  }

  // Verify DQF.exportAgentBrief() returns pure safe-integer metadata
  const brief = DFull.exportAgentBrief();
  assertPureIntegerTree(brief, "DFull.exportAgentBrief");
  if (!brief || brief.verifyAllOk !== 1 || brief.ceilings53.bNorm53 !== 67108863) {
    failGate(4, "DQF.exportAgentBrief() metadata check failed");
  }

  // Gate 4B: dqf.ui_q64_trig mountPreloadGauge without dcPair -> assertPureIntegerTree
  const pg = DFull.ui.mountPreloadGauge({ ceilingBps: 4142 });
  const pgOut = pg.update({ loadBps: 3000, streakTicks: 2, taps: [4, -8, 12, 16, -12, 8, -4, 2] });
  assertPureIntegerTree(pgOut, "mountPreloadGauge.update");
  if (!pgOut.dcPair || !Number.isInteger(pgOut.dcPair[0]) || !Number.isInteger(pgOut.dcPair[1])) {
    failGate(4, "mountPreloadGauge.update missing integer dcPair");
  }

  // Gate 4C: 16-Mode 4-Voice Max-Velocity (velQ10: 1024, gainBps: 9200) + B20 Crash Cymbal CY1 Sweep
  const M = DFull.bricks["dqf.music_lattice"].ops;
  const Dist = DFull.bricks["dqf.distortion_cartridge"].ops;
  const Cym = DFull.bricks["dqf.cymbal_cartridge"].ops;
  const cyPreIds = ["seattle_b20_16", "trash_china_18"];
  for (let cp = 0; cp < cyPreIds.length; cp++) {
    const cMeta = Cym.getPresetById(cyPreIds[cp]);
    const cHex = Cym.packPatchHex(cMeta);
    const cUnp = Cym.unpackAndHealPatchHex(cHex);
    assertPureIntegerTree(cUnp, "cymbal.unpack(" + cyPreIds[cp] + ")");
    const cRes = Cym.renderCrashInt24(cMeta, 8400);
    assertPureIntegerTree(cRes, "cymbal.renderCrashInt24(" + cyPreIds[cp] + ")");
    if (cRes.pcmL[0] !== 0 || cRes.pcmR[0] !== 0 || cRes.peak <= 2000000 || cRes.peak >= 8388607) {
      failGate(4, "B20 cymbal onset/peak check failed for " + cyPreIds[cp] + ": peak=" + cRes.peak);
    }
    let cyZc = 0;
    for (let z = 14401; z < Math.min(24000, cRes.pcmL.length); z++) {
      if ((cRes.pcmL[z] >= 0 && cRes.pcmL[z - 1] < 0) || (cRes.pcmL[z] < 0 && cRes.pcmL[z - 1] >= 0)) cyZc++;
    }
    if (cyZc < 220) {
      failGate(4, "B20 cymbal tail zero-crossing density too low (gong regression) for " + cyPreIds[cp] + ": " + cyZc);
    }
    // CLASS-11: Verify zero narrowband ringing tones / Karplus-Strong comb pipes in 180..420 ms crash sustain tail
    const acStart = Math.min(8640, Math.max(0, cRes.pcmL.length - 4600));
    const acLen = Math.min(3600, cRes.pcmL.length - acStart - 245);
    let acE0 = 0;
    for (let an = 0; an < acLen; an++) {
      const sv = cRes.pcmL[acStart + an] >> 10;
      acE0 += sv * sv;
    }
    if (acE0 > 0) {
      for (let lag = 6; lag <= 240; lag += 3) {
        let cov = 0;
        for (let al = 0; al < acLen; al++) {
          cov += (cRes.pcmL[acStart + al] >> 10) * (cRes.pcmL[acStart + al + lag] >> 10);
        }
        const corrPermil = Math.trunc((Math.abs(cov) * 1000) / acE0);
        if (corrPermil > 420) {
          failGate(4, "CLASS-11 pitched crash ringing detected in " + cyPreIds[cp] + " at lag=" + lag + " (" + corrPermil + " permil > 420)");
        }
      }
    }
  }
  // Verify semitone / 4:3-vs-5:4 clash repeller in resolveMelodicRatioWithGravity
  const gravSnap = M.resolveMelodicRatioWithGravity([4, 3], { rootNum: 1, rootDen: 1, intervals: [[1, 1], [5, 4], [3, 2]] }, 1, 1, false);
  if (gravSnap[0] !== 5 || gravSnap[1] !== 4) {
    failGate(4, "resolveMelodicRatioWithGravity did not snap off-beat [4,3] clash onto [5,4]: got " + gravSnap[0] + ":" + gravSnap[1]);
  }
  // Verify Symbolic Consonance Delay Gate in dqf.fx_rack (rest bounce vs 16:15 semitone cutoff vs palm-chug lock)
  const FxOps = DFull.bricks["dqf.fx_rack"].ops;
  if (!FxOps.isConsonantIntervalTenths(3863) || FxOps.isConsonantIntervalTenths(1117) || FxOps.isConsonantIntervalTenths(5900)) {
    failGate(4, "dqf.fx_rack.isConsonantIntervalTenths JI consonance classification fault");
  }
  const hiDist = Dist.encodeDist13({ topology: 4, driveIdx: 7, midFocus: 2, cabBody: 3, sustainComp: 3 });
  const waveModes16 = [
    "s20", "piano_grand", "ep_rhodes", "vocal_choir", "dqf_dist", "fuzz", "wall_fuzz",
    "wah", "palm", "bass_svt", "chorus", "tube", "pulse25",
    "detune_saw", "fir8", "saw", "sine"
  ];
  for (let w = 0; w < waveModes16.length; w++) {
    const wm = waveModes16[w];
    const res = M.renderVoicesInt24([1470, 1837, 2205, 2940], 110, wm, 9200, 0, { velQ10: 1024, distCode: hiDist });
    assertPureIntegerTree(res, "renderVoicesInt24(" + wm + ")");
    if (res.peak <= 0 || res.peak > 8388607) {
      failGate(4, "Peak out of bounds for mode " + wm + ": " + res.peak);
    }
    if (Math.abs(res.pcmL[0]) > 350000) {
      failGate(4, "Unbounded sample-0 onset jump for mode " + wm + ": " + res.pcmL[0]);
    }
    for (let s = 1; s < res.pcmL.length; s++) {
      if (Math.abs(res.pcmL[s] - res.pcmL[s - 1]) > 7500000 || Math.abs(res.pcmR[s] - res.pcmR[s - 1]) > 7500000) {
        failGate(4, "32-bit >> polarity-wrap / >7500000 single-sample flip in mode " + wm + " at sample " + s);
      }
    }
  }
  // Verify cosine-aligned 25%-duty pulse25 exhibits genuine ~3:1 positive-vs-negative plateau asymmetry (zero DC, H4=H8=0)
  const p25Mono = M.renderVoicesInt24([2200], 80, "pulse25", 8000, 0, { velQ10: 1024 });
  let p25Pos = 0;
  let p25Neg = 0;
  for (let s = 256; s < p25Mono.pcmL.length - 256; s++) {
    const v = p25Mono.pcmL[s];
    if (v > p25Pos) p25Pos = v;
    if (-v > p25Neg) p25Neg = -v;
  }
  if (p25Pos <= Math.trunc((p25Neg * 22) / 10)) {
    failGate(4, "pulse25 missing cosine-aligned 25%-duty 3:1 crest/trough plateau asymmetry (" + p25Pos + " vs -" + p25Neg + ")");
  }
  // Verify all 5 harvested genre snare profiles + CLASS-16 Snare Drumhead Body vs Hi-Hat Fizz Separation Guard (10..45 ms window)
  for (let sp = 0; sp < 5; sp++) {
    const snRes = M.synthDrumVoiceInt24("snare", 8600, undefined, sp);
    assertPureIntegerTree(snRes, "synthDrumVoiceInt24(snare,style=" + sp + ")");
    if (snRes.pcmL[0] !== 0 || snRes.pcmR[0] !== 0 || snRes.peak <= 1500000 || snRes.peak >= 8388607) {
      failGate(4, "Harvested snare profile " + sp + " onset/peak out of bounds: peak=" + snRes.peak);
    }
    let snLp = 0;
    let shBodyE = 0;
    let shFizzE = 0;
    const snWinEnd = Math.min(2160, snRes.pcmL.length);
    for (let sbi = 0; sbi < snWinEnd; sbi++) {
      const sx = snRes.pcmL[sbi];
      snLp += ((sx - snLp) * 110) >> 10;
      if (sbi >= 480) {
        shBodyE += Math.abs(snLp);
        shFizzE += Math.abs(sx - snLp);
      }
    }
    if (shBodyE * 100 < shFizzE * 45) {
      failGate(4, "CLASS-16 snare-decaying-into-hihat regression on profile " + sp + " (body=" + shBodyE + ", fizz=" + shFizzE + ")");
    }
  }
  const batch4Drums = ["hat_c_tip", "hat_sizzle", "ride_elec", "crash_elec", "cymbal_roll", "snare_flam", "snare_off", "kick_metal", "tom_room_hi", "tom_room_mid", "tom_room_lo", "hat_bark", "hat_pedal", "hat_open_close", "hat_15_warm", "ride_shoulder", "ride_bell"];
  for (let bd = 0; bd < batch4Drums.length; bd++) {
    const bKind = batch4Drums[bd];
    const bRes = M.synthDrumVoiceInt24(bKind, 8600);
    assertPureIntegerTree(bRes, "synthDrumVoiceInt24(" + bKind + ")");
    if (bRes.pcmL[0] !== 0 || bRes.pcmR[0] !== 0 || bRes.peak <= 900000 || bRes.peak >= 8388607) {
      failGate(4, "Batch-4 drum voice " + bKind + " onset/peak out of bounds: peak=" + bRes.peak);
    }
    if ((bKind === "ride_elec" || bKind === "crash_elec") && bRes.pcmL[640] !== bRes.pcmR[640]) {
      failGate(4, "Batch-4 mono PCM drum voice " + bKind + " exhibited stereo drift");
    }
  }

  // Gate 4D: 32-Plan L01 Pulse Conservation, 15-Op + T0..T3 Prosody & .mid/.wav Pitch Gravity Parity
  const G = DFull.bricks["dqf.genre_cartridge"].ops;
  const S = DFull.bricks["dqf.orbital_song"].ops;
  const Midi = DFull.bricks["dqf.midi_ji"].ops;
  const gCode = G.encodeCartridge29(G.GENRE_LIBRARY_9[0]);
  const durs = [15, 30, 120, 300];
  const bpms = [40, 59, 118, 800];

  for (let ci = 0; ci < 2; ci++) {
    const code29 = ci === 0 ? 0 : gCode;
    const songId = ci === 0 ? "pell_aksak" : "grunge_seattle_anthem";
    for (let di = 0; di < durs.length; di++) {
      for (let bi = 0; bi < bpms.length; bi++) {
        const plan = S.compileOrbitalSongPlan({
          songIds: [songId],
          genreCode29: code29,
          durationSec: durs[di],
          bpmOverride: bpms[bi]
        });
        let bSum = 0;
        for (let m = 0; m < plan.mvtBoundaries.length; m++) {
          bSum += (plan.mvtBoundaries[m].endPulse - plan.mvtBoundaries[m].startPulse);
        }
        if (bSum !== plan.targetPulses) {
          failGate(4, "L01 pulse conservation fault (code29=" + code29 + ", dur=" + durs[di] + ", bpm=" + bpms[bi] + "): " + bSum + " !== " + plan.targetPulses);
        }
        if (plan.totalPulses !== plan.targetPulses + 4) {
          failGate(4, "Terminal +4 #@(0,0) finale pulse invariant fault (code29=" + code29 + "): " + plan.totalPulses + " !== " + (plan.targetPulses + 4));
        }
        for (let pi = 0; pi < plan.phrases.length; pi++) {
          if (!plan.phrases[pi] || plan.phrases[pi].pulses < 1) {
            failGate(4, "Zero-pulse phantom phrase row emitted at phrase #" + pi + " (code29=" + code29 + ", dur=" + durs[di] + ", bpm=" + bpms[bi] + ")");
          }
        }
        if (/[A-Za-z]/.test(plan.z12Packet)) {
          failGate(4, "Alphabetic leak inside ZLQ-12 packet (dur=" + durs[di] + ", bpm=" + bpms[bi] + ")");
        }
      }
    }
  }

  // Sweep all 14 explicit SONG_FORMS_14 archetypes across 4/4 (8p), 12/8 (12p), 7/8 (7p) & 12-Bar Blues 96p chorus check
  if (!S.SONG_FORMS_14 || S.SONG_FORMS_14.length !== 14) {
    failGate(4, "Expected 14 harvested macro-form archetypes in SONG_FORMS_14");
  }
  // Anti-Hardcoding Guard: 12 Weyl steps on grunge_seattle (songForm: auto) must explore >= 3 distinct forms, >= 2 drum pockets & >= 2 harmonic-rhythm modes
  const seenAutoForms = Object.create(null);
  const seenDrumVars = Object.create(null);
  const seenHrSummaries = Object.create(null);
  let uniqAutoForms = 0;
  let uniqDrumVars = 0;
  let uniqHrSummaries = 0;
  let wSeed = 2654435769;
  const WeylPort = DFull.bricks["dqf.prng_weyl"];
  for (let wi = 0; wi < 12; wi++) {
    wSeed = WeylPort.stepFwd(wSeed);
    const ap = S.compileOrbitalSongPlan({
      songIds: ["grunge_seattle_anthem"],
      genreId: "grunge_seattle",
      songForm: "auto",
      genreCode29: gCode,
      generatorSeedU32: wSeed,
      durationSec: 60,
      bpmOverride: 120
    });
    if (!seenAutoForms[ap.songForm]) { seenAutoForms[ap.songForm] = 1; uniqAutoForms++; }
    if (!seenDrumVars[ap.drumPocketVariant]) { seenDrumVars[ap.drumPocketVariant] = 1; uniqDrumVars++; }
    if (!seenHrSummaries[ap.harmonicRhythmSummary]) { seenHrSummaries[ap.harmonicRhythmSummary] = 1; uniqHrSummaries++; }
    // Verify split-bar turnaround CLASS-12 synchronization: every riff_note chordStage matches the active chord_pad covering its pulse
    const padByPulse = Object.create(null);
    for (let ei = 0; ei < ap.events.length; ei++) {
      const ev = ap.events[ei];
      if (ev.kind === "chord_pad" && ev.chordStage) {
        for (let p = 0; p < ev.durPulses; p++) padByPulse[ev.pulse + p] = ev.chordStage;
      }
    }
    for (let ei = 0; ei < ap.events.length; ei++) {
      const ev = ap.events[ei];
      if (ev.kind === "riff_note" && ev.chordStage && padByPulse[ev.pulse]) {
        const pCh = padByPulse[ev.pulse];
        if (ev.chordStage.rootNum !== pCh.rootNum || ev.chordStage.rootDen !== pCh.rootDen) {
          failGate(4, "Split-bar / anticipation chordStage desync at pulse " + ev.pulse + " in form " + ap.songForm);
        }
      }
    }
  }
  if (uniqAutoForms < 3 || uniqDrumVars < 2 || uniqHrSummaries < 2) {
    failGate(4, "Macro-form anti-hardcoding check failed: forms=" + uniqAutoForms + ", drumPockets=" + uniqDrumVars + ", hrModes=" + uniqHrSummaries);
  }

  // CLASS-21 Check 1: Reversible Z[sqrt(2)] + L02 Rosetta Lyric-to-Seed Bridge (0 lossy % 29 / % 19 modulo drift)
  const motVault = M.transduceTextToMotif(M.ROS_PASSAGES.vault);
  const foldedSeeds = S.foldMotifTokensToSeeds(motVault.tokens, [7, 5], [-27, -17]);
  assertPureIntegerTree(foldedSeeds, "orbital_song.foldMotifTokensToSeeds");
  const unfoldedSeeds = S.unfoldMotifSeedReceipt(foldedSeeds);
  if (unfoldedSeeds.baseRiff[0] !== 7 || unfoldedSeeds.baseRiff[1] !== 5 || unfoldedSeeds.baseProg[0] !== -27 || unfoldedSeeds.baseProg[1] !== -17) {
    failGate(4, "foldMotifTokensToSeeds / unfoldMotifSeedReceipt failed lossless Z[sqrt(2)] round-trip");
  }

  // CLASS-21 Check 2: Bit-Exact 4:3 Subtractive Pre-Bus Stem Cache (0-LSB difference vs fresh full render across Lead, Chords, Drums & Bass tweaks)
  const stemPlan = S.compileOrbitalSongPlan({
    songIds: ["grunge_seattle_anthem"],
    genreId: "grunge_seattle",
    songForm: "quiet_loud",
    genreCode29: gCode,
    durationSec: 15,
    bpmOverride: 240
  });
  const stemCache = S.createStemCache();
  const baseStemOpts = { distCode: 7082, fxCode: 9013, leadMixPct: 100, keysMixPct: 100, drumMixPct: 100, bassMixPct: 100, tonicHz: 147, gainBps: 7800 };
  const cCold = S.renderSongPlanWithStemCacheInt24(stemPlan, baseStemOpts, stemCache);
  const refCold = S.renderSongPlanInt24(stemPlan, baseStemOpts);
  if (cCold.cacheHit !== false || cCold.stemsRebuilt !== 4 || cCold.pcmL.length !== refCold.pcmL.length) {
    failGate(4, "Stem cache cold boot metadata mismatch");
  }
  for (let si = 0; si < refCold.pcmL.length; si++) {
    if (cCold.pcmL[si] !== refCold.pcmL[si] || cCold.pcmR[si] !== refCold.pcmR[si]) {
      failGate(4, "Stem cache cold render 1-LSB mismatch at sample " + si);
    }
  }
  const stemTweaks = [
    { label: "lead_tone",   expectedRebuilt: 1, opts: { distCode: 7082, fxCode: 9013, leadMixPct: 125, leadArtic: "legato_slide", keysMixPct: 100, drumMixPct: 100, bassMixPct: 100, tonicHz: 147, gainBps: 7800 } },
    { label: "chords_wall", expectedRebuilt: 1, opts: { distCode: 7082, fxCode: 9013, leadMixPct: 125, leadArtic: "legato_slide", keysMixPct: 84, powerWallMode: "wall_sustain", drumMixPct: 100, bassMixPct: 100, tonicHz: 147, gainBps: 7800 } },
    { label: "bass_pocket", expectedRebuilt: 1, opts: { distCode: 7082, fxCode: 9013, leadMixPct: 125, leadArtic: "legato_slide", keysMixPct: 84, powerWallMode: "wall_sustain", drumMixPct: 100, bassMixPct: 118, tonicHz: 147, gainBps: 7800 } },
    { label: "drums_snare", expectedRebuilt: 1, opts: { distCode: 7082, fxCode: 9013, leadMixPct: 125, leadArtic: "legato_slide", keysMixPct: 84, powerWallMode: "wall_sustain", drumMixPct: 112, snareStyle: 2, bassMixPct: 118, tonicHz: 147, gainBps: 7800 } },
    { label: "master_only", expectedRebuilt: 0, opts: { distCode: 7082, fxCode: 9013, leadMixPct: 125, leadArtic: "legato_slide", keysMixPct: 84, powerWallMode: "wall_sustain", drumMixPct: 112, snareStyle: 2, bassMixPct: 118, tonicHz: 147, gainBps: 8400 } }
  ];
  for (let tw = 0; tw < stemTweaks.length; tw++) {
    const tk = stemTweaks[tw];
    const cWarm = S.renderSongPlanWithStemCacheInt24(stemPlan, tk.opts, stemCache);
    const refWarm = S.renderSongPlanInt24(stemPlan, tk.opts);
    if (!cWarm.cacheHit || cWarm.stemsRebuilt !== tk.expectedRebuilt) {
      failGate(4, "Stem cache warm hit count mismatch on " + tk.label + ": hit=" + cWarm.cacheHit + ", rebuilt=" + cWarm.stemsRebuilt + " (expected " + tk.expectedRebuilt + ")");
    }
    for (let si = 0; si < refWarm.pcmL.length; si++) {
      if (cWarm.pcmL[si] !== refWarm.pcmL[si] || cWarm.pcmR[si] !== refWarm.pcmR[si]) {
        failGate(4, "Stem cache 4:3 subtractive diff 1-LSB mismatch on " + tk.label + " at sample " + si + " (" + cWarm.pcmL[si] + " vs " + refWarm.pcmL[si] + ")");
      }
    }
  }
  const g12 = G.encodeCartridge29({ scaleMask18: 36001, voicingMode: 1, ampProfile: 7, drumGroove: 6, flairLevel: 2 });
  const g7 = G.encodeCartridge29({ scaleMask18: 36001, voicingMode: 1, ampProfile: 6, drumGroove: 3, flairLevel: 2 });
  const formSweeps = [
    { dur: 15,  bpm: 40,  code: gCode, bLen: 8 },
    { dur: 30,  bpm: 118, code: gCode, bLen: 8 },
    { dur: 180, bpm: 136, code: g12,   bLen: 12 },
    { dur: 180, bpm: 132, code: g7,    bLen: 7 }
  ];
  for (let fi = 0; fi < S.SONG_FORMS_8.length; fi++) {
    const formId = S.SONG_FORMS_8[fi].id;
    for (let si = 0; si < formSweeps.length; si++) {
      const sw = formSweeps[si];
      const fp = S.compileOrbitalSongPlan({
        songIds: ["grunge_seattle_anthem"],
        songForm: formId,
        genreCode29: sw.code,
        durationSec: sw.dur,
        bpmOverride: sw.bpm
      });
      let sumP = 0;
      for (let bi = 0; bi < fp.mvtBoundaries.length; bi++) {
        const span = fp.mvtBoundaries[bi].endPulse - fp.mvtBoundaries[bi].startPulse;
        if (span < sw.bLen || (span % sw.bLen) !== 0) {
          failGate(4, "Fractional mid-bar section cutoff in form " + formId + " (span=" + span + ", barLen=" + sw.bLen + ")");
        }
        sumP += span;
      }
      if (sumP !== fp.targetPulses || /[A-Za-z]/.test(fp.z12Packet)) {
        failGate(4, "Song form conservation / ZLQ-12 fault in " + formId);
      }
    }
  }
  // CLASS-17 Guard: All 9 Cartridge Decoders preserve integer .code & 4-arg Iso-L_rad Psi_d reversal is active
  const ArrOps = DFull.bricks["dqf.guitar_arranger"].ops;
  const BxOps = DFull.bricks["dqf.gravity_baseline"].ops;
  const ProdOps = DFull.bricks["dqf.song_producer"].ops;
  const GravOps = DFull.bricks["dqf.gravity_cartridge"].ops;
  const WxOps = DFull.bricks["dqf.writers_room"].ops;
  const KxOps = DFull.bricks["dqf.full_band_kit"].ops;
  const LxOps = DFull.bricks["dqf.vocal_harmonics"].ops;
  const YxOps = DFull.bricks["dqf.acoustic_unplugged"].ops;
  const ZxOps = DFull.bricks["dqf.chamber_rock_palette"].ops;
  if (
    Dist.decodeDist13(7082).code !== 7082 ||
    FxOps.decodeFx12(9013).code !== 9013 ||
    Cym.decodeCymbal12(12969).code !== 12969 ||
    G.decodeCartridge29(gCode).code !== gCode ||
    ArrOps.decodeAx12(21120).code !== 21120 ||
    BxOps.decodeBx12(28592).code !== 28592 ||
    ProdOps.decodeProducer12(17410).code !== 17410 ||
    GravOps.decodeGravity16(134962).code !== 134962 ||
    WxOps.decodeWx12(36995).code !== 36995 ||
    KxOps.decodeKx12(52219).code !== 52219 ||
    LxOps.decodeLx12(33889).code !== 33889 ||
    YxOps.decodeYx12(54609).code !== 54609 ||
    ZxOps.decodeZx12(58709).code !== 58709
  ) {
    failGate(4, "CLASS-17 regression: cartridge decode*() missing integer .code echo");
  }
  const kxFullCode = KxOps.encodeKx12(KxOps.getPresetById("full_studio_wall").spec);
  const lxGangCode = LxOps.encodeLx12(LxOps.getPresetById("stadium_gang_anthem").spec);
  const yxUnplCode = YxOps.encodeYx12(YxOps.getPresetById("grunge_chuggy_5ths_arc").spec);
  const zxChamCode = ZxOps.encodeZx12(ZxOps.getPresetById("dynamic_90s_chamber_rock").spec);
  const kxCache = S.createStemCache();
  const kxOpts = { distCode: 7082, fxCode: 9013, kxCode12: kxFullCode, lxCode12: lxGangCode, yxCode12: yxUnplCode, zxCode12: zxChamCode, tonicHz: 147, gainBps: 7800 };
  const kxRef = S.renderSongPlanInt24(stemPlan, kxOpts);
  assertStereoMasteringHealth(kxRef, 7800, "full_band_kit+vocal_harmonics+acoustic_unplugged+chamber_palette(KX1+LX1+YX1+ZX1)");
  const kxCached = S.renderSongPlanWithStemCacheInt24(stemPlan, kxOpts, kxCache);
  for (let ksi = 0; ksi < kxRef.pcmL.length; ksi++) {
    if (kxCached.pcmL[ksi] !== kxRef.pcmL[ksi] || kxCached.pcmR[ksi] !== kxRef.pcmR[ksi]) {
      failGate(4, "KX1+LX1+YX1 stem-cache parity mismatch at sample " + ksi);
    }
  }
  // Songwriters' Room (WX1) Melody-First Top-Line + Take A/B/C Tournament Integration Check
  const wxTakeA = WxOps.encodeWx12({ writingMode: 3, poolSizeIdx: 2, activeTakeIdx: 0, contrastStrictness: 2, melodyContourBias: 0, lockMask2: 0 });
  const wxTakeB = WxOps.encodeWx12({ writingMode: 3, poolSizeIdx: 2, activeTakeIdx: 1, contrastStrictness: 2, melodyContourBias: 0, lockMask2: 0 });
  const wrPlanA = S.compileOrbitalSongPlan({
    songIds: ["grunge_seattle_anthem"],
    genreId: "grunge_seattle",
    songForm: "quiet_loud",
    genreCode29: gCode,
    writersRoomCode12: wxTakeA,
    writersSeedU32: 2654435769,
    durationSec: 30,
    bpmOverride: 120
  });
  const wrPlanB = S.compileOrbitalSongPlan({
    songIds: ["grunge_seattle_anthem"],
    genreId: "grunge_seattle",
    songForm: "quiet_loud",
    genreCode29: gCode,
    writersRoomCode12: wxTakeB,
    writersSeedU32: 2654435769,
    durationSec: 30,
    bpmOverride: 120
  });
  assertPureIntegerTree(wrPlanA.writersRoom, "compileOrbitalSongPlan.writersRoom(MelodyFirst)");
  if (!wrPlanA.writersRoom || !wrPlanA.writersRoom.active || wrPlanA.writersRoom.takes.length < 3) {
    failGate(4, "dqf.writers_room Melody-First tournament missing 3 finalist takes");
  }
  if (wrPlanA.writersRoom.chorusProgCode16 < 0 || wrPlanA.writersRoom.verseProgCode16 < 0 || wrPlanA.writersRoom.chorusProgCode16 === wrPlanA.writersRoom.verseProgCode16) {
    failGate(4, "dqf.writers_room Melody-First failed to counter-harmonize distinct Chorus vs Verse CX1 progressions");
  }
  if (wrPlanA.z12Packet === wrPlanB.z12Packet) {
    failGate(4, "dqf.writers_room Take A vs Take B failed to switch compiled ZLQ-12 song score");
  }
  const isoFwd = G.buildOrbitGateMaskForBar([24, 17], 8, 8, false);
  const isoRev = G.buildOrbitGateMaskForBar([24, 17], 8, 8, true);
  if (isoFwd.steps[0].isDatumZero || !isoRev.steps[0].isDatumZero) {
    failGate(4, "CLASS-17 regression: 4-arg buildOrbitGateMaskForBar Psi_d reversal broken");
  }
  const blCode = G.encodeCartridge29(G.getGenreById("chicago_blues"));
  const blPlan = S.compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], songForm: "blues_12bar", genreCode29: blCode, durationSec: 60, bpmOverride: 112 });
  let saw96 = false;
  for (let bi = 0; bi < blPlan.mvtBoundaries.length; bi++) {
    if (blPlan.mvtBoundaries[bi].endPulse - blPlan.mvtBoundaries[bi].startPulse === 96) saw96 = true;
  }
  if (!saw96) failGate(4, "blues_12bar at 60s/112BPM did not emit 12-bar (96-pulse) I-IV-V chorus section");

  // CLASS-16 Check: Backbeat Snare present in active-drum Intro + 16-step Beatmaker customBeatGrid maps Snare 4 & 12 onto Beats 2 & 4 (pulses 2 & 6)!
  const mapPlan = S.compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], songForm: "chorus_hook_open", genreCode29: gCode, durationSec: 30, bpmOverride: 120 });
  const mapMidi = Midi.fromSongPlan(mapPlan, 147, { drum: true });
  let sawBackbeatSnare = false;
  for (let mn = 0; mn < mapMidi.notes.length; mn++) {
    if (mapMidi.notes[mn].isDrum && mapMidi.notes[mn].drumNote === 38) {
      sawBackbeatSnare = true;
      break;
    }
  }
  if (!sawBackbeatSnare) failGate(4, "CLASS-16 regression: Midi.fromSongPlan omitted GM Snare (38) backbeat");
  const gridPlan = S.compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreCode29: gCode, durationSec: 15, bpmOverride: 120 });
  const empty16 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const snare24 = [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0];
  const gridWav = S.renderSongPlanInt24(gridPlan, {
    tonicHz: 147, waveMode: "s20", lead: false, chords: false, bass: false, drum: true, roomWetBps: 0,
    customBeatGrid: { steps: 16, kick: empty16, snare: snare24, hat: empty16, tom: empty16 }
  });
  const pSmp16 = Math.trunc((48000 * gridPlan.pulseMs) / 1000);
  let beat1E = 0;
  let beat2E = 0;
  let beat3E = 0;
  for (let gs = 64; gs < Math.min(2400, pSmp16 - 64); gs++) {
    beat1E += Math.abs(gridWav.pcmL[gs]);
    beat2E += Math.abs(gridWav.pcmL[pSmp16 * 2 + gs]);
    beat3E += Math.abs(gridWav.pcmL[pSmp16 * 4 + gs]);
  }
  if (beat2E <= 1000000 || beat1E * 20 >= beat2E || beat3E * 10 >= beat2E) {
    failGate(4, "CLASS-16 regression: 16-step customBeatGrid failed to map Snare step 4 onto Beat 2 (pulse 2): b1=" + beat1E + ", b2=" + beat2E + ", b3=" + beat3E);
  }

  // Sweep all 15 Rosetta opcodes + T0..T3 terminal cadences in lyricTokens
  const all15Ops = [];
  for (let op = 1; op <= 15; op++) {
    const rm = M.ROSETTA_15[op];
    all15Ops.push({ op: op, sym: rm.sym, kind: rm.kind, gen: rm.gen, ratio: rm.ratio });
  }
  const cadTerminals = [
    { op: 4, kind: "verb", gen: [4, 3],   ratio: [4, 3] },
    { op: 3, kind: "verb", gen: [17, 12], ratio: [17, 12] },
    { op: 7, kind: "verb", gen: [15, 8],  ratio: [15, 8] },
    { op: 1, kind: "verb", gen: [2, 1],   ratio: [2, 1] }
  ];
  const lyrPlan = S.compileOrbitalSongPlan({
    songIds: ["grunge_seattle_anthem"],
    genreCode29: gCode,
    durationSec: 30,
    lyricTokens: all15Ops.concat(cadTerminals)
  });
  let nonTonicVerbs = 0;
  for (let e = 0; e < lyrPlan.events.length; e++) {
    const ev = lyrPlan.events[e];
    if (ev.kind === "riff_note" && ev.role === "lyric_verb") {
      if ((ev.ratio[0] !== 1 || ev.ratio[1] !== 1) || (ev.octaveMul && ev.octaveMul > 1)) {
        nonTonicVerbs++;
      }
    }
  }
  if (nonTonicVerbs === 0) {
    failGate(4, "LEVER (op 13) & T0..T3 lyric cadence tokens collapsed to 1:1");
  }

  // Cross-check .mid vs .wav Chord-Tone Gravity pitch parity at tonicHz = 147
  const tonicHz = 147;
  const tonicT = tonicHz * 10;
  const midiSpec = Midi.fromSongPlan(lyrPlan, tonicHz, { chords: false, bass: false, drum: false, lead: true });
  const riffEvents = lyrPlan.events.filter(function (ev) { return ev.kind === "riff_note"; });
  let midiIdx = 0;
  for (let r = 0; r < riffEvents.length; r++) {
    const ev = riffEvents[r];
    const chR = ev.chordStage || { rootNum: 1, rootDen: 1 };
    const usePar = Boolean(ev.palm);
    const folded = M.resolveMelodicRatioWithGravity(ev.ratio, chR, Math.trunc(ev.relPulse || 0), ev.durPulses || 1, usePar);
    let expFreq = Math.trunc((tonicT * folded[0]) / folded[1]) * (ev.octaveMul || 1);
    if (!ev.palm && expFreq < tonicT) expFreq *= 2;
    while (expFreq > tonicT * 4) expFreq = Math.trunc(expFreq / 2);
    const gotNote = midiSpec.notes[midiIdx];
    if (!gotNote || gotNote.freqTenths !== expFreq) {
      failGate(4, ".mid vs .wav Chord-Tone Gravity pitch mismatch at riff_note #" + r + " (" + (gotNote ? gotNote.freqTenths : -1) + " !== " + expFreq + ")");
    }
    const hRel = ev.harmonyRatio ? M.resolveHarmonyRatioWithGravity(folded, ev.harmonyRatio, chR) : null;
    midiIdx += hRel ? 2 : 1;
  }

  // CLASS-12 & CLASS-23 Sweep: Verify 0 16..138c symmetric semitone/micro-detune clashes across riff_notes AND voice-led let-ring arps, 0 <140c internal chord clusters & 0 quarter-tone roots across all genres
  const ArrGate = DFull.bricks["dqf.guitar_arranger"].ops;
  const ProgGate = DFull.bricks["dqf.chord_progression"].ops;
  for (let gi = 0; gi < G.GENRE_LIBRARY_9.length; gi++) {
    const gItem = G.GENRE_LIBRARY_9[gi];
    const gc29 = G.encodeCartridge29(gItem);
    const gp = S.compileOrbitalSongPlan({ songIds: ["grunge_seattle_anthem"], genreId: gItem.id, genreCode29: gc29, durationSec: 30 });
    let prevGateVoices = null;
    for (let ge = 0; ge < gp.events.length; ge++) {
      const ev = gp.events[ge];
      if (ev.kind === "chord_pad" && ev.chordStage) {
        const rk = ev.chordStage.rootNum + ":" + ev.chordStage.rootDen;
        if (rk === "11:8" || rk === "13:8" || rk === "12:7" || rk === "10:7") {
          failGate(4, "CLASS-12 quarter-tone chord root leak (" + rk + ") in genre " + gItem.id);
        }
        const ivs = ev.chordStage.intervals || [];
        const ccs = [];
        for (let vi = 0; vi < ivs.length; vi++) {
          const cf = M.foldOctaveRatio(ev.chordStage.rootNum * ivs[vi][0], ev.chordStage.rootDen * ivs[vi][1]);
          ccs.push(M.centsTenthsFromRatio(cf[0], cf[1]));
        }
        for (let a = 0; a < ccs.length; a++) {
          for (let b = a + 1; b < ccs.length; b++) {
            const d = Math.min(Math.abs(ccs[a] - ccs[b]), 12000 - Math.abs(ccs[a] - ccs[b]));
            if (d >= 160 && d <= 1400) {
              failGate(4, "CLASS-12 internal chord semitone/tritone cluster (" + d + " tenths) in " + gItem.id + " chord " + ev.chordStage.label);
            }
          }
        }
        // CLASS-23 Let-Ring Arpeggio Voice-Led Consonance & Cross-Chord Trim Audit at 139 Hz
        const vlG = ProgGate.buildVoiceLedChordTenths(ev.chordStage, 139, prevGateVoices);
        prevGateVoices = vlG.voiceTenths;
        const arpG = ArrGate.buildLetRingArpEvents({
          vlPad: vlG, durPulses: ev.durPulses, pulseMs: gp.pulseMs, padTailMs: 120,
          tonicTenths: 1390, verseArpMode: gp.verseArpMode || 0, genreId: gp.genreId,
          usePedalDrone: gItem.voicingMode === 6, timeSig: gp.timeSig, barIn8: ev.barIn8 || 0,
          bpm: gp.bpm, chordChangesNextBar: Boolean(ev.chordChangesNextBar),
          generatorSeedU32: gp.generatorSeedU32 || 0
        });
        const chordRefG = [vlG.bassTenths].concat(vlG.voiceTenths);
        for (let ai = 0; ai < arpG.length; ai++) {
          const ac = M.centsTenthsFromRatio(arpG[ai].freqTenths, 1390);
          for (let cri = 0; cri < chordRefG.length; cri++) {
            const rc = M.centsTenthsFromRatio(chordRefG[cri], 1390);
            const da = Math.min(Math.abs(ac - rc), 12000 - Math.abs(ac - rc));
            if (da >= 160 && da <= 1380) {
              failGate(4, "CLASS-23 let-ring arp clash (" + da + " tenths, " + arpG[ai].freqTenths + " vs " + chordRefG[cri] + ") in " + gItem.id + " over " + ev.chordStage.label);
            }
          }
          if (ev.chordChangesNextBar && !arpG[ai].damped && (arpG[ai].relPulse * gp.pulseMs + arpG[ai].durMs) > ev.durPulses * gp.pulseMs) {
            failGate(4, "CLASS-23 let-ring arp cross-chord bleed in " + gItem.id);
          }
        }
      } else if (ev.kind === "riff_note" && ev.chordStage) {
        const ch = ev.chordStage;
        const ivs = ch.intervals || [[1, 1], [5, 4], [3, 2]];
        const fr = M.resolveMelodicRatioWithGravity(ev.ratio, ch, ev.relPulse || 0, ev.durPulses || 1, Boolean(ev.palm));
        const lc = M.centsTenthsFromRatio(fr[0], fr[1]);
        const hRel = ev.harmonyRatio ? M.resolveHarmonyRatioWithGravity(fr, ev.harmonyRatio, ch) : null;
        const hc = hRel ? M.centsTenthsFromRatio(fr[0] * hRel[0], fr[1] * hRel[1]) : -1;
        for (let vi = 0; vi < ivs.length; vi++) {
          const cf = M.foldOctaveRatio(ch.rootNum * ivs[vi][0], ch.rootDen * ivs[vi][1]);
          const cc = M.centsTenthsFromRatio(cf[0], cf[1]);
          const dl = Math.min(Math.abs(lc - cc), 12000 - Math.abs(lc - cc));
          if (dl >= 160 && dl <= 1380) {
            failGate(4, "CLASS-12/23 simultaneous 16..138c semitone/micro-detune rub (" + dl + " tenths) in " + gItem.id + " over " + ch.label);
          }
          if (hc >= 0) {
            const dh = Math.min(Math.abs(hc - cc), 12000 - Math.abs(hc - cc));
            if (dh >= 160 && dh <= 1380) {
              failGate(4, "CLASS-12 dual-lead harmony clash (" + dh + " tenths) in " + gItem.id + " over " + ch.label);
            }
          }
        }
      }
    }
  }

  // Gate 4E: dqf.gravity_cartridge (GX1) 8-Preset CLASS-12 Zero-Clash + 4-Mode DQF Transition DSP Peak Sweep
  const Grav = DFull.bricks["dqf.gravity_cartridge"].ops;
  for (let gpIdx = 0; gpIdx < Grav.GRAVITY_PRESETS_8.length; gpIdx++) {
    const gPre = Grav.GRAVITY_PRESETS_8[gpIdx];
    const gxCode = Grav.encodeGravity16(gPre.spec);
    const gxPlan = S.compileOrbitalSongPlan({
      songIds: ["grunge_seattle_anthem"],
      genreId: "pumpkins_dream",
      genreCode29: G.encodeCartridge29(G.getGenreById("pumpkins_dream")),
      gravityCode16: gxCode,
      durationSec: 15,
      bpmOverride: 132
    });
    let gxSum = 0;
    for (let mb = 0; mb < gxPlan.mvtBoundaries.length; mb++) {
      gxSum += (gxPlan.mvtBoundaries[mb].endPulse - gxPlan.mvtBoundaries[mb].startPulse);
    }
    if (gxSum !== gxPlan.targetPulses || /[A-Za-z]/.test(gxPlan.z12Packet)) {
      failGate(4, "GX1 gravity preset " + gPre.id + " broke L01 pulse conservation or ZLQ-12 zero-letter invariant");
    }
    for (let ge = 0; ge < gxPlan.events.length; ge++) {
      const ev = gxPlan.events[ge];
      if (ev.kind === "riff_note" && ev.chordStage) {
        const ch = ev.chordStage;
        const ivs = ch.intervals || [[1, 1], [5, 4], [3, 2]];
        const fr = M.resolveMelodicRatioWithGravity(ev.ratio, ch, ev.relPulse || 0, ev.durPulses || 1, Boolean(ev.palm));
        const lc = M.centsTenthsFromRatio(fr[0], fr[1]);
        for (let vi = 0; vi < ivs.length; vi++) {
          const cf = M.foldOctaveRatio(ch.rootNum * ivs[vi][0], ch.rootDen * ivs[vi][1]);
          const cc = M.centsTenthsFromRatio(cf[0], cf[1]);
          const dl = Math.min(Math.abs(lc - cc), 12000 - Math.abs(lc - cc));
          if (dl >= 160 && dl <= 1380) {
            failGate(4, "CLASS-12/23 rub under GX1 preset " + gPre.id + " (" + dl + " tenths)");
          }
        }
      }
    }
    if (gpIdx < 4) {
      // Exercise all 4 transitionMode DSP paths (0: Stop-Time, 1: Psi_d Rev Swell, 2: AMMANN 3:2 Stabs, 3: L01 Accel Slide)
      // 10s @ 240 BPM = 80 pulses (10 whole 8-pulse bars across Intro -> Verse -> Chorus -> Outro transitions)
      const trCode = Grav.encodeGravity16({ wellA: 2, pullA: 2, wellB: 1, pullB: 3, topology: 3, balance: 0, transitionMode: gpIdx });
      const trPlan = S.compileOrbitalSongPlan({
        songIds: ["grunge_seattle_anthem"],
        genreCode29: gCode,
        gravityCode16: trCode,
        durationSec: 10,
        bpmOverride: 240
      });
      const trAudio = S.renderSongPlanInt24(trPlan, { tonicHz: 147, gainBps: 7800, gravityCode16: trCode });
      assertStereoMasteringHealth(trAudio, 7800, "transitionMode(" + gpIdx + ")");
    }
  }

  // Gate 4F: Tab 3 L02 L_rad Contraction & Iso-L_rad Dual-Preimage Counter-Groove Conservation, .mid Parity & Mastering QA
  const l02GrooveModes = ["l02_hybrid", "iso_lrad_counter", "l02_raw_walk"];
  for (let gm = 0; gm < l02GrooveModes.length; gm++) {
    const gMode = l02GrooveModes[gm];
    const grPlan = S.compileOrbitalSongPlan({
      songIds: ["grunge_seattle_anthem"],
      genreCode29: gCode,
      riffSeed: [24, 17],
      grooveMode: gMode,
      durationSec: 10,
      bpmOverride: 240
    });
    let grSum = 0;
    for (let mb = 0; mb < grPlan.mvtBoundaries.length; mb++) {
      grSum += (grPlan.mvtBoundaries[mb].endPulse - grPlan.mvtBoundaries[mb].startPulse);
    }
    if (grSum !== grPlan.targetPulses || /[A-Za-z]/.test(grPlan.z12Packet)) {
      failGate(4, "L02 grooveMode=" + gMode + " violated pulse conservation or ZLQ-12 zero-letter rule");
    }
    for (let ge = 0; ge < grPlan.events.length; ge++) {
      const ev = grPlan.events[ge];
      if (ev.kind === "riff_note" && ev.chordStage) {
        const ch = ev.chordStage;
        const ivs = ch.intervals || [[1, 1], [5, 4], [3, 2]];
        const fr = M.resolveMelodicRatioWithGravity(ev.ratio, ch, ev.relPulse || 0, ev.durPulses || 1, Boolean(ev.palm));
        const lc = M.centsTenthsFromRatio(fr[0], fr[1]);
        for (let vi = 0; vi < ivs.length; vi++) {
          const cf = M.foldOctaveRatio(ch.rootNum * ivs[vi][0], ch.rootDen * ivs[vi][1]);
          const cc = M.centsTenthsFromRatio(cf[0], cf[1]);
          const dl = Math.min(Math.abs(lc - cc), 12000 - Math.abs(lc - cc));
          if (dl >= 160 && dl <= 890) {
            failGate(4, "CLASS-12 rub in L02 grooveMode=" + gMode + " (" + dl + " tenths)");
          }
        }
      }
    }
    const grAudio = S.renderSongPlanInt24(grPlan, { tonicHz: 147, gainBps: 7800 });
    assertStereoMasteringHealth(grAudio, 7800, "grooveMode(" + gMode + ")");
  }

  // Gate 4G: dqf.song_producer (PX1) 6-Preset Staged Pipeline, Psi_d StepRev Anchors & Pre-Release S20 4142 bps QA Sweep
  const Prod = DFull.bricks["dqf.song_producer"].ops;
  for (let pp = 0; pp < Prod.PRODUCER_PRESETS_6.length; pp++) {
    const pPre = Prod.PRODUCER_PRESETS_6[pp];
    const pxCode = Prod.encodeProducer12(pPre.spec);
    const pPlan = S.compileOrbitalSongPlan({
      songIds: ["grunge_seattle_anthem"],
      genreCode29: gCode,
      riffSeed: [24, 17],
      grooveMode: "l02_hybrid",
      producerCode12: pxCode,
      durationSec: 30,
      bpmOverride: 124
    });
    assertPureIntegerTree(pPlan.producerQa, "producerQa(" + pPre.id + ")");
    if (pPre.spec.passCount >= 2 && (pPlan.producerQa.reverseAnchors < 1 || pPlan.producerQa.passes !== 3)) {
      failGate(4, "PX1 3-pass producer preset " + pPre.id + " failed to emit Psi_d reverseAnchors");
    }
    if (pPre.spec.passCount === 0 && pPlan.producerQa.passes !== 1) {
      failGate(4, "PX1 raw_1pass_bypass did not report passes===1");
    }
    let pSum = 0;
    for (let mb = 0; mb < pPlan.mvtBoundaries.length; mb++) {
      pSum += (pPlan.mvtBoundaries[mb].endPulse - pPlan.mvtBoundaries[mb].startPulse);
    }
    if (pSum !== pPlan.targetPulses || /[A-Za-z]/.test(pPlan.z12Packet)) {
      failGate(4, "PX1 producer preset " + pPre.id + " broke L01 pulse conservation or ZLQ-12 zero-letter rule");
    }
  }

  // Gate 4I: dqf.guitar_arranger (AX1) Let-Ring Verse Arpeggio .wav/.mid Parity & Fill Modes 4..7 Mastering Sweep
  const Arr = DFull.bricks["dqf.guitar_arranger"].ops;
  assertPureIntegerTree(Arr.decodeAx12(20609), "guitar_arranger.decodeAx12");
  const arpPlan = S.compileOrbitalSongPlan({
    songIds: ["grunge_seattle_anthem"],
    genreCode29: gCode,
    verseArpMode: 1,
    phraseArc8Mode: 0,
    fillEngineMode: -1,
    durationSec: 15,
    bpmOverride: 118
  });
  const midiArp = Midi.fromSongPlan(arpPlan, 147, { rigMode: "genre_native", verseArpMode: 1 });
  const midiBlk = Midi.fromSongPlan(arpPlan, 147, { rigMode: "genre_native", verseArpMode: 7 });
  assertPureIntegerTree(midiArp, "midi_ji.fromSongPlan(letRingArp)");
  if (midiArp.notes.length <= midiBlk.notes.length) {
    failGate(4, "Let-ring verse arpeggio did not expand .mid picked chord notes vs block pad (" + midiArp.notes.length + " <= " + midiBlk.notes.length + ")");
  }
  for (let fm = 4; fm <= 7; fm++) {
    const fPlan = S.compileOrbitalSongPlan({
      songIds: ["grunge_seattle_anthem"],
      genreCode29: gCode,
      verseArpMode: (fm === 5 ? 2 : 1),
      phraseArc8Mode: 0,
      fillEngineMode: fm,
      durationSec: 15,
      bpmOverride: 124
    });
    const fAudio = S.renderSongPlanInt24(fPlan, { tonicHz: 147, gainBps: 7800, pedalDrone: (fm === 5) });
    assertStereoMasteringHealth(fAudio, 7800, "guitarArranger_fillMode(" + fm + ")");
  }

  // Gate 4J: dqf.gravity_baseline (BX1), dqf.part_generators & dqf.interest_scanner Double-Kick Triplet + Chorus Shimmer Sweep
  const Bx = DFull.bricks["dqf.gravity_baseline"].ops;
  const bxTripCode = Bx.encodeBx12({ doubleKickMode: 3, chorusCymbalEnergy: 2, partFreedomLevel: 2, interestFloorMode: 3, generatorMask3: 7 });
  const tripPlan = S.compileOrbitalSongPlan({
    songIds: ["grunge_seattle_anthem"],
    genreCode29: gCode,
    baselineCode12: bxTripCode,
    durationSec: 15,
    bpmOverride: 124
  });
  assertPureIntegerTree(tripPlan.interestReport, "interestReport(BX1_triplets)");
  if (!tripPlan.interestReport || tripPlan.interestReport.doubleKickTripletBars < 1 || tripPlan.interestReport.chorusCymbalBoosts < 1) {
    failGate(4, "BX1 double-kick triplet / chorus cymbal baseline did not schedule triplet kick bars & chorus boosts");
  }
  const tripAudio = S.renderSongPlanInt24(tripPlan, { tonicHz: 147, gainBps: 7800 });
  assertStereoMasteringHealth(tripAudio, 7800, "doubleKickTriplets_BX1");

  // Gate 4K: dqf.style_harvester Exclusion-Fence Peeler, SX1 .code Parity (CLASS-17) & Distinct Verse/Chorus CX1 Compilation
  const StyleH = DFull.bricks["dqf.style_harvester"].ops;
  if (StyleH.decodeSx16(311808).code !== 311808) {
    failGate(4, "CLASS-17 regression: dqf.style_harvester.ops.decodeSx16 omitted .code echo");
  }
  const peeledGateRig = StyleH.peelChordOrTabText("Drop-D | 118 BPM | 4/4\nVerse: Dm - Bb - Gm - Dm\nChorus: Bb - F - C - Dm");
  assertPureIntegerTree(peeledGateRig, "style_harvester.peelChordOrTabText");
  if (peeledGateRig.verseCx1 < 0 || peeledGateRig.chorusCx1 < 0 || peeledGateRig.verseCx1 === peeledGateRig.chorusCx1) {
    failGate(4, "dqf.style_harvester failed to separate distinct Verse vs Chorus CX1 progressions");
  }
  const dualCxPlan = S.compileOrbitalSongPlan({
    songIds: ["grunge_seattle_anthem"],
    genreCode29: peeledGateRig.genre29,
    songForm: "quiet_loud",
    verseProgCode16: peeledGateRig.verseCx1,
    customProgCode16: peeledGateRig.chorusCx1,
    durationSec: 30,
    bpmOverride: 118
  });
  let sawVerseCx = false, sawChorusCx = false;
  for (let spi = 0; spi < dualCxPlan.sectionProgressions.length; spi++) {
    const sp = dualCxPlan.sectionProgressions[spi];
    if (!sp.loud && sp.kind === "verse1" && sp.summary.indexOf("i →") === 0) sawVerseCx = true;
    if (sp.loud && sp.kind === "chorus1" && sp.summary.indexOf("bVI →") === 0) sawChorusCx = true;
  }
  if (!sawVerseCx || !sawChorusCx) {
    failGate(4, "compileOrbitalSongPlan failed to apply distinct verseProgCode16 vs customProgCode16 across Verse/Chorus");
  }

  // Gate 4L: CLASS-19 Per-Brick Isolated Minimal-Worker Closure & Seam Audit (Deduplicated by Minimal-Worker DAG Signature)
  const mwSandboxCache = Object.create(null);
  for (let mwi = 0; mwi < brickIds.length; mwi++) {
    const mwBid = brickIds[mwi];
    const mwSrc = DFull.buildMinimalWorkerSource([mwBid]);
    let mwOk = false;
    let mwErr = "";
    try {
      let isoRoot = mwSandboxCache[mwSrc];
      if (!isoRoot) {
        isoRoot = Object.create(null);
        isoRoot.globalThis = isoRoot;
        isoRoot.self = isoRoot;
        isoRoot.console = console;
        isoRoot.Uint8Array = Uint8Array;
        isoRoot.Uint16Array = Uint16Array;
        isoRoot.Uint32Array = Uint32Array;
        isoRoot.Int8Array = Int8Array;
        isoRoot.Int16Array = Int16Array;
        isoRoot.Int32Array = Int32Array;
        isoRoot.ArrayBuffer = ArrayBuffer;
        isoRoot.DataView = DataView;
        isoRoot.WebAssembly = typeof WebAssembly !== "undefined" ? WebAssembly : undefined;
        isoRoot.TextEncoder = typeof TextEncoder !== "undefined" ? TextEncoder : undefined;
        isoRoot.TextDecoder = typeof TextDecoder !== "undefined" ? TextDecoder : undefined;
        const mwFn = new Function("globalThis", "self", "window", "document", "module", "exports", mwSrc);
        mwFn(isoRoot, isoRoot, undefined, undefined, undefined, undefined);
        mwSandboxCache[mwSrc] = isoRoot;
      }
      mwOk = Boolean(isoRoot.DQF && isoRoot.DQF.verifyBrick(mwBid) === true);
    } catch (err) {
      mwErr = String(err && err.message ? err.message : err);
    }
    if (!mwOk) {
      failGate(4, "CLASS-19 isolated buildMinimalWorkerSource([" + mwBid + "]) verifyBrick failed" + (mwErr ? (": " + mwErr) : ""));
    }
  }

  // Gate 4M: Cross-Skin PCM & Wire Determinism Lock (9 Skins x 828 Coordinates)
  const SkinOps = DFull.bricks["dqf.domain_skin"].ops;
  const WireOps = DFull.bricks["dqf.wire_ecc"].ops;
  const SfxOps = DFull.bricks["dqf.sfx_cartridge"].ops;
  const PcmOps = DFull.bricks["host.pcm_int24"].ops;
  if (SkinOps.SKIN_ORDER.length !== 9) {
    failGate(4, "Expected 9 domain skins (including music & layout), got " + SkinOps.SKIN_ORDER.length);
  }
  const refSfx = SfxOps.renderCueInt24({ cueId: "wire_heal", tonicIdx: 3, gainIdx: 5 });
  const refPcmFp = PcmOps.fingerprintPcm(refSfx.pcmL, refSfx.pcmR);
  const refWirePkt = WireOps.encodeTextToRosetta("Validate incoming API payloads before writing records to storage.", "kinematic_text");
  const seenInterps = Object.create(null);
  for (let ski = 0; ski < SkinOps.SKIN_ORDER.length; ski++) {
    const skId = SkinOps.SKIN_ORDER[ski];
    const interpTxt = SkinOps.interpolate("Clamps {{preload_4142}} across {{op:9:1}} into {{op:10:0}}.", skId);
    if (!interpTxt || interpTxt.indexOf("{{") >= 0) {
      failGate(4, "Unresolved {{token}} in domain_skin.interpolate for skin=" + skId);
    }
    seenInterps[interpTxt] = 1;
    const skGloss = refWirePkt.formatInSkin(skId);
    if (!skGloss || typeof skGloss !== "string") {
      failGate(4, "Empty formatInSkin gloss for skin=" + skId);
    }
    const curSfx = SfxOps.renderCueInt24({ cueId: "wire_heal", tonicIdx: 3, gainIdx: 5 });
    const curFp = PcmOps.fingerprintPcm(curSfx.pcmL, curSfx.pcmR);
    if (curFp.tag16 !== refPcmFp.tag16 || curFp.peak !== refPcmFp.peak) {
      failGate(4, "Cross-skin PCM fingerprint drift on skin=" + skId);
    }
  }
  if (Object.keys(seenInterps).length < 7) {
    failGate(4, "domain_skin.interpolate collapsed distinct discipline vocabularies");
  }

  // Gate 4N: Headless Declarative uiSpec + ui.lens mountCartridgeSlot Hot-Swap, Undo (stepRev) & URL-Hash Rig Seal
  const headSlot = DFull.ui.mountCartridgeSlot({
    slotId: "gate_slot",
    socketKind: "music_shaper",
    defaultBrickId: "dqf.guitar_arranger",
    basePin: 70
  });
  const initSlotHex = headSlot.getPatchHex();
  if (initSlotHex.indexOf("AX1") !== 0) {
    failGate(4, "Expected AX1 default patch hex in mountCartridgeSlot, got " + initSlotHex);
  }
  const modSlotHex = headSlot.setField("verseArpMode", 2);
  if (modSlotHex === initSlotHex || modSlotHex.indexOf("AX1") !== 0) {
    failGate(4, "mountCartridgeSlot.setField did not update AX1 patch hex");
  }
  headSlot.setBrick("dqf.gravity_baseline");
  const bxSlotHex = headSlot.getPatchHex();
  if (bxSlotHex.indexOf("BX1") !== 0) {
    failGate(4, "mountCartridgeSlot.setBrick('dqf.gravity_baseline') did not emit BX1 patch hex: " + bxSlotHex);
  }
  const undo1Hex = headSlot.undo();
  const undo0Hex = headSlot.undo();
  if (undo1Hex !== modSlotHex || undo0Hex !== initSlotHex) {
    failGate(4, "mountCartridgeSlot ui.lens stepRev undo mismatch (" + undo1Hex + " / " + undo0Hex + ")");
  }
  const stOps = DFull.bricks["host.storage"].ops;
  const hSealed = stOps.writeUrlHash({ skin: "ece", slots: [modSlotHex] }, "dqf");
  const hUnpacked = stOps.readUrlHash("dqf", hSealed.hash);
  if (!hUnpacked.found || !hUnpacked.value || hUnpacked.value.slots[0] !== modSlotHex) {
    failGate(4, "host.storage writeUrlHash/readUrlHash round-trip failed");
  }
  const srcGateSlot = DFull.ui.mountCartridgeSlot({
    slotId: "gate_pcm_source",
    socketKind: "pcm_source_int24",
    defaultBrickId: "dqf.fourier_synth",
    basePin: 140
  });
  if (srcGateSlot.getPatchHex() !== "FS101008D03") {
    failGate(4, "pcm_source_int24 FS1 slot did not boot at Ideal-Ideal FS101008D03 datum: " + srcGateSlot.getPatchHex());
  }
  if (srcGateSlot.setBrick("dqf.ref_amp") !== "dqf.fourier_synth") {
    failGate(4, "pcm_source_int24 failed to block pcm_insert_int24 modifier brick dqf.ref_amp");
  }
  srcGateSlot.setBrick("dqf.rosetta_synth");
  const rsGateHex = srcGateSlot.getPatchHex();
  if (rsGateHex.indexOf("RS1") !== 0 || srcGateSlot.undo() !== "FS101008D03" || srcGateSlot.redo() !== rsGateHex) {
    failGate(4, "pcm_source_int24 RS1 hot-swap undo/redo mismatch");
  }
  srcGateSlot.unmount();

  const gateTestWave = new Int32Array(4096);
  for (let gwi = 0; gwi < 4096; gwi++) {
    gateTestWave[gwi] = DFull.ui.sin256(gwi & 255) * 1200 + DFull.ui.sin256((gwi * 2) & 255) * 600;
  }
  const gateScope = DFull.ui.mountWaveMicroscope({ defaultZoom: 2, enableKeys: false, sampleRate: 48000 });
  const gateCyc = gateScope.render(gateTestWave, null, { hintFreqTenths: 1875 });
  if (!gateCyc || gateCyc.periodSamples < 250 || gateCyc.periodSamples > 262 || gateCyc.h2ToH1Permil < 420) {
    failGate(4, "DQF.ui.mountWaveMicroscope 32-harmonic single-cycle analysis failed");
  }
  gateScope.unbind();

  const gateTransport = DFull.ui.mountTransportStrip({
    sampleRate: 48000,
    getBuffer: function () { return { pcmL: gateTestWave, pcmR: gateTestWave, fileSlug: "gate" }; }
  });
  gateTransport.toggleLoop();
  gateTransport.notifyHotSplice();
  gateTransport.pumpLoopSlabs();
  if (gateTransport.getState().loopActive !== 1 || gateTransport.getState().slabsPushed < 2) {
    failGate(4, "DQF.ui.mountTransportStrip CLASS-36 hot-splice loop pump failed");
  }
  gateTransport.stop();
  gateTransport.unbind();
  const prev4Out = S.render4BarPreviewInt24(
    { genreCode29: peeledGateRig.genre29, riffSeed: [7, 5], bpmOverride: 480 },
    { tonicHz: 147, gainBps: 7800 }
  );
  assertPureIntegerTree(prev4Out, "orbital_song.render4BarPreviewInt24");
  if (!prev4Out.pcmL || prev4Out.peak <= 0 || prev4Out.peak > 8388607) {
    failGate(4, "orbital_song.render4BarPreviewInt24 peak out of int24 bounds");
  }

  // Gate 4O: High-Gain Distorted Palm-Chug Build Escalation, Sub-Bass Consonance Guard & 6-Archetype Band Outro Diversity
  const palmLo = M.renderVoicesInt24([1470, 2205], 120, "palm", 8500, 0, { velQ10: 760 });
  const palmHi = M.renderVoicesInt24([1470, 2205], 120, "palm", 8500, 0, { velQ10: 1024 });
  let sumLoAbs = 0, sumHiAbs = 0;
  for (let pi = 0; pi < palmLo.pcmL.length; pi++) {
    sumLoAbs += Math.abs(palmLo.pcmL[pi]);
    sumHiAbs += Math.abs(palmHi.pcmL[pi]);
  }
  if (palmLo.peak <= 0 || palmHi.peak > 8388607 || sumHiAbs <= sumLoAbs) {
    failGate(4, "Distorted palm-chug build velocity escalation failed (sumHiAbs=" + sumHiAbs + " <= sumLoAbs=" + sumLoAbs + ")");
  }
  const minGuardCh = { rootNum: 1, rootDen: 1, minor: true, intervals: [[1, 1], [6, 5], [3, 2]] };
  if (S.guardBassPitchTenths(918, 735, minGuardCh) === 918 || S.guardBassPitchTenths(1176, 735, minGuardCh) === 1176) {
    failGate(4, "guardBassPitchTenths failed to block 5:4-under-minor or 8:5-vs-3:2 sub-bass dissonance");
  }
  const seenGateOutros = Object.create(null);
  let uniqGateOutros = 0;
  for (let goi = 1; goi <= 24; goi++) {
    const gSeed = ((2654435769 * goi) ^ (goi * 40503)) >>> 0;
    const oPlan = S.compileOrbitalSongPlan({
      songIds: ["grunge_seattle_anthem"],
      songForm: (goi & 1) === 0 ? "postgrunge_hook" : "nu_hybrid_drop",
      genreCode29: gCode,
      durationSec: 30,
      bpmOverride: 120,
      riffSeed: [7 + (goi % 7), 5],
      generatorSeedU32: gSeed
    });
    if (oPlan.outroArchetype && !seenGateOutros[oPlan.outroArchetype]) {
      seenGateOutros[oPlan.outroArchetype] = 1;
      uniqGateOutros++;
    }
  }
  if (uniqGateOutros < 4) {
    failGate(4, "Band outro engine collapsed below 4 distinct outroArchetype endings (" + uniqGateOutros + ")");
  }

  // Gate 4P: Detached-ZInt 53-Bit L12 cmpZ2 Band Check, DadaGP Token Peeler, 64-Op Wire Sync & 4-Bit Solver Observability Mask
  const isoS20Src = DFull.buildMinimalWorkerSource(["dqf.s20_damper"]);
  const isoS20Root = Object.create(null);
  isoS20Root.globalThis = isoS20Root;
  isoS20Root.self = isoS20Root;
  isoS20Root.Int32Array = Int32Array;
  isoS20Root.Uint8Array = Uint8Array;
  const isoS20Fn = new Function("globalThis", "self", "window", "document", isoS20Src);
  isoS20Fn(isoS20Root, isoS20Root, undefined, undefined);
  const isoL12B0 = isoS20Root.DQF.bricks["dqf.s20_damper"].ops.evaluateL12Band(20000000, 14000000);
  const isoL12B1 = isoS20Root.DQF.bricks["dqf.s20_damper"].ops.evaluateL12Band(20000000, 10000000);
  const isoL12B2 = isoS20Root.DQF.bricks["dqf.s20_damper"].ops.evaluateL12Band(20000000, 8800000);
  const zintL12B1 = DFull.bricks["dqf.s20_damper"].ops.evaluateL12Band(20000000, 10000000);
  if (!isoL12B0 || isoL12B0.band !== 0 || !isoL12B1 || isoL12B1.band !== 1 || !isoL12B2 || isoL12B2.band !== 2 || isoL12B1.band !== zintL12B1.band) {
    failGate(4, "Detached-ZInt evaluateL12Band above 13,421,772 mismatched ZInt ground truth");
  }
  const StyleOps = DFull.bricks["dqf.style_harvester"].ops;
  const gpRig = StyleOps.peelDadaGpTokens("artist:FencedName tempo:126 new_measure distorted0:note:s5:f0 nfx:palm_mute wait:480 clean0:note:s6:f0 wait:480 clean0:note:s4:f2 wait:480 clean0:note:s2:f3 wait:480");
  if (!gpRig || gpRig.bpm !== 126 || gpRig.peelTelemetry.ascPickSteps < 2 || JSON.stringify(gpRig).indexOf("FencedName") >= 0) {
    failGate(4, "peelDadaGpTokens failed CLASS-15 ascending string inversion or Exclusion Fence check");
  }
  const SolverOps = DFull.bricks["dqf.problem_solver"].ops;
  const slvObs = SolverOps.solve("Checkout latency spikes hard during noon traffic bursts.", { skin: "cs" });
  const slvRat = SolverOps.solve(SolverOps.pinsFromRatios({ demand: 400, capacity: 220, lockShareBps: 7000, exhaustCap: 80, bidirectional: 1 }), { skin: "ece" });
  if (!slvObs.observabilityProbe || slvObs.pinObservedMask === 15 || slvRat.pinObservedMask !== 15) {
    failGate(4, "dqf.problem_solver 4-bit pinObservedMask / pinsFromRatios validation failed");
  }

  const g4Ms = Date.now() - tG40;
  return { brickCount: brickIds.length, verifiedBrickDigests: verifiedBrickDigests, g3Ms: g3Ms, g4Ms: g4Ms };
}

// ============================================================================
// GATE 5: Compiled web/*.html Artifact & Chiral16 Bundle Boot Audit
// ============================================================================
function makeMinimalDomSandbox(jsonScriptsById) {
  function makeStubEl(tag, id) {
    const el = {
      tagName: String(tag || "DIV").toUpperCase(),
      id: id || "",
      value: "",
      textContent: "",
      innerHTML: "",
      checked: false,
      disabled: false,
      width: 640,
      height: 180,
      style: Object.create(null),
      dataset: Object.create(null),
      attributes: Object.create(null),
      children: [],
      parentNode: null,
      content: null,
      classList: {
        _set: Object.create(null),
        add: function (c) { this._set[c] = 1; },
        remove: function (c) { delete this._set[c]; },
        toggle: function (c, force) {
          const next = force !== undefined ? Boolean(force) : !this._set[c];
          if (next) this._set[c] = 1; else delete this._set[c];
          return next;
        },
        contains: function (c) { return Boolean(this._set[c]); }
      },
      setAttribute: function (k, v) { this.attributes[k] = String(v); },
      getAttribute: function (k) { return this.attributes[k] !== undefined ? this.attributes[k] : null; },
      removeAttribute: function (k) { delete this.attributes[k]; },
      appendChild: function (child) { if (child) child.parentNode = this; this.children.push(child); return child; },
      removeChild: function (child) { if (child) child.parentNode = null; return child; },
      cloneNode: function () { return makeStubEl(this.tagName, this.id); },
      addEventListener: function () {},
      removeEventListener: function () {},
      querySelector: function () { return null; },
      querySelectorAll: function () { return []; },
      closest: function () { return null; },
      focus: function () {},
      select: function () {},
      click: function () {},
      getBoundingClientRect: function () { return { left: 0, top: 0, right: 320, bottom: 36, width: 320, height: 36 }; },
      getContext: function () {
        return {
          fillStyle: "", strokeStyle: "", lineWidth: 1, font: "", textAlign: "left",
          fillRect: function () {}, strokeRect: function () {}, clearRect: function () {},
          beginPath: function () {}, moveTo: function () {}, lineTo: function () {},
          arc: function () {}, closePath: function () {}, stroke: function () {}, fill: function () {},
          fillText: function () {}, setLineDash: function () {}, save: function () {}, restore: function () {}
        };
      }
    };
    el.content = { cloneNode: function () { return makeStubEl("FRAGMENT", ""); } };
    return el;
  }

  const byId = Object.create(null);
  const jsonIds = Object.keys(jsonScriptsById);
  for (let i = 0; i < jsonIds.length; i++) {
    const id = jsonIds[i];
    const sEl = makeStubEl("SCRIPT", id);
    sEl.textContent = jsonScriptsById[id];
    byId[id] = sEl;
  }

  const doc = {
    head: makeStubEl("HEAD", ""),
    body: makeStubEl("BODY", ""),
    documentElement: { clientWidth: 1280, scrollWidth: 1280, clientHeight: 800 },
    createElement: function (tag) { return makeStubEl(tag, ""); },
    createElementNS: function (_ns, tag) { return makeStubEl(tag, ""); },
    createDocumentFragment: function () { return makeStubEl("FRAGMENT", ""); },
    getElementById: function (id) {
      if (!byId[id]) byId[id] = makeStubEl("DIV", id);
      return byId[id];
    },
    querySelector: function () { return makeStubEl("HEADER", ""); },
    querySelectorAll: function () { return []; },
    addEventListener: function () {},
    removeEventListener: function () {}
  };

  const sandbox = {
    console: console,
    document: doc,
    navigator: { clipboard: { writeText: function () { return Promise.resolve(); } } },
    location: { href: "file:///dqf_gate_test.html", hash: "", search: "" },
    localStorage: {
      _m: Object.create(null),
      getItem: function (k) { return this._m[k] !== undefined ? this._m[k] : null; },
      setItem: function (k, v) { this._m[k] = String(v); },
      removeItem: function (k) { delete this._m[k]; }
    },
    Uint8Array: Uint8Array,
    Uint16Array: Uint16Array,
    Uint32Array: Uint32Array,
    Int8Array: Int8Array,
    Int16Array: Int16Array,
    Int32Array: Int32Array,
    Float32Array: Float32Array,
    Float64Array: Float64Array,
    ArrayBuffer: ArrayBuffer,
    DataView: DataView,
    TextEncoder: typeof TextEncoder !== "undefined" ? TextEncoder : undefined,
    TextDecoder: typeof TextDecoder !== "undefined" ? TextDecoder : undefined,
    WebAssembly: typeof WebAssembly !== "undefined" ? WebAssembly : undefined,
    Math: Math,
    Number: Number,
    String: String,
    Boolean: Boolean,
    Array: Array,
    Object: Object,
    Set: Set,
    Map: Map,
    Date: Date,
    RegExp: RegExp,
    JSON: JSON,
    Promise: Promise,
    Error: Error,
    RangeError: RangeError,
    TypeError: TypeError,
    parseInt: parseInt,
    isNaN: isNaN,
    encodeURIComponent: encodeURIComponent,
    decodeURIComponent: decodeURIComponent,
    getComputedStyle: function () {
      return { display: "block", visibility: "visible", opacity: "1", position: "static", pointerEvents: "auto" };
    },
    requestAnimationFrame: function () { return 1; },
    cancelAnimationFrame: function () {},
    addEventListener: function () {},
    removeEventListener: function () {},
    setTimeout: function () { return 1; },
    clearTimeout: function () {},
    setInterval: function () { return 1; },
    clearInterval: function () {}
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  vm.createContext(sandbox);
  return sandbox;
}

function runGate5CompiledHtmlBootAudit(onlyTokOpt, verifiedBrickDigests) {
  const onlyTok = String(onlyTokOpt || "").trim().toLowerCase();
  const candidates = [
    path.join(REPO_ROOT, "web", "an01_z2_dsp_datapath.html"),
    path.join(REPO_ROOT, "web", "an02_z2_rollback_physics.html"),
    path.join(REPO_ROOT, "web", "an03_z2_special_form_primes.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_music_lab.html"),
    path.join(RESEARCH_ROOT, "web", "rosetta_solver.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_ui_playground.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_studio_v4.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_deck.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_chess.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_nourish_move.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_orbital_planner.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_kinematic_trainer.html")
  ];

  const cssCommentStrRe = /\x22(?:\\.|[^\x22\\])*\x22|\x27(?:\\.|[^\x27\\])*\x27|\/\*[\s\S]*?\*\//g;
  const floatRe = /(?<![A-Za-z0-9_$.])\d+\.\d+(?:[eE][+-]?\d+)?/;
  const extTagRe = /<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*[\x22\x27]([^\x22\x27]+)[\x22\x27][^>]*>/gi;
  const styleRe = /<style(?:\b[^>]*)>([\s\S]*?)<\/style>/gi;
  const scriptRe = /<script(\b[^>]*)>([\s\S]*?)<\/script>/gi;

  let auditedCount = 0;
  for (let i = 0; i < candidates.length; i++) {
    const fp = candidates[i];
    if (!fs.existsSync(fp)) continue;
    if (onlyTok && path.basename(fp).toLowerCase().indexOf(onlyTok) < 0) continue;
    auditedCount++;
    const base = path.basename(fp);
    const html = fs.readFileSync(fp, "utf8");

    // 0. Zero Extended_Pictographic emojis in outward IEEE Application Notes AN-01..AN-03 (CLASS-09)
    if (/^an0[123]_/i.test(base) && /\p{Extended_Pictographic}/u.test(html)) {
      failGate(5, "Extended_Pictographic emoji character leaked into IEEE Application Note " + base + " (CLASS-09)");
    }

    // 1. Zero third-party external <script src> or <link rel="stylesheet" href>; allow only local Chiral16-sealed ./packs/*.pack.js
    const localPackRe = /^(?:\.\/)?packs\/[A-Za-z0-9_.-]+\.pack\.js$/;
    let em;
    extTagRe.lastIndex = 0;
    while ((em = extTagRe.exec(html)) !== null) {
      const tag = em[0].toLowerCase();
      const url = em[1].trim();
      if (tag.indexOf("<link") === 0 && tag.indexOf("stylesheet") < 0) continue;
      if (url.indexOf("data:") === 0 || url.indexOf("#") === 0) continue;
      if (tag.indexOf("<script") === 0 && localPackRe.test(url)) {
        const relPack = url.indexOf("./") === 0 ? url.slice(2) : url;
        const packFp = path.join(path.dirname(fp), relPack);
        if (!fs.existsSync(packFp)) {
          failGate(5, "Missing local DQF Native Pack '" + url + "' referenced by " + base);
        }
        const packBody = fs.readFileSync(packFp, "utf8");
        if (packBody.indexOf("DQF.registerPack(") < 0) {
          failGate(5, "Unsealed local script '" + url + "' missing DQF.registerPack() in " + base);
        }
        continue;
      }
      failGate(5, "Third-party / external dependency '" + url + "' inside compiled " + base);
    }

    // 2. Zero float literals inside <style> blocks
    let sm;
    styleRe.lastIndex = 0;
    while ((sm = styleRe.exec(html)) !== null) {
      const cleanCss = sm[1].replace(cssCommentStrRe, " ");
      if (floatRe.test(cleanCss)) {
        failGate(5, "CSS float literal inside <style> block of " + base);
      }
    }

    // 3. Parse <script type="application/json"> & executable <script> blocks
    const jsonById = Object.create(null);
    const execScripts = [];
    let scm;
    scriptRe.lastIndex = 0;
    while ((scm = scriptRe.exec(html)) !== null) {
      const attrs = scm[1] || "";
      const body = scm[2] || "";
      if (/application\/json/i.test(attrs)) {
        try {
          JSON.parse(body);
        } catch (err) {
          failGate(5, "Invalid JSON script block in " + base + ": " + err.message);
        }
        const mId = attrs.match(/\bid\s*=\s*[\x22\x27]([^\x22\x27]+)[\x22\x27]/i);
        if (mId) jsonById[mId[1]] = body;
      } else if (/\btype\s*=\s*[\x22\x27](?!text\/javascript|application\/javascript|module)/i.test(attrs)) {
        continue;
      } else {
        let scriptText = body;
        const mSrc = attrs.match(/\bsrc\s*=\s*[\x22\x27]([^\x22\x27]+)[\x22\x27]/i);
        if (mSrc && mSrc[1]) {
          const srcUrl = mSrc[1].trim();
          const relPack = srcUrl.indexOf("./") === 0 ? srcUrl.slice(2) : srcUrl;
          const packFp = path.join(path.dirname(fp), relPack);
          scriptText = fs.readFileSync(packFp, "utf8");
        }
        const strippedJs = lexJsAndCheckRegexQuotes(scriptText, base);
        if (floatRe.test(strippedJs)) {
          failGate(5, "JS float literal inside executable <script> of " + base);
        }
        // CLASS-13: Compile every executable <script> via V8 parser (catches SyntaxError on standalone HTMLs in <15 ms)
        try {
          new vm.Script(scriptText, { filename: base + "#script" + execScripts.length });
        } catch (synErr) {
          failGate(5, "JS SyntaxError inside <script> of " + base + ": " + (synErr && synErr.message ? synErr.message : synErr));
        }
        execScripts.push(scriptText);
      }
    }

    // 4. Execute modular SISO cartridge HTMLs in stubbed DOM VM -> unpack Chiral16 bundles & run DQF.verifyAll()
    const isModularCartridge = (
      base === "dqf_music_lab.html" ||
      base === "rosetta_solver.html" ||
      base === "dqf_ui_playground.html" ||
      base === "dqf_deck.html"
    );
    if (isModularCartridge) {
      const sb = makeMinimalDomSandbox(jsonById);
      for (let s = 0; s < execScripts.length; s++) {
        try {
          vm.runInContext(execScripts[s], sb, { filename: base + "#script" + s });
        } catch (err) {
          failGate(5, "Boot/Chiral16 bundle exception in " + base + "#script" + s + ": " + (err && err.stack ? err.stack : err));
        }
        // After kernel <script> loads, enforce SHA-256 brick parity vs src/*.js & memoize identical Gate-3-verified bricks
        if (s === 0 && sb.DQF && sb.DQF.bricks && verifiedBrickDigests) {
          const bOrder = sb.DQF.brickOrder || Object.keys(sb.DQF.bricks);
          for (let bi = 0; bi < bOrder.length; bi++) {
            const bid = bOrder[bi];
            const liveBr = sb.DQF.bricks[bid];
            if (!liveBr || !verifiedBrickDigests[bid]) continue;
            const compiledDigest = fingerprintLiveBrick(liveBr);
            if (compiledDigest !== verifiedBrickDigests[bid]) {
              failGate(
                5,
                "Stale compiled brick '" + bid + "' inside " + base +
                " differs from src/*.js (re-run python tools/build_standalone.py)"
              );
            }
            liveBr.verify = function gate3VerifiedMemo() { return true; };
          }
        }
      }
      if (!sb.DQF || typeof sb.DQF.verifyAll !== "function") {
        failGate(5, "Compiled " + base + " did not mount DQF.verifyAll()");
      }
      if (typeof sb.DQF.verifyPacks === "function") {
        const packVer = sb.DQF.verifyPacks();
        if (!packVer || !packVer.allOk) {
          failGate(5, "DQF.verifyPacks() failed inside compiled " + base + ": " + JSON.stringify(packVer));
        }
        assertPureIntegerTree(packVer, base + ".verifyPacks");
      }
      const res = sb.DQF.verifyAll();
      if (!res || !res.allOk) {
        failGate(5, "DQF.verifyAll() failed inside compiled " + base + ": " + JSON.stringify(res));
      }
      assertPureIntegerTree(res, base + ".verifyAll");

      if (typeof sb.DQF.auditSignalWiring === "function") {
        const sigVer = sb.DQF.auditSignalWiring("", true);
        if (!sigVer || !sigVer.ok) {
          failGate(5, "DQF.auditSignalWiring() failed inside compiled " + base + ": " + JSON.stringify(sigVer));
        }
        assertPureIntegerTree(sigVer, base + ".auditSignalWiring");
      }
      const appIds = sb.DQF.appOrder || Object.keys(sb.DQF.apps || {});
      const minApps = base === "dqf_deck.html" ? 3 : 1;
      if (appIds.length < minApps) {
        failGate(5, "Expected >=" + minApps + " registered DQF app cartridge(s) in " + base + ", found " + appIds.length);
      }
      for (let ai = 0; ai < appIds.length; ai++) {
        const aid = appIds[ai];
        const appObj = sb.DQF.apps[aid];
        if (appObj && typeof appObj.datum === "function") {
          assertPureIntegerTree(appObj.datum(), base + ".datum(" + aid + ")");
        }
        if (appObj && typeof appObj.verify === "function") {
          const appVer = appObj.verify();
          if (!appVer || !appVer.allOk) {
            failGate(5, "Cartridge app.verify() failed for " + aid + " in " + base + ": " + JSON.stringify(appVer));
          }
        }
      }
    }
  }
  return auditedCount;
}

function computeBuildInputsSha256(jsFiles) {
  const htmlCandidates = [
    path.join(REPO_ROOT, "web", "an01_z2_dsp_datapath.html"),
    path.join(REPO_ROOT, "web", "an02_z2_rollback_physics.html"),
    path.join(REPO_ROOT, "web", "an03_z2_special_form_primes.html"),
    path.join(RESEARCH_ROOT, "apps", "music_lab", "view.html"),
    path.join(RESEARCH_ROOT, "apps", "ui_playground", "view.html"),
    path.join(RESEARCH_ROOT, "apps", "rosetta_solver", "view.html"),
    path.join(RESEARCH_ROOT, "apps", "studio_v4", "view.html"),
    path.join(RESEARCH_ROOT, "web_vault", "templates", "music_lab.template.html"),
    path.join(RESEARCH_ROOT, "web_vault", "templates", "ui_playground.template.html"),
    path.join(RESEARCH_ROOT, "web_vault", "templates", "rosetta_solver.template.html"),
    path.join(RESEARCH_ROOT, "web_vault", "templates", "studio_v4.template.html"),
    path.join(RESEARCH_ROOT, "web_vault", "templates", "dqf_deck.template.html"),
    path.join(RESEARCH_ROOT, "index.html"),
    path.join(LABS_ROOT, "index.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_music_lab.html"),
    path.join(RESEARCH_ROOT, "web", "rosetta_solver.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_ui_playground.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_studio_v4.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_deck.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_chess.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_nourish_move.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_orbital_planner.html"),
    path.join(RESEARCH_ROOT, "web", "dqf_kinematic_trainer.html")
  ];
  const allPaths = jsFiles.slice();
  const cssFp = path.join(REPO_ROOT, "src", "skins", "workbench.css");
  if (fs.existsSync(cssFp)) allPaths.push(cssFp);
  const rosFp = path.join(REPO_ROOT, "docs", "DQF - Rosetta.txt");
  if (fs.existsSync(rosFp)) allPaths.push(rosFp);
  for (let i = 0; i < htmlCandidates.length; i++) {
    if (fs.existsSync(htmlCandidates[i])) allPaths.push(htmlCandidates[i]);
  }
  allPaths.sort();
  const h = crypto.createHash("sha256");
  for (let k = 0; k < allPaths.length; k++) {
    h.update(allPaths[k]);
    h.update("\n");
    h.update(fs.readFileSync(allPaths[k]));
    h.update("\n");
  }
  return h.digest("hex");
}

function main() {
  let onlyTok = "";
  let forceRun = false;
  const argv = process.argv.slice(2);
  for (let a = 0; a < argv.length; a++) {
    if (argv[a] === "--only" && argv[a + 1]) onlyTok = argv[++a];
    else if (argv[a] === "--force") forceRun = true;
  }
  const jsFiles = [__filename];
  const probeFp = path.join(REPO_ROOT, "tools", "probe_brick.js");
  if (fs.existsSync(probeFp)) jsFiles.push(probeFp);
  const diagFp = path.join(REPO_ROOT, "tools", "diagnose_fault.js");
  if (fs.existsSync(diagFp)) jsFiles.push(diagFp);
  walkJsFiles(path.join(REPO_ROOT, "src"), jsFiles);
  walkJsFiles(path.join(RESEARCH_ROOT, "apps"), jsFiles);

  const inputDigest = (!onlyTok) ? computeBuildInputsSha256(jsFiles) : "";
  if (!onlyTok && !forceRun && inputDigest && fs.existsSync(RECEIPT_CACHE_PATH)) {
    try {
      const prev = JSON.parse(fs.readFileSync(RECEIPT_CACHE_PATH, "utf8"));
      if (prev && prev.sha256 === inputDigest) {
        const fastMs = Date.now() - T0_MS;
        console.log(
          "[DQF 5-GATE BUILD PASS] Consts=" + prev.constCount +
          ", LOOK=" + prev.lookSamples +
          ", HeadlessBricks=" + prev.brickCount +
          " (16-Wave + 32-Plan + IntTree), HTMLBoot=" + prev.htmlCount +
          " (SHA256-cached " + fastMs + " ms)"
        );
        return;
      }
    } catch (_) {}
  }

  const tG10 = Date.now();
  const constCount = runGate1ConstantAndLutParity(jsFiles, onlyTok);
  const g1Ms = Date.now() - tG10;

  const tG20 = Date.now();
  const lookSamples = runGate2StaticHygiene(jsFiles);
  const g2Ms = Date.now() - tG20;

  const g34 = runGate3And4HeadlessFuzz();
  const brickCount = g34.brickCount;

  const tG50 = Date.now();
  const htmlCount = runGate5CompiledHtmlBootAudit(onlyTok, g34.verifiedBrickDigests);
  const g5Ms = Date.now() - tG50;

  if (!onlyTok && inputDigest) {
    try {
      fs.mkdirSync(path.dirname(RECEIPT_CACHE_PATH), { recursive: true });
      fs.writeFileSync(RECEIPT_CACHE_PATH, JSON.stringify({
        sha256: inputDigest,
        constCount: constCount,
        lookSamples: lookSamples,
        brickCount: brickCount,
        htmlCount: htmlCount
      }, null, 2));
    } catch (_) {}
  }

  const dtMs = Date.now() - T0_MS;
  console.log(
    "[DQF 5-GATE BUILD PASS] Consts=" + constCount +
    ", LOOK=" + lookSamples +
    ", HeadlessBricks=" + brickCount +
    " (16-Wave + 32-Plan + MasteringQA), HTMLBoot=" + htmlCount +
    " (Total=" + dtMs + " ms | G1=" + g1Ms + "ms G2=" + g2Ms + "ms G3=" + g34.g3Ms + "ms G4=" + g34.g4Ms + "ms G5=" + g5Ms + "ms)"
  );
}

main();
