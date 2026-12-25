/* ============================================================================
 * @dqf/kinematic-lexicon (src/kinematic_lexicon.js) — Brick 4A
 * 29-Bit Packed Integer Kinematic Classifier, 1,800+ Stem Dictionary,
 * Phrasal-Verb Lookahead, Prefix/Compound Peeler, 3-Token Homograph Stencil,
 * 68-Slot Reverse-Translation Sub-Role Glosses & Chiral16 External JSON Loader.
 * Zero-Closure Factory (Worker-safe). Works in both 53-bit and ZInt builds.
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
(function initDqfKinematicLexiconModule(root) {
  "use strict";

  function install_kinematic_lexicon(DQF) {
    function cleanZero(x) { return x === 0 ? 0 : x; }

    // 29-Bit Positive Int32 Descriptor Layout:
    // bits  0..2  (3b): tap       (0:SkinNoun, 1:Conn, 2:Mod, 3:Verb, 4:DualNV, 5:Phatic)
    // bits  3..6  (4b): nounOp    (0..10: _ # @ / ^ ~ > ! | $)
    // bits  7..10 (4b): verbOp    (0 or 11..15: = + % ? -)
    // bits 11..15 (5b): motionId  (0..18: @dqf/bare-prose motion verbs)
    // bits 16..18 (3b): subRole   (0..7: sub-archetype for back-translation)
    // bits 19..26 (8b): topoMask  (1:P1_Stealth, 2:P2_Transit, 4:Hazard, 8:P6_Clamp,
    //                              16:Pursuit, 32:T1_Resonance, 64:T0_Drain, 128:T3_Rupture)
    // bits 27..28 (2b): castFlag  (0:neutral, 1:dyad, 2:crew, 3:rival)

    var TAP_NOUN = 0, TAP_CONN = 1, TAP_MOD = 2, TAP_VERB = 3, TAP_DUAL = 4, TAP_PHATIC = 5;
    var TOPO_STEALTH = 1, TOPO_TRANSIT = 2, TOPO_HAZARD = 4, TOPO_CLAMP = 8;
    var TOPO_PURSUIT = 16, TOPO_RESON = 32, TOPO_DRAIN = 64, TOPO_RUPTURE = 128;
    var CAST_NONE = 0, CAST_DYAD = 1, CAST_CREW = 2, CAST_RIVAL = 3;

    function packDesc(spec) {
      var s = spec || {};
      var w = (s.tap & 7) |
        ((s.nounOp & 15) << 3) |
        ((s.verbOp & 15) << 7) |
        ((s.motionId & 31) << 11) |
        ((s.subRole & 7) << 16) |
        ((s.topoMask & 255) << 19) |
        ((s.castFlag & 3) << 27);
      return cleanZero(w | 0);
    }

    function unpackDesc(code) {
      var w = code | 0;
      return {
        tap: w & 7,
        nounOp: (w >>> 3) & 15,
        verbOp: (w >>> 7) & 15,
        motionId: (w >>> 11) & 31,
        subRole: (w >>> 16) & 7,
        topoMask: (w >>> 19) & 255,
        castFlag: (w >>> 27) & 3
      };
    }

    // Sub-Role Labels per Opcode (1..15) for readable back-translation from [4b op | 4b sub]
    var SUBROLE_TABLE = {
      1:  ["datum_base", "enclosure_room", "bus_medium", "terrain_span"],
      2:  ["order_lattice", "cycle_clock", "policy_rule", "ledger_grid"],
      3:  ["state_anchor", "agent_anchor", "rotor_anchor", "fixture_prop", "target_anchor", "group_anchor"],
      4:  ["tool_wedge", "speech_wedge", "adapter_wedge", "oblique_wedge"],
      5:  ["phase_incline", "pressure_incline", "load_incline", "thermal_incline"],
      6:  ["wave_spectrum", "shear_spectrum", "payload_spectrum", "lexical_spectrum"],
      7:  ["drive_gradient", "transit_gradient", "wire_gradient", "intent_gradient"],
      8:  ["snap_breaker", "commit_breaker", "rupture_breaker", "deadline_breaker"],
      9:  ["barrier_interface", "gate_interface", "limit_interface", "if_interface"],
      10: ["exhaust_becklin", "thermal_becklin", "void_becklin", "relief_becklin"],
      11: ["mesh_align", "mesh_couple", "mesh_transduce", "mesh_sync"],
      12: ["torque_pivot", "torque_build", "torque_commit", "torque_climb"],
      13: ["lever_actuate", "lever_drive", "lever_route", "lever_open", "lever_slip", "lever_repair"],
      14: ["damper_verify", "damper_buffer", "damper_hold", "damper_shield", "damper_settle", "damper_query"],
      15: ["diverge_clamp", "diverge_block", "diverge_drain", "diverge_part", "diverge_strip", "diverge_yield"]
    };

    // Readable physical back-translation glosses for 0xD7 / 0xD8-K reverse decoding
    var REVERSE_GLOSS = {
      1:  ["baseline-floor", "bounded-chamber", "shared-channel", "open-terrain"],
      2:  ["order-lattice", "cycle-clock", "rule-protocol", "schedule-grid"],
      3:  ["state-node", "active-agent", "flywheel-rotor", "physical-fixture", "marked-target", "collective-group"],
      4:  ["hand-tool", "spoken-wedge", "valve-adapter", "oblique-probe"],
      5:  ["gain-ramp", "rising-menace", "load-surge", "thermal-climb"],
      6:  ["signal-wave", "crosstalk-shear", "data-payload", "token-stream"],
      7:  ["forward-path", "transit-route", "carrier-wire", "target-vector"],
      8:  ["safety-latch", "atomic-commit", "terminal-snap", "hard-deadline"],
      9:  ["frontal-wall", "threshold-gate", "ceiling-limit", "branch-guard"],
      10: ["drain-sink", "excess-heat", "quiet-void", "pressure-vent"],
      11: ["ALIGN", "COUPLE", "TRANSDUCE", "SYNC"],
      12: ["PIVOT", "CONSTRUCT", "COMMIT", "ESCALATE"],
      13: ["ACTUATE", "DRIVE", "ROUTE", "UNLATCH", "SLIP", "REPAIR"],
      14: ["VERIFY", "BUFFER", "RETAIN", "SHIELD", "SETTLE", "QUERY"],
      15: ["CLAMP", "BLOCK", "VENT", "DECOUPLE", "STRIP", "YIELD"]
    };

    var stems = Object.create(null);
    var dualVerbSub = Object.create(null);
    var coreLocked = Object.create(null);
    var loadingCore = false;
    var phrasals = Object.create(null);
    var irregulars = Object.create(null);
    var customOverlayCount = 0;

    // CMP-01 Track 4: Zero-Float Flat Int32Array/Uint8Array Open-Addressing Stem Lookup Table
    var flatMask = 0;
    var flatCount = 0;
    var flatOffsets32 = new Int32Array(0);
    var flatLens8 = new Uint8Array(0);
    var flatCodes32 = new Int32Array(0);
    var flatDualSub8 = new Uint8Array(0);
    var flatArenaU8 = new Uint8Array(0);

    function fnv1aStemAscii(str) {
      var h = 2166136261;
      for (var i = 0; i < str.length; i++) {
        h ^= (str.charCodeAt(i) & 255);
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h >>> 0;
    }

    function rebuildFlatStemTable() {
      var keys = Object.keys(stems);
      var n = keys.length;
      flatCount = n;
      if (n === 0) {
        flatMask = 0;
        flatOffsets32 = new Int32Array(0);
        flatLens8 = new Uint8Array(0);
        flatCodes32 = new Int32Array(0);
        flatDualSub8 = new Uint8Array(0);
        flatArenaU8 = new Uint8Array(0);
        return;
      }
      var cap = 64;
      while (cap < n * 2) cap <<= 1;
      var mask = cap - 1;
      var totalBytes = 0;
      for (var i = 0; i < n; i++) totalBytes += Math.min(255, keys[i].length);
      var offsets = new Int32Array(cap);
      var lens = new Uint8Array(cap);
      var codes = new Int32Array(cap);
      var duals = new Uint8Array(cap);
      var arena = new Uint8Array(totalBytes);
      for (var s = 0; s < cap; s++) codes[s] = -1;
      var writePos = 0;
      for (var k = 0; k < n; k++) {
        var w = keys[k];
        var wLen = Math.min(255, w.length);
        if (wLen === 0) continue;
        var off = writePos;
        for (var c = 0; c < wLen; c++) arena[writePos++] = w.charCodeAt(c) & 255;
        var slot = fnv1aStemAscii(w) & mask;
        while (codes[slot] !== -1) {
          slot = (slot + 1) & mask;
        }
        offsets[slot] = off;
        lens[slot] = wLen;
        codes[slot] = stems[w] | 0;
        duals[slot] = dualVerbSub[w] !== undefined ? (dualVerbSub[w] & 7) : 255;
      }
      flatMask = mask;
      flatOffsets32 = offsets;
      flatLens8 = lens;
      flatCodes32 = codes;
      flatDualSub8 = duals;
      flatArenaU8 = arena;
    }

    function lookupFlatStem(w) {
      var len = w ? w.length : 0;
      if (len === 0 || len > 255 || flatCount === 0) return -1;
      var mask = flatMask;
      var slot = fnv1aStemAscii(w) & mask;
      while (true) {
        var code = flatCodes32[slot];
        if (code === -1) return -1;
        if (flatLens8[slot] === len) {
          var off = flatOffsets32[slot];
          var eq = true;
          for (var i = 0; i < len; i++) {
            if (flatArenaU8[off + i] !== (w.charCodeAt(i) & 255)) {
              eq = false;
              break;
            }
          }
          if (eq) return code;
        }
        slot = (slot + 1) & mask;
      }
    }

    function packFlatTrie() {
      if (flatCount !== Object.keys(stems).length) rebuildFlatStemTable();
      return {
        format: "dqf.lexicon.flat_v1",
        stemCount: flatCount,
        capacity: flatMask > 0 ? (flatMask + 1) : 0,
        arenaBytes: flatArenaU8.length,
        offsets: new Int32Array(flatOffsets32),
        lens: new Uint8Array(flatLens8),
        codes: new Int32Array(flatCodes32),
        dualSub: new Uint8Array(flatDualSub8),
        arena: new Uint8Array(flatArenaU8)
      };
    }

    function loadFlatTrie(flatObj) {
      if (!flatObj || flatObj.format !== "dqf.lexicon.flat_v1" || !flatObj.codes || !flatObj.arena) {
        throw new Error("Invalid dqf.lexicon.flat_v1 binary stem table.");
      }
      var cap = flatObj.codes.length;
      if (cap < 2 || (cap & (cap - 1)) !== 0) {
        throw new Error("dqf.lexicon.flat_v1 capacity must be a power of 2.");
      }
      flatMask = cap - 1;
      flatCount = Math.trunc(flatObj.stemCount || 0);
      flatOffsets32 = new Int32Array(flatObj.offsets);
      flatLens8 = new Uint8Array(flatObj.lens);
      flatCodes32 = new Int32Array(flatObj.codes);
      flatDualSub8 = new Uint8Array(flatObj.dualSub);
      flatArenaU8 = new Uint8Array(flatObj.arena);
      stems = Object.create(null);
      dualVerbSub = Object.create(null);
      for (var s = 0; s < cap; s++) {
        var code = flatCodes32[s];
        if (code === -1) continue;
        var off = flatOffsets32[s];
        var len = flatLens8[s];
        var chars = "";
        for (var i = 0; i < len; i++) chars += String.fromCharCode(flatArenaU8[off + i]);
        stems[chars] = code;
        if (flatDualSub8[s] !== 255) dualVerbSub[chars] = flatDualSub8[s];
      }
      return stats();
    }

    function mergeStemEntry(w, spec, fromOverlay) {
      if (!w) return;
      if (fromOverlay && coreLocked[w]) return;
      var tap = spec.tap & 7;
      var nOp = spec.nounOp & 15;
      var vOp = spec.verbOp & 15;
      var mot = spec.motionId & 31;
      var sub = spec.subRole & 7;
      var topo = spec.topoMask & 255;
      var cast = spec.castFlag & 3;

      if (stems[w] === undefined) {
        stems[w] = packDesc(spec);
        if (tap === TAP_DUAL) {
          dualVerbSub[w] = spec.verbSub !== undefined ? (spec.verbSub & 7) : sub;
        }
        if (loadingCore) coreLocked[w] = 1;
        return;
      }

      // Never allow TAP_MOD / TAP_PHATIC / TAP_CONN to clobber an existing noun, verb, or dual homograph
      if (tap === TAP_MOD || tap === TAP_PHATIC || tap === TAP_CONN) return;

      var prev = unpackDesc(stems[w]);
      if (prev.tap === TAP_MOD || prev.tap === TAP_PHATIC || prev.tap === TAP_CONN) {
        stems[w] = packDesc(spec);
        if (tap === TAP_DUAL) dualVerbSub[w] = spec.verbSub !== undefined ? (spec.verbSub & 7) : sub;
        if (loadingCore) coreLocked[w] = 1;
        return;
      }

      // Lattice-Join Homographs: TAP_NOUN(nOp, nSub) (+) TAP_VERB(vOp, vSub) -> TAP_DUAL
      if (prev.tap === TAP_NOUN && tap === TAP_VERB && vOp >= 11) {
        dualVerbSub[w] = sub;
        stems[w] = packDesc({
          tap: TAP_DUAL,
          nounOp: prev.nounOp,
          verbOp: vOp,
          motionId: mot || prev.motionId,
          subRole: prev.subRole,
          topoMask: prev.topoMask | topo,
          castFlag: prev.castFlag || cast
        });
        if (loadingCore) coreLocked[w] = 1;
        return;
      }
      if (prev.tap === TAP_VERB && tap === TAP_NOUN && nOp >= 1) {
        dualVerbSub[w] = prev.subRole;
        stems[w] = packDesc({
          tap: TAP_DUAL,
          nounOp: nOp,
          verbOp: prev.verbOp,
          motionId: prev.motionId || mot,
          subRole: sub,
          topoMask: prev.topoMask | topo,
          castFlag: cast || prev.castFlag
        });
        if (loadingCore) coreLocked[w] = 1;
        return;
      }
      if (tap === TAP_DUAL) {
        var keepVSub = spec.verbSub !== undefined
          ? (spec.verbSub & 7)
          : (prev.tap === TAP_VERB ? prev.subRole : (dualVerbSub[w] !== undefined ? dualVerbSub[w] : sub));
        dualVerbSub[w] = keepVSub;
        stems[w] = packDesc(spec);
        if (loadingCore) coreLocked[w] = 1;
        return;
      }
      if (prev.tap === TAP_DUAL) {
        if (tap === TAP_VERB && vOp >= 11) {
          dualVerbSub[w] = sub;
          stems[w] = packDesc({
            tap: TAP_DUAL,
            nounOp: prev.nounOp,
            verbOp: vOp,
            motionId: mot || prev.motionId,
            subRole: prev.subRole,
            topoMask: prev.topoMask | topo,
            castFlag: prev.castFlag
          });
        } else if (tap === TAP_NOUN && nOp >= 1) {
          stems[w] = packDesc({
            tap: TAP_DUAL,
            nounOp: nOp,
            verbOp: prev.verbOp,
            motionId: prev.motionId,
            subRole: sub,
            topoMask: prev.topoMask | topo,
            castFlag: cast || prev.castFlag
          });
        }
        if (loadingCore) coreLocked[w] = 1;
        return;
      }

      stems[w] = packDesc(spec);
      if (loadingCore) coreLocked[w] = 1;
    }

    function addGroup(tap, nOp, vOp, mot, sub, topo, cast, wordsStr, optVerbSub) {
      var spec = {
        tap: tap, nounOp: nOp, verbOp: vOp, motionId: mot,
        subRole: sub, topoMask: topo, castFlag: cast,
        verbSub: optVerbSub
      };
      var arr = wordsStr.split(" ");
      for (var i = 0; i < arr.length; i++) {
        if (arr[i]) mergeStemEntry(arr[i], spec, false);
      }
    }

    function addPhrasalGroup(vOp, mot, sub, topo, pairsStr, optCast) {
      var packed = packDesc({
        tap: TAP_VERB, nounOp: 0, verbOp: vOp, motionId: mot,
        subRole: sub, topoMask: topo, castFlag: optCast || 0
      });
      var arr = pairsStr.split(" ");
      for (var i = 0; i < arr.length; i++) {
        if (arr[i]) phrasals[arr[i]] = packed;
      }
    }

    function addIrregPairs(pairsStr) {
      var arr = pairsStr.split(" ");
      for (var i = 0; i < arr.length; i++) {
        var kv = arr[i].split(":");
        if (kv.length === 2 && kv[0] && kv[1]) irregulars[kv[0]] = kv[1];
      }
    }

    function loadBuiltInCore() {
      loadingCore = true;
      // ---- 1. Irregular Verb & Plural Morphology Map (165+ entries) ----
      addIrregPairs(
        "went:go gone:go ran:run begun:begin began:begin sang:sing sung:sing rang:ring rung:ring " +
        "sank:sink sunk:sink drank:drink shrunk:shrink sprang:spring swam:swim bled:bleed fed:feed " +
        "led:lead fled:flee sped:speed bred:breed met:meet kept:keep slept:sleep swept:sweep wept:weep " +
        "crept:creep leapt:leap left:leave felt:feel dealt:deal meant:mean built:build sent:send " +
        "spent:spend lent:lend bent:bend rent:rend lost:lose shot:shoot got:get forgotten:forget " +
        "forgot:forget fought:fight bought:buy brought:bring thought:think sought:seek taught:teach " +
        "caught:catch stuck:stick struck:strike dug:dig hung:hang swung:swing clung:cling flung:fling " +
        "spun:spin won:win sat:sit stood:stand understood:understand held:hold withheld:withhold " +
        "beheld:behold told:tell sold:sell found:find bound:bind wound:wind ground:grind laid:lay " +
        "paid:pay said:say made:make had:have heard:hear slid:slide hid:hide hidden:hide bit:bite " +
        "bitten:bite lit:light rode:ride ridden:ride drove:drive driven:drive wrote:write written:write " +
        "rose:rise risen:rise arose:arise smote:smite strode:stride broke:break broken:break " +
        "spoke:speak spoken:speak woke:wake woken:wake awoke:awake froze:freeze frozen:freeze " +
        "chose:choose chosen:choose stole:steal stolen:steal wove:weave woven:weave tore:tear " +
        "torn:tear wore:wear worn:wear bore:bear borne:bear swore:swear sworn:swear shook:shake " +
        "shaken:shake took:take taken:take mistook:mistake forsook:forsake gave:give given:give " +
        "forgave:forgive fell:fall fallen:fall saw:see seen:see knew:know known:know grew:grow " +
        "grown:grow outgrew:outgrow outgrown:outgrow threw:throw thrown:throw blew:blow blown:blow " +
        "flew:fly flown:fly drew:draw drawn:draw withdrew:withdraw withdrawn:withdraw slew:slay " +
        "slain:slay came:come become:become overcame:overcome snuck:sneak pried:pry men:man " +
        "women:woman people:person children:child teeth:tooth feet:foot mice:mouse indices:index " +
        "matrices:matrix vertices:vertex axes:axis crises:crisis analyses:analysis"
      );

      // ---- 2. Phrasal Verb 2-Word Lookahead (260+ entries, stem_particle) ----
      addPhrasalGroup(15, 13, 2, TOPO_DRAIN,
        "bleed_off bleed_out vent_off vent_out drain_off drain_out flush_out shed_off blow_off " +
        "cool_down die_down subside_to clear_out clean_out wash_out pump_out purge_out air_out"
      );
      addPhrasalGroup(15, 12, 5, TOPO_DRAIN,
        "give_in give_way back_down back_off stand_down step_aside bow_out ease_off ease_up " +
        "let_up slack_off soften_up drop_back fall_back"
      );
      addPhrasalGroup(15, 16, 3, TOPO_RUPTURE,
        "break_off break_up break_out break_free bust_out cut_off cut_loose sever_from split_up " +
        "part_ways walk_away walk_out run_away escape_from slip_free pull_out opt_out drop_out " +
        "phase_out cast_off cast_out drive_out kick_out throw_out shut_off power_down tear_down " +
        "turn_on turn_against sell_out double_cross",
        0
      );
      addPhrasalGroup(15, 5, 0, TOPO_CLAMP,
        "clamp_down lock_down crack_down hem_in close_in zero_in box_in wall_off seal_off " +
        "shut_down choke_off bottle_up bog_down tie_up pin_in trap_in"
      );
      addPhrasalGroup(15, 4, 1, TOPO_CLAMP,
        "hold_back hold_off ward_off fend_off keep_out rule_out filter_out screen_out block_off " +
        "bar_from shut_out"
      );
      addPhrasalGroup(11, 15, 0, TOPO_RESON,
        "lock_onto sync_up line_up mesh_with team_up join_up link_up hook_up pair_up " +
        "blend_in fit_in settle_on agree_on sign_off bond_with side_with stand_with stick_with " +
        "ally_with make_peace make_amends warm_to confide_in",
        CAST_DYAD
      );
      addPhrasalGroup(11, 15, 1, TOPO_RESON,
        "band_together rally_around come_together join_forces pull_together",
        CAST_CREW
      );
      addPhrasalGroup(11, 1, 1, TOPO_DRAIN,
        "lock_in pin_down root_in touch_down settle_down bed_down dock_with"
      );
      addPhrasalGroup(11, 14, 2, TOPO_RESON | TOPO_DRAIN,
        "head_home go_home return_home retire_to move_away start_over settle_in live_on " +
        "ride_off drive_off sail_away fly_away"
      );
      addPhrasalGroup(12, 9, 0, 0,
        "turn_around pivot_to branch_off veer_off switch_over switch_out swap_out roll_over " +
        "shift_over hand_over double_back trade_places"
      );
      addPhrasalGroup(12, 10, 1, 0,
        "set_up spin_up stand_up build_up put_together lay_down lay_out map_out roll_out " +
        "pass_down hand_down entrust_to"
      );
      addPhrasalGroup(13, 3, 1, 0,
        "push_through press_on drive_on power_through break_through follow_through carry_out " +
        "step_up ramp_up gear_up speed_up hunt_down track_down fight_back push_back"
      );
      addPhrasalGroup(13, 6, 4, TOPO_STEALTH,
        "slip_past slip_through slip_by slip_away sneak_past sneak_out sneak_away thread_through " +
        "creep_past duck_under fake_out throw_off shake_off decoy_away"
      );
      addPhrasalGroup(13, 7, 2, TOPO_STEALTH,
        "go_around work_around route_around pass_by skirt_around"
      );
      addPhrasalGroup(13, 11, 3, 0,
        "open_up pry_open dig_up bring_out point_out sort_out figure_out clear_up patch_up " +
        "tip_off wake_up come_alive stumble_on stumble_upon find_out"
      );
      addPhrasalGroup(14, 2, 3, 0,
        "hold_on hang_on stand_by watch_over look_after check_on double_check back_up shore_up " +
        "hole_up dig_in hunker_down stand_ground hold_ground face_down"
      );
      addPhrasalGroup(14, 17, 3, TOPO_RESON,
        "take_in care_for stick_up shelter_with",
        CAST_DYAD
      );

      // ---- 3. 10 STRUCTURAL KINEMATIC NOUNS (Tap 0, NounOps 1..10, SubRoles 0..5) ----

      // NOUN 1: BASE (_) [2,-1] — Sub 0: datum_base, 1: enclosure_room, 2: bus_medium, 3: terrain_span
      addGroup(TAP_NOUN, 1, 0, 0, 0, 0, 0,
        "base datum foundation footing ground floor bed bedrock substrate platform stage " +
        "bench desk counter worktable anvil chassis frame backplane motherboard pcb die wafer " +
        "slab pad plinth pedestal hearth sill deck hull keel"
      );
      addGroup(TAP_NOUN, 1, 0, 0, 1, 0, 0,
        "room chamber hall corridor lobby foyer kitchen pantry cellar basement attic loft " +
        "cabin barn shed warehouse hangar garage workshop foundry lab studio vault bunker " +
        "cell cellblock prison penitentiary ward hospital asylum clinic church cathedral chapel " +
        "courthouse courtroom jury deliberation apartment hotel tavern club cockpit " +
        "compartment enclosure vessel interior quarters barracks"
      );
      addGroup(TAP_NOUN, 1, 0, 0, 2, 0, 0,
        "medium channel busplane fabric network internet intranet ethernet web browser " +
        "workspace environment runtime sandbox container cluster cloud memory ram cache " +
        "heap bufferpool database filesystem air water fluid oil coolant plasma vacuum ether"
      );
      addGroup(TAP_NOUN, 1, 0, 0, 3, TOPO_TRANSIT, 0,
        "earth world land field arena valley canyon gorge plain prairie ranch farmyard " +
        "courtyard plaza square street avenue alley market harbor port dockyard bay strait " +
        "river lake ocean sea coast shore beach island mountain ridge summit forest woods " +
        "desert tundra frontier territory town city village district region"
      );

      // NOUN 2: LATTICE (#) [3,2] — Sub 0: order_lattice, 1: cycle_clock, 2: policy_rule, 3: ledger_grid
      addGroup(TAP_NOUN, 2, 0, 0, 0, 0, 0,
        "lattice grid matrix array meshwork crystal symmetry topology hierarchy architecture " +
        "structure framework taxonomy grammar syntax algebra ring theorem invariant parity " +
        "modulus ratio proportion geometry alignment harmony consensus vertex analysis"
      );
      addGroup(TAP_NOUN, 2, 0, 0, 1, TOPO_DRAIN, 0,
        "clock timer oscillator pll cadence tempo rhythm pulse beat tick cycle epoch era " +
        "season semester shift routine habit standby equilibrium homeostasis baseline " +
        "rest interval frequency period phase loop retry retries heartbeat"
      );
      addGroup(TAP_NOUN, 2, 0, 0, 2, 0, 0,
        "order law justice truth doctrine principle code charter constitution treaty pact " +
        "accord contract covenant statute ordinance regulation policy protocol standard " +
        "specification spec discipline oath ethic duty mandate"
      );
      addGroup(TAP_NOUN, 2, 0, 0, 3, 0, 0,
        "table ledger index catalog manifest registry schedule timetable agenda calendar " +
        "roster checklist blueprint diagram map chart scorecard rubric tally"
      );

      // NOUN 3: ANCHOR (@) [17,12] — Sub 0: state_anchor, 1: agent_anchor, 2: rotor_anchor, 3: fixture_prop, 4: target_anchor, 5: group_anchor
      addGroup(TAP_NOUN, 3, 0, 0, 0, 0, 0,
        "anchor storage store repository archive record file document blob snapshot checkpoint " +
        "node instance module brick cartridge component package service server client daemon " +
        "endpoint register flipflop sram dram nvm cell stack queue token ticket credential " +
        "certificate wallet account profile project codebase"
      );
      addGroup(TAP_NOUN, 3, 0, 0, 1, 0, 0,
        "man woman person human child boy girl youth elder citizen stranger visitor guest " +
        "shepherd keeper finder custodian caretaker guardian watchman sentry guard officer " +
        "detective inspector marshal sheriff judge juror lawyer witness prisoner inmate " +
        "captain pilot conductor driver navigator sailor mariner engineer mechanic machinist " +
        "welder technician operator architect coder developer scientist analyst researcher " +
        "doctor nurse healer surgeon chef cook baker craftsman carpenter builder mason plumber " +
        "electrician fisherman angler farmer rancher miner logger blacksmith musician cellist violinist " +
        "artist writer author poet teacher mentor student apprentice prodigy executive ceo " +
        "cfo director manager founder boss leader chief operative scout spy courier traveler " +
        "passenger hiker climber hunter fighter warrior soldier survivor hero protagonist"
      );
      addGroup(TAP_NOUN, 3, 0, 0, 1, 0, CAST_DYAD,
        "partner companion friend brother sister sibling twin father mother parent son " +
        "daughter spouse wife husband bride groom fiance fiancee couple lover pair duo dyad " +
        "ally colleague peer counterpart cofounder roommate"
      );
      addGroup(TAP_NOUN, 3, 0, 0, 1, TOPO_PURSUIT, CAST_RIVAL,
        "rival adversary opponent challenger enemy foe villain warlord boss gangster " +
        "intruder attacker assailant sniper captor pursuer hunter prosecutor"
      );
      addGroup(TAP_NOUN, 3, 0, 0, 5, 0, CAST_CREW,
        "crew team unit squad platoon patrol police group band troop company council board " +
        "committee assembly crowd audience ensemble chorus staff workforce brigade"
      );
      addGroup(TAP_NOUN, 3, 0, 0, 5, TOPO_PURSUIT, CAST_RIVAL,
        "gang syndicate cartel posse mob horde militia faction"
      );
      addGroup(TAP_NOUN, 3, 0, 0, 2, 0, 0,
        "flywheel rotor stator arbor spindle axle shaft gear pinion pulley cam crank " +
        "piston cylinder turbine impeller motor servo stepper actuator gyroscope pendulum " +
        "spring damper bearing gimbal tooth"
      );
      addGroup(TAP_NOUN, 3, 0, 0, 3, 0, 0,
        "printer compass skiff craft boat train locomotive railcar coach vehicle truck car " +
        "bicycle ship shuttle aircraft drone submarine bell lantern lamp candle watch ring " +
        "coin medal locket letter notebook binder ledger folder crate box chest case trunk " +
        "bag pack bottle cup mug glass plate bowl kettle pot pan gauntlet helmet coat foot mouse " +
        "nail screw rivet bolt plank timber beam claw hook shark whale wolf bear lion"
      );
      addGroup(TAP_NOUN, 3, 0, 0, 4, 0, 0,
        "target goal objective destination prize bounty treasure crown jewel artifact " +
        "evidence proof patent secret payload milestone"
      );

      // NOUN 4: WEDGE (/) [4,3] — Sub 0: tool_wedge, 1: speech_wedge, 2: adapter_wedge, 3: oblique_wedge
      addGroup(TAP_NOUN, 4, 0, 0, 0, 0, 0,
        "wedge chisel blade knife scalpel dagger sword spear axe saw drill bit awl needle " +
        "pin key lockpick crowbar prybar lever fulcrum jack wrench spanner pliers tongs " +
        "hammer mallet screwdriver clampjaw caliper micrometer microscope lens prism mirror " +
        "spoon fork ladle saucepan skillet towel cloth brush rosin bow string instrument"
      );
      addGroup(TAP_NOUN, 4, 0, 0, 1, 0, 0,
        "declaration statement speech voice quote passage sermon verdict lecture proposal " +
        "motion plea testimony confession oath vow prayer invocation curse warning notice " +
        "bulletin prompt query command instruction hint riddle clue argument thesis remark " +
        "comment whisper shout cry call greeting"
      );
      addGroup(TAP_NOUN, 4, 0, 0, 2, 0, 0,
        "valve nozzle orifice manifold spigot tap faucet damperflap louver shutter relay " +
        "transistor mosfet mtj diode rectifier transformer inverter transducer sensor " +
        "detector encoder decoder codec parser compiler interpreter linker plugin extension " +
        "adapter bridge proxy wrapper hook middleware driver interfacecard"
      );
      addGroup(TAP_NOUN, 4, 0, 0, 3, TOPO_STEALTH, 0,
        "gesture nod wink feint decoy diversion ruse pretext ploy gambit shortcut detour " +
        "bypass loophole gap slit crack crevice seam keyhole sidechannel undercut bend curve corner"
      );

      // NOUN 5: INCLINE (^) [6,4] — Sub 0: phase_incline, 1: pressure_incline, 2: load_incline, 3: thermal_incline
      addGroup(TAP_NOUN, 5, 0, 0, 0, TOPO_HAZARD, 0,
        "incline ramp slope grade climb ascent pitch hill cliff stair " +
        "staircase ladder step escalation buildup acceleration growth amplification gain"
      );
      addGroup(TAP_NOUN, 5, 0, 0, 1, TOPO_CLAMP, 0,
        "menace threat danger hazard peril risk crisis emergency panic fear dread anxiety " +
        "wrath anger fury rage vengeance hostility malice cruelty tyranny oppression " +
        "coercion intimidation urgency desperation perfectionism obsession tension suspense"
      );
      addGroup(TAP_NOUN, 5, 0, 0, 2, 0, 0,
        "throughput load workload traffic demand volume capacity pressure torque shear " +
        "stress strain compression friction drag resistance impedance weight mass burden " +
        "encumbrance backlog contention congestion saturation surge spike flood"
      );
      addGroup(TAP_NOUN, 5, 0, 0, 3, TOPO_HAZARD, 0,
        "voltage amperage wattage power energy momentum velocity thrust intensity fever"
      );

      // NOUN 6: SPECTRUM (~) [9,8] — Sub 0: wave_spectrum, 1: shear_spectrum, 2: payload_spectrum, 3: lexical_spectrum
      addGroup(TAP_NOUN, 6, 0, 0, 0, 0, 0,
        "spectrum wave waveform ripple wake current tide eddy vortex wind breeze gust " +
        "draft airflow acoustic sound tone chime chord echo vibration resonance radiation " +
        "beam light glow ray magneticflux spin fieldflux"
      );
      addGroup(TAP_NOUN, 6, 0, 0, 1, TOPO_HAZARD, 0,
        "chatter commotion distraction uproar tumult chaos anarchy turbulence storm " +
        "blizzard tempest hurricane gale rain snow sleet hail fog mist smoke ice frost " +
        "crosstalk interference jitter static distortion anomaly glitch inequity injustice " +
        "corruption conflict rumor alarm siren"
      );
      addGroup(TAP_NOUN, 6, 0, 0, 2, 0, 0,
        "payload telemetry log event metric datum data input feed stream bitstream " +
        "bytestream nonce salt digest hash checksum identifier header metadata frame"
      );
      addGroup(TAP_NOUN, 6, 0, 0, 3, 0, 0,
        "word text prose verse sentence clause phrase token symbol character glyph " +
        "letter lexicon dictionary vocabulary narrative story plot message mail"
      );

      // NOUN 7: GRADIENT (>) [15,8] — Sub 0: drive_gradient, 1: transit_gradient, 2: wire_gradient, 3: intent_gradient
      addGroup(TAP_NOUN, 7, 0, 0, 0, 0, 0,
        "gradient vector direction heading bearing trajectory orbit arc axis ray arrow " +
        "advance march stride pace momentum impulse pursuit quest campaign"
      );
      addGroup(TAP_NOUN, 7, 0, 0, 1, TOPO_TRANSIT, 0,
        "path pathway way road highway street lane trail route course track rail railway " +
        "corridor passage tunnel bridge crossing causeway canal waterway airway flightpath " +
        "journey voyage expedition run transit migration"
      );
      addGroup(TAP_NOUN, 7, 0, 0, 2, 0, 0,
        "wire cable fiber trace busline pipeline conduit pipe tube hose duct shaft " +
        "packet datagram segment thread strand filament chain"
      );
      addGroup(TAP_NOUN, 7, 0, 0, 3, 0, 0,
        "intent purpose aim ambition longing desire mission plan strategy sequence " +
        "pipeline workflow output response answer solution"
      );

      // NOUN 8: BREAKER (!) [8,6] — Sub 0: snap_breaker, 1: commit_breaker, 2: rupture_breaker, 3: deadline_breaker
      addGroup(TAP_NOUN, 8, 0, 0, 0, 0, 0,
        "breaker fuse cutout interlock latch catch pawl detent pinlock padlock bolt " +
        "buckle clasp brake clutch governor watchdog tripwire"
      );
      addGroup(TAP_NOUN, 8, 0, 0, 1, 0, 0,
        "signature seal stamp proof certificate warrant verdict decision vote ballot " +
        "merger buyout settlement agreement commitment state magnetization polarity"
      );
      addGroup(TAP_NOUN, 8, 0, 0, 2, TOPO_RUPTURE, 0,
        "snap shock impact blow gunshot blast explosion rupture breach fracture crack " +
        "collapse crash collision derailment lockup deadlock stalemate standoff jam " +
        "outage fault error bug failure climax ambush tragedy death murder execution"
      );
      addGroup(TAP_NOUN, 8, 0, 0, 3, TOPO_HAZARD, 0,
        "deadline cutoff timeout expiry curfew midnight dawn moment"
      );

      // NOUN 9: INTERFACE (|) [12,8] — Sub 0: barrier_interface, 1: gate_interface, 2: limit_interface, 3: if_interface
      addGroup(TAP_NOUN, 9, 0, 0, 0, 0, 0,
        "interface wall bulkhead partition screen shield armor barricade " +
        "blockade rampart parapet fence hedge dike dam levee hull skin membrane " +
        "side flank front edge rim margin perimeter border boundary shoreline"
      );
      addGroup(TAP_NOUN, 9, 0, 0, 1, 0, 0,
        "gateway gate door doorway portal hatch airlock turnstile tollbooth checkpoint " +
        "customs firewall proxy filter sieve strainer grate port socket slot window " +
        "windshield threshold sill pass narrows bottleneck chokepoint"
      );
      addGroup(TAP_NOUN, 9, 0, 0, 2, 0, 0,
        "limit ceiling cap floorbound quota constraint restriction prohibition embargo " +
        "quarantine tolerance clearance allowance schema audit inspection guard"
      );

      // NOUN 10: BECKLIN ($) [-4,3] — Sub 0: exhaust_becklin, 1: thermal_becklin, 2: void_becklin, 3: relief_becklin
      addGroup(TAP_NOUN, 10, 0, 0, 0, TOPO_DRAIN, 0,
        "becklin sink drain sump sewer gutter outfall exhaust tailpipe chimney flue " +
        "ventport overflow spillway outlet discharge waste scrap slag ash dust debris"
      );
      addGroup(TAP_NOUN, 10, 0, 0, 1, TOPO_DRAIN, 0,
        "heat warmth steam vapor dissipation loss leakage entropy noise hiss hum residue"
      );
      addGroup(TAP_NOUN, 10, 0, 0, 2, 0, 0,
        "void vacuum abyss chasm shadow darkness night silence stillness lull pause " +
        "oblivion exile grave"
      );
      addGroup(TAP_NOUN, 10, 0, 0, 3, TOPO_DRAIN, 0,
        "relief release cooldown calm peace refuge sanctuary haven harbor"
      );

      // ---- 4. 5 PURE KINEMATIC VERBS (Tap 3, VerbOps 11..15) ----

      // VERB 11: MESH (=) [3,2]
      addGroup(TAP_VERB, 0, 11, 15, 0, TOPO_RESON, 0,
        "align mesh harmonize reconcile attune calibrate square level " +
        "equate match correspond concur agree consent nod ratify endorse forgive"
      );
      addGroup(TAP_VERB, 0, 11, 15, 1, TOPO_RESON, 0,
        "couple join unite reunite merge fuse weld braze solder splice bind " +
        "fasten tether lash hitch yoke knit weave braid intertwine entwine " +
        "interlock interconnect integrate combine blend mix mingle coalesce " +
        "collaborate cooperate partner codraft associate meet"
      );
      addGroup(TAP_VERB, 0, 11, 9, 2, 0, 0,
        "transduce translate convert transform map project encode serialize " +
        "compile format normalize adapt port decode unpack deserialize parse " +
        "interpret comprehend understand read signify mean teach"
      );
      addGroup(TAP_VERB, 0, 11, 15, 3, TOPO_RESON, 0,
        "synchronize sync lockin engage reciprocate exchange swap trade " +
        "barter share communicate converse discuss deal pay sell buy"
      );

      // VERB 12: TORQUE (+) [6,4]
      addGroup(TAP_VERB, 0, 12, 9, 0, 0, 0,
        "torque pivot turn steer veer swerve yaw bank roll rotate revolve " +
        "twirl spin twist deflect redirect divert reroute detour corner " +
        "tack jibe cant tilt angle orient swing bend wind grow"
      );
      addGroup(TAP_VERB, 0, 12, 10, 1, 0, 0,
        "construct build create make fabricate forge cast mold machine mill " +
        "carve sculpt assemble erect raise establish found institute originate " +
        "mint generate produce develop engineer architect design invent compose breed"
      );
      addGroup(TAP_VERB, 0, 12, 10, 2, 0, 0,
        "write commit draft record inscribe log append insert add attach " +
        "affix mount install deploy stage position seat lay put set bestow " +
        "confer give offer hand deliver board bring"
      );
      addGroup(TAP_VERB, 0, 12, 3, 3, 0, 0,
        "escalate climb ascend scale mountup rise arise surge soar swell expand " +
        "extend enlarge amplify heighten intensify exceed surpass outstrip emit spring leap"
      );

      // VERB 13: LEVER (%) [3,-2]
      addGroup(TAP_VERB, 0, 13, 8, 0, 0, 0,
        "actuate utilize employ wield operate manipulate ply work leverage " +
        "nudge prod poke tap flick toggle trip trigger invoke call boot " +
        "enable activate excite sample probe test seek find dig"
      );
      addGroup(TAP_VERB, 0, 13, 3, 1, 0, 0,
        "execute run perform conduct enforce prosecute propel drive push " +
        "shove thrust ram press urge compel impel hammer pound batter strike " +
        "hit smite shoot fire launch hurl fling throw project declare proclaim " +
        "pronounce speak say tell utter bark demand insist confront challenge pursue " +
        "chase hunt avenge fight overcome win"
      );
      addGroup(TAP_VERB, 0, 13, 9, 2, 0, 0,
        "route dispatch send transmit broadcast forward relay switch multiplex " +
        "sort triage guide lead escort usher navigate walk march step stride advance " +
        "proceed travel trek cross traverse go come ride fly swim speed"
      );
      addGroup(TAP_VERB, 0, 13, 11, 3, 0, 0,
        "open unlatch unlock unbolt unseal unscrew untie loosen free liberate " +
        "extricate pry leverup expose reveal uncover disclose confess admit " +
        "unmask illuminate clarify wake awake awaken revive resurrect begin"
      );
      addGroup(TAP_VERB, 0, 13, 6, 4, TOPO_STEALTH, 0,
        "slip slide glide skitter thread sneak creep crawl duck dodge " +
        "sidestep skirt circumvent infiltrate smuggle hide steal"
      );
      addGroup(TAP_VERB, 0, 13, 11, 5, TOPO_DRAIN, 0,
        "fix heal repair mend restore recover patch rebuild debug resolve solve"
      );

      // VERB 14: DAMPER (?) [-4,3]
      addGroup(TAP_VERB, 0, 14, 2, 0, 0, 0,
        "validate verify confirm certify authenticate corroborate check audit " +
        "inspect examine scrutinize review survey monitor observe watch see hear " +
        "behold supervise oversee track measure gauge evaluate assess weigh"
      );
      addGroup(TAP_VERB, 0, 14, 14, 1, TOPO_DRAIN, 0,
        "dampen cushion absorb soften muffle deaden attenuate modulate throttle " +
        "regulate pace queue buffer batch cache spool"
      );
      addGroup(TAP_VERB, 0, 14, 18, 2, 0, 0,
        "retain keep hold withhold maintain preserve conserve sustain store save " +
        "harbor remember recall know cherish uphold cling hang wear bear"
      );
      addGroup(TAP_VERB, 0, 14, 17, 3, 0, 0,
        "shield protect defend guard safeguard shelter screen cover shepherd " +
        "insulate arm brace steady stabilize stand"
      );
      addGroup(TAP_VERB, 0, 14, 14, 4, TOPO_DRAIN, 0,
        "settle sit sleep pause wait rest linger abide breathe calm subside accept " +
        "tolerate endure"
      );
      addGroup(TAP_VERB, 0, 14, 8, 5, 0, 0,
        "ask inquire question wonder ponder consider think feel choose estimate"
      );

      // VERB 15: DIVERGE (-) [-7,5]
      addGroup(TAP_VERB, 0, 15, 5, 0, TOPO_CLAMP, 0,
        "beset surround encircle hem besiege corner trap catch snare entangle " +
        "stick pinion cinch compress compact condense pack squeeze crush grind " +
        "bite strangle smother choke freeze petrify"
      );
      addGroup(TAP_VERB, 0, 15, 4, 1, TOPO_CLAMP, 0,
        "forbid prohibit ban bar obstruct impede hinder thwart foil " +
        "forestall fortify halt stop stall arrest checkmate refuse deny " +
        "reject veto dismiss rebuff"
      );
      addGroup(TAP_VERB, 0, 15, 13, 2, TOPO_DRAIN, 0,
        "bleed flush purge evacuate empty clear exhaust deflate depressurize " +
        "dissipate radiate cool quench shed cast drop discard jettison sweep"
      );
      addGroup(TAP_VERB, 0, 15, 16, 3, TOPO_RUPTURE, 0,
        "diverge separate divide part split sever cleave rend tear break sunder detach " +
        "disconnect decouple uncouple unlink unbind untether close shut slam " +
        "isolate outgrow forsake forget lose quit leave depart withdraw retreat flee " +
        "escape abandon desert banish destroy shatter smash shake demolish kill slay sacrifice"
      );
      addGroup(TAP_VERB, 0, 15, 13, 4, 0, 0,
        "strip scrub scour peel pare trim prune shave shear clip crop " +
        "truncate sanitize redact"
      );
      addGroup(TAP_VERB, 0, 15, 12, 5, 0, 0,
        "yield concede relent surrender submit bow lower reduce diminish " +
        "curtail shrink contract abate ebb fade wane sink fall collapse weep"
      );

      // ---- 5. DUAL NOUN+VERB HOMOGRAPHS (Tap 4 — Resolved by 3-Token Integer Stencil!) ----
      addGroup(TAP_DUAL, 3, 14, 1, 0, 0, 0, "anchor");
      addGroup(TAP_DUAL, 9, 14, 2, 1, 0, 0, "guard shield screen filter");
      addGroup(TAP_DUAL, 4, 15, 5, 0, TOPO_CLAMP, 0, "clamp");
      addGroup(TAP_DUAL, 8, 11, 5, 0, TOPO_CLAMP, 0, "lock");
      addGroup(TAP_DUAL, 8, 13, 11, 0, 0, 0, "latch");
      addGroup(TAP_DUAL, 8, 15, 5, 2, TOPO_CLAMP, 0, "jam");
      addGroup(TAP_DUAL, 9, 15, 4, 0, TOPO_CLAMP, 0, "block seal");
      addGroup(TAP_DUAL, 10, 15, 13, 0, TOPO_DRAIN, 0, "drain vent", 2);
      addGroup(TAP_DUAL, 4, 13, 6, 0, 0, 0, "wedge", 0);
      addGroup(TAP_DUAL, 4, 12, 9, 3, 0, 0, "round", 3);
      addGroup(TAP_DUAL, 5, 12, 3, 2, TOPO_HAZARD, 0, "flood", 3);
      addGroup(TAP_VERB, 0, 12, 3, 3, TOPO_HAZARD | TOPO_CLAMP, 0, "terrorize menace threaten");
      addGroup(TAP_DUAL, 4, 13, 7, 3, TOPO_STEALTH, 0, "bypass");
      addGroup(TAP_DUAL, 4, 13, 8, 3, 0, 0, "probe");
      addGroup(TAP_DUAL, 5, 12, 10, 2, 0, 0, "load");
      addGroup(TAP_DUAL, 7, 14, 2, 1, TOPO_TRANSIT, 0, "track");
      addGroup(TAP_DUAL, 7, 13, 9, 1, TOPO_TRANSIT, 0, "route");
      addGroup(TAP_DUAL, 2, 12, 9, 1, 0, 0, "shift");
      addGroup(TAP_DUAL, 3, 13, 3, 3, 0, 0, "press");
      addGroup(TAP_DUAL, 8, 13, 3, 2, TOPO_RUPTURE, 0, "strike");
      addGroup(TAP_DUAL, 1, 12, 10, 0, 0, 0, "stage");
      addGroup(TAP_DUAL, 3, 14, 14, 0, TOPO_DRAIN, 0, "buffer");
      addGroup(TAP_DUAL, 6, 13, 9, 2, 0, 0, "stream");
      addGroup(TAP_DUAL, 4, 13, 8, 0, 0, 0, "lever");

      // ---- 6. EVALUATIVE & TECHNICAL MODIFIERS (Tap 2 -> (10,-7)?) ----
      addGroup(TAP_MOD, 0, 0, 0, 0, 0, 0,
        "incoming outgoing edge non-critical critical oblique orthogonal lateral axial " +
        "frontal head-on sideways pilot auxiliary primary secondary tertiary excess surplus " +
        "residual normal-incidence asynchronous synchronous cryptographic untrusted trusted " +
        "mutual reciprocal shared exclusive raw stripped scrubbed clean dirty prior upcoming " +
        "automated manual operational kinematic dynamic static reversible irreversible " +
        "bijective lossless lossy noisy quiet silent calm horizontal vertical diagonal " +
        "localized distributed global local electric-field magnetic spintronic non-volatile " +
        "volatile zero-letter zero-float zero-bigint redundant sparse dense compact modular " +
        "standalone intense mild quasi-biblical biblical pulp philosophical righteous " +
        "principled upright selfish corrupt cruel gentle merciful weak strong blessed " +
        "furious fierce relentless methodical single lone solitary dual paired collective " +
        "working broken jammed stalled heavy light heavy-metal plain ornate narrow wide " +
        "broad open closed sealed locked cramped spacious warm cool cold hot brief prolonged " +
        "final terminal initial early late sudden gradual permanent temporary equal " +
        "asymmetric balanced unbalanced opposite antiparallel parallel strict loose " +
        "baseline nominal peak acute chronic fragile durable tactile tangible " +
        "fast slow small large big tiny huge vast tall short long deep shallow high low " +
        "steep flat sharp blunt straight curved rough smooth hard soft stiff rigid flexible " +
        "tight free stuck full empty old young new ancient modern fresh wet dry dark bright " +
        "armed unarmed grizzled seasoned marine coastal urban rural wooden oak iron steel " +
        "copper brass stone scrap spare concerted"
      );

      // ---- 7. PHATIC SOCIAL PULSES (Tap 5 -> Sub-Threshold Q=0 Drain) ----
      addGroup(TAP_PHATIC, 0, 0, 0, 0, TOPO_DRAIN, 0,
        "hello hi hey greetings howdy welcome salutations thanks thank please okay ok " +
        "alright yes yeah yep sure cheers sorry pardon excuse bye goodbye farewell"
      );
      loadingCore = false;
      rebuildFlatStemTable();
    }

    loadBuiltInCore();

    var DETERMINER_SET = {
      "the": 1, "a": 1, "an": 1, "this": 1, "that": 1, "these": 1, "those": 1,
      "my": 1, "our": 1, "your": 1, "his": 1, "her": 1, "its": 1, "their": 1,
      "each": 1, "every": 1, "either": 1, "neither": 1, "any": 1, "some": 1,
      "all": 1, "both": 1, "many": 1, "most": 1, "few": 1, "several": 1, "another": 1
    };

    var MODAL_OR_INF_SET = {
      "to": 1, "can": 1, "could": 1, "will": 1, "would": 1, "shall": 1, "should": 1,
      "may": 1, "might": 1, "must": 1, "do": 1, "does": 1, "did": 1, "please": 1,
      "not": 1, "never": 1
    };

    var PREP_NON_TO = {
      "of": 1, "on": 1, "in": 1, "at": 1, "by": 1, "with": 1, "from": 1, "into": 1,
      "onto": 1, "across": 1, "through": 1, "under": 1, "beneath": 1, "over": 1,
      "between": 1, "around": 1, "against": 1, "toward": 1, "towards": 1, "via": 1,
      "for": 1, "without": 1, "inside": 1, "within": 1, "outside": 1, "along": 1,
      "underneath": 1, "upon": 1, "throughout": 1, "amid": 1, "amidst": 1, "near": 1
    };

    var FINITE_AUX_NEXT = {
      "is": 1, "are": 1, "was": 1, "were": 1, "has": 1, "have": 1, "had": 1,
      "can": 1, "will": 1, "must": 1, "shall": 1, "should": 1, "may": 1, "of": 1
    };

    function foldAscii(s) {
      return String(s || "")
        .replace(/[\u00e0-\u00e5]/g, "a")
        .replace(/[\u00e8-\u00eb]/g, "e")
        .replace(/[\u00ec-\u00ef]/g, "i")
        .replace(/[\u00f2-\u00f6]/g, "o")
        .replace(/[\u00f9-\u00fc]/g, "u")
        .replace(/\u00e7/g, "c")
        .replace(/\u00f1/g, "n");
    }

    // Morphological Stemmer: Irregulars -> Direct -> -ing/-ed/-ies/-es/-s
    function resolveStem(rawLw) {
      var lw = foldAscii(String(rawLw || "").toLowerCase());
      if (!lw) return { stem: "", code: -1, inflectedVerb: false, pluralNoun: false };
      if (irregulars[lw]) {
        var ir = irregulars[lw];
        var irCode = lookupFlatStem(ir);
        if (irCode !== -1) return { stem: ir, code: irCode, inflectedVerb: ir !== lw, pluralNoun: false };
        return { stem: ir, code: -1, inflectedVerb: ir !== lw, pluralNoun: false };
      }
      var directCode = lookupFlatStem(lw);
      if (directCode !== -1) return { stem: lw, code: directCode, inflectedVerb: false, pluralNoun: false };

      if (lw.length > 4 && lw.slice(-3) === "ing") {
        var b1 = lw.slice(0, -3);
        var cB1 = lookupFlatStem(b1);
        if (cB1 !== -1) return { stem: b1, code: cB1, inflectedVerb: true, pluralNoun: false };
        var cB1e = lookupFlatStem(b1 + "e");
        if (cB1e !== -1) return { stem: b1 + "e", code: cB1e, inflectedVerb: true, pluralNoun: false };
        if (b1.length > 2 && b1.charAt(b1.length - 1) === b1.charAt(b1.length - 2)) {
          var cB1d = lookupFlatStem(b1.slice(0, -1));
          if (cB1d !== -1) return { stem: b1.slice(0, -1), code: cB1d, inflectedVerb: true, pluralNoun: false };
        }
      }
      if (lw.length > 3 && lw.slice(-2) === "ed") {
        var b2 = lw.slice(0, -2);
        var cB2 = lookupFlatStem(b2);
        if (cB2 !== -1) return { stem: b2, code: cB2, inflectedVerb: true, pluralNoun: false };
        var cEd1 = lookupFlatStem(lw.slice(0, -1));
        if (cEd1 !== -1) return { stem: lw.slice(0, -1), code: cEd1, inflectedVerb: true, pluralNoun: false };
        if (b2.slice(-1) === "i") {
          var cB2y = lookupFlatStem(b2.slice(0, -1) + "y");
          if (cB2y !== -1) return { stem: b2.slice(0, -1) + "y", code: cB2y, inflectedVerb: true, pluralNoun: false };
        }
        if (b2.length > 2 && b2.charAt(b2.length - 1) === b2.charAt(b2.length - 2)) {
          var cB2d = lookupFlatStem(b2.slice(0, -1));
          if (cB2d !== -1) return { stem: b2.slice(0, -1), code: cB2d, inflectedVerb: true, pluralNoun: false };
        }
      }
      if (lw.length > 4 && lw.slice(-3) === "ies") {
        var yStem = lw.slice(0, -3) + "y";
        var cYs = lookupFlatStem(yStem);
        if (cYs !== -1) return { stem: yStem, code: cYs, inflectedVerb: false, pluralNoun: true };
      }
      // Check -s ("nodes"->"node", "planes"->"plane", "tapes"->"tape") BEFORE -es ("boxes"->"box", "watches"->"watch")
      var sibilantEs = lw.length > 4 && /(?:shes|ches|xes|zes|sses)$/.test(lw);
      if (!sibilantEs && lw.length > 3 && lw.slice(-1) === "s" && lw.slice(-2) !== "ss") {
        var sStem0 = lw.slice(0, -1);
        var cS0 = lookupFlatStem(sStem0);
        if (cS0 !== -1) return { stem: sStem0, code: cS0, inflectedVerb: false, pluralNoun: true };
      }
      if (lw.length > 4 && lw.slice(-2) === "es") {
        var esStem = lw.slice(0, -2);
        var cEs = lookupFlatStem(esStem);
        if (cEs !== -1) return { stem: esStem, code: cEs, inflectedVerb: false, pluralNoun: true };
      }
      if (sibilantEs && lw.length > 3 && lw.slice(-1) === "s") {
        var sStem1 = lw.slice(0, -1);
        if (stems[sStem1] !== undefined) return { stem: sStem1, code: stems[sStem1], inflectedVerb: false, pluralNoun: true };
      }
      return { stem: lw, code: -1, inflectedVerb: false, pluralNoun: false };
    }

    // Compositional Prefix & Hyphenated Head-Word Peeler
    function resolveCompositional(rawLw) {
      var lw = foldAscii(String(rawLw || "").toLowerCase());
      var direct = resolveStem(lw);
      if (direct.code >= 0) return direct;

      // 1. Hyphenated compound -> classify by rightmost head stem ("spool-valve" -> "valve", "circuit-breaker" -> "breaker")
      if (lw.indexOf("-") > 0) {
        var parts = lw.split("-");
        var head = parts[parts.length - 1];
        if (head && head.length >= 3) {
          var hRes = resolveStem(head);
          if (hRes.code >= 0) return hRes;
        }
      }

      // 2. Kinematic prefix algebra: un- / de- / dis- inverts mesh(=)/torque(+) -> lever(%)/diverge(-)
      var invPrefixes = ["un", "de", "dis"];
      for (var pi = 0; pi < invPrefixes.length; pi++) {
        var pfx = invPrefixes[pi];
        if (lw.length >= pfx.length + 4 && lw.slice(0, pfx.length) === pfx) {
          var base = resolveStem(lw.slice(pfx.length));
          if (base.code >= 0) {
            var d = unpackDesc(base.code);
            if (d.verbOp === 11 || d.verbOp === 12 || d.tap === TAP_DUAL) {
              return {
                stem: lw,
                inflectedVerb: base.inflectedVerb,
                pluralNoun: false,
                code: packDesc({
                  tap: TAP_VERB,
                  nounOp: 0,
                  verbOp: pfx === "un" ? 13 : 15,
                  motionId: pfx === "un" ? 11 : 16,
                  subRole: 3,
                  topoMask: d.topoMask,
                  castFlag: 0
                })
              };
            }
          }
        }
      }

      // 3. re- (cycle repeat), over- (clamp/hazard), co- (resonance mesh)
      if (lw.length >= 6 && lw.slice(0, 2) === "re") {
        var rBase = resolveStem(lw.slice(2));
        if (rBase.code >= 0) return rBase;
      }
      if (lw.length >= 8 && lw.slice(0, 4) === "over") {
        var oBase = resolveStem(lw.slice(4));
        if (oBase.code >= 0) {
          var od = unpackDesc(oBase.code);
          od.topoMask |= (TOPO_CLAMP | TOPO_HAZARD);
          return { stem: lw, code: packDesc(od), inflectedVerb: oBase.inflectedVerb, pluralNoun: oBase.pluralNoun };
        }
      }
      if (lw.length >= 6 && lw.slice(0, 2) === "co") {
        var cBase = resolveStem(lw.slice(2));
        if (cBase.code >= 0) {
          var cd = unpackDesc(cBase.code);
          cd.topoMask |= TOPO_RESON;
          return { stem: lw, code: packDesc(cd), inflectedVerb: cBase.inflectedVerb, pluralNoun: cBase.pluralNoun };
        }
      }
      return direct;
    }

    function subRoleLabel(opId, subIdx) {
      var list = SUBROLE_TABLE[opId];
      if (!list || !list.length) return "state_anchor";
      return list[subIdx < list.length ? subIdx : 0];
    }

    function reverseGloss(opId, subIdx) {
      var list = REVERSE_GLOSS[opId];
      if (!list || !list.length) return "node";
      return list[subIdx < list.length ? subIdx : 0];
    }

    // 3-Token Integer Stencil Disambiguator for Dual Noun/Verb Homographs & Phrasal Verbs
    function classifyInContext(prevLw, curLw, nextLw, ctx) {
      var opts = ctx || {};
      var pLw = foldAscii(String(prevLw || "").toLowerCase());
      var cLw = foldAscii(String(curLw || "").toLowerCase());
      var nLw = foldAscii(String(nextLw || "").toLowerCase());

      var inNP = Boolean(opts.inNounPhrase || opts.prevWasPoss || DETERMINER_SET[pLw] || (opts.hasPendingMod && !opts.passiveAux));

      // 1. Check 2-word Phrasal Verb lookahead first (when not inside a determiner/modifier Noun Phrase)
      if (!inNP && nLw) {
        var baseCur = resolveStem(cLw);
        var candStem = baseCur.stem || cLw;
        var phKey = candStem + "_" + nLw;
        if (phrasals[phKey] !== undefined) {
          var phD = unpackDesc(phrasals[phKey]);
          return {
            matched: true,
            consumedNext: true,
            kind: "verb",
            op: phD.verbOp,
            subRole: phD.subRole,
            label: subRoleLabel(phD.verbOp, phD.subRole),
            motionId: phD.motionId,
            topoMask: phD.topoMask,
            castFlag: phD.castFlag || 0,
            tap: TAP_VERB
          };
        }
      }

      var res = resolveCompositional(cLw);
      if (res.code < 0) return { matched: false };
      var d = unpackDesc(res.code);

      if (d.tap === TAP_MOD || d.tap === TAP_PHATIC || d.tap === TAP_CONN) {
        return {
          matched: true,
          consumedNext: false,
          kind: d.tap === TAP_MOD ? "mod" : (d.tap === TAP_PHATIC ? "phatic" : "conn"),
          op: 0,
          subRole: 0,
          label: "",
          motionId: 0,
          topoMask: d.topoMask,
          castFlag: d.castFlag,
          tap: d.tap
        };
      }

      var chooseVerb = (d.tap === TAP_VERB);
      if (d.tap === TAP_VERB) {
        // Guard against nominalized verb inside an active determiner/modifier Noun Phrase ("the climb", "a run", "an open valley")
        if (inNP && !res.inflectedVerb) {
          return { matched: false };
        }
      } else if (d.tap === TAP_DUAL) {
        var nounVotes = 0;
        var verbVotes = 0;
        if (inNP) nounVotes += 4;
        if (opts.prevWasPoss || DETERMINER_SET[pLw]) nounVotes += 3;
        if (PREP_NON_TO[pLw] && !res.inflectedVerb) nounVotes += 3;
        if (FINITE_AUX_NEXT[nLw] || opts.nextIsVerb) nounVotes += 3;
        if (opts.clauseHasVerb && !MODAL_OR_INF_SET[pLw] && !opts.passiveAux && !res.inflectedVerb && !opts.afterConj) {
          nounVotes += 2;
        }

        if (MODAL_OR_INF_SET[pLw]) verbVotes += 5;
        if (opts.atClauseStart && !DETERMINER_SET[nLw]) verbVotes += 2;
        if (!inNP && (DETERMINER_SET[nLw] || opts.nextStartsArg)) verbVotes += 3;
        if (res.inflectedVerb && !inNP) verbVotes += 3;
        if (!inNP && opts.subjectSeen && !opts.clauseHasVerb && !PREP_NON_TO[pLw]) verbVotes += 3;
        if (!inNP && opts.afterConj && (DETERMINER_SET[nLw] || opts.nextStartsArg || res.inflectedVerb)) verbVotes += 3;

        chooseVerb = (verbVotes > nounVotes);
      }

      if (chooseVerb && d.verbOp >= 11) {
        var vSub = (d.tap === TAP_DUAL && dualVerbSub[res.stem] !== undefined)
          ? dualVerbSub[res.stem]
          : d.subRole;
        return {
          matched: true,
          consumedNext: false,
          kind: "verb",
          op: d.verbOp,
          subRole: vSub,
          label: subRoleLabel(d.verbOp, vSub),
          motionId: d.motionId,
          topoMask: d.topoMask,
          castFlag: d.castFlag,
          tap: TAP_VERB,
          pluralNoun: false,
          inflectedVerb: Boolean(res.inflectedVerb)
        };
      }

      return {
        matched: true,
        consumedNext: false,
        kind: "noun",
        op: d.nounOp || 3,
        subRole: d.subRole,
        label: subRoleLabel(d.nounOp || 3, d.subRole),
        motionId: d.motionId,
        topoMask: d.topoMask,
        castFlag: d.castFlag,
        tap: TAP_NOUN,
        pluralNoun: Boolean(res.pluralNoun),
        inflectedVerb: Boolean(res.inflectedVerb)
      };
    }

    var activeAtlas = null;
    var enabledAtlasPacks = Object.create(null);

    function applyRawTable(tableObj, allowCoreOverride) {
      if (!tableObj || typeof tableObj !== "object") return;
      var fromOverlay = !allowCoreOverride;
      if (tableObj.stems && typeof tableObj.stems === "object") {
        var sKeys = Object.keys(tableObj.stems);
        for (var i = 0; i < sKeys.length; i++) {
          var k = foldAscii(sKeys[i].toLowerCase().trim());
          var val = tableObj.stems[sKeys[i]];
          if (!k) continue;
          // Do not let WordNet verbal-noun gerunds ("writing", "running") shadow curated core verb stems
          if (fromOverlay && k.length > 4 && k.slice(-3) === "ing") {
            var gBase = k.slice(0, -3);
            if (coreLocked[gBase] || coreLocked[gBase + "e"] ||
                (gBase.length > 2 && gBase.charAt(gBase.length - 1) === gBase.charAt(gBase.length - 2) && coreLocked[gBase.slice(0, -1)])) {
              continue;
            }
          }
          var specObj = typeof val === "number" ? unpackDesc(val | 0) : val;
          var existed = stems[k] !== undefined;
          mergeStemEntry(k, specObj, fromOverlay);
          if (!existed && stems[k] !== undefined) customOverlayCount++;
        }
      }
      if (tableObj.phrasals && typeof tableObj.phrasals === "object") {
        var pKeys = Object.keys(tableObj.phrasals);
        for (var p = 0; p < pKeys.length; p++) {
          var pk = foldAscii(pKeys[p].toLowerCase().trim());
          var pv = tableObj.phrasals[pKeys[p]];
          if (pk) phrasals[pk] = typeof pv === "number" ? (pv | 0) : packDesc(pv);
        }
      }
      if (tableObj.irregulars && typeof tableObj.irregulars === "object") {
        var iKeys = Object.keys(tableObj.irregulars);
        for (var r = 0; r < iKeys.length; r++) {
          var ik = foldAscii(iKeys[r].toLowerCase().trim());
          if (ik) irregulars[ik] = foldAscii(String(tableObj.irregulars[iKeys[r]]).toLowerCase().trim());
        }
      }
      rebuildFlatStemTable();
    }

    function getAtlasPacks() {
      if (!activeAtlas || !activeAtlas.packs) return [];
      var order = Array.isArray(activeAtlas.packOrder) ? activeAtlas.packOrder : Object.keys(activeAtlas.packs);
      var out = [];
      for (var i = 0; i < order.length; i++) {
        var pid = order[i];
        var pk = activeAtlas.packs[pid];
        if (!pk) continue;
        out.push({
          id: pid,
          title: pk.title || pid,
          category: pk.category || "domain",
          description: pk.description || "",
          stemCount: pk.stems ? Object.keys(pk.stems).length : 0,
          phrasalCount: pk.phrasals ? Object.keys(pk.phrasals).length : 0,
          irregularCount: pk.irregulars ? Object.keys(pk.irregulars).length : 0,
          enabled: Boolean(enabledAtlasPacks[pid])
        });
      }
      return out;
    }

    function stats() {
      var ap = getAtlasPacks();
      var enabledCnt = 0;
      for (var i = 0; i < ap.length; i++) if (ap[i].enabled) enabledCnt++;
      return {
        stemCount: Object.keys(stems).length,
        phrasalCount: Object.keys(phrasals).length,
        irregularCount: Object.keys(irregulars).length,
        customOverlayCount: customOverlayCount,
        hasAtlas: activeAtlas !== null,
        atlasTitle: activeAtlas ? (activeAtlas.title || "DQF Master Lexicon Atlas") : "",
        atlasTotalPacks: ap.length,
        atlasEnabledPacks: enabledCnt
      };
    }

    function rebuildFromActiveAtlas() {
      stems = Object.create(null);
      dualVerbSub = Object.create(null);
      coreLocked = Object.create(null);
      phrasals = Object.create(null);
      irregulars = Object.create(null);
      customOverlayCount = 0;
      loadBuiltInCore();
      if (activeAtlas && activeAtlas.packs) {
        var order = Array.isArray(activeAtlas.packOrder) ? activeAtlas.packOrder : Object.keys(activeAtlas.packs);
        for (var i = 0; i < order.length; i++) {
          var pid = order[i];
          if (enabledAtlasPacks[pid] && activeAtlas.packs[pid]) {
            applyRawTable(activeAtlas.packs[pid]);
          }
        }
      }
      return stats();
    }

    function setAtlasPacks(packIdsArray) {
      if (!activeAtlas || !activeAtlas.packs) return stats();
      enabledAtlasPacks = Object.create(null);
      var arr = Array.isArray(packIdsArray) ? packIdsArray : [];
      for (var i = 0; i < arr.length; i++) {
        var pid = String(arr[i] || "");
        if (activeAtlas.packs[pid]) enabledAtlasPacks[pid] = 1;
      }
      return rebuildFromActiveAtlas();
    }

    var optPortResolver = null;

    // Export / Import External Dictionary JSON (Sealed with wire.lz62_bundle Chiral16 when available)
    function exportExternalBundle() {
      var payload = {
        format: "dqf.kinematic_lexicon.v1",
        stems: stems,
        phrasals: phrasals,
        irregulars: irregulars
      };
      var bPort = optPortResolver ? optPortResolver("wire.lz62_bundle") : null;
      if (bPort && typeof bPort.encode === "function") {
        return bPort.encode(payload);
      }
      return payload;
    }

    function loadExternalBundle(bundleOrObj, mergeMode, optEnabledPacks) {
      var data = bundleOrObj;
      var bPort = optPortResolver ? optPortResolver("wire.lz62_bundle") : null;
      if (data && typeof data === "object" && (data.v === 1 || data.v === 2) && data.t !== undefined && bPort && bPort.ops && typeof bPort.ops.unpack === "function") {
        data = bPort.ops.unpack(data).value;
      }
      if (data && typeof data === "object" && data.packs && typeof data.packs === "object") {
        activeAtlas = data;
        var initIds = Array.isArray(optEnabledPacks)
          ? optEnabledPacks
          : (Array.isArray(data.defaultPacks) ? data.defaultPacks : Object.keys(data.packs));
        return setAtlasPacks(initIds);
      }
      if (!data || typeof data !== "object" || !data.stems) {
        throw new Error("Invalid external DQF lexicon JSON (expected stems or packs table).");
      }
      if (!mergeMode) {
        activeAtlas = null;
        enabledAtlasPacks = Object.create(null);
        stems = Object.create(null);
        dualVerbSub = Object.create(null);
        coreLocked = Object.create(null);
        phrasals = Object.create(null);
        irregulars = Object.create(null);
        customOverlayCount = 0;
      }
      applyRawTable(data, true);
      return stats();
    }

    function resetToBuiltIn() {
      activeAtlas = null;
      enabledAtlasPacks = Object.create(null);
      stems = Object.create(null);
      dualVerbSub = Object.create(null);
      coreLocked = Object.create(null);
      phrasals = Object.create(null);
      irregulars = Object.create(null);
      customOverlayCount = 0;
      loadBuiltInCore();
      return stats();
    }

    var lexiconBrick = {
      id: "dqf.kinematic_lexicon",
      requires: [],
      optional: ["wire.lz62_bundle"],
      doc: {
        summary: "29-bit Int32 10-Noun / 5-Verb kinematic stem classifier (1,889 built-in + 6-pack 7,801-stem Master Atlas).",
        in: "English token / sentence stream",
        out: "classified 15-opcode + 68-sub-role kinematic token descriptors",
        guards: ["Recompute subsetMask dynamically in applySubsetMask so live lexicon subset toggles reflect immediately in stats and classification."]
      },
      TAP_NOUN: TAP_NOUN,
      TAP_CONN: TAP_CONN,
      TAP_MOD: TAP_MOD,
      TAP_VERB: TAP_VERB,
      TAP_DUAL: TAP_DUAL,
      TAP_PHATIC: TAP_PHATIC,
      TOPO_STEALTH: TOPO_STEALTH,
      TOPO_TRANSIT: TOPO_TRANSIT,
      TOPO_HAZARD: TOPO_HAZARD,
      TOPO_CLAMP: TOPO_CLAMP,
      TOPO_PURSUIT: TOPO_PURSUIT,
      TOPO_RESON: TOPO_RESON,
      TOPO_DRAIN: TOPO_DRAIN,
      TOPO_RUPTURE: TOPO_RUPTURE,
      SUBROLE_TABLE: SUBROLE_TABLE,
      REVERSE_GLOSS: REVERSE_GLOSS,
      encode: packDesc,
      decode: unpackDesc,
      resolveStem: resolveStem,
      resolveCompositional: resolveCompositional,
      classifyInContext: classifyInContext,
      subRoleLabel: subRoleLabel,
      reverseGloss: reverseGloss,
      stats: stats,
      atlasPacks: getAtlasPacks,
      setAtlasPacks: setAtlasPacks,
      exportBundle: exportExternalBundle,
      loadBundle: loadExternalBundle,
      resetBuiltIn: resetToBuiltIn,
      lookupFlatStem: lookupFlatStem,
      packFlatTrie: packFlatTrie,
      loadFlatTrie: loadFlatTrie,
      ops: {
        resolveStem: resolveStem,
        resolveCompositional: resolveCompositional,
        classifyInContext: classifyInContext,
        subRoleLabel: subRoleLabel,
        reverseGloss: reverseGloss,
        stats: stats,
        atlasPacks: getAtlasPacks,
        setAtlasPacks: setAtlasPacks,
        exportBundle: exportExternalBundle,
        loadBundle: loadExternalBundle,
        resetBuiltIn: resetToBuiltIn,
        lookupFlatStem: lookupFlatStem,
        packFlatTrie: packFlatTrie,
        loadFlatTrie: loadFlatTrie
      },
      verify: function () {
        var sample = {
          tap: TAP_DUAL, nounOp: 4, verbOp: 15, motionId: 5,
          subRole: 2, topoMask: TOPO_CLAMP | TOPO_HAZARD, castFlag: CAST_RIVAL
        };
        var packed = packDesc(sample);
        var unp = unpackDesc(packed);
        if (unp.tap !== sample.tap || unp.nounOp !== 4 || unp.verbOp !== 15 ||
            unp.motionId !== 5 || unp.subRole !== 2 || unp.topoMask !== 12 || unp.castFlag !== 3) {
          return false;
        }
        var st = stats();
        if (st.stemCount < 1100 || st.phrasalCount < 80 || st.irregularCount < 100) return false;
        var flatSnap = packFlatTrie();
        if (flatSnap.stemCount !== st.stemCount || lookupFlatStem("valve") !== stems.valve || lookupFlatStem("__nonexistent_dqf_stem__") !== -1) {
          return false;
        }

        // Phrasal lookahead checks: "bleed off" -> diverge(-) + vent(13), "touch down" -> mesh(=) + anchor(1)
        var ph = classifyInContext("to", "bleed", "off", {});
        var td = classifyInContext("to", "touch", "down", {});
        if (!ph.matched || !ph.consumedNext || ph.op !== 15 || ph.motionId !== 13) return false;
        if (!td.matched || !td.consumedNext || td.op !== 11 || td.motionId !== 1) return false;

        // 3-token Dual N/V disambiguation, lattice-joined homographs (record/board/bend), & dualVerbSub
        var asNoun = classifyInContext("the", "clamp", "of", {});
        var asVerb = classifyInContext("to", "clamp", "the", {});
        var impOpen = classifyInContext("", "open", "the", { atClauseStart: true });
        var recObj = classifyInContext("writing", "records", "to", { clauseHasVerb: true });
        var bendNP = classifyInContext("mountain", "bend", "while", { inNounPhrase: true });
        var drainN = classifyInContext("open", "drain", "and", { inNounPhrase: true });
        var drainV = classifyInContext("valves", "drain", "heat", { subjectSeen: true, clauseHasVerb: false, nextStartsArg: true });
        if (asNoun.kind !== "noun" || asNoun.op !== 4) return false;
        if (asVerb.kind !== "verb" || asVerb.op !== 15) return false;
        if (impOpen.kind !== "verb" || impOpen.op !== 13 || impOpen.subRole !== 3) return false;
        if (recObj.kind !== "noun" || recObj.op !== 3) return false;
        if (bendNP.kind !== "noun" || bendNP.op !== 4) return false;
        if (drainN.kind !== "noun" || drainN.op !== 10 || drainN.subRole !== 0) return false;
        if (drainV.kind !== "verb" || drainV.op !== 15 || drainV.subRole !== 2) return false;

        // Hyphenated compound & compositional prefix algebra ("spool-valve", "unweld", "deconstruct", "uncouple")
        var comp = classifyInContext("the", "spool-valve", "at", {});
        var prefUn = classifyInContext("to", "unweld", "the", {});
        var prefDe = classifyInContext("to", "deconstruct", "the", {});
        var directUnc = classifyInContext("to", "uncouple", "the", {});
        if (!comp.matched || comp.op !== 4 || comp.subRole !== 2) return false;
        if (!prefUn.matched || prefUn.kind !== "verb" || prefUn.op !== 13 || prefUn.motionId !== 11) return false;
        if (!prefDe.matched || prefDe.kind !== "verb" || prefDe.op !== 15 || prefDe.motionId !== 16) return false;
        if (!directUnc.matched || directUnc.kind !== "verb" || directUnc.op !== 15 || directUnc.motionId !== 16) return false;

        // Irregular morphology checks
        if (resolveStem("lit").stem !== "light" || resolveStem("rode").stem !== "ride") return false;

        // Verify multi-pack Master Atlas subset selection & clean restore when no atlas was pre-loaded
        if (!st.hasAtlas) {
          var miniAtlas = {
            format: "dqf.kinematic_lexicon.atlas.v1",
            packOrder: ["p_chem", "p_scifi"],
            defaultPacks: ["p_chem"],
            packs: {
              p_chem: { title: "Chem", stems: { "__test_enantiomer__": packDesc({ tap: TAP_NOUN, nounOp: 2, subRole: 0 }) } },
              p_scifi: { title: "SciFi", stems: { "__test_hyperdrive__": packDesc({ tap: TAP_NOUN, nounOp: 3, subRole: 2 }) } }
            }
          };
          loadExternalBundle(miniAtlas, true);
          if (resolveStem("__test_enantiomer__").code < 0 || resolveStem("__test_hyperdrive__").code >= 0) {
            resetToBuiltIn();
            return false;
          }
          setAtlasPacks(["p_scifi"]);
          if (resolveStem("__test_enantiomer__").code >= 0 || resolveStem("__test_hyperdrive__").code < 0) {
            resetToBuiltIn();
            return false;
          }
          resetToBuiltIn();
          if (stats().stemCount !== st.stemCount) return false;
        }

        // Sealed Chiral16 bundle round-trip when wire.lz62_bundle is present and no custom atlas is active
        var bPortChk = optPortResolver ? optPortResolver("wire.lz62_bundle") : null;
        if (bPortChk && !stats().hasAtlas) {
          var bnd = exportExternalBundle();
          var beforeCnt = st.stemCount;
          loadExternalBundle(bnd, true);
          if (stats().stemCount !== beforeCnt) return false;
          customOverlayCount = 0;
        }
        return true;
      }
    };

    var lexiconOps = {
      TAP_NOUN: TAP_NOUN,
      TAP_CONN: TAP_CONN,
      TAP_MOD: TAP_MOD,
      TAP_VERB: TAP_VERB,
      TAP_DUAL: TAP_DUAL,
      TAP_PHATIC: TAP_PHATIC,
      TOPO_STEALTH: TOPO_STEALTH,
      TOPO_TRANSIT: TOPO_TRANSIT,
      TOPO_HAZARD: TOPO_HAZARD,
      TOPO_CLAMP: TOPO_CLAMP,
      TOPO_PURSUIT: TOPO_PURSUIT,
      TOPO_RESON: TOPO_RESON,
      TOPO_DRAIN: TOPO_DRAIN,
      TOPO_RUPTURE: TOPO_RUPTURE,
      SUBROLE_TABLE: SUBROLE_TABLE,
      REVERSE_GLOSS: REVERSE_GLOSS,
      encode: packDesc,
      decode: unpackDesc,
      resolveStem: resolveStem,
      resolveCompositional: resolveCompositional,
      classifyInContext: classifyInContext,
      subRoleLabel: subRoleLabel,
      reverseGloss: reverseGloss,
      stats: stats,
      atlasPacks: getAtlasPacks,
      setAtlasPacks: setAtlasPacks,
      exportBundle: exportExternalBundle,
      loadBundle: loadExternalBundle,
      resetBuiltIn: resetToBuiltIn,
      lookupFlatStem: lookupFlatStem,
      packFlatTrie: packFlatTrie,
      loadFlatTrie: loadFlatTrie
    };
    lexiconBrick.ops = lexiconOps;

    DQF.defineBrick({
      id: "dqf.kinematic_lexicon",
      requires: [],
      optional: ["wire.lz62_bundle"],
      legacyAlias: "lexicon",
      doc: lexiconBrick.doc,
      datum: function () { return [0, 0]; },
      create: function (ports) {
        optPortResolver = ports.optional;
        return lexiconBrick;
      }
    }, install_kinematic_lexicon);
    return DQF;
  }

  if (root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_kinematic_lexicon);
  }
  if (root.DQF) root.DQF.install_kinematic_lexicon = install_kinematic_lexicon;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_kinematic_lexicon: install_kinematic_lexicon };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
