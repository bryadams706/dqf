#!/usr/bin/env python3
"""
archive_todo_rolling.py — Non-Destructive 7-Day Rolling Monthly Archiver for antigravity-todo.md (ARC-01).

Scans exported `antigravity-todo.md` text for `[... | DONE ... (YYYY-MM-DD)]` items older than
`--days` (default 7 days), appends them to monthly archive files (`antigravity-todo-archive-YYYY-MM.md`)
without ever deleting history, and emits the slimmed active doc when `--apply` is specified.

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import datetime
import pathlib
import re
import sys
from typing import Dict, List, Tuple

DONE_BULLET_DATE_RE = re.compile(
    r"^\s*-\s*(?:☐|☑|\[[ xX]\])?\s*\*\*`\[[^|\]]+\|\s*(?:DONE|SHIP)[^\]]*?\((\d{4}-\d{2}-\d{2})\)\]`"
)


def partition_rolling_done_items(
    markdown_text: str, today: datetime.date, retention_days: int = 7
) -> Tuple[str, Dict[str, List[str]]]:
    lines = markdown_text.splitlines()
    kept: List[str] = []
    archived_by_month: Dict[str, List[str]] = {}
    i = 0
    n = len(lines)
    while i < n:
        ln = lines[i]
        m = DONE_BULLET_DATE_RE.match(ln)
        if m:
            item_date = datetime.date.fromisoformat(m.group(1))
            age_days = (today - item_date).days
            block = [ln]
            j = i + 1
            while j < n and (lines[j].startswith("    ") or lines[j].startswith("\t")):
                block.append(lines[j])
                j += 1
            if age_days > retention_days:
                ym = m.group(1)[:7]
                archived_by_month.setdefault(ym, []).extend(block)
                i = j
                continue
        kept.append(ln)
        i += 1
    return "\n".join(kept) + "\n", archived_by_month


def run_self_test() -> int:
    sample = "\n".join(
        [
            "### Completed / Done Items",
            "- ☐ **`[OLD-01 | DONE — VERIFIED (2026-12-01)]`** Old item",
            "    - **Verify:** Clean.",
            "- ☐ **`[NEW-01 | DONE — VERIFIED (2026-12-20)]`** Recent item",
        ]
    )
    kept, arch = partition_rolling_done_items(sample, datetime.date(2026, 12, 21), retention_days=7)
    if "OLD-01" in kept or "NEW-01" not in kept or "2026-12" not in arch or len(arch["2026-12"]) != 2:
        print("[ARC-01 SELF-TEST FAIL] Rolling 7-day partition mismatch", file=sys.stderr)
        return 1
    print("[ARC-01 SELF-TEST PASS] 7-day rolling archive partition verified (0 deletions).")
    return 0


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Non-destructive 7-day rolling monthly archiver for antigravity-todo.md.")
    parser.add_argument("--input", type=pathlib.Path, help="Path to exported antigravity-todo.md file")
    parser.add_argument("--archive-dir", type=pathlib.Path, default=pathlib.Path(".cache/todo_archives"), help="Monthly archive output directory")
    parser.add_argument("--days", type=int, default=7, help="Retention window in days for DONE items (default: 7)")
    parser.add_argument("--apply", action="store_true", help="Write monthly archive file(s) and updated active markdown")
    parser.add_argument("--self-test", action="store_true", help="Run deterministic 7-day partition self-test")
    args = parser.parse_args(argv)

    if args.self_test or not args.input:
        return run_self_test()

    raw = args.input.read_text(encoding="utf-8")
    kept, arch = partition_rolling_done_items(raw, datetime.date.today(), retention_days=max(1, args.days))
    moved_cnt = sum(1 for grp in arch.values() for ln in grp if DONE_BULLET_DATE_RE.match(ln))
    print(f"[ARC-01] Found {moved_cnt} DONE item(s) older than {args.days} day(s) across {sorted(arch.keys())}.")
    if args.apply and moved_cnt > 0:
        args.archive_dir.mkdir(parents=True, exist_ok=True)
        for ym, blk in sorted(arch.items()):
            out_fp = args.archive_dir / f"antigravity-todo-archive-{ym}.md"
            prefix = out_fp.read_text(encoding="utf-8").rstrip() + "\n" if out_fp.is_file() else f"# Antigravity To-Do Rolling Archive ({ym})\n\n"
            out_fp.write_text(prefix + "\n".join(blk) + "\n", encoding="utf-8")
        args.input.write_text(kept, encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
