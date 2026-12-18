/* ============================================================================
 * @dqf/bare-prose (src/bare_prose.js) — Brick 4B
 * Deterministic Bare (-7,5)% Kinematic Prose Synthesizer, Exclusion Fence,
 * DQF-3 Hard-Banned Scrubber, Native S20 (dqf8TickDcZ2) 2-Channel Trajectory
 * Classifier (DC_bond, DC_strain), 8-Sector Z[zeta_8] Hinge Scorer (P0..P7),
 * 3-Act Arc Composer & Bijective Topology Tuple Codec.
 * Zero-Closure Factory (Worker-safe). Works in both 53-bit and ZInt builds.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfBareProseModule(root) {
  "use strict";

  function install_bare_prose(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }

    var CIRCUITS = ["P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7"];
    var VESSELS = ["A", "B", "C", "D"];
    var TERMINALS = ["T0", "T1", "T2", "T3"];

    // 18 Canonical Physical Motion Verbs (1-indexed codes 1..18, 5 bits each)
    var MOTION_VERBS = [
      "",
      "anchor",   // 1
      "brace",    // 2
      "press",    // 3
      "block",    // 4
      "clamp",    // 5
      "slip",     // 6
      "bypass",   // 7
      "nudge",    // 8
      "pivot",    // 9
      "place",    // 10
      "uncover",  // 11
      "yield",    // 12
      "vent",     // 13
      "settle",   // 14
      "align",    // 15
      "decouple", // 16
      "shield",   // 17
      "retain"    // 18
    ];

    var VERB_NAME_TO_CODE = Object.create(null);
    for (var vi = 1; vi < MOTION_VERBS.length; vi++) {
      VERB_NAME_TO_CODE[MOTION_VERBS[vi]] = vi;
    }

    // Z[sqrt(2)] generators for Fermat-65537 phase-rotor witness on verb codes
    var VERB_GENS = [
      [1, 0],
      [17, 12], [12, 8], [15, 8], [12, 8], [8, 6], [4, 3],
      [6, 4],   [3, -2], [6, 4],  [17, 12],[8, 6], [-7, 5],
      [-4, 3],  [3, 2],  [3, 2],  [-7, 5], [-4, 3],[17, 12]
    ];

    // DQF-3 Hard-Banned Tokens -> Safe Bare Kinematic Replacements
    var BANNED_MAP = {
      "wanted": "press",
      "feared": "brace",
      "wedge": "slip",
      "wedged": "clamp",
      "manifold": "chamber",
      "relief": "vent",
      "click": "latch",
      "clicked": "unlatch",
      "hiss": "vent",
      "hissed": "vent",
      "wait": "settle"
    };

    // Common sentence-initial words that are NOT proper names
    var COMMON_STARTERS = {
      "a":1,"an":1,"the":1,"this":1,"that":1,"these":1,"those":1,"my":1,"our":1,"your":1,"his":1,"her":1,"its":1,"their":1,
      "i":1,"we":1,"you":1,"he":1,"she":1,"they":1,"it":1,"one":1,"two":1,"three":1,"four":1,"five":1,"six":1,"seven":1,"eight":1,
      "all":1,"both":1,"each":1,"every":1,"neither":1,"nor":1,"no":1,"none":1,"nobody":1,"nothing":1,"someone":1,"everyone":1,
      "if":1,"when":1,"whenever":1,"while":1,"although":1,"though":1,"unless":1,"until":1,"before":1,"after":1,"once":1,"since":1,
      "during":1,"inside":1,"within":1,"outside":1,"at":1,"in":1,"on":1,"by":1,"for":1,"with":1,"without":1,"from":1,"into":1,
      "onto":1,"across":1,"through":1,"under":1,"beneath":1,"over":1,"between":1,"around":1,"against":1,"toward":1,"towards":1,
      "instead":1,"rather":1,"using":1,"facing":1,"stopping":1,"injecting":1,"validate":1,"verify":1,"open":1,"close":1,"build":1,
      "can":1,"could":1,"will":1,"would":1,"shall":1,"should":1,"may":1,"might":1,"must":1,"do":1,"does":1,"did":1,"is":1,"are":1,
      "what":1,"how":1,"why":1,"where":1,"who":1,"which":1,"hello":1,"hi":1,"hey":1,"greetings":1,"welcome":1,"thanks":1,"please":1,
      "okay":1,"yes":1,"maybe":1,"good":1,"great":1,"quiet":1,"single":1,"raw":1,"prior":1,"automated":1,"incoming":1,"first":1,
      "next":1,"then":1,"finally":1,"meanwhile":1,"later":1,"soon":1,"suddenly":1,"eventually":1,"together":1,"alone":1,"working":1,
      "after":1,"as":1,"years":1,"guided":1,"along":1
    };

    var PHATIC_SET = {
      "hello":1,"hi":1,"hey":1,"greetings":1,"welcome":1,"thanks":1,"thank":1,"please":1,
      "okay":1,"ok":1,"yes":1,"yeah":1,"sure":1,"cheers":1,"bye":1,"goodbye":1,"morning":1,"evening":1
    };

    // Map source verb stems & Rosetta verb sub-roles -> 18 Physical Motion Verbs
    var STEM_TO_MOTION = {
      "anchor":"anchor","pin":"anchor","mount":"anchor","install":"anchor","station":"anchor","ground":"anchor",
      "arrive":"anchor","return":"anchor","home":"anchor","dock":"anchor","land":"anchor",
      "keep":"retain","kept":"retain","retain":"retain","remember":"retain","know":"retain","knew":"retain","store":"retain","preserve":"retain","save":"retain",
      "brace":"brace","hold":"brace","held":"brace","grip":"brace","clutch":"brace","guard":"brace","validate":"brace","verify":"brace","check":"brace","audit":"brace","inspect":"brace","monitor":"brace","watch":"brace","steady":"brace","brake":"brace",
      "press":"press","push":"press","drive":"press","drove":"press","force":"press","pound":"press","hammer":"press","bark":"press","demand":"press","need":"press",
      "execute":"press","run":"press","ran":"press","strike":"press","struck":"press","hit":"press","fire":"press","shoot":"press","shot":"decouple","launch":"press","chase":"press","hunt":"press","pursue":"press",
      "climb":"press","rise":"press","rose":"press","escalate":"press","exceed":"press","inject":"press","declare":"press","speak":"press","spoke":"press",
      "block":"block","refuse":"block","deny":"block","reject":"block","bar":"block","fortify":"block","halt":"block","stop":"block","stall":"block","forbid":"block",
      "clamp":"clamp","beset":"clamp","surround":"clamp","hem":"clamp","siege":"clamp","corner":"clamp","lock":"clamp","jam":"clamp","trap":"clamp","seal":"clamp","freeze":"clamp","froze":"clamp","compress":"clamp","pack":"clamp","crush":"clamp","strangle":"clamp","smother":"clamp","squeeze":"clamp","lynch":"clamp","crack":"clamp",
      "slip":"slip","slide":"slip","slid":"slip","skid":"slip","thread":"slip","weave":"slip","wove":"slip","duck":"slip","sneak":"slip","snuck":"slip","feint":"slip","smuggle":"slip","infiltrate":"slip","sample":"nudge","probe":"nudge",
      "bypass":"bypass","skirt":"bypass","circumvent":"bypass","distract":"bypass","divert":"bypass","route":"pivot","forward":"pivot","transmit":"pivot","send":"pivot","sent":"pivot","switch":"pivot","sort":"pivot",
      "nudge":"nudge","tap":"nudge","test":"nudge","apply":"nudge","use":"nudge","trigger":"nudge","actuate":"nudge","seek":"nudge","want":"press",
      "pivot":"pivot","turn":"pivot","steer":"pivot","rotate":"pivot","swing":"pivot","swung":"pivot","twist":"pivot","redirect":"pivot","shift":"pivot","step":"pivot","walk":"pivot","travel":"pivot","move":"pivot","cross":"pivot","detour":"pivot","reroute":"pivot","grow":"pivot","grew":"pivot",
      "translate":"pivot","transduce":"pivot","convert":"pivot","build":"place","built":"place","create":"place","make":"place","made":"place","construct":"place","write":"place","wrote":"place","written":"place",
      "place":"place","set":"place","put":"place","lay":"place","laid":"place","stage":"place","deploy":"place","hand":"place","pass":"place","give":"place","gave":"place","gift":"place","offer":"place","commit":"place","board":"place","deliver":"place",
      "uncover":"uncover","expose":"uncover","reveal":"uncover","admit":"uncover","confess":"uncover","open":"uncover","unlock":"uncover","unlatch":"uncover","pry":"uncover","pried":"uncover","loosen":"uncover","release":"uncover","free":"uncover","clear":"uncover","fix":"uncover","heal":"uncover","repair":"uncover","restore":"uncover","recover":"uncover","wake":"uncover","woke":"uncover","awaken":"uncover","decode":"uncover","unpack":"uncover","parse":"uncover",
      "yield":"yield","lower":"yield","drop":"yield","soften":"yield","concede":"yield","relent":"yield","cut":"yield","reduce":"yield","fall":"yield","fell":"yield","sink":"yield","sank":"yield","fade":"yield",
      "vent":"vent","bleed":"vent","bled":"vent","drain":"vent","shed":"vent","strip":"vent","scrub":"vent","prune":"vent","peel":"vent","flush":"vent","exit":"vent",
      "settle":"settle","pause":"settle","rest":"settle","wait":"settle","accept":"settle","calm":"settle","queue":"settle","buffer":"settle","absorb":"settle",
      "align":"align","mesh":"align","blend":"align","mix":"align","fuse":"align","merge":"align","couple":"align","join":"align","combine":"align","unite":"align","reunite":"align","bind":"align","bound":"align","link":"align","match":"align","sync":"align","synchronize":"align","exchange":"align","trade":"align","share":"align","agree":"align","nod":"align","codraft":"align","co-draft":"align","reconcile":"align","collaborate":"align","assemble":"align","compile":"align","encode":"align","map":"align","lead":"align","led":"align","ring":"align","rang":"align","hear":"align","heard":"align","believe":"align",
      "decouple":"decouple","quit":"decouple","leave":"decouple","left":"decouple","depart":"decouple","part":"decouple","split":"decouple","separate":"decouple","isolate":"decouple","sever":"decouple","destroy":"decouple","shatter":"decouple","kill":"decouple","die":"decouple","died":"decouple","sacrifice":"decouple","flee":"decouple","fled":"decouple","escape":"decouple","abandon":"decouple","exile":"decouple","snap":"decouple","break":"decouple","broke":"decouple","collapse":"decouple","drift":"decouple","outgrow":"decouple","outgrew":"decouple","close":"decouple","shut":"decouple","slam":"decouple",
      "shield":"shield","protect":"shield","cushion":"shield","cover":"shield","shepherd":"shield","guide":"shield","shelter":"shield"
    };

    // ---- Lexical Impulse Sets for Native S20 (dqf8TickDcZ2) 2-Channel Trajectory ----

    // P1 (*1 45-deg Undercut): Requires EXPLICIT stealth / decoy / bypass / diversion tokens
    var STEALTH_P1_SET = {
      "slip":1,"slipped":1,"slipping":1,"bypass":1,"bypassed":1,"bypassing":1,"feint":1,"feinted":1,
      "stage":1,"staged":1,"staging":1,"distract":1,"distracted":1,"distraction":1,"decoy":1,"thread":1,"threaded":1,
      "sneak":1,"snuck":1,"smuggle":1,"smuggled":1,"infiltrate":1,"infiltrated":1,"circumvent":1,"skirt":1,"diversion":1,"disguise":1
    };

    // T3-Hard: Fatal, violent, or hostile irreversible severing (drives negative DC_bond & Hard Rupture)
    var HARD_RUPTURE_SET = {
      "kill":1,"killed":1,"killing":1,"shot":1,"shoot":1,"shooting":1,"die":1,"died":1,"dying":1,"dead":1,"death":1,"fatal":1,"fatally":1,"mortal":1,
      "crush":1,"crushed":1,"crushing":1,"lynch":1,"mercy":1,"merciful":1,"sacrifice":1,"sacrificed":1,"sever":1,"severed":1,"severing":1,
      "tragedy":1,"tragic":1,"arrest":1,"arrested":1,"exile":1,"exiled":1,"destroy":1,"destroyed":1,"shatter":1,"shattered":1,
      "ruin":1,"ruined":1,"doom":1,"doomed":1,"strangle":1,"strangled":1,"smother":1,"smothered":1,"murder":1,"executed":1
    };

    // T3-Drift: Bittersweet aging, outgrowing, fading, or deliberate threshold parting (no violent crush)
    var TEMPORAL_DRIFT_SET = {
      "grow":1,"grows":1,"grew":1,"grown":1,"outgrow":1,"outgrew":1,"outgrown":1,"year":1,"years":1,"older":1,"age":1,"aged":1,"aging":1,
      "fade":1,"fades":1,"faded":1,"fading":1,"memory":1,"memories":1,"drift":1,"drifted":1,"drifting":1,"apart":1,
      "depart":1,"departed":1,"part":1,"parted":1,"parting":1,"quit":1,"farewell":1,"childhood":1,"youth":1,"attachment":1
    };

    // T1: Earned mutual lock, resonance, synthesis, or restored belief
    var RESONANCE_T1_SET = {
      "align":1,"aligned":1,"aligning":1,"agree":1,"agreed":1,"agreement":1,"sync":1,"synced":1,"synchronize":1,"synchronized":1,
      "unite":1,"united":1,"uniting":1,"reunite":1,"reunited":1,"unanimity":1,"unanimous":1,"mesh":1,"meshed":1,"meshing":1,
      "codraft":1,"co-draft":1,"nod":1,"nodded":1,"reconcile":1,"reconciled":1,"handshake":1,"consensus":1,"converge":1,"converged":1,
      "harmony":1,"pact":1,"collaborate":1,"collaborated":1,"mutual":1,"fuse":1,"fused":1,"weld":1,"welded":1,"join":1,"joined":1,
      "ring":1,"rings":1,"rang":1,"hear":1,"hears":1,"heard":1,"believe":1,"believes":1,"believed":1,"gift":1,"restore":1,"restored":1
    };

    // T0: Safe baseline return, arrival home, or clean operational drain
    var SAFE_DRAIN_T0_SET = {
      "vent":1,"vented":1,"venting":1,"bleed":1,"bled":1,"bleeding":1,"drain":1,"drained":1,"shed":1,"shedding":1,
      "flush":1,"flushed":1,"prune":1,"pruned":1,"scrub":1,"scrubbed":1,"equilibrium":1,"baseline":1,"idle":1,"subside":1,"subsided":1,
      "cooldown":1,"calm":1,"calmed":1,"buffer":1,"buffered":1,"throttle":1,"throttled":1,"reset":1,"clear":1,"cleared":1,
      "arrive":1,"arrives":1,"arrived":1,"return":1,"returns":1,"returned":1,"home":1,"wake":1,"wakes":1,"woke":1,
      "deliver":1,"delivers":1,"delivered":1,"dock":1,"docks":1,"docked":1,"land":1,"lands":1,"landed":1,"safely":1,"safe":1,"rest":1
    };

    // T2: Charged standing floor / unresolved vigil / custody standoff
    var CHARGED_T2_SET = {
      "standoff":1,"stalemate":1,"deadlock":1,"siege":1,"beset":1,"menace":1,"vigil":1,"suspend":1,"suspended":1,
      "tense":1,"tension":1,"unresolved":1,"brace":1,"braced":1,"shield":1,"shielded":1,"custody":1,"indispensable":1,
      "leverage":1,"guard":1,"guarded":1,"withhold":1,"conceal":1,"concealed":1,"forbid":1,"forbidden":1,"hold":1,"held":1,"watch":1
    };

    // Adversarial Pursuit / Hostile Chasers (required before emitting "pursuit" / "encirclement" nouns)
    var PURSUIT_SET = {
      "chase":1,"chased":1,"chasing":1,"pursue":1,"pursued":1,"pursuing":1,"pursuit":1,"police":1,"posse":1,"mob":1,
      "hunter":1,"hunters":1,"hunt":1,"hunted":1,"hunting":1,"enemy":1,"enemies":1,"patrol":1,"patrols":1,
      "capture":1,"captured":1,"lynch":1,"ambush":1,"siege":1,"arrest":1,"arrested":1,"flee":1,"fled":1
    };

    // Environmental, Clock, Terrain, or Mechanical Transit Hazards (mid-act shear, NOT fatal bond rupture)
    var HAZARD_ENV_SET = {
      "midnight":1,"clock":1,"time":1,"deadline":1,"countdown":1,"ice":1,"icy":1,"snow":1,"snowy":1,"storm":1,"blizzard":1,
      "wind":1,"fog":1,"grade":1,"steep":1,"mountain":1,"bridge":1,"crack":1,"cracked":1,"cracking":1,"brake":1,"brakes":1,
      "pressure":1,"overload":1,"current":1,"rapids":1,"derail":1,"skid":1,"lost":1,"lose":1,"fall":1,"fell":1,"broken":1,"snapped":1
    };

    // Transit / Vehicle / Route / Schedule Context (switches single-agent role gloss to "guiding operator")
    var TRANSIT_SET = {
      "train":1,"locomotive":1,"railcar":1,"coach":1,"ship":1,"vessel":1,"boat":1,"craft":1,"aircraft":1,"shuttle":1,
      "vehicle":1,"convoy":1,"route":1,"ticket":1,"schedule":1,"timetable":1,"helm":1,"track":1,"tracks":1,"rail":1,"rails":1,
      "platform":1,"aboard":1,"board":1,"boards":1,"boarded":1,"conductor":1,"pilot":1,"captain":1,"driver":1,"navigator":1,
      "passenger":1,"passengers":1,"journey":1,"voyage":1,"expedition":1
    };

    // P6: Acute containment / accidental over-clamp / hostile pocket
    var PRESSURE_P6_SET = {
      "accidental":1,"accidentally":1,"panic":1,"panicked":1,"clamp":1,"clamped":1,"crush":1,"crushed":1,"grip":1,
      "struggle":1,"struggling":1,"corner":1,"cornered":1,"trap":1,"trapped":1,"beset":1,"siege":1,"surround":1,"surrounded":1,
      "posse":1,"mob":1,"lynch":1,"menace":1,"compress":1,"compressed":1,"overwhelm":1,"overwhelmed":1
    };

    // Cast Geometry Archetype Markers
    var DYAD_SET = {
      "two":1,"pair":1,"both":1,"partner":1,"partners":1,"companion":1,"companions":1,"friend":1,"friends":1,
      "brother":1,"brothers":1,"sister":1,"sisters":1,"caretaker":1,"guardian":1,"mentor":1,"ward":1,"duo":1
    };
    var CREW_SET = {
      "we":1,"our":1,"crew":1,"team":1,"unit":1,"group":1,"band":1,"survivors":1,"workers":1,"passengers":1,
      "jurors":1,"voices":1,"members":1,"company":1,"squad":1,"crowd":1,"council":1,"nodes":1,"peers":1
    };
    var RIVAL_SET = {
      "rival":1,"rivals":1,"opposing":1,"adversary":1,"opponent":1,"opponents":1,"enemy":1,"enemies":1,
      "faction":1,"factions":1,"challenger":1,"versus":1,"contest":1,"dispute":1,"duel":1
    };

    // 3-Variant Phrase Banks (Indexed deterministically via (chiral16 + clauseIdx) % 3)
    var VESSEL_BANK = {
      A: {
        lead: ["Within a sealed enclosure", "Inside a bounded chamber", "Within a self-contained station"],
        mid: ["the enclosed workspace", "the sealed interior frame", "the bounded station floor"]
      },
      B: {
        lead: ["At a selective threshold gate", "Across a guarded checkpoint", "Along a gated boundary pass"],
        mid: ["the guarded inspection pass", "the selective threshold boundary", "the outer verification gate"]
      },
      C: {
        lead: ["Inside a narrowing clearance margin", "Within a tightening pressure pocket", "Inside a converging load corridor"],
        mid: ["the shrinking clearance margin", "the tightening containment pocket", "the converging load corridor"]
      },
      D: {
        lead: ["Across an open transit corridor", "Along an exposed route span", "Across a wide shared range"],
        mid: ["the open transit corridor", "the exposed route span", "the shared forward range"]
      }
    };

    var CAST_BANK = {
      solitary: [
        "a solitary custodian",
        "a lone anchored operator",
        "a single stationed guardian"
      ],
      transit_operator: [
        "a guiding transit operator",
        "a route operator at the controls",
        "a scheduled carrier guide"
      ],
      dyad: [
        "an asymmetric partner dyad",
        "a mismatched two-body pairing",
        "a guiding custodian and an uncertain companion"
      ],
      rivals: [
        "rival counter-anchors",
        "opposing directional camps",
        "contested boundary factions"
      ],
      crew: [
        "a coordinated working crew",
        "a coupled multi-voice assembly",
        "a guided cluster of peer agencies"
      ]
    };

    var MOTION_INFINITIVE = {
      "anchor": "anchor a durable foothold",
      "retain": "retain quiet custodial resonance",
      "brace": "brace against incoming strain",
      "press": "press forward along the primary rail",
      "block": "block direct frontal passage",
      "clamp": "clamp inward across the margin",
      "slip": "slip an oblique probe beneath the guard",
      "bypass": "bypass the congested frontal barrier",
      "nudge": "nudge a compact fulcrum point",
      "pivot": "pivot sideways onto a clear rail",
      "place": "place a tangible token into custody",
      "uncover": "uncover a timely recovery path",
      "yield": "yield rigid counter-pressure",
      "vent": "vent excess accumulated load",
      "settle": "settle deferred motion into steady cadence",
      "align": "align separate tracks into shared resonance",
      "decouple": "decouple the contested bond",
      "shield": "shield the exposed traveler from cross-shear"
    };

    // Participial Terminal Tail Variants (3 per T0..T3 + T3-Drift for 2-sentence Tier-2 synthesis)
    var TERMINAL_TAILS = {
      T0: [
        "returning the active carrier safely back to baseline equilibrium.",
        "draining residual strain until the route settles cleanly at baseline.",
        "restoring safe clearance so the local floor resets without lockup."
      ],
      T1: [
        "bringing the interacting tracks into an earned, enduring phase resonance.",
        "locking the converging streams into mutual, zero-drift synchrony.",
        "sealing a durable, resonant alignment after clearing the trial."
      ],
      T2: [
        "holding opposing pressures suspended across a charged standing floor.",
        "leaving counter-forces balanced in tense, unresolved equilibrium.",
        "preserving an unyielding vigil across a charged boundary standoff."
      ],
      T3_HARD: [
        "severing the untenable bond in an irreversible terminal parting.",
        "breaking contact permanently to forestall a harsher external crush.",
        "executing a final, irreversible separation under acute confinement."
      ],
      T3_DRIFT: [
        "gradually decoupling shared paths across time while one anchor quietly retains the core resonance.",
        "allowing parallel trajectories to drift apart gently as inward memory preserves the enduring signal.",
        "loosening the outgrown coupling over time without hostile clash while quiet resonance endures."
      ]
    };

    // Full Beat-3 Climax Sentences (3 per T0..T3 + T3-Drift for 3-Act Synthesis)
    var ACT3_CLIMAX_BANK = {
      T0: [
        "On the homeward leg, steady recovery acts to {V3} and return the stressed carrier safely to a quiet baseline floor.",
        "In the closing stroke, controlled pathways open to {V3}, restoring safe arrival and zero-preload equilibrium across {MID}.",
        "Once peak shear clears the threshold, the system moves to {V3} and settle cleanly back onto its home baseline."
      ],
      T1: [
        "At the closing destination, timely completion acts to {V3}, returning the travelers safely while sealing an enduring inward resonance.",
        "In the final convergence, cooperating agencies move to {V3} and lock a durable, resonant alignment across {MID}.",
        "After clearing the hazard window across {MID}, the aligned tracks act to {V3} into lasting, earned synchrony."
      ],
      T2: [
        "At the closing boundary, counter-anchors act to {V3}, holding rival forces suspended across a charged, unresolved standing floor.",
        "Rather than yielding custody across {MID}, the stationed guard moves to {V3} and maintain a tense, unyielding standoff.",
        "In the final posture, opposing vectors brace to {V3}, freezing the contested corridor in a charged equilibrium."
      ],
      T3_HARD: [
        "Before external pursuit can close the trap across {MID}, a decisive final stroke acts to {V3}, severing the bond in an irreversible protective parting.",
        "Confronted by an inescapable squeeze inside {MID}, the closing action moves to {V3} and execute a permanent, irreversible rupture.",
        "At the terminal margin, a swift sacrificial cut acts to {V3}, ending the entanglement cleanly before surrounding forces slam shut."
      ],
      T3_DRIFT: [
        "Across the closing horizon, gradual temporal drift acts to {V3}, decoupling shared paths over time while one anchor quietly retains the core resonance.",
        "As shared proximity loosens across {MID}, diverging trajectories gently {V3} while a solitary custodian preserves the enduring signal.",
        "In the final cadence, time widens the gap so former companions softly {V3}, leaving quiet inward resonance intact without hostile rupture."
      ]
    };

    function pick3(arr, seed16, offset) {
      var idx = ((seed16 >>> 0) + (offset >>> 0)) % arr.length;
      return arr[idx];
    }

    // Pure-integer deterministic CRC16-CCITT ^ 0x8081 seed over rawText (zero Math.random)
    function computeTextSeed16(str) {
      var s = String(str || "");
      var crc = 32897; // 0x8081
      for (var i = 0; i < s.length; i++) {
        var b = s.charCodeAt(i) & 255;
        crc = (crc ^ (b << 8)) & 65535;
        for (var bit = 0; bit < 8; bit++) {
          if ((crc & 32768) !== 0) {
            crc = ((crc << 1) ^ 4129) & 65535;
          } else {
            crc = (crc << 1) & 65535;
          }
        }
      }
      return crc >>> 0;
    }

    // ---- Native S20 24-Bit 8-Tap Galois-Conjugate Causal Damper & Z[sqrt(2)] Comparator ----
    // Uses @dqf/pll-stencil (dqf8TickDcZ2) & @dqf/z2-alu (cmpZ2) when installed, with bit-identical 24-bit fallback.
    function evalS20Fir8(ampsWindow) {
      if (DQF.pll && typeof DQF.pll.dqf8TickDcZ2 === "function") {
        return DQF.pll.dqf8TickDcZ2(ampsWindow);
      }
      var start = Math.max(0, ampsWindow.length - 8);
      var dcA = 0, dcB = 0;
      for (var i = start; i < ampsWindow.length; i++) {
        var amp = Math.trunc(ampsWindow[i]);
        var na = 4 * dcB - 2 * dcA + 3 * amp;
        var nb = 2 * dcA - 2 * dcB - 2 * amp;
        dcA = na;
        dcB = nb;
      }
      return [cleanZero(dcA), cleanZero(dcB)];
    }

    function cmpZ2PairInt(a, b, c, d) {
      if (DQF.z2 && typeof DQF.z2.cmpZ2 === "function") {
        return DQF.z2.cmpZ2(a, b, c, d);
      }
      var da = Math.trunc(a) - Math.trunc(c);
      var db = Math.trunc(b) - Math.trunc(d);
      if (da === 0 && db === 0) return 0;
      if (da >= 0 && db >= 0) return 1;
      if (da <= 0 && db <= 0) return -1;
      var lhs = da * da;
      var rhs = 2 * db * db;
      if (lhs === rhs) return 0;
      if (da > 0) return lhs > rhs ? 1 : -1;
      return lhs > rhs ? -1 : 1;
    }

    function clampAmp20(v) {
      var n = Math.trunc(v);
      return n > 20 ? 20 : (n < -20 ? -20 : cleanZero(n));
    }

    function stripEdgePunct(s) {
      return String(s || "").replace(/^[^A-Za-z0-9$]+|[^A-Za-z0-9'\u2019-]+$/g, "");
    }

    function stemTokenLower(rawWord) {
      var w = stripEdgePunct(rawWord).replace(/(?:'s|\u2019s|s'|s\u2019)$/i, "").toLowerCase();
      if (!w) return "";
      if (STEM_TO_MOTION[w]) return w;
      if (w.length > 4 && w.slice(-3) === "ing") {
        var b1 = w.slice(0, -3);
        if (STEM_TO_MOTION[b1]) return b1;
        if (STEM_TO_MOTION[b1 + "e"]) return b1 + "e";
        if (b1.length > 2 && b1.charAt(b1.length - 1) === b1.charAt(b1.length - 2) && STEM_TO_MOTION[b1.slice(0, -1)]) {
          return b1.slice(0, -1);
        }
      }
      if (w.length > 4 && w.slice(-2) === "ed") {
        var b2 = w.slice(0, -2);
        if (STEM_TO_MOTION[b2]) return b2;
        if (STEM_TO_MOTION[w.slice(0, -1)]) return w.slice(0, -1);
        if (b2.slice(-1) === "i" && STEM_TO_MOTION[b2.slice(0, -1) + "y"]) return b2.slice(0, -1) + "y";
        if (b2.length > 2 && b2.charAt(b2.length - 1) === b2.charAt(b2.length - 2) && STEM_TO_MOTION[b2.slice(0, -1)]) {
          return b2.slice(0, -1);
        }
      }
      if (w.length > 4 && w.slice(-2) === "es") {
        if (STEM_TO_MOTION[w.slice(0, -2)]) return w.slice(0, -2);
        if (w.slice(-3) === "ies" && STEM_TO_MOTION[w.slice(0, -3) + "y"]) return w.slice(0, -3) + "y";
      }
      if (w.length > 3 && w.slice(-1) === "s" && w.slice(-2) !== "ss") {
        if (STEM_TO_MOTION[w.slice(0, -1)]) return w.slice(0, -1);
      }
      return w;
    }

    function scrubBannedProse(text) {
      var out = String(text || "");
      var keys = Object.keys(BANNED_MAP);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var rx = new RegExp("\\b" + k + "\\b", "gi");
        out = out.replace(rx, function (m) {
          var rep = BANNED_MAP[k];
          if (m.charAt(0) === m.charAt(0).toUpperCase()) {
            return rep.charAt(0).toUpperCase() + rep.slice(1);
          }
          return rep;
        });
      }
      out = out.replace(/\b(?:zero|one\s+hundred\s+(?:and\s+)?eighty|0|180)\s*[-]?\s*(?:deg(?:rees?)?)\b/gi, "head-on");
      out = out.replace(/\b(?:forty-five|ninety|one\s+hundred\s+(?:and\s+)?thirty-five|\d+)\s*[-]?\s*(?:deg(?:rees?)?)\b/gi, "sideways");
      out = out.replace(/\(\s*-?\d+\s*,\s*-?\d+\s*\)/g, "");
      out = out.replace(/\s{2,}/g, " ").trim();
      return out;
    }

    function collectExclusionFence(rawText, nouns) {
      var fence = [];
      var seen = Object.create(null);
      function pushFence(tok) {
        var clean = stripEdgePunct(tok).replace(/(?:'s|\u2019s|s'|s\u2019)$/i, "");
        if (!clean || clean.length < 2) return;
        var key = clean.toLowerCase();
        if (seen[key]) return;
        seen[key] = 1;
        fence.push(clean);
      }

      var rawWords = String(rawText || "").trim() ? String(rawText || "").trim().split(/\s+/) : [];
      var atStart = true;
      for (var i = 0; i < rawWords.length; i++) {
        var orig = rawWords[i];
        var endsSent = /[.!?:;][\x22\x27\u201D\u2019)\]]*$/.test(orig);
        var quotesLead = /^[\x22\x27\u201C\u2018(]/.test(orig);
        var clean = stripEdgePunct(orig);
        var stem = clean.replace(/(?:'s|\u2019s|s'|s\u2019)$/i, "");
        var lw = stem.toLowerCase();
        if (!stem) {
          if (endsSent) atStart = true;
          continue;
        }
        var isPoss = /(?:'s|\u2019s|s'|s\u2019)$/i.test(clean);
        var hasDigitOrSym = /[0-9$%]/.test(orig);
        var isAllCapsAcronym = /^[A-Z0-9-]{2,}$/.test(stem);
        var isMidCap = (!atStart && !quotesLead && /^[A-Z]/.test(stem));
        var isUncommonStartCap = ((atStart || quotesLead) && /^[A-Z]/.test(stem) && !COMMON_STARTERS[lw] && !STEM_TO_MOTION[stemTokenLower(stem)]);
        if (BANNED_MAP[lw] || hasDigitOrSym || isAllCapsAcronym || isMidCap || isPoss || isUncommonStartCap) {
          pushFence(stem);
        }
        atStart = endsSent;
      }

      var nList = Array.isArray(nouns) ? nouns : [];
      for (var ni = 0; ni < nList.length; ni++) {
        var parts = String(nList[ni].src || "").split(/\s+/);
        for (var pi = 0; pi < parts.length; pi++) {
          var pw = parts[pi];
          var plw = pw.toLowerCase();
          if (pw.length >= 4 && !COMMON_STARTERS[plw] && !PHATIC_SET[plw]) pushFence(pw);
        }
      }
      return fence;
    }

    function mapVerbToMotion(vEntry) {
      var stem = stemTokenLower(vEntry.src || "");
      if (stem && STEM_TO_MOTION[stem]) return STEM_TO_MOTION[stem];
      var role = String(vEntry.role || "").toLowerCase();
      var roleParts = role.split("_");
      for (var i = roleParts.length - 1; i >= 0; i--) {
        if (STEM_TO_MOTION[roleParts[i]]) return STEM_TO_MOTION[roleParts[i]];
      }
      var sym = vEntry.sym || "";
      if (sym === "=") return "align";
      if (sym === "+") return "pivot";
      if (sym === "%") return "nudge";
      if (sym === "?") return "brace";
      if (sym === "-") return "vent";
      return "pivot";
    }

    function splitParagraphs(rawText) {
      var blocks = String(rawText || "").split(/\r?\n\s*\r?\n+/);
      var out = [];
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i].trim();
        if (b) out.push(b);
      }
      return out;
    }

    function splitClauses(rawText) {
      var norm = String(rawText || "").replace(/\r?\n+/g, " ").trim();
      if (!norm) return [];
      var matches = norm.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [norm];
      var out = [];
      for (var i = 0; i < matches.length; i++) {
        var sub = matches[i].split(/\s*;\s*/);
        for (var j = 0; j < sub.length; j++) {
          var s = sub[j].trim();
          if (s) out.push(s);
        }
      }
      return out;
    }

    function splitSentences(rawText) {
      var paras = splitParagraphs(rawText);
      var sents = [];
      for (var p = 0; p < paras.length; p++) {
        var m = paras[p].replace(/\r?\n+/g, " ").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
        for (var i = 0; i < m.length; i++) {
          var st = m[i].trim();
          if (st) sents.push(st);
        }
      }
      return sents;
    }

    function extractClauseWordsLower(clauseStr) {
      var raw = String(clauseStr || "").trim();
      if (!raw) return [];
      var parts = raw.split(/\s+/);
      var out = [];
      for (var i = 0; i < parts.length; i++) {
        var cl = stripEdgePunct(parts[i]).replace(/(?:'s|\u2019s|s'|s\u2019)$/i, "").toLowerCase();
        if (cl) out.push(cl);
      }
      return out;
    }

    function extractSpanMotionVerbs(spanWords) {
      var found = [];
      for (var i = 0; i < spanWords.length; i++) {
        var w = spanWords[i];
        if (COMMON_STARTERS[w] && !STEM_TO_MOTION[w]) continue;
        var st = stemTokenLower(w);
        var mv = STEM_TO_MOTION[w] || (st ? STEM_TO_MOTION[st] : "");
        if (mv && found.indexOf(mv) === -1) found.push(mv);
      }
      return found;
    }

    function countSetHits(words, dict) {
      var cnt = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        var st = stemTokenLower(w);
        if (dict[w] || (st && dict[st])) cnt++;
      }
      return cnt;
    }

    function detectCastArchetype(earlyWords, transitHits) {
      var dyadHits = countSetHits(earlyWords, DYAD_SET);
      var crewHits = countSetHits(earlyWords, CREW_SET);
      var rivalHits = countSetHits(earlyWords, RIVAL_SET);
      if (dyadHits > 0 && dyadHits >= crewHits && dyadHits >= rivalHits) return "dyad";
      if (rivalHits > 0 && rivalHits >= crewHits) return "rivals";
      if (crewHits > 0) return "crew";
      return transitHits > 0 ? "transit_operator" : "solitary";
    }

    function dedupeSentences(proseStr) {
      var sents = String(proseStr || "").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
      var seen = Object.create(null);
      var kept = [];
      for (var i = 0; i < sents.length; i++) {
        var s = sents[i].trim();
        if (!s) continue;
        var key = s.toLowerCase();
        if (!seen[key]) {
          seen[key] = 1;
          kept.push(s);
        }
      }
      return kept.join(" ");
    }

    // ---- Bijective SISO Topology Codec: { tier, circuit, vessel, terminal, verbCodes } <-> [a, b] ----
    function normalizeSpec(spec) {
      var s = spec || {};
      var tier = Math.max(0, Math.min(2, Math.trunc(s.tier || 0)));
      var cIdx = typeof s.circuit === "number" ? (s.circuit & 7) : Math.max(0, CIRCUITS.indexOf(String(s.circuit || "P0")));
      var vIdx = typeof s.vessel === "number" ? (s.vessel & 3) : Math.max(0, VESSELS.indexOf(String(s.vessel || "A")));
      var tIdx = typeof s.terminal === "number" ? (s.terminal & 3) : Math.max(0, TERMINALS.indexOf(String(s.terminal || "T0")));
      var rawCodes = Array.isArray(s.verbCodes) ? s.verbCodes : [];
      var maxVerbs = DQF.zint ? 16 : 8;
      var codes = [];
      for (var i = 0; i < rawCodes.length && codes.length < maxVerbs; i++) {
        var item = rawCodes[i];
        var c = typeof item === "string" ? (VERB_NAME_TO_CODE[item] || 0) : Math.trunc(item || 0);
        if (c >= 1 && c <= 18) codes.push(c);
      }
      return {
        tier: tier,
        circuitIdx: cIdx,
        vesselIdx: vIdx,
        terminalIdx: tIdx,
        circuit: CIRCUITS[cIdx],
        vessel: VESSELS[vIdx],
        terminal: TERMINALS[tIdx],
        verbCodes: codes,
        verbNames: codes.map(function (id) { return MOTION_VERBS[id]; })
      };
    }

    function stepRotor65537(rA, rB, g0, g1) {
      var nA = (((rA * g0 + 2 * rB * g1) % 65537) + 65537) % 65537;
      var nB = (((rA * g1 + rB * g0) % 65537) + 65537) % 65537;
      return [cleanZero(nA), cleanZero(nB)];
    }

    function encodeTopologySpec(specIn) {
      var ns = normalizeSpec(specIn);
      var hdr9 = ((ns.tier & 3) << 7) | ((ns.circuitIdx & 7) << 4) | ((ns.vesselIdx & 3) << 2) | (ns.terminalIdx & 3);
      var rA = 1, rB = 0;
      var hStep = stepRotor65537(rA, rB, (hdr9 % 31) + 3, (ns.circuitIdx + 1) * 2 + ns.vesselIdx);
      rA = hStep[0]; rB = hStep[1];

      for (var i = 0; i < ns.verbCodes.length; i++) {
        var vc = ns.verbCodes[i];
        var gv = VERB_GENS[vc];
        var st = stepRotor65537(rA, rB, gv[0], gv[1]);
        rA = st[0]; rB = st[1];
      }
      var bNum = cleanZero(rA * 257 + rB);

      if (DQF.zint) {
        var Z = DQF.zint;
        var acc = Z.Z1.shl(9).add(Z.fromNum(hdr9));
        for (var j = 0; j < ns.verbCodes.length; j++) {
          acc = acc.shl(5).add(Z.fromNum(ns.verbCodes[j]));
        }
        var aZ = acc.shl(1).add(Z.Z1);
        return [aZ, Z.fromNum(bNum)];
      }

      // Pure 53-bit fallback (<= 8 verbs: 1 + 9 + 40 + 1 = 51 bits <= 53 bits)
      var acc53 = 512 + hdr9;
      for (var k = 0; k < ns.verbCodes.length; k++) {
        acc53 = acc53 * 32 + ns.verbCodes[k];
      }
      var a53 = acc53 * 2 + 1;
      return [cleanZero(a53), bNum];
    }

    function decodeTopologyPair(pair) {
      if (!Array.isArray(pair) || pair.length < 2) throw new Error("Invalid bare_prose register pair.");
      var codesRev = [];
      var hdr9 = 0;
      var bNum = 0;

      if (DQF.zint) {
        var Z = DQF.zint;
        var a = Z.from(pair[0]), b = Z.from(pair[1]);
        if (!a.isOdd() || a.lt(Z.fromNum(1025))) throw new Error("Invalid bare_prose sentinel in aTrack.");
        bNum = b.toNumber();
        var cur = a.shr(1);
        while (cur.ge(Z.fromNum(1024))) {
          var vCode = cur.low32() & 31;
          if (vCode < 1 || vCode > 18) throw new Error("Out-of-range motion verb code " + vCode + " in bare_prose.");
          codesRev.push(vCode);
          cur = cur.shr(5);
        }
        if (cur.lt(Z.fromNum(512)) || cur.ge(Z.fromNum(1024))) throw new Error("Corrupted 9-bit bare_prose header sentinel.");
        hdr9 = cur.low32() & 511;
      } else {
        var aN = Math.trunc(pair[0]), bN = Math.trunc(pair[1]);
        if ((aN % 2) === 0 || aN < 1025) throw new Error("Invalid 53-bit bare_prose sentinel.");
        bNum = bN;
        var cur53 = Math.trunc((aN - 1) / 2);
        while (cur53 >= 1024) {
          var vc53 = cur53 % 32;
          if (vc53 < 1 || vc53 > 18) throw new Error("Out-of-range 53-bit motion verb code.");
          codesRev.push(vc53);
          cur53 = Math.trunc(cur53 / 32);
        }
        if (cur53 < 512 || cur53 >= 1024) throw new Error("Corrupted 53-bit bare_prose header sentinel.");
        hdr9 = cur53 - 512;
      }

      codesRev.reverse();
      var tier = (hdr9 >>> 7) & 3;
      var cIdx = (hdr9 >>> 4) & 7;
      var vIdx = (hdr9 >>> 2) & 3;
      var tIdx = hdr9 & 3;
      if (tier > 2) throw new Error("Invalid bare_prose tier " + tier);

      var rA = 1, rB = 0;
      var hStep = stepRotor65537(rA, rB, (hdr9 % 31) + 3, (cIdx + 1) * 2 + vIdx);
      rA = hStep[0]; rB = hStep[1];
      for (var i = 0; i < codesRev.length; i++) {
        var gv = VERB_GENS[codesRev[i]];
        var st = stepRotor65537(rA, rB, gv[0], gv[1]);
        rA = st[0]; rB = st[1];
      }
      if (cleanZero(rA * 257 + rB) !== bNum) {
        throw new Error("Fermat-65537 phase-rotor mismatch in bare_prose decode.");
      }

      return {
        tier: tier,
        circuit: CIRCUITS[cIdx],
        vessel: VESSELS[vIdx],
        terminal: TERMINALS[tIdx],
        verbCodes: codesRev
      };
    }

    function verbNamesForCodes(codes) {
      var list = Array.isArray(codes) ? codes : [];
      var out = [];
      for (var i = 0; i < list.length; i++) {
        var c = Math.trunc(list[i] || 0);
        if (c >= 1 && c < MOTION_VERBS.length) out.push(MOTION_VERBS[c]);
      }
      return out;
    }

    // ---- Native S20 2-Channel Trajectory Classifier & 8-Sector Z[zeta_8] Story Composer ----
    function synthesizeFromRosetta(inputCtx) {
      var ctx = inputCtx || {};
      if (typeof inputCtx === "string") {
        if (DQF.wire && typeof DQF.wire.encodeTextToRosetta === "function") {
          ctx = DQF.wire.encodeTextToRosetta(inputCtx, "kinematic_uleb");
        } else {
          ctx = { rawText: inputCtx, wordCount: inputCtx.trim() ? inputCtx.trim().split(/\s+/).length : 0, nouns: [], verbs: [] };
        }
      }

      var rawText = String(ctx.rawText || "").trim();
      var paragraphs = splitParagraphs(rawText);
      var sentences = splitSentences(rawText);
      var clauses = splitClauses(rawText);
      var allWords = extractClauseWordsLower(rawText);
      var wordCount = typeof ctx.wordCount === "number" ? ctx.wordCount : allWords.length;
      var nouns = Array.isArray(ctx.nouns) ? ctx.nouns : [];
      var verbs = Array.isArray(ctx.verbs) ? ctx.verbs : [];
      var exclusionFence = collectExclusionFence(rawText, nouns);
      var seed16 = typeof ctx.chiral16 === "number" ? (ctx.chiral16 & 65535) : computeTextSeed16(rawText);

      // Extract ordered motion verbs from Rosetta verb tokens AND clause lexical scan
      var motionVerbs = [];
      var motionCodes = [];
      function pushMotionVerb(mv) {
        if (!mv || !VERB_NAME_TO_CODE[mv]) return;
        if (motionVerbs.indexOf(mv) === -1) {
          motionVerbs.push(mv);
          motionCodes.push(VERB_NAME_TO_CODE[mv]);
        }
      }

      for (var i = 0; i < verbs.length; i++) {
        var ve = verbs[i];
        var roleStr = String(ve.role || "");
        if (roleStr === "negate_diverge" || roleStr === "without_diverge" || roleStr.indexOf("query_") === 0) continue;
        pushMotionVerb(mapVerbToMotion(ve));
      }
      var lexicalVerbs = extractSpanMotionVerbs(allWords);
      for (var lvi = 0; lvi < lexicalVerbs.length; lvi++) {
        pushMotionVerb(lexicalVerbs[lvi]);
      }

      // Inspect noun classes & structural markers
      var symCounts = Object.create(null);
      var hasSpeechWedge = false, hasShearSpectrum = false, hasOrderLattice = false, hasTargetAnchor = false;
      for (var ni = 0; ni < nouns.length; ni++) {
        var nn = nouns[ni];
        var sym = nn.sym || "@";
        symCounts[sym] = (symCounts[sym] || 0) + 1;
        var nr = String(nn.role || "");
        if (nr === "speech_wedge") hasSpeechWedge = true;
        if (nr === "shear_spectrum") hasShearSpectrum = true;
        if (nr === "order_lattice") hasOrderLattice = true;
        if (nr === "target_anchor") hasTargetAnchor = true;
      }

      var hasNotBecauseBut = /not\s+because[\s\S]+but\s+because/i.test(rawText);
      var hasContrast = hasNotBecauseBut || /\b(?:instead\s+of|rather\s+than|neither|without|pretext)\b/i.test(rawText);
      var hasIfWhen = /\b(?:if|when|whenever|unless|provided|once)\b/i.test(rawText);
      var hasBefore = /\bbefore\b/i.test(rawText);
      var hasWhile = /\b(?:while|meanwhile|whereas|against)\b/i.test(rawText);
      var isQuestion = /\?\s*[\x22\x27\u201D\u2019)]*$/.test(rawText);
      var useThreeActArc = (paragraphs.length >= 2 || sentences.length >= 3);

      // Proportional Tiering (Tier 0 / Tier 1 / Tier 2)
      var tier = 2;
      if (!rawText || (wordCount <= 6 && motionVerbs.length === 0)) {
        tier = 0;
      } else if (!useThreeActArc && wordCount <= 14 && motionVerbs.length <= 2 && !/[;:!]/.test(rawText) && !hasNotBecauseBut) {
        tier = 1;
      }

      // Tail window = union of final clause and final 25% of tokens (guarantees tail dominance)
      var tailStartIdx = allWords.length - Math.max(1, Math.trunc((allWords.length + 3) / 4));
      var tailQuarterWords = allWords.slice(tailStartIdx);
      var finalClauseWords = clauses.length > 0 ? extractClauseWordsLower(clauses[clauses.length - 1]) : tailQuarterWords;
      var tailWords = finalClauseWords.length >= tailQuarterWords.length ? finalClauseWords : tailQuarterWords;

      var pursuitHits = countSetHits(allWords, PURSUIT_SET);
      var hazardHits = countSetHits(allWords, HAZARD_ENV_SET);
      var transitHits = countSetHits(allWords, TRANSIT_SET);
      var stealthHits = countSetHits(allWords, STEALTH_P1_SET);
      var pressureP6Hits = countSetHits(allWords, PRESSURE_P6_SET);
      var driftAllHits = countSetHits(allWords, TEMPORAL_DRIFT_SET);

      var tailHardRupture = countSetHits(tailWords, HARD_RUPTURE_SET);
      var tailDrift = countSetHits(tailWords, TEMPORAL_DRIFT_SET);
      var tailResonance = countSetHits(tailWords, RESONANCE_T1_SET);
      var tailSafeDrain = countSetHits(tailWords, SAFE_DRAIN_T0_SET);
      var tailCharged = countSetHits(tailWords, CHARGED_T2_SET);

      // ---- Feed Per-Clause Impulses into 2-Channel S20 8-Tap Galois-Conjugate Damper ----
      // Each clause pumps 3 sub-ticks of S20 (DC_t = (-2,2)*DC_{t-1} + (3,-2)*A_t), giving
      // exact algebraic tail-to-early ratio (57,-40) : (-6392,4520) : (-141376,99968) (~3.8 : 2.1 : 1.0)
      // in 24-bit bounded Z[sqrt(2)] integers with ZERO floats!
      var bondTicks = [];
      var strainTicks = [];
      var clList = clauses.length > 0 ? clauses : (rawText ? [rawText] : []);
      var hasLateRecovery = (tailResonance + tailSafeDrain) > 0 && tailHardRupture === 0;

      for (var ci = 0; ci < clList.length; ci++) {
        var cw = extractClauseWordsLower(clList[ci]);
        var isLastCl = (ci === clList.length - 1);
        var cHard = countSetHits(cw, HARD_RUPTURE_SET);
        var cDrift = countSetHits(cw, TEMPORAL_DRIFT_SET);
        var cRes = countSetHits(cw, RESONANCE_T1_SET);
        var cSafe = countSetHits(cw, SAFE_DRAIN_T0_SET);
        var cChg = countSetHits(cw, CHARGED_T2_SET);
        var cHaz = countSetHits(cw, HAZARD_ENV_SET);
        var cP6 = countSetHits(cw, PRESSURE_P6_SET);

        // Transit/environmental hazards inject zero bond-rupture penalty when followed by safe recovery
        var hazBondDrag = (!isLastCl && hasLateRecovery) ? 0 : (cHaz > 0 && cHard > 0 ? -2 : 0);
        var bAmp = clampAmp20(cRes * 8 + cSafe * 3 - cHard * 11 - cDrift * 5 + hazBondDrag);
        var sAmp = clampAmp20(cChg * 6 + cP6 * 6 + (isLastCl && hasLateRecovery ? 0 : cHaz * 4) + cHard * 4 - cSafe * 8 - cRes * 3);

        bondTicks.push(bAmp, bAmp, bAmp);
        strainTicks.push(sAmp, sAmp, sAmp);
      }

      var dcBond = evalS20Fir8(bondTicks);
      var dcStrain = evalS20Fir8(strainTicks);

      // Vessel A..D Classification
      var vessel = "A";
      var hasPocketCue = /\b(?:barn|room|cell|cabin|corner|trap|posse|mob|margin|pocket|siege|beset)\b/i.test(rawText);
      var hasGateCue = /\b(?:gate|gateway|threshold|checkpoint|border|payload|payloads|entry|valve|pass)\b/i.test(rawText);
      var hasOpenRouteCue = transitHits >= 2 || /\b(?:across|ranch|ranches|valley|road|highway|channel|strait|open|network|field|land|summit|north)\b/i.test(rawText);

      if (hasPocketCue || (pressureP6Hits >= 2 && pursuitHits > 0)) {
        vessel = "C";
      } else if (hasGateCue && !transitHits) {
        vessel = "B";
      } else if (hasOpenRouteCue) {
        vessel = (hazardHits >= 2 && !hasLateRecovery) ? "C" : "D";
      } else if ((symCounts["|"] || 0) > 0 && (hasBefore || hasIfWhen || stealthHits > 0)) {
        vessel = "B";
      } else if ((symCounts["^"] || 0) > 0 && (motionVerbs.indexOf("clamp") !== -1 || hasShearSpectrum)) {
        vessel = "C";
      }

      // ---- 8-Sector Z[zeta_8] (*0..*7) Hinge Circuit Scoring (P0..P7) ----
      var circuit = "P0";
      var terminal = "T2";
      var t3Mode = "none";

      if (tier === 0) {
        circuit = "P0";
        vessel = "A";
        terminal = "T0";
      } else {
        var scoreP = [2, -1000, 0, 0, 0, 0, 0, 0];

        // *0 -> P0: Direct Baseline Pass
        if (motionVerbs.length <= 1 && clList.length <= 1) scoreP[0] += 8;

        // *1 -> P1: 45-deg Undercut / Decoy Bypass (HARD GATED: requires explicit stealth/decoy/bypass verbs, NOT ice/skid hazards)
        var nonHazardStealth = (hazardHits > 0 && stealthHits <= 1 && /\bslip(?:ped|ping)?\b/i.test(rawText) && !/\b(?:bypass|feint|decoy|sneak|smuggle|distract|diversion)\b/i.test(rawText))
          ? 0
          : stealthHits;
        if (nonHazardStealth > 0) {
          scoreP[1] = nonHazardStealth * 9 + ((symCounts["|"] || 0) > 0 ? 3 : 0) + ((symCounts["~"] || 0) > 0 ? 2 : 0);
        }

        // *2 -> P2: 90-deg Threshold Detour / Perilous Transit & Deadline Navigation
        if (hasIfWhen) scoreP[2] += 6;
        if (hasBefore) scoreP[2] += 3;
        if (transitHits > 0 && hazardHits > 0) scoreP[2] += (transitHits + hazardHits) * 4;
        if (tailSafeDrain > 0) scoreP[2] += tailSafeDrain * 3;

        // *3 -> P3: 135-deg Pretext-vs-Subtext Custodial Lever
        if (hasNotBecauseBut) scoreP[3] += 18;
        if (hasContrast) scoreP[3] += 7;
        if (motionVerbs.indexOf("retain") !== -1 || motionVerbs.indexOf("uncover") !== -1) scoreP[3] += 3;

        // *4 -> P4: 180-deg Opposing / Parallel Vectors Pivot to Mesh
        if (hasWhile) scoreP[4] += 5;
        if (tailResonance > 0 && transitHits === 0) scoreP[4] += tailResonance * 5;
        if (motionVerbs.indexOf("align") !== -1 && (motionVerbs.indexOf("pivot") !== -1 || motionVerbs.indexOf("brace") !== -1)) {
          scoreP[4] += 5;
        }

        // *5 -> P5: 225-deg Outgrown Tether / Temporal Drift Release
        if (driftAllHits > 0 && tailHardRupture === 0) scoreP[5] += driftAllHits * 6;
        if (motionVerbs.indexOf("decouple") !== -1 && pressureP6Hits === 0 && hazardHits === 0) scoreP[5] += 7;

        // *6 -> P6: 270-deg Contained Pressure Snap / Siege Over-Clamp
        if (pressureP6Hits > 0) scoreP[6] += pressureP6Hits * 6;
        if (pursuitHits > 0) scoreP[6] += pursuitHits * 5;
        if (hasSpeechWedge && (symCounts["^"] || 0) > 0) scoreP[6] += 7;
        if (tailHardRupture > 0 && pressureP6Hits > 0) scoreP[6] += 8;

        // *7 -> P7: 315-deg Multi-Stage Stepped Leverage Climb
        if (motionVerbs.length >= 3 && tailHardRupture === 0 && nonHazardStealth === 0) scoreP[7] += 5;
        if (/\b(?:step|steps|stage|stages|climb|climbs|ratchet|sequence|layer)\b/i.test(rawText)) scoreP[7] += 5;

        var pPriority = [6, 3, 5, 2, 1, 4, 7, 0];
        var bestP = 0;
        var bestPScore = -9999;
        for (var pi = 0; pi < pPriority.length; pi++) {
          var candP = pPriority[pi];
          if (scoreP[candP] > bestPScore) {
            bestPScore = scoreP[candP];
            bestP = candP;
          }
        }
        circuit = CIRCUITS[bestP];

        // ---- 4-Quadrant S20 Z[sqrt(2)] Terminal Gate Evaluation via cmpZ2 ----
        // Check DC_bond & DC_strain against exact integer thresholds in Z[sqrt(2)]:
        var bondStronglyNeg = cmpZ2PairInt(dcBond[0], dcBond[1], -2, 0) <= 0;
        var bondModeratelyPos = cmpZ2PairInt(dcBond[0], dcBond[1], 3, 0) >= 0;
        var strainDrainedOrCalm = cmpZ2PairInt(dcStrain[0], dcStrain[1], 1, 0) <= 0;

        if (tailHardRupture > 0 && (bondStronglyNeg || tailHardRupture >= tailResonance)) {
          terminal = "T3";
          t3Mode = "hard";
        } else if (tailDrift > 0 && tailHardRupture === 0 && tailDrift > tailResonance && (bondStronglyNeg || circuit === "P5")) {
          terminal = "T3";
          t3Mode = "drift";
        } else if (tailResonance > 0 && tailHardRupture === 0 && (bondModeratelyPos || tailResonance >= 1)) {
          terminal = "T1";
        } else if (tailSafeDrain > 0 && tailHardRupture === 0 && (strainDrainedOrCalm || tailSafeDrain > tailCharged)) {
          terminal = "T0";
        } else if (bondStronglyNeg && !hasLateRecovery) {
          terminal = "T3";
          t3Mode = (tailDrift > 0 || (driftAllHits > 0 && pursuitHits === 0)) ? "drift" : "hard";
        } else if (strainDrainedOrCalm && !isQuestion && tailCharged === 0 && !hasNotBecauseBut && circuit === "P2") {
          terminal = "T0";
        } else {
          terminal = "T2";
        }
      }

      var vb = VESSEL_BANK[vessel];
      var vLead = pick3(vb.lead, seed16, 0);
      var vMid = pick3(vb.mid, seed16, 1);
      var tailBankKey = terminal === "T3" ? (t3Mode === "drift" ? "T3_DRIFT" : "T3_HARD") : terminal;
      var prose = "";

      if (tier === 0) {
        var t0Idle = [
          "An unloaded opening signal registers across a quiet baseline without introducing frontal resistance, settling immediately back to neutral equilibrium.",
          "A brief sub-threshold pulse crosses an uncontested floor with zero active preload, resting cleanly at baseline equilibrium.",
          "Across an idle boundary channel, a minimal contact marker registers without shear or lockup and settles at quiet equilibrium."
        ];
        prose = rawText
          ? pick3(t0Idle, seed16, 0)
          : "No active collision vector is loaded; the baseline field rests at quiet zero-preload equilibrium.";
      } else if (tier === 1) {
        var mv0 = motionVerbs[0] || "pivot";
        var mv1 = motionVerbs[1] || "";
        if (isQuestion) {
          prose = vLead + ", a directed inquiry probes whether active agencies can " + (MOTION_INFINITIVE[mv0] || mv0) +
            (mv1 ? (" and " + (MOTION_INFINITIVE[mv1] || mv1)) : "") + " before committing durable state.";
        } else if (mv1) {
          prose = vLead + ", an initiating vector moves to " + (MOTION_INFINITIVE[mv0] || mv0) +
            " before acting to " + (MOTION_INFINITIVE[mv1] || mv1) + ", clearing " + vMid + " without residual lockup.";
        } else {
          prose = vLead + ", a focused impulse acts to " + (MOTION_INFINITIVE[mv0] || mv0) +
            " across " + vMid + " before settling cleanly onto the baseline floor.";
        }
      } else if (useThreeActArc) {
        // ---- 3-Act Multi-Paragraph / Multi-Sentence Cohesive Arc (Zero Duplicate Boilerplate) ----
        var nSent = sentences.length;
        var cut1 = Math.max(1, Math.trunc(nSent / 3));
        var cut2 = Math.max(cut1 + 1, Math.trunc((nSent * 2) / 3));
        if (cut2 >= nSent) cut2 = Math.max(1, nSent - 1);

        var act1Words = extractClauseWordsLower(sentences.slice(0, cut1).join(" "));
        var act2Words = extractClauseWordsLower(sentences.slice(cut1, cut2).join(" "));
        var act3Words = extractClauseWordsLower(sentences.slice(cut2).join(" "));

        var castKey = detectCastArchetype(act1Words.length ? act1Words : allWords, transitHits);
        var castPhrase = pick3(CAST_BANK[castKey], seed16, 0);

        var act1Verbs = extractSpanMotionVerbs(act1Words);
        var act2Verbs = extractSpanMotionVerbs(act2Words);
        var act3Verbs = extractSpanMotionVerbs(act3Words);

        var vAct1 = act1Verbs[0] || motionVerbs[0] || "anchor";
        var vAct1b = (act1Verbs.indexOf("shield") !== -1 ? "shield" : act1Verbs[1]) || (castKey === "dyad" ? "shield" : "");
        var vAct2 = ((circuit === "P6" && act2Verbs.indexOf("clamp") !== -1) ? "clamp"
          : ((transitHits > 0 && act2Verbs.indexOf("pivot") !== -1) ? "pivot" : act2Verbs[0])) ||
          motionVerbs[1] || (circuit === "P6" ? "clamp" : (circuit === "P1" ? "slip" : "pivot"));
        var vAct3 = (terminal === "T1" && act3Verbs.indexOf("align") !== -1) ? "align"
          : ((terminal === "T0" && act3Verbs.indexOf("anchor") !== -1) ? "anchor"
          : ((t3Mode === "drift" && act3Verbs.indexOf("yield") !== -1) ? "yield"
          : (act3Verbs[act3Verbs.length - 1] ||
            (terminal === "T3" ? "decouple" : (terminal === "T1" ? "align" : (terminal === "T0" ? "anchor" : "brace"))))));

        // Beat 1: Setup & Cast Geometry
        var beat1Templates = [
          vLead + ", " + castPhrase + " works to " + (MOTION_INFINITIVE[vAct1] || vAct1) +
            (vAct1b && vAct1b !== vAct1 ? (" while acting to " + (MOTION_INFINITIVE[vAct1b] || vAct1b)) : " along a shared forward trajectory") + ".",
          "Establishing baseline posture across " + vMid + ", " + castPhrase + " moves to " + (MOTION_INFINITIVE[vAct1] || vAct1) +
            (vAct1b && vAct1b !== vAct1 ? (" and " + (MOTION_INFINITIVE[vAct1b] || vAct1b)) : " beneath an unforgiving outer schedule") + ".",
          vLead + ", forward momentum begins as " + castPhrase + " seeks to " + (MOTION_INFINITIVE[vAct1] || vAct1) +
            (vAct1b && vAct1b !== vAct1 ? (" while keeping readiness to " + (MOTION_INFINITIVE[vAct1b] || vAct1b)) : " without tripping early boundary resistance") + "."
        ];
        var beat1 = pick3(beat1Templates, seed16, 0);

        // Beat 2: Mid-Passage Escalation / Hinge (Pursuit ONLY when pursuitHits > 0; Environmental/Timing shear when hazardHits > 0)
        var midPressureHits = countSetHits(act2Words, PRESSURE_P6_SET) + pressureP6Hits;
        var midStealthHits = countSetHits(act2Words, STEALTH_P1_SET);
        var beat2Templates;
        if ((circuit === "P6" || midPressureHits >= 2) && pursuitHits > 0) {
          beat2Templates = [
            "Midway through the sequence, unintended over-pressure causes an abrupt inward squeeze that acts to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + ", drawing converging external pursuit toward " + vMid + ".",
            "As containment tightens, an escalating surge trips a hard inward lock to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + ", collapsing safe clearance while active pursuers close around " + vMid + ".",
            "When sudden panic spikes local preload beyond the safety margin, reactive force acts to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " and triggers hostile encirclement around " + vMid + "."
          ];
        } else if (pursuitHits === 0 && (hazardHits > 0 || (transitHits > 0 && circuit === "P2"))) {
          beat2Templates = [
            "Midway along the route, escalating environmental shear and a shrinking timing and clearance window force an urgent maneuver to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " across " + vMid + ".",
            "As surface traction falters under steepening grade and deadline pressure, corrective control acts to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " before the clearance window closes across " + vMid + ".",
            "Confronted by mechanical strain and escalating environmental shear across " + vMid + ", an active recovery stroke moves to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " without losing forward registration."
          ];
        } else if (circuit === "P6" || midPressureHits >= 2) {
          beat2Templates = [
            "As containment tightens inside " + vMid + ", an escalating surge trips a hard inward lock to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + ", narrowing the remaining safety margin.",
            "Midway through the sequence, acute internal preload spikes across " + vMid + " and forces an inward clamp to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + ".",
            "Under mounting confinement across " + vMid + ", unbuffered pressure acts to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " against the outer boundary."
          ];
        } else if (circuit === "P1" && midStealthHits > 0) {
          beat2Templates = [
            "Rather than contesting the rigid frontal barrier head-on, an oblique feint diverts outer resistance while a compact probe moves to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + ".",
            "As surface distraction occupies the primary checkpoint, a low-profile sideways pass threads beneath the threshold to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + ".",
            "Side-stepping direct collision across " + vMid + ", a staged diversion opens just enough clearance to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + "."
          ];
        } else if (circuit === "P5" && t3Mode === "drift") {
          beat2Templates = [
            "Across the middle span, passing cycles gradually stretch the shared cadence and prompt the paired tracks to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " along widening arcs.",
            "Through successive seasons across " + vMid + ", diverging momentum softly shifts baseline alignment to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " without abrupt collision.",
            "As ongoing motion matures across " + vMid + ", natural phase drift nudges each trajectory to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " onto its own lane."
          ];
        } else if (circuit === "P3" || hasContrast) {
          beat2Templates = [
            "At the hinge point, visible compliance diverges from quiet leverage as an asymmetric check acts to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " across " + vMid + ".",
            "Instead of forcing a blunt frontal exchange, a contrastive pivot separates surface routine from underlying custody to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + ".",
            "Mid-course friction exposes a hidden threshold dependency, prompting an indirect move to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " without surrendering leverage."
          ];
        } else {
          beat2Templates = [
            "As intermediate load climbs across " + vMid + ", interacting vectors adjust posture to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " before preload breaches the lockup ceiling.",
            "Through the middle phase, rising directional shear compels the coupled tracks to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " along an indirect rail.",
            "Under mounting threshold friction, a mid-course correction pivots sideways to " +
              (MOTION_INFINITIVE[vAct2] || vAct2) + " across " + vMid + "."
          ];
        }
        var beat2 = pick3(beat2Templates, seed16, 1);

        // Beat 3: Single Terminal Climax (Emitted ONCE, driven by S20 tail quadrant)
        var v3Phrase = MOTION_INFINITIVE[vAct3] || vAct3;
        var beat3Raw = pick3(ACT3_CLIMAX_BANK[tailBankKey], seed16, 2);
        var beat3 = beat3Raw.replace(/\{V3\}/g, v3Phrase).replace(/\{MID\}/g, vMid);

        prose = dedupeSentences(beat1 + " " + beat2 + " " + beat3);
      } else {
        // ---- Compact 2-Sentence Tier-2 Synthesis with 3-Way Variant Rotation ----
        var vFirst = motionVerbs[0] || "brace";
        var vSecond = motionVerbs[1] || (terminal === "T0" ? "vent" : (terminal === "T3" ? "decouple" : "pivot"));
        var vThird = motionVerbs[2] || (terminal === "T0" ? "settle" : (terminal === "T2" ? "clamp" : "align"));
        var tailClosure = pick3(TERMINAL_TAILS[tailBankKey], seed16, 2);

        if (circuit === "P5") {
          var p5Bank = [
            vLead + ", prolonged holding tension stretches across " + vMid + " until shared cadence prepares to loosen at the threshold. Pausing to " +
              (motionVerbs.indexOf("place") !== -1 ? "place a shared physical token into custody" : (MOTION_INFINITIVE[vSecond] || vSecond)) +
              " without frontal dispute, the coupled tracks separate cleanly, " + tailClosure,
            vLead + ", an outgrown tether strains across " + vMid + " as sustained coupling reaches its natural horizon. Stepping aside to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", the paired anchors release their hold without collision, " + tailClosure,
            vLead + ", accumulated proximity yields at the outer margin rather than forcing a rigid lockup. With a measured move to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", both paths part at the boundary, " + tailClosure
          ];
          prose = pick3(p5Bank, seed16, 0);
        } else if (hasSpeechWedge && (symCounts["^"] || 0) > 0 && motionVerbs.indexOf("clamp") !== -1) {
          var p6SpeechBank = [
            "Before executing an impending strike against " + (hasTargetAnchor ? "a marked target anchor" : "a stationary counter-anchor") +
              ", an initiating agency projects a solemn oblique invocation that acts to " + (motionVerbs.indexOf("align") !== -1 ? "align" : "bind") +
              (hasOrderLattice ? " strict structural order" : " formal cadence") + " with rising directional pressure. Along the contested forward path, a lone upright figure stands hemmed in across every surrounding boundary as asymmetric cross-currents clamp inward, " + tailClosure,
            vLead + ", a formal spoken framing precedes a decisive strike, pairing measured structural cadence against mounting coercive load. Across " + vMid +
              ", a solitary traveler remains surrounded on every flank as converging pressures clamp inward, " + tailClosure,
            "Prior to delivering a terminal blow against " + (hasTargetAnchor ? "a cornered target" : "an opposing anchor") +
              ", an initiating voice fuses solemn doctrine with escalating threat. Within " + vMid +
              ", an upright path is besieged from all sides by encroaching shear, " + tailClosure
          ];
          prose = pick3(p6SpeechBank, seed16, 0);
        } else if (hasNotBecauseBut) {
          var p3ContrastBank = [
            vLead + ", a solitary custodian acts to " + vFirst + " a tangible physical fixture not for outward routine utility, but because asymmetric leverage rests in knowing how to " +
              (motionVerbs.indexOf("uncover") !== -1 ? "uncover and clear" : vSecond) + " its stalled feed. By separating visible surface conduct from quiet procedural custody, the anchor preserves an indispensable standing floor without provoking a head-on clash.",
            vLead + ", an operator maintains firm custody over a faulty physical mechanism not out of blind habit, but because exclusive recovery knowledge acts to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ". Keeping true leverage understated beneath routine tasks, the guardian secures " + vMid + " across a charged standing floor.",
            vLead + ", outward deference masks an asymmetric foothold as a lone anchor acts to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              " rather than surrender unique diagnostic control. Quiet mastery over the bottleneck keeps " + vMid + " balanced without open confrontation."
          ];
          prose = pick3(p3ContrastBank, seed16, 0);
        } else if (circuit === "P2" && pursuitHits === 0 && (hazardHits > 0 || transitHits > 0)) {
          var p2TransitBank = [
            vLead + ", a guiding transit operator steers through escalating environmental shear and a shrinking timing window to " +
              (MOTION_INFINITIVE[vFirst] || vFirst) + ". Recovering traction across " + vMid + " to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", the carrier completes the scheduled run, " + tailClosure,
            vLead + ", mechanical and terrain hazards narrow the active clearance window while route control moves to " +
              (MOTION_INFINITIVE[vFirst] || vFirst) + ". Pivoting around peak shear across " + vMid + " to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", forward transit reaches harbor, " + tailClosure,
            vLead + ", steepening grade and deadline pressure test the carrier as onboard guidance acts to " +
              (MOTION_INFINITIVE[vFirst] || vFirst) + ". Stabilizing motion across " + vMid + " to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", the journey clears the hazard band, " + tailClosure
          ];
          prose = pick3(p2TransitBank, seed16, 0);
        } else if (circuit === "P6") {
          var p6Bank = [
            vLead + ", escalating pressure drives an inward squeeze as active forces move to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              " inside " + vMid + ". As surrounding resistance closes off direct retreat, a sharp terminal impulse acts to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", " + tailClosure,
            vLead + ", tightening boundary load overwhelms local clearance when an unbuffered surge acts to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              ". Caught inside " + vMid + " with no room for gradual cooldown, the compressed vector moves to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", " + tailClosure,
            vLead + ", converging shear hems in the active track as rising preload acts to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              " across " + vMid + ". Under acute confinement, the final stroke triggers to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", " + tailClosure
          ];
          prose = pick3(p6Bank, seed16, 0);
        } else if (circuit === "P2" && (hasIfWhen || hasBefore)) {
          var p2Bank = [
            vLead + ", incoming traffic must first " + (MOTION_INFINITIVE[vFirst] || vFirst) + " before verified state commits inward across " + vMid +
              ". Whenever rising load presses toward the ceiling, a protective detour acts to " + (MOTION_INFINITIVE[vSecond] || vSecond) + ", " + tailClosure,
            vLead + ", a conditional threshold holds arriving impulses until an outer check acts to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              ". Once throughput nears saturation across " + vMid + ", an overflow path triggers to " + (MOTION_INFINITIVE[vSecond] || vSecond) + ", " + tailClosure,
            vLead + ", staged gate rules require every stream to " + (MOTION_INFINITIVE[vFirst] || vFirst) + " prior to durable entry. When peak demand climbs across " +
              vMid + ", secondary channels open to " + (MOTION_INFINITIVE[vSecond] || vSecond) + ", " + tailClosure
          ];
          prose = pick3(p2Bank, seed16, 0);
        } else if (circuit === "P1") {
          var p1Bank = [
            vLead + ", surface diversion draws outer resistance toward the main checkpoint while a low-profile probe acts to " +
              (MOTION_INFINITIVE[vFirst] || vFirst) + ". Threading sideways around frontal blockage to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + " across " + vMid + ", the indirect pass completes cleanly, " + tailClosure,
            vLead + ", an oblique feint occupies the rigid frontal guard as a compact bypass moves to " +
              (MOTION_INFINITIVE[vFirst] || vFirst) + ". Skirting direct collision across " + vMid + " to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", the lateral route clears the barrier, " + tailClosure,
            vLead + ", staged foreground motion deflects scrutiny away from an under-threshold channel that acts to " +
              (MOTION_INFINITIVE[vFirst] || vFirst) + ". Slipping past the congested gate to " +
              (MOTION_INFINITIVE[vSecond] || vSecond) + ", the maneuver crosses " + vMid + ", " + tailClosure
          ];
          prose = pick3(p1Bank, seed16, 0);
        } else if (circuit === "P3" && hasContrast) {
          var p3Bank = [
            vLead + ", strict boundary rules forbid any agency to " + (MOTION_INFINITIVE[vFirst] || vFirst) + " without prior clearance across " + vMid +
              ". Provided an independent check steps in to " + (MOTION_INFINITIVE[vSecond] || vSecond) + ", local preload stays bounded, " + tailClosure,
            vLead + ", contrastive guardrails block unverified attempts to " + (MOTION_INFINITIVE[vFirst] || vFirst) + " inside " + vMid +
              ". Only after a scrubbed audit path acts to " + (MOTION_INFINITIVE[vSecond] || vSecond) + " does flow proceed, " + tailClosure,
            vLead + ", direct actuation cannot " + (MOTION_INFINITIVE[vFirst] || vFirst) + " until outer constraints clear across " + vMid +
              ". Separating raw impulse from verified custody allows a secondary lever to " + (MOTION_INFINITIVE[vSecond] || vSecond) + ", " + tailClosure
          ];
          prose = pick3(p3Bank, seed16, 0);
        } else if (circuit === "P4") {
          var p4Bank = [
            vLead + ", parallel active streams advance together as a primary carrier acts to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              " across " + vMid + ". While counter-balancing control moves to " + (MOTION_INFINITIVE[vSecond] || vSecond) +
              ", the coupled rails converge to " + (MOTION_INFINITIVE[vThird] || vThird) + ", " + tailClosure,
            vLead + ", initially separate vectors test the boundary as a counter-anchor steps in to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              ". By pivoting sideways to " + (MOTION_INFINITIVE[vSecond] || vSecond) + " across " + vMid +
              ", opposing motion shifts to " + (MOTION_INFINITIVE[vThird] || vThird) + ", " + tailClosure,
            vLead + ", concurrent impulses share " + vMid + " while an initiating probe acts to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              ". Reciprocal steering moves to " + (MOTION_INFINITIVE[vSecond] || vSecond) + " and " + (MOTION_INFINITIVE[vThird] || vThird) + ", " + tailClosure
          ];
          prose = pick3(p4Bank, seed16, 0);
        } else if (isQuestion) {
          prose = vLead + ", a structured inquiry tests whether incoming vectors can " + (MOTION_INFINITIVE[vFirst] || vFirst) +
            " at the outer guard and " + (MOTION_INFINITIVE[vSecond] || vSecond) + " before committing durable state inside " + vMid + ".";
        } else {
          var p7Bank = [
            vLead + ", stepped agencies first move to " + (MOTION_INFINITIVE[vFirst] || vFirst) + " while baseline preload stays below the lockup threshold. Building leverage stage by stage across " +
              vMid + ", subsequent strokes act to " + (MOTION_INFINITIVE[vSecond] || vSecond) + " and " + (MOTION_INFINITIVE[vThird] || vThird) + ", " + tailClosure,
            vLead + ", sequential impulses accumulate controlled momentum by acting first to " + (MOTION_INFINITIVE[vFirst] || vFirst) +
              ". Advancing across " + vMid + " without head-on stall, follow-on links move to " + (MOTION_INFINITIVE[vSecond] || vSecond) + ", " + tailClosure,
            vLead + ", an ordered progression establishes footing to " + (MOTION_INFINITIVE[vFirst] || vFirst) + " before climbing across " + vMid +
              ". Coupled intermediate steps then act to " + (MOTION_INFINITIVE[vSecond] || vSecond) + " and " + (MOTION_INFINITIVE[vThird] || vThird) + ", " + tailClosure
          ];
          prose = pick3(p7Bank, seed16, 0);
        }
        prose = dedupeSentences(prose);
      }

      var cleanProse = scrubBannedProse(prose);
      var topoSpec = normalizeSpec({
        tier: tier,
        circuit: circuit,
        vessel: vessel,
        terminal: terminal,
        verbCodes: motionCodes
      });
      var topoPair = encodeTopologySpec(topoSpec);

      return {
        prose: cleanProse,
        tier: tier,
        circuit: circuit,
        vessel: vessel,
        terminal: terminal,
        t3Mode: t3Mode,
        s20Bond: dcBond,
        s20Strain: dcStrain,
        topologyAddr: "[" + circuit + " | Vessel " + vessel + " | " + terminal + "]",
        verbCodes: topoSpec.verbCodes,
        motionVerbs: topoSpec.verbNames,
        exclusionFence: exclusionFence,
        pair: topoPair
      };
    }

    var bareProseBrick = {
      id: "dqf.bare_prose",
      CIRCUITS: CIRCUITS,
      VESSELS: VESSELS,
      TERMINALS: TERMINALS,
      MOTION_VERBS: MOTION_VERBS,
      verbNamesForCodes: verbNamesForCodes,
      evalS20Fir8: evalS20Fir8,
      encode: encodeTopologySpec,
      decode: decodeTopologyPair,
      scrubBannedProse: scrubBannedProse,
      collectExclusionFence: collectExclusionFence,
      synthesizeFromRosetta: synthesizeFromRosetta,
      verify: function () {
        // 1. Bijective encode/decode round-trip across Tier 0, Tier 1, and Tier 2 canonical specs
        var samples = [
          { tier: 0, circuit: "P0", vessel: "A", terminal: "T0", verbCodes: [] },
          { tier: 1, circuit: "P1", vessel: "B", terminal: "T1", verbCodes: [6, 7] },
          { tier: 2, circuit: "P6", vessel: "C", terminal: "T3", verbCodes: [3, 5, 17, 16] }
        ];
        for (var i = 0; i < samples.length; i++) {
          var s = samples[i];
          var encPair = encodeTopologySpec(s);
          var dec = decodeTopologyPair(encPair);
          if (dec.tier !== s.tier || dec.circuit !== s.circuit || dec.vessel !== s.vessel || dec.terminal !== s.terminal) return false;
          if (dec.verbCodes.join(",") !== s.verbCodes.join(",")) return false;
        }
        // 2. DQF-3 banned-token & raw-degree scrubber check
        var dirty = "He wanted a 90 degrees wedge and feared the manifold click hiss relief at 180 degrees.";
        var scrubbed = scrubBannedProse(dirty);
        if (/\b(?:wanted|feared|wedge|manifold|click|hiss|relief|degrees)\b/i.test(scrubbed)) return false;
        if (scrubbed.indexOf("sideways") === -1 || scrubbed.indexOf("head-on") === -1) return false;

        // 3. Exclusion Fence zero-leak check on proper names, numbers & quotes
        var syn = synthesizeFromRosetta({
          rawText: "Jules's intense 25:17 declaration in Zurich before executing $1400 target Marcus, blending pulp justice with menace: The path is beset on all sides.",
          wordCount: 24,
          nouns: [
            { src: "Jules's", sym: "@", role: "agent_anchor" },
            { src: "declaration", sym: "/", role: "speech_wedge" },
            { src: "target", sym: "@", role: "target_anchor" },
            { src: "justice", sym: "#", role: "order_lattice" },
            { src: "menace", sym: "^", role: "pressure_incline" },
            { src: "path", sym: ">", role: "drive_gradient" },
            { src: "sides", sym: "|", role: "barrier_interface" }
          ],
          verbs: [
            { src: "executing", sym: "%", role: "lever_execute" },
            { src: "blending", sym: "=", role: "mesh_blend" },
            { src: "beset", sym: "-", role: "diverge_beset" }
          ]
        });
        if (/\b(?:Jules|Zurich|Marcus|1400|25)\b/i.test(syn.prose)) return false;
        if (syn.exclusionFence.indexOf("Jules") === -1 || syn.exclusionFence.indexOf("Zurich") === -1) return false;
        if (syn.circuit === "P1" || syn.terminal === "T1") return false;

        // 4. Regression A: Cooperative handshake / gateway spec routes to T0 or T1
        var coop = synthesizeFromRosetta({
          rawText: "Validate incoming payloads at the threshold gate before committing records; once both peer nodes verify state, align and sync the shared ledger.",
          wordCount: 22,
          nouns: [{ src: "gate", sym: "|", role: "barrier_interface" }],
          verbs: [{ src: "validate", sym: "?", role: "damper_check" }, { src: "align", sym: "=", role: "mesh_align" }]
        });
        if (coop.terminal !== "T1" && coop.terminal !== "T0") return false;

        // 5. Regression B: Escalating accidental-clamp / fatal-parting 2-paragraph arc -> P6/P5 + T3-Hard & external pursuit
        var tragicArc = synthesizeFromRosetta({
          rawText: "Two displaced companions travel across open ranches pursuing a shared refuge where the caretaker shields his impulsive partner from trouble.\n\nInside a quiet barn, accidental panic makes a heavy grip clamp too hard and fatally crush a struggling visitor while an armed posse hunts him down. Before the converging mob can trap his friend, the custodian delivers a merciful shot that severs their bond forever.",
          wordCount: 65,
          nouns: [
            { src: "companions", sym: "@", role: "agent_anchor" },
            { src: "barn", sym: "|", role: "barrier_interface" },
            { src: "panic", sym: "^", role: "pressure_incline" },
            { src: "posse", sym: "~", role: "shear_spectrum" }
          ],
          verbs: [
            { src: "shields", sym: "?", role: "damper_shield" },
            { src: "clamp", sym: "-", role: "diverge_clamp" },
            { src: "severs", sym: "-", role: "diverge_sever" }
          ]
        });
        if ((tragicArc.circuit !== "P6" && tragicArc.circuit !== "P5") || tragicArc.terminal !== "T3" || tragicArc.t3Mode !== "hard") return false;
        var arcSents = tragicArc.prose.match(/[^.!?]+[.!?]+/g) || [];
        if (arcSents.length < 3) return false;
        var seenSent = Object.create(null);
        for (var si = 0; si < arcSents.length; si++) {
          var sk = arcSents[si].trim().toLowerCase();
          if (seenSent[sk]) return false;
          seenSent[sk] = 1;
        }

        // 6. Regression C: Perilous transit journey (ice, crack, brake, lost, midnight) arriving home safely -> T0 or T1 (NOT T3, ZERO "pursuit")
        var transitSafe = synthesizeFromRosetta({
          rawText: "Guided by a watchful conductor aboard a midnight train, an uncertain traveler heads north along steep mountain tracks. Midway across cracked lake ice, a lost ticket and a snapped brake pin threaten the schedule.\n\nSteering across the ice before midnight, the train delivers a small gift and returns the traveler safely home, where he wakes to hear the silver bell ring and believes.",
          wordCount: 64,
          nouns: [
            { src: "train", sym: ">", role: "drive_gradient" },
            { src: "ice", sym: "~", role: "shear_spectrum" }
          ],
          verbs: [
            { src: "steering", sym: "+", role: "torque_steer" },
            { src: "returns", sym: "=", role: "mesh_return" }
          ]
        });
        if (transitSafe.terminal !== "T0" && transitSafe.terminal !== "T1") return false;
        if (/\b(?:pursuit|pursuers|encirclement|rupture)\b/i.test(transitSafe.prose)) return false;

        // 7. Regression D: Bittersweet temporal aging / drift -> T3-Drift (no violent "rupture" / "sacrificial cut")
        var driftArc = synthesizeFromRosetta({
          rawText: "Two young friends share clear summer routes across an open valley. As the years pass, they grow older, drift apart, and the shared signal fades into quiet memory.",
          wordCount: 29,
          nouns: [{ src: "friends", sym: "@", role: "agent_anchor" }],
          verbs: [{ src: "drift", sym: "-", role: "diverge_drift" }]
        });
        if (driftArc.terminal !== "T3" || driftArc.t3Mode !== "drift") return false;
        if (/\b(?:rupture|sacrificial|pursuit)\b/i.test(driftArc.prose)) return false;

        return syn.tier === 2 && syn.prose.length > 40;
      }
    };

    DQF.bareProse = bareProseBrick;
    if (typeof DQF.registerBrick === "function") {
      DQF.registerBrick(bareProseBrick, install_bare_prose);
    }
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_bare_prose);
  }
  if (root.DQF) root.DQF.install_bare_prose = install_bare_prose;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_bare_prose: install_bare_prose };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
