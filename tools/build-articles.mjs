#!/usr/bin/env node
/**
 * 文章构建脚本（零依赖）
 * ---------------------------------------------------------------
 * 读取 content/articles/*.md（带 front matter 的 Markdown），
 * 生成 assets/data/articles.js，供页面直接 <script> 引入。
 *
 * 用法：node tools/build-articles.mjs
 * 或双击根目录的「构建文章.bat」。
 *
 * 这样做的原因：站点要能直接双击 index.html 离线打开，
 * 所以不能用 fetch 去读 .md / .json（file:// 会被 CORS 拦），
 * 改成生成一个普通 JS 文件，file:// 和 GitHub Pages 都能用。
 */
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const here = path.dirname(url.fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const postsDir = path.join(root, 'content', 'articles');
const outFile = path.join(root, 'assets', 'data', 'articles.js');
const fallbackCover = 'assets/img/article-cover-01.jpg';

/* ------------------------------- 工具 ------------------------------- */

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripQuotes(v) {
  const s = String(v).trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

/* --------------------------- front matter --------------------------- */

function parseFrontMatter(raw) {
  const meta = {};
  let body = raw.replace(/^\uFEFF/, '');
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(body);
  if (!m) return { meta, body };
  const header = m[1];
  body = body.slice(m[0].length);
  for (const line of header.split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 0) continue;
    const key = line.slice(0, i).trim().toLowerCase();
    const val = line.slice(i + 1).trim();
    if (!key) continue;
    if (key === 'tags') {
      meta.tags = val
        .replace(/^\[|\]$/g, '')
        .split(/[,，]/)
        .map((t) => stripQuotes(t))
        .filter(Boolean);
    } else {
      meta[key] = stripQuotes(val);
    }
  }
  return { meta, body };
}

/* ---------------------------- Markdown ----------------------------- */

function inline(text) {
  let s = escapeHtml(text);
  // 行内代码优先，避免里面的 * _ 被继续处理
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    codes.push(code);
    return `\u0000${codes.length - 1}\u0000`;
  });
  // 图片 ![alt](src)
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
  // 链接 [text](href)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  // 粗体 / 斜体
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  // 还原行内代码
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => '<code>' + codes[Number(i)] + '</code>');
  // 换行
  s = s.replace(/\n/g, '<br>');
  return s;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;

  const isBlank = (l) => /^\s*$/.test(l);

  while (i < lines.length) {
    const line = lines[i];

    if (isBlank(line)) {
      i++;
      continue;
    }

    // 代码块
    const fence = /^```\s*([\w-]*)\s*$/.exec(line);
    if (fence) {
      const lang = fence[1];
      const buf = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        buf.push(lines[i]);
        i++;
      }
      i++; // 跳过结束的 ```
      out.push(
        '<pre><code' + (lang ? ` class="language-${lang}"` : '') + '>' +
          escapeHtml(buf.join('\n')) +
          '</code></pre>'
      );
      continue;
    }

    // 分隔线
    if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(line)) {
      out.push('<hr>');
      i++;
      continue;
    }

    // 标题
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) {
      const level = h[1].length;
      out.push(`<h${level}>${inline(h[2].trim())}</h${level}>`);
      i++;
      continue;
    }

    // 引用
    if (/^\s*>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      out.push('<blockquote><p>' + inline(buf.join('\n')) + '</p></blockquote>');
      continue;
    }

    // 无序列表
    if (/^\s*[-*+]\s+/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*[-*+]\s+/, ''));
        i++;
      }
      out.push('<ul>' + buf.map((t) => '<li>' + inline(t) + '</li>').join('') + '</ul>');
      continue;
    }

    // 有序列表
    if (/^\s*\d+\.\s+/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i++;
      }
      out.push('<ol>' + buf.map((t) => '<li>' + inline(t) + '</li>').join('') + '</ol>');
      continue;
    }

    // 独占一行的图片 -> figure
    const imgOnly = /^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/.exec(line);
    if (imgOnly) {
      out.push(
        '<figure><img src="' + imgOnly[2] + '" alt="' + imgOnly[1] + '" loading="lazy">' +
          (imgOnly[1] ? '<figcaption>' + escapeHtml(imgOnly[1]) + '</figcaption>' : '') +
          '</figure>'
      );
      i++;
      continue;
    }

    // 普通段落：吃到空行或下一个块级标记
    const buf = [line.trim()];
    i++;
    while (i < lines.length && !isBlank(lines[i])) {
      const l = lines[i];
      if (/^(#{1,6})\s+/.test(l) || /^```/.test(l) || /^\s*>\s?/.test(l) || /^\s*[-*+]\s+/.test(l) || /^\s*\d+\.\s+/.test(l)) break;
      buf.push(l.trim());
      i++;
    }
    out.push('<p>' + inline(buf.join('\n')) + '</p>');
  }

  return out.join('\n');
}

/* ------------------------------ 主流程 ------------------------------ */

function toDate(v) {
  if (!v) return 0;
  const t = Date.parse(v.replace(/\./g, '-') + 'T00:00:00');
  return Number.isFinite(t) ? t : 0;
}

function fmtDate(v) {
  const d = v ? v.replace(/\./g, '-') : '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : d;
}

function readingTime(html) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '');
  return Math.max(1, Math.round(text.length / 350));
}

if (!fs.existsSync(postsDir)) {
  console.error('找不到目录：' + postsDir);
  process.exit(1);
}

const files = fs
  .readdirSync(postsDir)
  .filter((f) => f.toLowerCase().endsWith('.md'))
  .sort();

const articles = [];
for (const file of files) {
  const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
  const { meta, body } = parseFrontMatter(raw);
  const html = markdownToHtml(body);
  const title = meta.title || file.replace(/\.md$/i, '');
  const slug = meta.slug || file.replace(/\.md$/i, '');
  articles.push({
    slug,
    title,
    date: fmtDate(meta.date || ''),
    order: Number(meta.order || 0),
    tags: meta.tags || [],
    summary: meta.summary || '',
    cover: meta.cover || fallbackCover,
    html,
    minutes: readingTime(html),
    chars: html.replace(/<[^>]+>/g, '').length,
  });
}

articles.sort((a, b) => {
  if (a.order && b.order) return a.order - b.order;
  if (a.order) return -1;
  if (b.order) return 1;
  return toDate(b.date) - toDate(a.date) || a.title.localeCompare(b.title);
});

const updated = articles.reduce((acc, a) => (a.date > acc ? a.date : acc), '');
const payload =
  '/* 本文件由 tools/build-articles.mjs 自动生成，请勿手改。\n' +
  ' * 写文章：在 content/articles/ 里新增 .md，然后运行「构建文章.bat」。\n' +
  ' * 生成时间：' + new Date().toISOString() + '\n' +
  ' */\n' +
  'window.MUZI_ARTICLES = ' + JSON.stringify(articles, null, 2) + ';\n' +
  'window.MUZI_ARTICLES_UPDATED = ' + JSON.stringify(updated || new Date().toISOString().slice(0, 10)) + ';\n';

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, payload, 'utf8');

console.log(`✓ 已生成 ${path.relative(root, outFile)}`);
console.log(`  共 ${articles.length} 篇文章：`);
for (const a of articles) {
  console.log(`  · ${a.date}  ${a.title}  (${a.minutes} 分钟, ${a.tags.join('/') || '无标签'})`);
}
