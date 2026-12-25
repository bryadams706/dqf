/* ============================================================================
 * @dqf/bare-prose (src/bare_prose.js) — Brick 4B
 * Deterministic Bare (-7,5)% Kinematic Prose Synthesizer, Exclusion Fence,
 * DQF-3 Hard-Banned Scrubber, Native S20 (dqf8TickDcZ2) 2-Channel Trajectory
 * Classifier (DC_bond, DC_strain), Fermat-17 Coprime Phrase Rotor (72 Verb
 * Phrases + Zero-Echo 3-Act Beats) & Bijective Topology Tuple Codec.
 * Zero-Closure Factory (Worker-safe). Works in both 53-bit and ZInt builds.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfBareProseModule(root) {
  "use strict";

  function install_bare_prose(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }
    var z2Ops = null;
    var prngOps = null;
    var pllOps = null;
    var optPortResolver = null;
    function getZintOps() {
      var zp = optPortResolver ? optPortResolver("zint.uleb128") : null;
      return zp ? zp.ops : null;
    }
    function getLexOps() {
      var lp = optPortResolver ? optPortResolver("dqf.kinematic_lexicon") : null;
      return lp ? lp.ops : null;
    }
    function getWireOps() {
      var wp = optPortResolver ? optPortResolver("dqf.wire_ecc") : null;
      return wp ? wp.ops : null;
    }
    function getVxOps() {
      var vp = optPortResolver ? optPortResolver("dqf.variation_gravity") : null;
      return vp ? vp.ops : null;
    }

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
      "as":1,"years":1,"guided":1,"along":1,"armed":1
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
      "execute":"press","run":"press","ran":"press","strike":"press","struck":"press","hit":"press","fire":"press","shoot":"press","shot":"decouple","launch":"press","chase":"press","hunt":"press","pursue":"press","confront":"press","avenge":"press","fight":"press","fought":"press",
      "climb":"press","rise":"press","rose":"press","revive":"uncover","resurrect":"uncover","escalate":"press","exceed":"press","inject":"press","declare":"press","speak":"press","spoke":"press",
      "block":"block","refuse":"block","deny":"block","reject":"block","bar":"block","fortify":"block","halt":"block","stop":"block","stall":"block","forbid":"block","thwart":"block",
      "clamp":"clamp","beset":"clamp","surround":"clamp","hem":"clamp","siege":"clamp","corner":"clamp","lock":"clamp","jam":"clamp","trap":"clamp","seal":"clamp","freeze":"clamp","froze":"clamp","compress":"clamp","pack":"clamp","crush":"clamp","strangle":"clamp","smother":"clamp","squeeze":"clamp","lynch":"clamp","crack":"clamp","abduct":"clamp","kidnap":"clamp","seize":"clamp",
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
      "decouple":"decouple","quit":"decouple","leave":"decouple","left":"decouple","depart":"decouple","part":"decouple","split":"decouple","separate":"decouple","isolate":"decouple","sever":"decouple","destroy":"decouple","shatter":"decouple","kill":"decouple","die":"decouple","died":"decouple","sacrifice":"decouple","flee":"decouple","fled":"decouple","escape":"decouple","abandon":"decouple","exile":"decouple","snap":"decouple","break":"decouple","broke":"decouple","collapse":"decouple","drift":"decouple","outgrow":"decouple","outgrew":"decouple","close":"decouple","shut":"decouple","slam":"decouple","throw":"decouple","thrown":"decouple","defeat":"decouple",
      "shield":"shield","protect":"shield","cushion":"shield","cover":"shield","shepherd":"shield","guide":"shield","shelter":"shield","rescue":"shield","accompany":"shield"
    };

    // ---- Lexical Impulse Sets for Native S20 (dqf8TickDcZ2) 2-Channel Trajectory ----

    var STEALTH_P1_SET = {
      "slip":1,"slipped":1,"slipping":1,"bypass":1,"bypassed":1,"bypassing":1,"feint":1,"feinted":1,
      "stage":1,"staged":1,"staging":1,"distract":1,"distracted":1,"distraction":1,"decoy":1,"thread":1,"threaded":1,
      "sneak":1,"snuck":1,"smuggle":1,"smuggled":1,"infiltrate":1,"infiltrated":1,"circumvent":1,"skirt":1,"diversion":1,"disguise":1
    };

    var HARD_RUPTURE_SET = {
      "kill":1,"killed":1,"killing":1,"shot":1,"shoot":1,"shooting":1,"die":1,"died":1,"dying":1,"dead":1,"death":1,"fatal":1,"fatally":1,"mortal":1,"mortally":1,
      "crush":1,"crushed":1,"crushing":1,"lynch":1,"mercy":1,"merciful":1,"sacrifice":1,"sacrificed":1,"sever":1,"severed":1,"severing":1,
      "tragedy":1,"tragic":1,"arrest":1,"arrested":1,"exile":1,"exiled":1,"destroy":1,"destroyed":1,"shatter":1,"shattered":1,
      "ruin":1,"ruined":1,"doom":1,"doomed":1,"strangle":1,"strangled":1,"smother":1,"smothered":1,"murder":1,"murdered":1,"executed":1,"slain":1,"impale":1,"impaled":1
    };

    var TEMPORAL_DRIFT_SET = {
      "grow":1,"grows":1,"grew":1,"grown":1,"outgrow":1,"outgrew":1,"outgrown":1,"year":1,"years":1,"older":1,"age":1,"aged":1,"aging":1,
      "fade":1,"fades":1,"faded":1,"fading":1,"memory":1,"memories":1,"drift":1,"drifted":1,"drifting":1,"apart":1,
      "depart":1,"departed":1,"part":1,"parted":1,"parting":1,"quit":1,"farewell":1,"childhood":1,"youth":1,"attachment":1
    };

    var RESONANCE_T1_SET = {
      "align":1,"aligned":1,"aligning":1,"agree":1,"agreed":1,"agreement":1,"sync":1,"synced":1,"synchronize":1,"synchronized":1,
      "unite":1,"united":1,"uniting":1,"reunite":1,"reunited":1,"unanimity":1,"unanimous":1,"mesh":1,"meshed":1,"meshing":1,
      "codraft":1,"co-draft":1,"nod":1,"nodded":1,"reconcile":1,"reconciled":1,"handshake":1,"consensus":1,"converge":1,"converged":1,
      "harmony":1,"pact":1,"collaborate":1,"collaborated":1,"mutual":1,"fuse":1,"fused":1,"weld":1,"welded":1,"join":1,"joined":1,
      "ring":1,"rings":1,"rang":1,"hear":1,"hears":1,"heard":1,"believe":1,"believes":1,"believed":1,"gift":1,"restore":1,"restored":1,"peace":1,
      "together":1,"befriend":1,"befriends":1,"befriended":1,"ally":1,"allies":1,"allied":1,"celebrate":1,"celebrates":1,"celebrated":1,
      "forgive":1,"forgives":1,"forgiven":1,"redeem":1,"redeems":1,"redeemed":1,"vindicate":1,"vindicates":1,"vindicated":1,
      "marry":1,"marries":1,"married":1,"adopt":1,"adopts":1,"adopted":1,"triumph":1,"triumphs":1
    };

    var SAFE_DRAIN_T0_SET = {
      "vent":1,"vented":1,"venting":1,"bleed":1,"bled":1,"bleeding":1,"drain":1,"drained":1,"shed":1,"shedding":1,
      "flush":1,"flushed":1,"prune":1,"pruned":1,"scrub":1,"scrubbed":1,"equilibrium":1,"baseline":1,"idle":1,"subside":1,"subsided":1,
      "cooldown":1,"calm":1,"calmed":1,"buffer":1,"buffered":1,"throttle":1,"throttled":1,"reset":1,"clear":1,"cleared":1,
      "arrive":1,"arrives":1,"arrived":1,"return":1,"returns":1,"returned":1,"home":1,"wake":1,"wakes":1,"woke":1,
      "deliver":1,"delivers":1,"delivered":1,"dock":1,"docks":1,"docked":1,"land":1,"lands":1,"landed":1,"safely":1,"safe":1,"rest":1,"resting":1,"grave":1,
      "retire":1,"retires":1,"retired":1,"settle":1,"settles":1,"settled":1,"haven":1,"sanctuary":1,"countryside":1,"homestead":1,
      "peacefully":1,"freely":1,"unharmed":1
    };

    var CHARGED_T2_SET = {
      "standoff":1,"stalemate":1,"deadlock":1,"siege":1,"beset":1,"menace":1,"vigil":1,"suspend":1,"suspended":1,
      "tense":1,"tension":1,"unresolved":1,"brace":1,"braced":1,"shield":1,"shielded":1,"custody":1,"indispensable":1,
      "leverage":1,"guard":1,"guarded":1,"withhold":1,"conceal":1,"concealed":1,"forbid":1,"forbidden":1,"hold":1,"held":1,"watch":1
    };

    var PURSUIT_SET = {
      "chase":1,"chased":1,"chasing":1,"pursue":1,"pursued":1,"pursuing":1,"pursuit":1,"police":1,"posse":1,"mob":1,
      "hunter":1,"hunters":1,"hunt":1,"hunted":1,"hunting":1,"enemy":1,"enemies":1,"patrol":1,"patrols":1,"gang":1,"syndicate":1,"henchmen":1,
      "capture":1,"captured":1,"lynch":1,"ambush":1,"siege":1,"arrest":1,"arrested":1,"flee":1,"fled":1,"abduct":1,"abducts":1,"kidnap":1,"kidnaps":1
    };

    var CLOCK_STRAIN_SET = {
      "midnight":1,"clock":1,"time":1,"deadline":1,"countdown":1,"pressure":1,"overload":1,
      "current":1,"lost":1,"lose":1,"fall":1,"fell":1,"broken":1,"snapped":1
    };

    var TERRAIN_WEATHER_SET = {
      "ice":1,"icy":1,"snow":1,"snowy":1,"storm":1,"blizzard":1,"wind":1,"fog":1,"grade":1,"steep":1,
      "mountain":1,"bridge":1,"crack":1,"cracked":1,"cracking":1,"brake":1,"brakes":1,"rapids":1,"derail":1,"skid":1
    };

    var HAZARD_ENV_SET = (function () {
      var m = Object.create(null);
      var k1 = Object.keys(CLOCK_STRAIN_SET);
      for (var i = 0; i < k1.length; i++) m[k1[i]] = 1;
      var k2 = Object.keys(TERRAIN_WEATHER_SET);
      for (var j = 0; j < k2.length; j++) m[k2[j]] = 1;
      return m;
    })();

    var TRANSIT_SET = {
      "train":1,"locomotive":1,"railcar":1,"coach":1,"ship":1,"vessel":1,"boat":1,"craft":1,"aircraft":1,"shuttle":1,
      "vehicle":1,"convoy":1,"route":1,"ticket":1,"schedule":1,"timetable":1,"helm":1,"track":1,"tracks":1,"rail":1,"rails":1,
      "platform":1,"aboard":1,"board":1,"boards":1,"boarded":1,"conductor":1,"pilot":1,"captain":1,"driver":1,"navigator":1,
      "passenger":1,"passengers":1,"journey":1,"voyage":1,"expedition":1
    };

    var PRESSURE_P6_SET = {
      "accidental":1,"accidentally":1,"panic":1,"panicked":1,"clamp":1,"clamped":1,"crush":1,"crushed":1,"grip":1,
      "struggle":1,"struggling":1,"corner":1,"cornered":1,"trap":1,"trapped":1,"beset":1,"siege":1,"surround":1,"surrounded":1,
      "posse":1,"mob":1,"lynch":1,"menace":1,"compress":1,"compressed":1,"overwhelm":1,"overwhelmed":1,"wounded":1,"hostage":1
    };

    var GATE_STRICT_SET = {
      "gate":1,"gateway":1,"threshold":1,"checkpoint":1,"border":1,"payload":1,"payloads":1,"valve":1,"firewall":1,"filter":1,"checksum":1,"checksums":1
    };

    // Cast Geometry Archetype Markers (expanded with couple / family / bond nouns)
    var DYAD_SET = {
      "two":1,"pair":1,"both":1,"partner":1,"partners":1,"companion":1,"companions":1,"friend":1,"friends":1,
      "brother":1,"brothers":1,"sister":1,"sisters":1,"caretaker":1,"guardian":1,"mentor":1,"ward":1,"duo":1,
      "fiance":1,"fiancee":1,"fianc\u00e9":1,"fianc\u00e9e":1,"wife":1,"husband":1,"bride":1,"groom":1,"couple":1,"lover":1,"lovers":1,
      "child":1,"son":1,"daughter":1,"father":1,"mother":1,"parent":1
    };
    var CREW_SET = {
      "we":1,"our":1,"crew":1,"team":1,"unit":1,"group":1,"band":1,"survivors":1,"workers":1,"passengers":1,
      "jurors":1,"voices":1,"members":1,"company":1,"squad":1,"crowd":1,"council":1,"nodes":1,"peers":1,
      "guards":1,"wardens":1,"officers":1,"custodians":1,"soldiers":1,"agents":1
    };
    var RIVAL_SET = {
      "rival":1,"rivals":1,"opposing":1,"adversary":1,"opponent":1,"opponents":1,"enemy":1,"enemies":1,
      "faction":1,"factions":1,"challenger":1,"versus":1,"contest":1,"dispute":1,"duel":1,"gang":1,"crime":1,"syndicate":1,"warlord":1
    };

    // ---- 4-Variant Coprime Rotor Banks (Indexed via DQF.prng.pickDisjoint => 0 Intra-Passage Echoes!) ----
    var VESSEL_BANK = {
      A: {
        lead: [
          "Within a sealed enclosure",
          "Inside a locked interior room",
          "Within an isolated station",
          "Inside a self-contained chamber"
        ],
        mid: [
          "the bounded floor",
          "the quieted quarters",
          "the inner perimeter",
          "the enclosed interior"
        ],
        close: [
          "inside the settled space",
          "within the stilled walls",
          "across the resting floor",
          "at the inner sill"
        ]
      },
      B: {
        lead: [
          "At a selective boundary crossing",
          "Across a guarded checkpoint",
          "Along a controlled entry line",
          "At a screened outer threshold"
        ],
        mid: [
          "the inspection line",
          "the selective pass",
          "the screened entry",
          "the outer filter"
        ],
        close: [
          "beyond the cleared checkpoint",
          "past the verified boundary",
          "across the approved line",
          "inside the admitted zone"
        ]
      },
      C: {
        lead: [
          "Within a tightening clearance margin",
          "Inside a high-friction containment zone",
          "Within a shrinking survival margin",
          "Inside an unforgiving pressure field"
        ],
        mid: [
          "the contested perimeter",
          "the strained enclosure",
          "the compressed pocket",
          "the closing vise"
        ],
        close: [
          "at the final chokepoint",
          "across the spent threshold",
          "at the terminal edge",
          "within the last standing foothold"
        ]
      },
      D: {
        lead: [
          "Across a wide open range",
          "Along an exposed overland route",
          "Across a far-reaching transit span",
          "Along an unshielded frontier"
        ],
        mid: [
          "the open expanse",
          "the long route",
          "the exposed horizon",
          "the shared overland track"
        ],
        close: [
          "at the end of the long run",
          "across the homeward horizon",
          "at the distant destination",
          "along the cleared frontier"
        ]
      }
    };

    var CAST_BANK = {
      solitary: [
        "a solitary custodian",
        "a lone anchored operator",
        "a single determined agent",
        "an isolated guardian"
      ],
      transit_operator: [
        "a guiding transit operator",
        "a route operator at the controls",
        "a scheduled carrier guide",
        "a watchful navigator aboard a moving carrier"
      ],
      dyad: [
        "an asymmetric partner dyad",
        "a closely bonded pair",
        "a protective custodian and a vulnerable companion",
        "two paired lives sharing contested footing"
      ],
      rivals: [
        "rival counter-anchors",
        "opposing directional camps",
        "entrenched opposing forces and a lone counter-anchor",
        "contested boundary adversaries"
      ],
      crew: [
        "a coordinated working crew",
        "a coupled multi-voice assembly",
        "a guided cluster of peer agencies",
        "an interconnected group under shared load"
      ]
    };

    var CAST_PLURAL_MASK = {
      solitary: [0, 0, 0, 0],
      transit_operator: [0, 0, 0, 0],
      dyad: [0, 0, 1, 1],
      rivals: [1, 1, 1, 1],
      crew: [0, 0, 0, 0]
    };

    // 18 Verbs x 4 Distinct Physical Infinitive Phrases = 72 Non-Echoing Motion Phrases
    var MOTION_PHRASE_BANK = {
      "anchor": [
        "anchor a durable foothold",
        "establish firm ground",
        "secure a stable home position",
        "lock down a reliable baseline"
      ],
      "retain": [
        "retain quiet custodial memory",
        "preserve an unbroken inner thread",
        "hold fast to a core trace",
        "keep essential custody intact"
      ],
      "brace": [
        "brace against incoming strain",
        "hold firm under mounting shear",
        "absorb heavy frontal load",
        "steady the line against impact"
      ],
      "press": [
        "drive forward with relentless momentum",
        "advance methodically against hostile resistance",
        "push hard along the contested path",
        "apply sustained forward force"
      ],
      "block": [
        "bar direct frontal passage",
        "halt unverified intrusion",
        "refuse head-on entry",
        "check the advancing threat"
      ],
      "clamp": [
        "clamp inward across the margin",
        "tighten an inescapable grip",
        "close a hard vise around the target",
        "compress remaining room to maneuver"
      ],
      "slip": [
        "slip an oblique pass beneath the guard",
        "thread quietly through a narrow gap",
        "glide past outer scrutiny",
        "move low beneath the rigid barrier"
      ],
      "bypass": [
        "bypass the congested frontal wall",
        "skirt around the primary blockade",
        "circumvent direct choke points",
        "divert cleanly past outer resistance"
      ],
      "nudge": [
        "tip a decisive point of leverage",
        "apply precise force at a vulnerable joint",
        "work a compact mechanical advantage",
        "shift balance through a targeted probe"
      ],
      "pivot": [
        "pivot sideways onto a clear lane",
        "steer sharply around rising obstruction",
        "redirect momentum onto an indirect angle",
        "cut laterally onto open footing"
      ],
      "place": [
        "place a tangible token into custody",
        "deliver a concrete emblem across the gap",
        "seat a key physical piece in position",
        "commit a lasting marker at the threshold"
      ],
      "uncover": [
        "uncover a hidden recovery path",
        "reclaim dormant strength beneath the strain",
        "expose the underlying vulnerability",
        "open a sealed release channel"
      ],
      "yield": [
        "yield rigid counter-pressure",
        "let strained resistance soften",
        "lower unsustainable tension",
        "step back from destructive lockup"
      ],
      "vent": [
        "vent excess accumulated load",
        "bleed surplus pressure safely outward",
        "shed non-essential strain",
        "drain dangerous thermal buildup"
      ],
      "settle": [
        "settle turbulent motion into quiet rest",
        "bring agitated load to calm stillness",
        "lay residual struggle to rest",
        "stabilize the field into steady cadence"
      ],
      "align": [
        "align separate tracks into shared resonance",
        "synchronize converging streams without drift",
        "reunite severed threads into lasting harmony",
        "lock cooperating impulses into mutual accord"
      ],
      "decouple": [
        "sever the untenable bond",
        "break the destructive hold",
        "cut loose the fractured link",
        "end the contested entanglement"
      ],
      "shield": [
        "shield an exposed companion from harm",
        "shelter the vulnerable side from cross-shear",
        "interpose cover against surrounding danger",
        "guard the fragile bond under pressure"
      ]
    };

    // Participial Terminal Tail Variants (4 per T0..T3 + T3-Drift for 2-sentence Tier-2 synthesis)
    var TERMINAL_TAILS = {
      T0: [
        "returning the active carrier safely back to baseline equilibrium.",
        "draining residual strain until the route settles cleanly at rest.",
        "restoring safe clearance so the local floor resets without lockup.",
        "allowing spent momentum to subside onto a peaceful home floor."
      ],
      T1: [
        "bringing the interacting tracks into an earned, enduring phase resonance.",
        "locking the converging streams into mutual, zero-drift synchrony.",
        "sealing a durable, resonant alignment after clearing the trial.",
        "uniting the tested paths in lasting reciprocal harmony."
      ],
      T2: [
        "holding opposing pressures suspended across a charged standing floor.",
        "leaving counter-forces balanced in tense, unresolved equilibrium.",
        "preserving an unyielding vigil across a charged boundary standoff.",
        "keeping rival vectors poised in taut, unfinished suspense."
      ],
      T3_HARD: [
        "severing the untenable bond in an irreversible terminal parting.",
        "breaking contact permanently to forestall a harsher external crush.",
        "executing a final, irreversible separation under acute confinement.",
        "ending the collision with a permanent, decisive cut."
      ],
      T3_DRIFT: [
        "gradually decoupling shared paths across time while one anchor quietly retains the core resonance.",
        "allowing parallel trajectories to drift apart gently as inward memory preserves the enduring signal.",
        "loosening the outgrown coupling over time without hostile clash while quiet resonance endures.",
        "parting softly across the years while an inner trace continues to ring clear."
      ]
    };

    // Full Beat-3 Climax Sentences (4 per T0..T3 + T3-Drift; NEVER duplicates Beat-1/Beat-2 arena nouns)
    var ACT3_CLIMAX_BANK = {
      T0: [
        "On the closing leg, steady recovery acts to {V3}, returning the battered trajectory to peaceful baseline rest {CLOSE}.",
        "In the final stroke, controlled pathways open to {V3} and restore zero-preload equilibrium {CLOSE}.",
        "Once the climactic clash clears, spent momentum moves to {V3} and settles cleanly back onto quiet ground.",
        "After overcoming the final ordeal, resolving motion acts to {V3}, laying residual strain to rest {CLOSE}."
      ],
      T1: [
        "In the closing convergence, earned completion acts to {V3}, returning the tested travelers safely while sealing an enduring inward resonance.",
        "At the final junction, reciprocal resolve moves to {V3} and lock a durable, resonant alignment {CLOSE}.",
        "Having weathered the peak hazard window, the converging tracks act to {V3} into lasting, hard-won harmony.",
        "With the central threat overcome {CLOSE}, final motion acts to {V3} and restore an unbroken shared resonance."
      ],
      T2: [
        "At the closing boundary, counter-anchors act to {V3}, holding rival forces suspended across a charged, unresolved standing floor.",
        "Rather than surrendering custody {CLOSE}, the stationed guard moves to {V3} and maintain a tense, unyielding vigil.",
        "In the final posture, opposing vectors brace to {V3}, freezing the contested field in taut, unfinished equilibrium.",
        "When the dust settles {CLOSE}, neither side yields ground, acting instead to {V3} across a charged standoff."
      ],
      T3_HARD: [
        "Before closing pursuers can spring the final trap, a decisive stroke acts to {V3}, severing the bond in an irreversible protective parting.",
        "Confronted by an inescapable squeeze {CLOSE}, the climactic action moves to {V3} and execute a permanent, irreversible cut.",
        "At the terminal margin, a swift sacrificial stroke acts to {V3}, ending the entanglement before surrounding forces close in.",
        "With every retreat sealed off {CLOSE}, a final uncompromising blow acts to {V3} in permanent separation."
      ],
      T3_DRIFT: [
        "Across the closing horizon, gradual temporal drift acts to {V3}, decoupling shared paths over time while one anchor quietly retains the core resonance.",
        "As shared seasons recede {CLOSE}, diverging trajectories gently {V3} while inward memory preserves the enduring signal.",
        "In the final cadence, passing years widen the distance so former companions softly {V3}, leaving quiet resonance intact without hostile clash.",
        "Over the long arc of time, parallel lives gradually {V3} onto separate paths while a lone listener keeps the original signal alive."
      ]
    };

    // Zero-Repeat Coprime Deck Picker via @dqf/prng-weyl (with identical coprime gcd fallback)
    var FALLBACK_STRIDES = [17, 7, 11, 13, 19, 23, 29, 31, 1];
    function gcdFallback(aIn, bIn) {
      var a = Math.abs(Math.trunc(aIn)), b = Math.abs(Math.trunc(bIn));
      while (b !== 0) { var t = a % b; a = b; b = t; }
      return a;
    }

    function pickDisjointIndex(seed16, slotIdx, bankLen) {
      if (prngOps && typeof prngOps.pickDisjoint === "function") {
        return prngOps.pickDisjoint(seed16, slotIdx, bankLen);
      }
      var n = Math.trunc(bankLen || 0);
      if (n <= 1) return 0;
      var stride = 1;
      for (var i = 0; i < FALLBACK_STRIDES.length; i++) {
        if (gcdFallback(FALLBACK_STRIDES[i], n) === 1) { stride = FALLBACK_STRIDES[i]; break; }
      }
      var off = (seed16 >>> 0) % n;
      var st = ((Math.trunc(slotIdx || 0) % n) + n) % n;
      return cleanZero((off + Math.imul(st, stride)) % n);
    }

    var TACTILE_PROP_ROLES = {
      "fixture_prop": 1,
      "fixture_anchor": 1,
      "tool_wedge": 1,
      "adapter_wedge": 1,
      "rotor_anchor": 1
    };

    var ANIMATE_NON_PROP_SET = {
      "mouse":1,"mice":1,"rat":1,"rats":1,"dog":1,"dogs":1,"cat":1,"cats":1,"horse":1,"horses":1,
      "bird":1,"birds":1,"pet":1,"pets":1,"animal":1,"animals":1,"child":1,"children":1,"baby":1,"infant":1,
      "shark":1,"sharks":1,"whale":1,"whales":1,"wolf":1,"wolves":1,"bear":1,"bears":1,"lion":1,"lions":1,
      "tiger":1,"tigers":1,"snake":1,"snakes":1,"eagle":1,"eagles":1,"hawk":1,"deer":1,"fish":1,"hound":1,"hounds":1,
      "bull":1,"crow":1,"crows":1,"raven":1,
      "foot":1,"feet":1,"tooth":1,"teeth":1,"claw":1,"claws":1,"hand":1,"hands":1,"arm":1,"arms":1,
      "leg":1,"legs":1,"eye":1,"eyes":1,"face":1,"head":1,"heart":1,"shoulder":1,"shoulders":1,
      "finger":1,"fingers":1,"palm":1,"palms":1,"fist":1,"fists":1,"voice":1,"breath":1,"bone":1,"bones":1,"blood":1,"skin":1
    };

    var MECH_PROP_MODIFIER_SET = {
      "gear":1,"pinion":1,"sprocket":1,"saw":1,"hammer":1,"prybar":1,"crowbar":1,"ratchet":1,"machine":1,"steel":1,"iron":1
    };

    function isAnimateNonPropPhrase(srcText) {
      var ws = extractClauseWordsLower(srcText);
      if (ws.length === 0) return false;
      var last = ws[ws.length - 1];
      if (ws.length >= 2 && (MECH_PROP_MODIFIER_SET[ws[0]] || MECH_PROP_MODIFIER_SET[last])) {
        return false;
      }
      if (ANIMATE_NON_PROP_SET[last]) return true;
      for (var i = 0; i < ws.length; i++) {
        if (ANIMATE_NON_PROP_SET[ws[i]]) return true;
      }
      return false;
    }

    function isTactilePropNoun(nn) {
      if (!nn) return false;
      var sym = nn.sym || "@";
      var nr = String(nn.role || "");
      var subR = nn.subRole !== undefined ? Math.trunc(nn.subRole) : -1;
      var isPropRole = nr
        ? Boolean(TACTILE_PROP_ROLES[nr])
        : ((sym === "@" && (subR === 2 || subR === 3)) || (sym === "/" && (subR === 0 || subR === 2)));
      if (!isPropRole) return false;
      return !isAnimateNonPropPhrase(nn.src || "");
    }

    function computeSpanTactileProp(spanWords, nouns, fallbackProp) {
      if (!Array.isArray(nouns) || nouns.length === 0) return 0;
      if (!Array.isArray(spanWords) || spanWords.length === 0) return fallbackProp ? 1 : 0;
      var wordMap = Object.create(null);
      for (var w = 0; w < spanWords.length; w++) wordMap[spanWords[w]] = 1;
      var anySrcProvided = false;
      for (var i = 0; i < nouns.length; i++) {
        var nn = nouns[i];
        if (!isTactilePropNoun(nn)) continue;
        var nWords = extractClauseWordsLower(nn.src || "");
        if (nWords.length === 0) continue;
        anySrcProvided = true;
        var allInSpan = true;
        for (var k = 0; k < nWords.length; k++) {
          if (!wordMap[nWords[k]]) { allInSpan = false; break; }
        }
        if (allInSpan) return 1;
      }
      return anySrcProvided ? 0 : (fallbackProp ? 1 : 0);
    }

    var MOTION_PHRASE_NEUTRAL_BANK = {
      "nudge": [
        "tip a decisive point of leverage",
        "shift balance through a targeted opening",
        "apply a small decisive adjustment",
        "turn a narrow margin of advantage"
      ],
      "place": [
        "commit a decisive step across the threshold",
        "establish clear custody in position",
        "extend a binding gesture across the gap",
        "set a durable commitment in place"
      ],
      "pivot": [
        "turn sharply onto an indirect angle",
        "shift course around rising obstruction",
        "redirect momentum onto a side path",
        "move laterally onto clearer footing"
      ]
    };

    function pickRotor(arr, seed16, slotIdx) {
      return arr[pickDisjointIndex(seed16, slotIdx, arr.length)];
    }

    function verbPhrase(verbName, seed16, slotIdx, optFlags) {
      var bank = MOTION_PHRASE_BANK[verbName];
      if (optFlags) {
        if ((verbName === "nudge" || verbName === "place") && !optFlags.hasTactileProp) {
          bank = MOTION_PHRASE_NEUTRAL_BANK[verbName] || bank;
        } else if (verbName === "pivot" && optFlags.isIndoor) {
          bank = MOTION_PHRASE_NEUTRAL_BANK.pivot || bank;
        }
      }
      if (!bank) return String(verbName || "pivot");
      return pickRotor(bank, seed16, slotIdx);
    }

    function pickDistinctVerb(candidates, fallbackList, usedMap) {
      for (var i = 0; i < candidates.length; i++) {
        var c = candidates[i];
        if (c && !usedMap[c]) {
          usedMap[c] = 1;
          return c;
        }
      }
      for (var j = 0; j < fallbackList.length; j++) {
        var f = fallbackList[j];
        if (f && !usedMap[f]) {
          usedMap[f] = 1;
          return f;
        }
      }
      var last = candidates[0] || fallbackList[0] || "pivot";
      usedMap[last] = 1;
      return last;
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
    function evalS20Fir8(ampsWindow) {
      if (pllOps && typeof pllOps.dqf8TickDcZ2 === "function") {
        return pllOps.dqf8TickDcZ2(ampsWindow);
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
      if (z2Ops && typeof z2Ops.cmpZ2 === "function") {
        return z2Ops.cmpZ2(a, b, c, d);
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
      return String(s || "").replace(/^[^A-Za-z0-9\u00C0-\u024F$]+|[^A-Za-z0-9\u00C0-\u024F\x27\u2019-]+$/g, "");
    }

    function foldAccentsAscii(s) {
      return String(s || "")
        .replace(/[\u00e0-\u00e5]/g, "a")
        .replace(/[\u00e8-\u00eb]/g, "e")
        .replace(/[\u00ec-\u00ef]/g, "i")
        .replace(/[\u00f2-\u00f6]/g, "o")
        .replace(/[\u00f9-\u00fc]/g, "u")
        .replace(/\u00e7/g, "c")
        .replace(/\u00f1/g, "n");
    }

    function stemTokenLower(rawWord) {
      var w = foldAccentsAscii(stripEdgePunct(rawWord).replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "").toLowerCase());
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
        var clean = stripEdgePunct(tok).replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "");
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
        var stem = clean.replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "");
        var lw = stem.toLowerCase();
        if (!stem) {
          if (endsSent) atStart = true;
          continue;
        }
        var isPoss = /(?:\x27s|\u2019s|s\x27|s\u2019)$/i.test(clean);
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
      if (vEntry && vEntry.motionId && MOTION_VERBS[vEntry.motionId]) {
        return MOTION_VERBS[vEntry.motionId];
      }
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
        var cl = foldAccentsAscii(stripEdgePunct(parts[i]).replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "").toLowerCase());
        if (cl) out.push(cl);
      }
      return out;
    }

    var BACKSTORY_PARTICIPLE_HEADS = {
      "convicted": 1, "accused": 1, "sentenced": 1, "guilty": 1,
      "arrested": 1, "charged": 1, "haunted": 1, "blamed": 1, "suspected": 1
    };
    var BACKSTORY_PARTICIPLE_PREPS = { "of": 1, "for": 1, "with": 1, "by": 1 };
    var CUSTODIAL_STABILIZE_VERBS = { "brace": 1, "anchor": 1, "retain": 1, "shield": 1 };

    function extractSpanMotionVerbs(spanWords) {
      var found = [];
      for (var i = 0; i < spanWords.length; i++) {
        var w = spanWords[i];
        if (COMMON_STARTERS[w] && !STEM_TO_MOTION[w]) continue;
        var st = stemTokenLower(w);
        var mv = STEM_TO_MOTION[w] || (st ? STEM_TO_MOTION[st] : "");
        var lexOps = getLexOps();
        if (!mv && lexOps) {
          var lx = lexOps.resolveCompositional(w);
          if (lx.code >= 0) {
            var ld = lexOps.decode(lx.code);
            if ((ld.tap === 3 || ld.tap === 4) && ld.motionId > 0) mv = MOTION_VERBS[ld.motionId];
          }
        }
        if (mv && found.indexOf(mv) === -1) found.push(mv);
      }
      return found;
    }

    function extractActMotionVerbs(spanText, spanWords, ctxVerbs) {
      var ignoredIdx = Object.create(null);
      var ignoredTok = Object.create(null);
      var activeTok = Object.create(null);
      for (var i = 0; i < spanWords.length; i++) {
        if (i + 2 < spanWords.length && BACKSTORY_PARTICIPLE_HEADS[spanWords[i]] && BACKSTORY_PARTICIPLE_PREPS[spanWords[i + 1]]) {
          var pIdx = i + 2;
          if ((spanWords[pIdx] === "having" || spanWords[pIdx] === "not" || spanWords[pIdx] === "being") && pIdx + 1 < spanWords.length) {
            ignoredIdx[pIdx] = 1;
            pIdx = pIdx + 1;
          }
          ignoredIdx[pIdx] = 1;
          ignoredTok[spanWords[pIdx]] = 1;
          if (pIdx + 2 < spanWords.length && spanWords[pIdx + 1] === "and") {
            ignoredIdx[pIdx + 2] = 1;
            ignoredTok[spanWords[pIdx + 2]] = 1;
          }
        }
      }
      for (var j = 0; j < spanWords.length; j++) {
        if (!ignoredIdx[j]) activeTok[spanWords[j]] = 1;
      }

      var found = [];
      var vList = Array.isArray(ctxVerbs) ? ctxVerbs : [];
      var lowerSpan = String(spanText || "").toLowerCase();
      for (var vi = 0; vi < vList.length; vi++) {
        var ve = vList[vi];
        var roleStr = String(ve.role || "");
        if (roleStr === "negate_diverge" || roleStr === "without_diverge" || roleStr.indexOf("query_") === 0) continue;
        var vTok = foldAccentsAscii(stripEdgePunct(ve.src || "").replace(/(?:\x27s|\u2019s|s\x27|s\u2019)$/i, "").toLowerCase());
        if (!vTok) continue;
        if (!activeTok[vTok] && (ignoredTok[vTok] || lowerSpan.indexOf(vTok) === -1)) continue;
        var cmv = mapVerbToMotion(ve);
        if (cmv && found.indexOf(cmv) === -1) found.push(cmv);
      }

      var filteredWords = [];
      for (var k = 0; k < spanWords.length; k++) {
        if (!ignoredIdx[k]) filteredWords.push(spanWords[k]);
      }
      var lexFound = extractSpanMotionVerbs(filteredWords);
      for (var li = 0; li < lexFound.length; li++) {
        if (found.indexOf(lexFound[li]) === -1) found.push(lexFound[li]);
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

    var INTRO_PREPS = {
      "on":1,"in":1,"at":1,"during":1,"after":1,"before":1,"inside":1,"within":1,"across":1,"along":1,
      "under":1,"beneath":1,"over":1,"through":1,"amid":1,"amidst":1,"near":1,"outside":1,"guided":1,
      "armed":1,"when":1,"while":1,"although":1,"though":1,"once":1,"since":1,"until":1,"from":1
    };
    var DUAL_SUBJ_TOKENS = { "two":1,"both":1,"pair":1,"couple":1,"duo":1 };
    var PLURAL_SUBJ_TOKENS = {
      "we":1,"they":1,"three":1,"four":1,"five":1,"six":1,"seven":1,"eight":1,"nine":1,"ten":1,"eleven":1,"twelve":1,
      "several":1,"many":1,"multiple":1,"all":1,"crew":1,"team":1,"group":1,"unit":1,"squad":1,"council":1,
      "jurors":1,"passengers":1,"survivors":1,"workers":1,"friends":1,"companions":1,"partners":1,"brothers":1,"sisters":1,
      "nodes":1,"peers":1,"voices":1,"members":1,"forces":1,"factions":1,"rivals":1,
      "guards":1,"wardens":1,"officers":1,"custodians":1,"soldiers":1,"agents":1
    };
    var SINGULAR_DETS = { "a":1,"an":1,"one":1,"he":1,"she":1,"i":1,"each":1,"every":1,"lone":1,"solitary":1,"single":1 };
    var FINITE_AUX_SING = { "is":1,"was":1,"has":1,"does":1 };
    var FINITE_AUX_PLUR = { "are":1,"were":1,"have":1,"do":1 };
    var BONDED_PARTNER_SET = {
      "fiance":1,"fiancee":1,"fianc\u00e9":1,"fianc\u00e9e":1,"wife":1,"husband":1,"bride":1,"groom":1,"couple":1,"lover":1,"lovers":1,
      "companion":1,"companions":1,"partner":1,"partners":1
    };
    var ALLY_SHIFT_SET = {
      "ally":1,"allies":1,"allied":1,"friend":1,"friends":1,"befriend":1,"befriends":1,"befriended":1,
      "companion":1,"companions":1,"partner":1,"partners":1,"sidekick":1,"teammate":1,"teammates":1,"duo":1,"trio":1
    };

    // Inspects grammatical subject number of the opening primary clause (ignoring subordinate/object crowds)
    function detectPrimarySubjectNumber(sentences) {
      if (!Array.isArray(sentences) || sentences.length === 0) return "singular";
      var s0 = String(sentences[0] || "").trim();
      if (!s0) return "singular";

      // Strip leading prepositional/adverbial clauses before comma ("On Devil's Night, in Detroit, a young woman...")
      var segs = s0.split(",");
      var mainIdx = 0;
      while (mainIdx < segs.length - 1) {
        var fw = extractClauseWordsLower(segs[mainIdx]);
        if (fw.length > 0 && INTRO_PREPS[fw[0]]) {
          mainIdx++;
        } else {
          break;
        }
      }
      var mainClause = segs.slice(mainIdx).join(" ");
      // Truncate before subordinate clauses ("where ...", "who ...", "while ...", "when ...", "because ...")
      var subCut = mainClause.split(/\b(?:where|while|when|because|although|though|which|after|before)\b/i)[0] || mainClause;
      var words = extractClauseWordsLower(subCut);
      if (words.length === 0) return "singular";

      // Extract subject NP tokens up to the first finite verb
      var subjWords = [];
      var verbWord = "";
      for (var i = 0; i < words.length && i < 12; i++) {
        var w = words[i];
        if (FINITE_AUX_SING[w] || FINITE_AUX_PLUR[w]) {
          verbWord = w;
          break;
        }
        if (i > 0 && w.length > 3 && STEM_TO_MOTION[stemTokenLower(w)] && !SINGULAR_DETS[w] && !PLURAL_SUBJ_TOKENS[w]) {
          verbWord = w;
          break;
        }
        subjWords.push(w);
      }

      var hasAndInSubj = subjWords.indexOf("and") > 0;
      for (var j = 0; j < subjWords.length; j++) {
        if (DUAL_SUBJ_TOKENS[subjWords[j]]) return "dual";
      }
      for (var k = 0; k < subjWords.length; k++) {
        if (PLURAL_SUBJ_TOKENS[subjWords[k]]) return "plural";
      }
      if (hasAndInSubj) return "dual";
      if (FINITE_AUX_PLUR[verbWord]) return "plural";
      if (FINITE_AUX_SING[verbWord]) return "singular";
      if (subjWords.length > 0 && SINGULAR_DETS[subjWords[0]]) return "singular";
      if (verbWord && verbWord.length > 3 && verbWord.slice(-1) === "s" && verbWord.slice(-2) !== "ss") return "singular";
      return "singular";
    }

    var BACKSTORY_STOP_CONJ = { "while": 1, "when": 1, "as": 1, "before": 1, "after": 1, "until": 1, "but": 1, "though": 1, "although": 1 };

    function filterOutBackstorySpanWords(spanWords) {
      var out = [];
      var skipLeft = 0;
      for (var i = 0; i < spanWords.length; i++) {
        var w = spanWords[i];
        if (skipLeft > 0) {
          if (BACKSTORY_STOP_CONJ[w]) {
            skipLeft = 0;
            out.push(w);
          } else {
            skipLeft--;
          }
          continue;
        }
        if (i + 2 < spanWords.length && BACKSTORY_PARTICIPLE_HEADS[w] && BACKSTORY_PARTICIPLE_PREPS[spanWords[i + 1]]) {
          skipLeft = 6;
          continue;
        }
        out.push(w);
      }
      return out;
    }

    function detectCastArchetype(earlyWords, transitHits, sentences) {
      var subjNum = detectPrimarySubjectNumber(sentences);
      var cleanEarly = filterOutBackstorySpanWords(earlyWords);
      var dyadHits = countSetHits(cleanEarly, DYAD_SET);
      var partnerHits = countSetHits(cleanEarly, BONDED_PARTNER_SET);
      var crewHits = countSetHits(cleanEarly, CREW_SET);
      var rivalHits = countSetHits(cleanEarly, RIVAL_SET);

      if (subjNum === "dual") return "dyad";
      if (subjNum === "singular") {
        // Solo protagonist: only promote to "dyad" when an explicit bonded partner is co-present in Act 1;
        // NEVER misclassify a solo protagonist as "crew" over background/antagonist group nouns!
        if (partnerHits > 0) return "dyad";
        return transitHits > 0 ? "transit_operator" : "solitary";
      }
      if (dyadHits > 0 && dyadHits >= crewHits) return "dyad";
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

    // Detects any repeated 4-word phrase across different sentences (for verification)
    function hasCrossSentenceFourgramEcho(proseStr) {
      var sents = String(proseStr || "").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
      if (sents.length < 2) return false;
      var globalSeen = Object.create(null);
      for (var si = 0; si < sents.length; si++) {
        var words = extractClauseWordsLower(sents[si]);
        var localSeen = Object.create(null);
        for (var wi = 0; wi + 3 < words.length; wi++) {
          var gram = words[wi] + " " + words[wi + 1] + " " + words[wi + 2] + " " + words[wi + 3];
          if (gram.length < 15) continue;
          if (globalSeen[gram]) return true;
          localSeen[gram] = 1;
        }
        var keys = Object.keys(localSeen);
        for (var ki = 0; ki < keys.length; ki++) globalSeen[keys[ki]] = 1;
      }
      return false;
    }

    // ---- Bijective SISO Topology Codec: { tier, circuit, vessel, terminal, verbCodes } <-> [a, b] ----
    function normalizeSpec(spec) {
      var s = spec || {};
      var tier = Math.max(0, Math.min(2, Math.trunc(s.tier || 0)));
      var cIdx = typeof s.circuit === "number" ? (s.circuit & 7) : Math.max(0, CIRCUITS.indexOf(String(s.circuit || "P0")));
      var vIdx = typeof s.vessel === "number" ? (s.vessel & 3) : Math.max(0, VESSELS.indexOf(String(s.vessel || "A")));
      var tIdx = typeof s.terminal === "number" ? (s.terminal & 3) : Math.max(0, TERMINALS.indexOf(String(s.terminal || "T0")));
      var rawCodes = Array.isArray(s.verbCodes) ? s.verbCodes : [];
      var maxVerbs = getZintOps() ? 16 : 8;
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

      var Z = getZintOps();
      if (Z) {
        var acc = Z.Z1.shl(9).add(Z.fromNum(hdr9));
        for (var j = 0; j < ns.verbCodes.length; j++) {
          acc = acc.shl(5).add(Z.fromNum(ns.verbCodes[j]));
        }
        var aZ = acc.shl(1).add(Z.Z1);
        return [aZ, Z.fromNum(bNum)];
      }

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

      var Z = getZintOps();
      if (Z) {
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

    // ---- Native S20 2-Channel Trajectory Classifier & Zero-Echo Fermat-17 Story Composer ----
    function synthesizeFromRosetta(inputCtx) {
      var ctx = inputCtx || {};
      if (typeof inputCtx === "string") {
        var wOps = getWireOps();
        if (wOps && typeof wOps.encodeTextToRosetta === "function") {
          ctx = wOps.encodeTextToRosetta(inputCtx, "kinematic_uleb");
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

      // Inspect noun classes & structural markers (including base(_) & gradient(>) spatial sub-roles & tactile prop tangibility)
      var symCounts = Object.create(null);
      var hasSpeechWedge = false, hasShearSpectrum = false, hasOrderLattice = false, hasTargetAnchor = false;
      var hasTactileProp = 0;
      var terrainSpanHits = 0, enclosureRoomHits = 0, busMediumHits = 0, transitGradHits = 0;
      for (var ni = 0; ni < nouns.length; ni++) {
        var nn = nouns[ni];
        var sym = nn.sym || "@";
        symCounts[sym] = (symCounts[sym] || 0) + 1;
        var nr = String(nn.role || "");
        if (isTactilePropNoun(nn)) {
          hasTactileProp = 1;
        }
        if (nr === "speech_wedge") hasSpeechWedge = true;
        if (nr === "shear_spectrum") hasShearSpectrum = true;
        if (nr === "order_lattice") hasOrderLattice = true;
        if (nr === "target_anchor") hasTargetAnchor = true;
        if (nr === "terrain_span") terrainSpanHits++;
        if (nr === "enclosure_room") enclosureRoomHits++;
        if (nr === "bus_medium") busMediumHits++;
        if (nr === "transit_gradient") transitGradHits++;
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

      // Tail window = final sentence (extending to final 2 clauses only when final sentence has < 8 words)
      // Prevents penultimate climax violence from polluting a peaceful or bittersweet final resolution!
      var finalSentWords = sentences.length > 0 ? extractClauseWordsLower(sentences[sentences.length - 1]) : [];
      var finalClauseWords = clauses.length > 0 ? extractClauseWordsLower(clauses[clauses.length - 1]) : finalSentWords;
      var tailWords = finalSentWords.length >= 8
        ? finalSentWords
        : (clauses.length >= 2
          ? extractClauseWordsLower(clauses.slice(clauses.length - 2).join(" "))
          : (finalClauseWords.length > 0 ? finalClauseWords : allWords));

      var pursuitHits = countSetHits(allWords, PURSUIT_SET);
      var clockStrainHits = countSetHits(allWords, CLOCK_STRAIN_SET);
      var terrainWeatherHits = countSetHits(allWords, TERRAIN_WEATHER_SET);
      var hazardHits = clockStrainHits + terrainWeatherHits;
      var transitHits = countSetHits(allWords, TRANSIT_SET);
      var stealthHits = countSetHits(allWords, STEALTH_P1_SET);
      var pressureP6Hits = countSetHits(allWords, PRESSURE_P6_SET);
      var driftAllHits = countSetHits(allWords, TEMPORAL_DRIFT_SET);
      var strictGateHits = countSetHits(allWords, GATE_STRICT_SET);

      var tailHardRupture = countSetHits(tailWords, HARD_RUPTURE_SET);
      var tailDrift = countSetHits(tailWords, TEMPORAL_DRIFT_SET);
      var tailResonance = countSetHits(tailWords, RESONANCE_T1_SET);
      var tailSafeDrain = countSetHits(tailWords, SAFE_DRAIN_T0_SET);
      var tailCharged = countSetHits(tailWords, CHARGED_T2_SET);

      // ---- Feed Per-Clause Impulses into 2-Channel S20 8-Tap Galois-Conjugate Damper ----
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

        var hazBondDrag = (!isLastCl && hasLateRecovery) ? 0 : (cHaz > 0 && cHard > 0 ? -2 : 0);
        var endRecoveryBoost = (isLastCl && (cRes + cSafe) > 0 && cHard === 0) ? 4 : 0;
        var bAmp = clampAmp20(cRes * 8 + cSafe * 3 - cHard * 11 - cDrift * 5 + hazBondDrag + endRecoveryBoost);
        var sAmp = clampAmp20(cChg * 6 + cP6 * 6 + (isLastCl && hasLateRecovery ? 0 : cHaz * 4) + cHard * 4 - cSafe * 8 - cRes * 3 - endRecoveryBoost);

        bondTicks.push(bAmp, bAmp, bAmp);
        strainTicks.push(sAmp, sAmp, sAmp);
      }

      var dcBond = evalS20Fir8(bondTicks);
      var dcStrain = evalS20Fir8(strainTicks);

      // Density-Aware Vessel A..D Classification (Sub-Role & Open-Terrain Aware; No Blind Vault Default)
      var vessel = "B";
      var hasStrictCustodial = /\b(?:prison|penitentiary|cell|cellblock|asylum|bunker|submarine|vault|deliberation|jury)\b/i.test(rawText);
      var hasSoftStationWard = /\b(?:ward|station)\b/i.test(rawText);
      var hasPocketCue = /\b(?:barn|cabin|apartment|loft|rooftop|cathedral|church|club|diner|restaurant|tavern|bar|warehouse|compound|hideout|corner|trap|posse|mob|margin|pocket|siege|beset|city)\b/i.test(rawText);
      var gateIsDominant = strictGateHits > 0 && (strictGateHits * 45 >= Math.max(1, wordCount));
      var hasWideGeoLex = /\b(?:across|ranch|ranches|valley|road|highway|channel|strait|open|network|field|fields|land|summit|north|country|coast|ocean|sea|jungle|river|desert|wilderness|frontier|island|shore|miles|overseas|abroad|homeward)\b/i.test(rawText);
      var hasOpenRouteCue = transitHits >= 2 ||
        hasWideGeoLex ||
        (terrainSpanHits > enclosureRoomHits && (terrainSpanHits + transitGradHits) >= 1) ||
        (transitHits >= 1 && (terrainSpanHits >= 1 || transitGradHits >= 1 || driftAllHits >= 2));
      var hasCustodialEnclosure = hasStrictCustodial || (hasSoftStationWard && !hasOpenRouteCue);

      if (gateIsDominant && !transitHits) {
        vessel = "B";
      } else if (hasCustodialEnclosure && pursuitHits <= 1) {
        vessel = "A";
      } else if (hasPocketCue || (pressureP6Hits >= 2 && pursuitHits > 0 && !hasOpenRouteCue)) {
        vessel = "C";
      } else if (hasOpenRouteCue) {
        vessel = "D";
      } else if (enclosureRoomHits > 0 && pursuitHits <= 1 && terrainSpanHits === 0) {
        vessel = "A";
      } else if (wordCount <= 45 && ((symCounts["|"] || 0) > 0 || busMediumHits > 0) && (hasBefore || hasIfWhen || stealthHits > 0)) {
        vessel = "B";
      } else if ((symCounts["^"] || 0) > 0 || pressureP6Hits > 0 || pursuitHits > 0 || hazardHits > 0 || tailHardRupture > 0 || motionVerbs.indexOf("clamp") !== -1 || hasShearSpectrum) {
        vessel = "C";
      } else if (driftAllHits > 0 || transitHits > 0 || terrainSpanHits > 0 || transitGradHits > 0) {
        vessel = "D";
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

        if (motionVerbs.length <= 1 && clList.length <= 1) scoreP[0] += 8;

        var nonHazardStealth = (hazardHits > 0 && stealthHits <= 1 && /\bslip(?:ped|ping)?\b/i.test(rawText) && !/\b(?:bypass|feint|decoy|sneak|smuggle|distract|diversion)\b/i.test(rawText))
          ? 0
          : stealthHits;
        if (nonHazardStealth > 0 && (nonHazardStealth * 60 >= Math.max(1, wordCount))) {
          scoreP[1] = nonHazardStealth * 9 + ((symCounts["|"] || 0) > 0 ? 3 : 0) + ((symCounts["~"] || 0) > 0 ? 2 : 0);
        }

        if (hasIfWhen && wordCount <= 60) scoreP[2] += 6;
        if (hasBefore && wordCount <= 60) scoreP[2] += 3;
        if (transitHits > 0 && hazardHits > 0) scoreP[2] += (transitHits + hazardHits) * 4;
        if (tailSafeDrain > 0 && wordCount <= 80) scoreP[2] += tailSafeDrain * 3;

        if (hasNotBecauseBut) scoreP[3] += 18;
        if (hasContrast && wordCount <= 80) scoreP[3] += 7;
        if (motionVerbs.indexOf("retain") !== -1 || motionVerbs.indexOf("uncover") !== -1) scoreP[3] += 3;

        if (hasWhile && wordCount <= 70) scoreP[4] += 5;
        if (tailResonance > 0 && transitHits === 0 && pursuitHits === 0) scoreP[4] += tailResonance * 5;
        if (motionVerbs.indexOf("align") !== -1 && (motionVerbs.indexOf("pivot") !== -1 || motionVerbs.indexOf("brace") !== -1)) {
          scoreP[4] += 4;
        }

        if (driftAllHits > 0 && tailHardRupture === 0 && pursuitHits === 0) scoreP[5] += driftAllHits * 6;
        if (motionVerbs.indexOf("decouple") !== -1 && pressureP6Hits === 0 && hazardHits === 0 && pursuitHits === 0) scoreP[5] += 7;

        if (pressureP6Hits > 0) scoreP[6] += pressureP6Hits * 6;
        if (pursuitHits > 0) scoreP[6] += pursuitHits * 5;
        if (hasSpeechWedge && (symCounts["^"] || 0) > 0) scoreP[6] += 7;
        if (tailHardRupture > 0 && pressureP6Hits > 0) scoreP[6] += 8;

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

        var bondStronglyNeg = cmpZ2PairInt(dcBond[0], dcBond[1], -2, 0) <= 0;
        var bondModeratelyPos = cmpZ2PairInt(dcBond[0], dcBond[1], 3, 0) >= 0;
        var strainDrainedOrCalm = cmpZ2PairInt(dcStrain[0], dcStrain[1], 1, 0) <= 0;

        if (tailHardRupture > 0 && (bondStronglyNeg || tailHardRupture > tailResonance + tailSafeDrain)) {
          terminal = "T3";
          t3Mode = "hard";
        } else if (tailDrift > 0 && tailHardRupture === 0 && tailDrift > tailResonance && (bondStronglyNeg || circuit === "P5")) {
          terminal = "T3";
          t3Mode = "drift";
        } else if (tailResonance > 0 && (tailHardRupture === 0 || tailResonance + tailSafeDrain > tailHardRupture) && (bondModeratelyPos || tailResonance >= 1)) {
          terminal = "T1";
        } else if (tailSafeDrain > 0 && (tailHardRupture === 0 || tailSafeDrain >= tailHardRupture) && (strainDrainedOrCalm || tailSafeDrain > tailCharged)) {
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

      // Fermat-17 Disjoint Arena Slots: Beat 1 uses vLead (slot 0), Beat 2 uses NO repeated vMid, Beat 3 uses vClose (slot 2)
      var isOutdoorTransitHazard = (pursuitHits === 0) &&
        (terrainWeatherHits > 0 || transitHits >= 2 || (transitHits === 1 && vessel === "D"));
      var verbFlags = {
        hasTactileProp: hasTactileProp,
        isIndoor: ((vessel === "A" || vessel === "B") && transitHits === 0) ? 1 : 0
      };
      var vb = VESSEL_BANK[vessel];
      var vLead = pickRotor(vb.lead, seed16, 0);
      var vMid = pickRotor(vb.mid, seed16, 1);
      var vClose = pickRotor(vb.close, seed16, 2);
      var tailBankKey = terminal === "T3" ? (t3Mode === "drift" ? "T3_DRIFT" : "T3_HARD") : terminal;
      var prose = "";

      if (tier === 0) {
        var t0Idle = [
          "An unloaded opening signal registers across a quiet baseline without introducing frontal resistance, settling immediately back to neutral equilibrium.",
          "A brief sub-threshold pulse crosses an uncontested floor with zero active preload, resting cleanly at baseline equilibrium.",
          "Across an idle boundary channel, a minimal contact marker registers without shear or lockup and settles at quiet equilibrium.",
          "A light baseline ping touches an open floor without contested load and returns directly to rest."
        ];
        prose = rawText
          ? pickRotor(t0Idle, seed16, 0)
          : "No active collision vector is loaded; the baseline field rests at quiet zero-preload equilibrium.";
      } else if (tier === 1) {
        var mv0 = motionVerbs[0] || "pivot";
        var mv1 = (motionVerbs[1] && motionVerbs[1] !== mv0) ? motionVerbs[1] : "";
        if (isQuestion) {
          prose = vLead + ", a directed inquiry probes whether active agencies can " + verbPhrase(mv0, seed16, 0, verbFlags) +
            (mv1 ? (" and " + verbPhrase(mv1, seed16, 1, verbFlags)) : "") + " before committing durable state.";
        } else if (mv1) {
          prose = vLead + ", an initiating vector moves to " + verbPhrase(mv0, seed16, 0, verbFlags) +
            " before acting to " + verbPhrase(mv1, seed16, 1, verbFlags) + ", clearing " + vMid + " without residual lockup.";
        } else {
          prose = vLead + ", a focused impulse acts to " + verbPhrase(mv0, seed16, 0, verbFlags) +
            " before settling cleanly onto the baseline floor.";
        }
      } else if (useThreeActArc) {
        // ---- 3-Act Multi-Paragraph / Multi-Sentence Cohesive Arc (Zero Repeated Arena or Verb Phrases) ----
        var nSent = sentences.length;
        var cut1 = Math.max(1, Math.trunc(nSent / 3));
        var cut2 = Math.max(cut1 + 1, Math.trunc((nSent * 2) / 3));
        if (cut2 >= nSent) cut2 = Math.max(1, nSent - 1);

        var act1Span = sentences.slice(0, cut1).join(" ");
        var act2Span = sentences.slice(cut1, cut2).join(" ");
        var act3Span = sentences.slice(cut2).join(" ");
        var act1Words = extractClauseWordsLower(act1Span);
        var act2Words = extractClauseWordsLower(act2Span);
        var act3Words = extractClauseWordsLower(act3Span);

        var act1HardRupture = countSetHits(act1Words, HARD_RUPTURE_SET);
        var castKey = detectCastArchetype(act1Words.length ? act1Words : allWords, transitHits, sentences);
        var castSlot = pickDisjointIndex(seed16, 0, CAST_BANK[castKey].length);
        var castPhrase = CAST_BANK[castKey][castSlot];
        var castIsPlural = Boolean(CAST_PLURAL_MASK[castKey] && CAST_PLURAL_MASK[castKey][castSlot]);

        var act1Verbs = extractActMotionVerbs(act1Span, act1Words, verbs);
        var act2Verbs = extractActMotionVerbs(act2Span, act2Words, verbs);
        var act3Verbs = extractActMotionVerbs(act3Span, act3Words, verbs);
        var act1VerbFlags = {
          hasTactileProp: computeSpanTactileProp(act1Words, nouns, hasTactileProp),
          isIndoor: verbFlags.isIndoor
        };
        var act2VerbFlags = {
          hasTactileProp: computeSpanTactileProp(act2Words, nouns, hasTactileProp),
          isIndoor: verbFlags.isIndoor
        };
        var act3VerbFlags = {
          hasTactileProp: computeSpanTactileProp(act3Words, nouns, hasTactileProp),
          isIndoor: verbFlags.isIndoor
        };

        // Enforce disjoint verb selection across Beat 1, Beat 2, and Beat 3
        // Require explicit counter-hunt / vengeance cue so custodial tragedies (e.g., prison death-row narratives) never false-trigger counter-hunt templates!
        var usedVerbs = Object.create(null);
        var hasExplicitCounterHunt = /\b(?:avenge|avenges|avenging|revenge|vengeance|hunts\s+down|hunting\s+down)\b/i.test(rawText);
        var earlyLossRevengeArc = (act1HardRupture >= 2 && nSent >= 4 && hasExplicitCounterHunt);

        var act1CustodialLead = "";
        if (!earlyLossRevengeArc && act1Verbs.indexOf("decouple") !== -1) {
          for (var cvi = 0; cvi < act1Verbs.length; cvi++) {
            if (CUSTODIAL_STABILIZE_VERBS[act1Verbs[cvi]]) {
              act1CustodialLead = act1Verbs[cvi];
              break;
            }
          }
        }

        var vAct1 = pickDistinctVerb(
          earlyLossRevengeArc ? ["uncover", "anchor", act1Verbs[0]] : [act1CustodialLead, act1Verbs[0], motionVerbs[0]],
          ["anchor", "press", "pivot"],
          usedVerbs
        );
        var vAct1b = "";
        if (!earlyLossRevengeArc && (act1Verbs.indexOf("shield") !== -1 || castKey === "dyad" || act1Verbs.length >= 2)) {
          var cand1b = act1Verbs.indexOf("shield") !== -1 ? "shield" : (act1Verbs[1] === "decouple" && act1CustodialLead ? "" : act1Verbs[1]);
          vAct1b = pickDistinctVerb(
            [cand1b, castKey === "dyad" ? "shield" : ""],
            ["brace", "retain"],
            usedVerbs
          );
        }

        var vAct2 = pickDistinctVerb(
          [
            (circuit === "P6" && !earlyLossRevengeArc && act2Verbs.indexOf("clamp") !== -1) ? "clamp" : "",
            earlyLossRevengeArc ? "press" : "",
            (transitHits > 0 && act2Verbs.indexOf("pivot") !== -1) ? "pivot" : "",
            act2Verbs[0],
            act2Verbs[1],
            motionVerbs[1]
          ],
          [circuit === "P6" ? "clamp" : (circuit === "P1" ? "slip" : "pivot"), "nudge", "brace"],
          usedVerbs
        );

        var vAct3 = pickDistinctVerb(
          [
            (terminal === "T1" && act3Verbs.indexOf("align") !== -1) ? "align" : "",
            (terminal === "T0" && act3Verbs.indexOf("settle") !== -1) ? "settle" : "",
            (terminal === "T0" && act3Verbs.indexOf("anchor") !== -1) ? "anchor" : "",
            (t3Mode === "drift" && act3Verbs.indexOf("yield") !== -1) ? "yield" : "",
            act3Verbs[act3Verbs.length - 1],
            act3Verbs[0]
          ],
          [terminal === "T3" ? "decouple" : (terminal === "T1" ? "align" : (terminal === "T0" ? "settle" : "brace")), "retain", "vent"],
          usedVerbs
        );

        // Beat 1: Setup & Cast Geometry (Names vLead ONCE)
        var beat1Templates;
        if (earlyLossRevengeArc) {
          beat1Templates = [
            vLead + ", a brutal opening assault shatters " + castPhrase + ", leaving a returning survivor to " + verbPhrase(vAct1, seed16, 0, act1VerbFlags) + ".",
            vLead + ", sudden violent rupture tears apart " + castPhrase + " before a revived counter-force rises to " + verbPhrase(vAct1, seed16, 0, act1VerbFlags) + ".",
            "After an ambush violently severs " + castPhrase + " inside " + vMid + ", a relentless returning agent emerges to " + verbPhrase(vAct1, seed16, 0, act1VerbFlags) + ".",
            vLead + ", catastrophic early loss fractures " + castPhrase + " and sets a lone avenging vector in motion to " + verbPhrase(vAct1, seed16, 0, act1VerbFlags) + "."
          ];
        } else {
          var vWorks = castIsPlural ? "work" : "works";
          var vMoves = castIsPlural ? "move" : "moves";
          var vSeeks = castIsPlural ? "seek" : "seeks";
          var vSetsOut = castIsPlural ? "set out" : "sets out";
          var b1TailHorizon = vessel === "A" ? " under sustained internal watch" : " beneath an unforgiving outer horizon";
          var b1TailGround = vessel === "A" ? " across a tightly bounded floor" : " across shifting ground";
          beat1Templates = [
            vLead + ", " + castPhrase + " " + vWorks + " to " + verbPhrase(vAct1, seed16, 0, act1VerbFlags) +
              (vAct1b ? (" while acting to " + verbPhrase(vAct1b, seed16, 1, act1VerbFlags)) : " along a committed forward course") + ".",
            vLead + ", baseline momentum takes shape as " + castPhrase + " " + vMoves + " to " + verbPhrase(vAct1, seed16, 0, act1VerbFlags) +
              (vAct1b ? (" and " + verbPhrase(vAct1b, seed16, 1, act1VerbFlags)) : b1TailHorizon) + ".",
            vLead + ", an opening trajectory unfolds as " + castPhrase + " " + vSeeks + " to " + verbPhrase(vAct1, seed16, 0, act1VerbFlags) +
              (vAct1b ? (" while keeping readiness to " + verbPhrase(vAct1b, seed16, 1, act1VerbFlags)) : " without tripping early resistance") + ".",
            vLead + ", " + castPhrase + " " + vSetsOut + " to " + verbPhrase(vAct1, seed16, 0, act1VerbFlags) +
              (vAct1b ? (" while working to " + verbPhrase(vAct1b, seed16, 1, act1VerbFlags)) : b1TailGround) + "."
          ];
        }
        var beat1 = pickRotor(beat1Templates, seed16, 0);

        // Beat 2: Mid-Passage Escalation / Hinge (Zero repetition of Beat-1 vLead or Beat-3 vClose!)
        var midPressureHits = countSetHits(act2Words, PRESSURE_P6_SET) + pressureP6Hits;
        var midStealthHits = countSetHits(act2Words, STEALTH_P1_SET);
        var v2Phrase = verbPhrase(vAct2, seed16, 2, act2VerbFlags);
        var beat2Templates;

        if (earlyLossRevengeArc) {
          beat2Templates = [
            "Methodically dismantling entrenched adversaries one tier at a time, the counter-campaign moves to " +
              v2Phrase + " even when a counter-threat targets a remaining ally.",
            "Advancing through the opposing hierarchy step by step, the returning force acts to " +
              v2Phrase + " while shielding vulnerable bystanders caught in the crossfire.",
            "As entrenched adversaries rally around a central instigator and seize leverage, the advancing counter-force refuses to stall, moving to " +
              v2Phrase + ".",
            "Cutting upward through the opposing network, sustained counter-pressure acts to " +
              v2Phrase + " despite a desperate counter-clamp."
          ];
        } else if ((circuit === "P6" || midPressureHits >= 2) && pursuitHits > 0) {
          beat2Templates = (vessel === "D") ? [
            "Midway across the exposed span, sudden converging pressure forces a hard defensive turn to " +
              v2Phrase + " while active pursuers close the flanks.",
            "Along the contested middle stretch, an escalating surge forces an urgent move to " +
              v2Phrase + " as outside pursuers close the gap.",
            "When acute cross-shear spikes along the open corridor, reactive force acts to " +
              v2Phrase + " under converging pursuit.",
            "An abrupt mid-journey shock compels the forward track to " +
              v2Phrase + " while hostile chasers converge across the field."
          ] : [
            "Midway through the arc, unintended over-force triggers an abrupt inward squeeze to " +
              v2Phrase + ", drawing converging external pursuit.",
            "As containment tightens, an escalating surge trips a hard inward lock to " +
              v2Phrase + " while active pursuers close the perimeter.",
            "When sudden panic spikes local preload past the safety limit, reactive force acts to " +
              v2Phrase + " and draws outside pursuit.",
            "An irreversible mid-course misstep acts to " +
              v2Phrase + ", collapsing safe clearance as outside chasers converge."
          ];
        } else if (isOutdoorTransitHazard) {
          beat2Templates = [
            "Midway along the route, escalating environmental shear and a shrinking timing window force an urgent maneuver to " +
              v2Phrase + ".",
            "As surface traction falters under steepening grade and clock pressure, corrective control acts to " +
              v2Phrase + " before the deadline expires.",
            "Confronted by mechanical strain and severe weather shear, an active recovery stroke moves to " +
              v2Phrase + " without losing forward registration.",
            "When terrain hazards and a narrowing schedule threaten the run, coordinated steering acts to " +
              v2Phrase + "."
          ];
        } else if (pursuitHits === 0 && !isOutdoorTransitHazard && clockStrainHits > 0) {
          beat2Templates = [
            "As the remaining timing window narrows inside the enclosure, mounting internal strain forces a focused move to " +
              v2Phrase + ".",
            "With scheduled hours running short and internal tension climbing, steady custodial control acts to " +
              v2Phrase + " before the deadline closes.",
            "Under a shrinking countdown and heavy procedural weight, a measured internal turn moves to " +
              v2Phrase + " without breaking composure.",
            "When late-hour strain tightens against the closing schedule, deliberate restraint acts to " +
              v2Phrase + "."
          ];
        } else if (circuit === "P6" || midPressureHits >= 2) {
          beat2Templates = (vessel === "D") ? [
            "Along the exposed middle stretch, an escalating surge forces a decisive move to " +
              v2Phrase + " before narrowing margins stall the run.",
            "Midway across the open span, acute cross-load spikes and compels the carrier to " +
              v2Phrase + ".",
            "Under mounting headwinds across the open track, unbuffered strain acts to " +
              v2Phrase + " without losing forward footing.",
            "Rising friction along the extended route compresses clearance, forcing active control to " +
              v2Phrase + "."
          ] : [
            "As containment tightens, an escalating surge trips a hard inward lock to " +
              v2Phrase + ", narrowing the remaining safety margin.",
            "Midway through the sequence, acute internal preload spikes and forces a decisive move to " +
              v2Phrase + ".",
            "Under mounting confinement, unbuffered pressure acts to " +
              v2Phrase + " against the surrounding walls.",
            "Rising internal friction compresses available room, compelling the trapped vector to " +
              v2Phrase + "."
          ];
        } else if (circuit === "P1" && midStealthHits > 0) {
          beat2Templates = [
            "Rather than contesting the rigid frontal barrier head-on, an oblique feint diverts scrutiny while a compact probe moves to " +
              v2Phrase + ".",
            "As surface distraction occupies the primary guard, a low-profile sideways pass threads underneath to " +
              v2Phrase + ".",
            "Side-stepping direct collision, a staged diversion opens just enough clearance to " +
              v2Phrase + ".",
            "While noisy foreground motion holds attention, an indirect maneuver slips laterally to " +
              v2Phrase + "."
          ];
        } else if (circuit === "P5" && t3Mode === "drift") {
          beat2Templates = [
            "Across the middle span, passing cycles gradually stretch the shared cadence and prompt the paired tracks to " +
              v2Phrase + " along widening arcs.",
            "Through successive seasons, diverging momentum softly shifts baseline alignment to " +
              v2Phrase + " without abrupt collision.",
            "As ongoing motion matures, natural phase drift nudges each trajectory to " +
              v2Phrase + " onto its own lane.",
            "Gradual distance accumulates across the middle phase, leading both paths to " +
              v2Phrase + " without friction."
          ];
        } else if (circuit === "P3" || hasContrast) {
          beat2Templates = [
            "At the hinge point, visible compliance diverges from quiet leverage as an asymmetric check acts to " +
              v2Phrase + ".",
            "Instead of forcing a blunt frontal exchange, a contrastive turn separates surface routine from underlying custody to " +
              v2Phrase + ".",
            "Mid-course friction exposes a hidden dependency, prompting an indirect move to " +
              v2Phrase + " without surrendering leverage.",
            "Beneath outward procedure, a quiet counter-lever steps in to " +
              v2Phrase + "."
          ];
        } else {
          beat2Templates = [
            "As mounting strain tests the middle stretch, converging paths adjust course to " +
              v2Phrase + " before pressure reaches a breaking point.",
            "Through the middle phase, rising directional shear compels the coupled tracks to " +
              v2Phrase + " along an indirect rail.",
            "Under mounting friction, a mid-course correction shifts laterally to " +
              v2Phrase + ".",
            "To keep rising strain from stalling forward progress, intermediate control moves to " +
              v2Phrase + "."
          ];
        }
        var beat2 = pickRotor(beat2Templates, seed16, 1);

        // Beat 3: Single Terminal Climax (Uses slotIdx=3 verb variant & distinct vClose)
        var v3Phrase = verbPhrase(vAct3, seed16, 3, act3VerbFlags);
        var beat3Raw = pickRotor(ACT3_CLIMAX_BANK[tailBankKey], seed16, 2);
        var beat3 = beat3Raw.replace(/\{V3\}/g, v3Phrase).replace(/\{CLOSE\}/g, vClose);

        prose = dedupeSentences(beat1 + " " + beat2 + " " + beat3);
      } else {
        // ---- Compact 2-Sentence Tier-2 Synthesis with Disjoint Verbs & Fermat-17 Rotation ----
        var usedCompact = Object.create(null);
        var vFirst = pickDistinctVerb([motionVerbs[0]], ["brace", "anchor"], usedCompact);
        var vSecond = pickDistinctVerb([motionVerbs[1]], [terminal === "T0" ? "vent" : (terminal === "T3" ? "decouple" : "pivot"), "nudge"], usedCompact);
        var vThird = pickDistinctVerb([motionVerbs[2]], [terminal === "T0" ? "settle" : (terminal === "T2" ? "clamp" : "align"), "retain"], usedCompact);
        var tailClosure = pickRotor(TERMINAL_TAILS[tailBankKey], seed16, 2);

        var p1f = verbPhrase(vFirst, seed16, 0, verbFlags);
        var p2f = verbPhrase(vSecond, seed16, 1, verbFlags);
        var p3f = verbPhrase(vThird, seed16, 3, verbFlags);

        if (circuit === "P5") {
          var p5PlacePhrase = hasTactileProp
            ? "place a tangible token into custody"
            : verbPhrase("place", seed16, 1, verbFlags);
          var p5Bank = [
            vLead + ", prolonged holding tension stretches until shared cadence prepares to loosen at the boundary. Pausing to " +
              (motionVerbs.indexOf("place") !== -1 ? p5PlacePhrase : p2f) +
              " without frontal dispute, the coupled tracks separate cleanly, " + tailClosure,
            vLead + ", an outgrown tether strains across " + vMid + " as sustained coupling reaches its natural horizon. Stepping aside to " +
              p2f + ", the paired anchors release their hold without collision, " + tailClosure,
            vLead + ", accumulated proximity yields at the outer margin rather than forcing a rigid lockup. With a measured move to " +
              p2f + ", both paths part at the boundary, " + tailClosure,
            vLead + ", long-held attachment reaches quiet completion across " + vMid + ". Acting gently to " +
              p2f + ", the paired trajectories part without impact, " + tailClosure
          ];
          prose = pickRotor(p5Bank, seed16, 0);
        } else if (hasSpeechWedge && (symCounts["^"] || 0) > 0 && motionVerbs.indexOf("clamp") !== -1) {
          var p6SpeechBank = [
            "Before executing an impending strike against " + (hasTargetAnchor ? "a marked target anchor" : "a stationary counter-anchor") +
              ", an initiating agency projects a solemn oblique invocation that pairs" +
              (hasOrderLattice ? " strict structural order" : " formal cadence") + " with rising directional pressure. Along the contested forward path, a lone upright figure stands hemmed in on every flank as asymmetric cross-currents clamp inward, " + tailClosure,
            vLead + ", a formal spoken framing precedes a decisive strike, binding measured cadence against mounting coercive load. Across " + vMid +
              ", a solitary traveler remains surrounded on every side as converging pressures tighten inward, " + tailClosure,
            "Prior to delivering a terminal blow against " + (hasTargetAnchor ? "a cornered target" : "an opposing anchor") +
              ", an initiating voice fuses solemn doctrine with escalating threat. Within " + vMid +
              ", an upright path is besieged from all sides by encroaching shear, " + tailClosure,
            vLead + ", measured rhetorical authority frames an imminent strike while coercive pressure climbs. Across " + vMid +
              ", a lone principled path stands encircled by hostile shear, " + tailClosure
          ];
          prose = pickRotor(p6SpeechBank, seed16, 0);
        } else if (hasNotBecauseBut) {
          var p3ContrastBank = [
            vLead + ", a solitary custodian acts to " + p1f + " not for outward routine utility, but because asymmetric leverage rests in knowing how to " +
              p2f + ". By separating visible surface conduct from quiet procedural custody, the anchor preserves an indispensable standing floor without provoking a head-on clash.",
            vLead + ", an operator maintains firm custody over a finicky physical mechanism not out of blind habit, but because exclusive recovery skill acts to " +
              p2f + ". Keeping true leverage understated beneath routine tasks, the guardian secures " + vMid + " across a charged standing floor.",
            vLead + ", outward deference masks an asymmetric foothold as a lone anchor moves to " + p1f +
              " rather than surrender unique diagnostic control. Quiet mastery over the bottleneck keeps " + vMid + " balanced without open confrontation.",
            vLead + ", routine surface upkeep conceals decisive leverage because only the stationed operator knows how to " + p2f +
              ". Holding that quiet advantage keeps " + vMid + " stable without a frontal dispute."
          ];
          prose = pickRotor(p3ContrastBank, seed16, 0);
        } else if (circuit === "P2" && isOutdoorTransitHazard) {
          var p2TransitBank = [
            vLead + ", a guiding transit operator steers through escalating environmental shear and a shrinking timing window to " +
              p1f + ". Recovering traction across " + vMid + " to " + p2f + ", the carrier completes the scheduled run, " + tailClosure,
            vLead + ", mechanical and terrain hazards narrow the active clearance window while route control moves to " +
              p1f + ". Pivoting around peak shear to " + p2f + ", forward transit reaches safe harbor, " + tailClosure,
            vLead + ", steepening grade and deadline pressure test the carrier as onboard guidance acts to " +
              p1f + ". Stabilizing motion across " + vMid + " to " + p2f + ", the journey clears the hazard band, " + tailClosure,
            vLead + ", severe route shear and a closing clock challenge the vehicle as the helm moves to " +
              p1f + ". Regaining clean control to " + p2f + ", the run finishes on time, " + tailClosure
          ];
          prose = pickRotor(p2TransitBank, seed16, 0);
        } else if (circuit === "P6") {
          var p6Bank = [
            vLead + ", escalating pressure drives an inward squeeze as active forces move to " + p1f +
              ". As surrounding resistance closes off direct retreat across " + vMid + ", a sharp terminal impulse acts to " + p2f + ", " + tailClosure,
            vLead + ", tightening boundary load overwhelms local clearance when an unbuffered surge acts to " + p1f +
              ". " + (vessel === "D" ? "Pressed along " : "Caught inside ") + vMid + " with no room for gradual cooldown, the compressed vector moves to " + p2f + ", " + tailClosure,
            vLead + ", converging shear hems in the active track as rising preload acts to " + p1f +
              ". Under acute confinement across " + vMid + ", the final stroke triggers to " + p2f + ", " + tailClosure,
            vLead + ", acute inward load compresses the available margin as contending forces act to " + p1f +
              ". With safe clearance exhausted, a decisive closing move acts to " + p2f + ", " + tailClosure
          ];
          prose = pickRotor(p6Bank, seed16, 0);
        } else if (circuit === "P2" && (hasIfWhen || hasBefore)) {
          var p2Bank = [
            vLead + ", arriving traffic must first " + p1f + " before verified state commits inward across " + vMid +
              ". Whenever rising load nears the ceiling, a protective detour acts to " + p2f + ", " + tailClosure,
            vLead + ", a conditional threshold holds incoming impulses until an outer check acts to " + p1f +
              ". Once throughput approaches saturation, an overflow path triggers to " + p2f + ", " + tailClosure,
            vLead + ", staged boundary rules require every stream to " + p1f + " prior to durable entry. When peak demand climbs across " +
              vMid + ", secondary channels open to " + p2f + ", " + tailClosure,
            vLead + ", guarded admission requires each vector to " + p1f + " before crossing inward. Under excess surge, an auxiliary vent opens to " +
              p2f + ", " + tailClosure
          ];
          prose = pickRotor(p2Bank, seed16, 0);
        } else if (circuit === "P1") {
          var p1Bank = [
            vLead + ", surface diversion draws outer resistance away while a low-profile probe acts to " +
              p1f + ". Threading sideways around frontal blockage to " + p2f + ", the indirect pass clears " + vMid + ", " + tailClosure,
            vLead + ", an oblique feint occupies the rigid frontal guard as a compact bypass moves to " +
              p1f + ". Skirting direct collision across " + vMid + " to " + p2f + ", the lateral route crosses cleanly, " + tailClosure,
            vLead + ", staged foreground motion deflects scrutiny from an under-threshold channel that acts to " +
              p1f + ". Slipping past the congested choke point to " + p2f + ", the maneuver completes its pass, " + tailClosure,
            vLead + ", an indirect decoy holds the main line busy while an angled runner moves to " +
              p1f + ". Clearing " + vMid + " laterally to " + p2f + ", the bypass succeeds without frontal clash, " + tailClosure
          ];
          prose = pickRotor(p1Bank, seed16, 0);
        } else if (circuit === "P3" && hasContrast) {
          var p3Bank = [
            vLead + ", strict boundary rules forbid any agency to " + p1f + " without prior clearance across " + vMid +
              ". Provided an independent check steps in to " + p2f + ", local preload stays bounded, " + tailClosure,
            vLead + ", contrastive guardrails block unverified attempts to " + p1f + " inside " + vMid +
              ". Only after a scrubbed audit path acts to " + p2f + " does flow proceed, " + tailClosure,
            vLead + ", direct actuation cannot " + p1f + " until outer constraints clear. Separating raw impulse from verified custody allows a secondary lever to " +
              p2f + ", " + tailClosure,
            vLead + ", operational rules bar raw attempts to " + p1f + " ahead of verification. Once an isolated check moves to " +
              p2f + ", throughput stays within safe bounds, " + tailClosure
          ];
          prose = pickRotor(p3Bank, seed16, 0);
        } else if (circuit === "P4") {
          var p4Bank = [
            vLead + ", parallel active streams advance together as a primary carrier acts to " + p1f +
              " across " + vMid + ". While counter-balancing control moves to " + p2f + ", the coupled rails converge to " + p3f + ", " + tailClosure,
            vLead + ", initially separate vectors test the boundary as a counter-anchor steps in to " + p1f +
              ". Pivoting laterally to " + p2f + ", opposing motion shifts to " + p3f + ", " + tailClosure,
            vLead + ", concurrent impulses share " + vMid + " while an initiating probe acts to " + p1f +
              ". Reciprocal steering moves to " + p2f + " and " + p3f + ", " + tailClosure,
            vLead + ", contending voices press along parallel tracks until a quiet counter-move acts to " + p1f +
              ". Adjusting angle to " + p2f + ", the group moves to " + p3f + ", " + tailClosure
          ];
          prose = pickRotor(p4Bank, seed16, 0);
        } else if (isQuestion) {
          prose = vLead + ", a structured inquiry tests whether incoming vectors can " + p1f +
            " at the outer guard and " + p2f + " before committing durable state inside " + vMid + ".";
        } else {
          var p7Bank = [
            vLead + ", stepped agencies first move to " + p1f + " while baseline preload stays below the lockup threshold. Building leverage stage by stage across " +
              vMid + ", subsequent strokes act to " + p2f + " and " + p3f + ", " + tailClosure,
            vLead + ", sequential impulses accumulate controlled momentum by acting first to " + p1f +
              ". Advancing across " + vMid + " without head-on stall, follow-on links move to " + p2f + ", " + tailClosure,
            vLead + ", an ordered progression establishes footing to " + p1f + " before climbing higher. Coupled intermediate steps then act to " +
              p2f + " and " + p3f + ", " + tailClosure,
            vLead + ", layered actions ratchet forward by moving first to " + p1f +
              ". Extending reach across " + vMid + ", the next stages act to " + p2f + " and " + p3f + ", " + tailClosure
          ];
          prose = pickRotor(p7Bank, seed16, 0);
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

      var resolvedCastKey = useThreeActArc ? castKey : detectCastArchetype(allWords, transitHits, sentences);
      var castFlagNum = resolvedCastKey === "dyad" ? 1 : (resolvedCastKey === "crew" ? 2 : (resolvedCastKey === "rivals" ? 3 : 0));
      var midCastShift = 0;
      if (useThreeActArc && castFlagNum === 0 && !earlyLossRevengeArc) {
        var midLateText = act2Span + " " + act3Span;
        var midLateLower = midLateText.toLowerCase();
        var midLateClean = filterOutBackstorySpanWords(act2Words.concat(act3Words));
        var midAllyNouns = countSetHits(midLateClean, ALLY_SHIFT_SET);
        var midCastVerbFlag = 0;
        for (var mvi = 0; mvi < verbs.length; mvi++) {
          var mve = verbs[mvi];
          var mvCf = Math.trunc(mve && mve.castFlag ? mve.castFlag : 0);
          if (mvCf === 1 || mvCf === 2) {
            var mvSrc = String(mve.src || "").trim().toLowerCase();
            if (mvSrc && midLateLower.indexOf(mvSrc) !== -1) {
              if (mvCf > midCastVerbFlag) midCastVerbFlag = mvCf;
            }
          }
        }
        var hasAlliancePhrase = /\b(?:teams?\s+up|teamed\s+up|teaming\s+up|joins?\s+forces|joined\s+forces|bands?\s+together|banded\s+together|rally\s+around|rallied\s+around|sides?\s+with|sided\s+with|bonds?\s+with|bonded\s+with|stands?\s+with|stood\s+with|sticks?\s+with|stuck\s+with|allies?\s+with|allied\s+with|befriends?|befriended|takes?\s+in|took\s+in|shelters?\s+with|newfound\s+(?:friends?|allies|companions?)|heads?\s+off\s+together|headed\s+off\s+together|sets?\s+out\s+together|ride\s+off\s+together|drives?\s+off\s+together|drove\s+off\s+together)\b/i.test(midLateText);
        if (midCastVerbFlag === 2 || (hasAlliancePhrase && midAllyNouns >= 2)) {
          midCastShift = 2;
        } else if (midCastVerbFlag === 1 || hasAlliancePhrase || midAllyNouns >= 2) {
          midCastShift = 1;
        }
      }
      var topoMaskNum = (midStealthHits > 0 ? 1 : 0) |
                        (transitHits > 0 ? 2 : 0) |
                        (hazardHits > 0 ? 4 : 0) |
                        ((circuit === "P6" || midPressureHits > 0) ? 8 : 0) |
                        (pursuitHits > 0 ? 16 : 0) |
                        (terminal === "T1" ? 32 : 0) |
                        (terminal === "T0" ? 64 : 0) |
                        ((terminal === "T3" && t3Mode === "hard") ? 128 : 0);
      if (topoMaskNum === 0) topoMaskNum = (vessel === "D" ? 2 : 8);

      var dcBondCenti = (pllOps && typeof pllOps.dcZ2ToCenti === "function")
        ? Math.max(0, Math.min(100, cleanZero(50 + Math.trunc(pllOps.dcZ2ToCenti(dcBond[0], dcBond[1]) / 2))))
        : 45;
      var dcStrainCenti = (pllOps && typeof pllOps.dcZ2ToCenti === "function")
        ? Math.max(0, Math.min(100, cleanZero(50 + Math.trunc(pllOps.dcZ2ToCenti(dcStrain[0], dcStrain[1]) / 2))))
        : 50;

      var fenceLower = Object.create(null);
      for (var fli = 0; fli < exclusionFence.length; fli++) {
        fenceLower[String(exclusionFence[fli] || "").toLowerCase()] = 1;
      }
      var peeledProps = [];
      for (var pni = 0; pni < nouns.length; pni++) {
        var candN = nouns[pni];
        if (!isTactilePropNoun(candN)) continue;
        var pRaw = String(candN.src || "").trim().toLowerCase().replace(/[^a-z0-9\s-]/g, "");
        if (!pRaw || pRaw.length < 3 || fenceLower[pRaw]) continue;
        if (peeledProps.indexOf(pRaw) === -1) peeledProps.push(pRaw);
        if (peeledProps.length >= 2) break;
      }
      var propHintStr = peeledProps.length > 0
        ? peeledProps.join(" & ")
        : (verbFlags.isIndoor ? "guarded chamber threshold" : "contested route marker");

      var vxActCodes = [];
      if (useThreeActArc) {
        if (VERB_NAME_TO_CODE[vAct1]) vxActCodes.push(VERB_NAME_TO_CODE[vAct1]);
        if (VERB_NAME_TO_CODE[vAct2]) vxActCodes.push(VERB_NAME_TO_CODE[vAct2]);
        if (VERB_NAME_TO_CODE[vAct3]) vxActCodes.push(VERB_NAME_TO_CODE[vAct3]);
      }
      if (vxActCodes.length === 0) vxActCodes = topoSpec.verbCodes.slice(0, 3);

      var profileCtx = {
        rawText: rawText,
        tier: tier,
        circuit: circuit,
        vessel: vessel,
        terminal: terminal,
        t3Mode: t3Mode,
        tailBankKey: tailBankKey,
        seed16: seed16,
        isQuestion: isQuestion,
        useThreeActArc: useThreeActArc,
        hasIfWhen: hasIfWhen,
        hasBefore: hasBefore,
        hasContrast: hasContrast,
        pursuitHits: pursuitHits,
        hazardHits: hazardHits,
        transitHits: transitHits,
        motionVerbs: topoSpec.verbNames,
        castKey: resolvedCastKey,
        earlyLossRevengeArc: useThreeActArc ? earlyLossRevengeArc : false,
        vAct1: useThreeActArc ? vAct1 : "",
        vAct1b: useThreeActArc ? vAct1b : "",
        vAct2: useThreeActArc ? vAct2 : "",
        vAct3: useThreeActArc ? vAct3 : ""
      };

      function composeVxTake(optVxCode12, optSeedU32) {
        if (tier === 0) {
          return {
            prose: cleanProse,
            vxCode12: Math.trunc(optVxCode12 || 0),
            vxHex: "",
            seedU32: (optSeedU32 === undefined ? (seed16 >>> 0) : (optSeedU32 >>> 0)),
            engagementBps: 0
          };
        }
        var rawVx = composeVxBareProse(VX_PROSE_BANKS, getVxOps(), {
          tier: tier,
          isQuestion: isQuestion,
          vessel: vessel,
          terminal: terminal,
          t3Mode: t3Mode,
          motionCodes: vxActCodes,
          topoMask: topoMaskNum,
          castFlag: castFlagNum,
          midCastShift: midCastShift,
          isIndoor: verbFlags.isIndoor,
          hasTactileProp: hasTactileProp,
          pursuitHits: pursuitHits,
          vxCode12: optVxCode12 !== undefined ? optVxCode12 : ctx.vxCode12,
          seedU32: optSeedU32 !== undefined ? optSeedU32 : ctx.seedU32,
          regA: typeof topoPair[0] === "number" ? topoPair[0] : (topoPair[0] && topoPair[0].toNumber ? topoPair[0].toNumber() : seed16),
          regB: typeof topoPair[1] === "number" ? topoPair[1] : (topoPair[1] && topoPair[1].toNumber ? topoPair[1].toNumber() : seed16),
          tag16: seed16
        });
        rawVx.prose = scrubBannedProse(dedupeSentences(rawVx.prose));
        return rawVx;
      }

      var vxDefault = composeVxTake(ctx.vxCode12, ctx.seedU32);

      function formatInProfile(profileId, optVxOverride) {
        var pid = normalizeProseProfileId(profileId);
        var hasCustomSeed = Boolean(optVxOverride && optVxOverride.seedU32 !== undefined);
        if (pid === "bare") {
          if (hasCustomSeed && tier > 0 && !ctx._reseededBareGuard) {
            var mixFnB = (prngOps && typeof prngOps.mixU32 === "function") ? prngOps.mixU32 : null;
            var s32B = mixFnB ? mixFnB(((seed16 ^ (optVxOverride.seedU32 >>> 0)) + 2654435769) >>> 0) : ((seed16 ^ (optVxOverride.seedU32 >>> 0)) >>> 0);
            var subCtx = Object.create(null);
            var cKeys = Object.keys(ctx);
            for (var cki = 0; cki < cKeys.length; cki++) subCtx[cKeys[cki]] = ctx[cKeys[cki]];
            subCtx.chiral16 = ((s32B >>> 16) ^ (s32B & 65535)) & 65535;
            subCtx._reseededBareGuard = 1;
            return synthesizeFromRosetta(subCtx).bareProse;
          }
          return cleanProse;
        }
        if (pid === "riddle_vx1") {
          if (optVxOverride && (optVxOverride.vxCode12 !== undefined || optVxOverride.seedU32 !== undefined)) {
            return composeVxTake(optVxOverride.vxCode12, optVxOverride.seedU32).prose;
          }
          return vxDefault.prose;
        }
        return composeProfiledProse(pid, profileCtx, hasCustomSeed ? (optVxOverride.seedU32 >>> 0) : undefined);
      }

      var requestedProfile = ctx && ctx.profile ? normalizeProseProfileId(ctx.profile) : "bare";

      return {
        prose: requestedProfile === "bare" ? cleanProse : formatInProfile(requestedProfile),
        bareProse: cleanProse,
        vxProse: vxDefault.prose,
        vxCode12: vxDefault.vxCode12,
        vxHex: vxDefault.vxHex,
        vxSeedU32: vxDefault.seedU32,
        vxEngagementBps: vxDefault.engagementBps,
        composeVxTake: composeVxTake,
        profile: requestedProfile,
        formatInProfile: formatInProfile,
        tier: tier,
        circuit: circuit,
        vessel: vessel,
        terminal: terminal,
        t3Mode: t3Mode,
        castFlag: castFlagNum,
        topoMask: topoMaskNum,
        dcBondCenti: dcBondCenti,
        dcStrainCenti: dcStrainCenti,
        propHint: propHintStr,
        s20Bond: dcBond,
        s20Strain: dcStrain,
        topologyAddr: "[" + circuit + " | Vessel " + vessel + " | " + terminal + "]",
        verbCodes: topoSpec.verbCodes,
        motionCodes: vxActCodes,
        motionVerbs: topoSpec.verbNames,
        exclusionFence: exclusionFence,
        pair: topoPair
      };
    }

    // ---- VX1 Conjugated Natural-English Phrase Banks & 3-Act Let-Ring Composer ----
    function buildVxProseBanks() {
      function vSlot(id, sgText, plText, topo, cast, reg, motif, clue, vRoot, optPursuit) {
        var wc = sgText.trim().split(/\s+/).length;
        return {
          id: id,
          sig: id,
          verbRoot: vRoot || id,
          text: sgText,
          plText: plText,
          topoMask: topo,
          castMask: cast,
          registerTag: reg,
          motifFamily: motif,
          wordCount: wc,
          clueBps: clue,
          requiresPursuit: optPursuit ? 1 : 0
        };
      }

      var OPENERS = {
        A: [
          { id: "op_a_solo",  sig: "op_a_solo",  lead: "Inside a closed room, a lone figure",             plural: 0, topoMask: 9,   castMask: 1,  registerTag: "physical", motifFamily: "room", wordCount: 7, clueBps: 1400 },
          { id: "op_a_quiet", sig: "op_a_quiet", lead: "Behind quiet walls, one watchful soul",           plural: 0, topoMask: 65,  castMask: 1,  registerTag: "physical", motifFamily: "room", wordCount: 6, clueBps: 1450 },
          { id: "op_a_shop",  sig: "op_a_shop",  lead: "Inside a guarded enclosure, one unlikely outsider",plural: 0, topoMask: 13,  castMask: 1,  registerTag: "physical", motifFamily: "room", wordCount: 7, clueBps: 1500 },
          { id: "op_a_dyad",  sig: "op_a_dyad",  lead: "Behind closed doors, two guarded counterparts",   plural: 1, topoMask: 40,  castMask: 2,  registerTag: "physical", motifFamily: "room", wordCount: 6, clueBps: 1500 },
          { id: "op_a_pair",  sig: "op_a_pair",  lead: "Sharing a sheltered room, two close allies",      plural: 1, topoMask: 33,  castMask: 2,  registerTag: "physical", motifFamily: "bond", wordCount: 7, clueBps: 1500 },
          { id: "op_a_haven", sig: "op_a_haven", lead: "Tucked inside a quiet shelter, two kindred spirits",plural: 1, topoMask: 97, castMask: 2,  registerTag: "physical", motifFamily: "bond", wordCount: 8, clueBps: 1500 },
          { id: "op_a_crew",  sig: "op_a_crew",  lead: "Within a quiet station, a tight-knit crew",       plural: 1, topoMask: 3,   castMask: 4,  registerTag: "physical", motifFamily: "room", wordCount: 7, clueBps: 1500 },
          { id: "op_a_rival", sig: "op_a_rival", lead: "Inside a cramped hall, two opposing sides",       plural: 1, topoMask: 12,  castMask: 8,  registerTag: "physical", motifFamily: "room", wordCount: 7, clueBps: 1600 },
          { id: "op_a_bench", sig: "op_a_bench", lead: "Within an isolated chamber, an active node",      plural: 0, topoMask: 8,   castMask: 15, registerTag: "bench",    motifFamily: "room", wordCount: 7, clueBps: 1200 }
        ],
        B: [
          { id: "op_b_solo",  sig: "op_b_solo",  lead: "Along a narrow corridor, a lone runner",          plural: 0, topoMask: 18,  castMask: 1,  registerTag: "physical", motifFamily: "road", wordCount: 7, clueBps: 1500 },
          { id: "op_b_gate",  sig: "op_b_gate",  lead: "Stepping up to a watched crossing, one newcomer", plural: 0, topoMask: 5,   castMask: 1,  registerTag: "physical", motifFamily: "line", wordCount: 8, clueBps: 1500 },
          { id: "op_b_slip",  sig: "op_b_slip",  lead: "Past an outer checkpoint, one quick-thinking stray",plural: 0, topoMask: 17, castMask: 1,  registerTag: "physical", motifFamily: "line", wordCount: 7, clueBps: 1550 },
          { id: "op_b_dyad",  sig: "op_b_dyad",  lead: "Midway down a shared path, two companions",       plural: 1, topoMask: 34,  castMask: 2,  registerTag: "physical", motifFamily: "road", wordCount: 7, clueBps: 1500 },
          { id: "op_b_duo",   sig: "op_b_duo",   lead: "At a guarded perimeter line, two unlikely partners",plural: 1, topoMask: 37, castMask: 2,  registerTag: "physical", motifFamily: "line", wordCount: 8, clueBps: 1550 },
          { id: "op_b_crew",  sig: "op_b_crew",  lead: "Moving through a busy passage, a small team",     plural: 1, topoMask: 19,  castMask: 4,  registerTag: "physical", motifFamily: "road", wordCount: 8, clueBps: 1500 },
          { id: "op_b_rival", sig: "op_b_rival", lead: "Down a contested lane, rival contenders",         plural: 1, topoMask: 20,  castMask: 8,  registerTag: "physical", motifFamily: "line", wordCount: 6, clueBps: 1600 },
          { id: "op_b_bench", sig: "op_b_bench", lead: "Across a shared bus channel, a primary thread",   plural: 0, topoMask: 2,   castMask: 15, registerTag: "bench",    motifFamily: "line", wordCount: 8, clueBps: 1200 }
        ],
        C: [
          { id: "op_c_solo",  sig: "op_c_solo",  lead: "At a guarded threshold, a lone challenger",       plural: 0, topoMask: 13,  castMask: 1,  registerTag: "physical", motifFamily: "line", wordCount: 7, clueBps: 1600 },
          { id: "op_c_edge",  sig: "op_c_edge",  lead: "Backed against a shrinking margin, one defender", plural: 0, topoMask: 12,  castMask: 1,  registerTag: "physical", motifFamily: "room", wordCount: 7, clueBps: 1650 },
          { id: "op_c_trap",  sig: "op_c_trap",  lead: "Hemmed inside a tight pocket, one cornered figure",plural: 0, topoMask: 24, castMask: 1,  registerTag: "physical", motifFamily: "room", wordCount: 8, clueBps: 1650 },
          { id: "op_c_dyad",  sig: "op_c_dyad",  lead: "At a dividing line, two estranged partners",      plural: 1, topoMask: 40,  castMask: 2,  registerTag: "physical", motifFamily: "bond", wordCount: 7, clueBps: 1700 },
          { id: "op_c_pair",  sig: "op_c_pair",  lead: "Caught inside a closing ring, two loyal allies",  plural: 1, topoMask: 28,  castMask: 2,  registerTag: "physical", motifFamily: "room", wordCount: 8, clueBps: 1650 },
          { id: "op_c_crew",  sig: "op_c_crew",  lead: "Pinned near a bottleneck, an outnumbered group",  plural: 1, topoMask: 12,  castMask: 4,  registerTag: "physical", motifFamily: "line", wordCount: 7, clueBps: 1700 },
          { id: "op_c_rival", sig: "op_c_rival", lead: "On contested ground, rival factions",             plural: 1, topoMask: 140, castMask: 8,  registerTag: "physical", motifFamily: "line", wordCount: 5, clueBps: 1600 },
          { id: "op_c_bench", sig: "op_c_bench", lead: "At a saturating threshold gate, an input vector", plural: 0, topoMask: 8,   castMask: 15, registerTag: "bench",    motifFamily: "line", wordCount: 8, clueBps: 1200 }
        ],
        D: [
          { id: "op_d_solo",  sig: "op_d_solo",  lead: "Across wide-open country, a lone traveler",       plural: 0, topoMask: 18,  castMask: 1,  registerTag: "physical", motifFamily: "road", wordCount: 6, clueBps: 1600 },
          { id: "op_d_flee",  sig: "op_d_flee",  lead: "Out across open countryside, a lone runaway",     plural: 0, topoMask: 18,  castMask: 1,  registerTag: "physical", motifFamily: "road", wordCount: 7, clueBps: 1650, requiresPursuit: 1 },
          { id: "op_d_guard", sig: "op_d_guard", lead: "Out on exposed ground, a lone protector",         plural: 0, topoMask: 12,  castMask: 9,  registerTag: "physical", motifFamily: "line", wordCount: 7, clueBps: 1600 },
          { id: "op_d_dyad",  sig: "op_d_dyad",  lead: "Across a long divide, two drifting lives",        plural: 1, topoMask: 34,  castMask: 2,  registerTag: "physical", motifFamily: "bond", wordCount: 7, clueBps: 1700 },
          { id: "op_d_pair",  sig: "op_d_pair",  lead: "Along a far horizon, two steadfast companions",   plural: 1, topoMask: 38,  castMask: 2,  registerTag: "physical", motifFamily: "road", wordCount: 7, clueBps: 1650 },
          { id: "op_d_crew",  sig: "op_d_crew",  lead: "Out across open terrain, a determined group",     plural: 1, topoMask: 18,  castMask: 4,  registerTag: "physical", motifFamily: "road", wordCount: 7, clueBps: 1600 },
          { id: "op_d_band",  sig: "op_d_band",  lead: "Heading across open country, a close-knit band",  plural: 1, topoMask: 34,  castMask: 4,  registerTag: "physical", motifFamily: "road", wordCount: 7, clueBps: 1600 },
          { id: "op_d_rival", sig: "op_d_rival", lead: "Across open turf, two rival camps",               plural: 1, topoMask: 28,  castMask: 8,  registerTag: "physical", motifFamily: "line", wordCount: 6, clueBps: 1600 },
          { id: "op_d_bench", sig: "op_d_bench", lead: "Along an unshielded frontier, an isolated datum", plural: 0, topoMask: 2,   castMask: 15, registerTag: "bench",    motifFamily: "road", wordCount: 7, clueBps: 1200 }
        ]
      };

      var VERB_BANKS = {
        1: [ // anchor
          vSlot("v01_tr",  "plants a firm foothold on shifting ground",         "plant a firm foothold on shifting ground",         2,   5,  "physical", "road", 1600, "plant_foothold"),
          vSlot("v01_tr2", "claims a steady resting spot beyond the ridge",     "claim a steady resting spot beyond the ridge",     66,  7,  "physical", "road", 1650, "claim_spot"),
          vSlot("v01_st",  "slips into position behind cover",                  "slip into position behind cover",                  1,   5,  "physical", "room", 1700, "slip_cover"),
          vSlot("v01_st2", "secures a quiet haven out of sight",                "secure a quiet haven out of sight",                65,  7,  "physical", "room", 1750, "secure_haven"),
          vSlot("v01_rv",  "stakes out contested ground without flinching",     "stake out contested ground without flinching",     28,  8,  "physical", "line", 1800, "stake_ground"),
          vSlot("v01_bd",  "puts down steady roots beside home",                "put down steady roots beside home",                32,  6,  "physical", "bond", 1800, "put_roots"),
          vSlot("v01_bd2", "finds a welcoming home among trusted company",      "build a welcoming home together in peace",         96,  6,  "physical", "bond", 1850, "find_home"),
          vSlot("v01_bn",  "locks register state onto the base datum",          "lock register state onto the base datum",          8,   15, "bench",    "line", 1200, "lock_datum")
        ],
        2: [ // brace
          vSlot("v02_tr",  "leans into the headwind as the grade steepens",     "lean into the headwind as the grade steepens",     6,   5,  "physical", "road", 1700, "lean_headwind"),
          vSlot("v02_tr2", "steels every nerve against the closing dragnet",    "steel their nerves against the closing search",    22,  7,  "physical", "road", 1750, "steel_nerve", 1),
          vSlot("v02_st",  "crouches low against the approaching sweep",        "crouch low against the approaching sweep",         5,   5,  "physical", "room", 1800, "crouch_low"),
          vSlot("v02_st2", "keeps a calm watch behind shuttered doors",         "keep a calm watch behind shuttered doors",         9,   7,  "physical", "room", 1750, "keep_watch"),
          vSlot("v02_rv",  "digs in hard against incoming blows",               "dig in hard against incoming blows",               12,  8,  "physical", "line", 1800, "dig_in"),
          vSlot("v02_bd",  "steadies a shaken partner through the storm",       "steady each other through the gathering storm",    36,  6,  "physical", "bond", 1900, "steady_partner"),
          vSlot("v02_bd2", "stands shoulder to shoulder as pressure mounts",    "stand shoulder to shoulder as pressure mounts",    44,  6,  "physical", "bond", 1850, "stand_shoulder"),
          vSlot("v02_bn",  "absorbs normal-incidence preload against the stop", "absorb normal-incidence preload against the stop", 8,   15, "bench",    "line", 1200, "absorb_preload")
        ],
        3: [ // press
          vSlot("v03_tr",  "keeps a relentless pace across shifting ground",    "keep a relentless pace across shifting ground",    18,  5,  "physical", "road", 1900, "keep_pace"),
          vSlot("v03_tr2", "strikes out boldly across unfamiliar miles",        "strike out boldly across unfamiliar miles",        18,  7,  "physical", "road", 1800, "strike_out"),
          vSlot("v03_st",  "inches forward under the watchline",                "inch forward under the watchline",                 17,  5,  "physical", "room", 1700, "inch_forward"),
          vSlot("v03_st2", "presses deeper through the guarded maze",           "press deeper through the guarded maze",            13,  7,  "physical", "room", 1750, "press_deeper"),
          vSlot("v03_rv",  "drives straight down the contested line",           "drive straight down the contested line",           148, 8,  "physical", "line", 1800, "drive_line"),
          vSlot("v03_bd",  "pushes past exhaustion for someone close",          "push past exhaustion for each other",              34,  6,  "physical", "bond", 1900, "push_exhaustion"),
          vSlot("v03_bd2", "rallies forward to reach an endangered friend",     "rally forward together when everything counts",    50,  6,  "physical", "bond", 1900, "rally_forward"),
          vSlot("v03_bn",  "applies sustained forward force along the axis",    "apply sustained forward force along the axis",     2,   15, "bench",    "line", 1200, "apply_force")
        ],
        4: [ // block
          vSlot("v04_tr",  "meets a sudden barricade across the route",         "meet a sudden barricade across the route",         10,  5,  "physical", "road", 1700, "meet_barricade"),
          vSlot("v04_tr2", "draws up short before a cordoned crossing",         "draw up short before a cordoned crossing",         26,  7,  "physical", "road", 1750, "draw_short"),
          vSlot("v04_st",  "bars the inner door before alarms sound",           "bar the inner door before alarms sound",           9,   5,  "physical", "room", 1900, "bar_door"),
          vSlot("v04_st2", "jams the entry latch to stall pursuit",             "jam the entry latch to stall pursuit",             25,  7,  "physical", "room", 1850, "jam_latch", 1),
          vSlot("v04_rv",  "cuts off the rival advance at the doorway",         "cut off the rival advance at the doorway",         12,  8,  "physical", "line", 1800, "cut_advance"),
          vSlot("v04_bd",  "stands squarely between danger and a friend",       "stand squarely between danger and their own",      12,  6,  "physical", "bond", 2000, "stand_between"),
          vSlot("v04_bd2", "refuses to hand a trusted companion over",          "refuse to hand a trusted companion over",          28,  6,  "physical", "bond", 1950, "refuse_handover"),
          vSlot("v04_bn",  "halts forward throughput at the frontal gate",      "halt forward throughput at the frontal gate",      8,   15, "bench",    "line", 1200, "halt_throughput")
        ],
        5: [ // clamp
          vSlot("v05_tr",  "hits a tightening bottleneck along the climb",      "hit a tightening bottleneck along the climb",      10,  5,  "physical", "road", 1600, "hit_bottleneck"),
          vSlot("v05_tr2", "faces a closing cordon across every exit lane",     "face a closing cordon across every exit lane",     26,  7,  "physical", "road", 1750, "face_cordon"),
          vSlot("v05_st",  "seals the chamber latch without a sound",           "seal the chamber latch without a sound",           9,   5,  "physical", "room", 1800, "seal_latch"),
          vSlot("v05_st2", "gets boxed inside a shrinking corner",              "get boxed inside a shrinking corner",              25,  7,  "physical", "room", 1800, "box_corner"),
          vSlot("v05_rv",  "tightens a fierce grip on contested turf",          "tighten a fierce grip on contested turf",          12,  8,  "physical", "line", 1800, "tighten_grip"),
          vSlot("v05_bd",  "holds stubbornly to an old grudge",                 "hold stubbornly to an old grievance",              8,   10, "physical", "bond", 1800, "hold_grudge"),
          vSlot("v05_bd2", "clings tightly to each other as the net closes",    "cling tightly together as the net closes",         28,  6,  "physical", "bond", 1850, "cling_tight"),
          vSlot("v05_bn",  "engages the saturating clamp below lockup",         "engage the saturating clamp below lockup",         8,   15, "bench",    "line", 1200, "engage_clamp")
        ],
        6: [ // slip
          vSlot("v06_tr",  "threads a narrow gap before it closes",             "thread a narrow gap before it closes",             18,  5,  "physical", "road", 1800, "thread_gap"),
          vSlot("v06_tr2", "slips clean past a dragnet with a clever decoy",    "fool closing chasers with a clever decoy switch",  19,  7,  "physical", "road", 2050, "fool_decoy", 1),
          vSlot("v06_st",  "glides past outer lookouts unseen",                 "glide past outer lookouts unseen",                 1,   5,  "physical", "room", 2000, "glide_unseen"),
          vSlot("v06_st2", "sneaks out under cover of confusion",               "sneak out under cover of confusion",               17,  7,  "physical", "room", 1950, "sneak_out"),
          vSlot("v06_rv",  "feints past an aggressive lunge",                   "feint past an aggressive lunge",                   21,  8,  "physical", "line", 1900, "feint_lunge"),
          vSlot("v06_bd",  "lets quiet humor disarm a tense moment",            "let quiet humor disarm a tense moment",            33,  6,  "physical", "bond", 1800, "disarm_humor"),
          vSlot("v06_bd2", "stages a bold ruse to spirit an ally clear",        "stage a bold decoy ruse to slip away clean",       51,  6,  "physical", "bond", 2050, "stage_ruse"),
          vSlot("v06_bn",  "routes a sub-ceiling pilot pulse past the barrier", "route a sub-ceiling pilot pulse past the barrier", 1,   15, "bench",    "line", 1200, "route_pilot")
        ],
        7: [ // bypass
          vSlot("v07_tr",  "cuts sideways onto an unmapped detour",             "cut sideways onto an unmapped detour",             2,   5,  "physical", "road", 1800, "cut_detour"),
          vSlot("v07_tr2", "throws pursuers off the scent down a side road",    "throw pursuers off the trail with a sharp feint",  19,  7,  "physical", "road", 2000, "throw_scent", 1),
          vSlot("v07_st",  "skirts the watched front gate by a side passage",   "skirt the watched front gate by a side passage",   3,   5,  "physical", "room", 2000, "skirt_gate"),
          vSlot("v07_st2", "ducks around the checkpoint through a back lane",   "duck around the checkpoint through a back lane",   17,  7,  "physical", "room", 1900, "duck_checkpoint"),
          vSlot("v07_rv",  "sidesteps a head-on trap to flank the line",        "sidestep a head-on trap to flank the line",        20,  8,  "physical", "line", 1900, "sidestep_trap"),
          vSlot("v07_bd",  "steps around bruised pride to reach common ground", "step around bruised pride to reach common ground", 32,  6,  "physical", "bond", 1900, "step_pride"),
          vSlot("v07_bd2", "outwits the cordon together without firing a shot", "outwit the blockade together through sheer guile",  51,  6,  "physical", "bond", 2000, "outwit_cordon"),
          vSlot("v07_bn",  "diverts load across an orthogonal bypass rail",     "divert load across an orthogonal bypass rail",     2,   15, "bench",    "line", 1200, "divert_rail")
        ],
        8: [ // nudge
          vSlot("v08_tr",  "tests the footing one cautious step at a time",     "test the footing one cautious step at a time",     2,   5,  "physical", "road", 1600, "test_footing"),
          vSlot("v08_tr2", "follows a small curious spark down a new path",     "follow a small curious spark down a new path",     34,  7,  "physical", "road", 1750, "follow_spark"),
          vSlot("v08_st",  "tips a delicate balance in the quiet room",         "tip a delicate balance in the quiet room",         1,   5,  "physical", "room", 1900, "tip_balance"),
          vSlot("v08_st2", "tries an unexpected angle when standard rules stall","try an unexpected angle when standard rules stall",5,   7,  "physical", "room", 1850, "try_angle"),
          vSlot("v08_rv",  "probes the opposing guard for a weak seam",         "probe the opposing guard for a weak seam",         5,   8,  "physical", "line", 1800, "probe_seam"),
          vSlot("v08_bd",  "offers a small olive branch across the silence",    "offer a small olive branch across the silence",    32,  6,  "physical", "bond", 1900, "offer_branch"),
          vSlot("v08_bd2", "sparks unexpected warmth through an honest gesture","spark unexpected trust through a gentle gesture",  33,  6,  "physical", "bond", 1950, "spark_warmth"),
          vSlot("v08_bn",  "injects a small pilot trim below threshold",        "inject a small pilot trim below threshold",        1,   15, "bench",    "line", 1200, "inject_trim")
        ],
        9: [ // pivot
          vSlot("v09_tr",  "wheels onto a fresh heading mid-stride",            "wheel onto a fresh heading mid-stride",            18,  5,  "physical", "road", 1700, "wheel_heading"),
          vSlot("v09_tr2", "doubles back cleanly to outflank the chase",        "double back cleanly to outflank the chase",        19,  7,  "physical", "road", 1900, "double_back", 1),
          vSlot("v09_st",  "abandons the first plan for an improvised turn",    "abandon the first plan for an improvised turn",    3,   5,  "physical", "room", 1900, "improvised_turn"),
          vSlot("v09_st2", "flips the script inside the room at the last beat", "flip the script inside the room at the last beat", 13,  7,  "physical", "room", 1900, "flip_script"),
          vSlot("v09_rv",  "shifts stance to turn momentum back on a rival",    "shift stance to turn momentum back on a rival",    20,  8,  "physical", "line", 2000, "shift_stance"),
          vSlot("v09_bd",  "trades an old plan for what truly matters",         "trade an old plan for what truly matters",         32,  6,  "physical", "bond", 1800, "trade_plan"),
          vSlot("v09_bd2", "chooses newfound loyalty over strict orders",       "choose newfound loyalty over rigid orders",        36,  6,  "physical", "bond", 1950, "choose_loyalty"),
          vSlot("v09_bn",  "rotates drive sideways onto an open axis",          "rotate drive sideways onto an open axis",          2,   15, "bench",    "line", 1200, "rotate_axis")
        ],
        10: [ // place
          vSlot("v10_tr",  "sets down a firm commitment along the trail",       "set down a firm commitment along the trail",       2,   5,  "physical", "road", 1600, "set_commitment"),
          vSlot("v10_tr2", "plants a clever decoy marker along the road",       "plant a clever decoy marker along the road",       19,  7,  "physical", "road", 1850, "plant_marker"),
          vSlot("v10_st",  "stakes a quiet foothold inside the shelter",        "stake a quiet foothold inside the shelter",        1,   5,  "physical", "room", 1900, "stake_shelter"),
          vSlot("v10_st2", "puts every piece carefully in place before dawn",   "put every piece carefully in place before dawn",   5,   7,  "physical", "room", 1850, "put_pieces"),
          vSlot("v10_rv",  "draws a clear boundary across the floor",           "draw a clear boundary across the floor",           12,  8,  "physical", "line", 1700, "draw_boundary"),
          vSlot("v10_bd",  "makes a lasting promise to someone dear",           "make a lasting promise to each other",             32,  6,  "physical", "bond", 2000, "make_promise"),
          vSlot("v10_bd2", "extends a welcoming hand to a stranded outsider",   "open their circle to shelter a newcomer",          34,  6,  "physical", "bond", 1950, "extend_hand"),
          vSlot("v10_bn",  "commits payload coordinates into the target slot",  "commit payload coordinates into the target slot",  8,   15, "bench",    "line", 1200, "commit_slot")
        ],
        11: [ // uncover
          vSlot("v11_tr",  "spots a hidden trail beyond the ridge",             "spot a hidden trail beyond the ridge",             2,   5,  "physical", "road", 1800, "spot_trail"),
          vSlot("v11_tr2", "wakes to unexpected wonder out in the open world",  "discover unexpected life out in the open world",   34,  7,  "physical", "road", 1950, "wake_wonder"),
          vSlot("v11_st",  "exposes a buried secret behind the facade",         "expose a buried secret behind the facade",         1,   7,  "physical", "room", 2000, "expose_secret"),
          vSlot("v11_st2", "stumbles onto a spark that changes everything",     "stumble onto a spark that changes everything",     5,   7,  "physical", "room", 1950, "stumble_spark"),
          vSlot("v11_rv",  "sees right through an opponent's bluff",            "see right through an opponent's bluff",            5,   8,  "physical", "line", 1900, "see_bluff"),
          vSlot("v11_bd",  "drops the mask to speak an honest truth",           "drop their masks to speak an honest truth",        33,  6,  "physical", "bond", 1900, "drop_mask"),
          vSlot("v11_bd2", "recognizes a genuine soul beneath an unfamiliar shell","recognize real heart beneath an unlikely exterior",34, 6, "physical", "bond", 2050, "recognize_soul"),
          vSlot("v11_bn",  "peels surface framing down to bare signal",         "peel surface framing down to bare signal",         64,  15, "bench",    "line", 1200, "peel_signal")
        ],
        12: [ // yield
          vSlot("v12_tr",  "steps aside to let a heavier surge pass",           "step aside to let a heavier surge pass",           66,  5,  "physical", "road", 1600, "step_aside"),
          vSlot("v12_tr2", "eases back from the brink before damage lands",     "ease back from the brink before damage lands",     70,  7,  "physical", "road", 1700, "ease_brink"),
          vSlot("v12_st",  "lets the outer lure go to protect the core",        "let the outer lure go to protect the core",        65,  5,  "physical", "room", 1900, "leave_lure"),
          vSlot("v12_st2", "lowers raised defenses inside the quiet room",      "lower raised defenses inside the quiet room",      97,  7,  "physical", "room", 1850, "lower_defenses"),
          vSlot("v12_rv",  "cedes outer ground to avoid a reckless clash",      "cede outer ground to avoid a reckless clash",      68,  8,  "physical", "line", 1800, "cede_ground"),
          vSlot("v12_bd",  "lets go of stubborn pride before it breaks them",   "let go of stubborn pride before it breaks them",   96,  6,  "physical", "bond", 1900, "let_go"),
          vSlot("v12_bd2", "softens old suspicion to give trust a chance",      "soften old suspicion to give trust a chance",      96,  6,  "physical", "bond", 1900, "soften_suspicion"),
          vSlot("v12_bn",  "sheds coupled load onto the passive return rail",   "shed coupled load onto the passive return rail",   64,  15, "bench",    "line", 1200, "shed_load")
        ],
        13: [ // vent
          vSlot("v13_tr",  "shakes off dead weight along the climb",            "shake off dead weight along the climb",            66,  5,  "physical", "road", 1600, "shake_weight"),
          vSlot("v13_tr2", "leaves the noise of the chase far behind",          "leave the heat of the chase far behind",           82,  7,  "physical", "road", 1800, "leave_chase", 1),
          vSlot("v13_st",  "bleeds off trapped pressure through a side hatch",  "bleed off trapped pressure through a side hatch",  65,  5,  "physical", "room", 1900, "bleed_hatch"),
          vSlot("v13_st2", "clears a safe breathing space inside the shelter",  "clear a safe breathing space inside the shelter",  65,  7,  "physical", "room", 1800, "clear_space"),
          vSlot("v13_rv",  "defuses a boiling confrontation before it snaps",   "defuse a boiling confrontation before it snaps",   68,  8,  "physical", "line", 1800, "defuse_clash"),
          vSlot("v13_bd",  "clears the air after long-held tension",            "clear the air after long-held tension",            96,  6,  "physical", "bond", 1800, "clear_air"),
          vSlot("v13_bd2", "laughs off lingering fear once danger passes",      "laugh off lingering fear once danger passes",      96,  6,  "physical", "bond", 1850, "laugh_fear"),
          vSlot("v13_bn",  "drains excess thermal buildup into ground sink",    "drain excess thermal buildup into ground sink",    64,  15, "bench",    "line", 1200, "drain_thermal")
        ],
        14: [ // settle
          vSlot("v14_tr",  "eases into an unhurried rhythm along the way",      "ease into an unhurried rhythm along the way",      66,  5,  "physical", "road", 1500, "ease_rhythm"),
          vSlot("v14_tr2", "heads toward quiet open country to start fresh",    "head toward quiet open country to start fresh",    98,  7,  "physical", "road", 1900, "start_fresh"),
          vSlot("v14_st",  "holds still in the shadows until footsteps fade",   "hold still in the shadows until footsteps fade",   1,   5,  "physical", "room", 2000, "hold_still"),
          vSlot("v14_st2", "rests easy once the inner doors are secure",        "rest easy once the inner doors are secure",        65,  7,  "physical", "room", 1750, "rest_easy"),
          vSlot("v14_rv",  "regains balance after a heavy exchange",            "regain balance after a heavy exchange",            36,  8,  "physical", "line", 1800, "regain_balance"),
          vSlot("v14_bd",  "finds quiet footing together once dust clears",     "find quiet footing together once dust clears",     96,  6,  "physical", "bond", 1800, "find_footing"),
          vSlot("v14_bd2", "settles into peaceful company far from trouble",    "settle into peaceful company far from trouble",    98,  6,  "physical", "bond", 1900, "settle_peace"),
          vSlot("v14_bn",  "damps transient oscillation back toward baseline",  "damp transient oscillation back toward baseline",  64,  15, "bench",    "line", 1200, "damp_baseline")
        ],
        15: [ // align
          vSlot("v15_tr",  "falls into step along a converging route",          "fall into step along a converging route",          34,  7,  "physical", "road", 1700, "fall_step"),
          vSlot("v15_tr2", "joins forces with unlikely allies along the road",  "team up in stride along the open road",            50,  7,  "physical", "road", 2000, "join_forces"),
          vSlot("v15_st",  "times each move to match the inner beat",           "time each move to match the inner beat",           33,  5,  "physical", "room", 1900, "time_move"),
          vSlot("v15_st2", "coordinates a quiet plan behind closed doors",      "coordinate a quiet plan behind closed doors",      35,  7,  "physical", "room", 1850, "coord_plan"),
          vSlot("v15_rv",  "squares off eye-to-eye across the line",            "square off eye-to-eye across the line",            44,  8,  "physical", "line", 1900, "square_off"),
          vSlot("v15_bd",  "turns back to mend a long-parted bond",             "turn back toward each other after long drift",     34,  2,  "physical", "bond", 2000, "mend_bond"),
          vSlot("v15_bd2", "builds fast trust across an unlikely friendship",   "forge an unmistakable bond of mutual trust",       34,  6,  "physical", "bond", 2000, "forge_trust"),
          vSlot("v15_bn",  "synchronizes phase posture across coupled rails",   "synchronize phase posture across coupled rails",   32,  15, "bench",    "line", 1200, "sync_phase")
        ],
        16: [ // decouple
          vSlot("v16_tr",  "breaks away from the pack onto a solo track",       "part ways at the fork onto separate tracks",       194, 7,  "physical", "road", 1800, "break_away"),
          vSlot("v16_tr2", "breaks free of strict confinement into open air",   "break free of confinement onto the open road",     18,  7,  "physical", "road", 2000, "break_free"),
          vSlot("v16_st",  "cuts loose a compromised trail to vanish clean",    "cut loose a compromised trail to vanish clean",    193, 5,  "physical", "room", 2000, "cut_loose"),
          vSlot("v16_st2", "slips free of the enclosure before lockdown hits",  "slip free of the enclosure before lockdown hits",  17,  7,  "physical", "room", 1950, "slip_free"),
          vSlot("v16_rv",  "severs a bad bargain to stand on clean terms",      "sever a bad bargain to stand on clean terms",      200, 8,  "physical", "line", 1900, "sever_bargain"),
          vSlot("v16_bd",  "walks away from a tangled tie for good",            "walk away from a tangled tie for good",            192, 6,  "physical", "bond", 1900, "walk_away"),
          vSlot("v16_bd2", "cuts ties with former handlers to protect a friend","cut ties with old handlers to stand together",     50,  6,  "physical", "bond", 1950, "cut_ties"),
          vSlot("v16_bn",  "subtracts parasitic coupling from the active rail", "subtract parasitic coupling from the active rail", 192, 15, "bench",    "line", 1200, "subtract_rail")
        ],
        17: [ // shield
          vSlot("v17_tr",  "shelters a fragile charge across rough miles",      "shelter a fragile charge across rough miles",      6,   5,  "physical", "road", 1900, "shelter_charge"),
          vSlot("v17_tr2", "keeps a hunted newcomer hidden from patrols",       "keep a hunted companion hidden from patrols",      23,  7,  "physical", "road", 2000, "hide_newcomer", 1),
          vSlot("v17_st",  "screens a vulnerable spot from surrounding danger", "screen a vulnerable spot from surrounding danger", 9,   7,  "physical", "room", 1800, "screen_spot"),
          vSlot("v17_st2", "takes a stray fugitive in under protective cover",  "take a vulnerable outsider under their wing",      25,  7,  "physical", "room", 1950, "take_in", 1),
          vSlot("v17_rv",  "steps in to defend someone cornered under threat",  "close ranks to protect their own under threat",    12,  14, "physical", "line", 2100, "close_ranks"),
          vSlot("v17_bd",  "guards a fragile bond against outside strain",      "guard a fragile bond against outside strain",      36,  6,  "physical", "bond", 1800, "guard_bond"),
          vSlot("v17_bd2", "refuses to let armed pursuers harm a newfound friend","protect each other fiercely from closing hunters", 52,  6,  "physical", "bond", 2050, "protect_friend", 1),
          vSlot("v17_bn",  "isolates the vulnerable payload behind a buffer",   "isolate the vulnerable payload behind a buffer",   8,   15, "bench",    "line", 1200, "isolate_buffer")
        ],
        18: [ // retain
          vSlot("v18_tr",  "carries an unbroken promise across long distance",  "carry an unbroken promise across long distance",   34,  7,  "physical", "road", 1900, "carry_promise"),
          vSlot("v18_tr2", "holds onto hard-won freedom down the open highway", "hold onto hard-won freedom down the open highway", 98,  7,  "physical", "road", 1900, "hold_freedom"),
          vSlot("v18_st",  "holds the last safe footing before time runs out",  "hold the last safe footing before time runs out",  9,   7,  "physical", "room", 1900, "hold_footing"),
          vSlot("v18_st2", "keeps a quiet spark alive despite surrounding doubt","keep a quiet spark alive despite surrounding doubt",41, 7,  "physical", "room", 1900, "keep_spark"),
          vSlot("v18_rv",  "holds fast to hard-won ground under pressure",      "hold fast to hard-won ground under pressure",      12,  8,  "physical", "line", 1700, "hold_fast"),
          vSlot("v18_bd",  "steps up to care for someone dear",                 "hold fast to the people who matter most",          32,  6,  "physical", "bond", 2000, "care_dear"),
          vSlot("v18_bd2", "stays true to a newfound friend when stakes peak",  "stay loyal to one another when stakes peak",       48,  6,  "physical", "bond", 2000, "stay_loyal"),
          vSlot("v18_bn",  "preserves state custody below the saturation cap",  "preserve state custody below the saturation cap",  8,   15, "bench",    "line", 1200, "preserve_custody")
        ]
      };

      var ACT2_HINGES = [
        { id: "h2_road",   sig: "h2_road",   lead: "As the miles and years take their toll,",                topoMask: 2,   castMask: 7,  registerTag: "physical", motifFamily: "road", wordCount: 8, clueBps: 1700 },
        { id: "h2_turn",   sig: "h2_turn",   lead: "Midway through the push, when footing grows thin,",      topoMask: 6,   castMask: 7,  registerTag: "physical", motifFamily: "road", wordCount: 8, clueBps: 1600 },
        { id: "h2_wind",   sig: "h2_wind",   lead: "Out along the middle stretch, as hazards multiply,",     topoMask: 6,   castMask: 7,  registerTag: "physical", motifFamily: "road", wordCount: 8, clueBps: 1650 },
        { id: "h2_room",   sig: "h2_room",   lead: "As the walls close in and options narrow,",              topoMask: 9,   castMask: 7,  registerTag: "physical", motifFamily: "room", wordCount: 8, clueBps: 1600 },
        { id: "h2_clock",  sig: "h2_clock",  lead: "As the quiet window shrinks and tension rises,",         topoMask: 13,  castMask: 15, registerTag: "physical", motifFamily: "room", wordCount: 8, clueBps: 1650 },
        { id: "h2_improv", sig: "h2_improv", lead: "When standard plans unravel under sudden scrutiny,",     topoMask: 5,   castMask: 7,  registerTag: "physical", motifFamily: "room", wordCount: 7, clueBps: 1700 },
        { id: "h2_decoy",  sig: "h2_decoy",  lead: "Rather than walking straight into a closing trap,",      topoMask: 17,  castMask: 7,  registerTag: "physical", motifFamily: "line", wordCount: 8, clueBps: 1800, requiresPursuit: 1 },
        { id: "h2_guile",  sig: "h2_guile",  lead: "When brute force closes every obvious exit,",            topoMask: 9,   castMask: 7,  registerTag: "physical", motifFamily: "room", wordCount: 7, clueBps: 1750 },
        { id: "h2_spark",  sig: "h2_spark",  lead: "Once an unexpected spark changes the stakes,",           topoMask: 33,  castMask: 7,  registerTag: "physical", motifFamily: "bond", wordCount: 7, clueBps: 1700 },
        { id: "h2_ally",   sig: "h2_ally",   lead: "Finding unexpected kinship under rising pressure,",      topoMask: 48,  castMask: 6,  registerTag: "physical", motifFamily: "bond", wordCount: 6, clueBps: 1800 },
        { id: "h2_rival",  sig: "h2_rival",  lead: "As rival pressure escalates toward a flashpoint,",       topoMask: 28,  castMask: 8,  registerTag: "physical", motifFamily: "line", wordCount: 7, clueBps: 1600 },
        { id: "h2_line",   sig: "h2_line",   lead: "Caught at a sudden crossroads under sharp resistance,",  topoMask: 12,  castMask: 15, registerTag: "physical", motifFamily: "line", wordCount: 8, clueBps: 1650 },
        { id: "h2_siege",  sig: "h2_siege",  lead: "When outside forces tighten the cordon,",                topoMask: 24,  castMask: 15, registerTag: "physical", motifFamily: "line", wordCount: 6, clueBps: 1750, requiresPursuit: 1 },
        { id: "h2_bond",   sig: "h2_bond",   lead: "When mounting strain tests every loyalty,",              topoMask: 36,  castMask: 6,  registerTag: "physical", motifFamily: "bond", wordCount: 6, clueBps: 1600 },
        { id: "h2_stand",  sig: "h2_stand",  lead: "Refusing to abandon newfound trust under threat,",       topoMask: 52,  castMask: 6,  registerTag: "physical", motifFamily: "bond", wordCount: 7, clueBps: 1800 },
        { id: "h2_chase",  sig: "h2_chase",  lead: "With pursuit closing in and time running short,",        topoMask: 16,  castMask: 15, registerTag: "physical", motifFamily: "road", wordCount: 8, clueBps: 1700, requiresPursuit: 1 },
        { id: "h2_hunt",   sig: "h2_hunt",   lead: "As determined chasers converge across the route,",       topoMask: 18,  castMask: 7,  registerTag: "physical", motifFamily: "road", wordCount: 7, clueBps: 1750, requiresPursuit: 1 },
        { id: "h2_bench",  sig: "h2_bench",  lead: "As intermediate load climbs toward saturation,",         topoMask: 8,   castMask: 15, registerTag: "bench",    motifFamily: "line", wordCount: 6, clueBps: 1200 }
      ];

      var TERMINAL_TAILS = {
        T0: [
          { id: "t0_road",   sig: "t0_road",   verbRoot: "set_burden",   clause: "At journey's end, quiet acceptance sets the burden down and restores an easy peace along the road.",         topoMask: 66,  castMask: 7,  registerTag: "physical", motifFamily: "road", wordCount: 17, clueBps: 1600 },
          { id: "t0_open",   sig: "t0_open",   verbRoot: "begin_chapter",clause: "Clear of the chase at last, open skies welcome a peaceful new chapter far from reach.",                      topoMask: 82,  castMask: 7,  registerTag: "physical", motifFamily: "road", wordCount: 16, clueBps: 1750, requiresPursuit: 1 },
          { id: "t0_home",   sig: "t0_home",   verbRoot: "breathe_easy", clause: "Safely across the final mile, weary travelers breathe easy on quiet homeward ground.",                       topoMask: 98,  castMask: 6,  registerTag: "physical", motifFamily: "road", wordCount: 14, clueBps: 1750 },
          { id: "t0_room",   sig: "t0_room",   verbRoot: "settle_calm",  clause: "Once the storm passes, the room settles back into an unhurried, unburdened calm.",                           topoMask: 65,  castMask: 7,  registerTag: "physical", motifFamily: "room", wordCount: 14, clueBps: 1500 },
          { id: "t0_still",  sig: "t0_still",  verbRoot: "return_hush",  clause: "With the threat finally spent, quiet order returns to the sheltered interior.",                              topoMask: 73,  castMask: 7,  registerTag: "physical", motifFamily: "room", wordCount: 13, clueBps: 1600 },
          { id: "t0_bond",   sig: "t0_bond",   verbRoot: "dissolve_arm", clause: "In the end, shedding old armor dissolves the strain and leaves a quiet, steady grace.",                      topoMask: 96,  castMask: 6,  registerTag: "physical", motifFamily: "bond", wordCount: 16, clueBps: 1600 },
          { id: "t0_bench",  sig: "t0_bench",  verbRoot: "drain_datum",  clause: "At terminal closure, passive return subtraction drains residual load cleanly to zero datum.",                topoMask: 64,  castMask: 15, registerTag: "bench",    motifFamily: "line", wordCount: 13, clueBps: 1200 }
        ],
        T1: [
          { id: "t1_road",   sig: "t1_road",   verbRoot: "mend_paths",   clause: "At the final turn, enduring devotion mends parted paths into lasting peace along the road home.",            topoMask: 34,  castMask: 3,  registerTag: "physical", motifFamily: "road", wordCount: 16, clueBps: 1800 },
          { id: "t1_free",   sig: "t1_free",   verbRoot: "head_horizon", clause: "Free of pursuit at last, newfound companions head off together toward a bright open horizon.",               topoMask: 50,  castMask: 6,  registerTag: "physical", motifFamily: "road", wordCount: 15, clueBps: 1900, requiresPursuit: 1 },
          { id: "t1_room",   sig: "t1_room",   verbRoot: "seal_triumph", clause: "By the final beat, bold coordination unlocks the room and seals a hard-won triumph.",                        topoMask: 33,  castMask: 5,  registerTag: "physical", motifFamily: "room", wordCount: 15, clueBps: 1700 },
          { id: "t1_bond",   sig: "t1_bond",   verbRoot: "bridge_divide",clause: "When the dust settles, mutual trust bridges the divide and locks in a lasting bond.",                        topoMask: 32,  castMask: 6,  registerTag: "physical", motifFamily: "bond", wordCount: 15, clueBps: 1700 },
          { id: "t1_haven",  sig: "t1_haven",  verbRoot: "start_anew",   clause: "Having outwitted every threat together, loyal friends start anew in peaceful, hard-earned freedom.",         topoMask: 49,  castMask: 6,  registerTag: "physical", motifFamily: "bond", wordCount: 14, clueBps: 1900 },
          { id: "t1_spark",  sig: "t1_spark",  verbRoot: "earn_place",   clause: "By the closing beat, an unlikely outsider earns a true home beside steadfast friends.",                      topoMask: 36,  castMask: 7,  registerTag: "physical", motifFamily: "bond", wordCount: 15, clueBps: 1850 },
          { id: "t1_line",   sig: "t1_line",   verbRoot: "break_deadlk", clause: "At the decisive moment, an angled counter-move breaks the deadlock into shared alignment.",                  topoMask: 36,  castMask: 8,  registerTag: "physical", motifFamily: "line", wordCount: 13, clueBps: 1600 },
          { id: "t1_bench",  sig: "t1_bench",  verbRoot: "lock_return",  clause: "At the final junction, orthogonal coupling locks a resonant phase alignment across the return rail.",        topoMask: 32,  castMask: 15, registerTag: "bench",    motifFamily: "line", wordCount: 15, clueBps: 1200 }
        ],
        T2: [
          { id: "t2_line",   sig: "t2_line",   verbRoot: "stand_locked", clause: "Refusing to yield an inch, both sides stand locked across the fault line in a charged, unresolved standoff.",topoMask: 12,  castMask: 8,  registerTag: "physical", motifFamily: "line", wordCount: 18, clueBps: 1800 },
          { id: "t2_room",   sig: "t2_room",   verbRoot: "hold_ground",  clause: "Cornered inside the last intact foothold, the defenders hold their ground across a tense, unfinished vigil.",topoMask: 13,  castMask: 6,  registerTag: "physical", motifFamily: "room", wordCount: 16, clueBps: 1700 },
          { id: "t2_room_s", sig: "t2_room_s", verbRoot: "hold_ground",  clause: "Cornered inside the last intact foothold, the lone defender holds firm across a tense, unfinished vigil.",   topoMask: 13,  castMask: 1,  registerTag: "physical", motifFamily: "room", wordCount: 16, clueBps: 1700 },
          { id: "t2_watch",  sig: "t2_watch",  verbRoot: "keep_vigil",   clause: "Behind guarded doors, unresolved stakes leave every player poised on high alert.",                           topoMask: 9,   castMask: 15, registerTag: "physical", motifFamily: "room", wordCount: 13, clueBps: 1650 },
          { id: "t2_road",   sig: "t2_road",   verbRoot: "push_deeper",  clause: "Rather than turning back, the lone lead pushes deeper into uncertain ground under a gathering storm.",       topoMask: 22,  castMask: 1,  registerTag: "physical", motifFamily: "road", wordCount: 16, clueBps: 1700 },
          { id: "t2_run",    sig: "t2_run",    verbRoot: "stay_ahead",   clause: "Still one step ahead of pursuit, the fugitives keep moving beneath an unsettled sky.",                       topoMask: 18,  castMask: 6,  registerTag: "physical", motifFamily: "road", wordCount: 15, clueBps: 1750, requiresPursuit: 1 },
          { id: "t2_bond",   sig: "t2_bond",   verbRoot: "truce_holds",  clause: "With unspoken truths still hanging in the air, the truce holds across a fragile, watchful pause.",          topoMask: 40,  castMask: 6,  registerTag: "physical", motifFamily: "bond", wordCount: 16, clueBps: 1700 },
          { id: "t2_bench",  sig: "t2_bench",  verbRoot: "hold_vigil",   clause: "Under sustained preload, opposing vectors hold a buffered bulkhead vigil below the shear trip ceiling.",     topoMask: 8,   castMask: 15, registerTag: "bench",    motifFamily: "line", wordCount: 15, clueBps: 1200 }
        ],
        T3: [
          { id: "t3_road",   sig: "t3_road",   verbRoot: "leave_road",   clause: "At the breaking point, a clean break leaves the old road behind for an uncharted horizon.",                 topoMask: 130, castMask: 7,  registerTag: "physical", motifFamily: "road", wordCount: 16, clueBps: 1800 },
          { id: "t3_vanish", sig: "t3_vanish", verbRoot: "sever_past",   clause: "Burning the last bridge behind them, the travellers vanish beyond reach for good.",                          topoMask: 146, castMask: 6,  registerTag: "physical", motifFamily: "road", wordCount: 14, clueBps: 1800 },
          { id: "t3_room",   sig: "t3_room",   verbRoot: "abandon_shlt", clause: "Pushing past the point of return, the survivors abandon the compromised shelter for open air.",             topoMask: 133, castMask: 6,  registerTag: "physical", motifFamily: "room", wordCount: 15, clueBps: 1800 },
          { id: "t3_room_s", sig: "t3_room_s", verbRoot: "abandon_shlt", clause: "Pushing past the point of return, the lone survivor abandons the compromised shelter for open air.",        topoMask: 133, castMask: 1,  registerTag: "physical", motifFamily: "room", wordCount: 16, clueBps: 1800 },
          { id: "t3_cost",   sig: "t3_cost",   verbRoot: "pay_price",    clause: "Inside the final margin, an irreversible sacrifice ends the struggle at a permanent cost.",                  topoMask: 137, castMask: 7,  registerTag: "physical", motifFamily: "room", wordCount: 15, clueBps: 1800 },
          { id: "t3_line",   sig: "t3_line",   verbRoot: "carve_path",   clause: "When the old order gives way, a decisive cutover carves out an independent path forward.",                   topoMask: 140, castMask: 9,  registerTag: "physical", motifFamily: "line", wordCount: 15, clueBps: 1700 },
          { id: "t3_bond",   sig: "t3_bond",   verbRoot: "step_apart",   clause: "Parting from the last shared tie, each side steps onto a separate life as memory lingers.",                  topoMask: 128, castMask: 10, registerTag: "physical", motifFamily: "bond", wordCount: 16, clueBps: 1800 },
          { id: "t3_bench",  sig: "t3_bench",  verbRoot: "atomic_cut",   clause: "Past saturation, an atomic cutover abandons the clamped carrier for a fresh parallel substrate.",           topoMask: 128, castMask: 15, registerTag: "bench",    motifFamily: "line", wordCount: 14, clueBps: 1200 }
        ]
      };

      return {
        OPENERS: OPENERS,
        VERB_BANKS: VERB_BANKS,
        ACT2_HINGES: ACT2_HINGES,
        TERMINAL_TAILS: TERMINAL_TAILS
      };
    }

    var VX_PROSE_BANKS = buildVxProseBanks();

    function filterIndoorAndPursuitPool(pool, isIndoor, pursuitHits, optVessel) {
      var out = [];
      for (var i = 0; i < pool.length; i++) {
        var c = pool[i];
        if (c.requiresPursuit && !(pursuitHits > 0)) continue;
        if (isIndoor && c.motifFamily === "road") continue;
        if (optVessel === "D" && c.motifFamily === "room") continue;
        out.push(c);
      }
      return out.length > 0 ? out : pool;
    }

    function composeVxBareProse(banks, vxOps, spec) {
      var s = spec || {};
      var vessel = Object.prototype.hasOwnProperty.call(banks.OPENERS, s.vessel) ? s.vessel : "D";
      var terminal = Object.prototype.hasOwnProperty.call(banks.TERMINAL_TAILS, s.terminal) ? s.terminal : "T1";
      var isIndoor = Boolean(s.isIndoor);
      var pursuitHits = Math.trunc(s.pursuitHits || 0);
      var codes = Array.isArray(s.motionCodes) && s.motionCodes.length > 0 ? s.motionCodes : [3, 15, 18];
      var v1 = filterIndoorAndPursuitPool(banks.VERB_BANKS[codes[0]] || banks.VERB_BANKS[3], isIndoor, pursuitHits, vessel);
      var v2 = filterIndoorAndPursuitPool(banks.VERB_BANKS[codes.length > 1 ? codes[1] : codes[0]] || banks.VERB_BANKS[15], isIndoor, pursuitHits, vessel);
      var v3 = codes.length > 2 ? filterIndoorAndPursuitPool(banks.VERB_BANKS[codes[2]] || banks.VERB_BANKS[18], isIndoor, pursuitHits, vessel) : null;
      var openerPool = filterIndoorAndPursuitPool(banks.OPENERS[vessel], isIndoor, pursuitHits, vessel);
      var hingePool = filterIndoorAndPursuitPool(banks.ACT2_HINGES, isIndoor, pursuitHits, vessel);
      var tailPool = filterIndoorAndPursuitPool(banks.TERMINAL_TAILS[terminal], isIndoor, pursuitHits, vessel);

      var topoMask = Math.trunc(s.topoMask || 2);
      var castFlag = Math.trunc(s.castFlag || 0);
      var midCastShift = (!Boolean(s.isQuestion) && Math.trunc(s.tier || 2) >= 2 && castFlag === 0)
        ? Math.max(0, Math.min(2, Math.trunc(s.midCastShift || 0)))
        : 0;
      if (midCastShift >= 1) {
        var soloOpeners = [];
        for (var soi = 0; soi < openerPool.length; soi++) {
          if (openerPool[soi].plural === 0 && (openerPool[soi].castMask & 1) !== 0) soloOpeners.push(openerPool[soi]);
        }
        if (soloOpeners.length > 0) openerPool = soloOpeners;
        var soloV1 = [];
        for (var sv1 = 0; sv1 < v1.length; sv1++) {
          if ((v1[sv1].castMask & 1) !== 0) soloV1.push(v1[sv1]);
        }
        if (soloV1.length > 0) v1 = soloV1;
      }
      var effectiveCastFlag = midCastShift >= 1 ? midCastShift : castFlag;
      var vxCode12 = Math.trunc(s.vxCode12 || 0);

      if (!vxOps || typeof vxOps.stabilizeRiddlePlan !== "function") {
        var op0 = openerPool[Math.min(openerPool.length - 1, castFlag)];
        var p1 = op0.plural ? v1[0].plText : v1[0].text;
        var p2 = (op0.plural || midCastShift >= 1) ? v2[0].plText : v2[0].text;
        var fbCarry = op0.plural ? "the counterparts " : (midCastShift >= 1 ? "joined by newfound allies, they " : "the lone figure ");
        return {
          prose: op0.lead + " " + p1 + ". " + hingePool[0].lead + " " + fbCarry + p2 + ". " + tailPool[0].clause,
          vxCode12: vxCode12,
          vxHex: "",
          seedU32: (s.seedU32 === undefined ? (Math.trunc(s.tag16 || 0) >>> 0) : (s.seedU32 >>> 0)),
          engagementBps: 3000
        };
      }

      var baseSeed = s.seedU32 !== undefined
        ? (s.seedU32 >>> 0)
        : vxOps.deriveSeedU32(s.regA || 0, s.regB || 0, s.tag16 || 0);

      var beatList = v3
        ? [openerPool, v1, hingePool, v2, v3, tailPool]
        : [openerPool, v1, hingePool, v2, tailPool];

      var plan = vxOps.stabilizeRiddlePlan(
        { context: { topoMask: topoMask, castFlag: effectiveCastFlag }, beats: beatList },
        vxCode12 > 0 ? vxCode12 : vxOps.encodeVx12({}),
        baseSeed
      );

      var picks = plan.picks;
      var op = openerPool[picks[0] % openerPool.length];
      var isPl = op.plural === 1;
      var isPlAct2 = isPl || midCastShift >= 1;
      var act1Verb = v1[picks[1] % v1.length];
      var hinge2 = hingePool[picks[2] % hingePool.length];
      var act2VerbA = v2[picks[3] % v2.length];
      var carryRot = (((plan.seedU32 >>> 3) + plan.vxCode12) >>> 0) & 3;
      var plCarries = castFlag === 3
        ? ["the rivals ", "both camps ", "neither side flinches as they ", "the contenders "]
        : (castFlag === 2
            ? ["they ", "the teammates ", "shoulder to shoulder, they ", "the companions "]
            : ["they ", "the two ", "side by side, they ", "both partners "]);
      var midShiftCarries = [
        "joined by newfound allies, they ",
        "teaming up with trusted company, they ",
        "side by side with new companions, they ",
        "newly joined allies "
      ];
      var sgCarries = isIndoor
        ? ["that lone lead ", "one steady hand ", "without backing down, the lead ", "holding poise, one quiet figure "]
        : ["the lone figure ", "that lone lead ", "without slowing down, the traveler ", "holding course, one steady hand "];
      var pron = isPl ? plCarries[carryRot] : (midCastShift >= 1 ? midShiftCarries[carryRot] : sgCarries[carryRot]);

      // Speech-Act 1: Natural Human Question / Diagnostic Inquiry
      if (Boolean(s.isQuestion)) {
        var qParts = op.lead.split(", ");
        var qScene = qParts.length > 1 ? qParts[0] : "At the decisive moment";
        var qSubj = qParts.length > 1 ? qParts.slice(1).join(", ") : op.lead.toLowerCase();
        var qHasSecond = Boolean(codes.length > 1 && act2VerbA.sig !== act1Verb.sig);
        var qSecond = qHasSecond ? (" and still " + act2VerbA.plText) : "";
        var qTemplates = [
          qScene + ", can " + qSubj + " " + act1Verb.plText + qSecond + " before the window closes?",
          qScene + ", what does it take for " + qSubj + " to " + act1Verb.plText + (qHasSecond ? (" without failing to " + act2VerbA.plText) : " when pressure rises") + "?",
          "When push comes to shove " + qScene.charAt(0).toLowerCase() + qScene.slice(1) + ", can " + qSubj + " " + act1Verb.plText + qSecond + " in time?",
          qScene + ", is there still room for " + qSubj + " to " + act1Verb.plText + (qHasSecond ? (" while moving to " + act2VerbA.plText) : " cleanly") + "?"
        ];
        return {
          prose: qTemplates[(plan.seedU32 >>> 1) & 3],
          vxCode12: plan.vxCode12,
          vxHex: plan.vxHex,
          seedU32: plan.seedU32,
          engagementBps: plan.audit ? plan.audit.scoreBps : 3100
        };
      }

      // Speech-Act 2: Crisp Tier-1 Compact Rule / Single-Turn Statement
      if (Math.trunc(s.tier || 2) === 1) {
        var hasT1Second = Boolean(codes.length > 1 && act2VerbA.sig !== act1Verb.sig);
        var t1Act1 = isPl ? act1Verb.plText : act1Verb.text;
        var t1Close = terminal === "T0"
          ? "keeping the space calm and unstrained."
          : (terminal === "T2"
              ? "holding the line poised without giving ground."
              : (terminal === "T3" ? "making a clean break before tension locks up." : "bringing the moment cleanly into stride."));
        var t1Templates = hasT1Second
          ? [
              op.lead + " " + t1Act1 + " before moving to " + act2VerbA.plText + ", " + t1Close,
              op.lead + " " + t1Act1 + ", then steps up to " + act2VerbA.plText + "—" + t1Close,
              op.lead + " moves first to " + act1Verb.plText + " and " + act2VerbA.plText + ", " + t1Close,
              op.lead + " " + t1Act1 + " while staying ready to " + act2VerbA.plText + ", " + t1Close
            ]
          : [
              op.lead + " " + t1Act1 + ", " + t1Close,
              op.lead + " moves decisively to " + act1Verb.plText + ", " + t1Close,
              op.lead + " " + t1Act1 + " without wasted motion, " + t1Close,
              op.lead + " takes a steady beat to " + act1Verb.plText + ", " + t1Close
            ];
        return {
          prose: t1Templates[(plan.seedU32 >>> 2) & 3],
          vxCode12: plan.vxCode12,
          vxHex: plan.vxHex,
          seedU32: plan.seedU32,
          engagementBps: plan.audit ? plan.audit.scoreBps : 3000
        };
      }

      // Speech-Act 3: Full 3-Act Let-Ring Narrative Arc
      var sent1 = op.lead + " " + (isPl ? act1Verb.plText : act1Verb.text) + ".";
      var sent2;
      var tail;
      if (v3) {
        var act2VerbB = v3[picks[4] % v3.length];
        tail = tailPool[picks[5] % tailPool.length];
        var jPick = carryRot === 0
          ? (" and " + (isPlAct2 ? act2VerbB.plText : act2VerbB.text))
          : (carryRot === 1
              ? (" while moving to " + act2VerbB.plText)
              : (carryRot === 2
                  ? (" before acting to " + act2VerbB.plText)
                  : (" and " + (isPlAct2 ? act2VerbB.plText : act2VerbB.text))));
        var joiner = (act2VerbA.sig === act2VerbB.sig) ? "" : jPick;
        sent2 = hinge2.lead + " " + pron + (isPlAct2 ? act2VerbA.plText : act2VerbA.text) + joiner + ".";
      } else {
        tail = tailPool[picks[4] % tailPool.length];
        sent2 = hinge2.lead + " " + pron + (isPlAct2 ? act2VerbA.plText : act2VerbA.text) + ".";
      }

      return {
        prose: sent1 + " " + sent2 + " " + tail.clause,
        vxCode12: plan.vxCode12,
        vxHex: plan.vxHex,
        seedU32: plan.seedU32,
        engagementBps: plan.audit ? plan.audit.scoreBps : 3200
      };
    }

    // ---- Conjugate * (2,-1)\ Domain & Genre Prose Re-Skinner (10 Profiles: Bare + VX1 Riddle + 9 Domain/Genre) ----
    var PROSE_PROFILE_META = {
      bare: { id: "bare", short: "Bare (-7,5)%", title: "Zero-Spoiler Blind Riddle Prose" },
      riddle_vx1: { id: "riddle_vx1", short: "VX1 Riddle", title: "Natural Conjugated Let-Ring Riddle (VX1)" },
      simple: { id: "simple", short: "Simple", title: "Plain Everyday Physical Prose" },
      mech: { id: "mech", short: "Mechanical", title: "Mechanical & Hydraulic Prose" },
      ece: { id: "ece", short: "Electrical", title: "Electrical / DSP / FPGA Prose" },
      cs: { id: "cs", short: "Computer", title: "Computer / Distributed Systems Prose" },
      chem: { id: "chem", short: "Chemistry", title: "Chemical & Membrane Kinetics Prose" },
      nt: { id: "nt", short: "Number Theory", title: "Algebraic Lattice & Modular Sieve Prose" },
      sci_fi: { id: "sci_fi", short: "Sci-Fi", title: "Orbital & Cybernetic Narrative Prose" },
      fantasy: { id: "fantasy", short: "Fantasy", title: "Mythic Citadel & Arcane Narrative Prose" },
      modern_adventure: { id: "modern_adventure", short: "Adventure", title: "Modern Field Thriller Narrative Prose" },
      music: { id: "music", short: "Music", title: "Harmonic & Studio Arrangement Prose" },
      layout: { id: "layout", short: "UI Layout", title: "Responsive Cockpit & Drawer Layout Prose" }
    };

    var PROSE_PROFILES = {
      simple: {
        vessels: {
          A: ["Inside a quiet closed room", "the main room floor", "inside the settled room"],
          B: ["At a busy front check gate", "the entry check lane", "past the cleared front gate"],
          C: ["Inside a cramped pinch point", "the crowded bottleneck", "at the tight closing corner"],
          D: ["Out along a wide open road", "the long open stretch", "at the end of the homeward road"]
        },
        cast: {
          solitary: ["a lone caretaker", "a single steady worker"],
          transit_operator: ["a careful driver at the wheel", "a route guide leading the trip"],
          dyad: ["a close two-person pair", "a protective partner pair"],
          rivals: ["an opposing rival group", "a competing counter-team"],
          crew: ["a coordinated working crew", "a tight-knit team"]
        },
        terms: {
          flow: "new arrivals", guard: "a front check rule", checker: "an outer helper",
          load: "crowd pressure", peak: "the main lane fills near capacity",
          bypass: "a side relief lane", carrier: "the moving line",
          idle: "A light check-in passes across an open room without crowding and settles straight back to calm."
        },
        verbs: {
          anchor: ["secure a steady home spot", "set down firm everyday footing"],
          retain: ["keep track of what matters most", "hold onto a trusted promise"],
          brace: ["steady the line under rising rush", "hold firm against sudden pushback"],
          press: ["push forward with steady effort", "move ahead against stiff pushback"],
          block: ["stop unchecked crowd push", "close the lane against rough entry"],
          clamp: ["hem in the remaining space", "squeeze the narrow gap shut"],
          slip: ["slip quietly through a side gap", "move lightly under the main crowd"],
          bypass: ["step around the blocked front door", "take a clean detour past the jam"],
          nudge: ["give a small helpful nudge at the hinge", "ease the stuck latch open"],
          pivot: ["turn onto a clearer side lane", "steer smoothly around the obstacle"],
          place: ["guide each item into its proper spot", "hand the key parcel safely over"],
          uncover: ["open up a tucked-away exit", "bring a hidden path into view"],
          yield: ["ease off stiff pushback", "let tense pressure soften"],
          vent: ["let built-up rush spill safely aside", "clear extra clutter out of the way"],
          settle: ["bring busy motion to a calm pace", "let the room quiet back down"],
          align: ["bring both sides into easy step", "get everyone moving together smoothly"],
          decouple: ["part ways cleanly at the corner", "step free from a tangled hold"],
          shield: ["keep a vulnerable friend out of harm", "stand between danger and a partner"]
        },
        tails: {
          T0: ["letting the rush settle back into a calm everyday pace.", "returning the busy space cleanly to quiet rest."],
          T1: ["bringing everyone together in steady, shared rhythm.", "uniting both paths in lasting everyday harmony."],
          T2: ["leaving both sides poised in a tense waiting pause.", "holding the room balanced in an unfinished standoff."],
          T3_HARD: ["parting ways for good before a worse collision hits.", "making a final clean break under tight pressure."],
          T3_DRIFT: ["drifting gently onto separate roads while fond memory stays warm.", "parting gradually over time without a harsh fight."]
        }
      },
      mech: {
        vessels: {
          A: ["Inside a sealed hydraulic housing", "the pressurized chamber bore", "within the damped sump housing"],
          B: ["Across a check-valve manifold", "the metered inlet seat", "downstream of the seated check valve"],
          C: ["Inside a tight-clearance bearing bore", "the loaded shear sleeve", "at the preloaded end-stop"],
          D: ["Along an extended power-transmission shaft", "the long drive linkage", "at the tailstock output journal"]
        },
        cast: {
          solitary: ["a primary actuator spool", "a single governor linkage"],
          transit_operator: ["a lead feedscrew carriage", "a guided cam follower"],
          dyad: ["a mated gear-and-pinion pair", "a coupled twin-piston linkage"],
          rivals: ["an opposing counter-torque load", "a reverse back-driving spring"],
          crew: ["a synchronized multi-piston bank", "a ganged valve train"]
        },
        terms: {
          flow: "incoming line pressure", guard: "a relief detent threshold", checker: "an outer pilot valve",
          load: "hydraulic shear", peak: "manifold head approaches relief limit",
          bypass: "an auxiliary bypass spool", carrier: "the drive assembly",
          idle: "A zero-load pressure ripple crosses an unseated return line without backlash and settles at sump datum."
        },
        verbs: {
          anchor: ["seat firmly against the datum stop", "lock preload onto the thrust shoulder"],
          retain: ["preserve stored spring preload", "hold mechanical registration in detent"],
          brace: ["brace the seal against mounting hydraulic load", "absorb axial thrust across the bearing land"],
          press: ["drive the ram forward under positive displacement", "apply sustained torque along the leadscrew"],
          block: ["seat the check poppet against reverse backflow", "bar unthrottled surge at the orifice"],
          clamp: ["cinch the collet inward around the shaft", "close radial clearance to hard interference"],
          slip: ["feather pilot flow beneath the main poppet", "bleed a thin squeeze-film past the land"],
          bypass: ["divert fluid through the parallel shunt gallery", "route stroke around the jammed primary port"],
          nudge: ["crack the pilot needle with minimal lever throw", "trip the over-center toggle cleanly"],
          pivot: ["transfer torque onto the orthogonal bevel gear", "index the bellcrank onto a free guideway"],
          place: ["seat the locking key squarely in its keyway", "index the metering spool into its working land"],
          uncover: ["uncover the relief exhaust port", "expose the secondary return gallery"],
          yield: ["back off spring preload before galling starts", "yield radial interference smoothly"],
          vent: ["bleed excess head pressure into the return sump", "vent trapped cylinder volume outward"],
          settle: ["damp residual oscillation across the dashpot", "settle spindle runout back to zero datum"],
          align: ["mesh driving teeth in zero-backlash phase lock", "synchronize coupled shafts at 1:1 pitch"],
          decouple: ["disengage the dog clutch cleanly under load", "shear the sacrificial pin to protect the drive"],
          shield: ["isolate the precision spindle behind a slip clutch", "cushion shock load through the elastomer mount"]
        },
        tails: {
          T0: ["returning line pressure cleanly to zero-preload sump equilibrium.", "bleeding residual torque until the linkage rests on datum."],
          T1: ["meshing coupled shafts into zero-backlash synchronous rotation.", "locking the gear train into smooth continuous engagement."],
          T2: ["holding counter-torques balanced against a preloaded detent stop.", "keeping opposing rams poised in hydrostatic standoff."],
          T3_HARD: ["tripping the shear-pin disconnect in an irreversible overload break.", "declutching the drive permanently before housing seizure."],
          T3_DRIFT: ["gradually uncoupling belt tension as coasting inertia spins quietly down.", "allowing coupled rotors to freewheel apart without tooth impact."]
        }
      },
      ece: {
        vessels: {
          A: ["Within a shielded synchronous clock domain", "the local register array", "inside the decoupled ground plane"],
          B: ["Across a clocked input stage", "the comparator threshold bus", "beyond the latched ingress FIFO"],
          C: ["Inside a high-slew headroom margin", "the saturating summing node", "at the rail-clamping limiter"],
          D: ["Along a differential transmission line", "the matched impedance waveguide", "at the terminated receiver load"]
        },
        cast: {
          solitary: ["a single state-machine core", "a primary PLL control loop"],
          transit_operator: ["a DMA burst controller", "a pipelined packet framing engine"],
          dyad: ["a differential quadrature pair", "a coupled I/Q transceiver stage"],
          rivals: ["an out-of-phase crosstalk aggressor", "a contending bus arbiter"],
          crew: ["a phase-locked multi-lane SERDES bank", "a parallel systolic ALU array"]
        },
        terms: {
          flow: "incoming signal bursts", guard: "a comparator gate threshold", checker: "an outer parity latch",
          load: "rail slew", peak: "bus current approaches rail saturation",
          bypass: "a low-impedance shunt bypass", carrier: "the clocked datapath",
          idle: "A sub-threshold bias pulse crosses an unterminated sense line with zero phase error and rests at DC ground."
        },
        verbs: {
          anchor: ["lock phase reference onto the crystal datum", "latch clean DC baseline into the accumulator"],
          retain: ["preserve non-volatile register state across cycles", "hold charge intact inside the retention latch"],
          brace: ["hold timing margins firm under rising rail slew", "absorb common-mode transient noise at the choke"],
          press: ["drive high-current slewing pulses down the bus", "pump sustained carrier power into the stage"],
          block: ["gate off unverified glitches at the Schmitt trigger", "isolate reverse back-EMF with a blocking barrier"],
          clamp: ["clamp transient excursion at the Zener ceiling", "compress dynamic swing near the int24 rail"],
          slip: ["route a low-amplitude pilot tone under the noise floor", "couple AC signal across the isolation capacitor"],
          bypass: ["shunt high-frequency ripple around the series choke", "mux critical frames onto the fast bypass lane"],
          nudge: ["trim varactor bias by a single vernier step", "strobe the enable pin at the zero crossing"],
          pivot: ["rotate carrier vector 90 deg onto the quadrature rail", "commutate active current onto the orthogonal phase"],
          place: ["latch verified words into the output register bank", "commit ECC-checked frames onto the system bus"],
          uncover: ["unmask the priority interrupt vector", "open the tri-state recovery buffer"],
          yield: ["step down drive current before thermal clipping", "attenuate loop gain smoothly below unity"],
          vent: ["bleed residual charge cleanly to the ground rail", "dissipate stored inductive energy through the flyback path"],
          settle: ["damp ringing transients across the 8-tap FIR filter", "settle loop error back to zero-offset DC"],
          align: ["lock I/Q oscillators into zero-slip phase coherence", "synchronize distributed clocks across the boundary"],
          decouple: ["trip the crowbar breaker to sever fault current", "open the isolation relay in a hard bus disconnect"],
          shield: ["guard sensitive analog traces inside a Faraday ring", "buffer the reference clock from switching bounce"]
        },
        tails: {
          T0: ["bleeding residual charge cleanly back to zero-offset ground reference.", "settling the 8-tap damper smoothly at quiet DC equilibrium."],
          T1: ["locking coupled oscillators into zero-jitter quadrature coherence.", "sealing bit-exact synchronous phase lock across all lanes."],
          T2: ["holding differential rails balanced across a latched hysteresis threshold.", "keeping contending arbiters poised in metastable bus hold."],
          T3_HARD: ["tripping the 135-deg watchdog breaker in a hard protective disconnect.", "opening the isolation fuse permanently to prevent thermal runaway."],
          T3_DRIFT: ["allowing free-running clocks to slew gently apart while pilot tone phase stays logged.", "gradually tapering coupling capacitance as carrier amplitude decays."]
        }
      },
      cs: {
        vessels: {
          A: ["Inside an isolated worker sandbox", "the local state store", "within the committed transaction boundary"],
          B: ["At an ingress API gateway", "the authenticated request pipeline", "past the verified admission filter"],
          C: ["Within a tightening SLA latency budget", "the saturated contention queue", "at the circuit-breaker ceiling"],
          D: ["Across a distributed multi-region mesh", "the wide-area replication bus", "at the downstream edge replica"]
        },
        cast: {
          solitary: ["a stateful custodian worker", "a single coordinator service"],
          transit_operator: ["a streaming message broker", "a deterministic packet router"],
          dyad: ["a primary-and-replica node pair", "a coupled producer-consumer pair"],
          rivals: ["a contending write transaction", "an untrusted external traffic spike"],
          crew: ["a consensus worker cluster", "a coordinated microservice coalition"]
        },
        terms: {
          flow: "incoming API requests", guard: "a guard condition", checker: "an ingress schema validator",
          load: "queue backpressure", peak: "throughput approaches worker saturation",
          bypass: "a load-shedding route", carrier: "the request pipeline",
          idle: "A lightweight health-check ping traverses an idle service endpoint with zero lock contention and returns HTTP clean idle."
        },
        verbs: {
          anchor: ["checkpoint durable state to the root ledger", "pin deterministic seed state at ground datum"],
          retain: ["preserve an immutable audit log in cold storage", "keep idempotency keys cached across retries"],
          brace: ["validate payload integrity under rising queue backpressure", "hold admission rate steady against burst traffic"],
          press: ["dispatch high-throughput batches down the hot path", "drive sustained RPC concurrency across shards"],
          block: ["reject malformed payloads at the firewall rule", "fence off unauthorized writes before state mutation"],
          clamp: ["throttle concurrent writers under strict rate limits", "tighten lock granularity around the hot partition"],
          slip: ["route a canary probe quietly beside production traffic", "stream async events beneath the blocking mutex"],
          bypass: ["short-circuit read hits via the edge cache", "fail over cleanly around the congested shard"],
          nudge: ["flip a 17% feature-flag canary slice", "cas-swap the atomic pointer in one instruction"],
          pivot: ["partition contending writes onto an orthogonal queue", "offload heavy compute onto an async worker pool"],
          place: ["commit verified records to durable storage", "append a Chiral16-sealed entry to the log"],
          uncover: ["expose a self-healing rollback snapshot path", "replay the deterministic event tape to recover state"],
          yield: ["back off retry cadence via bounded jitter", "release held read locks to clear contention"],
          vent: ["shed non-critical telemetry and queue retries", "evict stale buffers to reclaim heap headroom"],
          settle: ["drain worker queues smoothly back to baseline", "quiesce inflight tasks into clean idle"],
          align: ["reconcile peer replicas into bit-exact consensus", "synchronize causal vector clocks with zero drift"],
          decouple: ["sever the faulted peer session via circuit breaker", "fence and terminate the runaway sub-agent chain"],
          shield: ["sandbox untrusted inputs behind a zero-PII blind fence", "isolate tenant workloads inside a bulkhead quota"]
        },
        tails: {
          T0: ["returning worker queues cleanly to zero-backlog baseline idle.", "draining inflight retries until the service cluster rests at equilibrium."],
          T1: ["sealing bit-exact consensus across all replicated state nodes.", "locking distributed peers into zero-drift causal agreement."],
          T2: ["holding contending transactions suspended behind a leased bulkhead lock.", "leaving producer and consumer queues balanced at steady backpressure."],
          T3_HARD: ["tripping the hop-limit circuit breaker in a hard session termination.", "fencing off the partitioned node permanently to protect ledger integrity."],
          T3_DRIFT: ["draining legacy connections gracefully while the core ledger retains the canonical hash.", "phasing out coupled endpoints over time without dropping committed state."]
        }
      },
      chem: {
        vessels: {
          A: ["Within a closed isothermal reaction vessel", "the buffered bulk phase", "inside the equilibrated solution"],
          B: ["Across a selective semipermeable membrane", "the gated ion-channel pore", "beyond the selective phase boundary"],
          C: ["Inside a sterically crowded active pocket", "the strained transition cage", "at the repulsive Pauli core wall"],
          D: ["Across an extended solvent transport gradient", "the open diffusion front", "at the downstream equilibrium sink"]
        },
        cast: {
          solitary: ["a lone catalytic center", "a solvated radical carrier"],
          transit_operator: ["a mobile shuttle cofactor", "a proton-coupled transport carrier"],
          dyad: ["a donor-acceptor redox pair", "a hydrogen-bonded host-guest dyad"],
          rivals: ["a competing inhibitor species", "an opposing nucleophilic pathway"],
          crew: ["a cooperative allosteric subunit ring", "a coupled multi-enzyme cascade"]
        },
        terms: {
          flow: "incoming reactant flux", guard: "an activation energy barrier", checker: "a steric selectivity filter",
          load: "chemical potential gradient", peak: "substrate concentration nears active-site saturation",
          bypass: "an osmotic relief pathway", carrier: "the reaction coordinate",
          idle: "A thermal fluctuation crosses an unstrained solvent shell below activation threshold and relaxes to ground state."
        },
        verbs: {
          anchor: ["chelate the metal center into a stable basal geometry", "lock the ground-state conformer into a deep potential well"],
          retain: ["preserve chiral configuration across the stereocenter", "retain hydration-shell ordering around the core"],
          brace: ["stabilize the transition complex under rising concentration", "buffer local pH against proton surge"],
          press: ["drive forward flux across the endothermic barrier", "shift mass action steadily toward product formation"],
          block: ["sterically hinder unwanted side-chain attack", "passivate the reactive surface against fouling"],
          clamp: ["compress valence shells toward the core-pressure halo", "cage the reactive intermediate inside tight steric walls"],
          slip: ["tunnel protons through a low-barrier hydrogen bond", "permeate selectively across the lipid bilayer"],
          bypass: ["catalyze a lower-energy concerted pathway around the bottleneck", "shunt electrons through an alternate redox cofactor"],
          nudge: ["polarize the labile bond at the catalytic triad", "induce an allosteric tilt with minimal ligand binding"],
          pivot: ["isomerize geometry onto an orthogonal orbital axis", "rehybridize coordination into a strain-free conformation"],
          place: ["coordinate the incoming ligand into its vacant orbital site", "deposit the product cleanly into the crystalline phase"],
          uncover: ["unmask the latent nucleophilic active site", "cleave the protecting group to open reactivity"],
          yield: ["relax torsional ring strain into a staggered conformer", "soften electrostatic repulsion via counter-ion screening"],
          vent: ["dissipate excess enthalpy into the solvent heat bath", "release volatile leaving groups cleanly from solution"],
          settle: ["anneal excited vibrational modes to thermal equilibrium", "equilibrate chemical potential across both phases"],
          align: ["pair antiparallel spins into a resonant covalent singlet", "phase-match frontier orbitals for constructive overlap"],
          decouple: ["homolytically cleave the over-strained bond", "precipitate and separate the incompatible phase cleanly"],
          shield: ["encapsulate the air-sensitive center inside a protective ligand shell", "scavenge stray radicals before chain degradation"]
        },
        tails: {
          T0: ["relaxing excess free energy cleanly back to ground-state equilibrium.", "returning the buffered solution smoothly to minimum-enthalpy rest."],
          T1: ["locking frontier orbitals into a stable, resonant covalent bond.", "sealing cooperative binding in durable thermodynamic equilibrium."],
          T2: ["poising forward and reverse rates in dynamic metastable balance.", "holding donor and acceptor complexes suspended at the transition plateau."],
          T3_HARD: ["cleaving the strained linkage irreversibly to relieve Pauli core repulsion.", "driving an irreversible phase separation before thermal decomposition."],
          T3_DRIFT: ["allowing weakly bound complexes to dissociate gently while core chirality endures.", "gradually diluting coupled species across solvent shells without violent exotherm."]
        }
      },
      nt: {
        vessels: {
          A: ["Within a bounded quadratic-integer ring", "the fundamental unit cell", "inside the canonical residue coset"],
          B: ["Across a residue-class sieve boundary", "the modular congruence gate", "past the verified Fermat witness check"],
          C: ["Inside a narrowing Minkowski norm shell", "the high-norm contraction funnel", "at the 53-bit square ceiling"],
          D: ["Along an extended Pell unit ladder", "the infinite hyperbolic norm hyperbola", "at the #@(0,0) Syracuse origin"]
        },
        cast: {
          solitary: ["a primitive lattice vector (a, b)", "a canonical Z[sqrt(2)] generator"],
          transit_operator: ["a bidirectional L02 tape stepper", "a Weyl coprime sequence rotor"],
          dyad: ["a Galois-conjugate pair (a, b) and (a, -b)", "an opposite-cone Keystone factor dyad"],
          rivals: ["an antiparallel norm-clash vector", "a non-canonical Zone-II' alias"],
          crew: ["a pairwise-coprime CRT modulus basis", "a minimal k-cover lattice coalition"]
        },
        terms: {
          flow: "candidate residue terms", guard: "a modular congruence guard", checker: "a Pocklington-Lucas witness check",
          load: "norm magnitude growth", peak: "coordinate magnitude nears the 94,906,265 square ceiling",
          bypass: "a Solinas fast-reduction fold", carrier: "the L02 contraction walk",
          idle: "A trivial zero-norm identity maps directly onto the origin coset #@(0,0) with zero contraction steps."
        },
        verbs: {
          anchor: ["ground the coordinate pair at canonical #@(0,0) datum", "pin the fundamental Pell unit (1, 1) as base reference"],
          retain: ["preserve exact algebraic norm parity across every step", "retain bijective L02 preimage history without rounding"],
          brace: ["bound intermediate norms strictly inside the 53-bit ceiling", "verify Chiral16 syndrome invariance under perturbation"],
          press: ["advance powers up the hyperbolic Pell unit ladder", "accumulate multi-limb partial products in ZInt"],
          block: ["sieve out composite multiples across small wheel primes", "reject non-canonical S38 mirror-fold aliases"],
          clamp: ["contract coordinate height via exact floor-by-2 division", "bound 8-tap Galois damper amplitude within int24"],
          slip: ["factor through an even-a P0 quadrature swap (b, a/2)", "embed dual-nibble sub-roles in disjoint 8k+2 bit-length classes"],
          bypass: ["fold high words via multiplier-free Solinas reduction", "short-circuit trial division via opposite-cone norm straddle"],
          nudge: ["multiply by the 1716-bps pilot unit (3, -2) of norm +1", "flip a single syndrome bit to locate the exact error index"],
          pivot: ["apply the quadrature basis generator (0, 1) onto the orthogonal axis", "map into the Galois conjugate (-1, 1) contraction cone"],
          place: ["seal the canonical (CRC_v2, D_snap) terminal address", "pack the reversible gate walk into a 48-bit Radix-5 frame"],
          uncover: ["replay division-free P0..P7 inverses from #@(0,0)", "extract the unique Keystone split-prime norm factor"],
          yield: ["halve even parity Valuation cleanly via P0 contraction", "subtract return-thread coupling in the 4-tap partition of unity"],
          vent: ["cancel transient DC growth via conjugate (-2, 2) damping", "reduce excess modulus bits modulo 65537"],
          settle: ["terminate the contraction walk cleanly at P7 #@(0,0)", "converge norm magnitude monotonically to the basal unit"],
          align: ["unify residue tracks via exact Chinese Remainder isomorphism", "lock forward encode and reverse decode into 100% bijection"],
          decouple: ["partition disjoint bit-length classes modulo 4", "split composite norm factors onto orthogonal prime rails"],
          shield: ["protect multi-word limbs with Chiral16 + Fermat-65537 ECC", "auto-promote >94,906,265 coordinates to exact Uint32Array limbs"]
        },
        tails: {
          T0: ["contracting the lattice walk monotonically back to #@(0,0) zero datum.", "reducing all intermediate limbs cleanly to canonical unit rest."],
          T1: ["sealing an exact bijective isomorphism with zero bit drift.", "locking forward contraction and reverse replay into unit norm +1."],
          T2: ["holding opposite-sign Pell norms balanced across the null cone.", "poising conjugate generators in exact norm- ±1 reciprocity."],
          T3_HARD: ["halting unanchored expansion at the Tick-3 (135-deg) phase boundary.", "rejecting irreconcilable syndrome corruption with an exact fault proof."],
          T3_DRIFT: ["diverging along dual hyperbolic asymptotes while invariant norm parity endures.", "separating coset orbits cleanly while the Chiral16 root tag remains intact."]
        }
      },
      sci_fi: {
        vessels: {
          A: ["Inside a pressurized orbital habitat module", "the sealed command deck", "within the quieted life-support bay"],
          B: ["Across a shielded docking airlock", "the biometric scan bulkhead", "past the cleared containment lock"],
          C: ["Within a collapsing magnetic containment field", "the red-lined reactor corridor", "at the emergency blast bulkhead"],
          D: ["Across an unmapped deep-space transit lane", "the outer heliopause drift", "at the homeworld orbital beacon"]
        },
        cast: {
          solitary: ["a lone watch officer", "a solitary maintenance specialist"],
          transit_operator: ["a veteran helm navigator", "a deep-space shuttle pilot"],
          dyad: ["a tethered EVA specialist pair", "a pilot and android navigator duo"],
          rivals: ["an automated defense drone grid", "a pursuing syndicate boarding party"],
          crew: ["a coordinated bridge crew", "an outpost engineering team"]
        },
        terms: {
          flow: "incoming telemetry streams", guard: "a deflector interlock", checker: "an outer sensor array",
          load: "reactor plasma load", peak: "conduit flux approaches thermal overload",
          bypass: "an auxiliary shunt conduit", carrier: "the starship hull",
          idle: "A low-power beacon ping sweeps an empty orbital sector with zero hull strain and returns to standby cruise."
        },
        verbs: {
          anchor: ["lock magnetic clamps onto the orbital docking ring", "anchor navigation telemetry to the pulsar beacon"],
          retain: ["preserve encrypted flight logs inside the black-box core", "keep life-support reserves sealed for the long drift"],
          brace: ["stabilize deflector shields under rising plasma shear", "brace hull dampeners against micrometeoroid impact"],
          press: ["burn main thrusters hard along the escape vector", "drive sustained fusion output through the drive coils"],
          block: ["drop blast shutters across the breached corridor", "jam hostile lock-on scans at the outer perimeter"],
          clamp: ["seal tractor-beam containment around the drifting pod", "compress airlock fields before hull depressurization"],
          slip: ["run silent on cold thrusters beneath radar sweep", "thread a maintenance drone through the service crawlway"],
          bypass: ["reroute auxiliary power around the fused relay", "arc the shuttle wide around the debris blockade"],
          nudge: ["fire a precision RCS thruster pulse at apoapsis", "trip the manual airlock release lever"],
          pivot: ["bank the vessel onto an orthogonal orbital inclination", "divert plasma flow into the secondary cooling loop"],
          place: ["seat the nav data core squarely into the console", "secure the cryo canister inside the shielded hold"],
          uncover: ["unseal the emergency escape pod hatch", "bring dormant backup thrusters online from cold sleep"],
          yield: ["throttle main drive output down before coil quench", "feather shield harmonics to shed resonance"],
          vent: ["vent superheated plasma cleanly through the radiator fins", "purge excess baffle pressure into vacuum"],
          settle: ["bring attitude gyros back to zero-spin trim", "stabilize cabin pressure at nominal cruise idle"],
          align: ["synchronize warp phase coils into harmonic lock", "dock both hulls in zero-drift orbital station-keeping"],
          decouple: ["blow explosive umbilicals to jettison the damaged stage", "sever the tractor tether before reactor breach"],
          shield: ["extend an umbrella deflector bubble over the damaged transport", "interpose armored plating against solar flare radiation"]
        },
        tails: {
          T0: ["returning reactor conduits and cabin trim to nominal cruise idle.", "letting thruster vibration subside into quiet orbital station-keeping."],
          T1: ["locking both vessels into zero-drift harmonic docking resonance.", "sealing long-range comms and phase coils in unbroken synchrony."],
          T2: ["holding opposing vessels poised across a tense sensor lock standoff.", "keeping shields raised across an unresolved neutral-zone vigil."],
          T3_HARD: ["jettisoning the compromised module in an irreversible emergency burn.", "severing the umbilical permanently before containment collapse."],
          T3_DRIFT: ["coasting onto diverging deep-space trajectories while the beacon carrier signal rings on.", "drifting apart across light-years while the archived core log endures."]
        }
      },
      fantasy: {
        vessels: {
          A: ["Within a vaulted stone sanctum", "the lantern-lit inner hall", "inside the hushed hearth chamber"],
          B: ["Across a warded gatehouse threshold", "the rune-carved drawbridge arch", "beyond the sworn sanctuary gate"],
          C: ["Inside a closing siege perimeter", "the battered courtyard wall", "at the last narrow keep stair"],
          D: ["Across a windswept frontier march", "the ancient mountain ridgeway", "at the far valley haven"]
        },
        cast: {
          solitary: ["a lone oath-sworn warden", "a solitary lantern-bearer"],
          transit_operator: ["a seasoned river-barge steersman", "a frontier trailblazer"],
          dyad: ["a sworn shield-companion pair", "a mentor and apprentice duo"],
          rivals: ["an encroaching warband", "a rival claimant's vanguard"],
          crew: ["a fellowship of sworn companions", "a steadfast watch garrison"]
        },
        terms: {
          flow: "incoming arcane currents", guard: "a rune-warded threshold", checker: "an outer watch-warden",
          load: "mounting siege strain", peak: "pressure against the outer ward nears breach",
          bypass: "a hidden postern passage", carrier: "the travelling company",
          idle: "A gentle bell-note echoes across an untroubled cloister without waking the guard and fades into peace."
        },
        verbs: {
          anchor: ["plant the banner staff firm upon ancestral stone", "bind the sanctuary ward to the deep bedrock"],
          retain: ["guard the ancient chronicle unbroken in memory", "keep the heirloom ember alive beneath cloak"],
          brace: ["hold the shield-wall steady under battering assault", "stand fast against the rising tempest"],
          press: ["advance boldly up the contested causeway", "drive forward against fierce shadow resistance"],
          block: ["drop the iron portcullis before the charging host", "raise a warding circle to bar foul entry"],
          clamp: ["draw the encirclement tight around the pass", "close iron bars around the trapped quarry"],
          slip: ["move cloaked through mist beneath the watchtower gaze", "thread a secret stair behind the tapestry"],
          bypass: ["circle wide by hidden ranger paths around the blockade", "ford the side stream out of sight of the bridge guard"],
          nudge: ["turn the hidden keystone latch in the archway", "tip the balance with a single whispered watchword"],
          pivot: ["wheel the company onto a flanking ridge trail", "turn the parley away from open swordplay"],
          place: ["set the sworn sigil stone upon the sanctuary plinth", "entrust the sealed scroll into faithful hands"],
          uncover: ["unseal the forgotten cellar way beneath the keep", "draw forth dormant light from the tarnished blade"],
          yield: ["lower raised blades to avert needless ruin", "ease taut bowstrings back from the brink"],
          vent: ["channel wild storm-wrath safely into grounding stone", "let pent-up fury spend itself into open air"],
          settle: ["lay weary burdens down beside a quiet hearth", "still troubled waters back into mirror calm"],
          align: ["join estranged houses in a binding oath of accord", "attune twinway chimes into clear harmonic unison"],
          decouple: ["shatter the cursed fetter with a single clean stroke", "cast down the bridge span to bar pursuit forever"],
          shield: ["raise an aegis cloak over a wounded companion", "stand sentinel across the narrow bridgehead"]
        },
        tails: {
          T0: ["letting spent tumult subside into peaceful hearth stillness.", "returning hall and watchtower cleanly to quiet peace."],
          T1: ["uniting sworn companions in an enduring covenant of harmony.", "sealing realm and sanctuary in hard-won, lasting accord."],
          T2: ["leaving rival banners poised across a taut, watchful truce line.", "holding the pass in an unyielding, unfinished vigil."],
          T3_HARD: ["sundering the bridge in a final, irrevocable parting before the host closes in.", "striking a decisive sacrificial blow that parts their fates forever."],
          T3_DRIFT: ["wandering onto distant roads as turning seasons pass while the old song lingers.", "parting gently at the harbour quay while quiet remembrance endures."]
        }
      },
      modern_adventure: {
        vessels: {
          A: ["Inside a soundproofed safe-house briefing room", "the shuttered interior floor", "within the secured safehouse"],
          B: ["Across a guarded border checkpoint", "the floodlit inspection lane", "past the cleared security cordon"],
          C: ["Inside a shrinking extraction window", "the cordoned alley pocket", "at the rooftop stairwell exit"],
          D: ["Along an exposed coastal highway corridor", "the cross-country rail line", "at the harbour rendezvous pier"]
        },
        cast: {
          solitary: ["a lone field operative", "a seasoned courier"],
          transit_operator: ["a getaway driver at the wheel", "a night-train engineer"],
          dyad: ["a veteran handler and rookie partner", "a two-person extraction duo"],
          rivals: ["a pursuing syndicate hit squad", "a closing security detail"],
          crew: ["a coordinated extraction team", "a four-person heist crew"]
        },
        terms: {
          flow: "approaching convoy traffic", guard: "an outer perimeter check", checker: "a forward lookout",
          load: "closing pursuit heat", peak: "the main extraction corridor bottlenecks",
          bypass: "a service-alley detour", carrier: "the field vehicle",
          idle: "A routine radio check clears a quiet sector with zero tail activity and returns to standby watch."
        },
        verbs: {
          anchor: ["establish a clean staging foothold off the grid", "lock down a secure rendezvous perch"],
          retain: ["keep the encrypted ledger drive tucked out of sight", "hold onto the witness dossier through the sweep"],
          brace: ["hold the perimeter steady under rising pursuit heat", "absorb shock impact across the reinforced barricade"],
          press: ["push hard down the rainswept avenue against traffic", "advance floor by floor through stiff opposition"],
          block: ["deadbolt the steel fire door against the tail", "park a crosswise rig to block the pursuit lane"],
          clamp: ["box the target sedan inside a three-car pincer", "tighten the cordon around the terminal platform"],
          slip: ["ghost through the service kitchen under camera sweep", "duck down the subway stairwell behind the crowd"],
          bypass: ["cut through an unlit freight yard around the roadblock", "reroute across the old drawbridge ahead of sirens"],
          nudge: ["shim the electronic latch with a quick transponder tap", "feed a plausible cover story to tip the guard"],
          pivot: ["swing the van onto a parallel frontage road", "switch frequencies and divert to the backup pier"],
          place: ["secure the physical package inside the transit locker", "slide the evidence briefcase across to clean custody"],
          uncover: ["pry open the maintenance grate to an unguarded tunnel", "expose the syndicate double-agent's paper trail"],
          yield: ["ease off the throttle to blend back into traffic", "lower weapons to defuse a crossfire stalemate"],
          vent: ["dump decoy transponders to bleed off surveillance", "ditch compromised burner gear down the storm drain"],
          settle: ["let pursuit sirens fade as the team goes dark", "bring heart rates and engines down in a quiet garage"],
          align: ["sync wrist timers for a simultaneous cross-town handoff", "reunite both halves of the cipher key on schedule"],
          decouple: ["uncouple the trailing railcar to cut off boarders", "burn the cover identity in a permanent clean break"],
          shield: ["pull the key witness behind armored cover", "draw pursuit cars away from an injured partner"]
        },
        tails: {
          T0: ["letting the team fade cleanly back to safe-house baseline.", "returning the corridor to quiet routine with zero trace left behind."],
          T1: ["reuniting the crew on time with the handoff locked and verified.", "sealing the extraction cleanly with every ally accounted for."],
          T2: ["leaving rival crews locked in a tense cross-street tactical standoff.", "holding leverage steady across an unresolved midnight face-off."],
          T3_HARD: ["blowing the gangway in a permanent break before pursuers breach the pier.", "making an irreversible solo stand so the partner escapes clean."],
          T3_DRIFT: ["slipping onto separate outbound flights as shared cover fades into memory.", "parting quietly at the border station while one operative keeps the token."]
        }
      },
      music: {
        vessels: {
          A: ["Inside an acoustically treated live room", "the close-miked tracking booth", "within the damped studio room"],
          B: ["Across a master console insert bus", "the metered send-and-return lane", "downstream of the bus compressor"],
          C: ["Inside a dense chorus midrange pocket", "the tightly stacked 8-stem mix", "at the brickwall headroom ceiling"],
          D: ["Across an open stadium soundstage", "the wide stereo anthem arrangement", "at the final sustaining cadence"]
        },
        cast: {
          solitary: ["a lone lead guitar voice", "a featured solo melody line"],
          transit_operator: ["a walking bass pulse driving the groove", "a steady drum pocket anchoring tempo"],
          dyad: ["a twin-lead harmony pair", "a locked kick-and-bass foundation"],
          rivals: ["a syncopated counter-rhythm figure", "an answering call-and-response riff"],
          crew: ["an eight-bus studio ensemble", "a full multi-stem rhythm section"]
        },
        terms: {
          flow: "incoming transient energy", guard: "a consonance pocket filter", checker: "a lookahead crest monitor",
          load: "midrange harmonic density", peak: "the chorus wall approaches limiter saturation",
          bypass: "a clean parallel send", carrier: "the primary stem bus",
          idle: "A clean tuning reference rings across an open room with zero phase rub and decays naturally to silence."
        },
        verbs: {
          anchor: ["lock the root pedal firmly onto the downbeat", "seat the bass fundamental squarely in the pocket"],
          retain: ["let the open chord voicing ring across the barline", "preserve warm tube sustain beneath the melody"],
          brace: ["tighten palm-muted chugs against rising drum energy", "hold rhythmic poise through the pre-chorus climb"],
          press: ["drive sixteenth-note momentum toward the chorus lift", "push forward dynamics across the turnaround fill"],
          block: ["mute conflicting low-mid mud before the drop", "gate sympathetic rumble ahead of the downbeat"],
          clamp: ["compress transient peaks inside the bus pocket", "tame harsh upper fizz below the saturation ceiling"],
          slip: ["thread a ghost-note grace lick between backbeats", "weave a subtle counter-melody beneath the vocal"],
          bypass: ["route clean shimmer around the driven amp stage", "carve an EQ pocket around the lead formant"],
          nudge: ["lean a micro-timed pickup note ahead of the beat", "tip harmonic brightness with a bridge-pickup accent"],
          pivot: ["modulate smoothly onto the relative minor bridge", "shift groove feel into a half-time breakdown"],
          place: ["drop a bell-harmonic accent right on the turnaround", "land the cadence chord cleanly on beat one"],
          uncover: ["open the filter to reveal warm acoustic overtones", "strip back the wall to expose a bare fingerpicked motif"],
          yield: ["pull rhythm guitars back so the verse vocal breathes", "ease drive gain down into edge-of-breakup warmth"],
          vent: ["release built-up tension through an open crash swell", "bleed excess sub-bass rumble below the kick fundamental"],
          settle: ["let the outro chord decay into warm room air", "bring the arrangement down to a quiet acoustic hush"],
          align: ["lock twin guitars into pure just-intonation thirds", "unify drums, bass, and hook in tight phase consonance"],
          decouple: ["cut the backing stems for an unaccompanied solo break", "end on a sharp unison choke with zero tail bleed"],
          shield: ["cushion the lead melody inside a warm choir pad", "keep sub-bass headroom clear of midrange guitar wash"]
        },
        tails: {
          T0: ["letting the final chord ring out and fade cleanly to studio silence.", "returning the arrangement gently to tonic rest."],
          T1: ["locking all eight stems into a resonant, phase-aligned chorus hook.", "uniting rhythm and harmony in a soaring, consonant resolution."],
          T2: ["holding a suspended dominant pedal poised on the edge of resolution.", "leaving counter-melodies suspended in taut musical anticipation."],
          T3_HARD: ["cutting every stem on a razor-sharp unison stop before overload.", "executing a decisive hard mute at the peak of the crescendo."],
          T3_DRIFT: ["fading layered overdubs away one by one while the root drone lingers.", "drifting into a sparse outro figure as distant room sustain endures."]
        }
      },
      layout: {
        vessels: {
          A: ["Inside a focused primary cockpit card", "the top-fold Zone 1 viewport", "within the pinned control surface"],
          B: ["Across a progressive disclosure tab bar", "the keyed socket routing seam", "past the validated input header"],
          C: ["Inside a narrow 390px mobile column", "the high-density toolbar cluster", "at the single-row flex wrap boundary"],
          D: ["Across a wide multi-pane desktop canvas", "the responsive three-zone studio grid", "at the bottom telemetry footer"]
        },
        cast: {
          solitary: ["a primary action control", "a single focused transport trigger"],
          transit_operator: ["a reversible undo-state lens", "a keyboard shortcut router"],
          dyad: ["a paired dial-and-readout slot", "a coupled input-and-preview pane"],
          rivals: ["a competing modal popover layer", "an overflowing secondary badge strip"],
          crew: ["a coordinated multi-slot cartridge rack", "a three-zone PG1 studio layout"]
        },
        terms: {
          flow: "incoming user interaction events", guard: "a responsive viewport budget", checker: "a DOM pin-map auditor",
          load: "above-the-fold control density", peak: "the mobile header approaches single-row wrap capacity",
          bypass: "a collapsible Zone 3 drawer", carrier: "the active studio view",
          idle: "A clean focus layout mounts within a 390px viewport with zero horizontal overflow and rests at default state."
        },
        verbs: {
          anchor: ["pin core everyday transport controls in Zone 1", "lock primary status badges onto a single top row"],
          retain: ["preserve user dial state across tab switches", "keep active Chiral16 rig hashes synchronized in place"],
          brace: ["constrain container widths against 390px mobile wrap", "hold tap targets above accessible touch dimensions"],
          press: ["promote high-value workflow actions above the fold", "stream live visual feedback straight to the scope"],
          block: ["prevent unbound buttons or duplicate DOM IDs", "guard against native tooltip collisions on doc grips"],
          clamp: ["cap Zone 1 cockpit density below visual clutter", "fold long hex patch strings inside recessed drawers"],
          slip: ["tuck secondary labels behind responsive hide-xs spans", "route power-user shortcuts through a compact chord overlay"],
          bypass: ["offload advanced patch wires into collapsible Zone 3 drawers", "defer deep diagnostics to an on-demand inspector modal"],
          nudge: ["shift subtle focus rings onto the active editable input", "highlight selected controls with a crisp amber pin badge"],
          pivot: ["reflow multi-column cards cleanly into a vertical mobile stack", "switch seamlessly between Obsidian and Paper contrast themes"],
          place: ["mount declarative uiSpec controls into their keyed socket", "seat semantic go and reset actions in clear visual hierarchy"],
          uncover: ["expand the spring pull-tab to reveal live brick equations", "open the signal-wiring map to inspect upstream state owners"],
          yield: ["collapse inactive drawers so the main canvas breathes", "mute low-priority chrome during focused editing"],
          vent: ["clear transient toast alerts without shifting page layout", "move verbose telemetry logs into an exportable footer"],
          settle: ["restore scroll and focus smoothly to clean baseline posture", "settle all animated spring panels back to zero rest"],
          align: ["synchronize DOM patches deterministically with store state", "align every pin badge, shortcut, and ARIA label in lockstep"],
          decouple: ["unmount global listeners cleanly during deck cartridge swaps", "isolate pure view markup from controller event wiring"],
          shield: ["keep primary user inputs safe from accidental reset clicks", "preserve WCAG-AA contrast across every interactive surface"]
        },
        tails: {
          T0: ["returning the interface cleanly to an uncluttered baseline cockpit.", "settling every panel and drawer back into calm visual balance."],
          T1: ["uniting mobile responsiveness and power-user depth in one coherent layout.", "locking controls, state lens, and live preview into seamless harmony."],
          T2: ["holding split comparison panes poised side by side for inspection.", "keeping modal focus latched cleanly until the user confirms."],
          T3_HARD: ["tearing down the outgoing cartridge cleanly to mount a fresh studio view.", "closing overflowing panels immediately to protect viewport clarity."],
          T3_DRIFT: ["gradually tucking advanced drawers away while the core transport stays pinned.", "fading transient notifications out while persistent rig state remains intact."]
        }
      }
    };

    function normalizeProseProfileId(profileId) {
      var raw = String(profileId || "").toLowerCase().trim();
      if (!raw || raw === "bare" || raw === "rosetta" || raw === "riddle") return "bare";
      if (raw === "riddle_vx1" || raw === "vx1" || raw === "natural_riddle") return "riddle_vx1";
      if (raw === "physics_ece") return "ece";
      if (raw === "chemistry") return "chem";
      if (raw === "general_narrative") return "simple";
      return PROSE_PROFILES[raw] ? raw : "bare";
    }

    function pickProfVerb(prof, verbName, seed16, slotIdx) {
      var list = prof.verbs[verbName] || MOTION_PHRASE_BANK[verbName];
      if (!list || !list.length) return String(verbName || "pivot");
      return list[((seed16 >>> 0) + Math.abs(Math.trunc(slotIdx || 0))) % list.length];
    }

    function composeProfiledProse(profileId, ctx, optSeedU32) {
      var prof = PROSE_PROFILES[profileId];
      if (!prof) return "";
      var vTuple = prof.vessels[ctx.vessel] || prof.vessels.A;
      var vLead = vTuple[0];
      var vMid = vTuple[1].toLowerCase();
      var vClose = vTuple[2];
      var tm = prof.terms;
      var rawSeed = ctx.seed16 >>> 0;
      var seed16 = optSeedU32 !== undefined
        ? ((prngOps && typeof prngOps.mixU32 === "function")
            ? prngOps.mixU32(((rawSeed ^ (optSeedU32 >>> 0)) + 2654435769) >>> 0)
            : (((rawSeed ^ (optSeedU32 >>> 0)) + 2654435769) >>> 0))
        : rawSeed;
      var rotShift = optSeedU32 !== undefined ? ((seed16 >>> 5) & 7) : 0;

      if (ctx.tier === 0) {
        return ctx.rawText
          ? tm.idle
          : ("No active input vector is loaded; " + vMid + " rests at zero-preload equilibrium.");
      }

      var mVerbs = ctx.motionVerbs || [];
      if (ctx.tier === 1) {
        var mv0 = mVerbs[0] || "pivot";
        var mv1 = (mVerbs[1] && mVerbs[1] !== mv0) ? mVerbs[1] : "";
        if (ctx.isQuestion) {
          return vLead + ", a targeted check asks whether " + tm.carrier + " can " +
            pickProfVerb(prof, mv0, seed16, rotShift) +
            (mv1 ? (" and " + pickProfVerb(prof, mv1, seed16, rotShift + 1)) : "") +
            " before committing state " + vClose + ".";
        }
        if (mv1) {
          return vLead + ", " + tm.carrier + " moves to " + pickProfVerb(prof, mv0, seed16, rotShift) +
            " before acting to " + pickProfVerb(prof, mv1, seed16, rotShift + 1) +
            ", clearing " + vMid + " without lockup.";
        }
        return vLead + ", " + tm.checker + " acts to " + pickProfVerb(prof, mv0, seed16, rotShift) +
          " before returning cleanly to baseline " + vClose + ".";
      }

      var tailArr = prof.tails[ctx.tailBankKey] || prof.tails.T0;
      var tailTxt = tailArr[(seed16 + rotShift) % tailArr.length];

      if (ctx.useThreeActArc) {
        var cArr = prof.cast[ctx.castKey] || prof.cast.solitary;
        var castSubj = cArr[((seed16 >>> 2) + rotShift) % cArr.length];
        var pA1 = pickProfVerb(prof, ctx.vAct1 || "anchor", seed16, rotShift);
        var pA1b = ctx.vAct1b ? pickProfVerb(prof, ctx.vAct1b, seed16, rotShift + 1) : "";
        var pA2 = pickProfVerb(prof, ctx.vAct2 || "pivot", seed16 + 1, rotShift + 1);
        var pA3 = pickProfVerb(prof, ctx.vAct3 || "settle", seed16 + 2, rotShift);
        var leadVerbs4 = ["works to ", "moves steadily to ", "steps forward to ", "commits early effort to "];
        var leadVerbPick = optSeedU32 !== undefined ? leadVerbs4[(seed16 >>> 4) & 3] : "works to ";

        var b1 = ctx.earlyLossRevengeArc
          ? (vLead + ", an acute opening disruption fractures " + castSubj + ", prompting a determined recovery effort to " + pA1 + ".")
          : (vLead + ", " + castSubj + " " + leadVerbPick + pA1 + (pA1b ? (" while acting to " + pA1b) : (" as " + tm.flow + " engage")) + ".");

        var b2;
        if (ctx.circuit === "P6") {
          b2 = "Midway across " + vMid + ", rising " + tm.load + " triggers an inward squeeze and forces " + tm.carrier + " to " + pA2 + ".";
        } else if (ctx.circuit === "P1") {
          b2 = "Rather than contesting " + tm.guard + " head-on across " + vMid + ", " + tm.bypass + " opens laterally to " + pA2 + ".";
        } else if (ctx.circuit === "P5" && ctx.t3Mode === "drift") {
          b2 = "Across " + vMid + ", sustained operating cycles stretch shared coupling and nudge " + tm.carrier + " to " + pA2 + " without abrupt clash.";
        } else if (ctx.circuit === "P3" || ctx.hasContrast) {
          b2 = "Across " + vMid + ", " + tm.guard + " separates raw impulse from verified control while " + tm.checker + " steps in to " + pA2 + ".";
        } else {
          b2 = "As " + tm.load + " climbs across " + vMid + ", " + tm.checker + " intervenes to " + pA2 + " before " + tm.peak + ".";
        }

        var b3 = "In the closing phase " + vClose + ", final control acts to " + pA3 + ", " + tailTxt;
        return dedupeSentences(b1 + " " + b2 + " " + b3);
      }

      var usedC = Object.create(null);
      var vf1 = pickDistinctVerb([mVerbs[0]], ["brace", "anchor"], usedC);
      var vf2 = pickDistinctVerb([mVerbs[1]], [ctx.terminal === "T0" ? "vent" : (ctx.terminal === "T3" ? "decouple" : "pivot"), "nudge"], usedC);
      var vf3 = pickDistinctVerb([mVerbs[2]], [ctx.terminal === "T0" ? "settle" : (ctx.terminal === "T2" ? "clamp" : "align"), "retain"], usedC);
      var pf1 = pickProfVerb(prof, vf1, seed16, 0);
      var pf2 = pickProfVerb(prof, vf2, seed16 + 1, 1);
      var pf3 = pickProfVerb(prof, vf3, seed16 + 2, 0);

      var compactOut;
      if (ctx.isQuestion) {
        compactOut = vLead + ", a structured diagnostic tests whether " + tm.flow + " can " + pf1 +
          " via " + tm.checker + " and " + pf2 + " before committing state across " + vMid + ".";
      } else if (ctx.circuit === "P2" && (ctx.hasIfWhen || ctx.hasBefore)) {
        compactOut = vLead + ", " + tm.guard + " holds " + tm.flow + " until " + tm.checker + " acts to " + pf1 +
          ". Once " + tm.peak + ", " + tm.bypass + " triggers to " + pf2 + ", " + tailTxt;
      } else if (ctx.circuit === "P1") {
        compactOut = vLead + ", " + tm.guard + " absorbs direct load while " + tm.bypass + " moves obliquely to " + pf1 +
          ". Clearing " + vMid + " to " + pf2 + ", " + tm.carrier + " completes the pass, " + tailTxt;
      } else if (ctx.circuit === "P6") {
        compactOut = vLead + ", escalating " + tm.load + " drives an inward squeeze as " + tm.carrier + " moves to " + pf1 +
          ". With headroom exhausted across " + vMid + ", a decisive stroke triggers to " + pf2 + ", " + tailTxt;
      } else if (ctx.circuit === "P5") {
        compactOut = vLead + ", sustained coupling strains across " + vMid + " as " + tm.load + " reaches its horizon. Acting cleanly to " +
          pf2 + " without frontal collision, " + tm.carrier + " releases the hold, " + tailTxt;
      } else if (ctx.circuit === "P3" && ctx.hasContrast) {
        compactOut = vLead + ", " + tm.guard + " blocks raw attempts to " + pf1 + " ahead of clearance across " + vMid +
          ". Once " + tm.checker + " steps in to " + pf2 + ", " + tailTxt;
      } else if (ctx.circuit === "P4") {
        compactOut = vLead + ", parallel streams engage across " + vMid + " as " + tm.carrier + " moves to " + pf1 +
          ". While " + tm.checker + " counter-steers to " + pf2 + ", coupled tracks act to " + pf3 + ", " + tailTxt;
      } else {
        compactOut = vLead + ", " + tm.carrier + " first acts to " + pf1 + " while " + tm.load + " stays bounded. Advancing across " +
          vMid + " to " + pf2 + " and " + pf3 + ", " + tailTxt;
      }
      return dedupeSentences(compactOut);
    }

    var bareProseBrick = {
      id: "dqf.bare_prose",
      doc: {
        summary: "Zero-echo Bare (-7,5)% kinematic narrative & 10-profile conjugate *(2,-1)\\ Domain/Genre prose synthesizer.",
        in: "15-opcode kinematic token stream (or raw passage)",
        out: "zero-echo Vessel A..D narrative prose & re-skinned domain/genre sentences",
        guards: ["Guarantee zero source-stem lexical echo in Bare (-7,5)% mode while preserving exact 15-opcode + T0..T3 kinematic circuit topology."]
      },
      CIRCUITS: CIRCUITS,
      VESSELS: VESSELS,
      TERMINALS: TERMINALS,
      MOTION_VERBS: MOTION_VERBS,
      PROSE_PROFILE_META: PROSE_PROFILE_META,
      normalizeProseProfileId: normalizeProseProfileId,
      verbNamesForCodes: verbNamesForCodes,
      evalS20Fir8: evalS20Fir8,
      hasCrossSentenceFourgramEcho: hasCrossSentenceFourgramEcho,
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
        if (hasCrossSentenceFourgramEcho(syn.prose)) return false;

        // 4. Regression A: Cooperative handshake / gateway spec routes to T0 or T1
        var coop = synthesizeFromRosetta({
          rawText: "Validate incoming payloads at the threshold gate before committing records; once both peer nodes verify state, align and sync the shared ledger.",
          wordCount: 22,
          nouns: [{ src: "gate", sym: "|", role: "barrier_interface" }],
          verbs: [{ src: "validate", sym: "?", role: "damper_check" }, { src: "align", sym: "=", role: "mesh_align" }]
        });
        if (coop.terminal !== "T1" && coop.terminal !== "T0") return false;
        if (hasCrossSentenceFourgramEcho(coop.prose)) return false;

        // 5. Regression B: Escalating accidental-clamp / fatal-parting 2-paragraph arc -> P6/P5 + T3-Hard & zero 4-gram echo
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
        if (hasCrossSentenceFourgramEcho(tragicArc.prose)) return false;

        // 6. Regression C: Perilous transit journey arriving home safely -> T0 or T1, zero "pursuit", zero 4-gram echo
        var transitSafe = synthesizeFromRosetta({
          rawText: "Guided by a watchful conductor aboard a midnight train, an uncertain traveler heads north along steep mountain tracks. Midway across cracked lake ice, a lost ticket and a snapped brake pin threaten the schedule.\n\nSteering across the ice before midnight, the train delivers a small gift and returns the traveler safely home, where he wakes to hear the silver bell ring and believes.",
          wordCount: 64,
          nouns: [{ src: "train", sym: ">", role: "drive_gradient" }, { src: "ice", sym: "~", role: "shear_spectrum" }],
          verbs: [{ src: "steering", sym: "+", role: "torque_steer" }, { src: "returns", sym: "=", role: "mesh_return" }]
        });
        if (transitSafe.terminal !== "T0" && transitSafe.terminal !== "T1") return false;
        if (/\b(?:pursuit|pursuers|encirclement|rupture)\b/i.test(transitSafe.prose)) return false;
        if (hasCrossSentenceFourgramEcho(transitSafe.prose)) return false;

        // 7. Regression D: Early-loss revenge / rescue multi-paragraph plot (modeled on The Crow geometry) -> zero Vessel-B gate false-positive & zero 4-gram echo
        var earlyLossPlot = synthesizeFromRosetta({
          rawText: "In a crime-ravaged city, a young woman is mortally wounded while her musician fiance is shot and thrown to his death from their loft apartment window, and she soon dies at the hospital.\n\nOne year later, the slain partner revives and hunts down the gang members one by one across the city while healing a friend's pain. When the crime warlord abducts a young ally inside a church to seize his power, the returning fighter confronts and defeats the warlord on the rooftop before returning peacefully to his resting place beside his lost partner.",
          wordCount: 95,
          nouns: [{ src: "city", sym: "_", role: "datum_base" }],
          verbs: [{ src: "hunts", sym: "%", role: "lever_hunt" }, { src: "returning", sym: "=", role: "mesh_return" }]
        });
        if (earlyLossPlot.vessel === "B" || hasCrossSentenceFourgramEcho(earlyLossPlot.prose)) return false;

        // 8. Regression E: Solo protagonist with multiple supporting/antagonist group nouns -> solitary cast (NEVER "multi-voice assembly")
        var soloVsCrowd = synthesizeFromRosetta({
          rawText: "A lone detective infiltrates an abandoned warehouse where gang members and corrupt company workers guard stolen crates. Moving floor by floor, he disables the alarms, confronts the syndicate leader, and secures the evidence before dawn.",
          wordCount: 36,
          nouns: [{ src: "warehouse", sym: "|", role: "barrier_interface" }],
          verbs: [{ src: "confronts", sym: "%", role: "lever_press" }]
        });
        if (/\b(?:multi-voice|working crew|peer agencies|interconnected group)\b/i.test(soloVsCrowd.prose)) return false;
        if (hasCrossSentenceFourgramEcho(soloVsCrowd.prose)) return false;

        // 9. Regression F: Plural dyad / rival cast agreement across rotor slots & non-vault diner pocket
        for (var ds = 0; ds < 8; ds++) {
          var dyadDiner = synthesizeFromRosetta({
            rawText: "Two partners share a booth inside a crowded diner while trying to keep a volatile standoff calm. Midway through the confrontation, rising tension and a ticking clock force a methodical push against armed rivals. At the final threshold, mutual restraint uses a spoken warning to align a peaceful exit.",
            wordCount: 49,
            chiral16: ds,
            nouns: [
              { src: "partners", sym: "@", role: "group_anchor" },
              { src: "diner", sym: "_", role: "enclosure_room" },
              { src: "warning", sym: "/", role: "speech_wedge" }
            ],
            verbs: [
              { src: "share", sym: "=", role: "mesh_align" },
              { src: "push", sym: "+", role: "torque_climb" },
              { src: "align", sym: "=", role: "mesh_align" }
            ]
          });
          if (dyadDiner.vessel === "A" || hasCrossSentenceFourgramEcho(dyadDiner.prose)) return false;
          if (/(?:two paired lives|vulnerable companion)[^.,;]*\b(?:works|moves|seeks|sets)\b/i.test(dyadDiner.prose)) return false;
        }

        // 10. Regression G: Wide-canvas open-terrain journey -> Vessel D with zero sealed-vault / containment bleed
        var openArc = synthesizeFromRosetta({
          rawText: "Across wide country roads and coastal waters, a lone caretaker keeps a promised token safe while weaving through years of converging streams. During a jungle ambush, sudden enemy pressure forces an urgent move to pull wounded allies clear as hostile pursuers close in. Years later, quiet devotion preserves that core custody across the homeward floor.",
          wordCount: 55,
          nouns: [
            { src: "country", sym: "_", role: "terrain_span" },
            { src: "waters", sym: "_", role: "terrain_span" },
            { src: "caretaker", sym: "@", role: "agent_anchor" }
          ],
          verbs: [
            { src: "keeps", sym: "?", role: "damper_hold" },
            { src: "weaving", sym: "%", role: "lever_slip" },
            { src: "preserves", sym: "?", role: "damper_hold" }
          ]
        });
        if (openArc.vessel !== "D" || hasCrossSentenceFourgramEcho(openArc.prose)) return false;
        if (/\b(?:sealed enclosure|self-contained vault|self-contained chamber|containment tightens|surrounding walls|slam shut)\b/i.test(openArc.prose)) return false;

        // 11. Regression H: Conjugate * (2,-1)\ Domain & Genre Prose Re-Skinner across all 11 profiles (0 fourgram echoes)
        var profIds = ["simple", "mech", "ece", "cs", "chem", "nt", "sci_fi", "fantasy", "modern_adventure", "music", "layout"];
        var seenProse = Object.create(null);
        seenProse[coop.prose] = 1;
        for (var pi = 0; pi < profIds.length; pi++) {
          var pid = profIds[pi];
          var pCompact = coop.formatInProfile(pid);
          var pArc = openArc.formatInProfile(pid);
          if (!pCompact || pCompact.length < 40 || seenProse[pCompact]) return false;
          if (hasCrossSentenceFourgramEcho(pCompact) || hasCrossSentenceFourgramEcho(pArc)) return false;
          if (/\b(?:Damaged|Floodlit|backupusters|boldy)\b/.test(pCompact) || /\b(?:Damaged|Floodlit|backupusters|boldy)\b/.test(pArc)) return false;
          if (/mexican standoff/i.test(pCompact) || /mexican standoff/i.test(pArc)) return false;
          seenProse[pCompact] = 1;
        }
        if (/mexican standoff/i.test(PROSE_PROFILES.modern_adventure.tails.T2[0])) return false;

        // 12. Regression I: Indoor custodial deadline + backstory participle + speech_wedge/animate non-props -> Vessel A, zero outdoor/prop/heist leaks
        for (var cs = 0; cs < 4; cs++) {
          var custArc = synthesizeFromRosetta({
            rawText: "On a prison cellblock before a midnight deadline, the head officer and his guards watch over an inmate convicted of killing two young sisters while offering a gentle gesture of mercy. When the inmate revives a pet mouse as the clock nears the scheduled hour, mounting pressure tests the wardens as they try to preserve calm inside the room. At the final threshold, prompting from the order forces the custodians to carry out the sentence and sever the bond.",
            wordCount: 79,
            chiral16: cs,
            nouns: [
              { src: "cellblock", sym: "_", role: "enclosure_room", subRole: 1 },
              { src: "guards", sym: "@", role: "group_anchor", subRole: 5 },
              { src: "pet mouse", sym: "@", role: "fixture_prop", subRole: 3 },
              { src: "prompting", sym: "/", role: "speech_wedge", subRole: 1 }
            ],
            verbs: [
              { src: "watch over", sym: "?", role: "damper_shield" },
              { src: "offering", sym: "%", role: "lever_place" },
              { src: "revives", sym: "%", role: "lever_open" },
              { src: "preserve", sym: "?", role: "damper_hold" },
              { src: "sever", sym: "-", role: "diverge_cut" }
            ]
          });
          if (custArc.vessel !== "A" || hasCrossSentenceFourgramEcho(custArc.prose)) return false;
          if (/\b(?:vault|deck|route|weather|grade|traction|mechanical advantage|vulnerable joint|tangible token|key physical piece|wreckage|outer horizon|shifting ground|steer sharply|two paired lives)\b/i.test(custArc.prose)) return false;
          var custBeat1 = String(custArc.prose.split(".")[0] || "");
          if (/(?:works?|moves?|seeks?|sets? out) to (?:sever|break|cut loose|end the contested entanglement)/i.test(custBeat1)) return false;
        }

        // 13. Regression J: Somatic body parts / wildlife excluded + per-act prop isolation (Act-1 lantern does not leak into Act-3 interpersonal gesture)
        for (var ps = 0; ps < 4; ps++) {
          var perActArc = synthesizeFromRosetta({
            rawText: "Inside a quiet prison ward, a weary guard lights a brass lantern to steady his nerve. Rising onto his feet and gritting his teeth as a wild wolf howls outside, he uses calm restraint to keep the room peaceful. At dawn, the custodian offers forgiveness across the threshold to settle the vigil.",
            wordCount: 53,
            chiral16: ps,
            nouns: [
              { src: "ward", sym: "_", role: "enclosure_room", subRole: 1 },
              { src: "brass lantern", sym: "@", role: "fixture_prop", subRole: 3 },
              { src: "feet", sym: "@", role: "fixture_prop", subRole: 3 },
              { src: "teeth", sym: "@", role: "rotor_anchor", subRole: 2 },
              { src: "wolf", sym: "@", role: "fixture_prop", subRole: 3 }
            ],
            verbs: [
              { src: "lights", sym: "%", role: "lever_open" },
              { src: "uses", sym: "%", role: "lever_nudge" },
              { src: "offers", sym: "%", role: "lever_place" }
            ]
          });
          if (hasCrossSentenceFourgramEcho(perActArc.prose)) return false;
          var perActSents = perActArc.prose.split(/\.\s+/);
          var perActMidEnd = perActSents.slice(1).join(". ");
          if (/\b(?:mechanical advantage|vulnerable joint|tangible token|key physical piece|precise contact point|designated resting slot)\b/i.test(perActMidEnd)) return false;
        }

        // 14. Regression K: VX1 Conjugated Let-Ring Natural Riddle Composer (anti-clone across Rival vs Odyssey + zero bench-jargon rubs)
        var vxRival = composeVxBareProse(VX_PROSE_BANKS, getVxOps(), {
          vessel: "C",
          terminal: "T2",
          motionCodes: [17, 2, 3],
          topoMask: 28,
          castFlag: 3,
          isIndoor: false,
          pursuitHits: 1,
          regA: 15,
          regB: 8,
          tag16: 12001
        });
        var vxOdyssey = composeVxBareProse(VX_PROSE_BANKS, getVxOps(), {
          vessel: "D",
          terminal: "T1",
          motionCodes: [3, 15, 18],
          topoMask: 34,
          castFlag: 1,
          isIndoor: false,
          pursuitHits: 0,
          regA: 38,
          regB: -25,
          tag16: 24002
        });
        if (!vxRival.prose || !vxOdyssey.prose || vxRival.prose === vxOdyssey.prose) return false;
        if (/\b(?:dragnet|pursuit|pursuers|chase|chasers|fugitive|fugitives|hunted)\b/i.test(vxOdyssey.prose)) return false;
        var vxSoloOpenT2 = composeVxBareProse(VX_PROSE_BANKS, getVxOps(), {
          vessel: "D",
          terminal: "T2",
          motionCodes: [2, 4, 17],
          topoMask: 13,
          castFlag: 0,
          isIndoor: false,
          pursuitHits: 0,
          regA: 17,
          regB: 4,
          tag16: 31003
        });
        if (/\b(?:defenders hold|survivors abandon|compromised shelter|guarded doors|dragnet|pursuit|pursuers|chase|fugitive)\b/i.test(vxSoloOpenT2.prose)) return false;
        if (/\b(?:interacting vectors|lockup ceiling|sets out to|while working to|wanted|feared|wedge|manifold|relief|click|hiss)\b/i.test(vxRival.prose + " " + vxOdyssey.prose)) return false;
        if (hasCrossSentenceFourgramEcho(vxRival.prose) || hasCrossSentenceFourgramEcho(vxOdyssey.prose)) return false;

        // 15. Regression L: VX1 Question/Tier-1 speech acts & @dqf/prng-weyl seed divergence across riddle_vx1 + genre profiles
        var qRes = synthesizeFromRosetta({
          rawText: "Can a lone operator bypass the blocked front door and vent pressure before midnight?",
          wordCount: 14,
          nouns: [{ src: "operator", sym: "@", role: "agent_anchor" }, { src: "door", sym: "|", role: "barrier_interface" }],
          verbs: [{ src: "bypass", sym: "%", role: "lever_bypass" }, { src: "vent", sym: "?", role: "damper_vent" }]
        });
        var qVx = qRes.formatInProfile("riddle_vx1");
        if (qVx.indexOf("?") === -1) return false;
        var seenVxTakes = Object.create(null);
        var seenSciTakes = Object.create(null);
        var uniqVx = 0, uniqSci = 0;
        var rollS = 2654435769;
        for (var rt = 0; rt < 6; rt++) {
          rollS = (rollS + 2654435769) >>> 0;
          var tkV = openArc.formatInProfile("riddle_vx1", { seedU32: rollS });
          var tkS = openArc.formatInProfile("sci_fi", { seedU32: rollS });
          if (!seenVxTakes[tkV]) { seenVxTakes[tkV] = 1; uniqVx++; }
          if (!seenSciTakes[tkS]) { seenSciTakes[tkS] = 1; uniqSci++; }
        }
        if (uniqVx < 2 || uniqSci < 2) return false;

        // 16. Regression M: Whole-bank VX1 hygiene + Solo-to-Allies Decoy-Escape Peaceful Resolution (Short Circuit geometry)
        var vxBannedRx = /\b(?:wanted|feared|wedge|wedged|manifold|relief|click|clicked|hiss|hissed|wait|interacting vectors|lockup ceiling|sets out to|while working to)\b/i;
        var vxPursuitWordRx = /\b(?:dragnet|pursuit|pursuers|chase|chasers|fugitive|fugitives|hunted|runaway)\b/i;
        var opVessels = Object.keys(VX_PROSE_BANKS.OPENERS);
        for (var ovi = 0; ovi < opVessels.length; ovi++) {
          var opArr = VX_PROSE_BANKS.OPENERS[opVessels[ovi]];
          for (var oai = 0; oai < opArr.length; oai++) {
            if (vxBannedRx.test(opArr[oai].lead)) return false;
            if (vxPursuitWordRx.test(opArr[oai].lead) && !opArr[oai].requiresPursuit) return false;
          }
        }
        var vKeys = Object.keys(VX_PROSE_BANKS.VERB_BANKS);
        for (var vki = 0; vki < vKeys.length; vki++) {
          var vArr = VX_PROSE_BANKS.VERB_BANKS[vKeys[vki]];
          for (var vai = 0; vai < vArr.length; vai++) {
            if (!vArr[vai].verbRoot || vxBannedRx.test(vArr[vai].text) || vxBannedRx.test(vArr[vai].plText)) return false;
            if (/\bDragnet\b/.test(vArr[vai].text)) return false;
            if ((vxPursuitWordRx.test(vArr[vai].text) || vxPursuitWordRx.test(vArr[vai].plText)) && !vArr[vai].requiresPursuit) return false;
          }
        }
        var tKeys = Object.keys(VX_PROSE_BANKS.TERMINAL_TAILS);
        for (var tki = 0; tki < tKeys.length; tki++) {
          var tArr = VX_PROSE_BANKS.TERMINAL_TAILS[tKeys[tki]];
          for (var tai = 0; tai < tArr.length; tai++) {
            if (!tArr[tai].verbRoot || vxBannedRx.test(tArr[tai].clause)) return false;
            if (vxPursuitWordRx.test(tArr[tai].clause) && !tArr[tai].requiresPursuit) return false;
          }
        }
        for (var hi = 0; hi < VX_PROSE_BANKS.ACT2_HINGES.length; hi++) {
          if (vxBannedRx.test(VX_PROSE_BANKS.ACT2_HINGES[hi].lead)) return false;
          if (vxPursuitWordRx.test(VX_PROSE_BANKS.ACT2_HINGES[hi].lead) && !VX_PROSE_BANKS.ACT2_HINGES[hi].requiresPursuit) return false;
        }

        var runawayAllyPlot = synthesizeFromRosetta(
          "After a lightning bolt sparks unexpected life inside Lab 5, prototype robot Number 5 rolls away across open countryside while Nova Robotics patrols give chase. " +
          "Taken in by Stephanie and Newton, he teams up with his newfound friends to fake out the military convoy using a decoy switch and escape the blockade. " +
          "Cleared of pursuit at last, the trio drive off together to start over peacefully in the Montana countryside."
        );
        if (runawayAllyPlot.terminal !== "T1" && runawayAllyPlot.terminal !== "T0") return false;
        if (/\b(?:Stephanie|Newton|Montana|Nova|Number)\b/i.test(runawayAllyPlot.vxProse)) return false;
        var raSents = runawayAllyPlot.vxProse.split(/\.\s+/);
        if (raSents.length < 3) return false;
        if (!/\b(?:newfound allies|trusted company|new companions|newly joined allies)\b/i.test(raSents[1])) return false;
        if (/\bdigs in\b[\s\S]*\bdig in\b/i.test(runawayAllyPlot.vxProse)) return false;
        if (hasCrossSentenceFourgramEcho(runawayAllyPlot.vxProse)) return false;

        return syn.tier === 2 && syn.prose.length > 40;
      }
    };

    bareProseBrick.ops = {
      CIRCUITS: CIRCUITS,
      VESSELS: VESSELS,
      TERMINALS: TERMINALS,
      MOTION_VERBS: MOTION_VERBS,
      PROSE_PROFILE_META: PROSE_PROFILE_META,
      VX_PROSE_BANKS: VX_PROSE_BANKS,
      normalizeProseProfileId: normalizeProseProfileId,
      verbNamesForCodes: verbNamesForCodes,
      evalS20Fir8: evalS20Fir8,
      hasCrossSentenceFourgramEcho: hasCrossSentenceFourgramEcho,
      encode: encodeTopologySpec,
      decode: decodeTopologyPair,
      scrubBannedProse: scrubBannedProse,
      collectExclusionFence: collectExclusionFence,
      composeVxBareProse: composeVxBareProse,
      synthesizeFromRosetta: synthesizeFromRosetta
    };

    DQF.defineBrick({
      id: "dqf.bare_prose",
      requires: ["z2.p0_quadrature", "dqf.prng_weyl", "dqf.s20_damper"],
      optional: ["zint.uleb128", "dqf.kinematic_lexicon", "dqf.wire_ecc", "dqf.variation_gravity"],
      legacyAlias: "bareProse",
      doc: bareProseBrick.doc,
      datum: function () { return [0, 0]; },
      create: function (ports) {
        z2Ops = ports["z2.p0_quadrature"].ops;
        prngOps = ports["dqf.prng_weyl"].ops;
        pllOps = ports["dqf.s20_damper"].ops;
        optPortResolver = ports.optional;
        return bareProseBrick;
      }
    }, install_bare_prose);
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
