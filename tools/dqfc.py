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
import hashlib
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
    "u48_lin_rail": {
        "name": "u48_lin_rail",
        "typedArray": "Array",
        "wireTypes": frozenset({"u48"}),
        "R": 281474976710655,
        "maxWire": 562949953421310,
        "fuse": 9007199254740991,
        "shr31Safe": False,
    },
    "u49_lin_rail": {
        "name": "u49_lin_rail",
        "typedArray": "Array",
        "wireTypes": frozenset({"u49"}),
        "R": 562949953421311,
        "maxWire": 1125899906842622,
        "fuse": 9007199254740991,
        "shr31Safe": False,
    },
}

ALLOW_LEGACY_RAW_BLOCKS = False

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
    "L04_EXT_PROTH_Z2.NTT": "L04_EXT_PROTH_Z2",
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
    "S25.Scope3D": "S25",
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
    "S39.SquareTrap_BLS75": "S39",
    "S40.Bennett_11": "S40",
    "S41.ParabolicWeyl": "S41",
    "S42.Solinas5Term": "S42",
    "S43.Track120_Cone": "S43",
    "S44.Householder4_0Bit": "S44",
    "S45.F4_SecDaec": "S45",
    "S46.OctagonalCnc": "S46",
    "S47.EllipticSim2": "S47",
    "S48.DelayedS20Merge": "S48",
    "S49.LeadP0_O1": "S49",
    "S50.CoprimeGear29_41": "S50",
    "S51.PenningTelescope": "S51",
    "S52.HyperbolicDeshear": "S52",
    "S53.RingM24_Ntt72": "S53",
    "S54.LemniscateLadder": "S54",
    "S55.NormEuclidGcd": "S55",
    "S56.IsoLradTritFunnel": "S56",
    "S57.ExactZ2Sqrt": "S57",
    "S58.ProthTripleNexus": "S58",
    "S59.Phi8JacobiTwinPell": "S59",
    "S60.CoModulusSparseLift": "S60",
    "S61.Lemniscate0x4F": "S61",
    "S62.MobiusChebyshev8M": "S62",
    "S63.TagPopcountRhoSkip": "S63",
    "S64.TwoImpulseDeconv": "S64",
    "S65.CliffordT_SO3_P0": "S65",
    "S66.RotaryS44_PellVernier": "S66",
    "S67.KawaharaTalbot12_M24": "S67",
    "S68.InverseL12_Sizing": "S68",
    "S69.Mod3Tuple_F4Erasure": "S69",
    "S70.AffineGalois_0xDB": "S70",
    "S71.PreAffineGalois_0xDB": "S71",
    "S72.ConjugateGaugeFold_577": "S72",
    "S73.QuadraticL12_Direct15": "S73",
    "S74.BalancedP0P6_Coalition": "S74",
    "S75.TritUnpack_RumerSpoof": "S75",
    "S76.BackwardsL02_AffineLoop": "S76",
    "S77.BackwardsS20_Mod4Brake": "S77",
    "S78.ZeroFloor_L01Rotor24": "S78",
    "S79.BackwardsPsi_Unlatch": "S79",
    "S80.SqrtPell_HenselXor": "S80",
    "S81.NafRho_Wronskian": "S81",
    "S82.SplitQuat_3DInert": "S82",
    "S83.PellLL_MersenneGLV": "S83",
    "S84.UnitCone_DropGate": "S84",
    "S85.Straddle4D_Keystone": "S85",
    "S86.Primorial6_Sext0x56": "S86",
    "S87.Chiral16_Phi40Inv": "S87",
    "S88.CubicBernstein_2Pow30": "S88",
    "S89.LiftingPole_ShearSVF": "S89",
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
# SECTION 1B: RUNTIME JS `SEAL16` TAMPER BREAKER (`Function.prototype.toString`)
# ============================================================================

SEAL16_PLACEHOLDER = "SEAL16:0000000:0000:000:00000"
_CRC16_CCITT_LUT256_PY: Tuple[int, ...] = tuple(
    (
        lambda idx: (
            lambda acc: [
                acc := (((acc << 1) ^ 4129) & 65535) if (acc & 32768) else ((acc << 1) & 65535)
                for _ in range(8)
            ][-1]
        )((idx << 8) & 65535)
    )(i)
    for i in range(256)
)


def extract_installer_fn_slice(js_code: str, install_fn: Optional[str] = None) -> Tuple[str, int, int]:
    fn_name = install_fn
    if not fn_name:
        m_id = re.search(r"\b(install_[A-Za-z0-9_]+)\._dqfInstallId\s*=", js_code)
        if not m_id:
            raise DqfCompileError("Missing `<install_fn>._dqfInstallId` footer in emitted JS")
        fn_name = m_id.group(1)
    start_tok = f"function {fn_name}(DQF)"
    s_pos = js_code.find(start_tok)
    if s_pos < 0:
        raise DqfCompileError(f"Missing `{start_tok}` declaration in emitted JS")
    id_tok = f"{fn_name}._dqfInstallId"
    id_pos = js_code.find(id_tok, s_pos)
    if id_pos < 0:
        raise DqfCompileError(f"Missing `{id_tok}` footer after `{start_tok}`")
    e_pos = id_pos - 1
    while e_pos > s_pos and js_code[e_pos] in " \t\r\n":
        e_pos -= 1
    if js_code[e_pos] != "}":
        raise DqfCompileError(f"Expected closing `}}` for `{start_tok}` before `{id_tok}`, found `{js_code[e_pos]}`")
    return fn_name, s_pos, e_pos + 1


def compute_runtime_js_seal_tuple(fn_slice: str) -> Tuple[int, int, int, int, int]:
    norm = fn_slice.replace("\r", "")
    u16_bytes = norm.encode("utf-16-le")
    n_units = len(u16_bytes) // 2
    s_char_idx = norm.find("SEAL16:")
    if s_char_idx < 0:
        raise DqfCompileError("Installer slice missing `SEAL16:` token")
    # Convert Python char index `s_char_idx` to UTF-16 code-unit index (exact match for astral surrogates too)
    s_idx = len(norm[:s_char_idx].encode("utf-16-le")) // 2
    if s_idx + 29 > n_units:
        raise DqfCompileError("Truncated `SEAL16:` token in installer slice")
    m_start = s_idx + 7
    m_end = s_idx + 29
    c1 = s_idx + 14
    c2 = s_idx + 19
    c3 = s_idx + 23
    crc = 32897
    f257 = 0
    f65537 = 0
    lut = _CRC16_CCITT_LUT256_PY
    for i in range(n_units):
        cc = u16_bytes[2 * i] | (u16_bytes[2 * i + 1] << 8)
        if m_start <= i < m_end and i != c1 and i != c2 and i != c3:
            cc = 48
        bv = (cc ^ (cc >> 8)) & 255
        crc = (((crc & 255) << 8) ^ lut[((crc >> 8) ^ bv) & 255]) & 65535
        f257 = (f257 * 3 + cc) % 257
        f65537 = (f65537 * 257 + cc) % 65537
    return n_units, crc, f257, f65537, s_char_idx


def stamp_runtime_js_seal(js_code: str, install_fn: Optional[str] = None) -> str:
    fn_name, s_pos, e_pos = extract_installer_fn_slice(js_code, install_fn)
    fn_slice = js_code[s_pos:e_pos]
    n_units, crc, f257, f65537, _s_idx = compute_runtime_js_seal_tuple(fn_slice)
    if n_units > 9999999:
        raise DqfCompileError(f"Installer `{fn_name}` length {n_units} exceeds 7-digit SEAL16 limit")
    seal_str = f"SEAL16:{n_units:07d}:{crc:04X}:{f257:03d}:{f65537:05d}"
    m_tok = re.search(r"SEAL16:[0-9]{7}:[0-9A-F]{4}:[0-9]{3}:[0-9]{5}", fn_slice)
    if not m_tok:
        raise DqfCompileError(f"Installer `{fn_name}` missing canonical 29-char SEAL16 placeholder")
    stamped_slice = fn_slice[: m_tok.start()] + seal_str + fn_slice[m_tok.end() :]
    return js_code[:s_pos] + stamped_slice + js_code[e_pos:]


def verify_runtime_js_seal(js_code: str, label: str = "<js>") -> Tuple[str, str]:
    fn_name, s_pos, e_pos = extract_installer_fn_slice(js_code, None)
    fn_slice = js_code[s_pos:e_pos]
    m_tok = re.search(r"SEAL16:([0-9]{7}):([0-9A-F]{4}):([0-9]{3}):([0-9]{5})", fn_slice)
    if not m_tok:
        raise DqfCompileError(f"{label}: [! DQF AOT SEAL BREAKER] `{fn_name}` missing SEAL16 runtime stamp")
    exp_len = int(m_tok.group(1), 10)
    exp_crc = int(m_tok.group(2), 16)
    exp_f257 = int(m_tok.group(3), 10)
    exp_f65537 = int(m_tok.group(4), 10)
    got_len, got_crc, got_f257, got_f65537, _ = compute_runtime_js_seal_tuple(fn_slice)
    if (got_len, got_crc, got_f257, got_f65537) != (exp_len, exp_crc, exp_f257, exp_f65537):
        raise DqfCompileError(
            f"{label}: [! DQF AOT SEAL BREAKER] `{fn_name}` hand-edited JS mismatch "
            f"(got {got_len:07d}:{got_crc:04X}:{got_f257:03d}:{got_f65537:05d} != {m_tok.group(0)})"
        )
    return fn_name, m_tok.group(0)


# ============================================================================
# SECTION 2: INTEGER-ONLY LEXER (`FloatLiteral == 0` & ZERO BIT-SHIFT TRAPS)
# ============================================================================

@dataclass(frozen=True)
class Token:
    kind: str
    val: str
    line: int
    col: int


MULTI_CHAR_OPS = ("|==|", "===", "!==", "..<", "..=", "..", "->", "<=>", "+=", "-=", "<=", ">=", "==", "!=", "&&", "||", "#@")
SINGLE_CHAR_PUNCT = frozenset("(){}[]:,;=_#/|^~$!+-*%<>&@?.")


def strip_seal_line_preserving_line_numbers(text: str) -> str:
    out_lines: List[str] = []
    for ln in text.replace("\r\n", "\n").replace("\r", "\n").split("\n"):
        st = ln.lstrip(" \t")
        if st.startswith("SEAL ") or st.startswith("SEAL\t") or st == "SEAL":
            out_lines.append("")
        else:
            out_lines.append(ln)
    return "\n".join(out_lines)


def _tokens_end_with_extern_host_allow(tokens: Sequence[Token]) -> bool:
    """True iff the token stream ends immediately after `EXTERN_HOST <id> [(...)] ALLOW [ ... ]`."""
    if len(tokens) < 4 or tokens[-1].kind != "PUNCT" or tokens[-1].val != "]":
        return False
    idx = len(tokens) - 2
    while idx >= 0:
        tk = tokens[idx]
        if tk.kind == "PUNCT" and tk.val == "[":
            if idx >= 1 and tokens[idx - 1].kind == "IDENT" and tokens[idx - 1].val == "ALLOW":
                # Verify an EXTERN_HOST header precedes ALLOW without an intervening `{` or `}`
                scan = idx - 2
                while scan >= 0:
                    st = tokens[scan]
                    if st.kind == "IDENT" and st.val == "EXTERN_HOST":
                        return True
                    if st.kind == "PUNCT" and st.val in ("{", "}", ";"):
                        return False
                    scan -= 1
            return False
        if tk.kind == "STR" or (tk.kind == "PUNCT" and tk.val == ","):
            idx -= 1
            continue
        return False
    return False


def lex_dqf(
    source: str,
    filepath: str = "<memory>",
    allow_hash_comments: bool = False,
    allow_extern_host_blocks: bool = False,
) -> List[Token]:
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
        # Fenced block `{{{ ... }}}` — strictly forbidden everywhere except `EXTERN_HOST ... ALLOW [...] {{{ ... }}}` in EDGE/KERNEL!
        if ch == "{" and i + 2 < n and clean_src[i + 1] == "{" and clean_src[i + 2] == "{":
            is_valid_extern_leaf = allow_extern_host_blocks and _tokens_end_with_extern_host_allow(tokens)
            if not ALLOW_LEGACY_RAW_BLOCKS and not is_valid_extern_leaf:
                raise DqfCompileError(
                    f"{filepath}:{line}:{col}: RAW_BLOCK '{{{{{{ ... }}}}}}' is forbidden in dqfc v3 (RAW_BLOCK == 0); "
                    "use typed v3 .dqf statements (or EXTERN_HOST ... ALLOW [...] inside EDGE / KERNEL only)"
                )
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
            tok_kind = "EXTERN_LEAF_JS" if is_valid_extern_leaf else "RAW_BLOCK"
            tokens.append(Token(tok_kind, raw_body, start_ln, start_col))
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
                    if nxt == "x" and i + 3 < n and all(c in "0123456789abcdefABCDEF" for c in clean_src[i + 2 : i + 4]):
                        s_chars.append(chr(int(clean_src[i + 2 : i + 4], 16)))
                        i += 4
                        col += 4
                        continue
                    if nxt == "u" and i + 5 < n and all(c in "0123456789abcdefABCDEF" for c in clean_src[i + 2 : i + 6]):
                        s_chars.append(chr(int(clean_src[i + 2 : i + 6], 16)))
                        i += 6
                        col += 6
                        continue
                    esc_map = {"n": "\n", "r": "\r", "t": "\t", "0": "\0", '"': '"', "\\": "\\"}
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
    "PHI_Q_Q10": 2,
    "PHI_REM_Q10": 2,
    "WEYL2378_FWD": 2,
    "WEYL2378_REV": 2,
    "SIGN_L02": 3,
    "IN_WINDOW": 3,
    "MUL_GROUND": 3,
    "MUL_Q10_ADD_GROUND": 3,
    "XOR_BIT_GROUND": 3,
    "CHEB_STEP_Q20": 3,
    "CSTEM_BIT": 4,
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
        if fn == "PHI_Q_Q10":
            return av[1] + ((av[0] - av[1]) // 1024)
        if fn == "PHI_REM_Q10":
            return av[1] + ((av[0] - av[1]) % 1024)
        if fn == "MUL_GROUND":
            prod_g = (av[0] - av[2]) * (av[1] - av[2])
            if abs(prod_g) > MAX_SAFE_INT53:
                raise ValueError("MUL_GROUND exceeded 53-bit ceiling")
            return av[2] + prod_g
        if fn == "MUL_Q10_ADD_GROUND":
            prod_q10 = ((av[0] - av[2]) * 1024) + (av[1] - av[2])
            if abs(prod_q10) > MAX_SAFE_INT53:
                raise ValueError("MUL_Q10_ADD_GROUND exceeded 53-bit ceiling")
            return av[2] + prod_q10
        if fn == "WEYL2378_FWD":
            return av[1] + (((985 * (av[0] - av[1])) + 408) % 2378)
        if fn == "WEYL2378_REV":
            return av[1] + (((985 * (av[0] - av[1])) + 2) % 2378)
        if fn == "CSTEM_BIT":
            s1 = (av[0] - av[3]) & 1
            s2 = (av[1] - av[3]) & 1
            r2 = (av[2] - av[3]) & 1
            return ((s1 & s2) | ((s1 ^ s2) & r2)) & 1
        if fn == "XOR_BIT_GROUND":
            return av[2] + ((av[0] - av[2]) ^ (av[1] & 1))
        if fn == "CHEB_STEP_Q20":
            du1 = av[0] - av[2]
            dc = av[1] - av[2]
            prod_c = 2 * dc * du1
            if abs(prod_c) > MAX_SAFE_INT53:
                raise ValueError("CHEB_STEP_Q20 exceeded 53-bit ceiling")
            q_c = int(prod_c / 1048576) if prod_c >= 0 else -((-prod_c) // 1048576)
            return av[2] + q_c
        if fn == "SHEAR_Q24":
            dy = av[0] - av[2]
            dk = av[1] - av[3]
            prod = dy * dk
            if abs(prod) > MAX_SAFE_INT53:
                raise ValueError("SHEAR_Q24 exceeded 53-bit product ceiling")
            return prod // 16777216
    raise AssertionError(f"Unknown orbit AST node {node}")


def orbit_expr_interval(
    node: Dict[str, Any],
    rail_r: int,
    let_intervals: Dict[str, Tuple[int, int]] | None = None,
) -> Tuple[int, int]:
    """Computes an exact conservative integer interval [lo, hi] for an orbit expression over wires in [0, 2*R]."""
    WIDE = (-(1 << 62), (1 << 62))
    if rail_r <= 0:
        return WIDE
    k = node["kind"]
    if k == "lit":
        v = int(node["val"])
        return (v, v)
    if k == "var":
        nm = str(node["name"])
        if nm in ("R", "R_in", "R_out"):
            return (rail_r, rail_r)
        if let_intervals and nm in let_intervals:
            return let_intervals[nm]
        return (0, 2 * rail_r)
    if k == "bin":
        op = node["op"]
        l0, l1 = orbit_expr_interval(node["lhs"], rail_r, let_intervals)
        r0, r1 = orbit_expr_interval(node["rhs"], rail_r, let_intervals)
        if min(l0, r0) <= -(1 << 61) or max(l1, r1) >= (1 << 61):
            return WIDE
        if op == "+":
            return (l0 + r0, l1 + r1)
        if op == "-":
            return (l0 - r1, l1 - r0)
        if op == "*":
            prods = (l0 * r0, l0 * r1, l1 * r0, l1 * r1)
            return (min(prods), max(prods))
        return (0, 1)
    if k == "call":
        fn = node["fn"]
        ivs = [orbit_expr_interval(arg, rail_r, let_intervals) for arg in node["args"]]
        if any(lo <= -(1 << 61) or hi >= (1 << 61) for lo, hi in ivs):
            return WIDE
        if fn == "SHL1":
            return (2 * ivs[0][0], 2 * ivs[0][1])
        if fn == "SHL2":
            return (4 * ivs[0][0], 4 * ivs[0][1])
        if fn == "SHR1_EXACT":
            return (ivs[0][0] >> 1, ivs[0][1] >> 1)
        if fn == "SHR1_GROUND":
            return ((ivs[0][0] + ivs[1][0]) >> 1, (ivs[0][1] + ivs[1][1]) >> 1)
        if fn == "SHL1_GROUND":
            return (2 * ivs[0][0] - ivs[1][1], 2 * ivs[0][1] - ivs[1][0])
        if fn == "INV_GROUND":
            return (2 * ivs[1][0] - ivs[0][1], 2 * ivs[1][1] - ivs[0][0])
        if fn == "MUL_SIGN":
            m = max(abs(ivs[1][0]), abs(ivs[1][1]))
            return (-m, m)
        if fn == "MUL_GROUND":
            a0, a1 = ivs[0][0] - ivs[2][1], ivs[0][1] - ivs[2][0]
            b0, b1 = ivs[1][0] - ivs[2][1], ivs[1][1] - ivs[2][0]
            prods = (a0 * b0, a0 * b1, a1 * b0, a1 * b1)
            return (ivs[2][0] + min(prods), ivs[2][1] + max(prods))
        if fn in ("PARITY_DELTA", "OP_D0_L02", "CSTEM_BIT", "EVEN_DELTA", "ODD_DELTA", "IN_RAIL", "IN_WINDOW"):
            return (0, 1)
        if fn in ("OP_S_L02", "SIGN_L02"):
            return (-1, 1)
    return WIDE


def emit_orbit_expr_js(
    node: Dict[str, Any],
    shr31_safe: bool,
    rail_max_sym: str,
    rail_r: int = 0,
    let_intervals: Dict[str, Tuple[int, int]] | None = None,
) -> str:
    k = node["kind"]
    if k == "lit":
        v = int(node["val"])
        return str(v) if v >= 0 else f"({v})"
    if k == "var":
        return str(node["name"])
    if k == "bin":
        op = node["op"]
        js_op = "===" if op == "==" else ("!==" if op == "!=" else op)
        lhs = emit_orbit_expr_js(node["lhs"], shr31_safe, rail_max_sym, rail_r, let_intervals)
        rhs = emit_orbit_expr_js(node["rhs"], shr31_safe, rail_max_sym, rail_r, let_intervals)
        return f"({lhs} {js_op} {rhs})"
    if k == "call":
        fn = node["fn"]
        a = [emit_orbit_expr_js(arg, shr31_safe, rail_max_sym, rail_r, let_intervals) for arg in node["args"]]
        if fn == "SHL1":
            return f"({a[0]} * 2)"
        if fn == "SHL2":
            return f"({a[0]} * 4)"
        if fn == "SHR1_EXACT":
            if shr31_safe and rail_r > 0 and (6 * rail_r) <= 2147483647:
                iv_x = orbit_expr_interval(node["args"][0], rail_r, let_intervals)
                if -2147483648 <= iv_x[0] and iv_x[1] <= 2147483647:
                    return f"cleanZero(({a[0]}) >> 1)"
            return f"floorShr1({a[0]})"
        if fn == "IN_RAIL":
            return f"(({a[0]} >= 0) && ({a[0]} <= {rail_max_sym}))"
        if fn == "SHL1_GROUND":
            return f"(({a[0]} * 2) - {a[1]})"
        if fn == "SHR1_GROUND":
            if shr31_safe and rail_r > 0 and (3 * rail_r) <= 2147483647:
                iv_w = orbit_expr_interval(node["args"][0], rail_r, let_intervals)
                iv_r = orbit_expr_interval(node["args"][1], rail_r, let_intervals)
                if (iv_w[0] + iv_r[0]) >= 0 and (iv_w[1] + iv_r[1]) <= 2147483647:
                    return f"((({a[0]}) + ({a[1]})) >>> 1)"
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
        if fn == "PHI_Q_Q10":
            return f"({a[1]} + floorDivPow2V3({a[0]} - {a[1]}, 1024))"
        if fn == "PHI_REM_Q10":
            return f"({a[1]} + euclidModV3({a[0]} - {a[1]}, 1024))"
        if fn == "MUL_GROUND":
            return f"({a[2]} + cleanZero(({a[0]} - {a[2]}) * ({a[1]} - {a[2]})))"
        if fn == "MUL_Q10_ADD_GROUND":
            return f"({a[2]} + ((({a[0]} - {a[2]}) * 1024) + ({a[1]} - {a[2]})))"
        if fn == "WEYL2378_FWD":
            return f"({a[1]} + (((985 * ({a[0]} - {a[1]})) + 408) % 2378))"
        if fn == "WEYL2378_REV":
            return f"({a[1]} + (((985 * ({a[0]} - {a[1]})) + 2) % 2378))"
        if fn == "CSTEM_BIT":
            return f"((((({a[0]} - {a[3]}) & 1) & (({a[1]} - {a[3]}) & 1)) | (((({a[0]} - {a[3]}) & 1) ^ (({a[1]} - {a[3]}) & 1)) & (({a[2]} - {a[3]}) & 1))) & 1)"
        if fn == "XOR_BIT_GROUND":
            return f"({a[2]} + (({a[0]} - {a[2]}) ^ ({a[1]} & 1)))"
        if fn == "CHEB_STEP_Q20":
            return f"({a[2]} + cleanZero(Math.trunc((2 * ({a[1]} - {a[2]}) * ({a[0]} - {a[2]})) / 1048576)))"
        if fn == "SHEAR_Q24":
            return f"floorDivPow2V3((({a[0]} - {a[2]}) * ({a[1]} - {a[3]})), 16777216)"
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
        if self.cur().kind != "STR" and self.cur().val == val:
            self.pos += 1
            return True
        return False

    def is_sym(self, *vals: str) -> bool:
        return self.cur().kind in ("PUNCT", "OP") and self.cur().val in vals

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

        def parse_guard_clause(seed_vars: frozenset[str]) -> Tuple[List[Tuple[str, Dict[str, Any]]], Dict[str, Any]]:
            g_lets: List[Tuple[str, Dict[str, Any]]] = []
            active_g = set(seed_vars)
            while self.cur().val == "LET":
                self.pos += 1
                gname = self.eat("IDENT").val
                if gname in active_g:
                    raise self.err(f"duplicate LET wire '{gname}' in orbit guard")
                self.eat("PUNCT", "=")
                gexpr = OrbitExprParser(self, frozenset(active_g)).parse_expr()
                g_lets.append((gname, gexpr))
                active_g.add(gname)
                self.match_val(";")
            g_cond = OrbitExprParser(self, frozenset(active_g)).parse_expr()
            return (g_lets, g_cond)

        guard_lets_fwd: List[Tuple[str, Dict[str, Any]]] = []
        guard_fwd: Optional[Dict[str, Any]] = None
        if self.cur().val == "GUARD_FWD":
            self.pos += 1
            guard_lets_fwd, guard_fwd = parse_guard_clause(frozenset(const_syms | set(in_names)))
            self.eat("IDENT", "ELSE")
            self.eat("IDENT", "BREAKER")
            self.eat("IDENT", "FUSE")

        self.eat("IDENT", "OP_FWD")
        lets_fwd, ops_fwd = self.parse_orbit_assign_list(frozenset(const_syms | set(in_names)), out_names)

        guard_lets_rev: List[Tuple[str, Dict[str, Any]]] = []
        guard_rev: Optional[Dict[str, Any]] = None
        if self.cur().val == "GUARD_REV":
            self.pos += 1
            guard_lets_rev, guard_rev = parse_guard_clause(frozenset(const_syms | set(out_names)))
            self.eat("IDENT", "ELSE")
            self.eat("IDENT", "BREAKER")
            self.eat("IDENT", "FUSE")

        self.eat("IDENT", "OP_REV")
        lets_rev, ops_rev = self.parse_orbit_assign_list(frozenset(const_syms | set(out_names)), in_names)

        self.eat("IDENT", "END")
        self.eat("EOF")
        return {
            "schema": "DQF-ORBIT-AST-V3",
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
            "guardLetsFwd": guard_lets_fwd,
            "guardFwd": guard_fwd,
            "letsFwd": lets_fwd,
            "opsFwd": ops_fwd,
            "guardLetsRev": guard_lets_rev,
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
            if t.val == "null":
                return None
            return t.val
        if self.is_sym("["):
            self.pos += 1
            arr: List[Any] = []
            while not self.is_sym("]"):
                arr.append(self.parse_value())
                self.match_val(",")
            self.eat("PUNCT", "]")
            return arr
        if self.is_sym("{"):
            return self.parse_kv_map()
        raise self.err("expected literal value (int, str, hex8, ident, list, or map)")

    def parse_kv_map(self) -> Dict[str, Any]:
        self.eat("PUNCT", "{")
        out: Dict[str, Any] = {}
        while not self.is_sym("}"):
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
        while not self.is_sym(")"):
            k_tok = self.eat("IDENT")
            self.eat("PUNCT", ":")
            attrs[k_tok.val] = self.parse_value()
            self.match_val(",")
        self.eat("PUNCT", ")")
        return attrs

    def parse_signed_int(self) -> int:
        if self.cur().val in ("-", "+"):
            sgn = -1 if self.cur().val == "-" else 1
            self.pos += 1
            return sgn * int(self.eat("INT").val)
        return int(self.eat("INT").val)

    def parse_type_spec(self) -> Dict[str, Any]:
        base_tok = self.eat("IDENT")
        if base_tok.val == "int":
            self.eat("PUNCT", "[")
            lo = self.parse_signed_int()
            self.eat("OP", "..")
            hi = self.parse_signed_int()
            self.eat("PUNCT", "]")
            return {"kind": "int", "min": lo, "max": hi}
        if base_tok.val == "intVec":
            self.eat("PUNCT", "[")
            min_len = self.parse_signed_int()
            self.eat("OP", "..")
            max_len = self.parse_signed_int()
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
                vals.append(self.parse_signed_int())
                self.match_val(",")
            self.eat("PUNCT", "]")
            if not vals:
                raise self.err("intEnum[...] requires at least 1 integer value", base_tok)
            return {"kind": "int", "min": min(vals), "max": max(vals), "values": vals}
        if base_tok.val in ("str", "bool", "unity4", "i16Table", "i32Table", "u8Table", "strList", "intList", "frame", "table"):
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
        ui_spec_custom: Optional[Dict[str, Any]] = None
        init_stmts: List[Dict[str, Any]] = []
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
            if t.kind == "IDENT" and t.val == "uiSpec":
                self.pos += 1
                ui_spec_custom = self.parse_kv_map()
                continue
            if t.kind == "IDENT" and t.val == "init":
                self.pos += 1
                init_stmts.extend(V3StmtParser(self, in_breaker=False, allow_try=False).parse_block())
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
            "uiSpecCustom": ui_spec_custom,
            "initStmts": init_stmts,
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

    def parse_gradient(self, allow_try_override: bool = False) -> Dict[str, Any]:
        ln = self.eat("PUNCT", ">").line
        self.eat("IDENT", "gradient")
        name = self.eat("IDENT").val
        attrs = self.parse_paren_attrs()
        self.eat("PUNCT", "{")
        steps: List[Dict[str, Any]] = []
        role_s = str(attrs.get("role", ""))
        can_try = allow_try_override or role_s in ("ecc_healer", "host_guard")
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
                if self.cur().val == "{":
                    stmts = V3StmtParser(
                        self,
                        in_breaker=False,
                        allow_try=can_try,
                    ).parse_block()
                    steps.append({"line": st_tok.line, "opSym": sym, "opKw": kw, "stmts": stmts})
                elif self.cur().kind == "RAW_BLOCK" and ALLOW_LEGACY_RAW_BLOCKS:
                    body_tok = self.eat("RAW_BLOCK")
                    steps.append({"line": st_tok.line, "opSym": sym, "opKw": kw, "code": body_tok.val})
                else:
                    raise self.err("expected v3 `{ ... }` statement block after kinematic verb/noun step")
                continue
            raise self.err("expected kinematic verb/noun step (= MESH, + TORQUE, % LEVER, ? DAMPER, - DIVERGE, $ becklin, or | interface) followed by { ... }")
        self.eat("PUNCT", "}")
        return {"line": ln, "name": name, "attrs": attrs, "steps": steps}

    def parse_breaker(self) -> Dict[str, Any]:
        ln = self.eat("PUNCT", "!").line
        self.eat("IDENT", "breaker")
        name = self.eat("IDENT").val
        self.eat("PUNCT", "{")
        proofs: Dict[str, Any] = {}
        runtime_blocks: List[str] = []
        runtime_stmt_blocks: List[List[Dict[str, Any]]] = []
        while self.cur().val != "}":
            k_tok = self.eat("IDENT")
            if k_tok.val == "runtime_checks":
                if self.cur().val == "{":
                    runtime_stmt_blocks.append(V3StmtParser(self, in_breaker=True).parse_block())
                elif self.cur().kind == "RAW_BLOCK" and ALLOW_LEGACY_RAW_BLOCKS:
                    raw_b = self.eat("RAW_BLOCK")
                    runtime_blocks.append(raw_b.val)
                else:
                    raise self.err("expected v3 `{ ... }` statement block after runtime_checks")
                continue
            self.eat("PUNCT", ":")
            proofs[k_tok.val] = self.parse_value()
            self.match_val(",")
            self.match_val(";")
        self.eat("PUNCT", "}")
        return {
            "line": ln,
            "name": name,
            "proofs": proofs,
            "runtimeBlocks": runtime_blocks,
            "runtimeStmtBlocks": runtime_stmt_blocks,
        }

    def parse_extern_host(self) -> Dict[str, Any]:
        eh_tok = self.eat("IDENT", "EXTERN_HOST")
        name = self.eat("IDENT").val
        if "." in name or not re.match(r"^[A-Za-z_][A-Za-z0-9_]*$", name):
            raise self.err(f"EXTERN_HOST function name '{name}' must be a simple identifier", eh_tok)
        p_attrs: Dict[str, Any] = {}
        if self.is_sym("("):
            if self.peek(1).val == ")":
                self.eat("PUNCT", "(")
                self.eat("PUNCT", ")")
            else:
                p_attrs = self.parse_paren_attrs()
        raw_params = p_attrs.get("params")
        params_list: List[str] = []
        if isinstance(raw_params, list):
            for rp in raw_params:
                ps = str(rp)
                if not re.match(r"^[A-Za-z_][A-Za-z0-9_]*$", ps):
                    raise self.err(f"EXTERN_HOST '{name}' parameter '{ps}' must be a valid identifier", eh_tok)
                params_list.append(ps)
        elif "inParam" in p_attrs:
            ps = str(p_attrs["inParam"])
            if not re.match(r"^[A-Za-z_][A-Za-z0-9_]*$", ps):
                raise self.err(f"EXTERN_HOST '{name}' inParam '{ps}' must be a valid identifier", eh_tok)
            params_list.append(ps)
        self.eat("IDENT", "ALLOW")
        allow_val = self.parse_value()
        if not isinstance(allow_val, list) or any(not isinstance(x, str) or not x.strip() for x in allow_val):
            raise self.err(f"EXTERN_HOST '{name}' ALLOW requires a list of capability identifier strings", eh_tok)
        body_tok = self.eat("EXTERN_LEAF_JS")
        self.match_val(";")
        return {
            "line": eh_tok.line,
            "name": name,
            "params": params_list,
            "allow": [str(x).strip() for x in allow_val],
            "code": body_tok.val,
            "attrs": p_attrs,
        }

    def parse_edge(self) -> Dict[str, Any]:
        self.eat("IDENT", "EDGE")
        edge_id = self.eat("IDENT").val
        attrs = self.parse_paren_attrs()
        self.eat("PUNCT", "{")
        doc_obj: Dict[str, Any] = {}
        provides_bricks: List[str] = []
        capabilities: List[str] = []
        extern_hosts: List[Dict[str, Any]] = []
        inclines: List[Dict[str, Any]] = []
        spectra: List[Dict[str, Any]] = []
        gradients: List[Dict[str, Any]] = []
        init_stmts: List[Dict[str, Any]] = []
        cartridges: List[Dict[str, Any]] = []
        breakers: List[Dict[str, Any]] = []
        while self.cur().val != "}":
            t = self.cur()
            if t.kind == "IDENT" and t.val == "doc":
                self.pos += 1
                doc_obj = self.parse_kv_map()
                continue
            if t.kind == "IDENT" and t.val == "PROVIDES_BRICKS":
                self.pos += 1
                val_b = self.parse_value()
                if not isinstance(val_b, list) or any(not isinstance(x, str) for x in val_b):
                    raise self.err("PROVIDES_BRICKS expects a list of brick ID strings")
                provides_bricks = [str(x) for x in val_b]
                self.match_val(";")
                continue
            if t.kind == "IDENT" and t.val == "CAPABILITIES":
                self.pos += 1
                val_c = self.parse_value()
                if not isinstance(val_c, list) or any(not isinstance(x, str) for x in val_c):
                    raise self.err("CAPABILITIES expects a list of capability strings")
                capabilities = [str(x) for x in val_c]
                self.match_val(";")
                continue
            if t.kind == "IDENT" and t.val == "EXTERN_HOST":
                extern_hosts.append(self.parse_extern_host())
                continue
            if t.kind == "IDENT" and t.val == "init":
                self.pos += 1
                init_stmts.extend(V3StmtParser(self, in_breaker=False, allow_try=True).parse_block())
                continue
            if t.val == "^":
                inclines.append(self.parse_incline())
                continue
            if t.val == "~":
                spectra.append(self.parse_spectrum())
                continue
            if t.val == ">":
                gradients.append(self.parse_gradient(allow_try_override=True))
                continue
            if t.val in ("CARTRIDGE", "_"):
                cartridges.append(self.parse_cartridge())
                continue
            if t.val == "!":
                breakers.append(self.parse_breaker())
                continue
            raise self.err("expected EDGE declaration (doc, PROVIDES_BRICKS, CAPABILITIES, EXTERN_HOST, ^ incline, ~ spectrum, > gradient, init, CARTRIDGE, or ! breaker)")
        self.eat("PUNCT", "}")
        self.eat("EOF")
        is_compiled = bool(cartridges or extern_hosts or inclines or gradients or init_stmts or ("out" in attrs and "sha256" not in attrs))
        return {
            "schema": "DQF-EDGE-AST-V3",
            "tier": "edge",
            "mode": "compiled" if is_compiled else "pointer",
            "sourceFile": self.filepath,
            "edgeId": edge_id,
            "attrs": attrs,
            "doc": doc_obj,
            "providesBricks": provides_bricks,
            "capabilities": capabilities,
            "externHosts": extern_hosts,
            "inclines": inclines,
            "spectra": spectra,
            "gradients": gradients,
            "initStmts": init_stmts,
            "cartridges": cartridges,
            "breakers": breakers,
        }

    def parse_kernel(self) -> Dict[str, Any]:
        self.eat("IDENT", "KERNEL")
        kernel_id = self.eat("IDENT").val
        attrs = self.parse_paren_attrs()
        self.eat("PUNCT", "{")
        doc_obj: Dict[str, Any] = {}
        capabilities: List[str] = []
        extern_hosts: List[Dict[str, Any]] = []
        inclines: List[Dict[str, Any]] = []
        spectra: List[Dict[str, Any]] = []
        init_stmts: List[Dict[str, Any]] = []
        post_init_stmts: List[Dict[str, Any]] = []
        gradients: List[Dict[str, Any]] = []
        breakers: List[Dict[str, Any]] = []
        while self.cur().val != "}":
            t = self.cur()
            if t.kind == "IDENT" and t.val == "doc":
                self.pos += 1
                doc_obj = self.parse_kv_map()
                continue
            if t.kind == "IDENT" and t.val == "CAPABILITIES":
                self.pos += 1
                val_c = self.parse_value()
                if not isinstance(val_c, list) or any(not isinstance(x, str) for x in val_c):
                    raise self.err("CAPABILITIES expects a list of capability strings")
                capabilities = [str(x) for x in val_c]
                self.match_val(";")
                continue
            if t.kind == "IDENT" and t.val == "EXTERN_HOST":
                extern_hosts.append(self.parse_extern_host())
                continue
            if t.kind == "IDENT" and t.val == "init":
                self.pos += 1
                init_stmts.extend(V3StmtParser(self, in_breaker=False, allow_try=True).parse_block())
                continue
            if t.kind == "IDENT" and t.val == "post_init":
                self.pos += 1
                post_init_stmts.extend(V3StmtParser(self, in_breaker=False, allow_try=True).parse_block())
                continue
            if t.val == "^":
                inclines.append(self.parse_incline())
                continue
            if t.val == "~":
                spectra.append(self.parse_spectrum())
                continue
            if t.val == ">":
                gradients.append(self.parse_gradient(allow_try_override=True))
                continue
            if t.val == "!":
                breakers.append(self.parse_breaker())
                continue
            raise self.err("expected KERNEL declaration (doc, CAPABILITIES, EXTERN_HOST, ^ incline, ~ spectrum, init, post_init, > gradient, or ! breaker)")
        self.eat("PUNCT", "}")
        self.eat("EOF")
        return {
            "schema": "DQF-KERNEL-AST-V3",
            "tier": "kernel",
            "sourceFile": self.filepath,
            "kernelId": kernel_id,
            "attrs": attrs,
            "doc": doc_obj,
            "capabilities": capabilities,
            "externHosts": extern_hosts,
            "inclines": inclines,
            "spectra": spectra,
            "initStmts": init_stmts,
            "postInitStmts": post_init_stmts,
            "gradients": gradients,
            "breakers": breakers,
        }

    def parse_pack(self) -> Dict[str, Any]:
        self.eat("IDENT", "PACK")
        pack_id = self.eat("IDENT").val
        attrs = self.parse_paren_attrs()
        self.eat("PUNCT", "{")
        doc_obj: Dict[str, Any] = {}
        payload_val: Any = None
        has_payload = False
        while self.cur().val != "}":
            t = self.cur()
            if t.kind == "IDENT" and t.val == "doc":
                self.pos += 1
                doc_obj = self.parse_kv_map()
                continue
            if t.kind == "IDENT" and t.val == "PAYLOAD":
                self.pos += 1
                payload_val = self.parse_value()
                has_payload = True
                self.match_val(";")
                continue
            raise self.err("expected PACK declaration (doc or PAYLOAD)")
        self.eat("PUNCT", "}")
        self.eat("EOF")
        if not has_payload:
            raise self.err(f"PACK '{pack_id}' must declare a PAYLOAD block")
        return {
            "schema": "DQF-PACK-AST-V3",
            "tier": "pack",
            "sourceFile": self.filepath,
            "packId": pack_id,
            "attrs": attrs,
            "doc": doc_obj,
            "payload": payload_val,
        }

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

    def parse_system(self) -> Dict[str, Any]:
        self.eat("IDENT", "SYSTEM")
        sys_id = self.eat("IDENT").val
        attrs = self.parse_paren_attrs() if self.cur().val == "(" else {}
        self.eat("PUNCT", "{")
        doc_obj: Dict[str, Any] = {}
        bus_budgets: List[Dict[str, Any]] = []
        series_chains: List[Dict[str, Any]] = []
        parallel_groups: List[Dict[str, Any]] = []
        duplex_proofs: List[Dict[str, Any]] = []

        while self.cur().val != "}":
            t = self.cur()
            if t.kind == "IDENT" and t.val == "doc":
                self.pos += 1
                doc_obj = self.parse_kv_map()
                continue
            if t.kind == "IDENT" and t.val == "BUS_BUDGET":
                self.pos += 1
                b_id = self.eat("IDENT").val
                b_attrs = self.parse_paren_attrs() if self.cur().val == "(" else {}
                b_spec = self.parse_kv_map()
                self.match_val(";")
                bus_budgets.append({"id": b_id, "attrs": b_attrs, "spec": b_spec, "line": t.line})
                continue
            if t.kind == "IDENT" and t.val == "SERIES_CHAIN":
                self.pos += 1
                c_id = self.eat("IDENT").val
                c_attrs = self.parse_paren_attrs() if self.cur().val == "(" else {}
                c_stages = self.parse_value()
                if not isinstance(c_stages, list):
                    raise self.err("SERIES_CHAIN expects a stage list [...]", t)
                self.match_val(";")
                series_chains.append({"id": c_id, "attrs": c_attrs, "stages": c_stages, "line": t.line})
                continue
            if t.kind == "IDENT" and t.val == "PARALLEL_RECOMBINE":
                self.pos += 1
                p_id = self.eat("IDENT").val
                p_attrs = self.parse_paren_attrs() if self.cur().val == "(" else {}
                p_branches = self.parse_value()
                if not isinstance(p_branches, list):
                    raise self.err("PARALLEL_RECOMBINE expects a branch list [...]", t)
                self.match_val(";")
                parallel_groups.append({"id": p_id, "attrs": p_attrs, "branches": p_branches, "line": t.line})
                continue
            if t.kind == "IDENT" and t.val == "DUPLEX_ORBIT_PROOF":
                self.pos += 1
                d_id = self.eat("IDENT").val
                d_spec = self.parse_kv_map()
                self.match_val(";")
                duplex_proofs.append({"id": d_id, "spec": d_spec, "line": t.line})
                continue
            raise self.err(
                "expected SYSTEM declaration (doc, BUS_BUDGET, SERIES_CHAIN, PARALLEL_RECOMBINE, or DUPLEX_ORBIT_PROOF)"
            )

        self.eat("PUNCT", "}")
        self.eat("EOF")
        return {
            "schema": "DQF-SYSTEM-AST-V3",
            "tier": "system",
            "sourceFile": self.filepath,
            "systemId": sys_id,
            "attrs": attrs,
            "doc": doc_obj,
            "busBudgets": bus_budgets,
            "seriesChains": series_chains,
            "parallelGroups": parallel_groups,
            "duplexProofs": duplex_proofs,
        }


V3_FORBIDDEN_ROOT_IDENTS = frozenset(
    {
        "DQF",
        "function",
        "eval",
        "Function",
        "window",
        "document",
        "globalThis",
        "self",
        "localStorage",
        "sessionStorage",
        "navigator",
        "fetch",
        "XMLHttpRequest",
        "AudioContext",
        "webkitAudioContext",
        "BigInt",
        "BigUint64Array",
        "BigInt64Array",
        "Float32Array",
        "Float64Array",
        "parseFloat",
        "Math",
    }
)

V3_FORBIDDEN_PROP_NAMES = frozenset(
    {
        "toFixed",
        "toPrecision",
        "toExponential",
        "innerHTML",
        "outerHTML",
    }
)

V3_ALLOWED_INSTANCEOF = frozenset(
    {
        "RangeError",
        "TypeError",
        "Error",
        "Uint8Array",
        "Uint16Array",
        "Uint32Array",
        "Int8Array",
        "Int16Array",
        "Int32Array",
        "ArrayBuffer",
        "DataView",
        "ZInt",
    }
)

V3_INTRINSICS_ARITY: Dict[str, int] = {
    "NEG_ZERO_PROBE": 0,
    "EMPTY_MAP": 0,
    "SELF_CTX": 0,
    "IS_VERIFY_PASS": 0,
    "CHECK_CANCEL": 0,
    "CLEAN_ZERO": 1,
    "FLOOR_SHR1": 1,
    "ABS_INT": 1,
    "TRUNC_INT": 1,
    "TO_U32": 1,
    "TO_I32": 1,
    "IS_INT": 1,
    "IS_SAFE_INT": 1,
    "IS_NEG_ZERO": 1,
    "IS_FINITE_NUM": 1,
    "IS_NAN": 1,
    "IS_ARRAY": 1,
    "COPY_INT_VEC": 1,
    "TYPEOF": 1,
    "BOOL_VAL": 1,
    "NUM_VAL": 1,
    "STR_VAL": 1,
    "PARSE_INT10": 1,
    "PARSE_INT16": 1,
    "ENCODE_URI": 1,
    "DECODE_URI": 1,
    "CLZ32": 1,
    "CHAR_FROM_CODE": 1,
    "UTF8_ENCODE": 1,
    "UTF8_DECODE": 1,
    "UTF8_DECODE_STRICT": 1,
    "JSON_ENCODE": 1,
    "JSON_DECODE": 1,
    "GET_DATA": 1,
    "NEW_I8": 1,
    "NEW_I32": 1,
    "NEW_I16": 1,
    "NEW_U8": 1,
    "NEW_U16": 1,
    "NEW_U32": 1,
    "NEW_ARRAY_BUF": 1,
    "NEW_DATA_VIEW": 1,
    "FROM_I8": 1,
    "FROM_I16": 1,
    "FROM_I32": 1,
    "FROM_U8": 1,
    "NEW_ARRAY": 1,
    "MAP_KEYS": 1,
    "INSPECT_CHAMBER": 1,
    "FLOOR_DIV_POW2": 2,
    "FLOOR_DIV": 2,
    "TRUNC_DIV": 2,
    "EUCLID_MOD": 2,
    "MIN_INT": 2,
    "MAX_INT": 2,
    "SHR_U32": 2,
    "SHL_I32": 2,
    "SAR_I32": 2,
    "IMUL32": 2,
    "INT_TO_STR": 2,
    "NEW_REGEX": 2,
    "NEW_INSTANCE": 2,
    "ASSERT_SAFE_INT": 2,
    "DEEP_EQ": 2,
    "HAS_KEY": 2,
    "DEL_KEY": 2,
    "MAKE_PIPE": 2,
    "DUPLEX_ORBIT": 2,
    "STEP_CHAMBER_FWD": 2,
    "STEP_CHAMBER_REV": 2,
    "STEP_BUS_FWD": 2,
    "STEP_BUS_REV": 2,
    "CHAMBER_BLOCK_FWD": 4,
    "CHAMBER_BLOCK_REV": 4,
    "CLAMP_INT": 3,
    "ASSERT_PORT": 3,
    "ASSERT_FRAME_CONTRACT": 3,
    "NEW_ZINT": 3,
    "VIEW_U8": 3,
    "VIEW_U32": 3,
    "VIEW_I32": 3,
    "APPLY_FN": 3,
}

V3_STMT_KEYWORDS = frozenset(
    {
        "LET",
        "SET",
        "CALL",
        "IF",
        "ELIF",
        "ELSE",
        "FOR",
        "WHILE_BOUNDED",
        "BREAK",
        "CONTINUE",
        "RETURN",
        "RAISE_RANGE",
        "RAISE_TYPE",
        "RAISE_ERR",
        "ASSERT",
        "TRY",
        "CATCH",
    }
)


class V3ExprParser:
    """Typed zero-float, zero-raw-shift, zero-closure expression parser for dqfc v3."""

    def __init__(self, parser: DqfParser, in_breaker: bool = False) -> None:
        self.p = parser
        self.in_breaker = in_breaker

    def parse_expr(self) -> Dict[str, Any]:
        return self.parse_ternary()

    def parse_ternary(self) -> Dict[str, Any]:
        cond = self.parse_or()
        if self.p.is_sym("?"):
            ln = self.p.cur().line
            self.p.pos += 1
            t_expr = self.parse_expr()
            self.p.eat("PUNCT", ":")
            f_expr = self.parse_expr()
            return {"kind": "ternary", "cond": cond, "then": t_expr, "else": f_expr, "line": ln}
        return cond

    def parse_or(self) -> Dict[str, Any]:
        node = self.parse_and()
        while self.p.is_sym("||"):
            ln = self.p.cur().line
            self.p.pos += 1
            rhs = self.parse_and()
            node = {"kind": "bin", "op": "||", "lhs": node, "rhs": rhs, "line": ln}
        return node

    def parse_and(self) -> Dict[str, Any]:
        node = self.parse_bitor()
        while self.p.is_sym("&&"):
            ln = self.p.cur().line
            self.p.pos += 1
            rhs = self.parse_bitor()
            node = {"kind": "bin", "op": "&&", "lhs": node, "rhs": rhs, "line": ln}
        return node

    def parse_bitor(self) -> Dict[str, Any]:
        node = self.parse_bitxor()
        while self.p.is_sym("|"):
            ln = self.p.cur().line
            self.p.pos += 1
            rhs = self.parse_bitxor()
            node = {"kind": "bin", "op": "|", "lhs": node, "rhs": rhs, "line": ln}
        return node

    def parse_bitxor(self) -> Dict[str, Any]:
        node = self.parse_bitand()
        while self.p.is_sym("^"):
            ln = self.p.cur().line
            self.p.pos += 1
            rhs = self.parse_bitand()
            node = {"kind": "bin", "op": "^", "lhs": node, "rhs": rhs, "line": ln}
        return node

    def parse_bitand(self) -> Dict[str, Any]:
        node = self.parse_eq()
        while self.p.is_sym("&"):
            ln = self.p.cur().line
            self.p.pos += 1
            rhs = self.parse_eq()
            node = {"kind": "bin", "op": "&", "lhs": node, "rhs": rhs, "line": ln}
        return node

    def parse_eq(self) -> Dict[str, Any]:
        node = self.parse_rel()
        while self.p.is_sym("==", "===", "!=", "!=="):
            tok = self.p.cur()
            self.p.pos += 1
            op_norm = "===" if tok.val in ("==", "===") else "!=="
            rhs = self.parse_rel()
            node = {"kind": "bin", "op": op_norm, "lhs": node, "rhs": rhs, "line": tok.line}
        return node

    def parse_rel(self) -> Dict[str, Any]:
        node = self.parse_add()
        while self.p.is_sym("<", "<=", ">", ">=") or (self.p.cur().kind == "IDENT" and self.p.cur().val == "INSTANCEOF"):
            tok = self.p.cur()
            self.p.pos += 1
            if tok.kind == "IDENT" and tok.val == "INSTANCEOF":
                ctor_tok = self.p.eat("IDENT")
                if ctor_tok.val not in V3_ALLOWED_INSTANCEOF:
                    raise self.p.err(
                        f"INSTANCEOF only admits {sorted(V3_ALLOWED_INSTANCEOF)}, got '{ctor_tok.val}'",
                        ctor_tok,
                    )
                node = {"kind": "instanceof", "lhs": node, "ctor": ctor_tok.val, "line": tok.line}
            else:
                rhs = self.parse_add()
                node = {"kind": "bin", "op": tok.val, "lhs": node, "rhs": rhs, "line": tok.line}
        return node

    def parse_add(self) -> Dict[str, Any]:
        node = self.parse_mul()
        while self.p.is_sym("+", "-"):
            tok = self.p.cur()
            self.p.pos += 1
            rhs = self.parse_mul()
            node = {"kind": "bin", "op": tok.val, "lhs": node, "rhs": rhs, "line": tok.line}
        return node

    def parse_mul(self) -> Dict[str, Any]:
        node = self.parse_unary()
        while self.p.is_sym("*", "%", "/"):
            tok = self.p.cur()
            if tok.val == "/":
                raise self.p.err(
                    "raw '/' float division is forbidden in dqfc v3; use TRUNC_DIV(a, b), FLOOR_DIV(a, b), FLOOR_SHR1(x), or FLOOR_DIV_POW2(x, p2)",
                    tok,
                )
            self.p.pos += 1
            rhs = self.parse_unary()
            node = {"kind": "bin", "op": tok.val, "lhs": node, "rhs": rhs, "line": tok.line}
        return node

    def parse_unary(self) -> Dict[str, Any]:
        tok = self.p.cur()
        if tok.kind in ("PUNCT", "OP") and tok.val in ("-", "+", "!", "~"):
            self.p.pos += 1
            arg = self.parse_unary()
            if tok.val == "-" and arg["kind"] == "lit" and isinstance(arg["val"], int) and not isinstance(arg["val"], bool):
                return {"kind": "lit", "val": -int(arg["val"]), "line": tok.line}
            if tok.val == "+" and arg["kind"] == "lit" and isinstance(arg["val"], int) and not isinstance(arg["val"], bool):
                return arg
            return {"kind": "unary", "op": tok.val, "arg": arg, "line": tok.line}
        return self.parse_postfix()

    def _chain_dotted_ident(self, base_node: Optional[Dict[str, Any]], raw_ident: str, tok: Token) -> Dict[str, Any]:
        parts = raw_ident.split(".")
        idx = 0
        if base_node is None:
            root_name = parts[0]
            if root_name in V3_FORBIDDEN_ROOT_IDENTS:
                raise self.p.err(
                    f"forbidden raw JS/host identifier '{root_name}' in dqfc v3 (use v3 intrinsics or bound / wedge ports)",
                    tok,
                )
            if root_name in V3_STMT_KEYWORDS:
                raise self.p.err(f"unexpected statement keyword '{root_name}' in expression", tok)
            cur_node: Dict[str, Any] = {"kind": "var", "name": root_name, "line": tok.line}
            idx = 1
        else:
            cur_node = base_node
        while idx < len(parts):
            prop = parts[idx]
            if not prop or prop in V3_FORBIDDEN_PROP_NAMES:
                raise self.p.err(f"forbidden property '{prop}' in dqfc v3", tok)
            cur_node = {"kind": "member", "obj": cur_node, "prop": prop, "line": tok.line}
            idx += 1
        return cur_node

    def parse_postfix(self) -> Dict[str, Any]:
        node = self.parse_primary()
        while True:
            t = self.p.cur()
            if self.p.is_sym("."):
                self.p.pos += 1
                prop_tok = self.p.eat("IDENT")
                node = self._chain_dotted_ident(node, prop_tok.val, prop_tok)
                continue
            if self.p.is_sym("["):
                self.p.pos += 1
                idx_expr = self.parse_expr()
                self.p.eat("PUNCT", "]")
                node = {"kind": "index", "obj": node, "index": idx_expr, "line": t.line}
                continue
            if self.p.is_sym("("):
                self.p.pos += 1
                args: List[Dict[str, Any]] = []
                if not self.p.is_sym(")"):
                    args.append(self.parse_expr())
                    while self.p.match_val(","):
                        if self.p.is_sym(")"):
                            break
                        args.append(self.parse_expr())
                self.p.eat("PUNCT", ")")
                node = {"kind": "call", "callee": node, "args": args, "line": t.line}
                continue
            break
        return node

    def parse_primary(self) -> Dict[str, Any]:
        t = self.p.cur()
        if t.kind == "INT":
            self.p.pos += 1
            val = int(t.val)
            if abs(val) > MAX_SAFE_INT53:
                raise self.p.err(f"integer literal {val} exceeds 53-bit ceiling {MAX_SAFE_INT53} (CLASS-10)", t)
            return {"kind": "lit", "val": val, "line": t.line}
        if t.kind == "STR":
            self.p.pos += 1
            return {"kind": "str", "val": t.val, "line": t.line}
        if self.p.is_sym("("):
            self.p.pos += 1
            inner = self.parse_expr()
            self.p.eat("PUNCT", ")")
            return inner
        if self.p.is_sym("["):
            self.p.pos += 1
            elems: List[Dict[str, Any]] = []
            while not self.p.is_sym("]"):
                elems.append(self.parse_expr())
                if not self.p.match_val(","):
                    break
            self.p.eat("PUNCT", "]")
            return {"kind": "array", "elems": elems, "line": t.line}
        if self.p.is_sym("{"):
            self.p.pos += 1
            entries: List[Tuple[str, Dict[str, Any]]] = []
            while not self.p.is_sym("}"):
                kt = self.p.cur()
                if kt.kind in ("IDENT", "STR", "INT"):
                    if kt.kind == "IDENT" and "." in kt.val:
                        raise self.p.err(f"object key '{kt.val}' cannot contain '.' unless quoted", kt)
                    self.p.pos += 1
                    key_s = str(kt.val)
                else:
                    raise self.p.err("expected object key (ident, str, or int)", kt)
                self.p.eat("PUNCT", ":")
                v_expr = self.parse_expr()
                entries.append((key_s, v_expr))
                if not self.p.match_val(","):
                    break
            self.p.eat("PUNCT", "}")
            return {"kind": "object", "entries": entries, "line": t.line}
        if t.kind == "IDENT":
            self.p.pos += 1
            if t.val == "true":
                return {"kind": "bool", "val": True, "line": t.line}
            if t.val == "false":
                return {"kind": "bool", "val": False, "line": t.line}
            if t.val == "null":
                return {"kind": "null", "line": t.line}
            if t.val == "undefined":
                return {"kind": "undefined", "line": t.line}
            if t.val == "NaN":
                if not self.in_breaker:
                    raise self.p.err("NaN literal is only permitted inside `! breaker` firewall checks", t)
                return {"kind": "nan_probe", "line": t.line}
            if t.val == "SORT_BY":
                self.p.eat("PUNCT", "(")
                arr_e = self.parse_expr()
                self.p.eat("PUNCT", ",")
                x_id = self.p.eat("IDENT").val
                self.p.eat("PUNCT", ",")
                y_id = self.p.eat("IDENT").val
                if "." in x_id or "." in y_id or x_id == y_id:
                    raise self.p.err("SORT_BY comparator parameters must be two distinct identifiers", t)
                self.p.eat("PUNCT", ",")
                cmp_e = self.parse_expr()
                self.p.eat("PUNCT", ")")
                return {"kind": "sort_by", "arr": arr_e, "x": x_id, "y": y_id, "cmp": cmp_e, "line": t.line}
            if t.val in V3_INTRINSICS_ARITY and self.p.is_sym("("):
                self.p.pos += 1
                fn_name = t.val
                exp_n = V3_INTRINSICS_ARITY[fn_name]
                if fn_name in (
                    "STEP_CHAMBER_FWD",
                    "STEP_CHAMBER_REV",
                    "STEP_BUS_FWD",
                    "STEP_BUS_REV",
                    "CHAMBER_BLOCK_FWD",
                    "CHAMBER_BLOCK_REV",
                    "INSPECT_CHAMBER",
                ):
                    ch_alias = self.p.eat("IDENT").val
                    ch_args: List[Dict[str, Any]] = [{"kind": "chamber_ref", "alias": ch_alias, "line": t.line}]
                    for _arg_i in range(exp_n - 1):
                        self.p.eat("PUNCT", ",")
                        ch_args.append(self.parse_expr())
                    self.p.eat("PUNCT", ")")
                    return {"kind": "intrinsic", "fn": fn_name, "args": ch_args, "line": t.line}
                if fn_name == "ASSERT_PORT":
                    f_expr = self.parse_expr()
                    self.p.eat("PUNCT", ",")
                    tag_expr = self.parse_expr()
                    self.p.eat("PUNCT", ",")
                    sch_id = self.p.eat("IDENT").val
                    self.p.eat("PUNCT", ")")
                    return {
                        "kind": "intrinsic",
                        "fn": "ASSERT_PORT",
                        "args": [f_expr, tag_expr, {"kind": "schema_ref", "name": sch_id, "line": t.line}],
                        "line": t.line,
                    }
                if fn_name == "NEG_ZERO_PROBE" and not self.in_breaker:
                    raise self.p.err("NEG_ZERO_PROBE() is only permitted inside `! breaker` firewall checks", t)
                i_args: List[Dict[str, Any]] = []
                if not self.p.is_sym(")"):
                    i_args.append(self.parse_expr())
                    while self.p.match_val(","):
                        if self.p.is_sym(")"):
                            break
                        i_args.append(self.parse_expr())
                self.p.eat("PUNCT", ")")
                if len(i_args) != exp_n:
                    raise self.p.err(f"v3 intrinsic '{fn_name}' requires {exp_n} arg(s), got {len(i_args)}", t)
                if fn_name in ("SHR_U32", "SHL_I32", "SAR_I32") and i_args[1]["kind"] == "lit":
                    sh_k = int(i_args[1]["val"])
                    if sh_k < 0 or sh_k > 31:
                        raise self.p.err(f"{fn_name} shift width {sh_k} outside [0..31] (CLASS-01)", t)
                return {"kind": "intrinsic", "fn": fn_name, "args": i_args, "line": t.line}
            return self._chain_dotted_ident(None, t.val, t)
        raise self.p.err("expected v3 expression", t)


class V3StmtParser:
    """Structured zero-raw-JS statement block parser for dqfc v3 gradients & breakers."""

    def __init__(self, parser: DqfParser, in_breaker: bool = False, allow_try: bool = False) -> None:
        self.p = parser
        self.in_breaker = in_breaker
        self.allow_try = allow_try
        self.ep = V3ExprParser(parser, in_breaker=in_breaker)

    def parse_block(self) -> List[Dict[str, Any]]:
        self.p.eat("PUNCT", "{")
        stmts: List[Dict[str, Any]] = []
        while not self.p.is_sym("}"):
            if self.p.is_sym(";"):
                self.p.pos += 1
                continue
            stmts.append(self.parse_stmt())
        self.p.eat("PUNCT", "}")
        return stmts

    def parse_cond_maybe_parens(self) -> Dict[str, Any]:
        return self.ep.parse_expr()

    def parse_stmt(self) -> Dict[str, Any]:
        t = self.p.eat("IDENT")
        kw = t.val
        ln = t.line

        if kw == "LET":
            vname = self.p.eat("IDENT").val
            if "." in vname or vname in V3_FORBIDDEN_ROOT_IDENTS or vname in V3_STMT_KEYWORDS:
                raise self.p.err(f"invalid LET variable name '{vname}'", t)
            bound_spec: Optional[Dict[str, Any]] = None
            if self.p.match_val(":"):
                bound_spec = self.p.parse_type_spec()
                if bound_spec["kind"] == "int":
                    lo, hi = int(bound_spec["min"]), int(bound_spec["max"])
                    if lo > hi or abs(lo) > MAX_SAFE_INT53 or abs(hi) > MAX_SAFE_INT53:
                        raise self.p.err(f"LET '{vname}' int[{lo}..{hi}] exceeds 53-bit ceiling", t)
            self.p.eat("PUNCT", "=")
            init_e = self.ep.parse_expr()
            if bound_spec and bound_spec["kind"] == "int" and init_e["kind"] == "lit":
                iv = int(init_e["val"])
                if iv < bound_spec["min"] or iv > bound_spec["max"]:
                    raise self.p.err(f"LET '{vname}'={iv} outside int[{bound_spec['min']}..{bound_spec['max']}]", t)
            self.p.match_val(";")
            return {"kind": "let", "name": vname, "bound": bound_spec, "expr": init_e, "line": ln}

        if kw == "SET":
            target = self.ep.parse_postfix()
            if target["kind"] not in ("var", "member", "index"):
                raise self.p.err("SET target must be a variable, object field, or array element", t)
            op_tok = self.p.cur()
            if op_tok.val not in ("=", "+=", "-="):
                raise self.p.err("expected '=', '+=' or '-=' in SET statement", op_tok)
            self.p.pos += 1
            rhs = self.ep.parse_expr()
            self.p.match_val(";")
            return {"kind": "set", "target": target, "op": op_tok.val, "expr": rhs, "line": ln}

        if kw == "CALL":
            c_expr = self.ep.parse_postfix()
            if c_expr["kind"] not in ("call", "intrinsic", "sort_by"):
                raise self.p.err("CALL statement requires a function/method/intrinsic invocation", t)
            self.p.match_val(";")
            return {"kind": "call_stmt", "expr": c_expr, "line": ln}

        if kw == "IF":
            branches: List[Tuple[Dict[str, Any], List[Dict[str, Any]]]] = []
            c0 = self.parse_cond_maybe_parens()
            b0 = self.parse_block()
            branches.append((c0, b0))
            else_body: Optional[List[Dict[str, Any]]] = None
            while self.p.cur().kind == "IDENT" and self.p.cur().val in ("ELIF", "ELSE"):
                if self.p.cur().val == "ELIF":
                    self.p.pos += 1
                    ck = self.parse_cond_maybe_parens()
                    bk = self.parse_block()
                    branches.append((ck, bk))
                else:
                    self.p.pos += 1
                    if self.p.cur().kind == "IDENT" and self.p.cur().val == "IF":
                        self.p.pos += 1
                        ck2 = self.parse_cond_maybe_parens()
                        bk2 = self.parse_block()
                        branches.append((ck2, bk2))
                    else:
                        else_body = self.parse_block()
                        break
            return {"kind": "if", "branches": branches, "elseBody": else_body, "line": ln}

        if kw == "FOR":
            ivar = self.p.eat("IDENT").val
            if "." in ivar:
                raise self.p.err(f"invalid FOR loop variable '{ivar}'", t)
            dir_tok = self.p.eat("IDENT")
            if dir_tok.val == "IN":
                start_e = self.ep.parse_expr()
                rng_tok = self.p.cur()
                if rng_tok.val not in ("..<", "..="):
                    raise self.p.err("FOR ... IN requires '..<' (exclusive) or '..=' (inclusive)", rng_tok)
                self.p.pos += 1
                end_e = self.ep.parse_expr()
                step_e: Optional[Dict[str, Any]] = None
                if self.p.cur().val == "STEP":
                    self.p.pos += 1
                    step_e = self.ep.parse_expr()
                    if step_e["kind"] == "lit" and int(step_e["val"]) <= 0:
                        raise self.p.err("FOR ... IN STEP must be > 0", rng_tok)
                body = self.parse_block()
                return {
                    "kind": "for",
                    "var": ivar,
                    "dir": "up_lt" if rng_tok.val == "..<" else "up_le",
                    "start": start_e,
                    "end": end_e,
                    "step": step_e,
                    "body": body,
                    "line": ln,
                }
            if dir_tok.val == "DOWN":
                start_e = self.ep.parse_expr()
                self.p.eat("OP", "..=")
                end_e = self.ep.parse_expr()
                step_e2: Optional[Dict[str, Any]] = None
                if self.p.cur().val == "STEP":
                    self.p.pos += 1
                    step_e2 = self.ep.parse_expr()
                    if step_e2["kind"] == "lit" and int(step_e2["val"]) <= 0:
                        raise self.p.err("FOR ... DOWN STEP must be > 0", dir_tok)
                body = self.parse_block()
                return {
                    "kind": "for",
                    "var": ivar,
                    "dir": "down_ge",
                    "start": start_e,
                    "end": end_e,
                    "step": step_e2,
                    "body": body,
                    "line": ln,
                }
            raise self.p.err("expected IN or DOWN after FOR <var>", dir_tok)

        if kw == "WHILE_BOUNDED":
            self.p.eat("PUNCT", "(")
            cond_e = self.ep.parse_expr()
            self.p.eat("PUNCT", ",")
            cap_e = self.ep.parse_expr()
            if cap_e["kind"] == "lit" and int(cap_e["val"]) < 1:
                raise self.p.err("WHILE_BOUNDED maxIters must be >= 1", t)
            self.p.eat("PUNCT", ")")
            body = self.parse_block()
            return {"kind": "while_bounded", "cond": cond_e, "cap": cap_e, "body": body, "line": ln}

        if kw == "BREAK":
            self.p.match_val(";")
            return {"kind": "break", "line": ln}

        if kw == "CONTINUE":
            self.p.match_val(";")
            return {"kind": "continue", "line": ln}

        if kw == "RETURN":
            if self.p.is_sym(";", "}"):
                self.p.match_val(";")
                return {"kind": "return", "expr": None, "line": ln}
            ret_e = self.ep.parse_expr()
            self.p.match_val(";")
            return {"kind": "return", "expr": ret_e, "line": ln}

        if kw in ("RAISE_RANGE", "RAISE_TYPE", "RAISE_ERR"):
            self.p.eat("PUNCT", "(")
            msg_e = self.ep.parse_expr()
            self.p.eat("PUNCT", ")")
            self.p.match_val(";")
            err_cls = {"RAISE_RANGE": "RangeError", "RAISE_TYPE": "TypeError", "RAISE_ERR": "Error"}[kw]
            return {"kind": "raise", "errClass": err_cls, "msg": msg_e, "line": ln}

        if kw == "ASSERT":
            if not self.in_breaker:
                raise self.p.err("ASSERT is only valid inside `! breaker` runtime_checks; use IF / RAISE_RANGE in gradients", t)
            cond_a = self.parse_cond_maybe_parens()
            self.p.match_val(";")
            return {"kind": "assert", "cond": cond_a, "line": ln}

        if kw == "TRY":
            if not (self.in_breaker or self.allow_try):
                raise self.p.err("TRY / CATCH is restricted to `! breaker` firewall proofs or `role: \"ecc_healer\"` wire healers", t)
            try_b = self.parse_block()
            self.p.eat("IDENT", "CATCH")
            self.p.eat("PUNCT", "(")
            err_v = self.p.eat("IDENT").val
            self.p.eat("PUNCT", ")")
            catch_b = self.parse_block()
            return {"kind": "try_catch", "tryBody": try_b, "errVar": err_v, "catchBody": catch_b, "line": ln}

        raise self.p.err(
            f"unknown v3 statement keyword '{kw}' (expected LET, SET, CALL, IF, FOR, WHILE_BOUNDED, BREAK, CONTINUE, RETURN, RAISE_RANGE/TYPE/ERR, ASSERT, TRY)",
            t,
        )


SELF_CTX_RECEIVER_METHODS: frozenset[str] = frozenset({
    "formatInProfile",
    "composeVxTake",
    "formatBareProse",
    "formatInSkin",
})


def validate_v3_expr_against_cartridge(
    node: Dict[str, Any],
    src_file: str,
    brick_id: str,
    chamber_arities: Dict[str, Tuple[int, int]],
    spectra_names: frozenset[str],
    allow_receiver_method_ref: bool = False,
) -> None:
    k = node["kind"]
    if k in ("lit", "str", "bool", "null", "undefined", "nan_probe", "var"):
        return
    if k == "unary":
        validate_v3_expr_against_cartridge(node["arg"], src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "bin":
        validate_v3_expr_against_cartridge(node["lhs"], src_file, brick_id, chamber_arities, spectra_names)
        validate_v3_expr_against_cartridge(node["rhs"], src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "instanceof":
        validate_v3_expr_against_cartridge(node["lhs"], src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "ternary":
        validate_v3_expr_against_cartridge(node["cond"], src_file, brick_id, chamber_arities, spectra_names)
        validate_v3_expr_against_cartridge(node["then"], src_file, brick_id, chamber_arities, spectra_names)
        validate_v3_expr_against_cartridge(node["else"], src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "array":
        for el in node["elems"]:
            validate_v3_expr_against_cartridge(el, src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "object":
        for _ek, ev in node["entries"]:
            validate_v3_expr_against_cartridge(ev, src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "member":
        if not allow_receiver_method_ref and node["prop"] in SELF_CTX_RECEIVER_METHODS:
            raise DqfCompileError(
                f"{src_file}:{node['line']}: CLASS-45 detached receiver-method extraction '.{node['prop']}' loses SELF_CTX() binding — retain the owner object and invoke obj.{node['prop']}(...) directly"
            )
        validate_v3_expr_against_cartridge(node["obj"], src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "index":
        validate_v3_expr_against_cartridge(node["obj"], src_file, brick_id, chamber_arities, spectra_names)
        validate_v3_expr_against_cartridge(node["index"], src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "call":
        validate_v3_expr_against_cartridge(
            node["callee"], src_file, brick_id, chamber_arities, spectra_names, allow_receiver_method_ref=True
        )
        for a in node["args"]:
            validate_v3_expr_against_cartridge(a, src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "sort_by":
        validate_v3_expr_against_cartridge(node["arr"], src_file, brick_id, chamber_arities, spectra_names)
        validate_v3_expr_against_cartridge(node["cmp"], src_file, brick_id, chamber_arities, spectra_names)
        return
    if k == "intrinsic":
        fn = node["fn"]
        args = node["args"]
        if fn in (
            "STEP_CHAMBER_FWD",
            "STEP_CHAMBER_REV",
            "STEP_BUS_FWD",
            "STEP_BUS_REV",
            "CHAMBER_BLOCK_FWD",
            "CHAMBER_BLOCK_REV",
            "INSPECT_CHAMBER",
        ):
            al = args[0]["alias"]
            if al not in chamber_arities:
                raise DqfCompileError(
                    f"{src_file}:{node['line']}: {fn} references unmounted chamber '{al}' on '{brick_id}' (mounted: {sorted(chamber_arities)})"
                )
            in_ar, out_ar = chamber_arities[al]
            if len(args) == 2:
                validate_v3_expr_against_cartridge(args[1], src_file, brick_id, chamber_arities, spectra_names)
                if args[1]["kind"] == "array":
                    exp_ar = in_ar if fn in ("STEP_CHAMBER_FWD", "STEP_BUS_FWD") else out_ar
                    if len(args[1]["elems"]) != exp_ar:
                        raise DqfCompileError(
                            f"{src_file}:{node['line']}: {fn}({al}, ...) expects {exp_ar}-wire vector, got {len(args[1]['elems'])}"
                        )
            elif len(args) == 4:
                for sub_a in args[1:]:
                    validate_v3_expr_against_cartridge(sub_a, src_file, brick_id, chamber_arities, spectra_names)
            return
        if fn == "ASSERT_PORT":
            validate_v3_expr_against_cartridge(args[0], src_file, brick_id, chamber_arities, spectra_names)
            validate_v3_expr_against_cartridge(args[1], src_file, brick_id, chamber_arities, spectra_names)
            sch = args[2]["name"]
            if sch not in spectra_names:
                raise DqfCompileError(
                    f"{src_file}:{node['line']}: ASSERT_PORT references undeclared ~ spectrum '{sch}' (declared: {sorted(spectra_names)})"
                )
            return
        if fn == "TRUNC_DIV" and len(args) == 2 and args[1]["kind"] == "lit" and int(args[1]["val"]) == 0:
            raise DqfCompileError(f"{src_file}:{node['line']}: compile-time division by zero in TRUNC_DIV")
        if fn in ("FLOOR_DIV", "FLOOR_DIV_POW2", "EUCLID_MOD") and len(args) == 2 and args[1]["kind"] == "lit" and int(args[1]["val"]) <= 0:
            raise DqfCompileError(f"{src_file}:{node['line']}: {fn} requires positive compile-time divisor, got {args[1]['val']}")
        if fn == "TYPEOF" and len(args) == 1:
            validate_v3_expr_against_cartridge(
                args[0], src_file, brick_id, chamber_arities, spectra_names, allow_receiver_method_ref=True
            )
            return
        for a in args:
            validate_v3_expr_against_cartridge(a, src_file, brick_id, chamber_arities, spectra_names)
        return


def validate_v3_stmts_against_cartridge(
    stmts: List[Dict[str, Any]],
    src_file: str,
    brick_id: str,
    chamber_arities: Dict[str, Tuple[int, int]],
    spectra_names: frozenset[str],
) -> None:
    for st in stmts:
        sk = st["kind"]
        if sk == "let":
            validate_v3_expr_against_cartridge(st["expr"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "set":
            validate_v3_expr_against_cartridge(st["target"], src_file, brick_id, chamber_arities, spectra_names)
            validate_v3_expr_against_cartridge(st["expr"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "call_stmt":
            validate_v3_expr_against_cartridge(st["expr"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "if":
            for c_e, b_s in st["branches"]:
                validate_v3_expr_against_cartridge(c_e, src_file, brick_id, chamber_arities, spectra_names)
                validate_v3_stmts_against_cartridge(b_s, src_file, brick_id, chamber_arities, spectra_names)
            if st["elseBody"]:
                validate_v3_stmts_against_cartridge(st["elseBody"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "for":
            validate_v3_expr_against_cartridge(st["start"], src_file, brick_id, chamber_arities, spectra_names)
            validate_v3_expr_against_cartridge(st["end"], src_file, brick_id, chamber_arities, spectra_names)
            if st["step"]:
                validate_v3_expr_against_cartridge(st["step"], src_file, brick_id, chamber_arities, spectra_names)
            validate_v3_stmts_against_cartridge(st["body"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "while_bounded":
            validate_v3_expr_against_cartridge(st["cond"], src_file, brick_id, chamber_arities, spectra_names)
            validate_v3_expr_against_cartridge(st["cap"], src_file, brick_id, chamber_arities, spectra_names)
            validate_v3_stmts_against_cartridge(st["body"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "return" and st["expr"] is not None:
            validate_v3_expr_against_cartridge(st["expr"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "raise":
            validate_v3_expr_against_cartridge(st["msg"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "assert":
            validate_v3_expr_against_cartridge(st["cond"], src_file, brick_id, chamber_arities, spectra_names)
        elif sk == "try_catch":
            validate_v3_stmts_against_cartridge(st["tryBody"], src_file, brick_id, chamber_arities, spectra_names)
            validate_v3_stmts_against_cartridge(st["catchBody"], src_file, brick_id, chamber_arities, spectra_names)


def js_json(val: Any, **kwargs: Any) -> str:
    """Serializes JSON/string literals for JS emission while escaping `</` -> `<\\/` so inline HTML `<script>` rollups never split (CLASS-03)."""
    return json.dumps(val, **kwargs).replace("</", "<\\/")


def emit_v3_expr_js(node: Dict[str, Any], brick_id: str) -> str:
    k = node["kind"]
    if k == "lit":
        v = int(node["val"])
        return str(v) if v >= 0 else f"({v})"
    if k == "str":
        return js_json(str(node["val"]))
    if k == "bool":
        return "true" if node["val"] else "false"
    if k == "null":
        return "null"
    if k == "undefined":
        return "undefined"
    if k == "nan_probe":
        return "NaN"
    if k == "var":
        return str(node["name"])
    if k == "unary":
        a_js = emit_v3_expr_js(node["arg"], brick_id)
        return f"({node['op']}{a_js})"
    if k == "bin":
        l_js = emit_v3_expr_js(node["lhs"], brick_id)
        r_js = emit_v3_expr_js(node["rhs"], brick_id)
        return f"({l_js} {node['op']} {r_js})"
    if k == "instanceof":
        l_js = emit_v3_expr_js(node["lhs"], brick_id)
        return f"({l_js} instanceof {node['ctor']})"
    if k == "ternary":
        c_js = emit_v3_expr_js(node["cond"], brick_id)
        t_js = emit_v3_expr_js(node["then"], brick_id)
        e_js = emit_v3_expr_js(node["else"], brick_id)
        return f"({c_js} ? {t_js} : {e_js})"
    if k == "array":
        return "[" + ", ".join(emit_v3_expr_js(e, brick_id) for e in node["elems"]) + "]"
    if k == "object":
        pairs = [f"{js_json(ek)}: {emit_v3_expr_js(ev, brick_id)}" for ek, ev in node["entries"]]
        return "{ " + ", ".join(pairs) + " }" if pairs else "{}"
    if k == "member":
        o_js = emit_v3_expr_js(node["obj"], brick_id)
        return f"{o_js}.{node['prop']}"
    if k == "index":
        o_js = emit_v3_expr_js(node["obj"], brick_id)
        i_js = emit_v3_expr_js(node["index"], brick_id)
        return f"{o_js}[{i_js}]"
    if k == "call":
        c_js = emit_v3_expr_js(node["callee"], brick_id)
        args_js = ", ".join(emit_v3_expr_js(a, brick_id) for a in node["args"])
        return f"{c_js}({args_js})"
    if k == "sort_by":
        arr_js = emit_v3_expr_js(node["arr"], brick_id)
        cmp_js = emit_v3_expr_js(node["cmp"], brick_id)
        return f"({arr_js}).sort(function ({node['x']}, {node['y']}) {{ return {cmp_js}; }})"
    if k == "intrinsic":
        fn = node["fn"]
        args = node["args"]
        if fn in (
            "STEP_CHAMBER_FWD",
            "STEP_CHAMBER_REV",
            "STEP_BUS_FWD",
            "STEP_BUS_REV",
            "CHAMBER_BLOCK_FWD",
            "CHAMBER_BLOCK_REV",
            "INSPECT_CHAMBER",
        ):
            slug = re.sub(r"[^a-zA-Z0-9_]", "_", args[0]["alias"])
            if fn == "INSPECT_CHAMBER":
                return f"inspectBus_{slug}(chamber_{slug})"
            if fn in ("CHAMBER_BLOCK_FWD", "CHAMBER_BLOCK_REV"):
                b1_js = emit_v3_expr_js(args[1], brick_id)
                b2_js = emit_v3_expr_js(args[2], brick_id)
                n_js = emit_v3_expr_js(args[3], brick_id)
                blk_fn = "stepBlockFwd" if fn == "CHAMBER_BLOCK_FWD" else "stepBlockRev"
                return f"{blk_fn}_{slug}(chamber_{slug}, {b1_js}, {b2_js}, {n_js})"
            v_js = emit_v3_expr_js(args[1], brick_id)
            m_map = {
                "STEP_CHAMBER_FWD": "stepSignedFwd",
                "STEP_CHAMBER_REV": "stepSignedRev",
                "STEP_BUS_FWD": "stepBusFwd",
                "STEP_BUS_REV": "stepBusRev",
            }
            return f"{m_map[fn]}_{slug}(chamber_{slug}, {v_js})"
        if fn == "ASSERT_PORT":
            f_js = emit_v3_expr_js(args[0], brick_id)
            t_js = emit_v3_expr_js(args[1], brick_id)
            s_nm = args[2]["name"]
            return f'assertOrbitalPort({json.dumps(brick_id)}, {f_js}, {t_js}, {s_nm})'
        a = [emit_v3_expr_js(x, brick_id) for x in args]
        if fn == "NEG_ZERO_PROBE":
            return "(-1 * 0)"
        if fn == "EMPTY_MAP":
            return "Object.create(null)"
        if fn == "SELF_CTX":
            return "(this)"
        if fn == "IS_VERIFY_PASS":
            return "Boolean(DQF.isVerifyPass && DQF.isVerifyPass())"
        if fn == "CHECK_CANCEL":
            return "(DQF.checkCancel ? DQF.checkCancel() : undefined)"
        if fn == "CLEAN_ZERO":
            return f"cleanZero({a[0]})"
        if fn == "FLOOR_SHR1":
            return f"floorShr1({a[0]})"
        if fn == "FLOOR_DIV_POW2":
            if args[1]["kind"] == "lit":
                p_lit = int(args[1]["val"])
                if 1 <= p_lit <= 1073741824 and (p_lit & (p_lit - 1)) == 0 and args[0]["kind"] == "var":
                    return f"((({a[0]} - ({a[0]} & {p_lit - 1})) / {p_lit}) || 0)"
            return f"floorDivPow2V3({a[0]}, {a[1]})"
        if fn == "FLOOR_DIV":
            return f"floorDivPosV3({a[0]}, {a[1]})"
        if fn == "TRUNC_DIV":
            if args[1]["kind"] == "lit" and int(args[1]["val"]) != 0:
                return f"cleanZero(Math.trunc(({a[0]}) / {a[1]}))"
            return f"truncDivV3({a[0]}, {a[1]})"
        if fn == "EUCLID_MOD":
            if args[1]["kind"] == "lit" and int(args[1]["val"]) > 0:
                m_lit = int(args[1]["val"])
                if m_lit <= 1073741824 and (m_lit & (m_lit - 1)) == 0:
                    return f"(({a[0]}) & {m_lit - 1})"
                return f"cleanZero(((({a[0]}) % {m_lit}) + {m_lit}) % {m_lit})"
            return f"euclidModV3({a[0]}, {a[1]})"
        if fn == "ABS_INT":
            return f"Math.abs({a[0]})"
        if fn == "MIN_INT":
            return f"Math.min({a[0]}, {a[1]})"
        if fn == "MAX_INT":
            return f"Math.max({a[0]}, {a[1]})"
        if fn == "TRUNC_INT":
            return f"cleanZero(Math.trunc({a[0]}))"
        if fn == "CLAMP_INT":
            return f"clampIntV3({a[0]}, {a[1]}, {a[2]})"
        if fn == "SHR_U32":
            return f"((({a[0]}) >>> 0) >>> ({a[1]}))"
        if fn == "SHL_I32":
            return f"((({a[0]}) | 0) << ({a[1]}))"
        if fn == "SAR_I32":
            return f"((({a[0]}) | 0) >> ({a[1]}))"
        if fn == "TO_U32":
            return f"(({a[0]}) >>> 0)"
        if fn == "TO_I32":
            return f"(({a[0]}) | 0)"
        if fn == "IMUL32":
            return f"Math.imul({a[0]}, {a[1]})"
        if fn == "CLZ32":
            return f"Math.clz32({a[0]})"
        if fn == "CHAR_FROM_CODE":
            return f"String.fromCharCode({a[0]})"
        if fn == "IS_INT":
            return f"Number.isInteger({a[0]})"
        if fn == "IS_SAFE_INT":
            return f"isSafeIntV3({a[0]})"
        if fn == "IS_NEG_ZERO":
            return f"Object.is({a[0]}, -0)"
        if fn == "IS_FINITE_NUM":
            return f'(typeof ({a[0]}) === "number" && Number.isFinite({a[0]}))'
        if fn == "ASSERT_SAFE_INT":
            return f"assertSafeNonNegZeroInt({a[0]}, {a[1]})"
        if fn == "IS_NAN":
            return f"Number.isNaN({a[0]})"
        if fn == "IS_ARRAY":
            return f"Array.isArray({a[0]})"
        if fn == "COPY_INT_VEC":
            return f"copyIntArray({a[0]})"
        if fn == "TYPEOF":
            return f"(typeof ({a[0]}))"
        if fn == "BOOL_VAL":
            return f"Boolean({a[0]})"
        if fn == "NUM_VAL":
            return f"Number({a[0]})"
        if fn == "STR_VAL":
            return f"String({a[0]})"
        if fn == "PARSE_INT10":
            return f"parseInt({a[0]}, 10)"
        if fn == "PARSE_INT16":
            return f"parseInt({a[0]}, 16)"
        if fn == "ENCODE_URI":
            return f"encodeURIComponent({a[0]})"
        if fn == "DECODE_URI":
            return f"decodeURIComponent({a[0]})"
        if fn == "INT_TO_STR":
            return f"({a[0]}).toString({a[1]})"
        if fn == "NEW_REGEX":
            return f"new RegExp({a[0]}, {a[1]})"
        if fn == "NEW_INSTANCE":
            if args[1]["kind"] == "array":
                ctor_args_js = ", ".join(emit_v3_expr_js(el, brick_id) for el in args[1]["elems"])
                return f"new ({a[0]})({ctor_args_js})"
            return f"Reflect.construct({a[0]}, {a[1]})"
        if fn == "APPLY_FN":
            return f"({a[0]}).apply({a[1]}, {a[2]})"
        if fn == "UTF8_ENCODE":
            return f"utf8EncodeV3({a[0]})"
        if fn == "UTF8_DECODE":
            return f"utf8DecodeV3({a[0]}, false)"
        if fn == "UTF8_DECODE_STRICT":
            return f"utf8DecodeV3({a[0]}, true)"
        if fn == "JSON_ENCODE":
            return f"JSON.stringify({a[0]})"
        if fn == "JSON_DECODE":
            return f"JSON.parse({a[0]})"
        if fn == "GET_DATA":
            return f"(DQF.getData ? DQF.getData({a[0]}) : null)"
        if fn == "DEEP_EQ":
            return f"DQF.deepEq({a[0]}, {a[1]})"
        if fn == "NEW_I8":
            return f"new Int8Array({a[0]})"
        if fn == "NEW_I32":
            return f"new Int32Array({a[0]})"
        if fn == "NEW_I16":
            return f"new Int16Array({a[0]})"
        if fn == "NEW_U8":
            return f"new Uint8Array({a[0]})"
        if fn == "NEW_U16":
            return f"new Uint16Array({a[0]})"
        if fn == "NEW_U32":
            return f"new Uint32Array({a[0]})"
        if fn == "NEW_ARRAY_BUF":
            return f"new ArrayBuffer({a[0]})"
        if fn == "NEW_DATA_VIEW":
            return f"new DataView({a[0]})"
        if fn == "VIEW_U8":
            return f"new Uint8Array({a[0]}, {a[1]}, {a[2]})"
        if fn == "VIEW_U32":
            return f"new Uint32Array({a[0]}, {a[1]}, {a[2]})"
        if fn == "VIEW_I32":
            return f"new Int32Array({a[0]}, {a[1]}, {a[2]})"
        if fn == "FROM_I8":
            return f"Int8Array.from({a[0]})"
        if fn == "FROM_I16":
            return f"Int16Array.from({a[0]})"
        if fn == "FROM_I32":
            return f"Int32Array.from({a[0]})"
        if fn == "FROM_U8":
            return f"Uint8Array.from({a[0]})"
        if fn == "NEW_ARRAY":
            return f"new Array({a[0]})"
        if fn == "MAP_KEYS":
            return f"Object.keys({a[0]})"
        if fn == "HAS_KEY":
            return f"Object.prototype.hasOwnProperty.call({a[0]}, {a[1]})"
        if fn == "DEL_KEY":
            return f"(delete ({a[0]})[{a[1]}])"
        if fn == "MAKE_PIPE":
            return f"DQF.pipe({a[0]}, {a[1]})"
        if fn == "DUPLEX_ORBIT":
            return f"DQF.duplexOrbit({a[0]}, {a[1]})"
        if fn == "ASSERT_FRAME_CONTRACT":
            return f"DQF.assertFrameContract({json.dumps(brick_id)}, {a[0]}, {a[1]}, {a[2]})"
        if fn == "NEW_ZINT":
            return f"new ({a[0]}).ZInt({a[1]}, {a[2]})"
    raise AssertionError(f"Unhandled v3 expr node {node}")


def emit_v3_stmts_js(
    stmts: List[Dict[str, Any]],
    brick_id: str,
    indent: str,
    wb_counter: List[int],
) -> List[str]:
    out: List[str] = []
    for st in stmts:
        sk = st["kind"]
        if sk == "let":
            e_js = emit_v3_expr_js(st["expr"], brick_id)
            out.append(f"{indent}var {st['name']} = {e_js};")
            bnd = st.get("bound")
            if bnd and bnd["kind"] == "int":
                lo, hi = bnd["min"], bnd["max"]
                out.append(
                    f'{indent}if (!isSafeIntV3({st["name"]}) || {st["name"]} < {lo} || {st["name"]} > {hi}) {{ '
                    f'throw new RangeError("{brick_id}: LET {st["name"]}=" + String({st["name"]}) + " outside [{lo}..{hi}]"); }}'
                )
        elif sk == "set":
            t_js = emit_v3_expr_js(st["target"], brick_id)
            e_js = emit_v3_expr_js(st["expr"], brick_id)
            out.append(f"{indent}{t_js} {st['op']} {e_js};")
        elif sk == "call_stmt":
            c_js = emit_v3_expr_js(st["expr"], brick_id)
            out.append(f"{indent}{c_js};")
        elif sk == "if":
            for b_idx, (c_e, b_stmts) in enumerate(st["branches"]):
                c_js = emit_v3_expr_js(c_e, brick_id)
                hdr = f"{indent}if ({c_js}) {{" if b_idx == 0 else f"{indent}}} else if ({c_js}) {{"
                out.append(hdr)
                out.extend(emit_v3_stmts_js(b_stmts, brick_id, indent + "  ", wb_counter))
            if st["elseBody"] is not None:
                out.append(f"{indent}}} else {{")
                out.extend(emit_v3_stmts_js(st["elseBody"], brick_id, indent + "  ", wb_counter))
            out.append(f"{indent}}}")
        elif sk == "for":
            v = st["var"]
            s_js = emit_v3_expr_js(st["start"], brick_id)
            e_js = emit_v3_expr_js(st["end"], brick_id)
            st_js = emit_v3_expr_js(st["step"], brick_id) if st["step"] else "1"
            if st["dir"] == "up_lt":
                upd = f"{v}++" if st["step"] is None else f"{v} += {st_js}"
                out.append(f"{indent}for (var {v} = {s_js}; {v} < {e_js}; {upd}) {{")
            elif st["dir"] == "up_le":
                upd = f"{v}++" if st["step"] is None else f"{v} += {st_js}"
                out.append(f"{indent}for (var {v} = {s_js}; {v} <= {e_js}; {upd}) {{")
            else:
                upd = f"{v}--" if st["step"] is None else f"{v} -= {st_js}"
                out.append(f"{indent}for (var {v} = {s_js}; {v} >= {e_js}; {upd}) {{")
            out.extend(emit_v3_stmts_js(st["body"], brick_id, indent + "  ", wb_counter))
            out.append(f"{indent}}}")
        elif sk == "while_bounded":
            wb_counter[0] += 1
            wid = wb_counter[0]
            c_js = emit_v3_expr_js(st["cond"], brick_id)
            cap_js = emit_v3_expr_js(st["cap"], brick_id)
            out.append(f"{indent}var _wbCap_{wid} = {cap_js}, _wbCnt_{wid} = 0;")
            out.append(f"{indent}while ({c_js}) {{")
            out.append(
                f'{indent}  if (++_wbCnt_{wid} > _wbCap_{wid}) {{ throw new RangeError("{brick_id}: WHILE_BOUNDED exceeded cap " + _wbCap_{wid}); }}'
            )
            out.extend(emit_v3_stmts_js(st["body"], brick_id, indent + "  ", wb_counter))
            out.append(f"{indent}}}")
        elif sk == "break":
            out.append(f"{indent}break;")
        elif sk == "continue":
            out.append(f"{indent}continue;")
        elif sk == "return":
            if st["expr"] is None:
                out.append(f"{indent}return;")
            else:
                out.append(f"{indent}return {emit_v3_expr_js(st['expr'], brick_id)};")
        elif sk == "raise":
            m_js = emit_v3_expr_js(st["msg"], brick_id)
            out.append(f"{indent}throw new {st['errClass']}({m_js});")
        elif sk == "assert":
            a_js = emit_v3_expr_js(st["cond"], brick_id)
            out.append(f"{indent}if (!({a_js})) return false;")
        elif sk == "try_catch":
            out.append(f"{indent}try {{")
            out.extend(emit_v3_stmts_js(st["tryBody"], brick_id, indent + "  ", wb_counter))
            out.append(f"{indent}}} catch ({st['errVar']}) {{")
            out.extend(emit_v3_stmts_js(st["catchBody"], brick_id, indent + "  ", wb_counter))
            out.append(f"{indent}}}")
    return out


def compute_lf_sha256(path: pathlib.Path) -> str:
    norm = path.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    return hashlib.sha256(norm.encode("utf-8")).hexdigest()


def refresh_edge_sha256_if_applicable(raw_text: str) -> str:
    first_word = ""
    for ln in raw_text.splitlines():
        st = ln.strip()
        if st and not st.startswith("--") and not st.startswith("//"):
            first_word = st.split()[0]
            break
    if first_word != "EDGE":
        return raw_text
    m_tgt = re.search(r'target\s*:\s*"([^"]+)"', raw_text)
    if not m_tgt:
        return raw_text
    t_path = (REPO_ROOT / m_tgt.group(1)).resolve()
    if not t_path.is_file():
        raise DqfCompileError(f"EDGE target '{m_tgt.group(1)}' does not exist ({t_path})")
    sha = compute_lf_sha256(t_path)
    return re.sub(r'sha256\s*:\s*"[^"]*"', f'sha256: "{sha}"', raw_text, count=1)


def parse_dqf_text(raw_text: str, filepath: str = "<memory>", require_seal: bool = False) -> Dict[str, Any]:
    seal_res = verify_or_heal_dqf_text(raw_text, filepath, require_seal=require_seal)
    verified_text = seal_res["text"]
    # Peek first non-comment keyword to choose hash-comment mode (ORBIT/MODULE/BASE allow `# ...` comments; CARTRIDGE/PAGE/EDGE use `#RRGGBBAA` & `# lattice`)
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
    extern_host_tier = first_word in ("EDGE", "KERNEL")
    tokens = lex_dqf(
        verified_text,
        filepath,
        allow_hash_comments=upper_tier,
        allow_extern_host_blocks=extern_host_tier,
    )
    parser = DqfParser(tokens, filepath)
    t0 = parser.cur()
    if t0.val == "ORBIT":
        ast = parser.parse_orbit_file()
    elif t0.val in ("MODULE", "BASE"):
        ast = parser.parse_mod_or_base_file(t0.val)
    elif t0.val == "PAGE":
        ast = parser.parse_page()
    elif t0.val == "EDGE":
        ast = parser.parse_edge()
    elif t0.val == "KERNEL":
        ast = parser.parse_kernel()
    elif t0.val == "PACK":
        ast = parser.parse_pack()
    elif t0.val == "SYSTEM":
        ast = parser.parse_system()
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
    try:
        for gl_name, gl_expr in ast.get("guardLetsFwd", []):
            env[gl_name] = int(eval_orbit_expr_py(gl_expr, env, r_in["maxWire"]))
        if ast["guardFwd"] is not None:
            if not bool(eval_orbit_expr_py(ast["guardFwd"], env, r_in["maxWire"])):
                return [r_out["fuse"]] * len(ast["pinsOut"])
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
    try:
        for gl_name, gl_expr in ast.get("guardLetsRev", []):
            env[gl_name] = int(eval_orbit_expr_py(gl_expr, env, r_out["maxWire"]))
        if ast["guardRev"] is not None:
            if not bool(eval_orbit_expr_py(ast["guardRev"], env, r_out["maxWire"])):
                return [r_in["fuse"]] * len(ast["pinsIn"])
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

    # 2B. Reverse -> Forward Right-Inverse Proof (OP_FWD(OP_REV(y)) == y on every non-FUSE OP_REV(y), including [S38] Zone-II')
    r1 = r_out["R"]
    arity_out = len(ast["pinsOut"])
    rev_candidates: List[List[int]] = []
    if arity_out == 3 and r1 >= 4:
        rev_candidates.append([r1 + 3, r1 + 2, r1 + 1])
        rev_candidates.append([r1 + 1, r1 - 2, r1 - 1])
    for idx in range(48):
        ovec: List[int] = []
        for slot in range(arity_out):
            d = sample_deltas[(idx * 7 + slot * 3) % len(sample_deltas)]
            ovec.append(r1 + d if abs(d) <= r1 else r1)
        rev_candidates.append(ovec)
    for ovec in rev_candidates:
        rev_in = execute_orbit_rev_py(ast, ovec)
        if any(x == fuse_in for x in rev_in):
            continue
        fwd_again = execute_orbit_fwd_py(ast, rev_in)
        if fwd_again != ovec:
            raise DqfCompileError(
                f"{ast['sourceFile']}: ORBIT '{ast['id']}' broke Reverse -> Forward right-inverse bijection on {ovec} -> {rev_in} -> {fwd_again}"
            )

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
    if (
        expected_parent_id is not None
        and ast["mountBase"] != expected_parent_id
        and not (ast["tier"] == "base" and ast["mountBase"] == "ROOT")
    ):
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
            g_lets_f: Dict[str, Tuple[int, int]] = {}
            for gl_n, gl_e in orb.get("guardLetsFwd", []):
                g_lets_f[gl_n] = orbit_expr_interval(gl_e, r_in_v, g_lets_f)
                lines.append(f"      var {gl_n} = {emit_orbit_expr_js(gl_e, r_in_cfg['shr31Safe'], str(max_in_v), r_in_v, g_lets_f)};")
            g_js = emit_orbit_expr_js(orb["guardFwd"], r_in_cfg["shr31Safe"], str(max_in_v), r_in_v, g_lets_f)
            lines.append(f"      if (!({g_js})) {{")
            for po in range(out_arity):
                lines.append(f"        bus[outOff + {po}] = FUSE;")
            lines.append("        return false;")
            lines.append("      }")
        lets_f_iv: Dict[str, Tuple[int, int]] = {}
        for lname, lexpr in orb["letsFwd"]:
            lets_f_iv[lname] = orbit_expr_interval(lexpr, r_in_v, lets_f_iv)
            lines.append(f"      var {lname} = {emit_orbit_expr_js(lexpr, r_in_cfg['shr31Safe'], 'RAIL_MAX', r_in_v, lets_f_iv)};")
        out_tmps: List[str] = []
        out_bounds: List[str] = []
        for po, pin_o in enumerate(orb["pinsOut"]):
            tvar = f"_o{po}"
            out_tmps.append(tvar)
            e_js = emit_orbit_expr_js(orb["opsFwd"][pin_o["name"]], r_in_cfg["shr31Safe"], "RAIL_MAX", r_in_v, lets_f_iv)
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
            g_lets_r: Dict[str, Tuple[int, int]] = {}
            for gl_n, gl_e in orb.get("guardLetsRev", []):
                g_lets_r[gl_n] = orbit_expr_interval(gl_e, r_out_v, g_lets_r)
                lines.append(f"      var {gl_n} = {emit_orbit_expr_js(gl_e, r_out_cfg['shr31Safe'], str(max_out_v), r_out_v, g_lets_r)};")
            gr_js = emit_orbit_expr_js(orb["guardRev"], r_out_cfg["shr31Safe"], str(max_out_v), r_out_v, g_lets_r)
            lines.append(f"      if (!({gr_js})) {{")
            for pi in range(in_arity):
                lines.append(f"        bus[inOff + {pi}] = FUSE;")
            lines.append("        return false;")
            lines.append("      }")
        lets_r_iv: Dict[str, Tuple[int, int]] = {}
        for lname, lexpr in orb["letsRev"]:
            lets_r_iv[lname] = orbit_expr_interval(lexpr, r_out_v, lets_r_iv)
            lines.append(f"      var {lname} = {emit_orbit_expr_js(lexpr, r_out_cfg['shr31Safe'], 'RAIL_MAX', r_out_v, lets_r_iv)};")
        in_tmps: List[str] = []
        in_bounds: List[str] = []
        for pi, pin_i in enumerate(orb["pinsIn"]):
            tvar = f"_i{pi}"
            in_tmps.append(tvar)
            er_js = emit_orbit_expr_js(orb["opsRev"][pin_i["name"]], r_out_cfg["shr31Safe"], "RAIL_MAX", r_out_v, lets_r_iv)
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
            f"    function latchTailFuseFwd_{fn_slug}(ch, fromStage) {{",
            "      var bus = ch.bus;",
            "      ch.tripped = 1;",
        ]
    )
    for st_i in range(1, len(slot_offsets)):
        off_i = slot_offsets[st_i]
        cnt_i = slot_arities[st_i]
        lines.append(f"      if (fromStage <= {st_i}) {{ for (var k = 0; k < {cnt_i}; k++) bus[{off_i} + k] = {fuse_val}; }}")
    lines.extend(
        [
            "    }",
            "",
            f"    function latchHeadFuseRev_{fn_slug}(ch, fromStage) {{",
            "      var bus = ch.bus;",
            "      ch.tripped = 1;",
        ]
    )
    for st_i in range(len(slot_offsets) - 2, -1, -1):
        off_i = slot_offsets[st_i]
        cnt_i = slot_arities[st_i]
        lines.append(f"      if (fromStage >= {st_i}) {{ for (var k = 0; k < {cnt_i}; k++) bus[{off_i} + k] = {fuse_val}; }}")
    lines.extend(
        [
            "    }",
            "",
            f"    function stepBusFwd_{fn_slug}(ch, unsignedIn) {{",
            "      var bus = ch.bus;",
            f"      if (!Array.isArray(unsignedIn) || unsignedIn.length !== {in_arity_top}) {{",
            f'        throw new RangeError("{brick_id}.{alias}.stepBusFwd: expected {in_arity_top}-wire array on {c_ast["rail"]}.");',
            "      }",
            f"      for (var i = 0; i < {in_arity_top}; i++) {{",
            f'        var v = assertSafeNonNegZeroInt(unsignedIn[i], "{brick_id}.{alias}.in[" + i + "]");',
            f"        if (v < 0 || v > {max_val}) {{",
            f"          latchTailFuseFwd_{fn_slug}(ch, 1);",
            f'          throw new RangeError("{brick_id}.{alias}: BULKHEAD_IN clamp rejected wire " + v + " outside [0..{max_val}].");',
            "        }",
            "        bus[i] = v;",
            "      }",
            "      ch.tripped = 0;",
        ]
    )
    for idx, (hop_tag, _orb) in enumerate(leaves):
        h_slug = re.sub(r"[^a-zA-Z0-9_]", "_", f"{fn_slug}_{idx}_{hop_tag}")
        lines.extend(
            [
                f"      if (!orbFwd_{h_slug}(bus, {slot_offsets[idx]}, {slot_offsets[idx + 1]})) {{",
                f"        latchTailFuseFwd_{fn_slug}(ch, {idx + 1});",
                f'        throw new RangeError("{brick_id}.{alias}: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage {hop_tag} (OP_FWD).");',
                "      }",
            ]
        )
    out_items = ", ".join(f"bus[{out_off_top + k}]" for k in range(out_arity_top))
    lines.extend(
        [
            f"      return [{out_items}];",
            "    }",
            "",
            f"    function stepBusRev_{fn_slug}(ch, unsignedOut) {{",
            "      var bus = ch.bus;",
            f"      if (!Array.isArray(unsignedOut) || unsignedOut.length !== {out_arity_top}) {{",
            f'        throw new RangeError("{brick_id}.{alias}.stepBusRev: expected {out_arity_top}-wire array on {c_ast["rail"]}.");',
            "      }",
            f"      for (var i = 0; i < {out_arity_top}; i++) {{",
            f'        var v = assertSafeNonNegZeroInt(unsignedOut[i], "{brick_id}.{alias}.out[" + i + "]");',
            f"        if (v < 0 || v > {max_val}) {{",
            f"          latchHeadFuseRev_{fn_slug}(ch, {len(leaves) - 1});",
            f'          throw new RangeError("{brick_id}.{alias}: BULKHEAD_OUT clamp rejected wire " + v + " outside [0..{max_val}].");',
            "        }",
            f"        bus[{out_off_top} + i] = v;",
            "      }",
            "      ch.tripped = 0;",
        ]
    )
    for idx in range(len(leaves) - 1, -1, -1):
        hop_tag = leaves[idx][0]
        h_slug = re.sub(r"[^a-zA-Z0-9_]", "_", f"{fn_slug}_{idx}_{hop_tag}")
        lines.extend(
            [
                f"      if (!orbRev_{h_slug}(bus, {slot_offsets[idx + 1]}, {slot_offsets[idx]})) {{",
                f"        latchHeadFuseRev_{fn_slug}(ch, {idx});",
                f'        throw new RangeError("{brick_id}.{alias}: [!] BREAKER fuse (0xFFFFFFFF) tripped at stage {hop_tag} (OP_REV).");',
                "      }",
            ]
        )
    in_items = ", ".join(f"bus[{k}]" for k in range(in_arity_top))
    lines.extend(
        [
            f"      return [{in_items}];",
            "    }",
            "",
            f"    function stepSignedFwd_{fn_slug}(ch, signedIn) {{",
            f"      if (!Array.isArray(signedIn) || signedIn.length !== {in_arity_top}) {{",
            f'        throw new RangeError("{brick_id}.{alias}.stepSignedFwd: expected {in_arity_top}-element signed vector.");',
            "      }",
            "      var uIn = [];",
            f"      for (var i = 0; i < {in_arity_top}; i++) {{",
            f'        var s = assertSafeNonNegZeroInt(signedIn[i], "{brick_id}.{alias}.signedIn[" + i + "]");',
            f"        if (s < -{r_val} || s > {r_val}) {{",
            f"          latchTailFuseFwd_{fn_slug}(ch, 1);",
            f'          throw new RangeError("{brick_id}.{alias}: signed input " + s + " exceeds {c_ast["rail"]} +-R ({r_val}).");',
            "        }",
            f"        uIn.push(s + {r_val});",
            "      }",
            f"      var uOut = stepBusFwd_{fn_slug}(ch, uIn);",
            "      var sOut = [];",
            f"      for (var j = 0; j < {out_arity_top}; j++) sOut.push(cleanZero(uOut[j] - {r_val}));",
            "      return sOut;",
            "    }",
            "",
            f"    function stepSignedRev_{fn_slug}(ch, signedOut) {{",
            f"      if (!Array.isArray(signedOut) || signedOut.length !== {out_arity_top}) {{",
            f'        throw new RangeError("{brick_id}.{alias}.stepSignedRev: expected {out_arity_top}-element signed vector.");',
            "      }",
            "      var uOut = [];",
            f"      for (var i = 0; i < {out_arity_top}; i++) {{",
            f'        var s = assertSafeNonNegZeroInt(signedOut[i], "{brick_id}.{alias}.signedOut[" + i + "]");',
            f"        if (s < -{r_val} || s > {r_val}) {{",
            f"          latchHeadFuseRev_{fn_slug}(ch, {len(leaves) - 1});",
            f'          throw new RangeError("{brick_id}.{alias}: signed output " + s + " exceeds {c_ast["rail"]} +-R ({r_val}).");',
            "        }",
            f"        uOut.push(s + {r_val});",
            "      }",
            f"      var uIn = stepBusRev_{fn_slug}(ch, uOut);",
            "      var sIn = [];",
            f"      for (var j = 0; j < {in_arity_top}; j++) sIn.push(cleanZero(uIn[j] - {r_val}));",
            "      return sIn;",
            "    }",
            "",
            f"    function stepBlockFwd_{fn_slug}(ch, inBuf, outBuf, nFrames) {{",
            "      var bus = ch.bus;",
            f'      var nf = assertSafeNonNegZeroInt(nFrames, "{brick_id}.{alias}.stepBlockFwd.nFrames");',
            "      if (!(inBuf instanceof Int32Array) || !(outBuf instanceof Int32Array)) {",
            f'        throw new TypeError("{brick_id}.{alias}.stepBlockFwd: expected Int32Array inBuf and outBuf.");',
            "      }",
            f"      if (nf < 0 || inBuf.length < nf * {in_arity_top} || outBuf.length < nf * {out_arity_top}) {{",
            f'        throw new RangeError("{brick_id}.{alias}.stepBlockFwd: buffer length underflow for " + nf + " frame(s).");',
            "      }",
            f"      if (inBuf === outBuf && {in_arity_top} !== {out_arity_top} && nf > 1) {{",
            f'        throw new RangeError("{brick_id}.{alias}.stepBlockFwd: in-place aliasing requires matching in/out arity ({in_arity_top} !== {out_arity_top}).");',
            "      }",
            f"      var totIn = nf * {in_arity_top};",
            "      for (var vi = 0; vi < totIn; vi++) {",
            "        var sv = inBuf[vi];",
            f"        if (sv < -{r_val} || sv > {r_val}) {{",
            f"          latchTailFuseFwd_{fn_slug}(ch, 1);",
            f'          throw new RangeError("{brick_id}.{alias}.stepBlockFwd: signed sample " + sv + " exceeds {c_ast["rail"]} +-R ({r_val}).");',
            "        }",
            "      }",
            "      ch.tripped = 0;",
            "      for (var f = 0; f < nf; f++) {",
            f"        var bIn = f * {in_arity_top};",
            f"        for (var i = 0; i < {in_arity_top}; i++) bus[i] = inBuf[bIn + i] + {r_val};",
        ]
    )
    for idx, (hop_tag, _orb) in enumerate(leaves):
        h_slug = re.sub(r"[^a-zA-Z0-9_]", "_", f"{fn_slug}_{idx}_{hop_tag}")
        lines.extend(
            [
                f"        if (!orbFwd_{h_slug}(bus, {slot_offsets[idx]}, {slot_offsets[idx + 1]})) {{",
                f"          latchTailFuseFwd_{fn_slug}(ch, {idx + 1});",
                f'          throw new RangeError("{brick_id}.{alias}.stepBlockFwd: [!] BREAKER fuse tripped at stage {hop_tag} (frame " + f + ").");',
                "        }",
            ]
        )
    lines.extend(
        [
            f"        var bOut = f * {out_arity_top};",
            f"        for (var j = 0; j < {out_arity_top}; j++) outBuf[bOut + j] = cleanZero(bus[{out_off_top} + j] - {r_val});",
            "      }",
            "      return nf;",
            "    }",
            "",
            f"    function stepBlockRev_{fn_slug}(ch, outBuf, inBuf, nFrames) {{",
            "      var bus = ch.bus;",
            f'      var nf = assertSafeNonNegZeroInt(nFrames, "{brick_id}.{alias}.stepBlockRev.nFrames");',
            "      if (!(outBuf instanceof Int32Array) || !(inBuf instanceof Int32Array)) {",
            f'        throw new TypeError("{brick_id}.{alias}.stepBlockRev: expected Int32Array outBuf and inBuf.");',
            "      }",
            f"      if (nf < 0 || outBuf.length < nf * {out_arity_top} || inBuf.length < nf * {in_arity_top}) {{",
            f'        throw new RangeError("{brick_id}.{alias}.stepBlockRev: buffer length underflow for " + nf + " frame(s).");',
            "      }",
            f"      if (outBuf === inBuf && {in_arity_top} !== {out_arity_top} && nf > 1) {{",
            f'        throw new RangeError("{brick_id}.{alias}.stepBlockRev: in-place aliasing requires matching in/out arity ({out_arity_top} !== {in_arity_top}).");',
            "      }",
            f"      var totOut = nf * {out_arity_top};",
            "      for (var vi = 0; vi < totOut; vi++) {",
            "        var sv = outBuf[vi];",
            f"        if (sv < -{r_val} || sv > {r_val}) {{",
            f"          latchHeadFuseRev_{fn_slug}(ch, {len(leaves) - 1});",
            f'          throw new RangeError("{brick_id}.{alias}.stepBlockRev: signed sample " + sv + " exceeds {c_ast["rail"]} +-R ({r_val}).");',
            "        }",
            "      }",
            "      ch.tripped = 0;",
            "      for (var f = nf - 1; f >= 0; f--) {",
            f"        var bOut = f * {out_arity_top};",
            f"        for (var i = 0; i < {out_arity_top}; i++) bus[{out_off_top} + i] = outBuf[bOut + i] + {r_val};",
        ]
    )
    for idx in range(len(leaves) - 1, -1, -1):
        hop_tag = leaves[idx][0]
        h_slug = re.sub(r"[^a-zA-Z0-9_]", "_", f"{fn_slug}_{idx}_{hop_tag}")
        lines.extend(
            [
                f"        if (!orbRev_{h_slug}(bus, {slot_offsets[idx + 1]}, {slot_offsets[idx]})) {{",
                f"          latchHeadFuseRev_{fn_slug}(ch, {idx});",
                f'          throw new RangeError("{brick_id}.{alias}.stepBlockRev: [!] BREAKER fuse tripped at stage {hop_tag} (frame " + f + ").");',
                "        }",
            ]
        )
    lines.extend(
        [
            f"        var bIn = f * {in_arity_top};",
            f"        for (var j = 0; j < {in_arity_top}; j++) inBuf[bIn + j] = cleanZero(bus[j] - {r_val});",
            "      }",
            "      return nf;",
            "    }",
            "",
            f"    function inspectBus_{fn_slug}(ch) {{",
            "      var bus = ch.bus;",
            "      return {",
            f'        chamberId: "{c_ast["id"]}",',
            f'        rail: "{c_ast["rail"]}",',
            f"        railR: {r_val},",
            f"        railMax: {max_val},",
            f"        railFuse: {fuse_val},",
            "        tripped: ch.tripped,",
            "        stages: [",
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
            "        ]",
            "      };",
            "    }",
            "",
            f"    function createChamber_{fn_slug}() {{",
            f"      var bus = new {arr_ctor}({total_slots});",
            f"      for (var bi = 0; bi < {total_slots}; bi++) bus[bi] = {r_val};",
            "      return {",
            "        bus: bus,",
            "        tripped: 0,",
            f"        stepBusFwd: pubStepBusFwd_{fn_slug},",
            f"        stepBusRev: pubStepBusRev_{fn_slug},",
            f"        stepSignedFwd: pubStepSignedFwd_{fn_slug},",
            f"        stepSignedRev: pubStepSignedRev_{fn_slug},",
            f"        stepBlockFwd: pubStepBlockFwd_{fn_slug},",
            f"        stepBlockRev: pubStepBlockRev_{fn_slug},",
            f"        inspectBus: pubInspectBus_{fn_slug}",
            "      };",
            "    }",
            f"    function pubStepBusFwd_{fn_slug}(uIn) {{ return stepBusFwd_{fn_slug}(chamber_{fn_slug}, uIn); }}",
            f"    function pubStepBusRev_{fn_slug}(uOut) {{ return stepBusRev_{fn_slug}(chamber_{fn_slug}, uOut); }}",
            f"    function pubStepSignedFwd_{fn_slug}(sIn) {{ return stepSignedFwd_{fn_slug}(chamber_{fn_slug}, sIn); }}",
            f"    function pubStepSignedRev_{fn_slug}(sOut) {{ return stepSignedRev_{fn_slug}(chamber_{fn_slug}, sOut); }}",
            f"    function pubStepBlockFwd_{fn_slug}(inB, outB, nf) {{ return stepBlockFwd_{fn_slug}(chamber_{fn_slug}, inB, outB, nf); }}",
            f"    function pubStepBlockRev_{fn_slug}(outB, inB, nf) {{ return stepBlockRev_{fn_slug}(chamber_{fn_slug}, outB, inB, nf); }}",
            f"    function pubInspectBus_{fn_slug}() {{ return inspectBus_{fn_slug}(chamber_{fn_slug}); }}",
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


def verify_system_against_rosetta(ast: Dict[str, Any], base_dir: pathlib.Path) -> Dict[str, Any]:
    """Verifies `.sys.dqf` multi-brick rail headroom, L01 bus conservation, parallel tick latency, Gate 3W, & 1,000-tick duplexOrbit contraction."""
    src_file = ast["sourceFile"]
    sys_id = ast["systemId"]
    attrs = ast.get("attrs", {})
    symbols = rosetta_oracle.build_rosetta_symbol_table()
    valid_sections = {r["id"] for r in symbols["ir"]["rungs"]} | {s["id"] for s in symbols["ir"]["sections"]}
    declared_refs = attrs.get("rosetta", [])
    if not isinstance(declared_refs, list) or not declared_refs:
        raise DqfCompileError(f"{src_file}: SYSTEM '{sys_id}' must declare non-empty rosetta:[...]")
    for ref in declared_refs:
        if ref not in valid_sections:
            raise DqfCompileError(f"{src_file}: unknown Rosetta.txt section '{ref}' in SYSTEM '{sys_id}'")

    all_js_paths = sorted(list((REPO_ROOT / "src").glob("*.js")) + (list((REPO_ROOT / "packs").glob("*.js")) if (REPO_ROOT / "packs").is_dir() else []))
    src_blobs = "\n".join(p.read_text(encoding="utf-8") for p in all_js_paths)

    def _assert_brick_exists(bid: str, ctx_lbl: str, ln: int) -> None:
        if not bid or f'"{bid}"' not in src_blobs:
            raise DqfCompileError(f"{src_file}:{ln}: {ctx_lbl} references unknown SISO brick '{bid}'")

    # 0. Cross-lock optional PAGE manifest (`page: "src/dqf/pages/*.page.dqf"`)
    page_rel = str(attrs.get("page", "")).strip()
    page_verified = False
    if page_rel:
        p_path = (REPO_ROOT / page_rel).resolve() if not pathlib.Path(page_rel).is_absolute() else pathlib.Path(page_rel)
        if not p_path.is_file():
            raise DqfCompileError(f"{src_file}: SYSTEM '{sys_id}' missing referenced PAGE '{page_rel}'")
        p_ast = parse_dqf_file(p_path, require_seal=True)
        if p_ast["tier"] != "page":
            raise DqfCompileError(f"{src_file}: SYSTEM '{sys_id}' page '{page_rel}' is not a PAGE unit")
        verify_page_against_rosetta(p_ast, p_path.parent)
        exp_app_id = str(attrs.get("appId", "")).strip()
        if exp_app_id and p_ast["pageId"] != exp_app_id:
            raise DqfCompileError(
                f"{src_file}: SYSTEM '{sys_id}' appId='{exp_app_id}' != PAGE id='{p_ast['pageId']}'"
            )
        page_verified = True

    # 1. Rail Headroom & [L01] Bus Conservation (`BUS_BUDGET`)
    bus_list = ast.get("busBudgets", [])
    if not bus_list:
        raise DqfCompileError(f"{src_file}: SYSTEM '{sys_id}' must declare at least one BUS_BUDGET")
    for bb in bus_list:
        ln = int(bb["line"])
        bid = bb["id"]
        rail_name = str(bb["attrs"].get("rail", "u24_pcm_rail"))
        if rail_name not in UNSIGNED_RAILS:
            raise DqfCompileError(f"{src_file}:{ln}: BUS_BUDGET '{bid}' unknown rail '{rail_name}'")
        rail_r = int(UNSIGNED_RAILS[rail_name]["R"])
        bspec = bb["spec"]
        taps = bspec.get("tapsBps", [])
        if not isinstance(taps, list) or not taps or any(not isinstance(x, int) or x <= 0 for x in taps):
            raise DqfCompileError(f"{src_file}:{ln}: BUS_BUDGET '{bid}' tapsBps must be non-empty positive integers")
        if sum(taps) != 10000:
            raise DqfCompileError(
                f"{src_file}:{ln}: BUS_BUDGET '{bid}' tapsBps {taps} sum to {sum(taps)} != 10000 bps ([L01] unity violation)"
            )
        sources = bspec.get("sources", [])
        if not isinstance(sources, list) or len(sources) != len(taps):
            raise DqfCompileError(
                f"{src_file}:{ln}: BUS_BUDGET '{bid}' sources count ({len(sources) if isinstance(sources, list) else 0}) != tapsBps count ({len(taps)})"
            )
        worst_numer = 0
        weight_sum = 0
        for idx_s, s_ent in enumerate(sources):
            if not isinstance(s_ent, dict):
                raise DqfCompileError(f"{src_file}:{ln}: BUS_BUDGET '{bid}' source[{idx_s}] must be a map")
            sp_id = str(s_ent.get("port", ""))
            _assert_brick_exists(sp_id, f"BUS_BUDGET '{bid}'", ln)
            pk_abs = int(s_ent.get("peakAbs", 0))
            wt_bps = int(s_ent.get("weightBps", 0))
            if pk_abs <= 0 or pk_abs > rail_r:
                raise DqfCompileError(
                    f"{src_file}:{ln}: BUS_BUDGET '{bid}' source '{sp_id}' peakAbs={pk_abs} outside [1..{rail_r}]"
                )
            if wt_bps != taps[idx_s]:
                raise DqfCompileError(
                    f"{src_file}:{ln}: BUS_BUDGET '{bid}' source '{sp_id}' weightBps={wt_bps} != tap[{idx_s}]={taps[idx_s]}"
                )
            weight_sum += wt_bps
            worst_numer += pk_abs * wt_bps
        worst_sum = (worst_numer + 9999) // 10000
        if weight_sum != 10000 or worst_sum > rail_r:
            raise DqfCompileError(
                f"{src_file}:{ln}: BUS_BUDGET '{bid}' worst-case combined peak {worst_sum} exceeds {rail_name} R={rail_r} (downstream FUSE trip hazard)"
            )
        jreg = bspec.get("jointRegulation")
        if isinstance(jreg, dict):
            jr_port = str(jreg.get("port", ""))
            if jr_port:
                _assert_brick_exists(jr_port, f"BUS_BUDGET '{bid}'.jointRegulation", ln)
            jr_peak = int(jreg.get("maxJointPeak", 0))
            if jr_peak <= 0 or jr_peak > rail_r:
                raise DqfCompileError(
                    f"{src_file}:{ln}: BUS_BUDGET '{bid}' maxJointPeak={jr_peak} exceeds {rail_name} R={rail_r}"
                )

    # 2. Series Keyway & Exclusive/Forbidden Role Check (`SERIES_CHAIN`)
    exclusive_roles_set = {"cabinet_ir", "console_eq", "bus_comp", "master_limiter", "dc_output_block", "ecc_frame_seal"}
    for sc in ast.get("seriesChains", []):
        ln = int(sc["line"])
        cid = sc["id"]
        rail_name = str(sc["attrs"].get("rail", "u24_pcm_rail"))
        if rail_name not in UNSIGNED_RAILS:
            raise DqfCompileError(f"{src_file}:{ln}: SERIES_CHAIN '{cid}' unknown rail '{rail_name}'")
        forbid_roles = {str(x) for x in (sc["attrs"].get("forbidRoles") or [])}
        stages = sc["stages"]
        if not stages:
            raise DqfCompileError(f"{src_file}:{ln}: SERIES_CHAIN '{cid}' must have >= 1 stage")
        seen_excl: Dict[str, str] = {}
        prev_out_pin = ""
        prev_id = ""
        for idx_st, st in enumerate(stages):
            if not isinstance(st, dict):
                raise DqfCompileError(f"{src_file}:{ln}: SERIES_CHAIN '{cid}' stage[{idx_st}] must be a map")
            st_id = str(st.get("id", f"s{idx_st}"))
            st_port = str(st.get("port", ""))
            st_role = str(st.get("role", "transform"))
            _assert_brick_exists(st_port, f"SERIES_CHAIN '{cid}' stage '{st_id}'", ln)
            if st_role in forbid_roles:
                raise DqfCompileError(
                    f"{src_file}:{ln}: SERIES_CHAIN '{cid}' forbids role '{st_role}' at stage '{st_id}' (CLASS-31)"
                )
            if st_role in exclusive_roles_set or bool(st.get("exclusive", False)):
                if st_role in seen_excl and seen_excl[st_role] != st_id:
                    raise DqfCompileError(
                        f"{src_file}:{ln}: SERIES_CHAIN '{cid}' duplicates exclusive role '{st_role}' ('{seen_excl[st_role]}' vs '{st_id}', CLASS-31)"
                    )
                seen_excl[st_role] = st_id
            in_pin = str(st.get("inPin", "")).strip()
            out_pin = str(st.get("outPin", "")).strip()
            if idx_st > 0 and prev_out_pin and in_pin and prev_out_pin != in_pin:
                raise DqfCompileError(
                    f"{src_file}:{ln}: SERIES_CHAIN '{cid}' keyway mismatch '{prev_id}' [{prev_out_pin}] -> '{st_id}' [{in_pin}] (CLASS-35)"
                )
            prev_out_pin = out_pin
            prev_id = st_id

    # 3. Parallel Signal Branch Tick-Latency Alignment (`PARALLEL_RECOMBINE`)
    par_groups = ast.get("parallelGroups", [])
    if not par_groups:
        raise DqfCompileError(f"{src_file}: SYSTEM '{sys_id}' must declare at least one PARALLEL_RECOMBINE group")
    for pg in par_groups:
        ln = int(pg["line"])
        pid = pg["id"]
        rec_port = str(pg["attrs"].get("recombineAt", ""))
        if rec_port:
            _assert_brick_exists(rec_port, f"PARALLEL_RECOMBINE '{pid}' recombineAt", ln)
        branches = pg["branches"]
        if len(branches) < 2:
            raise DqfCompileError(f"{src_file}:{ln}: PARALLEL_RECOMBINE '{pid}' requires >= 2 parallel branches")
        ref_num = 0
        ref_den = 0
        ref_name = ""
        for idx_b, br in enumerate(branches):
            if not isinstance(br, dict):
                raise DqfCompileError(f"{src_file}:{ln}: PARALLEL_RECOMBINE '{pid}' branch[{idx_b}] must be a map")
            b_name = str(br.get("branch", f"b{idx_b}"))
            b_port = str(br.get("port", ""))
            _assert_brick_exists(b_port, f"PARALLEL_RECOMBINE '{pid}' branch '{b_name}'", ln)
            lat_num = int(br.get("latticeNum", 0))
            lat_den = int(br.get("latticeDen", 0))
            ap_ticks = int(br.get("allpassDelayTicks", 0))
            if lat_num <= 0 or lat_den <= 0 or ap_ticks <= 0:
                raise DqfCompileError(
                    f"{src_file}:{ln}: PARALLEL_RECOMBINE '{pid}' branch '{b_name}' requires positive integer latticeNum, latticeDen, allpassDelayTicks"
                )
            eff_num = lat_num * ap_ticks
            eff_den = lat_den
            if idx_b == 0:
                ref_num = eff_num
                ref_den = eff_den
                ref_name = b_name
            elif eff_num * ref_den != ref_num * eff_den:
                raise DqfCompileError(
                    f"{src_file}:{ln}: PARALLEL_RECOMBINE '{pid}' tick-latency skew: branch '{b_name}' ({eff_num}/{eff_den} ticks) "
                    f"!= '{ref_name}' ({ref_num}/{ref_den} ticks)"
                )

    # 4. Closed-Loop 1,000-Tick `DQF.duplexOrbit` Contraction & 0-LSB Rewind + Live Gate 3W Audit
    d_proofs = ast.get("duplexProofs", [])
    if not d_proofs:
        raise DqfCompileError(f"{src_file}: SYSTEM '{sys_id}' must declare at least one DUPLEX_ORBIT_PROOF")
    c8_a, c8_b = symbols["s20Cancel8"]
    node_jobs: List[Dict[str, Any]] = []
    for dp in d_proofs:
        ln = int(dp["line"])
        did = dp["id"]
        dspec = dp["spec"]
        plant_id = str(dspec.get("plant", ""))
        damper_id = str(dspec.get("damper", "dqf.s20_damper"))
        _assert_brick_exists(plant_id, f"DUPLEX_ORBIT_PROOF '{did}'.plant", ln)
        _assert_brick_exists(damper_id, f"DUPLEX_ORBIT_PROOF '{did}'.damper", ln)
        ticks = int(dspec.get("ticks", 1000))
        if ticks < 1000 or ticks > 100000:
            raise DqfCompileError(
                f"{src_file}:{ln}: DUPLEX_ORBIT_PROOF '{did}' ticks={ticks} must be >= 1000 (Step D contraction gate)"
            )
        max_amp = int(dspec.get("maxAmp", 12))
        if max_amp < 1 or max_amp > 20:
            raise DqfCompileError(
                f"{src_file}:{ln}: DUPLEX_ORBIT_PROOF '{did}' maxAmp={max_amp} outside [1..20] ([S20] u24_pcm_rail envelope)"
            )
        fb_div = int(dspec.get("feedbackDiv", 64))
        ceil_bps = int(dspec.get("ceilingBps", 4142))
        sat_cap_a = int(dspec.get("satCapA", 4497540))
        seed_dc = dspec.get("seedDc", [0, 0])
        seed_amp = int(dspec.get("seedAmp", 7))
        if ceil_bps <= 0 or ceil_bps > 4142:
            raise DqfCompileError(
                f"{src_file}:{ln}: DUPLEX_ORBIT_PROOF '{did}' ceilingBps={ceil_bps} exceeds (-1, 1) == 4142 bps preload ceiling"
            )
        if not isinstance(seed_dc, list) or len(seed_dc) != 2 or seed_dc != [0, 0]:
            raise DqfCompileError(
                f"{src_file}:{ln}: DUPLEX_ORBIT_PROOF '{did}' seedDc must start at ground datum [0, 0] (#@(0,0) <-> Orbit <-> #@(0,0))"
            )
        node_jobs.append(
            {
                "id": did,
                "plant": plant_id,
                "damper": damper_id,
                "ticks": ticks,
                "maxAmp": max_amp,
                "satCapA": sat_cap_a,
                "feedbackDiv": fb_div,
                "ceilingBps": ceil_bps,
                "seedDc": seed_dc,
                "seedAmp": seed_amp,
            }
        )

    wiring_entity = str(attrs.get("wiringEntity", "")).strip()
    if wiring_entity:
        _assert_brick_exists(wiring_entity, f"SYSTEM '{sys_id}' wiringEntity", 1)

    core_bundle = REPO_ROOT / "web" / "dqf_core.js"
    node_payload = json.dumps({"jobs": node_jobs, "wiringEntity": wiring_entity, "c8A": c8_a, "c8B": c8_b})
    node_runner = (
        f"const cfg = {node_payload};\n"
        f"if ({'true' if core_bundle.is_file() else 'false'}) {{\n"
        f"  require({json.dumps(str(core_bundle.resolve()))});\n"
        "} else {\n"
        "  const fs = require('fs'), path = require('path');\n"
        f"  const root = {json.dumps(str(REPO_ROOT.resolve()))};\n"
        "  require(path.join(root, 'src', 'siso_bus.js'));\n"
        "  for (const f of ['z2_alu.js','prng_weyl.js','pll_stencil.js','lz62_bundle.js','l02_tape.js','music_core.js','rosetta_atoms.js','rosetta_seeds.js','rosetta_synth.js','ui_math_q64.js']) {\n"
        "    const p = path.join(root, 'src', f); if (fs.existsSync(p)) require(p);\n"
        "  }\n"
        "}\n"
        "const D = globalThis.DQF;\n"
        "if (cfg.wiringEntity) {\n"
        "  const aud = D.auditSignalWiring(cfg.wiringEntity, false);\n"
        "  if (!aud || !aud.ok || aud.entityCount < 1) { console.error('GATE_3W_FAIL:' + JSON.stringify(aud)); process.exit(2); }\n"
        "}\n"
        "const out = [];\n"
        "for (const j of cfg.jobs) {\n"
        "  const pPort = D.bindPort('tool.sys_verifier', j.plant, false);\n"
        "  const fwdFn = pPort.stepFwd || pPort.encode;\n"
        "  const revFn = pPort.stepRev || pPort.decode;\n"
        "  const d0 = pPort.datum();\n"
        "  const fw0 = fwdFn(d0);\n"
        "  const pCanon = (fw0 && typeof fw0 === 'object' && fw0.state !== undefined && fw0.receipt !== undefined) ? revFn(fw0) : revFn(fw0);\n"
        "  const loop = D.duplexOrbit('loop.' + j.id, { plant: j.plant, damper: j.damper, maxAmp: j.maxAmp, satCapA: j.satCapA, feedbackDiv: j.feedbackDiv });\n"
        "  let curPlant = pCanon;\n"
        "  let curDc = [0, 0];\n"
        "  const ring8 = [0, 0, 0, 0, 0, 0, 0, 0];\n"
        "  const evicted = new Int32Array(j.ticks);\n"
        "  const receipts = [];\n"
        "  let peakLoad = 0;\n"
        "  const span = 2 * j.maxAmp + 1;\n"
        "  for (let t = 0; t < j.ticks; t++) {\n"
        "    const ampIn = D.cleanZero(((t * 5 + Math.abs(j.seedAmp)) % span) - j.maxAmp);\n"
        "    const stp = loop.stepFwd({ plantState: curPlant, dc: curDc, amp: ampIn });\n"
        "    const oldAmp = ring8[t & 7];\n"
        "    ring8[t & 7] = stp.receipt.amp;\n"
        "    evicted[t] = oldAmp;\n"
        "    const winA = D.cleanZero(stp.state.dc[0] - cfg.c8A * oldAmp);\n"
        "    const winB = D.cleanZero(stp.state.dc[1] - cfg.c8B * oldAmp);\n"
        "    if (Math.abs(winA) > 8388607 || Math.abs(winB) > 8388607) { console.error('RAIL_BREACH:' + j.id + ':tick=' + t); process.exit(3); }\n"
        "    const winLoad = Math.min(10000, Math.trunc((Math.abs(winA) * 4142) / j.satCapA));\n"
        "    if (winLoad > j.ceilingBps) { console.error('PRELOAD_BREACH:' + j.id + ':tick=' + t + ':load=' + winLoad); process.exit(3); }\n"
        "    if (winLoad > peakLoad) peakLoad = winLoad;\n"
        "    receipts.push(stp.receipt);\n"
        "    curPlant = stp.state.plantState;\n"
        "    curDc = [winA, winB];\n"
        "  }\n"
        "  for (let r = j.ticks - 1; r >= 0; r--) {\n"
        "    const dcPre = [D.cleanZero(curDc[0] + cfg.c8A * evicted[r]), D.cleanZero(curDc[1] + cfg.c8B * evicted[r])];\n"
        "    const prev = loop.stepRev({ state: { plantState: curPlant, dc: dcPre }, receipt: receipts[r] });\n"
        "    curPlant = prev.plantState;\n"
        "    curDc = prev.dc;\n"
        "  }\n"
        "  if (!D.deepEq(curPlant, pCanon) || curDc[0] !== 0 || curDc[1] !== 0) { console.error('REWIND_DRIFT:' + j.id); process.exit(4); }\n"
        "  out.push({ id: j.id, ticks: j.ticks, peakLoadBps: peakLoad, rewindDeltaLsb: 0 });\n"
        "}\n"
        "console.log(JSON.stringify(out));\n"
    )
    s_proc = subprocess.run(
        ["node", "-e", node_runner],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if s_proc.returncode != 0:
        raise DqfCompileError(
            f"{src_file}: SYSTEM '{sys_id}' live duplexOrbit / Gate 3W proof failed:\n{(s_proc.stderr or s_proc.stdout).strip()}"
        )
    orbit_receipts = json.loads(s_proc.stdout.strip() or "[]")
    return {
        "pageCrossLocked": page_verified,
        "busBudgetsVerified": len(bus_list),
        "seriesChainsVerified": len(ast.get("seriesChains", [])),
        "parallelGroupsVerified": len(par_groups),
        "duplexOrbitsVerified": orbit_receipts,
    }


def verify_cartridge_against_rosetta(
    ast: Dict[str, Any],
    base_dir: pathlib.Path,
    peer_carts: Optional[Sequence[Dict[str, Any]]] = None,
    shared_spectra: Optional[Sequence[Dict[str, Any]]] = None,
) -> Dict[str, Any]:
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

    # 4. `$ becklin` Conservation, `- DIVERGE` Reversible Layer Fence & v3 AST Validation
    chamber_arities: Dict[str, Tuple[int, int]] = {
        al: (len(rc["ast"]["bulkheadIn"]["pins"]), len(rc["ast"]["bulkheadOut"]["pins"]))
        for al, rc in resolved_chambers
    }
    spectra_names = frozenset(sp["name"] for sp in ast["spectra"])

    if ast.get("initStmts"):
        validate_v3_stmts_against_cartridge(ast["initStmts"], src_file, brick_id, chamber_arities, spectra_names)

    for grad in ast["gradients"]:
        role = str(grad["attrs"].get("role", "diverge_view"))
        is_reversible = role in ("reversible_fwd", "reversible_rev", "bijective_codec")
        for step in grad["steps"]:
            if is_reversible and layer <= 2 and step["opKw"] == "DIVERGE":
                raise DqfCompileError(
                    f"{src_file}:{step['line']}: forbidden `- DIVERGE` step inside reversible gradient '{grad['name']}' at layer {layer} (ORBITAL-DUPLEX)"
                )
            if "stmts" in step:
                validate_v3_stmts_against_cartridge(step["stmts"], src_file, brick_id, chamber_arities, spectra_names)
            else:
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

    for brk in ast["breakers"]:
        for sblk in brk.get("runtimeStmtBlocks", []):
            validate_v3_stmts_against_cartridge(sblk, src_file, brick_id, chamber_arities, spectra_names)

    # 4B. Step A Bidirectional Hot-Path Chamber Liveness Fence (live_fwd >= 1 and live_rev >= 1 per MOUNT_BASE)
    if resolved_chambers:
        live_fwd_counts: Dict[str, int] = {al: 0 for al, _rc in resolved_chambers}
        live_rev_counts: Dict[str, int] = {al: 0 for al, _rc in resolved_chambers}

        def _count_live_expr(enode: Dict[str, Any] | None) -> None:
            if not enode or not isinstance(enode, dict):
                return
            ek = enode.get("kind")
            if ek == "intrinsic":
                fn_i = enode.get("fn")
                i_args = enode.get("args", [])
                if fn_i in ("STEP_CHAMBER_FWD", "STEP_BUS_FWD", "CHAMBER_BLOCK_FWD") and i_args:
                    al_ref = i_args[0].get("alias")
                    if al_ref in live_fwd_counts:
                        live_fwd_counts[al_ref] += 1
                elif fn_i in ("STEP_CHAMBER_REV", "STEP_BUS_REV", "CHAMBER_BLOCK_REV") and i_args:
                    al_ref = i_args[0].get("alias")
                    if al_ref in live_rev_counts:
                        live_rev_counts[al_ref] += 1
                for sub in i_args:
                    _count_live_expr(sub)
                return
            for val in enode.values():
                if isinstance(val, dict):
                    _count_live_expr(val)
                elif isinstance(val, list):
                    for item in val:
                        if isinstance(item, dict):
                            _count_live_expr(item)
                        elif isinstance(item, tuple) and len(item) == 2 and isinstance(item[1], dict):
                            _count_live_expr(item[1])

        def _count_live_stmts(slist: List[Dict[str, Any]]) -> None:
            for st in slist:
                sk = st["kind"]
                if sk == "let":
                    _count_live_expr(st["expr"])
                elif sk == "set":
                    _count_live_expr(st["target"])
                    _count_live_expr(st["expr"])
                elif sk == "call_stmt":
                    _count_live_expr(st["expr"])
                elif sk == "if":
                    for c_e, b_s in st["branches"]:
                        _count_live_expr(c_e)
                        _count_live_stmts(b_s)
                    if st["elseBody"]:
                        _count_live_stmts(st["elseBody"])
                elif sk == "for":
                    _count_live_expr(st["start"])
                    _count_live_expr(st["end"])
                    if st["step"]:
                        _count_live_expr(st["step"])
                    _count_live_stmts(st["body"])
                elif sk == "while_bounded":
                    _count_live_expr(st["cond"])
                    _count_live_expr(st["cap"])
                    _count_live_stmts(st["body"])
                elif sk == "return" and st["expr"] is not None:
                    _count_live_expr(st["expr"])
                elif sk == "raise":
                    _count_live_expr(st["msg"])

        for grad in ast["gradients"]:
            for step in grad["steps"]:
                if "stmts" in step:
                    _count_live_stmts(step["stmts"])

        for al, _rc in resolved_chambers:
            lf = live_fwd_counts[al]
            lr = live_rev_counts[al]
            if lf < 1 or lr < 1:
                raise DqfCompileError(
                    f"{src_file}: MOUNT_BASE '{al}' on '{brick_id}' violates bidirectional hot-path liveness "
                    f"(live_fwd={lf}, live_rev={lr}; both must be >= 1 in `> gradient` blocks, ORBITAL-DUPLEX)"
                )

    # 4C. Native DQF Orbital Execution Laws & Zero-Slack Legacy DSP Ratchet (`ORB-01..09`)
    orb_receipt = enforce_orbital_cartridge_laws(ast)

    # 4D. Compile-Time Cross-Port `/ wedge` & `~ spectrum` Schema Typechecker (`CLASS-65`)
    port_type_receipt = enforce_cross_port_and_spectrum_types(
        ast,
        peer_carts=peer_carts,
        shared_spectra=shared_spectra,
    )

    # 5. Execute Compile-Time `! breaker` Rosetta.txt & Chamber Round-Trip Proofs
    proof_receipts: Dict[str, Any] = {}
    if orb_receipt.get("strictOrbital"):
        proof_receipts["strictOrbitalLaws"] = "ORB-01..09_CLEAN"
    if port_type_receipt["checkedPortCalls"] > 0 or port_type_receipt["checkedSpectrumLiterals"] > 0:
        proof_receipts["portTypeChecks"] = port_type_receipt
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
# SECTION 6B: NATIVE DQF ORBITAL EXECUTION LAWS & LEGACY RATCHET (`ORB-01..09`)
# ============================================================================

# Exact 0-headroom measured baseline across pre-existing cartridges ("Subtract Before Adding").
# Every unlisted brick, every `strictOrbital: true` brick, and every `src/dqf/orbital/*.dqf`
# clean-room brick has an unconditional ceiling of 0.
FROZEN_LEGACY_DSP_RATCHET: Dict[str, int] = {
    "dqf.acoustic_unplugged": 15,
    "dqf.air_s17": 1,
    "dqf.ambient_loop": 2,
    "dqf.base_glottis": 3,
    "dqf.base_membrane": 3,
    "dqf.base_plate": 24,
    "dqf.base_string": 2,
    "dqf.bronze_cymbal_l2": 8,
    "dqf.chamber_rock_palette": 16,
    "dqf.chord_progression": 2,
    "dqf.cymbal_cartridge": 26,
    "dqf.dc_manifold": 0,
    "dqf.dc_manifold_orbit": 0,
    "dqf.distortion_cartridge": 0,
    "dqf.drum_shell_snare_l2": 4,
    "dqf.env_persona": 0,
    "dqf.env_persona_orbit": 0,
    "dqf.env_s20": 6,
    "dqf.fourier_synth": 4,
    "dqf.fx_rack": 17,
    "dqf.guitar_arranger": 17,
    "dqf.guitar_tab": 3,
    "dqf.guitar_waveguide": 4,
    "dqf.harmony_solo": 1,
    "dqf.kinematic_lexicon": 6,
    "dqf.kinematic_twin": 0,
    "dqf.l02_tape": 1,
    "dqf.l12_amp_cabinet": 6,
    "dqf.lead_vocal": 4,
    "dqf.macro_song_form": 1,
    "dqf.midi_ji": 2,
    "dqf.music_core": 2,
    "dqf.music_lattice": 51,
    "dqf.nafrho": 10,
    "dqf.orbital_band_field": 1,
    "dqf.orbital_song": 34,
    "dqf.orbital_wave_transducer": 2,
    "dqf.osc_rotor": 15,
    "dqf.poly_string_deck": 4,
    "dqf.pressure_timelapse": 0,
    "dqf.prng_weyl": 2,
    "dqf.problem_solver": 0,
    "dqf.q64_canvas": 1,
    "dqf.reckless_sculptor": 0,
    "dqf.reckless_sculptor_orbit": 0,
    "dqf.ref_amp": 1,
    "dqf.rosetta_synth": 40,
    "dqf.s20_damper": 2,
    "dqf.s26_timber_room": 8,
    "dqf.s31_band_turnaround": 8,
    "dqf.sfx_cartridge": 12,
    "dqf.sieve_kitter": 15,
    "dqf.style_harvester": 11,
    "dqf.sub_dual_decay": 3,
    "dqf.sub_periodic_attack": 5,
    "dqf.sub_periodic_sustain": 4,
    "dqf.sub_transient_air": 1,
    "dqf.synchro_gear_frame": 6,
    "dqf.synchro_transmission": 2,
    "dqf.tone_forge": 9,
    "dqf.ui_math_q64": 4,
    "dqf.ui_q64_trig": 2,
    "dqf.variation_gravity": 0,
    "dqf.vocal_coach": 2,
    "dqf.vocal_harmonics": 5,
    "dqf.vocal_tract_l2": 4,
    "dqf.writers_room": 0,
    "z2.p0_quadrature": 2,
}

_ORB_LOSSY_IIR_DIFF_RE = re.compile(
    r"\b([A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]+\])?)\s*(?:[+\-]=\s*|(?:\=\s*\(*\s*\1\s*[+\-]\s*))\(*\s*"
    r"(?:floorDivPow2V3|truncDivV3|floorDivPosV3|floorShr1)\s*\([^;\n]*-\s*\1\b"
)
_ORB_LOSSY_IIR_BLEND_RE = re.compile(
    r"(?:floorDivPow2V3|truncDivV3|floorDivPosV3)\s*\([\s(]*[A-Za-z0-9_.\[\]()+\-* ]+\*\s*\d+[\s)]*\+\s*\(*"
    r"[A-Za-z0-9_.\[\]()+\-* ]+\*\s*\d+[\s)]*,\s*(?:16|32|64|128|256|512|1024|2048|4096|8192|10000|16384)\s*\)"
)
_ORB_INLINE_AGC_RE = re.compile(r"\b(?:targetCeil|srcPeak|lift10|pickCrest20)\b")
_ORB_STMT_KINDS = frozenset(
    {"let", "set", "if", "for", "while_bounded", "call_stmt", "return", "try", "raise", "assert", "break", "continue"}
)


def is_strict_orbital_cartridge(ast: Dict[str, Any]) -> bool:
    attrs = ast.get("attrs", {})
    src_posix = pathlib.Path(str(ast.get("sourceFile", ""))).as_posix()
    return bool(attrs.get("strictOrbital", False)) or ("/orbital/" in src_posix)


def enforce_orbital_cartridge_laws(ast: Dict[str, Any]) -> Dict[str, Any]:
    src_file = str(ast.get("sourceFile", "<memory>"))
    bid = str(ast["brickId"])
    attrs = ast.get("attrs", {})
    is_strict = is_strict_orbital_cartridge(ast)
    incline_names = {inc["name"] for inc in ast.get("inclines", [])}
    wedge_aliases = {w["alias"] for w in ast.get("wedges", []) if w.get("bindKind") == "port"}
    findings: List[str] = []
    grad_port_ops: Dict[Tuple[str, str], set[str]] = {}

    primaries: set[str] = set()
    for g in ast.get("gradients", []):
        gattrs = g["attrs"]
        g_params: set[str] = set()
        if isinstance(gattrs.get("inParam"), str):
            g_params.add(gattrs["inParam"])
        if isinstance(gattrs.get("params"), list):
            for p_nm in gattrs["params"]:
                if isinstance(p_nm, str):
                    g_params.add(p_nm)

        local_decls: set[str] = set()

        def _collect_local_decls(slist: List[Dict[str, Any]]) -> None:
            for st_node in slist:
                sk_n = st_node.get("kind")
                if sk_n == "let" and st_node["name"] not in g_params:
                    local_decls.add(str(st_node["name"]))
                elif sk_n == "for" and st_node["var"] not in g_params:
                    local_decls.add(str(st_node["var"]))
                for sv in st_node.values():
                    if isinstance(sv, list):
                        if sv and isinstance(sv[0], dict) and sv[0].get("kind") in _ORB_STMT_KINDS:
                            _collect_local_decls(sv)
                        else:
                            for it in sv:
                                if isinstance(it, tuple) and len(it) == 2 and isinstance(it[1], list):
                                    _collect_local_decls(it[1])

        for step_d in g["steps"]:
            if "stmts" in step_d:
                _collect_local_decls(step_d["stmts"])

        declared_so_far: set[str] = set(g_params)

        def _check_lex_expr(en: Any, g_nm: str) -> None:
            if not isinstance(en, dict):
                return
            if en.get("kind") == "var":
                vn = str(en.get("name", ""))
                if vn in local_decls and vn not in declared_so_far:
                    raise DqfCompileError(
                        f"{src_file}: [CLASS-65 LEXICAL LET FIREWALL] gradient '{bid}.{g_nm}' references local "
                        f"'{vn}' before its LET/FOR declaration (JS var-hoisting undefined/NaN hazard)."
                    )
            for ev in en.values():
                if isinstance(ev, dict):
                    _check_lex_expr(ev, g_nm)
                elif isinstance(ev, list):
                    for eit in ev:
                        if isinstance(eit, dict):
                            _check_lex_expr(eit, g_nm)

        def _check_lex_stmts(slist: List[Dict[str, Any]], g_nm: str) -> None:
            for st_node in slist:
                sk_n = st_node.get("kind")
                if sk_n == "let":
                    _check_lex_expr(st_node.get("expr"), g_nm)
                    declared_so_far.add(str(st_node["name"]))
                elif sk_n == "set":
                    _check_lex_expr(st_node.get("target"), g_nm)
                    _check_lex_expr(st_node.get("expr"), g_nm)
                elif sk_n == "call_stmt":
                    _check_lex_expr(st_node.get("expr"), g_nm)
                elif sk_n == "if":
                    for c_e, b_s in st_node.get("branches", []):
                        _check_lex_expr(c_e, g_nm)
                        _check_lex_stmts(b_s, g_nm)
                    if st_node.get("elseBody") is not None:
                        _check_lex_stmts(st_node["elseBody"], g_nm)
                elif sk_n == "for":
                    _check_lex_expr(st_node.get("start"), g_nm)
                    _check_lex_expr(st_node.get("end"), g_nm)
                    if st_node.get("step") is not None:
                        _check_lex_expr(st_node["step"], g_nm)
                    declared_so_far.add(str(st_node["var"]))
                    _check_lex_stmts(st_node.get("body", []), g_nm)
                elif sk_n == "while_bounded":
                    _check_lex_expr(st_node.get("cond"), g_nm)
                    _check_lex_expr(st_node.get("cap"), g_nm)
                    _check_lex_stmts(st_node.get("body", []), g_nm)
                elif sk_n == "return":
                    if st_node.get("expr") is not None:
                        _check_lex_expr(st_node["expr"], g_nm)
                elif sk_n == "raise":
                    _check_lex_expr(st_node.get("msg"), g_nm)
                elif sk_n == "assert":
                    _check_lex_expr(st_node.get("cond"), g_nm)
                    _check_lex_expr(st_node.get("msg"), g_nm)
                elif sk_n == "try":
                    _check_lex_stmts(st_node.get("tryBody") or [], g_nm)
                    if st_node.get("errVar"):
                        declared_so_far.add(str(st_node["errVar"]))
                    _check_lex_stmts(st_node.get("catchBody") or [], g_nm)

        for step_c in g["steps"]:
            if "stmts" in step_c:
                _check_lex_stmts(step_c["stmts"], g["name"])

        pr = gattrs.get("primary")
        pr_list = pr if isinstance(pr, list) else ([pr] if isinstance(pr, str) else [])
        primaries.update(pr_list)
        if is_strict and gattrs.get("export", True) and not pr_list:
            findings.append(
                f"ORB-08 ({bid}.{g['name']}): strictOrbital brick exports non-primary `.ops` helper '{g['name']}'; "
                "mark internal helpers `export: false` and expose only pin-level datum/stepFwd/stepRev/encode/decode."
            )

    if is_strict:
        kind_str = str(attrs.get("kind", "stepper"))
        has_stepper = ("stepFwd" in primaries) and ("stepRev" in primaries)
        has_codec = (("encode" in primaries) and ("decode" in primaries)) or bool(ast.get("lattice"))
        if kind_str in ("stepper", "duplex") and not has_stepper:
            findings.append(
                f"ORB-01 ({bid}): strictOrbital {kind_str} brick must declare paired `primary: \"stepFwd\"` and `primary: \"stepRev\"` gradients."
            )
        elif not has_stepper and not has_codec:
            findings.append(
                f"ORB-01 ({bid}): strictOrbital brick must expose paired (stepFwd & stepRev) or (encode & decode)."
            )

    def _walk_expr(enode: Any, gname: str, role: str) -> None:
        if not isinstance(enode, dict):
            return
        ek = enode.get("kind")
        if ek == "intrinsic" and enode.get("fn") == "NEW_I32" and role == "diverge_view":
            findings.append(
                f"ORB-01 ({bid}.{gname}): allocates batch `NEW_I32` buffer inside `diverge_view`; model wave/signal evolution via `stepFwd`/`stepRev`."
            )
        if ek == "call":
            callee = enode.get("callee")
            if isinstance(callee, dict) and callee.get("kind") == "prop":
                prop = callee.get("prop")
                obj = callee.get("obj")
                if isinstance(obj, dict) and obj.get("kind") == "var" and obj.get("name") in wedge_aliases:
                    if prop in ("encode", "decode"):
                        grad_port_ops.setdefault((gname, str(obj["name"])), set()).add(str(prop))
                elif (
                    isinstance(obj, dict)
                    and obj.get("kind") == "prop"
                    and obj.get("prop") == "ops"
                    and isinstance(obj.get("obj"), dict)
                    and obj["obj"].get("kind") == "var"
                    and obj["obj"].get("name") in wedge_aliases
                ):
                    if isinstance(prop, str) and (prop.startswith("encode") or prop.startswith("decode")):
                        tag = "encode" if prop.startswith("encode") else "decode"
                        grad_port_ops.setdefault((gname, str(obj["obj"]["name"])), set()).add(tag)
        for v in enode.values():
            if isinstance(v, dict):
                _walk_expr(v, gname, role)
            elif isinstance(v, list):
                for it in v:
                    if isinstance(it, dict):
                        _walk_expr(it, gname, role)

    def _walk_stmts(stmts: List[Dict[str, Any]], gname: str, role: str) -> None:
        for idx in range(len(stmts) - 1):
            s0, s1 = stmts[idx], stmts[idx + 1]
            e0 = s0.get("expr") if s0["kind"] in ("call_stmt", "let", "set") else None
            e1 = s1.get("expr") if s1["kind"] in ("call_stmt", "let", "set") else None
            if (
                isinstance(e0, dict)
                and e0.get("kind") == "intrinsic"
                and e0.get("fn") == "CHAMBER_BLOCK_FWD"
                and isinstance(e1, dict)
                and e1.get("kind") == "intrinsic"
                and e1.get("fn") == "CHAMBER_BLOCK_REV"
            ):
                a0 = e0["args"][0].get("alias") if e0.get("args") else ""
                a1 = e1["args"][0].get("alias") if e1.get("args") else ""
                if a0 and a0 == a1:
                    findings.append(
                        f"ORB-03 ({bid}.{gname}): cosmetic back-to-back CHAMBER_BLOCK_FWD + CHAMBER_BLOCK_REV identity no-op on '{a0}'."
                    )
        for st in stmts:
            if st["kind"] == "set":
                root = st["target"]
                while isinstance(root, dict) and root.get("kind") in ("index", "prop"):
                    root = root.get("obj")
                if isinstance(root, dict) and root.get("kind") == "var" and root.get("name") in incline_names:
                    findings.append(
                        f"ORB-06 ({bid}.{gname}): mutates module-level `^ incline` constant '{root['name']}' (violates referential transparency)."
                    )
            for val in st.values():
                if isinstance(val, list):
                    if val and isinstance(val[0], dict) and val[0].get("kind") in _ORB_STMT_KINDS:
                        _walk_stmts(val, gname, role)
                    else:
                        for item in val:
                            if isinstance(item, tuple) and len(item) == 2 and isinstance(item[1], list):
                                _walk_stmts(item[1], gname, role)
                            elif isinstance(item, dict):
                                _walk_expr(item, gname, role)
                elif isinstance(val, dict):
                    _walk_expr(val, gname, role)

    wb = [0]
    grad_js_lines: List[str] = []
    for g in ast.get("gradients", []):
        gname = g["name"]
        role = str(g["attrs"].get("role", "diverge_view"))
        for step in g["steps"]:
            if "stmts" in step:
                _walk_stmts(step["stmts"], gname, role)
                grad_js_lines.extend(emit_v3_stmts_js(step["stmts"], bid, "", wb))
    js_body = "\n".join(grad_js_lines)

    for (gname, walias), ops_seen in grad_port_ops.items():
        if "decode" in ops_seen and "encode" in ops_seen:
            findings.append(
                f"ORB-09 ({bid}.{gname}): decodes and re-encodes sibling port '{walias}' XX1 patch token (opaque patch hijack)."
            )
    for m in _ORB_LOSSY_IIR_DIFF_RE.finditer(js_body):
        findings.append(f"ORB-02 ({bid}): irreversible 1-pole difference IIR on '{m.group(1)}' (use [S20] or det==1 [S27]+[S38]).")
    for _m in _ORB_LOSSY_IIR_BLEND_RE.finditer(js_body):
        findings.append(f"ORB-02 ({bid}): irreversible weighted-average integer IIR blend.")
    for m in _ORB_INLINE_AGC_RE.finditer(js_body):
        findings.append(f"ORB-04 ({bid}): inline peak-normalizer AGC / sustain lifter '{m.group(0)}' (use passive [L01] unity taps).")

    if is_strict:
        non_empty_code_lines = [ln for ln in grad_js_lines if ln.strip() and not ln.strip().startswith("/*")]
        if len(non_empty_code_lines) > 350:
            raise DqfCompileError(
                f"{src_file}: [ORB-COMPLEXITY-CAP] strictOrbital brick '{bid}' has {len(non_empty_code_lines)} "
                "compiled gradient lines (max 350); decompose into stacked SISO sub-orbits."
            )

    allowed_debt = 0 if is_strict else FROZEN_LEGACY_DSP_RATCHET.get(bid, 0)
    if len(findings) > allowed_debt:
        raise DqfCompileError(
            f"{src_file}: [! DQF ORBITAL ARCHITECTURE BREAKER] '{bid}' has {len(findings)} orbital-law violation(s) "
            f"(frozen ratchet ceiling = {allowed_debt}; Subtract Before Adding!). First violation: {findings[0]}"
        )
    return {"strictOrbital": is_strict, "findings": len(findings), "ceiling": allowed_debt}


_AUDIO_SIDE_DOOR_OP_RE = re.compile(
    r"(?:Int24|Int16|Q10|Q14|Pcm|Stereo|Mono|^render|^synth|^process|^stepBus|^applyToneMatch|^mix)",
    re.IGNORECASE,
)
_SAMPLE_LOOP_BOUND_RE = re.compile(
    r"\b(?:nSamples|durSmp|nTot|totalSamples|slabLen|nFrames|pcmL|pcmR|railA|railB|tap1|tap2|tap3|outBuf|outL|outR)\b"
)
_XX1_PATCH_FN_RE = re.compile(
    r"^(?:(encode|decode)(?:[A-Z][A-Za-z0-9_]*)?|(packPatchHex|unpackAndHealPatchHex|unpackAndHealStyleHex|healVx1Hex|deriveQuietVerseCode|deriveGaloisRightWallCode))$"
)


_XRAY_UNCARRIED_IIR_DIFF_RE = re.compile(
    r"\b([A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]+\])?)\s*(?:[+\-]=\s*|(?:\=\s*\(*\s*\1\s*[+\-]\s*))\(*\s*"
    r"(?:cleanZero\s*\(\s*)*(?:floorDivPow2V3|truncDivV3|floorDivPosV3|floorShr1|Math\.trunc)\s*\([^;\n]*-\s*\1\b"
)


def _expr_mentions_alias_ops(enode: Any, wedge_map: Dict[str, str]) -> Optional[str]:
    """If expression binds `<wedgeAlias>.ops` (directly or via ternary), returns `<wedgeAlias>`."""
    if not isinstance(enode, dict):
        return None
    ek = enode.get("kind")
    if (
        ek in ("member", "prop")
        and enode.get("prop") == "ops"
        and isinstance(enode.get("obj"), dict)
        and enode["obj"].get("kind") == "var"
        and enode["obj"].get("name") in wedge_map
    ):
        return str(enode["obj"]["name"])
    for v in enode.values():
        if isinstance(v, dict):
            hit = _expr_mentions_alias_ops(v, wedge_map)
            if hit:
                return hit
        elif isinstance(v, list):
            for it in v:
                if isinstance(it, dict):
                    hit = _expr_mentions_alias_ops(it, wedge_map)
                    if hit:
                        return hit
    return None


def _expr_has_sample_bound(enode: Any, bid: str) -> bool:
    if not isinstance(enode, dict):
        return False
    try:
        js_e = emit_v3_expr_js(enode, bid)
    except Exception:
        return False
    return bool(_SAMPLE_LOOP_BOUND_RE.search(js_e))


_XX1_PATCH_PORT_IDS_CACHE: Optional[set[str]] = None


def _get_xx1_patch_port_ids() -> set[str]:
    global _XX1_PATCH_PORT_IDS_CACHE
    if _XX1_PATCH_PORT_IDS_CACHE is not None:
        return _XX1_PATCH_PORT_IDS_CACHE
    ids: set[str] = {
        "dqf.distortion_cartridge",
        "dqf.fx_rack",
        "dqf.ref_amp",
        "dqf.fourier_synth",
        "dqf.voice_foundry",
        "dqf.rosetta_synth",
        "dqf.orbital_stacked_voice",
        "dqf.svt_bass",
        "dqf.guitar_waveguide",
        "dqf.tone_forge",
        "dqf.song_producer",
        "dqf.guitar_arranger",
        "dqf.synchro_transmission",
    }
    reg_p = REPO_ROOT / "lexicons" / "dqf_code_registry.json"
    if reg_p.is_file():
        try:
            reg_data = json.loads(reg_p.read_text(encoding="utf-8"))
            for entries in (reg_data.get("packs") or {}).values():
                if isinstance(entries, list):
                    for ent in entries:
                        if isinstance(ent, dict) and ent.get("brickId"):
                            ids.add(str(ent["brickId"]))
        except Exception:
            pass
    _XX1_PATCH_PORT_IDS_CACHE = ids
    return ids


def inspect_cartridge_wiring_xray(c_ast: Dict[str, Any]) -> Dict[str, Any]:
    """Static AST X-Ray & Rule-14 Encode-Sieve analyzer for a single CARTRIDGE AST."""
    bid = str(c_ast["brickId"])
    attrs = c_ast.get("attrs", {})
    is_strict = is_strict_orbital_cartridge(c_ast)
    orb_rec = enforce_orbital_cartridge_laws(c_ast)

    wedge_map: Dict[str, str] = {}
    optional_ports: List[str] = []
    required_ports: List[str] = []
    for r_p in attrs.get("requires", []) if isinstance(attrs.get("requires"), list) else []:
        rp_s = str(r_p)
        if rp_s not in required_ports:
            required_ports.append(rp_s)
    for o_p in attrs.get("optional", []) if isinstance(attrs.get("optional"), list) else []:
        op_s = str(o_p)
        if op_s not in optional_ports:
            optional_ports.append(op_s)

    for w in c_ast.get("wedges", []):
        if w.get("bindKind") == "port":
            al = str(w["alias"])
            tid = str(w["target"])
            wedge_map[al] = tid
            if w.get("optional"):
                if tid not in optional_ports and tid not in required_ports:
                    optional_ports.append(tid)
            else:
                if tid not in required_ports:
                    required_ports.append(tid)

    doc_obj = c_ast.get("doc", {}) if isinstance(c_ast.get("doc"), dict) else {}
    wiring_obj = doc_obj.get("wiring", {}) if isinstance(doc_obj.get("wiring"), dict) else {}
    doc_wiring_ports: List[str] = []
    for bus in wiring_obj.get("buses", []) if isinstance(wiring_obj.get("buses"), list) else []:
        if isinstance(bus, dict) and isinstance(bus.get("ports"), list):
            for bp in bus["ports"]:
                bps = str(bp)
                if bps and bps != bid and bps not in doc_wiring_ports:
                    doc_wiring_ports.append(bps)
    for ch in wiring_obj.get("chains", []) if isinstance(wiring_obj.get("chains"), list) else []:
        if isinstance(ch, dict) and isinstance(ch.get("stages"), list):
            for stg in ch["stages"]:
                if isinstance(stg, dict) and stg.get("port"):
                    sps = str(stg["port"])
                    if sps != bid and sps not in doc_wiring_ports:
                        doc_wiring_ports.append(sps)
    for pp in wiring_obj.get("patchPorts", []) if isinstance(wiring_obj.get("patchPorts"), list) else []:
        if isinstance(pp, dict) and pp.get("port"):
            pps = str(pp["port"])
            if pps != bid and pps not in doc_wiring_ports:
                doc_wiring_ports.append(pps)

    mounted_bases: Dict[str, str] = {}
    for mb in c_ast.get("mountedBases", []):
        mounted_bases[str(mb["alias"])] = str(mb["path"])

    pin_calls_by_port: Dict[str, Dict[str, int]] = {}
    ops_calls_by_port: Dict[str, Dict[str, int]] = {}
    breaker_ports_touched: set[str] = set()
    orb09_reaches: List[Dict[str, Any]] = []
    chamber_calls = {"stepFwd": 0, "stepRev": 0, "blockFwd": 0, "blockRev": 0}
    base_runtime_hits: Dict[str, int] = {ba: 0 for ba in mounted_bases}
    audio_grad_without_chamber: List[str] = []
    sample_loop_count = 0
    uncarried_iir_vars: List[str] = []
    l12_gradients: List[str] = []

    def _scan_scope(stmts_in: List[Dict[str, Any]], scope_name: str, is_breaker: bool, is_primary: bool) -> Tuple[int, int]:
        nonlocal sample_loop_count
        ops_alias_to_wedge: Dict[str, str] = {}
        grad_xx1_ops: Dict[str, set[str]] = {}
        local_chamber_hits = 0
        local_sample_loops = 0

        def _record_port_touch(tid: str, kind: str, method: str) -> None:
            if is_breaker:
                breaker_ports_touched.add(tid)
                return
            if kind == "pin":
                pm = pin_calls_by_port.setdefault(tid, {})
                pm[method] = pm.get(method, 0) + 1
            else:
                om = ops_calls_by_port.setdefault(tid, {})
                om[method] = om.get(method, 0) + 1
            mx = _XX1_PATCH_FN_RE.match(method)
            if mx:
                verb = mx.group(1) or mx.group(2) or method
                if verb.startswith("decode") or verb.startswith("unpack") or verb.startswith("heal"):
                    grad_xx1_ops.setdefault(tid, set()).add("decode")
                elif verb.startswith("encode") or verb.startswith("pack") or verb.startswith("derive"):
                    grad_xx1_ops.setdefault(tid, set()).add("encode")

        def _walk_e(en: Any) -> None:
            nonlocal local_chamber_hits
            if not isinstance(en, dict):
                return
            ek = en.get("kind")
            if ek == "intrinsic":
                fn = str(en.get("fn", ""))
                if fn in ("STEP_CHAMBER_FWD", "STEP_CHAMBER_REV", "CHAMBER_BLOCK_FWD", "CHAMBER_BLOCK_REV"):
                    b_al = str(en["args"][0].get("alias", "")) if en.get("args") and isinstance(en["args"][0], dict) else ""
                    if not is_breaker:
                        local_chamber_hits += 1
                        if b_al in base_runtime_hits:
                            base_runtime_hits[b_al] += 1
                        if fn == "STEP_CHAMBER_FWD":
                            chamber_calls["stepFwd"] += 1
                        elif fn == "STEP_CHAMBER_REV":
                            chamber_calls["stepRev"] += 1
                        elif fn == "CHAMBER_BLOCK_FWD":
                            chamber_calls["blockFwd"] += 1
                        elif fn == "CHAMBER_BLOCK_REV":
                            chamber_calls["blockRev"] += 1
            elif ek == "call":
                cal = en.get("callee")
                if isinstance(cal, dict) and cal.get("kind") in ("member", "prop"):
                    m_nm = str(cal.get("prop", ""))
                    obj = cal.get("obj")
                    if isinstance(obj, dict) and obj.get("kind") == "var":
                        v_nm = str(obj.get("name", ""))
                        if v_nm in wedge_map:
                            if m_nm in ("encode", "decode", "stepFwd", "stepRev", "datum"):
                                _record_port_touch(wedge_map[v_nm], "pin", m_nm)
                            else:
                                _record_port_touch(wedge_map[v_nm], "ops", m_nm)
                        elif v_nm in ops_alias_to_wedge:
                            _record_port_touch(wedge_map[ops_alias_to_wedge[v_nm]], "ops", m_nm)
                    elif (
                        isinstance(obj, dict)
                        and obj.get("kind") in ("member", "prop")
                        and obj.get("prop") == "ops"
                        and isinstance(obj.get("obj"), dict)
                        and obj["obj"].get("kind") == "var"
                        and obj["obj"].get("name") in wedge_map
                    ):
                        _record_port_touch(wedge_map[str(obj["obj"]["name"])], "ops", m_nm)
            for v in en.values():
                if isinstance(v, dict):
                    _walk_e(v)
                elif isinstance(v, list):
                    for it in v:
                        if isinstance(it, dict):
                            _walk_e(it)

        def _walk_s(slist: List[Dict[str, Any]]) -> None:
            nonlocal sample_loop_count, local_sample_loops
            for st in slist:
                sk = st.get("kind")
                if sk == "let":
                    hit_w = _expr_mentions_alias_ops(st.get("expr"), wedge_map)
                    if hit_w:
                        ops_alias_to_wedge[str(st["name"])] = hit_w
                elif sk == "for" and not is_breaker:
                    if _expr_has_sample_bound(st.get("end"), bid):
                        sample_loop_count += 1
                        local_sample_loops += 1
                elif sk == "while_bounded" and not is_breaker:
                    if _expr_has_sample_bound(st.get("cond"), bid):
                        sample_loop_count += 1
                        local_sample_loops += 1
                for sv in st.values():
                    if isinstance(sv, list):
                        if sv and isinstance(sv[0], dict) and sv[0].get("kind") in _ORB_STMT_KINDS:
                            _walk_s(sv)
                        else:
                            for item in sv:
                                if isinstance(item, tuple) and len(item) == 2 and isinstance(item[1], list):
                                    _walk_s(item[1])
                                    if isinstance(item[0], dict):
                                        _walk_e(item[0])
                                elif isinstance(item, dict):
                                    _walk_e(item)
                    elif isinstance(sv, dict):
                        _walk_e(sv)

        _walk_s(stmts_in)

        if not is_breaker:
            xx1_port_ids = _get_xx1_patch_port_ids()
            for tid, verbs in grad_xx1_ops.items():
                if tid == bid or tid not in xx1_port_ids:
                    continue
                if "decode" in verbs and "encode" in verbs:
                    orb09_reaches.append(
                        {"gradient": scope_name, "targetPort": tid, "kind": "ORB09_REWRITE", "ops": sorted(verbs)}
                    )
                elif "decode" in verbs and not is_primary and _AUDIO_SIDE_DOOR_OP_RE.search(scope_name):
                    orb09_reaches.append(
                        {"gradient": scope_name, "targetPort": tid, "kind": "FOREIGN_XX1_DECODE_IN_DSP", "ops": sorted(verbs)}
                    )
        return local_chamber_hits, local_sample_loops

    wb = [0]
    runtime_js_chunks: List[str] = []
    unbypassed_audio_callees: set[str] = set()
    linear_tap_callees: set[str] = set()
    for g in c_ast.get("gradients", []):
        gname = str(g["name"])
        gattrs = g.get("attrs", {})
        pr = gattrs.get("primary")
        is_prim = bool(pr)
        g_stmts: List[Dict[str, Any]] = []
        for step_d in g.get("steps", []):
            if "stmts" in step_d:
                g_stmts.extend(step_d["stmts"])
        pre_pins = {k: dict(v) for k, v in pin_calls_by_port.items()}
        pre_ops = {k: dict(v) for k, v in ops_calls_by_port.items()}
        c_hits, s_loops = _scan_scope(g_stmts, gname, is_breaker=False, is_primary=is_prim)
        if mounted_bases and s_loops > 0 and c_hits == 0 and _AUDIO_SIDE_DOOR_OP_RE.search(gname):
            audio_grad_without_chamber.append(gname)
        g_js = "\n".join(emit_v3_stmts_js(g_stmts, bid, "", wb))
        runtime_js_chunks.append(g_js)
        has_lin_tap_token = bool(re.search(r"\b(?:tapLinear|optLinearTap|linearTap)\b", g_js))
        for tid_p, pm_now in pin_calls_by_port.items():
            pm_old = pre_pins.get(tid_p, {})
            if any(m in ("stepFwd", "stepRev", "encode") and pm_now.get(m, 0) > pm_old.get(m, 0) for m in pm_now):
                if has_lin_tap_token:
                    linear_tap_callees.add(tid_p)
                else:
                    unbypassed_audio_callees.add(tid_p)
        for tid_o, om_now in ops_calls_by_port.items():
            om_old = pre_ops.get(tid_o, {})
            if any(_AUDIO_SIDE_DOOR_OP_RE.search(m) and om_now.get(m, 0) > om_old.get(m, 0) for m in om_now):
                if has_lin_tap_token:
                    linear_tap_callees.add(tid_o)
                else:
                    unbypassed_audio_callees.add(tid_o)
        if (
            re.search(r"(?:cushionL12|applyL12|FourBandCushion|MultiStageTube|ColdClipper)", gname, re.IGNORECASE)
            or "L12_KNEE" in g_js
        ):
            l12_gradients.append(gname)

    for brk in c_ast.get("breakers", []):
        b_stmts = brk.get("stmts", [])
        _scan_scope(b_stmts, f"!{brk.get('name', 'breaker')}", is_breaker=True, is_primary=False)

    full_runtime_js = "\n".join(runtime_js_chunks)
    for m_iir in _XRAY_UNCARRIED_IIR_DIFF_RE.finditer(full_runtime_js):
        vn = str(m_iir.group(1))
        if vn not in uncarried_iir_vars:
            uncarried_iir_vars.append(vn)
    uncarried_blend_cnt = len(list(_ORB_LOSSY_IIR_BLEND_RE.finditer(full_runtime_js)))
    uncarried_diff_cnt = len(list(_XRAY_UNCARRIED_IIR_DIFF_RE.finditer(full_runtime_js)))

    total_pin_calls = sum(sum(m.values()) for m in pin_calls_by_port.values())
    total_ops_calls = sum(sum(m.values()) for m in ops_calls_by_port.values())
    audio_side_door_calls = 0
    audio_side_doors: List[str] = []
    for tid, om in sorted(ops_calls_by_port.items()):
        for m_nm, cnt in sorted(om.items()):
            if _AUDIO_SIDE_DOOR_OP_RE.search(m_nm):
                audio_side_door_calls += cnt
                audio_side_doors.append(f"{tid}.ops.{m_nm}({cnt})")

    active_runtime_ports = set(pin_calls_by_port.keys()) | set(ops_calls_by_port.keys())
    all_declared_ports: List[str] = []
    for p_id in required_ports + optional_ports + doc_wiring_ports:
        if p_id and p_id != bid and p_id not in all_declared_ports:
            all_declared_ports.append(p_id)

    ghost_ports: List[str] = []
    verify_only_ports: List[str] = []
    for p_id in all_declared_ports:
        if p_id not in active_runtime_ports:
            if p_id in breaker_ports_touched:
                verify_only_ports.append(p_id)
            else:
                ghost_ports.append(p_id)

    unused_bases = [ba for ba, cnt in sorted(base_runtime_hits.items()) if cnt == 0]
    total_chamber_calls = sum(chamber_calls.values())

    return {
        "brickId": bid,
        "sourceFile": pathlib.Path(str(c_ast.get("sourceFile", ""))).as_posix(),
        "kind": str(attrs.get("kind", "stepper")),
        "socket": str(attrs.get("socket", "")),
        "strictOrbital": is_strict,
        "ratchetDebt": orb_rec["findings"],
        "ratchetCeiling": orb_rec["ceiling"],
        "totalPinCalls": total_pin_calls,
        "totalOpsCalls": total_ops_calls,
        "audioSideDoorCalls": audio_side_door_calls,
        "audioSideDoors": audio_side_doors,
        "pinCallsByPort": pin_calls_by_port,
        "opsCallsByPort": ops_calls_by_port,
        "declaredPorts": all_declared_ports,
        "ghostPorts": ghost_ports,
        "verifyOnlyPorts": verify_only_ports,
        "mountedBases": mounted_bases,
        "unusedBases": unused_bases,
        "chamberBypassGradients": audio_grad_without_chamber,
        "chamberCalls": chamber_calls,
        "totalChamberCalls": total_chamber_calls,
        "sampleLoopCount": sample_loop_count,
        "uncarriedIirCount": uncarried_diff_cnt + uncarried_blend_cnt,
        "uncarriedIirVars": uncarried_iir_vars,
        "orb09Reaches": orb09_reaches,
        "l12SaturationGradients": l12_gradients,
        "linearTapCallees": sorted(linear_tap_callees - unbypassed_audio_callees),
    }


def build_wiring_xray_report(sources: Optional[Sequence[pathlib.Path]] = None) -> Dict[str, Any]:
    target_files = list(sources) if sources else sorted((REPO_ROOT / "src" / "dqf").rglob("*.cart.dqf"))
    cart_reports: List[Dict[str, Any]] = []
    for fp in target_files:
        if not fp.is_file():
            continue
        u_ast = parse_dqf_file(fp, require_seal=True)
        t_kind = u_ast.get("tier")
        if t_kind == "cartridge":
            u_ast["sourceFile"] = str(fp.relative_to(REPO_ROOT).as_posix()) if str(REPO_ROOT) in str(fp.resolve()) else str(fp)
            cart_reports.append(inspect_cartridge_wiring_xray(u_ast))
        elif t_kind in ("package", "edge"):
            rel_s = str(fp.relative_to(REPO_ROOT).as_posix()) if str(REPO_ROOT) in str(fp.resolve()) else str(fp)
            for sub_c in u_ast.get("cartridges", []):
                sub_c["sourceFile"] = rel_s
                cart_reports.append(inspect_cartridge_wiring_xray(sub_c))

    by_id = {r["brickId"]: r for r in cart_reports}
    double_clip_seams: List[Dict[str, str]] = []
    for r in cart_reports:
        if not r["l12SaturationGradients"]:
            continue
        lin_bypassed = set(r.get("linearTapCallees", []))
        all_callees = set(r["pinCallsByPort"].keys()) | set(r["opsCallsByPort"].keys())
        for callee_id in sorted(all_callees):
            if callee_id in lin_bypassed:
                continue
            callee_rep = by_id.get(callee_id)
            if callee_rep and callee_rep["l12SaturationGradients"]:
                double_clip_seams.append(
                    {
                        "caller": r["brickId"],
                        "callerL12": ",".join(r["l12SaturationGradients"][:2]),
                        "callee": callee_id,
                        "calleeL12": ",".join(callee_rep["l12SaturationGradients"][:2]),
                    }
                )

    strict_cnt = sum(1 for r in cart_reports if r["strictOrbital"])
    tot_debt = sum(r["ratchetDebt"] for r in cart_reports)
    tot_pins = sum(r["totalPinCalls"] for r in cart_reports)
    tot_ops = sum(r["totalOpsCalls"] for r in cart_reports)
    tot_side = sum(r["audioSideDoorCalls"] for r in cart_reports)
    tot_ghosts = sum(len(r["ghostPorts"]) for r in cart_reports)
    tot_loops = sum(r["sampleLoopCount"] for r in cart_reports)
    tot_iirs = sum(r["uncarriedIirCount"] for r in cart_reports)
    tot_chambers = sum(r["totalChamberCalls"] for r in cart_reports)
    tot_orb09 = sum(len(r["orb09Reaches"]) for r in cart_reports)

    return {
        "schema": "DQF-WIRING-XRAY-V1",
        "cartridgeCount": len(cart_reports),
        "strictOrbitalCount": strict_cnt,
        "totalRatchetDebt": tot_debt,
        "totalPinCalls": tot_pins,
        "totalOpsCalls": tot_ops,
        "totalAudioSideDoorCalls": tot_side,
        "totalGhostPorts": tot_ghosts,
        "totalSampleLoops": tot_loops,
        "totalUncarriedIirs": tot_iirs,
        "totalChamberCallSites": tot_chambers,
        "totalOrb09Reaches": tot_orb09,
        "doubleClipSeams": double_clip_seams,
        "cartridges": cart_reports,
    }


def format_wiring_xray_text(rep: Dict[str, Any]) -> str:
    lines = [
        "=== DQF COMPILE-TIME SISO WIRING & CHEAT X-RAY (ORB-01..10 / Rule 14) ===",
        (
            f"Cartridges: {rep['cartridgeCount']} (strictOrbital={rep['strictOrbitalCount']}, legacyRatchetDebt={rep['totalRatchetDebt']}) | "
            f"PinCalls={rep['totalPinCalls']} vs .ops={rep['totalOpsCalls']} (audioSideDoors={rep['totalAudioSideDoorCalls']}) | "
            f"Chambers={rep['totalChamberCallSites']} vs SampleLoops={rep['totalSampleLoops']} | "
            f"UncarriedIIRs={rep['totalUncarriedIirs']} | GhostPorts={rep['totalGhostPorts']} | XX1Reaches={rep['totalOrb09Reaches']}"
        ),
        "-" * 116,
        f"{'Brick ID':<30} | {'Mode':<6} | {'Debt':>4} | {'Pin:Ops(Aud)':>14} | {'Chmb:Loop:IIR':>13} | Flags (Ghosts / Bypass / ORB-09 / L12)",
        "-" * 116,
    ]
    for r in rep["cartridges"]:
        has_signal = (
            r["ratchetDebt"] > 0
            or r["audioSideDoorCalls"] > 0
            or r["ghostPorts"]
            or r["unusedBases"]
            or r["chamberBypassGradients"]
            or r["orb09Reaches"]
            or r["strictOrbital"]
            or r["totalChamberCalls"] > 0
        )
        if not has_signal and rep["cartridgeCount"] > 20:
            continue
        mode_s = "STRICT" if r["strictOrbital"] else "LEGACY"
        po_s = f"{r['totalPinCalls']}:{r['totalOpsCalls']}({r['audioSideDoorCalls']})"
        cli_s = f"{r['totalChamberCalls']}:{r['sampleLoopCount']}:{r['uncarriedIirCount']}"
        flags: List[str] = []
        if r["ghostPorts"]:
            flags.append("ghost=" + ",".join(r["ghostPorts"]))
        if r["verifyOnlyPorts"]:
            flags.append("verifyOnly=" + ",".join(r["verifyOnlyPorts"]))
        if r["unusedBases"]:
            flags.append("unusedBase=" + ",".join(r["unusedBases"]))
        if r["chamberBypassGradients"]:
            flags.append("bypassChamber=" + ",".join(r["chamberBypassGradients"]))
        if r["orb09Reaches"]:
            flags.append(
                "xx1="
                + ",".join(f"{x['gradient']}->{x['targetPort']}[{x['kind']}]" for x in r["orb09Reaches"])
            )
        if r["l12SaturationGradients"]:
            flags.append("L12=" + ",".join(r["l12SaturationGradients"][:2]))
        flag_str = " | ".join(flags) if flags else "CLEAN"
        lines.append(f"{r['brickId']:<30} | {mode_s:<6} | {r['ratchetDebt']:>4} | {po_s:>14} | {cli_s:>13} | {flag_str}")
    if rep["doubleClipSeams"]:
        lines.append("-" * 116)
        lines.append("DOUBLE-CLIPPING [L12] SEAM CANDIDATES (CLASS-31 / CLASS-66):")
        for dc in rep["doubleClipSeams"]:
            lines.append(f"  - {dc['caller']} ({dc['callerL12']}) <-> {dc['callee']} ({dc['calleeL12']})")
    return "\n".join(lines)


_BRICK_TO_DQF_PATH_CACHE: Optional[Dict[str, pathlib.Path]] = None
_PORT_IFACE_CACHE: Dict[str, Dict[str, Any]] = {}
_HEADER_CART_ID_RE = re.compile(r"(?:^|\n)\s*CARTRIDGE\s+([A-Za-z0-9_.-]+)")
_HEADER_PACK_BID_RE = re.compile(r'(?:^|\n)\s*PACK\s+[A-Za-z0-9_.-]+\s*\([^)]*?\bbrickId\s*:\s*"([^"]+)"', re.DOTALL)


def extract_brick_port_interface(
    c_ast: Dict[str, Any],
    shared_spectra: Optional[Sequence[Dict[str, Any]]] = None,
) -> Dict[str, Any]:
    if c_ast.get("tier") == "pack":
        bid_p = str(c_ast.get("attrs", {}).get("brickId", ""))
        return {
            "brickId": bid_p,
            "strictOrbital": False,
            "pins": {"id", "kind", "doc", "ops", "verify", "datum", "encode", "decode"},
            "ops": {"DATA_ID", "BUNDLE_TAG16", "PACK_TAG16", "RAW_BYTES", "PACK_BYTES", "getPayload"},
            "pinSchemas": {},
            "opSchemas": {},
            "opArities": {"getPayload": 0},
        }

    bid = str(c_ast["brickId"])
    attrs = c_ast.get("attrs", {})
    lat = c_ast.get("lattice")
    spectra_by_name: Dict[str, Dict[str, bool]] = {}
    for sp_src in (list(shared_spectra or []) + list(c_ast.get("spectra", []))):
        sp_map = {str(sf["name"]): bool(sf["required"]) for sf in sp_src.get("fields", [])}
        sp_map.setdefault("frameTag", False)
        spectra_by_name[str(sp_src["name"])] = sp_map

    ops: set[str] = set()
    op_schemas: Dict[str, Dict[str, bool]] = {}
    op_arities: Dict[str, int] = {}

    m_bases = c_ast.get("mountedBases", [])
    if len(m_bases) == 1:
        ops.update({"stepBusFwd", "stepBusRev", "stepBlockFwd", "stepBlockRev", "inspectBus"})
    elif len(m_bases) > 1:
        for mb in m_bases:
            fn_slug = re.sub(r"[^a-zA-Z0-9_]", "_", str(mb["alias"]))
            ops.add(f"chamber_{fn_slug}")

    if c_ast.get("uiLayout"):
        ops.add("UI_LAYOUT_L01")

    for inc in c_ast.get("inclines", []):
        if inc.get("export"):
            ops.add(str(inc["name"]))

    pins: set[str] = {"id", "kind", "doc", "ops", "verify", "datum"}
    pin_schemas: Dict[str, Dict[str, bool]] = {}
    lat_schema: Optional[Dict[str, bool]] = None
    if lat:
        pfx = str(lat["prefix"])
        ops.update(
            {
                f"{pfx}_BASE",
                f"{pfx}_SPAN",
                "DATUM_CODE",
                "PRESETS",
                "packPatchHex",
                "unpackAndHealPatchHex",
                "getPresetById",
            }
        )
        if attrs.get("presetAlias"):
            ops.add(str(attrs["presetAlias"]))
        lat_schema = {str(f["name"]): False for f in lat.get("fields", [])}
        lat_schema["code"] = False
        lat_schema["frameTag"] = False
        pins.update({"encode", "decode"})
        pin_schemas["encode"] = lat_schema
        op_schemas["packPatchHex"] = lat_schema

    for grad in c_ast.get("gradients", []):
        gname = str(grad["name"])
        gattrs = grad["attrs"]
        in_schema_nm = str(gattrs.get("schema", ""))
        g_schema = spectra_by_name.get(in_schema_nm) if in_schema_nm else None
        raw_params = gattrs.get("params")
        max_arity = len(raw_params) if isinstance(raw_params, list) else 1
        if gattrs.get("export", True):
            exp_nm = str(gattrs.get("exportAs", gname))
            ops.add(exp_nm)
            op_arities[exp_nm] = max_arity
            if g_schema is not None:
                op_schemas[exp_nm] = g_schema
        prim_raw = gattrs.get("primary")
        prim_list = prim_raw if isinstance(prim_raw, list) else ([prim_raw] if isinstance(prim_raw, str) else [])
        for p_pin in prim_list:
            if p_pin in ("datum", "encode", "decode", "stepFwd", "stepRev"):
                pins.add(str(p_pin))
                if g_schema is not None:
                    pin_schemas[str(p_pin)] = g_schema
                elif p_pin == "encode" and not in_schema_nm:
                    pin_schemas.pop("encode", None)

    if isinstance(attrs.get("extraOps"), dict):
        for ek, ev in attrs["extraOps"].items():
            ek_s, ev_s = str(ek), str(ev)
            ops.add(ek_s)
            if ev_s in op_schemas:
                op_schemas[ek_s] = op_schemas[ev_s]
            if ev_s in op_arities:
                op_arities[ek_s] = op_arities[ev_s]

    if attrs.get("legacySelfProp"):
        ops.add(str(attrs["legacySelfProp"]))
    if isinstance(attrs.get("legacyCopyBrickProps"), list):
        for bp in attrs["legacyCopyBrickProps"]:
            ops.add(str(bp))
    if attrs.get("mirrorOpsOnBrick"):
        pins.update(ops)
    if isinstance(attrs.get("brickExtraOps"), dict):
        for bk in attrs["brickExtraOps"].keys():
            pins.add(str(bk))

    return {
        "brickId": bid,
        "strictOrbital": is_strict_orbital_cartridge(c_ast),
        "pins": pins,
        "ops": ops,
        "pinSchemas": pin_schemas,
        "opSchemas": op_schemas,
        "opArities": op_arities,
    }


def register_parsed_unit_port_interfaces(unit_ast: Dict[str, Any]) -> None:
    t_kind = unit_ast.get("tier")
    if t_kind == "pack":
        iface = extract_brick_port_interface(unit_ast)
        if iface["brickId"]:
            _PORT_IFACE_CACHE[iface["brickId"]] = iface
    elif t_kind == "cartridge":
        iface = extract_brick_port_interface(unit_ast)
        _PORT_IFACE_CACHE[iface["brickId"]] = iface
    elif t_kind in ("package", "edge"):
        sh_sp = unit_ast.get("spectra", [])
        for c_sub in unit_ast.get("cartridges", []):
            iface = extract_brick_port_interface(c_sub, shared_spectra=sh_sp)
            _PORT_IFACE_CACHE[iface["brickId"]] = iface


def _ensure_brick_to_dqf_path_index() -> Dict[str, pathlib.Path]:
    global _BRICK_TO_DQF_PATH_CACHE
    if _BRICK_TO_DQF_PATH_CACHE is not None:
        return _BRICK_TO_DQF_PATH_CACHE
    idx: Dict[str, pathlib.Path] = {}
    dqf_root = REPO_ROOT / "src" / "dqf"
    if dqf_root.is_dir():
        for p in sorted(dqf_root.rglob("*.dqf")):
            if p.name.endswith((".orbit.dqf", ".mod.dqf", ".base.dqf", ".page.dqf", ".sys.dqf", ".kernel.dqf")):
                continue
            txt = p.read_text(encoding="utf-8")
            for m_c in _HEADER_CART_ID_RE.finditer(txt):
                idx[m_c.group(1)] = p
            for m_p in _HEADER_PACK_BID_RE.finditer(txt):
                idx[m_p.group(1)] = p
    _BRICK_TO_DQF_PATH_CACHE = idx
    return idx


def resolve_brick_port_interface(
    target_id: str,
    peer_ifaces: Optional[Dict[str, Dict[str, Any]]] = None,
) -> Optional[Dict[str, Any]]:
    if peer_ifaces and target_id in peer_ifaces:
        return peer_ifaces[target_id]
    if target_id in _PORT_IFACE_CACHE:
        return _PORT_IFACE_CACHE[target_id]
    path_idx = _ensure_brick_to_dqf_path_index()
    t_path = path_idx.get(target_id)
    if t_path is None or not t_path.is_file():
        return None
    parsed = parse_dqf_file(t_path, require_seal=False)
    register_parsed_unit_port_interfaces(parsed)
    return _PORT_IFACE_CACHE.get(target_id)


def enforce_cross_port_and_spectrum_types(
    ast: Dict[str, Any],
    peer_carts: Optional[Sequence[Dict[str, Any]]] = None,
    shared_spectra: Optional[Sequence[Dict[str, Any]]] = None,
) -> Dict[str, int]:
    src_file = str(ast.get("sourceFile", "<memory>"))
    bid = str(ast["brickId"])
    is_mem_test = src_file.startswith("<test")

    peer_ifaces: Dict[str, Dict[str, Any]] = {}
    for pc in list(peer_carts or []) + [ast]:
        p_if = extract_brick_port_interface(pc, shared_spectra=shared_spectra)
        peer_ifaces[p_if["brickId"]] = p_if

    wedge_ifaces: Dict[str, Tuple[str, bool, Optional[Dict[str, Any]]]] = {}
    for w in ast.get("wedges", []):
        if w.get("bindKind") != "port":
            continue
        al = str(w["alias"])
        tgt = str(w["target"])
        opt = bool(w.get("optional", False))
        iface = resolve_brick_port_interface(tgt, peer_ifaces)
        if iface is None and not is_mem_test:
            raise DqfCompileError(
                f"{src_file}:{w['line']}: [CLASS-65 UNKNOWN WEDGE PORT] / wedge '{al}' binds unknown brick '{tgt}'."
            )
        wedge_ifaces[al] = (tgt, opt, iface)

    local_spectra: Dict[str, Dict[str, bool]] = {}
    for sp in list(shared_spectra or []) + list(ast.get("spectra", [])):
        sp_loc = {str(sf["name"]): bool(sf["required"]) for sf in sp.get("fields", [])}
        sp_loc.setdefault("frameTag", False)
        local_spectra[str(sp["name"])] = sp_loc
    local_grad_schemas: Dict[str, Dict[str, bool]] = {}
    local_ops_getters: Dict[str, str] = {}

    def _extract_ops_wedge(en: Any, ops_aliases: Dict[str, str]) -> Optional[str]:
        if not isinstance(en, dict):
            return None
        ek = en.get("kind")
        if ek == "var":
            return ops_aliases.get(str(en.get("name", "")))
        if ek in ("member", "prop") and en.get("prop") == "ops":
            obj = en.get("obj")
            if isinstance(obj, dict) and obj.get("kind") == "var" and str(obj.get("name", "")) in wedge_ifaces:
                return str(obj["name"])
        if ek == "bin" and en.get("op") in ("&&", "||"):
            r_w = _extract_ops_wedge(en.get("rhs"), ops_aliases)
            if r_w:
                return r_w
            return _extract_ops_wedge(en.get("lhs"), ops_aliases)
        if ek == "ternary":
            t_w = _extract_ops_wedge(en.get("then"), ops_aliases)
            f_w = _extract_ops_wedge(en.get("else"), ops_aliases)
            if t_w and (f_w is None or f_w == t_w):
                return t_w
            if f_w and t_w is None:
                return f_w
        if ek == "call":
            cal = en.get("callee")
            if isinstance(cal, dict) and cal.get("kind") == "var" and not en.get("args"):
                return local_ops_getters.get(str(cal.get("name", "")))
        return None

    for g in ast.get("gradients", []):
        gnm = str(g["name"])
        sch_nm = str(g["attrs"].get("schema", ""))
        if sch_nm and sch_nm in local_spectra:
            local_grad_schemas[gnm] = local_spectra[sch_nm]
        raw_p = g["attrs"].get("params")
        if isinstance(raw_p, list) and len(raw_p) == 0:
            for st_step in g.get("steps", []):
                stmts_g = st_step.get("stmts", [])
                if len(stmts_g) == 1 and stmts_g[0].get("kind") == "return":
                    w_ret = _extract_ops_wedge(stmts_g[0].get("expr"), {})
                    if w_ret:
                        local_ops_getters[gnm] = w_ret

    counts = {"checkedPortCalls": 0, "checkedSpectrumLiterals": 0}

    def _extract_obj_keysets(en: Any, var_shapes: Dict[str, List[set[str]]]) -> Optional[List[set[str]]]:
        if not isinstance(en, dict):
            return None
        ek = en.get("kind")
        if ek == "object":
            return [{str(k) for k, _v in en.get("entries", [])}]
        if ek == "ternary":
            ts = _extract_obj_keysets(en.get("then"), var_shapes)
            fs = _extract_obj_keysets(en.get("else"), var_shapes)
            if ts is not None and fs is not None:
                return ts + fs
            return None
        if ek == "var":
            vnm = str(en.get("name", ""))
            if vnm in var_shapes:
                return [set(s) for s in var_shapes[vnm]]
        return None

    def _validate_spectrum_arg(
        arg_expr: Any,
        schema_fields: Dict[str, bool],
        target_label: str,
        gname: str,
        ln: int,
        var_shapes: Dict[str, List[set[str]]],
    ) -> None:
        keysets = _extract_obj_keysets(arg_expr, var_shapes)
        if not keysets:
            return
        req_keys = [k for k, is_req in schema_fields.items() if is_req]
        for ks in keysets:
            counts["checkedSpectrumLiterals"] += 1
            unknown = sorted(k for k in ks if k not in schema_fields)
            if unknown:
                raise DqfCompileError(
                    f"{src_file}:{ln}: [CLASS-65 SPECTRUM PORT TYPECHECK] '{bid}.{gname}' passes foreign key "
                    f"'{unknown[0]}' to '{target_label}' (allowed ~ spectrum keys: {sorted(schema_fields.keys())})."
                )
            missing = [rk for rk in req_keys if rk not in ks]
            if missing:
                raise DqfCompileError(
                    f"{src_file}:{ln}: [CLASS-65 SPECTRUM PORT TYPECHECK] '{bid}.{gname}' omits required ~ spectrum key "
                    f"'{missing[0]}' in call to '{target_label}'."
                )

    def _scan_expr(
        en: Any,
        gname: str,
        ops_aliases: Dict[str, str],
        var_shapes: Dict[str, List[set[str]]],
    ) -> None:
        if not isinstance(en, dict):
            return
        ek = en.get("kind")
        ln = int(en.get("line", 0))

        if ek in ("member", "prop"):
            obj = en.get("obj")
            prop = str(en.get("prop", ""))
            if isinstance(obj, dict) and obj.get("kind") == "var":
                vname = str(obj.get("name", ""))
                if vname in wedge_ifaces:
                    tgt, is_opt, iface = wedge_ifaces[vname]
                    if iface is not None:
                        allowed_pins = set(iface["pins"]) | ({"get"} if is_opt else set())
                        if prop not in allowed_pins:
                            raise DqfCompileError(
                                f"{src_file}:{ln}: [CLASS-65 INVALID PORT PIN] '{bid}.{gname}' accesses '{vname}.{prop}', "
                                f"but '{tgt}' only exposes pins {sorted(allowed_pins)}."
                            )
                elif vname in ops_aliases:
                    w_al = ops_aliases[vname]
                    tgt, _is_opt, iface = wedge_ifaces[w_al]
                    if iface is not None and prop not in iface["ops"]:
                        raise DqfCompileError(
                            f"{src_file}:{ln}: [CLASS-65 DEAD PORT OPS] '{bid}.{gname}' accesses '{vname}.{prop}' "
                            f"(alias of '{w_al}.ops'), which is not exported by '{tgt}'."
                        )
            elif (
                isinstance(obj, dict)
                and obj.get("kind") in ("member", "prop")
                and obj.get("prop") == "ops"
                and isinstance(obj.get("obj"), dict)
                and obj["obj"].get("kind") == "var"
                and str(obj["obj"].get("name", "")) in wedge_ifaces
            ):
                w_al = str(obj["obj"]["name"])
                tgt, _is_opt, iface = wedge_ifaces[w_al]
                if iface is not None and prop not in iface["ops"]:
                    raise DqfCompileError(
                        f"{src_file}:{ln}: [CLASS-65 DEAD PORT OPS] '{bid}.{gname}' accesses '{w_al}.ops.{prop}', "
                        f"which is not exported by '{tgt}'."
                    )

        if ek == "call":
            cal = en.get("callee")
            c_args = en.get("args", [])
            if isinstance(cal, dict):
                ck = cal.get("kind")
                if ck == "var":
                    fn_nm = str(cal.get("name", ""))
                    if fn_nm in local_grad_schemas and c_args:
                        _validate_spectrum_arg(
                            c_args[0], local_grad_schemas[fn_nm], f"{bid}.{fn_nm}", gname, ln, var_shapes
                        )
                elif ck in ("member", "prop"):
                    prop = str(cal.get("prop", ""))
                    obj = cal.get("obj")
                    if isinstance(obj, dict) and obj.get("kind") == "var":
                        vname = str(obj.get("name", ""))
                        if vname in wedge_ifaces:
                            tgt, _is_opt, iface = wedge_ifaces[vname]
                            counts["checkedPortCalls"] += 1
                            if iface is not None and prop in iface["pinSchemas"] and c_args:
                                _validate_spectrum_arg(
                                    c_args[0], iface["pinSchemas"][prop], f"{tgt}.{prop}", gname, ln, var_shapes
                                )
                        elif vname in ops_aliases:
                            w_al = ops_aliases[vname]
                            tgt, _is_opt, iface = wedge_ifaces[w_al]
                            counts["checkedPortCalls"] += 1
                            if iface is not None:
                                if prop in iface["opArities"] and len(c_args) > iface["opArities"][prop]:
                                    raise DqfCompileError(
                                        f"{src_file}:{ln}: [CLASS-65 PORT ARITY MISMATCH] '{bid}.{gname}' passes "
                                        f"{len(c_args)} args to '{tgt}.ops.{prop}' (max {iface['opArities'][prop]})."
                                    )
                                if prop in iface["opSchemas"] and c_args:
                                    _validate_spectrum_arg(
                                        c_args[0], iface["opSchemas"][prop], f"{tgt}.ops.{prop}", gname, ln, var_shapes
                                    )
                    elif (
                        isinstance(obj, dict)
                        and obj.get("kind") in ("member", "prop")
                        and obj.get("prop") == "ops"
                        and isinstance(obj.get("obj"), dict)
                        and obj["obj"].get("kind") == "var"
                        and str(obj["obj"].get("name", "")) in wedge_ifaces
                    ):
                        w_al = str(obj["obj"]["name"])
                        tgt, _is_opt, iface = wedge_ifaces[w_al]
                        counts["checkedPortCalls"] += 1
                        if iface is not None:
                            if prop in iface["opArities"] and len(c_args) > iface["opArities"][prop]:
                                raise DqfCompileError(
                                    f"{src_file}:{ln}: [CLASS-65 PORT ARITY MISMATCH] '{bid}.{gname}' passes "
                                    f"{len(c_args)} args to '{tgt}.ops.{prop}' (max {iface['opArities'][prop]})."
                                )
                            if prop in iface["opSchemas"] and c_args:
                                _validate_spectrum_arg(
                                    c_args[0], iface["opSchemas"][prop], f"{tgt}.ops.{prop}", gname, ln, var_shapes
                                )

        for ev in en.values():
            if isinstance(ev, dict):
                _scan_expr(ev, gname, ops_aliases, var_shapes)
            elif isinstance(ev, list):
                for it in ev:
                    if isinstance(it, dict):
                        _scan_expr(it, gname, ops_aliases, var_shapes)
                    elif isinstance(it, tuple) and len(it) == 2 and isinstance(it[1], dict):
                        _scan_expr(it[1], gname, ops_aliases, var_shapes)

    def _scan_stmts(
        slist: List[Dict[str, Any]],
        gname: str,
        ops_aliases: Dict[str, str],
        var_shapes: Dict[str, List[set[str]]],
    ) -> None:
        for st in slist:
            sk = st.get("kind")
            if sk == "let":
                vnm = str(st["name"])
                ex = st.get("expr")
                _scan_expr(ex, gname, ops_aliases, var_shapes)
                w_al = _extract_ops_wedge(ex, ops_aliases)
                if w_al:
                    ops_aliases[vnm] = w_al
                else:
                    ops_aliases.pop(vnm, None)
                ks = _extract_obj_keysets(ex, var_shapes)
                if ks is not None:
                    var_shapes[vnm] = ks
                else:
                    var_shapes.pop(vnm, None)
            elif sk == "set":
                tgt_e = st.get("target")
                val_e = st.get("expr")
                _scan_expr(tgt_e, gname, ops_aliases, var_shapes)
                _scan_expr(val_e, gname, ops_aliases, var_shapes)
                if isinstance(tgt_e, dict):
                    tk = tgt_e.get("kind")
                    if tk == "var":
                        vnm = str(tgt_e["name"])
                        w_al = _extract_ops_wedge(val_e, ops_aliases)
                        if w_al:
                            ops_aliases[vnm] = w_al
                        else:
                            ops_aliases.pop(vnm, None)
                        ks = _extract_obj_keysets(val_e, var_shapes)
                        if ks is not None:
                            var_shapes[vnm] = ks
                        else:
                            var_shapes.pop(vnm, None)
                    elif tk in ("member", "prop") and isinstance(tgt_e.get("obj"), dict) and tgt_e["obj"].get("kind") == "var":
                        root_v = str(tgt_e["obj"]["name"])
                        if root_v in var_shapes:
                            for s_set in var_shapes[root_v]:
                                s_set.add(str(tgt_e.get("prop", "")))
                    elif tk == "index" and isinstance(tgt_e.get("obj"), dict) and tgt_e["obj"].get("kind") == "var":
                        var_shapes.pop(str(tgt_e["obj"]["name"]), None)
            elif sk == "call_stmt":
                _scan_expr(st.get("expr"), gname, ops_aliases, var_shapes)
            elif sk == "if":
                merged_branch_keys: Dict[str, set[str]] = {}
                for c_e, b_s in st.get("branches", []):
                    _scan_expr(c_e, gname, ops_aliases, var_shapes)
                    b_ops = dict(ops_aliases)
                    b_shapes = {k: [set(s) for s in v] for k, v in var_shapes.items()}
                    _scan_stmts(b_s, gname, b_ops, b_shapes)
                    for k_sh in list(var_shapes.keys()):
                        if k_sh not in b_shapes:
                            var_shapes.pop(k_sh, None)
                        else:
                            for s_b in b_shapes[k_sh]:
                                merged_branch_keys.setdefault(k_sh, set()).update(s_b)
                if st.get("elseBody") is not None:
                    e_ops = dict(ops_aliases)
                    e_shapes = {k: [set(s) for s in v] for k, v in var_shapes.items()}
                    _scan_stmts(st["elseBody"], gname, e_ops, e_shapes)
                    for k_sh in list(var_shapes.keys()):
                        if k_sh not in e_shapes:
                            var_shapes.pop(k_sh, None)
                        else:
                            for s_e in e_shapes[k_sh]:
                                merged_branch_keys.setdefault(k_sh, set()).update(s_e)
                for k_sh, extra_k in merged_branch_keys.items():
                    if k_sh in var_shapes:
                        for s_orig in var_shapes[k_sh]:
                            s_orig.update(extra_k)
            elif sk == "for":
                _scan_expr(st.get("start"), gname, ops_aliases, var_shapes)
                _scan_expr(st.get("end"), gname, ops_aliases, var_shapes)
                if st.get("step") is not None:
                    _scan_expr(st["step"], gname, ops_aliases, var_shapes)
                _scan_stmts(st.get("body", []), gname, dict(ops_aliases), var_shapes)
            elif sk == "while_bounded":
                _scan_expr(st.get("cond"), gname, ops_aliases, var_shapes)
                _scan_expr(st.get("cap"), gname, ops_aliases, var_shapes)
                _scan_stmts(st.get("body", []), gname, dict(ops_aliases), var_shapes)
            elif sk == "return" and st.get("expr") is not None:
                _scan_expr(st["expr"], gname, ops_aliases, var_shapes)
            elif sk == "raise":
                _scan_expr(st.get("msg"), gname, ops_aliases, var_shapes)
            elif sk == "assert":
                _scan_expr(st.get("cond"), gname, ops_aliases, var_shapes)
                _scan_expr(st.get("msg"), gname, ops_aliases, var_shapes)
            elif sk == "try":
                _scan_stmts(st.get("tryBody") or [], gname, dict(ops_aliases), dict(var_shapes))
                _scan_stmts(st.get("catchBody") or [], gname, dict(ops_aliases), dict(var_shapes))

    if ast.get("initStmts"):
        _scan_stmts(ast["initStmts"], "<init>", {}, {})
    for g in ast.get("gradients", []):
        g_ops: Dict[str, str] = {}
        g_shapes: Dict[str, List[set[str]]] = {}
        for step in g.get("steps", []):
            if "stmts" in step:
                _scan_stmts(step["stmts"], str(g["name"]), g_ops, g_shapes)
    if ast.get("postInitStmts"):
        _scan_stmts(ast["postInitStmts"], "<post_init>", {}, {})

    return counts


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
    if clause == "S40.Bennett_11":
        return [
            "    function rosettaBennett11FwdInto(dcPrevA, dcPrevB, ampIn, out2) {",
            "      out2[0] = cleanZero(2 * dcPrevA - 2 * dcPrevB - ampIn);",
            "      out2[1] = cleanZero(2 * dcPrevB - dcPrevA + ampIn);",
            "      return out2;",
            "    }",
            "    function rosettaBennett11RevInto(na, nb, ampIn, out2) {",
            "      out2[0] = cleanZero(na + nb);",
            "      out2[1] = cleanZero(floorShr1(na + 2 * nb - ampIn));",
            "      return out2;",
            "    }",
        ]
    if clause == "S41.ParabolicWeyl":
        return [
            "    var ROSETTA_S41_STEP_V = 409;",
            "    var ROSETTA_S41_PERIOD_2D = 1136684;",
        ]
    if clause == "S44.Householder4_0Bit":
        return [
            "    function rosettaHouseholder4InvInto(d4, tickIdx, out4) {",
            "      var s4 = d4[0] + d4[1] + d4[2] + d4[3];",
            "      var t3 = tickIdx & 3;",
            "      out4[0] = cleanZero(floorShr1(s4 + (((t3 + 0) & 3) < 2 ? 1 : 0)) - d4[0]);",
            "      out4[1] = cleanZero(floorShr1(s4 + (((t3 + 1) & 3) < 2 ? 1 : 0)) - d4[1]);",
            "      out4[2] = cleanZero(floorShr1(s4 + (((t3 + 2) & 3) < 2 ? 1 : 0)) - d4[2]);",
            "      out4[3] = cleanZero(floorShr1(s4 + (((t3 + 3) & 3) < 2 ? 1 : 0)) - d4[3]);",
            "      return out4;",
            "    }",
        ]
    if clause == "S45.F4_SecDaec":
        return [
            "    var ROSETTA_S45_F4 = 65537;",
            "    var ROSETTA_S45_INV3 = 21846;",
            "    var ROSETTA_S45_SQRT2 = 4080;",
            "    var ROSETTA_S45_LOG3_2 = 55296;",
            "    var ROSETTA_S45_LOG3_4 = 45056;",
            "    function rosettaDlog3Mod65537(sIn) {",
            "      var cur = ((sIn % 65537) + 65537) % 65537;",
            "      if (cur === 0) return -1;",
            "      var logAcc = 0;",
            "      var bitWeight = 1;",
            "      var invPow = 21846;",
            "      for (var bit = 0; bit < 16; bit++) {",
            "        var probe = cur;",
            "        for (var s = 0; s < 15 - bit; s++) probe = (probe * probe) % 65537;",
            "        if (probe === 65536) {",
            "          logAcc = logAcc + bitWeight;",
            "          cur = (cur * invPow) % 65537;",
            "        }",
            "        invPow = (invPow * invPow) % 65537;",
            "        bitWeight = bitWeight * 2;",
            "      }",
            "      return cleanZero(logAcc);",
            "    }",
        ]
    if clause == "S46.OctagonalCnc":
        return [
            "    function rosettaL01StepFir4Into(xIn, hist4, remIn, out2) {",
            "      hist4[3] = hist4[2]; hist4[2] = hist4[1]; hist4[1] = hist4[0]; hist4[0] = xIn;",
            "      var acc = 5858 * hist4[0] + 2426 * hist4[1] + 1005 * hist4[2] + 711 * hist4[3] + remIn;",
            "      var q = Math.floor(acc / 10000);",
            "      out2[0] = cleanZero(q);",
            "      out2[1] = cleanZero(acc - q * 10000);",
            "      return out2;",
            "    }",
        ]
    if clause == "S47.EllipticSim2":
        return [
            "    var ROSETTA_S47_CEIL4_53 = 562;",
            "    function rosettaEllipticSim2Bps(a1In, b1In, a2In, b2In) {",
            "      var a1 = Math.trunc(a1In || 0), b1 = Math.trunc(b1In || 0);",
            "      var a2 = Math.trunc(a2In || 0), b2 = Math.trunc(b2In || 0);",
            "      if ((a1 === 0 && b1 === 0) || (a2 === 0 && b2 === 0)) return 0;",
            "      while ((a1 % 2 === 0) && (b1 % 2 === 0)) { a1 = a1 / 2; b1 = b1 / 2; }",
            "      while ((a2 % 2 === 0) && (b2 % 2 === 0)) { a2 = a2 / 2; b2 = b2 / 2; }",
            "      while (Math.abs(a1) > 562 || Math.abs(b1) > 562) { a1 = floorShr1(a1); b1 = floorShr1(b1); }",
            "      while (Math.abs(a2) > 562 || Math.abs(b2) > 562) { a2 = floorShr1(a2); b2 = floorShr1(b2); }",
            "      var e1 = a1 * a1 + 2 * b1 * b1;",
            "      var e2 = a2 * a2 + 2 * b2 * b2;",
            "      if (e1 <= 0 || e2 <= 0) return 0;",
            "      var ep = a1 * a2 + 2 * b1 * b2;",
            "      return cleanZero(Math.floor((10000 * ep * ep) / (e1 * e2)));",
            "    }",
        ]
    if clause == "S48.DelayedS20Merge":
        return [
            "    function rosettaInjectDelayedS20Into(dcA, dcB, deltaAmp, lagTicks, out2) {",
            "      var pPrev = 1, pCur = 2, hPrev = 1, hCur = 3, pow2 = 1, sign = 1;",
            "      for (var d = 0; d < lagTicks; d++) {",
            "        var pNext = 2 * pCur + pPrev; pPrev = pCur; pCur = pNext;",
            "        var hNext = 2 * hCur + hPrev; hPrev = hCur; hCur = hNext;",
            "        pow2 = pow2 * 2;",
            "        sign = -sign;",
            "      }",
            "      out2[0] = cleanZero(dcA + deltaAmp * sign * pow2 * hCur);",
            "      out2[1] = cleanZero(dcB - deltaAmp * sign * pow2 * pCur);",
            "      return out2;",
            "    }",
        ]
    if clause == "S49.LeadP0_O1":
        return [
            "    function rosettaV2Int53(xIn) {",
            "      var ax = Math.abs(Math.trunc(xIn));",
            "      var lo = ax | 0;",
            "      if (lo !== 0) return 31 - Math.clz32(lo & -lo);",
            "      var hi = Math.trunc(ax / 4294967296) | 0;",
            "      return 32 + (31 - Math.clz32(hi & -hi));",
            "    }",
            "    function rosettaLeadP0(aIn, bIn) {",
            "      var a = Math.trunc(aIn || 0), b = Math.trunc(bIn || 0);",
            "      if (a === 0 && b === 0) return 0;",
            "      if (a === 0) return cleanZero(2 * rosettaV2Int53(b) + 1);",
            "      if (b === 0) return cleanZero(2 * rosettaV2Int53(a));",
            "      var va = 2 * rosettaV2Int53(a);",
            "      var vb = 2 * rosettaV2Int53(b) + 1;",
            "      return cleanZero(va < vb ? va : vb);",
            "    }",
        ]
    if clause == "S50.CoprimeGear29_41":
        return [
            "    var ROSETTA_S50_MAX_TEETH53 = 12817;",
            "    var ROSETTA_S50_PELL5_P = 29;",
            "    var ROSETTA_S50_PELL5_Q = 41;",
            "    function rosettaGcdInt(aIn, bIn) {",
            "      var a = Math.abs(Math.trunc(aIn || 0)), b = Math.abs(Math.trunc(bIn || 0));",
            "      while (b !== 0) { var t = a % b; a = b; b = t; }",
            "      return cleanZero(a);",
            "    }",
            "    function rosettaCoprimeGearFwdInto(r, p, q, out2) {",
            "      var rSum = r + p;",
            "      var fire = rSum >= q ? 1 : 0;",
            "      out2[0] = cleanZero(fire === 1 ? (rSum - q) : rSum);",
            "      out2[1] = fire;",
            "      return out2;",
            "    }",
            "    function rosettaCoprimeGearRevInto(rNext, p, q, out2) {",
            "      var fire = rNext < p ? 1 : 0;",
            "      out2[0] = cleanZero(fire === 1 ? (rNext + q - p) : (rNext - p));",
            "      out2[1] = fire;",
            "      return out2;",
            "    }",
        ]
    if clause == "S51.PenningTelescope":
        return [
            "    var ROSETTA_S51_MIN_WQ24 = 65536;",
            "    var ROSETTA_S51_Q24 = 16777216;",
            "    function rosettaFloorDivQ24(n) {",
            "      var r = ((n % 16777216) + 16777216) % 16777216;",
            "      return cleanZero((n - r) / 16777216);",
            "    }",
            "    function rosettaStepShellQ24FwdInto(wQ24, x, y, out2) {",
            "      var nx = cleanZero(x - rosettaFloorDivQ24(wQ24 * y));",
            "      var ny = cleanZero(y + rosettaFloorDivQ24(wQ24 * nx));",
            "      out2[0] = nx; out2[1] = ny;",
            "      return out2;",
            "    }",
            "    function rosettaStepShellQ24RevInto(wQ24, nx, ny, out2) {",
            "      var py = cleanZero(ny - rosettaFloorDivQ24(wQ24 * nx));",
            "      var px = cleanZero(nx + rosettaFloorDivQ24(wQ24 * py));",
            "      out2[0] = px; out2[1] = py;",
            "      return out2;",
            "    }",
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
        has_patch = bool(lat) or isinstance(doc.get("patch"), dict)
        in_p = str(attrs.get("inPin", "xx1_spec" if has_patch else "orbital_in"))
        out_p = str(attrs.get("outPin", "xx1_code" if has_patch else "orbital_out"))
        brick_pins = [in_p, out_p]

    kind_str = str(attrs.get("kind", "codec"))
    doc_fields = [
        f'          summary: {js_json(doc.get("summary", brick_id))},',
        f'          in: {js_json(doc.get("in", "input"))},',
        f'          out: {js_json(doc.get("out", "output"))},',
        f'          rosettaRef: {js_json(attrs.get("rosetta", []))},',
    ]
    for opt_doc_key in ("title", "short", "l1", "eq", "l3", "specRef"):
        if opt_doc_key in doc:
            doc_fields.append(f"          {opt_doc_key}: {js_json(doc[opt_doc_key])},")
    if "wiring" in doc:
        doc_fields.append(f"          wiring: {js_json(doc['wiring'])},")
    if patch_doc_js:
        doc_fields.append(f"          patch: {patch_doc_js},")
    elif "patch" in doc:
        doc_fields.append(f"          patch: {js_json(doc['patch'])},")
    doc_fields.append(f'          guards: {js_json(doc.get("guards", []))}')

    lines.append("      var _compiledOpsRef = null;")
    lines.append("      var _registeredBrick = DQF.defineBrick({")
    lines.append(f'        id: "{brick_id}",')
    lines.append(f'        kind: "{kind_str}",')
    if is_strict_orbital_cartridge(ast):
        lines.append("        strictOrbital: true,")
    if isinstance(attrs.get("orbitalSeeds"), dict):
        lines.append(f'        orbitalSeeds: {json.dumps(attrs["orbitalSeeds"])},')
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
    elif ast.get("uiSpecCustom"):
        lines.append(f"        uiSpec: {json.dumps(ast['uiSpecCustom'])},")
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
                        ("stepBusFwd", f"pubStepBusFwd_{fn_slug}"),
                        ("stepBusRev", f"pubStepBusRev_{fn_slug}"),
                        ("stepBlockFwd", f"pubStepBlockFwd_{fn_slug}"),
                        ("stepBlockRev", f"pubStepBlockRev_{fn_slug}"),
                        ("inspectBus", f"pubInspectBus_{fn_slug}"),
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
                        f"          var _optRef_{al} = null;",
                        f"          function _getOpt_{al}() {{",
                        f"            if (_optRef_{al} !== null) return _optRef_{al};",
                        f'            _optRef_{al} = ports.optional("{tgt}");',
                        f"            return _optRef_{al};",
                        "          }",
                        f"          var {al} = {{",
                        f"            get: _getOpt_{al},",
                        f"            get ops() {{ var p = _getOpt_{al}(); return p ? p.ops : null; }},",
                        f"            get encode() {{ var p = _getOpt_{al}(); return p ? p.encode : null; }},",
                        f"            get decode() {{ var p = _getOpt_{al}(); return p ? p.decode : null; }},",
                        f"            get stepFwd() {{ var p = _getOpt_{al}(); return p ? p.stepFwd : null; }},",
                        f"            get stepRev() {{ var p = _getOpt_{al}(); return p ? p.stepRev : null; }}",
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
        val_js = js_json(inc["value"])
        ikind = inc["type"]["kind"]
        if ikind == "i16Table":
            val_js = f"new Int16Array({val_js})"
        elif ikind == "i32Table":
            val_js = f"new Int32Array({val_js})"
        elif ikind == "u8Table":
            val_js = f"new Uint8Array({val_js})"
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
    wb_counter = [0]
    primary_datum = ""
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
            if "stmts" in step:
                lines.extend(emit_v3_stmts_js(step["stmts"], brick_id, "            ", wb_counter))
            else:
                for raw_ln in step["code"].strip("\n").splitlines():
                    lines.append("            " + raw_ln.strip())
        lines.append("          }")
        if gattrs.get("export", True):
            export_alias = str(gattrs.get("exportAs", gname))
            exported_ops.append((export_alias, gname))
        prim_raw = gattrs.get("primary")
        prim_list = prim_raw if isinstance(prim_raw, list) else ([prim_raw] if isinstance(prim_raw, str) else [])
        if "datum" in prim_list:
            primary_datum = gname
        if "stepFwd" in prim_list:
            primary_step_fwd = gname
        if "stepRev" in prim_list:
            primary_step_rev = gname
        if "encode" in prim_list:
            primary_encode = gname
        if "decode" in prim_list:
            primary_decode = gname

    if ast.get("initStmts"):
        lines.extend(emit_v3_stmts_js(ast["initStmts"], brick_id, "          ", wb_counter))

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
        for sblock in brk.get("runtimeStmtBlocks", []):
            lines.extend(emit_v3_stmts_js(sblock, brick_id, "            ", wb_counter))
    lines.append("            return true;")
    lines.append("          }")

    ops_var_name = str(attrs.get("opsVarName", "_opsObj"))
    ops_entries = [f"            {k}: {v}" for k, v in exported_ops]
    lines.append(f"          var {ops_var_name} = {{")
    lines.append(",\n".join(ops_entries))
    lines.append("          };")
    lines.append(f"          _compiledOpsRef = {ops_var_name};")
    lines.append("          var _built = {")
    if primary_datum:
        lines.append(f"            datum: {primary_datum},")
    elif lat and not ast["anchors"]:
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
    lines.append(f"            ops: {ops_var_name}")
    lines.append("          };")
    lines.append("          return _built;")
    lines.append("        }")
    lines.append(f"      }}, {install_fn});")

    if attrs.get("legacyOpsAlias"):
        alias_name = str(attrs["legacyOpsAlias"])
        if attrs.get("legacySelfProp"):
            lines.append(f'      if (_compiledOpsRef) _compiledOpsRef[{json.dumps(str(attrs["legacySelfProp"]))}] = _registeredBrick;')
        if isinstance(attrs.get("legacyCopyBrickProps"), list):
            for bp_key in attrs["legacyCopyBrickProps"]:
                bp_js = json.dumps(str(bp_key))
                lines.append(f"      if (_compiledOpsRef && _registeredBrick) _compiledOpsRef[{bp_js}] = _registeredBrick[{bp_js}];")
        lines.append(f'      if (typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias({json.dumps(alias_name)}, _compiledOpsRef);')
    if isinstance(attrs.get("attachToAlias"), list) and len(attrs["attachToAlias"]) == 2:
        t_alias, t_prop = str(attrs["attachToAlias"][0]), str(attrs["attachToAlias"][1])
        lines.append(f'      if (!Object.prototype.hasOwnProperty.call(DQF, {json.dumps(t_alias)}) && typeof DQF.setLegacyAlias === "function") DQF.setLegacyAlias({json.dumps(t_alias)}, {{}});')
        lines.append(f"      if (DQF[{json.dumps(t_alias)}]) DQF[{json.dumps(t_alias)}][{json.dumps(t_prop)}] = _registeredBrick;")
    if isinstance(attrs.get("dqfMountKeys"), list):
        for mk in attrs["dqfMountKeys"]:
            mk_js = json.dumps(str(mk))
            lines.append(f"      if (_compiledOpsRef && _compiledOpsRef[{mk_js}] !== undefined) DQF[{mk_js}] = _compiledOpsRef[{mk_js}];")

    lines.append("    })();")
    return lines


EXTERN_JS_KEYWORDS: frozenset[str] = frozenset(
    {
        "if",
        "else",
        "return",
        "var",
        "let",
        "const",
        "try",
        "catch",
        "finally",
        "throw",
        "new",
        "typeof",
        "instanceof",
        "in",
        "delete",
        "void",
        "this",
        "arguments",
    }
)

EXTERN_PURE_LEAF_PRIMITIVES: frozenset[str] = frozenset(
    {
        "true",
        "false",
        "null",
        "undefined",
        "Boolean",
        "Number",
        "String",
        "Array",
        "RegExp",
        "Error",
        "RangeError",
        "TypeError",
        "SyntaxError",
        "Int8Array",
        "Uint8Array",
        "Int16Array",
        "Uint16Array",
        "Int32Array",
        "Uint32Array",
        "ArrayBuffer",
        "DataView",
        "JSON",
        "Math",
        "parseInt",
        "isNaN",
        "isFinite",
        "encodeURIComponent",
        "decodeURIComponent",
    }
)


def validate_extern_host_decl(
    eh: Dict[str, Any],
    src_file: str,
    file_capabilities: Optional[Sequence[str]] = None,
) -> None:
    """Enforces the Step C Leaf-Only Fence on EXTERN_HOST blocks (<=12 lines, 0 loops, 0 shifts, 0 closures, strict ALLOW)."""
    name = eh["name"]
    ln = int(eh["line"])
    raw_body = eh["code"]
    non_empty = [r for r in raw_body.splitlines() if r.strip()]
    if not non_empty:
        raise DqfCompileError(f"{src_file}:{ln}: EXTERN_HOST '{name}' body cannot be empty")
    if len(non_empty) > 12:
        raise DqfCompileError(
            f"{src_file}:{ln}: EXTERN_HOST '{name}' has {len(non_empty)} non-empty lines; max 12 leaf lines allowed"
        )

    cleaned_js, rx_viol = dqf_static_audit._lex_js_strip_and_find_regex_quotes(raw_body, src_file, ln)
    if rx_viol:
        v0 = rx_viol[0]
        raise DqfCompileError(f"{src_file}:{v0.line_no}: EXTERN_HOST '{name}' failed {v0.rule_id} ('{v0.token}')")
    leaf_rules = list(dqf_static_audit.JS_RULES) + [
        dqf_static_audit.JS_STRICT_FLOAT_RULE,
        dqf_static_audit.JS_STRICT_FLOAT_FORMAT_RULE,
    ]
    leaf_viol = dqf_static_audit._scan_lines(cleaned_js, raw_body, src_file, ln, leaf_rules)
    if leaf_viol:
        v0 = leaf_viol[0]
        raise DqfCompileError(
            f"{src_file}:{v0.line_no}: EXTERN_HOST '{name}' failed CORE+UI STRICT {v0.rule_id} ('{v0.token}')"
        )

    m_loop = re.search(r"\b(?:for|while|do|switch)\b", cleaned_js)
    if m_loop:
        raise DqfCompileError(
            f"{src_file}:{ln}: EXTERN_HOST '{name}' forbids loops and switches ('{m_loop.group(0)}'); place control flow in v3 .dqf"
        )
    m_shift = re.search(r"<<|>>>?", cleaned_js)
    if m_shift:
        raise DqfCompileError(
            f"{src_file}:{ln}: EXTERN_HOST '{name}' forbids arithmetic bit-shifts ('{m_shift.group(0)}'); perform bit framing in v3 .dqf"
        )
    m_closure = re.search(r"\bfunction\b|=>", cleaned_js)
    if m_closure:
        raise DqfCompileError(
            f"{src_file}:{ln}: EXTERN_HOST '{name}' forbids inner closures ('{m_closure.group(0)}', Closures == 0)"
        )

    allow_set = set(eh["allow"])
    if file_capabilities:
        cap_set = set(file_capabilities)
        unbacked = sorted(allow_set - cap_set)
        if unbacked:
            raise DqfCompileError(
                f"{src_file}:{ln}: EXTERN_HOST '{name}' ALLOW capability {unbacked} missing from top-level CAPABILITIES {list(file_capabilities)}"
            )

    # Extract local var/let/const/catch bindings inside the <=12-line leaf block
    local_vars: set[str] = set()
    for cm in re.finditer(r"\bcatch\s*\(\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\)", cleaned_js):
        local_vars.add(cm.group(1))
    for vm in re.finditer(r"\b(?:var|let|const)\s+([^;\n]+)", cleaned_js):
        for chunk in vm.group(1).split(","):
            lhs = chunk.split("=", 1)[0].strip()
            if re.match(r"^[A-Za-z_$][A-Za-z0-9_$]*$", lhs):
                local_vars.add(lhs)

    permitted = EXTERN_JS_KEYWORDS | EXTERN_PURE_LEAF_PRIMITIVES | set(eh["params"]) | local_vars | allow_set

    # Scan root identifiers (excluding `.prop` member names and `{ key: ... }` object literal keys)
    for im in re.finditer(r"[A-Za-z_$][A-Za-z0-9_$]*", cleaned_js):
        ident = im.group(0)
        s_pos, e_pos = im.start(), im.end()
        # Check preceding non-whitespace character
        p_idx = s_pos - 1
        while p_idx >= 0 and cleaned_js[p_idx] in " \t\r\n":
            p_idx -= 1
        prev_ch = cleaned_js[p_idx] if p_idx >= 0 else ""
        if prev_ch == ".":
            continue
        # Check following non-whitespace character for object literal key `{ key: val }` or `, key: val`
        n_idx = e_pos
        while n_idx < len(cleaned_js) and cleaned_js[n_idx] in " \t\r\n":
            n_idx += 1
        next_ch = cleaned_js[n_idx] if n_idx < len(cleaned_js) else ""
        if next_ch == ":" and prev_ch in ("{", ","):
            continue
        if ident not in permitted:
            raise DqfCompileError(
                f"{src_file}:{ln}: EXTERN_HOST '{name}' references undeclared host/global symbol '{ident}' not listed in ALLOW {eh['allow']}"
            )


def emit_extern_host_js(eh: Dict[str, Any], indent: str = "    ") -> List[str]:
    sig = ", ".join(eh["params"])
    allow_tag = ", ".join(eh["allow"])
    out = [
        f"{indent}/* @dqf-extern-host L{eh['line']} ALLOW [{allow_tag}] */",
        f"{indent}function {eh['name']}({sig}) {{",
    ]
    for raw_ln in eh["code"].strip("\n").splitlines():
        st = raw_ln.rstrip()
        if st.strip():
            out.append(f"{indent}  {st.strip()}")
    out.append(f"{indent}}}")
    return out


def emit_shared_unit_members_js(
    unit_ast: Dict[str, Any],
    unit_id: str,
    indent: str = "    ",
) -> Tuple[List[str], List[Tuple[str, str]], List[Tuple[str, str]]]:
    """Emits shared `^ incline`, `EXTERN_HOST`, `~ spectrum`, `init`, `> gradient`, and `post_init` inside install_<unit>(DQF)."""
    lines: List[str] = []
    dqf_mounts: List[Tuple[str, str]] = []
    root_core_mounts: List[Tuple[str, str]] = []
    wb_counter = [0]

    for inc in unit_ast.get("inclines", []):
        val_js = js_json(inc["value"])
        ikind = inc["type"]["kind"]
        if ikind == "i16Table":
            val_js = f"new Int16Array({val_js})"
        elif ikind == "i32Table":
            val_js = f"new Int32Array({val_js})"
        elif ikind == "u8Table":
            val_js = f"new Uint8Array({val_js})"
        lines.append(f"{indent}var {inc['name']} = {val_js};")

    for eh in unit_ast.get("externHosts", []):
        lines.extend(emit_extern_host_js(eh, indent=indent))
        lines.append("")
        eh_attrs = eh.get("attrs", {})
        if eh_attrs.get("dqfProp"):
            dqf_mounts.append((str(eh_attrs["dqfProp"]), eh["name"]))

    for sp in unit_ast.get("spectra", []):
        schema_dict: Dict[str, Any] = {}
        for sf in sp["fields"]:
            f_entry = dict(sf["type"])
            if sf["required"]:
                f_entry["required"] = True
            schema_dict[sf["name"]] = f_entry
        lines.append(f"{indent}var {sp['name']} = {json.dumps(schema_dict)};")

    if unit_ast.get("initStmts"):
        lines.extend(emit_v3_stmts_js(unit_ast["initStmts"], unit_id, indent, wb_counter))
        lines.append("")

    for grad in unit_ast.get("gradients", []):
        gname = grad["name"]
        gattrs = grad["attrs"]
        raw_params = gattrs.get("params")
        if isinstance(raw_params, list):
            sig_str = ", ".join(str(p) for p in raw_params)
            param_name = str(raw_params[0]) if raw_params else ""
        elif "inParam" in gattrs:
            param_name = str(gattrs["inParam"])
            sig_str = param_name
        else:
            param_name = ""
            sig_str = ""
        in_schema = str(gattrs.get("schema", ""))
        in_tag = str(gattrs.get("tag", ""))
        lines.append(f"{indent}function {gname}({sig_str}) {{")
        if in_schema and in_tag and param_name:
            lines.append(f'{indent}  assertOrbitalPort("{unit_id}", {param_name}, "{in_tag}", {in_schema});')
        for step in grad["steps"]:
            lines.append(f"{indent}  /* @dqf:L{step['line']} [{step['opSym']} {step['opKw']}] */")
            lines.extend(emit_v3_stmts_js(step["stmts"], unit_id, indent + "  ", wb_counter))
        lines.append(f"{indent}}}")
        lines.append("")
        if gattrs.get("dqfProp"):
            dqf_mounts.append((str(gattrs["dqfProp"]), gname))
        if isinstance(gattrs.get("dqfProps"), list):
            for dp in gattrs["dqfProps"]:
                dqf_mounts.append((str(dp), gname))
        if gattrs.get("rootCoreProp"):
            root_core_mounts.append((str(gattrs["rootCoreProp"]), gname))

    if unit_ast.get("postInitStmts"):
        lines.extend(emit_v3_stmts_js(unit_ast["postInitStmts"], unit_id, indent, wb_counter))
        lines.append("")

    return lines, dqf_mounts, root_core_mounts


def emit_js_from_cartridge(ast: Dict[str, Any], verified: Dict[str, Any]) -> str:
    return emit_js_from_cartridges([ast], [verified], ast["sourceFile"])


def emit_utf8_v3_helpers_js(indent: str = "    ") -> List[str]:
    p = indent
    return [
        f"{p}function utf8EncodeV3(s) {{",
        f'{p}  var str = String(s === undefined || s === null ? "" : s);',
        f'{p}  if (typeof TextEncoder !== "undefined") {{ return new TextEncoder().encode(str); }}',
        f"{p}  var bytes = [];",
        f"{p}  for (var i = 0; i < str.length; i++) {{",
        f"{p}    var c = str.charCodeAt(i);",
        f"{p}    if (c < 128) {{ bytes.push(c); }}",
        f"{p}    else if (c < 2048) {{ bytes.push(192 | (c >>> 6), 128 | (c & 63)); }}",
        f"{p}    else if (c >= 55296 && c <= 56319 && i + 1 < str.length) {{",
        f"{p}      var c2 = str.charCodeAt(i + 1);",
        f"{p}      if (c2 >= 56320 && c2 <= 57343) {{",
        f"{p}        var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);",
        f"{p}        bytes.push(240 | (cp >>> 18), 128 | ((cp >>> 12) & 63), 128 | ((cp >>> 6) & 63), 128 | (cp & 63));",
        f"{p}        i++;",
        f"{p}      }} else {{ bytes.push(239, 191, 189); }}",
        f"{p}    }} else if (c >= 56320 && c <= 57343) {{ bytes.push(239, 191, 189); }}",
        f"{p}    else {{ bytes.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63)); }}",
        f"{p}  }}",
        f"{p}  return new Uint8Array(bytes);",
        f"{p}}}",
        f"{p}function utf8DecodeV3(u8, strict) {{",
        f'{p}  if (typeof TextDecoder !== "undefined") {{',
        f'{p}    return strict ? new TextDecoder("utf-8", {{ fatal: true }}).decode(u8) : new TextDecoder("utf-8").decode(u8);',
        f"{p}  }}",
        f'{p}  var out = "";',
        f"{p}  var len = u8 ? u8.length : 0;",
        f"{p}  var i = 0;",
        f"{p}  while (i < len) {{",
        f"{p}    var b0 = u8[i] & 255;",
        f"{p}    if (b0 < 128) {{ out += String.fromCharCode(b0); i++; }}",
        f"{p}    else if (b0 >= 194 && b0 <= 223) {{",
        f"{p}      if (i + 1 >= len || (u8[i + 1] & 192) !== 128) {{",
        f'{p}        if (strict) throw new TypeError("Invalid 2-byte UTF-8 sequence.");',
        f'{p}        out += "\\uFFFD"; i++;',
        f"{p}      }} else {{ out += String.fromCharCode(((b0 & 31) << 6) | (u8[i + 1] & 63)); i += 2; }}",
        f"{p}    }} else if (b0 >= 224 && b0 <= 239) {{",
        f"{p}      var b1 = i + 1 < len ? (u8[i + 1] & 255) : 0;",
        f"{p}      var b2 = i + 2 < len ? (u8[i + 2] & 255) : 0;",
        f"{p}      if (i + 2 >= len || (b1 & 192) !== 128 || (b2 & 192) !== 128 || (b0 === 224 && b1 < 160) || (b0 === 237 && b1 >= 160)) {{",
        f'{p}        if (strict) throw new TypeError("Invalid 3-byte UTF-8 sequence.");',
        f'{p}        out += "\\uFFFD"; i++;',
        f"{p}      }} else {{ out += String.fromCharCode(((b0 & 15) << 12) | ((b1 & 63) << 6) | (b2 & 63)); i += 3; }}",
        f"{p}    }} else if (b0 >= 240 && b0 <= 244) {{",
        f"{p}      var q1 = i + 1 < len ? (u8[i + 1] & 255) : 0;",
        f"{p}      var q2 = i + 2 < len ? (u8[i + 2] & 255) : 0;",
        f"{p}      var q3 = i + 3 < len ? (u8[i + 3] & 255) : 0;",
        f"{p}      if (i + 3 >= len || (q1 & 192) !== 128 || (q2 & 192) !== 128 || (q3 & 192) !== 128 || (b0 === 240 && q1 < 144) || (b0 === 244 && q1 >= 144)) {{",
        f'{p}        if (strict) throw new TypeError("Invalid 4-byte UTF-8 sequence.");',
        f'{p}        out += "\\uFFFD"; i++;',
        f"{p}      }} else {{",
        f"{p}        var cp4 = (((b0 & 7) << 18) | ((q1 & 63) << 12) | ((q2 & 63) << 6) | (q3 & 63)) - 65536;",
        f"{p}        out += String.fromCharCode(55296 + (cp4 >>> 10), 56320 + (cp4 & 1023)); i += 4;",
        f"{p}      }}",
        f"{p}    }} else {{",
        f'{p}      if (strict) throw new TypeError("Invalid UTF-8 lead byte.");',
        f'{p}      out += "\\uFFFD"; i++;',
        f"{p}    }}",
        f"{p}  }}",
        f"{p}  return out;",
        f"{p}}}",
    ]


def emit_js_from_cartridges(
    carts: List[Dict[str, Any]],
    verified_list: List[Dict[str, Any]],
    source_file: str,
    edge_shared: Optional[Dict[str, Any]] = None,
) -> str:
    top_attrs = edge_shared["attrs"] if edge_shared is not None else carts[0]["attrs"]
    first_id = carts[0]["brickId"]
    if "installer" in top_attrs:
        default_inst = str(top_attrs["installer"])
    elif "out" in top_attrs and str(top_attrs["out"]).strip():
        default_inst = pathlib.Path(str(top_attrs["out"])).stem
    elif "installer" in carts[0]["attrs"]:
        default_inst = str(carts[0]["attrs"]["installer"])
    elif "out" in carts[0]["attrs"] and str(carts[0]["attrs"]["out"]).strip():
        default_inst = pathlib.Path(str(carts[0]["attrs"]["out"])).stem
    elif source_file and not str(source_file).startswith("<"):
        default_inst = pathlib.Path(str(source_file)).name.split(".")[0]
    else:
        default_inst = first_id.split(".")[-1]
    slug = re.sub(r"[^a-zA-Z0-9_]", "_", default_inst)
    install_fn = slug if slug.startswith("install_") else f"install_{slug}"
    rel_src = pathlib.Path(source_file).as_posix()
    if str(REPO_ROOT.as_posix()) in rel_src:
        rel_src = pathlib.Path(source_file).resolve().relative_to(REPO_ROOT).as_posix()

    brick_summary = ", ".join(c["brickId"] for c in carts)
    tier_tag = "v3 Compiled Bedrock EDGE" if edge_shared is not None else "v3 Zero-Raw-JS Unsigned-Rail"

    body_lines: List[str] = []
    if edge_shared is not None:
        sh_lines, sh_mounts, _rc_mounts = emit_shared_unit_members_js(edge_shared, edge_shared["edgeId"], indent="    ")
        body_lines.extend(sh_lines)
        for dprop, gfn in sh_mounts:
            body_lines.append(f"    DQF.{dprop} = {gfn};")

    for idx, (c_ast, c_ver) in enumerate(zip(carts, verified_list)):
        body_lines.extend(emit_single_cartridge_body(c_ast, c_ver, install_fn, scope_idx=idx))
        body_lines.append("")

    body_text = "\n".join(body_lines)
    local_defined = {g["name"] for g in (edge_shared.get("gradients", []) if edge_shared else [])}
    v3_helper_names = (
        "cleanZero",
        "floorShr1",
        "floorDivPow2V3",
        "floorDivPosV3",
        "truncDivV3",
        "euclidModV3",
        "clampIntV3",
        "isSafeIntV3",
        "assertSafeNonNegZeroInt",
        "copyIntArray",
        "utf8EncodeV3",
        "utf8DecodeV3",
    )
    used_v3 = [h for h in v3_helper_names if h not in local_defined and re.search(rf"\b{h}\b", body_text)]
    prelude_lines: List[str] = []
    if used_v3:
        prelude_lines.append("    var _v3 = DQF._v3;")
        for h in used_v3:
            prelude_lines.append(f"    var {h} = _v3.{h};")
    if "assertOrbitalPort" not in local_defined and re.search(r"\bassertOrbitalPort\b", body_text):
        prelude_lines.append("    var assertOrbitalPort = DQF.assertOrbitalPort;")

    lines: List[str] = [
        f"/* @dqf-generated-from {rel_src} — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile {rel_src}) */",
        "/* ============================================================================",
        f" * Auto-compiled by tools/dqfc.py ({tier_tag}) from {rel_src}",
        f" * Bricks ({len(carts)}): {brick_summary}",
        " * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.",
        " * ============================================================================ */",
        "(function initCompiledDqfModule(root) {",
        '  "use strict";',
        "",
        f"  function {install_fn}(DQF) {{",
        f'    var __DQF_AOT_SEAL__ = "{SEAL16_PLACEHOLDER}";',
        *prelude_lines,
        "",
        *body_lines,
    ]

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
    return stamp_runtime_js_seal("\n".join(lines), install_fn)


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


def verify_edge_against_rosetta(ast: Dict[str, Any], run_probe: bool = False) -> Dict[str, Any]:
    src_file = ast["sourceFile"]
    edge_id = ast["edgeId"]
    attrs = ast.get("attrs", {})
    rel_target = str(attrs.get("target", ""))
    exp_sha = str(attrs.get("sha256", "")).lower()
    if not rel_target or not exp_sha or len(exp_sha) != 64:
        raise DqfCompileError(f"{src_file}: EDGE '{edge_id}' must declare target and 64-hex sha256")
    target_path = (REPO_ROOT / rel_target).resolve()
    if not target_path.is_file():
        raise DqfCompileError(f"{src_file}: EDGE target '{rel_target}' does not exist")
    js_txt = target_path.read_text(encoding="utf-8")
    if "@dqf-generated-from" in js_txt[:256]:
        raise DqfCompileError(f"{src_file}: EDGE '{edge_id}' cannot wrap @dqf-generated-from file '{rel_target}'")
    live_sha = compute_lf_sha256(target_path)
    if live_sha != exp_sha:
        raise DqfCompileError(
            f"{src_file}: EDGE '{edge_id}' SHA-256 mismatch on '{rel_target}' (got {live_sha[:12]} != sealed {exp_sha[:12]})"
        )
    viol = dqf_static_audit.audit_file(target_path, strict_float_literals=True, check_css_dom=False, check_siso_seams=False)
    if viol:
        raise DqfCompileError(f"{src_file}: EDGE target '{rel_target}' failed CORE+UI STRICT: {viol[0].rule_id}")
    clean_js = dqf_static_audit.strip_js_comments_and_strings(js_txt)
    bedrock_builtins = {
        "if", "for", "while", "switch", "catch", "return", "typeof", "delete", "void", "new", "in", "instanceof", "throw", "function",
        "Function", "Object", "Array", "String", "Number", "Boolean", "RegExp", "Error", "RangeError", "TypeError", "SyntaxError",
        "Math", "Date", "JSON", "Promise", "Set", "Map", "WeakMap", "ArrayBuffer", "DataView",
        "Uint8Array", "Uint16Array", "Uint32Array", "Int8Array", "Int16Array", "Int32Array",
        "Float32Array", "Float64Array", "BigInt", "BigUint64Array",
        "TextEncoder", "TextDecoder", "WebAssembly", "Blob", "URL", "Worker", "FileReader",
        "AudioContext", "webkitAudioContext", "KeyboardEvent", "CustomEvent", "Event", "MouseEvent",
        "MutationObserver", "ResizeObserver", "requestAnimationFrame", "cancelAnimationFrame",
        "setTimeout", "clearTimeout", "setInterval", "clearInterval",
        "parseInt", "isNaN", "isFinite", "encodeURIComponent", "decodeURIComponent", "btoa", "atob",
        "getComputedStyle", "require", "console", "alert", "confirm", "prompt", "fetch", "Proxy", "Reflect", "Symbol",
    }
    decls = set(re.findall(r"\b(?:function|var|let|const)\s+([A-Za-z_$][A-Za-z0-9_$]*)", clean_js))
    for vm_m in re.finditer(r"\b(?:var|let|const)\s+([^;]+);", clean_js):
        for v_part in vm_m.group(1).split(","):
            id_m = re.match(r"\s*([A-Za-z_$][A-Za-z0-9_$]*)", v_part)
            if id_m:
                decls.add(id_m.group(1))
    params: set[str] = set()
    for pm_m in re.finditer(r"function(?:\s+[A-Za-z_$][A-Za-z0-9_$]*)?\s*\(([^)]*)\)", clean_js):
        for p_tok in pm_m.group(1).split(","):
            p_tok = p_tok.strip()
            if p_tok:
                params.add(p_tok)
    free_calls = set(m.group(1) for m in re.finditer(r"(?<![.\w$])([A-Za-z_$][A-Za-z0-9_$]*)\s*\(", clean_js))
    dangling_calls = sorted(free_calls - decls - params - bedrock_builtins)
    if dangling_calls:
        raise DqfCompileError(
            f"{src_file}: EDGE target '{rel_target}' contains undeclared free function call(s): {', '.join(dangling_calls)}"
        )
    bricks = ast.get("providesBricks", [])
    for bid in bricks:
        if f'"{bid}"' not in js_txt:
            raise DqfCompileError(f"{src_file}: EDGE '{edge_id}' target '{rel_target}' missing declared brick '{bid}'")
    if run_probe and bricks and bool(attrs.get("wasmParity", False)):
        p_proc = subprocess.run(
            ["node", str(TOOLS_DIR / "probe_brick.js"), *bricks],
            cwd=str(REPO_ROOT),
            capture_output=True,
            text=True,
            check=False,
        )
        if p_proc.returncode != 0:
            raise DqfCompileError(f"{src_file}: EDGE Wasm parity probe failed on {bricks}:\n{p_proc.stderr or p_proc.stdout}")
    return {"target": rel_target, "sha256": live_sha[:16], "bricksVerified": len(bricks)}


def compute_pack_tag16_py(pack_id: str, requires_packs: Sequence[str], provides_bricks: Sequence[str]) -> int:
    sig = f"DQFPACK1|{pack_id}|req:{','.join(requires_packs)}|out:{','.join(provides_bricks)}"
    crc = 32897
    r65537 = 0
    r257 = 0
    for ch in sig:
        bv = ord(ch) & 255
        crc ^= bv << 8
        for _ in range(8):
            crc = (((crc << 1) ^ 4129) & 65535) if (crc & 32768) else ((crc << 1) & 65535)
        r65537 = (r65537 * 131 + bv) % 65537
        r257 = (r257 * 131 + bv) % 257
    fk = ((r65537 & 65535) ^ ((r257 & 255) << 8)) & 65535
    return (crc ^ fk) & 65535


def verify_and_emit_pack_js(ast: Dict[str, Any], source_file: str) -> Tuple[str, Dict[str, Any]]:
    import build_standalone  # local import for pack_dqf_bundle_json

    pack_id = str(ast["packId"])
    attrs = ast.get("attrs", {})
    doc = ast.get("doc", {})
    brick_id = str(attrs.get("brickId", "")).strip()
    data_id = str(attrs.get("dataId", "")).strip()
    rosetta_refs = attrs.get("rosetta", ["KERNEL", "S23", "S33"])
    req_packs = [str(x) for x in attrs.get("requiresPacks", [])]
    if not brick_id or not data_id:
        raise DqfCompileError(f"{source_file}: PACK '{pack_id}' must declare brickId and dataId attributes")
    if not doc.get("summary") or not doc.get("in") or not doc.get("out"):
        raise DqfCompileError(f"{source_file}: PACK '{pack_id}' must declare doc {{ summary, in, out }}")

    symbols = rosetta_oracle.build_rosetta_symbol_table()
    valid_sections = {r["id"] for r in symbols["ir"]["rungs"]} | {s["id"] for s in symbols["ir"]["sections"]}
    for ref in rosetta_refs:
        if ref not in valid_sections:
            raise DqfCompileError(f"{source_file}: unknown Rosetta.txt section '{ref}' in PACK '{pack_id}'")

    raw_json = json.dumps(ast["payload"], ensure_ascii=False, separators=(",", ":"))
    packed_str, raw_b, pack_b, saved_bps, bundle_tag16 = build_standalone.pack_dqf_bundle_json(raw_json)
    packed_str_js = packed_str.replace("</", "<\\/")
    pack_tag16 = compute_pack_tag16_py(pack_id, req_packs, [brick_id])

    slug = re.sub(r"[^a-zA-Z0-9_]", "_", str(attrs.get("installer", "install_pack_" + brick_id.split(".")[-1])))
    install_fn = slug if slug.startswith("install_") else f"install_{slug}"
    rel_src = pathlib.Path(source_file).as_posix()
    if str(REPO_ROOT.as_posix()) in rel_src:
        rel_src = pathlib.Path(source_file).resolve().relative_to(REPO_ROOT).as_posix()

    doc_js_lines = [
        f'        summary: {js_json(doc["summary"])},',
        f'        in: {js_json(doc["in"])},',
        f'        out: {js_json(doc["out"])},',
        f"        rosettaRef: {js_json(rosetta_refs)},",
        f'        guards: {js_json(doc.get("guards", ["Verify Chiral16 LZ62 bundle tag16 and NativePack manifest tag16 at boot."]))}',
    ]
    doc_block = "{\n" + "\n".join(doc_js_lines) + "\n      }"

    lines = [
        f"/* @dqf-generated-from {rel_src} — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile {rel_src}) */",
        "/* ============================================================================",
        f" * Auto-compiled 180-deg Chiral16 LZ62 Data Pack ({pack_id} -> {brick_id})",
        f" * Bundle: {raw_b} B -> {pack_b} B (-{saved_bps} bps), BundleTag16={bundle_tag16}, PackTag16={pack_tag16}",
        " * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.",
        " * ============================================================================ */",
        "(function initCompiledDqfDataPack(root) {",
        '  "use strict";',
        "",
        f"  function {install_fn}(DQF) {{",
        f'    var __DQF_AOT_SEAL__ = "{SEAL16_PLACEHOLDER}";',
        "    function cleanZero(x) { return x === 0 ? 0 : x; }",
        "    function assertU16Query(v, label) {",
        '      if (typeof v !== "number" || !Number.isSafeInteger(v) || Object.is(v, -0) || v < 0 || v > 65535) {',
        '        throw new RangeError(label + ": expected u16 integer in [0..65535], got " + String(v) + " (CLASS-39).");',
        "      }",
        "      return cleanZero(v);",
        "    }",
        f"    var SEALED_LZ62_BUNDLE = {packed_str_js};",
        f"    var PACK_DOC = {doc_block};",
        f'    if (!DQF.hasBrick || !DQF.hasBrick({js_json(brick_id)})) {{',
        "      DQF.defineBrick({",
        f'        id: {js_json(brick_id)},',
        '        kind: "codec",',
        '        requires: ["wire.lz62_bundle"],',
        '        pins: { in: "u16_probe", out: "u16_probe" },',
        "        doc: PACK_DOC,",
        "        datum: function () { return 0; },",
        "        create: function () {",
        "          var regRec = DQF.registerData({",
        f'            id: {js_json(data_id)},',
        f"            tag16: {bundle_tag16},",
        "            bundle: SEALED_LZ62_BUNDLE",
        "          });",
        "          function encodeProbe(q) {",
        f'            var v = assertU16Query(q, "{brick_id}.encode");',
        f"            return cleanZero((v ^ {bundle_tag16}) & 65535);",
        "          }",
        "          function decodeProbe(w) {",
        f'            var v = assertU16Query(w, "{brick_id}.decode");',
        f"            return cleanZero((v ^ {bundle_tag16}) & 65535);",
        "          }",
        "          function getPayload() {",
        f'            return DQF.getData ? DQF.getData({js_json(data_id)}) : regRec.value;',
        "          }",
        "          return {",
        "            encode: encodeProbe,",
        "            decode: decodeProbe,",
        "            ops: {",
        f'              DATA_ID: {js_json(data_id)},',
        f"              BUNDLE_TAG16: {bundle_tag16},",
        f"              PACK_TAG16: {pack_tag16},",
        f"              RAW_BYTES: {raw_b},",
        f"              PACK_BYTES: {pack_b},",
        "              getPayload: getPayload",
        "            },",
        "            verify: function () {",
        "              var pay = getPayload();",
        f"              if (!pay || typeof pay !== \"object\" || regRec.tag16 !== {bundle_tag16}) return false;",
        "              if (decodeProbe(encodeProbe(0)) !== 0 || decodeProbe(encodeProbe(4142)) !== 4142) return false;",
        "              var bad = 0;",
        "              try { encodeProbe(-1); } catch (e1) { if (e1 instanceof RangeError) bad++; }",
        "              try { decodeProbe(65536); } catch (e2) { if (e2 instanceof RangeError) bad++; }",
        "              try { decodeProbe(-1 * 0); } catch (e3) { if (e3 instanceof RangeError) bad++; }",
        "              return bad === 3;",
        "            }",
        "          };",
        "        }",
        f"      }}, {install_fn});",
        "    }",
        f'    if (typeof DQF.registerPack === "function" && (!DQF.packs || !DQF.packs[{js_json(pack_id)}])) {{',
        "      DQF.registerPack({",
        f'        id: {js_json(pack_id)},',
        f"        tag16: {pack_tag16},",
        f"        requiresPacks: {js_json(req_packs)},",
        f"        providesBricks: [{js_json(brick_id)}],",
        "        doc: PACK_DOC",
        "      });",
        "    }",
        "    return DQF;",
        "  }",
        "",
        f'  {install_fn}._dqfInstallId = "{install_fn}";',
        '  if (root && root.DQF && typeof root.DQF.use === "function") {',
        f"    root.DQF.use({install_fn});",
        "  }",
        "  if (root && root.DQF) {",
        f"    root.DQF.{install_fn} = {install_fn};",
        "  }",
        '  if (typeof module !== "undefined" && module.exports) {',
        f"    module.exports = {{ {install_fn}: {install_fn} }};",
        "  }",
        '})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));',
        "",
    ]
    js_code = stamp_runtime_js_seal("\n".join(lines), install_fn)
    receipt = {
        "packId": pack_id,
        "brickId": brick_id,
        "dataId": data_id,
        "rawBytes": raw_b,
        "packBytes": pack_b,
        "savedBps": saved_bps,
        "bundleTag16": bundle_tag16,
        "packTag16": pack_tag16,
    }
    return js_code, receipt


def verify_and_emit_compiled_edge(
    ast: Dict[str, Any],
    base_dir: pathlib.Path,
) -> Tuple[str, List[Dict[str, Any]], Dict[str, Any]]:
    """Verifies a compiled EDGE unit (EXTERN_HOST leaf syscalls + shared v3 helpers + CARTRIDGE bricks) and emits JS."""
    src_file = ast["sourceFile"]
    edge_id = ast["edgeId"]
    attrs = ast.get("attrs", {})
    symbols = rosetta_oracle.build_rosetta_symbol_table()
    valid_sections = {r["id"] for r in symbols["ir"]["rungs"]} | {s["id"] for s in symbols["ir"]["sections"]}
    declared_refs = attrs.get("rosetta", [])
    if not isinstance(declared_refs, list) or not declared_refs:
        raise DqfCompileError(f"{src_file}: compiled EDGE '{edge_id}' must declare non-empty rosetta:[...]")
    for ref in declared_refs:
        if ref not in valid_sections:
            raise DqfCompileError(f"{src_file}: unknown Rosetta.txt section '{ref}' in EDGE '{edge_id}'")

    caps = ast.get("capabilities", [])
    for eh in ast.get("externHosts", []):
        validate_extern_host_decl(eh, src_file, file_capabilities=caps if caps else None)

    spectra_names = frozenset(sp["name"] for sp in ast.get("spectra", []))
    if ast.get("initStmts"):
        validate_v3_stmts_against_cartridge(ast["initStmts"], src_file, edge_id, {}, spectra_names)
    for grad in ast.get("gradients", []):
        for step in grad["steps"]:
            validate_v3_stmts_against_cartridge(step["stmts"], src_file, edge_id, {}, spectra_names)

    carts_list = ast.get("cartridges", [])
    if not carts_list:
        raise DqfCompileError(f"{src_file}: compiled EDGE '{edge_id}' must contain at least one CARTRIDGE block")
    if ast.get("providesBricks"):
        got_bids = [c["brickId"] for c in carts_list]
        if sorted(got_bids) != sorted(ast["providesBricks"]):
            raise DqfCompileError(
                f"{src_file}: EDGE '{edge_id}' PROVIDES_BRICKS {ast['providesBricks']} != compiled CARTRIDGE IDs {got_bids}"
            )
    verified_list = [
        verify_cartridge_against_rosetta(c_ast, base_dir, peer_carts=carts_list, shared_spectra=ast.get("spectra", []))
        for c_ast in carts_list
    ]
    js_code = emit_js_from_cartridges(carts_list, verified_list, src_file, edge_shared=ast)
    receipt = {
        "mode": "compiled",
        "externHostsVerified": len(ast.get("externHosts", [])),
        "bricksVerified": len(carts_list),
        "capabilities": caps,
    }
    return js_code, verified_list, receipt


def verify_and_emit_kernel_js(ast: Dict[str, Any], source_file: str) -> Tuple[str, Dict[str, Any]]:
    """Verifies `KERNEL` (`siso_bus.kernel.dqf`) and emits the Base `_` DQF bootstrap + Object.freeze envelope."""
    src_file = ast["sourceFile"]
    kernel_id = ast["kernelId"]
    attrs = ast.get("attrs", {})
    symbols = rosetta_oracle.build_rosetta_symbol_table()
    valid_sections = {r["id"] for r in symbols["ir"]["rungs"]} | {s["id"] for s in symbols["ir"]["sections"]}
    declared_refs = attrs.get("rosetta", [])
    if not isinstance(declared_refs, list) or not declared_refs:
        raise DqfCompileError(f"{src_file}: KERNEL '{kernel_id}' must declare non-empty rosetta:[...]")
    for ref in declared_refs:
        if ref not in valid_sections:
            raise DqfCompileError(f"{src_file}: unknown Rosetta.txt section '{ref}' in KERNEL '{kernel_id}'")

    caps = ast.get("capabilities", [])
    for eh in ast.get("externHosts", []):
        validate_extern_host_decl(eh, src_file, file_capabilities=caps if caps else None)

    spectra_names = frozenset(sp["name"] for sp in ast.get("spectra", []))
    if ast.get("initStmts"):
        validate_v3_stmts_against_cartridge(ast["initStmts"], src_file, kernel_id, {}, spectra_names)
    if ast.get("postInitStmts"):
        validate_v3_stmts_against_cartridge(ast["postInitStmts"], src_file, kernel_id, {}, spectra_names)
    for grad in ast.get("gradients", []):
        for step in grad["steps"]:
            validate_v3_stmts_against_cartridge(step["stmts"], src_file, kernel_id, {}, spectra_names)
    for brk in ast.get("breakers", []):
        for sblk in brk.get("runtimeStmtBlocks", []):
            validate_v3_stmts_against_cartridge(sblk, src_file, kernel_id, {}, spectra_names)

    inst_raw = str(attrs.get("installer", "install_siso_bus"))
    slug = re.sub(r"[^a-zA-Z0-9_]", "_", inst_raw)
    install_fn = slug if slug.startswith("install_") else f"install_{slug}"
    rel_src = pathlib.Path(source_file).as_posix()
    if str(REPO_ROOT.as_posix()) in rel_src:
        rel_src = pathlib.Path(source_file).resolve().relative_to(REPO_ROOT).as_posix()

    grad_names = {g["name"] for g in ast.get("gradients", [])}
    lines: List[str] = [
        f"/* @dqf-generated-from {rel_src} — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile {rel_src}) */",
        "/* ============================================================================",
        f" * Auto-compiled Base (_) KERNEL ({kernel_id}) by tools/dqfc.py (v3) from {rel_src}",
        " * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.",
        " * ============================================================================ */",
        "(function initCompiledDqfKernel(root) {",
        '  "use strict";',
        "",
        f"  function {install_fn}(DQF) {{",
        f'    var __DQF_AOT_SEAL__ = "{SEAL16_PLACEHOLDER}";',
    ]
    if "cleanZero" not in grad_names:
        lines.extend(
            [
                "    function cleanZero(x) {",
                "      return x === 0 ? 0 : x;",
                "    }",
            ]
        )
    lines.extend(
        [
            "    function floorShr1(x) {",
            "      return ((x - (x & 1)) / 2) || 0;",
            "    }",
            "    function floorDivPow2V3(num, scalePow2) {",
            "      var rem = scalePow2 <= 1073741824 ? (num & (scalePow2 - 1)) : (((num % scalePow2) + scalePow2) % scalePow2);",
            "      return ((num - rem) / scalePow2) || 0;",
            "    }",
            "    function floorDivPosV3(num, divPos) {",
            "      if (divPos <= 0) throw new RangeError('dqfc.v3 FLOOR_DIV requires positive divisor, got ' + divPos);",
            "      var rem = num % divPos;",
            "      if (rem < 0) rem += divPos;",
            "      return ((num - rem) / divPos) || 0;",
            "    }",
            "    function truncDivV3(a, b) {",
            "      if (b === 0) throw new RangeError('dqfc.v3 TRUNC_DIV division by zero');",
            "      return cleanZero(Math.trunc(a / b));",
            "    }",
            "    function euclidModV3(a, m) {",
            "      if (m <= 0) throw new RangeError('dqfc.v3 EUCLID_MOD requires positive modulus');",
            "      if (m <= 1073741824 && (m & (m - 1)) === 0) return a & (m - 1);",
            "      var r = a % m;",
            "      return (r < 0 ? (r + m) : r) || 0;",
            "    }",
            "    function clampIntV3(v, lo, hi) {",
            "      var n = Math.trunc(v || 0);",
            "      return cleanZero(n < lo ? lo : (n > hi ? hi : n));",
            "    }",
            "    function isSafeIntV3(val) {",
            '      return typeof val === "number" && Number.isSafeInteger(val) && !Object.is(val, -0);',
            "    }",
            "    function assertSafeNonNegZeroInt(val, label) {",
            '      if (typeof val !== "number" || !Number.isSafeInteger(val) || Object.is(val, -0)) {',
            '        throw new RangeError(label + ": expected safe non-(-0) integer, got " + String(val) + " (CLASS-39).");',
            "      }",
            "      return cleanZero(val);",
            "    }",
            "    function copyIntArray(vec) {",
            "      var out = [];",
            "      for (var i = 0; i < vec.length; i++) {",
            '        out.push(assertSafeNonNegZeroInt(vec[i], "dqf vector[" + i + "]"));',
            "      }",
            "      return out;",
            "    }",
            *emit_utf8_v3_helpers_js("    "),
            "",
        ]
    )

    sh_lines, dqf_mounts, root_core_mounts = emit_shared_unit_members_js(ast, kernel_id, indent="    ")
    lines.extend(sh_lines)

    for dprop, gfn in dqf_mounts:
        lines.append(f"    DQF.{dprop} = {gfn};")

    lines.extend(
        [
            "    var _v3Table = {",
            "      cleanZero: cleanZero,",
            "      floorShr1: floorShr1,",
            "      floorDivPow2V3: floorDivPow2V3,",
            "      floorDivPosV3: floorDivPosV3,",
            "      truncDivV3: truncDivV3,",
            "      euclidModV3: euclidModV3,",
            "      clampIntV3: clampIntV3,",
            "      isSafeIntV3: isSafeIntV3,",
            "      assertSafeNonNegZeroInt: assertSafeNonNegZeroInt,",
            "      copyIntArray: copyIntArray,",
            "      utf8EncodeV3: utf8EncodeV3,",
            "      utf8DecodeV3: utf8DecodeV3",
            "    };",
            "    DQF._v3 = Object.freeze ? Object.freeze(_v3Table) : _v3Table;",
        ]
    )

    if root_core_mounts:
        core_ver = str(attrs.get("dqfCoreVersion", "12.48.0"))
        core_pairs = [f"      version: {js_json(core_ver)}"] + [f"      {ck}: {cv}" for ck, cv in root_core_mounts]
        lines.append("    DQF._dqfCoreApi = {")
        lines.append(",\n".join(core_pairs))
        lines.append("    };")

    if ast.get("breakers"):
        wb_b = [0]
        lines.append("    function _verifyCompiledKernel() {")
        for brk in ast["breakers"]:
            for sblk in brk.get("runtimeStmtBlocks", []):
                lines.extend(emit_v3_stmts_js(sblk, kernel_id, "      ", wb_b))
        lines.append("      return true;")
        lines.append("    }")
        lines.append("    DQF._verifyKernel = _verifyCompiledKernel;")

    lines.extend(
        [
            "    return DQF;",
            "  }",
            "",
            f'  {install_fn}._dqfInstallId = "{install_fn}";',
            "",
            "  function createDQF(optInstallers) {",
            "    var DQF = {};",
            f"    {install_fn}(DQF);",
            "    if (Array.isArray(optInstallers)) {",
            "      for (var i = 0; i < optInstallers.length; i++) DQF.use(optInstallers[i]);",
            "    }",
            "    return DQF;",
            "  }",
            "",
            "  if (root) {",
            "    root.DQF = root.DQF || {};",
            f"    {install_fn}(root.DQF);",
            f"    root.DQF.{install_fn} = {install_fn};",
            "    root.DQF.createDQF = createDQF;",
            "    if (root.DQF._dqfCoreApi) {",
            "      root.DQFCore = root.DQF._dqfCoreApi;",
            "    }",
            '    if (typeof root.DQF._bindRootBridge === "function") {',
            "      root.DQF._bindRootBridge(root);",
            "    }",
            "  }",
            "",
            '  if (typeof module !== "undefined" && module.exports) {',
            f"    module.exports = {{ {install_fn}: {install_fn}, createDQF: createDQF }};",
            "  }",
            '})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));',
            "",
        ]
    )
    js_code = stamp_runtime_js_seal("\n".join(lines), install_fn)
    receipt = {
        "kernelId": kernel_id,
        "externHostsVerified": len(ast.get("externHosts", [])),
        "gradientsEmitted": len(ast.get("gradients", [])),
        "dqfMountedProps": len(dqf_mounts),
        "capabilities": caps,
    }
    return js_code, receipt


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

    if ast["tier"] == "system":
        sys_proof = verify_system_against_rosetta(ast, resolved_path.parent)
        elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
        return {
            "ok": True,
            "tier": "system",
            "id": ast["systemId"],
            "source": str(resolved_path),
            "proofReceipts": sys_proof,
            "elapsedMs": elapsed_ms,
        }

    if ast["tier"] == "kernel":
        js_code, kern_receipt = verify_and_emit_kernel_js(ast, str(resolved_path))
        out_path = resolve_output_path(resolved_path, ast, out_override)
        k_viol = dqf_static_audit.audit_js_source(
            js_code,
            str(out_path),
            strict_float_literals=True,
            check_siso_seams=True,
        )
        if k_viol:
            v0 = k_viol[0]
            raise DqfCompileError(
                f"Emitted KERNEL JS failed CORE+UI STRICT at L{v0.line_no}: {v0.rule_id} ('{v0.token}')"
            )
        if write_output:
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_text(js_code, encoding="utf-8")
            if verify_rosetta:
                k_proc = subprocess.run(
                    [
                        "node",
                        "-e",
                        f"require({json.dumps(str(out_path.resolve()))});"
                        "if(typeof globalThis.DQF._verifyKernel==='function'&&!globalThis.DQF._verifyKernel())process.exit(1);",
                    ],
                    cwd=str(REPO_ROOT),
                    capture_output=True,
                    text=True,
                    check=False,
                )
                if k_proc.returncode != 0:
                    raise DqfCompileError(
                        f"Live _verifyKernel() failed on KERNEL {ast['kernelId']}:\n{k_proc.stderr or k_proc.stdout}"
                    )
        elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
        t_rel = out_path.resolve().relative_to(REPO_ROOT).as_posix() if str(REPO_ROOT) in str(out_path.resolve()) else str(out_path)
        return {
            "ok": True,
            "tier": "kernel",
            "id": ast["kernelId"],
            "brickId": ast["kernelId"],
            "brickIds": [],
            "source": str(resolved_path),
            "output": str(out_path),
            "target": str(out_path.resolve()),
            "targetRel": t_rel,
            "bytesEmitted": len(js_code.encode("utf-8")),
            "boundClauses": [],
            "proofReceipts": kern_receipt,
            "elapsedMs": elapsed_ms,
            "jsCode": js_code,
        }

    if ast["tier"] == "edge":
        if ast.get("mode") == "compiled":
            js_code, ver_list, edge_receipt = verify_and_emit_compiled_edge(ast, resolved_path.parent)
            out_path = resolve_output_path(resolved_path, ast, out_override)
            e_viol = dqf_static_audit.audit_js_source(
                js_code,
                str(out_path),
                strict_float_literals=True,
                check_siso_seams=True,
            )
            if e_viol:
                v0 = e_viol[0]
                raise DqfCompileError(
                    f"Emitted EDGE JS failed CORE+UI STRICT at L{v0.line_no}: {v0.rule_id} ('{v0.token}')"
                )
            if write_output:
                out_path.parent.mkdir(parents=True, exist_ok=True)
                out_path.write_text(js_code, encoding="utf-8")
                if sync_reg:
                    for c_ast in ast["cartridges"]:
                        sync_code_registry(c_ast)
            bids = [c_ast["brickId"] for c_ast in ast["cartridges"]]
            if verify_rosetta and write_output and bids:
                p_proc = subprocess.run(
                    ["node", str(TOOLS_DIR / "probe_brick.js"), *bids],
                    cwd=str(REPO_ROOT),
                    capture_output=True,
                    text=True,
                    check=False,
                )
                if p_proc.returncode != 0:
                    raise DqfCompileError(f"Live probe_brick.js failed on EDGE {'+'.join(bids)}:\n{p_proc.stderr or p_proc.stdout}")
            elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
            t_rel = out_path.resolve().relative_to(REPO_ROOT).as_posix() if str(REPO_ROOT) in str(out_path.resolve()) else str(out_path)
            all_clauses = [cl for v in ver_list for cl in v["boundClauses"]]
            return {
                "ok": True,
                "tier": "edge",
                "mode": "compiled",
                "id": ast["edgeId"],
                "brickId": "+".join(bids),
                "brickIds": bids,
                "source": str(resolved_path),
                "output": str(out_path),
                "target": str(out_path.resolve()),
                "targetRel": t_rel,
                "bytesEmitted": len(js_code.encode("utf-8")),
                "boundClauses": all_clauses,
                "proofReceipts": edge_receipt,
                "elapsedMs": elapsed_ms,
                "jsCode": js_code,
            }
        edge_proof = verify_edge_against_rosetta(ast, run_probe=verify_rosetta)
        elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
        return {
            "ok": True,
            "tier": "edge",
            "mode": "pointer",
            "id": ast["edgeId"],
            "source": str(resolved_path),
            "target": str((REPO_ROOT / str(ast["attrs"]["target"])).resolve()),
            "targetRel": str(ast["attrs"]["target"]),
            "proofReceipts": edge_proof,
            "elapsedMs": elapsed_ms,
        }

    if ast["tier"] == "pack":
        js_code, pack_receipt = verify_and_emit_pack_js(ast, str(resolved_path))
        out_path = resolve_output_path(resolved_path, ast, out_override)
        p_viol = dqf_static_audit.audit_js_source(
            js_code,
            str(out_path),
            strict_float_literals=True,
            check_siso_seams=True,
        )
        if p_viol:
            v0 = p_viol[0]
            raise DqfCompileError(
                f"Emitted PACK JS failed CORE+UI STRICT at L{v0.line_no}: {v0.rule_id} ('{v0.token}')"
            )
        if write_output:
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_text(js_code, encoding="utf-8")
        elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
        return {
            "ok": True,
            "tier": "pack",
            "id": ast["packId"],
            "brickId": pack_receipt["brickId"],
            "brickIds": [pack_receipt["brickId"]],
            "source": str(resolved_path),
            "output": str(out_path),
            "bytesEmitted": len(js_code.encode("utf-8")),
            "boundClauses": [],
            "proofReceipts": pack_receipt,
            "elapsedMs": elapsed_ms,
            "jsCode": js_code,
        }

    register_parsed_unit_port_interfaces(ast)
    carts_list = ast["cartridges"] if ast["tier"] == "package" else [ast]
    verified_list = [
        verify_cartridge_against_rosetta(c_ast, resolved_path.parent, peer_carts=carts_list)
        for c_ast in carts_list
    ]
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
            "    - DIVERGE { RETURN 0; }\n"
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
        '  > gradient encA (inParam: "p", role: "bijective_codec", primary: "encode") { = MESH { RETURN zOpt.ops ? p : [p[1], p[0]]; } }\n'
        '  > gradient decA (inParam: "p", role: "bijective_codec", primary: "decode") { = MESH { RETURN zOpt.ops ? p : [p[1], p[0]]; } }\n'
        "}\n"
        'CARTRIDGE z2.test_b (layer: 0, kind: "codec", rosetta: ["KERNEL"]) {\n'
        '  doc { summary: "b", in: "p", out: "p", guards: ["g"] }\n'
        '  / wedge aPort = bind("z2.test_a")\n'
        "  @ anchor b0 #@(0, 0) [0, 0]\n"
        '  > gradient encB (inParam: "p", role: "bijective_codec", primary: "encode") { = MESH { RETURN aPort.encode(p); } }\n'
        '  > gradient decB (inParam: "p", role: "bijective_codec", primary: "decode") { = MESH { RETURN aPort.decode(p); } }\n'
        "}\n"
    )
    multi_ast = parse_dqf_text(multi_cart_src, "<test_multi>", require_seal=True)
    if multi_ast["tier"] != "package" or len(multi_ast["cartridges"]) != 2:
        raise AssertionError("Multi-CARTRIDGE parser failed to produce package AST")
    ver_list = [verify_cartridge_against_rosetta(c, REPO_ROOT, peer_carts=multi_ast["cartridges"]) for c in multi_ast["cartridges"]]
    emitted_multi_js = emit_js_from_cartridges(multi_ast["cartridges"], ver_list, "<test_multi>")
    if "DQF.bindPort(" in emitted_multi_js or 'ports.optional("zint.uleb128")' not in emitted_multi_js:
        raise AssertionError("Lazy ports.optional emission regressed to eager DQF.bindPort")
    if '"legacyAlias": "testA"' not in emitted_multi_js and 'legacyAlias: "testA"' not in emitted_multi_js:
        raise AssertionError("legacyAlias missing from emitted defineBrick")
    if "wiring:" not in emitted_multi_js:
        raise AssertionError("doc.wiring missing from emitted defineBrick")

    # 14. v3 RAW_BLOCK == 0 fence: `{{{ ... }}}` rejected in lexer
    caught_raw_block = False
    try:
        lex_dqf(
            '_ base dqf.bad_raw (layer: 1) { > gradient g (role: "diverge_view") { = MESH ' + "{{{" + " return 1; " + "}}}" + " } }",
            "<test_raw_block>",
        )
    except DqfCompileError as exc:
        caught_raw_block = "RAW_BLOCK == 0" in str(exc)
    if not caught_raw_block:
        raise AssertionError("Lexer failed to reject legacy {{{ ... }}} raw block in dqfc v3")

    # 15. v3 raw '/' float-division rejection in expression parser
    caught_raw_div = False
    try:
        parse_dqf_text(
            '_ base dqf.bad_fdiv (layer: 1, rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "t", in: "i", out: "o", guards: ["g"] }\n'
            '  > gradient g (inParam: "x", role: "diverge_view") { = MESH { RETURN x / 2; } }\n'
            "}\n",
            "<test_fdiv>",
            require_seal=False,
        )
    except DqfCompileError as exc:
        caught_raw_div = "raw '/' float division is forbidden" in str(exc)
    if not caught_raw_div:
        raise AssertionError("V3ExprParser failed to reject raw '/' float division")

    # 15b. v3 string escape fidelity (\r, \n, \t, \xHH, \uHHHH)
    esc_toks = lex_dqf('"a\\rb\\nc\\td\\x22e\\u005Cf"', "<test_esc>")
    if not esc_toks or esc_toks[0].val != 'a\rb\nc\td"e\\f':
        raise AssertionError(f"Lexer string escape mismatch: {esc_toks}")

    # 16. v3 WHILE_BOUNDED non-positive iteration cap rejection
    caught_wb_cap = False
    try:
        parse_dqf_text(
            '_ base dqf.bad_wb (layer: 1, rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "t", in: "i", out: "o", guards: ["g"] }\n'
            '  > gradient g (inParam: "x", role: "diverge_view") { = MESH { WHILE_BOUNDED (x > 0, 0) { BREAK; } RETURN 0; } }\n'
            "}\n",
            "<test_wb>",
            require_seal=False,
        )
    except DqfCompileError as exc:
        caught_wb_cap = "maxIters must be >= 1" in str(exc)
    if not caught_wb_cap:
        raise AssertionError("V3StmtParser failed to reject WHILE_BOUNDED with cap < 1")

    # 17. v3 pointer-only .edge.dqf rejection on @dqf-generated-from modules (all 6 bedrock files compiled)
    caught_edge_gen = False
    try:
        bad_edge_ast = parse_dqf_text(
            'EDGE edge.bad_siso (target: "src/siso_bus.js", sha256: "' + ("0" * 64) + '", rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
            '  PROVIDES_BRICKS []\n'
            "}\n",
            "<test_edge_gen>",
            require_seal=False,
        )
        verify_edge_against_rosetta(bad_edge_ast, run_probe=False)
    except DqfCompileError as exc:
        caught_edge_gen = "cannot wrap @dqf-generated-from" in str(exc) or "SHA-256 mismatch" in str(exc)
    if not caught_edge_gen:
        raise AssertionError("Edge verifier failed to reject wrapping @dqf-generated-from target")

    # 18. v3 STR token vs operator/punct disambiguation ("-", ";", "]", "}", "?", "~") & null literal in incline
    punct_str_ast = parse_dqf_text(
        'CARTRIDGE dqf.str_punct_test (layer: 1, rosetta: ["KERNEL"]) {\n'
        '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
        '  ^ incline T : table = { arr: null, syms: ["-", ";", "]", "}", "?", "~", ":"] };\n'
        '  > gradient g (inParam: "x", role: "diverge_view") {\n'
        '    = MESH {\n'
        '      LET s = x < 0 ? "-" : "+";\n'
        '      IF (s == ";") { RETURN ";"; }\n'
        '      RETURN s + "]" + "}";\n'
        "    }\n"
        "  }\n"
        "}\n",
        "<test_str_punct>",
        require_seal=False,
    )
    if punct_str_ast["inclines"][0]["value"]["arr"] is not None:
        raise AssertionError("parse_value failed to parse null literal as None")

    # 19. CLASS-03 HTML `</script>` tag-split prevention in emitted JS literals & inclines
    script_tag_ast = parse_dqf_text(
        'CARTRIDGE dqf.script_escape_test (layer: 1, kind: "codec", rosetta: ["KERNEL"]) {\n'
        '  doc { summary: "guards </script> inline rollup", in: "s", out: "s", guards: ["</script> safe"] }\n'
        '  ^ incline TAGS : strList = ["</script>", "</style>"];\n'
        '  @ anchor d0 #@(0, 0) [0, 0]\n'
        '  > gradient enc (inParam: "s", primary: "encode", role: "bijective_codec") { = MESH { RETURN "</script>"; } }\n'
        '  > gradient dec (inParam: "s", primary: "decode", role: "bijective_codec") { = MESH { RETURN "</style>"; } }\n'
        "}\n",
        "<test_script_escape>",
        require_seal=False,
    )
    script_ver = verify_cartridge_against_rosetta(script_tag_ast, REPO_ROOT)
    script_js = emit_js_from_cartridge(script_tag_ast, script_ver)
    if script_js and ("</script" in script_js.lower() or "</style" in script_js.lower()):
        raise AssertionError("emit_js_from_cartridge emitted raw '</script' or '</style' (CLASS-03 HTML rollup hazard)")

    # 20. 180-deg Chiral16 LZ62 PACK tier compilation & manifest tag16 seal
    pack_test_ast = parse_dqf_text(
        'PACK dqf.pack.test_dict (out: "packs/test_dict.pack.js", brickId: "wire.pack_test_dict", dataId: "data.test_dict", rosetta: ["KERNEL", "S23", "S33"]) {\n'
        '  doc { summary: "180-deg test data pack.", in: "u16", out: "u16" }\n'
        '  PAYLOAD { words: ["alpha", "beta", "alpha", "beta"], tags: [17, 12] }\n'
        "}\n",
        "<test_pack>",
        require_seal=False,
    )
    pack_js, pack_rec = verify_and_emit_pack_js(pack_test_ast, "<test_pack>")
    if "DQF.registerPack(" not in pack_js or "DQF.registerData(" not in pack_js or pack_rec["packTag16"] <= 0:
        raise AssertionError("PACK emitter failed to emit registerPack + registerData with valid tag16")

    # 21. CLASS-45 detached SELF_CTX() receiver-method extraction firewall
    caught_detached_m = False
    try:
        det_ast = parse_dqf_text(
            'CARTRIDGE dqf.detached_self_test (layer: 1, rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
            '  > gradient g (inParam: "bpInfo", role: "diverge_view") {\n'
            '    = MESH {\n'
            '      LET fn = bpInfo ? bpInfo.formatInProfile : null;\n'
            '      RETURN fn;\n'
            "    }\n"
            "  }\n"
            "}\n",
            "<test_detached_self>",
            require_seal=False,
        )
        verify_cartridge_against_rosetta(det_ast, REPO_ROOT)
    except DqfCompileError as exc:
        caught_detached_m = "CLASS-45 detached receiver-method extraction" in str(exc)
    if not caught_detached_m:
        raise AssertionError("Validator failed to reject detached SELF_CTX() receiver-method extraction (CLASS-45)")

    # 22. CLASS-46 canonical module-stem CommonJS installer export (out: "src/<stem>.js" -> install_<stem>)
    stem_inst_ast = parse_dqf_text(
        'CARTRIDGE dqf.guitar_arranger (layer: 2, out: "src/music_arrangement.js", rosetta: ["KERNEL"]) {\n'
        '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
        '  > gradient g (inParam: "x", role: "diverge_view") { = MESH { RETURN x; } }\n'
        "}\n",
        "<test_stem_installer>",
        require_seal=False,
    )
    stem_inst_ver = verify_cartridge_against_rosetta(stem_inst_ast, REPO_ROOT)
    stem_inst_js = emit_js_from_cartridge(stem_inst_ast, stem_inst_ver)
    if "module.exports = { install_music_arrangement: install_music_arrangement };" not in stem_inst_js:
        raise AssertionError("emit_js_from_cartridges failed to derive canonical install_<out_stem> export (CLASS-46)")

    # 23. Step A Bidirectional MOUNT_BASE hot-path liveness fence (live_fwd >= 1 and live_rev >= 1 required)
    caught_dead_rev_chamber = False
    try:
        dead_ch_ast = parse_dqf_text(
            'CARTRIDGE dqf.rosetta_synth (layer: 2, rosetta: ["KERNEL", "L12", "S20", "S38"]) {\n'
            '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
            '  MOUNT_BASE galoisBus = "src/dqf/bases/rs1_galois_chamber.base.dqf";\n'
            '  > gradient g (inParam: "x", role: "reversible_fwd") {\n'
            '    + TORQUE {\n'
            '      RETURN STEP_CHAMBER_FWD(galoisBus, [17, 12]);\n'
            "    }\n"
            "  }\n"
            "}\n",
            "<test_dead_rev_chamber>",
            require_seal=False,
        )
        verify_cartridge_against_rosetta(dead_ch_ast, REPO_ROOT)
    except DqfCompileError as exc:
        caught_dead_rev_chamber = "violates bidirectional hot-path liveness" in str(exc)
    if not caught_dead_rev_chamber:
        raise AssertionError("Validator failed to reject MOUNT_BASE with missing live reverse gradient path")

    # 24. Step B SHR1_EXACT static 6*R <= 2^31-1 proof + CHAMBER_BLOCK_FWD/REV in-place aliasing & FUSE latch
    blk_cart_ast = parse_dqf_text(
        'CARTRIDGE dqf.rosetta_synth (layer: 2, kind: "stepper", rosetta: ["KERNEL", "L12", "S20", "S38"]) {\n'
        '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
        '  MOUNT_BASE galoisBus = "src/dqf/bases/rs1_galois_chamber.base.dqf";\n'
        '  @ anchor datum #@(0, 0) [0, 0]\n'
        '  > gradient stepIdFwd (inParam: "p", primary: "stepFwd", role: "reversible_fwd") {\n'
        '    + TORQUE { RETURN STEP_CHAMBER_FWD(galoisBus, p); }\n'
        "  }\n"
        '  > gradient stepIdRev (inParam: "p", primary: "stepRev", role: "reversible_rev") {\n'
        '    + TORQUE { RETURN STEP_CHAMBER_REV(galoisBus, p); }\n'
        "  }\n"
        '  > gradient muxBlk (params: ["buf", "n"], role: "reversible_fwd") {\n'
        '    + TORQUE { RETURN CHAMBER_BLOCK_FWD(galoisBus, buf, buf, n); }\n'
        "  }\n"
        '  > gradient demuxBlk (params: ["buf", "n"], role: "reversible_rev") {\n'
        '    + TORQUE { RETURN CHAMBER_BLOCK_REV(galoisBus, buf, buf, n); }\n'
        "  }\n"
        '  ! breaker blk_proof {\n'
        '    runtime_checks {\n'
        '      LET orig = NEW_I32(128);\n'
        '      LET work = NEW_I32(128);\n'
        '      FOR i IN 0..<64 {\n'
        '        LET a = (i * 1973) - 60000;\n'
        '        LET b = ((i & 1) == 0 ? 1 : -1) * (i * 911);\n'
        '        SET orig[2 * i] = a;\n'
        '        SET orig[2 * i + 1] = b;\n'
        '        SET work[2 * i] = a;\n'
        '        SET work[2 * i + 1] = b;\n'
        "      }\n"
        '      CALL muxBlk(work, 64);\n'
        '      ASSERT (work[2] != orig[2]);\n'
        '      CALL demuxBlk(work, 64);\n'
        '      FOR j IN 0..<128 { ASSERT (work[j] == orig[j]); }\n'
        '      LET tripped = false;\n'
        '      LET hot = NEW_I32(2);\n'
        '      SET hot[0] = 6000000;\n'
        '      SET hot[1] = 5000000;\n'
        '      TRY { CALL muxBlk(hot, 1); } CATCH (err) { SET tripped = (err INSTANCEOF RangeError); }\n'
        '      ASSERT (tripped && INSPECT_CHAMBER(galoisBus).tripped == 1);\n'
        "    }\n"
        "  }\n"
        "}\n",
        "<test_chamber_block>",
        require_seal=False,
    )
    blk_ver = verify_cartridge_against_rosetta(blk_cart_ast, REPO_ROOT)
    blk_js = emit_js_from_cartridge(blk_cart_ast, blk_ver)
    if ">> 1)" not in blk_js or "stepBlockRev_galoisBus" not in blk_js or "for (var f = nf - 1; f >= 0; f--)" not in blk_js:
        raise AssertionError("CHAMBER_BLOCK codegen missing static `>> 1` or `nf - 1 -> 0` LIFO reverse stride")
    blk_run = subprocess.run(
        ["node", "-e", "require('./src/siso_bus.js');" + blk_js + ";if(!globalThis.DQF.bricks['dqf.rosetta_synth'].verify())process.exit(1);"],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if blk_run.returncode != 0:
        raise AssertionError(f"CHAMBER_BLOCK live Node proof failed:\n{blk_run.stderr or blk_run.stdout}")
    wide_iv = orbit_expr_interval({"kind": "var", "name": "W"}, UNSIGNED_RAILS["u32_rail"]["R"])
    wide_shr_js = emit_orbit_expr_js(
        {"kind": "call", "fn": "SHR1_EXACT", "args": [{"kind": "var", "name": "W"}]},
        UNSIGNED_RAILS["u32_rail"]["shr31Safe"],
        "RAIL_MAX",
        UNSIGNED_RAILS["u32_rail"]["R"],
    )
    if wide_iv[1] <= 2147483647 or "floorShr1(" not in wide_shr_js:
        raise AssertionError("SHR1_EXACT failed to fall back to floorShr1 on u32_rail")

    # 25. Step C EXTERN_HOST Tier Fence: forbidden inside CARTRIDGE (allowed ONLY in EDGE / KERNEL)
    caught_eh_tier = False
    try:
        parse_dqf_text(
            'CARTRIDGE dqf.bad_eh (layer: 1, rosetta: ["KERNEL"]) {\n'
            '  EXTERN_HOST h () ALLOW ["Date"] ' + "{{{" + " return Date.now(); " + "}}}" + "\n"
            "}\n",
            "<test_eh_tier>",
            require_seal=False,
        )
    except DqfCompileError as exc:
        caught_eh_tier = "RAW_BLOCK == 0" in str(exc)
    if not caught_eh_tier:
        raise AssertionError("Lexer/parser failed to reject EXTERN_HOST inside CARTRIDGE")

    # 26. Step C EXTERN_HOST Leaf-Only Fence: >12 lines, loops, bit-shifts, inner closures, and unlisted capabilities
    for bad_case, bad_body, exp_frag in [
        ("over_12", "\n".join(f"var v{k} = {k};" for k in range(13)) + "\nreturn v0;", "max 12 leaf lines"),
        ("loop", "for (var i = 0; i < 4; i++) {}\nreturn 0;", "forbids loops"),
        ("shift", "return (x << 1);", "forbids arithmetic bit-shifts"),
        ("closure", "return function () { return 1; };", "forbids inner closures"),
        ("unlisted_cap", "return localStorage.getItem(x);", "not listed in ALLOW"),
    ]:
        caught_leaf = False
        try:
            eh_bad_ast = parse_dqf_text(
                'EDGE bad_leaf (out: "src/host_bridge.js", rosetta: ["KERNEL"]) {\n'
                '  CAPABILITIES ["Date"]\n'
                '  EXTERN_HOST fnLeaf (params: ["x"]) ALLOW ["Date"] ' + "{{{\n" + bad_body + "\n}}}\n"
                '  CARTRIDGE host.test_leaf (layer: 1, rosetta: ["KERNEL"]) {\n'
                '    doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
                '    > gradient g (inParam: "x", role: "diverge_view") { = MESH { RETURN fnLeaf(x); } }\n'
                "  }\n"
                "}\n",
                f"<test_eh_{bad_case}>",
                require_seal=False,
            )
            verify_and_emit_compiled_edge(eh_bad_ast, REPO_ROOT)
        except DqfCompileError as exc:
            caught_leaf = exp_frag in str(exc)
        if not caught_leaf:
            raise AssertionError(f"EXTERN_HOST Leaf-Only Fence failed to reject '{bad_case}' (expected '{exp_frag}')")

    # 27. Step C Compiled EDGE & KERNEL Envelope Emission (inside install_<unit>, Closures == 0, Object.freeze bootstrap)
    good_edge_ast = parse_dqf_text(
        'EDGE good_wasm (out: "src/wasm_qsp_int24.js", rosetta: ["KERNEL"]) {\n'
        '  CAPABILITIES ["WebAssembly"]\n'
        '  EXTERN_HOST hasWasm () ALLOW ["WebAssembly"] ' + "{{{\n"
        '    return typeof WebAssembly === "object" && WebAssembly !== null ? 1 : 0;\n'
        "  }}}\n"
        '  CARTRIDGE dqf.test_wasm_edge (layer: 1, kind: "codec", rosetta: ["KERNEL"]) {\n'
        '    doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
        '    @ anchor d0 #@(0, 0) [0, 0]\n'
        '    > gradient enc (inParam: "x", primary: "encode", role: "bijective_codec") { = MESH { RETURN x + hasWasm(); } }\n'
        '    > gradient dec (inParam: "x", primary: "decode", role: "bijective_codec") { = MESH { RETURN x - hasWasm(); } }\n'
        "  }\n"
        "}\n",
        "<test_good_edge>",
        require_seal=False,
    )
    good_edge_js, _ge_ver, ge_rec = verify_and_emit_compiled_edge(good_edge_ast, REPO_ROOT)
    if ge_rec["externHostsVerified"] != 1 or "function install_wasm_qsp_int24(DQF)" not in good_edge_js:
        raise AssertionError("Compiled EDGE emitter failed to emit EXTERN_HOST inside install_<stem>(DQF)")
    if good_edge_js.index("function hasWasm()") < good_edge_js.index("function install_wasm_qsp_int24(DQF)"):
        raise AssertionError("EXTERN_HOST leaked outside install_<stem>(DQF) (breaks Worker .toString() serialization)")

    kern_test_ast = parse_dqf_text(
        'KERNEL dqf.kernel.test_bus (out: "src/siso_bus.js", installer: "install_siso_bus", rosetta: ["KERNEL", "S23"]) {\n'
        '  CAPABILITIES ["Object"]\n'
        '  EXTERN_HOST freezeObj (params: ["o"]) ALLOW ["Object"] ' + "{{{\n"
        "    return Object.freeze ? Object.freeze(o) : o;\n"
        "  }}}\n"
        '  init { LET reg = EMPTY_MAP(); }\n'
        '  > gradient cleanZero (inParam: "x", dqfProp: "cleanZero", role: "diverge_view") {\n'
        '    = MESH { RETURN x == 0 ? 0 : x; }\n'
        "  }\n"
        '  > gradient seal (inParam: "o", dqfProp: "seal", role: "diverge_view") {\n'
        '    = MESH { RETURN freezeObj(o); }\n'
        "  }\n"
        "}\n",
        "<test_kernel_bus>",
        require_seal=False,
    )
    kern_js, kern_rec = verify_and_emit_kernel_js(kern_test_ast, "<test_kernel_bus>")
    if kern_rec["dqfMountedProps"] != 2 or "createDQF: createDQF" not in kern_js or "root.DQF = root.DQF || {};" not in kern_js:
        raise AssertionError("KERNEL emitter failed to emit root.DQF bootstrap + createDQF + Object.freeze leaf")

    # 28. Step C.6 100% @dqf-generated-from repo coverage (0 uncompiled src/*.js or packs/*.js, 0 pointer .edge.dqf)
    for js_mod in sorted(list((REPO_ROOT / "src").glob("*.js")) + list((REPO_ROOT / "packs").glob("*.js"))):
        if "@dqf-generated-from" not in js_mod.read_text(encoding="utf-8")[:256]:
            raise AssertionError(f"JS module {js_mod} missing @dqf-generated-from AOT header")
    for ep_mod in sorted((REPO_ROOT / "src" / "dqf" / "edges").glob("*.edge.dqf")):
        ep_ast = parse_dqf_file(ep_mod, require_seal=True)
        if ep_ast.get("mode") != "compiled":
            raise AssertionError(f"Pointer-only .edge.dqf manifest still present: {ep_mod}")

    # 29. Step D .sys.dqf BUS_BUDGET [L01] conservation & rail FUSE headroom fence
    caught_sys_bus = False
    try:
        bad_sys_bus = parse_dqf_text(
            'SYSTEM sys.bad_bus (rosetta: ["KERNEL", "L01"]) {\n'
            '  BUS_BUDGET hot_bus (rail: "u24_pcm_rail") {\n'
            "    tapsBps: [6000, 2426, 1005, 711],\n"
            "    sources: [\n"
            '      { port: "dqf.rosetta_synth", peakAbs: 8388607, weightBps: 6000 },\n'
            '      { port: "dqf.voice_foundry", peakAbs: 8388607, weightBps: 2426 },\n'
            '      { port: "dqf.s26_timber_room", peakAbs: 8388607, weightBps: 1005 },\n'
            '      { port: "dqf.s31_band_turnaround", peakAbs: 8388607, weightBps: 711 }\n'
            "    ]\n"
            "  }\n"
            '  PARALLEL_RECOMBINE p0 (recombineAt: "dqf.galois_dac") [\n'
            '    { branch: "a", port: "dqf.osc_rotor", latticeNum: 1, latticeDen: 1, allpassDelayTicks: 1 },\n'
            '    { branch: "b", port: "dqf.env_s20", latticeNum: 1, latticeDen: 1, allpassDelayTicks: 1 }\n'
            "  ];\n"
            "  DUPLEX_ORBIT_PROOF dp0 { plant: \"dqf.osc_rotor\", damper: \"dqf.s20_damper\", ticks: 1000 }\n"
            "}\n",
            "<test_sys_bus>",
            require_seal=False,
        )
        verify_system_against_rosetta(bad_sys_bus, REPO_ROOT)
    except DqfCompileError as exc:
        caught_sys_bus = "10000 bps" in str(exc)
    if not caught_sys_bus:
        raise AssertionError("SYSTEM verifier failed to reject non-10000 bps BUS_BUDGET")

    # 30. Step D .sys.dqf PARALLEL_RECOMBINE tick-latency skew rejection
    caught_sys_lat = False
    try:
        bad_sys_lat = parse_dqf_text(
            'SYSTEM sys.bad_lat (rosetta: ["KERNEL", "L01"]) {\n'
            '  BUS_BUDGET ok_bus (rail: "u24_pcm_rail") {\n'
            "    tapsBps: [5858, 2426, 1005, 711],\n"
            "    sources: [\n"
            '      { port: "dqf.rosetta_synth", peakAbs: 8388607, weightBps: 5858 },\n'
            '      { port: "dqf.voice_foundry", peakAbs: 8388607, weightBps: 2426 },\n'
            '      { port: "dqf.s26_timber_room", peakAbs: 8388607, weightBps: 1005 },\n'
            '      { port: "dqf.s31_band_turnaround", peakAbs: 8388607, weightBps: 711 }\n'
            "    ]\n"
            "  }\n"
            '  PARALLEL_RECOMBINE p_skew (recombineAt: "dqf.galois_dac") [\n'
            '    { branch: "a", port: "dqf.osc_rotor", latticeNum: 1, latticeDen: 1, allpassDelayTicks: 8 },\n'
            '    { branch: "b", port: "dqf.env_s20", latticeNum: 8, latticeDen: 1, allpassDelayTicks: 2 }\n'
            "  ];\n"
            "  DUPLEX_ORBIT_PROOF dp0 { plant: \"dqf.osc_rotor\", damper: \"dqf.s20_damper\", ticks: 1000 }\n"
            "}\n",
            "<test_sys_lat>",
            require_seal=False,
        )
        verify_system_against_rosetta(bad_sys_lat, REPO_ROOT)
    except DqfCompileError as exc:
        caught_sys_lat = "tick-latency skew" in str(exc)
    if not caught_sys_lat:
        raise AssertionError("SYSTEM verifier failed to reject parallel branch tick-latency skew")

    # 31. Step D .sys.dqf live 1,000-tick DQF.duplexOrbit contraction (<= 4142 bps) & 0-LSB rewind proof
    good_sys = parse_dqf_text(
        'SYSTEM sys.good_test (rosetta: ["KERNEL", "L01", "S20", "S27", "S38"]) {\n'
        '  BUS_BUDGET ok_bus (rail: "u24_pcm_rail") {\n'
        "    tapsBps: [5858, 2426, 1005, 711],\n"
        "    sources: [\n"
        '      { port: "dqf.rosetta_synth", peakAbs: 8388607, weightBps: 5858 },\n'
        '      { port: "dqf.voice_foundry", peakAbs: 8388607, weightBps: 2426 },\n'
        '      { port: "dqf.s26_timber_room", peakAbs: 8388607, weightBps: 1005 },\n'
        '      { port: "dqf.s31_band_turnaround", peakAbs: 8388607, weightBps: 711 }\n'
        "    ],\n"
        '    jointRegulation: { port: "dqf.galois_dac", maxJointPeak: 8388607 }\n'
        "  }\n"
        '  PARALLEL_RECOMBINE p_ok (recombineAt: "dqf.galois_dac") [\n'
        '    { branch: "a", port: "dqf.osc_rotor", latticeNum: 1, latticeDen: 1, allpassDelayTicks: 8 },\n'
        '    { branch: "b", port: "dqf.env_s20", latticeNum: 8, latticeDen: 1, allpassDelayTicks: 1 }\n'
        "  ];\n"
        "  DUPLEX_ORBIT_PROOF dp_ok {\n"
        '    plant: "dqf.osc_rotor",\n'
        '    damper: "dqf.s20_damper",\n'
        "    ticks: 1000,\n"
        "    maxAmp: 12,\n"
        "    feedbackDiv: 64,\n"
        "    ceilingBps: 4142,\n"
        "    seedDc: [0, 0],\n"
        "    seedAmp: 8\n"
        "  }\n"
        "}\n",
        "<test_sys_good>",
        require_seal=False,
    )
    sys_rec = verify_system_against_rosetta(good_sys, REPO_ROOT)
    if not sys_rec["duplexOrbitsVerified"] or sys_rec["duplexOrbitsVerified"][0]["rewindDeltaLsb"] != 0:
        raise AssertionError("SYSTEM verifier failed live 1,000-tick duplexOrbit 0-LSB contraction proof")

    # 32. CLASS-47 Bare-ECMAScript VM (TextEncoder === undefined) pure-integer RFC-3629 UTF-8 fallback
    utf8_helper_src = "\n".join(emit_utf8_v3_helpers_js(""))
    utf8_js = (
        "const vm = require('vm');\n"
        "const env = { Uint8Array, String, TypeError };\n"
        "env.globalThis = env;\n"
        "vm.runInNewContext(" + json.dumps(utf8_helper_src) + " + `"
        "\nvar msg = 'DQF_Z[sqrt(2)]_\\u00E9_\\u21C4_\\uD835\\uDD38';"
        "\nvar bytes = utf8EncodeV3(msg);"
        "\nif (utf8DecodeV3(bytes, true) !== msg) throw new Error('roundtrip mismatch');"
        "\nvar threw = false;"
        "\ntry { utf8DecodeV3(new Uint8Array([192, 128]), true); } catch (e) { threw = e instanceof TypeError; }"
        "\nif (!threw) throw new Error('overlong strict check failed');"
        "\nvar ok = (bytes.length === 26);"
        "\n`, env);\n"
        "if (!env.ok) { console.error('len mismatch'); process.exit(1); }\n"
    )
    u_proc = subprocess.run(["node", "-e", utf8_js], cwd=str(REPO_ROOT), capture_output=True, text=True, check=False)
    if u_proc.returncode != 0:
        raise AssertionError(f"CLASS-47 bare-VM UTF-8 fallback self-test failed: {u_proc.stderr or u_proc.stdout}")

    # 33. Runtime JS SEAL16 verification + 1-byte tamper rejection
    seal_cart_ast = parse_dqf_text(
        'CARTRIDGE dqf.test_seal16_probe (layer: 1, kind: "stepper", strictOrbital: true, rosetta: ["KERNEL", "S38"]) {\n'
        '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
        '  @ anchor datum #@(0, 0) [0, 0]\n'
        '  > gradient fwd (inParam: "p", primary: "stepFwd", role: "reversible_fwd") {\n'
        '    + TORQUE { RETURN [p[0] + p[1], p[1]]; }\n'
        "  }\n"
        '  > gradient rev (inParam: "p", primary: "stepRev", role: "reversible_rev") {\n'
        '    + TORQUE { RETURN [p[0] - p[1], p[1]]; }\n'
        "  }\n"
        "}\n",
        "<test_seal16_probe>",
        require_seal=False,
    )
    seal_ver = verify_cartridge_against_rosetta(seal_cart_ast, REPO_ROOT)
    seal_js = emit_js_from_cartridge(seal_cart_ast, seal_ver)
    verify_runtime_js_seal(seal_js, "<test_seal16_probe>")
    tampered_js = seal_js.replace("p[0] + p[1]", "p[0] - p[1]", 1)
    caught_py_tamper = False
    try:
        verify_runtime_js_seal(tampered_js, "<test_seal16_tampered>")
    except DqfCompileError as exc:
        caught_py_tamper = "SEAL BREAKER" in str(exc)
    if not caught_py_tamper:
        raise AssertionError("verify_runtime_js_seal failed to reject 1-byte tampered JS")

    # 34. ORB-01..09 clean-room strictOrbital enforcement (rejects IIR, exported non-primary .ops, & >0 debt)
    for bad_orb_tag, bad_orb_src, exp_orb_code in [
        (
            "iir",
            'CARTRIDGE dqf.bad_orb_iir (layer: 1, kind: "stepper", strictOrbital: true, rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
            '  @ anchor datum #@(0, 0) [0, 0]\n'
            '  > gradient fwd (inParam: "p", primary: "stepFwd", role: "reversible_fwd") {\n'
            '    + TORQUE { LET y = p[1]; SET y = y + FLOOR_DIV_POW2((p[0] - y) * 64, 1024); RETURN [p[0], y]; }\n'
            "  }\n"
            '  > gradient rev (inParam: "p", primary: "stepRev", role: "reversible_rev") {\n'
            '    + TORQUE { RETURN p; }\n'
            "  }\n"
            "}\n",
            "ORB-02",
        ),
        (
            "ops_leak",
            'CARTRIDGE dqf.bad_orb_ops (layer: 1, kind: "stepper", strictOrbital: true, rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
            '  @ anchor datum #@(0, 0) [0, 0]\n'
            '  > gradient sideDoor (inParam: "p", role: "diverge_view") { = MESH { RETURN p; } }\n'
            '  > gradient fwd (inParam: "p", primary: "stepFwd", role: "reversible_fwd") { + TORQUE { RETURN p; } }\n'
            '  > gradient rev (inParam: "p", primary: "stepRev", role: "reversible_rev") { + TORQUE { RETURN p; } }\n'
            "}\n",
            "ORB-08",
        ),
    ]:
        caught_orb = False
        try:
            b_ast = parse_dqf_text(bad_orb_src, f"<test_orb_{bad_orb_tag}>", require_seal=False)
            verify_cartridge_against_rosetta(b_ast, REPO_ROOT)
        except DqfCompileError as exc:
            caught_orb = exp_orb_code in str(exc)
        if not caught_orb:
            raise AssertionError(f"strictOrbital law verifier failed to reject '{bad_orb_tag}' with {exp_orb_code}")

    # 35. CLASS-65 lexical LET use-before-declaration firewall (blocks var-hoisting undefined/NaN bugs)
    caught_ubd = False
    try:
        ubd_ast = parse_dqf_text(
            'CARTRIDGE dqf.bad_let_ubd (layer: 1, kind: "codec", rosetta: ["KERNEL"]) {\n'
            '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
            '  @ anchor datum #@(0, 0) 0\n'
            '  > gradient enc (inParam: "x", primary: "encode", role: "mesh") {\n'
            '    = MESH { LET y = x + salt * 4; LET salt = 2; RETURN y; }\n'
            "  }\n"
            '  > gradient dec (inParam: "x", primary: "decode", role: "mesh") { = MESH { RETURN x; } }\n'
            "}\n",
            "<test_class65_ubd>",
            require_seal=False,
        )
        verify_cartridge_against_rosetta(ubd_ast, REPO_ROOT)
    except DqfCompileError as exc:
        caught_ubd = "CLASS-65" in str(exc)
    if not caught_ubd:
        raise AssertionError("CLASS-65 lexical LET firewall failed to reject use-before-declaration")

    # 36. CLASS-65 cross-port `/ wedge` & `~ spectrum` compile-time typechecker (Order 1)
    port_provider_ast = parse_dqf_text(
        'CARTRIDGE dqf.test_port_provider (layer: 1, kind: "stepper", rosetta: ["KERNEL", "S38"]) {\n'
        '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
        '  ~ spectrum TEST_CMD (tag: "CMD") {\n'
        '    $ becklin frameTag : str\n'
        '    ratioNum : int[1..65536]\n'
        '    optTrim : int[0..1024] (optional)\n'
        "  }\n"
        '  @ anchor datum #@(0, 0) { frameTag: "CMD", ratioNum: 1 }\n'
        '  > gradient stepF (inParam: "cmd", schema: "TEST_CMD", tag: "CMD", primary: "stepFwd", role: "reversible_fwd") {\n'
        '    + TORQUE { RETURN cmd; }\n'
        "  }\n"
        '  > gradient stepR (inParam: "cmd", schema: "TEST_CMD", tag: "CMD", primary: "stepRev", role: "reversible_rev") {\n'
        '    + TORQUE { RETURN cmd; }\n'
        "  }\n"
        '  > gradient tune (params: ["cmd"], schema: "TEST_CMD", tag: "CMD", role: "diverge_view") {\n'
        '    = MESH { RETURN cmd.ratioNum; }\n'
        "  }\n"
        "}\n",
        "<test_port_provider>",
        require_seal=False,
    )
    for bad_port_tag, bad_body_line, exp_tag in [
        ("dead_ops", 'LET pOps = pPort.ops; RETURN pOps.wQ24FromRatio(1);', "DEAD PORT OPS"),
        ("bad_pin", "RETURN pPort.encode(x);", "INVALID PORT PIN"),
        ("foreign_key", 'LET st = { frameTag: "CMD", ratioNum: 3, bogusKey: 9 }; RETURN pPort.stepFwd(st);', "SPECTRUM PORT TYPECHECK"),
        ("missing_req", 'RETURN pPort.ops.tune({ frameTag: "CMD" });', "SPECTRUM PORT TYPECHECK"),
        ("excess_arity", 'RETURN pPort.ops.tune({ frameTag: "CMD", ratioNum: 2 }, 99);', "PORT ARITY MISMATCH"),
    ]:
        caught_pt = False
        try:
            caller_ast = parse_dqf_text(
                'CARTRIDGE dqf.test_port_caller (layer: 2, kind: "codec", rosetta: ["KERNEL"]) {\n'
                '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
                '  / wedge pPort = bind("dqf.test_port_provider")\n'
                '  @ anchor datum #@(0, 0) 0\n'
                '  > gradient enc (inParam: "x", primary: "encode", role: "mesh") {\n'
                f"    = MESH {{ {bad_body_line} }}\n"
                "  }\n"
                '  > gradient dec (inParam: "x", primary: "decode", role: "mesh") { = MESH { RETURN x; } }\n'
                "}\n",
                f"<test_port_{bad_port_tag}>",
                require_seal=False,
            )
            verify_cartridge_against_rosetta(caller_ast, REPO_ROOT, peer_carts=[port_provider_ast, caller_ast])
        except DqfCompileError as exc:
            caught_pt = exp_tag in str(exc)
        if not caught_pt:
            raise AssertionError(f"CLASS-65 cross-port/spectrum checker failed to reject '{bad_port_tag}' ({exp_tag})")

    # 37. Compile-Time SISO Wiring & Cheat X-Ray Analyzer (Rule 14 / ORB-09..10)
    xray_test_ast = parse_dqf_text(
        'CARTRIDGE dqf.test_xray_probe (layer: 2, kind: "codec", requires: ["dqf.ghost_dep"], rosetta: ["KERNEL"]) {\n'
        '  doc { summary: "s", in: "i", out: "o", guards: ["g"] }\n'
        '  / wedge distPort = bind("dqf.distortion_cartridge")\n'
        '  / wedge ghostPort = bind("dqf.ghost_dep")\n'
        '  @ anchor datum #@(0, 0) 0\n'
        '  > gradient renderAudioInt24 (params: ["nSamples", "codeIn"], role: "mesh") {\n'
        '    = MESH {\n'
        '      LET dOps = distPort.ops;\n'
        '      LET cfg = dOps.decodeDist13(codeIn);\n'
        '      LET lp = 0;\n'
        '      FOR i IN 0 ..< nSamples {\n'
        '        SET lp = lp + TRUNC_DIV((codeIn - lp) * 128, 1024);\n'
        '      }\n'
        '      RETURN lp + cfg.driveIdx;\n'
        '    }\n'
        '  }\n'
        '  > gradient enc (inParam: "x", primary: "encode", role: "mesh") { = MESH { RETURN x; } }\n'
        '  > gradient dec (inParam: "x", primary: "decode", role: "mesh") { = MESH { RETURN x; } }\n'
        '}\n',
        "<test_xray_probe>",
        require_seal=False,
    )
    FROZEN_LEGACY_DSP_RATCHET["dqf.test_xray_probe"] = 2
    try:
        xr_res = inspect_cartridge_wiring_xray(xray_test_ast)
    finally:
        FROZEN_LEGACY_DSP_RATCHET.pop("dqf.test_xray_probe", None)
    if (
        "dqf.ghost_dep" not in xr_res["ghostPorts"]
        or xr_res["sampleLoopCount"] < 1
        or xr_res["uncarriedIirCount"] < 1
        or not xr_res["orb09Reaches"]
    ):
        raise AssertionError(f"SISO Wiring X-Ray self-test failed to detect ghost/IIR/XX1 reach: {xr_res}")

    elapsed_ms = (time.perf_counter_ns() - t0) // 1000000
    return {"ok": True, "checks": 37, "elapsedMs": elapsed_ms}


def main(argv: Sequence[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="DQF v2 4-Tier Unsigned-Rail (.dqf) AOT Compiler & Chiral16 File Healer")
    ap.add_argument("--self-test", action="store_true", help="Run compiler, orbit-bijection & Chiral16 seal self-tests")
    ap.add_argument("--emit-wiring-xray", action="store_true", help="Emit compile-time SISO wiring, chamber duty & Rule-14 cheat X-Ray")
    ap.add_argument("--json", action="store_true", help="Emit JSON output when combined with --emit-wiring-xray")
    sub = ap.add_subparsers(dest="cmd")

    p_seal = sub.add_parser("seal", help="Stamp or refresh Chiral16 1-bit self-healing SEAL footers on .dqf files")
    p_seal.add_argument("sources", nargs="+", help="Paths to .dqf files")

    p_heal = sub.add_parser("heal", help="Verify and 1-bit self-heal sealed .dqf files in-place")
    p_heal.add_argument("sources", nargs="*", help="Paths to .dqf files (defaults to all src/dqf/**/*.dqf)")

    p_ast = sub.add_parser("dump-ast", help="Verify SEAL, parse a .dqf file, and dump its typed JSON AST")
    p_ast.add_argument("source", type=str, help="Path to .dqf source file")

    p_cmp = sub.add_parser("compile", help="Verify SEAL & compile .dqf unit(s) into zero-closure src/*.js")
    p_cmp.add_argument("sources", nargs="*", help="Path(s) to .dqf source file(s)")
    p_cmp.add_argument("--all", action="store_true", help="Compile all src/dqf/*.cart.dqf cartridges")
    p_cmp.add_argument("--out", type=str, default="", help="Optional output JS path override (single source only)")
    p_cmp.add_argument("--sync-registry", action="store_true", help="Sync # lattice metadata to lexicons/dqf_code_registry.json")
    p_cmp.add_argument("--verify-rosetta", action="store_true", help="Run live probe_brick.js + rosetta_oracle.py post-compile gate")
    p_cmp.add_argument("--json", action="store_true", help="Print JSON compile receipt")

    p_chk = sub.add_parser("check", help="Verify all .dqf SEALs, orbit bijections, base trees, and 0-byte JS sync")
    p_chk.add_argument("sources", nargs="*", help="Paths to .dqf files (defaults to all src/dqf/**/*.dqf)")
    p_chk.add_argument("--emit-wiring-xray", action="store_true", help="Also emit compile-time SISO wiring & Rule-14 cheat X-Ray")
    p_chk.add_argument("--json", action="store_true", help="Emit X-Ray report as JSON")

    args = ap.parse_args(argv)

    if args.self_test:
        st = run_compiler_self_test()
        print(f"[DQFC SELF-TEST PASS] {st['checks']}/{st['checks']} v2 rail, bijection & Chiral16 seal fences verified ({st['elapsedMs']} ms)")
        return 0

    if args.emit_wiring_xray and not args.cmd:
        rep = build_wiring_xray_report()
        if args.json:
            print(json.dumps(rep, indent=2))
        else:
            print(format_wiring_xray_text(rep))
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
                    raw_mp = refresh_edge_sha256_if_applicable(mp.read_text(encoding="utf-8"))
                    stamped = stamp_dqf_text_seal(raw_mp)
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
            src_list = [pathlib.Path(p) for p in args.sources]
            if args.all:
                kern_p = REPO_ROOT / "src" / "dqf" / "siso_bus.kernel.dqf"
                if kern_p.is_file():
                    src_list.append(kern_p)
                edges_dir = REPO_ROOT / "src" / "dqf" / "edges"
                if edges_dir.is_dir():
                    for ep in sorted(edges_dir.glob("*.edge.dqf")):
                        e_ast = parse_dqf_file(ep, require_seal=True)
                        if e_ast.get("mode") == "compiled":
                            src_list.append(ep)
                packs_dir = REPO_ROOT / "src" / "dqf" / "packs"
                if packs_dir.is_dir():
                    src_list.extend(sorted(packs_dir.glob("*.pack.dqf")))
                src_list.extend(sorted((REPO_ROOT / "src" / "dqf").rglob("*.cart.dqf")))
            if not src_list:
                raise DqfCompileError("compile requires at least one .dqf path or --all")
            if args.out and len(src_list) > 1:
                raise DqfCompileError("--out cannot be combined with multiple .dqf sources")
            receipts = []
            for sp in src_list:
                res = compile_one_file(
                    sp,
                    out_override=args.out,
                    write_output=True,
                    sync_reg=args.sync_registry,
                    verify_rosetta=args.verify_rosetta,
                )
                receipt = {k: v for k, v in res.items() if k != "jsCode"}
                receipts.append(receipt)
                if not args.json:
                    if res["tier"] in ("cartridge", "pack", "kernel") or (res["tier"] == "edge" and res.get("mode") == "compiled"):
                        print(
                            f"[DQFC COMPILE PASS] {res['brickId']} -> {pathlib.Path(res['output']).relative_to(REPO_ROOT).as_posix()} "
                            f"({res['bytesEmitted']} B, clauses={len(res['boundClauses'])}, proofs={res['proofReceipts']}, {res['elapsedMs']} ms)"
                        )
                    else:
                        print(
                            f"[DQFC VERIFY PASS] {res['tier'].upper()} {res['id']} (proofs={res['proofReceipts']}, {res['elapsedMs']} ms)"
                        )
            if args.json:
                print(json.dumps(receipts[0] if len(receipts) == 1 else receipts, indent=2))
            return 0

        if args.cmd == "check":
            dqf_files = [pathlib.Path(p) for p in args.sources] if args.sources else discover_all_dqf_files()
            if not dqf_files:
                print("[DQFC CHECK] 0 .dqf files found.")
                return 0
            orbit_cnt = 0
            chamber_cnt = 0
            cart_cnt = 0
            pack_cnt = 0
            page_cnt = 0
            sys_cnt = 0
            edge_cnt = 0
            kernel_cnt = 0
            covered_js: set[pathlib.Path] = set()
            allowed_bedrock = {
                "src/siso_bus.js",
                "src/host_bridge.js",
                "src/ui_lens.js",
                "src/ui_studio.js",
                "src/zint_wasm.js",
                "src/wasm_qsp_int24.js",
            }
            for df in dqf_files:
                res = compile_one_file(df, write_output=False)
                if res["tier"] == "orbit":
                    orbit_cnt += 1
                elif res["tier"] in ("module", "base"):
                    chamber_cnt += 1
                elif res["tier"] == "page":
                    page_cnt += 1
                elif res["tier"] == "system":
                    sys_cnt += 1
                elif res["tier"] == "edge" and res.get("mode") != "compiled":
                    print(
                        f"[DQFC BEDROCK FAIL] Pointer-only .edge.dqf manifest '{df}' is forbidden in v3; compile all bedrock edges directly to @dqf-generated-from JS.",
                        file=sys.stderr,
                    )
                    return 1
                else:
                    if res["tier"] == "pack":
                        pack_cnt += 1
                    elif res["tier"] == "kernel":
                        kernel_cnt += 1
                        t_rel = str(res["targetRel"]).replace("\\", "/")
                        if t_rel != "src/siso_bus.js":
                            print(
                                f"[DQFC KERNEL FAIL] Unauthorized .kernel.dqf target '{t_rel}' (only src/siso_bus.js is permitted).",
                                file=sys.stderr,
                            )
                            return 1
                    elif res["tier"] == "edge":
                        edge_cnt += 1
                        t_rel = str(res["targetRel"]).replace("\\", "/")
                        if t_rel not in allowed_bedrock:
                            print(
                                f"[DQFC BEDROCK FAIL] Unauthorized compiled .edge.dqf target '{t_rel}' (only the 6 bedrock files are permitted).",
                                file=sys.stderr,
                            )
                            return 1
                    else:
                        cart_cnt += 1
                    out_p = pathlib.Path(res["output"])
                    if not out_p.is_file():
                        print(f"[DQFC DRIFT FAIL] Missing compiled target {out_p} for {df}", file=sys.stderr)
                        return 1
                    live_js = out_p.read_text(encoding="utf-8")
                    verify_runtime_js_seal(live_js, str(out_p))
                    if live_js != res["jsCode"]:
                        print(f"[DQFC DRIFT FAIL] {out_p} differs from {df}; re-run `python tools/dqfc.py compile {df}`", file=sys.stderr)
                        return 1
                    covered_js.add(out_p.resolve())
            if not args.sources:
                repo_js = sorted(
                    list((REPO_ROOT / "src").glob("*.js"))
                    + (list((REPO_ROOT / "packs").glob("*.js")) if (REPO_ROOT / "packs").is_dir() else [])
                )
                for jp in repo_js:
                    rel_jp = jp.relative_to(REPO_ROOT).as_posix()
                    if jp.resolve() not in covered_js:
                        print(
                            f"[DQFC COVERAGE FAIL] Uncompiled JS module '{rel_jp}' is not @dqf-generated-from any .dqf unit.",
                            file=sys.stderr,
                        )
                        return 1
                    hdr_js = jp.read_text(encoding="utf-8")[:256]
                    if "@dqf-generated-from" not in hdr_js:
                        print(
                            f"[DQFC COVERAGE FAIL] JS module '{rel_jp}' is missing the mandatory '@dqf-generated-from' AOT compiler stamp.",
                            file=sys.stderr,
                        )
                        return 1
            pack_msg = f", packs={pack_cnt}" if pack_cnt else ""
            kern_msg = f", kernels={kernel_cnt}" if kernel_cnt else ""
            sys_msg = f", systems={sys_cnt}" if sys_cnt else ""
            print(
                f"[DQFC CHECK PASS] {len(dqf_files)}/{len(dqf_files)} sealed .dqf unit(s) verified "
                f"(orbits={orbit_cnt}, chambers={chamber_cnt}, cartridges={cart_cnt} 0-byte synced{pack_msg}{kern_msg}, pages={page_cnt}{sys_msg}, edges={edge_cnt}, repoJsCoverage=100%)."
            )
            if getattr(args, "emit_wiring_xray", False):
                src_filter = [pathlib.Path(p) for p in args.sources] if args.sources else None
                xr_rep = build_wiring_xray_report(src_filter)
                if getattr(args, "json", False):
                    print(json.dumps(xr_rep, indent=2))
                else:
                    print(format_wiring_xray_text(xr_rep))
            return 0

        ap.print_help()
        return 0
    except DqfCompileError as exc:
        print(f"[DQFC COMPILE FAIL] {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
