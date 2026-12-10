#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
文章构建脚本（零第三方依赖，只用 Python 标准库）
------------------------------------------------------------------
读取 content/articles/*.md（带 front matter 的 Markdown），
生成 assets/data/articles.js，供页面直接 <script> 引入。

用法：
    python tools/build_articles.py
或双击根目录的「构建文章.bat」。

为什么不用数据库 / 后台：
    站点是纯静态的，要能直接双击 index.html 离线打开，
    所以不能用 fetch 读 .md（file:// 会被浏览器拦住）。
    这里把 Markdown 预编译成一个普通 JS 文件，
    file:// 和 GitHub Pages 都能用，且不依赖任何服务端。
"""
import datetime
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POSTS_DIR = ROOT / "content" / "articles"
OUT_FILE = ROOT / "assets" / "data" / "articles.js"
FALLBACK_COVER = "assets/img/article-cover-01.jpg"


def escape_html(s: str) -> str:
    return (
        str(s)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def strip_quotes(v: str) -> str:
    v = v.strip()
    if len(v) >= 2 and v[0] == v[-1] and v[0] in "\"'":
        return v[1:-1]
    return v


def parse_front_matter(raw: str):
    meta = {}
    body = raw.lstrip("\ufeff")
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?", body, re.S)
    if not m:
        return meta, body
    header = m.group(1)
    body = body[m.end():]
    for line in header.splitlines():
        if ":" not in line:
            continue
        key, val = line.split(":", 1)
        key = key.strip().lower()
        val = val.strip()
        if not key:
            continue
        if key == "tags":
            val = val.strip("[]")
            meta["tags"] = [strip_quotes(t) for t in re.split(r"[,，]", val) if strip_quotes(t)]
        else:
            meta[key] = strip_quotes(val)
    return meta, body


def inline(text: str) -> str:
    s = escape_html(text)

    codes = []

    def code_repl(m):
        codes.append(m.group(1))
        return "\x00%d\x00" % (len(codes) - 1)

    s = re.sub(r"`([^`]+)`", code_repl, s)
    s = re.sub(r"!\[([^\]]*)\]\(([^)\s]+)\)", r'<img src="\2" alt="\1" loading="lazy">', s)
    s = re.sub(
        r"\[([^\]]+)\]\(([^)\s]+)\)",
        r'<a href="\2" target="_blank" rel="noopener noreferrer">\1</a>',
        s,
    )
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(^|[^*])\*([^*\n]+)\*", r"\1<em>\2</em>", s)

    def restore(m):
        return "<code>" + codes[int(m.group(1))] + "</code>"

    s = re.sub(r"\x00(\d+)\x00", restore, s)
    s = s.replace("\n", "<br>")
    return s


def markdown_to_html(md: str) -> str:
    lines = md.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    out = []
    i = 0

    def blank(l):
        return re.match(r"^\s*$", l) is not None

    while i < len(lines):
        line = lines[i]

        if blank(line):
            i += 1
            continue

        fence = re.match(r"^```\s*([\w-]*)\s*$", line)
        if fence:
            lang = fence.group(1)
            buf = []
            i += 1
            while i < len(lines) and not re.match(r"^```\s*$", lines[i]):
                buf.append(lines[i])
                i += 1
            i += 1
            cls = ' class="language-%s"' % lang if lang else ""
            out.append("<pre><code%s>%s</code></pre>" % (cls, escape_html("\n".join(buf))))
            continue

        if re.match(r"^\s*(---+|\*\*\*+|___+)\s*$", line):
            out.append("<hr>")
            i += 1
            continue

        h = re.match(r"^(#{1,6})\s+(.*)$", line)
        if h:
            level = len(h.group(1))
            out.append("<h%d>%s</h%d>" % (level, inline(h.group(2).strip()), level))
            i += 1
            continue

        if re.match(r"^\s*>\s?", line):
            buf = []
            while i < len(lines) and re.match(r"^\s*>\s?", lines[i]):
                buf.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            out.append("<blockquote><p>%s</p></blockquote>" % inline("\n".join(buf)))
            continue

        if re.match(r"^\s*[-*+]\s+", line):
            buf = []
            while i < len(lines) and re.match(r"^\s*[-*+]\s+", lines[i]):
                buf.append(re.sub(r"^\s*[-*+]\s+", "", lines[i]))
                i += 1
            out.append("<ul>" + "".join("<li>%s</li>" % inline(t) for t in buf) + "</ul>")
            continue

        if re.match(r"^\s*\d+\.\s+", line):
            buf = []
            while i < len(lines) and re.match(r"^\s*\d+\.\s+", lines[i]):
                buf.append(re.sub(r"^\s*\d+\.\s+", "", lines[i]))
                i += 1
            out.append("<ol>" + "".join("<li>%s</li>" % inline(t) for t in buf) + "</ol>")
            continue

        img_only = re.match(r"^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$", line)
        if img_only:
            alt = escape_html(img_only.group(1))
            cap = "<figcaption>%s</figcaption>" % alt if alt else ""
            out.append('<figure><img src="%s" alt="%s" loading="lazy">%s</figure>' % (img_only.group(2), alt, cap))
            i += 1
            continue

        buf = [line.strip()]
        i += 1
        while i < len(lines) and not blank(lines[i]):
            l = lines[i]
            if (
                re.match(r"^(#{1,6})\s+", l)
                or l.startswith("```")
                or re.match(r"^\s*>\s?", l)
                or re.match(r"^\s*[-*+]\s+", l)
                or re.match(r"^\s*\d+\.\s+", l)
            ):
                break
            buf.append(l.strip())
            i += 1
        out.append("<p>" + inline("\n".join(buf)) + "</p>")

    return "\n".join(out)


def to_date(v: str) -> int:
    """返回 YYYY-MM-DD 的可比较字符串即可；空值排最后。"""
    return v.replace(".", "-") if v else "0000-00-00"


def fmt_date(v: str) -> str:
    d = (v or "").replace(".", "-")
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})$", d)
    return "%s-%s-%s" % (m.group(1), m.group(2), m.group(3)) if m else d


def reading_time(html: str) -> int:
    text = re.sub(r"<[^>]+>", " ", html)
    text = re.sub(r"\s+", "", text)
    return max(1, round(len(text) / 350))


def main():
    # Windows 控制台默认可能是 GBK，先切成 UTF-8，避免中文/符号报错
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

    if not POSTS_DIR.exists():
        print("找不到目录：" + str(POSTS_DIR))
        return 1

    articles = []
    for md_file in sorted(POSTS_DIR.glob("*.md")):
        raw = md_file.read_text(encoding="utf-8")
        meta, body = parse_front_matter(raw)
        html = markdown_to_html(body)
        title = meta.get("title") or md_file.stem
        slug = meta.get("slug") or md_file.stem
        articles.append(
            {
                "slug": slug,
                "title": title,
                "date": fmt_date(meta.get("date", "")),
                "order": int(meta.get("order", "0") or 0),
                "tags": meta.get("tags", []),
                "summary": meta.get("summary", ""),
                "cover": meta.get("cover", FALLBACK_COVER),
                "html": html,
                "minutes": reading_time(html),
                "chars": len(re.sub(r"<[^>]+>", "", html)),
            }
        )

    def sort_key(a):
        order = a["order"]
        if order:
            return (0, order, "")
        return (1, 0, "-" + to_date(a["date"]))

    articles.sort(key=sort_key)

    updated = ""
    for a in articles:
        if a["date"] and a["date"] > updated:
            updated = a["date"]

    payload = (
        "/* 本文件由 tools/build_articles.py 自动生成，请勿手改。\n"
        " * 写文章：在 content/articles/ 里新增 .md，然后双击「构建文章.bat」。\n"
        " * 生成时间：%s\n"
        " */\n" % datetime.datetime.now().isoformat(timespec="seconds")
        + "window.MUZI_ARTICLES = "
        + json.dumps(articles, ensure_ascii=False, indent=2)
        + ";\n"
        + "window.MUZI_ARTICLES_UPDATED = "
        + json.dumps(updated or datetime.date.today().isoformat(), ensure_ascii=False)
        + ";\n"
    )

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(payload, encoding="utf-8")

    print("✓ 已生成 " + str(OUT_FILE.relative_to(ROOT)))
    print("  共 %d 篇文章：" % len(articles))
    for a in articles:
        print("  · %s  %s  (%d 分钟, %s)" % (a["date"], a["title"], a["minutes"], "/".join(a["tags"]) or "无标签"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
