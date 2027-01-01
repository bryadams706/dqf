#!/usr/bin/env node
"use strict";
/* ============================================================================
 * tools/rosetta_oracle_probe.js — Headless Node VM Introspector & Differential
 * Empirical Prober for tools/rosetta_oracle.py (Piece 1 AOT Rosetta Oracle).
 *
 * Executes live probes across all 97 SISO bricks, 31 XX1 cartridges,
 * lexicons/dqf_code_registry.json, all 4 modular 4-channel studio apps, and
 * standalone HTML deliverables with zero runtime float / BigInt / ContinuousMath.
 *
 * Hard Invariants:
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0
 *   (\x22 and \x27 inside regex literals; Node stdlib fs, path, vm only).
 * ============================================================================ */

const fs = require("fs");
const path = require("path");

const REPO_ROOT = path.resolve(__dirname, "..");
const RESEARCH_ROOT = path.resolve(REPO_ROOT, "..", "dqf-research");

function fnv32IntArray(arr) {
  let h = 2166136261;
  const n = arr ? arr.length : 0;
  for (let i = 0; i < n; i++) {
    const v = arr[i] | 0;
    h ^= (v & 255);
    h = Math.imul(h, 16777619);
    h ^= ((v >>> 8) & 255);
    h = Math.imul(h, 16777619);
    h ^= ((v >>> 16) & 255);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
}

function loadKernelAndMap() {
  const probeSrc = fs.readFileSync(path.join(REPO_ROOT, "tools", "probe_brick.js"), "utf8");
  const mAll = probeSrc.match(/const ALL_CORE_FILES\s*=\s*(\[[\s\S]*?\]);/);
  const mMap = probeSrc.match(/const BRICK_TO_FILE\s*=\s*(\{[\s\S]*?\});/);
  if (!mAll) throw new Error("Failed to parse ALL_CORE_FILES from tools/probe_brick.js");
  const allFiles = JSON.parse(mAll[1]);
  const brickToFile = mMap ? JSON.parse(mMap[1]) : {};
  global.DQF = {};
  for (let i = 0; i < allFiles.length; i++) {
    require(path.join(REPO_ROOT, "src", allFiles[i]));
  }
  return { D: global.DQF, allFiles: allFiles, brickToFile: brickToFile };
}

function collectBrickMetadata(D, brickToFile) {
  const cat = D.catalog();
  const out = [];
  for (let i = 0; i < cat.bricks.length; i++) {
    const bm = cat.bricks[i];
    const live = D.bricks[bm.id];
    const uiSpec = live && live.uiSpec ? live.uiSpec : null;
    let badOptionControls = [];
    if (uiSpec && Array.isArray(uiSpec.controls)) {
      for (let c = 0; c < uiSpec.controls.length; c++) {
        const ctrl = uiSpec.controls[c];
        if (ctrl && Array.isArray(ctrl.options)) {
          const hasStringOpt = ctrl.options.some(function (o) { return typeof o === "string"; });
          if (hasStringOpt && !ctrl.kind) {
            badOptionControls.push(ctrl.key + "(missing_kind_select)");
          } else if (hasStringOpt) {
            badOptionControls.push(ctrl.key + "(string_options_vs_tuple)");
          }
        }
      }
    }
    out.push({
      id: bm.id,
      kind: bm.kind,
      file: brickToFile[bm.id] || "",
      requires: bm.requires || [],
      optional: bm.optional || [],
      hasInstaller: Boolean(live && typeof live._installerFn === "function"),
      hasPins: Boolean(live && live.pins && live.pins.in && live.pins.out),
      pins: (live && live.pins) ? live.pins : null,
      hasDatum: Boolean(live && typeof live.datum === "function"),
      rosettaRef: (bm.doc && Array.isArray(bm.doc.rosettaRef)) ? bm.doc.rosettaRef : [],
      summary: (bm.doc && bm.doc.summary) ? bm.doc.summary : "",
      guards: (bm.doc && Array.isArray(bm.doc.guards)) ? bm.doc.guards : [],
      patch: (bm.doc && bm.doc.patch) ? bm.doc.patch : null,
      socketKind: (uiSpec && uiSpec.socketKind) ? uiSpec.socketKind : "",
      uiControls: (uiSpec && Array.isArray(uiSpec.controls)) ? uiSpec.controls : [],
      badOptionControls: badOptionControls
    });
  }
  return out;
}

function runPass2Probes(D) {
  const res = {};

  // 1. SB1 Dual-Rail Preload & Band 0..3 Reachability Across Legal Amplitudes 1..20
  const sb = D.bricks["dqf.sieve_kitter"];
  if (sb && sb.ops && typeof sb.ops.splitStreamZeroMask === "function") {
    const samples = [];
    const seenBands = Object.create(null);
    for (let amp = 1; amp <= 20; amp++) {
      const items8 = [amp, amp, amp, amp, amp, amp, amp, amp];
      const sp = sb.ops.splitStreamZeroMask({ items: items8 });
      seenBands[sp.peakBand] = 1;
      if (amp === 1 || amp === 8 || amp === 12 || amp === 16 || amp === 20) {
        samples.push({
          amp: amp,
          dcA: sp.dcFramesFlat[0],
          dcB: sp.dcFramesFlat[1],
          peakPreloadBps: sp.peakPreloadBps,
          peakBand: sp.peakBand
        });
      }
    }
    res.sb1PreloadSweep = {
      reachableBands: Object.keys(seenBands).map(function (k) { return parseInt(k, 10); }).sort(),
      samples: samples
    };
  }

  // 2. dqf.orbit_couple coupleTopology === 2 90-deg Scatter Branch Liveness on Odd Seeds (datum weylK=17 & 1009)
  const oc = D.bricks["dqf.orbit_couple"];
  const osc = D.bricks["dqf.osc_rotor"];
  if (oc && osc.stepFwd && osc.stepFwd) {
    let cur = oc.datum();
    cur = Object.assign({}, cur, { coupleTopology: 2, weylK: 17, wordIdx: 0 });
    // Compare mode 1 rotor evolution against pure un-scattered symplectic stepping
    let refX = cur.modes[4];
    let refY = cur.modes[5];
    const w1 = cur.modes[2] ? cur.modes[4] : 0;
    const modeW1 = cur.modes[4];
    let pureState = {
      frameTag: "ROTOR_STATE",
      wQ24: cur.modes[4],
      x0Q24: cur.modes[5],
      x: cur.modes[6],
      y: cur.modes[7],
      sinQ24: 0,
      cosQ24: 16777216
    };
    let scatterDiffCount = 0;
    let evenWeylSeen = 0;
    for (let t = 0; t < 512; t++) {
      cur = oc.stepFwd(cur);
      pureState = osc.stepFwd(pureState);
      if ((cur.weylK & 1) === 0) evenWeylSeen++;
      if (cur.modes[6] !== pureState.x || cur.modes[7] !== pureState.y) {
        scatterDiffCount++;
      }
    }
    void refX;
    void refY;
    void w1;
    void modeW1;
    res.orbitCoupleTopo2OddSeed = {
      ticks: 512,
      startWeylK: 17,
      evenWeylSeen: evenWeylSeen,
      mode1ScatterDivergenceTicks: scatterDiffCount
    };
  }

  // 3. RS1 (dqf.rosetta_synth) seedKind 0..3 Branch Liveness (seedKind 1 sub-octave rotor vs seedKind 0)
  const rs = D.bricks["dqf.rosetta_synth"];
  if (rs && rs.ops && typeof rs.ops.renderRosettaSeedEventInt24 === "function") {
    const hashes = [];
    for (let sk = 0; sk <= 3; sk++) {
      const ev = rs.ops.renderRosettaSeedEventInt24([778], 1200, {
        rsSpec: { seedKind: sk, hyperVoicing: 0, snapBloom: 2, l12DriveBand: 1, resonatorBody: 1, galoisStereo: 1 }
      });
      hashes.push({ seedKind: sk, fnvA: fnv32IntArray(ev.railA), fnvB: fnv32IntArray(ev.railB) });
    }
    res.rs1SeedHashes = {
      hashes: hashes,
      seed0EqualsSeed1: (hashes[0].fnvA === hashes[1].fnvA && hashes[0].fnvB === hashes[1].fnvB)
    };
  }

  // 4. RA1 (dqf.ref_amp) P0 Carrier Stride-8 Telemetry Blindness, 2x Decimator Lag & Wound Dispersion Delay
  const ra = D.bricks["dqf.ref_amp"];
  if (ra && ra.ops) {
    const p0Wave = ra.ops.renderP0CarrierInt24(2400, 1800000, 1);
    const zeroWave = new Int32Array(2400);
    const tP0 = ra.ops.measureTapTelemetryInt24(p0Wave);
    const tZero = ra.ops.measureTapTelemetryInt24(zeroWave);
    const raSrc = fs.readFileSync(path.join(REPO_ROOT, "src", "music_ref_amp.js"), "utf8");
    const hasCHalfLagBug = /prevPrevClipped24\s*=\s*cHalf24/.test(raSrc) || /prevClip\s*=\s*cHalf\b/.test(raSrc);
    const has296AllpassBug = /useDisp\s*\?\s*296\s*:\s*0/.test(raSrc);
    res.ra1Physics = {
      p0CarrierPeak: tP0.peak24,
      p0FnvEqualsZeroBuffer: (tP0.fnv32Hex === tZero.fnv32Hex),
      p0TagEqualsZeroBuffer: (tP0.chiralTag16 === tZero.chiralTag16),
      has2xDecimatorHalfSampleLag: hasCHalfLagBug,
      hasWoundAllpass296Detune: has296AllpassBug
    };
  }

  // 5. Wasm i64 vs JS 53-Bit Full-Scale int24 AMDF Parity (minDiff > 2^31 - 1)
  const wdsp = D.bricks["dqf.wasm_qsp_int24"];
  if (wdsp && wdsp.ops && typeof wdsp.ops.amdfPitchPeriodI64 === "function" && typeof wdsp.ops.amdfPitchPeriodJs === "function") {
    const nSmp = 1024;
    const fullWave = new Int32Array(nSmp);
    let rng = 2654435769;
    for (let i = 0; i < nSmp; i++) {
      rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
      fullWave[i] = ((rng & 16777215) - 8388608);
    }
    const wOut = wdsp.ops.amdfPitchPeriodI64(fullWave, 512, 40, 140, 1);
    const jOut = wdsp.ops.amdfPitchPeriodJs(fullWave, 512, 40, 140, 1);
    res.wasmAmdf53Bit = {
      hasWasm: Boolean(typeof wdsp.ops.hasWasm === "function" ? wdsp.ops.hasWasm() : wdsp.ops.hasWasm),
      wasmPeriod: wOut.bestLag,
      jsPeriod: jOut.bestLag,
      wasmMinDiff: wOut.minDiff,
      jsMinDiff: jOut.minDiff,
      parityOk: (wOut.bestLag === jOut.bestLag && wOut.minDiff === jOut.minDiff && wOut.minDiff >= 0)
    };
  }

  return res;
}

function runPass3Probes(D) {
  const res = {};
  const cat = D.catalog();
  const halfFrac = 1 / 2;
  const negZero = -1 * 0;

  // 1. Universal 97-Brick Port Gate Firewall Sweep (Float, -0, Out-of-Keyway Integer)
  const silentCoercions = [];
  for (let i = 0; i < cat.bricks.length; i++) {
    const bm = cat.bricks[i];
    const br = D.bricks[bm.id];
    const p = bm.doc && bm.doc.patch;
    if (p && p.prefix && Number.isInteger(p.base) && Number.isInteger(p.span)) {
      const base = p.base;
      const span = p.span;
      // Out-of-keyway encode(base + span) & decode(base - 1) & float decode(base + 1/2) & foreign hex
      let encOutThrows = false;
      try { br.encode(base + span + 500); } catch (_) { encOutThrows = true; }
      let decFloatThrows = false;
      try { br.decode(base + halfFrac); } catch (_) { decFloatThrows = true; }
      let decNegZeroThrows = false;
      try { br.decode(negZero); } catch (_) { decNegZeroThrows = true; }
      let foreignHexThrows = true;
      const healFn = br.ops && (br.ops.unpackAndHealPatchHex || br.ops.unpackAndHealStyleHex || br.ops.healVx1Hex);
      if (typeof healFn === "function") {
        foreignHexThrows = false;
        try {
          const hOut = healFn("ZZ900000000");
          if (!hOut || hOut.ok === false || hOut.valid === false) foreignHexThrows = true;
        } catch (_) {
          foreignHexThrows = true;
        }
      }
      if (!encOutThrows || !decFloatThrows || (base > 0 && !decNegZeroThrows) || !foreignHexThrows) {
        silentCoercions.push({
          brickId: bm.id,
          prefix: p.prefix,
          encOutOfRangeThrows: encOutThrows,
          decFloatThrows: decFloatThrows,
          decNegZeroThrows: decNegZeroThrows,
          foreignHexRejected: foreignHexThrows
        });
      }
    }
  }
  res.xx1SilentCoercions = silentCoercions;

  // 2. SB1 Loop Closure Probes: Tick-9 Continuous Sieve, BOM Dispense->Restock->Rejoin, & F_11 Free-Roll Smudge
  const sb = D.bricks["dqf.sieve_kitter"];
  if (sb && sb.ops) {
    let tick9Ok = true;
    let tick9Err = "";
    let st = { frameTag: "SIEVE_SPLIT_IN", dcA: 0, dcB: 0, itemVal: 20, evenBin: [], oddBin: [] };
    try {
      for (let t = 1; t <= 9; t++) {
        const out = sb.ops.stepSieveSplitFwd(st);
        st = { frameTag: "SIEVE_SPLIT_IN", dcA: out.dcA, dcB: out.dcB, itemVal: 20, evenBin: out.evenBin, oddBin: out.oddBin };
      }
    } catch (e) {
      tick9Ok = false;
      tick9Err = String(e && e.message ? e.message : e);
    }

    let bomLoopOk = false;
    let bomLoopErr = "";
    let bomRejoined = null;
    try {
      const sp = sb.ops.splitStreamZeroMask({ items: [10, 14, 13, 17] });
      const kit = sb.ops.dispenseBomKit({ evenBin: sp.evenBin, oddBin: sp.oddBin, requiredItems: [10, 13] });
      const rest = sb.ops.restockBomKit(kit);
      const rej = sb.ops.rejoinStreamZeroMask({
        evenBin: rest.evenBin,
        oddBin: rest.oddBin,
        dcFramesFlat: sp.dcFramesFlat,
        totalCount: sp.totalCount
      });
      bomRejoined = rej.items;
      bomLoopOk = (JSON.stringify(rej.items) === JSON.stringify([10, 14, 13, 17]));
    } catch (e) {
      bomLoopOk = false;
      bomLoopErr = String(e && e.message ? e.message : e);
    }

    let totalTools = 0;
    let smudgeFalseFlips = 0;
    let sampleFalseFlip = null;
    if (typeof sb.ops.encodeToolBands4 === "function" && typeof sb.ops.decodeOrHealToolBands4 === "function") {
      for (let b1 = 0; b1 <= 10; b1++) {
        for (let b2 = 0; b2 <= 10; b2++) {
          for (let b3 = 0; b3 <= 3; b3++) {
            totalTools++;
            const enc = sb.ops.encodeToolBands4({ b1: b1, b2: b2, b3: b3 });
            const raw = enc.bands4.slice();
            raw[3] = (raw[3] + 9) % 11; // smudge check band by -2 (mod 11)
            const dec = sb.ops.decodeOrHealToolBands4({ bands4: raw, driveAnchor: 0 });
            if (dec && dec.ok === 1 && (dec.b1 !== b1 || dec.b2 !== b2 || dec.b3 !== b3)) {
              smudgeFalseFlips++;
              if (!sampleFalseFlip) {
                sampleFalseFlip = {
                  upright: [b1, b2, b3],
                  encodedBands: enc.bands4,
                  smudgedBands: raw,
                  decodedAs: [dec.b1, dec.b2, dec.b3],
                  status: dec.status
                };
              }
            }
          }
        }
      }
    }

    res.sb1Loops = {
      tick9ContinuousOk: tick9Ok,
      tick9Error: tick9Err,
      bomDispenseRestockRejoinOk: bomLoopOk,
      bomRejoined: bomRejoined,
      bomError: bomLoopErr,
      f11TotalTools: totalTools,
      f11FreeRollSmudgeFalseFlips: smudgeFalseFlips,
      f11SampleFalseFlip: sampleFalseFlip
    };
  }

  // 3. dqf.galois_dac Non-Unity Datum (widthQ10 = 512) & Over-Scale Headroom Scale Bijection
  const dac = D.bricks["dqf.galois_dac"];
  if (dac && dac.encode && dac.decode) {
    const bus512 = {
      frameTag: "Z2_RAIL_BUS",
      railA: [0, 12, -12, 0],
      railB: [0, 3, -3, 0],
      widthQ10: 512
    };
    const dec512 = dac.decode(dac.encode(bus512));
    const hotBus = {
      frameTag: "Z2_RAIL_BUS",
      railA: [0, 7500000, -7500000, 0],
      railB: [0, 4000000, -4000000, 0],
      widthQ10: 1024
    };
    const encHot = dac.encode(hotBus);
    const decHot = dac.decode(encHot);
    res.galoisDac = {
      datumWidth512RailBIn: [0, 3, -3, 0],
      datumWidth512RailBOut: Array.from(dec512.railB),
      datumWidth512Exact: (dec512.railB[1] === 3 && dec512.railB[2] === -3),
      hotHeadroomScaleQ14: encHot.headroomScaleQ14,
      hotRailAIn1: 7500000,
      hotRailAOut1: decHot.railA[1],
      hotScaleInvertedExact: (decHot.railA[1] === 7500000)
    };
  }

  // 4. Layer 1..3 Codec Round-Trip Metadata, Silent Nyquist Clamp & Turnaround Pre-DAC Peak
  const l13 = {};
  const subAtk = D.bricks["dqf.sub_periodic_attack"];
  if (subAtk && subAtk.encode && subAtk.decode) {
    try {
      const pmVec = new Array(128).fill(20000);
      const cIn = { frameTag: "PERIODIC_ATTACK_CMD", familyId: 0, freqTenths: 1100, nSamples: 128, pluckNode: 5, pitchMultQ14: pmVec };
      const cOut = subAtk.decode(subAtk.encode(cIn));
      l13.subAttackPreservesPitchMultQ14 = (Array.isArray(cOut.pitchMultQ14) && cOut.pitchMultQ14[0] === 20000);
    } catch (e) {
      l13.subAttackError = String(e && e.message ? e.message : e);
    }
  }
  const poly = D.bricks["dqf.poly_string_deck"];
  if (poly && poly.encode && poly.decode) {
    try {
      const pIn = { frameTag: "POLY_STRING_CMD", rootFreqTenths: 824, chordId: 1, nSamples: 256, rakeSamples: 32, voiceFreqsTenths: [824, 1099, 1648] };
      const pOut = poly.decode(poly.encode(pIn));
      l13.polyStringPreservesVoiceFreqs = (Array.isArray(pOut.voiceFreqsTenths) && pOut.voiceFreqsTenths[1] === 1099);
    } catch (e) {
      l13.polyStringError = String(e && e.message ? e.message : e);
    }
  }
  const owt = D.bricks["dqf.orbital_wave_transducer"];
  if (owt && owt.ops && typeof owt.ops.createOrbitFromSpec === "function") {
    let throwsOnOvertoneNyquist = false;
    try {
      // Fundamental 2/5 < 1/2 is sub-Nyquist, but 239/169 overtone -> (2*239)/(5*169) = 478/845 > 1/2!
      owt.ops.createOrbitFromSpec({ seedTopology: 1, ratioNum: 2, ratioDen: 5 });
    } catch (_) {
      throwsOnOvertoneNyquist = true;
    }
    l13.orbitalTransducerOvertoneNyquistThrows = throwsOnOvertoneNyquist;
  }
  const s31 = D.bricks["dqf.s31_band_turnaround"];
  if (s31 && s31.encode) {
    const bus31 = s31.encode({ frameTag: "S31_TURNAROUND_CMD", rootFreqTenths: 824, funnelId: 0, pulseSamples: 1200 });
    let pk31 = 0;
    for (let i = 0; i < bus31.railA.length; i++) {
      const a = Math.abs(bus31.railA[i]);
      if (a > pk31) pk31 = a;
    }
    l13.s31TurnaroundPeak24 = pk31;
    l13.s31WithinInt24FullScale = (pk31 <= 8388607);
  }
  res.layer1To3 = l13;

  return res;
}

function runPass4Probes(D) {
  const res = {};
  const cat = D.catalog();

  // 1. 180-deg dqf_code_registry.json vs Live Brick doc.patch & uiSpec.socketKind
  const regPath = path.join(REPO_ROOT, "lexicons", "dqf_code_registry.json");
  const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
  const regByPrefix = Object.create(null);
  const packs = reg.packs || {};
  const packNames = Object.keys(packs);
  for (let pi = 0; pi < packNames.length; pi++) {
    const arr = packs[packNames[pi]] || [];
    for (let ei = 0; ei < arr.length; ei++) {
      const ent = arr[ei];
      if (ent && ent.prefix) regByPrefix[ent.prefix] = Object.assign({ pack: packNames[pi] }, ent);
    }
  }
  const registryDrifts = [];
  const codecByPrefix = Object.create(null);
  for (let i = 0; i < cat.bricks.length; i++) {
    const bm = cat.bricks[i];
    const br = D.bricks[bm.id];
    const p = bm.doc && bm.doc.patch;
    if (!p || !p.prefix) continue;
    codecByPrefix[p.prefix] = { brickId: bm.id, brick: br, patch: p };
    const rEnt = regByPrefix[p.prefix];
    if (!rEnt) {
      registryDrifts.push({ prefix: p.prefix, brickId: bm.id, issue: "missing_from_code_registry" });
      continue;
    }
    const liveSock = (br.uiSpec && br.uiSpec.socketKind) ? br.uiSpec.socketKind : "";
    if (liveSock && rEnt.socketKind && liveSock !== rEnt.socketKind) {
      registryDrifts.push({
        prefix: p.prefix,
        brickId: bm.id,
        issue: "socketKind_mismatch",
        liveUiSpecSocketKind: liveSock,
        registrySocketKind: rEnt.socketKind
      });
    }
  }
  res.registryDrifts = registryDrifts;

  // 2. Studio v4 GW1 +1 Dial Perturbation & VF1 RS1 Eviction Probes
  const ra = D.bricks["dqf.ref_amp"];
  const gw = D.bricks["dqf.guitar_waveguide"];
  if (ra && ra.ops && gw) {
    const raSpec0 = { tuningMode: 0, preampGain: 5, midContour: 2, cabMicAxis: 0, phraseIdx: 1, tapPoint: 0 };
    const gw0 = gw.decode(gw.encode({ stringGauge: 0, pickMaterial: 0, bridgeWoodDamp: 0, pickupCoilVoicing: 0, doubleTrackMode: 0, sympatheticCoupling: 0 }));
    const gw1 = gw.decode(gw.encode({ stringGauge: 3, pickMaterial: 3, bridgeWoodDamp: 3, pickupCoilVoicing: 3, doubleTrackMode: 3, sympatheticCoupling: 3 }));
    const rA = ra.ops.renderRung1PhraseInt24(raSpec0, 4800, { engineMode: 0, gwSpec: gw0, gwCode12: gw0.code });
    const rB = ra.ops.renderRung1PhraseInt24(raSpec0, 4800, { engineMode: 0, gwSpec: gw1, gwCode12: gw1.code });
    const snapRs = ra.ops.snapToAcousticCorridor({ raSpec: raSpec0, engineMode: 3, selectedTap: 3 });
    res.studioV4EngineSeams = {
      gw1DialPerturbationAltersTap1Pcm: (rA.tap1Telem.fnv32Hex !== rB.tap1Telem.fnv32Hex),
      gw1HashA: rA.tap1Telem.fnv32Hex,
      gw1HashB: rB.tap1Telem.fnv32Hex,
      snapCorridorPreservesEngineMode3: Boolean(snapRs && snapRs.engineMode !== 2)
    };
  }

  // 3. UI Playground SOCKET_SAMPLES & classifyBrickCat Audit
  const uiCtrlPath = path.join(RESEARCH_ROOT, "apps", "ui_playground", "controller.js");
  if (fs.existsSync(uiCtrlPath)) {
    const uiSrc = fs.readFileSync(uiCtrlPath, "utf8");
    const sIdx = uiSrc.indexOf("var SOCKET_SAMPLES = {");
    const sampleFaults = [];
    if (sIdx >= 0) {
      const sEnd = uiSrc.indexOf("};", sIdx);
      let sampleMap = null;
      if (sEnd > sIdx) {
        try {
          sampleMap = (new Function(uiSrc.slice(sIdx, sEnd + 2) + "; return SOCKET_SAMPLES;"))();
        } catch (_) {
          sampleMap = null;
        }
      }
      if (sampleMap) {
        const sKeys = Object.keys(sampleMap);
        for (let k = 0; k < sKeys.length; k++) {
          const bid = sKeys[k];
          const br = D.bricks[bid];
          if (!br) {
            sampleFaults.push({ brickId: bid, error: "unknown_brick_in_SOCKET_SAMPLES" });
            continue;
          }
          let parsed = null;
          try { parsed = JSON.parse(sampleMap[bid]); } catch (e) {
            sampleFaults.push({ brickId: bid, error: "invalid_json_sample: " + e.message });
            continue;
          }
          // Check XX1 field schema match so stale/renamed keys don't silently drop to defaults
          const patchMeta = br.doc && br.doc.patch;
          if (patchMeta && Array.isArray(patchMeta.fields) && parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            const allowed = Object.create(null);
            for (let fi = 0; fi < patchMeta.fields.length; fi++) {
              allowed[patchMeta.fields[fi][0]] = 1;
            }
            const foreign = Object.keys(parsed).filter(function (pk) { return !allowed[pk] && pk !== "code"; });
            if (foreign.length > 0) {
              sampleFaults.push({
                brickId: bid,
                error: "stale_or_foreign_patch_keys: [" + foreign.join(", ") + "] not in " + patchMeta.prefix + " schema"
              });
              continue;
            }
          }
          try {
            if (typeof br.encode === "function") {
              const enc = br.encode(parsed);
              if (typeof br.decode === "function") br.decode(enc);
            } else if (typeof br.stepFwd === "function") {
              const fwd = br.stepFwd(parsed);
              if (typeof br.stepRev === "function") br.stepRev(fwd);
            }
          } catch (e) {
            sampleFaults.push({ brickId: bid, error: String(e && e.message ? e.message : e) });
          }
        }
      }
    }
    const mCat = uiSrc.match(/function\s+classifyBrickCat\s*\(\s*id\s*\)\s*\{([\s\S]*?)\n\s*\}/);
    const misfiledHostBricks = [];
    if (mCat) {
      const catFn = new Function("id", mCat[1]);
      for (let bi = 0; bi < cat.bricks.length; bi++) {
        const bid = cat.bricks[bi].id;
        const cTag = catFn(bid);
        if (cTag === "host" && !/^(?:host\.|ui\.|dqf\.ui_|dqf\.page_|dqf\.domain_skin)/.test(bid)) {
          misfiledHostBricks.push(bid);
        }
      }
    }
    res.uiPlaygroundSeams = {
      socketSampleFaults: sampleFaults,
      misfiledHostBricks: misfiledHostBricks,
      hasUndefinedPlayTactileWavClick: /\bplayTactileWavClick\s*\(/.test(uiSrc) && !/function\s+playTactileWavClick\b/.test(uiSrc)
    };
  }

  // 4. HTML View & Standalone Patch-Hex CRC Validation (catches 0000-CRC placeholders)
  const htmlFilesToScan = [
    path.join(RESEARCH_ROOT, "apps", "music_lab", "view.html"),
    path.join(RESEARCH_ROOT, "apps", "studio_v4", "view.html"),
    path.join(RESEARCH_ROOT, "apps", "rosetta_solver", "view.html"),
    path.join(RESEARCH_ROOT, "apps", "ui_playground", "view.html")
  ];
  const unsealedHtmlBadges = [];
  const hexTokRe = /\b([A-Z]{2,3}[1-9])([0-9A-F]{8})\b/g;
  for (let hf = 0; hf < htmlFilesToScan.length; hf++) {
    const hPath = htmlFilesToScan[hf];
    if (!fs.existsSync(hPath)) continue;
    const hTxt = fs.readFileSync(hPath, "utf8");
    let hm;
    const seenTok = Object.create(null);
    while ((hm = hexTokRe.exec(hTxt)) !== null) {
      const fullHex = hm[0];
      const pfx = hm[1];
      if (seenTok[fullHex]) continue;
      seenTok[fullHex] = 1;
      const cInfo = codecByPrefix[pfx];
      if (!cInfo) continue;
      const ops = cInfo.brick.ops || {};
      const healFn = ops.unpackAndHealPatchHex || ops.unpackAndHealStyleHex || ops.healVx1Hex;
      if (typeof healFn !== "function") continue;
      let badReason = "";
      try {
        const hr = healFn(fullHex);
        const codeVal = hr && (hr.code !== undefined ? hr.code : (hr.spec && hr.spec.code));
        const packFn = ops.packPatchHex || ops.packStyleHex || ops.packVx1Hex;
        const canonical = (typeof packFn === "function" && typeof codeVal === "number") ? packFn(codeVal) : "";
        if (!hr || hr.ok === false || hr.valid === false || hr.valid === 0 || hr.corrupted) {
          badReason = "unhealable_or_invalid_crc" + (canonical ? "_expected_" + canonical : "");
        } else if (
          hr.healed === true ||
          (typeof hr.healedBit === "number" && hr.healedBit >= 0) ||
          (typeof hr.flippedBit === "number" && hr.flippedBit >= 0) ||
          (canonical && canonical !== fullHex)
        ) {
          badReason = "crc_mismatch_expected_" + (canonical || "sealed");
        }
      } catch (e) {
        badReason = "throws_" + String(e && e.message ? e.message : e);
      }
      if (badReason) {
        unsealedHtmlBadges.push({
          file: path.relative(path.dirname(REPO_ROOT), hPath).replace(/\\/g, "/"),
          token: fullHex,
          prefix: pfx,
          reason: badReason
        });
      }
    }
  }
  res.unsealedHtmlBadges = unsealedHtmlBadges;

  return res;
}

function main() {
  const t0 = Date.now();
  const loaded = loadKernelAndMap();
  const bricks = collectBrickMetadata(loaded.D, loaded.brickToFile);
  const pass2 = runPass2Probes(loaded.D);
  const pass3 = runPass3Probes(loaded.D);
  const pass4 = runPass4Probes(loaded.D);
  const out = {
    ok: true,
    elapsedMs: Date.now() - t0,
    brickCount: bricks.length,
    bricks: bricks,
    pass2: pass2,
    pass3: pass3,
    pass4: pass4
  };
  process.stdout.write(JSON.stringify(out));
}

main();
