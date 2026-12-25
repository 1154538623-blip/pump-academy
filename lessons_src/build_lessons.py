# -*- coding: utf-8 -*-
"""把 lessons_src/NN_<id>.js 按文件序号拼成 ../lessons.js。

用法（在 pump-academy 目录下）：
    python lessons_src/build_lessons.py

规则：
- 每个课文件 = 注释 + 一个 JS 对象字面量（{ ... }），键名写法同 lessons.js 原格式；
- 课程顺序 = 文件名前缀 01、02 …；文件里的 id 取自文件名（NN_<id>.js）；
- 生成后会自检：题目数、图片数、SVG 引用是否存在、括号是否配平，有问题直接报错退出。
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.dirname(HERE)
OUT = os.path.join(BASE, "lessons.js")


def strip_comments(txt: str) -> str:
    txt = re.sub(r"/\*.*?\*/", "", txt, flags=re.S)
    txt = re.sub(r"(?m)^\s*//.*$", "", txt)
    return txt


def body_of(txt: str) -> str:
    """取出文件里的对象字面量 { ... }（从第一个 { 到最后一个配平的 }）。"""
    t = strip_comments(txt)
    start = t.index("{")
    depth = 0
    instr = None
    k = start
    while k < len(t):
        ch = t[k]
        if instr:
            if ch == "\\":
                k += 2
                continue
            if ch == instr:
                instr = None
        else:
            if ch in "\"'`":
                instr = ch
            elif ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0:
                    return t[start:k + 1].strip()
        k += 1
    raise SystemExit("括号不配平")


def main():
    files = sorted(f for f in os.listdir(HERE) if re.match(r"^\d\d_[a-z0-9_]+\.js$", f))
    ids, blocks, report = [], [], []
    svg_src = open(os.path.join(BASE, "schematics.js"), encoding="utf-8").read()
    for f in files:
        lid = re.sub(r"^\d\d_|\.js$", "", f)
        txt = open(os.path.join(HERE, f), encoding="utf-8").read()
        body = body_of(txt)
        ids.append(lid)
        blocks.append("    %s: %s" % (lid, body))
        nq = len(re.findall(r"\{\s*tag:\s*\"", body)) or len(re.findall(r"\{\s*q:\s*\"", body))
        nfig = len(re.findall(r"\{\s*(?:kind:\s*\"[a-z]+\",\s*)?(?:src|svg):\s*\"", body))
        for svgk in set(re.findall(r'svg:\s*"([a-z_]+)"', body)):
            if ("function " + svgk + "(") not in svg_src:
                raise SystemExit("%s: 引用了不存在的 SVG: %s" % (f, svgk))
        for src in re.findall(r'src:\s*"(assets/[^"]+)"', body):
            if not os.path.exists(os.path.join(BASE, src)):
                raise SystemExit("%s: 图片不存在: %s" % (f, src))
        report.append((lid, nq, nfig, os.path.getsize(os.path.join(HERE, f))))
    out = [
        "/* 泵识学院课堂：由 lessons_src/build_lessons.py 从 lessons_src/*.js 生成，勿直接手改本文件 */",
        "window.PUMP_LESSONS = {",
        "  course: " + json.dumps(ids, ensure_ascii=False).replace('", "', '", "') + ",",
        "  lessons: {",
        ",\n".join(blocks),
        "  }",
        "};",
        "",
    ]
    open(OUT, "w", encoding="utf-8").write("\n".join(out))
    for lid, nq, nfig, sz in report:
        print("  %-18s 题 %2d  图 %d  (%d bytes)" % (lid, nq, nfig, sz))
    print("已生成 %s（%d 课，%d bytes）" % (OUT, len(ids), os.path.getsize(OUT)))


if __name__ == "__main__":
    main()
