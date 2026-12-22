#!/usr/bin/env python3
"""Validate bilingual Markdown files against the upstream pstack source snapshot.

Usage:
    python validate_bilingual.py --source <pstack-source-dir>                 # validate every source file
    python validate_bilingual.py --source <pstack-source-dir> rel/path ...    # validate selected relative paths

The source directory can also be set with the PSTACK_SOURCE environment variable.
Without either, it defaults to `<bilingual>/.pstack-upstream` (a checkout of
upstream `cursor/plugins/pstack`, commit 559923e0c8236ab1ca43d0ccf56a634248053548).

Exit code 0 when all files pass, 1 when validation fails, 2 on usage errors.
"""
from __future__ import annotations

import argparse
import os
import re
import sys

BIL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_SRC = os.environ.get("PSTACK_SOURCE") or os.path.join(os.path.dirname(BIL), ".pstack-upstream")
SRC = DEFAULT_SRC
CJK = re.compile(r"[\u4e00-\u9fff]")
WORD = re.compile(r"[A-Za-z][A-Za-z0-9_'-]*")


def norm(s: str) -> str:
    return re.sub(r"\s+", " ", s.replace("\u00a0", " ").replace("\ufeff", "")).strip()


def cjk_count(s: str) -> int:
    return len(CJK.findall(s))


def strip_list_marker(line: str) -> str:
    return re.sub(r"^\s*(?:[-*+]|\d+[.)])\s+", "", line)


def split_table_row(line: str) -> list[str]:
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|"):
        s = s[:-1]
    # split on unescaped pipes
    cells, buf, esc = [], [], False
    for ch in s:
        if esc:
            buf.append(ch)
            esc = False
        elif ch == "\\":
            buf.append(ch)
            esc = True
        elif ch == "|":
            cells.append("".join(buf))
            buf = []
        else:
            buf.append(ch)
    cells.append("".join(buf))
    return [c.strip() for c in cells]


def is_table_sep(line: str) -> bool:
    s = line.strip()
    if "|" not in s:
        return False
    return bool(re.fullmatch(r"\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?", s))


def parse_source(rel: str):
    """Return (units, stats). Each unit is a dict."""
    path = os.path.join(SRC, rel)
    raw = open(path, encoding="utf-8-sig").read().replace("\r\n", "\n").replace("\r", "\n")
    lines = raw.split("\n")
    units = []
    stats = {"prose_words": 0, "code_lines": 0, "lines": len(lines)}

    i = 0
    n = len(lines)
    in_fm = False
    fm_done = False
    in_fence = False
    fence_lang = ""
    if n and lines[0].strip() == "---":
        in_fm = True
        i = 1
        while i < n and lines[i].strip() != "---":
            line = lines[i]
            if line.strip():
                if re.match(r"^description\s*:", line):
                    units.append({"kind": "fm_description", "text": norm(line), "line": i + 1})
                    stats["prose_words"] += len(WORD.findall(line))
                else:
                    units.append({"kind": "fm", "text": norm(line), "line": i + 1})
            i += 1
        i += 1  # skip closing ---
        fm_done = True

    while i < n:
        line = lines[i]
        stripped = line.strip()
        lineno = i + 1
        i += 1
        if in_fence:
            if re.match(r"^\s*(```|~~~)", line):
                in_fence = False
                continue
            if stripped:
                stats["code_lines"] += 1
                if len(stripped) >= 3 and re.search(r"[A-Za-z0-9]", stripped):
                    units.append({"kind": "code_text", "text": norm(line), "line": lineno})
            continue
        m = re.match(r"^\s*(```|~~~)\s*(\S*)", line)
        if m:
            in_fence = True
            fence_lang = m.group(2)
            continue
        if not stripped:
            continue
        if stripped.startswith("|") and is_table_sep(line):
            continue
        if stripped.startswith("|"):
            cells = [norm(c) for c in split_table_row(line) if c.strip()]
            cells = [c for c in cells if c]
            units.append({"kind": "table_row", "cells": cells, "line": lineno, "raw": line})
            stats["prose_words"] += sum(len(WORD.findall(c)) for c in cells)
            continue
        sm = re.search(r"<summary>(.*?)</summary>", line)
        if sm:
            inner = norm(re.sub(r"<[^>]+>", "", sm.group(1)))
            units.append({"kind": "summary", "text": inner, "line": lineno, "raw": line})
            stats["prose_words"] += len(WORD.findall(inner))
            continue
        if re.match(r"^\s*</?(details|div|p|table|tr|td|th|br|img|a)\b", line, re.I):
            units.append({"kind": "html", "text": norm(line), "line": lineno})
            continue
        im = re.match(r"^\s*!\[(.*?)\]\(([^)]+)\)\s*$", line)
        if im:
            units.append({"kind": "image", "alt": norm(im.group(1)), "target": im.group(2), "line": lineno, "raw": line})
            stats["prose_words"] += len(WORD.findall(im.group(1)))
            continue
        hm = re.match(r"^\s*(#{1,6})\s+(.*)$", line)
        if hm:
            units.append({"kind": "heading", "text": norm(hm.group(2)), "line": lineno, "raw": line})
            stats["prose_words"] += len(WORD.findall(hm.group(2)))
            continue
        if stripped.startswith(">"):
            q = re.sub(r"^\s*>\s?", "", line)
            if q.strip():
                units.append({"kind": "quote", "text": norm(q), "line": lineno})
                stats["prose_words"] += len(WORD.findall(q))
            continue
        if re.match(r"^\s*(?:[-*+]|\d+[.)])\s+", line):
            content = strip_list_marker(line)
            units.append({"kind": "list", "text": norm(content), "line": lineno, "raw": line})
            stats["prose_words"] += len(WORD.findall(content))
            continue
        # plain paragraph
        units.append({"kind": "prose", "text": norm(line), "line": lineno})
        stats["prose_words"] += len(WORD.findall(line))
    return units, stats


def has_cjk(lines, start, end):
    a = max(0, start)
    b = min(len(lines), end + 1)
    return any(CJK.search(lines[i]) for i in range(a, b))


def validate(rel: str, verbose: bool = False):
    errors = []
    warnings = []
    src_path = os.path.join(SRC, rel)
    out_path = os.path.join(BIL, rel)
    if not os.path.exists(out_path):
        return [f"missing output file: {out_path}"], [], {}
    out_raw = open(out_path, encoding="utf-8-sig").read()
    out_lines = out_raw.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    out_norm = [norm(l) for l in out_lines]
    units, stats = parse_source(rel)

    cur = 0
    missing = []
    missing_tr = []
    matched_prose = 0
    for u in units:
        kind = u["kind"]
        if kind == "table_row":
            cells = u["cells"]
            found = -1
            for idx in range(cur, len(out_lines)):
                line = out_norm[idx]
                if not line.startswith("|"):
                    continue
                pos = 0
                ok = True
                for c in cells:
                    p = line.find(c, pos)
                    if p < 0:
                        ok = False
                        break
                    pos = p + len(c)
                if ok:
                    found = idx
                    break
            if found < 0:
                missing.append(f"line {u['line']} [table]: {' | '.join(c[:50] for c in cells)}")
                continue
            cur = found
            if not has_cjk(out_lines, found, found):
                missing_tr.append(f"line {u['line']} [table]: no CJK on matched line {found+1}")
            else:
                matched_prose += 1
            continue

        if kind == "image":
            target = u["target"]
            alt = u["alt"]
            found = -1
            for idx in range(cur, len(out_lines)):
                line = out_norm[idx]
                if target in line and (alt in line or not alt):
                    found = idx
                    break
            if found < 0:
                missing.append(f"line {u['line']} [image]: ![{alt[:50]}]({target})")
                continue
            cur = found
            if not has_cjk(out_lines, found, found):
                missing_tr.append(f"line {u['line']} [image]: no CJK on matched line {found+1}")
            else:
                matched_prose += 1
            continue

        text = u["text"]
        found = -1
        for idx in range(cur, len(out_lines)):
            if kind == "heading" and not re.match(r"^\s*#{1,6}\s", out_lines[idx]):
                continue
            if text in out_norm[idx]:
                found = idx
                break
        if found < 0:
            missing.append(f"line {u['line']} [{kind}]: {text[:90]}")
            continue
        cur = found

        words = len(WORD.findall(text))
        need_tr = False
        if kind in ("heading", "list", "quote", "summary", "fm_description"):
            need_tr = True
        elif kind == "prose" and (words >= 2 or len(text) > 12):
            need_tr = True
        if kind == "fm_description":
            ok_comment = False
            for j in range(found + 1, min(len(out_lines), found + 12)):
                line_j = out_lines[j]
                if line_j.lstrip().startswith("#") and CJK.search(line_j):
                    ok_comment = True
                    break
                if line_j and not line_j[0].isspace() and re.match(r"^[A-Za-z0-9_-]+:", line_j):
                    break
                if line_j.strip() == "---":
                    break
            if not ok_comment:
                missing_tr.append(f"line {u['line']} [description]: missing Chinese comment line after matched line {found+1}")
            continue
        if not need_tr:
            continue
        if kind == "heading":
            ok = has_cjk(out_lines, found - 1, found)
        elif kind == "list":
            ok = has_cjk(out_lines, found - 1, found + 1)
        elif kind == "prose":
            ok = has_cjk(out_lines, found - 2, found + 1)
        elif kind == "quote":
            ok = has_cjk(out_lines, found - 2, found)
        elif kind == "summary":
            ok = has_cjk(out_lines, found, found)
        else:
            ok = has_cjk(out_lines, found - 2, found + 2)
        if not ok:
            missing_tr.append(f"line {u['line']} [{kind}]: English at output line {found+1} has no Chinese pair nearby: {text[:70]}")
        else:
            matched_prose += 1

    # CJK volume checks
    out_cjk = cjk_count(out_raw)
    prose_words = stats["prose_words"]
    ratio = out_cjk / prose_words if prose_words else 0.0
    if prose_words >= 40 and ratio < 0.70:
        errors.append(f"low Chinese coverage: {out_cjk} CJK chars for {prose_words} prose words (ratio {ratio:.2f})")
    elif prose_words >= 20 and ratio < 1.0:
        warnings.append(f"lowish Chinese coverage: {out_cjk} CJK chars for {prose_words} prose words (ratio {ratio:.2f})")

    # markers of unfinished work
    for marker in ("TODO:", "TODO：", "TRANSLATE", "待译", "待翻译", "占位待补"):
        if marker in out_raw:
            errors.append(f"leftover marker: {marker}")

    # Chinese line ordering heuristic: first non-frontmatter content should not start with English when a CJK twin exists.
    if missing:
        errors.append(f"{len(missing)} source unit(s) not found in output (or out of order):")
        errors.extend("    " + m for m in missing[:25])
        if len(missing) > 25:
            errors.append(f"    ... and {len(missing) - 25} more")
    if missing_tr:
        errors.append(f"{len(missing_tr)} unit(s) missing Chinese pairing:")
        errors.extend("    " + m for m in missing_tr[:25])
        if len(missing_tr) > 25:
            errors.append(f"    ... and {len(missing_tr) - 25} more")

    info = {
        "source_lines": stats["lines"],
        "prose_words": prose_words,
        "cjk": out_cjk,
        "ratio": round(ratio, 2),
        "out_lines": len(out_lines),
    }
    return errors, warnings, info


def all_relpaths():
    rels = []
    for dp, dn, fn in os.walk(SRC):
        for f in fn:
            if not f.endswith(".md"):
                continue
            rel = os.path.relpath(os.path.join(dp, f), SRC).replace("\\", "/")
            if rel.startswith("skills/statechart/scripts/test/"):
                continue
            rels.append(rel)
    return sorted(rels)


def main():
    global SRC
    parser = argparse.ArgumentParser(description="Validate bilingual pstack Markdown files against the English source snapshot.")
    parser.add_argument("paths", nargs="*", help="relative paths to validate (default: all source Markdown files)")
    parser.add_argument("-v", "--verbose", action="store_true", help="print one PASS line per file with coverage stats")
    parser.add_argument("--source", default=DEFAULT_SRC, help="path to upstream pstack checkout (default: PSTACK_SOURCE env var or <bilingual>/.pstack-upstream)")
    ns = parser.parse_args()
    SRC = ns.source
    verbose = ns.verbose
    if not os.path.isdir(SRC):
        print(f"Source directory not found: {SRC}\nPass --source <pstack-source-dir> or set PSTACK_SOURCE.", file=sys.stderr)
        sys.exit(2)
    if ns.paths:
        rels = [a.replace("\\", "/") for a in ns.paths]
    else:
        rels = all_relpaths()
    failed = 0
    for rel in rels:
        errors, warnings, info = validate(rel, verbose)
        if errors:
            failed += 1
            print(f"[FAIL] {rel}")
            for e in errors:
                print("   " + e)
        elif verbose:
            print(f"[PASS] {rel}  words={info.get('prose_words')} cjk={info.get('cjk')} ratio={info.get('ratio')}")
        if warnings:
            for w in warnings:
                print(f"[WARN] {rel}: {w}")
    print(f"\n{len(rels) - failed}/{len(rels)} files passed.")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
