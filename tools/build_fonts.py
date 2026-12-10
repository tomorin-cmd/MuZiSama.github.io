# -*- coding: utf-8 -*-
"""
重建 HarmonyOS Sans SC 子集字体。

为什么需要它：完整的鸿蒙字库一个字重 4.3MB，三个字重 13MB，放网页上太肥。
这个脚本只挑出页面里真正出现过的字符，重新压成三个小文件（总共约 330KB）。

什么时候跑：
  - 以后加了很多新文字（比如长文章），发现有个别字变成了系统字体
  - 换了一台电脑，想重新生成一遍

怎么跑：
  pip install fonttools brotli
  python tools/build_fonts.py

字体授权：HarmonyOS Sans Fonts License Agreement（见 assets/fonts/HarmonyOS-Sans-LICENSE.txt）
"""

import pathlib
import re
import sys
import tempfile
import urllib.request

try:
    from fontTools import subset
except ImportError:
    sys.exit("缺少 fonttools：先运行  pip install fonttools brotli")

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "fonts"
CACHE_DIR = pathlib.Path(tempfile.gettempdir()) / "harmonyos-fonts"

# 站点里会出现文字的地方
SOURCES = [
    ROOT / "index.html",
    ROOT / "404.html",
    ROOT / "assets" / "js" / "site.js",
    ROOT / "assets" / "data" / "articles.js",
]

WEIGHTS = [
    ("Regular", "harmonyos-sans-sc-400.woff2"),
    ("Medium", "harmonyos-sans-sc-600.woff2"),
    ("Bold", "harmonyos-sans-sc-700.woff2"),
]

CDN = "https://cdn.jsdelivr.net/npm/@lobehub/webfont-harmony-sans-sc@1.0.0/fonts/HarmonyOS_Sans_SC_{}.woff2"

# 除了正文里的字，再补上这些常用符号，避免标点突然掉回系统字体
EXTRA_RANGES = [
    (0x0020, 0x007E),  # 英文数字
    (0x00A0, 0x00FF),  # 西文标点
    (0x2000, 0x206F),  # 通用标点（— “ ” … • ‰）
    (0x2190, 0x2199),  # 箭头
    (0x25A0, 0x25FF),  # 几何图形
    (0x2600, 0x27BF),  # ✿ ✦ ✓ 之类
    (0x3000, 0x303F),  # 中文标点
    (0xFF00, 0xFFEF),  # 全角字符
]


def collect_chars():
    chars = set()
    for f in SOURCES:
        if not f.exists():
            print(f"跳过（不存在）：{f.relative_to(ROOT)}")
            continue
        # 直接读原文：HTML 里的 aria-label / data-tip 是鼠标悬停会显示的提示文字，
        # 也属于“页面上会出现的字”，不能被当成标签剥掉，所以这里不做 HTML 解析。
        text = f.read_text(encoding="utf-8")
        chars |= {c for c in text if c.isprintable() and not c.isspace()}
    codepoints = {ord(c) for c in chars}
    for lo, hi in EXTRA_RANGES:
        codepoints |= set(range(lo, hi + 1))
    return sorted(codepoints)


def ensure_font(weight):
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    dst = CACHE_DIR / f"HarmonyOS_Sans_SC_{weight}.woff2"
    if dst.exists() and dst.stat().st_size > 1_000_000:
        return dst
    url = CDN.format(weight)
    print(f"下载 {weight} …（第一次运行需要联网，约 4MB）")
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=180) as resp, open(dst, "wb") as fh:
        fh.write(resp.read())
    return dst


def build(src, dst, codepoints):
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.name_legacy = True
    opts.notdef_outline = True
    opts.drop_tables += ["DSIG", "PCLT", "VDMX", "hdmx", "LTSH", "EBDT", "EBLC", "SVG "]
    font = subset.load_font(str(src), opts)
    sub = subset.Subsetter(options=opts)
    sub.populate(unicodes=codepoints)
    sub.subset(font)
    subset.save_font(font, str(dst), opts)
    font.close()
    return dst.stat().st_size


def main():
    codepoints = collect_chars()
    print(f"页面里共用到 {len(codepoints)} 个字符")
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    total = 0
    for weight, name in WEIGHTS:
        src = ensure_font(weight)
        size = build(src, OUT_DIR / name, codepoints)
        total += size
        print(f"  {name:34s} {size / 1024:7.1f} KB")
    print(f"合计 {total / 1024:.1f} KB → {OUT_DIR.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
