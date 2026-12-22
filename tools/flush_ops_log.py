#!/usr/bin/env python3
"""
flush_ops_log.py — Batched Affirmative Kinematic Operation Logger & Seal Verifier (LOG-03 / ORB-03 / ROS-03).

Buffers compact affirmative operation events in `.cache/ops_log_buffer.jsonl` during
multi-step builds and flushes them in a single verified batch into `.cache/OPS_LOG.md`
(or an explicit `--out` log path), enforcing:
  1. Hybrid Kinematic Shorthand grammar:
     `YYYY-MM-DDTHH:MM | [Verb] Noun(Target) => DesiredOutcome #CHIRAL4`
  2. Affirmative phrasing gate (`ORB-03`): checks that every entry states the concrete
     action taken and verified outcome in positive, solution-oriented language.
  3. 16-bit CRC16-CCITT (`^ 32897`) `#XXXX` integrity seal on every flushed line.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import datetime
import json
import pathlib
import re
import sys
from typing import Dict, List

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
BUFFER_PATH = REPO_ROOT / ".cache" / "ops_log_buffer.jsonl"
DEFAULT_LOG_PATH = REPO_ROOT / ".cache" / "OPS_LOG.md"

ALLOWED_VERBS = {
    "WIRE",
    "SEAL",
    "BUILD",
    "VERIFY",
    "SYNC",
    "STAGE",
    "BACKUP",
    "HEAL",
    "HARVEST",
    "EXTR",
    "PROMOTE",
}

NEGATION_TOKENS_RE = re.compile(
    r"\b(?:never|dont|don't|do\s+not|cannot|can't|avoid|forbid|prohibit)\b",
    re.IGNORECASE,
)


def crc16_seal4(text_body: str) -> str:
    crc = 65535
    for byte_val in text_body.encode("utf-8"):
        crc ^= (byte_val << 8)
        for _ in range(8):
            if (crc & 32768) != 0:
                crc = ((crc << 1) ^ 4129) & 65535
            else:
                crc = (crc << 1) & 65535
    return f"{(crc ^ 32897) & 65535:04X}"


def validate_affirmative_entry(verb: str, noun_target: str, outcome: str) -> List[str]:
    issues: List[str] = []
    v = verb.strip().upper()
    if v not in ALLOWED_VERBS:
        issues.append(f"Verb '{v}' outside kinematic verb set {sorted(ALLOWED_VERBS)}")
    for field_lbl, val in (("noun_target", noun_target), ("outcome", outcome)):
        if not val or len(val.strip()) < 3:
            issues.append(f"{field_lbl} requires an explicit target/outcome phrase")
        m = NEGATION_TOKENS_RE.search(val or "")
        if m:
            issues.append(
                f"{field_lbl} contains negation token '{m.group(0)}'; rephrase affirmatively as the desired state (ORB-03)"
            )
    return issues


def format_kinematic_line(ts_hm: str, verb: str, noun_target: str, outcome: str) -> str:
    v = verb.strip().upper()
    nt = " ".join(noun_target.strip().split())
    oc = " ".join(outcome.strip().split())
    errs = validate_affirmative_entry(v, nt, oc)
    if errs:
        raise ValueError("; ".join(errs))
    body = f"{ts_hm} | [{v}] {nt} => {oc}"
    seal = crc16_seal4(body)
    return f"{body} #{seal}"


def verify_kinematic_line(line: str) -> bool:
    s = line.strip()
    if not s or s.startswith("#"):
        return True
    if " #" not in s:
        return False
    body, seal = s.rsplit(" #", 1)
    if len(seal) != 4:
        return False
    if NEGATION_TOKENS_RE.search(body):
        return False
    return crc16_seal4(body) == seal.upper()


def enqueue_event(verb: str, noun_target: str, outcome: str, buf_path: pathlib.Path = BUFFER_PATH) -> str:
    ts = datetime.datetime.now().strftime("%Y-%m-%dT%H:%M")
    line = format_kinematic_line(ts, verb, noun_target, outcome)
    buf_path.parent.mkdir(parents=True, exist_ok=True)
    rec = {"ts": ts, "verb": verb.strip().upper(), "target": noun_target.strip(), "outcome": outcome.strip(), "line": line}
    with buf_path.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(rec, sort_keys=True) + "\n")
    return line


def flush_buffer(buf_path: pathlib.Path = BUFFER_PATH, out_path: pathlib.Path = DEFAULT_LOG_PATH) -> Dict[str, int]:
    if not buf_path.is_file():
        return {"flushedCount": 0}
    raw_lines = [ln.strip() for ln in buf_path.read_text(encoding="utf-8").splitlines() if ln.strip()]
    if not raw_lines:
        return {"flushedCount": 0}

    formatted: List[str] = []
    for raw in raw_lines:
        rec = json.loads(raw)
        ln = str(rec.get("line") or "")
        if not verify_kinematic_line(ln):
            raise RuntimeError(f"Buffered ops line failed CRC16/ORB-03 seal check: {ln}")
        formatted.append(ln)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    if not out_path.is_file():
        out_path.write_text("# Batched Affirmative Kinematic Operations Log (`LOG-03`)\n\n", encoding="utf-8")
    with out_path.open("a", encoding="utf-8") as fh:
        for ln in formatted:
            fh.write(f"- `{ln}`\n")
    buf_path.unlink()
    return {"flushedCount": len(formatted)}


def run_self_test() -> int:
    ts = "2026-12-21T20:15"
    ln = format_kinematic_line(
        ts,
        "WIRE",
        "Cartridge(dqf.gravity_baseline/BX1)",
        "4096-state bijective baseline & 32-bit Chiral16 1-bit heal verified",
    )
    if not verify_kinematic_line(ln):
        print("SELF-TEST FAIL: valid kinematic line failed seal check", file=sys.stderr)
        return 1

    # Verify tampered line is caught
    tampered = ln.replace("4096-state", "2048-state")
    if verify_kinematic_line(tampered):
        print("SELF-TEST FAIL: tampered kinematic line passed seal check", file=sys.stderr)
        return 1

    # Verify ORB-03 affirmative gate prompts positive rephrasing
    caught_neg = False
    try:
        format_kinematic_line(ts, "VERIFY", "Gate(StaticAudit)", "Do not allow float literals")
    except ValueError:
        caught_neg = True
    if not caught_neg:
        print("SELF-TEST FAIL: negation phrase bypassed ORB-03 affirmative check", file=sys.stderr)
        return 1

    print(f"PASS [LOG-03 Batched Affirmative Ops Logger]: {ln}")
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Enqueue or batch-flush affirmative kinematic OPS_LOG entries.")
    parser.add_argument("--enqueue", nargs=3, metavar=("VERB", "TARGET", "OUTCOME"), help="Append one verified event to buffer")
    parser.add_argument("--flush", action="store_true", help="Flush buffered events to OPS_LOG in one atomic batch")
    parser.add_argument("--out", type=str, default=str(DEFAULT_LOG_PATH), help="Target markdown log path for --flush")
    parser.add_argument("--self-test", action="store_true", help="Verify kinematic formatting, CRC16 seal & ORB-03 gate")
    args = parser.parse_args(argv)

    if args.self_test:
        return run_self_test()

    if args.enqueue:
        line = enqueue_event(args.enqueue[0], args.enqueue[1], args.enqueue[2])
        print(line)

    if args.flush:
        res = flush_buffer(BUFFER_PATH, pathlib.Path(args.out))
        print(json.dumps(res))

    if not args.enqueue and not args.flush:
        parser.print_help()
    return 0


if __name__ == "__main__":
    sys.exit(main())
