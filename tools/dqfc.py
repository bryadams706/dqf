#!/usr/bin/env python3
"""
dqfc.py — Ahead-of-Time (AOT) 4-Tier Unsigned-Rail `.dqf` Compiler, Chiral16 File Healer & Rosetta Verifier (`v2`).

Implements the locked 4-Tier `.dqf` Physical-Math Architecture (`abstractions == null`):
  1. `*.orbit.dqf` (`ORBIT`)     : Stateless 1-op reversible shift-swap-add atom (`OP_FWD` / `OP_REV`)
                                   on unsigned symmetric `DC_OFFSET` rails (`0 <= W <= 2*R`, `#@(0,0)` at `R`,
                                   all-ones `FUSE` sentinel). Zero raw JS, zero floats, zero 32-bit `<<` traps.
                                   Compile-time Python bijection prover verifies `OP_REV(OP_FWD(W)) == W` (`0 LSB`).
  2. `*.mod.dqf`   (`MODULE`)    : Single-parent (`MOUNT_BASE`) orbit chain + integer `LATTICE` tick ratio +
                                   enclosed state registers behind clamped `BULKHEAD_IN` / `BULKHEAD_OUT` pins.
  3. `*.base.dqf`  (`BASE`)      : Enclosing `b3` bounded chamber (`Uint16Array` / `Uint32Array` bus grounded to
                                   `DC_OFFSET` `R`), enforcing strict single-parent ownership, rail matching
                                   (unless explicit `rail_wedge`), composite `POLARITY` multiplication, automatic
                                   right-to-left `stepBusRev`, `inspectBus()` raw/delta dual readout, and outer
                                   bulkhead `RangeError` trip on `FUSE` (`CLASS-39` / `Gate 3C`).
  4. `*.cart.dqf`  (`CARTRIDGE`) : Keyed `XX1` cartridge mounting enclosed `*.base.dqf` chambers, binding
                                   `docs/DQF - Rosetta.txt` clauses via `rosetta_oracle.py`, and emitting zero-closure
                                   `0 deg` `src/*.js` + `180 deg` `lexicons/dqf_code_registry.json` entries.

Every `.dqf` file carries a CRLF-immune `Chiral16` (`CRC16-CCITT` `0x1021` per 32-bit block + `LEN` + `F257` + `F65537`)
`SEAL` line that deterministically heals 100% of single-bit storage rot in O(1) and trips the `!` Seal Breaker on
multi-bit tampering before emitting a single byte of output.

Hard Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import pathlib
import re
import subprocess
import sys
import time
from dataclasses import dataclass
from typing import Any, Dict, List, Optional, Sequence, Tuple

TOOLS_DIR = pathlib.Path(__file__).resolve().parent
REPO_ROOT = TOOLS_DIR.parent
REGISTRY_PATH = REPO_ROOT / "lexicons" / "dqf_code_registry.json"

sys.path.insert(0, str(TOOLS_DIR))
import compile_rosetta  # noqa: E402
import dqf_static_audit  # noqa: E402
import rosetta_oracle  # noqa: E402

MAX_SAFE_INT53 = 9007199254740991
CEIL_SQ53 = 94906265
CEIL_B_NORM53 = 67108863
CEIL_MUL53 = 54794158

# ============================================================================
# SECTION 0: UNSIGNED SYMMETRIC `DC_OFFSET` RAIL PRESETS (`0 <= W <= 2*R`)
# ============================================================================

UNSIGNED_RAILS: Dict[str, Dict[str, Any]] = {
    "u16_rail": {
        "name": "u16_rail",
        "typedArray": "Uint16Array",
        "wireTypes": frozenset({"u16"}),
        "R": 32767,
        "maxWire": 65534,
        "fuse": 65535,
        "shr31Safe": True,
    },
    "u24_pcm_rail": {
        "name": "u24_pcm_rail",
        "typedArray": "Uint32Array",
        "wireTypes": frozenset({"u24"}),
        "R": 8388607,
        "maxWire": 16777214,
        "fuse": 4294967295,
        "shr31Safe": True,
    },
    "u27_mul_rail": {
        "name": "u27_mul_rail",
        "typedArray": "Uint32Array",
        "wireTypes": frozenset({"u27"}),
        "R": 54794158,
        "maxWire": 109588316,
        "fuse": 4294967295,
        "shr31Safe": True,
    },
    "u27_norm_rail": {
        "name": "u27_norm_rail",
        "typedArray": "Uint32Array",
        "wireTypes": frozenset({"u27", "u27n"}),
        "R": 67108863,
        "maxWire": 134217726,
        "fuse": 4294967295,
        "shr31Safe": True,
    },
    "u28_sq_rail": {
        "name": "u28_sq_rail",
        "typedArray": "Uint32Array",
        "wireTypes": frozenset({"u28"}),
        "R": 94906265,
        "maxWire": 189812530,
        "fuse": 4294967295,
        "shr31Safe": True,
    },
    "u32_rail": {
        "name": "u32_rail",
        "typedArray": "Uint32Array",
        "wireTypes": frozenset({"u32"}),
        "R": 2147483647,
        "maxWire": 4294967294,
        "fuse": 4294967295,
        "shr31Safe": False,
    },
}

LAYER0_FORBIDDEN_NOUNS = frozenset(
    {
        "freqTenths",
        "sampleRate",
        "bpm",
        "pluckNode",
        "drumKind",
        "vowelId",
        "pickupPos",
        "wireMix",
        "l12DriveBand",
    }
)

VALID_ROSETTA_CLAUSES: Dict[str, str] = {
    "KERNEL.Ceilings53": "KERNEL",
    "L01.Unity4": "L01",
    "L02.Tape": "L02",
    "L04.Sqrt_Pell_665857": "L04",
    "L10.CISS_Stencil": "L10",
    "L10_EXT_QUAD4.Orbit": "L10_EXT_QUAD4",
    "L12.Galois_Conj": "L12",
    "L12_EXT_4BAND.T_k": "L12_EXT_4BAND",
    "S08.ScaleShape": "S08",
    "S09.Mersenne_Tower": "S09",
    "S10.Fermat_Walk": "S10",
    "S15.Mirror_Stencil16": "S15",
    "S17.Word_239": "S17",
    "S17.Pell9_Cycle2378": "S17",
    "S18.Watchdog_135": "S18",
    "S19.Damped_7_12": "S19",
    "S20.DC_step": "S20",
    "S20.Window8_Cancel": "S20",
    "S21.String_Nodes": "S21",
    "S23.Chiral16_Wire": "S23",
    "S26.Combs": "S26",
    "S27.Klein4_Cones": "S27",
    "S28.Superhighways": "S28",
    "S32.C_stem": "S32",
    "S33.Bessel_Modes": "S33",
    "S34.Ratios": "S34",
    "S36.HalfAngle_Tsirelson": "S36",
    "S37.Syracuse_Preimage": "S37",
    "S38.Bennett_S20": "S38",
    "S38.Zone2_Tumble": "S38",
}

HEX_RGBA8_RE = re.compile(r"^#[0-9A-Fa-f]{8}$")


class DqfCompileError(Exception):
    """Raised on any .dqf seal, lexical, syntactic, rail, single-parent base, or Rosetta.txt violation."""


# ============================================================================
# SECTION 1: CRLF-IMMUNE `Chiral16` PER-WORD 1-BIT SELF-HEALING FILE SEAL
# ============================================================================

BASE62_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
BASE62_INDEX = {ch: idx for idx, ch in enumerate(BASE62_ALPHABET)}
DEFAULT_SEAL_BLOCK_BYTES = 256
ALLOWED_SEAL_BLOCK_BYTES = frozenset({4, 64, 128, 256})
SEAL_LINE_RE = re.compile(
    r"^(?P<indent>[ \t]*)SEAL[ \t]+LEN:(?P<len>\d+)(?:[ \t]*\|[ \t]*BLK:(?P<blk>\d+))?[ \t]*\|"
    r"[ \t]*CRC16:0x(?P<crc>[0-9A-Fa-f]{4})[ \t]*\|"
    r"[ \t]*F257:(?P<f257>\d+)[ \t]*\|[ \t]*F65537:(?P<f65537>\d+)[ \t]*\|[ \t]*ECC62:(?P<ecc>[0-9A-Za-z]+)[ \t]*$"
)


def crc16_ccitt_8081(data: bytes) -> int:
    crc = 32897  # 0x8081 canonical Chiral16 seed (matches src/wire_ecc.js)
    for b in data:
        crc ^= (b & 255) << 8
        for _ in range(8):
            if (crc & 32768) != 0:
                crc = ((crc << 1) ^ 4129) & 65535
            else:
                crc = (crc << 1) & 65535
    return crc


_CHIRAL_SYND_CACHE: Dict[int, Dict[int, int]] = {}


def get_chiral_syndrome_map(block_bytes: int) -> Dict[int, int]:
    """O(N) GF(2) CRC16-CCITT (0x1021, period 32,767 bits) single-bit syndrome table for B-byte + 16-bit codewords."""
    if block_bytes in _CHIRAL_SYND_CACHE:
        return _CHIRAL_SYND_CACHE[block_bytes]
    if block_bytes not in ALLOWED_SEAL_BLOCK_BYTES:
        raise DqfCompileError(f"Unsupported SEAL BLK:{block_bytes} (allowed: {sorted(ALLOWED_SEAL_BLOCK_BYTES)})")
    smap: Dict[int, int] = {}
    data_bits = block_bytes * 8
    for j in range(16):
        smap[1 << (15 - j)] = data_bits + j
    syn = 1 << 8
    for _ in range(8):
        syn = (((syn << 1) ^ 4129) & 65535) if (syn & 32768) else ((syn << 1) & 65535)
    for bit in range(data_bits - 1, -1, -1):
        smap[syn] = bit
        syn = (((syn << 1) ^ 4129) & 65535) if (syn & 32768) else ((syn << 1) & 65535)
    if len(smap) != data_bits + 16:
        raise AssertionError(f"Chiral16 {data_bits + 16}-bit syndrome collision: {len(smap)} != {data_bits + 16}")
    _CHIRAL_SYND_CACHE[block_bytes] = smap
    return smap


def encode_u16_base62_3(val16: int) -> str:
    v = val16 & 65535
    c2 = BASE62_ALPHABET[v % 62]
    v //= 62
    c1 = BASE62_ALPHABET[v % 62]
    c0 = BASE62_ALPHABET[v // 62]
    return c0 + c1 + c2


def decode_u16_base62_3(tri: str) -> int:
    if len(tri) != 3 or any(ch not in BASE62_INDEX for ch in tri):
        raise DqfCompileError(f"Invalid Base62 ECC62 triplet '{tri}'")
    val = BASE62_INDEX[tri[0]] * 3844 + BASE62_INDEX[tri[1]] * 62 + BASE62_INDEX[tri[2]]
    if val > 65535:
        raise DqfCompileError(f"Out-of-range Base62 ECC62 triplet '{tri}' ({val} > 65535)")
    return val


def fermat_file_residues(payload: bytes) -> Tuple[int, int, int]:
    crc = crc16_ccitt_8081(payload)
    f257 = 0
    f65537 = 0
    for b in payload:
        f257 = (f257 * 3 + b) % 257
        f65537 = (f65537 * 257 + b) % 65537
    return (crc, f257, f65537)


def split_dqf_seal_payload(raw_text: str) -> Tuple[List[str], int, Optional[re.Match[str]], str]:
    norm = raw_text.replace("\r\n", "\n").replace("\r", "\n")
    lines = norm.split("\n")
    if lines and lines[-1] == "":
        lines = lines[:-1]
    seal_idx = -1
    seal_match: Optional[re.Match[str]] = None
    for idx, ln in enumerate(lines):
        stripped = ln.lstrip(" \t")
        if stripped.startswith("SEAL ") or stripped.startswith("SEAL\t") or stripped == "SEAL":
            if seal_idx >= 0:
                raise DqfCompileError("Multiple SEAL lines detected in .dqf file (max 1 allowed)")
            seal_idx = idx
            seal_match = SEAL_LINE_RE.match(ln)
    body_lines = [ln for idx, ln in enumerate(lines) if idx != seal_idx]
    canonical_str = "\n".join(body_lines) + "\n"
    return (lines, seal_idx, seal_match, canonical_str)


def compute_seal_line(canonical_payload: bytes, indent: str = "  ", block_bytes: int = DEFAULT_SEAL_BLOCK_BYTES) -> str:
    if block_bytes not in ALLOWED_SEAL_BLOCK_BYTES:
        raise DqfCompileError(f"Unsupported SEAL block_bytes={block_bytes}")
    crc16, f257, f65537 = fermat_file_residues(canonical_payload)
    n_bytes = len(canonical_payload)
    n_blocks = max(1, (n_bytes + block_bytes - 1) // block_bytes)
    padded = canonical_payload + (b"\x00" * (n_blocks * block_bytes - n_bytes))
    ecc_parts: List[str] = []
    for blk in range(n_blocks):
        chunk = padded[blk * block_bytes : (blk + 1) * block_bytes]
        ecc_parts.append(encode_u16_base62_3(crc16_ccitt_8081(chunk)))
    ecc_str = "".join(ecc_parts)
    blk_tag = f" | BLK:{block_bytes}" if block_bytes != 4 else ""
    return f"{indent}SEAL LEN:{n_bytes}{blk_tag} | CRC16:0x{crc16:04X} | F257:{f257} | F65537:{f65537} | ECC62:{ecc_str}"


def stamp_dqf_text_seal(raw_text: str, block_bytes: int = DEFAULT_SEAL_BLOCK_BYTES) -> str:
    lines, seal_idx, _m, canonical_str = split_dqf_seal_payload(raw_text)
    payload_bytes = canonical_str.encode("utf-8")
    if seal_idx >= 0:
        indent_m = re.match(r"^([ \t]*)", lines[seal_idx])
        indent = indent_m.group(1) if indent_m else "  "
        lines[seal_idx] = compute_seal_line(payload_bytes, indent=indent, block_bytes=block_bytes)
    else:
        # Insert right before closing `END` or `}`
        insert_at = len(lines)
        for idx in range(len(lines) - 1, -1, -1):
            st = lines[idx].strip()
            if st in ("END", "}"):
                insert_at = idx
                break
        lines.insert(insert_at, compute_seal_line(payload_bytes, indent="  ", block_bytes=block_bytes))
    return "\n".join(lines) + "\n"


def verify_or_heal_dqf_text(
    raw_text: str,
    filepath: str = "<memory>",
    require_seal: bool = True,
) -> Dict[str, Any]:
    lines, seal_idx, seal_match, canonical_str = split_dqf_seal_payload(raw_text)
    if seal_idx < 0:
        if require_seal:
            raise DqfCompileError(
                f"{filepath}: missing mandatory Chiral16 SEAL line — run `python tools/dqfc.py seal {filepath}`"
            )
        return {"status": "UNSEALED_MEMORY", "healed": False, "healedBit": -1, "text": raw_text}

    if seal_match is None:
        raise DqfCompileError(f"{filepath}:{seal_idx + 1}: malformed SEAL syntax (`{lines[seal_idx].strip()}`)")

    exp_len = int(seal_match.group("len"))
    blk_bytes = int(seal_match.group("blk")) if seal_match.group("blk") else 4
    synd_map = get_chiral_syndrome_map(blk_bytes)
    data_bits_per_blk = blk_bytes * 8
    codeword_bits = data_bits_per_blk + 16
    exp_crc = int(seal_match.group("crc"), 16)
    exp_f257 = int(seal_match.group("f257"))
    exp_f65537 = int(seal_match.group("f65537"))
    ecc_str = seal_match.group("ecc")
    indent = seal_match.group("indent")

    payload = bytearray(canonical_str.encode("utf-8"))
    if len(payload) != exp_len:
        raise DqfCompileError(
            f"{filepath}:[! SEAL BREAKER] payload byte length {len(payload)} != SEAL LEN:{exp_len} (multi-bit edit)"
        )
    n_blocks = max(1, (exp_len + blk_bytes - 1) // blk_bytes) if blk_bytes != 4 else ((exp_len + 3) // 4)
    if len(ecc_str) != n_blocks * 3:
        raise DqfCompileError(
            f"{filepath}:[! SEAL BREAKER] ECC62 length {len(ecc_str)} != {n_blocks * 3} expected triplets"
        )

    tags = [decode_u16_base62_3(ecc_str[k * 3 : (k + 1) * 3]) for k in range(n_blocks)]
    padded = bytearray(payload) + bytearray(n_blocks * blk_bytes - exp_len)

    dirty_blocks: List[Tuple[int, int]] = []
    for blk in range(n_blocks):
        chunk = bytes(padded[blk * blk_bytes : (blk + 1) * blk_bytes])
        syn = (crc16_ccitt_8081(chunk) ^ tags[blk]) & 65535
        if syn != 0:
            dirty_blocks.append((blk, syn))

    if len(dirty_blocks) > 1:
        raise DqfCompileError(
            f"{filepath}:[! SEAL BREAKER] unrecoverable multi-block corruption across {len(dirty_blocks)} blocks"
        )

    if len(dirty_blocks) == 0:
        got_crc, got_f257, got_f65537 = fermat_file_residues(bytes(payload))
        if (got_crc, got_f257, got_f65537) != (exp_crc, exp_f257, exp_f65537):
            raise DqfCompileError(
                f"{filepath}:[! SEAL BREAKER] Fermat/CRC header mismatch ({got_crc:04X},{got_f257},{got_f65537}) "
                f"!= ({exp_crc:04X},{exp_f257},{exp_f65537})"
            )
        return {"status": "VALID", "healed": False, "healedBit": -1, "text": "\n".join(lines) + "\n"}

    # Exactly 1 dirty block -> locate exact single-bit syndrome in (8*B + 16)-bit Chiral16 codeword
    blk_idx, syn = dirty_blocks[0]
    bit_in_cw = synd_map.get(syn)
    if bit_in_cw is None:
        raise DqfCompileError(
            f"{filepath}:[! SEAL BREAKER] multi-bit corruption in block {blk_idx} (syndrome 0x{syn:04X} not in single-bit table)"
        )

    if bit_in_cw < data_bits_per_blk:
        byte_pos = blk_idx * blk_bytes + (bit_in_cw >> 3)
        if byte_pos >= exp_len:
            raise DqfCompileError(f"{filepath}:[! SEAL BREAKER] out-of-payload padding syndrome at block {blk_idx}")
        bit_mask = 1 << (7 - (bit_in_cw & 7))
        healed_payload = bytearray(payload)
        healed_payload[byte_pos] ^= bit_mask
        got_crc, got_f257, got_f65537 = fermat_file_residues(bytes(healed_payload))
        if (got_crc, got_f257, got_f65537) != (exp_crc, exp_f257, exp_f65537):
            raise DqfCompileError(
                f"{filepath}:[! SEAL BREAKER] multi-bit burst in block {blk_idx} rejected by Fermat (257/65537) cross-check"
            )
        try:
            healed_body_str = bytes(healed_payload).decode("utf-8")
        except UnicodeDecodeError as exc:
            raise DqfCompileError(f"{filepath}:[! SEAL BREAKER] healed byte was non-UTF8: {exc}") from exc
        healed_body_lines = healed_body_str[:-1].split("\n") if healed_body_str.endswith("\n") else healed_body_str.split("\n")
        rebuilt_lines = list(healed_body_lines[:seal_idx]) + [compute_seal_line(bytes(healed_payload), indent=indent, block_bytes=blk_bytes)] + list(healed_body_lines[seal_idx:])
        return {
            "status": "HEALED_1BIT_PAYLOAD",
            "healed": True,
            "healedBit": byte_pos * 8 + (bit_in_cw & 7),
            "healedByte": byte_pos,
            "text": "\n".join(rebuilt_lines) + "\n",
        }

    # data_bits_per_blk <= bit_in_cw < codeword_bits: 1-bit flip inside ECC62 tag of block `blk_idx` while payload is intact!
    got_crc, got_f257, got_f65537 = fermat_file_residues(bytes(payload))
    if (got_crc, got_f257, got_f65537) != (exp_crc, exp_f257, exp_f65537):
        raise DqfCompileError(f"{filepath}:[! SEAL BREAKER] simultaneous ECC62 and payload corruption")
    rebuilt_lines2 = list(lines)
    rebuilt_lines2[seal_idx] = compute_seal_line(bytes(payload), indent=indent, block_bytes=blk_bytes)
    return {
        "status": "HEALED_1BIT_ECC_TAG",
        "healed": True,
        "healedBit": blk_idx * codeword_bits + bit_in_cw,
        "healedByte": -1,
        "text": "\n".join(rebuilt_lines2) + "\n",
    }


def read_sealed_dqf(dqf_path: pathlib.Path, heal_in_place: bool = False) -> Tuple[str, Dict[str, Any]]:
    raw = dqf_path.read_text(encoding="utf-8")
    res = verify_or_heal_dqf_text(raw, str(dqf_path), require_seal=True)
    if res["healed"] and heal_in_place:
        dqf_path.write_text(res["text"], encoding="utf-8")
    return (res["text"], res)


# ============================================================================
# SECTION 2: INTEGER-ONLY LEXER (`FloatLiteral == 0` & ZERO BIT-SHIFT TRAPS)
# ============================================================================

@dataclass(frozen=True)
class Token:
    kind: str
    val: str
    line: int
    col: int


MULTI_CHAR_OPS = ("|==|", "..", "->", "<=>", "<=", ">=", "==", "!=", "&&", "||", "#@")
SINGLE_CHAR_PUNCT = frozenset("(){}[]:,;=_#/|^~$!+-*%<>@?")


def strip_seal_line_preserving_line_numbers(text: str) -> str:
    out_lines: List[str] = []
    for ln in text.replace("\r\n", "\n").replace("\r", "\n").split("\n"):
        st = ln.lstrip(" \t")
        if st.startswith("SEAL ") or st.startswith("SEAL\t") or st == "SEAL":
            out_lines.append("")
        else:
            out_lines.append(ln)
    return "\n".join(out_lines)


def lex_dqf(source: str, filepath: str = "<memory>", allow_hash_comments: bool = False) -> List[Token]:
    clean_src = strip_seal_line_preserving_line_numbers(source)
    tokens: List[Token] = []
    n = len(clean_src)
    i = 0
    line = 1
    col = 1

    while i < n:
        ch = clean_src[i]
        if ch == "\n":
            line += 1
            col = 1
            i += 1
            continue
        if ch in (" ", "\t", "\r"):
            col += 1
            i += 1
            continue
        # Line comment: `-- ...` or `// ...`, plus `# ...` in uppercase ORBIT/MODULE/BASE files
        is_hash_comment = allow_hash_comments and ch == "#" and (i + 1 >= n or clean_src[i + 1] != "@")
        if (
            is_hash_comment
            or (ch == "-" and i + 1 < n and clean_src[i + 1] == "-")
            or (ch == "/" and i + 1 < n and clean_src[i + 1] == "/")
        ):
            while i < n and clean_src[i] != "\n":
                i += 1
                col += 1
            continue
        # Block comment: `/* ... */`
        if ch == "/" and i + 1 < n and clean_src[i + 1] == "*":
            start_ln, start_col = line, col
            i += 2
            col += 2
            closed = False
            while i + 1 < n:
                if clean_src[i] == "*" and clean_src[i + 1] == "/":
                    i += 2
                    col += 2
                    closed = True
                    break
                if clean_src[i] == "\n":
                    line += 1
                    col = 1
                else:
                    col += 1
                i += 1
            if not closed:
                raise DqfCompileError(f"{filepath}:{start_ln}:{start_col}: unterminated /* ... */ comment")
            continue
        # Raw fenced block `{{{ ... }}}` (allowed ONLY in Tier-4 CARTRIDGE airlock gradients/breakers, forbidden in ORBIT/MODULE/BASE!)
        if ch == "{" and i + 2 < n and clean_src[i + 1] == "{" and clean_src[i + 2] == "{":
            start_ln, start_col = line, col
            i += 3
            col += 3
            buf: List[str] = []
            closed = False
            while i + 2 < n:
                if clean_src[i] == "}" and clean_src[i + 1] == "}" and clean_src[i + 2] == "}":
                    i += 3
                    col += 3
                    closed = True
                    break
                if clean_src[i] == "\n":
                    line += 1
                    col = 1
                else:
                    col += 1
                buf.append(clean_src[i])
                i += 1
            if not closed:
                raise DqfCompileError(f"{filepath}:{start_ln}:{start_col}: unterminated {{{{{{ ... }}}}}} block")
            raw_body = "".join(buf)
            cleaned_js = dqf_static_audit.strip_js_comments_and_strings(raw_body)
            m_fl = re.search(r"(?<![A-Za-z0-9_$\.])\d+\.\d+", cleaned_js)
            if m_fl:
                raise DqfCompileError(
                    f"{filepath}:{start_ln}:{start_col}: forbidden floating-point literal '{m_fl.group(0)}' inside .dqf block (FloatLiteral == 0)"
                )
            tokens.append(Token("RAW_BLOCK", raw_body, start_ln, start_col))
            continue
        # 8-digit `#RRGGBBAA` hex color token (for integer UI_LAYOUT declarations)
        if ch == "#" and i + 9 <= n and HEX_RGBA8_RE.match(clean_src[i : i + 9]):
            tokens.append(Token("HEX_COLOR", clean_src[i : i + 9], line, col))
            col += 9
            i += 9
            continue
        # String literal
        if ch == '"':
            start_ln, start_col = line, col
            i += 1
            col += 1
            s_chars: List[str] = []
            closed = False
            while i < n:
                sc = clean_src[i]
                if sc == "\\" and i + 1 < n:
                    nxt = clean_src[i + 1]
                    esc_map = {"n": "\n", "t": "\t", '"': '"', "\\": "\\"}
                    s_chars.append(esc_map.get(nxt, nxt))
                    i += 2
                    col += 2
                    continue
                if sc == '"':
                    i += 1
                    col += 1
                    closed = True
                    break
                if sc == "\n":
                    raise DqfCompileError(f"{filepath}:{start_ln}:{start_col}: newline inside string literal")
                s_chars.append(sc)
                i += 1
                col += 1
            if not closed:
                raise DqfCompileError(f"{filepath}:{start_ln}:{start_col}: unterminated string literal")
            tokens.append(Token("STR", "".join(s_chars), start_ln, start_col))
            continue
        # Explicit `+1` / `-1` or signed/unsigned integer literal (rejects decimal floats immediately!)
        if ch.isdigit() or (
            ch in ("-", "+")
            and i + 1 < n
            and clean_src[i + 1].isdigit()
            and (not tokens or tokens[-1].val in ("POLARITY", "(", "[", ",", ":", "=", "==", "!=", "<", "<=", ">", ">=", "&&", "||", "+", "-"))
        ):
            start_ln, start_col = line, col
            j = i + 1 if ch in ("-", "+") else i
            while j < n and clean_src[j].isdigit():
                j += 1
            if j < n and clean_src[j] == "." and (j + 1 < n and clean_src[j + 1].isdigit()):
                bad_end = j + 1
                while bad_end < n and clean_src[bad_end].isdigit():
                    bad_end += 1
                bad_tok = clean_src[i:bad_end]
                raise DqfCompileError(
                    f"{filepath}:{start_ln}:{start_col}: forbidden floating-point token '{bad_tok}' — .dqf admits pure integers only (FloatLiteral == 0)"
                )
            raw_int = clean_src[i:j]
            tokens.append(Token("INT", raw_int.lstrip("+") if raw_int != "+1" else "+1", start_ln, start_col))
            col += j - i
            i = j
            continue
        # Hard-block raw JS bit-shift operators `<<`, `>>`, `>>>` inside .dqf declarations (`CLASS-01` / `CLASS-10`)
        if clean_src.startswith("<<", i) or clean_src.startswith(">>", i):
            bad_shift = ">>>" if clean_src.startswith(">>>", i) else clean_src[i : i + 2]
            raise DqfCompileError(
                f"{filepath}:{line}:{col}: raw 32-bit shift '{bad_shift}' is forbidden in .dqf (CLASS-01/10); "
                "use rail-safe SHL1, SHL2, SHL1_GROUND, SHR1_GROUND, or SHR1_EXACT"
            )
        # Multi-character operators
        matched_multi = ""
        for mop in MULTI_CHAR_OPS:
            if clean_src.startswith(mop, i):
                matched_multi = mop
                break
        if matched_multi:
            tokens.append(Token("OP", matched_multi, line, col))
            col += len(matched_multi)
            i += len(matched_multi)
            continue
        # Identifiers
        if ch.isalpha() or (ch == "_" and i + 1 < n and (clean_src[i + 1].isalnum() or clean_src[i + 1] == "_")):
            start_ln, start_col = line, col
            j = i + 1
            while j < n and (clean_src[j].isalnum() or clean_src[j] in ("_", ".")):
                if clean_src[j] == "." and j + 1 < n and clean_src[j + 1] == ".":
                    break
                j += 1
            tokens.append(Token("IDENT", clean_src[i:j], start_ln, start_col))
            col += j - i
            i = j
            continue
        if ch in SINGLE_CHAR_PUNCT:
            tokens.append(Token("PUNCT", ch, line, col))
            col += 1
            i += 1
            continue

        raise DqfCompileError(f"{filepath}:{line}:{col}: unexpected character '{ch}' in .dqf source")

    tokens.append(Token("EOF", "", line, col))
    return tokens


# ============================================================================
# SECTION 3: TIER-1 `.orbit.dqf` SHIFT-SWAP-ADD EXPRESSION AST, EVALUATOR & JS LOWERING
# ============================================================================

ORBIT_INTRINSICS_ARITY: Dict[str, int] = {
    "SHL1": 1,
    "SHL2": 1,
    "SHR1_EXACT": 1,
    "IN_RAIL": 1,
    "SHL1_GROUND": 2,
    "SHR1_GROUND": 2,
    "INV_GROUND": 2,
    "EVEN_DELTA": 2,
    "ODD_DELTA": 2,
    "PARITY_DELTA": 2,
    "OP_S_L02": 2,
    "OP_D0_L02": 2,
    "MUL_SIGN": 2,
    "SIGN_L02": 3,
    "IN_WINDOW": 3,
    "SHEAR_Q24": 4,
}

ORBIT_STOP_WORDS = frozenset(
    {
        "GUARD_FWD",
        "OP_FWD",
        "GUARD_REV",
        "OP_REV",
        "ELSE",
        "BREAKER",
        "END",
        "SEAL",
    }
)


class OrbitExprParser:
    """Pure shift-swap-add recursive-descent parser for `.orbit.dqf` guards and wire equations."""

    def __init__(self, parser: "DqfParser", allowed_vars: frozenset[str]) -> None:
        self.p = parser
        self.allowed_vars = allowed_vars

    def parse_expr(self) -> Dict[str, Any]:
        return self.parse_or()

    def parse_or(self) -> Dict[str, Any]:
        node = self.parse_and()
        while self.p.cur().val == "||":
            self.p.pos += 1
            rhs = self.parse_and()
            node = {"kind": "bin", "op": "||", "lhs": node, "rhs": rhs}
        return node

    def parse_and(self) -> Dict[str, Any]:
        node = self.parse_cmp()
        while self.p.cur().val == "&&":
            self.p.pos += 1
            rhs = self.parse_cmp()
            node = {"kind": "bin", "op": "&&", "lhs": node, "rhs": rhs}
        return node

    def parse_cmp(self) -> Dict[str, Any]:
        node = self.parse_add()
        if self.p.cur().val in ("==", "!=", "<", "<=", ">", ">="):
            op = self.p.cur().val
            self.p.pos += 1
            rhs = self.parse_add()
            return {"kind": "bin", "op": op, "lhs": node, "rhs": rhs}
        return node

    def parse_add(self) -> Dict[str, Any]:
        node = self.parse_primary()
        while self.p.cur().val in ("+", "-"):
            op = self.p.cur().val
            self.p.pos += 1
            rhs = self.parse_primary()
            node = {"kind": "bin", "op": op, "lhs": node, "rhs": rhs}
        return node

    def parse_primary(self) -> Dict[str, Any]:
        t = self.p.cur()
        if t.val in ("*", "/", "%"):
            raise self.p.err(f"general arithmetic operator '{t.val}' is forbidden in .orbit.dqf; use shift-swap-add intrinsics", t)
        if t.val == "(":
            self.p.pos += 1
            inner = self.parse_expr()
            self.p.eat("PUNCT", ")")
            return inner
        if t.kind == "INT":
            self.p.pos += 1
            return {"kind": "lit", "val": int(t.val)}
        if t.kind == "IDENT":
            name = t.val
            if name in ORBIT_STOP_WORDS:
                raise self.p.err(f"unexpected keyword '{name}' inside orbit expression", t)
            self.p.pos += 1
            if self.p.cur().val == "(":
                if name not in ORBIT_INTRINSICS_ARITY:
                    raise self.p.err(
                        f"unknown or disallowed .orbit.dqf intrinsic '{name}' (allowed: {sorted(ORBIT_INTRINSICS_ARITY)})",
                        t,
                    )
                self.p.pos += 1
                args: List[Dict[str, Any]] = []
                if self.p.cur().val != ")":
                    args.append(self.parse_expr())
                    while self.p.match_val(","):
                        args.append(self.parse_expr())
                self.p.eat("PUNCT", ")")
                exp_arity = ORBIT_INTRINSICS_ARITY[name]
                if len(args) != exp_arity:
                    raise self.p.err(f"intrinsic '{name}' requires {exp_arity} argument(s), got {len(args)}", t)
                return {"kind": "call", "fn": name, "args": args}
            if name not in self.allowed_vars:
                raise self.p.err(f"undeclared wire or rail symbol '{name}' in .orbit.dqf (allowed: {sorted(self.allowed_vars)})", t)
            return {"kind": "var", "name": name}
        raise self.p.err("expected wire identifier, integer literal, parenthesized expression, or shift-swap-add intrinsic", t)


def eval_orbit_expr_py(node: Dict[str, Any], env: Dict[str, int], rail_max: int) -> Any:
    k = node["kind"]
    if k == "lit":
        return int(node["val"])
    if k == "var":
        return int(env[node["name"]])
    if k == "bin":
        op = node["op"]
        if op == "&&":
            return bool(eval_orbit_expr_py(node["lhs"], env, rail_max)) and bool(eval_orbit_expr_py(node["rhs"], env, rail_max))
        if op == "||":
            return bool(eval_orbit_expr_py(node["lhs"], env, rail_max)) or bool(eval_orbit_expr_py(node["rhs"], env, rail_max))
        lv = int(eval_orbit_expr_py(node["lhs"], env, rail_max))
        rv = int(eval_orbit_expr_py(node["rhs"], env, rail_max))
        if op == "+":
            return lv + rv
        if op == "-":
            return lv - rv
        if op == "==":
            return lv == rv
        if op == "!=":
            return lv != rv
        if op == "<":
            return lv < rv
        if op == "<=":
            return lv <= rv
        if op == ">":
            return lv > rv
        if op == ">=":
            return lv >= rv
        raise AssertionError(f"Unhandled binary op {op}")
    if k == "call":
        fn = node["fn"]
        av = [int(eval_orbit_expr_py(a, env, rail_max)) for a in node["args"]]
        if fn == "SHL1":
            return 2 * av[0]
        if fn == "SHL2":
            return 4 * av[0]
        if fn == "SHR1_EXACT":
            if av[0] < 0 or (av[0] & 1) != 0:
                raise ValueError(f"SHR1_EXACT parity/sign violation on {av[0]}")
            return av[0] // 2
        if fn == "IN_RAIL":
            return 0 <= av[0] <= rail_max
        if fn == "SHL1_GROUND":
            return (2 * av[0]) - av[1]
        if fn == "SHR1_GROUND":
            s = av[0] + av[1]
            if s < 0 or (s & 1) != 0:
                raise ValueError(f"SHR1_GROUND parity/sign violation on W={av[0]}, R={av[1]}")
            return s // 2
        if fn == "INV_GROUND":
            return (2 * av[1]) - av[0]
        if fn == "PARITY_DELTA":
            return (av[0] & 1) ^ (av[1] & 1)
        if fn == "EVEN_DELTA":
            return ((av[0] & 1) ^ (av[1] & 1)) == 0
        if fn == "ODD_DELTA":
            return ((av[0] & 1) ^ (av[1] & 1)) == 1
        if fn == "OP_S_L02":
            op_code = av[0] - av[1]
            return 1 if op_code <= 2 else -1
        if fn == "OP_D0_L02":
            op_code = av[0] - av[1]
            return (op_code - 1) & 1
        if fn == "MUL_SIGN":
            if av[0] not in (-1, 1):
                raise ValueError(f"MUL_SIGN requires s in {{-1, +1}}, got {av[0]}")
            return av[1] if av[0] == 1 else -av[1]
        if fn == "SIGN_L02":
            wa, wb, r = av[0], av[1], av[2]
            bit = (1 if wa < r else 0) ^ (1 if wb <= r else 0)
            return -1 if bit != 0 else 1
        if fn == "IN_WINDOW":
            return av[1] <= av[0] <= av[2]
        if fn == "SHEAR_Q24":
            dy = av[0] - av[2]
            dk = av[1] - av[3]
            prod = dy * dk
            if abs(prod) > MAX_SAFE_INT53:
                raise ValueError("SHEAR_Q24 exceeded 53-bit product ceiling")
            # Match JS Math.trunc(prod / 16777216) truncation toward zero!
            return int(prod / 16777216) if prod >= 0 else -((-prod) // 16777216)
    raise AssertionError(f"Unknown orbit AST node {node}")


def emit_orbit_expr_js(node: Dict[str, Any], shr31_safe: bool, rail_max_sym: str) -> str:
    k = node["kind"]
    if k == "lit":
        v = int(node["val"])
        return str(v) if v >= 0 else f"({v})"
    if k == "var":
        return str(node["name"])
    if k == "bin":
        op = node["op"]
        js_op = "===" if op == "==" else ("!==" if op == "!=" else op)
        lhs = emit_orbit_expr_js(node["lhs"], shr31_safe, rail_max_sym)
        rhs = emit_orbit_expr_js(node["rhs"], shr31_safe, rail_max_sym)
        return f"({lhs} {js_op} {rhs})"
    if k == "call":
        fn = node["fn"]
        a = [emit_orbit_expr_js(arg, shr31_safe, rail_max_sym) for arg in node["args"]]
        if fn == "SHL1":
            return f"({a[0]} * 2)"
        if fn == "SHL2":
            return f"({a[0]} * 4)"
        if fn == "SHR1_EXACT":
            return f"floorShr1({a[0]})"
        if fn == "IN_RAIL":
            return f"(({a[0]} >= 0) && ({a[0]} <= {rail_max_sym}))"
        if fn == "SHL1_GROUND":
            return f"(({a[0]} * 2) - {a[1]})"
        if fn == "SHR1_GROUND":
            return f"floorShr1({a[0]} + {a[1]})"
        if fn == "INV_GROUND":
            return f"(({a[1]} * 2) - {a[0]})"
        if fn == "PARITY_DELTA":
            return f"(({a[0]} & 1) ^ ({a[1]} & 1))"
        if fn == "EVEN_DELTA":
            return f"((({a[0]} & 1) ^ ({a[1]} & 1)) === 0)"
        if fn == "ODD_DELTA":
            return f"((({a[0]} & 1) ^ ({a[1]} & 1)) !== 0)"
        if fn == "OP_S_L02":
            return f"((({a[0]} - {a[1]}) <= 2) ? 1 : -1)"
        if fn == "OP_D0_L02":
            return f"((({a[0]} - {a[1]}) - 1) & 1)"
        if fn == "MUL_SIGN":
            return f"(({a[0]} === 1) ? {a[1]} : -({a[1]}))"
        if fn == "SIGN_L02":
            return f"((((({a[0]} < {a[2]}) ? 1 : 0) ^ (({a[1]} <= {a[2]}) ? 1 : 0)) !== 0) ? -1 : 1)"
        if fn == "IN_WINDOW":
            return f"(({a[0]} >= {a[1]}) && ({a[0]} <= {a[2]}))"
        if fn == "SHEAR_Q24":
            return f"cleanZero(Math.trunc((({a[0]} - {a[2]}) * ({a[1]} - {a[3]})) / 16777216))"
    raise AssertionError(f"Unhandled orbit expr node {node}")


# ============================================================================
# SECTION 4: UNIFIED 4-TIER `.dqf` PARSER (`ORBIT`, `MODULE`, `BASE`, `CARTRIDGE`)
# ============================================================================

class DqfParser:
    def __init__(self, tokens: List[Token], filepath: str = "<memory>") -> None:
        self.tokens = tokens
        self.filepath = filepath
        self.pos = 0

    def cur(self) -> Token:
        return self.tokens[self.pos]

    def peek(self, offset: int = 1) -> Token:
        idx = self.pos + offset
        return self.tokens[idx] if idx < len(self.tokens) else self.tokens[-1]

    def err(self, msg: str, tok: Optional[Token] = None) -> DqfCompileError:
        t = tok or self.cur()
        return DqfCompileError(f"{self.filepath}:{t.line}:{t.col}: {msg} (got {t.kind} '{t.val}')")

    def eat(self, kind: Optional[str] = None, val: Optional[str] = None) -> Token:
        t = self.cur()
        if kind is not None and t.kind != kind:
            raise self.err(f"expected {kind}" + (f" '{val}'" if val else ""), t)
        if val is not None and t.val != val:
            raise self.err(f"expected '{val}'", t)
        self.pos += 1
        return t

    def match_val(self, val: str) -> bool:
        if self.cur().val == val:
            self.pos += 1
            return True
        return False

    def parse_polarity(self) -> int:
        t = self.cur()
        if t.kind == "INT" and t.val in ("+1", "1", "-1"):
            self.pos += 1
            return 1 if t.val in ("+1", "1") else -1
        if t.val in ("+", "-"):
            sign = 1 if t.val == "+" else -1
            self.pos += 1
            n = self.eat("INT")
            if int(n.val) != 1:
                raise self.err("POLARITY must be -1 or +1", n)
            return sign
        raise self.err("POLARITY must be -1 or +1", t)

    def parse_int_tuple_parens(self) -> List[int]:
        self.eat("PUNCT", "(")
        vals: List[int] = [int(self.eat("INT").val)]
        while self.match_val(","):
            vals.append(int(self.eat("INT").val))
        self.eat("PUNCT", ")")
        return vals

    def parse_wire_pin_list(self) -> List[Dict[str, str]]:
        self.eat("PUNCT", "|")
        pins: List[Dict[str, str]] = []
        while self.cur().val != "|":
            wname = self.eat("IDENT").val
            self.eat("PUNCT", ":")
            wtype = self.eat("IDENT").val
            pins.append({"name": wname, "type": wtype})
            self.match_val(",")
        self.eat("PUNCT", "|")
        return pins

    def parse_orbit_assign_list(self, base_vars: frozenset[str], target_wires: List[str]) -> Tuple[List[Tuple[str, Dict[str, Any]]], Dict[str, Dict[str, Any]]]:
        lets: List[Tuple[str, Dict[str, Any]]] = []
        assigns: Dict[str, Dict[str, Any]] = {}
        active_vars = set(base_vars)
        target_set = set(target_wires)
        while self.cur().val not in ORBIT_STOP_WORDS and self.cur().kind != "EOF":
            if self.cur().val == "LET":
                self.pos += 1
                lname = self.eat("IDENT").val
                if lname in active_vars or lname in target_set:
                    raise self.err(f"duplicate local LET wire '{lname}'")
                self.eat("PUNCT", "=")
                expr = OrbitExprParser(self, frozenset(active_vars)).parse_expr()
                lets.append((lname, expr))
                active_vars.add(lname)
                self.match_val(";")
                continue
            w_tok = self.eat("IDENT")
            if w_tok.val not in target_set:
                raise self.err(f"assignment target '{w_tok.val}' is not a declared output wire {target_wires}", w_tok)
            if w_tok.val in assigns:
                raise self.err(f"duplicate assignment to output wire '{w_tok.val}'", w_tok)
            self.eat("PUNCT", "=")
            expr = OrbitExprParser(self, frozenset(active_vars)).parse_expr()
            assigns[w_tok.val] = expr
            self.match_val(";")
        missing = [w for w in target_wires if w not in assigns]
        if missing:
            raise self.err(f"orbit operation failed to assign output wire(s): {missing}")
        return (lets, assigns)

    def parse_orbit_file(self) -> Dict[str, Any]:
        self.eat("IDENT", "ORBIT")
        orbit_id = self.eat("IDENT").val

        self.eat("IDENT", "RAIL")
        rail_in = self.eat("IDENT").val
        if rail_in not in UNSIGNED_RAILS:
            raise self.err(f"unknown RAIL '{rail_in}' (allowed: {sorted(UNSIGNED_RAILS)})")
        rail_out = rail_in
        if self.cur().val == "RAIL_OUT":
            self.pos += 1
            rail_out = self.eat("IDENT").val
            if rail_out not in UNSIGNED_RAILS:
                raise self.err(f"unknown RAIL_OUT '{rail_out}' (allowed: {sorted(UNSIGNED_RAILS)})")

        self.eat("IDENT", "POLARITY")
        polarity = self.parse_polarity()

        rosetta_refs: List[str] = ["KERNEL"]
        if self.cur().val == "ROSETTA":
            self.pos += 1
            rosetta_refs = []
            while self.cur().kind == "IDENT" and self.cur().val not in ("DATUM", "CLAMP_IN"):
                rosetta_refs.append(self.eat("IDENT").val)
                self.match_val(",")

        self.eat("IDENT", "DATUM")
        datum_in = self.parse_int_tuple_parens()
        datum_out = list(datum_in)
        if self.cur().val == "DATUM_OUT":
            self.pos += 1
            datum_out = self.parse_int_tuple_parens()

        self.eat("IDENT", "CLAMP_IN")
        pins_in = self.parse_wire_pin_list()
        self.eat("IDENT", "GROUND")
        ground_in_sym = self.eat("IDENT").val

        self.eat("IDENT", "CLAMP_OUT")
        pins_out = self.parse_wire_pin_list()
        self.eat("IDENT", "GROUND")
        ground_out_sym = self.eat("IDENT").val

        if len(datum_in) != len(pins_in) or len(datum_out) != len(pins_out):
            raise self.err("DATUM tuple length must match CLAMP_IN / CLAMP_OUT wire count")

        r_in_cfg = UNSIGNED_RAILS[rail_in]
        r_out_cfg = UNSIGNED_RAILS[rail_out]
        if any(d != r_in_cfg["R"] for d in datum_in):
            raise self.err(f"ORBIT '{orbit_id}' DATUM {datum_in} must sit at {rail_in} R={r_in_cfg['R']}")
        if any(d != r_out_cfg["R"] for d in datum_out):
            raise self.err(f"ORBIT '{orbit_id}' DATUM_OUT {datum_out} must sit at {rail_out} R={r_out_cfg['R']}")

        for pin in pins_in:
            if pin["type"] not in r_in_cfg["wireTypes"]:
                raise self.err(f"CLAMP_IN wire '{pin['name']}: {pin['type']}' incompatible with {rail_in}")
        for pin in pins_out:
            if pin["type"] not in r_out_cfg["wireTypes"]:
                raise self.err(f"CLAMP_OUT wire '{pin['name']}: {pin['type']}' incompatible with {rail_out}")

        const_syms = {"R", "RAIL_MAX", "FUSE", ground_in_sym, ground_out_sym}
        in_names = [p["name"] for p in pins_in]
        out_names = [p["name"] for p in pins_out]

        guard_fwd: Optional[Dict[str, Any]] = None
        if self.cur().val == "GUARD_FWD":
            self.pos += 1
            guard_fwd = OrbitExprParser(self, frozenset(const_syms | set(in_names))).parse_expr()
            self.eat("IDENT", "ELSE")
            self.eat("IDENT", "BREAKER")
            self.eat("IDENT", "FUSE")

        self.eat("IDENT", "OP_FWD")
        lets_fwd, ops_fwd = self.parse_orbit_assign_list(frozenset(const_syms | set(in_names)), out_names)

        guard_rev: Optional[Dict[str, Any]] = None
        if self.cur().val == "GUARD_REV":
            self.pos += 1
            guard_rev = OrbitExprParser(self, frozenset(const_syms | set(out_names))).parse_expr()
            self.eat("IDENT", "ELSE")
            self.eat("IDENT", "BREAKER")
            self.eat("IDENT", "FUSE")

        self.eat("IDENT", "OP_REV")
        lets_rev, ops_rev = self.parse_orbit_assign_list(frozenset(const_syms | set(out_names)), in_names)

        self.eat("IDENT", "END")
        self.eat("EOF")
        return {
            "schema": "DQF-ORBIT-AST-V2",
            "tier": "orbit",
            "sourceFile": self.filepath,
            "id": orbit_id,
            "railIn": rail_in,
            "railOut": rail_out,
            "polarity": polarity,
            "rosetta": rosetta_refs,
            "groundInSym": ground_in_sym,
            "groundOutSym": ground_out_sym,
            "pinsIn": pins_in,
            "pinsOut": pins_out,
            "guardFwd": guard_fwd,
            "letsFwd": lets_fwd,
            "opsFwd": ops_fwd,
            "guardRev": guard_rev,
            "letsRev": lets_rev,
            "opsRev": ops_rev,
        }

    def parse_mod_or_base_file(self, tier_kw: str) -> Dict[str, Any]:
        self.eat("IDENT", tier_kw)
        unit_id = self.eat("IDENT").val

        self.eat("IDENT", "MOUNT_BASE")
        parent_base = self.eat("IDENT").val

        self.eat("IDENT", "RAIL")
        rail_name = self.eat("IDENT").val
        if rail_name not in UNSIGNED_RAILS:
            raise self.err(f"unknown RAIL '{rail_name}' (allowed: {sorted(UNSIGNED_RAILS)})")
        rail_cfg = UNSIGNED_RAILS[rail_name]

        self.eat("IDENT", "POLARITY")
        polarity = self.parse_polarity()

        rosetta_refs: List[str] = ["KERNEL"]
        if self.cur().val == "ROSETTA":
            self.pos += 1
            rosetta_refs = []
            while self.cur().kind == "IDENT" and self.cur().val not in ("DATUM", "LATTICE"):
                rosetta_refs.append(self.eat("IDENT").val)
                self.match_val(",")

        self.eat("IDENT", "DATUM")
        datum_vec = self.parse_int_tuple_parens()
        if any(d != rail_cfg["R"] for d in datum_vec):
            raise self.err(f"{tier_kw} '{unit_id}' DATUM {datum_vec} must equal {rail_name} R={rail_cfg['R']}")

        self.eat("IDENT", "LATTICE")
        lat_num = int(self.eat("INT").val)
        self.eat("PUNCT", ":")
        lat_den = int(self.eat("INT").val)
        if lat_num <= 0 or lat_den <= 0:
            raise self.err("LATTICE ratioNum : ratioDen must be positive integers")

        out_js_path = ""
        if self.cur().val == "OUT":
            self.pos += 1
            out_js_path = self.eat("STR").val

        state_regs: List[Dict[str, Any]] = []
        while self.cur().val == "STATE":
            self.pos += 1
            sname = self.eat("IDENT").val
            self.eat("PUNCT", ":")
            stype = self.eat("IDENT").val
            if stype not in rail_cfg["wireTypes"]:
                raise self.err(f"STATE '{sname}: {stype}' must match {rail_name} wire type")
            self.eat("PUNCT", "[")
            scount = int(self.eat("INT").val)
            self.eat("PUNCT", "]")
            self.eat("PUNCT", "=")
            self.eat("IDENT", "DATUM")
            state_regs.append({"name": sname, "type": stype, "count": scount})

        self.eat("IDENT", "BULKHEAD_IN")
        in_pin_name = self.eat("IDENT").val
        pins_in = self.parse_wire_pin_list()
        self.eat("IDENT", "POLARITY")
        in_pol = self.parse_polarity()

        self.eat("IDENT", "BULKHEAD_OUT")
        out_pin_name = self.eat("IDENT").val
        pins_out = self.parse_wire_pin_list()
        self.eat("IDENT", "POLARITY")
        out_pol = self.parse_polarity()

        for pin in pins_in + pins_out:
            if pin["type"] not in rail_cfg["wireTypes"]:
                raise self.err(f"Bulkhead wire '{pin['name']}: {pin['type']}' must match {rail_name}")

        stages: List[Dict[str, str]] = []
        while self.cur().val in ("REF_ORBIT", "MOUNT_MOD", "MOUNT_BASE"):
            skind = self.eat("IDENT").val
            if tier_kw == "MODULE" and skind != "REF_ORBIT":
                raise self.err("MODULE may only compose REF_ORBIT atoms; use BASE to enclose child modules/bases")
            alias = self.eat("IDENT").val
            self.eat("PUNCT", "=")
            rel_path = self.eat("STR").val if self.cur().kind == "STR" else self.eat("IDENT").val
            stages.append({"kind": skind, "alias": alias, "path": rel_path})

        if not stages:
            raise self.err(f"{tier_kw} '{unit_id}' must reference at least one child stage")

        self.eat("IDENT", "CLAMP_CHAIN")
        chain: List[str] = [self.eat("IDENT").val]
        while self.cur().val in ("->", "|==|"):
            self.pos += 1
            chain.append(self.eat("IDENT").val)

        self.eat("IDENT", "END")
        self.eat("EOF")
        return {
            "schema": "DQF-CHAMBER-AST-V2",
            "tier": "module" if tier_kw == "MODULE" else "base",
            "sourceFile": self.filepath,
            "id": unit_id,
            "mountBase": parent_base,
            "rail": rail_name,
            "polarity": polarity,
            "rosetta": rosetta_refs,
            "datum": datum_vec,
            "lattice": [lat_num, lat_den],
            "out": out_js_path,
            "stateRegs": state_regs,
            "bulkheadIn": {"name": in_pin_name, "pins": pins_in, "polarity": in_pol},
            "bulkheadOut": {"name": out_pin_name, "pins": pins_out, "polarity": out_pol},
            "stages": stages,
            "clampChain": chain,
        }

    # --- Tier 4: CARTRIDGE / `_ base` ---
    def parse_value(self) -> Any:
        t = self.cur()
        if t.kind == "INT":
            self.pos += 1
            return int(t.val)
        if t.kind in ("STR", "HEX_COLOR"):
            self.pos += 1
            return t.val
        if t.kind == "IDENT":
            self.pos += 1
            if t.val == "true":
                return True
            if t.val == "false":
                return False
            return t.val
        if t.val == "[":
            self.pos += 1
            arr: List[Any] = []
            while self.cur().val != "]":
                arr.append(self.parse_value())
                self.match_val(",")
            self.eat("PUNCT", "]")
            return arr
        if t.val == "{":
            return self.parse_kv_map()
        raise self.err("expected literal value (int, str, hex8, ident, list, or map)")

    def parse_kv_map(self) -> Dict[str, Any]:
        self.eat("PUNCT", "{")
        out: Dict[str, Any] = {}
        while self.cur().val != "}":
            if self.cur().kind in ("IDENT", "STR", "INT"):
                k_tok = self.eat(self.cur().kind)
            else:
                raise self.err("expected key (ident, str, or int) in map")
            self.eat("PUNCT", ":")
            out[str(k_tok.val)] = self.parse_value()
            self.match_val(",")
        self.eat("PUNCT", "}")
        return out

    def parse_paren_attrs(self) -> Dict[str, Any]:
        self.eat("PUNCT", "(")
        attrs: Dict[str, Any] = {}
        while self.cur().val != ")":
            k_tok = self.eat("IDENT")
            self.eat("PUNCT", ":")
            attrs[k_tok.val] = self.parse_value()
            self.match_val(",")
        self.eat("PUNCT", ")")
        return attrs

    def parse_type_spec(self) -> Dict[str, Any]:
        base_tok = self.eat("IDENT")
        if base_tok.val == "int":
            self.eat("PUNCT", "[")
            lo = int(self.eat("INT").val)
            self.eat("OP", "..")
            hi = int(self.eat("INT").val)
            self.eat("PUNCT", "]")
            return {"kind": "int", "min": lo, "max": hi}
        if base_tok.val == "intVec":
            self.eat("PUNCT", "[")
            min_len = int(self.eat("INT").val)
            self.eat("OP", "..")
            max_len = int(self.eat("INT").val)
            self.eat("PUNCT", "]")
            spec: Dict[str, Any] = {"kind": "intVec", "minLen": min_len, "maxLen": max_len}
            if self.cur().val == "(" and self.peek(2).val == ":":
                extra = self.parse_paren_attrs()
                if "elemMin" in extra:
                    spec["elemMin"] = int(extra["elemMin"])
                if "elemMax" in extra:
                    spec["elemMax"] = int(extra["elemMax"])
                if "strideMod" in extra:
                    spec["strideMod"] = int(extra["strideMod"])
            return spec
        if base_tok.val == "intEnum":
            self.eat("PUNCT", "[")
            vals: List[int] = []
            while self.cur().val != "]":
                vals.append(int(self.eat("INT").val))
                self.match_val(",")
            self.eat("PUNCT", "]")
            if not vals:
                raise self.err("intEnum[...] requires at least 1 integer value", base_tok)
            return {"kind": "int", "min": min(vals), "max": max(vals), "values": vals}
        if base_tok.val in ("strList", "intList", "frame", "table"):
            return {"kind": base_tok.val}
        raise self.err(f"unsupported .dqf type '{base_tok.val}'", base_tok)

    def parse_cartridge(self) -> Dict[str, Any]:
        if self.cur().val == "CARTRIDGE":
            self.pos += 1
        else:
            self.eat("PUNCT", "_")
            self.eat("IDENT", "base")
        brick_id = self.eat("IDENT").val
        attrs = self.parse_paren_attrs()
        self.eat("PUNCT", "{")

        doc_obj: Dict[str, Any] = {}
        mounted_bases: List[Dict[str, str]] = []
        ui_layout: Optional[Dict[str, Any]] = None
        lattice_obj: Optional[Dict[str, Any]] = None
        wedges: List[Dict[str, Any]] = []
        inclines: List[Dict[str, Any]] = []
        anchors: List[Dict[str, Any]] = []
        spectra: List[Dict[str, Any]] = []
        gradients: List[Dict[str, Any]] = []
        breakers: List[Dict[str, Any]] = []

        while self.cur().val != "}":
            t = self.cur()
            if t.kind == "IDENT" and t.val == "doc":
                self.pos += 1
                doc_obj = self.parse_kv_map()
                continue
            if t.kind == "IDENT" and t.val == "MOUNT_BASE":
                self.pos += 1
                alias = self.eat("IDENT").val
                self.eat("PUNCT", "=")
                rel_p = self.eat("STR").val
                self.match_val(";")
                mounted_bases.append({"alias": alias, "path": rel_p})
                continue
            if t.kind == "IDENT" and t.val == "UI_LAYOUT":
                self.pos += 1
                mode = self.eat("IDENT").val
                splits = self.parse_value()
                bg_hex = "#050912FF"
                fg_hex = "#E2E8F0FF"
                if self.cur().val == "BG":
                    self.pos += 1
                    bg_hex = self.eat("HEX_COLOR").val
                if self.cur().val == "FG":
                    self.pos += 1
                    fg_hex = self.eat("HEX_COLOR").val
                ui_layout = {"mode": mode, "splitsBps4": splits, "bgHex8": bg_hex, "fgHex8": fg_hex}
                continue
            if t.val == "#":
                lattice_obj = self.parse_lattice()
                continue
            if t.val == "/":
                wedges.append(self.parse_wedge())
                continue
            if t.val == "^":
                inclines.append(self.parse_incline())
                continue
            if t.val == "@":
                anchors.append(self.parse_anchor())
                continue
            if t.val == "~":
                spectra.append(self.parse_spectrum())
                continue
            if t.val == ">":
                gradients.append(self.parse_gradient())
                continue
            if t.val == "!":
                breakers.append(self.parse_breaker())
                continue
            raise self.err("expected cartridge declaration (doc, MOUNT_BASE, UI_LAYOUT, # lattice, / wedge, ^ incline, @ anchor, ~ spectrum, > gradient, or ! breaker)")

        self.eat("PUNCT", "}")
        return {
            "schema": "DQF-CART-AST-V2",
            "tier": "cartridge",
            "sourceFile": self.filepath,
            "brickId": brick_id,
            "attrs": attrs,
            "doc": doc_obj,
            "mountedBases": mounted_bases,
            "uiLayout": ui_layout,
            "lattice": lattice_obj,
            "wedges": wedges,
            "inclines": inclines,
            "anchors": anchors,
            "spectra": spectra,
            "gradients": gradients,
            "breakers": breakers,
        }

    def parse_cartridge_or_package(self) -> Dict[str, Any]:
        carts: List[Dict[str, Any]] = [self.parse_cartridge()]
        while self.cur().kind != "EOF":
            if self.cur().val in ("CARTRIDGE", "_"):
                carts.append(self.parse_cartridge())
            else:
                raise self.err("expected CARTRIDGE block or EOF")
        self.eat("EOF")
        if len(carts) == 1:
            return carts[0]
        first_attrs = carts[0]["attrs"]
        return {
            "schema": "DQF-PACKAGE-AST-V2",
            "tier": "package",
            "sourceFile": self.filepath,
            "attrs": first_attrs,
            "cartridges": carts,
        }

    def parse_lattice(self) -> Dict[str, Any]:
        ln = self.eat("PUNCT", "#").line
        self.eat("IDENT", "lattice")
        prefix = self.eat("IDENT").val
        self.eat("IDENT", "keyway")
        self.eat("PUNCT", "(")
        base_val = int(self.eat("INT").val)
        self.eat("OP", "..")
        end_val = int(self.eat("INT").val)
        self.eat("PUNCT", ",")
        self.eat("IDENT", "mask")
        self.eat("PUNCT", ":")
        xor_mask = int(self.eat("INT").val)
        self.eat("PUNCT", ")")
        self.eat("PUNCT", "{")

        fields: List[Dict[str, Any]] = []
        presets: List[Dict[str, Any]] = []
        while self.cur().val != "}":
            if self.cur().val == "/":
                self.pos += 1
                fname = self.eat("IDENT").val
                self.eat("PUNCT", ":")
                utok = self.eat("IDENT")
                if not utok.val.startswith("u") or not utok.val[1:].isdigit():
                    raise self.err("lattice field width must be u1..u16", utok)
                bits = int(utok.val[1:])
                self.eat("PUNCT", "=")
                def_val = int(self.eat("INT").val)
                label = self.eat("STR").val
                options: Optional[List[List[Any]]] = None
                if self.cur().kind == "IDENT" and self.cur().val == "options":
                    self.pos += 1
                    self.eat("PUNCT", ":")
                    raw_opts = self.parse_value()
                    if not isinstance(raw_opts, list):
                        raise self.err("options must be a list of [int, label] pairs")
                    options = raw_opts
                fields.append({"name": fname, "bits": bits, "default": def_val, "label": label, "options": options})
                self.match_val(";")
                continue
            if self.cur().val == "@":
                self.pos += 1
                self.eat("IDENT", "preset")
                pid = self.eat("IDENT").val
                plabel = self.eat("STR").val
                pspec = self.parse_kv_map()
                presets.append({"id": pid, "title": plabel, "label": plabel, "spec": pspec})
                continue
            raise self.err("expected `/ field` or `@ preset` inside # lattice")

        self.eat("PUNCT", "}")
        return {
            "line": ln,
            "prefix": prefix,
            "base": base_val,
            "end": end_val,
            "span": end_val - base_val + 1,
            "xorMask16": xor_mask,
            "fields": fields,
            "presets": presets,
        }

    def parse_wedge(self) -> Dict[str, Any]:
        ln = self.eat("PUNCT", "/").line
        self.eat("IDENT", "wedge")
        alias = self.eat("IDENT").val
        self.eat("PUNCT", "=")
        kind_tok = self.eat("IDENT")
        if kind_tok.val == "bind":
            self.eat("PUNCT", "(")
            target = self.eat("STR").val if self.cur().kind == "STR" else self.eat("IDENT").val
            optional = False
            if self.match_val(","):
                self.eat("IDENT", "optional")
                self.eat("PUNCT", ":")
                optional = bool(self.parse_value())
            self.eat("PUNCT", ")")
            self.match_val(";")
            return {"line": ln, "alias": alias, "bindKind": "port", "target": target, "optional": optional}
        if kind_tok.val == "rosetta_bind":
            self.eat("PUNCT", "(")
            clause = self.eat("IDENT").val
            self.eat("PUNCT", ")")
            self.match_val(";")
            return {"line": ln, "alias": alias, "bindKind": "rosetta", "clause": clause}
        raise self.err("expected bind(...) or rosetta_bind(...) in / wedge", kind_tok)

    def parse_incline(self) -> Dict[str, Any]:
        ln = self.eat("PUNCT", "^").line
        self.eat("IDENT", "incline")
        name = self.eat("IDENT").val
        self.eat("PUNCT", ":")
        tspec = self.parse_type_spec()
        export_op = False
        if self.cur().val == "(":
            extra = self.parse_paren_attrs()
            export_op = bool(extra.get("export", False))
        self.eat("PUNCT", "=")
        val = self.parse_value()
        self.match_val(";")
        return {"line": ln, "name": name, "type": tspec, "export": export_op, "value": val}

    def parse_anchor(self) -> Dict[str, Any]:
        ln = self.eat("PUNCT", "@").line
        self.eat("IDENT", "anchor")
        name = self.eat("IDENT").val
        self.eat("OP", "#@")
        self.eat("PUNCT", "(")
        z0 = int(self.eat("INT").val)
        self.eat("PUNCT", ",")
        z1 = int(self.eat("INT").val)
        self.eat("PUNCT", ")")
        if z0 != 0 or z1 != 0:
            raise self.err("@ anchor must ground at #@(0, 0)")
        fields = self.parse_value()
        return {"line": ln, "name": name, "fields": fields}

    def parse_spectrum(self) -> Dict[str, Any]:
        ln = self.eat("PUNCT", "~").line
        self.eat("IDENT", "spectrum")
        name = self.eat("IDENT").val
        attrs = self.parse_paren_attrs()
        self.eat("PUNCT", "{")
        fields: List[Dict[str, Any]] = []
        while self.cur().val != "}":
            is_becklin = False
            if self.cur().val == "$":
                self.pos += 1
                self.eat("IDENT", "becklin")
                is_becklin = True
            fname = self.eat("IDENT").val
            self.eat("PUNCT", ":")
            tspec = self.parse_type_spec()
            required = True
            if self.cur().val == "(":
                self.pos += 1
                flag_tok = self.eat("IDENT")
                if flag_tok.val == "optional":
                    required = False
                elif flag_tok.val == "required":
                    required = True
                else:
                    raise self.err("expected required or optional", flag_tok)
                self.eat("PUNCT", ")")
            fields.append({"name": fname, "type": tspec, "required": required, "becklin": is_becklin})
            self.match_val(",")
            self.match_val(";")
        self.eat("PUNCT", "}")
        return {"line": ln, "name": name, "attrs": attrs, "fields": fields}

    def parse_gradient(self) -> Dict[str, Any]:
        ln = self.eat("PUNCT", ">").line
        self.eat("IDENT", "gradient")
        name = self.eat("IDENT").val
        attrs = self.parse_paren_attrs()
        self.eat("PUNCT", "{")
        steps: List[Dict[str, Any]] = []
        while self.cur().val != "}":
            st_tok = self.cur()
            if st_tok.val in ("=", "+", "%", "?", "-", "$", "|"):
                sym = self.eat("PUNCT").val
                kw = self.eat("IDENT").val
                expected_kw = {
                    "=": "MESH",
                    "+": "TORQUE",
                    "%": "LEVER",
                    "?": "DAMPER",
                    "-": "DIVERGE",
                    "$": "becklin",
                    "|": "interface",
                }[sym]
                if kw != expected_kw:
                    raise self.err(f"verb symbol '{sym}' must pair with '{expected_kw}'", st_tok)
                body_tok = self.eat("RAW_BLOCK")
                steps.append({"line": st_tok.line, "opSym": sym, "opKw": kw, "code": body_tok.val})
                continue
            raise self.err("expected kinematic verb/noun step (= MESH, + TORQUE, % LEVER, ? DAMPER, - DIVERGE, $ becklin, or | interface) followed by {{{ ... }}}")
        self.eat("PUNCT", "}")
        return {"line": ln, "name": name, "attrs": attrs, "steps": steps}

    def parse_breaker(self) -> Dict[str, Any]:
        ln = self.eat("PUNCT", "!").line
        self.eat("IDENT", "breaker")
        name = self.eat("IDENT").val
        self.eat("PUNCT", "{")
        proofs: Dict[str, Any] = {}
        runtime_blocks: List[str] = []
        while self.cur().val != "}":
            k_tok = self.eat("IDENT")
            if k_tok.val == "runtime_checks":
                raw_b = self.eat("RAW_BLOCK")
                runtime_blocks.append(raw_b.val)
                continue
            self.eat("PUNCT", ":")
            proofs[k_tok.val] = self.parse_value()
            self.match_val(",")
            self.match_val(";")
        self.eat("PUNCT", "}")
        return {"line": ln, "name": name, "proofs": proofs, "runtimeBlocks": runtime_blocks}

    def parse_page(self) -> Dict[str, Any]:
        self.eat("IDENT", "PAGE")
        page_id = self.eat("IDENT").val
        attrs = self.parse_paren_attrs() if self.cur().val == "(" else {}
        self.eat("PUNCT", "{")

        doc_obj: Dict[str, Any] = {}
        ui_layout: Optional[Dict[str, Any]] = None
        ch0_bricks: List[str] = []
        ch90_ctrl: Optional[Dict[str, Any]] = None
        ch180_data: str = ""
        ch270_view: Optional[Dict[str, Any]] = None

        while self.cur().val != "}":
            t = self.cur()
            if t.kind == "IDENT" and t.val == "doc":
                self.pos += 1
                doc_obj = self.parse_kv_map()
                continue
            if t.kind == "IDENT" and t.val == "UI_LAYOUT":
                self.pos += 1
                mode = self.eat("IDENT").val
                splits = self.parse_value()
                bg_hex = "#050912FF"
                fg_hex = "#E2E8F0FF"
                if self.cur().val == "BG":
                    self.pos += 1
                    bg_hex = self.eat("HEX_COLOR").val
                if self.cur().val == "FG":
                    self.pos += 1
                    fg_hex = self.eat("HEX_COLOR").val
                ui_layout = {"mode": mode, "splitsBps4": splits, "bgHex8": bg_hex, "fgHex8": fg_hex}
                continue
            if t.kind == "IDENT" and t.val == "CH_0_BRICKS":
                self.pos += 1
                raw_b = self.parse_value()
                if not isinstance(raw_b, list) or any(not isinstance(x, str) for x in raw_b):
                    raise self.err("CH_0_BRICKS expects a list of brick ID strings")
                ch0_bricks = [str(x) for x in raw_b]
                continue
            if t.kind == "IDENT" and t.val == "CH_90_CONTROLLER":
                self.pos += 1
                ctrl_path = self.eat("STR").val
                ctrl_cfg = self.parse_kv_map() if self.cur().val == "{" else {}
                ch90_ctrl = {"path": ctrl_path, "config": ctrl_cfg}
                continue
            if t.kind == "IDENT" and t.val == "CH_180_DATA":
                self.pos += 1
                ch180_data = self.eat("STR").val
                continue
            if t.kind == "IDENT" and t.val == "CH_270_VIEW":
                self.pos += 1
                view_path = self.eat("STR").val
                view_cfg = self.parse_kv_map() if self.cur().val == "{" else {}
                ch270_view = {"path": view_path, "config": view_cfg}
                continue
            raise self.err("expected PAGE declaration (doc, UI_LAYOUT, CH_0_BRICKS, CH_90_CONTROLLER, CH_180_DATA, or CH_270_VIEW)")

        self.eat("PUNCT", "}")
        self.eat("EOF")
        return {
            "schema": "DQF-PAGE-AST-V2",
            "tier": "page",
            "sourceFile": self.filepath,
            "pageId": page_id,
            "attrs": attrs,
            "doc": doc_obj,
            "uiLayout": ui_layout,
            "ch0Bricks": ch0_bricks,
            "ch90Controller": ch90_ctrl,
            "ch180Data": ch180_data,
            "ch270View": ch270_view,
        }


def parse_dqf_text(raw_text: str, filepath: str = "<memory>", require_seal: bool = False) -> Dict[str, Any]:
    seal_res = verify_or_heal_dqf_text(raw_text, filepath, require_seal=require_seal)
    verified_text = seal_res["text"]
    # Peek first non-comment keyword to choose hash-comment mode (ORBIT/MODULE/BASE allow `# ...` comments; CARTRIDGE/PAGE use `#RRGGBBAA` & `# lattice`)
    first_word = ""
    for raw_ln in verified_text.splitlines():
        st = raw_ln.strip()
        if not st or st.startswith("--") or st.startswith("//"):
            continue
        if st.startswith("#") and not st.startswith("#@") and not st.startswith("# lattice"):
            continue
        first_word = st.split()[0]
        break
    upper_tier = first_word in ("ORBIT", "MODULE", "BASE")
    tokens = lex_dqf(verified_text, filepath, allow_hash_comments=upper_tier)
    parser = DqfParser(tokens, filepath)
    t0 = parser.cur()
    if t0.val == "ORBIT":
        ast = parser.parse_orbit_file()
    elif t0.val in ("MODULE", "BASE"):
        ast = parser.parse_mod_or_base_file(t0.val)
    elif t0.val == "PAGE":
        ast = parser.parse_page()
    else:
        ast = parser.parse_cartridge_or_package()
    ast["sealStatus"] = seal_res["status"]
    ast["sealHealed"] = seal_res["healed"]
    return ast


def parse_dqf_file(dqf_path: pathlib.Path, require_seal: bool = True, heal_in_place: bool = False) -> Dict[str, Any]:
    raw = dqf_path.read_text(encoding="utf-8")
    seal_res = verify_or_heal_dqf_text(raw, str(dqf_path), require_seal=require_seal)
    if seal_res["healed"] and heal_in_place:
        dqf_path.write_text(seal_res["text"], encoding="utf-8")
    return parse_dqf_text(seal_res["text"], str(dqf_path), require_seal=False)


# ============================================================================
# SECTION 5: COMPILE-TIME ORBIT BIJECTION PROVER & SINGLE-PARENT CHAMBER RESOLVER
# ============================================================================

def execute_orbit_fwd_py(ast: Dict[str, Any], in_vec: Sequence[int]) -> List[int]:
    r_in = UNSIGNED_RAILS[ast["railIn"]]
    r_out = UNSIGNED_RAILS[ast["railOut"]]
    if len(in_vec) != len(ast["pinsIn"]):
        raise ValueError("Arity mismatch in execute_orbit_fwd_py")
    for w in in_vec:
        if w == r_in["fuse"] or w < 0 or w > r_in["maxWire"]:
            return [r_out["fuse"]] * len(ast["pinsOut"])
    env: Dict[str, int] = {
        "R": r_in["R"],
        "RAIL_MAX": r_out["maxWire"],
        "FUSE": r_out["fuse"],
        ast["groundInSym"]: r_in["R"],
        ast["groundOutSym"]: r_out["R"],
    }
    for pin, val in zip(ast["pinsIn"], in_vec):
        env[pin["name"]] = int(val)
    if ast["guardFwd"] is not None:
        if not bool(eval_orbit_expr_py(ast["guardFwd"], env, r_in["maxWire"])):
            return [r_out["fuse"]] * len(ast["pinsOut"])
    try:
        for lname, lexpr in ast["letsFwd"]:
            env[lname] = int(eval_orbit_expr_py(lexpr, env, r_out["maxWire"]))
        out_vals: List[int] = []
        for pin_out in ast["pinsOut"]:
            v = int(eval_orbit_expr_py(ast["opsFwd"][pin_out["name"]], env, r_out["maxWire"]))
            if v < 0 or v > r_out["maxWire"]:
                return [r_out["fuse"]] * len(ast["pinsOut"])
            out_vals.append(v)
        return out_vals
    except ValueError:
        return [r_out["fuse"]] * len(ast["pinsOut"])


def execute_orbit_rev_py(ast: Dict[str, Any], out_vec: Sequence[int]) -> List[int]:
    r_in = UNSIGNED_RAILS[ast["railIn"]]
    r_out = UNSIGNED_RAILS[ast["railOut"]]
    if len(out_vec) != len(ast["pinsOut"]):
        raise ValueError("Arity mismatch in execute_orbit_rev_py")
    for w in out_vec:
        if w == r_out["fuse"] or w < 0 or w > r_out["maxWire"]:
            return [r_in["fuse"]] * len(ast["pinsIn"])
    env: Dict[str, int] = {
        "R": r_out["R"],
        "RAIL_MAX": r_in["maxWire"],
        "FUSE": r_in["fuse"],
        ast["groundInSym"]: r_in["R"],
        ast["groundOutSym"]: r_out["R"],
    }
    for pin, val in zip(ast["pinsOut"], out_vec):
        env[pin["name"]] = int(val)
    if ast["guardRev"] is not None:
        if not bool(eval_orbit_expr_py(ast["guardRev"], env, r_out["maxWire"])):
            return [r_in["fuse"]] * len(ast["pinsIn"])
    try:
        for lname, lexpr in ast["letsRev"]:
            env[lname] = int(eval_orbit_expr_py(lexpr, env, r_in["maxWire"]))
        in_vals: List[int] = []
        for pin_in in ast["pinsIn"]:
            v = int(eval_orbit_expr_py(ast["opsRev"][pin_in["name"]], env, r_in["maxWire"]))
            if v < 0 or v > r_in["maxWire"]:
                return [r_in["fuse"]] * len(ast["pinsIn"])
            in_vals.append(v)
        return in_vals
    except ValueError:
        return [r_in["fuse"]] * len(ast["pinsIn"])


def prove_orbit_bijection(ast: Dict[str, Any]) -> Dict[str, Any]:
    r_in = UNSIGNED_RAILS[ast["railIn"]]
    r_out = UNSIGNED_RAILS[ast["railOut"]]
    r0 = r_in["R"]
    arity_in = len(ast["pinsIn"])
    fuse_out = r_out["fuse"]
    fuse_in = r_in["fuse"]

    # Deterministic signed delta sweep around #@(0, 0) (W == R + delta)
    sample_deltas = [0, 1, -1, 2, -2, 6, -4, 17, 4, 18, -7, 38, -25, -14, 12, 239, -169, 1024, -1023]
    valid_roundtrips = 0
    fuse_trips = 0

    # 1. Always check resting datum (R, R, ...)
    datum_vec = [r0] * arity_in
    d_out = execute_orbit_fwd_py(ast, datum_vec)
    if d_out[0] != fuse_out:
        d_back = execute_orbit_rev_py(ast, d_out)
        if d_back != datum_vec:
            raise DqfCompileError(
                f"{ast['sourceFile']}: ORBIT '{ast['id']}' failed datum bijection: {datum_vec} -> {d_out} -> {d_back}"
            )
        valid_roundtrips += 1
    else:
        fuse_trips += 1

    # 2. Sweep deterministic Weyl combinations across arity
    for idx in range(48):
        vec: List[int] = []
        for slot in range(arity_in):
            d = sample_deltas[(idx * 3 + slot * 5) % len(sample_deltas)]
            if abs(d) <= r0:
                vec.append(r0 + d)
            else:
                vec.append(r0)
        fwd = execute_orbit_fwd_py(ast, vec)
        if any(x == fuse_out for x in fwd):
            fuse_trips += 1
            continue
        rev = execute_orbit_rev_py(ast, fwd)
        if rev != vec:
            raise DqfCompileError(
                f"{ast['sourceFile']}: ORBIT '{ast['id']}' broke 1:1 Forward == -Reverse bijection on {vec} -> {fwd} -> {rev}"
            )
        valid_roundtrips += 1

    # 3. Verify fuse sentinel propagation (feeding FUSE in MUST output FUSE!)
    if execute_orbit_fwd_py(ast, [fuse_in] * arity_in)[0] != fuse_out:
        raise DqfCompileError(f"{ast['sourceFile']}: ORBIT '{ast['id']}' failed to propagate FUSE on OP_FWD")
    if execute_orbit_rev_py(ast, [fuse_out] * len(ast["pinsOut"]))[0] != fuse_in:
        raise DqfCompileError(f"{ast['sourceFile']}: ORBIT '{ast['id']}' failed to propagate FUSE on OP_REV")

    if valid_roundtrips == 0:
        raise DqfCompileError(f"{ast['sourceFile']}: ORBIT '{ast['id']}' passed 0 valid round-trip vectors (dead guard)")

    return {"validRoundtrips": valid_roundtrips, "fuseTrips": fuse_trips}


def resolve_chamber_tree(
    ast: Dict[str, Any],
    base_dir: pathlib.Path,
    expected_parent_id: Optional[str] = None,
    ancestry: Tuple[str, ...] = (),
) -> Dict[str, Any]:
    """Recursively verifies single-parent MOUNT_BASE ownership, rail clamps, and composite polarity."""
    tier = ast["tier"]
    if tier == "orbit":
        proof = prove_orbit_bijection(ast)
        return {"kind": "orbit", "ast": ast, "proof": proof}

    unit_id = ast["id"]
    if unit_id in ancestry:
        raise DqfCompileError(f"{ast['sourceFile']}: cyclic MOUNT_BASE ancestry detected: {' -> '.join((*ancestry, unit_id))}")
    if expected_parent_id is not None and ast["mountBase"] != expected_parent_id:
        raise DqfCompileError(
            f"{ast['sourceFile']}: single-parent MOUNT_BASE violation on '{unit_id}': "
            f"declares MOUNT_BASE '{ast['mountBase']}', but is mounted inside '{expected_parent_id}'"
        )

    stage_map: Dict[str, Dict[str, Any]] = {}
    for st in ast["stages"]:
        child_path = (base_dir / st["path"]).resolve()
        if not child_path.is_file():
            raise DqfCompileError(f"{ast['sourceFile']}: missing referenced .dqf stage '{st['path']}' ({child_path})")
        child_ast = parse_dqf_file(child_path, require_seal=True)
        expected_tier = {"REF_ORBIT": "orbit", "MOUNT_MOD": "module", "MOUNT_BASE": "base"}[st["kind"]]
        if child_ast["tier"] != expected_tier:
            raise DqfCompileError(
                f"{ast['sourceFile']}: '{st['alias']}' expected {expected_tier} file, got {child_ast['tier']} ({child_path.name})"
            )
        parent_check = None if expected_tier == "orbit" else unit_id
        resolved_child = resolve_chamber_tree(
            child_ast,
            child_path.parent,
            expected_parent_id=parent_check,
            ancestry=(*ancestry, unit_id),
        )
        stage_map[st["alias"]] = resolved_child

    # Validate CLAMP_CHAIN: SELF.<bulkheadIn> -> alias_1 -> ... -> alias_k -> SELF.<bulkheadOut>
    chain = ast["clampChain"]
    exp_start = f"SELF.{ast['bulkheadIn']['name']}"
    exp_end = f"SELF.{ast['bulkheadOut']['name']}"
    if len(chain) < 3 or chain[0] != exp_start or chain[-1] != exp_end:
        raise DqfCompileError(
            f"{ast['sourceFile']}: CLAMP_CHAIN in '{unit_id}' must run from '{exp_start}' to '{exp_end}', got {chain}"
        )

    cur_rail = ast["rail"]
    cur_arity = len(ast["bulkheadIn"]["pins"])
    net_polarity = 1
    ordered_stages: List[Tuple[str, Dict[str, Any]]] = []

    for hop in chain[1:-1]:
        alias = hop.split(".", 1)[0]
        if alias not in stage_map:
            raise DqfCompileError(f"{ast['sourceFile']}: CLAMP_CHAIN references unmounted stage '{alias}'")
        child = stage_map[alias]
        c_ast = child["ast"]
        if child["kind"] == "orbit":
            c_rail_in = c_ast["railIn"]
            c_rail_out = c_ast["railOut"]
            c_in_arity = len(c_ast["pinsIn"])
            c_out_arity = len(c_ast["pinsOut"])
        else:
            c_rail_in = c_ast["rail"]
            c_rail_out = c_ast["rail"]
            c_in_arity = len(c_ast["bulkheadIn"]["pins"])
            c_out_arity = len(c_ast["bulkheadOut"]["pins"])

        if c_rail_in != cur_rail:
            raise DqfCompileError(
                f"{ast['sourceFile']}: rail DC_OFFSET mismatch on stage '{alias}': bus is '{cur_rail}', stage expects '{c_rail_in}' "
                "(insert explicit rail_wedge.orbit.dqf)"
            )
        if c_in_arity != cur_arity:
            raise DqfCompileError(
                f"{ast['sourceFile']}: wire pin-count mismatch entering '{alias}': upstream has {cur_arity} wire(s), stage expects {c_in_arity}"
            )
        cur_rail = c_rail_out
        cur_arity = c_out_arity
        net_polarity *= int(c_ast["polarity"])
        ordered_stages.append((alias, child))

    if cur_rail != ast["rail"]:
        raise DqfCompileError(
            f"{ast['sourceFile']}: CLAMP_CHAIN exits on rail '{cur_rail}' != bulkhead rail '{ast['rail']}'"
        )
    if cur_arity != len(ast["bulkheadOut"]["pins"]):
        raise DqfCompileError(
            f"{ast['sourceFile']}: CLAMP_CHAIN exits with {cur_arity} wire(s) != BULKHEAD_OUT count {len(ast['bulkheadOut']['pins'])}"
        )
    if net_polarity != int(ast["polarity"]):
        raise DqfCompileError(
            f"{ast['sourceFile']}: composite chain polarity ({net_polarity:+d}) != declared {ast['tier'].upper()} POLARITY ({ast['polarity']:+d})"
        )

    # Run Python chamber execution proof (Forward -> Reverse == Identity on #@(0, 0) & signal vectors!)
    def run_chamber_fwd_py(vec_in: Sequence[int]) -> List[int]:
        cur = list(vec_in)
        for _al, st_node in ordered_stages:
            if st_node["kind"] == "orbit":
                cur = execute_orbit_fwd_py(st_node["ast"], cur)
            else:
                cur = st_node["runFwdPy"](cur)
        return cur

    def run_chamber_rev_py(vec_out: Sequence[int]) -> List[int]:
        cur = list(vec_out)
        for _al, st_node in reversed(ordered_stages):
            if st_node["kind"] == "orbit":
                cur = execute_orbit_rev_py(st_node["ast"], cur)
            else:
                cur = st_node["runRevPy"](cur)
        return cur

    r_cfg = UNSIGNED_RAILS[ast["rail"]]
    r_val = r_cfg["R"]
    fuse_val = r_cfg["fuse"]
    datum_in = [r_val] * len(ast["bulkheadIn"]["pins"])
    first_valid_vec: Optional[List[int]] = None
    d_out = run_chamber_fwd_py(datum_in)
    if all(v != fuse_val for v in d_out):
        if run_chamber_rev_py(d_out) != datum_in:
            raise DqfCompileError(f"{ast['sourceFile']}: chamber '{unit_id}' failed Python datum round-trip proof")
        first_valid_vec = list(datum_in)

    test_deltas = [0, 6, -4, 18, -7, 14, -12, 20, -13]
    verified_vecs = 0
    for k_idx in range(12):
        vin = [r_val + test_deltas[(k_idx + s_i * 2) % len(test_deltas)] for s_i in range(len(datum_in))]
        vout = run_chamber_fwd_py(vin)
        if any(x == fuse_val for x in vout):
            continue
        vback = run_chamber_rev_py(vout)
        if vback != vin:
            raise DqfCompileError(
                f"{ast['sourceFile']}: chamber '{unit_id}' failed Forward == -Reverse round-trip on {vin} -> {vout} -> {vback}"
            )
        if first_valid_vec is None:
            first_valid_vec = list(vin)
        verified_vecs += 1

    if verified_vecs == 0 or first_valid_vec is None:
        raise DqfCompileError(f"{ast['sourceFile']}: chamber '{unit_id}' had 0 non-tripping test vectors")

    return {
        "kind": tier,
        "ast": ast,
        "orderedStages": ordered_stages,
        "runFwdPy": run_chamber_fwd_py,
        "runRevPy": run_chamber_rev_py,
        "verifiedVectors": verified_vecs,
        "firstValidVec": first_valid_vec,
    }


def flatten_chamber_orbits(resolved_chamber: Dict[str, Any], prefix: str = "") -> List[Tuple[str, Dict[str, Any]]]:
    """Flattens nested MODULE / BASE stages into an ordered leaf list of stateless `.orbit.dqf` hops."""
    leaves: List[Tuple[str, Dict[str, Any]]] = []
    for alias, child in resolved_chamber["orderedStages"]:
        tag = f"{prefix}_{alias}" if prefix else alias
        if child["kind"] == "orbit":
            leaves.append((tag, child["ast"]))
        else:
            leaves.extend(flatten_chamber_orbits(child, prefix=tag))
    return leaves


def emit_chamber_js_functions(alias: str, resolved_chamber: Dict[str, Any], brick_id: str) -> List[str]:
    """Emits zero-closure Uint16Array/Uint32Array enclosed `b3` chamber functions + Airlock + `inspectBus()`."""
    c_ast = resolved_chamber["ast"]
    rail_cfg = UNSIGNED_RAILS[c_ast["rail"]]
    r_val = rail_cfg["R"]
    max_val = rail_cfg["maxWire"]
    fuse_val = rail_cfg["fuse"]
    arr_ctor = rail_cfg["typedArray"]
    leaves = flatten_chamber_orbits(resolved_chamber)

    fn_slug = re.sub(r"[^a-zA-Z0-9_]", "_", alias)
    lines: List[str] = [
        f"    // --- Enclosed `{c_ast['tier'].upper()}` Chamber `{c_ast['id']}` (alias: `{alias}`, rail: `{c_ast['rail']}`, R={r_val}) ---",
        f"    var CHAMBER_{fn_slug.upper()}_R = {r_val};",
        f"    var CHAMBER_{fn_slug.upper()}_MAX = {max_val};",
        f"    var CHAMBER_{fn_slug.upper()}_FUSE = {fuse_val};",
    ]

    # Compute slot offsets along the contiguous typed-array bus
    slot_offsets: List[int] = [0]
    slot_arities: List[int] = [len(c_ast["bulkheadIn"]["pins"])]
    slot_labels: List[str] = ["IN"]
    cur_off = slot_arities[0]
    for hop_tag, orb in leaves:
        out_cnt = len(orb["pinsOut"])
        slot_offsets.append(cur_off)
        slot_arities.append(out_cnt)
        slot_labels.append(hop_tag)
        cur_off += out_cnt
    total_slots = cur_off

    # Emit stateless orbit hop helpers
    for idx, (hop_tag, orb) in enumerate(leaves):
        h_slug = re.sub(r"[^a-zA-Z0-9_]", "_", f"{fn_slug}_{idx}_{hop_tag}")
        r_in_cfg = UNSIGNED_RAILS[orb["railIn"]]
        r_out_cfg = UNSIGNED_RAILS[orb["railOut"]]
        r_in_v = r_in_cfg["R"]
        r_out_v = r_out_cfg["R"]
        max_in_v = r_in_cfg["maxWire"]
        max_out_v = r_out_cfg["maxWire"]
        fuse_in_v = r_in_cfg["fuse"]
        fuse_out_v = r_out_cfg["fuse"]
        in_arity = len(orb["pinsIn"])
        out_arity = len(orb["pinsOut"])

        # Forward hop
        lines.append(f"    function orbFwd_{h_slug}(bus, inOff, outOff) {{")
        lines.append(f"      var R = {r_in_v}, RAIL_MAX = {max_out_v}, FUSE = {fuse_out_v};")
        if orb["groundInSym"] != "R":
            lines.append(f"      var {orb['groundInSym']} = {r_in_v};")
        if orb["groundOutSym"] not in ("R", orb["groundInSym"]):
            lines.append(f"      var {orb['groundOutSym']} = {r_out_v};")
        in_checks: List[str] = []
        for pi, pin in enumerate(orb["pinsIn"]):
            lines.append(f"      var {pin['name']} = bus[inOff + {pi}];")
            in_checks.append(f"{pin['name']} === {fuse_in_v} || {pin['name']} > {max_in_v}")
        lines.append(f"      if ({' || '.join(in_checks)}) {{")
        for po in range(out_arity):
            lines.append(f"        bus[outOff + {po}] = FUSE;")
        lines.append("        return false;")
        lines.append("      }")
        if orb["guardFwd"] is not None:
            g_js = emit_orbit_expr_js(orb["guardFwd"], r_in_cfg["shr31Safe"], str(max_in_v))
            lines.append(f"      if (!({g_js})) {{")
            for po in range(out_arity):
                lines.append(f"        bus[outOff + {po}] = FUSE;")
            lines.append("        return false;")
            lines.append("      }")
        for lname, lexpr in orb["letsFwd"]:
            lines.append(f"      var {lname} = {emit_orbit_expr_js(lexpr, r_in_cfg['shr31Safe'], 'RAIL_MAX')};")
        out_tmps: List[str] = []
        out_bounds: List[str] = []
        for po, pin_o in enumerate(orb["pinsOut"]):
            tvar = f"_o{po}"
            out_tmps.append(tvar)
            e_js = emit_orbit_expr_js(orb["opsFwd"][pin_o["name"]], r_in_cfg["shr31Safe"], "RAIL_MAX")
            lines.append(f"      var {tvar} = {e_js};")
            out_bounds.append(f"{tvar} < 0 || {tvar} > RAIL_MAX")
        lines.append(f"      if ({' || '.join(out_bounds)}) {{")
        for po in range(out_arity):
            lines.append(f"        bus[outOff + {po}] = FUSE;")
        lines.append("        return false;")
        lines.append("      }")
        for po, tvar in enumerate(out_tmps):
            lines.append(f"      bus[outOff + {po}] = {tvar};")
        lines.append("      return true;")
        lines.append("    }")

        # Reverse hop
        lines.append(f"    function orbRev_{h_slug}(bus, outOff, inOff) {{")
        lines.append(f"      var R = {r_out_v}, RAIL_MAX = {max_in_v}, FUSE = {fuse_in_v};")
        if orb["groundInSym"] != "R":
            lines.append(f"      var {orb['groundInSym']} = {r_in_v};")
        if orb["groundOutSym"] not in ("R", orb["groundInSym"]):
            lines.append(f"      var {orb['groundOutSym']} = {r_out_v};")
        rev_checks: List[str] = []
        for po, pin_o in enumerate(orb["pinsOut"]):
            lines.append(f"      var {pin_o['name']} = bus[outOff + {po}];")
            rev_checks.append(f"{pin_o['name']} === {fuse_out_v} || {pin_o['name']} > {max_out_v}")
        lines.append(f"      if ({' || '.join(rev_checks)}) {{")
        for pi in range(in_arity):
            lines.append(f"        bus[inOff + {pi}] = FUSE;")
        lines.append("        return false;")
        lines.append("      }")
        if orb["guardRev"] is not None:
            gr_js = emit_orbit_expr_js(orb["guardRev"], r_out_cfg["shr31Safe"], str(max_out_v))
            lines.append(f"      if (!({gr_js})) {{")
            for pi in range(in_arity):
                lines.append(f"        bus[inOff + {pi}] = FUSE;")
            lines.append("        return false;")
            lines.append("      }")
        for lname, lexpr in orb["letsRev"]:
            lines.append(f"      var {lname} = {emit_orbit_expr_js(lexpr, r_out_cfg['shr31Safe'], 'RAIL_MAX')};")
        in_tmps: List[str] = []
        in_bounds: List[str] = []
        for pi, pin_i in enumerate(orb["pinsIn"]):
            tvar = f"_i{pi}"
            in_tmps.append(tvar)
            er_js = emit_orbit_expr_js(orb["opsRev"][pin_i["name"]], r_out_cfg["shr31Safe"], "RAIL_MAX")
            lines.append(f"      var {tvar} = {er_js};")
            in_bounds.append(f"{tvar} < 0 || {tvar} > RAIL_MAX")
        lines.append(f"      if ({' || '.join(in_bounds)}) {{")
        for pi in range(in_arity):
            lines.append(f"        bus[inOff + {pi}] = FUSE;")
        lines.append("        return false;")
        lines.append("      }")
        for pi, tvar in enumerate(in_tmps):
            lines.append(f"      bus[inOff + {pi}] = {tvar};")
        lines.append("      return true;")
        lines.append("    }")

    in_arity_top = len(c_ast["bulkheadIn"]["pins"])
    out_arity_top = len(c_ast["bulkheadOut"]["pins"])
    out_off_top = slot_offsets[-1]

    lines.extend(
        [
            f"    function createChamber_{fn_slug}() {{",
            f"      var bus = new {arr_ctor}({total_slots});",
            f"      for (var bi = 0; bi < {total_slots}; bi++) bus[bi] = {r_val};",
            "      var lastTripped = 0;",
            "",
            "      function latchTailFuseFwd(fromStage) {",
            "        lastTripped = 1;",
        ]
    )
    for st_i in range(1, len(slot_offsets)):
        off_i = slot_offsets[st_i]
        cnt_i = slot_arities[st_i]
        lines.append(f"        if (fromStage <= {st_i}) {{ for (var k = 0; k < {cnt_i}; k++) bus[{off_i} + k] = {fuse_val}; }}")
    lines.extend(
        [
            "      }",
            "",
            "      function latchHeadFuseRev(fromStage) {",
            "        lastTripped = 1;",
        ]
    )
    for st_i in range(len(slot_offsets) - 2, -1, -1):
        off_i = slot_offsets[st_i]
        cnt_i = slot_arities[st_i]
        lines.append(f"        if (fromStage >= {st_i}) {{ for (var k = 0; k < {cnt_i}; k++) bus[{off_i} + k] = {fuse_val}; }}")
    lines.extend(
        [
            "      }",
            "",
            "      function stepBusFwd(unsignedIn) {",
            f"        if (!Array.isArray(unsignedIn) || unsignedIn.length !== {in_arity_top}) {{",
            f'          throw new RangeError("{brick_id}.{alias}.stepBusFwd: expected {in_arity_top}-wire array on {c_ast["rail"]}.");',
            "        }",
            f"        for (var i = 0; i < {in_arity_top}; i++) {{",
            f'          var v = assertSafeNonNegZeroInt(unsignedIn[i], "{brick_id}.{alias}.in[" + i + "]");',
            f"          if (v < 0 || v > {max_val}) {{",
            "            latchTailFuseFwd(1);",
            f'            throw new RangeError("{brick_id}.{alias}: BULKHEAD_IN clamp rejected wire " + v + " outside [0..{max_val}].");',
            "          }",
            "          bus[i] = v;",
            "        }",
            "        lastTripped = 0;",
        ]
    )
    for idx, (hop_tag, _orb) in enumerate(leaves):
        h_slug = re.sub(r"[^a-zA-Z0-9_]", "_", f"{fn_slug}_{idx}_{hop_tag}")
        lines.extend(
            [
                f"        if (!orbFwd_{h_slug}(bus, {slot_offsets[idx]}, {slot_offsets[idx + 1]})) {{",
                f"          latchTailFuseFwd({idx + 1});",
                f'          throw new RangeError("{brick_id}.{alias}: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage {hop_tag} (OP_FWD).");',
                "        }",
            ]
        )
    out_items = ", ".join(f"bus[{out_off_top + k}]" for k in range(out_arity_top))
    lines.extend(
        [
            f"        return [{out_items}];",
            "      }",
            "",
            "      function stepBusRev(unsignedOut) {",
            f"        if (!Array.isArray(unsignedOut) || unsignedOut.length !== {out_arity_top}) {{",
            f'          throw new RangeError("{brick_id}.{alias}.stepBusRev: expected {out_arity_top}-wire array on {c_ast["rail"]}.");',
            "        }",
            f"        for (var i = 0; i < {out_arity_top}; i++) {{",
            f'          var v = assertSafeNonNegZeroInt(unsignedOut[i], "{brick_id}.{alias}.out[" + i + "]");',
            f"          if (v < 0 || v > {max_val}) {{",
            f"            latchHeadFuseRev({len(leaves) - 1});",
            f'            throw new RangeError("{brick_id}.{alias}: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..{max_val}].");',
            "          }",
            f"          bus[{out_off_top} + i] = v;",
            "        }",
            "        lastTripped = 0;",
        ]
    )
    for idx in range(len(leaves) - 1, -1, -1):
        hop_tag = leaves[idx][0]
        h_slug = re.sub(r"[^a-zA-Z0-9_]", "_", f"{fn_slug}_{idx}_{hop_tag}")
        lines.extend(
            [
                f"        if (!orbRev_{h_slug}(bus, {slot_offsets[idx + 1]}, {slot_offsets[idx]})) {{",
                f"          latchHeadFuseRev({idx});",
                f'          throw new RangeError("{brick_id}.{alias}: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage {hop_tag} (OP_REV).");',
                "        }",
            ]
        )
    in_items = ", ".join(f"bus[{k}]" for k in range(in_arity_top))
    lines.extend(
        [
            f"        return [{in_items}];",
            "      }",
            "",
            "      function stepSignedFwd(signedIn) {",
            f"        if (!Array.isArray(signedIn) || signedIn.length !== {in_arity_top}) {{",
            f'          throw new RangeError("{brick_id}.{alias}.stepSignedFwd: expected {in_arity_top}-element signed vector.");',
            "        }",
            "        var uIn = [];",
            f"        for (var i = 0; i < {in_arity_top}; i++) {{",
            f'          var s = assertSafeNonNegZeroInt(signedIn[i], "{brick_id}.{alias}.signedIn[" + i + "]");',
            f"          if (s < -{r_val} || s > {r_val}) {{",
            "            latchTailFuseFwd(1);",
            f'            throw new RangeError("{brick_id}.{alias}: signed input " + s + " exceeds {c_ast["rail"]} +-R ({r_val}).");',
            "          }",
            f"          uIn.push(s + {r_val});",
            "        }",
            "        var uOut = stepBusFwd(uIn);",
            "        var sOut = [];",
            f"        for (var j = 0; j < {out_arity_top}; j++) sOut.push(cleanZero(uOut[j] - {r_val}));",
            "        return sOut;",
            "      }",
            "",
            "      function stepSignedRev(signedOut) {",
            f"        if (!Array.isArray(signedOut) || signedOut.length !== {out_arity_top}) {{",
            f'          throw new RangeError("{brick_id}.{alias}.stepSignedRev: expected {out_arity_top}-element signed vector.");',
            "        }",
            "        var uOut = [];",
            f"        for (var i = 0; i < {out_arity_top}; i++) {{",
            f'          var s = assertSafeNonNegZeroInt(signedOut[i], "{brick_id}.{alias}.signedOut[" + i + "]");',
            f"          if (s < -{r_val} || s > {r_val}) {{",
            f"            latchHeadFuseRev({len(leaves) - 1});",
            f'            throw new RangeError("{brick_id}.{alias}: signed output " + s + " exceeds {c_ast["rail"]} +-R ({r_val}).");',
            "          }",
            f"          uOut.push(s + {r_val});",
            "        }",
            "        var uIn = stepBusRev(uOut);",
            "        var sIn = [];",
            f"        for (var j = 0; j < {in_arity_top}; j++) sIn.push(cleanZero(uIn[j] - {r_val}));",
            "        return sIn;",
            "      }",
            "",
            "      function inspectBus() {",
            "        return {",
            f'          chamberId: "{c_ast["id"]}",',
            f'          rail: "{c_ast["rail"]}",',
            f"          railR: {r_val},",
            f"          railMax: {max_val},",
            f"          railFuse: {fuse_val},",
            "          tripped: lastTripped,",
            "          stages: [",
        ]
    )
    stage_entries: List[str] = []
    for st_i, lbl in enumerate(slot_labels):
        off_i = slot_offsets[st_i]
        cnt_i = slot_arities[st_i]
        raw_js = "[" + ", ".join(f"bus[{off_i + k}]" for k in range(cnt_i)) + "]"
        delta_js = (
            "["
            + ", ".join(
                f'(bus[{off_i + k}] === {fuse_val} ? "BREAKER" : cleanZero(bus[{off_i + k}] - {r_val}))'
                for k in range(cnt_i)
            )
            + "]"
        )
        stage_entries.append(f'            {{ stage: "{lbl}", raw: {raw_js}, delta: {delta_js} }}')
    lines.append(",\n".join(stage_entries))
    lines.extend(
        [
            "          ]",
            "        };",
            "      }",
            "",
            "      return {",
            "        stepBusFwd: stepBusFwd,",
            "        stepBusRev: stepBusRev,",
            "        stepSignedFwd: stepSignedFwd,",
            "        stepSignedRev: stepSignedRev,",
            "        inspectBus: inspectBus",
            "      };",
            "    }",
            f"    var chamber_{fn_slug} = createChamber_{fn_slug}();",
        ]
    )
    return lines


# ============================================================================
# SECTION 6: COMPILE-TIME ROSETTA.TXT ORACLE & CONSERVATION VERIFIER
# ============================================================================

def crc16_xx1_py(word16: int, xor_mask16: int) -> int:
    w = word16 & 65535
    crc = 65535
    b0 = (w >> 8) & 255
    b1 = w & 255
    for bi in range(2):
        crc ^= (b0 if bi == 0 else b1) << 8
        for _ in range(8):
            if (crc & 32768) != 0:
                crc = ((crc << 1) ^ 4129) & 65535
            else:
                crc = (crc << 1) & 65535
    return (crc ^ (xor_mask16 & 65535)) & 65535


def pack_xx1_hex_py(prefix: str, base: int, span: int, xor_mask16: int, code: int) -> str:
    high_base = (base + span) > 65536
    w16 = ((code - base) & 65535) if high_base else (code & 65535)
    tag16 = crc16_xx1_py(w16, xor_mask16)
    return f"{prefix}{(w16 >> 8) & 255:02X}{w16 & 255:02X}{(tag16 >> 8) & 255:02X}{tag16 & 255:02X}"


def verify_page_against_rosetta(ast: Dict[str, Any], base_dir: pathlib.Path) -> Dict[str, Any]:
    src_file = ast["sourceFile"]
    page_id = ast["pageId"]
    attrs = ast.get("attrs", {})
    ui_lay = ast.get("uiLayout")
    if ui_lay is None:
        raise DqfCompileError(f"{src_file}: PAGE '{page_id}' must declare UI_LAYOUT L01_4TAP [5858, 2426, 1005, 711]")
    splits = ui_lay["splitsBps4"]
    if not isinstance(splits, list) or len(splits) != 4 or any(not isinstance(x, int) or x <= 0 for x in splits):
        raise DqfCompileError(f"{src_file}: UI_LAYOUT requires 4 positive integer basis-point taps")
    if sum(splits) != 10000:
        raise DqfCompileError(f"{src_file}: UI_LAYOUT splits {splits} sum to {sum(splits)} != 10000 bps (L01)")
    if ui_lay["mode"] == "L01_4TAP" and splits != [5858, 2426, 1005, 711]:
        raise DqfCompileError(f"{src_file}: UI_LAYOUT L01_4TAP must equal canonical [5858, 2426, 1005, 711]")
    if not HEX_RGBA8_RE.match(str(ui_lay["bgHex8"])) or not HEX_RGBA8_RE.match(str(ui_lay["fgHex8"])):
        raise DqfCompileError(f"{src_file}: UI_LAYOUT colors must be 8-digit #RRGGBBAA hex")

    # Verify CH_0_BRICKS exist across src/*.js
    src_blobs = "\n".join(p.read_text(encoding="utf-8") for p in sorted((REPO_ROOT / "src").glob("*.js")))
    for bid in ast.get("ch0Bricks", []):
        if f'"{bid}"' not in src_blobs:
            raise DqfCompileError(f"{src_file}: CH_0_BRICKS references unregistered 0-deg brick '{bid}'")

    reg_by_brick: Dict[str, Dict[str, Any]] = {}
    if REGISTRY_PATH.is_file():
        reg_data = json.loads(REGISTRY_PATH.read_text(encoding="utf-8"))
        for _pk, arr in (reg_data.get("packs") or {}).items():
            for ent in arr:
                if ent and ent.get("brickId"):
                    reg_by_brick[str(ent["brickId"])] = ent

    checked_channels: List[str] = ["CH_0_BRICKS"]

    # Verify CH_90_CONTROLLER (CLASS-20 zero defineBrick in 90-deg + CORE+UI STRICT + bridge guards)
    ch90 = ast.get("ch90Controller")
    if ch90:
        c_path = (REPO_ROOT / ch90["path"]).resolve() if not pathlib.Path(ch90["path"]).is_absolute() else pathlib.Path(ch90["path"])
        if c_path.is_file():
            checked_channels.append("CH_90_CONTROLLER")
            c_txt = c_path.read_text(encoding="utf-8")
            if re.search(r"\b(?:DQF|D)\.defineBrick\s*\(", c_txt):
                raise DqfCompileError(f"{src_file}: CH_90_CONTROLLER '{c_path.name}' contains 0-deg defineBrick (CLASS-20)")
            c_viol = dqf_static_audit.audit_file(c_path, strict_float_literals=True, check_css_dom=False, check_siso_seams=False)
            if c_viol:
                raise DqfCompileError(f"{src_file}: CH_90_CONTROLLER '{c_path.name}' failed CORE+UI STRICT: {c_viol[0].rule_id}")
            cfg90 = ch90.get("config") or {}
            if cfg90.get("safe_int_bridge") and re.search(r"Number\s*\(\s*crossMotif\.pair\[\d+\]\s*\)\s*\|\|", c_txt):
                raise DqfCompileError(f"{src_file}: CH_90_CONTROLLER '{c_path.name}' uses falsy || coercion on crossMotif.pair")
            if cfg90.get("loop_seam_fade") == 0 and "fadeOutSamples: 240" in c_txt and "loopActive" in c_txt:
                raise DqfCompileError(f"{src_file}: CH_90_CONTROLLER '{c_path.name}' hardcodes fadeOutSamples: 240 during active loops")

    # Verify CH_180_DATA (CLASS-20 zero DOM access + CORE+UI STRICT)
    ch180 = ast.get("ch180Data", "")
    if ch180:
        d_path = (REPO_ROOT / ch180).resolve() if not pathlib.Path(ch180).is_absolute() else pathlib.Path(ch180)
        if d_path.is_file():
            checked_channels.append("CH_180_DATA")
            d_txt = d_path.read_text(encoding="utf-8")
            if "document.getElementById" in d_txt or "addEventListener(" in d_txt:
                raise DqfCompileError(f"{src_file}: CH_180_DATA '{d_path.name}' accesses DOM directly (CLASS-20)")
            d_viol = dqf_static_audit.audit_file(d_path, strict_float_literals=True, check_css_dom=False, check_siso_seams=False)
            if d_viol:
                raise DqfCompileError(f"{src_file}: CH_180_DATA '{d_path.name}' failed CORE+UI STRICT: {d_viol[0].rule_id}")

    # Verify CH_270_VIEW (CORE+UI STRICT + sockets + select_domains + shortcut uniqueness + URL-hash clobber fence)
    ch270 = ast.get("ch270View")
    shortcut_count = 0
    select_count = 0
    socket_count = 0
    if ch270:
        v_path = (REPO_ROOT / ch270["path"]).resolve() if not pathlib.Path(ch270["path"]).is_absolute() else pathlib.Path(ch270["path"])
        if v_path.is_file():
            checked_channels.append("CH_270_VIEW")
            v_txt = v_path.read_text(encoding="utf-8")
            v_viol = dqf_static_audit.audit_file(v_path, strict_float_literals=True, check_css_dom=True, check_siso_seams=False)
            if v_viol:
                raise DqfCompileError(f"{src_file}: CH_270_VIEW '{v_path.name}' failed CORE+UI STRICT: {v_viol[0].rule_id}")
            cfg270 = ch270.get("config") or {}
            pg1_expected = str(attrs.get("pg1", ""))
            if pg1_expected and f'data-pg1="{pg1_expected}"' not in v_txt:
                raise DqfCompileError(f"{src_file}: CH_270_VIEW '{v_path.name}' missing declared data-pg1=\"{pg1_expected}\"")

            for sock in cfg270.get("sockets", []):
                sid = str(sock["id"])
                skind = str(sock["socketKind"])
                dbrick = str(sock["defaultBrick"])
                m_sock = re.search(rf'id="{re.escape(sid)}"[^>]*>', v_txt)
                if not m_sock:
                    raise DqfCompileError(f"{src_file}: CH_270_VIEW missing socket element #{sid}")
                tag_txt = m_sock.group(0)
                if f'data-socket-kind="{skind}"' not in tag_txt or f'data-default-brick="{dbrick}"' not in tag_txt:
                    raise DqfCompileError(f"{src_file}: socket #{sid} attributes drifted from ({skind}, {dbrick})")
                if skind != "any" and dbrick in reg_by_brick:
                    reg_sk = str(reg_by_brick[dbrick].get("socketKind", ""))
                    if reg_sk and reg_sk != skind:
                        raise DqfCompileError(
                            f"{src_file}: socket #{sid} expects '{skind}' but registry lists '{dbrick}' as '{reg_sk}'"
                        )
                socket_count += 1

            selects_map: Dict[str, List[str]] = {}
            for sm in rosetta_oracle.HTML_SELECT_BLOCK_RE.finditer(v_txt):
                selects_map[sm.group("id")] = [
                    om.group("val") for om in rosetta_oracle.HTML_OPTION_VAL_RE.finditer(sm.group("body"))
                ]
            for sdom in cfg270.get("select_domains", []):
                sel_id = str(sdom["id"])
                req_vals = [str(v) for v in sdom["values"]]
                if sel_id not in selects_map:
                    raise DqfCompileError(f"{src_file}: CH_270_VIEW missing <select id=\"{sel_id}\">")
                present = set(selects_map[sel_id])
                missing = [rv for rv in req_vals if rv not in present]
                if missing:
                    raise DqfCompileError(f"{src_file}: <select id=\"{sel_id}\"> missing domain values {missing}")
                select_count += 1

            for inp_id in cfg270.get("forbid_prefilled_inputs", []):
                m_inp = re.search(rf'id="{re.escape(str(inp_id))}"[^>]*>', v_txt)
                if m_inp:
                    m_val = re.search(r'value="([^"]*)"', m_inp.group(0))
                    if m_val and m_val.group(1).strip() != "":
                        raise DqfCompileError(
                            f"{src_file}: #{inp_id} must have empty value=\"\" to prevent #dqf= URL-hash clobbering"
                        )

            deck_slot = bool(attrs.get("deck_slot", False))
            deck_reserved = {"alt+c", "alt+f"} if deck_slot else set()
            seen_keys: Dict[str, str] = {}
            for km in rosetta_oracle.HTML_DATA_KEY_RE.finditer(v_txt):
                el_id = km.group("id") or km.group("id2") or ""
                k_raw = (km.group("key") or km.group("key2") or "").strip()
                if not k_raw:
                    continue
                shortcut_count += 1
                k_norm = k_raw.lower()
                if k_norm in deck_reserved:
                    raise DqfCompileError(
                        f"{src_file}: #{el_id} claims data-key='{k_raw}', colliding with Unified Deck shortcut"
                    )
                if len(k_raw) == 1 and k_norm in seen_keys and seen_keys[k_norm] != el_id:
                    raise DqfCompileError(
                        f"{src_file}: single-letter data-key='{k_raw}' on #{el_id} collides case-insensitively with #{seen_keys[k_norm]}"
                    )
                seen_keys[k_norm] = el_id

    return {
        "checkedChannels": checked_channels,
        "bricksVerified": len(ast.get("ch0Bricks", [])),
        "socketsVerified": socket_count,
        "selectDomainsVerified": select_count,
        "shortcutsVerified": shortcut_count,
    }


def verify_cartridge_against_rosetta(ast: Dict[str, Any], base_dir: pathlib.Path) -> Dict[str, Any]:
    symbols = rosetta_oracle.build_rosetta_symbol_table()
    valid_sections = {r["id"] for r in symbols["ir"]["rungs"]} | {s["id"] for s in symbols["ir"]["sections"]}
    src_file = ast["sourceFile"]
    attrs = ast["attrs"]
    brick_id = ast["brickId"]
    layer = int(attrs.get("layer", 1))

    # 0. Verify all mounted single-parent `*.base.dqf` chambers & child `.mod.dqf` / `.orbit.dqf` trees!
    resolved_chambers: List[Tuple[str, Dict[str, Any]]] = []
    for mb in ast.get("mountedBases", []):
        b_path = (base_dir / mb["path"]).resolve()
        if not b_path.is_file():
            raise DqfCompileError(f"{src_file}: missing MOUNT_BASE file '{mb['path']}' ({b_path})")
        b_ast = parse_dqf_file(b_path, require_seal=True)
        if b_ast["tier"] != "base":
            raise DqfCompileError(f"{src_file}: MOUNT_BASE '{mb['alias']}' must reference a *.base.dqf chamber")
        res_ch = resolve_chamber_tree(b_ast, b_path.parent, expected_parent_id=brick_id, ancestry=(brick_id,))
        resolved_chambers.append((mb["alias"], res_ch))

    # 0B. Verify integer UI_LAYOUT L01 4-tap conservation (`sum == 10000`) & 8-digit `#RRGGBBAA` hex
    ui_lay = ast.get("uiLayout")
    if ui_lay is not None:
        splits = ui_lay["splitsBps4"]
        if not isinstance(splits, list) or len(splits) != 4 or any(not isinstance(x, int) or x <= 0 for x in splits):
            raise DqfCompileError(f"{src_file}: UI_LAYOUT requires 4 positive integer basis-point taps")
        if sum(splits) != 10000:
            raise DqfCompileError(f"{src_file}: UI_LAYOUT splits {splits} sum to {sum(splits)} != 10000 bps (L01)")
        if not HEX_RGBA8_RE.match(str(ui_lay["bgHex8"])) or not HEX_RGBA8_RE.match(str(ui_lay["fgHex8"])):
            raise DqfCompileError(f"{src_file}: UI_LAYOUT colors must be 8-digit #RRGGBBAA hex")

    # 1. Rosetta.txt Clause & Section Provenance Verification
    declared_refs = attrs.get("rosetta", [])
    if not isinstance(declared_refs, list) or not declared_refs:
        raise DqfCompileError(f"{src_file}: cartridge '{brick_id}' must declare non-empty rosetta:[...] ground-truth sections")
    for ref in declared_refs:
        if ref not in valid_sections:
            raise DqfCompileError(f"{src_file}: unknown Rosetta.txt section '{ref}' in rosetta:[...]")

    bound_clauses: List[str] = []
    for w in ast["wedges"]:
        if w["bindKind"] == "rosetta":
            cl = w["clause"]
            if cl not in VALID_ROSETTA_CLAUSES:
                raise DqfCompileError(
                    f"{src_file}:{w['line']}: unknown rosetta_bind clause '{cl}' (allowed: {sorted(VALID_ROSETTA_CLAUSES)})"
                )
            sec = VALID_ROSETTA_CLAUSES[cl]
            if sec not in declared_refs:
                raise DqfCompileError(
                    f"{src_file}:{w['line']}: rosetta_bind({cl}) requires '{sec}' in rosetta:{declared_refs}"
                )
            bound_clauses.append(cl)
        elif w["bindKind"] == "port" and layer == 0:
            if w["target"].startswith("dqf.music_"):
                raise DqfCompileError(
                    f"{src_file}:{w['line']}: Layer-0 brick '{brick_id}' cannot bind domain module '{w['target']}' (CLASS-40)"
                )

    # 2. CLASS-40 Layer-0 Domain-Blindness Fence
    if layer == 0:
        ast_dump = json.dumps(ast)
        for bad_noun in LAYER0_FORBIDDEN_NOUNS:
            if bad_noun in ast_dump:
                raise DqfCompileError(
                    f"{src_file}: Layer-0 brick '{brick_id}' contains forbidden domain noun '{bad_noun}' (CLASS-40)"
                )

    # 3. CLASS-10 53-Bit Interval & # lattice Keyway Verification
    for inc in ast["inclines"]:
        t = inc["type"]
        if t["kind"] == "int":
            lo, hi = int(t["min"]), int(t["max"])
            val = int(inc["value"])
            if lo > hi or abs(lo) > MAX_SAFE_INT53 or abs(hi) > MAX_SAFE_INT53:
                raise DqfCompileError(f"{src_file}:{inc['line']}: ^ incline '{inc['name']}' exceeds 53-bit integer ceiling")
            if val < lo or val > hi:
                raise DqfCompileError(f"{src_file}:{inc['line']}: ^ incline '{inc['name']}'={val} outside [{lo}..{hi}]")

    for sp in ast["spectra"]:
        for sf in sp["fields"]:
            ft = sf["type"]
            if ft["kind"] == "int":
                if ft["min"] > ft["max"] or abs(ft["min"]) > MAX_SAFE_INT53 or abs(ft["max"]) > MAX_SAFE_INT53:
                    raise DqfCompileError(f"{src_file}:{sp['line']}: ~ spectrum '{sp['name']}.{sf['name']}' exceeds 53-bit bounds")

    sealed_presets: List[Dict[str, Any]] = []
    lat = ast["lattice"]
    if lat:
        bit_sum = sum(int(f["bits"]) for f in lat["fields"])
        expected_span = 1 << bit_sum
        if lat["span"] != expected_span:
            raise DqfCompileError(
                f"{src_file}:{lat['line']}: # lattice {lat['prefix']} span={lat['span']} != 2^{bit_sum}={expected_span}"
            )
        if REGISTRY_PATH.is_file():
            reg = json.loads(REGISTRY_PATH.read_text(encoding="utf-8"))
            for _pk, entries in (reg.get("packs") or {}).items():
                for ent in entries or []:
                    if ent.get("brickId") == brick_id or ent.get("prefix") == lat["prefix"]:
                        continue
                    o_base = int(ent["base"])
                    o_end = o_base + int(ent["span"]) - 1
                    if not (lat["end"] < o_base or lat["base"] > o_end):
                        raise DqfCompileError(
                            f"{src_file}:{lat['line']}: keyway [{lat['base']}..{lat['end']}] overlaps {ent['prefix']} [{o_base}..{o_end}] (CLASS-35)"
                        )
        for pr in lat["presets"]:
            rel = 0
            shift = 0
            for fd in lat["fields"]:
                fmax = (1 << fd["bits"]) - 1
                fv = int(pr["spec"].get(fd["name"], fd["default"]))
                if fv < 0 or fv > fmax:
                    raise DqfCompileError(
                        f"{src_file}:{lat['line']}: preset '{pr['id']}' field '{fd['name']}'={fv} outside [0..{fmax}]"
                    )
                rel |= fv << shift
                shift += fd["bits"]
            code = lat["base"] + rel
            hex_tag = pack_xx1_hex_py(lat["prefix"], lat["base"], lat["span"], lat["xorMask16"], code)
            sealed_presets.append({"id": pr["id"], "code": code, "hex": hex_tag})

    # 4. `$ becklin` Conservation & `- DIVERGE` Reversible Layer Fence
    for grad in ast["gradients"]:
        role = str(grad["attrs"].get("role", "diverge_view"))
        is_reversible = role in ("reversible_fwd", "reversible_rev", "bijective_codec")
        for step in grad["steps"]:
            if is_reversible and layer <= 2 and step["opKw"] == "DIVERGE":
                raise DqfCompileError(
                    f"{src_file}:{step['line']}: forbidden `- DIVERGE` step inside reversible gradient '{grad['name']}' at layer {layer} (ORBITAL-DUPLEX)"
                )
            step_violations = dqf_static_audit.audit_js_source(
                step["code"],
                src_file,
                base_line=step["line"],
                strict_float_literals=True,
                check_siso_seams=True,
            )
            if step_violations:
                v0 = step_violations[0]
                raise DqfCompileError(
                    f"{src_file}:{v0.line_no}: CORE+UI STRICT violation {v0.rule_id} ('{v0.token}') inside gradient '{grad['name']}'"
                )

    # 5. Execute Compile-Time `! breaker` Rosetta.txt & Chamber Round-Trip Proofs
    proof_receipts: Dict[str, Any] = {}
    if resolved_chambers:
        proof_receipts["mountedChambers"] = {al: rc["verifiedVectors"] for al, rc in resolved_chambers}

    for brk in ast["breakers"]:
        p = brk["proofs"]
        if p.get("prove_l12_bands_reachable"):
            seen_bands = set()
            for amp in range(1, 21):
                dc_a, dc_b = 0, 0
                for _ in range(8):
                    dc_a, dc_b = compile_rosetta.py_s20_step_fwd(dc_a, dc_b, amp)
                ev = rosetta_oracle.eval_dual_rail_s20_preload_bps(dc_a, dc_b, max_amp=20, window_ticks=8)
                seen_bands.add(ev["expectedBand"])
            if seen_bands != {0, 1, 2, 3}:
                raise DqfCompileError(f"{src_file}:{brk['line']}: prove_l12_bands_reachable failed: reached {sorted(seen_bands)}")
            proof_receipts["l12BandsReachable"] = sorted(seen_bands)

        if p.get("prove_s20_sliding_bijection"):
            ticks = int(p["prove_s20_sliding_bijection"])
            c8 = symbols["s20Cancel8"]
            dc_a, dc_b = 0, 0
            ring8 = [0] * 8
            for t_idx in range(ticks):
                u_val = ((t_idx * 7 + 3) % 20) + 1
                old_u = ring8[t_idx % 8]
                ring8[t_idx % 8] = u_val
                dc_a, dc_b = compile_rosetta.py_s20_step_fwd(dc_a, dc_b, u_val)
                if old_u != 0:
                    dc_a -= c8[0] * old_u
                    dc_b -= c8[1] * old_u
                if abs(dc_a) > 8388607 or abs(dc_b) > 8388607 or (dc_a & 1) != (u_val & 1):
                    raise DqfCompileError(f"{src_file}:{brk['line']}: prove_s20_sliding_bijection failed at tick {t_idx}")
            proof_receipts["s20SlidingTicksVerified"] = ticks

        if p.get("prove_chamber_roundtrip_ticks") and resolved_chambers:
            ticks_rt = int(p["prove_chamber_roundtrip_ticks"])
            ch0 = resolved_chambers[0][1]
            r_val0 = UNSIGNED_RAILS[ch0["ast"]["rail"]]["R"]
            c8 = symbols["s20Cancel8"]
            w_a, w_b = r_val0, r_val0
            ring8_c = [0] * 8
            evicted_hist: List[Tuple[int, int]] = []
            for t_idx in range(ticks_rt):
                u_val = ((t_idx * 5 + 7) % 20) + 1
                old_u = ring8_c[t_idx % 8]
                ring8_c[t_idx % 8] = u_val
                out3 = ch0["runFwdPy"]([w_a, w_b, r_val0 + u_val])
                w_a, w_b = out3[0], out3[1]
                if old_u != 0:
                    w_a -= c8[0] * old_u
                    w_b -= c8[1] * old_u
                evicted_hist.append((u_val, old_u))
            for u_val, old_u in reversed(evicted_hist):
                if old_u != 0:
                    w_a += c8[0] * old_u
                    w_b += c8[1] * old_u
                prev3 = ch0["runRevPy"]([w_a, w_b, r_val0 + u_val])
                w_a, w_b = prev3[0], prev3[1]
            if w_a != r_val0 or w_b != r_val0:
                raise DqfCompileError(
                    f"{src_file}:{brk['line']}: prove_chamber_roundtrip_ticks({ticks_rt}) drifted: ({w_a}, {w_b}) != ({r_val0}, {r_val0})"
                )
            proof_receipts["chamber1000TickRoundtrip"] = ticks_rt

        if p.get("prove_f11_free_roll_dmin2"):
            false_flips = 0
            for b1 in range(11):
                for b2 in range(11):
                    for b3 in range(4):
                        c = (b1 + 5 * b2 + 6 * b3 + 1) % 11
                        bands = [b1, b2, b3, c]
                        pos_range = range(4) if b2 >= 4 else (3,)
                        for pos in pos_range:
                            for wrong in range(11):
                                if wrong == bands[pos]:
                                    continue
                                raw = list(bands)
                                raw[pos] = wrong
                                exp_c = (raw[0] + 5 * raw[1] + 6 * raw[2] + 1) % 11
                                synd = (exp_c - raw[3]) % 11
                                upright_ok = synd == 0 and raw[2] <= 3
                                inv = [raw[3], raw[2], raw[1], raw[0]]
                                flip_ok = (
                                    synd == 2
                                    and inv[1] >= 4
                                    and inv[2] <= 3
                                    and ((inv[0] + 5 * inv[1] + 6 * inv[2] + 1) % 11) == inv[3]
                                )
                                if upright_ok or flip_ok:
                                    false_flips += 1
            if false_flips != 0:
                raise DqfCompileError(f"{src_file}:{brk['line']}: prove_f11_free_roll_dmin2 had {false_flips} smudge aliases")
            proof_receipts["f11FreeRollSmudgeAliases"] = 0

        if p.get("prove_l02_scale_invariance"):
            enc172 = compile_rosetta.py_l02_encode(172, 120)
            enc43 = compile_rosetta.py_l02_encode(43, 30)
            if enc172["dSnap"] != 4 or enc43["dSnap"] != 4 or enc172["crcV2"] - enc43["crcV2"] != 4:
                raise DqfCompileError(f"{src_file}:{brk['line']}: prove_l02_scale_invariance failed")
            proof_receipts["l02ScaleInvariance"] = "PASS"

    return {
        "symbols": symbols,
        "boundClauses": bound_clauses,
        "sealedPresets": sealed_presets,
        "proofReceipts": proof_receipts,
        "resolvedChambers": resolved_chambers,
    }


# ============================================================================
# SECTION 7: ZERO-CLOSURE `0 DEG` JAVASCRIPT & `180 DEG` REGISTRY CODEGEN
# ============================================================================

def emit_rosetta_clause_js(clause: str, symbols: Dict[str, Any]) -> List[str]:
    if clause == "KERNEL.Ceilings53":
        return [
            "    var ROSETTA_CEIL_SQ53 = 94906265;",
            "    var ROSETTA_CEIL_B_NORM53 = 67108863;",
            "    var ROSETTA_CEIL_MUL53 = 54794158;",
        ]
    if clause == "L01.Unity4":
        return ["    var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];"]
    if clause == "L04.Sqrt_Pell_665857":
        pk_a, pk_b = 0, 0
        for _ in range(8):
            pk_a, pk_b = compile_rosetta.py_s20_step_fwd(pk_a, pk_b, 20)
        ref_real = abs(665857 * pk_a + 941664 * pk_b)
        return [
            "    var ROSETTA_L04_PELL_A = 665857;",
            "    var ROSETTA_L04_TWO_PELL_B = 941664;",
            f"    var ROSETTA_L04_REF_REAL_8X20 = {ref_real};",
        ]
    if clause == "L12_EXT_4BAND.T_k":
        b0, b1, b2 = symbols["l12Ext4BandBps"]
        return [
            f"    var ROSETTA_L12_BAND0_BPS = {b0};",
            f"    var ROSETTA_L12_BAND1_BPS = {b1};",
            f"    var ROSETTA_L12_BAND2_BPS = {b2};",
            "    function classifyPreloadBand4(loadBps) {",
            f"      if (loadBps < {b0}) return 0;",
            f"      if (loadBps < {b1}) return 1;",
            f"      if (loadBps < {b2}) return 2;",
            "      return 3;",
            "    }",
        ]
    if clause == "S20.Window8_Cancel":
        c8_a, c8_b = symbols["s20Cancel8"]
        return [
            f"    var ROSETTA_S20_CANCEL8_A = {c8_a};",
            f"    var ROSETTA_S20_CANCEL8_B = {c8_b};",
        ]
    if clause == "S17.Word_239":
        seq239 = [1]
        for _ in range(6):
            nxt: List[int] = []
            for bit in seq239:
                if bit == 1:
                    nxt.extend((1, 0, 1))
                else:
                    nxt.append(1)
            seq239 = nxt
        return [
            f"    var ROSETTA_WORD_239 = new Uint8Array([{','.join(str(b) for b in seq239)}]);",
        ]
    if clause == "S17.Pell9_Cycle2378":
        return [
            "    var ROSETTA_S17_MOD = 2378;",
            "    var ROSETTA_S17_STEP_FWD = 985;",
            "    var ROSETTA_S17_STEP_REV = 1393;",
            "    var ROSETTA_S17_WORD_LEN = 239;",
        ]
    if clause == "S32.C_stem":
        return [
            "    function rosettaCStemCarry(s1, s2, r2) {",
            "      return cleanZero(((s1 & s2) | ((s1 ^ s2) & r2)) & 1);",
            "    }",
        ]
    if clause == "S34.Ratios":
        return [
            "    var ROSETTA_S34_E3 = [239, 169];",
            "    var ROSETTA_S34_2P = [21, 16];",
            "    var ROSETTA_S34_E7 = [1775, 702];",
        ]
    if clause == "S26.Combs":
        return [
            "    var ROSETTA_S26_COMB40 = [3374, 1394];",
            "    var ROSETTA_S26_COMB120 = [2892, 1201];",
        ]
    return [f"    /* Rosetta clause bound: {clause} */"]


def emit_single_cartridge_body(
    ast: Dict[str, Any],
    verified: Dict[str, Any],
    install_fn: str,
    scope_idx: int = 0,
) -> List[str]:
    brick_id = ast["brickId"]
    attrs = ast["attrs"]
    doc = ast["doc"]
    lat = ast["lattice"]
    symbols = verified["symbols"]
    resolved_chambers: List[Tuple[str, Dict[str, Any]]] = verified["resolvedChambers"]

    requires_list: List[str] = list(attrs.get("requires", []))
    optional_list: List[str] = list(attrs.get("optional", []))
    for w in ast["wedges"]:
        if w["bindKind"] == "port":
            if w.get("optional"):
                if w["target"] not in optional_list:
                    optional_list.append(w["target"])
            elif w["target"] not in requires_list:
                requires_list.append(w["target"])

    lines: List[str] = [f"    (function registerCartridgeScope_{scope_idx}() {{"]

    # Pre-create metadata: # lattice uiSpec & patch doc (evaluated once for defineBrick spec)
    patch_doc_js = ""
    ui_spec_var = "null"
    if lat:
        pfx = lat["prefix"]
        presets_js = json.dumps(lat["presets"], indent=6)
        fields_pairs_js = json.dumps([[f["name"], f["bits"]] for f in lat["fields"]])
        defaults_map = {f["name"]: f["default"] for f in lat["fields"]}
        if lat["presets"]:
            defaults_map = dict(lat["presets"][0]["spec"])

        spec_schema_obj: Dict[str, Any] = {"code": {"kind": "int", "min": lat["base"], "max": lat["end"]}}
        ui_controls: List[Dict[str, Any]] = []
        for fd in lat["fields"]:
            fmax = (1 << fd["bits"]) - 1
            spec_schema_obj[fd["name"]] = {"kind": "int", "min": 0, "max": fmax}
            if fd["options"] is not None:
                ui_controls.append(
                    {
                        "key": fd["name"],
                        "label": fd["label"],
                        "kind": "select",
                        "min": 0,
                        "max": fmax,
                        "def": fd["default"],
                        "options": fd["options"],
                    }
                )
            else:
                ui_controls.append(
                    {
                        "key": fd["name"],
                        "label": fd["label"],
                        "kind": "range",
                        "min": 0,
                        "max": fmax,
                        "def": fd["default"],
                    }
                )

        ui_spec_obj: Dict[str, Any] = {
            "socketKind": str(attrs.get("socket", brick_id.split(".")[-1])),
            "patchPrefix": pfx,
            "controls": ui_controls,
        }
        if "uiTitle" in attrs or "title" in doc:
            ui_spec_obj["title"] = str(attrs.get("uiTitle", doc.get("title", "")))
        ui_spec_var = f"{pfx}_UI_SPEC"
        patch_doc_js = json.dumps(
            {
                "prefix": pfx,
                "base": lat["base"],
                "span": lat["span"],
                "fields": [[f["name"], f["bits"]] for f in lat["fields"]],
            }
        )
        lines.extend(
            [
                f"      var {pfx}_PRESETS = {presets_js};",
                f"      var {pfx}_SPEC_SCHEMA = {json.dumps(spec_schema_obj)};",
                f"      var {ui_spec_var} = {json.dumps(ui_spec_obj, indent=6)};",
            ]
        )

    brick_pins = attrs.get("pins")
    for sp in ast["spectra"]:
        if not brick_pins and "inPin" in sp["attrs"] and "outPin" in sp["attrs"]:
            brick_pins = [sp["attrs"]["inPin"], sp["attrs"]["outPin"]]
    if not brick_pins:
        in_p = str(attrs.get("inPin", "xx1_spec" if lat else "orbital_in"))
        out_p = str(attrs.get("outPin", "xx1_code" if lat else "orbital_out"))
        brick_pins = [in_p, out_p]

    kind_str = str(attrs.get("kind", "codec"))
    doc_fields = [
        f'          summary: {json.dumps(doc.get("summary", brick_id))},',
        f'          in: {json.dumps(doc.get("in", "input"))},',
        f'          out: {json.dumps(doc.get("out", "output"))},',
        f'          rosettaRef: {json.dumps(attrs.get("rosetta", []))},',
    ]
    for opt_doc_key in ("title", "short", "eq", "specRef"):
        if opt_doc_key in doc:
            doc_fields.append(f"          {opt_doc_key}: {json.dumps(doc[opt_doc_key])},")
    if "wiring" in doc:
        doc_fields.append(f"          wiring: {json.dumps(doc['wiring'])},")
    if patch_doc_js:
        doc_fields.append(f"          patch: {patch_doc_js},")
    doc_fields.append(f'          guards: {json.dumps(doc.get("guards", []))}')

    lines.append("      var _compiledOpsRef = null;")
    lines.append("      var _registeredBrick = DQF.defineBrick({")
    lines.append(f'        id: "{brick_id}",')
    lines.append(f'        kind: "{kind_str}",')
    lines.append(f"        requires: {json.dumps(requires_list)},")
    if optional_list:
        lines.append(f"        optional: {json.dumps(optional_list)},")
    if attrs.get("legacyAlias"):
        lines.append(f'        legacyAlias: {json.dumps(str(attrs["legacyAlias"]))},')
    lines.append(f'        pins: {{ in: "{brick_pins[0]}", out: "{brick_pins[1]}" }},')
    lines.append("        doc: {")
    lines.append("\n".join(doc_fields))
    lines.append("        },")
    if lat:
        lines.append(f"        uiSpec: {ui_spec_var},")
    if ast["anchors"]:
        anc0 = ast["anchors"][0]
        lines.append(f"        datum: function () {{ return {json.dumps(anc0['fields'])}; }},")
    elif resolved_chambers and not lat:
        r_v0 = UNSIGNED_RAILS[resolved_chambers[0][1]["ast"]["rail"]]["R"]
        cnt0 = len(resolved_chambers[0][1]["ast"]["bulkheadIn"]["pins"])
        lines.append(f"        datum: function () {{ return {json.dumps([r_v0] * cnt0)}; }},")

    lines.append("        create: function (ports) {")
    exported_ops: List[Tuple[str, str]] = []

    # 0. Mounted `*.base.dqf` Unsigned-Rail Chambers
    if resolved_chambers:
        for alias, res_ch in resolved_chambers:
            for ch_ln in emit_chamber_js_functions(alias, res_ch, brick_id):
                lines.append("      " + ch_ln)
            fn_slug = re.sub(r"[^a-zA-Z0-9_]", "_", alias)
            if len(resolved_chambers) == 1:
                exported_ops.extend(
                    [
                        ("stepBusFwd", f"chamber_{fn_slug}.stepBusFwd"),
                        ("stepBusRev", f"chamber_{fn_slug}.stepBusRev"),
                        ("inspectBus", f"chamber_{fn_slug}.inspectBus"),
                    ]
                )
            else:
                exported_ops.append((f"chamber_{fn_slug}", f"chamber_{fn_slug}"))

    if ast.get("uiLayout"):
        lines.append(f"          var UI_LAYOUT_L01 = {json.dumps(ast['uiLayout'])};")
        exported_ops.append(("UI_LAYOUT_L01", "UI_LAYOUT_L01"))

    # 1. Lazy `ports` & `ports.optional(...)` SISO Wedges + Rosetta.txt Clause Bindings
    for w in ast["wedges"]:
        if w["bindKind"] == "port":
            tgt = w["target"]
            al = w["alias"]
            if w.get("optional"):
                lines.extend(
                    [
                        f"          var {al} = {{",
                        f'            get: function () {{ return ports.optional("{tgt}"); }},',
                        f'            get ops() {{ var p = ports.optional("{tgt}"); return p ? p.ops : null; }},',
                        f'            get encode() {{ var p = ports.optional("{tgt}"); return p ? p.encode : null; }},',
                        f'            get decode() {{ var p = ports.optional("{tgt}"); return p ? p.decode : null; }},',
                        f'            get stepFwd() {{ var p = ports.optional("{tgt}"); return p ? p.stepFwd : null; }},',
                        f'            get stepRev() {{ var p = ports.optional("{tgt}"); return p ? p.stepRev : null; }}',
                        "          };",
                    ]
                )
            else:
                lines.append(f'          var {al} = ports["{tgt}"];')
        else:
            for cl_ln in emit_rosetta_clause_js(w["clause"], symbols):
                lines.append("      " + cl_ln)

    # 2. `^ incline` Bounded Integer Constants & Tables
    for inc in ast["inclines"]:
        val_js = json.dumps(inc["value"])
        lines.append(f"          var {inc['name']} = {val_js};")
        if inc.get("export"):
            exported_ops.append((inc["name"], inc["name"]))

    # 3. `# lattice` Strict CLASS-35/39 XX1 Codec
    if lat:
        pfx = lat["prefix"]
        fields_pairs_js = json.dumps([[f["name"], f["bits"]] for f in lat["fields"]])
        defaults_map = {f["name"]: f["default"] for f in lat["fields"]}
        if lat["presets"]:
            defaults_map = dict(lat["presets"][0]["spec"])
        lines.extend(
            [
                f"          var raw{pfx}Codec = DQF.createXx1Codec({{",
                f'            prefix: "{pfx}",',
                f"            base: {lat['base']},",
                f"            span: {lat['span']},",
                f"            xorMask16: {lat['xorMask16']},",
                f"            fields: {fields_pairs_js},",
                f"            defaults: {json.dumps(defaults_map)},",
                f"            presets: {pfx}_PRESETS",
                "          });",
                f"          function encode{pfx}Strict(input) {{",
                '            if (typeof input === "number") {',
                f'              var n = assertSafeNonNegZeroInt(input, "{pfx}.encode");',
                f"              if (n < {lat['base']} || n > {lat['end']}) {{",
                f'                throw new RangeError("{pfx}.encode: code " + n + " outside [{lat["base"]}..{lat["end"]}] (CLASS-35).");',
                "              }",
                "              return n;",
                "            }",
                "            if (input === undefined || input === null) {",
                f"              return raw{pfx}Codec.encode({pfx}_PRESETS[0].spec);",
                "            }",
                '            if (typeof input !== "object" || Array.isArray(input)) {',
                f'              throw new TypeError("{pfx}.encode: expected spec object or integer code (CLASS-39).");',
                "            }",
                f'            assertOrbitalPort("{brick_id}", input, "{pfx}_SPEC", {pfx}_SPEC_SCHEMA);',
                '            if (typeof input.code === "number" && Object.keys(input).length === 1) {',
                "              return cleanZero(input.code);",
                "            }",
                f"            return raw{pfx}Codec.encode(input);",
                "          }",
                f"          function unpackAndHeal{pfx}Strict(hexIn) {{",
                '            if (typeof hexIn !== "string") {',
                f'              throw new TypeError("{pfx}.unpackAndHealPatchHex: expected string wire (CLASS-39).");',
                "            }",
                '            var trimmed = hexIn.trim().toUpperCase().replace(/[^0-9A-Z]/g, "");',
                f'            if (trimmed.slice(0, {len(pfx)}) !== "{pfx}" || trimmed.length !== {len(pfx) + 8}) {{',
                f'              throw new RangeError("{pfx}.unpackAndHealPatchHex: invalid {pfx} prefix or frame length (CLASS-35/39).");',
                "            }",
                f"            return raw{pfx}Codec.unpackAndHealPatchHex(trimmed);",
                "          }",
                f"          function decode{pfx}Strict(codeOrHex) {{",
                '            if (typeof codeOrHex === "string") {',
                f"              return unpackAndHeal{pfx}Strict(codeOrHex).spec;",
                "            }",
                f'            var c = assertSafeNonNegZeroInt(codeOrHex, "{pfx}.decode");',
                f"            if (c < {lat['base']} || c > {lat['end']}) {{",
                f'              throw new RangeError("{pfx}.decode: code " + c + " outside [{lat["base"]}..{lat["end"]}] (CLASS-35).");',
                "            }",
                f"            return raw{pfx}Codec.decode(c);",
                "          }",
                f"          function pack{pfx}HexStrict(specOrCode) {{",
                f"            return raw{pfx}Codec.packPatchHex(encode{pfx}Strict(specOrCode));",
                "          }",
            ]
        )
        exported_ops.extend(
            [
                (f"{pfx}_BASE", str(lat["base"])),
                (f"{pfx}_SPAN", str(lat["span"])),
                ("DATUM_CODE", f"encode{pfx}Strict({pfx}_PRESETS[0].spec)"),
                ("PRESETS", f"{pfx}_PRESETS"),
                ("packPatchHex", f"pack{pfx}HexStrict"),
                ("unpackAndHealPatchHex", f"unpackAndHeal{pfx}Strict"),
                ("getPresetById", f"raw{pfx}Codec.getPresetById"),
            ]
        )
        if attrs.get("presetAlias"):
            exported_ops.append((str(attrs["presetAlias"]), f"{pfx}_PRESETS"))

    # 4. `~ spectrum` Typed SISO Orbital Port Schemas
    for sp in ast["spectra"]:
        schema_dict: Dict[str, Any] = {}
        for sf in sp["fields"]:
            f_entry = dict(sf["type"])
            if sf["required"]:
                f_entry["required"] = True
            schema_dict[sf["name"]] = f_entry
        lines.append(f"          var {sp['name']} = {json.dumps(schema_dict)};")

    # 5. `> gradient` Kinematic SISO Operations
    primary_step_fwd = ""
    primary_step_rev = ""
    primary_encode = f"encode{lat['prefix']}Strict" if lat else ""
    primary_decode = f"decode{lat['prefix']}Strict" if lat else ""

    for grad in ast["gradients"]:
        gname = grad["name"]
        gattrs = grad["attrs"]
        raw_params = gattrs.get("params")
        if isinstance(raw_params, list) and raw_params:
            sig_str = ", ".join(str(p) for p in raw_params)
            param_name = str(raw_params[0])
        else:
            param_name = str(gattrs.get("inParam", "frameIn"))
            sig_str = param_name
        in_schema = str(gattrs.get("schema", ""))
        in_tag = str(gattrs.get("tag", ""))
        lines.append(f"          function {gname}({sig_str}) {{")
        if in_schema and in_tag:
            lines.append(f'            assertOrbitalPort("{brick_id}", {param_name}, "{in_tag}", {in_schema});')
        for step in grad["steps"]:
            lines.append(f"            /* @dqf:L{step['line']} [{step['opSym']} {step['opKw']}] */")
            for raw_ln in step["code"].strip("\n").splitlines():
                lines.append("            " + raw_ln.strip())
        lines.append("          }")
        if gattrs.get("export", True):
            export_alias = str(gattrs.get("exportAs", gname))
            exported_ops.append((export_alias, gname))
        if gattrs.get("primary") == "stepFwd":
            primary_step_fwd = gname
        elif gattrs.get("primary") == "stepRev":
            primary_step_rev = gname
        elif gattrs.get("primary") == "encode":
            primary_encode = gname
        elif gattrs.get("primary") == "decode":
            primary_decode = gname

    # 6. `! breaker` Runtime `.verify()` Suite
    if isinstance(attrs.get("extraOps"), dict):
        for ek, ev in attrs["extraOps"].items():
            exported_ops.append((str(ek), str(ev)))

    lines.append("          function verifyCompiledBrick() {")
    if resolved_chambers:
        for alias, res_ch in resolved_chambers:
            fn_slug = re.sub(r"[^a-zA-Z0-9_]", "_", alias)
            r_v = UNSIGNED_RAILS[res_ch["ast"]["rail"]]["R"]
            in_cnt = len(res_ch["ast"]["bulkheadIn"]["pins"])
            valid_vec = res_ch.get("firstValidVec") or ([r_v] * in_cnt)
            datum_arr_js = "[" + ", ".join(str(v) for v in valid_vec) + "]"
            lines.extend(
                [
                    f"            var dChamber_{fn_slug} = chamber_{fn_slug}.stepBusFwd({datum_arr_js});",
                    f"            var bChamber_{fn_slug} = chamber_{fn_slug}.stepBusRev(dChamber_{fn_slug});",
                    f"            if (!DQF.deepEq(bChamber_{fn_slug}, {datum_arr_js})) return false;",
                    f"            var threwFuse_{fn_slug} = false;",
                    f"            try {{ chamber_{fn_slug}.stepBusFwd([{UNSIGNED_RAILS[res_ch['ast']['rail']]['fuse']}{', ' + ', '.join([str(r_v)] * (in_cnt - 1)) if in_cnt > 1 else ''}]); }} catch (ef) {{ threwFuse_{fn_slug} = ef instanceof RangeError; }}",
                    f"            if (!threwFuse_{fn_slug} || chamber_{fn_slug}.inspectBus().tripped !== 1) return false;",
                ]
            )
    if lat:
        pfx = lat["prefix"]
        half_expr = f"({lat['base']} * 2 + 1) / 2"
        lines.extend(
            [
                f"            if (!raw{pfx}Codec.verifyKeyspace()) return false;",
                "            var firewallChecks = [",
                f"              function () {{ encode{pfx}Strict({lat['end'] + 1}); }},",
                f"              function () {{ decode{pfx}Strict({half_expr}); }},",
                f"              function () {{ decode{pfx}Strict(-1 * 0); }},",
                f'              function () {{ unpackAndHeal{pfx}Strict("ZZ900000000"); }},',
                f"              function () {{ encode{pfx}Strict({{ foreignKey: 1 }}); }}",
                "            ];",
                "            for (var fi = 0; fi < firewallChecks.length; fi++) {",
                "              var threw = false;",
                "              try { firewallChecks[fi](); } catch (e) { threw = (e instanceof RangeError) || (e instanceof TypeError); }",
                "              if (!threw) return false;",
                "            }",
            ]
        )
    for brk in ast["breakers"]:
        for rblock in brk["runtimeBlocks"]:
            for raw_ln in rblock.strip("\n").splitlines():
                lines.append("            " + raw_ln.strip())
    lines.append("            return true;")
    lines.append("          }")

    ops_entries = [f"            {k}: {v}" for k, v in exported_ops]
    lines.append("          var _opsObj = {")
    lines.append(",\n".join(ops_entries))
    lines.append("          };")
    lines.append("          _compiledOpsRef = _opsObj;")
    lines.append("          var _built = {")
    if lat and not ast["anchors"]:
        lines.append(f"            datum: function () {{ return encode{lat['prefix']}Strict({lat['prefix']}_PRESETS[0].spec); }},")
    if primary_encode:
        lines.append(f"            encode: {primary_encode},")
    if primary_decode:
        lines.append(f"            decode: {primary_decode},")
    if primary_step_fwd:
        lines.append(f"            stepFwd: {primary_step_fwd},")
    if primary_step_rev:
        lines.append(f"            stepRev: {primary_step_rev},")
    if attrs.get("mirrorOpsOnBrick"):
        for k, v in exported_ops:
            if k not in ("encode", "decode", "stepFwd", "stepRev", "verify", "datum"):
                lines.append(f"            {k}: {v},")
    if isinstance(attrs.get("brickExtraOps"), dict):
        for bk, bv in attrs["brickExtraOps"].items():
            lines.append(f"            {bk}: {bv},")
    lines.append("            verify: verifyCompiledBrick,")
    lines.append("            ops: _opsObj")
    lines.append("          };")
    lines.append("          return _built;")
    lines.append("        }")
    lines.append(f"      }}, {install_fn});")

    if attrs.get("legacyOpsAlias"):
        alias_name = str(attrs["legacyOpsAlias"])
        if attrs.get("legacySelfProp"):
            lines.append(f'      if (_compiledOpsRef) _compiledOpsRef[{json.dumps(str(attrs["legacySelfProp"]))}] = _registeredBrick;')
        lines.append(f'      if (typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias({json.dumps(alias_name)}, _compiledOpsRef);')
    if isinstance(attrs.get("attachToAlias"), list) and len(attrs["attachToAlias"]) == 2:
        t_alias, t_prop = str(attrs["attachToAlias"][0]), str(attrs["attachToAlias"][1])
        lines.append(f"      if (DQF[{json.dumps(t_alias)}]) DQF[{json.dumps(t_alias)}][{json.dumps(t_prop)}] = _registeredBrick;")

    lines.append("    })();")
    return lines


def emit_js_from_cartridge(ast: Dict[str, Any], verified: Dict[str, Any]) -> str:
    return emit_js_from_cartridges([ast], [verified], ast["sourceFile"])


def emit_js_from_cartridges(
    carts: List[Dict[str, Any]],
    verified_list: List[Dict[str, Any]],
    source_file: str,
) -> str:
    first_attrs = carts[0]["attrs"]
    first_id = carts[0]["brickId"]
    slug = re.sub(r"[^a-zA-Z0-9_]", "_", str(first_attrs.get("installer", first_id.split(".")[-1])))
    install_fn = slug if slug.startswith("install_") else f"install_{slug}"
    rel_src = pathlib.Path(source_file).as_posix()
    if str(REPO_ROOT.as_posix()) in rel_src:
        rel_src = pathlib.Path(source_file).resolve().relative_to(REPO_ROOT).as_posix()

    brick_summary = ", ".join(c["brickId"] for c in carts)
    lines: List[str] = [
        "/* ============================================================================",
        f" * Auto-compiled by tools/dqfc.py (v2 4-Tier Unsigned-Rail) from {rel_src}",
        f" * Bricks ({len(carts)}): {brick_summary}",
        " * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0.",
        " * ============================================================================ */",
        "(function initCompiledDqfModule(root) {",
        '  "use strict";',
        "",
        f"  function {install_fn}(DQF) {{",
        "    var cleanZero = DQF.cleanZero;",
        "    var assertOrbitalPort = DQF.assertOrbitalPort;",
        "",
        "    function floorShr1(x) {",
        "      var r = x % 2;",
        "      return cleanZero(r === 0 ? (x / 2) : ((x - 1) / 2));",
        "    }",
        "",
        "    function assertSafeNonNegZeroInt(val, label) {",
        '      if (typeof val !== "number" || !Number.isSafeInteger(val) || Object.is(val, -0)) {',
        '        throw new RangeError(label + ": expected safe non-(-0) integer, got " + String(val) + " (CLASS-39).");',
        "      }",
        "      return cleanZero(val);",
        "    }",
        "",
        "    function copyIntArray(vec) {",
        "      var out = [];",
        "      for (var i = 0; i < vec.length; i++) {",
        '        out.push(assertSafeNonNegZeroInt(vec[i], "dqf vector[" + i + "]"));',
        "      }",
        "      return out;",
        "    }",
        "",
    ]

    for idx, (c_ast, c_ver) in enumerate(zip(carts, verified_list)):
        lines.extend(emit_single_cartridge_body(c_ast, c_ver, install_fn, scope_idx=idx))
        lines.append("")

    lines.append("    return DQF;")
    lines.append("  }")
    lines.append("")
    lines.append(f'  {install_fn}._dqfInstallId = "{install_fn}";')
    lines.append('  if (root && root.DQF && typeof root.DQF.use === "function") {')
    lines.append(f"    root.DQF.use({install_fn});")
    lines.append("  }")
    lines.append("  if (root && root.DQF) {")
    lines.append(f"    root.DQF.{install_fn} = {install_fn};")
    lines.append("  }")
    lines.append('  if (typeof module !== "undefined" && module.exports) {')
    lines.append(f"    module.exports = {{ {install_fn}: {install_fn} }};")
    lines.append("  }")
    lines.append('})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));')
    lines.append("")
    return "\n".join(lines)


def sync_code_registry(ast: Dict[str, Any]) -> bool:
    lat = ast.get("lattice")
    if not lat or not REGISTRY_PATH.is_file():
        return False
    reg = json.loads(REGISTRY_PATH.read_text(encoding="utf-8"))
    pack_name = str(ast["attrs"].get("pack", "layout"))
    sock_kind = str(ast["attrs"].get("socket", ast["brickId"].split(".")[-1]))
    bits = sum(int(f["bits"]) for f in lat["fields"])
    new_entry = {
        "prefix": lat["prefix"],
        "brickId": ast["brickId"],
        "socketKind": sock_kind,
        "base": lat["base"],
        "span": lat["span"],
        "bits": bits,
    }
    packs = reg.setdefault("packs", {})
    updated = False
    for _pk, arr in packs.items():
        for idx, ent in enumerate(arr):
            if ent.get("prefix") == lat["prefix"] or ent.get("brickId") == ast["brickId"]:
                if ent != new_entry:
                    arr[idx] = new_entry
                    REGISTRY_PATH.write_text(json.dumps(reg, indent=2) + "\n", encoding="utf-8")
                    updated = True
                return updated
    packs.setdefault(pack_name, []).append(new_entry)
    REGISTRY_PATH.write_text(json.dumps(reg, indent=2) + "\n", encoding="utf-8")
    return True


def resolve_output_path(dqf_path: pathlib.Path, ast: Dict[str, Any], out_override: str = "") -> pathlib.Path:
    if out_override:
        p = pathlib.Path(out_override)
        return p if p.is_absolute() else (REPO_ROOT / p)
    out_attr = ast.get("attrs", {}).get("out") or ast.get("out")
    if out_attr:
        return REPO_ROOT / str(out_attr)
    base_stem = dqf_path.name.split(".", 1)[0]
    return REPO_ROOT / "src" / (base_stem + ".js")


def compile_one_file(
    dqf_path: pathlib.Path,
    out_override: str = "",
    write_output: bool = True,
    sync_reg: bool = False,
    verify_rosetta: bool = False,
) -> Dict[str, Any]:
    t0 = time.perf_counter_ns()
    resolved_path = dqf_path.resolve()
    ast = parse_dqf_file(resolved_path, require_seal=True)

    if ast["tier"] == "orbit":
        proof = prove_orbit_bijection(ast)
        elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
        return {
            "ok": True,
            "tier": "orbit",
            "id": ast["id"],
            "source": str(resolved_path),
            "proofReceipts": proof,
            "elapsedMs": elapsed_ms,
        }

    if ast["tier"] in ("module", "base"):
        parent_exp = "ROOT" if ast.get("mountBase") == "ROOT" else None
        res_ch = resolve_chamber_tree(ast, resolved_path.parent, expected_parent_id=parent_exp)
        elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
        return {
            "ok": True,
            "tier": ast["tier"],
            "id": ast["id"],
            "source": str(resolved_path),
            "proofReceipts": {"verifiedVectors": res_ch["verifiedVectors"]},
            "elapsedMs": elapsed_ms,
        }

    if ast["tier"] == "page":
        page_proof = verify_page_against_rosetta(ast, resolved_path.parent)
        elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
        return {
            "ok": True,
            "tier": "page",
            "id": ast["pageId"],
            "source": str(resolved_path),
            "proofReceipts": page_proof,
            "elapsedMs": elapsed_ms,
        }

    carts_list = ast["cartridges"] if ast["tier"] == "package" else [ast]
    verified_list = [verify_cartridge_against_rosetta(c_ast, resolved_path.parent) for c_ast in carts_list]
    js_code = emit_js_from_cartridges(carts_list, verified_list, str(resolved_path))
    out_path = resolve_output_path(resolved_path, carts_list[0], out_override)

    violations = dqf_static_audit.audit_js_source(
        js_code,
        str(out_path),
        base_line=1,
        strict_float_literals=True,
        check_siso_seams=True,
    )
    if violations:
        v0 = violations[0]
        raise DqfCompileError(
            f"Emitted JS failed CORE+UI STRICT at L{v0.line_no}: {v0.rule_id} ('{v0.token}')"
        )

    reg_changed = False
    if write_output:
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(js_code, encoding="utf-8")
        if sync_reg:
            for c_ast in carts_list:
                if sync_code_registry(c_ast):
                    reg_changed = True

    probe_ok = None
    oracle_findings = None
    if verify_rosetta and write_output:
        bids = [c_ast["brickId"] for c_ast in carts_list]
        p_proc = subprocess.run(
            ["node", str(TOOLS_DIR / "probe_brick.js"), *bids],
            cwd=str(REPO_ROOT),
            capture_output=True,
            text=True,
            check=False,
        )
        if p_proc.returncode != 0:
            raise DqfCompileError(
                f"Live probe_brick.js failed on {'+'.join(bids)}:\n{p_proc.stderr or p_proc.stdout}"
            )
        rep = rosetta_oracle.run_full_oracle_audit(
            brick_filter=bids[0] if len(bids) == 1 else "",
        )
        total_own = 0
        for bid in bids:
            own_findings = [
                f for f in rep["findings"]
                if f["target"].startswith(bid) or f["target"].endswith(f"({bid})")
            ]
            total_own += len(own_findings)
            if own_findings:
                raise DqfCompileError(
                    f"Post-compile Rosetta Oracle found {len(own_findings)} issue(s) on {bid}: {own_findings[0]}"
                )
        probe_ok = True
        oracle_findings = total_own

    elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
    all_clauses = [cl for v in verified_list for cl in v["boundClauses"]]
    all_presets = [pr for v in verified_list for pr in v["sealedPresets"]]
    merged_proofs = verified_list[0]["proofReceipts"] if len(verified_list) == 1 else {
        c["brickId"]: v["proofReceipts"] for c, v in zip(carts_list, verified_list)
    }
    brick_label = carts_list[0]["brickId"] if len(carts_list) == 1 else "+".join(c["brickId"] for c in carts_list)
    return {
        "ok": True,
        "tier": "cartridge",
        "brickId": brick_label,
        "brickIds": [c["brickId"] for c in carts_list],
        "source": str(resolved_path),
        "output": str(out_path),
        "bytesEmitted": len(js_code.encode("utf-8")),
        "boundClauses": all_clauses,
        "sealedPresets": all_presets,
        "proofReceipts": merged_proofs,
        "registryUpdated": reg_changed,
        "probeVerified": probe_ok,
        "oracleBrickFindings": oracle_findings,
        "elapsedMs": elapsed_ms,
        "jsCode": js_code,
    }


def discover_all_dqf_files() -> List[pathlib.Path]:
    dqf_root = REPO_ROOT / "src" / "dqf"
    if not dqf_root.is_dir():
        return []
    return sorted(p for p in dqf_root.rglob("*.dqf") if p.is_file())


# ============================================================================
# SECTION 8: COMPILER SELF-TESTS (`10/10` SAFETY & SEAL FENCES) & CLI
# ============================================================================

def run_compiler_self_test() -> Dict[str, Any]:
    t0 = time.perf_counter_ns()

    # 1. FloatLiteral == 0 rejection
    caught_float = False
    try:
        lex_dqf("_ base dqf.bad (layer: 0) { ^ incline x : int[0..10] = 1" + "." + "5 }", "<test_float>")
    except DqfCompileError as exc:
        caught_float = "FloatLiteral == 0" in str(exc)
    if not caught_float:
        raise AssertionError("Lexer failed to reject decimal floating-point token")

    # 2. Raw 32-bit `<<` / `>>>` shift trap rejection (Rule 9 Fix #1)
    caught_shift = False
    try:
        lex_dqf("ORBIT dqf.bad_shift RAIL u32_rail OP_FWD Wc = Wb << 1 END", "<test_shift>", allow_hash_comments=True)
    except DqfCompileError as exc:
        caught_shift = "CLASS-01/10" in str(exc)
    if not caught_shift:
        raise AssertionError("Lexer failed to reject raw 32-bit '<<' shift in .orbit.dqf")

    # 3. Chiral16 1-Bit Source-File Self-Heal + CRLF Immunity + Multi-Bit `!` Seal Breaker (Rule 9 Fix #3)
    sample_orbit_src = (
        "ORBIT dqf.orbit.test_p0\n"
        "  RAIL      u27_mul_rail\n"
        "  POLARITY  -1\n"
        "  ROSETTA   L02\n"
        "  DATUM     (54794158, 54794158)\n"
        "  CLAMP_IN  | Wa: u27, Wb: u27 | GROUND R\n"
        "  CLAMP_OUT | Wc: u27, Wd: u27 | GROUND R\n"
        "  GUARD_FWD EVEN_DELTA(Wa, R) ELSE BREAKER FUSE\n"
        "  OP_FWD    Wc = Wb ; Wd = SHR1_GROUND(Wa, R)\n"
        "  GUARD_REV IN_WINDOW(Wd, 27397079, 82191237) ELSE BREAKER FUSE\n"
        "  OP_REV    Wa = SHL1_GROUND(Wd, R) ; Wb = Wc\n"
        "END\n"
    )
    sealed_src = stamp_dqf_text_seal(sample_orbit_src)
    # 3a. CRLF immunity
    crlf_res = verify_or_heal_dqf_text(sealed_src.replace("\n", "\r\n"), "<test_crlf>", require_seal=True)
    if crlf_res["status"] != "VALID" or crlf_res["healed"]:
        raise AssertionError("CRLF normalization failed on valid sealed .dqf")
    # 3b. Single-bit flip anywhere in payload heals back to 0-byte identity!
    corrupted_bytes = bytearray(sealed_src.encode("utf-8"))
    corrupted_bytes[42] ^= 4  # flip 1 bit inside 'u27_mul_rail'
    healed_res = verify_or_heal_dqf_text(corrupted_bytes.decode("utf-8"), "<test_1bit>", require_seal=True)
    if not healed_res["healed"] or healed_res["text"] != sealed_src:
        raise AssertionError("Chiral16 1-bit payload self-heal failed to recover exact .dqf text")
    # 3c. 2-bit flip trips `!` Seal Breaker!
    corrupted_2bit = bytearray(sealed_src.encode("utf-8"))
    corrupted_2bit[20] ^= 1
    corrupted_2bit[88] ^= 2
    caught_2bit = False
    try:
        verify_or_heal_dqf_text(corrupted_2bit.decode("utf-8"), "<test_2bit>", require_seal=True)
    except DqfCompileError as exc:
        caught_2bit = "SEAL BREAKER" in str(exc)
    if not caught_2bit:
        raise AssertionError("Chiral16 Seal failed to trip ! Breaker on 2-bit corruption")

    # 4. Broken 1:1 Orbit Bijection Rejection
    bad_orbit_src = stamp_dqf_text_seal(
        "ORBIT dqf.orbit.bad_bij\n"
        "  RAIL      u16_rail\n"
        "  POLARITY  +1\n"
        "  ROSETTA   KERNEL\n"
        "  DATUM     (32767, 32767)\n"
        "  CLAMP_IN  | Wa: u16, Wb: u16 | GROUND R\n"
        "  CLAMP_OUT | Wc: u16, Wd: u16 | GROUND R\n"
        "  OP_FWD    Wc = Wa ; Wd = Wb\n"
        "  OP_REV    Wa = Wd ; Wb = Wc\n"
        "END\n"
    )
    caught_bij = False
    try:
        bad_orb_ast = parse_dqf_text(bad_orbit_src, "<test_bij>", require_seal=True)
        prove_orbit_bijection(bad_orb_ast)
    except DqfCompileError as exc:
        caught_bij = "Forward == -Reverse" in str(exc)
    if not caught_bij:
        raise AssertionError("Orbit prover failed to catch broken OP_FWD / OP_REV inverse")

    # 5. Layer-0 CLASS-40 domain-noun rejection
    caught_l0 = False
    try:
        bad_l0 = (
            '_ base dqf.bad_l0 (layer: 0, rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "t", in: "i", out: "o", guards: ["g"] }\n'
            '  ~ spectrum BAD (tag: "T") { freqTenths : int[1..1000] (required) }\n'
            "}\n"
        )
        ast_l0 = parse_dqf_text(bad_l0, "<test_l0>", require_seal=False)
        verify_cartridge_against_rosetta(ast_l0, REPO_ROOT)
    except DqfCompileError as exc:
        caught_l0 = "CLASS-40" in str(exc)
    if not caught_l0:
        raise AssertionError("Oracle failed to block domain noun in Layer-0 .dqf module")

    # 6. `- DIVERGE` rejection inside reversible gradient
    caught_diverge = False
    try:
        bad_div = (
            '_ base dqf.bad_div (layer: 1, rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "t", in: "i", out: "o", guards: ["g"] }\n'
            '  > gradient stepBad (role: "reversible_fwd") {\n'
            "    - DIVERGE {{{ return 0; }}}\n"
            "  }\n"
            "}\n"
        )
        ast_div = parse_dqf_text(bad_div, "<test_div>", require_seal=False)
        verify_cartridge_against_rosetta(ast_div, REPO_ROOT)
    except DqfCompileError as exc:
        caught_diverge = "ORBITAL-DUPLEX" in str(exc)
    if not caught_diverge:
        raise AssertionError("Oracle failed to block - DIVERGE inside reversible gradient")

    # 7. Unbacked rosetta_bind section rejection
    caught_unbacked = False
    try:
        bad_ref = (
            '_ base dqf.bad_ref (layer: 1, rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "t", in: "i", out: "o", guards: ["g"] }\n'
            "  / wedge w = rosetta_bind(S20.Window8_Cancel)\n"
            "}\n"
        )
        ast_ref = parse_dqf_text(bad_ref, "<test_ref>", require_seal=False)
        verify_cartridge_against_rosetta(ast_ref, REPO_ROOT)
    except DqfCompileError as exc:
        caught_unbacked = "requires 'S20'" in str(exc)
    if not caught_unbacked:
        raise AssertionError("Oracle failed to enforce rosetta:[...] section declaration on rosetta_bind")

    # 8. Strict single-parent MOUNT_BASE ownership rejection (floating / foreign-mounted module)
    caught_parent = False
    try:
        rogue_base = stamp_dqf_text_seal(
            "BASE dqf.base.rogue_box\n"
            "  MOUNT_BASE   ROOT\n"
            "  RAIL         u27_mul_rail\n"
            "  POLARITY     +1\n"
            "  ROSETTA      S20\n"
            "  DATUM        (54794158, 54794158, 54794158)\n"
            "  LATTICE      1 : 1\n"
            "  BULKHEAD_IN  in_p  | Wa: u27, Wb: u27, Wu: u27 | POLARITY +1\n"
            "  BULKHEAD_OUT out_p | Wc: u27, Wd: u27, Wv: u27 | POLARITY +1\n"
            '  MOUNT_MOD    m1 = "src/dqf/mods/sieve_s20_cell.mod.dqf"\n'
            "  CLAMP_CHAIN  SELF.in_p -> m1 -> SELF.out_p\n"
            "END\n"
        )
        ast_rogue = parse_dqf_text(rogue_base, "<test_parent>", require_seal=True)
        resolve_chamber_tree(ast_rogue, REPO_ROOT, expected_parent_id="ROOT")
    except DqfCompileError as exc:
        caught_parent = "single-parent MOUNT_BASE violation" in str(exc)
    if not caught_parent:
        raise AssertionError("Chamber resolver failed to reject cross-base MOUNT_BASE violation")

    # 9. Cross-rail DC_OFFSET mismatch without explicit rail_wedge rejection
    caught_rail = False
    try:
        bad_rail_base = stamp_dqf_text_seal(
            "BASE dqf.base.bad_rail\n"
            "  MOUNT_BASE   ROOT\n"
            "  RAIL         u16_rail\n"
            "  POLARITY     -1\n"
            "  ROSETTA      L02\n"
            "  DATUM        (32767, 32767)\n"
            "  LATTICE      1 : 1\n"
            "  BULKHEAD_IN  in_p  | Wa: u16, Wb: u16 | POLARITY +1\n"
            "  BULKHEAD_OUT out_p | Wc: u16, Wd: u16 | POLARITY -1\n"
            '  REF_ORBIT    b1 = "src/dqf/orbits/p0_glide.orbit.dqf"\n'
            "  CLAMP_CHAIN  SELF.in_p -> b1 -> SELF.out_p\n"
            "END\n"
        )
        ast_br = parse_dqf_text(bad_rail_base, "<test_rail>", require_seal=True)
        resolve_chamber_tree(ast_br, REPO_ROOT, expected_parent_id="ROOT")
    except DqfCompileError as exc:
        caught_rail = "rail DC_OFFSET mismatch" in str(exc)
    if not caught_rail:
        raise AssertionError("Chamber resolver failed to reject un-wedged cross-rail link")

    # 10. Composite chain POLARITY (-1 * -1 == +1) mismatch rejection
    caught_pol = False
    try:
        bad_pol_base = stamp_dqf_text_seal(
            "BASE dqf.base.bad_pol\n"
            "  MOUNT_BASE   ROOT\n"
            "  RAIL         u27_mul_rail\n"
            "  POLARITY     -1\n"
            "  ROSETTA      L02\n"
            "  DATUM        (54794158, 54794158)\n"
            "  LATTICE      1 : 1\n"
            "  BULKHEAD_IN  in_p  | Wa: u27, Wb: u27 | POLARITY +1\n"
            "  BULKHEAD_OUT out_p | Wc: u27, Wd: u27 | POLARITY +1\n"
            '  REF_ORBIT    b1 = "src/dqf/orbits/p0_glide.orbit.dqf"\n'
            '  REF_ORBIT    b2 = "src/dqf/orbits/unit_u_gear.orbit.dqf"\n'
            "  CLAMP_CHAIN  SELF.in_p -> b1 -> b2 -> SELF.out_p\n"
            "END\n"
        )
        ast_bp = parse_dqf_text(bad_pol_base, "<test_pol>", require_seal=True)
        resolve_chamber_tree(ast_bp, REPO_ROOT, expected_parent_id="ROOT")
    except DqfCompileError as exc:
        caught_pol = "composite chain polarity" in str(exc)
    if not caught_pol:
        raise AssertionError("Chamber resolver failed to reject composite POLARITY mismatch")

    # 11. 4-Channel Studio PAGE L01 UI_LAYOUT conservation rejection
    caught_page = False
    try:
        bad_page = stamp_dqf_text_seal(
            'PAGE app.bad_page (deck_slot: true) {\n'
            "  UI_LAYOUT L01_4TAP [5000, 2426, 1005, 711] BG #050912FF FG #E2E8F0FF\n"
            '  CH_0_BRICKS ["dqf.ref_amp"]\n'
            "}\n"
        )
        ast_pg = parse_dqf_text(bad_page, "<test_page>", require_seal=True)
        verify_page_against_rosetta(ast_pg, REPO_ROOT)
    except DqfCompileError as exc:
        caught_page = "10000 bps" in str(exc)
    if not caught_page:
        raise AssertionError("Page verifier failed to reject non-10000 bps UI_LAYOUT")

    # 12. BLK:256 compact Chiral16 seal (-98% ECC62 size) + backward-compatible BLK:4 1-bit heal
    big_body = "-- header\n" + ("-- pad line for 256-byte block test\n" * 30) + sealed_src.splitlines()[0] + "\n"
    big_orbit = sample_orbit_src.replace("ORBIT dqf.orbit.test_p0\n", big_body)
    sealed_256 = stamp_dqf_text_seal(big_orbit, block_bytes=256)
    sealed_4 = stamp_dqf_text_seal(big_orbit, block_bytes=4)
    if len(sealed_256) >= len(sealed_4) or "BLK:256" not in sealed_256:
        raise AssertionError("BLK:256 seal did not compress ECC62 relative to BLK:4")
    mut_256 = bytearray(sealed_256.encode("utf-8"))
    mut_256[500] ^= 8
    healed_256 = verify_or_heal_dqf_text(mut_256.decode("utf-8"), "<test_blk256>", require_seal=True)
    if not healed_256["healed"] or healed_256["text"] != sealed_256:
        raise AssertionError("BLK:256 failed 1-bit payload self-heal")
    ok_4 = verify_or_heal_dqf_text(sealed_4, "<test_blk4_compat>", require_seal=True)
    if ok_4["status"] != "VALID":
        raise AssertionError("BLK:4 backward compatibility broken")

    # 13. Lazy ports.optional inside create(ports) + multi-CARTRIDGE package emission + legacyAlias/doc.wiring
    multi_cart_src = stamp_dqf_text_seal(
        'CARTRIDGE z2.test_a (layer: 0, kind: "codec", installer: "install_test_ab", legacyAlias: "testA", rosetta: ["KERNEL"]) {\n'
        '  doc { summary: "a", in: "p", out: "p", wiring: { buses: [], chains: [] }, guards: ["g"] }\n'
        '  / wedge zOpt = bind("zint.uleb128", optional: true)\n'
        "  @ anchor a0 #@(0, 0) [0, 0]\n"
        '  > gradient encA (inParam: "p", role: "bijective_codec", primary: "encode") { = MESH {{{ return zOpt.ops ? p : [p[1], p[0]]; }}} }\n'
        '  > gradient decA (inParam: "p", role: "bijective_codec", primary: "decode") { = MESH {{{ return zOpt.ops ? p : [p[1], p[0]]; }}} }\n'
        "}\n"
        'CARTRIDGE z2.test_b (layer: 0, kind: "codec", rosetta: ["KERNEL"]) {\n'
        '  doc { summary: "b", in: "p", out: "p", guards: ["g"] }\n'
        '  / wedge aPort = bind("z2.test_a")\n'
        "  @ anchor b0 #@(0, 0) [0, 0]\n"
        '  > gradient encB (inParam: "p", role: "bijective_codec", primary: "encode") { = MESH {{{ return aPort.encode(p); }}} }\n'
        '  > gradient decB (inParam: "p", role: "bijective_codec", primary: "decode") { = MESH {{{ return aPort.decode(p); }}} }\n'
        "}\n"
    )
    multi_ast = parse_dqf_text(multi_cart_src, "<test_multi>", require_seal=True)
    if multi_ast["tier"] != "package" or len(multi_ast["cartridges"]) != 2:
        raise AssertionError("Multi-CARTRIDGE parser failed to produce package AST")
    ver_list = [verify_cartridge_against_rosetta(c, REPO_ROOT) for c in multi_ast["cartridges"]]
    emitted_multi_js = emit_js_from_cartridges(multi_ast["cartridges"], ver_list, "<test_multi>")
    if "DQF.bindPort(" in emitted_multi_js or 'ports.optional("zint.uleb128")' not in emitted_multi_js:
        raise AssertionError("Lazy ports.optional emission regressed to eager DQF.bindPort")
    if '"legacyAlias": "testA"' not in emitted_multi_js and 'legacyAlias: "testA"' not in emitted_multi_js:
        raise AssertionError("legacyAlias missing from emitted defineBrick")
    if "wiring:" not in emitted_multi_js:
        raise AssertionError("doc.wiring missing from emitted defineBrick")

    elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
    return {"ok": True, "checks": 13, "elapsedMs": elapsed_ms}


def main(argv: Sequence[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="DQF v2 4-Tier Unsigned-Rail (.dqf) AOT Compiler & Chiral16 File Healer")
    ap.add_argument("--self-test", action="store_true", help="Run compiler, orbit-bijection & Chiral16 seal self-tests")
    sub = ap.add_subparsers(dest="cmd")

    p_seal = sub.add_parser("seal", help="Stamp or refresh Chiral16 1-bit self-healing SEAL footers on .dqf files")
    p_seal.add_argument("sources", nargs="+", help="Paths to .dqf files")

    p_heal = sub.add_parser("heal", help="Verify and 1-bit self-heal sealed .dqf files in-place")
    p_heal.add_argument("sources", nargs="*", help="Paths to .dqf files (defaults to all src/dqf/**/*.dqf)")

    p_ast = sub.add_parser("dump-ast", help="Verify SEAL, parse a .dqf file, and dump its typed JSON AST")
    p_ast.add_argument("source", type=str, help="Path to .dqf source file")

    p_cmp = sub.add_parser("compile", help="Verify SEAL & compile .dqf unit(s) into zero-closure src/*.js")
    p_cmp.add_argument("source", type=str, help="Path to .dqf source file")
    p_cmp.add_argument("--out", type=str, default="", help="Optional output JS path override")
    p_cmp.add_argument("--sync-registry", action="store_true", help="Sync # lattice metadata to lexicons/dqf_code_registry.json")
    p_cmp.add_argument("--verify-rosetta", action="store_true", help="Run live probe_brick.js + rosetta_oracle.py post-compile gate")
    p_cmp.add_argument("--json", action="store_true", help="Print JSON compile receipt")

    p_chk = sub.add_parser("check", help="Verify all .dqf SEALs, orbit bijections, base trees, and 0-byte JS sync")
    p_chk.add_argument("sources", nargs="*", help="Paths to .dqf files (defaults to all src/dqf/**/*.dqf)")

    args = ap.parse_args(argv)

    if args.self_test:
        st = run_compiler_self_test()
        print(f"[DQFC SELF-TEST PASS] {st['checks']}/{st['checks']} v2 rail, bijection & Chiral16 seal fences verified ({st['elapsedMs']} ms)")
        return 0

    try:
        if args.cmd == "seal":
            count = 0
            for pattern in args.sources:
                p = pathlib.Path(pattern)
                matches = [p] if p.is_file() else sorted(REPO_ROOT.glob(pattern))
                if not matches:
                    raise DqfCompileError(f"No .dqf files matched '{pattern}'")
                for mp in matches:
                    stamped = stamp_dqf_text_seal(mp.read_text(encoding="utf-8"))
                    mp.write_text(stamped, encoding="utf-8")
                    count += 1
            print(f"[DQFC SEAL PASS] Stamped Chiral16 1-bit self-healing SEAL on {count} .dqf file(s).")
            return 0

        if args.cmd == "heal":
            targets = [pathlib.Path(p) for p in args.sources] if args.sources else discover_all_dqf_files()
            healed_cnt = 0
            for tp in targets:
                _txt, res = read_sealed_dqf(tp, heal_in_place=True)
                if res["healed"]:
                    healed_cnt += 1
                    print(f"[DQFC 1-BIT HEAL] {tp} ({res['status']} at bit {res['healedBit']})")
            print(f"[DQFC HEAL PASS] {len(targets)}/{len(targets)} .dqf file(s) verified (healed={healed_cnt}).")
            return 0

        if args.cmd == "dump-ast":
            ast = parse_dqf_file(pathlib.Path(args.source), require_seal=True)
            print(json.dumps(ast, indent=2))
            return 0

        if args.cmd == "compile":
            res = compile_one_file(
                pathlib.Path(args.source),
                out_override=args.out,
                write_output=True,
                sync_reg=args.sync_registry,
                verify_rosetta=args.verify_rosetta,
            )
            receipt = {k: v for k, v in res.items() if k != "jsCode"}
            if args.json:
                print(json.dumps(receipt, indent=2))
            elif res["tier"] == "cartridge":
                print(
                    f"[DQFC COMPILE PASS] {res['brickId']} -> {pathlib.Path(res['output']).relative_to(REPO_ROOT).as_posix()} "
                    f"({res['bytesEmitted']} B, clauses={len(res['boundClauses'])}, proofs={res['proofReceipts']}, {res['elapsedMs']} ms)"
                )
            else:
                print(
                    f"[DQFC VERIFY PASS] {res['tier'].upper()} {res['id']} (proofs={res['proofReceipts']}, {res['elapsedMs']} ms)"
                )
            return 0

        if args.cmd == "check":
            dqf_files = [pathlib.Path(p) for p in args.sources] if args.sources else discover_all_dqf_files()
            if not dqf_files:
                print("[DQFC CHECK] 0 .dqf files found.")
                return 0
            orbit_cnt = 0
            chamber_cnt = 0
            cart_cnt = 0
            page_cnt = 0
            for df in dqf_files:
                res = compile_one_file(df, write_output=False)
                if res["tier"] == "orbit":
                    orbit_cnt += 1
                elif res["tier"] in ("module", "base"):
                    chamber_cnt += 1
                elif res["tier"] == "page":
                    page_cnt += 1
                else:
                    cart_cnt += 1
                    out_p = pathlib.Path(res["output"])
                    if not out_p.is_file():
                        print(f"[DQFC DRIFT FAIL] Missing compiled target {out_p} for {df}", file=sys.stderr)
                        return 1
                    live_js = out_p.read_text(encoding="utf-8")
                    if live_js != res["jsCode"]:
                        print(f"[DQFC DRIFT FAIL] {out_p} differs from {df}; re-run `python tools/dqfc.py compile {df}`", file=sys.stderr)
                        return 1
            print(
                f"[DQFC CHECK PASS] {len(dqf_files)}/{len(dqf_files)} sealed .dqf unit(s) verified "
                f"(orbits={orbit_cnt}, chambers={chamber_cnt}, cartridges={cart_cnt} 0-byte synced, pages={page_cnt})."
            )
            return 0

        ap.print_help()
        return 0
    except DqfCompileError as exc:
        print(f"[DQFC COMPILE FAIL] {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
