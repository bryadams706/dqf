#!/usr/bin/env python3
"""
build_standalone.py — Zero-Dependency Single-File Compiler for Modular DQF SISO Bricks.

Resolves:
  1. `/* @dqf-import <repo-relative-path> */` directives into inline SISO bricks
  2. `/* @dqf-css <repo-relative-path.css> */` directives into inline zero-float CSS skins
  3. `/* @dqf-html <repo-relative-path.html> */` / `<!-- @dqf-html <repo-relative-path.html> -->` HTML partials
  4. `/* @dqf-shared-css <js-path> */` directives extracting `SHARED_CSS` arrays
  5. `/* @dqf-page-css|main|js <html-path> */` directives extracting `<style>`, `<main>`, and inline `<script>`
  6. `/* @dqf-lz62-bundle-begin */ <json> /* @dqf-lz62-bundle-end */` directives into
     62-slot DQF-LZ62 tree-leaf dictionary bundles sealed with dual
     CRC16-CCITT ^ Fermat-(257, 65537) `Chiral16` boot-integrity tags.

Gates all modular `src/` bricks and compiled outputs through `dqf_static_audit.py`
(`CORE+UI STRICT`: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0).
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys
import time
from typing import Any, Dict, List, Tuple

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import dqf_static_audit  # noqa: E402

IMPORT_RE = re.compile(r"^[ \t]*/\*\s*@dqf-import\s+(?P<rel>[^\s*]+)\s*\*/[ \t]*$", re.MULTILINE)
SLICE_DAG_RE = re.compile(r"^[ \t]*/\*\s*@dqf-slice-dag\s+(?P<roots>[^*]+?)\s*\*/[ \t]*$", re.MULTILINE)
CSS_IMPORT_RE = re.compile(r"^[ \t]*/\*\s*@dqf-css\s+(?P<rel>[^\s*]+)\s*\*/[ \t]*$", re.MULTILINE)
HTML_IMPORT_RE = re.compile(
    r"^[ \t]*(?:/\*\s*@dqf-html\s+(?P<rel_c>[^\s*]+)\s*\*/|<!--\s*@dqf-html\s+(?P<rel_h>[^\s-]+(?:-[^\s-]+)*)\s*-->)[ \t]*$",
    re.MULTILINE,
)
SHARED_CSS_RE = re.compile(r"^[ \t]*/\*\s*@dqf-shared-css\s+(?P<rel>[^\s*]+)\s*\*/[ \t]*$", re.MULTILINE)
PAGE_PART_RE = re.compile(
    r"^[ \t]*/\*\s*@dqf-page-(?P<part>css|main|js)\s+(?P<rel>[^\s*]+)\s*\*/[ \t]*$",
    re.MULTILINE,
)
BUNDLE_RE = re.compile(
    r"/\*\s*@dqf-lz62-bundle-begin\s*\*/(?P<json_body>[\s\S]*?)/\*\s*@dqf-lz62-bundle-end\s*\*/"
)
JSON_FILE_RE = re.compile(r"/\*\s*@dqf-json-file\s+(?P<rel>[^\s*]+)\s*\*/")
JSON_SLICE_RE = re.compile(r"/\*\s*@dqf-json-slice\s+(?P<spec>[^\s*]+)\s*\*/")
SINGLE_WORD_RE = re.compile(r"[A-Za-z0-9_/-]{3,24}")
SHARED_CSS_ARRAY_RE = re.compile(r"var\s+SHARED_CSS\s*=\s*(\[[\s\S]*?\])\s*\.join\(")
STYLE_TAG_RE = re.compile(r"<style[^>]*>([\s\S]*?)</style>", re.IGNORECASE)
MAIN_TAG_RE = re.compile(r"<main[^>]*>([\s\S]*?)</main>", re.IGNORECASE)
SCRIPT_TAG_RE = re.compile(r"<script[^>]*>([\s\S]*?)</script>", re.IGNORECASE)

LZ62_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

DEFAULT_TARGETS: List[Tuple[str, str]] = [
    ("src/apps/dqf_core_bundle.template.js", "web/dqf_core.js"),
    ("src/apps/an01_z2_dsp_datapath.template.html", "web/an01_z2_dsp_datapath.html"),
    ("src/apps/an02_z2_rollback_physics.template.html", "web/an02_z2_rollback_physics.html"),
    ("src/apps/an03_z2_special_form_primes.template.html", "web/an03_z2_special_form_primes.html"),
]

OPTIONAL_LOCAL_TARGETS: List[Tuple[str, str]] = [
    ("research_private/web_vault/templates/rosetta_solver.template.html", "research_private/web_vault/rosetta_solver.html"),
    ("research_private/web_vault/templates/rosetta_solver.template.html", "research_private/rosetta_solver.html"),
    ("research_private/web_vault/templates/rosetta_solver.template.html", "research_private/web/rosetta_solver.html"),
    ("../dqf-research/web_vault/templates/rosetta_solver.template.html", "../dqf-research/web_vault/rosetta_solver.html"),
    ("../dqf-research/web_vault/templates/rosetta_solver.template.html", "../dqf-research/web/rosetta_solver.html"),
    ("../dqf-research/web_vault/templates/music_lab.template.html", "../dqf-research/web/dqf_music_lab.html"),
    ("../dqf-research/web_vault/templates/ui_playground.template.html", "../dqf-research/web/dqf_ui_playground.html"),
    ("../dqf-research/web_vault/templates/studio_v4.template.html", "../dqf-research/web/dqf_studio_v4.html"),
    ("../dqf-research/web_vault/templates/dqf_deck.template.html", "../dqf-research/web/dqf_deck.html"),
]

DECK_TARGETS: List[Tuple[str, str]] = [
    ("research_private/web_vault/templates/dqf_deck.template.html", "research_private/web/dqf_deck.html"),
    ("../dqf-research/web_vault/templates/dqf_deck.template.html", "../dqf-research/web/dqf_deck.html"),
]


def crc16_ccitt_bytes(data: bytes) -> int:
    crc = 0x8081
    for b in data:
        crc ^= (b & 0xFF) << 8
        for _ in range(8):
            if (crc & 0x8000) != 0:
                crc = ((crc << 1) ^ 0x1021) & 0xFFFF
            else:
                crc = (crc << 1) & 0xFFFF
    return crc & 0xFFFF


def compute_bundle_chiral16_bytes(data: bytes) -> int:
    crc = crc16_ccitt_bytes(data)
    r65537 = 0
    r257 = 0
    for b in data:
        bv = b & 0xFF
        r65537 = (r65537 * 131 + bv) % 65537
        r257 = (r257 * 131 + bv) % 257
    fk = ((r65537 & 0xFFFF) ^ ((r257 & 0xFF) << 8)) & 0xFFFF
    return (crc ^ fk) & 0xFFFF


def pack_dqf_lz62_dict_body(raw_str: str) -> Tuple[List[str], str]:
    if len(raw_str) < 24:
        return [], raw_str
    esc = raw_str.replace("~", "~~")
    counts: Dict[str, int] = {}
    tokens: List[Tuple[str, int, int]] = []
    for m in SINGLE_WORD_RE.finditer(esc):
        w = m.group(0)
        if len(w) >= 4:
            counts[w] = counts.get(w, 0) + 1
        tokens.append((w, m.start(), m.end()))

    for idx in range(len(tokens) - 1):
        w_a, _sa, ea = tokens[idx]
        w_b, sb, eb = tokens[idx + 1]
        sep1 = esc[ea:sb]
        if 1 <= len(sep1) <= 3 and "\n" not in sep1 and "\r" not in sep1 and "~" not in sep1:
            bg = w_a + sep1 + w_b
            if 7 <= len(bg) <= 32:
                counts[bg] = counts.get(bg, 0) + 1
            if idx + 2 < len(tokens):
                w_c, sc, _ec = tokens[idx + 2]
                sep2 = esc[eb:sc]
                if 1 <= len(sep2) <= 3 and "\n" not in sep2 and "\r" not in sep2 and "~" not in sep2:
                    tg = bg + sep2 + w_c
                    if 11 <= len(tg) <= 36:
                        counts[tg] = counts.get(tg, 0) + 1

    cands: List[Tuple[int, str]] = []
    for kw, fq in counts.items():
        if fq < 2:
            continue
        gain = (len(kw) - 2) * fq - (len(kw) + 3)
        if gain > 2:
            cands.append((gain, kw))
    if not cands:
        return [], raw_str
    cands.sort(key=lambda item: (-item[0], item[1]))

    dict_out: List[str] = []
    body = esc
    pool = list(cands[:240])
    while len(dict_out) < 62 and pool:
        best_idx = -1
        best_gain = 1
        for p_idx in range(min(len(pool), 48)):
            cand_w = pool[p_idx][1]
            if "~" in cand_w and "~~" not in cand_w:
                continue
            hits = len(body.split(cand_w)) - 1
            rg = (len(cand_w) - 2) * hits - (len(cand_w) + 2)
            if rg > best_gain:
                best_gain = rg
                best_idx = p_idx
        if best_idx < 0:
            break
        chosen = pool.pop(best_idx)[1]
        slot_ch = LZ62_CHARS[len(dict_out)]
        dict_out.append(chosen)
        body = ("~" + slot_ch).join(body.split(chosen))

    if not dict_out:
        return [], raw_str
    return dict_out, body


def _collect_object_keys(node: Any, counts: Dict[str, int]) -> None:
    if isinstance(node, list):
        for item in node:
            _collect_object_keys(item, counts)
    elif isinstance(node, dict):
        for k, v in node.items():
            if isinstance(k, str) and len(k) >= 3:
                counts[k] = counts.get(k, 0) + 1
            _collect_object_keys(v, counts)


def _intern_tree_keys(node: Any, key_map: Dict[str, int]) -> Any:
    if isinstance(node, list):
        return [_intern_tree_keys(item, key_map) for item in node]
    if isinstance(node, dict):
        out: Dict[str, Any] = {}
        for k, v in node.items():
            if k in key_map:
                mk = "$" + LZ62_CHARS[key_map[k]]
            elif k.startswith("$"):
                mk = "$" + k
            else:
                mk = k
            out[mk] = _intern_tree_keys(v, key_map)
        return out
    return node


def _collect_tree_strings(node: Any, out: List[str]) -> None:
    if isinstance(node, str):
        out.append(node)
    elif isinstance(node, list):
        for item in node:
            _collect_tree_strings(item, out)
    elif isinstance(node, dict):
        for val in node.values():
            _collect_tree_strings(val, out)


def _map_tree_strings(node: Any, dict_list: List[str]) -> Any:
    if isinstance(node, str):
        cur = node.replace("~", "~~")
        for idx, word in enumerate(dict_list):
            cur = cur.replace(word, "~" + LZ62_CHARS[idx])
        return cur
    if isinstance(node, list):
        return [_map_tree_strings(item, dict_list) for item in node]
    if isinstance(node, dict):
        return {k: _map_tree_strings(v, dict_list) for k, v in node.items()}
    return node


def pack_dqf_bundle_json(raw_json_expr: str) -> Tuple[str, int, int, int, int]:
    obj: Any = json.loads(raw_json_expr)
    canonical_json = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    raw_u8 = canonical_json.encode("utf-8")
    source_u8 = raw_json_expr.encode("utf-8")
    baseline_len = max(len(raw_u8), len(source_u8))
    tag16 = compute_bundle_chiral16_bytes(raw_u8)

    key_counts: Dict[str, int] = {}
    _collect_object_keys(obj, key_counts)
    key_cands: List[Tuple[int, str]] = []
    for kn, kf in key_counts.items():
        kg = (len(kn) - 2) * kf - (len(kn) + 4)
        if kf >= 2 and kg > 2:
            key_cands.append((kg, kn))
    key_cands.sort(key=lambda item: (-item[0], item[1]))
    key_table: List[str] = []
    key_map: Dict[str, int] = {}
    for _kg, kn in key_cands[:62]:
        key_map[kn] = len(key_table)
        key_table.append(kn)

    leaves: List[str] = []
    _collect_tree_strings(obj, leaves)
    dict_list, _joined_body = pack_dqf_lz62_dict_body("\n".join(leaves))
    str_tree = _map_tree_strings(obj, dict_list) if dict_list else obj
    packed_tree = _intern_tree_keys(str_tree, key_map) if key_table else str_tree

    bundle: Dict[str, Any] = {
        "v": 2 if key_table else 1,
        "tag16": tag16,
        "rawB": baseline_len,
        "d": dict_list,
        "t": packed_tree,
    }
    if key_table:
        bundle["k"] = key_table
    provisional_u8 = json.dumps(bundle, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    if len(provisional_u8) >= len(raw_u8) and (dict_list or key_table):
        bundle.pop("k", None)
        bundle["v"] = 1
        bundle["d"] = []
        bundle["t"] = obj
        provisional_u8 = json.dumps(bundle, ensure_ascii=False, separators=(",", ":")).encode("utf-8")

    pack_len = len(provisional_u8)
    saved_bps = ((baseline_len - pack_len) * 10000 + (baseline_len // 2)) // baseline_len if baseline_len > pack_len else 0
    bundle["packB"] = pack_len
    bundle["savedBps"] = saved_bps
    final_str = json.dumps(bundle, ensure_ascii=False, separators=(",", ":"))
    return final_str, baseline_len, len(final_str.encode("utf-8")), saved_bps, tag16


def _extract_shared_css(rel: str) -> str:
    js_path = (REPO_ROOT / rel).resolve()
    raw = js_path.read_text(encoding="utf-8")
    m = SHARED_CSS_ARRAY_RE.search(raw)
    if not m:
        raise ValueError(f"SHARED_CSS array not found in {rel}")
    arr: List[str] = json.loads(m.group(1))
    return "\n".join(arr)


def _extract_page_part(rel: str, part: str) -> str:
    page_path = (REPO_ROOT / rel).resolve()
    raw = page_path.read_text(encoding="utf-8")
    if part == "css":
        m = STYLE_TAG_RE.search(raw)
        return m.group(1).strip() if m else ""
    if part == "main":
        m = MAIN_TAG_RE.search(raw)
        if not m:
            raise ValueError(f"<main> block not found in {rel}")
        return m.group(1).strip()
    if part == "js":
        matches = list(SCRIPT_TAG_RE.finditer(raw))
        if not matches:
            raise ValueError(f"Inline <script> block not found in {rel}")
        return matches[-1].group(1).strip()
    raise ValueError(f"Unknown page part '{part}'")


FULL_LINE_BLOCK_COMMENT_RE = re.compile(r"^[ \t]*/\*(?![\s\S]*?@dqf-)[\s\S]*?\*/[ \t]*$", re.MULTILINE)
FULL_LINE_SLASH_COMMENT_RE = re.compile(r"^[ \t]*//[^\n]*$", re.MULTILINE)


def _compact_js_brick_safe(
    src: str,
    label: str = "<brick>",
    seal_manifest: Dict[str, str] | None = None,
) -> str:
    """Strips standalone comment lines, blank lines, and leading line indentation
    when no template backticks are present — 100% safe for regexes, strings, and Function.toString().
    Verifies uncompacted @dqf-generated-from SEAL16 before compacting and re-stamps compacted SEAL16."""
    is_aot_sealed = "@dqf-generated-from" in src[:256]
    inst_fn = ""
    if is_aot_sealed:
        import dqfc  # local import to avoid top-level cycle

        inst_fn, _raw_seal = dqfc.verify_runtime_js_seal(src, label)
    if "`" in src:
        compacted = src.strip()
    else:
        cleaned = FULL_LINE_BLOCK_COMMENT_RE.sub("", src)
        cleaned = FULL_LINE_SLASH_COMMENT_RE.sub("", cleaned)
        out_lines: List[str] = []
        for ln in cleaned.splitlines():
            s = ln.strip()
            if s:
                out_lines.append(s)
        compacted = "\n".join(out_lines)
    if is_aot_sealed:
        import dqfc

        compacted = dqfc.stamp_runtime_js_seal(compacted, inst_fn)
        _, new_seal = dqfc.verify_runtime_js_seal(compacted, f"{label} (compacted)")
        if seal_manifest is not None:
            seal_manifest[inst_fn] = new_seal
    return compacted


def _resolve_dag_brick_files(roots_csv: str) -> List[str]:
    """Resolves the exact topological src/*.js file closure for comma-separated root brick IDs
    using the live requires graph in tools/probe_brick.js + src/siso_bus.js (CMP-01 Track 4)."""
    roots = [r.strip() for r in roots_csv.split(",") if r.strip()]
    if not roots:
        return ["src/siso_bus.js"]
    node_expr = (
        "const fs=require('fs'),path=require('path');"
        "const pb=fs.readFileSync('tools/probe_brick.js','utf8');"
        "const mAll=pb.match(/const ALL_CORE_FILES\\s*=\\s*(\\[[\\s\\S]*?\\]);/);"
        "const allFiles=JSON.parse(mAll[1]);"
        "global.DQF={};"
        "for(const f of allFiles){require(path.resolve('src',f));}"
        "const brickToFile=Object.create(null);"
        "for(const f of allFiles){"
        "  const txt=fs.readFileSync(path.resolve('src',f),'utf8');"
        "  const re=/id:\\s*\"([a-z0-9_.-]+)\"/g; let m;"
        "  while((m=re.exec(txt))!==null){if(DQF.bricks[m[1]]&&!brickToFile[m[1]])brickToFile[m[1]]=f;}"
        "}"
        "const needFiles=new Set(['siso_bus.js']);"
        "const seenBricks=new Set();"
        "function visitBrick(bid){"
        "  if(seenBricks.has(bid))return; seenBricks.add(bid);"
        "  const f=brickToFile[bid]; if(!f)throw new Error('Unknown @dqf-slice-dag brick: '+bid);"
        "  needFiles.add(f);"
        "  for(const [sib,sf] of Object.entries(brickToFile)){"
        "    if(sf===f){"
        "      seenBricks.add(sib);"
        "      const br=DQF.bricks[sib];"
        "      for(const req of (br&&br.requires||[]))visitBrick(req);"
        "    }"
        "  }"
        "}"
        "const roots=" + json.dumps(roots) + ";"
        "for(const r of roots)visitBrick(r);"
        "const ordered=allFiles.filter(f=>needFiles.has(f)).map(f=>f.startsWith('../')?f.slice(3):('src/'+f));"
        "process.stdout.write(JSON.stringify(ordered));"
    )
    proc = subprocess.run(
        ["node", "-e", node_expr],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"@dqf-slice-dag resolution failed: {proc.stderr.strip() or proc.stdout.strip()}")
    rels: List[str] = json.loads(proc.stdout)
    return rels


def compile_template(
    template_path: pathlib.Path, out_path: pathlib.Path
) -> Tuple[List[pathlib.Path], List[pathlib.Path], List[Tuple[int, int, int, int]]]:
    raw_src = template_path.read_text(encoding="utf-8")
    imported: List[pathlib.Path] = []
    assets: List[pathlib.Path] = []
    bundle_stats: List[Tuple[int, int, int, int]] = []
    seal_manifest: Dict[str, str] = {}
    siso_bus_chunks: List[str] = []

    def _replace_html_import(match: re.Match[str]) -> str:
        rel = (match.group("rel_c") or match.group("rel_h") or "").strip()
        html_path = (REPO_ROOT / rel).resolve()
        if not html_path.is_file():
            raise FileNotFoundError(f"Missing @dqf-html partial: {rel} ({html_path})")
        assets.append(html_path)
        return html_path.read_text(encoding="utf-8").strip()

    def _replace_css_import(match: re.Match[str]) -> str:
        rel = match.group("rel").strip()
        css_path = (REPO_ROOT / rel).resolve()
        if not css_path.is_file():
            raise FileNotFoundError(f"Missing @dqf-css skin: {rel} ({css_path})")
        assets.append(css_path)
        css_src = css_path.read_text(encoding="utf-8").strip()
        return f"/* @dqf-skin {rel} ({len(css_src)} B) */\n{css_src}"

    def _replace_import(match: re.Match[str]) -> str:
        rel = match.group("rel").strip()
        brick_path = (REPO_ROOT / rel).resolve()
        if not brick_path.is_file():
            raise FileNotFoundError(f"Missing @dqf-import brick: {rel} ({brick_path})")
        imported.append(brick_path)
        brick_src = _compact_js_brick_safe(brick_path.read_text(encoding="utf-8"), rel, seal_manifest)
        chunk = f"/* @dqf-brick {rel} ({len(brick_src)} B) */\n{brick_src}"
        if brick_path.name == "siso_bus.js":
            siso_bus_chunks.append(chunk)
        return chunk

    def _replace_shared_css(match: re.Match[str]) -> str:
        rel = match.group("rel").strip()
        return _extract_shared_css(rel)

    def _replace_page_part(match: re.Match[str]) -> str:
        part = match.group("part").strip()
        rel = match.group("rel").strip()
        return _extract_page_part(rel, part)

    def _replace_bundle(match: re.Match[str]) -> str:
        body = match.group("json_body").strip()
        packed_json, raw_b, pack_b, saved_bps, tag16 = pack_dqf_bundle_json(body)
        bundle_stats.append((raw_b, pack_b, saved_bps, tag16))
        return packed_json

    def _replace_json_file(match: re.Match[str]) -> str:
        rel = match.group("rel").strip()
        json_path = (REPO_ROOT / rel).resolve()
        if not json_path.is_file():
            raise FileNotFoundError(f"Missing @dqf-json-file asset: {rel} ({json_path})")
        assets.append(json_path)
        obj = json.loads(json_path.read_text(encoding="utf-8"))
        return json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

    def _replace_json_slice(match: re.Match[str]) -> str:
        spec = match.group("spec").strip()
        rel_part, _, query_part = spec.partition("?")
        json_path = (REPO_ROOT / rel_part).resolve()
        if not json_path.is_file():
            raise FileNotFoundError(f"Missing @dqf-json-slice asset: {rel_part} ({json_path})")
        assets.append(json_path)
        obj = json.loads(json_path.read_text(encoding="utf-8"))
        pack_keys: List[str] = []
        use_lz62 = False
        if query_part:
            for kv in query_part.split("&"):
                k, _, v = kv.partition("=")
                if k == "packs" and v:
                    pack_keys = [p.strip() for p in v.split(",") if p.strip()]
                elif k == "lz62" and v == "1":
                    use_lz62 = True
        sliced = dict(obj) if isinstance(obj, dict) else obj
        if pack_keys and isinstance(sliced, dict):
            if isinstance(sliced.get("packs"), dict):
                sliced = dict(sliced)
                sliced["packs"] = {pk: sliced["packs"][pk] for pk in pack_keys if pk in sliced["packs"]}
            else:
                sliced = {pk: sliced[pk] for pk in pack_keys if pk in sliced}
        raw_json = json.dumps(sliced, ensure_ascii=False, separators=(",", ":"))
        if use_lz62:
            packed_json, raw_b, pack_b, saved_bps, tag16 = pack_dqf_bundle_json(raw_json)
            bundle_stats.append((raw_b, pack_b, saved_bps, tag16))
            return packed_json.replace("</", "<\\/")
        return raw_json.replace("</", "<\\/")

    def _replace_slice_dag(match: re.Match[str]) -> str:
        roots_csv = match.group("roots").strip()
        rels = _resolve_dag_brick_files(roots_csv)
        chunks: List[str] = []
        for rel in rels:
            brick_path = (REPO_ROOT / rel).resolve()
            if not brick_path.is_file():
                raise FileNotFoundError(f"Missing @dqf-slice-dag brick: {rel} ({brick_path})")
            imported.append(brick_path)
            brick_src = _compact_js_brick_safe(brick_path.read_text(encoding="utf-8"), rel, seal_manifest)
            chunk = f"/* @dqf-brick {rel} ({len(brick_src)} B) */\n{brick_src}"
            if brick_path.name == "siso_bus.js":
                siso_bus_chunks.append(chunk)
            chunks.append(chunk)
        return "\n".join(chunks)

    compiled = HTML_IMPORT_RE.sub(_replace_html_import, raw_src)
    compiled = CSS_IMPORT_RE.sub(_replace_css_import, compiled)
    compiled = SLICE_DAG_RE.sub(_replace_slice_dag, compiled)
    compiled = IMPORT_RE.sub(_replace_import, compiled)
    if siso_bus_chunks and "install_siso_bus" in seal_manifest:
        manifest_js = json.dumps(seal_manifest, sort_keys=True, separators=(",", ":"))
        pin_stmt = (
            '\nif (typeof DQF !== "undefined" && DQF && typeof DQF.registerAotSealManifest === "function") {'
            f" DQF.registerAotSealManifest({manifest_js}); }}"
        )
        compiled = compiled.replace(siso_bus_chunks[0], siso_bus_chunks[0] + pin_stmt, 1)
    compiled = SHARED_CSS_RE.sub(_replace_shared_css, compiled)
    compiled = PAGE_PART_RE.sub(_replace_page_part, compiled)
    compiled = BUNDLE_RE.sub(_replace_bundle, compiled)
    compiled = JSON_FILE_RE.sub(_replace_json_file, compiled)
    compiled = JSON_SLICE_RE.sub(_replace_json_slice, compiled)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(compiled, encoding="utf-8")
    return imported, assets, bundle_stats


def snapshot_input_source_hashes() -> Dict[str, str]:
    """Captures SHA-256 hashes of all modular inputs so mid-build concurrent file truncations abort pre-upload."""
    watch_dirs = [
        REPO_ROOT / "src",
        REPO_ROOT.parent / "dqf-research" / "apps",
        REPO_ROOT.parent / "dqf-research" / "web_vault" / "templates",
    ]
    watch_exts = {".js", ".css", ".html", ".json"}
    digests: Dict[str, str] = {}
    for d in watch_dirs:
        if not d.is_dir():
            continue
        for fp in sorted(d.rglob("*")):
            if fp.is_file() and fp.suffix.lower() in watch_exts:
                digests[str(fp)] = hashlib.sha256(fp.read_bytes()).hexdigest()
    return digests


def print_build_timing_report(stages: List[Tuple[str, int]], total_ms: int) -> None:
    safe_total = max(1, total_ms)
    slowest_name = "none"
    slowest_ms = -1
    print("\n=== DQF BUILD TIMING REPORT ===")
    print(f"  {'Stage':<42} | {'Time (ms)':>10} | {'Share':>6} | Flag")
    print("  " + ("-" * 70))
    for name, ms in stages:
        pct = (ms * 100) // safe_total
        flag = "[>5s]" if ms >= 5000 else "OK"
        print(f"  {name:<42} | {ms:>7} ms | {pct:>5}% | {flag}")
        if ms > slowest_ms:
            slowest_ms = ms
            slowest_name = name
    print("  " + ("-" * 70))
    slow_pct = (max(0, slowest_ms) * 100) // safe_total
    print(f"  TOTAL: {total_ms} ms | Slowest Stage: {slowest_name} ({slowest_ms} ms, {slow_pct}%)\n")


def main(argv: List[str] | None = None) -> int:
    t_build_start = int(time.monotonic_ns() // 1000000)
    stage_timings: List[Tuple[str, int]] = []
    parser = argparse.ArgumentParser(description="Compile modular DQF SISO bricks into standalone deliverables.")
    parser.add_argument("--template", type=str, default="", help="Optional single template path (repo-relative)")
    parser.add_argument("--out", type=str, default="", help="Optional output path (repo-relative)")
    parser.add_argument("--deck", action="store_true", help="Compile only unified multi-cartridge dqf_deck.html target(s)")
    parser.add_argument("--only", type=str, default="", help="Fast single-app dev filter (e.g. --only ui_playground or --only music_lab)")
    parser.add_argument("--no-drive-sync", action="store_true", help="Skip automatic mobile/cloud Google Drive HTML sync")
    args = parser.parse_args(argv)

    only_tok = args.only.strip().lower()
    if args.template and args.out:
        pairs = [(args.template, args.out)]
    elif args.deck:
        pairs = [(t, o) for (t, o) in DECK_TARGETS if (REPO_ROOT / t).exists()]
        if not pairs:
            print("[DQF BUILD SKIP] No dqf_deck.template.html found in sibling research checkout.", file=sys.stderr)
            return 0
    else:
        pairs = list(DEFAULT_TARGETS)
        for tpl_rel, out_rel in OPTIONAL_LOCAL_TARGETS:
            if (REPO_ROOT / tpl_rel).exists():
                pairs.append((tpl_rel, out_rel))
        if only_tok:
            pairs = [(t, o) for (t, o) in pairs if only_tok in t.lower() or only_tok in o.lower()]
            if not pairs:
                print(f"[DQF BUILD FAIL] No build target matched --only '{args.only}'.", file=sys.stderr)
                return 1
    pre_input_hashes = snapshot_input_source_hashes()
    audit_files: List[pathlib.Path] = [pathlib.Path(__file__).resolve()]
    compiled_html_outputs: List[pathlib.Path] = []

    t0 = int(time.monotonic_ns() // 1000000)
    for tpl_rel, out_rel in pairs:
        tpl_path = (REPO_ROOT / tpl_rel).resolve()
        out_path = (REPO_ROOT / out_rel).resolve()
        bricks, skin_assets, b_stats = compile_template(tpl_path, out_path)
        for b in bricks:
            if b not in audit_files:
                audit_files.append(b)
        for a in skin_assets:
            if a.suffix.lower() == ".css" and a not in audit_files:
                audit_files.append(a)
        if out_path not in audit_files:
            audit_files.append(out_path)
        if out_path.suffix.lower() in {".html", ".htm"} and out_path not in compiled_html_outputs:
            compiled_html_outputs.append(out_path)
        bundle_msg = ""
        if b_stats:
            tot_raw = sum(s[0] for s in b_stats)
            tot_pack = sum(s[1] for s in b_stats)
            tag_hex = ", ".join(f"#{s[3]:04X}" for s in b_stats)
            pct_whole = ((tot_raw - tot_pack) * 100) // max(1, tot_raw)
            bundle_msg = f", {len(b_stats)} LZ62 bundle(s) {tot_raw:,}->{tot_pack:,} B (-{pct_whole}%, Chiral16 {tag_hex})"
        print(f"[DQF BUILD] {tpl_rel} -> {out_rel} ({out_path.stat().st_size:,} B, {len(bricks)} SISO imports{bundle_msg})")
    stage_timings.append(("1_Template_Compile_&_LZ62_Seal", int(time.monotonic_ns() // 1000000) - t0))

    t0 = int(time.monotonic_ns() // 1000000)
    checked, violations = dqf_static_audit.audit_paths(
        audit_files,
        strict_float_literals=True,
        check_css_dom=True,
    )
    stage_timings.append(("2_Static_CORE+UI_CSS_DOM_Audit", int(time.monotonic_ns() // 1000000) - t0))
    if violations:
        print(f"[DQF STATIC AUDIT FAIL] {len(violations)} violation(s) across {checked} file(s):", file=sys.stderr)
        for v in violations:
            print(f"  {v.filepath}:{v.line_no} [{v.rule_id}] token='{v.token}' -> {v.line_excerpt}", file=sys.stderr)
        return 1

    print(f"[DQF STATIC AUDIT PASS] {checked} file(s) verified (CORE+UI STRICT): BigInt=0, ContinuousMath=0, FloatLiteral=0, ExternalDeps=0, CSS+DOM-ID=0.")

    if not args.template:
        gate_script = REPO_ROOT / "tools" / "dqf_build_gate.js"
        if gate_script.is_file():
            t0 = int(time.monotonic_ns() // 1000000)
            gate_cmd = ["node", str(gate_script)]
            if only_tok:
                gate_cmd.extend(["--only", only_tok])
            gate_proc = subprocess.run(gate_cmd, cwd=str(REPO_ROOT), check=False)
            stage_timings.append(("3_Headless_5_Gate_Build_Verifier", int(time.monotonic_ns() // 1000000) - t0))
            if gate_proc.returncode != 0:
                print("[DQF BUILD ABORT] 5-Gate build verification failed; blocking Google Drive upload.", file=sys.stderr)
                return gate_proc.returncode

    sdk_written: List[pathlib.Path] = []
    sdk_mod: Any = None
    if not args.template and not args.deck and not only_tok:
        t0 = int(time.monotonic_ns() // 1000000)
        try:
            import build_mobile_sdk  # noqa: E402
            sdk_mod = build_mobile_sdk
            sdk_written, _sdk_rc = build_mobile_sdk.build_and_sync_mobile_sdk(sync_drive=False)
        except Exception as exc:
            msg = str(exc)
            if "inspect_siso_catalog.js failed" in msg or "SyntaxError" in msg:
                print(f"[DQF BUILD ABORT] Mobile SDK live catalog extraction failed ({msg})", file=sys.stderr)
                return 1
            print(f"[DQF MOBILE SDK] Skipped ({exc})", file=sys.stderr)
        stage_timings.append(("4_Mobile_SDK_Live_Catalog_Build", int(time.monotonic_ns() // 1000000) - t0))

    t0 = int(time.monotonic_ns() // 1000000)
    post_input_hashes = snapshot_input_source_hashes()
    mutated_inputs: List[str] = []
    all_watched = sorted(set(pre_input_hashes.keys()) | set(post_input_hashes.keys()))
    for k_fp in all_watched:
        if pre_input_hashes.get(k_fp) != post_input_hashes.get(k_fp):
            mutated_inputs.append(k_fp)
    stage_timings.append(("5_Atomic_Input_SHA256_Lock", int(time.monotonic_ns() // 1000000) - t0))
    if mutated_inputs:
        print(
            f"[DQF ATOMIC BUILD ABORT] {len(mutated_inputs)} input file(s) mutated mid-build; blocking Google Drive upload:",
            file=sys.stderr,
        )
        for m_fp in mutated_inputs:
            print(f"  * {m_fp}", file=sys.stderr)
        return 1

    if not args.no_drive_sync and (compiled_html_outputs or sdk_written):
        t0 = int(time.monotonic_ns() // 1000000)
        try:
            import sync_drive_html  # noqa: E402
            if compiled_html_outputs:
                drive_html_targets = list(compiled_html_outputs)
                if not args.template and not args.deck and not only_tok:
                    research_idx = (REPO_ROOT.parent / "dqf-research" / "index.html").resolve()
                    if research_idx.is_file() and research_idx not in drive_html_targets:
                        drive_html_targets.append(research_idx)
                sync_drive_html.sync_html_files(drive_html_targets)
            if sdk_written and sdk_mod is not None:
                sdk_folder = (
                    os.environ.get("DQF_DRIVE_SDK_FOLDER_ID", "").strip()
                    or sdk_mod.DEFAULT_SDK_DRIVE_FOLDER_ID
                )
                sync_drive_html.sync_drive_files(
                    paths=sdk_written,
                    folder_id=sdk_folder,
                    allowed_exts={".md", ".txt"},
                    cache_path=sdk_mod.SDK_CACHE_FILE,
                    label="Mobile-SDK",
                )
        except Exception as exc:
            print(f"[DQF DRIVE SYNC] Skipped ({exc})", file=sys.stderr)
        stage_timings.append(("6_Google_Drive_Delta_Sync", int(time.monotonic_ns() // 1000000) - t0))

    total_build_ms = int(time.monotonic_ns() // 1000000) - t_build_start
    print_build_timing_report(stage_timings, total_build_ms)
    return 0


if __name__ == "__main__":
    sys.exit(main())
