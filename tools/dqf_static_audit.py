#!/usr/bin/env python3
"""
dqf_static_audit.py — Zero-Dependency Build-Time Architectural Gatekeeper for DQF.

Scans .js, .py, and standalone .html files (extracting inline <script> logic while
ignoring CSS/SVG presentation markup and JSON data blocks) to enforce:
  1. BigInt == 0 (no `BigInt` calls, `BigUint64Array`, or `123n` literals in JS)
  2. ContinuousMath == 0 (no transcendental/float Math.* or Python math/cmath float ops)
  3. FloatLiteral == 0 inside JS/Python code (catches disguised `0.4142` or `1.5` constants)
  4. ExternalDependency == 0 in standalone .html files (catches `<script src="...">` leaks)
"""

from __future__ import annotations

import argparse
import pathlib
import re
import sys
from dataclasses import dataclass
from typing import Iterable, List, Sequence, Tuple


@dataclass(frozen=True)
class AuditViolation:
    filepath: str
    line_no: int
    rule_id: str
    token: str
    line_excerpt: str


# --- Strip strings & comments so prose/UI labels don't trigger false positives ---
_JS_TOKEN_RE = re.compile(
    r"""
    (?P<str>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)
    |(?P<slc>//[^\n]*)
    |(?P<mlc>/\*[\s\S]*?\*/)
    """,
    re.VERBOSE,
)

_PY_TOKEN_RE = re.compile(
    r"""
    (?P<str>\"\"\"[\s\S]*?\"\"\"|\'\'\'[\s\S]*?\'\'\'|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')
    |(?P<slc>\#[^\n]*)
    """,
    re.VERBOSE,
)


def _blank_preserving_newlines(match: re.Match[str]) -> str:
    text = match.group(0)
    if match.lastgroup == "str":
        inner = re.sub(r"[^\n]", " ", text[1:-1])
        return text[0] + inner + text[-1]
    return re.sub(r"[^\n]", " ", text)


_REGEX_PRECEDING_KEYWORDS = frozenset(
    {"return", "throw", "case", "delete", "typeof", "void", "in", "instanceof", "new", "yield", "await", "else", "do"}
)


def _lex_js_strip_and_find_regex_quotes(
    code: str,
    filepath: str,
    base_line: int,
) -> Tuple[str, List[AuditViolation]]:
    """State-machine JS lexer tracking //, /* */, strings, template literals, and /regex/ literals."""
    out: List[str] = []
    violations: List[AuditViolation] = []
    raw_lines = code.splitlines()
    n = len(code)
    i = 0
    line_no = base_line
    prev_tok = "start"

    while i < n:
        ch = code[i]
        if ch == "\n":
            out.append("\n")
            line_no += 1
            i += 1
            continue
        if ch in (" ", "\t", "\r", "\f", "\v"):
            out.append(ch)
            i += 1
            continue
        if ch == "/" and i + 1 < n and code[i + 1] == "/":
            while i < n and code[i] != "\n":
                out.append(" ")
                i += 1
            continue
        if ch == "/" and i + 1 < n and code[i + 1] == "*":
            out.append(" ")
            out.append(" ")
            i += 2
            while i < n and not (code[i] == "*" and i + 1 < n and code[i + 1] == "/"):
                if code[i] == "\n":
                    out.append("\n")
                    line_no += 1
                else:
                    out.append(" ")
                i += 1
            if i + 1 < n:
                out.append(" ")
                out.append(" ")
                i += 2
            continue
        if ch in ('"', "'", "`"):
            q = ch
            out.append(q)
            i += 1
            while i < n and code[i] != q:
                if code[i] == "\\" and i + 1 < n:
                    out.append(" ")
                    if code[i + 1] == "\n":
                        out.append("\n")
                        line_no += 1
                    else:
                        out.append(" ")
                    i += 2
                    continue
                if code[i] == "\n":
                    out.append("\n")
                    line_no += 1
                else:
                    out.append(" ")
                i += 1
            if i < n:
                out.append(q)
                i += 1
            prev_tok = "expr_end"
            continue
        if ch == "/" and prev_tok != "expr_end":
            j = i + 1
            in_class = False
            raw_quote = ""
            while j < n and code[j] != "\n":
                rc = code[j]
                if rc == "\\" and j + 1 < n:
                    j += 2
                    continue
                if rc == "[":
                    in_class = True
                elif rc == "]":
                    in_class = False
                elif rc == "/" and not in_class:
                    break
                if rc in ('"', "'") and not raw_quote:
                    raw_quote = rc
                j += 1
            if j < n and code[j] == "/":
                rx_text = code[i : j + 1]
                if raw_quote:
                    idx_line = line_no - base_line
                    excerpt = raw_lines[idx_line].strip() if 0 <= idx_line < len(raw_lines) else rx_text
                    violations.append(
                        AuditViolation(
                            filepath=filepath,
                            line_no=line_no,
                            rule_id="NO_RAW_QUOTE_IN_REGEX",
                            token=rx_text[:48],
                            line_excerpt=excerpt[:120],
                        )
                    )
                end_rx = j + 1
                while end_rx < n and code[end_rx].isalpha():
                    end_rx += 1
                out.append(" " * (end_rx - i))
                i = end_rx
                prev_tok = "expr_end"
                continue
        if ch.isalpha() or ch in ("_", "$"):
            k = i + 1
            while k < n and (code[k].isalnum() or code[k] in ("_", "$")):
                k += 1
            word = code[i:k]
            out.append(word)
            prev_tok = "op" if word in _REGEX_PRECEDING_KEYWORDS else "expr_end"
            i = k
            continue
        if ch.isdigit() or ch in (")", "]"):
            out.append(ch)
            prev_tok = "expr_end"
            i += 1
            continue
        out.append(ch)
        prev_tok = "op"
        i += 1

    return "".join(out), violations


def strip_js_comments_and_strings(code: str) -> str:
    cleaned, _ = _lex_js_strip_and_find_regex_quotes(code, "<memory>", 1)
    return cleaned


def strip_py_comments_and_strings(code: str) -> str:
    return _PY_TOKEN_RE.sub(_blank_preserving_newlines, code)


# --- Forbidden Architectural Patterns ---
JS_RULES: Sequence[Tuple[str, re.Pattern[str]]] = (
    (
        "NO_BIGINT_API",
        re.compile(r"\b(?:BigInt|BigInt64Array|BigUint64Array)\b"),
    ),
    (
        "NO_BIGINT_LITERAL",
        re.compile(r"(?<![A-Za-z0-9_$])(?:0[xXbBoO][0-9a-fA-F]+|\d+)n\b"),
    ),
    (
        "NO_CONTINUOUS_MATH",
        re.compile(
            r"\bMath\s*\.\s*(?:sqrt|cbrt|hypot|log|log2|log10|log1p|exp|expm1|pow|"
            r"sin|cos|tan|asin|acos|atan|atan2|sinh|cosh|tanh|PI|E|SQRT2|SQRT1_2|"
            r"LN2|LN10|LOG2E|LOG10E|random|fround)\b"
        ),
    ),
    (
        "NO_FLOAT_PARSE",
        re.compile(r"\b(?:parseFloat)\b|\bNumber\s*\.\s*parseFloat\b"),
    ),
    (
        "NO_MULTI_PRODUCT_HIGH_SHIFT",
        re.compile(r"\([^()\n]*\*[^()\n]*\*[^()\n]*\)\s*>>>?\s*(?:1[6-9]|2\d|3[01])\b"),
    ),
)

JS_STRICT_FLOAT_RULE = (
    "NO_FLOAT_LITERAL",
    re.compile(r"(?<![A-Za-z0-9_$\.])\d+\.\d+(?:[eE][+-]?\d+)?\b"),
)

JS_STRICT_FLOAT_FORMAT_RULE = (
    "NO_FLOAT_FORMATTER",
    re.compile(r"\.\s*(?:toFixed|toPrecision|toExponential)\s*\("),
)

SISO_REGISTER_BRICK_RULE = (
    "NO_LEGACY_REGISTER_BRICK",
    re.compile(r"\b(?:DQF|D)\s*\.\s*registerBrick\s*\("),
)
SISO_SEAM_EXEMPT_NAMES = frozenset({"siso_bus.js", "host_bridge.js", "dqf_core.js"})
CORE_DOM_EXEMPT_NAMES = frozenset({
    "siso_bus.js",
    "host_bridge.js",
    "ui_studio.js",
    "ui_lens.js",
    "dqf_core.js",
})
CORE_ZERO_DOM_RULE = (
    "NO_DOM_IN_CORE_BRICK",
    re.compile(r"\b(?:document|window)\s*\.|\.\s*innerHTML\b"),
)
DATA_BUNDLE_FN_RE = re.compile(r"\bfunction\b|=>")
VIEW_INLINE_HANDLER_RE = re.compile(r"<\s*script\b|\bon[a-z]+\s*=", re.IGNORECASE)

SISO_BYPASS_RULES: Sequence[Tuple[str, re.Pattern[str]]] = (
    (
        "NO_DIRECT_SIBLING_REACH",
        re.compile(
            r"\b(?:DQF|WDQF|D)\s*\.\s*(?:bricks|brickOrder|z2|pell|zint|nafrho|l02|cover|vec|vecExpr|pll|lz62|bundle|"
            r"lexicon|bare|bareProse|skin|wire|r5|csv|solver|agent|agentTurn|agentLink|prng|ui|host|uiLens|"
            r"sfx|ambient|music|musicCore|dist|fxRack|cymbalCartridge|genre|prog|orbitalSong|midiJi|riffAlbum|writersRoom|"
            r"variationGravity|kinematicTwin|styleHarvester|fullBandKit|vocalHarmonics|acousticUnplugged|chamberRock|"
            r"harmonySolo|leadVocal|guitarWaveguide|guitarTab|vocalCoach|toneForge|pageCartridge)\b"
        ),
    ),
    (
        "NO_RAW_HOST_IO_IN_BRICK",
        re.compile(
            r"\b(?:localStorage|sessionStorage|FileReader|AudioContext|webkitAudioContext)\b"
            r"|\bnavigator\s*\.\s*clipboard\b"
            r"|\bnew\s+Blob\s*\("
            r"|\bcreateObjectURL\s*\("
            r"|\bexecCommand\s*\("
        ),
    ),
)

PY_RULES: Sequence[Tuple[str, re.Pattern[str]]] = (
    (
        "NO_CONTINUOUS_MATH_PY",
        re.compile(
            r"\b(?:math|cmath|numpy|np)\s*\.\s*(?:sqrt|log|log2|log10|exp|pow|"
            r"sin|cos|tan|asin|acos|atan|atan2|sinh|cosh|tanh|pi|e|hypot|isclose)\b"
        ),
    ),
    (
        "NO_FLOAT_CAST_PY",
        re.compile(r"\bfloat\s*\("),
    ),
)

PY_STRICT_FLOAT_RULE = (
    "NO_FLOAT_LITERAL_PY",
    re.compile(r"(?<![A-Za-z0-9_\.])\d+\.\d+(?:[eE][+-]?\d+)?\b"),
)

HTML_EXTERNAL_RESOURCE_RE = re.compile(
    r"""<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*["'](?P<url>[^"']+)["'][^>]*>""",
    re.IGNORECASE,
)

LOCAL_NATIVE_PACK_URL_RE = re.compile(r"^(?:\./)?packs/[A-Za-z0-9_.-]+\.pack\.js$")

HTML_SCRIPT_BLOCK_RE = re.compile(
    r"""<script(?P<attrs>\b[^>]*)>(?P<body>[\s\S]*?)</script>""",
    re.IGNORECASE,
)


def _scan_lines(
    cleaned_code: str,
    raw_code: str,
    filepath: str,
    base_line: int,
    rules: Sequence[Tuple[str, re.Pattern[str]]],
) -> List[AuditViolation]:
    violations: List[AuditViolation] = []
    clean_lines = cleaned_code.splitlines()
    raw_lines = raw_code.splitlines()
    for idx, c_line in enumerate(clean_lines):
        for rule_id, pattern in rules:
            for m in pattern.finditer(c_line):
                raw_excerpt = raw_lines[idx].strip() if idx < len(raw_lines) else c_line.strip()
                violations.append(
                    AuditViolation(
                        filepath=filepath,
                        line_no=base_line + idx,
                        rule_id=rule_id,
                        token=m.group(0).strip(),
                        line_excerpt=raw_excerpt[:120],
                    )
                )
    p_html = pathlib.Path(filepath)
    if "apps" in p_html.parts and p_html.name == "view.html":
        for vm in VIEW_INLINE_HANDLER_RE.finditer(html):
            v_ln = html.count("\n", 0, vm.start()) + 1
            v_exc = raw_lines[v_ln - 1].strip() if v_ln - 1 < len(raw_lines) else vm.group(0)
            violations.append(
                AuditViolation(
                    filepath=filepath,
                    line_no=v_ln,
                    rule_id="NO_INLINE_SCRIPT_OR_HANDLER_IN_VIEW",
                    token=vm.group(0).strip(),
                    line_excerpt=v_exc[:120],
                )
            )

    return violations


def audit_js_source(
    code: str,
    filepath: str,
    base_line: int = 1,
    strict_float_literals: bool = True,
    check_siso_seams: bool = False,
) -> List[AuditViolation]:
    cleaned, rx_violations = _lex_js_strip_and_find_regex_quotes(code, filepath, base_line)
    active_rules = list(JS_RULES)
    if strict_float_literals:
        active_rules.append(JS_STRICT_FLOAT_RULE)
        active_rules.append(JS_STRICT_FLOAT_FORMAT_RULE)
    p_obj = pathlib.Path(filepath)
    basename = p_obj.name
    is_standalone_html = filepath.lower().endswith((".html", ".htm"))
    is_src_brick = "src" in p_obj.parts and "apps" not in p_obj.parts
    is_tooling_or_test = "tools" in p_obj.parts or "tests" in p_obj.parts or "scripts" in p_obj.parts
    if "apps" in p_obj.parts or is_standalone_html:
        active_rules.append(JS_UI_STUDIO_METHOD_RULE)
    if (is_src_brick or "apps" in p_obj.parts) and basename != "siso_bus.js":
        active_rules.append(SISO_REGISTER_BRICK_RULE)
    if not is_standalone_html and not is_tooling_or_test and basename not in SISO_SEAM_EXEMPT_NAMES:
        if check_siso_seams or is_src_brick:
            active_rules.extend(SISO_BYPASS_RULES)
    if is_src_brick and basename not in CORE_DOM_EXEMPT_NAMES:
        active_rules.append(CORE_ZERO_DOM_RULE)
    extra_violations: List[AuditViolation] = []
    if "apps" in p_obj.parts and basename == "data.js":
        for bm in re.finditer(r"/\*\s*@dqf-lz62-bundle-begin\s*\*/([\s\S]*?)/\*\s*@dqf-lz62-bundle-end\s*\*/", code):
            b_start_ln = base_line + code.count("\n", 0, bm.start(1))
            b_clean, _ = _lex_js_strip_and_find_regex_quotes(bm.group(1), filepath, b_start_ln)
            extra_violations.extend(
                _scan_lines(b_clean, bm.group(1), filepath, b_start_ln, [("NO_FUNCTION_IN_DATA_BUNDLE", DATA_BUNDLE_FN_RE)])
            )
    return rx_violations + extra_violations + _scan_lines(cleaned, code, filepath, base_line, active_rules)


def audit_py_source(
    code: str,
    filepath: str,
    base_line: int = 1,
    strict_float_literals: bool = True,
) -> List[AuditViolation]:
    cleaned = strip_py_comments_and_strings(code)
    active_rules = list(PY_RULES)
    if strict_float_literals:
        active_rules.append(PY_STRICT_FLOAT_RULE)
    return _scan_lines(cleaned, code, filepath, base_line, active_rules)


HTML_STYLE_BLOCK_RE = re.compile(
    r"""<style(?P<attrs>\b[^>]*)>(?P<body>[\s\S]*?)</style>""",
    re.IGNORECASE,
)

HTML_ID_ATTR_RE = re.compile(r"""\bid\s*=\s*["'](?P<id>[A-Za-z0-9_:-]+)["']""")

JS_DOM_ID_CALL_RE = re.compile(
    r"""(?:\bgetElementById|\$)\s*\(\s*["'](?P<id>[A-Za-z0-9_:-]+)["']\s*\)"""
)

HTML_LEGACY_VIEW_CLASS_RE = re.compile(
    r"""\bclass\s*=\s*["'][^"']*(?<![A-Za-z0-9_-])(?P<cls>studio-only|bench-only)(?![A-Za-z0-9_-])[^"']*["']"""
)
HTML_SCRIPT_OR_STYLE_RE = re.compile(
    r"""<(?:script|style)\b[^>]*>[\s\S]*?</(?:script|style)>""",
    re.IGNORECASE,
)
HTML_BUTTON_TAG_RE = re.compile(r"""<button\b(?P<attrs>[^>]*)>""", re.IGNORECASE)
HTML_BUTTON_TYPE_RE = re.compile(r"""\btype\s*=\s*["'](?:button|submit|reset)["']""", re.IGNORECASE)
HTML_BUTTON_ID_RE = re.compile(r"""\bid\s*=\s*["'](?P<id>[^"']+)["']""", re.IGNORECASE)
HTML_BUTTON_DELEGATED_RE = re.compile(
    r"""\b(?:onclick|data-static|data-(?!pin\b|doc\b|dqf-|dual-)[a-z0-9_-]+)\s*=""",
    re.IGNORECASE,
)

JS_UI_STUDIO_METHOD_RULE = (
    "NO_UNKNOWN_UI_STUDIO_METHOD",
    re.compile(
        r"""\b(?:DQF\.ui|D\.ui|UI)\s*\.\s*(?!HELIX_SIN_Q64\b|sin256\b|cos256\b|project3D\b|polyRing256\b|polyDot\b|stepSpringRecoil\b|fmtPctFromBps\b|escapeCsvCell\b|escapeTsvCell\b|formatDelimitedTable\b|downloadCsv\b|copyTsv\b|bindTableExport\b|registerHeadlessVerify\b|initTheme\b|mountEccStrip\b|createOrbitViewport\b|mountPreloadGauge\b|scoreFuzzyInt\b|initViews\b|ensureAutoPins\b|flashControl\b|initPinOverlay\b|pinMap\b|initShortcuts\b|bindDualLabels\b|initSelfDocSpring\b|mountFeedbackStrip\b|mountCartridgeSlot\b|mountPageModules\b|initWorkspaceUndo\b|analyzeWaveHarmonics32\b|mountWaveMicroscope\b|mountTransportStrip\b|inspectWiringTopology\b|probeAllSeams\b|initDebugInspector\b|beginMountScope\b|assertKnownKeys\b|auditMount\b)[A-Za-z_][A-Za-z0-9_]*\s*\("""
    ),
)

_CSS_TOKEN_RE = re.compile(
    r"""
    (?P<str>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')
    |(?P<mlc>/\*[\s\S]*?\*/)
    """,
    re.VERBOSE,
)

CSS_STRICT_FLOAT_RULE = (
    "NO_CSS_FLOAT_LITERAL",
    re.compile(r"(?<![A-Za-z0-9_$\.])\d+\.\d+(?:[eE][+-]?\d+)?"),
)


def strip_css_comments_and_strings(css: str) -> str:
    return _CSS_TOKEN_RE.sub(_blank_preserving_newlines, css)


def audit_css_source(
    css: str,
    filepath: str,
    base_line: int = 1,
    strict_float_literals: bool = True,
) -> List[AuditViolation]:
    if not strict_float_literals:
        return []
    cleaned = strip_css_comments_and_strings(css)
    return _scan_lines(cleaned, css, filepath, base_line, [CSS_STRICT_FLOAT_RULE])


def _strip_js_comments_only(code: str) -> str:
    def _repl(match: re.Match[str]) -> str:
        if match.lastgroup == "str":
            return match.group(0)
        return re.sub(r"[^\n]", " ", match.group(0))

    return _JS_TOKEN_RE.sub(_repl, code)


def audit_html_source(
    html: str,
    filepath: str,
    strict_float_literals: bool = True,
    check_css_dom: bool = False,
) -> List[AuditViolation]:
    violations: List[AuditViolation] = []
    raw_lines = html.splitlines()

    for m in HTML_EXTERNAL_RESOURCE_RE.finditer(html):
        tag_text = m.group(0)
        url = m.group("url").strip()
        if tag_text.lower().startswith("<link") and "stylesheet" not in tag_text.lower():
            continue
        if url.startswith("data:") or url.startswith("#"):
            continue
        line_no = html.count("\n", 0, m.start()) + 1
        excerpt = raw_lines[line_no - 1].strip() if line_no - 1 < len(raw_lines) else tag_text
        if tag_text.lower().startswith("<script") and LOCAL_NATIVE_PACK_URL_RE.match(url):
            html_dir = pathlib.Path(filepath).parent if filepath and not filepath.startswith("<") else None
            rel_pack = url[2:] if url.startswith("./") else url
            pack_fp = (html_dir / rel_pack) if html_dir is not None else None
            if pack_fp is not None and pack_fp.is_file():
                pack_js = pack_fp.read_text(encoding="utf-8")
                if "DQF.registerPack(" in pack_js:
                    violations.extend(
                        audit_js_source(
                            pack_js,
                            filepath=str(pack_fp),
                            base_line=1,
                            strict_float_literals=strict_float_literals,
                        )
                    )
                    continue
            violations.append(
                AuditViolation(
                    filepath=filepath,
                    line_no=line_no,
                    rule_id="UNSEALED_OR_MISSING_NATIVE_PACK",
                    token=url,
                    line_excerpt=excerpt[:120],
                )
            )
            continue
        violations.append(
            AuditViolation(
                filepath=filepath,
                line_no=line_no,
                rule_id="NO_EXTERNAL_HTML_DEP",
                token=url,
                line_excerpt=excerpt[:120],
            )
        )

    if check_css_dom:
        for cm in HTML_LEGACY_VIEW_CLASS_RE.finditer(html):
            line_no = html.count("\n", 0, cm.start()) + 1
            excerpt = raw_lines[line_no - 1].strip() if line_no - 1 < len(raw_lines) else cm.group(0)
            violations.append(
                AuditViolation(
                    filepath=filepath,
                    line_no=line_no,
                    rule_id="NO_LEGACY_VIEW_TIER_CLASS",
                    token=cm.group("cls"),
                    line_excerpt=excerpt[:120],
                )
            )

    if check_css_dom and strict_float_literals:
        for stm in HTML_STYLE_BLOCK_RE.finditer(html):
            st_body = stm.group("body")
            st_start_line = html.count("\n", 0, stm.start("body")) + 1
            violations.extend(
                audit_css_source(
                    st_body,
                    filepath=filepath,
                    base_line=st_start_line,
                    strict_float_literals=strict_float_literals,
                )
            )

    declared_ids = {m.group("id") for m in HTML_ID_ATTR_RE.finditer(html)} if check_css_dom else set()
    all_script_bodies: List[str] = []

    for sm in HTML_SCRIPT_BLOCK_RE.finditer(html):
        attrs = sm.group("attrs") or ""
        if re.search(r"""\btype\s*=\s*["']application/(?:json|ld\+json)["']""", attrs, re.I):
            continue
        if re.search(r"""\bsrc\s*=""", attrs, re.I):
            continue
        body = sm.group("body")
        all_script_bodies.append(body)
        body_start_line = html.count("\n", 0, sm.start("body")) + 1
        violations.extend(
            audit_js_source(
                body,
                filepath=filepath,
                base_line=body_start_line,
                strict_float_literals=strict_float_literals,
            )
        )
        if check_css_dom:
            no_comment_js = _strip_js_comments_only(body)
            js_lines = body.splitlines()
            for dm in JS_DOM_ID_CALL_RE.finditer(no_comment_js):
                target_id = dm.group("id")
                if target_id not in declared_ids:
                    rel_ln = no_comment_js.count("\n", 0, dm.start())
                    abs_ln = body_start_line + rel_ln
                    excerpt = js_lines[rel_ln].strip() if rel_ln < len(js_lines) else dm.group(0)
                    violations.append(
                        AuditViolation(
                            filepath=filepath,
                            line_no=abs_ln,
                            rule_id="NO_MISSING_DOM_ID",
                            token=target_id,
                            line_excerpt=excerpt[:120],
                        )
                    )

    if check_css_dom:
        markup_only = HTML_SCRIPT_OR_STYLE_RE.sub(_blank_preserving_newlines, html)
        # Check per-cartridge <template> scopes and outer document scope for duplicate data-pin numbers
        tpl_re = re.compile(r"<template\b[^>]*>[\s\S]*?</template>", re.IGNORECASE)
        pin_attr_re = re.compile(r'\bdata-pin\s*=\s*["\x27](\d+)["\x27]')
        pin_scopes = [(tm.start(), tm.group(0)) for tm in tpl_re.finditer(markup_only)]
        outer_markup = tpl_re.sub(_blank_preserving_newlines, markup_only)
        pin_scopes.append((0, outer_markup))
        for scope_offset, scope_txt in pin_scopes:
            seen_pins = {}
            for pm in pin_attr_re.finditer(scope_txt):
                p_num = int(pm.group(1))
                abs_pos = scope_offset + pm.start()
                ln_no = markup_only.count("\n", 0, abs_pos) + 1
                if p_num in seen_pins:
                    exc = raw_lines[ln_no - 1].strip() if ln_no - 1 < len(raw_lines) else pm.group(0)
                    violations.append(
                        AuditViolation(
                            filepath=filepath,
                            line_no=ln_no,
                            rule_id="NO_DUPLICATE_DATA_PIN",
                            token=f'data-pin="{pm.group(1)}" (collides with line {seen_pins[p_num]})',
                            line_excerpt=exc[:120],
                        )
                    )
                else:
                    seen_pins[p_num] = ln_no
        joined_scripts = "\n".join(all_script_bodies)
        has_inline_scripts = bool(all_script_bodies)
        for bm in HTML_BUTTON_TAG_RE.finditer(markup_only):
            b_attrs = bm.group("attrs") or ""
            line_no = markup_only.count("\n", 0, bm.start()) + 1
            excerpt = raw_lines[line_no - 1].strip() if line_no - 1 < len(raw_lines) else bm.group(0)
            if not HTML_BUTTON_TYPE_RE.search(b_attrs):
                violations.append(
                    AuditViolation(
                        filepath=filepath,
                        line_no=line_no,
                        rule_id="NO_IMPLICIT_SUBMIT_BUTTON",
                        token="<button>",
                        line_excerpt=excerpt[:120],
                    )
                )
            if has_inline_scripts and not HTML_BUTTON_DELEGATED_RE.search(b_attrs):
                id_m = HTML_BUTTON_ID_RE.search(b_attrs)
                if id_m:
                    bid = id_m.group("id")
                    if f'"{bid}"' not in joined_scripts and f"'{bid}'" not in joined_scripts:
                        violations.append(
                            AuditViolation(
                                filepath=filepath,
                                line_no=line_no,
                                rule_id="ORPHAN_UNREFERENCED_BUTTON_ID",
                                token=bid,
                                line_excerpt=excerpt[:120],
                            )
                        )

    p_html = pathlib.Path(filepath)
    if "apps" in p_html.parts and p_html.name == "view.html":
        for vm in VIEW_INLINE_HANDLER_RE.finditer(html):
            v_ln = html.count("\n", 0, vm.start()) + 1
            v_exc = raw_lines[v_ln - 1].strip() if v_ln - 1 < len(raw_lines) else vm.group(0)
            violations.append(
                AuditViolation(
                    filepath=filepath,
                    line_no=v_ln,
                    rule_id="NO_INLINE_SCRIPT_OR_HANDLER_IN_VIEW",
                    token=vm.group(0).strip(),
                    line_excerpt=v_exc[:120],
                )
            )

    return violations


def audit_file(
    path: pathlib.Path,
    strict_float_literals: bool = True,
    check_css_dom: bool = False,
    check_siso_seams: bool = False,
) -> List[AuditViolation]:
    text = path.read_text(encoding="utf-8")
    suffix = path.suffix.lower()
    label = str(path)
    for moj_tok in ("\u00f0\u00b2", "\u00f0\u0178", "\u00f0\u009f", "\u00c3\u00b0", "\ufffd"):
        if moj_tok in text:
            m_pos = text.find(moj_tok)
            m_ln = text.count("\n", 0, m_pos) + 1
            return [
                AuditViolation(
                    filepath=label,
                    line_no=m_ln,
                    rule_id="NO_UTF8_MOJIBAKE",
                    token=moj_tok,
                    line_excerpt=text.splitlines()[m_ln - 1].strip()[:120],
                )
            ]
    trunc_marker = "... [" + "truncated for diff preview" + "]"
    if trunc_marker in text:
        for t_ln, raw_ln in enumerate(text.splitlines(), start=1):
            if trunc_marker in raw_ln and f"`{trunc_marker}`" not in raw_ln:
                return [
                    AuditViolation(
                        filepath=label,
                        line_no=t_ln,
                        rule_id="NO_IDE_DIFF_TRUNCATION",
                        token=trunc_marker,
                        line_excerpt=raw_ln.strip()[:120],
                    )
                ]
    if suffix in {".html", ".htm"}:
        html_v = audit_html_source(
            text,
            label,
            strict_float_literals=strict_float_literals,
            check_css_dom=check_css_dom,
        )
        if "web" in path.parts or "docs" in path.parts:
            html_v.extend(audit_no_local_file_uri(text, label))
        return html_v
    if suffix == ".md":
        if "docs" in path.parts:
            return audit_no_local_file_uri(text, label)
        return []
    if suffix == ".css":
        return audit_css_source(text, label, strict_float_literals=strict_float_literals)
    if suffix in {".js", ".mjs", ".cjs"}:
        js_v = audit_js_source(
            text,
            label,
            strict_float_literals=strict_float_literals,
            check_siso_seams=check_siso_seams,
        )
        m_gen = re.search(r"@dqf-generated-from\s+([^\s*]+)", text[:320])
        if m_gen:
            repo_root = pathlib.Path(__file__).resolve().parent.parent
            gen_dqf = (repo_root / m_gen.group(1)).resolve()
            if not gen_dqf.is_file():
                js_v.append(
                    AuditViolation(
                        filepath=label,
                        line_no=1,
                        rule_id="DIRECT_GENERATED_JS_EDIT",
                        token=m_gen.group(1),
                        line_excerpt=text.splitlines()[0].strip()[:120],
                    )
                )
        elif path.parent.name == "src":
            repo_root = pathlib.Path(__file__).resolve().parent.parent
            cand_cart = repo_root / "src" / "dqf" / (path.stem + ".cart.dqf")
            cand_kern = repo_root / "src" / "dqf" / (path.stem + ".kernel.dqf")
            cand_edge = repo_root / "src" / "dqf" / "edges" / (path.stem + ".edge.dqf")
            backing_dqf: pathlib.Path | None = None
            if cand_cart.is_file():
                backing_dqf = cand_cart
            elif cand_kern.is_file():
                backing_dqf = cand_kern
            elif cand_edge.is_file() and 'out: "src/' in cand_edge.read_text(encoding="utf-8")[:512]:
                backing_dqf = cand_edge
            if backing_dqf is not None:
                js_v.append(
                    AuditViolation(
                        filepath=label,
                        line_no=1,
                        rule_id="DIRECT_GENERATED_JS_EDIT",
                        token=backing_dqf.relative_to(repo_root).as_posix(),
                        line_excerpt="Missing /* @dqf-generated-from ... */ header on .dqf-compiled src/*.js target",
                    )
                )
        return js_v
    if suffix == ".py":
        return audit_py_source(text, label, strict_float_literals=strict_float_literals)
    return []


_LOCAL_FILE_URI_RE = re.compile(r"file:///[A-Za-z0-9_%:/\\.-]+")


def audit_no_local_file_uri(text: str, filepath: str) -> List[AuditViolation]:
    out: List[AuditViolation] = []
    for idx, line in enumerate(text.splitlines(), start=1):
        m = _LOCAL_FILE_URI_RE.search(line)
        if m:
            out.append(
                AuditViolation(
                    filepath=filepath,
                    line_no=idx,
                    rule_id="NO_LOCAL_FILE_URI",
                    token=m.group(0)[:64],
                    line_excerpt=line.strip()[:120],
                )
            )
    return out


def audit_paths(
    paths: Iterable[pathlib.Path],
    strict_float_literals: bool = True,
    check_css_dom: bool = False,
    check_siso_seams: bool = False,
) -> Tuple[int, List[AuditViolation]]:
    checked = 0
    all_violations: List[AuditViolation] = []
    for p in paths:
        if p.is_dir():
            for child in sorted(p.rglob("*")):
                if child.suffix.lower() in {".html", ".htm", ".css", ".js", ".mjs", ".py", ".md"}:
                    if "archive" in child.parts or "node_modules" in child.parts:
                        continue
                    checked += 1
                    all_violations.extend(
                        audit_file(
                            child,
                            strict_float_literals,
                            check_css_dom=check_css_dom,
                            check_siso_seams=check_siso_seams,
                        )
                    )
        elif p.is_file():
            checked += 1
            all_violations.extend(
                audit_file(
                    p,
                    strict_float_literals,
                    check_css_dom=check_css_dom,
                    check_siso_seams=check_siso_seams,
                )
            )
    return checked, all_violations


RULE_FIX_HINTS = {
    "NO_FLOAT_LITERAL": "Replace decimal literals with integer basis points (10000 == unity), Q10/Q14 shifts, or exact Z[sqrt(2)] [a, b] pairs.",
    "NO_FLOAT_LITERAL_PY": "Replace Python float literals with exact integer ratios, basis points (10000 == unity), or (a, b) integer pairs.",
    "NO_CSS_FLOAT_LITERAL": "Use integer px/pt/mm/%/ms/fr units and 8-digit #RRGGBBAA hex alpha instead of fractional CSS decimals or rgba(..., 0.x).",
    "NO_CONTINUOUS_MATH": "Replace Math.sqrt/sin/cos/log/pow/random with 27-step isqrt53(n), 65-entry HELIX_SIN_Q64, or deterministic dqf.prng_weyl.",
    "NO_CONTINUOUS_MATH_PY": "Replace floating math/numpy transcendentals with integer isqrt, exact rational bounds, or Z[sqrt(2)] ring recurrences.",
    "NO_FLOAT_PARSE": "Replace parseFloat with Math.trunc(Number(x)) or parseInt(s, 10) scaled to integer units (tenths/bps).",
    "NO_FLOAT_CAST_PY": "Replace float(...) casts with int(...) or exact integer numerator/denominator arithmetic.",
    "NO_FLOAT_FORMATTER": "Replace .toFixed/.toPrecision with integer string helpers (e.g. DQF.ui.fmtPctFromBps or fmtTenths).",
    "NO_BIGINT_API": "Replace native BigInt / BigUint64Array with ZInt / WasmALU Uint32Array limbs (port 'zint.uleb128') or NafRho shells.",
    "NO_BIGINT_LITERAL": "Remove 'n' BigInt suffix; keep <= 94906265 (or 67108863 for norm b-limb) in JS Number and promote via zint.uleb128.",
    "NO_MULTI_PRODUCT_HIGH_SHIFT": "Split multi-factor Q10 products into staged >> 10 shifts ((((a * b) >> 10) * c) >> 10) to prevent 32-bit Int32 sign wrap (CLASS-01).",
    "NO_RAW_QUOTE_IN_REGEX": "Escape quotes inside /.../ regex literals as \\x22 and \\x27 so browser string-strippers keep quote parity (CLASS-03).",
    "NO_LEGACY_REGISTER_BRICK": "Register bricks via DQF.defineBrick({ id, requires, doc: { summary, in, out, guards }, datum, create }, installFn).",
    "NO_DIRECT_SIBLING_REACH": "Declare required ports in spec.requires and call bound 'ports[\"<portId>\"]' facades instead of reaching into DQF.<sibling>.",
    "NO_RAW_HOST_IO_IN_BRICK": "Route storage/file/clipboard/WebAudio I/O through replaceable host.* edge ports in src/host_bridge.js.",
    "NO_EXTERNAL_HTML_DEP": "Inline all scripts and styles via @dqf-import / @dqf-css so standalone .html files run 100% offline over file://.",
    "NO_MISSING_DOM_ID": "Ensure every getElementById/$('id') matches a declared HTML id, or query optional shared elements via querySelector (CLASS-08).",
    "NO_IMPLICIT_SUBMIT_BUTTON": "Add explicit type=\"button\" on every <button> element and strip native title=\"...\" on [data-doc] hosts (CLASS-05).",
    "ORPHAN_UNREFERENCED_BUTTON_ID": "Bind an event listener to this button ID in controller.js (or mark static display buttons with data-static=\"1\").",
    "NO_UNKNOWN_UI_STUDIO_METHOD": "Check DQF.ui method names against src/ui_studio.js (run 'node tools/preflight_context.js dqf.ui_q64_trig').",
    "NO_LEGACY_VIEW_TIER_CLASS": "Use data-view-min=\"studio\" or data-view-min=\"bench\" instead of legacy studio-only / bench-only classes.",
    "NO_DOM_IN_CORE_BRICK": "Keep 0-deg src/*.js math/wire/QSP bricks free of document.*, window.*, and .innerHTML so Workers and Node stay pure.",
    "NO_INLINE_SCRIPT_OR_HANDLER_IN_VIEW": "Keep 270-deg apps/*/view.html declarative (bind listeners in 90-deg controller.js or mountCartridgeSlot).",
    "NO_FUNCTION_IN_DATA_BUNDLE": "Keep 180-deg @dqf-lz62-bundle blocks pure JSON-serializable integer/string data trees.",
    "NO_LOCAL_FILE_URI": "Replace hardcoded local machine file:/// links in mirrored docs/ and web/ files with portable repo-relative paths (e.g. ./DQF%20-%20Rosetta.txt or ../src/...).",
    "DIRECT_GENERATED_JS_EDIT": "Do not hand-edit @dqf-generated src/*.js targets; edit the canonical src/dqf/*.cart.dqf file and run `python tools/dqfc.py compile <file.cart.dqf>`.",
    "ORB-01": "Replace batch render*Int24 loops and diverge_view Int32Array allocations with paired primary stepFwd & stepRev closed-orbit pins (#@(0, 0) <-> Orbit <-> #@(0, 0)).",
    "ORB-02": "Replace irreversible 1-pole / weighted-average integer IIRs (lp += (x - lp) * a >> k) with reversible [S20] dampers or det == 1 [S27]+[S38] symplectic shears.",
    "ORB-03": "Remove cosmetic back-to-back CHAMBER_BLOCK_FWD + CHAMBER_BLOCK_REV no-ops; route live signal pressure through the chamber in stepFwd and unwind in stepRev.",
    "ORB-04": "Remove inline peak-normalizer AGC (targetCeil / srcPeak) and upward sustain lifters; enforce passive [L01] [5858, 2426, 1005, 711] bps unity gain staging.",
    "ORB-05": "Keep reversible transition receipts strictly < 25% of full state bit-width (0 bits for pure det == 1 orbits; never snapshot full state in receipt, CLASS-21).",
    "ORB-06": "Never mutate module-level `^ incline` constant tables at runtime; carry mutable state explicitly on the SISO orbital frame so stepFwd is referentially transparent.",
    "ORB-07": "Ensure undamped / 0-receipt closed orbits sustain within [50%..200%] initial energy across >= 4,096 steps and rewind to 0 LSB without exponential collapse.",
    "ORB-08": "Keep strictOrbital bricks pin-only: mark internal helper gradients `export: false` and communicate solely through datum, stepFwd, stepRev, encode, and decode pins.",
    "ORB-09": "Treat sibling XX1 patch codes as opaque Chiral16 tokens: never decode, mutate fields, and re-encode another brick's patch code inside an orchestrator.",
}


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="DQF Zero-Float & Zero-BigInt Architectural Static Gatekeeper"
    )
    parser.add_argument(
        "targets",
        nargs="+",
        type=pathlib.Path,
        help="Files or directories to audit (.html, .css, .js, .py)",
    )
    parser.add_argument(
        "--allow-ui-floats",
        action="store_true",
        help="Allow decimal literals while still blocking BigInt, Math.*, and external scripts",
    )
    parser.add_argument(
        "--check-css-dom",
        action="store_true",
        help="Also audit HTML <style> blocks for decimal floats and cross-check JS DOM ID lookups against HTML id attributes",
    )
    parser.add_argument(
        "--check-siso-seams",
        action="store_true",
        help="Enforce Gate 5 SISO port isolation (no direct DQF.<sibling> reaches or raw host I/O in bricks)",
    )
    args = parser.parse_args(argv)

    checked, violations = audit_paths(
        args.targets,
        strict_float_literals=not args.allow_ui_floats,
        check_css_dom=args.check_css_dom,
        check_siso_seams=args.check_siso_seams,
    )

    if not violations:
        mode_tag = "CORE+UI STRICT" if not args.allow_ui_floats else "CORE STRICT (UI floats allowed)"
        dom_tag = ", CSS+DOM-ID=0" if args.check_css_dom else ""
        seam_tag = ", SISO-Seams=0" if args.check_siso_seams else ""
        print(f"[DQF STATIC AUDIT PASS] {checked} file(s) verified ({mode_tag}): BigInt=0, ContinuousMath=0, ExternalDeps=0{dom_tag}{seam_tag}.")
        return 0

    print(f"[DQF STATIC AUDIT FAIL] {len(violations)} architectural violation(s) across {checked} file(s):", file=sys.stderr)
    seen_rules = set()
    for v in violations:
        print(f"  {v.filepath}:{v.line_no} [{v.rule_id}] token='{v.token}' -> {v.line_excerpt}", file=sys.stderr)
        if v.rule_id not in seen_rules and v.rule_id in RULE_FIX_HINTS:
            seen_rules.add(v.rule_id)
            print(f"    -> DQF FIX [{v.rule_id}]: {RULE_FIX_HINTS[v.rule_id]}", file=sys.stderr)
    return 1


if __name__ == "__main__":
    sys.exit(main())
