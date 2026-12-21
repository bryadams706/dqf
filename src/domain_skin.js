/* ============================================================================
 * @dqf/domain-skin (src/domain_skin.js) — Brick 5A
 * Multi-Domain Rosetta Noun/Verb & Telemetry Vocabulary Translator.
 * Translates canonical DQF opcodes (1..15, 68 sub-roles) and 24 core architecture
 * telemetry keys across 7 audience vocabularies:
 *   0: simple  (Plain Physical / Everyday)
 *   1: mech    (Mechanical / Hydrostatic / Thermal)
 *   2: ece     (Electrical / DSP / FPGA / RTL)
 *   3: cs      (Computer / Systems / Rollback / ECC)
 *   4: chem    (Chemistry / Valence / Reaction Coordinate)
 *   5: nt      (Number Theory / Quadratic Ring / Lattice)
 *   6: rosetta (Canonical Z[sqrt(2)] / Kinematic / ZLQ-12)
 * Enforces Outward Single-Discipline Front-Door Guardrail (GEMINI.md Sec. 2) via
 * optional `allowedSkins` lock (e.g. ["ece", "simple"] on AN-01).
 * Zero-Closure Factory (Worker-safe).
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfDomainSkinModule(root) {
  "use strict";

  function install_domain_skin(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }

    var SKIN_ORDER = ["simple", "mech", "ece", "cs", "chem", "nt", "rosetta"];

    var SKIN_META = {
      simple:  { idx: 0, id: "simple",  short: "Simple",        title: "Plain Physical (Everyday)" },
      mech:    { idx: 1, id: "mech",    short: "Mechanical",    title: "Mechanical & Hydrostatic" },
      ece:     { idx: 2, id: "ece",     short: "Electrical",    title: "Electrical / DSP / FPGA" },
      cs:      { idx: 3, id: "cs",      short: "Computer",      title: "Computer Systems & Netcode" },
      chem:    { idx: 4, id: "chem",    short: "Chemistry",     title: "Chemistry & Valence Orbit" },
      nt:      { idx: 5, id: "nt",      short: "Number Theory", title: "Algebraic Number Theory" },
      rosetta: { idx: 6, id: "rosetta", short: "Rosetta",       title: "Canonical DQF Rosetta" }
    };

    var OP_SYMBOLS = ["", "_", "#", "@", "/", "^", "~", ">", "!", "|", "$", "=", "+", "%", "?", "-"];
    var OP_GENS = [
      [1, 0],
      [2, -1], [3, 2], [17, 12], [4, 3], [6, 4], [9, 8], [15, 8], [8, 6], [12, 8], [-4, 3],
      [3, 2],  [6, 4], [3, -2],  [-4, 3], [-7, 5]
    ];

    // Primary Opcode Names (1..15) per Skin [simple, mech, ece, cs, chem, nt, rosetta]
    var OP_NAMES = {
      1:  ["ground",    "housing",   "ground-bus", "runtime",   "medium",     "datum-ring", "base"],
      2:  ["pattern",   "timing-cam","clock-grid", "schema",    "crystal",    "unit-grid",  "lattice"],
      3:  ["thing",     "rotor",     "register",   "node",      "center",     "anchor-elt", "anchor"],
      4:  ["helper",    "valve",     "coupler",    "adapter",   "catalyst",   "witness",    "wedge"],
      5:  ["buildup",   "pressure",  "slew-ramp",  "load",      "strain",     "norm-climb", "incline"],
      6:  ["flow",      "vibration", "waveform",   "stream",    "orbital",    "residue",    "spectrum"],
      7:  ["path",      "drive-line","trace",      "pipeline",  "pathway",    "vector",     "gradient"],
      8:  ["snap",      "latch",     "strobe",     "commit",    "cleavage",   "split-snap", "breaker"],
      9:  ["gate",      "bulkhead",  "comparator", "gateway",   "barrier",    "bound-gate", "interface"],
      10: ["drain",     "exhaust",   "shunt-sink", "drop-sink", "leaving-grp","zero-sink",  "becklin"],
      11: ["MATCH",     "COUPLE",    "PHASE-LOCK", "SYNC",      "BOND",       "CONGRUENT",  "MESH"],
      12: ["TURN",      "TORQUE",    "SLEW",       "COMMIT",    "PROMOTE",    "SCALE-UP",   "TORQUE"],
      13: ["MOVE",      "ACTUATE",   "ROUTE",      "EXECUTE",   "DISPLACE",   "STEP-FWD",   "LEVER"],
      14: ["HOLD",      "CUSHION",   "FILTER",     "VALIDATE",  "STABILIZE",  "BOUND-CHK",  "DAMPER"],
      15: ["CLEAR",     "BLEED",     "CLAMP",      "SHED",      "ELIMINATE",  "REDUCE",     "DIVERGE"]
    };

    // 68 Sub-Role Glosses (Ops 1..15 x SubRoles) across all 7 Skins
    // Indexed as SUB_GLOSS[opId][subIdx][skinIdx]
    var SUB_GLOSS = {
      1: [
        ["home-floor",    "bedplate",       "ground-plane",   "base-state",     "solvent-base",   "zero-datum",     "datum_base"],
        ["closed-room",   "sealed-chamber", "shielded-bay",   "sandbox-room",   "reaction-cell",  "bounded-coset",  "enclosure_room"],
        ["shared-lane",   "manifold-duct",  "shared-bus",     "shared-channel", "transfer-bath",  "quotient-rail",  "bus_medium"],
        ["open-ground",   "open-span",      "free-field",     "wide-network",   "bulk-phase",     "open-cone",      "terrain_span"]
      ],
      2: [
        ["steady-order",  "gear-train",     "grid-array",     "order-lattice",  "crystal-frame",  "ring-lattice",   "order_lattice"],
        ["steady-beat",   "cam-cycle",      "pll-clock",      "cycle-clock",    "period-shell",   "unit-orbit",     "cycle_clock"],
        ["house-rule",    "governor-spec",  "design-rule",    "policy-schema",  "selection-rule", "parity-law",     "policy_rule"],
        ["tracking-list", "index-plate",    "lookup-table",   "ledger-grid",    "stoich-table",   "residue-table",  "ledger_grid"]
      ],
      3: [
        ["core-piece",    "bearing-block",  "state-flipflop", "state-node",     "atom-core",      "lattice-point",  "state_anchor"],
        ["mover",         "prime-mover",    "driver-stage",   "active-agent",   "reactant-agent", "operator-node",  "agent_anchor"],
        ["spinner",       "flywheel-rotor", "phase-phasor",   "worker-loop",    "spin-rotor",     "pell-rotor",     "rotor_anchor"],
        ["solid-post",    "fixed-mount",    "pin-header",     "fixture-handle", "ligand-post",    "fixed-anchor",   "fixture_prop"],
        ["goal-point",    "target-stop",    "capture-latch",  "marked-target",  "electrophile",   "target-vertex",  "target_anchor"],
        ["whole-group",   "coupled-pack",   "bus-bundle",     "peer-cluster",   "complex-cluster","coset-group",    "group_anchor"]
      ],
      4: [
        ["pry-tool",      "lever-wedge",    "test-probe",     "cli-tool",       "reagent-probe",  "euclid-step",    "tool_wedge"],
        ["spoken-cue",    "pilot-signal",   "control-strobe", "command-prompt", "donor-cue",      "symbol-cue",     "speech_wedge"],
        ["flow-helper",   "bypass-valve",   "bus-transceiver","valve-adapter",  "phase-catalyst", "bridge-map",     "adapter_wedge"],
        ["side-entry",    "oblique-shim",   "shunt-tap",      "sidecar-hook",   "backside-attack","oblique-factor", "oblique_wedge"]
      ],
      5: [
        ["rising-push",   "cam-ramp",       "gain-ramp",      "backoff-ramp",   "energy-hill",    "exponent-ramp",  "phase_incline"],
        ["growing-risk",  "head-pressure",  "voltage-stress", "threat-surge",   "steric-clash",   "norm-pressure",  "pressure_incline"],
        ["heavy-load",    "axial-load",     "current-surge",  "load-surge",     "concentration",  "magnitude-load", "load_incline"],
        ["rising-heat",   "thermal-climb",  "junction-heat",  "thermal-load",   "enthalpy-climb", "shell-climb",    "thermal_incline"]
      ],
      6: [
        ["moving-wave",   "pressure-wave",  "carrier-wave",   "signal-stream",  "electron-cloud", "harmonic-mode",  "wave_spectrum"],
        ["cross-noise",   "viscous-shear",  "crosstalk-noise","jitter-shear",   "orbital-clash",  "parity-ripple",  "shear_spectrum"],
        ["carried-pack",  "fluid-charge",   "frame-burst",    "data-payload",   "solute-packet",  "limb-word",      "payload_spectrum"],
        ["word-stream",   "pulse-train",    "symbol-stream",  "token-stream",   "chain-sequence", "digit-tape",     "lexical_spectrum"]
      ],
      7: [
        ["forward-way",   "drive-vector",   "signal-path",    "forward-path",   "reaction-coord", "forward-ray",    "drive_gradient"],
        ["travel-route",  "guideway-track", "routing-lane",   "transit-route",  "migration-path", "walk-trajectory","transit_gradient"],
        ["link-line",     "hydraulic-line", "copper-trace",   "carrier-wire",   "sigma-bridge",   "edge-link",      "carrier_gradient"],
        ["aim-line",      "thrust-axis",    "target-phasor",  "target-vector",  "dipole-axis",    "norm-cone-ray",  "intent_gradient"]
      ],
      8: [
        ["safety-catch",  "detent-pawl",    "trip-latch",     "safety-latch",   "quench-trap",    "ceiling-guard",  "snap_breaker"],
        ["firm-lock",     "positive-lock",  "clocked-latch",  "atomic-commit",  "covalent-lock",  "exact-witness",  "commit_breaker"],
        ["sudden-break",  "shear-pin-snap", "crowbar-trip",   "hard-abort",     "bond-cleavage",  "branch-cut",     "rupture_breaker"],
        ["time-cutoff",   "stroke-limit",   "setup-deadline", "hard-deadline",  "half-life-cap",  "step-horizon",   "deadline_breaker"]
      ],
      9: [
        ["solid-wall",    "pressure-wall",  "isolation-wall", "firewall-guard", "steric-wall",    "domain-wall",    "barrier_interface"],
        ["check-gate",    "check-port",     "enable-gate",    "threshold-gate", "selectivity-pore","sieve-gate",    "gate_interface"],
        ["top-limit",     "relief-setpoint","rail-ceiling",   "ceiling-limit",  "saturation-cap", "safe-ceiling",   "limit_interface"],
        ["if-check",      "trip-condition", "mux-condition",  "branch-guard",   "equilibrium-if", "case-branch",    "if_interface"]
      ],
      10: [
        ["drain-out",     "sump-drain",     "ground-return",  "drain-sink",     "effluent-trap",  "remainder-sink", "exhaust_becklin"],
        ["waste-heat",    "heat-exhaust",   "thermal-via",    "excess-load",    "exotherm-vent",  "entropy-bleed",  "thermal_becklin"],
        ["quiet-rest",    "dead-volume",    "quiet-ground",   "null-sink",      "inert-pool",     "origin-zero",    "void_becklin"],
        ["relief-vent",   "blowoff-port",   "clamp-diode",    "backpressure-vent","quench-vent",  "overflow-vent",  "relief_becklin"]
      ],
      11: [
        ["LINE-UP",       "ALIGN",          "PHASE-ALIGN",    "ALIGN",          "ORIENT",         "ALIGN-BASIS",    "MESH_ALIGN"],
        ["JOIN",          "COUPLE",         "INDUCT-COUPLE",  "COUPLE",         "COORDINATE",     "PAIR-COUPLE",    "MESH_COUPLE"],
        ["CONVERT",       "TRANSDUCE",      "MIX-CONVERT",    "TRANSDUCE",      "ISOMERIZE",      "MAP-RING",       "MESH_TRANSDUCE"],
        ["LOCK-STEP",     "SYNCHRONIZE",    "PLL-LOCK",       "SYNC",           "CONCERT",        "CONGRUENCE-LOCK","MESH_SYNC"]
      ],
      12: [
        ["TURN-SIDEWAYS", "PIVOT",          "QUADRATURE-SHIFT","PIVOT",         "INVERT-CENTER",  "MULTIPLY-RHO",   "TORQUE_PIVOT"],
        ["BUILD",         "FABRICATE",      "SYNTHESIZE",     "CONSTRUCT",      "ASSEMBLE",       "COMPOSE",        "TORQUE_BUILD"],
        ["SAVE-IN",       "SEAT-FIRM",      "LATCH-WRITE",    "COMMIT",         "FIX-BOND",       "SEAL-STATE",     "TORQUE_COMMIT"],
        ["RAMP-UP",       "PRESSURIZE",     "SLEW-UP",        "ESCALATE",       "EXCITE",         "STEP-UP",        "TORQUE_CLIMB"]
      ],
      13: [
        ["TRIGGER",       "ACTUATE",        "STROBE",         "ACTUATE",        "INITIATE",       "APPLY-OP",       "LEVER_ACTUATE"],
        ["PUSH-ON",       "DRIVE",          "DRIVE-LINE",     "DRIVE",          "PROPAGATE",      "ITERATE",        "LEVER_DRIVE"],
        ["SEND-ALONG",    "CHANNEL",        "MUX-ROUTE",      "ROUTE",          "TRANSFER",       "DISPATCH",       "LEVER_ROUTE"],
        ["OPEN-UP",       "CRACK-OPEN",     "UNLATCH-GATE",   "UNLOCK",         "UNMASK",         "EXPAND-STEP",    "LEVER_OPEN"],
        ["SLIP-PAST",     "BYPASS",         "SHUNT-AROUND",   "BYPASS",         "TUNNEL-PAST",    "GLIDE-EVEN",     "LEVER_SLIP"],
        ["FIX-UP",        "RESEAT",         "SELF-HEAL",      "REPAIR",         "REANNEAL",       "CORRECT-BIT",    "LEVER_REPAIR"]
      ],
      14: [
        ["CHECK",         "GAUGE-CHECK",    "CRC-VERIFY",     "VERIFY",         "ASSAY",          "PROVE",          "DAMPER_VERIFY"],
        ["CUSHION",       "ACCUMULATE",     "FIFO-BUFFER",    "BUFFER",         "BUFFER-PH",      "HOLD-CARRY",     "DAMPER_BUFFER"],
        ["KEEP",          "RETAIN",         "HOLD-STATE",     "RETAIN",         "CHELATE",        "PRESERVE-INV",   "DAMPER_HOLD"],
        ["PROTECT",       "GUARD",          "ISOLATE",        "SHIELD",         "PROTECT-GROUP",  "BOUND-GUARD",    "DAMPER_SHIELD"],
        ["CALM-DOWN",     "DAMP-OUT",       "SETTLE-DC",      "SETTLE",         "EQUILIBRATE",    "CONVERGE",       "DAMPER_SETTLE"],
        ["ASK",           "PROBE",          "POLL-BUS",       "QUERY",          "TITRATE-PROBE",  "TEST-WITNESS",   "DAMPER_QUERY"]
      ],
      15: [
        ["PIN-SHUT",      "CLAMP-HARD",     "RAIL-CLAMP",     "THROTTLE",       "STERIC-LOCK",    "CLAMP-BOUND",    "DIVERGE_CLAMP"],
        ["STOP",          "SHUT-OFF",       "GATE-BLOCK",     "BLOCK",          "INHIBIT",        "REJECT",         "DIVERGE_BLOCK"],
        ["DRAIN-OFF",     "BLEED-OFF",      "SHUNT-DRAIN",    "SHED",           "VENT-GAS",       "DIVIDE-OUT",     "DIVERGE_DRAIN"],
        ["SPLIT-APART",   "UNCOUPLE",       "DECOUPLE",       "DECOUPLE",       "DISSOCIATE",     "FACTOR-SPLIT",   "DIVERGE_PART"],
        ["PEEL-AWAY",     "STRIP-DOWN",     "STRIP-HEADER",   "STRIP",          "DEPROTECT",      "PEEL-SHELL",     "DIVERGE_STRIP"],
        ["GIVE-WAY",      "YIELD-LOAD",     "DROP-LOAD",      "YIELD",          "RELAX-STATE",    "CONTRACT-STEP",  "DIVERGE_YIELD"]
      ]
    };

    // 24 System & Telemetry UI Keys (cat = 1) for [data-dqf-term="<key>"]
    var TERM_ORDER = [
      "skin_tap", "conn_tap", "mod_tap", "kern_tap",
      "l02_codec", "p0_glide", "p1_p4_snap", "p5_p6_unit", "p7_datum",
      "crc_v2", "d_snap", "l_rad", "norm_z2",
      "s20_fir", "preload_4142", "watchdog_135", "rewind_s38",
      "ecc_chiral16", "wire_d6", "wire_d7", "wire_d8", "wire_d8k", "wire_d8b", "zlq12_bus"
    ];

    var TERM_TABLE = {
      skin_tap:     ["Surface Naming (58.58%)",   "Outer Housing Bulk (58.58%)",  "I/O Pad Wrapper (58.58%)",     "Domain Surface Skin (58.58%)",  "Solvent Shell (58.58%)",      "Bulk Tap (2,-1) 5858 bps",    "(2,-1)\\ Skin Tap (5858 bps)"],
      conn_tap:     ["Linking Words (24.26%)",    "Fluid Couplings (24.26%)",     "Interconnect Routing (24.26%)","Protocol Connectors (24.26%)",  "Bridging Ligands (24.26%)",   "Buffer Tap (-4,3) 2426 bps",  "(-4,3)? Cushion Tap (2426 bps)"],
      mod_tap:      ["Detail Words (10.05%)",     "Trim Bias Shims (10.05%)",     "Gain / Bias Trim (10.05%)",    "Type Modifiers (10.05%)",       "Substituent Bias (10.05%)",   "Polar Tap (10,-7) 1005 bps",  "(10,-7)? Polar Tap (1005 bps)"],
      kern_tap:     ["Core Actions (7.11%)",      "Kinematic Core (7.11%)",       "Datapath Micro-Ops (7.11%)",   "Irreducible Kernel (7.11%)",    "Reaction Core (7.11%)",       "Seed Tap (-7,5) 711 bps",     "(-7,5)% Bare Seed (711 bps)"],
      l02_codec:    ["Two-Way Step Reducer",      "Reversible Gear Reducer",      "Bidirectional Shift-Add ALU",  "Zero-Snapshot State Codec",     "Reversible Pathway Map",      "Z[sqrt(2)] Euclidean Walk",   "L02 Syracuse P0..P7 Codec"],
      p0_glide:     ["Even Half-Step (P0)",       "Frictionless Glide (P0)",      "Wire-Swap + 1b Shift (P0)",    "Zero-Branch Halving (P0)",      "Concerted Glide (P0)",        "/(0,1) Dyadic Step (P0)",     "P0 Even /(0,1) Glide"],
      p1_p4_snap:   ["Corner Turn (P1..P4)",      "4-Quadrant Detent (P1..P4)",   "Quadrant Parity Add (P1..P4)", "4-Way Branch Snap (P1..P4)",    "Chiral Inversion (P1..P4)",   "Odd Coset Contraction",       "P1..P4 Odd Parity Snaps"],
      p5_p6_unit:   ["Gear Shift (P5/P6)",        "Pell Ratio Gear (P5/P6)",      "Unit Gain Multiply (P5/P6)",   "Scale Preserving Step (P5/P6)", "Resonance Shift (P5/P6)",     "Z[sqrt(2)] Unit Power",       "P5/P6 Unit Gears (3,-2)/(-1,1)"],
      p7_datum:     ["Zero Rest Point (0,0)",     "Dead-Center Datum (0,0)",      "Reset Ground (0,0)",           "Origin Sentinel (0,0)",         "Ground State (0,0)",          "Additive Identity (0,0)",     "P7 #@(0,0) Datum Halt"],
      crc_v2:       ["Smooth Half-Steps",         "Glide Count (CRC_v2)",         "Shift-Stage Count (v2)",       "Dyadic Halving Depth",          "Shell Symmetry Count",        "2-Adic Valuation (CRC_v2)",   "CRC_v2 (Count P0)"],
      d_snap:       ["Hard Turns",                "Detent Bends (D_snap)",        "Adder-Stage Count (D_snap)",   "Parity Branch Depth",           "Steric Bend Count",           "Odd Snap Depth (D_snap)",     "D_snap (Count P1..P4)"],
      l_rad:        ["Total Step Weight",         "Total Path Length (L_rad)",    "Critical Path Weight",         "Total Bit Complexity",          "Pathway Coordinate Length",   "Radical Length (CRC+2*D)",    "L_rad (CRC_v2 + 2*D_snap)"],
      norm_z2:      ["Exact Balance Score",       "Signed Preload Invariant",     "Quadratic Power Invariant",    "State Norm Invariant",          "Shell Cone Invariant",        "Algebraic Norm a^2 - 2b^2",   "N(a,b) = a^2 - 2*b^2"],
      s20_fir:      ["8-Step Motion Smoother",    "8-Piston Viscous Damper",      "24-Bit 8-Tap Reversible FIR",  "Zero-Drift Rollback Filter",    "8-Step Relaxation Buffer",    "Galois-Conjugate 8-Tap Sum",  "S20 dqf8TickDcZ2 Damper"],
      preload_4142: ["Safe Load Limit (41.42%)",  "Bearing Preload Cap (41.42%)", "Saturation Threshold (4142)",  "Congestion Ceiling (4142 bps)", "Steric Crowding Limit",       "Silver Ratio u = (-1,1)",     "(-1,1) 4142 bps Preload Cap"],
      watchdog_135: ["3-Step Safety Cutoff",      "3-Stroke Jam Breaker (135°)",  "3-Cycle Phase Watchdog (135°)","3-Hop Loop Breaker",            "3-Step Quench Guard",         "u^3 Octant Sign Flip (135°)", "Tick-3 (135°) PhaseWatchdog"],
      rewind_s38:   ["Exact Instant Rewind",      "Zero-Backlash Reverse",        "Division-Free Reverse ALU",    "0-Byte Snapshot Rollback",      "Microscopic Reversibility",   "Exact Preimage Replay",       "S38 Division-Free Rewind"],
      ecc_chiral16: ["1-Bit Self-Healing Seal",   "Self-Sealing Joint Tag",       "Single-Cycle 1-Bit ECC16",     "0-RTT Packet Self-Heal Tag",    "Chiral Parity Witness",       "Fermat (257, 65537) Tag16",   "Chiral16 / FermatECC16 Seal"],
      wire_d6:      ["Compact Step Tape (0xD6)",  "3-Bit Cam Tape (0xD6)",        "3-Bit Gate Bitstream (0xD6)",  "0xD6 Gate-Walk Frame",          "Pathway Step Code (0xD6)",    "3-Bit L02 Walk (0xD6)",       "0xD6 L02 3-Bit Gate Wire"],
      wire_d7:      ["Action-Only Code (0xD7)",   "Kinematic Opcode Tape (0xD7)", "Dual-Nibble Opcode Bus (0xD7)","0xD7 Compact Opcode Frame",     "Reaction Skeleton (0xD7)",    "8k+2 Nibble Lattice (0xD7)",  "0xD7 8k+2 Dual-Nibble Wire"],
      wire_d8:      ["Exact Text Packet (0xD8)",  "Full Spec Packet (0xD8)",      "Lossless Payload Frame (0xD8)","0xD8 Lossless LZ62 Frame",      "Full Formula Record (0xD8)",  "Bilingual Carrier (0xD8)",    "0xD8 Bilingual LZ62 Wire"],
      wire_d8k:     ["Scrubbed Role Text (0xD8-K)","Pure Linkage Spec (0xD8-K)",  "RTL Behavioral Spec (0xD8-K)", "0xD8-K Anonymized Role Wire",   "Generic Mechanism (0xD8-K)",  "15-Generator Word (0xD8-K)",  "0xD8-K Kinematic Text Wire"],
      wire_d8b:     ["Blind Story Riddle (0xD8-B)","Zero-Label Collision Prose",  "Black-Box Trajectory Text",    "0xD8-B Zero-Spoiler Wire",      "Blind Pathway Prose",         "Topology Equivalence Text",   "0xD8-B Bare (-7,5)% Wire"],
      zlq12_bus:    ["Symbol-Only Formula",       "Zero-Word Schematic",          "Symbolic Register Netlist",    "Zero-Letter State Packet",      "Symbolic Reaction Bracket",   "Pure Ring Bracket [ ... ]",   "ZLQ-12 Zero-Letter Packet"]
    };

    var TERM_INDEX = Object.create(null);
    for (var ti = 0; ti < TERM_ORDER.length; ti++) {
      TERM_INDEX[TERM_ORDER[ti]] = ti;
    }

    function resolveSkinIndex(skinIn) {
      if (typeof skinIn === "number") {
        var n = skinIn | 0;
        return (n >= 0 && n < SKIN_ORDER.length) ? n : 6;
      }
      var key = String(skinIn || "rosetta").toLowerCase().trim();
      if (SKIN_META[key]) return SKIN_META[key].idx;
      return 6;
    }

    function skinIdFromIndex(idx) {
      var i = idx | 0;
      return (i >= 0 && i < SKIN_ORDER.length) ? SKIN_ORDER[i] : "rosetta";
    }

    function opLabel(opId, skinIn) {
      var op = opId | 0;
      var sIdx = resolveSkinIndex(skinIn);
      var row = OP_NAMES[op];
      if (!row) return OP_NAMES[3][sIdx];
      return row[sIdx];
    }

    function subGloss(opId, subRole, skinIn) {
      var op = opId | 0;
      var sIdx = resolveSkinIndex(skinIn);
      var mat = SUB_GLOSS[op];
      if (!mat || !mat.length) return opLabel(3, sIdx);
      var sub = (subRole | 0);
      if (sub < 0 || sub >= mat.length) sub = 0;
      return mat[sub][sIdx];
    }

    function formatToken(opId, subRole, skinIn, bracketNouns) {
      var op = opId | 0;
      if (op <= 0 || op > 15) return ";";
      var g = subGloss(op, subRole, skinIn);
      var sym = OP_SYMBOLS[op];
      if (op >= 11) return g;
      return bracketNouns === false ? g : ("[" + g + " " + sym + "]");
    }

    function formatStream(codes, subs, skinIn) {
      var cArr = Array.isArray(codes) ? codes : [];
      var sArr = Array.isArray(subs) ? subs : [];
      var sIdx = resolveSkinIndex(skinIn);
      var out = [];
      for (var i = 0; i < cArr.length; i++) {
        var op = cArr[i] | 0;
        var sub = (i < sArr.length ? sArr[i] : 0) | 0;
        if (op === 0) out.push(";");
        else out.push(formatToken(op, sub, sIdx, true));
      }
      return out.join(" ").replace(/\s+;/g, ";");
    }

    function term(termKeyOrIdx, skinIn) {
      var sIdx = resolveSkinIndex(skinIn);
      var key = typeof termKeyOrIdx === "number"
        ? (TERM_ORDER[termKeyOrIdx | 0] || "")
        : String(termKeyOrIdx || "").trim();
      var row = TERM_TABLE[key];
      if (!row) return key;
      return row[sIdx];
    }

    // Bijective SISO Descriptor Codec:
    // Packs { skin (0..6), cat (0:OpSub | 1:Term), id, sub } <-> odd positive Int32 ((packed << 1) | 1)
    function encodeCoord(spec) {
      var s = spec || {};
      var sIdx = resolveSkinIndex(s.skin !== undefined ? s.skin : "rosetta");
      var cat = (s.cat === 1 || s.cat === "term" || s.term !== undefined) ? 1 : 0;
      var idNum = 0;
      var subNum = 0;
      if (cat === 1) {
        idNum = typeof s.term === "string"
          ? (TERM_INDEX[s.term] !== undefined ? TERM_INDEX[s.term] : -1)
          : (s.id | 0);
        if (idNum < 0 || idNum >= TERM_ORDER.length) {
          throw new RangeError("Unknown @dqf/domain-skin term id: " + String(s.term || s.id));
        }
      } else {
        idNum = (s.op !== undefined ? s.op : s.id) | 0;
        if (idNum < 1 || idNum > 15) {
          throw new RangeError("Out-of-range @dqf/domain-skin opId: " + idNum);
        }
        var maxSub = SUB_GLOSS[idNum].length;
        subNum = s.subRole !== undefined ? (s.subRole | 0) : (s.sub | 0);
        if (subNum < 0 || subNum >= maxSub) {
          throw new RangeError("Out-of-range subRole " + subNum + " for op " + idNum);
        }
      }
      var packed = ((sIdx & 7) << 12) | ((cat & 3) << 10) | ((idNum & 63) << 4) | (subNum & 15);
      return cleanZero((packed << 1) | 1);
    }

    function decodeCoord(codeIn) {
      var code = codeIn | 0;
      if ((code & 1) !== 1 || code < 1) {
        throw new Error("Invalid @dqf/domain-skin odd sentinel code.");
      }
      var packed = code >>> 1;
      var sIdx = (packed >>> 12) & 7;
      var cat = (packed >>> 10) & 3;
      var idNum = (packed >>> 4) & 63;
      var subNum = packed & 15;
      if (sIdx >= SKIN_ORDER.length) throw new Error("Out-of-range skin index in domain_skin decode.");
      var sId = SKIN_ORDER[sIdx];
      if (cat === 1) {
        if (idNum >= TERM_ORDER.length || subNum !== 0) {
          throw new Error("Invalid term coordinate in domain_skin decode.");
        }
        return { cat: 1, id: idNum, sub: 0, skin: sId };
      }
      if (cat !== 0 || idNum < 1 || idNum > 15 || subNum >= SUB_GLOSS[idNum].length) {
        throw new Error("Invalid opcode/subRole coordinate in domain_skin decode.");
      }
      return { cat: 0, id: idNum, sub: subNum, skin: sId };
    }

    function describeCoord(codeOrSpec) {
      var code = typeof codeOrSpec === "number" ? (codeOrSpec | 0) : encodeCoord(codeOrSpec);
      var d = decodeCoord(code);
      var sIdx = resolveSkinIndex(d.skin);
      if (d.cat === 1) {
        var tKey = TERM_ORDER[d.id];
        return {
          cat: 1, id: d.id, sub: 0, skinIdx: sIdx, skin: d.skin,
          key: tKey, symbol: "", text: TERM_TABLE[tKey][sIdx]
        };
      }
      return {
        cat: 0, id: d.id, sub: d.sub, skinIdx: sIdx, skin: d.skin,
        key: SUB_GLOSS[d.id][d.sub][6],
        symbol: OP_SYMBOLS[d.id],
        gen: OP_GENS[d.id],
        opName: OP_NAMES[d.id][sIdx],
        text: SUB_GLOSS[d.id][d.sub][sIdx]
      };
    }

    var optPortResolver = null;

    // Live DOM Skin Controller (Respects Outward Single-Discipline Lock via allowedSkins)
    function bindDomSkin(opts) {
      var cfg = opts || {};
      var allowed = Array.isArray(cfg.allowedSkins) && cfg.allowedSkins.length > 0
        ? cfg.allowedSkins.filter(function (k) { return Boolean(SKIN_META[k]); })
        : SKIN_ORDER.slice();
      if (!allowed.length) allowed = SKIN_ORDER.slice();

      var storageKey = cfg.storageKey === null ? "" : String(cfg.storageKey || "dqf_domain_skin_v1");
      var activeSkin = cfg.defaultSkin && allowed.indexOf(cfg.defaultSkin) !== -1
        ? cfg.defaultSkin
        : allowed[0];

      var stPort = optPortResolver ? optPortResolver("host.storage") : null;
      if (storageKey && stPort && stPort.ops && typeof stPort.ops.get === "function") {
        var saved = stPort.ops.get(storageKey, null);
        if (typeof saved === "string" && allowed.indexOf(saved) !== -1) activeSkin = saved;
      }

      function applyToDom(rootEl) {
        if (typeof document === "undefined") return activeSkin;
        var scope = rootEl || document;
        if (document.body) document.body.setAttribute("data-dqf-skin", activeSkin);
        var termNodes = scope.querySelectorAll("[data-dqf-term]");
        for (var i = 0; i < termNodes.length; i++) {
          var tk = termNodes[i].getAttribute("data-dqf-term");
          if (tk && TERM_TABLE[tk]) termNodes[i].textContent = TERM_TABLE[tk][resolveSkinIndex(activeSkin)];
        }
        var opNodes = scope.querySelectorAll("[data-dqf-op]");
        for (var j = 0; j < opNodes.length; j++) {
          var opAttr = Number(opNodes[j].getAttribute("data-dqf-op") || "0") | 0;
          var subAttr = opNodes[j].getAttribute("data-dqf-sub");
          if (opAttr >= 1 && opAttr <= 15) {
            opNodes[j].textContent = subAttr !== null && subAttr !== ""
              ? subGloss(opAttr, Number(subAttr) | 0, activeSkin)
              : opLabel(opAttr, activeSkin);
          }
        }
        if (cfg.selectEl && cfg.selectEl.value !== activeSkin) {
          cfg.selectEl.value = activeSkin;
        }
        if (cfg.badgeEl) {
          cfg.badgeEl.textContent = "Skin: " + SKIN_META[activeSkin].short;
        }
        return activeSkin;
      }

      function setSkin(nextId, silent) {
        var cand = String(nextId || "").toLowerCase().trim();
        if (allowed.indexOf(cand) === -1) return activeSkin;
        activeSkin = cand;
        var stPortSave = optPortResolver ? optPortResolver("host.storage") : null;
        if (storageKey && stPortSave && stPortSave.ops && typeof stPortSave.ops.set === "function") {
          try { stPortSave.ops.set(storageKey, activeSkin); } catch (_) {}
        }
        applyToDom();
        if (!silent && typeof cfg.onChange === "function") {
          cfg.onChange(activeSkin, SKIN_META[activeSkin]);
        }
        return activeSkin;
      }

      function cycleSkin() {
        var curPos = allowed.indexOf(activeSkin);
        var nextPos = (curPos + 1) % allowed.length;
        return setSkin(allowed[nextPos], false);
      }

      if (cfg.selectEl && typeof cfg.selectEl.addEventListener === "function") {
        if (cfg.populateSelect !== false && typeof document !== "undefined") {
          cfg.selectEl.innerHTML = "";
          for (var si = 0; si < allowed.length; si++) {
            var sid = allowed[si];
            var opt = document.createElement("option");
            opt.value = sid;
            opt.textContent = SKIN_META[sid].short + " — " + SKIN_META[sid].title;
            cfg.selectEl.appendChild(opt);
          }
          cfg.selectEl.value = activeSkin;
        }
        cfg.selectEl.addEventListener("change", function () {
          setSkin(cfg.selectEl.value, false);
        });
      }

      if (cfg.badgeEl && typeof cfg.badgeEl.addEventListener === "function") {
        cfg.badgeEl.addEventListener("click", function () { cycleSkin(); });
      }

      var keyHandler = null;
      if (cfg.shortcutKey !== false && typeof window !== "undefined" && typeof window.addEventListener === "function") {
        var targetKey = String(cfg.shortcutKey || "s").toLowerCase();
        keyHandler = function (e) {
          if (!e.altKey || e.ctrlKey || e.metaKey) return;
          if (String(e.key || "").toLowerCase() === targetKey) {
            e.preventDefault();
            cycleSkin();
          }
        };
        window.addEventListener("keydown", keyHandler);
      }

      applyToDom();

      return {
        getSkin: function () { return activeSkin; },
        getMeta: function () { return SKIN_META[activeSkin]; },
        allowedSkins: function () { return allowed.slice(); },
        setSkin: setSkin,
        cycle: cycleSkin,
        refresh: applyToDom,
        unbind: function () {
          if (keyHandler && typeof window !== "undefined") window.removeEventListener("keydown", keyHandler);
        }
      };
    }

    var skinBrick = {
      id: "dqf.domain_skin",
      doc: {
        summary: "644-coordinate bijective 7-skin audience vocabulary translator (simple, mech, ece, cs, chem, nt, rosetta).",
        in: "{ skin, op, subRole } or canonical data-dqf-term identifier",
        out: "target-discipline terminology label (with allowedSkins front-door lock)",
        guards: ["Keep all 7 skins bijectively collision-free across 15 opcodes + 68 sub-roles and lock outward AN-01..03 front doors to single-discipline allowedSkins."]
      },
      SKIN_ORDER: SKIN_ORDER,
      SKIN_META: SKIN_META,
      OP_SYMBOLS: OP_SYMBOLS,
      OP_GENS: OP_GENS,
      TERM_ORDER: TERM_ORDER,
      resolveSkinIndex: resolveSkinIndex,
      skinIdFromIndex: skinIdFromIndex,
      opLabel: opLabel,
      subGloss: subGloss,
      formatToken: formatToken,
      formatStream: formatStream,
      term: term,
      describe: describeCoord,
      bindDomSkin: bindDomSkin,
      datum: function () { return { cat: 0, id: 1, sub: 0, skin: "rosetta" }; },
      encode: encodeCoord,
      decode: decodeCoord,
      verify: function () {
        // Exhaustive bijection over all 7 skins x (68 op/subRoles + 24 telemetry terms) == 644 coordinates
        var count = 0;
        for (var s = 0; s < SKIN_ORDER.length; s++) {
          var sid = SKIN_ORDER[s];
          for (var op = 1; op <= 15; op++) {
            var rows = SUB_GLOSS[op];
            if (!rows || !OP_NAMES[op] || OP_NAMES[op].length !== 7) return false;
            for (var sub = 0; sub < rows.length; sub++) {
              if (rows[sub].length !== 7 || !rows[sub][s]) return false;
              var c0 = encodeCoord({ cat: 0, id: op, sub: sub, skin: sid });
              var d0 = decodeCoord(c0);
              var info0 = describeCoord(c0);
              if (d0.cat !== 0 || d0.id !== op || d0.sub !== sub || d0.skin !== sid || info0.text !== rows[sub][s]) {
                return false;
              }
              count++;
            }
          }
          for (var ti = 0; ti < TERM_ORDER.length; ti++) {
            var tk = TERM_ORDER[ti];
            if (!TERM_TABLE[tk] || TERM_TABLE[tk].length !== 7 || !TERM_TABLE[tk][s]) return false;
            var c1 = encodeCoord({ cat: 1, id: ti, sub: 0, skin: sid });
            var d1 = decodeCoord(c1);
            var info1 = describeCoord(c1);
            if (d1.cat !== 1 || d1.id !== ti || d1.sub !== 0 || d1.skin !== sid || info1.key !== tk || info1.text !== TERM_TABLE[tk][s]) {
              return false;
            }
            count++;
          }
        }
        if (count !== 644) return false;
        // Verify single-discipline front-door lock rejects cross-domain skin injection
        var locked = bindDomSkin({ allowedSkins: ["ece", "simple"], defaultSkin: "ece", storageKey: null, shortcutKey: false });
        locked.setSkin("chem", true);
        if (locked.getSkin() !== "ece") return false;
        locked.cycle();
        if (locked.getSkin() !== "simple") return false;
        return true;
      }
    };

    skinBrick.DEFAULT_SKIN = "rosetta";
    skinBrick.SKIN_IDS = SKIN_ORDER;
    skinBrick.ops = {
      DEFAULT_SKIN: "rosetta",
      SKIN_IDS: SKIN_ORDER,
      SKIN_ORDER: SKIN_ORDER,
      SKIN_META: SKIN_META,
      OP_SYMBOLS: OP_SYMBOLS,
      OP_GENS: OP_GENS,
      TERM_ORDER: TERM_ORDER,
      resolveSkinIndex: resolveSkinIndex,
      skinIdFromIndex: skinIdFromIndex,
      subGloss: subGloss,
      opLabel: opLabel,
      term: term,
      formatToken: formatToken,
      formatStream: formatStream,
      describe: describeCoord,
      bindDomSkin: bindDomSkin
    };

    DQF.defineBrick({
      id: "dqf.domain_skin",
      requires: [],
      optional: ["host.storage"],
      legacyAlias: "skin",
      doc: skinBrick.doc,
      datum: skinBrick.datum,
      create: function (ports) {
        optPortResolver = ports.optional;
        return skinBrick;
      }
    }, install_domain_skin);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_domain_skin);
  }
  if (root.DQF) root.DQF.install_domain_skin = install_domain_skin;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_domain_skin: install_domain_skin };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
