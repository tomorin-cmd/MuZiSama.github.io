# MuZiSama · 生活碎片

一个手写的个人小站：梦境星空背景、生活碎片拍立得相册、两首歌，以及几篇偶尔写写的文章。

**线上地址：<https://tomorin-cmd.github.io/MuZiSama.github.io/>**

- 纯静态：`HTML + CSS + JavaScript`，没有框架、没有构建步骤，双击 `index.html` 就能离线打开
- 字体用华为开源的 **HarmonyOS Sans SC**（自托管子集，约 330KB）+ Geist Mono，字体授权见 `assets/fonts/HarmonyOS-Sans-LICENSE.txt`
- **默认日间模式**，右下角日夜球可切到夜间（只有手动切换过才会记住）、文章 Markdown 构建
- 手机 / 电脑按屏幕宽高比 **4:3** 区分：手机端（`< 4:3`）不显示音乐播放器，个人卡占满整行；电脑端左右两栏（见维护指南 §8）
- 开屏插画背景（轻度锐化过的 1536×2174 JPEG）+ 星尘动画；右下角只留日夜切换（动效开关已去掉）
- 播放器双击打开（`file://`）也有声音：本地不接 WebAudio 频谱，波形用合成动画，`http(s)` 下才用真实频谱
- 文章数据由 `content/articles/*.md` 编译到 `assets/data/articles.js`

## 日常维护

看 **[站点维护指南.md](站点维护指南.md)**，里面写了：

1. 怎么改简介、头像、社交链接
2. 怎么往图集里加照片
3. 怎么新增一篇文章（`.md` → 双击 `构建文章.bat`）
4. 怎么发布到 GitHub Pages
5. 这次升级删掉了哪些旧功能

## 目录

```
index.html                  页面结构
404.html                    404 页面
.nojekyll                   让 GitHub Pages 原样输出（别删）
assets/css/fonts.css        字体（HarmonyOS Sans 子集 + Geist Mono）
assets/css/site.css         全部样式
assets/js/site.js           全部交互
assets/data/articles.js     由 Markdown 自动生成（勿手改）
assets/fonts/               鸿蒙字体子集与授权文件
assets/img/                 头像、背景、图集、文章封面
assets/music/               两首歌
content/articles/*.md       文章源文件
tools/build_articles.py     文章构建脚本
tools/build_fonts.py        字体子集重建脚本（加了大量新文字后才需要跑）
构建文章.bat                 一键构建
发布到GitHub.bat            一键发布（add → commit → push）
```

## 本地预览

直接双击 `index.html` 即可。若想用 `http://` 访问，可在本目录执行：

```bash
python -m http.server 8000
```

然后打开 <http://127.0.0.1:8000/>。

## 发布

本目录就是 GitHub 仓库本身，改完直接：

```bash
git add -A
git commit -m "更新：改了什么"
git push
```

或者双击 **`发布到GitHub.bat`**。推送后 30~60 秒自动生效。细节见 [站点维护指南.md](站点维护指南.md) §4。
