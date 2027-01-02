/* ============================================================================
 * tools/dqf_golden_lock.js — Deterministic 1-LSB Audio & Wire Golden Hash Lock
 * Evaluates 20 canonical vectors across all DQF wire rails (0xR5, 0xD6, 0xD7,
 * 0xDB, LZ62), all 9 Chiral16 cartridge patch families (DX1, FX1, CY1, AX1,
 * BX1, PG1, SX1, MX1, FBK1), and 6 stereo 48 kHz int24 PCM synthesis pipelines,
 * asserting 100% bit-exact parity against tests/golden_hashes.json in < 350 ms.
 *
 * Usage:
 *   node tools/dqf_golden_lock.js           # Verify against tests/golden_hashes.json
 *   node tools/dqf_golden_lock.js --write   # Intentionally update golden_hashes.json
 *
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
"use strict";

const fs = require("fs");
const path = require("path");

const REPO_ROOT = path.resolve(__dirname, "..");
const GOLDEN_PATH = path.join(REPO_ROOT, "tests", "golden_hashes.json");

const CORE_ORDER_FULL = [
  "siso_bus.js", "host_bridge.js", "audio_sfx.js", "ui_lens.js",
  "z2_alu.js", "prng_weyl.js", "zint_wasm.js", "nafrho.js",
  "l02_tape.js", "lattice_cover.js", "vec_expr.js", "pll_stencil.js",
  "lz62_bundle.js", "../packs/domain_skin_data.pack.js", "../packs/kinematic_lexicon_data.pack.js", "../packs/bare_prose_data.pack.js", "../packs/style_harvester_data.pack.js", "kinematic_lexicon.js", "variation_gravity.js", "bare_prose.js", "kinematic_twin.js",
  "domain_skin.js", "fermat_ecc48.js", "wire_ecc.js", "csv_cartridge.js",
  "problem_solver.js", "agent_link.js", "dc_manifold.js", "env_persona.js", "pressure_timelapse.js", "reckless_sculptor.js", "music_core.js", "rosetta_atoms.js", "synchro_transmission.js", "rosetta_seeds.js", "rosetta_bodies.js", "rosetta_modifiers.js", "wasm_qsp_int24.js", "music_fourier_synth.js", "rosetta_synth.js", "orbital_stacked_voice.js", "svt_bass.js", "music_arrangement.js",
  "music_generators.js", "music_interest.js", "music_band_field.js", "music_full_band.js", "music_vocal_harmonics.js", "music_acoustic_unplugged.js", "music_chamber_palette.js", "music_harmony_solo.js", "music_lead_vocal.js", "music_guitar_waveguide.js", "music_ref_amp.js",
  "music_qsp_filter.js", "music_distortion.js", "music_fx_rack.js", "music_cymbal.js", "music_lattice.js", "music_gravity.js", "music_chord_progression.js", "music_genre.js", "music_song_producer.js", "music_orbital_song.js", "music_guitar_tab.js", "music_vocal_coach.js", "music_tone_forge.js", "music_writers_room.js", "music_style_harvester.js",
  "prime_kernel.js", "feedback_seal.js", "ui_math_q64.js", "ui_studio.js", "ui_page_layout.js", "sieve_kitter.js"
];

function loadHeadlessDqf() {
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
  for (let i = 0; i < CORE_ORDER_FULL.length; i++) {
    const fnName = CORE_ORDER_FULL[i];
    const code = fs.readFileSync(path.join(REPO_ROOT, "src", fnName), "utf8");
    const runner = new Function(
      "globalThis", "self", "window", "document", "module", "exports",
      code + "\n//# sourceURL=" + fnName
    );
    runner(rootScope, rootScope, undefined, undefined, undefined, undefined);
  }
  return rootScope.DQF;
}

function fnv1aHex32(str) {
  let h = 2166136261;
  const s = String(str || "");
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  }
  let hx = h.toString(16).toUpperCase();
  while (hx.length < 8) hx = "0" + hx;
  return "0x" + hx;
}

function exactSampleFnvHex32(pcmL, pcmR) {
  let h = 2166136261;
  const n = Math.min(pcmL.length, pcmR.length);
  for (let i = 0; i < n; i++) {
    const vL = pcmL[i] | 0;
    const vR = pcmR[i] | 0;
    h = Math.imul(h ^ (vL & 65535), 16777619) >>> 0;
    h = Math.imul(h ^ ((vL >>> 16) & 65535), 16777619) >>> 0;
    h = Math.imul(h ^ (vR & 65535), 16777619) >>> 0;
    h = Math.imul(h ^ ((vR >>> 16) & 65535), 16777619) >>> 0;
  }
  let hx = h.toString(16).toUpperCase();
  while (hx.length < 8) hx = "0" + hx;
  return "0x" + hx;
}

function computeGoldenManifest(D) {
  const r5 = D.bricks["wire.radix5_48"];
  const wireOps = D.bricks["dqf.wire_ecc"].ops;
  const agentDb = D.bricks["wire.agent_0xdb"];
  const lzBundle = D.bricks["wire.lz62_bundle"];
  const pcmOps = D.bricks["host.pcm_int24"].ops;
  const distOps = D.bricks["dqf.distortion_cartridge"].ops;
  const fxOps = D.bricks["dqf.fx_rack"].ops;
  const cymOps = D.bricks["dqf.cymbal_cartridge"].ops;
  const arrOps = D.bricks["dqf.guitar_arranger"].ops;
  const bxOps = D.bricks["dqf.gravity_baseline"].ops;
  const wxOps = D.bricks["dqf.writers_room"].ops;
  const kxOps = D.bricks["dqf.full_band_kit"].ops;
  const lxOps = D.bricks["dqf.vocal_harmonics"].ops;
  const yxOps = D.bricks["dqf.acoustic_unplugged"].ops;
  const zxOps = D.bricks["dqf.chamber_rock_palette"].ops;
  const hxOps = D.bricks["dqf.harmony_solo"].ops;
  const lvOps = D.bricks["dqf.lead_vocal"].ops;
  const vcOps = D.bricks["dqf.vocal_coach"].ops;
  const gwOps = D.bricks["dqf.guitar_waveguide"].ops;
  const tbOps = D.bricks["dqf.guitar_tab"].ops;
  const tfOps = D.bricks["dqf.tone_forge"].ops;
  const ixOps = D.bricks["dqf.channel_interest"].ops;
  const vxOps = D.bricks["dqf.variation_gravity"].ops;
  const ktOps = D.bricks["dqf.kinematic_twin"].ops;
  const pgOps = D.bricks["dqf.page_cartridge"].ops;
  const rs1Ops = D.bricks["dqf.rosetta_synth"].ops;
  const ov1Ops = D.bricks["dqf.orbital_stacked_voice"].ops;
  const sv1Ops = D.bricks["dqf.svt_bass"].ops;
  const sb1Ops = D.bricks["dqf.sieve_kitter"].ops;
  const tx1Ops = D.bricks["dqf.synchro_transmission"].ops;
  const dm1Ops = D.bricks["dqf.dc_manifold"].ops;
  const ex1Ops = D.bricks["dqf.env_persona"].ops;
  const rx1Ops = D.bricks["dqf.reckless_sculptor"].ops;
  const sfxOps = D.bricks["dqf.sfx_cartridge"].ops;
  const styleBrick = D.bricks["dqf.style_harvester"];
  const fbkBrick = D.bricks["dqf.feedback_seal"];
  const mOps = D.bricks["dqf.music_lattice"].ops;
  const songOps = D.bricks["dqf.orbital_song"].ops;
  const coupleBrick = D.bricks["dqf.orbit_couple"];
  const orbWaveBrick = D.bricks["dqf.orbital_wave_transducer"];
  const galoisBrick = D.bricks["dqf.galois_dac"];
  const basePlateBrick = D.bricks["dqf.base_plate"];
  const bronzeCymBrick = D.bricks["dqf.bronze_cymbal_l2"];
  const polyStrBrick = D.bricks["dqf.poly_string_deck"];
  const vocalTractBrick = D.bricks["dqf.vocal_tract_l2"];
  const s31TurnBrick = D.bricks["dqf.s31_band_turnaround"];

  const d7Valve = wireOps.encodeTextToRosetta(
    "When chamber pressure climbs toward the ceiling gate, open the bypass valve to bleed excess heat back to baseline equilibrium.",
    "compact_d7"
  );
  const d6Standoff = wireOps.encodeTextToRosetta(
    "At the threshold gate, a lone guard braces against incoming load and holds rival vectors across a charged margin.",
    "full_d6"
  );
  const dbTurn = agentDb.ops.sendTurn(
    agentDb.datum(),
    "Before hostile surge traps the corridor, sever the link.",
    { skin: "electrical" }
  );
  const lzPack = lzBundle.encode({
    studio: "golden_lock",
    pair: [17, -12],
    unity: [5858, 2426, 1005, 711]
  });

  const wires = {
    wire_0xr5_pair_24_neg17: r5.encode([24, -17]),
    wire_0xd7_valve_hex: d7Valve.hexWire,
    wire_0xd6_standoff_fnv32: fnv1aHex32(d6Standoff.hexWire) + ":" + d6Standoff.hexWire.length,
    wire_0xdb_turn_frame0: dbTurn.frames[0],
    wire_0xdb_turn_tag16: dbTurn.tag16,
    wire_lz62_bundle_tag16: lzPack.tag16 + ":" + lzPack.packB
  };

  const styleDesc = styleBrick.encode(
    "Drop-D | 118 BPM | 4/4\nVerse: Dm - Bb - Gm - Dm\nChorus: Bb - F - C - Dm"
  );
  const patches = {
    DX1_seattle_stack: distOps.packPatchHex({ topology: 2, driveIdx: 5, midFocus: 2, cabBody: 3, sustainComp: 2 }),
    FX1_studio_split: fxOps.packPatchHex({ chorusMode: 2, delaySubdiv: 5, delayMix: 1, limiterMode: 2, routing: 1 }),
    CY1_seattle_16: cymOps.packPatchHex({ alloyDiameter: 1, bloomSwell: 1, decayIdx: 1, shimmerCut: 1, turbulence: 1, bellEdge: 0 }),
    AX1_boot_datum: arrOps.packPatchHex({ verseArpMode: 0, phraseArc8Mode: 0, fillEngineMode: 4, chugBuildLevel: 2, flareStyle: 0 }),
    BX1_triplet_energy: bxOps.packPatchHex({ doubleKickMode: 3, chorusCymbalEnergy: 2, partFreedomLevel: 2, interestFloorMode: 2, generatorMask3: 7 }),
    WX1_melody_first12: wxOps.packPatchHex({ writingMode: 3, poolSizeIdx: 2, activeTakeIdx: 0, contrastStrictness: 2, melodyContourBias: 0, lockMask2: 0 }),
    KX1_full_studio_wall: kxOps.packPatchHex({ guitarWallMode: 3, snareFlamRoom: 2, hatArticMode: 3, rideWashMode: 3, tomKickWeight: 3, roomGlueLevel: 2 }),
    LX1_climax_cushion: lxOps.packPatchHex({ vocalRole: 1, vowelTimbre: 0, ensembleWidth: 2, breathAndScoop: 1, syllabicPulse: 0, bandBlend: 1 }),
    YX1_intro_unplugged: yxOps.packPatchHex({ unpluggedRole: 1, acousticBody: 0, jangleAndCourse: 1, noirKeysBlend: 1, heavyContrastMode: 1, micWoodAir: 1 }),
    ZX1_chamber_palette: zxOps.packPatchHex({ celloMode: 1, hammondMode: 1, bassArticMode: 1, pluckTextureMode: 1, sectionStaging: 1, stereoRoomDepth: 1 }),
    HX1_studio_twin_solo: hxOps.packPatchHex({ harmonyRole: 2, harmonyInterval: 0, soloStyle: 1, earCandyMode: 3, stereoPlacement: 0, blendLevel: 1 }),
    LV1_alt_rock_singer: lvOps.packPatchHex({ leadRole: 2, vocalCharacter: 0, prosodySource: 0, articulation: 1, breathPhrasing: 0, mixPresence: 1 }),
    VC1_show_and_echo: vcOps.packPatchHex({ dojoMode: 1, octaveForgive: 1, coachStrictness: 1, confidenceGate: 2, guideVoice: 0, latencyCompIdx: 1 }),
    GW1_studio_nickel: gwOps.packPatchHex({ stringGauge: 1, pickMaterial: 2, bridgeWoodDamp: 1, pickupCoilVoicing: 0, doubleTrackMode: 1, sympatheticCoupling: 1 }),
    TB1_lead_riff_tab: tbOps.packPatchHex({ tuningMode: 0, tabTarget: 0, neckZonePref: 0, articLegendMode: 0, gridDensity: 0, capoFret: 0 }),
    TF1_neutral_bypass: tfOps.packPatchHex({ subThump: 1, bodyWood: 3, midBite: 2, fizzCut: 1, matchBlend: 0 }),
    IX1_channel_interest: ixOps.packPatchHex({ rhythmLevel: 2, chordToneLevel: 2, melodyHookLevel: 2, arrangementLevel: 2, fillLevel: 2, learnCoupling: 2 }),
    VX1_natural_riddle: vxOps.packPatchHex({ freedomLevel: 2, gravityPull: 2, cadenceMode: 1, rubGuard: 2, delayEcho: 1, limiterLook: 1 }),
    KT1_classic_twin: ktOps.packPatchHex({ circuit: 6, vessel: 0, castFlag: 1, terminal: 2, genreIdx: 0 }),
    PG1_studio_cockpit: pgOps.packPatchHex({ archetype: 0, cockpitCapIdx: 1, shaperColsIdx: 1, drawerPolicy: 0, feedbackPlacement: 0, mobileStackFirst: 1 }),
    RS1_hyper_wall_90s: rs1Ops.packPatchHex({ seedKind: 0, hyperVoicing: 0, snapBloom: 2, l12DriveBand: 2, resonatorBody: 1, galoisStereo: 1 }),
    OV1_saturated_wall_stack: ov1Ops.packPatchHex({ stackTopology: 1, bodyRecoil: 2, biteMoon: 3, primeGear: 1, l12Cushion: 2, stereoField: 2 }),
    SV1_ampeg_8x10_finger: sv1Ops.packPatchHex({ ampTopology: 0, cabRecoil: 2, pickClank: 1, sustainGear: 1, tubeCushion: 2, stereoField: 0 }),
    SB1_bench_kitter: sb1Ops.packPatchHex({ sieveMode: 0, unitSystem: 0, preloadBand: 1, kitProfile: 0, tumbleGuard: 1, driveAnchor: 1, recircAuto: 1 }),
    TX1_auto_synchro_2x: tx1Ops.packPatchHex({ clutchMode: 1, baseGearIdx: 0, prechargeIdx: 1, loadProfile: 1, subHarmBlend: 1, seamStrict: 1 }),
    DM1_infinite_two_ai: dm1Ops.packPatchHex({ topologyMode: 1, phaseLockReq: 2, rotorBasis: 1, ceilingBand: 2, erasureBus: 1, coalitionMode: 1 }),
    EX1_modular_fab_bench: ex1Ops.packPatchHex({ craftBias: 2, orderStyle: 2, cushionHabit: 2, voiceCadence: 1, repairThreshold: 2, metaphorPull: 1 }),
    RX1_reckless_sculpt: rx1Ops.packPatchHex({ recklessHeat: 3, keystoneMode: 1, sculptDepth: 2, bridgePull: 2, gritFloor: 1, antiCliche: 2 }),
    SX1_wire_heal: sfxOps.packPatchHex({ cueId: "wire_heal", tonicIdx: 2, gainIdx: 5 }),
    MX1_harvest_dropd: styleBrick.ops.packStyleHex(styleDesc),
    FBK1_six_section: fbkBrick.ops.packPatchHex({ votes: [1, 0, -1, 1, 0, 1], hasNotes: true, hasFeature: false })
  };

  function sealPcm(res) {
    const l = res.pcmL || res.left;
    const r = res.pcmR || res.right || l;
    return {
      frames: l.length,
      peak: res.peak !== undefined ? res.peak : res.peakInt24,
      hostFp: pcmOps.fingerprintPcm(l, r, 48000),
      exactLsbFnv32: exactSampleFnvHex32(l, r)
    };
  }

  const preview4 = songOps.render4BarPreviewInt24(
    {
      songIds: ["grunge_seattle_anthem"],
      genreId: "grunge_seattle",
      genreCode29: 271092897,
      bpmOverride: 240,
      riffSeed: [7, 5],
      progSeed: [-27, -17]
    },
    { distCode: 7082, fxCode: 9013, tonicHz: 147, gainBps: 7800 }
  );

  // Layer 0..3 Rosetta.txt Wave-Stack Golden Locks (0-LSB Rewind + Phi_s Householder Zero-Floor + Galois Stereo)
  const coupleProjA = new Int32Array(1024);
  const coupleProjB = new Int32Array(1024);
  let coupleRewindDelta = 0;
  for (let ct = 0; ct < 4; ct++) {
    const cInit = coupleBrick.ops.createCoupledOrbit({
      frameTag: "ORBIT_COUPLE_CMD",
      coupleTopology: ct,
      baseRatioNum: ct === 1 ? 1 : 11,
      baseRatioDen: ct === 1 ? 96 : 1200,
      chiralSign: (ct & 1) === 0 ? 1 : -1,
      weylSeed: 1009 + ct * 37
    });
    let cCur = cInit;
    for (let ci = 0; ci < 256; ci++) {
      cCur = coupleBrick.stepFwd(cCur);
      coupleProjA[ct * 256 + ci] = cCur.pressureA;
      coupleProjB[ct * 256 + ci] = cCur.pressureB;
    }
    for (let cr = 0; cr < 256; cr++) {
      cCur = coupleBrick.stepRev(cCur);
    }
    if (!D.deepEq(cCur, cInit)) coupleRewindDelta += 1;
  }

  const orbWaveA = new Int32Array(1024);
  const orbWaveB = new Int32Array(1024);
  let orbWaveRewindDelta = 0;
  for (let ot = 0; ot < 4; ot++) {
    const oInit = orbWaveBrick.ops.createOrbitFromSpec({
      frameTag: "ORBITAL_WAVE_SPEC",
      seedTopology: ot,
      ratioNum: ot === 2 ? 9 : 11,
      ratioDen: ot === 2 ? 100 : 1200,
      unitySplitBps4: [5858, 2426, 1005, 711]
    });
    const receipts = [];
    let oCur = oInit;
    for (let oi = 0; oi < 256; oi++) {
      const fwd = orbWaveBrick.stepFwd(oCur);
      oCur = fwd.state;
      receipts.push(fwd.receipt);
      orbWaveA[ot * 256 + oi] = oCur.waveA;
      orbWaveB[ot * 256 + oi] = oCur.waveB;
    }
    for (let orIdx = 255; orIdx >= 0; orIdx--) {
      oCur = orbWaveBrick.stepRev({ state: oCur, receipt: receipts[orIdx] });
    }
    if (!D.deepEq(oCur, oInit)) orbWaveRewindDelta += 1;
  }

  const chokedPlate = basePlateBrick.encode({
    frameTag: "BASE_PLATE_CMD",
    freqTenths: 5200,
    nSamples: 20000,
    sampleRate: 48000,
    decayQ14: 8192,
    stiffnessQ10: 540,
    bellGainQ10: 256,
    stickGainQ10: 760
  });
  const chokedHatL2 = bronzeCymBrick.encode({
    frameTag: "BRONZE_CYMBAL_CMD",
    articKind: 0,
    freqTenths: 4860,
    nSamples: 24000,
    sampleRate: 48000,
    chokeTau: 420
  });
  const polyChordL2 = galoisBrick.encode({
    frameTag: "Z2_RAIL_BUS",
    railA: polyStrBrick.encode(polyStrBrick.datum()).railA,
    railB: polyStrBrick.encode(polyStrBrick.datum()).railB,
    widthQ10: 640
  });
  const vocalDiphthongL2 = galoisBrick.encode({
    frameTag: "Z2_RAIL_BUS",
    railA: vocalTractBrick.encode(vocalTractBrick.datum()).railA,
    railB: vocalTractBrick.encode(vocalTractBrick.datum()).railB,
    widthQ10: 480
  });
  const s31Bus = s31TurnBrick.encode({
    frameTag: "S31_TURNAROUND_CMD",
    rootFreqTenths: 824,
    funnelId: 0,
    pulseSamples: 2400,
    sampleRate: 48000,
    l12DriveBand: 2,
    roomMixQ10: 220,
    widthQ10: 620
  });
  const s31StereoL3 = galoisBrick.encode(s31Bus);

  const pcm = {
    pcm_s20_fifth: sealPcm(mOps.renderVoicesInt24([2640, 3960], 320, "s20", 7800, 0)),
    pcm_alnico_tube_chord: sealPcm(mOps.renderVoicesInt24([1470, 2205, 2940], 280, "dqf_dist", 8500, 0, { distCode: 7082, velQ10: 940 })),
    pcm_snare_profile0: sealPcm(mOps.synthDrumVoiceInt24("snare", 8600, 12969, 0)),
    pcm_b20_cymbal_16: sealPcm(cymOps.renderCrashInt24(12969, 8400)),
    pcm_sfx_wire_heal: sealPcm(sfxOps.renderCueInt24({ cueId: "wire_heal", tonicIdx: 2, gainIdx: 5 })),
    pcm_orbital_song_4bar: {
      totalPulses: preview4.totalPulses,
      z12Fnv32: fnv1aHex32(preview4.plan.z12Packet),
      audio: sealPcm(preview4)
    },
    pcm_kx1_snare_flam: sealPcm(mOps.synthDrumVoiceInt24("snare_flam", 8600, 12969, 4)),
    pcm_l0_orbit_couple_4topo: {
      rewindDelta: coupleRewindDelta,
      exactLsbFnv32: exactSampleFnvHex32(coupleProjA, coupleProjB)
    },
    pcm_l1_orbital_wave_transducer_4topo: {
      rewindDelta: orbWaveRewindDelta,
      exactLsbFnv32: exactSampleFnvHex32(orbWaveA, orbWaveB)
    },
    pcm_l1_base_plate_zero_floor: {
      tailMaxAbs: chokedPlate.tailMaxAbs,
      nonlinearCount: chokedPlate.nonlinearCount,
      exactLsbFnv32: exactSampleFnvHex32(chokedPlate.railA, chokedPlate.railB)
    },
    pcm_l2_bronze_cymbal_choked_hat: {
      tailMaxAbs: chokedHatL2.tailMaxAbs,
      nonlinearCount: chokedHatL2.nonlinearCount,
      exactLsbFnv32: exactSampleFnvHex32(chokedHatL2.railA, chokedHatL2.railB)
    },
    pcm_l2_poly_string_and_vocal_tract: {
      polyString: sealPcm(polyChordL2),
      vocalTract: sealPcm(vocalDiphthongL2)
    },
    pcm_l3_s31_band_turnaround: sealPcm(s31StereoL3),
    pcm_tx1_synchro_auto_2x: sealPcm(tx1Ops.renderSynchroWaveInt24({ clutchMode: 1, baseGearIdx: 0, prechargeIdx: 1, loadProfile: 1, subHarmBlend: 1, seamStrict: 1 }, 2200, 12000))
  };

  return {
    schemaRev: 1,
    wires: wires,
    patches: patches,
    pcm: pcm
  };
}

function diffObjects(expected, actual, prefix, diffsOut) {
  if (expected === actual) return;
  if (
    !expected || !actual ||
    typeof expected !== "object" || typeof actual !== "object"
  ) {
    diffsOut.push(prefix + ": expected " + JSON.stringify(expected) + " !== actual " + JSON.stringify(actual));
    return;
  }
  const keys = Object.keys(expected);
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    diffObjects(expected[k], actual[k], prefix ? (prefix + "." + k) : k, diffsOut);
  }
  const aKeys = Object.keys(actual);
  for (let j = 0; j < aKeys.length; j++) {
    const ak = aKeys[j];
    if (!Object.prototype.hasOwnProperty.call(expected, ak)) {
      diffsOut.push((prefix ? (prefix + "." + ak) : ak) + ": unexpected new key " + JSON.stringify(actual[ak]));
    }
  }
}

function main() {
  const t0 = Date.now();
  const writeMode = process.argv.indexOf("--write") >= 0;
  const D = loadHeadlessDqf();
  const live = computeGoldenManifest(D);
  const dt = Date.now() - t0;

  const totalVectors =
    Object.keys(live.wires).length +
    Object.keys(live.patches).length +
    Object.keys(live.pcm).length;

  if (writeMode) {
    fs.writeFileSync(GOLDEN_PATH, JSON.stringify(live, null, 2) + "\n", "utf8");
    console.log("[DQF GOLDEN LOCK WRITTEN] " + GOLDEN_PATH + " (" + totalVectors + " deterministic vectors sealed in " + dt + " ms)");
    return 0;
  }

  if (!fs.existsSync(GOLDEN_PATH)) {
    console.error("[DQF GOLDEN LOCK FAIL] Missing " + GOLDEN_PATH + " — run `node tools/dqf_golden_lock.js --write` to initialize.");
    return 1;
  }

  const expected = JSON.parse(fs.readFileSync(GOLDEN_PATH, "utf8"));
  const diffs = [];
  diffObjects(expected, live, "", diffs);
  if (diffs.length > 0) {
    console.error("[DQF GOLDEN LOCK FAIL] " + diffs.length + " deterministic wire/PCM hash drift(s) detected (" + dt + " ms):");
    for (let i = 0; i < diffs.length; i++) {
      console.error("  - " + diffs[i]);
    }
    console.error("  -> If an intentional QSP or wire change altered output, inspect the diff and re-seal via `node tools/dqf_golden_lock.js --write`.");
    return 1;
  }

  console.log("[DQF GOLDEN LOCK PASS] " + totalVectors + "/" + totalVectors + " wire, Chiral16 patch & exact-LSB int24 PCM hashes verified (" + dt + " ms)");
  return 0;
}

process.exitCode = main();
