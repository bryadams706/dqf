#!/usr/bin/env python3
"""
mine_kinematic_lexicon.py — Deterministic Zero-Float Kinematic Lexicon Atlas Miner.

Mines Princeton WordNet 3.0 (/usr/share/wordnet) intersected with SemCor sense counts,
hunspell-en-us, and the 3-repository DQF workspace vocabulary to produce a single
Chiral16-sealed Master Lexicon Atlas (`lexicons/dqf_master_lexicon_atlas.json`)
partitioned into 6 selectable domain/genre subsets:

  1. general_narrative — High-frequency general English verbs, phrasals, irregulars & narrative nouns
  2. modern_adventure  — Modern adventure, thriller, transit, tactical & legal/custodial vocabulary
  3. sci_fi            — Sci-fi, orbital mechanics, spacecraft, cybernetics & telemetry vocabulary
  4. fantasy           — Fantasy, mythic, medieval siegecraft, wards, relics & guild vocabulary
  5. chemistry         — Chemistry, chirality, stereochemistry, molecular bio & antimicrobials
  6. physics_ece       — Physics, kinematics, waveguides, acoustics, DSP, spintronics & RTL/FPGA

Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import pathlib
import re
import subprocess
import sys
from typing import Any, Dict, List, Set, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build_standalone  # noqa: E402
import dqf_static_audit  # noqa: E402

WORDNET_DIR = pathlib.Path("/usr/share/wordnet")
HUNSPELL_DIC = pathlib.Path("/usr/share/hunspell/en_US.dic")

# 29-Bit Positive Int32 Descriptor Constants (exact match with src/kinematic_lexicon.js)
TAP_NOUN = 0
TAP_VERB = 3
TAP_DUAL = 4

TOPO_STEALTH = 1
TOPO_TRANSIT = 2
TOPO_HAZARD = 4
TOPO_CLAMP = 8
TOPO_PURSUIT = 16
TOPO_RESON = 32
TOPO_DRAIN = 64
TOPO_RUPTURE = 128

CAST_NONE = 0
CAST_DYAD = 1
CAST_CREW = 2
CAST_RIVAL = 3

VALID_PARTICLES: Set[str] = {
    "up", "down", "in", "out", "on", "off", "over", "away", "back",
    "through", "around", "aside", "along", "across", "under", "by",
    "into", "onto", "with", "from", "to", "together", "apart",
    "forward", "ahead", "open", "shut", "free", "loose", "clear",
}

# Hard stopword & function-word fence (never emit into external stems)
STOPWORD_FENCE: Set[str] = {
    "a", "an", "the", "this", "that", "these", "those", "my", "our", "your", "his", "her",
    "its", "their", "theirs", "ours", "yours", "mine", "hers", "i", "me", "we", "us", "you",
    "he", "him", "she", "they", "them", "it", "one", "ones", "two", "three", "four", "five",
    "six", "seven", "eight", "nine", "ten", "first", "second", "third", "all", "both", "each",
    "every", "either", "neither", "nor", "no", "none", "nobody", "nothing", "someone",
    "somebody", "everyone", "everybody", "anyone", "anybody", "anything", "something",
    "everything", "any", "some", "many", "most", "more", "less", "least", "few", "several",
    "such", "other", "others", "another", "own", "else", "same", "different", "various",
    "certain", "particular", "whole", "entire", "only", "just", "even", "also", "too", "very",
    "quite", "rather", "almost", "nearly", "enough", "still", "yet", "already", "always",
    "never", "ever", "often", "sometimes", "usually", "soon", "now", "then", "here", "there",
    "where", "when", "whenever", "while", "whilst", "although", "though", "unless", "until",
    "till", "before", "after", "once", "since", "because", "if", "whether", "provided",
    "what", "how", "why", "who", "whom", "whose", "which", "wherever", "whatever", "whoever",
    "of", "on", "in", "at", "by", "with", "without", "from", "to", "into", "onto", "across",
    "through", "throughout", "under", "underneath", "beneath", "over", "above", "below",
    "between", "among", "amongst", "around", "about", "against", "toward", "towards", "via",
    "for", "during", "within", "inside", "outside", "behind", "beside", "besides", "along",
    "alongside", "amid", "amidst", "beyond", "near", "nearby", "off", "out", "up", "down",
    "back", "away", "apart", "aside", "aboard", "ahead", "forward", "backward", "north",
    "south", "east", "west", "left", "right", "and", "or", "but", "so", "than", "as", "like",
    "unlike", "despite", "except", "instead", "am", "is", "are", "was", "were", "be", "been",
    "being", "do", "does", "did", "done", "doing", "have", "has", "had", "having", "shall",
    "should", "will", "would", "can", "could", "cannot", "may", "might", "must", "ought",
    "need", "dare", "used", "let", "lets", "not", "yes", "yeah", "yep", "nope", "okay", "ok",
    "please", "thanks", "thank", "hello", "hi", "hey", "bye", "goodbye", "welcome", "sorry",
    "good", "bad", "great", "small", "big", "large", "little", "old", "young", "new", "long",
    "short", "high", "low", "far", "early", "late", "hard", "soft", "fast", "slow", "true",
    "false", "real", "sure", "able", "unable", "likely", "unlikely", "possible", "impossible",
    "ago", "per", "etc", "non", "pre", "post", "sub", "pro", "anti", "mid", "semi", "multi",
}


def pack_desc(
    tap: int,
    noun_op: int = 0,
    verb_op: int = 0,
    motion_id: int = 0,
    sub_role: int = 0,
    topo_mask: int = 0,
    cast_flag: int = 0,
) -> int:
    return (
        (tap & 7)
        | ((noun_op & 15) << 3)
        | ((verb_op & 15) << 7)
        | ((motion_id & 31) << 11)
        | ((sub_role & 7) << 16)
        | ((topo_mask & 255) << 19)
        | ((cast_flag & 3) << 27)
    )


def extract_builtin_core_words(js_path: pathlib.Path) -> Tuple[Set[str], Set[str], Set[str]]:
    pack_js = js_path.parent.parent / "packs" / "kinematic_lexicon_data.pack.js"
    if pack_js.is_file():
        probe = (
            "require('./src/siso_bus.js');"
            "require('./src/lz62_bundle.js');"
            "require('./packs/kinematic_lexicon_data.pack.js');"
            "const d = globalThis.DQF.getData('data.kinematic_lexicon');"
            "process.stdout.write(JSON.stringify({"
            "  stems: Object.keys(d.stems || {}),"
            "  phrasals: Object.keys(d.phrasals || {}),"
            "  irregulars: Object.keys(d.irregulars || {})"
            "}));"
        )
        out = json.loads(subprocess.check_output(["node", "-e", probe], cwd=str(js_path.parent.parent), text=True))
        return set(out["stems"]), set(out["phrasals"]), set(out["irregulars"])
    raw = js_path.read_text(encoding="utf-8")
    body = raw[raw.index("function loadBuiltInCore()") : raw.index("loadBuiltInCore();")]
    strings = re.findall(r'"([^"]+)"', body)
    core_stems: Set[str] = set()
    core_phrasals: Set[str] = set()
    core_irregs: Set[str] = set()
    for s in strings:
        for tok in s.split(" "):
            if not tok:
                continue
            if ":" in tok:
                kv = tok.split(":")
                if len(kv) == 2:
                    core_irregs.add(kv[0])
            elif "_" in tok:
                core_phrasals.add(tok)
            else:
                core_stems.add(tok)
    return core_stems, core_phrasals, core_irregs


def extract_forbidden_existing_sets(repo_root: pathlib.Path) -> Set[str]:
    fence = set(STOPWORD_FENCE)
    bp_pack = repo_root / "packs" / "bare_prose_data.pack.js"
    if bp_pack.is_file():
        probe = (
            "require('./src/siso_bus.js');"
            "require('./src/lz62_bundle.js');"
            "require('./packs/bare_prose_data.pack.js');"
            "const d = globalThis.DQF.getData('data.bare_prose');"
            "const keys = [].concat("
            "  Object.keys(d.BANNED_MAP || {}),"
            "  Object.keys(d.COMMON_STARTERS || {}),"
            "  Object.keys(d.PHATIC_SET || {})"
            ");"
            "process.stdout.write(JSON.stringify(keys));"
        )
        for k in json.loads(subprocess.check_output(["node", "-e", probe], cwd=str(repo_root), text=True)):
            fence.add(str(k))
    for rel in ("src/wire_ecc.js", "src/bare_prose.js"):
        p = repo_root / rel
        if not p.exists():
            continue
        txt = p.read_text(encoding="utf-8")
        for m in re.finditer(
            r"var\s+(?:NEG_WORDS|COND_WORDS|WH_WORDS|COLLAB_WORDS|DETERMINERS|KEPT_PREPS|CONNECTORS|MODIFIERS|COMMON_STARTERS|PHATIC_SET|BANNED_MAP)\s*=\s*\{([\s\S]*?)\};",
            txt,
        ):
            for k in re.findall(r'"([a-z0-9_-]+)"\s*:', m.group(1)):
                fence.add(k)
    return fence


def load_hunspell_words() -> Set[str]:
    valid: Set[str] = set()
    if not HUNSPELL_DIC.exists():
        return valid
    lines = HUNSPELL_DIC.read_text(encoding="utf-8", errors="ignore").splitlines()
    for ln in lines[1:]:
        w = ln.split("/")[0].strip()
        if w.islower() and w.isalpha() and 3 <= len(w) <= 18:
            valid.add(w)
    return valid


def collect_dqf_repo_vocab(base_dir: pathlib.Path) -> Dict[str, Set[str]]:
    vocab: Dict[str, Set[str]] = {"core": set(), "research": set()}
    for repo_name, bucket in (("dqf-private", "core"), ("dqf-research", "research")):
        rpath = base_dir / repo_name
        if not rpath.exists():
            continue
        for p in rpath.rglob("*"):
            if not p.is_file() or ".git" in p.parts:
                continue
            if p.suffix.lower() not in {".md", ".txt", ".html", ".js", ".py", ".csv"}:
                continue
            txt = p.read_text(encoding="utf-8", errors="ignore")
            for w in re.findall(r"\b[a-z]{4,18}\b", txt.lower()):
                vocab[bucket].add(w)
    return vocab


def load_semcor_counts() -> Dict[str, int]:
    counts: Dict[str, int] = {}
    cnt_path = WORDNET_DIR / "cntlist.rev"
    if not cnt_path.exists():
        return counts
    for ln in cnt_path.read_text(encoding="utf-8", errors="ignore").splitlines():
        parts = ln.strip().split(" ")
        if len(parts) != 3:
            continue
        skey, _snum, cnt_s = parts
        lemma = skey.split("%")[0].lower()
        pos_code = skey.split("%")[1][0] if "%" in skey else ""
        try:
            c = int(cnt_s)
        except ValueError:
            continue
        key = f"{pos_code}:{lemma}"
        counts[key] = counts.get(key, 0) + c
    return counts


def parse_wordnet_synsets(
    filename: str, opt_lines: List[str] | None = None
) -> Tuple[Dict[str, Tuple[int, str, List[str]]], Dict[str, List[Tuple[int, str]]]]:
    """Returns (synset_offset -> (lex_filenum, gloss, hypernym_offsets), lemma -> [(lex_filenum, gloss), ...])."""
    by_offset: Dict[str, Tuple[int, str, List[str]]] = {}
    lemma_map: Dict[str, List[Tuple[int, str]]] = {}
    lines = opt_lines if opt_lines is not None else (WORDNET_DIR / filename).read_text(encoding="utf-8", errors="ignore").splitlines()
    for ln in lines:
        if not ln or ln.startswith("  "):
            continue
        bar_idx = ln.find("|")
        if bar_idx < 0:
            continue
        head = ln[:bar_idx].strip().split(" ")
        gloss = ln[bar_idx + 1 :].strip().lower()
        offset = head[0]
        lex_fnum = int(head[1])
        w_cnt = int(head[3], 16)
        # Extract WordNet '@' / '@i' hypernym target synset offsets after the word-sense pairs
        ptr_base = 4 + 2 * w_cnt
        hyper_offs: List[str] = []
        if ptr_base < len(head):
            try:
                p_cnt = int(head[ptr_base])
                cur = ptr_base + 1
                for _ in range(p_cnt):
                    if cur + 3 < len(head):
                        psym, poff = head[cur], head[cur + 1]
                        if psym in ("@", "@i"):
                            hyper_offs.append(poff)
                    cur += 4
            except ValueError:
                pass
        by_offset[offset] = (lex_fnum, gloss, hyper_offs)
        for i in range(w_cnt):
            raw_lemma = head[4 + 2 * i]
            # Strictly reject capitalized proper nouns / taxonomic Latin genera
            if not raw_lemma or any(ch.isupper() for ch in raw_lemma):
                continue
            lemma = raw_lemma.lower()
            if lemma not in lemma_map:
                lemma_map[lemma] = []
            lemma_map[lemma].append((lex_fnum, gloss))
    return by_offset, lemma_map


def enrich_synset_hypernym_glosses(
    by_offset: Dict[str, Tuple[int, str, List[str]]], max_hops: int = 3
) -> Dict[str, Tuple[int, str]]:
    """Appends up to max_hops of WordNet '@' hypernym ancestor glosses so specific hyponyms
    (e.g. 'portcullis' -> 'gate' -> 'movable barrier') inherit physical Rosetta kinematics instead of hitting fallback Op 3."""
    enriched: Dict[str, Tuple[int, str]] = {}
    for off, (lf, base_gloss, hypers) in by_offset.items():
        parts = [base_gloss]
        frontier = list(hypers[:2])
        seen = {off}
        hops = 0
        while frontier and hops < max_hops:
            nxt: List[str] = []
            for h_off in frontier:
                if h_off in seen or h_off not in by_offset:
                    continue
                seen.add(h_off)
                _hlf, h_gloss, h_hypers = by_offset[h_off]
                parts.append(h_gloss)
                if h_hypers:
                    nxt.append(h_hypers[0])
            frontier = nxt
            hops += 1
        enriched[off] = (lf, " ; ".join(parts))
    return enriched


def parse_wordnet_index_ordered(
    index_file: str, syn_by_offset: Dict[str, Tuple[int, str]]
) -> Dict[str, Tuple[int, List[Tuple[int, str]]]]:
    """Returns lemma -> (sense_count, ordered [(lex_filenum, gloss)] with primary sense first!)."""
    out: Dict[str, Tuple[int, List[Tuple[int, str]]]] = {}
    fpath = WORDNET_DIR / index_file
    for ln in fpath.read_text(encoding="utf-8", errors="ignore").splitlines():
        if not ln or ln.startswith("  "):
            continue
        parts = ln.strip().split(" ")
        lemma = parts[0]
        sense_cnt = int(parts[2])
        p_cnt = int(parts[3])
        # After lemma, pos, synset_cnt, p_cnt, [ptr_symbol...], sense_cnt, tagsense_cnt, [synset_offset...]
        offsets = parts[4 + p_cnt + 2 :]
        ordered: List[Tuple[int, str]] = []
        for off in offsets:
            if off in syn_by_offset:
                ordered.append(syn_by_offset[off])
        if ordered:
            out[lemma] = (sense_cnt, ordered)
    return out


def classify_verb_kinematics(lemma: str, lf: int, gloss: str) -> Tuple[int, int, int, int]:
    """Maps a verb (lemma, WordNet lex_filenum, primary gloss) -> (verbOp 11..15, motionId 1..18, subRole 0..5, topoMask)."""
    g = gloss
    # 1. Stealth / evade / infiltrate -> LEVER(%) slip (13, mot=6, sub=4)
    if any(k in g for k in ("stealth", "secretly", "sneak", "evade", "elude", "camouflage", "smuggle", "lurk")):
        return (13, 6, 4, TOPO_STEALTH)
    # 2. Sever / rupture / destroy / depart / eject -> DIVERGE(-) decouple (15, mot=16, sub=3)
    if any(k in g for k in ("destroy", "demolish", "kill", "rupture", "shatter", "sever", "disconnect", "separate", "divide", "split", "flee", "depart", "abandon", "expel", "banish", "amputate")):
        return (15, 16, 3, TOPO_RUPTURE)
    # 3. Clamp / trap / compress / constrict / arrest -> DIVERGE(-) clamp (15, mot=5, sub=0)
    if any(k in g for k in ("constrict", "compress", "squeeze", "trap", "confine", "imprison", "entangle", "immobilize", "strangle", "suffocate", "clench", "grip tightly")):
        return (15, 5, 0, TOPO_CLAMP)
    # 4. Block / forbid / prevent / obstruct -> DIVERGE(-) block (15, mot=4, sub=1)
    if any(k in g for k in ("prevent", "forbid", "prohibit", "obstruct", "hinder", "impede", "thwart", "refuse", "reject", "veto", "bar ")):
        return (15, 4, 1, TOPO_CLAMP)
    # 5. Drain / vent / dissipate / cleanse / strip -> DIVERGE(-) vent (15, mot=13, sub=2 or 4)
    if any(k in g for k in ("drain", "evacuate", "discharge", "excrete", "dissipate", "evaporate", "deflate", "exhaust", "purge", "rinse", "wash")):
        return (15, 13, 2, TOPO_DRAIN)
    if any(k in g for k in ("peel", "trim", "shave", "scrape", "pare", "prune", "abrade", "erode", "strip")):
        return (15, 13, 4, 0)
    # 6. Yield / subside / shrink / lower -> DIVERGE(-) yield (15, mot=12, sub=5)
    if any(k in g for k in ("diminish", "decrease", "lessen", "subside", "surrender", "relent", "weaken", "wane", "droop", "sag", "sink")):
        return (15, 12, 5, 0)
    # 7. Couple / join / harmonize / synchronize / agree -> MESH(=) align/couple (11, mot=15)
    if any(k in g for k in ("unite", "join", "combine", "blend", "fuse", "fasten", "attach", "interlock", "bond", "coalesce", "marry", "ally", "cooperate")):
        return (11, 15, 1, TOPO_RESON)
    if any(k in g for k in ("harmonize", "reconcile", "conform", "correspond", "agree", "synchronize", "calibrate", "align")):
        return (11, 15, 0, TOPO_RESON)
    if any(k in g for k in ("translate", "decode", "encode", "transcribe", "cipher", "convert", "transform")):
        return (11, 9, 2, 0)
    # 8. Repair / unlock / reveal / heal -> LEVER(%) uncover (13, mot=11, sub=3 or 5)
    if any(k in g for k in ("repair", "mend", "heal", "cure", "remedy", "restore", "rehabilitate", "renovate")):
        return (13, 11, 5, TOPO_DRAIN)
    if any(k in g for k in ("uncover", "reveal", "disclose", "unfasten", "untie", "loosen", "unfold", "awaken", "liberate", "unmask")):
        return (13, 11, 3, 0)
    # 9. Verify / inspect / shield / retain / settle -> DAMPER(?) (14)
    if any(k in g for k in ("protect", "defend", "shelter", "guard", "shield", "insulate", "fortify")):
        return (14, 17, 3, 0)
    if any(k in g for k in ("inspect", "examine", "verify", "confirm", "scrutinize", "observe", "monitor", "measure", "diagnose", "audit")):
        return (14, 2, 0, 0)
    if any(k in g for k in ("preserve", "retain", "conserve", "store", "hoard", "keep", "withhold", "harbor", "memorize")):
        return (14, 18, 2, 0)
    if any(k in g for k in ("cushion", "dampen", "muffle", "soften", "moderate", "stabilize", "pacify", "soothe", "calm", "rest", "linger")):
        return (14, 14, 4, TOPO_DRAIN)
    # 10. Construct / pivot / write / escalate -> TORQUE(+) (12)
    if any(k in g for k in ("rotate", "revolve", "spin", "swivel", "pivot", "deflect", "bend", "curve", "twist", "steer", "turn")):
        return (12, 9, 0, 0)
    if any(k in g for k in ("construct", "manufacture", "fabricate", "synthesize", "assemble", "compose", "create", "forge", "erect")):
        return (12, 10, 1, 0)
    if any(k in g for k in ("inscribe", "engrave", "record", "register", "deposit", "implant", "embed", "bestow", "grant")):
        return (12, 10, 2, 0)
    if any(k in g for k in ("increase", "intensify", "escalate", "ascend", "climb", "inflate", "expand", "accelerate", "multiply")):
        return (12, 3, 3, 0)

    # Fallback by WordNet lexicographer file number (29..43)
    if lf == 38:  # verb.motion
        return (13, 9, 2, TOPO_TRANSIT)
    if lf == 35:  # verb.contact
        return (13, 8, 0, 0)
    if lf == 36:  # verb.creation
        return (12, 10, 1, 0)
    if lf == 33:  # verb.competition
        return (13, 3, 1, TOPO_PURSUIT)
    if lf == 32:  # verb.communication
        if any(k in g for k in ("question", "inquire", "interrogate")):
            return (14, 8, 5, 0)
        return (13, 3, 1, 0)
    if lf in (31, 39):  # verb.cognition / verb.perception
        return (14, 2, 0, 0)
    if lf == 40:  # verb.possession
        return (12, 10, 2, 0)
    if lf == 42:  # verb.stative
        return (14, 18, 2, 0)
    if lf == 30:  # verb.change
        return (12, 9, 0, 0)
    return (13, 8, 0, 0)


def classify_noun_kinematics(lemma: str, lf: int, gloss: str) -> Tuple[int, int, int, int]:
    """Maps a noun (lemma, WordNet lex_filenum, primary gloss) -> (nounOp 1..10, subRole 0..5, topoMask, castFlag)."""
    g = gloss
    if lf == 18:  # noun.person
        if any(k in g for k in ("enemy", "adversary", "assailant", "criminal", "outlaw", "pirate", "bandit", "traitor", "tyrant", "assassin", "thief", "smuggler")):
            return (3, 1, TOPO_PURSUIT, CAST_RIVAL)
        if any(k in g for k in ("partner", "spouse", "kin", "sibling", "companion", "colleague", "ally", "confidant", "sweetheart")):
            return (3, 1, 0, CAST_DYAD)
        return (3, 1, 0, CAST_NONE)
    if lf == 14:  # noun.group
        if any(k in g for k in ("gang", "cartel", "faction", "army", "horde", "mob", "conspiracy", "regiment")):
            return (3, 5, TOPO_PURSUIT, CAST_RIVAL)
        return (3, 5, 0, CAST_CREW)
    if lf == 15:  # noun.location
        if any(k in g for k in ("road", "path", "highway", "route", "corridor", "canal", "bridge", "passage", "trail", "orbit")):
            return (7, 1, TOPO_TRANSIT, 0)
        if any(k in g for k in ("border", "boundary", "frontier", "barrier", "perimeter", "threshold", "gate")):
            return (9, 0, 0, 0)
        return (1, 3, TOPO_TRANSIT, 0)
    if lf == 17:  # noun.object (natural objects, landforms, celestial bodies)
        if any(k in g for k in ("chasm", "abyss", "crater", "cavern", "void", "sinkhole")):
            return (10, 2, 0, 0)
        if any(k in g for k in ("hill", "slope", "cliff", "ridge", "escarpment", "peak", "incline")):
            return (5, 0, TOPO_HAZARD, 0)
        return (1, 3, 0, 0)
    if lf == 6:  # noun.artifact
        if any(k in g for k in ("room", "building", "dwelling", "chamber", "vault", "hall", "prison", "monastery", "castle", "fortress", "citadel", "cabin", "hangar", "laboratory")):
            return (1, 1, 0, 0)
        if any(k in g for k in ("wall", "fence", "barricade", "gate", "door", "hatch", "airlock", "partition", "shield", "armor", "membrane", "filter")):
            return (9, 1 if "gate" in g or "door" in g or "valve" in g or "filter" in g else 0, 0, 0)
        if any(k in g for k in ("valve", "transducer", "sensor", "detector", "relay", "circuit", "amplifier", "lens", "prism", "nozzle", "adapter", "antenna", "electrode")):
            return (4, 2, 0, 0)
        if any(k in g for k in ("knife", "sword", "blade", "weapon", "spear", "chisel", "wrench", "lever", "hammer", "tool", "instrument", "implement", "scalpel")):
            return (4, 0, 0, 0)
        if any(k in g for k in ("latch", "lock", "fuse", "brake", "clutch", "interlock", "bolt", "fastener")):
            return (8, 0, 0, 0)
        if any(k in g for k in ("cable", "wire", "conduit", "pipe", "duct", "tubing", "waveguide", "bus")):
            return (7, 2, 0, 0)
        if any(k in g for k in ("rotor", "gear", "axle", "turbine", "piston", "motor", "engine", "thruster", "flywheel", "oscillator", "gyroscope")):
            return (3, 2, 0, 0)
        if any(k in g for k in ("vessel", "ship", "boat", "aircraft", "spacecraft", "vehicle", "carriage", "wagon", "submarine", "locomotive")):
            return (3, 3, TOPO_TRANSIT, 0)
        if any(k in g for k in ("drain", "sewer", "chimney", "exhaust", "vent", "incinerator", "sump")):
            return (10, 0, TOPO_DRAIN, 0)
        return (3, 3, 0, 0)
    if lf == 10:  # noun.communication
        if any(k in g for k in ("law", "treaty", "statute", "rule", "protocol", "charter", "ordinance", "covenant", "decree", "code")):
            return (2, 2, 0, 0)
        if any(k in g for k in ("catalog", "register", "ledger", "schedule", "index", "table", "chart", "diagram", "manifest")):
            return (2, 3, 0, 0)
        if any(k in g for k in ("speech", "command", "plea", "oath", "prayer", "curse", "declaration", "warning", "proclamation", "riddle")):
            return (4, 1, 0, 0)
        if any(k in g for k in ("signal", "packet", "telemetry", "message", "ciphertext", "codeword")):
            return (6, 2, 0, 0)
        return (6, 3, 0, 0)
    if lf == 19:  # noun.phenomenon
        if any(k in g for k in ("storm", "tempest", "cyclone", "turbulence", "lightning", "quake", "shock", "interference", "noise")):
            return (6, 1, TOPO_HAZARD, 0)
        if any(k in g for k in ("wave", "radiation", "resonance", "vibration", "fluorescence", "diffraction", "polarization", "beam", "pulse", "flux")):
            return (6, 0, 0, 0)
        if any(k in g for k in ("heat", "entropy", "dissipation", "evaporation", "decay")):
            return (10, 1, TOPO_DRAIN, 0)
        return (6, 0, 0, 0)
    if lf == 27:  # noun.substance
        if any(k in g for k in ("waste", "ash", "slag", "residue", "exhaust", "effluent", "toxin", "poison", "venom")):
            return (10, 0, TOPO_DRAIN, 0)
        if any(k in g for k in ("solvent", "fluid", "solution", "electrolyte", "plasma", "gas", "medium", "substrate", "catalyst", "reagent")):
            return (1, 2, 0, 0)
        return (3, 0, 0, 0)
    if lf == 28:  # noun.time
        if any(k in g for k in ("deadline", "expiry", "curfew", "eve", "climax")):
            return (8, 3, TOPO_HAZARD, 0)
        return (2, 1, TOPO_DRAIN, 0)
    if lf in (23, 25):  # noun.quantity / noun.shape
        if any(k in g for k in ("pressure", "force", "voltage", "current", "torque", "power", "velocity", "acceleration", "stress", "density", "load")):
            return (5, 2, 0, 0)
        return (2, 0, 0, 0)
    if lf == 12:  # noun.feeling
        if any(k in g for k in ("fear", "terror", "dread", "anger", "rage", "panic", "anxiety", "grief", "hostility", "envy", "despair")):
            return (5, 1, TOPO_CLAMP, 0)
        if any(k in g for k in ("calm", "relief", "solace", "peace", "serenity", "comfort")):
            return (10, 3, TOPO_DRAIN, 0)
        return (7, 3, 0, 0)
    if lf in (11, 26):  # noun.event / noun.state
        if any(k in g for k in ("crash", "explosion", "rupture", "collapse", "fracture", "catastrophe", "breach", "deadlock", "outage", "disaster", "casualty")):
            return (8, 2, TOPO_RUPTURE, 0)
        if any(k in g for k in ("crisis", "danger", "peril", "emergency", "hazard", "threat", "siege")):
            return (5, 1, TOPO_CLAMP, 0)
        if any(k in g for k in ("equilibrium", "harmony", "symmetry", "homeostasis", "consensus")):
            return (2, 0, 0, 0)
        return (3, 0, 0, 0)
    if lf in (4, 22):  # noun.act / noun.process
        if any(k in g for k in ("pursuit", "expedition", "voyage", "migration", "navigation", "pilgrimage", "patrol", "march")):
            return (7, 1, TOPO_TRANSIT, 0)
        if any(k in g for k in ("feint", "trick", "ambush", "subterfuge", "espionage", "infiltration", "evasion")):
            return (4, 3, TOPO_STEALTH, 0)
        if any(k in g for k in ("reaction", "catalysis", "synthesis", "distillation", "titration", "fermentation", "oxidation", "polymerization")):
            return (2, 1, 0, 0)
        return (7, 3, 0, 0)
    # Lexicographer-file-aware kinematic routing (prevents dumping un-matched synsets into Op 3 fallback > 3431 bps):
    if any(k in g for k in ("slope", "gradient", "incline", "steep", "ramp", "ratio", "margin", "threshold")):
        return (5, 0, 0, 0)
    if any(k in g for k in ("sieve", "filter", "membrane", "screen", "barrier", "aperture", "iris", "mesh")):
        return (9, 1, 0, 0)
    if any(k in g for k in ("switch", "breaker", "trigger", "fault", "fracture", "interlock", "seal", "limit")):
        return (8, 0, 0, 0)
    if any(k in g for k in ("sink", "drain", "reservoir", "archive", "ground", "basin", "cavity", "absorption")):
        return (10, 2, TOPO_DRAIN, 0)
    if lf in (7, 9):    # noun.attribute / noun.cognition -> Reference / Invariant Datum (Op 2)
        return (2, 0, 0, 0)
    if lf == 8:         # noun.body -> Vessel / Sub-compartment (Op 1)
        return (1, 1, 0, 0)
    if lf == 21:        # noun.possession -> Stored Reserve / Base (Op 1)
        return (1, 0, 0, 0)
    if lf == 24:        # noun.relation -> Coupled Link / Bus (Op 7)
        return (7, 2, 0, 0)
    return (3, 0, 0, 0)


def audit_operator_quota_l12(codes: List[int], max_single_op_bps: int = 3431) -> Dict[str, Any]:
    """Audits mined 29-bit descriptors against Rosetta [L12_EXT_4BAND] (6,-4) ~ 3431 bps single-bucket saturation ceiling."""
    noun_counts = [0] * 11
    verb_counts = [0] * 16
    n_tot = 0
    v_tot = 0
    for c in codes:
        nop = (c >> 3) & 15
        vop = (c >> 7) & 15
        if 1 <= nop <= 10:
            noun_counts[nop] += 1
            n_tot += 1
        if 11 <= vop <= 15:
            verb_counts[vop] += 1
            v_tot += 1
    max_n_bps = max(((cnt * 10000) // max(1, n_tot)) for cnt in noun_counts[1:11]) if n_tot > 0 else 0
    max_v_bps = max(((cnt * 10000) // max(1, v_tot)) for cnt in verb_counts[11:16]) if v_tot > 0 else 0
    return {
        "ok": max_n_bps <= max_single_op_bps and max_v_bps <= 4500,
        "nounTotal": n_tot,
        "verbTotal": v_tot,
        "maxNounOpBps": max_n_bps,
        "maxVerbOpBps": max_v_bps,
        "nounCounts1to10": noun_counts[1:11],
        "verbCounts11to15": verb_counts[11:16],
    }


PACK_SPECS: List[Tuple[str, str, str, re.Pattern[str]]] = [
    (
        "chemistry",
        "Chemistry, Chirality & Molecular Bio",
        "Stereochemistry, functional groups, catalysis, solvents, lipids, receptors & antimicrobials.",
        re.compile(
            r"\b(?:chemical|chemist|chemistry|molecule|molecular|atoms|atomic|ionic|cation|anion|covalent|"
            r"alkaloid|acids|acidic|ester|esters|ketone|aldehyde|amine|amines|amino|amide|alcohol|phenol|"
            r"terpene|lipid|lipids|fatty|peptide|protein|proteins|enzyme|catalyst|catalysis|catalyze|"
            r"reagent|solvent|solute|precipitate|distill\w*|titrat\w*|oxidiz\w*|oxidation|hydroly\w*|"
            r"polymer\w*|isomer\w*|chiral\w*|enantiomer\w*|stereoisomer\w*|crystalliz\w*|antimicrobial\w*|"
            r"antibiotic\w*|pathogen\w*|bacteri\w*|membrane|receptor|ligand|metabol\w*|biosynthe\w*|"
            r"aromatic|benzene|halide|sulfide|oxide|hydroxyl|carboxyl|methyl|ethyl|alkane|alkene|"
            r"chromatograph\w*|spectroscop\w*|molar|valence|alkali\w*|pharmacology|pharmaceutical)\b"
        ),
    ),
    (
        "physics_ece",
        "Physics, Kinematics, DSP & Spintronics",
        "Mechanics, waveguides, acoustics, optics, thermodynamics, spintronics, FPGA/RTL & cryptography.",
        re.compile(
            r"\b(?:physics|physical|quantum|photon\w*|electron\w*|neutron\w*|proton\w*|magnetic\w*|"
            r"magnetism|electromagnet\w*|spintronic\w*|ferromagnet\w*|dielectric|capacit\w*|induct\w*|"
            r"impedance|resistor|semiconductor|transistor|diode|circuit\w*|voltage|amperage|wattage|"
            r"oscillat\w*|frequency|wavelength|waveguide|acoustic\w*|harmonic\w*|resonator|resonance|"
            r"doppler|interferom\w*|diffract\w*|refract\w*|polariz\w*|laser|optic\w*|thermodynam\w*|"
            r"entropy|enthalpy|kinetic\w*|kinematic\w*|momentum|torque|angular|gyroscop\w*|pendulum|"
            r"flywheel|symplectic|hamiltonian|lattice|qubit|microprocessor|register|alu|verilog|fpga|"
            r"bitstream|checksum|cipher\w*|cryptograph\w*|encryption|modulus|modular|polynomial)\b"
        ),
    ),
    (
        "sci_fi",
        "Sci-Fi, Orbital & Cybernetics",
        "Spacecraft, orbital trajectories, propulsion, reactors, airlocks, robotics & telemetry.",
        re.compile(
            r"\b(?:spacecraft|spaceship|starship|astronaut\w*|cosmonaut\w*|orbital|orbiting|apogee|perigee|"
            r"astronomy|astronomical|astrophys\w*|cosmic|cosmos|galaxy|galactic|nebula|planetary|interstellar|"
            r"lunar|solar|thruster|propellant|propulsion|rocket\w*|airlock|reactor|nuclear|fusion|fission|"
            r"plasma|cryogenic\w*|cybernetic\w*|android|automaton|robotics|robotic|telemetry|transponder|"
            r"hyperspace|exoplanet|lander|rover|satellite|spacewalk|docking|uplink|downlink|terraform\w*)\b"
        ),
    ),
    (
        "fantasy",
        "Fantasy, Mythic & Medieval",
        "Citadels, siegecraft, blades, armor, wards, relics, covenants, guilds & alchemy.",
        re.compile(
            r"\b(?:medieval|feudal|chivalr\w*|knight\w*|paladin|sorcer\w*|wizard\w*|mage|witch\w*|warlock|"
            r"alchem\w*|potion|elixir|rune|runes|sigil|incantation|enchant\w*|sorcery|spellbound|"
            r"prophecy|prophetic|oracle|shrine|altar|sanctum|citadel|fortress|stronghold|bastion|dungeon|"
            r"drawbridge|portcullis|rampart|battlement|turret|moat|siege|catapult|trebuchet|crossbow|"
            r"longbow|quiver|scabbard|sheath|hilt|pommel|broadsword|rapier|scimitar|halberd|lance|dagger|"
            r"chainmail|cuirass|greaves|gauntlet|buckler|chalice|goblet|relic|talisman|amulet|"
            r"covenant|guild|herald\w*|monarch\w*|sovereign|throne|scepter|kingdom|realm|mythic\w*|mytholog\w*|"
            r"folklore|dragon|wyvern)\b"
        ),
    ),
    (
        "modern_adventure",
        "Modern Adventure, Thriller & Legal",
        "Investigation, stealth, pursuit, maritime/rail/aviation transit, tactical & courtroom drama.",
        re.compile(
            r"\b(?:detective|investigat\w*|forensic\w*|alibi|subpoena|indict\w*|testimony|prosecut\w*|"
            r"defendant|plaintiff|tribunal|magistrate|affidavit|parole|custody|warden|penitentiary|"
            r"precinct|surveillance|informant|undercover|espionage|clandestine|contraband|smuggl\w*|"
            r"heist|ransom|hostage|ambush|convoy|checkpoint|barricade|sniper|firearm|holster|caliber|"
            r"ricochet|pursuit|fugitive|manhunt|expedition|mountaineer\w*|maritime|nautical|seafaring|"
            r"mooring|anchorage|freighter|schooner|frigate|destroyer|submarine|locomotive|railroad|"
            r"railway|trestle|switchyard|aviation|aircraft|airfield|cockpit|fuselage|runway|parachute|"
            r"rappel\w*|carabiner|bivouac|wilderness|outpost|frontier)\b"
        ),
    ),
]


# Curated High-Precision Domain Overrides & Signature Vocabulary per Pack
CURATED_DOMAIN_SEEDS: Dict[str, Dict[str, Tuple[int, int, int, int, int, int, int]]] = {
    "chemistry": {
        # (tap, nounOp, verbOp, motionId, subRole, topoMask, castFlag)
        "enantiomer": (TAP_NOUN, 2, 0, 0, 0, 0, 0),
        "chirality": (TAP_NOUN, 2, 0, 0, 0, 0, 0),
        "stereocenter": (TAP_NOUN, 3, 0, 0, 0, 0, 0),
        "racemate": (TAP_NOUN, 6, 0, 0, 0, 0, 0),
        "ligand": (TAP_NOUN, 4, 0, 0, 2, 0, 0),
        "receptor": (TAP_NOUN, 9, 0, 0, 1, 0, 0),
        "catalyst": (TAP_NOUN, 4, 0, 0, 2, 0, 0),
        "reagent": (TAP_NOUN, 4, 0, 0, 0, 0, 0),
        "solvent": (TAP_NOUN, 1, 0, 0, 2, 0, 0),
        "solute": (TAP_NOUN, 6, 0, 0, 2, 0, 0),
        "electrolyte": (TAP_NOUN, 1, 0, 0, 2, 0, 0),
        "micelle": (TAP_NOUN, 1, 0, 0, 1, 0, 0),
        "vesicle": (TAP_NOUN, 1, 0, 0, 1, 0, 0),
        "bilayer": (TAP_NOUN, 9, 0, 0, 0, 0, 0),
        "lipid": (TAP_NOUN, 3, 0, 0, 0, 0, 0),
        "terpene": (TAP_NOUN, 3, 0, 0, 0, 0, 0),
        "carvacrol": (TAP_NOUN, 4, 0, 0, 2, 0, 0),
        "thymol": (TAP_NOUN, 4, 0, 0, 2, 0, 0),
        "cinnamaldehyde": (TAP_NOUN, 4, 0, 0, 2, 0, 0),
        "berberine": (TAP_NOUN, 4, 0, 0, 2, 0, 0),
        "biofilm": (TAP_NOUN, 9, 0, 0, 0, TOPO_CLAMP, 0),
        "efflux": (TAP_NOUN, 10, 0, 0, 0, TOPO_DRAIN, 0),
        "chelate": (TAP_VERB, 0, 11, 15, 1, TOPO_RESON, 0),
        "protonate": (TAP_VERB, 0, 12, 10, 2, 0, 0),
        "deprotonate": (TAP_VERB, 0, 15, 13, 2, TOPO_DRAIN, 0),
        "hydrolyze": (TAP_VERB, 0, 15, 16, 3, TOPO_RUPTURE, 0),
        "polymerize": (TAP_VERB, 0, 11, 15, 1, TOPO_RESON, 0),
        "titrate": (TAP_VERB, 0, 14, 2, 0, 0, 0),
        "elute": (TAP_VERB, 0, 15, 13, 2, TOPO_DRAIN, 0),
        "denature": (TAP_VERB, 0, 15, 16, 3, TOPO_RUPTURE, 0),
    },
    "physics_ece": {
        "waveguide": (TAP_NOUN, 7, 0, 0, 2, 0, 0),
        "interferometer": (TAP_NOUN, 4, 0, 0, 0, 0, 0),
        "resonator": (TAP_NOUN, 3, 0, 0, 2, TOPO_RESON, 0),
        "soliton": (TAP_NOUN, 6, 0, 0, 0, 0, 0),
        "phonon": (TAP_NOUN, 6, 0, 0, 0, 0, 0),
        "magnon": (TAP_NOUN, 6, 0, 0, 0, 0, 0),
        "skyrmion": (TAP_NOUN, 3, 0, 0, 2, 0, 0),
        "spintronics": (TAP_NOUN, 2, 0, 0, 0, 0, 0),
        "anisotropy": (TAP_NOUN, 5, 0, 0, 0, 0, 0),
        "hysteresis": (TAP_NOUN, 2, 0, 0, 1, TOPO_DRAIN, 0),
        "quadrature": (TAP_NOUN, 2, 0, 0, 0, TOPO_RESON, 0),
        "symplectic": (TAP_NOUN, 2, 0, 0, 0, 0, 0),
        "cordic": (TAP_NOUN, 4, 0, 0, 2, 0, 0),
        "datapath": (TAP_NOUN, 7, 0, 0, 2, 0, 0),
        "testbench": (TAP_NOUN, 1, 0, 0, 0, 0, 0),
        "netlist": (TAP_NOUN, 2, 0, 0, 3, 0, 0),
        "syndromes": (TAP_NOUN, 6, 0, 0, 2, 0, 0),
        "syndrome": (TAP_NOUN, 6, 0, 0, 2, 0, 0),
        "quantize": (TAP_VERB, 0, 11, 9, 2, 0, 0),
        "demodulate": (TAP_VERB, 0, 11, 9, 2, 0, 0),
        "precess": (TAP_VERB, 0, 12, 9, 0, 0, 0),
        "resonate": (TAP_VERB, 0, 11, 15, 0, TOPO_RESON, 0),
    },
    "sci_fi": {
        "starship": (TAP_NOUN, 3, 0, 0, 3, TOPO_TRANSIT, 0),
        "dropship": (TAP_NOUN, 3, 0, 0, 3, TOPO_TRANSIT, 0),
        "freighter": (TAP_NOUN, 3, 0, 0, 3, TOPO_TRANSIT, 0),
        "thruster": (TAP_NOUN, 3, 0, 0, 2, 0, 0),
        "hyperdrive": (TAP_NOUN, 3, 0, 0, 2, TOPO_TRANSIT, 0),
        "cryopod": (TAP_NOUN, 1, 0, 0, 1, TOPO_DRAIN, 0),
        "medbay": (TAP_NOUN, 1, 0, 0, 1, 0, 0),
        "brig": (TAP_NOUN, 1, 0, 0, 1, TOPO_CLAMP, 0),
        "transponder": (TAP_NOUN, 4, 0, 0, 2, 0, 0),
        "uplink": (TAP_DUAL, 7, 13, 9, 2, 0, 0),
        "downlink": (TAP_DUAL, 7, 13, 9, 2, 0, 0),
        "terraforming": (TAP_NOUN, 2, 0, 0, 0, 0, 0),
        "terraform": (TAP_VERB, 0, 12, 10, 1, 0, 0),
        "deorbit": (TAP_VERB, 0, 15, 12, 5, TOPO_DRAIN, 0),
        "depressurize": (TAP_VERB, 0, 15, 13, 2, TOPO_DRAIN, 0),
        "jettison": (TAP_VERB, 0, 15, 13, 2, TOPO_DRAIN, 0),
    },
    "fantasy": {
        "citadel": (TAP_NOUN, 1, 0, 0, 1, 0, 0),
        "sanctum": (TAP_NOUN, 1, 0, 0, 1, 0, 0),
        "dungeon": (TAP_NOUN, 1, 0, 0, 1, TOPO_CLAMP, 0),
        "portcullis": (TAP_NOUN, 9, 0, 0, 1, TOPO_CLAMP, 0),
        "drawbridge": (TAP_NOUN, 9, 0, 0, 1, TOPO_TRANSIT, 0),
        "battlement": (TAP_NOUN, 9, 0, 0, 0, 0, 0),
        "broadsword": (TAP_NOUN, 4, 0, 0, 0, 0, 0),
        "halberd": (TAP_NOUN, 4, 0, 0, 0, 0, 0),
        "scabbard": (TAP_NOUN, 1, 0, 0, 1, 0, 0),
        "talisman": (TAP_NOUN, 3, 0, 0, 3, 0, 0),
        "sigil": (TAP_NOUN, 8, 0, 0, 1, 0, 0),
        "rune": (TAP_NOUN, 6, 0, 0, 3, 0, 0),
        "incantation": (TAP_NOUN, 4, 0, 0, 1, 0, 0),
        "grimoire": (TAP_NOUN, 2, 0, 0, 3, 0, 0),
        "paladin": (TAP_NOUN, 3, 0, 0, 1, 0, 0),
        "sorcerer": (TAP_NOUN, 3, 0, 0, 1, 0, 0),
        "necromancer": (TAP_NOUN, 3, 0, 0, 1, TOPO_PURSUIT, CAST_RIVAL),
        "enchant": (TAP_VERB, 0, 11, 15, 1, TOPO_RESON, 0),
        "banish": (TAP_VERB, 0, 15, 16, 3, TOPO_RUPTURE, 0),
        "conjure": (TAP_VERB, 0, 12, 10, 1, 0, 0),
        "beseech": (TAP_VERB, 0, 14, 8, 5, 0, 0),
        "unsheathe": (TAP_VERB, 0, 13, 11, 3, 0, 0),
    },
    "modern_adventure": {
        "safehouse": (TAP_NOUN, 1, 0, 0, 1, TOPO_DRAIN, 0),
        "precinct": (TAP_NOUN, 1, 0, 0, 1, 0, 0),
        "checkpost": (TAP_NOUN, 9, 0, 0, 1, 0, 0),
        "contraband": (TAP_NOUN, 3, 0, 0, 4, TOPO_STEALTH, 0),
        "subpoena": (TAP_DUAL, 4, 13, 3, 1, 0, 0),
        "affidavit": (TAP_NOUN, 8, 0, 0, 1, 0, 0),
        "alibi": (TAP_NOUN, 9, 0, 0, 0, 0, 0),
        "informant": (TAP_NOUN, 3, 0, 0, 1, TOPO_STEALTH, 0),
        "fugitive": (TAP_NOUN, 3, 0, 0, 1, TOPO_PURSUIT, 0),
        "accomplices": (TAP_NOUN, 3, 0, 0, 1, 0, CAST_DYAD),
        "accomplice": (TAP_NOUN, 3, 0, 0, 1, 0, CAST_DYAD),
        "henchman": (TAP_NOUN, 3, 0, 0, 1, TOPO_PURSUIT, CAST_RIVAL),
        "trestle": (TAP_NOUN, 7, 0, 0, 1, TOPO_TRANSIT, 0),
        "fuselage": (TAP_NOUN, 1, 0, 0, 1, TOPO_TRANSIT, 0),
        "carabiner": (TAP_NOUN, 8, 0, 0, 0, 0, 0),
        "rappel": (TAP_VERB, 0, 13, 6, 4, TOPO_TRANSIT, 0),
        "exfiltrate": (TAP_VERB, 0, 13, 6, 4, TOPO_STEALTH, 0),
        "interrogate": (TAP_VERB, 0, 14, 8, 5, TOPO_CLAMP, 0),
        "commandeer": (TAP_VERB, 0, 13, 3, 1, TOPO_TRANSIT, 0),
    },
}


def route_domain_pack(lemma: str, gloss: str, dqf_vocab: Dict[str, Set[str]], is_phrasal: bool = False) -> str:
    combined = lemma + " " + gloss
    for pack_id, _title, _desc, pattern in PACK_SPECS:
        if pattern.search(combined):
            return pack_id
    if not is_phrasal:
        if lemma in dqf_vocab["research"] and lemma not in dqf_vocab["core"]:
            return "chemistry"
    return "general_narrative"


def build_master_atlas(max_per_domain: int = 1600, max_general: int = 3200) -> Dict[str, Any]:
    core_js = REPO_ROOT / "src/kinematic_lexicon.js"
    core_stems, core_phrasals, core_irregs = extract_builtin_core_words(core_js)
    fence = extract_forbidden_existing_sets(REPO_ROOT)
    hunspell = load_hunspell_words()
    semcor = load_semcor_counts()
    dqf_vocab = collect_dqf_repo_vocab(REPO_ROOT.parent)

    v_raw_off, _ = parse_wordnet_synsets("data.verb")
    n_raw_off, _ = parse_wordnet_synsets("data.noun")
    v_by_off = enrich_synset_hypernym_glosses(v_raw_off, max_hops=3)
    n_by_off = enrich_synset_hypernym_glosses(n_raw_off, max_hops=3)
    v_index = parse_wordnet_index_ordered("index.verb", v_by_off)
    n_index = parse_wordnet_index_ordered("index.noun", n_by_off)

    packs: Dict[str, Dict[str, Any]] = {
        "general_narrative": {
            "id": "general_narrative",
            "title": "General English & Narrative",
            "category": "narrative",
            "description": "High-frequency WordNet verbs, 2-word phrasal verbs, irregular morphology & narrative cast/setting nouns.",
            "stems": {},
            "phrasals": {},
            "irregulars": {},
        }
    }
    for pid, title, desc, _kws in PACK_SPECS:
        packs[pid] = {
            "id": pid,
            "title": title,
            "category": "science_tech" if pid in ("chemistry", "physics_ece") else "genre_skin",
            "description": desc,
            "stems": {},
            "phrasals": {},
            "irregulars": {},
        }

    # 1. Seed curated high-precision domain signatures first
    for pid, seed_table in CURATED_DOMAIN_SEEDS.items():
        for w, tup in seed_table.items():
            if w not in core_stems and w not in fence:
                packs[pid]["stems"][w] = pack_desc(*tup)

    # 2. Mine 2-word Phrasal Verbs (verb_particle) from WordNet index.verb
    for lemma, (sense_cnt, senses) in sorted(v_index.items()):
        if "_" not in lemma or lemma in core_phrasals:
            continue
        parts = lemma.split("_")
        if len(parts) != 2:
            continue
        v_head, particle = parts
        if not (v_head.isalpha() and v_head.islower() and 2 <= len(v_head) <= 14):
            continue
        if particle not in VALID_PARTICLES:
            continue
        lf0, gloss0 = senses[0]
        v_op, mot_id, sub_role, topo = classify_verb_kinematics(lemma, lf0, gloss0)
        pid = route_domain_pack(v_head, gloss0, dqf_vocab, is_phrasal=True)
        packs[pid]["phrasals"][lemma] = pack_desc(TAP_VERB, 0, v_op, mot_id, sub_role, topo, 0)

    # 3. Score and mine single-word Verbs, Dual N/V Homographs, and Nouns
    # Integer salience score = SemCor_freq * 20 + sense_count * 4 + in_dqf_repos * 50 + in_hunspell * 10
    candidates_by_pack: Dict[str, List[Tuple[int, str, int]]] = {pid: [] for pid in packs}

    all_lemmas: Set[str] = set()
    for w in v_index:
        if "_" not in w and w.isalpha() and w.islower() and 3 <= len(w) <= 16:
            all_lemmas.add(w)
    for w in n_index:
        if "_" not in w and w.isalpha() and w.islower() and 3 <= len(w) <= 16:
            all_lemmas.add(w)

    for w in sorted(all_lemmas):
        if w in core_stems or w in fence:
            continue
        if hunspell and w not in hunspell and w not in dqf_vocab["core"] and w not in dqf_vocab["research"]:
            continue
        # Skip -ly adverbs or obvious -ness/-ity/-tion derivational forms already handled morphologically unless in DQF repos
        if w.endswith("ly") and w not in ("ally", "family", "supply", "reply", "assembly", "anomaly", "homily", "panoply"):
            continue

        in_v = w in v_index
        in_n = w in n_index
        v_freq = semcor.get(f"2:{w}", 0)
        n_freq = semcor.get(f"1:{w}", 0)
        v_scnt = v_index[w][0] if in_v else 0
        n_scnt = n_index[w][0] if in_n else 0
        in_dqf = (w in dqf_vocab["core"]) or (w in dqf_vocab["research"])

        score = (v_freq + n_freq) * 20 + (v_scnt * 5) + (n_scnt * 3) + (60 if in_dqf else 0) + (10 if w in hunspell else 0)

        # Require minimum familiarity unless domain-specific or in DQF workspace corpus
        primary_gloss = (v_index[w][1][0][1] if in_v else "") + " " + (n_index[w][1][0][1] if in_n else "")
        if (v_freq + n_freq) >= 12 or (v_scnt + n_scnt) >= 8:
            pid = "general_narrative"
        else:
            pid = route_domain_pack(w, primary_gloss, dqf_vocab)
        if pid == "general_narrative" and score < 24 and v_scnt < 2 and n_scnt < 3:
            continue

        if in_v and in_n and v_scnt >= 2 and n_scnt >= 2 and (v_freq > 0 or v_scnt >= 3):
            v_lf, v_gl = v_index[w][1][0]
            n_lf, n_gl = n_index[w][1][0]
            v_op, mot_id, v_sub, v_topo = classify_verb_kinematics(w, v_lf, v_gl)
            n_op, n_sub, n_topo, n_cast = classify_noun_kinematics(w, n_lf, n_gl)
            # 3-bit subRole must fit both SUBROLE_TABLE[n_op] and SUBROLE_TABLE[v_op] (0..3 is universally valid for 1..15)
            shared_sub = n_sub if n_sub < 4 else 0
            code = pack_desc(TAP_DUAL, n_op, v_op, mot_id, shared_sub, v_topo | n_topo, n_cast)
        elif in_v and (not in_n or v_freq > n_freq or v_scnt >= n_scnt):
            v_lf, v_gl = v_index[w][1][0]
            v_op, mot_id, v_sub, v_topo = classify_verb_kinematics(w, v_lf, v_gl)
            code = pack_desc(TAP_VERB, 0, v_op, mot_id, v_sub, v_topo, 0)
        else:
            n_lf, n_gl = n_index[w][1][0]
            # Exclude low-signal biological taxonomic filler from general_narrative (plants/animals without kinematic value)
            if pid == "general_narrative" and n_lf in (5, 20, 13) and n_freq < 3:
                continue
            n_op, n_sub, n_topo, n_cast = classify_noun_kinematics(w, n_lf, n_gl)
            code = pack_desc(TAP_NOUN, n_op, 0, 0, n_sub, n_topo, n_cast)

        candidates_by_pack[pid].append((score, w, code))

    all_selected_stems: Set[str] = set(core_stems)
    for pid, items in candidates_by_pack.items():
        items.sort(key=lambda t: (-t[0], t[1]))
        cap = max_general if pid == "general_narrative" else max_per_domain
        bucket = packs[pid]["stems"]
        for _sc, w, code in items:
            if len(bucket) >= cap:
                break
            if w in bucket:
                continue
            bucket[w] = code
            all_selected_stems.add(w)

    # 4. Mine irregular inflections (verb.exc + noun.exc) whose target stem exists in core or selected packs
    for exc_name in ("verb.exc", "noun.exc"):
        exc_path = WORDNET_DIR / exc_name
        if not exc_path.exists():
            continue
        for ln in exc_path.read_text(encoding="utf-8", errors="ignore").splitlines():
            parts = ln.strip().split(" ")
            if len(parts) != 2:
                continue
            surf, base = parts[0].lower(), parts[1].lower()
            if not (surf.isalpha() and base.isalpha()) or surf == base:
                continue
            if surf in core_irregs or surf in fence or surf in all_selected_stems:
                continue
            if base in all_selected_stems:
                packs["general_narrative"]["irregulars"][surf] = base

    pack_order = ["general_narrative", "modern_adventure", "sci_fi", "fantasy", "chemistry", "physics_ece"]
    summary = {}
    tot_stems = 0
    tot_phrasals = 0
    tot_irregs = 0
    for pid in pack_order:
        p = packs[pid]
        sc, pc, ic = len(p["stems"]), len(p["phrasals"]), len(p["irregulars"])
        tot_stems += sc
        tot_phrasals += pc
        tot_irregs += ic
        summary[pid] = {"stems": sc, "phrasals": pc, "irregulars": ic}

    return {
        "format": "dqf.kinematic_lexicon.atlas.v1",
        "version": 1,
        "title": "DQF Master Kinematic Lexicon Atlas (WordNet 3.0 + DQF Corpus)",
        "packOrder": pack_order,
        "defaultPacks": pack_order,
        "totals": {
            "overlayStems": tot_stems,
            "overlayPhrasals": tot_phrasals,
            "overlayIrregulars": tot_irregs,
        },
        "summary": summary,
        "packs": {pid: packs[pid] for pid in pack_order},
    }


def run_self_test() -> int:
    """Offline Windows/Linux self-test verifying multi-hop WordNet '@' hypernym inheritance & [L12] <= 3431 bps quota balance."""
    syn_lines = [
        "00001000 06 n 01 barrier 0 000 | a structure or object that impedes free movement",
        "00002000 06 n 01 gate 0 001 @ 00001000 n 0000 | a movable opening in a wall or fence",
        "00003000 06 n 01 portcullis 0 001 @ 00002000 n 0000 | a heavy iron grating hung over a gateway",
        "00004000 17 n 01 escarpment 0 000 | a long steep slope at the edge of a plateau",
        "00005000 06 n 01 circuit_breaker 0 000 | a switch that interrupts an electric overload",
        "00006000 06 n 01 cistern 0 000 | an underground reservoir or basin for rainwater",
        "00007000 09 n 01 postulate 0 000 | a fundamental proposition or axiom",
        "00008000 24 n 01 linkage 0 000 | a mechanical connection between moving parts",
        "00009000 06 n 01 flywheel 0 000 | a heavy rotor regulator on a shaft",
        "00010000 19 n 01 waveform 0 000 | a propagating oscillation or pulse",
        "00011000 06 n 01 chamber 0 000 | an enclosed room or vault",
        "00012000 06 n 01 transducer 0 000 | an electrical sensor device",
    ]
    raw_by_off, _ = parse_wordnet_synsets("data.noun", opt_lines=syn_lines)
    enriched = enrich_synset_hypernym_glosses(raw_by_off, max_hops=3)
    # 'portcullis' gloss alone lacks 'wall'/'gate'/'barrier', but 2-hop '@' walk inherits 'gate' & 'barrier' -> Op 9 (Sieve/Gate)!
    p_lf, p_gl = enriched["00003000"]
    p_op, _, _, _ = classify_noun_kinematics("portcullis", p_lf, p_gl)
    if p_op != 9:
        print(f"[LEXICON MINER SELF-TEST FAIL] Expected portcullis -> Op 9 via 2-hop hypernym walk, got Op {p_op}", file=sys.stderr)
        return 1
    codes = []
    for off, (lf, gl) in enriched.items():
        nop, sub, topo, cast = classify_noun_kinematics("item", lf, gl)
        codes.append(pack_desc(TAP_NOUN, nop, 0, 0, sub, topo, cast))
    quota = audit_operator_quota_l12(codes, max_single_op_bps=3431)
    if not quota["ok"]:
        print(f"[LEXICON MINER SELF-TEST FAIL] Single-op quota exceeded [L12] 3431 bps ceiling: {quota}", file=sys.stderr)
        return 1
    violations = dqf_static_audit.audit_file(pathlib.Path(__file__).resolve(), strict_float_literals=True)
    if violations:
        print(f"[LEXICON MINER SELF-TEST FAIL] Static audit violations: {violations}", file=sys.stderr)
        return 1
    print(
        f"[LEXICON MINER SELF-TEST PASS] 2-hop '@' hypernym kinematics & [L12] <= 3431 bps quota verified (maxNounOp={quota['maxNounOpBps']} bps)."
    )
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Mine Chiral16-sealed DQF Master Kinematic Lexicon Atlas.")
    parser.add_argument(
        "--out",
        type=str,
        default="lexicons/dqf_master_lexicon_atlas.json",
        help="Output path for Chiral16-sealed Master Atlas JSON (repo-relative or absolute).",
    )
    parser.add_argument("--max-general", type=int, default=3200, help="Max stems in general_narrative pack.")
    parser.add_argument("--max-domain", type=int, default=1400, help="Max stems per specialized domain/genre pack.")
    parser.add_argument("--self-test", action="store_true", help="Run offline hypernym & [L12] operator-quota self-test.")
    args = parser.parse_args(argv)

    if args.self_test:
        return run_self_test()

    if not WORDNET_DIR.exists():
        print(f"ERROR: WordNet directory not found at {WORDNET_DIR}", file=sys.stderr)
        return 1

    atlas = build_master_atlas(max_per_domain=args.max_domain, max_general=args.max_general)
    raw_json = json.dumps(atlas, ensure_ascii=True, separators=(",", ":"))
    sealed_str, raw_b, pack_b, saved_bps, tag16 = build_standalone.pack_dqf_bundle_json(raw_json)

    out_path = pathlib.Path(args.out)
    if not out_path.is_absolute():
        out_path = (REPO_ROOT / out_path).resolve()
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(sealed_str, encoding="utf-8")

    violations = dqf_static_audit.audit_file(pathlib.Path(__file__).resolve(), strict_float_literals=True)
    if violations:
        print(f"[DQF STATIC AUDIT FAIL] {len(violations)} violation(s) in miner!", file=sys.stderr)
        return 1

    pct = ((raw_b - pack_b) * 100) // max(1, raw_b)
    print(
        f"[DQF LEXICON ATLAS] Wrote {out_path} ({raw_b:,} -> {pack_b:,} B, -{pct}%, saved={saved_bps} bps, Chiral16 #{tag16:04X})"
    )
    for pid in atlas["packOrder"]:
        s = atlas["summary"][pid]
        print(f"  - {pid:18s}: {s['stems']:5d} stems, {s['phrasals']:4d} phrasals, {s['irregulars']:4d} irregulars")
    t = atlas["totals"]
    print(
        f"  TOTAL OVERLAY     : {t['overlayStems']:5d} stems (+ 1,889 built-in = {t['overlayStems'] + 1889:,}), "
        f"{t['overlayPhrasals']:4d} phrasals, {t['overlayIrregulars']:4d} irregulars"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
